# Earth & Space topics (English only) — builder brief

Build new Teacher Board topics for the **Earth & Space** tab. Read `tools/briefs/TEACH_TOPIC_BRIEF.md` for how a topic file works
(the template, the rules for draw/problems/talk/parse, size and speed), **with these changes**:

1. **English only.** Write `i18n.en` and `kw.en` only. Put `enOnly:true` in the `TB.topic({...})` object. Do not write es/hi/te/ta/kn.
   `tests` are English only (at least one per example, plus one follow-up like "now double the …" where it makes sense).
2. **Subject**: `subj:'earth'` (no `tab` field needed). `ord`: use the number given in your list.
3. **Paths in the old brief are out of date.** Use these instead:
   - manifest: `node tools/teach-manifest.js` (from `/home/claude/stemarcade`) — fix every ERROR.
   - test: `node tools/test-topic.js <id> 8798 --shots` → must end `<id>: PASS`. A server on port 8798 already serves `website/`
     (if it is down: `cd /home/claude/stemarcade/website && setsid nohup python3 -m http.server 8798 >/dev/null 2>&1 < /dev/null &`).
     Look at `/home/claude/t/shot-<id>.png`.
   - The old teachtopic.js / teachdraw.js / teachi18n.js scripts no longer exist; test-topic.js replaces them.
   - Work directly in `website/teach/t-<id>.js` (no served copy needed). Only edit your own files.
4. Models to copy: `t-plates.js`, `t-rockcycle.js`, `t-winds.js`, `t-climate.js` (existing Earth topics) and `t-pyth.js` (simplest).
5. Never duplicate an existing topic. These already exist (Earth & Space tab): plates, rockcycle, hazards, resources, earthsystem, winds,
   climate, watercycle, greenhouse, pollution, footprint, cycles, skies, solarsystem, stars, cosmos. Go deeper than them; link to them
   in talk points where useful ("see Plate Tectonics").
6. Content: grades 6–12 (NGSS Earth and Space Sciences, AP Environmental Science for the 11–12 extension). Real numbers with honest
   sources of the right size (no invented statistics); every scene must show the science moving (animated) and change with every slider.
   Safety: hazards content is protective (what to do, not alarming); no real named people; money without currency symbols.
7. Report: id, file size, the test-topic.js line, examples, the grade range you recommend, the NGSS codes and AP Environmental Science
   unit the topic fits (the lead adds curriculum data), and anything you could not do.
Do not commit, release, or touch shared files (teach.js, teach.html, teach-i18n.js, generated files other than by running the manifest).
