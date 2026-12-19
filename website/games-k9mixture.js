/* ================= HIGH SCHOOL · Chemistry · Grade 9 · Mixtures, Solutions & Colloids (syllabus topic H212) =================
   A solutions bench: a shelf of four containers, a beaker being stirred, salt dissolving into water on a balance,
   sugar dissolving in a 250 mL flask, a solubility curve beside a cooling beaker, a torch beam through a beaker,
   a paper chromatography jar and a distillation set with water flowing through the condenser.
   Motion is calm and the same for every slider value: crystals fall and fade as they dissolve, the stirrer turns,
   the solvent front creeps up, vapour rises and drops collect. Nothing changes or stops at an answer.
   Eight rounds: pick the pure substance, pick the heterogeneous mixture, mass percent, concentration in g/L,
   crystals formed on cooling a saturated solution, the Tyndall effect, why ink separates in chromatography, and the
   acetone collected by distillation. No home experiments with chemicals. Chemistry → Solutions. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, BLU } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'High School Chemistry · Grade 9 · Mixtures, Solutions & Colloids';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const NAVY = '#26324d', GLASS = '#9fb3c8', WATER = 'rgba(110,175,230,.45)';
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

  /* ---- glassware ---- */
  const beaker = (ctx, x, yt, w, yb) => { ctx.strokeStyle = GLASS; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 4, yt); ctx.lineTo(x, yt + 6); ctx.lineTo(x, yb); ctx.lineTo(x + w, yb); ctx.lineTo(x + w, yt + 6); ctx.lineTo(x + w + 4, yt); ctx.stroke(); };
  const liquid = (ctx, x, ys, w, yb, col = WATER) => { const t = now(); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x + 2, yb - 2);
    for (let xx = x + 2; xx <= x + w - 2; xx += 5) ctx.lineTo(xx, ys + 1.5 * Math.sin(xx * 0.09 - t * 1.6)); ctx.lineTo(x + w - 2, yb - 2); ctx.closePath(); ctx.fill(); };
  // crystals falling into a liquid at (x, ys) and fading as they dissolve, a fixed loop
  const dissolve = (ctx, x, ys, yb, n = 10, col = '255,255,255') => { const t = now();
    for (let i = 0; i < n; i++) { const p = (t * 0.3 + i / n) % 1, xx = x - 30 + 60 * hash(i) + 8 * Math.sin(t + i), y = ys - 40 + p * (yb - ys + 30), a = y < ys ? 0.95 : Math.max(0, 0.95 * (1 - (y - ys) / (yb - ys)));
      ctx.fillStyle = 'rgba(' + col + ',' + a.toFixed(2) + ')'; ctx.fillRect(xx - 3, y - 3, 6, 6); ctx.strokeStyle = 'rgba(150,160,180,' + (a * 0.8).toFixed(2) + ')'; ctx.lineWidth = 1; ctx.strokeRect(xx - 3, y - 3, 6, 6); } };
  // a burner flame at (x, y)
  const flame = (ctx, x, y) => { const t = now(); for (let k = 0; k < 3; k++) { const h = 26 + 6 * Math.sin(t * 3 + k * 2); ctx.fillStyle = k === 1 ? 'rgba(70,120,230,.85)' : 'rgba(110,160,240,.6)'; ctx.beginPath(); ctx.moveTo(x - 10 + k * 7, y); ctx.quadraticCurveTo(x - 6 + k * 7, y - h, x - 3 + k * 7, y); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = '#6d7486'; ctx.fillRect(x - 10, y, 22, 40); };

  // R1: a shelf of four containers (sea water, room air, distilled water, brass ring) bobbing gently, the same for each
  const r1 = ctx => { const t = now(); ctx.fillStyle = '#b98b4a'; ctx.fillRect(40, 400, 460, 14);
    const b = i => 3 * Math.sin(t * 1.3 + i * 1.6);
    // sea water bottle with waves
    ctx.save(); ctx.translate(100, 400 + b(0)); ctx.fillStyle = 'rgba(70,140,190,.55)'; ctx.fillRect(-30, -110, 60, 108); ctx.strokeStyle = GLASS; ctx.lineWidth = 3; ctx.strokeRect(-30, -130, 60, 128);
    for (let k = 0; k < 3; k++) { ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = -26; x <= 26; x += 4) ctx.lineTo(x, -90 + k * 26 + 3 * Math.sin(x * 0.3 + t * 2 + k)); ctx.stroke(); } ctx.restore();
    // a jar of room air with drifting particles
    ctx.save(); ctx.translate(215, 400 + b(1)); ctx.strokeStyle = GLASS; ctx.lineWidth = 3; ctx.strokeRect(-34, -130, 68, 128);
    for (let i = 0; i < 12; i++) circ(ctx, -26 + 52 * ((hash(i) + t * 0.05 * (1 + hash(i + 7))) % 1), -120 + 110 * hash(i + 3) + 6 * Math.sin(t + i), 3, i % 3 ? '#8fa9d8' : '#d48a8a'); ctx.restore();
    // a flask of distilled water
    ctx.save(); ctx.translate(330, 400 + b(2)); ctx.fillStyle = 'rgba(200,225,245,.6)'; ctx.beginPath(); ctx.moveTo(-10, -130); ctx.lineTo(-10, -90); ctx.lineTo(-40, -2); ctx.lineTo(40, -2); ctx.lineTo(10, -90); ctx.lineTo(10, -130); ctx.closePath(); ctx.fill(); ctx.strokeStyle = GLASS; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
    // a brass ring on a stand
    ctx.save(); ctx.translate(440, 400 + b(3)); ctx.strokeStyle = '#c9a23a'; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(0, -60, 34, 34, 0, 0, TAU); ctx.stroke(); ctx.strokeStyle = 'rgba(255,240,180,.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -60, 34, t * 0.8, t * 0.8 + 0.8); ctx.stroke(); ctx.fillStyle = '#9aa1b5'; ctx.fillRect(-20, -14, 40, 12); ctx.restore(); };
  // R2: a beaker of liquid stirred slowly with a glass rod
  const r2 = ctx => { const t = now(); liquid(ctx, 150, 300, 220, 470, 'rgba(160,200,230,.5)'); beaker(ctx, 150, 220, 220, 470);
    const a = t * 1.1, x = 260 + 70 * Math.cos(a); line(ctx, x, 450, x + 70, 190, '#cfd8e6', 7);
    for (let k = 0; k < 3; k++) { ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(260, 330 + k * 40, 80 - k * 10, 8, 0, a + k, a + k + 2.2); ctx.stroke(); } };
  // R3: salt crystals falling into water on a balance
  const r3 = (ctx, v) => { data(ctx, '20 g      180 g');
    ctx.fillStyle = '#c9ced8'; U.rr(ctx, 130, 450, 280, 30, 8); ctx.fill(); ctx.fillStyle = '#eef1f6'; U.rr(ctx, 200, 458, 140, 16, 4); ctx.fill();
    liquid(ctx, 190, 330, 160, 446); beaker(ctx, 190, 270, 160, 446); dissolve(ctx, 270, 330, 440, 10);
    ctx.fillStyle = '#d8dde8'; ctx.beginPath(); ctx.moveTo(240, 200); ctx.lineTo(300, 200); ctx.lineTo(282, 240); ctx.lineTo(258, 240); ctx.closePath(); ctx.fill();
    column(ctx, v, 0, 30, [0, 10, 20, 30], '%'); };
  // R4: sugar dissolving in a 250 mL volumetric flask
  const r4 = (ctx, v) => { const t = now(); data(ctx, '5 g      250 mL');
    const cx = 300; ctx.save(); ctx.beginPath(); ctx.moveTo(cx - 12, 200); ctx.lineTo(cx - 12, 330); ctx.bezierCurveTo(cx - 100, 350, cx - 100, 470, cx, 470); ctx.bezierCurveTo(cx + 100, 470, cx + 100, 350, cx + 12, 330); ctx.lineTo(cx + 12, 200); ctx.closePath(); ctx.clip();
    ctx.fillStyle = 'rgba(200,225,245,.7)'; ctx.fillRect(cx - 110, 260 + 1.5 * Math.sin(t * 1.6), 220, 220);
    for (let i = 0; i < 14; i++) { const p = (t * 0.25 + i / 14) % 1, a = hash(i) * TAU, r = 20 + 50 * p; circ(ctx, cx + r * Math.cos(a + t * 0.4), 410 + 0.5 * r * Math.sin(a + t * 0.4), 2.5, 'rgba(255,255,255,' + (0.9 * (1 - p)).toFixed(2) + ')'); }
    ctx.restore(); ctx.strokeStyle = GLASS; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx - 12, 200); ctx.lineTo(cx - 12, 330); ctx.bezierCurveTo(cx - 100, 350, cx - 100, 470, cx, 470); ctx.bezierCurveTo(cx + 100, 470, cx + 100, 350, cx + 12, 330); ctx.lineTo(cx + 12, 200); ctx.stroke();
    line(ctx, cx - 16, 260, cx + 16, 260, NAVY, 2);
    column(ctx, v, 0, 100, [0, 25, 50, 75, 100], 'g/L'); };
  // R5: a solubility curve with the two given points, and a beaker whose thermometer drifts from 40 °C to 20 °C and back
  const r5 = (ctx, v) => { const t = now(); data(ctx, '40 °C: 64 g      20 °C: 32 g      50 g');
    const X = T => 70 + T / 60 * 300, Y = s => 470 - s / 140 * 260;
    line(ctx, X(0), Y(0), X(60), Y(0), NAVY, 2); line(ctx, X(0), Y(0), X(0), Y(120), NAVY, 2);
    [0, 20, 40, 60].forEach(T => txt(ctx, T + '°', X(T), Y(0) + 20, SOFT, 13, 'center')); [0, 40, 80, 120].forEach(s => txt(ctx, String(s), X(0) - 8, Y(s) + 5, SOFT, 13, 'right'));
    ctx.strokeStyle = BLU; ctx.lineWidth = 3; ctx.beginPath(); for (let T = 0; T <= 60; T += 2) { const s = 16 * Math.pow(2, T / 20); T ? ctx.lineTo(X(T), Y(s)) : ctx.moveTo(X(T), Y(s)); } ctx.stroke(); /* s = 16 × 2^(T/20) passes through both given points */
    circ(ctx, X(20), Y(32), 5, '#fff', BLU, 3); circ(ctx, X(40), Y(64), 5, '#fff', BLU, 3);
    const ph = (t * 0.15) % 1, Tn = 40 - 20 * (ph < 0.5 ? ph * 2 : 2 - ph * 2), s = 16 * Math.pow(2, Tn / 20); circ(ctx, X(Tn), Y(s), 4, VIO);
    liquid(ctx, 470, 370, 120, 470); beaker(ctx, 470, 320, 120, 470);
    for (let i = 0; i < 8; i++) { const a = Math.max(0, 1 - Tn / 40 * 1.6 + 0.6 * hash(i)); if (a > 0.05) { ctx.fillStyle = 'rgba(255,255,255,' + Math.min(0.95, a).toFixed(2) + ')'; ctx.fillRect(480 + 100 * hash(i + 3), 458 - 8 * hash(i + 5), 7, 7); } }
    ctx.fillStyle = '#fff'; U.rr(ctx, 600, 300, 14, 150, 7); ctx.fill(); ctx.strokeStyle = NAVY; ctx.lineWidth = 2; ctx.stroke(); const ty = 440 - Tn / 60 * 130; ctx.fillStyle = '#d0453a'; ctx.fillRect(604, ty, 6, 446 - ty); circ(ctx, 607, 452, 9, '#d0453a');
    column(ctx, v, 0, 40, [0, 10, 20, 30, 40], 'g'); };
  // R6: a torch beam passing through a beaker of liquid; faint specks glint along the beam
  const r6 = ctx => { const t = now();
    ctx.fillStyle = '#3a4152'; U.rr(ctx, 40, 312, 80, 36, 8); ctx.fill(); ctx.fillStyle = '#ffe9a6'; ctx.fillRect(118, 316, 8, 28);
    ctx.fillStyle = 'rgba(255,240,170,.18)'; ctx.beginPath(); ctx.moveTo(126, 316); ctx.lineTo(480, 300); ctx.lineTo(480, 360); ctx.lineTo(126, 344); ctx.closePath(); ctx.fill();
    liquid(ctx, 220, 250, 170, 450, 'rgba(225,230,240,.55)'); beaker(ctx, 220, 200, 170, 450);
    for (let i = 0; i < 16; i++) { const x = 230 + 150 * hash(i), y = 318 + 26 * (hash(i + 30) - 0.5), a = 0.3 + 0.3 * Math.sin(t * 1.5 + i * 2); circ(ctx, x, y, 1.8, 'rgba(255,245,200,' + a.toFixed(2) + ')'); } };
  // R7: paper chromatography: the solvent front creeps up a strip; the ink spot spreads into coloured bands, in a slow loop
  const r7 = ctx => { const t = now(), p = Math.min(1, ((t * 0.08) % 1.2)), front = 440 - 220 * p;
    liquid(ctx, 160, 420, 200, 470); beaker(ctx, 160, 180, 200, 470); line(ctx, 150, 196, 370, 196, '#9aa1b5', 5);
    ctx.fillStyle = '#fbfaf4'; ctx.fillRect(235, 200, 50, 260); ctx.strokeStyle = '#c9ced8'; ctx.lineWidth = 2; ctx.strokeRect(235, 200, 50, 260); ctx.fillStyle = 'rgba(180,210,240,.35)'; ctx.fillRect(235, front, 50, 460 - front);
    const spot = 410; [['80,80,90', 0], ['230,90,90', 0.75], ['240,190,60', 0.5], ['80,120,220', 0.28]].forEach(([c, f], i) => { const y = spot - f * (spot - front) * (f ? 1 : 0), r = i ? 7 : 6;
      ctx.fillStyle = 'rgba(' + c + ',' + (i ? Math.min(0.85, p * 1.6) : 0.85 - 0.5 * p).toFixed(2) + ')'; ctx.beginPath(); ctx.ellipse(260, y, r + 3, r, 0, 0, TAU); ctx.fill(); });
    line(ctx, 235, spot + 12, 285, spot + 12, '#c9ced8', 1); };
  // R8: a distillation set: flask over a flame, vapour rising, condenser with cooling water flowing, drops falling into a receiver
  const r8 = (ctx, v) => { const t = now(); data(ctx, '200 mL      30 %      56 °C      100 °C');
    flame(ctx, 130, 440); ctx.fillStyle = 'rgba(200,225,245,.6)'; circ(ctx, 130, 380, 50, null, GLASS, 4); ctx.save(); ctx.beginPath(); ctx.arc(130, 380, 48, 0, TAU); ctx.clip(); ctx.fillStyle = WATER; ctx.fillRect(80, 385 + 2 * Math.sin(t * 2), 100, 60); ctx.restore();
    for (let i = 0; i < 6; i++) { const p = (t * 0.5 + i / 6) % 1; circ(ctx, 110 + 40 * hash(i), 420 - p * 40, 2.5, null, 'rgba(255,255,255,.9)', 1.5); }
    line(ctx, 130, 330, 130, 250, GLASS, 8); line(ctx, 130, 254, 420, 330, GLASS, 8);
    for (let i = 0; i < 5; i++) { const p = (t * 0.4 + i / 5) % 1, x = 130 + p * 290, y = 254 + p * 76 - (p < 0.1 ? 0 : 0); circ(ctx, x, y, 3, 'rgba(200,210,230,.9)'); }
    ctx.strokeStyle = '#7fb4de'; ctx.lineWidth = 20; ctx.globalAlpha = 0.45; ctx.beginPath(); ctx.moveTo(200, 272); ctx.lineTo(380, 320); ctx.stroke(); ctx.globalAlpha = 1;
    for (let i = 0; i < 8; i++) { const p = (t * 0.25 + i / 8) % 1, x = 380 - p * 180, y = 320 - p * 48; circ(ctx, x, y + 6, 2.5, '#2f6fb5'); }
    const dp = (t % 1.4) / 1.4; ctx.fillStyle = 'rgba(200,225,245,.95)'; ctx.beginPath(); ctx.ellipse(424, 340 + dp * 70, 3, 4, 0, 0, TAU); ctx.fill();
    liquid(ctx, 390, 440, 80, 476); beaker(ctx, 390, 400, 80, 476);
    column(ctx, v, 0, 200, [0, 50, 100, 150, 200], 'mL'); };

  /* ================= H212 · Mixtures, Solutions & Colloids ================= */
  G('c-sol')('H212', 'k9mixture', '🔦', 'Mixture Lab', 'Mixtures, Solutions & Colloids: Concentration, Solubility & the Tyndall Effect',
    'A <b>pure substance</b> has only one kind of particle and fixed properties, such as a sharp melting point. A <b>mixture</b> has two or more substances that keep their own properties. In a <b>homogeneous</b> mixture the make-up is the same everywhere; in a <b>heterogeneous</b> mixture the parts can be seen or separated. Mixtures are sorted by particle size: true solution, colloid and suspension. In a <b>solution</b> the <b>solute</b> dissolves in the <b>solvent</b>; particles are smaller than about 1 nm, pass through filter paper and never settle. Concentration can be given as <b>mass percent</b> = mass of solute ÷ mass of solution × 100, or in <b>g/L</b> = grams of solute ÷ litres of solution. A <b>saturated</b> solution holds as much solute as it can at that temperature; for most solids the <b>solubility</b> rises with temperature, so cooling a saturated solution makes crystals form. A <b>colloid</b> (milk, fog, starch solution) has particles of about 1–1000 nm that do not settle but scatter a beam of light: the <b>Tyndall effect</b>. A <b>suspension</b> (muddy water, chalk in water) has larger particles that settle and can be filtered. <b>Chromatography</b> separates dyes that dissolve in the same solvent, and <b>distillation</b> separates liquids with different boiling points.',
    'mass % = m(solute) ÷ m(solution) × 100      g/L = g of solute ÷ L of solution      crystals on cooling = solubility (hot) − solubility (cold)      solution < 1 nm < colloid < 1000 nm < suspension',
    'Mass percent uses the mass of the whole solution (solute + solvent). For solubility, scale the value given for 100 g of water to the water you have before subtracting.',
    'Shine a torch through a glass of water and then through a glass of water with a few drops of milk in a dark room, and compare what you see from the side.',
    [ chp('Only one substance', 'Which of these is a <b>pure substance</b>?', ['Sea water', 'Distilled water', 'Air in a room', 'Brass (an alloy)'], 2,
        'Distilled water contains only water particles. Sea water has salts dissolved in it, air is a mixture of gases and brass is a mixture of copper and zinc.', r1),
      chp('Can you see the parts?', 'Which of these is a <b>heterogeneous</b> mixture?', ['Sugar in water', 'Sand in water', 'Air', 'Vinegar'], 2,
        'Sand does not dissolve, so you can see the grains and they settle: the mixture is not the same throughout. Sugar water, air and vinegar are homogeneous.', r2),
      pic('Mass percent', '<b>20 g</b> of salt is dissolved in <b>180 g</b> of water. What is the <b>mass percent</b> of salt in the solution?', 10, [0, 30, 0.5, 'mass % of salt'],
        'Mass of solution = 20 + 180 = 200 g, so mass % = 20 ÷ 200 × 100 = 10 %.', r3),
      pic('Grams per litre', '<b>5 g</b> of sugar is dissolved in water and made up to <b>250 mL</b> of solution. What is the concentration in <b>g/L</b>?', 20, [0, 100, 1, 'concentration (g/L)'],
        '250 mL = 0.25 L, so concentration = 5 ÷ 0.25 = 20 g/L.', r4),
      pic('Crystals on cooling', 'The solubility of potassium nitrate is <b>64 g</b> per 100 g of water at <b>40 °C</b> and <b>32 g</b> per 100 g at <b>20 °C</b>. A saturated solution in <b>50 g</b> of water at 40 °C is cooled to 20 °C. How many grams of crystals form?', 16, [0, 40, 1, 'crystals formed (g)'],
        '50 g of water holds 64 ÷ 2 = 32 g at 40 °C but only 32 ÷ 2 = 16 g at 20 °C, so 32 − 16 = 16 g comes out as crystals.', r5),
      chp('A visible beam', 'In a dark room, a torch beam is shone through four liquids. In which one is the <b>path of the beam</b> clearly seen from the side?', ['Salt solution', 'Sugar solution', 'Dilute milk', 'Copper sulfate solution'], 3,
        'Milk is a colloid: its particles are big enough to scatter light, so the beam shows up (the Tyndall effect). The other three are true solutions whose tiny particles do not scatter it.', r6),
      chp('Ink in colours', 'A spot of black ink on a paper strip is dipped in water. As the water rises, the spot splits into <b>blue, yellow and red</b> bands. Why?', ['Water makes new coloured substances', 'Each dye moves up at its own speed', 'The paper adds colours to the ink', 'Gravity pulls the heavy dyes down'], 2,
        'Black ink is a mixture of dyes. Each dissolves in water and sticks to the paper by a different amount, so each moves up at its own speed and they separate. This is paper chromatography.', r7),
      pic('Distilling acetone', 'Acetone boils at <b>56 °C</b> and water at <b>100 °C</b>. <b>200 mL</b> of a mixture that is <b>30 %</b> acetone by volume is distilled. How many millilitres of acetone can be collected?', 60, [0, 200, 5, 'acetone collected (mL)'],
        'Acetone = 30 % of 200 mL = 0.30 × 200 = 60 mL. It boils off first because its boiling point is lower, then condenses in the condenser.', r8) ]);
})();
