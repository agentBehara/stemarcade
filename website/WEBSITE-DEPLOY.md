# Put the website live (Firebase Hosting, about 15 minutes)

1. Install Node.js (nodejs.org), then the Firebase tools:  `npm install -g firebase-tools`
2. `firebase login`  (sign in with the Google account that owns the Firebase project)
3. In this folder, edit `.firebaserc` → replace `YOUR-FIREBASE-PROJECT-ID` with your project id.
4. Edit `classroom-config.js` → check `website: 'https://stemarcade.org'` (already set) and paste the Firebase web config
   (see CLASSROOM-SETUP.md).
5. `firebase deploy --only hosting,firestore:rules`
   → the site is live at https://YOUR-PROJECT.web.app and the security rules are published.
6. Firebase console → Hosting → **Add custom domain** → `stemarcade.org` → add the DNS records it shows
   (A records and a TXT record) at your registrar. HTTPS is automatic (can take up to 24 h).
7. Add custom domain again → `www.stemarcade.org` → tick **Redirect to an existing website** → `stemarcade.org`.
8. Add custom domain again → `stemarcade.app` → tick **Redirect to an existing website** → `stemarcade.org`.
   Do the same for `www.stemarcade.app`. (.app only works over HTTPS — Firebase handles that.)
9. Firebase console → Authentication → Settings → Authorized domains → add `stemarcade.org`.
10. Check https://stemarcade.org/privacy and https://stemarcade.org/support open — the app stores need them.
11. Set up email forwarding at your registrar (most include it free): `support@`, `privacy@` and `schools@stemarcade.org`
   → your own inbox. These addresses are on the privacy and support pages.
12. In `privacy.html`, replace `[YOUR LLC NAME]` with your LLC's legal name before deploying.

Updating later: change files, bump the `pa-vN` version in sw.js, run `firebase deploy --only hosting`.
The apps load player.html from this site for lesson videos, so deploy the website before releasing the apps.
