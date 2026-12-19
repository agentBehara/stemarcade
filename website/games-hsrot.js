/* ================= HIGH SCHOOL · Physics · Rotational motion (syllabus topic H25) =================
   Spin Lab: centre of mass of masses on a rod, moment of inertia of standard bodies, the parallel-axis theorem,
   torque and angular acceleration of a door, the rolling ramp race, and the energy and angular momentum of a flywheel.
   Six rounds (slider answer or four-way choice), placed in the Mechanics section. (The spinning skater is "angmom".)
   Words drawn on the canvas go through T(), so the pictures follow the chosen language. Topic notes: topics-hsrot.js. */
(() => {
  const K = window.MSK, K2 = window.MSK2; if (!K || !K2) return;
  const { game, rd, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch } = K2;
  const T = s => (window.TL ? TL(s) : s);
  const CH = 'NCERT Class 11 · System of Particles & Rotational Motion';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawing helpers (canvas 960 × 520; the value badge sits at x 700–920, y 90–186) ---- */
  const badge = (ctx, v, label) => { ctx.fillStyle = '#fff'; U.rr(ctx, 700, 90, 220, 96, 18); ctx.fill(); ctx.strokeStyle = '#7b5cff'; ctx.lineWidth = 3; ctx.stroke();
    U.text(ctx, fmt(v), 810, 148, { align:'center', size:36, color:VIO }); U.text(ctx, T(label), 810, 174, { align:'center', size:14, color:SOFT }); };
  const pic = (t, m, ans, c, why, draw) => rd(t, m, ans, c, why, (ctx, v, r) => { draw(ctx, v); badge(ctx, v, r.ctl.v.label); });
  const line = (ctx, a, b, c, d, col = INK, lw = 3, dash) => { ctx.strokeStyle = col; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); ctx.setLineDash([]); };
  const dot = (ctx, x, y, col, R = 7) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); };
  const txt = (ctx, s, x, y, col = INK, size = 17, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 4) => U.arrow(ctx, x0, y0, x1, y1, col, lw);
  const now = () => (typeof ANIM_NOW === 'function' ? ANIM_NOW() : 0);
  // a downward weight arrow whose dashes stream downwards (gravity pulling)
  const weight = (ctx, x, y, len, col) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.setLineDash([6, 5]); ctx.lineDashOffset = -(now() * 22) % 11; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + len - 8); ctx.stroke(); ctx.restore();
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y + len + 2); ctx.lineTo(x - 7, y + len - 10); ctx.lineTo(x + 7, y + len - 10); ctx.closePath(); ctx.fill(); };
  // a curved arrow round (x, y) of radius R from angle a0 to a1 (radians, canvas direction)
  const arc = (ctx, x, y, R, a0, a1, col, lw = 3) => { if (Math.abs(a1 - a0) < 0.02) return; const ccw = a1 < a0; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(x, y, R, a0, a1, ccw); ctx.stroke();
    const s = ccw ? -1 : 1, ex = x + R * Math.cos(a1), ey = y + R * Math.sin(a1), tx = -Math.sin(a1) * s, ty = Math.cos(a1) * s, h = 13;
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(ex + tx * h * 0.6, ey + ty * h * 0.6); ctx.lineTo(ex - tx * h * 0.5 + Math.cos(a1) * h * 0.55, ey - ty * h * 0.5 + Math.sin(a1) * h * 0.55); ctx.lineTo(ex - tx * h * 0.5 - Math.cos(a1) * h * 0.55, ey - ty * h * 0.5 - Math.sin(a1) * h * 0.55); ctx.closePath(); ctx.fill(); };
  const ball = (ctx, x, y, R, col) => { const g = ctx.createRadialGradient(x - R * 0.35, y - R * 0.4, R * 0.1, x, y, R); g.addColorStop(0, '#fff'); g.addColorStop(1, col); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); };
  const hoop = (ctx, x, y, R, col) => { ctx.strokeStyle = col; ctx.lineWidth = Math.max(5, R * 0.22); ctx.beginPath(); ctx.arc(x, y, R - ctx.lineWidth / 2, 0, 7); ctx.stroke(); };
  const disc = (ctx, x, y, R, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); dot(ctx, x, y, '#fff', 3); };
  const ground = (ctx, x0, x1, y) => { line(ctx, x0, y, x1, y, INK, 3); for (let x = x0; x < x1; x += 16) line(ctx, x + 2, y + 12, x + 12, y, '#b6abd6', 2); };

  // a four-way choice with a picture on the left and the option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, s = T(o); ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 400, 72, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i] + '    ' + s, 548, y + 46, { size: s.length > 24 ? 17 : 22, color:on ? '#fff' : INK }); }); };
    return r; };

  /* round 1: a light metre rod with 2, 3 and 5 kg masses; the slider moves the support */
  const R1 = { x0: 110, s: 5, y: 300 };
  const r1 = (ctx, v) => { const { x0, s, y } = R1, X = c => x0 + c * s;
    ctx.fillStyle = '#d9b77a'; U.rr(ctx, x0 - 8, y - 7, 100 * s + 16, 14, 5); ctx.fill(); ctx.strokeStyle = '#8a6a33'; ctx.lineWidth = 2; ctx.stroke();
    for (let c = 0; c <= 100; c += 10) { line(ctx, X(c), y + 7, X(c), y + (c % 50 ? 15 : 21), '#8a6a33', 2); txt(ctx, String(c), X(c), y + 40, SOFT, 13, 'center'); }
    [[0, 2, 22, BLU], [40, 3, 27, GRN], [100, 5, 34, RED]].forEach(([c, m, R, col]) => { ball(ctx, X(c), y - 7 - R, R, col); weight(ctx, X(c), y - 7 - R, m * 8, INK); txt(ctx, m + ' kg', X(c), y - 2 * R - 24, col, 18, 'center'); });
    const px = X(v); ctx.fillStyle = '#7b6aa8'; ctx.beginPath(); ctx.moveTo(px, y + 46); ctx.lineTo(px - 26, y + 96); ctx.lineTo(px + 26, y + 96); ctx.closePath(); ctx.fill();
    ground(ctx, 70, 660, y + 98); line(ctx, px, y - 120, px, y + 46, VIO, 2, [6, 6]); txt(ctx, 'x = ' + fmt(v) + ' cm', px, y - 128, VIO, 17, 'center');
    txt(ctx, T('light rod, 100 cm'), 385, 470, SOFT, 15, 'center'); };

  /* round 2: ring, disc, solid sphere and rod, each with its spin axis (left half) */
  const r2 = ctx => { const axis = (x, y, h, h2 = h) => line(ctx, x, y - h, x, y + h2, VIO, 2, [6, 5]);
    const cell = [[130, 175], [370, 175], [130, 375], [370, 375]];
    ctx.strokeStyle = ORG; ctx.lineWidth = 4; U.rr(ctx, 255, 92, 230, 180, 16); ctx.stroke();
    // ring and disc drawn lying flat, the axis standing through the centre (perpendicular to the face)
    const sp = now() * 1.6, mark = (x, y, rx, ry, col, R = 6) => dot(ctx, x + rx * Math.cos(sp), y + ry * Math.sin(sp), col, R);
    let [x, y] = cell[0]; axis(x, y, 60, 42); ctx.strokeStyle = BLU; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(x, y, 80, 26, 0, 0, 7); ctx.stroke(); mark(x, y, 80, 26, '#fff', 4); txt(ctx, T('ring'), x, y + 72, INK, 17, 'center');
    [x, y] = cell[1]; ctx.fillStyle = '#f3c77a'; ctx.beginPath(); ctx.ellipse(x, y + 6, 80, 26, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, y, 80, 26, 0, 0, 7); ctx.fillStyle = ORG; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); line(ctx, x, y, x + 70 * Math.cos(sp), y + 22 * Math.sin(sp), '#fff', 3); axis(x, y, 60, 42);
    txt(ctx, T('disc'), x, y + 86, ORG, 18, 'center'); txt(ctx, '4 kg,  R = 0.5 m', x, y + 62, INK, 15, 'center');
    [x, y] = cell[2]; ball(ctx, x, y, 52, GRN); { const c = Math.cos(sp); if (Math.sin(sp) > 0) { ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y, Math.abs(c) * 52, 52, 0, -Math.PI / 2, Math.PI / 2, c < 0); ctx.stroke(); } } axis(x, y, 70, 62); txt(ctx, T('solid sphere'), x, y + 88, INK, 17, 'center');
    [x, y] = cell[3]; ctx.strokeStyle = '#a8742a'; ctx.lineWidth = 12; ctx.lineCap = 'round'; { const c = Math.cos(sp), s2 = Math.sin(sp); line(ctx, x - 95 * c, y - 14 * s2, x + 95 * c, y + 14 * s2, '#a8742a', 12); } ctx.lineCap = 'butt'; axis(x, y, 60, 60); txt(ctx, T('rod'), x, y + 88, INK, 17, 'center'); txt(ctx, T('axis'), x + 10, y - 48, VIO, 15); };

  /* round 3: a 2 m rod seen from above, the centre axis and a parallel axis 0.5 m away; bars compare I_cm with the slider */
  const r3 = (ctx, v) => { const x0 = 120, s = 240, y = 230, cx = x0 + s, ax = cx + 0.5 * s;
    ctx.fillStyle = '#d9b77a'; U.rr(ctx, x0, y - 10, 2 * s, 20, 8); ctx.fill(); ctx.strokeStyle = '#8a6a33'; ctx.lineWidth = 2; ctx.stroke();
    dot(ctx, cx, y, RED, 8); txt(ctx, 'G', cx - 22, y - 18, RED, 18); ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ax, y, 10, 0, 7); ctx.stroke(); dot(ctx, ax, y, VIO, 4);
    { const sp = now() * 1.2; ctx.setLineDash([4, 6]); ctx.strokeStyle = 'rgba(217,71,63,.35)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(ax, y, 0.5 * s, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      dot(ctx, ax - 0.5 * s * Math.cos(sp), y - 0.5 * s * Math.sin(sp), 'rgba(217,71,63,.55)', 6); arc(ctx, ax, y, 34, -2.6 + sp, -0.6 + sp, VIO, 3); } txt(ctx, T('new axis'), ax + 42, y - 22, VIO, 15);
    line(ctx, cx, y + 26, cx, y + 56, SOFT, 2); line(ctx, ax, y + 26, ax, y + 56, SOFT, 2); arrow(ctx, cx + 60, y + 44, cx + 2, y + 44, ORG, 2); arrow(ctx, ax - 60, y + 44, ax - 2, y + 44, ORG, 2); txt(ctx, 'd = 0.5 m', (cx + ax) / 2, y + 76, ORG, 16, 'center');
    line(ctx, x0, y - 62, x0, y - 82, SOFT, 2); line(ctx, x0 + 2 * s, y - 62, x0 + 2 * s, y - 82, SOFT, 2); line(ctx, x0, y - 72, x0 + 2 * s, y - 72, SOFT, 2); txt(ctx, 'L = 2 m,  M = 3 kg', cx, y - 82, INK, 16, 'center');
    const bs = 80, by = 380; txt(ctx, 'I_cm', 110, by + 6, RED, 17, 'right'); ctx.fillStyle = RED; ctx.fillRect(120, by - 14, 1 * bs, 26); txt(ctx, '1 kg·m²', 120 + bs + 10, by + 6, RED, 15);
    txt(ctx, 'I', 110, by + 56, VIO, 17, 'right'); ctx.fillStyle = VIO; ctx.fillRect(120, by + 36, Math.max(2, v * bs), 26); for (let k = 0; k <= 6; k++) { line(ctx, 120 + k * bs, by + 68, 120 + k * bs, by + 76, SOFT, 2); txt(ctx, String(k), 120 + k * bs, by + 94, SOFT, 13, 'center'); } };

  /* round 4: a door seen from above, pushed at its edge at 30°; the curved arrow grows with α */
  const r4 = (ctx, v) => { const hx = 130, hy = 330, Lp = 420, ex = hx + Lp;
    ctx.fillStyle = '#cfc6e8'; ctx.fillRect(40, hy - 14, hx - 50, 28); line(ctx, 40, hy + 14, hx - 10, hy + 14, '#7b6aa8', 2); txt(ctx, T('wall'), 60, hy + 40, SOFT, 14);
    ctx.fillStyle = '#c98f4a'; U.rr(ctx, hx, hy - 9, Lp, 18, 4); ctx.fill(); ctx.strokeStyle = '#7a5227'; ctx.lineWidth = 2; ctx.stroke(); dot(ctx, hx, hy, INK, 9); txt(ctx, T('hinge'), hx, hy + 40, INK, 15, 'center');
    const a = Math.PI / 6, fx = ex + 150 * Math.cos(a), fy = hy + 150 * Math.sin(a); arrow(ctx, fx, fy, ex + 4, hy + 10, RED, 5); txt(ctx, 'F = 50 N', fx + 8, fy + 20, RED, 18);
    { const q = (now() * 0.7) % 1; ctx.globalAlpha = Math.min(1, 5 * (1 - q)); dot(ctx, fx + (ex + 20 - fx) * q, fy + (hy + 20 - fy) * q, '#ffd0c8', 5); ctx.globalAlpha = 1; }
    ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ex, hy, 56, 0, a); ctx.stroke(); txt(ctx, '30°', ex + 62, hy + 22, RED, 16); line(ctx, ex, hy, ex + 90, hy, SOFT, 2, [5, 5]);
    line(ctx, hx, hy + 66, ex, hy + 66, SOFT, 2); line(ctx, hx, hy + 56, hx, hy + 76, SOFT, 2); line(ctx, ex, hy + 56, ex, hy + 76, SOFT, 2); txt(ctx, 'r = 0.8 m', (hx + ex) / 2, hy + 94, INK, 16, 'center');
    const sw = Math.min(1, v / 12) * Math.PI / 2; arc(ctx, hx, hy, 150, 0, -sw, VIO, 4); if (sw > 0.05) txt(ctx, 'α', hx + 160 * Math.cos(-sw / 2) + 10, hy + 160 * Math.sin(-sw / 2), VIO, 22);
    txt(ctx, 'I = 4 kg·m²', 240, 476, INK, 18, 'center'); txt(ctx, T('top view'), 560, 476, SOFT, 15, 'center'); };

  /* round 5: three ramps of the same height, a ring, a disc and a solid sphere at the top (left half) */
  const r5 = ctx => { const lanes = [[hoop, BLU, 'ring'], [disc, ORG, 'disc'], [ball, GRN, 'solid sphere']];
    lanes.forEach(([f, col, name], i) => { const top = 110 + i * 125, x0 = 40, x1 = 470, h = 90, ang = Math.atan2(h, x1 - x0 - 30), R = 20;
      ctx.fillStyle = '#e4ddf7'; ctx.beginPath(); ctx.moveTo(x0, top); ctx.lineTo(x1 - 30, top + h); ctx.lineTo(x1, top + h); ctx.lineTo(x1, top + h + 4); ctx.lineTo(x0, top + h + 4); ctx.closePath(); ctx.fill();
      line(ctx, x0, top, x1 - 30, top + h, INK, 3); line(ctx, x1 - 30, top + h, x1, top + h, INK, 3); line(ctx, x0, top + h + 4, x1, top + h + 4, '#b6abd6', 2);
      const cx = x0 + 34 + R * Math.sin(ang), cy = top + 34 * Math.tan(ang) - R * Math.cos(ang); f(ctx, cx, cy, R, col); txt(ctx, T(name), x0 + 90, top + 8, col, 16);
      line(ctx, x1 - 6, top + h, x1 - 6, top + h - 40, INK, 2); const fl = 3 * Math.sin(now() * 6); ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(x1 - 6, top + h - 40); ctx.quadraticCurveTo(x1 - 18, top + h - 36 + fl, x1 - 30, top + h - 32 + fl * 0.6); ctx.quadraticCurveTo(x1 - 18, top + h - 28 - fl, x1 - 6, top + h - 24); ctx.closePath(); ctx.fill(); });
    txt(ctx, 'h = 1.75 m', 40, 488, INK, 17); txt(ctx, T('rolling, no slipping'), 230, 488, SOFT, 15); };

  /* round 6: a spinning flywheel, with an energy bar filled by the slider */
  const r6 = (ctx, v) => { const x = 280, y = 230, R = 130, a = now() * 2.5;
    ctx.fillStyle = '#9aa3b8'; ctx.beginPath(); ctx.moveTo(x - 16, y); ctx.lineTo(x - 50, y + R + 46); ctx.lineTo(x + 50, y + R + 46); ctx.lineTo(x + 16, y); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#4b5263'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(x, y, R - 11, 0, 7); ctx.stroke();
    for (let k = 0; k < 6; k++) { const b = a + k * Math.PI / 3; line(ctx, x, y, x + (R - 18) * Math.cos(b), y + (R - 18) * Math.sin(b), '#6b7280', 7); }
    dot(ctx, x, y, INK, 16); dot(ctx, x, y, '#cfd6e6', 6); arc(ctx, x, y, R + 22, -2.4, -0.7, BLU, 4); txt(ctx, 'ω = 30 rad/s', x + R + 10, y - R + 4, BLU, 18); txt(ctx, 'I = 2 kg·m²', x - R - 40, y - R + 4, INK, 18, 'right');
    const bx = 470, bw = 50, top = 230, bh = 250, f = Math.min(1, v / 2000); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(bx, top, bw, bh);
    ctx.fillStyle = ORG; ctx.fillRect(bx, top + bh * (1 - f), bw, bh * f); [0, 1000, 2000].forEach(e => { const Y = top + bh * (1 - e / 2000); line(ctx, bx + bw, Y, bx + bw + 8, Y, SOFT, 2); txt(ctx, e + ' J', bx + bw + 12, Y + 5, SOFT, 13); });
    txt(ctx, 'KE', bx + bw / 2, top - 12, ORG, 17, 'center'); };

  /* ================= H25 · Rotational motion ================= */
  G('mech')('H25', 'hsrot', '⚙️', 'Spin Lab', 'Rotational Motion: Centre of Mass, Moment of Inertia & Torque',
    'A body behaves as if its mass were gathered at its <b>centre of mass</b>, x_cm = Σmx/Σm. For turning, the role of mass is played by the <b>moment of inertia</b> I = Σmr², which depends on how far the mass lies from the axis: ring MR², disc ½MR², solid sphere ⅖MR², rod about its centre ML²/12. Moving the axis a distance d adds Md² (<b>parallel-axis theorem</b>). A force turns a body with a <b>torque</b> τ = rF sin θ, and <b>τ = Iα</b> is Newton\'s second law for rotation. A body <b>rolling without slipping</b> shares its energy between moving and spinning, so the one with the smallest k²/R² wins a ramp race. A spinning body stores <b>KE = ½Iω²</b> and has angular momentum <b>L = Iω</b>.',
    'x_cm = Σmx/Σm      I = Σmr²      ring MR², disc ½MR², sphere ⅖MR², rod ML²/12      I = I_cm + Md²      τ = rF sin θ = Iα      rolling: v = √(2gh/(1 + k²/R²))      KE = ½Iω²      L = Iω',
    'Find I from the shape first, and move the axis with I = I_cm + Md². Only the part of a force perpendicular to the lever arm turns, so τ = rF sin θ, and then α = τ/I just as a = F/m.',
    'Roll a ball, a full tin can and a bangle or roll of tape down a tilted board together. The ball wins and the hollow ring comes last, whatever their sizes.',
    [ pic('Balance the rod', 'A light rod <b>100 cm</b> long carries <b>2 kg</b> at the 0 cm mark, <b>3 kg</b> at 40 cm and <b>5 kg</b> at 100 cm. Slide the support to the <b>centre of mass</b> so the rod balances.', 62, [0, 100, 1, 'support position x (cm)'],
        'x_cm = (2 × 0 + 3 × 40 + 5 × 100)/(2 + 3 + 5) = 620/10 = 62 cm. The centre of mass sits nearer the heavy 5 kg end, not at the 50 cm middle.', r1),
      chp('Which formula?', 'The <b>disc</b> in the orange box has mass <b>4 kg</b> and radius <b>0.5 m</b>. It spins about the axis through its centre, perpendicular to its face. What is its moment of inertia?', ['1 kg·m²', '0.5 kg·m²', '0.4 kg·m²', '0.25 kg·m²'], 2,
        'For a uniform disc I = ½MR² = ½ × 4 × 0.5² = 0.5 kg·m². 1 kg·m² is MR² for a ring, 0.4 kg·m² is ⅖MR² for a solid sphere and 0.25 kg·m² is ¼MR² for a disc about a diameter.', r2),
      pic('Shift the axis', 'A uniform rod of mass <b>3 kg</b> and length <b>2 m</b> has I_cm = ML²/12 = <b>1 kg·m²</b> about its centre. It now spins about a parallel axis <b>0.5 m</b> from the centre. Set its moment of inertia about that axis.', 1.75, [0, 6, 0.25, 'moment of inertia I (kg·m²)'],
        'I = I_cm + Md² = 1 + 3 × 0.5² = 1 + 0.75 = 1.75 kg·m². About one end (d = 1 m) it would be 1 + 3 = 4 kg·m², which is ML²/3.', r3),
      pic('Push the door', 'A student pushes the edge of a door, <b>0.8 m</b> from the hinge, with <b>50 N</b> at <b>30°</b> to the door. The door\'s moment of inertia about the hinge is <b>4 kg·m²</b>. Find its angular acceleration α = τ/I.', 5, [0, 20, 0.5, 'angular acceleration α (rad/s²)'],
        'τ = rF sin θ = 0.8 × 50 × sin 30° = 0.8 × 50 × 0.5 = 20 N·m, so α = τ/I = 20 ÷ 4 = 5 rad/s². Forgetting sin 30° would give 10 rad/s².', r4),
      chp('Ramp race', 'A <b>ring</b>, a <b>disc</b> and a <b>solid sphere</b> are let go together from the top of identical ramps <b>1.75 m</b> high and roll without slipping. Which reaches the bottom first?', ['the ring', 'the disc', 'the solid sphere', 'all at the same time'], 3,
        'v = √(2gh/(1 + k²/R²)) and k²/R² is ⅖ for the sphere, ½ for the disc and 1 for the ring, so the sphere puts the least energy into spinning and wins. It reaches √(2 × 10 × 1.75/1.4) = √25 = 5 m/s; the ring comes last.', r5),
      pic('Flywheel store', 'A flywheel with moment of inertia <b>2 kg·m²</b> spins at <b>30 rad/s</b>. How much rotational kinetic energy does it store, <b>KE = ½Iω²</b>?', 900, [0, 2000, 50, 'rotational KE (J)'],
        'KE = ½Iω² = ½ × 2 × 30² = 900 J. Its angular momentum is L = Iω = 2 × 30 = 60 kg·m²/s; forgetting the ½ would give 1800 J.', r6) ]);
})();
