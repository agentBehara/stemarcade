# STEM Arcade — deploy guide

52 physics games (one per law), 8 languages, scoring/medals, daily time limit,
Neon + Basic themes, a YouTube tutorial per law, a Study corner (hints, formulas,
practice exercises, brainstorm) for every game, and 5 background songs. Pure static site: HTML + JS + CSS,
no build step, no server code.

## Files
| File | What it is |
|---|---|
| `index.html` | App shell + game engine |
| `games-*.js` | The 52 games |
| `study*.js` | Study corner: concept hints, formulas, 3 practice problems + solutions, brainstorm — per game |
| `music/*.mp3` | Background songs (Buant Groove is the default) |
| `lang-*.js`, `i18n-*.js` | Translations (es, hi, te, ta, gu, kn, ml) |
| `score.js` | Points, medals, percentile, leaderboard |
| `timer.js` | Daily play-time limit + parent PIN |
| `theme.js`, `theme-neon.css` | Neon theme (Basic = original look) |
| `tutorials.js` | YouTube tutorial links per law — edit here to swap videos |
| `audio.js` | Synthesized music + sound effects |
| `manifest.webmanifest`, `sw.js`, `icon*` | Installable app + offline cache |

## Host it (any static host works)
**Cloudflare Pages (free, fastest in India + US):** Workers & Pages → Create → Pages →
Upload assets → drag this folder → Deploy. Add your domain under *Custom domains*.

**Netlify:** app.netlify.com → Add new site → Deploy manually → drop the folder.

**AWS S3 + CloudFront:** upload the folder to an S3 bucket (private), put a CloudFront
distribution in front with Origin Access Control, default root object `index.html`.

**Azure Static Web Apps / GitHub Pages:** push the folder to a repo, point the service at it.

HTTPS is required for the installable app and offline mode (all of the above give it free).

## After each update
Bump `VERSION` in `sw.js` (e.g. `pa-v2`) so returning players get the new files.

## Leaderboard across schools
On your own domain the leaderboard runs in *local mode* (per device). For a shared
class/school leaderboard, add a small backend (e.g. Firebase Firestore or Supabase)
and replace the `connect()` function in `score.js` — it already expects a
`players/<id>` collection with `{nick, points, wins, misses, games}`.

## Daily limit note
The limit is stored per device/browser (localStorage). A kid could clear browser
data to reset it; for stricter control, pair it with Chromebook/Family Link limits,
or move the timer state to the backend once accounts exist.

## Tutorial videos (in-app player)
On your own domain, tutorials play inside the app in YouTube's standard embedded player
(privacy-enhanced youtube-nocookie.com, click-to-play). Inside the Claude preview, or when
index.html is opened as a local file, they open on YouTube in a new tab instead.
- The views and any ad money belong to each video's creator — the site that embeds earns nothing.
- Because this app is aimed at children, YouTube's rules require you to self-designate it as
  child-directed (see "Embed videos & playlists" in YouTube Help). Do this before launch.

## School edition (schools, teachers, classes)
Schools → teachers → classes → students. Everything school-owned is end-to-end encrypted with the school's
own key (`school-vault.js`); the server and the app owner only store ciphertext. Teachers upload questionnaires
as CSV (`samples/`), visible only to their school. "Open the demo school" builds a realistic school to show.
See CLASSROOM-SETUP.md.

## Classroom (teacher dashboard)
Open `/school#teacher` (or the "Teacher dashboard" link on the school edition home page, `/school`; the public home page hides the class links). Teachers create classes (6-letter
code), build questions from templates (random numbers per student, number, multiple choice, written),
publish assignments mixing questions and games, and monitor every student's attempts, written thinking,
hints, time and learning pattern. Runs in Demo mode (one device) until you follow CLASSROOM-SETUP.md.

## Question banks (52 × 100)
`question-bank.js` holds 5–6 formula templates per law and generates 100 distinct questions per game
(5,200 in total), with answers worked out by the formula engine.
- **Study corner → Practice:** students work through all 100 in sets of 5, in their own order. The next 5
  unlock only when all 5 are correct (+10 per correct, −5 per wrong).
- **Assignments:** add "questions from a game's bank" (1–10 per student). Every student gets a different set
  (set numbers are allocated per class roster; room for >1 million distinct sets at 5 questions).

## Fit-to-screen play
On landscape screens (laptops, tablets, phones turned sideways) the game sits beside its controls and
fills the window; on portrait screens it stacks mission → game → controls. ⛶ gives full screen; 📚 jumps
to videos and the Study corner.

## Your own lesson videos
Paste links from your channel into `my-videos.js` (one per game). Each becomes the main
"Watch tutorial" button; the previous video moves to "Another video".

## Tutorial links
Links open YouTube in a new tab (schools that block YouTube will simply see it blocked).
Each law has a main video, an alternate, and a "More videos in <language>" search.
To change one, edit its line in `tutorials.js`.
