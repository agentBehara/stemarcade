/* ================= HIGH SCHOOL · Real world · The QR code decoder (syllabus topic H141) =================
   Original, unbranded drawings of QR codes. Every code drawn here is a MADE-UP pattern: real-looking finder squares,
   timing lines and an alignment square, but seeded random modules and blank (all-light) format bits, which are more
   than 3 bit errors away from every valid format word, so no phone can decode it. Nothing here leads to any link.
   Eight rounds (four sliders, four four-way choices): modules = n × n, n = 17 + 4 × version, data bits = bytes × 8,
   why three finder squares, the letter A as 8 bits, error-correction levels and a covered middle, module width from
   the printed width and the quiet zone, and why a QR code stores more than a barcode. Placed in Real World → Technology.
   Motion rules: a scanner band sweeps up and down over the code on a fixed loop of the shared clock, lighting the row
   it reads; in round 3 a marker slides along the byte strip, in round 4 the phone view sways gently, in round 5 a dot
   follows the zigzag reading order. All of it is the same for every slider value and every option. Slider-driven parts
   only draw the student's own value (hundred-blocks, grid size, bit bar, magnified module). Nothing stops, lines up or
   changes colour at the correct value. Complete at time 0. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Technology · QR Codes';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const DARKM = '#1f2333', EDGE = '#8a8fa8', SCAN = 'rgba(80,165,255,.22)', LASER = 'rgba(226,64,64,.85)';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 2) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(10, L * 0.5);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const both = (ctx, x0, y0, x1, y1, col) => { arrow(ctx, x0, y0, x1, y1, col); arrow(ctx, x1, y1, x0, y0, col); };
  const data = (ctx, list, x, y, col = VIO, size = 19) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, size));
  // a part label with a thin leader line; long labels (in any language) wrap onto a second line inside maxW
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 120) => { line(ctx, px, py, lx + (side === 'r' ? -4 : 4), ly - 5, EDGE, 1.5); dot(ctx, px, py, EDGE, 3);
    const s = T(key); ctx.save(); ctx.font = FONT(14); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); ctx.restore();
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 16, '#4a4f63', 14, side === 'r' ? 'left' : 'right')); };

  /* ---- a made-up code pattern of n × n modules (cached; one Path2D fill per frame) ----
     finders (7 × 7 rings) in three corners with light separators, timing lines on row and column 6, one alignment
     square for sizes 25+, a dark module beside the lower-left finder, ALL-LIGHT format bits, random data elsewhere. */
  const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const CACHE = {};
  const pattern = n => { if (CACHE[n]) return CACHE[n];
    const g = new Uint8Array(n * n), fn = new Uint8Array(n * n), R = rng(n * 7919 + 13), set = (r, c, v) => { if (r >= 0 && c >= 0 && r < n && c < n) { g[r * n + c] = v; fn[r * n + c] = 1; } };
    if (n >= 15) {
      [[0, 0], [0, n - 7], [n - 7, 0]].forEach(([r0, c0]) => { for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) { const d = Math.max(Math.abs(r - 3), Math.abs(c - 3)); set(r0 + r, c0 + c, d === 3 || d <= 1 ? 1 : 0); } });
      for (let i = 8; i < n - 8; i++) { set(6, i, i % 2 ? 0 : 1); set(i, 6, i % 2 ? 0 : 1); }
      for (let i = 0; i <= 8; i++) if (i !== 6) { set(8, i, 0); set(i, 8, 0); }            // format bits: left blank on purpose
      for (let i = 0; i < 8; i++) { set(8, n - 1 - i, 0); set(n - 1 - i, 8, 0); }
      set(n - 8, 8, 1);
      if (n >= 25) { const a = n - 7; for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) { const d = Math.max(Math.abs(r), Math.abs(c)); set(a + r, a + c, d === 1 ? 0 : 1); } } }
    const path = typeof Path2D === 'function' ? new Path2D() : null;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const k = r * n + c; if (!fn[k]) g[k] = R() < 0.5 ? 1 : 0; if (g[k] && path) path.rect(c, r, 1, 1); }
    return (CACHE[n] = { g, path }); };
  // scanner band: sweeps down and up over the box on a 6 s loop, a soft band around a thin red line
  const scan = (ctx, x, y, w, h) => { const p = (1 - Math.cos(now() * TAU / 6)) / 2, yy = y + 6 + p * (h - 12);
    ctx.fillStyle = SCAN; ctx.fillRect(x, yy - 9, w, 18); line(ctx, x - 6, yy, x + w + 6, yy, LASER, 2); };
  // draw the code with its top-left module at (x, y), m px per module; q = quiet-zone width in modules
  const code = (ctx, x, y, m, n, o = {}) => { const q = o.q != null ? o.q : 1;
    ctx.fillStyle = '#fff'; ctx.fillRect(x - q * m, y - q * m, (n + 2 * q) * m, (n + 2 * q) * m);
    if (o.edge !== false) { ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 1.5; ctx.strokeRect(x - q * m, y - q * m, (n + 2 * q) * m, (n + 2 * q) * m); }
    const P = pattern(n); ctx.save(); ctx.translate(x, y); ctx.scale(m, m); ctx.fillStyle = DARKM;
    if (P.path) ctx.fill(P.path); else for (let k = 0; k < n * n; k++) if (P.g[k]) ctx.fillRect(k % n, Math.floor(k / n), 1, 1);
    ctx.restore(); if (o.scan !== false) scan(ctx, x - q * m, y - q * m, (n + 2 * q) * m, (n + 2 * q) * m); };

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
  // R1: a version 1 code, 21 modules a side, and the student's count shown as hundred-blocks (10 × 10 cells each)
  const r1 = (ctx, v) => { const X = 50, Y = 150, M = 14, N = 21; code(ctx, X, Y, M, N);
    both(ctx, X, Y - 22, X + N * M, Y - 22, SOFT); txt(ctx, '21', X + N * M / 2, Y - 28, SOFT, 16, 'center');
    both(ctx, X - 26, Y, X - 26, Y + N * M, SOFT); txt(ctx, '21', X - 30, Y + N * M / 2 + 6, SOFT, 16, 'right');
    tag(ctx, 'finder square', X + 6 * M + 2, Y + 3.5 * M, 392, 176, 'r'); tag(ctx, 'module', X + 15.5 * M, Y + 9.5 * M, 392, 232, 'r');
    const n = cl(Math.round(v), 0, 800), cs = 6, B = 10 * cs, full = Math.floor(n / 100), rem = n % 100;
    for (let i = 0; i < 8; i++) { const bx = 410 + (i % 4) * (B + 16), by = 300 + Math.floor(i / 4) * (B + 20);
      ctx.fillStyle = 'rgba(123,92,255,.55)';
      if (i < full) ctx.fillRect(bx, by, B, B);
      else if (i === full && rem) { const cols = Math.floor(rem / 10), extra = rem % 10; ctx.fillRect(bx, by, cols * cs, B); if (extra) ctx.fillRect(bx + cols * cs, by, cs, extra * cs); }
      ctx.strokeStyle = 'rgba(90,96,120,.35)'; ctx.lineWidth = 1; ctx.beginPath(); for (let k = 1; k < 10; k++) { ctx.moveTo(bx + k * cs, by); ctx.lineTo(bx + k * cs, by + B); ctx.moveTo(bx, by + k * cs); ctx.lineTo(bx + B, by + k * cs); } ctx.stroke();
      ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 1.5; ctx.strokeRect(bx, by, B, B); }
    txt(ctx, '■ = 1', 410, 470, SOFT, 15); };
  // R2: a made-up grid with as many modules a side as the slider says, in a fixed frame
  const r2 = (ctx, v) => { const X = 60, Y = 140, S = 330, n = cl(Math.round(v), 0, 60);
    ctx.fillStyle = '#fff'; ctx.fillRect(X - 8, Y - 8, S + 16, S + 16); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 1.5; ctx.strokeRect(X - 8, Y - 8, S + 16, S + 16);
    if (n > 0) code(ctx, X, Y, S / n, n, { q:0, edge:false, scan:false });
    scan(ctx, X - 8, Y - 8, S + 16, S + 16);
    data(ctx, [T('version') + ' 1 → 21 × 21', T('version') + ' 2 → 25 × 25', T('version') + ' 3 → 29 × 29'], 430, 250);
    txt(ctx, 'n = 17 + 4 × v', 430, 360, ORG, 20); };
  // R3: the code, its data cut into a strip of 19 bytes, one byte opened into 8 bits, and the student's bit count as a bar
  const BYTE = [1, 0, 1, 1, 0, 0, 1, 0];
  const r3 = (ctx, v) => { const t = now(), X = 40, Y = 150, M = 11; code(ctx, X, Y, M, 21);
    const sx = 300, sy = 210, bw = 26, gap = 3;
    for (let i = 0; i < 19; i++) { ctx.fillStyle = i === 0 ? '#e6efff' : '#f4f6fb'; ctx.fillRect(sx + i * (bw + gap), sy, bw, bw); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 1.5; ctx.strokeRect(sx + i * (bw + gap), sy, bw, bw); }
    const mk = sx + ((t * 1.5) % 19) * (bw + gap) + bw / 2; ctx.fillStyle = ORG; ctx.beginPath(); ctx.moveTo(mk, sy + bw + 4); ctx.lineTo(mk - 6, sy + bw + 13); ctx.lineTo(mk + 6, sy + bw + 13); ctx.closePath(); ctx.fill();
    txt(ctx, '19', sx + 19 * (bw + gap) / 2, sy - 8, SOFT, 15, 'center');
    const ex = 420, ey = 268, cw = 36;
    line(ctx, sx, sy + bw, ex, ey, EDGE, 1.2); line(ctx, sx + bw, sy + bw, ex + 8 * cw, ey, EDGE, 1.2);
    BYTE.forEach((b, i) => { ctx.fillStyle = b ? DARKM : '#fff'; ctx.fillRect(ex + i * cw, ey, cw, cw); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 1.5; ctx.strokeRect(ex + i * cw, ey, cw, cw);
      txt(ctx, String(b), ex + i * cw + cw / 2, ey + cw + 18, SOFT, 14, 'center'); });
    txt(ctx, T('1 byte = 8 bits'), ex + 4 * cw, ey + cw + 44, VIO, 17, 'center');
    // flow of bits from the code to the strip
    for (let k = 0; k < 5; k++) { const p = (t * 0.4 + k / 5) % 1, x0 = X + 21 * M + 6, y0 = Y + 18 * M, x1 = sx - 4, y1 = sy + bw / 2;
      dot(ctx, x0 + (x1 - x0) * p + 30 * Math.sin(Math.PI * p), y0 + (y1 - y0) * p, 'rgba(123,92,255,.75)', 3.5); }
    const bx = 300, by = 430, bwid = 600, f = cl(v, 0, 300) / 300;
    ctx.fillStyle = '#f4f6fb'; ctx.fillRect(bx, by, bwid, 22); ctx.fillStyle = 'rgba(123,92,255,.6)'; ctx.fillRect(bx, by, bwid * f, 22); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 1.5; ctx.strokeRect(bx, by, bwid, 22);
    for (let k = 0; k <= 300; k += 50) { const x = bx + bwid * k / 300; line(ctx, x, by + 22, x, by + 30, SOFT, 1.5); if (k % 100 === 0) txt(ctx, String(k), x, by + 48, SOFT, 14, 'center'); } };
  // R4: a phone camera sees a tilted code; the view sways gently while the scanner band sweeps
  const r4 = ctx => { const t = now(), px = 120, py = 118, pw = 250, ph = 388;
    ctx.fillStyle = '#2f3445'; U.rr(ctx, px, py, pw, ph, 30); ctx.fill(); ctx.fillStyle = '#eef1f7'; U.rr(ctx, px + 12, py + 40, pw - 24, ph - 84, 10); ctx.fill();
    dot(ctx, px + pw / 2, py + 20, '#59607a', 6); ctx.fillStyle = '#59607a'; U.rr(ctx, px + pw / 2 - 30, py + ph - 26, 60, 8, 4); ctx.fill();
    const cx = px + pw / 2, cy = py + 40 + (ph - 84) / 2, a = 0.55 + 0.07 * Math.sin(t * 0.9), m = 6.6, h = 21 * m / 2;
    ctx.save(); ctx.beginPath(); ctx.rect(px + 12, py + 40, pw - 24, ph - 84); ctx.clip(); ctx.translate(cx, cy); ctx.rotate(a); code(ctx, -h, -h, m, 21, { q:2, scan:false }); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(px + 12, py + 40, pw - 24, ph - 84); ctx.clip(); scan(ctx, px + 12, py + 40, pw - 24, ph - 84); ctx.restore();
    // viewfinder corners
    const fx = px + 32, fy = py + 70, fw = pw - 64, fh = ph - 144; ctx.strokeStyle = '#fff'; ctx.lineWidth = 4;
    [[fx, fy, 1, 1], [fx + fw, fy, -1, 1], [fx, fy + fh, 1, -1], [fx + fw, fy + fh, -1, -1]].forEach(([x, y, sx, sy]) => { ctx.beginPath(); ctx.moveTo(x, y + sy * 22); ctx.lineTo(x, y); ctx.lineTo(x + sx * 22, y); ctx.stroke(); });
    const loc = (u, w) => [cx + (u - h) * Math.cos(a) - (w - h) * Math.sin(a), cy + (u - h) * Math.sin(a) + (w - h) * Math.cos(a)];
    const [qx, qy] = loc(3.5 * m, 3.5 * m); tag(ctx, 'finder square', qx, qy, 392, 150, 'r'); };
  // R5: one byte of the code, opened up; a dot follows the zigzag reading order through its 8 modules (left blank here)
  const PV = [128, 64, 32, 16, 8, 4, 2, 1];
  const r5 = ctx => { const t = now(), X = 40, Y = 140, M = 9; code(ctx, X, Y, M, 21);
    const bx = X + 19 * M, by = Y + 17 * M; ctx.fillStyle = '#e6efff'; ctx.fillRect(bx, by, 2 * M, 4 * M); ctx.strokeStyle = BLU; ctx.lineWidth = 2; ctx.strokeRect(bx, by, 2 * M, 4 * M);
    const zx = 330, zy = 140, z = 40; line(ctx, bx + 2 * M, by, zx, zy, EDGE, 1.2); line(ctx, bx + 2 * M, by + 4 * M, zx, zy + 4 * z, EDGE, 1.2);
    const cell = k => [1 - (k % 2), 3 - Math.floor(k / 2)];   // bit k: right column first, moving up two columns at a time
    for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { ctx.fillStyle = '#fff'; ctx.fillRect(zx + c * z, zy + r * z, z, z); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 1.5; ctx.strokeRect(zx + c * z, zy + r * z, z, z); }
    ctx.strokeStyle = 'rgba(123,92,255,.45)'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath();
    for (let k = 0; k < 8; k++) { const [c, r] = cell(k), x = zx + c * z + z / 2, y = zy + r * z + z / 2; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.setLineDash([]);
    const p = (t * 0.8) % 8, k0 = Math.floor(p), k1 = Math.min(7, k0 + 1), f = p - k0, [c0, r0] = cell(k0), [c1, r1] = cell(k1);
    const dx = zx + (c0 + (c1 - c0) * f) * z + z / 2, dy = zy + (r0 + (r1 - r0) * f) * z + z / 2; dot(ctx, dx, dy, ORG, 7);
    const sx = 40, sy = 410, sw = 54;
    PV.forEach((pv, i) => { ctx.fillStyle = '#fff'; ctx.fillRect(sx + i * sw, sy, sw, sw); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 1.5; ctx.strokeRect(sx + i * sw, sy, sw, sw);
      txt(ctx, String(pv), sx + i * sw + sw / 2, sy - 10, SOFT, 15, 'center'); });
    ctx.strokeStyle = ORG; ctx.lineWidth = 3; ctx.strokeRect(sx + k0 * sw + 2, sy + 2, sw - 4, sw - 4);
    txt(ctx, 'A = 65', 400, 345, VIO, 22, 'left'); };
  // R6: a round picture printed over the middle, hiding a fifth of the modules
  const r6 = ctx => { const X = 70, Y = 150, M = 14; code(ctx, X, Y, M, 21, { scan:false });
    const cx = X + 10.5 * M, cy = Y + 10.5 * M, R = Math.sqrt(0.2 * 441 / Math.PI) * M, t = now();
    ctx.fillStyle = '#f6c453'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill(); ctx.strokeStyle = '#d49a1c'; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5 + 0.15 * Math.sin(t * 0.6), rr = k % 2 ? R * 0.28 : R * 0.62; k ? ctx.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a)) : ctx.moveTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a)); } ctx.closePath(); ctx.fill();
    scan(ctx, X - M, Y - M, 23 * M, 23 * M); txt(ctx, '20 %', cx, Y + 21 * M + 44, ORG, 20, 'center'); };
  // R7: a printed code with its quiet zone, and the student's module width drawn on a magnified millimetre ruler
  const r7 = (ctx, v) => { const X = 50, Y = 150, M = 10, Q = 4; code(ctx, X + Q * M, Y + Q * M, M, 21, { q:Q, edge:false });
    ctx.strokeStyle = '#7d8496'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.strokeRect(X, Y, 29 * M, 29 * M); ctx.setLineDash([]);
    both(ctx, X, Y + 29 * M + 20, X + 29 * M, Y + 29 * M + 20, SOFT); txt(ctx, '2.9 cm', X + 14.5 * M, Y + 29 * M + 44, SOFT, 17, 'center');
    both(ctx, X, Y - 12, X + Q * M, Y - 12, ORG); tag(ctx, 'quiet zone', X + Q * M / 2, Y + 2 * M, X + Q * M + 14, Y - 24, 'r', 160);
    const rx = 420, ry = 440, mm = 80, s = cl(v, 0, 3) * mm;
    if (s > 0) { ctx.fillStyle = DARKM; ctx.fillRect(rx, ry - s, s, s); }
    line(ctx, rx - 6, ry, rx + 3 * mm + 6, ry, INK, 2);
    for (let k = 0; k <= 30; k++) { const x = rx + k * mm / 10; line(ctx, x, ry, x, ry + (k % 10 ? (k % 5 ? 7 : 11) : 16), INK, k % 10 ? 1 : 2); if (k % 10 === 0) txt(ctx, String(k / 10), x, ry + 34, INK, 15, 'center'); }
    txt(ctx, 'mm', rx + 3 * mm + 14, ry + 34, SOFT, 15); };
  // R8: a made-up striped barcode next to a made-up QR code; the same scanner band passes over both
  const BARS = (() => { const R = rng(4242), out = []; let x = 0; while (x < 180) { const w = 2 * (1 + Math.floor(R() * 4)), gap = 2 * (1 + Math.floor(R() * 3)); if (x + w > 180) break; out.push([x, w]); x += w + gap; } return out; })();
  const r8 = ctx => { const bx = 40, by = 160, bh = 200; ctx.fillStyle = '#fff'; ctx.fillRect(bx - 10, by - 10, 180 * 1.0 + 20, bh + 20); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 1.5; ctx.strokeRect(bx - 10, by - 10, 200, bh + 20);
    ctx.fillStyle = DARKM; BARS.forEach(([x, w]) => ctx.fillRect(bx + x, by, Math.min(w, 180 - x), bh));
    code(ctx, 270, 160, 200 / 21, 21, { scan:false }); scan(ctx, bx - 10, by - 10, 270 + 200 + 10 - (bx - 10) + 10, bh + 20);
    txt(ctx, T('barcode'), bx + 90, by + bh + 46, SOFT, 17, 'center'); txt(ctx, T('QR code'), 370, by + bh + 46, SOFT, 17, 'center'); };

  /* ================= H141 · The QR code ================= */
  G('w-tech')('H141', 'hsqr', '🔳', 'QR Code Decoder', 'QR Codes: Bits on a Grid, n = 17 + 4 × version',
    'A QR code is a square grid of small dark and light squares called <b>modules</b>, and each module is one <b>bit</b>: dark = 1, light = 0. Eight bits make one <b>byte</b>, so each letter or digit fills a small block of modules, read along a zigzag path. The grid grows with the <b>version</b> number, from the smallest version 1 up to version 40, which is 177 modules a side. A blank <b>quiet zone</b> around the code keeps it apart from the printing around it. The three big <b>finder squares</b> in the corners let the camera locate the code and orient it, so it can be read at any angle. Extra <b>error-correction codewords</b> let the code be read even when part of it is damaged: about 7 % (level L), 15 % (M), 25 % (Q) or 30 % (H) of it can be lost. Because it holds data both across and down, a QR code stores far more than a striped barcode. QR codes carry UPI and shop payments, tickets, menus and product tracking, so <b>check where a QR code leads before you pay or log in</b>: a fake sticker can be pasted over a real one.',
    'modules = n × n      n = 17 + 4 × version      bits = bytes × 8      byte place values 128, 64, 32, 16, 8, 4, 2, 1      module width = printed width ÷ (n + 2 × quiet zone)',
    'Count the modules along one side and square it for the total. A byte is 8 bits, with place values 128, 64, 32, 16, 8, 4, 2, 1. For the printed size, add the quiet zone on both sides before dividing, and change cm into mm (× 10).',
    'On squared paper draw a 21 × 21 grid, add the three finder squares, and shade the first letter of your name in binary (A = 65 = 01000001) as a block of 8 modules. Then look at a QR code on a packet or poster, count how many modules wide it is, and use n = 17 + 4 × version to find its version.',
    [ pic('Count the modules', 'The smallest QR code, <b>version 1</b>, is a square of <b>21 × 21</b> modules (the small dark or light squares). How many modules does it have in all?', 441, [0, 800, 1, 'number of modules'],
        '21 × 21 = 441 modules, and each one is a single bit. Not all of them carry the message: some form the finder squares, the timing lines and the format bits.', r1),
      pic('Bigger versions', 'Each new version adds <b>4</b> modules to the side: <b>n = 17 + 4 × version</b>, so version 1 is 17 + 4 = 21 modules a side. How many modules a side does a <b>version 5</b> code have?', 37, [0, 60, 1, 'modules a side'],
        'n = 17 + 4 × 5 = 17 + 20 = 37, so a version 5 code is 37 × 37 = 1369 modules. The largest, version 40, is 17 + 160 = 177 modules a side.', r2),
      pic('Bytes into bits', 'A version 1 code at error-correction level <b>L</b> holds <b>19</b> bytes of data, and <b>1 byte = 8 bits</b>. How many data bits is that?', 152, [0, 300, 1, 'data bits'],
        '19 × 8 = 152 data bits. The code also carries 7 error-correction bytes, so 26 bytes = 208 modules hold codewords; the other 233 of the 441 modules are the finder squares, timing lines and format bits.', r3),
      chp('Three big squares', 'Every QR code has three big <b>finder squares</b>, in three of its four corners. A phone camera may see the code tilted, sideways or upside down. What are the finder squares for?',
        ['To hold the web address stored in the code', 'To find the code and which way is up', 'To show the error-correction level used', 'To make the printed code look balanced'], 2,
        'Each finder square is a ring pattern (dark, light, dark centre) that looks the same from any direction, so the camera can spot it quickly. Three of them show where the code is, and the empty fourth corner tells which way up it is, so the code can be read at any angle.', r4),
      chp('A letter in bits', 'In byte mode each letter is stored as a number: <b>A = 65</b>. The 8 modules of one byte have place values <b>128, 64, 32, 16, 8, 4, 2, 1</b>, and a dark module means 1. Which 8 bits store A?',
        ['01000010', '10000010', '00100001', '01000001'], 4,
        '65 = 64 + 1, so only the 64 and the 1 places hold a 1: 01000001. The others are 01000010 = 66 (the letter B), 10000010 = 130 and 00100001 = 33.', r5),
      chp('Covered middle', 'A café prints a round picture over the middle of its QR code, hiding <b>20 %</b> of the modules. The error-correction levels can rebuild about <b>7 %</b> (L), <b>15 %</b> (M), <b>25 %</b> (Q) or <b>30 %</b> (H) of a code. Which levels can still be read?',
        ['Only levels L and M', 'Only levels Q and H', 'Only level H', 'All four levels: L, M, Q, H'], 2,
        'A level can rebuild the code only if it copes with more than the 20 % that is hidden: Q (25 %) and H (30 %) can, but L (7 %) and M (15 %) cannot. The price of a higher level is more error-correction codewords, so the same message needs a bigger code.', r6),
      pic('Module size', 'A version 1 code (<b>21</b> modules wide) is printed <b>2.9 cm</b> wide in total, including a blank <b>quiet zone</b> 4 modules wide on each side. How wide is one module, in mm?', 1, [0, 3, 0.1, 'module width (mm)'],
        'Total width = 21 + 4 + 4 = 29 modules, and 2.9 cm = 29 mm, so each module is 29 ÷ 29 = 1 mm. Forgetting the quiet zone gives 29 ÷ 21 ≈ 1.4 mm, which is too big.', r7),
      chp('Barcode or QR code?', 'A striped barcode on a packet holds a number of <b>13</b> digits, while a QR code of about the same size can hold a few hundred letters. Why can the QR code store so much more?',
        ['Its dark squares are printed in colour', 'Its lines are thinner than a barcode\'s', 'It stores data both across and down', 'Its finder squares hold extra data'], 3,
        'A barcode stores data only across: each stripe is the same all the way down, so its height adds nothing. A QR code is a grid, so every module in every row and column is a separate bit: data in two directions (2D) instead of one.', r8) ]);
})();
