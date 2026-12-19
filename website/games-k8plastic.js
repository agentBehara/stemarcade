/* ================= MIDDLE SCHOOL · Chemistry · Grade 8 · Synthetic Fibres & Plastics (syllabus topic H211) =================
   A materials workshop: wood turning into pulp and shiny thread, a parachute drifting down on its cords, two threads
   loaded with weights, a pan on a flame next to a wall switch, a slice of garden soil with a worm, a timeline for a
   plastic bottle, a cloth bag swinging on a hook, and a recycling line where bottles become flakes and then fibre.
   Motion is calm and the same for every slider value; nothing breaks, changes colour or stops at an answer.
   Eight rounds: rayon from wood pulp, the fibre for a parachute, nylon's breaking load, the plastic for pan handles,
   which item is biodegradable, how many times longer a bag lasts than a cotton shirt, which R a cloth bag is, and jackets from
   recycled bottles. No home experiments with chemicals or burning. Chemistry → Middle School · Matter. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, BLU } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Middle School Chemistry · Grade 8 · Synthetic Fibres & Plastics';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const NAVY = '#26324d', STEEL = '#8a93a8';
  const hash = i => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };   // fixed seeded numbers, never random per frame
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), h = 11; line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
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

  /* ---- pieces ---- */
  // a plastic bottle centred at x with its base at y
  const bottle = (ctx, x, y, s = 1, col = 'rgba(150,200,235,.75)') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(-16, -48); ctx.quadraticCurveTo(-16, -62, -6, -68); ctx.lineTo(-6, -78); ctx.lineTo(6, -78); ctx.lineTo(6, -68); ctx.quadraticCurveTo(16, -62, 16, -48); ctx.lineTo(16, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(70,120,170,.8)'; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = '#3d7bd1'; ctx.fillRect(-7, -86, 14, 9); ctx.restore(); };
  // a spool of thread
  const spool = (ctx, x, y, col, a = 0) => { ctx.fillStyle = '#c9a36a'; ctx.fillRect(x - 26, y - 34, 52, 8); ctx.fillRect(x - 26, y + 26, 52, 8); ctx.fillStyle = col; ctx.fillRect(x - 20, y - 26, 40, 52);
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.5; for (let k = 0; k < 7; k++) { const yy = y - 22 + ((k * 7 + a * 10) % 46); line(ctx, x - 20, yy, x + 20, yy + 3, ctx.strokeStyle, 1.5); } };

  // R1: a log is chipped into pulp in a vat (stirred) and drawn out as shiny threads onto a spool
  const r1 = ctx => { const t = now();
    ctx.fillStyle = '#9b6b3d'; U.rr(ctx, 40, 300, 120, 44, 20); ctx.fill(); ctx.fillStyle = '#d9b98b'; ctx.beginPath(); ctx.ellipse(160, 322, 14, 22, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#9b6b3d'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(160, 322, 7, 12, 0, 0, TAU); ctx.stroke();
    arrow(ctx, 180, 322, 222, 322, '#b7aed6');
    ctx.fillStyle = '#e8ecf3'; ctx.fillRect(232, 290, 120, 110); ctx.fillStyle = '#efe6d2'; ctx.fillRect(236, 316, 112, 80); ctx.strokeStyle = NAVY; ctx.lineWidth = 3; ctx.strokeRect(232, 290, 120, 110);
    const a = t * 1.3; for (let i = 0; i < 18; i++) { const r = 10 + 40 * hash(i), q = a * (0.6 + 0.4 * hash(i + 3)) + hash(i + 9) * TAU; circ(ctx, 292 + r * Math.cos(q), 356 + 0.6 * r * Math.sin(q), 2.4, '#c9b48a'); }
    for (let k = 0; k < 3; k++) { const y = 330 + k * 14; ctx.strokeStyle = 'rgba(200,210,235,.95)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(352, y); ctx.quadraticCurveTo(400, y - 10 + 4 * Math.sin(t * 2 + k), 440, 330); ctx.stroke(); }
    for (let i = 0; i < 5; i++) { const p = (t * 0.5 + i / 5) % 1; circ(ctx, 352 + 88 * p, 344 - 14 * p, 2.5, '#ffffff', '#b8c4dc', 1); }
    spool(ctx, 460, 330, '#dde4f5', t); };
  // R2: a parachute drifting down slowly and swaying on its cords
  const r2 = ctx => { const t = now(), y = 250 + 40 * ((t * 0.12) % 1), sw = 0.08 * Math.sin(t * 1.1);
    ctx.save(); ctx.translate(260, y); ctx.rotate(sw);
    const cols = ['#e46a5a', '#f4f6fb', '#3d7bd1', '#f4f6fb', '#e46a5a']; for (let k = 0; k < 5; k++) { ctx.fillStyle = cols[k]; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 120, Math.PI + k * Math.PI / 5, Math.PI + (k + 1) * Math.PI / 5); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = '#fbfaff'; ctx.beginPath(); ctx.ellipse(0, 0, 122, 22, 0, 0, Math.PI); ctx.fill();
    for (let k = 0; k <= 6; k++) line(ctx, -120 + k * 40, 4, 0, 150, '#7b7f8c', 1.5);
    ctx.fillStyle = '#5c6a8a'; U.rr(ctx, -16, 150, 32, 40, 8); ctx.fill(); ctx.restore();
    for (let i = 0; i < 4; i++) { const x = 60 + ((t * 25 + i * 120) % 420), yy = 200 + i * 60; ctx.strokeStyle = 'rgba(150,170,200,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, yy); ctx.quadraticCurveTo(x + 20, yy - 6, x + 40, yy); ctx.stroke(); } };
  // R3: two threads of the same thickness hang from a bar: cotton with 300 g, nylon with the student's load as a stack of weights
  const r3 = (ctx, v) => { const t = now(); data(ctx, '300 g      × 4');
    ctx.fillStyle = '#9aa1b5'; ctx.fillRect(80, 196, 520, 14);
    const hang = (x, col, n, sway) => { const dx = 4 * Math.sin(t * 1.2 + sway), y0 = 210, y1 = 330; line(ctx, x, y0, x + dx, y1, col, 4); line(ctx, x + dx - 40, y1 + 6, x + dx + 40, y1 + 6, NAVY, 3); line(ctx, x + dx, y1, x + dx - 40, y1 + 6, NAVY, 1.5); line(ctx, x + dx, y1, x + dx + 40, y1 + 6, NAVY, 1.5);
      for (let i = 0; i < n; i++) { ctx.fillStyle = i % 2 ? '#7a8196' : '#8f96aa'; U.rr(ctx, x + dx - 26, y1 + 8 + i * 6, 52, 5, 2); ctx.fill(); } };
    hang(220, '#efe2c4', 3, 0); hang(460, '#cfe0ff', Math.min(20, Math.round(v / 100)), 1.3);
    txt(ctx, '100 g', 320, 478, SOFT, 14, 'center'); ctx.fillStyle = '#8f96aa'; U.rr(ctx, 230, 470, 52, 5, 2); ctx.fill();
    column(ctx, v, 0, 2000, [0, 500, 1000, 1500, 2000], 'g'); };
  // R4: a pan with a dark handle on a gas flame, beside a wall switch board
  const r4 = ctx => { const t = now();
    ctx.fillStyle = '#4a4f5f'; ctx.fillRect(70, 400, 300, 16);
    for (let k = 0; k < 7; k++) { const h = 22 + 8 * Math.sin(t * 3 + k * 1.3), x = 150 + k * 22; ctx.fillStyle = 'rgba(70,120,230,.8)'; ctx.beginPath(); ctx.moveTo(x - 8, 398); ctx.quadraticCurveTo(x, 398 - h * 1.4, x + 8, 398); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = '#9aa1b5'; ctx.beginPath(); ctx.ellipse(215, 352, 110, 18, 0, 0, Math.PI); ctx.fill(); ctx.fillRect(105, 330, 220, 22); ctx.fillStyle = '#c2c7d3'; ctx.beginPath(); ctx.ellipse(215, 330, 110, 14, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#23252c'; U.rr(ctx, 320, 326, 150, 20, 8); ctx.fill();
    for (let i = 0; i < 4; i++) { const p = (t * 0.35 + i / 4) % 1; ctx.strokeStyle = 'rgba(160,170,190,' + (0.6 * (1 - p)).toFixed(2) + ')'; ctx.lineWidth = 3; ctx.beginPath(); const x = 160 + i * 36; for (let k = 0; k < 6; k++) { const yy = 316 - p * 80 - k * 5, xx = x + 5 * Math.sin(k + t * 2); k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
    ctx.fillStyle = '#f5f2e8'; U.rr(ctx, 360, 190, 110, 80, 8); ctx.fill(); ctx.strokeStyle = '#c9c3b0'; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k < 2; k++) { ctx.fillStyle = '#2b2e36'; U.rr(ctx, 378 + k * 44, 208, 30, 44, 4); ctx.fill(); ctx.fillStyle = '#5a5f6c'; U.rr(ctx, 384 + k * 44, k ? 214 : 230, 18, 16, 3); ctx.fill(); } };
  // R5: a slice of garden soil with fallen leaves drifting down and a worm wriggling through
  const r5 = ctx => { const t = now();
    ctx.fillStyle = '#a7d3f0'; ctx.fillRect(40, 170, 460, 110); ctx.fillStyle = '#6a8f3a'; ctx.fillRect(40, 280, 460, 12); ctx.fillStyle = '#8a6440'; ctx.fillRect(40, 292, 460, 190);
    for (let i = 0; i < 40; i++) circ(ctx, 50 + hash(i) * 440, 300 + hash(i + 40) * 170, 2 + 2 * hash(i + 80), '#7a5636');
    for (let i = 0; i < 5; i++) { const p = (t * 0.12 + i / 5) % 1, x = 80 + i * 90 + 20 * Math.sin(t * 0.8 + i), y = 175 + p * 105; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t + i)); ctx.fillStyle = i % 2 ? '#d98d3a' : '#b8a03a'; ctx.beginPath(); ctx.ellipse(0, 0, 10, 5, 0, 0, TAU); ctx.fill(); ctx.restore(); }
    const wx = 80 + ((t * 18) % 380); ctx.strokeStyle = '#d98b8b'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); for (let k = 0; k <= 10; k++) { const x = wx + k * 6, y = 400 + 6 * Math.sin(k * 0.8 - t * 4); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.lineCap = 'butt'; };
  // R6: a timeline in years: a cotton shirt is gone near the start, the plastic bag lasts to 500 years; a small sun circles over the years
  const r6 = (ctx, v) => { const t = now(), X = y => 70 + y / 600 * 600;
    data(ctx, '500      5');
    line(ctx, X(0), 380, X(600), 380, NAVY, 3); for (let y = 0; y <= 600; y += 50) { line(ctx, X(y), 372, X(y), 388, NAVY, 2); if (y % 100 === 0) txt(ctx, String(y), X(y), 412, SOFT, 14, 'center'); }
    // the cotton shirt near year 0, slowly fading into the soil and coming back (a fixed loop)
    const f = 0.55 + 0.45 * Math.cos(t * 0.7); ctx.fillStyle = 'rgba(230,140,90,' + f.toFixed(2) + ')'; ctx.beginPath(); ctx.moveTo(X(0) - 16, 330); ctx.lineTo(X(0) - 6, 322); ctx.lineTo(X(0) + 6, 322); ctx.lineTo(X(0) + 16, 330); ctx.lineTo(X(0) + 10, 336); ctx.lineTo(X(0) + 10, 362); ctx.lineTo(X(0) - 10, 362); ctx.lineTo(X(0) - 10, 336); ctx.closePath(); ctx.fill();
    // the plastic bag at 500 years, rustling gently
    const w = 3 * Math.sin(t * 1.6); ctx.fillStyle = 'rgba(220,226,238,.95)'; ctx.beginPath(); ctx.moveTo(X(500) - 18, 362); ctx.lineTo(X(500) - 20 + w, 322); ctx.lineTo(X(500) - 10, 314); ctx.lineTo(X(500) - 6, 326); ctx.lineTo(X(500) + 6, 326); ctx.lineTo(X(500) + 10, 314); ctx.lineTo(X(500) + 20 - w, 322); ctx.lineTo(X(500) + 18, 362); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#9aa1b5'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(123,92,255,.18)'; ctx.fillRect(X(0), 372, X(500) - X(0), 16);
    const a = t * 0.8; circ(ctx, 370 + 290 * Math.cos(a), 250 - 50 * Math.abs(Math.sin(a)), 12, '#ffd25e', '#f0b429', 2);
    column(ctx, v, 0, 2000, [0, 500, 1000, 1500, 2000], '×'); };
  // R7: a cloth shopping bag swinging gently on a hook, groceries peeking out
  const r7 = ctx => { const t = now(), a = 0.12 * Math.sin(t * 1.4);
    line(ctx, 160, 180, 360, 180, '#9aa1b5', 6); ctx.strokeStyle = '#6d7486'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(260, 196, 12, -Math.PI / 2, Math.PI * 0.9); ctx.stroke();
    ctx.save(); ctx.translate(260, 208); ctx.rotate(a);
    ctx.strokeStyle = '#4f7a4a'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-60, 70); ctx.quadraticCurveTo(-50, 0, 0, 0); ctx.quadraticCurveTo(50, 0, 60, 70); ctx.stroke();
    circ(ctx, -30, 70, 22, '#e46a5a'); circ(ctx, 14, 62, 20, '#f0b429'); ctx.fillStyle = '#7bb661'; ctx.beginPath(); ctx.ellipse(40, 58, 10, 26, 0.3, 0, TAU); ctx.fill();
    ctx.fillStyle = '#6aa16a'; U.rr(ctx, -90, 70, 180, 170, 12); ctx.fill(); ctx.strokeStyle = '#4f7a4a'; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2; for (let k = 0; k < 8; k++) line(ctx, -80 + k * 22, 80, -80 + k * 22, 230, ctx.strokeStyle, 2); ctx.restore(); };
  // R8: bottles ride a belt into a shredder, flakes fall into a bin, fibre is wound onto a spool
  const r8 = (ctx, v) => { const t = now(); data(ctx, '600      25');
    ctx.fillStyle = '#4a4f5f'; ctx.fillRect(40, 330, 260, 12); for (let k = 0; k < 9; k++) circ(ctx, 50 + k * 30, 348, 7, '#6d7486', null, 0);
    for (let i = 0; i < 4; i++) { const x = 50 + ((t * 40 + i * 65) % 260); if (x < 290) bottle(ctx, x, 330, 0.8); }
    ctx.fillStyle = '#8a93a8'; ctx.beginPath(); ctx.moveTo(290, 250); ctx.lineTo(400, 250); ctx.lineTo(380, 340); ctx.lineTo(310, 340); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 2; k++) { const a = t * 2 * (k ? -1 : 1); for (let j = 0; j < 6; j++) { const q = a + j * TAU / 6; line(ctx, 330 + k * 30, 300, 330 + k * 30 + 14 * Math.cos(q), 300 + 14 * Math.sin(q), '#d4d8e2', 3); } }
    for (let i = 0; i < 10; i++) { const p = (t * 0.6 + i / 10) % 1; ctx.fillStyle = i % 2 ? 'rgba(150,200,235,.9)' : 'rgba(110,170,220,.9)'; ctx.fillRect(330 + 30 * hash(i), 344 + p * 90, 6, 4); }
    ctx.fillStyle = '#c9ced8'; U.rr(ctx, 300, 430, 110, 50, 6); ctx.fill();
    for (let k = 0; k < 3; k++) { ctx.strokeStyle = '#dde4f5'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(410, 450 - k * 4); ctx.quadraticCurveTo(480, 420 + 6 * Math.sin(t * 2 + k), 560, 360); ctx.stroke(); }
    spool(ctx, 590, 360, '#cfe0ff', t);
    column(ctx, v, 0, 60, [0, 15, 30, 45, 60], ''); };

  /* ================= H211 · Synthetic Fibres & Plastics ================= */
  G('ms-matter')('H211', 'k8plastic', '🧶', 'Fibre & Plastic Lab', 'Synthetic Fibres & Plastics: Thermoplastic, Thermosetting & the 4 Rs',
    '<b>Synthetic fibres</b> and <b>plastics</b> are made of <b>polymers</b>: very long chains built from many small units joined together. Most of them are made from chemicals that come from petroleum. They are strong, light, cheap and do not rust or rot, which makes them useful but also hard to get rid of. Waste that bacteria can break down is <b>biodegradable</b>; most plastics are <b>not</b>, and they can last for hundreds of years. <b>Rayon</b> is made from wood pulp and looks like silk. <b>Nylon</b> is very strong and elastic, so it is used for ropes, parachutes and fishing nets. <b>Polyester</b> (such as PET) does not crease easily and is used in clothes and bottles. <b>Acrylic</b> looks like wool and is used for sweaters and blankets. A <b>thermoplastic</b> softens when heated and can be reshaped (polythene, PVC); a <b>thermosetting plastic</b> stays hard once set (bakelite, melamine), so it is used for pan handles and electric switches. The <b>4 Rs</b> are Reduce, Reuse, Recycle and Recover.',
    'polymer = many units joined in a chain      thermoplastic: softens on heating      thermosetting: stays hard      biodegradable: broken down by bacteria      4 Rs: reduce, reuse, recycle, recover',
    'Think about what the material is made from and what happens to it when heated. For numbers, write down what is given and multiply or add step by step.',
    'Read the labels of five clothes at home and list which fibres are synthetic, and count how many plastic bags your family could replace with one cloth bag in a week.',
    [ chp('Silk from wood', 'Which fibre is made from <b>wood pulp</b> and is often called <b>artificial silk</b>?', ['Nylon', 'Rayon', 'Acrylic', 'Polyester'], 2,
        'Rayon is made by treating wood pulp with chemicals. It looks like silk but costs much less. It is not fully synthetic because it starts from a natural material.', r1),
      chp('Fibre for a parachute', 'A parachute and its cords must be <b>very strong</b>, <b>light</b> and a little <b>stretchy</b>. Which fibre is used?', ['Cotton thread', 'Woollen yarn', 'Nylon thread', 'Jute fibre'], 3,
        'Nylon is strong, light and elastic, so it is used for parachutes, climbing ropes and fishing nets.', r2),
      pic('Strength test', 'A cotton thread breaks when <b>300 g</b> hang from it. A nylon thread of the <b>same thickness</b> can hold <b>4 times</b> as much. What load breaks the nylon thread?', 1200, [0, 2000, 50, 'load that breaks nylon (g)'],
        'Nylon holds 4 times as much, so the load = 300 × 4 = 1200 g.', r3),
      chp('Handles and switches', 'Pan handles and electric switches are made of a plastic that does <b>not soften</b> when it is heated. What kind of plastic is it?', ['Polythene', 'Any thermoplastic', 'Thermosetting plastic', 'Any plastic that bends easily'], 3,
        'A thermosetting plastic, such as bakelite, stays hard when heated and does not conduct heat or electricity well. Thermoplastics like polythene would soften.', r4),
      chp('Back to the soil', 'Which of these will be <b>broken down by bacteria</b> in the soil within a few months?', ['A nylon rope', 'A cotton cloth', 'A polythene bag', 'An acrylic sweater'], 2,
        'Cotton comes from a plant, so bacteria can break it down: it is biodegradable. Nylon, polythene and acrylic are synthetic and last for many years.', r5),
      pic('How much longer?', 'A cotton shirt left in the soil breaks down in about <b>5 months</b>. A plastic bag can last about <b>500 years</b>. About how many times longer does the bag last?', 1200, [0, 2000, 50, 'times longer'],
        '500 years = 500 × 12 = 6000 months, and 6000 ÷ 5 = 1200, so the bag lasts about 1200 times longer.', r6),
      chp('Which R?', 'Carrying the <b>same cloth bag</b> to the shop every week instead of taking new plastic bags is an example of which R?', ['Recycle', 'Recover', 'Reuse', 'Reduce only'], 3,
        'Using the same bag again and again is reuse. It also reduces the number of new bags, but the bag itself is being reused.', r7),
      pic('Bottles to jackets', 'A school collects <b>600</b> used PET bottles for recycling. One fleece jacket is made from the fibre of <b>25</b> bottles. How many jackets can be made?', 24, [0, 60, 1, 'jackets'],
        '600 ÷ 25 = 24 jackets.', r8) ]);
})();
