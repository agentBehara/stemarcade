/* ================= MIDDLE SCHOOL · Chemistry · Grade 7 · Acids, Bases & Indicators (syllabus topic H210) =================
   A colour-clue bench: a stained shirt being soaped, a test tube of china-rose indicator with a drop of lemon falling,
   a dropper of phenolphthalein, a dropper adding base drop by drop, a factory tank being treated, a bowl of curd,
   an ant on the path, and a rack of eight test tubes. Motion is calm and never acts out an answer: drops fall and
   spread without changing colour, the stirrer turns at the same pace for every slider value, liquids slosh gently.
   Eight rounds: turmeric and soap, china rose with lemon, phenolphthalein turns pink in which liquid, base drops to
   neutralise 20 drops of acid, lime to treat factory waste water, the acid in curd, what to rub on an ant sting, and
   how many of eight liquids turn red litmus blue. No home experiments with chemicals. Chemistry → Middle School · Matter. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, BLU } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Middle School Chemistry · Grade 7 · Acids, Bases & Indicators';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const NAVY = '#26324d', GLASS = '#9fb3c8', CLEAR = 'rgba(200,220,240,.55)';
  const hash = i => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };   // fixed seeded numbers, never random per frame
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const data = (ctx, s, y = 142) => txt(ctx, s, 34, y, VIO, 19);

  // choice rounds: picture on the left (x < 505), the four options drawn as boxes on the right, long options wrap
  const wrap = (ctx, s, maxW, size) => { ctx.save(); ctx.font = FONT(size); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); ctx.restore(); return rows; };
  const fits = (ctx, rows, size, W) => { ctx.save(); ctx.font = FONT(size); const ok = rows.every(q => ctx.measureText(q).width <= W); ctx.restore(); return ok; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 542, y + 45, on ? '#fff' : VIO, 20, 'center'); const s = T(o); let size = 19, rows = wrap(ctx, s, 340, size);
      while ((rows.length > 2 || !fits(ctx, rows, size, 350)) && size > 11) { size--; rows = wrap(ctx, s, 340, size); }
      rows.slice(0, 2).forEach((q, j) => txt(ctx, q, 566, y + 37 + (j - (rows.length > 1 ? 0.5 : 0)) * (size + 4) + size * 0.35, on ? '#fff' : INK, size)); }); };
    return r; };

  // a measuring column for the student's value (x 820–884, y 226–470)
  const column = (ctx, v, lo, hi, marks, unit, x = 820, yt = 226, yb = 470, w = 64) => { const t = now(), f = Math.max(0, Math.min(1, (v - lo) / (hi - lo))), yv = yb - f * (yb - yt);
    ctx.fillStyle = '#fff'; U.rr(ctx, x, yt - 6, w, yb - yt + 12, 10); ctx.fill(); ctx.strokeStyle = NAVY; ctx.lineWidth = 3; ctx.stroke();
    if (f > 0) { ctx.fillStyle = 'rgba(123,92,255,.28)'; ctx.beginPath(); ctx.moveTo(x + 3, yb + 3); ctx.lineTo(x + 3, yv);
      for (let xx = x + 3; xx <= x + w - 3; xx += 4) ctx.lineTo(xx, yv + 1.6 * Math.sin(xx * 0.18 + t * 2.2)); ctx.lineTo(x + w - 3, yb + 3); ctx.closePath(); ctx.fill(); }
    marks.forEach(m => { const y = yb - (m - lo) / (hi - lo) * (yb - yt); line(ctx, x - 8, y, x + 12, y, NAVY, 2); txt(ctx, String(m), x - 14, y + 5, SOFT, 14, 'right'); });
    line(ctx, x - 4, yv, x + w + 4, yv, VIO, 3); txt(ctx, unit, x + w / 2, yb + 34, SOFT, 15, 'center'); };

  /* ---- bench pieces ---- */
  // a test tube centred at x, top yt, length L, liquid fill colour col up to fraction f, with a gentle slosh
  const tube = (ctx, x, yt, L, col, f = 0.6, w = 34, ph = 0) => { const t = now(), yb = yt + L, ys = yb - f * (L - w / 2);
    ctx.save(); ctx.beginPath(); ctx.moveTo(x - w / 2, yt); ctx.lineTo(x - w / 2, yb - w / 2); ctx.arc(x, yb - w / 2, w / 2, Math.PI, 0, true); ctx.lineTo(x + w / 2, yt); ctx.closePath(); ctx.clip();
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - w / 2, ys + 2 * Math.sin(t * 1.4 + ph)); ctx.lineTo(x + w / 2, ys - 2 * Math.sin(t * 1.4 + ph)); ctx.lineTo(x + w / 2, yb + 2); ctx.lineTo(x - w / 2, yb + 2); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.strokeStyle = GLASS; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - w / 2 - 4, yt); ctx.lineTo(x - w / 2, yt + 4); ctx.lineTo(x - w / 2, yb - w / 2); ctx.arc(x, yb - w / 2, w / 2, Math.PI, 0, true); ctx.lineTo(x + w / 2, yt + 4); ctx.lineTo(x + w / 2 + 4, yt); ctx.stroke();
    return ys; };
  // a dropper whose tip is at (x, y), with a drop that forms, falls a distance d and lands every period s
  const dropper = (ctx, x, y, d, col = 'rgba(200,220,240,.95)', s = 1.6) => { const t = now(), p = (((t % s) + s) % s) / s;
    ctx.fillStyle = '#e46a5a'; U.rr(ctx, x - 13, y - 98, 26, 34, 12); ctx.fill(); ctx.fillStyle = 'rgba(235,241,248,.95)'; ctx.beginPath(); ctx.moveTo(x - 9, y - 66); ctx.lineTo(x + 9, y - 66); ctx.lineTo(x + 3, y); ctx.lineTo(x - 3, y); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = GLASS; ctx.lineWidth = 2; ctx.stroke();
    const r = p < 0.4 ? 2 + 3 * p / 0.4 : 5, yy = p < 0.4 ? y + 4 : y + 4 + d * ((p - 0.4) / 0.6) ** 2;
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, yy, r * 0.85, r * 1.1, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(120,140,170,.6)'; ctx.lineWidth = 1; ctx.stroke(); return p; };
  // expanding rings where a drop lands on a liquid at (x, y)
  const ripple = (ctx, x, y, p, w = 14) => { if (p < 0.4) return; const q = (p - 0.4) / 0.6; ctx.strokeStyle = 'rgba(255,255,255,' + (0.8 * (1 - q)).toFixed(2) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y, 3 + w * q, 1 + 3 * q, 0, 0, TAU); ctx.stroke(); };
  const rack = (ctx, x0, x1, y) => { ctx.fillStyle = '#b98b4a'; ctx.fillRect(x0, y, x1 - x0, 12); ctx.fillRect(x0 + 6, y + 12, 8, 40); ctx.fillRect(x1 - 14, y + 12, 8, 40); ctx.fillRect(x0, y + 46, x1 - x0, 8); };

  // R1: a turmeric stain on a white shirt; a bar of soap rubs to and fro and bubbles rise; the stain where soap has been is red-brown
  const r1 = ctx => { const t = now();
    ctx.fillStyle = '#f7f8fc'; ctx.beginPath(); ctx.moveTo(80, 200); ctx.lineTo(170, 170); ctx.lineTo(350, 170); ctx.lineTo(440, 200); ctx.lineTo(470, 290); ctx.lineTo(410, 300); ctx.lineTo(400, 480); ctx.lineTo(120, 480); ctx.lineTo(110, 300); ctx.lineTo(50, 290); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#c9cfdc'; ctx.lineWidth = 3; ctx.stroke(); ctx.beginPath(); ctx.arc(260, 170, 40, 0, Math.PI); ctx.stroke();
    ctx.fillStyle = '#efc23a'; ctx.beginPath(); ctx.ellipse(250, 360, 90, 54, -0.2, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(176,58,46,.85)'; ctx.beginPath(); ctx.ellipse(280, 350, 46, 28, -0.2, 0, TAU); ctx.fill();
    const sx = 280 + 40 * Math.sin(t * 1.6); ctx.fillStyle = '#e8f0ff'; U.rr(ctx, sx - 34, 320, 68, 40, 12); ctx.fill(); ctx.strokeStyle = '#8aa1c8'; ctx.lineWidth = 2; ctx.stroke();
    for (let i = 0; i < 10; i++) { const p = (t * 0.3 + i / 10) % 1; circ(ctx, 240 + hash(i) * 90 + 6 * Math.sin(t + i), 330 - p * 110, 4 + 5 * hash(i + 5), null, 'rgba(130,160,210,' + (0.8 * (1 - p)).toFixed(2) + ')', 1.5); } };
  // R2: a test tube of pale china-rose indicator; a lemon drop forms, falls and spreads (no colour change is shown)
  const r2 = ctx => { const ys = tube(ctx, 260, 250, 220, 'rgba(214,190,226,.9)', 0.62, 52);
    const p = dropper(ctx, 260, 230, ys - 236, 'rgba(250,240,170,.95)', 2); ripple(ctx, 260, ys, p, 18); rack(ctx, 180, 340, 420);
    const t = now(); ctx.fillStyle = '#f3d84b'; ctx.beginPath(); ctx.arc(410, 330, 40, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#fbeea0'; ctx.beginPath(); ctx.arc(410, 330, 32, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k + 0.5) * Math.PI / 5; line(ctx, 410, 330, 410 + 30 * Math.cos(a), 330 + 30 * Math.sin(a), '#f0d44a', 2); }
    ctx.fillStyle = '#7bb661'; ctx.beginPath(); ctx.ellipse(380, 280 + 2 * Math.sin(t), 16, 7, -0.6, 0, TAU); ctx.fill(); };
  // R3: a dropper adds colourless phenolphthalein to a tube of a colourless liquid
  const r3 = ctx => { const ys = tube(ctx, 260, 250, 220, CLEAR, 0.6, 52); const p = dropper(ctx, 260, 230, ys - 236, 'rgba(245,245,250,.95)', 1.8); ripple(ctx, 260, ys, p, 18); rack(ctx, 180, 340, 420); };
  // R4: 20 drops of acid (shown as a fixed grid) in a tube; a dropper adds base drop by drop; the student's drops in a row
  const r4 = (ctx, v) => { const ys = tube(ctx, 470, 230, 230, CLEAR, 0.55, 60); const p = dropper(ctx, 470, 210, ys - 216, 'rgba(225,235,250,.95)', 1.5); ripple(ctx, 470, ys, p, 22);
    for (let i = 0; i < 20; i++) { const x = 60 + (i % 10) * 30, y = 220 + Math.floor(i / 10) * 40; ctx.fillStyle = 'rgba(240,200,90,.9)'; ctx.beginPath(); ctx.moveTo(x, y - 12); ctx.quadraticCurveTo(x + 9, y, x, y + 8); ctx.quadraticCurveTo(x - 9, y, x, y - 12); ctx.fill(); }
    const n = Math.max(0, Math.round(v)); for (let i = 0; i < n; i++) { const x = 60 + (i % 10) * 30, y = 360 + Math.floor(i / 10) * 40; ctx.fillStyle = 'rgba(110,150,230,.9)'; ctx.beginPath(); ctx.moveTo(x, y - 12); ctx.quadraticCurveTo(x + 9, y, x, y + 8); ctx.quadraticCurveTo(x - 9, y, x, y - 12); ctx.fill(); }
    line(ctx, 40, 300, 340, 300, '#d4cfe6', 2); column(ctx, v, 0, 20, [0, 5, 10, 15, 20], ''); };
  // R5: a tank of acidic factory waste water; a paddle turns at a fixed pace while lime is added from a scoop
  const r5 = (ctx, v) => { const t = now();
    data(ctx, '3000 L      1 kg → 500 L');
    ctx.fillStyle = 'rgba(170,190,150,.6)'; ctx.fillRect(110, 300, 400, 170); ctx.strokeStyle = NAVY; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(100, 250); ctx.lineTo(100, 476); ctx.lineTo(520, 476); ctx.lineTo(520, 250); ctx.stroke();
    ctx.strokeStyle = '#8a93a8'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(40, 220); ctx.lineTo(140, 220); ctx.lineTo(140, 270); ctx.stroke();
    for (let i = 0; i < 4; i++) { const p = (t * 0.9 + i / 4) % 1; circ(ctx, 140, 276 + p * 26, 3, 'rgba(150,175,130,.9)'); }
    const a = t * 1.2; line(ctx, 310, 210, 310, 420, NAVY, 6); for (let k = 0; k < 2; k++) { const w = 60 * Math.cos(a + k * Math.PI / 2); ctx.fillStyle = '#9aa1b5'; ctx.fillRect(310 - Math.abs(w), 400 - 30 * k, 2 * Math.abs(w), 12); }
    ctx.fillStyle = '#ece8dc'; U.rr(ctx, 400, 190, 80, 60, 8); ctx.fill(); ctx.strokeStyle = '#b5ad96'; ctx.lineWidth = 2; ctx.stroke();
    for (let i = 0; i < 8; i++) { const p = (t * 0.5 + i / 8) % 1; circ(ctx, 440 + 6 * Math.sin(i), 256 + p * 44, 2.5, '#f4f2ea', '#c9c3b0', 1); }
    for (let i = 0; i < 16; i++) { const x = 130 + hash(i) * 360, y = 320 + hash(i + 20) * 140 + 4 * Math.sin(t + i); circ(ctx, x, y, 2, 'rgba(255,255,255,.6)'); }
    column(ctx, v, 0, 20, [0, 5, 10, 15, 20], 'kg'); };
  // R6: a bowl of set curd with a spoon gently lifting a scoop
  const r6 = ctx => { const t = now(), cx = 260, cy = 330;
    ctx.fillStyle = '#c46a3d'; ctx.beginPath(); ctx.ellipse(cx, cy, 170, 40, 0, 0, Math.PI); ctx.lineTo(cx - 130, cy + 110); ctx.quadraticCurveTo(cx, cy + 150, cx + 130, cy + 110); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fbfaf3'; ctx.beginPath(); ctx.ellipse(cx, cy, 165, 36, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#a4552f'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(cx, cy, 170, 40, 0, 0, TAU); ctx.stroke();
    const lift = 30 * (0.5 - 0.5 * Math.cos(t * 0.9)), sx = cx + 50, sy = cy - 6 - lift;
    line(ctx, sx + 20, sy - 4, sx + 120, sy - 90, '#b8bfcc', 8); ctx.fillStyle = '#b8bfcc'; ctx.beginPath(); ctx.ellipse(sx, sy, 28, 14, -0.5, 0, TAU); ctx.fill(); ctx.fillStyle = '#fbfaf3'; ctx.beginPath(); ctx.ellipse(sx, sy - 3, 20, 9, -0.5, 0, TAU); ctx.fill(); };
  // R7: an ant walking across the ground near an arm with a small red sting mark
  const r7 = ctx => { const t = now();
    ctx.fillStyle = '#e9d8c4'; ctx.beginPath(); ctx.moveTo(40, 230); ctx.quadraticCurveTo(260, 200, 480, 250); ctx.lineTo(480, 330); ctx.quadraticCurveTo(260, 300, 40, 320); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#c9b293'; ctx.lineWidth = 3; ctx.stroke();
    const g = 0.55 + 0.15 * Math.sin(t * 2); circ(ctx, 270, 268, 14, 'rgba(214,80,70,' + g.toFixed(2) + ')'); circ(ctx, 270, 268, 4, '#b8423a');
    ctx.fillStyle = '#d9c7a3'; ctx.fillRect(40, 440, 440, 40);
    const x = 60 + ((t * 30) % 420), y = 430; ctx.fillStyle = '#7a2e1d';
    [[0, 7], [-14, 5], [14, 6]].forEach(([dx, r]) => { ctx.beginPath(); ctx.ellipse(x + dx, y, r * 1.3, r, 0, 0, TAU); ctx.fill(); });
    for (let k = -1; k <= 1; k++) { const s = 4 * Math.sin(t * 8 + k); line(ctx, x + k * 6, y + 3, x + k * 6 - 6 + s, y + 12, '#7a2e1d', 2); line(ctx, x + k * 6, y - 3, x + k * 6 - 6 - s, y - 12, '#7a2e1d', 2); }
    line(ctx, x + 18, y - 4, x + 28, y - 14, '#7a2e1d', 2); line(ctx, x + 18, y - 2, x + 30, y - 6, '#7a2e1d', 2); };
  // R8: a rack of eight tubes of different liquids sloshing gently; a strip of red litmus waits above (it is not dipped)
  const COLS = ['rgba(250,240,170,.9)', 'rgba(235,225,200,.9)', 'rgba(220,235,250,.9)', 'rgba(235,240,245,.9)', 'rgba(245,245,250,.9)', 'rgba(230,240,250,.9)', 'rgba(250,250,240,.95)', 'rgba(240,240,250,.95)'];
  const r8 = (ctx, v) => { const t = now(); for (let i = 0; i < 8; i++) tube(ctx, 70 + i * 78, 270, 170, COLS[i], 0.6, 40, i); rack(ctx, 40, 640, 410);
    const sx = 70 + 78 * (3.5 + 3.5 * Math.sin(t * 0.5)); ctx.fillStyle = '#d65a4e'; ctx.fillRect(sx - 6, 190, 12, 56); ctx.strokeStyle = '#a8433a'; ctx.lineWidth = 1.5; ctx.strokeRect(sx - 6, 190, 12, 56);
    for (let i = 0; i < 8; i++) txt(ctx, String(i + 1), 70 + i * 78, 480, SOFT, 15, 'center');
    column(ctx, v, 0, 8, [0, 2, 4, 6, 8], ''); };

  /* ================= H210 · Acids, Bases & Indicators ================= */
  G('ms-matter')('H210', 'k7indicator', '🌺', 'Colour Clues', 'Acids, Bases & Indicators: Litmus, Turmeric, China Rose, Phenolphthalein',
    '<b>Acids</b> taste sour and <b>bases</b> feel soapy, but we never taste or touch unknown liquids to test them. Instead we use <b>indicators</b>: substances that show one colour in an acid and another in a base. Some indicators come from plants, and others are made in a laboratory. When an acid and a base are mixed in the right amounts they <b>neutralise</b> each other, forming a salt and water, and heat is given out. <b>Litmus</b> (from lichens) turns blue litmus red in an acid and red litmus blue in a base. <b>Turmeric</b> stays yellow in an acid and turns red in a base. <b>China rose</b> turns dark pink (magenta) in an acid and green in a base. <b>Phenolphthalein</b> is colourless in an acid and pink in a base. Curd has lactic acid, lemons citric acid, vinegar acetic acid and ant stings formic acid; soap, baking soda and milk of magnesia are bases.',
    'acid + base → salt + water (+ heat)      litmus: acid → red, base → blue      turmeric: base → red      china rose: acid → magenta, base → green      phenolphthalein: base → pink',
    'Ask whether the liquid is an acid or a base, then read the indicator\'s colour for that side. To neutralise, add the opposite kind in the right amount.',
    'Look at the colour of a turmeric stain on a cloth before and after it is washed with soap, and think about which kind of substance soap is.',
    [ chp('Soap on a stain', 'A yellow <b>turmeric</b> stain on a white shirt turns <b>red</b> when soap is rubbed on it. What does this tell you?', ['Soap is acidic', 'Soap is neutral', 'Soap is basic', 'Turmeric is a base'], 3,
        'Turmeric turns red only in a base, so the soap must be basic. In an acid or in pure water turmeric stays yellow.', r1),
      chp('China rose and lemon', '<b>China rose</b> indicator turns <b>dark pink</b> in acids and <b>green</b> in bases. A few drops of <b>lemon juice</b> are added to it. What colour do you see?', ['Pale green', 'Dark pink', 'Light blue', 'Bright yellow'], 2,
        'Lemon juice contains citric acid, so china rose turns dark pink (magenta).', r2),
      chp('When does it turn pink?', '<b>Phenolphthalein</b> is colourless in acids and in water. In which liquid does it turn <b>pink</b>?', ['Vinegar in water', 'Lemon juice in water', 'Washing soda in water', 'Tamarind in water'], 3,
        'Washing soda is a base, so phenolphthalein turns pink. Vinegar, lemon juice and tamarind are all acidic.', r3),
      pic('Drop by drop', 'A test tube holds <b>20 drops</b> of a dilute acid. Every <b>4 drops</b> of this acid are neutralised by <b>1 drop</b> of a base. How many drops of base are needed to neutralise all the acid?', 5, [0, 20, 1, 'drops of base needed'],
        '20 drops ÷ 4 = 5 groups, and each group needs 1 drop, so 5 × 1 = 5 drops of base.', r4),
      pic('Factory waste water', 'A factory has <b>3000 L</b> of acidic waste water. It must be neutralised before it leaves the factory. <b>1 kg</b> of slaked lime (a base) neutralises <b>500 L</b>. How many kilograms of slaked lime are needed?', 6, [0, 20, 0.5, 'slaked lime needed (kg)'],
        '3000 ÷ 500 = 6, so 6 × 1 kg = 6 kg of slaked lime.', r5),
      chp('Sour curd', 'Curd tastes <b>sour</b> because it contains an acid. Which acid is it?', ['Citric acid', 'Lactic acid', 'Acetic acid', 'Formic acid'], 2,
        'Curd contains lactic acid. Citric acid is in lemons, acetic acid in vinegar and formic acid in ant stings.', r6),
      chp('Ant bite', 'An ant bite hurts because the ant puts <b>formic acid</b> into the skin. What helps when rubbed on the bite?', ['A little lemon juice', 'Moist baking soda', 'Some vinegar on cotton', 'A spoon of curd'], 2,
        'Baking soda is a base, so it neutralises the formic acid. Lemon juice, vinegar and curd are acids and would not help.', r7),
      pic('Red litmus test', 'Red litmus paper is dipped into <b>8</b> liquids: lemon juice, vinegar, soap water, baking soda water, sugar water, salt water, curd and milk of magnesia. In how many does it turn <b>blue</b>?', 3, [0, 8, 1, 'liquids that turn it blue'],
        'Red litmus turns blue only in bases: soap water, baking soda water and milk of magnesia, so 3. Sugar water and salt water are neutral; the other 3 are acids.', r8) ]);
})();
