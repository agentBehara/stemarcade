/* ================= HIGH SCHOOL · Real world · Aircraft forces (syllabus topic H96) =================
   A generic light civil jet (cabin windows, one rear engine pod, T-tail), seen from the side, with the four forces,
   an aerofoil with streamlines flowing over it, a jet engine cut open, a school wind tunnel, a delta-wing ultralight
   from above and the cabin as a cylinder. Civil aircraft only, nothing military.
   Eight rounds: lift L = ½ρv²SC_L, the C_L for level flight, drag F_D = ½ρC_D A v² at double speed (4× the drag), jet thrust T = ṁ(v_e − v₀),
   the resultant R = √(L² + D²), a delta wing's area ½bh, the fuselage volume πr²L, and what a bigger angle of
   attack does (more lift until the stall). Placed in Real World → Transport. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Aviation · Aircraft Forces';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DEG = Math.PI / 180, FUS = '#f7f8fc', EDGE = '#5d6475', STRIPE = '#3d6fc4', GLASS = '#2f4a78', WING = '#8d96ab';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 4) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 3) return; const h = Math.min(16, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.42), y1 - h * Math.sin(a - 0.42)); ctx.lineTo(x1 - h * Math.cos(a + 0.42), y1 - h * Math.sin(a + 0.42)); ctx.closePath(); ctx.fill(); };
  const data = (ctx, list, x = 712, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));
  const dash = (ctx, x0, y0, x1, y1, col = ORG, lw = 2) => { ctx.setLineDash([6, 5]); line(ctx, x0, y0, x1, y1, col, lw); ctx.setLineDash([]); };

  /* ---- sky panel with drifting clouds (the aircraft flies to the left, so the air and clouds move right) ---- */
  const CLOUDS = [[0.08, 0.16, 1], [0.42, 0.08, 0.8], [0.7, 0.24, 1.2], [0.92, 0.12, 0.7]];
  const sky = (ctx, x0, y0, w, h, speed = 14) => { const g = ctx.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, '#cfe3fb'); g.addColorStop(1, '#eef5fe');
    ctx.save(); U.rr(ctx, x0, y0, w, h, 16); ctx.fillStyle = g; ctx.fill(); ctx.clip(); const t = now();
    CLOUDS.forEach(([fx, fy, s]) => { const x = x0 - 80 + ((fx * (w + 160) + t * speed * s) % (w + 160)), y = y0 + fy * h + 20; ctx.fillStyle = 'rgba(255,255,255,.85)';
      [[0, 0, 22], [22, -8, 18], [40, 2, 16], [-20, 4, 14]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, TAU); ctx.fill(); }); });
    ctx.restore(); };
  // thin speed streaks moving right through the panel
  const STREAK = [0.13, 0.31, 0.47, 0.62, 0.78, 0.9].map((y, i) => [y, (i * 0.37) % 1]);
  const streaks = (ctx, x0, y0, w, h, speed = 120, col = 'rgba(255,255,255,.9)') => { ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip(); const t = now();
    STREAK.forEach(([fy, ph]) => { const x = x0 - 60 + ((ph * (w + 120) + t * speed) % (w + 120)); line(ctx, x, y0 + fy * h, x + 46, y0 + fy * h, col, 2); }); ctx.restore(); };

  /* ---- the light jet, side view, nose to the left; (x, y) is its centre of gravity ---- */
  const plane = (ctx, x, y, s = 1, pitch = 0, o = {}) => { const t = now();
    ctx.save(); ctx.translate(x, y); ctx.rotate(-pitch); ctx.scale(s, s);
    // exhaust from the engine pod: soft streaks leaving to the right
    ctx.save(); ctx.beginPath(); ctx.rect(84, -36, 150, 28); ctx.clip();
    for (let k = 0; k < 5; k++) { const p = ((t * 1.6 + k / 5) % 1), xe = 84 + p * 140; ctx.globalAlpha = 0.55 * (1 - p); line(ctx, xe, -22 + (k % 2 ? 3 : -3) * p, xe + 26, -22 + (k % 2 ? 3 : -3) * p, '#9fb4cf', 4 - 2 * p); }
    ctx.restore();
    // far-side tailplane and fin
    ctx.fillStyle = '#dfe3ec'; ctx.strokeStyle = EDGE; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(86, -14); ctx.lineTo(110, -60); ctx.lineTo(128, -60); ctx.lineTo(126, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e8ebf3'; ctx.beginPath(); ctx.moveTo(102, -60); ctx.lineTo(142, -63); ctx.lineTo(144, -57); ctx.lineTo(106, -55); ctx.closePath(); ctx.fill(); ctx.stroke();
    // fuselage
    ctx.fillStyle = FUS; ctx.beginPath(); ctx.moveTo(-126, 3); ctx.quadraticCurveTo(-122, -14, -92, -17); ctx.lineTo(62, -17); ctx.lineTo(122, -10); ctx.lineTo(130, -4);
    ctx.lineTo(122, 6); ctx.lineTo(60, 17); ctx.lineTo(-92, 17); ctx.quadraticCurveTo(-120, 16, -126, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    line(ctx, -112, 5, 118, 1, STRIPE, 3);
    // windscreen and cabin windows
    ctx.fillStyle = GLASS; ctx.beginPath(); ctx.moveTo(-110, -7); ctx.lineTo(-97, -15); ctx.lineTo(-80, -15); ctx.lineTo(-84, -6); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 5; i++) { ctx.fillStyle = '#7ea0d6'; U.rr(ctx, -62 + i * 22, -10, 10, 8, 3); ctx.fill(); }
    // engine pod on a pylon at the rear
    ctx.fillStyle = '#c9cfdc'; ctx.fillRect(44, -18, 18, 6);
    ctx.strokeStyle = EDGE; ctx.lineWidth = 2;
    ctx.fillStyle = '#eef0f6'; ctx.beginPath(); ctx.ellipse(56, -24, 28, 9, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#3f4456'; ctx.beginPath(); ctx.ellipse(29, -24, 3, 7, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#9aa1b2'; ctx.beginPath(); ctx.moveTo(82, -30); ctx.lineTo(90, -24); ctx.lineTo(82, -18); ctx.closePath(); ctx.fill();
    // near-side low wing (a slim aerofoil) and the wheels when on the ground
    foilShape(ctx, -34, 13, 76, 2 * DEG, WING, EDGE);
    if (o.gear) { [[-92, 0], [8, 1]].forEach(([gx]) => { line(ctx, gx, 14, gx, 28, EDGE, 3); ctx.fillStyle = '#2f3445'; ctx.beginPath(); ctx.arc(gx, 32, 7, 0, TAU); ctx.fill();
      const a = t * 9; line(ctx, gx, 32, gx + 5 * Math.cos(a), 32 + 5 * Math.sin(a), '#b9bfcc', 2); }); }
    ctx.restore(); };

  /* ---- an aerofoil (cambered, about 12 % thick); leading edge at (x, y), chord c, nose-up angle a ---- */
  const FOIL = (() => { const up = [], lo = [], N = 28;
    for (let i = 0; i <= N; i++) { const b = i / N * Math.PI, xc = (1 - Math.cos(b)) / 2;
      const yt = 0.6 * (0.2969 * Math.sqrt(xc) - 0.126 * xc - 0.3516 * xc * xc + 0.2843 * xc ** 3 - 0.1015 * xc ** 4);
      const yc = xc < 0.4 ? 0.04 / 0.16 * (0.8 * xc - xc * xc) : 0.04 / 0.36 * (0.2 + 0.8 * xc - xc * xc); up.push([xc, -(yc + yt)]); lo.push([xc, -(yc - yt)]); }
    return up.concat(lo.reverse()); })();
  function foilShape(ctx, x, y, c, a, fill = '#aab3c7', stroke = EDGE) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.beginPath();
    FOIL.forEach(([u, v], i) => i ? ctx.lineTo(u * c, v * c) : ctx.moveTo(u * c, v * c)); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
  // streamlines flowing left to right past an aerofoil centred at (cx, cy): the lines bend over it, crowd and run faster above it,
  // rise a little in front of it and are turned down behind it (more for a bigger angle a)
  const OFF = [-1.45, -1, -0.62, -0.3, 0.3, 0.62, 1, 1.45];
  const flowLines = (ctx, cx, cy, c, a, x0, x1, col = '#6f95c9') => { const t = now(), ad = Math.max(0, a / DEG);
    OFF.forEach(f => { const d = f * c * 0.28, up = d < 0, k = 1 / (1 + Math.max(0, Math.abs(d) - 0.1 * c) / (0.17 * c));
      ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.setLineDash([12, 9]); ctx.lineDashOffset = -t * (up ? 78 : 52); ctx.beginPath();
      for (let x = x0; x <= x1; x += 8) { const u = (x - cx) / c, g = Math.exp(-(((u + 0.05) / 0.5) ** 2)), turn = (5 + 1.4 * ad) * c / 300 * Math.tanh(u / 0.6) * k;
        const y = cy + d + turn + (up ? -(0.08 * c + 0.012 * ad * c) * g * k : (0.035 * c) * g * k); x === x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      ctx.stroke(); }); ctx.setLineDash([]); ctx.lineDashOffset = 0; };
  // aerofoil centred on (cx, cy): leading edge found from the chord and the angle
  const foilAt = (ctx, cx, cy, c, a, fill, stroke) => foilShape(ctx, cx - c / 2 * Math.cos(a), cy - c / 2 * Math.sin(a), c, a, fill, stroke);

  /* ---- choice round: picture on the left, four boxes on the right; long answers shrink or wrap onto two lines ---- */
  const FONT = s => '800 ' + s + 'px Nunito, "Noto Sans", sans-serif';
  const wrap = (ctx, s, maxW) => { const rows = []; let cur = ''; s.split(' ').forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); return rows; };
  const fit = (ctx, s, maxW) => { ctx.save(); let out = null;
    for (let z = 20; z >= 17 && !out; z--) { ctx.font = FONT(z); if (ctx.measureText(s).width <= maxW) out = { z, rows:[s] }; }
    for (let z = 18; z >= 10 && !out; z--) { ctx.font = FONT(z); const r = wrap(ctx, s, maxW); if (r.length <= 2 && r.every(x => ctx.measureText(x).width <= maxW)) out = { z, rows:r }; }
    if (!out) { ctx.font = FONT(10); out = { z:10, rows:wrap(ctx, s, maxW).slice(0, 2) }; } ctx.restore(); return out; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK, f = fit(ctx, T(o), 340), lh = f.z + 5, b0 = y + 37 - (f.rows.length - 1) * lh / 2 + f.z * 0.35;
      txt(ctx, 'ABCD'[i], 540, y + 44, col, 20); f.rows.forEach((s, j) => txt(ctx, s, 574, b0 + j * lh, col, f.z)); }); };
    return r; };

  /* ---------------- round pictures ---------------- */
  // R1: the take-off run; the lift arrow grows with the slider
  const r1 = (ctx, v) => { sky(ctx, 20, 112, 660, 394); const t = now();
    ctx.save(); U.rr(ctx, 20, 112, 660, 394, 16); ctx.clip(); ctx.fillStyle = '#8fbf7a'; ctx.fillRect(20, 448, 660, 60); ctx.fillStyle = '#6b7280'; ctx.fillRect(20, 440, 660, 26);
    for (let k = 0; k < 9; k++) { const x = 20 + ((k * 90 + t * 110) % 810) - 90; line(ctx, x, 453, x + 46, 453, '#f4f4f4', 3); } ctx.restore();
    streaks(ctx, 20, 112, 660, 300, 110);
    const x = 330, y = 402; plane(ctx, x, y, 1.3, 0, { gear:true });
    const L = Math.max(0, Math.min(100, v)) * 2.5; if (L > 3) { arrow(ctx, x + 4, y + 10, x + 4, y + 10 - L, GRN, 5); txt(ctx, 'L', x + 18, y + 4 - L, GRN, 20); }
    data(ctx, ['ρ = 1.2 kg/m³', 'v = 50 m/s', 'S = 20 m²', 'C_L = 1.2']); };
  // R2: level cruise with the four forces (lift = weight, thrust = drag); the inset wing tilts more for a bigger C_L
  const r2 = (ctx, v) => { sky(ctx, 20, 112, 660, 394); streaks(ctx, 20, 112, 660, 220, 150); const t = now();
    const x = 340, y = 236 + 3 * Math.sin(t * 0.9); plane(ctx, x, y, 1.1, 0.012 * Math.sin(t * 0.7));
    arrow(ctx, x, y - 6, x, y - 82, GRN, 4); txt(ctx, 'L', x + 10, y - 70, GRN, 20); arrow(ctx, x, y + 6, x, y + 82, RED, 4); txt(ctx, 'W', x + 10, y + 78, RED, 20);
    arrow(ctx, x - 150, y - 26, x - 210, y - 26, BLU, 4); txt(ctx, 'T', x - 214, y - 36, BLU, 20); arrow(ctx, x + 152, y, x + 212, y, ORG, 4); txt(ctx, 'D', x + 208, y - 12, ORG, 20);
    ctx.fillStyle = 'rgba(255,255,255,.75)'; U.rr(ctx, 40, 348, 620, 146, 14); ctx.fill();
    const a = Math.max(-2, Math.min(15, 9 * v)) * DEG; flowLines(ctx, 350, 421, 190, a, 56, 644); foilAt(ctx, 350, 421, 190, a);
    data(ctx, ['m = 3000 kg', 'g = 10 m/s²', 'ρ = 1.2 kg/m³', 'v = 100 m/s', 'S = 20 m²']); };
  // R3 (choice): the jet in cruise with its drag arrow and the eddies it leaves behind; one fixed picture, nothing compares the two speeds
  const r3 = ctx => { sky(ctx, 20, 112, 480, 394); streaks(ctx, 20, 112, 480, 394, 160); const t = now();
    const x = 230, y = 330 + 3 * Math.sin(t * 0.8); plane(ctx, x, y, 1.0, 0.01 * Math.sin(t * 0.6));
    ctx.save(); U.rr(ctx, 20, 112, 480, 394, 16); ctx.clip();
    for (let k = 0; k < 4; k++) { const p = (t * 0.5 + k / 4) % 1, ex = x + 150 + p * 120, ey = y + 30 + (k % 2 ? 10 : -10); ctx.globalAlpha = 0.7 * (1 - p);
      ctx.strokeStyle = '#8aa6cc'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ex, ey, 6 + 5 * p, t * 3 + k, t * 3 + k + 4.2); ctx.stroke(); ctx.globalAlpha = 1; }
    ctx.restore();
    arrow(ctx, x + 10, y + 40, x + 120, y + 40, ORG, 5); txt(ctx, 'D', x + 128, y + 46, ORG, 20);
    data(ctx, ['ρ = 1.2 kg/m³', 'C_D = 0.025', 'A = 20 m²'], 44, 156); };
  // R4: the engine cut open; air enters slowly and leaves fast (speeds in the ratio 50 : 450); the thrust arrow grows with the slider
  const HASH = i => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
  const DOTS = Array.from({ length: 18 }, (_, i) => [HASH(i), HASH(i + 40) * 2 - 1]);
  const r4 = (ctx, v) => { sky(ctx, 20, 112, 660, 394, 6); const t = now(), cy = 318;
    // inlet air (slow) and the jet (fast)
    ctx.save(); U.rr(ctx, 20, 112, 660, 394, 16); ctx.clip();
    DOTS.forEach(([p, f]) => { const xi = 30 + ((p * 150 + t * 14) % 150); dot(ctx, xi, cy + f * 60, '#5f8fd0', 4); });
    DOTS.forEach(([p, f]) => { const xe = 560 + ((p * 130 + t * 126) % 130); dot(ctx, xe, cy + f * 34, 'rgba(255,140,60,.8)', 4); });
    ctx.restore();
    // nacelle
    ctx.fillStyle = '#eef0f6'; ctx.strokeStyle = EDGE; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(180, cy - 84); ctx.lineTo(470, cy - 80); ctx.lineTo(560, cy - 44); ctx.lineTo(560, cy + 44); ctx.lineTo(470, cy + 80); ctx.lineTo(180, cy + 84);
    ctx.quadraticCurveTo(165, cy, 180, cy - 84); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#dde3ee'; ctx.beginPath(); ctx.moveTo(196, cy - 66); ctx.lineTo(466, cy - 62); ctx.lineTo(546, cy - 32); ctx.lineTo(546, cy + 32); ctx.lineTo(466, cy + 62); ctx.lineTo(196, cy + 66); ctx.closePath(); ctx.fill();
    // fan, compressor, combustor, turbine
    const bl = (bx, h, n, w) => { for (let k = 0; k < n; k++) { const a = t * w + k * TAU / n, yy = cy + h * Math.cos(a), sh = 0.5 + 0.5 * Math.sin(a); line(ctx, bx - 4, yy, bx + 4, yy, sh > 0.5 ? '#4d5568' : '#9aa1b2', 4); } line(ctx, bx, cy - h, bx, cy + h, 'rgba(77,85,104,.25)', 1); };
    bl(214, 62, 10, 1.6); [258, 282, 306].forEach((bx, i) => bl(bx, 48 - i * 6, 8, 2)); bl(440, 40, 8, 2); bl(462, 40, 8, 2);
    const glow = 0.55 + 0.15 * Math.sin(t * 2); ctx.fillStyle = 'rgba(255,128,40,' + glow.toFixed(2) + ')'; U.rr(ctx, 336, cy - 34, 84, 68, 18); ctx.fill();
    ctx.fillStyle = '#5d6475'; U.rr(ctx, 214, cy - 9, 260, 18, 9); ctx.fill(); ctx.fillStyle = '#9aa1b2'; ctx.beginPath(); ctx.moveTo(474, cy - 9); ctx.lineTo(520, cy); ctx.lineTo(474, cy + 9); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c9cfdc'; ctx.beginPath(); ctx.ellipse(204, cy, 16, 22, 0, 0, TAU); ctx.fill();
    const L = Math.max(0, Math.min(30, v)) * 10; if (L > 3) { arrow(ctx, 470, cy - 104, 470 - L, cy - 104, BLU, 5); txt(ctx, 'T', 452 - L, cy - 98, BLU, 20); }
    data(ctx, ['ṁ = 20 kg/s', 'v₀ = 50 m/s', 'v_e = 450 m/s']); };
  // R5: a model wing on a balance in a school wind tunnel; the balance dial follows the slider
  const r5 = (ctx, v) => { const t = now(), cx = 360, cy = 318, c = 230, a = 12 * DEG;
    ctx.fillStyle = '#f4f8fe'; ctx.fillRect(30, 150, 650, 320); line(ctx, 30, 150, 680, 150, EDGE, 6); line(ctx, 30, 470, 680, 470, EDGE, 6);
    for (let k = 0; k < 9; k++) line(ctx, 44, 162 + k * 36, 44, 186 + k * 36, '#b7bfd0', 4);
    flowLines(ctx, cx, cy, c, a, 60, 672, '#7aa0d2'); foilAt(ctx, cx, cy, c, a);
    line(ctx, cx, cy + 14, cx, 470, '#7d8496', 5); ctx.fillStyle = '#5d6475'; U.rr(ctx, cx - 40, 470, 80, 30, 6); ctx.fill();
    arrow(ctx, cx - 20, cy - 10, cx - 20, cy - 10 - 24 * 6, GRN, 5); txt(ctx, 'L', cx - 8, cy - 140, GRN, 20); arrow(ctx, cx - 20, cy - 10, cx - 20 + 7 * 6, cy - 10, ORG, 5); txt(ctx, 'D', cx + 28, cy - 2, ORG, 20);
    data(ctx, ['L = 24 N', 'D = 7 N']);
    const gx = 810, gy = 400, R = 62; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(gx, gy, R, 0, TAU); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 3; ctx.stroke();
    const A = n => Math.PI * 0.75 + n / 60 * Math.PI * 1.5;
    for (let n = 0; n <= 60; n += 10) { const q = A(n); line(ctx, gx + (R - 10) * Math.cos(q), gy + (R - 10) * Math.sin(q), gx + R * Math.cos(q), gy + R * Math.sin(q), EDGE, 2); txt(ctx, String(n), gx + (R - 24) * Math.cos(q), gy + (R - 24) * Math.sin(q) + 5, SOFT, 12, 'center'); }
    const q = A(Math.max(0, Math.min(60, v))) + 0.01 * Math.sin(t * 2.4); line(ctx, gx, gy, gx + (R - 14) * Math.cos(q), gy + (R - 14) * Math.sin(q), VIO, 4); dot(ctx, gx, gy, VIO, 5); txt(ctx, 'N', gx, gy + 34, SOFT, 14, 'center'); };
  // R6: a delta-wing ultralight from above (nose left, pusher propeller at the back); square-metre tiles count up with the slider
  const r6 = (ctx, v) => { sky(ctx, 20, 112, 660, 394, 8); streaks(ctx, 20, 112, 660, 394, 90, 'rgba(255,255,255,.95)'); const t = now(), m = 34, ax = 230, cy = 310 + 2 * Math.sin(t * 0.8), bx = ax + 5 * m;
    ctx.save(); U.rr(ctx, 20, 112, 660, 394, 16); ctx.clip(); ctx.fillStyle = 'rgba(40,50,80,.08)'; ctx.beginPath(); ctx.moveTo(ax + 30, cy + 40); ctx.lineTo(bx + 30, cy - 5 * m + 40); ctx.lineTo(bx + 30, cy + 5 * m + 40); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#f6c24a'; ctx.strokeStyle = '#8a6a1c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ax, cy); ctx.lineTo(bx, cy - 5 * m); ctx.lineTo(bx, cy + 5 * m); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = FUS; ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(ax + 100, cy, 70, 13, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = GLASS; ctx.beginPath(); ctx.ellipse(ax + 62, cy, 16, 8, 0, 0, TAU); ctx.fill(); line(ctx, ax + 168, cy, bx + 14, cy, EDGE, 3);
    const pl = 34 * Math.abs(Math.cos(t * 3)) + 4; line(ctx, bx + 16, cy - pl, bx + 16, cy + pl, '#3f4456', 5);
    dash(ctx, ax, cy + 4, bx, cy + 4, ORG, 2.5); dash(ctx, bx + 46, cy - 5 * m, bx + 46, cy + 5 * m, VIO, 2.5); line(ctx, bx + 4, cy - 5 * m, bx + 52, cy - 5 * m, '#9aa0b5', 1); line(ctx, bx + 4, cy + 5 * m, bx + 52, cy + 5 * m, '#9aa0b5', 1);
    txt(ctx, 'b = 10 m', bx + 56, cy + 6, VIO, 18); txt(ctx, 'h = 5 m', ax + 8, cy + 5 * m - 8, ORG, 18);
    line(ctx, ax, cy + 12, ax, cy + 5 * m + 10, '#9aa0b5', 1); dash(ctx, ax, cy + 5 * m + 4, bx, cy + 5 * m + 4, ORG, 2);
    const n = Math.round(Math.max(0, Math.min(80, v))); for (let i = 0; i < 80; i++) { const x = 712 + (i % 10) * 20, y = 232 + Math.floor(i / 10) * 20;
      ctx.fillStyle = i < n ? 'rgba(123,92,255,.55)' : '#fff'; ctx.fillRect(x, y, 17, 17); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 1; ctx.strokeRect(x, y, 17, 17); }
    ctx.fillStyle = 'rgba(123,92,255,.55)'; ctx.fillRect(712, 410, 17, 17); txt(ctx, '= 1 m²', 736, 424, SOFT, 15); };
  // R7: the cabin as a cylinder (nose and tail shown faintly); air circulates inside; the volume gauge follows the slider
  const CAB = Array.from({ length: 16 }, (_, i) => [(i * 0.618) % 1, (i % 4) / 3]);
  const r7 = (ctx, v) => { sky(ctx, 20, 112, 660, 394, 6); const t = now(), x0 = 120, x1 = 580, cy = 300, r = 46, ex = 14;
    ctx.save(); ctx.globalAlpha = 0.45; ctx.fillStyle = FUS; ctx.strokeStyle = EDGE; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x0, cy - r); ctx.quadraticCurveTo(52, cy - r + 6, 40, cy + 8); ctx.quadraticCurveTo(60, cy + r, x0, cy + r); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x1, cy - r); ctx.lineTo(668, cy - 22); ctx.lineTo(668, cy - 4); ctx.lineTo(x1, cy + r); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(610, cy - 36); ctx.lineTo(640, cy - 110); ctx.lineTo(664, cy - 110); ctx.lineTo(668, cy - 22); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.fillStyle = '#f3f6fc'; ctx.fillRect(x0, cy - r, x1 - x0, 2 * r); line(ctx, x0, cy - r, x1, cy - r, EDGE, 3); line(ctx, x0, cy + r, x1, cy + r, EDGE, 3);
    ctx.strokeStyle = EDGE; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x1, cy, ex, r, 0, -Math.PI / 2, Math.PI / 2); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.rect(x0, cy - r + 3, x1 - x0, 2 * r - 6); ctx.clip();
    CAB.forEach(([p, f]) => { const x = x0 + ((p * (x1 - x0) + t * 40) % (x1 - x0)), y = cy - 28 + f * 56 + 4 * Math.sin(t * 1.5 + p * 9); dot(ctx, x, y, 'rgba(95,143,208,.55)', 3.5); }); ctx.restore();
    for (let i = 0; i < 12; i++) { ctx.fillStyle = '#7ea0d6'; U.rr(ctx, x0 + 26 + i * 36, cy - 12, 12, 10, 3); ctx.fill(); }
    ctx.fillStyle = '#e3e8f2'; ctx.beginPath(); ctx.ellipse(x0, cy, ex, r, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 3; ctx.stroke();
    arrow(ctx, x0, cy, x0, cy - r + 2, ORG, 3); dot(ctx, x0, cy, ORG, 4); txt(ctx, 'r = 1 m', x0 - 6, cy - r - 12, ORG, 18, 'center');
    line(ctx, x0, cy + r + 8, x0, cy + r + 40, '#9aa0b5', 1); line(ctx, x1, cy + r + 8, x1, cy + r + 40, '#9aa0b5', 1); dash(ctx, x0, cy + r + 30, x1, cy + r + 30, VIO, 2.5);
    txt(ctx, 'L = 10 m', (x0 + x1) / 2, cy + r + 56, VIO, 18, 'center'); data(ctx, ['π ≈ 3.14'], 712, 232);
    const gx = 790, gy0 = 470, gh = 200, f = Math.max(0, Math.min(100, v)) / 100; ctx.fillStyle = '#fff'; ctx.fillRect(gx, gy0 - gh, 44, gh);
    ctx.fillStyle = 'rgba(123,92,255,.5)'; ctx.fillRect(gx, gy0 - gh * f, 44, gh * f); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.strokeRect(gx, gy0 - gh, 44, gh);
    [0, 50, 100].forEach(k => { line(ctx, gx + 44, gy0 - gh * k / 100, gx + 52, gy0 - gh * k / 100, EDGE, 2); txt(ctx, k + ' m³', gx + 56, gy0 - gh * k / 100 + 5, SOFT, 14); }); };
  // R8: an aerofoil in the airflow and the jet pitching gently; the angle of attack is marked (fixed, neutral motion)
  const r8 = ctx => { sky(ctx, 20, 112, 480, 394, 10); const t = now(), p = 1.5 * Math.sin(t * 0.8) * DEG, a = 7 * DEG + p, cx = 262, cy = 360, c = 250;
    plane(ctx, 260, 186, 0.85, p * 1.5);
    flowLines(ctx, cx, cy, c, a, 34, 490); foilAt(ctx, cx, cy, c, a);
    const lx = cx - c / 2 * Math.cos(a), ly = cy - c / 2 * Math.sin(a); dash(ctx, lx - 40, ly, lx + c + 30, ly, '#9aa0b5', 1.5);
    dash(ctx, lx - 40 * Math.cos(a), ly - 40 * Math.sin(a), lx + (c + 30) * Math.cos(a), ly + (c + 30) * Math.sin(a), ORG, 1.5);
    ctx.strokeStyle = ORG; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(lx, ly, c + 22, 0, a); ctx.stroke(); txt(ctx, 'α', lx + c + 30, ly + 22, ORG, 20); };

  /* ================= H96 · Aircraft forces ================= */
  G('w-transport')('H96', 'hsaero', '✈️', 'Aircraft Forces', 'Flight: L = ½ρv²SC_L, F_D = ½ρC_D A v², T = ṁ(v_e − v₀)',
    'Four forces act on an aircraft: <b>lift</b> up, <b>weight</b> down, <b>thrust</b> forward and <b>drag</b> back. The wing turns the passing air downward, and the air pushes the wing up with <b>L = ½ρv²SC_L</b> (air density ρ, speed v, wing area S, lift coefficient C_L). In steady level flight <b>lift = weight</b> and <b>thrust = drag</b>. Drag follows the same pattern, <b>F_D = ½ρC_D A v²</b>, so <b>doubling the speed gives 4× the drag</b>. A jet engine throws air backwards faster than it came in, and the thrust is <b>T = ṁ(v_e − v₀)</b>. Lift and drag are at right angles, so the total air force is <b>R = √(L² + D²)</b>. Raising the nose (a bigger <b>angle of attack</b>) gives more lift only up to about 15°; beyond that the airflow breaks away and the wing <b>stalls</b>. Simple shapes give sizes: a delta wing is a triangle (½bh) and the cabin is close to a cylinder (πr²L).',
    'L = ½ρv²SC_L      level flight: L = W = mg, so C_L = W ÷ (½ρv²S)      F_D = ½ρC_D A v²      T = ṁ(v_e − v₀)      R = √(L² + D²)      delta wing area = ½bh      cylinder volume = πr²L',
    'Square the speed first, then multiply by ½, ρ, the area and the coefficient. For level flight set lift equal to weight (mg). Thrust uses the speed the air gains. Lift and drag are at right angles, so combine them with Pythagoras.',
    'Hold a flat piece of card in front of a desk fan and tilt its front edge up a little: you feel it pushed up and back. Tilt it more and more: at a steep angle it suddenly shakes and the upward push gets weaker. That is a stall.',
    [ pic('Lift at take-off', 'A light jet speeds down the runway at <b>v = 50 m/s</b>. Its wings have area <b>S = 20 m²</b>, the flaps give <b>C_L = 1.2</b> and the air density is <b>ρ = 1.2 kg/m³</b>. Set the lift <b>L = ½ρv²SC_L</b>, in kN.', 36, [0, 100, 1, 'lift (kN)'],
        'L = ½ρv²SC_L = 0.5 × 1.2 × 50² × 20 × 1.2 = 0.5 × 1.2 × 2500 × 20 × 1.2 = 36 000 N = 36 kN. Forgetting to square the speed would give only 0.72 kN.', r1),
      pic('Lift coefficient for cruise', 'The same jet has a mass of <b>3000 kg</b> and cruises level at <b>v = 100 m/s</b> (ρ = 1.2 kg/m³, S = 20 m², g = 10 m/s²). In level flight lift equals weight. Set the lift coefficient C_L it needs.', 0.25, [0, 1.5, 0.05, 'lift coefficient C_L'],
        'W = mg = 3000 × 10 = 30 000 N. ½ρv²S = 0.5 × 1.2 × 100² × 20 = 120 000 N, so C_L = 30 000 ÷ 120 000 = 0.25. Flying fast, the wing needs only a small angle of attack.', r2),
      chp('Drag at double speed', 'The jet cruises at <b>100 m/s</b> with a drag coefficient <b>C_D = 0.025</b> based on its wing area <b>A = 20 m²</b> (ρ = 1.2 kg/m³), and its drag is <b>F_D = ½ρC_D A v²</b>. The pilot doubles the speed to <b>200 m/s</b>. What is the drag now, and why?', ['6 kN: drag grows in step with the speed', '12 kN: drag grows with v², and 2² = 4', '3 kN: C_D is unchanged, so the drag is too', '24 kN: drag grows with v³, and 2³ = 8'], 2,
        'At 100 m/s, F_D = 0.5 × 1.2 × 0.025 × 20 × 100² = 3000 N = 3 kN. At 200 m/s, v² = 40 000 = 4 × 10 000, so F_D = 4 × 3 kN = 12 kN. Twice as much air is pushed aside each second, and each bit of it is pushed twice as fast.', r3),
      pic('Jet thrust', 'On the take-off run at <b>50 m/s</b>, the engine swallows <b>20 kg</b> of air every second and blasts it out at <b>450 m/s</b>. Set the thrust <b>T = ṁ(v_e − v₀)</b>, in kN.', 8, [0, 30, 0.5, 'thrust (kN)'],
        'T = 20 × (450 − 50) = 20 × 400 = 8000 N = 8 kN. Only the speed the engine adds counts: using 450 m/s alone would give 9 kN.', r4),
      pic('Total wing force', 'In a school wind tunnel a model wing at a steep angle feels <b>lift 24 N</b> upward and <b>drag 7 N</b> backward. Set the size of the total air force <b>R = √(L² + D²)</b>, in N.', 25, [0, 60, 1, 'resultant force (N)'],
        'R = √(24² + 7²) = √(576 + 49) = √625 = 25 N. Lift and drag are at right angles, so they combine by Pythagoras; just adding them would wrongly give 31 N.', r5),
      pic('Delta wing area', 'A small delta-wing ultralight has a triangular wing with span <b>b = 10 m</b> and root length <b>h = 5 m</b> from nose to trailing edge. Set the wing area <b>½bh</b>, in m².', 25, [0, 80, 1, 'wing area (m²)'],
        'Area = ½ × b × h = 0.5 × 10 × 5 = 25 m². Forgetting the ½ would give 50 m², the rectangle around the triangle.', r6),
      pic('Cabin volume', 'The jet\'s cabin is close to a cylinder of radius <b>r = 1 m</b> and length <b>L = 10 m</b>. Set its volume <b>πr²L</b>, in m³ (π ≈ 3.14).', 31.4, [0, 100, 0.2, 'volume (m³)'],
        'V = πr²L = 3.14 × 1² × 10 = 31.4 m³. The air-conditioning must keep all of this air fresh and pressurised; using the diameter 2 m instead of the radius would give 4 times too much.', r7),
      chp('Raise the nose', 'The pilot raises the nose a little at a time, so the wing meets the air at a bigger <b>angle of attack</b>. What happens to the lift?', ['Lift falls at every angle', 'Lift rises, until the wing stalls', 'Lift rises at any angle, without limit', 'Lift stays the same; only drag rises'], 2,
        'Tilting the wing more turns more air downward, so lift grows, roughly in step with the angle, up to about 15°. Beyond that the air can no longer follow the curved upper surface: it breaks away in swirls and the lift drops suddenly. That is the stall.', r8) ]);
})();
