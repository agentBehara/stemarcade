/* ================= Real World · Sports · Cricket: Net Run Rate (syllabus topic H198) =================
   A points table of four fictional sides (codes RVK, HCO, PLM, SNB only) whose rows slide in, two run-rate bars
   (scored and conceded) where the conceded bar slides onto the scored bar to show the subtraction, innings strips of
   20 over boxes, a ring for a part-finished over, and a chase chart with the target line.
   Eight rounds: NRR for one match, NRR after a quick chase, how many overs an all-out innings counts, the run rate
   that goes into NRR, 58.4 overs as a decimal, a season NRR, why winning margins matter, and how fast to finish a chase.
   The run-rate bars carry no scale, and the student's value is always drawn on its own scale, so nothing lines up at
   the answer; the chase round moves along the student's own chase line, never along a 10-an-over line. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, BLU } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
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
  const panel = (ctx, x, y, w, h, fill = 'rgba(255,255,255,.92)') => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = '#d4cfe6'; ctx.lineWidth = 2; ctx.stroke(); };
  const cball = (ctx, x, y, r = 7, spin = 0.5) => { circ(ctx, x, y, r, '#b8322a', '#7c1f19', 1.2); ctx.save(); ctx.translate(x, y); ctx.rotate(spin);
    ctx.strokeStyle = '#f3e3c8'; ctx.lineWidth = Math.max(1, r * 0.16); ctx.beginPath(); ctx.moveTo(-r * 0.92, -r * 0.18); ctx.lineTo(r * 0.92, -r * 0.18); ctx.moveTo(-r * 0.92, r * 0.18); ctx.lineTo(r * 0.92, r * 0.18); ctx.stroke(); ctx.restore(); };
  const grow = (n, per, ph = 0) => { const u = fr(now() / per + ph); return u < 0.45 ? n : Math.min(n, Math.floor((u - 0.45) / 0.5 * (n + 1))); };
  const KITE = '#2f6fb5', OWL = '#c2492f';

  /* ---- the student's own value on a bar with its own scale (min may be negative); a soft cursor sweeps from 0 to it ---- */
  const vbar = (ctx, v, x, y, w, min, max, ticks, key) => { word(ctx, key, x, y - 12, VIO, 14, 'left', w); const X = q => x + w * (cl(q, min, max) - min) / (max - min), z = X(0), e = X(v);
    ctx.fillStyle = '#eeeaf8'; U.rr(ctx, x, y, w, 22, 8); ctx.fill();
    if (Math.abs(e - z) > 1) { ctx.fillStyle = 'rgba(123,92,255,.35)'; ctx.fillRect(Math.min(z, e), y, Math.abs(e - z), 22);
      const k = Math.min(1, fr(now() / 2.8) / 0.85), c = z + (e - z) * k; ctx.fillStyle = 'rgba(58,47,176,.45)'; ctx.fillRect(c - 2, y, 4, 22); }
    if (min < 0) line(ctx, z, y - 3, z, y + 25, INK, 1.5); line(ctx, e, y - 4, e, y + 26, VIO, 3);
    ticks.forEach(q => { const tx = X(q); line(ctx, tx, y + 22, tx, y + 28, SOFT, 1.5); txt(ctx, (q < 0 ? '−' : q > 0 && min < 0 ? '+' : '') + fmt(Math.abs(q)), tx, y + 42, SOFT, 12, 'center'); }); };

  /* ---- two run-rate bars without a scale: scored (blue) and conceded (red); in a loop the conceded bar slides up onto
     the scored bar, so the part left over is the net run rate; at t = 0 both bars sit in their rows ---- */
  const rbars = (ctx, x, y, sc, rf, ra, labF, labA) => { const u = fr(now() / 7 + 0.1), k = u < 0.35 ? 0 : u < 0.55 ? ease((u - 0.35) / 0.2) : u < 0.85 ? 1 : 1 - ease((u - 0.85) / 0.15);
    word(ctx, 'scored', x, y - 8, KITE, 14, 'left', 200); word(ctx, 'conceded', x, y + 62, OWL, 14, 'left', 200);
    ctx.fillStyle = 'rgba(47,111,181,.8)'; U.rr(ctx, x, y, rf * sc, 34, 6); ctx.fill(); const shx = x + rf * sc * fr(now() / 3.5); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(Math.max(x, shx - 14), y, Math.min(28, x + rf * sc - shx + 14), 34); txt(ctx, labF, x + 12, y + 24, '#fff', 17);
    if (k > 0.5) { ctx.fillStyle = 'rgba(123,92,255,' + (0.5 * (k - 0.5) * 2).toFixed(2) + ')'; const a = Math.min(rf, ra) * sc, b = Math.max(rf, ra) * sc; ctx.fillRect(x + a, y - 4, b - a, 42); }
    const yy = y + 70 - 70 * k; ctx.globalAlpha = 1 - 0.35 * k; ctx.fillStyle = 'rgba(194,73,47,.85)'; U.rr(ctx, x, yy, ra * sc, 34, 6); ctx.fill(); txt(ctx, labA, x + 12, yy + 24, '#fff', 17); ctx.globalAlpha = 1; };

  /* ---- an innings as 20 over boxes: full overs filled, part of an over shown by balls; wickets fall in a loop ---- */
  const strip = (ctx, x, y, w, full, balls, col, quota = 20) => { const bw = w / quota;
    for (let i = 0; i < quota; i++) { const bx = x + i * bw; ctx.fillStyle = i < full ? col : '#f4f2fa'; ctx.fillRect(bx + 2, y, bw - 4, 30);
      if (i >= full) { ctx.setLineDash(i === full && balls ? [] : [4, 3]); ctx.strokeStyle = '#b9b3cf'; ctx.lineWidth = 1.5; ctx.strokeRect(bx + 2, y, bw - 4, 30); ctx.setLineDash([]); }
      if (i === full) for (let b = 0; b < balls; b++) circ(ctx, bx + 6 + (b % 3) * ((bw - 12) / 2), y + 9 + Math.floor(b / 3) * 12, 3.2, col); } };

  /* ---- a points table: rows slide in one after another in a slow loop (complete at t = 0) ---- */
  const table = (ctx, x, y, w, rows, cols) => { const u = fr(now() / 9); ctx.fillStyle = '#2b3550'; U.rr(ctx, x, y, w, 36, 10); ctx.fill();
    ctx.save(); U.rr(ctx, x, y, w, 36, 10); ctx.clip(); const sx = x - 80 + (w + 160) * fr(now() / 5 + 0.5), g = ctx.createLinearGradient(sx - 60, 0, sx + 60, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(x, y, w, 36); ctx.restore();
    const cx = [x + 18, x + w * 0.36, x + w * 0.56, x + w * 0.76, x + w - 18];
    cols.forEach((c, i) => word(ctx, c, cx[i], y + 24, '#fff', 14, i ? (i === 4 ? 'right' : 'center') : 'left', w * 0.2));
    rows.forEach((r, j) => { const s = u < 0.5 ? 1 : ease((u - 0.5 - j * 0.07) / 0.15), yy = y + 44 + j * 44; if (s <= 0) return; ctx.globalAlpha = s; ctx.save(); ctx.translate((1 - s) * 60, 0);
      ctx.fillStyle = r.hl ? '#eef4fc' : '#fff'; U.rr(ctx, x, yy, w, 38, 9); ctx.fill(); ctx.strokeStyle = r.hl ? KITE : '#d4cfe6'; ctx.lineWidth = r.hl ? 2.5 : 1.5; ctx.stroke();
      circ(ctx, x + 22, yy + 19, 8, r.c); txt(ctx, r.v[0], x + 38, yy + 26, INK, 17);
      r.v.slice(1).forEach((s2, i) => txt(ctx, s2, cx[i + 1], yy + 26, INK, 17, i === 3 ? 'right' : 'center')); ctx.restore(); ctx.globalAlpha = 1; }); };

  /* ---- one over as a ring of six ball slots, c of them bowled ---- */
  const ring = (ctx, cx, cy, R, c) => { circ(ctx, cx, cy, R, null, '#c9c2df', 2);
    for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + i * TAU / 6, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), on = i < c;
      circ(ctx, x, y, R * 0.3, on ? '#fff6ea' : '#f1eff6', on ? '#b8322a' : '#bfc3d1', 2); if (on) cball(ctx, x, y, R * 0.18, a); } };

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

  const COLS = ['team', 'played', 'won', 'points', 'NRR'];
  const TEAMS = [{ c:KITE, v:['RVK', '4', '3', '6', '?'], hl:true }, { c:OWL, v:['HCO', '4', '3', '6', '+0.41'] }, { c:'#3c9a5a', v:['PLM', '4', '2', '4', '−0.12'] }, { c:'#8b6bc4', v:['SNB', '4', '0', '0', '−1.30'] }];

  /* ---- round pictures (the picture area is y 200–505; the value badge sits above it on the right) ---- */
  // R1: one match, 20 overs each way; the two bars and the innings strips; the student's NRR on its own scale
  const r1 = (ctx, v) => { panel(ctx, 30, 200, 900, 305); strip(ctx, 60, 226, 400, 20, 0, KITE); strip(ctx, 500, 226, 400, 20, 0, OWL);
    word(ctx, 'scored', 60, 220, KITE, 13, 'left', 200); word(ctx, 'conceded', 500, 220, OWL, 13, 'left', 200);
    rbars(ctx, 60, 300, 44, 9, 7.5, '180 ÷ 20', '150 ÷ 20'); vbar(ctx, v, 520, 440, 380, -3, 3, [-3, -2, -1, 0, 1, 2, 3], 'net run rate'); };
  // R2: a quick chase: 151 in 15 overs (5 overs unused), then 150 conceded in 20
  const r2 = (ctx, v) => { panel(ctx, 30, 200, 900, 305); strip(ctx, 60, 226, 400, 15, 0, KITE); strip(ctx, 500, 226, 400, 20, 0, OWL);
    word(ctx, 'scored', 60, 220, KITE, 13, 'left', 200); word(ctx, 'conceded', 500, 220, OWL, 13, 'left', 200);
    rbars(ctx, 60, 300, 38, 151 / 15, 7.5, '151 ÷ 15', '150 ÷ 20'); vbar(ctx, v, 520, 440, 380, 0, 4, [0, 1, 2, 3, 4], 'net run rate (match)'); };
  // R3 (choice): all out after 16 overs and 2 balls of a 20-over match; the ten wickets fall one by one in a loop
  const wickets = (ctx, x, y, n) => { for (let i = 0; i < 10; i++) { const wx = x + i * 44, down = i < n;
    ctx.save(); ctx.translate(wx, y); ctx.rotate(down ? 0.5 : 0); [-7, 0, 7].forEach(dx => { ctx.fillStyle = '#e2c48c'; ctx.fillRect(dx - 2, -40, 4, 40); }); ctx.fillStyle = '#8a5a2c'; ctx.fillRect(-10, -44, 20, 3); ctx.restore(); } };
  const r3 = ctx => { panel(ctx, 30, 110, 470, 360); txt(ctx, '120', 60, 160, KITE, 30); word(ctx, 'all out', 130, 158, OWL, 20, 'left', 200);
    strip(ctx, 50, 200, 430, 16, 2, KITE); wickets(ctx, 70, 330, grow(10, 7)); ctx.fillStyle = '#7fbf6a'; ctx.fillRect(46, 330, 438, 6); cball(ctx, 60 + 420 * fr(now() / 5), 323, 6, now() * 5);
    txt(ctx, '16.2', 60, 400, INK, 26); word(ctx, 'overs', 118, 400, SOFT, 18, 'left', 140); txt(ctx, '20', 300, 400, INK, 26); word(ctx, 'over match', 334, 400, SOFT, 18, 'left', 150); };
  // R4: the all-out innings again; the runs are spread over the whole quota; the student's run rate on its own bar
  const r4 = (ctx, v) => { panel(ctx, 30, 200, 900, 305); txt(ctx, '120', 60, 250, KITE, 30); word(ctx, 'all out', 130, 248, OWL, 20, 'left', 200);
    strip(ctx, 60, 270, 840, 16, 2, KITE); wickets(ctx, 500, 254, grow(10, 7)); const wsh = 840 * fr(now() / 5); ctx.fillStyle = 'rgba(47,111,181,.18)'; ctx.fillRect(60, 266, wsh, 38);
    vbar(ctx, v, 60, 400, 840, 0, 12, [0, 2, 4, 6, 8, 10, 12], 'run rate for NRR'); };
  // R5: three matches' bowling: 20, 20 and 18.4 overs; the last over of the third match as a ring with 4 of 6 balls
  const r5 = (ctx, v) => { panel(ctx, 30, 200, 900, 305);
    [[20, 0], [20, 0], [18, 4]].forEach(([f, b], i) => { const y = 226 + i * 44; txt(ctx, ['20.0', '20.0', '18.4'][i], 64, y + 22, INK, 20); strip(ctx, 130, y, 520, f, b, OWL); });
    ring(ctx, 780, 290, 58, grow(4, 6)); vbar(ctx, v, 60, 440, 840, 0, 60, [0, 10, 20, 30, 40, 50, 60], 'overs bowled as a decimal'); };
  // R6: the season: table rows slide in; the season's two run-rate bars
  const r6 = (ctx, v) => { table(ctx, 30, 200, 470, TEAMS.slice(0, 3), COLS); panel(ctx, 520, 200, 410, 305);
    rbars(ctx, 540, 236, 40, 500 / 60, 450 / (58 + 4 / 6), '500 ÷ 60', '450 ÷ 58.4'); vbar(ctx, v, 540, 440, 370, -1, 2, [-1, 0, 1, 2], 'net run rate (season)'); };
  // R7 (choice): two teams level on points at the top of the table; rows slide in
  const r7 = ctx => { table(ctx, 30, 110, 470, [{ c:KITE, v:['RVK', '6', '4', '8', '?'], hl:true }, { c:OWL, v:['HCO', '6', '4', '8', '?'], hl:true }, { c:'#3c9a5a', v:['PLM', '6', '3', '6', '−0.20'] }, { c:'#8b6bc4', v:['SNB', '6', '1', '2', '−1.10'] }], COLS); };
  // R8: the chase chart: target 160; the student's own chase finishes at v overs, a ball runs along it in a loop
  const r8 = (ctx, v) => { panel(ctx, 30, 200, 900, 305); const x0 = 100, y0 = 440, w = 780, h = 200, X = o => x0 + w * o / 20, Y = r => y0 - h * r / 200;
    [0, 50, 100, 150, 200].forEach(q => { line(ctx, x0, Y(q), x0 + w, Y(q), 'rgba(120,110,160,.15)', 1); txt(ctx, String(q), x0 - 8, Y(q) + 4, SOFT, 12, 'right'); });
    [0, 4, 8, 12, 16, 20].forEach(q => { line(ctx, X(q), y0, X(q), y0 + 6, SOFT, 1.5); txt(ctx, String(q), X(q), y0 + 20, SOFT, 12, 'center'); });
    line(ctx, x0, y0, x0 + w, y0, INK, 2); line(ctx, x0, y0, x0, Y(200), INK, 2); word(ctx, 'overs', x0 + w, y0 + 36, SOFT, 13, 'right', 120); word(ctx, 'runs', x0 + 6, Y(200) - 8, SOFT, 13, 'left', 120);
    ctx.setLineDash([8, 6]); ctx.lineDashOffset = -now() * 10; line(ctx, x0, Y(160), x0 + w, Y(160), OWL, 2.5); ctx.setLineDash([]); ctx.lineDashOffset = 0; word(ctx, 'target', x0 + 8, Y(160) - 6, OWL, 13, 'left', 120);
    if (cl(v, 0, 20) <= 0.05) cball(ctx, X(0) + 8, Y(0) - 8, 7, now() * 2);
    const e = cl(v, 0, 20); if (e > 0.05) { line(ctx, X(0), Y(0), X(e), Y(160), VIO, 3); const k = fr(now() / 4 + 0.6); cball(ctx, X(e * k), Y(160 * k), 7, now() * 4); }
    ctx.setLineDash([4, 5]); line(ctx, X(e), Y(160), X(e), y0, VIO, 2); ctx.setLineDash([]); };

  /* ================= H198 · Net Run Rate ================= */
  G('w-sport')('H198', 'spcrnrr', '📈', 'Net Run Rate', 'Net Run Rate = Runs Scored ÷ Overs Faced − Runs Conceded ÷ Overs Bowled',
    'A team\'s <b>net run rate</b> (NRR) is the rate at which it scores minus the rate at which it concedes: runs scored ÷ overs faced − runs conceded ÷ overs bowled. Over a tournament, add up all the runs and all the overs first, and divide only at the end. Overs must be decimals: 10.4 overs means 10 overs and 4 balls, which is 10 + 4 ÷ 6 ≈ 10.67 overs. A positive NRR means the team scores faster than it gives runs away. When a team is <b>all out</b>, its innings counts as the full quota of overs, however early it ended. Tournaments use NRR to separate teams that finish level on points, so the size of a win matters too.',
    'NRR = runs scored ÷ overs faced − runs conceded ÷ overs bowled      decimal overs = full overs + balls ÷ 6',
    'Work out the two run rates separately, each with its own overs as a decimal, and only then subtract: scored rate − conceded rate.',
    'Take the results of a small school or club tournament and work out every team\'s net run rate. Check whether the order in the table changes for teams level on points.',
    [ pic('One match', 'Your team scores <b>180</b> in its <b>20</b> overs and then concedes <b>150</b> in <b>20</b> overs. NRR = runs scored ÷ overs faced − runs conceded ÷ overs bowled. What is the NRR from this match?', 1.5, [-3, 3, 0.05, 'net run rate'],
        '180 ÷ 20 = 9.00 runs an over scored, 150 ÷ 20 = 7.50 conceded. NRR = 9.00 − 7.50 = +1.50.', r1),
      pic('A quick chase', 'Your bowlers hold the other side to <b>150</b> in <b>20</b> overs, and your batters chase down <b>151</b> in only <b>15</b> overs. What is your NRR from this match, to two decimal places?', 2.57, [0, 4, 0.01, 'net run rate (match)'],
        'Scored: 151 ÷ 15 ≈ 10.07 runs an over. Conceded: 150 ÷ 20 = 7.50. NRR ≈ 10.07 − 7.50 = +2.57. Chasing quickly lifts the rate scored.', r2),
      chp('All out', 'Your team is bowled out for <b>120</b> after <b>16.2</b> overs of a <b>20</b>-over match. For net run rate, how many overs count as faced?', ['The 16.2 overs they batted', '16.33 overs, as a decimal', 'The full 20 overs', '10 overs, one for each wicket'], 3,
        'An all-out team is treated as if it faced its full quota, so the innings counts as 20 overs. Otherwise being bowled out early would wrongly raise the run rate.', r3),
      pic('Spread over the quota', 'So the <b>120</b> runs of that all-out innings are divided by the full <b>20</b> overs. What run rate goes into the NRR?', 6, [0, 12, 0.1, 'run rate for NRR'],
        '120 ÷ 20 = 6.0 runs an over. Dividing by the overs actually batted would give a higher, unfair rate.', r4),
      pic('Overs as a decimal', 'Over three matches your bowlers bowled <b>20</b>, <b>20</b> and <b>18.4</b> overs, which is <b>58.4</b> overs on the scoreboard. Write 58.4 overs as a decimal, to two decimal places.', 58.67, [50, 60, 0.01, 'overs bowled as a decimal'],
        '58.4 means 58 overs and 4 balls. 4 ÷ 6 ≈ 0.67, so 58.4 overs ≈ 58.67 overs.', r5),
      pic('Season NRR', 'Across the season your team scored <b>500</b> runs in <b>60</b> overs and conceded <b>450</b> runs in <b>58.4</b> overs. What is the season NRR, to two decimal places?', 0.66, [-1, 2, 0.01, 'net run rate (season)'],
        'Scored: 500 ÷ 60 ≈ 8.33. Conceded: 450 ÷ 58.67 ≈ 7.67. NRR ≈ 8.33 − 7.67 = +0.66.', r6),
      chp('Level on points', 'RVK and HCO both finish on <b>8</b> points, and only one of them can reach the final. Why did the size of each team\'s wins matter?', ['Net run rate separates teams level on points', 'Bigger wins earn extra points in the table', 'The team that hit more sixes in the season goes through', 'Margins only change the players\' batting and bowling averages'], 1,
        'Teams level on points are ranked by net run rate. Big wins and quick chases raise NRR, so the margin can decide who reaches the final.', r7),
      pic('Chase it quickly', 'Chasing <b>160</b>, your team wants a run rate of at least <b>10</b> an over in this match to lift its NRR. Within how many overs must it reach 160?', 16, [0, 20, 0.5, 'overs to finish the chase'],
        'Overs = runs ÷ rate = 160 ÷ 10 = 16 overs. Finishing sooner gives an even higher run rate.', r8) ]);
})();
