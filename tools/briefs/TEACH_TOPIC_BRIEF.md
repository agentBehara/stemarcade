# Teacher Board: how to build a topic

The Teacher Board (`website/teach.html`) shows one law at a time: an animated scene, the formula, live values, four "Explain it"
points, four practice problems with worked solutions, and a prompt box that understands English, Spanish, Hindi, Telugu, Tamil and
Kannada. It is built to grow to ~600 topics. **One topic = one file**: `website/teach/t-<id>.js`. You write that file and nothing else.

## How the board is put together (read once)

| File | What it is | Who edits it |
|---|---|---|
| `website/teach/t-<id>.js` | one topic: params, examples, calc, vals, talk, draw, problems, parse, tests, **every string in 6 languages**, prompt words in 6 languages | **you** |
| `website/teach/index.js` | manifest loaded with the page: id, subject, file, short formula, English name, unit hints, example ids | generated |
| `website/teach/names-<lang>.js` | topic names in es/hi/te/ta/kn, loaded with the page in that language | generated |
| `website/teach/kw-<pool>.js` | prompt words by script (`latin`, `hi`, `te`, `ta`, `kn`), fetched when the prompt box is used | generated |
| `website/teach/ex-<lang>.js` | example names for the suggestion list, fetched when the prompt box is used | generated |
| `website/teach.js` | shared engine: routing, number/unit parsing, planets, "double/half", UI, drawing helpers on `window.TB` | lead only |
| `website/teach-i18n.js` | shared page strings + shared prompt words (planets, factors, unit words) | lead only |

The generated files come from `node /home/claude/t/teach-manifest.js`, which reads every `t-*.js`. **Never edit them by hand.**
Run the script after adding or changing a topic. If two builders worked in parallel, run it again after merging.

How it works for the teacher:
1. The page loads only `teach.html`, `teach.js`, `teach-i18n.js` and `teach/index.js` (plus the names file in a non-English UI), then the first topic.
2. A typed prompt is routed with the manifest's words. No topic file is needed to choose the topic.
3. The chosen topic's file is then loaded once (a script tag; the promise is cached) and its `parse()` reads the numbers.
4. Hovering a law button, a chip or a suggestion preloads that topic file.

## Before you start

- Open `website/teach/index.js` and check that your law is not already there, under any name. Never duplicate a law.
- Pick an **id**: lower-case letters and digits, short and unique (`hooke`, `snell`, `photo`).
  Reserved ids: `ui subj und planet p c surf ex kw names`.
- Pick the **subject** (`phy`, `chem`, `bio`, `math`) and **ord**, the position inside that subject (the law buttons are sorted by it).
- Choose the model to copy:
  - `t-pyth.js`: the simplest, and the model this brief follows.
  - `t-newton.js`: a gravity slider (planets for free), surface words, unit-kind parsing.
  - `t-mendel.js`: choice (drop-down) params, `pickEx`, `route` boosts.
  - `t-line.js`: clause-by-clause parsing with native words.
  - `t-boyle.js`: two scene layouts, depth words, a route boost from a word group.

## Steps

```bash
cd /home/claude/stemarcade/website
cp teach/t-pyth.js teach/t-<id>.js            # then rewrite every field (see the template below)
node /home/claude/t/teach-manifest.js          # rebuild the manifest; fix every ERROR it prints, read every warn
# serve a COPY (never the source folder) on your own port
rm -rf /home/claude/arcade-teach-<id> && mkdir /home/claude/arcade-teach-<id>
cp -r teach.html teach.js teach-i18n.js law-index.js icon.svg teach /home/claude/arcade-teach-<id>/
(cd /home/claude/arcade-teach-<id> && nohup python3 -m http.server <port> >/dev/null 2>&1 &)
node /home/claude/t/perf/teachtopic.js <id> <port>     # must end with "<id>: PASS"
# look at /home/claude/t/teach/topic-<id>-<lang>.jpg (6 small screenshots)
# after every edit: rerun the manifest script, copy again, rerun the test
# finished: stop your server, delete /home/claude/arcade-teach-<id>
```

Do not commit and do not run release scripts. Report back with the details listed under **Report** at the end.

## The template

Every field is required unless marked optional. The layout below is `t-pyth.js`, shortened.

```js
// <Law name> — STEM Arcade Teacher Board topic. One file = one topic …   (keep the 2-line header)
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='pyth', tx=TB.tr(ID);   // tx('key') = this topic's string in the board's language
TB.topic({
id:ID, subj:'math', ord:1, short:"a² + b² = c²",   // short = formula on the law button (or put "short" in every i18n language)
hint:["length"],          // unit kinds in a prompt that point here (see "Units" below); [] if none
// route:[{re:'\\b(deep|depth)\\b', kw:'depth', s:2}, {geno:true, s:4}],   // optional extra routing score
formula:'c = √(a² + b²)', // big formula on the side card (plain text, may contain <sub>)
// fsubRaw:'…'            // optional: an untranslated sub-line instead of i18n "fsub"
params:{ a:{l:'p.a',u:'m',min:0.5,max:200,step:0.5,kind:'length'},   // l = string key of the slider label, u = unit
         b:{l:'p.b',u:'m',min:0.5,max:200,step:0.5,kind:'length'} },
         // a drop-down instead of a slider: p1:{l:'p.p1',choice:['AA','Aa','aa']}
         // a gravity slider gets "on the Moon/Mars…" prompts for free: g:{l:'p.g',u:'m/s²',min:1,max:25,step:0.01,kind:'g'}
examples:[                // exactly 4; set = that example's slider values; any other fields are yours (obj, L, ground …)
  {id:'ladder',set:{a:4,b:3},obj:'ladder'},
  {id:'tv',set:{a:0.68,b:1.2},obj:'tv'},
  {id:'park',set:{a:60,b:80},obj:'park'},
  {id:'ramp',set:{a:0.5,b:6},obj:'ramp'}
],
calc(p){ … return {c, A, B, …}; },                   // all derived numbers, from the params only
vals(p,r,ex){ return [[label, value], …]; },          // "On the board now" rows (label translated, value with unit)
talk(p,r,ex){ return [tx('t1',{a:fmt(p.a),…}), …]; }, // 4 points, using the live numbers
draw(c,W,H,p,r,t,ex){ … },                            // the scene: W=960, H=540, t = seconds since start
problems(p,r,ex){ return [cur,q2,q3,q4]; },           // 4 problems, see the rules
parse(q,nums,setP,x){ … },                            // prompt numbers → sliders, see "Prompt parsing"
// pickEx(x){ return null; },                         // optional: choose the example from the prompt (mendel)
tests:[                   // prompts that must route here, run in this order by the test
  ["en","ladder 4 m up a wall, foot 3 m out","ladder",{"a":4,"b":3}],
  ["en","tv screen 0.68 m high and 1.2 m wide","tv",{"a":0.68,"b":1.2}],
  ["es","escalera de 4 m de altura en una pared, pie a 3 m","ladder",{"a":4,"b":3}],
  ["hi","सीढ़ी दीवार पर 4 m ऊपर, नीचे का सिरा 3 m दूर","ladder",{"a":4,"b":3}],
  …                        // at least one per language and at least one per example
],
i18n:{                     // every string, in all 6 languages, with exactly the same keys
 en:{
  "name":"Pythagoras' Theorem", "fsub":"in a right-angled triangle, …", "idea":"The square on the longest side …",
  "p.a":"side a","p.b":"side b",                                  // slider labels (params[k].l)
  "ex.ladder":"🪜 Ladder on a wall", …                             // example names: one emoji + a few words
  "ladder.la":"height up the wall", …                              // per-example words, read with exT(this,ex,'la')
  "v.ang":"angle at the ground",                                   // vals labels
  "t1":"Square the two shorter sides: {a}² = {A} and {b}² = {B}.", // talk points ({x} = filled by the code)
  "t3.ladder":"Ask: …", …                                          // a per-example talk point: tx('t3.'+ex.id)
  "q1":"On the board: …", "s2a":"…", "a2":"height = {h} m", …     // problems, steps, answers
  "c.…":"…"                                                        // canvas words (keep them short)
 },
 es:{ … }, hi:{ … }, te:{ … }, ta:{ … }, kn:{ … }
},
kw:{                       // words a teacher may type, by language (lower case; matched as substrings)
  en:{law:["pythagoras","hypotenuse","right triangle",…],          // words for the law itself
    ex:{ladder:["ladder","wall","window"],tv:["tv","screen","inch"],park:[…],ramp:[…]},   // words for each example
    param:{a:["side"]}},                                           // English: the word after "double/halve the …"
  es:{law:[…],ex:{…},param:{a:["lado"]}},                         // native: any word that names the param
  hi:{…}, te:{…}, ta:{…}, kn:{…}
  // add your own groups for parse(), e.g. depth:['profund','bajo el agua'] → x.KW.depth (all languages merged)
}
});
})(window.TB);
```

Strings are written **without** the `<id>.` prefix. Inside the code, `tx('t1')` looks up `<id>.t1` in the board's language. It falls
back to English, then to the shared strings, so `tx('p.g')` and `tx('c.moon')` work. Name the translator `tx`, never `t`: in `draw` the
parameter `t` is the time.

## Rules

### Content
- **4 real-world examples, each in a different setting** (home, school, sport, transport, kitchen, market, hospital, farm, factory, nature).
  They should be familiar to students in both India and the US. Each example must change the scene (its own drawing, colours or
  objects) and set its own numbers (`set`). Every `set` value must be inside its slider's min…max.
- The formula, idea and talk points must be correct at every slider value. Guard divisions and roots: `fmt()` prints "—" for
  Infinity/NaN, but the tests fail on NaN text.
- Units: SI on the board (m, kg, N, s, m/s, °, V, Ω, A, kPa, mL, °C). Numbers go through `fmt(x)` (or `fmt(x,d)`), never `x.toFixed`
  straight into text.

### The scene (`draw`)
- Logical canvas **960 × 540**. Draw in those coordinates; the board scales it. Never read the real canvas size.
- **It animates**: use `t` (seconds, it loops) to move things, fill a graph, run particles, or reveal a step. The test fails if all six
  test frames are identical. With reduced motion the board calls `draw` with `t = 999`, so that frame must show the finished state.
- **Never hide needed info**: the values the problem asks about (labels, arrows, a readout) are visible in every frame and at every
  slider min/max. Nothing important may sit under the readout box or outside the 960 width. `label()` and `readout()` keep themselves
  inside the scene; your own `fillText` must too (the test measures every text).
- **Numbers come from the params**: positions and sizes scale with `p` and `r` and are clamped so that both extremes still look right.
  Do not hard-code a picture that only fits the example's numbers.
- **Light and dark themes**: colours that carry meaning come from `THEME` (`ink muted sky sky2 grid force fric vel good gold path panel`).
  Fixed colours are fine for objects (a red car). Check both themes; the test draws both.
- Canvas words are **short** (2–4 words). Long translations must still fit: prefer `label()`, which shifts text inside the scene, and
  pass `maxWidth` to `fillText` for axis titles.
- Use the helpers: `sky`, `label`, `readout`, `arrow`, `rr`, `person`, `CF` (font stack with every script).

### Problems (`problems(p,r,ex)`)
- Exactly **4**, each `{q, steps:[…], ans}` with **at least 2 steps**. Steps show the working (formula → numbers → result) and the
  answer has its unit.
- **Problem 1 uses the board's numbers**: `{from:true, q:tx('q1',{…fmt(p.x)…}), …}`. The test checks that it changes when a slider moves.
- **Problems 2–4 use seeded random numbers**: `pick([...])` and `rint(a,b,step)`, never `Math.random`. "🎲 New numbers" changes the seed,
  and the test checks that these problems change. Choose number sets that give clean answers.
- Text with numbers goes through `tx()` with placeholders. Pure maths lines (`'R = V ÷ I'`, `` `c² = ${…}` ``) may stay as code.

### Talk points (`talk`)
- 4 points: what happens now (with the live numbers), why, a question to ask the class, and a real-world note (it can depend on `ex.id`).
  At least one point must change when a slider moves; the test checks this.

### Strings (`i18n`)
- All 6 languages have **exactly the same keys** as `en`, and the **same `{placeholders}`** in each string (the test checks both).
- No English left in hi/te/ta/kn. Allowed as-is: unit symbols, formulas and letters, `sin cos tan log`, `kPa mL km GB LED USB mA kg cm`.
  Spanish must not simply repeat English sentences.
- Translate meaning, not word order. Use the terms of each state's school textbooks (NCERT Hindi, Telangana/AP Telugu, Tamil Nadu,
  Karnataka), and keep the sentences short.
- HTML is allowed only where the English has it (`<sub>`).

### Prompt words (`kw`)
- For every language: `law` words (the law's name, key terms, word stems) and words for **each example**. All must be lower case.
- Indic words: give the **stem** where words inflect (`స్కేటర్` also matches `స్కేటర్‌ను`). A trailing virama is dropped
  automatically, and native digits are turned into 0–9.
- Avoid words that are too generic and would pull other topics' prompts here (`ball`, `water`, `force`, unless the law really owns it).
  After the manifest script runs, read its `warn … is a law word in …` lines, and only keep a shared word if it really belongs to both.
- `param`: English = the single word after "double/halve/triple the …"; native = any word naming that param. The factor words
  (दोगुना, రెట్టింపు, doble …) are shared.
- **Native unit words** (किलो, కిలోలు, மீட்டர், ಕಿ.ಮೀ …) are shared in `teach-i18n.js` (`kw.units`) and turn "60 కిలోల" into 60 kg. If your
  topic needs a unit word that is missing there, ask the lead. Write your test prompts with native unit words where people use them.

### Prompt parsing (`parse(q,nums,setP,x)`)
- `q` is the lower-cased prompt with spaces around it. `nums` is the list of numbers found: `{v, kind, f, u}`, where `kind` is the unit
  kind and `f` the factor to SI (`5 kΩ` → `{v:5,kind:'ohm',f:1000}`). Use `x.byKind('length')` to read them.
- `setP('a', value[, understoodText])` sets a slider. Values are clamped to min/max. The default "understood" tag is
  "<label> = <value> <unit>". Give your own text with `tx()` when the meaning is not obvious ("depth 20 m → P₁ ≈ 300 kPa").
- `x` also has: `raw, geno, p` (values so far), `ex` (the example chosen), `law` (= this), `KW` (your own `kw` groups, all languages
  merged and normalised) and `has(q, list)`.
- Read bare numbers (no unit) only when the meaning is clear, and mark them `n.kind='used'`. Numbers left unread are shown as
  "(no unit, skipped: …)".
- You get these for free (shared code): number + unit extraction (English and native unit words), "on the Moon/Mars/Jupiter" for a
  `params.g` with `kind:'g'`, and "double / half / triple the <param word>" in every language (from your `kw.*.param`).
- **Units the shared parser knows** (use them for `hint` and `byKind`): `mass force speed angle volt ohm amp pressure volume length`.
  A topic needing another kind (temperature, time, energy …) must ask the lead to add it in `teach.js`. Until then, parse it in
  `parse()` from `q`, or read bare numbers.

### Size and speed
- Keep the file under ~40 KB (the 7 existing ones are 17–26 KB, 8–12 KB gzip). No images. Draw with canvas, using emoji in text only.
- No network, no libraries, no globals, no `Math.random`, no timers. `draw` runs 60 times a second: no allocation-heavy loops (keep it
  under ~2 ms).

## The test you must pass: `teachtopic.js`

```bash
node /home/claude/t/perf/teachtopic.js <id> <port> [--dir /home/claude/stemarcade/website] [--noshots]
```
The static checks read the source folder (`--dir`); the page checks use the copy served on `<port>`. Copy again after every edit.

It checks:
- **static**: id and file name, required fields, 4 examples, `set` values inside the sliders, every `i18n` key in all 6 languages
  (missing, extra, `{placeholder}` mismatch), every literal `tx('key')`, `kw` law and example words in all 6 languages, tests
  (at least one per language and one per example), the manifest up to date, file size.
- **board**: every language × example × slider min/max × option. It fails on undefined/NaN/Infinity/`{ }`/missing keys, leftover
  English (hi/te/ta/kn) or Spanish identical to English, if there are not 4 problems each with ≥2 steps and an answer, if problem 1 is
  not "From the board" or ignores the sliders, if "New numbers" does not change problems 2–4, if talk ignores the sliders, or if the
  solutions do not open.
- **canvas**: offscreen 960×540 draws at every slider min/max/option and at `t` = 0, 0.4, 1.7, 3.9, 6.2, 999, in dark **and** light
  themes. It fails on exceptions, text outside the scene, undefined/NaN text, English left on the canvas in hi/te/ta/kn, a frozen scene
  or a blank scene.
- **prompts**: your `tests`, in order, in each language. Each must land on this topic, on that example, with those values.
- **timing**: prompt → scene on first use (topic file fetched; target < 300 ms) and cached (< 50 ms).
- **screenshots**: `/home/claude/t/teach/topic-<id>-<lang>.jpg` (480×270). Look at all 6. Check that nothing overlaps, that labels are
  readable and that the scene matches the example.

The run must end with `<id>: PASS`. Warnings are allowed, but read them.

Before reporting, also run the board-wide checks on your served copy. They cover every topic, so they also catch your topic stealing
another topic's prompts:
```bash
cd /home/claude/t/perf
PORT=<port> node teachdraw.js          # every topic draws without errors
PORT=<port> node teachui.js            # ?q= link, chips, every slider/option/solution, light theme
node teachi18n.js <port>               # all 6 languages, all topics, all shared prompts → "ALL OK"
```

## Report

Send: the id, file size, the `teachtopic.js` summary lines (PASS, timing), the names of the 4 examples, any warnings you kept and why,
and any unit kind or shared word you need the lead to add.
