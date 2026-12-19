/* ================= HIGH SCHOOL · Real world · Compacting fresh concrete (syllabus topic H118) =================
   Why fresh concrete is vibrated: trapped air leaves voids (honeycombing) that make it lighter and weaker.
   A wall form with its steel cage, a poker vibrator ("needle") with pressure rings, air bubbles rising and escaping
   on a fixed demo loop (only after the "why" round), a compression test press, a top-view map of overlapping
   circles of action, a 6 m wall with a needle stepping along it, and the eccentric weight that makes the vibration.
   Eight rounds: density with 5 % air, the strength-loss rule of thumb, why vibration works, insertion spacing,
   insertion points along a wall, vibration frequency, placing in layers, and over-vibration. Placed in Real World → Civil. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Civil & Water · Concrete Compaction';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, PASTE = '#b7b2a6', PASTE2 = '#a39d90', STONE = '#8b8478', STONE2 = '#77715f', WOOD = '#c99b66', WOOD2 = '#a77a49',
    BAR = '#7b5a46', STEEL = '#9aa1b2', DARK = '#5d6475', HOLE = '#f4f1ea';
  const FONT = s => '800 ' + s + 'px Nunito, "Noto Sans", sans-serif';
  // text that shrinks to fit a width (translated words can be long)
  const fitTxt = (ctx, s, x, y, col, size, maxW, align = 'left') => { ctx.save(); let z = size; ctx.font = FONT(z); while (z > 11 && ctx.measureText(s).width > maxW) { z--; ctx.font = FONT(z); } ctx.restore(); txt(ctx, s, x, y, col, z, align); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // a part label with a thin leader line; long labels wrap onto two lines
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 110) => { line(ctx, px, py, lx + (side === 'r' ? -4 : 4), ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    const s = T(key); ctx.save(); ctx.font = FONT(14); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); ctx.restore();
    rows.forEach((r, i) => fitTxt(ctx, r, lx, ly + i * 16, '#4a4f63', 14, maxW + 10, side === 'r' ? 'left' : 'right')); };

  /* ---- seeded, cached shapes (no randomness inside a draw) ---- */
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const STONES = Array.from({ length:180 }, () => ({ u:rnd(), v:rnd(), r:3 + rnd() * 5, a:rnd() * 3, e:0.6 + rnd() * 0.35, c:rnd() < 0.5 ? STONE : STONE2 }));
  const VOIDS = Array.from({ length:26 }, () => ({ u:0.08 + rnd() * 0.84, v:0.08 + rnd() * 0.84, r:2.5 + rnd() * 6, a:rnd() * 3, e:0.55 + rnd() * 0.4 }));
  const BUBS = Array.from({ length:16 }, (_, k) => ({ d:rnd() * 2 - 1, ph:(k * 0.618) % 1, s:0.8 + rnd() * 0.5, w:rnd() * 6 }));
  const TRAP = Array.from({ length:14 }, () => ({ u:0.06 + rnd() * 0.88, v:0.1 + rnd() * 0.85, r:2 + rnd() * 3, p:rnd() * 6 }));

  // fresh or hardened concrete in a rectangle: paste with stones; density of stones fixed per area
  const mix = (ctx, x, y, w, h, tone = PASTE) => { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = tone; ctx.fillRect(x, y, w, h);
    const n = Math.min(STONES.length, Math.round(w * h / 700));
    for (let i = 0; i < n; i++) { const s = STONES[i]; ctx.fillStyle = s.c; ctx.beginPath(); ctx.ellipse(x + s.u * w, y + s.v * h, s.r, s.r * s.e, s.a, 0, TAU); ctx.fill(); }
    ctx.restore(); };
  // the white pockets of honeycombed concrete
  const voids = (ctx, x, y, w, h, n = VOIDS.length) => { for (let i = 0; i < n; i++) { const s = VOIDS[i]; ctx.fillStyle = HOLE; ctx.beginPath(); ctx.ellipse(x + s.u * w, y + s.v * h, s.r, s.r * s.e, s.a, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#6f6a5f'; ctx.lineWidth = 1; ctx.stroke(); } };

  /* ---- a wall form in cross-section: plywood panels, steel cage, concrete up to a rippling surface ----
     box x0…x1, top of form y0, base y1; surf = level of the concrete (y). Returns nothing. */
  const form = (ctx, x0, x1, y0, y1, surf, o = {}) => { const t = now();
    // concrete with a gently rippling surface (the ripple is the same for every slider value)
    ctx.save(); ctx.beginPath(); ctx.moveTo(x0, y1); for (let x = x0; x <= x1; x += 6) ctx.lineTo(x, surf + (o.calm ? 0 : 1.6 * Math.sin(x * 0.07 + t * 2.2))); ctx.lineTo(x1, y1); ctx.closePath(); ctx.clip();
    if (o.layer) { mix(ctx, x0, surf - 4, x1 - x0, o.layer - surf + 4, PASTE); mix(ctx, x0, o.layer, x1 - x0, y1 - o.layer, PASTE2); ctx.setLineDash([6, 5]); line(ctx, x0, o.layer, x1, o.layer, '#6f6a5f', 2); ctx.setLineDash([]); }
    else mix(ctx, x0, surf - 4, x1 - x0, y1 - surf + 4);
    if (o.trap) TRAP.forEach(b => circ(ctx, x0 + b.u * (x1 - x0) + Math.sin(t * 1.7 + b.p) * 1.2, surf + 8 + b.v * (y1 - surf - 12), b.r, 'rgba(250,250,255,.9)', '#7d7a70', 1));
    ctx.restore();
    // steel cage: two vertical bars and horizontal bars (seen end-on as dots), with links
    const bx = [x0 + (x1 - x0) * 0.2, x1 - (x1 - x0) * 0.2];
    bx.forEach(x => line(ctx, x, y0 + 6, x, y1 - 10, BAR, 4));
    for (let y = y1 - 26; y > y0 + 16; y -= 46) { line(ctx, bx[0], y, bx[1], y, BAR, 2); bx.forEach(x => circ(ctx, x + (x < (x0 + x1) / 2 ? 6 : -6), y, 4.5, BAR)); }
    // plywood panels with walers and a tie rod
    [[x0 - 16, x0], [x1, x1 + 16]].forEach(([a, b]) => { ctx.fillStyle = WOOD; ctx.fillRect(a, y0, b - a, y1 - y0); ctx.strokeStyle = WOOD2; ctx.lineWidth = 2; ctx.strokeRect(a, y0, b - a, y1 - y0); });
    for (let y = y0 + 40; y < y1 - 10; y += 90) { ctx.fillStyle = WOOD2; ctx.fillRect(x0 - 30, y, 14, 26); ctx.fillRect(x1 + 16, y, 14, 26); }
    ctx.fillStyle = '#8f8a80'; ctx.fillRect(x0 - 40, y1, x1 - x0 + 80, 12); };

  // the poker vibrator: hose from above, steel needle with its tip at (x, tip); rings spread through the concrete
  const needle = (ctx, x, tip, o = {}) => { const t = now(), sw = o.still ? 0 : 0.8 * Math.sin(t * 2.4), L = o.len || 120, top = tip - L, hx = x + sw;
    if (o.rings && o.clip) { ctx.save(); ctx.beginPath(); ctx.rect(...o.clip); ctx.clip();
      for (let k = 0; k < 3; k++) { const p = (t * 0.5 + k / 3) % 1, R = 14 + p * (o.R || 90); ctx.strokeStyle = 'rgba(70,90,160,' + (0.45 * (1 - p)).toFixed(3) + ')'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.ellipse(hx, tip - L * 0.35, R, R * 0.92, 0, 0, TAU); ctx.stroke(); } ctx.restore(); }
    ctx.strokeStyle = '#2f3445'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx, top); ctx.bezierCurveTo(hx, top - 40, hx + (o.hose || 40), top - 50, hx + (o.hose || 40), o.hoseTop != null ? o.hoseTop : top - 90); ctx.stroke(); ctx.lineCap = 'butt';
    ctx.fillStyle = STEEL; U.rr(ctx, hx - 8, top, 16, L, 7); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, hx - 8, top + 14, hx + 8, top + 14, DARK, 2); };

  // air bubbles rising out of the concrete near the needle, on a fixed demo loop; they pop at the surface
  const rise = (ctx, x, bottom, surf, R, n = BUBS.length) => { const t = now();
    for (let i = 0; i < n; i++) { const b = BUBS[i], p = (t * 0.22 * b.s + b.ph) % 1, y = bottom - p * (bottom - surf), bx = x + b.d * R * (1 - 0.5 * p) + 2 * Math.sin(t * 1.3 + b.w);
      if (p < 0.93) circ(ctx, bx, y, 2 + 3 * p, 'rgba(250,252,255,.92)', '#6d7a96', 1.2);
      else { const q = (p - 0.93) / 0.07; ctx.strokeStyle = 'rgba(109,122,150,' + (1 - q).toFixed(2) + ')'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(bx, surf - 2, 4 + 6 * q, Math.PI, TAU); ctx.stroke(); } } };

  // a round dial gauge from lo to hi; the needle follows the slider (plus an optional small honest wobble)
  const dial = (ctx, x, y, R, lo, hi, v, ticks, unit, wob = 0) => { circ(ctx, x, y, R, '#fff', DARK, 4);
    const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2, A = q => a0 + (a1 - a0) * Math.max(0, Math.min(1, (q - lo) / (hi - lo)));
    ticks.forEach(([q, s]) => { const a = A(q); line(ctx, x + (R - 12) * Math.cos(a), y + (R - 12) * Math.sin(a), x + (R - 3) * Math.cos(a), y + (R - 3) * Math.sin(a), DARK, 2);
      if (s) txt(ctx, s, x + (R - 30) * Math.cos(a), y + (R - 30) * Math.sin(a) + 5, SOFT, 13, 'center'); });
    const a = A(v) + wob; line(ctx, x, y, x + (R - 16) * Math.cos(a), y + (R - 16) * Math.sin(a), VIO, 4); circ(ctx, x, y, 6, VIO);
    txt(ctx, unit, x, y + R * 0.55, SOFT, 14, 'center'); };

  /* ---- choice round: picture on the left, four boxes on the right; text shrinks to 17 px, then wraps onto two lines ---- */
  const wrap = (ctx, s, maxW) => { const rows = []; let cur = ''; s.split(' ').forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); return rows; };
  const fit = (ctx, s, maxW) => { ctx.save(); let out = null;
    for (let z = 20; z >= 17 && !out; z--) { ctx.font = FONT(z); if (ctx.measureText(s).width <= maxW) out = { z, rows:[s] }; }
    for (let z = 17; z >= 11 && !out; z--) { ctx.font = FONT(z); const r = wrap(ctx, s, maxW); if (r.length <= 2 && r.every(x => ctx.measureText(x).width <= maxW)) out = { z, rows:r }; }
    if (!out) { ctx.font = FONT(11); out = { z:11, rows:wrap(ctx, s, maxW).slice(0, 2) }; } ctx.restore(); return out; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK, f = fit(ctx, T(o), 340), lh = f.z + 5, b0 = y + 37 - (f.rows.length - 1) * lh / 2 + f.z * 0.35;
      txt(ctx, 'ABCD'[i], 540, y + 44, col, 20); f.rows.forEach((s, j) => txt(ctx, s, 574, b0 + j * lh, col, f.z)); }); };
    return r; };

  /* ================= round pictures ================= */
  // R1: a dense cube next to a honeycombed one hanging from a crane scale; the dial follows the slider
  const r1 = (ctx, v) => { const t = now();
    // the dense cube on a pallet
    ctx.fillStyle = '#9b7a52'; ctx.fillRect(48, 372, 144, 12); mix(ctx, 60, 252, 120, 120); ctx.strokeStyle = '#6f6a5f'; ctx.lineWidth = 2; ctx.strokeRect(60, 252, 120, 120);
    txt(ctx, '2400 kg/m³', 120, 238, VIO, 18, 'center'); fitTxt(ctx, T('dense'), 120, 408, SOFT, 16, 150, 'center');
    // the crane beam and the honeycombed cube swinging gently below the scale
    ctx.fillStyle = '#e1a43a'; ctx.fillRect(300, 116, 170, 12); ctx.strokeStyle = '#a8741d'; ctx.lineWidth = 2; ctx.strokeRect(300, 116, 170, 12);
    ctx.save(); ctx.translate(385, 128); ctx.rotate(0.03 * Math.sin(t * 1.9)); ctx.translate(-385, -128);
    ctx.fillStyle = '#f4f6fb'; U.rr(ctx, 373, 130, 24, 46, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); circ(ctx, 385, 146, 7, '#fff', DARK, 1.5);
    line(ctx, 385, 176, 385, 196, DARK, 3); line(ctx, 385, 196, 330, 252, DARK, 2); line(ctx, 385, 196, 440, 252, DARK, 2);
    mix(ctx, 325, 252, 120, 120); voids(ctx, 325, 252, 120, 120); ctx.strokeStyle = '#6f6a5f'; ctx.lineWidth = 2; ctx.strokeRect(325, 252, 120, 120); ctx.restore();
    fitTxt(ctx, T('honeycombed'), 385, 408, SOFT, 16, 170, 'center');
    fitTxt(ctx, T('air voids') + ' = 5 %', 490, 290, VIO, 18, 200); txt(ctx, 'V = 1 m³', 490, 322, VIO, 18);
    // the crane scale's dial, read in kg/m³ for this 1 m³ cube
    const ticks = []; for (let q = 2000; q <= 2500; q += 50) ticks.push([q, q % 100 ? '' : String(q)]);
    dial(ctx, 800, 375, 92, 2000, 2500, v, ticks, 'kg/m³', 0.012 * Math.sin(t * 1.9)); };

  // R2: a test cylinder in a compression press; the platen squeezes on a steady loop, the dial follows the slider
  const r2 = (ctx, v) => { const t = now(), ld = 0.5 - 0.5 * Math.cos(t * 1.4);
    ctx.fillStyle = '#4f5568'; ctx.fillRect(110, 440, 290, 26); ctx.fillRect(120, 150, 22, 292); ctx.fillRect(368, 150, 22, 292); ctx.fillRect(110, 140, 290, 34);
    const py = 226 + 6 * ld; ctx.fillStyle = '#7d8496'; ctx.fillRect(244, 174, 22, py - 174); ctx.fillStyle = '#9aa1b2'; ctx.fillRect(186, py, 138, 18); ctx.fillRect(186, 428, 138, 12);
    mix(ctx, 205, py + 18, 100, 428 - py - 18); voids(ctx, 205, py + 18, 100, 428 - py - 18, 16); ctx.strokeStyle = '#6f6a5f'; ctx.lineWidth = 2; ctx.strokeRect(205, py + 18, 100, 428 - py - 18);
    [215, 255, 295].forEach(x => arrow(ctx, x, py - 30 - 8 * ld, x, py - 2, RED, 3));
    const W = 250; [T('design strength') + ' = 30 MPa', T('air voids') + ' = 4 %', T('rule of thumb') + ':', '−5 % / 1 %'].forEach((s, i) => fitTxt(ctx, s, 430, 232 + i * 30, VIO, 19, W));
    const ticks = []; for (let q = 0; q <= 40; q += 5) ticks.push([q, q % 10 ? '' : String(q)]);
    dial(ctx, 810, 385, 92, 0, 40, v, ticks, 'MPa'); };

  // R3: the needle working in a wall; trapped air sits in the mix and pressure rings spread out (no bubbles leave here)
  const X0 = 150, X1 = 360, Y0 = 170, Y1 = 470, SURF = 215;
  const r3 = ctx => { form(ctx, X0, X1, Y0, Y1, SURF, { trap:true }); needle(ctx, 255, 430, { len:230, rings:true, R:90, clip:[X0, SURF, X1 - X0, Y1 - SURF], hose:60, hoseTop:122 });
    tag(ctx, 'formwork', X0 - 16, 300, 120, 300, 'l', 96); tag(ctx, 'steel cage', X1 - 42, 380, 395, 400, 'r', 100); tag(ctx, 'vibrator', 263, 300, 395, 250, 'r', 100); };

  // R4: top view of the strip with circles of action at the set spacing; side view with bubbles rising near the needle
  const PX = 1.6, RA = 40 * PX, SX = 104;
  const r4 = (ctx, v) => { const t = now(), s = Math.max(20, v) * PX;
    txt(ctx, 'R = 40 cm', 30, 146, VIO, 19); fitTxt(ctx, T('rule of thumb') + ': s ≤ 1.5 × R', 30, 176, VIO, 19, 640);
    fitTxt(ctx, T('top view'), 920, 206, SOFT, 14, 200, 'right');
    ctx.save(); ctx.beginPath(); ctx.rect(40, 215, 880, 150); ctx.clip(); ctx.fillStyle = '#c9c4b8'; ctx.fillRect(40, 215, 880, 150);
    const xs = []; for (let x = SX; x <= 900; x += s) xs.push(x);
    xs.forEach(x => circ(ctx, x, 290, RA, 'rgba(80,110,200,.16)', 'rgba(60,80,170,.7)', 2));
    const k = Math.floor(t / 2) % xs.length, p = (t / 2) % 1; circ(ctx, xs[k], 290, 8 + p * (RA - 8), null, 'rgba(60,80,170,' + (0.6 * (1 - p)).toFixed(2) + ')', 2.5);
    xs.forEach(x => circ(ctx, x, 290, 6, STEEL, DARK, 2)); ctx.restore();
    ctx.strokeStyle = WOOD2; ctx.lineWidth = 3; ctx.strokeRect(40, 215, 880, 150);
    if (xs.length > 1) { line(ctx, xs[0], 205, xs[1], 205, SOFT, 2); line(ctx, xs[0], 199, xs[0], 211, SOFT, 2); line(ctx, xs[1], 199, xs[1], 211, SOFT, 2); txt(ctx, 's', xs[1] + 8, 210, SOFT, 15); }
    fitTxt(ctx, T('side view'), 920, 394, SOFT, 14, 200, 'right');
    mix(ctx, 40, 404, 880, 96); ctx.fillStyle = WOOD; ctx.fillRect(40, 500, 880, 8);
    rise(ctx, SX, 494, 406, RA, 12); needle(ctx, SX, 488, { len:80, hose:70, hoseTop:384 });
    line(ctx, SX - RA, 498, SX + RA, 498, 'rgba(60,80,170,.7)', 2); };

  // R5: a 6 m wall with the front form removed; the needle steps along its first three points on a loop; the pegs count the slider
  const WX = 90, MP = 130;
  const r5 = (ctx, v) => { const t = now(), n = Math.max(0, Math.round(v));
    txt(ctx, 'L = 6 m', 90, 140, VIO, 19); txt(ctx, 's = 0.5 m', 190, 140, VIO, 19);
    for (let i = 0; i < n; i++) { const x = 330 + i * 12; ctx.fillStyle = STEEL; U.rr(ctx, x, 150, 7, 26, 3.5); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.stroke(); }
    const x0 = WX, x1 = WX + 6 * MP, top = 268, bot = 440;
    mix(ctx, x0, top, x1 - x0, bot - top); ctx.strokeStyle = WOOD2; ctx.lineWidth = 4; ctx.strokeRect(x0, top, x1 - x0, bot - top);
    for (let x = x0 + 13; x < x1; x += 26) line(ctx, x, top + 8, x, bot - 6, 'rgba(123,90,70,.75)', 2.5);
    for (let y = top + 30; y < bot; y += 45) line(ctx, x0 + 4, y, x1 - 4, y, 'rgba(123,90,70,.75)', 2.5);
    // ruler along the bottom, whole metres only
    line(ctx, x0, 462, x1, 462, DARK, 2); for (let m = 0; m <= 6; m++) { line(ctx, x0 + m * MP, 455, x0 + m * MP, 469, DARK, 2); txt(ctx, m + ' m', x0 + m * MP, 490, SOFT, 14, 'center'); }
    // the needle: 3 s at each of the first three points (0, 0.5 and 1 m), then back to the start
    const c = (t % 9) / 3, i = Math.floor(c), f = c - i, P = [0, 0.5, 1].map(q => x0 + q * MP);
    const down = f < 0.25 ? f / 0.25 : f < 0.75 ? 1 : 1 - (f - 0.75) / 0.25, e = u => u * u * (3 - 2 * u);
    const x = f < 0.75 ? P[i] : P[i] + (P[(i + 1) % 3] - P[i]) * e((f - 0.75) / 0.25), tip = top - 6 + e(down) * 150;
    if (f > 0.2 && f < 0.8) { ctx.save(); ctx.beginPath(); ctx.rect(x0 + 3, top - 14, x1 - x0 - 6, bot - top + 10); ctx.clip(); rise(ctx, x, tip - 6, top + 2, 46, 8); ctx.restore(); }
    needle(ctx, x, tip, { len:70, hose:40, hoseTop:tip - 100 }); };

  // R6: the needle's cross-section with its spinning eccentric weight (slowed 100 times); its vibration over 25 ms
  const r6 = (ctx, v) => { const t = now(), f = Math.max(0, v), a = t * TAU * f / 100;
    txt(ctx, '12 000 / min', 330, 160, VIO, 22);
    const cx = 170, cy = 320, ox = 4 * Math.cos(a), oy = 4 * Math.sin(a);
    circ(ctx, cx + ox, cy + oy, 92, '#dfe3ec', DARK, 5); circ(ctx, cx + ox, cy + oy, 74, '#f4f6fb', '#9aa1b2', 2);
    ctx.fillStyle = '#5d6475'; ctx.beginPath(); ctx.moveTo(cx + ox, cy + oy); ctx.arc(cx + ox, cy + oy, 62, a - 1.3, a + 1.3); ctx.closePath(); ctx.fill();
    circ(ctx, cx + ox, cy + oy, 9, '#2f3445'); arrow(ctx, cx + ox + 78 * Math.cos(a + 1.9), cy + oy + 78 * Math.sin(a + 1.9), cx + ox + 78 * Math.cos(a + 2.4), cy + oy + 78 * Math.sin(a + 2.4), ORG, 3);
    // the graph: 0…25 ms
    const gx = 330, gw = 570, gy = 340, A = 62; line(ctx, gx, gy + 100, gx, gy - 90, SOFT, 2); line(ctx, gx, gy, gx + gw, gy, SOFT, 2);
    [0, 10, 20].forEach(ms => { const x = gx + ms / 25 * gw; line(ctx, x, gy + 94, x, gy + 104, SOFT, 2); txt(ctx, String(ms), x, gy + 124, SOFT, 14, 'center'); });
    txt(ctx, 't (ms)', gx + gw, gy + 124, SOFT, 14, 'right');
    ctx.strokeStyle = BLU; ctx.lineWidth = 3; ctx.beginPath(); for (let px = 0; px <= gw; px += 3) { const y = gy - A * Math.sin(TAU * f * (px / gw) * 0.025); px ? ctx.lineTo(gx + px, y) : ctx.moveTo(gx + px, y); } ctx.stroke();
    const q = (t * 0.12) % 1, dy = gy - A * Math.sin(TAU * f * q * 0.025); dot(ctx, gx + q * gw, dy, ORG, 7); };

  // R7: an older layer below, a new layer being poured in from a chute; the needle waits above
  const r7 = ctx => { const t = now(), LAY = 340;
    form(ctx, X0, X1, Y0, Y1, SURF, { layer:LAY });
    // chute and falling concrete
    ctx.fillStyle = '#7d8496'; ctx.beginPath(); ctx.moveTo(470, 118); ctx.lineTo(330, 168); ctx.lineTo(330, 180); ctx.lineTo(470, 132); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.rect(300, 168, 34, SURF - 168 + 4); ctx.clip(); ctx.fillStyle = PASTE; ctx.fillRect(306, 168, 22, SURF - 168 + 4);
    for (let k = 0; k < 8; k++) { const y = 168 + ((t * 40 + k * 13) % 60) - 6; ctx.fillStyle = STONE2; ctx.beginPath(); ctx.ellipse(312 + (k % 3) * 6, y, 4, 3, 0, 0, TAU); ctx.fill(); } ctx.restore();
    needle(ctx, 225, SURF - 14 + 4 * Math.sin(t * 1.1), { len:68, still:true, hose:-60, hoseTop:118 });
    tag(ctx, 'new layer', X0 + 30, 280, 120, 270, 'l', 96); tag(ctx, 'older layer', X0 + 30, 410, 120, 410, 'l', 96); tag(ctx, 'vibrator', 233, 168, 395, 215, 'r', 100); };

  // R8: the needle left running in one spot, a stopwatch hand sweeping; the mix itself is drawn the same as always
  const r8 = ctx => { const t = now(); form(ctx, X0, X1, Y0, Y1, SURF); needle(ctx, 255, 430, { len:230, rings:true, R:90, clip:[X0, SURF, X1 - X0, Y1 - SURF], hose:60, hoseTop:122 });
    const sx = 440, sy = 200, a = -Math.PI / 2 + t * TAU / 6; circ(ctx, sx, sy, 36, '#fff', DARK, 4); ctx.fillStyle = DARK; ctx.fillRect(sx - 6, sy - 48, 12, 9);
    for (let k = 0; k < 12; k++) { const b = k * TAU / 12; line(ctx, sx + 29 * Math.cos(b), sy + 29 * Math.sin(b), sx + 34 * Math.cos(b), sy + 34 * Math.sin(b), DARK, 2); }
    line(ctx, sx, sy, sx + 27 * Math.cos(a), sy + 27 * Math.sin(a), RED, 3); circ(ctx, sx, sy, 4, RED);
    tag(ctx, 'vibrator', 263, 300, 395, 300, 'r', 100); tag(ctx, 'formwork', X0 - 16, 300, 120, 300, 'l', 96); };

  /* ================= H118 · Concrete compaction ================= */
  G('w-civil')('H118', 'hsconcrete', '🧱', 'Concrete Compaction', 'Compacting Fresh Concrete: ρ = ρ₀(1 − air), f = 1 ÷ T',
    'Freshly placed concrete traps <b>air</b> in pockets around the stones and the steel. Every 1 % of air leaves 1 % less concrete in each cubic metre, so the <b>density falls</b>, ρ = ρ₀ × (1 − air fraction), and as a <b>rule of thumb</b> the strength drops by about <b>5 % for every 1 % of voids</b>. Badly compacted concrete shows <b>honeycombing</b>: open pockets that also let water reach the steel. A <b>poker vibrator</b> shakes the mix thousands of times a minute; for a moment the stiff mix <b>flows like a liquid</b>, so the light air bubbles <b>rise and escape</b> and the paste fills the gaps. Each insertion compacts a circle of about its <b>radius of action</b>, so the points must be close enough for the circles to <b>overlap</b>. Concrete goes in <b>layers</b> about 30–50 cm deep, with the needle pushed into the layer below to knit them; but <b>too much</b> vibration makes the stones sink and watery paste rise (<b>segregation</b>).',
    'ρ = ρ₀ × (1 − air fraction)      strength ≈ design × (1 − 0.05 × air %)      spacing ≤ 1.5 × R      points = L ÷ s + 1      f = vibrations per minute ÷ 60      T = 1 ÷ f',
    'Turn a percentage into a decimal before multiplying (5 % = 0.05). For points along a line, count the gaps first and then add 1. Divide a number per minute by 60 to get it per second (Hz).',
    'Half-fill a clear jar with damp sand and small gravel, then tap its side gently many times: watch small air bubbles climb up the glass and the level sink a little as the mix packs down.',
    [ pic('Air in the mix', 'Fully compacted concrete has a density of <b>2400 kg/m³</b>. A badly compacted cube of <b>1 m³</b> still holds <b>5 %</b> trapped air. Set its density.', 2280, [2000, 2500, 10, 'density (kg/m³)'],
        'With 5 % air, only 95 % of the cube is concrete: ρ = 2400 × 0.95 = 2400 − 120 = 2280 kg/m³. The missing 120 kg in every cubic metre is just air.', r1),
      pic('Lost strength', 'A wall was designed for <b>30 MPa</b>, but its concrete has <b>4 %</b> air voids. Use the rule of thumb: about <b>5 %</b> of the strength is lost for every <b>1 %</b> of voids. Set the strength that is left.', 24, [0, 40, 1, 'strength (MPa)'],
        'Rule of thumb: 4 % voids × 5 % per 1 % = 20 % of the strength lost. 30 × (1 − 0.20) = 30 × 0.8 = 24 MPa, so a fifth of the design strength is gone.', r2),
      chp('Why shake it?', 'Workers push a running <b>poker vibrator</b> into fresh concrete. Why does this make the concrete denser?', ['It adds water so the mix runs freely', 'It warms the mix so it sets faster', 'Mix flows briefly; air bubbles rise out', 'It starts a chemical change in cement'], 3,
        'The shaking makes the stiff mix behave like a liquid for a moment. Air is much lighter than the mix, so the bubbles rise and escape at the top while the paste fills the gaps. No water, heat or chemistry is added.', r3),
      pic('Overlap the circles', 'Each insertion of the needle compacts the concrete within a <b>radius of action</b> of <b>40 cm</b>. Rule of thumb: insert it no more than <b>1.5 ×</b> that radius apart. Set the largest spacing.', 60, [20, 120, 5, 'spacing (cm)'],
        'Spacing ≤ 1.5 × R = 1.5 × 40 = 60 cm. Each 40 cm circle then reaches past the middle between two points, so the circles overlap and no patch is missed; at 80 cm they would only just touch.', r4),
      pic('Count the insertions', 'A wall is <b>6 m</b> long. The needle goes in every <b>0.5 m</b>, starting at one end and finishing at the other. How many insertion points are there?', 13, [1, 30, 1, 'insertion points'],
        '6 ÷ 0.5 = 12 gaps between points, and a row of 12 gaps has 12 + 1 = 13 points, because both ends of the wall get one.', r5),
      pic('How fast it shakes', 'A poker vibrator makes <b>12 000</b> vibrations per minute. Set its frequency.', 200, [0, 400, 10, 'frequency (Hz)'],
        '12 000 vibrations per minute ÷ 60 = 200 per second = 200 Hz. Each vibration lasts T = 1 ÷ 200 = 0.005 s = 5 ms.', r6),
      chp('Layer by layer', 'A tall wall is filled in several <b>layers</b>. How deep should each layer be, and where should the needle go?', ['One full-height pour; vibrate the top only', 'Layers 30–50 cm; needle 10–15 cm into the one below', 'Layers 30–50 cm; needle stops above the one below', 'Layers about 2 m deep; needle in the top 10 cm'], 2,
        'Layers about 30–50 cm deep let the needle reach the bottom of each one. Pushing it 10–15 cm into the layer below, while that layer is still fresh, mixes the joint so the two layers knit into one solid wall.', r7),
      chp('Too much shaking', 'A worker leaves the needle running in one spot for far <b>too long</b>. What happens to the concrete there?', ['Denser and stronger: more is always better', 'Extra air is whipped in, like beating cream', 'The cement heats up and sets in seconds', 'Stones sink, watery paste rises: segregation'], 4,
        'Vibrating too long lets the heavy stones sink while water and fine paste rise to the top (bleeding). The mix separates (segregation): weak and watery at the top, stony at the bottom. Stop when bubbles stop rising and the surface looks shiny.', r8) ]);
})();
