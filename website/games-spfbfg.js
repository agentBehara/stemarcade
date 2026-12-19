/* ================= HIGH SCHOOL · Real world · Sports · Field Goal Range (syllabus topic H184) =================
   A field-goal kick by a fictional team (blue). A top-down view lays out the kick distance (hold spot, line of scrimmage,
   end zone, posts on the end line); a side view shows the ball launched at 25 m/s and 40° flying end over end with a
   dotted trail and a slow-motion timer; a top view shows the narrow wedge between the uprights as seen from the ball.
   The side-view flight loops only over the first part of the path, so it never shows the range or the height at the posts.
   Eight rounds: kick distance in yards, in metres, the no-drag range, the height at the posts, what else must be right,
   the angle between the uprights from 43 m and from 55 m, and why real kicks fall short. Real World → Sports. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, BLU } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Sports · American Football: Field Goal Range';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif', DEG = Math.PI / 180;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }, mod = (x, m) => ((x % m) + m) % m;
  const HAWK = '#2f6fb5', RAM = '#c2492f', GOLD = '#e0b12f', EDGE = '#d4cfe6', GRASS = '#46a653', GRASS2 = '#3f9b4b', SKY = '#eaf4ff';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3, hd = 11) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return;
    const h = Math.min(hd, L * 0.7); line(ctx, x0, y0, x1 - h * 0.6 * Math.cos(a), y1 - h * 0.6 * Math.sin(a), col, lw);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const dim = (ctx, x0, x1, y, s, col = SOFT) => { line(ctx, x0, y - 7, x0, y + 7, col, 2); line(ctx, x1, y - 7, x1, y + 7, col, 2); arrow(ctx, (x0 + x1) / 2, y, x0 + 1, y, col, 2, 8); arrow(ctx, (x0 + x1) / 2, y, x1 - 1, y, col, 2, 8);
    ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.save(); ctx.font = FONT(15); const w = ctx.measureText(s).width; ctx.restore(); U.rr(ctx, (x0 + x1) / 2 - w / 2 - 6, y - 11, w + 12, 22, 7); ctx.fill(); txt(ctx, s, (x0 + x1) / 2, y + 5, col, 15, 'center'); };
  const data = (ctx, list, x, y, col = VIO, size = 18, gap = 27) => list.forEach((s, i) => txt(ctx, s, x, y + i * gap, col, size));
  const ball = (ctx, x, y, s = 1, rot = 0, a = 1) => { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = '#8a4b22'; ctx.beginPath(); ctx.ellipse(0, 0, 9 * s, 5.5 * s, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#5a2f12'; ctx.lineWidth = 1.2; ctx.stroke(); line(ctx, -3.5 * s, 0, 3.5 * s, 0, '#fff', 1.4); ctx.restore(); };

  /* ---- the kick in flight: 25 m/s at 40°, g = 10 (no drag); a version with air drag is precomputed for R8 ---- */
  const V = 25, TH = 40 * DEG, VX = V * Math.cos(TH), VY = V * Math.sin(TH);
  const ideal = t => [VX * t, VY * t - 5 * t * t];
  const DRAG = []; { let x = 0, y = 0, vx = VX, vy = VY; const k = 0.005, dt = 0.01; DRAG.push([0, 0]); while (y >= 0 && DRAG.length < 2000) { const sp = Math.hypot(vx, vy); vx -= k * sp * vx * dt; vy -= (10 + k * sp * vy) * dt; x += vx * dt; y += vy * dt; DRAG.push([x, Math.max(0, y)]); } }
  const dragAt = t => DRAG[clamp(Math.round(t / 0.01), 0, DRAG.length - 1)];
  // one looping flight: slow motion (×0.5), flown up to real time tEnd, then a short hold and a fade back to the tee
  const flight = (tEnd, path = ideal) => { const SLOW = 2, fl = tEnd * SLOW, tt = mod(now(), fl + 1.6);
    if (tt < fl) return { t:tt / SLOW, a:1, p:path(tt / SLOW) };
    if (tt < fl + 1.2) return { t:tEnd, a:tt < fl + 0.8 ? 1 : 1 - (tt - fl - 0.8) / 0.4, p:path(tEnd) };
    return { t:0, a:(tt - fl - 1.2) / 0.4, p:path(0) }; };

  /* ---- side view: tee at (ox, gy), s px per metre; optional posts at distance D ---- */
  const kicker = (ctx, x, gy, k = 0) => { // a plain silhouette: the kicking leg swings through as k goes 0 → 1
    ctx.fillStyle = HAWK; ctx.beginPath(); ctx.arc(x - 22, gy - 62, 8, 0, TAU); ctx.fill(); U.rr(ctx, x - 29, gy - 53, 14, 28, 6); ctx.fill();
    line(ctx, x - 22, gy - 28, x - 26, gy, HAWK, 6); const a = -0.6 + 1.6 * k; line(ctx, x - 20, gy - 28, x - 20 + 28 * Math.sin(a), gy - 28 + 28 * Math.cos(a), HAWK, 6);
    line(ctx, x - 25, gy - 48, x - 40, gy - 34, HAWK, 5); line(ctx, x - 18, gy - 48, x - 6, gy - 40, HAWK, 5); };
  const uprights = (ctx, x, gy, s) => { const bar = gy - 3.05 * s; line(ctx, x, gy, x, bar, '#b8a24a', 6); line(ctx, x, bar, x, gy - 16 * s, GOLD, 5); line(ctx, x - 7, bar, x + 7, bar, GOLD, 6); };
  const side = (ctx, ox, gy, s, o = {}) => { const W = o.w || 880, x0 = o.x0 != null ? o.x0 : 20, f = o.fl || flight(o.tEnd || 1.46, o.path), [bx, by] = f.p;
    ctx.fillStyle = SKY; U.rr(ctx, x0, gy - 16.5 * s - 10, W, 16.5 * s + 10, 12); ctx.fill(); ctx.fillStyle = GRASS; ctx.fillRect(x0, gy, W, 26); ctx.fillStyle = GRASS2; for (let k = 0; k < W / 40; k++) ctx.fillRect(x0 + k * 40, gy + 8, 20, 18);
    if (o.D) uprights(ctx, ox + o.D * s, gy, s);
    if (o.ghost) { ctx.setLineDash([7, 6]); ctx.strokeStyle = 'rgba(120,120,140,.75)'; ctx.lineWidth = 2; ctx.beginPath(); for (let t = 0; t <= 3.25; t += 0.05) { const [x, y] = ideal(t); if (y < 0) break; const px = ox + x * s, py = gy - y * s; t ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.setLineDash([]); }
    if (o.solid) { ctx.strokeStyle = 'rgba(47,111,181,.55)'; ctx.lineWidth = 3; ctx.beginPath(); DRAG.forEach(([x, y], i) => i ? ctx.lineTo(ox + x * s, gy - y * s) : ctx.moveTo(ox + x * s, gy - y * s)); ctx.stroke(); }
    // the holder kneels at the tee; the kicker swings through at the start of each flight
    ctx.fillStyle = '#5d86c4'; ctx.beginPath(); ctx.arc(ox + 18, gy - 30, 7, 0, TAU); ctx.fill(); U.rr(ctx, ox + 12, gy - 23, 13, 22, 5); ctx.fill();
    kicker(ctx, ox, gy, f.t > 0 ? 0.4 + 0.6 * clamp(f.t * 6, 0, 1) : 0);
    for (let j = 1; j <= 8; j++) { const tj = f.t - j * 0.08; if (tj <= 0) break; const [x, y] = (o.path || ideal)(tj); dot(ctx, ox + x * s, gy - y * s, 'rgba(90,60,40,' + (0.55 - j * 0.06).toFixed(2) + ')', 2.6); }
    ball(ctx, ox + bx * s, gy - Math.max(0, by) * s - (f.t ? 0 : 5), 1, f.t * 9, f.a);
    if (o.timer !== false) { ctx.fillStyle = '#2f3445'; U.rr(ctx, x0 + W - 128, gy + 34, 118, 30, 8); ctx.fill(); txt(ctx, 't = ' + f.t.toFixed(2) + ' s', x0 + W - 69, gy + 55, '#fff', 15, 'center'); }
    return f; };
  // launch arrow and angle arc at the tee
  const launch = (ctx, ox, gy) => { arrow(ctx, ox, gy - 5, ox + 110 * Math.cos(TH), gy - 5 - 110 * Math.sin(TH), RAM, 4, 13);
    ctx.strokeStyle = RAM; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ox, gy - 5, 44, -TH, 0); ctx.stroke(); txt(ctx, '40°', ox + 52, gy - 16, RAM, 15); };

  /* ---- top-down view of the field near the posts: yards ya…yb (100 = goal line, 110 = end line) ---- */
  const field = (ctx, x0, y0, w, h, ya, yb) => { const X = yd => x0 + (yd - ya) * w / (yb - ya), ppy = w / (yb - ya);
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
    for (let yd = Math.floor(ya / 5) * 5; yd < yb; yd += 5) { ctx.fillStyle = mod(Math.floor(yd / 5), 2) ? GRASS2 : GRASS; ctx.fillRect(X(yd), y0, ppy * 5 + 1, h); }
    ctx.fillStyle = RAM; ctx.fillRect(X(100), y0, X(110) - X(100), h);
    for (let yd = Math.ceil(ya / 5) * 5; yd <= 100; yd += 5) line(ctx, X(yd), y0, X(yd), y0 + h, 'rgba(255,255,255,' + (yd % 10 ? 0.5 : 0.9) + ')', yd === 100 ? 4 : 2);
    line(ctx, X(110), y0, X(110), y0 + h, '#fff', 4);
    for (let yd = 10; yd <= 90; yd += 10) if (yd > ya && yd < yb) txt(ctx, String(Math.min(yd, 100 - yd)), X(yd), y0 + 20, 'rgba(255,255,255,.85)', 15, 'center');
    ctx.restore(); ctx.strokeStyle = '#2d6b36'; ctx.lineWidth = 3; ctx.strokeRect(x0, y0, w, h); return X; };

  /* ---- top view of the uprights from the ball: ball at (bx, cy), posts D m away, s px/m ---- */
  const DIRS = [-6.5, -2.2, 0.6, 2.6, 5.4];   // fixed kick directions in degrees, the same for every round and value
  const wedge = (ctx, bx, cy, D, s) => { const px = bx + D * s, hw = 2.82 * s;
    ctx.fillStyle = GRASS; U.rr(ctx, 20, cy - 120, 900, 240, 14); ctx.fill(); ctx.fillStyle = '#86b38d'; ctx.fillRect(px, cy - 120, 920 - px - 8, 240); ctx.fillStyle = RAM; ctx.fillRect(px - 10 * 0.9144 * s, cy - 120, 10 * 0.9144 * s, 240); line(ctx, px, cy - 120, px, cy + 120, '#fff', 3);
    for (let k = 1; k * 4.572 * s < px - 30; k++) line(ctx, px - 10 * 0.9144 * s - k * 4.572 * s, cy - 120, px - 10 * 0.9144 * s - k * 4.572 * s, cy + 120, 'rgba(255,255,255,' + (k % 2 ? 0.45 : 0.85) + ')', 2);
    ctx.fillStyle = 'rgba(242,193,78,.28)'; ctx.beginPath(); ctx.moveTo(bx, cy); ctx.lineTo(px + 60, cy - hw * (D + 60 / s) / D); ctx.lineTo(px + 60, cy + hw * (D + 60 / s) / D); ctx.closePath(); ctx.fill();
    line(ctx, bx, cy, px, cy - hw, GOLD, 2); line(ctx, bx, cy, px, cy + hw, GOLD, 2);
    line(ctx, px, cy - hw, px, cy + hw, GOLD, 6); dot(ctx, px, cy - hw, '#b8902c', 6); dot(ctx, px, cy + hw, '#b8902c', 6);
    // kicks in fixed directions, one after another, each with a dotted trail
    const per = 1.6, i = Math.floor(mod(now(), per * DIRS.length) / per), k = ease(mod(now(), per) / 1.3), a = DIRS[i] * DEG, L = (D * s + 50) * k;
    for (let j = 1; j <= 6; j++) { const q = Math.max(0, L - j * 14); dot(ctx, bx + q * Math.cos(a), cy + q * Math.sin(a), 'rgba(255,255,255,' + (0.7 - j * 0.1).toFixed(2) + ')', 2.5); }
    ball(ctx, bx + L * Math.cos(a), cy + L * Math.sin(a), 1, a);
    dot(ctx, bx - 14, cy - 10, '#5d86c4', 7); dot(ctx, bx - 20, cy + 6, HAWK, 7); };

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

  /* ---- round pictures ---- */
  // R1: top-down layout of the kick: snap from the 30 back 7 yards to the holder, then the kick to the posts on the end line
  const r1 = ctx => { const y0 = 206, h = 150, X = field(ctx, 40, y0, 880, h, 55, 112), cy = y0 + h / 2, per = 4.2, tt = mod(now(), per);
    line(ctx, X(70), y0, X(70), y0 + h, 'rgba(70,130,230,.95)', 3); line(ctx, X(110), cy - 18, X(110), cy + 18, GOLD, 6); dot(ctx, X(110), cy - 18, '#b8902c', 5); dot(ctx, X(110), cy + 18, '#b8902c', 5);
    [-0.3, -0.15, 0, 0.15, 0.3].forEach(d => { dot(ctx, X(69), cy + d * h, HAWK, 5); dot(ctx, X(71.2), cy + d * h, RAM, 5); });
    dot(ctx, X(63) + 4, cy - 12, '#5d86c4', 6); dot(ctx, X(60), cy - 4, HAWK, 6);
    let bx, sc = 1; if (tt < 0.7) bx = X(70) + (X(63) - X(70)) * ease(tt / 0.6); else if (tt < 1.3) bx = X(63); else { const k = ease((tt - 1.3) / 1.8); bx = X(63) + (X(110) - X(63)) * k; sc = 1 + 0.8 * Math.sin(Math.PI * k); }
    if (tt > 1.3 && tt < 3.1) for (let j = 1; j <= 6; j++) { const k = ease((tt - 1.3 - j * 0.08) / 1.8); if (k <= 0) break; dot(ctx, X(63) + (X(110) - X(63)) * k, cy, 'rgba(255,255,255,' + (0.7 - j * 0.1).toFixed(2) + ')', 2.5); }
    ball(ctx, bx, cy, sc, 0, tt > 3.6 ? 1 - (tt - 3.6) / 0.6 : 1);
    dim(ctx, X(63), X(70), y0 + h + 26, '7 yd', HAWK); dim(ctx, X(70), X(100), y0 + h + 26, '30 yd', SOFT); dim(ctx, X(100), X(110), y0 + h + 26, '10 yd', RAM);
  };
  // R2: side view of a 47-yard kick: posts at the far end, the distance marked in yards only
  const S = 13, OX = 70, GY = 430;
  const r2 = ctx => { side(ctx, OX, GY, S, { D:43 }); dim(ctx, OX, OX + 43 * S, GY + 50, '47 yd', HAWK); data(ctx, ['1 yd = 0.9144 m'], 40, 160, VIO, 20); };
  // R3: launch at 25 m/s and 40°; the flight is shown only over its first part
  const r3 = ctx => { side(ctx, OX, GY, S, { tEnd:1.46 }); launch(ctx, OX, GY); data(ctx, ['v = 25 m/s (90 km/h)', 'θ = 40°', 'g = 10 m/s²'], 40, 150, VIO, 18); };
  // R4: the posts 43 m away; the student's height is drawn as a dashed mark and a ghost ball at the posts
  const r4 = (ctx, v) => { side(ctx, OX, GY, S, { D:43, tEnd:1.46 }); launch(ctx, OX, GY); data(ctx, ['x = 43 m', 'v = 25 m/s, θ = 40°', 'g = 10 m/s²'], 40, 150, VIO, 18);
    const px = OX + 43 * S, hy = GY - clamp(v, 0, 16) * S; ctx.setLineDash([6, 5]); line(ctx, px - 70, hy, px + 70, hy, VIO, 2.5); ctx.setLineDash([]); ball(ctx, px, hy, 1, 0, 0.45);
    txt(ctx, '3.05 m', px + 14, GY - 3.05 * S + 5, '#8a7420', 14); };
  // R5: side view of a kick that clears the bar (height only; nothing about direction)
  const r5 = ctx => { side(ctx, 70, 330, 6.4, { D:43, tEnd:1.46, x0:20, w:480 }); data(ctx, ['3.05 m'], 356, 316, '#8a7420', 15); };
  // R6/R7: top view from the ball to the uprights 5.64 m apart, to scale
  const r67 = D => ctx => { wedge(ctx, 80, 330, D, 11); dim(ctx, 80, 80 + D * 11, 470, D + ' m', HAWK); ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, 80 + D * 11 + 10, 330 - 31 - 48, 76, 26, 8); ctx.fill(); txt(ctx, '5.64 m', 80 + D * 11 + 48, 330 - 31 - 29, '#8a7420', 16, 'center'); };
  // R8: the no-drag path (dashed) and a real kick with air drag (solid), the ball flying along the real one
  const r8 = ctx => { const s = 6.8, ox = 40, gy = 360; side(ctx, ox, gy, s, { x0:20, w:480, ghost:true, solid:true, path:dragAt, tEnd:2.9, timer:false });
    dim(ctx, ox, ox + 61.5 * s, gy + 50, '61.5 m', SOFT); };

  /* ================= H184 · Field Goal Range ================= */
  G('w-sport')('H184', 'spfbfg', '🥅', 'Field Goal Range', 'Projectiles and Angles: R = v² sin 2θ ÷ g, y = x tan θ − gx² ÷ (2v² cos²θ)',
    'A field goal is worth 3 points if the ball passes <b>over the crossbar</b> (3.05 m high) and <b>between the uprights</b>, which stand 5.64 m apart on the end line. The kick distance is measured from where the holder places the ball, so it is longer than the yard line suggests. Without air, a ball launched at speed v and angle θ follows a <b>parabola</b>: its range is R = v² sin 2θ ÷ g and its height after a horizontal distance x is y = x tan θ − gx² ÷ (2v² cos²θ). Seen from far away the gap between the uprights looks <b>narrower</b>: its angle is 2 × tan⁻¹(half-width ÷ distance), so long kicks need very accurate aim. Real balls also feel <b>air drag</b> and wind.',
    'kick distance = yard line + end zone + hold      1 yd = 0.9144 m      R = v² sin 2θ ÷ g      y = x tan θ − gx² ÷ (2v² cos²θ)      angle = 2 × tan⁻¹(2.82 ÷ d)',
    'Add the 10-yard end zone and the 7-yard hold to the yard line. For the angle, half the gap is 5.64 ÷ 2 = 2.82 m; use tan⁻¹ (inverse tan) on your calculator in degrees and double it.',
    'Stand 5 m and then 20 m from a doorway and hold a ruler at arm\'s length: measure how wide the door looks each time. Then roll a ball through the doorway from both distances and count how many of 10 tries go through.',
    [ pic('How long is the kick?', 'The ball is snapped from the opponent\'s <b>30-yard line</b>. The holder places it <b>7 yards</b> further back, and the posts stand on the end line, <b>10 yards</b> behind the goal line. How long is the kick, in yards?', 47, [0, 70, 1, 'kick distance (yd)'],
        'Kick distance = 30 + 10 + 7 = 47 yards: the yard line, plus the end zone, plus the hold.', r1),
      pic('Yards to metres', 'One yard is <b>0.9144 m</b>. How long is the <b>47-yard</b> kick in metres, to one decimal place?', 43, [0, 70, 0.1, 'kick distance (m)'],
        '47 × 0.9144 = 42.98 m, which is 43.0 m to one decimal place.', r2),
      pic('Range without air', 'The kicker launches the ball at <b>25 m/s</b> (90 km/h) at <b>40°</b> above the ground. Ignoring air (g = 10 m/s²), how far would it travel before landing, to the nearest 0.5 m?', 61.5, [0, 100, 0.5, 'range (m)'],
        'R = v² sin 2θ ÷ g = 25² × sin 80° ÷ 10 = 625 × 0.9848 ÷ 10 ≈ 61.55 m, which is 61.5 m to the nearest 0.5 m.', r3),
      pic('Over the bar?', 'The same kick (<b>25 m/s</b> at <b>40°</b>, g = 10 m/s², no air) reaches the posts <b>43 m</b> away. How high is the ball there, to one decimal place?', 10.9, [0, 16, 0.1, 'height at the posts (m)'],
        'y = x tan θ − gx² ÷ (2v² cos²θ) = 43 × 0.839 − 10 × 43² ÷ (2 × 625 × 0.766²) ≈ 36.08 − 25.21 ≈ 10.9 m, far above the 3.05 m crossbar.', r4),
      chp('What else must be right?', 'The kick is easily high enough to clear the <b>3.05 m</b> crossbar. What else must be right for the field goal to count?',
        ['Only the height matters', 'The direction: between the uprights', 'The ball must land in the end zone', 'The ball must spin faster'], 2,
        'The ball must also pass between the uprights, which are 5.64 m apart. Height gets it over the bar; direction gets it through the gap.', r5),
      pic('The angle to aim at', 'From <b>43 m</b> away, the uprights are <b>5.64 m</b> apart, centred on the ball\'s line. What angle do they span as seen from the ball, in degrees, to one decimal place?', 7.5, [0, 20, 0.1, 'angle (°)'],
        'Half the gap is 5.64 ÷ 2 = 2.82 m. Angle = 2 × tan⁻¹(2.82 ÷ 43) = 2 × tan⁻¹(0.0656) ≈ 2 × 3.75° ≈ 7.5°.', r67(43)),
      pic('A 60-yard try', 'A 60-yard kick starts about <b>55 m</b> from the posts. What angle do the <b>5.64 m</b> uprights span from there, in degrees, to one decimal place?', 5.9, [0, 20, 0.1, 'angle (°)'],
        'Angle = 2 × tan⁻¹(2.82 ÷ 55) = 2 × tan⁻¹(0.0513) ≈ 2 × 2.94° ≈ 5.9°. The target looks narrower, so the aim must be more exact.', r67(55)),
      chp('Why real kicks fall short', 'Without air the kick would land <b>61.5 m</b> away, but real kicks like it land well short of that. What is the main reason?',
        ['Gravity gets weaker high above the field', 'Air drag and wind slow the ball', 'The ball gets heavier as it flies', 'The posts pull the ball down towards them'], 2,
        'Air pushes against the moving ball (drag), taking away speed all through the flight, and a headwind makes it worse. Gravity stays about 10 m/s² and the ball\'s mass does not change.', r8) ]);
})();
