/* ================= HIGH SCHOOL · Real world · AI & Robotics · Language models (syllabus topic H171) =================
   How a language model writes: text is split into tokens, the model gives every possible next token a score,
   softmax turns the scores into probabilities, temperature changes how adventurous the pick is, the context window
   limits how much it can see at once, and it can write fluent text that is false.
   Eight rounds (five sliders, three four-way choices). Motion: token tiles travelling into a small network,
   signals pulsing through it, a page being scanned, dots flowing along probability bars, a context window sliding
   along a long book, an answer being written tile by tile. No real chatbot or company names. Placed in AI & Robotics. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · AI & Robotics · Language Models';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, FONT = s => '800 ' + s + 'px "Nunito", Nunito, "Noto Sans", sans-serif';
  const TILE = ['#8fb8f0', '#f2b880', '#9fd8a8', '#c7a8f0', '#f0a8b8'], WIRE = '#d6d0ee', GREY = '#c3c8d6';
  // canvas words: keys carry a "w: " prefix so they never clash with the same English word used elsewhere on the site
  const W = k => { const s = T('w: ' + k); return s.indexOf('w: ') === 0 ? k : s; };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const pulse = (ctx, x0, y0, x1, y1, k, col, R = 4) => { k = ((k % 1) + 1) % 1; dot(ctx, x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, col, R); };
  const panel = (ctx, x, y, w, h, fill = 'rgba(255,255,255,.92)', stroke = '#d6d0ee') => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); };
  const data = (ctx, list, x, y, col = VIO, size = 19) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, size));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const width = (ctx, s, size) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  // text that shrinks to fit a width
  const fitTxt = (ctx, s, x, y, maxW, col = INK, size = 18, align = 'left') => { let z = size; while (z > 10 && width(ctx, s, z) > maxW) z--; txt(ctx, s, x, y, col, z, align); };
  // a token tile: a coloured rounded block with a short grey "text" bar inside
  const tile = (ctx, x, y, w, h, col) => { ctx.fillStyle = col; U.rr(ctx, x, y, w, h, 6); ctx.fill(); ctx.fillStyle = 'rgba(43,35,64,.28)'; U.rr(ctx, x + 6, y + h / 2 - 2.5, Math.max(4, w - 12), 5, 2.5); ctx.fill(); };

  /* ---- a small neural network in a panel: signals pulse from layer to layer (same speed in every round) ---- */
  const LAYERS = [3, 4, 4, 3];
  const net = (ctx, x, y, w, h) => { const sp = Math.min(46, (h - 40) / 4), nr = Math.min(9, sp * 0.42); const t = now(); panel(ctx, x, y, w, h, '#f6f3ff', '#b9aee0');
    const P = LAYERS.map((n, i) => { const cx = x + 30 + i * (w - 60) / (LAYERS.length - 1); return Array.from({ length:n }, (_, j) => [cx, y + h / 2 + (j - (n - 1) / 2) * sp]); });
    for (let i = 0; i < P.length - 1; i++) P[i].forEach(([a, b], j) => P[i + 1].forEach(([c, d], k) => { line(ctx, a, b, c, d, WIRE, 1.5);
      if ((j + k + i) % 3 === 0) pulse(ctx, a, b, c, d, t * 0.6 + (j * 0.31 + k * 0.17 + i * 0.4), '#9a7ff0', 3); }));
    P.forEach(col => col.forEach(([a, b]) => circ(ctx, a, b, nr, '#fff', VIO, 2.5))); return P; };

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

  /* ---- R1 (choice): a stack of training text; token tiles ride a belt into the network. No output is shown. ---- */
  const r1 = ctx => { const t = now();
    for (let j = 0; j < 5; j++) { const k = (t * 0.22 + j / 5) % 1; tile(ctx, 150 + k * 120, 274, 26, 20, TILE[j % 5]); }
    line(ctx, 150, 298, 270, 298, GREY, 3);
    // stacked pages of text
    for (let p = 2; p >= 0; p--) { const x = 36 + p * 10, y = 160 + p * 12; ctx.fillStyle = '#fff'; U.rr(ctx, x, y, 110, 150, 8); ctx.fill(); ctx.strokeStyle = '#9aa0b5'; ctx.lineWidth = 2; ctx.stroke();
      if (p === 0) for (let l = 0; l < 9; l++) { ctx.fillStyle = GREY; U.rr(ctx, x + 12, y + 16 + l * 14, 86 - ((l * 37) % 30), 5, 2.5); ctx.fill(); } }
    for (let s = 0; s < 4; s++) { ctx.fillStyle = '#fff'; U.rr(ctx, 40 + s * 22, 350 + (s % 2) * 6, 70, 92, 6); ctx.fill(); ctx.strokeStyle = '#c2c6d4'; ctx.lineWidth = 1.5; ctx.stroke(); }
    for (let l = 0; l < 5; l++) { ctx.fillStyle = GREY; U.rr(ctx, 114, 368 + l * 13, 46 - (l * 11) % 20, 4, 2); ctx.fill(); }
    net(ctx, 272, 160, 214, 280); };

  /* ---- R2: three words become four tokens (one word splits); a page is scanned; the grid counts tokens set on the slider ---- */
  const r2 = (ctx, v) => { const t = now();
    txt(ctx, W('words'), 40, 192, SOFT, 17); txt(ctx, W('tokens'), 40, 282, SOFT, 17);
    const WW = [90, 150, 100], X0 = 150, gap = 16, g = 4 + 4 * Math.sin(t * 1.6);
    let x = X0; WW.forEach((w, i) => { ctx.fillStyle = '#efeaff'; U.rr(ctx, x, 165, w, 40, 12); ctx.fill(); ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#b9aee0'; U.rr(ctx, x + 14, 182, w - 28, 6, 3); ctx.fill();
      if (i === 1) { const a = (w - g) * 0.48, b = w - g - a; line(ctx, x + w * 0.3, 205, x + a / 2, 255, '#b9aee0', 1.5); line(ctx, x + w * 0.7, 205, x + a + g + b / 2, 255, '#b9aee0', 1.5);
        tile(ctx, x, 255, a, 34, TILE[1]); tile(ctx, x + a + g, 255, b, 34, TILE[2]); }
      else { line(ctx, x + w / 2, 205, x + w / 2, 255, '#b9aee0', 1.5); tile(ctx, x, 255, w, 34, TILE[i === 0 ? 0 : 3]); }
      x += w + gap; });
    data(ctx, ['3 ' + W('words') + ' ≈ 4 ' + W('tokens')], 40, 345);
    // the essay page, scanned line by line
    const px = 520, py = 330, pw = 140, ph = 150; txt(ctx, '3000 ' + W('words'), px + pw / 2, py - 12, VIO, 17, 'center');
    ctx.fillStyle = '#fff'; U.rr(ctx, px, py, pw, ph, 8); ctx.fill(); ctx.strokeStyle = '#9aa0b5'; ctx.lineWidth = 2; ctx.stroke();
    const sl = (t * 1.2) % 9; ctx.fillStyle = 'rgba(123,92,255,.16)'; ctx.fillRect(px + 4, py + 12 + Math.floor(sl) * 14.5, pw - 8, 13);
    for (let l = 0; l < 9; l++) { ctx.fillStyle = GREY; U.rr(ctx, px + 12, py + 16 + l * 14.5, pw - 24 - ((l * 29) % 34), 5, 2.5); ctx.fill(); }
    arrow(ctx, px + pw + 6, py + ph / 2, 698, py + ph / 2, '#b9aee0', 3);
    // token counter: 80 cells, each = 100 tokens; a gentle shimmer runs through the filled ones
    const n = Math.round(clamp(v, 0, 8000) / 100), gx = 705, gy = 214, cw = 21.5, chh = 30;
    for (let i = 0; i < 80; i++) { const c = i % 10, r = Math.floor(i / 10), x1 = gx + c * cw, y1 = gy + r * chh;
      if (i < n) { ctx.fillStyle = TILE[(c + r) % 5]; U.rr(ctx, x1, y1, cw - 3, chh - 4, 4); ctx.fill(); const s = 0.5 + 0.5 * Math.sin(t * 2 - i * 0.35); ctx.fillStyle = 'rgba(255,255,255,' + (0.35 * s).toFixed(2) + ')'; U.rr(ctx, x1, y1, cw - 3, chh - 4, 4); ctx.fill(); }
      else { ctx.strokeStyle = '#dcd8ea'; ctx.lineWidth = 1.2; U.rr(ctx, x1 + 0.5, y1 + 0.5, cw - 4, chh - 5, 4); ctx.stroke(); } } };

  /* ---- R3: the sentence so far, the four next-word probabilities as bars, and a ring for the chance set on the slider ---- */
  const WORDS = ['mat', 'floor', 'sofa', 'moon'], PR = [0.5, 0.3, 0.15, 0.05];
  const sentence = (ctx, x, y, w) => { panel(ctx, x, y, w, 52, '#fff', '#b9aee0'); fitTxt(ctx, W('The cat sat on the ___'), x + 18, y + 35, w - 36, INK, 24); };
  const r3 = (ctx, v) => { const t = now(); sentence(ctx, 40, 122, 620);
    arrow(ctx, 350, 178, 350, 206, '#b9aee0', 3);
    WORDS.forEach((w, i) => { const y = 222 + i * 62, L = 420 * PR[i]; fitTxt(ctx, W(w), 160, y + 25, 118, INK, 20, 'right');
      ctx.fillStyle = '#eeeaf8'; U.rr(ctx, 175, y, 420, 34, 8); ctx.fill(); ctx.fillStyle = TILE[i]; U.rr(ctx, 175, y, L, 34, 8); ctx.fill();
      for (let j = 0; j < 2; j++) { const k = (t * 0.35 + j * 0.5 + i * 0.13) % 1; dot(ctx, 175 + 6 + k * (L - 12), y + 17, 'rgba(255,255,255,.85)', 3.5); }
      txt(ctx, PR[i].toFixed(2), 175 + L + 10, y + 24, SOFT, 18); });
    // the ring: chance set on the slider
    const cx = 810, cy = 340, R = 92, f = clamp(v, 0, 100) / 100; circ(ctx, cx, cy, R, null, '#eeeaf8', 26);
    if (f > 0) { ctx.strokeStyle = VIO; ctx.lineWidth = 26; ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + f * TAU); ctx.stroke(); }
    fitTxt(ctx, W('mat') + ' / ' + W('floor'), cx, cy + 7, 120, VIO, 20, 'center'); txt(ctx, '%', cx, cy + R + 44, SOFT, 18, 'center'); };

  /* ---- R4: two scores go through softmax; the split column shows the probabilities set on the slider ---- */
  const r4 = (ctx, v) => { const t = now(), base = 400, k = 60;
    line(ctx, 60, base, 290, base, SOFT, 2);
    [[110, 2, 'mat', TILE[0]], [230, 0, 'floor', TILE[1]]].forEach(([x, s, w, col]) => { const h = s * k;
      if (h > 0) { ctx.fillStyle = col; U.rr(ctx, x - 30, base - h, 60, h, 6); ctx.fill(); } else line(ctx, x - 30, base - 2, x + 30, base - 2, col, 5);
      txt(ctx, 's = ' + s, x, base - h - 14, VIO, 19, 'center'); fitTxt(ctx, W(w), x, base + 28, 110, INK, 19, 'center'); });
    panel(ctx, 330, 255, 170, 100, '#f6f3ff', '#b9aee0'); txt(ctx, 'eˢ ÷ Σeˢ', 415, 314, VIO, 26, 'center');
    arrow(ctx, 270, 330, 326, 312, '#b9aee0', 3); arrow(ctx, 146, 300, 326, 296, '#b9aee0', 3);
    for (let j = 0; j < 2; j++) { pulse(ctx, 146, 300, 322, 296, t * 0.4 + j * 0.5, '#9a7ff0', 4); pulse(ctx, 270, 330, 322, 313, t * 0.4 + j * 0.5 + 0.25, '#9a7ff0', 4); }
    arrow(ctx, 502, 305, 552, 305, '#b9aee0', 3); pulse(ctx, 502, 305, 548, 305, t * 0.4, '#9a7ff0', 4);
    // split column: mat from the bottom (v %), floor above it
    const cx0 = 560, cy0 = 200, cwd = 80, chg = 280, hm = chg * clamp(v, 0, 100) / 100;
    ctx.fillStyle = TILE[1]; U.rr(ctx, cx0, cy0, cwd, chg, 10); ctx.fill(); ctx.fillStyle = TILE[0]; U.rr(ctx, cx0, cy0 + chg - hm, cwd, hm, 10); ctx.fill();
    line(ctx, cx0, cy0 + chg - hm, cx0 + cwd, cy0 + chg - hm, '#fff', 3); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; U.rr(ctx, cx0, cy0, cwd, chg, 10); ctx.stroke();
    fitTxt(ctx, W('mat'), cx0 + cwd + 12, cy0 + chg - hm / 2 + 6, 100, INK, 18); if (chg - hm > 22) fitTxt(ctx, W('floor'), cx0 + cwd + 12, cy0 + (chg - hm) / 2 + 6, 100, INK, 18);
    data(ctx, ['e ≈ 2.718'], 760, 250); };

  /* ---- R5 (choice): the network, a temperature knob, and next-word bars at the usual setting (the knob does not move) ---- */
  const r5 = ctx => { const t = now(); net(ctx, 40, 130, 250, 200);
    const cx = 395, cy = 235;
    // knob
    circ(ctx, cx, cy, 52, '#fff', '#7b6aa8', 3); for (let i = 0; i <= 10; i++) { const a = Math.PI * 0.75 + i / 10 * Math.PI * 1.5; line(ctx, cx + 58 * Math.cos(a), cy + 58 * Math.sin(a), cx + 66 * Math.cos(a), cy + 66 * Math.sin(a), SOFT, 2); }
    circ(ctx, cx, cy, 36, '#efeaff', VIO, 2.5); const a0 = Math.PI * 1.5; line(ctx, cx, cy, cx + 30 * Math.cos(a0), cy + 30 * Math.sin(a0), VIO, 5);
    // thermometer icon beside the knob
    const tx = 474, ty = 270; ctx.fillStyle = '#fff'; U.rr(ctx, tx - 8, ty - 96, 16, 96, 8); ctx.fill(); ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.stroke(); circ(ctx, tx, ty + 6, 13, RED, SOFT, 2); ctx.fillStyle = RED; ctx.fillRect(tx - 3.5, ty - 50, 7, 52);
    line(ctx, cx + 52, cy, tx - 12, cy, '#b9aee0', 2);
    // next-word bars below the network
    const base = 490; line(ctx, 60, base, 330, base, SOFT, 2); arrow(ctx, 165, 334, 165, 356, '#b9aee0', 3);
    PR.forEach((p, i) => { const x = 80 + i * 62, h = 220 * p; ctx.fillStyle = TILE[i]; U.rr(ctx, x, base - h, 44, h, 6); ctx.fill();
      const k = (t * 0.35 + i * 0.21) % 1; dot(ctx, x + 22, base - 6 - k * Math.max(0, h - 12), 'rgba(255,255,255,.85)', 3.5); }); };

  /* ---- R6: a long book with the context window sliding along it; the slider stacks up window cards ---- */
  const BOOKX = 40, BOOKW = 640, WINW = BOOKW * 8000 / 120000;
  const MARKS = Array.from({ length:120 }, (_, i) => [BOOKX + 4 + i * (BOOKW - 8) / 120, 8 + ((i * 53) % 17), 8 + ((i * 31) % 13)]);
  const r6 = (ctx, v) => { const t = now();
    txt(ctx, W('book') + ' · 120 000 ' + W('tokens'), BOOKX, 212, SOFT, 17);
    ctx.fillStyle = '#fff'; U.rr(ctx, BOOKX, 224, BOOKW, 56, 8); ctx.fill(); ctx.strokeStyle = '#9aa0b5'; ctx.lineWidth = 2; ctx.stroke();
    MARKS.forEach(([x, a, b]) => { line(ctx, x, 224 + a, x, 224 + a + 10, GREY, 2); line(ctx, x, 280 - b - 10, x, 280 - b, GREY, 2); });
    const wx = BOOKX + (0.5 - 0.5 * Math.cos(t * 0.3)) * (BOOKW - WINW);
    ctx.fillStyle = 'rgba(123,92,255,.18)'; ctx.fillRect(wx, 218, WINW, 68); ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.strokeRect(wx, 218, WINW, 68);
    const lab = W('context window') + ' · 8000', lw = width(ctx, lab, 16), lx = clamp(wx + WINW / 2, BOOKX + lw / 2, BOOKX + BOOKW - lw / 2);
    line(ctx, wx + WINW / 2, 288, lx, 300, VIO, 1.5); txt(ctx, lab, lx, 318, VIO, 16, 'center');
    // window cards set on the slider: 12 to a row
    const n = Math.round(clamp(v, 0, 40));
    for (let i = 0; i < n; i++) { const c = i % 12, r = Math.floor(i / 12), x = 40 + c * 50, y = 344 + r * 40; ctx.fillStyle = '#f3efff'; U.rr(ctx, x, y, 42, 32, 6); ctx.fill(); ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.stroke();
      for (let l = 0; l < 3; l++) { ctx.fillStyle = '#c9bdf2'; U.rr(ctx, x + 7, y + 7 + l * 7, 28 - l * 5, 3, 1.5); ctx.fill(); } } };

  /* ---- R7: an answer written tile by tile at a steady pace; the clock shades the time set on the slider ---- */
  const r7 = (ctx, v) => { const t = now(); panel(ctx, 40, 130, 450, 360, '#fff', '#b9aee0');
    const rows = 9, per = 8, total = rows * per, f = (total + t * 5) % (total + 10), shown = Math.min(total, Math.floor(f));
    for (let i = 0; i < shown; i++) { const r = Math.floor(i / per), c = i % per, w = 36 + ((i * 23) % 22); let x = 60; for (let j = 0; j < c; j++) x += 36 + (((r * per + j) * 23) % 22) + 8;
      if (x + w < 474) tile(ctx, x, 150 + r * 37, w, 26, TILE[i % 5]); }
    data(ctx, ['50 ' + W('tokens') + '/s', '4000 ' + W('tokens')], 520, 250);
    const x = 805, y = 370, R = 104; circ(ctx, x, y, R, '#fff', '#5d6475', 3); const a0 = -Math.PI / 2, a1 = a0 + clamp(v, 0, 200) / 200 * TAU;
    ctx.fillStyle = 'rgba(123,92,255,.22)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 4, a0, a1); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 200; k += 10) { const a = a0 + k / 200 * TAU, L = k % 50 ? 8 : 14; line(ctx, x + (R - L) * Math.cos(a), y + (R - L) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), '#5d6475', 2); }
    [0, 50, 100, 150].forEach(k => { const a = a0 + k / 200 * TAU; txt(ctx, String(k), x + (R - 32) * Math.cos(a), y + (R - 32) * Math.sin(a) + 6, SOFT, 15, 'center'); });
    line(ctx, x, y, x + (R - 20) * Math.cos(a1), y + (R - 20) * Math.sin(a1), VIO, 4); dot(ctx, x, y, VIO, 5); txt(ctx, 's', x + R + 10, y + R - 4, SOFT, 16); };

  /* ---- R8 (choice): the model writes a fluent paragraph in a speech bubble, tile by tile ---- */
  const r8 = ctx => { const t = now();
    ctx.fillStyle = '#fff'; U.rr(ctx, 40, 120, 450, 236, 18); ctx.fill(); ctx.beginPath(); ctx.moveTo(110, 354); ctx.lineTo(100, 384); ctx.lineTo(150, 354); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2.5; U.rr(ctx, 40, 120, 450, 236, 18); ctx.stroke(); ctx.beginPath(); ctx.moveTo(110, 357); ctx.lineTo(100, 384); ctx.lineTo(150, 357); ctx.stroke();
    const LW = [[70, 54, 88, 46, 60], [52, 80, 40, 70, 66], [90, 48, 58, 72], [60, 44, 84, 50, 62], [76, 58, 64], [48, 70, 56, 82, 40], [66, 52, 74]];
    const total = LW.reduce((s, r) => s + r.length, 0), f = (total + t * 3) % (total + 8); let n = Math.min(total, Math.floor(f));
    LW.forEach((r, i) => { let x = 66; r.forEach(w => { if (n-- > 0) { ctx.fillStyle = i === 2 || i === 4 ? '#b3a8d6' : GREY; U.rr(ctx, x, 144 + i * 30, w, 12, 6); ctx.fill(); } x += w + 10; }); });
    net(ctx, 40, 388, 230, 118); };

  /* ================= H171 · Language models ================= */
  G('w-ai')('H171', 'hsllm', '💬', 'Next-Word Machine', 'How a Language Model Writes: Tokens, Probabilities, Softmax',
    'A language model reads and writes text as <b>tokens</b>: whole words, pieces of longer words, or punctuation. For every token it could write next, it works out a <b>score</b>, and <b>softmax</b> turns the scores into probabilities with <b>p = eˢ ÷ (sum of all eˢ)</b>, so they are all positive and add up to 100 %. When two different words could come next, the chance of "this one or that one" is the <b>sum</b> of their chances. The model can only look at a limited <b>context window</b> of tokens at a time, and it writes its answer one token after another at a steady rate. It is trained on huge amounts of text to <b>predict the next token</b> from the ones before; it learns patterns, not a checked list of facts. A setting called <b>temperature</b> changes how it picks: a low temperature almost always takes the top word, while a high one flattens the probabilities and gives more varied, surprising text. Because it writes what is <b>likely</b>, not what is checked, it can produce fluent text that is false (a "hallucination"), so check important claims against reliable sources.',
    'tokens ≈ words × 4 ÷ 3      P(A or B) = P(A) + P(B)      softmax: p = eˢ ÷ Σeˢ      windows = book tokens ÷ window size      time = tokens ÷ rate',
    'Chances of different next words simply add. For softmax, raise e to each score, then divide one result by the total. Turn a ratio such as 3 words : 4 tokens into a multiplication.',
    'Type the start of a sentence on a phone keyboard and watch the three suggested next words: that is a tiny next-word predictor. Change one word at the start and see how the suggestions change.',
    [ chp('What is it practising?', 'A language model is trained on a huge amount of text. During training, what is it practising, over and over again?', ['Looking up answers in a fact database', 'Predicting the next token from those before', 'Searching the web for every answer', 'Memorising whole books word for word'], 2,
        'Training hides the next token, lets the model give probabilities for it, then nudges billions of numbers (weights) so the real next token gets a higher probability. Repeated on huge amounts of text, this teaches grammar, style and many facts, but the model never stores a checked list of facts.', r1),
      pic('Counting tokens', 'A model reads text as <b>tokens</b>: whole words or pieces of words. In English, about <b>3 words</b> make <b>4 tokens</b>. About how many tokens is a <b>3000-word</b> essay?', 4000, [0, 8000, 100, 'tokens in the essay'],
        'tokens ≈ words × 4 ÷ 3 = 3000 × 4 ÷ 3 = 4000 tokens. Long or rare words are split into several pieces, so there are more tokens than words.', r2),
      pic('Mat or floor?', 'After "The cat sat on the" the model gives these next-word probabilities: <b>mat 0.50</b>, <b>floor 0.30</b>, <b>sofa 0.15</b>, <b>moon 0.05</b>. What is the chance that the next word is <b>mat or floor</b>, in %?', 80, [0, 100, 5, 'chance of mat or floor (%)'],
        'Only one word can come next, so the chances add: 0.50 + 0.30 = 0.80 = 80 %. All four together make 0.50 + 0.30 + 0.15 + 0.05 = 1, which is 100 %.', r3),
      pic('Softmax', 'Before softmax the model gives two words scores: <b>mat = 2</b> and <b>floor = 0</b>. Softmax turns each score s into <b>eˢ</b> and divides it by the total of all the eˢ values. Using <b>e ≈ 2.718</b>, set the probability of mat, in %.', 88.1, [50, 100, 0.1, 'chance of mat (%)'],
        'e² ≈ 2.718² ≈ 7.389 and e⁰ = 1, so P(mat) = 7.389 ÷ (7.389 + 1) = 7.389 ÷ 8.389 ≈ 0.881 = 88.1 %. A score gap of just 2 already makes mat about 7.4 times as likely as floor.', r4),
      chp('Turn up the temperature', 'A setting called <b>temperature</b> changes how the model picks from its next-word probabilities. What happens when the temperature is turned <b>up</b>?', ['Sharper: it always picks the top word', 'It learns new facts as it writes', 'It writes faster but the same words', 'Flatter: more varied, surprising words'], 4,
        'The scores are divided by the temperature before softmax. A higher temperature squeezes them closer together, so the probabilities become flatter: less likely words get picked more often and the text becomes more varied and surprising. A low temperature does the opposite and nearly always picks the top word.', r5),
      pic('Context window', 'The model can look at only <b>8000 tokens</b> at a time: its <b>context window</b>. A long novel is about <b>120 000 tokens</b>. How many full windows of text is the novel?', 15, [0, 40, 1, 'windows needed'],
        'windows = 120 000 ÷ 8000 = 15. The model cannot see the whole novel at once, so tools split it into pieces or keep short summaries of the earlier parts.', r6),
      pic('Writing speed', 'A model writes <b>50 tokens per second</b>. How long does it take to write a <b>4000-token</b> answer, in seconds?', 80, [0, 200, 5, 'writing time (s)'],
        'time = tokens ÷ rate = 4000 ÷ 50 = 80 s, about 1 minute 20 seconds. Every token needs a full pass through the network, so long answers take longer.', r7),
      chp('Fluent but false', 'A model writes a smooth paragraph about a famous scientist, with a <b>made-up</b> date and an award the scientist never won: a <b>hallucination</b>. Why does it happen, and what should you do?', ['It wants to fool you; never use it', 'Its memory is full; restart the chat', 'Likely words, not checked facts: check sources', 'It sounds sure, so the facts are right'], 3,
        'The model picks words that are likely to follow, not facts it has checked, so a sentence can sound confident and still be false. It is not trying to fool anyone. Check important claims against reliable sources such as textbooks, official sites or experts.', r8) ]);
})();
