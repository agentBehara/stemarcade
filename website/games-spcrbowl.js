/* ================= Real World · Sports · Cricket: Fast Bowler Reaction (syllabus topic H199) =================
   Side view of a pitch drawn to scale (18 m from the bowler's hand to the batter): a generic bowler whose arm turns
   over, a batter in helmet, pads and gloves, stumps at both ends. The ball flies in slow motion with a dotted trail,
   bounces 12 m from the release and rises to the bat. A time bar under the field shades the student's own time.
   Eight rounds: km/h → m/s, the time over 18 m at 40 m/s, the time to the bounce, the time after the bounce at a lower
   speed, the total time, why batters watch the release, a spinner's time, and why batters wear protective gear.
   Motion comes from the given speeds only (the ball keeps 40 m/s where the round says so, and slows to 34 m/s after
   the bounce where the round says so); no timer shows the real time, and nothing stops or lines up at an answer. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, ORG, BLU } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Real World · Sports · Cricket';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const word = (ctx, key, x, y, col = SOFT, size = 15, align = 'left', maxW = 200) => { const s = T(key); ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { size: w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, color:col, align }); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const limb = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.stroke(); ctx.lineCap = 'butt'; };
  const cball = (ctx, x, y, r = 6, spin = 0.5) => { circ(ctx, x, y, r, '#b8322a', '#7c1f19', 1.2); ctx.save(); ctx.translate(x, y); ctx.rotate(spin);
    ctx.strokeStyle = '#f3e3c8'; ctx.lineWidth = Math.max(1, r * 0.16); ctx.beginPath(); ctx.moveTo(-r * 0.92, -r * 0.18); ctx.lineTo(r * 0.92, -r * 0.18); ctx.moveTo(-r * 0.92, r * 0.18); ctx.lineTo(r * 0.92, r * 0.18); ctx.stroke(); ctx.restore(); };

  /* ---- the field to scale: PXM pixels per metre, release at x0, the bat 18 m further on ---- */
  const GY = 384, X0 = 128, PXM = (868 - X0) / 18, HR = 2.2;   // ground line, release x, px per metre, release height (m)
  // ball height (m) at distance d (m) from the release: down to the bounce at 12 m, then up to about 0.9 m at the bat
  const hgt = d => d <= 12 ? HR - 0.12 * d - (HR - 1.44) / 144 * d * d : 0.2 * (d - 12) - 0.3 / 36 * (d - 12) ** 2;
  const P = d => [X0 + d * PXM, GY - hgt(d) * PXM];
  const CROWD = Array.from({ length:60 }, (_, i) => [34 + fr(Math.sin(i * 12.9898) * 43758.5) * 890, 214 + fr(Math.sin(i * 78.233) * 12345.6) * 24, ['#c95f4a', '#4a7cc9', '#e2b13c', '#5aa36b', '#8b6bc4'][i % 5]]);
  const stumps = (ctx, x) => { [-5, 0, 5].forEach(dx => { ctx.fillStyle = '#efe0bd'; ctx.fillRect(x + dx - 1.6, GY - 30, 3.2, 30); }); ctx.fillStyle = '#8a5a2c'; ctx.fillRect(x - 7, GY - 32, 14, 2.5); };
  const field = ctx => { ctx.save(); U.rr(ctx, 20, 196, 920, 232, 16); ctx.clip();
    const g = ctx.createLinearGradient(0, 196, 0, 428); g.addColorStop(0, '#cfe8fb'); g.addColorStop(0.28, '#eaf5fd'); g.addColorStop(0.29, '#7fbf6a'); g.addColorStop(1, '#4f9a4a'); ctx.fillStyle = g; ctx.fillRect(20, 196, 920, 232);
    ctx.fillStyle = '#8d9aae'; ctx.fillRect(20, 206, 920, 36); CROWD.forEach(([x, y, c], i) => circ(ctx, x, y + 1.2 * Math.sin(now() * 1.3 + i), 3.2, c));
    ctx.fillStyle = '#2f6b3a'; ctx.fillRect(20, 242, 920, 6);
    ctx.fillStyle = '#d9c38f'; ctx.fillRect(40, GY, 900, 44); ctx.fillStyle = 'rgba(0,0,0,.06)'; ctx.fillRect(40, GY, 900, 3);
    line(ctx, X0 - 6, GY + 2, X0 - 6, GY + 40, '#fff', 2); line(ctx, X0 + 18.5 * PXM, GY + 2, X0 + 18.5 * PXM, GY + 40, '#fff', 2);   // creases
    ctx.restore(); ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 2; U.rr(ctx, 20, 196, 920, 232, 16); ctx.stroke(); };

  /* ---- people: simple silhouettes, feet at (x, GY) ---- */
  const SKIN = '#b57a52';
  // the bowler faces right; phi is the bowling arm's direction (−π/2 = straight up)
  const bowler = (ctx, x, phi, col, held) => { const hx = x, hy = GY - 34, sx = x + 3, sy = GY - 62;
    limb(ctx, [[x - 14, GY], [x - 6, GY - 18], [hx, hy]], '#e9e9e4', 6); limb(ctx, [[x + 16, GY], [x + 8, GY - 18], [hx, hy]], '#e9e9e4', 6);
    limb(ctx, [[hx, hy], [sx, sy]], col, 13); limb(ctx, [[sx, sy + 3], [sx + 14, sy - 10], [sx + 18, sy - 22]], col, 5);   // front arm up
    circ(ctx, sx + 2, sy - 11, 7.5, SKIN); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(sx + 2, sy - 13, 8, Math.PI, TAU); ctx.fill();
    const wx = sx + 30 * Math.cos(phi), wy = sy + 30 * Math.sin(phi), ex = sx + 15 * Math.cos(phi + 0.15), ey = sy + 15 * Math.sin(phi + 0.15);
    limb(ctx, [[sx, sy], [ex, ey], [wx, wy]], col, 5); circ(ctx, wx, wy, 3, SKIN); if (held) cball(ctx, wx, wy, 4.5, now() * 2); };
  const RPHI = -1.35, SHX = X0 - 9, REL = [SHX + 3 + 30 * Math.cos(RPHI), GY - 62 + 30 * Math.sin(RPHI)];
  // the batter faces left, side-on, bat grounded in the stance; helmet with grille, pads, gloves (o.big draws a close-up)
  const batter = (ctx, x, col = '#2f6fb5') => { const b = 1.2 * Math.sin(now() * 1.6), hx = x, hy = GY - 34, sx = x + b, sy = GY - 62;
    [[x - 12, x - 7], [x + 12, x + 7]].forEach(([fx, kx]) => { limb(ctx, [[fx, GY], [kx, GY - 18], [hx, hy]], '#e9e9e4', 6); ctx.fillStyle = '#fafaf5'; U.rr(ctx, Math.min(fx, kx) - 6, GY - 26, 12, 24, 4); ctx.fill(); ctx.strokeStyle = '#b9b9b0'; ctx.lineWidth = 1; ctx.stroke(); });
    limb(ctx, [[hx, hy], [sx, sy]], col, 13); circ(ctx, sx - 2, sy - 11, 7.5, SKIN);
    ctx.fillStyle = '#1d3f73'; ctx.beginPath(); ctx.arc(sx - 2, sy - 13, 9, Math.PI, TAU); ctx.fill(); ctx.fillRect(sx - 13, sy - 14, 6, 3);
    ctx.strokeStyle = '#9aa3b5'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(sx - 11, sy - 12); ctx.lineTo(sx - 11, sy - 3); ctx.moveTo(sx - 8, sy - 12); ctx.lineTo(sx - 8, sy - 3); ctx.stroke();   // grille
    const gx = sx - 10, gy = sy + 12; limb(ctx, [[sx, sy], [sx - 6, sy + 8], [gx, gy]], col, 5); ctx.fillStyle = '#fafaf5'; U.rr(ctx, gx - 4, gy - 4, 8, 8, 2); ctx.fill();
    const ba = 1.95 + 0.05 * Math.sin(now() * 1.6); limb(ctx, [[gx, gy], [gx + 46 * Math.cos(ba), gy + 46 * Math.sin(ba)]], '#d9b26a', 5); limb(ctx, [[gx + 18 * Math.cos(ba), gy + 18 * Math.sin(ba)], [gx + 44 * Math.cos(ba), gy + 44 * Math.sin(ba)]], '#e2c07c', 8); };

  /* ---- one delivery on a loop: run-up 1.2 s, flight in slow motion (×8), a short rest; v1 to the bounce, v2 after it ---- */
  const SLOW = 8, WIND = 1.2, REST = 0.6;
  const delivery = (ctx, v1, v2, o = {}) => { const t1 = 12 / v1, t2 = 6 / v2, F = (t1 + t2) * SLOW, L = WIND + F + REST, u = fr((now() + WIND + 0.45 * F) / L) * L;
    let phi, held = false, d = -1, bx = SHX - 30;
    if (u < WIND) { const k = u / WIND; bx = SHX - 30 + 30 * ease(k); held = true; phi = Math.PI / 2 + (RPHI + TAU - Math.PI / 2) * ease(k); }
    else { const s = (u - WIND) / SLOW; d = s < t1 ? v1 * s : s < t1 + t2 ? 12 + v2 * (s - t1) : 18; bx = SHX; phi = RPHI + 2.4 * ease((u - WIND) / 0.6); }
    bowler(ctx, bx, phi, o.col || '#c2492f', held);
    if (o.ghost) { ctx.setLineDash([3, 7]); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 2; ctx.beginPath(); for (let k = 0; k <= 36; k++) { const [a, b] = P(k / 2); k ? ctx.lineTo(a, b) : ctx.moveTo(a, b); } ctx.stroke(); ctx.setLineDash([]); }
    if (d >= 0) { for (let k = 8; k >= 1; k--) { const q = d - k * 0.45; if (q < 0) continue; const [a, b] = P(q); circ(ctx, a, b, 2.4, 'rgba(255,255,255,' + (0.9 - k * 0.09).toFixed(2) + ')'); }
      const [x, y] = P(d); cball(ctx, x, y, 6, now() * 9); if (o.vel) o.vel(ctx, x, y); }
    return d; };
  const slowTag = ctx => { ctx.fillStyle = 'rgba(43,35,64,.72)'; U.rr(ctx, 30, 254, 160, 26, 13); ctx.fill(); const a = now() * 2;
    circ(ctx, 46, 267, 7, null, '#fff', 2); line(ctx, 46, 267, 46 + 5 * Math.sin(a), 267 - 5 * Math.cos(a), '#fff', 2); word(ctx, 'slow motion', 60, 273, '#fff', 13, 'left', 124); };
  const scene = (ctx, v1, v2, o = {}) => { field(ctx); stumps(ctx, X0 - 6); stumps(ctx, X0 + 18.5 * PXM + 22); batter(ctx, X0 + 18 * PXM + 16); const d = delivery(ctx, v1, v2, o); slowTag(ctx); return d; };
  // distance arrows under the ground line: [from m, to m, label]
  const spans = (ctx, list) => list.forEach(([a, b, s]) => { const y = GY + 26, xa = X0 + a * PXM, xb = X0 + b * PXM; line(ctx, xa, GY + 8, xa, y + 6, '#5d4a30', 1.5); line(ctx, xb, GY + 8, xb, y + 6, '#5d4a30', 1.5);
    arrow(ctx, (xa + xb) / 2, y, xa + 2, y, '#5d4a30', 2); arrow(ctx, (xa + xb) / 2, y, xb - 2, y, '#5d4a30', 2); U.text(ctx, s, (xa + xb) / 2, y - 5, { size:15, color:'#3f3220', align:'center', bg:'rgba(255,255,255,.85)' }); });

  /* ---- the time bar under the field: the student's time is shaded and a soft cursor runs up to it ---- */
  const TX0 = 150, TX1 = 880;
  const timebar = (ctx, v, max = 1, step = 0.1, row = 'your time') => { const TX = t => TX0 + (TX1 - TX0) * t / max, y = 466;
    ctx.fillStyle = '#fff'; U.rr(ctx, 20, 436, 920, 74, 14); ctx.fill(); ctx.strokeStyle = '#c9c2df'; ctx.lineWidth = 2; ctx.stroke();
    word(ctx, row, 32, y + 6, VIO, 14, 'left', 110); ctx.fillStyle = '#eeeaf8'; U.rr(ctx, TX0, y - 11, TX1 - TX0, 22, 8); ctx.fill();
    const vv = cl(v, 0, max); if (vv > max * 0.003) { ctx.fillStyle = 'rgba(123,92,255,.35)'; U.rr(ctx, TX0, y - 11, TX(vv) - TX0, 22, 8); ctx.fill();
      const c = TX0 + (TX(vv) - TX0) * Math.min(1, fr(now() / 2.6) / 0.85); ctx.fillStyle = 'rgba(58,47,176,.5)'; ctx.fillRect(c - 2, y - 11, 4, 22); }
    line(ctx, TX(vv), y - 15, TX(vv), y + 15, VIO, 3);
    for (let k = 0; k <= Math.round(max / step); k++) { const t = k * step, x = TX(t); line(ctx, x, y + 11, x, y + 17, SOFT, 1.5); U.text(ctx, fmt(t), x, y + 31, { size:12, color:SOFT, align:'center' }); }
    U.text(ctx, 's', TX1 + 18, y + 31, { size:12, color:SOFT }); };
  // a speed board on the back wall
  const board = (ctx, s, x = 470, y = 226) => { ctx.fillStyle = '#20242f'; U.rr(ctx, x - 84, y - 24, 168, 42, 8); ctx.fill(); ctx.strokeStyle = '#596075'; ctx.lineWidth = 3; ctx.stroke();
    U.text(ctx, s, x, y + 8, { size:24, color:'#ffcf4a', align:'center', font:'"Courier New", monospace' }); };
  const given = (ctx, list, x = 40, y = 150) => { list.forEach(g => { ctx.save(); ctx.font = FONT(20); const w = ctx.measureText(g).width + 28; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 14, y + 3, { size:20, color:VIO }); x += w + 14; }); };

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
  const mini = (ctx, x, y, s, f) => { ctx.save(); ctx.translate(x - 20 * s, y - 196 * s); ctx.scale(s, s); f(); ctx.restore(); };

  /* ---- round pictures ---- */
  // R1: the speed board reads 144 km/h; an arrow on the ball grows with the student's m/s
  const r1 = (ctx, v) => { scene(ctx, 40, 34, { vel:(c, x, y) => { const L = cl(v, 0, 120) * 2.2; if (L > 4) arrow(c, x + 8, y, x + 8 + L, y, ORG, 3.5); } }); board(ctx, '144 km/h'); spans(ctx, [[0, 18, '18 m']]); given(ctx, ['1 m/s = 3.6 km/h']); };
  // R2: 18 m at a steady 40 m/s
  const r2 = (ctx, v) => { scene(ctx, 40, 40, { ghost:true }); spans(ctx, [[0, 18, '18 m']]); given(ctx, ['d = 18 m', 'v = 40 m/s', 't = d ÷ v']); timebar(ctx, v); };
  // R3: the first 12 m, to the bounce, at 40 m/s
  const r3 = (ctx, v) => { scene(ctx, 40, 34, { ghost:true }); spans(ctx, [[0, 12, '12 m'], [12, 18, '6 m']]); given(ctx, ['d = 12 m', 'v = 40 m/s']); timebar(ctx, v); };
  // R4: after the bounce the ball slows to 34 m/s for the last 6 m
  const r4 = (ctx, v) => { scene(ctx, 40, 34, { ghost:true }); spans(ctx, [[0, 12, '12 m'], [12, 18, '6 m']]); given(ctx, ['d = 6 m', 'v = 34 m/s']); timebar(ctx, v, 0.5, 0.05); };
  // R5: the whole delivery, 40 m/s then 34 m/s
  const r5 = (ctx, v) => { scene(ctx, 40, 34, { ghost:true }); spans(ctx, [[0, 12, '12 m'], [12, 18, '6 m']]); given(ctx, ['0.3 s + 0.18 s']); timebar(ctx, v); };
  // R6 (choice): the same scene, smaller; a ring round the batter's eyes for the reaction
  const eyes = (ctx, x, y) => { const k = fr(now() / 2); ctx.strokeStyle = 'rgba(58,47,176,' + (0.7 * (1 - k)).toFixed(2) + ')'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, 8 + 16 * k, 0, TAU); ctx.stroke(); };
  const r6 = ctx => { mini(ctx, 14, 236, 0.53, () => { scene(ctx, 40, 34, { ghost:true }); spans(ctx, [[0, 12, '12 m'], [12, 18, '6 m']]); eyes(ctx, X0 + 18 * PXM + 13, GY - 73); });
    given(ctx, ['0.2 s', '0.18 s'], 40, 190); };
  // R7: a spinner's slower ball (80 km/h ≈ 22.2 m/s, kept steady as the round says)
  const r7 = (ctx, v) => { scene(ctx, 80 / 3.6, 80 / 3.6, { ghost:true, col:'#3c9a5a' }); board(ctx, '80 km/h'); spans(ctx, [[0, 18, '18 m']]); timebar(ctx, v, 1.5, 0.1); };
  // R8 (choice): a close-up of the batter's protective gear; the fast ball comes in on a loop
  const r8 = ctx => { ctx.save(); U.rr(ctx, 20, 110, 485, 370, 16); ctx.clip(); ctx.fillStyle = '#e3f1fb'; ctx.fillRect(20, 110, 485, 370); ctx.fillStyle = '#d9c38f'; ctx.fillRect(20, 420, 485, 60);
    ctx.save(); ctx.translate(380, 420); ctx.scale(3.2, 3.2); ctx.translate(-(X0 + 18 * PXM + 16), -GY); batter(ctx, X0 + 18 * PXM + 16); ctx.restore();
    const u = fr(now() / 2.4 + 0.3), k = cl(u / 0.5, 0, 1); if (u < 0.5) { for (let j = 6; j >= 1; j--) { const q = k - j * 0.05; if (q < 0) continue; circ(ctx, 40 + 260 * q, 300 + 70 * q, 4, 'rgba(255,255,255,' + (0.9 - j * 0.12).toFixed(2) + ')'); } cball(ctx, 40 + 260 * k, 300 + 70 * k, 14, now() * 8); }
    ctx.restore(); ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 2; U.rr(ctx, 20, 110, 485, 370, 16); ctx.stroke(); };

  /* ================= H199 · Fast Bowler Reaction ================= */
  G('w-sport')('H199', 'spcrbowl', '⚡', 'Fast Bowler Reaction', 'Time = Distance ÷ Speed: the Batter\'s Split Second',
    'A cricket pitch is 22 yards (about 20 m) long, and a fast bowler lets go of the ball about <b>18 m</b> from the batter. <b>Time = distance ÷ speed</b>, so the ball arrives in about half a second. Divide km/h by <b>3.6</b> to get m/s before you use metres and seconds. The ball loses some speed when it bounces, so split the journey into two parts and add their times. A person needs roughly <b>0.2 s</b> just to react to something they see.',
    'v (m/s) = v (km/h) ÷ 3.6      t = d ÷ v      total time = time to the bounce + time after the bounce',
    'Change km/h into m/s first (÷ 3.6). For a ball that bounces, find the time for each part with its own distance and speed, then add.',
    'Ask a friend to drop a ruler between your open fingers without warning, and catch it. If it falls about 20 cm, your reaction time is about 0.2 s. Compare that with the time a fast ball takes after it bounces.',
    [ pic('Speed board', 'The speed board shows a delivery at <b>144 km/h</b>. Convert the speed to metres per second (1 m/s = 3.6 km/h).', 40, [0, 80, 1, 'bowling speed (m/s)'],
        '144 ÷ 3.6 = 40 m/s. In one second the ball would travel 40 m, more than twice the length of the pitch.', r1),
      pic('Hand to bat', 'The bowler lets go <b>18 m</b> from the batter. If the ball kept a steady <b>40 m/s</b>, how long would it take to reach the bat? Use time = distance ÷ speed.', 0.45, [0, 1, 0.05, 'time to the bat (s)'],
        't = d ÷ v = 18 ÷ 40 = 0.45 s: less than half a second.', r2),
      pic('To the bounce', 'The ball pitches (bounces) <b>12 m</b> from the release, still at <b>40 m/s</b>. How long does it take to reach the bounce?', 0.3, [0, 1, 0.05, 'time to the bounce (s)'],
        't = 12 ÷ 40 = 0.3 s from the hand to the bounce.', r3),
      pic('After the bounce', 'The bounce slows the ball to <b>34 m/s</b>, and it still has <b>6 m</b> to go to the bat. How long does that last part take?', 0.18, [0, 0.5, 0.01, 'time after the bounce (s)'],
        't = 6 ÷ 34 ≈ 0.176 s, about 0.18 s from the bounce to the bat.', r4),
      pic('The whole delivery', 'So the ball takes <b>0.3 s</b> to the bounce and <b>0.18 s</b> after it. What is the total time from the bowler\'s hand to the bat?', 0.48, [0, 1, 0.01, 'total time (s)'],
        '0.3 + 0.18 = 0.48 s. Slowing at the bounce makes it a little longer than the 0.45 s of a steady 40 m/s.', r5),
      chp('Watch the hand', 'A batter needs about <b>0.2 s</b> to react to what they see, and the ball takes only <b>0.18 s</b> from the bounce to the bat. Why do good batters judge the ball from the bowler\'s hand, not only from the bounce?', ['The time after the bounce is shorter than a reaction', 'The ball speeds up after the bounce, so it is easier to hit', 'The ball cannot be seen at all once it has bounced', 'Watching the hand makes the ball travel more slowly to the bat'], 1,
        '0.18 s is shorter than a 0.2 s reaction, so a batter who waits for the bounce is too late. Reading the length and line from the hand gives them the whole 0.48 s.', r6),
      pic('A spinner', 'A spin bowler delivers at <b>80 km/h</b> over the same <b>18 m</b>. Ignoring any slowing, how long does the ball take to reach the bat?', 0.81, [0, 1.5, 0.01, 'spinner\'s time (s)'],
        '80 ÷ 3.6 ≈ 22.2 m/s, and t = 18 ÷ 22.2 ≈ 0.81 s: nearly twice as long as the fast ball, so batters have time to move their feet.', r7),
      chp('Safety gear', 'Why do batters wear a helmet, pads and gloves when they face fast bowling?', ['The rules say every batter must look the same as the others', 'Heavy gear makes the ball bounce lower off the pitch', 'The ball can arrive too fast to dodge every time', 'Wearing gear helps batters react much faster to the ball'], 3,
        'With under half a second from hand to bat, and less than a reaction time after the bounce, even skilled batters cannot always get out of the way. The gear protects them when the ball hits the body or head.', r8) ]);
})();
