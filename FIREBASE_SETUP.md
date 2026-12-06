# Team push notifications

ScoresAnyTime sends a notification about 15 minutes before a followed team's
game, when its live score changes, and when the game ends. The scheduled
Firebase Function checks the supported league feeds every five minutes.

Push is disabled until the Firebase project and web-push key are configured.
The Firebase web app config and VAPID public key are injected at Pages build
time; no service-account key belongs in this repository.

## Create and configure Firebase

1. Create a Firebase project in the [Firebase Console](https://console.firebase.google.com/).
2. Link billing and switch the project to the Blaze plan. Scheduled Cloud
   Functions require a billing-enabled project; actual charges depend on
   Firebase usage and aren't guaranteed to be zero.
3. Register a Web app and copy its Firebase web config.
4. In **Authentication → Sign-in method**, enable **Anonymous** sign-in.
5. In **Authentication → Settings → Authorized domains**, add
   `adamlevy294.github.io`.
6. Create a Firestore database.
7. In **Project settings → Cloud Messaging → Web configuration**, generate a
   Web Push certificate key pair and copy its public key (VAPID key).
8. In the GitHub repository, add these Actions repository secrets:
   - `FIREBASE_WEB_CONFIG`: the Web app config as one JSON object, for example
     `{"apiKey":"...","authDomain":"...","projectId":"...","appId":"..."}`.
   - `FIREBASE_VAPID_KEY`: the Web Push certificate's public key.

Firebase Web app config and the VAPID public key are client-side values, not
passwords. Never add a service-account JSON file, private key, or other server
credential to the app or GitHub Pages.

## Deploy the notification backend

Install the Firebase CLI, sign in with an account that can administer the
project, and deploy the Functions and Firestore rules:

```text
firebase login
firebase deploy --project YOUR_FIREBASE_PROJECT_ID --only functions,firestore:rules
```

The function uses its managed Firebase service identity; no service-account
key is required. After adding the GitHub secrets, run the **Deploy static site
to GitHub Pages** workflow from the Actions tab. That build injects the web
config, VAPID key, and a fresh service-worker cache version.

Then open ScoresAnyTime, select **Enable team alerts**, and allow notifications.
Each browser/device must opt in separately. To stop them, select the same
button again or revoke the site's notification permission in browser settings.
On iPhone/iPad, install the site to the Home Screen before enabling push.

When alerts are enabled, that browser's FCM token and followed-team IDs/names
are stored in Firestore so the scheduled function can find the relevant games.
They are not used to sync the followed list to other devices.
