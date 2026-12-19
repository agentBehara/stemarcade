/* ================= Real World · Sports · Cricket: Ball-Tracking Review (syllabus topic H201) =================
   A generic ball-tracking replay (no brand): high-speed camera frames turn into tracked dots, then a dashed predicted path
   runs on from the pad towards the stumps inside an uncertainty cone that widens with distance. Side views are drawn to
   scale (heights in metres); the top view stretches sideways distances so centimetres can be seen, with a ruler in cm;
   the view from behind the stumps is drawn to scale.
   Eight rounds: time between frames, distance between frames, height at the stumps, sideways drift, whether the ball's
   width still clips the stump, how the error grows, what the review does when the overlap is smaller than the error,
   and the error for a longer prediction. The predicted path is only drawn for its first metre (the rest is left to the
   student), the ball is never drawn at its predicted spot before the round that gives it, and the student's own value
   is a ghost ball or a bar on its own scale, so nothing lines up at the answer. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, ORG, BLU } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Real World · Sports · Cricket';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const word = (ctx, key, x, y, col = SOFT, size = 15, align = 'left', maxW = 200) => { const s = T(key); ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { size: w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, color:col, align }); };
  const cball = (ctx, x, y, r = 6, spin = 0.5) => { circ(ctx, x, y, r, '#b8322a', '#7c1f19', 1.2); ctx.save(); ctx.translate(x, y); ctx.rotate(spin);
    ctx.strokeStyle = '#f3e3c8'; ctx.lineWidth = Math.max(1, r * 0.16); ctx.beginPath(); ctx.moveTo(-r * 0.92, -r * 0.18); ctx.lineTo(r * 0.92, -r * 0.18); ctx.moveTo(-r * 0.92, r * 0.18); ctx.lineTo(r * 0.92, r * 0.18); ctx.stroke(); ctx.restore(); };
  const given = (ctx, list, x = 40, y = 150) => { list.forEach(g => { ctx.save(); ctx.font = FONT(19); const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 21, w, 34, 17); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size:19, color:VIO }); x += w + 12; }); };
  const DARK = '#1c2233', TRK = '#7ee0ff', PRED = '#ffd23f';
  // a replay screen: dark panel with a faint grid and a slow scan line
  const screen = (ctx, x, y, w, h) => { ctx.fillStyle = DARK; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.save(); U.rr(ctx, x, y, w, h, 14); ctx.clip();
    ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = 1; for (let gx = x; gx < x + w; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke(); } for (let gy = y; gy < y + h; gy += 40) { ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke(); }
    const sy = y + h * fr(now() / 6); ctx.fillStyle = 'rgba(126,224,255,.06)'; ctx.fillRect(x, sy - 10, w, 20); ctx.restore(); };
  const legend = (ctx, x, y) => { circ(ctx, x, y - 5, 4, TRK); word(ctx, 'tracked', x + 10, y, '#cfe9f5', 13, 'left', 120); ctx.setLineDash([6, 4]); line(ctx, x + 140, y - 5, x + 166, y - 5, PRED, 2.5); ctx.setLineDash([]); word(ctx, 'predicted', x + 172, y, '#f5e7b5', 13, 'left', 130); };

  /* ---- the side view (to scale): x along the pitch from the pad (0 m) to the stumps (L m), heights in metres ---- */
  const side = (x0, xm, L, gy = 418) => { const S = 860 / (xm - x0); return { S, L, X:m => 50 + (m - x0) * S, Y:h => gy - h * S }; };
  const stumpsSide = (ctx, W) => { const x = W.X(W.L); ctx.fillStyle = '#e8d3a3'; ctx.fillRect(x - 0.018 * W.S, W.Y(0.71), 0.036 * W.S, 0.71 * W.S); ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 1.5; ctx.strokeRect(x - 0.018 * W.S, W.Y(0.71), 0.036 * W.S, 0.71 * W.S);
    ctx.fillStyle = '#8a5a2c'; ctx.fillRect(x - 0.04 * W.S, W.Y(0.725), 0.08 * W.S, 0.015 * W.S + 2); };
  const padSide = (ctx, W) => { const x = W.X(0); ctx.fillStyle = 'rgba(250,250,245,.9)'; U.rr(ctx, x - 0.07 * W.S, W.Y(0.62), 0.11 * W.S, 0.6 * W.S, 6); ctx.fill(); ctx.strokeStyle = '#9a9a90'; ctx.lineWidth = 1.5; ctx.stroke();
    for (let k = 1; k < 4; k++) line(ctx, x - 0.05 * W.S, W.Y(0.62 - k * 0.15), x + 0.02 * W.S, W.Y(0.62 - k * 0.15), '#c9c9c0', 1.5); };
  const groundSide = (ctx, W, ticks) => { line(ctx, 40, W.Y(0), 900, W.Y(0), '#8fa07a', 3);
    if (ticks) ticks.forEach(m => { line(ctx, W.X(m), W.Y(0) + 2, W.X(m), W.Y(0) + 8, '#c9d2e3', 1.5); txt(ctx, fmt(m) + ' m', W.X(m), W.Y(0) + 22, '#c9d2e3', 12, 'center'); }); };
  // tracked dots before the pad, revealed frame by frame in a loop (all shown at t = 0); fh(m) gives the height at m
  const tracked = (ctx, W, fh, gap, n, R = 4) => { const u = fr(now() / 4.5), c = u < 0.4 ? n : Math.floor((u - 0.4) / 0.5 * (n + 1));
    for (let k = 0; k < Math.min(n, c); k++) { const m = -(n - 1 - k) * gap - 0.08; circ(ctx, W.X(m), W.Y(fh(m)), R, TRK); } };
  // the dashed predicted path from the pad, drawn on to `upto` metres (it grows in a loop; complete at t = 0)
  const predicted = (ctx, W, fh, upto) => { const u = fr(now() / 4.5), e = u < 0.4 ? upto : upto * cl((u - 0.4) / 0.45, 0, 1);
    ctx.setLineDash([8, 6]); ctx.strokeStyle = PRED; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(W.X(0), W.Y(fh(0))); ctx.lineTo(W.X(e), W.Y(fh(e))); ctx.stroke(); ctx.setLineDash([]); return e; };
  // a ghost ball at the student's height at the stumps
  const ghost = (ctx, x, y, r) => { ctx.globalAlpha = 0.65 + 0.2 * Math.sin(now() * 2); ctx.setLineDash([4, 3]); circ(ctx, x, y, r, 'rgba(123,92,255,.25)', '#b9a8ff', 2.5); ctx.setLineDash([]); ctx.globalAlpha = 1; };
  const hRuler = (ctx, W, x, top) => { line(ctx, x, W.Y(0), x, W.Y(top), '#c9d2e3', 1.5); for (let h = 0; h <= top + 1e-9; h += 0.1) { const y = W.Y(h); line(ctx, x, y, x - 6, y, '#c9d2e3', 1.5); txt(ctx, fmt(Math.round(h * 10) / 10), x - 9, y + 4, '#c9d2e3', 11, 'right'); } txt(ctx, 'm', x - 9, W.Y(top) - 12, '#c9d2e3', 11, 'right'); };

  /* ---- the student's value on its own bar ---- */
  const vbar = (ctx, v, x, y, w, max, ticks, key) => { word(ctx, key, x, y - 12, VIO, 14, 'left', w); ctx.fillStyle = '#eeeaf8'; U.rr(ctx, x, y, w, 22, 8); ctx.fill(); const f = cl(v / max, 0, 1);
    if (f > 0.002) { ctx.fillStyle = 'rgba(123,92,255,.35)'; U.rr(ctx, x, y, Math.max(8, w * f), 22, 8); ctx.fill(); const c = x + w * f * Math.min(1, fr(now() / 2.8) / 0.85); ctx.fillStyle = 'rgba(58,47,176,.45)'; ctx.fillRect(c - 2, y, 4, 22); }
    line(ctx, x + w * f, y - 4, x + w * f, y + 26, VIO, 3); ticks.forEach(q => { const tx = x + w * q / max; line(ctx, tx, y + 22, tx, y + 28, SOFT, 1.5); txt(ctx, fmt(q), tx, y + 42, SOFT, 12, 'center'); }); };
  const strip = (ctx, x, y, w, h) => { ctx.fillStyle = '#fff'; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = '#c9c2df'; ctx.lineWidth = 2; ctx.stroke(); };

  /* ---- four-option rounds: the picture on the left (x < 505), the options on the right ---- */
  const wrap = (ctx, s, maxW, size) => { ctx.save(); ctx.font = FONT(size); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); ctx.restore(); return rows; };
  const fits = (ctx, rows, size, W) => { ctx.save(); ctx.font = FONT(size); const ok = rows.every(q => ctx.measureText(q).width <= W); ctx.restore(); return ok; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 542, y + 45, on ? '#fff' : VIO, 20, 'center'); const s = T(o); let size = 19, rows = wrap(ctx, s, 340, size);
      while ((rows.length > 2 || !fits(ctx, rows, size, 350)) && size > 11) { size--; rows = wrap(ctx, s, 340, size); }
      rows.slice(0, 2).forEach((q, j) => txt(ctx, q, 566, y + 37 + (j - (rows.length > 1 ? 0.5 : 0)) * (size + 4) + size * 0.35, on ? '#fff' : INK, size)); }); };
    return r; };

  /* ---- the view from behind the stumps (to scale, 1000 px per metre), centred on the off stump's outer edge ---- */
  const FX0 = 262, FY0 = 330, FS = 1000;   // screen x of the stump edge, screen y of the ball's height, px per metre
  const frontStumps = ctx => { [[-0.035, 0], [-0.1318, -0.0968]].forEach(([a, b]) => { ctx.fillStyle = '#e8d3a3'; ctx.fillRect(FX0 + a * FS, 130, (b - a) * FS, 340); ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 1.5; ctx.strokeRect(FX0 + a * FS, 130, (b - a) * FS, 340); });
    ctx.setLineDash([5, 5]); line(ctx, FX0, 118, FX0, 470, '#ffffff', 1.5); ctx.setLineDash([]); };
  const cmRuler = (ctx, y) => { line(ctx, FX0 - 120, y, FX0 + 120, y, '#c9d2e3', 1.5); for (let c = -12; c <= 12; c += 2) { const x = FX0 + c / 100 * FS; line(ctx, x, y, x, y + (c % 4 ? 5 : 9), '#c9d2e3', 1.5); if (!(c % 4)) txt(ctx, String(c), x, y + 22, '#c9d2e3', 11, 'center'); } txt(ctx, 'cm', FX0 + 150, y + 22, '#c9d2e3', 11, 'center'); };

  /* ---- round pictures ---- */
  // R1: a film strip runs past a camera; each frame shows the ball a little further on; the student's gap on a bar (ms)
  const r1 = (ctx, v) => { screen(ctx, 30, 200, 900, 220); const fw = 120, off = fr(now() / 1.2) * fw;
    ctx.save(); U.rr(ctx, 30, 200, 900, 220, 14); ctx.clip();
    ctx.fillStyle = '#2b2f3e'; ctx.fillRect(30, 236, 900, 140); for (let k = -1; k < 9; k++) { const x = 60 + k * fw - off; ctx.fillStyle = '#0f1320'; ctx.fillRect(x + 6, 252, fw - 12, 108);
      for (let j = 0; j < 6; j++) { ctx.fillStyle = '#4a5068'; ctx.fillRect(x + 8 + j * 18, 240, 10, 7); ctx.fillRect(x + 8 + j * 18, 365, 10, 7); }
      const kk = ((k + Math.floor(now() / 1.2)) % 8 + 8) % 8; cball(ctx, x + 22 + kk * 10, 306 - kk * 1.5, 7, kk); } ctx.restore();
    ctx.fillStyle = '#3a4156'; U.rr(ctx, 840, 214, 74, 50, 8); ctx.fill(); circ(ctx, 860, 239, 15, '#20263a', '#9aa3b5', 3); circ(ctx, 860, 239, 6, '#5a7fbf');
    circ(ctx, 900, 224, 4, 'rgba(255,80,80,' + (0.5 + 0.4 * Math.sin(now() * 2.5)).toFixed(2) + ')');
    given(ctx, ['300 ' + T('frames') + ' / s', '1 s = 1000 ms']); strip(ctx, 30, 432, 900, 76); vbar(ctx, v, 60, 462, 840, 10, [0, 2, 4, 6, 8, 10], 'time between frames (ms)'); };
  // R2: the tracked dots, frame by frame, approaching the pad (no distance scale); the student's spacing on a bar
  const W2 = side(-2.4, 0.6, 2.5);
  const r2 = (ctx, v) => { screen(ctx, 30, 200, 900, 220); groundSide(ctx, W2); padSide(ctx, W2); tracked(ctx, W2, m => 0.45 - 0.04 * m, 0.12, 19, 6); legend(ctx, 56, 226);
    given(ctx, ['36 m/s', '300 ' + T('frames') + ' / s']); strip(ctx, 30, 432, 900, 76); vbar(ctx, v, 60, 462, 840, 0.5, [0, 0.1, 0.2, 0.3, 0.4, 0.5], 'distance between frames (m)'); };
  // R3: side view to scale: tracked dots to the pad, the predicted path for its first metre, a ghost ball at the student's height at the stumps
  const W3 = side(-1.6, 2.9, 2.5), F3 = m => 0.55 - 0.08 * m;
  const r3 = (ctx, v) => { screen(ctx, 30, 200, 900, 300); groundSide(ctx, W3, [0, 0.5, 1, 1.5, 2, 2.5]); stumpsSide(ctx, W3); padSide(ctx, W3); tracked(ctx, W3, F3, 0.12, 12, 0.036 * W3.S * 0.6);
    predicted(ctx, W3, F3, 1); [0.5, 1].forEach(m => { line(ctx, W3.X(m), W3.Y(F3(m - 0.5)), W3.X(m), W3.Y(F3(m)), '#f5e7b5', 2); txt(ctx, '−0.04 m', W3.X(m) + 6, W3.Y(F3(m)) - 8, '#f5e7b5', 12); });
    hRuler(ctx, W3, W3.X(2.5) + 60, 0.8); ghost(ctx, W3.X(2.5), W3.Y(cl(v, 0, 1)), 0.036 * W3.S); legend(ctx, 56, 226); };
  // R4: top view, sideways distances stretched (ruler in cm); the stumps' edge line; drift shown for the first metre; ghost centre at the stumps
  const TX = m => 120 + (m + 1.4) * 175, TY = c => 360 - c * 1500;   // m along the pitch, c sideways (m, + = outside the stumps)
  const r4 = (ctx, v) => { screen(ctx, 30, 200, 900, 300); const D = m => -0.03 + 0.02 * m;
    ctx.fillStyle = 'rgba(232,211,163,.6)'; ctx.fillRect(TX(2.5) - 5, TY(0), 10, 130); ctx.fillStyle = '#e8d3a3'; ctx.fillRect(TX(2.5) - 5, TY(0), 10, 4);
    ctx.setLineDash([6, 6]); line(ctx, TX(-1.4), TY(0), TX(2.9), TY(0), '#ffffff', 1.5); ctx.setLineDash([]);
    const u = fr(now() / 4.5), n = 11, c = u < 0.4 ? n : Math.floor((u - 0.4) / 0.5 * (n + 1)); for (let k = 0; k < Math.min(n, c); k++) { const m = -(n - 1 - k) * 0.12 - 0.08; circ(ctx, TX(m), TY(D(m)), 4, TRK); }
    const e = u < 0.4 ? 1 : cl((u - 0.4) / 0.45, 0, 1); ctx.setLineDash([8, 6]); line(ctx, TX(0), TY(D(0)), TX(e), TY(D(e)), PRED, 3); ctx.setLineDash([]);
    line(ctx, TX(0) - 8, TY(-0.08), TX(0) - 8, TY(0.1), 'rgba(250,250,245,.7)', 6);
    const rx = TX(2.9) + 4; line(ctx, rx, TY(-0.08), rx, TY(0.1), '#c9d2e3', 1.5); for (let k = -8; k <= 10; k += 2) { line(ctx, rx, TY(k / 100), rx + (k % 4 ? 5 : 9), TY(k / 100), '#c9d2e3', 1.5); if (!(k % 4)) txt(ctx, String(k), rx + 12, TY(k / 100) + 4, '#c9d2e3', 11); } txt(ctx, 'cm', rx + 12, TY(0.1) - 12, '#c9d2e3', 11);
    [0, 0.5, 1, 1.5, 2, 2.5].forEach(m => { line(ctx, TX(m), 488, TX(m), 482, '#c9d2e3', 1.5); txt(ctx, fmt(m) + ' m', TX(m), 478, '#c9d2e3', 11, 'center'); });
    const gx = TX(2.5), gy = TY(cl(v, -0.08, 0.1)); ctx.globalAlpha = 0.7 + 0.2 * Math.sin(now() * 2); circ(ctx, gx, gy, 7, 'rgba(123,92,255,.4)', '#b9a8ff', 2.5); line(ctx, gx - 12, gy, gx + 12, gy, '#b9a8ff', 2); ctx.globalAlpha = 1;
    legend(ctx, 56, 226); given(ctx, ['0.03 m', '0.01 m / 0.5 m', '2.5 m']); };
  // R5 (choice): behind the stumps, to scale: the predicted centre (cross) 2 cm outside the edge, and the ball's size shown beside it
  const r5 = ctx => { screen(ctx, 20, 110, 485, 370); frontStumps(ctx); cmRuler(ctx, 440);
    const cx = FX0 + 0.02 * FS, cy = FY0, k = fr(now() / 2.2); ctx.strokeStyle = 'rgba(255,210,63,' + (0.7 * (1 - k)).toFixed(2) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 6 + 14 * k, 0, TAU); ctx.stroke();
    line(ctx, cx - 9, cy - 9, cx + 9, cy + 9, PRED, 3); line(ctx, cx - 9, cy + 9, cx + 9, cy - 9, PRED, 3);
    const bx = 430, by = 200; cball(ctx, bx, by, 0.036 * FS, now() * 0.8); line(ctx, bx, by + 44, bx + 0.036 * FS, by + 44, '#c9d2e3', 2); line(ctx, bx, by + 39, bx, by + 49, '#c9d2e3', 2); line(ctx, bx + 0.036 * FS, by + 39, bx + 0.036 * FS, by + 49, '#c9d2e3', 2);
    txt(ctx, '3.6 cm', bx + 18, by + 64, '#c9d2e3', 12, 'center'); };
  // R6: a longer view; the predicted path with a cone that opens with distance (cone width drawn larger than scale), growing in a loop
  const cone = (ctx, W, fh, L, perM) => { const u = fr(now() / 4.5), e = u < 0.4 ? L : L * cl((u - 0.4) / 0.45, 0, 1); ctx.save(); U.rr(ctx, 30, 200, 900, 230, 14); ctx.clip();
    ctx.fillStyle = 'rgba(255,210,63,.18)'; ctx.beginPath(); ctx.moveTo(W.X(0), W.Y(fh(0))); ctx.lineTo(W.X(e), W.Y(fh(e)) - e * perM); ctx.lineTo(W.X(e), W.Y(fh(e)) + e * perM); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,210,63,.5)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.setLineDash([8, 6]); line(ctx, W.X(0), W.Y(fh(0)), W.X(e), W.Y(fh(e)), PRED, 3); ctx.setLineDash([]); ctx.restore(); };
  const W6 = side(-1.6, 2.9, 2.5, 392), W8 = side(-1.0, 4.4, 4, 392);
  const r6 = (ctx, v) => { screen(ctx, 30, 200, 900, 230); groundSide(ctx, W6, [0, 0.5, 1, 1.5, 2, 2.5]); stumpsSide(ctx, W6); padSide(ctx, W6); tracked(ctx, W6, F3, 0.12, 12, 0.036 * W6.S * 0.6); cone(ctx, W6, F3, 2.5, 18); legend(ctx, 56, 226);
    given(ctx, ['1 cm / m', '2.5 m']); strip(ctx, 30, 438, 900, 70); vbar(ctx, v, 60, 464, 840, 10, [0, 2, 4, 6, 8, 10], 'uncertainty (cm)'); };
  // R7 (choice): behind the stumps: the predicted ball overlaps the edge by a little; the error bar is drawn beside it, not round it
  const r7 = ctx => { screen(ctx, 20, 110, 485, 370); frontStumps(ctx); cmRuler(ctx, 440); const cx = FX0 + 0.02 * FS;
    const u = fr(now() / 3), r = 0.036 * FS * (u < 0.5 ? 1 : 0.15 + 0.85 * (u - 0.5) / 0.5); cball(ctx, cx, FY0, r, now());   // the ball comes towards the camera, full size at t = 0
    const ey = 180; line(ctx, FX0 + 0.02 * FS - 0.025 * FS, ey, FX0 + 0.02 * FS + 0.025 * FS, ey, PRED, 3); [-1, 1].forEach(q => line(ctx, cx + q * 0.025 * FS, ey - 8, cx + q * 0.025 * FS, ey + 8, PRED, 3)); txt(ctx, '± 2.5 cm', cx + 40, ey + 5, '#f5e7b5', 13);
    given(ctx, ['1.6 cm'], 372, 300); given(ctx, ['2.5 cm'], 372, 346); };
  // R8: the pad 4 m from the stumps; the same rule, a longer cone
  const F8 = m => 0.5 - 0.05 * m;
  const r8 = (ctx, v) => { screen(ctx, 30, 200, 900, 230); groundSide(ctx, W8, [0, 1, 2, 3, 4]); stumpsSide(ctx, W8); padSide(ctx, W8); tracked(ctx, W8, F8, 0.12, 9, 0.036 * W8.S * 0.6); cone(ctx, W8, F8, 4, 18); legend(ctx, 56, 226);
    given(ctx, ['1 cm / m', '4 m']); strip(ctx, 30, 438, 900, 70); vbar(ctx, v, 60, 464, 840, 10, [0, 2, 4, 6, 8, 10], 'uncertainty over 4 m (cm)'); };

  /* ================= H201 · Ball-Tracking Review ================= */
  G('w-sport')('H201', 'spcrtrack', '🎥', 'Ball-Tracking Review', 'Extrapolation and Uncertainty: the Further You Predict, the Less You Know',
    'A ball-tracking system films the ball with high-speed cameras: at f frames a second, the time between frames is <b>1 ÷ f</b> and the ball moves <b>speed × time</b> between them. Joining the tracked positions gives the path up to the moment the ball hits the pad. From there the system <b>extrapolates</b>: it continues the path at the same rate of change to predict where the ball would have gone. Every prediction has an <b>uncertainty</b>, and it grows the further the path is extended. When the predicted overlap with the stumps is smaller than that uncertainty, the system cannot be sure, so the umpire\'s decision on the field is kept.',
    'time between frames = 1 ÷ frame rate      distance between frames = speed × time between frames      value at the stumps = value at the pad + change per 0.5 m × (distance ÷ 0.5 m)      uncertainty = error per metre × distance predicted',
    'For a path, count how many 0.5 m steps there are from the pad to the stumps, then add up the change step by step. For the uncertainty, multiply the error per metre by the distance predicted.',
    'Film a rolling ball with a phone in slow motion. Mark its position every few frames, then predict where it will be a little later. Check how far off your prediction is when you predict further ahead.',
    [ pic('Frames a second', 'A tracking camera films <b>300</b> frames a second. How many milliseconds pass between one frame and the next? (1 s = 1000 ms)', 3.3, [0, 10, 0.1, 'time between frames (ms)'],
        '1 ÷ 300 s ≈ 0.00333 s = 3.33 ms, about 3.3 ms between frames.', r1),
      pic('Gaps between dots', 'The ball travels at <b>36 m/s</b> and the camera takes <b>300</b> frames a second. How far does the ball move between two frames?', 0.12, [0, 0.5, 0.01, 'distance between frames (m)'],
        'distance = speed × time = 36 × (1 ÷ 300) = 36 ÷ 300 = 0.12 m between tracked dots.', r2),
      pic('Height at the stumps', 'The ball hits the pad <b>0.55 m</b> above the ground. Tracking shows it was dropping <b>0.04 m</b> for every <b>0.5 m</b> it travels. The stumps are <b>2.5 m</b> further on. How high would it be at the stumps?', 0.35, [0, 1, 0.01, 'height at the stumps (m)'],
        '2.5 m is 2.5 ÷ 0.5 = 5 steps, so it drops 5 × 0.04 = 0.20 m. Height = 0.55 − 0.20 = 0.35 m, below the top of the 0.71 m stumps.', r3),
      pic('Drifting sideways', 'Seen from above, the ball\'s centre is <b>0.03 m</b> inside the outer edge of the stumps at the pad, but it drifts outwards <b>0.01 m</b> every <b>0.5 m</b>. How far outside the edge is the centre after the <b>2.5 m</b> to the stumps?', 0.02, [0, 0.1, 0.01, 'centre outside the edge (m)'],
        '5 steps × 0.01 m = 0.05 m of drift. 0.05 − 0.03 = 0.02 m: the centre ends 0.02 m outside the edge.', r4),
      chp('Does it clip?', 'The ball\'s centre passes <b>0.02 m</b> outside the edge of the stumps, but the ball has a radius of <b>0.036 m</b>. What happens?', ['It misses the stumps completely on the outside', 'It just clips the outside of the stumps', 'It hits the middle stump right in the centre', 'You cannot tell anything without the ball\'s speed'], 2,
        'The ball reaches 0.036 m from its centre, more than the 0.02 m gap, so its edge overlaps the stumps by 0.036 − 0.02 = 0.016 m (1.6 cm): it just clips them.', r5),
      pic('Growing error', 'The system\'s error grows by about <b>1 cm</b> for every metre it predicts. How big is the uncertainty after predicting <b>2.5 m</b> to the stumps?', 2.5, [0, 10, 0.1, 'uncertainty (cm)'],
        'uncertainty = 1 cm per metre × 2.5 m = 2.5 cm.', r6),
      chp('Too close to call', 'The predicted ball overlaps the stumps by only <b>1.6 cm</b>, but the uncertainty is <b>2.5 cm</b>. What should the review do?', ['Give it out, because the predicted ball overlaps the stumps', 'Give it not out, because tracking can never be trusted at all', 'It cannot be sure, so the on-field call stands', 'Bowl the same ball again and again until it hits the stumps'], 3,
        'The overlap (1.6 cm) is smaller than the possible error (2.5 cm), so the real ball might have missed. When the system cannot be sure, the umpire\'s original decision is kept.', r7),
      pic('Predicting further', 'Another ball hits the pad <b>4 m</b> in front of the stumps. With the same error of <b>1 cm</b> per metre, how big is the uncertainty at the stumps?', 4, [0, 10, 0.1, 'uncertainty over 4 m (cm)'],
        '1 cm per metre × 4 m = 4 cm. The further the prediction, the bigger the uncertainty, so long predictions are less certain.', r8) ]);
})();
