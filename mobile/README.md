# STEM Arcade — Android & iOS apps

The apps are the website (`../arcade`) wrapped with Capacitor 8. One codebase → website + Android + iOS.

## One-time setup on your computer
- Node.js 20+ (nodejs.org)
- **Android:** Android Studio (latest) — it installs the Android SDK and Java.
- **iOS:** a Mac with Xcode (latest) and an Apple Developer account.
- In this folder: `npm install`

## Every release
1. Make sure `../arcade/classroom-config.js` has `website:` and the Firebase config filled in.
2. **Android:** `npm run android` → Android Studio opens →
   *Build ▸ Generate Signed App Bundle* → create an upload key (keep the .jks file and passwords safe) →
   upload the `.aab` to Play Console.
3. **iOS:** `npm run ios` → Xcode opens → select the *App* target → *Signing & Capabilities* → your team →
   *Product ▸ Archive* → *Distribute App ▸ App Store Connect*.
4. Raise the version each time: Android `versionCode`/`versionName` in `android/app/build.gradle`,
   iOS *Version*/*Build* in Xcode (General tab).

## Icons and splash
Source images are in `assets/` (made from icon.svg). Regenerate with `npm run icons`.

## Settings already made
- App id: `com.stemarcade.app` (change in capacitor.config.json AND android/app/build.gradle before the
  first upload — it can never change afterwards).
- Android targets API 36 (Google Play requirement for new apps since 31 Aug 2026), min API 24.
- No ads, no analytics, no tracking SDKs. Teachers use the website; the app is for students.
