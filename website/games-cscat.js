/* ================= HIGH SCHOOL · Real world · Career Case File: the catastrophe underwriter (syllabus topic H152) =================
   The student is an underwriter pricing home cover in a fictional hill town; the real May 2023 case is told factually
   in the topic notes. Original drawings only, kept calm: a plain map of the town with contour lines for the hills,
   a 20-year record strip, a 10 × 10 chance grid, a probability tree, price columns, a then-and-now cost chart, an
   insurer and a reinsurer with coins passing between them, a risk grid and a town map with a road. No fire or
   burning-house imagery anywhere.
   Eight rounds (case-file format): the chance of a fire year, one home's yearly chance, the expected loss, the
   premium with a loading, the new expected loss after the risk and building costs grow, the loss kept after
   reinsurance, the balanced decision (choice) and why wildfire losses are "correlated" (choice).
   No picture marks an answer: bars, columns and grid squares follow the slider only, with no target line, and the
   motion (a year marker, drifting cloud shadows, flowing dots and coins, a scan line, cars on a road) runs from the
   round's given data. Money is in neutral "units". Placed in Real World → Money & Markets. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, BLU } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Real World · Career Case Files · Catastrophe Underwriter';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4f5568', LAB = '#4a4f63', PAPER = '#fffdf6', GOLD = '#ecc04a', GOLDD = '#b3861d',
    LAND = '#eef0e2', HILL = '#b7c29a', ROAD = '#d5d8e0', HOME = '#d9dde8', MARK = '#e39a5e', BAR = 'rgba(123,92,255,.75)';
  const fr = x => x - Math.floor(x), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = n => '800 ' + n + 'px "Nunito", "Noto Sans", sans-serif';
  const wid = (ctx, s, size) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const fitSize = (ctx, s, maxW, hi, lo) => { let size = hi; while (size > lo && wid(ctx, s, size) > maxW) size--; return size; };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const box = (ctx, x, y, w, h, fill, stroke, r = 10, lw = 2) => { U.rr(ctx, x, y, w, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // a translated label that shrinks to fit maxW, then wraps onto two lines (the first line sits at y, the second below)
  const lab = (ctx, key, x, y, maxW = 200, col = LAB, hi = 15, align = 'left') => { const s = T(key), size = fitSize(ctx, s, maxW, hi, 12);
    if (wid(ctx, s, size) <= maxW || !s.includes(' ')) { txt(ctx, s, x, y, col, wid(ctx, s, size) <= maxW ? size : fitSize(ctx, s, maxW, 12, 8), align); return 1; }
    const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m = Math.max(wid(ctx, w.slice(0, j).join(' '), 13), wid(ctx, w.slice(j).join(' '), 13)); if (m < bw) { bw = m; best = j; } }
    const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, maxW, 14, 9), fitSize(ctx, b, maxW, 14, 9));
    txt(ctx, a, x, y, col, sz, align); txt(ctx, b, x, y + sz + 3, col, sz, align); return 2; };
  const coin = (ctx, x, y, r = 7) => { circ(ctx, x, y, r, GOLD, GOLDD, 1.5); circ(ctx, x, y, r * 0.55, null, GOLDD, 1); };
  // the case card under the value badge: label (translated) and value per row
  const card = (ctx, rows) => { let y = 202; const hs = rows.map(([k]) => wid(ctx, T(k), 14) > 196 ? 2 : 1), h = 6 + rows.reduce((s, r, i) => s + 44 + hs[i] * 17, 0);
    box(ctx, 706, y, 216, h, PAPER, '#c9bfa6', 12, 2); y += 22;
    rows.forEach(([k, v], i) => { const n = lab(ctx, k, 718, y, 196, SOFT, 14); txt(ctx, v, 718, y + n * 17 + 16, VIO, 21);
      if (i < rows.length - 1) line(ctx, 716, y + n * 17 + 28, 912, y + n * 17 + 28, '#e4dcc6', 1.5); y += 44 + hs[i] * 17; }); };
  // a horizontal bar that follows the slider, with an outline for the full scale and a few plain ticks
  const hbar = (ctx, key, x, y, w, v, max, ticks, fill = BAR) => { lab(ctx, key, x, y - 10, w, LAB, 15);
    ctx.fillStyle = fill; ctx.fillRect(x, y, clamp(v, 0, max) / max * w, 28); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, 28);
    ticks.forEach(([k, s]) => { const tx = x + k / max * w; line(ctx, tx, y + 30, tx, y + 37, SOFT, 2); txt(ctx, s, tx, y + 54, SOFT, 13, 'center'); }); };

  /* ---- the town map: pale land, contour rings for the hills, a road and a 10 × 10 block of homes ---- */
  const HOMES = (() => { const a = []; let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let j = 0; j < 10; j++) for (let i = 0; i < 10; i++) a.push([i, j, (r() - 0.5) * 0.3, (r() - 0.5) * 0.3]); return a; })();
  const homeXY = (x, y, w, h, hm) => [x + 24 + (hm[0] + 0.5 + hm[2]) * (w - 48) / 10, y + 22 + (hm[1] + 0.5 + hm[3]) * (h - 40) / 10];
  const house = (ctx, x, y, s, fill = HOME) => { ctx.fillStyle = fill; ctx.fillRect(x - s, y - s * 0.4, 2 * s, s * 1.4);
    ctx.beginPath(); ctx.moveTo(x - s * 1.25, y - s * 0.3); ctx.lineTo(x, y - s * 1.35); ctx.lineTo(x + s * 1.25, y - s * 0.3); ctx.closePath(); ctx.fillStyle = '#9aa1b5'; ctx.fill(); };
  const town = (ctx, x, y, w, h, homes = true) => { const t = now();
    ctx.save(); box(ctx, x, y, w, h, LAND, null, 12); ctx.beginPath(); U.rr(ctx, x, y, w, h, 12); ctx.clip();
    // hills in the top-right corner: nested contour rings
    ctx.strokeStyle = HILL; ctx.lineWidth = 2; for (let k = 1; k <= 5; k++) { ctx.beginPath(); ctx.ellipse(x + w * 0.86, y + h * 0.08, 34 * k, 22 * k, -0.3, 0, TAU); ctx.stroke(); }
    // the road along the bottom of the valley
    ctx.strokeStyle = ROAD; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x - 10, y + h * 0.9); ctx.bezierCurveTo(x + w * 0.35, y + h * 0.78, x + w * 0.6, y + h * 1.02, x + w + 10, y + h * 0.84); ctx.stroke();
    if (homes) for (const hm of HOMES) { const [hx, hy] = homeXY(x, y, w, h, hm); house(ctx, hx, hy, Math.min(w, h * 1.3) / 64); }
    // two soft cloud shadows drift slowly across the map
    for (let k = 0; k < 2; k++) { const cx = x - 90 + fr(t / 16 + k * 0.5) * (w + 180), cy = y + h * (0.3 + 0.4 * k);
      ctx.fillStyle = 'rgba(70,80,110,.08)'; ctx.beginPath(); ctx.ellipse(cx, cy, 70, 34, 0, 0, TAU); ctx.ellipse(cx + 40, cy + 10, 50, 26, 0, 0, TAU); ctx.fill(); }
    ctx.restore(); ctx.strokeStyle = '#a9b18f'; ctx.lineWidth = 2; U.rr(ctx, x, y, w, h, 12); ctx.stroke(); };
  const hatch = (ctx, x, y, w, h, col) => { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = '#f7dcc3'; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); for (let k = -h; k < w; k += 7) { ctx.moveTo(x + k, y + h); ctx.lineTo(x + k + h, y); } ctx.stroke(); ctx.restore(); };

  /* ---- round pictures ---- */
  // R1: the town map, the 20-year record strip (two years hatched), a year marker stepping along it; the chance bar follows the slider
  const FIRE = [5, 14];
  const r1 = (ctx, v) => { town(ctx, 30, 122, 300, 222); lab(ctx, 'hill town', 30, 366, 300, LAB, 15);
    const X = 360, Y = 150, cw = 32, chh = 40; lab(ctx, '20-year record', X, Y - 12, 320, LAB, 15);
    for (let i = 0; i < 20; i++) { const cx = X + (i % 10) * cw, cy = Y + Math.floor(i / 10) * (chh + 10);
      if (FIRE.includes(i)) hatch(ctx, cx + 2, cy, cw - 4, chh, MARK); else { ctx.fillStyle = '#e8ebf2'; ctx.fillRect(cx + 2, cy, cw - 4, chh); }
      ctx.strokeStyle = '#b8bdcc'; ctx.lineWidth = 1.5; ctx.strokeRect(cx + 2, cy, cw - 4, chh); }
    // the year marker rests on each year for a moment, then glides to the next (20 years in 30 s)
    const cur = fr(now() / 30) * 20, ci = Math.min(19, Math.floor(cur) + Math.min(1, Math.max(0, (fr(cur) - 0.6) / 0.4)));
    const mx = X + (ci % 10) * cw, my = Y + Math.floor(ci / 10) * (chh + 10); ctx.strokeStyle = 'rgba(60,65,90,.7)'; ctx.lineWidth = 2.5; ctx.strokeRect(mx, my - 3, cw, chh + 6);
    hatch(ctx, X + 2, Y + 2 * chh + 26, 26, 18, MARK); ctx.strokeStyle = '#b8bdcc'; ctx.lineWidth = 1.5; ctx.strokeRect(X + 2, Y + 2 * chh + 26, 26, 18);
    lab(ctx, 'year with a wildfire', X + 38, Y + 2 * chh + 41, 280, SOFT, 14);
    hbar(ctx, 'chance of a fire year', 40, 432, 600, v, 50, [[0, '0 %'], [25, '25 %'], [50, '50 %']]);
    card(ctx, [['years on record', '20'], ['years with a wildfire', '2']]); };
  // R2: the map with the area a fire reached in a fire year outlined (20 of the 100 homes); the 10 × 10 chance grid fills with the slider
  const r2 = (ctx, v) => { const x = 30, y = 122, w = 340, h = 270; town(ctx, x, y, w, h);
    // the outlined area: columns 5–9, rows 0–3 of the homes
    const a = homeXY(x, y, w, h, [5, 0, -0.5, -0.5]), b = homeXY(x, y, w, h, [9, 3, 0.5, 0.5]);
    ctx.fillStyle = 'rgba(227,154,94,.18)'; ctx.fillRect(a[0] - 2, a[1] - 6, b[0] - a[0] + 4, b[1] - a[1] + 10);
    ctx.setLineDash([8, 6]); ctx.lineDashOffset = -fr(now() / 3) * 14; ctx.strokeStyle = '#c2703a'; ctx.lineWidth = 2.5; ctx.strokeRect(a[0] - 2, a[1] - 6, b[0] - a[0] + 4, b[1] - a[1] + 10); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    ctx.fillStyle = 'rgba(227,154,94,.18)'; ctx.fillRect(x, y + h + 14, 26, 18); ctx.setLineDash([6, 4]); ctx.strokeStyle = '#c2703a'; ctx.lineWidth = 2; ctx.strokeRect(x, y + h + 14, 26, 18); ctx.setLineDash([]);
    lab(ctx, 'area reached in a fire year', x + 36, y + h + 29, w - 36, SOFT, 14);
    // the chance grid: 100 squares, each 1 %; the slider fills whole and half squares
    const gx = 420, gy = 150, c = 23; lab(ctx, 'one home: each square = 1 % chance', gx, gy - 14, 250, LAB, 14);
    ctx.fillStyle = '#e4e7ef'; ctx.beginPath(); for (let i = 0; i < 100; i++) ctx.rect(gx + (i % 10) * c, gy + Math.floor(i / 10) * c, c - 3, c - 3); ctx.fill();
    const f = clamp(v, 0, 10); ctx.fillStyle = BAR; for (let i = 0; i < Math.ceil(f - 1e-9); i++) { const part = Math.min(1, f - i); ctx.fillRect(gx + (i % 10) * c, gy + Math.floor(i / 10) * c, (c - 3) * part, c - 3); }
    card(ctx, [['chance of a fire year', '10 %'], ['homes reached in a fire year', '20 %']]); };
  // R3: a probability tree for one home in one year (branch widths follow the chances); dots flow along both branches; the bar follows the slider
  const r3 = (ctx, v) => { const t = now(), R = [80, 250], A = [330, 170], B = [330, 360];
    box(ctx, 26, 118, 660, 290, '#fff', '#d5d8e3', 14);
    line(ctx, R[0], R[1], A[0], A[1], '#c98a55', 3); line(ctx, R[0], R[1], B[0], B[1], '#8fa6c9', 14);
    for (let k = 0; k < 3; k++) { const p = fr(t / 4 + k / 3); circ(ctx, R[0] + (A[0] - R[0]) * p, R[1] + (A[1] - R[1]) * p, 5, '#c98a55'); circ(ctx, R[0] + (B[0] - R[0]) * p, R[1] + (B[1] - R[1]) * p, 5, '#5c7aa8'); }
    circ(ctx, R[0], R[1], 16, '#fff', DARK, 3); house(ctx, R[0], R[1] + 4, 7, '#c9cfdc');
    lab(ctx, 'one home, one year', 36, 306, 112, LAB, 14);
    txt(ctx, '2 %', 200, 190, '#b0703c', 16, 'center'); txt(ctx, '98 %', 214, 344, '#5c7aa8', 16, 'center');
    box(ctx, A[0] + 6, A[1] - 30, 320, 60, PAPER, '#d2a77e'); lab(ctx, 'loss: rebuild the home', A[0] + 20, A[1] - 6, 290, INK, 15); txt(ctx, '300 000', A[0] + 20, A[1] + 20, VIO, 17);
    box(ctx, B[0] + 6, B[1] - 30, 320, 60, PAPER, '#9db3d6'); lab(ctx, 'no loss', B[0] + 20, B[1] - 6, 290, INK, 15); txt(ctx, '0', B[0] + 20, B[1] + 20, VIO, 17);
    hbar(ctx, 'expected loss per home', 40, 448, 600, v, 20000, [[0, '0'], [10000, '10 000'], [20000, '20 000']]);
    card(ctx, [['rebuild cost', '300 000'], ['chance per home', '2 %']]); };
  // R4: two price columns (the expected loss, and the premium set on the slider); coins drop onto the premium column at a steady pace
  const r4 = (ctx, v) => { const base = 450, s = 300 / 20000; line(ctx, 60, base, 640, base, SOFT, 2);
    for (const [k, lb] of [[0, '0'], [10000, '10 000'], [20000, '20 000']]) { const yy = base - k * s; line(ctx, 52, yy, 640, yy, '#e3e5ee', 1.5); txt(ctx, lb, 50, yy + 5, SOFT, 13, 'right'); }
    ctx.fillStyle = '#c3c8d6'; ctx.fillRect(150, base - 6000 * s, 120, 6000 * s); lab(ctx, 'expected loss', 210, base + 26, 190, SOFT, 14, 'center');
    const hv = clamp(v, 0, 20000) * s; ctx.fillStyle = BAR; ctx.fillRect(400, base - hv, 120, hv); lab(ctx, 'premium', 460, base + 26, 190, SOFT, 14, 'center');
    for (let k = 0; k < 2; k++) { const p = fr(now() / 2.6 + k / 2), yy = 130 + p * Math.max(0, base - hv - 138); ctx.globalAlpha = 1 - 0.6 * p; coin(ctx, 460, yy, 8); ctx.globalAlpha = 1; }
    card(ctx, [['expected loss', '6000'], ['loading', '30 %']]); };
  // R5: then-and-now charts (chance per home as two bars; rebuild cost as a rising line with a dot running along it), then the old and new expected-loss bars
  const r5 = (ctx, v) => { const t = now();
    box(ctx, 26, 118, 300, 230, '#fff', '#d5d8e3', 12); lab(ctx, 'chance per home', 40, 144, 270, LAB, 15);
    const b0 = 320, sc = 30; ctx.fillStyle = '#c3c8d6'; ctx.fillRect(80, b0 - 2 * sc, 70, 2 * sc); ctx.fillStyle = '#e0a171'; ctx.fillRect(200, b0 - 4 * sc, 70, 4 * sc);
    line(ctx, 50, b0, 300, b0, SOFT, 2); lab(ctx, 'then', 115, b0 + 20, 110, SOFT, 13, 'center'); lab(ctx, 'now', 235, b0 + 20, 110, SOFT, 13, 'center');
    txt(ctx, '2 %', 115, b0 - 2 * sc - 8, SOFT, 14, 'center'); txt(ctx, '4 %', 235, b0 - 4 * sc - 8, SOFT, 14, 'center');
    box(ctx, 342, 118, 344, 230, '#fff', '#d5d8e3', 12); lab(ctx, 'cost to rebuild a home', 356, 144, 316, LAB, 15);
    // the cost line: from 1.0 (then) to 1.3 (now) of the old cost, with small steps; the axis is scaled, not labelled with the new cost
    const X0 = 380, X1 = 660, Y0 = 320, ys = k => Y0 - 150 * (k - 0.8) / 0.6, PTS = [1, 1.02, 1.05, 1.09, 1.12, 1.18, 1.22, 1.27, 1.3];
    line(ctx, X0, Y0, X1, Y0, SOFT, 2); ctx.strokeStyle = '#7a8fb8'; ctx.lineWidth = 3; ctx.beginPath(); PTS.forEach((k, i) => { const px = X0 + i * (X1 - X0) / 8; i ? ctx.lineTo(px, ys(k)) : ctx.moveTo(px, ys(k)); }); ctx.stroke();
    ctx.setLineDash([5, 5]); line(ctx, X0, ys(1), X1, ys(1), '#c3c8d6', 2); ctx.setLineDash([]); txt(ctx, '300 000', X0 + 4, ys(1) + 18, SOFT, 13);
    const q = fr(t / 8) * 8, i0 = Math.min(7, Math.floor(q)), u = q - i0; circ(ctx, X0 + q * (X1 - X0) / 8, ys(PTS[i0] + (PTS[i0 + 1] - PTS[i0]) * u), 6, '#4d6aa3');
    lab(ctx, 'then', X0, Y0 + 20, 100, SOFT, 13); lab(ctx, 'now', X1, Y0 + 20, 100, SOFT, 13, 'right');
    // old and new expected loss: 0…30 000 over 560 px
    const X = 120, w = 520, s = w / 30000; lab(ctx, 'old', X - 12, 392, 90, SOFT, 14, 'right'); lab(ctx, 'new', X - 12, 436, 90, SOFT, 14, 'right');
    lab(ctx, 'expected loss per home', X, 368, w, LAB, 15);
    ctx.fillStyle = '#c3c8d6'; ctx.fillRect(X, 376, 6000 * s, 24); ctx.fillStyle = BAR; ctx.fillRect(X, 420, clamp(v, 0, 30000) * s, 24);
    ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(X, 376, w, 24); ctx.strokeRect(X, 420, w, 24);
    [[0, '0'], [10000, '10 000'], [20000, '20 000'], [30000, '30 000']].forEach(([k, s2]) => { line(ctx, X + k * s, 446, X + k * s, 452, SOFT, 2); txt(ctx, s2, X + k * s, 470, SOFT, 13, 'center'); });
    card(ctx, [['chance per home', '2 % → 4 %'], ['rebuild cost', '+30 %']]); };
  // R6: the company and the reinsurer; coins (a share of the premium) flow one way and dots (a share of each loss) flow back; the bar follows the slider
  const office = (ctx, x, y, w, h, col) => { box(ctx, x, y, w, h, col, DARK, 6, 2); ctx.fillStyle = '#fff7dc';
    for (let r = 0; r < Math.floor((h - 20) / 22); r++) for (let c = 0; c < Math.floor((w - 12) / 20); c++) ctx.fillRect(x + 10 + c * 20, y + 12 + r * 22, 10, 12); };
  const r6 = (ctx, v) => { const t = now();
    office(ctx, 60, 190, 110, 120, '#c9d4ea'); office(ctx, 470, 150, 130, 160, '#d9cfe9');
    lab(ctx, 'company', 115, 336, 200, LAB, 15, 'center'); lab(ctx, 'reinsurer', 535, 336, 200, LAB, 15, 'center');
    // top lane: share of the premium → reinsurer (coins); bottom lane: share of every loss → company (dots)
    line(ctx, 186, 214, 452, 214, '#d7cba8', 8); line(ctx, 186, 280, 452, 280, '#c6d2e8', 8);
    ctx.fillStyle = '#b89a52'; ctx.beginPath(); ctx.moveTo(462, 214); ctx.lineTo(448, 205); ctx.lineTo(448, 223); ctx.fill();
    ctx.fillStyle = '#6b84b5'; ctx.beginPath(); ctx.moveTo(176, 280); ctx.lineTo(190, 271); ctx.lineTo(190, 289); ctx.fill();
    for (let k = 0; k < 4; k++) { const p = fr(t / 5 + k / 4); coin(ctx, 196 + p * 246, 214, 7); circ(ctx, 442 - p * 246, 280, 6, '#6b84b5'); }
    lab(ctx, 'share of the premium', 318, 196, 250, SOFT, 13, 'center'); lab(ctx, 'share of every loss', 318, 306, 250, SOFT, 13, 'center');
    // bars: 0…16 000 over 560 px
    const X = 60, w = 560, s = w / 16000;
    lab(ctx, 'expected loss per home', X, 376, w, LAB, 14); ctx.fillStyle = '#c3c8d6'; ctx.fillRect(X, 384, 15600 * s, 22); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(X, 384, w, 22);
    hbar(ctx, 'kept by the company', X, 440, w, v, 16000, [[0, '0'], [8000, '8000'], [16000, '16 000']]);
    card(ctx, [['expected loss per home', '15 600'], ['reinsurer\'s share', '40 %']]); };
  // R7: a risk grid of the town (higher toward the hills), with a slow scan line passing over it; no option is marked
  const RISK = ['00011222', '00011122', '00001112', '00000111', '00000011', '00000001'];
  const r7 = ctx => { const x0 = 40, y0 = 148, c = 54, rows = 6, cols = 8, COL = ['#dfe8c9', '#f1dc9f', '#e8ad80'];
    lab(ctx, 'wildfire risk map', x0, 134, 420, LAB, 15);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { ctx.fillStyle = COL[+RISK[j][i]]; ctx.fillRect(x0 + i * c, y0 + j * c, c - 2, c - 2);
      if ((i * 7 + j * 3) % 4 !== 1) house(ctx, x0 + i * c + c / 2 - 1, y0 + j * c + c / 2 + 2, 7, '#f7f8fb'); }
    const sx = x0 + fr(now() / 7) * cols * c; ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, cols * c, rows * c); ctx.clip();
    const g = ctx.createLinearGradient(sx - 40, 0, sx + 4, 0); g.addColorStop(0, 'rgba(90,110,170,0)'); g.addColorStop(1, 'rgba(90,110,170,.22)'); ctx.fillStyle = g; ctx.fillRect(sx - 40, y0, 44, rows * c);
    line(ctx, sx + 3, y0, sx + 3, y0 + rows * c, 'rgba(70,90,150,.55)', 2); ctx.restore();
    [['low', 0], ['medium', 1], ['high', 2]].forEach(([k, i]) => { const lx = x0 + i * 150; ctx.fillStyle = COL[i]; ctx.fillRect(lx, 482, 22, 18); ctx.strokeStyle = '#b8bdcc'; ctx.lineWidth = 1.5; ctx.strokeRect(lx, 482, 22, 18); lab(ctx, k, lx + 30, 497, 110, SOFT, 14); }); };
  // R8: home policies on the town map and car policies on a road; cars drive along the road; no claims are drawn
  const auto = (ctx, x, y, col) => { box(ctx, x - 22, y - 9, 44, 16, col, null, 5); box(ctx, x - 12, y - 19, 22, 12, col, null, 5);
    ctx.fillStyle = '#dbe9f7'; ctx.fillRect(x - 9, y - 17, 7, 7); ctx.fillRect(x + 1, y - 17, 7, 7); circ(ctx, x - 13, y + 7, 5, '#333a48'); circ(ctx, x + 13, y + 7, 5, '#333a48'); };
  const r8 = ctx => { const t = now();
    lab(ctx, 'home policies', 30, 136, 460, LAB, 15); town(ctx, 30, 146, 470, 190);
    lab(ctx, 'car policies', 30, 366, 460, LAB, 15); box(ctx, 30, 376, 470, 118, '#eef1f6', null, 12);
    ctx.fillStyle = '#c9cdd8'; ctx.fillRect(30, 396, 470, 36); ctx.fillRect(30, 444, 470, 36);
    ctx.setLineDash([16, 12]); line(ctx, 30, 414, 500, 414, '#fff', 2.5); line(ctx, 30, 462, 500, 462, '#fff', 2.5); ctx.setLineDash([]);
    ctx.save(); ctx.beginPath(); ctx.rect(30, 376, 470, 118); ctx.clip();
    [['#5f8fd6', 0, 418], ['#62a87a', 0.45, 418], ['#d0a14a', 0.2, 466], ['#9a7cc7', 0.7, 466]].forEach(([col, ph, y], i) => {
      const p = fr(t / (i < 2 ? 9 : 11) + ph), x = i < 2 ? 0 + p * 540 : 530 - p * 540; auto(ctx, x, y - 6, col); });
    ctx.restore(); };

  /* ---- four-way choice with the picture on the left; long options shrink to 17 px, then wrap onto two lines ---- */
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, MW = 345; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o), col = on ? '#fff' : INK; U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:col });
      if (wid(ctx, s, 17) <= MW) U.text(ctx, s, 568, y + 45, { size:fitSize(ctx, s, MW, 20, 17), color:col });
      else { const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m2 = Math.max(wid(ctx, w.slice(0, j).join(' '), 17), wid(ctx, w.slice(j).join(' '), 17)); if (m2 < bw) { bw = m2; best = j; } }
        const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, MW, 17, 11), fitSize(ctx, b, MW, 17, 11));
        U.text(ctx, a, 568, y + 33, { size:sz, color:col }); U.text(ctx, b, 568, y + 58, { size:sz, color:col }); } }); };
    return r; };

  /* ================= H152 · Career Case File: the catastrophe underwriter ================= */
  G('w-money')('H152', 'cscat', '🏘️', 'Catastrophe Underwriter', 'Pricing Catastrophe Risk: expected loss = chance × rebuild cost',
    'A <b>catastrophe underwriter</b> decides whether to insure homes in a place exposed to wildfires, floods or storms, and at what price. The work starts with the record: how often a disaster struck, and how much of the town it reached when it did. Together these give each home\'s <b>yearly chance</b> of a loss, and that chance times the cost of rebuilding is the <b>expected loss</b>, the average claim per home per year. The <b>premium</b> adds a <b>loading</b> on top of the expected loss for running costs, capital and a margin for error. Car accidents are many small, <b>independent</b> events, so in a big pool they average out; one wildfire, hurricane or flood, though, can damage thousands of insured homes at the same time. Such losses are <b>correlated</b>, so the law of large numbers does not smooth them out, and insurers pass part of the risk to a <b>reinsurer</b>, an insurer for insurers, which takes an agreed share of the losses in return for the same share of the premium. When the chance of disaster grows and rebuilding costs rise faster than prices, the expected loss can jump far above the old premium, and insurers raise prices, stop selling new policies, or reward owners whose upgrades, such as cleared brush and ember-resistant vents, lower the real risk. Regulators, insurers and homeowners still debate how to keep home cover both affordable and sound.',
    'chance per home = chance of a fire year × share of homes reached      expected loss = chance × rebuild cost      premium = expected loss × (1 + loading)      kept by the insurer = expected loss × (1 − reinsured share)',
    'Write each percentage as a decimal before multiplying (2 % = 0.02). A home is hit only if a fire year comes and the fire reaches that home, so multiply those two chances. The expected loss is the chance times the cost of the loss.',
    'Make your own 20-year record: roll a ten-sided die (or draw one of 10 numbered cards) 20 times and call a 1 a "fire year". Work out the share of fire years, then pool the whole class\'s rolls. The bigger record usually lands closer to the true chance of 10 %, which is why underwriters want long records and models.',
    [ pic('The fire record', '<b>Case file:</b> you are an underwriter deciding how to insure the homes of a fictional hill town. Rebuilding one home costs <b>300 000</b> units. The town\'s records show that a wildfire reached homes in <b>2</b> of the last <b>20</b> years. Set the yearly chance of such a fire year, in %.', 10, [0, 50, 1, 'chance of a fire year (%)'],
        'Chance = years with a wildfire ÷ years on record = 2 ÷ 20 = 0.1 = 10 % a year. Twenty years is a short record, so underwriters also use weather data, maps and computer fire models.', r1),
      pic('One home\'s chance', 'In each of those fire years, the fire reached about <b>20 %</b> of the town\'s homes. With a <b>10 %</b> chance of a fire year, set the yearly chance that one particular home is reached, in %.', 2, [0, 10, 0.5, 'chance per home per year (%)'],
        'A home is reached only if a fire year comes (0.1) and the fire reaches that home (0.2): 0.1 × 0.2 = 0.02 = 2 % a year. Over many years that is about 2 homes in every 100 a year, on average.', r2),
      pic('Expected loss', 'Each home has a <b>2 %</b> yearly chance of a loss, and rebuilding costs <b>300 000</b> units. Set the <b>expected loss</b> per home per year, in units.', 6000, [0, 20000, 500, 'expected loss (units)'],
        'Expected loss = chance × cost = 0.02 × 300 000 = 6000 units per home a year. No home loses exactly 6000: most lose nothing and a few lose 300 000, but over many homes and years the average is 6000.', r3),
      pic('Setting the premium', 'The company adds a <b>loading of 30 %</b> to the expected loss of <b>6000</b> units, for running costs, capital and a margin for error. Set the yearly premium per home, in units.', 7800, [0, 20000, 100, 'yearly premium (units)'],
        'Premium = expected loss × (1 + loading) = 6000 × 1.3 = 7800 units a year: 6000 for the expected claims and 1800 for costs and capital.', r4),
      pic('The risk grows', 'New fire models say each home\'s yearly chance has <b>doubled</b> to <b>4 %</b>, and rebuilding a <b>300 000</b>-unit home now costs <b>30 %</b> more, because building costs rose faster than prices in general. Set the new expected loss per home, in units.', 15600, [0, 30000, 100, 'new expected loss (units)'],
        'New rebuild cost = 300 000 × 1.3 = 390 000 units, so the expected loss = 0.04 × 390 000 = 15 600 units, 2.6 times the old 6000. With the same 30 % loading the premium would be 15 600 × 1.3 = 20 280 units.', r5),
      pic('Sharing with a reinsurer', 'To survive a very bad year, the company buys <b>reinsurance</b>: a reinsurer takes <b>40 %</b> of every loss in return for 40 % of the premium. Of the expected loss of <b>15 600</b> units per home, set how much the company keeps.', 9360, [0, 16000, 20, 'expected loss kept (units)'],
        'The company keeps 100 % − 40 % = 60 %: 0.6 × 15 600 = 9360 units per home, and the reinsurer takes 0.4 × 15 600 = 6240. When reinsurance becomes scarce or costly, a company must keep more risk or write fewer policies.', r6),
      chp('The decision', 'The new expected loss is far above the old premium. Which step best balances keeping the town\'s homes insured with keeping the company sound?',
        ['Stop selling new policies in the town', 'Keep charging every home the old price', 'Discount homes with fire-safe upgrades', 'Double the price for every home in town'], 3,
        'Cleared brush around a house and ember-resistant vents lower the real chance of a loss, so a discount rewards owners for cutting the risk itself, alongside prices that follow the risk. Keeping the old price ignores an expected loss of 15 600 units; doubling every price treats safe and unsafe homes alike; stopping new sales protects the company\'s capital, as one large insurer chose in 2023, but leaves new buyers with fewer choices. Insurers point out that prices must still follow the full risk for cover to last.', r7),
      chp('The lesson', 'An insurer can predict its total car-accident claims well from year to year, but its wildfire claims are called <b>correlated</b>. What makes them correlated?',
        ['Wildfires cost more than car crashes', 'One fire can hit many homes at once', 'Homes stay insured for many years', 'Fires happen more often than crashes'], 2,
        'One fire can reach hundreds of insured homes in the same area at the same time, as in the town\'s fire years when about 20 % of homes were reached together. Car crashes are mostly independent, so with many drivers the total stays near its average. Correlated losses do not average out, which is why insurers hold capital, buy reinsurance and limit how many homes they insure in one area.', r8) ]);
})();
