/* ================= HIGH SCHOOL · Real world · Buildings: HVAC design (syllabus topic H92) =================
   Heating, ventilation and air conditioning of a building, drawn as plant-room pictures: an air-handling unit with a
   filter, a cooling coil fed by chilled water and a fan; a rooftop chiller; the chilled-water loop with its pump; a mixing
   box where return air and outdoor air meet; a ventilated lab; a pump lifting water to the cooling tower; a centrifugal fan with a manometer; and a
   round duct cut open.
   Eight rounds: sensible heat Q = ṁcₚΔT, the refrigeration ton, chilled-water flow, mixed-air temperature, ventilation
   by air changes per hour, pump power P = ρgQH (and the motor input ÷ η), fan power P = QΔp/η, and the Reynolds number (laminar or turbulent).
   Placed in Real World → Roads, Tunnels & Buildings.
   Motion rules: air, water and fans move at rates set by each round's given data, or by the student's own slider value
   (drawn as that value only); nothing changes colour, stops or lines up at the correct value. The mixed stream shows its
   two incoming colours side by side in their given 3 : 1 ratio, never a blended "answer" colour. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Buildings · HVAC';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, SHEET = '#e3e7f0', EDGE = '#6b7184', DARK = '#5d6475', WARM = '#f0973f', HOT = '#e2463c', COOL = '#3f8fdc', CWS = '#2a6fc4', CWR = '#86bdf0';
  const FONT = '800 {s}px Nunito, "Noto Sans", sans-serif';
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const width = (ctx, s, size) => { ctx.save(); ctx.font = FONT.replace('{s}', size); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  // a word on the canvas (translated), shrunk to stay inside maxW in any language
  const lab = (ctx, key, x, y, col = SOFT, size = 15, align = 'center', maxW = 130) => { const s = T(key), w = width(ctx, s, size);
    txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, align); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.lineCap = 'butt'; };
  const box = (ctx, x, y, w, h, fill = SHEET, stroke = EDGE, r = 6, lw = 3) => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, r); ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), h = 11; line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // points along a polyline
  const plen = pts => pts.reduce((s, p, i) => i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0, 0);
  const at = (pts, d) => { for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, e] = pts[i], L = Math.hypot(c - a, e - b); if (d <= L) return [a + (c - a) * d / L, b + (e - b) * d / L]; d -= L; } return pts[pts.length - 1]; };
  // dots carried along a path at sp px/s; col may be a function of the dot's position
  const stream = (ctx, pts, sp, col, gap = 30, r = 3.6, ph = 0) => { const L = plen(pts), off = (((now() * sp + ph) % gap) + gap) % gap;
    for (let d = off; d < L; d += gap) { const [x, y] = at(pts, d); ctx.fillStyle = typeof col === 'function' ? col(x, y) : col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); } };
  // moving dashes inside a pipe
  const dash = (ctx, pts, col, lw, sp) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash([9, 8]); ctx.lineDashOffset = -now() * sp; ctx.beginPath();
    pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; };
  const pipe = (ctx, pts, col, w = 12) => { poly(ctx, pts, '#4a5670', w + 4); poly(ctx, pts, col, w); };
  // an axial fan wheel seen face on
  const wheel = (ctx, x, y, R, ang, n = 6, col = '#8d95a8') => { circ(ctx, x, y, R, '#f7f8fb', DARK, 3);
    for (let k = 0; k < n; k++) { const a = ang + k * TAU / n; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = col; ctx.beginPath();
      ctx.ellipse(R * 0.48, 0, R * 0.42, R * 0.17, 0.35, 0, TAU); ctx.fill(); ctx.restore(); } circ(ctx, x, y, R * 0.16, DARK); };
  // a cooling coil: fins with a serpentine chilled-water tube
  const coil = (ctx, x, y, w, h, sp = 40) => { box(ctx, x, y, w, h, '#eef4fb', '#4a5670', 3, 3);
    for (let k = 1; k < 10; k++) line(ctx, x + k * w / 10, y + 3, x + k * w / 10, y + h - 3, '#b8c6da', 1.5);
    const rows = 4, pts = []; for (let i = 0; i < rows; i++) { const yy = y + 12 + i * (h - 24) / (rows - 1); if (i % 2) pts.push([x + w - 8, yy], [x + 8, yy]); else pts.push([x + 8, yy], [x + w - 8, yy]); }
    poly(ctx, pts, CWS, 5); dash(ctx, pts, '#d8ebff', 2, sp); return pts; };
  // the value-to-scale bar under a picture: just the student's value on a fixed scale
  const scale = (ctx, x, y, w, v, max, step, unit) => { ctx.fillStyle = '#fff'; U.rr(ctx, x, y, w, 18, 9); ctx.fill(); ctx.strokeStyle = '#b9b2d8'; ctx.lineWidth = 2; ctx.stroke();
    const f = Math.max(0, Math.min(1, v / max)); if (f > 0.005) { ctx.fillStyle = 'rgba(123,92,255,.45)'; U.rr(ctx, x + 2, y + 2, Math.max(6, (w - 4) * f), 14, 7); ctx.fill(); }
    for (let a = 0; a <= max + 1e-9; a += step) { const xx = x + w * a / max; line(ctx, xx, y + 18, xx, y + 25, SOFT, 2); txt(ctx, String(+a.toFixed(2)), xx, y + 42, SOFT, 13, 'center'); }
    txt(ctx, unit, x + w + 12, y + 15, SOFT, 14); };
  const data = (ctx, list, x = 704, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 18));

  /* ---- four-option rounds: picture on the left, option boxes on the right; long options shrink or wrap to two lines ---- */
  const optText = (ctx, s, x, y, h, maxW, col) => {
    for (let size = 20; size >= 14; size--) if (width(ctx, s, size) <= maxW) { txt(ctx, s, x, y + h / 2 + size * 0.36, col, size); return; }
    const ws = s.split(' ');
    for (let size = 17; size >= 10; size--) { let best = null;
      for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(width(ctx, a, size), width(ctx, b, size)); if (!best || m < best[2]) best = [a, b, m]; }
      if (best && (best[2] <= maxW || size === 10)) { const lh = size + 4; txt(ctx, best[0], x, y + h / 2 - lh / 2 + size * 0.36, col, size); txt(ctx, best[1], x, y + h / 2 + lh / 2 + size * 0.36, col, size); return; } }
    const size = Math.max(9, Math.floor(20 * maxW / width(ctx, s, 20))); txt(ctx, s, x, y + h / 2 + size * 0.36, col, size); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 44, on ? '#fff' : VIO, 20); optText(ctx, T(o), 572, y, 74, 344, on ? '#fff' : INK); }); };
    return r; };

  /* ---- R1: the air-handling unit; return air is cooled from 24 °C to 14 °C by the coil ---- */
  const ahu = (ctx, sp = 70) => { const t = now(), y0 = 262, y1 = 382;
    box(ctx, 40, y0, 630, y1 - y0, SHEET, EDGE, 4, 3);
    // chilled-water pipes from the plant above
    pipe(ctx, [[372, 150], [254, 150], [254, y0]], CWS, 9); pipe(ctx, [[282, y0], [282, 175], [372, 175]], CWR, 9);
    dash(ctx, [[372, 150], [254, 150], [254, y0]], '#d8ebff', 2, 30); dash(ctx, [[282, y0], [282, 175], [372, 175]], '#ffffff', 2, 30);
    lab(ctx, 'chilled water', 384, 168, CWS, 15, 'left', 150);
    // filter (pleated)
    ctx.strokeStyle = '#9aa1b2'; ctx.lineWidth = 3; ctx.beginPath(); for (let k = 0; k <= 12; k++) { const y = y0 + 4 + k * (y1 - y0 - 8) / 12; k ? ctx.lineTo(k % 2 ? 172 : 156, y) : ctx.moveTo(156, y); } ctx.stroke();
    // air lanes: warm before the coil, cool after it
    const col = x => x < 268 ? WARM : COOL;
    [286, 310, 334, 358].forEach((y, i) => stream(ctx, [[46, y], [664, y]], sp, col, 34, 4, i * 11));
    coil(ctx, 236, y0 + 6, 64, y1 - y0 - 12, 30);
    // fan in its housing
    circ(ctx, 455, 322, 56, '#d4d9e4', EDGE, 3); wheel(ctx, 455, 322, 48, t * 2.4);
    // labels
    lab(ctx, 'return air', 98, 245, SOFT, 15, 'center', 110); lab(ctx, 'filter', 164, 222, SOFT, 14, 'center', 80); line(ctx, 164, 228, 164, y0 - 2, '#a3a9b8', 1.5);
    lab(ctx, 'fan', 455, 245, SOFT, 15, 'center', 100); lab(ctx, 'supply air', 600, 245, SOFT, 15, 'center', 120);
    lab(ctx, 'cooling coil', 268, 404, SOFT, 14, 'center', 110);
    txt(ctx, '24 °C', 98, 406, HOT, 17, 'center'); txt(ctx, '14 °C', 372, 406, COOL, 17, 'center'); txt(ctx, '2 m³/s', 600, 406, INK, 17, 'center');
    arrow(ctx, 640, 322, 690, 322, COOL, 4); };
  const r1 = (ctx, v) => { ahu(ctx); scale(ctx, 60, 432, 560, v, 50, 10, 'kW');
    data(ctx, ['ρ = 1.2 kg/m³', 'cₚ = 1.005 kJ/kg·K']); };

  /* ---- R2: a rooftop chiller, and one ton of ice melting through a day ---- */
  const r2 = ctx => { const t = now();
    // roof
    ctx.fillStyle = '#c9ced9'; ctx.fillRect(20, 440, 480, 14); line(ctx, 20, 440, 500, 440, '#8a90a2', 2);
    box(ctx, 150, 262, 320, 168, '#f1f3f8', EDGE, 10, 3);
    [230, 390].forEach((x, i) => { circ(ctx, x, 318, 44, '#dde2ec', DARK, 3); wheel(ctx, x, 318, 38, t * 2 + i, 5); });
    // compressor and the warm air leaving the fans upward
    box(ctx, 178, 376, 70, 40, '#9aa1b2', DARK, 8, 2); box(ctx, 268, 382, 150, 34, '#cfd5e2', DARK, 6, 2);
    for (let k = 0; k < 4; k++) [230, 390].forEach(x => { const p = (t * 0.6 + k / 4) % 1; ctx.strokeStyle = 'rgba(240,151,63,' + (0.7 * (1 - p)).toFixed(2) + ')'; ctx.lineWidth = 3;
      ctx.beginPath(); for (let j = 0; j <= 8; j++) { const yy = 262 - p * 70 - j * 3, xx = x - 18 + k * 12 + 4 * Math.sin(j * 0.9 + t * 2); j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); });
    lab(ctx, 'chiller', 310, 478, SOFT, 15, 'center', 140);
    // chilled-water pipes into the building
    pipe(ctx, [[150, 300], [70, 300], [70, 454]], CWS, 10); pipe(ctx, [[94, 454], [94, 340], [150, 340]], CWR, 10);
    dash(ctx, [[150, 300], [70, 300], [70, 454]], '#d8ebff', 2, 34); dash(ctx, [[94, 454], [94, 340], [150, 340]], '#ffffff', 2, 34);
    txt(ctx, '35.17 kW', 310, 250, INK, 18, 'center');
    // one ton of ice (a cube) melting: drops fall at a calm steady rate
    const ix = 44, iy = 128; ctx.fillStyle = '#dff1ff'; ctx.beginPath(); ctx.moveTo(ix, iy + 14); ctx.lineTo(ix + 16, iy); ctx.lineTo(ix + 66, iy); ctx.lineTo(ix + 50, iy + 14); ctx.closePath(); ctx.fill();
    box(ctx, ix, iy + 14, 50, 46, '#cfe9ff', '#7fb2e0', 3, 2); ctx.fillStyle = '#b5dcff'; ctx.beginPath(); ctx.moveTo(ix + 50, iy + 14); ctx.lineTo(ix + 66, iy); ctx.lineTo(ix + 66, iy + 46); ctx.lineTo(ix + 50, iy + 60); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 3; k++) { const p = (t * 0.5 + k / 3) % 1; dot(ctx, ix + 14 + k * 12, iy + 66 + p * 34, 'rgba(63,143,220,' + (1 - p).toFixed(2) + ')', 3.5); }
    txt(ctx, '1 TR = 3.517 kW', ix + 82, iy + 40, CWS, 18); };

  /* ---- R3: the chilled-water loop; the water dots run at the student's flow ---- */
  const r3 = (ctx, v) => { const t = now(), sp = 12 + 5 * Math.max(0, v);
    // chiller
    box(ctx, 40, 300, 170, 140, '#f1f3f8', EDGE, 10, 3); wheel(ctx, 125, 345, 32, t * 2, 5); box(ctx, 66, 396, 118, 30, '#cfd5e2', DARK, 6, 2);
    lab(ctx, 'chiller', 125, 290, SOFT, 15, 'center', 150);
    // supply (top) and return (bottom) with the pump
    const sup = [[210, 320], [480, 320], [480, 282]], ret = [[480, 452], [480, 420], [210, 420]];
    pipe(ctx, sup, CWS, 12); pipe(ctx, ret, CWR, 12); stream(ctx, sup, sp, '#e8f4ff', 26, 3.2); stream(ctx, ret, sp, '#ffffff', 26, 3.2);
    const px = 330, py = 420; circ(ctx, px, py, 20, '#dde2ec', DARK, 3); for (let k = 0; k < 4; k++) { const a = t * sp * 0.06 + k * TAU / 4; line(ctx, px, py, px + 15 * Math.cos(a), py + 15 * Math.sin(a), DARK, 2.5); }
    lab(ctx, 'pump', px, 462, SOFT, 14, 'center', 90);
    txt(ctx, '7 °C', 330, 305, CWS, 17, 'center'); txt(ctx, '12 °C', 405, 452, '#4f8fc8', 17, 'center');
    // the coil inside an air duct; warm air in, cool air out
    box(ctx, 440, 270, 110, 194, SHEET, EDGE, 4, 3);
    coil(ctx, 460, 282, 70, 170, sp * 0.8);
    [300, 340, 380, 420].forEach((y, i) => stream(ctx, [[560, y], [640, y]], 50, COOL, 30, 3.4, i * 9));
    lab(ctx, 'cooling coil', 495, 258, SOFT, 15, 'center', 130); txt(ctx, '418.6 kW', 600, 484, INK, 17, 'center');
    data(ctx, ['c = 4.186 kJ/kg·K', '1 L = 1 kg']); };

  /* ---- R4: the mixing box; three lanes of return air meet one lane of outdoor air (3 : 1 by mass) ---- */
  const LANES_R = [[[40, 322], [228, 322], [320, 330], [420, 327], [668, 327]], [[40, 350], [228, 350], [320, 356], [420, 357], [668, 357]], [[40, 378], [228, 378], [320, 374], [420, 372], [668, 372]]];
  const LANE_O = [[297, 128], [297, 268], [310, 318], [362, 342], [420, 342], [668, 342]];
  const thermo = (ctx, x, y, v) => { const Y = c => y - 14 - (c - 20) * 7; ctx.fillStyle = '#fff'; U.rr(ctx, x - 9, Y(37) - 6, 18, y - Y(37) + 6, 9); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    circ(ctx, x, y + 2, 14, VIO, DARK, 2); const c = Math.max(20, Math.min(37, v)); ctx.fillStyle = VIO; ctx.fillRect(x - 4, Y(c), 8, y - Y(c));
    [20, 24, 28, 32, 36].forEach(c => { line(ctx, x + 9, Y(c), x + 16, Y(c), DARK, 2); txt(ctx, String(c), x + 20, Y(c) + 5, SOFT, 13); }); };
  const r4 = (ctx, v) => {
    box(ctx, 40, 306, 192, 88, SHEET, EDGE, 3, 3); box(ctx, 278, 140, 38, 132, SHEET, EDGE, 3, 3); box(ctx, 228, 268, 194, 150, '#eef1f7', EDGE, 6, 3); box(ctx, 418, 310, 252, 78, SHEET, EDGE, 3, 3);
    ctx.fillStyle = '#eef1f7'; ctx.fillRect(226, 309, 8, 82); ctx.fillRect(281, 266, 32, 8); ctx.fillRect(416, 313, 8, 72);
    // outdoor louvre
    for (let k = 0; k < 4; k++) line(ctx, 280, 146 + k * 9, 314, 152 + k * 9, '#8a90a2', 2);
    LANES_R.forEach((l, i) => stream(ctx, l, 60, WARM, 30, 4, i * 10)); stream(ctx, LANE_O, 60, HOT, 30, 4, 5);
    lab(ctx, 'return air', 136, 296, SOFT, 15, 'center', 170); txt(ctx, '3 kg/s · 24 °C', 136, 418, WARM, 16, 'center');
    lab(ctx, 'outdoor air', 326, 168, SOFT, 15, 'left', 150); txt(ctx, '1 kg/s · 32 °C', 326, 192, HOT, 16);
    lab(ctx, 'mixed air', 545, 412, SOFT, 15, 'center', 150); arrow(ctx, 640, 349, 690, 349, DARK, 3);
    thermo(ctx, 600, 296, v); };

  /* ---- R5: a lab ventilated through the ceiling; the air loop turns at the student's airflow ---- */
  const r5 = (ctx, v) => { const sp = 10 + 110 * Math.max(0, v);
    const x0 = 70, y0 = 210, w = 400, h = 200, dx = 110, dy = -70;
    ctx.fillStyle = '#e8ecf5'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + dx, y0 + dy); ctx.lineTo(x0 + w + dx, y0 + dy); ctx.lineTo(x0 + w, y0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = '#d9deea'; ctx.beginPath(); ctx.moveTo(x0 + w, y0); ctx.lineTo(x0 + w + dx, y0 + dy); ctx.lineTo(x0 + w + dx, y0 + h + dy); ctx.lineTo(x0 + w, y0 + h); ctx.closePath(); ctx.fill(); ctx.stroke();
    box(ctx, x0, y0, w, h, '#f6f8fc', EDGE, 2, 2.5);
    // supply diffuser in the ceiling and a return grille low on the wall
    box(ctx, x0 + 40, y0 - 4, 70, 10, '#b9c2d4', DARK, 2, 2); for (let k = 0; k < 4; k++) line(ctx, x0 + 50 + k * 16, y0 + 8, x0 + 44 + k * 16, y0 + 16, COOL, 2);
    box(ctx, x0 + w - 70, y0 + h - 44, 50, 30, '#c6cddb', DARK, 2, 2); for (let k = 0; k < 4; k++) line(ctx, x0 + w - 64, y0 + h - 38 + k * 7, x0 + w - 26, y0 + h - 38 + k * 7, DARK, 1.5);
    const loop = [[x0 + 75, y0 + 20], [x0 + 80, y0 + 60], [x0 + 140, y0 + 150], [x0 + 230, y0 + 175], [x0 + 300, y0 + 150], [x0 + 330, y0 + 90], [x0 + 300, y0 + 50], [x0 + 230, y0 + 60], [x0 + 200, y0 + 110], [x0 + 260, y0 + 160], [x0 + w - 45, y0 + h - 30]];
    stream(ctx, loop, sp, x => 'rgba(63,143,220,' + (0.9 - 0.5 * (x - x0) / w).toFixed(2) + ')', 26, 4);
    // two people at a bench
    box(ctx, x0 + 120, y0 + h - 50, 160, 12, '#c8a27a', '#8f6640', 2, 2); line(ctx, x0 + 130, y0 + h - 38, x0 + 130, y0 + h, '#8f6640', 3); line(ctx, x0 + 270, y0 + h - 38, x0 + 270, y0 + h, '#8f6640', 3);
    [x0 + 165, x0 + 235].forEach((x, i) => { circ(ctx, x, y0 + h - 92, 10, i ? '#d9a77a' : '#8d5a3b'); ctx.fillStyle = i ? '#5fa8e0' : '#7dc27a'; U.rr(ctx, x - 12, y0 + h - 80, 24, 30, 8); ctx.fill(); });
    // dimensions
    txt(ctx, '10 m', x0 + w / 2, y0 + h + 26, SOFT, 16, 'center'); txt(ctx, '5 m', x0 - 10, y0 + h / 2 + 5, SOFT, 16, 'right'); txt(ctx, '6 m', x0 + w + dx / 2 + 10, y0 + dy / 2 + 4, SOFT, 16);
    data(ctx, ['V = 300 m³', '6 ACH', '1 h = 3600 s']); };

  /* ---- R6: a condenser-water pump lifting water from the basement tank to the cooling tower on the roof; the water runs at
     a fixed speed set by the given 180 m³/h, and the bar under the picture shows only the student's motor power ---- */
  const r6 = (ctx, v) => { const t = now(), sp = 55;
    // building with the cooling tower on its roof
    box(ctx, 370, 200, 240, 244, '#eef1f7', EDGE, 3, 3);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { ctx.fillStyle = '#cfe0f3'; ctx.fillRect(390 + i * 56, 222 + j * 54, 36, 30); }
    box(ctx, 420, 128, 130, 72, '#dde2ec', EDGE, 6, 3); for (let k = 1; k < 6; k++) line(ctx, 424, 132 + k * 11, 546, 132 + k * 11, '#a9b0c0', 1.5);
    // tower fan on top (blade seen side-on, turning)
    box(ctx, 458, 116, 54, 12, '#c9cfdc', DARK, 3, 2); const fw = 26 * Math.cos(t * 3); line(ctx, 485 - fw, 112, 485 + fw, 112, DARK, 4); dot(ctx, 485, 112, DARK, 3.5);
    // water falling through the fill as calm drops
    for (let k = 0; k < 6; k++) { const p = (t * 0.7 + k / 6) % 1; dot(ctx, 436 + k * 20, 140 + p * 52, 'rgba(63,143,220,' + (0.9 - 0.6 * p).toFixed(2) + ')', 3); }
    lab(ctx, 'cooling tower', 562, 168, SOFT, 15, 'left', 124);
    // basement tank with a gently moving surface
    box(ctx, 40, 384, 112, 60, '#f6f8fc', EDGE, 3, 3); ctx.fillStyle = 'rgba(63,143,220,.55)'; ctx.beginPath(); ctx.moveTo(43, 441);
    for (let x = 43; x <= 149; x += 6) ctx.lineTo(x, 400 + 1.5 * Math.sin(x * 0.12 + t * 1.6)); ctx.lineTo(149, 441); ctx.closePath(); ctx.fill();
    // suction, the pump, the riser up to the tower
    const suc = [[150, 426], [196, 426]], rise = [[226, 396], [226, 150], [420, 150]];
    pipe(ctx, suc, CWS, 12); pipe(ctx, rise, CWS, 12); stream(ctx, suc, sp, '#e8f4ff', 26, 3.2); stream(ctx, rise, sp, '#e8f4ff', 26, 3.2);
    circ(ctx, 226, 422, 28, '#dde2ec', DARK, 3); const a0 = t * 4; for (let k = 0; k < 6; k++) { const a = a0 + k * TAU / 6; ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.beginPath();
      ctx.moveTo(226 + 6 * Math.cos(a), 422 + 6 * Math.sin(a)); ctx.quadraticCurveTo(226 + 16 * Math.cos(a + 0.3), 422 + 16 * Math.sin(a + 0.3), 226 + 22 * Math.cos(a + 0.75), 422 + 22 * Math.sin(a + 0.75)); ctx.stroke(); }
    dot(ctx, 226, 422, DARK, 4);
    // motor beside the pump, its cooling-fan ribs and a turning shaft mark
    line(ctx, 254, 422, 270, 422, DARK, 5); box(ctx, 270, 402, 76, 40, '#7d8496', DARK, 8, 2); for (let k = 1; k < 5; k++) line(ctx, 270 + k * 15, 405, 270 + k * 15, 439, '#9aa1b2', 1.5);
    const ma = t * 4; circ(ctx, 262, 422, 6, '#c9cfdc', DARK, 1.5); line(ctx, 262, 422, 262 + 5 * Math.cos(ma), 422 + 5 * Math.sin(ma), DARK, 2);
    lab(ctx, 'pump', 226, 470, SOFT, 14, 'center', 90); lab(ctx, 'motor', 308, 470, SOFT, 14, 'center', 90);
    // the head: from the tank surface up to where the water leaves into the tower
    ctx.setLineDash([5, 5]); line(ctx, 98, 150, 214, 150, '#8a90a2', 1.5); ctx.setLineDash([]);
    arrow(ctx, 98, 300, 98, 154, SOFT, 2); arrow(ctx, 98, 300, 98, 397, SOFT, 2); txt(ctx, 'H = 20 m', 110, 280, INK, 17);
    ctx.fillStyle = '#c9ced9'; ctx.fillRect(20, 444, 660, 8);
    data(ctx, ['Q = 180 m³/h', 'η = 0.75', 'ρ = 1000 kg/m³', 'g = 9.81 m/s²']);
    // power dial 0…30 kW with the student's value
    const x = 812, y = 420, R = 62, A0 = Math.PI * 0.8, A1 = Math.PI * 2.2, a = A0 + (A1 - A0) * Math.max(0, Math.min(1, v / 30));
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    for (let k = 0; k <= 6; k++) { const b = A0 + (A1 - A0) * k / 6; line(ctx, x + (R - 10) * Math.cos(b), y + (R - 10) * Math.sin(b), x + R * Math.cos(b), y + R * Math.sin(b), DARK, 2); txt(ctx, String(k * 5), x + (R - 22) * Math.cos(b), y + (R - 22) * Math.sin(b) + 5, SOFT, 12, 'center'); }
    line(ctx, x, y, x + (R - 14) * Math.cos(a), y + (R - 14) * Math.sin(a), VIO, 4); dot(ctx, x, y, VIO, 6); txt(ctx, 'kW', x, y + 36, SOFT, 14, 'center'); };

  /* ---- R7: a centrifugal fan with its belt drive and a manometer; the power dial shows the student's value ---- */
  const r7 = (ctx, v) => { const t = now(), fx = 210, fy = 330;
    // scroll housing and outlet duct, air leaving at the top
    ctx.fillStyle = '#dde2ec'; ctx.beginPath(); for (let k = 0; k <= 40; k++) { const a = -Math.PI / 2 + k / 40 * TAU * 0.95, R = 70 + 22 * k / 40; ctx.lineTo(fx + R * Math.cos(a), fy + R * Math.sin(a)); }
    ctx.lineTo(fx + 92, fy - 92); ctx.closePath(); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 3; ctx.stroke();
    box(ctx, fx, fy - 140, 300, 50, SHEET, EDGE, 3, 3); ctx.fillStyle = '#dde2ec'; ctx.fillRect(fx + 2, fy - 92, 89, 6);
    [fy - 128, fy - 103].forEach((y, i) => stream(ctx, [[fx + 20, y], [fx + 296, y]], 80, COOL, 32, 3.8, i * 14));
    arrow(ctx, fx + 304, fy - 115, fx + 340, fy - 115, DARK, 3);
    // the wheel with backward-curved blades turning clockwise, and the inlet eye
    circ(ctx, fx, fy, 58, '#f5f6fa', DARK, 2.5); const a0 = t * 2.2;
    for (let k = 0; k < 10; k++) { const a = a0 + k * TAU / 10; ctx.strokeStyle = '#6f7790'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(fx + 24 * Math.cos(a), fy + 24 * Math.sin(a));
      ctx.quadraticCurveTo(fx + 44 * Math.cos(a + 0.12), fy + 44 * Math.sin(a + 0.12), fx + 55 * Math.cos(a - 0.25), fy + 55 * Math.sin(a - 0.25)); ctx.stroke(); }
    circ(ctx, fx, fy, 20, '#c9cfdc', DARK, 2);
    // belt to the motor
    const mx = 350, my = 430; line(ctx, fx, fy - 16, mx, my - 10, '#3f4456', 3); line(ctx, fx, fy + 16, mx, my + 10, '#3f4456', 3); circ(ctx, fx, fy, 16, '#9aa1b2', DARK, 2);
    box(ctx, mx - 10, my - 30, 90, 60, '#7d8496', DARK, 8, 2); circ(ctx, mx, my, 12, '#c9cfdc', DARK, 2); const ma = t * 5; line(ctx, mx, my, mx + 10 * Math.cos(ma), my + 10 * Math.sin(ma), DARK, 2);
    lab(ctx, 'motor', mx + 35, my + 50, SOFT, 15, 'center', 110); lab(ctx, 'fan', fx - 60, fy + 112, SOFT, 15, 'center', 100);
    // U-tube manometer across the fan: the levels differ by a fixed amount (500 Pa)
    const ux = 560, uy = 205; line(ctx, fx + 300, uy + 14, ux - 20, uy + 14, '#8a90a2', 3); ctx.strokeStyle = DARK; ctx.lineWidth = 2;
    [ux - 14, ux + 14].forEach(x => { ctx.fillStyle = '#fff'; ctx.fillRect(x - 6, uy, 12, 160); ctx.strokeRect(x - 6, uy, 12, 160); });
    ctx.fillStyle = '#fff'; ctx.fillRect(ux - 20, uy + 150, 40, 14); ctx.strokeRect(ux - 20, uy + 150, 40, 14);
    const wob = 1.5 * Math.sin(t * 1.4); ctx.fillStyle = 'rgba(63,143,220,.7)'; ctx.fillRect(ux - 19, uy + 151, 38, 12); ctx.fillRect(ux - 19, uy + 110 + wob, 10, 44 - wob); ctx.fillRect(ux + 9, uy + 70 - wob, 10, 84 + wob);
    txt(ctx, 'Δp = 500 Pa', ux, uy + 192, INK, 17, 'center');
    data(ctx, ['Q = 2 m³/s', 'η = 0.5'], 704, 228);
    // power dial 0…5 kW with the student's value
    const x = 812, y = 392, R = 74, A0 = Math.PI * 0.8, A1 = Math.PI * 2.2, a = A0 + (A1 - A0) * Math.max(0, Math.min(1, v / 5));
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    for (let k = 0; k <= 5; k++) { const b = A0 + (A1 - A0) * k / 5; line(ctx, x + (R - 12) * Math.cos(b), y + (R - 12) * Math.sin(b), x + R * Math.cos(b), y + R * Math.sin(b), DARK, 2); txt(ctx, String(k), x + (R - 26) * Math.cos(b), y + (R - 26) * Math.sin(b) + 5, SOFT, 14, 'center'); }
    line(ctx, x, y, x + (R - 16) * Math.cos(a), y + (R - 16) * Math.sin(a), VIO, 4); dot(ctx, x, y, VIO, 6); txt(ctx, 'kW', x, y + 42, SOFT, 15, 'center'); };

  /* ---- R8: a round duct cut open; plain tracer dots drift at the given 5 m/s (no eddies, no profile: neutral) ---- */
  const r8 = ctx => { const x0 = 70, x1 = 470, yc = 300, r = 60;
    ctx.fillStyle = SHEET; ctx.fillRect(x0, yc - r, x1 - x0, 2 * r); line(ctx, x0, yc - r, x1, yc - r, EDGE, 3); line(ctx, x0, yc + r, x1, yc + r, EDGE, 3);
    ctx.fillStyle = '#d4d9e4'; ctx.beginPath(); ctx.ellipse(x0, yc, 20, r, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x1, yc, 20, r, 0, -Math.PI / 2, Math.PI / 2); ctx.stroke();
    // cut-away window
    ctx.fillStyle = '#f7f9fd'; U.rr(ctx, 150, yc - r + 12, 250, 2 * r - 24, 8); ctx.fill(); ctx.strokeStyle = '#9aa1b2'; ctx.lineWidth = 2; ctx.stroke();
    ctx.save(); ctx.beginPath(); U.rr(ctx, 150, yc - r + 12, 250, 2 * r - 24, 8); ctx.clip();
    [-36, -12, 12, 36].forEach((dy, i) => stream(ctx, [[140, yc + dy], [410, yc + dy]], 60, COOL, 40, 4, i * 13)); ctx.restore();
    // dimensions and data
    line(ctx, 40, yc - r, 40, yc + r, SOFT, 2); line(ctx, 34, yc - r, 46, yc - r, SOFT, 2); line(ctx, 34, yc + r, 46, yc + r, SOFT, 2); txt(ctx, 'D = 0.3 m', 30, yc + r + 34, SOFT, 16);
    arrow(ctx, 210, yc - r - 26, 340, yc - r - 26, DARK, 3); txt(ctx, 'v = 5 m/s', 275, yc - r - 40, INK, 17, 'center');
    txt(ctx, 'ν = 1.5 × 10⁻⁵ m²/s', 270, yc + r + 34, VIO, 17, 'center'); txt(ctx, 'Re = vD/ν', 270, yc + r + 66, VIO, 17, 'center'); };

  /* ================= H92 · HVAC Designer ================= */
  G('w-civil')('H92', 'hshvac', '❄️', 'HVAC Designer', 'Air-Conditioning a Building: Q = ṁcₚΔT, P = ρgQH, P = QΔp/η',
    'An air-conditioning (HVAC) system moves heat with air and water. Air passing a cooling coil gives up heat <b>Q = ṁcₚΔT</b>, where the mass flow is <b>ṁ = ρV̇</b> (air: ρ = 1.2 kg/m³, cₚ = 1.005 kJ/kg·K). Chillers are rated in <b>refrigeration tons</b>: 1 TR = 3.517 kW. The chilled water that carries the heat away needs a flow of Q ÷ (4.186 ΔT) litres per second. When two air streams mix, the result is a <b>mass-weighted average</b> temperature. Rooms are ventilated by <b>air changes per hour</b>: Q = ACH × V ÷ 3600. A pump that lifts water through a head H gives it the power <b>P = ρgQH</b>, and a fan that pushes air against a pressure rise Δp gives it QΔp; the motor must supply that useful power divided by the efficiency, as in <b>P = QΔp/η</b>. The <b>Reynolds number</b> Re = vD/ν tells whether the flow is laminar (below about 2300) or turbulent (above about 4000).',
    'Q = ṁcₚΔT      ṁ = ρV̇      1 TR = 3.517 kW      L/s = kW ÷ (4.186 ΔT)      T = (m₁T₁ + m₂T₂)/(m₁ + m₂)      Q = ACH × V/3600      P = ρgQH      P = QΔp/η      Re = vD/ν',
    'Turn m³/s of air into kg/s with ρ = 1.2 kg/m³ and keep the heat in kW. Divide by 3600 to change "per hour" into "per second". For mixing, weight each temperature by its mass flow. A pump gives water ρgQH; divide by η for the motor.',
    'Hold a strip of tissue near a room\'s supply grille and then its return grille to see which way the air moves. Time how long a classroom fan takes to make one turn of a paper streamer, or read the cooling capacity on an air conditioner\'s label and turn it into tons by dividing by 3.517 kW.',
    [ pic('Coil load', 'Return air at <b>24 °C</b> is cooled to <b>14 °C</b> as <b>2 m³/s</b> of it passes the cooling coil. Air has <b>ρ = 1.2 kg/m³</b> and <b>cₚ = 1.005 kJ/kg·K</b>. Set the heat the coil takes out of the air, in kW.', 24.1, [0, 50, 0.1, 'cooling load (kW)'],
        'ṁ = ρV̇ = 1.2 × 2 = 2.4 kg/s and ΔT = 24 − 14 = 10 K, so Q = ṁcₚΔT = 2.4 × 1.005 × 10 = 24.12 ≈ 24.1 kW.', r1),
      chp('Size the chiller', 'A small office needs <b>35.17 kW</b> of cooling. Chillers are sold in <b>refrigeration tons</b>, and <b>1 TR = 3.517 kW</b> (about the cooling of one ton of ice melting over a day). Which chiller matches the load?', ['10 TR', '124 TR', '35 TR', '2.9 TR'], 1,
        '35.17 ÷ 3.517 = 10 TR. Multiplying instead gives 123.7 TR, treating 1 TR as 1 kW gives 35 TR, and dividing by 12 (from 12 000 BTU/h per ton) gives about 2.9 TR.', r2),
      pic('Chilled-water flow', 'The cooling coils take <b>418.6 kW</b> from the air. The chilled water leaves the chiller at <b>7 °C</b> and comes back at <b>12 °C</b>. Water has <b>c = 4.186 kJ/kg·K</b>, and 1 L has a mass of 1 kg. Set the water flow in L/s.', 20, [0, 50, 0.5, 'water flow (L/s)'],
        'ΔT = 12 − 7 = 5 K, so the flow = Q ÷ (cΔT) = 418.6 ÷ (4.186 × 5) = 418.6 ÷ 20.93 = 20 kg/s, which is 20 L/s.', r3),
      pic('Mixing box', 'Before the coil, <b>3 kg/s</b> of return air at <b>24 °C</b> mixes with <b>1 kg/s</b> of outdoor air at <b>32 °C</b>. Set the temperature of the mixed air.', 26, [20, 36, 0.5, 'mixed-air temperature (°C)'],
        'T = (m₁T₁ + m₂T₂)/(m₁ + m₂) = (3 × 24 + 1 × 32)/(3 + 1) = (72 + 32)/4 = 104/4 = 26 °C. It sits closer to 24 °C because there is three times as much return air.', r4),
      pic('Fresh air for a lab', 'A lab is 10 m × 6 m × 5 m, so it holds <b>300 m³</b> of air. The design asks for <b>6 air changes per hour</b> (6 ACH). Set the airflow the supply must bring, in m³/s.', 0.5, [0, 2, 0.05, 'airflow (m³/s)'],
        'Q = ACH × V ÷ 3600 = 6 × 300 ÷ 3600 = 1800 ÷ 3600 = 0.5 m³/s, so the whole room\'s air is replaced every 60 ÷ 6 = 10 minutes.', r5),
      pic('Water pump', 'A condenser-water pump sends <b>180 m³/h</b> of water up to the cooling tower on the roof against a total head of <b>H = 20 m</b>. Water has <b>ρ = 1000 kg/m³</b>, and <b>g = 9.81 m/s²</b>. The pump and its motor together are <b>75 %</b> efficient (η = 0.75). Set the electrical power the motor draws, in kW.', 13.1, [0, 30, 0.1, 'motor power (kW)'],
        'Q = 180 ÷ 3600 = 0.05 m³/s. The water gains P = ρgQH = 1000 × 9.81 × 0.05 × 20 = 9810 W = 9.81 kW, so the motor draws 9.81 ÷ 0.75 = 13.08 ≈ 13.1 kW.', r6),
      pic('Fan power', 'A supply fan moves <b>2 m³/s</b> of air against a pressure rise of <b>500 Pa</b>. The fan and its motor together are <b>50 %</b> efficient (η = 0.5). Set the electrical power it draws, in kW.', 2, [0, 5, 0.1, 'fan power (kW)'],
        'The power given to the air is QΔp = 2 × 500 = 1000 W. P = QΔp/η = 1000 ÷ 0.5 = 2000 W = 2 kW; the other half is lost as heat in the motor, belt and fan.', r7),
      chp('Flow regime', 'Air moves at <b>5 m/s</b> in a round duct of diameter <b>0.3 m</b>. Air has <b>ν = 1.5 × 10⁻⁵ m²/s</b>. Flow is laminar for Re below about 2300 and turbulent above about 4000. Find <b>Re = vD/ν</b>: what is the flow like?', ['Re = 100 000: turbulent', 'Re = 1000: laminar', 'Re = 3000: in between', 'Re = 10: laminar'], 1,
        'Re = vD/ν = 5 × 0.3 ÷ (1.5 × 10⁻⁵) = 1.5 ÷ 0.000015 = 100 000, far above 4000, so the flow is turbulent. Almost all air in building ducts is turbulent, which mixes it well but costs pressure.', r8) ]);
})();
