/* ================= HIGH SCHOOL · Maths · De Moivre's theorem and roots of unity (syllabus topic H39) =================
   Powers of cos θ + i sin θ, powers of 1 + i and √3 + i through modulus and argument, cube roots of unity,
   the angle between neighbouring nth roots (a regular polygon / star designer), and the sum and product of all nth roots.
   Six rounds (slider answer or four-way choice), placed in the Algebra section next to hscomplex. Topic notes come from topics-hsdemoivre.js. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Class 12 · De Moivre\'s Theorem';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawing helpers ---- */
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const D = Math.PI / 180;
  const txt = (ctx, s, x, y, col = INK, size = 17, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  // a four-way choice with a picture on the left and narrower option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 540, y, 380, 72, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i] + '    ' + T(o), 568, y + 46, { size:24, color:on ? '#fff' : INK }); }); };
    return r; };
  // Argand axes centred at (ox, oy) with half-width w and half-height h, labelled Re and Im
  const plane = (ctx, ox, oy, w, h) => { line(ctx, ox - w, oy, ox + w, oy, SOFT, 2); line(ctx, ox, oy + h, ox, oy - h, SOFT, 2);
    txt(ctx, 'Re', ox + w - 4, oy - 10, SOFT, 15, 'right'); txt(ctx, 'Im', ox - 10, oy - h + 14, SOFT, 15, 'right'); };
  const ring = (ctx, ox, oy, R, col = '#7b6aa8', lw = 2, dash) => { ctx.strokeStyle = col; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(ox, oy, R, 0, 7); ctx.stroke(); ctx.setLineDash([]); };
  // an arrow from (x1, y1) to (x2, y2)
  const arrow = (ctx, x1, y1, x2, y2, col, lw = 4) => { line(ctx, x1, y1, x2, y2, col, lw); const a = Math.atan2(y2 - y1, x2 - x1), s = 9 + lw;
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - s * Math.cos(a - 0.4), y2 - s * Math.sin(a - 0.4)); ctx.lineTo(x2 - s * Math.cos(a + 0.4), y2 - s * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill(); };
  // the point at angle deg (degrees) and distance r from (ox, oy), with the y axis pointing up
  const at = (ox, oy, r, deg) => [ox + r * Math.cos(deg * D), oy - r * Math.sin(deg * D)];
  // an angle arc from 0 to deg
  const arc = (ctx, ox, oy, r, deg, col, lw = 2) => { if (Math.abs(deg) < 0.5) return; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(ox, oy, r, 0, -deg * D, deg > 0); ctx.stroke(); };
  // regular polygon through the n roots of unity (every `skip`-th vertex joined: skip 1 = polygon, 2 = star)
  const poly = (ctx, ox, oy, R, n, skip, col, lw, fill) => { if (n < 2) return; const g = gcd(n, skip), per = n / g;
    for (let s = 0; s < g; s++) { ctx.beginPath(); for (let j = 0; j <= per; j++) { const [x, y] = at(ox, oy, R, 360 * ((s + j * skip) % n) / n); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); } };
  const gcd = (a, b) => b ? gcd(b, a % b) : a;

  // R1: z = cos 40° + i sin 40° on the unit circle, its first powers as faint ghosts, and the slider arrow at θ
  const turn = (ctx, v) => { const ox = 300, oy = 290, R = 165; plane(ctx, ox, oy, 230, 200); ring(ctx, ox, oy, R);
    [[2, 'z²']].forEach(([k, s]) => { const [x, y] = at(ox, oy, R, 40 * k); line(ctx, ox, oy, x, y, '#c7b8ff', 2); dot(ctx, x, y, '#b9a6ff', 6); const [lx, ly] = at(ox, oy, R + 24, 40 * k); txt(ctx, s, lx, ly + 6, '#8f7ad6', 16, 'center'); });
    if (now() > 0) { const [rx, ry] = at(ox, oy, R, now() * 30); dot(ctx, rx, ry, '#c7b8ff', 6); }
    const [zx, zy] = at(ox, oy, R, 40); arrow(ctx, ox, oy, zx, zy, BLU, 4); const [lx, ly] = at(ox, oy, R + 24, 40); txt(ctx, 'z', lx, ly + 6, BLU, 20, 'center');
    arc(ctx, ox, oy, 36, 40, BLU); txt(ctx, '40°', ox + 46, oy - 12, BLU, 15);
    const col = ORG, [px, py] = at(ox, oy, R, v); arc(ctx, ox, oy, 58, v, col, 3); arrow(ctx, ox, oy, px, py, col, 5); dot(ctx, px, py, col, 8);
    const [qx, qy] = at(ox, oy, R + 30, v); txt(ctx, 'θ = ' + fmt(v) + '°', qx, qy + 6, col, 18, v > 90 && v < 270 ? 'right' : 'left');
    txt(ctx, 'z = cos 40° + i sin 40°', 810, 250, BLU, 20, 'center'); txt(ctx, 'z¹² = cos θ + i sin θ', 810, 290, col, 20, 'center');
    txt(ctx, '0° ≤ θ < 360°', 810, 330, SOFT, 18, 'center'); };

  // R2: the powers of 1 + i spiral outwards: |z| grows by √2 and the angle by 45° each time
  const spiral = ctx => { const ox = 280, oy = 290, s = 34; plane(ctx, ox, oy, 220, 170);
    const nm = k => String(k).replace('-', '−'); for (let k = -6; k <= 6; k++) if (k && k % 2 === 0) { txt(ctx, nm(k), ox + k * s, oy + 22, SOFT, 12, 'center'); if (Math.abs(k) <= 4) txt(ctx, nm(k), ox - 16, oy - k * s + 4, SOFT, 12, 'center'); }
    ring(ctx, ox, oy, Math.SQRT2 * s, '#c7b8ff', 1.5, [5, 5]);
    const P = [[1, 1, '1 + i'], [0, 2, '2i'], [-2, 2, '−2 + 2i'], [-4, 0, '−4']]; let px = ox, py = oy;
    ctx.strokeStyle = '#c7b8ff'; ctx.lineWidth = 2; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.moveTo(ox + s, oy); P.forEach(([a, b]) => ctx.lineTo(ox + a * s, oy - b * s)); ctx.stroke(); ctx.setLineDash([]);
    if (now() > 0) { const Q = [[1, 0], ...P.map(([a, b]) => [a, b])], u = (1 - Math.cos(now() * Math.PI * 2 / 8)) / 2 * 4, k = Math.min(3, Math.floor(u)), f = u - k;
      dot(ctx, ox + s * (Q[k][0] + (Q[k + 1][0] - Q[k][0]) * f), oy - s * (Q[k][1] + (Q[k + 1][1] - Q[k][1]) * f), '#e3a15a', 6); }
    P.forEach(([a, b, lab], i) => { const x = ox + a * s, y = oy - b * s; arrow(ctx, ox, oy, x, y, i ? '#8f7ad6' : ORG, i ? 3 : 4); dot(ctx, x, y, i ? '#8f7ad6' : ORG, 7);
      txt(ctx, '(1 + i)' + ['¹', '²', '³', '⁴'][i] + ' = ' + lab, x + (a < 0 ? -10 : 12), y - 14, i ? VIO : ORG, 16, a < 0 ? 'right' : 'left'); px = x; py = y; });
    arc(ctx, ox, oy, 30, 45, ORG); txt(ctx, '45°', ox + 36, oy - 6, ORG, 14);
    txt(ctx, '|1 + i| = √2      arg = 45°', 280, 500, INK, 19, 'center'); txt(ctx, '(1 + i)⁸ = ?', 120, 120, RED, 22, 'center'); };

  // R3: the cube roots of unity form an equilateral triangle on the unit circle
  const cube = ctx => { const ox = 270, oy = 280, R = 150; plane(ctx, ox, oy, 220, 190); ring(ctx, ox, oy, R);
    if (now() > 0) { ctx.save(); ctx.translate(ox, oy); ctx.rotate(-now() * 0.4); poly(ctx, 0, 0, R, 3, 1, 'rgba(123,92,255,.25)', 2); ctx.restore(); }
    poly(ctx, ox, oy, R, 3, 1, VIO, 3, 'rgba(123,92,255,.12)');
    [[0, '1', GRN], [120, 'ω', BLU], [240, 'ω²', ORG]].forEach(([a, s, c]) => { const [x, y] = at(ox, oy, R, a); arrow(ctx, ox, oy, x, y, c, 3); dot(ctx, x, y, c, 9); const [lx, ly] = at(ox, oy, R + 26, a); txt(ctx, s, lx, ly + (a === 0 ? 30 : 8), c, 24, 'center'); });
    arc(ctx, ox, oy, 34, 120, BLU); txt(ctx, '120°', ox + 8, oy - 44, BLU, 15);
    txt(ctx, 'ω³ = 1      1 + ω + ω² = 0', ox, 500, INK, 20, 'center'); };

  // R4: the n roots of zⁿ = 1 as a regular polygon, with a star joining every second root
  const studio = (ctx, v) => { const n = Math.max(3, Math.round(v)), ox = 300, oy = 290, R = 170, ang = 360 / n; plane(ctx, ox, oy, 220, 200); ring(ctx, ox, oy, R, '#d6cdf5');
    if (n >= 5) poly(ctx, ox, oy, R, n, 2, ORG, 3, 'rgba(227,119,44,.12)');
    poly(ctx, ox, oy, R, n, 1, VIO, 2);
    if (now() > 0) { const u = (now() * 0.12 % 1) * n, j = Math.floor(u), f = u - j, [a1, b1] = at(ox, oy, R, j * ang), [a2, b2] = at(ox, oy, R, (j + 1) * ang); dot(ctx, a1 + (a2 - a1) * f, b1 + (b2 - b1) * f, '#9fb4ff', 5); }
    for (let j = 0; j < n; j++) { const [x, y] = at(ox, oy, R, j * ang); dot(ctx, x, y, j ? BLU : RED, 7); }
    const [x1, y1] = at(ox, oy, R, ang); line(ctx, ox, oy, ox + R, oy, RED, 3); line(ctx, ox, oy, x1, y1, RED, 3); arc(ctx, ox, oy, 46, ang, RED, 3);
    txt(ctx, '1', ox + R + 12, oy + 22, RED, 18);
    txt(ctx, '360° ÷ ' + n + ' = ' + fmt(ang) + '°', 810, 250, INK, 22, 'center'); txt(ctx, T('angle between neighbouring roots'), 810, 282, SOFT, 15, 'center'); };

  // R5: the six sixth roots of unity, with conjugate pairs joined
  const hexa = ctx => { const ox = 270, oy = 280, R = 150; plane(ctx, ox, oy, 220, 190); ring(ctx, ox, oy, R);
    if (now() > 0) { ctx.save(); ctx.translate(ox, oy); ctx.rotate(-now() * 0.3); poly(ctx, 0, 0, R, 6, 1, 'rgba(123,92,255,.25)', 2); ctx.restore(); }
    poly(ctx, ox, oy, R, 6, 1, VIO, 2, 'rgba(123,92,255,.10)');
    [60, 120].forEach(a => { const [x1, y1] = at(ox, oy, R, a), [x2, y2] = at(ox, oy, R, -a); ctx.setLineDash([6, 6]); line(ctx, x1, y1, x2, y2, ORG, 2); ctx.setLineDash([]); });
    for (let j = 0; j < 6; j++) { const a = 60 * j, [x, y] = at(ox, oy, R, a); line(ctx, ox, oy, x, y, '#b9a6ff', 2); dot(ctx, x, y, j === 0 ? GRN : j === 3 ? RED : BLU, 9); const [lx, ly] = at(ox, oy, R + 28, a); txt(ctx, a + '°', lx, ly + (a % 180 === 0 ? 26 : 6), SOFT, 15, 'center'); }
    txt(ctx, 'z⁶ = 1', ox, 500, INK, 22, 'center'); };

  // R6: √3 + i has modulus 2 and argument 30°; each power doubles the length and turns 30° more (not to scale)
  const sqrt3 = (ctx, v) => { const ox = 300, oy = 300; plane(ctx, ox, oy, 230, 140);
    const L = [[1, '2', 80], [2, '4', 115], [3, '8', 150]];
    L.forEach(([k, m, r]) => { const [x, y] = at(ox, oy, r, 30 * k), c = k === 1 ? ORG : VIO; arrow(ctx, ox, oy, x, y, k === 1 ? ORG : '#8f7ad6', k === 1 ? 4 : 3);
      txt(ctx, '(√3 + i)' + ['¹', '²', '³'][k - 1] + ':  r = ' + m, x + 14, y + (k === 3 ? 8 : 2), c, 16); });
    if (now() > 0) { const u = (1 - Math.cos(now() * Math.PI * 2 / 6)) / 2, th = 30 + 60 * u, r = u < 0.5 ? 80 + 35 * u * 2 : 115 + 35 * (u - 0.5) * 2, [x, y] = at(ox, oy, r, th); dot(ctx, x, y, '#e3a15a', 6); }
    arc(ctx, ox, oy, 34, 30, ORG); txt(ctx, '30°', ox + 42, oy - 6, ORG, 14);
    txt(ctx, '(√3 + i)⁶ = ?', ox - 140, oy - 80, RED, 20, 'center'); txt(ctx, '(' + T('not to scale') + ')', ox + 130, oy + 34, SOFT, 14, 'center');
    // number line from −80 to 80 for the answer
    const X = n => 80 + (n + 80) / 160 * 560, y = 470; line(ctx, 70, y, 650, y, INK, 3);
    for (let n = -80; n <= 80; n += 20) { line(ctx, X(n), y - 8, X(n), y + 8, INK, 2); txt(ctx, String(n).replace('-', '−'), X(n), y + 28, SOFT, 13, 'center'); }
    const col = ORG; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(X(v), y - 10); ctx.lineTo(X(v) - 11, y - 30); ctx.lineTo(X(v) + 11, y - 30); ctx.closePath(); ctx.fill();
    txt(ctx, 'r = 2⁶      θ = 6 × 30°', 810, 250, INK, 20, 'center'); };

  /* ================= H39 · De Moivre's theorem and roots of unity ================= */
  G('m-alg')('H39', 'hsdemoivre', '⭐', 'Star Polygon Studio', 'De Moivre\'s Theorem & Roots of Unity',
    'Write a complex number in <b>polar form</b> z = r(cos θ + i sin θ), where r = |z| is the modulus and θ the argument. <b>De Moivre\'s theorem</b> says (cos θ + i sin θ)ⁿ = cos nθ + i sin nθ, so raising z to the power n raises the modulus to rⁿ and <b>multiplies the angle by n</b>: every multiplication is a stretch and a turn. The equation zⁿ = 1 has exactly <b>n roots of unity</b>, cos(360°k/n) + i sin(360°k/n) for k = 0, 1, …, n − 1. They sit on the unit circle at the corners of a <b>regular n-gon</b>, 360°/n apart. Their sum is 0 (for n ≥ 2) and their product is (−1)ⁿ⁺¹. The cube roots of unity 1, ω, ω² satisfy ω³ = 1 and 1 + ω + ω² = 0.',
    '(cos θ + i sin θ)ⁿ = cos nθ + i sin nθ      [r(cos θ + i sin θ)]ⁿ = rⁿ(cos nθ + i sin nθ)      zⁿ = 1: z = cos(360°k/n) + i sin(360°k/n), k = 0 … n − 1      neighbouring roots 360°/n apart      ω³ = 1, 1 + ω + ω² = 0      sum of roots = 0, product = (−1)ⁿ⁺¹',
    'Turn the number into modulus and angle first. Then multiply the angle by n, raise the modulus to the power n, and subtract 360° until the angle is less than 360°.',
    'Mark 12 equal points on a paper circle, like a clock. Join every point to the next: a 12-gon. Join every 5th point instead and you draw a star without lifting the pen, because 5 and 12 share no factor.',
    [ pic('Turn by turn', '<b>z = cos 40° + i sin 40°</b> is one step of 40° around the unit circle. Use De Moivre\'s theorem to write <b>z¹²</b> = cos θ + i sin θ, and set θ between <b>0°</b> and <b>360°</b>.', 120, [0, 355, 5, 'angle θ (degrees)'],
        'z¹² = cos(12 × 40°) + i sin(12 × 40°) = cos 480° + i sin 480°. One full turn is 360°, so θ = 480° − 360° = 120°.', turn),
      chp('Powers of 1 + i', 'The number <b>1 + i</b> has modulus <b>√2</b> and argument <b>45°</b>. What is <b>(1 + i)⁸</b>?', ['16i', '256', '16', '−16i'], 3,
        '(1 + i)⁸ = (√2)⁸(cos 360° + i sin 360°) = 16 × 1 = 16. Using 2⁸ = 256 forgets the square root, and 16i would mean an angle of 90°, not 8 × 45° = 360°.', spiral),
      chp('Cube roots of unity', '<b>ω</b> is a complex cube root of unity, so <b>ω³ = 1</b> and <b>1 + ω + ω² = 0</b>. Evaluate <b>ω¹⁰ + ω²⁰</b>.', ['1', '0', '−1', 'ω²'], 3,
        'ω¹⁰ = (ω³)³ × ω = ω and ω²⁰ = (ω³)⁶ × ω² = ω². So ω¹⁰ + ω²⁰ = ω + ω² = −1, because 1 + ω + ω² = 0.', cube),
      pic('Design the star', 'The studio places the roots of <b>zⁿ = 1</b> on the unit circle as the points of a star. Neighbouring points must be <b>40°</b> apart. Set <b>n</b>, the number of roots.', 9, [3, 20, 1, 'number of roots n'],
        'The n roots are spaced 360°/n apart, so 360° ÷ n = 40° gives n = 9. They are the corners of a regular 9-gon, and joining every 2nd root draws a 9-pointed star.', studio),
      chp('Sum and product', 'The six roots of <b>z⁶ = 1</b> are drawn on the unit circle. What are their <b>sum</b> and their <b>product</b>, in that order?', ['0 · −1', '0 · 1', '1 · 0', '6 · 1'], 1,
        'The 6 arrows balance, so the sum is 0. In the product the pairs at ±60° and ±120° each give 1, leaving 1 × (−1) = −1, which matches (−1)⁶⁺¹ = −1.', hexa),
      pic('Stretch and turn', '<b>√3 + i</b> has modulus <b>2</b> and argument <b>30°</b>, so each power doubles the length and turns <b>30°</b> more. <b>(√3 + i)⁶</b> is a real number. Set its value.', -64, [-80, 80, 2, 'value of (√3 + i)⁶', -80],
        '(√3 + i)⁶ = 2⁶(cos 180° + i sin 180°) = 64 × (−1) = −64. After 6 × 30° = 180° the arrow points along the negative real axis.', sqrt3) ]);
})();
