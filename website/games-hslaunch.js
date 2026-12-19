/* ================= HIGH SCHOOL · Real world · Launch Day (syllabus topic H69) =================
   A generic rocket on a launch pad with a service tower: thrust from the exhaust (F = ṁ vₑ), thrust against weight
   at liftoff, the liftoff acceleration a = (F − mg) ÷ m, then a small Earth for the orbital speed just above the
   surface v = √(gR), the escape speed √(2gR) = √2 × v_orbit, and the sign of a satellite's total energy.
   Six rounds. Placed in Real World → Aerospace & Rockets. g = 10 N/kg, R_E = 6.4 × 10⁶ m, so GM = gR². */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Space · Launch Day';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => (typeof ANIM_NOW === 'function' ? ANIM_NOW() : 0);
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const STEEL = '#9aa1b2', DARK = '#5d6475', TOWER = '#b8442f', SMOKE = '#c3c7d1';
  const MN = 18;                                   // arrow length: pixels per meganewton
  const gE = 10, RE = 6.4e6, GM = gE * RE * RE;     // Earth with these numbers

  /* ---- the launch site ---- */
  // ground, a concrete deck with a flame trench, and the service tower (left of the rocket)
  const site = (ctx, x, yg, x0, x1, arms = true, rocketTop = yg - 200) => {
    ctx.fillStyle = '#dfe3ea'; ctx.fillRect(x0, yg, x1 - x0, 520 - yg); line(ctx, x0, yg, x1, yg, '#b9bfcc', 2);
    ctx.fillStyle = STEEL; ctx.fillRect(x - 85, yg - 20, 170, 20); ctx.fillStyle = '#3a3f4b'; ctx.fillRect(x - 20, yg - 20, 40, 20);
    const tx = x - 112, top = yg - 20 - 230; ctx.strokeStyle = TOWER; ctx.lineWidth = 3; ctx.strokeRect(tx, top, 34, 230);
    ctx.lineWidth = 1.5; for (let y = top; y < yg - 20; y += 23) { ctx.beginPath(); ctx.moveTo(tx, y); ctx.lineTo(tx + 34, y + 23); ctx.moveTo(tx + 34, y); ctx.lineTo(tx, y + 23); ctx.stroke(); }
    ctx.fillStyle = TOWER; ctx.fillRect(tx - 4, top - 8, 42, 8); line(ctx, tx + 17, top - 8, tx + 17, top - 30, TOWER, 2);
    if (arms) { ctx.fillStyle = DARK; [rocketTop + 40, rocketTop + 120].forEach(y => ctx.fillRect(tx + 34, y, x - 22 - tx - 34, 6)); } };
  // a generic rocket; yb: bottom of the nozzle, Hh: overall height, f: flame size 0…1
  const rocket = (ctx, x, yb, Hh, f) => { const W = Hh * 0.2, t = now(), top = yb - Hh, bodyTop = top + Hh * 0.18, bodyBot = yb - 14;
    if (f > 0.01) { const L = (30 + 150 * f) * (1 + 0.07 * Math.sin(t * 31) + 0.04 * Math.sin(t * 17));
      ctx.fillStyle = '#ff8a3d'; ctx.beginPath(); ctx.moveTo(x - W * 0.36, yb); ctx.quadraticCurveTo(x - W * 0.5, yb + L * 0.5, x, yb + L); ctx.quadraticCurveTo(x + W * 0.5, yb + L * 0.5, x + W * 0.36, yb); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.moveTo(x - W * 0.24, yb); ctx.quadraticCurveTo(x - W * 0.28, yb + L * 0.35, x, yb + L * 0.62); ctx.quadraticCurveTo(x + W * 0.28, yb + L * 0.35, x + W * 0.24, yb); ctx.closePath(); ctx.fill();
      for (let k = 0; k < 7; k++) { const p = (t * 2.2 + k / 7) % 1; dot(ctx, x + Math.sin(k * 2.1) * W * 0.2 * (1 - p), yb + p * L * 0.9, '#fff3c4', 2.5); } }
    // fins
    ctx.fillStyle = '#c0563a'; [-1, 1].forEach(s => { ctx.beginPath(); ctx.moveTo(x + s * W / 2, bodyBot - Hh * 0.2); ctx.lineTo(x + s * (W / 2 + W * 0.45), bodyBot + 2); ctx.lineTo(x + s * W / 2, bodyBot); ctx.closePath(); ctx.fill(); });
    // nozzle
    ctx.fillStyle = '#3a3f4b'; ctx.beginPath(); ctx.moveTo(x - W * 0.22, bodyBot); ctx.lineTo(x + W * 0.22, bodyBot); ctx.lineTo(x + W * 0.34, yb); ctx.lineTo(x - W * 0.34, yb); ctx.closePath(); ctx.fill();
    // body and nose
    ctx.fillStyle = '#f4f5f8'; ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.fillRect(x - W / 2, bodyTop, W, bodyBot - bodyTop); ctx.strokeRect(x - W / 2, bodyTop, W, bodyBot - bodyTop);
    ctx.fillStyle = '#e1e5ee'; ctx.beginPath(); ctx.moveTo(x - W / 2, bodyTop); ctx.quadraticCurveTo(x - W / 2, top + Hh * 0.05, x, top); ctx.quadraticCurveTo(x + W / 2, top + Hh * 0.05, x + W / 2, bodyTop); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#2b2f3a'; ctx.fillRect(x - W / 2, bodyTop + Hh * 0.28, W, Hh * 0.04); ctx.fillStyle = '#3a64c8'; ctx.fillRect(x - W / 2, bodyTop + Hh * 0.05, W, Hh * 0.03); ctx.fillRect(x - W / 2, bodyBot - Hh * 0.12, W, Hh * 0.03); };
  // smoke billowing sideways from the flame trench; f: 0…1
  const smoke = (ctx, x, yg, f) => { if (f < 0.02) return; const t = now();
    for (let k = 0; k < 10; k++) { const p = (t * 0.35 + k / 10) % 1, s = k % 2 ? 1 : -1; ctx.globalAlpha = 0.75 * (1 - p) * Math.min(1, f * 1.4);
      ctx.fillStyle = SMOKE; ctx.beginPath(); ctx.arc(x + s * (30 + p * 170 * (0.4 + f)), yg - 12 - p * 40 * f, 10 + p * 34 * (0.4 + f), 0, 7); ctx.fill(); } ctx.globalAlpha = 1; };
  // cold vapour venting from the side of the fuelled rocket on the pad: wisps drift out and rise as they fade
  const vent = (ctx, x, y) => { const t = now(); for (let k = 0; k < 4; k++) { const p = (t * 0.4 + k / 4) % 1; ctx.globalAlpha = 0.85 * (1 - p) * Math.min(1, p * 6);
      ctx.fillStyle = '#b4bac8'; ctx.beginPath(); ctx.arc(x + 8 + p * 46, y - p * 34 + 3 * Math.sin(k * 2.3 + t), 5 + p * 12, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; };
  // thrust (up) and weight (down) arrows from one point; lengths follow the numbers (MN)
  const forces = (ctx, x, y, F, Wt, labF, labW) => {
    if (F != null) { arrow(ctx, x, y, x, y - F * MN, ORG, 5); txt(ctx, labF, x + 14, y - F * MN + 14, ORG, 16); }
    if (Wt != null) { arrow(ctx, x, y, x, y + Wt * MN, BLU, 5); txt(ctx, labW, x + 14, y + Wt * MN - 4, BLU, 16); }
    dot(ctx, x, y, INK, 5); };
  const data = (ctx, list, x = 520, y = 240, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 18));

  /* ---- a small Earth ---- */
  const LAND = [[-0.35, -0.3, 0.32, 0.2, 0.4], [0.3, 0.1, 0.25, 0.35, -0.3], [-0.2, 0.45, 0.3, 0.16, 0.2], [0.45, -0.5, 0.18, 0.12, 0.6]];
  const earth = (ctx, cx, cy, r) => { ctx.fillStyle = '#d6e6ff'; ctx.beginPath(); ctx.arc(cx, cy, r + 6, 0, 7); ctx.fill();
    ctx.fillStyle = '#3d7fd6'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip();
    ctx.translate(cx, cy); ctx.rotate(now() * 0.12); ctx.fillStyle = '#5fae5a'; LAND.forEach(([a, b, c, d, e]) => { ctx.beginPath(); ctx.ellipse(a * r, b * r, c * r, d * r, e, 0, 7); ctx.fill(); }); ctx.restore();
    ctx.strokeStyle = '#2b5fa8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); };
  // flight from the top of the Earth, launched sideways (to the right) at speed v (m/s) from radius r0; Tmax seconds
  const flight = (v, r0, Tmax, dt = 5) => { let x = 0, y = r0, vx = v, vy = 0; const pts = [[x, y]]; let hit = false;
    for (let t = 0; t < Tmax; t += dt) { const r = Math.hypot(x, y), a = GM / (r * r * r); vx -= a * x * dt; vy -= a * y * dt; x += vx * dt; y += vy * dt;
      if (Math.hypot(x, y) < RE * 0.998) { const k = RE / Math.hypot(x, y); pts.push([x * k, y * k]); hit = true; break; } pts.push([x, y]); }
    return { pts, hit }; };
  const path = (ctx, pts, cx, cy, s, col, lw = 3, dash) => { ctx.strokeStyle = col; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.beginPath();
    pts.forEach(([x, y], i) => { const X = cx + x * s, Y = cy - y * s; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke(); ctx.setLineDash([]); };
  const clipL = (ctx, x1 = 690) => { ctx.save(); ctx.beginPath(); ctx.rect(0, 105, x1, 415); ctx.clip(); };

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: engines at the slider's thrust; flame and smoke grow with it, the rocket is still held on the pad
  const r1 = (ctx, v) => { const yg = 470, x = 250, f = Math.min(1, v / 12); smoke(ctx, x, yg, f); site(ctx, x, yg, 20, 690); rocket(ctx, x, yg - 22, 200, f); vent(ctx, x + 20, yg - 22 - 200 + 92);
    forces(ctx, 395, 340, v, null, T('thrust') + ' ' + fmt(v) + ' MN');
    data(ctx, ['ṁ = 2500 kg/s', 'vₑ = 3000 m/s'], 520, 250); };
  // R2: thrust 7.5 MN against weight 6 MN, at ignition (the moment before the clamps let go)
  const r2 = ctx => { const yg = 470, x = 230; smoke(ctx, x, yg, 0.62); site(ctx, x, yg, 20, 500); rocket(ctx, x, yg - 22, 200, 0.62);
    forces(ctx, 380, 320, 7.5, 6, T('thrust') + ' 7.5 MN', T('weight') + ' 6 MN'); txt(ctx, 'm = 600 t', 300, 500, INK, 16); };
  // R3: the rocket climbs from the pad with the slider's acceleration (3 px per metre), looping every 4 s
  const r3 = (ctx, v) => { const yg = 470, x = 230, S = 3, tt = now() % 4, t = Math.min(3, tt), h = 0.5 * Math.max(0, v) * t * t;
    smoke(ctx, x, yg, 0.62); site(ctx, x, yg, 20, 500, false);
    line(ctx, 60, yg - 22, 60, yg - 22 - 150, SOFT, 2); for (let m = 0; m <= 50; m += 10) { line(ctx, 54, yg - 22 - m * S, 66, yg - 22 - m * S, SOFT, 2); txt(ctx, m + ' m', 50, yg - 18 - m * S, SOFT, 13, 'right'); }
    ctx.save(); ctx.beginPath(); ctx.rect(0, 105, 690, 415); ctx.clip(); rocket(ctx, x, yg - 22 - h * S, 170, 0.62); ctx.restore();
    txt(ctx, 't = ' + t.toFixed(1) + ' s', 300, 140, INK, 18);
    forces(ctx, 600, 360, 7.5, 6, T('thrust') + ' 7.5 MN', T('weight') + ' 6.0 MN'); txt(ctx, 'm = 600 000 kg', 760, 365, VIO, 18); };
  // R4: a satellite skimming the Earth; its velocity arrow follows the slider, gravity points to the centre
  const r4 = (ctx, v) => { const cx = 250, cy = 320, R = 130, ro = 140, a = -now() * 0.06 * Math.max(0, v) + Math.PI / 2;
    earth(ctx, cx, cy, R); ctx.strokeStyle = SOFT; ctx.lineWidth = 1.5; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.arc(cx, cy, ro, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    const sx = cx + ro * Math.cos(a), sy = cy - ro * Math.sin(a), tx = Math.sin(a), ty = Math.cos(a);
    arrow(ctx, sx, sy, sx + tx * v * 14, sy + ty * v * 14, ORG, 4); arrow(ctx, sx, sy, sx - Math.cos(a) * 55, sy + Math.sin(a) * 55, '#1b2a66', 4);
    ctx.fillStyle = INK; ctx.fillRect(sx - 7, sy - 5, 14, 10); line(ctx, sx - 16, sy, sx + 16, sy, '#3a64c8', 3);
    txt(ctx, 'v', sx + tx * v * 14 + 8, sy + ty * v * 14 - 6, ORG, 18); txt(ctx, 'g', sx - Math.cos(a) * 62 + 10, sy + Math.sin(a) * 62 + 6, '#fff', 20);
    data(ctx, ['g = 10 N/kg', 'R_E = 6.4 × 10⁶ m'], 520, 250); };
  // R5: launched sideways from the surface (no air) at the slider's speed, drawn for the first 60 minutes;
  // the dashed circle is the skimming orbit of round 4
  const r5 = (ctx, v) => { const cx = 200, cy = 280, R = 58, s = R / RE; clipL(ctx);
    earth(ctx, cx, cy, R); ctx.strokeStyle = SOFT; ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.arc(cx, cy, R + 4, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    const fl = flight(Math.max(0, v) * 1000, RE * 1.0005, 3600, 10); path(ctx, fl.pts, cx, cy, s, ORG, 3);
    const n = fl.pts.length, i = Math.floor((now() * 0.25 % 1) * (n - 1)), p = fl.pts[i]; dot(ctx, cx + p[0] * s, cy - p[1] * s, INK, 6);
    if (fl.hit) { const q = fl.pts[n - 1]; txt(ctx, '✕', cx + q[0] * s, cy - q[1] * s + 6, RED, 18, 'center'); }
    ctx.restore(); arrow(ctx, cx, cy - R - 4, cx + 40, cy - R - 4, ORG, 3);
    txt(ctx, T('orbit') + ' 8.0 km/s', cx - R - 10, cy + R + 30, SOFT, 15); txt(ctx, T('first 60 minutes'), 30, 500, SOFT, 14);
    data(ctx, ['g = 10 N/kg', 'R_E = 6.4 × 10⁶ m'], 520, 250); };
  // R6: a satellite on a circular orbit and, dashed, the path that just escapes
  const r6 = ctx => { const cx = 200, cy = 330, R = 62, ro = 125, s = ro / RE, a = -now() * 0.5 + Math.PI / 2; clipL(ctx, 500);
    earth(ctx, cx, cy, R); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(cx, cy, ro, 0, 7); ctx.stroke();
    const esc = flight(Math.SQRT2 * Math.sqrt(GM / RE), RE, 4000, 10); path(ctx, esc.pts, cx, cy, s, ORG, 2.5, [8, 6]);
    const sx = cx + ro * Math.cos(a), sy = cy - ro * Math.sin(a); arrow(ctx, sx, sy, sx + Math.sin(a) * 50, sy + Math.cos(a) * 50, ORG, 3); arrow(ctx, sx, sy, sx - Math.cos(a) * 40, sy + Math.sin(a) * 40, '#1b2a66', 3);
    ctx.fillStyle = INK; ctx.fillRect(sx - 7, sy - 5, 14, 10); line(ctx, sx - 16, sy, sx + 16, sy, '#3a64c8', 3); ctx.restore();
    txt(ctx, T('orbit'), cx + 100, cy + 110, '#7b6aa8', 16); txt(ctx, T('escape'), 360, 140, ORG, 16);
    txt(ctx, 'K = ½mv²', 30, 490, INK, 16); txt(ctx, 'U = −GMm/r', 160, 490, INK, 16); };

  /* ================= H69 · Launch Day ================= */
  G('w-space')('H69', 'hslaunch', '🚀', 'Launch Day', 'Thrust, Liftoff, Orbital & Escape Speed',
    'A rocket pushes gas out of its nozzle and the gas pushes back: the <b>thrust</b> is F = ṁ vₑ, the mass of gas thrown out per second times its exhaust speed. It lifts off only when the thrust is <b>bigger than its weight</b>, and the <b>net force</b> F − mg sets the acceleration a = (F − mg) ÷ m. To stay in orbit just above the surface, gravity must supply exactly the centripetal force, so <b>v = √(gR)</b> ≈ 8 km/s. To escape for good, its kinetic energy must pay off the whole gravitational potential energy: <b>v_esc = √(2gR) = √2 × v_orbit</b> ≈ 11.3 km/s. With U = −GMm/r, an orbiting satellite has <b>negative total energy</b>: it is bound to Earth.',
    'F = ṁ vₑ      a = (F − mg) ÷ m      v_orbit = √(gR) = √(GM ÷ R)      v_esc = √(2gR) = √2 × v_orbit      E = K + U = −GMm ÷ 2r (circular orbit)',
    'Thrust is the gas thrown out each second times its speed. Only the force left after the weight accelerates the rocket. In orbit gravity is the centripetal force; to escape, the kinetic energy must cancel the negative potential energy.',
    'Blow up a balloon, tape it to a straw threaded on a long string and let go: the air rushing backwards pushes the balloon forwards along the string, just like rocket exhaust.',
    [ pic('Engine thrust', 'At full power the engines throw out <b>2500 kg</b> of gas every second at an exhaust speed of <b>3000 m/s</b>. Set the thrust <b>F = ṁ vₑ</b>, in MN.', 7.5, [0, 12, 0.1, 'thrust (MN)'],
        'F = ṁ vₑ = 2500 kg/s × 3000 m/s = 7 500 000 N = 7.5 MN: the push back from throwing 2.5 tonnes of gas downwards every second.', r1),
      chp('Will it lift off?', 'The rocket has a mass of <b>600 tonnes</b>, so its weight is <b>6 MN</b>. The engines give <b>7.5 MN</b> of thrust. Will it lift off?', ['Yes: thrust > weight, net 1.5 MN up', 'No: thrust must be double the weight', 'No: it needs wings to rise', 'Only if it burns its fuel faster'], 1,
        'Thrust 7.5 MN is more than the weight 6 MN, so the net force is 7.5 − 6 = 1.5 MN upwards and the rocket rises. Thrust only has to beat the weight, not double it, and a rocket needs no wings.', r2),
      pic('Liftoff acceleration', 'Thrust <b>7.5 MN</b>, weight <b>6.0 MN</b>, mass <b>600 000 kg</b>. Set the acceleration at liftoff, <b>a = (F − mg) ÷ m</b>, in m/s².', 2.5, [0, 10, 0.1, 'acceleration (m/s²)'],
        'a = (7.5 − 6.0) MN ÷ 600 000 kg = 1 500 000 N ÷ 600 000 kg = 2.5 m/s². Only the net force accelerates the rocket; as fuel burns, m falls and a grows.', r3),
      pic('Orbital speed', 'Skimming just above the surface (no air), gravity <b>g = 10 N/kg</b> is the centripetal force: <b>v²/R = g</b>. With <b>R_E = 6.4 × 10⁶ m</b>, set the orbital speed in km/s.', 8, [0, 15, 0.1, 'speed (km/s)'],
        'v = √(gR) = √(10 × 6.4 × 10⁶) = √(6.4 × 10⁷) = 8000 m/s = 8.0 km/s: one lap of the Earth in about 84 minutes.', r4),
      pic('Escape speed', 'Escape needs <b>½mv² = mgR</b>, so <b>v_esc = √(2gR)</b> = √2 × v_orbit. With g = 10 N/kg and R_E = 6.4 × 10⁶ m, set the escape speed in km/s.', 11.3, [0, 20, 0.1, 'speed (km/s)'],
        'v_esc = √(2 × 10 × 6.4 × 10⁶) = √(1.28 × 10⁸) ≈ 11 314 m/s ≈ 11.3 km/s: √2 ≈ 1.41 times the 8.0 km/s orbital speed.', r5),
      chp('Bound or free?', 'In a circular orbit of radius r a satellite has <b>K = GMm ÷ 2r</b> and <b>U = −GMm ÷ r</b> (zero far away). Its total energy E = K + U is…', ['Negative: it is bound to Earth', 'Zero: it just floats there', 'Positive: it moves very fast', 'Equal to its kinetic energy'], 1,
        'E = GMm ÷ 2r − GMm ÷ r = −GMm ÷ 2r: negative. A negative total means the satellite is bound; it needs GMm ÷ 2r more energy to reach E = 0 and escape. E = −K, not +K.', r6) ]);
})();
