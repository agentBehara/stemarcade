/* ================= HIGH SCHOOL · Chemistry: general principles of metallurgy (syllabus topic H51) =================
   Ore to Metal: six rounds following an ore from the mine to pure metal: naming ores, concentrating a sulphide ore
   by froth flotation, roasting versus calcination, reading an Ellingham diagram (ΔG° of a coupled reaction),
   Faraday's law in a Hall–Héroult cell, and choosing a refining method.
   Drawn with a mine cart, a flotation cell, two heating dishes, an Ellingham plot, an electrolytic cell and four refinery set-ups.
   Built on the same round builder as the high-school maths games (games-hs1.js / games-hs2.js). */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch, T } = K2, { pic, dot, line } = H;
  const CH = 'High School Chemistry · Metallurgy';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawing helpers (canvas 960 × 520; the value badge sits at x 700–920, y 90–186; pictures for choice rounds stay left of x 470) ---- */
  const now = () => (typeof ANIM_NOW === 'function' ? ANIM_NOW() : 0), MS = () => now() * 1000;
  const FONT = z => '800 ' + z + 'px "Nunito", Nunito, "Noto Sans", sans-serif';
  const width = (ctx, s, z) => { ctx.save(); ctx.font = FONT(z); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const fit = (ctx, s, x, y, w, z, o = {}) => { while (z > 10 && width(ctx, s, z) > w) z--; U.text(ctx, s, x, y, Object.assign({ size:z }, o)); };
  const panel = (ctx, x, y, w, h) => { ctx.fillStyle = 'rgba(255,255,255,.72)'; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = '#c9c2e6'; ctx.lineWidth = 2; ctx.stroke(); };
  const num = (ctx, x, y, s) => { ctx.fillStyle = VIO; ctx.beginPath(); ctx.arc(x, y, 14, 0, 7); ctx.fill(); U.text(ctx, s, x, y + 6, { align:'center', size:16, color:'#fff' }); };
  const flame = (ctx, x, y, s) => { const t = MS() / 160; [[ORG, 1], ['#f5c542', 0.55]].forEach(([c, k]) => { const h = s * k * (1 + 0.08 * Math.sin(t + x)), w = s * k * 0.45;
    ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x - w, y - h * 0.5, x, y - h); ctx.quadraticCurveTo(x + w, y - h * 0.5, x + w, y); ctx.closePath(); ctx.fill(); }); };
  const bubbles = (ctx, x, y0, y1, n = 4, col = 'rgba(70,90,130,.7)') => { const t = MS() / 1400; for (let k = 0; k < n; k++) { const f = (t + k / n) % 1;
    ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x + 5 * Math.sin(7 * f + k), y0 - (y0 - y1) * f, 2.5 + 2 * f, 0, 7); ctx.stroke(); } };
  // wrap s into at most two lines that fit in w pixels; returns [lines, size]
  const wrap2 = (ctx, s, w, z) => { for (; z >= 11; z--) { if (width(ctx, s, z) <= w) return [[s], z]; const ws = s.split(' ');
      for (let i = Math.ceil(ws.length / 2), d = 0; d < ws.length; d++) { for (const j of [i + d, i - d]) { if (j < 1 || j >= ws.length) continue; const a = ws.slice(0, j).join(' '), b = ws.slice(j).join(' ');
        if (width(ctx, a, z) <= w && width(ctx, b, z) <= w) return [[a, b], z]; } } } return [[s], 11]; };
  // four options to the right of a picture; long text wraps onto two lines
  const pchoices = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 110 + i * 84; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 490, y, 430, 70, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    U.text(ctx, 'ABCD'[i], 512, y + 43, { size:20, color:on ? '#fff' : VIO }); const [ls, z] = wrap2(ctx, T(o), 362, 18);
    ls.forEach((s, k) => U.text(ctx, s, 542, y + (ls.length === 1 ? 42 : 30 + k * (z + 5)), { size:z, color:on ? '#fff' : INK })); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx); pchoices(ctx, opts, p.o); } });

  /* ---- round pictures ---- */
  // 1: a mine cart on rails at the tunnel mouth, four tagged ore samples in it
  const cart = ctx => { ctx.fillStyle = '#3d3346'; ctx.beginPath(); ctx.moveTo(40, 470); ctx.lineTo(40, 150); ctx.quadraticCurveTo(245, 40, 450, 150); ctx.lineTo(450, 470); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#8f6640'; ctx.fillRect(40, 140, 22, 330); ctx.fillRect(428, 140, 22, 330); ctx.fillRect(30, 128, 430, 22);
    ctx.fillStyle = '#6b5a4a'; ctx.fillRect(40, 452, 410, 18); [0, 1, 2, 3, 4, 5, 6].forEach(i => { ctx.fillStyle = '#8f6640'; ctx.fillRect(56 + i * 56, 448, 30, 8); });
    line(ctx, 40, 446, 450, 446, '#9aa3b2', 4);
    const roll = 10 * Math.sin(now() * 1.3); ctx.save(); ctx.translate(roll, 0);
    const ores = [['haematite', '#9b3b2f', 120], ['cinnabar', '#c8322a', 200], ['copper pyrites', '#c9a43a', 290], ['zinc blende', '#4a3b2c', 370]];
    ores.forEach(([n, c, x], i) => { [[-22, 0, 20], [8, -6, 22], [-6, -24, 18], [20, -26, 14]].forEach(([dx, dy, r]) => { ctx.fillStyle = c; ctx.beginPath();
        for (let a = 0; a < 7; a++) { const ang = a / 7 * 6.283, rr = r * (0.8 + 0.25 * Math.sin(a * 3 + i)); a ? ctx.lineTo(x + dx + rr * Math.cos(ang), 316 + dy + rr * Math.sin(ang)) : ctx.moveTo(x + dx + rr, 316 + dy); }
        ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 1.5; ctx.stroke(); }); });
    ctx.fillStyle = '#7a8296'; ctx.beginPath(); ctx.moveTo(80, 312); ctx.lineTo(410, 312); ctx.lineTo(390, 420); ctx.lineTo(100, 420); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#4a4f5c'; ctx.lineWidth = 3; ctx.stroke();
    [150, 245, 340].forEach(x => line(ctx, x, 316, x, 416, '#5b6378', 2));
    [140, 350].forEach(x => { ctx.fillStyle = '#3b3f4c'; ctx.beginPath(); ctx.arc(x, 432, 17, 0, 7); ctx.fill(); [0, 1, 2].forEach(k => { const a = roll / 17 + k * Math.PI / 3; line(ctx, x - 14 * Math.cos(a), 432 - 14 * Math.sin(a), x + 14 * Math.cos(a), 432 + 14 * Math.sin(a), '#6b7080', 2); }); ctx.fillStyle = '#9aa3b2'; ctx.beginPath(); ctx.arc(x, 432, 6, 0, 7); ctx.fill(); });
    ores.forEach(([n, c, x], i) => { const ty = i % 2 ? 222 : 182; line(ctx, x, 296, x, ty + 14, '#c9c2e6', 2); ctx.fillStyle = '#fff'; U.rr(ctx, x - 50, ty - 16, 100, 30, 8); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 2.5; ctx.stroke();
      fit(ctx, T(n), x, ty + 5, 92, 15, { align:'center', color:INK }); }); ctx.restore(); };
  // 2: station 1 a froth-flotation cell, station 2 a magnetic roller, station 3 a leaching tank
  const stations = ctx => { const t = MS() / 1000;
    panel(ctx, 20, 96, 220, 384); num(ctx, 42, 118, '1');
    ctx.fillStyle = 'rgba(120,170,230,.35)'; ctx.fillRect(44, 250, 172, 200); ctx.fillStyle = '#d9c38f'; ctx.fillRect(44, 424, 172, 26);
    for (let i = 0; i < 46; i++) { const x = 50 + (i * 37) % 160, y = 214 + (i * 23) % 40, r = 5 + (i % 4) * 2 + Math.sin(t * 2 + i); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.strokeStyle = '#b8c4d8'; ctx.lineWidth = 1; ctx.stroke(); }
    for (let i = 0; i < 22; i++) dot(ctx, 52 + (i * 53) % 156, 218 + (i * 29) % 34, '#3c3530', 2.6);
    for (let i = 0; i < 26; i++) dot(ctx, 50 + (i * 41) % 160, 430 + (i * 7) % 16, '#b29a62', 3);
    for (let k = 0; k < 6; k++) bubbles(ctx, 62 + k * 28, 400, 258, 2, 'rgba(255,255,255,.9)');
    line(ctx, 130, 150, 130, 392, '#5b6378', 5); const pw = 40 * Math.cos(t * 4); line(ctx, 130 - pw, 392, 130 + pw, 392, '#5b6378', 7);
    ctx.fillStyle = '#9aa3b2'; ctx.fillRect(116, 140, 28, 14);
    ctx.strokeStyle = '#4a4f5c'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(40, 196); ctx.lineTo(40, 454); ctx.lineTo(220, 454); ctx.lineTo(220, 214); ctx.lineTo(232, 214); ctx.stroke();
    U.arrow(ctx, 68, 164, 100, 186, SOFT, 2); U.text(ctx, T('air'), 48, 160, { size:14, color:SOFT });
    // magnetic roller
    panel(ctx, 252, 96, 216, 190); num(ctx, 274, 118, '2');
    line(ctx, 284, 170, 392, 170, '#4a4f5c', 4); line(ctx, 284, 196, 392, 196, '#4a4f5c', 4);
    ctx.fillStyle = '#9aa3b2'; ctx.beginPath(); ctx.arc(284, 183, 13, 0, 7); ctx.fill(); ctx.fillStyle = '#b84c4c'; ctx.beginPath(); ctx.arc(392, 183, 13, 0, 7); ctx.fill(); ctx.strokeStyle = '#4a4f5c'; ctx.lineWidth = 2; ctx.stroke();
    for (let i = 0; i < 8; i++) dot(ctx, 296 + i * 12, 164, i % 2 ? '#3c3530' : '#c9b48a', 4);
    const f = (t * 0.8) % 1; dot(ctx, 398 + 6 * f, 190 + 64 * f, '#3c3530', 4); dot(ctx, 404 + 40 * f, 176 + 70 * f * f + 10 * f, '#c9b48a', 4);
    [[380, 416], [424, 460]].forEach(([a, b], i) => { ctx.strokeStyle = '#4a4f5c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(a, 248); ctx.lineTo(a, 276); ctx.lineTo(b, 276); ctx.lineTo(b, 248); ctx.stroke();
      for (let k = 0; k < 4; k++) dot(ctx, a + 7 + k * 8, 270, i ? '#c9b48a' : '#3c3530', 3.5); });
    // leaching tank
    panel(ctx, 252, 296, 216, 184); num(ctx, 274, 318, '3');
    ctx.fillStyle = 'rgba(190,220,190,.6)'; ctx.fillRect(292, 350, 136, 82); for (let i = 0; i < 18; i++) dot(ctx, 298 + (i * 31) % 126, 418 + (i * 5) % 10, '#c08a6a', 3);
    ctx.strokeStyle = '#4a4f5c'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(290, 336); ctx.lineTo(290, 434); ctx.lineTo(430, 434); ctx.lineTo(430, 336); ctx.stroke();
    line(ctx, 360, 326, 360, 410, '#5b6378', 4); const p2 = 26 * Math.cos(t * 3); line(ctx, 360 - p2, 410, 360 + p2, 410, '#5b6378', 6);
    line(ctx, 300, 440, 420, 440, '#4a4f5c', 4); [320, 360, 400].forEach(x => flame(ctx, x, 470, 24)); };
  // 3: two dishes over burners: ZnS and ZnCO₃, both to become ZnO, gas outlet marked "?"
  const dishes = ctx => [[130, 'ZnS', '#8a7a52'], [350, 'ZnCO₃', '#e8e2d2']].forEach(([x, s, c]) => {
    U.text(ctx, s + '  →  ZnO', x, 110, { align:'center', size:22, color:INK });
    ctx.fillStyle = 'rgba(225,238,255,.55)'; U.rr(ctx, x - 80, 150, 160, 170, 14); ctx.fill(); ctx.strokeStyle = '#5b6378'; ctx.lineWidth = 3; U.rr(ctx, x - 80, 150, 160, 170, 14); ctx.stroke();
    line(ctx, x, 150, x, 128, '#5b6378', 6); U.arrow(ctx, x + 22, 146, x + 22, 122, SOFT, 2); U.text(ctx, '?', x + 34, 138, { size:22, color:VIO });
    ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - 56, 282); ctx.quadraticCurveTo(x, 318, x + 56, 282); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#4a4f5c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 60, 278); ctx.quadraticCurveTo(x, 326, x + 60, 278); ctx.stroke();
    U.text(ctx, s, x, 270, { align:'center', size:18, color:INK });
    line(ctx, x - 80, 200, x - 112, 200, '#7a8296', 7); ctx.fillStyle = '#5b6378'; ctx.beginPath(); ctx.arc(x - 112, 200, 9, 0, 7); ctx.fill(); line(ctx, x - 112, 200, x - 112, 186, '#3b3f4c', 4);
    U.text(ctx, T('air'), x - 124, 230, { size:14, color:SOFT });
    line(ctx, x - 60, 330, x - 60, 420, '#5b6378', 4); line(ctx, x + 60, 330, x + 60, 420, '#5b6378', 4); line(ctx, x - 70, 326, x + 70, 326, '#5b6378', 5);
    ctx.fillStyle = '#5b6378'; ctx.fillRect(x - 14, 400, 28, 50); ctx.fillRect(x - 34, 446, 68, 12); flame(ctx, x, 398, 54); });
  // 4: a simplified Ellingham diagram and a gauge for ΔG° of the coupled reaction
  const LINES = [['Al₂O₃', T0 => -1100 + 0.2 * T0, '#3a6fd8'], ['Cr₂O₃', T0 => -750 + 0.15 * T0, '#2f8f6b'], ['FeO', T0 => -550 + 0.13 * T0, '#c0392b'], ['CO', T0 => -220 - 0.18 * T0, '#3b3f4c']];
  const ellingham = (ctx, v) => { const L = 100, R = 620, Tp = 106, B = 450, X = x => L + (x - 400) / 1600 * (R - L), Y = g => Tp + (-g) / 1100 * (B - Tp);
    panel(ctx, 30, 74, 620, 432);
    for (let g = 0; g >= -1000; g -= 200) { line(ctx, L, Y(g), R, Y(g), 'rgba(120,120,160,.15)', 1); U.text(ctx, g === 0 ? '0' : '−' + (-g), L - 8, Y(g) + 5, { align:'right', size:13, color:SOFT }); }
    [400, 800, 1200, 1600, 2000].forEach(x => { line(ctx, X(x), B, X(x), B + 6, INK, 2); U.text(ctx, String(x), X(x), B + 22, { align:'center', size:13, color:SOFT }); });
    line(ctx, L, B, R + 4, B, INK, 2); line(ctx, L, Tp - 10, L, B, INK, 2);
    U.text(ctx, 'ΔG° / kJ mol⁻¹ O₂', L - 52, Tp - 16, { size:14, color:INK }); U.text(ctx, 'T / K', R, B + 44, { align:'right', size:14, color:INK });
    LINES.forEach(([n, f, c]) => { line(ctx, X(400), Y(f(400)), X(2000), Y(f(2000)), c, 3); U.text(ctx, n, R - 4, Y(f(2000)) - 8, { align:'right', size:15, color:c }); });
    { const T0 = 400 + 1600 * ((now() / 6) % 1); LINES.forEach(([n, f, c]) => { dot(ctx, X(T0), Y(f(T0)), '#fff', 7); dot(ctx, X(T0), Y(f(T0)), c, 5); }); }
    ctx.setLineDash([6, 5]); line(ctx, X(1000), Tp, X(1000), B, SOFT, 2); ctx.setLineDash([]);
    [[-900, '#3a6fd8'], [-600, '#2f8f6b']].forEach(([g, c]) => { dot(ctx, X(1000), Y(g), c, 6); U.text(ctx, '−' + (-g), X(1000) - 10, Y(g) + 20, { align:'right', size:14, color:c }); });
    // gauge
    const gx = 810, z0 = 345, k = 110 / 600; panel(ctx, 700, 202, 220, 298);
    fit(ctx, T('coupled reaction'), gx, 226, 200, 15, { align:'center', color:INK }); U.text(ctx, '2/3 Cr₂O₃ + 4/3 Al', gx, 248, { align:'center', size:13, color:SOFT });
    line(ctx, gx - 60, z0, gx + 60, z0, INK, 2); [[600, '+600'], [0, '0'], [-600, '−600']].forEach(([g, s]) => { line(ctx, gx - 66, z0 - g * k, gx - 58, z0 - g * k, INK, 2); U.text(ctx, s, gx - 70, z0 - g * k + 5, { align:'right', size:13, color:SOFT }); });
    line(ctx, gx - 58, z0 - 600 * k, gx - 58, z0 + 600 * k, SOFT, 2);
    const h = v * k; ctx.fillStyle = 'rgba(58,111,216,.75)'; ctx.fillRect(gx - 26, Math.min(z0, z0 - h), 52, Math.abs(h)); ctx.strokeStyle = '#2b4f9a'; ctx.lineWidth = 2; ctx.strokeRect(gx - 26, Math.min(z0, z0 - h), 52, Math.abs(h)); };
  // 5: Hall–Héroult cell: graphite anodes, alumina in molten cryolite, a pool of aluminium that grows with the slider
  const cell = (ctx, v) => { const t = MS() / 1000;
    ctx.fillStyle = '#5b6378'; ctx.fillRect(70, 118, 500, 18); fit(ctx, T('graphite anodes (+)'), 76, 106, 360, 16, { color:INK });
    ctx.fillStyle = '#7a8296'; ctx.fillRect(50, 226, 540, 250); ctx.fillStyle = '#2f2f36'; ctx.fillRect(66, 236, 508, 226);
    ctx.fillStyle = '#e9e4da'; ctx.fillRect(80, 244, 480, 16);
    ctx.fillStyle = '#f0a95a'; ctx.fillRect(80, 258, 480, 192);
    const d = Math.max(0, Math.min(10, v)) / 10 * 100; const g = ctx.createLinearGradient(0, 450 - d, 0, 450); g.addColorStop(0, '#e8ecf2'); g.addColorStop(1, '#a9b0bc');
    ctx.fillStyle = g; ctx.fillRect(80, 450 - d, 480, d); if (d > 0) line(ctx, 80, 450 - d, 560, 450 - d, '#8a919c', 2);
    [170, 320, 470].forEach(x => { ctx.fillStyle = '#7a8296'; ctx.fillRect(x - 6, 136, 12, 60); ctx.fillStyle = '#3b3f4c'; ctx.fillRect(x - 45, 192, 90, 92); ctx.strokeStyle = '#1f2026'; ctx.lineWidth = 2; ctx.strokeRect(x - 45, 192, 90, 92);
      [-28, 0, 28].forEach(o => bubbles(ctx, x + o, 284, 262, 2, 'rgba(255,255,255,.8)')); });
    U.text(ctx, 'CO₂', 245, 256, { align:'center', size:13, color:INK });
    fit(ctx, T('Al₂O₃ in molten cryolite'), 320, 318, 440, 17, { align:'center', color:INK });
    if (d >= 22) fit(ctx, T('molten Al'), 320, 456 - d / 2, 300, 16, { align:'center', color:INK });
    else { line(ctx, 470, 446, 520, 410, '#e8ecf2', 2); fit(ctx, T('molten Al'), 524, 406, 60, 14, { color:'#fff' }); }
    fit(ctx, T('carbon-lined steel tank: cathode (−)'), 320, 500, 560, 16, { align:'center', color:INK });
    panel(ctx, 700, 210, 220, 110); U.text(ctx, 'I', 722, 252, { size:22, color:VIO }); U.text(ctx, '9650 A', 900, 254, { align:'right', size:30, color:INK });
    const ph = t * 1.3; line(ctx, 760, 298, 760 + 26 * Math.cos(-2.4 + 0.08 * Math.sin(ph)), 298 + 26 * Math.sin(-2.4 + 0.08 * Math.sin(ph)), RED, 3);
    ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(760, 298, 30, Math.PI, 2 * Math.PI); ctx.stroke();
    panel(ctx, 700, 336, 220, 110); U.text(ctx, 't', 722, 378, { size:22, color:VIO }); U.text(ctx, '3000 s', 900, 380, { align:'right', size:30, color:INK });
    ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(760, 414, 20, 0, 7); ctx.stroke(); line(ctx, 760, 414, 760 + 16 * Math.cos(t), 414 + 16 * Math.sin(t), INK, 2); };
  // 6: four refinery set-ups, numbered only
  const refinery = ctx => { const t = MS() / 1000; ctx.save(); ctx.translate(0, 12);
    panel(ctx, 20, 70, 216, 196); num(ctx, 42, 92, '1');      // a rod with a ring heater that travels along it
    ctx.fillStyle = '#9aa3b2'; ctx.fillRect(46, 162, 170, 20); const hx = 70 + ((t * 30) % 130);
    ctx.fillStyle = '#f0a95a'; ctx.fillRect(hx - 10, 162, 20, 20); ctx.strokeStyle = '#5b6378'; ctx.lineWidth = 2; ctx.strokeRect(46, 162, 170, 20);
    ctx.strokeStyle = RED; ctx.lineWidth = 3; [-14, -6, 2, 10].forEach(o => { ctx.beginPath(); ctx.ellipse(hx + o / 2, 172, 5, 22, 0, 0, 7); ctx.stroke(); });
    U.arrow(ctx, 90, 222, 170, 222, SOFT, 2);
    panel(ctx, 250, 70, 216, 196); num(ctx, 272, 92, '2');     // gas over warm crude metal, then over a hotter tube
    ctx.fillStyle = 'rgba(225,238,255,.6)'; U.rr(ctx, 282, 132, 64, 100, 8); ctx.fill(); ctx.strokeStyle = '#5b6378'; ctx.lineWidth = 2.5; U.rr(ctx, 282, 132, 64, 100, 8); ctx.stroke();
    for (let i = 0; i < 6; i++) dot(ctx, 292 + (i * 13) % 46, 218 - (i % 2) * 8, '#7a8296', 6);
    line(ctx, 346, 150, 400, 150, '#5b6378', 6); ctx.fillStyle = 'rgba(225,238,255,.6)'; U.rr(ctx, 396, 132, 54, 100, 8); ctx.fill(); ctx.strokeStyle = '#5b6378'; U.rr(ctx, 396, 132, 54, 100, 8); ctx.stroke();
    for (let i = 0; i < 5; i++) dot(ctx, 410 + (i * 11) % 30, 222 - (i % 2) * 6, '#c9ced6', 5);
    U.text(ctx, 'CO', 288, 124, { size:14, color:SOFT }); U.arrow(ctx, 270, 152, 284, 152, SOFT, 2); flame(ctx, 314, 258, 18); flame(ctx, 423, 258, 26);
    panel(ctx, 20, 280, 216, 196); num(ctx, 42, 302, '3');     // a glass bulb with a glowing filament and violet vapour
    ctx.fillStyle = 'rgba(160,110,210,.22)'; ctx.beginPath(); ctx.arc(128, 382, 62, 0, 7); ctx.fill(); ctx.strokeStyle = '#5b6378'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,190,80,' + (0.75 + 0.25 * Math.sin(t * 5)) + ')'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(110, 440); ctx.lineTo(110, 350); for (let k = 0; k < 4; k++) ctx.lineTo(116 + k * 4, k % 2 ? 350 : 340); ctx.lineTo(146, 350); ctx.lineTo(146, 440); ctx.stroke();
    line(ctx, 110, 444, 110, 462, '#5b6378', 3); line(ctx, 146, 444, 146, 462, '#5b6378', 3); for (let i = 0; i < 5; i++) dot(ctx, 90 + i * 9, 424 - (i % 2) * 4, '#7a8296', 5);
    panel(ctx, 250, 280, 216, 196); num(ctx, 272, 302, '4');    // a retort on a burner, side arm into a cooled receiver
    ctx.fillStyle = 'rgba(225,238,255,.6)'; ctx.beginPath(); ctx.arc(314, 396, 34, 0, 7); ctx.fill(); ctx.strokeStyle = '#5b6378'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = '#c9ced6'; ctx.beginPath(); ctx.arc(314, 404, 24, 0.2, Math.PI - 0.2); ctx.fill();
    line(ctx, 336, 372, 410, 400, '#5b6378', 6); ctx.fillStyle = 'rgba(120,170,230,.4)'; ctx.fillRect(392, 404, 62, 54); ctx.strokeStyle = '#5b6378'; ctx.lineWidth = 2; ctx.strokeRect(392, 404, 62, 54);
    ctx.fillStyle = 'rgba(225,238,255,.8)'; ctx.beginPath(); ctx.arc(420, 428, 18, 0, 7); ctx.fill(); ctx.strokeStyle = '#5b6378'; ctx.stroke(); flame(ctx, 314, 464, 26); ctx.restore(); };

  /* ================= H51 · General principles of metallurgy ================= */
  G('c-kin')('H51', 'hsmetal', '⛏️', 'Ore to Metal', 'General Principles of Metallurgy',
    'A metal is won from its <b>ore</b> in steps. First the ore is <b>concentrated</b>: froth flotation for sulphide ores, magnetic separation when ore or gangue is magnetic, and leaching (bauxite in hot NaOH). Then it is turned into an oxide: <b>roasting</b> heats a sulphide in air (SO₂ leaves), <b>calcination</b> heats a carbonate or hydrated ore in limited air (CO₂ or water leaves). The oxide is <b>reduced</b>: an <b>Ellingham diagram</b> plots ΔG° of oxide formation per mol O₂ against T, and any element whose line lies lower can reduce the oxide above it. Very reactive metals such as aluminium are made by <b>electrolysis</b> (Hall–Héroult: Al₂O₃ in molten cryolite), where Faraday\'s law gives the mass. Finally the crude metal is <b>refined</b>: zone refining (Si, Ge), Mond process (Ni), van Arkel method (Zr, Ti), distillation (Zn, Hg).',
    '2ZnS + 3O₂ → 2ZnO + 2SO₂      ZnCO₃ → ZnO + CO₂      ΔG°(coupled) = ΔG°(lower line) − ΔG°(upper line)      Al³⁺ + 3e⁻ → Al,  m = (I t / nF) × M      Ni + 4CO → Ni(CO)₄      Zr + 2I₂ → ZrI₄',
    'Sulphide ore: froth flotation, then roasting in air. Carbonate ore: calcination. On an Ellingham diagram the lower line wins: subtract upper from lower to get the ΔG° of the reduction. Electrolysis: moles of metal = It / (nF). Refining: Si/Ge zone, Ni Mond, Zr/Ti van Arkel, Zn/Hg distillation.',
    'With your teacher, try a mini froth flotation: shake a spoon of sand and a pinch of powdered pencil lead (graphite) in water with a drop of oil and a drop of dish soap, then blow bubbles through a straw. The graphite rides up in the froth while the sand sinks.',
    [ chp('What is in the cart?', 'Four ore samples come up from the mine in one cart, each with a name tag. The assayer writes a formula and metal for each. Which entry is <b>correct</b>?',
        ['Haematite: Fe₃O₄ (iron)', 'Cinnabar: HgO (mercury)', 'Copper pyrites: CuFeS₂ (copper)', 'Zinc blende: ZnCO₃ (zinc)'], 3,
        'Copper pyrites is CuFeS₂, the main ore of copper. Haematite is Fe₂O₃ (Fe₃O₄ is magnetite), cinnabar is the sulphide HgS, and zinc blende is ZnS (ZnCO₃ is calamine). Two more to remember: bauxite Al₂O₃·2H₂O and galena PbS.',
        cart),
      chp('Float it', 'A cart of <b>zinc blende, ZnS</b>, comes out mixed with a lot of sandy gangue. Set-ups 1, 2 and 3 stand ready. Which method concentrates this <b>sulphide ore</b>?',
        ['Froth flotation: the ore clings to the froth', 'Magnetic separation: the ore is pulled to the magnet', 'Leaching: the ore dissolves in hot NaOH', 'Calcination: the ore is heated in limited air'], 1,
        'Froth flotation suits sulphide ores: with pine oil and a collector, ZnS particles are wetted by the oil and carried up in the froth, while the sandy gangue is wetted by water and sinks. Magnetic separation is for magnetic ores such as magnetite, Fe₃O₄; leaching with hot NaOH is used for bauxite; calcination is a heating step, not a concentration method.',
        stations),
      chp('Roast or calcine?', 'Zinc blende, <b>ZnS</b>, and calamine, <b>ZnCO₃</b>, must both be turned into zinc oxide, ZnO, before reduction. Which heating step suits each ore?',
        ['ZnS: roasting in air · ZnCO₃: calcination', 'ZnS: calcination · ZnCO₃: roasting in air', 'Both: calcination in limited air', 'Both: heating with coke straight away'], 1,
        'Roasting heats a sulphide ore in a steady supply of air below its melting point, so sulphur leaves as SO₂: 2ZnS + 3O₂ → 2ZnO + 2SO₂. Calcination heats a carbonate or hydrated ore in limited air so it loses CO₂ or water: ZnCO₃ → ZnO + CO₂. Coke reduces the oxide only after these steps.',
        dishes),
      pic('Ellingham diagram', 'On this Ellingham diagram (ΔG° per mol O₂), at <b>1000 K</b> the Al₂O₃ line reads <b>−900 kJ</b> and the Cr₂O₃ line reads <b>−600 kJ</b>. What is ΔG° for 2/3 Cr₂O₃ + 4/3 Al → 2/3 Al₂O₃ + 4/3 Cr?', -300, [-600, 600, 10, 'ΔG° of reaction (kJ)'],
        'Subtract the two oxide-formation reactions: ΔG° = (−900) − (−600) = −300 kJ per mol O₂. It is negative because the Al₂O₃ line lies below the Cr₂O₃ line, so aluminium can reduce chromium(III) oxide (aluminothermic reduction).',
        ellingham),
      pic('Hall–Héroult cell', 'Alumina dissolved in molten cryolite is electrolysed at <b>9650 A</b> for <b>3000 s</b>. At the cathode Al³⁺ + 3e⁻ → Al. With M(Al) = 27 g/mol and F = 96500 C/mol, how many kilograms of aluminium collect?', 2.7, [0, 10, 0.1, 'mass of aluminium (kg)'],
        'Charge Q = It = 9650 × 3000 C, so moles of electrons = 9650 × 3000 / 96500 = 300 mol. Each Al³⁺ needs 3 electrons, so 300 / 3 = 100 mol of Al, and 100 × 27 g = 2700 g = 2.7 kg.',
        cell),
      chp('Pure enough for a reactor', 'Crude <b>zirconium</b> for nuclear-reactor parts must be freed of its last traces of <b>oxygen and nitrogen</b>. The refinery has four set-ups, 1 to 4. Which refining method is used?',
        ['Zone refining: impurities move with the molten zone', 'Mond process: the metal forms a volatile carbonyl with CO', 'van Arkel method: a volatile iodide breaks up on a hot tungsten filament', 'Distillation: the metal boils off and leaves impurities behind'], 3,
        'In the van Arkel method crude Zr is heated with iodine to form volatile ZrI₄ (Zr + 2I₂ → ZrI₄), which decomposes on a tungsten filament heated to about 1800 K and deposits pure Zr. Zone refining is used for Si and Ge, the Mond process for Ni, and distillation for low-boiling Zn and Hg.',
        refinery) ]);
})();
