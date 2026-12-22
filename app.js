const LEAGUES = {
  nba: {
    name: "NBA",
    nameEn: "NBA",
    fullName: "NBA",
    shortName: "NBA",
    subtitle: "ארצות הברית",
    subtitleEn: "United States",
    description: "הליגה הטובה בעולם. כל התוצאות, כל המשחקים.",
    descriptionEn: "The world's best league. Every score, every game.",
    endpoint: "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard",
    source: "ESPN",
    sourceUrl: "https://www.espn.com/nba/scoreboard",
    mark: "NBA"
  },
  euroleague: {
    name: "יורוליג",
    nameEn: "EuroLeague",
    fullName: "יורוליג",
    shortName: "יורו",
    subtitle: "אירופה",
    subtitleEn: "Europe",
    description: "הבמה הגדולה של אירופה. תוצאות ולוח משחקים.",
    descriptionEn: "Europe's biggest stage. Scores and schedules.",
    source: "EuroLeague",
    sourceUrl: "https://www.euroleaguebasketball.net/euroleague/",
    mark: "EL"
  },
  israel: {
    name: "ליגה ישראלית",
    nameEn: "Israeli League",
    fullName: "ליגת העל",
    shortName: "ישראל",
    subtitle: "ליגת Winner סל",
    subtitleEn: "Winner League",
    source: "מנהלת הליגה",
    sourceUrl: "https://basket.co.il/results.asp",
    mark: "IL"
  }
};

const ISRAEL_GAMES_URL = "https://basket.co.il/pbp/json/games_all.json";
const ISRAEL_PROXY_URL = "https://r.jina.ai/https://basket.co.il/pbp/json/games_all.json";
const ISRAEL_LIVE_STATS_PROXY_URL = "https://r.jina.ai/https://basket.co.il/livestats/data/game-";
const EUROLEAGUE_GAMES_URL = "https://feeds.incrowdsports.com/provider/euroleague-feeds/v2/competitions/E/seasons/E2026/games?limit=500&teamCode=&phaseTypeCode=RS";
const EURO_ROSTER_URL = "https://feeds.incrowdsports.com/provider/euroleague-feeds/v2/competitions/E/players?limit=500&seasonCode=E2026";
const EUROLEAGUE_PLAYER_STATS_URL = "https://r.jina.ai/http://api-live.euroleague.net/v1/players";
const ESPN_TEAM_API_URL = "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams";
const ESPN_PLAYER_STATS_URL = "https://site.web.api.espn.com/apis/common/v3/sports/basketball/nba/athletes";
const ESPN_INJURIES_URL = "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/injuries?season=2027";
const ESPN_NBA_LEADERS_URL = "https://sports.core.api.espn.com/v2/sports/basketball/leagues/nba/seasons/2027/types/2/leaders?limit=20";
const ESPN_CORE_COACHES_URL = "https://sports.core.api.espn.com/v2/sports/basketball/leagues/nba/seasons/2027/teams";
const ESPN_GAME_SUMMARY_URL = "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/summary";
const WIKIPEDIA_API_URL = "https://en.wikipedia.org/w/api.php";
const ISRAEL_TEAM_PROXY_URL = "https://r.jina.ai/http://basket.co.il/team.asp?TeamId=";
const ISRAEL_PLAYER_PROXY_URL = "https://r.jina.ai/http://basket.co.il/Player.asp?PlayerId=";
const ISRAEL_GAME_PROXY_URL = "https://r.jina.ai/http://basket.co.il/game-zone.asp?GameId=";
const EUROLEAGUE_VENUE_CITIES = {
  "ACCOR ARENA": "Paris",
  "ARENA 8888 SOFIA": "Sofia",
  "SPYROS KYPRIANOU ATHLETIC CENTER": "Limassol",
  "TURKCELL BASKETBALL DEVELOPMENT CENTER": "Istanbul"
};
const ISRAEL_TEAM_CITIES = {
  "beer sheva/dimona": "Beer Sheva",
  "bnei herzliya": "Herzliya",
  "hapoel eilat": "Eilat",
  "hapoel galil elion": "Kfar Blum",
  "hapoel haemek": "Gan Ner",
  "hapoel holon": "Holon",
  "hapoel jerusalem": "Jerusalem",
  "hapoel tel-aviv": "Tel Aviv",
  "ironi kiryat ata": "Kiryat Ata",
  "m. rishon": "Rishon LeZion",
  "maccabi ashdod": "Ashdod",
  "maccabi ramat gan": "Ramat Gan",
  "maccabi tel-aviv": "Tel Aviv",
  "ness ziona": "Ness Ziona"
};
const ISRAEL_ARENA_CITIES = {
  "hakiriya arena": "Ashdod",
  "kfar blum": "Kfar Blum",
  "gan ner": "Gan Ner",
  "menorah mivtachim arena": "Tel Aviv",
  "shlomo group arena": "Tel Aviv"
};
const STANDINGS_URLS = {
  nba: "https://site.api.espn.com/apis/v2/sports/basketball/nba/standings?season=2027",
  euroleague: "https://r.jina.ai/http://api-live.euroleague.net/v1/standings?seasonCode=E2026",
  israel: "https://r.jina.ai/https://basket.co.il/table.asp?cYear=2027"
};
const LEAGUE_BACKGROUND_LOGOS = {
  nba: "https://upload.wikimedia.org/wikipedia/commons/3/3c/National_Basketball_Association_logo_2017-present.svg",
  euroleague: "https://upload.wikimedia.org/wikipedia/commons/9/90/EuroLeague_logo.svg",
  israel: "https://basket.co.il/img/winner_logo_tmp.png"
};
const ISRAEL_TEAM_NAMES_EN = {
  "הפועל י-ם": "Hapoel Jerusalem",
  "ראשון לציון": "M. Rishon",
  "נס ציונה": "Ness Ziona",
  "גליל עליון": "Hapoel Galil Elion",
  "מכבי רמת גן": "Maccabi Ramat Gan",
  "הפועל ת\"א": "Hapoel Tel-Aviv",
  "בני הרצליה": "Bnei Herzliya",
  "מכבי אשדוד": "Maccabi Ashdod",
  "הפועל אילת": "Hapoel Eilat",
  "מכבי ת\"א": "Maccabi Tel-Aviv",
  "הפועל חולון": "Hapoel Holon",
  "הפועל ב\"ש": "Beer Sheva/Dimona",
  "קריית אתא": "Ironi Kiryat Ata",
  "הפועל העמק": "Hapoel Haemek"
};
const ISRAEL_TZ = "Asia/Jerusalem";
const FOLLOWED_TEAMS_STORAGE_KEY = "scoresAnyTimeFollowedTeams";
const FOLLOWED_PLAYERS_STORAGE_KEY = "scoresAnyTimeFollowedPlayers";
const FANTASY_TEAM_STORAGE_KEY = "scoresAnyTimeFantasyTeam";
const MAX_FANTASY_PLAYERS = 10;
const NICKNAME_STORAGE_KEY = "scoresAnyTimeNickname";
const LIVE_SCORE_REFRESH_INTERVAL = 30_000;
const IDLE_SCORE_REFRESH_INTERVAL = 180_000;
const dataCache = new Map();
const gameDetailsByKey = new Map();
const teamDetailsByKey = new Map();
const playerDetailsByKey = new Map();
const teamSearchCatalogByKey = new Map();
let followedTeams = loadFollowedTeams();
let followedPlayers = loadFollowedPlayers();
let teamSearchRequestId = 0;
let lastTeamSearchMatches = [];
const requestedLeague = new URLSearchParams(window.location.search).get("league");
let activeLeague = requestedLeague && LEAGUES[requestedLeague] ? requestedLeague : "nba";
let activeLanguage = localStorage.getItem("scoresAnyTimeLanguage") === "en" ? "en" : "he";
let selectedDate = getIsraelDate();
let weekView = false;
let standingsView = false;
let playersView = false;
let cachedNbaInjuries = [];
let playersPanelRequest = 0;
let playersPanelRows = [];
let playersPanelLeague = "";
let nbaStandingsMode = "conference";
let activeGameDetail = null;
let activeTeamProfile = null;
let activePlayerProfile = null;
let teamProfileRequestId = 0;
let playerProfileRequestId = 0;
let gameVenueRequestId = 0;
let refreshTimer;
let latestRequest = 0;
let deferredInstallPrompt = null;
let notificationUser = null;
let notificationToken = "";
let notificationBusy = false;
let notificationError = false;
let nickname = localStorage.getItem(NICKNAME_STORAGE_KEY) || "";
const firebaseSdkPromises = new Map();

const els = {
  leagueList: document.getElementById("league-list"),
  teamSearchDialog: document.getElementById("team-search-dialog"),
  teamSearchOpen: document.getElementById("team-search-open"),
  teamAddOpen: document.getElementById("team-add-open"),
  teamSearchClose: document.getElementById("team-search-close"),
  teamSearch: document.getElementById("team-search"),
  teamSearchLeague: document.getElementById("team-search-league"),
  teamSearchResults: document.getElementById("team-search-results"),
  followedTeamList: document.getElementById("followed-team-list"),
  followedPlayerList: document.getElementById("followed-player-list"),
  nbaDashboard: document.getElementById("nba-dashboard"),
  nbaDashboardRefresh: document.getElementById("nba-dashboard-refresh"),
  nbaHistory: document.getElementById("nba-history"),
  injuriesButton: document.getElementById("injuries-button"),
  injuriesDialog: document.getElementById("injuries-dialog"),
  injuriesDialogClose: document.getElementById("injuries-dialog-close"),
  injuriesSearchInput: document.getElementById("injuries-search-input"),
  injuriesDialogContent: document.getElementById("injuries-dialog-content"),
  fantasyButton: document.getElementById("fantasy-button"),
  fantasyDialog: document.getElementById("fantasy-dialog"),
  fantasyDialogClose: document.getElementById("fantasy-dialog-close"),
  fantasySummary: document.getElementById("fantasy-summary"),
  fantasyRoster: document.getElementById("fantasy-roster"),
  fantasyClearButton: document.getElementById("fantasy-clear-button"),
  fantasyBrowseButton: document.getElementById("fantasy-browse-button"),
  playersViewButton: document.getElementById("players-view-button"),
  playersPanel: document.getElementById("players-panel"),
  playersPanelCategoryWrap: document.getElementById("players-panel-category-wrap"),
  playersPanelCategory: document.getElementById("players-panel-category"),
  playersPanelSearch: document.getElementById("players-panel-search"),
  playersPanelContent: document.getElementById("players-panel-content"),
  notificationButton: document.getElementById("notification-button"),
  nicknameButton: document.getElementById("nickname-button"),
  nicknameDialog: document.getElementById("nickname-dialog"),
  nicknameDialogClose: document.getElementById("nickname-dialog-close"),
  nicknameForm: document.getElementById("nickname-form"),
  nicknameInput: document.getElementById("nickname-input"),
  nicknameSave: document.getElementById("nickname-save"),
  nicknameStatus: document.getElementById("nickname-status"),
  scorerAiButton: document.getElementById("scorer-ai-button"),
  scorerAiDialog: document.getElementById("scorer-ai-dialog"),
  scorerAiClose: document.getElementById("scorer-ai-close"),
  scorerAiChips: document.getElementById("scorer-ai-chips"),
  scorerAiMessages: document.getElementById("scorer-ai-messages"),
  scorerAiForm: document.getElementById("scorer-ai-form"),
  scorerAiInput: document.getElementById("scorer-ai-input"),
  scorerAiSend: document.getElementById("scorer-ai-send"),
  todayLabel: document.getElementById("today-label"),
  pageTitle: document.getElementById("page-title"),
  description: document.getElementById("league-description"),
  heroLeague: document.getElementById("hero-league-name"),
  heroOverline: document.getElementById("hero-overline"),
  heroDate: document.getElementById("hero-date"),
  heroSummary: document.getElementById("hero-summary"),
  sourceName: document.getElementById("source-name"),
  sourceLink: document.getElementById("league-source"),
  officialResults: document.getElementById("official-results"),
  dateStrip: document.getElementById("date-strip"),
  gamesList: document.getElementById("games-list"),
  upcomingList: document.getElementById("upcoming-list"),
  upcomingCount: document.getElementById("upcoming-count"),
  updated: document.getElementById("last-updated"),
  refresh: document.getElementById("refresh-button"),
  dayViewButton: document.getElementById("day-view-button"),
  weekViewButton: document.getElementById("week-view-button"),
  standingsViewButton: document.getElementById("standings-view-button"),
  nbaStandingsToggle: document.getElementById("nba-standings-toggle"),
  combinedStandingsButton: document.getElementById("combined-standings-button"),
  divisionStandingsButton: document.getElementById("division-standings-button"),
  conferenceStandingsButton: document.getElementById("conference-standings-button"),
  dateToolbar: document.getElementById("date-toolbar"),
  standingsPanel: document.getElementById("standings-panel"),
  scoresTitle: document.getElementById("scores-title"),
  loadMoreRow: document.getElementById("load-more-row"),
  heroTeamLogo: document.getElementById("hero-team-logo"),
  gameDialog: document.getElementById("game-dialog"),
  gameDialogClose: document.getElementById("game-dialog-close"),
  gameDialogTitle: document.getElementById("game-dialog-title"),
  gameDialogContent: document.getElementById("game-dialog-content"),
  todayButton: document.getElementById("today-button"),
  previousDay: document.getElementById("previous-day"),
  nextDay: document.getElementById("next-day"),
  upcomingFooter: document.getElementById("upcoming-footer-text")
};

const TEXT = {
  he: {
    liveUpdates: "עדכונים חיים", myLeagues: "הליגות שלי", noteTitle: "כל המשחקים,<br>במקום אחד.",
    findTeams: "חיפוש ומעקב קבוצות", searchTeams: "חיפוש קבוצה", searchLeague: "ליגה",
    addTeam: "הוספת קבוצה למעקב",
    teamSearchPlaceholder: "הקלידו שם קבוצה", allLeagues: "כל הליגות", followedTeams: "הקבוצות שלי",
    followTeam: "מעקב", unfollowTeam: "הפסקת מעקב", noTeamMatches: "לא נמצאו קבוצות",
    teamSearchPrompt: "הקלידו שם כדי לחפש קבוצות", loadingTeams: "מחפשים קבוצות…",
    followedEmpty: "עדיין לא עוקבים אחרי קבוצות",
    followedPlayers: "השחקנים שלי",
    followedPlayersEmpty: "אפשר לעקוב אחרי שחקנים מתוך סגל של קבוצה",
    followPlayer: "מעקב אחרי שחקן",
    unfollowPlayer: "הפסקת מעקב",
    followedPlayerRank: "דירוג השחקנים במעקב",
    playerRankings: "דירוגי שחקני ה-NBA",
    leaderboardCategory: "דירוג לפי",
    stealsPerGame: "חטיפות למשחק", blocksPerGame: "חסימות למשחק",
    fullNbaStats: "לכל הסטטיסטיקות באתר ESPN ↗",
    nbaExtras: "NBA INSIGHTS",
    nbaDashboard: "מרכז NBA",
    injuryRadar: "מעקב פציעות",
    injuryLoadError: "לא ניתן לטעון כרגע את נתוני הפציעות",
    noInjuries: "לא דווחו פציעות בפיד כרגע",
    returnDate: "תאריך חזרה משוער",
    nbaHistory: "היום בהיסטוריית ה-NBA",
    historyLoadError: "לא ניתן לטעון אירועים היסטוריים כרגע",
    noHistoryEvents: "לא נמצאו אירועי NBA מתוארכים ליום הזה",
    basketballAi: "עוזר כדורסל חכם",
    rulesBasedNote: "ניתוח אוטומטי המבוסס על נתונים וכללים, לא תחזית.",
    aiNoInsights: "עקבו אחרי שחקנים כדי לקבל סיכום סטטיסטי אישי.",
    aiInjuries: "יש {count} שחקנים עם דיווחי פציעה פעילים.",
    aiPlayerSummary: "{name}: {ppg} נק׳, {rpg} ריב׳, {apg} אס׳ למשחק.",
    playerNotAvailable: "נתוני השחקן לא זמינים כרגע",
    leaderboardError: "לא ניתן לטעון כרגע את דירוג השחקנים",
    noCoachInfo: "פרטי המאמן לא זמינים",
    headCoach: "מאמן ראשי",
    playerRosterStats: "כל הסטטיסטיקות הזמינות",
    lineupTitle: "חמישיות וחילופים לפי רבע",
    lineupLoading: "טוענים חמישיות וחילופים…",
    lineupUnavailable: "נתוני החמישיות והחילופים לא זמינים למשחק הזה",
    substitutions: "חילופים",
    teamSearchError: "לא הצלחנו לטעון קבוצות מהליגה", followSaveError: "לא הצלחנו לשמור את המעקב",
    notificationsEnable: "הפעלת עדכונים לקבוצות",
    notificationsOn: "עדכוני קבוצות פעילים",
    notificationsOff: "הפעלת עדכונים לקבוצות",
    notificationsUnsupported: "הדפדפן לא תומך בעדכוני Push",
    notificationsFailed: "לא הצלחנו להפעיל התראות. בדקו את ההרשאות ונסו שוב.",
    setNickname: "כינוי",
    nicknameDialogTitle: "הכינוי שלי",
    nicknameInputLabel: "הכינוי שיוצג באפליקציה",
    nicknamePlaceholder: "הקלידו כינוי",
    nicknamePrivacyNote: "הכינוי יישמר בדפדפן הזה ולא יוצג למשתמשים אחרים.",
    saveNickname: "שמירת כינוי",
    nicknameSaved: "הכינוי נשמר",
    nicknameSavedOnDevice: "הכינוי נשמר בטלפון הזה",
    nicknameRequired: "הקלידו כינוי באורך של עד 32 תווים",
    nicknameSaveError: "לא הצלחנו לשמור את הכינוי. נסו שוב.",
    nicknameClose: "סגירה",
    scorerAiEyebrow: "AI · כדורסל בלבד",
    scorerAiSubtitle: "עוזר AI שמתמחה אך ורק בכדורסל — תוצאות, דירוגים, שחקנים, קבוצות, פציעות וחוקים.",
    scorerAiPlaceholder: "שאלו אותי כל דבר על כדורסל…",
    scorerAiSend: "שליחה",
    scorerAiThinking: "בודק נתוני כדורסל…",
    injuriesShort: "פציעות",
    injuriesDialogTitle: "פציעות שחקנים (NBA)",
    injuriesSearchPlaceholder: "חיפוש לפי שחקן או קבוצה…",
    injuriesNoMatches: "לא נמצאו פציעות התואמות לחיפוש.",
    playerRankingsShort: "שחקנים",
    playerRankingsTitle: "דירוג שחקנים",
    searchPlayerPlaceholder: "חיפוש שחקן…",
    noPlayersFound: "לא נמצאו שחקנים.",
    euroPlayersSource: "כל שחקני היורוליג (לחצו על שחקן לצפייה בממוצעים ופרטים מלאים)",
    israelPlayersSource: "שחקני ליגת Winner סל (לחצו על שחקן לצפייה בממוצעים ופרטים מלאים)",
    loadingPlayersList: "טוען שחקנים…",
    fullEuroStats: "לסטטיסטיקות המלאות באתר EuroLeague ↗",
    fullIsraelStats: "לסטטיסטיקות המלאות באתר מנהלת הליגה ↗",
    scorerAiWelcome: "היי{name}! אני **BasketballScorer**, עוזר ה-AI שלך לכדורסל בלבד 🏀\nשאלו אותי על תוצאות היום, משחקים קרובים, דירוגים, מובילי NBA, פציעות, חוקים, או כתבו **\"פרט על [שם שחקן]\"** למידע מוויקיפדיה.",
    scorerAiOffTopic: "אני **BasketballScorer** ואני עונה **אך ורק על שאלות כדורסל** 🏀\nנסו לשאול על NBA, יורוליג, ליגת העל, תוצאות, דירוג, שחקנים, פציעות או חוקי משחק.",
    scorerAiWikiNotFound: "לא מצאתי מידע כדורסל מתאים בוויקיפדיה עבור **{name}**.",
    scorerAiWikiLabel: "מקור: ויקיפדיה",
    playerCurrentTeam: "קבוצה נוכחית",
    playerCareerTitle: "קריירה וקבוצות שבהן שיחק",
    playerCareerLoading: "טוען היסטוריית קריירה מוויקיפדיה…",
    playerCareerUnavailable: "לא נמצא פירוט היסטורי נוסף לשחקן הזה בוויקיפדיה.",
    fantasyShort: "פנטזי",
    fantasyEyebrow: "קבוצת החלומות שלך",
    fantasyDialogTitle: "קבוצת הפנטזי שלי",
    fantasyAddPlayer: "הוספה לפנטזי",
    fantasyRemovePlayer: "הסרה מפנטזי",
    fantasyEmpty: "עדיין אין שחקנים בקבוצת הפנטזי שלך. היכנס לפרופיל של כל שחקן ולחץ על 'הוספה לפנטזי'!",
    fantasyFull: "הקבוצה מלאה (מקסימום 10 שחקנים).",
    fantasyClear: "ניקוי קבוצה",
    fantasyBrowsePlayers: "עיון בשחקנים",
    fantasySlotPG: "PG",
    fantasySlotSG: "SG",
    fantasySlotSF: "SF",
    fantasySlotPF: "PF",
    fantasySlotC: "C",
    fantasySlotBENCH: "ספסל",
    fantasyPlayersCount: "שחקנים",
    fantasyTotalPpg: "סה\"כ נק׳",
    fantasyTotalRpg: "סה\"כ ריב׳",
    fantasyTotalApg: "סה\"כ אס׳",
    fantasyTotalStl: "סה\"כ חט׳",
    fantasyTotalBlk: "סה\"כ חס׳",
    scorerAiError: "לא הצלחתי לשלוף כרגע את נתוני הכדורסל מהליגה. נסו שוב בעוד רגע.",
    installApp: "התקנת האפליקציה", installHelpTitle: "התקנת ScoresAnyTime",
    installHelpInstructions: "במחשב, פתחו את האתר ב-Chrome או ב-Edge. ב-Chrome: לחצו על סמל ההתקנה בקצה שורת הכתובת, או על ⋮ > שמירה ושיתוף > התקנת הדף כאפליקציה. ב-Edge: לחצו על ⋯ > אפליקציות > התקן אתר זה כאפליקציה. אם האפשרות לא מופיעה, רעננו את האתר ונסו לפתוח אותו ישירות ב-Chrome או ב-Edge. ב-iPhone או ב-iPad: לחצו על שיתוף ואז \"הוספה למסך הבית\".",
    noteCaption: "תוצאות ולוח משחקים", season: "עונת 2026/27", refresh: "רענון",
    schedule: "לוח המשחקים", heroCaption: "המשחק מתחיל כששריקת הפתיחה נשמעת.",
    scoresAndGames: "תוצאות ומשחקים", byDay: "לפי יום", upcomingGames: "המשחקים הבאים",
    standings: "דירוג", rank: "מקום", team: "קבוצה", played: "משחקים", wins: "ניצחונות",
    combinedStandings: "דירוג משולב", conferenceStandings: "לפי אזור", divisionStandings: "לפי חטיבה",
    nbaOverall: "דירוג NBA משולב",
    atlanticDivision: "החטיבה האטלנטית", centralDivision: "החטיבה המרכזית",
    southeastDivision: "החטיבה הדרום־מזרחית", northwestDivision: "החטיבה הצפון־מערבית",
    pacificDivision: "החטיבה הפסיפית", southwestDivision: "החטיבה הדרום־מערבית",
    losses: "הפסדים", percentage: "אחוז", pointDiff: "הפרש", eastern: "המזרח",
    western: "המערב", regularSeason: "עונה סדירה", israelLeague: "ליגת Winner סל",
    gameDetails: "פרטי המשחק", teamProfile: "פרופיל קבוצה", closeDetails: "סגירת פרטים", winner: "המנצחת",
    roster: "סגל הקבוצה", nextTeamGames: "המשחקים הבאים של הקבוצה",
    leagueRank: "מקום בליגה", rosterError: "לא הצלחנו לטעון את הסגל",
    rosterUnavailable: "סגל הקבוצה לא זמין כרגע", teamScheduleError: "לא הצלחנו לטעון את המשחקים",
    noTeamGames: "אין משחקים קרובים לקבוצה", noTeamRank: "לא נמצא דירוג לקבוצה זו",
    playerProfile: "פרופיל שחקן", playerAge: "גיל", playerPosition: "עמדה",
    playerBorn: "נולד ב־", playerNationality: "לאום", playerHeight: "גובה",
    playerSeasonStats: "ממוצעים לעונה", pointsPerGame: "נקודות למשחק",
    reboundsPerGame: "ריבאונדים למשחק", assistsPerGame: "אסיסטים למשחק",
    playerStatsUnavailable: "אין נתוני ממוצעים זמינים כרגע",
    playerStatsError: "לא הצלחנו לטעון נתוני שחקן",
    backToRoster: "חזרה לסגל", officialPlayerProfile: "פרופיל השחקן באתר הליגה",
    viewMap: "מפה", arena: "אולם", city: "עיר",
    guard: "גארד", forward: "פורוורד", center: "סנטר",
    guardForward: "גארד / פורוורד", forwardCenter: "פורוורד / סנטר",
    pointGuard: "רכז", shootingGuard: "קלע",
    smallForward: "סמול פורוורד", powerForward: "פאוור פורוורד",
    homeGame: "בית", awayGame: "חוץ",
    standingsError: "לא הצלחנו לטעון את הדירוג", standingsDetail: "בדקו את החיבור ונסו לרענן.",
    today: "היום", officialResults: "לכל התוצאות באתר הרשמי", dontMiss: "אל תפספסו",
    comingWeek: "מה צפוי בליגה בשבוע הקרוב", footerTagline: "כדורסל, בלי לפספס רגע.",
    footerNote: "השעות מוצגות לפי שעון ישראל · הנתונים מתעדכנים ממקורות הליגות",
    nba: "NBA", euroleague: "יורוליג", israel: "ליגה ישראלית",
    nbaDescription: "הליגה הטובה בעולם. כל התוצאות, כל המשחקים.",
    euroleagueDescription: "הבמה הגדולה של אירופה. תוצאות ולוח משחקים.",
    israelDescription: "ליגת הכדורסל הבכירה בישראל. תוצאות ולוח משחקים.",
    todayGames: "המשחקים של היום", selectedDay: "היום שבחרת", liveOnCourt: "על הפרקט היום",
    selectedDayLabel: "היום שבחרת", leagueSummary: "תוצאות חיות, משחקים קרובים וכל מה שקורה בליגה.",
    noGamesDate: "אין משחקים בתאריך הזה", noGamesDateDetail: "אפשר לבחור יום אחר או לבדוק את המשחקים הבאים.",
    noUpcoming: "אין משחקים קרובים", noUpcomingDetail: "לוח המשחקים יתעדכן כשיפורסמו משחקים חדשים.",
    live: "בשידור", final: "הסתיים", notStarted: "טרם החל", noTime: "שעה טרם נקבעה",
    noTimeUpcoming: "שעה לא נקבעה", vs: "נגד", data: "נתונים", updated: "עודכן ב־",
    loadError: "לא הצלחנו לטעון את המשחקים", checkConnection: "בדקו את החיבור ונסו שוב.",
    liveRefreshError: "העדכון נכשל · נסו לרענן",
    scheduleUnavailable: "לוח המשחקים לא זמין", retrySoon: "נסו לרענן בעוד רגע.",
    switchLanguage: "Switch language", sourceOfficial: "מנהלת הליגה"
  },
  en: {
    liveUpdates: "Live updates", myLeagues: "MY LEAGUES", noteTitle: "Every game,<br>in one place.",
    findTeams: "Find & follow teams", searchTeams: "Search teams", searchLeague: "League",
    addTeam: "Add a team to following",
    teamSearchPlaceholder: "Type a team name", allLeagues: "All leagues", followedTeams: "Following",
    followTeam: "Follow", unfollowTeam: "Unfollow", noTeamMatches: "No teams found",
    teamSearchPrompt: "Type a name to search for teams", loadingTeams: "Searching teams…",
    followedEmpty: "You aren't following any teams yet",
    followedPlayers: "Players I follow",
    followedPlayersEmpty: "Follow players from a team's roster",
    followPlayer: "Follow player",
    unfollowPlayer: "Unfollow",
    followedPlayerRank: "Followed player rankings",
    playerRankings: "NBA player rankings",
    leaderboardCategory: "Rank by",
    stealsPerGame: "SPG", blocksPerGame: "BPG",
    fullNbaStats: "Full stats on ESPN ↗",
    nbaExtras: "NBA INSIGHTS",
    nbaDashboard: "NBA hub",
    injuryRadar: "Injury tracker",
    injuryLoadError: "Couldn't load injury data right now",
    noInjuries: "No injuries reported in the feed right now",
    returnDate: "Estimated return",
    nbaHistory: "This day in NBA history",
    historyLoadError: "Couldn't load historical events right now",
    noHistoryEvents: "No dated NBA events found for this day",
    basketballAi: "Basketball smart assistant",
    rulesBasedNote: "Automated analysis based on data and rules, not a prediction.",
    aiNoInsights: "Follow players to get a personal statistical summary.",
    aiInjuries: "{count} players have active injury reports.",
    aiPlayerSummary: "{name}: {ppg} PPG, {rpg} RPG, {apg} APG.",
    playerNotAvailable: "Player data is currently unavailable",
    leaderboardError: "Couldn't load the player rankings right now",
    noCoachInfo: "Coach details aren't available",
    headCoach: "Head coach",
    playerRosterStats: "Available player statistics",
    lineupTitle: "Lineups and substitutions by quarter",
    lineupLoading: "Loading lineups and substitutions…",
    lineupUnavailable: "Lineup and substitution data isn't available for this game",
    substitutions: "Substitutions",
    teamSearchError: "Couldn't load teams for this league", followSaveError: "Couldn't save your followed teams",
    notificationsEnable: "Enable team alerts",
    notificationsOn: "Team alerts are on",
    notificationsOff: "Enable team alerts",
    notificationsUnsupported: "Push notifications aren't supported in this browser",
    notificationsFailed: "Couldn't enable notifications. Check permissions and try again.",
    setNickname: "Nickname",
    nicknameDialogTitle: "My nickname",
    nicknameInputLabel: "Nickname shown in the app",
    nicknamePlaceholder: "Enter a nickname",
    nicknamePrivacyNote: "Your nickname is saved in this browser and isn't shown to other users.",
    saveNickname: "Save nickname",
    nicknameSaved: "Nickname saved",
    nicknameSavedOnDevice: "Nickname saved on this device",
    nicknameRequired: "Enter a nickname up to 32 characters",
    nicknameSaveError: "Couldn't save the nickname. Please try again.",
    nicknameClose: "Close",
    scorerAiEyebrow: "AI · Basketball only",
    scorerAiSubtitle: "An AI assistant exclusively for basketball — scores, standings, players, teams, injuries, and rules.",
    scorerAiPlaceholder: "Ask me anything about basketball…",
    scorerAiSend: "Send",
    scorerAiThinking: "Checking basketball data…",
    injuriesShort: "Injuries",
    injuriesDialogTitle: "Player injuries (NBA)",
    injuriesSearchPlaceholder: "Search by player or team…",
    injuriesNoMatches: "No injuries match your search.",
    playerRankingsShort: "Players",
    playerRankingsTitle: "Player rankings",
    searchPlayerPlaceholder: "Search player…",
    noPlayersFound: "No players found.",
    euroPlayersSource: "EuroLeague players (tap a player for averages and full details)",
    israelPlayersSource: "Winner League players (tap a player for averages and full details)",
    loadingPlayersList: "Loading players…",
    fullEuroStats: "Full stats on EuroLeague ↗",
    fullIsraelStats: "Full stats on basket.co.il ↗",
    scorerAiWelcome: "Hey{name}! I'm **BasketballScorer**, your basketball-only AI assistant 🏀\nAsk me about today's scores, upcoming games, standings, NBA leaders, injuries, rules, or say **\"tell me about [player name]\"** for Wikipedia info.",
    scorerAiOffTopic: "I'm **BasketballScorer** and I answer **basketball questions only** 🏀\nTry asking about the NBA, EuroLeague, Israeli League, scores, standings, players, injuries, or game rules.",
    scorerAiWikiNotFound: "Couldn't find basketball info on Wikipedia for **{name}**.",
    scorerAiWikiLabel: "Source: Wikipedia",
    playerCurrentTeam: "Current team",
    playerCareerTitle: "Career & teams played for",
    playerCareerLoading: "Loading career history from Wikipedia…",
    playerCareerUnavailable: "No additional Wikipedia career summary found for this player.",
    fantasyShort: "Fantasy",
    fantasyEyebrow: "Your dream roster",
    fantasyDialogTitle: "My Fantasy Team",
    fantasyAddPlayer: "Add to Fantasy",
    fantasyRemovePlayer: "Remove from Fantasy",
    fantasyEmpty: "Your fantasy team is empty. Open any player profile and tap 'Add to Fantasy'!",
    fantasyFull: "Your roster is full (max 10 players).",
    fantasyClear: "Clear team",
    fantasyBrowsePlayers: "Browse players",
    fantasySlotPG: "PG",
    fantasySlotSG: "SG",
    fantasySlotSF: "SF",
    fantasySlotPF: "PF",
    fantasySlotC: "C",
    fantasySlotBENCH: "Bench",
    fantasyPlayersCount: "Players",
    fantasyTotalPpg: "Total PPG",
    fantasyTotalRpg: "Total RPG",
    fantasyTotalApg: "Total APG",
    fantasyTotalStl: "Total STL",
    fantasyTotalBlk: "Total BLK",
    scorerAiError: "Couldn't fetch live basketball data right now. Please try again in a moment.",
    installApp: "Install app", installHelpTitle: "Install ScoresAnyTime",
    installHelpInstructions: "On a computer, open the site in Chrome or Edge. In Chrome, click the install icon at the end of the address bar, or ⋮ > Save and share > Install page as app. In Edge, choose ⋯ > Apps > Install this site as an app. If you don't see the option, refresh the site and open it directly in Chrome or Edge. On iPhone or iPad, tap Share, then “Add to Home Screen.”",
    noteCaption: "Scores & schedules", season: "2026/27 SEASON", refresh: "Refresh",
    schedule: "SCHEDULE", heroCaption: "The game starts when the opening whistle blows.",
    scoresAndGames: "Scores & games", byDay: "By day", upcomingGames: "Upcoming games",
    standings: "Standings", rank: "Rank", team: "Team", played: "GP", wins: "W",
    combinedStandings: "Combined", conferenceStandings: "By conference", divisionStandings: "By division",
    nbaOverall: "Combined NBA standings",
    atlanticDivision: "Atlantic Division", centralDivision: "Central Division",
    southeastDivision: "Southeast Division", northwestDivision: "Northwest Division",
    pacificDivision: "Pacific Division", southwestDivision: "Southwest Division",
    losses: "L", percentage: "PCT", pointDiff: "+/-", eastern: "Eastern Conference",
    western: "Western Conference", regularSeason: "Regular Season", israelLeague: "Winner League",
    gameDetails: "Game details", teamProfile: "Team profile", closeDetails: "Close details", winner: "Winner",
    roster: "Team roster", nextTeamGames: "Upcoming team games",
    leagueRank: "League rank", rosterError: "Couldn't load the roster",
    rosterUnavailable: "The team roster is currently unavailable", teamScheduleError: "Couldn't load team games",
    noTeamGames: "No upcoming games for this team", noTeamRank: "No league position available",
    playerProfile: "Player profile", playerAge: "Age", playerPosition: "Position",
    playerBorn: "Born in", playerNationality: "Nationality", playerHeight: "Height",
    playerSeasonStats: "Season averages", pointsPerGame: "PPG",
    reboundsPerGame: "RPG", assistsPerGame: "APG",
    playerStatsUnavailable: "No season averages are available right now",
    playerStatsError: "Couldn't load player details",
    backToRoster: "Back to roster", officialPlayerProfile: "Official player profile",
    viewMap: "Map", arena: "Arena", city: "City",
    guard: "Guard", forward: "Forward", center: "Center",
    guardForward: "Guard / Forward", forwardCenter: "Forward / Center",
    pointGuard: "Point guard", shootingGuard: "Shooting guard",
    smallForward: "Small forward", powerForward: "Power forward",
    homeGame: "Home", awayGame: "Away",
    standingsError: "Couldn't load the standings", standingsDetail: "Check your connection and refresh.",
    today: "Today", officialResults: "All scores on the official site", dontMiss: "DON'T MISS",
    comingWeek: "Coming up in the league this week", footerTagline: "Basketball, don't miss a moment.",
    footerNote: "Times shown in Israel time · Data updates from league sources",
    nba: "NBA", euroleague: "EuroLeague", israel: "Israeli League",
    nbaDescription: "The world's best league. Every score, every game.",
    euroleagueDescription: "Europe's biggest stage. Scores and schedules.",
    israelDescription: "Israel's top basketball league. Scores and schedules.",
    todayGames: "Today's games", selectedDay: "Selected day", liveOnCourt: "ON THE COURT TODAY",
    selectedDayLabel: "SELECTED DAY", leagueSummary: "Live scores, upcoming games, and everything happening in the league.",
    noGamesDate: "No games on this date", noGamesDateDetail: "Choose another day or check upcoming games.",
    noUpcoming: "No upcoming games", noUpcomingDetail: "The schedule will update when new games are announced.",
    live: "LIVE", final: "Final", notStarted: "Not started", noTime: "Time TBD",
    noTimeUpcoming: "Time TBD", vs: "vs", data: "Data", updated: "Updated ",
    loadError: "Couldn't load the games", checkConnection: "Check your connection and try again.",
    liveRefreshError: "Update failed · try refreshing",
    scheduleUnavailable: "Schedule unavailable", retrySoon: "Please refresh in a moment.",
    switchLanguage: "החלפת שפה", sourceOfficial: "Israeli Basketball Premier League"
  }
};

function t(key) {
  return TEXT[activeLanguage][key] || TEXT.he[key] || key;
}

function localizedLeagueName(league) {
  return activeLanguage === "en" ? league.nameEn : league.name;
}

function setLanguage(language) {
  activeLanguage = language;
  localStorage.setItem("scoresAnyTimeLanguage", language);
  document.documentElement.lang = language;
  document.documentElement.dir = language === "he" ? "rtl" : "ltr";
  document.title = language === "he" ? "ScoresAnyTime — תוצאות כדורסל" : "ScoresAnyTime — Basketball Scores";
  document.querySelector('meta[name="description"]').content = language === "he"
    ? "ScoresAnyTime — תוצאות ולוחות משחקים של ה-NBA, היורוליג והליגה הישראלית."
    : "ScoresAnyTime — NBA, EuroLeague and Israeli basketball scores and schedules.";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.innerHTML = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.getElementById("language-button").textContent = language === "he" ? "EN" : "עברית";
  document.getElementById("language-button").setAttribute("aria-label", t("switchLanguage"));
  updateNotificationButton();
  updateNicknameButton();
  els.nicknameDialogClose.setAttribute("aria-label", t("nicknameClose"));
  els.injuriesDialogClose.setAttribute("aria-label", t("nicknameClose"));
  els.injuriesButton.setAttribute("aria-label", t("injuriesDialogTitle"));
  els.injuriesButton.title = t("injuriesDialogTitle");
  els.fantasyDialogClose.setAttribute("aria-label", t("nicknameClose"));
  els.fantasyButton.setAttribute("aria-label", t("fantasyDialogTitle"));
  els.fantasyButton.title = t("fantasyDialogTitle");
  renderFantasyTeam();
  els.playersPanelCategory.setAttribute("aria-label", t("leaderboardCategory"));
  els.scorerAiClose.setAttribute("aria-label", t("nicknameClose"));
  els.scorerAiChips.setAttribute("aria-label", language === "he" ? "הצעות לשאלות" : "Suggested questions");
  renderScorerAiChips();
  document.getElementById("install-button").setAttribute("aria-label", t("installApp"));
  document.getElementById("install-help-close").setAttribute("aria-label", t("closeDetails"));
  els.teamSearchOpen.setAttribute("aria-label", t("searchTeams"));
  els.teamSearchOpen.title = t("searchTeams");
  els.teamAddOpen.setAttribute("aria-label", t("addTeam"));
  els.teamAddOpen.title = t("addTeam");
  els.teamSearchClose.setAttribute("aria-label", t("closeDetails"));
  document.querySelector(".brand").setAttribute("aria-label", language === "he" ? "ScoresAnyTime — עמוד הבית" : "ScoresAnyTime — home");
  document.querySelector(".league-sidebar").setAttribute("aria-label", language === "he" ? "בחירת ליגה" : "Choose a league");
  document.querySelector(".hero-card").setAttribute("aria-label", language === "he" ? "משחקי היום" : "Today's games");
  els.refresh.setAttribute("aria-label", language === "he" ? "רענון תוצאות" : "Refresh scores");
  document.querySelector(".view-toggle").setAttribute("aria-label", language === "he" ? "בחירת תצוגה" : "Choose a view");
  els.standingsViewButton.setAttribute("aria-label", language === "he" ? "הצגת דירוג הליגה" : "Show league standings");
  els.nbaStandingsToggle.setAttribute("aria-label", language === "he" ? "תצוגת דירוג NBA" : "NBA standings view");
  els.gameDialogClose.setAttribute("aria-label", t("closeDetails"));
  els.previousDay.setAttribute("aria-label", language === "he" ? "יום קודם" : "Previous day");
  els.nextDay.setAttribute("aria-label", language === "he" ? "יום הבא" : "Next day");
  els.dateStrip.setAttribute("aria-label", language === "he" ? "בחירת יום" : "Choose a day");
  els.previousDay.textContent = language === "he" ? "›" : "‹";
  els.nextDay.textContent = language === "he" ? "‹" : "›";
  if (activeGameDetail) {
    renderGameDialog(activeGameDetail.game, activeGameDetail.leagueId);
    if (els.gameDialog.open) announceGameWinner(activeGameDetail.game);
  }
  if (activePlayerProfile) {
    if (activePlayerProfile.statsResult) renderPlayerProfile(activePlayerProfile, activePlayerProfile.statsResult);
    else renderPlayerProfileLoading(activePlayerProfile);
  } else if (activeTeamProfile) {
    renderTeamProfileLoading(activeTeamProfile);
    loadTeamProfile(activeTeamProfile, ++teamProfileRequestId);
  }
  renderFollowedTeams();
  renderFollowedPlayers();
  if (els.teamSearch.value.trim()) loadTeamSearch();
  loadView();
  if (activeLeague === "nba") loadNbaDashboard();
}

function loadFollowedTeams() {
  try {
    const saved = localStorage.getItem(FOLLOWED_TEAMS_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new Error("Followed teams must be an array");
    return parsed.filter((entry) => entry && LEAGUES[entry.leagueId]
      && entry.team && typeof entry.team.name === "string");
  } catch (error) {
    console.error("Failed to read followed teams from local storage:", error);
    return [];
  }
}

function getFirebaseConfig() {
  const config = window.SCORES_FIREBASE_CONFIG;
  return config?.apiKey && config?.projectId ? config : null;
}

function getFirebasePushConfig() {
  const config = getFirebaseConfig();
  const vapidKey = window.SCORES_FIREBASE_VAPID_KEY;
  return config && vapidKey ? { config, vapidKey } : null;
}

function loadFirebaseScript(source) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = source;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Couldn't load Firebase SDK: ${source}`));
    document.head.appendChild(script);
  });
}

async function initializeFirebase({ messaging = false } = {}) {
  const config = getFirebaseConfig();
  if (!config) throw new Error("Firebase is not configured");
  const firebaseApi = () => typeof firebase === "undefined" ? null : firebase;
  const sdkLoaders = [
    ["firebase-app-compat.js", () => Boolean(firebaseApi()?.initializeApp)],
    ["firebase-auth-compat.js", () => Boolean(firebaseApi()?.auth)],
    ["firebase-firestore-compat.js", () => Boolean(firebaseApi()?.firestore)],
    ...(messaging ? [["firebase-messaging-compat.js", () => Boolean(firebaseApi()?.messaging)]] : [])
  ];
  for (const [sdk, isLoaded] of sdkLoaders) {
    if (isLoaded()) continue;
    let loading = firebaseSdkPromises.get(sdk);
    if (!loading) {
      loading = loadFirebaseScript(`https://www.gstatic.com/firebasejs/11.10.0/${sdk}`);
      firebaseSdkPromises.set(sdk, loading);
    }
    try {
      await loading;
    } catch (error) {
      firebaseSdkPromises.delete(sdk);
      throw error;
    }
    if (!isLoaded()) {
      firebaseSdkPromises.delete(sdk);
      throw new Error(`Firebase SDK did not initialize: ${sdk}`);
    }
  }
  if (!firebase.apps.length) firebase.initializeApp(config);
  return firebase;
}

function updateNicknameButton() {
  const label = nickname || t("setNickname");
  els.nicknameButton.querySelector("[data-nickname-button-label]").textContent = label;
  els.nicknameButton.setAttribute("aria-label", nickname ? `${t("setNickname")}: ${nickname}` : t("setNickname"));
  els.nicknameButton.title = nickname || t("setNickname");
}

function setNicknameStatus(message, isError = false) {
  els.nicknameStatus.textContent = message;
  els.nicknameStatus.classList.toggle("is-error", isError);
}

function waitForAuthState(auth) {
  return new Promise((resolve, reject) => {
    let unsubscribe = () => {};
    unsubscribe = auth.onAuthStateChanged((user) => {
      unsubscribe();
      resolve(user);
    }, (error) => {
      unsubscribe();
      reject(error);
    });
  });
}

function getNicknameSetupMessage() {
  return t("nicknameSaveError");
}

async function getNicknameUser(firebaseApi) {
  const auth = firebaseApi.auth();
  const user = auth.currentUser || await waitForAuthState(auth);
  if (user) return user;
  return (await auth.signInAnonymously()).user;
}

async function restoreSavedNickname() {
  updateNicknameButton();
  if (!getFirebaseConfig()) return;
  try {
    const firebaseApi = await initializeFirebase();
    const user = await waitForAuthState(firebaseApi.auth());
    if (!user) return;
    const snapshot = await firebaseApi.firestore().collection("nicknames").doc(user.uid).get();
    nickname = snapshot.data()?.nickname || nickname;
    localStorage.setItem(NICKNAME_STORAGE_KEY, nickname);
    updateNicknameButton();
  } catch (error) {
    console.error("Failed to restore the user's nickname:", error);
  }
}

async function openNicknameDialog() {
  const startingNickname = nickname;
  let userEdited = false;
  const markEdited = () => { userEdited = true; };
  els.nicknameInput.disabled = false;
  els.nicknameInput.readOnly = false;
  els.nicknameInput.removeAttribute("disabled");
  els.nicknameInput.removeAttribute("readonly");
  els.nicknameSave.disabled = false;
  els.nicknameSave.removeAttribute("disabled");
  els.nicknameInput.value = nickname;
  setNicknameStatus("");
  if (!els.nicknameDialog.open) els.nicknameDialog.showModal();
  els.nicknameInput.addEventListener("input", markEdited, { once: true });
  requestAnimationFrame(() => {
    try {
      els.nicknameInput.focus({ preventScroll: false });
      const length = els.nicknameInput.value.length;
      els.nicknameInput.setSelectionRange(length, length);
    } catch (_) {
      // Some mobile browsers ignore programmatic focus; tapping the input always works.
    }
  });
  if (!getFirebaseConfig()) {
    return;
  }
  try {
    const firebaseApi = await initializeFirebase();
    const user = await getNicknameUser(firebaseApi);
    const snapshot = await firebaseApi.firestore().collection("nicknames").doc(user.uid).get();
    nickname = snapshot.data()?.nickname || nickname;
    localStorage.setItem(NICKNAME_STORAGE_KEY, nickname);
    if (!userEdited && els.nicknameInput.value === startingNickname) els.nicknameInput.value = nickname;
    updateNicknameButton();
  } catch (error) {
    console.error("Failed to load the user's nickname:", error);
    setNicknameStatus(getNicknameSetupMessage(), true);
  }
}

async function saveNickname() {
  const value = els.nicknameInput.value.trim();
  if (!value || value.length > 32) {
    setNicknameStatus(t("nicknameRequired"), true);
    return;
  }
  els.nicknameSave.disabled = true;
  setNicknameStatus("");
  nickname = value;
  localStorage.setItem(NICKNAME_STORAGE_KEY, nickname);
  updateNicknameButton();
  if (!getFirebaseConfig()) {
    setNicknameStatus(t("nicknameSavedOnDevice"));
    els.nicknameSave.disabled = false;
    return;
  }
  try {
    const firebaseApi = await initializeFirebase();
    const user = await getNicknameUser(firebaseApi);
    await firebaseApi.firestore().collection("nicknames").doc(user.uid).set({
      nickname: value,
      updatedAt: firebaseApi.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
    updateNicknameButton();
    setNicknameStatus(t("nicknameSaved"));
  } catch (error) {
    console.error("Failed to save the user's nickname:", error);
    setNicknameStatus(getNicknameSetupMessage(), true);
  } finally {
    els.nicknameSave.disabled = false;
  }
}

function updateNotificationButton() {
  const configured = Boolean(getFirebasePushConfig()) && "Notification" in window
    && "serviceWorker" in navigator;
  els.notificationButton.hidden = !configured;
  els.notificationButton.textContent = notificationError
    ? t("notificationsFailed")
    : t(notificationToken ? "notificationsOn" : "notificationsEnable");
  els.notificationButton.setAttribute("aria-label", els.notificationButton.textContent);
  els.notificationButton.setAttribute("aria-pressed", String(Boolean(notificationToken)));
  els.notificationButton.disabled = notificationBusy;
}

function notificationFollowPayload() {
  return followedTeams.map(({ leagueId, team }) => ({
    leagueId,
    teamId: String(team.id || team.abbreviation || ""),
    teamName: team.nameEn || team.name,
    teamNameLocal: team.name
  }));
}

async function saveNotificationPreferences() {
  if (!notificationUser || !notificationToken) return;
  const firebaseApi = await initializeFirebase();
  await firebaseApi.firestore().collection("users").doc(notificationUser.uid).set({
    pushToken: notificationToken,
    notificationsEnabled: true,
    followedTeams: notificationFollowPayload(),
    updatedAt: firebaseApi.firestore.FieldValue.serverTimestamp()
  }, { merge: true });
}

async function restoreNotificationRegistration() {
  if (!getFirebasePushConfig()) return;
  try {
    const firebaseApi = await initializeFirebase({ messaging: true });
    notificationUser = await waitForAuthState(firebaseApi.auth());
    if (!notificationUser) return;
    const snapshot = await firebaseApi.firestore().collection("users").doc(notificationUser.uid).get();
    notificationToken = snapshot.data()?.pushToken || "";
    notificationError = false;
    updateNotificationButton();
    if (notificationToken) await saveNotificationPreferences();
  } catch (error) {
    console.error("Failed to restore team notifications:", error);
    notificationError = true;
    updateNotificationButton();
  }
}

async function enableTeamNotifications() {
  notificationError = false;
  notificationBusy = true;
  updateNotificationButton();
  try {
    if (!("Notification" in window) || !("serviceWorker" in navigator)) {
      throw new Error("This browser does not support web push notifications");
    }
    const permission = await Notification.requestPermission();
    if (permission !== "granted") throw new Error(`Notification permission is ${permission}`);
    const firebaseApi = await initializeFirebase({ messaging: true });
    const authResult = firebaseApi.auth().currentUser
      ? { user: firebaseApi.auth().currentUser }
      : await firebaseApi.auth().signInAnonymously();
    notificationUser = authResult.user;
    const registration = await navigator.serviceWorker.ready;
    const { vapidKey } = getFirebasePushConfig();
    notificationToken = await firebaseApi.messaging().getToken({
      vapidKey,
      serviceWorkerRegistration: registration
    });
    if (!notificationToken) throw new Error("Firebase did not return a push token");
    await saveNotificationPreferences();
    notificationError = false;
  } catch (error) {
    console.error("Failed to enable team notifications:", error);
    notificationError = true;
  } finally {
    notificationBusy = false;
    updateNotificationButton();
  }
}

async function disableTeamNotifications() {
  notificationBusy = true;
  updateNotificationButton();
  try {
    const firebaseApi = await initializeFirebase({ messaging: true });
    if (notificationUser) {
      await firebaseApi.firestore().collection("users").doc(notificationUser.uid).set({
        pushToken: firebaseApi.firestore.FieldValue.delete(),
        notificationsEnabled: false,
        updatedAt: firebaseApi.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
    }
    await firebaseApi.messaging().deleteToken();
    notificationToken = "";
    notificationError = false;
  } catch (error) {
    console.error("Failed to disable team notifications:", error);
    notificationError = true;
  } finally {
    notificationBusy = false;
    updateNotificationButton();
  }
}

function setLeagueBackgroundLogo(leagueId) {
  const logo = LEAGUE_BACKGROUND_LOGOS[leagueId];
  if (!logo) throw new Error(`Missing background logo for league: ${leagueId}`);
  els.heroTeamLogo.src = logo;
}

function getIsraelDate(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: ISRAEL_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function shiftDate(dateString, days) {
  const date = new Date(`${dateString}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function dateKey(dateString) {
  return dateString.replaceAll("-", "");
}

function formatDay(dateString, options = { weekday: "short", day: "numeric" }) {
  return new Intl.DateTimeFormat(activeLanguage === "he" ? "he-IL" : "en-US", { ...options, timeZone: ISRAEL_TZ })
    .format(new Date(`${dateString}T12:00:00Z`));
}

function formatFullDate(dateString) {
  return new Intl.DateTimeFormat(activeLanguage === "he" ? "he-IL" : "en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: ISRAEL_TZ
  }).format(new Date(`${dateString}T12:00:00Z`));
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function renderLeagueButtons() {
  els.leagueList.innerHTML = Object.entries(LEAGUES).map(([id, league]) => `
    <button class="league-button${id === activeLeague ? " is-active" : ""}" type="button"
      data-league="${id}" aria-pressed="${id === activeLeague}">
      <span class="league-logo">${escapeHtml(league.mark)}</span>
      <span class="league-copy">
        <span class="league-name">${escapeHtml(t(id))}</span>
        <span class="league-subtitle">${escapeHtml(activeLanguage === "en" ? league.subtitleEn : league.subtitle)}</span>
      </span>
      <span class="league-chevron" aria-hidden="true">‹</span>
    </button>
  `).join("");
}

function renderDateStrip() {
  const dates = Array.from({ length: 7 }, (_, index) => shiftDate(selectedDate, index - 2));
  els.dateStrip.innerHTML = dates.map((date) => `
    <button class="date-chip${date === selectedDate ? " is-active" : ""}" type="button" data-date="${date}"
      aria-pressed="${date === selectedDate}" aria-label="${escapeHtml(formatFullDate(date))}">
      <span>${escapeHtml(formatDay(date, { weekday: "short" }))}</span><strong>${date.slice(-2)}</strong>
    </button>
  `).join("");
}

function setLoading() {
  gameDetailsByKey.clear();
  els.gamesList.innerHTML = '<div class="skeleton"></div><div class="skeleton"></div>';
  els.upcomingList.innerHTML = '<div class="skeleton"></div><div class="skeleton"></div>';
  if (standingsView) els.standingsPanel.innerHTML = '<div class="skeleton"></div><div class="skeleton"></div>';
  els.upcomingCount.textContent = "…";
  els.updated.textContent = "";
}

function setError(container, title, detail) {
  container.innerHTML = `<div class="state-card error-state"><div><strong>${escapeHtml(title)}</strong>${escapeHtml(detail)}</div></div>`;
}

function emptyState(title, detail = "") {
  return `<div class="state-card"><div><strong>${escapeHtml(title)}</strong>${escapeHtml(detail)}</div></div>`;
}

function getLogoUrl(url, leagueId) {
  if (!url) return "";
  if (leagueId === "israel" && url.startsWith("/")) return `https://basket.co.il${url}`;
  return url;
}

function normalizeTeamIdentity(value) {
  return String(value || "").normalize("NFKC").toLowerCase().replace(/[\s"'’״׳.-]/g, "");
}

const globalTeamLogoCache = new Map();

function rememberTeamLogo(team, leagueId) {
  const url = getLogoUrl(team?.logo, leagueId);
  if (!url) return;
  for (const identity of [team.id, team.name, team.nameEn, team.abbreviation]) {
    const key = normalizeTeamIdentity(identity);
    if (key) {
      globalTeamLogoCache.set(`${leagueId}:${key}`, url);
    }
  }
}

function resolveTeamLogoUrl(team, leagueId) {
  const direct = getLogoUrl(team?.logo, leagueId);
  if (direct) return direct;
  for (const identity of [team?.id, team?.name, team?.nameEn, team?.abbreviation]) {
    const key = normalizeTeamIdentity(identity);
    if (key && globalTeamLogoCache.has(`${leagueId}:${key}`)) {
      return globalTeamLogoCache.get(`${leagueId}:${key}`);
    }
  }
  if (leagueId === "nba" && team?.abbreviation && /^[a-z]{2,4}$/i.test(team.abbreviation)) {
    const code = team.abbreviation.toLowerCase();
    const espnMap = { gsw: "gs", sas: "sa", nop: "no", nyk: "ny", uta: "utah", was: "wsh" };
    return `https://a.espncdn.com/i/teamlogos/nba/500/${espnMap[code] || code}.png`;
  }
  return "";
}

function indexGameTeamLogos(games) {
  const logos = new Map();
  for (const game of games) {
    for (const team of [game.home, game.away]) {
      if (!team.logo) continue;
      rememberTeamLogo(team, game.leagueId || activeLeague);
      for (const identity of [team.name, team.nameEn, team.abbreviation]) {
        const key = normalizeTeamIdentity(identity);
        if (key) logos.set(key, team.logo);
      }
    }
  }
  return logos;
}

function indexGameTeamIds(games) {
  const ids = new Map();
  for (const game of games) {
    for (const team of [game.home, game.away]) {
      if (!team.id) continue;
      for (const identity of [team.name, team.nameEn, team.abbreviation]) {
        const key = normalizeTeamIdentity(identity);
        if (key) ids.set(key, team.id);
      }
    }
  }
  return ids;
}

function teamLogo(team, leagueId, extraClass = "") {
  const logo = resolveTeamLogoUrl(team, leagueId);
  if (logo) rememberTeamLogo({ ...team, logo }, leagueId);
  const name = activeLanguage === "en" ? team.nameEn || team.name : team.name;
  const initials = (team.abbreviation || name || "?").slice(0, 3);
  const className = `team-logo${extraClass ? ` ${extraClass}` : ""}`;
  if (!logo) return `<span class="${className}" aria-hidden="true">${escapeHtml(initials)}</span>`;
  return `<span class="${className}"><img src="${escapeHtml(logo)}" alt="" loading="lazy" data-fallback="${escapeHtml(initials)}" onerror="this.parentElement.textContent=this.dataset.fallback"></span>`;
}

function teamName(team) {
  return activeLanguage === "en" ? team.nameEn || team.name : team.name;
}

function cityFromVenueAddress(address) {
  if (typeof address !== "string" || !address.trim()) return "";
  const withoutCountry = address.trim().replace(
    /\s*(?:,|\s+-\s*)\s*(?:France|Serbia|Bulgaria|Germany|Spain|Italy|Greece|United Arab Emirates|Türkiye|Turkiye)\s*$/i,
    ""
  );
  const parts = withoutCountry.split(/,|\s+-\s*/).map((part) => part.trim()).filter(Boolean);
  let city = parts.pop() || "";
  if (/^\d{4,6}$/.test(city) && parts.length) city = parts.pop();
  return city.replace(/^\d{4,6}\s+/, "").replace(/\s+\d{4,6}$/, "").trim();
}

function euroleagueVenueCity(venue) {
  const knownCity = EUROLEAGUE_VENUE_CITIES[String(venue?.name || "").trim().toUpperCase()];
  const addressCity = typeof venue?.address === "string"
    ? cityFromVenueAddress(venue.address)
    : venue?.address?.city || "";
  return venue?.city || knownCity || addressCity || "";
}

function israelGameCity(game, venue) {
  const venueCity = ISRAEL_ARENA_CITIES[String(venue || "").trim().toLowerCase()];
  const feedCity = game.city || game.venue?.city || game.venue?.address?.city || "";
  const teamCity = ISRAEL_TEAM_CITIES[String(game.team_name_eng_1 || "").trim().toLowerCase()];
  return feedCity || venueCity || teamCity || "";
}

function normalizeEspnEvent(event) {
  const competition = event.competitions?.[0];
  const competitors = competition?.competitors || [];
  const home = competitors.find((team) => team.homeAway === "home") || competitors[0];
  const away = competitors.find((team) => team.homeAway === "away") || competitors[1];
  if (!home || !away) return null;
  const homeName = home.team?.displayName || home.team?.name;
  const awayName = away.team?.displayName || away.team?.name;
  if (!homeName || !awayName || /^TBD\b/i.test(homeName) || /^TBD\b/i.test(awayName)) return null;
  const status = event.status?.type || competition.status?.type || {};
  const state = status.state || "pre";
  return {
    id: event.id,
    date: getIsraelDate(new Date(event.date)),
    time: new Intl.DateTimeFormat("he-IL", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: ISRAEL_TZ
    }).format(new Date(event.date)),
    status: state === "in" ? "live" : state === "post" ? "final" : "scheduled",
    statusText: state === "in" ? (status.shortDetail || "בשידור") : state === "post" ? "הסתיים" : "",
    home: {
      name: homeName,
      nameEn: homeName,
      id: home.team?.id,
      abbreviation: home.team?.abbreviation,
      logo: home.team?.logo || home.team?.logos?.[0]?.href,
      score: state === "pre" ? "" : home.score?.displayValue ?? home.score ?? ""
    },
    away: {
      name: awayName,
      nameEn: awayName,
      id: away.team?.id,
      abbreviation: away.team?.abbreviation,
      logo: away.team?.logo || away.team?.logos?.[0]?.href,
      score: state === "pre" ? "" : away.score?.displayValue ?? away.score ?? ""
    },
    venue: competition.venue?.fullName || "",
    city: competition.venue?.address?.city || competition.venue?.city || "",
    homeWinner: Boolean(home.winner),
    awayWinner: Boolean(away.winner)
  };
}

function normalizeIsraelGame(game) {
  const [day, month, year] = (game.game_date_txt || "").split("/");
  if (!day || !month || !year) return null;
  const date = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  const homeScore = Number(game.score_team1);
  const awayScore = Number(game.score_team2);
  const isLive = Number(game.isLive) === 0;
  const liveStatsId = game.pbp_link?.match(/[?&]game_id=(\d+)/)?.[1] || "";
  const hasRecordedScore = Number.isFinite(homeScore) && Number.isFinite(awayScore)
    && (homeScore > 0 || awayScore > 0);
  const hasScore = isLive || hasRecordedScore;
  const isFinal = !isLive && hasRecordedScore;
  const venue = game.venue?.name || game.arena || game.court || game.stadium || "";
  return {
    id: game.id,
    liveStatsId,
    date,
    time: game.game_time || "",
    status: isLive ? "live" : isFinal ? "final" : "scheduled",
    statusText: isLive ? "בשידור" : isFinal ? "הסתיים" : "",
    home: {
      name: displayIsraelTeamName(game.team_name_1 || "קבוצה"),
      nameEn: game.team_name_eng_1 || game.team_name_1 || "Team",
      id: game.team1,
      abbreviation: game.team_name_eng_1,
      logo: game.team_icon_1,
      score: hasScore && Number.isFinite(homeScore) ? String(homeScore) : ""
    },
    away: {
      name: displayIsraelTeamName(game.team_name_2 || "קבוצה"),
      nameEn: game.team_name_eng_2 || game.team_name_2 || "Team",
      id: game.team2,
      abbreviation: game.team_name_eng_2,
      logo: game.team_icon_2,
      score: hasScore && Number.isFinite(awayScore) ? String(awayScore) : ""
    },
    venue,
    city: israelGameCity(game, venue),
    homeWinner: isFinal && homeScore > awayScore,
    awayWinner: isFinal && awayScore > homeScore
  };
}

function displayIsraelTeamName(name) {
  return /^הפועל\s*ת(?:"|״|&quot;)א$/.test(String(name).trim()) ? "הפועל תל אביב" : name;
}

function normalizeEuroleagueGame(game) {
  const date = new Date(game.date);
  if (Number.isNaN(date.getTime())) return null;
  const state = String(game.status || "").toLowerCase();
  const isFinal = ["result", "finished", "final"].includes(state);
  const isLive = ["live", "playing", "inprogress", "in_progress"].includes(state);
  const homeScore = Number(game.home?.score);
  const awayScore = Number(game.away?.score);
  const hasLiveScore = isLive && Number.isFinite(homeScore) && Number.isFinite(awayScore);
  const showScore = isFinal || hasLiveScore;
  return {
    date: getIsraelDate(date),
    time: new Intl.DateTimeFormat("he-IL", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: ISRAEL_TZ
    }).format(date),
    status: isFinal ? "final" : isLive ? "live" : "scheduled",
    statusText: isFinal ? "הסתיים" : isLive ? "בשידור" : "",
    home: {
      name: game.home?.name || "קבוצה",
      nameEn: game.home?.name || "Team",
      id: game.home?.code || game.home?.tla,
      abbreviation: game.home?.tla,
      logo: game.home?.imageUrls?.crest,
      score: showScore && Number.isFinite(homeScore) ? String(homeScore) : ""
    },
    away: {
      name: game.away?.name || "קבוצה",
      nameEn: game.away?.name || "Team",
      id: game.away?.code || game.away?.tla,
      abbreviation: game.away?.tla,
      logo: game.away?.imageUrls?.crest,
      score: showScore && Number.isFinite(awayScore) ? String(awayScore) : ""
    },
    venue: game.venue?.name || "",
    city: euroleagueVenueCity(game.venue),
    homeWinner: isFinal && homeScore > awayScore,
    awayWinner: isFinal && awayScore > homeScore
  };
}

async function fetchJson(url) {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error(`שגיאת שרת (${response.status})`);
  return response.json();
}

function statValue(entry, name) {
  return entry.stats?.find((stat) => stat.name === name)?.value;
}

async function fetchNbaStandings(url = STANDINGS_URLS.nba, isDivision = false) {
  const data = await fetchJson(url);
  if (!Array.isArray(data.children)) throw new Error("פורמט דירוג NBA לא צפוי");
  const groupNameKeys = {
    "Eastern Conference": "eastern",
    "Western Conference": "western",
    Atlantic: "atlanticDivision",
    Central: "centralDivision",
    Southeast: "southeastDivision",
    Northwest: "northwestDivision",
    Pacific: "pacificDivision",
    Southwest: "southwestDivision"
  };
  return data.children.map((group) => {
    const rows = (group.standings?.entries || []).map((entry) => {
      const wins = Number(statValue(entry, "wins"));
      const losses = Number(statValue(entry, "losses"));
      const percent = Number(statValue(entry, "winPercent"));
      return {
        rank: statValue(entry, "playoffSeed"),
        team: {
          name: entry.team.displayName || entry.team.name,
          nameEn: entry.team.displayName || entry.team.name,
          id: entry.team.id,
          abbreviation: entry.team.abbreviation,
          logo: entry.team.logos?.[0]?.href || entry.team.logo
        },
        played: wins + losses,
        wins,
        losses,
        winPercent: Number.isFinite(percent) ? percent : 0,
        divisionWinPercent: Number(statValue(entry, "divisionWinPercent")) || 0,
        extra: Number.isFinite(percent) ? percent.toFixed(3).replace(/^0/, "") : "—"
      };
    });
    if (isDivision) {
      rows.sort((a, b) =>
        b.winPercent - a.winPercent
        || b.divisionWinPercent - a.divisionWinPercent
        || b.wins - a.wins
        || a.team.name.localeCompare(b.team.name)
      );
      rows.forEach((row, index) => {
        row.rank = index + 1;
      });
    } else {
      rows.sort((a, b) => Number(a.rank) - Number(b.rank));
    }
    return { name: group.name, nameKey: groupNameKeys[group.name], rows };
  }).filter((group) => group.rows.length);
}

async function fetchNbaDivisionStandings() {
  const [eastern, western] = await Promise.all([
    fetchNbaStandings(`${STANDINGS_URLS.nba}&group=5`, true),
    fetchNbaStandings(`${STANDINGS_URLS.nba}&group=6`, true)
  ]);
  return [...eastern, ...western];
}

async function fetchEuroleagueStandings() {
  const gamesRequest = fetchAllEuroleagueGames().catch((error) => {
    console.warn("Couldn't load EuroLeague team logos:", error);
    return [];
  });
  const [response, games] = await Promise.all([
    fetch(STANDINGS_URLS.euroleague, { cache: "no-store" }),
    gamesRequest
  ]);
  if (!response.ok) throw new Error(`שגיאת שרת (${response.status})`);
  const text = await response.text();
  const xmlStart = text.indexOf("<standings");
  if (xmlStart < 0) throw new Error("דירוג היורוליג התקבל בפורמט לא צפוי");
  const xml = new DOMParser().parseFromString(text.slice(xmlStart), "application/xml");
  if (xml.querySelector("parsererror")) throw new Error("דירוג היורוליג התקבל בפורמט לא תקין");
  const logos = indexGameTeamLogos(games);
  const rows = Array.from(xml.querySelectorAll("team")).map((team) => {
    const value = (name) => team.querySelector(name)?.textContent?.trim() || "";
    const name = value("name");
    const code = value("code");
    return {
      rank: value("ranking"),
      team: {
        name,
        nameEn: name,
        id: code,
        abbreviation: code,
        logo: logos.get(normalizeTeamIdentity(code)) || logos.get(normalizeTeamIdentity(name))
      },
      played: value("totalgames"),
      wins: value("wins"),
      losses: value("losses"),
      extra: Number(value("difference")) > 0 ? `+${value("difference")}` : value("difference")
    };
  });
  if (!rows.length) throw new Error("דירוג היורוליג ריק");
  return [{ nameKey: "regularSeason", rows }];
}

async function fetchIsraelStandings() {
  const gamesRequest = fetchAllIsraelGames().catch((error) => {
    console.warn("Couldn't load Israeli league team logos:", error);
    return [];
  });
  const [response, games] = await Promise.all([
    fetch(STANDINGS_URLS.israel, { cache: "no-store" }),
    gamesRequest
  ]);
  if (!response.ok) throw new Error(`שגיאת שרת (${response.status})`);
  const text = await response.text();
  const marker = text.indexOf("טבלת הליגה עונת");
  if (marker < 0) throw new Error("לא נמצאה טבלת הליגה הישראלית");
  const tableText = text.slice(marker).split("\n##")[0];
  const rowPattern = /^\s*(\d+)\[([^\]]+)\]\([^)]+\)\s*(\d+)\s+(\d+)\s+(\d+)\s+(\d+)([+-]\d+)/gm;
  const logos = indexGameTeamLogos(games);
  const teamIds = indexGameTeamIds(games);
  const rows = Array.from(tableText.matchAll(rowPattern), (match) => ({
    rank: match[1],
    team: {
      name: displayIsraelTeamName(match[2]),
      nameEn: ISRAEL_TEAM_NAMES_EN[match[2]] || match[2],
      id: teamIds.get(normalizeTeamIdentity(displayIsraelTeamName(match[2])))
        || teamIds.get(normalizeTeamIdentity(ISRAEL_TEAM_NAMES_EN[match[2]])),
      abbreviation: match[2].slice(0, 3),
      logo: logos.get(normalizeTeamIdentity(match[2]))
        || logos.get(normalizeTeamIdentity(ISRAEL_TEAM_NAMES_EN[match[2]]))
    },
    played: match[4],
    wins: match[5],
    losses: match[6],
    extra: match[7]
  }));
  if (!rows.length) throw new Error("דירוג הליגה הישראלית ריק");
  return [{ nameKey: "israelLeague", rows }];
}

function fetchStandings(leagueId) {
  const isNbaDivisionView = leagueId === "nba" && nbaStandingsMode === "division";
  const key = isNbaDivisionView ? "nba:division-standings" : `${leagueId}:standings`;
  if (!dataCache.has(key)) {
    const loaders = {
      nba: fetchNbaStandings,
      euroleague: fetchEuroleagueStandings,
      israel: fetchIsraelStandings
    };
    const loader = isNbaDivisionView ? fetchNbaDivisionStandings : loaders[leagueId];
    const request = loader().catch((error) => {
      dataCache.delete(key);
      throw error;
    });
    dataCache.set(key, request);
  }
  return dataCache.get(key);
}

function cacheTeamData(key, loader) {
  if (!dataCache.has(key)) {
    const request = loader().catch((error) => {
      dataCache.delete(key);
      throw error;
    });
    dataCache.set(key, request);
  }
  return dataCache.get(key);
}

function sortRoster(players) {
  return players.sort((a, b) => {
    const numberA = a.number === "" ? NaN : Number(a.number);
    const numberB = b.number === "" ? NaN : Number(b.number);
    if (Number.isFinite(numberA) && Number.isFinite(numberB)) return numberA - numberB;
    if (Number.isFinite(numberA)) return -1;
    if (Number.isFinite(numberB)) return 1;
    return a.name.localeCompare(b.name);
  });
}

async function fetchNbaHeadCoach(team) {
  if (!/^\d+$/.test(String(team.id || ""))) return "";
  const url = `${ESPN_CORE_COACHES_URL}/${encodeURIComponent(team.id)}/coaches?limit=10`;
  const data = await fetchJson(url);
  const reference = data.items?.[0]?.$ref;
  if (!reference) return "";
  const coachUrl = reference.replace(/^http:/, "https:");
  const coach = await fetchJson(coachUrl);
  return [coach.firstName, coach.lastName].filter(Boolean).join(" ");
}

async function fetchNbaRoster(team) {
  if (!/^\d+$/.test(String(team.id || ""))) throw new Error("מזהה קבוצת NBA לא זמין");
  const data = await fetchJson(`${ESPN_TEAM_API_URL}/${encodeURIComponent(team.id)}/roster?season=2027`);
  if (!Array.isArray(data.athletes)) throw new Error("סגל NBA התקבל בפורמט לא צפוי");
  return sortRoster(data.athletes.map((athlete) => ({
    id: athlete.id || "",
    name: athlete.fullName || athlete.displayName || "",
    number: athlete.jersey || "",
    position: athlete.position?.displayName || athlete.position?.name || athlete.position?.abbreviation || "",
    detail: athlete.displayHeight || "",
    image: athlete.headshot?.href || "",
    age: athlete.age || "",
    dateOfBirth: athlete.dateOfBirth || "",
    birthplace: [athlete.birthPlace?.city, athlete.birthPlace?.state, athlete.birthPlace?.country]
      .filter(Boolean).join(", ")
  })).filter((athlete) => athlete.name));
}

async function fetchEuroleagueRoster(team) {
  if (!team.id) throw new Error("קוד הקבוצה ביורוליג לא זמין");
  const data = await fetchJson(EURO_ROSTER_URL);
  if (!Array.isArray(data.data)) throw new Error("סגל היורוליג התקבל בפורמט לא צפוי");
  return sortRoster(data.data
    .filter((player) => player.active && player.season?.code === "E2026"
      && String(player.club?.code) === String(team.id))
    .map((player) => {
      const person = player.person || {};
      const fullName = person.passportName && person.passportSurname
        ? `${person.passportName} ${person.passportSurname}`
        : person.alias || person.name || "";
      return {
        id: person.code || "",
        name: fullName.toLowerCase().replace(/(^|[\s'-])([a-z])/g, (_, boundary, letter) => `${boundary}${letter.toUpperCase()}`),
        number: player.dorsal || "",
        position: player.positionName || "",
        detail: person.height ? `${person.height} cm` : "",
        image: player.images?.headshot || player.images?.action || "",
        dateOfBirth: person.birthDate || "",
        nationality: person.country?.name || ""
      };
    }).filter((player) => player.name));
}

async function fetchIsraelRoster(team) {
  if (!team.id) throw new Error("מזהה הקבוצה הישראלית לא זמין");
  const languageQuery = activeLanguage === "en" ? "&lang=en" : "";
  const url = `${ISRAEL_TEAM_PROXY_URL}${encodeURIComponent(team.id)}${languageQuery}`;
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error(`אתר הליגה לא זמין (${response.status})`);
  const text = await response.text();
  const heading = activeLanguage === "en" ? "## Roster" : "## סגל הקבוצה";
  const sectionStart = text.indexOf(heading);
  if (sectionStart < 0) throw new Error("לא נמצא סגל הקבוצה באתר הליגה");
  let section = text.slice(sectionStart);
  const nextSection = section.search(/\n## (?:Official uniforms|מדים רשמיים|Team schedule|לוח משחקים)/);
  if (nextSection >= 0) section = section.slice(0, nextSection);
  const releasedPlayers = section.search(/\n(?:Released players|שחקנים ששוחררו)/);
  if (releasedPlayers >= 0) section = section.slice(0, releasedPlayers);
  const playerPattern = /!\[Image \d+: ([^\]]+)\]\(([^)]+)\)\s*([^\]]*)\]\(([^)]*PlayerId=\d+[^)]*)\)/g;
  const players = Array.from(section.matchAll(playerPattern), (match) => {
    const detail = match[3].match(/\*\*([^*]+)\*\*/)?.[1] || "";
    const [position = "", height = ""] = detail.split("|");
    return {
      id: match[4].match(/[?&]PlayerId=(\d+)/)?.[1] || "",
      name: match[1].trim(),
      number: match[3].match(/^\s*(\d+)\b/)?.[1] || "",
      position: position.trim(),
      detail: height ? `${height.trim()} m` : "",
      image: match[2]
    };
  }).filter((player) => player.name);
  if (!players.length) throw new Error("לא נמצאו שחקנים בסגל הקבוצה");
  return sortRoster(players);
}

function fetchTeamRoster(team, leagueId) {
  const languageKey = leagueId === "israel" ? `:${activeLanguage}` : "";
  const key = `${leagueId}:roster:${team.id || normalizeTeamIdentity(team.name)}${languageKey}`;
  const loaders = {
    nba: fetchNbaRoster,
    euroleague: fetchEuroleagueRoster,
    israel: fetchIsraelRoster
  };
  return cacheTeamData(key, () => loaders[leagueId](team));
}

function calculateAge(dateOfBirth) {
  const isoDate = String(dateOfBirth || "").match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  const usDate = String(dateOfBirth || "").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  const parts = isoDate
    ? [Number(isoDate[1]), Number(isoDate[2]), Number(isoDate[3])]
    : usDate
      ? [Number(usDate[3]), Number(usDate[1]), Number(usDate[2])]
      : null;
  if (!parts) return "";
  const [year, month, day] = parts;
  const today = new Date();
  let age = today.getUTCFullYear() - year;
  if (today.getUTCMonth() + 1 < month
    || (today.getUTCMonth() + 1 === month && today.getUTCDate() < day)) age -= 1;
  return age >= 0 ? age : "";
}

function playerPosition(position) {
  const normalized = String(position || "").trim().toLowerCase().replace(/\s+/g, " ");
  const positions = {
    g: "guard", "guard": "guard", "point guard": "pointGuard", pg: "pointGuard",
    sg: "shootingGuard", "shooting guard": "shootingGuard",
    f: "forward", "forward": "forward", "small forward": "smallForward", sf: "smallForward",
    pf: "powerForward", "power forward": "powerForward",
    c: "center", "center": "center",
    "g/f": "guardForward", "guard/forward": "guardForward",
    "f/c": "forwardCenter", "forward/center": "forwardCenter"
  };
  const key = positions[normalized];
  return key ? t(key) : String(position || "");
}

async function fetchNbaPlayerStats(player) {
  if (!/^\d+$/.test(String(player.id || ""))) return {};
  const data = await fetchJson(`${ESPN_PLAYER_STATS_URL}/${encodeURIComponent(player.id)}/stats?region=us&lang=en&contentorigin=espn`);
  const averages = data.categories?.find((category) => category.name === "averages");
  if (!averages || !Array.isArray(averages.labels) || !Array.isArray(averages.statistics)) return {};
  const currentSeason = averages.statistics
    .filter((entry) => Number(entry.season?.year) === 2027)
    .slice(-1)[0];
  if (!currentSeason || !Array.isArray(currentSeason.stats)) return {};
  const valueFor = (label) => {
    const index = averages.labels.indexOf(label);
    return index >= 0 ? currentSeason.stats[index] : "";
  };
  const allStats = averages.labels.map((label, index) => ({
    label,
    value: currentSeason.stats[index]
  })).filter((stat) => stat.value !== "" && stat.value != null);
  return {
    ppg: valueFor("PTS"),
    rpg: valueFor("REB"),
    apg: valueFor("AST"),
    stl: valueFor("STL"),
    blk: valueFor("BLK"),
    allStats
  };
}

async function fetchEuroleaguePlayerStats(player) {
  if (!player.id) return {};
  const url = `${EUROLEAGUE_PLAYER_STATS_URL}?SeasonCode=E2026&PlayerCode=${encodeURIComponent(player.id)}`;
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error(`EuroLeague player stats unavailable (${response.status})`);
  const text = await response.text();
  const xmlDocument = text.match(/<player\b[\s\S]*?<\/player>/i)?.[0];
  if (!xmlDocument) throw new Error("EuroLeague player stats were missing player data");
  const xml = new DOMParser().parseFromString(xmlDocument, "application/xml");
  if (xml.querySelector("parsererror")) throw new Error("EuroLeague player stats were not valid XML");
  const read = (name) => xml.querySelector(name)?.textContent?.trim() || "";
  return {
    ppg: read("score"),
    rpg: read("totalrebounds"),
    apg: read("assistances"),
    position: read("position"),
    detail: read("height") ? `${read("height")} m` : "",
    dateOfBirth: read("birthdate"),
    nationality: read("country")
  };
}

async function fetchIsraelPlayerStats(player) {
  if (!/^\d+$/.test(String(player.id || ""))) return {};
  const url = `${ISRAEL_PLAYER_PROXY_URL}${encodeURIComponent(player.id)}&lang=en`;
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error(`Winner League player profile unavailable (${response.status})`);
  const text = (await response.text()).replace(/\r/g, "");
  const date = text.match(/Birth Date:\s*(\d{1,2}\/\d{1,2}\/\d{4})/i)?.[1] || "";
  const position = text.match(/Position:\s*([A-Z]+(?:\s*\/\s*[A-Z]+)?)/i)?.[1] || "";
  const height = text.match(/Height:\s*(\d+(?:\.\d+)?)/i)?.[1] || "";
  const nationality = text.match(/Nationality:[^\r\n]*\)\s+([A-Za-z][A-Za-z -]+?)\s*\(([A-Z]{2,3})\)/i)?.[1]?.trim() || "";
  const seasonStats = text.match(/## SEASON STATS([\s\S]*?)(?:\n## |$)/i)?.[1] || "";
  const ppg = seasonStats.match(/Average\s+\d+\s+\S+\s+(\d+(?:\.\d+)?)/i)?.[1] || "";
  return {
    dateOfBirth: date,
    position,
    detail: height ? `${height} m` : "",
    nationality,
    ppg
  };
}

function fetchPlayerStats(player, leagueId) {
  const languageKey = leagueId === "israel" ? `:${activeLanguage}` : "";
  const key = `${leagueId}:player-stats:${player.id || normalizeTeamIdentity(player.name)}${languageKey}`;
  const loaders = {
    nba: fetchNbaPlayerStats,
    euroleague: fetchEuroleaguePlayerStats,
    israel: fetchIsraelPlayerStats
  };
  return cacheTeamData(key, () => loaders[leagueId](player));
}

function isSameTeam(first, second) {
  if (!first || !second) return false;
  if (first.id && second.id) return String(first.id) === String(second.id);
  const firstKeys = [first.name, first.nameEn, first.abbreviation]
    .map(normalizeTeamIdentity).filter(Boolean);
  const secondKeys = [second.name, second.nameEn, second.abbreviation]
    .map(normalizeTeamIdentity).filter(Boolean);
  return firstKeys.some((key) => secondKeys.includes(key));
}

async function fetchNbaTeamSchedule(team) {
  if (!/^\d+$/.test(String(team.id || ""))) throw new Error("מזהה קבוצת NBA לא זמין");
  const data = await fetchJson(`${ESPN_TEAM_API_URL}/${encodeURIComponent(team.id)}/schedule?season=2027`);
  if (!Array.isArray(data.events)) throw new Error("לוח המשחקים של NBA התקבל בפורמט לא צפוי");
  return data.events.map(normalizeEspnEvent).filter(Boolean);
}

function fetchTeamSchedule(team, leagueId) {
  const key = `${leagueId}:team-schedule:${team.id || normalizeTeamIdentity(team.name)}`;
  const loaders = {
    nba: fetchNbaTeamSchedule,
    euroleague: fetchAllEuroleagueGames,
    israel: fetchAllIsraelGames
  };
  return cacheTeamData(key, loaders[leagueId] ? () => loaders[leagueId](team) : () => {
    throw new Error(`לא נמצא לוח משחקים עבור ${leagueId}`);
  }).then((games) => games.filter((game) =>
    (game.status === "scheduled" || game.status === "live")
    && game.date >= getIsraelDate()
    && (isSameTeam(game.home, team) || isSameTeam(game.away, team))
  ).sort(compareGames).slice(0, 5));
}

async function fetchIsraelGames() {
  try {
    const data = await fetchJson(ISRAEL_GAMES_URL);
    if (Array.isArray(data?.[0]?.games)) {
      return enrichIsraeliLiveGames(data[0].games.map(normalizeIsraelGame).filter(Boolean));
    }
    throw new Error("פורמט נתונים לא צפוי");
  } catch (directError) {
    let response;
    try {
      response = await fetch(ISRAEL_PROXY_URL, { cache: "no-store" });
    } catch (proxyError) {
      throw new Error(`לא ניתן להתחבר לאתר הליגה (${proxyError.message || directError.message})`);
    }
    if (!response.ok) throw new Error(`אתר הליגה לא זמין (${response.status})`);
    const text = await response.text();
    const marker = text.indexOf("Markdown Content:");
    const start = text.indexOf("[", marker >= 0 ? marker : 0);
    if (start < 0) throw new Error("לא ניתן לקרוא את נתוני הליגה הישראלית");
    const jsonText = extractJsonContainer(text, start);
    let data;
    try {
      data = JSON.parse(jsonText);
    } catch {
      throw new Error("נתוני הליגה הישראלית התקבלו בפורמט לא תקין");
    }
    if (!Array.isArray(data?.[0]?.games)) throw new Error("נתוני המשחקים של הליגה הישראלית אינם זמינים");
    return enrichIsraeliLiveGames(data[0].games.map(normalizeIsraelGame).filter(Boolean));
  }
}

async function enrichIsraeliLiveGames(games) {
  const liveGames = games.filter((game) => game.status === "live" && game.liveStatsId);
  await Promise.all(liveGames.map(async (game) => {
    try {
      const liveData = await fetchIsraeliLiveStats(game.liveStatsId);
      const gameInfo = liveData.gameInfo;
      const actions = Array.isArray(liveData.actions)
        ? liveData.actions
        : liveData.actions?.actions || [];
      const latestScore = actions.slice().reverse()
        .map((action) => String(action.score || "").match(/^(\d+)\s*-\s*(\d+)$/))
        .find(Boolean);
      const homeScore = latestScore
        ? Number(latestScore[1])
        : Number(gameInfo.homeTeam?.Score);
      const awayScore = latestScore
        ? Number(latestScore[2])
        : Number(gameInfo.awayTeam?.Score);
      const gameFinished = gameInfo.gameFinished === true
        || gameInfo.gameFinished === 1
        || gameInfo.gameFinished === "true";
      const hasStarted = gameFinished || Number(gameInfo.currentQuarter) >= 1;

      game.status = gameFinished ? "final" : hasStarted ? "live" : "scheduled";
      game.statusText = gameFinished ? "הסתיים" : hasStarted ? "בשידור" : "";
      game.home.score = hasStarted && Number.isFinite(homeScore) ? String(homeScore) : "";
      game.away.score = hasStarted && Number.isFinite(awayScore) ? String(awayScore) : "";
      game.homeWinner = gameFinished && homeScore > awayScore;
      game.awayWinner = gameFinished && awayScore > homeScore;
    } catch (error) {
      console.error(`Failed to load Israeli live score for game ${game.liveStatsId}:`, error);
    }
  }));
  return games;
}

async function fetchIsraeliLiveStats(gameId) {
  const bucket = Math.floor(Date.now() / 10_000);
  const response = await fetch(`${ISRAEL_LIVE_STATS_PROXY_URL}${gameId}.json?w=${bucket}`, {
    cache: "no-store"
  });
  if (!response.ok) throw new Error(`שגיאת שרת (${response.status})`);
  const text = await response.text();
  const marker = text.indexOf("Markdown Content:");
  const start = text.indexOf("{", marker >= 0 ? marker : 0);
  if (start < 0) throw new Error("לא ניתן לקרוא את נתוני המשחק החי");
  let liveData;
  try {
    liveData = JSON.parse(extractJsonContainer(text, start));
  } catch {
    throw new Error("נתוני המשחק החי התקבלו בפורמט לא תקין");
  }
  if (!liveData?.gameInfo) throw new Error("נתוני המשחק החי אינם זמינים");
  return liveData;
}

function fetchAllIsraelGames() {
  const key = "israel:all-games";
  if (!dataCache.has(key)) {
    const request = fetchIsraelGames().catch((error) => {
      dataCache.delete(key);
      throw error;
    });
    dataCache.set(key, request);
  }
  return dataCache.get(key);
}

function fetchAllEuroleagueGames() {
  const key = "euroleague:all-games";
  if (!dataCache.has(key)) {
    const request = fetchJson(EUROLEAGUE_GAMES_URL).then((data) => {
      if (!Array.isArray(data?.data)) throw new Error("נתוני היורוליג התקבלו בפורמט לא צפוי");
      return data.data.map(normalizeEuroleagueGame).filter(Boolean);
    }).catch((error) => {
      dataCache.delete(key);
      throw error;
    });
    dataCache.set(key, request);
  }
  return dataCache.get(key);
}

function extractJsonContainer(text, start) {
  const opening = text[start];
  const closing = opening === "[" ? "]" : opening === "{" ? "}" : "";
  if (!closing) throw new Error("נתוני JSON לא תקינים");
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let index = start; index < text.length; index += 1) {
    const char = text[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') inString = false;
      continue;
    }
    if (char === '"') inString = true;
    else if (char === opening) depth += 1;
    else if (char === closing && --depth === 0) return text.slice(start, index + 1);
  }
  throw new Error("נתוני המשחק חלקיים");
}

async function fetchLeagueDate(leagueId, date) {
  const key = `${leagueId}:${date}`;
  if (dataCache.has(key)) return dataCache.get(key);
  let promise;
  if (leagueId === "israel") {
    promise = fetchAllIsraelGames().then((games) => games.filter((game) => game.date === date));
  } else if (leagueId === "euroleague") {
    promise = fetchAllEuroleagueGames().then((games) => games.filter((game) => game.date === date));
  } else {
    const sourceDates = [shiftDate(date, -1), date];
    promise = Promise.all(sourceDates.map((sourceDate) => fetchEspnSourceDate(leagueId, sourceDate)))
      .then((games) => uniqueGames(games.flat().filter((game) => game.date === date)));
  }
  dataCache.set(key, promise);
  try {
    return await promise;
  } catch (error) {
    dataCache.delete(key);
    throw error;
  }
}

function fetchEspnSourceDate(leagueId, date) {
  const key = `${leagueId}:source:${date}`;
  if (!dataCache.has(key)) {
    const league = LEAGUES[leagueId];
    const url = `${league.endpoint}?dates=${dateKey(date)}`;
    const request = fetchJson(url)
      .then((data) => (data.events || []).map(normalizeEspnEvent).filter(Boolean))
      .catch((error) => {
        dataCache.delete(key);
        throw error;
      });
    dataCache.set(key, request);
  }
  return dataCache.get(key);
}

function uniqueGames(games) {
  const seen = new Set();
  return games.filter((game) => {
    const key = game.id || `${game.date}:${game.time}:${game.home.name}:${game.away.name}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

async function fetchUpcoming(leagueId) {
  const today = getIsraelDate();
  if (leagueId === "israel") {
    const allGames = await fetchAllIsraelGames();
    return allGames
      .filter((game) => game.date >= today && game.status !== "final")
      .sort(compareGames)
      .slice(0, 6);
  }
  if (leagueId === "euroleague") {
    const allGames = await fetchAllEuroleagueGames();
    return allGames
      .filter((game) => game.date >= today && game.status !== "final")
      .sort(compareGames)
      .slice(0, 6);
  }
  const sourceDates = Array.from({ length: 9 }, (_, index) => shiftDate(today, index - 1));
  const results = await Promise.all(sourceDates.map((date) => fetchEspnSourceDate(leagueId, date)));
  return uniqueGames(results.flat())
    .filter((game) => game.date >= today && game.status !== "final")
    .sort(compareGames)
    .slice(0, 6);
}

function compareGames(a, b) {
  return `${a.date} ${a.time || "99:99"}`.localeCompare(`${b.date} ${b.time || "99:99"}`);
}

function statusLabel(game) {
  if (game.status === "live") return `<span class="game-status is-live">${escapeHtml(t("live"))}</span>`;
  if (game.status === "final") return `<span class="game-status is-final">${escapeHtml(t("final"))}</span>`;
  return `<span class="game-status">${escapeHtml(t("notStarted"))}</span>`;
}

function venueLink(game, extraClass = "") {
  const venue = String(game.venue || "").trim();
  const city = String(game.city || "").trim();
  if (!venue && !city) return "";
  const citySuffix = `(${city})`;
  const venueName = city && venue.toLowerCase().endsWith(citySuffix.toLowerCase())
    ? venue.slice(0, -citySuffix.length).trim()
    : venue.toLowerCase() === city.toLowerCase() ? "" : venue;
  const mapQuery = [venueName || venue, city].filter(Boolean).join(", ");
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
  const label = [
    venueName && `${t("arena")}: ${venueName}`,
    city && `${t("city")}: ${city}`
  ].filter(Boolean).join(". ");
  return `<a class="game-venue-link${extraClass ? ` ${extraClass}` : ""}" data-game-venue-link href="${escapeHtml(mapUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(`${label}. ${t("viewMap")}`)}">${venueName ? `<span class="game-venue-name">${escapeHtml(venueName)}</span>` : ""}${city ? `<span class="game-venue-city">${escapeHtml(`${t("city")}: ${city}`)}</span>` : ""}<span aria-hidden="true">↗</span></a>`;
}

function gameCard(game, leagueId) {
  const gameKey = registerGame(game, leagueId);
  const homeScore = game.home.score === "" ? "" : escapeHtml(game.home.score);
  const awayScore = game.away.score === "" ? "" : escapeHtml(game.away.score);
  const meta = game.status === "scheduled"
    ? `<span class="game-time">${escapeHtml(game.time || t("noTime"))}</span>`
    : statusLabel(game);
  const date = weekView ? `<span class="game-extra">${escapeHtml(formatDay(game.date, { weekday: "short", day: "numeric", month: "short" }))}</span>` : "";
  return `
    <article class="game-card" data-game-key="${escapeHtml(gameKey)}">
      <div class="game-teams">
        ${teamTrigger(game.home, leagueId, "game-team", `<span class="team-score${game.homeWinner ? " is-winner" : ""}">${homeScore}</span>`)}
        ${teamTrigger(game.away, leagueId, "game-team", `<span class="team-score${game.awayWinner ? " is-winner" : ""}">${awayScore}</span>`)}
      </div>
      <div class="game-meta">${date}${meta}<button class="game-detail-open" type="button" aria-label="${escapeHtml(t("gameDetails"))}">↗ <span>${escapeHtml(t("gameDetails"))}</span></button></div>
      ${venueLink(game, "game-location")}
    </article>
  `;
}

function upcomingCard(game, leagueId) {
  const gameKey = registerGame(game, leagueId);
  const dateText = formatDay(game.date, { weekday: "long", day: "numeric", month: "short" });
  return `
    <article class="upcoming-card" data-game-key="${escapeHtml(gameKey)}">
      <div class="upcoming-date"><span>${escapeHtml(dateText)}</span><time>${escapeHtml(game.time || t("noTimeUpcoming"))}</time></div>
      <div class="upcoming-matchup">
        ${teamTrigger(game.home, leagueId, "upcoming-team")}
        <span class="upcoming-vs">${escapeHtml(t("vs"))}</span>
        ${teamTrigger(game.away, leagueId, "upcoming-team")}
      </div>
      ${venueLink(game, "upcoming-venue")}
      <button class="upcoming-detail-open" type="button">${escapeHtml(t("gameDetails"))} ↗</button>
    </article>
  `;
}

function registerGame(game, leagueId) {
  const identity = game.id || [game.date, game.time, game.home.name, game.away.name].join("|");
  const key = `${leagueId}:${identity}`;
  gameDetailsByKey.set(key, { game, leagueId });
  return key;
}

function registerTeam(team, leagueId) {
  const identity = team.id || normalizeTeamIdentity(team.name);
  const key = `${leagueId}:${identity}`;
  teamDetailsByKey.set(key, { team, leagueId });
  return key;
}

function registerPlayer(player, leagueId) {
  const identity = player.id || normalizeTeamIdentity(player.name);
  const key = `${leagueId}:player:${identity}`;
  playerDetailsByKey.set(key, { player, leagueId });
  return key;
}

function followedTeamKey(leagueId, team) {
  return `${leagueId}:${team.id || normalizeTeamIdentity(team.name)}`;
}

function isFollowingTeam(leagueId, team) {
  const key = followedTeamKey(leagueId, team);
  return followedTeams.some((entry) => followedTeamKey(entry.leagueId, entry.team) === key);
}

function renderFollowedTeams() {
  if (!followedTeams.length) {
    els.followedTeamList.innerHTML = `<p class="team-search-message">${escapeHtml(t("followedEmpty"))}</p>`;
    return;
  }
  els.followedTeamList.innerHTML = followedTeams.map(({ team, leagueId }) => {
    const teamKey = registerTeam(team, leagueId);
    const followKey = followedTeamKey(leagueId, team);
    return `
      <article class="followed-team">
        <button class="followed-team-open team-trigger" type="button" data-team-key="${escapeHtml(teamKey)}">
          ${teamLogo(team, leagueId)}
          <span class="team-name">${escapeHtml(teamName(team))}</span>
          <span class="followed-team-league">${escapeHtml(localizedLeagueName(LEAGUES[leagueId]))}</span>
        </button>
        <button class="team-follow-toggle is-following" type="button" data-follow-action="unfollow"
          data-follow-key="${escapeHtml(followKey)}" aria-label="${escapeHtml(t("unfollowTeam"))}"
          title="${escapeHtml(t("unfollowTeam"))}">✓</button>
      </article>
    `;
  }).join("");
}

function openTeamSearchDialog() {
  if (!els.teamSearchDialog.open) els.teamSearchDialog.showModal();
  els.teamSearch.focus({ preventScroll: true });
}

function renderTeamSearchResults(matches, message = "") {
  const query = normalizeTeamIdentity(els.teamSearch.value);
  let content = "";
  if (matches.length) {
    content = matches.slice(0, 15).map(({ team, leagueId }) => {
      const teamKey = registerTeam(team, leagueId);
      const followKey = followedTeamKey(leagueId, team);
      teamSearchCatalogByKey.set(followKey, { team, leagueId });
      const following = isFollowingTeam(leagueId, team);
      return `
        <article class="team-search-result">
          <button class="team-search-open team-trigger" type="button" data-team-key="${escapeHtml(teamKey)}">
            ${teamLogo(team, leagueId)}
            <span class="team-search-result-copy">
              <span class="team-name">${escapeHtml(teamName(team))}</span>
              <span class="team-search-result-league">${escapeHtml(localizedLeagueName(LEAGUES[leagueId]))}</span>
            </span>
          </button>
          <button class="team-follow-toggle${following ? " is-following" : ""}" type="button"
            data-follow-action="${following ? "unfollow" : "follow"}" data-follow-key="${escapeHtml(followKey)}"
            aria-pressed="${following}" aria-label="${escapeHtml(following ? t("unfollowTeam") : t("followTeam"))}"
            title="${escapeHtml(following ? t("unfollowTeam") : t("followTeam"))}">
            ${following ? "✓" : "+"}
          </button>
        </article>
      `;
    }).join("");
  } else if (query) {
    content = `<p class="team-search-message">${escapeHtml(t("noTeamMatches"))}</p>`;
  } else {
    content = `<p class="team-search-message">${escapeHtml(t("teamSearchPrompt"))}</p>`;
  }
  if (message) content += `<p class="team-search-message is-error">${escapeHtml(message)}</p>`;
  els.teamSearchResults.innerHTML = content;
}

function updateTeamFollow(leagueId, team, following) {
  const key = followedTeamKey(leagueId, team);
  const updated = following
    ? [...followedTeams.filter((entry) => followedTeamKey(entry.leagueId, entry.team) !== key), { leagueId, team }]
    : followedTeams.filter((entry) => followedTeamKey(entry.leagueId, entry.team) !== key);
  try {
    localStorage.setItem(FOLLOWED_TEAMS_STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error("Failed to save followed teams:", error);
    renderTeamSearchResults(lastTeamSearchMatches, t("followSaveError"));
    return;
  }
  followedTeams = updated;
  renderFollowedTeams();
  renderTeamSearchResults(lastTeamSearchMatches);
  saveNotificationPreferences().catch((error) => {
    console.error("Failed to sync followed teams with push notifications:", error);
    notificationError = true;
    updateNotificationButton();
  });
}

function loadFollowedPlayers() {
  try {
    const saved = localStorage.getItem(FOLLOWED_PLAYERS_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new Error("Followed players must be an array");
    return parsed.filter((entry) => entry && LEAGUES[entry.leagueId]
      && entry.player && typeof entry.player.name === "string");
  } catch (error) {
    console.error("Failed to read followed players from local storage:", error);
    return [];
  }
}

function followedPlayerKey(leagueId, player) {
  return `${leagueId}:${player.id || normalizeTeamIdentity(player.name)}`;
}

function isFollowingPlayer(leagueId, player) {
  const key = followedPlayerKey(leagueId, player);
  return followedPlayers.some((entry) => followedPlayerKey(entry.leagueId, entry.player) === key);
}

function updatePlayerFollow(leagueId, player, following) {
  const key = followedPlayerKey(leagueId, player);
  const updated = following
    ? [...followedPlayers.filter((entry) => followedPlayerKey(entry.leagueId, entry.player) !== key), { leagueId, player }]
    : followedPlayers.filter((entry) => followedPlayerKey(entry.leagueId, entry.player) !== key);
  try {
    localStorage.setItem(FOLLOWED_PLAYERS_STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error("Failed to save followed players:", error);
    return;
  }
  followedPlayers = updated;
  renderFollowedPlayers();
  renderPlayerLeaderboard();
  renderPlayerProfileIfOpen();
}

function renderFollowedPlayers() {
  if (!followedPlayers.length) {
    els.followedPlayerList.innerHTML = `<p class="team-search-message">${escapeHtml(t("followedPlayersEmpty"))}</p>`;
    return;
  }
  els.followedPlayerList.innerHTML = followedPlayers.map(({ player, leagueId }) => {
    const playerKey = registerPlayer(player, leagueId);
    const followKey = followedPlayerKey(leagueId, player);
    return `
      <article class="followed-player">
        <button class="followed-player-open" type="button" data-player-key="${escapeHtml(playerKey)}">
          ${player.image
            ? `<img src="${escapeHtml(player.image)}" alt="" loading="lazy">`
            : `<span class="followed-player-avatar" aria-hidden="true">#</span>`}
          <span>${escapeHtml(player.name)}</span>
        </button>
        <button class="team-follow-toggle is-following" type="button" data-player-unfollow="${escapeHtml(followKey)}"
          aria-label="${escapeHtml(t("unfollowPlayer"))}" title="${escapeHtml(t("unfollowPlayer"))}">✓</button>
      </article>
    `;
  }).join("");
}

let nbaDashboardRequest = 0;
let nbaLeaderboardRequest = 0;
let followedPlayerStats = [];

function espnCoreReference(reference) {
  const url = new URL(reference);
  if (url.hostname !== "sports.core.api.espn.com") {
    throw new Error("ESPN returned an unexpected player reference");
  }
  url.protocol = "https:";
  return url.href;
}

async function fetchNbaLeagueLeaders(categoryName) {
  const data = await cacheTeamData("nba:league-leaders", () => fetchJson(ESPN_NBA_LEADERS_URL));
  const category = data.categories?.find((entry) => entry.name === categoryName);
  if (!Array.isArray(category?.leaders)) throw new Error(`NBA leaderboard category unavailable: ${categoryName}`);
  const leaders = [...category.leaders]
    .sort((a, b) => Number(b.value) - Number(a.value))
    .slice(0, 10);
  const results = await Promise.allSettled(leaders.map(async (leader) => {
    const athleteUrl = espnCoreReference(leader.athlete?.$ref);
    const playerId = athleteUrl.match(/\/athletes\/(\d+)(?:\?|$)/)?.[1];
    if (!playerId) throw new Error("ESPN leaderboard athlete reference did not include an ID");
    const athlete = await cacheTeamData(`nba:leader-athlete:${playerId}`, () => fetchJson(athleteUrl));
    const player = {
      id: athlete.id || playerId,
      name: athlete.displayName || athlete.fullName || athlete.shortName || "",
      image: athlete.headshot?.href || "",
      position: athlete.position?.displayName || "",
      age: athlete.age || "",
      dateOfBirth: athlete.dateOfBirth || "",
      birthplace: [athlete.birthPlace?.city, athlete.birthPlace?.country].filter(Boolean).join(", ")
    };
    if (!player.name) throw new Error(`ESPN returned no name for athlete ${playerId}`);
    let stats = {};
    try {
      stats = await fetchPlayerStats(player, "nba");
    } catch (error) {
      console.error(`Failed to load season stats for NBA leader ${player.name}:`, error);
    }
    return { player, value: leader.displayValue || String(leader.value ?? ""), stats };
  }));
  return results.flatMap((result, index) => {
    if (result.status === "rejected") {
      console.error(`Failed to load NBA leaderboard athlete at rank ${index + 1}:`, result.reason);
      return [];
    }
    return [result.value];
  });
}

async function loadFollowedPlayerStats() {
  const entries = followedPlayers.slice(0, 20);
  const results = await Promise.allSettled(entries.map(({ player, leagueId }) => fetchPlayerStats(player, leagueId)));
  return results.flatMap((result, index) => {
    if (result.status === "rejected") {
      console.error(`Failed to load stats for followed player ${entries[index].player.name}:`, result.reason);
      return [];
    }
    return [{ ...entries[index], stats: result.value }];
  }).sort((a, b) => (Number(b.stats.ppg) || 0) - (Number(a.stats.ppg) || 0));
}

async function renderPlayerLeaderboard() {
  const requestId = ++nbaLeaderboardRequest;
  const categoryName = els.nbaPlayerLeaderCategory.value;
  els.nbaPlayerLeaders.innerHTML = `<div class="skeleton"></div>`;
  const [leadersResult, followedStats] = await Promise.allSettled([
    fetchNbaLeagueLeaders(categoryName),
    loadFollowedPlayerStats()
  ]);
  if (requestId !== nbaLeaderboardRequest) return;
  followedPlayerStats = followedStats.status === "fulfilled" ? followedStats.value : [];
  if (followedStats.status === "rejected") {
    console.error("Failed to load followed-player stats for basketball analysis:", followedStats.reason);
  }
  if (leadersResult.status === "rejected") {
    console.error("Failed to load NBA player rankings:", leadersResult.reason);
    els.nbaPlayerLeaders.innerHTML = `<p class="team-search-message is-error">${escapeHtml(t("leaderboardError"))}</p>`;
    return;
  }
  const leaders = leadersResult.value;
  if (!leaders.length) {
    els.nbaPlayerLeaders.innerHTML = `<p class="team-search-message">${escapeHtml(t("playerNotAvailable"))}</p>`;
    return;
  }
  els.nbaPlayerLeaders.innerHTML = `
    <div class="nba-leaderboard-scroll">
      <table class="nba-leaderboard">
        <thead><tr><th>#</th><th>${escapeHtml(t("playerProfile"))}</th><th>${escapeHtml(t(categoryName))}</th><th>PTS</th><th>REB</th><th>AST</th><th>STL</th><th>BLK</th></tr></thead>
        <tbody>${leaders.map(({ player, value, stats }, index) => {
          const key = registerPlayer(player, "nba");
          return `<tr>
            <td>${index + 1}</td>
            <td><button class="nba-leader-player" type="button" data-player-key="${escapeHtml(key)}">${escapeHtml(player.name)}</button></td>
            <td>${escapeHtml(value)}</td><td>${escapeHtml(stats.ppg || "—")}</td><td>${escapeHtml(stats.rpg || "—")}</td>
            <td>${escapeHtml(stats.apg || "—")}</td><td>${escapeHtml(stats.stl || "—")}</td>
            <td>${escapeHtml(stats.blk || "—")}</td>
          </tr>`;
        }).join("")}</tbody>
      </table>
    </div>
  `;
}

async function fetchNbaInjuries() {
  const data = await fetchJson(ESPN_INJURIES_URL);
  if (!Array.isArray(data.injuries)) throw new Error("NBA injury feed returned an unexpected response");
  return data.injuries.flatMap((team) => (Array.isArray(team.injuries) ? team.injuries : [])
    .map((injury) => ({
      player: injury.athlete?.displayName || injury.athlete?.shortName || "",
      team: injury.team?.displayName || team.displayName || "",
      status: injury.status || "",
      detail: injury.shortComment || injury.longComment || "",
      returnDate: injury.details?.returnDate || ""
    }))
    .filter((injury) => injury.player));
}

function renderNbaInjuries(injuries) {
  cachedNbaInjuries = injuries;
  if (!injuries.length) {
    els.nbaInjuries.innerHTML = `<p class="team-search-message">${escapeHtml(t("noInjuries"))}</p>`;
    return;
  }
  els.nbaInjuries.innerHTML = `
    <ul class="nba-injury-list">${injuries.slice(0, 30).map((injury) => `
      <li><div class="nba-injury-heading"><strong>${escapeHtml(injury.player)}</strong><span>${escapeHtml(injury.status || t("injuryRadar"))}</span></div>
        <small>${escapeHtml(injury.team)}</small>${injury.detail ? `<p>${escapeHtml(injury.detail)}</p>` : ""}
        ${injury.returnDate ? `<small>${escapeHtml(t("returnDate"))}: ${escapeHtml(injury.returnDate)}</small>` : ""}
      </li>
    `).join("")}</ul>
    <a class="player-official-link" href="https://www.espn.com/nba/injuries" target="_blank" rel="noopener noreferrer">ESPN ↗</a>
  `;
}

function renderInjuriesDialogList(filterText = "") {
  const query = String(filterText || "").trim().toLowerCase();
  const filtered = query
    ? cachedNbaInjuries.filter((item) =>
        item.player.toLowerCase().includes(query)
        || item.team.toLowerCase().includes(query)
        || (item.status || "").toLowerCase().includes(query))
    : cachedNbaInjuries;
  if (!cachedNbaInjuries.length) {
    els.injuriesDialogContent.innerHTML = `<p class="team-search-message">${escapeHtml(t("noInjuries"))}</p>`;
    return;
  }
  if (!filtered.length) {
    els.injuriesDialogContent.innerHTML = `<p class="team-search-message">${escapeHtml(t("injuriesNoMatches"))}</p>`;
    return;
  }
  els.injuriesDialogContent.innerHTML = `
    <ul class="nba-injury-list injuries-dialog-list">${filtered.slice(0, 80).map((injury) => `
      <li><div class="nba-injury-heading"><strong>${escapeHtml(injury.player)}</strong><span>${escapeHtml(injury.status || t("injuryRadar"))}</span></div>
        <small>${escapeHtml(injury.team)}</small>${injury.detail ? `<p>${escapeHtml(injury.detail)}</p>` : ""}
        ${injury.returnDate ? `<small>${escapeHtml(t("returnDate"))}: ${escapeHtml(injury.returnDate)}</small>` : ""}
      </li>
    `).join("")}</ul>
    <a class="player-official-link" href="https://www.espn.com/nba/injuries" target="_blank" rel="noopener noreferrer">ESPN ↗</a>
  `;
}

async function openInjuriesDialog() {
  els.injuriesSearchInput.value = "";
  if (!els.injuriesDialog.open) els.injuriesDialog.showModal();
  if (cachedNbaInjuries.length) {
    renderInjuriesDialogList("");
  } else {
    els.injuriesDialogContent.innerHTML = `<div class="skeleton"></div>`;
  }
  try {
    const injuries = await cacheTeamData("nba:injuries", fetchNbaInjuries);
    cachedNbaInjuries = injuries;
    renderInjuriesDialogList(els.injuriesSearchInput.value);
  } catch (error) {
    console.error("Failed to load injuries dialog:", error);
    if (!cachedNbaInjuries.length) {
      els.injuriesDialogContent.innerHTML = `<p class="team-search-message is-error">${escapeHtml(t("injuryLoadError"))}</p>`;
    }
  }
}

function monthDayPage(date) {
  const [year, month, day] = date.split("-").map(Number);
  const monthName = new Intl.DateTimeFormat("en-US", { month: "long", timeZone: "UTC" })
    .format(new Date(Date.UTC(year, month - 1, day)));
  return `${monthName}_${day}`;
}

async function fetchNbaHistory() {
  const date = getIsraelDate();
  const title = monthDayPage(date);
  const url = `${WIKIPEDIA_API_URL}?action=query&prop=extracts&explaintext=1&titles=${encodeURIComponent(title)}&format=json&origin=*`;
  const data = await fetchJson(url);
  const page = Object.values(data.query?.pages || {})[0];
  if (!page?.extract) throw new Error("NBA history page did not return an extract");
  return page.extract.split(/\r?\n/)
    .filter((line) => /^\d{3,4}\s+[–-]\s+/.test(line) && /\b(?:NBA|basketball)\b/i.test(line))
    .slice(0, 5)
    .map((line) => line.replace(/^\d{3,4}\s+[–-]\s+/, "").slice(0, 180));
}

function renderNbaHistory(events) {
  if (!events.length) {
    els.nbaHistory.innerHTML = `<p class="team-search-message">${escapeHtml(t("noHistoryEvents"))}</p>`;
    return;
  }
  const title = monthDayPage(getIsraelDate()).replace("_", " ");
  els.nbaHistory.innerHTML = `
    <ul class="nba-history-list">${events.map((event) => `<li>${escapeHtml(event)}</li>`).join("")}</ul>
    <a class="player-official-link" href="https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(" ", "_"))}" target="_blank" rel="noopener noreferrer">Wikipedia ↗</a>
  `;
}

async function fetchEuroleagueAllPlayers() {
  const data = await cacheTeamData("euroleague:all-players", () => fetchJson(EURO_ROSTER_URL));
  const raw = Array.isArray(data.data) ? data.data : [];
  return raw
    .map((entry) => {
      const person = entry.person || entry;
      const club = entry.club || {};
      const name = person.name || [person.firstName, person.lastName].filter(Boolean).join(" ").trim();
      const id = person.code || entry.code || "";
      if (!name || !id) return null;
      return {
        player: {
          id,
          name,
          teamName: club.name || club.tvCode || club.code || "",
          position: entry.positionName || entry.position || "",
          height: person.height ? `${(Number(person.height) / 100).toFixed(2)} m` : "",
          image: entry.images?.headshot || entry.images?.action || ""
        },
        value: club.tvCode || club.code || "EL",
        teamName: club.name || club.code || "EuroLeague",
        position: entry.positionName || entry.position || ""
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.player.name.localeCompare(b.player.name));
}

async function fetchIsraelLeaguePlayers() {
  const standings = await cacheTeamData("standings:israel", fetchIsraelStandings).catch(() => []);
  const teams = standings.flatMap((group) => (group.rows || []).map((row) => row.team)).slice(0, 6);
  const rosterResults = await Promise.allSettled(
    teams.map((team) => fetchIsraelRoster(team).then((players) => ({ team, players })))
  );
  const seen = new Set();
  const list = [];
  rosterResults.forEach((result) => {
    if (result.status !== "fulfilled") return;
    const { team, players } = result.value;
    players.forEach((player) => {
      const key = String(player.id || player.name);
      if (!player.name || seen.has(key)) return;
      seen.add(key);
      list.push({
        player: { ...player, teamName: team.name },
        value: player.position || "",
        teamName: team.name,
        position: player.position || ""
      });
    });
  });
  return list.sort((a, b) => a.player.name.localeCompare(b.player.name));
}

function renderPlayersPanelTable() {
  const query = String(els.playersPanelSearch.value || "").trim().toLowerCase();
  const rows = query
    ? playersPanelRows.filter((row) =>
        row.player.name.toLowerCase().includes(query)
        || (row.teamName || "").toLowerCase().includes(query)
        || (row.position || "").toLowerCase().includes(query))
    : playersPanelRows;
  if (!rows.length) {
    els.playersPanelContent.innerHTML = `<p class="team-search-message">${escapeHtml(t("noPlayersFound"))}</p>`;
    return;
  }
  if (playersPanelLeague === "nba") {
    const categoryName = els.playersPanelCategory.value;
    els.playersPanelContent.innerHTML = `
      <div class="nba-leaderboard-scroll">
        <table class="nba-leaderboard">
          <thead><tr><th>#</th><th>${escapeHtml(t("playerProfile"))}</th><th>${escapeHtml(t(categoryName))}</th><th>PTS</th><th>REB</th><th>AST</th><th>STL</th><th>BLK</th></tr></thead>
          <tbody>${rows.map(({ player, value, stats }, index) => {
            const key = registerPlayer(player, "nba");
            return `<tr>
              <td>${index + 1}</td>
              <td><button class="nba-leader-player" type="button" data-player-key="${escapeHtml(key)}">${escapeHtml(player.name)}</button></td>
              <td>${escapeHtml(value)}</td><td>${escapeHtml(stats?.ppg || "—")}</td><td>${escapeHtml(stats?.rpg || "—")}</td>
              <td>${escapeHtml(stats?.apg || "—")}</td><td>${escapeHtml(stats?.stl || "—")}</td>
              <td>${escapeHtml(stats?.blk || "—")}</td>
            </tr>`;
          }).join("")}</tbody>
        </table>
      </div>
      <a class="player-official-link" href="https://www.espn.com/nba/stats" target="_blank" rel="noopener noreferrer">${escapeHtml(t("fullNbaStats"))}</a>
    `;
    return;
  }
  const sourceNote = playersPanelLeague === "euroleague" ? t("euroPlayersSource") : t("israelPlayersSource");
  const officialLink = playersPanelLeague === "euroleague"
    ? `<a class="player-official-link" href="https://www.euroleaguebasketball.net/euroleague/stats/players/" target="_blank" rel="noopener noreferrer">${escapeHtml(t("fullEuroStats"))}</a>`
    : `<a class="player-official-link" href="https://basket.co.il/stats.asp" target="_blank" rel="noopener noreferrer">${escapeHtml(t("fullIsraelStats"))}</a>`;
  els.playersPanelContent.innerHTML = `
    <p class="players-panel-note">${escapeHtml(sourceNote)}</p>
    <div class="nba-leaderboard-scroll">
      <table class="nba-leaderboard">
        <thead><tr><th>#</th><th>${escapeHtml(t("playerProfile"))}</th><th>${escapeHtml(t("team"))}</th><th>${escapeHtml(t("playerPosition"))}</th></tr></thead>
        <tbody>${rows.slice(0, 120).map(({ player, teamName, position }, index) => {
          const key = registerPlayer(player, playersPanelLeague);
          return `<tr>
            <td>${index + 1}</td>
            <td><button class="nba-leader-player" type="button" data-player-key="${escapeHtml(key)}">${escapeHtml(player.name)}</button></td>
            <td>${escapeHtml(teamName || "—")}</td>
            <td>${escapeHtml(playerPosition(position) || "—")}</td>
          </tr>`;
        }).join("")}</tbody>
      </table>
    </div>
    ${officialLink}
  `;
}

async function loadPlayersPanel() {
  const requestId = ++playersPanelRequest;
  playersPanelLeague = activeLeague;
  els.playersPanelCategoryWrap.hidden = activeLeague !== "nba";
  els.playersPanelContent.innerHTML = `<div class="skeleton"></div>`;
  try {
    let rows = [];
    if (activeLeague === "nba") {
      rows = await fetchNbaLeagueLeaders(els.playersPanelCategory.value);
    } else if (activeLeague === "euroleague") {
      rows = await fetchEuroleagueAllPlayers();
    } else {
      rows = await fetchIsraelLeaguePlayers();
    }
    if (requestId !== playersPanelRequest) return;
    playersPanelRows = rows;
    renderPlayersPanelTable();
  } catch (error) {
    if (requestId !== playersPanelRequest) return;
    console.error("Failed to load league player rankings:", error);
    els.playersPanelContent.innerHTML = `<p class="team-search-message is-error">${escapeHtml(t("leaderboardError"))}</p>`;
  }
}

async function loadNbaDashboard(force = false) {
  if (activeLeague !== "nba") return;
  const requestId = ++nbaDashboardRequest;
  if (force) {
    dataCache.delete(`nba:history:${getIsraelDate()}`);
  }
  els.nbaHistory.innerHTML = `<div class="skeleton"></div>`;
  try {
    const history = await cacheTeamData(`nba:history:${getIsraelDate()}`, fetchNbaHistory);
    if (requestId !== nbaDashboardRequest || activeLeague !== "nba") return;
    renderNbaHistory(history);
  } catch (error) {
    if (requestId !== nbaDashboardRequest || activeLeague !== "nba") return;
    console.error("Failed to load NBA historical events:", error);
    els.nbaHistory.innerHTML = `<p class="team-search-message is-error">${escapeHtml(t("historyLoadError"))}</p>`;
  }
}

async function loadTeamSearch() {
  const requestId = ++teamSearchRequestId;
  const query = normalizeTeamIdentity(els.teamSearch.value);
  if (!query) {
    lastTeamSearchMatches = [];
    renderTeamSearchResults([]);
    return;
  }

  renderTeamSearchResults([]);
  els.teamSearchResults.innerHTML = `<p class="team-search-message">${escapeHtml(t("loadingTeams"))}</p>`;
  const selectedLeague = els.teamSearchLeague.value;
  const leagueIds = selectedLeague === "all" ? Object.keys(LEAGUES) : [selectedLeague];
  const results = await Promise.allSettled(leagueIds.map((leagueId) => fetchStandings(leagueId)));
  if (requestId !== teamSearchRequestId) return;

  const matches = [];
  const errors = [];
  results.forEach((result, index) => {
    const leagueId = leagueIds[index];
    if (result.status === "rejected") {
      console.error(`Failed to load ${leagueId} teams for search:`, result.reason);
      errors.push(leagueId);
      return;
    }
    for (const group of result.value) {
      for (const row of group.rows) {
        const team = row.team;
        const searchText = [team.name, team.nameEn, team.abbreviation]
          .map(normalizeTeamIdentity).join(" ");
        if (searchText.includes(query)) matches.push({ team, leagueId });
      }
    }
  });
  lastTeamSearchMatches = matches.slice(0, 15);
  const errorMessage = errors.length === leagueIds.length
    ? t("teamSearchError")
    : errors.length
      ? `${t("teamSearchError")}: ${errors.map((leagueId) => localizedLeagueName(LEAGUES[leagueId])).join(", ")}`
      : "";
  renderTeamSearchResults(lastTeamSearchMatches, errorMessage);
}

function teamTrigger(team, leagueId, className, suffix = "") {
  const teamKey = registerTeam(team, leagueId);
  return `
    <button class="${className} team-trigger" type="button" data-team-key="${escapeHtml(teamKey)}">
      ${teamLogo(team, leagueId)}
      <span class="${className === "standing-team" ? "standing-team-name" : "team-name"}">${escapeHtml(teamName(team))}</span>
      ${suffix}
    </button>
  `;
}

function gameDetailTeam(gameTeam, leagueId, isWinner) {
  const score = gameTeam.score === "" || gameTeam.score == null ? "—" : escapeHtml(gameTeam.score);
  const logoClass = `detail-team-emblem${isWinner ? " winner-emblem" : ""}`;
  const teamKey = registerTeam(gameTeam, leagueId);
  return `
    <button class="game-detail-team${isWinner ? " is-winner" : ""}" type="button" data-team-key="${escapeHtml(teamKey)}">
      ${teamLogo(gameTeam, leagueId, logoClass)}
      <strong>${escapeHtml(teamName(gameTeam))}</strong>
      <span class="game-detail-score">${score}</span>
      ${isWinner ? `<span class="game-detail-winner">${escapeHtml(t("winner"))}</span><span class="winner-confetti" aria-hidden="true"></span>` : ""}
    </button>
  `;
}

function renderGameDialog(game, leagueId) {
  const isFinal = game.status === "final";
  const homeWinner = isFinal && Boolean(game.homeWinner);
  const awayWinner = isFinal && Boolean(game.awayWinner);
  const status = game.status === "final" ? t("final") : game.status === "live" ? t("live") : t("notStarted");
  const venue = venueLink(game);

  els.gameDialog.classList.remove("team-profile-dialog");
  els.gameDialog.classList.toggle("has-winner", homeWinner || awayWinner);
  els.gameDialog.querySelector(".eyebrow span[data-i18n]").textContent = t("gameDetails");
  els.gameDialogTitle.textContent = `${teamName(game.home)} ${t("vs")} ${teamName(game.away)}`;
  els.gameDialogContent.innerHTML = `
    <div class="game-detail-teams">
      ${gameDetailTeam(game.home, leagueId, homeWinner)}
      <span class="game-detail-vs">${escapeHtml(t("vs"))}</span>
      ${gameDetailTeam(game.away, leagueId, awayWinner)}
    </div>
    <div class="game-detail-meta">
      <span class="game-detail-status${game.status === "live" ? " is-live" : ""}">${escapeHtml(status)}</span>
      <span>${escapeHtml(formatFullDate(game.date))}</span>
      <span>${escapeHtml(game.time || t("noTime"))}</span>
      ${venue}
    </div>
    ${leagueId === "nba" && game.id && ["final", "live"].includes(game.status)
      ? `<section class="nba-game-lineups" id="nba-game-lineups" aria-live="polite">
          <h3>${escapeHtml(t("lineupTitle"))}</h3><div class="team-profile-loading"><div class="skeleton"></div></div>
        </section>`
      : ""}
  `;
  if (leagueId === "nba" && game.id && ["final", "live"].includes(game.status)) {
    loadNbaGameLineups(game, activeGameDetail);
  }
}

function buildNbaLineupPeriods(summary) {
  const teams = new Map();
  for (const teamBox of summary.boxscore?.players || []) {
    const teamId = String(teamBox.team?.id || "");
    const athletes = teamBox.statistics?.[0]?.athletes || [];
    const players = new Map(athletes
      .filter((entry) => entry.athlete?.id)
      .map((entry) => [String(entry.athlete.id), entry.athlete.displayName || entry.athlete.shortName || ""]));
    const starters = athletes.filter((entry) => entry.starter && entry.athlete?.id)
      .map((entry) => String(entry.athlete.id)).slice(0, 5);
    if (teamId && starters.length === 5) {
      teams.set(teamId, {
        name: teamBox.team.displayName || teamBox.team.name || "",
        players,
        lineup: starters,
        segmentStart: "12:00"
      });
    }
  }
  if (teams.size !== 2 || !Array.isArray(summary.plays)) return [];

  const periods = [];
  let currentPeriod = 1;
  let periodSegments = [];
  let periodSubstitutions = [];
  const addSegmentsThrough = (endClock) => {
    for (const team of teams.values()) {
      if (team.lineup.length !== 5) continue;
      periodSegments.push({
        team: team.name,
        from: team.segmentStart,
        to: endClock,
        players: team.lineup.map((id) => team.players.get(id)).filter(Boolean)
      });
      team.segmentStart = endClock;
    }
  };
  const flushPeriod = () => {
    addSegmentsThrough("0:00");
    periods.push({ number: currentPeriod, segments: periodSegments, substitutions: periodSubstitutions });
  };
  const plays = [...summary.plays].sort((a, b) => Number(a.sequenceNumber) - Number(b.sequenceNumber));
  for (const play of plays) {
    const period = Number(play.period?.number) || currentPeriod;
    if (period !== currentPeriod) {
      flushPeriod();
      currentPeriod = period;
      periodSegments = [];
      periodSubstitutions = [];
      for (const team of teams.values()) team.segmentStart = period > 4 ? "5:00" : "12:00";
    }
    if (play.type?.text !== "Substitution") continue;
    const team = teams.get(String(play.team?.id || ""));
    const incoming = String(play.participants?.[0]?.athlete?.id || "");
    const outgoing = String(play.participants?.[1]?.athlete?.id || "");
    const clock = play.clock?.displayValue || "";
    if (!team || !incoming || !outgoing || !team.players.has(incoming) || !team.players.has(outgoing)) continue;
    if (!team.lineup.includes(outgoing)) continue;
    if (team.lineup.length === 5) {
      periodSegments.push({
        team: team.name,
        from: team.segmentStart,
        to: clock,
        players: team.lineup.map((id) => team.players.get(id)).filter(Boolean)
      });
    }
    team.lineup = team.lineup.filter((id) => id !== outgoing);
    if (!team.lineup.includes(incoming)) team.lineup.push(incoming);
    team.segmentStart = clock;
    periodSubstitutions.push({
      clock,
      team: team.name,
      text: play.text || ""
    });
  }
  if (periodSegments.length || periodSubstitutions.length) flushPeriod();
  return periods;
}

function renderNbaLineupPeriods(periods) {
  const container = document.getElementById("nba-game-lineups");
  if (!container) return;
  if (!periods.length) {
    container.innerHTML = `<h3>${escapeHtml(t("lineupTitle"))}</h3><p class="team-search-message">${escapeHtml(t("lineupUnavailable"))}</p>`;
    return;
  }
  container.innerHTML = `
    <h3>${escapeHtml(t("lineupTitle"))}</h3>
    ${periods.map((period) => `
      <details class="nba-lineup-period" ${period.number === 1 ? "open" : ""}>
        <summary>${escapeHtml(period.number <= 4 ? `Q${period.number}` : `OT${period.number - 4}`)}</summary>
        <div class="nba-lineup-teams">${[...new Set(period.segments.map((segment) => segment.team))].map((teamName) => `
          <section><h4>${escapeHtml(teamName)}</h4><ol>${period.segments.filter((segment) => segment.team === teamName).map((segment) => `
            <li><time>${escapeHtml(segment.from)}–${escapeHtml(segment.to)}</time><span>${segment.players.map(escapeHtml).join(", ")}</span></li>
          `).join("")}</ol></section>
        `).join("")}</div>
        ${period.substitutions.length ? `<h4>${escapeHtml(t("substitutions"))}</h4>
          <ul class="nba-substitution-list">${period.substitutions.map((substitution) => `
            <li><time>${escapeHtml(substitution.clock)}</time><span>${escapeHtml(substitution.team)}</span>${escapeHtml(substitution.text)}</li>
          `).join("")}</ul>` : ""}
      </details>
    `).join("")}
    <a class="player-official-link" href="https://www.espn.com/nba/scoreboard" target="_blank" rel="noopener noreferrer">ESPN ↗</a>
  `;
}

async function loadNbaGameLineups(game, details) {
  try {
    const summary = await cacheTeamData(`nba:game-summary:${game.id}`, () => fetchJson(
      `${ESPN_GAME_SUMMARY_URL}?event=${encodeURIComponent(game.id)}`
    ));
    if (activeGameDetail !== details || !els.gameDialog.open) return;
    renderNbaLineupPeriods(buildNbaLineupPeriods(summary));
  } catch (error) {
    console.error(`Failed to load lineups for NBA game ${game.id}:`, error);
    const container = document.getElementById("nba-game-lineups");
    if (container && activeGameDetail === details) {
      container.innerHTML = `<h3>${escapeHtml(t("lineupTitle"))}</h3><p class="team-search-message is-error">${escapeHtml(t("lineupUnavailable"))}</p>`;
    }
  }
}

function findTeamStanding(team, groups) {
  for (const group of groups) {
    const row = group.rows.find((entry) => isSameTeam(entry.team, team));
    if (!row) continue;
    return {
      rank: row.rank,
      group: group.nameKey ? t(group.nameKey) : group.name
    };
  }
  return null;
}

function renderTeamProfileLoading(profile) {
  els.gameDialog.classList.remove("has-winner");
  els.gameDialog.classList.add("team-profile-dialog");
  els.gameDialog.querySelector(".eyebrow span[data-i18n]").textContent = t("teamProfile");
  els.gameDialogTitle.textContent = teamName(profile.team);
  els.gameDialogContent.innerHTML = `
    <div class="team-profile-loading">
      <div class="skeleton"></div>
      <div class="skeleton"></div>
      <div class="skeleton"></div>
    </div>
  `;
}

function renderTeamRoster(players, leagueId) {
  if (!players.length) return emptyState(t("rosterUnavailable"));
  return `
    <div class="team-roster-grid">
      ${players.map((player) => {
        const key = registerPlayer(player, leagueId);
        return `
        <button class="roster-player" type="button" data-player-key="${escapeHtml(key)}"
          aria-label="${escapeHtml(`${player.name} — ${t("playerProfile")}`)}">
          ${player.image
            ? `<img class="roster-player-photo" src="${escapeHtml(player.image)}" alt="" loading="lazy">`
            : `<span class="roster-player-photo is-empty" aria-hidden="true">#</span>`}
          <span class="roster-player-copy">
            <strong>${escapeHtml(player.name)}</strong>
            <span>${player.number ? `#${escapeHtml(player.number)}` : ""}${player.position ? ` · ${escapeHtml(playerPosition(player.position))}` : ""}${player.detail ? ` · ${escapeHtml(player.detail)}` : ""}</span>
          </span>
        </button>
      `;}).join("")}
    </div>
  `;
}

function renderTeamUpcomingGames(games, team, leagueId) {
  if (!games.length) return emptyState(t("noTeamGames"));
  return `
    <div class="team-next-games">
      ${games.map((game) => {
        const isHome = isSameTeam(game.home, team);
        const opponent = isHome ? game.away : game.home;
        return `
          <article class="team-next-game">
            <div class="team-next-game-date">
              <span>${escapeHtml(formatDay(game.date, { weekday: "short", day: "numeric", month: "short" }))}</span>
              <time>${escapeHtml(game.time || t("noTimeUpcoming"))}</time>
            </div>
            ${teamTrigger(opponent, leagueId, "team-next-game-opponent", `<span>${escapeHtml(isHome ? t("homeGame") : t("awayGame"))}</span>`)}
            ${venueLink(game, "team-next-game-venue")}
          </article>
        `;
      }).join("")}
    </div>
  `;
}

function renderTeamProfile(profile, results) {
  const { team, leagueId } = profile;
  const [rosterResult, scheduleResult, standingResult, coachResult] = results;
  let standingHtml;
  if (standingResult.status === "rejected") {
    standingHtml = emptyState(t("standingsError"), t("standingsDetail"));
  } else if (standingResult.value) {
    const standing = standingResult.value;
    standingHtml = `
      <div class="team-rank-card">
        <span>${escapeHtml(t("leagueRank"))}</span>
        <strong>#${escapeHtml(standing.rank)}</strong>
        <span>${escapeHtml(standing.group)}</span>
      </div>
    `;
  } else {
    standingHtml = emptyState(t("noTeamRank"));
  }
  const rosterHtml = rosterResult.status === "rejected"
    ? emptyState(t("rosterError"), t("rosterUnavailable"))
    : renderTeamRoster(rosterResult.value, leagueId);
  const scheduleHtml = scheduleResult.status === "rejected"
    ? emptyState(t("teamScheduleError"), t("retrySoon"))
    : renderTeamUpcomingGames(scheduleResult.value, team, leagueId);
  const rosterCount = rosterResult.status === "fulfilled" ? rosterResult.value.length : "";
  const coachName = coachResult?.status === "fulfilled" ? coachResult.value : "";

  els.gameDialog.classList.add("team-profile-dialog");
  els.gameDialog.classList.remove("has-winner");
  els.gameDialog.querySelector(".eyebrow span[data-i18n]").textContent = t("teamProfile");
  els.gameDialogTitle.textContent = teamName(team);
  els.gameDialogContent.innerHTML = `
    <div class="team-profile">
      <header class="team-profile-overview">
        ${teamLogo(team, leagueId, "team-profile-logo")}
        <div class="team-profile-name">
          <span>${escapeHtml(localizedLeagueName(LEAGUES[leagueId]))}</span>
          <strong>${escapeHtml(teamName(team))}</strong>
        </div>
        ${standingHtml}
      </header>
      ${leagueId === "nba" ? `
        <section class="team-profile-section">
          <h3>${escapeHtml(t("headCoach"))}</h3>
          <p class="team-coach-name">${escapeHtml(coachName || t("noCoachInfo"))}</p>
        </section>
      ` : ""}
      <section class="team-profile-section">
        <h3>${escapeHtml(t("roster"))}<span>${rosterCount}</span></h3>
        ${rosterHtml}
      </section>
      <section class="team-profile-section">
        <h3>${escapeHtml(t("nextTeamGames"))}</h3>
        ${scheduleHtml}
      </section>
    </div>
  `;
}

async function loadTeamProfile(profile, requestId) {
  const results = await Promise.allSettled([
    fetchTeamRoster(profile.team, profile.leagueId),
    fetchTeamSchedule(profile.team, profile.leagueId),
    fetchStandings(profile.leagueId).then((groups) => findTeamStanding(profile.team, groups)),
    profile.leagueId === "nba" ? fetchNbaHeadCoach(profile.team) : Promise.resolve("")
  ]);
  if (requestId !== teamProfileRequestId || activeTeamProfile?.key !== profile.key) return;
  const sections = ["team roster", "team schedule", "team standings", "team head coach"];
  results.forEach((result, index) => {
    if (result.status === "rejected") {
      console.error(`Failed to load ${sections[index]} for ${teamName(profile.team)}:`, result.reason);
    }
  });
  profile.results = results;
  renderTeamProfile(profile, results);
}

function playerFollowButtonMarkup(profile) {
  const following = isFollowingPlayer(profile.leagueId, profile.player);
  return `<button class="player-follow-button" type="button" data-player-follow
    aria-pressed="${following}">${escapeHtml(t(following ? "unfollowPlayer" : "followPlayer"))}</button>`;
}

function loadFantasyTeam() {
  try {
    const raw = JSON.parse(localStorage.getItem(FANTASY_TEAM_STORAGE_KEY) || "[]");
    return Array.isArray(raw) ? raw.slice(0, MAX_FANTASY_PLAYERS) : [];
  } catch {
    return [];
  }
}

let fantasyTeam = loadFantasyTeam();

function saveFantasyTeam() {
  try {
    localStorage.setItem(FANTASY_TEAM_STORAGE_KEY, JSON.stringify(fantasyTeam));
  } catch (error) {
    console.error("Failed to save fantasy team:", error);
  }
}

function fantasyPlayerKey(leagueId, player) {
  return `${leagueId}:${player.id || player.name}`;
}

function isInFantasyTeam(leagueId, player) {
  const key = fantasyPlayerKey(leagueId, player);
  return fantasyTeam.some((entry) => entry.key === key);
}

function suggestFantasySlot(positionText) {
  const pos = String(positionText || "").toLowerCase();
  if (/point|\bpg\b|רכז/.test(pos)) return "PG";
  if (/shooting|\bsg\b|קלע/.test(pos)) return "SG";
  if (/small|\bsf\b/.test(pos)) return "SF";
  if (/power|\bpf\b/.test(pos)) return "PF";
  if (/center|\bc\b|סנטר/.test(pos)) return "C";
  const taken = new Set(fantasyTeam.map((entry) => entry.slot));
  return ["PG", "SG", "SF", "PF", "C"].find((slot) => !taken.has(slot)) || "BENCH";
}

function syncFantasyStatsForEntry(entry, stats) {
  if (!entry || !stats) return false;
  let changed = false;
  const fields = ["ppg", "rpg", "apg", "stl", "blk"];
  entry.stats = entry.stats || {};
  fields.forEach((field) => {
    const val = stats[field] ?? "";
    if (val !== "" && entry.stats[field] !== val) {
      entry.stats[field] = val;
      changed = true;
    }
  });
  if (stats.position && !entry.player.position) {
    entry.player.position = stats.position;
    changed = true;
  }
  return changed;
}

async function refreshMissingFantasyStats() {
  const missing = fantasyTeam.filter((entry) => !entry.stats?.ppg && !entry.stats?.rpg && !entry.stats?.apg);
  if (!missing.length) return;
  const results = await Promise.allSettled(
    missing.map((entry) => fetchPlayerStats(entry.player, entry.leagueId).then((stats) => ({ entry, stats })))
  );
  let anyChanged = false;
  results.forEach((result) => {
    if (result.status === "fulfilled" && syncFantasyStatsForEntry(result.value.entry, result.value.stats)) {
      anyChanged = true;
    }
  });
  if (anyChanged) {
    saveFantasyTeam();
    renderFantasyTeam();
  }
}

function toggleFantasyPlayer(profile) {
  const key = fantasyPlayerKey(profile.leagueId, profile.player);
  const existingIndex = fantasyTeam.findIndex((entry) => entry.key === key);
  if (existingIndex >= 0) {
    fantasyTeam.splice(existingIndex, 1);
  } else {
    if (fantasyTeam.length >= MAX_FANTASY_PLAYERS) {
      alert(t("fantasyFull"));
      return;
    }
    const stats = profile.statsResult?.status === "fulfilled" ? profile.statsResult.value : {};
    const teamName = profile.player.teamName || activeTeamProfile?.team?.name || "";
    const entry = {
      key,
      leagueId: profile.leagueId,
      player: {
        id: profile.player.id,
        name: profile.player.name,
        image: profile.player.image || "",
        position: stats.position || profile.player.position || "",
        teamName
      },
      stats: {
        ppg: stats.ppg || "",
        rpg: stats.rpg || "",
        apg: stats.apg || "",
        stl: stats.stl || "",
        blk: stats.blk || ""
      },
      slot: suggestFantasySlot(stats.position || profile.player.position)
    };
    fantasyTeam.push(entry);
    if (!entry.stats.ppg && !entry.stats.rpg && !entry.stats.apg) {
      fetchPlayerStats(entry.player, entry.leagueId)
        .then((fetched) => {
          if (syncFantasyStatsForEntry(entry, fetched)) {
            saveFantasyTeam();
            renderFantasyTeam();
          }
        })
        .catch(() => {});
    }
  }
  saveFantasyTeam();
  renderFantasyTeam();
  renderPlayerProfileIfOpen();
}

function playerFantasyButtonMarkup(profile) {
  const inTeam = isInFantasyTeam(profile.leagueId, profile.player);
  return `<button class="player-fantasy-button${inTeam ? " is-active" : ""}" type="button" data-player-fantasy
    aria-pressed="${inTeam}">${escapeHtml(t(inTeam ? "fantasyRemovePlayer" : "fantasyAddPlayer"))}</button>`;
}

function renderFantasyTeam() {
  if (!els.fantasySummary || !els.fantasyRoster) return;
  const totalPpg = fantasyTeam.reduce((sum, entry) => sum + (Number(entry.stats?.ppg) || 0), 0);
  const totalRpg = fantasyTeam.reduce((sum, entry) => sum + (Number(entry.stats?.rpg) || 0), 0);
  const totalApg = fantasyTeam.reduce((sum, entry) => sum + (Number(entry.stats?.apg) || 0), 0);
  const totalStl = fantasyTeam.reduce((sum, entry) => sum + (Number(entry.stats?.stl) || 0), 0);
  const totalBlk = fantasyTeam.reduce((sum, entry) => sum + (Number(entry.stats?.blk) || 0), 0);
  els.fantasySummary.innerHTML = `
    <div class="fantasy-stat"><strong>${fantasyTeam.length}/${MAX_FANTASY_PLAYERS}</strong><span>${escapeHtml(t("fantasyPlayersCount"))}</span></div>
    <div class="fantasy-stat"><strong>${totalPpg ? totalPpg.toFixed(1) : "—"}</strong><span>${escapeHtml(t("fantasyTotalPpg"))}</span></div>
    <div class="fantasy-stat"><strong>${totalRpg ? totalRpg.toFixed(1) : "—"}</strong><span>${escapeHtml(t("fantasyTotalRpg"))}</span></div>
    <div class="fantasy-stat"><strong>${totalApg ? totalApg.toFixed(1) : "—"}</strong><span>${escapeHtml(t("fantasyTotalApg"))}</span></div>
    <div class="fantasy-stat"><strong>${totalStl ? totalStl.toFixed(1) : "—"}</strong><span>${escapeHtml(t("fantasyTotalStl"))}</span></div>
    <div class="fantasy-stat"><strong>${totalBlk ? totalBlk.toFixed(1) : "—"}</strong><span>${escapeHtml(t("fantasyTotalBlk"))}</span></div>
  `;
  els.fantasyClearButton.hidden = fantasyTeam.length === 0;
  if (!fantasyTeam.length) {
    els.fantasyRoster.innerHTML = `<p class="team-search-message">${escapeHtml(t("fantasyEmpty"))}</p>`;
    return;
  }
  const slotOptions = ["PG", "SG", "SF", "PF", "C", "BENCH"];
  els.fantasyRoster.innerHTML = fantasyTeam.map((entry) => {
    const regKey = registerPlayer(entry.player, entry.leagueId);
    const leagueLabel = localizedLeagueName(LEAGUES[entry.leagueId] || LEAGUES.nba);
    const statLine = [
      entry.stats?.ppg ? `${entry.stats.ppg} PPG` : "",
      entry.stats?.rpg ? `${entry.stats.rpg} RPG` : "",
      entry.stats?.apg ? `${entry.stats.apg} APG` : "",
      entry.stats?.stl ? `${entry.stats.stl} STL` : "",
      entry.stats?.blk ? `${entry.stats.blk} BLK` : ""
    ].filter(Boolean).join(" · ");
    return `
      <div class="fantasy-player-row">
        <select class="fantasy-slot-select" data-fantasy-slot="${escapeHtml(entry.key)}" aria-label="Position">
          ${slotOptions.map((slot) => `<option value="${slot}"${entry.slot === slot ? " selected" : ""}>${escapeHtml(t(`fantasySlot${slot}`))}</option>`).join("")}
        </select>
        <div class="fantasy-player-info">
          <button class="nba-leader-player" type="button" data-player-key="${escapeHtml(regKey)}">${escapeHtml(entry.player.name)}</button>
          <small>${escapeHtml([entry.player.teamName, leagueLabel].filter(Boolean).join(" · "))}${statLine ? ` · ${escapeHtml(statLine)}` : ""}</small>
        </div>
        <button class="fantasy-remove-button" type="button" data-fantasy-remove="${escapeHtml(entry.key)}" aria-label="${escapeHtml(t("fantasyRemovePlayer"))}">×</button>
      </div>
    `;
  }).join("");
}

function openFantasyDialog() {
  renderFantasyTeam();
  if (!els.fantasyDialog.open) els.fantasyDialog.showModal();
  refreshMissingFantasyStats();
}

function renderPlayerProfileLoading(profile) {
  const { player } = profile;
  els.gameDialog.classList.remove("has-winner");
  els.gameDialog.classList.add("team-profile-dialog");
  els.gameDialog.querySelector(".eyebrow span[data-i18n]").textContent = t("playerProfile");
  els.gameDialogTitle.textContent = player.name;
  els.gameDialogContent.innerHTML = `
    <div class="player-profile">
      <div class="player-profile-actions">
        ${activeTeamProfile ? `<button class="player-profile-back" type="button" data-player-back>${escapeHtml(t("backToRoster"))}</button>` : ""}
        ${playerFollowButtonMarkup(profile)}
        ${playerFantasyButtonMarkup(profile)}
      </div>
      <div class="team-profile-loading">
        <div class="skeleton"></div>
        <div class="skeleton"></div>
      </div>
    </div>
  `;
}

function renderPlayerProfile(profile, statsResult) {
  const { player, leagueId } = profile;
  const stats = statsResult.status === "fulfilled" ? statsResult.value : {};
  const age = player.age || calculateAge(stats.dateOfBirth || player.dateOfBirth);
  const position = playerPosition(stats.position || player.position);
  const birthplace = player.birthplace || stats.birthplace || "";
  const nationality = stats.nationality || player.nationality || "";
  const height = stats.detail || player.detail || "";
  const currentTeam = player.teamName || activeTeamProfile?.team?.name || "";
  const facts = [
    { label: t("playerCurrentTeam"), value: currentTeam },
    { label: t("playerAge"), value: age },
    { label: t("playerPosition"), value: position },
    { label: t("playerBorn"), value: birthplace },
    { label: t("playerNationality"), value: nationality },
    { label: t("playerHeight"), value: height }
  ].filter((fact) => fact.value);
  const averageStats = [
    { label: t("pointsPerGame"), value: stats.ppg },
    { label: t("reboundsPerGame"), value: stats.rpg },
    { label: t("assistsPerGame"), value: stats.apg },
    { label: "STL", value: stats.stl },
    { label: "BLK", value: stats.blk }
  ].filter((stat) => stat.value !== "" && stat.value != null);
  const allStats = Array.isArray(stats.allStats) ? stats.allStats : [];
  const statCards = allStats.length
    ? allStats.map((stat) => ({ label: stat.label, value: stat.value }))
    : averageStats;
  const statsHtml = statsResult.status === "rejected"
    ? emptyState(t("playerStatsError"), t("retrySoon"))
    : statCards.length
      ? `<div class="player-stat-grid">${statCards.map((stat) => `
          <div class="player-stat-card"><strong>${escapeHtml(stat.value)}</strong><span>${escapeHtml(stat.label)}</span></div>
        `).join("")}</div>`
      : emptyState(t("playerStatsUnavailable"));
  const officialUrl = leagueId === "israel" && player.id
    ? `https://basket.co.il/Player.asp?PlayerId=${encodeURIComponent(player.id)}`
    : "";

  els.gameDialog.classList.add("team-profile-dialog");
  els.gameDialog.classList.remove("has-winner");
  els.gameDialog.querySelector(".eyebrow span[data-i18n]").textContent = t("playerProfile");
  els.gameDialogTitle.textContent = player.name;
  els.gameDialogContent.innerHTML = `
    <div class="player-profile">
      <div class="player-profile-actions">
        ${activeTeamProfile ? `<button class="player-profile-back" type="button" data-player-back>${escapeHtml(t("backToRoster"))}</button>` : ""}
        ${playerFollowButtonMarkup(profile)}
        ${playerFantasyButtonMarkup(profile)}
      </div>
      <header class="player-profile-overview">
        ${player.image
          ? `<img class="player-profile-photo" src="${escapeHtml(player.image)}" alt="" loading="lazy">`
          : `<span class="player-profile-photo is-empty" aria-hidden="true">#</span>`}
        <div class="player-profile-facts">
          ${facts.map((fact) => `<div><span>${escapeHtml(fact.label)}</span><strong>${escapeHtml(fact.value)}</strong></div>`).join("")}
        </div>
      </header>
      <section class="team-profile-section">
        <h3>${escapeHtml(allStats.length ? t("playerRosterStats") : t("playerSeasonStats"))}</h3>
        ${statsHtml}
      </section>
      <section class="team-profile-section player-career-section" id="player-career-section">
        <h3>${escapeHtml(t("playerCareerTitle"))}</h3>
        ${currentTeam ? `<div class="player-current-team-badge">${escapeHtml(t("playerCurrentTeam"))}: <strong>${escapeHtml(currentTeam)}</strong></div>` : ""}
        <div id="player-career-wiki"><p class="team-search-message">${escapeHtml(t("playerCareerLoading"))}</p></div>
      </section>
      ${officialUrl ? `<a class="player-official-link" href="${escapeHtml(officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("officialPlayerProfile"))} ↗</a>` : ""}
    </div>
  `;
}

async function loadPlayerCareerHistory(profile, requestId) {
  try {
    const wikiInfo = await fetchBasketballWikipediaSummary(profile.player.name);
    if (requestId !== playerProfileRequestId || activePlayerProfile?.key !== profile.key) return;
    const container = document.getElementById("player-career-wiki");
    if (!container) return;
    if (!wikiInfo) {
      container.innerHTML = `<p class="team-search-message">${escapeHtml(t("playerCareerUnavailable"))}</p>`;
      return;
    }
    container.innerHTML = `
      <p class="player-career-extract">${escapeHtml(wikiInfo.extract)}</p>
      <a class="player-official-link" href="${escapeHtml(wikiInfo.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("scorerAiWikiLabel"))} ↗</a>
    `;
  } catch (error) {
    if (requestId !== playerProfileRequestId || activePlayerProfile?.key !== profile.key) return;
    const container = document.getElementById("player-career-wiki");
    if (container) container.innerHTML = `<p class="team-search-message">${escapeHtml(t("playerCareerUnavailable"))}</p>`;
  }
}

async function loadPlayerProfile(profile, requestId) {
  const statsResult = (await Promise.allSettled([fetchPlayerStats(profile.player, profile.leagueId)]))[0];
  if (requestId !== playerProfileRequestId || activePlayerProfile?.key !== profile.key) return;
  if (statsResult.status === "rejected") {
    console.error(`Failed to load player stats for ${profile.player.name}:`, statsResult.reason);
  }
  profile.statsResult = statsResult;
  if (statsResult.status === "fulfilled") {
    const existing = fantasyTeam.find((entry) => entry.key === fantasyPlayerKey(profile.leagueId, profile.player));
    if (existing && syncFantasyStatsForEntry(existing, statsResult.value)) {
      saveFantasyTeam();
      renderFantasyTeam();
    }
  }
  renderPlayerProfile(profile, statsResult);
  loadPlayerCareerHistory(profile, requestId);
}

function showPlayerDialog(key) {
  const details = playerDetailsByKey.get(key);
  if (!details) return;
  activeGameDetail = null;
  activePlayerProfile = { ...details, key, statsResult: null };
  const requestId = ++playerProfileRequestId;
  renderPlayerProfileLoading(activePlayerProfile);
  if (!els.gameDialog.open) els.gameDialog.showModal();
  loadPlayerProfile(activePlayerProfile, requestId);
}

function renderPlayerProfileIfOpen() {
  if (!activePlayerProfile || !els.gameDialog.open) return;
  if (activePlayerProfile.statsResult) renderPlayerProfile(activePlayerProfile, activePlayerProfile.statsResult);
  else renderPlayerProfileLoading(activePlayerProfile);
}

function returnToTeamRoster() {
  if (!activeTeamProfile) return;
  activePlayerProfile = null;
  playerProfileRequestId += 1;
  if (activeTeamProfile.results) {
    renderTeamProfile(activeTeamProfile, activeTeamProfile.results);
    return;
  }
  renderTeamProfileLoading(activeTeamProfile);
  loadTeamProfile(activeTeamProfile, ++teamProfileRequestId);
}

async function fetchIsraelGameVenue(game) {
  if (!/^\d+$/.test(String(game.id || ""))) return "";
  const url = `${ISRAEL_GAME_PROXY_URL}${encodeURIComponent(game.id)}&lang=en`;
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error(`Winner League game details unavailable (${response.status})`);
  const text = await response.text();
  return text.match(/^#{1,6}\s+([^,\r\n]+),\s*(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/im)?.[1]?.trim() || "";
}

async function loadIsraelGameVenue(details, requestId) {
  try {
    const venue = await fetchIsraelGameVenue(details.game);
    if (!venue || requestId !== gameVenueRequestId || activeGameDetail !== details) return;
    details.game.venue = venue;
    details.game.city = ISRAEL_ARENA_CITIES[venue.trim().toLowerCase()] || details.game.city;
    renderGameDialog(details.game, details.leagueId);
  } catch (error) {
    console.error(`Failed to load game arena for ${details.game.id}:`, error);
  }
}

function showTeamDialog(key) {
  const profile = teamDetailsByKey.get(key);
  if (!profile) return;
  activeGameDetail = null;
  activePlayerProfile = null;
  playerProfileRequestId += 1;
  gameVenueRequestId += 1;
  activeTeamProfile = { ...profile, key };
  const requestId = ++teamProfileRequestId;
  renderTeamProfileLoading(activeTeamProfile);
  if (!els.gameDialog.open) els.gameDialog.showModal();
  loadTeamProfile(activeTeamProfile, requestId);
}

let winnerAnnouncementTimer = null;
let winnerVoices = [];

function loadWinnerVoices() {
  try {
    if ("speechSynthesis" in window) {
      winnerVoices = window.speechSynthesis.getVoices() || [];
    }
  } catch (_) {}
}

if ("speechSynthesis" in window) {
  loadWinnerVoices();
  window.speechSynthesis.addEventListener("voiceschanged", loadWinnerVoices);
}

function pickCoolAnnouncerVoice(language = activeLanguage) {
  if (!winnerVoices.length) loadWinnerVoices();
  const preferred = language === "he"
    ? [
        /microsoft.*(?:avri|hila).*(?:natural|online)/i,
        /google.*(?:hebrew|עברית)/i,
        /(?:carmit|asaf)/i,
        /^he[-_]?il/i,
        /^he\b/i
      ]
    : [
        /microsoft.*(?:andrew|guy|christopher|brian|steffan|ryan|davis).*(?:natural|online)/i,
        /google uk english male/i,
        /google us english/i,
        /(?:daniel|alex|aaron|fred|arthur|oliver|tom)/i,
        /^en[-_](?:us|gb|ca|au)/i
      ];
  for (const pattern of preferred) {
    const match = winnerVoices.find((voice) => pattern.test(voice.name) || pattern.test(voice.lang));
    if (match) return match;
  }
  return null;
}

function stopWinnerAnnouncement() {
  if (winnerAnnouncementTimer) {
    clearTimeout(winnerAnnouncementTimer);
    winnerAnnouncementTimer = null;
  }
  try {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  } catch (_) {}
}

function playWinnerFanfare(stage = "intro") {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const addTone = (freq, start, duration, type = "sawtooth", peak = 0.08) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(type === "sawtooth" ? 1600 : 2400, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(peak, start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    };

    if (stage === "intro") {
      // Deep arena drum hit + rising brass stab
      addTone(98, now, 0.35, "sine", 0.22);
      addTone(130.81, now + 0.04, 0.42, "triangle", 0.14);
      addTone(392.0, now + 0.12, 0.26, "sawtooth", 0.055);
      addTone(493.88, now + 0.22, 0.28, "sawtooth", 0.055);
      addTone(587.33, now + 0.32, 0.45, "sawtooth", 0.06);
      setTimeout(() => ctx.close().catch(() => {}), 1000);
    } else {
      // Big triumphant chord hit for the winning team
      addTone(130.81, now, 0.75, "sine", 0.2);
      [261.63, 329.63, 392.0, 523.25, 659.25].forEach((freq, i) => {
        addTone(freq, now + i * 0.02, 0.75, "sawtooth", 0.045);
      });
      setTimeout(() => ctx.close().catch(() => {}), 1100);
    }
  } catch (_) {}
}

function announceGameWinner(game) {
  stopWinnerAnnouncement();
  if (!game || game.status !== "final") return;
  const winnerTeam = game.homeWinner ? game.home : game.awayWinner ? game.away : null;
  if (!winnerTeam) return;
  const isHe = activeLanguage === "he";
  const winnerName = isHe ? (winnerTeam.name || winnerTeam.nameEn || "") : (winnerTeam.nameEn || winnerTeam.name || "");
  if (!winnerName) return;

  playWinnerFanfare("intro");

  if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") return;
  try {
    const voice = pickCoolAnnouncerVoice(activeLanguage);
    const introText = isHe ? "והמנצחת היא..." : "And the winner is...";
    const targetLang = voice?.lang || (isHe ? "he-IL" : "en-US");

    const intro = new SpeechSynthesisUtterance(introText);
    intro.lang = targetLang;
    if (voice) intro.voice = voice;
    intro.rate = isHe ? 0.92 : 0.88;
    intro.pitch = isHe ? 0.88 : 0.84;
    intro.volume = 1;

    const teamSpeech = new SpeechSynthesisUtterance(`${winnerName}!`);
    teamSpeech.lang = isHe && /[a-z]/i.test(winnerName) && !/[\u0590-\u05ff]/.test(winnerName) ? "en-US" : targetLang;
    if (voice && teamSpeech.lang === targetLang) teamSpeech.voice = voice;
    else if (teamSpeech.lang === "en-US") {
      const enVoice = pickCoolAnnouncerVoice("en");
      if (enVoice) teamSpeech.voice = enVoice;
    }
    teamSpeech.rate = isHe ? 0.9 : 0.85;
    teamSpeech.pitch = isHe ? 0.82 : 0.78;
    teamSpeech.volume = 1;

    intro.onend = () => {
      winnerAnnouncementTimer = setTimeout(() => {
        playWinnerFanfare("reveal");
        try {
          window.speechSynthesis.speak(teamSpeech);
        } catch (_) {}
      }, 480);
    };

    winnerAnnouncementTimer = setTimeout(() => {
      try {
        window.speechSynthesis.speak(intro);
      } catch (_) {}
    }, 260);
  } catch (_) {}
}

function showGameDialog(key) {
  const details = gameDetailsByKey.get(key);
  if (!details) return;
  activeTeamProfile = null;
  activePlayerProfile = null;
  teamProfileRequestId += 1;
  playerProfileRequestId += 1;
  gameVenueRequestId += 1;
  activeGameDetail = details;
  renderGameDialog(details.game, details.leagueId);
  if (!els.gameDialog.open) els.gameDialog.showModal();
  announceGameWinner(details.game);
  if (details.leagueId === "israel" && !details.game.venue) {
    loadIsraelGameVenue(details, gameVenueRequestId);
  }
}

function activateGameCard(event) {
  if (event.target.closest("[data-game-venue-link]")) return;
  const teamTrigger = event.target.closest("[data-team-key]");
  if (teamTrigger && event.currentTarget.contains(teamTrigger)) {
    showTeamDialog(teamTrigger.dataset.teamKey);
    return;
  }
  const card = event.target.closest("[data-game-key]");
  if (card && event.currentTarget.contains(card)) showGameDialog(card.dataset.gameKey);
}

function renderGames(games, date, weekGames = []) {
  const matching = (weekView ? weekGames : games.filter((game) => game.date === date)).sort(compareGames);
  if (!matching.length) {
    els.gamesList.innerHTML = weekView
      ? emptyState(t("noUpcoming"), t("noUpcomingDetail"))
      : emptyState(t("noGamesDate"), t("noGamesDateDetail"));
    return;
  }
  els.gamesList.innerHTML = matching.map((game) => gameCard(game, activeLeague)).join("");
}

function renderUpcoming(games) {
  els.upcomingCount.textContent = String(games.length);
  if (!games.length) {
    els.upcomingList.innerHTML = emptyState(t("noUpcoming"), t("noUpcomingDetail"));
    return;
  }
  els.upcomingList.innerHTML = games.map((game) => upcomingCard(game, activeLeague)).join("");
}

function renderStandings(groups) {
  const extraLabel = activeLeague === "nba" ? t("percentage") : t("pointDiff");
  const displayGroups = activeLeague === "nba" && nbaStandingsMode === "combined"
    ? [{
      nameKey: "nbaOverall",
      rows: groups.flatMap((group) => group.rows)
        .sort((a, b) => b.winPercent - a.winPercent || b.wins - a.wins || a.team.name.localeCompare(b.team.name))
        .map((row, index) => ({ ...row, rank: index + 1 }))
    }]
    : groups;
  els.standingsPanel.innerHTML = displayGroups.map((group) => {
    const groupName = group.nameKey ? t(group.nameKey) : group.name;
    return `
    <section class="standings-group" aria-label="${escapeHtml(groupName)}">
      <header class="standings-group-header">
        <h3>${escapeHtml(groupName)}</h3>
        <span>${group.rows.length}</span>
      </header>
      <div class="standings-scroll">
        <table class="standings-table">
          <thead><tr>
            <th>${escapeHtml(t("rank"))}</th><th>${escapeHtml(t("team"))}</th>
            <th>${escapeHtml(t("played"))}</th><th>${escapeHtml(t("wins"))}</th>
            <th>${escapeHtml(t("losses"))}</th><th>${escapeHtml(extraLabel)}</th>
          </tr></thead>
          <tbody>${group.rows.map((row) => `
            <tr>
              <td class="standing-rank">${escapeHtml(row.rank)}</td>
              <td>${teamTrigger(row.team, activeLeague, "standing-team")}</td>
              <td class="standing-stat">${escapeHtml(row.played)}</td>
              <td class="standing-stat">${escapeHtml(row.wins)}</td>
              <td class="standing-stat">${escapeHtml(row.losses)}</td>
              <td class="standing-stat">${escapeHtml(row.extra)}</td>
            </tr>
          `).join("")}</tbody>
        </table>
      </div>
    </section>
  `;
  }).join("");
}

function syncViewMode() {
  const showGames = !standingsView && !playersView;
  const dayActive = showGames && !weekView;
  const weekActive = showGames && weekView;
  els.dateToolbar.hidden = !dayActive;
  els.gamesList.hidden = !showGames;
  els.loadMoreRow.hidden = !showGames;
  els.standingsPanel.hidden = !standingsView;
  els.playersPanel.hidden = !playersView;
  els.nbaStandingsToggle.hidden = !(standingsView && activeLeague === "nba");
  els.combinedStandingsButton.classList.toggle("is-active", nbaStandingsMode === "combined");
  els.combinedStandingsButton.setAttribute("aria-pressed", String(nbaStandingsMode === "combined"));
  els.divisionStandingsButton.classList.toggle("is-active", nbaStandingsMode === "division");
  els.divisionStandingsButton.setAttribute("aria-pressed", String(nbaStandingsMode === "division"));
  els.conferenceStandingsButton.classList.toggle("is-active", nbaStandingsMode === "conference");
  els.conferenceStandingsButton.setAttribute("aria-pressed", String(nbaStandingsMode === "conference"));
  els.scoresTitle.textContent = playersView
    ? `${t("playerRankingsTitle")} · ${localizedLeagueName(LEAGUES[activeLeague])}`
    : standingsView
      ? t("standings")
      : t("scoresAndGames");
  els.dayViewButton.classList.toggle("is-active", dayActive);
  els.dayViewButton.setAttribute("aria-pressed", String(dayActive));
  els.weekViewButton.classList.toggle("is-active", weekActive);
  els.weekViewButton.setAttribute("aria-pressed", String(weekActive));
  els.standingsViewButton.classList.toggle("is-active", standingsView);
  els.standingsViewButton.setAttribute("aria-pressed", String(standingsView));
  els.playersViewButton.classList.toggle("is-active", playersView);
  els.playersViewButton.setAttribute("aria-pressed", String(playersView));
}

function updateLeagueLabels() {
  const league = LEAGUES[activeLeague];
  els.nbaDashboard.hidden = activeLeague !== "nba";
  const leagueName = localizedLeagueName(league);
  els.pageTitle.innerHTML = `${activeLanguage === "he" ? "תוצאות" : "Scores"} <span>${escapeHtml(leagueName)}</span>`;
  els.description.textContent = activeLanguage === "en" ? league.descriptionEn : league.description;
  els.heroLeague.textContent = leagueName;
  const source = activeLanguage === "en" && activeLeague === "israel" ? t("sourceOfficial") : league.source;
  els.sourceName.textContent = `${t("data")}: ${source}`;
  els.sourceLink.href = league.sourceUrl;
  els.officialResults.href = league.sourceUrl;
  els.todayLabel.textContent = formatFullDate(getIsraelDate());
  els.upcomingFooter.textContent = `${t("data")}: ${source}`;
  const isToday = selectedDate === getIsraelDate();
  els.heroOverline.textContent = isToday ? t("liveOnCourt") : t("selectedDayLabel");
  els.heroDate.textContent = isToday ? t("todayGames") : formatFullDate(selectedDate);
  els.heroSummary.textContent = t("leagueSummary");
}

function scheduleScoreRefresh(hasLiveGames) {
  clearTimeout(refreshTimer);
  const interval = hasLiveGames ? LIVE_SCORE_REFRESH_INTERVAL : IDLE_SCORE_REFRESH_INTERVAL;
  refreshTimer = setTimeout(() => loadView({ force: true, silent: true }), interval);
}

async function loadView({ force = false, silent = false } = {}) {
  const requestId = ++latestRequest;
  clearTimeout(refreshTimer);
  if (force) dataCache.clear();
  renderLeagueButtons();
  renderDateStrip();
  syncViewMode();
  updateLeagueLabels();
  if (!silent) {
    setLoading();
    els.refresh.classList.add("is-loading");
  }
  let hasLiveGames = false;
  let refreshFailed = false;
  try {
    const dayRequest = fetchLeagueDate(activeLeague, selectedDate)
      .then((games) => ({ games }))
      .catch((error) => ({ error }));
    const upcomingRequest = fetchUpcoming(activeLeague)
      .then((games) => ({ games }))
      .catch((error) => ({ error }));
    const standingsRequest = standingsView && !silent
      ? fetchStandings(activeLeague).then((groups) => ({ groups })).catch((error) => ({ error }))
      : Promise.resolve(null);
    const [dayResult, upcomingResult, standingsResult] = await Promise.all([
      dayRequest,
      upcomingRequest,
      standingsRequest
    ]);
    if (requestId !== latestRequest) return;
    hasLiveGames = [...(dayResult.games || []), ...(upcomingResult.games || [])]
      .some((game) => game.status === "live");
    if (dayResult.error) {
      console.error("Failed to load basketball games:", dayResult.error);
      refreshFailed = true;
      if (!silent) setError(els.gamesList, t("loadError"), t("checkConnection"));
    } else {
      renderGames(dayResult.games, selectedDate, upcomingResult.games || []);
    }
    if (upcomingResult.error) {
      console.error("Failed to load upcoming basketball games:", upcomingResult.error);
      refreshFailed = true;
      if (!silent) {
        setError(els.upcomingList, t("scheduleUnavailable"), t("retrySoon"));
        els.upcomingCount.textContent = "!";
      }
    } else {
      renderUpcoming(upcomingResult.games);
    }
    if (standingsResult?.error) {
      console.error("Failed to load league standings:", standingsResult.error);
      refreshFailed = true;
      if (!silent) setError(els.standingsPanel, t("standingsError"), t("standingsDetail"));
    } else if (standingsResult) {
      renderStandings(standingsResult.groups);
    }
    const updatedTime = new Intl.DateTimeFormat(activeLanguage === "he" ? "he-IL" : "en-US", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: ISRAEL_TZ
    }).format(new Date());
    els.updated.textContent = refreshFailed ? t("liveRefreshError") : `${t("updated")}${updatedTime}`;
  } catch (error) {
    if (requestId !== latestRequest) return;
    console.error("Failed to load basketball games:", error);
    if (silent) {
      els.updated.textContent = t("liveRefreshError");
    } else {
      setError(els.gamesList, t("loadError"), t("checkConnection"));
      setError(els.upcomingList, t("scheduleUnavailable"), t("retrySoon"));
      els.upcomingCount.textContent = "!";
    }
  } finally {
    if (requestId === latestRequest) {
      els.refresh.classList.remove("is-loading");
      scheduleScoreRefresh(hasLiveGames);
    }
  }
}

function setLeague(leagueId) {
  if (!LEAGUES[leagueId] || leagueId === activeLeague) return;
  activeLeague = leagueId;
  setLeagueBackgroundLogo(leagueId);
  loadView();
  if (playersView) loadPlayersPanel();
  if (leagueId === "nba") loadNbaDashboard();
}

function showWeekView() {
  const wasOther = standingsView || playersView;
  standingsView = false;
  playersView = false;
  weekView = wasOther || !weekView;
  if (weekView) {
    selectedDate = getIsraelDate();
    renderDateStrip();
    loadView();
    return;
  }
  loadView();
}

els.leagueList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-league]");
  if (button) setLeague(button.dataset.league);
});

els.followedPlayerList.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-player-unfollow]");
  if (removeButton) {
    const entry = followedPlayers.find((favorite) => followedPlayerKey(favorite.leagueId, favorite.player) === removeButton.dataset.playerUnfollow);
    if (entry) updatePlayerFollow(entry.leagueId, entry.player, false);
    return;
  }
  const playerButton = event.target.closest("[data-player-key]");
  if (playerButton) showPlayerDialog(playerButton.dataset.playerKey);
});
els.nbaDashboard.addEventListener("click", (event) => {
  const playerButton = event.target.closest("[data-player-key]");
  if (playerButton) showPlayerDialog(playerButton.dataset.playerKey);
});
els.nbaDashboardRefresh.addEventListener("click", () => loadNbaDashboard(true));
els.gameDialogContent.addEventListener("click", (event) => {
  const fantasyButton = event.target.closest("[data-player-fantasy]");
  if (fantasyButton && activePlayerProfile) {
    toggleFantasyPlayer(activePlayerProfile);
    return;
  }
  const followButton = event.target.closest("[data-player-follow]");
  if (!followButton || !activePlayerProfile) return;
  updatePlayerFollow(
    activePlayerProfile.leagueId,
    activePlayerProfile.player,
    !isFollowingPlayer(activePlayerProfile.leagueId, activePlayerProfile.player)
  );
});
els.teamSearch.addEventListener("input", loadTeamSearch);
els.teamSearchLeague.addEventListener("change", loadTeamSearch);
document.getElementById("team-tools").addEventListener("click", (event) => {
  const followButton = event.target.closest("[data-follow-action]");
  if (followButton) {
    const key = followButton.dataset.followKey;
    const entry = teamSearchCatalogByKey.get(key)
      || followedTeams.find((favorite) => followedTeamKey(favorite.leagueId, favorite.team) === key);
    if (entry) updateTeamFollow(entry.leagueId, entry.team, followButton.dataset.followAction === "follow");
    return;
  }
  const teamButton = event.target.closest("[data-team-key]");
  if (teamButton) showTeamDialog(teamButton.dataset.teamKey);
  const searchButton = event.target.closest("[data-open-team-search]");
  if (searchButton) openTeamSearchDialog();
});
els.teamSearchClose.addEventListener("click", () => els.teamSearchDialog.close());
els.teamSearchDialog.addEventListener("click", (event) => {
  if (event.target === els.teamSearchDialog) {
    els.teamSearchDialog.close();
    return;
  }
  const followButton = event.target.closest("[data-follow-action]");
  if (followButton) {
    const entry = teamSearchCatalogByKey.get(followButton.dataset.followKey);
    if (entry) updateTeamFollow(entry.leagueId, entry.team, followButton.dataset.followAction === "follow");
    return;
  }
  const teamButton = event.target.closest("[data-team-key]");
  if (teamButton) {
    els.teamSearchDialog.close();
    showTeamDialog(teamButton.dataset.teamKey);
  }
});

els.dateStrip.addEventListener("click", (event) => {
  const button = event.target.closest("[data-date]");
  if (!button) return;
  selectedDate = button.dataset.date;
  loadView();
});

els.refresh.addEventListener("click", () => loadView({ force: true }));
els.todayButton.addEventListener("click", () => {
  selectedDate = getIsraelDate();
  loadView();
});
els.previousDay.addEventListener("click", () => {
  selectedDate = shiftDate(selectedDate, -1);
  loadView();
});
els.nextDay.addEventListener("click", () => {
  selectedDate = shiftDate(selectedDate, 1);
  loadView();
});
els.dayViewButton.addEventListener("click", () => {
  if (weekView || standingsView || playersView) {
    weekView = false;
    standingsView = false;
    playersView = false;
    loadView();
  }
});
els.weekViewButton.addEventListener("click", showWeekView);
els.standingsViewButton.addEventListener("click", () => {
  playersView = false;
  standingsView = !standingsView;
  loadView();
});
els.playersViewButton.addEventListener("click", () => {
  standingsView = false;
  weekView = false;
  playersView = true;
  syncViewMode();
  loadPlayersPanel();
});
els.playersPanelCategory.addEventListener("change", loadPlayersPanel);
els.playersPanelSearch.addEventListener("input", renderPlayersPanelTable);
els.playersPanelContent.addEventListener("click", (event) => {
  const playerButton = event.target.closest("[data-player-key]");
  if (playerButton) showPlayerDialog(playerButton.dataset.playerKey);
});
els.injuriesButton.addEventListener("click", openInjuriesDialog);
els.injuriesDialogClose.addEventListener("click", () => els.injuriesDialog.close());
els.injuriesDialog.addEventListener("click", (event) => {
  if (event.target === els.injuriesDialog) els.injuriesDialog.close();
});
els.injuriesSearchInput.addEventListener("input", () => renderInjuriesDialogList(els.injuriesSearchInput.value));
els.fantasyButton.addEventListener("click", openFantasyDialog);
els.fantasyDialogClose.addEventListener("click", () => els.fantasyDialog.close());
els.fantasyDialog.addEventListener("click", (event) => {
  if (event.target === els.fantasyDialog) els.fantasyDialog.close();
});
els.fantasyClearButton.addEventListener("click", () => {
  fantasyTeam = [];
  saveFantasyTeam();
  renderFantasyTeam();
  renderPlayerProfileIfOpen();
});
els.fantasyBrowseButton.addEventListener("click", () => {
  els.fantasyDialog.close();
  standingsView = false;
  weekView = false;
  playersView = true;
  syncViewMode();
  loadPlayersPanel();
});
els.fantasyRoster.addEventListener("change", (event) => {
  const select = event.target.closest("[data-fantasy-slot]");
  if (!select) return;
  const entry = fantasyTeam.find((item) => item.key === select.dataset.fantasySlot);
  if (entry) {
    entry.slot = select.value;
    saveFantasyTeam();
  }
});
els.fantasyRoster.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-fantasy-remove]");
  if (removeButton) {
    fantasyTeam = fantasyTeam.filter((item) => item.key !== removeButton.dataset.fantasyRemove);
    saveFantasyTeam();
    renderFantasyTeam();
    renderPlayerProfileIfOpen();
    return;
  }
  const playerButton = event.target.closest("[data-player-key]");
  if (playerButton) {
    els.fantasyDialog.close();
    showPlayerDialog(playerButton.dataset.playerKey);
  }
});
els.combinedStandingsButton.addEventListener("click", () => {
  if (nbaStandingsMode === "combined") return;
  nbaStandingsMode = "combined";
  if (standingsView && activeLeague === "nba") loadView();
});
els.divisionStandingsButton.addEventListener("click", () => {
  if (nbaStandingsMode === "division") return;
  nbaStandingsMode = "division";
  if (standingsView && activeLeague === "nba") loadView();
});
els.conferenceStandingsButton.addEventListener("click", () => {
  if (nbaStandingsMode === "conference") return;
  nbaStandingsMode = "conference";
  if (standingsView && activeLeague === "nba") loadView();
});
document.getElementById("language-button").addEventListener("click", () => {
  setLanguage(activeLanguage === "he" ? "en" : "he");
});
els.nicknameButton.addEventListener("click", openNicknameDialog);
els.nicknameDialogClose.addEventListener("click", () => els.nicknameDialog.close());
els.nicknameDialog.addEventListener("click", (event) => {
  if (event.target === els.nicknameDialog) els.nicknameDialog.close();
});
els.nicknameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  saveNickname();
});

const SCORER_AI_CHIPS = {
  he: [
    "תוצאות היום",
    "המשחקים הבאים",
    "דירוג הליגה",
    "מובילי נקודות NBA",
    "פציעות NBA",
    "פרט על דני אבדיה",
    "חוק 24 שניות"
  ],
  en: [
    "Today's scores",
    "Upcoming games",
    "Standings",
    "NBA scoring leaders",
    "NBA injuries",
    "Tell me about Nikola Jokic",
    "24-second rule"
  ]
};

const BASKETBALL_KEYWORDS = [
  "basketball", "basket", "nba", "euroleague", "euro", "fiba", "wnba", "winner", "israeli league",
  "hoop", "court", "rim", "net", "ball", "dribble", "dunk", "slam", "layup", "rebound", "assist",
  "steal", "block", "turnover", "foul", "free throw", "three pointer", "3pt", "3-pointer", "shot clock",
  "24 second", "8 second", "3 second", "travel", "traveling", "double dribble", "overtime", "quarter",
  "halftime", "tipoff", "tip-off", "playoff", "playoffs", "finals", "mvp", "all-star", "draft", "trade",
  "coach", "roster", "lineup", "guard", "forward", "center", "point guard", "shooting guard",
  "small forward", "power forward", "pg", "sg", "sf", "pf", "triple double", "double double",
  "ppg", "rpg", "apg", "spg", "bpg", "fg%", "standings", "ranking", "rankings", "leader", "leaders",
  "score", "scores", "game", "games", "match", "schedule", "upcoming", "live", "final", "today",
  "injury", "injuries", "injured", "team", "teams", "player", "players", "stat", "stats", "history",
  "rule", "rules", "zone", "man to man", "pick and roll", "alley oop", "buzzer beater",
  "lakers", "celtics", "warriors", "bucks", "nuggets", "suns", "heat", "knicks", "bulls", "nets",
  "sixers", "76ers", "mavericks", "mavs", "clippers", "thunder", "timberwolves", "wolves", "spurs",
  "rockets", "grizzlies", "pelicans", "kings", "hawks", "hornets", "magic", "pacers", "pistons",
  "cavaliers", "cavs", "raptors", "wizards", "blazers", "jazz", "maccabi", "hapoel", "real madrid",
  "barcelona", "olympiacos", "panathinaikos", "fenerbahce", "efes", "monaco", "partizan", "zalgiris",
  "virtus", "baskonia", "milano", "jerusalem", "tel aviv", "holon", "herzliya", "rishon", "eilat",
  "lebron", "curry", "jokic", "giannis", "doncic", "tatum", "durant", "embiid", "booker", "morant",
  "edwards", "shai", "gilgeous", "wembanyama", "wemby", "avdija", "deni", "jordan", "kobe", "bryant",
  "כדורסל", "סל", "מגרש", "פרקט", "אן בי איי", "יורוליג", "יורו", "ווינר", "ליגת העל",
  "ליגה", "ליגות", "תוצאה", "תוצאות", "משחק", "משחקים", "לוח", "קרובים", "היום", "חי", "שידור",
  "דירוג", "טבלה", "מקום", "אזור", "חטיבה", "מזרח", "מערב", "פלייאוף", "גמר", "רבע", "הארכה",
  "נקודות", "נקודה", "שלשה", "שלשות", "ריבאונד", "ריבאונדים", "אסיסט", "אסיסטים", "חטיפה",
  "חטיפות", "חסימה", "חסימות", "איבוד", "איבודים", "עבירה", "עבירות", "עונשין", "זריקה", "זריקות",
  "הטבעה", "דאנק", "ליי אפ", "כדרור", "צעדים", "דאבל", "טריפל", "שחקן", "שחקנים", "קבוצה",
  "קבוצות", "סגל", "מאמן", "חמישייה", "חילוף", "חילופים", "פציעה", "פציעות", "פצוע", "מוביל",
  "מובילים", "סטטיסטיקה", "ממוצע", "ממוצעים", "היסטוריה", "חוק", "חוקים", "24 שניות", "3 שניות",
  "8 שניות", "שעון זריקות", "רכז", "קלע", "גארד", "פורוורד", "סנטר", "עמדה", "עמדות", "אולם",
  "מכבי", "הפועל", "ירושלים", "תל אביב", "חולון", "הרצליה", "ראשון", "נס ציונה", "אילת",
  "רמת גן", "באר שבע", "קריית אתא", "אשדוד", "גליל", "לייקרס", "סלטיקס", "ווריורס", "באקס",
  "נאגטס", "סאנס", "היט", "ניקס", "בולס", "מאבריקס", "ריאל", "ברצלונה", "אולימפיאקוס",
  "פנאתינייקוס", "פנרבחצ", "מונאקו", "פרטיזן", "זלגיריס", "לברון", "קארי", "יוקיץ", "יאניס",
  "דונצ", "טייטום", "דוראנט", "דני אבדיה", "אבדיה", "ג׳ורדן", "גורדן", "קובי", "במעקב", "עוקב",
  "הקבוצות שלי", "השחקנים שלי", "שעון", "שריקה", "פיק אנד רול", "אליי אופ", "בונוס"
];

const OFF_TOPIC_KEYWORDS = [
  "weather", "recipe", "cook", "pizza", "movie", "film", "song", "music", "politics", "election",
  "president", "war", "stock", "crypto", "bitcoin", "programming", "python", "javascript", "html",
  "css", "homework", "math", "physics", "chemistry", "football", "soccer", "messi", "ronaldo",
  "tennis", "baseball", "hockey", "nfl", "fifa", "premier league", "champions league", "la liga",
  "מזג אוויר", "מתכון", "בישול", "פיצה", "אוכל", "סרט", "סדרה", "שיר", "מוזיקה", "פוליטיקה",
  "בחירות", "נשיא", "מלחמה", "מניות", "קריפטו", "ביטקוין", "תכנות", "פייתון", "קוד", "שיעורי בית",
  "מתמטיקה", "פיזיקה", "כימיה", "כדורגל", "מסי", "רונאלדו", "טניס", "בייסבול", "הוקי", "פוטבול"
];

let scorerAiInitialized = false;

function formatScorerAiText(text) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(https:\/\/[a-z]+\.wikipedia\.org\/[^\s<]+)/g, '<a class="scorer-ai-link" href="$1" target="_blank" rel="noopener noreferrer">$1 ↗</a>')
    .replace(/\n/g, "<br>");
}

function appendScorerAiMessage(role, text, isThinking = false) {
  const bubble = document.createElement("div");
  bubble.className = `scorer-ai-message is-${role}${isThinking ? " is-thinking" : ""}`;
  bubble.innerHTML = formatScorerAiText(text);
  els.scorerAiMessages.appendChild(bubble);
  els.scorerAiMessages.scrollTop = els.scorerAiMessages.scrollHeight;
  return bubble;
}

function renderScorerAiChips() {
  const chips = SCORER_AI_CHIPS[activeLanguage] || SCORER_AI_CHIPS.he;
  els.scorerAiChips.innerHTML = chips
    .map((chip) => `<button type="button" class="scorer-ai-chip" data-scorer-chip="${escapeHtml(chip)}">${escapeHtml(chip)}</button>`)
    .join("");
}

function openScorerAiDialog() {
  renderScorerAiChips();
  if (!scorerAiInitialized) {
    scorerAiInitialized = true;
    const greetingName = nickname ? ` ${nickname}` : "";
    appendScorerAiMessage("bot", t("scorerAiWelcome").replace("{name}", greetingName));
  }
  if (!els.scorerAiDialog.open) els.scorerAiDialog.showModal();
  requestAnimationFrame(() => {
    try {
      els.scorerAiInput.focus({ preventScroll: false });
    } catch (_) {
      // Mobile browsers open keyboard when user taps the input.
    }
  });
}

function detectLeagueFromQuery(query) {
  if (/(euroleague|euro|יורוליג|יורו)/i.test(query)) return "euroleague";
  if (/(israel|winner|ליגה ישראלית|ליגת העל|ווינר|ישראל)/i.test(query)) return "israel";
  if (/(nba|אן בי איי|אנ בי איי)/i.test(query)) return "nba";
  return activeLeague;
}

function isBasketballGreeting(query) {
  const cleaned = query.trim().toLowerCase().replace(/[!?..,]/g, "");
  return /^(hi|hello|hey|yo|help|what can you do|היי|שלום|אהלן|מה שלומך|עזרה|מה אתה יודע|מי אתה)$/i.test(cleaned);
}

function isBasketballQuery(query) {
  const lower = query.toLowerCase();
  if (isBasketballGreeting(lower)) return true;
  if (OFF_TOPIC_KEYWORDS.some((word) => lower.includes(word))) return false;
  if (BASKETBALL_KEYWORDS.some((word) => lower.includes(word))) return true;
  const followedNames = [
    ...followedTeams.map((entry) => [entry.team.name, entry.team.localName, entry.team.shortName]),
    ...followedPlayers.map((entry) => [entry.player.name])
  ].flat().filter(Boolean).map((name) => name.toLowerCase());
  if (followedNames.some((name) => name.length >= 3 && lower.includes(name))) return true;
  return false;
}

function formatGameLine(game) {
  const home = game.home.displayName || game.home.name;
  const away = game.away.displayName || game.away.name;
  if (game.status === "live") {
    return `🔴 **${home} ${game.home.score}–${game.away.score} ${away}** (${t("live")})`;
  }
  if (game.status === "final") {
    return `✅ **${home} ${game.home.score}–${game.away.score} ${away}** (${t("final")})`;
  }
  const time = game.startAt ? formatGameTime(game) : t("noTime");
  return `🕒 **${home}** ${t("vs")} **${away}** · ${time}`;
}

function getBasketballRuleAnswer(lower, isHe) {
  if (/(24|shot clock|שעון זריקות)/i.test(lower)) {
    return isHe
      ? "⏱️ **חוק 24 השניות**: לקבוצה התוקפת יש 24 שניות לזרוק כך שהכדור יפגע בטבעת. אחרי ריבאונד התקפה (ב-NBA וביורוליג) השעון מתאפס ל-14 שניות."
      : "⏱️ **24-Second Shot Clock**: The offense has 24 seconds to attempt a shot that hits the rim. After an offensive rebound (NBA & EuroLeague), it resets to 14 seconds.";
  }
  if (/(3 second|3 שניות|שלוש שניות)/i.test(lower)) {
    return isHe
      ? "⏱️ **חוק 3 השניות**: שחקן התקפה לא יכול לשהות בתוך הרחבה (הצבע) יותר מ-3 שניות רצופות. ב-NBA קיים גם חוק 3 שניות בהגנה."
      : "⏱️ **3-Second Rule**: An offensive player cannot remain in the paint for more than 3 consecutive seconds. The NBA also enforces a defensive 3-second violation.";
  }
  if (/(8 second|8 שניות|שמונה שניות)/i.test(lower)) {
    return isHe
      ? "⏱️ **חוק 8 השניות**: לקבוצה התוקפת יש 8 שניות להעביר את הכדור מחצי המגרש שלה אל החצי של היריבה."
      : "⏱️ **8-Second Rule**: A team has 8 seconds to advance the ball past half-court.";
  }
  if (/(travel|צעדים)/i.test(lower)) {
    return isHe
      ? "👟 **צעדים (Traveling)**: אסור לזוז עם הכדור בלי לכדרר מעבר לשני צעדים מותרים (Gather + 2 steps)."
      : "👟 **Traveling**: You cannot move while holding the ball without dribbling beyond the allowed gather and two steps.";
  }
  if (/(double dribble|כדרור כפול)/i.test(lower)) {
    return isHe
      ? "✋ **כדרור כפול (Double Dribble)**: אסור לכדרר בשתי ידיים יחד, או להפסיק כדרור ולהתחיל לכדרר שוב."
      : "✋ **Double Dribble**: You cannot dribble with both hands simultaneously or stop dribbling and start again.";
  }
  if (/(foul|עביר|עונשין|free throw|בונוס|bonus)/i.test(lower)) {
    return isHe
      ? "🚨 **עבירות וזריקות עונשין**:\n• ב-NBA: שחקן יוצא ב-**6 עבירות** (5 ב-FIBA/יורוליג/ישראל).\n• עבירה בזריקה מעניקה 2 או 3 זריקות עונשין (או 1 אם הכדור נכנס — 'אנד וואן')."
      : "🚨 **Fouls & Free Throws**:\n• NBA: players foul out at **6 personal fouls** (5 in EuroLeague/FIBA/Israel).\n• A shooting foul awards 2 or 3 free throws (or 1 on a made basket — an and-one).";
  }
  if (/(overtime|הארכה|רבע|quarter)/i.test(lower)) {
    return isHe
      ? "⏳ **זמני משחק**:\n• **NBA**: 4 רבעים של **12 דקות** (סה\"כ 48 דק').\n• **יורוליג וליגת העל**: 4 רבעים של **10 דקות** (סה\"כ 40 דק').\n• **הארכה**: 5 דקות בכל הליגות עד שיש הכרעה."
      : "⏳ **Game Length**:\n• **NBA**: 4 quarters × **12 minutes** (48 min).\n• **EuroLeague & Israeli League**: 4 quarters × **10 minutes** (40 min).\n• **Overtime**: 5 minutes until a winner is decided.";
  }
  if (/(position|עמד|רכז|קלע|גארד|פורוורד|סנטר|pg|sg|sf|pf)/i.test(lower)) {
    return isHe
      ? "🧭 **5 העמדות בכדורסל**:\n• **PG (רכז)** — מנהל את ההתקפה.\n• **SG (קלע)** — סקורר וקליעה מבחוץ.\n• **SF (סמול פורוורד)** — שחקן כנף רב-תכליתי.\n• **PF (פאוור פורוורד)** — משחק פנים וחוץ, ריבאונד.\n• **C (סנטר)** — שומר על הטבעת, ריבאונדים וחסימות."
      : "🧭 **The 5 Basketball Positions**:\n• **PG (Point Guard)** — runs the offense.\n• **SG (Shooting Guard)** — perimeter scoring.\n• **SF (Small Forward)** — versatile wing.\n• **PF (Power Forward)** — inside/outside play & rebounding.\n• **C (Center)** — rim protection, rebounding, screens.";
  }
  if (/(triple double|double double|טריפל|דאבל)/i.test(lower)) {
    return isHe
      ? "📊 **דאבל-דאבל**: דו-ספרתי (10+) ב-2 קטגוריות (נקודות, ריבאונדים, אסיסטים, חטיפות, חסימות).\n**טריפל-דאבל**: דו-ספרתי ב-3 קטגוריות."
      : "📊 **Double-Double**: 10+ in two stat categories (PTS, REB, AST, STL, BLK).\n**Triple-Double**: 10+ in three stat categories.";
  }
  if (/(rule|rules|חוק|חוקים)/i.test(lower)) {
    return isHe
      ? "📘 **חוקי כדורסל עיקריים**:\n• קליעה רגילה = **2 נק'**, מחוץ לקשת = **3 נק'**, עונשין = **1 נק'**.\n• **24 שניות** להתקפה, **8 שניות** לעבור חצי, **3 שניות** בצבע.\n• אסור לבצע **צעדים** או **כדרור כפול**.\n• **NBA**: 4×12 דק' (6 עבירות), **יורוליג/ישראל**: 4×10 דק' (5 עבירות)."
      : "📘 **Core Basketball Rules**:\n• Field goal = **2 pts**, beyond the arc = **3 pts**, free throw = **1 pt**.\n• **24s** shot clock, **8s** backcourt, **3s** in the paint.\n• No **traveling** or **double dribble**.\n• **NBA**: 4×12 min (6 fouls), **EuroLeague/Israel**: 4×10 min (5 fouls).";
  }
  return "";
}

const HEBREW_WIKIPEDIA_API_URL = "https://he.wikipedia.org/w/api.php";

function extractPlayerQueryName(query) {
  const patterns = [
    /^(?:פרט|ספר|תפרט|תספר|תן מידע|מידע|הסבר)\s+(?:לי\s+)?(?:על|לגבי)\s+(?:השחקן\s+|שחקן הכדורסל\s+)?(.+)$/i,
    /^(?:מי\s+(?:זה|הוא|היא))\s+(.+)$/i,
    /^(?:tell me about|who is|details?(?: about| on)?|info(?:rmation)?(?: about| on)?|bio(?: of| for)?)\s+(?:the player\s+)?(.+)$/i
  ];
  for (const pattern of patterns) {
    const match = query.trim().replace(/[?.!]+$/, "").match(pattern);
    if (match && match[1]) return match[1].trim();
  }
  return "";
}

function isBasketballWikiExtract(text) {
  return /(כדורסל|כדורסלן|NBA|יורוליג|ליגת העל|פיב\"א|FIBA|EuroLeague|basketball|basketball player|guard|forward|center|power forward|small forward|point guard|shooting guard|drafted|MVP|אולסטאר|דראפט|רכז|קלע|פורוורד|סנטר)/i.test(text || "");
}

async function fetchWikiPlayerFromApi(apiBase, langHost, searchTerm) {
  const searchUrl = `${apiBase}?action=query&list=search&srsearch=${encodeURIComponent(searchTerm)}&srlimit=3&format=json&origin=*`;
  const searchData = await fetchJson(searchUrl);
  const results = searchData.query?.search || [];
  for (const hit of results) {
    const title = hit.title;
    if (!title) continue;
    const summaryUrl = `${apiBase}?action=query&prop=extracts&exintro=1&explaintext=1&titles=${encodeURIComponent(title)}&format=json&origin=*`;
    const summaryData = await fetchJson(summaryUrl);
    const page = Object.values(summaryData.query?.pages || {})[0];
    const extract = String(page?.extract || "").trim();
    if (!extract) continue;
    if (isBasketballWikiExtract(extract)) {
      const shortExtract = extract.length > 520 ? `${extract.slice(0, 517).trim()}…` : extract;
      return {
        title: page.title || title,
        extract: shortExtract,
        url: `https://${langHost}/wiki/${encodeURIComponent((page.title || title).replace(/ /g, "_"))}`
      };
    }
  }
  return null;
}

async function fetchBasketballWikipediaSummary(name) {
  const cacheKey = `wiki:player:${activeLanguage}:${name.toLowerCase()}`;
  return cacheTeamData(cacheKey, async () => {
    const hasHebrew = /[\u0590-\u05ff]/.test(name);
    const attempts = hasHebrew
      ? [
          [HEBREW_WIKIPEDIA_API_URL, "he.wikipedia.org"],
          [WIKIPEDIA_API_URL, "en.wikipedia.org"]
        ]
      : [
          [WIKIPEDIA_API_URL, "en.wikipedia.org"],
          [HEBREW_WIKIPEDIA_API_URL, "he.wikipedia.org"]
        ];
    for (const [apiBase, langHost] of attempts) {
      const found = await fetchWikiPlayerFromApi(apiBase, langHost, name);
      if (found) return found;
    }
    return null;
  });
}

async function generateBasketballScorerReply(query) {
  const isHe = activeLanguage === "he";
  const lower = query.toLowerCase();

  if (isBasketballGreeting(lower)) {
    const namePart = nickname ? ` ${nickname}` : "";
    return isHe
      ? `שלום${namePart}! אני **BasketballScorer** 🏀\nאני יכול לעזור עם: **תוצאות היום**, **משחקים קרובים**, **דירוג הליגה**, **מובילי סטטיסטיקה ב-NBA**, **פציעות**, **היום בהיסטוריה**, **חוקי כדורסל** ו**פירוט על שחקנים מוויקיפדיה** (למשל: "פרט על דני אבדיה").`
      : `Hey${namePart}! I'm **BasketballScorer** 🏀\nI can help with: **today's scores**, **upcoming games**, **standings**, **NBA stat leaders**, **injuries**, **NBA history**, **basketball rules**, and **Wikipedia player details** (e.g. "tell me about Nikola Jokic").`;
  }

  const wikiPlayerName = extractPlayerQueryName(query);
  if (wikiPlayerName) {
    const wikiInfo = await fetchBasketballWikipediaSummary(wikiPlayerName);
    if (wikiInfo) {
      return `📖 **${wikiInfo.title}**\n${wikiInfo.extract}\n\n${t("scorerAiWikiLabel")}: ${wikiInfo.url}`;
    }
    return isHe
      ? t("scorerAiWikiNotFound").replace("{name}", wikiPlayerName) + "\n" + t("scorerAiOffTopic")
      : t("scorerAiWikiNotFound").replace("{name}", wikiPlayerName) + "\n" + t("scorerAiOffTopic");
  }

  if (!isBasketballQuery(query)) {
    return t("scorerAiOffTopic");
  }

  const ruleAnswer = getBasketballRuleAnswer(lower, isHe);
  if (ruleAnswer) return ruleAnswer;

  const leagueId = detectLeagueFromQuery(lower);
  const leagueName = localizedLeagueName(LEAGUES[leagueId]);

  if (/(my team|followed team|following|הקבוצות שלי|במעקב|עוקב)/.test(lower) && !/(player|שחקנ)/.test(lower)) {
    if (!followedTeams.length) {
      return isHe
        ? "עדיין לא הוספת קבוצות למעקב. לחץ על סמל החיפוש או ה-+ תחת 'הקבוצות שלי' כדי להוסיף קבוצה!"
        : "You aren't following any teams yet. Use the search or + button under 'Following' to add a team!";
    }
    const list = followedTeams.map((entry) => `• **${entry.team.name}** (${localizedLeagueName(LEAGUES[entry.leagueId])})`).join("\n");
    return isHe ? `⭐ **הקבוצות שבמעקב שלך:**\n${list}` : `⭐ **Your followed teams:**\n${list}`;
  }
  if (/(my player|followed player|השחקנים שלי)/.test(lower)) {
    if (!followedPlayers.length) {
      return isHe
        ? "עדיין לא עקבת אחרי שחקנים. פתח סגל של קבוצה כדי לעקוב אחרי שחקנים!"
        : "You aren't following any players yet. Open a team roster to follow players!";
    }
    const list = followedPlayers.map((entry) => `• **${entry.player.name}** (${localizedLeagueName(LEAGUES[entry.leagueId])})`).join("\n");
    return isHe ? `⭐ **השחקנים שבמעקב שלך:**\n${list}` : `⭐ **Your followed players:**\n${list}`;
  }

  if (/(injur|פציע|פצוע)/.test(lower)) {
    const injuries = await cacheTeamData("nba:injuries", fetchNbaInjuries);
    if (!injuries.length) {
      return isHe ? "לא דווחו פציעות פעילות ב-NBA כרגע." : "No active NBA injuries are reported right now.";
    }
    const top = injuries.slice(0, 6).map((item) => `• **${item.player}** (${item.team}) — ${item.status}`).join("\n");
    return isHe
      ? `🩹 **מעקב פציעות NBA** (${injuries.length} דיווחים):\n${top}`
      : `🩹 **NBA Injury Tracker** (${injuries.length} reports):\n${top}`;
  }

  if (/(history|היסטורי)/.test(lower)) {
    const events = await cacheTeamData(`nba:history:${getIsraelDate()}`, fetchNbaHistory);
    if (!events.length) {
      return isHe ? "לא נמצאו אירועי NBA מתוארכים להיום." : "No dated NBA history events were found for today.";
    }
    const list = events.slice(0, 3).map((ev) => `• **${ev.year}**: ${ev.text}`).join("\n");
    return isHe ? `📜 **היום בהיסטוריית ה-NBA:**\n${list}` : `📜 **This day in NBA history:**\n${list}`;
  }

  if (/(leader|ranking|top scorer|מוביל|דירוג שחקנ|מלכ|הכי הרבה נקודות|הכי הרבה ריבאונד|הכי הרבה אסיסט|הכי הרבה חסימ|הכי הרבה חטיפ)/.test(lower)) {
    let category = "pointsPerGame";
    let labelHe = "נקודות למשחק";
    let labelEn = "PPG";
    if (/(rebound|ריבאונד)/.test(lower)) {
      category = "reboundsPerGame"; labelHe = "ריבאונדים למשחק"; labelEn = "RPG";
    } else if (/(assist|אסיסט)/.test(lower)) {
      category = "assistsPerGame"; labelHe = "אסיסטים למשחק"; labelEn = "APG";
    } else if (/(steal|חטיפ)/.test(lower)) {
      category = "stealsPerGame"; labelHe = "חטיפות למשחק"; labelEn = "SPG";
    } else if (/(block|חסימ)/.test(lower)) {
      category = "blocksPerGame"; labelHe = "חסימות למשחק"; labelEn = "BPG";
    }
    const leaders = await fetchNbaLeagueLeaders(category);
    if (!leaders.length) {
      return isHe ? "לא הצלחתי לטעון כרגע את מובילי ה-NBA." : "Couldn't load NBA leaders right now.";
    }
    const top = leaders.slice(0, 5)
      .map((item, idx) => `${idx + 1}. **${item.player.name}** — ${item.value}`)
      .join("\n");
    return isHe
      ? `🏆 **מובילי NBA — ${labelHe}:**\n${top}`
      : `🏆 **NBA Leaders — ${labelEn}:**\n${top}`;
  }

  if (/(standing|table|rank|דירוג|טבלה|מקום ראשון|מי מוביל את הליגה)/.test(lower)) {
    const groups = await fetchStandings(leagueId);
    if (!groups?.length) {
      return isHe ? `אין כרגע נתוני דירוג ל-${leagueName}.` : `No standings available for ${leagueName} right now.`;
    }
    const sections = groups.slice(0, 2).map((group) => {
      const top = (group.rows || []).slice(0, 5)
        .map((row) => `${row.rank}. **${row.team.name}** (${row.wins}–${row.losses})`)
        .join("\n");
      return `**${group.title}**\n${top}`;
    }).join("\n\n");
    return isHe ? `📊 **דירוג ${leagueName}:**\n${sections}` : `📊 **${leagueName} Standings:**\n${sections}`;
  }

  if (/(upcoming|next|schedule|קרובים|הבאים|לוח|מתי)/.test(lower)) {
    const games = await fetchUpcoming(leagueId);
    if (!games.length) {
      return isHe ? `אין כרגע משחקים קרובים ב-${leagueName}.` : `No upcoming games found for ${leagueName}.`;
    }
    const lines = games.slice(0, 5).map(formatGameLine).join("\n");
    return isHe
      ? `📅 **המשחקים הבאים ב-${leagueName}:**\n${lines}`
      : `📅 **Upcoming ${leagueName} games:**\n${lines}`;
  }

  if (/(score|live|today|final|game|match|תוצא|היום|חי|שידור|משחק|נגד|הסתיים)/.test(lower)) {
    const games = await fetchLeagueDate(leagueId, getIsraelDate());
    if (!games.length) {
      return isHe
        ? `אין משחקים ב-${leagueName} היום. נסה לשאול על "המשחקים הבאים" או על ליגה אחרת (NBA / יורוליג / ליגה ישראלית).`
        : `No ${leagueName} games today. Try asking for "upcoming games" or another league (NBA / EuroLeague / Israeli League).`;
    }
    const lines = games.slice(0, 8).map(formatGameLine).join("\n");
    return isHe
      ? `🏀 **משחקי היום ב-${leagueName} (${games.length}):**\n${lines}`
      : `🏀 **Today's ${leagueName} games (${games.length}):**\n${lines}`;
  }

  return isHe
    ? `אני ממוקד ב-100% בכדורסל 🏀\nנסה לשאול בצורה ספציפית, לדוגמה:\n• "תוצאות היום"\n• "המשחקים הבאים ביורוליג"\n• "דירוג ליגה ישראלית"\n• "מובילי נקודות NBA"\n• "פציעות NBA"\n• "חוק 24 שניות"`
    : `I'm 100% focused on basketball 🏀\nTry a specific question like:\n• "Today's scores"\n• "Upcoming EuroLeague games"\n• "Israeli League standings"\n• "NBA scoring leaders"\n• "NBA injuries"\n• "24-second rule"`;
}

async function handleScorerAiSubmit(queryText) {
  const query = String(queryText || "").trim();
  if (!query) return;
  appendScorerAiMessage("user", query);
  els.scorerAiInput.value = "";
  els.scorerAiSend.disabled = true;
  const thinkingBubble = appendScorerAiMessage("bot", t("scorerAiThinking"), true);
  try {
    const reply = await generateBasketballScorerReply(query);
    thinkingBubble.classList.remove("is-thinking");
    thinkingBubble.innerHTML = formatScorerAiText(reply);
  } catch (error) {
    console.error("BasketballScorer error:", error);
    thinkingBubble.classList.remove("is-thinking");
    thinkingBubble.innerHTML = formatScorerAiText(t("scorerAiError"));
  } finally {
    els.scorerAiSend.disabled = false;
    els.scorerAiMessages.scrollTop = els.scorerAiMessages.scrollHeight;
  }
}

els.scorerAiButton.addEventListener("click", openScorerAiDialog);
els.scorerAiClose.addEventListener("click", () => els.scorerAiDialog.close());
els.scorerAiDialog.addEventListener("click", (event) => {
  if (event.target === els.scorerAiDialog) els.scorerAiDialog.close();
});
els.scorerAiChips.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-scorer-chip]");
  if (!chip) return;
  handleScorerAiSubmit(chip.dataset.scorerChip);
});
els.scorerAiForm.addEventListener("submit", (event) => {
  event.preventDefault();
  handleScorerAiSubmit(els.scorerAiInput.value);
});
els.notificationButton.addEventListener("click", () => {
  if (notificationToken) disableTeamNotifications();
  else enableTeamNotifications();
});
const installButton = document.getElementById("install-button");
const installHelpDialog = document.getElementById("install-help-dialog");
installButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) {
    installHelpDialog.showModal();
    return;
  }
  const installPrompt = deferredInstallPrompt;
  deferredInstallPrompt = null;
  installButton.classList.remove("is-installable");
  await installPrompt.prompt();
  const { outcome } = await installPrompt.userChoice;
  if (outcome === "accepted") installButton.hidden = true;
});
document.getElementById("install-help-close").addEventListener("click", () => installHelpDialog.close());
installHelpDialog.addEventListener("click", (event) => {
  if (event.target === installHelpDialog) installHelpDialog.close();
});
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.classList.add("is-installable");
});
window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  installButton.hidden = true;
});
if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true) {
  installButton.hidden = true;
}
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
    navigator.serviceWorker.getRegistrations()
      .then((regs) => Promise.all(regs.map((reg) => reg.unregister())))
      .then(() => caches.keys().then((keys) => Promise.all(keys.map((key) => caches.delete(key)))))
      .catch(() => {});
  } else {
    navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
      .then((registration) => registration.update().catch(() => {}))
      .catch((error) => console.error("Failed to register app service worker:", error));
  }
}
for (const gameList of [els.gamesList, els.upcomingList]) {
  gameList.addEventListener("click", activateGameCard);
}
els.standingsPanel.addEventListener("click", (event) => {
  const teamTrigger = event.target.closest("[data-team-key]");
  if (teamTrigger && event.currentTarget.contains(teamTrigger)) showTeamDialog(teamTrigger.dataset.teamKey);
});
els.gameDialogClose.addEventListener("click", () => els.gameDialog.close());
els.gameDialog.addEventListener("click", (event) => {
  if (event.target === els.gameDialog) els.gameDialog.close();
  const playerBack = event.target.closest("[data-player-back]");
  if (playerBack && els.gameDialog.contains(playerBack)) {
    returnToTeamRoster();
    return;
  }
  const playerTrigger = event.target.closest("[data-player-key]");
  if (playerTrigger && els.gameDialog.contains(playerTrigger)) {
    showPlayerDialog(playerTrigger.dataset.playerKey);
    return;
  }
  const teamTrigger = event.target.closest("[data-team-key]");
  if (teamTrigger && els.gameDialog.contains(teamTrigger)) showTeamDialog(teamTrigger.dataset.teamKey);
});
els.gameDialog.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  event.preventDefault();
  els.gameDialog.close();
});
els.gameDialog.addEventListener("close", () => {
  stopWinnerAnnouncement();
  activeGameDetail = null;
  activeTeamProfile = null;
  activePlayerProfile = null;
  teamProfileRequestId += 1;
  playerProfileRequestId += 1;
  gameVenueRequestId += 1;
  els.gameDialog.classList.remove("has-winner", "team-profile-dialog");
});

document.documentElement.lang = activeLanguage;
document.documentElement.dir = activeLanguage === "he" ? "rtl" : "ltr";
renderLeagueButtons();
renderFollowedPlayers();
setLeagueBackgroundLogo(activeLeague);
setLanguage(activeLanguage);
restoreSavedNickname();
restoreNotificationRegistration();
