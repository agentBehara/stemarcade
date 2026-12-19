/* ================= HIGH SCHOOL · Real world · Civil & Water: rebar lap splices (syllabus topic H125) =================
   Steel bars come in about 12 m lengths, so longer beams need laps: two bars overlapped so the concrete passes the
   force from one bar to the other. Eight rounds: lap length ≈ 50 × d, the bar size from a lap, whether a 3 m beam needs
   a lap, the number of laps along a 30 m beam, where to lap bottom bars in a simply supported beam (near the supports,
   not at mid-span), where to lap top bars in a continuous beam (mid part of the span, not over the supports), staggering
   at most half of the bars at one section, and the extra steel the laps add (d² ÷ 162 kg/m). The rule of thumb 50 × d is
   for learning only: real lap lengths follow the structural drawing and the local code (for example IS 456).
   Motion rules: beams sag gently under a load that breathes on a fixed 4 s loop, with tension and compression zones
   shaded from the beam's support layout (never from the answer); force dots travel through the lap and short bond
   struts drift across it at a fixed speed; a bundle of bar pieces sways under a spring scale. Slider-driven parts only
   draw the student's own value (lap length, bar size, number of laps, bars lapped, scale needle). Nothing stops, lines
   up or changes colour at the correct value. Placed in Real World → Roads, Tunnels & Buildings. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Civil & Water · Lap Splices';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const CONC = '#c3c5cc', CONC2 = '#8f94a0', STEELC = '#9a4a24', STEEL2 = '#6e3318', LOADC = '#d9822b', FORCE = '#e07b1f',
    TEN = 'rgba(214,96,77,.45)', COMP = 'rgba(61,116,184,.38)', GROUND = '#c7ab82', LINK = '#a5a9b3';
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const rect = (ctx, x, y, w, h, fill, stroke, lw = 2) => { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.strokeRect(x, y, w, h); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // seeded speckle for concrete texture, cached once
  const SEED = (() => { let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; return Array.from({ length:240 }, () => [r(), r(), r()]); })();
  const speckle = (ctx, x0, y0, w, h, col, n, off = 0, R = 1.5) => { for (let i = 0; i < n; i++) { const p = SEED[(i + off) % SEED.length]; dot(ctx, x0 + p[0] * w, y0 + p[1] * h, col, R * (0.6 + p[2] * 0.8)); } };
  // a part label with a thin leader line; long labels wrap inside maxW and shrink if one word is still too wide
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 110) => { line(ctx, px, py, lx + (side === 'r' ? -4 : 4), ly - 5, '#6f748a', 1.5); dot(ctx, px, py, '#6f748a', 3);
    const s = T(key); ctx.save(); ctx.font = FONT(14); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur);
    const wide = Math.max(...rows.map(r => ctx.measureText(r).width)); ctx.restore(); const sz = wide > maxW ? Math.max(10, Math.floor(14 * maxW / wide)) : 14;
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 16, '#3f4456', sz, side === 'r' ? 'left' : 'right')); };
  // centred text that shrinks to fit a width
  const ctxt = (ctx, s, x, y, col, size, maxW) => { ctx.save(); let z = size; ctx.font = FONT(z); while (z > 10 && ctx.measureText(s).width > maxW) { z--; ctx.font = FONT(z); } ctx.restore(); txt(ctx, s, x, y, col, z, 'center'); };
  const data = (ctx, list, x = 706, y = 228, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 18));
  // a dimension line with end ticks and a label above it
  const dim = (ctx, x0, x1, y, label, col = SOFT) => { if (x1 - x0 < 2) return; line(ctx, x0, y, x1, y, col, 1.5); line(ctx, x0, y - 7, x0, y + 7, col, 1.5); line(ctx, x1, y - 7, x1, y + 7, col, 1.5);
    if (x1 - x0 > 26) { arrow(ctx, (x0 + x1) / 2, y, x0 + 1, y, col, 1.5); arrow(ctx, (x0 + x1) / 2, y, x1 - 1, y, col, 1.5); } if (label) txt(ctx, label, (x0 + x1) / 2, y - 9, INK, 16, 'center'); };
  // a ribbed bar drawn as a thick line with small ribs
  const bar = (ctx, x0, y0, x1, y1, d) => { if (x1 - x0 < 1 || d < 0.5) return; line(ctx, x0, y0, x1, y1, STEELC, d); const L = Math.hypot(x1 - x0, y1 - y0), n = Math.floor(L / 9);
    if (d >= 4) for (let k = 1; k < n; k++) { const x = x0 + (x1 - x0) * k / n, y = y0 + (y1 - y0) * k / n; line(ctx, x - 1.5, y - d / 2, x + 1.5, y + d / 2, STEEL2, 1.4); } };
  // the gentle "breathing" of the demo load: 0.8 … 1 on a 4 s loop, the same for every slider value
  const breathe = () => 0.9 - 0.1 * Math.cos(TAU * now() / 4);

  /* ---- a beam in elevation: x0…x1, top at y, depth h; sup = support positions (0…1), shape(u) = sag in units of amp px ---- */
  const beam = (ctx, o) => { const { x0, x1, y, h, sup } = o, W = x1 - x0, A = (o.amp || 8) * breathe(), d = u => A * o.shape(u), N = 60;
    const X = u => x0 + u * W, base = o.base || 470;
    // columns under the supports, ground line
    sup.forEach(u => rect(ctx, X(u) - 14, y + h, 28, base - y - h, CONC, CONC2));
    line(ctx, Math.max(20, x0 - 20), base, x1 + 20, base, '#6b5a3e', 3); for (let x = x0 - 12; x < x1 + 18; x += 24) line(ctx, x, base, x - 8, base + 8, '#8a7550', 1.5);
    // the beam body following the sag
    const edge = (off) => { const pts = []; for (let i = 0; i <= N; i++) { const u = i / N; pts.push([X(u), y + off + d(u)]); } return pts; };
    const top = edge(0), bot = edge(h); ctx.beginPath(); top.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); for (let i = N; i >= 0; i--) ctx.lineTo(bot[i][0], bot[i][1]); ctx.closePath();
    ctx.fillStyle = CONC; ctx.fill(); ctx.strokeStyle = CONC2; ctx.lineWidth = 2; ctx.stroke();
    // tension and compression zones: bands along the top or bottom over u0…u1
    const band = (u0, u1, side, col) => { const a = side === 'b' ? h * 0.55 : 0, b = side === 'b' ? h : h * 0.42; ctx.beginPath();
      for (let i = 0; i <= 24; i++) { const u = u0 + (u1 - u0) * i / 24; i ? ctx.lineTo(X(u), y + a + d(u)) : ctx.moveTo(X(u), y + a + d(u)); }
      for (let i = 24; i >= 0; i--) { const u = u0 + (u1 - u0) * i / 24; ctx.lineTo(X(u), y + b + d(u)); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
    (o.zones || []).forEach(z => { band(z[0], z[1], z[2], TEN); band(z[0], z[1], z[2] === 'b' ? 't' : 'b', COMP); });
    // stirrups (links) and the main bars
    for (let x = x0 + 12; x < x1 - 6; x += 22) { const u = (x - x0) / W; line(ctx, x, y + 5 + d(u), x, y + h - 5 + d(u), LINK, 1.5); }
    if (o.bars !== false) [h - 7, 7].forEach((off, k) => { if (k === 1 && o.top === false) return; ctx.strokeStyle = STEELC; ctx.lineWidth = k ? 3 : 4; ctx.beginPath();
      for (let i = 0; i <= N; i++) { const u = i / N; i ? ctx.lineTo(X(u) , y + off + d(u)) : ctx.moveTo(X(u) + 4, y + off + d(u)); } ctx.stroke(); });
    // the load: short arrows along the top, sliding down on a fixed loop
    const nA = Math.max(4, Math.round(W / 34)), t = now();
    for (let k = 0; k < nA; k++) { const u = (k + 0.5) / nA, x = X(u), yy = y + d(u) - 4, p = fr(t / 2 + k * 0.17);
      ctx.save(); ctx.globalAlpha = 0.35 + 0.55 * (1 - p); arrow(ctx, x, yy - 30 + p * 8, x, yy - 4 + p * 4, LOADC, 2.5); ctx.restore(); }
    line(ctx, x0, y - 36 + d(0), x1, y - 36 + d(1), 'rgba(217,130,43,.55)', 2);
    return { X, d }; };
  // sag shapes, each 0 at the supports and about 1 at its deepest
  const simple = u => Math.sin(Math.PI * u);
  const prop = s => s * (1 - 3 * s * s + 2 * s * s * s) / 0.2600;     // pinned at s = 0, held level (continuous) at s = 1
  const twoSpan = u => u < 0.5 ? prop(u * 2) : prop((1 - u) * 2);
  const fixedFixed = s => 16 * s * s * (1 - s) * (1 - s);

  /* ---- close-up of a tension lap: bar 1 from the left, bar 2 from the right, overlapping by lapPx; bar thickness dPx ---- */
  const lapScene = (ctx, lapPx, dPx) => { const t = now(), x0 = 40, x1 = 680, y0 = 250, y1 = 400, xc = 360;
    rect(ctx, x0, y0, x1 - x0, y1 - y0, CONC, CONC2); speckle(ctx, x0, y0, x1 - x0, y1 - y0, 'rgba(90,95,110,.35)', 140, 0);
    for (let x = x0 + 30; x < x1; x += 52) line(ctx, x, y0 + 10, x, y1 - 10, LINK, 2);
    ctx.setLineDash([6, 6]); line(ctx, x0, y0, x0, y1, '#fff', 2); line(ctx, x1, y0, x1, y1, '#fff', 2); ctx.setLineDash([]);
    const L = Math.max(0, lapPx), a1 = xc + L / 2, b0 = xc - L / 2, yA = 362, yB = 362 - Math.max(dPx, 2) - 2;
    // bond struts: short diagonal dashes drifting across the overlap (concrete passing the force from bar to bar)
    if (L > 8) { ctx.save(); ctx.beginPath(); ctx.rect(b0, yB - 14, L, yA - yB + 28); ctx.clip();
      const n = Math.max(2, Math.round(L / 26)); for (let k = 0; k < n + 1; k++) { const x = b0 + (k + fr(t / 2.5)) * L / n; ctx.strokeStyle = 'rgba(70,80,110,.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 8, yA + 2); ctx.lineTo(x + 8, yB - 2); ctx.stroke(); }
      ctx.restore(); }
    bar(ctx, x0 + 2, yA, a1, yA, dPx); bar(ctx, b0, yB, x1 - 2, yB, dPx);
    // the pull on each bar, outside the beam piece: tension
    arrow(ctx, x0 + 2, yA, x0 - 26, yA, FORCE, 4); arrow(ctx, x1 - 2, yB, x1 + 26, yB, FORCE, 4);
    // force dots: along bar 1 to the lap, across the concrete, then along bar 2 (a fixed demo speed)
    for (let k = 0; k < 7; k++) { const p = fr(t / 5 + k / 7), xs = x0 + 6 + p * (x1 - x0 - 12);
      let yy = yA; if (xs > b0 && xs < a1 && L > 1) yy = yA + (yB - yA) * (xs - b0) / L; else if (xs >= a1) yy = yB; dot(ctx, xs, yy, 'rgba(255,214,120,.95)', 3); }
    if (L > 2) dim(ctx, b0, a1, 222, '');
    return { b0, a1, yA, yB }; };

  /* ---- choice boxes on the right: 20 px if it fits, else 17 px, else two lines at 17 px (smaller only if still too long) ---- */
  const fit = (ctx, s, W) => { ctx.save(); ctx.font = FONT(20); const w20 = ctx.measureText(s).width; ctx.font = FONT(17); const w17 = ctx.measureText(s).width;
    if (w20 <= W) { ctx.restore(); return { sz:20, rows:[s] }; } if (w17 <= W) { ctx.restore(); return { sz:17, rows:[s] }; }
    const ws = s.split(' '); let best = null;
    for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (!best || m < best.m) best = { m, rows:[a, b] }; }
    ctx.restore(); if (!best) return { sz:Math.max(11, Math.floor(17 * W / w17)), rows:[s] };
    return { sz:best.m <= W ? 17 : Math.max(11, Math.floor(17 * W / best.m)), rows:best.rows }; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK; txt(ctx, 'ABCD'[i], 540, y + 45, col, 20); const f = fit(ctx, T(o), 345);
      if (f.rows.length === 1) txt(ctx, f.rows[0], 572, y + 44, col, f.sz); else f.rows.forEach((s, j) => txt(ctx, s, 572, y + 32 + j * (f.sz + 5), col, f.sz)); }); };
    r._fit = fit; return r; };

  /* ---- round pictures ---- */
  // R1: 16 mm bars; the overlap is drawn to the lap length set (2000 mm ↔ 560 px)
  const r1 = (ctx, v) => { const L = cl(v, 0, 2000) * 0.28, s = lapScene(ctx, L, 16 * 0.6);
    if (L > 2) ctxt(ctx, T('lap length'), (s.b0 + s.a1) / 2, 204, INK, 15, Math.max(90, L));
    tag(ctx, 'steel bar', 120, 362, 110, 450, 'r'); tag(ctx, 'concrete', 600, 280, 560, 160, 'r');
    data(ctx, ['d = 16 mm', 'lap ≈ 50 × d']); };
  // R2: the lap is fixed at 1000 mm (280 px); the bars and the section circle are drawn to the diameter set
  const r2 = (ctx, v) => { const d = cl(v, 0, 40), s = lapScene(ctx, 280, d * 0.6);
    ctxt(ctx, T('lap length') + ' = 1000 mm', (s.b0 + s.a1) / 2, 204, INK, 16, 300);
    tag(ctx, 'steel bar', 120, 362, 110, 450, 'r'); tag(ctx, 'concrete', 600, 280, 560, 160, 'r');
    data(ctx, ['lap = 50 × d']);
    if (d > 0.3) { circ(ctx, 810, 380, d * 1.5, STEELC, STEEL2, 2); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; line(ctx, 810 + Math.cos(a) * d * 1.5, 380 + Math.sin(a) * d * 1.5, 810 + Math.cos(a) * (d * 1.5 + 3), 380 + Math.sin(a) * (d * 1.5 + 3), STEEL2, 2); } }
    ctxt(ctx, T('bar section'), 810, 470, SOFT, 14, 200); };
  // R3: a 3 m beam next to a 12 m stock bar, both to scale (1 m ↔ 36 px)
  const r3 = ctx => { const S = 36, bx = 270 - 1.5 * S;
    beam(ctx, { x0:bx, x1:bx + 3 * S, y:230, h:30, sup:[0, 1], shape:simple, amp:3, base:360, zones:[[0, 1, 'b']] });
    dim(ctx, bx, bx + 3 * S, 175, '3 m');
    // stock bars lying on timber blocks on the ground
    const gx = 50, gy = 430; rect(ctx, 20, 455, 490, 50, GROUND); line(ctx, 20, 455, 510, 455, '#6b5a3e', 3);
    [gx + 40, gx + 216, gx + 392].forEach(x => rect(ctx, x - 12, 440, 24, 15, '#a77a49'));
    for (let k = 0; k < 3; k++) bar(ctx, gx, 436 - k * 7, gx + 12 * S, 436 - k * 7, 5);
    dim(ctx, gx, gx + 12 * S, 400, '12 m');
    tag(ctx, 'beam', bx + 2 * S, 245, 380, 225, 'r'); tag(ctx, 'stock bars', gx + 300, 430, 330, 505, 'r', 150); };
  // R4: a 30 m continuous beam on four columns; the bottom bar line is drawn in (laps + 1) equal pieces; a 12 m stock bar above for scale
  const SUP4 = [0, 0.3, 0.7, 1];
  const shape4 = u => u < 0.3 ? prop(u / 0.3) * 0.55 : u < 0.7 ? fixedFixed((u - 0.3) / 0.4) * 0.45 : prop((1 - u) / 0.3) * 0.55;
  const r4 = (ctx, v) => { const x0 = 40, x1 = 640, S = (x1 - x0) / 30, n = Math.round(cl(v, 0, 6));
    const b = beam(ctx, { x0, x1, y:290, h:40, sup:SUP4, shape:shape4, amp:6, base:470, bars:false });
    // bar pieces along the bottom, each overlapping the next by 0.8 m; alternate pieces sit a little higher so the laps show
    const P = n + 1, len = 30 / P;
    for (let i = 0; i < P; i++) { const a = Math.max(0, i * len - (i ? 0.4 : 0)), c = Math.min(30, (i + 1) * len + (i < P - 1 ? 0.4 : 0)), off = i % 2 ? -5 : 0;
      ctx.strokeStyle = STEELC; ctx.lineWidth = 4; ctx.beginPath(); for (let k = 0; k <= 20; k++) { const m = a + (c - a) * k / 20, u = m / 30; const X = b.X(u), Y = 290 + 33 + off + b.d(u); k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); }
    dim(ctx, x0, x1, 500, '30 m');
    bar(ctx, x0, 190, x0 + 12 * S, 190, 5); dim(ctx, x0, x0 + 12 * S, 168, '12 m'); tag(ctx, 'stock bar', x0 + 12 * S - 4, 190, x0 + 12 * S + 30, 196, 'r', 150); };
  // R5: a simply supported beam: bottom in tension, top in compression, all along the span
  const r5 = ctx => { beam(ctx, { x0:50, x1:490, y:240, h:70, sup:[0.02, 0.98], shape:simple, amp:10, base:470, zones:[[0, 1, 'b']] });
    tag(ctx, 'tension', 150, 296, 110, 380, 'r'); tag(ctx, 'compression', 330, 252, 300, 175, 'r', 130);
    tag(ctx, 'support', 59, 420, 90, 440, 'r'); tag(ctx, 'mid-span', 270, 302, 250, 395, 'r', 120); };
  // R6: a two-span continuous beam: sagging (bottom tension) for 0…0.75 of each span, hogging (top tension) over the middle column
  const r6 = ctx => { beam(ctx, { x0:30, x1:500, y:240, h:66, sup:[0.015, 0.5, 0.985], shape:twoSpan, amp:7, base:470,
      zones:[[0, 0.375, 'b'], [0.375, 0.625, 't'], [0.625, 1, 'b']] });
    tag(ctx, 'tension', 265, 250, 300, 175, 'r'); tag(ctx, 'tension', 120, 296, 80, 385, 'r'); tag(ctx, 'compression', 140, 252, 70, 175, 'r', 130);
    tag(ctx, 'middle column', 265, 400, 300, 430, 'r', 150); };
  // R7: plan of the bottom layer of 8 bars; the first n bars are lapped at the marked section, the others run through it
  const r7 = (ctx, v) => { const n = Math.round(cl(v, 0, 8)), t = now(), x0 = 40, x1 = 650, y0 = 190, sx = 340, hl = 60;
    rect(ctx, x0, y0, x1 - x0, 270, CONC, CONC2); speckle(ctx, x0, y0, x1 - x0, 270, 'rgba(90,95,110,.3)', 90, 40);
    for (let x = x0 + 20; x < x1; x += 46) line(ctx, x, y0 + 8, x, y0 + 262, LINK, 1.5);
    for (let i = 0; i < 8; i++) { const y = y0 + 26 + i * 31;
      if (i < n) { bar(ctx, x0 + 2, y + 3, sx + hl, y + 3, 6); bar(ctx, sx - hl, y - 4, x1 - 2, y - 4, 6);
        // bond struts in each lap, drifting on a fixed loop
        for (let k = 0; k < 4; k++) { const x = sx - hl + fr(t / 2.5 + k / 4) * 2 * hl; line(ctx, x - 4, y + 5, x + 4, y - 6, 'rgba(70,80,110,.5)', 1.5); } }
      else bar(ctx, x0 + 2, y, x1 - 2, y, 6);
      const pull = 18 + 4 * Math.sin(TAU * t / 3); arrow(ctx, x0 + 2, y, x0 + 2 - pull, y, 'rgba(224,123,31,.8)', 2.5); arrow(ctx, x1 - 2, y, x1 - 2 + pull, y, 'rgba(224,123,31,.8)', 2.5); }
    ctx.setLineDash([8, 6]); line(ctx, sx, y0 - 22, sx, y0 + 292, '#3f4456', 2); ctx.setLineDash([]);
    ctxt(ctx, T('section'), sx, y0 - 30, INK, 15, 180);
    // the beam cut at that section: two bars side by side wherever there is a lap
    const cx = 810, cy = 410; rect(ctx, cx - 92, cy - 70, 184, 110, CONC, CONC2); for (let i = 0; i < 8; i++) { const x = cx - 77 + i * 22; circ(ctx, x, cy + 22, 6, STEELC, STEEL2, 1.5); if (i < n) circ(ctx, x, cy + 8, 6, STEELC, STEEL2, 1.5); }
    ctxt(ctx, T('section'), cx, cy + 66, SOFT, 14, 190);
    data(ctx, [T('bars') + ' = 8', 'max 50 %']); };
  // R8: four 800 mm pieces of 16 mm bar hanging from a spring scale; the needle shows the mass set (0…10 kg over 270°); the bundle sways
  const r8 = (ctx, v) => { const t = now(), cx = 330, sw = 0.05 * Math.sin(TAU * t / 3.2);
    line(ctx, 150, 128, 510, 128, '#5d6475', 6); line(ctx, cx, 128, cx, 150, '#3f4456', 3);
    U.rr(ctx, cx - 56, 150, 112, 140, 16); ctx.fillStyle = '#e9ebf2'; ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 3; ctx.stroke();
    circ(ctx, cx, 215, 44, '#fff', '#5d6475', 3);
    for (let k = 0; k <= 10; k++) { const a = -Math.PI * 1.25 + k / 10 * Math.PI * 1.5; line(ctx, cx + Math.cos(a) * 34, 215 + Math.sin(a) * 34, cx + Math.cos(a) * 42, 215 + Math.sin(a) * 42, '#3f4456', k % 5 ? 1.5 : 3); }
    const a = -Math.PI * 1.25 + cl(v, 0, 10) / 10 * Math.PI * 1.5; line(ctx, cx, 215, cx + Math.cos(a) * 36, 215 + Math.sin(a) * 36, RED, 3); circ(ctx, cx, 215, 5, '#3f4456');
    txt(ctx, 'kg', cx, 278, SOFT, 14, 'center');
    ctx.save(); ctx.translate(cx, 290); ctx.rotate(sw);
    line(ctx, 0, 0, 0, 30, '#3f4456', 3); ctx.strokeStyle = '#3f4456'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 38, 8, -Math.PI / 2, Math.PI); ctx.stroke();
    line(ctx, 0, 44, -110, 120, '#6f748a', 2.5); line(ctx, 0, 44, 110, 120, '#6f748a', 2.5);
    for (let k = 0; k < 4; k++) bar(ctx, -120, 124 + k * 9, 120, 124 + k * 9, 7);
    ctx.restore();
    tag(ctx, 'lap pieces', 450, 430, 470, 470, 'r', 160);
    data(ctx, ['4 × 800 mm', 'd = 16 mm', '1.58 kg/m']); };

  /* ================= H125 · Rebar lap splices ================= */
  G('w-civil')('H125', 'hslap', '🏗️', 'Rebar Lap Splices', 'Lapping Bars: lap ≈ 50 × d, laps away from the highest tension',
    'Steel bars for concrete come in lengths of about <b>12 m</b>, so a longer beam needs <b>laps</b>: two bars overlap and the concrete around them passes the force from one bar to the other (the <b>bond</b>). The overlap must be long enough: a common classroom rule of thumb for a bar in tension is <b>lap ≈ 50 × bar diameter</b>, but the real lap length always comes from the <b>structural drawing and the local code</b> (for example <b>IS 456</b> in India), which depend on the concrete and steel grades. A lap is a weak point, so it goes where the bar is least stressed. In a <b>simply supported beam</b> under load the <b>bottom is in tension</b>, most of all at <b>mid-span</b>, so bottom bars are lapped near the supports. In a <b>continuous beam</b> the <b>top is in tension over the supports</b>, so top bars are lapped in the middle part of the span. Laps are <b>staggered</b>: at most about half of the bars are lapped at one section. Each lap adds steel: a bar of diameter d mm weighs about <b>d² ÷ 162 kg per metre</b>.',
    'lap ≈ 50 × d      d = lap ÷ 50      pieces = L ÷ 12 m (round up)      laps = pieces − 1      lapped at one section ≤ 50 % of the bars      mass ≈ d² ÷ 162 kg/m      extra steel = laps × lap length × kg/m',
    'Keep units straight: d in mm gives the lap in mm, and 1000 mm = 1 m. The number of laps is one less than the number of bar pieces; round the pieces up. The real lap length comes from the drawing and the code, not from the rule of thumb.',
    'Overlap two strips of masking tape by 1 cm and pull them apart, then try a 5 cm overlap: the longer overlap holds far more, just like a longer lap. Then bend a thick foam strip over two books and watch one face stretch (tension) while the other squeezes (compression).',
    [ pic('Lap length', 'For a bar in tension, a common rule of thumb is a lap of <b>50 × the bar diameter</b>. A beam uses <b>16 mm</b> bars. Set the lap length, in mm.', 800, [0, 2000, 50, 'lap length (mm)'],
        'Lap = 50 × d = 50 × 16 = 800 mm (0.8 m). On a real job the lap length is taken from the structural drawing and the local code (for example IS 456), which depend on the grades of concrete and steel.', r1),
      pic('Bar size from the lap', 'A drawing shows a tension lap of <b>1000 mm</b>, using the same rule: lap = <b>50 × d</b>. Set the bar diameter, in mm.', 20, [0, 40, 2, 'bar diameter (mm)'],
        'd = lap ÷ 50 = 1000 ÷ 50 = 20 mm. A 20 mm bar is a standard size; with 16 mm bars the same rule would give only 800 mm.', r2),
      chp('A short beam', 'Steel bars are delivered in lengths of about <b>12 m</b>. A small beam spans <b>3 m</b> between two columns. Does its bottom bar need a lap?', ['No: one stock bar covers the span', 'Yes: every beam needs at least one lap', 'Yes: a lap makes any beam stronger', 'No: a short beam needs no steel at all'], 1,
        'A 12 m bar is far longer than the 3 m span (plus the length anchored into the columns), so one piece runs right through with no lap. A lap is a joint, not extra strength, and every concrete beam still needs steel to carry its tension.', r3),
      pic('Laps along a long beam', 'A continuous beam is <b>30 m</b> long, and its bottom bars come in <b>12 m</b> lengths. At least how many laps does one line of bottom bar need? (Ignore the length used up by the overlaps.)', 2, [0, 6, 1, 'laps'],
        '30 ÷ 12 = 2.5, so at least 3 bar pieces are needed (round up). 3 pieces are joined by 3 − 1 = 2 laps. Here 3 × 12 = 36 m leaves 6 m spare for the 2 overlaps, so 2 laps are enough.', r4),
      chp('Laps in a simple beam', 'A beam rests on <b>two supports</b> and carries a load along its length, so its bottom bars are in tension. Where should the bottom bars be lapped?', ['Near the supports, where bending is low', 'At mid-span, where the beam sags most', 'Anywhere: the concrete takes the tension', 'All the bars lapped together at one point'], 1,
        'In a simply supported beam the bending, and so the tension in the bottom bars, is largest at mid-span and falls to almost nothing at the supports. A lap is the weak link, so it goes where the bar is least stressed: near the supports, never at mid-span. Concrete cracks in tension, so it cannot take over.', r5),
      chp('Laps for top bars', 'A beam runs <b>continuously</b> over three columns. Over the middle column it bends the other way, so its top bars are in tension there. Where should the top bars be lapped?', ['In the middle part of each span', 'Right over the middle column', 'At the face of each column', 'Anywhere: top bars carry no force'], 1,
        'Over a support of a continuous beam the top is in tension (hogging), so the top bars work hardest there and at the column faces. In the middle part of each span the top is in compression, so the top bars are lapped there, where their stress is low.', r6),
      pic('Stagger the laps', 'A beam has <b>8</b> bottom bars. Good practice, and most codes, allow at most about <b>50 %</b> of the bars to be lapped at the same section; the others are lapped further along. How many bars at most may be lapped at one section?', 4, [0, 8, 1, 'bars lapped at one section'],
        '50 % of 8 = 0.5 × 8 = 4 bars. Staggering the laps means a crack at one section never meets all the joints at once, and the concrete is not crowded with doubled bars in one place.', r7),
      pic('Steel in the laps', 'A beam has <b>4</b> laps, each <b>800 mm</b> long, in <b>16 mm</b> bar that weighs <b>1.58 kg/m</b>. How much extra steel do the laps add, in kg (to the nearest 0.1 kg)?', 5.1, [0, 10, 0.1, 'extra steel (kg)'],
        'Total overlap = 4 × 0.8 = 3.2 m. Mass = 3.2 × 1.58 = 5.056 ≈ 5.1 kg. (1.58 kg/m comes from d² ÷ 162 = 256 ÷ 162 for a 16 mm bar.)', r8) ]);
})();
