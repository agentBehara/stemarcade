/* ================= MIDDLE SCHOOL · Algebra (syllabus-map topics M18–M25) =================
   One game per topic, four rounds each (slider answer or four-way choice), in the Maths room. */
(() => {
  const K = window.MSK, K2 = window.MSK2; if (!K || !K2) return;
  const { LANGS, game, fmt, big } = K, { CONTROLS, ch } = K2;
  const C = { id:'ms-alg', sub:'math', name:'Middle School · Algebra', icon:'🔤', note:'Grades 6–8 · Order of operations · Expressions · Equations · Inequalities · Slope · Functions' };
  const CTR = { es:'Secundaria básica · Álgebra', hi:'माध्यमिक कक्षाएँ · बीजगणित', te:'మాధ్యమిక తరగతులు · బీజగణితం', ta:'நடுநிலை வகுப்புகள் · இயற்கணிதம்', kn:'ಮಾಧ್ಯಮಿಕ ತರಗತಿಗಳು · ಬೀಜಗಣಿತ' };
  if (!CATS.some(x => x.id === C.id)) { CATS.push(C); if (window.CATS_EN) CATS_EN[C.id] = C;
    LANGS.forEach(l => { const L = window.I18N && I18N[l]; if (!L) return; L.ui = L.ui || {}; L.ui.cats = L.ui.cats || {}; if (!L.ui.cats[C.id]) L.ui.cats[C.id] = [CTR[l], C.note]; }); }
  const G = (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, 'ms-alg', icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS);
  const w = s => () => [s, false];
  /* ---- moving pictures for the numeric rounds: drawn in the band y 270–400, where the row of icons used to be.
     They never depend on whether the answer is right; at time 0 (reduced motion) each picture is complete. ---- */
  const { rd, note, INK, SOFT, GRN, ORG, BLU, RED } = K, T = K2.T;
  const now = () => ANIM_NOW();
  const na = (t, m, ans, c, why, icon, line, scene) => rd(t, m, ans, c, why, (ctx, v, r) => { big(ctx, fmt(v), T(r.ctl.v.label), 200);
    ctx.save(); ctx.beginPath(); ctx.rect(30, 262, 900, 140); ctx.clip(); scene(ctx, v, now()); ctx.restore();
    if (line) { const x = line(v); note(ctx, x[0], 420, SOFT); } });
  // a phase that grows at a rate set by the slider (so a gliding slider never makes things jump)
  const integ = () => { let ph = 0, last = null; return (t, rate) => { if (last != null) { const dt = t - last; if (dt > 0 && dt < 0.25) ph += rate * dt; } last = t; return ph; }; };
  const cl = (v, a, b) => Math.max(a, Math.min(b, v)), fr = (t, p) => ((t % p) + p) % p / p, sm = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const L = (ctx, x1, y1, x2, y2, col, w = 3) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); };
  const D = (ctx, x, y, r, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, 7); ctx.fill(); };
  const R = (ctx, x, y, w, h, col, rad = 4, st) => { ctx.fillStyle = col; U.rr(ctx, x, y, w, h, rad); ctx.fill(); if (st) { ctx.strokeStyle = st; ctx.lineWidth = 2; ctx.stroke(); } };
  const wheel = (ctx, x, y, r, a) => { D(ctx, x, y, r, '#333'); D(ctx, x, y, r * 0.5, '#bbb'); L(ctx, x - Math.cos(a) * r * 0.45, y - Math.sin(a) * r * 0.45, x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.45, '#555', 2); };
  // a van facing right, standing on the ground at y; a = wheel turn
  const van = (ctx, x, y, col, a) => { R(ctx, x - 46, y - 42, 62, 32, col, 5, 'rgba(0,0,0,.25)'); R(ctx, x + 16, y - 32, 26, 22, col, 6, 'rgba(0,0,0,.25)'); R(ctx, x + 23, y - 29, 13, 10, '#cfe8ff', 3); wheel(ctx, x - 30, y - 8, 8, a); wheel(ctx, x + 26, y - 8, 8, a); };
  const road = (ctx, y) => { R(ctx, 30, y, 900, 24, '#8a8f99', 3); for (let x = 50; x < 930; x += 70) L(ctx, x, y + 12, x + 30, y + 12, '#fff', 3); };
  const clouds = (ctx, t) => [0, 1, 2].forEach(i => { const x = 10 + ((150 + i * 330 + t * (10 + i * 4)) % 980), y = 286 + i * 9; ctx.globalAlpha = 0.8; D(ctx, x, y, 12, '#fff'); D(ctx, x + 14, y - 5, 14, '#fff'); D(ctx, x + 30, y, 11, '#fff'); ctx.globalAlpha = 1; });
  // light pulses running along a path of points
  const pulses = (ctx, pts, t, per, n, col) => { const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
    const at = s => { let i = 0; while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; } const f = seg[i] ? cl(s / seg[i], 0, 1) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; };
    for (let k = 0; k < n; k++) { const p = fr(t / per + k / n, 1), s = p * tot, a = at(s), b = at(Math.max(0, s - 16)); ctx.globalAlpha = Math.min(1, (1 - p) / 0.08); L(ctx, b[0], b[1], a[0], a[1], col, 5); } ctx.globalAlpha = 1; };
  const PI = Math.PI;
  /* M18: a counter hops through the order: brackets, then × and ÷, then + and − */
  const sOrder = (ctx, v, t) => { const X = [330, 480, 630], lab = ['( )', '× ÷', '+ −'], u = fr(t + 0.4, 4.2) * 3, j = Math.floor(u), f = u - j, e = sm((f - 0.45) / 0.55), k = (j + 1) % 3;
    X.forEach((x, i) => { R(ctx, x - 52, 322, 104, 52, i === j && e < 0.5 ? '#fff3cf' : '#fff', 12, '#7b6aa8'); U.text(ctx, lab[i], x, 357, { align:'center', size:24, color:INK }); if (i < 2) U.arrow(ctx, x + 58, 348, x + 92, 348, SOFT, 2.5); });
    const bx = X[j] + (X[k] - X[j]) * e, by = 308 - (k ? 34 : 44) * Math.sin(PI * e); D(ctx, bx, by, 9, ORG); };
  /* M19: the taxi drives on; kilometre posts slide past */
  const sTaxi = () => { const P = integ(); return (ctx, v, t) => { const ph = P(t, 80); clouds(ctx, t * 0.5); R(ctx, 30, 374, 900, 24, '#8a8f99', 3);
    for (let k = 0; k < 15; k++) { const x = 30 + (((k * 70 - ph) % 1050) + 1050) % 1050; L(ctx, x, 386, x + 30, 386, '#fff', 3); }
    for (let k = 0; k < 6; k++) { const x = 30 + (((k * 175 - ph) % 1050) + 1050) % 1050; L(ctx, x, 374, x, 336, '#6b7280', 3); R(ctx, x - 9, 330, 18, 14, '#2f8f6b', 3); }
    van(ctx, 470, 374, '#f5c518', ph / 8); R(ctx, 446, 324, 22, 8, INK, 2); }; };
  /* M19, M24: a function machine: an input goes in, the gears turn, an output comes out */
  const gear = (ctx, x, y, r, a, col) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = col; for (let i = 0; i < 8; i++) { ctx.rotate(PI / 4); ctx.fillRect(-4, -r - 5, 8, 8); } ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, r * 0.35, 0, 7); ctx.fill(); ctx.restore(); };
  const sMachine = (ctx, v, t) => { const P = 4, tau = (t + 1) % P; L(ctx, 280, 352, 420, 352, '#9aa3b2', 4); L(ctx, 540, 352, 690, 352, '#9aa3b2', 4);
    if (tau < 1.6) { const x = 290 + 130 * sm(tau / 1.6); ctx.globalAlpha = Math.min(1, tau / 0.3); D(ctx, x, 336, 14, BLU); U.text(ctx, 'x', x, 342, { align:'center', size:16, color:'#fff' }); ctx.globalAlpha = 1; }
    if (tau > 2.2) { const p = (tau - 2.2) / 1.8, x = 548 + 130 * sm(p); ctx.globalAlpha = Math.min(1, (1 - p) / 0.15); R(ctx, x - 13, 323, 26, 26, GRN, 6); ctx.globalAlpha = 1; }
    R(ctx, 420, 292, 120, 92, '#3a2fb0', 14); gear(ctx, 462, 330, 16, t * 1.6, '#ffd54a'); gear(ctx, 499, 348, 13, -t * 1.6 * 16 / 13 + 0.3, '#f39c5a'); };
  /* M20: the area picture of 6 × 23 splits into 6 × 20 and 6 × 3 and joins again */
  const sSplit = (ctx, v, t) => { const g = 22 * (0.5 - 0.5 * Math.cos(t * 2 * PI / 4.5)), x0 = 250 - g / 2;
    R(ctx, x0, 304, 400, 72, '#9db8f0', 2, BLU); R(ctx, x0 + 400 + g, 304, 60, 72, '#f6c38f', 2, ORG); };
  /* M20: the two rectangles of the hall slide together along their equal side */
  const sHall = (ctx, v, t) => { const g = 24 * (0.5 + 0.5 * Math.cos(t * 2 * PI / 5)), y0 = 276 + (24 - g) / 2;
    R(ctx, 432, y0, 96, 60, '#9db8f0', 2, BLU); R(ctx, 432, y0 + 60 + g, 96, 36, '#f6c38f', 2, ORG); };
  /* M21, M25: a balance with the equation on its pans settles, level, because both sides are equal */
  const stack = (ctx, cx, base, it) => { let y = base; const bags = it.bags || 0, units = it.units || 0;
    if (it.emo) { it.emo.forEach((e, i) => U.text(ctx, e, cx - (it.emo.length - 1) * 14 + i * 28, base - 6, { align:'center', size:24 })); return; }
    const per = 12, rows = Math.ceil(units / per); for (let i = 0; i < units; i++) { const r = Math.floor(i / per), c = i % per, n = Math.min(per, units - r * per); R(ctx, cx - n * 5.5 + c * 11, base - 11 - r * 11, 10, 10, '#f0a24a', 1.5); }
    const bw = 30, bx = cx - (bags - 1) * (bw + 6) / 2, by = base - rows * 11 - 2; for (let i = 0; i < bags; i++) { const x = bx + i * (bw + 6); R(ctx, x - bw / 2, by - 30, bw, 30, '#8a6cd8', 10); L(ctx, x - 6, by - 32, x + 6, by - 32, '#5a3fb0', 3); U.text(ctx, it.lab || 'x', x, by - 9, { align:'center', size:15, color:'#fff' }); } };
  const sBalance = (left, right) => (ctx, v, t) => { const tau = t % 4.5, a = 0.07 * Math.exp(-0.5 * tau) * Math.sin(2 * PI * 0.8 * tau), c = Math.cos(a), s = Math.sin(a);
    R(ctx, 440, 388, 80, 10, '#6b7280', 4); L(ctx, 480, 296, 480, 390, '#6b7280', 6); L(ctx, 480 - 150 * c, 296 - 150 * s, 480 + 150 * c, 296 + 150 * s, '#a8742a', 7); D(ctx, 480, 296, 6, INK);
    [[-1, left], [1, right]].forEach(([d, it]) => { const ex = 480 + d * 150 * c, ey = 296 + d * 150 * s, py = ey + 72; L(ctx, ex, ey, ex - 62, py, SOFT, 1.5); L(ctx, ex, ey, ex + 62, py, SOFT, 1.5);
      ctx.fillStyle = '#9aa3b2'; ctx.beginPath(); ctx.moveTo(ex - 68, py); ctx.lineTo(ex + 68, py); ctx.lineTo(ex + 56, py + 8); ctx.lineTo(ex - 56, py + 8); ctx.closePath(); ctx.fill(); stack(ctx, ex, py, it); }); };
  /* M22: the lift rides up and down with its boxes (as many as the slider says) */
  const sLift = (ctx, v, t) => { const y = 300 + 24 * (0.5 - 0.5 * Math.cos(t * 2 * PI / 6)), n = Math.round(cl(v, 0, 21)); R(ctx, 414, 266, 132, 134, 'rgba(255,255,255,.5)', 6, '#9aa3b2'); L(ctx, 480, 262, 480, y, INK, 2);
    L(ctx, 540, 262, 540, 376 - (y - 300), INK, 1.5); R(ctx, 534, 376 - (y - 300), 12, 20, '#6b7280', 2); R(ctx, 426, y, 104, 70, '#e8eefc', 6, BLU);
    for (let i = 0; i < n; i++) R(ctx, 432 + (i % 7) * 13.5, y + 55 - Math.floor(i / 7) * 13, 12, 12, '#c08a4e', 2); };
  /* M22: coins drop into the money jar */
  const sCoins = (ctx, v, t) => { for (let i = 0; i < 3; i++) { const p = fr(t / 1.6 + i / 3, 1), y = 270 + p * p * 96; if (y < 352) { ctx.fillStyle = '#f5c518'; ctx.beginPath(); ctx.ellipse(470 + i * 10, y, 9, 9 * Math.abs(Math.cos(p * 6)) + 2, 0, 0, 2 * PI); ctx.fill(); ctx.strokeStyle = '#b8860b'; ctx.lineWidth = 1.5; ctx.stroke(); } }
    for (let i = 0; i < 7; i++) { ctx.fillStyle = '#f5c518'; ctx.beginPath(); ctx.ellipse(458 + (i % 4) * 15 + (i > 3 ? 7 : 0), 386 - (i > 3 ? 9 : 0), 9, 4, 0, 0, 2 * PI); ctx.fill(); }
    R(ctx, 436, 330, 88, 66, 'rgba(200,230,255,.45)', 12, '#7b9cc8'); R(ctx, 448, 322, 64, 10, '#7b9cc8', 3); };
  /* M23: a ball rolls down the ramp (rise 2, run 8), speeding up */
  const sRamp = (ctx, v, t) => { const x0 = 280, run = 400, rise = 100, P = 2.7, tau = (t + 0.5) % P; ctx.fillStyle = '#e9d8b8'; ctx.beginPath(); ctx.moveTo(x0, 392 - rise); ctx.lineTo(x0 + run, 392); ctx.lineTo(x0, 392); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#a8742a'; ctx.lineWidth = 2; ctx.stroke(); L(ctx, 240, 392, 860, 392, INK, 2);
    const T0 = 2, s = tau < T0 ? (tau / T0) ** 2 * Math.hypot(run, rise) : Math.hypot(run, rise) + (tau - T0) * 2 * Math.hypot(run, rise) / T0, L1 = Math.hypot(run, rise), nx = rise / L1, ny = run / L1;
    let x, y; if (s <= L1) { x = x0 + s * run / L1 - 12 * nx; y = 392 - rise + s * rise / L1 - 12 * ny; } else { x = x0 + run + (s - L1); y = 380; }
    ctx.globalAlpha = Math.min(1, tau / 0.3, (P - tau) / 0.3); D(ctx, x, y, 12, RED); const a = s / 12; L(ctx, x, y, x + 9 * Math.cos(a), y + 9 * Math.sin(a), '#fff', 2.5); ctx.globalAlpha = 1; };
  /* M23: a wheelchair rolls slowly up a gentle 1-in-12 ramp to the door */
  const sChair = (ctx, v, t) => { const x0 = 230, run = 540, rise = 45, P = 6.5, tau = (t + 1.5) % P, ang = Math.atan2(rise, run);
    ctx.fillStyle = '#e9d8b8'; ctx.beginPath(); ctx.moveTo(x0, 394); ctx.lineTo(x0 + run, 394 - rise); ctx.lineTo(x0 + run, 394); ctx.closePath(); ctx.fill(); R(ctx, x0 + run, 394 - rise, 90, rise, '#d8cdb3', 0); R(ctx, x0 + run + 30, 286, 44, 63, '#a8742a', 4); D(ctx, x0 + run + 64, 320, 3, '#ffd54a'); L(ctx, 200, 394, 900, 394, INK, 2);
    const d = 20 + 470 * Math.min(1, tau / 5.6), cx = x0 + d * Math.cos(ang), cy = 394 - d * Math.sin(ang); ctx.globalAlpha = Math.min(1, tau / 0.3, (P - tau) / 0.3); ctx.save(); ctx.translate(cx, cy); ctx.rotate(-ang);
    wheel(ctx, 0, -16, 16, d / 16); wheel(ctx, 20, -6, 6, d / 6); L(ctx, -4, -30, 18, -30, BLU, 4); L(ctx, -8, -52, -4, -30, BLU, 4); D(ctx, 2, -60, 8, '#f2c9a0'); L(ctx, 2, -52, 4, -32, ORG, 6); L(ctx, 4, -32, 18, -30, ORG, 5); ctx.restore(); ctx.globalAlpha = 1; };
  /* M23, M24, M25: straight-line graphs; a point travels along each line (axes without numbers) */
  const sGraph = (fs, xmax, ymax) => (ctx, v, t) => { const ox = 300, oy = 392, W = 360, H = 112, X = x => ox + x / xmax * W, Y = y => oy - y / ymax * H;
    U.arrow(ctx, ox, oy, ox + W + 24, oy, INK, 2.5); U.arrow(ctx, ox, oy, ox, oy - H - 16, INK, 2.5);
    fs.forEach(([f, col], i) => { L(ctx, X(0), Y(f(0)), X(xmax), Y(f(xmax)), col, 3); const u = fr(t / 5 + 0.3 + i * 0.37, 1), x = u * xmax; ctx.globalAlpha = Math.min(1, u / 0.06, (1 - u) / 0.06); D(ctx, X(x), Y(f(x)), 7, col); ctx.globalAlpha = 1; }); };
  /* M25: adding the two equations: the y and −y parts meet and cancel, leaving x and x */
  const sBars = (ctx, v, t) => { const tau = t % 4.8, s = tau < 3.4 ? sm((tau - 0.4) / 1.5) : 1 - sm((tau - 3.4) / 1.2), c = tau < 3.4 ? sm((tau - 2) / 1) : 1 - sm((tau - 3.4) / 1.2), y2 = 352 - 38 * s;
    const bar = (y, lab2, a) => { R(ctx, 380, y, 130, 34, '#9db8f0', 4, BLU); U.text(ctx, 'x', 445, y + 24, { align:'center', size:18, color:INK }); ctx.globalAlpha = a; R(ctx, 514, y, 76, 34, '#f6c38f', 4, ORG); U.text(ctx, lab2, 552, y + 24, { align:'center', size:18, color:INK }); ctx.globalAlpha = 1; };
    bar(280, 'y', 1 - 0.75 * c); bar(y2, '−y', 1 - 0.75 * c); U.text(ctx, '+', 352, (280 + y2) / 2 + 30, { align:'center', size:24, color:SOFT }); };
  const SCENE = { 'Multiply first': sOrder, 'Brackets change it': sOrder, 'Correct the bill': sOrder, 'Work out the fare': sTaxi(), 'Put the number in': sMachine,
    'Mental multiplication': sSplit, 'L-shaped hall': sHall,
    'One step: subtract': sBalance({ bags:1, units:7 }, { units:15 }), 'One step: divide': sBalance({ bags:3 }, { units:36 }), 'Two steps': sBalance({ bags:2, units:5 }, { units:21 }), 'Cover the cost': sBalance({ emo:['🎟️', '🎟️', '🎟️', '🪙'] }, { emo:['💵', '💵'] }),
    'Load the lift': sLift, 'Stay in budget': sCoins, 'How steep?': sRamp, 'Safe ramp': sChair, 'Steady cost': sGraph([[h => 20 * h + 50, BLU]], 8, 220),
    'Function machine': sMachine, 'Phone plan': sGraph([[m => 100 + 2 * m, GRN]], 300, 720),
    'Where the fares meet': sGraph([[d => 40 + 10 * d, '#f5a518'], [d => 20 + 12 * d, GRN]], 16, 220), 'Add the equations': sBars, 'Find the other one': sBalance({ bags:1, lab:'y', units:7 }, { units:10 }) };
  const num = (t, m, ans, c, why, icon, line) => SCENE[t] ? na(t, m, ans, c, why, icon, line, SCENE[t]) : K2.num(t, m, ans, c, why, icon, line);

  G('M18', 'msorder', '🧾', 'Bill Fixer', 'Arithmetic Expressions & Order of Operations',
    'Everyone must work an expression in the <b>same order</b> to get the same answer: <b>brackets first</b>, then <b>multiplication and division</b>, then <b>addition and subtraction</b>, working from left to right.',
    'brackets → × and ÷ → + and −      3 + 4 × 5 = 23      (3 + 4) × 5 = 35',
    'Do what is inside brackets first. Then multiply and divide. Add and subtract last.',
    'Type 3 + 4 × 5 into two different calculators or phones and see whether they agree.',
    [ num('Multiply first', 'A shopkeeper writes <b>3 + 4 × 5</b> on a bill. What is the correct value?', 23, [0, 50, 1, 'value'], 'Multiply first: 4 × 5 = 20. Then 3 + 20 = 23.', '🧾', w('3 + (4 × 5)')),
      num('Brackets change it', 'Now the bill says <b>(3 + 4) × 5</b>. What is the value?', 35, [0, 50, 1, 'value'], 'Brackets first: 3 + 4 = 7. Then 7 × 5 = 35.', '🧾', w('(3 + 4) × 5')),
      ch('What comes first?', 'In <b>20 − 2 × (3 + 1)</b>, which part must be worked out <b>first</b>?', ['20 − 2', '2 × 3', '3 + 1, inside the brackets', 'Just go from left to right'], 3, 'Brackets come first: 3 + 1 = 4. Then 2 × 4 = 8, and 20 − 8 = 12.'),
      num('Correct the bill', 'You buy <b>2 pens at 15 each</b> and <b>1 book at 40</b>, and get <b>10 off</b>. The bill is 2 × 15 + 40 − 10. What is the total?', 60, [0, 100, 5, 'bill total'], '2 × 15 = 30. Then 30 + 40 − 10 = 60.', '🖊️', w('2 × 15 + 40 − 10')) ]);

  G('M19', 'msexpr', '🚕', 'Taxi Formula', 'Algebraic Expressions with Letters',
    'A <b>letter</b> can stand for a number we do not know yet or that can change. An <b>expression</b> such as 30 + 12d is a recipe: put in a value for the letter and work it out. Writing 12d means 12 × d.',
    '12d means 12 × d      fare = 30 + 12d      perimeter of a rectangle = 2l + 2w',
    'Replace the letter with its number, then follow the order of operations.',
    'Write an expression for the cost of n notebooks at your local shop\'s price.',
    [ num('Work out the fare', 'A taxi charges <b>30</b> to start and <b>12</b> for each kilometre: fare = 30 + 12d. What is the fare for <b>d = 5 km</b>?', 90, [0, 200, 5, 'fare'], '30 + 12 × 5 = 30 + 60 = 90.', '🚕', w('30 + 12 × 5')),
      ch('Words to algebra', 'Which expression means "<b>5 more than twice a number n</b>"?', ['5n + 2', '2n + 5', '2(n + 5)', 'n + 7'], 2, 'Twice n is 2n, and 5 more than that is 2n + 5.'),
      num('Put the number in', 'What is the value of <b>3x + 4</b> when <b>x = 6</b>?', 22, [0, 50, 1, 'value'], '3 × 6 + 4 = 18 + 4 = 22.', '🔢', w('3 × 6 + 4')),
      ch('Fence formula', 'A rectangle has length <b>l</b> and width <b>w</b>. Which expression gives its <b>perimeter</b>?', ['l × w', 'l + w', '2lw', '2l + 2w'], 4, 'The perimeter goes round all four sides: l + w + l + w = 2l + 2w.') ]);

  G('M20', 'msdistrib', '🏛️', 'Hall Area', 'The Distributive Law & Expanding',
    'Multiplying a sum is the same as multiplying each part and adding: <b>a(b + c) = ab + ac</b>. This <b>distributive law</b> helps with mental maths, with the area of joined rectangles and with expanding or factoring algebra.',
    'a(b + c) = ab + ac      6 × 23 = 6 × 20 + 6 × 3      3x + 3y = 3(x + y)',
    'Split one number into easy parts, multiply each part, then add. To factor, take out what both terms share.',
    'Work out 7 × 98 in your head as 7 × 100 − 7 × 2.',
    [ num('Mental multiplication', 'Work out <b>6 × 23</b> by splitting it into <b>6 × 20 + 6 × 3</b>.', 138, [0, 200, 1, 'product'], '6 × 20 = 120 and 6 × 3 = 18. 120 + 18 = 138.', '🧠', w('120 + 18')),
      ch('Expand', 'Which expression is equal to <b>4(x + 3)</b>?', ['4x + 3', 'x + 12', '4x + 12', '7x'], 3, 'Multiply each part by 4: 4 × x + 4 × 3 = 4x + 12.'),
      num('L-shaped hall', 'An L-shaped hall is made of two rectangles: <b>8 m by 5 m</b> and <b>8 m by 3 m</b>. What is the total <b>area</b>?', 64, [0, 100, 1, 'area (m²)'], '8 × 5 + 8 × 3 = 8 × (5 + 3) = 8 × 8 = 64 m².', '🏛️', w('8 × 5 + 8 × 3 = 8 × (5 + 3)')),
      ch('Factor', 'Which expression is equal to <b>3x + 3y</b>?', ['3(x + y)', '3xy', '6xy', 'x(3 + y)'], 1, 'Both terms share a 3, so 3x + 3y = 3(x + y).') ]);

  G('M21', 'msequation', '🎟️', 'Ticket Seller', 'Solving One-variable Equations',
    'An <b>equation</b> says two things are equal. To find the unknown, <b>do the same thing to both sides</b> until the letter is alone: undo additions by subtracting and undo multiplications by dividing.',
    'x + a = b → x = b − a      ax = b → x = b ÷ a      ax + b = c → x = (c − b) ÷ a',
    'Keep the balance: whatever you do to one side, do to the other. Undo + and − first, then × and ÷.',
    'Make up an equation about your age and ask a friend to solve it.',
    [ num('One step: subtract', 'Solve <b>x + 7 = 15</b>.', 8, [0, 30, 1, 'x'], 'Subtract 7 from both sides: x = 15 − 7 = 8.', '⚖️', v => [v + ' + 7 = ' + (v + 7), v + 7 === 15]),
      num('One step: divide', 'Solve <b>3x = 36</b>.', 12, [0, 30, 1, 'x'], 'Divide both sides by 3: x = 36 ÷ 3 = 12.', '⚖️', v => ['3 × ' + v + ' = ' + 3 * v, 3 * v === 36]),
      num('Two steps', 'Solve <b>2x + 5 = 21</b>.', 8, [0, 30, 1, 'x'], 'Subtract 5: 2x = 16. Divide by 2: x = 8.', '⚖️', v => ['2 × ' + v + ' + 5 = ' + (2 * v + 5), 2 * v + 5 === 21]),
      num('Cover the cost', 'A school event costs <b>1500</b>. The class already has <b>300</b>. Tickets sell for <b>20</b> each: 20t + 300 = 1500. How many <b>tickets</b> must be sold?', 60, [0, 100, 5, 'tickets'], '20t = 1500 − 300 = 1200, so t = 1200 ÷ 20 = 60 tickets.', '🎟️', v => ['20 × ' + v + ' + 300 = ' + (20 * v + 300), 20 * v + 300 === 1500]) ]);

  G('M22', 'msinequal', '🛗', 'Lift Limit', 'Inequalities',
    'An <b>inequality</b> describes a limit instead of one exact value: <b>&lt;</b> less than, <b>&gt;</b> more than, <b>≤</b> at most, <b>≥</b> at least. It is solved like an equation, and the answer is a whole range of values.',
    '≤ at most      ≥ at least      x + 3 > 10 → x > 7      50n ≤ 600 → n ≤ 12',
    '"At most" and "no more than" mean ≤. "At least" means ≥. Solve as you would an equation.',
    'Find a sign with a limit (speed, weight, height) and write it as an inequality.',
    [ num('Load the lift', 'A lift can carry <b>at most 600 kg</b>. Each box weighs <b>50 kg</b>: 50n ≤ 600. What is the <b>largest number of boxes</b> it can carry?', 12, [0, 20, 1, 'boxes'], '600 ÷ 50 = 12, so n ≤ 12. Twelve boxes is the most.', '📦', v => ['50 × ' + v + ' = ' + 50 * v + ' kg', 50 * v === 600]),
      ch('Pass mark', 'A student needs <b>at least 40 marks</b> to pass. Which inequality shows this for marks m?', ['m < 40', 'm ≤ 40', 'm = 40', 'm ≥ 40'], 4, '"At least 40" means 40 or more: m ≥ 40.'),
      num('Stay in budget', 'You have <b>100</b> to spend and notebooks cost <b>15</b> each. What is the <b>largest number</b> of notebooks you can buy?', 6, [0, 10, 1, 'notebooks'], '6 notebooks cost 90, which fits. 7 would cost 105, which is too much.', '📓', v => ['15 × ' + v + ' = ' + 15 * v, false]),
      ch('Solve it', 'Which statement is the same as <b>x + 3 &gt; 10</b>?', ['x > 7', 'x < 7', 'x > 13', 'x = 7'], 1, 'Subtract 3 from both sides: x > 7.') ]);

  G('M23', 'msslope', '♿', 'Ramp Designer', 'Slope & Straight-line Graphs',
    'The <b>slope</b> of a line tells how steep it is: the <b>rise</b> (change up) divided by the <b>run</b> (change across). In the line <b>y = mx + c</b>, m is the slope and c is where the line starts on the y-axis.',
    'slope = rise ÷ run      run = rise ÷ slope      y = mx + c',
    'Divide the change going up by the change going across. In y = mx + c, the number in front of x is the slope.',
    'Measure the rise and run of a ramp or staircase near you and work out its slope.',
    [ num('How steep?', 'A ramp <b>rises 2 m</b> over a <b>run of 8 m</b>. What is its <b>slope</b>?', 0.25, [0, 1, 0.05, 'slope'], 'slope = rise ÷ run = 2 ÷ 8 = 0.25.', '📐', w('2 ÷ 8 = ?')),
      num('Safe ramp', 'A wheelchair ramp must have a slope of <b>1 in 12</b> (rise ÷ run = 1/12). The door is <b>0.5 m</b> above the ground. How long must the <b>run</b> be?', 6, [0, 12, 0.5, 'run (m)'], 'run = rise × 12 = 0.5 × 12 = 6 m.', '♿', v => ['0.5 ÷ ' + v + ' = ' + (v ? fmt(0.5 / v * 1000) / 1000 : '—') + '   (1/12 ≈ 0.083)', v === 6]),
      ch('Read the equation', 'What is the slope of the line <b>y = 3x + 2</b>?', ['2', '5', '3x', '3'], 4, 'In y = mx + c the slope is m, the number multiplying x. Here it is 3.'),
      num('Steady cost', 'Hiring a bicycle costs <b>50</b> to start plus <b>20 for each hour</b>: cost = 20h + 50. What is the cost for <b>4 hours</b>?', 130, [0, 200, 10, 'cost'], '20 × 4 + 50 = 80 + 50 = 130.', '🚲', w('20 × 4 + 50')) ]);

  G('M24', 'msfunction', '📱', 'Plan Picker', 'Functions: Tables, Rules & Graphs',
    'A <b>function</b> is a rule that gives <b>exactly one output for each input</b>. It can be shown as a rule, a table or a graph. If one input could give two different outputs, the rule is not a function.',
    'input → rule → one output      y = 2x + 1      table: 1 → 5, 2 → 10, 3 → 15 (rule × 5)',
    'Test the rule on every row of the table. A function never gives two answers for the same input.',
    'Make a table of the cost of 1, 2, 3 and 4 bus tickets and find the rule.',
    [ num('Function machine', 'A machine uses the rule <b>output = 2 × input + 1</b>. What comes out when <b>7</b> goes in?', 15, [0, 30, 1, 'output'], '2 × 7 + 1 = 15.', '⚙️', w('2 × 7 + 1')),
      ch('Find the rule', 'A table shows <b>1 → 5, 2 → 10, 3 → 15</b>. What is the rule?', ['Add 4', 'Multiply by 5', 'Add 5', 'Multiply by 4'], 2, 'Each output is 5 times the input. "Add 4" works only for the first row.'),
      ch('Not a function', 'Which of these is <b>not</b> a function?', ['Each student → their roll number', 'Each number → its double', 'Each person → all of their friends', 'Each day → its date'], 3, 'One person can have many friends, so one input gives many outputs. That is not a function.'),
      num('Phone plan', 'A phone plan costs <b>100</b> a month plus <b>2 for each minute</b>: cost = 100 + 2m. What is the bill for <b>150 minutes</b>?', 400, [0, 600, 10, 'cost'], '100 + 2 × 150 = 100 + 300 = 400.', '📱', w('100 + 2 × 150')) ]);

  G('M25', 'mssystem', '🚖', 'Taxi Rivals', 'Pairs of Simultaneous Equations',
    'Two equations with the same two unknowns can be solved <b>together</b>. Add or subtract the equations to remove one unknown, or set two expressions equal. On a graph, the answer is the point where the two lines <b>cross</b>.',
    'x + y = 10 and x − y = 4 → add: 2x = 14 → x = 7, y = 3      costs are equal where the two lines cross',
    'Add or subtract the two equations so that one letter disappears. Then put the answer back to find the other letter.',
    'Compare two real price plans and find the point where they cost the same.',
    [ num('Where the fares meet', 'Taxi A charges <b>40 + 10 for each km</b>. Taxi B charges <b>20 + 12 for each km</b>. At what <b>distance</b> do they cost the same?', 10, [0, 20, 1, 'distance (km)'], '40 + 10d = 20 + 12d, so 20 = 2d and d = 10 km. Both cost 140.', '🚖', v => ['A: ' + (40 + 10 * v) + '     B: ' + (20 + 12 * v), 40 + 10 * v === 20 + 12 * v]),
      num('Add the equations', '<b>x + y = 10</b> and <b>x − y = 4</b>. What is <b>x</b>?', 7, [0, 10, 1, 'x'], 'Add the two equations: 2x = 14, so x = 7.', '➕', w('(x + y) + (x − y) = 10 + 4')),
      num('Find the other one', 'With the same equations, <b>x + y = 10</b> and <b>x = 7</b>. What is <b>y</b>?', 3, [0, 10, 1, 'y'], '7 + y = 10, so y = 3. Check: 7 − 3 = 4.', '✔️', v => ['7 + ' + v + ' = ' + (7 + v) + '     7 − ' + v + ' = ' + (7 - v), v === 3]),
      ch('Pens and books', '<b>2 pens and 1 book</b> cost <b>50</b>. <b>1 pen and 1 book</b> cost <b>40</b>. How much is <b>one pen</b>?', ['5', '10', '15', '20'], 2, 'Subtract the second from the first: 1 pen = 50 − 40 = 10. Then a book is 30.') ]);
})();
