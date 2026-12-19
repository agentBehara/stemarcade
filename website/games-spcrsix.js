/* ================= Real World · Sports · Cricket: Six or Caught? (syllabus topic H200) =================
   Side view of a fictional ground drawn to scale (10 px per metre): the batter on the left, distance marks every 10 m,
   the boundary rope at 70 m and a fielder standing just inside it with a shaded band showing how high she can reach.
   The ball leaves the bat with a dotted trail and its two velocity arrows: the horizontal one stays the same, the
   vertical one shrinks as gravity slows the climb. Heights are measured from the bat, about 1 m above the grass.
   Eight rounds: range with no air, time to reach the rope, height at the rope, six or catch, range at 25°, whether that
   lower hit can be caught, the highest point, and why real hits fall short. Motion shows only the first 0.7 s of each
   hit (no landing, no peak, nothing at the rope), so no picture acts out an answer; the student's value is drawn as a
   flag, a ghost ball, a level line or a shaded time. Only the last round, about air drag, flies whole paths. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, ORG, BLU } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Real World · Sports · Cricket';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const word = (ctx, key, x, y, col = SOFT, size = 15, align = 'left', maxW = 200) => { const s = T(key); ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { size: w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, color:col, align }); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const limb = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.stroke(); ctx.lineCap = 'butt'; };
  const cball = (ctx, x, y, r = 6, spin = 0.5) => { circ(ctx, x, y, r, '#b8322a', '#7c1f19', 1.2); ctx.save(); ctx.translate(x, y); ctx.rotate(spin);
    ctx.strokeStyle = '#f3e3c8'; ctx.lineWidth = Math.max(1, r * 0.16); ctx.beginPath(); ctx.moveTo(-r * 0.92, -r * 0.18); ctx.lineTo(r * 0.92, -r * 0.18); ctx.moveTo(-r * 0.92, r * 0.18); ctx.lineTo(r * 0.92, r * 0.18); ctx.stroke(); ctx.restore(); };
  const ease = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };

  /* ---- the hit: 30 m/s at an angle, g = 10 m/s², launched from the bat (1 m above the grass) ---- */
  const V = 30, HB = 1, DEG = Math.PI / 180;
  const pos = (th, t) => [V * Math.cos(th * DEG) * t, HB + V * Math.sin(th * DEG) * t - 5 * t * t];   // [x (m), height above grass (m)]

  /* ---- a view of the ground: S px per metre, metre xmin at the box's left edge, grass line at gy ---- */
  const view = (bx, by, bw, bh, S, xmin, gy) => ({ bx, by, bw, bh, S, X:m => bx + 20 + (m - xmin) * S, Y:h => gy - h * S, gy, xmax:xmin + (bw - 20) / S });
  const MAIN = view(20, 196, 920, 232, 10, -6, 398);
  const CROWD = Array.from({ length:44 }, (_, i) => [fr(Math.sin(i * 12.9898) * 43758.5), fr(Math.sin(i * 78.233) * 12345.6), ['#c95f4a', '#4a7cc9', '#e2b13c', '#5aa36b', '#8b6bc4'][i % 5]]);
  const ground = (ctx, W, o = {}) => { const { bx, by, bw, bh, X, Y, gy } = W; ctx.save(); U.rr(ctx, bx, by, bw, bh, 16); ctx.clip();
    const g = ctx.createLinearGradient(0, by, 0, gy); g.addColorStop(0, '#bfe0f7'); g.addColorStop(1, '#eaf5fd'); ctx.fillStyle = g; ctx.fillRect(bx, by, bw, bh);
    // a stand beyond the rope, crowd jiggling
    const sx = X(74); ctx.fillStyle = '#9aa5b8'; ctx.beginPath(); ctx.moveTo(sx, gy); ctx.lineTo(sx + 18, Y(9)); ctx.lineTo(bx + bw, Y(9)); ctx.lineTo(bx + bw, gy); ctx.closePath(); ctx.fill();
    CROWD.forEach(([a, b, c], i) => { const x = sx + 22 + a * (bx + bw - sx - 26), y = Y(1 + b * 7); if (x < bx + bw - 4) circ(ctx, x, y + 1.1 * Math.sin(now() * 1.4 + i), cl(W.S * 0.3, 2, 4), c); });
    ctx.fillStyle = '#6fb35f'; ctx.fillRect(bx, gy, bw, by + bh - gy); ctx.fillStyle = '#5ea24f'; for (let m = Math.ceil(W.xmax / 10) * 10; m > -20; m -= 10) ctx.fillRect(X(m), gy, 5 * W.S, by + bh - gy);
    ctx.fillStyle = '#d9c38f'; ctx.fillRect(X(-2.5), gy, 5 * W.S, 4);
    // the boundary rope at 70 m
    ctx.fillStyle = '#e8edf6'; ctx.beginPath(); ctx.ellipse(X(70), gy, Math.max(3, W.S * 0.35), Math.max(3, W.S * 0.3), 0, Math.PI, TAU); ctx.fill(); ctx.strokeStyle = '#5d6a86'; ctx.lineWidth = 2; ctx.stroke();
    if (!o.noTicks) for (let m = 0, st = W.S >= 20 ? 2 : 10; m <= W.xmax; m += st) { if (X(m) < bx + 10 || X(m) > bx + bw - 30) continue; line(ctx, X(m), gy + 2, X(m), gy + 8, '#2f5c2a', 1.5); U.text(ctx, String(m), X(m), gy + 22, { size:12, color:'#1f3d1c', align:'center' }); }
    if (!o.noTicks) U.text(ctx, 'm', bx + bw - 12, gy + 22, { size:12, color:'#1f3d1c', align:'right' });
    ctx.restore(); ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 2; U.rr(ctx, bx, by, bw, bh, 16); ctx.stroke(); };

  /* ---- people about to scale (a figure is 47 units tall; never drawn smaller than 0.5 px a unit), feet on the grass ---- */
  const SKIN = '#b57a52', unit = W => Math.max(0.5, W.S * 1.8 / 47);
  const batter = (ctx, W, swing) => { const k = unit(W), x = W.X(-0.6), y = W.gy, u = (v => v * k);
    limb(ctx, [[x - u(6), y], [x, y - u(16)]], '#e9e9e4', u(4.5)); limb(ctx, [[x + u(6), y], [x, y - u(16)]], '#e9e9e4', u(4.5));
    limb(ctx, [[x, y - u(16)], [x + u(1), y - u(34)]], '#2f6fb5', u(9)); circ(ctx, x + u(2), y - u(41), u(5.5), SKIN); ctx.fillStyle = '#1d3f73'; ctx.beginPath(); ctx.arc(x + u(2), y - u(42), u(6.5), Math.PI, TAU); ctx.fill();
    const a = -2.4 + 2.9 * swing, hx = x + u(6), hy = y - u(26); limb(ctx, [[x + u(1), y - u(32)], [hx, hy]], '#2f6fb5', u(3.5));
    limb(ctx, [[hx, hy], [hx + u(26) * Math.cos(a), hy + u(26) * Math.sin(a)]], '#d9b26a', u(4.5)); };
  // the fielder just inside the rope; the shaded band is her reach, up to 3 m above the grass at the top of a jump (0.4 m)
  const FX = 68.6, REACH = 3, JMAX = 0.4;
  const fielder = (ctx, W, jump = 0) => { const k = unit(W), u = (v => v * k), x = W.X(FX), lift = jump * JMAX * W.S, y = W.gy - lift;
    ctx.fillStyle = 'rgba(194,73,47,.16)'; ctx.fillRect(W.X(FX - 1.3), W.Y(REACH), 2.6 * W.S, REACH * W.S); line(ctx, W.X(FX - 1.6), W.Y(REACH), W.X(FX + 1.6), W.Y(REACH), '#c2492f', 2);
    limb(ctx, [[x - u(5), y], [x, y - u(16)]], '#e9e9e4', u(4.5)); limb(ctx, [[x + u(5), y], [x, y - u(16)]], '#e9e9e4', u(4.5));
    limb(ctx, [[x, y - u(16)], [x, y - u(34)]], '#c2492f', u(9)); circ(ctx, x, y - u(41), u(5.5), SKIN);
    const hy = W.Y(REACH - JMAX) - lift; limb(ctx, [[x, y - u(33)], [x - u(4), (y - u(33) + hy) / 2], [x - u(2), hy]], '#c2492f', u(3.5)); limb(ctx, [[x, y - u(33)], [x + u(4), (y - u(33) + hy) / 2], [x + u(2), hy]], '#c2492f', u(3.5)); };
  const bob = () => 0.15 * Math.abs(Math.sin(now() * 2.2));   // a small bounce on her toes (fraction of a full jump)

  /* ---- the launch on a loop: the bat swings, the ball flies for its first 0.7 s (in slow motion ×2), then the loop starts again;
     the horizontal arrow keeps its length, the vertical arrow shrinks as the ball climbs ---- */
  const SHOW = 0.7, SLOWF = 2, PER = 3.4;
  const launch = (ctx, W, th, o = {}) => { const u = fr(now() / PER + 0.42) * PER, sw = u < 0.5 ? 0 : u < 0.8 ? ease((u - 0.5) / 0.3) : 1, t = u < 0.8 ? -1 : Math.min(SHOW, (u - 0.8) / SLOWF);
    batter(ctx, W, u < 0.5 ? 0 : sw); if (t < 0) { cball(ctx, W.X(-1.2), W.Y(HB) + 2, Math.max(3.5, W.S * 0.5), 0); return; }
    const fade = cl((SHOW - t) / 0.12, 0, 1);
    for (let k = 1; k <= 9; k++) { const q = t - k * 0.06; if (q < 0) break; const [a, b] = pos(th, q); circ(ctx, W.X(a), W.Y(b), Math.max(1.6, W.S * 0.2), 'rgba(255,255,255,' + (0.9 - k * 0.08).toFixed(2) + ')'); }
    const [x, y] = pos(th, t), px = W.X(x), py = W.Y(y); ctx.globalAlpha = fade; cball(ctx, px, py, Math.max(3.5, W.S * 0.55), now() * 8);
    if (o.arrows !== false) { const sc = W.S * 0.12 * 10 / 6, vx = V * Math.cos(th * DEG), vy = V * Math.sin(th * DEG) - 10 * t;
      arrow(ctx, px, py, px + vx * sc, py, '#2f6fb5', 3); if (vy * sc > 3) arrow(ctx, px, py, px, py - vy * sc, ORG, 3); }
    ctx.globalAlpha = 1; };
  const angleMark = (ctx, W, th) => { const x = W.X(0), y = W.Y(HB); ctx.setLineDash([4, 4]); line(ctx, x, y, x + 70, y, SOFT, 1.5); ctx.setLineDash([]);
    ctx.strokeStyle = SOFT; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 46, -th * DEG, 0); ctx.stroke(); txt(ctx, th + '°', x + 52, y - 10, INK, 15); };
  const given = (ctx, list, x = 40, y = 150) => { list.forEach(g => { ctx.save(); ctx.font = FONT(19); const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 21, w, 34, 17); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size:19, color:VIO }); x += w + 12; }); };
  const scene = (ctx, th, o = {}) => { ground(ctx, MAIN); fielder(ctx, MAIN, bob()); angleMark(ctx, MAIN, th); launch(ctx, MAIN, th, o); };

  /* ---- the student's value on the field ---- */
  // a flag on the grass at v metres
  const flag = (ctx, W, v) => { const m = cl(v, -5, W.xmax - 1), x = W.X(m), y = W.gy, f = 1 + 0.08 * Math.sin(now() * 3);
    line(ctx, x, y, x, y - 46, INK, 2.5); ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(x, y - 46); ctx.lineTo(x + 22 * f, y - 39); ctx.lineTo(x, y - 32); ctx.closePath(); ctx.fill(); };
  // the time bar under the field
  const timebar = (ctx, v, max, step) => { const TX0 = 150, TX1 = 880, TX = t => TX0 + (TX1 - TX0) * t / max, y = 466;
    ctx.fillStyle = '#fff'; U.rr(ctx, 20, 436, 920, 74, 14); ctx.fill(); ctx.strokeStyle = '#c9c2df'; ctx.lineWidth = 2; ctx.stroke();
    word(ctx, 'your time', 32, y + 6, VIO, 14, 'left', 110); ctx.fillStyle = '#eeeaf8'; U.rr(ctx, TX0, y - 11, TX1 - TX0, 22, 8); ctx.fill();
    const vv = cl(v, 0, max); if (vv > 0.01) { ctx.fillStyle = 'rgba(123,92,255,.35)'; U.rr(ctx, TX0, y - 11, TX(vv) - TX0, 22, 8); ctx.fill();
      const c = TX0 + (TX(vv) - TX0) * Math.min(1, fr(now() / 2.6) / 0.85); ctx.fillStyle = 'rgba(58,47,176,.5)'; ctx.fillRect(c - 2, y - 11, 4, 22); }
    line(ctx, TX(vv), y - 15, TX(vv), y + 15, VIO, 3);
    for (let k = 0; k <= Math.round(max / step); k++) { const t = k * step, x = TX(t); line(ctx, x, y + 11, x, y + 17, SOFT, 1.5); U.text(ctx, fmt(t), x, y + 31, { size:12, color:SOFT, align:'center' }); }
    U.text(ctx, 's', TX1 + 18, y + 31, { size:12, color:SOFT }); };
  // a height ruler (heights above the bat) at a distance, with a ghost ball at the student's height
  const ruler = (ctx, W, m, v, top) => { const x = W.X(m) + 16; line(ctx, x, W.Y(HB), x, W.Y(HB + top), INK, 2);
    for (let h = 0; h <= top; h++) { line(ctx, x, W.Y(HB + h), x + (h % 2 ? 5 : 9), W.Y(HB + h), INK, 1.5); if (!(h % 2)) U.text(ctx, String(h), x + 12, W.Y(HB + h) + 4, { size:11, color:INK, bg:'rgba(255,255,255,.7)' }); }
    const hv = cl(v, -1, top), y = W.Y(HB + hv); ctx.setLineDash([3, 3]); line(ctx, W.X(m) - 14, y, x, y, VIO, 2); ctx.setLineDash([]);
    ctx.globalAlpha = 0.55 + 0.2 * Math.sin(now() * 2); circ(ctx, W.X(m), y, 6, null, VIO, 2.5); ctx.globalAlpha = 1; };

  /* ---- four-option rounds: the picture on the left (x < 505), the options on the right ---- */
  const wrap = (ctx, s, maxW, size) => { ctx.save(); ctx.font = FONT(size); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); ctx.restore(); return rows; };
  const fits = (ctx, rows, size, W) => { ctx.save(); ctx.font = FONT(size); const ok = rows.every(q => ctx.measureText(q).width <= W); ctx.restore(); return ok; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 542, y + 45, on ? '#fff' : VIO, 20, 'center'); const s = T(o); let size = 19, rows = wrap(ctx, s, 340, size);
      while ((rows.length > 2 || !fits(ctx, rows, size, 350)) && size > 11) { size--; rows = wrap(ctx, s, 340, size); }
      rows.slice(0, 2).forEach((q, j) => txt(ctx, q, 566, y + 37 + (j - (rows.length > 1 ? 0.5 : 0)) * (size + 4) + size * 0.35, on ? '#fff' : INK, size)); }); };
    return r; };
  // a close view of the rope for the choice rounds: 61 m to 76 m, 30 px per metre
  const ROPE = view(20, 160, 485, 320, 30, 61, 440);

  /* ---- round pictures ---- */
  const r1 = (ctx, v) => { scene(ctx, 30); flag(ctx, MAIN, v); given(ctx, ['v = 30 m/s', 'g = 10 m/s²', 'R = v² sin 2θ ÷ g']); };
  const r2 = (ctx, v) => { scene(ctx, 30); given(ctx, ['30 m/s', '30°', '70 m']); timebar(ctx, v, 4, 0.5); };
  const r3 = (ctx, v) => { scene(ctx, 30); ruler(ctx, MAIN, 70, v, 12); given(ctx, ['t = 2.69 s', 'h = v sinθ · t − 5t²']); };
  // R4 (choice): the rope seen close up; the fielder jumps to her full reach; no ball is shown
  const r4 = ctx => { ground(ctx, ROPE); fielder(ctx, ROPE, Math.max(0, Math.sin(now() * 1.8))); const x = ROPE.X(FX) - 110;
    line(ctx, x, ROPE.Y(0), x, ROPE.Y(6), INK, 2); for (let h = 0; h <= 6; h++) { line(ctx, x, ROPE.Y(h), x + 8, ROPE.Y(h), INK, 1.5); U.text(ctx, String(h), x - 6, ROPE.Y(h) + 4, { size:12, color:INK, align:'right' }); }
    U.text(ctx, 'm', x - 6, ROPE.Y(6) - 14, { size:12, color:INK, align:'right' }); given(ctx, ['4.1 m', '3 m'], 40, 196); };
  const r5 = (ctx, v) => { scene(ctx, 25); flag(ctx, MAIN, v); given(ctx, ['v = 30 m/s', 'θ = 25°', 'sin 50° ≈ 0.766']); };
  // R6 (choice): the rope close up; the fielder ready on her toes; no ball is shown
  const r6 = ctx => { ground(ctx, ROPE); fielder(ctx, ROPE, bob()); given(ctx, ['68.9 m', '70 m'], 40, 196); };
  // R7: the student's height as a level line across the sky
  const r7 = (ctx, v) => { scene(ctx, 30); const y = MAIN.Y(HB + cl(v, 0, 18)); ctx.setLineDash([10, 6]); ctx.lineDashOffset = -now() * 8; line(ctx, MAIN.X(-4), y, MAIN.X(80), y, VIO, 2.5); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    given(ctx, ['v sin 30° = 15 m/s', 'H = (v sinθ)² ÷ 2g']); };
  // R8 (choice): the whole path with no air (dashed) and a real hit slowed by air (solid); air streaks drift past
  const TLAND = (15 + Math.sqrt(15 * 15 + 20 * HB)) / 10;   // no-air flight time down to the grass
  const SMALL = view(20, 160, 485, 320, 5.4, -8, 420);
  const dragPath = (() => { const p = []; let x = 0, y = HB, vx = V * Math.cos(30 * DEG), vy = V * Math.sin(30 * DEG); const k = 0.012, dt = 0.02;
    while (y >= 0 && p.length < 800) { p.push([x, y]); const s = Math.hypot(vx, vy); vx -= k * s * vx * dt; vy -= (10 + k * s * vy) * dt; x += vx * dt; y += vy * dt; } return p; })();
  const AIR = Array.from({ length:26 }, (_, i) => [fr(Math.sin(i * 41.3) * 9973.1), fr(Math.sin(i * 7.7) * 3141.5)]);
  const r8 = ctx => { const W = SMALL; ground(ctx, W); batter(ctx, W, 1);
    ctx.setLineDash([5, 6]); ctx.strokeStyle = 'rgba(47,111,181,.9)'; ctx.lineWidth = 2.5; ctx.beginPath(); for (let k = 0; k <= 60; k++) { const [a, b] = pos(30, k / 60 * TLAND); k ? ctx.lineTo(W.X(a), W.Y(b)) : ctx.moveTo(W.X(a), W.Y(b)); } ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = '#c2492f'; ctx.lineWidth = 3; ctx.beginPath(); dragPath.forEach(([a, b], i) => i ? ctx.lineTo(W.X(a), W.Y(b)) : ctx.moveTo(W.X(a), W.Y(b))); ctx.stroke();
    const k = Math.floor(fr(now() / 4 + 0.3) * dragPath.length), [bx, by] = dragPath[k]; cball(ctx, W.X(bx), W.Y(by), 5, now() * 6);
    AIR.forEach(([a, b], i) => { const x = W.bx + W.bw - fr(a + now() * 0.12) * (W.bw - 20), y = W.by + 20 + b * (W.gy - W.by - 40); line(ctx, x, y, x + 12, y, 'rgba(90,110,150,.35)', 2); }); };

  /* ================= H200 · Six or Caught? ================= */
  G('w-sport')('H200', 'spcrsix', '🏏', 'Six or Caught?', 'Projectile Motion: Range = v² sin 2θ ÷ g',
    'Once the ball leaves the bat it is a <b>projectile</b>. Split its velocity into a horizontal part, v cos θ, which stays the same, and a vertical part, v sin θ, which gravity slows by 10 m/s every second. With no air, the <b>range</b> back to the bat\'s height is v² sin 2θ ÷ g and the <b>highest point</b> is (v sin θ)² ÷ 2g. The time to reach a distance is that distance ÷ v cos θ, and the height then is v sin θ · t − ½gt². A hit is a <b>six</b> if it clears the rope without being caught, so its height at the rope matters as much as its range. Real balls also feel <b>air drag</b>, which takes away speed all the time.',
    'vx = v cos θ      vy = v sin θ      range R = v² sin 2θ ÷ g      t = x ÷ (v cos θ)      h = v sin θ · t − ½ g t²      highest point H = (v sin θ)² ÷ 2g',
    'Split the speed into v cos θ (across, constant) and v sin θ (up, slowed by g). Use the horizontal part to find the time, then the vertical part to find the height.',
    'Throw a soft ball at different angles with the same effort and mark where it lands. Which angle goes farthest? Is it 45°, or a little lower because of the air?',
    [ pic('Clear the rope?', 'A batter hits the ball at <b>30 m/s</b> at <b>30°</b> above the ground. With no air, how far does it travel before it comes back down to the height it was hit from? Use R = v² sin 2θ ÷ g with g = <b>10 m/s²</b>.', 77.9, [0, 90, 0.1, 'range (m)'],
        'R = 30² × sin 60° ÷ 10 = 900 × 0.866 ÷ 10 ≈ 77.9 m, beyond the 70 m rope if nothing stops it.', r1),
      pic('Time to the rope', 'The same hit: <b>30 m/s</b> at <b>30°</b>. The rope is <b>70 m</b> away. The horizontal speed is v cos 30° and does not change. How long does the ball take to reach the rope?', 2.69, [0, 4, 0.01, 'time to the rope (s)'],
        'vx = 30 × cos 30° ≈ 25.98 m/s. t = 70 ÷ 25.98 ≈ 2.69 s.', r2),
      pic('Height at the rope', 'At the rope, <b>2.69 s</b> after the hit, how high is the ball above the bat? Use h = v sin θ · t − 5t² (with v sin 30° = <b>15 m/s</b>).', 4.1, [0, 12, 0.1, 'height above the bat (m)'],
        'h = 15 × 2.69 − 5 × 2.69² ≈ 40.4 − 36.3 ≈ 4.1 m above the bat.', r3),
      chp('Six or caught?', 'At the rope the ball is <b>4.1 m</b> above the bat, and the bat is about <b>1 m</b> above the grass. The fielder at the rope can reach <b>3 m</b> above the grass. What happens?', ['She catches it at full stretch above her head', 'It sails over her hands: six', 'It lands short of the rope', 'It drops onto the rope on the way down: four runs'], 2,
        'The ball is about 4.1 + 1 = 5.1 m above the grass at the rope, well above her 3 m reach, and it is still flying, so it lands beyond the rope for six.', r4),
      pic('A lower hit', 'Now the batter hits at the same <b>30 m/s</b> but at <b>25°</b>. With no air, what is the range? (sin 50° ≈ 0.766)', 68.9, [0, 90, 0.1, 'range at 25° (m)'],
        'R = 900 × sin 50° ÷ 10 = 900 × 0.766 ÷ 10 ≈ 68.9 m.', r5),
      chp('Catch on?', 'The <b>25°</b> hit comes down after about <b>68.9 m</b>, and the rope is at <b>70 m</b>. What does that mean for the fielder at the rope?', ['It still clears the rope, so it is a six anyway', 'It lands inside the rope, so she can catch it', 'It bounces once and rolls over the rope for four runs', 'It keeps rising and never comes back down'], 2,
        '68.9 m is about a metre short of the 70 m rope, so the ball comes down inside the field, where a fielder at the rope can catch it.', r6),
      pic('Highest point', 'Back to the <b>30°</b> hit at <b>30 m/s</b>. The upward speed is v sin 30° = 15 m/s. How high above the bat is its highest point? Use H = (v sin θ)² ÷ 2g.', 11.25, [0, 18, 0.05, 'highest point (m)'],
        'H = 15² ÷ (2 × 10) = 225 ÷ 20 = 11.25 m above the bat.', r7),
      chp('Real hits fall short', 'Measured hits travel less far than these numbers say. What is the main reason, and what does it mean for batters?', ['Gravity gets stronger the farther the ball is from the bat', 'Air drag slows it, so batters need more speed', 'The spinning ball gets heavier, so it drops sooner', 'The boundary rope pulls the ball down towards it'], 2,
        'Air drag takes speed away all through the flight, so the real path is lower and shorter than the no-air parabola. Batters need extra bat speed (and timing) to clear the rope.', r8) ]);
})();
