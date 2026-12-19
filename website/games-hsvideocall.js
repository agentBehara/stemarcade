/* ================= HIGH SCHOOL · Real world · The video call journey (syllabus topic H138) =================
   Original, unbranded drawings of how a video call travels: a phone camera turning a picture into pixels and bits,
   a video encoder squeezing the stream, the stream cut into packets, the packets crossing an ocean as light in an
   undersea fibre cable, and the gaps, delays and data that a live call has to live with. The people are simple
   abstract figures (a round head and shoulders), never real people, and no app names or logos appear.
   Eight rounds: raw bit rate, compression ratio, packets per second, fibre delay, why light is slower in glass
   (choice), a lost audio packet (choice), why a long delay feels awkward (choice) and the data used in an hour.
   The packet pictures before round 6 never lose a packet, and no picture shows two people talking at once.
   Placed in Real World → Technology. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Technology · Video Call Journey';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const DARK = '#3f4456', LAB = '#4a4f63', SCR = '#2b3550', SKIN = '#f0c9a0', SEA = '#cfe3f3', LAND = '#e8e0cc', LIGHT = '#ffd24d', HEAD = '#e98a3c', LOAD = '#5b8fd6';
  const wid = (ctx, s, size) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const fitSize = (ctx, s, maxW, hi, lo) => { let size = hi; while (size > lo && wid(ctx, s, size) > maxW) size--; return size; };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), h = 11;
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // a translated label that shrinks to fit maxW, then wraps onto two lines (the second line sits at y)
  const lab = (ctx, key, x, y, align = 'center', maxW = 120, col = LAB) => { const s = T(key), size = fitSize(ctx, s, maxW, 15, 12);
    if (wid(ctx, s, size) <= maxW || !s.includes(' ')) { txt(ctx, s, x, y, col, wid(ctx, s, size) <= maxW ? size : fitSize(ctx, s, maxW, 12, 8), align); return; }
    const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m = Math.max(wid(ctx, w.slice(0, j).join(' '), 13), wid(ctx, w.slice(j).join(' '), 13)); if (m < bw) { bw = m; best = j; } }
    const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, maxW, 14, 9), fitSize(ctx, b, maxW, 14, 9));
    txt(ctx, a, x, y - sz - 2, col, sz, align); txt(ctx, b, x, y, col, sz, align); };
  // the slider picture lives in the panel x 700…930, y 205…495
  const panel = ctx => { ctx.fillStyle = '#f7f8fc'; U.rr(ctx, 700, 205, 230, 290, 14); ctx.fill(); ctx.strokeStyle = '#d6d9e4'; ctx.lineWidth = 2; ctx.stroke(); };
  // a vertical scale column in the panel, filled to v on 0…max, with ticks
  const column = (ctx, v, max, ticks, unit, col = 'rgba(91,143,214,.75)') => { panel(ctx); const x = 790, y0 = 455, Hh = 220, W = 54, f = cl(v, 0, max) / max, t = now();
    ctx.fillStyle = '#fff'; ctx.fillRect(x, y0 - Hh, W, Hh); ctx.fillStyle = col; ctx.fillRect(x, y0 - Hh * f, W, Hh * f);
    // bits drifting up inside the filled part (calm, fixed speed)
    if (Hh * f > 14) for (let k = 0; k < 8; k++) { const p = fr(k / 8 + t * 0.18), yy = y0 - 6 - p * (Hh * f - 12); dot(ctx, x + 10 + (k * 17) % (W - 20), yy, 'rgba(255,255,255,.85)', 2.4); }
    ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.strokeRect(x, y0 - Hh, W, Hh);
    ticks.forEach(k => { const yy = y0 - Hh * k / max; line(ctx, x - 9, yy, x, yy, DARK, 2); txt(ctx, String(k), x - 13, yy + 5, SOFT, 13, 'right'); });
    txt(ctx, unit, x + W / 2, y0 + 26, SOFT, 15, 'center'); };
  const SEED = Array.from({ length:60 }, (_, k) => [fr(k * 0.7548777 + 0.11), fr(k * 0.5698403 + 0.37), fr(k * 0.618034 + 0.2)]);

  /* ---- shared pieces: an abstract figure, a phone, a packet ---- */
  // a simple abstract person: round head and rounded shoulders, no face
  const figure = (ctx, x, y, s, col = '#7f8fc9', head = SKIN) => { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, 20 * s, 15 * s, 0, Math.PI, TAU); ctx.fill(); circ(ctx, x, y - 26 * s, 11 * s, head); };
  const phone = (ctx, cx, cy, w, h, col = '#7f8fc9', ps = 1) => { ctx.fillStyle = DARK; U.rr(ctx, cx - w / 2, cy - h / 2, w, h, 14); ctx.fill();
    ctx.fillStyle = SCR; U.rr(ctx, cx - w / 2 + 6, cy - h / 2 + 18, w - 12, h - 34, 6); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.rect(cx - w / 2 + 6, cy - h / 2 + 18, w - 12, h - 34); ctx.clip(); figure(ctx, cx, cy + h / 2 - 16, ps * w / 80, col); ctx.restore();
    circ(ctx, cx, cy - h / 2 + 9, 3.2, '#9aa3bd'); };
  // a packet: a small orange header and a blue payload
  const packet = (ctx, x, y, w = 30, h = 16, a = 1) => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = LOAD; U.rr(ctx, x - w / 2, y - h / 2, w, h, 4); ctx.fill();
    ctx.fillStyle = HEAD; U.rr(ctx, x - w / 2, y - h / 2, w * 0.28, h, 4); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; U.rr(ctx, x - w / 2, y - h / 2, w, h, 4); ctx.stroke(); ctx.restore(); };
  // a gear for the encoder
  const gear = (ctx, x, y, r, a, col) => { ctx.fillStyle = col; ctx.beginPath(); for (let k = 0; k < 20; k++) { const ang = a + k * TAU / 20, rr = k % 2 ? r : r + 5; ctx.lineTo(x + rr * Math.cos(ang), y + rr * Math.sin(ang)); } ctx.closePath(); ctx.fill(); circ(ctx, x, y, r * 0.35, '#eef1f6'); };

  /* ---- R1: the camera picture → frames → a grid of pixels → 24 bits per pixel; the panel column shows the bit rate ---- */
  const PIX = Array.from({ length:40 }, (_, k) => { const c = k % 8, r = Math.floor(k / 8), d = Math.hypot(c - 3.5, (r - 1.6) * 1.2);
    return d < 1.3 ? '#f0c9a0' : r >= 3 && Math.abs(c - 3.5) < 3 ? '#7f8fc9' : ['#dfe7f4', '#d3def0', '#e7edf7'][(c + 2 * r) % 3]; });
  const r1 = (ctx, v) => { const t = now();
    phone(ctx, 90, 330, 110, 200);
    // frames leaving the phone along a film strip, 30 of them each second (drawn slowed down to be followed)
    ctx.fillStyle = '#e3e6ee'; ctx.fillRect(160, 160, 520, 78); for (let x = 166; x < 676; x += 16) { ctx.fillStyle = '#fff'; ctx.fillRect(x, 164, 8, 6); ctx.fillRect(x, 228, 8, 6); }
    ctx.save(); ctx.beginPath(); ctx.rect(160, 160, 520, 78); ctx.clip();
    for (let k = 0; k < 6; k++) { const x = 160 + fr(k / 6 + t * 0.06) * 600 - 80; ctx.fillStyle = SCR; ctx.fillRect(x, 174, 76, 50); ctx.save(); ctx.beginPath(); ctx.rect(x, 174, 76, 50); ctx.clip();
      figure(ctx, x + 38 + 4 * Math.sin(k * 1.7 + t * 0.6), 224, 0.85); ctx.restore(); }
    ctx.restore(); arrow(ctx, 150, 250, 172, 236, DARK, 2.5);
    txt(ctx, '30 / s', 676, 258, VIO, 18, 'right');
    // one frame as a grid of pixels
    const gx = 200, gy = 300, S = 26; PIX.forEach((c, k) => { ctx.fillStyle = c; ctx.fillRect(gx + (k % 8) * S, gy + Math.floor(k / 8) * S, S - 2, S - 2); });
    txt(ctx, '1280 × 720', gx + 4 * S, gy - 12, VIO, 18, 'center'); lab(ctx, 'pixels', gx + 4 * S, gy + 5 * S + 20, 'center', 150);
    // one pixel blown up into 8 + 8 + 8 bits; the bits change slowly (once every 0.8 s)
    const pk = 11, px = gx + (pk % 8) * S + S / 2, py = gy + Math.floor(pk / 8) * S + S / 2; ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.strokeRect(px - S / 2, py - S / 2, S - 2, S - 2);
    line(ctx, px + S / 2, py - S / 2, 450, 300, '#8a8fa8', 1.5); line(ctx, px + S / 2, py + S / 2 - 2, 450, 404, '#8a8fa8', 1.5);
    ctx.fillStyle = '#fff'; U.rr(ctx, 450, 300, 230, 104, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    const step = Math.floor(t / 0.8), cols = ['#e06666', '#5fb36f', '#5b8fd6'];
    for (let r = 0; r < 3; r++) { txt(ctx, 'RGB'[r], 466, 326 + r * 30, cols[r], 16, 'center');
      for (let b = 0; b < 8; b++) { const on = fr(Math.sin((r * 8 + b) * 12.9898 + (step % 7) * 4.1) * 43758.5) > 0.5; ctx.fillStyle = on ? cols[r] : '#eef1f6'; ctx.fillRect(482 + b * 23, 312 + r * 30, 19, 20); } }
    txt(ctx, '8 + 8 + 8 = 24', 565, 430, VIO, 18, 'center');
    column(ctx, v, 1000, [0, 250, 500, 750, 1000], 'Mb/s'); };

  /* ---- R2: a thick raw stream into the video encoder, a thin stream out; below, two frames: only the moving part changes ---- */
  const r2 = (ctx, v) => { const t = now();
    // raw stream: a wide band full of bits
    ctx.fillStyle = 'rgba(91,143,214,.22)'; ctx.fillRect(20, 190, 220, 120); ctx.strokeStyle = '#5b8fd6'; ctx.lineWidth = 2; ctx.strokeRect(20, 190, 220, 120);
    for (let k = 0; k < 48; k++) { const s = SEED[k], x = 24 + fr(s[0] + t * 0.12) * 212, y = 198 + s[1] * 104; dot(ctx, x, y, '#5b8fd6', 2.4); }
    txt(ctx, '≈ 664 Mb/s', 130, 178, VIO, 18, 'center');
    // the encoder box with two gears
    ctx.fillStyle = '#e6e9f0'; U.rr(ctx, 240, 170, 170, 160, 14); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    gear(ctx, 300, 250, 26, t * 0.7, '#8d97b3'); gear(ctx, 352, 230, 18, -t * 0.7 * 26 / 18 + 0.15, '#a7b0c8');
    lab(ctx, 'video encoder', 325, 352, 'center', 170);
    // compressed stream: a thin pipe with a few bits
    ctx.fillStyle = 'rgba(91,143,214,.22)'; ctx.fillRect(410, 245, 270, 10); ctx.strokeStyle = '#5b8fd6'; ctx.lineWidth = 1.5; ctx.strokeRect(410, 245, 270, 10);
    for (let k = 0; k < 3; k++) dot(ctx, 414 + fr(k / 3 + t * 0.12) * 262, 250, '#5b8fd6', 2.4);
    txt(ctx, '2 Mb/s', 545, 232, VIO, 18, 'center');
    // two frames in a row: the background repeats, only the moving figure needs new bits
    const fx = [60, 330]; fx.forEach((x, i) => { ctx.fillStyle = '#dfe7f4'; ctx.fillRect(x, 390, 200, 110); ctx.fillStyle = '#c9d6ea'; ctx.fillRect(x + 12, 402, 50, 36); ctx.fillRect(x + 140, 404, 44, 30);
      ctx.save(); ctx.beginPath(); ctx.rect(x, 390, 200, 110); ctx.clip(); figure(ctx, x + 100 + (i ? 14 : 0) + 4 * Math.sin(t * 0.8), 500, 1.6); ctx.restore();
      ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(x, 390, 200, 110); });
    ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = ORG; ctx.lineWidth = 2.5; ctx.strokeRect(330 + 60, 412, 108, 86); ctx.restore();
    arrow(ctx, 268, 445, 322, 445, DARK, 2.5);
    column(ctx, v, 600, [0, 200, 400, 600], ': 1', 'rgba(233,138,60,.7)'); };

  /* ---- R3: the stream is cut into packets; one packet enlarged (header + 1200 bytes); the panel shows packets in 1 s ---- */
  const r3 = (ctx, v) => { const t = now();
    // continuous stream in
    ctx.fillStyle = LOAD; ctx.fillRect(20, 232, 190, 16); ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.strokeRect(20, 232, 190, 16);
    for (let k = 0; k < 10; k++) dot(ctx, 24 + fr(k / 10 + t * 0.2) * 182, 240, 'rgba(255,255,255,.85)', 2);
    txt(ctx, '2 Mb/s', 115, 218, VIO, 18, 'center');
    // the cutter: a blade sliding up and down
    ctx.fillStyle = '#e6e9f0'; U.rr(ctx, 210, 196, 56, 88, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    const by = 222 + 18 * (0.5 - 0.5 * Math.cos(t * 2.4)); ctx.fillStyle = '#8d97b3'; ctx.beginPath(); ctx.moveTo(232, by - 26); ctx.lineTo(246, by - 26); ctx.lineTo(246, by + 6); ctx.lineTo(232, by + 14); ctx.closePath(); ctx.fill();
    // packets moving right, evenly spaced, none lost
    line(ctx, 266, 240, 680, 240, '#c7ccd9', 2);
    for (let k = 0; k < 7; k++) { const x = 280 + fr(k / 7 + t * 0.1) * 400; packet(ctx, x, 240, 40, 20, x > 660 ? (680 - x) / 20 : 1); }
    // one packet enlarged
    line(ctx, 420, 254, 300, 360, '#8a8fa8', 1.5); line(ctx, 460, 254, 660, 360, '#8a8fa8', 1.5);
    ctx.fillStyle = LOAD; U.rr(ctx, 300, 360, 360, 70, 10); ctx.fill(); ctx.fillStyle = HEAD; U.rr(ctx, 300, 360, 80, 70, 10); ctx.fill(); ctx.fillRect(360, 360, 20, 70);
    ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; U.rr(ctx, 300, 360, 360, 70, 10); ctx.stroke();
    lab(ctx, 'header', 340, 452, 'center', 110); txt(ctx, '1200 B', 520, 404, '#fff', 22, 'center');
    for (let k = 0; k < 12; k++) dot(ctx, 396 + (k % 6) * 44 + 8 * Math.sin(t * 0.9 + k), 374 + Math.floor(k / 6) * 44, 'rgba(255,255,255,.7)', 2.2);
    // panel: packets in one second, as cells of 25 per row (20 rows = 500)
    panel(ctx); const n = cl(Math.round(v), 0, 500), C = 25, S = 6.4, g = 1.9, X0 = 712, Y0 = 452;
    for (let k = 0; k < 500; k++) { const c = k % C, r = Math.floor(k / C); ctx.fillStyle = k < n ? LOAD : '#e9ecf3'; ctx.fillRect(X0 + c * (S + g), Y0 - (r + 1) * (S + g), S, S); }
    line(ctx, X0, Y0 + 8, X0 + C * (S + g) - g, Y0 + 8, DARK, 2); txt(ctx, '1 s', 815, Y0 + 32, SOFT, 15, 'center'); };

  /* ---- R4: two coasts, an undersea fibre cable, light pulses crossing at a fixed speed; the panel is a delay meter ---- */
  const CAB = [[150, 300], [250, 470], [460, 480], [560, 310]];
  const bz = p => { const u = 1 - p, [a, b, c, d] = CAB; return [u * u * u * a[0] + 3 * u * u * p * b[0] + 3 * u * p * p * c[0] + p * p * p * d[0], u * u * u * a[1] + 3 * u * u * p * b[1] + 3 * u * p * p * c[1] + p * p * p * d[1]]; };
  const meter = (ctx, v, max, ticks, cx = 815, cy = 380, R = 92) => { panel(ctx); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    ticks.forEach(k => { const a = Math.PI + Math.PI * k / max; line(ctx, cx + (R - 12) * Math.cos(a), cy + (R - 12) * Math.sin(a), cx + R * Math.cos(a), cy + R * Math.sin(a), DARK, 2);
      txt(ctx, String(k), cx + (R + 16) * Math.cos(a), cy + (R + 16) * Math.sin(a) + 5, SOFT, 13, 'center'); });
    const a = Math.PI + Math.PI * cl(v, 0, max) / max; line(ctx, cx, cy, cx + (R - 18) * Math.cos(a), cy + (R - 18) * Math.sin(a), ORG, 4); circ(ctx, cx, cy, 7, DARK);
    txt(ctx, 'ms', cx, cy + 36, SOFT, 16, 'center'); };
  const coast = (ctx, x0, x1, left) => { ctx.fillStyle = LAND; ctx.beginPath(); ctx.moveTo(left ? x0 : x1, 130); for (let y = 130; y <= 505; y += 15) ctx.lineTo((left ? x1 : x0) + (left ? 1 : -1) * 12 * Math.sin(y * 0.05), y); ctx.lineTo(left ? x0 : x1, 505); ctx.closePath(); ctx.fill(); };
  const r4 = (ctx, v) => { const t = now();
    ctx.fillStyle = SEA; ctx.fillRect(20, 130, 670, 375);
    for (let k = 0; k < 3; k++) { ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = 190; x <= 520; x += 6) { const y = 160 + k * 18 + 3 * Math.sin(x * 0.05 + t * 0.9 + k); x === 190 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
    coast(ctx, 20, 150, true); coast(ctx, 560, 690, false);
    ctx.strokeStyle = '#2f3a55'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(...CAB[0]); ctx.bezierCurveTo(...CAB[1], ...CAB[2], ...CAB[3]); ctx.stroke();
    for (let k = 0; k < 6; k++) { const [x, y] = bz(fr(k / 6 + t * 0.12)); circ(ctx, x, y, 6, 'rgba(255,210,77,.35)'); circ(ctx, x, y, 3.2, LIGHT); }
    phone(ctx, 85, 250, 70, 124, '#7f8fc9'); phone(ctx, 625, 250, 70, 124, '#5fa37a');
    line(ctx, 120, 280, 150, 300, '#2f3a55', 4); line(ctx, 590, 280, 560, 310, '#2f3a55', 4);
    lab(ctx, 'undersea fibre cable', 355, 300, 'center', 300); txt(ctx, '13 000 km', 355, 338, VIO, 20, 'center'); txt(ctx, '2 × 10⁸ m/s', 355, 488, VIO, 17, 'center');
    meter(ctx, v, 200, [0, 50, 100, 150, 200]); };

  /* ---- four-way choice with the picture on the left; long options shrink to 17 px, then wrap onto two lines ---- */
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

  /* ---- R5: a cut-away fibre (jacket, cladding, glass core) and its cross-section; a pulse in the core and one in a vacuum ---- */
  const r5 = ctx => { const t = now();
    // cross-section
    circ(ctx, 90, 200, 52, '#5a6278'); circ(ctx, 90, 200, 38, '#cfe0ef'); circ(ctx, 90, 200, 13, '#fff6d6', '#c9a640', 1.5);
    // cut-away cable along the bottom
    ctx.fillStyle = '#5a6278'; U.rr(ctx, 20, 360, 480, 90, 16); ctx.fill(); ctx.fillStyle = '#cfe0ef'; ctx.fillRect(60, 376, 440, 58); ctx.fillStyle = '#fff6d6'; ctx.fillRect(90, 398, 410, 14);
    ctx.strokeStyle = '#c9a640'; ctx.lineWidth = 1.5; ctx.strokeRect(90, 398, 410, 14);
    // light: the vacuum pulse takes 2 s for the run, the glass pulse 3 s (speeds in the ratio 3 : 2, as the mission states)
    const L = 380, xg = 104 + fr(t / 3) * L, xv = 104 + fr(t / 2) * L;
    ctx.save(); ctx.setLineDash([6, 6]); line(ctx, 90, 320, 500, 320, '#b8bfd0', 2); ctx.restore();
    [[xv, 320], [xg, 405]].forEach(([x, y]) => { for (let j = 4; j >= 0; j--) circ(ctx, x - j * 7, y, 5 - j * 0.7, 'rgba(255,200,40,' + (0.95 - j * 0.18).toFixed(2) + ')'); });
    lab(ctx, 'light in a vacuum', 90, 304, 'left', 230);
    // part labels with leader lines
    const tagl = (key, px, py, lx, ly) => { line(ctx, px, py, lx - 4, ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3); lab(ctx, key, lx, ly, 'left', 200); };
    tagl('glass core', 96, 196, 190, 160); tagl('cladding', 118, 214, 190, 214); tagl('protective jacket', 132, 236, 190, 266);
    txt(ctx, '3 × 10⁸ m/s', 500, 300, VIO, 16, 'right'); txt(ctx, '2 × 10⁸ m/s', 500, 480, VIO, 16, 'right'); };

  /* ---- R6: packets from sender to receiver; one in every six fades out mid-way; the received sound has a gap marked "?" ---- */
  const r6 = ctx => { const t = now();
    phone(ctx, 60, 230, 70, 124, '#7f8fc9'); phone(ctx, 450, 230, 70, 124, '#5fa37a');
    line(ctx, 100, 230, 410, 230, '#c7ccd9', 2);
    // a stormy patch in the middle of the route
    ctx.fillStyle = 'rgba(160,170,195,.35)'; ctx.beginPath(); for (let k = 0; k < 14; k++) { const a = k * TAU / 14, r = (k % 2 ? 36 : 44) + 2 * Math.sin(t * 0.8 + k); ctx.lineTo(255 + r * Math.cos(a), 230 + 0.6 * r * Math.sin(a)); } ctx.closePath(); ctx.fill();
    lab(ctx, 'packet lost', 255, 182, 'center', 150);
    // the 6-packet cycle: packet number 3 (of each 6) fades out inside the patch; the others go through
    for (let k = 0; k < 6; k++) { const p = fr(k / 6 + t * 0.1), x = 110 + p * 290, lost = k === 3;
      const a = lost ? (x < 240 ? 1 : x < 272 ? (272 - x) / 32 : 0) : 1; if (a > 0) packet(ctx, x, 230, 30, 16, a); }
    // the sound as it reaches the receiver: a waveform strip with one gap
    ctx.fillStyle = '#fff'; U.rr(ctx, 40, 340, 450, 120, 12); ctx.fill(); ctx.strokeStyle = '#d6d9e4'; ctx.lineWidth = 2; ctx.stroke();
    const seg = 450 / 9, gap = 5; ctx.strokeStyle = '#5b8fd6'; ctx.lineWidth = 2.5;
    for (let s = 0; s < 9; s++) { if (s === gap) continue; const x0 = 40 + s * seg; ctx.beginPath();
      for (let x = x0 + 3; x <= x0 + seg - 3; x += 2) { const y = 400 + 30 * Math.sin(x * 0.11) * Math.sin(x * 0.019 + 0.5) * Math.sin(Math.PI * (x - x0) / seg + 0.2); x === x0 + 3 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
    ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = ORG; ctx.lineWidth = 2; ctx.strokeRect(40 + gap * seg + 3, 352, seg - 6, 96); ctx.restore();
    txt(ctx, '?', 40 + gap * seg + seg / 2, 414, ORG, 32, 'center');
    // a cursor sweeping the strip: the sound being played, at a steady pace
    const cx = 44 + fr(t / 6) * 442; line(ctx, cx, 348, cx, 452, 'rgba(63,68,86,.5)', 2);
    txt(ctx, '20 ms', 40 + 1.5 * seg, 482, VIO, 16, 'center'); line(ctx, 40 + seg + 4, 466, 40 + 2 * seg - 4, 466, VIO, 2); };

  /* ---- R7: two callers far apart; a burst of sound crawls along the link one way then back; a meter fixed at 300 ms ---- */
  const r7 = ctx => { const t = now();
    phone(ctx, 70, 300, 90, 160, '#7f8fc9'); phone(ctx, 440, 300, 90, 160, '#5fa37a');
    line(ctx, 118, 300, 392, 300, '#2f3a55', 5);
    // sound: arcs that travel left → right in the first half of a 6 s loop and right → left in the second half
    const ph = fr(t / 6), dir = ph < 0.5 ? 1 : -1, p = ph < 0.5 ? ph * 2 : (ph - 0.5) * 2, x = dir > 0 ? 125 + p * 260 : 385 - p * 260;
    for (let j = 0; j < 3; j++) { ctx.strokeStyle = 'rgba(91,143,214,' + (0.9 - j * 0.25).toFixed(2) + ')'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x - dir * j * 10, 300, 10 + j * 6, dir > 0 ? -0.8 : Math.PI - 0.8, dir > 0 ? 0.8 : Math.PI + 0.8); ctx.stroke(); }
    // the delay meter for one way, fixed at the mission's 300 ms
    const cx = 255, cy = 230, R = 62; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    [0, 100, 200, 300, 400].forEach(k => { const a = Math.PI + Math.PI * k / 400; line(ctx, cx + (R - 9) * Math.cos(a), cy + (R - 9) * Math.sin(a), cx + R * Math.cos(a), cy + R * Math.sin(a), DARK, 2);
      txt(ctx, String(k), cx + (R + 14) * Math.cos(a), cy + (R + 14) * Math.sin(a) + 4, SOFT, 12, 'center'); });
    const a = Math.PI + Math.PI * 300 / 400; line(ctx, cx, cy, cx + (R - 14) * Math.cos(a), cy + (R - 14) * Math.sin(a), ORG, 4); circ(ctx, cx, cy, 5, DARK);
    txt(ctx, 'ms', cx, cy + 24, SOFT, 14, 'center');
    // a slow stopwatch hand under each phone: each person waiting
    [70, 440].forEach((px, i) => { circ(ctx, px, 432, 20, '#fff', DARK, 2); const b = t * 0.9 + i * 2; line(ctx, px, 432, px + 15 * Math.sin(b), 432 - 15 * Math.cos(b), DARK, 2.5); line(ctx, px, 410, px, 404, DARK, 3); }); };

  /* ---- R8: a call running for one hour: a clock, bits flowing from the phone into a data store; the panel column in MB ---- */
  const r8 = (ctx, v) => { const t = now();
    phone(ctx, 100, 320, 110, 200, '#5fa37a');
    // the clock: the minute hand makes one slow turn every 12 s (one "hour" of the call, sped up)
    const cx = 330, cy = 200, R = 50; circ(ctx, cx, cy, R, '#fff', DARK, 3);
    for (let k = 0; k < 12; k++) { const a = k * TAU / 12; line(ctx, cx + (R - 8) * Math.cos(a), cy + (R - 8) * Math.sin(a), cx + (R - 2) * Math.cos(a), cy + (R - 2) * Math.sin(a), DARK, 2); }
    const m = fr(t / 12) * TAU; ctx.fillStyle = 'rgba(95,163,122,.25)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R - 4, -Math.PI / 2, -Math.PI / 2 + m); ctx.closePath(); ctx.fill();
    line(ctx, cx, cy, cx + (R - 10) * Math.sin(m), cy - (R - 10) * Math.cos(m), DARK, 3); circ(ctx, cx, cy, 4, DARK);
    txt(ctx, '1 h = 3600 s', cx, cy + R + 28, VIO, 18, 'center');
    // bits flowing from the phone to a data store (a stack of discs)
    const path = [[160, 330], [520, 330]]; line(ctx, ...path[0], ...path[1], '#c7ccd9', 8);
    for (let k = 0; k < 9; k++) dot(ctx, 164 + fr(k / 9 + t * 0.15) * 352, 330, LOAD, 3);
    txt(ctx, '2 Mb/s', 340, 316, VIO, 18, 'center');
    for (let k = 0; k < 4; k++) { const y = 400 - k * 34; ctx.fillStyle = k % 2 ? '#a7b0c8' : '#8d97b3'; ctx.fillRect(540, y - 30, 120, 30); ctx.beginPath(); ctx.ellipse(600, y, 60, 14, 0, 0, Math.PI); ctx.fill(); ctx.fillStyle = '#c3c9d8'; ctx.beginPath(); ctx.ellipse(600, y - 30, 60, 14, 0, 0, TAU); ctx.fill(); }
    txt(ctx, 'Mb ÷ 8 = MB', 600, 460, VIO, 18, 'center');
    column(ctx, v, 2000, [0, 500, 1000, 1500, 2000], 'MB', 'rgba(95,163,122,.75)'); };

  /* ================= H138 · The video call journey ================= */
  G('w-tech')('H138', 'hsvideocall', '📹', 'Video Call Journey', 'From Camera to Cable: bit rate, compression, packets and t = d ÷ v',
    'A video call turns your picture and voice into numbers, squeezes them, cuts them into packets and sends them across the world through glass fibres at about two-thirds of the speed of light. A camera picture is a grid of <b>pixels</b>, and the colour of each pixel is stored as bits, so raw video needs a <b>bit rate</b> of width × height × bits per pixel × frames per second. A <b>video encoder</b> squeezes this stream by sending only what changes from one frame to the next and dropping detail the eye hardly notices; the <b>compression ratio</b> is the raw bit rate ÷ the bit rate actually sent. The stream is then cut into <b>packets</b>, each with a small header that says where it is going and where it fits, and packets per second = bit rate ÷ bits per packet. Between continents the packets travel as pulses of light in <b>undersea fibre cables</b>. Light is slower in glass than in a vacuum because glass has a <b>refractive index</b> n of about 1.5, so v = c ÷ n ≈ 2 × 10⁸ m/s, and the delay is t = distance ÷ speed. In live sound and video a lost packet is not sent again, because it would arrive too late; the codec hides the short gap instead. A one-way delay above about <b>150 ms</b> makes people answer late and talk over each other. The data a call uses is bit rate × time, and 8 bits make 1 byte. The same journey carries online classes, telemedicine visits with a doctor and live streaming.',
    'bit rate = width × height × bits per pixel × frames per second      ratio = raw ÷ sent      packets per second = bit rate ÷ (8 × bytes per packet)      v = c ÷ n      t = d ÷ v      data = bit rate × time ÷ 8',
    'Keep the units straight: 1 Mb = 1 000 000 bits, 1 byte = 8 bits, 1 km = 1000 m, 1 s = 1000 ms and 1 h = 3600 s. For the choice rounds, think about what a live conversation can and cannot wait for.',
    'During a video call, open the network statistics in the settings of your phone or computer and note the data rate in Mb/s. Multiply it by the length of the call in seconds and divide by 8 to predict the data used in MB, then compare with the data counter. Then wave your hand quickly in front of the camera and watch the picture turn blocky: so much change needs more bits than the encoder has.',
    [ pic('Raw video', 'A phone camera films a call in HD: <b>1280 × 720</b> pixels, <b>24 bits</b> of colour for each pixel and <b>30 frames</b> every second. Set the raw (uncompressed) bit rate in Mb/s (1 Mb = 1 000 000 bits).', 664, [0, 1000, 2, 'raw video bit rate (Mb/s)'],
        'Bits in one frame = 1280 × 720 × 24 = 22 118 400. Bits per second = 22 118 400 × 30 = 663 552 000, which is about 664 Mb/s: far more than most home connections can carry.', r1),
      pic('Squeeze it', 'The phone does not send that raw stream of about <b>664 Mb/s</b>. Its video encoder squeezes the call down to just <b>2 Mb/s</b>. Set the compression ratio: how many times smaller the stream becomes.', 332, [0, 600, 2, 'video compression ratio (: 1)'],
        'Ratio = 664 ÷ 2 = 332, so the stream is about 332 times smaller. It works because most of the picture hardly changes from one frame to the next: the encoder sends mainly the parts that moved and drops detail the eye does not notice.', r2),
      pic('Cut into packets', 'The <b>2 Mb/s</b> stream is cut into packets that each carry <b>1200 bytes</b> of video (1 byte = 8 bits). Set the number of packets sent every second.', 208, [0, 500, 2, 'packets per second'],
        'One packet carries 1200 × 8 = 9600 bits. Packets per second = 2 000 000 ÷ 9600 ≈ 208. Each one also gets a small header with its address and its place in the order, so the network can route it and the other phone can put the packets back together.', r3),
      pic('Under the ocean', 'The call goes to a cousin on another continent, through about <b>13 000 km</b> of undersea fibre cable. In the fibre, light travels at <b>2 × 10⁸ m/s</b>. Set the one-way delay in milliseconds.', 65, [0, 200, 5, 'one-way delay (ms)'],
        'd = 13 000 km = 13 000 000 m = 1.3 × 10⁷ m. t = d ÷ v = 1.3 × 10⁷ ÷ (2 × 10⁸) = 0.065 s = 65 ms, before any time spent in routers or in the phones themselves.', r4),
      chp('Slower in glass', 'In a vacuum, light travels at <b>3 × 10⁸ m/s</b>, but in the glass core of the fibre only at about <b>2 × 10⁸ m/s</b>. Why is the light slower in the fibre?',
        ['The light gets dimmer along the way', 'Amplifiers along the way hold up each pulse', 'Glass has a refractive index of about 1.5', 'Electrons in the glass carry the signal'], 3,
        'Light slows down in any transparent material: its speed is v = c ÷ n, and for the glass of a fibre n ≈ 1.5, so v = 3 × 10⁸ ÷ 1.5 = 2 × 10⁸ m/s. Getting dimmer does not change the speed, and the signal is carried by the light itself, not by electrons.', r5),
      chp('A lost packet', 'In a live call each audio packet carries about <b>20 ms</b> of sound. One packet is lost on the way. What does the receiving phone do?',
        ['It waits until the packet is sent again', 'It plays on and hides the short gap', 'It ends the call and dials once more', 'It asks the sender to stop the video'], 2,
        'Asking for the packet again would take at least one more trip across the network, so the sound would arrive far too late to be useful. The phone simply plays on, and the codec fills the 20 ms gap by stretching or blending the sound around it, which we hardly hear.', r6),
      chp('Awkward pauses', 'Engineers try to keep the one-way delay of a call below about <b>150 ms</b>. On a link with a delay of <b>300 ms</b> each way, why does the conversation feel awkward?',
        ['Voices sound higher and faster than usual', 'The picture loses its colours and detail', 'The call uses twice as much mobile data', 'Replies come late, so people talk at once'], 4,
        'After you stop speaking, the earliest reply reaches you 300 + 300 = 600 ms later. You think you were not heard and start again just as the answer arrives, so you both talk at once. The delay changes when the sound arrives, not its pitch, colour or data.', r7),
      pic('Data used', 'A video call runs at <b>2 Mb/s</b> for <b>1 hour</b>. Set the data it uses in megabytes (MB), with 1 byte = 8 bits.', 900, [0, 2000, 50, 'data used (MB)'],
        '1 h = 3600 s. Data = 2 Mb/s × 3600 s = 7200 Mb, and 7200 ÷ 8 = 900 MB, nearly 1 GB for a single hour of video.', r8) ]);
})();
