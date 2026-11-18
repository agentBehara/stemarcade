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
  firebase: {
    // apiKey: "…", authDomain: "…", projectId: "…", appId: "…"
  }
};
