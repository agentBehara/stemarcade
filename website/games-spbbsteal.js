/* ================= Real World · Sports · Baseball: Steal Second? (syllabus topic H175) =================
   A top-down diamond of a fictional field: home plate at the bottom, second base at the top. A runner dot leads off
   first base, a ball dot travels pitcher → catcher → second base, and two stopwatches (runner and defence) tick.
   Eight rounds: home to second with Pythagoras, the runner's time, the pitch time, the catcher's throw time, the
   defence's total time, safe or out, the speed needed to beat the defence, and why pitchers use a quicker delivery.
   Motion is neutral where it would act out an answer: the stopwatch hands sweep at one fixed rate with no numbers,
   the runner and the ball loop on different periods (no race is ever finished on screen), and the safe-or-out round
   shows only the given times. The runner in round 7 moves at the speed the student chooses. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Real World · Sports · Baseball';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const word = (ctx, key, x, y, col = SOFT, size = 15, align = 'left', maxW = 200) => { const s = T(key); ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { size: w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, color:col, align }); };
  const given = (ctx, list, x = 40, y = 150, size = 19) => { list.forEach(g => { ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size, color:VIO }); x += w + 12; }); };
  const ball = (ctx, x, y, r = 6, spin = 0) => { circ(ctx, x, y, r, '#fbfbf6', '#8a8a80', 1.2); ctx.strokeStyle = '#d0453a'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(x - r * 1.25 * Math.cos(spin), y - r * 1.25 * Math.sin(spin), r * 0.95, spin - 0.75, spin + 0.75); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + r * 1.25 * Math.cos(spin), y + r * 1.25 * Math.sin(spin), r * 0.95, spin + Math.PI - 0.75, spin + Math.PI + 0.75); ctx.stroke(); };

  /* ---- the diamond, seen from above: 7 px per metre, bases 27.4 m apart ---- */
  const S = 7, B = 27.4 * S, HM = { x:360, y:490 }, D = B / Math.SQRT2;
  const FIRST = { x:HM.x + D, y:HM.y - D }, SECOND = { x:HM.x, y:HM.y - 2 * D }, THIRD = { x:HM.x - D, y:HM.y - D }, MOUND = { x:HM.x, y:HM.y - 18 * S };
  const LEAD = { x:FIRST.x - (FIRST.x - SECOND.x) * 3.4 / 27.4, y:FIRST.y + (SECOND.y - FIRST.y) * 3.4 / 27.4 };   // the runner's lead: 24 m from second
  const lerp = (a, b, k) => ({ x:a.x + (b.x - a.x) * k, y:a.y + (b.y - a.y) * k });
  const field = ctx => { ctx.save(); U.rr(ctx, 20, 196, 680, 312, 16); ctx.clip();
    ctx.fillStyle = '#5fa653'; ctx.fillRect(20, 196, 680, 312); for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.04)'; ctx.fillRect(20 + i * 85, 196, 85, 312); }
    ctx.fillStyle = '#c79a62'; ctx.beginPath(); ctx.moveTo(HM.x, HM.y + 16); ctx.lineTo(FIRST.x + 22, FIRST.y); ctx.lineTo(SECOND.x, SECOND.y - 22); ctx.lineTo(THIRD.x - 22, THIRD.y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#6fb35e'; ctx.beginPath(); ctx.moveTo(HM.x, HM.y - 20); ctx.lineTo(FIRST.x - 20, FIRST.y); ctx.lineTo(SECOND.x, SECOND.y + 20); ctx.lineTo(THIRD.x + 20, THIRD.y); ctx.closePath(); ctx.fill();
    circ(ctx, MOUND.x, MOUND.y, 16, '#c79a62'); ctx.fillStyle = '#fff'; ctx.fillRect(MOUND.x - 7, MOUND.y - 2, 14, 4);
    ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(HM.x, HM.y); ctx.lineTo(FIRST.x + 120, FIRST.y - 120); ctx.moveTo(HM.x, HM.y); ctx.lineTo(THIRD.x - 120, THIRD.y - 120); ctx.stroke();
    [FIRST, SECOND, THIRD].forEach(p => { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(Math.PI / 4); ctx.fillStyle = '#fff'; ctx.fillRect(-7, -7, 14, 14); ctx.restore(); });
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(HM.x - 8, HM.y - 6); ctx.lineTo(HM.x + 8, HM.y - 6); ctx.lineTo(HM.x + 8, HM.y + 2); ctx.lineTo(HM.x, HM.y + 9); ctx.lineTo(HM.x - 8, HM.y + 2); ctx.closePath(); ctx.fill();
    ctx.restore(); ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 2; U.rr(ctx, 20, 196, 680, 312, 16); ctx.stroke(); };
  // players from above: a cap-coloured dot with a soft shadow
  const player = (ctx, p, col, r = 9) => { circ(ctx, p.x + 2, p.y + 3, r, 'rgba(0,0,0,.18)'); circ(ctx, p.x, p.y, r, col, '#fff', 2); };
  const fielders = ctx => { player(ctx, { x:MOUND.x, y:MOUND.y - 4 }, '#2f6db5'); player(ctx, { x:HM.x, y:HM.y + 4 }, '#2f6db5'); player(ctx, { x:SECOND.x + 16, y:SECOND.y + 8 }, '#2f6db5'); };
  const RUN = '#e2772c';
  // a dashed segment with a label at its middle
  const seg = (ctx, a, b, lab, col = '#fff', off = [0, 0]) => { ctx.save(); ctx.setLineDash([7, 6]); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.restore();
    if (lab) U.text(ctx, lab, (a.x + b.x) / 2 + off[0], (a.y + b.y) / 2 + off[1], { size:16, color:INK, align:'center', bg:'rgba(255,255,255,.88)' }); };
  // something moving from a to b on a loop of period L (moving for the first m seconds), starting part-way so a still frame shows it
  const mover = (a, b, L, m, ph = 0) => { const u = fr((now() + ph) / L) * L; return lerp(a, b, ease(Math.min(1, u / m)) * 0.15 + Math.min(1, u / m) * 0.85); };
  const runner = (ctx, L = 4.2, ph = 1.4) => { const p = mover(LEAD, SECOND, L, L - 0.8, ph); player(ctx, p, RUN, 10); return p; };
  const trail = (ctx, a, b, p) => { for (let k = 1; k <= 6; k++) { const q = { x:p.x - (b.x - a.x) * k * 0.025, y:p.y - (b.y - a.y) * k * 0.025 }; const t = ((q.x - a.x) * (b.x - a.x) + (q.y - a.y) * (b.y - a.y)); if (t < 0) break; circ(ctx, q.x, q.y, 2.4, 'rgba(255,255,255,' + (0.8 - k * 0.11).toFixed(2) + ')'); } };
  const flyBall = (ctx, a, b, L, m, ph) => { const p = mover(a, b, L, m, ph); trail(ctx, a, b, p); ball(ctx, p.x, p.y, 6, now() * 8); return p; };

  /* ---- stopwatches on the right: the hand sweeps at one fixed rate, no numbers on the dial ---- */
  const watch = (ctx, cx, cy, key, col, read) => { word(ctx, key, cx, cy - 58, INK, 15, 'center', 190);
    ctx.fillStyle = '#4a4f63'; ctx.fillRect(cx - 6, cy - 50, 12, 9); circ(ctx, cx, cy, 40, '#fff', col, 4);
    for (let k = 0; k < 12; k++) { const a = k * TAU / 12; line(ctx, cx + 33 * Math.sin(a), cy - 33 * Math.cos(a), cx + 37 * Math.sin(a), cy - 37 * Math.cos(a), SOFT, 2); }
    const a = now() * TAU / 4; line(ctx, cx, cy, cx + 30 * Math.sin(a), cy - 30 * Math.cos(a), col, 3); circ(ctx, cx, cy, 4, col);
    if (read) U.text(ctx, read, cx, cy + 66, { size:20, color:col, align:'center', bg:'rgba(255,255,255,.9)' }); };
  const watches = (ctx, rr, dr) => { ctx.fillStyle = '#fff'; U.rr(ctx, 720, 206, 210, 302, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke();
    watch(ctx, 825, 290, 'runner', RUN, rr); watch(ctx, 825, 428, 'defence', BLU, dr); };

  /* ---- four-option rounds: the picture on the left (x < 505), the options on the right ---- */
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };
  const mini = (ctx, f, s = 0.7) => { ctx.save(); ctx.translate(10 - 20 * s, 120 - 196 * s); ctx.scale(s, s); f(); ctx.restore(); };

  /* ---- round pictures ---- */
  // R1: the right angle at first base and the two 27.4 m sides; the runner and a thrown ball loop on unrelated periods
  const r1 = ctx => { field(ctx); fielders(ctx); seg(ctx, HM, FIRST, '27.4 m', '#fff', [34, 10]); seg(ctx, FIRST, SECOND, '27.4 m', '#fff', [34, -10]); seg(ctx, HM, SECOND, '?', '#ffd24a', [-26, -64]);
    const a = Math.atan2(HM.y - FIRST.y, HM.x - FIRST.x), b = Math.atan2(SECOND.y - FIRST.y, SECOND.x - FIRST.x), q = 18;
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(FIRST.x + q * Math.cos(a), FIRST.y + q * Math.sin(a)); ctx.lineTo(FIRST.x + q * Math.cos(a) + q * Math.cos(b), FIRST.y + q * Math.sin(a) + q * Math.sin(b)); ctx.lineTo(FIRST.x + q * Math.cos(b), FIRST.y + q * Math.sin(b)); ctx.stroke();
    runner(ctx, 5.3, 2); flyBall(ctx, HM, SECOND, 3.1, 1.6, 0.6); watches(ctx); given(ctx, ['a² + b² = c²', '√2 ≈ 1.414']); };
  // R2: the runner's 24 m from the lead to second base
  const r2 = ctx => { field(ctx); fielders(ctx); seg(ctx, LEAD, SECOND, '24 m', '#fff', [44, 0]); const p = mover(LEAD, SECOND, 4.2, 3.4, 1.4); trail(ctx, LEAD, SECOND, p); player(ctx, p, RUN, 10); watches(ctx); given(ctx, ['d = 24 m', 'v = 8 m/s', 't = d ÷ v']); };
  // R3: the pitch, mound to home plate
  const r3 = ctx => { field(ctx); fielders(ctx); seg(ctx, MOUND, HM, '18 m', '#fff', [-46, 0]); flyBall(ctx, MOUND, HM, 2.2, 1.2, 0.5); runner(ctx, 5.3, 2); watches(ctx); given(ctx, ['d = 18 m', 'v = 36 m/s']); };
  // R4: the catcher's throw, home to second
  const r4 = ctx => { field(ctx); fielders(ctx); seg(ctx, HM, SECOND, '39 m', '#fff', [-40, 40]); flyBall(ctx, HM, SECOND, 3, 1.8, 0.8); runner(ctx, 5.3, 2); watches(ctx); given(ctx, ['d = 39 m', 'v = 30 m/s']); };
  // R5: the ball goes through the whole sequence (pitch, catch, throw, tag); the four given parts listed on the right
  const PARTS = [['the pitch', '0.5 s'], ['catch and release', '0.7 s'], ['the throw', '1.3 s'], ['the tag', '0.2 s']];
  const r5 = ctx => { field(ctx); fielders(ctx); const u = fr(now() / 6 + 0.25) * 6; let p, k = 0;
    if (u < 1) p = lerp(MOUND, HM, u); else if (u < 2.2) { p = HM; k = 1; } else if (u < 4.6) { p = lerp(HM, SECOND, ease((u - 2.2) / 2.4)); k = 2; } else { p = { x:SECOND.x + 16 * Math.sin((u - 4.6) * 2), y:SECOND.y + 4 }; k = 3; }
    ball(ctx, p.x, p.y, 6, now() * 8); runner(ctx, 5.3, 2);
    ctx.fillStyle = '#fff'; U.rr(ctx, 720, 206, 210, 302, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke();
    PARTS.forEach(([w, t], i) => { const y = 236 + i * 66; ctx.fillStyle = i === k ? 'rgba(58,111,216,.14)' : '#f6f4fc'; U.rr(ctx, 732, y - 18, 186, 56, 12); ctx.fill();
      word(ctx, w, 744, y + 4, INK, 15, 'left', 166); U.text(ctx, t, 744, y + 28, { size:17, color:BLU }); });
    given(ctx, ['t = t₁ + t₂ + t₃ + t₄']); };
  // R6: only the two given times; runner and ball wait at their start points (no race is shown)
  const r6 = ctx => mini(ctx, () => { field(ctx); fielders(ctx); const b = 1 + 0.12 * Math.sin(now() * 2); player(ctx, LEAD, RUN, 10 * b); ball(ctx, MOUND.x + 10, MOUND.y - 4, 6, now() * 2);
    seg(ctx, LEAD, SECOND, '', '#fff'); seg(ctx, HM, SECOND, '', 'rgba(255,255,255,.6)'); }, 0.62);
  const r6w = ctx => { r6(ctx);
    [[130, 'runner', RUN, '3.0 s'], [360, 'defence', BLU, '2.7 s']].forEach(([x, k, c, r]) => watch(ctx, x, 400, k, c, r)); };
  // R7: the runner moves at the student's speed over the 24 m; the defence's 2.6 s is given on its watch
  const r7 = (ctx, v) => { field(ctx); fielders(ctx); seg(ctx, LEAD, SECOND, '24 m', '#fff', [44, 0]); const vv = cl(v, 0, 15);
    let p = LEAD; if (vv > 0.05) { const m = 24 / vv * 1.2, L = Math.min(m, 30) + 0.8, u = fr((now() + 0.4 * m) / L) * L; p = lerp(LEAD, SECOND, Math.min(1, u / m)); trail(ctx, LEAD, SECOND, p); }
    player(ctx, p, RUN, 10); watches(ctx, null, '2.6 s'); given(ctx, ['d = 24 m', 'v = d ÷ t']); };
  // R8: the runner leads off while the pitcher holds the ball; a slow ring around the pitcher, the defence watch ticking
  const r8 = ctx => mini(ctx, () => { field(ctx); fielders(ctx); const k = fr(now() / 2.5); ctx.strokeStyle = 'rgba(255,255,255,' + (0.7 * (1 - k)).toFixed(2) + ')'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(MOUND.x, MOUND.y - 4, 14 + 26 * k, 0, TAU); ctx.stroke();
    ball(ctx, MOUND.x + 10, MOUND.y - 6, 6, 0); const p = lerp(FIRST, LEAD, 0.5 + 0.5 * Math.sin(now() * 1.2)); player(ctx, p, RUN, 10); seg(ctx, LEAD, SECOND, '', '#fff'); }, 0.62);
  const r8w = ctx => { r8(ctx); watch(ctx, 250, 410, 'defence', BLU); };

  /* ================= H175 · Steal Second? ================= */
  G('w-sport')('H175', 'spbbsteal', '🏃', 'Steal Second?', 'Pythagoras and Racing Times: t = d ÷ v',
    'A baseball infield is a square with a base at each corner, so the straight line from home plate to second base is the <b>diagonal</b> of that square. By <b>Pythagoras</b>, the diagonal of a square is its side times √2. A steal is a race between two times. The runner\'s time is <b>distance ÷ speed</b>. The defence\'s time is the <b>sum</b> of every step: the pitch, the catcher\'s catch and release, the throw and the tag. If the defence\'s total is shorter, the runner is out; anything that shortens one step of the defence helps it win.',
    'c² = a² + b²      diagonal = side × √2      t = d ÷ v      v = d ÷ t      defence time = t₁ + t₂ + t₃ + t₄',
    'Square the two sides, add, take the square root. For each part of the race use time = distance ÷ speed, then add the parts of the defence\'s time.',
    'Mark a square 5 m on each side in a playground. Measure the diagonal with a tape and compare it with 5 × √2 ≈ 7.1 m. Then time a friend running the side and the diagonal.',
    [ pic('Home to second', 'The bases are <b>27.4 m</b> apart (90 ft) and form a square. How far is it in a straight line from home plate to second base?', 38.8, [0, 60, 0.1, 'home to second (m)'],
        'c = √(27.4² + 27.4²) = 27.4 × √2 ≈ 27.4 × 1.414 ≈ 38.8 m (about 127 ft).', r1),
      pic('The runner\'s dash', 'The runner leads off first base and has <b>24 m</b> to go to second, running at <b>8 m/s</b> (28.8 km/h). How long does the dash take?', 3, [0, 6, 0.1, 'runner time (s)'],
        't = d ÷ v = 24 ÷ 8 = 3.0 s.', r2),
      pic('The pitch', 'The pitch travels <b>18 m</b> to the catcher at <b>36 m/s</b> (about 130 km/h). How long is the ball in the air?', 0.5, [0, 2, 0.1, 'pitch time (s)'],
        't = 18 ÷ 36 = 0.5 s.', r3),
      pic('The throw', 'The catcher throws about <b>39 m</b> from home plate to second base at <b>30 m/s</b> (108 km/h). How long does the throw take?', 1.3, [0, 3, 0.1, 'throw time (s)'],
        't = 39 ÷ 30 = 1.3 s.', r4),
      pic('Defence total', 'Add up the defence\'s steps: pitch <b>0.5 s</b>, catch and release <b>0.7 s</b>, throw <b>1.3 s</b>, tag <b>0.2 s</b>. What is the defence\'s total time?', 2.7, [0, 5, 0.1, 'defence time (s)'],
        '0.5 + 0.7 + 1.3 + 0.2 = 2.7 s from the pitcher\'s release to the tag.', r5),
      chp('Safe or out?', 'The runner needs <b>3.0 s</b> to reach second. The defence needs <b>2.7 s</b> to tag him. What happens?', ['Out, by 0.3 s', 'Safe, by 0.3 s', 'Safe: the runner moves first', 'Out, by 5.7 s'], 1,
        'The defence finishes first: 3.0 − 2.7 = 0.3 s, so the tag is on before the runner arrives. 5.7 s comes from adding the times instead of comparing them.', r6w),
      pic('Fast enough?', 'A quicker pitcher and catcher get the tag down in <b>2.6 s</b>. What speed must a runner keep over the <b>24 m</b> to arrive in 2.6 s?', 9.2, [0, 15, 0.1, 'runner speed (m/s)'],
        'v = d ÷ t = 24 ÷ 2.6 ≈ 9.2 m/s (about 33 km/h), about as fast as the quickest base runners.', r7),
      chp('Quick delivery', 'With a runner on first, pitchers often use a <b>shorter, quicker delivery</b> (less leg lift) before they throw. Why does that help stop a steal?', ['It cuts the defence\'s time', 'It makes the runner run more slowly to second', 'It makes the bases sit farther apart', 'It makes the throw to second shorter'], 1,
        'The pitcher\'s motion is part of the defence\'s total time. Taking even 0.2 s off it turns a close race into an out without the runner changing anything.', r8w) ]);
})();
