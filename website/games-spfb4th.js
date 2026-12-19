/* ================= HIGH SCHOOL · Real world · Sports · Fourth Down Call (syllabus topic H183) =================
   The Harbor Hawks (fictional, blue) face fourth down at the opponent's 30-yard line. A decision tree with three branches
   (go for it, field goal, punt) shows each outcome's chance and its value in expected points; an expected-value bar chart
   holds the student's own value; a small field plays out a branch (a short run, a kick between the posts, a punt).
   In choice rounds all three plays loop in turn, equally, so the motion never points to an option.
   Eight rounds: EV of going for it, EV of the field goal, the break-even chance against a punt, the best call,
   EV on 4th and 8, the new best call, extra points over a season, and why coaches sometimes still punt.
   Expected points only, no betting language. Fictional teams; no real league, club or logo. Real World → Sports. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, BLU } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Sports · American Football: Fourth Down Call';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }, mod = (x, m) => ((x % m) + m) % m;
  const HAWK = '#2f6fb5', RAM = '#c2492f', GOLD = '#f2c14e', EDGE = '#d4cfe6', GOOD = '#3a9d5d', BAD = '#9aa0b5';
  const BR = ['go for it', 'field goal', 'punt'], BCOL = [HAWK, '#8e44ad', '#2a9d8f'];
  const panel = (ctx, x, y, w, h, r = 14) => { ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, x, y, w, h, r); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke(); };
  // a translated word shrunk to fit maxW
  const word = (ctx, key, x, y, col = SOFT, size = 15, maxW = 140, align = 'left') => { const s = T(key); ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(9, Math.floor(size * maxW / w)) : size, align); };
  const sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);

  /* ---- a small top-down field showing yards ya…yb (0 = Hawks' goal line, 100 = the goal line they attack) ---- */
  const field = (ctx, x0, y0, w, h, ya, yb) => { const X = yd => x0 + (yd - ya) * w / (yb - ya), ppy = w / (yb - ya);
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
    for (let yd = Math.floor(ya / 5) * 5; yd < yb; yd += 5) { ctx.fillStyle = mod(Math.floor(yd / 5), 2) ? '#3f9b4b' : '#46a653'; ctx.fillRect(X(yd), y0, ppy * 5 + 1, h); }
    if (yb > 100) { ctx.fillStyle = RAM; ctx.fillRect(X(100), y0, X(Math.min(110, yb)) - X(100), h); }
    for (let yd = Math.ceil(ya / 5) * 5; yd <= Math.min(100, yb); yd += 5) line(ctx, X(yd), y0, X(yd), y0 + h, 'rgba(255,255,255,' + (yd % 10 ? 0.5 : 0.9) + ')', yd === 100 ? 4 : 2);
    for (let yd = 10; yd <= 90; yd += 10) if (yd > ya && yd < yb) txt(ctx, String(Math.min(yd, 100 - yd)), X(yd), y0 + 16, 'rgba(255,255,255,.85)', 12, 'center');
    ctx.restore(); ctx.strokeStyle = '#2d6b36'; ctx.lineWidth = 3; ctx.strokeRect(x0, y0, w, h); return X; };
  const ball = (ctx, x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#8a4b22'; ctx.beginPath(); ctx.ellipse(0, 0, 9 * s, 5.5 * s, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#5a2f12'; ctx.lineWidth = 1.2; ctx.stroke(); line(ctx, -3.5 * s, 0, 3.5 * s, 0, '#fff', 1.4); ctx.restore(); };
  // goalposts seen from above at the end line: a short crossbar across the field
  const posts = (ctx, x, cy, half) => { line(ctx, x, cy - half, x, cy + half, GOLD, 5); dot(ctx, x, cy - half, GOLD, 4); dot(ctx, x, cy + half, GOLD, 4); };
  // one branch's play, k = 0 → 1 through the play (b: 0 go, 1 kick, 2 punt); the ball starts at the opponent's 30 (yard 70).
  // Every branch plays out the same way in every round (the run always reaches the line to gain), so motion never favours a branch.
  const play = (ctx, X, y0, h, b, k, togo = 2) => { const cy = y0 + h / 2, los = 70; posts(ctx, X(110), cy, h * 0.12);
    line(ctx, X(los), y0, X(los), y0 + h, 'rgba(70,130,230,.95)', 3); line(ctx, X(los + togo), y0, X(los + togo), y0 + h, GOLD, 3);
    const trail = (f, n = 6) => { for (let j = 1; j <= n; j++) { const q = Math.max(0, k - j * 0.05), [x, y, s] = f(q); dot(ctx, x, y, 'rgba(255,255,255,' + (0.75 - j * 0.1).toFixed(2) + ')', 2.5 * s); } };
    const line5 = (dx, col, side) => [-0.3, -0.15, 0, 0.15, 0.3].forEach((dy, i) => dot(ctx, X(los + side * 1.2 + dx) + Math.sin(i * 1.7) * 1.5, cy + dy * h, col, 4.5));
    if (b === 0) { const e = ease(k), push = 2.6 * e, gain = (togo + 3.5) * e; line5(push * 0.8, HAWK, -1); line5(push * 0.8, RAM, 1); dot(ctx, X(los - 4 + gain), cy, HAWK, 5); ball(ctx, X(los - 2 + gain), cy, 0.9); return; }
    line5(0, HAWK, -1); line5(0, RAM, 1);
    if (b === 1) { const hx = los - 7, f = q => { const e = ease(q); return [X(hx + (110 - hx) * e), cy, 0.9 + 0.9 * Math.sin(Math.PI * e)]; };
      dot(ctx, X(hx - 2), cy - 8, HAWK, 5); trail(f); const [x, y, s] = f(k); ball(ctx, x, y, s); return; }
    const px = los - 13, land = 96, f = q => { const e = ease(q / 0.85); return [X(px + (land - px) * e), cy + h * 0.28 * e, 0.9 + 0.9 * Math.sin(Math.PI * e)]; };
    dot(ctx, X(px - 1), cy, HAWK, 5); trail(f); const [x, y, s] = f(k); ball(ctx, x, y, s); };
  // the mini field with branch b playing on a loop (b = -1: the three branches take turns, 3 s each)
  const PER = 3;
  const playing = b => b >= 0 ? { b, k:mod(now(), PER) / (PER - 0.25) } : { b:Math.floor(mod(now(), 3 * PER) / PER), k:mod(now(), PER) / (PER - 0.25) };
  const mini = (ctx, x0, y0, w, h, b, togo = 2) => { const X = field(ctx, x0, y0, w, h, 50, 110), p = playing(b); play(ctx, X, y0, h, p.b, clamp(p.k, 0, 1), togo); return p.b; };

  /* ---- the decision tree: root (fourth down), three branches, outcome leaves with chances on the edges ----
     c = { root, go:[pS, pF, vS, vF] | null, kick:[…] | null, punt:value | null, gw: width factor for the go edges, hl: branch drawn bold } */
  const tree = (ctx, x0, y0, w, h, c) => { const rx = x0 + 52, ry = y0 + h / 2, bx = x0 + w * 0.40, lx = x0 + w * 0.80, by = [0.17, 0.5, 0.83].map(f => y0 + h * f), sz = h > 300 ? 16 : 14;
    BR.forEach((key, i) => { const on = c.hl === i; line(ctx, rx + 34, ry, bx - 6, by[i], on ? BCOL[i] : '#b7bccb', on ? 4 : 2.5);
      ctx.fillStyle = on ? BCOL[i] : '#fff'; U.rr(ctx, bx - 4, by[i] - 17, w * 0.27, 34, 10); ctx.fill(); ctx.strokeStyle = BCOL[i]; ctx.lineWidth = 2; ctx.stroke();
      word(ctx, key, bx - 4 + w * 0.135, by[i] + 6, on ? '#fff' : BCOL[i], sz, w * 0.25, 'center');
      const L = i === 0 ? c.go : i === 1 ? c.kick : null, ex = bx - 4 + w * 0.27;
      if (i === 2) { line(ctx, ex, by[i], lx - 4, by[i], '#b7bccb', 2.5); ctx.fillStyle = '#fff'; U.rr(ctx, lx - 4, by[i] - 15, w * 0.17, 30, 9); ctx.fill(); ctx.strokeStyle = '#9aa0b5'; ctx.lineWidth = 1.5; ctx.stroke();
        txt(ctx, c.punt == null ? '?' : sgn(c.punt), lx - 4 + w * 0.085, by[i] + 6, INK, sz, 'center'); return; }
      [[-1, GOOD], [1, BAD]].forEach(([s, col], j) => { const ly = by[i] + s * h * 0.085, wd = i === 0 && c.gw != null ? 1.5 + 9 * (j ? 1 - c.gw : c.gw) : 2.5;
        line(ctx, ex, by[i], lx - 4, ly, col, wd);
        if (L) txt(ctx, L[j], (ex + lx) / 2 - 4, ly + (s < 0 ? -5 : 15) - (by[i] - ly) * 0.15, col === GOOD ? '#2b7a47' : SOFT, sz - 2, 'center');
        ctx.fillStyle = '#fff'; U.rr(ctx, lx - 4, ly - 13, w * 0.17, 26, 9); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke();
        txt(ctx, L ? L[2 + j] : '?', lx - 4 + w * 0.085, ly + 5, INK, sz - 1, 'center'); }); });
    ctx.fillStyle = '#2f3445'; U.rr(ctx, rx - 46, ry - 22, 82, 44, 12); ctx.fill(); txt(ctx, T(c.root), rx - 5, ry + 6, '#fff', 15, 'center'); };
  // expected-value bars on an axis from −2 to +3 points; vals[i] = number, 'v' (the student's value) or null (unknown)
  const evBars = (ctx, x0, y0, w, vals, v) => { const ax = x0 + 92, aw = w - 106, Xv = q => ax + (q + 2) / 5 * aw;
    for (let q = -2; q <= 3; q++) { line(ctx, Xv(q), y0 - 4, Xv(q), y0 + 3 * 34 - 4, q === 0 ? '#6b7184' : '#e3e5ee', q === 0 ? 2 : 1); txt(ctx, (q > 0 ? '+' : q < 0 ? '−' : '') + Math.abs(q), Xv(q), y0 + 3 * 34 + 12, SOFT, 12, 'center'); }
    BR.forEach((key, i) => { const y = y0 + i * 34, q = vals[i] === 'v' ? clamp(v, -2, 3) : vals[i]; word(ctx, key, x0 + 84, y + 17, BCOL[i], 13, 80, 'right');
      if (q == null) { ctx.setLineDash([4, 4]); ctx.strokeStyle = '#b7bccb'; ctx.lineWidth = 1.5; U.rr(ctx, Xv(0) + 2, y + 4, 60, 20, 6); ctx.stroke(); ctx.setLineDash([]); txt(ctx, '?', Xv(0) + 32, y + 19, SOFT, 14, 'center'); return; }
      const a = Xv(Math.min(0, q)), b = Xv(Math.max(0, q)); ctx.fillStyle = vals[i] === 'v' ? 'rgba(123,92,255,.8)' : BCOL[i]; if (b - a > 0.5) { U.rr(ctx, a, y + 4, b - a, 20, 5); ctx.fill(); }
      if (vals[i] !== 'v') txt(ctx, sgn(q), q >= 0 ? b + 6 : a - 6, y + 19, INK, 13, q >= 0 ? 'left' : 'right'); }); };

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

  /* ---- round pictures: slider rounds put the tree on the left (x 24–600) and the field + EV bars on the right ---- */
  const GO = ['0.5', '0.5', '+3.0', '−1.5'], KICK = ['0.4', '0.6', '+3', '−1.0'];
  const right = (ctx, b, vals, v, togo) => { const hb = mini(ctx, 620, 206, 300, 104, b, togo); panel(ctx, 612, 324, 316, 140); evBars(ctx, 620, 336, 300, vals, v); return hb; };
  const sl = (c, b, vals) => (ctx, v) => { panel(ctx, 24, 120, 576, 350); const cc = typeof c === 'function' ? c(v) : c; tree(ctx, 34, 136, 560, 320, Object.assign({ hl:b }, cc)); right(ctx, b, vals, v, cc.root === '4th & 8' ? 8 : 2); };
  const r1 = sl({ root:'4th & 2', go:GO }, 0, ['v', null, null]);
  const r2 = sl({ root:'4th & 2', kick:KICK }, 1, [null, 'v', null]);
  const r3 = sl(v => ({ root:'4th & 2', go:['p', '1 − p', '+3.0', '−1.5'], punt:0.2, gw:clamp(v / 100, 0, 1) }), 0, [null, null, 0.2]);
  const r5 = sl({ root:'4th & 8', go:['0.3', '0.7', '+3.0', '−1.5'] }, 0, ['v', null, null]);
  // choice rounds: compact tree on top, the three plays taking turns below
  const chc = c => ctx => { const b = playing(-1).b; panel(ctx, 16, 112, 488, 238); tree(ctx, 22, 118, 478, 226, Object.assign({ hl:b }, c)); mini(ctx, 24, 362, 472, 104, -1, c.root === '4th & 8' ? 8 : 2); };
  const r4 = chc({ root:'4th & 2', go:GO, kick:KICK, punt:0.2 });
  const r6 = chc({ root:'4th & 8', go:['0.3', '0.7', '+3.0', '−1.5'], kick:KICK, punt:0.2 });
  const r8 = chc({ root:'4th & 2', go:GO, kick:KICK, punt:0.2 });
  // R7: a season of 20 fourth-down calls; the call being played is outlined in turn; the student's extra points fill a bar
  const r7 = (ctx, v) => { const t = now(), cur = Math.floor(mod(t, 20 * PER) / PER);
    panel(ctx, 24, 120, 576, 350);
    for (let i = 0; i < 20; i++) { const x = 46 + (i % 10) * 54, y = 146 + Math.floor(i / 10) * 66, on = i === cur; ctx.fillStyle = on ? '#e6efff' : '#fff'; U.rr(ctx, x, y, 46, 52, 9); ctx.fill();
      ctx.strokeStyle = on ? HAWK : '#c3c8d6'; ctx.lineWidth = on ? 3 : 1.5; ctx.stroke(); txt(ctx, String(i + 1), x + 23, y + 20, on ? HAWK : SOFT, 13, 'center'); line(ctx, x + 10, y + 36, x + 36, y + 36, '#7fbf8a', 6); dot(ctx, x + 23, y + 36, '#8a4b22', 4); }
    evBars(ctx, 40, 300, 540, [0.75, null, 0.2], 0);
    txt(ctx, '× 20', 470, 446, VIO, 18);
    mini(ctx, 620, 206, 300, 104, 0);
    panel(ctx, 612, 324, 316, 140); const W = 270, x = 634, y = 380, f = clamp(v / 30, 0, 1); ctx.fillStyle = '#eef0f6'; U.rr(ctx, x, y, W, 26, 8); ctx.fill();
    if (f > 0) { ctx.fillStyle = 'rgba(123,92,255,.8)'; U.rr(ctx, x, y, Math.max(8, W * f), 26, 8); ctx.fill(); } ctx.strokeStyle = '#9aa0b5'; ctx.lineWidth = 1.5; U.rr(ctx, x, y, W, 26, 8); ctx.stroke();
    [0, 10, 20, 30].forEach(q => { line(ctx, x + W * q / 30, y + 26, x + W * q / 30, y + 33, SOFT, 1.5); txt(ctx, String(q), x + W * q / 30, y + 50, SOFT, 13, 'center'); });
    word(ctx, 'extra points', 634, 360, SOFT, 15, 270); };

  /* ================= H183 · Fourth Down Call ================= */
  G('w-sport')('H183', 'spfb4th', '🤔', 'Fourth Down Call', 'Decisions by Expected Value: EV = Σ (chance × value)',
    'On fourth down a team must choose: <b>go for it</b> (try to gain the yards), kick a <b>field goal</b> (3 points), or <b>punt</b> the ball away. Analysts give every result a value in <b>expected points</b>: keeping the ball near the goal is worth points, and handing it to the other team costs points. The <b>expected value</b> of a choice is each chance × its value, added up: EV = Σ (chance × value). The best long-run choice is the one with the highest EV, and a <b>break-even</b> chance is where two choices have equal EV. Expected value is an average over many games, so the score and the time left can still change which risk is wise.',
    'EV = p × (value if it works) + (1 − p) × (value if it fails)      break-even: EV(go) = EV(punt)      extra points = (EV gap) × number of calls',
    'Multiply each chance by its value and add. A value below zero (a loss) makes that part negative. For the break-even chance, write EV(go) as 4.5p − 1.5 and solve 4.5p − 1.5 = 0.2.',
    'Play 20 rounds of a simple game with a friend: on each turn choose "safe" (always 1 point) or "risky" (roll a die: 5 or 6 gives 4 points, anything else 0). Work out the expected value of each choice first, then see which one wins over 20 turns.',
    [ pic('Go for it?', 'Fourth down and 2 at the opponent\'s 30-yard line. Going for it works with chance <b>0.5</b> and is then worth <b>+3.0</b> expected points; if it fails the other team gets the ball, worth <b>−1.5</b>. Find the expected value of going for it.', 0.75, [-2, 3, 0.05, 'expected value (points)'],
        'EV = 0.5 × 3.0 + 0.5 × (−1.5) = 1.5 − 0.75 = 0.75 expected points.', r1),
      pic('The field goal', 'From the same spot the kicker makes the field goal with chance <b>0.4</b> for <b>3</b> points. A miss gives the other team the ball, worth <b>−1.0</b>. Find the expected value of kicking.', 0.6, [-2, 3, 0.05, 'expected value (points)'],
        'EV = 0.4 × 3 + 0.6 × (−1.0) = 1.2 − 0.6 = 0.6 expected points.', r2),
      pic('Break-even chance', 'A punt is worth <b>0.2</b> expected points. Going for it with chance p is worth <b>p × 3.0 + (1 − p) × (−1.5)</b>. What is the smallest whole-number chance, in %, that makes going for it better than punting?', 38, [0, 100, 1, 'chance of success (%)'],
        'EV(go) = 3.0p − 1.5 + 1.5p = 4.5p − 1.5. Going is better when 4.5p − 1.5 > 0.2, so p > 1.7 ÷ 4.5 ≈ 0.378. The smallest whole percentage above 37.8 % is 38 %.', r3),
      chp('Make the call', 'At fourth and 2, going for it is worth <b>0.75</b>, the field goal <b>0.6</b> and the punt <b>0.2</b> expected points. Which call has the highest expected value?',
        ['Go for it', 'Kick the field goal', 'Punt the ball away', 'They are all worth the same'], 1,
        '0.75 > 0.6 > 0.2, so going for it has the highest expected value. Over many such fourth downs it earns the most points on average.', r4),
      pic('Fourth and long', 'Now it is fourth and <b>8</b> from the same spot. Going for it works with chance only <b>0.3</b> (then worth <b>+3.0</b>) and fails otherwise (worth <b>−1.5</b>). Find the expected value of going for it.', -0.15, [-2, 3, 0.05, 'expected value (points)'],
        'EV = 0.3 × 3.0 + 0.7 × (−1.5) = 0.9 − 1.05 = −0.15 expected points: below zero, so on average this call costs points.', r5),
      chp('The new best call', 'At fourth and 8: going for it is worth <b>−0.15</b>, the field goal is still worth <b>0.6</b> and the punt <b>0.2</b>. What is the best call now?',
        ['Go for it', 'Kick the field goal', 'Punt the ball away', 'They are all worth the same'], 2,
        'Now 0.6 > 0.2 > −0.15, so the field goal has the highest expected value. The best call depends on the distance needed.', r6),
      pic('Over a season', 'A coach faces <b>20</b> fourth-and-2 calls like the first one in a season. How many extra points does going for it (<b>0.75</b> each) earn on average compared with punting (<b>0.2</b> each)?', 11, [0, 30, 0.5, 'extra points'],
        'Each call gains 0.75 − 0.2 = 0.55 expected points, so over 20 calls: 0.55 × 20 = 11 extra points on average.', r7),
      chp('Why still punt?', 'Going for it has the higher expected value, yet coaches sometimes still punt. Which is the best reason?',
        ['EV is an average; score and clock matter too', 'Punts always lead to more points later', 'The rules force a punt on fourth down', 'The kicker needs more practice in games'], 1,
        'Expected value is an average over many games. Late in a close game one failure can decide the result, so the score and the time left can make the safer choice wiser.', r8) ]);
})();
