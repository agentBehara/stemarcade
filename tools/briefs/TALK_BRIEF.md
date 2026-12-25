# Teacher's talk texts (spoken lesson scripts)

Goal: for each topic, a spoken explanation a teacher reads aloud to the class (it will be turned into audio with text-to-speech and played on the Teacher Board). Model: tools/talk/complex-en.txt (+ -hi, -te, -ta). Read it first and match its structure, tone and length.

## Files
- Write `tools/talk/<id>-<lang>.txt`, UTF-8, plain text, paragraphs separated by ONE blank line. Languages: en, es, hi, te, ta.
- No markdown, no bullets, no headings, no emojis, no brackets of stage directions. It is read aloud as-is.

## Content (English first, then translate), about 450–600 words
1. Greeting + "Today we are going to explore <topic> on the STEM Arcade Teacher Board" + "open it at stemarcade dot org slash teach and choose <topic> in the <subject> tab".
2. A hook question, then the core idea in plain words, with ONE worked example using the board's DEFAULT example and default slider values (read them from website/teach/t-<id>.js: examples list, params defaults, calc()). Numbers must be correct — compute them from the board's formula.
3. "Now let us play with the sliders and watch how the board changes": one short paragraph per slider (use the board's own slider names), saying exactly what moves/grows/flips on the board and why. Mention what the formula/readout does. Check against draw()/calc() in the file — never describe something the board does not show.
4. Mention the other examples by their names on the board.
5. Real-life/industry uses: use ONLY what the board's industry text says (website/teach/industry-en-<subj>.js, key = topic id: fields p/im/re) plus general well-known facts. No invented statistics, companies or claims.
6. One simple project idea (from the industry text if it has one).
7. Careers this opens (from the industry text), plus the way of thinking it teaches.
8. Close: "keep exploring on stemarcade dot org slash teach", try the other examples, then "open Play a game on this" (only if the topic has games in website/teach/games-map.js; otherwise "try the practice problems"), "Well done, everyone."

## Speech-friendly writing
- Write symbols as words: "F equals m times a", "3 squared", "square root of", "divided by", "per second", "degrees". Units in words (metres per second, newtons, kilograms). No "=", "×", "²", "√", "→" characters.
- Short sentences. Spell the site as "stemarcade dot org slash teach".
- Safety lines kept where the board has them (no home chemical mixing, mains only for licensed electricians, health: see a doctor, never look at the Sun, etc.). No currency symbols. Fictional names only.

## Translations (es, hi, te, ta)
- Natural spoken language for school students, same paragraphs. Use the terms the board already uses for that language (the topic file's i18n blocks for es/hi/te/ta, keys like formula/slider labels and "sw.*").
- Hindi/Telugu/Tamil: write Latin letters and symbols as spoken words in that script (e.g. Hindi "आई", "ज़ेड"; Telugu "ఐ", "జెడ్"), the site as "స్టెమ్‌ఆర్కేడ్ డాట్ ఆర్గ్ స్లాష్ టీచ్" style. Numbers may stay as digits. Spanish: "stemarcade punto org barra teach".

## Save often
After every topic (all 5 languages written and re-read), commit and push only your tools/talk files:
`git add tools/talk/<id>-*.txt && git commit -m "Teacher talk: <id>" && git -c push.negotiate=true push origin HEAD:main` (on index.lock / rejected push: wait 20 s, `git pull --rebase origin main`, retry). Do not touch website/ files.
