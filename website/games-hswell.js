/* ================= HIGH SCHOOL · Real world · Gravity Well (syllabus topic H84) =================
   The rubber-sheet model of curved space-time: a stretched grid sheet seen at a slant, dented by a heavy ball (the
   dent's depth set by the ball's given mass), with a marble circling in the dip and the grid lines gently rippling.
   The analogy has limits, stated in the notes: the sheet only works because Earth's gravity pulls its balls down,
   and real space-time curvature is four-dimensional.
   Eight rounds: orbital speed round the Moon v = √(GM/r), a Mars orbit period T = 2πr ÷ v, Kepler's third law
   ratio, a heavier "sun" (choice), escape speed from the Moon = √2 × skimming orbital speed, why the marble spirals
   in (choice), starlight bending at the 1919 eclipse (choice), and weight against mass on the Moon.
   Placed in Real World → Space. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Space · Gravity Well';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => (typeof ANIM_NOW === 'function' ? ANIM_NOW() : 0);   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2;
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(13, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const data = (ctx, list, x = 530, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 18));

  /* ---- the dark space panel on the left (x 20…510, y 112…508) with fixed, slowly twinkling stars ---- */
  const PX0 = 20, PY0 = 112, PW = 490, PH = 396;
  const STARS = []; for (let k = 0; k < 46; k++) { const s = Math.sin(k * 12.9898) * 43758.5453, u = s - Math.floor(s), s2 = Math.sin(k * 78.233) * 12345.678, w = s2 - Math.floor(s2);
    STARS.push([PX0 + 10 + u * (PW - 20), PY0 + 10 + w * (PH - 20), k * 1.7, 0.8 + (k % 3) * 0.5]); }
  const panel = (ctx, stars = true) => { const t = now(); ctx.fillStyle = '#151a33'; U.rr(ctx, PX0, PY0, PW, PH, 18); ctx.fill();
    if (stars) STARS.forEach(([x, y, ph, r]) => { ctx.globalAlpha = 0.45 + 0.35 * Math.sin(t * 0.9 + ph); dot(ctx, x, y, '#dfe6ff', r); }); ctx.globalAlpha = 1; };

  /* ---- the rubber sheet ----
     Sheet coordinates (X, Y) in [−W, W]; the dent depth z(r) (pixels, downwards on screen) comes from the ball's mass.
     Screen: x = cx + X, y = cy + TILT·Y + z. A small radial ripple travels outward across the sheet. */
  const TILT = 0.55;
  const mkWell = (D, a, W) => { const g = x => 1 / Math.sqrt(1 + (x / a) * (x / a)), g0 = g(0), gc = g(W * 1.42);
    return r => D * Math.max(0, (g(r) - gc) / (g0 - gc)); };
  const sheet = (ctx, o) => { const t = now(), cx = o.cx, cy = o.cy, W = o.W, n = o.n || 15, well = mkWell(o.D, o.a || 58, W);
    const z = (X, Y) => { const r = Math.hypot(X, Y); return well(r) + 1.8 * Math.sin(r * 0.055 - t * 1.6) * Math.min(1, r / 70); };
    const P = (X, Y) => [cx + X, cy + TILT * Y + z(X, Y)];
    ctx.lineWidth = 1.3; ctx.strokeStyle = 'rgba(132,164,255,0.62)'; ctx.beginPath();
    for (let i = 0; i < n; i++) { const c = -W + 2 * W * i / (n - 1);
      for (let j = 0; j <= 36; j++) { const d = -W + 2 * W * j / 36, p = P(c, d); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
      for (let j = 0; j <= 36; j++) { const d = -W + 2 * W * j / 36, q = P(d, c); j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } }
    ctx.stroke();
    // the frame the sheet is stretched on
    ctx.strokeStyle = '#8aa0e6'; ctx.lineWidth = 2.5; ctx.beginPath(); [[-W, -W], [W, -W], [W, W], [-W, W], [-W, -W]].forEach(([X, Y], i) => { const p = P(X, Y); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
    return { P, z, well }; };
  // the heavy central ball sitting in its dent
  const ball = (ctx, S, rb, col, glow) => { const [x, y0] = S.P(0, 0), y = y0 - rb * 0.75, t = now();
    if (glow) { const g = ctx.createRadialGradient(x, y, rb * 0.6, x, y, rb * 2.4); g.addColorStop(0, 'rgba(255,200,80,' + (0.45 + 0.08 * Math.sin(t * 1.2)).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,200,80,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rb * 2.4, 0, TAU); ctx.fill(); }
    const g = ctx.createRadialGradient(x - rb * 0.35, y - rb * 0.4, rb * 0.15, x, y, rb); g.addColorStop(0, '#ffffff'); g.addColorStop(0.25, col); g.addColorStop(1, shade(col));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rb, 0, TAU); ctx.fill(); return [x, y]; };
  const shade = c => { const n = parseInt(c.slice(1), 16), f = v => Math.round(v * 0.45); return 'rgb(' + f(n >> 16) + ',' + f((n >> 8) & 255) + ',' + f(n & 255) + ')'; };
  // a marble on the sheet at radius R, angle th (sheet coordinates)
  const marblePos = (S, R, th) => { const p = S.P(R * Math.cos(th), R * Math.sin(th)); return [p[0], p[1] - 7]; };
  const marble = (ctx, x, y, col = '#7fe0c0', r = 8) => { circ(ctx, x, y, r, col, '#0c1020', 1.5); dot(ctx, x - r * 0.3, y - r * 0.35, 'rgba(255,255,255,.85)', r * 0.3); };
  const orbitPath = (ctx, S, R, col = 'rgba(255,255,255,.45)') => { ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]); ctx.beginPath();
    for (let k = 0; k <= 60; k++) { const a = k / 60 * TAU, p = S.P(R * Math.cos(a), R * Math.sin(a)); k ? ctx.lineTo(p[0], p[1] - 7) : ctx.moveTo(p[0], p[1] - 7); } ctx.stroke(); ctx.setLineDash([]); };
  // the projected direction of motion (anticlockwise seen from above) at angle th, as a unit screen vector
  const tangent = th => { const dx = -Math.sin(th), dy = Math.cos(th) * TILT, L = Math.hypot(dx, dy); return [dx / L, dy / L]; };
  // a whole scene: sheet, central ball, marbles (behind the ball first, then in front); list = [[R, th, col], ...]
  const scene = (ctx, o, list) => { panel(ctx); const S = sheet(ctx, o); list.forEach(([R]) => orbitPath(ctx, S, R)); const ms = list.map(([R, th, col]) => ({ R, th, col, p:marblePos(S, R, th) }));
    ms.filter(m => Math.sin(m.th) < 0).forEach(m => marble(ctx, m.p[0], m.p[1], m.col)); const B = ball(ctx, S, o.rb, o.col, o.glow);
    ms.filter(m => Math.sin(m.th) >= 0).forEach(m => marble(ctx, m.p[0], m.p[1], m.col)); return { S, B, ms }; };
  const name = (ctx, key, col) => txt(ctx, T(key), PX0 + 18, PY0 + 30, col, 17);

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  // the well depth (px) for each ball, from its given mass: Moon 7.3 × 10²² kg, Mars 6.4 × 10²³ kg, a sun much more
  const MOON = { cx:265, cy:282, W:212, D:78, rb:18, col:'#c9ccd6' }, MARS = { cx:265, cy:282, W:212, D:104, rb:22, col:'#d0643a' },
    PLANET = { cx:265, cy:280, W:214, D:108, rb:19, col:'#4f8fdc', a:44 }, SUN = { cx:265, cy:282, W:212, D:138, rb:26, col:'#ffb52e', glow:true };

  /* ---- round pictures ---- */
  // R1: a probe circling the Moon; it moves round at a rate set by the slider speed, with its velocity arrow
  const r1 = (ctx, v) => { const R = 118, th = 0.6 + now() * 0.35 * Math.max(0, v), sc = scene(ctx, MOON, [[R, th, '#7fe0c0']]);
    const [x, y] = sc.ms[0].p, [tx, ty] = tangent(th), L = 8 + 38 * Math.max(0, v); arrow(ctx, x, y, x + tx * L, y + ty * L, ORG, 3.5);
    name(ctx, 'Moon', '#c9ccd6'); data(ctx, ['GM = 4.9 × 10¹² m³/s²', 'r = 1.96 × 10⁶ m', 'v = √(GM/r)']); };
  // R2: a probe circling Mars at its own steady pace; the clock face on the right shades the period set on the slider
  const r2 = (ctx, v) => { const R = 130, th = 1.2 + now() * 0.9, sc = scene(ctx, MARS, [[R, th, '#7fe0c0']]);
    name(ctx, 'Mars', '#f08a5d'); data(ctx, ['r = 3.6 × 10⁶ m', 'v = 3.45 km/s', 'π ≈ 3.14']);
    const x = 815, y = 385, Rd = 78, a0 = -Math.PI / 2, a1 = a0 + Math.max(0, Math.min(240, v)) / 240 * TAU; circ(ctx, x, y, Rd, '#fff', '#5d6475', 3);
    ctx.fillStyle = 'rgba(123,92,255,.22)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, Rd - 4, a0, a1); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 240; k += 20) { const a = a0 + k / 240 * TAU, d = k % 60 ? 8 : 14; line(ctx, x + (Rd - d) * Math.cos(a), y + (Rd - d) * Math.sin(a), x + Rd * Math.cos(a), y + Rd * Math.sin(a), '#5d6475', 2); }
    [0, 60, 120, 180].forEach(k => { const a = a0 + k / 240 * TAU; txt(ctx, String(k), x + (Rd - 28) * Math.cos(a), y + (Rd - 28) * Math.sin(a) + 6, SOFT, 14, 'center'); });
    line(ctx, x, y, x + (Rd - 18) * Math.cos(a1), y + (Rd - 18) * Math.sin(a1), VIO, 4); dot(ctx, x, y, VIO, 5); txt(ctx, 'min', x, y + Rd + 22, SOFT, 15, 'center'); };
  // R3: two marbles round one planet, the outer 4 times as far out; the inner laps every 2.5 s, the outer takes
  // (slider) times as long
  const r3 = (ctx, v) => { const t = now(), r1 = 48, r2 = 192, k = Math.max(1, v), th1 = 0.3 + t * TAU / 2.5, th2 = 2.2 + t * TAU / (2.5 * k);
    scene(ctx, PLANET, [[r1, th1, '#7fe0c0'], [r2, th2, '#ffd36e']]);
    name(ctx, 'planet', '#8fb8f0'); data(ctx, ['r₂ = 4 × r₁', 'T² ∝ r³']); };
  // R4: a marble circling a heavy "sun" (choice round: the picture shows only the present sun)
  const r4 = ctx => { const R = 150, th = 0.4 + now() * 0.8, sc = scene(ctx, SUN, [[R, th, '#7fe0c0']]);
    name(ctx, 'Sun', '#ffc95a'); };
  // R5: a marble skimming the Moon's surface at its own steady pace; its launch arrow follows the slider speed
  const r5 = (ctx, v) => { const R = 58, th = 0.9 + now() * 0.9, sc = scene(ctx, MOON, [[R, th, '#ffd36e']]);
    const [x, y] = sc.ms[0].p, [tx, ty] = tangent(th), L = 6 + 30 * Math.max(0, v); arrow(ctx, x, y, x + tx * L, y + ty * L, ORG, 3.5);
    name(ctx, 'Moon', '#c9ccd6'); data(ctx, ['GM = 4.9 × 10¹² m³/s²', 'R = 1.74 × 10⁶ m', '√2 ≈ 1.41']); };
  // R6: a marble on a real sheet spiralling slowly into the dip (the premise of the question), with its whole path faint
  const SPI = (() => { const pts = []; let r = 196, th = 0; for (let k = 0; k <= 260; k++) { pts.push([r, th]); const w = 0.05 * Math.pow(196 / r, 0.9); th += w; r -= 0.0065 * (r - 18) + 0.12; if (r < 30) r = 30; } return pts; })();
  const r6 = ctx => { const t = now(), o = Object.assign({}, MARS, { col:'#a8b0c6', D:110 }); panel(ctx); const S = sheet(ctx, o);
    ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 1.5; ctx.beginPath(); SPI.forEach(([r, th], i) => { const p = S.P(r * Math.cos(th), r * Math.sin(th)); i ? ctx.lineTo(p[0], p[1] - 7) : ctx.moveTo(p[0], p[1] - 7); }); ctx.stroke();
    const per = 9, p = (t % per) / per, i = Math.min(SPI.length - 1, Math.floor(p * 1.12 * (SPI.length - 1))), [r, th] = SPI[i];
    ctx.strokeStyle = 'rgba(127,224,192,.7)'; ctx.lineWidth = 2.5; ctx.beginPath(); for (let j = Math.max(0, i - 40); j <= i; j++) { const [rr, tt] = SPI[j], q = S.P(rr * Math.cos(tt), rr * Math.sin(tt)); j > Math.max(0, i - 40) ? ctx.lineTo(q[0], q[1] - 7) : ctx.moveTo(q[0], q[1] - 7); } ctx.stroke();
    const front = Math.sin(th) >= 0, mp = marblePos(S, r, th); if (!front) marble(ctx, mp[0], mp[1]); ball(ctx, S, o.rb, o.col); if (front) marble(ctx, mp[0], mp[1]); };
  // R7: the 1919 eclipse: the Moon covers the Sun, starlight passing close by bends on its way to Earth, and the
  // star is seen along the final direction of the light (dashed), a little farther from the Sun than it really is
  const SUNP = [290, 300], EARTH = [64, 300], STAR = [440, 246], CTRL = [290, 250];
  const bez = (p, a, c, b) => [(1 - p) * (1 - p) * a[0] + 2 * p * (1 - p) * c[0] + p * p * b[0], (1 - p) * (1 - p) * a[1] + 2 * p * (1 - p) * c[1] + p * p * b[1]];
  const GHOST = [STAR[0], EARTH[1] + (CTRL[1] - EARTH[1]) * (STAR[0] - EARTH[0]) / (CTRL[0] - EARTH[0])];
  const r7 = ctx => { const t = now(); panel(ctx); const [sx, sy] = SUNP;
    const g = ctx.createRadialGradient(sx, sy, 26, sx, sy, 74); g.addColorStop(0, 'rgba(255,240,200,' + (0.75 + 0.1 * Math.sin(t * 1.1)).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,240,200,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, 74, 0, TAU); ctx.fill(); circ(ctx, sx, sy, 29, '#0b0e1c', '#ffe9b0', 1.5);
    // the light's real path, from the star to Earth, with light pulses travelling along it
    ctx.strokeStyle = '#ffe58a'; ctx.lineWidth = 2.5; ctx.beginPath(); for (let k = 0; k <= 40; k++) { const q = bez(k / 40, STAR, CTRL, EARTH); k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke();
    for (let k = 0; k < 5; k++) { const q = bez((t * 0.18 + k / 5) % 1, STAR, CTRL, EARTH); dot(ctx, q[0], q[1], '#fffbe6', 3.5); }
    // the direction it is seen from (dashed back along the arriving light) and the star's apparent place
    ctx.setLineDash([6, 6]); line(ctx, EARTH[0], EARTH[1], GHOST[0], GHOST[1], 'rgba(255,255,255,.55)', 1.8); ctx.setLineDash([]);
    circ(ctx, GHOST[0], GHOST[1], 6, null, 'rgba(255,255,255,.75)', 1.8); circ(ctx, STAR[0], STAR[1], 5, '#fff7c8');
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4; line(ctx, STAR[0] - 10 * Math.cos(a), STAR[1] - 10 * Math.sin(a), STAR[0] + 10 * Math.cos(a), STAR[1] + 10 * Math.sin(a), 'rgba(255,247,200,.6)', 1.2); }
    // Earth, turning slowly
    const [ex, ey] = EARTH; circ(ctx, ex, ey, 15, '#3d7fd6'); ctx.save(); ctx.beginPath(); ctx.arc(ex, ey, 15, 0, TAU); ctx.clip(); const sh = ((t * 4) % 40) - 20;
    ctx.fillStyle = '#5fae5a'; [[-6, -4, 6, 4], [14, 3, 5, 6], [-26, 4, 6, 5]].forEach(([a, b, c, d]) => { ctx.beginPath(); ctx.ellipse(ex + a + sh, ey + b, c, d, 0.3, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(ex + a + sh + 40, ey + b, c, d, 0.3, 0, TAU); ctx.fill(); }); ctx.restore();
    txt(ctx, T('Sun') + ' + ' + T('Moon'), sx, sy + 92, '#ffe9b0', 15, 'center'); txt(ctx, T('Earth'), ex, ey + 38, '#a9c8f5', 15, 'center');
    txt(ctx, T('star'), STAR[0], STAR[1] + 30, '#fff7c8', 14, 'center'); txt(ctx, T('seen here'), GHOST[0], GHOST[1] - 16, '#ffffff', 14, 'center'); };
  // R8: an astronaut on a bathroom scale on the Moon; the needle and the weight arrow follow the slider
  const r8 = (ctx, v) => { const t = now(), w = Math.max(0, Math.min(800, v)); panel(ctx);
    // the Moon's ground with craters
    ctx.save(); ctx.beginPath(); U.rr(ctx, PX0, PY0, PW, PH, 18); ctx.clip(); ctx.fillStyle = '#8d909c'; ctx.beginPath(); ctx.moveTo(PX0, 430);
    for (let x = PX0; x <= PX0 + PW; x += 10) ctx.lineTo(x, 430 + 4 * Math.sin(x * 0.05)); ctx.lineTo(PX0 + PW, 520); ctx.lineTo(PX0, 520); ctx.closePath(); ctx.fill();
    [[70, 470, 22], [300, 490, 30], [440, 462, 16]].forEach(([x, y, r]) => { ctx.fillStyle = '#7a7d89'; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.3, 0, 0, TAU); ctx.fill(); }); ctx.restore();
    // Earth in the sky, turning slowly
    const ex = 430, ey = 175; circ(ctx, ex, ey, 26, '#3d7fd6'); ctx.save(); ctx.beginPath(); ctx.arc(ex, ey, 26, 0, TAU); ctx.clip(); const sh = ((t * 5) % 70) - 35;
    ctx.fillStyle = '#5fae5a'; [[-8, -8, 10, 7], [16, 6, 9, 10], [-30, 10, 9, 7]].forEach(([a, b, c, d]) => [0, 70].forEach(o => { ctx.beginPath(); ctx.ellipse(ex + a + sh + o, ey + b, c, d, 0.3, 0, TAU); ctx.fill(); })); ctx.restore();
    txt(ctx, T('Earth'), ex, ey + 46, '#a9c8f5', 14, 'center');
    // dust kicked up near the feet, floating up and settling slowly in the weak gravity
    for (let k = 0; k < 5; k++) { const p = (t / 3.2 + k / 5) % 1, x = 120 + k * 22 + p * 18 * (k % 2 ? 1 : -1), y = 428 - 60 * 4 * p * (1 - p); ctx.globalAlpha = 0.6 * (1 - p); dot(ctx, x, y, '#c9ccd6', 2.2); } ctx.globalAlpha = 1;
    // the scale and the astronaut standing on it
    const sx = 180, sy = 420; ctx.fillStyle = '#e6e9f1'; U.rr(ctx, sx - 48, sy - 12, 96, 14, 5); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    const body = (x, y) => { ctx.fillStyle = '#9aa1b2'; U.rr(ctx, x - 30, y - 92, 16, 52, 6); ctx.fill();                                // backpack
      ctx.fillStyle = '#f4f5f8'; ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; U.rr(ctx, x - 20, y - 98, 40, 62, 12); ctx.fill(); ctx.stroke();  // body
      U.rr(ctx, x - 18, y - 40, 15, 38, 6); ctx.fill(); ctx.stroke(); U.rr(ctx, x + 3, y - 40, 15, 38, 6); ctx.fill(); ctx.stroke();            // legs
      U.rr(ctx, x + 16, y - 92, 12, 40, 6); ctx.fill(); ctx.stroke();                                                                         // arm
      circ(ctx, x, y - 120, 24, '#f4f5f8', '#5d6475', 2); ctx.fillStyle = '#c99a2e'; U.rr(ctx, x - 14, y - 132, 30, 22, 9); ctx.fill();          // helmet, visor
      const gl = (t * 0.25) % 1; ctx.save(); ctx.beginPath(); U.rr(ctx, x - 14, y - 132, 30, 22, 9); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(x - 24 + gl * 50, y - 134, 6, 26); ctx.restore(); };
    body(sx, sy - 12);
    arrow(ctx, sx + 46, sy - 70, sx + 46, sy - 70 + 14 + w * 0.17, '#ff8f6b', 4); txt(ctx, 'W', sx + 58, sy - 50, '#ff8f6b', 18);
    // the big dial of the scale
    const x = 380, y = 330, Rd = 64, a0 = Math.PI * 0.75, span = Math.PI * 1.5, a1 = a0 + w / 800 * span; circ(ctx, x, y, Rd, '#fff', '#5d6475', 3);
    for (let k = 0; k <= 800; k += 100) { const a = a0 + k / 800 * span, d = k % 200 ? 7 : 12; line(ctx, x + (Rd - d) * Math.cos(a), y + (Rd - d) * Math.sin(a), x + Rd * Math.cos(a), y + Rd * Math.sin(a), '#5d6475', 2);
      if (k % 400 === 0) txt(ctx, String(k), x + (Rd - 24) * Math.cos(a), y + (Rd - 24) * Math.sin(a) + 5, SOFT, 13, 'center'); }
    line(ctx, x, y, x + (Rd - 12) * Math.cos(a1), y + (Rd - 12) * Math.sin(a1), RED, 3.5); dot(ctx, x, y, '#5d6475', 5); txt(ctx, 'N', x, y + 30, SOFT, 14, 'center');
    line(ctx, x - 40, y + Rd - 4, sx + 48, sy - 6, '#9aa1b2', 1.5);
    name(ctx, 'Moon', '#c9ccd6'); data(ctx, ['m = 60 kg', 'g = 1.6 N/kg', 'W = mg']); };

  /* ================= H84 · Gravity Well ================= */
  G('w-space')('H84', 'hswell', '🕳️', 'Gravity Well', 'Curved Space-time, Orbits & Escape Speed',
    'Einstein pictured gravity as <b>curved space-time</b>: a mass bends the space-time around it, and things moving freely follow the curves. The <b>rubber-sheet model</b> shows this: a heavy ball dents a stretched sheet and a marble rolled past curves round the dip. A heavier ball makes a <b>deeper well</b>. The model has limits: the sheet only works because <b>Earth\'s gravity</b> pulls its balls down, real curvature is <b>four-dimensional</b> (space and time), and a marble on a sheet spirals in because of <b>friction</b>, which space does not have. Newton\'s maths still gives the numbers: gravity supplies the centripetal force, so a circular orbit has <b>v = √(GM/r)</b>, one lap takes <b>T = 2πr ÷ v</b>, and <b>T² ∝ r³</b> (Kepler\'s third law). The <b>escape speed</b> is √2 times the speed of an orbit at the same place. <b>Mass</b> is the amount of matter and never changes; <b>weight W = mg</b> depends on the local g.',
    'v = √(GM ÷ r)      T = 2πr ÷ v      T² ∝ r³      v_esc = √(2GM ÷ R) = √2 × v_orbit      W = mg',
    'Work in metres and seconds, then change m/s into km/s and seconds into minutes. For Kepler\'s law, cube the radius ratio and take the square root. Mass stays the same everywhere; weight is mass × the local g.',
    'Stretch an old sheet or a piece of stretchy fabric tightly over a large bowl or a hoop, put a heavy ball in the middle and roll a marble round it: watch it circle and slowly spiral in. Try a heavier ball and see how much deeper the dip becomes.',
    [ pic('Round the Moon', 'A probe circles the <b>Moon</b> 220 km above its surface, at <b>r = 1.96 × 10⁶ m</b> from its centre. The Moon has <b>GM = 4.9 × 10¹² m³/s²</b>. Set the orbital speed <b>v = √(GM/r)</b> in km/s.', 1.58, [0, 3, 0.01, 'speed (km/s)'],
        'v = √(GM/r) = √(4.9 × 10¹² ÷ 1.96 × 10⁶) = √(2.5 × 10⁶) ≈ 1581 m/s ≈ 1.58 km/s. The Moon\'s well is shallow, so this is only about a fifth of the speed of a low orbit round the Earth.', r1),
      pic('A lap of Mars', 'A probe circles <b>Mars</b> at <b>r = 3.6 × 10⁶ m</b> from its centre with a speed of <b>v = 3.45 km/s</b>. One lap is the circle\'s length 2πr. Set the period <b>T = 2πr ÷ v</b> in minutes (π ≈ 3.14).', 109, [0, 240, 1, 'period (min)'],
        '2πr = 2 × 3.14 × 3.6 × 10⁶ ≈ 2.26 × 10⁷ m, so T = 2.26 × 10⁷ ÷ 3450 ≈ 6550 s, and 6550 ÷ 60 ≈ 109 minutes.', r2),
      pic('Kepler\'s third law', 'Two marbles circle the same planet. The outer one is <b>4 times</b> as far from the centre as the inner one. Kepler\'s third law says <b>T² ∝ r³</b>. How many times longer is the outer one\'s period?', 8, [1, 20, 0.5, 'period ratio (×)'],
        'T² grows like r³ = 4³ = 64, so T grows by √64 = 8. The outer marble has 4 times as far to go at half the speed (v ∝ 1/√r), so it takes 4 × 2 = 8 times as long.', r3),
      chp('A heavier sun', 'On the sheet a marble circles a heavy ball, the "sun". The sun is swapped for one of the <b>same size</b> but <b>4 times the mass</b>. What happens?', ['Deeper well; same-distance orbits faster', 'Deeper well; same-distance orbits slower', 'Same depth: only the sun\'s size matters', 'Shallower well: the marble flies away'], 1,
        'More mass dents the sheet, and space-time, more: the well is deeper and steeper. Gravity is stronger at the same distance, so a circular orbit there needs more speed: v = √(GM/r) doubles when M is 4 times bigger.', r4),
      pic('Escape from the Moon', 'The Moon has <b>GM = 4.9 × 10¹² m³/s²</b> and radius <b>R = 1.74 × 10⁶ m</b>. The escape speed from its surface is <b>√2 times</b> the speed of an orbit skimming the surface, √(GM/R). Set the escape speed in km/s, to the nearest 0.1.', 2.4, [0, 5, 0.1, 'speed (km/s)'],
        'v_orbit = √(4.9 × 10¹² ÷ 1.74 × 10⁶) = √(2.82 × 10⁶) ≈ 1680 m/s. v_esc = 1.41 × 1680 ≈ 2370 m/s ≈ 2.4 km/s, far less than Earth\'s 11.2 km/s.', r5),
      chp('The marble spirals in', 'On a real stretched sheet a marble never keeps circling: it <b>spirals into the dip</b>. The planets have circled the Sun for <b>billions of years</b>. Why the difference?', ['Gravity on the sheet is much stronger', 'Planets are too heavy to fall in', 'Friction slows the marble; space has none', 'The Sun\'s well is not deep enough'], 3,
        'The sheet rubs on the marble and the air drags on it, so it loses energy and sinks lower on every lap. Space has no friction or air, so a planet keeps its energy and stays in orbit for billions of years.', r6),
      chp('Bent starlight', 'During the total solar eclipse of <b>1919</b>, stars seen close to the Sun appeared slightly <b>shifted</b> from where they are seen at night. What did this show?', ['The Moon\'s gravity pulled the light', 'The Sun\'s mass curves the light\'s path', 'Hot gas round the Sun acts as a lens', 'The stars moved during the eclipse'], 2,
        'The Sun\'s mass curves space-time, so starlight passing near it follows a bent path: about 1.75 arcseconds at the Sun\'s edge, as Einstein predicted. The Moon only blocked the glare so that the stars could be seen.', r7),
      pic('Weight on the Moon', 'An astronaut has a mass of <b>60 kg</b>. On the Moon <b>g = 1.6 N/kg</b>. Set her weight on the Moon, in newtons.', 96, [0, 700, 2, 'weight (N)'],
        'W = mg = 60 × 1.6 = 96 N. Her mass is still 60 kg; on Earth (g = 10 N/kg) she weighs 600 N. A rubber sheet needs weight like this to work, which is one limit of the model.', r8) ]);
})();
