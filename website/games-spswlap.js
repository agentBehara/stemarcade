/* ================= REAL WORLD · Sports · Swimming · Lap Splits (syllabus topic H187) =================
   A top-down pool lane: a swimmer swims lengths, a small splash marks every touch at the wall, a pace clock sweeps,
   lap lamps, split chips and a time dial show the student's value.
   Eight rounds: lengths in a race, pace per 100 m, speed in m/s, adding splits, what a negative split means,
   race time from speed, turns in a long-pool race, and the time saved by the extra turns of a short pool.
   Fictional swimmers and pools only. Placed in Real World → Sports. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Sports · Swimming';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DECK = '#e9edf3', WATER = '#79c3ea', FLOOR = '#2e6aa8', NAVY = '#26324d', SKIN = '#d9a77c';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const data = (ctx, s, y = 142) => txt(ctx, s, 34, y, VIO, 19);

  /* ---- a pool seen from above: x0..x0+W, y0.., `lanes` lanes of height lh; lenM metres long ---- */
  const pool = (ctx, x0, y0, W, lanes, lh, lenM) => { const t = now(), Hh = lanes * lh;
    ctx.fillStyle = DECK; U.rr(ctx, x0 - 14, y0 - 14, W + 28, Hh + 28, 10); ctx.fill(); ctx.strokeStyle = '#b9c1cf'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = WATER; ctx.fillRect(x0, y0, W, Hh);
    // slow shimmer lines on the water
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1.5;
    for (let k = 0; k < lanes * 2; k++) { const yy = y0 + (k + 0.5) * lh / 2; ctx.beginPath();
      for (let x = x0 + 6; x <= x0 + W - 6; x += 12) { const y = yy + 2 * Math.sin(x * 0.05 + t * 1.2 + k); x === x0 + 6 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
    // dark lane lines on the floor with T ends
    for (let k = 0; k < lanes; k++) { const yc = y0 + (k + 0.5) * lh; line(ctx, x0 + 22, yc, x0 + W - 22, yc, FLOOR, 4); line(ctx, x0 + 22, yc - 9, x0 + 22, yc + 9, FLOOR, 4); line(ctx, x0 + W - 22, yc - 9, x0 + W - 22, yc + 9, FLOOR, 4); }
    // lane ropes: floats, red near the walls (last 5 m)
    const pxm = W / lenM;
    for (let k = 1; k < lanes; k++) { const yr = y0 + k * lh; for (let x = x0 + 5; x < x0 + W; x += 10) { const nearWall = x - x0 < 5 * pxm || x0 + W - x < 5 * pxm; circ(ctx, x, yr, 3.6, nearWall ? '#e0574f' : ((x - x0) / 10 | 0) % 2 ? '#f6f7fb' : '#3d78c9'); } }
    // length mark above the pool
    const yd = y0 - 26; line(ctx, x0, yd, x0 + W, yd, '#8a8fa8', 1.5); line(ctx, x0, yd - 5, x0, yd + 5, '#8a8fa8', 1.5); line(ctx, x0 + W, yd - 5, x0 + W, yd + 5, '#8a8fa8', 1.5);
    ctx.fillStyle = '#fff'; ctx.fillRect(x0 + W / 2 - 30, yd - 10, 60, 20); txt(ctx, lenM + ' m', x0 + W / 2, yd + 6, SOFT, 15, 'center'); };

  // a swimmer seen from above, centre (x, y), heading dir (+1 right, −1 left), stroke phase ph (rad)
  const swimmer = (ctx, x, y, dir, ph, cap = ORG) => { ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);
    // small wake behind
    ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 2; for (let j = 1; j <= 3; j++) { ctx.beginPath(); ctx.arc(-28 - j * 9, 0, 4 + j * 3, -0.9, 0.9); ctx.stroke(); }
    // legs kicking
    const kk = Math.sin(ph * 3); line(ctx, -14, -3, -32, -4 + 2.5 * kk, NAVY, 5); line(ctx, -14, 3, -32, 4 - 2.5 * kk, NAVY, 5);
    // body
    ctx.fillStyle = NAVY; ctx.beginPath(); ctx.ellipse(-2, 0, 17, 8, 0, 0, TAU); ctx.fill();
    // arms: one reaches forward while the other pulls back
    const a1 = Math.cos(ph), a2 = Math.cos(ph + Math.PI);
    line(ctx, 8, -7, 8 + 20 * a1, -11, SKIN, 5); line(ctx, 8, 7, 8 + 20 * a2, 11, SKIN, 5);
    circ(ctx, 20, 0, 7, cap); ctx.restore(); };

  // where a swimmer is after t seconds when each length takes P seconds on screen (starting at the left wall)
  const swimAt = (t, P, xa, xb) => { const k = Math.floor(t / P), f = t / P - k, dir = k % 2 ? -1 : 1; return { k, dir, x:dir > 0 ? xa + f * (xb - xa) : xb - f * (xb - xa), tk:k * P }; };
  // a small splash at the wall just touched (rings fade within 0.8 s)
  const splash = (ctx, x, y, age) => { if (age < 0 || age > 0.8) return; const a = 1 - age / 0.8; for (let j = 0; j < 2; j++) circ(ctx, x, y, 6 + 26 * age + j * 9, null, 'rgba(255,255,255,' + (0.8 * a).toFixed(2) + ')', 2.5); };
  // one lane of the pool with its swimmer; returns the swimmer state
  const lane = (ctx, x0, W, yc, P, cap = ORG) => { const t = now(), xa = x0 + 34, xb = x0 + W - 34, s = swimAt(t, P, xa, xb);
    splash(ctx, s.k % 2 ? x0 + W - 6 : x0 + 6, yc, t - s.tk); swimmer(ctx, s.x, yc, s.dir, t * 4.2, cap); return s; };

  // a pool pace clock: one sweep a minute (real seconds)
  const paceClock = (ctx, x, y, R) => { const a = -Math.PI / 2 + now() / 60 * TAU; circ(ctx, x, y, R, '#fff', NAVY, 4);
    for (let k = 0; k < 60; k += 5) { const b = -Math.PI / 2 + k / 60 * TAU, r0 = k % 15 ? R - 8 : R - 14; line(ctx, x + r0 * Math.cos(b), y + r0 * Math.sin(b), x + (R - 3) * Math.cos(b), y + (R - 3) * Math.sin(b), NAVY, 2); }
    if (R > 50) [0, 15, 30, 45].forEach(k => { const b = -Math.PI / 2 + k / 60 * TAU; txt(ctx, String(k), x + (R - 26) * Math.cos(b), y + (R - 26) * Math.sin(b) + 5, SOFT, 13, 'center'); });
    line(ctx, x, y, x + (R - 10) * Math.cos(a), y + (R - 10) * Math.sin(a), RED, 3); circ(ctx, x, y, 4, RED); };
  // a time dial that shades the student's value v on a scale of `full` units; marks labelled
  const dial = (ctx, x, y, R, v, full, marks, unit) => { circ(ctx, x, y, R, '#fff', NAVY, 4); const a0 = -Math.PI / 2, a1 = a0 + Math.max(0, Math.min(full, v)) / full * TAU;
    ctx.fillStyle = 'rgba(123,92,255,.22)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 4, a0, a1); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 24; k++) { const b = a0 + k / 24 * TAU, r0 = k % 6 ? R - 8 : R - 14; line(ctx, x + r0 * Math.cos(b), y + r0 * Math.sin(b), x + (R - 3) * Math.cos(b), y + (R - 3) * Math.sin(b), NAVY, 2); }
    marks.forEach((m, i) => { const b = a0 + i / marks.length * TAU; txt(ctx, String(m), x + (R - 28) * Math.cos(b), y + (R - 28) * Math.sin(b) + 5, SOFT, 14, 'center'); });
    line(ctx, x, y, x + (R - 16) * Math.cos(a1), y + (R - 16) * Math.sin(a1), VIO, 4); circ(ctx, x, y, 5, VIO); txt(ctx, unit, x, y + R + 24, SOFT, 15, 'center'); };

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size:s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  const PX = 34, PW = 620, PY = 210, LH = 52;            // the main pool: x 34–654, y 210–418 (4 lanes)
  const yl = i => PY + (i + 0.5) * LH;
  // R1: 25 m pool; the lamps under the pool are the student's number of lengths and light up one per length swum
  const r1 = (ctx, v) => { data(ctx, 'd = 200 m'); pool(ctx, PX, PY, PW, 4, LH, 25); const s = lane(ctx, PX, PW, yl(1), 4.5);
    lane(ctx, PX, PW, yl(3), 5.2, '#4aa36b');
    const n = Math.max(0, Math.min(16, Math.round(v))), lit = n ? s.k % (n + 1) : 0;
    for (let i = 0; i < n; i++) { const x = 52 + i * 37, y = 466; circ(ctx, x, y, 13, i < lit ? '#ffd34d' : '#dfe3ec', NAVY, 2); }
    paceClock(ctx, 812, 340, 78); };
  // R2: 400 m in 5:20; the dial shades the student's seconds for each 100 m
  const r2 = (ctx, v) => { data(ctx, 'd = 400 m      t = 5:20'); pool(ctx, PX, PY, PW, 4, LH, 25); const s = lane(ctx, PX, PW, yl(1), 4);
    lane(ctx, PX, PW, yl(2), 4.6, '#4aa36b');
    // a 400 m progress strip in 16 lengths, grouped in fours (100 m each); the swimmer's current length glows
    for (let i = 0; i < 16; i++) { const x = 40 + i * 37 + Math.floor(i / 4) * 6, on = i === s.k % 16; ctx.fillStyle = on ? '#bfe3f7' : '#fff'; U.rr(ctx, x, 452, 33, 26, 5); ctx.fill(); ctx.strokeStyle = '#9aa1b5'; ctx.lineWidth = 1.5; ctx.stroke(); }
    [100, 200, 300, 400].forEach((d, j) => txt(ctx, d + ' m', 40 + (j * 4 + 3) * 37 + j * 6 + 33, 498, SOFT, 13, 'right'));
    dial(ctx, 812, 336, 84, v, 120, [0, 30, 60, 90], 's / 100 m'); };
  // R3: 100 m in 80 s; the swimmer moves at that speed on screen, the arrow is the student's speed
  const r3 = (ctx, v) => { data(ctx, 'd = 100 m      t = 80 s'); pool(ctx, PX, PY, PW, 4, LH, 25); const pxm = PW / 25;
    const s = lane(ctx, PX, PW, yl(1), (25 - 68 / pxm) / 1.25);     // real speed: 1.25 m/s on the scale of the pool
    const L = Math.max(0, Math.min(3, v)) * 45; if (L > 2) arrow(ctx, s.x + s.dir * 30, yl(1) - 24, s.x + s.dir * (30 + L), yl(1) - 24, RED, 3.5);
    // a 1 m ruler on the deck
    for (let m = 0; m <= 25; m++) line(ctx, PX + m * pxm, PY + 4 * LH + 4, PX + m * pxm, PY + 4 * LH + (m % 5 ? 9 : 14), '#8a8fa8', 1.5);
    paceClock(ctx, 812, 340, 78); };
  // R4: 200 m in a 50 m pool; one split chip per length, the chip of the length being swum glows; the dial is the student's total
  const SPL = [31, 33, 34, 32];
  const r4 = (ctx, v) => { pool(ctx, PX, PY, PW, 4, LH, 50); const s = lane(ctx, PX, PW, yl(2), 5);
    SPL.forEach((sp, i) => { const x = 40 + i * 154, on = i === s.k % 4; ctx.fillStyle = on ? '#e6efff' : '#fff'; U.rr(ctx, x, 440, 142, 64, 12); ctx.fill(); ctx.strokeStyle = on ? BLU : '#c3c8d6'; ctx.lineWidth = on ? 3 : 1.5; ctx.stroke();
      txt(ctx, (i + 1) * 50 + ' m', x + 71, 464, SOFT, 15, 'center'); txt(ctx, sp + ' s', x + 71, 494, NAVY, 22, 'center'); });
    dial(ctx, 812, 336, 84, v, 180, [0, 60, 120], 's'); };
  // R5: a 50 m pool with the halfway line; the swimmer keeps a steady pace
  const r5 = ctx => { data(ctx, 'd = 200 m'); const x0 = 34, W = 450; pool(ctx, x0, PY, W, 4, LH, 50);
    ctx.setLineDash([7, 6]); line(ctx, x0 + W / 2, PY - 4, x0 + W / 2, PY + 4 * LH + 4, '#fff', 2.5); ctx.setLineDash([]);
    lane(ctx, x0, W, yl(1), 4); lane(ctx, x0, W, yl(2), 4.4, '#4aa36b'); paceClock(ctx, x0 + W / 2, 470, 38); };
  // R6: 1500 m at 1.25 m/s in a 50 m pool (real speed on screen); the dial shades the student's minutes
  const r6 = (ctx, v) => { data(ctx, 'd = 1500 m      v = 1.25 m/s'); pool(ctx, PX, PY, PW, 4, LH, 50); const pxm = PW / 50;
    lane(ctx, PX, PW, yl(1), (50 - 68 / pxm) / 1.25); lane(ctx, PX, PW, yl(2), (50 - 68 / pxm) / 1.3, '#4aa36b');
    dial(ctx, 812, 336, 84, v, 60, [0, 15, 30, 45], 'min'); };
  // R7: the 1500 m in a 50 m pool; a mark per turn the student counts, glowing in turn
  const r7 = (ctx, v) => { data(ctx, 'd = 1500 m'); pool(ctx, PX, PY, PW, 4, LH, 50); const s = lane(ctx, PX, PW, yl(1), 3.6);
    const n = Math.max(0, Math.min(60, Math.round(v))), on = n ? (s.k - 1 + n * 100) % n : -1;
    for (let i = 0; i < n; i++) { const x = 44 + (i % 30) * 20.5, y = 450 + Math.floor(i / 30) * 32, c = i === on && s.k > 0 ? BLU : '#8a8fa8';
      ctx.strokeStyle = c; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, 7, -Math.PI * 0.9, Math.PI * 0.6); ctx.stroke(); }
    paceClock(ctx, 812, 340, 78); };
  // R8: the same race in a 25 m pool and in a 50 m pool, drawn to the same scale and at the same swimming speed
  const r8 = (ctx, v) => { data(ctx, 'd = 1500 m      0.3 s'); const W2 = 620, W1 = 310, sp = 6;
    pool(ctx, PX, 222, W1, 1, 60, 25); pool(ctx, PX, 360, W2, 1, 60, 50);
    lane(ctx, PX, W1, 252, sp * (W1 - 68) / (W2 - 68)); lane(ctx, PX, W2, 390, sp, '#4aa36b');
    dial(ctx, 812, 336, 84, v, 20, [0, 5, 10, 15], 's'); };

  /* ================= H187 · Lap Splits ================= */
  G('w-sport')('H187', 'spswlap', '🏊', 'Lap Splits', 'Pace & Splits: speed = distance ÷ time',
    'A <b>length</b> is one swim from wall to wall, so the number of lengths is the race distance ÷ the pool length. <b>Speed</b> = distance ÷ time in m/s, and swimmers also talk about <b>pace</b>: the time for each 100 m. A <b>split</b> is the time for one part of a race, and the splits add up to the final time. To change seconds into minutes, divide by 60. A swimmer turns at every wall except the finish, so <b>turns = lengths − 1</b>, and coaches compare the first-half and second-half times of a race to see how well it was paced. A push-off from the wall is quicker than open swimming, so a short pool with more turns gives faster times. Some pools are 25 yards long (about 22.9 m) instead of 25 m.',
    'lengths = distance ÷ pool length      turns = lengths − 1      speed = distance ÷ time      pace = time ÷ (distance ÷ 100)      final time = sum of the splits',
    'Write every time in seconds first (1 min = 60 s). Lengths = distance ÷ pool length, and there is no turn at the finish.',
    'Time yourself walking 25 m, then work out your speed in m/s and your pace per 100 m.',
    [ pic('Count the lengths', 'A swimmer races <b>200 m</b> in a <b>25 m</b> pool. How many <b>lengths</b> does she swim?', 8, [0, 16, 1, 'lengths swum'],
        '200 ÷ 25 = 8 lengths: four there and four back.', r1),
      pic('Pace per 100 m', 'A swimmer finishes <b>400 m</b> in <b>5:20</b> (5 min 20 s). What is his average <b>pace</b>, in seconds per 100 m?', 80, [0, 120, 1, 'pace (s per 100 m)'],
        '5:20 = 5 × 60 + 20 = 320 s. 400 m is 4 × 100 m, so the pace is 320 ÷ 4 = 80 s per 100 m.', r2),
      pic('Speed in m/s', 'She swims <b>100 m</b> in <b>80 s</b>. What is her average <b>speed</b> in m/s?', 1.25, [0, 3, 0.05, 'swim speed (m/s)'],
        'speed = distance ÷ time = 100 ÷ 80 = 1.25 m/s, which is 4.5 km/h (about 2.8 mph).', r3),
      pic('Add the splits', 'In a <b>200 m</b> race in a <b>50 m</b> pool, a swimmer\'s 50 m splits are <b>31 s</b>, <b>33 s</b>, <b>34 s</b> and <b>32 s</b>. What is the final time, in seconds?', 130, [0, 180, 1, 'final time (s)'],
        '31 + 33 + 34 + 32 = 130 s, which is 2 min 10 s (2:10).', r4),
      chp('Negative split', 'The coach praises a swimmer for a <b>negative split</b> in her 200 m race. What does that mean?', ['Her first half was faster than her second', 'Both halves took exactly the same time', 'Her second half was faster than her first', 'Her final time was less than zero'], 3,
        'Split the race into two halves. "Negative" means the second-half time minus the first-half time is below zero: for example 62 s then 60 s gives 60 − 62 = −2 s. Saving energy for a fast finish is a common race plan.', r5),
      pic('Distance race time', 'A distance swimmer holds <b>1.25 m/s</b> for a <b>1500 m</b> race. How long does the race take, in minutes?', 20, [0, 40, 1, 'race time (min)'],
        'time = distance ÷ speed = 1500 ÷ 1.25 = 1200 s, and 1200 ÷ 60 = 20 min.', r6),
      pic('Count the turns', 'The <b>1500 m</b> race is swum in a <b>50 m</b> pool. How many <b>turns</b> at the wall does the swimmer make?', 29, [0, 60, 1, 'turns made'],
        '1500 ÷ 50 = 30 lengths. There is a turn at the end of every length except the last one, where she finishes: 30 − 1 = 29 turns.', r7),
      pic('Short pool bonus', 'In a <b>25 m</b> pool the 1500 m needs <b>59</b> turns instead of <b>29</b>. Each push-off saves about <b>0.3 s</b> compared with open swimming. About how many seconds faster is the short-pool swim?', 9, [0, 20, 0.5, 'time saved (s)'],
        'Extra turns = 59 − 29 = 30, and 30 × 0.3 = 9 s faster. This is why short-pool and long-pool records are kept apart.', r8) ]);
})();
