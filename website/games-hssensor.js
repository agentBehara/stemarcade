/* ================= HIGH SCHOOL · Real world · Sensors (syllabus topic H65) =================
   A workbench of sensor modules wired to a small controller: each one turns a physical quantity into an
   electrical signal. Ultrasonic echo timing (d = v t ÷ 2), a Hall sensor counting wheel turns, an NTC
   thermistor in a voltage divider, a load cell's millivolts per kilogram, and choosing the right sensor.
   Six rounds: parking sensor choice, echo distance, wheel speed, divider voltage, smoke alarm choice,
   load-cell mass. Placed in Real World → Chips & Electronics. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Electronics · Sensors';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, PCB = '#2f6db0', PCBD = '#1f4c80', CAN = '#c4c9d4', WIRE = '#c8742c', BENCH = '#e8d6b0';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const board = (ctx, x, y, w, h, col = PCB) => { ctx.fillStyle = col; U.rr(ctx, x, y, w, h, 5); ctx.fill(); ctx.strokeStyle = PCBD; ctx.lineWidth = 2; ctx.stroke();
    [[x + 6, y + 6], [x + w - 6, y + 6], [x + 6, y + h - 6], [x + w - 6, y + h - 6]].forEach(([a, b]) => { ctx.fillStyle = '#e9e2c8'; ctx.beginPath(); ctx.arc(a, b, 2.5, 0, 7); ctx.fill(); }); };
  const pins = (ctx, x, y, n, gap = 8) => { for (let i = 0; i < n; i++) { ctx.fillStyle = '#d9b44a'; ctx.fillRect(x + i * gap - 2, y, 4, 9); } };

  /* ---- small sensor modules, each drawn around (x, y) inside a tile about 220 × 120 ---- */
  const MOD = {
    // two transducer cans; pulses spread upward and fade (no timing shown)
    us: (ctx, x, y) => { const t = now(); board(ctx, x - 55, y - 6, 110, 34); pins(ctx, x - 12, y + 28, 4);
      [-28, 28].forEach(dx => { ctx.fillStyle = CAN; ctx.beginPath(); ctx.arc(x + dx, y + 8, 17, 0, 7); ctx.fill(); ctx.strokeStyle = '#7d8496'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#555c6b'; ctx.beginPath(); ctx.arc(x + dx, y + 8, 10, 0, 7); ctx.fill(); });
      for (let k = 0; k < 3; k++) { const f = (t * 0.8 + k / 3) % 1; ctx.strokeStyle = 'rgba(58,100,200,' + (1 - f).toFixed(2) + ')'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(x - 28, y + 8, 20 + f * 34, -2.3, -0.84); ctx.stroke(); } },
    // a bead thermistor on a small board, warmed by a glowing heater pad
    th: (ctx, x, y) => { const t = now(), g = 0.5 + 0.5 * Math.sin(t * 2); board(ctx, x - 50, y + 4, 100, 26); pins(ctx, x - 8, y + 30, 3);
      ctx.fillStyle = 'rgba(232,90,40,' + (0.15 + 0.35 * g).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(x, y - 18, 26, 0, 7); ctx.fill();
      line(ctx, x - 6, y - 16, x - 6, y + 8, '#9aa1b2', 2); line(ctx, x + 6, y - 16, x + 6, y + 8, '#9aa1b2', 2);
      ctx.fillStyle = '#2b2b2b'; ctx.beginPath(); ctx.ellipse(x, y - 22, 9, 11, 0, 0, 7); ctx.fill();
      [-44, 40].forEach((dx, k) => { const yy = y - 18 - ((t * 14 + k * 7) % 16); ctx.strokeStyle = '#e8743c'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + dx, yy + 8); ctx.quadraticCurveTo(x + dx + 6, yy, x + dx, yy - 8); ctx.stroke(); }); },
    // a spinning wheel with a magnet; the small sensor's LED blinks each time the magnet passes
    hall: (ctx, x, y) => { const a = now() * TAU * 0.6, wx = x - 22, wy = y - 6, R = 34;
      ctx.fillStyle = '#d5d9e3'; ctx.beginPath(); ctx.arc(wx, wy, R, 0, 7); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 4; ctx.stroke();
      for (let k = 0; k < 6; k++) line(ctx, wx, wy, wx + (R - 3) * Math.cos(a + k * TAU / 6), wy + (R - 3) * Math.sin(a + k * TAU / 6), '#7d8496', 2);
      const mx = wx + R * Math.cos(a), my = wy + R * Math.sin(a); ctx.fillStyle = RED; ctx.fillRect(mx - 6, my - 6, 12, 12);
      const near = Math.cos(a) > 0.93; ctx.fillStyle = '#222'; ctx.fillRect(x + 20, y - 14, 14, 16); pins(ctx, x + 22, y + 2, 3, 5);
      ctx.fillStyle = near ? '#ffd23f' : '#6b5a20'; ctx.beginPath(); ctx.arc(x + 46, y - 22, 6, 0, 7); ctx.fill(); },
    // a bending beam with a pan; a block drops on and lifts off again
    load: (ctx, x, y) => { const t = now(), f = Math.max(0, Math.sin(t * 1.6)), bend = 7 * f;
      ctx.fillStyle = '#7d8496'; ctx.fillRect(x - 70, y - 4, 22, 40);
      ctx.strokeStyle = '#b8bfcd'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x - 48, y + 6); ctx.quadraticCurveTo(x, y + 6, x + 48, y + 6 + bend); ctx.stroke();
      ctx.strokeStyle = WIRE; ctx.lineWidth = 1.5; ctx.beginPath(); for (let i = 0; i <= 8; i++) ctx.lineTo(x - 18 + i * 4, y + 6 + (i % 2 ? -4 : 4)); ctx.stroke();
      line(ctx, x + 40, y + bend, x + 40, y - 18 + bend, '#7d8496', 3); ctx.fillStyle = '#9aa1b2'; ctx.fillRect(x + 12, y - 22 + bend, 56, 5);
      ctx.fillStyle = '#8a5a2b'; ctx.fillRect(x + 28, y - 46 + bend - (1 - f) * 10, 24, 24); },
    // a metal-mesh cap with a glowing heater inside
    gas: (ctx, x, y) => { const g = 0.5 + 0.5 * Math.sin(now() * 3); board(ctx, x - 50, y + 6, 100, 26); pins(ctx, x - 12, y + 32, 4);
      ctx.fillStyle = '#8f96a6'; U.rr(ctx, x - 26, y - 40, 52, 48, 8); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = '#c4c9d4'; ctx.lineWidth = 1; for (let i = -20; i <= 20; i += 6) { line(ctx, x + i, y - 36, x + i, y + 4, '#c4c9d4', 1); } for (let j = -34; j <= 4; j += 6) line(ctx, x - 22, y + j, x + 22, y + j, '#c4c9d4', 1);
      ctx.fillStyle = 'rgba(255,120,40,' + (0.25 + 0.45 * g).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(x, y - 16, 12, 0, 7); ctx.fill(); },
    // a white dome with a fan of detection zones; a small figure walks through them
    pir: (ctx, x, y0) => { const t = now(), y = y0 + 8; for (let k = 0; k < 7; k++) { const a0 = -Math.PI + 0.25 + k * 0.38; ctx.fillStyle = k % 2 ? 'rgba(122,92,255,0.10)' : 'rgba(122,92,255,0.22)';
        ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, 46, a0, a0 + 0.38); ctx.closePath(); ctx.fill(); }
      const px = x - 50 + ((t * 30) % 100); ctx.fillStyle = '#555'; ctx.beginPath(); ctx.arc(px, y - 40, 4, 0, 7); ctx.fill(); line(ctx, px, y - 36, px, y - 26, '#555', 3);
      board(ctx, x - 40, y + 4, 80, 24); pins(ctx, x - 8, y + 28, 3); ctx.fillStyle = '#f4f4f0'; ctx.beginPath(); ctx.arc(x, y + 4, 20, Math.PI, 0); ctx.fill(); ctx.strokeStyle = '#bbb'; ctx.lineWidth = 1.5; ctx.stroke();
      for (let k = 1; k < 4; k++) line(ctx, x - 20 + k * 10, y + 4, x - 20 + k * 10, y - 15 + Math.abs(k - 2) * 4, '#ccc', 1); } };
  const NAME = { us:'Ultrasonic distance sensor', th:'Thermistor (NTC)', hall:'Hall-effect sensor', load:'Load cell', gas:'Smoke/gas sensor', pir:'PIR motion sensor' };
  // a 2 × 2 bench of modules wired to a small controller board in the middle
  const bench = (ctx, kinds, y0) => { ctx.fillStyle = BENCH; U.rr(ctx, 10, y0 - 10, 480, 520 - y0, 12); ctx.fill();
    const cells = [[20, y0], [265, y0], [20, y0 + 130], [265, y0 + 130]], cx = 250, cy = y0 + 124;
    cells.forEach(([x, y], i) => { const ex = i % 2 ? x : x + 215; ctx.strokeStyle = WIRE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ex, y + 40); ctx.quadraticCurveTo(cx, y + 40, cx, cy); ctx.stroke(); });
    kinds.forEach((k, i) => { const [x, y] = cells[i]; ctx.fillStyle = '#fff'; U.rr(ctx, x, y, 215, 118, 12); ctx.fill(); ctx.strokeStyle = '#c9bff0'; ctx.lineWidth = 2; ctx.stroke();
      MOD[k](ctx, x + 107, y + 56); txt(ctx, T(NAME[k]), x + 107, y + 111, INK, 14, 'center'); });
    board(ctx, cx - 12, cy - 30, 24, 60, '#2c7a4f'); ctx.fillStyle = '#222'; ctx.fillRect(cx - 7, cy - 12, 14, 22);
    ctx.fillStyle = (now() % 1) < 0.5 ? '#ffd23f' : '#6b5a20'; ctx.beginPath(); ctx.arc(cx, cy + 20, 3, 0, 7); ctx.fill(); };

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: a car backs towards a wall; what goes in the bumper? Four candidate modules below
  const car = (ctx, x, y) => { ctx.fillStyle = '#3a64c8'; U.rr(ctx, x, y - 30, 160, 34, 10); ctx.fill(); U.rr(ctx, x + 30, y - 56, 90, 30, 10); ctx.fill();
    ctx.fillStyle = '#cfe0ff'; ctx.fillRect(x + 40, y - 51, 30, 20); ctx.fillRect(x + 78, y - 51, 32, 20);
    [x + 32, x + 128].forEach(wx => { ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(wx, y + 4, 14, 0, 7); ctx.fill(); ctx.fillStyle = '#999'; ctx.beginPath(); ctx.arc(wx, y + 4, 5, 0, 7); ctx.fill(); }); };
  const r1 = ctx => { const t = now(), cx = 200 + 40 * Math.abs(Math.sin(t * 0.5)), gy = 222;
    line(ctx, 20, gy + 18, 490, gy + 18, '#9aa1b2', 3); ctx.fillStyle = '#b9805a'; ctx.fillRect(40, 130, 26, gy - 112);
    for (let j = 0; j < 5; j++) line(ctx, 40, 140 + j * 20, 66, 140 + j * 20, '#8a5a3c', 1.5);
    car(ctx, cx, gy); ctx.fillStyle = '#fff'; U.rr(ctx, cx - 12, gy - 26, 22, 20, 5); ctx.fill(); ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.stroke(); txt(ctx, '?', cx - 1, gy - 10, VIO, 16, 'center');
    arrow(ctx, cx + 60, gy - 70, cx + 10, gy - 70, SOFT, 2); txt(ctx, T('reversing'), cx + 70, gy - 65, SOFT, 14);
    bench(ctx, ['us', 'th', 'hall', 'load'], 250); };

  // R2: the module faces a wall; the wall sits at the slider's distance and the pulse goes out and back
  const r2 = (ctx, v) => { const t = now(), x0 = 120, W = x0 + 30 + Math.max(0, v) * 260, y = 330;
    // measured trace (fixed): trigger at 0, echo at 4 ms
    const sx = 60, sw = 560, sy = 175, ms = sw / 10; ctx.fillStyle = '#10233f'; U.rr(ctx, sx - 20, 118, sw + 40, 82, 10); ctx.fill();
    for (let k = 0; k <= 10; k++) line(ctx, sx + k * ms, 128, sx + k * ms, sy + 2, 'rgba(255,255,255,0.12)', 1);
    ctx.strokeStyle = '#7fe0a0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx, sy - 34); ctx.lineTo(sx + 8, sy - 34); ctx.lineTo(sx + 8, sy); ctx.lineTo(sx + 4 * ms, sy); ctx.lineTo(sx + 4 * ms, sy - 22); ctx.lineTo(sx + 4 * ms + 8, sy - 22); ctx.lineTo(sx + 4 * ms + 8, sy); ctx.lineTo(sx + sw, sy); ctx.stroke();
    txt(ctx, T('pulse'), sx + 14, 146, '#7fe0a0', 14); txt(ctx, T('echo') + ' 4 ms', sx + 4 * ms + 14, 156, '#ffd27f', 14);
    [0, 5, 10].forEach(k => txt(ctx, k + ' ms', sx + k * ms, sy + 18, '#c9d3e6', 12, 'center'));
    { const u = (t / 2.6) % 1, px = sx + u * sw, py = u * 10 < 8 / ms ? sy - 34 : Math.abs(px - sx - 4 * ms - 4) <= 4 ? sy - 22 : sy; dot(ctx, px, py, 'rgba(200,255,220,.9)', 4); }
    // bench, module, wall
    ctx.fillStyle = BENCH; ctx.fillRect(20, y + 70, 680, 16);
    board(ctx, x0 - 50, y - 30, 30, 90); ctx.fillStyle = CAN; [-14, 14].forEach(d => { ctx.beginPath(); ctx.arc(x0, y + d * 1.4, 16, 0, 7); ctx.fill(); ctx.strokeStyle = '#7d8496'; ctx.lineWidth = 2; ctx.stroke(); });
    ctx.fillStyle = PCB; ctx.fillRect(x0 - 20, y - 40, 14, 100);
    ctx.fillStyle = '#c9cfdc'; ctx.fillRect(W, 230, 26, 170); for (let j = 0; j < 8; j++) line(ctx, W, 240 + j * 20, W + 26, 240 + j * 20, '#9aa1b2', 1.5);
    txt(ctx, T('wall'), W + 13, 222, SOFT, 14, 'center');
    // a wavefront travelling at a fixed screen speed: out (blue), then back (orange)
    const D = W - x0 - 16, sp = 300, s = (t * sp) % (2 * D + 200);
    if (s < D) { ctx.strokeStyle = BLU; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x0 + 16, y, s + 4, -0.5, 0.5); ctx.stroke(); }
    else if (s < 2 * D) { ctx.strokeStyle = ORG; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(W, y, Math.max(4, s - D), Math.PI - 0.5, Math.PI + 0.5); ctx.stroke(); }
    arrow(ctx, x0 + 20, 262, W - 6, 262, BLU, 2); txt(ctx, T('there'), (x0 + W) / 2, 254, BLU, 14, 'center');
    arrow(ctx, W - 6, 278, x0 + 20, 278, ORG, 2); txt(ctx, T('back'), (x0 + W) / 2, 298, ORG, 14, 'center');
    line(ctx, x0 + 16, 440, W, 440, VIO, 2); line(ctx, x0 + 16, 430, x0 + 16, 450, VIO, 2); line(ctx, W, 430, W, 450, VIO, 2);
    txt(ctx, fmt(v) + ' m', (x0 + W) / 2, 470, VIO, 18, 'center'); txt(ctx, T('sound') + ': 340 m/s', 30, 236, INK, 16); };

  // R3: a bike wheel with a magnet; the Hall sensor on the fork blinks each pass; wheel and road move with the slider speed
  const r3 = (ctx, v) => { const t = now(), cx = 230, cy = 330, R = 120, a = t * TAU * Math.max(0, v) / 2 * 0.15;
    const gy = cy + R; line(ctx, 20, gy, 470, gy, '#7d8496', 3);
    ctx.setLineDash([26, 22]); ctx.lineDashOffset = t * Math.max(0, v) * 18; line(ctx, 20, gy + 14, 470, gy + 14, '#b8bfcd', 3); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    ctx.strokeStyle = '#333'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke(); ctx.strokeStyle = '#9aa1b2'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, R - 10, 0, 7); ctx.stroke();
    for (let k = 0; k < 12; k++) line(ctx, cx, cy, cx + (R - 10) * Math.cos(a + k * TAU / 12), cy + (R - 10) * Math.sin(a + k * TAU / 12), '#b8bfcd', 1.5);
    dot(ctx, cx, cy, '#5d6475', 10);
    const ma = a - Math.PI / 2, mx = cx + (R - 26) * Math.cos(ma), my = cy + (R - 26) * Math.sin(ma); ctx.fillStyle = RED; ctx.fillRect(mx - 8, my - 8, 16, 16); txt(ctx, 'N', mx, my + 5, '#fff', 11, 'center');
    // fork (upper right) carrying the sensor beside the magnet's path; its LED blinks as the magnet passes
    const fa = -0.6, fx = Math.cos(fa), fy = Math.sin(fa); line(ctx, cx, cy, cx + (R + 50) * fx, cy + (R + 50) * fy, '#5d6475', 6);
    const hx = cx + (R - 26) * fx - 10 * fy, hy = cy + (R - 26) * fy + 10 * fx, near = Math.cos(ma - fa) > 0.97;
    ctx.fillStyle = '#222'; ctx.fillRect(hx - 8, hy - 8, 16, 16); ctx.fillStyle = near ? '#ffd23f' : '#6b5a20'; ctx.beginPath(); ctx.arc(hx + 18, hy + 10, 6, 0, 7); ctx.fill();
    line(ctx, hx + 8, hy, 520, 262, WIRE, 2);
    txt(ctx, T('magnet'), mx - 12, my - 16, RED, 14, 'right'); txt(ctx, T('Hall-effect sensor'), 330, 190, INK, 14); line(ctx, 360, 196, hx + 4, hy - 10, SOFT, 1);
    txt(ctx, T('circumference') + ' = 2 m', cx, gy + 44, VIO, 16, 'center');
    // controller counter (given data) and the recorded pulse train
    ctx.fillStyle = '#10233f'; U.rr(ctx, 520, 220, 170, 84, 10); ctx.fill(); txt(ctx, T('pulses') + ': 12', 536, 252, '#7fe0a0', 18); txt(ctx, T('time') + ': 3 s', 536, 286, '#7fe0a0', 18);
    const px = 520, pw = 400, py = 400; line(ctx, px, py, px + pw, py, SOFT, 2);
    for (let k = 0; k < 12; k++) { const xx = px + (k + 0.5) * pw / 12; ctx.strokeStyle = '#2c7a4f'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xx - 5, py); ctx.lineTo(xx - 5, py - 34); ctx.lineTo(xx + 5, py - 34); ctx.lineTo(xx + 5, py); ctx.stroke(); }
    [0, 1, 2, 3].forEach(s => txt(ctx, s + ' s', px + s * pw / 3, py + 22, SOFT, 13, 'center'));
    { const cxr = px + ((t / 3) % 1) * pw; line(ctx, cxr, py - 46, cxr, py + 4, 'rgba(122,92,255,.6)', 2); }
    txt(ctx, fmt(v) + ' m/s', 720, 470, VIO, 20, 'center'); };

  // R4: 5 V divider, 10 kΩ on top, a hot thermistor below; the voltmeter needle follows the slider
  const resistor = (ctx, x, y0, y1, therm) => { const h = y1 - y0; line(ctx, x, y0, x, y0 + h * 0.2, INK, 3); line(ctx, x, y1 - h * 0.2, x, y1, INK, 3);
    ctx.fillStyle = '#fff'; ctx.fillRect(x - 14, y0 + h * 0.2, 28, h * 0.6); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(x - 14, y0 + h * 0.2, 28, h * 0.6);
    if (therm) { line(ctx, x - 26, y1 - h * 0.15, x + 22, y0 + h * 0.15, INK, 2); line(ctx, x - 26, y1 - h * 0.15, x - 38, y1 - h * 0.15, INK, 2); } };
  const r4 = (ctx, v) => { const t = now(), xb = 90, xr = 300, yt = 220, yb = 470, ym = 345;
    // wires
    line(ctx, xb, yt, xr, yt, INK, 3); line(ctx, xb, yb, xr, yb, INK, 3); line(ctx, xb, yt, xb, 315, INK, 3); line(ctx, xb, 375, xb, yb, INK, 3);
    // cell
    line(ctx, xb - 22, 330, xb + 22, 330, INK, 3); line(ctx, xb - 12, 342, xb + 12, 342, INK, 5); line(ctx, xb - 22, 354, xb + 22, 354, INK, 3); line(ctx, xb - 12, 366, xb + 12, 366, INK, 5);
    line(ctx, xb, 315, xb, 330, INK, 3); line(ctx, xb, 366, xb, 375, INK, 3); txt(ctx, '5 V', xb - 34, 352, INK, 18, 'right');
    resistor(ctx, xr, yt, ym); resistor(ctx, xr, ym, yb, true); dot(ctx, xr, ym, INK, 6);
    txt(ctx, '10 kΩ', xr + 26, (yt + ym) / 2 + 6, INK, 18); txt(ctx, '2.5 kΩ', xr - 60, (ym + yb) / 2 + 6, INK, 18, 'right');
    txt(ctx, T('Thermistor (NTC)'), xr - 60, (ym + yb) / 2 + 28, SOFT, 13, 'right');
    // heat waves under the thermistor
    for (let k = 0; k < 3; k++) { const yy = yb - 10 - ((t * 18 + k * 9) % 28); ctx.strokeStyle = '#e8743c'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xr + 26 + k * 14, yy + 8); ctx.quadraticCurveTo(xr + 32 + k * 14, yy, xr + 26 + k * 14, yy - 8); ctx.stroke(); }
    txt(ctx, T('hot'), xr + 76, yb - 18, '#e8743c', 15);
    // voltmeter across the thermistor
    const mx = 560, my = 400; line(ctx, xr, ym, mx, ym, INK, 2); line(ctx, mx, ym, mx, my - 56, INK, 2); line(ctx, xr, yb, mx, yb, INK, 2); line(ctx, mx, yb, mx, my + 56, INK, 2);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(mx, my, 56, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(mx, my + 10, 40, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    for (let k = 0; k <= 5; k++) { const an = Math.PI * 1.15 + k / 5 * Math.PI * 0.7; line(ctx, mx + 36 * Math.cos(an), my + 10 + 36 * Math.sin(an), mx + 44 * Math.cos(an), my + 10 + 44 * Math.sin(an), SOFT, 2);
      txt(ctx, String(k), mx + 52 * Math.cos(an), my + 14 + 52 * Math.sin(an), SOFT, 11, 'center'); }
    const an = Math.PI * 1.15 + Math.max(0, Math.min(5, v)) / 5 * Math.PI * 0.7; line(ctx, mx, my + 10, mx + 40 * Math.cos(an), my + 10 + 40 * Math.sin(an), RED, 3); dot(ctx, mx, my + 10, INK, 4);
    txt(ctx, 'V', mx, my + 38, INK, 18, 'center'); txt(ctx, fmt(v) + ' V', mx + 80, my + 8, VIO, 20); };

  // R5: smoke rises from a pan towards a ceiling alarm whose sensor is unknown; four candidate modules below
  const r5 = ctx => { const t = now(); ctx.fillStyle = '#f1ece2'; ctx.fillRect(20, 118, 470, 112); line(ctx, 20, 122, 490, 122, '#9aa1b2', 4);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(330, 132, 36, 12, 0, 0, Math.PI); ctx.fill(); ctx.strokeStyle = '#9aa1b2'; ctx.lineWidth = 2; ctx.stroke(); txt(ctx, '?', 330, 140, VIO, 16, 'center');
    ctx.fillStyle = '#7d8496'; ctx.fillRect(60, 214, 150, 12); ctx.fillStyle = '#333'; U.rr(ctx, 90, 196, 90, 18, 6); ctx.fill(); line(ctx, 180, 204, 230, 200, '#333', 5);
    for (let k = 0; k < 6; k++) { const f = (t * 0.25 + k / 6) % 1, sx = 135 + f * 150 + 12 * Math.sin(t * 2 + k), sy = 190 - f * 60; ctx.fillStyle = 'rgba(110,110,120,' + (0.45 * (1 - f)).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(sx, sy, 8 + f * 14, 0, 7); ctx.fill(); }
    txt(ctx, T('kitchen ceiling'), 380, 170, SOFT, 14, 'center');
    bench(ctx, ['pir', 'gas', 'hall', 'load'], 250); };

  // R6: a load cell under a weighing pan; the block's size and the beam's bend follow the slider; the meter shows the measured 30 mV
  const r6 = (ctx, v) => { const m = Math.max(0, v), bend = m * 1.2, x0 = 150, x1 = 470, y = 360;
    ctx.fillStyle = BENCH; ctx.fillRect(40, 420, 660, 16); ctx.fillStyle = '#7d8496'; ctx.fillRect(x0 - 60, y - 30, 60, 90);
    ctx.strokeStyle = '#b8bfcd'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(x0, y); ctx.quadraticCurveTo((x0 + x1) / 2, y, x1, y + bend); ctx.stroke();
    ctx.strokeStyle = WIRE; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 12; i++) ctx.lineTo(x0 + 70 + i * 6, y + (i % 2 ? -7 : 7)); ctx.stroke();
    txt(ctx, T('strain gauge'), x0 + 106, y + 38, SOFT, 13, 'center');
    line(ctx, x1 - 20, y - 12 + bend, x1 - 20, y - 50 + bend, '#7d8496', 6); ctx.fillStyle = '#9aa1b2'; U.rr(ctx, x1 - 110, y - 60 + bend, 180, 10, 4); ctx.fill();
    const s = 20 + Math.sqrt(m) * 13; ctx.fillStyle = '#8a5a2b'; ctx.fillRect(x1 - 20 - s / 2, y - 60 + bend - s, s, s); ctx.strokeStyle = '#5e3c1c'; ctx.lineWidth = 2; ctx.strokeRect(x1 - 20 - s / 2, y - 60 + bend - s, s, s);
    txt(ctx, fmt(v) + ' kg', x1 - 20, y - 70 + bend - s, VIO, 18, 'center');
    // wires to the meter showing the measured output
    ctx.strokeStyle = WIRE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + 110, y + 14); ctx.quadraticCurveTo(x0 + 200, 470, 580, 410); ctx.stroke();
    { const t = now(); for (let k = 0; k < 4; k++) { const u = (t * 0.35 + k / 4) % 1, q = 1 - u, wx = q * q * (x0 + 110) + 2 * q * u * (x0 + 200) + u * u * 580, wy = q * q * (y + 14) + 2 * q * u * 470 + u * u * 410; dot(ctx, wx, wy, ORG, 4.5); } }
    ctx.fillStyle = '#10233f'; U.rr(ctx, 560, 300, 140, 110, 10); ctx.fill(); txt(ctx, T('output'), 630, 330, '#c9d3e6', 14, 'center'); txt(ctx, '30 mV', 630, 378, '#7fe0a0', 30, 'center');
    txt(ctx, '2 mV ' + T('per kg'), 630, 470, INK, 18, 'center'); };

  /* ================= H65 · Sensors ================= */
  G('w-chip')('H65', 'hssensor', '📡', 'Sensor Lab', 'How Sensors Turn the World into Signals',
    'A <b>sensor</b> turns a physical quantity into an electrical signal a controller can read. An <b>ultrasonic</b> sensor times an echo: distance = speed of sound × time ÷ 2, because the sound goes <b>there and back</b>. A <b>Hall-effect</b> sensor gives a pulse each time a magnet passes, so pulses × circumference ÷ time gives a wheel\'s speed. A <b>thermistor</b> changes resistance with temperature (NTC: less resistance when hot); in a <b>voltage divider</b> its share of the supply is V = V_s × R_th ÷ (R_fixed + R_th). A <b>load cell</b> bends a little under a weight and gives a few millivolts per kilogram. Smoke/gas sensors and <b>PIR</b> motion sensors complete the toolkit.',
    'd = v t ÷ 2 (v = 340 m/s in air)      speed = pulses × circumference ÷ time      V_out = V_s × R₂ ÷ (R₁ + R₂)      mass = output ÷ sensitivity',
    'Echo: multiply speed by time, then halve it. Wheel: each pulse is one turn, so distance = pulses × circumference. Divider: the thermistor gets its fraction R_th ÷ (R_top + R_th) of the supply. Load cell: divide the millivolts by the millivolts per kilogram.',
    'Clap your hands about 50 m from a big flat wall and listen for the echo: it comes back after about 0.3 s, because the sound travels 100 m there and back at 340 m/s.',
    [ chp('Parking sensor', 'A car\'s bumper must warn the driver when it is getting <b>close to a wall</b> while reversing. Which sensor does the job?', ['Ultrasonic distance sensor', 'Thermistor (NTC)', 'Hall-effect sensor', 'Load cell'], 1,
        'An ultrasonic sensor sends a short burst of sound and times its echo, so it measures the gap to the wall. A thermistor senses temperature, a Hall sensor senses a magnet and a load cell senses force.', r1),
      pic('Echo distance', 'The ultrasonic sensor hears the echo <b>4 ms</b> after its pulse. Sound travels at <b>340 m/s</b>. Set the distance to the wall.', 0.68, [0, 2, 0.01, 'distance (m)'],
        'In 0.004 s sound goes 340 × 0.004 = 1.36 m, but that is there and back, so the wall is 1.36 ÷ 2 = 0.68 m away.', r2),
      pic('Wheel speed', 'A Hall sensor gives <b>one pulse per turn</b> of a bike wheel of circumference <b>2 m</b>. It counts <b>12 pulses</b> in <b>3 s</b>. Set the bike\'s speed.', 8, [0, 20, 0.5, 'speed (m/s)'],
        '12 turns × 2 m = 24 m travelled in 3 s, so the speed is 24 ÷ 3 = 8 m/s (about 29 km/h).', r3),
      pic('Hot thermistor', 'A <b>5 V</b> divider has a fixed <b>10 kΩ</b> resistor on top and an NTC thermistor below. When hot the thermistor is <b>2.5 kΩ</b>. Set the voltage across the thermistor.', 1, [0, 5, 0.1, 'voltage across thermistor (V)'],
        'V = 5 × 2.5 ÷ (10 + 2.5) = 5 × 2.5 ÷ 12.5 = 1.0 V. The other 4.0 V is across the 10 kΩ resistor; as it heats, the thermistor\'s share falls.', r4),
      chp('Smoke alarm', 'A kitchen ceiling alarm must sound when <b>smoke</b> fills the air, even if nobody is in the room. Which sensor goes inside?', ['PIR motion sensor', 'Smoke/gas sensor', 'Hall-effect sensor', 'Load cell'], 2,
        'A smoke/gas sensor reacts to particles or gases in the air. A PIR sensor only notices warm bodies moving, a Hall sensor needs a magnet and a load cell needs a weight.', r5),
      pic('Weighing scale', 'A load cell gives <b>2 mV per kg</b> of mass on its pan. The meter reads <b>30 mV</b>. Set the mass on the pan.', 15, [0, 40, 0.5, 'mass (kg)'],
        'mass = 30 mV ÷ 2 mV per kg = 15 kg. The output grows in proportion to the force that bends the beam.', r6) ]);
})();
