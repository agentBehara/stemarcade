/* ================= MIDDLE SCHOOL · Maths · Grade 6 chapter: Integers (syllabus topic H223) =================
   A sea-level world: sky above zero, water below, with a ruler of heights. Pictures: town cards in falling snow,
   a submarine and a diver drawn at the student's level, a day–night thermometer, a quiz board whose cards flip in turn,
   a hill-and-lake cross-section, and a turtle swimming along a number line.
   Eight rounds: ordering four temperatures, −40 + 15, the drop from 4 °C to −6 °C, the farthest from sea level
   (absolute value), a quiz score with +10 and −5, the height from a lake bed at −150 m to a hilltop at +350 m,
   6 × (−4) for a diver, and which product gives +12.
   Motion never acts out an answer: the submarine and diver sit at the student's value, the drop and the height
   difference are shown only on a separate gauge with its own scale, quiz cards flip at a fixed pace without a running
   total, and the choice-round pictures (snow, kite and fish, turtle) do not point to any option. */
(() => {
  const CH = 'Middle School Maths · Grade 6';
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => Math.max(0, ANIM_NOW());   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const panel = (ctx, x, y, w, h, col = 'rgba(123,92,255,.07)') => { ctx.fillStyle = col; U.rr(ctx, x, y, w, h, 16); ctx.fill(); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - h * 0.7 * Math.cos(a), y1 - h * 0.7 * Math.sin(a), col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.4), y1 - h * Math.sin(a - 0.4)); ctx.lineTo(x1 - h * Math.cos(a + 0.4), y1 - h * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill(); };
  /* ---- a vertical gauge on the right (x 834–900, y 208–488) showing only the slider value ---- */
  const gauge = (ctx, v, lo, hi, tick, unit = '') => { const x = 850, y0 = 480, y1 = 216, Y = q => y0 - (y0 - y1) * (cl(q, lo, hi) - lo) / (hi - lo);
    ctx.fillStyle = '#fff'; U.rr(ctx, x - 16, y1 - 8, 32, y0 - y1 + 16, 10); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    for (let q = lo; q <= hi + 1e-9; q += tick) { line(ctx, x + 16, Y(q), x + 26, Y(q), '#5d6475', 2); txt(ctx, fmt(Math.round(q * 100) / 100) + unit, x + 30, Y(q) + 5, SOFT, 13); }
    const b = Y(Math.max(lo, Math.min(0, hi))); ctx.fillStyle = 'rgba(123,92,255,.3)'; ctx.fillRect(x - 10, Math.min(Y(v), b), 20, Math.abs(b - Y(v)));
    ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(x - 18, Y(v)); ctx.lineTo(x - 32, Y(v) - 8); ctx.lineTo(x - 32, Y(v) + 8); ctx.closePath(); ctx.fill(); };
  /* ---- choice rounds: a picture on the left, four boxes on the right; long answers shrink to 17 px, then wrap onto two rows ---- */
  const BOXX = 525, BOXW = 410, TXTX = BOXX + 50, TXTW = BOXW - 64;
  const fitText = (ctx, s) => { ctx.save(); const W = sz => { ctx.font = FONT(sz); return ctx.measureText(s).width; };
    for (let sz = 20; sz >= 17; sz--) if (W(sz) <= TXTW) { ctx.restore(); return { size:sz, rows:[s] }; }
    const words = s.split(' '); let best = null;
    for (let sz = 17; sz >= 12 && !best; sz--) { W(sz); let rows, a;
      let bi = -1, bw = Infinity; for (let i = 1; i < words.length; i++) { const l = ctx.measureText(words.slice(0, i).join(' ')).width, r = ctx.measureText(words.slice(i).join(' ')).width, m = Math.max(l, r); if (m < bw) { bw = m; bi = i; } }
      if (bi > 0) { rows = [words.slice(0, bi).join(' '), words.slice(bi).join(' ')]; a = bw; } else { rows = [s]; a = ctx.measureText(s).width; }
      if (a <= TXTW || sz === 12) best = { size:sz, rows }; }
    ctx.restore(); return best; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, BOXX, y, BOXW, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK, f = fitText(ctx, T(o)); txt(ctx, 'ABCD'[i], BOXX + 20, y + 45, col, 20);
      if (f.rows.length === 1) txt(ctx, f.rows[0], TXTX, y + 44, col, f.size); else f.rows.forEach((s, j) => txt(ctx, s, TXTX, y + 32 + j * (f.size + 5), col, f.size)); }); };
    return r; };
  /* ---- the sea-level world ---- */
  const SKY = '#e4f1fb';
  // sky and sea in a box; Y maps a height in metres to a y pixel; waves roll along the surface
  const sea = (ctx, x0, x1, top, bot, y0) => { const t = now(); ctx.save(); ctx.beginPath(); U.rr(ctx, x0, top, x1 - x0, bot - top, 16); ctx.clip();
    ctx.fillStyle = SKY; ctx.fillRect(x0, top, x1 - x0, y0 - top);
    const g = ctx.createLinearGradient(0, y0, 0, bot); g.addColorStop(0, '#8fd0f2'); g.addColorStop(1, '#2a6aa6'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(x0, bot); for (let x = x0; x <= x1 + 10; x += 10) ctx.lineTo(x, y0 + 3 * Math.sin(x / 28 - t * 1.6)); ctx.lineTo(x1 + 10, bot); ctx.closePath(); ctx.fill();
    // light ripples drifting under the surface
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { const x = x0 + fr(i * 0.37 + t * 0.04) * (x1 - x0), y = y0 + 22 + (i % 3) * 26; ctx.beginPath(); ctx.moveTo(x - 14, y); ctx.quadraticCurveTo(x, y - 5, x + 14, y); ctx.stroke(); }
    ctx.restore(); ctx.strokeStyle = '#9fb3c8'; ctx.lineWidth = 2; U.rr(ctx, x0, top, x1 - x0, bot - top, 16); ctx.stroke(); };
  // a ruler of heights at x from lo to hi (step), returns the Y map
  const ruler = (ctx, x, top, bot, lo, hi, step, unit = ' m') => { const Y = h => bot - (h - lo) / (hi - lo) * (bot - top);
    ctx.fillStyle = 'rgba(255,255,255,.88)'; U.rr(ctx, x - 70, top - 12, 86, bot - top + 24, 10); ctx.fill();
    line(ctx, x, Y(hi), x, Y(lo), INK, 2);
    for (let h = lo; h <= hi + 1e-9; h += step) { const z = Math.abs(h) < 1e-9; line(ctx, x - (z ? 9 : 6), Y(h), x + (z ? 9 : 6), Y(h), z ? RED : INK, z ? 3 : 2); txt(ctx, (h > 0 ? '+' : '') + fmt(h) + unit, x - 12, Y(h) + 5, z ? RED : SOFT, 13, 'right'); }
    return Y; };
  const bubbles = (ctx, x, y, top, n = 5) => { const t = now(); for (let i = 0; i < n; i++) { const s = fr(t * 0.45 + i / n), yy = y - s * (y - top); if (yy < top + 4) continue; circ(ctx, x + 6 * Math.sin(t * 2 + i * 1.7) + (i % 2) * 6, yy, 3 + (i % 3), null, 'rgba(255,255,255,.8)', 1.5); } };
  const sub = (ctx, x, y) => { const t = now(); ctx.fillStyle = '#f2b632'; ctx.beginPath(); ctx.ellipse(x, y, 54, 20, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#a8742a'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#f2b632'; U.rr(ctx, x - 14, y - 34, 30, 18, 6); ctx.fill(); ctx.stroke(); line(ctx, x + 6, y - 34, x + 6, y - 46, '#a8742a', 3);
    [-22, 0, 22].forEach(dx => circ(ctx, x + dx, y, 6, '#bfe6ff', '#a8742a', 2));
    const a = t * 6; ctx.save(); ctx.translate(x - 58, y); ctx.scale(1, Math.cos(a)); ctx.fillStyle = '#7a8597'; ctx.fillRect(-3, -14, 6, 28); ctx.restore(); };
  const diver = (ctx, x, y) => { const t = now(), k = Math.sin(t * 4); ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = '#e07a3f'; U.rr(ctx, -30, -9, 50, 18, 9); ctx.fill(); ctx.fillStyle = '#7a8597'; U.rr(ctx, -24, -17, 32, 9, 4); ctx.fill();
    circ(ctx, 28, 0, 11, '#f5cfa6'); ctx.fillStyle = '#4fb3e8'; U.rr(ctx, 30, -6, 10, 8, 3); ctx.fill();
    line(ctx, -30, -4, -46, -6 + 6 * k, '#2f3445', 4); line(ctx, -30, 4, -46, 6 - 6 * k, '#2f3445', 4);
    ctx.fillStyle = '#2f3445'; ctx.beginPath(); ctx.ellipse(-52, -6 + 7 * k, 9, 4, 0.3 * k, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(-52, 6 - 7 * k, 9, 4, -0.3 * k, 0, TAU); ctx.fill(); ctx.restore(); };
  const fish = (ctx, x, y, dir = 1, col = '#ff8a5c') => { ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1); const w = Math.sin(now() * 6) * 0.35;
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 18, 10, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-28, -9 + 6 * w); ctx.lineTo(-28, 9 + 6 * w); ctx.closePath(); ctx.fill(); circ(ctx, 9, -2, 2.5, INK); ctx.restore(); };
  const cloud = (ctx, x, y, s = 1) => { ctx.fillStyle = 'rgba(255,255,255,.95)'; [[0, 0, 18], [18, -8, 16], [34, 0, 15], [16, 6, 16]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, TAU); ctx.fill(); }); };

  /* ---- round pictures ---- */
  // R1: four town cards with their night temperatures, snow drifting down
  const SNOW = Array.from({ length:34 }, (_, i) => [fr(i * 0.618), fr(i * 0.377 + 0.1), 2 + (i % 3)]);
  const r1 = ctx => { const t = now(); ctx.fillStyle = '#c9daf0'; U.rr(ctx, 30, 120, 470, 370, 16); ctx.fill();
    [['−3 °C', '#3d7fd6'], ['2 °C', '#e07a3f'], ['−7 °C', '#9b6ad6'], ['0 °C', '#4caf6a']].forEach(([s, col], i) => { const x = 60 + (i % 2) * 220, y = 150 + Math.floor(i / 2) * 170;
      ctx.fillStyle = '#fff'; U.rr(ctx, x, y, 190, 140, 14); ctx.fill(); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 2; ctx.stroke();
      // a little house with a snowy roof
      ctx.fillStyle = col; ctx.fillRect(x + 22, y + 62, 54, 46); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x + 14, y + 64); ctx.lineTo(x + 49, y + 34); ctx.lineTo(x + 84, y + 64); ctx.closePath(); ctx.fill(); ctx.strokeStyle = col; ctx.stroke();
      ctx.fillStyle = '#ffe9a8'; ctx.fillRect(x + 40, y + 76, 16, 16);
      txt(ctx, s, x + 140, y + 92, INK, 26, 'center'); });
    ctx.save(); ctx.beginPath(); U.rr(ctx, 30, 120, 470, 370, 16); ctx.clip();
    SNOW.forEach(([a, b, r]) => { const y = 120 + fr(b + t * 0.08 * (1 + r / 4)) * 380, x = 30 + a * 470 + 8 * Math.sin(t + a * 9); circ(ctx, x, y, r, 'rgba(255,255,255,.95)', 'rgba(150,170,200,.6)', 1); });
    ctx.restore(); };
  // R2: the submarine sits at the student's level; a faint outline marks where it started (−40 m)
  const r2 = (ctx, v) => { const top = 120, bot = 496, lo = -60, hi = 20, Y0 = bot - 22 - (0 - lo) / (hi - lo) * (bot - top - 44);
    sea(ctx, 30, 670, top, bot, Y0); cloud(ctx, 520 + 30 * Math.sin(now() * 0.3), 150, 0.9); const Y = ruler(ctx, 140, top + 22, bot - 22, lo, hi, 10);
    ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(400, Y(-40), 54, 20, 0, 0, TAU); ctx.stroke(); ctx.restore();
    const y = Y(cl(v, lo, hi)); bubbles(ctx, 420, y - 30, Y0 + 6); sub(ctx, 400, y); line(ctx, 150, y, 330, y, 'rgba(58,47,176,.5)', 2); fish(ctx, 590 - 40 * Math.sin(now() * 0.5), Y(-50), -1); };
  // R3: a thermometer from −10 to 10 °C; the liquid moves between the noon (4) and night (−6) readings; the student's drop is on the gauge
  const r3 = (ctx, v) => { const t = now(), day = 0.5 + 0.5 * Math.cos(t * TAU / 8), top = 140, bot = 470;
    panel(ctx, 30, 120, 640, 376); const Y = h => bot - 30 - (h + 10) / 20 * (bot - top - 60);
    // sky strip that turns from day to night
    ctx.fillStyle = 'rgb(' + Math.round(40 + 190 * day) + ',' + Math.round(50 + 190 * day) + ',' + Math.round(110 + 140 * day) + ')'; U.rr(ctx, 400, 140, 240, 160, 14); ctx.fill();
    ctx.save(); ctx.beginPath(); U.rr(ctx, 400, 140, 240, 160, 14); ctx.clip(); circ(ctx, 500, 320 - 150 * day, 18, '#ffd54a'); ctx.restore();
    if (day < 0.6) { ctx.globalAlpha = 1 - day / 0.6; circ(ctx, 590, 180, 14, '#f4f1d6'); circ(ctx, 596, 175, 12, 'rgb(' + Math.round(40 + 190 * day) + ',' + Math.round(50 + 190 * day) + ',' + Math.round(110 + 140 * day) + ')'); ctx.globalAlpha = 1; }
    ctx.fillStyle = '#fff'; U.rr(ctx, 200, top, 60, bot - top, 30); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    for (let h = -10; h <= 10; h += 1) { line(ctx, 262, Y(h), h % 5 ? 270 : 276, Y(h), '#5d6475', 2); if (h % 2 === 0) txt(ctx, fmt(h), 282, Y(h) + 5, h ? SOFT : RED, 13); }
    const lvl = -6 + 10 * day; ctx.fillStyle = '#e04848'; ctx.fillRect(220, Y(lvl), 20, Y(-10) - Y(lvl) + 20); circ(ctx, 230, bot - 8, 22, '#e04848');
    // the two given readings
    circ(ctx, 170, Y(4), 13, '#ffd54a', '#c9a227'); line(ctx, 184, Y(4), 214, Y(4), '#c9a227', 2);
    circ(ctx, 170, Y(-6), 12, '#f4f1d6', '#7a8597'); circ(ctx, 176, Y(-6) - 5, 10, '#fff'); line(ctx, 184, Y(-6), 214, Y(-6), '#7a8597', 2);
    gauge(ctx, v, 0, 20, 2); };
  // R4: a kite in the sky, a fish and a crab below; nothing is drawn at the given heights
  const r4 = ctx => { const t = now(), y0 = 300; sea(ctx, 30, 500, 120, 496, y0);
    const kx = 330 + 30 * Math.sin(t * 0.7), ky = 170 + 10 * Math.sin(t * 1.1); line(ctx, 120, y0 - 2, kx, ky + 30, '#8a7f6a', 1.5);
    ctx.fillStyle = '#e04848'; ctx.beginPath(); ctx.moveTo(kx, ky - 26); ctx.lineTo(kx + 20, ky); ctx.lineTo(kx, ky + 30); ctx.lineTo(kx - 20, ky); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 4; i++) circ(ctx, kx + 8 * Math.sin(t * 2 + i), ky + 40 + i * 12, 3, '#3d7fd6');
    const bx = 160 + fr(t * 0.05) * 320; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx - 12, 210); ctx.quadraticCurveTo(bx - 6, 202 + 4 * Math.sin(t * 5), bx, 210); ctx.quadraticCurveTo(bx + 6, 202 + 4 * Math.sin(t * 5), bx + 12, 210); ctx.stroke();
    fish(ctx, 140 + fr(t * 0.06) * 340, 400 + 8 * Math.sin(t), 1); fish(ctx, 450 - fr(t * 0.045 + 0.5) * 300, 360, -1, '#ffc14d');
    const cx = 260 + 40 * Math.sin(t * 0.4); ctx.fillStyle = '#d0566b'; ctx.beginPath(); ctx.ellipse(cx, 470, 18, 11, 0, Math.PI, TAU); ctx.fill(); line(ctx, cx - 16, 468, cx - 26, 458 + 3 * Math.sin(t * 3), '#d0566b', 3); line(ctx, cx + 16, 468, cx + 26, 458 - 3 * Math.sin(t * 3), '#d0566b', 3);
    ctx.fillStyle = '#e9d9a8'; ctx.fillRect(32, 478, 466, 16); line(ctx, 30, y0, 500, y0, RED, 2); txt(ctx, '0', 40, y0 - 8, RED, 15); };
  // R5: ten quiz answers flip in one by one at a fixed pace; green tags +10, red tags −5; no running total
  const QUIZ = [1, 0, 0, 1, 0, 0, 0, 1, 0, 0];
  const r5 = (ctx, v) => { const t = now(), k = t > 0 ? Math.floor(t / 0.8) % 12 : 10; panel(ctx, 30, 120, 640, 376);
    QUIZ.forEach((ok, i) => { const x = 60 + (i % 5) * 120, y = 160 + Math.floor(i / 5) * 160, shown = i < k, flip = i === k - 1 && t > 0 ? cl(fr(t / 0.8) * 3, 0, 1) : 1, sx = shown ? Math.abs(Math.cos((1 - flip) * Math.PI / 2)) : 1;
      ctx.save(); ctx.translate(x + 45, y + 60); ctx.scale(sx || 0.02, 1); ctx.fillStyle = shown ? (ok ? '#e3f5e8' : '#fbe4e4') : '#fff'; U.rr(ctx, -45, -60, 90, 120, 12); ctx.fill(); ctx.strokeStyle = shown ? (ok ? '#4caf6a' : '#e06060') : '#c3c8d6'; ctx.lineWidth = 2.5; ctx.stroke();
      txt(ctx, String(i + 1), 0, -30, SOFT, 15, 'center'); if (shown) txt(ctx, ok ? '+10' : '−5', 0, 22, ok ? GRN : RED, 26, 'center'); else txt(ctx, '?', 0, 22, '#c3c8d6', 26, 'center'); ctx.restore(); });
    gauge(ctx, v, -50, 50, 10); };
  // R6: a hill and a lake in cross-section; the student's height difference is only on the gauge
  const r6 = (ctx, v) => { const t = now(), top = 130, bot = 486, Y = h => bot - (h + 200) / 600 * (bot - top);
    ctx.save(); ctx.beginPath(); U.rr(ctx, 30, 120, 640, 376, 16); ctx.clip(); ctx.fillStyle = SKY; ctx.fillRect(30, 120, 640, 376);
    cloud(ctx, 90 + fr(t * 0.02) * 600, 160, 0.8); cloud(ctx, 90 + fr(t * 0.02 + 0.5) * 600, 190, 0.6);
    // lake water first; the ground drawn over it leaves water only in the basin
    ctx.fillStyle = 'rgba(70,150,220,.85)'; ctx.beginPath(); ctx.moveTo(100, Y(-170)); ctx.lineTo(100, Y(10)); for (let x = 100; x <= 372; x += 8) ctx.lineTo(x, Y(10) + 2 * Math.sin(x / 15 - t * 2)); ctx.lineTo(372, Y(-170)); ctx.closePath(); ctx.fill();
    // ground with a lake on the left and a hill on the right
    ctx.fillStyle = '#9ccf7a'; ctx.beginPath(); ctx.moveTo(30, 496); ctx.lineTo(30, Y(30)); ctx.lineTo(110, Y(30)); ctx.quadraticCurveTo(160, Y(-150), 240, Y(-150)); ctx.quadraticCurveTo(320, Y(-150), 360, Y(10));
    ctx.quadraticCurveTo(470, Y(0), 540, Y(350)); ctx.quadraticCurveTo(600, Y(60), 670, Y(40)); ctx.lineTo(670, 496); ctx.closePath(); ctx.fill();
    const bx = 200 + 40 * Math.sin(t * 0.4); ctx.fillStyle = '#a0522d'; ctx.beginPath(); ctx.moveTo(bx - 20, Y(10) - 4); ctx.lineTo(bx + 20, Y(10) - 4); ctx.lineTo(bx + 13, Y(10) + 6); ctx.lineTo(bx - 13, Y(10) + 6); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.setLineDash([6, 6]); line(ctx, 30, Y(0), 670, Y(0), RED, 2); ctx.setLineDash([]); txt(ctx, '0 m', 640, Y(0) - 8, RED, 14, 'right');
    // the flag on the hilltop and a marker on the lake bed
    line(ctx, 540, Y(350), 540, Y(350) - 40, INK, 3); ctx.fillStyle = ORG; ctx.beginPath(); ctx.moveTo(540, Y(350) - 40); ctx.lineTo(540 + 24 + 3 * Math.sin(t * 3), Y(350) - 32); ctx.lineTo(540, Y(350) - 24); ctx.closePath(); ctx.fill();
    txt(ctx, '+350 m', 560, Y(350) + 4, INK, 16); circ(ctx, 240, Y(-150), 6, INK); txt(ctx, '−150 m', 240, Y(-150) + 26, INK, 16, 'center');
    ctx.strokeStyle = '#9fb3c8'; ctx.lineWidth = 2; U.rr(ctx, 30, 120, 640, 376, 16); ctx.stroke(); gauge(ctx, v, 0, 800, 100); };
  // R7: the diver sits at the student's level on the ruler
  const r7 = (ctx, v) => { const top = 120, bot = 496, lo = -40, hi = 10, Y0 = bot - 22 - (0 - lo) / (hi - lo) * (bot - top - 44);
    sea(ctx, 30, 670, top, bot, Y0); const Y = ruler(ctx, 140, top + 22, bot - 22, lo, hi, 5);
    const bt = now(); ctx.fillStyle = '#e07a3f'; ctx.beginPath(); ctx.moveTo(470, Y0 - 4 + 2 * Math.sin(bt * 1.6)); ctx.lineTo(560, Y0 - 4 + 2 * Math.sin(bt * 1.6)); ctx.lineTo(545, Y0 + 10); ctx.lineTo(485, Y0 + 10); ctx.closePath(); ctx.fill();
    const y = Y(cl(v, lo, hi)); line(ctx, 515, Y0, 515, y, 'rgba(255,255,255,.5)', 1.5); bubbles(ctx, 410, y - 16, Y0 + 6, 4); diver(ctx, 380, y); line(ctx, 150, y, 310, y, 'rgba(58,47,176,.5)', 2);
    fish(ctx, 600 - 50 * Math.sin(now() * 0.6), Y(-32), -1, '#ffc14d'); };
  // R8: a turtle swims to and fro along a number line from −12 to 12
  const r8 = ctx => { const t = now(); panel(ctx, 30, 120, 470, 376, 'rgba(80,160,220,.12)'); const X = n => 70 + (n + 12) / 24 * 390, y = 330;
    line(ctx, 55, y, 475, y, INK, 3); for (let n = -12; n <= 12; n += 1) { line(ctx, X(n), y - (n % 4 ? 5 : 9), X(n), y + (n % 4 ? 5 : 9), n ? INK : RED, n ? 2 : 3); if (n % 4 === 0) txt(ctx, fmt(n), X(n), y + 30, n ? SOFT : RED, 14, 'center'); }
    const s = 0.5 - 0.5 * Math.cos(t * TAU / 10), x = X(-11 + 22 * s), dir = Math.sin(t * TAU / 10) >= 0 ? 1 : -1;
    ctx.save(); ctx.translate(x, y - 46); ctx.scale(dir, 1); ctx.fillStyle = '#4caf6a'; ctx.beginPath(); ctx.ellipse(0, 0, 30, 18, 0, Math.PI, TAU); ctx.fill(); ctx.fillStyle = '#7fcf8f'; circ(ctx, 34, -6, 9, '#7fcf8f');
    const k = Math.sin(t * 5); [[-18, 1], [16, -1]].forEach(([dx, p]) => { ctx.fillStyle = '#7fcf8f'; ctx.beginPath(); ctx.ellipse(dx, 4, 9, 4, 0.5 * k * p, 0, TAU); ctx.fill(); }); circ(ctx, 37, -8, 2, INK); ctx.restore();
    for (let i = 0; i < 3; i++) circ(ctx, 120 + i * 140 + 20 * Math.sin(t * 0.8 + i), 200 + 10 * Math.sin(t + i * 2), 5 + i, null, 'rgba(60,120,180,.4)', 2); };

  /* ================= H223 · Integers ================= */
  G('ms-num')('H223', 'm6integer', '🌊', 'Sea Level Explorer', 'Integers: Number Line, Order, Adding & Subtracting, Absolute Value',
    '<b>Integers</b> are the whole numbers, zero and the negative numbers: …, −3, −2, −1, 0, 1, 2, 3, … On a number line, a number further to the right is bigger, so −2 is bigger than −5. Adding a positive number moves you right (or up); adding a negative number moves you left (or down). Subtracting a negative is the same as adding: 5 − (−2) = 5 + 2 = 7. The <b>absolute value</b> |a| is the distance of a from 0, so |−8| = 8 and |8| = 8. When you multiply, two signs that are the same give a positive answer, and two different signs give a negative answer.',
    'a − (−b) = a + b      |−a| = a      (+) × (−) = (−)      (−) × (−) = (+)      distance between a and b = |a − b|',
    'Draw a number line with 0 in the middle. Move right (up) to add and left (down) to subtract. Distance from 0 ignores the sign.',
    'Look at a weather map in winter or a map with heights above and below sea level. Write the numbers in order and find the gap between the highest and the lowest.',
    [ chp('Coldest to warmest', 'Four towns have these night temperatures: <b>−3 °C, 2 °C, −7 °C and 0 °C</b>. Which list goes from <b>coldest to warmest</b>?', ['−3, −7, 0, 2', '−7, −3, 0, 2', '0, 2, −3, −7', '2, 0, −3, −7'], 2,
        'On a number line −7 is furthest left, so it is the coldest. Then come −3, 0 and 2: −7 < −3 < 0 < 2.', r1),
      pic('Submarine rises', 'A submarine is at <b>−40 m</b> (40 m below sea level). It rises <b>15 m</b>. Where is it now?', -25, [-60, 20, 5, 'submarine level (m)', 0],
        '−40 + 15 = −25. The submarine is now 25 m below sea level.', r2),
      pic('Cold night', 'At noon it was <b>4 °C</b>. At night it was <b>−6 °C</b>. By how many degrees did the temperature <b>fall</b>?', 10, [0, 20, 1, 'fall in temperature (°C)'],
        '4 − (−6) = 4 + 6 = 10 degrees: 4 steps down to 0, then 6 more.', r3),
      chp('Farthest from zero', 'A kite flies at <b>+12 m</b>, a fish swims at <b>−15 m</b>, a bird is at <b>+9 m</b> and a crab is at <b>−4 m</b>. Which is <b>farthest</b> from sea level?', ['+12 m', '+9 m', '−15 m', '−4 m'], 3,
        'Distance from 0 is the absolute value: |+12| = 12, |+9| = 9, |−15| = 15, |−4| = 4. The fish at −15 m is farthest.', r4),
      pic('Quiz score', 'In a quiz a right answer gives <b>+10</b> and a wrong answer gives <b>−5</b>. A team has <b>3 right</b> and <b>7 wrong</b>. What is its score?', -5, [-50, 50, 5, 'team score', 0],
        '3 × 10 + 7 × (−5) = 30 − 35 = −5.', r5),
      pic('Hill and lake', 'A hilltop is at <b>+350 m</b>. The bottom of a lake is at <b>−150 m</b>. How much higher is the hilltop?', 500, [0, 800, 50, 'height difference (m)'],
        '350 − (−150) = 350 + 150 = 500 m.', r6),
      pic('Diver going down', 'A diver starts at sea level. She goes down <b>4 m</b> every minute. Where is she after <b>6 minutes</b>?', -24, [-40, 10, 1, 'diver level (m)', 0],
        '6 × (−4) = −24. She is 24 m below sea level.', r7),
      chp('Plus twelve', 'Which multiplication gives <b>+12</b>?', ['(−3) × (+4)', '(+3) × (−4)', '(−3) × (−4)', '(−6) × (+2)'], 3,
        'Two negatives give a positive: (−3) × (−4) = +12. Each of the others has one negative number, so it gives −12.', r8) ]);
})();
