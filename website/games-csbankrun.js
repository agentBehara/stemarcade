/* ================= HIGH SCHOOL · Real world · Career Case File: the bank run simulator (syllabus topic H147) =================
   Original drawings, kept calm and simple: a balance-sheet seesaw (assets on one end, deposits on the other), a queue
   walking to a plain bank front, a grid of 200 deposit squares, a rate dial beside a small rate/price seesaw and two
   bars, an equity gauge that goes below zero, a cash tank draining on a demo clock, four neutral move cards, and a
   magnifying glass passing over the seesaw.
   Eight rounds (case-file format): equity from the balance sheet, who runs first (choice), the uninsured deposits,
   the bond loss after a rate rise, equity after that loss (can be negative), how many hours the cash lasts, the best
   move for the bank (choice), and what supervisors watch now (choice).
   No picture marks an answer: slider bars and shaded squares follow the slider only, with no target line, and the
   motion (rocking beam, walking queue, dial, draining tank on an unnumbered demo clock) runs from the round's given data.
   The fictional bank counts in billions of neutral "units". Placed in Real World → Money & Markets. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Real World · Career Case Files · Bank Run Simulator';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4f5568', LAB = '#4a4f63', PAPER = '#fffdf6', GOLD = '#ecc04a', GOLDD = '#b3861d',
    C_BOND = '#8fb3df', C_LOAN = '#9fcf9a', C_CASH = '#f0cf6e', C_DEP = '#c9b6e8', SLD = 'rgba(123,92,255,.75)', STONE = '#e8e3d6', STONED = '#b9b09a';
  const fr = x => x - Math.floor(x), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const osc = (t, per) => 0.5 - 0.5 * Math.cos(TAU * t / per), ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  const FONT = n => '800 ' + n + 'px "Nunito", "Noto Sans", sans-serif';
  const wid = (ctx, s, size) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const fitSize = (ctx, s, maxW, hi, lo) => { let size = hi; while (size > lo && wid(ctx, s, size) > maxW) size--; return size; };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const box = (ctx, x, y, w, h, fill, stroke, r = 10, lw = 2) => { U.rr(ctx, x, y, w, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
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
  // a label centred inside a block, shrunk to fit
  const inBlock = (ctx, key, x, y, w, h) => { const s = T(key), size = Math.min(15, Math.max(9, h - 6)), sz = fitSize(ctx, s, w - 8, size, 8); txt(ctx, s, x + w / 2, y + h / 2 + sz * 0.36, LAB, sz, 'center'); };
  // a vertical scale with tick labels: from value a to b, bottom at y0, s px per unit
  const scale = (ctx, x, y0, s, ticks, a = 0) => { line(ctx, x, y0 - (ticks[ticks.length - 1] - a) * s, x, y0 - (ticks[0] - a) * s, SOFT, 2);
    ticks.forEach(k => { const y = y0 - (k - a) * s; line(ctx, x - 6, y, x, y, SOFT, 2); txt(ctx, String(k).replace('-', '−'), x - 10, y + 5, SOFT, 13, 'right'); }); };

  /* ---- shared pieces ---- */
  // the balance-sheet seesaw: assets stacked on the left end, deposits on the right; the beam leans by the data and rocks gently
  const LEFT = [['cash', 20, C_CASH], ['loans', 50, C_LOAN], ['bonds', 150, C_BOND]], RIGHT = [['deposits', 200, C_DEP]];
  const seesaw = (ctx, cx, cy, s, half = 190) => { const t = now(), tilt = -0.03 + 0.012 * Math.sin(t * 1.1);
    ctx.fillStyle = STONE; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 30, cy + 54); ctx.lineTo(cx + 30, cy + 54); ctx.closePath(); ctx.fill(); ctx.strokeStyle = STONED; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, cx - 120, cy + 55, cx + 120, cy + 55, SOFT, 3);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(tilt);
    box(ctx, -half - 10, -6, 2 * half + 20, 12, '#a7896a', '#7d6449', 4, 2);
    const stack = (blocks, x0) => { let y = -6; blocks.forEach(([k, v, col]) => { const h = v * s; box(ctx, x0, y - h, 104, h, col, DARK, 3, 1.5); inBlock(ctx, k, x0, y - h, 104, h); y -= h; }); return y; };
    const lt = stack(LEFT, -half + 6), rt = stack(RIGHT, half - 110);
    lab(ctx, 'assets', -half + 58, lt - 10, 120, LAB, 15, 'center'); lab(ctx, 'deposits', half - 58, rt - 10, 120, LAB, 15, 'center');
    // deposits fund the assets: small coins travel from the deposit end over the pivot to the asset end
    const A = [half - 58, rt - 34], B = [0, Math.min(lt, rt) - 70], C = [-half + 58, lt - 34];
    for (let k = 0; k < 4; k++) { const p = fr(t / 6 + k / 4), q = 1 - p, x = q * q * A[0] + 2 * q * p * B[0] + p * p * C[0], y = q * q * A[1] + 2 * q * p * B[1] + p * p * C[1];
      ctx.globalAlpha = Math.min(1, 4 * Math.min(p, 1 - p)); coin(ctx, x, y, 6); ctx.globalAlpha = 1; }
    ctx.restore(); };
  // a plain bank front: steps, four columns, a triangular roof and a door (no name, no logo)
  const bank = (ctx, x, y, w, h) => { ctx.fillStyle = STONE; ctx.strokeStyle = STONED; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - 10, y + 40); ctx.lineTo(x + w / 2, y); ctx.lineTo(x + w + 10, y + 40); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillRect(x - 6, y + 40, w + 12, 14); ctx.strokeRect(x - 6, y + 40, w + 12, 14);
    ctx.fillStyle = '#f5f1e6'; ctx.fillRect(x, y + 54, w, h - 74); ctx.strokeRect(x, y + 54, w, h - 74);
    for (let i = 0; i < 4; i++) { const cx = x + 14 + i * (w - 28) / 3; ctx.fillStyle = '#fff'; ctx.fillRect(cx - 8, y + 58, 16, h - 84); ctx.strokeRect(cx - 8, y + 58, 16, h - 84); }
    ctx.fillStyle = '#8a6f52'; const dx = x + w / 2; ctx.fillRect(dx - 20, y + h - 74, 40, 54);
    for (let k = 0; k < 3; k++) { ctx.fillStyle = k % 2 ? '#ddd6c4' : STONE; ctx.fillRect(x - 10 - k * 8, y + h - 20 + k * 7, w + 20 + k * 16, 7); } };
  // a simple person: round head, rounded body, swinging legs (phase ph)
  const person = (ctx, x, y, col, ph) => { const sw = 5 * Math.sin(ph);
    line(ctx, x - 4, y - 18, x - 4 + sw, y, '#555c70', 4); line(ctx, x + 4, y - 18, x + 4 - sw, y, '#555c70', 4);
    box(ctx, x - 11, y - 48, 22, 32, col, null, 9); circ(ctx, x, y - 58, 9, '#e9c7a4'); };

  /* ---- round pictures ---- */
  // R1: the balance-sheet seesaw; on the right a bar for the equity set on the slider (0…60, no target mark)
  const r1 = (ctx, v) => { seesaw(ctx, 260, 420, 1);
    const X = 560, y0 = 450, s = 4; scale(ctx, X - 14, y0, s, [0, 30, 60]);
    box(ctx, X, y0 - 60 * s, 60, 60 * s, '#fff', '#c9cfdc', 3, 2); const h = clamp(v, 0, 60) * s; ctx.fillStyle = SLD; ctx.fillRect(X, y0 - h, 60, h);
    lab(ctx, 'equity', X + 30, y0 + 28, 130, LAB, 15, 'center');
    card(ctx, [['bonds', '150'], ['loans', '50'], ['cash', '20'], ['deposits', '200']]); };
  // R2: a queue of identical figures walks to the bank door, one after another
  const COLS = ['#7f9fd8', '#d8a07f', '#8fc49a', '#c39bd6'];
  const r2 = ctx => { const t = now(); ctx.fillStyle = '#eef4fb'; ctx.fillRect(26, 122, 480, 340); ctx.fillStyle = '#d9d4c5'; ctx.fillRect(26, 440, 480, 22);
    bank(ctx, 330, 170, 160, 272);
    const n = 7; for (let k = 0; k < n; k++) { const p = fr(t / 16 + k / n), x = 40 + p * 360; ctx.globalAlpha = Math.min(1, 6 * Math.min(p, 1 - p)); person(ctx, x, 440, COLS[k % 4], t * 4 + k); ctx.globalAlpha = 1; } };
  // R3: 200 deposit squares (1 billion units each); the slider shades its number of them as uninsured, in a fixed scattered order
  const ORDER = (() => { const a = []; for (let i = 0; i < 200; i++) a.push(i); let s = 11; for (let i = 199; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
  const r3 = (ctx, v) => { const x0 = 40, y0 = 160, c = 22, t = now();
    lab(ctx, 'deposits', x0, 146, 430, LAB, 16);
    ctx.fillStyle = '#a9cdf0'; ctx.beginPath(); for (let i = 0; i < 200; i++) ctx.rect(x0 + (i % 20) * c, y0 + Math.floor(i / 20) * c, c - 3, c - 3); ctx.fill();
    const n = Math.round(clamp(v, 0, 200)); ctx.fillStyle = SLD; ctx.beginPath(); for (let k = 0; k < n; k++) { const i = ORDER[k]; ctx.rect(x0 + (i % 20) * c, y0 + Math.floor(i / 20) * c, c - 3, c - 3); } ctx.fill();
    // a soft light band drifting across the grid
    const W = 20 * c, bx = x0 + fr(t / 7) * (W + 160) - 80, g = ctx.createLinearGradient(bx - 60, 0, bx + 60, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, W, 10 * c); ctx.clip(); ctx.fillStyle = g; ctx.fillRect(bx - 60, y0, 120, 10 * c); ctx.restore();
    const ly = 418; ctx.fillStyle = '#a9cdf0'; ctx.fillRect(x0, ly - 14, 18, 18); lab(ctx, 'insured', x0 + 26, ly, 170, LAB, 15);
    ctx.fillStyle = SLD; ctx.fillRect(x0 + 220, ly - 14, 18, 18); lab(ctx, 'uninsured', x0 + 246, ly, 190, LAB, 15);
    lab(ctx, 'each square = 1 billion units', x0, 458, 430, SOFT, 14);
    card(ctx, [['deposits', '200'], ['uninsured share', '85 %']]); };
  // R4: a rate dial whose needle rises by 3 ticks and back; under it a small rate/price seesaw; on the right the bonds bar and the loss bar set on the slider
  const r4 = (ctx, v) => { const t = now(), cx = 150, cy = 270, R = 86, u = osc(t, 7), rate = 2 + 3 * u;
    box(ctx, 34, 140, 236, 300, '#fff', '#d5d8e3', 14);
    ctx.strokeStyle = '#c9cfdc'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, TAU); ctx.stroke();
    for (let k = 0; k <= 8; k++) { const a = Math.PI + k / 8 * Math.PI; line(ctx, cx + (R - 16) * Math.cos(a), cy + (R - 16) * Math.sin(a), cx + (R + 6) * Math.cos(a), cy + (R + 6) * Math.sin(a), DARK, 2); }
    const a = Math.PI + rate / 8 * Math.PI; line(ctx, cx, cy, cx + (R - 10) * Math.cos(a), cy + (R - 10) * Math.sin(a), RED, 4); circ(ctx, cx, cy, 7, DARK);
    lab(ctx, 'interest rate', cx, cy + 30, 210, LAB, 15, 'center');
    // rate up, bond price down: the small seesaw tips with the needle
    const sy = 392, th = 0.22 * u; ctx.fillStyle = STONE; ctx.beginPath(); ctx.moveTo(cx, sy); ctx.lineTo(cx - 14, sy + 26); ctx.lineTo(cx + 14, sy + 26); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.translate(cx, sy); ctx.rotate(th); box(ctx, -92, -4, 184, 8, '#a7896a', null, 3); circ(ctx, -84, -14, 10, ORG); circ(ctx, 84, -14, 10, BLU); ctx.restore();
    lab(ctx, 'rate', cx - 84, sy + 44, 100, ORG, 14, 'center'); lab(ctx, 'bond price', cx + 66, sy + 44, 100, BLU, 14, 'center');
    // bars: 0…150 billion units over 240 px
    const y0 = 450, s = 1.6; scale(ctx, 316, y0, s, [0, 50, 100, 150]);
    box(ctx, 330, y0 - 150 * s, 70, 150 * s, C_BOND, DARK, 3, 1.5); lab(ctx, 'bonds', 365, y0 + 26, 100, LAB, 15, 'center');
    box(ctx, 430, y0 - 150 * s, 70, 150 * s, '#fff', '#c9cfdc', 3, 2); const h = clamp(v, 0, 150) * s; ctx.fillStyle = SLD; ctx.fillRect(430, y0 - h, 70, h);
    lab(ctx, 'loss', 465, y0 + 26, 100, LAB, 15, 'center');
    card(ctx, [['bonds', '150'], ['rate rise (points)', '3'], ['price fall per point', '8 %']]); };
  // R5: equity and loss bars (from the data) with coins carried from one to the other; on the right a gauge from −50 to 50 set by the slider
  const r5 = (ctx, v) => { const t = now(), y0 = 440, s = 4;
    line(ctx, 40, y0, 280, y0, SOFT, 2);
    box(ctx, 60, y0 - 20 * s, 76, 20 * s, '#9fcf9a', DARK, 3, 1.5); lab(ctx, 'equity', 98, y0 + 26, 110, LAB, 15, 'center');
    box(ctx, 180, y0 - 36 * s, 76, 36 * s, '#f2c79b', DARK, 3, 1.5); lab(ctx, 'loss', 218, y0 + 26, 110, LAB, 15, 'center');
    // the loss is taken out of the equity: coins lift from the equity bar and drop onto the loss bar
    for (let k = 0; k < 3; k++) { const p = fr(t / 4 + k / 3), x = 98 + 120 * p, y = (y0 - 20 * s - 8) * (1 - p) + (y0 - 36 * s - 8) * p - 70 * Math.sin(Math.PI * p);
      ctx.globalAlpha = Math.min(1, 5 * Math.min(p, 1 - p)); coin(ctx, x, y, 7); ctx.globalAlpha = 1; }
    // the gauge: −50…50 over 300 px, filled from zero to the slider value
    const X = 380, mid = 300, g = 3; box(ctx, X, mid - 150, 60, 300, '#fff', '#c9cfdc', 3, 2);
    const yv = mid - clamp(v, -50, 50) * g; ctx.fillStyle = SLD; ctx.fillRect(X, Math.min(mid, yv), 60, Math.abs(mid - yv));
    line(ctx, X - 8, mid, X + 68, mid, DARK, 2.5); scale(ctx, X - 14, mid, g, [-50, -25, 0, 25, 50]);
    lab(ctx, 'equity after the loss', X + 30, 480, 230, LAB, 15, 'center');
    card(ctx, [['equity', '20'], ['bond loss', '36']]); };
  // R6: a cash tank drains on a demo clock (no hours marked) and refills for the next run; the slider sets a marker on an hour line
  const r6 = (ctx, v) => { const t = now(), p = fr(t / 9), f = p < 0.8 ? 1 - 0.55 * ease(p / 0.8) : 0.45 + 0.55 * ease((p - 0.8) / 0.2);
    const x = 50, y = 160, w = 150, h = 230, top = y + h - f * h;
    ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#f3d27a'; ctx.fillRect(x, top, w, y + h - top);
    ctx.save(); ctx.beginPath(); ctx.rect(x, top - 8, w, y + h - top + 8); ctx.clip(); for (let i = 0; i < 10; i++) coin(ctx, x + 9 + i * 15, top + 1 + 2 * Math.sin(i * 1.7), 6.5); ctx.restore();
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - 6); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y - 6); ctx.stroke();
    lab(ctx, 'cash', x + w / 2, y - 14, 140, LAB, 15, 'center');
    // the outflow pipe with coins leaving at a steady pace
    ctx.strokeStyle = '#c9bfa6'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + w, y + h - 12); ctx.lineTo(x + w + 70, y + h - 12); ctx.lineTo(x + w + 70, y + h + 50); ctx.stroke(); ctx.lineCap = 'butt';
    for (let k = 0; k < 3; k++) { const q = fr(t / 2.4 + k / 3), L = 70 + 62, d = q * L, px = d < 70 ? x + w + d : x + w + 70, py = d < 70 ? y + h - 12 : y + h - 12 + (d - 70);
      ctx.globalAlpha = Math.min(1, 6 * (1 - q)); coin(ctx, px, py, 5); ctx.globalAlpha = 1; }
    // the demo clock: one turn per run of the tank, ticks only
    const cx = 390, cy = 230, R = 58; circ(ctx, cx, cy, R, '#fff', DARK, 3);
    for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; line(ctx, cx + (R - 10) * Math.sin(a), cy - (R - 10) * Math.cos(a), cx + (R - 3) * Math.sin(a), cy - (R - 3) * Math.cos(a), SOFT, 2); }
    const a = p * TAU; line(ctx, cx, cy, cx + (R - 14) * Math.sin(a), cy - (R - 14) * Math.cos(a), DARK, 4); circ(ctx, cx, cy, 5, DARK);
    lab(ctx, 'demo clock', cx, cy + R + 26, 200, SOFT, 14, 'center');
    // the hour line: 0…12 hours over 360 px, marker at the slider value
    const X0 = 300, X1 = 660, ly = 420, hx = X0 + clamp(v, 0, 12) / 12 * (X1 - X0);
    line(ctx, X0, ly, X1, ly, '#c9cfdc', 8); line(ctx, X0, ly, hx, ly, SLD, 8);
    for (let k = 0; k <= 12; k++) line(ctx, X0 + k * 30, ly + 6, X0 + k * 30, ly + (k % 6 ? 12 : 16), SOFT, 2);
    [0, 6, 12].forEach(k => txt(ctx, String(k), X0 + k * 30, ly + 34, SOFT, 13, 'center')); circ(ctx, hx, ly, 9, VIO, '#fff', 2);
    lab(ctx, 'hours', (X0 + X1) / 2, ly + 58, 200, LAB, 15, 'center');
    card(ctx, [['cash', '20'], ['withdrawals per hour', '4']]); };
  // R7: four move cards that look alike, each bobbing gently with its own phase; none is marked
  const icon = [
    // a loudspeaker with sound arcs
    (ctx, x, y) => { ctx.fillStyle = '#9fb3d8'; ctx.beginPath(); ctx.moveTo(x - 34, y - 10); ctx.lineTo(x - 14, y - 10); ctx.lineTo(x + 10, y - 30); ctx.lineTo(x + 10, y + 30); ctx.lineTo(x - 14, y + 10); ctx.lineTo(x - 34, y + 10); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
      [16, 28].forEach(r => { ctx.beginPath(); ctx.arc(x + 12, y, r, -0.6, 0.6); ctx.stroke(); }); },
    // a safe with coins beside it
    (ctx, x, y) => { box(ctx, x - 30, y - 32, 60, 64, '#c6ccd8', DARK, 6); circ(ctx, x, y, 13, '#fff', DARK, 2); line(ctx, x, y, x + 8, y - 8, DARK, 2); coin(ctx, x + 46, y + 22, 9); coin(ctx, x + 46, y + 4, 9); },
    // a speech bubble with a zip across it
    (ctx, x, y) => { box(ctx, x - 40, y - 28, 80, 50, '#fff', DARK, 14); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x - 18, y + 21); ctx.lineTo(x - 26, y + 36); ctx.lineTo(x - 6, y + 21); ctx.fill(); ctx.stroke();
      line(ctx, x - 28, y - 3, x + 28, y - 3, DARK, 3); for (let k = -24; k <= 24; k += 8) line(ctx, x + k, y - 8, x + k, y + 2, DARK, 2); },
    // a door with a padlock
    (ctx, x, y) => { box(ctx, x - 26, y - 38, 52, 76, '#b08f6c', DARK, 4); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + 4, y - 2, 8, Math.PI, TAU); ctx.stroke(); box(ctx, x - 7, y - 2, 22, 18, GOLD, DARK, 3); } ];
  const r7 = ctx => { const t = now();
    [[140, 205], [380, 205], [140, 385], [380, 385]].forEach(([x, y], i) => { const dy = 4 * Math.sin(t * 1.2 + i * 1.6);
      box(ctx, x - 105, y - 75 + dy, 210, 150, '#fff', '#c9cfdc', 16, 2); txt(ctx, 'ABCD'[i], x - 88, y - 46 + dy, SOFT, 18); icon[i](ctx, x, y + dy); }); };
  // R8: the supervisor's view: a magnifying glass drifts over the balance-sheet seesaw
  const r8 = ctx => { const t = now(); seesaw(ctx, 260, 420, 0.95, 180);
    const mx = 260 + 150 * Math.sin(t * 0.5), my = 280 + 50 * Math.sin(t * 0.8);
    ctx.save(); ctx.translate(mx, my); ctx.rotate(0.7); box(ctx, 40, -7, 70, 14, '#7d6449', null, 5); ctx.restore();
    circ(ctx, mx, my, 44, 'rgba(220,235,255,.35)', DARK, 5); };

  /* ---- four-way choice with the picture on the left; long options shrink to 17 px, then wrap onto two lines ---- */
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, MW = 345; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o), col = on ? '#fff' : INK; U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:col });
      if (wid(ctx, s, 17) <= MW) U.text(ctx, s, 568, y + 45, { size:fitSize(ctx, s, MW, 20, 17), color:col });
      else { const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m2 = Math.max(wid(ctx, w.slice(0, j).join(' '), 17), wid(ctx, w.slice(j).join(' '), 17)); if (m2 < bw) { bw = m2; best = j; } }
        const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, MW, 17, 11), fitSize(ctx, b, MW, 17, 11));
        U.text(ctx, a, 568, y + 33, { size:sz, color:col }); U.text(ctx, b, 568, y + 58, { size:sz, color:col }); } }); };
    return r; };

  /* ================= H147 · Career Case File: the bank run simulator ================= */
  G('w-money')('H147', 'csbankrun', '🏦', 'Bank Run Simulator', 'Bank Runs: equity = assets − deposits, and cash runs out fast',
    'A bank takes <b>deposits</b> that customers can take out at any time and puts most of that money into <b>loans</b> and <b>bonds</b> that pay back over many years. Everything the bank owns is its <b>assets</b>; the deposits are money it owes, and what is left over for the owners is the <b>equity</b>. Equity is the cushion that takes any loss first, before depositors are hurt. Only a small part of the assets is kept as ready <b>cash</b>, so no bank can pay back every depositor on the same day. Deposit insurance protects each account up to a limit, so the depositors with the most to lose in a failure are those with large balances above the limit. When interest rates rise, existing bonds lose value: a bond\'s <b>duration</b> says roughly what percentage its price falls for each percentage point of rate rise (the Bond Seesaw game shows why price and yield move in opposite directions). If those losses are bigger than the equity, the bank is worth less than it owes on today\'s prices, even though its bonds would pay in full if held to the end. A <b>bank run</b> is the central idea: when many depositors fear a loss they all withdraw at once, the cash runs out within hours, and the bank must sell assets at a loss or borrow, which can make the fear come true. Banks therefore line up backup funding before trouble starts, and supervisors watch interest-rate risk, the share of uninsured deposits and how fast deposits can leave.',
    'equity = assets − deposits      uninsured = share × deposits      bond loss ≈ duration × rate rise × bond value      equity after = equity − loss      hours of cash = cash ÷ withdrawals per hour',
    'Work in billions of units throughout. Turn percentages into decimals before multiplying (85 % = 0.85). For a bond loss, multiply the price fall per point by the number of points first, then apply that percentage to the bond value. Equity can go below zero.',
    'Play a run with counters: 10 classmates each "deposit" 10 counters; the bank keeps 20 in a cup and locks the rest in a box as "loans". Ask 2 people to withdraw, then 5. Count how many can be paid from the cup, then repeat after announcing that a neighbour bank will lend counters if needed, and see whether fewer people decide to withdraw.',
    [ pic('The balance sheet', '<b>Case file:</b> you are the risk manager at a fictional bank; all figures are in billions of units. The bank holds <b>150</b> in bonds, <b>50</b> in loans and <b>20</b> in cash, so its assets are <b>220</b>. Customers have deposited <b>200</b>. Set the bank\'s <b>equity</b>.', 20, [0, 60, 1, 'bank equity (billion units)'],
        'Equity = assets − deposits = 220 − 200 = 20 billion units. It is the owners\' cushion: any loss comes out of it first.', r1),
      chp('Who runs first?', 'News spreads that the bank\'s bonds have lost value. Which customers have the strongest reason to withdraw <b>first</b>?',
        ['Small savers with fully insured accounts', 'Borrowers who are paying back loans', 'Big firms with deposits above the limit', 'The bank\'s own shareholders and owners'], 3,
        'Deposits above the insurance limit could be lost if the bank fails, so large firms gain most by leaving early. Insured savers are protected, borrowers owe the bank money rather than being owed, and shareholders cannot withdraw their stake.', r2),
      pic('Above the limit', 'Deposit insurance covers each account only up to a limit. At this bank, <b>85 %</b> of the <b>200</b> billion units of deposits sit above the limit. Set the <b>uninsured</b> deposits, in billion units.', 170, [0, 200, 5, 'uninsured deposits (billion units)'],
        'Uninsured = 0.85 × 200 = 170 billion units; only 30 are fully protected. The holders of the 170 have a reason to leave at the first sign of trouble.', r3),
      pic('Rates rise', 'Interest rates rise by <b>3</b> percentage points. The bank\'s bonds lose about <b>8 %</b> of their value for each point. Set the loss on the <b>150</b> billion units of bonds.', 36, [0, 150, 1, 'bond loss (billion units)'],
        'Price fall ≈ 8 × 3 % = 24 %, and 0.24 × 150 = 36 billion units. As the Bond Seesaw shows, when rates go up the prices of existing bonds go down.', r4),
      pic('Below zero?', 'The bank started with <b>20</b> billion units of equity, and its bonds now show a loss of <b>36</b>. Set the equity after the loss (it may be negative).', -16, [-50, 50, 1, 'equity after the loss (billion units)'],
        'Equity after = 20 − 36 = −16 billion units. At today\'s prices the assets (220 − 36 = 184) are worth less than the 200 owed to depositors, so the cushion is gone.', r5),
      pic('The cash clock', 'Depositors are now withdrawing <b>4</b> billion units per hour, and the bank holds <b>20</b> billion units of cash. For how many hours can it keep paying from cash alone?', 5, [0, 12, 0.5, 'hours until the cash runs out'],
        'Hours = cash ÷ withdrawals per hour = 20 ÷ 4 = 5 hours. After that the bank must sell bonds at a loss or borrow, which is why online withdrawals that move in hours matter so much.', r6),
      chp('The best move', 'As risk manager you must raise cash by selling bonds, which will show the loss. Which move gives the bank the best chance of avoiding a run?',
        ['Sell the bonds now and announce the loss', 'Line up backup funding and capital first', 'Say nothing and hope depositors stay calm', 'Stop all withdrawals until rates fall'], 2,
        'With backup loans and new capital already agreed, the bank can show the loss and still prove it can pay everyone. Selling at once is honest and raises cash, but announcing a loss with no backup in place told large uninsured depositors to run, which is what sparked the real run. Hiding the loss is not allowed, and freezing withdrawals breaks the promise of a deposit and spreads panic.', r7),
      chp('What supervisors watch now', '<b>What changed:</b> you now work for the bank supervisor. After the real run, which set of measures do supervisors watch most closely?',
        ['Branch count, staff numbers, opening hours', 'Share price, dividends, advertising budget', 'Building values, branch rents, office costs', 'Rate risk, uninsured share, outflow speed'], 4,
        'Interest-rate risk shows how much the bonds can lose, the uninsured share shows how many depositors may run, and outflow speed shows how fast the cash can drain (in the real case 42 billion dollars left in one day). Branches, share prices and buildings say little about a run.', r8) ]);
})();
