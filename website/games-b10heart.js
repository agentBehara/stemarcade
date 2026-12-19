/* ================= HIGH SCHOOL BIOLOGY · Grade 10 · Heart & Circulation (syllabus topic H220) =================
   The heart is a double pump with four chambers; blood goes to the lungs and back, then round the body and back.
   Eight rounds: the order of chambers for blood coming back from the body, cardiac output at rest, the heart rate
   needed for a runner's output, why the left ventricle wall is thickest, the vessel with walls one cell thick, what
   the 120 in 120/80 means, plasma in 5 L of blood, and litres pumped in a day.
   Animated: a four-chamber heart squeezing at the given rate (no flow drawn where the order is asked), blood dots
   in the aorta, a runner's heart, vessel cross-sections pulsing, a pressure cuff gauge swinging between the given
   readings, a spun blood tube with drifting cells, a tank of the day's blood filling and emptying in a loop.
   The student's value goes on its own bar, never lined up against the answer. Original drawings. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'High School Biology · Grade 10 · Heart & Circulation';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const ell = (ctx, x, y, rx, ry, rot, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const word = (ctx, s, x, y, col = SOFT, size = 15, align = 'left', maxW = 200) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { size: w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, color:col, align }); };
  const tag = (ctx, s, x, y, maxW = 150, col = INK, size = 15) => { ctx.save(); ctx.font = FONT(size); const w = Math.min(maxW, ctx.measureText(s).width); ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, x - w / 2 - 8, y - size - 2, w + 16, size + 11, 8); ctx.fill(); word(ctx, s, x, y, col, size, 'center', maxW); };
  const given = (ctx, list, x = 40, y = 150, size = 19, maxW = 640) => { ctx.save(); ctx.font = FONT(size); let tot = list.reduce((a, g) => a + ctx.measureText(g).width + 38, -12); ctx.restore();
    if (tot > maxW) size = Math.max(11, Math.floor(size * maxW / tot));
    list.forEach(g => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size, color:VIO }); x += w + 12; }); };
  const panel = (ctx, x, y, w, h, fill = '#fff') => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke(); };
  const gauge = (ctx, v, max, ticks, key) => { const x = 790, y0 = 476, h = 210; panel(ctx, 720, 206, 210, 302); word(ctx, key, 825, 236, INK, 14, 'center', 196);
    ctx.fillStyle = '#efeaff'; U.rr(ctx, x - 16, y0 - h, 32, h, 10); ctx.fill(); const f = cl(v / max, 0, 1);
    if (f > 0.005) { ctx.fillStyle = VIO; U.rr(ctx, x - 16, y0 - h * f, 32, h * f, 10); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - 16, y0 - h * f * fr(now() / 2.2), 32, 4); }
    ticks.forEach(t => { const y = y0 - h * t / max; line(ctx, x + 18, y, x + 26, y, SOFT, 1.5); U.text(ctx, fmt(t), x + 32, y + 5, { size:13, color:SOFT }); }); };
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = FONT(sz); const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };
  const seed = i => fr(Math.sin(i * 127.1 + 311.7) * 43758.5453);
  const OXY = '#d64545', DEOXY = '#5a63b8', MUSC = '#e8a3a3', MUSC_D = '#b8676b';
  // squeeze of the ventricles for a heart rate in beats per minute: 0 relaxed … 1 squeezed
  const beat = (bpm, ph = 0) => Math.pow(0.5 - 0.5 * Math.cos(TAU * (now() * bpm / 60 + ph)), 1.5);   // smooth, never stops

  /* ---- a front view of the heart (the person's right side is on the viewer's left); chamber labels; s = squeeze ---- */
  const heart = (ctx, cx, cy, sc, s, labels = true) => { ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc);
    // great vessels behind
    ctx.lineCap = 'round'; line(ctx, 10, -70, 10, -150, OXY, 26); ctx.strokeStyle = OXY; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(10, -140); ctx.quadraticCurveTo(70, -190, 110, -120); ctx.stroke();
    line(ctx, -40, -60, -60, -150, DEOXY, 24); line(ctx, -20, -70, -110, -120, DEOXY, 18); line(ctx, -20, -70, 60, -120, DEOXY, 18);
    // outline: atria on top, ventricles below; the ventricles squeeze inwards
    const k = 1 - 0.06 * s;
    ell(ctx, -55, -40, 58, 46, 0, '#f0b8b8', MUSC_D, 3); ell(ctx, 55, -40, 58, 46, 0, '#f3c2c2', MUSC_D, 3);
    ctx.fillStyle = MUSC; ctx.strokeStyle = MUSC_D; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-112 * k, -10); ctx.bezierCurveTo(-120 * k, 70, -40 * k, 150 * k, 18, 175 * k); ctx.bezierCurveTo(90 * k, 140 * k, 125 * k, 70, 112 * k, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
    // chambers (cut open): right ventricle thin wall, left ventricle thick wall, septum
    ell(ctx, -52 * k, 55, 40 * k, 62 * k, 0.15, '#c8cdf0'); ell(ctx, 52 * k, 60, 30 * k, 56 * k, -0.15, '#f7c9c9');
    ell(ctx, -55, -42, 38, 28, 0, '#d0d4f2'); ell(ctx, 55, -42, 38, 28, 0, '#f9d3d3');
    line(ctx, 0, -10, 8, 150 * k, MUSC_D, 10);
    // valves as small flaps between atria and ventricles
    [-1, 1].forEach(sd => { line(ctx, sd * 55 - 16, -12, sd * 55 - 4, -2 + 6 * s, '#fff', 3); line(ctx, sd * 55 + 16, -12, sd * 55 + 4, -2 + 6 * s, '#fff', 3); });
    const gl = now() * 0.5; ell(ctx, -70 + 20 * Math.sin(gl), 60 + 30 * Math.cos(gl * 0.8), 14, 30, 0.4, 'rgba(255,255,255,.18)');   // a slow sheen on the muscle
    if (labels) { [['RA', -55, -36], ['LA', 55, -36], ['RV', -52, 62], ['LV', 52, 66]].forEach(([n, x, y]) => U.text(ctx, n, x, y, { size:17, color:INK, align:'center' })); }
    ctx.restore(); };
  const flowDots = (ctx, pts, n, speed, col, r = 4) => { const t = now(); let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    for (let k = 0; k < n; k++) { let q = fr(t * speed + k / n) * L, i = 0; while (i < seg.length - 1 && q > seg[i]) { q -= seg[i]; i++; } const f = q / seg[i], x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f; circ(ctx, x, y, r, col, 'rgba(255,255,255,.7)', 1); } };

  /* R1: the heart beats; chambers are labelled; no blood flow is drawn, so the path is not given away */
  const r1 = ctx => { ctx.fillStyle = '#fbf3f3'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill(); heart(ctx, 265, 320, 1.05, beat(60));
    tag(ctx, T('from the body'), 150, 142, 160, DEOXY, 14); tag(ctx, T('to the body'), 410, 142, 160, OXY, 14); };

  /* R2: the heart at 70 beats a minute; blood dots leave through the aorta with each beat */
  const r2 = (ctx, v) => { given(ctx, ['70 ' + T('beats/min'), '70 mL ' + T('per beat')]);
    ctx.fillStyle = '#fbf3f3'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill(); heart(ctx, 300, 372, 0.72, beat(70));
    flowDots(ctx, [[307, 322], [307, 268], [340, 238], [380, 262], [440, 300], [600, 300]], 7, 70 / 60 / 3, OXY);
    flowDots(ctx, [[60, 250], [180, 250], [258, 278], [258, 330]], 6, 70 / 60 / 3, DEOXY);
    gauge(ctx, v, 10, [0, 2, 4, 6, 8, 10], T('cardiac output (L/min)')); };

  /* R3: a runner's heart beats faster; dots move faster too */
  const r3 = (ctx, v) => { given(ctx, ['18 L/min', '120 mL ' + T('per beat')]); const t = now();
    ctx.fillStyle = '#f2f7ef'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill(); ctx.fillStyle = '#c9653f'; ctx.fillRect(30, 470, 670, 38);
    for (let k = 0; k < 8; k++) { const x = 30 + fr(k / 8 - t * 0.3) * 670; line(ctx, x, 476, x + 30, 476, 'rgba(255,255,255,.6)', 3); }
    heart(ctx, 360, 360, 0.6, beat(150), false); flowDots(ctx, [[366, 318], [366, 272], [400, 250], [440, 280], [660, 280]], 9, 150 / 60 / 3, OXY);
    const ph = t * 6; ctx.save(); ctx.translate(140, 360); ctx.lineCap = 'round';
    line(ctx, 0, -40, 0, 30, '#4a6fd0', 22); circ(ctx, 4, -70, 20, '#e0b892');
    [[1, '#e0b892'], [-1, '#c9a27e']].forEach(([s, c]) => { const a = 0.6 * Math.sin(ph) * s; line(ctx, 0, 30, 45 * Math.sin(a), 30 + 45 * Math.cos(a), c, 12); line(ctx, 45 * Math.sin(a), 30 + 45 * Math.cos(a), 45 * Math.sin(a) - 30 * Math.cos(a) * 0.5 - 10, 30 + 45 * Math.cos(a) + 35, c, 10);
      line(ctx, 0, -30, 30 * Math.sin(-a), -5 + 20 * Math.cos(a), c, 9); }); ctx.restore();
    gauge(ctx, v, 220, [0, 50, 100, 150, 200], T('heart rate (beats/min)')); };

  /* R4: a heart cut across through the ventricles: the right wall thin, the left wall thick, both squeezing */
  const r4 = ctx => { const s = beat(65), cx = 265, cy = 320, k = 1 - 0.07 * s;
    ctx.fillStyle = '#fbf3f3'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    ell(ctx, cx, cy, 200 * k, 140 * k, 0, MUSC, MUSC_D, 3);
    ell(ctx, cx - 100 * k, cy, 78 * k, 96 * k, 0, '#c8cdf0');
    ell(ctx, cx + 70 * k, cy, 52 * k, 62 * k, 0, '#f7c9c9');
    tag(ctx, T('right ventricle'), cx - 100, cy + 4, 150, DEOXY, 14); tag(ctx, T('left ventricle'), cx + 70, cy + 4, 120, OXY, 14);
    tag(ctx, T('to the lungs'), cx - 120, 150, 180, DEOXY, 14); tag(ctx, T('to the whole body'), cx + 110, 150, 200, OXY, 14); };

  /* R5: three vessels cut across, unlabelled: a thick round one, a wider floppy one with a valve, a tiny one; they pulse gently */
  const r5 = ctx => { const t = now(), p = beat(70);
    ctx.fillStyle = '#fbf3f3'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    const a = 1 + 0.05 * p; circ(ctx, 130, 260, 70 * a, '#e7a0a0', '#a85a5a', 3); circ(ctx, 130, 260, 34 * a, OXY); for (let r = 44; r < 66; r += 7) circ(ctx, 130, 260, r * a, null, 'rgba(168,90,90,.35)', 1.5);
    ell(ctx, 360, 260, 92, 62, 0, '#c5b7d8', '#6e5f92', 3); ell(ctx, 360, 260, 76, 46, 0, DEOXY); line(ctx, 300, 236, 360, 262 + 4 * Math.sin(t), '#fff', 3); line(ctx, 420, 236, 360, 262 + 4 * Math.sin(t), '#fff', 3);
    const cx = 265, cy = 420; circ(ctx, cx, cy, 34, '#f4d0d0', '#b8676b', 2); for (let k = 0; k < 3; k++) { const ang = k / 3 * TAU + 0.3; ell(ctx, cx + 22 * Math.cos(ang), cy + 22 * Math.sin(ang), 14, 6, ang + Math.PI / 2, null, '#b8676b', 1.5); circ(ctx, cx + 26 * Math.cos(ang), cy + 26 * Math.sin(ang), 3, '#8a4a5a'); }
    circ(ctx, cx + 4 * Math.sin(t * 1.5), cy, 9, OXY);
    [[130, 350, '1'], [360, 350, '2'], [265, 480, '3']].forEach(([x, y, n]) => { circ(ctx, x, y, 14, '#fff', '#7b6aa8', 2); U.text(ctx, n, x, y + 6, { size:16, color:VIO, align:'center' }); }); };

  /* R6: a pressure cuff on an arm; the gauge needle swings between the two given readings with each beat */
  const r6 = ctx => { const t = now(), p = beat(70), mm = 80 + 40 * p;
    ctx.fillStyle = '#f3f6fb'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    ctx.save(); ctx.lineCap = 'round'; line(ctx, 60, 430, 300, 400, '#e0b892', 54); ctx.restore(); ctx.fillStyle = '#3d5f93'; U.rr(ctx, 140, 370, 110, 80, 14); ctx.fill();
    ctx.strokeStyle = '#555'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(195, 370); ctx.quadraticCurveTo(220, 300, 330, 300); ctx.stroke();
    const gx = 370, gy = 260, R = 92; circ(ctx, gx, gy, R, '#fff', '#555', 5);
    for (let m = 0; m <= 300; m += 20) { const a = Math.PI * 0.75 + m / 300 * Math.PI * 1.5; line(ctx, gx + (R - 12) * Math.cos(a), gy + (R - 12) * Math.sin(a), gx + (R - 2) * Math.cos(a), gy + (R - 2) * Math.sin(a), INK, m % 60 ? 1.5 : 3); if (m % 60 === 0) U.text(ctx, String(m), gx + (R - 28) * Math.cos(a), gy + (R - 28) * Math.sin(a) + 5, { size:12, color:SOFT, align:'center' }); }
    const a = Math.PI * 0.75 + mm / 300 * Math.PI * 1.5; line(ctx, gx, gy, gx + (R - 18) * Math.cos(a), gy + (R - 18) * Math.sin(a), RED, 3); circ(ctx, gx, gy, 6, INK);
    U.text(ctx, 'mmHg', gx, gy + 40, { size:13, color:SOFT, align:'center' }); U.text(ctx, '120/80', gx, gy + R + 34, { size:22, color:VIO, align:'center' }); };

  /* R7: a tube of blood spun in a centrifuge: pale plasma on top (55 %), a thin white layer, red cells below; cells drift gently */
  const r7 = (ctx, v) => { given(ctx, ['5 L ' + T('of blood'), T('plasma') + ' 55 %']); const t = now(), x = 260, y0 = 230, h = 250, w = 70, py = y0 + h * 0.55;
    ctx.fillStyle = '#f6f2ef'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill();
    ctx.fillStyle = '#f3dd8a'; ctx.fillRect(x, y0 + 10, w, py - y0 - 10); ctx.fillStyle = '#f7f3ea'; ctx.fillRect(x, py, w, 6); ctx.fillStyle = '#b8282f'; ctx.fillRect(x, py + 6, w, y0 + h - py - 6);
    for (let k = 0; k < 14; k++) circ(ctx, x + 8 + seed(k) * (w - 16) + 3 * Math.sin(t + k), py + 14 + seed(k + 20) * (y0 + h - py - 24), 4, 'rgba(255,170,170,.5)');
    for (let k = 0; k < 6; k++) circ(ctx, x + 10 + seed(k + 50) * (w - 20), y0 + 22 + fr(t / 8 + seed(k + 60)) * (py - y0 - 30), 2, 'rgba(255,255,255,.7)');
    ctx.strokeStyle = '#8a8fa8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + h); ctx.quadraticCurveTo(x + w / 2, y0 + h + 24, x + w, y0 + h); ctx.lineTo(x + w, y0); ctx.stroke();
    tag(ctx, T('plasma'), x + w + 80, (y0 + py) / 2 + 6, 140, '#a88a2a', 14); tag(ctx, T('red cells'), x + w + 80, (py + y0 + h) / 2 + 6, 140, '#b8282f', 14); tag(ctx, T('white cells and platelets'), x - 120, py + 8, 200, SOFT, 13);
    const rx = 560, ry = 300, rr = 44, a = t * 1.2; circ(ctx, rx, ry, rr, '#e8ecf3', '#8a8fa8', 3); for (let k = 0; k < 3; k++) { const b = a + k / 3 * TAU; line(ctx, rx, ry, rx + rr * 0.8 * Math.cos(b), ry + rr * 0.8 * Math.sin(b), '#8a8fa8', 4); circ(ctx, rx + rr * 0.8 * Math.cos(b), ry + rr * 0.8 * Math.sin(b), 6, '#b8282f'); }
    gauge(ctx, v, 5, [0, 1, 2, 3, 4, 5], T('plasma (L)')); };

  /* R8: the heart pumps into a large tank; the tank fills and empties in a slow loop not tied to any number */
  const r8 = (ctx, v) => { given(ctx, ['70 mL ' + T('per beat'), '100,000 ' + T('beats a day')]); const t = now(), f = 0.5 - 0.5 * Math.cos(TAU * t / 10 + Math.PI / 2);
    ctx.fillStyle = '#f3f6fb'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill(); heart(ctx, 160, 370, 0.55, beat(70), false);
    flowDots(ctx, [[165, 333], [165, 290], [220, 260], [420, 260], [420, 300]], 6, 70 / 60 / 3, OXY);
    const tx = 380, ty = 300, tw = 260, th = 180; ctx.fillStyle = 'rgba(214,69,69,.75)'; ctx.fillRect(tx, ty + th * (1 - f), tw, th * f);
    ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 4; ctx.strokeRect(tx, ty, tw, th); for (let k = 1; k < 4; k++) line(ctx, tx, ty + k * th / 4, tx + 14, ty + k * th / 4, '#7f8a9e', 2);
    gauge(ctx, v, 10000, [0, 2000, 4000, 6000, 8000, 10000], T('litres pumped per day')); };

  /* ================= H220 · Heart & Circulation ================= */
  G('b-hs')('H220', 'b10heart', '🫀', 'Heart & Circulation', 'Double circulation: cardiac output = heart rate × stroke volume',
    'The <b>heart</b> is a muscular pump with four chambers: two <b>atria</b> on top receive blood and two <b>ventricles</b> below pump it out, while valves stop it flowing backwards. Humans have <b>double circulation</b>: in one loop blood goes to the lungs and back, in the other it goes round the body and back, so each drop passes through the heart twice per round trip. <b>Cardiac output</b> is the volume of blood the heart pumps each minute: cardiac output = heart rate × stroke volume (the volume pumped by one beat). During exercise both the heart rate and the stroke volume rise. <b>Arteries</b> carry blood away from the heart under high pressure and have thick, stretchy walls; <b>veins</b> bring it back at low pressure, with thinner walls and valves; <b>capillaries</b> link them and have walls only one cell thick, so oxygen, food and wastes can pass through. Blood pressure is written as two numbers in mmHg, such as 120/80: the pressure when the ventricles squeeze (systolic) over the pressure when the heart relaxes (diastolic). Blood is made of liquid <b>plasma</b> (about 55 %) carrying red cells, white cells and platelets.',
    'cardiac output = heart rate × stroke volume      heart rate = cardiac output ÷ stroke volume      1 L = 1000 mL      part = whole × % ÷ 100',
    'Work in millilitres first, then divide by 1000 for litres. To find a heart rate, change litres to millilitres before dividing by the stroke volume.',
    'Find your pulse at your wrist, count beats for 30 seconds and double it. If each beat pumps about 70 mL, work out your cardiac output in litres per minute.',
    [ chp('Path through the heart', 'Blood coming back from the <b>body</b> enters the heart. In which order does it pass through, before it leaves for the body again?', ['RA → RV → lungs → LA → LV', 'LA → LV → lungs → RA → RV', 'RA → LA → lungs → RV → LV', 'RV → RA → lungs → LV → LA'], 1,
        'Body blood is low in oxygen: it enters the right atrium, goes down to the right ventricle and is pumped to the lungs. Oxygen-rich blood returns to the left atrium, passes to the left ventricle and is pumped round the body. That is double circulation.', r1),
      pic('Cardiac output', 'At rest a heart beats <b>70</b> times a minute and pumps <b>70 mL</b> with each beat. What is the cardiac output in litres per minute?', 4.9, [0, 10, 0.1, 'cardiac output (L/min)'],
        'Cardiac output = 70 × 70 mL = 4900 mL per minute = 4.9 L/min. That is about all the blood in the body going round once every minute.', r2),
      pic('Runner\'s heart', 'During a race, a runner\'s heart pumps <b>18 L</b> each minute, and each beat now pushes out <b>120 mL</b>. What is the heart rate?', 150, [0, 220, 5, 'heart rate (beats/min)'],
        '18 L = 18,000 mL, and heart rate = 18,000 ÷ 120 = 150 beats per minute. Training makes the heart stronger, so it pumps more per beat and needs fewer beats.', r3),
      chp('Thick wall', 'The <b>left ventricle</b> has a wall about three times thicker than the right ventricle. Why?', ['It holds more blood than the right side', 'It pumps blood only to the nearby lungs', 'It pumps blood all round the body', 'It stores oxygen for the heart muscle'], 3,
        'The left ventricle must push blood through the whole body, so it needs high pressure and a thick, strong wall. The right ventricle only pumps to the lungs, which are close by and delicate, so a lower pressure is enough.', r4),
      chp('Thinnest walls', 'Which blood vessels have walls only <b>one cell thick</b>, so that oxygen and food can pass out to the cells?', ['Arteries, under high pressure', 'Veins, with valves inside', 'Capillaries, between the two', 'The aorta, leaving the heart'], 3,
        'Capillaries are so narrow that red cells pass in single file, and their walls are one cell thick. Oxygen and food pass out to the cells and carbon dioxide and wastes pass in. In the picture, vessel 1 is an artery, 2 a vein and 3 a capillary.', r5),
      chp('Reading 120/80', 'A blood pressure reading is <b>120/80 mmHg</b>. What does the <b>120</b> tell you?', ['The pressure in the arteries as the ventricles squeeze', 'The number of heartbeats in one minute of exercise', 'The pressure while the heart relaxes between beats', 'The pressure in the veins that lead to the heart'], 1,
        '120 is the systolic pressure, the peak in the arteries as the ventricles contract. 80 is the diastolic pressure, while the heart relaxes and refills. Both are measured in millimetres of mercury.', r6),
      pic('Plasma', 'An adult has about <b>5 L</b> of blood. About <b>55 %</b> of it is plasma, the pale liquid part. How many litres of plasma is that?', 2.75, [0, 5, 0.05, 'plasma (L)'],
        'Plasma = 5 L × 55 ÷ 100 = 2.75 L. Plasma is mostly water and carries food, salts, hormones and carbon dioxide; the other 45 % is mostly red cells.', r7),
      pic('A day of pumping', 'The heart beats about <b>100,000</b> times a day and pumps about <b>70 mL</b> per beat. About how many litres does it pump in a day?', 7000, [0, 10000, 100, 'litres pumped per day'],
        '100,000 × 70 mL = 7,000,000 mL = 7000 L in a day, enough to fill a small water tanker, all from a pump about the size of your fist.', r8) ]);
})();
