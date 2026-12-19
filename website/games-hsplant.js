/* ================= HIGH SCHOOL · Real world · The thermal power plant (syllabus topic H76) =================
   A coal-fired plant drawn as one cut-away site: coal yard and conveyor, boiler with its furnace, ESP and stack,
   steam line to the turbine, generator, main transformer, switchyard and grid, condenser, condensate pump,
   feedwater heater and feed pump back to the boiler, and the cooling-water circuit to a cooling tower.
   Flows are colour-coded: steam red/orange, water blue, cooling water teal, coal dark brown, electricity gold, flue gas grey.
   Eight rounds: the water–steam loop, overall efficiency, the Carnot limit, the efficiency chain, coal per second,
   the electrostatic precipitator, condenser cooling water Q = mcΔT, and stepping up to 400 kV (loss = I²R).
   All motion is driven by the given data (or, where the slider is a physical rate, by that rate), never by the answer. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch, T } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Energy · The Thermal Power Plant';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2;

  /* ---- colours: one per flow ---- */
  const STEAM = '#e4572e', STEAMP = '#f6d2c4', WAT = '#2f6fb8', WATP = '#cfe1f4', CWD = '#178a8a', CWP = '#c7ecec',
    COAL = '#3b302b', ELEC = '#e0a800', FLUE = '#8d8f96', STEEL = '#7d8496', DARK = '#4a5163', LAB = '#4a4f63';

  /* ---- small helpers ---- */
  const pipe = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.lineCap = 'butt'; };
  // dots carried along a polyline: off = distance travelled (px), sp = spacing
  const flowDots = (ctx, pts, off, col, sp = 26, r = 3) => { ctx.fillStyle = col; let base = 0;
    for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1], L = Math.hypot(c - a, d - b);
      for (let s = ((off - base) % sp + sp) % sp; s < L; s += sp) { const u = s / L; ctx.beginPath(); ctx.arc(a + (c - a) * u, b + (d - b) * u, r, 0, TAU); ctx.fill(); } base += L; } };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const box = (ctx, x, y, w, h, fill, stroke = DARK, r = 6) => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, r); ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); };
  // a translated part name, shrunk to fit maxW
  const lab = (ctx, key, x, y, maxW = 110, col = LAB, size = 14, bg) => { const s = T(key); ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { align:'center', size: w > maxW ? Math.max(9, Math.floor(size * maxW / w)) : size, color:col, bg }); };
  const info = (ctx, lines, x = 330, y = 128) => lines.forEach(([s, c], i) => U.text(ctx, s, x, y + i * 28, { size:18, color:c || INK }));
  // a pump: casing with an impeller turning at rate w (rad/s)
  const pump = (ctx, x, y, w, r = 11) => { circ(ctx, x, y, r, '#dde2ea', DARK, 2.5); const a0 = now() * w; for (let k = 0; k < 4; k++) { const a = a0 + k * TAU / 4; line(ctx, x, y, x + (r - 3) * Math.cos(a), y + (r - 3) * Math.sin(a), DARK, 2); } };
  // a spoked rotor face turning at rate w
  const rotor = (ctx, x, y, r, w, col = DARK, n = 3) => { circ(ctx, x, y, r, '#eef0f4', col, 2.5); const a0 = now() * w; for (let k = 0; k < n; k++) { const a = a0 + k * TAU / n; line(ctx, x, y, x + (r - 2) * Math.cos(a), y + (r - 2) * Math.sin(a), col, 3); } dot(ctx, x, y, col, 3); };
  // calm flames: heights breathe at under 1 Hz, phases fixed
  const flames = (ctx, x0, x1, base, hmax, k = 1) => { const t = now(), n = 5;
    for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + 0.5) / n, w = (x1 - x0) / n * 0.55, h = hmax * k * (0.78 + 0.22 * Math.sin(t * TAU * 0.7 + i * 1.7));
      [['#f28c28', 1], ['#ffd166', 0.55]].forEach(([c, f]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - w * f, base); ctx.quadraticCurveTo(x - w * f, base - h * f * 0.6, x + 0.15 * w * Math.sin(t * 2 + i), base - h * f); ctx.quadraticCurveTo(x + w * f, base - h * f * 0.6, x + w * f, base); ctx.closePath(); ctx.fill(); }); } };
  // soft puffs rising from (x, y): vapour (white) or flue gas (grey); seamless loop
  const puffs = (ctx, x, y, rise, drift, col, a0, n = 6, r0 = 7) => { const t = now();
    for (let k = 0; k < n; k++) { const p = (t * 0.18 + k / n) % 1; ctx.fillStyle = col + (a0 * (1 - p)).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(x + drift * p + 4 * Math.sin(k * 2.1), y - rise * p, r0 + 9 * p, 0, TAU); ctx.fill(); } };
  const pylon = (ctx, x, base, top) => { ctx.strokeStyle = '#555c6b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 18, base); ctx.lineTo(x - 5, top); ctx.lineTo(x + 5, top); ctx.lineTo(x + 18, base); ctx.stroke();
    ctx.lineWidth = 1.5; ctx.beginPath(); for (let i = 0; i < 5; i++) { const y0 = base - (base - top) * i / 5, y1 = base - (base - top) * (i + 1) / 5, w0 = 18 - 13 * i / 5, w1 = 18 - 13 * (i + 1) / 5; ctx.moveTo(x - w0, y0); ctx.lineTo(x + w1, y1); ctx.moveTo(x + w0, y0); ctx.lineTo(x - w1, y1); } ctx.stroke();
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 26, top + 12); ctx.lineTo(x + 26, top + 12); ctx.stroke(); };
  const cTower = (ctx, cx, top, bot, wTop, wMid, wBot) => { const mid = top + (bot - top) * 0.62;
    ctx.fillStyle = '#d9d4ca'; ctx.beginPath(); ctx.moveTo(cx - wBot, bot); ctx.quadraticCurveTo(cx - wMid * 0.9, mid, cx - wTop, top); ctx.lineTo(cx + wTop, top); ctx.quadraticCurveTo(cx + wMid * 0.9, mid, cx + wBot, bot); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#8f897c'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#bdb6a8'; ctx.beginPath(); ctx.ellipse(cx, top, wTop, 4, 0, 0, TAU); ctx.fill(); };

  /* ================= the whole plant (slider rounds) =================
     o.coal: conveyor speed in px/s (default 22); o.cw: cooling-water dot speed in px/s (default 30). */
  const GY = 482;   // ground level
  const plant = (ctx, o = {}) => { const t = now(), coalV = o.coal == null ? 22 : o.coal, cwV = o.cw == null ? 30 : o.cw, spin = 7;
    // ground strip (labels sit on it)
    ctx.fillStyle = '#efe6d3'; ctx.fillRect(0, GY, 960, 38); line(ctx, 0, GY, 960, GY, '#b9a27d', 3);

    // --- cooling-water circuit (behind): condenser → tower spray, tower basin → condenser
    const cwOut = [[510, 376], [548, 376], [548, 430], [598, 430]], cwBack = [[640, 474], [528, 474], [528, 404], [510, 404]];
    pipe(ctx, cwOut, CWP, 9); pipe(ctx, cwBack, CWP, 9);
    cTower(ctx, 628, 372, GY, 30, 30, 50);
    ctx.fillStyle = 'rgba(95,179,217,.55)'; ctx.fillRect(584, 468, 88, 12);
    // falling spray inside the tower, then the cooled water in the basin
    ctx.fillStyle = 'rgba(23,138,138,.65)'; for (let k = 0; k < 7; k++) { const x = 604 + k * 8, p = (t * 0.9 + k * 0.37) % 1; ctx.beginPath(); ctx.arc(x, 436 + p * 30, 1.8, 0, TAU); ctx.fill(); }
    flowDots(ctx, cwOut, t * cwV, CWD, 22, 2.6); flowDots(ctx, cwBack, t * cwV, CWD, 22, 2.6);
    puffs(ctx, 628, 366, 46, 18, 'rgba(255,255,255,', 0.95, 6, 9); puffs(ctx, 628, 366, 46, 18, 'rgba(160,170,185,', 0.25, 6, 9);

    // --- stack, flue duct and ESP
    ctx.fillStyle = '#c9c3b6'; ctx.beginPath(); ctx.moveTo(24, GY); ctx.lineTo(31, 150); ctx.lineTo(55, 150); ctx.lineTo(62, GY); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#8f897c'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#d9534f'; ctx.fillRect(31, 156, 24, 7); ctx.fillRect(31, 172, 24, 7);
    const flueIn = [[182, 222], [150, 222]], flueOut = [[72, 240], [43, 240], [43, 156]];
    pipe(ctx, flueIn, '#cfd1d6', 12); pipe(ctx, [[72, 240], [56, 240]], '#cfd1d6', 12);
    flowDots(ctx, flueIn, t * 18, '#6b5e55', 14, 2.6);                     // ash-laden gas into the ESP
    flowDots(ctx, flueOut, t * 18, 'rgba(200,205,212,.95)', 18, 2.4);      // cleaned gas up the stack
    puffs(ctx, 43, 148, 30, 26, 'rgba(160,165,175,', 0.45, 5, 6);
    box(ctx, 72, 198, 78, 62, '#b8bcc6', DARK, 4);
    for (let x = 84; x < 146; x += 10) line(ctx, x, 204, x, 254, '#9aa0ad', 2);
    ctx.fillStyle = '#9aa0ad'; ctx.beginPath(); ctx.moveTo(86, 260); ctx.lineTo(136, 260); ctx.lineTo(114, 284); ctx.lineTo(108, 284); ctx.closePath(); ctx.fill();
    lab(ctx, 'ESP', 111, 236, 70, '#fff', 15);

    // --- coal pile and conveyor into the boiler
    ctx.fillStyle = COAL; ctx.beginPath(); ctx.moveTo(78, GY); ctx.quadraticCurveTo(110, 440, 150, GY); ctx.closePath(); ctx.fill();
    const c0 = [104, 456], c1 = [180, 318]; line(ctx, c0[0], c0[1] + 6, c1[0], c1[1] + 6, '#6b7280', 4); line(ctx, c0[0], c0[1] - 3, c1[0], c1[1] - 3, '#6b7280', 2);
    for (let k = 0; k <= 5; k++) { const u = k / 5; circ(ctx, c0[0] + (c1[0] - c0[0]) * u, c0[1] + (c1[1] - c0[1]) * u + 2, 3, '#9aa0ad'); }
    { const L = Math.hypot(c1[0] - c0[0], c1[1] - c0[1]), sp = 16; ctx.fillStyle = COAL;
      for (let s = (t * coalV) % sp; s < L; s += sp) { const u = s / L, x = c0[0] + (c1[0] - c0[0]) * u, y = c0[1] + (c1[1] - c0[1]) * u - 7; ctx.beginPath(); ctx.moveTo(x - 5, y + 3); ctx.lineTo(x - 2, y - 3); ctx.lineTo(x + 4, y - 2); ctx.lineTo(x + 5, y + 3); ctx.closePath(); ctx.fill(); } }

    // --- boiler: steam drum, superheater, furnace with flames, ash hopper
    box(ctx, 182, 200, 116, 270, '#e1dbd0', DARK, 8);
    ctx.fillStyle = '#3b2a24'; U.rr(ctx, 192, 330, 96, 132, 6); ctx.fill();
    flames(ctx, 196, 284, 460, 64);
    ctx.strokeStyle = STEAM; ctx.lineWidth = 3; ctx.beginPath(); for (let k = 0; k <= 8; k++) { const x = 198 + k * 10.5, y = k % 2 ? 268 : 312; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    for (let x = 186; x <= 294; x += 108) line(ctx, x, 236, x, 462, WAT, 3);
    ctx.fillStyle = '#c9cfdc'; U.rr(ctx, 196, 210, 88, 22, 11); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#9aa0ad'; ctx.beginPath(); ctx.moveTo(214, 470); ctx.lineTo(266, 470); ctx.lineTo(246, GY); ctx.lineTo(234, GY); ctx.closePath(); ctx.fill();

    // --- steam line: boiler → turbine (red/orange dots), through the turbine and down into the condenser
    const steam = [[284, 221], [345, 221], [345, 272], [362, 272]];
    pipe(ctx, steam, STEAMP, 11); flowDots(ctx, steam, t * 40, STEAM, 20, 3.2);
    // bled steam to the feedwater heater
    const bleed = [[404, 290], [404, 330], [360, 330], [360, 444]]; pipe(ctx, bleed, STEAMP, 5); flowDots(ctx, bleed, t * 16, '#f29e4c', 18, 2);
    const exhaust = [[455, 306], [455, 358]]; pipe(ctx, exhaust, STEAMP, 16); flowDots(ctx, [[448, 306], [448, 358]], t * 22, '#f29e4c', 14, 2.4); flowDots(ctx, [[462, 306], [462, 358]], t * 22 + 7, '#f29e4c', 14, 2.4);

    // --- turbine (HP small → LP large) with blade rows turning, shaft, generator
    line(ctx, 352, 275, 640, 275, '#5d6475', 5);
    ctx.fillStyle = '#c3c9d4'; ctx.beginPath(); ctx.moveTo(362, 258); ctx.lineTo(504, 238); ctx.lineTo(504, 310); ctx.lineTo(362, 292); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    for (let i = 0; i < 6; i++) { const x = 376 + i * 22, hh = 12 + i * 4.4, ph = t * spin + i * 0.9; line(ctx, x, 275 - hh, x, 275 + hh, '#8c93a6', 2);
      for (let j = 0; j < 3; j++) { const a = ph + j * TAU / 3, s = Math.sin(a); if (Math.cos(a) > 0) dot(ctx, x, 275 + hh * s, '#3d4457', 2.6); } }
    flowDots(ctx, [[364, 270], [500, 270]], t * 28, 'rgba(228,87,46,.55)', 22, 2.4);
    rotor(ctx, 518, 275, 11, spin, '#5d6475');
    box(ctx, 532, 248, 88, 54, '#ffe8a3', INK, 8); rotor(ctx, 576, 275, 18, spin, INK);

    // --- electricity: generator → transformer → switchyard → pylons → grid (gold dots)
    const e1 = [[620, 268], [700, 268], [700, 412]], e2 = [[758, 420], [790, 420], [790, 448], [822, 448], [822, 246], [928, 246], [960, 246]];
    pipe(ctx, e1, '#5d6475', 3); pipe(ctx, e2, '#5d6475', 2.5);
    box(ctx, 690, 412, 68, 64, '#9aa3b2', INK, 4);
    ctx.strokeStyle = ORG; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(712, 444, 10, 0, TAU); ctx.stroke(); ctx.strokeStyle = BLU; ctx.beginPath(); ctx.arc(736, 444, 10, 0, TAU); ctx.stroke();
    [776, 800].forEach(x => { line(ctx, x, GY, x, 452, '#8c93a6', 3); ctx.fillStyle = '#c96f4a'; ctx.fillRect(x - 4, 446, 8, 12); });
    pylon(ctx, 822, GY, 238); pylon(ctx, 928, GY, 238);
    flowDots(ctx, e1, t * 36, ELEC, 22, 3); flowDots(ctx, e2, t * 36, ELEC, 26, 2.6);

    // --- condenser, condensate pump, feedwater heater, feed pump, back to the boiler (blue)
    const cond = [[440, 420], [440, 452], [386, 452]], feed = [[336, 452], [316, 452], [316, 412], [298, 412]];
    pipe(ctx, cond, WATP, 7); pipe(ctx, feed, WATP, 7);
    box(ctx, 390, 358, 120, 62, '#e3e8ef', DARK, 8);
    for (let y = 372; y <= 406; y += 11) { line(ctx, 394, y, 506, y, '#9ccfcf', 3); flowDots(ctx, [[394, y], [506, y]], t * cwV + y, CWD, 18, 1.8); }
    ctx.fillStyle = 'rgba(47,111,184,.5)'; ctx.fillRect(393, 410, 114, 8);
    flowDots(ctx, cond, t * 20, WAT, 18, 2.8); flowDots(ctx, feed, t * 20, WAT, 18, 2.8);
    box(ctx, 336, 442, 50, 20, '#dfe6f1', DARK, 10);
    pump(ctx, 440, 452, 6); pump(ctx, 316, 452, 6);
    flowDots(ctx, [[298, 412], [298, 236]], t * 12, 'rgba(47,111,184,.8)', 22, 2);

    // --- part names
    lab(ctx, 'stack', 43, 504, 70); lab(ctx, 'coal', 114, 504, 60); lab(ctx, 'boiler', 240, 504, 90); lab(ctx, 'pump', 316, 504, 60); lab(ctx, 'pump', 440, 504, 60);
    lab(ctx, 'turbine', 433, 232, 120); lab(ctx, 'generator', 576, 240, 110); lab(ctx, 'condenser', 450, 394, 110, LAB, 13, 'rgba(255,255,255,.85)');
    lab(ctx, 'cooling tower', 624, 504, 104); lab(ctx, 'transformer', 726, 504, 92); lab(ctx, 'grid', 905, 228, 80);
  };

  /* ================= close-ups ================= */
  // Carnot: hot source → engine → work out (slider %) and waste heat → cold sink
  const carnot = (ctx, v) => { const t = now(), p = Math.max(0, Math.min(100, v)) / 100, ex = 300, ey = 300, W = 44;
    box(ctx, 150, 128, 300, 56, '#fbe2dd', '#c0392b', 14); U.text(ctx, 'T_H = 840 K', 300, 164, { align:'center', size:22, color:'#c0392b' });
    box(ctx, 150, 416, 300, 56, '#dcebfb', WAT, 14); U.text(ctx, 'T_C = 300 K', 300, 452, { align:'center', size:22, color:WAT });
    // heat in (full width), waste heat out (rest), work out to the right (slider share)
    ctx.fillStyle = 'rgba(228,87,46,.35)'; ctx.fillRect(ex - W / 2, 184, W, ey - 40 - 184);
    if (p < 1) { ctx.fillStyle = 'rgba(47,111,184,.3)'; ctx.fillRect(ex - W * (1 - p) / 2, ey + 40, W * (1 - p), 416 - ey - 40); }
    if (p > 0) { ctx.fillStyle = 'rgba(224,168,0,.45)'; ctx.fillRect(ex + 40, ey - W * p / 2, 250, W * p); U.arrow(ctx, ex + 280, ey, ex + 320, ey, ELEC, 4); }
    flowDots(ctx, [[ex, 186], [ex, ey - 42]], t * 30, STEAM, 18, 3);
    if (p < 0.98) flowDots(ctx, [[ex, ey + 42], [ex, 414]], t * 30, WAT, 18, 3);
    if (p > 0.02) flowDots(ctx, [[ex + 42, ey], [ex + 290, ey]], t * 30, '#b58500', 22, 3);
    rotor(ctx, ex, ey, 40, 2.4, DARK, 4);
    U.text(ctx, 'Q_in', ex - 40, 232, { align:'right', size:18, color:STEAM }); U.text(ctx, 'Q_out', ex - 40, 372, { align:'right', size:18, color:WAT }); U.text(ctx, 'W', ex + 165, ey - 30, { align:'center', size:20, color:'#b58500' });
    U.text(ctx, 'η_max = 1 − T_C ÷ T_H', 520, 400, { size:20, color:VIO }); };

  // efficiency chain: fuel → boiler → turbine → generator, input bar and output bar (slider %)
  const chain = (ctx, v) => { const t = now(), y = 230, cards = [[40, 'boiler', '90 %'], [250, 'turbine', '45 %'], [460, 'generator', '98 %']];
    cards.forEach(([x, k, e], i) => { box(ctx, x, y, 170, 140, '#fff', '#9b8fc4', 16); lab(ctx, k, x + 85, y + 128, 150, LAB, 16); U.text(ctx, 'η = ' + e, x + 85, y - 12, { align:'center', size:20, color:VIO });
      if (i === 0) { ctx.fillStyle = '#3b2a24'; U.rr(ctx, x + 40, y + 20, 90, 84, 8); ctx.fill(); flames(ctx, x + 46, x + 124, y + 100, 56); }
      if (i === 1) { ctx.fillStyle = '#c3c9d4'; ctx.beginPath(); ctx.moveTo(x + 30, y + 48); ctx.lineTo(x + 140, y + 26); ctx.lineTo(x + 140, y + 104); ctx.lineTo(x + 30, y + 82); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
        for (let j = 0; j < 5; j++) { const xx = x + 44 + j * 22, hh = 14 + j * 5; line(ctx, xx, y + 65 - hh, xx, y + 65 + hh, '#8c93a6', 2); for (let q = 0; q < 3; q++) { const a = t * 7 + j + q * TAU / 3; if (Math.cos(a) > 0) dot(ctx, xx, y + 65 + hh * Math.sin(a), '#3d4457', 2.6); } } }
      if (i === 2) { box(ctx, x + 30, y + 30, 110, 70, '#ffe8a3', INK, 10); rotor(ctx, x + 85, y + 65, 24, 7, INK); }
      if (i < 2) { U.arrow(ctx, x + 172, y + 70, x + 208, y + 70, STEAM, 4); flowDots(ctx, [[x + 172, y + 70], [x + 200, y + 70]], t * 20, '#fff', 12, 2); } });
    U.arrow(ctx, 632, y + 70, 690, y + 70, ELEC, 5); flowDots(ctx, [[632, y + 70], [680, y + 70]], t * 20, '#fff', 14, 2);
    U.text(ctx, '⚡', 712, y + 80, { size:30 });
    // bars: 100 units in, slider share out
    const X0 = 140, BW = 520, p = Math.max(0, Math.min(100, v)) / 100;
    U.text(ctx, '🔥', 104, 430, { align:'center', size:24 }); ctx.fillStyle = 'rgba(242,140,40,.75)'; ctx.fillRect(X0, 410, BW, 26);
    U.text(ctx, '⚡', 104, 474, { align:'center', size:24 }); ctx.fillStyle = '#eef0f4'; ctx.fillRect(X0, 452, BW, 26); ctx.fillStyle = ELEC; ctx.fillRect(X0, 452, BW * p, 26);
    ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.strokeRect(X0, 410, BW, 26); ctx.strokeRect(X0, 452, BW, 26);
    flowDots(ctx, [[X0 + 4, 423], [X0 + BW - 4, 423]], t * 24, 'rgba(255,255,255,.8)', 30, 2.4); };

  /* ---- four-option rounds: picture on the left (x < 480), options on the right ---- */
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 110 + i * 88; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 500, y, 430, 72, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = 'ABCD'[i] + '   ' + T(o); ctx.save(); ctx.font = '800 20px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();
      U.text(ctx, s, 520, y + 44, { size: w > 392 ? Math.max(12, Math.floor(20 * 392 / w)) : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  // R1: the four main parts, set apart with no pipes between them (each one working on its own)
  const parts = ctx => { const t = now();
    // boiler (top left)
    box(ctx, 70, 140, 110, 150, '#e1dbd0', DARK, 8); ctx.fillStyle = '#3b2a24'; U.rr(ctx, 80, 196, 90, 84, 6); ctx.fill(); flames(ctx, 84, 166, 278, 50);
    ctx.fillStyle = '#c9cfdc'; U.rr(ctx, 84, 150, 82, 20, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); lab(ctx, 'boiler', 125, 316, 150, LAB, 16);
    // pump (top right)
    pump(ctx, 360, 210, 5, 34); box(ctx, 300, 250, 120, 16, '#c9cfdc', DARK, 4); lab(ctx, 'pump', 360, 316, 150, LAB, 16);
    // condenser (bottom left): tubes of cooling water, drops forming and falling into the hotwell
    box(ctx, 60, 350, 130, 90, '#e3e8ef', DARK, 10);
    for (let y = 366; y <= 404; y += 12) { line(ctx, 66, y, 184, y, '#9ccfcf', 3); flowDots(ctx, [[66, y], [184, y]], t * 18 + y, CWD, 18, 1.8); }
    ctx.fillStyle = 'rgba(47,111,184,.5)'; ctx.fillRect(63, 424, 124, 13);
    for (let k = 0; k < 6; k++) { const p = (t * 0.5 + k * 0.29) % 1; dot(ctx, 76 + k * 20, 368 + p * 54, 'rgba(47,111,184,' + (0.9 - 0.5 * p).toFixed(2) + ')', 2.6); }
    lab(ctx, 'condenser', 125, 466, 160, LAB, 16);
    // turbine (bottom right): blade rows turning
    ctx.fillStyle = '#c3c9d4'; ctx.beginPath(); ctx.moveTo(290, 382); ctx.lineTo(430, 356); ctx.lineTo(430, 440); ctx.lineTo(290, 414); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, 280, 398, 444, 398, '#5d6475', 5);
    for (let j = 0; j < 6; j++) { const xx = 304 + j * 22, hh = 12 + j * 5; line(ctx, xx, 398 - hh, xx, 398 + hh, '#8c93a6', 2); for (let q = 0; q < 3; q++) { const a = t * 6 + j + q * TAU / 3; if (Math.cos(a) > 0) dot(ctx, xx, 398 + hh * Math.sin(a), '#3d4457', 2.6); } }
    lab(ctx, 'turbine', 360, 466, 160, LAB, 16); };

  // R6: boiler → duct → ESP (closed box) → stack; ash-laden gas goes in, clean gas comes out
  const esp = ctx => { const t = now();
    box(ctx, 30, 190, 100, 250, '#e1dbd0', DARK, 8); ctx.fillStyle = '#3b2a24'; U.rr(ctx, 40, 320, 80, 110, 6); ctx.fill(); flames(ctx, 44, 116, 428, 56);
    const duct = [[130, 230], [190, 230]], out = [[330, 300], [380, 300], [380, 150]];
    pipe(ctx, duct, '#cfd1d6', 18); flowDots(ctx, duct, t * 20, '#6b5e55', 12, 3); flowDots(ctx, [[130, 222], [190, 222]], t * 20 + 6, '#8a7a6c', 12, 2.2); flowDots(ctx, [[130, 238], [190, 238]], t * 20 + 4, '#8a7a6c', 12, 2.2);
    ctx.fillStyle = '#c9c3b6'; ctx.beginPath(); ctx.moveTo(362, GY - 22); ctx.lineTo(369, 140); ctx.lineTo(391, 140); ctx.lineTo(398, GY - 22); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#8f897c'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#d9534f'; ctx.fillRect(369, 146, 22, 7); ctx.fillRect(369, 162, 22, 7);
    pipe(ctx, [[330, 300], [362, 300]], '#cfd1d6', 14); flowDots(ctx, out, t * 20, 'rgba(200,205,212,.95)', 16, 2.4);
    puffs(ctx, 380, 136, 24, 30, 'rgba(170,175,185,', 0.4, 5, 6);
    box(ctx, 190, 200, 140, 140, '#b8bcc6', DARK, 8); lab(ctx, 'ESP', 260, 278, 120, '#fff', 26);
    ctx.fillStyle = '#9aa0ad'; ctx.beginPath(); ctx.moveTo(206, 340); ctx.lineTo(314, 340); ctx.lineTo(270, 384); ctx.lineTo(250, 384); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7d7368'; ctx.beginPath(); ctx.moveTo(232, 440); ctx.quadraticCurveTo(260, 410, 288, 440); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 4; k++) { const p = (t * 0.45 + k * 0.25) % 1; dot(ctx, 258 + 4 * Math.sin(k * 2.3), 388 + p * 40, '#7d7368', 2.4); }
    line(ctx, 0, GY - 22, 480, GY - 22, '#b9a27d', 3);
    lab(ctx, 'boiler', 80, 476, 110, LAB, 16); lab(ctx, 'stack', 380, 476, 100, LAB, 16); };

  // R8: generator → transformer → 400 kV line; the low-voltage side carries a much larger current
  const stepUp = ctx => { const t = now();
    box(ctx, 14, 250, 84, 70, '#ffe8a3', INK, 10); rotor(ctx, 56, 285, 24, 6, INK);
    const lo = [[98, 285], [180, 285]], hi = [[262, 270], [300, 214], [440, 214]];
    pipe(ctx, lo, '#5d6475', 9); flowDots(ctx, lo, t * 40, ELEC, 11, 3.2);
    ctx.strokeStyle = '#7d8597'; ctx.lineWidth = 16; ctx.strokeRect(188, 240, 66, 96);
    const coil = (x, n, c, lw) => { ctx.strokeStyle = c; ctx.lineWidth = lw; for (let i = 0; i < n; i++) { const y = 252 + 72 * (n > 1 ? i / (n - 1) : 0.5); ctx.beginPath(); ctx.ellipse(x, y, 14, 4, 0, 0, TAU); ctx.stroke(); } };
    coil(188, 3, ORG, 4); coil(254, 10, BLU, 1.8);
    pylon(ctx, 300, GY - 22, 204); pylon(ctx, 440, GY - 22, 204);
    ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(262, 270); ctx.lineTo(300, 216); ctx.lineTo(440, 216); ctx.lineTo(480, 216); ctx.stroke();
    flowDots(ctx, [[262, 270], [300, 216], [440, 216]], t * 8, ELEC, 30, 2.2);
    line(ctx, 0, GY - 22, 480, GY - 22, '#b9a27d', 3);
    U.text(ctx, '20 kV', 138, 320, { align:'center', size:20, color:ORG }); U.text(ctx, '400 kV', 380, 190, { align:'center', size:20, color:BLU });
    U.text(ctx, 'P = VI', 160, 400, { size:22, color:VIO }); U.text(ctx, 'loss = I²R', 160, 432, { size:22, color:VIO });
    lab(ctx, 'generator', 56, 344, 104, LAB, 15); lab(ctx, 'transformer', 221, 362, 120, LAB, 15); };

  /* ================= H76 · The thermal power plant ================= */
  G('w-energy')('H76', 'hsplant', '🏭', 'Thermal Power Plant', 'Inside a Thermal Power Plant: η = P_out ÷ P_in',
    'A thermal power plant burns fuel such as coal in a <b>boiler</b> to turn very pure water into high-pressure superheated steam. The steam spins a <b>turbine</b>, which turns a <b>generator</b>, and the main <b>transformer</b> steps the voltage up for the grid. The used steam is turned back into water in the <b>condenser</b>, which is cooled by water from a cooling tower, and pumps send that water back to the boiler: a closed loop called the <b>Rankine cycle</b>. No heat engine can turn all its heat into work: the <b>Carnot limit</b> is η_max = 1 − T_C ÷ T_H with temperatures in kelvin, and real plants reach about 35–45 %. The overall efficiency is the product of the stage efficiencies, and the rest of the heat leaves through the condenser and the stack. An <b>electrostatic precipitator</b> (ESP) cleans the ash out of the flue gas before it goes up the stack.',
    'η = P_out ÷ P_in      η_max = 1 − T_C ÷ T_H      η = η_boiler × η_turbine × η_generator      fuel per second = P_in ÷ energy per kg      Q = mcΔT      loss = I²R',
    'Efficiency = useful power out ÷ power in. Temperatures in the Carnot formula must be in kelvin. Multiply stage efficiencies as decimals. 1 MW = 1 MJ every second.',
    'Breathe on a cold spoon or mirror and watch the vapour turn back into water drops: that is what the condenser does. Then blow on a paper pinwheel softly and then harder: a faster flow of gas spins it faster, just as steam spins a turbine.',
    [ chp('The water–steam loop', 'In a thermal power plant the same pure water goes round and round, sometimes as water and sometimes as steam. Starting at the <b>boiler</b>, in which order does it pass the main parts before it comes back to the boiler?',
        ['boiler → condenser → turbine → pump', 'boiler → turbine → condenser → pump', 'boiler → pump → turbine → condenser', 'boiler → turbine → pump → condenser'], 2,
        'The boiler makes high-pressure steam, which expands through the turbine and spins it. The condenser turns the used steam back into water, and the pump pushes that water at high pressure back into the boiler. Pumping water takes far less work than squeezing steam would.', parts),
      pic('Overall efficiency', 'The coal burned in the boiler releases heat at <b>1250 MW</b>, and the plant sends <b>500 MW</b> of electrical power to the grid. What is the overall efficiency of the plant?', 40, [0, 100, 1, 'plant efficiency (%)'],
        'η = P_out ÷ P_in = 500 ÷ 1250 = 0.40 = 40 %. The other 750 MW leaves as heat, mostly in the condenser cooling water and the hot flue gas.',
        (ctx, v) => { plant(ctx); info(ctx, [['🔥 1250 MW   →   ⚡ 500 MW', INK]]);
          const p = Math.max(0, Math.min(100, v)) / 100, X0 = 330, BW = 350; ctx.fillStyle = 'rgba(141,143,150,.35)'; ctx.fillRect(X0, 150, BW, 22); ctx.fillStyle = ELEC; ctx.fillRect(X0, 150, BW * p, 22); ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.strokeRect(X0, 150, BW, 22); }),
      pic('The Carnot limit', 'Steam enters the turbine at <b>840 K</b>, and the condenser is cooled by water at <b>300 K</b>. What is the highest efficiency that any heat engine could reach between these two temperatures? Give it to one decimal place.', 64.3, [0, 100, 0.1, 'Carnot limit (%)'],
        'η_max = 1 − T_C ÷ T_H = 1 − 300 ÷ 840 ≈ 1 − 0.357 = 0.643, about 64.3 %. Real plants also lose heat and work to friction and leaks, so they reach only about 35–45 %.', carnot),
      pic('Efficiency chain', 'The boiler passes <b>90 %</b> of the fuel\'s heat to the steam, the turbine turns <b>45 %</b> of the steam\'s energy into work, and the generator is <b>98 %</b> efficient. What is the overall efficiency? Give it to one decimal place.', 39.7, [0, 100, 0.1, 'overall efficiency (%)'],
        'Multiply the stages as decimals: 0.90 × 0.45 × 0.98 = 0.3969, about 39.7 %. The turbine stage, where the steam must give up its heat to the condenser, causes most of the loss.', chain),
      pic('Coal on the conveyor', 'A plant sends out <b>750 MW</b> of electrical power at an overall efficiency of <b>37.5 %</b>. Its coal gives <b>25 MJ</b> of heat per kilogram. How many kilograms of coal must the conveyor bring every second?', 80, [0, 150, 1, 'coal (kg/s)'],
        'Heat needed = 750 ÷ 0.375 = 2000 MW, which is 2000 MJ every second. Coal = 2000 ÷ 25 = 80 kg/s, which is 288 tonnes every hour.',
        (ctx, v) => { plant(ctx, { coal: 0.5 * Math.max(0, v) }); info(ctx, [['⚡ 750 MW     η = 37.5 %', INK], [T('coal') + ': 25 MJ/kg', COAL]]); }),
      chp('Cleaning the flue gas', 'Before the flue gas goes up the stack it passes an <b>electrostatic precipitator</b> (ESP), which removes over <b>99 %</b> of the fly ash. How does it catch the ash?',
        ['It burns the ash a second time', 'It charges the ash; plates attract it', 'It dissolves the ash in the steam', 'Magnets pull the ash out'], 2,
        'Wires at a very high voltage give the dust particles an electric charge, and the earthed collecting plates attract them. The ash sticks to the plates, is knocked off into hoppers and carried away, so the gas leaving the stack is much cleaner.', esp),
      pic('Condenser cooling water', 'The condenser must take away <b>840 MW</b> of heat. The cooling water warms by <b>10 °C</b> as it passes through, and water has <b>c = 4.2 kJ/kg·K</b>. How many kilograms of cooling water must flow every second?', 20000, [0, 40000, 500, 'cooling water (kg/s)'],
        'Each second Q = mcΔT, so m = 840,000 kW ÷ (4.2 × 10) = 840,000 ÷ 42 = 20,000 kg/s, about 20 tonnes of water every second. The cooling tower cools it again so it can go round once more.',
        (ctx, v) => { plant(ctx, { cw: 50 * Math.max(0, v) / 40000 }); info(ctx, [['Q = 840 MW     ΔT = 10 °C', CWD], ['c = 4.2 kJ/kg·K', CWD]]); }),
      chp('Step up to 400 kV', 'The generator gives <b>500 MW</b> at <b>20 kV</b>, a current of 25,000 A. The main transformer steps the voltage up to <b>400 kV</b> for the grid. With the same power and the same line, how does the I²R loss in the line change?',
        ['20 times smaller', '400 times smaller', '8000 times smaller', 'The loss stays the same'], 2,
        'P = VI, so 20 times the voltage carries the same power with 20 times less current: 25,000 ÷ 20 = 1250 A. The loss I²R depends on the current squared, so it falls 20² = 400 times.', stepUp) ]);
})();
