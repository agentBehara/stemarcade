/* ================= HIGH SCHOOL · Physics: active and passive electronic components (syllabus topic H19) =================
   Seven rounds: sort a part (active or passive), LED series resistor, diode bias, capacitor energy,
   LDR night-light divider, transformer turns ratio, reading a ceramic capacitor's code. Schematic symbols are drawn on the canvas.
   Canvas words go through TL(), so the pictures follow the chosen language. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Electronics';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  // dots spaced sp along the polyline pts, shifted by off px in the direction of travel (electrons in a wire)
  const pathDots = (ctx, pts, off, col = '#3a64c8', sp = 26, a = 1) => { const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push([L, l, pts[i - 1], pts[i]]); L += l; }
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col;
    for (let s = ((off % sp) + sp) % sp + 4; s < L - 4; s += sp) { const g = seg.find(q => s <= q[0] + q[1]) || seg[seg.length - 1], f = (s - g[0]) / g[1];
      ctx.beginPath(); ctx.arc(g[2][0] + (g[3][0] - g[2][0]) * f, g[2][1] + (g[3][1] - g[2][1]) * f, 4, 0, 7); ctx.fill(); }
    ctx.restore(); };
  /* ---- text that shrinks to fit a width ---- */
  const fit = (ctx, s, x, y, maxW, o) => { let size = o.size || 18; ctx.save(); for (; size > 11; size--) { ctx.font = '800 ' + size + 'px "Nunito", "Noto Sans", sans-serif'; if (ctx.measureText(s).width <= maxW) break; } ctx.restore(); U.text(ctx, s, x, y, Object.assign({}, o, { size })); };

  /* ---- four choices in a column on the right, picture on the left ---- */
  const side = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 96 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 540, y, 390, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    U.text(ctx, 'ABCD'[i], 562, y + 46, { size:22, color: on ? '#fff' : VIO }); fit(ctx, T(o), 596, y + 45, 318, { size:20, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx); side(ctx, opts, p.o); } });

  /* ---- schematic symbols, drawn along the wire from (x1, y1) to (x2, y2) ---- */
  const stroke = (ctx, col = INK, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; };
  const arrowHead = (ctx, x, y, a, s = 8) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - s * Math.cos(a - 0.45), y - s * Math.sin(a - 0.45)); ctx.lineTo(x - s * Math.cos(a + 0.45), y - s * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // body half-width 30; local +x points from (x1, y1) to (x2, y2)
  const BODY = {
    R: ctx => { ctx.beginPath(); ctx.moveTo(-30, 0); for (let i = 0; i < 6; i++) ctx.lineTo(-25 + i * 10, i % 2 ? 10 : -10); ctx.lineTo(30, 0); ctx.stroke(); return 30; },
    C: ctx => { line(ctx, -7, -22, -7, 22, INK, 4); line(ctx, 7, -22, 7, 22, INK, 4); return 7; },
    L: ctx => { ctx.beginPath(); for (let i = 0; i < 4; i++) ctx.arc(-22.5 + i * 15, 0, 7.5, Math.PI, 0); ctx.stroke(); return 30; },
    D: ctx => { ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(-14, -16); ctx.lineTo(-14, 16); ctx.lineTo(14, 0); ctx.closePath(); ctx.fill(); line(ctx, 14, -16, 14, 16, INK, 4); return 14; },
    LED: ctx => { BODY.D(ctx); ctx.fillStyle = RED; stroke(ctx, RED, 2); [-2, 8].forEach(dx => { ctx.beginPath(); ctx.moveTo(dx, -20); ctx.lineTo(dx + 12, -34); ctx.stroke(); arrowHead(ctx, dx + 14, -36, -Math.PI / 4 - 0.1, 7); }); stroke(ctx); return 14; },
    // cell: the long (+) plate is on the side of (x1, y1)
    B: ctx => { line(ctx, -6, -24, -6, 24, INK, 3); line(ctx, 6, -12, 6, 12, INK, 7); return 6; },
    LAMP: ctx => { ctx.beginPath(); ctx.arc(0, 0, 18, 0, 7); ctx.stroke(); line(ctx, -12.7, -12.7, 12.7, 12.7, INK, 2); line(ctx, -12.7, 12.7, 12.7, -12.7, INK, 2); return 18; },
    LDR: ctx => { ctx.save(); ctx.scale(0.75, 0.75); BODY.R(ctx); ctx.restore(); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.stroke(); ctx.fillStyle = ORG; stroke(ctx, ORG, 2);
      [-10, 6].forEach(dx => { ctx.beginPath(); ctx.moveTo(dx - 20, -48); ctx.lineTo(dx - 4, -32); ctx.stroke(); arrowHead(ctx, dx - 2, -30, Math.PI / 4, 7); }); stroke(ctx); return 30; } };
  const comp = (ctx, kind, x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1); ctx.save(); ctx.translate((x1 + x2) / 2, (y1 + y2) / 2); ctx.rotate(a); stroke(ctx);
    const s = BODY[kind](ctx); stroke(ctx); ctx.beginPath(); ctx.moveTo(-L / 2, 0); ctx.lineTo(-s, 0); ctx.moveTo(s, 0); ctx.lineTo(L / 2, 0); ctx.stroke(); ctx.restore(); };
  const wire = (ctx, pts) => { stroke(ctx); ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  // NPN transistor centred at (x, y)
  const npn = (ctx, x, y) => { stroke(ctx); ctx.beginPath(); ctx.arc(x, y, 30, 0, 7); ctx.stroke(); line(ctx, x - 10, y - 18, x - 10, y + 18, INK, 4); line(ctx, x - 50, y, x - 10, y);
    line(ctx, x - 10, y - 8, x + 12, y - 24); line(ctx, x + 12, y - 24, x + 12, y - 48); line(ctx, x - 10, y + 8, x + 12, y + 24); line(ctx, x + 12, y + 24, x + 12, y + 48);
    ctx.fillStyle = INK; arrowHead(ctx, x + 12, y + 24, Math.atan2(16, 22), 11); };

  /* ---- round pictures ---- */
  // 1: four parts, each in a lettered box
  const parts = ctx => { const cells = [[150, 190, 'R'], [390, 190, 'C'], [150, 380, 'Q'], [390, 380, 'L']];
    cells.forEach(([x, y, k], i) => { ctx.fillStyle = '#fff'; U.rr(ctx, x - 105, y - 84, 210, 158, 16); ctx.fill(); ctx.strokeStyle = '#c9bff0'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], x - 90, y - 54, { size:22, color:VIO }); if (k === 'Q') npn(ctx, x + 10, y + 4); else comp(ctx, k, x - 70, y + 4, x + 70, y + 4);
      if (now() > 0) { const o = now() * 30; if (k === 'Q') { pathDots(ctx, [[x + 22, y - 44], [x + 22, y - 22]], o, '#3a64c8', 22); pathDots(ctx, [[x + 22, y + 30], [x + 22, y + 52]], o, '#3a64c8', 22); }
        else { pathDots(ctx, [[x - 70, y + 4], [x - 32, y + 4]], o, '#3a64c8', 22); pathDots(ctx, [[x + 32, y + 4], [x + 70, y + 4]], o, '#3a64c8', 22); } } }); };
  // 2: 9 V battery, series resistor, LED; the LED glow follows the current
  const ledCircuit = (ctx, R) => { const xl = 110, xr = 520, yt = 150, yb = 400, I = 7 / R * 1000;
    comp(ctx, 'B', xl, yt, xl, yb); comp(ctx, 'R', xl, yt, xr, yt); wire(ctx, [[xl, yb], [xr, yb]]);
    if (I <= 30) { const g = Math.min(1, I / 20); ctx.fillStyle = 'rgba(255,60,40,' + (0.12 + 0.45 * g) + ')'; ctx.beginPath(); ctx.arc(xr, (yt + yb) / 2, 22 + 18 * g, 0, 7); ctx.fill(); }
    comp(ctx, 'LED', xr, yt, xr, yb); U.text(ctx, '+', xl - 34, yt + 108, { size:22, color:RED }); U.text(ctx, '9 V', xl - 80, (yt + yb) / 2 + 8, { size:20, color:INK });
    U.text(ctx, '2 V · 20 mA', xr + 58, (yt + yb) / 2 + 8, { size:18, color:RED }); U.text(ctx, 'R = ' + fmt(R) + ' Ω', (xl + xr) / 2, yt - 30, { align:'center', size:20, color:ORG });
    U.text(ctx, 'I = (9 − 2) ÷ R = ' + fmt(I) + ' mA', 315, 460, { align:'center', size:20, color:I > 30 ? RED : BLU });
    if (I > 30) { U.text(ctx, T('LED burns out!'), 315, 494, { align:'center', size:18, color:RED });
      if (now() > 0) for (let k = 0; k < 3; k++) { const u = (now() * 0.3 + k / 3) % 1, sx = xr + 28 + 8 * Math.sin(now() * 2 + k * 2), sy = (yt + yb) / 2 - 20 - 70 * u; ctx.fillStyle = 'rgba(120,120,130,' + (0.45 * Math.min(1, u * 5) * (1 - u)) + ')'; ctx.beginPath(); ctx.arc(sx, sy, 5 + 7 * u, 0, 7); ctx.fill(); } }
    else { const o = now() * 2.2 * Math.min(I, 30), ym = (yt + yb) / 2; pathDots(ctx, [[xl, ym + 26], [xl, yb], [xr, yb], [xr, ym + 20]], o); pathDots(ctx, [[xr, ym - 20], [xr, yt], [(xl + xr) / 2 + 32, yt]], o); pathDots(ctx, [[(xl + xr) / 2 - 32, yt], [xl, yt], [xl, ym - 26]], o); } };
  // 3: two diode circuits, the first forward biased, the second reversed
  const diodes = ctx => [[1, 82], [2, 292]].forEach(([n, Y]) => { const xl = 90, xr = 440, yt = Y + 50, yb = Y + 170, xm = 265;
    U.text(ctx, T('Circuit ' + n), 40, Y + 20, { size:20, color:VIO }); comp(ctx, 'B', xl, yt, xl, yb); U.text(ctx, '+', xl - 30, yt + 40, { size:22, color:RED });
    if (n === 1) comp(ctx, 'D', xl, yt, xm + 60, yt); else comp(ctx, 'D', xm + 60, yt, xl, yt); wire(ctx, [[xm + 60, yt], [xr, yt]]); comp(ctx, 'LAMP', xr, yt, xr, yb); wire(ctx, [[xl, yb], [xr, yb]]);
    for (let k = 0; k < 9; k++) { const x = xl + 30 + k * 36 + 4 * Math.sin(now() * 5 + k * 2.7 + n), y = yb + 3 * Math.sin(now() * 4.3 + k * 1.9 + n * 2); dot(ctx, x, y, 'rgba(58,100,200,.7)', 3.5); } });
  // 4: camera-flash capacitor; flash and energy bar follow the slider
  const flash = (ctx, E) => { const xl = 120, xr = 460, yt = 150, yb = 330;
    comp(ctx, 'C', xl, yt, xl, yb); wire(ctx, [[xl, yt], [xr, yt]]); wire(ctx, [[xl, yb], [xr, yb]]); wire(ctx, [[xr, yt], [xr, yt + 50]]); wire(ctx, [[xr, yb], [xr, yb - 50]]);
    ctx.fillStyle = '#fff'; U.rr(ctx, xr - 30, yt + 50, 60, 80, 10); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    const g = Math.min(1, E / 10); if (E > 0) { ctx.fillStyle = 'rgba(255,214,60,' + (0.2 + 0.6 * g) + ')'; ctx.beginPath(); ctx.arc(xr, (yt + yb) / 2, 34 + 60 * g, 0, 7); ctx.fill(); }
    U.text(ctx, '⚡', xr - 13, (yt + yb) / 2 + 10, { size:26 }); U.text(ctx, T('flash'), xr + 46, (yt + yb) / 2 + 8, { size:18, color:SOFT });
    const cy = (yt + yb) / 2; [-15, 15].forEach(dx => { U.text(ctx, '+', xl + dx, cy - 14, { align:'center', size:16, color:RED }); U.text(ctx, '−', xl + dx, cy + 26, { align:'center', size:16, color:BLU }); });
    U.text(ctx, '100 μF · 300 V', xl + 30, yt - 24, { size:20, color:ORG });
    { const t = now(), p = t % 5, o = 90 * (1 - Math.exp(-p / 0.7)), a = t > 0 ? Math.min(1, p / 0.3) * Math.min(1, (5 - p) / 0.8) : 0;
      if (a > 0.01) { pathDots(ctx, [[xl, cy + 10], [xl, yb], [xr, yb], [xr, yb - 50]], o, '#3a64c8', 26, a); pathDots(ctx, [[xr, yt + 50], [xr, yt], [xl, yt], [xl, cy - 10]], o, '#3a64c8', 26, a); } }
    const x0 = 80, W = 540, y = 400; ctx.fillStyle = '#fff'; U.rr(ctx, x0, y, W, 28, 14); ctx.fill(); if (g > 0.02) { ctx.fillStyle = ORG; U.rr(ctx, x0, y, W * g, 28, 14); ctx.fill(); }
    ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; U.rr(ctx, x0, y, W, 28, 14); ctx.stroke(); U.text(ctx, T('stored energy'), x0, y - 10, { size:16, color:SOFT });
    [0, 5, 10].forEach(n => U.text(ctx, n + ' J', x0 + W * n / 10, y + 50, { align:'center', size:14, color:SOFT })); };
  // 5: night light: 10 kΩ on top, LDR below, voltmeter across the LDR, table of LDR readings
  const night = (ctx, v) => { const x = 170, yt = 110, ym = 280, yb = 450, on = v >= 3;
    U.text(ctx, '+6 V', x - 22, yt - 10, { size:18, color:RED }); U.text(ctx, '0 V', x - 16, yb + 30, { size:18, color:BLU }); line(ctx, x - 40, yt, x + 40, yt, INK, 3); line(ctx, x - 40, yb, x + 40, yb, INK, 3);
    comp(ctx, 'R', x, yt, x, ym); U.text(ctx, '10 kΩ', x + 26, (yt + ym) / 2 + 6, { size:18, color:INK }); comp(ctx, 'LDR', x, ym, x, yb); U.text(ctx, 'LDR', x - 92, (ym + yb) / 2 + 6, { size:18, color:ORG }); dot(ctx, x, ym, INK, 6);
    const vx = 330, vy = (ym + yb) / 2; wire(ctx, [[x, ym], [vx, ym], [vx, vy - 26]]); wire(ctx, [[vx, vy + 26], [vx, yb], [x, yb]]); dot(ctx, x, yb, INK, 6);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(vx, vy, 26, 0, 7); ctx.fill(); stroke(ctx); ctx.stroke(); U.text(ctx, 'V', vx, vy + 9, { align:'center', size:24, color:INK }); U.text(ctx, fmt(v) + ' V', vx + 36, vy + 8, { size:20, color:VIO });
    { const o = now() * 14 * Math.max(0, 6 - v); pathDots(ctx, [[x, yb], [x, (ym + yb) / 2 + 34]], o, '#3a64c8', 26); pathDots(ctx, [[x, (ym + yb) / 2 - 34], [x, ym], [x, (yt + ym) / 2 + 32]], o, '#3a64c8', 26); pathDots(ctx, [[x, (yt + ym) / 2 - 32], [x, yt]], o, '#3a64c8', 26); }
    const lx = 470, ly = 200; if (on) { ctx.fillStyle = 'rgba(255,214,60,.55)'; ctx.beginPath(); ctx.arc(lx, ly, 44, 0, 7); ctx.fill(); } stroke(ctx); ctx.fillStyle = on ? '#ffe680' : '#fff'; ctx.beginPath(); ctx.arc(lx, ly, 24, 0, 7); ctx.fill(); ctx.stroke();
    U.text(ctx, T(on ? 'lamp ON' : 'lamp OFF'), lx, ly + 66, { align:'center', size:18, color:on ? GRN : SOFT }); fit(ctx, T('lamp turns on above 3 V'), lx, ly + 90, 200, { align:'center', size:14, color:SOFT });
    const tx = 690, ty = 230, rows = [['Daylight', '2 kΩ'], ['Dusk', '10 kΩ'], ['Night', '50 kΩ']];
    ctx.fillStyle = '#fff'; U.rr(ctx, tx, ty, 240, 176, 14); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    fit(ctx, T('LDR resistance'), tx + 120, ty + 30, 220, { align:'center', size:16, color:VIO });
    rows.forEach(([a, b], i) => { const y = ty + 70 + i * 40; fit(ctx, T(a), tx + 18, y, 120, { size:17, color:INK }); U.text(ctx, b, tx + 222, y, { align:'right', size:17, color:ORG }); }); };
  // 6: step-down transformer; secondary turns follow the slider
  const xfmr = (ctx, Ns) => { const cx0 = 200, cx1 = 480, cy0 = 150, cy1 = 410; ctx.strokeStyle = '#8a8fa3'; ctx.lineWidth = 22; ctx.strokeRect(cx0, cy0, cx1 - cx0, cy1 - cy0);
    const coil = (x, n, col) => { const top = cy0 + 30, h = cy1 - cy0 - 60, k = Math.max(1, n); stroke(ctx, col, 3); for (let i = 0; i < k; i++) { const y = top + (i + 0.5) * h / k; ctx.beginPath(); ctx.ellipse(x, y, 24, Math.min(6, h / k / 2), 0, 0, 7); ctx.stroke(); } };
    coil(cx0, 20, BLU); if (Ns > 0) coil(cx1, Math.round(Ns / 20), ORG);
    wire(ctx, [[cx0 - 24, cy0 + 40], [90, cy0 + 40], [90, cy0 + 100]]); wire(ctx, [[cx0 - 24, cy1 - 40], [90, cy1 - 40], [90, cy1 - 100]]);
    stroke(ctx); ctx.beginPath(); ctx.arc(90, (cy0 + cy1) / 2, 30, 0, 7); ctx.stroke(); ctx.beginPath(); for (let t = -18; t <= 18; t++) ctx.lineTo(90 + t, (cy0 + cy1) / 2 - 10 * Math.sin(t / 18 * Math.PI)); ctx.stroke();
    U.text(ctx, T('mains'), 90, cy1 + 10, { align:'center', size:16, color:SOFT }); U.text(ctx, '230 V', 90, cy1 + 32, { align:'center', size:18, color:BLU });
    U.text(ctx, T('primary'), cx0, cy0 - 26, { align:'center', size:16, color:BLU }); U.text(ctx, 'Np = 2300', cx0, cy1 + 46, { align:'center', size:18, color:BLU });
    U.text(ctx, T('secondary'), cx1, cy0 - 26, { align:'center', size:16, color:ORG }); U.text(ctx, 'Ns = ' + fmt(Ns), cx1, cy1 + 46, { align:'center', size:18, color:ORG });
    { const sw = Math.sin(now() * Math.PI), A = 14;
      pathDots(ctx, [[cx0 - 24, cy0 + 40], [90, cy0 + 40], [90, cy0 + 100]], A * sw, '#3a64c8', 28); pathDots(ctx, [[90, cy1 - 100], [90, cy1 - 40], [cx0 - 24, cy1 - 40]], A * sw, '#3a64c8', 28);
      if (Ns > 0) { pathDots(ctx, [[cx1 + 24, cy0 + 40], [610, cy0 + 40], [610, 220]], -A * sw, '#3a64c8', 28); pathDots(ctx, [[610, 320], [610, cy1 - 40], [cx1 + 24, cy1 - 40]], -A * sw, '#3a64c8', 28); }
      pathDots(ctx, [[cx0, cy0], [cx1, cy0], [cx1, cy1], [cx0, cy1], [cx0, cy0]], 2 * A * sw, 'rgba(255,255,255,.85)', 40); }
    const Vs = Ns / 10, px = 610; wire(ctx, [[cx1 + 24, cy0 + 40], [px, cy0 + 40], [px, 220]]); wire(ctx, [[cx1 + 24, cy1 - 40], [px, cy1 - 40], [px, 320]]);
    ctx.fillStyle = '#fff'; U.rr(ctx, px - 34, 220, 68, 100, 12); ctx.fill(); stroke(ctx); ctx.stroke(); U.text(ctx, '📱', px - 16, 280, { size:30 });
    const ok = Math.abs(Vs - 6) < 0.01; U.text(ctx, 'Vs = ' + fmt(Vs) + ' V', 810, 240, { align:'center', size:22, color:Vs > 6 ? RED : VIO }); U.text(ctx, '', 810, 280, { align:'center', size:28, color:GRN }); };


  // R7: a ceramic disc capacitor printed '104', with the code rule beside it
  const capcode = ctx => { const x = 200, y = 250; line(ctx, x - 22, y + 70, x - 22, y + 150, '#9aa1b2', 4); line(ctx, x + 22, y + 70, x + 22, y + 150, '#9aa1b2', 4);
    ctx.fillStyle = '#4f86d9'; ctx.beginPath(); ctx.ellipse(x, y, 92, 80, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#2c4f9e'; ctx.lineWidth = 3; ctx.stroke();
    if (now() > 0) { const gx = x + 110 * Math.sin(now() * 0.8); ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, 92, 80, 0, 0, 7); ctx.clip(); const gr = ctx.createLinearGradient(gx - 40, 0, gx + 40, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gr; ctx.fillRect(gx - 40, y - 80, 80, 160); ctx.restore(); }
    U.text(ctx, '104', x, y + 18, { size:52, color:'#fff', align:'center' });
    [T('first two digits: 1 0'), T('third digit: number of zeros'), T('unit: pF (picofarad)')].forEach((s, i) => U.text(ctx, s, 40, 440 + i * 28, { size:17, color:i === 2 ? VIO : INK }));
    U.text(ctx, '1 pF = 10⁻¹² F', 340, 140, { size:16, color:SOFT }); };

  /* ================= H19 · Active and passive electronic components ================= */
  G('elec')('H19', 'hscomp', '🧰', 'Component Workbench', 'Active & Passive Electronic Components',
    '<b>Active components</b> such as transistors and op-amps use a power supply to <b>amplify or control</b> a current; diodes and LEDs are semiconductor devices usually listed with them. <b>Passive components</b> cannot amplify: a resistor limits current, a capacitor stores charge (Q = CV), an inductor or transformer works with changing current, and sensors such as an <b>LDR</b> or an <b>NTC thermistor</b> change their resistance with light or temperature.',
    'LED resistor: R = (Vs − V_LED) ÷ I      capacitor: Q = CV,  E = ½CV²      divider: Vout = Vin × R₂ ÷ (R₁ + R₂)      transformer: Vs ÷ Vp = Ns ÷ Np',
    'Ask whether a part can amplify or switch a current using a supply: if it can, it is active. In circuit sums write the formula first and change mA to A and μF to F before putting the numbers in.',
    'With an adult, look at an old circuit board: find a resistor, a capacitor, an LED and a transistor, and sort them into active and passive.',
    [ chp('Spot the active part', 'An <b>active</b> component can <b>amplify or control</b> a current using a power supply; a passive one cannot. Which of these parts is <b>active</b>?', ['A resistor', 'A capacitor', 'A transistor', 'An inductor'], 3,
        'A small base current in a transistor controls a much larger collector current, so it can amplify. Resistors, capacitors and inductors only resist, store or release energy.', parts),
      pic('LED resistor', 'A <b>9 V</b> battery lights a red LED that needs <b>2 V</b> across it and a current of <b>20 mA</b>. What <b>series resistor</b> do you need?', 350, [50, 1000, 10, 'resistance (Ω)'],
        'R = (Vs − V_LED) ÷ I = (9 − 2) ÷ 0.02 = 350 Ω. A smaller resistor lets too much current through and the LED burns out.', ledCircuit),
      chp('Which bulb lights?', 'Each circuit has a cell, a <b>diode</b> and a bulb. In which circuit does the bulb <b>light</b>?', ['Circuit 1 only', 'Circuit 2 only', 'Both circuits', 'Neither circuit'], 1,
        'In circuit 1 the diode\'s arrow points the same way as the current from the + terminal, so it is forward biased and conducts. In circuit 2 it is reverse biased and blocks the current.', diodes),
      pic('Camera flash', 'A camera flash stores energy in a <b>100 μF</b> capacitor charged to <b>300 V</b>. How much <b>energy</b> does it store?', 4.5, [0, 10, 0.5, 'energy (J)'],
        'E = ½CV² = ½ × 0.0001 × 300² = 4.5 J. The charge it holds is Q = CV = 0.0001 × 300 = 0.03 C.', flash),
      pic('Night light', 'A <b>6 V</b> divider has a <b>10 kΩ</b> resistor on top and an <b>LDR</b> below it. Use the table: at <b>night</b>, what is the voltage across the LDR?', 5, [0, 6, 0.5, 'voltage across LDR (V)'],
        'An LDR\'s resistance falls as light increases, so at night it is 50 kΩ. V = 6 × 50 ÷ (10 + 50) = 5 V, above 3 V, so the lamp turns on. In daylight it is only 6 × 2 ÷ 12 = 1 V.', night),
      pic('Phone charger', 'A charger\'s transformer takes <b>230 V</b> mains on a primary coil of <b>2300 turns</b>. How many <b>secondary turns</b> give <b>6 V</b>?', 60, [0, 300, 10, 'secondary turns'],
        'Ns ÷ Np = Vs ÷ Vp, so Ns = 2300 × 6 ÷ 230 = 60 turns. Fewer turns on the secondary steps the voltage down.', xfmr),
      chp('Read the code', 'A small ceramic capacitor is marked <b>104</b>. The code is two digits, then the number of zeros, in <b>picofarads</b>. What is its capacitance?', ['0.1 μF', '104 pF', '104 μF', '10 nF'], 1,
        '10 followed by 4 zeros = 100 000 pF = 100 nF = 0.1 μF. A 104 ceramic is the usual small capacitor placed next to every chip to smooth its supply.', capcode) ]);
})();
