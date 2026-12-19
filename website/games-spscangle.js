/* ================= HIGH SCHOOL · Real world · Sports: soccer, the keeper's angle (syllabus topic H177) =================
   A top-down view of a penalty area drawn to scale (17 px per metre): goal line, goal and net, six-yard box, penalty
   spot and arc. The striker stands with the ball; a shaded wedge runs from the ball to the two posts (the target), and
   when a keeper is out, the keeper's reach blocks a darker wedge of it.
   Eight rounds: the goal angle θ = 2 × atan(w ÷ 2d) from 11 m and from 20 m, why a tight angle is a poor place to shoot,
   the angle a keeper blocks, the open angle left, the open angle when the keeper comes closer, the risk of rushing out
   (the chip), and the similar-triangles distance at which the keeper covers the whole goal.
   Motion rules: sight lines flow from the ball to the posts, the net ripples, the striker steps on the spot and the
   keeper sways a little from side to side; all of it at fixed rates from the round's data. The student's value is drawn
   only on the protractor or ruler on the right, never on the pitch, so nothing lines up at the answer. In round 8 the
   keeper stays near the line. In round 7 the keeper steps out and back (the benefit), with no ball flight shown. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Sports · Soccer';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => Math.max(0, ANIM_NOW());   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DEG = Math.PI / 180, DARK = '#2f3445';
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, fill, stroke, lw = 2) => { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const data = (ctx, list, x = 572, y = 236, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));
  // a two-headed dimension arrow with its label on a white pill
  const dim = (ctx, x0, y0, x1, y1, lab, col = '#24405e') => { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2; arrow(ctx, mx, my, x0, y0, col, 2); arrow(ctx, mx, my, x1, y1, col, 2);
    U.text(ctx, lab, mx, my + 6, { size:15, color:col, align:'center', bg:'rgba(255,255,255,.9)' }); };

  /* ---- the pitch, top down: goal line at y GY, goal centre at x gx, S px per metre ---- */
  const S = 17, GY = 142, HW = 3.66;
  const pitch = (ctx, gx, xr) => { const t = now();
    for (let i = 0; i < 12; i++) { ctx.fillStyle = i % 2 ? '#5dae59' : '#55a452'; ctx.fillRect(14, 112 + i * 34, xr - 14, 34); }
    ctx.strokeStyle = 'rgba(255,255,255,.92)'; ctx.lineWidth = 3;
    line(ctx, 14, GY, xr, GY, 'rgba(255,255,255,.92)', 3);
    ctx.strokeRect(gx - 9.16 * S, GY, 18.32 * S, 5.5 * S);                       // six-yard box
    ctx.strokeRect(gx - 20.16 * S, GY, 40.32 * S, 16.5 * S);                     // penalty area
    circ(ctx, gx, GY + 11 * S, 3.5, 'rgba(255,255,255,.95)');                     // penalty spot
    const a = Math.acos(5.5 / 9.15); ctx.beginPath(); ctx.arc(gx, GY + 11 * S, 9.15 * S, Math.PI / 2 - a, Math.PI / 2 + a); ctx.stroke();   // the arc outside the box
    // the net behind the line ripples gently
    const x0 = gx - HW * S, x1 = gx + HW * S, yb = GY - 1.5 * S; ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x0, yb, x1 - x0, GY - yb);
    ctx.strokeStyle = 'rgba(80,90,110,.45)'; ctx.lineWidth = 1;
    for (let x = x0; x <= x1 + 0.1; x += 8) { ctx.beginPath(); ctx.moveTo(x, GY); ctx.lineTo(x + 1.5 * Math.sin(t * 1.6 + x * 0.09), yb); ctx.stroke(); }
    for (let y = yb; y < GY; y += 6) { ctx.beginPath(); for (let x = x0; x <= x1 + 0.1; x += 6) { const yy = y + 1.2 * Math.sin(t * 1.6 + x * 0.07); x === x0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); }
    ctx.strokeStyle = '#f4f6fb'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, GY); ctx.lineTo(x0, yb); ctx.lineTo(x1, yb); ctx.lineTo(x1, GY); ctx.stroke();
    circ(ctx, x0, GY, 5, '#ffffff', DARK, 2); circ(ctx, x1, GY, 5, '#ffffff', DARK, 2); };

  // a ball (top view) with a turning panel pattern
  const ball = (ctx, x, y, r = 7, spin = 0) => { circ(ctx, x, y, r, '#ffffff', DARK, 1.5); for (let k = 0; k < 3; k++) { const a = spin + k * TAU / 3; circ(ctx, x + r * 0.45 * Math.cos(a), y + r * 0.45 * Math.sin(a), r * 0.28, DARK); } };
  // a striker seen from above, facing direction ang (radians, screen), stepping on the spot; the ball sits at (x, y)
  const striker = (ctx, x, y, ang) => { const t = now(), st = Math.sin(t * TAU / 1.2);
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang + Math.PI / 2);                // local: up (−y) faces the goal
    ctx.translate(0, 20);
    ctx.fillStyle = '#1f3b70'; U.rr(ctx, -12 + 2 * st, -2 - 5 * st, 8, 15, 4); ctx.fill(); U.rr(ctx, 4 - 2 * st, -2 + 5 * st, 8, 15, 4); ctx.fill();   // legs step
    ctx.fillStyle = '#e8533f'; ctx.beginPath(); ctx.ellipse(0, 6, 17, 9, 0, 0, TAU); ctx.fill();   // shoulders (shirt)
    circ(ctx, -18, 6 + 4 * st, 4.5, '#c98b5e'); circ(ctx, 18, 6 - 4 * st, 4.5, '#c98b5e');        // hands swing
    circ(ctx, 0, 6, 7.5, '#3b2a20');                                                                  // head
    ctx.restore(); ball(ctx, x, y, 7, t * 1.4); };
  // a keeper seen from above, arms spread across reach r (m), body centred at (x, y), facing down the pitch
  const keeper = (ctx, x, y, r) => { const h = r * S / 2;
    ctx.strokeStyle = '#f2b233'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - h + 6, y); ctx.lineTo(x + h - 6, y); ctx.stroke(); ctx.lineCap = 'butt';
    circ(ctx, x - h + 5, y, 6, '#f4f6fb', DARK, 2); circ(ctx, x + h - 5, y, 6, '#f4f6fb', DARK, 2);   // gloves
    ctx.fillStyle = '#f2b233'; ctx.beginPath(); ctx.ellipse(x, y, 15, 9, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#a8761a'; ctx.lineWidth = 2; ctx.stroke();
    circ(ctx, x, y, 7, '#2b211b'); };

  // the target wedge from the ball (bx, by) to the posts; optional keeper reach line (kx, ky, r) blocks part of it
  const wedges = (ctx, gx, bx, by, kp) => { const t = now(), pl = [gx - HW * S, GY], pr = [gx + HW * S, GY];
    let blk = null;
    if (kp) { const [kx, ky, r] = kp, h = r * S / 2, ex = (px, py) => { const f = (by - GY) / (by - py); return [bx + (px - bx) * f, GY]; };
      blk = [[bx, by], ex(kx - h, ky), ex(kx + h, ky)]; }
    ctx.save(); if (blk) { ctx.beginPath(); ctx.rect(0, 0, 960, 520); blk.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.clip('evenodd'); }
    poly(ctx, [[bx, by], pl, pr], 'rgba(255,221,87,' + (0.5 + 0.06 * Math.sin(t * 1.3)).toFixed(3) + ')'); ctx.restore();
    if (blk) { ctx.save(); ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(pl[0], pl[1]); ctx.lineTo(pr[0], pr[1]); ctx.closePath(); ctx.clip(); poly(ctx, blk, 'rgba(32,38,60,.32)'); ctx.restore(); }
    // sight lines flow from the ball to the posts (and past the keeper's gloves)
    ctx.setLineDash([9, 7]); ctx.lineDashOffset = -t * 26; ctx.lineWidth = 2.2; ctx.strokeStyle = '#fff8d8';
    [pl, pr].forEach(([x, y]) => { ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(x, y); ctx.stroke(); });
    if (blk) { ctx.strokeStyle = 'rgba(32,38,60,.7)'; ctx.lineWidth = 1.6; [blk[1], blk[2]].forEach(([x, y]) => { ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(x, y); ctx.stroke(); }); }
    ctx.setLineDash([]); ctx.lineDashOffset = 0; };

  // a whole scene: o.d striker's distance (m) straight out, or o.side [lateral m, out m]; o.k keeper's distance from the ball (m)
  const scene = (ctx, o) => { const gx = o.gx || 300, xr = o.xr || 560, t = now();
    ctx.save(); ctx.beginPath(); ctx.rect(14, 112, xr - 14, 396); ctx.clip();
    pitch(ctx, gx, xr);
    const lat = o.side ? o.side[0] : 0, out = o.side ? o.side[1] : o.d, bx = gx + lat * S, by = GY + out * S;
    let kp = null;
    if (o.k != null) { const sway = 0.18 * S * Math.sin(t * TAU / 2.6), k = typeof o.k === 'function' ? o.k(t) : o.k; kp = [gx + sway, by - k * S, o.r || 3.6]; }
    wedges(ctx, gx, bx, by, kp);
    if (kp) keeper(ctx, kp[0], kp[1], kp[2]);
    striker(ctx, bx, by, Math.atan2(GY - by, gx - bx));
    if (o.over) o.over(ctx, gx, bx, by, kp);
    ctx.restore(); };

  /* ---- gauges on the right: they show the student's value only ---- */
  // a protractor: the wedge opens from the horizontal by v degrees (0…max)
  const protractor = (ctx, v, max) => { const px = 716, py = 482, R = 196, A = a => -Math.max(0, Math.min(max, a)) * DEG;
    ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.beginPath(); ctx.moveTo(px, py); ctx.arc(px, py, R + 8, 0, A(max) - 0.04, true); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(123,92,255,.25)'; ctx.beginPath(); ctx.moveTo(px, py); ctx.arc(px, py, R - 4, 0, A(v), true); ctx.closePath(); ctx.fill();
    line(ctx, px, py, px + (R - 4) * Math.cos(A(v)), py + (R - 4) * Math.sin(A(v)), VIO, 3.5);
    for (let a = 0; a <= max + 1e-9; a += 5) { const c = Math.cos(A(a)), s = Math.sin(A(a)), L = a % 10 ? 8 : 14; line(ctx, px + (R + 8 - L) * c, py + (R + 8 - L) * s, px + (R + 8) * c, py + (R + 8) * s, '#5d6475', 2);
      if (a % 10 === 0) txt(ctx, a + '°', px + (R + 26) * c, py + (R + 26) * s + 5, SOFT, 13, 'center'); }
    dot(ctx, px, py, VIO, 5); };
  // a ruler from the ball: the marker shows the student's distance in metres (0…max)
  const ruler = (ctx, v, max) => { const x0 = 716, x1 = 916, y = 330, X = q => x0 + (x1 - x0) * Math.max(0, Math.min(max, q)) / max;
    ctx.fillStyle = 'rgba(255,255,255,.92)'; U.rr(ctx, x0 - 14, y - 34, x1 - x0 + 28, 82, 12); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, x0, y, x1, y, '#5d6475', 3); for (let q = 0; q <= max; q++) { line(ctx, X(q), y, X(q), y + (q % 5 ? 7 : 13), '#5d6475', 2); if (q % 5 === 0) txt(ctx, String(q), X(q), y + 30, SOFT, 13, 'center'); }
    ctx.fillStyle = 'rgba(123,92,255,.3)'; ctx.fillRect(x0, y - 12, X(v) - x0, 10);
    ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(X(v), y - 2); ctx.lineTo(X(v) - 8, y - 18); ctx.lineTo(X(v) + 8, y - 18); ctx.closePath(); ctx.fill();
    txt(ctx, 'm', x1, y + 30, SOFT, 13, 'center'); };

  /* ---- choice rounds: four boxes on the right; long answers shrink to 17 px on one line, then wrap onto two ---- */
  const BOXX = 525, BOXW = 410, TXTX = BOXX + 50, TXTW = BOXW - 64;
  const fitText = (ctx, s) => { ctx.save(); const W = sz => { ctx.font = FONT(sz); return ctx.measureText(s).width; };
    for (let sz = 20; sz >= 17; sz--) if (W(sz) <= TXTW) { ctx.restore(); return { size:sz, rows:[s] }; }
    const words = s.split(' '); let best = null;
    for (let sz = 17; sz >= 12 && !best; sz--) { W(sz); let rows, a;
      let bi = -1, bw = Infinity; for (let i = 1; i < words.length; i++) { const l = ctx.measureText(words.slice(0, i).join(' ')).width, r = ctx.measureText(words.slice(i).join(' ')).width, m = Math.max(l, r); if (m < bw) { bw = m; bi = i; } }
      if (bi > 0) { rows = [words.slice(0, bi).join(' '), words.slice(bi).join(' ')]; a = bw; } else { rows = [s]; a = ctx.measureText(s).width; }
      if (a <= TXTW || sz === 12) best = { size:sz, rows }; }
    ctx.restore(); return best; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, BOXX, y, BOXW, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK, f = fitText(ctx, T(o)); txt(ctx, 'ABCD'[i], BOXX + 20, y + 45, col, 20);
      if (f.rows.length === 1) txt(ctx, f.rows[0], TXTX, y + 44, col, f.size); else f.rows.forEach((s, j) => txt(ctx, s, TXTX, y + 32 + j * (f.size + 5), col, f.size)); }); };
    return r; };

  /* ---- round pictures ---- */
  const goalDim = (ctx, gx) => dim(ctx, gx - HW * S, GY + 16, gx + HW * S, GY + 16, '7.32 m');
  const outDim = (ctx, gx, by, lab, dx = 92) => { line(ctx, gx + dx - 8, by, gx + dx + 8, by, '#24405e', 1.5); dim(ctx, gx + dx, GY, gx + dx, by, lab); };
  // R1, R2: the striker straight out at 11 m or 20 m
  const r1 = (ctx, v) => { scene(ctx, { d:11, over:(c, gx, bx, by) => { goalDim(c, gx); outDim(c, gx, by, '11 m'); } }); data(ctx, ['w = 7.32 m', 'd = 11 m']); protractor(ctx, v, 60); };
  const r2 = (ctx, v) => { scene(ctx, { d:20, over:(c, gx, bx, by) => { goalDim(c, gx); outDim(c, gx, by, '20 m'); } }); data(ctx, ['w = 7.32 m', 'd = 20 m']); protractor(ctx, v, 60); };
  // R3: a winger 2 m from the goal line and 12 m to the side
  const r3 = ctx => scene(ctx, { gx:250, xr:512, side:[12, 2], over:(c, gx, bx, by) => { goalDim(c, gx); dim(c, gx, by + 40, bx, by + 40, '12 m'); line(c, bx, by + 14, bx, by + 48, '#24405e', 1.5); line(c, gx, GY + 6, gx, by + 48, 'rgba(36,64,94,.6)', 1.5); dim(c, bx + 34, GY, bx + 34, by, '2 m'); } });
  // R4, R5: keeper 9 m from the ball; R6: keeper 7 m from the ball
  const kDim = (c, gx, by, k, lab) => { const x = gx - 92; line(c, x - 8, by, x + 8, by, '#24405e', 1.5); line(c, x - 8, by - k * S, x + 8, by - k * S, '#24405e', 1.5); dim(c, x, by - k * S, x, by, lab); };
  const reachDim = (c, kp, dy = -20) => dim(c, kp[0] - 1.8 * S, kp[1] + dy, kp[0] + 1.8 * S, kp[1] + dy, '3.6 m');
  const r4 = (ctx, v) => { scene(ctx, { d:11, k:9, over:(c, gx, bx, by, kp) => { kDim(c, gx, by, 9, '9 m'); reachDim(c, kp); outDim(c, gx, by, '11 m'); } }); data(ctx, ['d = 11 m', 'k = 9 m', 'r = 3.6 m']); protractor(ctx, v, 60); };
  const r5 = (ctx, v) => { scene(ctx, { d:11, k:9, over:(c, gx, bx, by, kp) => { kDim(c, gx, by, 9, '9 m'); reachDim(c, kp); } }); data(ctx, ['θ = 36.8°', 'k = 9 m']); protractor(ctx, v, 40); };
  const r6 = (ctx, v) => { scene(ctx, { d:11, k:7, over:(c, gx, bx, by, kp) => { kDim(c, gx, by, 7, '7 m'); reachDim(c, kp); } }); data(ctx, ['θ = 36.8°', 'k = 7 m', 'r = 3.6 m']); protractor(ctx, v, 40); };
  // R7: the keeper steps out towards the striker and back again (8 m → 3.5 m from the ball)
  const r7 = ctx => scene(ctx, { gx:262, xr:512, d:14, k:t => 5.75 + 2.25 * Math.cos(t * TAU / 6) });
  // R8: the keeper waits near the line; the striker on the spot; the similar triangles' big side is the goal
  const r8 = (ctx, v) => { scene(ctx, { d:11, k:9.4, over:(c, gx, bx, by, kp) => { goalDim(c, gx); outDim(c, gx, by, '11 m'); reachDim(c, kp, 24); } }); data(ctx, ['w = 7.32 m', 'd = 11 m', 'r = 3.6 m'], 572, 236); ruler(ctx, v, 11); };

  /* ================= H177 · The keeper's angle ================= */
  G('w-sport')('H177', 'spscangle', '🧤', 'Keeper\'s Angle', 'Shooting Angles and Similar Triangles: θ = 2 × atan(w ÷ 2d)',
    'From where a striker stands, the two goal posts make an <b>angle</b> at the ball: the wider the angle, the more goal there is to aim at. For a shot from straight out at distance d, half the goal width over d is the tangent of half the angle, so <b>θ = 2 × atan(w ÷ 2d)</b>. A keeper with reach r standing k metres from the ball blocks an angle <b>2 × atan(r ÷ 2k)</b> of it. The <b>open angle</b> is what is left: the goal angle minus the blocked angle. Moving farther away shrinks the goal angle, and so does moving out wide, where the posts line up one behind the other. A keeper who comes closer blocks a bigger angle, and when the reach and the goal are matching sides of <b>similar triangles</b> (r ÷ k = w ÷ d) the whole goal is covered. The price is the empty net behind: a striker can <b>chip</b> the ball over a keeper who has come too far.',
    'θ = 2 × atan(w ÷ 2d)      blocked = 2 × atan(r ÷ 2k)      open = θ − blocked      r ÷ k = w ÷ d',
    'Halve the width first: tan(half-angle) = half-width ÷ distance. Find the half-angle with atan, then double it. Angles subtract: open = goal angle − blocked angle.',
    'Stand two bottles 2 m apart as goal posts and walk back from them, pointing one arm at each post: feel the angle between your arms close. Then ask a friend to stand between you and the posts with arms spread and step towards you.',
    [ pic('From the spot', 'A goal is <b>7.32 m</b> wide. A striker shoots from <b>11 m</b> straight out in front of its centre (the penalty spot). Find the angle the two posts make at the ball, <b>θ = 2 × atan(3.66 ÷ 11)</b>, to the nearest 0.1°.', 36.8, [0, 60, 0.1, 'goal angle (°)'],
        'Half the goal is 7.32 ÷ 2 = 3.66 m. tan(half-angle) = 3.66 ÷ 11 ≈ 0.333, so the half-angle ≈ 18.40° and θ ≈ 2 × 18.40 = 36.8°.', r1),
      pic('From 20 metres', 'The striker now shoots from <b>20 m</b> straight out. Find the angle the <b>7.32 m</b> goal makes at the ball, to the nearest 0.1°.', 20.7, [0, 60, 0.1, 'goal angle (°)'],
        'tan(half-angle) = 3.66 ÷ 20 = 0.183, so the half-angle ≈ 10.37° and θ ≈ 2 × 10.37 = 20.7°: not much more than half the 36.8° from 11 m.', r2),
      chp('Tight angle', 'A winger has the ball just <b>2 m</b> from the goal line and <b>12 m</b> to the side of the goal\'s centre. The coach shouts "Don\'t shoot from there!" Why is it a poor place to shoot?', ['The ball must travel much farther', 'The posts make a smaller angle', 'The goal looks wider from the side', 'The ball always curves out of play'], 2,
        'From out wide the near post and the far post line up almost one behind the other. The goal makes only about 82.7° − 76.5° ≈ 6.2° at the ball, far less than the 36.8° from the penalty spot, so there is very little target.', r3),
      pic('Keeper comes out', 'The keeper comes off the line and stands <b>9 m</b> from the ball, on the line to the goal\'s centre. With arms out, the keeper covers <b>3.6 m</b> across. What angle does the keeper block, <b>2 × atan(1.8 ÷ 9)</b>, to the nearest 0.1°?', 22.6, [0, 60, 0.1, 'blocked angle (°)'],
        'Half the reach is 3.6 ÷ 2 = 1.8 m. tan(half-angle) = 1.8 ÷ 9 = 0.2, so the half-angle ≈ 11.31° and the keeper blocks ≈ 2 × 11.31 = 22.6°.', r4),
      pic('Open angle', 'From the penalty spot the goal makes <b>36.8°</b>, and the keeper <b>9 m</b> from the ball blocks <b>22.6°</b> of it. How much open angle is left to shoot into, both sides together?', 14.2, [0, 40, 0.1, 'open angle (°)'],
        'Open angle = 36.8 − 22.6 = 14.2°, about 7.1° on each side of the keeper.', r5),
      pic('Closer still', 'The keeper rushes out to <b>7 m</b> from the ball (reach still <b>3.6 m</b>), and the goal still makes <b>36.8°</b>. Find the blocked angle 2 × atan(1.8 ÷ 7), then the open angle left, to the nearest 0.1°.', 8, [0, 40, 0.1, 'open angle (°)'],
        'tan(half-angle) = 1.8 ÷ 7 ≈ 0.257, so the half-angle ≈ 14.42° and the keeper blocks ≈ 28.8°. Open angle = 36.8 − 28.8 = 8.0°: coming 2 m closer cut the open angle from 14.2° to 8.0°.', r6),
      chp('Rushing out', 'Coming out shrinks the striker\'s open angle. So why don\'t keepers always rush right up to the striker? What is the big risk?', ['The open angle on each side grows', 'A low shot gets faster near the goal', 'A chip over the keeper into the goal', 'The keeper\'s blocked angle shrinks'], 3,
        'Far off the line, the keeper leaves the goal behind empty. A striker who sees it can lift the ball over the keeper\'s head into the open net. So keepers come out fast but low, and stop before they are lobbed.', r7),
      pic('Whole goal covered', 'Similar triangles: the keeper\'s <b>3.6 m</b> reach fills the whole goal angle when <b>3.6 ÷ d = 7.32 ÷ 11</b>, where d is the keeper\'s distance from the ball on the penalty spot. Find d, to the nearest 0.1 m.', 5.4, [0, 11, 0.1, 'keeper distance (m)'],
        'The reach and the goal are matching sides of similar triangles with the ball at the tip: d = 3.6 × 11 ÷ 7.32 ≈ 5.4 m. Any closer than that and the keeper covers the whole goal (if the striker shoots low).', r8) ]);
})();
