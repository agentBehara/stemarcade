/* ================= Real World · Sports · Baseball: On-Base Odds (syllabus topic H176) =================
   A spray chart of a fictional hitter (the field seen from above, each ball in play a dot), tally bars that grow to
   the given counts, a probability chain for four at-bats, and a season counter.
   Eight rounds: batting average as a ratio, on-base rate with walks, slugging as a weighted average, P(at least one
   hit) = 1 − P(none), why a hitter is never "due", expected hits in a season, a team's combined average, and why
   on-base and power are combined. Strategy and chance only, no betting language.
   Motion shows only given data: dots and bars fill to the given counts, the probability chain lights up the given
   "no hit" branches, the season counter runs over the given at-bats with all balls in play drawn alike. The student's
   value always goes on its own gauge or bar with its own scale, never lined up against an answer. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Real World · Sports · Baseball';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const word = (ctx, key, x, y, col = SOFT, size = 15, align = 'left', maxW = 200) => { const s = T(key); ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { size: w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, color:col, align }); };
  const given = (ctx, list, x = 40, y = 150, size = 19) => { list.forEach(g => { ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size, color:VIO }); x += w + 12; }); };
  const panel = (ctx, x, y, w, h) => { ctx.fillStyle = '#fff'; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke(); };
  // the fill level of a 6 s loop: grow over 4 s, hold, then restart; a still frame (time 0) is in the hold, so complete
  const fill = (ph = 0) => { const u = fr(now() / 6 + 0.75 + ph) * 6; return u < 4 ? ease(u / 4) : 1; };

  /* ---- the spray chart: home plate at HP, foul lines at ±45°, the fence at radius FR ---- */
  const HP = { x:225, y:494 }, FR = 236;
  const rnd = i => fr(Math.sin(i * 12.9898 + 4.1) * 43758.5453);
  // seeded spots (angle, distance in px) for each kind of ball in play
  const spot = (kind, i) => { const a = -Math.PI / 2 + (rnd(i * 3 + kind * 101) - 0.5) * 1.45, b = rnd(i * 7 + kind * 57);
    const r = kind === 0 ? 70 + 120 * b : kind === 1 ? 175 + 50 * b : kind === 2 ? 205 + 25 * b : kind === 3 ? FR + 14 + 20 * b : 40 + 180 * b; return [HP.x + r * Math.cos(a), HP.y + r * Math.sin(a)]; };
  const KCOL = ['#3a6fd8', '#1f9e6e', '#e2772c', '#c0392b', 'rgba(90,90,110,.45)'];   // single, double, triple, home run, out
  const sprayField = ctx => { ctx.save(); U.rr(ctx, 24, 196, 404, 312, 16); ctx.clip(); ctx.fillStyle = '#4f9a4a'; ctx.fillRect(24, 196, 404, 312);
    ctx.fillStyle = '#6fb35e'; ctx.beginPath(); ctx.moveTo(HP.x, HP.y); ctx.arc(HP.x, HP.y, FR, -Math.PI * 3 / 4, -Math.PI / 4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c79a62'; ctx.beginPath(); ctx.moveTo(HP.x, HP.y); ctx.lineTo(HP.x + 92, HP.y - 92); ctx.lineTo(HP.x, HP.y - 184); ctx.lineTo(HP.x - 92, HP.y - 92); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#6fb35e'; ctx.beginPath(); ctx.moveTo(HP.x, HP.y - 14); ctx.lineTo(HP.x + 76, HP.y - 92); ctx.lineTo(HP.x, HP.y - 168); ctx.lineTo(HP.x - 76, HP.y - 92); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(HP.x, HP.y); ctx.lineTo(HP.x + 250, HP.y - 250); ctx.moveTo(HP.x, HP.y); ctx.lineTo(HP.x - 250, HP.y - 250); ctx.stroke();
    ctx.strokeStyle = '#e2b13c'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(HP.x, HP.y, FR, -Math.PI * 3 / 4, -Math.PI / 4); ctx.stroke();
    [[92, -92], [0, -184], [-92, -92]].forEach(([a, b]) => { ctx.save(); ctx.translate(HP.x + a, HP.y + b); ctx.rotate(Math.PI / 4); ctx.fillStyle = '#fff'; ctx.fillRect(-5, -5, 10, 10); ctx.restore(); });
    ctx.restore(); ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 2; U.rr(ctx, 24, 196, 404, 312, 16); ctx.stroke(); };
  // counts: [singles, doubles, triples, home runs, outs]; each kind appears in turn as the loop fills
  const spray = (ctx, counts, ph = 0) => { sprayField(ctx); const tot = counts.reduce((a, b) => a + b, 0), shown = Math.round(tot * fill(ph)); let n = 0;
    ctx.save(); U.rr(ctx, 24, 196, 404, 312, 16); ctx.clip();
    for (let i = 0; i < 200 && n < shown; i++) for (let k = 0; k < 5 && n < shown; k++) if (i < counts[k]) { const [x, y] = spot(k, i); circ(ctx, x, y, k === 4 ? 2.6 : 3.6, KCOL[k], k === 4 ? null : '#fff', 1); n++; }
    const q = fr(now() / 1.8), j = Math.floor(fr(now() / 9) * 12), [px, py] = spot(0, j); ctx.strokeStyle = 'rgba(255,255,255,' + (0.8 * (1 - q)).toFixed(2) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px, py, 4 + 12 * q, 0, TAU); ctx.stroke();
    ctx.restore(); };

  /* ---- tally bars: rows of [label key, count, colour], drawn to a shared max; they grow with the loop ---- */
  const tallies = (ctx, rows, max, x = 444, y = 206, w = 262, h = 302, ph = 0) => { panel(ctx, x, y, w, h); const f = fill(ph), gap = Math.min(66, (h - 20) / rows.length);
    rows.forEach(([key, n, col, tag], i) => { const yy = y + 30 + i * gap; word(ctx, key, x + 14, yy, INK, 15, 'left', w - 80); if (tag) U.text(ctx, tag, x + w - 14, yy, { size:14, color:SOFT, align:'right' });
      ctx.fillStyle = '#efeaff'; U.rr(ctx, x + 14, yy + 8, w - 28, 18, 8); ctx.fill(); const L = (w - 28) * cl(n / max, 0, 1) * f; if (L > 2) { ctx.fillStyle = col; U.rr(ctx, x + 14, yy + 8, L, 18, 8); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(x + 14 + (L - 4) * fr(now() / 2.4 + i * 0.3), yy + 8, 4, 18); }
      if (n != null && f >= 1) U.text(ctx, String(n), x + 20 + L, yy + 23, { size:13, color:INK }); }); };

  /* ---- a vertical gauge on the right (under the value badge), with its own scale ---- */
  const gauge = (ctx, v, max, ticks, key, col = VIO) => { const x = 790, y0 = 476, h = 210; panel(ctx, 720, 206, 210, 302);
    word(ctx, key, 825, 232, INK, 14, 'center', 196); ctx.fillStyle = '#efeaff'; U.rr(ctx, x - 16, y0 - h, 32, h, 10); ctx.fill();
    const f = cl(v / max, 0, 1); if (f > 0.005) { ctx.fillStyle = col; U.rr(ctx, x - 16, y0 - h * f, 32, h * f, 10); ctx.fill(); const k = fr(now() / 2.2); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - 16, y0 - h * f * k, 32, 4); }
    ticks.forEach(t => { const y = y0 - h * t / max; line(ctx, x + 18, y, x + 26, y, SOFT, 1.5); U.text(ctx, fmt(t), x + 32, y + 5, { size:13, color:SOFT }); }); };

  /* ---- four-option rounds: the picture on the left (x < 505), the options on the right ---- */
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: 45 hits among 150 at-bats on the spray chart; tallies; the student's average on a gauge
  const r1 = (ctx, v) => { spray(ctx, [32, 7, 1, 5, 105]); tallies(ctx, [['hits', 45, RED], ['at-bats', 150, INK]], 200); gauge(ctx, v, 1, [0, 0.25, 0.5, 0.75, 1], 'batting average'); given(ctx, ['AVG = H ÷ AB']); };
  // R2: walks added (shown as markers stacking at first base)
  const r2 = (ctx, v) => { spray(ctx, [36, 8, 1, 5, 125]); const nW = Math.round(25 * fill(0.1)); for (let i = 0; i < nW; i++) circ(ctx, HP.x + 104 + (i % 5) * 8, HP.y - 70 - Math.floor(i / 5) * 8, 3.2, '#8b6bc4', '#fff', 1);
    tallies(ctx, [['hits', 50, RED], ['walks', 25, '#8b6bc4'], ['at-bats', 175, INK]], 200); gauge(ctx, v, 1, [0, 0.25, 0.5, 0.75, 1], 'on-base rate (OBP)'); given(ctx, ['OBP = (H + BB) ÷ (AB + BB)'], 40, 150, 18); };
  // R3: the four kinds of hit in their colours, with their base values
  const r3 = (ctx, v) => { spray(ctx, [30, 10, 2, 8, 110]); tallies(ctx, [['singles', 30, KCOL[0], '× 1'], ['doubles', 10, KCOL[1], '× 2'], ['triples', 2, KCOL[2], '× 3'], ['home runs', 8, KCOL[3], '× 4']], 40);
    gauge(ctx, v, 2, [0, 0.5, 1, 1.5, 2], 'slugging'); given(ctx, ['AB = 160', 'SLG = TB ÷ AB']); };
  // R4: a chain of four at-bats; the "no hit" branch (0.7 each) lights up step by step
  const r4 = (ctx, v) => { panel(ctx, 24, 196, 682, 312); const st = Math.floor(fr(now() / 6 + 0.9) * 6);   // 0..5: how many links are lit (a still frame shows all four)
    let x = 70, y = 300; circ(ctx, x, y, 12, INK);
    for (let k = 0; k < 4; k++) { const nx = x + 140, lit = k < st;
      line(ctx, x, y, nx, y - 64, 'rgba(192,57,43,.45)', 3); circ(ctx, nx, y - 64, 9, '#fff', RED, 3); U.text(ctx, '0.3', x + 62, y - 46, { size:14, color:RED, align:'center' });
      line(ctx, x, y, nx, y, lit ? BLU : 'rgba(58,111,216,.3)', lit ? 5 : 3); circ(ctx, nx, y, 11, lit ? BLU : '#fff', BLU, 3); U.text(ctx, '0.7', x + 70, y + 22, { size:15, color:BLU, align:'center' });
      word(ctx, 'hit', nx, y - 82, RED, 13, 'center', 90); word(ctx, 'no hit', nx, y + 40, BLU, 13, 'center', 110); U.text(ctx, '#' + (k + 1), nx, y + 76, { size:14, color:SOFT, align:'center' }); x = nx; }
    { const px = 70 + 560 * fr(now() / 5); circ(ctx, px, 300, 6, 'rgba(255,255,255,.85)', BLU, 2); }
    word(ctx, 'no hit in 4', 640, 440, BLU, 15, 'center', 130); U.text(ctx, '0.7 × 0.7 × 0.7 × 0.7', 365, 480, { size:18, color:INK, align:'center' });
    gauge(ctx, v, 100, [0, 25, 50, 75, 100], 'chance of a hit (%)'); given(ctx, ['p = 0.3', 'P(≥ 1) = 1 − P(none)']); };
  // R5: four outs in a row and the next at-bat; the batter waits (nothing hints at the next result)
  const r5 = ctx => { panel(ctx, 24, 196, 470, 312); for (let k = 0; k < 5; k++) { const x = 52 + k * 86, y = 236 + 6 * Math.sin(now() * 1.4 + k * 0.9) * (k === 4 ? 1 : 0);
      ctx.fillStyle = k < 4 ? '#f1eff7' : '#fff'; U.rr(ctx, x, y, 72, 72, 12); ctx.fill(); ctx.strokeStyle = k < 4 ? '#b9b4c9' : VIO; ctx.lineWidth = 2.5; ctx.stroke();
      if (k < 4) word(ctx, 'out', x + 36, y + 44, SOFT, 18, 'center', 64); else U.text(ctx, '?', x + 36, y + 50, { size:34, color:VIO, align:'center' }); U.text(ctx, '#' + (k + 1), x + 36, y + 94, { size:14, color:SOFT, align:'center' }); }
    const bx = 260, by = 480, s = Math.sin(now() * 1.6); ctx.strokeStyle = '#3d4152'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx - 14, by); ctx.lineTo(bx, by - 40); ctx.lineTo(bx + 14, by); ctx.stroke();
    ctx.strokeStyle = '#b5503a'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(bx, by - 40); ctx.lineTo(bx + s, by - 84); ctx.stroke(); circ(ctx, bx + s, by - 98, 11, '#a8714a'); ctx.fillStyle = '#2b2f3c'; ctx.beginPath(); ctx.arc(bx + s, by - 99, 12, Math.PI, TAU); ctx.fill();
    const a = -2.1 + 0.08 * s; ctx.strokeStyle = '#b07a3c'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(bx + 6, by - 74); ctx.lineTo(bx + 6 + 56 * Math.cos(a), by - 74 + 56 * Math.sin(a)); ctx.stroke(); ctx.lineCap = 'butt';
    U.text(ctx, '.300', 400, 440, { size:26, color:INK, align:'center' }); };
  // R6: a season of 600 at-bats: a counter runs and every ball in play lands as the same neutral dot; the student's hits bar
  const SEASON = 600;
  const r6 = (ctx, v) => { sprayField(ctx); const f = fill(), n = Math.round(SEASON * f); ctx.save(); U.rr(ctx, 24, 196, 404, 312, 16); ctx.clip();
    for (let i = 0; i < Math.min(n, 240); i++) { const [x, y] = spot(4, i + 300); circ(ctx, x, y, 2.4, 'rgba(255,255,255,.7)'); } ctx.restore();
    panel(ctx, 444, 206, 262, 302); word(ctx, 'at-bats', 575, 240, INK, 15, 'center', 230); U.text(ctx, String(n), 575, 290, { size:40, color:INK, align:'center', font:'"Courier New", monospace' });
    const W = 234, x0 = 458; word(ctx, 'at-bats', x0, 352, SOFT, 13, 'left', 200); ctx.fillStyle = INK; U.rr(ctx, x0, 360, W * f, 18, 8); ctx.fill();
    word(ctx, 'hits', x0, 412, SOFT, 13, 'left', 200); ctx.fillStyle = '#efeaff'; U.rr(ctx, x0, 420, W, 18, 8); ctx.fill(); const L = W * cl(v, 0, SEASON) / SEASON; if (L > 2) { ctx.fillStyle = VIO; U.rr(ctx, x0, 420, L, 18, 8); ctx.fill(); }
    given(ctx, ['AB = 600', 'AVG = .300']); };
  // R7: three hitters' at-bats as bars, each with its given average; the student's team average on a gauge
  const r7 = (ctx, v) => { panel(ctx, 24, 196, 682, 312); const f = fill(); [['A', 500, '.300', 0.3], ['B', 400, '.250', 0.25], ['C', 100, '.200', 0.2]].forEach(([n, ab, avg, p], i) => {
      const y = 250 + i * 86, W = 440 * ab / 500; U.text(ctx, n, 50, y + 20, { size:24, color:INK }); ctx.fillStyle = '#e7e3f3'; U.rr(ctx, 90, y, W, 30, 10); ctx.fill();
      ctx.fillStyle = 'rgba(192,57,43,.75)'; U.rr(ctx, 90, y, W * p * f, 30, 10); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(90 + (W - 4) * fr(now() / 3 + i * 0.2), y, 4, 30); U.text(ctx, ab + ' AB', 90 + W + 12, y + 21, { size:16, color:INK }); U.text(ctx, avg, 650, y + 21, { size:18, color:RED, align:'right' }); });
    word(ctx, 'hits', 100, 480, RED, 14, 'left', 120); gauge(ctx, v, 0.5, [0, 0.1, 0.2, 0.3, 0.4, 0.5], 'team average'); given(ctx, ['AVG = H ÷ AB']); };
  // R8: runners circling the bases on the spray field (neutral)
  const r8 = ctx => { sprayField(ctx); const B = [[0, 0], [92, -92], [0, -184], [-92, -92], [0, 0]]; [0, 0.33, 0.66].forEach(o => { const u = fr(now() / 8 + o) * 4, k = Math.floor(u), q = u - k, [a, b] = B[k], [c, d] = B[k + 1];
      circ(ctx, HP.x + a + (c - a) * q, HP.y + b + (d - b) * q, 7, '#e2772c', '#fff', 2); }); };

  /* ================= H176 · On-Base Odds ================= */
  G('w-sport')('H176', 'spbbobp', '📊', 'On-Base Odds', 'Rates, Weighted Averages and Independent Chances',
    'Baseball statistics are <b>rates</b>: a count divided by the number of chances. The batting average is hits ÷ at-bats. The <b>on-base rate</b> also counts walks: (hits + walks) ÷ (at-bats + walks). <b>Slugging</b> is a weighted average that gives each hit its number of bases. To find the chance of <b>at least one</b> success in several tries, work out the chance of none and subtract it from 1. Each at-bat is close to <b>independent</b> of the ones before, so a run of outs does not change the chance of the next one. Teams combine getting on base with power because runs need both.',
    'AVG = H ÷ AB      OBP = (H + BB) ÷ (AB + BB)      SLG = (1B + 2 × 2B + 3 × 3B + 4 × HR) ÷ AB      P(at least one) = 1 − P(none)      expected = n × p',
    'A rate is a count ÷ the chances. For "at least one" use 1 − P(none), and multiply the chances of independent events.',
    'Flip a coin 10 times and record each result. After three heads in a row, is the next flip any more likely to be tails? Repeat the experiment with friends and compare.',
    [ pic('Batting average', 'A hitter has <b>45 hits</b> in <b>150 at-bats</b>. What is the batting average (hits ÷ at-bats)?', 0.3, [0, 0.6, 0.005, 'batting average'],
        '45 ÷ 150 = 0.300: 3 hits in every 10 at-bats.', r1),
      pic('Getting on base', 'Another hitter has <b>50 hits</b> and <b>25 walks</b> in <b>175 at-bats</b>. Find the on-base rate = (hits + walks) ÷ (at-bats + walks).', 0.375, [0, 0.6, 0.005, 'on-base rate (OBP)'],
        '(50 + 25) ÷ (175 + 25) = 75 ÷ 200 = 0.375.', r2),
      pic('Slugging', 'In <b>160 at-bats</b> a hitter has <b>30</b> singles, <b>10</b> doubles, <b>2</b> triples and <b>8</b> home runs. Slugging = total bases ÷ at-bats. Find it.', 0.55, [0, 2, 0.01, 'slugging'],
        'Total bases = 30 × 1 + 10 × 2 + 2 × 3 + 8 × 4 = 30 + 20 + 6 + 32 = 88. 88 ÷ 160 = 0.55.', r3),
      pic('At least one hit', 'A <b>0.300</b> hitter (p = 0.3 per at-bat) comes up <b>4</b> times in a game. Treat the at-bats as independent. What is the chance of at least one hit, in %?', 76, [0, 100, 1, 'chance of a hit (%)'],
        'P(no hit) = 0.7⁴ = 0.2401. P(at least one) = 1 − 0.2401 ≈ 0.76, so about 76 %.', r4),
      chp('Is he "due"?', 'A <b>0.300</b> hitter has made <b>4</b> outs in a row. A fan says he is "due" for a hit. What is the best answer?', ['No: at-bats are independent, about 0.3 each', 'Yes: the chance goes up after every single out', 'Yes: he must get 3 hits in his next 10 at-bats', 'No: after a long slump the chance drops lower'], 1,
        'The ball and the pitcher do not remember the last at-bats, so the chance stays near 0.3. Long-run averages even out over hundreds of at-bats, not by making up for a short slump.', r5),
      pic('A full season', 'Over a season the hitter gets <b>600 at-bats</b> and keeps a <b>0.300</b> average. About how many hits is that?', 180, [0, 400, 5, 'hits in a season'],
        'Expected hits = n × p = 600 × 0.300 = 180.', r6),
      pic('Team average', 'Three hitters: <b>0.300</b> in <b>500</b> at-bats, <b>0.250</b> in <b>400</b>, and <b>0.200</b> in <b>100</b>. What is their combined batting average?', 0.27, [0, 0.5, 0.01, 'team average'],
        'Hits: 150 + 100 + 20 = 270. At-bats: 500 + 400 + 100 = 1000. 270 ÷ 1000 = 0.27, not the plain mean 0.25, because the hitters had different numbers of at-bats.', r7),
      chp('On base and power', 'Analysts often add the on-base rate and slugging together (OPS) to judge hitters. Why combine them?', ['Together they predict runs better', 'Walks almost never lead to runs being scored', 'Power only matters in parks at high altitude', 'Batting average already counts walks and power'], 1,
        'Runs need runners on base and hits that move them home. A stat with both parts follows runs scored more closely than either part alone.', r8) ]);
})();
