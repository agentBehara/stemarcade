/* ================= HIGH SCHOOL · Maths · Errors and approximations with differentials (syllabus topic H41) =================
   Square root and cube root by the tangent line (dy = f'(x) dx), percentage error in the area of a circle,
   percentage error in the volume of a sphere, absolute error in the area of a square plot, and the error in the
   period of a pendulum. Six rounds (slider answer or four-way choice), placed in the Calculus section.
   Topic notes come from topics-hserr.js. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Maths · Applications of Derivatives';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawing helpers ---- */
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const txt = (ctx, s, x, y, col = INK, size = 17, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const f2 = v => (Math.round(v * 100) / 100).toFixed(2);
  // a four-way choice with a picture on the left and narrower option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 560, y, 360, 72, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i] + '    ' + T(o), 590, y + 46, { size:24, color:on ? '#fff' : INK }); }); };
    return r; };
  const arrowHead = (ctx, x, y, dx, dy, col) => { const a = Math.atan2(dy, dx); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 11 * Math.cos(a - 0.4), y - 11 * Math.sin(a - 0.4)); ctx.lineTo(x - 11 * Math.cos(a + 0.4), y - 11 * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill(); };
  const arrow = (ctx, x1, y1, x2, y2, col, lw = 2) => { line(ctx, x1, y1, x2, y2, col, lw); arrowHead(ctx, x2, y2, x2 - x1, y2 - y1, col); };
  const darrow = (ctx, x1, y1, x2, y2, col, lw = 2) => { line(ctx, x1, y1, x2, y2, col, lw); arrowHead(ctx, x2, y2, x2 - x1, y2 - y1, col); arrowHead(ctx, x1, y1, x1 - x2, y1 - y2, col); };

  // R1: y = √x with its tangent at x = 25 (small graph) and a magnified window near the point; the slider is the estimate at x = 25.2
  const sqrtPic = (ctx, v) => {
    // small overview graph, x from 0 to 50
    const L = 50, R = 330, B = 470, Tp = 200, X = x => L + x / 50 * (R - L), Y = y => B - y / 8 * (B - Tp);
    ctx.fillStyle = '#fbfaff'; ctx.fillRect(L - 10, Tp - 14, R - L + 24, B - Tp + 24);
    line(ctx, L, B, R + 6, B, SOFT, 2); line(ctx, L, B, L, Tp - 8, SOFT, 2);
    ctx.strokeStyle = BLU; ctx.lineWidth = 3; ctx.beginPath(); for (let x = 0; x <= 50; x += 0.5) { const p = [X(x), Y(Math.sqrt(x))]; x ? ctx.lineTo(...p) : ctx.moveTo(...p); } ctx.stroke();
    ctx.strokeStyle = ORG; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(X(4), Y(5 + (4 - 25) / 10)); ctx.lineTo(X(50), Y(5 + 25 / 10)); ctx.stroke();
    if (now() > 0) { const xt = 4 + 42 * (1 - Math.cos(now() * Math.PI * 2 / 8)) / 2; dot(ctx, X(xt), Y(Math.sqrt(xt)), '#8fb0ff', 5); }
    dot(ctx, X(25), Y(5), INK, 6); ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.strokeRect(X(25) - 16, Y(5) - 14, 32, 28);
    line(ctx, X(25) + 16, Y(5) - 14, 400, 228, '#b9aedb', 1.5); line(ctx, X(25) + 16, Y(5) + 14, 400, 470, '#b9aedb', 1.5);
    txt(ctx, 'y = √x', X(36), Y(Math.sqrt(36)) + 26, BLU, 17); txt(ctx, '25', X(25), B + 20, SOFT, 14, 'center'); txt(ctx, T('tangent'), X(44), Y(5 + 19 / 10) - 14, ORG, 15, 'center');
    // magnified window: x 24.9 … 25.3, y 4.96 … 5.06
    const l = 400, r = 660, b = 470, t = 228, x0 = 24.9, x1 = 25.3, y0 = 4.96, y1 = 5.06, MX = x => l + (x - x0) / (x1 - x0) * (r - l), MY = y => b - (y - y0) / (y1 - y0) * (b - t);
    ctx.fillStyle = '#fff'; ctx.fillRect(l, t, r - l, b - t); ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.strokeRect(l, t, r - l, b - t);
    txt(ctx, T('magnified'), (l + r) / 2, t - 10, VIO, 15, 'center');
    ctx.save(); ctx.beginPath(); ctx.rect(l, t, r - l, b - t); ctx.clip();
    ctx.strokeStyle = BLU; ctx.lineWidth = 3; ctx.beginPath(); for (let x = x0; x <= x1 + 1e-9; x += 0.005) ctx.lineTo(MX(x), MY(Math.sqrt(x))); ctx.stroke();
    ctx.strokeStyle = ORG; ctx.lineWidth = 2; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.moveTo(MX(x0), MY(5 + (x0 - 25) / 10)); ctx.lineTo(MX(x1), MY(5 + (x1 - 25) / 10)); ctx.stroke(); ctx.setLineDash([]);
    // dx and dy
    line(ctx, MX(25), MY(5), MX(25.2), MY(5), GRN, 2.5); line(ctx, MX(25.2), MY(5), MX(25.2), MY(5.02), GRN, 2.5);
    line(ctx, MX(25.2), t, MX(25.2), b, '#cfd6ea', 1.5);
    dot(ctx, MX(25), MY(5), INK, 6);
    const yv = Math.max(y0, Math.min(y1, v));
    dot(ctx, MX(25.2), MY(yv), VIO, 8); ctx.restore();
    txt(ctx, 'dx = 0.2', (MX(25) + MX(25.2)) / 2, MY(5) + 22, GRN, 15, 'center'); txt(ctx, 'dy', MX(25.2) + 8, MY(5.01) + 5, GRN, 15);
    txt(ctx, '(25, 5)', MX(25) - 6, MY(5) - 12, INK, 14, 'right'); txt(ctx, '25.2', MX(25.2), b + 20, SOFT, 14, 'center');
    if (v > y1) txt(ctx, '▲', MX(25.2), t + 18, RED, 16, 'center'); if (v < y0) txt(ctx, '▼', MX(25.2), b - 6, RED, 16, 'center');
    txt(ctx, T('your estimate') + ': √25.2 ≈ ' + f2(v), 690, 270, INK, 19);
    txt(ctx, T('slope at x = 25') + ': 1 ÷ (2√25)', 690, 310, SOFT, 16);
    txt(ctx, T('move the dot onto the tangent'), 530, 512, SOFT, 16, 'center'); };

  // R2: an ice cube whose edge grows with the slider (growth magnified); the live volume is checked against 27.27 cm³
  const cubePic = (ctx, v) => { const s = 160 + (v - 3) * 400, ox = 120, oy = 430, d = s * 0.45;
    // reference cube of edge 3 cm (dashed)
    const s0 = 160, d0 = s0 * 0.45, face = (S, D) => [[ox, oy], [ox + S, oy], [ox + S, oy - S], [ox, oy - S], [ox + D, oy - S - D * 0.6], [ox + S + D, oy - S - D * 0.6], [ox + S + D, oy - D * 0.6]];
    const p = face(s, d), q = face(s0, d0);
    ctx.fillStyle = 'rgba(160,210,255,.55)'; ctx.fillRect(ox, oy - s, s, s);
    ctx.fillStyle = 'rgba(120,180,240,.55)'; ctx.beginPath(); [p[1], p[6], p[5], p[2]].forEach((pt, i) => i ? ctx.lineTo(...pt) : ctx.moveTo(...pt)); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(210,235,255,.8)'; ctx.beginPath(); [p[3], p[2], p[5], p[4]].forEach((pt, i) => i ? ctx.lineTo(...pt) : ctx.moveTo(...pt)); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = BLU; ctx.lineWidth = 2.5; ctx.beginPath(); [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 2], [5, 6], [6, 1]].forEach(([a, b]) => { ctx.moveTo(...p[a]); ctx.lineTo(...p[b]); }); ctx.stroke();
    ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 1.5; ctx.setLineDash([6, 5]); ctx.beginPath(); [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 2], [5, 6], [6, 1]].forEach(([a, b]) => { ctx.moveTo(...q[a]); ctx.lineTo(...q[b]); }); ctx.stroke(); ctx.setLineDash([]);
    if (now() > 0) for (let k = 0; k < 4; k++) { const u = (now() * 0.25 + k / 4) % 1, x = ox + d * 0.5 + s * (0.2 + 0.2 * k) + 8 * Math.sin(now() * 1.5 + k * 2), y = oy - s - d * 0.3 - 60 * u;
      if (y > 70) { ctx.fillStyle = 'rgba(190,215,240,' + (0.5 * Math.min(1, u * 5) * (1 - u)) + ')'; ctx.beginPath(); ctx.arc(x, y, 7 + 8 * u, 0, 7); ctx.fill(); } }
    darrow(ctx, ox, oy + 22, ox + s, oy + 22, ORG); txt(ctx, T('edge') + ' = ' + f2(v) + ' cm', ox + s / 2, oy + 48, ORG, 18, 'center');
    txt(ctx, T('dashed: 3 cm cube, 27 cm³'), 500, 470, '#7b6aa8', 15);
    txt(ctx, T('growth magnified'), 500, 494, SOFT, 14);
    const V = v * v * v;
    txt(ctx, f2(v) + '³ = ' + V.toFixed(2) + ' cm³', 690, 260, INK, 22);
    txt(ctx, T('target') + ': 27.27 cm³', 690, 296, ORG, 18);
    txt(ctx, 'y = ∛x,   dy = dx ÷ (3x^(2/3))', 690, 340, SOFT, 15); };

  // R3: a circular metal plate with a measuring tape along its radius
  const platePic = ctx => { const cx = 250, cy = 280, R = 150;
    const g = ctx.createRadialGradient(cx - 50, cy - 60, 20, cx, cy, R); g.addColorStop(0, '#f4f6fb'); g.addColorStop(1, '#a9b3c6');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill(); ctx.strokeStyle = '#6b7488'; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = 'rgba(90,100,130,.25)'; ctx.lineWidth = 1; for (let k = 1; k < 5; k++) { ctx.beginPath(); ctx.arc(cx, cy, R * k / 5, 0, 7); ctx.stroke(); }
    // tape from the centre to the rim (it swings slowly about the centre)
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(0.25 * Math.sin(now() * 0.6)); ctx.translate(-cx, -cy);
    ctx.fillStyle = '#ffd84d'; ctx.fillRect(cx, cy - 14, R + 30, 28); ctx.strokeStyle = '#b08a00'; ctx.lineWidth = 1.5; ctx.strokeRect(cx, cy - 14, R + 30, 28);
    for (let i = 0; i <= 18; i++) { const x = cx + i * (R + 30) / 18; line(ctx, x, cy - 14, x, cy - (i % 2 ? 6 : 1), '#6b5200', 1.5); }
    ctx.fillStyle = '#e0b400'; U.rr(ctx, cx + R + 22, cy - 24, 52, 48, 8); ctx.fill(); ctx.strokeStyle = '#8a6c00'; ctx.stroke();
    ctx.restore(); dot(ctx, cx, cy, INK, 6); txt(ctx, 'r', cx + R / 2, cy - 22, INK, 22, 'center');
    txt(ctx, 'A = πr²', cx, cy + R + 44, VIO, 22, 'center');
    txt(ctx, T('error in r') + ': 1%', cx, 112, ORG, 19, 'center'); };

  // R4: a steel ball bearing; the outer shell shows a 2% larger radius (magnified) and the bar shows the chosen volume error
  const ballPic = (ctx, v) => { const cx = 230, cy = 290, R = 140, Rx = R * 1.08;
    ctx.fillStyle = 'rgba(227,119,44,.25)'; ctx.beginPath(); ctx.arc(cx, cy, Rx, 0, 7); ctx.fill(); ctx.strokeStyle = ORG; ctx.setLineDash([6, 5]); ctx.lineDashOffset = -now() * 12; ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    const g = ctx.createRadialGradient(cx - 50, cy - 55, 12, cx, cy, R); g.addColorStop(0, '#ffffff'); g.addColorStop(0.4, '#b9c2d3'); g.addColorStop(1, '#5d6678');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    { const a = -now() * 0.5; line(ctx, cx, cy, cx + R * Math.cos(a), cy + R * Math.sin(a), INK, 2.5); dot(ctx, cx, cy, INK, 5); txt(ctx, 'r', cx + R / 2 * Math.cos(a) + 12 * Math.sin(a), cy + R / 2 * Math.sin(a) - 12 * Math.cos(a) + 6, INK, 22, 'center'); }
    txt(ctx, '+2%', cx + Rx * 0.72, cy - Rx * 0.72 - 6, ORG, 18); txt(ctx, 'V = (4/3)πr³', cx, cy + Rx + 38, VIO, 20, 'center');
    // bars: radius error 2% and volume error v%
    const bx = 470, bw = 420, sc = bw / 20;
    [[T('radius error'), 2, ORG, 270], [T('volume error'), v, BLU, 360]].forEach(([lab, val, col, y]) => { txt(ctx, lab, bx, y - 12, col, 16);
      ctx.fillStyle = '#fff'; ctx.fillRect(bx, y, bw, 30); ctx.fillStyle = col; ctx.fillRect(bx, y, Math.max(0, Math.min(20, val)) * sc, 30); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.strokeRect(bx, y, bw, 30);
      txt(ctx, fmt(val) + '%', bx + Math.min(20, val) * sc + 8, y + 22, col, 16); });
    for (let k = 0; k <= 20; k += 2) { line(ctx, bx + k * sc, 398, bx + k * sc, 406, SOFT, 1.5); txt(ctx, String(k), bx + k * sc, 424, SOFT, 12, 'center'); }
    const n = v / 2; txt(ctx, '= ' + fmt(n) + ' × ' + T('radius error'), bx, 460, SOFT, 17); };

  // R5: a 20 m square plot; the two thin strips (2 × 20 m × 0.1 m) are drawn much thicker than they are
  const plotPic = (ctx, v) => { const x0 = 90, y0 = 150, S = 280, e = 22;
    ctx.fillStyle = '#cfe9c4'; ctx.fillRect(x0, y0, S, S); ctx.strokeStyle = GRN; ctx.lineWidth = 3; ctx.strokeRect(x0, y0, S, S);
    for (let i = 1; i < 7; i++) { line(ctx, x0 + i * S / 7, y0 + 6, x0 + i * S / 7, y0 + S - 6, 'rgba(47,143,107,.25)', 1); }
    ctx.fillStyle = 'rgba(227,119,44,.55)'; ctx.fillRect(x0 + S, y0, e, S); ctx.fillRect(x0, y0 - e, S, e);
    ctx.fillStyle = 'rgba(192,57,43,.35)'; ctx.fillRect(x0 + S, y0 - e, e, e);
    ctx.strokeStyle = ORG; ctx.lineWidth = 2; ctx.setLineDash([8, 6]); ctx.lineDashOffset = -now() * 14; ctx.strokeRect(x0 + S, y0, e, S); ctx.strokeRect(x0, y0 - e, S, e); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    txt(ctx, 'x² = 400 m²', x0 + S / 2, y0 + S / 2 + 8, GRN, 22, 'center');
    darrow(ctx, x0, y0 + S + 22, x0 + S, y0 + S + 22, INK); txt(ctx, '20 m', x0 + S / 2, y0 + S + 48, INK, 18, 'center');
    txt(ctx, '20 m × 0.1 m', x0 + S / 2, y0 - e - 10, ORG, 16, 'center'); txt(ctx, 'dx = 0.1 m', x0 + S + e + 10, y0 + S / 2, ORG, 16);
    txt(ctx, T('corner ignored'), x0 + S + e + 10, y0 - e - 4, RED, 14);
    txt(ctx, T('strips drawn thicker'), x0, 496, SOFT, 14);
    txt(ctx, T('area') + ' = 400 ± ' + fmt(v) + ' m²', 620, 262, INK, 21);
    txt(ctx, T('true area: 19.9² to 20.1²'), 620, 300, SOFT, 16); };

  // R6: a pendulum clock: length l, period T
  const pendPic = ctx => { const px = 260, py = 110, l = 260, a = 0.3, th = a * Math.cos(now() * Math.PI * 2 / 2.4);
    ctx.fillStyle = '#8a6a4a'; ctx.fillRect(150, 92, 220, 18); line(ctx, px, py, px, py + l + 20, '#cfd6ea', 1.5);
    const bx = px + l * Math.sin(th), by = py + l * Math.cos(th), cx2 = px - l * Math.sin(a), cy2 = py + l * Math.cos(a);
    ctx.globalAlpha = 0.3; line(ctx, px, py, cx2, cy2, INK, 2); dot(ctx, cx2, cy2, ORG, 22); ctx.globalAlpha = 1;
    line(ctx, px, py, bx, by, INK, 2.5); dot(ctx, bx, by, ORG, 22);
    ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.arc(px, py, l, Math.PI / 2 - a, Math.PI / 2 + a); ctx.stroke(); ctx.setLineDash([]);
    txt(ctx, 'l', (px + bx) / 2 + 12, (py + by) / 2, INK, 24);
    if (now() > 0) { ctx.globalAlpha = 0.3; const rx = px + l * Math.sin(a), ry = py + l * Math.cos(a); line(ctx, px, py, rx, ry, INK, 2); dot(ctx, rx, ry, ORG, 22); ctx.globalAlpha = 1; }
    txt(ctx, T('error in l') + ': 2%', px, 450, ORG, 19, 'center'); txt(ctx, 'T = 2π√(l/g)', px, 486, VIO, 22, 'center'); };

  /* ================= H41 · Errors and approximations ================= */
  G('m-calc')('H41', 'hserr', '📏', 'Quick Estimate', 'Errors & Approximations with Differentials',
    'Near a point, a smooth curve is almost the same as its <b>tangent line</b>. So a small change dx in x changes y by about <b>dy = f′(x) dx</b>, and f(x + dx) ≈ f(x) + f′(x) dx. This gives quick estimates such as √25.2 or ∛27.27 without a calculator. The same idea measures errors: dx is the <b>absolute error</b>, dx ÷ x is the <b>relative error</b> and 100 × dx ÷ x is the <b>percentage error</b>. For a power y = xⁿ, the relative error in y is n times the relative error in x, so squaring doubles a percentage error and cubing triples it.',
    'dy = f′(x) dx      f(x + dx) ≈ f(x) + f′(x) dx      d(√x) = dx ÷ (2√x)      relative error = dx ÷ x      y = xⁿ ⇒ dy/y = n · dx/x',
    'Pick a nearby x where f(x) is easy (a perfect square or cube), find dx, then add dy = f′(x) dx. For percentage errors with powers, multiply by the power.',
    'Estimate √50 from √49 = 7 with dy = dx ÷ (2√x), then check with a calculator. How close did you get?',
    [ pic('Square root by tangent', 'Use the tangent to <b>y = √x</b> at <b>x = 25</b> to estimate <b>√25.2</b>, with dy = dx ÷ (2√x). Set your estimate.', 5.02, [4.9, 5.2, 0.01, 'estimate of √25.2', 5],
        'Here x = 25 and dx = 0.2, so dy = 0.2 ÷ (2 × 5) = 0.02 and √25.2 ≈ 5 + 0.02 = 5.02. A calculator gives 5.01996, so the tangent is very close.', sqrtPic),
      pic('Ice cube edge', 'An ice cube has a volume of <b>27.27 cm³</b>. Start from 3³ = 27 and use <b>dy = dx ÷ (3x^(2/3))</b> with y = ∛x to estimate its edge <b>∛27.27</b>, in cm.', 3.01, [2.9, 3.2, 0.01, 'edge (cm)', 3],
        'Here x = 27 and dx = 0.27. Since 27^(2/3) = 9, dy = 0.27 ÷ (3 × 9) = 0.01, so the edge is about 3 + 0.01 = 3.01 cm.', cubePic),
      chp('Plate area', 'The radius of a circular metal plate is measured with a tape, with an error of <b>1%</b>. What is the approximate <b>percentage error in its area</b> A = πr²?', ['1%', '2%', '3.14%', '0.5%'], 2,
        'dA ÷ A = 2πr dr ÷ πr² = 2 × (dr ÷ r), so a 1% error in r gives about 2% error in the area. π cancels out.', platePic),
      pic('Ball bearing', 'The radius of a steel ball bearing is measured with an error of <b>2%</b>. Using V = (4/3)πr³, what is the approximate <b>percentage error in its volume</b>?', 6, [0, 20, 1, 'volume error (%)'],
        'dV ÷ V = 4πr² dr ÷ ((4/3)πr³) = 3 × (dr ÷ r) = 3 × 2% = 6%.', ballPic),
      pic('Square plot', 'A square plot is measured as <b>20 m</b> on each side, with a possible error of <b>0.1 m</b>. Use <b>dA = 2x dx</b> to find the approximate error in its area, in m².', 4, [0, 10, 0.5, 'area error (m²)'],
        'A = x², so dA = 2 × 20 × 0.1 = 4 m², and the area is 400 ± 4 m². The tiny corner 0.1 × 0.1 = 0.01 m² is left out.', plotPic),
      chp('Pendulum clock', 'A pendulum has period <b>T = 2π√(l/g)</b>. Its length l is measured with an error of <b>2%</b>. What is the approximate <b>percentage error in T</b>?', ['4%', '2%', '1%', '0.5%'], 3,
        'T grows as l^(1/2), so dT ÷ T = ½ × (dl ÷ l) = ½ × 2% = 1%. The constants 2π and g do not change the percentage.', pendPic) ]);
})();
