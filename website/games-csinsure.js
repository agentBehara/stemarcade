/* ================= HIGH SCHOOL · Real world · Career Case File: the insurance desk (syllabus topic H145) =================
   Original drawings, kept calm and simple: a patchwork of 1000 small farm fields, a pool of coins filling from the
   premiums, a pricing column, a claim form with a pen, a group of 1000 squares beside a small life table, two cars on
   two lanes with their claim-chance grids, four neutral factor cards, and a rain gauge beside a field under a cloud.
   Eight rounds (case-file format): the fair premium, the loading, why a big pool is predictable (choice), a payout with
   a deductible and a share, a one-year death chance from a life table, the extra expected cost of a riskier driver,
   which pricing factor is widely seen as fair (choice), and a weather-index payout.
   No picture marks an answer: slider bars and coin piles grow with the slider only, with no target line, and the
   motion (coins, pen, cars, rain, a sweeping year marker) runs from the round's given data.
   Money is in neutral "units". Placed in Real World → Money & Markets. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Career Case Files · Insurance Desk';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4f5568', LAB = '#4a4f63', PAPER = '#fffdf6', GOLD = '#ecc04a', GOLDD = '#b3861d',
    F1 = '#b4d79a', F2 = '#9cc985', F3 = '#cfe0a0', WATER = 'rgba(110,165,225,.6)', SKY = '#eef4fb';
  const fr = x => x - Math.floor(x), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = n => '800 ' + n + 'px "Nunito", "Noto Sans", sans-serif';
  const wid = (ctx, s, size) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const fitSize = (ctx, s, maxW, hi, lo) => { let size = hi; while (size > lo && wid(ctx, s, size) > maxW) size--; return size; };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const box = (ctx, x, y, w, h, fill, stroke, r = 10, lw = 2) => { U.rr(ctx, x, y, w, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const dash = (ctx, x0, y0, x1, y1, col, lw = 2, d = [6, 5]) => { ctx.setLineDash(d); line(ctx, x0, y0, x1, y1, col, lw); ctx.setLineDash([]); };
  // a translated label that shrinks to fit maxW, then wraps onto two lines (the first line sits at y, the second below)
  const lab = (ctx, key, x, y, maxW = 200, col = LAB, hi = 15, align = 'left') => { const s = T(key), size = fitSize(ctx, s, maxW, hi, 12);
    if (wid(ctx, s, size) <= maxW || !s.includes(' ')) { txt(ctx, s, x, y, col, wid(ctx, s, size) <= maxW ? size : fitSize(ctx, s, maxW, 12, 8), align); return 1; }
    const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m = Math.max(wid(ctx, w.slice(0, j).join(' '), 13), wid(ctx, w.slice(j).join(' '), 13)); if (m < bw) { bw = m; best = j; } }
    const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, maxW, 14, 9), fitSize(ctx, b, maxW, 14, 9));
    txt(ctx, a, x, y, col, sz, align); txt(ctx, b, x, y + sz + 3, col, sz, align); return 2; };
  const coin = (ctx, x, y, r = 7) => { circ(ctx, x, y, r, GOLD, GOLDD, 1.5); circ(ctx, x, y, r * 0.55, null, GOLDD, 1); };
  // the case card under the value badge: label (translated) and value per row
  const card = (ctx, rows) => { let y = 202; const hs = rows.map(([k]) => wid(ctx, T(k), 14) > 196 ? 2 : 1), h = 6 + rows.reduce((s, r, i) => s + 44 + hs[i] * 17, 0);
    box(ctx, 706, y, 216, h, PAPER, '#c9bfa6', 12, 2); y += 22;
    rows.forEach(([k, v], i) => { const n = lab(ctx, k, 718, y, 196, SOFT, 14); txt(ctx, v, 718, y + n * 17 + 16, VIO, 21);
      if (i < rows.length - 1) line(ctx, 716, y + n * 17 + 28, 912, y + n * 17 + 28, '#e4dcc6', 1.5); y += 44 + hs[i] * 17; }); };

  /* ---- shared pieces ---- */
  // a patchwork of farm fields: cols × rows small fields (one per farm) with a gentle breeze running across the crop
  const fields = (ctx, x, y, w, h, cols, rows) => { const cw = w / cols, rh = h / rows, t = now();
    for (let j = 0; j < rows; j++) { ctx.fillStyle = j % 3 === 0 ? F1 : j % 3 === 1 ? F2 : F3; ctx.fillRect(x, y + j * rh, w, rh); }
    // the breeze: a soft lighter band drifting across the fields
    const bx = x + fr(t / 7) * (w + 160) - 80; const g = ctx.createLinearGradient(bx - 70, 0, bx + 70, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,230,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = g; ctx.fillRect(bx - 70, y, 140, h); ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1; ctx.beginPath();
    for (let i = 0; i <= cols; i++) { ctx.moveTo(x + i * cw, y); ctx.lineTo(x + i * cw, y + h); }
    for (let j = 0; j <= rows; j++) { ctx.moveTo(x, y + j * rh); ctx.lineTo(x + w, y + j * rh); } ctx.stroke();
    ctx.strokeStyle = '#7da266'; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); };
  // the pool: a glass tank of coins; f (0…1) is how full it is
  const pool = (ctx, x, y, w, h, f) => { const t = now(), top = y + h - f * h;
    ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(x, y, w, h);
    if (f > 0.002) { ctx.fillStyle = '#f3d27a'; ctx.fillRect(x, top, w, y + h - top);
      ctx.save(); ctx.beginPath(); ctx.rect(x, top - 8, w, y + h - top + 8); ctx.clip();
      for (let i = 0; i < Math.floor(w / 15); i++) coin(ctx, x + 9 + i * 15, top + 1 + 2 * Math.sin(i * 1.7), 6.5); ctx.restore(); }
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - 6); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y - 6); ctx.stroke();
    // a faint glint sliding up the glass
    const gy = y + h - fr(t / 5) * h; line(ctx, x + 6, gy, x + 6, Math.max(y, gy - 24), 'rgba(255,255,255,.9)', 3); };
  // coins sliding along a path; n coins on the path, each passing in `period` seconds
  const along = (ctx, pts, n, period, r = 6) => { const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
    for (let k = 0; k < n; k++) { let s = fr(now() / period + k / n) * tot, i = 0; while (i < L.length - 1 && s > L[i]) { s -= L[i]; i++; }
      const q = L[i] ? s / L[i] : 0, a = pts[i], b = pts[i + 1]; coin(ctx, a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, r); } };

  /* ---- round pictures ---- */
  // R1: 1000 farms (40 × 25 fields) send premiums along a chute into the pool; more premium → fuller pool, more coins on the chute
  const r1 = (ctx, v) => { const f = clamp(v / 3000, 0, 1);
    fields(ctx, 30, 128, 400, 300, 40, 25); lab(ctx, '1000 farms', 30, 452, 300, LAB, 16);
    ctx.strokeStyle = '#c9bfa6'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(436, 250); ctx.lineTo(560, 300); ctx.stroke(); ctx.lineCap = 'butt';
    along(ctx, [[436, 250], [560, 300], [560, 330]], Math.round(8 * f), 3);
    pool(ctx, 470, 330, 200, 150, f); lab(ctx, 'pool', 570, 505, 190, LAB, 16, 'center');
    card(ctx, [['farmers', '1000'], ['chance of a loss', '5 %'], ['loss', '20 000'], ['expected claims', '1 000 000']]); };
  // R2: the pool pays claims and running costs; on the right the fair premium beside the premium set on the slider
  const r2 = (ctx, v) => { pool(ctx, 40, 150, 210, 200, 0.7);
    const out = (x1, n) => { ctx.strokeStyle = '#c9bfa6'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(145, 356); ctx.lineTo(x1, 420); ctx.stroke(); ctx.lineCap = 'butt';
      along(ctx, [[145, 356], [x1, 420]], n, 3, 5); };
    out(80, 5); out(220, 1);
    box(ctx, 30, 424, 110, 44, '#eef3fb', '#9db3d6'); lab(ctx, 'claims', 85, 452, 100, LAB, 15, 'center');
    box(ctx, 170, 424, 110, 44, '#f6efe2', '#cdb68b'); lab(ctx, 'costs', 225, 452, 100, LAB, 15, 'center');
    // bars: 0…3000 units over 300 px
    const base = 460, s = 0.1; line(ctx, 330, base, 650, base, SOFT, 2);
    ctx.fillStyle = '#c3c8d6'; ctx.fillRect(370, base - 1000 * s, 90, 1000 * s); lab(ctx, 'fair premium', 415, base + 24, 120, SOFT, 14, 'center');
    const hv = clamp(v, 0, 3000) * s; ctx.fillStyle = 'rgba(123,92,255,.75)'; ctx.fillRect(520, base - hv, 90, hv); lab(ctx, 'premium', 565, base + 24, 120, SOFT, 14, 'center');
    // coins dropping onto the premium bar, at a steady pace
    for (let k = 0; k < 2; k++) { const p = fr(now() / 2.4 + k / 2), yy = 150 + p * Math.max(0, base - hv - 158); ctx.globalAlpha = 1 - 0.6 * p; coin(ctx, 565, yy, 7); ctx.globalAlpha = 1; }
    card(ctx, [['fair premium', '1000'], ['loading', '20 %']]); };
  // R3: one farm's yearly loss (all or nothing) above, the pool's average loss per farm below; a frame rests on each year, then glides to the next
  const ONE = [0, 0, 0, 0, 20000, 0, 0, 0, 0, 0, 0, 0], AVG = [980, 1020, 1060, 940, 1000, 1010, 970, 1040, 990, 1030, 960, 1000];
  const r3 = ctx => { const x0 = 50, w = 400, bw = w / 12, t = now(), cur = fr(t / 14.4) * 12;
    const panel = (y, h, key, data, max, col) => { box(ctx, 26, y - 34, 480, h + 70, '#fff', '#d5d8e3', 12); lab(ctx, key, 40, y - 12, 440, LAB, 15);
      line(ctx, x0, y + h, x0 + w, y + h, SOFT, 2);
      data.forEach((d, i) => { const hh = d / max * h; ctx.fillStyle = col; ctx.fillRect(x0 + i * bw + 5, y + h - hh, bw - 10, hh); });
      const ci = Math.min(11, Math.floor(cur) + Math.min(1, Math.max(0, (fr(cur) - 0.6) / 0.4))); ctx.strokeStyle = 'rgba(60,65,90,.55)'; ctx.lineWidth = 2; ctx.strokeRect(x0 + ci * bw + 2, y - 2, bw - 4, h + 4);
      const ey = y + h - 1000 / max * h; dash(ctx, x0, ey, x0 + w, ey, ORG, 2); txt(ctx, '1000', x0 + w + 4, ey + 5, ORG, 13);
 };
    panel(150, 110, 'one farm: loss each year', ONE, 20000, '#e0915a');
    panel(345, 110, 'whole pool: average loss per farm', AVG, 1500, '#5fa0d8');
    txt(ctx, T('year') + ' →', 470, 480, SOFT, 14, 'right'); };
  // R4: the claim form with a pen writing; on the right the loss bar (deductible shaded) and the payout bar set on the slider
  const r4 = (ctx, v) => { const t = now();
    box(ctx, 34, 124, 290, 350, PAPER, '#c9bfa6', 8, 2); ctx.fillStyle = '#e9e2cf'; ctx.fillRect(36, 126, 286, 40); lab(ctx, 'claim form', 50, 153, 260, INK, 18);
    [['loss', '8000'], ['deductible', '1000'], ['paid above it', '80 %'], ['payout', '?']].forEach(([k, val], i) => { const y = 200 + i * 68;
      lab(ctx, k, 50, y, 150, SOFT, 14); line(ctx, 50, y + 30, 306, y + 30, '#d9d1bb', 1.5); txt(ctx, val, 300, y + 24, i === 3 ? SOFT : INK, 20, 'right'); });
    // the pen moves along the signature line at the bottom, and its scribble is drawn as it goes
    const p = fr(t / 5), sx = 60, sw = 150, yb = 458; ctx.strokeStyle = '#5a6bb0'; ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i <= 40 * p; i++) { const u = i / 40, x = sx + u * sw, y = yb - 6 * Math.sin(u * 22) - 3 * Math.sin(u * 7); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    const px = sx + p * sw, py = yb - 6 * Math.sin(p * 22) - 3 * Math.sin(p * 7); ctx.save(); ctx.translate(px, py); ctx.rotate(-0.7);
    ctx.fillStyle = '#3e4a7a'; ctx.fillRect(0, -4, 46, 8); ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(-10, 0); ctx.lineTo(0, 4); ctx.fill(); ctx.restore();
    // bars: 8000 units over 300 px
    const X = 360, s = 300 / 8000;
    lab(ctx, 'loss', X, 236, 300, LAB, 15); ctx.fillStyle = '#9ec3e8'; ctx.fillRect(X, 246, 8000 * s, 34);
    ctx.save(); ctx.beginPath(); ctx.rect(X, 246, 1000 * s, 34); ctx.clip(); ctx.fillStyle = '#f2d3a6'; ctx.fillRect(X, 246, 1000 * s, 34);
    ctx.strokeStyle = '#d29a4e'; ctx.lineWidth = 2; ctx.beginPath(); for (let k = -40; k < 80; k += 8) { ctx.moveTo(X + k, 282); ctx.lineTo(X + k + 36, 244); } ctx.stroke(); ctx.restore();
    ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(X, 246, 8000 * s, 34); lab(ctx, 'deductible', X, 302, 220, '#b07a32', 14);
    lab(ctx, 'payout', X, 356, 300, LAB, 15); const pw = clamp(v, 0, 8000) * s; ctx.fillStyle = 'rgba(123,92,255,.75)'; ctx.fillRect(X, 366, pw, 34);
    ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(X, 366, 8000 * s, 34);
    [0, 2000, 4000, 6000, 8000].forEach(k => { line(ctx, X + k * s, 404, X + k * s, 412, SOFT, 2); txt(ctx, String(k), X + k * s, 430, SOFT, 13, 'center'); }); };
  // R5: 1000 people aged 40 as squares; the slider greys out its share of them; the year runs from age 40 to 41
  const ORDER = (() => { const a = []; for (let i = 0; i < 1000; i++) a.push(i); let s = 7; for (let i = 999; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
  const r5 = (ctx, v) => { const x0 = 40, y0 = 150, c = 11; lab(ctx, '1000 people aged 40', x0, 140, 430, LAB, 15);
    ctx.fillStyle = '#9cc6ec'; ctx.beginPath(); for (let i = 0; i < 1000; i++) ctx.rect(x0 + (i % 40) * c, y0 + Math.floor(i / 40) * c, c - 2, c - 2); ctx.fill();
    const n = Math.round(clamp(v, 0, 2) * 10); ctx.fillStyle = '#5d6475'; ctx.beginPath();
    for (let k = 0; k < n; k++) { const i = ORDER[k]; ctx.rect(x0 + (i % 40) * c - 1, y0 + Math.floor(i / 40) * c - 1, c, c); } ctx.fill();
    // one year passing: a marker runs from the 40th to the 41st birthday and starts again
    const yb = 462, xa = 60, xb = 460, p = fr(now() / 6); line(ctx, xa, yb, xb, yb, SOFT, 3);
    [[xa, '40'], [xb, '41']].forEach(([x, s]) => { circ(ctx, x, yb, 7, '#fff', SOFT, 2); txt(ctx, s, x, yb + 30, SOFT, 15, 'center'); });
    for (let m = 1; m < 12; m++) line(ctx, xa + (xb - xa) * m / 12, yb - 5, xa + (xb - xa) * m / 12, yb + 5, '#c3c8d6', 2);
    circ(ctx, xa + (xb - xa) * p, yb, 8, BLU); lab(ctx, 'age', 260, yb + 30, 120, SOFT, 14, 'center');
    // the life table
    box(ctx, 706, 202, 216, 150, PAPER, '#c9bfa6', 12); lab(ctx, 'life table', 718, 226, 196, INK, 16);
    lab(ctx, 'age', 722, 258, 60, SOFT, 14); lab(ctx, 'alive', 906, 258, 110, SOFT, 14, 'right'); line(ctx, 718, 266, 910, 266, '#d9d1bb', 1.5);
    txt(ctx, '40', 722, 294, INK, 19); txt(ctx, '100 000', 906, 294, VIO, 19, 'right'); txt(ctx, '41', 722, 330, INK, 19); txt(ctx, '99 700', 906, 330, VIO, 19, 'right'); };
  // R6: two cars on two lanes at the same speed, each with a 10 × 10 grid of its claim chance; the price gap bar follows the slider
  const car = (ctx, x, y, col) => { const t = now(); box(ctx, x - 34, y - 14, 68, 22, col, null, 6); box(ctx, x - 18, y - 28, 34, 16, col, null, 6);
    ctx.fillStyle = '#dbe9f7'; ctx.fillRect(x - 13, y - 25, 11, 10); ctx.fillRect(x + 1, y - 25, 11, 10);
    [x - 20, x + 20].forEach(wx => { circ(ctx, wx, y + 9, 8, '#333a48'); const a = t * 6; line(ctx, wx, y + 9, wx + 6 * Math.cos(a), y + 9 + 6 * Math.sin(a), '#aab', 2); }); };
  const grid10 = (ctx, x, y, n, col) => { ctx.fillStyle = '#e4e7ef'; ctx.beginPath(); for (let i = n; i < 100; i++) ctx.rect(x + (i % 10) * 10, y + Math.floor(i / 10) * 10, 8, 8); ctx.fill();
    ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < n; i++) ctx.rect(x + (i % 10) * 10, y + Math.floor(i / 10) * 10, 8, 8); ctx.fill(); };
  const r6 = (ctx, v) => { const t = now();
    [['A', 175, '#5f8fd6', 10], ['B', 315, '#62a87a', 4]].forEach(([nm, y, col, n], i) => {
      ctx.fillStyle = '#d6d9e2'; ctx.fillRect(30, y - 40, 420, 76); ctx.setLineDash([18, 14]); ctx.lineDashOffset = 0; line(ctx, 30, y + 22, 450, y + 22, '#fff', 3); ctx.setLineDash([]);
      txt(ctx, nm, 52, y - 10, INK, 26, 'center');
      ctx.save(); ctx.beginPath(); ctx.rect(70, y - 44, 380, 84); ctx.clip(); car(ctx, 40 + fr(t / 6 + i * 0.37) * 460, y + 4, col); ctx.restore();
      grid10(ctx, 480, y - 46, n, '#e0915a'); });
    lab(ctx, 'claim chance (each square = 1 %)', 480, 112, 210, SOFT, 13);
    // the price gap: 0…1000 units over 400 px
    const X = 50, base = 432, w = clamp(v, 0, 1000) * 0.4; lab(ctx, 'price gap', X, 410, 300, LAB, 15);
    ctx.fillStyle = 'rgba(123,92,255,.75)'; ctx.fillRect(X, base, w, 28); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(X, base, 400, 28);
    [0, 500, 1000].forEach(k => txt(ctx, String(k), X + k * 0.4, base + 50, SOFT, 13, 'center'));
    card(ctx, [['cost of a claim', '5000']]); };
  // R7: four factor cards that look alike, each bobbing gently with its own phase; none is marked
  const icon = [
    (ctx, x, y) => { box(ctx, x - 30, y - 38, 60, 76, '#fff', DARK, 4); for (let k = 0; k < 4; k++) line(ctx, x - 20, y - 22 + k * 15, x + 20, y - 22 + k * 15, '#b9bfcf', 3); circ(ctx, x + 26, y + 30, 16, '#fff', DARK, 3); circ(ctx, x + 26, y + 30, 4, DARK); },
    (ctx, x, y) => { box(ctx, x - 36, y - 32, 72, 66, '#fff', DARK, 6); ctx.fillStyle = '#e8836f'; ctx.fillRect(x - 36, y - 32, 72, 16);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) ctx.fillRect(x - 28 + c * 12, y - 8 + r * 12, 7, 7); },
    (ctx, x, y) => { [[-18, '#7f9fd8'], [18, '#d88fb4']].forEach(([dx, col]) => { circ(ctx, x + dx, y - 22, 10, col); box(ctx, x + dx - 12, y - 8, 24, 40, col, null, 8); }); },
    (ctx, x, y) => { box(ctx, x - 40, y - 30, 80, 62, '#eaf1e0', DARK, 4); line(ctx, x - 40, y + 4, x + 40, y - 10, '#c9cfdc', 5); line(ctx, x - 6, y - 30, x + 8, y + 32, '#c9cfdc', 5);
      ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(x + 8, y - 12, 11, Math.PI, 0); ctx.lineTo(x + 8, y + 10); ctx.closePath(); ctx.fill(); circ(ctx, x + 8, y - 12, 4, '#fff'); } ];
  const r7 = ctx => { const t = now();
    [[140, 205], [380, 205], [140, 385], [380, 385]].forEach(([x, y], i) => { const dy = 4 * Math.sin(t * 1.2 + i * 1.6);
      box(ctx, x - 105, y - 75 + dy, 210, 150, '#fff', '#c9cfdc', 16, 2); icon[i](ctx, x, y + dy); }); };
  // R8: a cloud drops a light rain over a field and into the gauge (level fixed by the data); coins stack up as the slider grows
  const hash = i => fr(Math.sin(i * 12.9898 + 4.1) * 43758.5453), DROPS = Array.from({ length: 22 }, (_, i) => [hash(i), hash(i + 101)]);
  const r8 = (ctx, v) => { const t = now();
    ctx.fillStyle = SKY; ctx.fillRect(26, 122, 480, 268);
    // cloud drifting slowly to and fro
    const cx = 200 + 30 * Math.sin(t * 0.4); [[0, 0, 34], [-36, 8, 26], [38, 8, 28], [-12, -18, 26], [18, -16, 24]].forEach(([dx, dy, r]) => circ(ctx, cx + dx, 158 + dy, r, '#c8cfdb'));
    ctx.strokeStyle = 'rgba(90,140,210,.8)'; ctx.lineWidth = 2; ctx.beginPath();
    DROPS.forEach(([a, b]) => { const x = cx - 60 + a * 120, y = 185 + fr(b + t * 0.45) * 200; ctx.moveTo(x, y); ctx.lineTo(x - 2, y + 9); }); ctx.stroke();
    fields(ctx, 26, 390, 480, 90, 12, 3);
    // the rain gauge: 0…400 mm over 300 px, with the 300 mm trigger line
    const gx = 400, gt = 150, gb = 450, mm = y => gb - y * 0.75;
    ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillRect(gx, gt, 50, gb - gt);
    ctx.fillStyle = WATER; ctx.beginPath(); ctx.moveTo(gx, gb); for (let x = gx; x <= gx + 50; x += 5) ctx.lineTo(x, mm(260) + 1.5 * Math.sin(x * 0.3 + t * 2)); ctx.lineTo(gx + 50, gb); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.strokeRect(gx, gt, 50, gb - gt); ctx.beginPath(); ctx.moveTo(gx - 12, gt - 14); ctx.lineTo(gx, gt); ctx.moveTo(gx + 62, gt - 14); ctx.lineTo(gx + 50, gt); ctx.stroke();
    [0, 100, 200, 300, 400].forEach(k => { line(ctx, gx - 8, mm(k), gx, mm(k), DARK, 2); txt(ctx, String(k), gx - 12, mm(k) + 5, SOFT, 13, 'right'); });
    dash(ctx, gx - 4, mm(300), gx + 70, mm(300), RED, 2.5); lab(ctx, 'trigger', gx + 74, mm(300) + 5, 100, RED, 14);
    txt(ctx, 'mm', gx + 25, gb + 22, SOFT, 13, 'center'); lab(ctx, 'rain gauge', gx + 66, 166, 100, LAB, 14);
    // payout coins: one coin per 100 units, stacked in columns of 20
    const n = Math.round(clamp(v, 0, 5000) / 100); for (let k = 0; k < n; k++) { const col = Math.floor(k / 20), row = k % 20; ctx.save(); ctx.translate(560 + col * 40, 462 - row * 12); ctx.scale(1, 0.45); coin(ctx, 0, 0, 16); ctx.restore(); }
    line(ctx, 530, 472, 690, 472, SOFT, 2); lab(ctx, 'payout', 610, 498, 150, LAB, 15, 'center');
    card(ctx, [['pays per mm below 300 mm', '50'], ['season rainfall', '260 mm']]); };

  /* ---- four-way choice with the picture on the left; long options shrink to 17 px, then wrap onto two lines ---- */
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, MW = 345; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o), col = on ? '#fff' : INK; U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:col });
      if (wid(ctx, s, 17) <= MW) U.text(ctx, s, 568, y + 45, { size:fitSize(ctx, s, MW, 20, 17), color:col });
      else { const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m2 = Math.max(wid(ctx, w.slice(0, j).join(' '), 17), wid(ctx, w.slice(j).join(' '), 17)); if (m2 < bw) { bw = m2; best = j; } }
        const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, MW, 17, 11), fitSize(ctx, b, MW, 17, 11));
        U.text(ctx, a, 568, y + 33, { size:sz, color:col }); U.text(ctx, b, 568, y + 58, { size:sz, color:col }); } }); };
    return r; };

  /* ================= H145 · Career Case File: the insurance desk ================= */
  G('w-money')('H145', 'csinsure', '📋', 'Insurance Desk', 'Pricing Risk: premium = chance × loss + loading',
    'An insurer collects a small, certain payment, the <b>premium</b>, from many people and pays the few who suffer a loss. An actuary prices that risk with the <b>expected value</b>: the chance of a loss multiplied by the size of the loss. A premium must also cover running costs and keep a safety margin for a bad year, which is called the <b>loading</b>. Many policies share each loss with the customer through a <b>deductible</b>, the first part the customer pays, and a <b>share</b> of the rest. No one can say which farm, house or driver will have a loss this year, but in a pool of many <b>independent</b> risks the lucky and unlucky cases balance out, and the total comes close to its expected value. This is the <b>law of large numbers</b>, the central idea that makes insurance work. It fails when one event hits everyone at once, such as a drought across a whole region, so insurers spread their risks. Life insurers read the chance of death in a year from a <b>life table</b>: deaths during the year ÷ people alive at the start. Prices based on things people control, such as a driving record, are widely seen as fair, while factors people cannot change, such as age, gender or where they live, are debated and are limited by law in some places. A newer <b>index (parametric) policy</b> pays from a measured number such as rainfall, so it pays fast with no field visits, but a farm\'s own loss and the index can differ.',
    'expected claim = chance × loss      fair premium = total expected claims ÷ members      premium = fair premium × (1 + loading)      payout = share × (loss − deductible)      q = deaths in the year ÷ alive at the start      index payout = rate × shortfall',
    'Turn a percentage into a decimal before multiplying (5 % = 0.05). An expected cost is always chance × size of the loss. For a claim, take off the deductible first, then apply the share that is paid.',
    'Toss 10 coins and work out the fraction that land heads; then toss 100 coins (or combine the results of the whole class). The bigger the group, the closer the fraction stays to one half: the same reason a big insurance pool is easier to predict than a single policy.',
    [ pic('The farmers\' pool', '<b>Case file:</b> you are a junior actuary at a farmers\' insurance pool. <b>1000</b> farmers each have a <b>5 %</b> chance of losing <b>20 000</b> units of crop this year, so the pool expects claims of <b>1 000 000</b> units in all. Set the <b>fair premium</b> each farmer pays, in units.', 1000, [0, 3000, 50, 'fair premium (units)'],
        'Each farmer\'s expected loss is 0.05 × 20 000 = 1000 units, so the whole pool expects 1000 × 1000 = 1 000 000 units. Shared fairly: 1 000 000 ÷ 1000 = 1000 units per farmer.', r1),
      pic('Costs and a cushion', 'The pool also pays staff, offices and claim checks, and it needs a cushion for a bad year. The desk adds a <b>loading of 20 %</b> to the fair premium of <b>1000</b> units. Set the premium each farmer is charged.', 1200, [0, 3000, 50, 'premium charged (units)'],
        'Premium = fair premium × (1 + loading) = 1000 × 1.2 = 1200 units: 1000 for the expected claims and 200 for costs and safety.', r2),
      chp('Why the pool is predictable', 'No one can say whether a single farm will lose its crop this year: for one farm it is all or nothing. Yet the pool\'s claims come out close to <b>1 000 000</b> units almost every year. Why?',
        ['Many independent risks average out', 'Each farm loses its crop in turn', 'A big pool lowers each farm\'s chance', 'Bad and good years always alternate'], 1,
        'This is the law of large numbers: with 1000 independent farms the lucky and unlucky ones balance, so the average loss per farm stays close to 0.05 × 20 000 = 1000 units. The pool does not change any farm\'s chance; it only makes the total predictable. It breaks down if one drought hits every farm at once.', r3),
      pic('The claim form', 'A claim arrives: hail damaged a farmer\'s crop, a loss of <b>8000</b> units. The policy has a <b>deductible</b> of <b>1000</b> units (the farmer pays that first part) and then pays <b>80 %</b> of the loss above it. Set the payout.', 5600, [0, 8000, 100, 'claim payout (units)'],
        'Loss above the deductible = 8000 − 1000 = 7000 units, and the policy pays 80 % of it: 0.8 × 7000 = 5600 units. The farmer carries 1000 + 1400 = 2400 units, which keeps tiny claims away and rewards care.', r4),
      pic('Reading a life table', 'A life insurer uses a <b>life table</b>. Of <b>100 000</b> people alive at age <b>40</b>, <b>99 700</b> are still alive at age <b>41</b>. Set the chance that a 40-year-old dies within that year, in %.', 0.3, [0, 2, 0.1, 'yearly chance of death (%)'],
        'Deaths in the year = 100 000 − 99 700 = 300, so the chance is 300 ÷ 100 000 = 0.003 = 0.3 %. One year of cover for a 40-year-old is priced from this chance.', r5),
      pic('Two drivers', 'Driver <b>A</b> has a <b>10 %</b> chance of a claim this year and driver <b>B</b> a <b>4 %</b> chance. A typical claim costs <b>5000</b> units. By how many units is A\'s expected yearly claim cost higher than B\'s?', 300, [0, 1000, 10, 'extra expected cost (units)'],
        'A: 0.10 × 5000 = 500 units; B: 0.04 × 5000 = 200 units. The difference is 500 − 200 = 300 units, so a price based on risk charges A about 300 units more, before the loading.', r6),
      chp('Fair to whom?', 'Many factors help an insurer predict a driver\'s claims. Which factor do most people see as <b>fair</b> to use in the price?',
        ['The driver\'s own driving record', 'The driver\'s age group', 'Whether the driver is a man or a woman', 'The area where the driver lives'], 1,
        'A driving record comes from the driver\'s own choices, and it can improve, so most people accept it. Age, gender and home area also predict claims on average, and insurers say using them keeps prices matched to risk; but people cannot easily change them, so they are debated, and some places limit them (the European Union has banned pricing by gender since 2012).', r7),
      pic('Paid by the rain gauge', 'The lesson of newer policies: an <b>index policy</b> pays from a measured number instead of checking each field. It pays <b>50</b> units for every mm of season rainfall below <b>300 mm</b>. This season the gauge shows <b>260 mm</b>. Set the payout to each insured farmer.', 2000, [0, 5000, 50, 'index payout (units)'],
        'Shortfall = 300 − 260 = 40 mm, and 40 × 50 = 2000 units. It pays quickly with no field visits, but a farm can lose its crop and get nothing if the gauge reads normal (this is called basis risk).', r8) ]);
})();
