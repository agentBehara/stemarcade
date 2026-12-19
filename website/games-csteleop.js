/* ================= HIGH SCHOOL · Real world · Career Case File: Remote Surgery Link (syllabus topic H166) =================
   The student is an engineer on a long-distance robot-surgery team. Clean, original diagrams only: an abstract map with a
   fibre cable across an ocean, a surgeon console and a robot arm over a training pad, a delay "budget" chain, a ruler with
   the tool tip, a geostationary satellite above the Earth's curve, a force-feedback link and a safety checklist.
   No blood, wounds, gore, product or robot brand names, and no medical advice. Respectful about the real 2001 case
   (surgeons in New York operated on a patient in Strasbourg, France, over a fibre link).
   Eight rounds: one-way fibre delay, round trip, the rest of the delay budget, why delay is risky, how far behind the
   picture is, a satellite route, force feedback gain, and safeguards. Real World → Medical Devices. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, BLU } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Medicine · Case File: Remote Surgery Link';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mod = (x, m) => ((x % m) + m) % m;
  const DARK = '#5d6475', STEEL = '#8b93a8', STEEL2 = '#c3c9d6', EDGE = '#d4cfe6', PAD = '#cfe8d6', PADE = '#8fbf9f', FORCE = '#d0622f', MOVE = '#7b5cff', HANDC = '#3a7bd5', LINK = '#b3aad6', SEA = '#d6ecf7', LAND = '#dcebd3', LANDE = '#a9c79c';
  // a word (already translated), shrunk to fit maxW
  const word = (ctx, s, x, y, col = SOFT, size = 15, maxW = 140, align = 'left') => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(9, Math.floor(size * maxW / w)) : size, align); };
  const panel = (ctx, x, y, w, h, r = 14, fill = 'rgba(255,255,255,.88)') => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, r); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3, hd = 12) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return;
    const h = Math.min(hd, L * 0.7); line(ctx, x0, y0, x1 - h * 0.6 * Math.cos(a), y1 - h * 0.6 * Math.sin(a), col, lw);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // a dashed link whose dashes drift along it at one calm speed (neutral motion, the same for every value)
  const flowLine = (ctx, x0, y0, x1, y1, col, lw = 3, sp = 22) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash([9, 7]); ctx.lineDashOffset = -now() * sp;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); };
  // small pulses travelling along a straight segment (k = 0 → 1), evenly spaced, calm speed
  const pulses = (ctx, x0, y0, x1, y1, col, n = 3, per = 4, R = 5, ph = 0) => { for (let i = 0; i < n; i++) { const k = mod(now() / per + i / n + ph, 1); dot(ctx, x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, col, R); } };
  // a foam training pad (rounded slab with a few pore dots)
  const pad = (ctx, x, y, w, h) => { ctx.fillStyle = PAD; U.rr(ctx, x, y, w, h, 8); ctx.fill(); ctx.strokeStyle = PADE; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(80,140,100,.25)'; for (let k = 0; k < Math.floor(w / 14); k++) { const px = x + 8 + mod(k * 37, w - 16), py = y + 6 + mod(k * 23, Math.max(4, h - 12)); ctx.beginPath(); ctx.arc(px, py, 1.8, 0, TAU); ctx.fill(); } };
  // a straight instrument from (x0, y0) to its small jaws at (x1, y1)
  const instrument = (ctx, x0, y0, x1, y1, col = STEEL) => { const a = Math.atan2(y1 - y0, x1 - x0);
    line(ctx, x0, y0, x1, y1, col, 6); line(ctx, x0, y0, x1, y1, STEEL2, 2);
    ctx.save(); ctx.translate(x1, y1); ctx.rotate(a); ctx.fillStyle = DARK; ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(14, -6); ctx.lineTo(14, -1); ctx.lineTo(0, 0); ctx.moveTo(0, 0); ctx.lineTo(14, 1); ctx.lineTo(14, 6); ctx.lineTo(0, 4); ctx.fill(); ctx.restore(); };
  // the surgeon console: a viewer with a slow scan line and a hand controller in front
  const consoleBox = (ctx, x, y, w = 170, h = 150, ctrl = true) => { const t = now();
    ctx.fillStyle = '#e4e8f1'; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    const sx = x + 22, sw = w - 44, sh = 52; ctx.fillStyle = '#2d3550'; U.rr(ctx, sx, y + 16, sw, sh, 10); ctx.fill();
    const ly = y + 20 + mod(t * 12, sh - 8); line(ctx, sx + 6, ly, sx + sw - 6, ly, 'rgba(160,190,255,.45)', 2);
    // a tiny picture of a pad and tool on the viewer
    ctx.fillStyle = 'rgba(143,191,159,.8)'; U.rr(ctx, sx + 14, y + 52, sw - 28, 10, 4); ctx.fill(); line(ctx, sx + sw / 2 - 18, y + 26, sx + sw / 2 + 2, y + 50, STEEL2, 3);
    // the hand controller: a grip on a short stem
    if (!ctrl) return; const gx = x + w / 2, gy = y + h - 40; ctx.fillStyle = '#c9cfdb'; U.rr(ctx, gx - 40, gy + 22, 80, 12, 5); ctx.fill(); line(ctx, gx, gy + 22, gx, gy + 4, DARK, 4);
    ctx.fillStyle = '#6a7390'; U.rr(ctx, gx - 15, gy - 10, 30, 18, 7); ctx.fill(); };
  // a robot arm on a base, reaching down to a tool tip above a training pad
  const robotArm = (ctx, bx, by, tipX, tipY) => { const t = now();
    ctx.fillStyle = '#c9cfdb'; U.rr(ctx, bx - 28, by - 14, 56, 30, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    const jx = bx, jy = by - 130, kx = tipX + 40, ky = tipY - 100;
    line(ctx, bx, by - 14, jx, jy, '#9aa3b8', 14); line(ctx, jx, jy, kx, ky, '#9aa3b8', 12); circ(ctx, jx, jy, 11, '#fff', DARK, 2.5); circ(ctx, kx, ky, 9, '#fff', DARK, 2.5);
    circ(ctx, jx, jy, 4, 0.5 + 0.5 * Math.sin(t * 1.5) > 0.5 ? '#7fd1a0' : '#b8e6c8');
    instrument(ctx, kx, ky, tipX, tipY); };
  // a time axis in milliseconds with a bar for the slider value (the bar's dashes drift calmly, the same for every value)
  const timeAxis = (ctx, x, y, w, max, every, v, col = MOVE) => { const t = now();
    line(ctx, x, y, x + w, y, DARK, 2);
    for (let m = 0; m <= max + 1e-9; m += every) { const px = x + m / max * w; line(ctx, px, y - 6, px, y + 6, DARK, 1.6); txt(ctx, String(m), px, y + 24, SOFT, 13, 'center'); }
    txt(ctx, 'ms', x + w + 14, y + 5, SOFT, 14);
    const L = clamp(v, 0, max) / max * w; if (L > 1) { ctx.fillStyle = 'rgba(123,92,255,.22)'; U.rr(ctx, x, y - 26, L, 18, 6); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.rect(x, y - 26, L, 18); ctx.clip(); ctx.strokeStyle = 'rgba(123,92,255,.35)'; ctx.lineWidth = 6;
      for (let k = -2; k < L / 18 + 2; k++) { const sx = x + k * 18 + mod(t * 10, 18); ctx.beginPath(); ctx.moveTo(sx, y - 8); ctx.lineTo(sx + 12, y - 26); ctx.stroke(); } ctx.restore();
      ctx.strokeStyle = col; ctx.lineWidth = 2; U.rr(ctx, x, y - 26, L, 18, 6); ctx.stroke(); } };
  // a small clock face whose hand turns slowly (a reminder that the picture is about time)
  const clock = (ctx, cx, cy, R = 26) => { const t = now(); circ(ctx, cx, cy, R, '#fff', DARK, 3);
    for (let k = 0; k < 12; k++) { const a = k * TAU / 12; line(ctx, cx + (R - 7) * Math.cos(a), cy + (R - 7) * Math.sin(a), cx + (R - 3) * Math.cos(a), cy + (R - 3) * Math.sin(a), DARK, 1.6); }
    const a = -Math.PI / 2 + t * 0.6; line(ctx, cx, cy, cx + (R - 8) * Math.cos(a), cy + (R - 8) * Math.sin(a), FORCE, 2.5); dot(ctx, cx, cy, DARK, 3); };

  /* ---- R1: an abstract map: two coasts, an ocean, a fibre cable between the two cities with light pulses ---- */
  const CABLE = [[150, 312], [330, 380], [560, 360], [790, 292]];   // a cubic curve under the ocean
  const bez = k => { const [a, b, c, d] = CABLE, u = 1 - k; return [0, 1].map(j => u * u * u * a[j] + 3 * u * u * k * b[j] + 3 * u * k * k * c[j] + k * k * k * d[j]); };
  const coast = (ctx, pts) => { ctx.fillStyle = LAND; ctx.strokeStyle = LANDE; ctx.lineWidth = 2; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill(); ctx.stroke(); };
  const r1 = (ctx, v) => { const t = now();
    ctx.fillStyle = SEA; U.rr(ctx, 30, 200, 900, 220, 18); ctx.fill();
    // gentle wave lines drifting across the ocean
    ctx.strokeStyle = 'rgba(90,150,190,.35)'; ctx.lineWidth = 2; for (let r = 0; r < 3; r++) { const y = 240 + r * 50; ctx.beginPath(); for (let x = 260; x <= 660; x += 8) { const yy = y + 4 * Math.sin(x * 0.05 - t * 1.1 + r); x === 260 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); }
    coast(ctx, [[30, 200], [210, 200], [240, 250], [205, 300], [225, 360], [180, 420], [30, 420]]);
    coast(ctx, [[930, 200], [700, 200], [670, 240], [705, 280], [680, 330], [720, 380], [700, 420], [930, 420]]);
    // the cable and light pulses running from New York towards Strasbourg (calm, the same for every value)
    ctx.strokeStyle = '#6a7390'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(...CABLE[0]); ctx.bezierCurveTo(...CABLE[1], ...CABLE[2], ...CABLE[3]); ctx.stroke();
    for (let i = 0; i < 4; i++) { const [px, py] = bez(mod(t / 6 + i / 4, 1)); circ(ctx, px, py, 6, 'rgba(255,214,102,.95)', '#d9a400', 1.5); }
    circ(ctx, 150, 312, 9, '#fff', DARK, 3); circ(ctx, 790, 292, 9, '#fff', DARK, 3);
    word(ctx, T('New York'), 120, 290, INK, 16, 170, 'center'); word(ctx, T('Strasbourg'), 820, 270, INK, 16, 170, 'center');
    word(ctx, T('fibre-optic cable'), 450, 408, SOFT, 15, 220, 'center');
    txt(ctx, '≈ 6200 km', 450, 330, INK, 17, 'center');
    // speed of light in the glass (given)
    panel(ctx, 270, 116, 300, 62, 12); word(ctx, T('light in glass fibre'), 420, 140, SOFT, 14, 270, 'center'); txt(ctx, '200 000 km/s', 420, 166, INK, 17, 'center');
    timeAxis(ctx, 90, 474, 720, 100, 10, v); };

  /* ---- R2: console in New York, robot in Strasbourg; commands go one way, the video comes back the other ---- */
  const r2 = (ctx, v) => {
    consoleBox(ctx, 40, 196); word(ctx, T('New York'), 125, 372, INK, 16, 170, 'center');
    pad(ctx, 690, 352, 220, 24); robotArm(ctx, 660, 376, 790, 344); word(ctx, T('Strasbourg'), 800, 404, INK, 16, 170, 'center');
    // hand movements →, video ← ; each trip is the given one-way delay
    flowLine(ctx, 214, 236, 600, 236, LINK, 3); pulses(ctx, 214, 236, 600, 236, HANDC, 3, 5); arrow(ctx, 590, 236, 616, 236, HANDC, 3);
    flowLine(ctx, 600, 300, 214, 300, LINK, 3); pulses(ctx, 600, 300, 214, 300, '#d9a400', 3, 5, 5, 0.17); arrow(ctx, 224, 300, 198, 300, '#d9a400', 3);
    word(ctx, T('hand movements'), 407, 226, HANDC, 15, 300, 'center'); word(ctx, T('video'), 407, 326, '#a07a00', 15, 300, 'center');
    txt(ctx, '31 ms', 407, 256, INK, 15, 'center'); txt(ctx, '31 ms', 407, 290, INK, 15, 'center');
    timeAxis(ctx, 90, 474, 720, 200, 20, v); };

  /* ---- R3: the delay budget as a chain: camera → video coding → fibre travel → robot; a dot runs along it ---- */
  const r3 = (ctx, v) => { const t = now(), Y = 250, xs = [100, 300, 520, 740], W = 170;
    const names = [T('camera'), T('video coding'), T('fibre travel'), T('robot electronics')];
    xs.forEach((x, i) => { panel(ctx, x - W / 2, Y - 40, W, 80, 14, i === 2 ? '#eef6fb' : '#fff'); word(ctx, names[i], x, Y - 10, INK, 15, W - 16, 'center');
      txt(ctx, i === 2 ? '62 ms' : '?', x, Y + 24, i === 2 ? INK : SOFT, i === 2 ? 17 : 22, 'center');
      if (i < 3) arrow(ctx, x + W / 2 + 4, Y, xs[i + 1] - W / 2 - 4, Y, LINK, 3, 10); });
    // one signal dot travels slowly along the chain and loops (the same for every value)
    const k = mod(t / 8, 1), px = xs[0] - W / 2 + 10 + k * (xs[3] - xs[0] + W - 20); line(ctx, xs[0] - W / 2 + 10, Y + 50, xs[3] + W / 2 - 10, Y + 50, '#ece8f6', 2); dot(ctx, px, Y + 50, '#d9a400', 6);
    // the measured total (given)
    clock(ctx, 330, 360); word(ctx, T('measured lag'), 370, 356, SOFT, 15, 240); txt(ctx, '155 ms', 370, 380, INK, 18);
    timeAxis(ctx, 90, 474, 720, 160, 20, v); };

  /* ---- option boxes on the right that shrink (20 → 17 px) and then wrap onto two lines, so every language fits ---- */
  const optText = (ctx, s, x, y, w, col) => { ctx.save(); let n = 20;
    for (; n >= 17; n--) { ctx.font = FONT(n); if (ctx.measureText(s).width <= w) break; }
    if (n >= 17) { ctx.restore(); txt(ctx, s, x, y + 45, col, n); return; }
    const ws = s.split(' '); let best = null;
    for (n = 17; n >= 11 && !best; n--) { ctx.font = FONT(n); let pick = null;
      for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (!pick || m < pick[2]) pick = [a, b, m]; }
      if (pick && pick[2] <= w) best = [pick[0], pick[1], n]; else if (!pick && ctx.measureText(s).width <= w) best = [s, '', n]; }
    if (!best) { ctx.font = FONT(11); best = [s, '', 11]; }
    ctx.restore(); if (best[1]) { txt(ctx, best[0], x, y + 32, col, best[2]); txt(ctx, best[1], x, y + 32 + best[2] + 6, col, best[2]); } else txt(ctx, best[0], x, y + 45, col, best[2]); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, col = on ? '#fff' : INK; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 45, col, 20); optText(ctx, T(o), 572, y, 340, col); }); };
    return r; };

  /* ---- R4: the link in a panel on the left, with the measured lag (neutral; it does not act out any option) ---- */
  const r4 = ctx => {
    panel(ctx, 24, 104, 476, 400);
    consoleBox(ctx, 48, 150, 150, 140); word(ctx, T('surgeon\'s console'), 123, 316, SOFT, 14, 170, 'center');
    pad(ctx, 330, 420, 150, 22); robotArm(ctx, 320, 442, 410, 414); word(ctx, T('patient\'s room'), 400, 476, SOFT, 14, 170, 'center');
    flowLine(ctx, 198, 210, 300, 210, LINK, 3); flowLine(ctx, 300, 210, 300, 290, LINK, 3); pulses(ctx, 198, 210, 300, 210, HANDC, 2, 4);
    clock(ctx, 400, 190, 30); txt(ctx, '155 ms', 400, 248, INK, 17, 'center'); };

  /* ---- R5: a ruler in millimetres; the real tool tip glides along, the tip shown on screen is drawn v mm behind it ---- */
  const r5 = (ctx, v) => { const t = now(), x0 = 80, mm = 15, Y = 380, per = 10;
    // ruler 0–40 mm
    ctx.fillStyle = '#fbf6e4'; U.rr(ctx, x0 - 20, Y, 40 * mm + 40, 56, 8); ctx.fill(); ctx.strokeStyle = '#c9bb86'; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k <= 40; k++) { const px = x0 + k * mm, big5 = k % 5 === 0; line(ctx, px, Y, px, Y + (big5 ? 20 : 11), DARK, big5 ? 2 : 1.2); if (k % 10 === 0) txt(ctx, String(k), px, Y + 40, SOFT, 13, 'center'); }
    txt(ctx, 'mm', x0 + 40 * mm + 30, Y + 40, SOFT, 13);
    pad(ctx, x0 - 20, Y - 30, 40 * mm + 40, 24);
    // the tool glides slowly to the right (slow motion, the same for every value) and fades at the ends of its loop
    const f = mod(t / per + 0.45, 1), p = 14 + 22 * f, a = Math.min(1, f / 0.08, (1 - f) / 0.08), tip = x0 + p * mm, gx = tip - clamp(v, 0, 10) * mm;
    ctx.save(); ctx.globalAlpha = Math.max(0.15, a);
    // the tip on screen: a ghost outline v mm behind
    ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = MOVE; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(gx - 70, Y - 150); ctx.lineTo(gx, Y - 34); ctx.stroke(); ctx.restore(); circ(ctx, gx, Y - 34, 6, '#fff', MOVE, 2.5);
    instrument(ctx, tip - 70, Y - 150, tip, Y - 40); dot(ctx, tip + 4, Y - 33, DARK, 4);
    ctx.restore();
    line(ctx, 400, 140, 440, 140, STEEL, 6); word(ctx, T('real tool tip'), 452, 146, INK, 15, 220);
    ctx.save(); ctx.setLineDash([6, 5]); line(ctx, 400, 180, 440, 180, MOVE, 3); ctx.restore(); word(ctx, T('tip on screen'), 452, 186, MOVE, 15, 220);
    // given: hand speed and picture delay
    panel(ctx, 60, 120, 300, 90, 12); arrow(ctx, 80, 150, 150, 150, HANDC, 4); txt(ctx, '2 cm/s', 162, 156, HANDC, 17);
    clock(ctx, 100, 186, 16); txt(ctx, '0.15 s', 162, 194, INK, 17); };

  /* ---- R6: a geostationary satellite high above the Earth's curve; the signal goes up and comes down ---- */
  const r6 = (ctx, v) => { const t = now(), SX = 480, SY = 150, A = [180, 404], B = [780, 404];
    // the Earth's curve
    ctx.fillStyle = '#d8eef8'; ctx.beginPath(); ctx.arc(480, 1500, 1110, 0, TAU); ctx.fill(); ctx.strokeStyle = '#8fbfd6'; ctx.lineWidth = 3; ctx.stroke();
    // ground dishes
    [A, B].forEach(([x, y], i) => { ctx.save(); ctx.translate(x, y); ctx.rotate(i ? -0.5 : 0.5); ctx.fillStyle = '#fff'; ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, -6, 16, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.stroke(); line(ctx, 0, -6, 0, -24, DARK, 2); ctx.restore(); line(ctx, x, y, x, y + 14, DARK, 4); });
    word(ctx, T('New York'), A[0], A[1] + 38, INK, 15, 170, 'center'); word(ctx, T('Strasbourg'), B[0], B[1] + 38, INK, 15, 170, 'center');
    // beams with pulses: up from New York, down to Strasbourg (calm, the same for every value)
    flowLine(ctx, A[0], A[1] - 26, SX, SY + 10, LINK, 2.5); flowLine(ctx, SX, SY + 10, B[0], B[1] - 26, LINK, 2.5);
    pulses(ctx, A[0], A[1] - 26, SX, SY + 10, '#d9a400', 2, 5); pulses(ctx, SX, SY + 10, B[0], B[1] - 26, '#d9a400', 2, 5, 5, 0.25);
    // the satellite: body and solar panels that tilt gently
    const tilt = 0.08 * Math.sin(t * 0.7); ctx.save(); ctx.translate(SX, SY); ctx.rotate(tilt);
    ctx.fillStyle = '#7f9fd9'; [-1, 1].forEach(s => { ctx.fillRect(s > 0 ? 22 : -72, -10, 50, 20); }); ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; [-1, 1].forEach(s => ctx.strokeRect(s > 0 ? 22 : -72, -10, 50, 20));
    ctx.fillStyle = '#e4e8f1'; U.rr(ctx, -18, -16, 36, 32, 6); ctx.fill(); ctx.stroke(); ctx.restore();
    word(ctx, T('geostationary satellite'), SX, SY - 30, SOFT, 15, 280, 'center');
    // height (given)
    const hx = 640, gy = 1500 - Math.sqrt(1110 * 1110 - 160 * 160); line(ctx, hx, SY, hx, gy, SOFT, 1.6); line(ctx, hx - 7, SY, hx + 7, SY, SOFT, 1.6); line(ctx, hx - 7, gy, hx + 7, gy, SOFT, 1.6); line(ctx, SX + 74, SY, hx, SY, '#d6d1ea', 1.4);
    txt(ctx, '36 000 km', hx + 12, 258, INK, 16); panel(ctx, 60, 120, 230, 64, 12); word(ctx, T('radio waves'), 175, 145, SOFT, 14, 200, 'center'); txt(ctx, '300 000 km/s', 175, 170, INK, 17, 'center');
    timeAxis(ctx, 90, 486, 720, 500, 50, v); };

  /* ---- R7: force feedback: the tool presses on a pad (0.5 N, given), the controller pushes back on the hand (slider) ---- */
  const r7 = (ctx, v) => { const t = now(), NPX = 30, LY = 230;
    consoleBox(ctx, 40, 170, 170, 110, false); word(ctx, T('surgeon\'s console'), 125, 304, SOFT, 15, 190, 'center');
    // the hand controller on its own stand; the push back on the hand is the slider value, 30 px per newton
    const gx = 300, gy = 430; ctx.fillStyle = '#c9cfdb'; U.rr(ctx, gx - 50, gy + 30, 100, 14, 5); ctx.fill(); line(ctx, gx, gy + 30, gx, gy + 6, DARK, 5);
    ctx.fillStyle = '#6a7390'; U.rr(ctx, gx - 18, gy - 10, 36, 20, 8); ctx.fill(); line(ctx, 210, 250, gx - 20, gy - 4, '#d6d1ea', 2);
    const L = clamp(v, 0, 5) * NPX; if (L > 2) arrow(ctx, gx, gy - 12, gx, gy - 12 - L, FORCE, 5); else dot(ctx, gx, gy - 14, FORCE, 4);
    word(ctx, T('push on the hand'), gx, gy + 68, FORCE, 15, 220, 'center');
    // robot side
    pad(ctx, 640, 420, 230, 24); robotArm(ctx, 620, 444, 760, 418); word(ctx, T('robot side'), 740, 478, SOFT, 15, 200, 'center');
    arrow(ctx, 766, 398, 766, 418, FORCE, 4, 10); txt(ctx, '0.5 N', 782, 404, FORCE, 16);
    // the sensor signal travels back through the amplifier (calm dashes, the same for every value)
    flowLine(ctx, 620, LY, 620, 300, LINK, 3); flowLine(ctx, 620, LY, 470, LY, LINK, 3); flowLine(ctx, 370, LY, 210, LY, LINK, 3);
    pulses(ctx, 620, LY, 470, LY, '#d9a400', 2, 4); pulses(ctx, 370, LY, 210, LY, '#d9a400', 2, 4, 5, 0.3);
    circ(ctx, 420, LY, 40 + 3 * Math.sin(t * 1.2), null, 'rgba(123,92,255,.18)', 2);
    ctx.fillStyle = '#fff'; U.rr(ctx, 370, LY - 30, 100, 60, 12); ctx.fill(); ctx.strokeStyle = MOVE; ctx.lineWidth = 2.5; ctx.stroke(); txt(ctx, '× 4', 420, LY + 8, MOVE, 22, 'center');
    word(ctx, T('force feedback gain'), 420, LY - 46, MOVE, 15, 240, 'center'); };

  /* ---- R8: the link and a blank safety checklist with a slowly turning clock (neutral) ---- */
  const r8 = ctx => { const t = now();
    panel(ctx, 24, 104, 476, 400);
    consoleBox(ctx, 48, 136, 150, 140); word(ctx, T('surgeon\'s console'), 123, 302, SOFT, 14, 170, 'center');
    flowLine(ctx, 198, 196, 330, 196, LINK, 3); pulses(ctx, 198, 196, 330, 196, HANDC, 2, 4);
    line(ctx, 418, 270, 418, 300, DARK, 3); line(ctx, 470, 270, 470, 300, DARK, 3); pad(ctx, 404, 254, 80, 18); robotArm(ctx, 370, 300, 440, 252); word(ctx, T('patient\'s room'), 420, 330, SOFT, 14, 170, 'center');
    // a clipboard with a blank checklist and a pencil gliding down the boxes
    const cx = 150, cy = 340; ctx.fillStyle = '#f1e2c6'; U.rr(ctx, cx, cy, 200, 150, 10); ctx.fill(); ctx.strokeStyle = '#b89b6a'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#fff'; U.rr(ctx, cx + 14, cy + 14, 172, 126, 6); ctx.fill(); ctx.fillStyle = '#9aa3b8'; U.rr(ctx, cx + 70, cy - 8, 60, 16, 5); ctx.fill();
    for (let i = 0; i < 4; i++) { const y = cy + 34 + i * 28; ctx.strokeStyle = DARK; ctx.lineWidth = 1.6; ctx.strokeRect(cx + 26, y - 9, 14, 14); line(ctx, cx + 50, y - 2, cx + 170, y - 2, '#d6d1ea', 3); }
    const py = cy + 30 + 84 * (0.5 - 0.5 * Math.cos(t * 0.5)); line(ctx, cx + 160, py - 26, cx + 186, py - 52, '#e0a84a', 6); dot(ctx, cx + 158, py - 24, DARK, 3);
    txt(ctx, '?', 400, 420, SOFT, 34, 'center'); };

  /* ================= H166 · Career Case File: Remote Surgery Link ================= */
  G('w-med')('H166', 'csteleop', '🛰️', 'Remote Surgery Link', 'Delay = distance ÷ speed;  round trip = 2 × one way;  lag distance = speed × delay',
    'Remote surgery, or telesurgery, links a surgeon at a console to a surgical robot that may be in another city or another country. Every signal on that link needs time to travel, and the delay is the length of the path divided by the speed of the signal. Light in glass fibre is slower than light in a vacuum, while radio waves to a satellite move almost at full light speed but must cover a much longer path. A command goes from the console to the robot and the video comes back the other way, so the surgeon\'s control loop includes both trips. Cameras, video coding and the robot\'s own electronics add delays of their own, and engineers add every part into a latency budget. For anything moving at a steady speed, the distance covered in a given time is the speed multiplied by that time. Force feedback measures the small forces on the instrument and multiplies them by a gain so the surgeon can feel them through the hand controls. In 2001 surgeons in New York removed the gallbladder of a patient in Strasbourg, France, over a dedicated fibre link, and the case showed how carefully such a system must be designed and tested.',
    'one-way delay = path length ÷ signal speed      round trip = 2 × one-way delay      total lag = travel time + equipment time      lag distance = hand speed × lag      felt force = tool force × feedback gain',
    'Change units first: divide kilometres by kilometres per second to get seconds, then multiply by 1000 for milliseconds. A command and its picture make two trips. Subtract the known parts of a delay from the total to find the rest. Distance behind = speed × time.',
    'Stand about 100 m from a friend and ask them to clap: you see the clap before you hear it, because sound travels much more slowly than light. Then make a video call between two phones in the same room and wave at one of them: watch how late the wave appears on the other screen.',
    [ pic('Case file: the fibre link', '<b>Case file:</b> you are an <b>engineer</b> on a long-distance robot-surgery team. In <b>2001</b> surgeons in <b>New York</b> operated on a patient in <b>Strasbourg</b>, France, through a robot linked by fibre-optic cable. Take the cable path as about <b>6200 km</b>, and light in glass fibre as about <b>200 000 km/s</b>. How long does a signal take to go one way, in milliseconds?', 31, [0, 100, 1, 'one-way fibre delay (ms)'],
        'delay = 6200 km ÷ 200 000 km/s = 0.031 s = 31 ms. Light in glass is slower than in a vacuum, but a signal still crosses the ocean in a few hundredths of a second.', r1),
      pic('There and back', 'The surgeon\'s <b>hand movements</b> travel to the robot, and the <b>video</b> of the instrument travels back to the console. Each trip takes <b>31 ms</b>. How long is the round trip for travel alone?', 62, [0, 200, 2, 'round-trip travel (ms)'],
        'round trip = 2 × 31 ms = 62 ms. The surgeon only sees the result of a movement after the command has reached the robot and the picture has come back.', r2),
      pic('The delay budget', 'The team measured a total lag of about <b>155 ms</b> from a hand movement to seeing it on the screen. Of that, <b>62 ms</b> is travel along the fibre. How much time do the <b>cameras</b>, <b>video coding</b> and the <b>robot</b> take together?', 93, [0, 160, 1, 'equipment delay (ms)'],
        '155 ms − 62 ms = 93 ms. More than half of the lag came from the equipment, not the distance, so engineers work on faster video coding as well as on the network.', r3),
      chp('Why is lag risky?', 'Before the 2001 operation the team tested how much <b>lag</b> a surgeon can work with. Why is a long delay between hand and screen risky?', ['The light in the fibre gets weaker over time', 'The picture is late, so hand moves overshoot', 'The robot arm always moves faster than the hand', 'The signal slowly drains the robot arm\'s battery'], 2,
        'The surgeon reacts to a picture that is already out of date, so a hand can keep moving past the point it meant to stop at and then correct too late. In tests, surgeons found delays of about 200 ms or less workable, and the measured 155 ms was inside that limit.', r4),
      pic('How far behind?', 'The surgeon moves an instrument steadily at <b>2 cm/s</b>, and the picture on the screen is <b>0.15 s</b> late. How far behind the real tool tip is the tip shown on the screen, in millimetres?', 3, [0, 10, 0.5, 'tip lag on screen (mm)'],
        'distance = 2 cm/s × 0.15 s = 0.3 cm = 3 mm. Moving slowly and steadily keeps this gap small, which is one reason remote surgeons make calm, deliberate movements.', r5),
      pic('Via satellite?', 'Another route would use a <b>geostationary satellite</b> about <b>36 000 km</b> above the Earth: <b>36 000 km</b> up and <b>36 000 km</b> down. Radio waves travel at about <b>300 000 km/s</b>. How long would one way take, in milliseconds?', 240, [0, 500, 5, 'one-way satellite delay (ms)'],
        'path = 36 000 + 36 000 = 72 000 km; time = 72 000 ÷ 300 000 = 0.24 s = 240 ms. One way alone is longer than the whole fibre lag of 155 ms, which is why the team chose a fibre link.', r6),
      pic('Feeling through the robot', 'A <b>force sensor</b> on the instrument measures a push of <b>0.5 N</b> on a training pad. The console multiplies it by a <b>feedback gain</b> of <b>4</b> so the surgeon can feel it. What force does the hand control push back with?', 2, [0, 5, 0.1, 'force felt by the hand (N)'],
        'felt force = 0.5 N × 4 = 2 N. Small forces are easy to miss through a robot, so the gain makes them big enough to feel; too much gain would make the controls feel stiff.', r7),
      chp('Lesson: safeguards', 'The lesson your team takes from the case file: a link across an ocean can fail. Which set of <b>safeguards</b> makes remote surgery safer?', ['Only the remote surgeon, no team at the bedside', 'Local team, backup link, robot stops safely', 'One link only, so the data cannot get mixed up', 'Robot keeps moving on its own if the link drops'], 2,
        'A full surgical team stays in the patient\'s room, ready to take over; a second network path is kept ready; and if the signal drops, the robot freezes in a safe position instead of moving on its own. Engineers test each of these before any operation.', r8) ]);
})();
