/* ================= HIGH SCHOOL · Physics · Oscillations (syllabus topic H18) =================
   Spring Lab: simple harmonic motion with springs, and a physical pendulum.
   Six rounds: displacement x = A sin ωt, speed at a position, springs in series, springs in parallel,
   spring–mass period, uniform rod swinging from one end. (The simple pendulum is the "shm" game.)
   Words drawn on the canvas go through TL(), so the pictures follow the chosen language. */
(() => {
  const K = window.MSK, K2 = window.MSK2; if (!K || !K2) return;
  const { game, rd, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch } = K2;
  const T = s => (window.TL ? TL(s) : s);
  const CH = 'High School Physics · Grade 11';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawing helpers (canvas 960 × 520; the value badge sits at x 700–920, y 90–186) ---- */
  const badge = (ctx, v, label) => { ctx.fillStyle = '#fff'; U.rr(ctx, 700, 90, 220, 96, 18); ctx.fill(); ctx.strokeStyle = '#7b5cff'; ctx.lineWidth = 3; ctx.stroke();
    U.text(ctx, fmt(v), 810, 148, { align:'center', size:36, color:VIO }); U.text(ctx, T(label), 810, 174, { align:'center', size:14, color:SOFT }); };
  const pic = (t, m, ans, c, why, draw) => rd(t, m, ans, c, why, (ctx, v, r) => { draw(ctx, v); badge(ctx, v, r.ctl.v.label); });
  const line = (ctx, a, b, c, d, col = INK, lw = 3, dash) => { ctx.strokeStyle = col; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); ctx.setLineDash([]); };
  const dot = (ctx, x, y, col, R = 7) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); };
  // a zig-zag spring from (x1, y1) to (x2, y2) with straight ends
  const spring = (ctx, x1, y1, x2, y2, col = '#5b6378', n = 10, wid = 12) => { const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, px = -uy, py = ux, e = Math.min(14, L * 0.12);
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + ux * e, y1 + uy * e);
    for (let i = 0; i < n; i++) { const s = e + (L - 2 * e) * (i + 0.5) / n, side = i % 2 ? -1 : 1; ctx.lineTo(x1 + ux * s + px * wid * side, y1 + uy * s + py * wid * side); }
    ctx.lineTo(x2 - ux * e, y2 - uy * e); ctx.lineTo(x2, y2); ctx.stroke(); };
  const block = (ctx, x, y, w, h, col, txt) => { ctx.fillStyle = col; U.rr(ctx, x, y, w, h, 8); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; U.rr(ctx, x, y, w, h, 8); ctx.stroke(); if (txt) U.text(ctx, txt, x + w / 2, y + h / 2 + 6, { align:'center', size:16, color:'#fff' }); };
  const wall = (ctx, x, y0, y1) => { ctx.fillStyle = '#cfc6e8'; ctx.fillRect(x - 22, y0, 22, y1 - y0); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; for (let y = y0; y < y1; y += 14) line(ctx, x - 22, y + 12, x - 8, y, '#7b6aa8', 2); line(ctx, x, y0, x, y1, INK, 3); };
  const ceiling = (ctx, x0, x1, y) => { ctx.fillStyle = '#cfc6e8'; ctx.fillRect(x0, y - 18, x1 - x0, 18); for (let x = x0; x < x1; x += 14) line(ctx, x, y, x + 12, y - 16, '#7b6aa8', 2); line(ctx, x0, y, x1, y, INK, 3); };
  const tnow = () => (typeof ANIM_NOW === 'function' ? ANIM_NOW() : 0);
  // a downward weight arrow whose dashes stream downwards (gravity pulling)
  const weight = (ctx, x, y, len, col = RED) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.setLineDash([6, 5]); ctx.lineDashOffset = -(tnow() * 22) % 11; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + len - 8); ctx.stroke(); ctx.restore();
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y + len + 2); ctx.lineTo(x - 7, y + len - 10); ctx.lineTo(x + 7, y + len - 10); ctx.closePath(); ctx.fill(); };
  // a horizontal spring–block track: mean position X0, scale s px per cm, amplitude A (cm), block at xcm
  const track = (ctx, X0, s, A, xcm, y = 380, lab = 'm') => { wall(ctx, 80, y - 70, y + 14); line(ctx, 80, y + 14, 660, y + 14, INK, 3);
    [[-A, '−A'], [0, '0'], [A, '+A']].forEach(([c, t]) => { const X = X0 + c * s; line(ctx, X, y - 92, X, y + 22, c ? RED : GRN, 2, [6, 6]); U.text(ctx, t, X, y + 44, { align:'center', size:18, color:c ? RED : GRN }); });
    U.text(ctx, T('mean position'), X0, y + 66, { align:'center', size:14, color:GRN });
    const bx = X0 + xcm * s; spring(ctx, 80, y - 26, bx - 30, y - 26, '#5b6378', 12, 11); block(ctx, bx - 30, y - 58, 60, 60, ORG, lab); return bx; };

  // four options on the left half, a picture on the right half
  const choices = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 110 + i * 84; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 40, y, 470, 66, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 66, y + 42, { size: s.length > 32 ? 16 : 20, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why); r._d = (ctx, v, rr, p) => { choices(ctx, opts, p.o); draw(ctx); }; return r; };

  /* round 1: x = A sin ωt, with an x–t graph above the track */
  const r1 = (ctx, v) => { const X0 = 370, s = 20; track(ctx, X0, s, 12, v);
    const gx = 90, gy = 190, gw = 540, amp = 60, Tp = 1.2; line(ctx, gx, gy, gx + gw + 10, gy, SOFT, 2); line(ctx, gx, gy - amp - 14, gx, gy + amp + 14, SOFT, 2);
    ctx.strokeStyle = BLU; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 200; i++) { const t = i / 200 * Tp, X = gx + t / Tp * gw, Y = gy - amp * Math.sin(2 * Math.PI * t / Tp); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke();
    const tx = gx + 0.1 / Tp * gw; line(ctx, tx, gy - amp - 10, tx, gy + amp + 10, ORG, 2, [5, 5]); U.text(ctx, 't = 0.1 s', tx + 6, gy + amp + 12, { size:14, color:ORG });
    U.text(ctx, '1.2 s', gx + gw, gy + 22, { align:'center', size:14, color:SOFT }); U.text(ctx, 'x = A sin ωt', gx + 10, gy - amp - 18, { size:16, color:BLU }); U.text(ctx, '+12', gx - 8, gy - amp + 5, { align:'right', size:13, color:SOFT }); U.text(ctx, '−12', gx - 8, gy + amp + 5, { align:'right', size:13, color:SOFT });
    const q = (tnow() / Tp) % 1; dot(ctx, gx + q * gw, gy - amp * Math.sin(2 * Math.PI * q), '#fff', 8); dot(ctx, gx + q * gw, gy - amp * Math.sin(2 * Math.PI * q), BLU, 5); };

  /* round 2: block held at x = 6 cm, the velocity arrow grows with the slider */
  const r2 = (ctx, v) => { const X0 = 370, s = 24, gx = X0 + 10 * s * Math.sin(4 * tnow()); ctx.save(); ctx.globalAlpha = 0.35; ctx.setLineDash([5, 4]); ctx.strokeStyle = ORG; ctx.lineWidth = 2; U.rr(ctx, gx - 30, 272, 60, 60, 8); ctx.stroke(); ctx.restore();
    const bx = track(ctx, X0, s, 10, 6, 330); const len = Math.min(300, v * 4);
    if (len > 2) U.arrow(ctx, bx, 220, bx - len, 220, BLU, 5); U.text(ctx, 'v', bx - len / 2, 206, { align:'center', size:20, color:BLU });
    U.text(ctx, 'x = 6 cm', bx, 262, { align:'center', size:15, color:INK });
    U.text(ctx, 'A = 10 cm   ω = 4 rad/s', 200, 470, { size:18, color:INK }); };

  /* round 3: two springs in series beside one spring of stiffness v, both holding 30 N */
  const S3 = 400; // px per metre of stretch
  const r3 = (ctx, v) => { ceiling(ctx, 120, 560, 100);
    const a = 100 + 90 + 30 / 300 * S3, b = a + 90 + 30 / 600 * S3; spring(ctx, 220, 100, 220, a, '#5b6378', 8); dot(ctx, 220, a, INK, 6); spring(ctx, 220, a, 220, b, BLU, 8); block(ctx, 190, b, 60, 50, ORG, '30 N'); weight(ctx, 262, b + 8, 36);
    U.text(ctx, '300 N/m', 240, (100 + a) / 2 + 5, { size:15, color:INK }); U.text(ctx, '600 N/m', 240, (a + b) / 2 + 5, { size:15, color:BLU });
    const e = Math.min(180, 30 / v * S3), c = 100 + 180 + e; spring(ctx, 440, 100, 440, c, GRN, 14); block(ctx, 410, c, 60, 50, ORG, '30 N'); weight(ctx, 482, c + 8, 36); U.text(ctx, 'k', 462, (100 + c) / 2 + 5, { size:20, color:GRN });
    line(ctx, 150, b, 520, b, SOFT, 2, [6, 6]); };

  /* round 4: two springs in parallel (right half) */
  const r4 = ctx => { const dy = 8 * Math.sin(tnow() * 2 * Math.PI / 1.1); ceiling(ctx, 600, 920, 110); spring(ctx, 690, 110, 690, 290 + dy, '#5b6378', 10); spring(ctx, 830, 110, 830, 290 + dy, BLU, 10);
    ctx.fillStyle = INK; ctx.fillRect(660, 290 + dy, 200, 12); line(ctx, 760, 302 + dy, 760, 330 + dy, INK, 3); block(ctx, 725, 330 + dy, 70, 56, ORG, 'm');
    U.text(ctx, '200 N/m', 676, 210, { align:'right', size:15, color:INK }); U.text(ctx, '300 N/m', 846, 210, { size:15, color:BLU });
    U.text(ctx, T('in parallel'), 760, 430, { align:'center', size:18, color:VIO }); };

  /* round 5: glider on an air track, its x–t graph uses the period on the slider */
  const r5 = (ctx, v) => { const y = 250, X0 = 360, now = tnow();
    const xcm = 6 * Math.sin(2 * Math.PI * now / Math.max(0.2, v)); wall(ctx, 80, y - 60, y + 14); ctx.fillStyle = '#e4ddf7'; ctx.fillRect(80, y + 2, 580, 12); line(ctx, 80, y + 14, 660, y + 14, INK, 3);
    const bx = X0 + xcm * 20; spring(ctx, 80, y - 22, bx - 40, y - 22, '#5b6378', 12, 10); block(ctx, bx - 40, y - 46, 80, 46, ORG, '0.5 kg'); U.text(ctx, '20 N/m', 150, y - 72, { align:'center', size:15, color:INK });
    const gx = 90, gy = 410, gw = 540, amp = 50; line(ctx, gx, gy, gx + gw + 10, gy, SOFT, 2); line(ctx, gx, gy - amp - 10, gx, gy + amp + 10, SOFT, 2);
    for (let k = 1; k <= 3; k++) { const X = gx + k / 3 * gw; line(ctx, X, gy - 6, X, gy + 6, SOFT, 2); U.text(ctx, k + ' s', X, gy + 26, { align:'center', size:13, color:SOFT }); }
    ctx.strokeStyle = BLU; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 300; i++) { const t = i / 300 * 3, X = gx + t / 3 * gw, Y = gy - amp * Math.sin(2 * Math.PI * t / Math.max(0.2, v)); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke();
    U.text(ctx, 't', gx + gw + 18, gy + 5, { size:16, color:SOFT }); U.text(ctx, 'π² = 10', 520, 330, { size:16, color:VIO }); };

  /* round 6: uniform rod pivoted at one end (right half) */
  const r6 = ctx => { const px = 720, py = 120, L = 300, a = 20 * Math.PI / 180, ex = px + L * Math.sin(a), ey = py + L * Math.cos(a), cx = (px + ex) / 2, cy = (py + ey) / 2;
    ctx.fillStyle = '#cfc6e8'; ctx.fillRect(640, 92, 160, 18); line(ctx, 640, 110, 800, 110, INK, 3); line(ctx, px, py, px, py + L + 20, SOFT, 2, [6, 6]);
    ctx.strokeStyle = '#a8742a'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(ex, ey); ctx.stroke(); ctx.lineCap = 'butt';
    weight(ctx, cx, cy, 58, '#7b6aa8'); dot(ctx, px, py, INK, 8); dot(ctx, cx, cy, RED, 8); U.text(ctx, 'G', cx + 14, cy + 4, { size:18, color:RED });
    ctx.strokeStyle = ORG; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px, py, 70, Math.PI / 2 - a, Math.PI / 2); ctx.stroke();
    U.text(ctx, 'L = 1.5 m', ex + 14, ey + 6, { size:16, color:INK }); U.text(ctx, 'd = L/2', cx + 26, cy + 32, { size:16, color:RED });
    U.text(ctx, 'I = mL²/3', 760, 470, { align:'center', size:18, color:VIO }); U.text(ctx, 'g = 10 m/s²   π² = 10', 760, 498, { align:'center', size:15, color:SOFT }); };

  /* ================= H18 · Simple harmonic motion: springs and the physical pendulum ================= */
  G('osc')('H18', 'hsshm', '🪀', 'Spring Lab', 'Simple Harmonic Motion: Springs & Physical Pendulum',
    'In <b>simple harmonic motion</b> the restoring force is proportional to the displacement (F = −kx), so the position follows <b>x = A sin ωt</b> with ω = 2π/T. The speed is <b>greatest at the mean position</b>, |v| = ω√(A² − x²), and zero at the turning points ±A. A mass on a spring has <b>T = 2π√(m/k)</b>, whatever the amplitude. Springs in <b>parallel</b> add, k = k₁ + k₂; springs in <b>series</b> give a softer spring, k = k₁k₂/(k₁ + k₂). A rigid body swinging about a pivot is a <b>physical pendulum</b> with T = 2π√(I/(mgd)).',
    'x = A sin ωt, ω = 2π/T      |v| = ω√(A² − x²)      T = 2π√(m/k)      series: k = k₁k₂/(k₁ + k₂)      parallel: k = k₁ + k₂      T = 2π√(I/(mgd))',
    'Find ω = 2π/T first. A stiffer spring or a lighter mass gives a shorter period. In parallel the springs share the load; in series they share the stretch.',
    'Hang a bunch of keys from a rubber band and time 10 bounces. Then hang them from two bands side by side, and from two bands end to end.',
    [ pic('Where is the glider?', 'A glider on a spring oscillates with amplitude <b>12 cm</b> and period <b>1.2 s</b>, passing the mean position at t = 0 while moving right, so x = A sin ωt. Slide the glider to where it is at <b>t = 0.1 s</b>.', 6, [-12, 12, 1, 'displacement x (cm)'],
        'ω = 2π/1.2 rad/s, so at t = 0.1 s the angle ωt = 2π × 0.1/1.2 = π/6 = 30°. x = 12 × sin 30° = 12 × 0.5 = 6 cm.', r1),
      pic('Speed check', 'A block on a spring oscillates with amplitude <b>10 cm</b> and ω = <b>4 rad/s</b>. How fast is it moving as it passes <b>x = 6 cm</b>?', 32, [0, 60, 1, 'speed (cm/s)'],
        '|v| = ω√(A² − x²) = 4 × √(100 − 36) = 4 × 8 = 32 cm/s. It is fastest at the mean position, 4 × 10 = 40 cm/s, and stops at ±10 cm.', r2),
      pic('Springs in series', 'Springs of <b>300 N/m</b> and <b>600 N/m</b> are hooked end to end and hold a <b>30 N</b> weight. Set the stiffness k of the single spring so that it stretches exactly as much as the pair.', 200, [50, 600, 10, 'spring constant k (N/m)'],
        'k = k₁k₂/(k₁ + k₂) = (300 × 600)/(300 + 600) = 180000/900 = 200 N/m. Both stretch 30 ÷ 200 = 0.15 m: the pair is softer than either spring.', r3),
      chp('Springs in parallel', 'Two springs, <b>200 N/m</b> and <b>300 N/m</b>, hang side by side and share one load. What is the spring constant of the <b>single spring</b> that could replace them?', ['120 N/m', '500 N/m', '250 N/m', '100 N/m'], 2,
        'Side by side, both springs stretch the same amount and their forces add, so k = 200 + 300 = 500 N/m. 120 N/m would be the answer for the springs in series.', r4),
      pic('Air-track period', 'A <b>0.5 kg</b> glider on an air track is joined to a spring of <b>20 N/m</b>. What is its period T = 2π√(m/k)? Take <b>π² = 10</b>.', 1, [0.2, 4, 0.1, 'period T (s)'],
        'T² = 4π² × m/k = 4 × 10 × 0.5/20 = 1, so T = 1 s. Only the mass and the spring decide the period, not how far the glider is pulled.', r5),
      chp('Swinging rod', 'A uniform rod <b>1.5 m</b> long swings about a pivot at one end. Use T = 2π√(I/(mgd)) with I = mL²/3 and d = L/2. What is its period? Take <b>g = 10 m/s²</b> and <b>π² = 10</b>.', ['√6 ≈ 2.45 s', '1 s', '2 s', '√3 ≈ 1.73 s'], 3,
        'I/(md) = (L²/3)/(L/2) = 2L/3 = 1 m, so T = 2π√(1/10) = √(4π²/10) = √4 = 2 s. A simple pendulum 1.5 m long would give √6 ≈ 2.45 s.', r6) ]);
})();
