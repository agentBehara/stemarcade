/* ================= HIGH SCHOOL · Physics · Circular motion (syllabus topic H17) =================
   Angular velocity, linear speed, centripetal acceleration and force, the friction limit on a flat curve,
   and the minimum speeds at the top and bottom of a vertical loop. Six rounds (slider answer or four-way choice),
   placed in the Mechanics section. Topic notes come from topics-hscirc.js. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'NCERT Class 11 · Motion in a Plane · Circular Motion';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawing helpers ---- */
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 4) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(16, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const txt = (ctx, s, x, y, col = INK, size = 17, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const ring = (ctx, x, y, R, col, lw = 3, dash) => { ctx.strokeStyle = col; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.stroke(); ctx.setLineDash([]); };
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  // a four-way choice with a picture on the left and narrower option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 400, 72, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i] + '    ' + T(o), 548, y + 46, { size:22, color:on ? '#fff' : INK }); }); };
    return r; };
  // a light dashed stripe along a circle; off (px) slides the dashes, so the track appears to move under the cart
  const stripe = (ctx, x, y, R, off, col = 'rgba(255,255,255,.85)', lw = 2) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash([10, 14]); ctx.lineDashOffset = off; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.stroke(); ctx.restore(); };
  // a cart drawn as a small rounded box centred at (x, y), turned by angle a
  const cart = (ctx, x, y, a, col = ORG) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = col; U.rr(ctx, -22, -14, 44, 24, 6); ctx.fill();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-12, 12, 5, 0, 7); ctx.arc(12, 12, 5, 0, 7); ctx.fill(); ctx.restore(); };

  // R1: a table fan seen from the front, spinning
  const fan = ctx => { const x = 250, y = 280, a = now() * 6; ctx.fillStyle = '#cfd6e6'; ctx.fillRect(x - 8, y, 16, 170); ctx.fillStyle = '#9aa3b8'; U.rr(ctx, x - 80, y + 160, 160, 26, 10); ctx.fill();
    ring(ctx, x, y, 150, '#9aa3b8', 3); for (let k = 0; k < 12; k++) { const b = k * Math.PI / 6; line(ctx, x + 30 * Math.cos(b), y + 30 * Math.sin(b), x + 150 * Math.cos(b), y + 150 * Math.sin(b), '#d5dae6', 1); }
    for (let k = 0; k < 3; k++) { const b = a + k * 2 * Math.PI / 3; ctx.save(); ctx.translate(x, y); ctx.rotate(b); ctx.fillStyle = 'rgba(58,111,216,.75)'; ctx.beginPath(); ctx.ellipse(75, 0, 62, 26, 0, 0, 7); ctx.fill(); ctx.restore(); }
    dot(ctx, x, y, INK, 14); ctx.strokeStyle = ORG; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 175, -2.4, -0.7); ctx.stroke(); arrow(ctx, x + 175 * Math.cos(-0.8), y + 175 * Math.sin(-0.8), x + 175 * Math.cos(-0.7) + 4, y + 175 * Math.sin(-0.7) + 6, ORG, 3);
    txt(ctx, 'ω = ?', x + 110, y - 150, ORG, 24); };

  // R2: a giant wheel; the top cabin's velocity arrow follows the slider
  const wheel = (ctx, v) => { const x = 300, y = 300, R = 170, rot = 0.4 * now(); ring(ctx, x, y, R, '#7b6aa8', 5); line(ctx, x, y, x - 110, 495, SOFT, 6); line(ctx, x, y, x + 110, 495, SOFT, 6);
    // spokes and hanging cabins turn together at ω = 0.4 rad/s; the cabin at the top is drawn in orange whenever one passes there
    for (let k = 0; k < 8; k++) { const b = -Math.PI / 2 + k * Math.PI / 4 + rot, cx = x + R * Math.cos(b), cy = y + R * Math.sin(b); line(ctx, x, y, cx, cy, '#c7b8ff', 2); ctx.fillStyle = '#f0b27a'; U.rr(ctx, cx - 14, cy, 28, 22, 6); ctx.fill(); }
    dot(ctx, x, y, INK, 9); line(ctx, x, y, x, y - R, ORG, 3); dot(ctx, x, y - R, ORG, 8);
    txt(ctx, 'r = 15 m', x + 12, y - 130, ORG, 18); txt(ctx, 'ω = 0.4 rad/s', x + R + 40, y + 60, VIO, 20);
    arrow(ctx, x, y - R - 22, x + v * 16, y - R - 22, GRN, 5); txt(ctx, 'v = ' + fmt(v) + ' m/s', x + Math.max(v * 16, 60) + 12, y - R - 16, GRN, 18); };

  // R3: a washing-machine drum with a sock on the wall
  const drum = ctx => { const x = 250, y = 290, R = 160; ctx.fillStyle = '#eef1f8'; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); ring(ctx, x, y, R, '#7b6aa8', 6);
    for (let k = 0; k < 24; k++) { const b = k * Math.PI / 12; dot(ctx, x + (R - 16) * Math.cos(b), y + (R - 16) * Math.sin(b), '#b8c0d4', 4); }
    const b = now() * 1.2, sx = x + (R - 16) * Math.cos(b), sy = y + (R - 16) * Math.sin(b); dot(ctx, sx, sy, RED, 13);
    arrow(ctx, sx, sy, sx - 90 * Math.cos(b), sy - 90 * Math.sin(b), BLU, 5); txt(ctx, 'a', sx - 105 * Math.cos(b) - 6, sy - 105 * Math.sin(b) + 6, BLU, 20);
    arrow(ctx, sx, sy, sx - 80 * Math.sin(b), sy + 80 * Math.cos(b), GRN, 4); txt(ctx, 'v', sx - 95 * Math.sin(b) - 5, sy + 95 * Math.cos(b) + 6, GRN, 20);
    dot(ctx, x, y, INK, 6); line(ctx, x, y, x - R, y, ORG, 2); txt(ctx, 'r = 0.25 m', x - 150, y - 10, ORG, 16); txt(ctx, 'ω = 40 rad/s', x - 60, y + 210, VIO, 18); };

  // R4: a car on a flat roundabout (top view) and a bar comparing mv²/r with the friction limit
  const curve = (ctx, v) => { const x = 320, y = 310, R = 170, F = 1000 * v * v / 80, ok = F <= 5000 + 1e-6;
    ctx.strokeStyle = '#c9cdd8'; ctx.lineWidth = 46; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.setLineDash([12, 12]); ctx.lineDashOffset = v * now() * R / 80; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    ctx.fillStyle = '#bfe3c9'; ctx.beginPath(); ctx.arc(x, y, R - 30, 0, 7); ctx.fill();
    // bushes on the island stir in the breeze, so the scene lives even when the car is parked (no link to the speed)
    [30, 90, 150, 210, 330].forEach((d, k) => { const b = d * Math.PI / 180, sw = 2 * Math.sin(now() * 1.5 + k * 1.3); dot(ctx, x + 95 * Math.cos(b), y + 95 * Math.sin(b), '#8cc79c', 13); dot(ctx, x + 95 * Math.cos(b) + sw, y + 95 * Math.sin(b) - 3, '#6fb583', 8); });
    dot(ctx, x, y, INK, 6); txt(ctx, 'r = 80 m', x - 40, y + 30, INK, 17);
    if (!ok) { ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(x, y - R); ctx.quadraticCurveTo(x + 200, y - R - 10, x + 300, y - R + 40); ctx.stroke(); ctx.setLineDash([]); }
    cart(ctx, x, y - R, 0, ok ? ORG : RED); arrow(ctx, x + 26, y - R - 30, x + 26 + Math.max(4, v * 6), y - R - 30, GRN, 4); txt(ctx, 'v', x + 34 + Math.max(4, v * 6), y - R - 24, GRN, 20);
    arrow(ctx, x, y - R + 16, x, y - R + 16 + Math.min(220, F / 5000 * 110), BLU, 5); txt(ctx, 'mv²/r', x + 12, y - R + 60, BLU, 18);
    // force bar: 0 … 12 000 N
    const bx = 740, by = 470, bh = 250, S = f => by - Math.min(1, f / 12000) * bh; ctx.fillStyle = '#fff'; U.rr(ctx, bx, by - bh, 60, bh, 8); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = INK; ctx.fillRect(bx + 6, S(F), 48, by - S(F)); line(ctx, bx - 14, S(5000), bx + 74, S(5000), RED, 3);
    txt(ctx, T('friction limit'), bx + 80, S(5000) + 6, RED, 15); txt(ctx, '5000 N', bx + 80, S(5000) + 26, RED, 15);
    txt(ctx, fmt(Math.round(F)) + ' N', bx + 30, by + 26, INK, 16, 'center'); txt(ctx, T(ok ? 'grips' : 'skids!'), bx + 30, by - bh - 16, INK, 20, 'center'); };

  // R5: the top of a vertical loop; the cart stays on only if v²/r ≥ g
  const loopTop = (ctx, v) => { const x = 300, y = 300, R = 160, need = v * v / 10, ok = need >= 10 - 1e-6; // two faint clouds drift slowly behind the loop (neutral background motion)
    [[0, 215], [0.5, 262]].forEach(([ph, cy]) => { const f = ((now() * 12 + ph * 180) % 180) / 180, cx = 490 + 180 * f; ctx.fillStyle = 'rgba(200,215,240,' + (0.55 * Math.sin(Math.PI * f)).toFixed(3) + ')'; ctx.beginPath(); ctx.ellipse(cx, cy, 34, 11, 0, 0, 7); ctx.ellipse(cx + 16, cy - 8, 20, 10, 0, 0, 7); ctx.fill(); });
    ring(ctx, x, y, R, '#7b6aa8', 8); stripe(ctx, x, y, R, -v * now() * 4); line(ctx, x - 260, y + R + 4, x + 260, y + R + 4, '#7b6aa8', 8);
    dot(ctx, x, y, INK, 6); line(ctx, x, y, x + R * 0.71, y + R * 0.71, ORG, 2); txt(ctx, 'r = 10 m', x + 40, y + 70, ORG, 17);
    const cy = y - R + 22; if (!ok) { ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.setLineDash([7, 7]); ctx.beginPath(); ctx.moveTo(x, cy); ctx.quadraticCurveTo(x - v * 6 - 20, cy + 10, x - v * 8 - 30, y + 60); ctx.stroke(); ctx.setLineDash([]); }
    cart(ctx, x, cy, Math.PI, ok ? ORG : RED); arrow(ctx, x - 30, cy - 4, x - 30 - Math.max(4, v * 8), cy - 4, GRN, 4); txt(ctx, 'v', x - 46 - Math.max(4, v * 8), cy - 12, GRN, 20);
    arrow(ctx, x + 6, cy + 14, x + 6, cy + 84, RED, 5); txt(ctx, 'g = 10', x + 16, cy + 70, RED, 17);
    arrow(ctx, x - 6, cy + 14, x - 6, cy + 14 + Math.min(200, need * 7), BLU, 5); txt(ctx, 'v²/r = ' + fmt(need), x + 16, cy + 96, BLU, 17);
    txt(ctx, T(ok ? 'stays on track' : 'falls off!'), 810, 300, INK, 22, 'center'); };

  // R6: the bottom of a loop of radius 8 m, with the height 2r it must climb
  const loopBot = ctx => { const x = 260, y = 270, R = 140; ring(ctx, x, y, R, '#7b6aa8', 8); stripe(ctx, x, y, R, -now() * 40); line(ctx, x - 240, y + R + 4, x + 240, y + R + 4, '#7b6aa8', 8);
    cart(ctx, x + 40, y + R - 18, 0, ORG); arrow(ctx, x + 70, y + R - 26, x + 150, y + R - 26, GRN, 5); txt(ctx, 'v = ?', x + 156, y + R - 20, GRN, 20);
    dot(ctx, x, y - R, ORG, 9); txt(ctx, '√(gr)', x - 24, y - R - 16, ORG, 18); line(ctx, x - R - 40, y - R, x - R - 40, y + R, BLU, 2); arrow(ctx, x - R - 40, y, x - R - 40, y - R + 2, BLU, 2); arrow(ctx, x - R - 40, y, x - R - 40, y + R - 2, BLU, 2);
    txt(ctx, '2r = 16 m', x - R - 40, y - R - 14, BLU, 17, 'center'); dot(ctx, x, y, INK, 6); line(ctx, x, y, x + R, y, ORG, 2); txt(ctx, 'r = 8 m', x + 30, y - 10, ORG, 17); };

  /* ================= H17 · Circular motion ================= */
  G('mech')('H17', 'hscirc', '🎡', 'Loop-the-Loop', 'Uniform Circular Motion',
    'An object moving in a circle keeps changing direction, so it is <b>accelerating</b> even when its speed stays the same. Its <b>angular velocity</b> is ω = 2π/T = 2πf and its <b>linear speed</b> is v = ωr. The acceleration points to the centre, <b>a = v²/r = ω²r</b>, so a net inward <b>centripetal force F = mv²/r</b> is needed. Tension, friction, gravity or the push of a track can supply it. In a vertical loop the cart needs at least <b>√(gr)</b> at the top, and so at least <b>√(5gr)</b> at the bottom.',
    'ω = 2π/T = 2πf      v = ωr      a = v²/r = ω²r      F = mv²/r      flat curve: v_max = √(μgr)      loop: v_top ≥ √(gr), v_bottom ≥ √(5gr)',
    'Turn revolutions per second into ω by multiplying by 2π, then use v = ωr. For any turn, find the force that points to the centre and set it equal to mv²/r.',
    'Swing a small bucket of water in a vertical circle outdoors. Swing it too slowly at the top and the water falls out: the speed there must be at least √(gr).',
    [ chp('Fan speed', 'A table fan turns at <b>300</b> revolutions per minute. What is its angular velocity <b>ω = 2πf</b>, in rad/s? (π ≈ 3.14)', ['5π ≈ 15.7', '10π ≈ 31.4', '5', '600π ≈ 1885'], 2,
        '300 revolutions per minute ÷ 60 = 5 revolutions per second, so f = 5 Hz and ω = 2π × 5 = 10π ≈ 31.4 rad/s.', fan),
      pic('Giant wheel cabin', 'A giant wheel of radius <b>15 m</b> turns at <b>ω = 0.4 rad/s</b>. Set the speed of a cabin on its rim, <b>v = ωr</b>.', 6, [0, 15, 0.5, 'speed (m/s)'],
        'v = ωr = 0.4 × 15 = 6 m/s. Every cabin has the same ω; a point nearer the centre would move more slowly.', wheel),
      chp('Spin cycle', 'A washing-machine drum of radius <b>0.25 m</b> spins at <b>ω = 40 rad/s</b>. What is the centripetal acceleration of a sock on the drum wall, <b>a = ω²r</b>, in m/s²?', ['10', '100', '400', '6400'], 3,
        'a = ω²r = 40² × 0.25 = 1600 × 0.25 = 400 m/s², about 40 times g. The wall pushes the sock inward, but the water escapes through the holes.', drum),
      pic('Flat curve', 'A <b>1000 kg</b> car drives round a flat curve of radius <b>80 m</b>. Friction can give at most <b>μmg = 5000 N</b> sideways (μ = 0.5). Find the highest speed at which friction can still supply <b>mv²/r</b>.', 20, [0, 40, 1, 'speed (m/s)'],
        'mv²/r = μmg gives v = √(μgr) = √(0.5 × 10 × 80) = √400 = 20 m/s. Any faster and the car needs more than 5000 N, so it skids outward.', curve),
      pic('Top of the loop', 'A roller-coaster loop has radius <b>10 m</b>. At the <b>minimum speed</b> the track pushes with zero force at the top, so gravity alone gives the centripetal force: <b>mg = mv²/r</b>. Set that speed.', 10, [0, 20, 0.5, 'speed at top (m/s)'],
        'g = v²/r, so v = √(gr) = √(10 × 10) = 10 m/s. Any slower and gravity pulls the cart off the track.', loopTop),
      chp('Speed at the bottom', 'Another loop has radius <b>8 m</b> and no friction. The cart needs <b>√(gr)</b> at the top and must climb <b>2r</b> to get there. What is the minimum speed at the <b>bottom</b>?', ['8.9 m/s', '12.6 m/s', '20 m/s', '400 m/s'], 3,
        'Energy: v² at the bottom = gr + 2g(2r) = 5gr = 5 × 10 × 8 = 400, so v = √(5gr) = 20 m/s. 8.9 m/s is only the speed needed at the top.', loopBot) ]);
})();
