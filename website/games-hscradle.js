/* ================= HIGH SCHOOL · Physics · Newton's cradle (syllabus topic H81) =================
   Five steel balls hanging in a row from a frame. The end balls swing with true pendulum timing (string 20 cm,
   slowed three times for viewing) and exchange their motion; a small momentum arrow runs through the middle balls
   at every click. Rounds whose answer the motion would act out show only the raised ball(s) swaying, ready to drop.
   Eight rounds: what happens when one ball hits, speed at the bottom v = √(2gh), momentum p = mv, kinetic energy ½mv²,
   what comes out when two balls hit, why not one ball at double speed, a real cradle keeping 95 % per swing,
   and a heavy ball hitting a light one. Placed in the Mechanics section. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'NCERT Class 11 · Work, Energy and Power · Elastic Collisions';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, STEEL = '#b4bccb', EDGE = '#5d6475', STRING = '#8a8fa8', WOOD = '#c99a62';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const dash = (ctx, x0, y0, x1, y1, col, lw = 2) => { ctx.setLineDash([6, 5]); line(ctx, x0, y0, x1, y1, col, lw); ctx.setLineDash([]); };
  const data = (ctx, list, x = 600, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));

  /* ---- the cradle: 5 balls, pivots on the top bar at y = PY, string length LP px (= 20 cm, so 8 px per cm) ---- */
  const X0 = 280, PY = 170, LP = 160, RB = 24, GAP = 48, BY = PY + LP;
  const LCM = 20, A5 = Math.acos(1 - 5 / LCM);            // 5 cm drop on a 20 cm string: about 41°
  const TS = TAU * Math.sqrt(0.2 / 10) * 3;              // true period 0.89 s, shown 3 times slower (2.67 s)
  const px = i => X0 + (i - 2) * GAP;
  const ballAt = (i, th) => [px(i) + LP * Math.sin(th), PY + LP * Math.cos(th)];
  const ball = (ctx, x, y, r = RB, n) => { ctx.fillStyle = STEEL; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.arc(x - r * 0.35, y - r * 0.38, r * 0.25, 0, TAU); ctx.fill();
    if (n) txt(ctx, String(n), x + 2, y + 8, '#3f4456', 15, 'center'); };
  const FY = 400;   // top of the wooden base
  const frame = (ctx, x0 = 24, x1 = 512) => {
    [x0, x1].forEach(x => { ctx.fillStyle = '#9aa1b2'; ctx.fillRect(x - 3, PY - 4, 6, FY + 4 - PY); });
    ctx.fillStyle = WOOD; U.rr(ctx, x0 - 16, FY, x1 - x0 + 20, 18, 6); ctx.fill(); ctx.strokeStyle = '#8f6a3c'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#5d6475'; U.rr(ctx, x0 - 8, PY - 8, x1 - x0 + 16, 12, 5); ctx.fill(); };
  // angs: the angle of each of the 5 strings (radians, + = to the right)
  const cradle = (ctx, angs) => { frame(ctx);
    angs.forEach((th, i) => { const [x, y] = ballAt(i, th); line(ctx, px(i), PY, x, y, STRING, 2); dot(ctx, px(i), PY, EDGE, 3); });
    angs.forEach((th, i) => { const [x, y] = ballAt(i, th); ball(ctx, x, y, RB, i + 1); }); };

  // the ideal cradle in motion with n balls pulled: the left n swing out, click, then the right n swing out
  const swing = (ctx, n, t = now()) => { const th = -A5 * Math.cos(TAU * t / TS);
    cradle(ctx, [0, 1, 2, 3, 4].map(i => i < n ? Math.min(th, 0) : i > 4 - n ? Math.max(th, 0) : 0));
    // around each click a momentum arrow runs through the balls at rest in the middle (slowed, so it is seen)
    const ph = ((t / TS) % 1 + 1) % 1;
    [[0.25, 1], [0.75, -1]].forEach(([c, dir]) => { let d = ph - c; if (d < -0.5) d += 1; if (d > 0.5) d -= 1;
      if (d > -0.13 && d < 0.03) { const k = (d + 0.13) / 0.16, a = Math.sin(Math.PI * k), xa = px(n - 0.5), xb = px(4.5 - n), x = dir > 0 ? xa + (xb - xa) * k : xb + (xa - xb) * k;
        ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * a; arrow(ctx, x - dir * 15, BY, x + dir * 15, BY, ORG, 4); ctx.restore(); } }); };

  // the given situation only: the pulled balls held at the release height, swaying a little, with the path they will take
  const ready = (ctx, n, h = 5) => { const t = now(), A = Math.acos(1 - h / LCM), th = -A * (0.95 + 0.05 * Math.cos(TAU * t / 2.4));
    cradle(ctx, [0, 1, 2, 3, 4].map(i => i < n ? th : 0));
    const i0 = n - 1; ctx.strokeStyle = '#a7a2c9'; ctx.lineWidth = 2; ctx.setLineDash([5, 6]); ctx.beginPath(); ctx.arc(px(i0), PY, LP, Math.PI / 2 + A, Math.PI / 2 + 0.12, true); ctx.stroke(); ctx.setLineDash([]);
    // a dot runs down the path the ball will follow, stopping short of the row
    const k = (t / 2.4) % 1, a = A * (1 - k) + 0.12 * k; dot(ctx, px(i0) - LP * Math.sin(a) - (RB + 8) * Math.cos(a), PY + LP * Math.cos(a) - (RB + 8) * Math.sin(a), 'rgba(123,92,255,' + (0.8 * Math.sin(Math.PI * k)).toFixed(2) + ')', 4); };

  // the drop height h on the left: dashed level lines and a double arrow
  const heightMark = (ctx, h = 5, lab = '5 cm') => { const y1 = PY + LP * (1 - h / LCM), x = 40;
    dash(ctx, x - 6, BY, px(0) - RB - 4, BY, SOFT, 1.5); dash(ctx, x - 6, y1, px(0) - LP * Math.sin(Math.acos(1 - h / LCM)) - RB - 2, y1, SOFT, 1.5);
    arrow(ctx, x, (y1 + BY) / 2, x, y1 + 2, SOFT, 2); arrow(ctx, x, (y1 + BY) / 2, x, BY - 2, SOFT, 2); txt(ctx, lab, x - 6, BY + 22, SOFT, 15); };

  // a vertical energy meter (0 … 0.2 J, ticks every 0.05 J) that fills with the slider value
  const meter = (ctx, v, top, tick, x = 820, y0 = 470, hpx = 240) => { const f = Math.max(0, Math.min(1, v / top));
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y0 - hpx, 40, hpx, 8); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke();
    if (f > 0.005) { ctx.fillStyle = 'rgba(123,92,255,.55)'; U.rr(ctx, x + 4, y0 - 4 - f * (hpx - 8), 32, f * (hpx - 8), 5); ctx.fill(); }
    const nk = Math.round(top / tick); for (let k = 0; k <= nk; k++) { const y = y0 - 4 - k / nk * (hpx - 8); line(ctx, x + 40, y, x + 50, y, EDGE, 2); txt(ctx, fmt(+(k * tick).toFixed(2)), x + 56, y + 5, SOFT, 14); }
    txt(ctx, '½mv²', x + 20, y0 + 26, VIO, 17, 'center'); };

  // chp: a four-way choice with the picture on the left and narrower option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: ball 1 held at 5 cm, ready to drop (the motion after the click is the question, so it is not shown)
  const r1 = ctx => { ready(ctx, 1); heightMark(ctx); txt(ctx, 'm = 0.1 kg', 330, 132, INK, 16); };
  // R2: the cradle swinging; the slider sets the speed arrow under it
  const r2 = (ctx, v) => { swing(ctx, 1); heightMark(ctx); data(ctx, ['m = 0.1 kg', 'h = 5 cm = 0.05 m', 'g = 10 m/s²']);
    txt(ctx, 'v', 40, 497, RED, 20, 'center'); const L = Math.max(0, Math.min(3, v)) * 120; if (L > 3) arrow(ctx, 60, 490, 60 + L, 490, RED, 4); };
  // R3: the cradle swinging; the slider sets the momentum arrow under it
  const r3 = (ctx, v) => { swing(ctx, 1); data(ctx, ['m = 0.1 kg', 'v = 1 m/s']);
    txt(ctx, 'p', 40, 497, ORG, 20, 'center'); const L = Math.max(0, Math.min(0.5, v)) * 800; if (L > 3) arrow(ctx, 60, 490, 60 + L, 490, ORG, 5); };
  // R4: the cradle swinging; the energy meter fills with the slider
  const r4 = (ctx, v) => { swing(ctx, 1); data(ctx, ['m = 0.1 kg', 'v = 1 m/s']); meter(ctx, v, 0.2, 0.05); };
  // R5: balls 1 and 2 held at 5 cm together, ready to drop
  const r5 = ctx => { ready(ctx, 2); heightMark(ctx); txt(ctx, 'v = 1 m/s', 330, 132, INK, 16); };
  // R6: now the real two-ball cradle swings (the previous round is answered); the meter shows the energy set for one ball at 2 m/s
  const r6 = (ctx, v) => { swing(ctx, 2); data(ctx, ['m = 0.1 kg', 'v = 2 m/s ?']); meter(ctx, v, 0.5, 0.1); };
  // R7: a real cradle. Ball 1 is held at 5 cm; sound rings spread from the click point; the slider sets ball 5's height
  const r7 = (ctx, v) => { ready(ctx, 1); heightMark(ctx); const t = now(), cx = (px(0) + px(1)) / 2;
    for (let k = 0; k < 3; k++) { const f = (t / 2.2 + k / 3) % 1, R = 14 + 70 * f; ctx.strokeStyle = 'rgba(93,100,117,' + (0.55 * (1 - f)).toFixed(2) + ')'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, BY - RB, R, -Math.PI * 0.85, -Math.PI * 0.15); ctx.stroke(); }
    const h = Math.max(0, Math.min(6, v)), th = Math.acos(1 - h / LCM), [gx, gy] = ballAt(4, th);
    ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.arc(gx, gy, RB, 0, TAU); ctx.stroke(); line(ctx, px(4), PY, gx, gy, '#c3c8d6', 1.5); ctx.setLineDash([]);
    // ruler beside ball 5: 0 … 6 cm on the picture's scale (8 px per cm), with the level the slider sets
    const rx = 620, S = LP / LCM; line(ctx, rx, BY, rx, BY - 6 * S, EDGE, 2); for (let c = 0; c <= 6; c++) { line(ctx, rx, BY - c * S, rx + (c % 5 ? 7 : 12), BY - c * S, EDGE, 2); }
    txt(ctx, '0', rx + 16, BY + 5, SOFT, 13); txt(ctx, '5 cm', rx + 16, BY - 5 * S + 5, SOFT, 13);
    dash(ctx, gx + RB + 4, gy, rx - 4, gy, VIO, 2); dash(ctx, px(4) + RB + 4, BY, rx - 4, BY, SOFT, 1.5);
    data(ctx, ['95 %'], 660, 232); };
  // R8: a 0.2 kg ball held up, about to hit one resting 0.1 kg ball
  const r8 = ctx => { frame(ctx, 60, 440); const t = now(), R1 = 30, R2 = RB, p1 = 245, p2 = p1 + R1 + R2, th = -A5 * (0.95 + 0.05 * Math.cos(TAU * t / 2.4));
    const bx = p1 + LP * Math.sin(th), by = PY + LP * Math.cos(th);
    line(ctx, p1, PY, bx, by, STRING, 2); line(ctx, p2, PY, p2, BY, STRING, 2); dot(ctx, p1, PY, EDGE, 3); dot(ctx, p2, PY, EDGE, 3);
    ctx.strokeStyle = '#a7a2c9'; ctx.lineWidth = 2; ctx.setLineDash([5, 6]); ctx.beginPath(); ctx.arc(p1, PY, LP, Math.PI / 2 - th, Math.PI / 2 + 0.1, true); ctx.stroke(); ctx.setLineDash([]);
    ball(ctx, bx, by, R1); ball(ctx, p2, BY, R2);
    txt(ctx, '0.2 kg', bx, by + R1 + 24, INK, 16, 'center'); txt(ctx, '0.1 kg', p2 + 14, BY + RB + 24, INK, 16, 'left'); txt(ctx, 'v = 1 m/s', 280, 132, INK, 16); };

  /* ================= H81 · Newton's cradle ================= */
  G('mech')('H81', 'hscradle', '🔵', "Newton's Cradle", 'Momentum and Energy: p = mv, KE = ½mv²',
    'A ball let go from height h reaches the bottom with speed <b>v = √(2gh)</b>, because its potential energy mgh turns into kinetic energy <b>½mv²</b>. A moving ball carries <b>momentum p = mv</b>. When steel balls click together the collision is almost <b>elastic</b>: both the total momentum and the total kinetic energy are the same after as before. For two <b>equal</b> balls this means the moving ball stops and the struck ball takes all its velocity, so in a Newton\'s cradle the push passes along the row and only the last ball flies out, rising to the height the first was dropped from. Pull two balls and two fly out: one ball at double speed would have the right momentum but <b>twice the energy</b>. A real cradle loses a little energy to sound and heat at each click, so the swings slowly die away.',
    'v = √(2gh)      p = mv      KE = ½mv² = mgh      elastic: total p and total KE stay the same      h after = (fraction of energy kept) × h before',
    'Turn the drop height into a speed with v = √(2gh) (h in metres). Then p = mv and KE = ½mv². In an elastic collision check both totals: momentum and kinetic energy must each be the same before and after. Height is proportional to energy.',
    'Lay five identical coins in a touching row on a smooth table and flick a sixth coin into the end of the row: one coin slides away from the far end. Flick two coins together and two slide away.',
    [ chp('One ball in', 'A Newton\'s cradle has <b>5</b> identical steel balls of <b>0.1 kg</b>. Ball 1 is pulled up <b>5 cm</b> and let go, and hits the row at the bottom. In an ideal, perfectly elastic cradle, what happens next?', ['Ball 1 stops; ball 5 rises to 5 cm', 'All five move off together, slowly', 'Ball 1 bounces back; the rest stay still', 'Ball 1 stops; ball 5 rises to 10 cm'], 1,
        'When equal balls collide elastically the moving one stops and the struck one takes its velocity, so momentum and kinetic energy are both kept. The push passes through balls 2, 3 and 4, and ball 5 leaves with the same speed, so it rises to the same 5 cm.', r1),
      pic('Speed at the bottom', 'Ball 1 (<b>0.1 kg</b>) is let go from <b>5 cm</b> (0.05 m) above its lowest point. With <b>g = 10 m/s²</b>, set its speed at the bottom, just before it hits, using <b>v = √(2gh)</b>.', 1, [0, 3, 0.1, 'speed (m/s)'],
        'mgh = ½mv², so v = √(2gh) = √(2 × 10 × 0.05) = √1 = 1 m/s. The mass cancels: a heavier ball dropped from 5 cm arrives just as fast.', r2),
      pic('Momentum', 'Ball 1 (<b>0.1 kg</b>) reaches the row at <b>1 m/s</b>. Set its momentum <b>p = mv</b> just before the click.', 0.1, [0, 0.5, 0.01, 'momentum (kg·m/s)'],
        'p = mv = 0.1 × 1 = 0.1 kg·m/s. After the click ball 1 is still and ball 5 moves at 1 m/s, so the momentum is again 0.1 × 1 = 0.1 kg·m/s: it is conserved.', r3),
      pic('Kinetic energy', 'Set the kinetic energy <b>½mv²</b> of the <b>0.1 kg</b> ball moving at <b>1 m/s</b> at the bottom of its swing.', 0.05, [0, 0.2, 0.01, 'kinetic energy (J)'],
        '½mv² = ½ × 0.1 × 1² = 0.05 J. This equals its energy at the top, mgh = 0.1 × 10 × 0.05 = 0.05 J, so no energy is lost on the way down.', r4),
      chp('Two balls in', 'Now balls 1 and 2 are pulled up <b>5 cm</b> together and let go. They arrive at <b>1 m/s</b>, bringing <b>0.2 kg·m/s</b> of momentum and <b>0.1 J</b> of kinetic energy. What flies out of the other end?', ['2 balls at 1 m/s', '1 ball at 2 m/s', '1 ball at 1 m/s', 'All 5 balls at 0.4 m/s'], 1,
        '2 balls at 1 m/s carry 2 × 0.1 × 1 = 0.2 kg·m/s and 2 × 0.05 = 0.1 J, exactly what came in. 1 ball at 1 m/s has too little momentum, 5 balls at 0.4 m/s have the right momentum but only 0.04 J, and 1 ball at 2 m/s fails the energy check (next round).', r5),
      pic('Why not one ball?', 'One ball of <b>0.1 kg</b> flying out at <b>2 m/s</b> would also carry <b>0.2 kg·m/s</b>, the same momentum as the two balls that came in. Set the kinetic energy it would need, <b>½mv²</b>.', 0.2, [0, 0.5, 0.01, 'kinetic energy (J)'],
        '½mv² = ½ × 0.1 × 2² = 0.05 × 4 = 0.2 J, but only 0.1 J came in. That ball would need energy from nothing, so it never happens: momentum alone allows it, energy rules it out.', r6),
      pic('A real cradle', 'A real cradle loses a little energy to sound and heat at each click: a swing keeps <b>95 %</b> of the energy. Ball 1 is let go from <b>5 cm</b>. Set the height that ball 5 reaches on this first swing.', 4.75, [0, 6, 0.05, 'height (cm)'],
        'Height is proportional to energy (E = mgh), so h = 0.95 × 5 = 4.75 cm. Each later swing again keeps 95 %, so the swings slowly die away.', r7),
      chp('Heavy ball', 'A <b>0.2 kg</b> steel ball, twice as heavy, hits a single resting <b>0.1 kg</b> ball head-on at <b>1 m/s</b>, and the collision is elastic. What changes compared with two equal balls?', ['Heavy stops; light leaves at 1 m/s', 'Both go on: heavy slower, light faster', 'The heavy ball bounces back', 'They stick and move on together'], 2,
        'The heavy ball cannot stop: the light ball would then need 0.2 kg·m/s, so 2 m/s and 0.2 J, more than the 0.1 J brought in. Both laws together give 1/3 m/s for the heavy ball and 4/3 ≈ 1.33 m/s for the light one: 0.2 × 1/3 + 0.1 × 4/3 = 0.2 kg·m/s.', r8) ]);
})();
