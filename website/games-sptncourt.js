/* ================= Real World · Sports · Tennis: Court Coverage (syllabus topic H196) =================
   Top-down view of a fictional court (singles 23.77 m × 8.23 m inside the doubles alleys), drawn 20 px per metre.
   A player dot runs, the ball flies with a dotted trail, given lengths are dimension lines, and the student's value
   fills a gauge (with a ghost of the previous setting) or is a marker on the baseline.
   Eight rounds: the court diagonal, a diagonal run (Pythagoras), its time, the best recovery spot, where the angle
   bisector meets the baseline, reaction plus running time, whether the player gets there in time, and the court area.
   Motion comes from given data only: the recovery round shows the wedge of returns without its bisector; the bisector
   round draws only the start of the bisector, fading long before the baseline; the "in time?" round never races the
   ball against the player (the player only bounces on the spot); the area round shades square metres row by row. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Real World · Sports · Tennis';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const sm = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const word = (ctx, key, x, y, col = SOFT, size = 15, align = 'left', maxW = 200) => { const s = T(key); ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { size: w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, color:col, align }); };
  const given = (ctx, list, x = 40, y = 150, size = 19) => { list.forEach(g => { ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size, color:VIO }); x += w + 12; }); };
  const GH = {}; const ghostOf = (key, v) => { const g = GH[key] || (GH[key] = { cur:v, held:0, prev:null });
    if (Math.abs(v - g.cur) > 1e-9) { if (g.held > 24) g.prev = g.cur; g.cur = v; g.held = 0; } else g.held++; return g.prev; };

  /* ---- the court from above: x along the court from your baseline, y across from the top singles sideline ---- */
  const S = 20, X0 = 110, Y0 = 298, LEN = 23.77, WID = 8.23, ALLEY = 1.37, NETX = 11.885;
  const P = (a, c) => [X0 + a * S, Y0 + c * S];   // a = metres along, c = metres across
  const court = ctx => { ctx.save(); U.rr(ctx, 20, 196, 680, 304, 16); ctx.clip(); ctx.fillStyle = '#4f8f66'; ctx.fillRect(20, 196, 680, 304);
    const [x0, y0] = P(0, -ALLEY), [x1, y1] = P(LEN, WID + ALLEY); ctx.fillStyle = '#3f6fb0'; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0); const [a0, b0] = P(0, 0), [a1, b1] = P(LEN, WID); ctx.strokeRect(a0, b0, a1 - a0, b1 - b0);
    [NETX - 6.40, NETX + 6.40].forEach(m => line(ctx, P(m, 0)[0], b0, P(m, 0)[0], b1, '#fff', 2.5)); line(ctx, P(NETX - 6.40, 0)[0], P(0, WID / 2)[1], P(NETX + 6.40, 0)[0], P(0, WID / 2)[1], '#fff', 2.5);
    const nx = P(NETX, 0)[0]; line(ctx, nx, y0 - 8, nx, y1 + 8, '#e8e8e8', 4); ctx.setLineDash([3, 4]); line(ctx, nx, y0 - 8, nx, y1 + 8, '#555', 1.5); ctx.setLineDash([]);
    ctx.restore(); ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 2; U.rr(ctx, 20, 196, 680, 304, 16); ctx.stroke(); };
  const dim = (ctx, p, q, lab, off, col = '#fff') => { const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), nx = -dy / L * off, ny = dx / L * off, a = [p[0] + nx, p[1] + ny], b = [q[0] + nx, q[1] + ny], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    arrow(ctx, m[0], m[1], a[0], a[1], col, 2); arrow(ctx, m[0], m[1], b[0], b[1], col, 2); U.text(ctx, lab, m[0], m[1] + 5, { size:14, color:'#2c3a55', align:'center', bg:'rgba(255,255,255,.9)' }); };
  // a player seen from above: a dot with a racket
  const player = (ctx, x, y, col = '#f2c14e', bob = 0) => { const r = 9 + bob; circ(ctx, x + 3, y + 4, r, 'rgba(0,0,0,.2)'); circ(ctx, x, y, r, col, '#2b2f3c', 2); line(ctx, x + r, y, x + r + 10, y - 6, '#2b2f3c', 3); circ(ctx, x + r + 14, y - 8, 5, null, '#d0453a', 2.5); };
  const tball = (ctx, x, y, r = 6) => { circ(ctx, x, y, r, '#d8ea3a', '#8f9a20', 1.2); };
  // a ball travelling from p to q on a loop, with a dotted trail
  const fly = (ctx, p, q, per, ph = 0) => { const k = fr(now() / per + ph); for (let j = 6; j >= 1; j--) { const s = k - j * 0.03; if (s < 0) continue; circ(ctx, p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s, 2.2, 'rgba(255,255,255,' + (0.7 - j * 0.09).toFixed(2) + ')'); }
    tball(ctx, p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k); };

  /* ---- vertical gauge on the right (x 716–930); marks = given lengths drawn as dashed ticks ---- */
  const gauge = (ctx, v, pv, max, ticks, key, unit, marks = []) => { const x = 790, y0 = 466, h = 210; ctx.fillStyle = '#fff'; U.rr(ctx, 716, 196, 214, 304, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke();
    word(ctx, key, 823, 226, INK, 14, 'center', 200); ctx.fillStyle = '#efeaff'; U.rr(ctx, x - 16, y0 - h, 32, h, 10); ctx.fill();
    marks.forEach(([m, lab]) => { const y = y0 - h * m / max; ctx.save(); ctx.setLineDash([4, 4]); line(ctx, x - 26, y, x + 16, y, '#2c3a55', 2); ctx.restore(); U.text(ctx, lab, x - 30, y + 5, { size:12, color:'#2c3a55', align:'right' }); });
    if (pv != null) { const y = y0 - h * cl(pv / max, 0, 1); line(ctx, x - 20, y, x + 20, y, 'rgba(123,92,255,.35)', 4); }
    const f = cl(v / max, 0, 1); if (f > 0.005) { ctx.fillStyle = 'rgba(123,92,255,.85)'; U.rr(ctx, x - 16, y0 - h * f, 32, h * f, 10); ctx.fill(); const k = fr(now() / 2.2); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - 16, y0 - h * f * (1 - k), 32, 4); }
    ticks.forEach(t => { const y = y0 - h * t / max; line(ctx, x + 18, y, x + 26, y, SOFT, 1.5); U.text(ctx, fmt(t) + ' ' + unit, x + 32, y + 5, { size:13, color:SOFT }); }); };

  /* ---- four-option rounds: the picture on the left (x < 505), the options on the right ---- */
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };
  // the court picture shrunk into the left half (x 14–506, y from 130) for the choice rounds
  const mini = (ctx, f) => { const s = 0.72; ctx.save(); ctx.translate(14 - 20 * s, 140 - 196 * s); ctx.scale(s, s); f(); ctx.restore(); };

  /* ---- the recovery geometry: the opponent volleys from P (12.5 m along, 4 m outside your top sideline) ---- */
  const OPP = P(12.5, -4), CA = P(0, 0), CB = P(0, WID);
  const wedge = (ctx, o = {}) => { ctx.fillStyle = 'rgba(255,214,74,.18)'; ctx.beginPath(); ctx.moveTo(OPP[0], OPP[1]); ctx.lineTo(CA[0], CA[1]); ctx.lineTo(CB[0], CB[1]); ctx.closePath(); ctx.fill();
    [CA, CB].forEach(c => { ctx.setLineDash([7, 6]); line(ctx, OPP[0], OPP[1], c[0], c[1], '#ffd64a', 2.5); ctx.setLineDash([]); });
    // shots leave the opponent toward evenly spread targets along your baseline, one after another
    const k = fr(now() / 1.3), n = Math.floor(now() / 1.3), tgt = [0.15, 0.55, 0.9, 0.35, 0.75][((n % 5) + 5) % 5], q = [CA[0], CA[1] + (CB[1] - CA[1]) * tgt];
    for (let j = 5; j >= 1; j--) { const s = k - j * 0.04; if (s < 0) continue; circ(ctx, OPP[0] + (q[0] - OPP[0]) * s, OPP[1] + (q[1] - OPP[1]) * s, 2, 'rgba(255,255,255,' + (0.7 - j * 0.1).toFixed(2) + ')'); }
    if (k < 0.9) tball(ctx, OPP[0] + (q[0] - OPP[0]) * k, OPP[1] + (q[1] - OPP[1]) * k, 5);
    player(ctx, OPP[0], OPP[1], '#e2793b', Math.abs(Math.sin(now() * 2)) * 1.5); };

  /* ---- round pictures ---- */
  // R1: a ball runs corner to corner; the given sides as dimension lines; the student's length in a gauge
  const r1 = (ctx, v) => { court(ctx); const p = P(0, 0), q = P(LEN, WID); ctx.save(); ctx.setLineDash([8, 7]); line(ctx, p[0], p[1], q[0], q[1], 'rgba(255,255,255,.8)', 2.5); ctx.restore(); fly(ctx, p, q, 3.2, 0.3);
    dim(ctx, P(0, WID), P(LEN, WID), '23.77 m (78 ft)', 26); dim(ctx, P(0, 0), P(0, WID), '8.23 m (27 ft)', 40);
    gauge(ctx, v, ghostOf(1, v), 35, [0, 10, 20, 30], 'your length', 'm', [[23.77, '23.77'], [8.23, '8.23']]); given(ctx, ['a² + b² = c²']); };
  // R2: the player runs straight to a wide ball; the two given legs as dashed sides
  const ST = P(0.6, 2.4), EN = P(3.6, 6.5);
  const run = (ctx, a, b, per, ph = 0) => { const k = fr(now() / per + ph), s = sm(k < 0.5 ? k * 2 : 2 - k * 2); player(ctx, a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s); };
  const legs = ctx => { const c = [EN[0], ST[1]]; ctx.save(); ctx.setLineDash([6, 6]); line(ctx, ST[0], ST[1], c[0], c[1], '#fff', 2.5); line(ctx, c[0], c[1], EN[0], EN[1], '#fff', 2.5); ctx.restore();
    U.text(ctx, '3 m', (ST[0] + c[0]) / 2, ST[1] - 8, { size:14, color:'#2c3a55', align:'center', bg:'rgba(255,255,255,.9)' }); U.text(ctx, '4.1 m', c[0] + 30, (c[1] + EN[1]) / 2 + 5, { size:14, color:'#2c3a55', align:'center', bg:'rgba(255,255,255,.9)' });
    line(ctx, ST[0], ST[1], EN[0], EN[1], 'rgba(255,214,74,.9)', 3); tball(ctx, EN[0] + 14, EN[1] + 10, 6); };
  // the court enlarged 1.35 times round your baseline (the picture box stays where it is)
  const zoom = (ctx, f) => { ctx.save(); U.rr(ctx, 20, 196, 680, 304, 16); ctx.clip(); ctx.translate(70, 348); ctx.scale(1.35, 1.35); ctx.translate(-X0, -380); f(); ctx.restore();
    ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 2; U.rr(ctx, 20, 196, 680, 304, 16); ctx.stroke(); };
  const r2 = (ctx, v) => { zoom(ctx, () => { court(ctx); legs(ctx); run(ctx, ST, EN, 3); }); gauge(ctx, v, ghostOf(2, v), 8, [0, 2, 4, 6, 8], 'your length', 'm', [[4.1, '4.1'], [3, '3']]); given(ctx, ['c = √(a² + b²)']); };
  // R3: the same run; the student's time in a gauge
  const r3 = (ctx, v) => { zoom(ctx, () => { court(ctx); legs(ctx); run(ctx, ST, EN, 3); U.text(ctx, '5.1 m', (ST[0] + EN[0]) / 2 - 28, (ST[1] + EN[1]) / 2 + 8, { size:14, color:'#2c3a55', align:'center', bg:'rgba(255,255,255,.9)' }); });
    gauge(ctx, v, ghostOf(3, v), 2, [0, 0.5, 1, 1.5, 2], 'your time', 's'); given(ctx, ['v = 6 m/s', 't = d ÷ v']); };
  // R4: the wedge of possible returns (no bisector); your player does a split step on the baseline
  const r4 = ctx => mini(ctx, () => { court(ctx); wedge(ctx); player(ctx, P(-0.6, WID / 2)[0], P(0, WID / 2)[1], '#f2c14e', Math.abs(Math.sin(now() * 3)) * 1.8); });
  // R5: the wedge with its two given sides; only the start of the bisector (it fades long before the baseline);
  //     the student's spot is a marker on the baseline, measured from the near corner
  const r5 = (ctx, v) => { court(ctx); wedge(ctx); dim(ctx, OPP, CA, '13.1 m', -16, '#ffd64a'); dim(ctx, OPP, CB, '17.5 m', 16, '#ffd64a');
    const ang = a => Math.atan2(a[1] - OPP[1], a[0] - OPP[0]), m = (ang(CA) + ang(CB)) / 2 + (Math.abs(ang(CA) - ang(CB)) > Math.PI ? Math.PI : 0);
    for (let j = 0; j < 12; j++) { const r0 = 18 + j * 9; ctx.globalAlpha = 1 - j / 12; line(ctx, OPP[0] + r0 * Math.cos(m), OPP[1] + r0 * Math.sin(m), OPP[0] + (r0 + 6) * Math.cos(m), OPP[1] + (r0 + 6) * Math.sin(m), '#fff', 3); } ctx.globalAlpha = 1;
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; [ang(CA), ang(CB)].forEach((a, i) => { ctx.beginPath(); ctx.arc(OPP[0], OPP[1], 34 + i * 6, Math.min(a, m), Math.max(a, m)); ctx.stroke(); });
    const pv = ghostOf(5, v); if (pv != null) { const y = CA[1] + cl(pv, 0, WID) * S; line(ctx, CA[0] - 22, y, CA[0] + 4, y, 'rgba(123,92,255,.45)', 4); }
    const y = CA[1] + cl(v, 0, WID) * S; line(ctx, CA[0] - 6, CA[1], CA[0] - 6, y, VIO, 4); player(ctx, CA[0] - 22, y, '#f2c14e', Math.abs(Math.sin(now() * 3)) * 1.5); arrow(ctx, CA[0] - 6, y, CA[0] + 10, y, VIO, 3);
    given(ctx, ['8.23 m', '13.1 : 17.5']); };
  // R6: reaction then a sideways run of 4 m: a ring grows round the player during the reaction, then the run
  const r6 = (ctx, v) => { court(ctx); const a = P(0.3, WID / 2), b = P(0.3, WID / 2 + 4), per = 4, k = fr(now() / per + 0.1), tR = 0.3 / 1.1, s = k < tR ? 0 : sm((k - tR) / (1 - tR) / 0.8);
    if (k < tR) { const r = k / tR; circ(ctx, a[0], a[1], 12 + 22 * r, null, 'rgba(255,214,74,' + (0.9 * (1 - r)).toFixed(2) + ')', 3); }
    ctx.save(); ctx.setLineDash([6, 6]); line(ctx, a[0] + 26, a[1], b[0] + 26, b[1], '#fff', 2.5); ctx.restore(); U.text(ctx, '4 m', a[0] + 50, (a[1] + b[1]) / 2 + 5, { size:14, color:'#2c3a55', align:'center', bg:'rgba(255,255,255,.9)' });
    player(ctx, a[0], a[1] + (b[1] - a[1]) * s); gauge(ctx, v, ghostOf(6, v), 3, [0, 1, 2, 3], 'your time', 's', [[0.3, '0.3']]); given(ctx, ['0.3 s', '5 m/s']); };
  // R7: the ball crosses 22 m on a loop; the player only bounces on the spot (no race is shown)
  const r7 = ctx => mini(ctx, () => { court(ctx); const p = P(LEN - 0.5, 1.5), q = P(1.6, 7.2); ctx.save(); ctx.setLineDash([6, 7]); line(ctx, p[0], p[1], q[0], q[1], 'rgba(255,255,255,.7)', 2); ctx.restore();
    fly(ctx, p, q, 2.6, 0.2); dim(ctx, p, q, '22 m · 25 m/s', -22); player(ctx, P(0.2, 2.6)[0], P(0.2, 2.6)[1], '#f2c14e', Math.abs(Math.sin(now() * 3)) * 1.8); player(ctx, p[0] + 18, p[1] - 6, '#e2793b');
    U.text(ctx, '1.1 s', P(0.2, 2.6)[0] + 40, P(0.2, 2.6)[1] - 14, { size:15, color:'#2c3a55', bg:'rgba(255,255,255,.9)' }); });
  // R8: square metres shade in, row by row, across the singles court
  const r8 = (ctx, v) => { court(ctx); const k = fr(now() / 9 + 0.35), cols = 24, rows = 9, n = Math.floor(k * cols * rows);
    ctx.save(); const [a0, b0] = P(0, 0); ctx.beginPath(); ctx.rect(a0, b0, LEN * S, WID * S); ctx.clip();
    for (let i = 0; i < n; i++) { const r = Math.floor(i / cols), c = i % cols; ctx.fillStyle = (r + c) % 2 ? 'rgba(255,214,74,.28)' : 'rgba(255,214,74,.4)'; ctx.fillRect(a0 + c * S + 1, b0 + r * S + 1, S - 2, S - 2); } ctx.restore();
    dim(ctx, P(0, WID), P(LEN, WID), '23.77 m', 26); dim(ctx, P(0, 0), P(0, WID), '8.23 m', 40); gauge(ctx, v, ghostOf(8, v), 300, [0, 100, 200, 300], 'your area', 'm²'); given(ctx, ['A = l × w']); };

  /* ================= H196 · Court Coverage ================= */
  G('w-sport')('H196', 'sptncourt', '📐', 'Court Coverage', 'Pythagoras, Speed and the Angle Bisector',
    'Distances across a court are often diagonals, so they come from <b>Pythagoras: c = √(a² + b²)</b>. Time to get somewhere is the <b>reaction time</b> plus <b>distance ÷ speed</b>. A rectangle\'s area is length × width. In a triangle, the line that <b>bisects an angle</b> splits the opposite side in the same ratio as the two sides next to that angle. After each shot a player should recover to a spot on the line that bisects the angle of the opponent\'s possible returns, so both sides are equally far to cover.',
    'c = √(a² + b²)      t = d ÷ v      total time = reaction + d ÷ v      bisector splits the opposite side in the ratio of the other two sides      A = l × w',
    'Square, add, then take the square root for a diagonal. Add the reaction time before the running time.',
    'Mark a 3 m by 4 m rectangle with chalk and measure its diagonal with a tape: you should get 5 m, as √(9 + 16) = 5.',
    [ pic('Corner to corner', 'A singles court is <b>23.77 m</b> (78 ft) long and <b>8.23 m</b> (27 ft) wide. How long is the diagonal from one corner to the opposite corner?', 25.2, [0, 35, 0.1, 'court diagonal (m)'],
        '√(23.77² + 8.23²) = √(565.0 + 67.7) = √632.7 ≈ 25.2 m.', r1),
      pic('Diagonal run', 'To reach a wide ball a player runs <b>4.1 m</b> across the court and <b>3 m</b> forward at the same time. How long is the straight run?', 5.1, [0, 8, 0.1, 'straight run (m)'],
        '√(4.1² + 3²) = √(16.81 + 9) = √25.81 ≈ 5.1 m.', r2),
      pic('Running time', 'The player covers that <b>5.1 m</b> at <b>6 m/s</b>. How long does the run take?', 0.85, [0, 2, 0.05, 'running time (s)'],
        't = d ÷ v = 5.1 ÷ 6 = 0.85 s.', r3),
      chp('Recovery spot', 'After a shot, where should a player move back to while waiting for the reply?', ['Always the exact middle of the baseline, every time', 'On the bisector of the angle of possible returns', 'As close to the net as the player can possibly get', 'Into the corner where the last ball happened to go'], 2,
        'The opponent can aim anywhere inside a wedge of angles. Standing on the line that bisects that wedge leaves equal angles to cover on both sides, and that is often not the middle of the court.', r4),
      pic('Bisector spot', 'Your opponent volleys from near the net, far out wide: <b>13.1 m</b> from your near baseline corner and <b>17.5 m</b> from the far one. The bisector of the angle splits your <b>8.23 m</b> baseline in the same ratio. How far from the near corner should you stand?', 3.5, [0, 8.2, 0.1, 'from the near corner (m)'],
        '8.23 × 13.1 ÷ (13.1 + 17.5) = 107.8 ÷ 30.6 ≈ 3.5 m: nearer the near side than the 4.1 m middle.', r5),
      pic('React and run', 'A player needs <b>0.3 s</b> to react, then runs <b>4 m</b> sideways at <b>5 m/s</b>. How long after the opponent\'s hit does the player get there?', 1.1, [0, 3, 0.05, 'total time (s)'],
        '0.3 + 4 ÷ 5 = 0.3 + 0.8 = 1.1 s.', r6),
      chp('In time?', 'The opponent\'s shot travels <b>22 m</b> at <b>25 m/s</b>. The player from the last round needs <b>1.1 s</b> to get to it. What happens?', ['The player gets there with about 0.2 s to spare', 'The player and the ball arrive at the same moment', 'The ball is about 0.2 s earlier: too late', 'You cannot tell without knowing the ball\'s spin'], 3,
        'The ball takes 22 ÷ 25 = 0.88 s, but the player needs 1.1 s, so the ball is there about 0.22 s too early. Earlier reading of the shot or a better recovery spot is needed.', r7),
      pic('Court area', 'What is the area of a singles court, <b>23.77 m</b> × <b>8.23 m</b>?', 195.6, [0, 300, 0.1, 'court area (m²)'],
        'A = 23.77 × 8.23 ≈ 195.6 m² (about 2106 ft², from 78 ft × 27 ft).', r8) ]);
})();
