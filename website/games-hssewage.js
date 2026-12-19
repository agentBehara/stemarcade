/* ================= HIGH SCHOOL · Real world · The sewage treatment plant (syllabus topic H137) =================
   Original drawings of the stages of a wastewater plant, kept clean and simple (tanks, water and bubbles): a town and its
   sewer, the bar screen with its moving rake, the primary settling tank with particles sinking into a sludge layer, the
   aeration tank with rising bubbles and drifting microbes, the clarifier, the sludge digester with its gas holder and
   generator, and the UV channel with the treated water shared between a park, a factory and the river.
   Eight rounds: daily flow, what the screens remove (choice), settling-tank volume, why air is bubbled in (choice),
   BOD removal, how the digester makes biogas (choice), the last step before release (choice) and the water reused.
   Each round only draws the stage it asks about, so no earlier picture shows a later choice's answer: the bar screen
   never shows what it catches, the aeration picture of round 4 shows no microbes, the digester shows no gas name, and
   round 7 hides the last stage behind a "?" cover; the UV channel appears only in round 8.
   Placed in Real World → Civil & Water. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Civil & Water · Sewage Treatment Plant';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4f5568', PIPE = '#7d8fae', LAB = '#4a4f63',
    WATER = 'rgba(150,190,220,.55)', CLEAR = 'rgba(170,210,240,.5)', SLUDGE = '#cbbd9e', SPECK = '#a8946c', MICRO = '#5f9f6e', SOIL = '#efe6d6', GRASS = '#9fcf8a';
  const fr = x => x - Math.floor(x), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = n => '800 ' + n + 'px "Nunito", "Noto Sans", sans-serif';
  const wid = (ctx, s, size) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const fitSize = (ctx, s, maxW, hi, lo) => { let size = hi; while (size > lo && wid(ctx, s, size) > maxW) size--; return size; };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const pipe = (ctx, pts, col = PIPE, lw = 9) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.lineCap = 'butt'; };
  // moving dashes along a pipe: the direction of flow, at a calm fixed speed
  const flow = (ctx, pts, col = '#eef5ff', lw = 3, speed = 24) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash([7, 8]); ctx.lineDashOffset = -now() * speed; ctx.beginPath();
    pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; };
  const pflow = (ctx, pts, col = PIPE, lw = 9, speed = 24) => { pipe(ctx, pts, col, lw); flow(ctx, pts, '#eef5ff', 3, speed); };
  // a translated label that shrinks to fit maxW, then wraps onto two lines (the second line sits at y)
  const lab = (ctx, key, x, y, align = 'center', maxW = 110, col = LAB) => { const s = T(key), size = fitSize(ctx, s, maxW, 15, 12);
    if (wid(ctx, s, size) <= maxW || !s.includes(' ')) { txt(ctx, s, x, y, col, wid(ctx, s, size) <= maxW ? size : fitSize(ctx, s, maxW, 12, 8), align); return; }
    const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m = Math.max(wid(ctx, w.slice(0, j).join(' '), 13), wid(ctx, w.slice(j).join(' '), 13)); if (m < bw) { bw = m; best = j; } }
    const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, maxW, 14, 9), fitSize(ctx, b, maxW, 14, 9));
    txt(ctx, a, x, y - sz - 2, col, sz, align); txt(ctx, b, x, y, col, sz, align); };
  // water with a gently rippling surface between x0 and x1, from `top` down to `bot`
  const water = (ctx, x0, x1, top, bot, col = WATER) => { const t = now(); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x0, bot);
    for (let x = x0; x <= x1; x += 4) ctx.lineTo(x, top + 1.5 * Math.sin(x * 0.08 + t * 1.6)); ctx.lineTo(x1, bot); ctx.closePath(); ctx.fill(); };
  // an open-topped tank outline
  const tank = (ctx, x0, x1, top, bot) => { ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, top); ctx.lineTo(x0, bot); ctx.lineTo(x1, bot); ctx.lineTo(x1, top); ctx.stroke(); };
  // bubbles rising from each source x at the floor yb up to the surface yt; they grow a little as they rise
  const bubbles = (ctx, xs, yb, yt, per, speed = 0.22) => { const t = now();
    xs.forEach((x0, i) => { for (let k = 0; k < per; k++) { const p = fr(k / per + i * 0.37 + t * speed), y = yb - p * (yb - yt - 6);
      circ(ctx, x0 + 4 * Math.sin(t * 2.1 + k * 1.3 + i) + 5 * p * Math.sin(i * 2.3), y, 2.2 + 1.8 * p, 'rgba(255,255,255,.9)', '#7fa8cc', 1.4); } }); };
  // a fan or impeller turning at a calm speed
  const fan = (ctx, x, y, r, spd) => { circ(ctx, x, y, r, '#dfe3ec', DARK, 2.5); const a0 = now() * spd;
    for (let k = 0; k < 4; k++) { const a = a0 + k * TAU / 4; line(ctx, x, y, x + (r - 4) * Math.cos(a), y + (r - 4) * Math.sin(a), DARK, 3); } circ(ctx, x, y, 4, DARK); };
  // a small clock whose hands turn slowly (the time a stage takes)
  const clock = (ctx, x, y, r) => { const t = now(); circ(ctx, x, y, r, '#fff', DARK, 2.5);
    for (let k = 0; k < 12; k++) { const a = k * TAU / 12; line(ctx, x + (r - 4) * Math.cos(a), y + (r - 4) * Math.sin(a), x + (r - 1) * Math.cos(a), y + (r - 1) * Math.sin(a), DARK, 1.5); }
    line(ctx, x, y, x + (r - 5) * Math.cos(t * 0.6 - Math.PI / 2), y + (r - 5) * Math.sin(t * 0.6 - Math.PI / 2), DARK, 2);
    line(ctx, x, y, x + (r - 9) * Math.cos(t * 0.05 - Math.PI / 2), y + (r - 9) * Math.sin(t * 0.05 - Math.PI / 2), DARK, 3); };
  // the round's slider picture lives in the panel x 700…930, y 205…495
  const panel = ctx => { ctx.fillStyle = '#f7f8fc'; U.rr(ctx, 700, 205, 230, 290, 14); ctx.fill(); ctx.strokeStyle = '#d6d9e4'; ctx.lineWidth = 2; ctx.stroke(); };
  const SEED = Array.from({ length:80 }, (_, k) => [fr(k * 0.7548777 + 0.11), fr(k * 0.5698403 + 0.37), fr(k * 0.618034 + 0.2)]);

  /* ---- R1: the town, its sewer and the plant; the panel fills 100 m³ cubes with the slider ---- */
  const person = (ctx, x, y) => { circ(ctx, x, y - 16, 6, VIO); ctx.fillStyle = VIO; U.rr(ctx, x - 7, y - 9, 14, 16, 5); ctx.fill(); };
  const drop = (ctx, x, y) => { ctx.fillStyle = '#5c9fd6'; ctx.beginPath(); ctx.moveTo(x, y - 20); ctx.quadraticCurveTo(x + 10, y - 6, x + 8, y); ctx.arc(x, y, 8, 0, Math.PI); ctx.quadraticCurveTo(x - 10, y - 6, x, y - 20); ctx.fill(); };
  const r1 = (ctx, v) => { const t = now();
    ctx.fillStyle = SOIL; ctx.fillRect(0, 320, 690, 200); ctx.fillStyle = GRASS; ctx.fillRect(0, 312, 690, 10);
    // houses, a block of flats and their drains
    const H = [[20, 46], [80, 40], [134, 50], [196, 44], [252, 40]];
    H.forEach(([x, w], i) => { const h = 44 + (i % 2) * 10, y = 312 - h; ctx.fillStyle = ['#f1d9b5', '#d9e4f2', '#f0d0c8', '#e2ecd6', '#efe3c4'][i]; ctx.fillRect(x, y, w, h);
      ctx.fillStyle = '#b5675a'; ctx.beginPath(); ctx.moveTo(x - 5, y); ctx.lineTo(x + w / 2, y - 22); ctx.lineTo(x + w + 5, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#8fb7dd'; ctx.fillRect(x + 8, y + 10, 10, 10); ctx.fillStyle = '#9a7a5a'; ctx.fillRect(x + w - 16, y + h - 20, 10, 20);
      const d = [[x + w / 2, 312], [x + w / 2, 380]]; pipe(ctx, d, '#9aa6bd', 5); });
    ctx.fillStyle = '#dcdfe8'; ctx.fillRect(310, 200, 70, 112); ctx.fillStyle = '#8fb7dd'; for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) ctx.fillRect(318 + c * 21, 210 + r * 20, 12, 11);
    pipe(ctx, [[345, 312], [345, 380]], '#9aa6bd', 5);
    H.forEach(([x, w]) => flow(ctx, [[x + w / 2, 316], [x + w / 2, 378]], '#eef5ff', 2, 16)); flow(ctx, [[345, 316], [345, 378]], '#eef5ff', 2, 16);
    // the sewer, sloping gently down towards the plant
    const sw = [[20, 380], [600, 392], [600, 300]]; pflow(ctx, sw, PIPE, 12, 26);
    // the plant: a building and two round tanks
    ctx.fillStyle = '#e6e9f0'; U.rr(ctx, 560, 240, 120, 72, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    [[590, 290], [650, 290]].forEach(([x, y], i) => { ctx.fillStyle = '#c9dbe9'; ctx.beginPath(); ctx.ellipse(x, y, 22, 9, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
      const a = t * 0.5 + i; line(ctx, x, y, x + 18 * Math.cos(a), y + 7 * Math.sin(a), DARK, 2); });
    lab(ctx, 'treatment plant', 620, 230, 'center', 140); lab(ctx, 'sewer', 300, 420, 'center', 120);
    person(ctx, 40, 478); txt(ctx, '× 20 000', 56, 476, VIO, 18); drop(ctx, 220, 474); txt(ctx, '150 L / day', 236, 476, VIO, 18);
    // panel: 60 cubes, each 100 m³; the slider fills them row by row from the bottom
    panel(ctx); const n = clamp(Math.round(v / 100), 0, 60), S = 18, gap = 3, X0 = 710, Y0 = 400;
    for (let k = 0; k < 60; k++) { const c = k % 10, r = Math.floor(k / 10), x = X0 + c * (S + gap), y = Y0 - (r + 1) * (S + gap);
      ctx.fillStyle = k < n ? '#7fb3e0' : '#eef1f6'; ctx.fillRect(x, y, S, S); ctx.strokeStyle = k < n ? '#4f86b8' : '#cfd4df'; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, S, S); }
    ctx.fillStyle = '#7fb3e0'; ctx.fillRect(760, 432, S, S); ctx.strokeStyle = '#4f86b8'; ctx.strokeRect(760, 432, S, S); txt(ctx, '= 100 m³', 786, 447, SOFT, 16); };

  /* ---- R2: the bar screen in the inlet channel, a chain of rakes climbing it, an empty skip at the top ---- */
  const r2 = ctx => { const t = now();
    pflow(ctx, [[0, 330], [60, 330]], PIPE, 12, 26);
    ctx.fillStyle = '#e8ebf1'; ctx.fillRect(40, 290, 450, 150); water(ctx, 40, 490, 304, 440);
    flow(ctx, [[60, 360], [480, 360]], 'rgba(255,255,255,.8)', 3, 22); flow(ctx, [[70, 400], [480, 400]], 'rgba(255,255,255,.8)', 3, 18);
    tank(ctx, 40, 490, 270, 440);
    // the screen: slanted bars from the channel floor up to the deck
    const B = [250, 440], Tp = [310, 205], dx = Tp[0] - B[0], dy = Tp[1] - B[1];
    for (let k = -2; k <= 2; k++) line(ctx, B[0] + k * 5, B[1], Tp[0] + k * 5, Tp[1], '#6d7488', 2.5);
    // the rake chain: two runs parallel to the screen, rakes moving up the front run and down the back run
    const L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux, off = 18;
    line(ctx, B[0] - nx * off, B[1] - ny * off, Tp[0] - nx * off, Tp[1] - ny * off, '#9aa1b2', 2);
    for (let k = 0; k < 3; k++) { const p = fr(k / 3 + t * 0.07), x = B[0] + dx * p - nx * 6, y = B[1] + dy * p - ny * 6;
      line(ctx, x, y, x - nx * 16, y - ny * 16, DARK, 4); for (let j = -1; j <= 1; j++) line(ctx, x + ux * j * 6, y + uy * j * 6, x + ux * j * 6 + nx * 7, y + uy * j * 6 + ny * 7, DARK, 2); }
    // the deck, a chute and an empty skip
    ctx.fillStyle = '#c3c8d6'; ctx.fillRect(290, 196, 60, 10); line(ctx, 340, 206, 372, 236, '#9aa1b2', 5);
    ctx.fillStyle = '#7f9a86'; ctx.beginPath(); ctx.moveTo(360, 240); ctx.lineTo(460, 240); ctx.lineTo(450, 286); ctx.lineTo(370, 286); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    lab(ctx, 'from the sewer', 8, 256, 'left', 150); lab(ctx, 'bar screen', 250, 474, 'center', 160); line(ctx, 255, 456, 262, 425, '#8a8fa8', 1.5); };

  /* ---- R3: the primary settling tank; particles sink as the water creeps along; a scraper pushes sludge to the hopper ---- */
  const X0 = 100, X1 = 650, TOP = 250, BOT = 440, SURF = 268;
  const sludgeTop = x => 418 + 16 * (x - X0) / (X1 - X0);
  const r3 = (ctx, v) => { const t = now();
    pflow(ctx, [[0, 292], [X0, 292]], PIPE, 11, 22);
    // water, then the sludge layer and the hopper
    ctx.fillStyle = WATER; ctx.beginPath(); for (let x = X0; x <= X1; x += 4) { const y = SURF + 1.5 * Math.sin(x * 0.08 + t * 1.6); x === X0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
    ctx.lineTo(X1, BOT); ctx.lineTo(190, BOT); ctx.lineTo(160, 480); ctx.lineTo(130, 480); ctx.lineTo(X0, BOT); ctx.closePath(); ctx.fill();
    ctx.fillStyle = SLUDGE; ctx.beginPath(); ctx.moveTo(X0, sludgeTop(X0)); ctx.lineTo(X1, sludgeTop(X1)); ctx.lineTo(X1, BOT); ctx.lineTo(190, BOT); ctx.lineTo(160, 480); ctx.lineTo(130, 480); ctx.lineTo(X0, BOT); ctx.closePath(); ctx.fill();
    // particles: carried slowly along while they sink; heavier ones (larger) sink sooner
    for (let k = 0; k < 34; k++) { const s = SEED[k], p = fr(s[0] + t * 0.045), x = 120 + p * 500, y0 = 280 + s[1] * 50, q = Math.min(1, p * (1.2 + s[2]));
      dot(ctx, x, y0 + q * (sludgeTop(x) - 4 - y0), SPECK, 2 + s[2] * 1.4); }
    // the scraper moving slowly along the floor
    const sx = 220 + 380 * (0.5 - 0.5 * Math.cos(t * 0.35)); ctx.fillStyle = '#6d7488'; ctx.fillRect(sx - 3, sludgeTop(sx) - 8, 6, BOT - sludgeTop(sx) + 6); line(ctx, sx, sludgeTop(sx) - 8, sx, SURF + 8, '#9aa1b2', 2);
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X0, TOP); ctx.lineTo(X0, BOT); ctx.lineTo(130, 480); ctx.lineTo(160, 480); ctx.lineTo(190, BOT); ctx.lineTo(X1, BOT); ctx.lineTo(X1, TOP); ctx.stroke();
    // clear water leaves over the far weir
    pflow(ctx, [[X1, 276], [690, 276]], '#6fa6d8', 8, 18);
    txt(ctx, '3000 m³/day', 8, 236, VIO, 17); clock(ctx, 560, 222, 18); txt(ctx, '2 h', 584, 229, VIO, 18);
    lab(ctx, 'primary settling tank', 340, 236, 'center', 220); lab(ctx, 'sludge', 200, 500, 'left', 120);
    // panel: a tank whose water rises with the slider (0…600 m³)
    panel(ctx); const px0 = 790, px1 = 890, pb = 460, ph = 220, f = clamp(v, 0, 600) / 600;
    if (f > 0.005) water(ctx, px0 + 2, px1 - 2, pb - ph * f, pb, 'rgba(127,179,224,.75)');
    tank(ctx, px0, px1, pb - ph - 6, pb);
    for (let k = 0; k <= 3; k++) { const y = pb - ph * k / 3; line(ctx, px0 - 10, y, px0, y, DARK, 2); txt(ctx, String(k * 200), px0 - 14, y + 5, SOFT, 13, 'right'); }
    txt(ctx, 'm³', (px0 + px1) / 2, pb + 24, SOFT, 15, 'center'); };

  /* ---- R4: the aeration tank: a blower drives air down to diffusers on the floor; bubbles rise (no microbes drawn) ---- */
  const r4 = ctx => {
    ctx.fillStyle = '#eef1f6'; ctx.fillRect(40, 230, 450, 240); water(ctx, 40, 490, 250, 470);
    const air = [[150, 175], [270, 175], [270, 456], [70, 456], [470, 456]];
    pipe(ctx, [[150, 175], [270, 175], [270, 456]], '#9aa6bd', 8); pipe(ctx, [[64, 456], [476, 456]], '#9aa6bd', 8);
    flow(ctx, [[150, 175], [270, 175], [270, 452]], '#ffffff', 2.5, 30); flow(ctx, [[270, 456], [70, 456]], '#ffffff', 2.5, 30); flow(ctx, [[270, 456], [470, 456]], '#ffffff', 2.5, 30);
    const xs = []; for (let x = 80; x <= 460; x += 38) if (Math.abs(x - 270) > 12) xs.push(x);
    xs.forEach(x => { ctx.fillStyle = '#6d7488'; U.rr(ctx, x - 9, 446, 18, 6, 3); ctx.fill(); });
    bubbles(ctx, xs, 444, 250, 6, 0.24);
    tank(ctx, 40, 490, 220, 470);
    ctx.fillStyle = '#e6e9f0'; U.rr(ctx, 60, 140, 90, 70, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke(); fan(ctx, 105, 175, 22, 5);
    lab(ctx, 'blower', 105, 130, 'center', 130); lab(ctx, 'air', 300, 168, 'left', 80); lab(ctx, 'aeration tank', 265, 500, 'center', 220); };

  /* ---- R5: aeration tank with microbes rolling round, then the clarifier where they settle; the panel shows the removal ---- */
  const r5 = (ctx, v) => { const t = now();
    pflow(ctx, [[0, 300], [30, 300]], PIPE, 10, 22);
    ctx.fillStyle = '#eef1f6'; ctx.fillRect(30, 250, 340, 210); water(ctx, 30, 370, 266, 460);
    // microbes rolling round the tank with the bubble-driven circulation
    for (let k = 0; k < 26; k++) { const s = SEED[k + 20], a = s[0] * TAU + t * 0.28, rr = 0.45 + 0.55 * s[1];
      const x = 200 + 150 * rr * Math.cos(a), y = 362 + 80 * rr * Math.sin(a); ctx.fillStyle = MICRO; ctx.beginPath(); ctx.ellipse(x, y, 4.5, 2.6, a + s[2] * 3, 0, TAU); ctx.fill(); }
    pipe(ctx, [[265, 222], [265, 452]], '#9aa6bd', 7); pipe(ctx, [[46, 452], [354, 452]], '#9aa6bd', 7); flow(ctx, [[265, 222], [265, 450]], '#ffffff', 2.5, 30);
    const xs = []; for (let x = 60; x <= 350; x += 36) if (Math.abs(x - 265) > 12) xs.push(x);
    xs.forEach(x => { ctx.fillStyle = '#6d7488'; U.rr(ctx, x - 8, 443, 16, 6, 3); ctx.fill(); }); bubbles(ctx, xs, 441, 266, 5, 0.24);
    tank(ctx, 30, 370, 244, 460);
    ctx.fillStyle = '#e6e9f0'; U.rr(ctx, 232, 182, 66, 40, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); fan(ctx, 265, 202, 15, 5);
    lab(ctx, 'air', 306, 206, 'left', 70);
    pflow(ctx, [[370, 300], [420, 300]], PIPE, 9, 18);
    // the clarifier: a round tank with a cone floor; flocs of microbes sink into the cone, clear water leaves at the top
    const C0 = 420, C1 = 640, CT = 260, CW = 390, CX = 530, CB = 470;
    ctx.fillStyle = CLEAR; ctx.beginPath(); for (let x = C0; x <= C1; x += 4) { const y = 274 + 1.5 * Math.sin(x * 0.08 + t * 1.6); x === C0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
    ctx.lineTo(C1, CW); ctx.lineTo(CX, CB); ctx.lineTo(C0, CW); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#b8c7a0'; ctx.beginPath(); ctx.moveTo(CX - 40, CB - 29); ctx.lineTo(CX + 40, CB - 29); ctx.lineTo(CX, CB); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 18; k++) { const s = SEED[k + 50], p = fr(s[0] + t * 0.06), y = 300 + p * 140, hw = y < CW ? 100 : 100 * (CB - y) / (CB - CW);
      const x = CX + (s[1] * 2 - 1) * hw * (1 - 0.4 * p); ctx.fillStyle = '#7f9a6a'; ctx.beginPath(); ctx.ellipse(x, y, 3.5, 2.4, s[2] * 3, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(C0, CT); ctx.lineTo(C0, CW); ctx.lineTo(CX, CB); ctx.lineTo(C1, CW); ctx.lineTo(C1, CT); ctx.stroke();
    pflow(ctx, [[C1, 282], [690, 282]], '#6fa6d8', 8, 18);
    txt(ctx, T('BOD') + ' 250 mg/L', 8, 236, VIO, 17); txt(ctx, T('BOD') + ' 20 mg/L', 688, 260, VIO, 17, 'right');
    lab(ctx, 'aeration tank', 200, 492, 'center', 200); lab(ctx, 'clarifier', 610, 492, 'center', 150);
    // panel: a column 0…100 % that fills with the slider
    panel(ctx); const x = 790, y0 = 465, Hh = 230, W = 50, f = clamp(v, 0, 100) / 100; ctx.fillStyle = '#fff'; ctx.fillRect(x, y0 - Hh, W, Hh);
    ctx.fillStyle = 'rgba(95,159,110,.7)'; ctx.fillRect(x, y0 - Hh * f, W, Hh * f); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.strokeRect(x, y0 - Hh, W, Hh);
    for (let k = 0; k <= 4; k++) { const yy = y0 - Hh * k / 4; line(ctx, x + W, yy, x + W + 8, yy, DARK, 2); txt(ctx, String(k * 25), x + W + 12, yy + 5, SOFT, 13); }
    txt(ctx, '%', x + W / 2, y0 + 22, SOFT, 15, 'center'); };

  /* ---- R6: the digester: sludge in a closed egg-shaped tank, a slow mixer, gas bubbles, a gas holder and a generator ---- */
  const r6 = ctx => { const t = now(), cx = 200, cy = 330, rx = 120, ry = 140, lvl = 236;
    pflow(ctx, [[0, 420], [96, 420]], '#a99a7e', 10, 14);
    ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.clip();
    ctx.fillStyle = '#eef1f6'; ctx.fillRect(cx - rx, cy - ry, 2 * rx, 2 * ry); ctx.fillStyle = SLUDGE; ctx.beginPath(); ctx.moveTo(cx - rx, cy + ry);
    for (let x = cx - rx; x <= cx + rx; x += 4) ctx.lineTo(x, lvl + 1.5 * Math.sin(x * 0.07 + t * 1.2)); ctx.lineTo(cx + rx, cy + ry); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 24; k++) { const s = SEED[k], p = fr(s[0] + t * 0.15), x = cx - 80 + s[1] * 160 + 3 * Math.sin(t * 1.8 + k), y = 440 - p * (440 - lvl - 4);
      circ(ctx, x, y, 2 + 1.6 * p, 'rgba(255,255,255,.85)', '#9a8a6a', 1.2); }
    ctx.restore();
    // the mixer: a shaft from the roof with a paddle turning round it
    line(ctx, cx, 190, cx, 400, '#6d7488', 4); const c = Math.cos(t * 0.9); [340, 395].forEach(y => line(ctx, cx - 46 * c, y, cx + 46 * c, y, '#6d7488', 6));
    ctx.strokeStyle = DARK; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.stroke();
    // gas line to the holder (its bell rises and falls a little) and on to the generator
    const g1 = [[cx, 190], [cx, 160], [400, 160], [400, 175]]; pipe(ctx, g1, '#c9a56a', 7); flow(ctx, g1, '#fff7e6', 2.5, 20);
    const bell = 4 * Math.sin(t * 0.5); ctx.fillStyle = '#e6e9f0'; ctx.fillRect(350, 205, 100, 60); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.strokeRect(350, 205, 100, 60);
    ctx.fillStyle = '#d4d9e4'; U.rr(ctx, 358, 178 + bell, 84, 40, 12); ctx.fill(); ctx.stroke();
    const g2 = [[450, 240], [480, 240], [480, 380], [460, 380]]; pipe(ctx, g2, '#c9a56a', 7); flow(ctx, g2, '#fff7e6', 2.5, 20);
    ctx.fillStyle = '#e6e9f0'; U.rr(ctx, 350, 350, 110, 80, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke(); fan(ctx, 405, 390, 26, 4);
    lab(ctx, 'sludge', 8, 400, 'left', 90); lab(ctx, 'digester', cx, 498, 'center', 200); lab(ctx, 'gas', 300, 150, 'center', 120); lab(ctx, 'generator', 405, 456, 'center', 140); };

  /* ---- R7: the clarifier, then a covered last stage marked "?", then the outfall into the river ---- */
  const river = (ctx, x0, x1, top, bot) => { const t = now(); ctx.fillStyle = 'rgba(74,143,207,.7)'; ctx.beginPath(); ctx.moveTo(x0, bot);
    for (let x = x0; x <= x1; x += 4) ctx.lineTo(x, top + 3 * Math.sin(x * 0.06 + t * 1.4)); ctx.lineTo(x1, bot); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 2; for (let k = 0; k < 2; k++) { const yy = top + 22 + k * 24; ctx.beginPath();
      for (let x = x0 + 6; x <= x1 - 6; x += 4) { const y = yy + 2.5 * Math.sin(x * 0.1 - t * 1.2 + k); x === x0 + 6 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); } };
  const r7 = ctx => { const t = now();
    ctx.fillStyle = GRASS; ctx.fillRect(20, 400, 480, 14); river(ctx, 20, 500, 420, 505);
    const C0 = 40, C1 = 180, CX = 110; ctx.fillStyle = CLEAR; ctx.beginPath(); for (let x = C0; x <= C1; x += 4) { const y = 262 + 1.5 * Math.sin(x * 0.08 + t * 1.6); x === C0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
    ctx.lineTo(C1, 340); ctx.lineTo(CX, 390); ctx.lineTo(C0, 340); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(C0, 248); ctx.lineTo(C0, 340); ctx.lineTo(CX, 390); ctx.lineTo(C1, 340); ctx.lineTo(C1, 248); ctx.stroke();
    // a slow skimmer arm turning on the surface
    const a = t * 0.4; line(ctx, CX, 258, CX + 60 * Math.cos(a), 258, '#6d7488', 3); dot(ctx, CX, 258, '#6d7488', 4);
    pflow(ctx, [[C1, 270], [230, 270]], '#6fa6d8', 8, 18);
    ctx.fillStyle = '#e6e9f0'; U.rr(ctx, 230, 220, 130, 110, 12); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    txt(ctx, '?', 295, 295, VIO, 56, 'center');
    const out = [[360, 270], [440, 270], [440, 432]]; pflow(ctx, out, '#6fa6d8', 8, 18);
    lab(ctx, 'clarifier', CX, 236, 'center', 150); lab(ctx, 'river', 260, 490, 'center', 160, '#fff'); };

  /* ---- R8: the UV channel, then the treated water shared between a park, a factory and the river; the panel splits it ---- */
  const tree = (ctx, x, y) => { ctx.fillStyle = '#8a6a4a'; ctx.fillRect(x - 3, y - 18, 6, 18); circ(ctx, x, y - 28, 15, '#6db37a'); circ(ctx, x - 9, y - 22, 10, '#7cc08a'); };
  const r8 = (ctx, v) => { const t = now();
    // UV channel with lamp tubes in the water
    ctx.fillStyle = '#eef1f6'; ctx.fillRect(30, 300, 270, 70); water(ctx, 30, 300, 312, 370, CLEAR);
    flow(ctx, [[34, 344], [296, 344]], 'rgba(255,255,255,.85)', 3, 20);
    for (let x = 90; x <= 250; x += 32) { ctx.fillStyle = 'rgba(150,120,230,.25)'; U.rr(ctx, x - 10, 296, 20, 70, 8); ctx.fill(); ctx.fillStyle = '#9b86e0'; U.rr(ctx, x - 4, 290, 8, 74, 4); ctx.fill(); }
    tank(ctx, 30, 300, 290, 370); pipe(ctx, [[0, 330], [30, 330]], '#6fa6d8', 8);
    // branches: park (top), factory (middle), river (bottom)
    const jx = 340, kx = 395, pk = [[300, 330], [kx, 330], [kx, 250], [430, 250]], fc = [[kx, 330], [440, 330]], rv = [[jx, 330], [jx, 452]];
    [rv, pk, fc].forEach(p => pflow(ctx, p, '#6fa6d8', 8, 18));
    ctx.fillStyle = GRASS; ctx.fillRect(430, 262, 240, 12); [470, 560, 640].forEach(x => tree(ctx, x, 266));
    line(ctx, 515, 266, 515, 248, '#6d7488', 3); for (let k = 0; k < 10; k++) { const s = (k % 2 ? 1 : -1), p = fr(k / 10 + t * 0.4), dx = s * p * 34, y = 246 - 22 * Math.sin(Math.PI * p);
      dot(ctx, 515 + dx, y, '#5c9fd6', 2.4); }
    ctx.fillStyle = '#e6e9f0'; ctx.fillRect(440, 310, 110, 60); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.strokeRect(440, 310, 110, 60);
    ctx.fillStyle = '#d4d9e4'; ctx.beginPath(); ctx.moveTo(570, 375); ctx.lineTo(578, 318); ctx.lineTo(612, 318); ctx.lineTo(620, 375); ctx.closePath(); ctx.fill(); ctx.stroke();
    for (let k = 0; k < 4; k++) { const p = fr(k / 4 + t * 0.12); circ(ctx, 595 + 5 * Math.sin(k * 2 + t), 312 - p * 26, 5 + 5 * p, 'rgba(255,255,255,' + (0.85 - 0.7 * p).toFixed(2) + ')', null); }
    river(ctx, 330, 690, 452, 505);
    txt(ctx, '3000 m³/day', 8, 282, VIO, 17); txt(ctx, '70 %', 352, 318, VIO, 17);
    lab(ctx, 'UV disinfection', 165, 398, 'center', 220); lab(ctx, 'park', 600, 212, 'center', 110); lab(ctx, 'factory', 495, 396, 'center', 130); lab(ctx, 'river', 520, 494, 'center', 160, '#fff');
    // panel: a bar of the 3000 m³ a day, split by the slider into reused water and water to the river
    panel(ctx); const f = clamp(v, 0, 3000) / 3000, x = 720, y = 300, W = 190, Hh = 70;
    ctx.fillStyle = 'rgba(74,143,207,.55)'; ctx.fillRect(x, y, W, Hh); ctx.fillStyle = '#8cc9a0'; ctx.fillRect(x, y, W * f, Hh); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(x, y, W, Hh);
    for (let k = 0; k < 6; k++) { const p = fr(k / 6 + t * 0.15); if (W * f > 12) dot(ctx, x + 6 + p * (W * f - 12), y + 14 + (k * 11) % 42, '#ffffff', 2.5);
      if (W * (1 - f) > 12) dot(ctx, x + W * f + 6 + p * (W * (1 - f) - 12), y + 16 + (k * 13) % 40, '#ffffff', 2.5); }
    for (let k = 0; k <= 3; k++) { line(ctx, x + W * k / 3, y + Hh, x + W * k / 3, y + Hh + 8, DARK, 2); txt(ctx, String(k * 1000), x + W * k / 3, y + Hh + 26, SOFT, 13, 'center'); }
    lab(ctx, 'reused', x, y - 14, 'left', 100); lab(ctx, 'river', x + W, y - 14, 'right', 90); txt(ctx, 'm³/day', x + W / 2, y + Hh + 52, SOFT, 15, 'center'); };

  /* ---- four-way choice with the picture on the left; long options shrink to 17 px, then wrap onto two lines ---- */
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, MW = 345; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o), col = on ? '#fff' : INK; U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:col });
      if (wid(ctx, s, 17) <= MW) U.text(ctx, s, 568, y + 45, { size:fitSize(ctx, s, MW, 20, 17), color:col });
      else { const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m2 = Math.max(wid(ctx, w.slice(0, j).join(' '), 17), wid(ctx, w.slice(j).join(' '), 17)); if (m2 < bw) { bw = m2; best = j; } }
        const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, MW, 17, 11), fitSize(ctx, b, MW, 17, 11));
        U.text(ctx, a, 568, y + 33, { size:sz, color:col }); U.text(ctx, b, 568, y + 58, { size:sz, color:col }); } }); };
    return r; };

  /* ================= H137 · The sewage treatment plant ================= */
  G('w-civil')('H137', 'hssewage', '🚽', 'Sewage Treatment Plant', 'Treatment in stages: screen → settle → aerate → clarify → disinfect',
    'Every day a town sends the used water from its kitchens, bathrooms and factories through the sewers to a <b>wastewater treatment plant</b>. The plant is sized from the flow: flow per day = people × litres per person per day, and 1 m³ = 1000 L. Each tank is sized from its <b>detention time</b>, the time the water stays in it: volume = flow per hour × detention time. How much organic dirt the water carries is measured as its <b>BOD</b> (biochemical oxygen demand) in mg/L, and the removal is (in − out) ÷ in × 100 %. The water is cleaned in stages. <b>Screens</b> catch rags and plastics, and a grit channel lets sand and grit sink. A <b>primary settling tank</b> holds the water still long enough for heavy solids to sink as <b>sludge</b>. In the <b>aeration tank</b> air is bubbled in, because the bacteria that eat the dissolved organic load need oxygen. A <b>clarifier</b> lets those bacteria settle out again, and a last <b>disinfection</b> step with UV light or chlorine kills the remaining germs. The sludge goes to a closed, warm <b>digester</b>, where bacteria working without air turn it into <b>biogas</b>, mostly methane, which can run the plant\'s own generators. The clean water returns to a river or is reused for parks and industry.',
    'flow (m³/day) = people × L per person per day ÷ 1000      V = flow ÷ 24 × detention time (h)      BOD removal = (in − out) ÷ in × 100 %      reused = share × flow',
    '1 m³ = 1000 L, and a day has 24 h, so divide a daily flow by 24 to get the flow per hour. Removal compares what was taken out with what came in. A percentage of a flow is that fraction of it.',
    'Read your home water meter at the same time on two days and divide by the number of people at home: almost all of those litres go down the drain. Stir a spoon of garden soil into a tall glass jar of water and time how long the water above it takes to look clear: that is settling, the same step a primary settling tank uses.',
    [ pic('Daily flow', 'A town of <b>20 000 people</b> uses about <b>150 L</b> of water per person each day, and almost all of it goes down the drain. Set the flow of sewage reaching the plant each day in m³ (1 m³ = 1000 L).', 3000, [0, 6000, 100, 'daily sewage flow (m³/day)'],
        'Flow = 20 000 × 150 = 3 000 000 L a day, and 3 000 000 ÷ 1000 = 3000 m³/day: more than an Olympic swimming pool every day.', r1),
      chp('The bar screen', 'The sewage first passes the <b>screens</b>: rows of steel bars with a rake that lifts off whatever they catch and drops it into a skip. What does this first stage take out?',
        ['Dissolved salts from the water', 'Bacteria and viruses (germs)', 'Rags, plastics, sand and grit', 'Dissolved food waste (the BOD)'], 3,
        'The bars catch rags, plastics and other large objects that would block the pumps and pipes, and a slow grit channel just after them lets sand and grit sink. Germs and dissolved substances are far too small for any screen: they are dealt with in later stages.', r2),
      pic('Settling tank', 'The flow of <b>3000 m³/day</b> passes through a <b>primary settling tank</b>. The water must stay in it for <b>2 h</b>, so that heavy solids have time to sink. Set the tank\'s volume in m³.', 250, [0, 600, 10, 'settling tank volume (m³)'],
        'Flow per hour = 3000 ÷ 24 = 125 m³/h. Volume = 125 × 2 = 250 m³: the water creeps from one end to the other in 2 h, slowly enough for the solids to settle out as sludge.', r3),
      chp('Air bubbles', 'In the <b>aeration tank</b> a blower pushes air down to diffusers on the floor, so the water is full of fine bubbles for about <b>6 h</b>. Why is air bubbled in?',
        ['To cool the water before it leaves', 'Bacteria need oxygen to eat the waste', 'Bubbles carry the dirt up as foam', 'Air pushes the water through the tank'], 2,
        'The tank holds huge numbers of bacteria that feed on the dissolved organic matter (the BOD) and turn it into carbon dioxide, water and more bacteria. Like us, they need oxygen to do this, so the blowers run day and night; they use more electricity than anything else in the plant.', r4),
      pic('BOD removal', 'Sewage entering the <b>aeration tank</b> has a <b>BOD of 250 mg/L</b>. After the bacteria have fed and the <b>clarifier</b> has settled them out, the BOD is only <b>20 mg/L</b>. Set the share of the BOD removed, in %.', 92, [0, 100, 1, 'BOD removed (%)'],
        'Removal = (250 − 20) ÷ 250 × 100 % = 230 ÷ 250 × 100 % = 92 %. Many countries require treated water to have a BOD below about 25 mg/L before it may enter a river.', r5),
      chp('Biogas from sludge', 'The sludge from the settling tanks is pumped into a closed <b>digester</b> with no air inside, kept at about <b>35 °C</b> for about <b>20 days</b>. A gas collects at the top and runs a generator. How is this biogas made?',
        ['The heat boils its water into steam', 'It reacts with air and gives oxygen', 'Chlorine splits it into hydrogen', 'Bacteria without air make methane'], 4,
        'Without oxygen, other kinds of bacteria break the organic matter down step by step and give off biogas, about 60 % methane and 40 % carbon dioxide. Burning it in a gas engine makes electricity and the heat that keeps the digester warm, and the leftover sludge is smaller and no longer smells.', r6),
      chp('The last step', 'The water leaving the <b>final clarifier</b> looks clear and most of its BOD is gone, but it can still carry a few germs. What is the last step before it flows into the river?',
        ['Killing germs with UV light or chlorine', 'Another bar screen for large rubbish', 'Adding nutrients to feed river plants', 'Heating it so it mixes with the river'], 1,
        'This is disinfection: UV lamps in the channel damage the DNA of bacteria and viruses so that they cannot multiply, or a small dose of chlorine kills them. Nutrients are kept out of rivers on purpose, because they make algae grow wildly.', r7),
      pic('Water reuse', 'The plant cleans <b>3000 m³</b> of water a day. After disinfection, <b>70 %</b> of it is reused for watering parks and cooling factories, and the rest returns to the river. Set the water reused each day in m³.', 2100, [0, 3000, 100, 'water reused (m³/day)'],
        'Reused = 70 % × 3000 = 0.7 × 3000 = 2100 m³/day, and the other 3000 − 2100 = 900 m³ flows back to the river. Every cubic metre reused saves a cubic metre of drinking water.', r8) ]);
})();
