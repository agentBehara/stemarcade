/* ================= HIGH SCHOOL · Physics · Fluids · Hydraulic Jack (syllabus topic H117) =================
   A cut-open hydraulic jack: a handle (lever) works a small pump piston; two ball check valves let oil in from the
   reservoir on the up-stroke and out to the wide ram on the down-stroke; a gauge reads the oil pressure, and a
   release valve joins the ram back to the reservoir. The demo jack pumps and its ram rises stroke by stroke.
   Eight rounds: lever force (5 : 1), pressure under the pump piston p = F ÷ A, the ram force by Pascal,
   the overall force multiplication, the ram rise per stroke from equal volumes A₁d₁ = A₂d₂, work in = work out,
   strokes needed for a 2 cm lift, and what the release valve does. Placed in Physics → Fluids. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Fluids · Hydraulic Jack';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4f5568', STEEL = '#b7bdca', BODY = '#d5d9e2', OIL = '#e0a43a', OILD = '#b9781c', WOOD = '#d8a466';
  const fr = x => x - Math.floor(x);
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(13, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const box = (ctx, x, y, w, h, fill, stroke, lw = 2) => { if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.strokeRect(x, y, w, h); } };
  const data = (ctx, list, x = 640, y = 232, col = VIO, size = 19) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, size));
  // a part label with a thin leader line (text through T so every language gets it)
  const tag = (ctx, key, px, py, lx, ly, align = 'left', size = 15) => { line(ctx, px, py, lx, ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    txt(ctx, T(key), lx + (align === 'left' ? 4 : -4), ly, '#4a4f63', size, align); };
  // a point a fraction u (0…1) of the way along a polyline
  const along = (pts, u) => { const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(L); tot += L; }
    let d = u * tot; for (let i = 0; i < seg.length; i++) { if (d <= seg[i] || i === seg.length - 1) { const f = seg[i] ? Math.min(1, d / seg[i]) : 0; return [pts[i][0] + f * (pts[i + 1][0] - pts[i][0]), pts[i][1] + f * (pts[i + 1][1] - pts[i][1])]; } d -= seg[i]; } return pts[0]; };

  /* ---------- the jack (drawn in its own frame; the caller places and scales it) ----------
     frame: ground y 480; base block x 50…610, y 425…480 with three oil channels inside.
     ram bore x 74…206 (wide), pump bore x 326…350 (narrow), reservoir x 400…590, y 300…425.
     handle pivot (288, 262): the pump rod is 50 px from the pivot and the hand 250 px (a 5 : 1 lever).
     The demo (the same for every round, never tied to an answer): one stroke every P s, down then up; the ram rises a fixed
     step on each down-stroke for NS strokes, then the demo starts over with a slow cross-fade. */
  const P = 2.2, NS = 6, STEP = 7, PX = 288, PY = 262, RA = 50, RH = 250;
  const OUT = [[338, 418], [338, 446], [206, 446], [178, 436]];             // pump → outlet check valve → ram
  const INL = [[445, 400], [445, 446], [350, 446], [338, 436]];             // reservoir → inlet check valve → pump
  const state = t => { const k = Math.floor(t / P), ph = fr(t / P), dn = ph < 0.5, s = dn ? (1 - Math.cos(TAU * ph)) / 2 : 1;
    const th = -0.12 - 0.2 * Math.cos(TAU * ph), c = fr(t / (P * NS)), kk = Math.floor(c * NS);
    const rise = (kk + s) * STEP, fade = c > 1 - 0.5 / NS ? (c - (1 - 0.5 / NS)) * NS * 2 : 0;
    const out = Math.max(0, Math.sin(TAU * ph)), inl = Math.max(0, -Math.sin(TAU * ph));
    const fOut = k + s, fIn = k + (dn ? 0 : (1 - Math.cos(TAU * (ph - 0.5))) / 2);
    return { t, th, rise, fade, out, inl, fOut, fIn, ph }; };
  // the parts that move with the ram (oil under the ram, ram, load, reservoir level), drawn at a given rise and opacity
  const ramParts = (ctx, rise, a) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha = a;
    const top = 236 - rise, bot = top + 170;
    box(ctx, 404, 330 + rise * 0.7, 182, 95 - rise * 0.7, 'rgba(224,164,58,.55)');                    // reservoir oil (falls as the ram takes oil)
    box(ctx, 74, bot, 132, 446 - bot, 'rgba(224,164,58,.85)');                                         // oil under the ram
    const g = ctx.createLinearGradient(78, 0, 202, 0); g.addColorStop(0, '#9aa1b0'); g.addColorStop(0.45, '#eef0f5'); g.addColorStop(1, '#8c93a3');
    ctx.fillStyle = g; ctx.fillRect(78, top, 124, 170); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.strokeRect(78, top, 124, 170);
    box(ctx, 78, bot - 10, 124, 10, '#5d6475');                                                         // seal ring
    box(ctx, 96, top - 8, 88, 8, '#7d8496', DARK, 2);                                                   // saddle
    ctx.fillStyle = WOOD; ctx.fillRect(64, top - 72, 152, 64); ctx.strokeStyle = '#8a5a26'; ctx.lineWidth = 2.5; ctx.strokeRect(64, top - 72, 152, 64);  // the load: a crate
    line(ctx, 64, top - 40, 216, top - 40, '#a8743a', 2); line(ctx, 64, top - 72, 216, top - 8, '#a8743a', 2); line(ctx, 64, top - 8, 216, top - 72, '#a8743a', 2);
    ctx.restore(); };
  // a ball check valve on a channel at (x, y): the ball lifts off its seat by `open` (0…1)
  const valve = (ctx, x, y, open) => { box(ctx, x - 11, y - 20, 22, 30, 'rgba(224,164,58,.85)', DARK, 2);
    ctx.fillStyle = DARK; ctx.beginPath(); ctx.moveTo(x - 11, y + 4); ctx.lineTo(x - 5, y - 2); ctx.lineTo(x + 5, y - 2); ctx.lineTo(x + 11, y + 4); ctx.closePath(); ctx.fill();
    const by = y - 8 - 7 * open; circ(ctx, x, by, 6, '#eceef3', DARK, 1.8); line(ctx, x, y - 20, x, by - 6, '#8a8fa8', 1.5); };
  // gauge: dial with ticks (no numbers); f = 0…1 of the scale
  const gauge = (ctx, x, y, r, f) => { circ(ctx, x, y, r + 4, '#8c93a3'); circ(ctx, x, y, r, '#fff', DARK, 2);
    const a0 = Math.PI * 0.75, sw = Math.PI * 1.5; for (let k = 0; k <= 10; k++) { const a = a0 + k / 10 * sw, r1 = r * (k % 5 ? 0.82 : 0.7);
      line(ctx, x + r1 * Math.cos(a), y + r1 * Math.sin(a), x + r * 0.94 * Math.cos(a), y + r * 0.94 * Math.sin(a), DARK, k % 5 ? 1.5 : 2.5); }
    const a = a0 + Math.max(0, Math.min(1, f)) * sw; line(ctx, x, y, x + r * 0.78 * Math.cos(a), y + r * 0.78 * Math.sin(a), RED, Math.max(2, r / 10)); circ(ctx, x, y, Math.max(3, r / 8), DARK); };
  const jack = (ctx, o = {}) => { const st = state(now()), { th } = st, sx = o.s || 1;
    ctx.save(); ctx.translate(o.x || 0, o.y || 0); ctx.scale(sx, sx);
    // ground and the base block with its channels
    line(ctx, 30, 481, 630, 481, '#b9b2a4', 3);
    ctx.fillStyle = BODY; U.rr(ctx, 50, 425, 560, 55, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const chan = (pts, w = 9) => { ctx.strokeStyle = 'rgba(224,164,58,.9)'; ctx.lineWidth = w; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
    chan([[338, 440], [338, 446], [200, 446]]); chan([[445, 425], [445, 446], [350, 446]]); chan([[110, 440], [110, 466], [560, 466], [560, 425]]); chan([[250, 446], [250, 368]], 6);
    ctx.lineCap = 'butt';
    // reservoir, ram cylinder and pump cylinder walls (oil drawn inside them)
    ctx.fillStyle = '#f4f1ea'; ctx.fillRect(400, 300, 190, 125); ctx.fillStyle = '#f4f5f8'; ctx.fillRect(74, 240, 132, 200);
    ramParts(ctx, st.rise, 1 - st.fade); ramParts(ctx, 0, st.fade);
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.strokeRect(400, 300, 190, 125); box(ctx, 470, 290, 40, 10, '#8c93a3', DARK, 2);   // reservoir and its filler cap
    box(ctx, 66, 250, 8, 190, '#9aa1b0', DARK, 2); box(ctx, 206, 250, 8, 190, '#9aa1b0', DARK, 2);
    // pump: oil below the piston, piston, rod
    const ay = PY + RA * Math.sin(th), ax = PX + RA * Math.cos(th), py = ay + 70;
    ctx.fillStyle = '#f4f5f8'; ctx.fillRect(326, 300, 24, 140); box(ctx, 326, py + 46, 24, 446 - py - 46, 'rgba(224,164,58,.85)');
    box(ctx, 327, py, 22, 46, '#c3c8d4', DARK, 2); box(ctx, 327, py + 40, 22, 6, '#5d6475');
    box(ctx, 322, 300, 4, 140, '#9aa1b0', DARK, 1.5); box(ctx, 350, 300, 4, 140, '#9aa1b0', DARK, 1.5);
    line(ctx, ax, ay, 338, py, '#7d8496', 6);
    // pivot post and the handle (a lever pivoted at its left end)
    box(ctx, 282, PY, 12, 425 - PY, '#9aa1b0', DARK, 2);
    const hx = PX + RH * Math.cos(th), hy = PY + RH * Math.sin(th), ex = PX + (RH + 34) * Math.cos(th), ey = PY + (RH + 34) * Math.sin(th);
    line(ctx, PX, PY, ex, ey, DARK, 11); line(ctx, PX, PY, ex, ey, '#9aa1b0', 7);
    line(ctx, hx, hy, ex, ey, '#3d6fb6', 12);                                                          // rubber grip
    circ(ctx, PX, PY, 7, '#eceef3', DARK, 2.5); circ(ctx, ax, ay, 4.5, '#eceef3', DARK, 2);
    // check valves: the outlet opens on the down-stroke, the inlet on the up-stroke
    valve(ctx, 282, 456, st.out); valve(ctx, 395, 456, st.inl);
    // release valve on the return channel (closed): a screw with a knob
    box(ctx, 474, 457, 22, 18, '#8c93a3', DARK, 2); box(ctx, 481, 448, 8, 10, '#5d6475'); circ(ctx, 485, 445, 7, '#c0392b', DARK, 2);
    // oil drops carried along the channels by each stroke
    for (let j = 0; j < 5; j++) { const [x, y] = along(OUT, fr(st.fOut * 0.4 + j / 5)); dot(ctx, x, y, OILD, 3); }
    for (let j = 0; j < 5; j++) { const [x, y] = along(INL, fr(st.fIn * 0.4 + j / 5)); dot(ctx, x, y, OILD, 3); }
    // gauge on the ram side of the outlet valve
    gauge(ctx, 250, 345, 22, o.gauge != null ? o.gauge : 0.55 + 0.05 * st.out);
    const geo = { st, hx, hy, ax, ay, py, top:236 - st.rise * (1 - st.fade) };
    if (o.over) o.over(ctx, geo);
    ctx.restore(); return geo; };
  const big1 = { x:0, y:0, s:1 }, small = { x:-30, y:96, s:0.8 };   // full-size (slider rounds) and fitted left of the option boxes (choice rounds)

  /* ---------- four-way choice with the picture on the left; long options shrink to 17 px, then wrap onto two lines ---------- */
  const wid = (ctx, s, size) => { ctx.save(); ctx.font = '800 ' + size + 'px "Nunito", "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const fitSize = (ctx, s, maxW, hi, lo) => { let size = hi; while (size > lo && wid(ctx, s, size) > maxW) size--; return size; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, MW = 345; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o), col = on ? '#fff' : INK; U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:col });
      if (wid(ctx, s, 17) <= MW) U.text(ctx, s, 568, y + 45, { size:fitSize(ctx, s, MW, 20, 17), color:col });
      else { const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m2 = Math.max(wid(ctx, w.slice(0, j).join(' '), 17), wid(ctx, w.slice(j).join(' '), 17)); if (m2 < bw) { bw = m2; best = j; } }
        const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, MW, 17, 11), fitSize(ctx, b, MW, 17, 11));
        U.text(ctx, a, 568, y + 33, { size:sz, color:col }); U.text(ctx, b, 568, y + 58, { size:sz, color:col }); } }); };
    return r; };

  /* ---------- round pictures ---------- */
  // R1: the handle as a lever: the hand's 40 N, the distances from the pivot, and the rod's push set on the slider
  const r1 = (ctx, v) => { jack(ctx, Object.assign({}, big1, { over:(c, g) => { const { th } = g.st, ux = Math.cos(th), uy = Math.sin(th), nx = -uy, ny = ux;
      arrow(c, g.hx, g.hy - 62, g.hx, g.hy - 10, GRN, 4); txt(c, '40 N', g.hx + 12, g.hy - 40, GRN, 17);
      // distance brackets above the handle: pivot → rod (x) and pivot → hand (5x)
      const br = (d, off, lab) => { const x0 = PX - nx * off, y0 = PY - ny * off, x1 = x0 + d * ux, y1 = y0 + d * uy; line(c, x0, y0, x1, y1, VIO, 2);
        line(c, x0 + nx * 6, y0 + ny * 6, x0 - nx * 6, y0 - ny * 6, VIO, 2); line(c, x1 + nx * 6, y1 + ny * 6, x1 - nx * 6, y1 - ny * 6, VIO, 2);
        txt(c, lab, (x0 + x1) / 2 - nx * 14, (y0 + y1) / 2 - ny * 14, VIO, 16, 'center'); };
      br(RA, 22, 'x'); br(RH, 52, '5x');
      const L = Math.min(1, Math.max(0, v) / 400) * 110; if (L > 2) arrow(c, 372, 270, 372, 270 + L, RED, 4); txt(c, 'F', 384, 300, RED, 18);
      line(c, PX - 4, PY + 6, 276, 290, '#8a8fa8', 1.5); U.text(c, T('pivot'), 276, 302, { size:14, color:'#4a4f63', align:'right', bg:'rgba(255,255,255,.85)' }); } }));
    data(ctx, ['F₁ = 40 N', 'x : 5x']); };
  // R2: pressure under the pump piston: the big gauge (and the jack's gauge) read the value set on the slider
  const r2 = (ctx, v) => { const f = Math.max(0, v) / 2000; jack(ctx, Object.assign({}, big1, { gauge:f, over:(c, g) => {
      arrow(c, 308, g.py - 34, 308, g.py + 6, RED, 4); txt(c, 'F', 304, g.py - 40, RED, 17, 'right'); tag(c, 'pump piston', 350, g.py + 20, 362, 300, 'left', 14); } }));
    data(ctx, ['F = 200 N', 'A = 2 cm²']); gauge(ctx, 800, 385, 78, f); txt(ctx, 'p', 800, 440, SOFT, 18, 'center'); };
  // R3: the same pressure under the wide ram; the ram's upward push is set on the slider
  const r3 = (ctx, v) => { jack(ctx, Object.assign({}, big1, { over:(c, g) => { const bot = g.top + 170;
      for (let k = 0; k < 5; k++) arrow(c, 88 + k * 26, bot + 26, 88 + k * 26, bot + 8, ORG, 2.5);
      const L = Math.min(1, Math.max(0, v) / 10000) * 150; if (L > 2) arrow(c, 140, bot - 6, 140, bot - 6 - L, RED, 5); txt(c, 'F', 152, bot - 20, RED, 18);
      tag(c, 'ram', 202, g.top + 30, 226, g.top - 20, 'left'); } }));
    data(ctx, ['p = 1000 kPa', 'A = 50 cm²']); };
  // R4: the whole jack: 40 N in at the hand, F = ? out at the ram
  const r4 = ctx => { jack(ctx, Object.assign({}, small, { over:(c, g) => { arrow(c, g.hx, g.hy - 66, g.hx, g.hy - 10, GRN, 4.5); txt(c, '40 N', g.hx + 12, g.hy - 44, GRN, 20);
      arrow(c, 236, g.top - 20, 236, g.top - 100, RED, 5); txt(c, 'F = ?', 246, g.top - 64, RED, 20); } })); };
  // R5: one stroke: the pump piston moves 5 cm; panel with the oil pushed out (narrow) and taken in under the ram (wide, set by the slider)
  const r5 = (ctx, v) => { jack(ctx, big1);
    const t = now(), s = (1 - Math.cos(TAU * fr(t / P))) / 2, h = Math.min(10, Math.max(0, v)) * 11;
    ctx.fillStyle = 'rgba(255,255,255,.92)'; U.rr(ctx, 636, 205, 290, 290, 14); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; ctx.stroke();
    // pump: 5 cm stroke shown as 100 px; the piston glides down and up over the shaded oil it pushes out
    box(ctx, 672, 232, 24, 230, '#f4f5f8', DARK, 2); box(ctx, 673, 330, 22, 131, 'rgba(224,164,58,.85)'); box(ctx, 673, 330, 22, 100, 'rgba(185,120,28,.35)');
    box(ctx, 673, 290 + 100 * s, 22, 40, '#c3c8d4', DARK, 2); line(ctx, 684, 232, 684, 290 + 100 * s, '#7d8496', 5);
    line(ctx, 708, 330, 708, 430, VIO, 2); line(ctx, 702, 330, 714, 330, VIO, 2); line(ctx, 702, 430, 714, 430, VIO, 2); txt(ctx, 'd₁ = 5 cm', 718, 386, VIO, 15);
    txt(ctx, 'A₁ = 2 cm²', 650, 486, SOFT, 15);
    // ram: wide bore; the slab of oil it takes in has the height set on the slider
    box(ctx, 790, 300, 120, 162, '#f4f5f8', DARK, 2); box(ctx, 791, 440, 118, 21, 'rgba(224,164,58,.85)'); if (h > 0) box(ctx, 791, 440 - h, 118, h, 'rgba(185,120,28,.35)');
    box(ctx, 795, 340 - h, 110, 100, '#c3c8d4', DARK, 2);
    if (h > 3) { line(ctx, 780, 440, 780, 440 - h, RED, 2); line(ctx, 774, 440, 786, 440, RED, 2); line(ctx, 774, 440 - h, 786, 440 - h, RED, 2); }
    txt(ctx, 'd₂', 770, 434 - h / 2, RED, 16, 'right'); txt(ctx, 'A₂ = 50 cm²', 800, 486, SOFT, 15); };
  // R6: work in and out: the hand's long path and the ram's short rise
  const r6 = ctx => { jack(ctx, Object.assign({}, small, { over:(c, g) => {
      c.setLineDash([6, 6]); c.strokeStyle = GRN; c.lineWidth = 2.5; c.beginPath(); c.arc(PX, PY, RH, -0.32, 0.08); c.stroke(); c.setLineDash([]);
      arrow(c, g.hx, g.hy - 50, g.hx, g.hy - 8, GRN, 4); txt(c, 'F₁ = 40 N', 430, 128, GRN, 20); txt(c, 'd₁ = 25 cm', 430, 154, GRN, 20);
      arrow(c, 236, g.top - 20, 236, g.top - 80, RED, 5); txt(c, 'F₂ = 5000 N', 246, g.top - 56, RED, 20); txt(c, 'd₂ = 2 mm', 246, g.top - 30, RED, 20); } })); };
  // R7: strokes needed: the demo keeps pumping; the stroke counter shows the number set on the slider
  const r7 = (ctx, v) => { jack(ctx, big1);
    data(ctx, ['Δh₁ = 2 mm', 'Δh = 2 cm']);
    const n = Math.max(0, Math.min(40, Math.round(v))); ctx.fillStyle = 'rgba(255,255,255,.92)'; U.rr(ctx, 636, 300, 284, 130, 14); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; ctx.stroke();
    for (let i = 0; i < n; i++) { const row = Math.floor(i / 20), j = i % 20, gk = Math.floor(j / 5), m = j % 5, x = 656 + gk * 62 + m * 10, y = 322 + row * 52;
      if (m === 4) line(ctx, x - 44, y + 32, x + 4, y + 4, VIO, 3); else line(ctx, x, y, x, y + 36, VIO, 3); } };
  // R8: the release valve (closed) on the channel from the ram back to the reservoir; the parts are named
  const r8 = ctx => { jack(ctx, Object.assign({}, small, { over:(c, g) => {
      txt(c, T('reservoir'), 408, 322, '#4a4f63', 17);
      [282, 395].forEach(x => { line(c, x, 466, 338, 494, '#8a8fa8', 1.5); dot(c, x, 466, '#8a8fa8', 3); }); txt(c, T('check valves'), 338, 512, '#4a4f63', 18, 'center');
      tag(c, 'release valve', 496, 470, 470, 512, 'left', 18); } })); };

  /* ================= H117 · Hydraulic jack ================= */
  G('fluid')('H117', 'hsjack', '🏋️', 'Hydraulic Jack', 'Lever & Pascal: F₂ = F₁ × A₂ ÷ A₁, A₁d₁ = A₂d₂',
    'A hydraulic jack multiplies force twice. First the <b>handle is a lever</b>: with your hand 5 times as far from the pivot as the pump rod, the rod pushes 5 times harder. Then <b>Pascal\'s principle</b>: the pressure <b>p = F ÷ A</b> made under the small pump piston acts everywhere in the oil, so the wide ram gets a force <b>F = p × A</b> that is bigger by the ratio of the areas. The multipliers multiply. Oil hardly squashes, so the volume pushed out equals the volume taken in: <b>A₁d₁ = A₂d₂</b>, and the ram moves only a little per stroke. <b>Work in = work out</b> (ignoring friction): the jack trades distance for force, never makes energy. Two <b>check valves</b> let oil pass one way only, and a <b>release valve</b> lets the oil go back to the reservoir to lower the load.',
    'F_rod = F_hand × 5      p = F ÷ A      F_ram = p × A_ram      A₁d₁ = A₂d₂      W = F × d      1 cm² = 0.0001 m²',
    'Lever: force × distance from the pivot is the same on both sides. Pascal: p = F ÷ A is the same everywhere in the oil, so F₂ = F₁ × A₂ ÷ A₁. Equal volumes: A₁d₁ = A₂d₂. Work in = work out. Change cm² to m² before using p = F ÷ A.',
    'Join two plastic syringes of different sizes with a short tube, filled with water. Push the small plunger: the big one moves out only a little, but it pushes much harder. Then try to stop each plunger with your thumb and feel the difference.',
    [ pic('Lever handle', 'You push the jack handle down with <b>40 N</b>. The handle is a lever: your hand is <b>5 times</b> as far from the pivot as the pump rod. What force does the rod push on the pump piston?', 200, [0, 400, 10, 'force on the piston (N)'],
        'Moments about the pivot balance: F × x = 40 × 5x, so F = 40 × 5 = 200 N. In return, your hand moves 5 times as far as the rod.', r1),
      pic('Pressure under the piston', 'The pump piston has an area of <b>2 cm²</b> and is pushed down with <b>200 N</b>. Find the oil pressure under it, <b>p = F ÷ A</b>, in kilopascals (1 cm² = 0.0001 m²).', 1000, [0, 2000, 50, 'pressure (kPa)'],
        'A = 2 cm² = 0.0002 m², so p = F ÷ A = 200 ÷ 0.0002 = 1 000 000 Pa = 1000 kPa, about 10 times the pressure of the air around us.', r2),
      pic('Pascal lifts the ram', 'By Pascal\'s principle the same pressure of <b>1000 kPa</b> acts everywhere in the oil, also under the ram, whose area is <b>50 cm²</b>. Find the upward force on the ram, <b>F = p × A</b>, in newtons.', 5000, [0, 10000, 100, 'force on the ram (N)'],
        'A = 50 cm² = 0.005 m², so F = p × A = 1 000 000 × 0.005 = 5000 N. That is 25 times the 200 N on the pump piston, because the ram\'s area is 25 times bigger (50 ÷ 2 = 25).', r3),
      chp('Total multiplication', 'Your hand pushes with <b>40 N</b>. The lever multiplies the force by <b>5</b>, and the two pistons multiply it by <b>25</b>. What is the overall force multiplication of the jack?', ['×5', '×25', '×30', '×125'], 4,
        'Multipliers in a chain multiply: 5 × 25 = 125. Check: 40 N × 125 = 5000 N on the ram. Adding them (5 + 25 = 30) is the common mistake.', r4),
      pic('One stroke', 'One stroke pushes the pump piston (<b>2 cm²</b>) down <b>5 cm</b>. Oil hardly squashes, so the same volume goes in under the ram (<b>50 cm²</b>): <b>A₁d₁ = A₂d₂</b>. How far does the ram rise, in millimetres?', 2, [0, 10, 0.1, 'ram rise (mm)'],
        'Volume pushed out = A₁d₁ = 2 × 5 = 10 cm³. Ram rise d₂ = 10 ÷ 50 = 0.2 cm = 2 mm. The force grew 25 times, and the distance shrank 25 times.', r5),
      chp('Work in, work out', 'In one stroke your hand pushes the handle end with <b>40 N</b> through <b>25 cm</b>, and the ram lifts <b>5000 N</b> by <b>2 mm</b>. Ignoring friction, work in = work out. How much work is that per stroke?', ['1250 J', '10 J', '2 J', '1000 J'], 2,
        'Work in = 40 N × 0.25 m = 10 J. Work out = 5000 N × 0.002 m = 10 J. The jack multiplies force, not energy: it pays for the big force with a small distance.', r6),
      pic('Strokes to lift', 'Each stroke raises the ram by <b>2 mm</b>. How many strokes are needed to lift the load by <b>2 cm</b>?', 10, [0, 40, 1, 'strokes'],
        '2 cm = 20 mm, and 20 ÷ 2 = 10 strokes. Check with energy: lifting 5000 N by 0.02 m needs 5000 × 0.02 = 100 J, which is 10 strokes of 10 J.', r7),
      chp('Release valve', 'The job is done and you open the <b>release valve</b>. What happens?', ['The pump pushes oil into the ram faster', 'The pressure rises so the jack can lift more', 'Oil flows back to the reservoir; the ram lowers', 'Air gets in and cools the hot oil'], 3,
        'Opening the valve joins the ram cylinder to the reservoir. The weight on the ram pushes the oil back into the reservoir and the ram goes down, ready for the next lift. While you pump, the closed release valve and the check valves stop the oil from flowing back.', r8) ]);
})();
