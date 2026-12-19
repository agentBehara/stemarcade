/* ================= HIGH SCHOOL · Physics · Fuses (syllabus topic H106) =================
   Fuse Picker: a mains plug cut open with its cartridge fuse in the live wire, a car's blade-fuse box with the standard
   blade colours, a motor's start-up surge on a current-time graph, and close-ups of a fuse element warming as it carries current.
   Eight rounds: load current I = P ÷ V (and the next plug fuse above it), the next blade fuse for a car circuit,
   slow-blow for a motor's inrush, PTC and bolt-down fuses for two jobs, why the fuse goes in the live wire,
   heat in the element P = I²R at the rated current and at a fault current, and why a much larger fuse is dangerous.
   Placed in the Electricity & Magnetism section. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Electricity · Fuses and Circuit Protection';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4a4f63', STEEL = '#9aa1b2', SILVER = '#c9ced8', LIVE = '#9a5a2a', NEUT = '#3f6db5', EARTH = '#6aa84f', CU = '#d07a34';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, col = DARK, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  // points along a path: s = distance from the start
  const along = pts => { const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push([L, d, pts[i - 1], pts[i]]); L += d; }
    return { L, at:s => { const g = seg.find(q => s >= q[0] && s <= q[0] + q[1]) || seg[seg.length - 1], k = g[1] ? (s - g[0]) / g[1] : 0; return [g[2][0] + (g[3][0] - g[2][0]) * k, g[2][1] + (g[3][1] - g[2][1]) * k]; } }; };
  // DC: charges (conventional current) moving steadily along the path at `speed` px/s; fixed spacing, so complete at t = 0
  const flow = (ctx, pts, speed, col = ORG, gap = 26, r = 3.2) => { const P = along(pts);
    for (let s = ((now() * speed) % gap + gap) % gap; s < P.L; s += gap) { const [x, y] = P.at(s); dot(ctx, x, y, col, r); } };
  // AC: charges rocking back and forth along the wire (slowed right down so the eye can follow); amp in px grows with the current
  const rock = (ctx, pts, amp, col = ORG, gap = 26, r = 3.2) => { const P = along(pts), off = amp * Math.sin(TAU * 0.45 * now());
    for (let s0 = gap / 2; s0 < P.L; s0 += gap) { const s = clamp(s0 + off, 0, P.L); const [x, y] = P.at(s); dot(ctx, x, y, col, r); } };
  const data = (ctx, list, x = 712, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));
  // a part label with a thin leader line; long labels (any language) wrap onto a second line inside maxW, then shrink
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 104) => {
    const s = T(key); ctx.save(); ctx.font = '800 14px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur);
    const w0 = Math.max(...rows.map(r => ctx.measureText(r).width)), sz = w0 > maxW ? Math.max(10, Math.floor(14 * maxW / w0)) : 14, w = w0 * sz / 14; ctx.restore();
    const ax = side === 'r' ? (px > lx + w ? lx + w + 4 : lx - 4) : (px < lx - w ? lx - w - 4 : lx + 4);
    line(ctx, px, py, ax, ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 16, '#4a4f63', sz, side === 'r' ? 'left' : 'right')); };
  const num = (ctx, n, x, y) => { circ(ctx, x, y, 15, VIO); txt(ctx, String(n), x, y + 6, '#fff', 17, 'center'); };
  const panel = (ctx, x, y, w, h) => { ctx.fillStyle = 'rgba(255,255,255,.75)'; U.rr(ctx, x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; ctx.stroke(); };
  // heat 0…1 → element colour from cool grey to orange
  const hot = h => { h = clamp(h, 0, 1); return 'rgb(' + Math.round(130 + 125 * h) + ',' + Math.round(135 - 15 * h) + ',' + Math.round(150 - 110 * h) + ')'; };
  const glow = (ctx, x, y, rx, ry, h) => { if (h < 0.03) return; ctx.fillStyle = 'rgba(255,130,40,' + (0.08 + 0.32 * clamp(h, 0, 1)).toFixed(2) + ')'; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill(); };

  /* ---- a glass cartridge fuse, drawn along the x axis from x0 to x1 at height y; d = diameter.
     heat 0…1 colours the element; amp: AC charge movement in the element (px). ---- */
  const cart = (ctx, x0, x1, y, d, heat = 0, amp = 0, lw = 2.2) => { const c = d * 0.75;
    ctx.fillStyle = 'rgba(220,236,250,.75)'; U.rr(ctx, x0 + c * 0.6, y - d / 2, x1 - x0 - c * 1.2, d, d * 0.2); ctx.fill(); ctx.strokeStyle = '#9fb3c8'; ctx.lineWidth = 1.5; ctx.stroke();
    glow(ctx, (x0 + x1) / 2, y, (x1 - x0) / 2 - c, d * 0.42, heat);
    const el = [[x0 + c, y], [x0 + c + (x1 - x0 - 2 * c) * 0.3, y + d * 0.08], [x0 + c + (x1 - x0 - 2 * c) * 0.7, y - d * 0.08], [x1 - c, y]];
    poly(ctx, el, hot(heat), lw); if (amp) rock(ctx, el, amp, ORG, Math.max(14, d * 0.7), Math.max(2, d * 0.09));
    [[x0, x0 + c], [x1 - c, x1]].forEach(([a, b]) => { ctx.fillStyle = SILVER; U.rr(ctx, a, y - d / 2 - 2, b - a, d + 4, 3); ctx.fill(); ctx.strokeStyle = STEEL; ctx.lineWidth = 1.5; ctx.stroke(); }); };

  /* ---- a 3-pin mains plug, cut open, in a 220 × 190 frame at (ox, oy), scale s.
     The fuse sits between the live terminal and the live pin. amp: AC charge movement (0 = no current). ---- */
  const plug = (ctx, ox, oy, s, amp, heat = 0.1) => { ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s);
    // pins sticking out of the top face
    [[50, 34], [110, 44], [170, 34]].forEach(([x, h]) => { ctx.fillStyle = SILVER; ctx.fillRect(x - 7, -h, 14, h + 6); ctx.strokeStyle = STEEL; ctx.lineWidth = 1.5; ctx.strokeRect(x - 7, -h, 14, h + 6); });
    ctx.fillStyle = '#f4f6fb'; U.rr(ctx, 0, 0, 220, 190, 18); ctx.fill(); ctx.strokeStyle = '#6b7184'; ctx.lineWidth = 4; ctx.stroke();
    // cable grip and cable
    ctx.fillStyle = '#3f4456'; ctx.fillRect(70, 160, 80, 12); ctx.fillStyle = '#5d6475'; U.rr(ctx, 92, 172, 36, 40, 8); ctx.fill();
    // terminals
    [[50, 62], [110, 52], [170, 168 - 28]].forEach(([x, y]) => { ctx.fillStyle = '#d9b44a'; U.rr(ctx, x - 10, y - 9, 20, 18, 4); ctx.fill(); circ(ctx, x, y, 4, '#a8862e'); });
    // wires from the cable to the terminals
    poly(ctx, [[104, 172], [92, 120], [56, 84], [50, 70]], NEUT, 6);
    poly(ctx, [[110, 172], [110, 60]], EARTH, 6); ctx.setLineDash([6, 6]); poly(ctx, [[110, 172], [110, 60]], '#e8d44a', 6); ctx.setLineDash([]);
    poly(ctx, [[116, 172], [132, 156], [160, 146]], LIVE, 6);
    // fuse clips and the cartridge fuse, running up from the live terminal to the live pin
    ctx.fillStyle = STEEL; ctx.fillRect(160, 126, 20, 8); ctx.fillRect(160, 22, 20, 8);
    ctx.save(); ctx.translate(170, 130); ctx.rotate(-Math.PI / 2); cart(ctx, 0, 104, 0, 22, heat, amp * 0.5); ctx.restore();
    ctx.restore();
    // charges rocking in the live and neutral wires (the earth carries none in normal use)
    if (amp) { const P = (x, y) => [ox + x * s, oy + y * s];
      rock(ctx, [P(116, 200), P(116, 172), P(132, 156), P(160, 146)], amp, ORG, 22, 3); rock(ctx, [P(50, 70), P(56, 84), P(92, 120), P(104, 172), P(104, 200)], amp, ORG, 22, 3); }
    const P = (x, y) => [ox + x * s, oy + y * s];
    return { fuse:P(170, 80), live:P(140, 152), neut:P(70, 100), earth:P(110, 110), cable:P(110, 212), lpin:P(170, -30), npin:P(50, -30) }; };

  /* ---- a blade (car) fuse at (x, y): coloured body with its rating on top and two legs ---- */
  const BLADES = [[5, '#d8b98a'], [7.5, '#8a5a3a'], [10, '#d9473f'], [15, '#3f73d6'], [20, '#f0cc3a'], [25, '#eef1f6'], [30, '#59b05a']];
  const blade = (ctx, x, y, col, label, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = SILVER; ctx.fillRect(-14, 12, 9, 20); ctx.fillRect(5, 12, 9, 20);
    ctx.fillStyle = col; U.rr(ctx, -19, -14, 38, 28, 5); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.restore(); if (label) txt(ctx, label, x, y + 6 * s, col === '#8a5a3a' || col === '#3f73d6' || col === '#d9473f' || col === '#59b05a' ? '#fff' : INK, 14 * s, 'center'); };

  // choice round: picture on the left, four boxes on the right.
  // Long option text: one line shrinking from 20 px down to 17 px; if it still does not fit, two lines (18 px down); last resort smaller.
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const optText = (ctx, s, x, y, col) => { const W = 340, wd = sz => { ctx.font = FONT(sz); return ctx.measureText(s).width; };
    ctx.save(); let sz = 20; while (sz > 17 && wd(sz) > W) sz--; if (wd(sz) <= W) { ctx.restore(); U.text(ctx, s, x, y + 45, { size:sz, color:col }); return; }
    const ws = s.split(' '); let best = null;
    for (sz = 18; sz >= 11 && !best; sz--) { ctx.font = FONT(sz); for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' ');
        const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width; if (wa <= W && wb <= W && (!best || Math.max(wa, wb) < best.m)) best = { a, b, sz, m:Math.max(wa, wb) }; } }
    if (!best) { sz = 16; while (sz > 8 && wd(sz) > W) sz--; ctx.restore(); U.text(ctx, s, x, y + 45, { size:sz, color:col }); return; }
    ctx.restore(); U.text(ctx, best.a, x, y + 33, { size:best.sz, color:col }); U.text(ctx, best.b, x, y + 33 + best.sz + 4, { size:best.sz, color:col }); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : INK }); optText(ctx, T(o), 572, y, on ? '#fff' : INK); }); };
    return r; };

  /* ---- small appliances ---- */
  const kettle = (ctx, x, y) => { const t = now();   // base centre (x, y)
    ctx.fillStyle = '#3f4456'; U.rr(ctx, x - 78, y - 14, 156, 14, 5); ctx.fill();
    ctx.fillStyle = '#e8ebf3'; ctx.beginPath(); ctx.moveTo(x - 66, y - 16); ctx.lineTo(x - 54, y - 150); ctx.quadraticCurveTo(x, y - 170, x + 54, y - 150); ctx.lineTo(x + 66, y - 16); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#6b7184'; ctx.lineWidth = 3; ctx.stroke();
    poly(ctx, [[x - 56, y - 122], [x - 96, y - 120], [x - 104, y - 70], [x - 64, y - 44]], '#6b7184', 9);
    ctx.fillStyle = '#e8ebf3'; ctx.beginPath(); ctx.moveTo(x + 58, y - 110); ctx.lineTo(x + 96, y - 146); ctx.lineTo(x + 102, y - 138); ctx.lineTo(x + 62, y - 80); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#6b7184'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = 'rgba(96,160,226,.35)'; ctx.fillRect(x - 40, y - 110, 12, 86);
    // steam rising from the spout in a slow loop
    for (let k = 0; k < 4; k++) { const p = ((t * 0.35 + k / 4) % 1), sx = x + 100 + 14 * Math.sin(p * 5 + k), sy = y - 150 - p * 90;
      ctx.fillStyle = 'rgba(160,170,190,' + (0.45 * (1 - p)).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(sx, sy, 7 + 10 * p, 0, TAU); ctx.fill(); }
    return [x + 70, y - 8]; };
  const toaster = (ctx, x, y) => { const t = now();   // base centre (x, y)
    ctx.fillStyle = '#d6dae4'; U.rr(ctx, x - 80, y - 110, 160, 110, 22); ctx.fill(); ctx.strokeStyle = '#6b7184'; ctx.lineWidth = 3; ctx.stroke();
    [-30, 30].forEach(dx => { ctx.fillStyle = '#3f4456'; U.rr(ctx, x + dx - 20, y - 116, 40, 12, 4); ctx.fill(); });
    const h = 0.55 + 0.1 * Math.sin(t * 1.2);
    [-30, 30].forEach(dx => { ctx.save(); ctx.globalAlpha = 0.85; poly(ctx, [[x + dx - 14, y - 96], [x + dx - 8, y - 86], [x + dx - 14, y - 76], [x + dx - 8, y - 66], [x + dx - 14, y - 56], [x + dx - 8, y - 46], [x + dx - 14, y - 36]], hot(h), 2.5); ctx.restore(); });
    ctx.fillStyle = '#3f4456'; ctx.fillRect(x + 80, y - 70, 10, 30); return [x - 80, y - 20]; };
  const deskLamp = (ctx, x, y) => { const t = now();   // base centre (x, y)
    ctx.fillStyle = '#5d6475'; U.rr(ctx, x - 50, y - 14, 100, 14, 6); ctx.fill();
    poly(ctx, [[x, y - 14], [x - 20, y - 110], [x + 40, y - 170]], '#5d6475', 7); circ(ctx, x - 20, y - 110, 6, DARK);
    const g = 0.75 + 0.05 * Math.sin(t * 1.5), gr = ctx.createRadialGradient(x + 62, y - 140, 4, x + 62, y - 140, 90);
    gr.addColorStop(0, 'rgba(255,214,90,' + (0.6 * g).toFixed(2) + ')'); gr.addColorStop(1, 'rgba(255,214,90,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x + 62, y - 140, 90, 0, TAU); ctx.fill();
    ctx.fillStyle = '#7b8194'; ctx.beginPath(); ctx.moveTo(x + 24, y - 190); ctx.lineTo(x + 70, y - 168); ctx.lineTo(x + 50, y - 130); ctx.lineTo(x + 16, y - 160); ctx.closePath(); ctx.fill();
    circ(ctx, x + 50, y - 148, 10, '#ffe9a0'); return [x - 50, y - 6]; };

  /* ---- round pictures ---- */
  // R1: kettle on a plug cut open; the charges rock harder as a bigger current is set
  const r1 = (ctx, v) => { const amp = Math.min(30, 1.6 * Math.max(0, v));
    const P = plug(ctx, 60, 200, 1, amp, Math.min(0.5, v / 40)); const k = kettle(ctx, 520, 470);
    ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(P.cable[0], P.cable[1]); ctx.bezierCurveTo(P.cable[0], 480, 360, 500, k[0] - 160, k[1]); ctx.lineTo(k[0] - 140, k[1]); ctx.stroke();
    tag(ctx, 'fuse', P.fuse[0] + 12, P.fuse[1], 300, 160, 'r'); tag(ctx, 'live', P.live[0], P.live[1], 300, 330, 'r'); tag(ctx, 'neutral', P.neut[0], P.neut[1], 24, 496, 'r'); tag(ctx, 'earth', P.earth[0], P.earth[1], 112, 496, 'r');
    data(ctx, ['P = 2760 W', 'V = 230 V', 'I = P ÷ V']); };

  // R2: a car fuse box. The spare blades show every standard rating; the headlamp circuit's slot holds an unmarked fuse.
  const r2 = ctx => { panel(ctx, 24, 122, 480, 104);
    BLADES.forEach(([a, c], i) => blade(ctx, 62 + i * 67, 158, c, String(a)));
    txt(ctx, T('spare blade fuses') + ' (A)', 264, 216, SOFT, 14, 'center');
    // battery, fuse slot, two headlamps, earth return (car body)
    const bx = 90, by = 380; ctx.fillStyle = '#3f4456'; U.rr(ctx, bx - 50, by - 34, 100, 68, 8); ctx.fill(); ctx.fillStyle = RED; ctx.fillRect(bx + 18, by - 44, 18, 10); ctx.fillStyle = '#9aa1b2'; ctx.fillRect(bx - 36, by - 44, 18, 10);
    txt(ctx, '+', bx + 27, by - 50, RED, 18, 'center'); txt(ctx, '12 V', bx, by + 8, '#fff', 18, 'center');
    ctx.fillStyle = '#e4e7ee'; U.rr(ctx, 200, 268, 90, 70, 10); ctx.fill(); ctx.strokeStyle = '#8c93a6'; ctx.lineWidth = 2; ctx.stroke();
    blade(ctx, 245, 296, '#b9bfcb', '?');
    const lamps = [[420, 300], [420, 420]];
    lamps.forEach(([x, y]) => { const g = 0.8 + 0.08 * Math.sin(now() * 1.3 + y);
      ctx.fillStyle = 'rgba(255,230,140,' + (0.35 * g).toFixed(2) + ')'; ctx.beginPath(); ctx.moveTo(x + 18, y - 16); ctx.lineTo(x + 64, y - 34); ctx.lineTo(x + 64, y + 34); ctx.lineTo(x + 18, y + 16); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#f4f6fb'; ctx.beginPath(); ctx.arc(x, y, 22, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke(); circ(ctx, x + 6, y, 7, '#ffe9a0'); });
    const wire = [[bx + 27, by - 44], [bx + 27, 250], [218, 250], [218, 280]], out = [[272, 280], [272, 250], [350, 250], [350, 300], [398, 300]], out2 = [[350, 300], [350, 420], [398, 420]];
    const ret1 = [[420, 322], [420, 350], [498, 350], [498, 470]], ret2 = [[420, 442], [420, 470], [498, 470]], back = [[498, 470], [bx - 27, 470], [bx - 27, by + 34]];
    [wire, out, out2].forEach(p => poly(ctx, p, '#c0392b', 3)); [ret1, ret2, back].forEach(p => poly(ctx, p, '#3f4456', 3));
    flow(ctx, wire, 40, ORG, 24, 3); flow(ctx, out, 40, ORG, 24, 3); flow(ctx, out2, 20, ORG, 24, 3); flow(ctx, ret1, 20, ORG, 24, 3); flow(ctx, ret2, 20, ORG, 24, 3); flow(ctx, back, 40, ORG, 24, 3);
    tag(ctx, 'battery', bx - 44, by - 20, 30, 300, 'r', 90); tag(ctx, 'headlamps', 404, 434, 250, 500, 'r', 110); };

  // R3: a bench grinder and its current over time: a big start-up surge that settles to the running current
  const SURGE = t => t < 0.15 ? 30 : t < 0.3 ? 4 + 26 * (1 - (t - 0.15) / 0.15) ** 2 : 4;
  const r3 = ctx => { const t = now();
    // grinder: motor body, guard and a spinning wheel
    const gx = 150, gy = 220; ctx.fillStyle = '#5d6475'; U.rr(ctx, gx - 60, gy - 36, 120, 72, 14); ctx.fill(); ctx.fillStyle = '#3f4456'; ctx.fillRect(gx - 70, gy + 36, 140, 14);
    circ(ctx, gx + 100, gy, 54, '#c9ced8', '#6b7184', 3); for (let k = 0; k < 6; k++) { const a = t * 3 + k * TAU / 6; line(ctx, gx + 100 + 12 * Math.cos(a), gy + 12 * Math.sin(a), gx + 100 + 48 * Math.cos(a), gy + 48 * Math.sin(a), '#8c93a6', 3); }
    circ(ctx, gx + 100, gy, 10, DARK); line(ctx, gx + 60, gy, gx + 90, gy, DARK, 6);
    ctx.strokeStyle = '#3f4456'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(gx + 100, gy, 62, -Math.PI * 0.95, -Math.PI * 0.1); ctx.stroke();
    // the cable goes to a fuse holder (unmarked type) and the plug
    poly(ctx, [[gx - 60, gy + 10], [40, gy + 10], [40, 140], [300, 140]], '#5d6475', 5); ctx.fillStyle = '#e4e7ee'; U.rr(ctx, 300, 122, 120, 36, 8); ctx.fill(); ctx.strokeStyle = '#8c93a6'; ctx.lineWidth = 2; ctx.stroke();
    cart(ctx, 316, 404, 140, 18, 0.1, 0);
    // graph of current against time
    const ox = 70, oy = 470, W = 400, Hh = 150, X = s => ox + s / 1.0 * W, Y = i => oy - i / 32 * Hh;
    line(ctx, ox, oy, ox + W + 10, oy, DARK, 2); line(ctx, ox, oy, ox, oy - Hh - 14, DARK, 2);
    txt(ctx, 'I (A)', ox - 8, oy - Hh - 20, SOFT, 14, 'left'); txt(ctx, 't (s)', ox + W + 4, oy + 22, SOFT, 14, 'right');
    [[30, '30'], [4, '4']].forEach(([i, s]) => { ctx.setLineDash([4, 4]); line(ctx, ox, Y(i), ox + W, Y(i), '#c3c8d6', 1.5); ctx.setLineDash([]); txt(ctx, s, ox - 8, Y(i) + 5, SOFT, 14, 'right'); });
    line(ctx, X(0.2), oy, X(0.2), oy + 6, DARK, 2); txt(ctx, '0.2', X(0.2), oy + 22, SOFT, 14, 'center'); txt(ctx, '0', ox, oy + 22, SOFT, 14, 'center');
    ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath(); for (let k = 0; k <= 200; k++) { const s = k / 200; k ? ctx.lineTo(X(s), Y(SURGE(s))) : ctx.moveTo(X(s), Y(SURGE(s))); } ctx.stroke();
    const s = (t / 4) % 1; dot(ctx, X(s), Y(SURGE(s)), VIO, 7); };

  // R4: two jobs side by side: a laptop's USB port with a bent cable, and an electric car's battery cable
  const r4 = ctx => { const t = now(); panel(ctx, 24, 122, 236, 376); panel(ctx, 270, 122, 236, 376); num(ctx, 1, 48, 148); num(ctx, 2, 294, 148);
    // laptop
    ctx.fillStyle = '#3f4456'; U.rr(ctx, 50, 190, 170, 110, 8); ctx.fill(); ctx.fillStyle = '#8fb4e3'; ctx.fillRect(60, 200, 150, 90);
    ctx.fillStyle = '#c9ced8'; ctx.beginPath(); ctx.moveTo(40, 300); ctx.lineTo(230, 300); ctx.lineTo(244, 326); ctx.lineTo(26, 326); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#8c93a6'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#3f4456'; ctx.fillRect(226, 310, 12, 8);
    // a bent USB plug and its cable, with a small charge flow out of the port
    ctx.fillStyle = '#9aa1b2'; ctx.save(); ctx.translate(244, 314); ctx.rotate(0.35); ctx.fillRect(0, -5, 16, 10); ctx.restore();
    const cab = [[256, 322], [250, 380], [180, 420], [90, 410], [60, 450]]; poly(ctx, cab, '#5d6475', 5); flow(ctx, cab, 22, ORG, 22, 2.6);
    // electric car: battery pack of cells under the floor, thick orange cable to the motor
    ctx.fillStyle = '#e4e7ee'; ctx.beginPath(); ctx.moveTo(286, 300); ctx.quadraticCurveTo(300, 236, 360, 226); ctx.lineTo(430, 226); ctx.quadraticCurveTo(480, 236, 492, 300); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#8c93a6'; ctx.lineWidth = 2; ctx.stroke();
    [[320, 310], [458, 310]].forEach(([x, y]) => { circ(ctx, x, y, 22, '#3f4456'); circ(ctx, x, y, 9, SILVER); const a = t * 2; line(ctx, x, y, x + 9 * Math.cos(a), y + 9 * Math.sin(a), DARK, 2); });
    ctx.fillStyle = '#5d6475'; U.rr(ctx, 290, 360, 200, 54, 8); ctx.fill(); for (let k = 0; k < 8; k++) { ctx.fillStyle = '#7dc27a'; U.rr(ctx, 298 + k * 24, 370, 18, 34, 4); ctx.fill(); }
    ctx.fillStyle = '#7b8194'; U.rr(ctx, 360, 440, 70, 44, 8); ctx.fill(); circ(ctx, 395, 462, 12, SILVER, DARK, 2); const a = t * 2; line(ctx, 395, 462, 395 + 10 * Math.cos(a), 462 + 10 * Math.sin(a), DARK, 2.5);
    const hv = [[480, 414], [480, 462], [430, 462]], hv2 = [[360, 462], [300, 462], [300, 414]];
    poly(ctx, hv, '#f08a24', 9); poly(ctx, hv2, '#f08a24', 9); flow(ctx, hv, 30, '#fff', 20, 3); flow(ctx, hv2, 30, '#fff', 20, 3); };

  // R5: a toaster on a plug cut open; charges rock in both the live and the neutral wire
  const r5 = ctx => { const P = plug(ctx, 50, 200, 0.95, 10, 0.12); const k = toaster(ctx, 390, 330);
    ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(P.cable[0], P.cable[1]); ctx.bezierCurveTo(P.cable[0], 460, 300, 470, 320, 400); ctx.lineTo(k[0] + 4, k[1]); ctx.stroke();
    tag(ctx, 'fuse', P.fuse[0] + 12, P.fuse[1], 290, 150, 'r'); tag(ctx, 'live', P.live[0], P.live[1], 270, 470, 'r'); tag(ctx, 'neutral', P.neut[0], P.neut[1], 40, 470, 'r'); tag(ctx, 'earth', P.earth[0], P.earth[1], 150, 470, 'r');
    txt(ctx, '230 V', 360, 160, VIO, 19, 'center'); };

  // R6 / R7: a big cartridge fuse in a circuit. Heat lines above the element grow with the power set on the slider.
  // fault: R7 shows a fixed demo loop in which a fault current warms the element and then the loop starts again.
  const heatLines = (ctx, x0, x1, y, k) => { if (k <= 0) return; const t = now(), n = Math.round(1 + 7 * clamp(k, 0, 1)), h = 16 + 90 * clamp(k, 0, 1);
    for (let i = 0; i < n; i++) { const x = x0 + (i + 0.5) * (x1 - x0) / n; ctx.strokeStyle = 'rgba(230,110,40,.55)'; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let j = 0; j <= 12; j++) { const yy = y - 6 - j * h / 12, xx = x + 6 * Math.sin(j * 0.8 - t * 2.4 + i); j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } };
  const bigFuse = (ctx, v, vmax, I, fault) => { const y = 340, x0 = 120, x1 = 580;
    let heat = 0.18, amp = 6;
    if (fault) { const p = (now() % 10) / 10, f = p < 0.2 ? 0 : p < 0.6 ? (p - 0.2) / 0.4 : p < 0.8 ? 1 : 1 - (p - 0.8) / 0.2; heat = 0.18 + 0.72 * f * f; amp = 6 + 16 * f; }
    poly(ctx, [[40, y], [x0, y]], '#5d6475', 6); poly(ctx, [[x1, y], [660, y]], '#5d6475', 6);
    rock(ctx, [[40, y], [x0, y]], amp, ORG, 24, 3.4); rock(ctx, [[x1, y], [660, y]], amp, ORG, 24, 3.4);
    heatLines(ctx, x0 + 70, x1 - 70, y - 40, Math.max(0, v) / vmax);
    cart(ctx, x0, x1, y, 70, heat, amp, 4);
    tag(ctx, 'fuse element', 350, y + 6, 240, 470, 'r', 160);
    data(ctx, ['I = ' + I + ' A', 'R = 0.005 Ω', 'P = I²R']); };
  const r6 = (ctx, v) => bigFuse(ctx, v, 5, 20, false);
  const r7 = (ctx, v) => bigFuse(ctx, v, 100, 100, true);

  // R8: a desk lamp's plug with thin flex
  const r8 = ctx => { const P = plug(ctx, 50, 200, 0.95, 4, 0.1); const k = deskLamp(ctx, 400, 470);
    ctx.strokeStyle = '#8c93a6'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(P.cable[0], P.cable[1]); ctx.bezierCurveTo(P.cable[0], 480, 280, 500, k[0], k[1]); ctx.stroke();
    tag(ctx, 'fuse', P.fuse[0] + 12, P.fuse[1], 290, 150, 'r'); tag(ctx, 'flex', 250, 478, 250, 430, 'l', 90); };

  /* ================= H106 · Fuses ================= */
  G('elec')('H106', 'hsfuse', '🧯', 'Fuse Picker', 'Fuses: Load Current I = P ÷ V, Element Heating P = I²R and Fuse Types',
    'A <b>fuse</b> is a thin metal element that heats up as current passes, P = I²R. At the normal current the heat escapes and the element stays whole; in a fault the current is many times bigger, the heat grows with the <b>square</b> of the current, and the element melts and breaks the circuit. To choose a fuse, work out the load current <b>I = P ÷ V</b> and pick the <b>next standard rating above it</b> (plug fuses 3 A, 5 A, 13 A; car blades 5 to 30 A), but never above what the cable can carry. The fuse goes in the <b>live</b> wire so that a blown fuse leaves nothing inside at high voltage. Types suit different jobs: <b>glass</b> fast-acting fuses for small electronics, <b>ceramic</b> sand-filled fuses for the huge fault currents of the mains, <b>slow-blow</b> fuses for motors and transformers with a start-up surge, <b>thermal</b> fuses that open at a set temperature such as 152 °C, self-resetting <b>PTC</b> fuses for ports, tiny <b>SMD</b> fuses on circuit boards, <b>blade</b> fuses in cars, and <b>bolt-down</b> fuses for battery and inverter cables. Safety: switch off before changing a fuse, never fit a larger one or a piece of wire, and leave mains work to qualified people.',
    'I = P ÷ V      fuse rating: the next standard value above I      P = I²R      2 × the current → 4 × the heat',
    'Work out the current first with I = P ÷ V, then go up to the next standard rating. In P = I²R, square the current before multiplying by the resistance.',
    'With an adult, look at the label under a kettle or a hairdryer and work out its current with I = P ÷ V. Then look (with the appliance unplugged) at the number printed on its plug fuse, or at the coloured blade fuses in a car\'s fuse box and the table in its handbook.',
    [ pic('Kettle current', 'A kettle is rated <b>2760 W</b> on the <b>230 V</b> mains. Set the current it draws, in amperes.', 12, [0, 20, 0.5, 'current (A)'],
        'I = P ÷ V = 2760 ÷ 230 = 12 A. Plug fuses come in 3 A, 5 A and 13 A, so the next rating above 12 A is the 13 A fuse.', r1),
      chp('Car blade fuse', 'Two headlamps take <b>120 W</b> in total from a car\'s <b>12 V</b> battery. Blade fuses come in 5, 7.5, 10, 15, 20, 25 and 30 A. Which blade should protect this circuit: the next rating above the load current?',
        ['5 A blade', '10 A blade', '15 A blade', '30 A blade'], 3,
        'I = P ÷ V = 120 ÷ 12 = 10 A. A 5 A blade blows at once, and a 10 A blade runs right at its limit and blows from small surges. 15 A is the next rating above 10 A; a 30 A blade could let the wire overheat before it blows.', r2),
      chp('Start-up surge', 'A bench grinder draws <b>4 A</b> while it runs, but about <b>30 A</b> for the first <b>0.2 s</b> as its motor starts. Which fuse protects it without blowing at every start?',
        ['Fast-acting glass fuse', 'Slow-blow (time-delay) fuse', 'Thermal fuse that opens at 152 °C', 'Tiny SMD fuse'], 2,
        'A fast fuse rated just above 4 A would melt in the 30 A surge. A slow-blow fuse has a heavier element that needs time to heat up, so it rides through a 0.2 s surge but still blows if a fault keeps the current high.', r3),
      chp('Pick the fuse: two jobs', 'Pick a fuse type for each job. <b>Job 1</b>: a laptop USB port that may be shorted and must then reset itself. <b>Job 2</b>: an electric car\'s main battery cable, carrying hundreds of amperes.',
        ['PTC resettable; bolt-down', 'Bolt-down; PTC resettable', 'Glass; SMD', 'Thermal; ceramic'], 1,
        'Job 1: a PTC fuse warms up in a short, its resistance jumps and the current drops to a trickle; when the short is removed it cools and resets. Job 2: a high-power bolt-down fuse has a heavy element and bolted ends, made for hundreds of amperes and a firm joint.', r4),
      chp('Live, not neutral', 'In a mains plug the fuse is fitted in the <b>live</b> wire, never in the neutral. Why?',
        ['The neutral carries no current', 'A blown fuse leaves nothing inside live', 'The live wire is thicker', 'It makes the fuse blow faster'], 2,
        'Current flows in both the live and the neutral, so a fuse in either would stop it. But only the live is at 230 V: when a fuse in the live blows, the appliance is cut off from the high voltage, so a faulty metal part cannot give a shock. A fuse in the neutral would leave the parts live.', r5),
      pic('Heat in the element', 'A <b>20 A</b> fuse carries its rated current of <b>20 A</b>. Its thin element has a resistance of <b>0.005 Ω</b>. Set the heat made in the element each second, P = I²R, in watts.', 2, [0, 5, 0.1, 'power (W)'],
        'P = I²R = 20² × 0.005 = 400 × 0.005 = 2 W. This small heat escapes to the air, so the element stays below its melting point.', r6),
      pic('Fault current', 'A short circuit drives <b>100 A</b> through the same <b>0.005 Ω</b> element. Taking its resistance as unchanged, set the heat made in the element each second, in watts.', 50, [0, 100, 1, 'power (W)'],
        'P = I²R = 100² × 0.005 = 10 000 × 0.005 = 50 W. Five times the current gives 5² = 25 times the heat (25 × 2 W = 50 W), so the thin element melts in a moment and breaks the circuit.', r7),
      chp('Bigger fuse', 'A lamp\'s <b>5 A</b> plug fuse keeps blowing, and someone wants to fit a <b>13 A</b> fuse instead. The lamp\'s thin flex is made for about <b>6 A</b>. What could happen?',
        ['The lamp just gets brighter', 'Nothing: a bigger fuse is safer', 'The flex overheats before the fuse blows', 'The new fuse blows even sooner'], 3,
        'Between 6 A and 13 A the 13 A fuse stays whole while the flex heats up (P = I²R), melts its insulation and can start a fire. A fuse that keeps blowing means a fault: switch off, find the fault, and fit only the rated 5 A fuse.', r8) ]);
})();
