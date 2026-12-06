const admin = require("firebase-admin");
const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { onSchedule } = require("firebase-functions/v2/scheduler");
const logger = require("firebase-functions/logger");

admin.initializeApp();

const db = admin.firestore();
const messaging = admin.messaging();
const ISRAEL_TIME_ZONE = "Asia/Jerusalem";
const ISRAEL_GAMES_URL = "https://basket.co.il/pbp/json/games_all.json";
const EURO_GAMES_URL = "https://feeds.incrowdsports.com/provider/euroleague-feeds/v2/competitions/E/seasons/E2026/games?limit=500&teamCode=&phaseTypeCode=RS";
const NBA_SCOREBOARD_URL = "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard";
const PUSH_URL = "https://adamlevy294.github.io/scores-anytime/";

function normalizedName(value) {
  return String(value || "").normalize("NFKD").toLowerCase().replace(/[^a-z0-9\u0590-\u05ff]/g, "");
}

function dateInZone(date, timeZone) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function dayOffset(dateString, days) {
  const date = new Date(`${dateString}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function dateKey(dateString) {
  return dateString.replace(/-/g, "");
}

function dateTimeInZone(dateString, timeString, timeZone) {
  const [year, month, day] = dateString.split("-").map(Number);
  const [hour, minute] = timeString.split(":").map(Number);
  const targetUtc = Date.UTC(year, month - 1, day, hour, minute);
  let adjustedUtc = targetUtc;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const displayed = Object.fromEntries(new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date(adjustedUtc)).map(({ type, value }) => [type, value]));
    const displayedUtc = Date.UTC(
      Number(displayed.year),
      Number(displayed.month) - 1,
      Number(displayed.day),
      Number(displayed.hour),
      Number(displayed.minute)
    );
    adjustedUtc += targetUtc - displayedUtc;
  }
  return new Date(adjustedUtc).toISOString();
}

async function fetchJson(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`Request failed (${response.status}): ${url}`);
  return response.json();
}

function normalizeEspnEvent(event) {
  const competition = event.competitions?.[0];
  const competitors = competition?.competitors || [];
  const home = competitors.find((team) => team.homeAway === "home");
  const away = competitors.find((team) => team.homeAway === "away");
  if (!home?.team || !away?.team) return null;
  const state = event.status?.type?.state || competition.status?.type?.state || "pre";
  const status = state === "in" ? "live" : state === "post" ? "final" : "scheduled";
  const score = `${home.score ?? ""}-${away.score ?? ""}`;
  return {
    id: String(event.id),
    leagueId: "nba",
    startAt: event.date,
    status,
    score,
    home: { id: String(home.team.id), name: home.team.displayName || home.team.name },
    away: { id: String(away.team.id), name: away.team.displayName || away.team.name }
  };
}

async function fetchNbaGames(now) {
  const today = dateInZone(now, "America/New_York");
  const dates = [dayOffset(today, -1), today, dayOffset(today, 1)];
  const results = await Promise.all(dates.map((date) =>
    fetchJson(`${NBA_SCOREBOARD_URL}?dates=${dateKey(date)}`)
  ));
  return results.flatMap((data) => (data.events || []).map(normalizeEspnEvent).filter(Boolean));
}

function normalizeEuroGame(game) {
  const home = game.home;
  const away = game.away;
  const date = new Date(game.date);
  if (!home || !away || Number.isNaN(date.getTime())) return null;
  const state = String(game.status || "").toLowerCase();
  const status = ["result", "finished", "final"].includes(state)
    ? "final"
    : ["live", "playing", "inprogress", "in_progress"].includes(state)
      ? "live"
      : "scheduled";
  return {
    id: String(game.gameCode || game.id || `${game.date}-${home.code}-${away.code}`),
    leagueId: "euroleague",
    startAt: date.toISOString(),
    status,
    score: `${home.score ?? ""}-${away.score ?? ""}`,
    home: { id: String(home.code || home.tla || ""), name: home.name || home.code },
    away: { id: String(away.code || away.tla || ""), name: away.name || away.code }
  };
}

async function fetchEuroGames() {
  const data = await fetchJson(EURO_GAMES_URL);
  if (!Array.isArray(data.data)) throw new Error("Unexpected EuroLeague game response");
  return data.data.map(normalizeEuroGame).filter(Boolean);
}

function normalizeIsraelGame(game) {
  const [day, month, year] = String(game.game_date_txt || "").split("/");
  if (!day || !month || !year) return null;
  const date = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  const time = String(game.game_time || "");
  const startAt = time ? dateTimeInZone(date, time, ISRAEL_TIME_ZONE) : "";
  const homeScore = Number(game.score_team1);
  const awayScore = Number(game.score_team2);
  const hasScore = Number.isFinite(homeScore) && Number.isFinite(awayScore)
    && (homeScore > 0 || awayScore > 0);
  return {
    id: String(game.ExternalID || game.id),
    liveStatsId: game.pbp_link?.match(/[?&]game_id=(\d+)/)?.[1] || "",
    leagueId: "israel",
    date,
    startAt,
    status: Number(game.isLive) === 0 ? "live" : hasScore ? "final" : "scheduled",
    score: hasScore ? `${homeScore}-${awayScore}` : "",
    home: { id: String(game.team1 || ""), name: game.team_name_eng_1 || game.team_name_1 },
    away: { id: String(game.team2 || ""), name: game.team_name_eng_2 || game.team_name_2 }
  };
}

async function fetchIsraelGames(today) {
  const data = await fetchJson(ISRAEL_GAMES_URL);
  if (!Array.isArray(data?.[0]?.games)) throw new Error("Unexpected Israeli league game response");
  const games = data[0].games.map(normalizeIsraelGame).filter(Boolean);
  const currentGames = games.filter((game) => game.date === today && game.status === "live" && game.liveStatsId);
  await Promise.all(currentGames.map(async (game) => {
    try {
      const bucket = Math.floor(Date.now() / 10000);
      const liveData = await fetchJson(`https://basket.co.il/livestats/data/game-${game.liveStatsId}.json?w=${bucket}`);
      const info = liveData.gameInfo;
      const actions = Array.isArray(liveData.actions)
        ? liveData.actions
        : liveData.actions?.actions || [];
      const actionWithScore = actions.slice().reverse().find((action) => /^\d+\s*-\s*\d+$/.test(String(action.score || "")));
      const homeScore = actionWithScore
        ? Number(actionWithScore.score.split("-")[0])
        : Number(info.homeTeam?.Score);
      const awayScore = actionWithScore
        ? Number(actionWithScore.score.split("-")[1])
        : Number(info.awayTeam?.Score);
      const finished = info.gameFinished === true || info.gameFinished === 1 || info.gameFinished === "true";
      const started = finished || Number(info.currentQuarter) >= 1;
      game.status = finished ? "final" : started ? "live" : "scheduled";
      game.score = started && Number.isFinite(homeScore) && Number.isFinite(awayScore)
        ? `${homeScore}-${awayScore}`
        : "";
    } catch (error) {
      logger.warn("Could not retrieve live Israeli game score", {
        gameId: game.id,
        error: error.message
      });
    }
  }));
  return games.filter((game) => game.date >= dayOffset(today, -1) && game.date <= dayOffset(today, 10));
}

async function loadGames(now) {
  const today = dateInZone(now, ISRAEL_TIME_ZONE);
  const sources = await Promise.allSettled([
    fetchNbaGames(now),
    fetchEuroGames(),
    fetchIsraelGames(today)
  ]);
  const games = [];
  sources.forEach((result, index) => {
    if (result.status === "fulfilled") games.push(...result.value);
    else logger.error("Failed to load league games for notification polling", {
      sourceIndex: index,
      error: result.reason?.message || String(result.reason)
    });
  });
  if (!games.length) throw new Error("No league feeds could be loaded");
  return games;
}

function teamMatches(gameTeam, followedTeam) {
  const followedId = String(followedTeam.teamId || "");
  if (followedId && gameTeam.id && followedId === String(gameTeam.id)) return true;
  const followedNames = [followedTeam.teamName, followedTeam.teamNameLocal]
    .map(normalizedName).filter(Boolean);
  return followedNames.includes(normalizedName(gameTeam.name));
}

function usersFollowingGame(users, game) {
  return users.filter((user) => (user.followedTeams || []).some((team) =>
    team.leagueId === game.leagueId
    && (teamMatches(game.home, team) || teamMatches(game.away, team))
  ));
}

function buildMessage(game, eventType) {
  const title = `${game.home.name} vs ${game.away.name}`;
  const url = `${PUSH_URL}?league=${encodeURIComponent(game.leagueId)}&game=${encodeURIComponent(game.id)}`;
  const body = eventType === "start"
    ? "Tip-off in about 15 minutes."
    : eventType === "final"
      ? `Final score: ${game.score.replace("-", "–")}.`
      : `Live score: ${game.score.replace("-", "–")}.`;
  return { title, body, url };
}

async function sendToUsers(users, game, eventType) {
  const message = buildMessage(game, eventType);
  const results = await Promise.allSettled(users.map((user) => messaging.send({
    token: user.pushToken,
    data: {
      title: message.title,
      body: message.body,
      url: message.url,
      eventType
    },
    webpush: { headers: { TTL: "300" } }
  })));
  const invalidTokens = [];
  let deliveredToAll = true;
  results.forEach((result, index) => {
    if (result.status === "rejected") {
      deliveredToAll = false;
      const code = result.reason?.code;
      if (code === "messaging/registration-token-not-registered" || code === "messaging/invalid-registration-token") {
        invalidTokens.push(users[index].ref.set({
          pushToken: admin.firestore.FieldValue.delete(),
          notificationsEnabled: false
        }, { merge: true }));
      } else {
        logger.error("Failed to send team notification", {
          uid: users[index].ref.id,
          gameId: game.id,
          eventType,
          error: result.reason?.message || String(result.reason)
        });
      }
    }
  });
  await Promise.all(invalidTokens);
  return deliveredToAll;
}

exports.notifyFollowedTeams = onSchedule({
  schedule: "every 5 minutes",
  timeZone: ISRAEL_TIME_ZONE,
  region: "us-central1",
  maxInstances: 1,
  timeoutSeconds: 120
}, async () => {
  const now = new Date();
  const userSnapshot = await db.collection("users").where("notificationsEnabled", "==", true).get();
  const users = userSnapshot.docs
    .map((ref) => ({ ref, ...ref.data() }))
    .filter((user) => user.pushToken && Array.isArray(user.followedTeams) && user.followedTeams.length);
  if (!users.length) return;

  const games = await loadGames(now);
  for (const game of games) {
    const recipients = usersFollowingGame(users, game);
    if (!recipients.length) continue;

    const stateRef = db.collection("notificationState").doc(`${game.leagueId}_${game.id}`);
    const stateSnapshot = await stateRef.get();
    const previous = stateSnapshot.data() || {};
    const startAt = game.startAt ? new Date(game.startAt) : null;
    const minutesUntilStart = startAt && !Number.isNaN(startAt.getTime())
      ? (startAt.getTime() - now.getTime()) / 60000
      : null;
    let startSent = previous.startSent === true;
    let persistState = true;

    if (game.status === "scheduled" && minutesUntilStart !== null
      && minutesUntilStart > 0 && minutesUntilStart <= 15 && !startSent) {
      startSent = await sendToUsers(recipients, game, "start");
    }

    const hadPreviousState = stateSnapshot.exists;
    if (game.status === "live" && game.score && previous.score
      && game.score !== previous.score) {
      persistState = await sendToUsers(recipients, game, "score");
    }
    if (game.status === "final" && hadPreviousState && previous.status !== "final") {
      persistState = await sendToUsers(recipients, game, "final") && persistState;
    }

    if (persistState) {
      await stateRef.set({
        leagueId: game.leagueId,
        status: game.status,
        score: game.score || "",
        startSent,
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
    }
  }
});

exports.listUserNicknames = onCall({ region: "us-central1" }, async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Sign in to view user nicknames.");
  }
  const adminEmail = String(process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  if (!adminEmail) {
    logger.error("ADMIN_EMAIL is not configured for nickname management.");
    throw new HttpsError("failed-precondition", "Nickname management is not configured.");
  }
  const callerEmail = String(request.auth.token.email || "").trim().toLowerCase();
  if (!callerEmail || request.auth.token.email_verified !== true || callerEmail !== adminEmail) {
    throw new HttpsError("permission-denied", "Only the app manager can view user nicknames.");
  }

  const snapshot = await db.collection("nicknames").select("nickname").get();
  const nicknames = snapshot.docs
    .map((document) => document.get("nickname"))
    .filter((value) => typeof value === "string" && value.trim())
    .sort((first, second) => first.localeCompare(second));
  return { nicknames };
});
