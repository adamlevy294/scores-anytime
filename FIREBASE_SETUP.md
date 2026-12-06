# Firebase setup

Firebase powers anonymous nickname profiles, the manager-only nickname list,
and optional team push notifications. The app has no user directory until
Firebase is configured and the backend is deployed.

Nickname profiles remain unavailable until Firebase web config and the backend
are configured. Push alerts additionally require the web-push key. Firebase
web config and the VAPID public key are injected at Pages build time; no
service-account key belongs in this repository.

## Create and configure Firebase

1. Create a Firebase project in the [Firebase Console](https://console.firebase.google.com/).
2. Link billing and switch the project to the Blaze plan. Scheduled Cloud
   Functions require a billing-enabled project; actual charges depend on
   Firebase usage and aren't guaranteed to be zero.
3. Register a Web app and copy its Firebase web config.
4. In **Authentication → Sign-in method**, enable **Anonymous** sign-in and
   the **Google** provider. Nicknames use anonymous accounts; the manager signs
   in with Google.
5. In **Authentication → Settings → Authorized domains**, add
   `adamlevy294.github.io`.
6. Create a Firestore database.
7. In **Project settings → Cloud Messaging → Web configuration**, generate a
   Web Push certificate key pair and copy its public key (VAPID key).
8. In the GitHub repository, add these Actions repository secrets:
   - `FIREBASE_WEB_CONFIG`: the Web app config as one JSON object, for example
     `{"apiKey":"...","authDomain":"...","projectId":"...","appId":"..."}`.
   - `FIREBASE_VAPID_KEY`: the Web Push certificate's public key (only needed
     for push notifications).

Firebase Web app config and the VAPID public key are client-side values, not
passwords. Never add a service-account JSON file, private key, or other server
credential to the app or GitHub Pages.

## Nicknames and manager access

The nickname field stores only a user's chosen nickname in a separate
`nicknames` collection. Firestore rules allow each user to read and update
their own document, but not list the collection. A callable Cloud Function
checks the signed-in Google email on the server and returns nicknames only; it
does not expose emails, user IDs, or push tokens. Anonymous profiles are tied
to the current browser and are not shared across devices.
Exactly one verified Google account is authorized: the case-insensitive email
match configured as `ADMIN_EMAIL` in the Functions environment. All other
accounts are rejected by the server, and Firestore rules do not allow clients
to list nickname documents.

Copy `functions/.env.example` to `functions/.env` and set `ADMIN_EMAIL` to the
manager's Google account email. Keep `functions/.env` private; it is ignored by
Git. Deploy the Functions and Firestore rules:

Install the Firebase CLI, sign in with an account that can administer the
project, and deploy the Functions and Firestore rules:

```text
firebase login
firebase deploy --project YOUR_FIREBASE_PROJECT_ID --only functions,firestore:rules
```

The function uses its managed Firebase service identity; no service-account
key is required. After adding `FIREBASE_WEB_CONFIG`, run the **Deploy static
site to GitHub Pages** workflow from the Actions tab. That build injects the
web config and a fresh service-worker cache version. Add the VAPID key as well
to enable push.

To view nicknames, open the nickname button and select **Manage users**, then
sign in with the configured manager's Google account. To enable alerts, select
**Enable team alerts** and allow notifications.
Each browser/device must opt in separately. To stop them, select the same
button again or revoke the site's notification permission in browser settings.
On iPhone/iPad, install the site to the Home Screen before enabling push.

When alerts are enabled, that browser's FCM token and followed-team IDs/names
are stored in Firestore so the scheduled function can find the relevant games.
They are not used to sync the followed list to other devices.
