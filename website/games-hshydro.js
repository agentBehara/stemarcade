/* ================= HIGH SCHOOL · Real-world physics: the hydroelectric dam (syllabus topic H20) =================
   Six rounds following the energy from the reservoir to the town: water power P = ρgQh, speed at the bottom of the
   penstock, turbine and generator efficiency, the generator (emf ∝ speed), the step-up transformer and line loss I²R.
   Built on the same round builder as the high-school maths games (games-hs1.js / games-hs2.js). */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch, T } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Energy & Environment';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- the cut-away dam (canvas 960 × 520; the value badge sits at x 700–920, y 90–186) ---- */
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  // dots carried along the sagging wires drawn by wires(): off px along, spacing sp
  const wireDots = (ctx, pts, off, col, sp = 46, r = 3) => { ctx.fillStyle = col; let base = 0;
    for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1], L = Math.hypot(c - a, d - b) * 1.04, mx = (a + c) / 2, my = Math.max(b, d) + 22;
      for (let s = ((off - base) % sp + sp) % sp; s < L; s += sp) { const u = s / L, x = (1 - u) * (1 - u) * a + 2 * u * (1 - u) * mx + u * u * c, y = (1 - u) * (1 - u) * b + 2 * u * (1 - u) * my + u * u * d; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
      base += L; } };
  // dots along a straight polyline
  const lineDots = (ctx, pts, off, col, sp = 30, r = 3) => { ctx.fillStyle = col; let base = 0;
    for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1], L = Math.hypot(c - a, d - b);
      for (let s = ((off - base) % sp + sp) % sp; s < L; s += sp) { const u = s / L; ctx.beginPath(); ctx.arc(a + (c - a) * u, b + (d - b) * u, r, 0, 7); ctx.fill(); } base += L; } };
  const WATER = '#4a90d9', DEEP = '#2f6fb8', CONC = '#c9c3b6', EARTH = '#9a7a52', GRASS = '#6fae5a', STEEL = '#6b7280';
  const TY = 465, PX = 3.2;            // turbine level (px) and pixels per metre of head
  const surf = h => Math.max(130, TY - h * PX);
  const pylon = (ctx, x, base, top) => { ctx.strokeStyle = '#555c6b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 20, base); ctx.lineTo(x - 5, top); ctx.lineTo(x + 5, top); ctx.lineTo(x + 20, base); ctx.stroke();
    const n = 5; ctx.lineWidth = 1.5; ctx.beginPath(); for (let i = 0; i < n; i++) { const y0 = base - (base - top) * i / n, y1 = base - (base - top) * (i + 1) / n, w0 = 20 - 15 * i / n, w1 = 20 - 15 * (i + 1) / n; ctx.moveTo(x - w0, y0); ctx.lineTo(x + w1, y1); ctx.moveTo(x + w0, y0); ctx.lineTo(x - w1, y1); } ctx.stroke();
    ctx.lineWidth = 3; [0, 22].forEach(d => { ctx.beginPath(); ctx.moveTo(x - 30 + d / 3, top + 14 + d); ctx.lineTo(x + 30 - d / 3, top + 14 + d); ctx.stroke(); }); };
  const wires = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1]; ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c) / 2, Math.max(b, d) + 22, c, d); ctx.stroke(); } };
  // h: head in metres (sets the water level); o.glow: thickness of the power line (0–1)
  const scene = (ctx, h, o = {}) => {
    const sy = surf(h), wet = sy < 430;
    for (let k = 0; k < 2; k++) { const cx = 430 + ((now() * 8 + k * 130) % 260), cy = 214 + k * 22; ctx.fillStyle = 'rgba(255,255,255,.9)'; [[0, 0, 16], [16, -6, 14], [30, 0, 12], [14, 5, 13]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(cx + dx, cy + dy, r, 0, 7); ctx.fill(); }); }
    // ground: reservoir bed on the left, valley floor on the right
    ctx.fillStyle = EARTH; ctx.beginPath(); ctx.moveTo(0, 430); ctx.lineTo(250, 430); ctx.lineTo(300, 490); ctx.lineTo(960, 490); ctx.lineTo(960, 520); ctx.lineTo(0, 520); ctx.closePath(); ctx.fill();
    ctx.fillStyle = GRASS; ctx.fillRect(330, 488, 630, 5);
    // reservoir water
    if (wet) { const g = ctx.createLinearGradient(0, sy, 0, 430); g.addColorStop(0, WATER); g.addColorStop(1, DEEP); ctx.fillStyle = g; ctx.fillRect(0, sy, 250, 430 - sy);
      ctx.strokeStyle = '#d6ebff'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = 6; x < 240; x += 28) { ctx.moveTo(x, sy + 6); ctx.quadraticCurveTo(x + 7, sy + 2, x + 14, sy + 6); } ctx.stroke(); }
    // left hillside
    ctx.fillStyle = '#7d6443'; ctx.beginPath(); ctx.moveTo(0, 120); ctx.lineTo(22, 120); ctx.lineTo(48, 430); ctx.lineTo(0, 430); ctx.closePath(); ctx.fill(); ctx.fillStyle = GRASS; ctx.fillRect(0, 116, 24, 6);
    // dam wall (cut-away)
    ctx.fillStyle = CONC; ctx.beginPath(); ctx.moveTo(250, 115); ctx.lineTo(282, 115); ctx.lineTo(345, 490); ctx.lineTo(250, 490); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#8f897c'; ctx.lineWidth = 2; ctx.stroke();
    // penstock pipe through the dam down to the turbine
    const pen = [[232, 398], [300, 398], [398, 462]];
    [[STEEL, 16], [wet ? WATER : '#d9dde3', 9]].forEach(([c, w]) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.beginPath(); pen.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); });
    // powerhouse with turbine and generator
    ctx.fillStyle = '#e4ddcd'; ctx.fillRect(380, 398, 104, 92); ctx.strokeStyle = '#8f897c'; ctx.lineWidth = 2; ctx.strokeRect(380, 398, 104, 92);
    ctx.fillStyle = '#a8432f'; ctx.beginPath(); ctx.moveTo(372, 400); ctx.lineTo(432, 376); ctx.lineTo(492, 400); ctx.closePath(); ctx.fill();
    line(ctx, 412, 446, 412, 432, INK, 4);
    ctx.fillStyle = '#ffe8a3'; U.rr(ctx, 394, 406, 46, 28, 6); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, 'G', 417, 427, { align:'center', size:17, color:INK });
    const a0 = wet ? (now() / 0.26) % 6.283 : 0; ctx.fillStyle = '#cfd6e2'; ctx.beginPath(); ctx.arc(412, TY, 18, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    for (let i = 0; i < 6; i++) { const a = a0 + i * Math.PI / 3; line(ctx, 412, TY, 412 + 16 * Math.cos(a), TY + 16 * Math.sin(a), BLU, 3); }
    if (wet) lineDots(ctx, pen, now() * 6 * Math.sqrt(h), 'rgba(255,255,255,.85)', 28, 2.5);
    // tailrace back to the river
    if (wet) { ctx.fillStyle = WATER; ctx.fillRect(430, 481, 210, 8); lineDots(ctx, [[432, 485], [638, 485]], now() * 25, 'rgba(255,255,255,.8)', 34, 2); }
    // transformer and line to the pylons
    ctx.fillStyle = '#9aa3b2'; ctx.fillRect(520, 430, 52, 58); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(520, 430, 52, 58);
    ctx.strokeStyle = ORG; ctx.beginPath(); ctx.arc(538, 459, 9, 0, 7); ctx.stroke(); ctx.strokeStyle = BLU; ctx.beginPath(); ctx.arc(554, 459, 9, 0, 7); ctx.stroke();
    line(ctx, 440, 420, 520, 446, ORG, 3);
    pylon(ctx, 650, 490, 250); pylon(ctx, 810, 490, 250); pylon(ctx, 950, 490, 250);
    const gl = o.glow == null ? (wet ? 0.5 : 0) : o.glow;
    wires(ctx, [[572, 436], [622, 264], [782, 264], [922, 264]], gl > 0 ? '#f2b705' : '#555c6b', 2 + 5 * gl);
    if (gl > 0) wireDots(ctx, [[572, 436], [622, 264], [782, 264], [922, 264]], now() * 40, 'rgba(255,255,255,.9)', 46, 1.5 + 1.5 * gl);
    // head arrow from the water surface down to the turbine
    if (wet && !o.noHead) { ctx.setLineDash([6, 5]); line(ctx, 250, sy, 372, sy, DEEP, 2); line(ctx, 345, TY, 395, TY, DEEP, 2); ctx.setLineDash([]);
      U.arrow(ctx, 362, sy + 2, 362, TY - 2, DEEP, 3); U.arrow(ctx, 362, TY - 2, 362, sy + 2, DEEP, 3);
      U.text(ctx, 'h = ' + fmt(h) + ' m', 370, Math.min(sy + 30, 360), { size:18, color:DEEP, bg:'rgba(255,255,255,.85)' }); }
  };
  const info = (ctx, lines) => lines.forEach(([s, c], i) => U.text(ctx, s, 380, 112 + i * 30, { size:18, color:c || INK }));

  // generator close-up: magnet turning inside a coil
  const generator = ctx => { const cx = 230, cy = 285;
    ctx.fillStyle = '#d5d9e0'; ctx.beginPath(); ctx.arc(cx, cy, 150, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, 110, 0, 7); ctx.fill(); ctx.strokeStyle = STEEL; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, 150, 0, 7); ctx.stroke();
    [-1, 1].forEach(s => { ctx.fillStyle = '#c77d3a'; ctx.fillRect(cx + s * 128 - 14, cy - 50, 28, 100); ctx.strokeStyle = '#7a4718'; ctx.lineWidth = 2; for (let y = cy - 46; y <= cy + 46; y += 9) { ctx.beginPath(); ctx.moveTo(cx + s * 128 - 14, y); ctx.lineTo(cx + s * 128 + 14, y); ctx.stroke(); } });
    const a = (now() / 0.6) % 6.283; ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.fillStyle = RED; ctx.fillRect(0, -18, 84, 36); ctx.fillStyle = BLU; ctx.fillRect(-84, -18, 84, 36);
    U.text(ctx, 'N', 62, 8, { align:'center', size:20, color:'#fff' }); U.text(ctx, 'S', -62, 8, { align:'center', size:20, color:'#fff' }); ctx.restore(); dot(ctx, cx, cy, INK, 6);
    ctx.strokeStyle = GRN; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, 170, -1.2, -0.3); ctx.stroke(); U.arrow(ctx, cx + 170 * Math.cos(-0.4), cy + 170 * Math.sin(-0.4), cx + 170 * Math.cos(-0.25), cy + 170 * Math.sin(-0.25), GRN, 3);
    U.text(ctx, '300 rpm → 6 kV', cx, 470, { align:'center', size:20, color:INK }); U.text(ctx, '600 rpm → ?', cx, 500, { align:'center', size:20, color:ORG }); };
  // the same power sent at two voltages
  const twoLines = ctx => [[11, 1000, '2 MW', RED, 150], [220, 50, '?', BLU, 340]].forEach(([kv, I, loss, c, y]) => {
    U.text(ctx, '🏭', 40, y + 14, { size:34 }); U.text(ctx, '🏘️', 392, y + 14, { size:34 });
    pylon(ctx, 170, y + 60, y - 40); pylon(ctx, 300, y + 60, y - 40); wires(ctx, [[84, y], [140, y - 26], [270, y - 26], [388, y]], c, kv === 11 ? 7 : 3);
    wireDots(ctx, [[84, y], [140, y - 26], [270, y - 26], [388, y]], now() * I * 0.04, 'rgba(255,255,255,.9)', 40, kv === 11 ? 2.5 : 1.5);
    if (kv === 11) { const r = (now() * 8) % 20; ctx.strokeStyle = 'rgba(227,119,44,.7)'; ctx.lineWidth = 2; [200, 235, 340].forEach(x => { const yy = y - r; ctx.beginPath(); ctx.moveTo(x, yy - 30); ctx.quadraticCurveTo(x - 6, yy - 42, x, yy - 52); ctx.quadraticCurveTo(x + 6, yy - 62, x, yy - 72); ctx.stroke(); }); }
    U.text(ctx, kv + ' kV   I = ' + fmt(I) + ' A', 40, y - 56, { size:18, color:c }); U.text(ctx, 'I²R = ' + loss, 230, y + 88, { align:'center', size:18, color:c }); });
  // step-up transformer close-up: secondary turns from the slider
  const transformer = (ctx, v) => { const L = 170, R = 430, Tp = 140, B = 440;
    ctx.strokeStyle = '#7d8597'; ctx.lineWidth = 26; ctx.strokeRect(L, Tp, R - L, B - Tp);
    const coil = (x, n, y0, y1, c) => { ctx.strokeStyle = c; ctx.lineWidth = 3; for (let i = 0; i < n; i++) { const y = n > 1 ? y0 + (y1 - y0) * i / (n - 1) : (y0 + y1) / 2; ctx.beginPath(); ctx.ellipse(x, y, 26, 6, 0, 0, 7); ctx.stroke(); } };
    coil(L, 5, 230, 350, ORG); const n = Math.round(v / 1000); coil(R, n, 165, 415, BLU);
    U.text(ctx, '11 kV', 70, 280, { align:'center', size:22, color:ORG }); U.text(ctx, 'Np = 500', 70, 310, { align:'center', size:18, color:ORG });
    const vs = 11 * v / 500, ok = Math.abs(vs - 220) < 1e-6;
    U.text(ctx, 'Ns = ' + fmt(v), 480, 250, { size:20, color:BLU }); U.text(ctx, 'Vs = 11 × Ns ÷ 500', 480, 285, { size:18, color:SOFT }); U.text(ctx, '= ' + fmt(vs) + ' kV ' + '', 480, 318, { size:22, color:BLU });
    U.text(ctx, '🎯 220 kV', 480, 360, { size:16, color:SOFT });
    { const sw = 26 * Math.sin(now() * Math.PI); lineDots(ctx, [[L, Tp], [R, Tp], [R, B], [L, B], [L, Tp]], 2 * sw + 1000, 'rgba(255,255,255,.85)', 52, 3.5); }
    pylon(ctx, 670, 490, 214); wires(ctx, [[R + 14, 152], [640, 228]], vs > 0 ? '#f2b705' : '#555c6b', 3);
    if (vs > 0) wireDots(ctx, [[R + 14, 152], [640, 228]], now() * 30, 'rgba(255,255,255,.9)', 40, 1.8); };
  // a four-way choice with a picture on the left and the options on the right
  const pchoices = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 110 + i * 84; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 490, y, 430, 66, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 514, y + 42, { size: s.length > 30 ? 16 : 22, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx); pchoices(ctx, opts, p.o); } });

  /* ================= H20 · The hydroelectric dam ================= */
  G('w-energy')('H20', 'hshydro', '🌊', 'Hydro Dam', 'How a Hydroelectric Dam Makes Electricity',
    'Water held high behind a dam stores <b>gravitational potential energy</b>. Each second a flow Q (m³/s) of water falls through a height h (the <b>head</b>), so the water delivers power <b>P = ρgQh</b>. In the penstock that energy becomes speed, v = √(2gh). The water spins a <b>turbine</b>, which turns a <b>generator</b>: a magnet rotating inside coils induces an emf that rises with the speed and the number of turns. Each machine wastes a little, so P_out = η_turbine × η_generator × P. A <b>step-up transformer</b> (Vs/Vp = Ns/Np) raises the voltage, so the same power travels with a small current and the line loses far less as heat, because loss = I²R.',
    'P = ρgQh      v = √(2gh)      P_out = η_t × η_g × P      Vs ÷ Vp = Ns ÷ Np      I = P ÷ V      loss = I²R',
    'Follow the energy: falling water → turbine → generator → transformer → line. Use ρ = 1000 kg/m³ and g = 10 m/s². Raising the voltage n times cuts the current n times and the line loss n² times.',
    'Pour water from a jug onto a toy water wheel from a low and then a high height. Which turns faster?',
    [ pic('Water power', 'Water flows through the turbines at <b>20 m³/s</b>. Raise the water level to set the head h so that the falling water delivers <b>12 MW</b>. (P = ρgQh with ρ = 1000 kg/m³ and g = 10 m/s²)', 60, [0, 100, 5, 'head h (m)'],
        'h = P ÷ (ρgQ) = 12,000,000 ÷ (1000 × 10 × 20) = 60 m.',
        (ctx, v) => { scene(ctx, v); info(ctx, [['Q = 20 m³/s', DEEP], ['P = ρgQh = ' + fmt(0.2 * v) + ' MW', VIO], ['🎯 12 MW', SOFT]]); }),
      pic('Down the penstock', 'The water surface is <b>45 m</b> above the turbine. Ignoring friction, how fast is the water moving when it reaches the bottom of the penstock?', 30, [0, 50, 1, 'speed (m/s)'],
        'mgh = ½mv², so v = √(2gh) = √(2 × 10 × 45) = √900 = 30 m/s.',
        (ctx, v) => { scene(ctx, 45); info(ctx, [['v = √(2gh)', DEEP]]); const x0 = 380, y = 170; U.arrow(ctx, x0, y, x0 + Math.max(4, v * 6), y, ORG, 6);
          for (let s = 0; s <= 50; s += 10) { line(ctx, x0 + s * 6, y + 14, x0 + s * 6, y + 22, SOFT, 2); U.text(ctx, String(s), x0 + s * 6, y + 40, { align:'center', size:13, color:SOFT }); } }),
      pic('Turbine and generator', 'The falling water delivers <b>20 MW</b>. The turbine is <b>90%</b> efficient and the generator is <b>95%</b> efficient. How much electrical power leaves the generator?', 17.1, [0, 25, 0.1, 'output (MW)'],
        'P_out = 0.90 × 0.95 × 20 = 17.1 MW. The other 2.9 MW is lost as heat and sound in the machines.',
        (ctx, v) => { scene(ctx, 50, { glow:Math.min(1, v / 20) }); const x0 = 380; ctx.fillStyle = WATER; ctx.fillRect(x0, 104, 20 * 13, 20); ctx.fillStyle = '#f2b705'; ctx.fillRect(x0, 150, Math.min(25, v) * 13, 20);
          U.text(ctx, '20 MW', x0 + 266, 120, { size:16, color:DEEP }); U.text(ctx, 'P_out', x0 + 266, 166, { size:16, color:'#b08400' }); U.text(ctx, 'η_t = 90%   η_g = 95%', x0, 205, { size:17, color:SOFT }); }),
      chp('The generator', 'The generator gives <b>6 kV</b> when the turbine turns at <b>300 rpm</b>. In a test, the same generator is spun at <b>600 rpm</b>. What emf does it give now?', ['24 kV', '12 kV', '6 kV', '3 kV'], 2,
        'The emf is proportional to how fast the magnet turns (Faraday\'s law). Double the speed, double the emf: 2 × 6 = 12 kV. More turns on the coil would raise it in the same way.', generator),
      pic('Step-up transformer', 'The generator gives <b>11 kV</b>. The primary coil of the step-up transformer has <b>500 turns</b>. How many turns must the secondary coil have to give <b>220 kV</b> for the power line?', 10000, [0, 20000, 500, 'secondary turns'],
        'Ns ÷ Np = Vs ÷ Vp, so Ns = 500 × 220 ÷ 11 = 10,000 turns, a ratio of 20.', transformer),
      chp('High-voltage lines', 'A town takes <b>11 MW</b> through a line of resistance <b>2 Ω</b>. At <b>11 kV</b> the current is 1000 A and the line wastes I²R = <b>2 MW</b>. How much does it waste if the same power is sent at <b>220 kV</b>?', ['40 MW', '2 MW', '100 kW', '5 kW'], 4,
        'I = P ÷ V = 11,000,000 ÷ 220,000 = 50 A, so the loss is 50² × 2 = 5000 W = 5 kW. The voltage is 20 times higher, so the current is 20 times smaller and the loss is 20² = 400 times smaller.', twoLines) ]);
})();
