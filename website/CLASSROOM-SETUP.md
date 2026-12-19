# School edition — going live (about 30 minutes, free tier)

Without setup the school edition runs in **Demo mode**: schools, classes and student work stay in one
browser. That is fine for trying it and for showing schools ("Open the demo school").
For real schools, where every teacher and student uses their own device, connect a free Firebase project.

## 1. Firebase project
1. https://console.firebase.google.com → **Add project** (Analytics not needed).
2. **Build → Authentication → Get started** → enable **Google** (teachers) and **Anonymous** (students,
   nickname only — no email or personal data).
3. Authentication → **Settings → Authorized domains** → add your website's domain.
4. **Build → Firestore Database → Create database** → production mode, a region near your users
   (asia-south1 Mumbai for India, us-east1 for North Carolina).
5. Firestore → **Rules** → paste `firestore.rules` from this folder → **Publish**.
6. Firestore → **Indexes → Single field → Add exemption**: collection group `teachers`, field `uid`,
   enable *Collection group* ascending. (Lets a teacher find their school on a new device.)
7. **Project settings → General → Your apps → Web (</>)** → register → copy the config into
   `classroom-config.js`:
   ```js
   window.CLASSROOM_CONFIG = { firebase: { apiKey: "…", authDomain: "…", projectId: "…", appId: "…" } };
   ```
8. Upload the site again. The teacher dashboard now shows **Live mode**.

## 2. How a school starts
1. **School admin** (principal / head of science / IT lead) opens **stemarcade.org/school** → *Teacher dashboard* → signs in with
   Google → **Set up my school** → school name, own name, passphrase (10+ characters).
2. The app shows a **School ID**, a **recovery key** and a **teacher invite code** — once. Print the
   recovery key and keep it in the school office. Nobody, including you, can reset it.
3. The admin sends the invite code privately to each science teacher → they choose **Join my school**,
   paste it and pick their own passphrase.
4. Each teacher creates classes → every class gets a **join code** like `K7QDPM-3XQ2-9WNA-H4PF` →
   students open **stemarcade.org/school**, tap **🏫 My class** and type it with a nickname.
5. Teachers upload questionnaires (CSV) in **🧩 Question bank** → visible only to that school's teachers.
   Templates and samples are in the `samples/` folder.

## 3. Privacy model — what the app owner can and cannot see
| Data | Stored as | Can the app owner read it? |
|---|---|---|
| School name, teacher names, class names | encrypted with the school key | No |
| Student nicknames, answers, written thinking, time per task, hints | encrypted with the class key | No |
| Grades and teacher comments | encrypted with the class key | No |
| School question bank, assignments | encrypted with the school / class key | No |
| Random IDs, class codes, dates, sign-in user IDs, role (admin/teacher) | plain (needed for routing and access rules) | Yes |
| Teacher Google account email | Firebase Authentication | Yes — see note |

- The **school key** never leaves the school's devices. The server keeps it only wrapped with each
  teacher's passphrase (PBKDF2, 310,000 rounds → AES-256-GCM), which is useless without the passphrase.
- The **class key** is derived from the secret part of the join code; that secret is stored only
  encrypted with the school key.
- Note on teacher emails: Firebase Authentication shows the sign-in email to the project owner.
  For schools that need zero visibility, offer the **school-owned project** option: the school (or
  district) creates its own Firebase project and pastes its config into a copy of `classroom-config.js`
  hosted on its own sub-domain. Then even the metadata lives in the school's own account.
- If a school loses every passphrase AND the recovery key, its data cannot be recovered by anyone.
  That is the point — make sure the admin prints the recovery key.

## Showing schools that they are isolated
Open the demo school → it builds **Riverside Public School** and a second, separate **Lakeview Academy**.
In the 🏫 School tab press **🧪 Can this school read other schools?** — the app tries every stored record
with only the current school's keys: its own records open, the other school's stay scrambled (0 readable).
Switch schools with the picker next to the school name: each sees only its own classes and question bank.

## 4. Before the first real school
- Free (Spark) plan limits are generous for a pilot (50,000 reads and 20,000 writes per day).
- Test with two real devices (teacher laptop + student phone) before the pilot.
- Review the privacy policy and the data agreement (NDPA) with an education-privacy lawyer.
