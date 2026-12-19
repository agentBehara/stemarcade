/* ================= MIDDLE SCHOOL · Physical science · Grade 6 chapter: Types of Motion (syllabus topic H202) =================
   The Grade 6 motion chapter as NCERT and NGSS teach it: straight-line, circular, rotational and periodic motion,
   measuring with standard units, measuring time with something that repeats, and average speed = distance ÷ time.
   Eight rounds: a rolling ball (two motions at once), handspans as a unit, a bench in metres, which motion is not periodic,
   a pendulum's time for one swing, turns of a merry-go-round, a runner's average speed, and a ride to school with a stop.
   Animated: the ball rolls and spins, a span hops along the bench, a stopwatch hand sweeps, the pendulum swings with the
   student's period, the merry-go-round turns at its given rate, a runner laps the track and a cyclist rides, waits and rides.
   Nothing stops or changes colour at the right value; every picture is complete at time 0. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Middle School Science · Grade 6 · Motion';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const panel = (ctx, x, y, w, h, fill = '#f6f9ff') => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = '#9fb3cf'; ctx.lineWidth = 2; ctx.stroke(); };
  // the given numbers as pills in the free space above the picture (left of the value badge)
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
  const BENCH = '#b9844a', WOOD = '#8a5a2b';
  const bench = (ctx, x, y, w) => { ctx.fillStyle = BENCH; U.rr(ctx, x, y, w, 16, 5); ctx.fill(); ctx.fillStyle = WOOD; ctx.fillRect(x + 14, y + 16, 12, 60); ctx.fillRect(x + w - 26, y + 16, 12, 60); };
  // one handspan: an arch from thumb tip to little-finger tip, with a small hand at its top
  const span = (ctx, x0, x1, y, col, lift = 0) => { const m = (x0 + x1) / 2, h = (x1 - x0) * 0.42 + lift; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.quadraticCurveTo(m, y - h * 2, x1, y); ctx.stroke(); circ(ctx, m, y - h, 9, col); ctx.lineCap = 'butt'; };
  // a stopwatch with a hand sweeping once every `per` seconds
  const stopwatch = (ctx, x, y, r, per) => { circ(ctx, x, y - r - 10, 8, '#7f8a9e'); ctx.fillStyle = '#7f8a9e'; ctx.fillRect(x - 5, y - r - 6, 10, 10);
    circ(ctx, x, y, r, '#fff', '#5d6475', 5); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; line(ctx, x + (r - 6) * Math.sin(a), y - (r - 6) * Math.cos(a), x + (r - (i % 3 ? 12 : 18)) * Math.sin(a), y - (r - (i % 3 ? 12 : 18)) * Math.cos(a), SOFT, i % 3 ? 2 : 3); }
    const a = TAU * fr(now() / per + 0.08); line(ctx, x, y, x + (r - 16) * Math.sin(a), y - (r - 16) * Math.cos(a), RED, 3); circ(ctx, x, y, 5, RED); };
  // a round dial for a speed, 0 … max, with the student's value as the needle
  const dial = (ctx, x, y, r, v, max, step) => { circ(ctx, x, y, r, '#fff', '#7f8a9e', 3); const A0 = Math.PI * 0.8, A1 = Math.PI * 2.2, ang = s => A0 + (A1 - A0) * s / max;
    ctx.strokeStyle = '#e3dcf7'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(x, y, r - 14, A0, A1); ctx.stroke();
    for (let s = 0; s <= max + 1e-9; s += step) { const a = ang(s); line(ctx, x + (r - 8) * Math.cos(a), y + (r - 8) * Math.sin(a), x + (r - 20) * Math.cos(a), y + (r - 20) * Math.sin(a), SOFT, 2);
      U.text(ctx, fmt(s), x + (r - 34) * Math.cos(a), y + (r - 34) * Math.sin(a) + 5, { size:13, color:SOFT, align:'center' }); }
    const a = ang(cl(v, 0, max)); line(ctx, x, y, x + (r - 22) * Math.cos(a), y + (r - 22) * Math.sin(a), VIO, 4); circ(ctx, x, y, 7, VIO); U.text(ctx, 'm/s', x, y + r * 0.55, { size:14, color:SOFT, align:'center' }); };
  // a simple runner / rider marker: a coloured dot with a short dotted trail behind it along a path function p(s), s in 0…1
  const mover = (ctx, p, s, col, n = 7, gap = 0.012) => { for (let k = n; k >= 1; k--) { const [a, b] = p(fr(s - k * gap)); circ(ctx, a, b, 3, 'rgba(60,60,90,' + (0.5 - k * 0.06).toFixed(2) + ')'); } const [a, b] = p(fr(s)); circ(ctx, a, b, 11, col, '#fff', 3); };

  /* ---- round pictures ---- */
  // R1: a ball rolls along a straight floor; its centre leaves a straight dotted path, a red spot on its rim turns with it
  const r1 = ctx => { panel(ctx, 24, 120, 476, 370); const y = 400, R = 42, x0 = 80, x1 = 444, s = fr(now() / 7 + 0.25), x = x0 + (x1 - x0) * s, fade = Math.min(1, s / 0.06, (1 - s) / 0.06);
    ctx.fillStyle = '#d9e3ee'; ctx.fillRect(26, y + R, 472, 46); line(ctx, 26, y + R, 498, y + R, '#7f8a9e', 3);
    ctx.save(); ctx.setLineDash([6, 8]); line(ctx, x0, y, x, y, 'rgba(58,47,176,.55)', 3); ctx.restore();
    ctx.save(); ctx.globalAlpha = fade; const a = (x - x0) / R; circ(ctx, x, y, R, '#f7c948', '#b8860b', 3);
    for (let k = 0; k < 2; k++) { const b = a + k * Math.PI / 2; line(ctx, x - R * Math.cos(b), y - R * Math.sin(b), x + R * Math.cos(b), y + R * Math.sin(b), 'rgba(140,90,10,.55)', 2); }
    circ(ctx, x + (R - 8) * Math.cos(a - Math.PI / 2), y + (R - 8) * Math.sin(a - Math.PI / 2), 7, RED); arrow(ctx, x + R + 6, y - R - 12, x + R + 56, y - R - 12, ORG, 3); ctx.restore(); };
  // R2: a bench with a hand-span hopping along it (a neutral step size); two counts in pills
  const r2 = ctx => { panel(ctx, 24, 120, 476, 370); const x0 = 70, x1 = 450; bench(ctx, x0, 330, x1 - x0); const n = 9, w = (x1 - x0) / n, k = now() / 0.9 + 3, i = Math.floor(k) % n, f = fr(k);
    for (let j = 0; j < i; j++) line(ctx, x0 + (j + 1) * w, 322, x0 + (j + 1) * w, 336, 'rgba(58,47,176,.5)', 2);
    const e = f < 0.6 ? 0 : (f - 0.6) / 0.4; span(ctx, x0 + i * w + e * w, x0 + (i + 1) * w + e * w * (f > 0.8 ? 1 : 0.4), 330, VIO, 10 * Math.sin(Math.PI * e));
    given(ctx, ['✋ × 8', '✋ × 10'], 120, 200, 24); };
  // R3: the bench is 8 spans long (spans drawn, one lifts in turn); below, the student's length on a metre tape (its own scale)
  const r3 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const bx = 330, bw = 320, w = bw / 8; bench(ctx, bx, 300, bw); const k = Math.floor(now() / 0.8) % 8;
    for (let j = 0; j < 8; j++) span(ctx, bx + j * w + 3, bx + (j + 1) * w - 3, 300, j === k ? VIO : 'rgba(123,92,255,.45)', j === k ? 8 + 6 * Math.sin(Math.PI * fr(now() / 0.8)) : 0);
    const X = m => 60 + m * 200, y = 440; ctx.fillStyle = '#fff6cf'; ctx.fillRect(X(0), y - 16, 600, 32); ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 2; ctx.strokeRect(X(0), y - 16, 600, 32);
    for (let m = 0; m <= 30; m++) line(ctx, X(m / 10), y - 16, X(m / 10), y - (m % 5 ? 8 : 2), '#8a6d00', m % 5 ? 1.5 : 2.5);
    for (let m = 0; m <= 3; m++) U.text(ctx, m + ' m', X(m), y + 34, { size:14, color:'#5a4a00', align:'center' });
    const L = cl(v, 0, 3) * 200; if (L > 1) { ctx.fillStyle = 'rgba(123,92,255,.35)'; ctx.fillRect(X(0), y - 14, L, 28); line(ctx, X(0) + L, y - 26, X(0) + L, y + 18, VIO, 4);
      const sh = fr(now() / 2.5); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(X(0) + L * sh, y - 14, 4, 28); }
    given(ctx, ['✋ = 20 cm', '✋ × 8', '1 m = 100 cm']); };
  // R4: a stopwatch and a dot that hops to the next tick after equal times (the idea of "repeats")
  const r4 = ctx => { panel(ctx, 24, 120, 476, 370); stopwatch(ctx, 150, 310, 92, 6); const x0 = 280, x1 = 470, y = 310, k = now() / 1.2, i = Math.floor(k) % 4, f = fr(k);
    line(ctx, x0, y, x1, y, SOFT, 3); for (let j = 0; j < 5; j++) line(ctx, x0 + j * (x1 - x0) / 4, y - 10, x0 + j * (x1 - x0) / 4, y + 10, SOFT, 3);
    const e = f < 0.5 ? 0 : (f - 0.5) / 0.5, xd = x0 + (i + e) * (x1 - x0) / 4; circ(ctx, xd, y - 22 - 30 * Math.sin(Math.PI * e), 9, ORG); };
  // R5: a pendulum swinging with the student's period (any value swings, the given 40 s is not acted out); a stopwatch beside it
  const PH = { t:0, p:0 };
  const r5 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const t = now(), P = cl(v, 0.6, 5); let dt = t - PH.t; if (dt < 0 || dt > 0.2) dt = 0; PH.t = t; PH.p += dt / P;
    const px = 300, py = 214, L = 230, a = 0.42 * Math.cos(TAU * PH.p), bx = px + L * Math.sin(a), by = py + L * Math.cos(a);
    ctx.fillStyle = '#5d6475'; ctx.fillRect(px - 80, py - 8, 160, 10); ctx.save(); ctx.setLineDash([4, 7]); ctx.strokeStyle = 'rgba(93,100,117,.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px, py, L, Math.PI / 2 - 0.44, Math.PI / 2 + 0.44); ctx.stroke(); ctx.restore();
    line(ctx, px, py, bx, by, INK, 2); circ(ctx, bx, by, 18, ORG, '#a04a00', 2); stopwatch(ctx, 560, 360, 80, 60); given(ctx, ['× 20', '40 s']); };
  // R6: a merry-go-round seen from above, turning at its given rate (one turn every 15 s); the student's count as a tally of seats
  const SEATC = [RED, ORG, '#e2b13c', GRN, BLU, VIO];
  const r6 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const cx = 230, cy = 346, R = 122, a0 = TAU * now() / 15;
    circ(ctx, cx, cy, R + 8, '#e8e1d0', '#a08a5a', 3); circ(ctx, cx, cy, R - 30, '#f4efe2', '#c4b28a', 2);
    for (let i = 0; i < 6; i++) { const a = a0 + i * TAU / 6; line(ctx, cx, cy, cx + (R - 6) * Math.cos(a), cy + (R - 6) * Math.sin(a), '#c4b28a', 3); circ(ctx, cx + (R - 18) * Math.cos(a), cy + (R - 18) * Math.sin(a), 15, SEATC[i], '#fff', 3); }
    circ(ctx, cx, cy, 16, '#7f8a9e'); ctx.save(); ctx.strokeStyle = ORG; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, R + 24, a0 - 0.9, a0 - 0.1); ctx.stroke(); ctx.restore();
    arrow(ctx, cx + (R + 24) * Math.cos(a0 - 0.2), cy + (R + 24) * Math.sin(a0 - 0.2), cx + (R + 24) * Math.cos(a0 - 0.05), cy + (R + 24) * Math.sin(a0 - 0.05), ORG, 3);
    const n = Math.round(cl(v, 0, 30)); for (let i = 0; i < 30; i++) { const x = 430 + (i % 6) * 40, y = 250 + Math.floor(i / 6) * 46; circ(ctx, x, y, 14, i < n ? VIO : '#fff', i < n ? VIO : '#cfc6e6', 2); if (i < n) U.text(ctx, '↻', x, y + 6, { size:16, color:'#fff', align:'center' }); }
    given(ctx, ['↻ = 15 s', '3 min', '1 min = 60 s']); };
  // R7: a runner laps an oval track (a neutral pace); the student's average speed on a dial
  const track = s => { const a = -Math.PI / 2 + TAU * s; return [280 + 210 * Math.cos(a), 350 + 100 * Math.sin(a)]; };
  const r7 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); ctx.strokeStyle = '#d07a4a'; ctx.lineWidth = 30; ctx.beginPath(); ctx.ellipse(280, 350, 210, 100, 0, 0, TAU); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(280, 350, 210, 100, 0, 0, TAU); ctx.stroke(); ctx.fillStyle = '#7cc46a'; ctx.beginPath(); ctx.ellipse(280, 350, 190, 82, 0, 0, TAU); ctx.fill();
    line(ctx, 280, 236, 280, 264, '#fff', 4); mover(ctx, track, now() / 9 + 0.12, BLU); dial(ctx, 595, 352, 92, v, 12, 2); given(ctx, ['400 m', '80 s']); };
  // R8: home → crossing → school on a straight road; the rider rides 2 parts, waits 1 part, rides 1 part (the given times, scaled); a dial for the answer
  const ride = u => u < 0.5 ? 400 * u / 0.5 : u < 0.75 ? 400 : 400 + 200 * (u - 0.75) / 0.25;   // metres from home at loop fraction u
  const house = (ctx, x, y, col) => { ctx.fillStyle = col; ctx.fillRect(x - 22, y - 30, 44, 30); ctx.beginPath(); ctx.moveTo(x - 28, y - 30); ctx.lineTo(x, y - 54); ctx.lineTo(x + 28, y - 30); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(x - 6, y - 18, 12, 18); };
  const r8 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const X = m => 70 + m * 0.65, y = 420, u = fr(now() / 9 + 0.1), d = ride(u);
    ctx.fillStyle = '#9aa3b2'; ctx.fillRect(40, y - 14, 440, 28); ctx.save(); ctx.setLineDash([14, 12]); line(ctx, 40, y, 480, y, '#fff', 2); ctx.restore();
    house(ctx, X(0), y - 18, '#c0392b'); house(ctx, X(600), y - 18, BLU); ctx.fillStyle = '#e2b13c'; ctx.fillRect(X(600) - 4, y - 92, 8, 30);
    for (let k = 0; k < 5; k++) ctx.fillRect(X(400) - 26 + k * 12, y - 14, 7, 28);
    const red = u >= 0.5 && u < 0.75; ctx.fillStyle = '#3b3f4c'; ctx.fillRect(X(400) + 30, y - 110, 6, 92); U.rr(ctx, X(400) + 22, y - 152, 22, 46, 6); ctx.fill();
    circ(ctx, X(400) + 33, y - 140, 7, red ? RED : '#5b2a2a'); circ(ctx, X(400) + 33, y - 118, 7, red ? '#1f4d2a' : GRN);
    const bx = X(d), by = y - 4, wa = d / 12; [bx - 14, bx + 14].forEach(wx => { circ(ctx, wx, by - 10, 10, null, INK, 2.5); line(ctx, wx, by - 10, wx + 9 * Math.cos(wa), by - 10 + 9 * Math.sin(wa), SOFT, 1.5); });
    line(ctx, bx - 14, by - 10, bx, by - 26, ORG, 3); line(ctx, bx, by - 26, bx + 14, by - 10, ORG, 3); circ(ctx, bx - 2, by - 46, 7, '#a8714a'); line(ctx, bx - 2, by - 40, bx - 4, by - 26, ORG, 4);
    dial(ctx, 595, 352, 92, v, 8, 1); given(ctx, ['600 m', '2 min + 1 min + 1 min']); };

  /* ================= H202 · Types of Motion ================= */
  G('ms-phys')('H202', 'p6motion', '🎠', 'Types of Motion', 'Types of Motion: Straight-line, Circular, Rotational and Periodic; Average Speed = Distance ÷ Time',
    'Things move in different ways. In straight-line motion an object moves along a straight path, and in circular motion it moves along a circle. In rotational motion an object spins about an axis through itself, like a top. A motion that repeats itself after equal intervals of time is called periodic. One object can have two kinds of motion at the same time. To measure fairly, everyone must use the same <b>standard units</b>: the metre (1 m = 100 cm) for length and the second for time. Something that repeats at a steady rate, like a pendulum, can be used to measure time. <b>Average speed = total distance ÷ total time</b>, and the total time includes any stops.',
    'average speed = total distance ÷ total time      1 m = 100 cm      1 min = 60 s      time for one swing = total time ÷ number of swings      number of turns = total time ÷ time for one turn',
    'Change minutes to seconds and centimetres to metres before you divide. Count every stop in the total time.',
    'Tie a small stone to a thread and let it swing. Time 10 full swings and divide by 10. Then make the thread shorter and try again.',
    [ chp('Two motions at once', 'A ball rolls along a straight, flat floor. Its centre moves along a straight line. A spot painted on the ball keeps turning round the centre. Which <b>two</b> types of motion does the ball have?',
        ['Circular motion and periodic motion', 'Straight-line motion and rotation', 'Only circular motion, like a wheel', 'Only periodic motion, like a swing'], 2,
        'The centre moves along a straight line (straight-line motion), and the ball spins about its own centre (rotational motion). Both happen together.', r1),
      chp('Handspans', 'Ravi and Meena measure the same bench with their handspans. Ravi counts <b>8</b> spans. Meena counts <b>10</b> spans. Why are their counts different?',
        ['Meena\'s handspan is shorter than Ravi\'s', 'Meena\'s handspan is longer than Ravi\'s', 'The bench grew longer when Meena measured', 'All handspans are exactly the same length'], 1,
        'The bench has one length. Meena needs more spans (10 instead of 8), so each of her spans must be shorter. Handspans differ from person to person, so we need a standard unit.', r2),
      pic('Bench in metres', 'Ravi\'s handspan is <b>20 cm</b>. The bench is <b>8</b> of his spans long. Use <b>1 m = 100 cm</b>. How long is the bench in metres?', 1.6, [0, 3, 0.1, 'bench length (m)'],
        '8 × 20 cm = 160 cm, and 160 ÷ 100 = 1.6 m.', r3),
      chp('Not periodic', 'A periodic motion repeats itself after equal intervals of time. Which of these is <b>not</b> a periodic motion?',
        ['A ball rolling once down a hill', 'The hands of a clock going round', 'A child going to and fro on a swing', 'The beating of your heart at rest'], 1,
        'A clock hand, a swing and a resting heart all repeat after equal times. A ball rolling once down a hill does not come back to repeat its motion, so it is not periodic.', r4),
      pic('Time for one swing', 'A pendulum makes <b>20</b> full swings (to and fro) in <b>40 s</b>. How long does <b>one</b> full swing take?', 2, [0, 5, 0.1, 'time for one swing (s)'],
        'Time for one swing = 40 s ÷ 20 = 2 s. Each swing takes the same time, so a pendulum can be used as a clock.', r5),
      pic('Merry-go-round', 'A merry-go-round makes <b>one</b> turn every <b>15 s</b>. How many turns does it make in <b>3 minutes</b>?', 12, [0, 30, 1, 'turns in 3 minutes'],
        '3 minutes = 3 × 60 = 180 s. Number of turns = 180 ÷ 15 = 12.', r6),
      pic('Average speed', 'Asha runs once round a <b>400 m</b> track in <b>80 s</b>. What is her average speed in metres per second?', 5, [0, 12, 0.5, 'runner\'s average speed (m/s)'],
        'Average speed = distance ÷ time = 400 m ÷ 80 s = 5 m/s.', r7),
      pic('Ride to school', 'Sam cycles <b>600 m</b> to school. He rides for <b>2 minutes</b>, waits <b>1 minute</b> at a crossing, then rides <b>1 minute</b> more. What is his average speed in m/s?', 2.5, [0, 8, 0.5, 'Sam\'s average speed (m/s)'],
        'Total time = 2 + 1 + 1 = 4 minutes = 4 × 60 = 240 s, and the wait counts too. Average speed = 600 ÷ 240 = 2.5 m/s.', r8) ]);
})();
