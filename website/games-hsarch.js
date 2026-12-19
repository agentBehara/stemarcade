/* ================= HIGH SCHOOL · Maths · Arch & Cable Designer (syllabus topic H61) =================
   Parabolic bridge curves: a tied arch over a river, y = h − 4hx²/L² with the origin at the middle of the base
   (vertex (0, h), feet (±L/2, 0)), the slope of its tangent from dy/dx, and a suspension bridge whose main cable
   hangs as a parabola, with the cable tension at a tower split into components.
   Six rounds: the arch equation, a height, the angle at the foot, the cable's shape, the push on a tower,
   and why a semicircle cannot fit. Placed in Geometry (conic sections). Topic notes come from topics-hsarch.js. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'NCERT Class 11–12 · Conic Sections & Derivatives · Bridge Curves';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const dash = (ctx, a, b, c, d, col = SOFT, lw = 2) => { ctx.save(); ctx.setLineDash([6, 6]); line(ctx, a, b, c, d, col, lw); ctx.restore(); };
  const STEEL = '#8a7f9e', RIB = '#b5653a', RIBL = '#e0a37a', WATER = '#cfe6f5', WATERD = '#9cc7e6', BANK = '#b9cf8f', EARTH = '#a88a5e';
  const arch = x => 20 - x * x / 80;   // the arch in metres, origin at the middle of the base

  /* ---- the river and banks under a deck at height oy, spanning ox ± half ---- */
  const river = (ctx, ox, oy, half, bottom = 505) => { const t = now();
    ctx.fillStyle = WATER; ctx.fillRect(ox - half - 30, oy + 14, 2 * half + 60, bottom - oy - 14);
    ctx.strokeStyle = WATERD; ctx.lineWidth = 2; for (let k = 0; k < 4; k++) { const yy = oy + 40 + k * 24; if (yy > bottom - 6) break; ctx.beginPath();
      for (let x = ox - half - 20; x <= ox + half + 20; x += 6) { const yv = yy + 3 * Math.sin(x / 22 + t * 1.6 + k); x === ox - half - 20 ? ctx.moveTo(x, yv) : ctx.lineTo(x, yv); } ctx.stroke(); }
    [-1, 1].forEach(sg => { const xe = ox + sg * half; ctx.fillStyle = BANK; ctx.beginPath(); ctx.moveTo(xe, oy + 6); ctx.lineTo(xe + sg * 120, oy + 6); ctx.lineTo(xe + sg * 120, bottom); ctx.lineTo(xe + sg * 40, bottom); ctx.closePath(); ctx.fill();
      ctx.fillStyle = EARTH; ctx.fillRect(xe - (sg > 0 ? 6 : 22), oy + 6, 28, 30); }); };

  /* ---- a tied-arch bridge: deck at y = 0 (pixel oy), centre ox, s pixels per metre ---- */
  const bridge = (ctx, ox, oy, s, o = {}) => { const X = x => ox + x * s, Y = y => oy - y * s;
    river(ctx, ox, oy, 40 * s + 8, o.bottom);
    // deck
    ctx.fillStyle = '#6e7385'; ctx.fillRect(X(-40) - 70, oy, 80 * s + 140, 7); line(ctx, X(-40) - 70, oy - 1, X(40) + 70, oy - 1, '#4d5160', 2);
    // hangers every 8 m (none at x = ±20)
    [-32, -24, -16, -8, 8, 16, 24, 32].forEach(x => line(ctx, X(x), Y(arch(x)), X(x), oy, STEEL, 2));
    // arch rib
    [[RIB, 9], [RIBL, 3]].forEach(([c, w]) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); for (let i = 0; i <= 120; i++) { const x = -40 + 80 * i / 120; i ? ctx.lineTo(X(x), Y(arch(x))) : ctx.moveTo(X(x), Y(arch(x))); } ctx.stroke(); });
    [-40, 40].forEach(x => { ctx.fillStyle = '#5a5f70'; ctx.fillRect(X(x) - 9, oy - 4, 18, 12); });
    if (o.axes) { // the x-axis is the deck line; the y-axis goes up through the vertex
      dash(ctx, ox, oy, ox, Y(26), SOFT); txt(ctx, 'y', ox + 8, Y(26) + 4, SOFT, 16);
      txt(ctx, 'x', X(40) + 50, oy - 8, SOFT, 16);
      (o.xt || []).forEach(k => { line(ctx, X(k), oy + 7, X(k), oy + 14, INK, 2); txt(ctx, String(k).replace('-', '−'), X(k), oy + 32, INK, 14, 'center'); });
      (o.yt || []).forEach(k => { line(ctx, ox - 5, Y(k), ox + 5, Y(k), INK, 2); ctx.fillStyle = 'rgba(255,255,255,.85)'; U.rr(ctx, ox - 34, Y(k) - 11, 24, 20, 5); ctx.fill(); txt(ctx, String(k), ox - 12, Y(k) + 5, INK, 14, 'right'); });
      txt(ctx, 'O', ox - 8, oy + 32, INK, 14, 'right'); }
    return { X, Y }; };

  // a car driving along a deck between xa and xb at height y (pixels)
  const car = (ctx, xa, xb, y, phase = 0, col = '#e05a47') => { const u = ((now() * 0.12 + phase) % 1 + 1) % 1, x = xa + (xb - xa) * u;
    ctx.fillStyle = col; U.rr(ctx, x - 16, y - 14, 32, 11, 4); ctx.fill(); ctx.fillStyle = '#2d3040'; [x - 9, x + 9].forEach(cx => { ctx.beginPath(); ctx.arc(cx, y - 3, 3.5, 0, 7); ctx.fill(); }); };

  // chp: a four-way choice with the picture on the left (x 0–500) and option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- a suspension bridge: towers at xa and xb (tops at yt), deck at yd, lowest cable point at yl ---- */
  const suspension = (ctx, xa, xb, yt, yd, yl, o = {}) => { const xm = (xa + xb) / 2, a = (xb - xa) / 2, cab = x => yl + (yt - yl) * ((x - xm) / a) ** 2;
    river(ctx, xm, yd, a - 30, o.bottom);
    ctx.fillStyle = '#6e7385'; ctx.fillRect(xa - 90, yd, 2 * a + 180, 8);
    // hangers
    for (let x = xa + 20; x < xb - 5; x += 20) line(ctx, x, cab(x), x, yd, STEEL, 1.5);
    // side spans down to anchors
    [[xa, -1], [xb, 1]].forEach(([x, sg]) => { ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, yt); ctx.quadraticCurveTo(x + sg * 50, yd - 70, x + sg * 85, yd - 2); ctx.stroke();
      ctx.fillStyle = '#5a5f70'; ctx.fillRect(x + sg * 85 - 10, yd - 6, 20, 14); });
    // main cable
    ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.beginPath(); for (let i = 0; i <= 120; i++) { const x = xa + 2 * a * i / 120; i ? ctx.lineTo(x, cab(x)) : ctx.moveTo(x, cab(x)); } ctx.stroke();
    // towers
    [xa, xb].forEach(x => { ctx.fillStyle = '#9a6a4a'; ctx.fillRect(x - 7, yt - 8, 14, yd - yt + 30); ctx.fillStyle = '#7d5539'; ctx.fillRect(x - 13, yt - 12, 26, 8); });
    car(ctx, xa - 60, xb + 60, yd, 0); car(ctx, xa - 60, xb + 60, yd, 0.5, '#3a64c8');
    return cab; };

  /* ---- round pictures ---- */
  // R1: the arch with its vertex and feet marked; a tangent slides along it (no numbers)
  const r1 = ctx => { const ox = 250, oy = 340, s = 5.2, P = bridge(ctx, ox, oy, s, { axes:true });
    dot(ctx, ox, P.Y(20), VIO, 7); txt(ctx, '(0, 20)', ox + 12, P.Y(20) - 12, VIO, 17);
    [-40, 40].forEach(x => dot(ctx, P.X(x), oy, VIO, 6)); txt(ctx, '(−40, 0)', P.X(-40) + 4, oy + 34, VIO, 16, 'center'); txt(ctx, '(40, 0)', P.X(40) - 4, oy + 34, VIO, 16, 'center');
    const xt = 34 * Math.sin(now() * 0.7), m = -xt / 40, d = 60 / Math.hypot(1, m), px = P.X(xt), py = P.Y(arch(xt));
    line(ctx, px - d, py + d * m, px + d, py - d * m, GRN, 3); dot(ctx, px, py, GRN, 6);
    txt(ctx, T('tangent'), 40, 140, GRN, 16); line(ctx, 112, 135, 140, 135, GRN, 3);
    txt(ctx, T('river'), ox, 470, '#5b86a8', 16, 'center'); };

  // R2: the slider sets the height of a marker post at x = 20 m
  const r2 = (ctx, v) => { const ox = 330, oy = 360, s = 6.5, P = bridge(ctx, ox, oy, s, { axes:true, xt:[-40, -20, 20, 40], yt:[10, 20] });
    txt(ctx, 'y = 20 − x²/80', 40, 150, VIO, 22);
    const h = Math.max(0, Math.min(25, v)), xp = P.X(20), yp = P.Y(h);
    dash(ctx, ox, yp, xp, yp, ORG); line(ctx, xp, oy, xp, yp, ORG, 5); dot(ctx, xp, yp, ORG, 8);
    txt(ctx, 'x = 20 m', xp, oy + 56, ORG, 15, 'center'); };

  // R3: the slider sets the angle of a straight edge laid at the right foot (x = 40)
  const r3 = (ctx, v) => { const ox = 300, oy = 360, s = 6.5, P = bridge(ctx, ox, oy, s, { axes:true, xt:[-40, 40], yt:[20] });
    txt(ctx, 'y = 20 − x²/80', 40, 150, VIO, 22); txt(ctx, 'dy/dx = ?', 40, 182, VIO, 20);
    const fx = P.X(40), a = Math.max(0, Math.min(90, v)) * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a);
    line(ctx, fx + 60 * c, oy + 60 * sn, fx - 170 * c, oy - 170 * sn, GRN, 3); dot(ctx, fx, oy, GRN, 6);
    ctx.strokeStyle = GRN; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(fx, oy, 44, Math.PI, Math.PI + a, false); ctx.stroke();
    txt(ctx, 'θ', fx - 62 * Math.cos(a / 2) - 4, oy - 30 + 2 * Math.max(0, 20 - v), GRN, 20, 'center'); };

  // R4: a suspension bridge carrying a uniform deck load
  const r4 = ctx => { suspension(ctx, 110, 390, 150, 330, 300);
    for (let x = 30; x <= 470; x += 30) arrow(ctx, x, 342, x, 368, ORG, 2);
    txt(ctx, T('uniform deck load'), 250, 396, ORG, 16, 'center');
    txt(ctx, T('main cable'), 250, 280, INK, 15, 'center'); txt(ctx, T('tower'), 110, 130, SOFT, 15, 'center'); txt(ctx, T('tower'), 390, 130, SOFT, 15, 'center');
    txt(ctx, '?', 175, 205, VIO, 30, 'center'); };

  // R5: at the tower top the tension T (2000 kN) at 30° below the horizontal; the slider sets the vertical push
  const r5 = (ctx, v) => { const tx = 170, ty = 210, yd = 430, a = 420, k = Math.tan(Math.PI / 6) / 2 * a, cab = x => ty + k * (1 - ((x - tx - a) / a) ** 2);
    river(ctx, tx + 300, yd, 260); ctx.fillStyle = '#6e7385'; ctx.fillRect(40, yd, 900, 8);
    for (let x = tx + 30; x < 940; x += 30) line(ctx, x, cab(x), x, yd, STEEL, 1.5);
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); for (let x = tx; x <= 940; x += 4) x === tx ? ctx.moveTo(x, cab(x)) : ctx.lineTo(x, cab(x)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(tx - 60, yd - 110, tx - 110, yd - 2); ctx.stroke(); ctx.fillStyle = '#5a5f70'; ctx.fillRect(tx - 120, yd - 6, 20, 14);
    ctx.fillStyle = '#9a6a4a'; ctx.fillRect(tx - 9, ty - 6, 18, yd - ty + 70); ctx.fillStyle = '#7d5539'; ctx.fillRect(tx - 16, ty - 12, 32, 9);
    txt(ctx, T('tower'), tx - 18, 470, SOFT, 15, 'right');
    // tension arrow along the cable, 0.1 px per kN
    const L = 200, c = Math.cos(Math.PI / 6), sn = Math.sin(Math.PI / 6), ex = tx + L * c, ey = ty + L * sn;
    dash(ctx, tx, ty, tx + 250, ty, SOFT); dash(ctx, ex, ey, tx, ey, '#c9b8ff'); dash(ctx, ex, ey, ex, ty, '#c9b8ff');
    arrow(ctx, tx, ty, ex, ey, RED, 5); ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, 214, 336, 124, 28, 6); ctx.fill(); txt(ctx, 'T = 2000 kN', 220, 357, RED, 18);
    ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(tx, ty, 70, 0, Math.PI / 6); ctx.stroke(); txt(ctx, '30°', tx + 78, ty + 26, INK, 16);
    const vl = Math.max(0, Math.min(2000, v)) * 0.1; arrow(ctx, tx, ty, tx, ty + vl, BLU, 6); txt(ctx, 'V', tx + 16, ty + Math.max(30, vl / 2) + 26, BLU, 18); };

  // R6: the 80 m × 20 m arch, and a semicircle drawn small (not to scale)
  const r6 = ctx => { const ox = 250, oy = 330, s = 5.2, P = bridge(ctx, ox, oy, s, {});
    line(ctx, P.X(-40), oy + 26, P.X(40), oy + 26, VIO, 2); [-40, 40].forEach(x => line(ctx, P.X(x), oy + 18, P.X(x), oy + 34, VIO, 2)); txt(ctx, '80 m', ox, oy + 50, VIO, 17, 'center');
    arrow(ctx, ox, oy - 4, ox, P.Y(20) + 6, VIO, 2); arrow(ctx, ox, P.Y(20) + 6, ox, oy - 4, VIO, 2); txt(ctx, '20 m', ox + 10, oy - 40, VIO, 17);
    ctx.strokeStyle = SOFT; ctx.lineWidth = 3; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.arc(420, 175, 40, Math.PI, 0); ctx.stroke(); ctx.setLineDash([]); line(ctx, 375, 175, 465, 175, SOFT, 2);
    txt(ctx, '?', 420, 168, VIO, 26, 'center'); txt(ctx, T('semicircle?'), 420, 200, SOFT, 14, 'center'); };

  /* ================= H61 · Arch & Cable Designer ================= */
  G('m-geo')('H61', 'hsarch', '🌉', 'Arch & Cable Designer', 'Parabolic Arches and Suspension Cables: y = h − 4hx²/L²',
    'A symmetric arch of <b>span L</b> and <b>rise h</b> is a parabola. Put the origin at the middle of its base: the vertex is <b>(0, h)</b> and the feet are <b>(±L/2, 0)</b>, so <b>y = h − 4hx²/L²</b>. For example, a 100 m span rising 25 m gives y = 25 − x²/100. The <b>derivative dy/dx = −8hx/L²</b> is the slope of the tangent at any point: zero at the top, steepest at the feet, and the angle θ with the ground has <b>tan θ = |dy/dx|</b>. A suspension cable whose deck load is spread <b>evenly per horizontal metre</b> also hangs as a parabola (a bare chain under its own weight is a catenary instead). At a tower the cable tension T splits into a <b>horizontal part T cos θ</b> and a <b>vertical part T sin θ</b> that presses down on the tower. A <b>semicircle</b> always rises half its span, so it cannot make a flat arch.',
    'y = h − 4hx²/L²      vertex (0, h), feet (±L/2, 0)      dy/dx = −8hx/L²      tan θ = |dy/dx|      H = T cos θ      V = T sin θ      semicircle: rise = L/2',
    'Put a foot (L/2, 0) into y = h − kx² to find k. Differentiate to get the slope of the tangent; its size is tan of the angle with the ground. Split a tension into T cos θ (across) and T sin θ (up or down).',
    'Hang a thin chain between two pins and hook equal paper clips onto it at equal horizontal spacing, like a deck on hangers. Trace it on squared paper: a quarter of the span from the middle, it should sit a quarter of the full sag above its lowest point, just as a parabola predicts.',
    [ chp('The arch equation', 'An arch bridge spans <b>80 m</b> and rises <b>20 m</b>. With the origin at the middle of its base, the vertex is at <b>(0, 20)</b> and the feet are at <b>(±40, 0)</b>. Which equation fits the arch?', ['y = 20 + x²/80', 'y = 20 − x²/40', 'y = 20 − x²/80', 'y = x²/80 − 20'], 3,
        'Try y = 20 − kx²: at a foot 0 = 20 − k × 40², so k = 20 ÷ 1600 = 1/80. The + sign opens upwards, x²/40 reaches the deck at x ≈ 28 m, and x²/80 − 20 is the arch upside down.', r1),
      pic('Height at 20 m', 'Using the arch <b>y = 20 − x²/80</b>, set the height of the arch above the deck at <b>x = 20 m</b> from the centre.', 15, [0, 25, 0.5, 'height (m)'],
        'y = 20 − 20²/80 = 20 − 400/80 = 20 − 5 = 15 m. Halfway to the foot the arch has lost only a quarter of its rise, because the drop grows with x².', r2),
      pic('Steepness at the foot', 'Differentiate <b>y = 20 − x²/80</b> to find the slope <b>dy/dx</b> at the foot <b>x = 40</b>. Set the angle <b>θ</b> between the arch and the deck.', 45, [0, 90, 1, 'angle θ (°)'],
        'dy/dx = −2x/80 = −x/40, so at x = 40 the slope is −1. The arch drops 1 m for every 1 m across, so tan θ = 1 and θ = 45°.', r3),
      chp('Shape of the cable', 'A suspension bridge deck weighs the same for <b>every horizontal metre</b> and hangs from the main cable on vertical hangers. What shape does the main cable take?', ['A catenary', 'A parabola', 'A semicircle', 'A straight V'], 2,
        'A load spread evenly per horizontal metre makes the cable\'s slope grow in step with x, so dy/dx = kx and y = kx²/2: a parabola. A bare chain loaded only by its own weight along its length gives a catenary instead.', r4),
      pic('Push on the tower', 'At the top of a tower the main cable leaves at <b>30°</b> below the horizontal with tension <b>T = 2000 kN</b>. Split T into parts and set its <b>vertical</b> (downward) push <b>V</b> on the tower.', 1000, [0, 2000, 50, 'vertical push V (kN)'],
        'V = T sin 30° = 2000 × 0.5 = 1000 kN. The horizontal part, 2000 × cos 30° ≈ 1732 kN, is balanced by the backstay cable on the other side of the tower.', r5),
      chp('Why not a semicircle?', 'Could the same crossing, with span <b>80 m</b> and rise <b>20 m</b>, use a <b>semicircular</b> arch instead of the parabola?', ['Circles cannot carry loads', 'A semicircle has no top point', 'Parabolas are always taller', 'Its rise would be 40 m, not 20 m'], 4,
        'A semicircle\'s radius is half its span, 80 ÷ 2 = 40 m, so it must rise 40 m. Stone semicircular arches carry loads well, but a flat 20 m arch over an 80 m span needs a curve like the parabola.', r6) ]);
})();
