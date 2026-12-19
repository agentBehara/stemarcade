/* ================= HIGH SCHOOL · Physics · Grade 10 chapter: Magnetic Effect of Current (syllabus topic H206) =================
   The Grade 10 chapter as NCERT and NGSS (electromagnetic forces) teach it: the field round a straight wire (right-hand
   thumb rule) and how it weakens with distance, the solenoid and what makes it stronger, a solenoid's poles, the force on a
   current in a field (F = BIL, Fleming's left-hand rule), the DC motor idea and the numbers of a domestic circuit.
   Eight rounds: which way the field circles, the field farther from the wire, a stronger solenoid, which end is north, the
   push on a loudspeaker coil, the direction of the force, what makes a motor spin faster, and the current in a kitchen circuit.
   Animated: iron-filing rings breathe round the wire, compass needles wobble, field dots stream through the solenoids (speed
   set by the given field and by the student's value), current dots run round a coil, a speaker cone hums, a motor coil turns,
   current dots flow in the house wiring. Nothing changes at the right value; every picture is complete at time 0. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'High School Physics · Grade 10 · Magnetic Effect of Current';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const panel = (ctx, x, y, w, h, fill = '#f6f9ff') => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = '#9fb3cf'; ctx.lineWidth = 2; ctx.stroke(); };
  const given = (ctx, list, x = 40, y = 150, size = 19) => { list.forEach(g => { ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size, color:VIO }); x += w + 12; }); };

  /* ---- four-option rounds: the picture on the left (x < 505), the options on the right ---- */
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };

  /* ---- shared drawings ---- */
  const CU = '#c26a2b';
  // a compass: needle at angle a (radians, 0 = pointing right), red end = north
  const compass = (ctx, x, y, r, a) => { circ(ctx, x, y, r, '#fff', '#7f8a9e', 2.5); const c = Math.cos(a), s = Math.sin(a), w = r * 0.22;
    ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(x + c * (r - 4), y + s * (r - 4)); ctx.lineTo(x - s * w, y + c * w); ctx.lineTo(x + s * w, y - c * w); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5d6475'; ctx.beginPath(); ctx.moveTo(x - c * (r - 4), y - s * (r - 4)); ctx.lineTo(x - s * w, y + c * w); ctx.lineTo(x + s * w, y - c * w); ctx.closePath(); ctx.fill(); circ(ctx, x, y, 3, INK); };
  const magnet = (ctx, x, y, w, h, pole) => { ctx.fillStyle = pole === 'N' ? '#d9534f' : '#4a78c2'; U.rr(ctx, x, y, w, h, 8); ctx.fill(); U.text(ctx, pole, x + w / 2, y + h / 2 + 10, { size:28, color:'#fff', align:'center' }); };
  const dial = (ctx, x, y, r, v, max, step, unit) => { circ(ctx, x, y, r, '#fff', '#7f8a9e', 3); const A0 = Math.PI * 0.8, A1 = Math.PI * 2.2, ang = s => A0 + (A1 - A0) * s / max;
    ctx.strokeStyle = '#e3dcf7'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(x, y, r - 14, A0, A1); ctx.stroke();
    for (let s = 0; s <= max + 1e-9; s += step) { const a = ang(s); line(ctx, x + (r - 8) * Math.cos(a), y + (r - 8) * Math.sin(a), x + (r - 20) * Math.cos(a), y + (r - 20) * Math.sin(a), SOFT, 2);
      U.text(ctx, fmt(s), x + (r - 34) * Math.cos(a), y + (r - 34) * Math.sin(a) + 5, { size:13, color:SOFT, align:'center' }); }
    const a = ang(cl(v, 0, max)); line(ctx, x, y, x + (r - 22) * Math.cos(a), y + (r - 22) * Math.sin(a), VIO, 4); circ(ctx, x, y, 7, VIO); U.text(ctx, unit, x, y + r * 0.55, { size:15, color:SOFT, align:'center' }); };
  // a bar for a field strength, with its own scale
  const bar = (ctx, x, yb, h, v, max, col, lab) => { ctx.fillStyle = '#efeaff'; U.rr(ctx, x - 22, yb - h, 44, h, 10); ctx.fill(); const f = cl(v / max, 0, 1);
    if (f > 0.004) { ctx.fillStyle = col; U.rr(ctx, x - 22, yb - h * f, 44, h * f, 10); ctx.fill(); const k = fr(now() / 2.2); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - 22, yb - h * f * k, 44, 4); }
    U.text(ctx, lab, x, yb + 24, { size:15, color:INK, align:'center' }); };

  /* ---- round pictures ---- */
  // R1: a vertical wire through a card with the current going up; iron-filing rings on the card breathe gently (no direction shown)
  const r1 = ctx => { panel(ctx, 24, 120, 476, 370); const cx = 260, cy = 330, t = now();
    ctx.fillStyle = '#fbf7ee'; ctx.beginPath(); ctx.moveTo(60, cy + 40); ctx.lineTo(160, cy - 50); ctx.lineTo(470, cy - 50); ctx.lineTo(370, cy + 40); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#c9b99a'; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 1; k <= 4; k++) { const r = 26 * k + 3 * Math.sin(t * 1.4 - k); ctx.save(); ctx.setLineDash([3, 6]); ctx.strokeStyle = 'rgba(60,60,80,.55)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(cx, cy - 5, r * 1.3, r * 0.42, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
    line(ctx, cx, 140, cx, cy - 5, CU, 7); ctx.save(); ctx.globalAlpha = 0.5; line(ctx, cx, cy - 5, cx, cy + 40, CU, 7); ctx.restore(); line(ctx, cx, cy + 40, cx, 470, CU, 7);
    for (let k = 0; k < 4; k++) { const y = 470 - fr(t / 2.5 + k / 4) * 320; circ(ctx, cx, y, 4, '#ffd54a'); }
    arrow(ctx, cx + 30, 260, cx + 30, 170, ORG, 4); U.text(ctx, 'I', cx + 44, 220, { size:22, color:ORG }); };
  // R2: looking down on a wire (dot) with field rings; compasses at 2 cm and 6 cm (needles along the rings, wobbling); bars: 60 µT given and the student's field
  const r2 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const cx = 150, cy = 346, t = now(), S = 30;
    ctx.save(); U.rr(ctx, 24, 196, 400, 300, 16); ctx.clip(); for (let k = 1; k <= 7; k++) { ctx.strokeStyle = 'rgba(90,110,170,' + (0.5 - k * 0.05).toFixed(2) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, k * 28, 0, TAU); ctx.stroke(); } ctx.restore();
    circ(ctx, cx, cy, 13, CU, '#7a3d12', 2); circ(ctx, cx, cy, 4, '#fff');
    compass(ctx, cx + 2 * S, cy, 20, Math.PI / 2 + 0.06 * Math.sin(t * 2)); compass(ctx, cx + 6 * S, cy, 20, Math.PI / 2 + 0.1 * Math.sin(t * 1.6 + 1));
    U.text(ctx, '2 cm', cx + 2 * S, cy + 44, { size:14, color:INK, align:'center' }); U.text(ctx, '6 cm', cx + 6 * S, cy + 44, { size:14, color:INK, align:'center' });
    bar(ctx, 470, 450, 200, 60, 100, 'rgba(90,110,170,.8)', '2 cm'); bar(ctx, 590, 450, 200, cl(v, 0, 100), 100, VIO, '6 cm'); U.text(ctx, '60 µT', 470, 236, { size:15, color:INK, align:'center' });
    given(ctx, ['2 cm: 60 µT', 'B ∝ 1/r']); };
  // R3: two solenoids, A (300 turns, 2 A, given field) and B (600 turns, 3 A); field dots stream through each, B's speed follows the student's value
  const coil = (ctx, x, y, w, h, n, speed, col) => { ctx.fillStyle = 'rgba(200,215,235,.35)'; ctx.fillRect(x, y - h / 2, w, h); const t = now();
    ctx.save(); ctx.beginPath(); ctx.rect(x - 30, y - h / 2 + 6, w + 60, h - 12); ctx.clip(); for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) { const px = x - 30 + fr(k / 6 + t * speed + r * 0.13) * (w + 60); circ(ctx, px, y - h / 4 + r * h / 4, 3.5, col); } ctx.restore();
    for (let i = 0; i < n; i++) { const px = x + (i + 0.5) * w / n; ctx.strokeStyle = CU; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(px, y, 7, h / 2, 0, -Math.PI / 2, Math.PI / 2); ctx.stroke(); ctx.save(); ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.ellipse(px, y, 7, h / 2, 0, Math.PI / 2, Math.PI * 1.5); ctx.stroke(); ctx.restore(); } };
  const r3 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); coil(ctx, 90, 290, 240, 80, 8, 6 / 30, 'rgba(90,110,170,.9)'); coil(ctx, 90, 420, 240, 80, 16, cl(v, 0, 40) / 30, VIO);
    U.text(ctx, 'A', 56, 298, { size:24, color:INK }); U.text(ctx, 'B', 56, 428, { size:24, color:VIO });
    given(ctx, ['N = 300', 'I = 2 A', 'B = 6 mT'], 380, 290, 17); given(ctx, ['N = 600', 'I = 3 A', 'B = ?'], 380, 420, 17); };
  // R4: the end of a solenoid seen face-on: current dots run anticlockwise round the turns (given); no pole is marked
  const r4 = ctx => { panel(ctx, 24, 120, 476, 370); const cx = 262, cy = 300, t = now();
    for (let k = 0; k < 3; k++) { ctx.strokeStyle = k ? 'rgba(194,106,43,.45)' : CU; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(cx + k * 6, cy - k * 4, 120 - k * 4, 0, TAU); ctx.stroke(); }
    for (let k = 0; k < 8; k++) { const a = -(t * 0.6 + k / 8 * TAU); circ(ctx, cx + 120 * Math.cos(a), cy + 120 * Math.sin(a), 5, '#ffd54a', '#9c7a10', 1.5); }
    [0, 1, 2, 3].forEach(i => { const a = -i * Math.PI / 2 - 0.3, b = a - 0.35; arrow(ctx, cx + 146 * Math.cos(a), cy + 146 * Math.sin(a), cx + 146 * Math.cos(b), cy + 146 * Math.sin(b), ORG, 3); });
    U.text(ctx, 'I', cx + 160, cy - 100, { size:22, color:ORG }); circ(ctx, cx, cy, 30, 'rgba(90,110,170,.12)', 'rgba(90,110,170,.5)', 2); };
  // R5: a loudspeaker: the coil sits in the magnet's gap and the cone hums; the student's force is an arrow on the coil
  const r5 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const cx = 250, cy = 346, t = now(), d = 3 * Math.sin(t * 8);
    ctx.fillStyle = '#5d6475'; ctx.fillRect(cx - 120, cy - 70, 60, 140); ctx.fillStyle = '#7f8a9e'; ctx.fillRect(cx - 60, cy - 70, 40, 30); ctx.fillRect(cx - 60, cy + 40, 40, 30); ctx.fillRect(cx - 60, cy - 18, 30, 36);
    magnet(ctx, cx - 116, cy - 30, 52, 60, 'N'); ctx.fillStyle = CU; ctx.fillRect(cx - 28 + d, cy - 36, 10, 72);
    ctx.fillStyle = '#d8cfbf'; ctx.beginPath(); ctx.moveTo(cx - 18 + d, cy - 36); ctx.lineTo(cx + 120 + d * 1.3, cy - 120); ctx.lineTo(cx + 120 + d * 1.3, cy + 120); ctx.lineTo(cx - 18 + d, cy + 36); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#9a8f7a'; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k < 3; k++) { const f = fr(t / 1.5 + k / 3); ctx.save(); ctx.globalAlpha = 0.5 * (1 - f); ctx.strokeStyle = BLU; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx + 140, cy, 20 + 160 * f, -0.6, 0.6); ctx.stroke(); ctx.restore(); }
    const L = cl(v, 0, 5) * 40; if (L > 3) arrow(ctx, cx - 23 + d, cy, cx - 23 + d + L, cy, VIO, 5);
    given(ctx, ['B = 0.8 T', 'I = 0.5 A', 'L = 5 m', 'F = BIL']); };
  // R6: N pole left, S pole right, field lines with arrows; a wire with current into the page sits between them, trembling slightly
  const r6 = ctx => { panel(ctx, 24, 120, 476, 370); const t = now(); magnet(ctx, 50, 210, 70, 200, 'N'); magnet(ctx, 404, 210, 70, 200, 'S');
    for (let k = 0; k < 5; k++) { const y = 240 + k * 35; line(ctx, 124, y, 400, y, 'rgba(90,110,170,.55)', 2); const x = 124 + fr(t / 3 + k * 0.17) * 270; arrow(ctx, x - 12, y, x + 8, y, 'rgba(90,110,170,.85)', 2); }
    const wx = 262 + 1.2 * Math.sin(t * 7), wy = 310 + 1.2 * Math.cos(t * 6); circ(ctx, wx, wy, 26, CU, '#7a3d12', 3); line(ctx, wx - 14, wy - 14, wx + 14, wy + 14, '#fff', 4); line(ctx, wx - 14, wy + 14, wx + 14, wy - 14, '#fff', 4);
    U.text(ctx, 'I', wx + 34, wy - 22, { size:22, color:ORG }); arrow(ctx, 150, 450, 370, 450, 'rgba(90,110,170,.9)', 3); U.text(ctx, 'B', 260, 476, { size:20, color:'rgba(70,90,150,1)', align:'center' }); };
  // R7: a simple DC motor: magnets, a coil turning at a steady (neutral) rate, split ring and brushes, a cell
  const r7 = ctx => { panel(ctx, 24, 120, 476, 370); const t = now(), a = t * 1.6, cx = 262, cy = 280, W = 110, Hh = 70, c = Math.cos(a);
    magnet(ctx, 50, 200, 60, 160, 'N'); magnet(ctx, 414, 200, 60, 160, 'S');
    const p = (x, z) => [cx + x * c, cy - z]; const q = [p(-W / 2, Hh / 2), p(W / 2, Hh / 2), p(W / 2, -Hh / 2), p(-W / 2, -Hh / 2)];
    ctx.strokeStyle = CU; ctx.lineWidth = 6; ctx.beginPath(); q.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.stroke();
    line(ctx, cx, cy + Hh / 2, cx, cy + 92, '#7f8a9e', 4); const sr = 16; ctx.fillStyle = '#d4b04a'; ctx.beginPath(); ctx.arc(cx, cy + 108, sr, Math.PI / 2 + 0.2, Math.PI * 1.5 - 0.2); ctx.fill(); ctx.beginPath(); ctx.arc(cx, cy + 108, sr, -Math.PI / 2 + 0.2, Math.PI / 2 - 0.2); ctx.fill();
    ctx.fillStyle = '#3b3f4c'; ctx.fillRect(cx - sr - 14, cy + 100, 12, 16); ctx.fillRect(cx + sr + 2, cy + 100, 12, 16); line(ctx, cx - sr - 14, cy + 108, 150, cy + 108, INK, 2); line(ctx, cx + sr + 14, cy + 108, 374, cy + 108, INK, 2);
    line(ctx, 150, cy + 108, 150, 440, INK, 2); line(ctx, 374, cy + 108, 374, 440, INK, 2); line(ctx, 150, 440, 240, 440, INK, 2); line(ctx, 284, 440, 374, 440, INK, 2);
    line(ctx, 240, 424, 240, 456, INK, 3); line(ctx, 252, 432, 252, 448, INK, 5); line(ctx, 272, 424, 272, 456, INK, 3); line(ctx, 284, 432, 284, 448, INK, 5); };
  // R8: a kitchen circuit: mains, a fuse, a toaster and a mixer in parallel; current dots flow at a steady (neutral) pace; the student's current on an ammeter dial
  const r8 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const t = now(), y1 = 250, y2 = 440;
    line(ctx, 80, y1, 420, y1, RED, 4); line(ctx, 80, y2, 420, y2, BLU, 4); ctx.fillStyle = '#3b3f4c'; U.rr(ctx, 44, y1 - 20, 50, y2 - y1 + 40, 10); ctx.fill(); U.text(ctx, '~', 69, (y1 + y2) / 2 + 8, { size:30, color:'#fff', align:'center' });
    ctx.fillStyle = '#fff'; U.rr(ctx, 130, y1 - 14, 56, 28, 8); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); line(ctx, 138, y1, 178, y1, INK, 2);
    [[260, 'toaster'], [380, 'mixer']].forEach(([x, k]) => { line(ctx, x, y1, x, 300, RED, 3); line(ctx, x, 390, x, y2, BLU, 3); ctx.fillStyle = '#e8ecf2'; U.rr(ctx, x - 42, 300, 84, 90, 12); ctx.fill(); ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 2; ctx.stroke();
      if (k === 'toaster') { ctx.fillStyle = '#c9a05a'; ctx.fillRect(x - 24, 312, 18, 22); ctx.fillRect(x + 6, 312, 18, 22); ctx.fillStyle = '#7f8a9e'; ctx.fillRect(x - 34, 340, 68, 40); }
      else { ctx.fillStyle = '#9cc7e6'; ctx.beginPath(); ctx.moveTo(x - 22, 310); ctx.lineTo(x + 22, 310); ctx.lineTo(x + 16, 360); ctx.lineTo(x - 16, 360); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#5d6475'; ctx.fillRect(x - 24, 360, 48, 24);
        ctx.save(); ctx.translate(x, 340); ctx.rotate(t * 4); line(ctx, -12, 0, 12, 0, '#fff', 3); ctx.restore(); } });
    for (let k = 0; k < 8; k++) { const s = fr(t / 4 + k / 8), x = 100 + s * 310; circ(ctx, x, y1, 4, '#ffd54a', '#9c7a10', 1); circ(ctx, 410 - s * 310, y2, 4, '#ffd54a', '#9c7a10', 1); }
    dial(ctx, 590, 350, 92, v, 20, 4, 'A'); given(ctx, ['220 V', '1100 W', '660 W', 'I = P ÷ V']); };

  /* ================= H206 · Magnetic Effect of Current ================= */
  G('elec')('H206', 'p10magnet', '🧲', 'Magnetic Effect of Current', 'Magnetic Effect of Current: Right-Hand Thumb Rule, Solenoids, F = BIL and Fleming\'s Left-Hand Rule',
    'An electric current makes a magnetic field around it. Round a straight wire the field lines are circles centred on the wire. The field is strongest close to the wire and gets weaker farther away. A coil of many turns wound like a spring is a <b>solenoid</b>; inside it the field is strong and nearly uniform, and it behaves like a bar magnet. To find the direction round a wire, use the <b>right-hand thumb rule</b>: thumb along the current, fingers curl the way of the field. The field of a solenoid grows with the number of turns and with the current. A current-carrying wire in a magnetic field feels a force <b>F = BIL</b> when it is at right angles to the field, and its direction is given by <b>Fleming\'s left-hand rule</b> (First finger: Field, seCond finger: Current, thuMb: Motion). A DC motor uses this force to turn a coil, with a split ring to keep it turning the same way. At home, appliances are connected in parallel, a fuse protects the circuit and the earth wire keeps metal cases safe.',
    'B ∝ I ÷ r (straight wire)      B ∝ N × I (solenoid of fixed length)      F = B I L      I = P ÷ V',
    'When one quantity is doubled or tripled, the field or force changes by the same factor. For a wire, three times as far means one third of the field.',
    'Wind about 50 turns of insulated wire round an iron nail and connect it briefly to a 1.5 V cell. Count how many paper clips it lifts, then add 50 more turns and count again.',
    [ chp('Field round a wire', 'A long straight wire stands upright and carries a current <b>upward</b>. Looking down on the card from above, which way do the magnetic field lines go round the wire?',
        ['Anticlockwise', 'Clockwise', 'Straight up, along the wire', 'Outward, away from the wire'], 1,
        'Right-hand thumb rule: point your right thumb up along the current. Your fingers curl anticlockwise when seen from above, so the field lines go anticlockwise.', r1),
      pic('Farther from the wire', 'A compass <b>2 cm</b> from a straight wire feels a field of <b>60 µT</b>. The field of a straight wire is inversely proportional to the distance. What is the field <b>6 cm</b> from the wire?', 20, [0, 100, 1, 'field at 6 cm (µT)'],
        '6 cm is 3 times as far as 2 cm, so the field is 3 times weaker: 60 ÷ 3 = 20 µT.', r2),
      pic('Stronger solenoid', 'Solenoid A has <b>300</b> turns and carries <b>2 A</b>; its field inside is <b>6 mT</b>. Solenoid B has the same length but <b>600</b> turns and carries <b>3 A</b>. The field is proportional to turns × current. What is the field inside B?', 18, [0, 40, 1, 'field inside solenoid B (mT)'],
        'Turns × current: A has 300 × 2 = 600, B has 600 × 3 = 1800, which is 3 times as much. Field in B = 6 × 3 = 18 mT.', r3),
      chp('Which pole?', 'You look straight at one end of a solenoid. The current flows <b>anticlockwise</b> round the turns, as the arrows show. Which pole is this end?',
        ['North pole', 'South pole', 'No pole: the field stays inside', 'Both poles at the same end'], 1,
        'Clock rule: seen from an end, an anticlockwise current makes that end a north pole, and a clockwise current makes it a south pole. The right-hand grip rule gives the same answer.', r4),
      pic('Loudspeaker push', 'In a loudspeaker, <b>5 m</b> of the coil\'s wire sits in a magnetic field of <b>0.8 T</b>, at right angles to it. The current is <b>0.5 A</b>. Use <b>F = BIL</b>. What force pushes the coil?', 2, [0, 5, 0.1, 'force on the speaker coil (N)'],
        'F = B × I × L = 0.8 × 0.5 × 5 = 2 N. As the current changes back and forth, this force pushes the cone in and out and makes sound.', r5),
      chp('Fleming\'s left hand', 'The magnetic field points from the N pole on the left to the S pole on the right. The wire between them carries a current <b>into</b> the page. Which way is the force on the wire?',
        ['Downward', 'Upward', 'To the left, towards N', 'To the right, towards S'], 1,
        'Left hand: First finger along the field (to the right), seCond finger along the current (into the page). The thuMb then points down, so the wire is pushed downward.', r6),
      chp('Faster motor', 'A small DC motor spins a toy fan. Which change makes it spin <b>faster</b>?',
        ['More current or a stronger magnet', 'Connecting the cell the other way', 'Using fewer turns in the coil', 'Making the coil from plastic thread'], 1,
        'The turning force on each side of the coil is F = BIL, so a larger current or a stronger field gives a bigger push. Reversing the cell only reverses the direction of spin.', r7),
      pic('Kitchen circuit', 'A kitchen circuit runs at <b>220 V</b>. A <b>1100 W</b> toaster and a <b>660 W</b> mixer are switched on together, connected in parallel. Use <b>I = P ÷ V</b>. What total current flows from the mains?', 8, [0, 20, 0.5, 'kitchen current (A)'],
        'Toaster: 1100 ÷ 220 = 5 A. Mixer: 660 ÷ 220 = 3 A. Total = 5 + 3 = 8 A, so a 10 A fuse would protect this circuit; the earth wire keeps their metal bodies safe.', r8) ]);
})();
