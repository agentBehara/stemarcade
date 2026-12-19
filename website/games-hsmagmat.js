/* ================= HIGH SCHOOL · Physics: magnetism and matter (syllabus topic H50) =================
   Six rounds with a bar magnet, coils, compasses and a dip needle: axial vs equatorial field of a short magnet,
   magnetic moment of a coil (m = NIA), torque τ = mB sin θ, potential energy U = −mB cos θ (stable angle and the
   work to flip a needle), the earth's field components and the angle of dip, and dia-, para- and ferromagnetic samples.
   Field lines and compass needles are computed from the dipole field; canvas words go through T(). */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Magnetism';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- text that shrinks to fit a width ---- */
  const fit = (ctx, s, x, y, maxW, o) => { let size = o.size || 18; ctx.save(); for (; size > 11; size--) { ctx.font = '800 ' + size + 'px "Nunito", "Noto Sans", sans-serif'; if (ctx.measureText(s).width <= maxW) break; } ctx.restore(); U.text(ctx, s, x, y, Object.assign({}, o, { size })); };
  /* ---- four choices in a column on the right, picture on the left (x < 520) ---- */
  const side = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 96 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 540, y, 390, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    U.text(ctx, 'ABCD'[i], 562, y + 46, { size:22, color: on ? '#fff' : VIO }); fit(ctx, T(o), 596, y + 45, 318, { size:20, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx); side(ctx, opts, p.o); } });
  const info = (ctx, lines, y0 = 236) => lines.forEach(([s, c, z], i) => U.text(ctx, s, 520, y0 + i * 34, { size:z || 19, color:c || INK }));
  const NCOL = '#e8574f', SCOL = '#4f7fe8';
  const now = () => (typeof ANIM_NOW === 'function' ? ANIM_NOW() : 0);

  /* ---- a bar magnet: centre (cx, cy), half-length a, angle ang (radians, canvas), N end along +ang ---- */
  const magnet = (ctx, cx, cy, a, ang = 0, wd = 34) => { ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
    ctx.fillStyle = SCOL; ctx.fillRect(-a, -wd / 2, a, wd); ctx.fillStyle = NCOL; ctx.fillRect(0, -wd / 2, a, wd);
    ctx.strokeStyle = '#3b3550'; ctx.lineWidth = 2; ctx.strokeRect(-a, -wd / 2, 2 * a, wd);
    ctx.rotate(-ang); const c = Math.cos(ang), s = Math.sin(ang), k = a * 0.55;
    U.text(ctx, 'N', k * c, k * s + 7, { align:'center', size:20, color:'#fff' }); U.text(ctx, 'S', -k * c, -k * s + 7, { align:'center', size:20, color:'#fff' }); ctx.restore(); };
  /* ---- dipole field of two poles (N at +, S at −) and traced field lines ---- */
  const field = (x, y, P) => { let bx = 0, by = 0; P.forEach(([px, py, q]) => { const dx = x - px, dy = y - py, r = Math.max(4, Math.hypot(dx, dy)), r3 = r * r * r; bx += q * dx / r3; by += q * dy / r3; }); return [bx, by]; };
  // field lines are traced once (they never change) and kept as point lists
  const LC = {};
  const trace = (cx, cy, a, box) => { const key = [cx, cy, a].concat(box).join(','); if (LC[key]) return LC[key];
    const P = [[cx + a, cy, 1], [cx - a, cy, -1]], [x0, y0, x1, y1] = box, out = [];
    for (let k = 0; k < 14; k++) { const th = (k + 0.5) / 14 * 2 * Math.PI; let x = cx + a + 6 * Math.cos(th), y = cy + 6 * Math.sin(th), mid = null; const pts = [[x, y]];
      for (let n = 0; n < 900; n++) { const [bx, by] = field(x, y, P), b = Math.hypot(bx, by); x += 4 * bx / b; y += 4 * by / b; pts.push([x, y]);
        if (n === 60) mid = [x, y, bx / b, by / b]; if (Math.hypot(x - cx + a, y - cy) < 6 || x < x0 - 300 || x > x1 + 300 || y < y0 - 300 || y > y1 + 300) break; }
      out.push([pts, mid]); }
    return (LC[key] = { P, out }); };
  const lines = (ctx, cx, cy, a, box) => { const { P, out } = trace(cx, cy, a, box), [x0, y0, x1, y1] = box;
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip(); ctx.strokeStyle = '#c4b8ec'; ctx.lineWidth = 2;
    out.forEach(([pts, mid]) => { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
      { const o = Math.floor(now() * 12) % 40, fr = (now() * 12) % 1; ctx.fillStyle = '#8d7bd6'; for (let i = o; i + 1 < pts.length; i += 40) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1]; ctx.beginPath(); ctx.arc(ax + (bx - ax) * fr, ay + (by - ay) * fr, 3.2, 0, 7); ctx.fill(); } }
      if (mid) { const [mx, my, ux, uy] = mid; ctx.fillStyle = '#a998e0'; ctx.beginPath(); ctx.moveTo(mx + 7 * ux, my + 7 * uy); ctx.lineTo(mx - 5 * ux - 5 * uy, my - 5 * uy + 5 * ux); ctx.lineTo(mx - 5 * ux + 5 * uy, my - 5 * uy - 5 * ux); ctx.closePath(); ctx.fill(); } });
    ctx.restore(); return P; };
  /* ---- a compass: needle (red = north end) along the direction (ux, uy) ---- */
  const compass = (ctx, x, y, ux, uy, R = 30) => { const u = Math.hypot(ux, uy) || 1; ux /= u; uy /= u;
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    const L = R - 5, w = 5; ctx.fillStyle = NCOL; ctx.beginPath(); ctx.moveTo(x + L * ux, y + L * uy); ctx.lineTo(x - w * uy, y + w * ux); ctx.lineTo(x + w * uy, y - w * ux); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#8a8fa0'; ctx.beginPath(); ctx.moveTo(x - L * ux, y - L * uy); ctx.lineTo(x - w * uy, y + w * ux); ctx.lineTo(x + w * uy, y - w * ux); ctx.closePath(); ctx.fill(); dot(ctx, x, y, INK, 3); };
  const dimH = (ctx, x1, x2, y, s) => { line(ctx, x1, y - 7, x1, y + 7, SOFT, 2); line(ctx, x2, y - 7, x2, y + 7, SOFT, 2); line(ctx, x1, y, x2, y, SOFT, 2); U.text(ctx, s, (x1 + x2) / 2, y + 24, { align:'center', size:17, color:ORG }); };
  const dimV = (ctx, x, y1, y2, s) => { line(ctx, x - 7, y1, x + 7, y1, SOFT, 2); line(ctx, x - 7, y2, x + 7, y2, SOFT, 2); line(ctx, x, y1, x, y2, SOFT, 2); U.text(ctx, s, x - 12, (y1 + y2) / 2 + 6, { align:'right', size:17, color:ORG }); };
  // a row of uniform-field arrows (left to right) across the picture
  const uniform = (ctx, x0, x1, ys) => { ys.forEach(y => { U.arrow(ctx, x0, y, x1, y, '#c4b8ec', 2); ctx.strokeStyle = '#a998e0'; ctx.lineWidth = 2;
      for (let x = x0 + (now() * 30) % 60; x < x1 - 20; x += 60) { ctx.beginPath(); ctx.moveTo(x - 4, y - 5); ctx.lineTo(x + 2, y); ctx.lineTo(x - 4, y + 5); ctx.stroke(); } }); U.text(ctx, 'B', x1 + 10, ys[0] + 6, { size:20, color:VIO }); };

  /* ---- round pictures ---- */
  // 1: short bar magnet with field lines, compass A on the axis and compass B on the equator, both 10 cm from the centre
  const axialPic = ctx => { const cx = 220, cy = 330, a = 40, d = 190; const P = lines(ctx, cx, cy, a, [20, 70, 505, 480]); magnet(ctx, cx, cy, 50);
    const pts = [[cx + d, cy, 'A', '100 μT'], [cx, cy - d, 'B', '?']];
    pts.forEach(([x, y, n, s]) => { const [bx, by] = field(x, y, P); compass(ctx, x, y, bx, by); U.text(ctx, n, x + 34, y - 20, { size:22, color:INK }); U.text(ctx, s, x + 34, y + 30, { size:20, color: s === '?' ? ORG : VIO, bg:'#fff' }); });
    dimH(ctx, cx, cx + d, cy + 60, '10 cm'); dimV(ctx, cx - 70, cy - d, cy, '10 cm'); line(ctx, cx, cy - 26, cx, cy - d + 28, SOFT, 1); };
  // 2: a flat rectangular coil (seen from above at a slant) with the moment arrow m growing with the slider
  const coilPic = (ctx, v) => { const C = [[100, 400], [380, 400], [450, 310], [170, 310]], cx = 275, cy = 355;
    for (let t = 0; t < 4; t++) { ctx.strokeStyle = t === 0 ? '#b0662a' : '#c98a4e'; ctx.lineWidth = 3; ctx.beginPath(); C.forEach(([x, y], i) => { const X = x + (cx - x) * t * 0.035, Y = y + (cy - y) * t * 0.035 - t * 3; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.closePath(); ctx.stroke(); }
    { const L = [0, 1, 2, 3].map(i => Math.hypot(C[(i + 1) % 4][0] - C[i][0], C[(i + 1) % 4][1] - C[i][1])), per = L.reduce((a, b) => a + b, 0), gap = 34; ctx.fillStyle = '#e0a030';
      for (let d0 = (now() * 40) % gap; d0 < per; d0 += gap) { let d = d0, i = 0; while (d > L[i]) d -= L[i++]; const [x1, y1] = C[i], [x2, y2] = C[(i + 1) % 4]; ctx.beginPath(); ctx.arc(x1 + (x2 - x1) * d / L[i], y1 + (y2 - y1) * d / L[i], 3.5, 0, 7); ctx.fill(); } }
    // current arrows: anticlockwise seen from above
    U.arrow(ctx, 200, 412, 290, 412, RED, 3); U.arrow(ctx, 425, 350, 448, 322, RED, 3); U.arrow(ctx, 420, 298, 340, 298, RED, 3); U.arrow(ctx, 150, 332, 128, 360, RED, 3);
    U.text(ctx, 'I = 2 A', 300, 440, { size:18, color:RED }); dimH(ctx, 100, 380, 452, '20 cm'); U.text(ctx, '10 cm', 470, 362, { size:17, color:ORG });
    // moment arrow straight up from the middle of the coil
    const L = Math.max(0, Math.min(5, v)) * 50; if (L > 4) U.arrow(ctx, cx, cy, cx, cy - L, VIO, 6); else dot(ctx, cx, cy, VIO, 5);
    U.text(ctx, 'm', cx + 16, cy - L + 8, { size:24, color:VIO });
    info(ctx, [['N = 50 ' + T('turns'), INK], ['I = 2 A', RED], ['A = 20 cm × 10 cm', ORG], ['m = N I A', VIO]]); };
  // 3: a magnet at 30° to a uniform field; the turning arrow grows with the slider
  const torquePic = (ctx, v) => { const cx = 260, cy = 310, ang = -Math.PI / 6; uniform(ctx, 40, 470, [130, 200, 420, 490]);
    line(ctx, cx - 150, cy, cx + 170, cy, SOFT, 2); magnet(ctx, cx, cy, 100, ang, 32);
    ctx.strokeStyle = ORG; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, 130, ang, 0); ctx.stroke(); U.text(ctx, 'θ = 30°', cx + 150, cy - 30, { size:19, color:ORG });
    // pole forces: N pushed along B, S pushed against B
    const nx = cx + 90 * Math.cos(ang), ny = cy + 90 * Math.sin(ang); U.arrow(ctx, nx, ny - 26, nx + 54, ny - 26, NCOL, 3); U.arrow(ctx, 2 * cx - nx, 2 * cy - ny + 26, 2 * cx - nx - 54, 2 * cy - ny + 26, SCOL, 3);
    // turning arrow: clockwise on screen, size set by the slider
    const f = Math.max(0, Math.min(1, v)); if (f > 0.01) { const span = 0.4 + 2.2 * f, a0 = Math.PI * 0.5 - span / 2, R = 62; ctx.strokeStyle = VIO; ctx.lineWidth = 2 + 5 * f; ctx.beginPath(); ctx.arc(cx, cy, R, a0, a0 + span); ctx.stroke();
      const e = a0 + span, ex = cx + R * Math.cos(e), ey = cy + R * Math.sin(e), tx = -Math.sin(e), ty = Math.cos(e), h = 10 + 6 * f; ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(ex + h * tx, ey + h * ty); ctx.lineTo(ex - h * 0.6 * Math.cos(e), ey - h * 0.6 * Math.sin(e)); ctx.lineTo(ex + h * 0.6 * Math.cos(e), ey + h * 0.6 * Math.sin(e)); ctx.closePath(); ctx.fill(); }
    U.text(ctx, 'τ', cx - 16, cy + 100, { size:24, color:VIO });
    info(ctx, [['m = 2 A m²', INK], ['B = 0.4 T', VIO], ['θ = 30°', ORG], ['τ = m B sin θ', VIO]]); };
  // 4: one needle shown at three trial angles in the same uniform field
  const energyPic = ctx => { uniform(ctx, 40, 470, [120, 470]);
    [[110, 0], [260, 90], [410, 180]].forEach(([x, d]) => { const a = -d * Math.PI / 180, y = 300; ctx.strokeStyle = '#d9d3ee'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 62, 0, 7); ctx.stroke();
      magnet(ctx, x, y, 52, a, 22); U.text(ctx, 'θ = ' + d + '°', x, y + 100, { align:'center', size:19, color:ORG }); });
    U.text(ctx, 'm = 3 A m²    B = 0.2 T', 255, 185, { align:'center', size:19, color:INK }); U.text(ctx, 'U = −m B cos θ', 255, 220, { align:'center', size:19, color:VIO }); };
  // 5: dip circle in the magnetic meridian (needle hidden) and the two field components
  const dipPic = ctx => { const cx = 175, cy = 290, R = 120;
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    for (let d = 0; d < 360; d += 10) { const a = d * Math.PI / 180, l = d % 90 ? 8 : 16; line(ctx, cx + R * Math.cos(a), cy + R * Math.sin(a), cx + (R - l) * Math.cos(a), cy + (R - l) * Math.sin(a), SOFT, 2); }
    U.text(ctx, '0°', cx + R - 30, cy - 8, { size:15, color:SOFT }); U.text(ctx, '0°', cx - R + 12, cy - 8, { size:15, color:SOFT }); U.text(ctx, '90°', cx, cy + R - 22, { align:'center', size:15, color:SOFT });
    ctx.setLineDash([6, 6]); line(ctx, cx - R - 20, cy, cx + R + 20, cy, SOFT, 2); ctx.setLineDash([]);
    U.text(ctx, 'N', cx + R + 26, cy + 6, { size:18, color:NCOL }); U.text(ctx, 'S', cx - R - 40, cy + 6, { size:18, color:SCOL });
    ctx.fillStyle = '#efeaff'; ctx.beginPath(); ctx.arc(cx, cy, 30, 0, 7); ctx.fill(); ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, 'δ ?', cx, cy + 8, { align:'center', size:22, color:ORG });
    ctx.fillStyle = '#c9c1e0'; ctx.fillRect(cx - 12, cy + R, 24, 50); ctx.fillRect(cx - 60, cy + R + 50, 120, 12);
    U.text(ctx, T('dip circle'), cx, 140, { align:'center', size:17, color:SOFT });
    // components (to scale: 5 px per μT), drawn from one corner
    const ox = 345, oy = 170; U.arrow(ctx, ox, oy, ox + 100, oy, BLU, 4); U.arrow(ctx, ox, oy, ox, oy + 173, GRN, 4); dot(ctx, ox, oy, INK, 5);
    { const q = (now() * 0.5) % 1; ctx.globalAlpha = Math.min(1, 5 * (1 - q)); dot(ctx, ox + q * 86, oy, '#9fc0ff', 4.5); dot(ctx, ox, oy + q * 150, '#9fe0b0', 4.5); ctx.globalAlpha = 1; }
    U.text(ctx, 'B_H = 20 μT', ox + 2, oy - 14, { size:17, color:BLU }); U.text(ctx, 'B_V = 34.6 μT', ox + 12, oy + 120, { size:17, color:GRN });
    U.text(ctx, T('horizontal'), ox + 50, oy + 26, { align:'center', size:14, color:SOFT }); };
  // 6: three samples hanging on threads just above identical magnet poles (shown before they are let go)
  const SAMP = [['bismuth', '#c8b4c6'], ['aluminium', '#dde1e8'], ['nickel', '#a6a184']];
  const samplesPic = ctx => { ctx.fillStyle = '#8a7f6a'; ctx.fillRect(40, 104, 460, 12);
    const sw = 5 * Math.sin(now() * 2.2);
    SAMP.forEach(([n, c], i) => { const x = 110 + i * 160, xs = x + sw; line(ctx, x, 116, xs, 300, '#6b6478', 1.5);
      ctx.fillStyle = c; U.rr(ctx, xs - 22, 300, 44, 26, 6); ctx.fill(); ctx.strokeStyle = '#4a4f5c'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = NCOL; ctx.fillRect(x - 30, 370, 60, 80); ctx.strokeStyle = '#3b3550'; ctx.strokeRect(x - 30, 370, 60, 80); U.text(ctx, 'N', x, 400, { align:'center', size:20, color:'#fff' });
      fit(ctx, T(n), x, 484, 150, { align:'center', size:18, color:INK }); }); };

  /* ================= H50 · Magnetism and matter ================= */
  G('elec')('H50', 'hsmagmat', '🧭', 'Compass Lab', 'Magnetism & Matter',
    'A bar magnet behaves like a <b>magnetic dipole</b> with moment <b>m</b> (pole strength × length, pointing from S to N); a current loop is a dipole too, with <b>m = NIA</b>. Far from a short magnet the field on its <b>axis</b>, B = (μ₀/4π) 2m ÷ d³, is <b>twice</b> the field on its <b>equator</b> at the same distance. In a uniform field a magnet feels a <b>torque τ = mB sin θ</b> that turns it towards the field, and its potential energy is <b>U = −mB cos θ</b>: lowest (most stable) at θ = 0°, highest at 180°, so flipping it takes work 2mB. The earth\'s field at a place splits into a horizontal part B cos δ and a vertical part B sin δ, where δ is the <b>angle of dip</b>. Materials react to a field in three ways: <b>diamagnetic</b> ones are weakly repelled, <b>paramagnetic</b> ones weakly attracted and <b>ferromagnetic</b> ones strongly attracted.',
    'm = q × 2l   m = N I A      B_axial = (μ₀/4π) 2m ÷ d³      B_equator = (μ₀/4π) m ÷ d³      τ = mB sin θ      U = −mB cos θ      W(0° → 180°) = 2mB      B_H = B cos δ   B_V = B sin δ   tan δ = B_V ÷ B_H',
    'μ₀/4π = 10⁻⁷ T m/A. Turn cm into m and cm² into m² before using the formulas. The needle is happiest (lowest U) when it points along the field; the torque is biggest when it is at 90°.',
    'Lay a bar magnet on a sheet of paper and move a small compass around it, marking the needle direction with short arrows. Join the arrows into field lines, then compare how far away the needle still turns on the axis and on the side of the magnet.',
    [ chp('Axis or equator?', 'A short bar magnet has moment <b>0.5 A m²</b>. Compass <b>A</b> is on its axis and compass <b>B</b> on its equator, each <b>10 cm</b> from the centre. The field at A is <b>100 μT</b>. What is the field at B?',
        ['25 μT', '50 μT', '100 μT', '200 μT'], 2,
        'On the axis B = 10⁻⁷ × 2 × 0.5 ÷ 0.1³ = 100 μT, but on the equator the factor 2 is missing: B = 10⁻⁷ × 0.5 ÷ 0.1³ = 50 μT, half as much, and it points from N to S, opposite to m.', axialPic),
      pic('Coil as a magnet', 'A flat rectangular coil of <b>50 turns</b>, <b>20 cm × 10 cm</b>, carries a current of <b>2 A</b>. Set the arrow to the coil\'s <b>magnetic moment</b> m = NIA.', 2, [0, 5, 0.1, 'magnetic moment (A m²)'],
        'A = 0.2 × 0.1 = 0.02 m², so m = N I A = 50 × 2 × 0.02 = 2 A m², pointing up out of the coil (right-hand rule). A bar magnet with pole strength 10 A m and length 0.2 m has the same moment.', coilPic),
      pic('Turning torque', 'A magnet of moment <b>2 A m²</b> sits at <b>30°</b> to a uniform field of <b>0.4 T</b>. Set the size of the <b>torque</b> τ = mB sin θ that turns it towards the field.', 0.4, [0, 1, 0.01, 'torque (N m)'],
        'τ = m B sin θ = 2 × 0.4 × sin 30° = 2 × 0.4 × 0.5 = 0.4 N m. At 90° it would be the largest, 0.8 N m, and at 0° it would be zero.', torquePic),
      chp('Most stable angle', 'A needle of moment <b>3 A m²</b> is in a field of <b>0.2 T</b>, with U = −mB cos θ. At which angle is it <b>most stable</b>, and how much <b>work</b> turns it from that angle to <b>θ = 180°</b>?',
        ['θ = 180°; W = 1.2 J', 'θ = 0°; W = 0.6 J', 'θ = 0°; W = 1.2 J', 'θ = 90°; W = 0.6 J'], 3,
        'mB = 3 × 0.2 = 0.6 J. U is lowest at θ = 0° (U = −0.6 J) and highest at 180° (U = +0.6 J), so W = 0.6 − (−0.6) = 1.2 J = 2mB. At 90° U = 0, but a small push makes the needle swing back towards 0°.', energyPic),
      chp('Angle of dip', 'At a place in the northern hemisphere the earth\'s field has a horizontal component <b>B_H = 20 μT</b> and a vertical component <b>B_V = 34.6 μT</b>. Using tan δ = B_V ÷ B_H, what <b>angle of dip δ</b> will the dip needle show?',
        ['30°', '45°', '60°', '90°'], 3,
        'tan δ = 34.6 ÷ 20 = 1.73 = √3, so δ = 60°. The total field is B = B_H ÷ cos δ = 20 ÷ 0.5 = 40 μT, and B sin δ = 40 × 0.866 = 34.6 μT checks out. Swapping the two parts would give 30°.', dipPic),
      chp('Repelled or attracted?', 'Small samples of <b>bismuth</b>, <b>aluminium</b> and <b>nickel</b> hang just above identical strong magnet poles. Which one is <b>weakly repelled</b>, and which is <b>strongly attracted</b>?',
        ['Repelled: nickel · Attracted: bismuth', 'Repelled: bismuth · Attracted: nickel', 'Repelled: aluminium · Attracted: nickel', 'Repelled: bismuth · Attracted: aluminium'], 2,
        'Bismuth is diamagnetic, like copper and water: the field sets up tiny opposing moments, so it is pushed weakly away. Aluminium is paramagnetic and only weakly attracted, while nickel is ferromagnetic like iron and cobalt: its domains line up and it is pulled strongly.', samplesPic) ]);
})();
