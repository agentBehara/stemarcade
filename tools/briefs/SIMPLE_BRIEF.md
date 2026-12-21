# "In simple words" — builder brief

Students said the Teacher Board's "Explain it" is confusing and raw (jargon, symbols, extra facts). Each topic gets a
`simple(p,r,ex)` method that returns 3–6 short steps for a grade 6–8 student, using the **live numbers on the board**.
The engine shows it in a "💡 In simple words" box above the full explanation (which folds underneath). English only for now.

## Model: website/teach/t-vectors.js → `simple(p,r,ex)` (read it first)
Rules (each step one or two short sentences):
1. **Step 1 — the story**: what is happening in THIS example, in everyday words, with the numbers and units explained once
   ("600 N (newtons: how hard you pull)"). Different text per example (`ex.id`).
2. **Step 2 — the one idea**: the law in plain words, with an everyday picture ("A vector is an arrow…"). Define every science word
   you use in the same sentence. No symbols like θ, Rx, @, ∴; write "angle", "total". Formulas only as words + numbers: "600 − 450 = 150".
3. **Step 3–4 — the working**: show the calculation with the board's numbers, one operation per step, and say what the answer MEANS
   ("so the rope slides toward Team 1"). Handle the special cases the sliders can reach (zero, equal, opposite, very large) honestly.
4. **Last step — try it**: one thing to change on the board and what they will see (name the real colour/label in the scene: read `draw`).
5. Keep it short: total under ~110 words. No extra facts that are not needed (no "types of vectors" lists).
6. Use helpers already in the file (`fmt`, `tx` etc.). Bold at most one or two key words per step with `<b>`.
7. Correctness: the numbers must match `calc` exactly (use `r.*` values, round the same way the board does). Never invent data.
8. Safety rules of the topic file still apply (health → "see a doctor"; no home chemistry; no currency symbols).

## How
- Add `simple(p,r,ex){ … },` right before `talk(` in each topic file of your list. Do not change anything else in the file.
- After each file: `node tools/teach-manifest.js` (0 errors) and `node tools/test-topic.js <id> 8798 --langs en` → PASS.
- Then check the text for every example at default values AND at slider min/max:
  `node tools/simple-dump.js <id>` prints the simple steps for each example and slider extreme — read it, fix anything wrong,
  unclear, or showing NaN/undefined/very long decimals.
- Server: port 8798 serves website/ (restart if down: `cd /home/claude/stemarcade/website && setsid nohup python3 -m http.server 8798 >/dev/null 2>&1 < /dev/null &`).
- Do not commit. Do not edit teach.js/teach.html or other builders' files. Report: ids done, any topic where a simple version was hard.
