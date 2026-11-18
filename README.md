# STEM Arcade

Learn the laws of science by playing. Physics is the first room (52 games); maths, chemistry and biology come next.

- Website: https://stemarcade.org  (https://stemarcade.app redirects there)
- Apps: Android and iOS, app ID `com.stemarcade.app`

## Repository layout

| Folder | What it is | Start with |
|---|---|---|
| `website/` | The full site: games, Study corner, question bank, teacher dashboard, privacy and support pages, Firebase config and security rules | `website/WEBSITE-DEPLOY.md` |
| `mobile/` | Capacitor 8 project for the Android and iOS apps, built from `website/` | `mobile/README.md` |
| `tests/` | Playwright regression tests (Python) | below |
| `docs/` | Getting-started guide and screenshots | `docs/START-HERE.md` |

Other key documents:
- `website/CLASSROOM-SETUP.md` — Firebase setup, school onboarding, encryption and privacy model
- `website/samples/` — CSV questionnaire template and sample question sets for teachers
- `mobile/STORE-LISTING.md` — Play Store and App Store text, Data safety and privacy answers

## Run locally

```bash
cd website && python3 -m http.server 8765
# open http://localhost:8765
```

## Build the apps

```bash
cd mobile
npm install
npm run sync-web        # copies ../website into www/
npx cap sync
npx cap open android    # Android Studio
npx cap open ios        # Xcode (macOS)
```

## Tests

```bash
pip install playwright && playwright install chromium
cd website && python3 -m http.server 8765 &     # some tests use HTTP
python3 tests/run.py          # first 21 games can be won
python3 tests/run2.py         # remaining 31 games
python3 tests/school_test2.py # school, encryption, invites, distinct question sets
python3 tests/probe_test.py   # cross-school isolation
python3 tests/yt_safe_test.py # video allow-list and parent PIN
```
Screenshots and other output go to `tests/out/` (ignored by git).

## Releasing

1. Update `VERSION` and `CHANGELOG.md`.
2. Bump `VERSION` in `website/sw.js` (`pa-vN`) so browsers pick up the new files.
3. Bump `versionCode`/`versionName` in `mobile/android/app/build.gradle` and the build number in Xcode.
4. Commit, then tag: `git tag -a vX.Y.Z -m "vX.Y.Z" && git push origin main --tags`.

Never commit signing keys, `google-services.json` or `.env` files — see `.gitignore`.

## License

Proprietary. See `LICENSE`.
