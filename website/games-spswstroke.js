/* ================= REAL WORLD · Sports · Swimming · Stroke Rate × Distance (syllabus topic H188) =================
   A side view of a swimmer at the surface: arms turning at the stroke rate, the lane rope with a marker every
   distance-per-stroke sliding past, a stroke counter and a pace clock.
   Eight rounds: speed = stroke rate × distance per stroke, m/min to m/s, strokes for a distance, what tiredness does,
   the tired swimmer's speed, the stroke rate needed to hold a speed, an efficiency score (strokes + seconds per length)
   and what lowers that score. Fictional swimmers and pools only. Placed in Real World → Sports. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Sports · Swimming';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, NAVY = '#26324d', SKIN = '#d9a77c', WTOP = '#8fd0f2', WBOT = '#3f8fc8';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const data = (ctx, s, y = 142) => txt(ctx, s, 34, y, VIO, 19);
  // smooth running totals for motion whose rate follows the slider (no jumps while the slider glides)
  const INT = {};
  const integ = (key, rate) => { const t = now(), s = INT[key] || (INT[key] = { t, a:0 }), dt = t - s.t; s.t = t; if (dt > 0 && dt < 0.5) s.a += dt * rate; return s.a; };

  /* ---- water seen from the side: surface at ys, from x0 to x1, down to yb ---- */
  const water = (ctx, x0, x1, ys, yb) => { const t = now(), g = ctx.createLinearGradient(0, ys, 0, yb); g.addColorStop(0, WTOP); g.addColorStop(1, WBOT);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0, yb); for (let x = x0; x <= x1; x += 10) ctx.lineTo(x, ys + 2.5 * Math.sin(x * 0.045 - t * 2)); ctx.lineTo(x1, yb); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d8dee8'; ctx.fillRect(x0, yb, x1 - x0, 10); };
  // the lane rope along the surface: small floats every 0.5 m and a yellow marker every `dps` metres; `off` metres slid past
  const rope = (ctx, x0, x1, ys, pxm, off, dps) => { ctx.save(); ctx.beginPath(); ctx.rect(x0, ys - 30, x1 - x0, 50); ctx.clip();
    line(ctx, x0, ys - 6, x1, ys - 6, '#5b6478', 1.5); const sp = 0.5 * pxm, o = ((off * pxm) % sp + sp) % sp;
    for (let x = x0 - o; x < x1 + sp; x += sp) circ(ctx, x, ys - 6, 4.5, ((x + o - x0) / sp | 0) % 2 ? '#f6f7fb' : '#3d78c9');
    if (dps) { const D = dps * pxm, od = ((off * pxm) % D + D) % D; for (let x = x0 - od; x < x1 + D; x += D) { ctx.fillStyle = '#f2c14e'; U.rr(ctx, x - 4, ys - 26, 8, 22, 3); ctx.fill(); ctx.strokeStyle = '#a3802a'; ctx.lineWidth = 1.5; ctx.stroke(); } }
    ctx.restore(); };
  // a swimmer seen from the side at the surface ys, facing right; ang: arm angle (rad), kick: leg phase
  const swimmer = (ctx, x, ys, ang, kick, cap = ORG, sc = 1) => { ctx.save(); ctx.translate(x, ys); ctx.scale(sc, sc);
    const sx = 20, sy = 4, L = 34, arm = a => [sx + L * Math.cos(a), sy + L * Math.sin(a)];
    const far = arm(ang + Math.PI); line(ctx, sx, sy, far[0], far[1], '#b88a63', 6);
    const k = Math.sin(kick); line(ctx, -26, 6, -64, 4 + 6 * k, NAVY, 7); line(ctx, -26, 8, -64, 10 - 6 * k, '#3a4766', 7);
    ctx.fillStyle = NAVY; ctx.beginPath(); ctx.ellipse(-2, 6, 32, 9, 0, 0, TAU); ctx.fill();
    circ(ctx, 38, 3, 9, cap); ctx.fillStyle = SKIN; ctx.beginPath(); ctx.arc(42, 6, 5, 0, Math.PI); ctx.fill();
    const near = arm(ang); line(ctx, sx, sy, near[0], near[1], SKIN, 7); circ(ctx, near[0], near[1], 4, SKIN);
    ctx.restore(); };
  // bubbles trailing behind a swimmer that holds its place while the water slides past at `spx` px/s
  const bubbles = (ctx, x, ys, spx) => { const t = now(); for (let i = 0; i < 9; i++) { const p = ((t * (0.35 + spx / 260) + i * 0.137) % 1), bx = x - 70 - p * 170, by = ys + 14 + 10 * Math.sin(i * 2.1) - p * 8;
    circ(ctx, bx, by, 2.5 + (i % 3), null, 'rgba(255,255,255,' + (0.75 * (1 - p)).toFixed(2) + ')', 1.5); } };
  // a pace clock (real seconds) and a stroke counter
  const paceClock = (ctx, x, y, R) => { const a = -Math.PI / 2 + now() / 60 * TAU; circ(ctx, x, y, R, '#fff', NAVY, 4);
    for (let k = 0; k < 60; k += 5) { const b = -Math.PI / 2 + k / 60 * TAU, r0 = k % 15 ? R - 8 : R - 14; line(ctx, x + r0 * Math.cos(b), y + r0 * Math.sin(b), x + (R - 3) * Math.cos(b), y + (R - 3) * Math.sin(b), NAVY, 2); }
    if (R > 50) [0, 15, 30, 45].forEach(k => { const b = -Math.PI / 2 + k / 60 * TAU; txt(ctx, String(k), x + (R - 26) * Math.cos(b), y + (R - 26) * Math.sin(b) + 5, SOFT, 13, 'center'); });
    line(ctx, x, y, x + (R - 10) * Math.cos(a), y + (R - 10) * Math.sin(a), RED, 3); circ(ctx, x, y, 4, RED); };
  const counter = (ctx, x, y, n) => { ctx.fillStyle = '#1f2638'; U.rr(ctx, x - 52, y - 24, 104, 44, 10); ctx.fill(); txt(ctx, String(n), x, y + 10, '#ffd34d', 28, 'center'); txt(ctx, T('arm strokes'), x, y + 42, SOFT, 14, 'center'); };
  const dial = (ctx, x, y, R, v, full, marks) => { circ(ctx, x, y, R, '#fff', NAVY, 4); const a0 = -Math.PI / 2, a1 = a0 + Math.max(0, Math.min(full, v)) / full * TAU;
    ctx.fillStyle = 'rgba(123,92,255,.22)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 4, a0, a1); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 24; k++) { const b = a0 + k / 24 * TAU, r0 = k % 6 ? R - 8 : R - 14; line(ctx, x + r0 * Math.cos(b), y + r0 * Math.sin(b), x + (R - 3) * Math.cos(b), y + (R - 3) * Math.sin(b), NAVY, 2); }
    marks.forEach((m, i) => { const b = a0 + i / marks.length * TAU; txt(ctx, String(m), x + (R - 28) * Math.cos(b), y + (R - 28) * Math.sin(b) + 5, SOFT, 14, 'center'); });
    line(ctx, x, y, x + (R - 16) * Math.cos(a1), y + (R - 16) * Math.sin(a1), VIO, 4); circ(ctx, x, y, 5, VIO); };

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size:s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- the main side view: water x 30–660, surface y 250, floor y 430; 30 px per metre ---- */
  const X0 = 30, X1 = 660, YS = 250, YB = 430, PXM = 30, SX = 330;
  // a swimmer holding its place while the water slides past; rate in strokes/min, dps in m (marker spacing, 0 = none), speed in m/min
  // (one stroke = one arm pull, so the arms turn half a circle per stroke)
  const scene = (ctx, rate, dps, mpm, key) => { const t = now(), strokes = key ? integ(key + 's', rate / 60) : t * rate / 60, off = key ? integ(key + 'd', mpm / 60) : t * mpm / 60;
    water(ctx, X0, X1, YS, YB); rope(ctx, X0, X1, YS, PXM, off, dps); bubbles(ctx, SX, YS, mpm / 60 * PXM);
    swimmer(ctx, SX, YS, -Math.PI / 2 + strokes * Math.PI, t * 9); return Math.floor(strokes + 1e-9); };
  // the speed arrow in front of the swimmer, length set by the student's value (no mark for any particular value)
  const speedArrow = (ctx, frac) => { const L = Math.max(0, Math.min(1, frac)) * 250; if (L > 2) arrow(ctx, SX + 58, YS - 44, SX + 58 + L, YS - 44, RED, 4); };

  // R1: 40 strokes/min, 2 m per stroke; the arrow is the student's speed (m/min)
  const r1 = (ctx, v) => { data(ctx, '40 /min      2 m'); const n = scene(ctx, 40, 2, 80); speedArrow(ctx, v / 160); paceClock(ctx, 812, 300, 70); counter(ctx, 812, 425, n % 1000); };
  // R2: the same swimmer at 80 m/min; the arrow is the student's speed in m/s
  const r2 = (ctx, v) => { data(ctx, 'v = 80 m/min'); const n = scene(ctx, 40, 2, 80); speedArrow(ctx, v / 3); paceClock(ctx, 812, 300, 70); counter(ctx, 812, 425, n % 1000); };
  // R3: 20 m at 2 m per stroke; the ruler below shows the student's number of strokes as hops along 20 m (own scale)
  const r3 = (ctx, v) => { data(ctx, '20 m      2 m'); const n = scene(ctx, 40, 0, 80); counter(ctx, 812, 330, n % 1000);
    const x0 = 60, x1 = 600, y = 488, k = Math.max(0, Math.min(30, Math.round(v)));
    line(ctx, x0, y, x1, y, NAVY, 3); for (let m = 0; m <= 20; m++) line(ctx, x0 + m * (x1 - x0) / 20, y, x0 + m * (x1 - x0) / 20, y - (m % 5 ? 6 : 12), NAVY, 2);
    txt(ctx, '0', x0, y + 20, SOFT, 14, 'center'); txt(ctx, '20 m', x1, y + 20, SOFT, 14, 'center');
    if (k) { const h = (x1 - x0) / k; ctx.strokeStyle = VIO; ctx.lineWidth = 2; for (let i = 0; i < k; i++) { ctx.beginPath(); ctx.arc(x0 + (i + 0.5) * h, y - 4, h / 2, Math.PI, TAU); ctx.stroke(); }
      const p = (now() * 1.2) % k, i = Math.floor(p), f = p - i, a = Math.PI + f * Math.PI; dot(ctx, x0 + (i + 0.5) * h + h / 2 * Math.cos(a), y - 4 + h / 2 * Math.sin(a), ORG, 5); } };
  // R4: a fresh and a tired swimmer at the same stroke rate; each lane rope marks that swimmer's distance per stroke (held still)
  const half = (ctx, y0, dps, cap, key) => { const t = now(), ys = y0 + 40, pxm = 22; water(ctx, 30, 500, ys, y0 + 128); rope(ctx, 30, 500, ys, pxm, 0, dps);
    swimmer(ctx, 250, ys, -Math.PI / 2 + t * 40 / 60 * Math.PI, t * 9, cap, 0.85); txt(ctx, T(key), 40, y0 + 8, NAVY, 17); };
  const r4 = ctx => { half(ctx, 160, 2, ORG, 'fresh swimmer'); half(ctx, 330, 1.6, '#4aa36b', 'tired swimmer'); };
  // R5: the tired swimmer, 40 strokes/min at 1.6 m per stroke; the arrow is the student's speed
  const r5 = (ctx, v) => { data(ctx, '40 /min      1.6 m'); const n = scene(ctx, 40, 1.6, 64); speedArrow(ctx, v / 160); paceClock(ctx, 812, 300, 70); counter(ctx, 812, 425, n % 1000); };
  // R6: the student's stroke rate drives the arms, and the water slides past at that rate × 1.6 m
  const r6 = (ctx, v) => { data(ctx, '80 m/min      1.6 m'); const rate = Math.max(0, Math.min(100, v)), n = scene(ctx, rate, 1.6, rate * 1.6, 'r6'); paceClock(ctx, 812, 300, 70); counter(ctx, 812, 425, n % 1000); };
  // one length of a 25 m pool, crossed in 6 s standing for the swimmer's 18 s (12 strokes), then a short rest at the wall
  const length = (ctx, x0, x1, ys, yb, sc) => { const t = now(), P = 7.5, f = Math.min(1, (t % P) / 6), sw = 18 * f, st = 12 * f;   // 6 s across, then 1.5 s at the wall
    water(ctx, x0, x1, ys, yb); ctx.fillStyle = '#c9d0dc'; ctx.fillRect(x0 - 10, ys - 24, 10, yb - ys + 34); ctx.fillRect(x1, ys - 24, 10, yb - ys + 34);
    rope(ctx, x0, x1, ys, (x1 - x0) / 25, 0, 0); swimmer(ctx, x0 + 60 * sc + f * (x1 - x0 - 110 * sc), ys, -Math.PI / 2 + st * Math.PI, t * 9, ORG, sc);
    return { sw, st:Math.floor(st + 1e-9) }; };
  const stopwatch = (ctx, x, y, R, s) => { circ(ctx, x, y, R, '#fff', NAVY, 4); for (let k = 0; k < 20; k++) { const b = -Math.PI / 2 + k / 20 * TAU; line(ctx, x + (R - 7) * Math.cos(b), y + (R - 7) * Math.sin(b), x + (R - 2) * Math.cos(b), y + (R - 2) * Math.sin(b), NAVY, 2); }
    const a = -Math.PI / 2 + s / 20 * TAU; line(ctx, x, y, x + (R - 9) * Math.cos(a), y + (R - 9) * Math.sin(a), RED, 3); circ(ctx, x, y, 4, RED);
    ctx.fillStyle = '#1f2638'; U.rr(ctx, x + R + 12, y - 16, 68, 32, 8); ctx.fill(); txt(ctx, Math.floor(s + 1e-9) + ' s', x + R + 46, y + 7, '#ffd34d', 19, 'center'); };
  // R7: the length with its counters; the dial is the student's score
  const r7 = (ctx, v) => { data(ctx, '25 m'); const s = length(ctx, 30, 660, 250, 410, 1); counter(ctx, 120, 462, s.st); stopwatch(ctx, 290, 462, 32, s.sw);
    dial(ctx, 812, 330, 84, v, 60, [0, 15, 30, 45]); };
  // R8: the same length, smaller, beside the options
  const r8 = ctx => { data(ctx, '25 m'); const s = length(ctx, 34, 500, 250, 390, 0.85); counter(ctx, 120, 448, s.st); stopwatch(ctx, 290, 450, 32, s.sw); };

  /* ================= H188 · Stroke Rate × Distance ================= */
  G('w-sport')('H188', 'spswstroke', '💪', 'Stroke Rate × Distance', 'Swimming Speed: speed = stroke rate × distance per stroke',
    'Every arm pull moves a swimmer forward by a <b>distance per stroke</b>, and the <b>stroke rate</b> is how many strokes are taken each minute. Their product is the speed: <b>speed = stroke rate × distance per stroke</b>, in metres per minute. Divide metres per minute by 60 to get metres per second. Strokes for a distance = distance ÷ distance per stroke. Coaches add the strokes and the seconds for one length to get an <b>efficiency score</b>; a lower score means more distance for less effort. A tired swimmer usually keeps the rhythm but loses length on each pull, and good technique keeps each stroke long.',
    'speed (m/min) = stroke rate (strokes/min) × distance per stroke (m)      m/s = (m/min) ÷ 60      strokes = distance ÷ distance per stroke      score = strokes + seconds for one length',
    'Multiply rate by distance per stroke for metres per minute, then divide by 60 for m/s. To find a rate, divide the speed by the distance per stroke.',
    'Count your strokes for one length of a pool (or your steps along a corridor) and time it. Work out your distance per stroke and your score, then try to lower it.',
    [ pic('Speed from strokes', 'A swimmer takes <b>40 strokes per minute</b> and moves <b>2 m</b> with each stroke. What is her speed in metres per minute?', 80, [0, 160, 2, 'swim speed (m/min)'],
        'speed = stroke rate × distance per stroke = 40 × 2 = 80 m every minute.', r1),
      pic('Metres per second', 'She swims at <b>80 m per minute</b>. What is that in metres per second, to 2 decimal places?', 1.33, [0, 3, 0.01, 'swim speed (m/s)'],
        'There are 60 s in a minute, so 80 ÷ 60 = 1.333… ≈ 1.33 m/s.', r2),
      pic('Strokes for 20 m', 'After the push-off she has <b>20 m</b> left to the wall and covers <b>2 m</b> per stroke. How many strokes does she need?', 10, [0, 30, 1, 'strokes needed'],
        'strokes = distance ÷ distance per stroke = 20 ÷ 2 = 10 strokes.', r3),
      chp('Tired arms', 'Late in a race a <b>tired</b> swimmer keeps the <b>same stroke rate</b>, but each stroke gets <b>shorter</b>. What happens to her speed?', ['It goes up, as each stroke is now quicker', 'It stays the same, as the rate is unchanged', 'It drops, as each stroke covers less', 'It doubles, as she is pulling harder now'], 3,
        'speed = rate × distance per stroke. The rate stays the same but the distance per stroke falls, so the product, her speed, falls too.', r4),
      pic('The tired speed', 'Still at <b>40 strokes per minute</b>, the tired swimmer now moves only <b>1.6 m</b> per stroke. What is her speed in metres per minute?', 64, [0, 160, 2, 'swim speed (m/min)'],
        '40 × 1.6 = 64 m per minute, 16 m per minute slower than her fresh 80.', r5),
      pic('Hold the pace', 'To get back to <b>80 m per minute</b> with strokes of only <b>1.6 m</b>, what stroke rate does she need?', 50, [0, 100, 1, 'stroke rate (per min)'],
        'stroke rate = speed ÷ distance per stroke = 80 ÷ 1.6 = 50 strokes per minute, 10 more than before.', r6),
      pic('Efficiency score', 'A coach adds the strokes and the seconds for one length. A swimmer crosses a <b>25 m</b> length in <b>12 strokes</b> and <b>18 s</b>. What is her score?', 30, [0, 60, 1, 'efficiency score'],
        'score = strokes + seconds = 12 + 18 = 30. A lower score means she covered the length with less effort.', r7),
      chp('Lower the score', 'Which change would <b>lower</b> her efficiency score for the 25 m length?', ['More strokes in the same length of time', 'Fewer, longer strokes in the same time', 'The same strokes but a slower length', 'Shorter, quicker strokes in the same time'], 2,
        'Longer strokes mean fewer strokes for 25 m, e.g. 10 strokes and 18 s give 28 instead of 30. More strokes, or more seconds, raise the score.', r8) ]);
})();
