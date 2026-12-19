/* ================= HIGH SCHOOL · Real world · AI & Robotics · Spam filters (syllabus topic H168) =================
   How a spam filter learns from labelled examples: the share of spam in the training emails (the prior), how often a clue
   word turns up in spam and in normal mail, Bayes' rule turning that clue into a probability, a decision tree's first
   question, then testing on new emails with recall and precision, overfitting, and why filters avoid hiding real mail.
   Eight rounds (five sliders, three four-way choices). All emails are plain envelope icons with grey lines: no real
   messages, senders or brands. Motion: envelopes riding a belt into the filter and out to the inbox or the spam folder,
   a magnifier scanning envelopes, emails dropping down the branches of a tree, test emails flowing into score bars.
   Nothing in any picture stops, lines up or changes colour at the answer. Placed in AI & Robotics. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, BLU } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · AI & Robotics · Spam Filters';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, FONT = s => '800 ' + s + 'px "Nunito", Nunito, "Noto Sans", sans-serif';
  const SPAM = '#ee8a45', HAM = '#4f93d6', EDGE = '#9aa0b5', GREY = '#c3c8d6', PANEL = '#b9aee0', CHIP = '#ffe9a8';
  // canvas words: keys carry an "sp: " prefix so they never clash with the same English word used by other games
  const W = k => { const s = T('sp: ' + k); return s.indexOf('sp: ') === 0 ? k : s; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const width = (ctx, s, size) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const fitTxt = (ctx, s, x, y, maxW, col = INK, size = 18, align = 'left') => { let z = size; while (z > 10 && width(ctx, s, z) > maxW) z--; txt(ctx, s, x, y, col, z, align); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const panel = (ctx, x, y, w, h, fill = 'rgba(255,255,255,.92)', stroke = PANEL) => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); };

  /* ---- envelopes ---- */
  // a full envelope: white body, flap lines, grey "text" bars; tag 1 = labelled spam (orange strip), 2 = labelled normal (blue strip)
  const env = (ctx, x, y, w, h, tag = 0, mark = false) => { ctx.fillStyle = '#fff'; U.rr(ctx, x, y, w, h, 3); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 2, y + 2); ctx.lineTo(x + w / 2, y + h * 0.55); ctx.lineTo(x + w - 2, y + 2); ctx.stroke();
    if (tag) { ctx.fillStyle = tag === 1 ? SPAM : HAM; U.rr(ctx, x, y + h - 5, w, 5, 2); ctx.fill(); }
    if (mark) { ctx.fillStyle = CHIP; U.rr(ctx, x + w - 9, y - 4, 11, 8, 3); ctx.fill(); ctx.strokeStyle = '#d2a52a'; ctx.lineWidth = 1; ctx.stroke(); } };
  // a tiny envelope for grids: a coloured tile with a white flap
  const mini = (ctx, x, y, w, h, col, mark = false) => { ctx.fillStyle = col; U.rr(ctx, x, y, w, h, 2); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(x + 1.5, y + 1.5); ctx.lineTo(x + w / 2, y + h * 0.6); ctx.lineTo(x + w - 1.5, y + 1.5); ctx.stroke();
    if (mark) { ctx.fillStyle = CHIP; U.rr(ctx, x + w - 6, y - 3, 8, 6, 2); ctx.fill(); ctx.strokeStyle = '#d2a52a'; ctx.lineWidth = 1; ctx.stroke(); } };
  // the clue word on a yellow chip
  const chip = (ctx, x, y, size = 16) => { const s = W('prize'), w = width(ctx, s, size) + 18; ctx.fillStyle = CHIP; U.rr(ctx, x, y - size - 4, w, size + 12, 8); ctx.fill();
    ctx.strokeStyle = '#d2a52a'; ctx.lineWidth = 1.5; ctx.stroke(); txt(ctx, s, x + 9, y + 2, '#6b4e00', size); return w; };
  // envelopes riding along a polyline (same speed in every round)
  const ride = (ctx, pts, n, speed, phase = 0, w = 26, h = 17, mark = false) => { const seg = [], t = now(); let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    for (let j = 0; j < n; j++) { let s = (((t * speed / L + j / n + phase) % 1) + 1) % 1 * L, i = 0; while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; }
      const k = seg[i] ? s / seg[i] : 0, x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k;
      env(ctx, x - w / 2, y - h / 2, w, h, 0, mark); } };
  const track = (ctx, pts) => { ctx.strokeStyle = '#dcd6ee'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]); };
  const belt = (ctx, pts) => { ctx.strokeStyle = '#e4e1f0'; ctx.lineWidth = 22; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.lineCap = 'butt'; };

  /* ---- the filter: a box with a small network inside whose signals pulse at a steady pace ---- */
  const filterBox = (ctx, x, y, w, h, label = 'filter') => { const t = now(); panel(ctx, x, y, w, h, '#f6f3ff', '#9d8fd6');
    const cols = [3, 4, 2], P = cols.map((n, i) => Array.from({ length:n }, (_, j) => [x + 22 + i * (w - 44) / 2, y + 26 + (h - 56) / 2 + (j - (n - 1) / 2) * Math.min(24, (h - 56) / 3)]));
    for (let i = 0; i < 2; i++) P[i].forEach(([a, b], j) => P[i + 1].forEach(([c, d], k) => { line(ctx, a, b, c, d, '#d6d0ee', 1.3);
      if ((j + k) % 2 === 0) { const q = ((t * 0.7 + j * 0.27 + k * 0.19 + i * 0.5) % 1); dot(ctx, a + (c - a) * q, b + (d - b) * q, '#9a7ff0', 2.6); } }));
    P.forEach(c => c.forEach(([a, b]) => circ(ctx, a, b, 6, '#fff', VIO, 2)));
    fitTxt(ctx, W(label), x + w / 2, y + h - 10, w - 12, VIO, 15, 'center'); };

  /* ---- a percentage bar (0–100 %) filled to the slider value, in one neutral colour ---- */
  const pbar = (ctx, v, caption, x = 540, y = 300, w = 380, h = 40) => { const f = clamp(v, 0, 100) / 100, t = now();
    fitTxt(ctx, caption, x, y - 16, w, INK, 18);
    ctx.fillStyle = '#f1eefb'; U.rr(ctx, x, y, w, h, 10); ctx.fill();
    if (f > 0.004) { ctx.save(); U.rr(ctx, x, y, w * f, h, 10); ctx.clip(); ctx.fillStyle = '#b6a4f2'; ctx.fillRect(x, y, w * f, h);
      ctx.fillStyle = 'rgba(255,255,255,.28)'; for (let s = -2; s < 30; s++) { const sx = x + s * 26 + (t * 14) % 26; ctx.beginPath(); ctx.moveTo(sx, y + h); ctx.lineTo(sx + 12, y + h); ctx.lineTo(sx + 26, y); ctx.lineTo(sx + 14, y); ctx.closePath(); ctx.fill(); } ctx.restore(); }
    ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; U.rr(ctx, x, y, w, h, 10); ctx.stroke();
    for (let k = 0; k <= 10; k++) { const tx = x + w * k / 10; line(ctx, tx, y + h, tx, y + h + (k % 5 ? 6 : 11), SOFT, 1.5); }
    [0, 50, 100].forEach(k => txt(ctx, k + ' %', x + w * k / 100, y + h + 30, SOFT, 15, 'center')); };

  /* ---- four options in a column on the right; long text shrinks, then wraps onto two lines ---- */
  const fitBox = (ctx, s, x, yMid, maxW, col) => { ctx.save();
    for (let size = 20; size >= 17; size--) { ctx.font = FONT(size); if (ctx.measureText(s).width <= maxW) { ctx.restore(); txt(ctx, s, x, yMid + size * 0.36, col, size); return; } }
    const ws = s.split(' '); let best = null;
    for (let size = 17; size >= 12 && !best; size--) { ctx.font = FONT(size);
      for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), wa = ctx.measureText(a).width, wb = ctx.measureText(b).width;
        if (wa <= maxW && wb <= maxW && (!best || Math.max(wa, wb) < best.m)) best = { a, b, size, m:Math.max(wa, wb) }; } }
    ctx.restore();
    if (!best) { ctx.save(); ctx.font = FONT(12); const sc = maxW / Math.max(1, ctx.measureText(s).width); ctx.restore(); txt(ctx, s, x, yMid + 4, col, Math.max(9, Math.floor(12 * sc))); return; }
    txt(ctx, best.a, x, yMid - 3, col, best.size); txt(ctx, best.b, x, yMid + best.size + 1, col, best.size); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 45, on ? '#fff' : VIO, 22); fitBox(ctx, T(o), 574, y + 37, 342, on ? '#fff' : INK); }); };
    return r; };

  // a legend line: orange strip = spam, blue strip = normal
  const legend = (ctx, x, y, strip = false) => { const ic = (xx, k) => strip ? env(ctx, xx, y - 14, 24, 17, k) : mini(ctx, xx, y - 13, 22, 15, k === 1 ? SPAM : HAM);
    ic(x, 1); const a = W('spam'); txt(ctx, a, x + 30, y, INK, 16);
    const x2 = x + 50 + width(ctx, a, 16); ic(x2, 2); txt(ctx, W('normal'), x2 + 30, y, INK, 16); };

  /* ---- R1: the labelled training set; a sample of 40 envelopes (12 labelled spam, the same share as 300 of 1000)
          rides a belt into the filter, which is learning. The bar on the right shows the share set on the slider. ---- */
  const R1SPAM = new Set([1, 4, 8, 11, 14, 18, 21, 24, 28, 31, 34, 38]);
  const r1 = (ctx, v) => { const t = now();
    panel(ctx, 28, 128, 262, 250, '#fff', '#d6d0ee');
    fitTxt(ctx, '1000 ' + W('training emails'), 159, 160, 244, VIO, 18, 'center');
    for (let i = 0; i < 40; i++) { const c = i % 8, r = Math.floor(i / 8), bob = 1.5 * Math.sin(t * 1.4 + i * 0.7); env(ctx, 42 + c * 30, 184 + r * 36 + bob, 25, 18, R1SPAM.has(i) ? 1 : 2); }
    fitTxt(ctx, '300 ' + W('labelled spam'), 159, 364, 244, SPAM, 16, 'center');
    legend(ctx, 40, 418, true);
    belt(ctx, [[300, 252], [352, 252]]); ride(ctx, [[292, 252], [362, 252]], 2, 24);
    filterBox(ctx, 360, 168, 140, 170, 'learning');
    pbar(ctx, v, 'P(' + W('spam') + ')'); };

  /* ---- R2: the spam tray and the normal tray; a magnifier sweeps each one looking for the clue word.
          Each icon stands for several emails; the share of marked icons matches 60 % and 5 %. The column on the
          right fills to the count set on the slider. ---- */
  const R2A = new Set([0, 2, 3, 5, 7, 9, 10, 11, 13, 15, 17, 18, 20, 22, 23, 25, 26, 28, 30, 31, 33, 35, 36, 38, 40, 41, 43, 45, 47, 48]);   // 30 of 50
  const R2B = new Set([7, 33, 52]);                                                                                                         // 3 of 60
  const magnifier = (ctx, x, y) => { circ(ctx, x, y, 17, 'rgba(255,255,255,.35)', '#5d6475', 3.5); line(ctx, x + 12, y + 12, x + 24, y + 24, '#5d6475', 5); };
  const r2 = (ctx, v) => { const t = now();
    // spam tray
    panel(ctx, 28, 124, 300, 168, '#fff7f1', '#f1c4a3'); fitTxt(ctx, W('spam') + ': 300', 42, 150, 150, SPAM, 18);
    for (let i = 0; i < 50; i++) mini(ctx, 44 + (i % 10) * 27, 166 + Math.floor(i / 10) * 21, 21, 14, SPAM, R2A.has(i));
    const cw = chip(ctx, 190, 150, 14); txt(ctx, '60 %', 198 + cw, 150, SPAM, 16);
    // normal tray
    panel(ctx, 28, 306, 300, 194, '#f2f7fd', '#a9c8ea'); fitTxt(ctx, W('normal') + ': 700', 42, 332, 150, HAM, 18);
    for (let i = 0; i < 60; i++) mini(ctx, 44 + (i % 10) * 27, 348 + Math.floor(i / 10) * 24, 21, 14, HAM, R2B.has(i));
    const cw2 = chip(ctx, 190, 332, 14); txt(ctx, '5 %', 198 + cw2, 332, HAM, 16);
    // magnifiers sweeping both trays (left to right, row by row)
    const sweep = (y0, rows, ph) => { const q = ((t * 0.09 + ph) % 1) * rows, r = Math.floor(q), f = q - r, x = 50 + (r % 2 ? 1 - f : f) * 250; magnifier(ctx, x, y0 + r * 22); };
    sweep(172, 5, 0); sweep(355, 6, 0.4);
    // marked emails travel to the counting column
    const pa = [[332, 210], [400, 210], [430, 300], [530, 300]], pb = [[332, 400], [400, 400], [430, 330], [530, 330]]; track(ctx, pa); track(ctx, pb);
    ride(ctx, pa, 2, 30, 0, 20, 13, true); ride(ctx, pb, 2, 30, 0.25, 20, 13, true);
    // the counting column (0–1000 emails)
    const cx = 560, top = 228, bot = 480, hgt = bot - top, f = clamp(v, 0, 1000) / 1000;
    chip(ctx, cx - 10, top - 18, 14);
    ctx.fillStyle = '#f1eefb'; U.rr(ctx, cx, top, 70, hgt, 10); ctx.fill();
    if (f > 0.003) { ctx.save(); U.rr(ctx, cx, top, 70, hgt, 10); ctx.clip(); ctx.fillStyle = '#b6a4f2'; ctx.fillRect(cx, bot - hgt * f, 70, hgt * f);
      ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let k = 0; k < 40; k++) { const yy = bot - ((k * 13 + t * 10) % (hgt * f + 1)); ctx.fillRect(cx + 10, yy, 50, 2); } ctx.restore(); }
    ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; U.rr(ctx, cx, top, 70, hgt, 10); ctx.stroke();
    [0, 250, 500, 750, 1000].forEach(k => { const yy = bot - hgt * k / 1000; line(ctx, cx + 70, yy, cx + 80, yy, SOFT, 1.5); txt(ctx, String(k), cx + 86, yy + 5, SOFT, 14); });
    legend(ctx, 690, 504); };

  /* ---- R3: only the emails that contain the clue word: 180 spam and 35 normal, as dots; a magnifier wanders over them.
          The dial on the right points to the probability set on the slider. ---- */
  const r3 = (ctx, v) => { const t = now();
    const cw = chip(ctx, 36, 146, 16); txt(ctx, W('emails with the word'), 46 + cw, 146, INK, 17);
    panel(ctx, 28, 162, 292, 180, '#fff7f1', '#f1c4a3'); fitTxt(ctx, W('spam') + ': 180', 42, 188, 260, SPAM, 18);
    for (let i = 0; i < 180; i++) { const c = i % 20, r = Math.floor(i / 20); ctx.fillStyle = SPAM; ctx.fillRect(42 + c * 13.4, 202 + r * 14.6, 10, 10); }
    panel(ctx, 28, 356, 292, 84, '#f2f7fd', '#a9c8ea'); fitTxt(ctx, W('normal') + ': 35', 42, 382, 260, HAM, 18);
    for (let i = 0; i < 35; i++) { const c = i % 20, r = Math.floor(i / 20); ctx.fillStyle = HAM; ctx.fillRect(42 + c * 13.4, 396 + r * 14.6, 10, 10); }
    magnifier(ctx, 170 + 120 * Math.sin(t * 0.5), 300 + 110 * Math.sin(t * 0.37 + 1));
    // dial 0–100 %
    const X = 690, Y = 452, R = 150; ctx.lineWidth = 18; ctx.strokeStyle = '#f1eefb'; ctx.beginPath(); ctx.arc(X, Y, R, Math.PI, TAU); ctx.stroke();
    ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X, Y, R + 9, Math.PI, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(X, Y, R - 9, Math.PI, TAU); ctx.stroke();
    for (let k = 0; k <= 20; k++) { const a = Math.PI + k / 20 * Math.PI, r0 = R - 9 - (k % 5 ? 6 : 14); line(ctx, X + r0 * Math.cos(a), Y + r0 * Math.sin(a), X + (R - 9) * Math.cos(a), Y + (R - 9) * Math.sin(a), SOFT, 1.5); }
    [0, 25, 50, 75, 100].forEach(k => { const a = Math.PI + k / 100 * Math.PI; txt(ctx, String(k), X + (R + 28) * Math.cos(a), Y + (R + 28) * Math.sin(a) + 6, SOFT, 14, 'center'); });
    const a = Math.PI + clamp(v, 0, 100) / 100 * Math.PI + 0.012 * Math.sin(t * 3); line(ctx, X, Y, X + (R - 26) * Math.cos(a), Y + (R - 26) * Math.sin(a), VIO, 5); circ(ctx, X, Y, 9, VIO);
    fitTxt(ctx, 'P(' + W('spam') + ' | ' + W('prize') + ') (%)', X, Y + 34, 330, INK, 17, 'center'); };

  /* ---- R4 (choice): four possible first questions, each splitting the same 20 training emails (10 spam, 10 normal).
          Emails drop from the root down both branches in every panel alike. ---- */
  const SPLITS = [[[6, 5], [4, 5]], [[7, 7], [3, 3]], [[9, 1], [1, 9]], [[4, 6], [6, 4]]];
  const r4 = ctx => { const t = now();
    SPLITS.forEach((sp, i) => { const px = 22 + (i % 2) * 246, py = 112 + Math.floor(i / 2) * 196, w = 236, h = 186; panel(ctx, px, py, w, h, '#fff', '#d6d0ee');
      txt(ctx, 'ABCD'[i], px + 14, py + 28, VIO, 22);
      const rx = px + w / 2, ry = py + 30; ctx.fillStyle = '#efeaff'; U.rr(ctx, rx - 46, ry - 18, 92, 34, 10); ctx.fill(); ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, '10', rx - 22, ry + 6, SPAM, 17, 'center'); txt(ctx, '10', rx + 22, ry + 6, HAM, 17, 'center'); line(ctx, rx, ry - 12, rx, ry + 12, PANEL, 1.5);
      sp.forEach(([s, n], j) => { const bx = px + 10 + j * 112, by = py + 82, bw = 104, bh = 96, cx = bx + bw / 2;
        line(ctx, rx + (j ? 18 : -18), ry + 16, cx, by, PANEL, 2);
        const q = ((t * 0.35 + j * 0.5 + i * 0.13) % 1); mini(ctx, rx + (j ? 18 : -18) + (cx - rx - (j ? 18 : -18)) * q - 7, ry + 16 + (by - ry - 16) * q - 5, 14, 10, '#b9aee0');
        ctx.fillStyle = '#faf9fe'; U.rr(ctx, bx, by, bw, bh, 10); ctx.fill(); ctx.strokeStyle = '#d6d0ee'; ctx.lineWidth = 1.5; ctx.stroke();
        txt(ctx, W(j ? 'no' : 'yes'), cx, by + 18, SOFT, 14, 'center');
        for (let k = 0; k < s + n; k++) { const c = k % 5, r = Math.floor(k / 5); mini(ctx, bx + 8 + c * 18.5, by + 26 + r * 16, 15, 11, k < s ? SPAM : HAM); }
        txt(ctx, s + ' | ' + n, cx, by + bh - 6, INK, 15, 'center'); }); });
    };

  /* ---- R5 and R6: the test. New emails ride into the filter and out to the inbox or the spam folder.
          Inbox: 6 missed spam among normal mail; spam folder: 54 spam and 18 normal (72 flagged).
          R5 rings every real spam email; R6 rings the whole spam folder. ---- */
  const INMIX = new Set([3, 14, 20, 29, 37, 44]);            // missed spam in the 48-icon inbox
  const SPMIX = new Set([2, 7, 11, 16, 21, 25, 30, 34, 39, 42, 47, 51, 55, 60, 63, 66, 69, 71]);   // 18 normal emails wrongly in the 72-icon spam folder
  const testScene = (ctx, mode) => { const t = now();
    belt(ctx, [[34, 300], [70, 300]]); ride(ctx, [[30, 300], [78, 300]], 1, 22, 0, 24, 16);
    filterBox(ctx, 70, 232, 130, 140);
    // flows out to the two folders
    const ta = [[200, 280], [222, 280], [222, 205], [238, 205]], tb = [[200, 325], [222, 325], [222, 390], [238, 390]]; track(ctx, ta); track(ctx, tb);
    ride(ctx, ta, 1, 22, 0.2, 18, 12); ride(ctx, tb, 1, 22, 0.7, 18, 12);
    // inbox
    panel(ctx, 238, 118, 262, 168, '#f7f9fe', '#a9c8ea'); txt(ctx, W('inbox'), 252, 142, HAM, 17);
    for (let i = 0; i < 48; i++) { const x = 252 + (i % 12) * 20, y = 156 + Math.floor(i / 12) * 30, sp = INMIX.has(i); mini(ctx, x, y, 16, 11, sp ? SPAM : HAM);
      if (mode === 5 && sp) { ctx.strokeStyle = '#b4531a'; ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]); ctx.lineDashOffset = -t * 6; ctx.strokeRect(x - 2, y - 3, 20, 17); ctx.setLineDash([]); ctx.lineDashOffset = 0; } }
    // spam folder
    const fx = 238, fy = 298, fw = 262, fh = 202;
    panel(ctx, fx, fy, fw, fh, '#fff7f1', '#f1c4a3'); txt(ctx, W('spam folder'), 252, fy + 24, SPAM, 17);
    for (let i = 0; i < 72; i++) { const x = 252 + (i % 12) * 20, y = fy + 40 + Math.floor(i / 12) * 26, nm = SPMIX.has(i); mini(ctx, x, y, 15, 11, nm ? HAM : SPAM);
      if (mode === 5 && !nm) { ctx.strokeStyle = '#b4531a'; ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]); ctx.lineDashOffset = -t * 6; ctx.strokeRect(x - 1.5, y - 3, 18, 17); ctx.setLineDash([]); ctx.lineDashOffset = 0; } }
    if (mode === 6) { ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.setLineDash([9, 6]); ctx.lineDashOffset = -t * 12; U.rr(ctx, fx - 6, fy - 6, fw + 12, fh + 12, 18); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; }
    return { fx, fy }; };
  const r5 = (ctx, v) => { testScene(ctx, 5); legend(ctx, 30, 470);
    txt(ctx, W('real spam') + ': 60', 540, 228, '#b4531a', 18); pbar(ctx, v, W('recall') + ' (%)'); };
  const r6 = (ctx, v) => { testScene(ctx, 6); legend(ctx, 30, 470);
    txt(ctx, W('flagged') + ': 72', 540, 228, VIO, 18); pbar(ctx, v, W('precision') + ' (%)'); };

  /* ---- R7 (choice): the same filter scored on its training emails and on new emails; test envelopes drop into both bars ---- */
  const r7 = ctx => { const t = now(), base = 450, top = 220, H0 = base - top;
    fitTxt(ctx, W('right answers') + ' (%)', 270, 508, 420, INK, 17, 'center');
    [0, 50, 100].forEach(k => { const y = base - H0 * k / 100; line(ctx, 60, y, 480, y, '#ebe8f5', 1.5); txt(ctx, String(k), 52, y + 5, SOFT, 14, 'right'); });
    [[100, 'training emails', 120], [70, 'new emails', 310]].forEach(([p, key, x]) => { const hgt = H0 * p / 100;
      ctx.fillStyle = '#b6a4f2'; U.rr(ctx, x, base - hgt, 110, hgt, 10); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, p + ' %', x + 55, base - hgt - 12, VIO, 20, 'center');
      const q = (t * 0.4 + (x > 200 ? 0.5 : 0)) % 1, ex = x + 55 - 13, ey = 118 + q * Math.max(0, base - hgt - 185); ctx.globalAlpha = q < 0.85 ? 1 : (1 - q) / 0.15; env(ctx, ex, ey, 26, 17); ctx.globalAlpha = 1;
      fitTxt(ctx, W(key), x + 55, base + 28, 170, INK, 16, 'center'); });
    line(ctx, 60, base, 480, base, SOFT, 2); };

  /* ---- R8 (choice): the filter at work with a strictness knob that turns slowly to and fro ---- */
  const r8 = ctx => { testScene(ctx, 0); legend(ctx, 30, 470);
    const t = now(), kx = 135, ky = 182, a = -Math.PI / 2 + 0.9 * Math.sin(t * 0.6);
    circ(ctx, kx, ky, 22, '#fff', '#7b6aa8', 3);
    for (let k = -4; k <= 4; k++) { const b = -Math.PI / 2 + k * 0.3; line(ctx, kx + 26 * Math.cos(b), ky + 26 * Math.sin(b), kx + 32 * Math.cos(b), ky + 32 * Math.sin(b), SOFT, 1.5); }
    line(ctx, kx, ky, kx + 17 * Math.cos(a), ky + 17 * Math.sin(a), VIO, 4); line(ctx, kx, ky + 22, kx, 232, '#9d8fd6', 3);
    fitTxt(ctx, W('strictness'), kx, ky - 42, 190, VIO, 15, 'center'); };

  /* ================= H168 · Spam filters ================= */
  G('w-ai')('H168', 'hsspam', '📧', 'Spam Filter', 'How a Spam Filter Learns: Bayes\' Rule, Precision and Recall',
    'A spam filter is a <b>classifier</b>: it learns from <b>training emails</b> that people have already labelled spam or normal. The share of spam among the training emails gives its starting guess, the <b>prior</b> P(spam). It also counts how often each word turns up in spam and in normal mail, and <b>Bayes\' rule</b> turns such a clue into a new probability: P(spam | word) = (spam emails with the word) ÷ (all emails with the word). Another kind of classifier, a <b>decision tree</b>, sorts an email by asking a chain of yes/no questions about it. A filter is scored on emails it has <b>not</b> seen in training: <b>recall</b> is the share of all real spam that it catches, and <b>precision</b> is the share of the emails it flags that really are spam.',
    'P(spam) = spam ÷ all emails      emails with a word = P(word | spam) × spam + P(word | normal) × normal      P(spam | word) = spam with the word ÷ all with the word      recall = spam caught ÷ all real spam      precision = real spam flagged ÷ all flagged',
    'Turn percentages into counts first: 60 % of 300 means 0.6 × 300. For a probability "given" something, divide by the size of the group you are looking inside. Recall looks inside all real spam; precision looks inside everything the filter flagged.',
    'Make up 20 short messages and label each one "important" or "not important". Find a yes/no question that sorts them well, then try your rule on 10 new messages and count how many it gets right.',
    [ pic('Starting guess', 'A filter learns from <b>1000</b> training emails that people have labelled. <b>300</b> of them are labelled spam. Before it looks at any words, what is its starting guess P(spam) for a new email, in %?', 30, [0, 100, 1, 'P(spam) from training (%)'],
        'P(spam) = 300 ÷ 1000 = 0.3 = 30 %. This starting guess is called the prior: it is what the filter believes before it reads any clue in the email.', r1),
      pic('Counting a clue word', 'Of the <b>1000</b> training emails, <b>300</b> are spam and <b>700</b> are normal. The word "prize" appears in <b>60 %</b> of the spam and in <b>5 %</b> of the normal emails. How many training emails contain "prize"?', 215, [0, 1000, 5, 'emails with the clue word'],
        'Spam with "prize": 60 % × 300 = 0.6 × 300 = 180. Normal with "prize": 5 % × 700 = 0.05 × 700 = 35. Together 180 + 35 = 215 emails contain the word.', r2),
      pic('Bayes\' rule', 'Exactly <b>215</b> training emails contain "prize": <b>180</b> spam and <b>35</b> normal. A new email contains "prize". What is P(spam | "prize"), the chance that it is spam, in %?', 83.7, [0, 100, 0.1, 'P(spam | clue word) (%)'],
        'Look only inside the 215 emails with the word: P(spam | "prize") = 180 ÷ 215 ≈ 0.837 = 83.7 %. This is Bayes\' rule: 0.6 × 0.3 ÷ 0.215 ≈ 0.837. The clue raised the chance from the prior of 30 % to about 84 %.', r3),
      chp('First question', 'A <b>decision tree</b> sorts emails with yes/no questions. Each panel shows how one question would split the same <b>20</b> training emails: <b>10</b> spam (orange) and <b>10</b> normal (blue). Which question should the tree ask first?', ['Has a link?', 'Sent on a weekday?', 'Contains "prize"?', 'Longer than 100 words?'], 3,
        '"Contains prize?" leaves 9 spam + 1 normal on the yes side and 1 spam + 9 normal on the no side, so each group is 90 % one kind. The others leave mixed groups, such as 6 + 5 and 4 + 5 for "has a link?". The tree asks first the question that leaves the purest groups.', r4),
      pic('Recall', 'The filter is tested on new emails it has never seen. They include <b>60</b> spam emails, and the filter catches <b>54</b> of them (sends them to the spam folder). Recall is the share of all real spam that it catches. What is its recall, in %?', 90, [0, 100, 1, 'recall of the filter (%)'],
        'Recall = spam caught ÷ all real spam = 54 ÷ 60 = 0.9 = 90 %. The other 60 − 54 = 6 spam emails slipped into the inbox.', r5),
      pic('Precision', 'In the same test the filter flagged <b>72</b> emails as spam, and <b>54</b> of them really were spam. Precision is the share of flagged emails that really are spam. What is its precision, in %?', 75, [0, 100, 1, 'precision of the filter (%)'],
        'Precision = real spam flagged ÷ all flagged = 54 ÷ 72 = 0.75 = 75 %. The other 72 − 54 = 18 flagged emails were real mail sent to the spam folder by mistake. A filter can catch most of the spam and still hide a lot of real mail, which is why both recall and precision are measured.', r6),
      chp('Perfect in practice', 'A new filter gets <b>100 %</b> right on its training emails but only <b>70 %</b> right on new emails. What went wrong?', ['The new emails are all mislabelled', 'It memorised the examples: overfitting', 'It needs more computer memory', 'Test it again on the training emails'], 2,
        'Scoring 100 % on emails it has already seen but only 70 % on new ones means it learned details of those exact examples instead of patterns that carry over: overfitting. That is why a model is always tested on data kept aside, never on its own training data.', r7),
      chp('Better safe than sorry', 'Engineers usually tune a spam filter so that it <b>rarely</b> sends a real email to the spam folder, even if a little more spam then reaches the inbox. Why?', ['A spam folder holds only a few emails', 'Spam emails are always harmless', 'It makes the filter learn faster', 'Missing a real email usually costs more'], 4,
        'A real email lost in the spam folder, such as a message from a school or a reply about a job, can cost a lot, while one extra spam in the inbox takes a second to delete. So filters ask for strong evidence before flagging an email: they give up a little recall to keep precision high.', r8) ]);
})();
