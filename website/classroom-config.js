/* ===== CLASSROOM BACKEND SETTINGS =====
   Leave firebase empty  → "Demo mode": classes live on this one device (good for trying it out
                           and for showing schools; switch players to act as different students).
   Paste your Firebase web config → "Live mode": teachers and students on any device, synced,
                           and Firestore security rules (firestore.rules) keep each class private.
   Setup steps are in CLASSROOM-SETUP.md. */
/* website: your live site, e.g. 'https://stemarcade.org' — used by the mobile apps for the video player page
   and the 'teachers use the website' note. */
window.CLASSROOM_CONFIG = {
  website: 'https://stemarcade.org',
  // App Check (Fraud Defense / reCAPTCHA Enterprise) public site key — blocks bots and scripts from the database
  appCheckKey: '6LdVgicuAAAAAEX8dia1c-SOLNJ0gqgyV28oa83G',
  firebase: {
    apiKey: "AIzaSyBhrbQUB34uDoakqFPOXxBIbsZ3OlflBcI",
    authDomain: "stemarcade-9eae5.firebaseapp.com",
    projectId: "stemarcade-9eae5",
    storageBucket: "stemarcade-9eae5.firebasestorage.app",
    messagingSenderId: "572416371665",
    appId: "1:572416371665:web:2c0110b5dee2b9038acef0"
  }
};
