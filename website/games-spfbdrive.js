/* ================= HIGH SCHOOL · Real world · Sports · Touchdown Drive (syllabus topic H182) =================
   A top-down football field with yard lines. A fictional team (the Harbor Hawks, in blue) drives from its own 20-yard line
   to the end zone play by play: the ball marker advances, the line of scrimmage and the line to gain move, and the chain
   markers on the sideline jump forward after each first down. The same calm, fixed drive loops in every round
   (8 sets of downs, uneven gains), so the motion never acts out an answer.
   Eight rounds: plays needed at an average gain, yards to metres, chained probability over 8 sets of downs (0.9 and 0.85),
   why a small drop matters, expected points, average gain, and comparing a long and a short pass by expected value.
   Fictional teams only; no real league, club or logo. Real World → Sports. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, BLU } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Sports · American Football: Touchdown Drive';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  const HAWK = '#2f6fb5', RAM = '#c2492f', GOLD = '#f2c14e', CHAIN = '#f08a24', EDGE = '#d4cfe6';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3, hd = 11) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return;
    const h = Math.min(hd, L * 0.7); line(ctx, x0, y0, x1 - h * 0.6 * Math.cos(a), y1 - h * 0.6 * Math.sin(a), col, lw);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const panel = (ctx, x, y, w, h, r = 14) => { ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, x, y, w, h, r); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke(); };
  const data = (ctx, list, x, y, col = VIO, size = 18, gap = 27) => list.forEach((s, i) => txt(ctx, s, x, y + i * gap, col, size));

  /* ---- the drive: 8 sets of downs, each exactly 10 yards, with uneven gains (19 plays) ---- */
  const SETS = [[3, 4, 3], [6, 4], [2, 5, 3], [7, 3], [4, 6], [1, 5, 4], [8, 2], [5, 5]];
  const PLAYS = []; { let y = 20; SETS.forEach((s, k) => { const s0 = y; s.forEach(g => { PLAYS.push({ y0:y, g, set:k, s0 }); y += g; }); }); }
  const PT = 0.85, NP = PLAYS.length, HOLD = 1.8, FADE = 0.7, LOOP = NP * PT + HOLD + 2 * FADE;
  // where the drive is at time t: ball yard line, current set, line of scrimmage, line to gain, fade alpha, play progress
  const drive = t => { const tt = ((t % LOOP) + LOOP) % LOOP;
    if (tt < NP * PT) { const i = Math.floor(tt / PT), f = (tt - i * PT) / PT, P = PLAYS[i], k = ease(f / 0.6);
      return { ball:P.y0 + P.g * k, set:P.set, los:P.y0, ltg:P.s0 + 10, a:1, run:f < 0.6 ? Math.sin(Math.PI * f / 0.6) : 0, i }; }
    const e = tt - NP * PT, a = e < HOLD ? 1 : e < HOLD + FADE ? 1 - (e - HOLD) / FADE : (e - HOLD - FADE) / FADE, back = e >= HOLD + FADE;
    return back ? { ball:20, set:0, los:20, ltg:30, a, run:0, i:0 } : { ball:100, set:8, los:100, ltg:100, a, run:0, i:NP }; };

  /* ---- a top-down field showing yards ya…yb (−10 = back of own end zone, 0 own goal line, 100 opponent goal line) ---- */
  const field = (ctx, x0, y0, w, h, ya = -10, yb = 110, o = {}) => { const X = yd => x0 + (yd - ya) * w / (yb - ya), ppy = w / (yb - ya);
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
    for (let yd = Math.floor(ya / 5) * 5; yd < yb; yd += 5) { ctx.fillStyle = (Math.floor(yd / 5) % 2 + 2) % 2 ? '#3f9b4b' : '#46a653'; ctx.fillRect(X(yd), y0, ppy * 5 + 1, h); }
    if (ya < 0) { ctx.fillStyle = HAWK; ctx.fillRect(X(Math.max(-10, ya)), y0, X(0) - X(Math.max(-10, ya)), h); }
    if (yb > 100) { ctx.fillStyle = RAM; ctx.fillRect(X(100), y0, X(Math.min(110, yb)) - X(100), h); }
    // chevrons in the end zones (no words, no logos)
    [[-5, HAWK], [105, RAM]].forEach(([c]) => { if (c < ya || c > yb) return; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 4;
      for (let k = -1; k <= 1; k++) { const cx = X(c), cy = y0 + h / 2 + k * h * 0.28, d = Math.min(10, ppy * 2.5) * (c < 50 ? -1 : 1); ctx.beginPath(); ctx.moveTo(cx - d, cy - 10); ctx.lineTo(cx + d, cy); ctx.lineTo(cx - d, cy + 10); ctx.stroke(); } });
    for (let yd = Math.ceil(ya / 5) * 5; yd <= yb; yd += 5) if (yd >= 0 && yd <= 100) line(ctx, X(yd), y0, X(yd), y0 + h, 'rgba(255,255,255,' + (yd % 10 ? 0.55 : 0.9) + ')', yd === 0 || yd === 100 ? 4 : 2);
    if (ppy > 6) for (let yd = Math.ceil(ya); yd <= yb; yd++) if (yd > 0 && yd < 100 && yd % 5) { line(ctx, X(yd), y0, X(yd), y0 + 6, 'rgba(255,255,255,.7)', 1.5); line(ctx, X(yd), y0 + h - 6, X(yd), y0 + h, 'rgba(255,255,255,.7)', 1.5); }
    for (let yd = 10; yd <= 90; yd += 10) if (yd > ya && yd < yb) { const n = String(Math.min(yd, 100 - yd)), s = clamp(Math.round(ppy * 2.2), 11, 22);
      txt(ctx, n, X(yd), y0 + s + 4, 'rgba(255,255,255,.85)', s, 'center'); txt(ctx, n, X(yd), y0 + h - 8, 'rgba(255,255,255,.85)', s, 'center'); }
    ctx.restore(); ctx.strokeStyle = '#2d6b36'; ctx.lineWidth = 3; ctx.strokeRect(x0, y0, w, h);
    return X; };
  const ball = (ctx, x, y, s = 1, a = 1) => { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.fillStyle = '#8a4b22'; ctx.beginPath(); ctx.ellipse(0, 0, 10 * s, 6 * s, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#5a2f12'; ctx.lineWidth = 1.5; ctx.stroke(); line(ctx, -4 * s, 0, 4 * s, 0, '#fff', 1.6); for (let k = -1; k <= 1; k++) line(ctx, k * 2.5 * s, -2 * s, k * 2.5 * s, 2 * s, '#fff', 1.2); ctx.restore(); };
  // players as plain dots: offence (blue) behind the ball, defence (red) ahead of it; they lean forward while a play runs
  const FORM = [[-1.5, -0.32], [-1.5, 0.32], [-1.5, 0], [-6, 0], [-4, 0.22]], DEF = [[1.5, -0.3], [1.5, 0.3], [1.5, 0], [6, -0.18], [8, 0.2]];
  const players = (ctx, X, y0, h, d, ppy) => { const cy = y0 + h / 2, tt = now(), sw = i => 1.6 * Math.sin(tt * 2.2 + i * 1.3); ctx.save(); ctx.globalAlpha = d.a;   // sw: a gentle idle sway, always on
    FORM.forEach(([dx, dy], i) => dot(ctx, X(d.los) + (dx + d.run * 2.2) * Math.max(ppy, 4) * 0.9, cy + dy * h * 0.8 + Math.sin(i * 2 + d.run * 3) * 2 * d.run + sw(i), HAWK, 5.5));
    DEF.forEach(([dx, dy], i) => dot(ctx, X(d.los) + (dx - d.run * 1.2) * Math.max(ppy, 4) * 0.9, cy + dy * h * 0.8 - Math.sin(i + d.run * 3) * 2 * d.run + sw(i + 5), RAM, 5.5)); ctx.restore(); };
  // the whole drive on a field: lines, chain markers on the sideline, players and the ball
  const scene = (ctx, x0, y0, w, h, ya = -10, yb = 110) => { const d = drive(now()), X = field(ctx, x0, y0, w, h, ya, yb), ppy = w / (yb - ya);
    if (d.los < 100) { line(ctx, X(d.los), y0, X(d.los), y0 + h, 'rgba(70,130,230,.95)', 3); if (d.ltg <= 100) line(ctx, X(d.ltg), y0, X(d.ltg), y0 + h, GOLD, 3); }
    // chain crew on the sideline above the field: two poles 10 yards apart joined by the chain
    const s0 = d.ltg - 10; if (d.los < 100) { line(ctx, X(s0), y0 - 6, X(d.ltg), y0 - 6, '#8a8fa8', 2); [s0, d.ltg].forEach(y => { line(ctx, X(y), y0 - 16, X(y), y0, '#5d6475', 3); ctx.fillStyle = CHAIN; U.rr(ctx, X(y) - 6, y0 - 24, 12, 9, 3); ctx.fill(); }); }
    players(ctx, X, y0, h, d, ppy); ball(ctx, X(d.ball), y0 + h / 2, clamp(ppy / 7, 0.7, 1.4), d.a);
    return { d, X }; };
  // a row of 8 boxes, one per set of downs, each multiplying by p; the box of the set being played is outlined
  const sets = (ctx, p, x, y, cur, bw = 52) => { for (let k = 0; k < 8; k++) { const on = k === cur; ctx.fillStyle = on ? '#fff7e0' : '#fff'; U.rr(ctx, x + k * bw, y, bw - 6, 38, 8); ctx.fill();
      ctx.strokeStyle = on ? CHAIN : '#c3c8d6'; ctx.lineWidth = on ? 3 : 1.5; ctx.stroke(); txt(ctx, '× ' + p, x + k * bw + (bw - 6) / 2, y + 25, on ? '#b35d0c' : SOFT, 14, 'center'); } };
  // a horizontal 0–100 % bar for the student's own value
  const pctBar = (ctx, v, x, y, w, col = VIO) => { ctx.fillStyle = '#eef0f6'; U.rr(ctx, x, y, w, 22, 8); ctx.fill(); const f = clamp(v / 100, 0, 1);
    if (f > 0) { ctx.fillStyle = col; U.rr(ctx, x, y, Math.max(8, w * f), 22, 8); ctx.fill(); } ctx.strokeStyle = '#9aa0b5'; ctx.lineWidth = 1.5; U.rr(ctx, x, y, w, 22, 8); ctx.stroke();
    [0, 50, 100].forEach(k => { line(ctx, x + w * k / 100, y + 22, x + w * k / 100, y + 30, SOFT, 1.5); txt(ctx, k + ' %', x + w * k / 100, y + 46, SOFT, 13, 'center'); }); };

  // choice rounds: picture on the left (x < 505), the four options drawn as boxes on the right, long options wrap
  const wrap = (ctx, s, maxW, size) => { ctx.save(); ctx.font = FONT(size); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); ctx.restore(); return rows; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 542, y + 45, on ? '#fff' : VIO, 20, 'center'); const s = T(o); let size = 19, rows = wrap(ctx, s, 340, size);
      while ((rows.length > 2 || rows.some(q => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(q).width; ctx.restore(); return w > 350; })) && size > 12) { size--; rows = wrap(ctx, s, 340, size); }
      rows.slice(0, 2).forEach((q, j) => txt(ctx, q, 566, y + 37 + (j - (rows.length > 1 ? 0.5 : 0)) * (size + 4) + size * 0.35, on ? '#fff' : INK, size)); }); };
    return r; };

  /* ---- round pictures (slider rounds: field across the canvas, y 200–350; badge stays clear at top right) ---- */
  const FX = 40, FY = 212, FW = 880, FH = 140;
  // R1: the drive; one small ball for every play the student sets
  const r1 = (ctx, v) => { scene(ctx, FX, FY, FW, FH); data(ctx, ['80 yd', '+5 yd'], 40, 160, VIO, 20);
    const n = clamp(Math.round(v), 0, 30); for (let k = 0; k < n; k++) ball(ctx, 52 + k * 29, 400, 1, 1);
    line(ctx, 40, 426, 40 + 30 * 29, 426, '#d8dbe6', 2); };
  // R2: the drive, with the yard definition
  const r2 = ctx => { scene(ctx, FX, FY, FW, FH); data(ctx, ['80 yd', '1 yd = 0.9144 m'], 40, 160, VIO, 20);
    // a one-yard stick laid beside a metre stick: a fixed scale, the same for every slider value
    const x = 60, y = 410, s = 220; line(ctx, x, y, x + s * 0.9144, y, HAWK, 8); line(ctx, x, y + 26, x + s, y + 26, '#8a8fa8', 8);
    txt(ctx, '1 yd', x + s * 0.9144 + 12, y + 6, HAWK, 16); txt(ctx, '1 m', x + s + 12, y + 32, SOFT, 16); };
  // R3/R4: the drive, and the eight sets of downs as a chain of multiplications
  const rP = p => (ctx, v) => { const { d } = scene(ctx, FX, FY, FW, FH); data(ctx, ['p = ' + p, 'n = 8'], 40, 160, VIO, 20);
    sets(ctx, p, 40, 384, d.a > 0.99 && d.set < 8 ? d.set : -1); panel(ctx, 488, 372, 432, 100); pctBar(ctx, v, 510, 392, 390); };
  // R5: two chance bars that shrink set by set: × 0.9 and × 0.85 (both results are given in the mission)
  const r5 = ctx => { const t = now(), per = 12, tt = ((t % per) + per) % per, k = tt < 9 ? Math.min(8, tt / 1.0) : 8 * (1 - ease((tt - 9) / 3));
    scene(ctx, 20, 130, 480, 80);
    [[0.9, HAWK], [0.85, RAM]].forEach(([p, col], j) => { const y = 260 + j * 110, W = 440, x = 40, n = Math.floor(k), f = k - n, val = Math.pow(p, n) * (1 - (1 - p) * ease(f));
      panel(ctx, 24, y - 22, 470, 92); txt(ctx, '× ' + p, x, y, col, 17);
      ctx.fillStyle = '#eef0f6'; U.rr(ctx, x, y + 14, W, 24, 8); ctx.fill(); ctx.fillStyle = col; U.rr(ctx, x, y + 14, Math.max(8, W * val), 24, 8); ctx.fill();
      for (let s = 0; s <= 8; s++) { const xs = x + W * Math.pow(p, s); line(ctx, xs, y + 40, xs, y + 48, s <= n ? col : '#c3c8d6', 2); }
      for (let s = 0; s < 8; s++) dot(ctx, x + 120 + s * 22, y - 5, s < n ? col : '#d8dbe6', 6); }); };
  // R6: the drive, and the 7 points a touchdown is worth; the student's expected points fill the blocks
  const r6 = (ctx, v) => { scene(ctx, FX, FY, FW, FH); data(ctx, ['P = 43 %', '+7'], 40, 160, VIO, 20);
    panel(ctx, 40, 376, 600, 96); for (let k = 0; k < 7; k++) { const x = 60 + k * 80, f = clamp(v - k, 0, 1); ctx.fillStyle = '#eef0f6'; U.rr(ctx, x, 392, 68, 64, 10); ctx.fill();
      if (f > 0) { ctx.fillStyle = 'rgba(123,92,255,.75)'; U.rr(ctx, x, 392 + 64 * (1 - f), 68, 64 * f, 10); ctx.fill(); } ctx.strokeStyle = '#9aa0b5'; ctx.lineWidth = 1.5; U.rr(ctx, x, 392, 68, 64, 10); ctx.stroke(); } };
  // R7: a zoomed field (own 15 to own 40): three plays of 3, 4 and 6 yards, the ball replaying them with a dotted trail
  const G3 = [3, 4, 6];
  const r7 = ctx => { const t = now(), per = 6.5, tt = ((t % per) + per) % per, ya = 15, yb = 40, X = field(ctx, FX, FY, FW, FH, ya, yb), cy = FY + FH / 2;
    let y = 20, pos = 20; const seg = [], back = tt > 5.9, al = tt < 5.4 ? 1 : back ? (tt - 5.9) / 0.6 : 1 - (tt - 5.4) / 0.5;
    G3.forEach((g, i) => { seg.push([y, y + g]); if (!back) pos += g * ease((tt - i * 1.5) / 1.0); y += g; });
    line(ctx, X(20), FY, X(20), FY + FH, 'rgba(70,130,230,.95)', 3);
    ctx.setLineDash([3, 7]); line(ctx, X(20), cy, X(pos), cy, 'rgba(255,255,255,' + (0.9 * al).toFixed(2) + ')', 3); ctx.setLineDash([]);
    ball(ctx, X(pos), cy, 1.6, al);
    seg.forEach(([a, b], i) => { const yy = FY + FH + 34; arrow(ctx, X(a) + 3, yy, X(b) - 3, yy, [HAWK, '#2a9d8f', '#8e44ad'][i], 4); txt(ctx, '+' + G3[i] + ' yd', (X(a) + X(b)) / 2, yy + 26, [HAWK, '#2a9d8f', '#8e44ad'][i], 17, 'center'); }); };
  // R8: a short pass and a long pass, flown in turn with dotted trails; a defender waits near the long target
  const r8 = ctx => { const X = field(ctx, 20, 150, 480, 220), t = now(), per = 6, tt = ((t % per) + per) % per, cy = 260, los = 35, qx = X(los - 5);
    line(ctx, X(los), 150, X(los), 370, 'rgba(70,130,230,.95)', 3); dot(ctx, qx, cy, HAWK, 7);
    const routes = [[los + 6, cy + 60, 0.9], [los + 30, cy - 70, 1.0]];
    routes.forEach(([yd, ty, hgt], i) => { const x1 = X(yd), k = ease((tt - i * 3) / 2.0), on = tt >= i * 3 && tt < i * 3 + 2.6;
      ctx.setLineDash([2, 6]); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(qx, cy); ctx.quadraticCurveTo((qx + x1) / 2, (cy + ty) / 2 - 60 * hgt, x1, ty); ctx.stroke(); ctx.setLineDash([]);
      dot(ctx, x1, ty, HAWK, 7); if (i === 1) dot(ctx, x1 + 14, ty - 12, RAM, 7);
      const bz = q => { const u = 1 - q; return [u * u * qx + 2 * u * q * (qx + x1) / 2 + q * q * x1, u * u * cy + 2 * u * q * ((cy + ty) / 2 - 60 * hgt) + q * q * ty]; };
      if (on) { for (let j = 1; j <= 5; j++) { const q = Math.max(0, k - j * 0.06); const [bx, by] = bz(q); dot(ctx, bx, by, 'rgba(255,255,255,' + (0.7 - j * 0.11) + ')', 3); } const [bx, by] = bz(k); ball(ctx, bx, by, 0.9); }
      const ly = ty + (i ? -30 : 30); ctx.fillStyle = 'rgba(20,40,30,.75)'; U.rr(ctx, x1 - 34, ly - 15, 68, 22, 8); ctx.fill(); txt(ctx, '+' + (yd - los) + ' yd', x1, ly + 1, '#fff', 15, 'center'); });
    if (!(tt < 2.6) && !(tt >= 3 && tt < 5.6)) ball(ctx, qx + 8, cy, 0.9);
    // the given numbers, each beside a small icon: short route, long route, defender
    panel(ctx, 20, 384, 480, 96); arrow(ctx, 40, 408, 70, 408, HAWK, 3, 9); txt(ctx, '0.8 × 6 yd', 82, 414, VIO, 18);
    arrow(ctx, 260, 408, 320, 408, HAWK, 3, 9); txt(ctx, '0.25 × 30 yd', 332, 414, VIO, 18); dot(ctx, 296, 452, RAM, 7); txt(ctx, '15 %', 332, 458, VIO, 18); };

  /* ================= H182 · Touchdown Drive ================= */
  G('w-sport')('H182', 'spfbdrive', '🏈', 'Touchdown Drive', 'Chained Chances: P = p × p × … and Expected Value = chance × points',
    'An American-football field is 100 yards between the goal lines, and 1 yard = 0.9144 m. The attacking team keeps the ball if it gains 10 yards within four plays, called a <b>set of downs</b>. When several things must <b>all</b> happen, their chances <b>multiply</b>, so even a high chance at each step shrinks quickly over many steps. The <b>expected value</b> of a choice is chance × reward, added over all outcomes: it is the average over many tries, not a promise for one drive. The <b>average gain</b> is the total gain ÷ the number of plays. Coaches and analysts use these ideas to compare plays by their expected value rather than by their best case.',
    'plays = distance ÷ average gain      1 yd = 0.9144 m      P(all n sets) = pⁿ      expected points = P × points      average = total ÷ number',
    'Chances that must all happen multiply: 8 sets at p each give p⁸. Change a fraction to a percentage by multiplying by 100. Expected points = chance (as a decimal) × points.',
    'Toss a coin 3 times and count how often you get 3 heads in a row out of 40 tries: close to ½ × ½ × ½ = 1 in 8. Then ask a friend to throw a paper ball into a bin from 2 m: count the hits out of 10 and work out the chance of 3 hits in a row.',
    [ pic('The long field', 'The Harbor Hawks start at their own 20-yard line, <b>80 yards</b> from the end zone. If every play gains <b>5 yards</b>, how many plays do they need to score?', 16, [0, 30, 1, 'plays (number)'],
        'Plays = distance ÷ gain per play = 80 ÷ 5 = 16 plays.', r1),
      pic('Yards to metres', 'One yard is <b>0.9144 m</b>. How far is the Hawks\' <b>80-yard</b> drive in metres, to one decimal place?', 73.2, [0, 100, 0.1, 'distance (m)'],
        '80 × 0.9144 = 73.152 m, which is 73.2 m to one decimal place. A yard is a little shorter than a metre.', r2),
      pic('Eight sets of downs', 'Each set of downs, the Hawks have a <b>0.9</b> chance of gaining the 10 yards they need. To cover 80 yards they need <b>8</b> sets in a row. What is the chance they score, in %?', 43, [0, 100, 0.1, 'chance to score (%)'],
        'All 8 sets must succeed, so the chances multiply: 0.9⁸ = 0.9 × 0.9 × … (8 times) ≈ 0.430, which is 43.0 %.', rP(0.9)),
      pic('A tougher defence', 'Against a stronger defence the chance per set of downs falls to <b>0.85</b>. With <b>8</b> sets in a row still needed, what is the chance to score now, in %?', 27.2, [0, 100, 0.1, 'chance to score (%)'],
        '0.85⁸ ≈ 0.272, which is 27.2 %. A drop of only 0.05 per set cut the chance from about 43 % to about 27 %.', rP(0.85)),
      chp('Small drop, big effect', 'Going from <b>0.9</b> to <b>0.85</b> per set cut the chance to score from <b>43 %</b> to <b>27 %</b>. Why does such a small drop matter so much?',
        ['The drop is multiplied in at every set', 'The field gets longer for the attacking team', 'A touchdown is worth fewer points against them', 'Each set of downs loses 5 yards of ground'], 1,
        'The chance per set is multiplied in 8 times, so the small loss compounds: 0.85 ÷ 0.9 ≈ 0.94, and 0.94⁸ ≈ 0.63. The chance to score falls to about 63 % of what it was.', r5),
      pic('Expected points', 'A touchdown with the extra point is worth <b>7 points</b>. With a <b>43 %</b> chance to score, how many points is the drive worth on average (expected points)?', 3, [0, 7, 0.1, 'expected points'],
        'Expected points = chance × points = 0.43 × 7 = 3.01, about 3.0 points. Over many such drives the team averages about 3 points each, even though one drive scores 7 or 0.', r6),
      pic('Average gain', 'The Hawks\' first three plays gain <b>3</b>, <b>4</b> and <b>6</b> yards. What is their average gain per play, to one decimal place?', 4.3, [0, 10, 0.1, 'average gain (yd)'],
        'Total = 3 + 4 + 6 = 13 yards. Average = 13 ÷ 3 ≈ 4.33, which is 4.3 yards per play.', r7),
      chp('Long pass or short pass?', 'A short pass gains <b>6 yards</b> with chance <b>0.8</b>. A long pass gains <b>30 yards</b> with chance <b>0.25</b> but is intercepted <b>15 %</b> of the time. How should the coach choose?',
        ['Always throw long: it gains the most', 'Always pass short: it is the safest play', 'Compare expected values and risks', 'Pick whichever play the crowd cheers for'], 3,
        'Look at the averages, not the best case: short = 0.8 × 6 = 4.8 yards, long = 0.25 × 30 = 7.5 yards, but 15 % of long passes lose the ball. Weigh the expected gain against the cost of an interception.', r8) ]);
})();
