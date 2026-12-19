/* ================= HIGH SCHOOL · Real world · Career Case File: Census Privacy (syllabus topic H155) =================
   The student is the census data officer for the fictional village of Elmvale. Original drawings only: villagers are
   simple round tokens in soft colours, census tables are plain grids, a puzzle grid of three bars, and a "noise dial"
   (a knob whose grip ring turns slowly; it never points at any value). No real people, places or maps appear.
   Numbers used:
     R2 ages 20, 30, x with mean 40 → x = 3 × 40 − 20 − 30 = 70
     R3 17 % of 200 = 34          R4 18 + 2 = 20          R5 2 ÷ 20 × 100 % = 10 %
     R6 0.85 × 20 = 17 (real 2020 split: 17.14 persons + 2.47 housing = 19.61)
   Eight rounds: a re-identifiable cell, rebuilding a record from statistics, the scale of the 2010 test, adding noise,
   the error in a small place, sharing the privacy-loss budget, why small places are hardest, and what a larger ε does.
   Placed in Real World → Government & Elections. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Government & Elections · Census Privacy';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const mod = (x, m) => ((x % m) + m) % m;
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const DARK = '#3d3656', EDGE = '#cfc9e2', BLU = '#4a7fd0', ORA = '#e08a2c', TEAL = '#2f9e8f';
  const TONES = ['#e9a46b', '#7fb3e0', '#9bd08a', '#d99ad6', '#f0cf6a', '#8fd3c8', '#c7a3e8', '#f2a3a3'];
  // a word (already translated), shrunk to fit maxW
  const word = (ctx, s, x, y, col = SOFT, size = 15, maxW = 140, align = 'left') => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(9, Math.floor(size * maxW / w)) : size, align); };
  const PH = Array.from({ length:240 }, (_, i) => mod(i * 2.39 + (i % 7) * 0.91, TAU));   // fixed phases for gentle bobbing

  // one villager token: a round head and rounded shoulders (no faces, no names)
  const person = (ctx, x, y, s, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - s * 0.16, s * 0.2, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, y + s * 0.3, s * 0.3, s * 0.24, 0, Math.PI, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(61,54,86,.35)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y - s * 0.16, s * 0.2, 0, TAU); ctx.stroke(); };
  const bob = (i, a = 1.6) => a * Math.sin(now() * 1.3 + PH[i % PH.length]);
  const card = (ctx, x, y, w, h) => { ctx.fillStyle = 'rgba(60,50,90,.10)'; U.rr(ctx, x + 3, y + 4, w, h, 12); ctx.fill();
    ctx.fillStyle = '#fbfaff'; U.rr(ctx, x, y, w, h, 12); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke(); };

  /* ---- a census table: header row + rows of [label, count]; a soft reading band drifts down every row in turn ---- */
  const table = (ctx, x, y, rows, w = 300, rh = 34, head = [T('age group'), T('people')]) => { const h = rh * (rows.length + 1), c1 = x + w * 0.58;
    card(ctx, x - 8, y - 8, w + 16, h + 16);
    ctx.fillStyle = '#e6e1f3'; ctx.fillRect(x, y, w, rh);
    const band = mod(now() * 0.5, rows.length);   // reading band: same speed over every row
    ctx.fillStyle = 'rgba(74,127,208,.10)'; ctx.fillRect(x, y + rh * (1 + band), w, rh); if (band > rows.length - 1) ctx.fillRect(x, y + rh, w, rh * (band - rows.length + 1));
    ctx.strokeStyle = '#b8b0d2'; ctx.lineWidth = 1.5;
    for (let i = 0; i <= rows.length + 1; i++) line(ctx, x, y + i * rh, x + w, y + i * rh, '#b8b0d2', 1.5);
    line(ctx, c1, y, c1, y + h, '#b8b0d2', 1.5); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.strokeRect(x, y, w, h);
    word(ctx, head[0], x + 12, y + rh * 0.68, DARK, 15, c1 - x - 20); word(ctx, head[1], c1 + 12, y + rh * 0.68, DARK, 15, x + w - c1 - 20);
    rows.forEach((r, i) => { txt(ctx, r[0], x + 14, y + rh * (i + 1.68), INK, 17); txt(ctx, String(r[1]), c1 + 18, y + rh * (i + 1.68), INK, 17); }); };

  /* ---- the noise dial: a knob whose grip ring turns slowly and steadily; scale marks are given data only ---- */
  const dial = (ctx, cx, cy, R, marks, label) => { const t = now();
    ctx.fillStyle = 'rgba(60,50,90,.10)'; ctx.beginPath(); ctx.arc(cx + 3, cy + 4, R, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fbfaff'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    // scale along the upper arc, from 210° to 330°
    marks.forEach((m, i) => { const a = Math.PI * (7 / 6 + (4 / 6) * i / (marks.length - 1)), c = Math.cos(a), s = Math.sin(a);
      line(ctx, cx + c * R * 0.8, cy + s * R * 0.8, cx + c * R * 0.93, cy + s * R * 0.93, DARK, 2.5);
      txt(ctx, m, cx + c * R * 0.64, cy + s * R * 0.64 + 6, SOFT, Math.round(R * 0.13), 'center'); });
    // knob with a slowly turning grip ring
    const kr = R * 0.36; ctx.fillStyle = '#e6e1f3'; ctx.beginPath(); ctx.arc(cx, cy + R * 0.22, kr, 0, TAU); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    for (let i = 0; i < 12; i++) { const a = t * 0.6 + i * TAU / 12; line(ctx, cx + Math.cos(a) * kr * 0.62, cy + R * 0.22 + Math.sin(a) * kr * 0.62, cx + Math.cos(a) * kr * 0.92, cy + R * 0.22 + Math.sin(a) * kr * 0.92, '#8f88a8', 2.5); }
    dot(ctx, cx, cy + R * 0.22, DARK, kr * 0.28);
    if (label) word(ctx, label, cx, cy + R + 26, SOFT, 15, R * 2.4, 'center'); };

  /* ---- a 0–max strip filled to the slider value (the student's own value; no marks at any particular number) ---- */
  const strip = (ctx, x, y, w, v, max, col, label, unit, step) => { ctx.fillStyle = '#fff'; U.rr(ctx, x, y, w, 34, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    const f = clamp(v / max, 0, 1); if (f > 0) { ctx.save(); U.rr(ctx, x, y, w, 34, 8); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(x, y, w * f, 34);
      const sx = x + mod(now() * 40, w * f + 60) - 30; const gr = ctx.createLinearGradient(sx - 30, 0, sx + 30, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.28)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = gr; ctx.fillRect(x, y, w * f, 34); ctx.restore(); }
    for (let q = 0; q <= max + 1e-9; q += step) { const px = x + w * q / max; line(ctx, px, y + 34, px, y + 42, DARK, 2); txt(ctx, Math.round(q) + unit, px, y + 60, SOFT, 13, 'center'); }
    if (label) word(ctx, label, x, y - 12, SOFT, 15, w); };

  /* ---- four-option boxes that shrink (20 → 17 px) and then wrap onto two lines, so every language fits ---- */
  const optText = (ctx, s, x, y, w, col) => { ctx.save(); let n = 20;
    for (; n >= 17; n--) { ctx.font = FONT(n); if (ctx.measureText(s).width <= w) break; }
    if (n >= 17) { ctx.restore(); txt(ctx, s, x, y + 45, col, n); return; }
    const ws = s.split(' '); let best = null;
    for (n = 17; n >= 11 && !best; n--) { ctx.font = FONT(n); let pick = null;
      for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (!pick || m < pick[2]) pick = [a, b, m]; }
      if (pick && pick[2] <= w) best = [pick[0], pick[1], n]; else if (!pick && ctx.measureText(s).width <= w) best = [s, '', n]; }
    if (!best) { ctx.font = FONT(11); best = [s, '', 11]; }
    ctx.restore(); if (best[1]) { txt(ctx, best[0], x, y + 32, col, best[2]); txt(ctx, best[1], x, y + 32 + best[2] + 6, col, best[2]); } else txt(ctx, best[0], x, y + 45, col, best[2]); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, col = on ? '#fff' : INK; ctx.fillStyle = on ? '#3a6fd8' : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 45, col, 20); optText(ctx, T(o), 572, y, 340, col); }); };
    return r; };

  /* ---- round pictures (choice rounds keep to x < 500; the value badge sits at x 700–920, y 90–186) ---- */
  // R1: the Mill Lane table (15 residents) and the 15 residents as tokens; a reading band moves down every row alike
  const AGES = [['0–19', 4], ['20–39', 5], ['40–59', 3], ['60–79', 2], ['80+', 1]];
  const r1 = ctx => { word(ctx, T('Mill Lane: people by age'), 52, 140, DARK, 16, 300); table(ctx, 52, 156, AGES);
    for (let i = 0; i < 15; i++) { const row = i < 8 ? 0 : 1, c = row ? i - 8 : i; person(ctx, 70 + c * 40 + row * 20, 412 + row * 50 + bob(i), 40, TONES[i % 8]); } };
  // R2: a puzzle grid of the house's three residents: two known ages and the slider's age as bars; clue card on the right
  const r2 = (ctx, v) => { const base = 466, sc = 2.8, xs = [90, 230, 370], ages = [20, 30, v], t = now();
    card(ctx, 50, 128, 450, 360);
    for (let g = 0; g <= 100; g += 25) { const y = base - g * sc; line(ctx, 72, y, 480, y, g ? '#e4e0f0' : DARK, g ? 1.5 : 2.5); txt(ctx, String(g), 66, y + 5, SOFT, 12, 'right'); }
    xs.forEach((x, i) => { const h = clamp(ages[i], 0, 100) * sc;
      ctx.fillStyle = i < 2 ? '#a9bfe6' : BLU; U.rr(ctx, x - 30, base - h, 60, Math.max(h, 0.01), 6); ctx.fill();
      if (h > 4) { ctx.save(); U.rr(ctx, x - 30, base - h, 60, h, 6); ctx.clip(); const sy = base - mod(t * 30 + i * 40, h + 40) + 20; const gr = ctx.createLinearGradient(0, sy - 18, 0, sy + 18); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.3)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gr; ctx.fillRect(x - 30, base - h, 60, h); ctx.restore(); }
      person(ctx, x, base - h - 26 + bob(i, 1.4), 38, TONES[(i * 3 + 1) % 8]);
      if (i < 2) txt(ctx, String(ages[i]), x, base - h - 52, DARK, 16, 'center'); else txt(ctx, '?', x, base - h - 52, DARK, 18, 'center'); });
    // clue card: the three published statistics
    card(ctx, 560, 230, 330, 170); word(ctx, T('published for this house'), 580, 262, DARK, 16, 290);
    [[T('youngest age'), 20], [T('median age'), 30], [T('mean age'), 40]].forEach(([s, n], i) => { word(ctx, s, 590, 300 + i * 36, SOFT, 16, 200); txt(ctx, String(n), 860, 300 + i * 36, INK, 18, 'right'); }); };
  // R3: 200 tokens in a 20 × 10 grid; the first v are drawn dark (re-identified), a scanning line sweeps the grid steadily
  const r3 = (ctx, v) => { const x0 = 64, y0 = 214, s = 28, t = now(); card(ctx, x0 - 18, y0 - 18, 20 * s + 36, 10 * s + 36);
    for (let i = 0; i < 200; i++) { const c = i % 20, r = Math.floor(i / 20); person(ctx, x0 + c * s + s / 2, y0 + r * s + s / 2 + bob(i, 1), s, i < Math.round(v) ? '#5a4f86' : '#d9d4ea'); }
    const sx = x0 + mod(t * 70, 20 * s); ctx.fillStyle = 'rgba(74,127,208,.14)'; ctx.fillRect(sx - 10, y0 - 6, 20, 10 * s + 12);
    person(ctx, 680, 300, 34, '#5a4f86'); word(ctx, T('record re-identified'), 706, 306, SOFT, 15, 220);
    person(ctx, 680, 350, 34, '#d9d4ea'); word(ctx, T('still private'), 706, 356, SOFT, 15, 220); };
  // R4: the noise dial (scale −2 … +2) and a 0–40 number line with the slider's published count
  const r4 = (ctx, v) => { dial(ctx, 230, 316, 132, ['−2', '−1', '0', '+1', '+2'], T('noise dial'));
    const x0 = 470, x1 = 910, y = 400, px = x0 + (x1 - x0) * clamp(v, 0, 40) / 40;
    line(ctx, x0, y, x1, y, DARK, 3); for (let q = 0; q <= 40; q++) line(ctx, x0 + (x1 - x0) * q / 40, y - (q % 10 ? 5 : 10), x0 + (x1 - x0) * q / 40, y + (q % 10 ? 5 : 10), DARK, q % 10 ? 1.5 : 2.5);
    for (let q = 0; q <= 40; q += 10) txt(ctx, String(q), x0 + (x1 - x0) * q / 40, y + 32, SOFT, 14, 'center');
    ctx.fillStyle = BLU; ctx.beginPath(); ctx.moveTo(px, y - 12); ctx.lineTo(px - 10, y - 30); ctx.lineTo(px + 10, y - 30); ctx.closePath(); ctx.fill();
    card(ctx, px - 40, y - 96, 80, 60); person(ctx, px, y - 66 + bob(3, 1.4), 40, TONES[2]);
    word(ctx, T('published count'), x0, y + 66, SOFT, 15, x1 - x0); };
  // R5: the hamlet of 20 as tokens; a 0–50 % strip filled to the slider value
  const r5 = (ctx, v) => { card(ctx, 52, 196, 330, 270); for (let i = 0; i < 20; i++) { const c = i % 5, r = Math.floor(i / 5); person(ctx, 100 + c * 58, 240 + r * 60 + bob(i), 44, TONES[(i * 5) % 8]); }
    strip(ctx, 450, 320, 450, v, 50, TEAL, T('error of the count'), ' %', 10); };
  // R6: the privacy-loss budget as one bar of 0–20, split at the slider value into person tables and housing tables
  const r6 = (ctx, v) => { const x = 80, y = 300, w = 800, hgt = 56, f = clamp(v / 20, 0, 1), t = now();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y, w, hgt, 10); ctx.fill(); ctx.save(); U.rr(ctx, x, y, w, hgt, 10); ctx.clip();
    ctx.fillStyle = BLU; ctx.fillRect(x, y, w * f, hgt); ctx.fillStyle = ORA; ctx.fillRect(x + w * f, y, w * (1 - f), hgt);
    const sx = x + mod(t * 60, w + 80) - 40, gr = ctx.createLinearGradient(sx - 40, 0, sx + 40, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.25)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gr; ctx.fillRect(x, y, w, hgt); ctx.restore();
    ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; U.rr(ctx, x, y, w, hgt, 10); ctx.stroke(); line(ctx, x + w * f, y - 8, x + w * f, y + hgt + 8, DARK, 3);
    for (let q = 0; q <= 20; q += 5) { line(ctx, x + w * q / 20, y + hgt, x + w * q / 20, y + hgt + 10, DARK, 2); txt(ctx, String(q), x + w * q / 20, y + hgt + 30, SOFT, 14, 'center'); }
    // little table icons above each part
    const icon = (cx, col) => { ctx.fillStyle = '#fff'; U.rr(ctx, cx - 22, y - 70, 44, 40, 5); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.stroke(); for (let k = 1; k < 3; k++) line(ctx, cx - 22, y - 70 + k * 13.3, cx + 22, y - 70 + k * 13.3, col, 1.5); line(ctx, cx, y - 70, cx, y - 30, col, 1.5); };
    icon(x + 30, BLU); word(ctx, T('person tables'), x + 62, y - 42, BLU, 16, 300);
    icon(x + w - 30, ORA); word(ctx, T('housing tables'), x + w - 62, y - 42, ORA, 16, 300, 'right');
    word(ctx, T('privacy-loss budget ε'), x + w / 2, y + hgt + 70, SOFT, 16, 500, 'center'); };
  // R7: a village of 20 and a crowded city block, each under the same small noise dial
  const CITY = Array.from({ length:180 }, (_, i) => [i % 15, Math.floor(i / 15)]);
  const r7 = ctx => { card(ctx, 30, 120, 220, 370); card(ctx, 270, 120, 230, 370);
    dial(ctx, 140, 196, 58, ['−2', '0', '+2'], null); dial(ctx, 385, 196, 58, ['−2', '0', '+2'], null);
    for (let i = 0; i < 20; i++) { const c = i % 4, r = Math.floor(i / 4); person(ctx, 74 + c * 44, 292 + r * 34 + bob(i, 1.2), 30, TONES[(i * 3) % 8]); }
    CITY.forEach(([c, r], i) => person(ctx, 290 + c * 13.3, 286 + r * 13.6 + bob(i + 20, 0.8), 12, TONES[(i * 5) % 8]));
    word(ctx, T('village'), 140, 478, DARK, 16, 190, 'center'); word(ctx, T('city'), 385, 478, DARK, 16, 200, 'center'); };
  // R8: the privacy-loss budget dial (scale 0 … 20) beside a small census table of tokens
  const r8 = ctx => { dial(ctx, 250, 300, 135, ['0', '5', '10', '15', '20'], T('privacy-loss budget ε'));
    card(ctx, 372, 120, 124, 56); for (let i = 0; i < 5; i++) person(ctx, 390 + i * 22, 152 + bob(i, 1.2), 22, TONES[i]); };

  /* ================= H155 · Census Privacy ================= */
  G('w-gov')('H155', 'cscensus', '🔢', 'Census Privacy', 'Differential Privacy: Noise, Budgets and the Accuracy–Privacy Trade-off',
    'A national census counts every person, and the statistics office publishes tables, such as how many people of each age live on each block, while promising by law that no answer can be traced back to anyone. Removing names is not enough: every published table is a set of clues, and many tables made from the same answers can be combined like a puzzle to rebuild each person\'s record, which is called a <b>reconstruction attack</b>. Matching rebuilt records to other lists, such as commercial databases with names and addresses, is called <b>re-identification</b>. <b>Differential privacy</b> protects people by adding carefully measured random <b>noise</b> to every published count, so that the tables come out almost the same whether or not any one person took part. How much noise is added is set by the <b>privacy-loss budget</b> ε (epsilon): ε = 0 means perfect privacy but useless data, and a larger ε means more accuracy and less privacy. The budget is shared out between tables, so giving more of it to one set of tables leaves less for the others. Noise of a fixed size matters most where counts are small: an error of 2 people hardly changes a city but is a large share of a hamlet, and in a tiny count each person stands out. The US Census Bureau ran a reconstruction attack on its own published 2010 census tables and found that it could re-identify data for about 17 % of the US population. For the 2020 census it switched to differential privacy, with a production privacy-loss budget of ε = 19.61: 17.14 for the person tables and 2.47 for the housing tables. Some data users, including small towns and researchers, worried that the noise made small-area counts less useful, while privacy experts argued that older protection methods no longer held up against modern computing, so choosing ε is a public trade-off between accuracy and privacy.',
    'mean = sum of values ÷ number of values      median = the middle value in order      published count = true count + noise (noise between −b and +b)      error % = noise ÷ true count × 100 %      ε for one set of tables = total ε × its share',
    'The median of 3 values is the middle one, and the sum is the mean × 3. A published count can be at most the true count plus the largest noise. Error % = noise ÷ true count × 100 %, and a table\'s part of the budget = total budget × its share.',
    'Make up the ages of 5 people and publish only the youngest age, the median and the mean. Can a classmate rebuild all 5 ages? Then roll a die for each statistic and add noise (1 → −2, 2 → −1, 3 → 0, 4 → +1, 5 → +2, 6 → roll again) and try again: how much harder is it, and how much less accurate are the statistics?',
    [ chp('Case file: one cell', '<b>Case file:</b> you are the <b>census data officer</b> for the fictional village of Elmvale. A draft table counts the <b>15</b> residents of Mill Lane by age group and shows exactly <b>1</b> person aged <b>80+</b>. Everyone on the lane knows who the oldest neighbour is. If the table is published as it is, can that person\'s census answers be traced back to them?', ['No: the table shows no names', 'Yes: only one person fits that cell', 'No: one person is too few to matter', 'Only if the table is printed twice'], 2,
        'Yes. A count of 1 points to a single person: anyone who knows the lane can match the 80+ cell to the oldest neighbour and learn every other answer published about that cell. Names were never printed, which is exactly why removing names alone does not protect people in small counts.', r1),
      pic('Puzzle: the missing age', 'A published table for one Elmvale house says it holds <b>3</b> people: the youngest is <b>20</b>, the median age is <b>30</b> and the mean age is <b>40</b>. Rebuild the hidden record like a puzzle: how old is the oldest person?', 70, [0, 100, 1, 'Oldest resident (years)'],
        'The median of 3 ages is the middle one, so the ages are 20, 30 and x. A mean of 40 means the sum is 3 × 40 = 120, so x = 120 − 20 − 30 = 70. Three harmless-looking statistics rebuilt a whole record.', r2),
      pic('The 2010 test', 'In its own test on the published <b>2010</b> census tables, the Census Bureau rebuilt records and re-identified data for about <b>17 %</b> of the US population. At that rate, how many people in a group of <b>200</b> would be re-identified?', 34, [0, 200, 1, 'People re-identified'],
        '17 % of 200 = 0.17 × 200 = 34 people. Across the whole country the same rate meant tens of millions of people, which is why the Bureau changed its method for 2020.', r3),
      pic('Add noise', 'Differential privacy adds random <b>noise</b> to each count before it is published. Elmvale\'s true count of children is <b>18</b>, and the noise can be any whole number from <b>−2</b> to <b>+2</b>. What is the highest count that could be published?', 20, [0, 40, 1, 'Highest published count'],
        'highest = 18 + 2 = 20, and the lowest is 18 − 2 = 16. Because any of these could be published, nobody can tell from the table whether one particular child was counted.', r4),
      pic('Small place, big error', 'Noise of up to <b>±2</b> people is added to every count. The nearby hamlet of Brookend has only <b>20</b> people. If its published count is off by the full <b>2</b>, what is the error as a percentage of its true population?', 10, [0, 50, 1, 'Brookend error (%)'],
        'error = 2 ÷ 20 × 100 % = 10 %. In a city of 20 000 the same 2 people would be only 2 ÷ 20 000 × 100 % = 0.01 %.', r5),
      pic('Share the budget', 'The privacy-loss budget ε is shared between tables. Suppose a total budget of <b>20</b>, with <b>85 %</b> going to the person tables and the rest to the housing tables. How much ε do the person tables get?', 17, [0, 20, 1, 'ε for person tables'],
        'person tables: 0.85 × 20 = 17, so the housing tables get 20 − 17 = 3. For the 2020 census the real split was 17.14 for persons and 2.47 for housing, 19.61 in all.', r6),
      chp('Hardest to protect', 'The same noise of <b>±2</b> is added to counts in a village of <b>20</b> and in a city of <b>20 000</b>. Privacy experts say small places are the hardest to protect. What is the main reason?', ['Small places are counted less carefully', 'Noise is never added to small places', 'In a tiny count each person stands out', 'Small places have fewer age groups'], 3,
        'In a tiny count each person stands out, so a small place needs noise that is large compared with its counts. That same noise makes its numbers the least accurate: 2 of 20 is a 10 % error, while 2 of 20 000 is tiny. Small towns and planners asked for more accuracy, privacy experts asked for more protection, and the Bureau had to weigh both.', r7),
      chp('The lesson: the ε dial', 'For the <b>2020</b> census the Bureau set its privacy-loss budget to ε = <b>19.61</b>. In general, what happens when ε is turned up (made larger)?', ['More accuracy, less privacy', 'More privacy, less accuracy', 'More privacy and more accuracy', 'No change to privacy or accuracy'], 1,
        'A larger ε allows less noise, so the counts are more accurate but each person is less protected; ε = 0 would mean perfect privacy but useless data. Choosing ε is a public decision about this trade-off, so data users and privacy experts can both check it.', r8) ]);
})();
