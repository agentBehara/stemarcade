/* ================= HIGH SCHOOL · Real world · Quadcopter pilot (syllabus topic H60) =================
   A four-rotor drone seen from the side: spinning rotor discs, one thrust arrow per rotor, the weight arrow
   and the tilt angle, with a small forward-speed graph. Tilting the thrust splits it into an up part
   (T cos θ = mg) and a forward part (T sin θ = ma).
   Six rounds: hover thrust per rotor, which rotors speed up to go forward, total thrust at 30° tilt,
   forward acceleration at that tilt, yaw by a pair of rotors, and flight time from the battery.
   Placed in Real World → Chips & Tech, next to Drone Balance (which covers hover and feedback control). */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Drones · Forces, Tilt and Thrust';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const D30 = Math.PI / 6, BODY = '#3d4458', ARM = '#5d6475', DISC = 'rgba(150,160,190,.30)';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const dash = (ctx, x0, y0, x1, y1, col, lw = 2) => { ctx.setLineDash([6, 5]); line(ctx, x0, y0, x1, y1, col, lw); ctx.setLineDash([]); };
  const caption = (ctx, s, x, y, col = SOFT, size = 14, align = 'left') => txt(ctx, T(s), x, y, col, size, align);

  /* ---- the quadcopter, seen from the side (front = right) ---- */
  // th: tilt in radians (+ = nose down, front end lower); F: thrust of the 4 rotors in N [back far, front far, back near, front near];
  // s: arrow scale in px per N; o.w: weight arrow length in N (drawn straight down); o.bob: gentle hover bobbing
  const drone = (ctx, x, y, th, F, s, o = {}) => { const t = now(); y += o.bob === false ? 0 : 3 * Math.sin(t * 2.2);
    const Z = o.z || 1.3; ctx.save(); ctx.translate(x, y); ctx.rotate(th); ctx.scale(Z, Z);
    const rot = [[-62, -30, 1], [86, -30, 1], [-80, -20, 0], [68, -20, 0]];   // [x, y, far?]
    // far arms and rotors first, lighter
    rot.forEach(([rx, ry, far], i) => { if (!far) return; line(ctx, rx * 0.25, -8, rx, ry + 4, '#9aa1b2', 5); });
    // body: shell, camera at the front, legs
    ctx.fillStyle = BODY; U.rr(ctx, -46, -22, 92, 30, 12); ctx.fill(); ctx.fillStyle = '#6b7390'; U.rr(ctx, -30, -18, 50, 8, 4); ctx.fill();
    ctx.fillStyle = '#2b2f3c'; ctx.beginPath(); ctx.arc(40, 14, 9, 0, 7); ctx.fill(); ctx.fillStyle = '#7fb3ff'; ctx.beginPath(); ctx.arc(43, 14, 4, 0, 7); ctx.fill();
    line(ctx, -26, 8, -36, 34, ARM, 3); line(ctx, 22, 8, 32, 34, ARM, 3); line(ctx, -44, 34, -28, 34, ARM, 3); line(ctx, 24, 34, 40, 34, ARM, 3);
    rot.forEach(([rx, ry, far], i) => { if (far) return; line(ctx, rx * 0.3, -6, rx, ry + 4, ARM, 6); });
    // motors, spinning blur discs and a blade flicker
    rot.forEach(([rx, ry, far], i) => { ctx.fillStyle = far ? '#9aa1b2' : '#2b2f3c'; U.rr(ctx, rx - 6, ry - 2, 12, 12, 3); ctx.fill();
      ctx.fillStyle = far ? 'rgba(150,160,190,.18)' : DISC; ctx.beginPath(); ctx.ellipse(rx, ry - 4, 34, 5, 0, 0, 7); ctx.fill();
      const c = Math.cos(t * 37 + i * 1.7) * 34; line(ctx, rx - c, ry - 4, rx + c, ry - 4, far ? '#b5bccb' : '#55607a', 2); });
    // one thrust arrow above each rotor, along the rotor axis
    rot.forEach(([rx, ry, far], i) => { const L = Math.max(0, F[i]) * s / Z; if (L > 1) arrow(ctx, rx, ry - 10, rx, ry - 10 - L, far ? '#8fb6a0' : GRN, far ? 2.5 : 3.5); });
    ctx.restore();
    if (o.w) { arrow(ctx, x, y + 6, x, y + 6 + o.w * s, RED, 4); txt(ctx, 'mg', x + 10, y + 6 + o.w * s - 4, RED, 16); }
    return y; };
  // tilt angle mark between the vertical and the drone's up axis, from point (x, y)
  const angleMark = (ctx, x, y, th, r, lab) => { dash(ctx, x, y, x, y - r - 18, SOFT, 1.5); ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + th); ctx.stroke();
    const b = th * 0.42, rl = r + 20; txt(ctx, lab, x + rl * Math.sin(b), y - rl * Math.cos(b) + 5, VIO, 15, 'center'); };
  // the resultant thrust T along the drone's up axis and its two parts; L in px
  const resultant = (ctx, x, y, th, L, parts) => { const ex = x + L * Math.sin(th), ey = y - L * Math.cos(th);
    if (parts) { dash(ctx, x, y, x, ey, BLU, 2); dash(ctx, x, ey, ex, ey, ORG, 2); dash(ctx, ex, ey, ex, y, '#c7cbe0', 1); }
    arrow(ctx, x, y, ex, ey, VIO, 5); txt(ctx, 'T', ex + 8, ey + 4, VIO, 18); return [ex, ey]; };
  // ground with marks that scroll by distance d (m)
  const ground = (ctx, x0, x1, y, d = 0) => { line(ctx, x0, y, x1, y, '#b9bfce', 3); const sp = 46, off = ((d * 18) % sp + sp) % sp;
    for (let xx = x0 - off + sp; xx < x1; xx += sp) line(ctx, xx, y + 3, xx - 10, y + 12, '#c9cfdc', 2); };
  // forward speed against time: v = a t over 0…2 s (axis to 30 m/s), with a moving dot
  const vgraph = (ctx, x, y, w, h, a, tc) => { caption(ctx, 'forward speed', x, y - h - 16);
    [10, 20, 30].forEach(v => { const yy = y - v / 30 * h; line(ctx, x, yy, x + w, yy, '#e1e3ee', 1); txt(ctx, String(v), x - 6, yy + 5, SOFT, 12, 'right'); });
    line(ctx, x, y, x + w, y, SOFT, 2); line(ctx, x, y + 4, x, y - h - 6, SOFT, 2); txt(ctx, 'v (m/s)', x + 6, y - h - 0, SOFT, 13); txt(ctx, 't (s)', x + w + 8, y + 5, SOFT, 13);
    [1, 2].forEach(k => txt(ctx, String(k), x + w * k / 2, y + 18, SOFT, 12, 'center'));
    const vv = u => Math.min(30, a * u); ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.beginPath();
    for (let i = 0; i <= 60; i++) { const u = 2 * i / 60, yy = y - vv(u) / 30 * h; i ? ctx.lineTo(x + w * i / 60, yy) : ctx.moveTo(x, yy); } ctx.stroke();
    if (tc != null) dot(ctx, x + w * tc / 2, y - vv(tc) / 30 * h, RED, 6); };
  const loopT = () => Math.min(2, now() % 2.6);
  const data = (ctx, list, x, y, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 28, col, 18));

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: hovering; the slider sets each rotor's thrust (all four equal), weight 9.6 N on the same scale
  const r1 = (ctx, v) => { ground(ctx, 30, 660, 470); const S = 12; drone(ctx, 300, 260, 0, [v, v, v, v], S, { w:9.6 });
    data(ctx, ['m = 0.96 kg', 'mg = 9.6 N', '4 × ? = 9.6 N'], 520, 250); vgraph(ctx, 730, 450, 170, 110, 0, loopT()); };
  // R2: hovering level, front to the right; which rotors speed up to fly forward?
  const r2 = ctx => { ground(ctx, 20, 500, 480); const y = drone(ctx, 230, 230, 0, [2.4, 2.4, 2.4, 2.4], 12);
    caption(ctx, 'back', 100, 305, SOFT, 15, 'center'); caption(ctx, 'front', 350, 305, SOFT, 15, 'center');
    arrow(ctx, 380, 170, 470, 170, VIO, 3); caption(ctx, 'forward', 425, 158, VIO, 15, 'center');
    vgraph(ctx, 300, 445, 150, 70, 0, loopT()); };
  // R3: tilted 30° nose-down; the slider sets the total thrust T (shared by four rotors), with its up and forward parts
  const r3 = (ctx, v) => { ground(ctx, 30, 660, 480); const x = 280, y0 = 300, S = 9;
    const y = drone(ctx, x, y0, D30, [v / 4, v / 4, v / 4, v / 4], S, { w:9.6 });
    resultant(ctx, x, y, D30, v * S, true); angleMark(ctx, x, y, D30, 52, '30°');
    data(ctx, ['mg = 9.6 N', 'cos 30° ≈ 0.866'], 560, 260); txt(ctx, 'T cos 30°', 560, 330, BLU, 17); txt(ctx, 'T sin 30°', 560, 358, ORG, 17); };
  // R4: same tilt at steady height; the slider sets the forward acceleration: the graph slope and the scrolling ground follow it
  const r4 = (ctx, v) => { const tc = loopT(), d = 0.5 * v * tc * tc; ground(ctx, 30, 660, 480, d); const x = 260, S = 9;
    const y = drone(ctx, x, 290, D30, [2.75, 2.75, 2.75, 2.75], S, { w:9.6 }), L = 9.6 / Math.cos(D30) * S;
    resultant(ctx, x, y, D30, L, true); angleMark(ctx, x, y, D30, 52, '30°');
    const ex = x + L * Math.sin(D30), ey = y - L * Math.cos(D30); arrow(ctx, x, ey, ex, ey, ORG, 4);
    data(ctx, ['m = 0.96 kg', 'mg = 9.6 N', 'tan 30° ≈ 0.577'], 470, 230); vgraph(ctx, 730, 450, 170, 110, v, tc); };
  // R5: seen from above; rotors 1 (front left) and 3 (back right) clockwise, 2 and 4 anticlockwise
  const r5 = ctx => { const x = 250, y = 290, t = now(), R = 108;
    caption(ctx, 'seen from above', 30, 490, SOFT, 15); caption(ctx, 'front', x, 150, SOFT, 15, 'center'); arrow(ctx, x, 190, x, 160, SOFT, 2);
    const P = [[-1, -1, 1], [1, -1, -1], [1, 1, 1], [-1, 1, -1]];   // [dx, dy, spin: +1 clockwise]
    P.forEach(([dx, dy]) => line(ctx, x, y, x + dx * R * 0.7, y + dy * R * 0.7, ARM, 9));
    ctx.fillStyle = BODY; U.rr(ctx, x - 34, y - 48, 68, 96, 16); ctx.fill(); ctx.fillStyle = '#7fb3ff'; ctx.beginPath(); ctx.arc(x, y - 38, 5, 0, 7); ctx.fill();
    P.forEach(([dx, dy, sp], i) => { const cx = x + dx * R * 0.7, cy = y + dy * R * 0.7;
      ctx.fillStyle = DISC; ctx.beginPath(); ctx.arc(cx, cy, 48, 0, 7); ctx.fill(); ctx.strokeStyle = '#c7cbe0'; ctx.lineWidth = 1.5; ctx.stroke();
      const a = sp * t * 9 + i; line(ctx, cx - 44 * Math.cos(a), cy - 44 * Math.sin(a), cx + 44 * Math.cos(a), cy + 44 * Math.sin(a), '#55607a', 4);
      dot(ctx, cx, cy, '#2b2f3c', 7);
      // spin direction arrow round the disc
      const a0 = sp > 0 ? -2.2 : -0.9, a1 = sp > 0 ? -0.9 : -2.2; ctx.strokeStyle = VIO; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(cx, cy, 58, Math.min(a0, a1), Math.max(a0, a1)); ctx.stroke();
      const hx = cx + 58 * Math.cos(a1), hy = cy + 58 * Math.sin(a1), tg = a1 + sp * Math.PI / 2; arrow(ctx, hx - 8 * Math.cos(tg), hy - 8 * Math.sin(tg), hx + 4 * Math.cos(tg), hy + 4 * Math.sin(tg), VIO, 2.5);
      txt(ctx, String(i + 1), cx + dx * 64, cy + dy * 64 + 6, INK, 20, 'center'); }); };
  // R6: hovering, the battery drains as the slider's minutes go by
  const r6 = (ctx, v) => { ground(ctx, 30, 460, 470); drone(ctx, 250, 250, 0, [2.4, 2.4, 2.4, 2.4], 12);
    // battery: drains on a loop as a picture of energy being used (not tied to the slider)
    const bx = 520, by = 240, bw = 130, bh = 64, f = 1 - (now() % 6) / 6; ctx.strokeStyle = INK; ctx.lineWidth = 3; U.rr(ctx, bx, by, bw, bh, 10); ctx.stroke();
    ctx.fillStyle = INK; ctx.fillRect(bx + bw, by + 20, 9, 24); ctx.fillStyle = '#7fb069'; U.rr(ctx, bx + 6, by + 6, Math.max(4, (bw - 12) * f), bh - 12, 6); ctx.fill();
    data(ctx, ['4500 mAh', '14.8 V', T('hover power') + ': 148 W'], 520, 350);
    // a stopwatch whose hand shows the slider's minutes (one turn = 60 min)
    const cx = 800, cy = 380, R = 62, a = v / 60 * Math.PI * 2 - Math.PI / 2; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = INK; ctx.fillRect(cx - 8, cy - R - 14, 16, 10);
    for (let k = 0; k < 12; k++) { const b = k / 12 * Math.PI * 2; line(ctx, cx + (R - 8) * Math.cos(b), cy + (R - 8) * Math.sin(b), cx + (R - 2) * Math.cos(b), cy + (R - 2) * Math.sin(b), SOFT, 2); }
    [[0, '0'], [15, '15'], [30, '30'], [45, '45']].forEach(([m, s]) => { const b = m / 60 * Math.PI * 2 - Math.PI / 2; txt(ctx, s, cx + (R - 22) * Math.cos(b), cy + (R - 22) * Math.sin(b) + 5, SOFT, 12, 'center'); });
    if (v > 0) { ctx.fillStyle = 'rgba(122,106,168,.18)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R - 4, -Math.PI / 2, a); ctx.closePath(); ctx.fill(); }
    line(ctx, cx, cy, cx + (R - 12) * Math.cos(a), cy + (R - 12) * Math.sin(a), RED, 3); dot(ctx, cx, cy, INK, 5); caption(ctx, 'min', cx, cy + R + 20, SOFT, 14, 'center'); };

  /* ================= H60 · Quadcopter ================= */
  G('w-chip')('H60', 'hsquad', '🚁', 'Quadcopter Pilot', 'Thrust, Weight and Tilt: T cos θ = mg, T sin θ = ma',
    'A quadcopter\'s rotors push air down, so the air pushes the drone <b>up along the rotor axis</b>. To hover, the total thrust equals the weight: <b>4F = mg</b>. To fly forward it speeds up its back rotors, tips nose-down, and the thrust leans with it: the up part <b>T cos θ</b> must still equal mg, while the forward part <b>T sin θ = ma</b> speeds it up (so at steady height a = g tan θ). It turns on the spot (<b>yaw</b>) by speeding up the two rotors that spin one way and slowing the other two: the body twists the opposite way. Flight time = battery energy (Wh) ÷ power (W).',
    'hover: 4F = mg      tilted: T cos θ = mg      forward: T sin θ = ma      steady height: a = g tan θ      energy (Wh) = Ah × V      time (h) = Wh ÷ W',
    'Weight = mass × 10. At a tilt, split the thrust into an up part (× cos θ) and a forward part (× sin θ). Battery: Ah × V gives Wh; divide by the watts for hours, then × 60 for minutes.',
    'Watch a slow-motion video of a drone (or fly a toy one): it leans nose-down to speed up, leans back to brake, and turns on the spot without leaning at all. Feel a desk fan push back on your hand: that is thrust.',
    [ pic('Hover', 'The drone has mass <b>0.96 kg</b>, so its weight is <b>9.6 N</b> (g = 10 N/kg). It hovers with all <b>4</b> rotors pushing equally. Set the thrust of each rotor.', 2.4, [0, 5, 0.1, 'thrust per rotor (N)'],
        'Hovering means no acceleration, so the total thrust equals the weight, 9.6 N. Shared by 4 rotors: 9.6 ÷ 4 = 2.4 N each.', r1),
      chp('Go forward', 'The drone hovers level, front to the right. The pilot wants it to fly <b>forward</b>. Which rotors must spin faster first?', ['The back rotors, tipping the nose down', 'The front rotors, lifting the nose', 'All four rotors, equally', 'The left-side pair of rotors'], 1,
        'Faster back rotors lift the tail, so the drone tips nose-down and its thrust leans forward, pushing it ahead. Faster front rotors tip it backwards; all four faster just makes it climb; the left pair rolls it sideways.', r2),
      pic('Hold the height', 'Flying forward, the drone is tilted <b>30°</b>. Only the up part of the thrust, <b>T cos 30°</b>, holds up the <b>9.6 N</b> weight (cos 30° ≈ 0.866). Set the total thrust T.', 11.1, [0, 20, 0.1, 'total thrust T (N)'],
        'T cos 30° = 9.6, so T = 9.6 ÷ 0.866 ≈ 11.1 N. Tilting costs about 16% more thrust just to stay at the same height.', r3),
      pic('Forward push', 'Still tilted <b>30°</b> at a steady height, the forward part of the thrust is <b>9.6 N × tan 30°</b> (tan 30° ≈ 0.577). Set the drone\'s forward acceleration, with m = <b>0.96 kg</b>.', 5.8, [0, 15, 0.1, 'acceleration (m/s²)'],
        'Forward force = 9.6 × 0.577 ≈ 5.54 N, so a = F ÷ m = 5.54 ÷ 0.96 ≈ 5.8 m/s². Shortcut: a = g tan 30° = 10 × 0.577 ≈ 5.8 m/s² (ignoring air drag).', r4),
      chp('Turn on the spot', 'Seen from above, rotors <b>1</b> and <b>3</b> spin clockwise, rotors <b>2</b> and <b>4</b> anticlockwise. How does the drone turn (yaw) on the spot, without climbing or tilting?', ['Speed up 1 and 3, slow 2 and 4', 'Speed up 1 and 2, slow 3 and 4', 'Tilt the whole drone sideways', 'Stop rotor 4 for a moment'], 1,
        'Each rotor twists the air one way, so the air twists the body the other way (Newton\'s third law). Faster 1 and 3 with slower 2 and 4 keeps the total lift, but the clockwise twist wins, so the body turns anticlockwise. Faster 1 and 2 (the front pair) tip it backwards instead.', r5),
      pic('Flight time', 'The battery is <b>4500 mAh</b> at <b>14.8 V</b>, and hovering takes <b>148 W</b>. If the whole battery could be used, how many minutes can the drone hover?', 27, [0, 60, 1, 'flight time (min)'],
        'Energy = 4.5 Ah × 14.8 V = 66.6 Wh. Time = 66.6 ÷ 148 = 0.45 h = 0.45 × 60 = 27 min. Pilots land with about 20% left, so plan for about 22 min.', r6) ]);
})();
