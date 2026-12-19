/* ================= HIGH SCHOOL · Real world · Seed Coating Drum (syllabus topic H91) =================
   A seed coating drum seen end-on: a hopper trickling seeds down a chute, the slowly turning drum with lifter ribs
   and the seed bed rolling up the rising wall and cascading down its sloping surface, a fine binder mist from a
   nozzle, warm air blowing across, and coated pellets leaving down a chute onto a gently shaking sieve.
   All the stages run together on screen (as in a continuous coater), so the picture never acts out the batch order
   asked in round 8. Each pellet's coat grows a little as it goes round (its own loop), then a fresh seed takes its place.
   Eight rounds: coating mass from a percentage, spray time = volume ÷ flow rate, critical drum speed N = 42.3 ÷ √D,
   seeds in 1 kg, why pellets help precision planters (choice), batch throughput per hour, coat thickness from a
   volume ratio, and the order of the batch stages (choice). Placed in Real World → Food & Farming. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Food & Farming · Seed Coating Drum';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => (typeof ANIM_NOW === 'function' ? ANIM_NOW() : 0);   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, STEEL = '#8c93a6', DARK = '#5d6475', PIPE = '#6d8fbf', SEED = '#9a6b3c', COAT = '#5fae78', COAT2 = '#8fd0a0';
  const FONT = s => '800 ' + s + 'px Nunito, "Noto Sans", sans-serif';
  const frac = x => x - Math.floor(x);
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(13, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const pipe = (ctx, pts, col = PIPE, lw = 7) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const flow = (ctx, pts, col, lw, speed) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash([7, 7]); ctx.lineDashOffset = -now() * speed; ctx.beginPath();
    pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; };
  // a pellet: seed (brown) with a coat ring of thickness c px, turned by angle a
  const pellet = (ctx, x, y, r, c, a) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    if (c > 0.2) { ctx.fillStyle = COAT; ctx.beginPath(); ctx.ellipse(0, 0, r + c, (r + c) * 0.86, 0, 0, TAU); ctx.fill(); }
    ctx.fillStyle = SEED; ctx.beginPath(); ctx.ellipse(0, 0, r * (c > 0.2 ? 0.78 : 1), r * (c > 0.2 ? 0.6 : 0.7), 0, 0, TAU); ctx.fill(); ctx.restore(); };
  // a part label with a thin leader line; side 'r' puts the text right of (lx, ly), 'l' left of it; long labels wrap
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 100) => { line(ctx, px, py, lx + (side === 'r' ? -4 : 4), ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    const s = T(key); ctx.save(); ctx.font = FONT(14); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); ctx.restore();
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 16, '#4a4f63', 14, side === 'r' ? 'left' : 'right')); };
  const data = (ctx, list, x = 530, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));

  /* ---- the machine (left, x 20…510) ----
     drum centre (CX, CY), shell radius R; it turns anticlockwise on screen, so the right-hand wall rises.
     The seed bed sits between angles MID ± 67° (screen angles, y down); its surface is the chord between them. */
  const CX = 285, CY = 318, R = 118, W = 0.55, MID = 77.5 * Math.PI / 180;
  // three nested lanes: carried up with the wall (rigid turning), then cascading down their own chord, 2.5× faster
  const LANES = [[104, 40, 14], [91, 51, 11], [78, 61, 8]].map(([r, h, n], d) => { const al = Math.acos(h / r), Lw = r * 2 * al, Lc = 2 * r * Math.sin(al), tw = Lw / (W * r), tc = Lc / (2.5 * W * r);
    return { r, al, n, d, fw: tw / (tw + tc), per: tw + tc }; });
  const lanePos = (L, u) => { if (u < L.fw) { const th = MID + L.al - (u / L.fw) * 2 * L.al; return [CX + L.r * Math.cos(th), CY + L.r * Math.sin(th)]; }
    const k = (u - L.fw) / (1 - L.fw), a = MID - L.al, b = MID + L.al, x0 = CX + L.r * Math.cos(a), y0 = CY + L.r * Math.sin(a), x1 = CX + L.r * Math.cos(b), y1 = CY + L.r * Math.sin(b);
    const bump = L.d === 0 ? -5 * Math.sin(Math.PI * k) : 0; return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k + bump]; };
  // fixed mist droplets (angle in the cone, phase)
  const MIST = []; for (let k = 0; k < 30; k++) MIST.push([((k * 0.618) % 1 - 0.5) * 0.9, (k * 0.377) % 1]);
  // seeds piled in the hopper (fixed)
  const HOP = []; for (let k = 0; k < 22; k++) { const a = frac(Math.sin(k * 12.9898) * 43758.5453), b = frac(Math.sin(k * 78.233) * 12345.678); HOP.push([72 + a * 86, 136 + b * 34 + (Math.abs(a - 0.5) * 18)]); }
  // core seeds below the inner lane (they only jiggle)
  const CORE = [[-6, 92], [12, 96], [-22, 84], [26, 86], [2, 82]];

  const machine = (ctx, o = {}) => { const t = now(), ang = -W * t;
    // floor and base frame
    line(ctx, 30, 505, 500, 505, '#c3c8d6', 3);
    ctx.fillStyle = '#7d8496'; U.rr(ctx, 160, 458, 230, 12, 4); ctx.fill(); line(ctx, 175, 470, 175, 503, DARK, 6); line(ctx, 375, 470, 375, 503, DARK, 6);
    // motor and belt to the left support roller
    ctx.fillStyle = '#7d8496'; U.rr(ctx, 110, 430, 46, 34, 6); ctx.fill(); circ(ctx, 145, 447, 9, '#c9cfdc', DARK, 2);
    line(ctx, 145, 438, 225, 437, '#3f4456', 2.5); line(ctx, 145, 456, 225, 455, '#3f4456', 2.5);
    const ma = t * 3; line(ctx, 145, 447, 145 + 8 * Math.cos(ma), 447 + 8 * Math.sin(ma), DARK, 2);
    // support rollers under the drum (they turn the other way to the drum)
    [[225, 446], [345, 446]].forEach(([x, y]) => { circ(ctx, x, y, 12, '#c9cfdc', DARK, 2.5); const a = t * W * R / 12; line(ctx, x, y, x + 10 * Math.cos(a), y + 10 * Math.sin(a), DARK, 2); });
    // hopper with seeds, and the chute into the drum mouth; seeds slide down the chute
    ctx.fillStyle = '#e8ebf3'; ctx.beginPath(); ctx.moveTo(60, 122); ctx.lineTo(170, 122); ctx.lineTo(132, 190); ctx.lineTo(98, 190); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    HOP.forEach(([x, y], k) => { if (y > 128 && Math.abs(x - 115) < 55 - (y - 122) * 0.25) pellet(ctx, x, y + 0.8 * Math.sin(t * 1.1 + k), 3.4, 0, k); });
    pipe(ctx, [[115, 192], [205, 262]], '#b8bfcf', 12);
    for (let k = 0; k < 4; k++) { const p = frac(t * 0.35 + k / 4); pellet(ctx, 115 + 90 * p, 192 + 70 * p - 3, 3.4, 0, p * 6); }
    // binder tank, pump line and nozzle (top right), with the binder moving along the pipe
    ctx.fillStyle = '#eef3fb'; U.rr(ctx, 405, 122, 78, 56, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = 'rgba(120,190,140,.55)'; U.rr(ctx, 408, 146, 72, 29, 8); ctx.fill();
    const npts = [[405, 165], [300, 165], [300, 222]]; pipe(ctx, npts, PIPE, 6); flow(ctx, npts, '#d9f0df', 2.5, 16);
    // warm-air blower (right): box with a turning fan
    ctx.fillStyle = '#f6efe6'; U.rr(ctx, 432, 262, 62, 64, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    for (let k = 0; k < 3; k++) { const a = t * 4 + k * TAU / 3; ctx.fillStyle = '#c98a4a'; ctx.beginPath(); ctx.ellipse(463 + 11 * Math.cos(a), 294 + 11 * Math.sin(a), 11, 4.5, a, 0, TAU); ctx.fill(); }
    circ(ctx, 463, 294, 4, DARK);
    // the drum: shell, inside, lifter ribs
    circ(ctx, CX, CY, R, '#f4f6fb', STEEL, 10);
    for (let k = 0; k < 6; k++) { const a = ang + k * TAU / 6; ctx.save(); ctx.translate(CX + (R - 9) * Math.cos(a), CY + (R - 9) * Math.sin(a)); ctx.rotate(a); ctx.fillStyle = '#a7adbd'; U.rr(ctx, -6, -9, 12, 18, 3); ctx.fill(); ctx.restore(); }
    // warm air drifting across the space above the bed (right to left)
    ctx.save(); ctx.beginPath(); ctx.arc(CX, CY, R - 6, 0, TAU); ctx.clip();
    [[268, 0], [292, 1.3], [244, 2.1]].forEach(([y, ph]) => { const pts = []; for (let x = 400; x >= 190; x -= 10) pts.push([x, y + 4 * Math.sin(x * 0.05 + ph)]); flow(ctx, pts, 'rgba(232,140,60,.55)', 2.5, 22); });
    // the bed: a soft fill under the surface chord
    const a0 = MID - 67.4 * Math.PI / 180, a1 = MID + 67.4 * Math.PI / 180; ctx.fillStyle = 'rgba(160,120,70,.16)'; ctx.beginPath(); ctx.arc(CX, CY, R - 6, a0, a1); ctx.closePath(); ctx.fill();
    // seeds and pellets moving round their lanes; each coat grows over four of its loops, then a fresh seed starts
    const c0 = o.coat != null ? o.coat : 2.2;
    CORE.forEach(([dx, dy], k) => pellet(ctx, CX + dx + Math.sin(t * 0.9 + k) * 1.2, CY + dy, 4, c0 * 0.6, k + 0.3 * Math.sin(t + k)));
    LANES.forEach(L => { for (let i = 0; i < L.n; i++) { const q = t / L.per + i / L.n, u = frac(q), g = frac((q + L.d * 0.37 + i * 0.29) / 4), [x, y] = lanePos(L, u);
      pellet(ctx, x, y, 4, c0 * (0.3 + 0.7 * g), ang * 2 + i * 1.7 + L.d); } });
    // the fine binder mist from the nozzle, falling onto the bed surface
    MIST.forEach(([da, ph]) => { const p = frac(t * 0.6 + ph), d = 10 + p * 105, a = Math.PI / 2 + 0.05 + da; ctx.globalAlpha = 0.75 * (1 - p); dot(ctx, 300 + d * Math.cos(a), 228 + d * Math.sin(a), '#5aa874', 1.8); });
    ctx.globalAlpha = 1; ctx.restore();
    ctx.fillStyle = DARK; ctx.beginPath(); ctx.moveTo(294, 220); ctx.lineTo(306, 220); ctx.lineTo(303, 232); ctx.lineTo(297, 232); ctx.closePath(); ctx.fill();
    circ(ctx, CX, CY, R, null, STEEL, 10); circ(ctx, CX, CY, 8, DARK);
    // warm-air duct into the drum
    ctx.fillStyle = '#e7d9c8'; ctx.fillRect(402, 282, 30, 24);
    // discharge chute to the shaking sieve; pellets leave along it, dust falls through the mesh
    pipe(ctx, [[372, 412], [408, 462]], '#b8bfcf', 12);
    const sx = 2.5 * Math.sin(t * TAU * 0.9);
    ctx.save(); ctx.translate(sx, 0); ctx.fillStyle = '#e8ebf3'; U.rr(ctx, 398, 462, 102, 14, 4); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    for (let x = 404; x < 498; x += 7) line(ctx, x, 464, x, 474, '#a3a9b8', 1); ctx.restore();
    for (let k = 0; k < 3; k++) { const p = frac(t * 0.3 + k / 3); if (p < 0.45) { const q = p / 0.45; pellet(ctx, 372 + 36 * q, 412 + 50 * q - 3, 4, c0, q * 5); } else { const q = (p - 0.45) / 0.55; pellet(ctx, 410 + 84 * q + sx, 456, 4, c0, q * 8); } }
    for (let k = 0; k < 5; k++) { const p = frac(t * 0.5 + k * 0.21); ctx.globalAlpha = 1 - p; dot(ctx, 470 + k * 6 + sx * 0.5, 478 + p * 14, '#b59a7a', 1.6); } ctx.globalAlpha = 1;
    if (o.tags) o.tags.forEach(k => TAGS[k](ctx)); };
  const TAGS = {
    hopper: ctx => tag(ctx, 'hopper', 150, 140, 178, 136, 'r'),
    binder: ctx => tag(ctx, 'binder', 444, 178, 420, 206, 'r', 80),
    nozzle: ctx => tag(ctx, 'nozzle', 296, 224, 262, 186, 'l'),
    drum: ctx => tag(ctx, 'drum', CX + R * Math.cos(2.9), CY + R * Math.sin(2.9), 150, 372, 'l', 120),
    air: ctx => tag(ctx, 'warm air', 470, 326, 424, 352, 'r', 80),
    sieve: ctx => tag(ctx, 'sieve', 424, 476, 416, 499, 'r', 80),
  };

  /* ---- choice round: the machine on the left, four option boxes on the right; long options shrink or wrap to two lines ---- */
  const optText = (ctx, s, x, y, maxW, col) => { ctx.save(); ctx.fillStyle = col; ctx.textBaseline = 'middle';
    for (let z = 20; z >= 15; z--) { ctx.font = FONT(z); if (ctx.measureText(s).width <= maxW) { ctx.fillText(s, x, y); ctx.restore(); return; } }
    const ws = s.split(' ');
    for (let z = 18; z >= 11; z--) { ctx.font = FONT(z); let best = null;
      for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), w = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (!best || w < best[2]) best = [a, b, w]; }
      if (best && best[2] <= maxW) { ctx.fillText(best[0], x, y - z * 0.6); ctx.fillText(best[1], x, y + z * 0.6); ctx.restore(); return; } }
    ctx.font = FONT(12); ctx.fillText(s, x, y, maxW); ctx.restore(); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 44, { size:20, color:on ? '#fff' : INK }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: the batch mass as two stacked blocks: 2 kg of seed and, on top, the coating set on the slider
  const r1 = (ctx, v) => { machine(ctx, { tags:['hopper', 'drum'] }); data(ctx, ['M = 2 kg', 'm = 15 % × M']);
    const x = 790, base = 480, k = 80, t = now(); line(ctx, 740, base, 900, base, DARK, 3);
    [0, 1, 2, 3].forEach(q => { line(ctx, 744, base - q * k, 752, base - q * k, DARK, 2); txt(ctx, q + ' kg', 738, base - q * k + 5, SOFT, 14, 'right'); });
    ctx.fillStyle = '#c9a074'; U.rr(ctx, x, base - 2 * k, 80, 2 * k, 6); ctx.fill(); txt(ctx, '2 kg', x + 40, base - k + 6, '#5a3c1e', 18, 'center');
    const h = Math.max(0, Math.min(1.1, v)) * k; if (h > 0.5) { ctx.fillStyle = COAT; U.rr(ctx, x, base - 2 * k - h, 80, h, 4); ctx.fill(); }
    for (let i = 0; i < 6; i++) { const p = frac(t * 0.5 + i / 6); ctx.globalAlpha = 1 - p; dot(ctx, x + 10 + i * 12, base - 2 * k - h - 44 + p * 40, '#5aa874', 2); } ctx.globalAlpha = 1; };
  // R2: a jug holding the binder, draining slowly to the nozzle; a clock shades the time set on the slider
  const r2 = (ctx, v) => { machine(ctx, { tags:['binder', 'nozzle'] }); data(ctx, ['V = 0.3 L', 'Q = 20 mL/min']);
    const jx = 560, jy = 310, jh = 150, t = now(); ctx.fillStyle = '#fff'; U.rr(ctx, jx, jy, 70, jh, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    const lv = jh * 0.75 * (1 - 0.06 * (0.5 - 0.5 * Math.cos(t * TAU / 8))); ctx.fillStyle = 'rgba(120,190,140,.6)'; ctx.fillRect(jx + 3, jy + jh - lv, 64, lv - 3);
    [100, 200, 300, 400].forEach((mL, i) => { const y = jy + jh - jh * 0.25 * (i + 1); line(ctx, jx + 70, y, jx + 80, y, DARK, 2); txt(ctx, mL + ' mL', jx + 84, y + 5, SOFT, 13); });
    pipe(ctx, [[jx + 35, jy + jh], [jx + 35, jy + jh + 22], [jx + 110, jy + jh + 22]], PIPE, 5); flow(ctx, [[jx + 35, jy + jh], [jx + 35, jy + jh + 22], [jx + 110, jy + jh + 22]], '#d9f0df', 2, 10);
    const x = 820, y = 372, Rc = 78, a0 = -Math.PI / 2, a1 = a0 + Math.max(0, Math.min(60, v)) / 60 * TAU; circ(ctx, x, y, Rc, '#fff', DARK, 3);
    ctx.fillStyle = 'rgba(123,92,255,.22)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, Rc - 4, a0, a1); ctx.closePath(); ctx.fill();
    for (let q = 0; q < 60; q += 5) { const a = a0 + q / 60 * TAU; line(ctx, x + (Rc - (q % 10 ? 7 : 12)) * Math.cos(a), y + (Rc - (q % 10 ? 7 : 12)) * Math.sin(a), x + Rc * Math.cos(a), y + Rc * Math.sin(a), DARK, 2); }
    [0, 20, 40].forEach(q => { const a = a0 + q / 60 * TAU; txt(ctx, String(q), x + (Rc - 28) * Math.cos(a), y + (Rc - 28) * Math.sin(a) + 6, SOFT, 15, 'center'); });
    line(ctx, x, y, x + (Rc - 18) * Math.cos(a1), y + (Rc - 18) * Math.sin(a1), VIO, 4); dot(ctx, x, y, VIO, 5); txt(ctx, 'min', x, y + Rc + 22, SOFT, 15, 'center'); };
  // R3: the drum end-on with its diameter marked; the small drum turns at a rate set by the slider (no change of behaviour at any value)
  const r3 = (ctx, v) => { machine(ctx, { tags:['drum'] }); data(ctx, ['N = 42.3 ÷ √D', 'D = 0.36 m']);
    const x = 800, y = 375, Rs = 82, a = -now() * Math.max(0, v) * 0.012 * TAU; circ(ctx, x, y, Rs, '#f4f6fb', STEEL, 8);
    for (let k = 0; k < 6; k++) { const b = a + k * TAU / 6; ctx.save(); ctx.translate(x + (Rs - 8) * Math.cos(b), y + (Rs - 8) * Math.sin(b)); ctx.rotate(b); ctx.fillStyle = '#a7adbd'; U.rr(ctx, -5, -8, 10, 16, 3); ctx.fill(); ctx.restore(); }
    circ(ctx, x, y, 6, DARK); arrow(ctx, x - Rs + 14, y + 28, x + Rs - 14, y + 28, ORG, 2.5); arrow(ctx, x + Rs - 14, y + 28, x - Rs + 14, y + 28, ORG, 2.5); txt(ctx, 'D', x, y + 50, ORG, 18, 'center');
    ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, Rs + 16, -2.3, -0.84, true); ctx.stroke(); const e = -0.84; arrow(ctx, x + (Rs + 16) * Math.cos(e + 0.25), y + (Rs + 16) * Math.sin(e + 0.25), x + (Rs + 16) * Math.cos(e), y + (Rs + 16) * Math.sin(e), VIO, 3); };
  // R4: one gram of seed spread in a dish (250 seeds), and the slider count drawn as blocks of 10 thousand
  const DISH = []; for (let k = 0; k < 250; k++) { const rr = 58 * Math.sqrt((k + 0.5) / 250), a = k * 2.39996; DISH.push([rr * Math.cos(a), rr * Math.sin(a), k]); }
  const r4 = (ctx, v) => { machine(ctx, { tags:['hopper'] }); data(ctx, ['1 kg', '250 / g']);
    const x = 610, y = 400, t = now(); circ(ctx, x, y, 66, '#fbf8f2', DARK, 3); DISH.forEach(([dx, dy, k]) => dot(ctx, x + dx + 0.8 * Math.sin(t * 1.3 + k), y + dy + 0.8 * Math.cos(t * 1.1 + k * 0.7), SEED, 2)); txt(ctx, '1 g', x, y + 90, SOFT, 16, 'center');
    const n = Math.max(0, Math.min(500, v)) / 10; for (let i = 0; i < Math.ceil(n); i++) { const f = Math.min(1, n - i), bx = 712 + (i % 10) * 21, by = 470 - Math.floor(i / 10) * 21;
      ctx.fillStyle = 'rgba(154,107,60,.25)'; ctx.fillRect(bx, by - 18, 18, 18); ctx.fillStyle = SEED; ctx.fillRect(bx, by - 18 * f, 18, 18 * f); }
    line(ctx, 708, 474, 924, 474, DARK, 2); };
  // R5 / R8: the machine with its parts labelled
  const r5 = ctx => machine(ctx, { tags:['drum', 'sieve', 'nozzle'] });
  const r8 = ctx => machine(ctx, { tags:['hopper', 'binder', 'nozzle', 'drum', 'air', 'sieve'] });
  // R6: an hour line with a marker passing along it, one batch time bracketed, and the slider output as 25 kg bags
  const r6 = (ctx, v) => { machine(ctx, { tags:['sieve'] }); data(ctx, ['m = 25 kg', 't = 12 min']);
    const x0 = 540, x1 = 920, y = 330, t = now(), sc = (x1 - x0) / 60; line(ctx, x0, y, x1, y, DARK, 4);
    for (let q = 0; q <= 60; q += 10) { line(ctx, x0 + q * sc, y - 7, x0 + q * sc, y + 7, DARK, 2); txt(ctx, String(q), x0 + q * sc, y + 26, SOFT, 13, 'center'); } txt(ctx, 'min', x1, y - 14, SOFT, 13, 'right');
    ctx.strokeStyle = ORG; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y - 16); ctx.lineTo(x0, y - 24); ctx.lineTo(x0 + 12 * sc, y - 24); ctx.lineTo(x0 + 12 * sc, y - 16); ctx.stroke();
    dot(ctx, x0 + frac(t / 12) * (x1 - x0), y, VIO, 7);
    const n = Math.max(0, Math.min(300, v)) / 25; for (let i = 0; i < Math.ceil(n); i++) { const f = Math.min(1, n - i), bx = 548 + (i % 6) * 60, by = 382 + Math.floor(i / 6) * 52;
      ctx.fillStyle = '#efe6d6'; U.rr(ctx, bx, by, 46, 46, 8); ctx.fill(); ctx.strokeStyle = '#a58a62'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = 'rgba(95,174,120,.7)'; ctx.fillRect(bx + 3, by + 3 + 40 * (1 - f), 40, 40 * f); txt(ctx, '25 kg', bx + 23, by + 29, '#4a3a22', 12, 'center'); } };
  // R7: a cut pellet: the 1 mm seed and the coat thickness set on the slider, drawn as slowly turning layers
  const r7 = (ctx, v) => { machine(ctx, { tags:['nozzle'] }); data(ctx, ['d = 1 mm', 'V = 8 × V(seed)'.replace('seed', T('seed'))]);
    const x = 795, y = 352, s = 55, rs = 0.5 * s, c = Math.max(0, Math.min(2, v)) * s, t = now();
    if (c > 0.5) { circ(ctx, x, y, rs + c, COAT2, '#3f8a58', 2.5); ctx.setLineDash([4, 6]); for (let k = 1; k <= 3; k++) { ctx.lineDashOffset = -t * (6 + 3 * k); circ(ctx, x, y, rs + c * k / 4, null, 'rgba(63,138,88,.6)', 1.5); } ctx.setLineDash([]); ctx.lineDashOffset = 0; }
    circ(ctx, x, y, rs, SEED, '#5a3c1e', 2); line(ctx, x - rs, y, x + rs, y, '#fff', 2); txt(ctx, '1 mm', x, y - 8, '#fff', 13, 'center'); };

  /* ================= H91 · Seed Coating Drum ================= */
  G('w-food')('H91', 'hsseed', '🌱', 'Seed Coating Drum', 'Coating Seeds in a Turning Drum: mass, flow and speed',
    'A seed coating drum turns <b>slowly</b>, so the seeds are carried up the rising wall and <b>cascade</b> down the sloping surface of the bed, again and again. A fine nozzle sprays a liquid <b>binder</b> carrying nutrients or protection, a little at a time, and warm air dries each thin layer. The coat mass is a <b>percentage</b> of the seed mass, and the spray time is <b>volume ÷ flow rate</b>. If the drum turned at its <b>critical speed N = 42.3 ÷ √D</b> rpm (D in metres) the seeds would be pinned to the wall, so it runs at about 30–50 % of it. Volume grows as the <b>cube</b> of the size: a pellet twice as wide holds 8 times the volume. Pellets of even size and round shape let precision planters drop exactly one seed at a time.',
    'coat mass = % × seed mass      t = V ÷ flow rate      N = 42.3 ÷ √D      throughput = batches per hour × batch mass      V ∝ d³',
    'Change litres to millilitres (× 1000) and kilograms to grams before dividing. For pellet sizes, remember that volume grows as the diameter cubed.',
    'Put a spoonful of dried peas in a jar lying on its side and turn it slowly while a friend shakes a little flour in: the peas roll over each other and get evenly dusted. Turn much faster and see them ride up the side instead of rolling.',
    [ pic('Coating mass', 'A batch of <b>2 kg</b> of seed gets a coat whose mass is <b>15 %</b> of the seed mass. Set the mass of coating the drum must put on, in kg.', 0.3, [0, 1, 0.05, 'coating (kg)'],
        'Coating mass = 15 % × 2 kg = 0.15 × 2 = 0.3 kg, so the coated batch weighs 2 + 0.3 = 2.3 kg.', r1),
      pic('Spray time', 'The coat is sprayed on as <b>0.3 L</b> of liquid binder, pumped through the nozzle at <b>20 mL/min</b> so the seeds never get soggy. How long does the spraying take, in minutes?', 15, [0, 40, 1, 'spray time (min)'],
        '0.3 L = 300 mL, and time = volume ÷ flow rate = 300 ÷ 20 = 15 min.', r2),
      pic('Critical speed', 'Spun too fast, the seeds are pinned to the wall and stop tumbling. That <b>critical speed</b> is <b>N = 42.3 ÷ √D</b> rpm, with D the drum diameter in metres. The drum is <b>0.36 m</b> across. Set its critical speed in rpm.', 70.5, [0, 150, 0.5, 'critical speed (rpm)'],
        '√0.36 = 0.6, so N = 42.3 ÷ 0.6 = 70.5 rpm. The drum is run at about 30 to 50 % of this, roughly 21 to 35 rpm, so the seeds roll and cascade.', r3),
      pic('Counting tiny seeds', 'Onion seed is small: about <b>250 seeds</b> in every gram. How many seeds are in a <b>1 kg</b> bag? Give the answer in thousands.', 250, [0, 500, 10, 'seeds (thousands)'],
        '1 kg = 1000 g, so the bag holds 1000 × 250 = 250 000 seeds, which is 250 thousand.', r4),
      chp('Why pellets?', 'Small, uneven seeds such as onion are often <b>pelleted</b> into round balls before sowing. Why does this help a <b>precision planter</b>?', ['Pellets sprout with no water at all', 'Even, round pellets drop one at a time', 'The coat makes every seed sprout', 'Pellets are lighter, so they fly further'], 2,
        'A precision planter picks single seeds with holes or cells of one size. Tiny, uneven seeds jam or come out in twos and threes, but round pellets of even size flow smoothly and drop one at a time at an even spacing. The coat cannot replace water or make a dead seed sprout.', r5),
      pic('Batches per hour', 'One coating batch takes <b>12 min</b> from feeding to emptying, and each batch holds <b>25 kg</b> of seed. Set the drum\'s throughput in kg of seed per hour.', 125, [0, 300, 5, 'throughput (kg/h)'],
        '60 ÷ 12 = 5 batches per hour, and 5 × 25 kg = 125 kg of seed per hour.', r6),
      pic('Pellet thickness', 'A seed <b>1 mm</b> across is pelleted until the pellet has <b>8 times</b> the volume of the seed. Treating both as spheres, set the thickness of the coat in mm.', 0.5, [0, 2, 0.05, 'coat thickness (mm)'],
        'Volume grows as the diameter cubed, and 8 = 2 × 2 × 2, so the pellet is 2 × 1 = 2 mm across. The coat adds (2 − 1) ÷ 2 = 0.5 mm on each side.', r7),
      chp('Order of the stages', 'A batch goes through five stages, given here out of order: <b>dry</b>, <b>sieve</b>, <b>feed</b>, <b>spray</b> and <b>tumble</b>. Which order is right?', ['Feed, spray, tumble, sieve, dry', 'Feed, tumble, dry, spray, sieve', 'Feed, tumble, spray, dry, sieve', 'Spray, feed, tumble, dry, sieve'], 3,
        'The seeds are fed in and set tumbling first, so every seed keeps moving. The binder is then sprayed on while they tumble, so the coat spreads evenly. Warm air dries the coat so the pellets do not stick together, and the sieve finally removes dust and clumps.', r8) ]);
})();
