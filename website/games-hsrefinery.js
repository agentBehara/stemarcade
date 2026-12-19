/* ================= HIGH SCHOOL · Real world · The crude oil refinery (syllabus topic H124) =================
   Fractional distillation drawn as an original cut-away: crude oil is heated in a furnace and enters near the bottom
   of a fractionating column; vapour bubbles rise and cool, condense on the trays and leave by side pipes
   (gases at the top, residue at the bottom). Boiling ranges are approximate textbook values.
   Eight rounds: which fraction boils at 250–350 °C (choice), the temperature gradient, the height of the 150 °C level,
   chain length and boiling point (choice), the residue by mass balance, the percentage yield of diesel,
   why the residue is not boiled (choice), and what cracking does (choice).
   All motion runs on fixed demo data, never on whether the slider value is right. Placed in Real World → Energy. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Energy · The Crude Oil Refinery';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4f5568', STEEL = '#8d94a6', PIPE = '#7d8496';
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const fr = x => x - Math.floor(x);
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const pipe = (ctx, pts, col = PIPE, lw = 8) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const flow = (ctx, pts, col, lw, speed) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash([7, 8]); ctx.lineDashOffset = -now() * speed; ctx.beginPath();
    pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // a word (already translated) that shrinks to fit maxW, then wraps onto two lines
  const fit = (ctx, s, x, y, maxW, size = 15, col = '#4a4f63', align = 'left') => { ctx.save(); let n = size; for (; n >= 12; n--) { ctx.font = FONT(n); if (ctx.measureText(s).width <= maxW) break; }
    if (n >= 12) { ctx.restore(); txt(ctx, s, x, y, col, n, align); return; }
    const ws = s.split(' '); let best = null;
    for (n = 13; n >= 10 && !best; n--) { ctx.font = FONT(n); for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (m <= maxW && (!best || m < best[2])) best = [a, b, m, n]; } }
    ctx.restore(); if (best) { txt(ctx, best[0], x, y - 7, col, best[3], align); txt(ctx, best[1], x, y + best[3] - 4, col, best[3], align); }
    else { ctx.save(); ctx.font = FONT(10); const w = ctx.measureText(s).width; ctx.restore(); txt(ctx, s, x, y, col, Math.max(8, Math.floor(10 * maxW / w)), align); } };
  const data = (ctx, list, x = 530, y = 226, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));

  /* ---- the fractionating column ----
     body x 210…300, 0 m at y 470 and 30 m at y 140 (11 px per metre); furnace x 40…140, y 380…480.
     Each fraction leaves at its draw height; approximate boiling ranges are in the topic notes. */
  const X0 = 210, X1 = 300, XC = 255, YB = 470, YT = 140, PXM = 11, FEED = 455;
  const FR = [ ['gases', 145, '#aab9cf'], ['petrol', 185, '#efd85c'], ['naphtha', 240, '#eebb48'], ['kerosene', 300, '#e39a35'],
    ['diesel', 360, '#c47b2c'], ['fuel oil', 432, '#8a5a2b'], ['residue', 496, '#3b2f2a'] ];
  const TRAYS = [165, 185, 212, 240, 270, 300, 330, 360, 396, 432];
  // seeded vapour bubbles: fraction index, sideways place, phase and period (no random numbers inside a draw)
  const BUB = []; for (let i = 0; i < 42; i++) { const f = i % 6; BUB.push([f, 0.12 + 0.76 * fr(i * 0.6180339), fr(i * 0.3819 + 0.13), 3.2 + (i % 5) * 0.45]); }
  const mixc = (a, b, f) => 'rgb(' + a.map((x, i) => Math.round(x + (b[i] - x) * f)).join(',') + ')';
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const furnace = (ctx, x = 40, y = 380) => { const t = now();
    // crude oil arrives along the ground and runs through the heated coil
    pipe(ctx, [[14, 470], [x + 10, 470]], '#5a4636', 8); flow(ctx, [[14, 470], [x + 10, 470]], '#a88466', 3, 22);
    const glow = 0.35 + 0.12 * Math.sin(t * 2.1) + 0.06 * Math.sin(t * 3.3 + 1);
    ctx.fillStyle = 'rgba(255,140,50,' + glow.toFixed(3) + ')'; ctx.beginPath(); ctx.ellipse(x + 50, y + 70, 70, 52, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#c9b8a8'; U.rr(ctx, x, y, 100, 100, 8); ctx.fill(); ctx.strokeStyle = '#6b5a4d'; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = 'rgba(107,90,77,.35)'; ctx.lineWidth = 1; for (let r = 1; r < 5; r++) { line(ctx, x + 2, y + r * 20, x + 98, y + r * 20, 'rgba(107,90,77,.35)', 1); }
    ctx.fillStyle = '#3a2a22'; U.rr(ctx, x + 12, y + 12, 76, 64, 6); ctx.fill();
    // flames along the floor of the firebox, flickering slowly
    for (let k = 0; k < 6; k++) { const fx = x + 20 + k * 12, hgt = 16 + 6 * Math.sin(t * 2.4 + k * 1.7);
      ctx.fillStyle = k % 2 ? '#ffb347' : '#ff7a3d'; ctx.beginPath(); ctx.moveTo(fx - 5, y + 74); ctx.quadraticCurveTo(fx, y + 74 - hgt * 1.4, fx + 5, y + 74); ctx.closePath(); ctx.fill(); }
    // heating coil the crude runs through
    ctx.strokeStyle = '#d8d0c8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 10, y + 90);
    for (let k = 0; k < 4; k++) { ctx.lineTo(x + 20, y + 62 - k * 13); ctx.lineTo(x + 80, y + 62 - k * 13); }
    ctx.stroke();
    // hot crude (mostly vapour) to the column
    pipe(ctx, [[x + 100, FEED], [X0, FEED]], '#7a5a44', 9); flow(ctx, [[x + 100, FEED], [X0, FEED]], '#ffcf9a', 3, 30); };
  const column = (ctx, o = {}) => { const t = now();
    furnace(ctx);
    // body with a warm-to-cool shading: hottest at the bottom
    const g = ctx.createLinearGradient(0, YB, 0, YT - 20); g.addColorStop(0, '#f8d2b8'); g.addColorStop(1, '#dde8f7');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(X0, YT); ctx.arc(XC, YT, (X1 - X0) / 2, Math.PI, 0); ctx.lineTo(X1, YB); ctx.arc(XC, YB, (X1 - X0) / 2, 0, Math.PI, false); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.clip();
    // residue pool at the bottom with a gentle surface
    ctx.fillStyle = '#4a3a30'; ctx.beginPath(); ctx.moveTo(X0, YB + 50); for (let x = X0; x <= X1; x += 6) ctx.lineTo(x, 466 + 2 * Math.sin(x * 0.12 + t * 1.6)); ctx.lineTo(X1, YB + 50); ctx.closePath(); ctx.fill();
    // trays with alternate downcomer gaps
    TRAYS.forEach((y, i) => { const gap = i % 2 ? X0 + 2 : X1 - 16; line(ctx, i % 2 ? X0 + 16 : X0, y, i % 2 ? X1 : X1 - 16, y, '#9aa1b2', 3);
      for (let k = 0; k < 4; k++) { const cx = X0 + 26 + k * 14 + (i % 2 ? 8 : 0); ctx.fillStyle = '#b6bccb'; U.rr(ctx, cx - 4, y - 5, 8, 5, 2); ctx.fill(); }
      // condensed liquid trickling down the downcomer
      const p = fr(t * 0.5 + i * 0.37); dot(ctx, gap + 7, y + 4 + p * 18, 'rgba(196,140,70,.75)', 2.2); });
    // vapour bubbles rising from the feed to the tray where their fraction condenses, fading as they condense
    BUB.forEach(([f, sx, ph, per]) => { const top = FR[f][1] + 2, p = fr(t / per + ph), y = FEED - 6 - p * (FEED - 6 - top);
      const x = X0 + 8 + sx * (X1 - X0 - 16) + 3 * Math.sin(t * 1.7 + ph * 9); const a = p > 0.85 ? (1 - p) / 0.15 : 1;
      ctx.globalAlpha = 0.85 * a; circ(ctx, x, y, 3.6, mixc([240, 120, 60], hex(FR[f][2]), p), 'rgba(80,80,90,.35)', 1); ctx.globalAlpha = 1; });
    ctx.restore();
    // outline
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X0, YT); ctx.arc(XC, YT, (X1 - X0) / 2, Math.PI, 0); ctx.lineTo(X1, YB); ctx.arc(XC, YB, (X1 - X0) / 2, 0, Math.PI, false); ctx.closePath(); ctx.stroke();
    // side draws to small product tanks, labelled with the fraction names (or '?')
    FR.forEach(([k, y, c], i) => { const pts = i === 6 ? [[XC, YB + 44], [XC, y], [380, y]] : [[X1, y], [380, y]];
      pipe(ctx, pts, PIPE, 7); flow(ctx, pts, c, 3, i ? 18 : 30);
      circ(ctx, 388, y, 8, c, DARK, 2);
      if (o.names !== false) fit(ctx, o.names === '?' ? '?' : T(k), 402, y + 5, 108, 15); });
    // height ruler for the gradient rounds
    if (o.ruler) { line(ctx, 196, YB, 196, YT, SOFT, 2); for (let h = 0; h <= 30; h += 5) { const y = YB - h * PXM; line(ctx, 190, y, 202, y, SOFT, 2); txt(ctx, h + ' m', 186, y + 5, SOFT, 13, 'right'); }
      for (let h = 1; h < 30; h++) if (h % 5) { const y = YB - h * PXM; line(ctx, 193, y, 199, y, SOFT, 1); } } };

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

  // a carbon chain as a zigzag of atoms that jiggles gently (same jiggle for every length)
  const chain = (ctx, n, x, y, seed) => { const t = now(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2.5; ctx.beginPath(); const P = [];
    for (let i = 0; i < n; i++) { const px = x + i * 8, py = y + (i % 2 ? -4 : 4) + 1.6 * Math.sin(t * 2.2 + i * 0.9 + seed); P.push([px, py]); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.stroke(); P.forEach(([px, py]) => circ(ctx, px, py, 3.4, '#3f4456')); };

  /* ---- round pictures ---- */
  // R1: the column with unnamed side draws
  const r1 = ctx => column(ctx, { names:'?' });
  // R2: ruler on the column; a 1 m slice on the right with a temperature-drop arrow set by the slider
  const r2 = (ctx, v) => { column(ctx, { ruler:true });
    data(ctx, ['T(0 m) = 400 °C', 'T(30 m) = 25 °C']);
    const x = 640, yTop = 320, yBot = 450, t = now();
    ctx.fillStyle = '#eef2f9'; ctx.fillRect(x, yTop, 90, yBot - yTop); ctx.strokeStyle = DARK; ctx.lineWidth = 3; line(ctx, x, yTop - 10, x, yBot + 10, DARK, 3); line(ctx, x + 90, yTop - 10, x + 90, yBot + 10, DARK, 3);
    for (let k = 0; k < 6; k++) { const p = fr(t / 3 + k / 6); circ(ctx, x + 16 + (k * 13) % 60, yBot - p * (yBot - yTop), 3.4, mixc([240, 140, 70], [150, 180, 220], p), 'rgba(80,80,90,.3)', 1); }
    line(ctx, x - 24, yTop, x - 24, yBot, SOFT, 2); line(ctx, x - 30, yTop, x - 18, yTop, SOFT, 2); line(ctx, x - 30, yBot, x - 18, yBot, SOFT, 2); txt(ctx, '1 m', x - 34, (yTop + yBot) / 2 + 5, SOFT, 15, 'right');
    const L = clamp(v, 0, 30) / 30 * 150; if (L > 3) arrow(ctx, x + 125, 300, x + 125, 300 + L, RED, 4); txt(ctx, 'ΔT', x + 142, 296, RED, 17); };
  // R3: a probe slides up the column to the height set on the slider (no reading is shown)
  const r3 = (ctx, v) => { column(ctx, { ruler:true });
    data(ctx, ['T(0 m) = 400 °C', '−12.5 °C/m', 'T = 150 °C']);
    const y = YB - clamp(v, 0, 30) * PXM; ctx.setLineDash([5, 4]); line(ctx, 150, y, X1, y, VIO, 2); ctx.setLineDash([]);
    ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(150, y); ctx.lineTo(136, y - 8); ctx.lineTo(136, y + 8); ctx.closePath(); ctx.fill(); txt(ctx, 'h', 128, y + 6, VIO, 17, 'right'); };
  // R4: chains of growing length beside the trays where they leave
  const r4 = ctx => { column(ctx);
    [[8, 185, 'C₈H₁₈'], [12, 300, 'C₁₂H₂₆'], [16, 360, 'C₁₆H₃₄']].forEach(([n, y, f], i) => { const x0 = 196 - (n - 1) * 8 - 6;
      ctx.setLineDash([3, 4]); line(ctx, x0 + (n - 1) * 8 + 4, y, X0, y, '#9aa0b5', 1.5); ctx.setLineDash([]);
      chain(ctx, n, x0, y, i * 2); txt(ctx, f, x0, y - 12, SOFT, 14); }); };
  // R5: the products with their masses; the residue tank fills to the slider value
  const r5 = (ctx, v) => { column(ctx);
    data(ctx, [T('crude oil') + ': 100 t', T('gases') + ': 5 t', T('petrol') + ' + ' + T('naphtha') + ': 20 t', T('kerosene') + ': 10 t', T('diesel') + ': 25 t', T('fuel oil') + ': 30 t'], 530, 226, VIO);
    const x = 815, y0 = 470, Hh = 200, f = clamp(v, 0, 50) / 50, t = now();
    ctx.fillStyle = '#f3f4f8'; U.rr(ctx, x, y0 - Hh, 70, Hh, 8); ctx.fill();
    ctx.save(); U.rr(ctx, x, y0 - Hh, 70, Hh, 8); ctx.clip(); ctx.fillStyle = '#4a3a30'; ctx.beginPath(); ctx.moveTo(x, y0);
    for (let k = 0; k <= 70; k += 5) ctx.lineTo(x + k, y0 - f * Hh + 1.5 * Math.sin(k * 0.2 + t * 1.5)); ctx.lineTo(x + 70, y0); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; U.rr(ctx, x, y0 - Hh, 70, Hh, 8); ctx.stroke();
    for (let k = 0; k <= 50; k += 5) { const y = y0 - k / 50 * Hh; line(ctx, x + 70, y, x + (k % 25 ? 78 : 84), y, SOFT, 2); }
    txt(ctx, '0 t', x + 90, y0 + 5, SOFT, 13); txt(ctx, '50 t', x + 90, y0 - Hh + 5, SOFT, 13); fit(ctx, T('residue'), x + 35, y0 + 26, 110, 15, SOFT, 'center'); };
  // R6: a 10 × 10 grid; one square is 1 % of the crude
  const r6 = (ctx, v) => { column(ctx);
    data(ctx, [T('crude oil') + ': 2000 t', T('diesel') + ': 460 t']);
    const x0 = 700, y0 = 290, s = 19, n = Math.round(clamp(v, 0, 100)), t = now();
    for (let i = 0; i < 100; i++) { const cx = x0 + (i % 10) * s, cy = y0 + (9 - Math.floor(i / 10)) * s;
      ctx.fillStyle = i < n ? '#c47b2c' : '#f1f2f6'; ctx.fillRect(cx + 1, cy + 1, s - 2, s - 2); }
    ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(x0, y0, 10 * s, 10 * s);
    // a slow shimmer sweeping across the grid, the same for every value
    const sx = x0 + fr(t / 4) * 10 * s; ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(Math.max(x0, sx - 10), y0, Math.min(20, x0 + 10 * s - Math.max(x0, sx - 10)), 10 * s);
    txt(ctx, '1 □ = 1 %', x0 + 5 * s, y0 + 10 * s + 26, SOFT, 15, 'center'); };
  // R7: the column with every fraction named, the residue at the bottom
  const r7 = ctx => column(ctx);
  // R8: the cracker: heavy oil heated over a catalyst; molecules flow in and out as plain dots
  const r8 = ctx => { const t = now();
    // heavy-oil tank
    ctx.fillStyle = '#e9e3dc'; U.rr(ctx, 40, 250, 100, 170, 10); ctx.fill(); ctx.save(); U.rr(ctx, 40, 250, 100, 170, 10); ctx.clip();
    ctx.fillStyle = '#8a5a2b'; ctx.beginPath(); ctx.moveTo(40, 420); for (let x = 40; x <= 140; x += 5) ctx.lineTo(x, 300 + 2 * Math.sin(x * 0.15 + t * 1.4)); ctx.lineTo(140, 420); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; U.rr(ctx, 40, 250, 100, 170, 10); ctx.stroke(); fit(ctx, T('heavy oil'), 90, 238, 120, 15, '#4a4f63', 'center');
    // heat under the reactor
    const glow = 0.3 + 0.1 * Math.sin(t * 2);
    ctx.fillStyle = 'rgba(255,140,50,' + glow.toFixed(3) + ')'; ctx.beginPath(); ctx.ellipse(255, 330, 80, 150, 0, 0, TAU); ctx.fill();
    for (let k = 0; k < 6; k++) { const fx = 222 + k * 13, hgt = 14 + 5 * Math.sin(t * 2.3 + k * 1.3); ctx.fillStyle = k % 2 ? '#ffb347' : '#ff7a3d';
      ctx.beginPath(); ctx.moveTo(fx - 5, 478); ctx.quadraticCurveTo(fx, 478 - hgt * 1.4, fx + 5, 478); ctx.closePath(); ctx.fill(); }
    line(ctx, 210, 480, 300, 480, DARK, 4);
    // pipes
    const IN = [[140, 400], [180, 400], [180, 420], [210, 420]], OUT = [[255, 180], [255, 150], [380, 150], [380, 170]];
    pipe(ctx, IN, PIPE, 9); pipe(ctx, OUT, PIPE, 9);
    // reactor vessel with the catalyst bed
    ctx.fillStyle = '#f1ece6'; U.rr(ctx, 210, 180, 90, 270, 20); ctx.fill();
    ctx.save(); U.rr(ctx, 210, 180, 90, 270, 20); ctx.clip();
    ctx.fillStyle = '#d6d0c4'; ctx.fillRect(210, 290, 90, 70); ctx.strokeStyle = '#a39a8b'; ctx.lineWidth = 1.5;
    for (let k = -4; k < 12; k++) line(ctx, 210 + k * 12, 360, 210 + k * 12 + 70, 290, '#a39a8b', 1.5);
    for (let k = 0; k < 18; k++) { const p = fr(t / 4 + k / 18), x = 222 + (k * 29) % 66 + 3 * Math.sin(t * 2 + k), y = 440 - p * 255; circ(ctx, x, y, 3.4, '#9c7a55', 'rgba(60,60,70,.3)', 1); }
    ctx.restore(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; U.rr(ctx, 210, 180, 90, 270, 20); ctx.stroke();
    // molecules move along the pipes as identical dots (no lengths shown)
    flow(ctx, IN, '#c49a6a', 3, 24); flow(ctx, OUT, '#e6d9a8', 3, 24);
    // product tank with an unknown mixture
    ctx.fillStyle = '#eef1f6'; U.rr(ctx, 340, 170, 90, 120, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke(); txt(ctx, '?', 385, 242, SOFT, 34, 'center');
    fit(ctx, T('cracker'), 200, 205, 150, 16, '#4a4f63', 'right'); fit(ctx, T('catalyst'), 310, 330, 180, 15, '#4a4f63'); };

  /* ================= H124 · The crude oil refinery ================= */
  G('w-energy')('H124', 'hsrefinery', '🛢️', 'Crude Oil Refinery', 'Fractional Distillation: Longer Chains Boil Higher',
    'Crude oil is a mixture of many <b>hydrocarbons</b> (compounds of carbon and hydrogen only). A refinery heats it in a <b>furnace</b> to about 350–400 °C and feeds it near the bottom of a tall <b>fractionating column</b>, which is hot at the bottom and cool at the top. The vapour rises through trays and cools; each <b>fraction</b> condenses on the trays where the temperature lies in its boiling range and is piped out. Approximate ranges: <b>gases</b> below 40 °C, <b>petrol</b> 40–100 °C, <b>naphtha</b> 100–150 °C, <b>kerosene</b> 150–250 °C, <b>diesel</b> 250–350 °C, <b>fuel oil</b> 350–450 °C and <b>residue</b> (bitumen) above 450 °C. Longer carbon chains have <b>stronger forces between molecules</b>, so they boil higher and leave lower down. Mass is conserved: the fractions add up to the crude fed in. The residue would break down before it boiled, so it is taken off at the bottom or vacuum distilled. <b>Cracking</b> breaks long chains into shorter, more useful ones.',
    'gradient = ΔT ÷ height      h = (T_bottom − T) ÷ gradient      residue = crude − (sum of other fractions)      yield % = fraction mass ÷ crude mass × 100      C₁₀H₂₂ → C₈H₁₈ + C₂H₄',
    'Low in the column means hot and long chains; high up means cool and short chains. Mass in = mass out. A percentage is part ÷ whole × 100.',
    'Look at the labels on a petrol pump, a kerosene lamp and a road being laid with bitumen: all three come from the same crude oil, separated by boiling point. Compare how runny petrol, diesel and engine oil are: longer chains also flow more slowly.',
    [ chp('Which tray?', 'Hot crude oil vapour rises up the column and cools. A fraction with a boiling range of about <b>250–350 °C</b> condenses on its tray and is piped out. Which fraction is it?', ['Petrol', 'Kerosene', 'Diesel', 'Fuel oil'], 3,
        'Each fraction condenses where the column temperature lies in its boiling range. 250–350 °C is the diesel range: just below it comes kerosene (150–250 °C) and just above it fuel oil (350–450 °C).', r1),
      pic('Temperature gradient', 'The column is <b>400 °C</b> at the bottom and <b>25 °C</b> at the top, and it is <b>30 m</b> tall. Assume the temperature falls evenly with height. Set the temperature gradient in °C per metre.', 12.5, [0, 30, 0.5, 'gradient (°C per m)'],
        'The temperature falls by 400 − 25 = 375 °C over 30 m, so the gradient is 375 ÷ 30 = 12.5 °C per metre.', r2),
      pic('The 150 °C level', 'The temperature falls by <b>12.5 °C per metre</b> from <b>400 °C</b> at the bottom. At what height is the column at <b>150 °C</b>? Set the height in metres.', 20, [0, 30, 0.5, 'height (m)'],
        'From the bottom the temperature must fall by 400 − 150 = 250 °C. At 12.5 °C per metre that takes 250 ÷ 12.5 = 20 m, so the 150 °C level is 20 m up.', r3),
      chp('Longer chains', 'Fractions taken off lower down the column have <b>longer carbon chains</b>. How does a longer chain change the boiling point, and why?', ['Lower: big molecules soak up more of the heat', 'Higher: more covalent bonds inside must break', 'Lower: heavy molecules sink down to the base', 'Higher: stronger forces between molecules'], 4,
        'A longer chain has more surface touching its neighbours, so the forces between the molecules are stronger and more energy is needed to pull them apart into a gas. Boiling does not break the covalent bonds inside a molecule.', r4),
      pic('Mass balance', 'A batch of <b>100 t</b> of crude gives <b>5 t</b> of gases, <b>20 t</b> of petrol and naphtha, <b>10 t</b> of kerosene, <b>25 t</b> of diesel and <b>30 t</b> of fuel oil. The rest is residue. Set the mass of residue in tonnes.', 10, [0, 50, 1, 'residue (t)'],
        'Mass is conserved: 5 + 20 + 10 + 25 + 30 = 90 t leaves as the other fractions, so the residue is 100 − 90 = 10 t.', r5),
      pic('Diesel yield', 'A refinery distils <b>2000 t</b> of crude oil a day and collects <b>460 t</b> of diesel. Set the percentage of the crude that becomes diesel.', 23, [0, 100, 1, 'diesel (%)'],
        'Percentage yield = diesel mass ÷ crude mass × 100 = 460 ÷ 2000 × 100 = 0.23 × 100 = 23 %.', r6),
      chp('The residue', 'The residue (bitumen) would only boil above about <b>450 °C</b>. Why is it not simply heated until it boils, like the other fractions?', ['It never boils at any temperature', 'Its vapour would freeze in the column', 'It would break down before it boils', 'It is not useful, so it is thrown away'], 3,
        'Above about 450 °C its long molecules start to break apart (crack) and char before they boil. So the residue is taken off at the bottom, or boiled at a lower temperature under reduced pressure (vacuum distillation), and used for bitumen and heavy oils.', r7),
      chp('Cracking', 'Crude oil holds more heavy oil than people need and too little petrol. So refineries send heavy fractions to a <b>cracker</b>, where they are heated over a <b>catalyst</b>. What does cracking do?', ['Joins small molecules into long oils', 'Breaks long chains into shorter ones', 'Sorts the crude by boiling point again', 'Takes the water out of the heavy oil'], 2,
        'Cracking breaks long-chain molecules into shorter ones, for example C₁₀H₂₂ → C₈H₁₈ + C₂H₄: the octane goes into petrol and the ethene is used to make plastics. The atoms balance: 10 = 8 + 2 carbon and 22 = 18 + 4 hydrogen.', r8) ]);
})();
