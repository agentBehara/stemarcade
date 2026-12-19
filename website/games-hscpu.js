/* ================= HIGH SCHOOL · Real world · Inside a processor (syllabus topic H139) =================
   A processor seen from above (package, silicon die, eight cores around a shared cache) and from the side (heat sink
   and fan), with a three-stage instruction pipeline that steps on the clock tick, a clock waveform, memory and its bus.
   All drawings are original and carry no maker's name or logo.
   Eight rounds: the order of the three steps (asked first, before the labelled pipeline appears), the length of one
   3 GHz clock cycle, how far light gets in one cycle, peak throughput = clock × instructions per clock × cores,
   why a cache, the power factor for 1.0 V → 1.2 V (P ∝ V²f), why a heat sink and fan, and transistor doubling.
   Placed in Real World → Chips & Smart Machines. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Electronics · Inside a Processor';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#5d6475', WIRE = '#3f4456', SUB = '#3a4256', SIL = '#6f7d99', CORE = '#4f5a73', CACHE = '#a9b7d3';
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  const TICK = 1.6;   // seconds per clock tick on screen (slowed down enormously, so it can be followed)
  const CARD = ['#7b5cff', '#2f9e6e', '#f08c2e', '#3a8dde', '#d9534f'];
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const box = (ctx, x, y, w, h, fill, stroke = DARK, r = 6, lw = 2) => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, r); ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // a word (already translated), shrunk to fit maxW
  const word = (ctx, s, x, y, col = SOFT, size = 15, maxW = 140, align = 'left') => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, align); };
  // a part label with a thin leader line from the point (px, py)
  const tag = (ctx, key, px, py, lx, ly, align = 'left', maxW = 110) => { line(ctx, px, py, lx + (align === 'left' ? -4 : align === 'right' ? 4 : 0), ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3); word(ctx, T(key), lx, ly, '#4a4f63', 14, maxW, align); };
  const data = (ctx, list, x = 704, y = 228, col = VIO) => list.forEach((s, i) => word(ctx, s, x, y + i * 30, col, 19, 216));
  // dots moving along a straight segment at sp px/s, one every gap px (same speed wherever used)
  const stream = (ctx, x0, y0, x1, y1, col, gap = 26, sp = 40, R = 3.2) => { const L = Math.hypot(x1 - x0, y1 - y0), off = (now() * sp) % gap;
    for (let d = off; d < L; d += gap) dot(ctx, x0 + (x1 - x0) * d / L, y0 + (y1 - y0) * d / L, col, R); };
  const heatCol = (h, a) => 'rgba(255,' + Math.round(210 - 160 * h) + ',' + Math.round(70 - 50 * h) + ',' + a.toFixed(3) + ')';

  /* ---- the processor from above: package, die, 8 cores (2 rows of 4) around a shared cache ----
     o.heat 0…1 warms the cores (a slow shimmer); o.lanes = instruction streams drawn running through each core */
  const die = (ctx, x, y, s, o = {}) => { const t = now(), p = Math.max(10, s * 0.07);
    box(ctx, x - p, y - p, s + 2 * p, s + 2 * p, SUB, '#272c3a', 10, 2);
    const n = Math.max(6, Math.round(s / 16));   // gold pads round the edge of the package
    for (let k = 0; k < n; k++) { const q = (k + 0.5) / n * (s + p); ctx.fillStyle = '#c9a64a';
      ctx.fillRect(x - p / 2 + q - 2, y - p + 2, 4, 3); ctx.fillRect(x - p / 2 + q - 2, y + s + p - 5, 4, 3); ctx.fillRect(x - p + 2, y - p / 2 + q - 2, 3, 4); ctx.fillRect(x + s + p - 5, y - p / 2 + q - 2, 3, 4); }
    box(ctx, x, y, s, s, SIL, '#8f9bb6', 4, 1.5);
    const g = s * 0.035, cw = (s - 5 * g) / 4, chh = s * 0.3, cy0 = [y + g, y + s - g - chh];
    // shared cache band between the two rows of cores
    const by = y + g * 2 + chh, bh = s - 4 * g - 2 * chh; ctx.fillStyle = CACHE; ctx.fillRect(x + g, by, s - 2 * g, bh);
    ctx.strokeStyle = 'rgba(70,80,110,.35)'; ctx.lineWidth = 1; ctx.beginPath();
    for (let k = 1; k < 12; k++) { const xx = x + g + k * (s - 2 * g) / 12; ctx.moveTo(xx, by); ctx.lineTo(xx, by + bh); }
    for (let k = 1; k < 3; k++) { const yy = by + k * bh / 3; ctx.moveTo(x + g, yy); ctx.lineTo(x + s - g, yy); } ctx.stroke();
    const cores = [];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const cx = x + g + c * (cw + g), cy = cy0[r], i = r * 4 + c; cores.push([cx, cy, cw, chh]);
      box(ctx, cx, cy, cw, chh, CORE, null, 3);
      // each core's own small cache sits on the side next to the cache band
      const ly = r ? cy : cy + chh * 0.72; ctx.fillStyle = CACHE; ctx.fillRect(cx + 2, ly, cw - 4, chh * 0.28 - 2);
      if (o.heat) { ctx.fillStyle = heatCol(o.heat, clamp(o.heat * (0.62 + 0.12 * Math.sin(t * 1.3 + i * 1.7)), 0, 0.9)); ctx.fillRect(cx, cy, cw, chh); }
      const lanes = o.lanes || 1, top = r ? cy + chh * 0.32 : cy + 4, hh = chh * 0.66 - 4;
      for (let l = 0; l < lanes; l++) { const yy = top + (l + 0.5) * hh / lanes; line(ctx, cx + 4, yy, cx + cw - 4, yy, 'rgba(255,255,255,.18)', 1.5);
        for (let j = 0; j < 2; j++) { const f = (t / (TICK * 2) + j * 0.5 + l * 0.21 + i * 0.13) % 1; dot(ctx, cx + 5 + f * (cw - 10), yy, CARD[(l + j + i) % 5], Math.min(3.2, hh / lanes / 2.2)); } } }
    return cores; };

  /* ---- the instruction pipeline: three stages; every clock tick each instruction moves on one stage ---- */
  const pipeline = (ctx, x, y, bw, bh, labs, o = {}) => { const t = now(), gap = o.gap || 44, st = bw + gap, u = t / TICK, base = Math.floor(u), fr = ease((u - base) / 0.4);
    for (let i = 0; i < 3; i++) { box(ctx, x + i * st, y, bw, bh, '#eef1f8', DARK, 10, 2);
      if (i < 2) arrow(ctx, x + i * st + bw + 4, y + bh / 2, x + (i + 1) * st - 4, y + bh / 2, '#8a8fa8', 2.5);
      if (labs) { const s = labs[i] === '?' ? '?' : T(labs[i]); word(ctx, s, x + i * st + bw / 2, y + bh + (o.lab || 22), labs[i] === '?' ? VIO : SOFT, labs[i] === '?' ? 22 : 15, bw + gap - 8, 'center'); } }
    ctx.save(); ctx.beginPath(); ctx.rect(x - gap / 2, y - 4, 3 * st, bh + 8); ctx.clip();
    const cw = Math.min(bw * 0.55, 60), chh = bh * 0.56;
    for (let j = base - 3; j <= base + 1; j++) { const pos = base + fr - j; if (pos < -1 || pos > 3.2) continue;
      const cx = x + pos * st + bw / 2, cy = y + bh / 2; box(ctx, cx - cw / 2, cy - chh / 2, cw, chh, '#fff', CARD[((j % 5) + 5) % 5], 5, 2.5);
      for (let k = 0; k < 3; k++) line(ctx, cx - cw / 2 + 7, cy - chh / 2 + 7 + k * (chh - 12) / 2, cx - cw / 2 + 7 + (cw - 14) * (k === 1 ? 0.6 : 0.85), cy - chh / 2 + 7 + k * (chh - 12) / 2, CARD[((j % 5) + 5) % 5], 2); }
    ctx.restore(); };

  /* ---- a clock waveform; a bright dot traces it at one period per tick ---- */
  const clockWave = (ctx, x, y, w, h, per) => { ctx.strokeStyle = ORG; ctx.lineWidth = 3; ctx.lineJoin = 'miter'; ctx.beginPath(); ctx.moveTo(x, y + h);
    for (let px = x; px < x + w; px += per) { const a = Math.min(px + per / 2, x + w), b = Math.min(px + per, x + w); ctx.lineTo(px, y + h); ctx.lineTo(px, y); ctx.lineTo(a, y); ctx.lineTo(a, y + h); ctx.lineTo(b, y + h); } ctx.stroke();
    const f = (now() / TICK) % 1, n = Math.max(1, Math.floor(w / per)), q = ((now() / TICK) % n) * per, px = x + q, hi = (q % per) < per / 2;
    circ(ctx, px, hi ? y : y + h, 6, '#ffd27a', ORG, 2); return f; };

  /* ---- four-option boxes that shrink (20 → 17 px) and then wrap onto two lines, so every language fits ---- */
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

  /* ---- round pictures ---- */
  // R1: memory holding the program, its bus, and a core with three unnamed steps ('?'); the clock runs, data passes both ways on the bus
  const r1 = ctx => { const t = now();
    box(ctx, 34, 160, 104, 290, '#e9edf5', DARK, 10, 2); word(ctx, T('memory'), 86, 148, SOFT, 15, 120, 'center');
    for (let k = 0; k < 6; k++) { const yy = 176 + k * 44; box(ctx, 50, yy, 72, 30, '#fff', CARD[k % 5], 5, 2.5); for (let q = 0; q < 2; q++) line(ctx, 57, yy + 10 + q * 10, 57 + (q ? 40 : 56), yy + 10 + q * 10, CARD[k % 5], 2); }
    line(ctx, 138, 292, 182, 292, WIRE, 3); line(ctx, 138, 316, 182, 316, WIRE, 3);
    stream(ctx, 138, 292, 182, 292, '#3a8dde', 22, 30); stream(ctx, 182, 316, 138, 316, '#3a8dde', 22, 30);
    box(ctx, 182, 168, 306, 280, '#f6f7fb', DARK, 14, 2.5); word(ctx, T('core'), 198, 196, SOFT, 16, 140);
    const g = 0.5 + 0.5 * Math.sin(t * 1.2);   // all three boxes breathe together, the same for each
    for (let i = 0; i < 3; i++) { const bx = 200 + i * 98; box(ctx, bx, 228, 80, 76, 'rgba(123,92,255,' + (0.08 + 0.08 * g).toFixed(3) + ')', VIO, 10, 2.5); txt(ctx, '?', bx + 40, 276, VIO, 30, 'center');
      if (i < 2) arrow(ctx, bx + 82, 266, bx + 96, 266, '#8a8fa8', 2.5); }
    clockWave(ctx, 204, 352, 260, 34, 52); word(ctx, T('clock'), 204, 420, SOFT, 15, 200); };

  // R2: the die, a clock waveform with one period marked T, a 0–1 ns ruler whose bar follows the slider, and the pipeline
  const r2 = (ctx, v) => { die(ctx, 60, 150, 190);
    word(ctx, T('clock'), 320, 142, SOFT, 15, 200); clockWave(ctx, 320, 166, 350, 46, 116);
    line(ctx, 320, 236, 436, 236, DARK, 2); line(ctx, 320, 229, 320, 243, DARK, 2); line(ctx, 436, 229, 436, 243, DARK, 2); txt(ctx, 'T', 378, 258, DARK, 17, 'center');
    const x0 = 320, w = 340, y = 330; line(ctx, x0, y, x0 + w, y, DARK, 2.5);
    for (let k = 0; k <= 20; k++) line(ctx, x0 + k * w / 20, y - (k % 10 ? 4 : k % 5 ? 7 : 10), x0 + k * w / 20, y + (k % 10 ? 4 : 10), DARK, 1.5);
    ['0', '0.5', '1 ns'].forEach((s, i) => txt(ctx, s, x0 + i * w / 2, y + 30, SOFT, 14, 'center'));
    const L = clamp(v, 0, 1) * w; if (L > 1) box(ctx, x0, y - 40, L, 20, 'rgba(123,92,255,.25)', VIO, 3, 2);
    pipeline(ctx, 60, 404, 118, 56, ['fetch', 'decode', 'execute'], { gap:56 });
    data(ctx, ['f = 3 GHz', '1 GHz = 10⁹ Hz', '1 ns = 10⁻⁹ s']); };

  // R3: a pulse of light running along a 0–50 cm ruler (its own steady loop, not tied to the clock); the flag follows the slider
  const r3 = (ctx, v) => { const t = now(), x0 = 70, w = 600, y = 330, px = w / 50;
    word(ctx, T('clock'), x0, 142, SOFT, 15, 200); clockWave(ctx, x0, 158, 400, 34, 80);
    line(ctx, x0, 262, x0 + w, 262, 'rgba(255,190,60,.35)', 6);
    const f = (t / 4.5) % 1, hx = x0 + f * w;
    for (let k = 0; k < 8; k++) { const xx = hx - k * 9; if (xx >= x0) dot(ctx, xx, 262, 'rgba(255,170,30,' + (0.9 - k * 0.11).toFixed(2) + ')', 8 - k * 0.7); }
    circ(ctx, hx, 262, 13, 'rgba(255,220,120,.35)');
    line(ctx, x0, y, x0 + w, y, DARK, 2.5);
    for (let k = 0; k <= 50; k++) line(ctx, x0 + k * px, y - (k % 10 ? (k % 5 ? 4 : 7) : 11), x0 + k * px, y + (k % 10 ? 4 : 11), DARK, 1.5);
    for (let k = 0; k <= 50; k += 10) txt(ctx, k === 50 ? '50 cm' : String(k), x0 + k * px, y + 34, SOFT, 14, 'center');
    const fx = x0 + clamp(v, 0, 50) * px; line(ctx, fx, 238, fx, y, VIO, 3); ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(fx, 226); ctx.lineTo(fx + 22, 234); ctx.lineTo(fx, 242); ctx.closePath(); ctx.fill();
    pipeline(ctx, 120, 400, 110, 50, ['fetch', 'decode', 'execute'], { gap:50 });
    data(ctx, ['c = 3 × 10⁸ m/s', 'f = 3 GHz']); };

  // R4: eight cores, each running four instruction streams, and a close-up of one core four instructions wide; the gauge follows the slider
  const r4 = (ctx, v) => { const cores = die(ctx, 52, 156, 230, { lanes:4 }), c = cores[1];
    ctx.setLineDash([5, 5]); line(ctx, c[0] + c[2], c[1], 336, 150, '#8a8fa8', 1.5); line(ctx, c[0] + c[2], c[1] + c[3], 336, 404, '#8a8fa8', 1.5); ctx.setLineDash([]);
    box(ctx, 336, 150, 344, 254, '#f6f7fb', '#8a8fa8', 12, 1.5);
    for (let r = 0; r < 4; r++) pipeline(ctx, 366, 162 + r * 58, 78, 44, r === 3 ? ['fetch', 'decode', 'execute'] : null, { gap:34, lab:18 });
    data(ctx, ['f = 3 GHz', T('4 per clock'), T('8 cores')]);
    const x0 = 712, w = 200, y = 452; box(ctx, x0, y - 30, w, 22, '#eef1f8', DARK, 4, 1.5); const L = clamp(v, 0, 200) / 200 * w; if (L > 1) box(ctx, x0, y - 30, L, 22, 'rgba(123,92,255,.45)', VIO, 4, 2);
    [0, 100, 200].forEach((k, i) => { line(ctx, x0 + i * w / 2, y - 6, x0 + i * w / 2, y + 2, DARK, 1.5); txt(ctx, String(k), x0 + i * w / 2, y + 22, SOFT, 13, 'center'); }); };

  // R5: main memory on the board, its bus to the chip (data moves the same speed both ways), and the cache beside each core
  const r5 = ctx => { const t = now();
    word(ctx, T('main memory'), 88, 146, SOFT, 15, 150, 'center');
    [40, 96].forEach(x => { box(ctx, x, 160, 44, 280, '#3e7d64', '#2c5a48', 4, 2); for (let k = 0; k < 6; k++) box(ctx, x + 8, 172 + k * 44, 28, 32, '#23262f', null, 2); for (let k = 0; k < 8; k++) { ctx.fillStyle = '#c9a64a'; ctx.fillRect(x + 4 + k * 5, 432, 3, 8); } });
    [276, 300, 324].forEach((y, i) => { line(ctx, 140, y, 224, y, WIRE, 2.5); i === 1 ? stream(ctx, 224, y, 140, y, '#3a8dde', 24, 30) : stream(ctx, 140, y, 224, y, '#3a8dde', 24, 30); });
    const cores = die(ctx, 240, 186, 230);
    tag(ctx, 'core', cores[1][0] + cores[1][2] / 2, cores[1][1] + 18, 300, 154, 'left', 90);
    tag(ctx, 'cache', cores[6][0] + cores[6][2] / 2, cores[6][1] + 8, 340, 476, 'left', 140); };

  // R6: the same chip at 1.0 V and at 1.2 V; the right one's warmth and power bar follow the slider
  const r6 = (ctx, v) => { const h0 = 0.34, h1 = clamp(h0 * v, 0, 1);
    die(ctx, 76, 168, 180, { heat:h0 }); die(ctx, 420, 168, 180, { heat:h1 });
    arrow(ctx, 296, 258, 380, 258, '#8a8fa8', 3);
    txt(ctx, '1.0 V', 166, 396, INK, 20, 'center'); txt(ctx, '1.2 V', 510, 396, INK, 20, 'center');
    const y = 440; word(ctx, 'P', 50, y + 16, SOFT, 18, 30);
    box(ctx, 76, y, 150, 22, heatCol(h0, 0.8), DARK, 4, 1.5);
    const L = clamp(v, 0, 2) * 150; if (L > 1) box(ctx, 420, y, Math.min(L, 260), 22, heatCol(h1, 0.8), DARK, 4, 1.5);
    data(ctx, ['P ∝ V² × f', 'f = 3 GHz']); };

  // R7: side view: board, package, die, heat spreader, finned heat sink and a fan; heat rises from the die and leaves with the air
  const r7 = ctx => { const t = now();
    box(ctx, 36, 432, 452, 18, '#3e7d64', '#2c5a48', 3, 1.5);
    box(ctx, 180, 414, 164, 18, SUB, null, 2); box(ctx, 236, 404, 52, 10, '#9aa6c2', null, 1);
    box(ctx, 168, 386, 188, 18, '#b9bfcc', DARK, 3, 1.5);
    box(ctx, 96, 362, 332, 24, '#a7adbd', DARK, 3, 1.5);
    for (let k = 0; k < 14; k++) { const x = 102 + k * 23.2; ctx.fillStyle = '#c3c8d4'; ctx.fillRect(x, 226, 9, 136); ctx.strokeStyle = '#8a8fa8'; ctx.lineWidth = 1; ctx.strokeRect(x, 226, 9, 136); }
    // heat: warm dots rise from the die, spread out through the fins and leave sideways with the air
    for (let k = 0; k < 18; k++) { const f = (t / 3.2 + k / 18) % 1, side = k % 2 ? 1 : -1, sp = ((k * 7) % 9) / 9;
      const xx = 262 + side * (f < 0.35 ? f / 0.35 * 30 * sp : 30 * sp + (f - 0.35) / 0.65 * (110 + 70 * sp)), yy = 402 - (f < 0.35 ? f / 0.35 * 60 : 60 + (f - 0.35) / 0.65 * 150);
      dot(ctx, xx, yy, heatCol(1 - f * 0.7, 0.85 - f * 0.6), 4.2 - f * 2); }
    // the fan, seen edge-on: blades sweep round
    box(ctx, 126, 168, 272, 50, '#dfe3ec', DARK, 8, 2); circ(ctx, 262, 193, 9, DARK);
    for (let k = 0; k < 5; k++) { const a = t * 2.4 + k * TAU / 5, bx = 262 + 108 * Math.cos(a), wdt = 4 + 16 * Math.abs(Math.sin(a)); if (Math.sin(a) > -0.2) { ctx.fillStyle = 'rgba(93,100,117,' + (0.5 + 0.4 * Math.sin(a)).toFixed(2) + ')'; ctx.fillRect(bx - wdt / 2, 174, wdt, 38); } }
    tag(ctx, 'fan', 392, 180, 418, 158, 'left', 80); tag(ctx, 'heat sink', 424, 300, 440, 334, 'left', 70); tag(ctx, 'chip', 262, 410, 300, 482, 'left', 120);
    txt(ctx, '≈ 1 cm²', 160, 482, SOFT, 15, 'center'); line(ctx, 200, 476, 236, 412, '#8a8fa8', 1.2); };

  // R8: chip transistor counts every 2 years: year 0 given, years 2 and 4 unknown, year 6 follows the slider; a die fills with transistors
  const TW = (() => { const a = []; for (let k = 0; k < 256; k++) a.push([(k * 0.618) % 1 * TAU, 2.5 + ((k * 37) % 23) / 10]); return a; })();
  const r8 = (ctx, v) => { const t = now(), ox = 110, oy = 456, py = 14.5, val = clamp(v, 0, 20);
    line(ctx, ox, oy, 640, oy, DARK, 2.5); line(ctx, ox, oy, ox, oy - 20 * py - 8, DARK, 2.5);
    for (let k = 0; k <= 20; k += 5) { if (k) { ctx.setLineDash([4, 5]); line(ctx, ox, oy - k * py, 640, oy - k * py, '#d5d9e4', 1.5); ctx.setLineDash([]); } txt(ctx, String(k), ox - 10, oy - k * py + 5, SOFT, 14, 'right'); }
    word(ctx, T('billions of transistors'), ox - 46, 140, SOFT, 14, 300);
    const xs = [190, 310, 430, 550], bw = 70;
    [0, 2, 4, 6].forEach((yr, i) => txt(ctx, String(yr), xs[i], oy + 24, INK, 16, 'center')); word(ctx, T('years'), 640, oy + 24, SOFT, 14, 60, 'right');
    box(ctx, xs[0] - bw / 2, oy - 1 * py, bw, 1 * py, BLU, null, 2);
    [1, 2].forEach(i => { ctx.setLineDash([5, 4]); ctx.strokeStyle = '#9aa0b5'; ctx.lineWidth = 2; ctx.strokeRect(xs[i] - bw / 2, oy - 40, bw, 40); ctx.setLineDash([]); txt(ctx, '?', xs[i], oy - 13, '#9aa0b5', 20, 'center'); });
    if (val > 0.05) box(ctx, xs[3] - bw / 2, oy - val * py, bw, val * py, 'rgba(123,92,255,.45)', VIO, 2, 2);
    // a die whose 16 × 16 cells fill in proportion to the slider; lit cells twinkle slowly
    const dx = 756, dy = 290, s = 128, c = s / 16, lit = Math.round(val / 20 * 256);
    box(ctx, dx - 10, dy - 10, s + 20, s + 20, SUB, '#272c3a', 8, 2); box(ctx, dx, dy, s, s, SIL, null, 2);
    for (let k = 0; k < 256; k++) { const i = (k * 97) % 256, cx = dx + (i % 16) * c, cy = dy + Math.floor(i / 16) * c;
      const tw = Math.sin(t * 0.8 * TW[k][1] / 2.5 + TW[k][0]); ctx.fillStyle = k < lit ? 'rgba(255,214,120,' + (0.55 + 0.35 * tw).toFixed(3) + ')' : 'rgba(255,255,255,' + (0.09 + 0.05 * tw).toFixed(3) + ')'; ctx.fillRect(cx + 1, cy + 1, c - 2, c - 2); }
    word(ctx, T('chip'), dx + s / 2, dy + s + 34, SOFT, 15, 160, 'center'); };

  /* ================= H139 · Inside a processor ================= */
  G('w-chip')('H139', 'hscpu', '🧠', 'Inside a Processor', 'Fetch–Decode–Execute: throughput = f × IPC × cores, P ∝ V²f',
    'A processor runs a program by working through its instructions, repeating the same few simple steps for each one. A <b>clock</b> sets the pace: at a frequency f each tick lasts <b>T = 1 ÷ f</b>, and each step of the work takes a tick. Modern chips work on several instructions at once, so their best <b>throughput</b> is <b>clock × instructions per clock × cores</b>. The power a chip turns into heat grows as <b>P ∝ V² × f</b>, so a small rise in voltage costs a lot of extra heat. In short, a processor repeats <b>fetch–decode–execute</b> billions of times a second; throughput = clock × instructions per clock × cores; power grows with voltage² × frequency. A small fast <b>cache</b> beside each core holds the data in use, because main memory takes about 100 times longer to answer. In one tick even light covers only a few centimetres, one reason chips are small. For decades the number of transistors on a chip <b>doubled about every 2 years</b> (Moore\'s law), and all of that switching must leave as heat through a <b>heat sink</b> and fan. The same ideas run the processors in phones, laptops, game consoles and data centres.',
    'T = 1 ÷ f      throughput = f × IPC × cores      d = c × T = c ÷ f      P ∝ V² × f      N = N₀ × 2^(years ÷ 2)',
    'GHz means 10⁹ ticks per second: T = 1 ÷ f gives seconds, and × 10⁹ turns them into ns. Multiply clock, instructions per clock and cores for throughput. For power at the same clock, square the voltage ratio. For doubling, first count how many 2-year steps there are.',
    'Open the task manager or system monitor on a computer and start a video or a game: watch the clock speed and the load on each core change. Feel where a laptop gets warm under load and find its fan vents; on a phone, notice that heavy games warm it more than reading does.',
    [ chp('Three steps', 'For every instruction in a program, a processor must <b>execute</b> it (do the work), <b>fetch</b> it (copy it in from memory) and <b>decode</b> it (work out what its bits mean). In which order do these three steps happen?', ['Decode → fetch → execute', 'Execute → fetch → decode', 'Fetch → decode → execute', 'Fetch → execute → decode'], 3,
        'The instruction must first be fetched from memory, then decoded to find which operation and data it needs, and only then executed. Then the next one is fetched: at 3 GHz the cycle repeats billions of times a second.', r1),
      pic('One clock tick', 'The processor\'s clock runs at <b>3 GHz</b>: 3 billion ticks every second. How long is <b>one clock cycle</b>, in nanoseconds (1 ns = 10⁻⁹ s)? Round to 2 decimal places.', 0.33, [0, 1, 0.01, 'cycle time (ns)'],
        'T = 1 ÷ f = 1 ÷ (3 × 10⁹ Hz) ≈ 0.333 × 10⁻⁹ s ≈ 0.33 ns. In that third of a billionth of a second, every stage of the pipeline does one step.', r2),
      pic('Light in one tick', 'Light travels at <b>3 × 10⁸ m/s</b>. How far does it get during <b>one clock cycle</b> of a <b>3 GHz</b> processor? Give the distance in cm.', 10, [0, 50, 1, 'light distance (cm)'],
        'd = c × T = c ÷ f = (3 × 10⁸) ÷ (3 × 10⁹) = 0.1 m = 10 cm. Signals in a chip\'s wires are slower than light, so within one tick a signal crosses only a few centimetres: one reason chips are kept small.', r3),
      pic('Instructions per second', 'A processor runs at <b>3 GHz</b>. Each of its <b>8 cores</b> can finish up to <b>4 instructions</b> in every clock cycle. Set the most instructions it can finish per second, in billions.', 96, [0, 200, 1, 'billions per second'],
        'Throughput = clock × instructions per clock × cores = 3 × 10⁹ × 4 × 8 = 96 × 10⁹, so at best 96 billion instructions per second. Real programs get less, because instructions often wait for data.', r4),
      chp('Why a cache?', 'Each core has a small, fast <b>cache</b> memory right beside it on the chip, even though the computer has plenty of <b>main memory</b> on the board nearby. Why is the cache there?', ['It keeps files when power is off', 'Main memory is ~100× slower', 'It makes the clock tick faster', 'It cools the cores between tasks'], 2,
        'Data from main memory takes about 100 ns to arrive, roughly 100 times longer than from the cache (about 1 ns); at 3 GHz that is about 300 clock cycles of waiting. The cache keeps copies of the data in use right next to the core.', r5),
      pic('More voltage', 'A chip\'s switching power grows as <b>P ∝ V² × f</b>. Its supply is raised from <b>1.0 V</b> to <b>1.2 V</b>, with the clock frequency kept the same. By what factor does the power grow?', 1.44, [1, 2, 0.01, 'power factor (×)'],
        'With f the same, P ∝ V², so the factor is (1.2 ÷ 1.0)² = 1.2² = 1.44: 44 % more power and heat for 20 % more voltage. That is why phones and laptops lower their voltage when they are not busy.', r6),
      chp('Heat sink and fan', 'A desktop processor turns about <b>100 W</b> into heat in a piece of silicon of only about <b>1 cm²</b>. Why does it sit under a large metal <b>heat sink</b> with a fan?', ['To store the heat until the chip is off', 'To keep dust and light off the chip', 'To lower the voltage that the chip needs', 'To spread dense heat over a large area'], 4,
        '100 W from 1 cm² is 100 W/cm², about ten times what a kitchen hotplate gives off per cm². The fins spread the heat over a much larger area and the fan carries it away in moving air, keeping the chip below about 100 °C.', r7),
      pic('Doubling transistors', 'The number of transistors on the biggest chips has roughly <b>doubled every 2 years</b>. A chip design starts with <b>1 billion</b> transistors. About how many billion would a chip have <b>6 years</b> later?', 8, [0, 20, 1, 'transistors (billions)'],
        '6 years is 6 ÷ 2 = 3 doublings: 1 → 2 → 4 → 8, so 1 × 2³ = 8 billion. Adding instead of doubling (1 + 3 = 4) misses that each doubling builds on the one before.', r8) ]);
})();
