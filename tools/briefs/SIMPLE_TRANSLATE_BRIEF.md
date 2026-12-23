# Translate "In simple words" — builder brief

Each listed topic already has an English `simple(p,r,ex)` (steps built from the live board numbers). Make it work in
Spanish (es), Hindi (hi), Telugu (te), Tamil (ta) and Kannada (kn). **Model: website/teach/t-vectors.js** — read its `simple()`,
the `simpleL` line above it, and the `"sw.*"` keys in each language block of its `i18n`.

## Steps for each topic
1. `node tools/simple-dump.js <id> > /tmp/<yourdir>/<id>.en.before` (English text before you touch anything).
2. Refactor `simple()` so every English sentence becomes a key: `S('key',{vars})` with `const S=(k,v)=>tx('sw.'+k,v)`.
   Put the English text in the topic's `i18n.en` block as `"sw.key":"… {a} …"`. Numbers, units, chemical formulas and names
   built in code go in as `{placeholders}`. Word lists built in code (directions, labels, "1 cell"/"2 cells" plurals) become keys too.
   Do not build sentences by joining fragments that change word order — give each language a whole sentence with placeholders.
3. `node tools/simple-dump.js <id> > /tmp/<yourdir>/<id>.en.after` and `diff` it with .before — **the English must be identical**
   (except harmless whitespace). Fix until it is.
4. Add `"sw.*"` translations to the `es`, `hi`, `te`, `ta`, `kn` blocks of `i18n` (same keys, same placeholders).
   - Use the **same science terms the topic file already uses** in that language (read its name, talk and problem strings) and the
     ones in t-vectors.js. Plain, friendly words for a grade 6–8 student in that language; no English words in Indic text except
     units/symbols (N, m/s, kg, °C, pH, chemical formulas). Spanish: the board's terms (e.g. "zumo").
   - Keep `<b>…</b>` around the same key word. Keep safety lines (see a doctor / teacher demo / electrician) in every language.
5. Add `simpleL:['en','es','hi','te','ta','kn'],` on the line before `simple(`.
6. Check: `node --check website/teach/t-<id>.js`; `node tools/teach-manifest.js` (0 errors);
   `node tools/test-topic.js <id> 8798` (all 6 languages) → PASS;
   `node tools/simple-dump.js <id> --lang=<l>` for es hi te ta kn — read them: no `{…}` left, no English sentences, no "(no simple box)".
Skip topics marked `enOnly:true` (English-only by the owner's choice). Only edit your listed files. Do not commit.
Use your own scratch folder. Report: ids done, any topic where translation was hard or a term was unclear.

## Save progress often (owner's rule, Dec 2026)
After every 5 topics that pass ALL checks, commit and push only those topic files:
`git add website/teach/t-<id>.js ... && git commit -m "Simple words translated: <ids>" && git -c push.negotiate=true push origin HEAD:main`
Never commit kw-*/index.js or another builder's files, never a half-done topic. On index.lock or a rejected push: wait 20 s, `git pull --rebase origin main`, retry. Releases (release.sh) are done only by the coordinator at the end.
