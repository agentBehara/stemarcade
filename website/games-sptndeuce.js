/* ================= Real World · Sports · Tennis: Deuce Maths (syllabus topic H194) =================
   Chance in a tennis game: a player wins each point with probability p = 0.6 (q = 0.4 for the opponent). Pictures:
   probability trees whose given path lights up point by point, the deuce–advantage chain with a token stepping
   through a fixed, pre-set sequence of points, the score grid from 0–0 to deuce, a "play 1000 games" tally filling,
   and path-counting pictures that cycle through a few sample orders. The student's chance fills a gauge with a ghost
   of the previous setting; the student's count is shown as a block of dots.
   Eight rounds: four points in a row, two in a row from deuce, back to deuce, winning from deuce, winning the game,
   why a small edge grows, the number of ways to reach 3–3, and the number of ways to win 4–2.
   Motion never acts out an answer: the lit paths are the ones named in the question, the token's sequence is fixed
   and ends once won and once lost, the counting pictures show only some of the orders, and the 1000-game tally is
   shown only in the choice round that comes after the game-winning chance has been found. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Real World · Sports · Tennis';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const sm = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const word = (ctx, key, x, y, col = SOFT, size = 15, align = 'left', maxW = 200) => { const s = T(key); ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { size: w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, color:col, align }); };
  const given = (ctx, list, x = 40, y = 150, size = 19) => { list.forEach(g => { ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size, color:VIO }); x += w + 12; }); };
  const GH = {}; const ghostOf = (key, v) => { const g = GH[key] || (GH[key] = { cur:v, held:0, prev:null });
    if (Math.abs(v - g.cur) > 1e-9) { if (g.held > 24) g.prev = g.cur; g.cur = v; g.held = 0; } else g.held++; return g.prev; };
  const YOU = '#2f6db5', OPP = '#d9822b';

  /* ---- the picture board on the left (x 20–700) ---- */
  const board = (ctx, x = 20, y = 196, w = 680, h = 304) => { ctx.fillStyle = '#fbfaff'; U.rr(ctx, x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke(); };
  // a vertical gauge (x 716–930) for the student's chance, with a ghost of the previous setting
  const gauge = (ctx, v, pv, max, ticks, key) => { const x = 790, y0 = 466, h = 210; ctx.fillStyle = '#fff'; U.rr(ctx, 716, 196, 214, 304, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke();
    word(ctx, key, 823, 226, INK, 14, 'center', 200); ctx.fillStyle = '#efeaff'; U.rr(ctx, x - 16, y0 - h, 32, h, 10); ctx.fill();
    if (pv != null) { const y = y0 - h * cl(pv / max, 0, 1); line(ctx, x - 20, y, x + 20, y, 'rgba(123,92,255,.35)', 4); }
    const f = cl(v / max, 0, 1); if (f > 0.005) { ctx.fillStyle = VIO; U.rr(ctx, x - 16, y0 - h * f, 32, h * f, 10); ctx.fill(); const k = fr(now() / 2.2); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - 16, y0 - h * f * (1 - k), 32, 4); }
    ticks.forEach(t => { const y = y0 - h * t / max; line(ctx, x + 18, y, x + 26, y, SOFT, 1.5); U.text(ctx, t + ' %', x + 32, y + 5, { size:13, color:SOFT }); }); };
  // the student's count as a block of dots, 10 to a row
  const dots = (ctx, v, max, key) => { ctx.fillStyle = '#fff'; U.rr(ctx, 716, 196, 214, 304, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke(); word(ctx, key, 823, 226, INK, 14, 'center', 200);
    const n = Math.round(cl(v, 0, max)), k = fr(now() / 3); for (let i = 0; i < max; i++) { const x = 740 + (i % 10) * 18, y = 252 + Math.floor(i / 10) * 18;
      if (i < n) circ(ctx, x, y, 6.5, i === Math.floor(k * n) ? '#9b84ff' : VIO); else circ(ctx, x, y, 6, null, '#ddd6f3', 1.5); } };

  /* ---- tree pieces ---- */
  const node = (ctx, x, y, lab, col = INK, lit = 0, r = 22) => { circ(ctx, x, y, r, lit ? 'rgba(255,214,74,' + (0.35 + 0.5 * lit).toFixed(2) + ')' : '#fff', col, 2.5);
    U.text(ctx, lab, x, y + 5, { size:lab.length > 4 ? 12 : 14, color:col, align:'center' }); };
  const edge = (ctx, a, b, p, col, lit, r = 22) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d;
    line(ctx, a[0] + ux * r, a[1] + uy * r, b[0] - ux * r, b[1] - uy * r, lit ? '#e0a400' : 'rgba(43,35,64,.35)', lit ? 5 : 2.5);
    if (p) U.text(ctx, p, (a[0] + b[0]) / 2 - uy * 14, (a[1] + b[1]) / 2 + ux * 14 + 5, { size:14, color:col, align:'center', bg:'rgba(255,255,255,.85)' }); };
  // a pulse that runs along a list of points (the lit path), one edge per second; returns how far it has got
  const pulse = (ctx, pts, period) => { const n = pts.length - 1, u = fr(now() / period + 0.15) * (n + 1.2), i = Math.min(n - 1, Math.floor(u)), f = cl(u - i, 0, 1);
    if (u < n) { const x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * sm(f), y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * sm(f); circ(ctx, x, y, 9, 'rgba(255,200,40,.9)', '#b07a00', 2); }
    else { const [x, y] = pts[n], k = fr(now() / 1.2); circ(ctx, x, y, 12 + 16 * k, null, 'rgba(224,164,0,' + (0.7 * (1 - k)).toFixed(2) + ')', 3); }   // at the end: a slow ring spreads out
    return u; };

  /* ---- round pictures ---- */
  // R1: four points in a row: a chain of W branches (the given path) with L stubs; the pulse lights it point by point
  const SC = ['0–0', '15–0', '30–0', '40–0'];
  const r1 = (ctx, v) => { board(ctx); const P = [[70, 300], [210, 300], [350, 300], [490, 300], [630, 300]], u = pulse(ctx, P, 6);
    for (let i = 0; i < 4; i++) { const s = [P[i][0] + 70, 410]; edge(ctx, P[i], s, '0.4', OPP, 0); U.text(ctx, '…', s[0], s[1] + 6, { size:20, color:SOFT, align:'center' }); edge(ctx, P[i], P[i + 1], '0.6', YOU, u > i + 1); }
    P.forEach((p, i) => i < 4 ? node(ctx, p[0], p[1], SC[i], INK, u > i ? 1 : 0) : 0); node(ctx, 630, 300, '', YOU, u > 4 ? 1 : 0, 26); word(ctx, 'game won', 630, 260, YOU, 14, 'center', 120);
    pulse(ctx, P, 6); gauge(ctx, v, ghostOf(1, v), 50, [0, 10, 20, 30, 40, 50], 'your chance'); given(ctx, ['p = 0.6', 'q = 0.4']); };
  // R2/R3: the two points after deuce; `lit` lists the leaves whose paths light up
  const D = [80, 345], A1 = [300, 270], B1 = [300, 420], LV = [[530, 235, 'game won', YOU], [530, 305, 'deuce', INK], [530, 385, 'deuce', INK], [530, 455, 'game lost', OPP]];
  const tree2 = (ctx, lit) => { board(ctx); const t = now(), per = 5;
    const paths = lit.map(i => [D, i < 2 ? A1 : B1, LV[i]]); let us = paths.map((pp, j) => pulse(ctx, pp, per));
    [[D, A1, '0.6', YOU], [D, B1, '0.4', OPP]].forEach(([a, b, p, c], i) => edge(ctx, a, b, p, c, lit.some((l, j) => (l < 2) === !i && us[j] > 1)));
    LV.forEach(([x, y, w, c], i) => { const par = i < 2 ? A1 : B1, k = lit.indexOf(i); edge(ctx, par, [x, y], i % 2 ? '0.4' : '0.6', i % 2 ? OPP : YOU, k >= 0 && us[k] > 2); node(ctx, x, y, '', c, k >= 0 && us[k] > 2 ? 1 : 0, 16); word(ctx, w, x + 26, y + 5, c, 14, 'left', 140); });
    node(ctx, D[0], D[1], '40–40', INK, 1, 26); node(ctx, A1[0], A1[1], 'W', YOU, lit.some((l, j) => l < 2 && us[j] > 1) ? 1 : 0); node(ctx, B1[0], B1[1], 'L', OPP, lit.some((l, j) => l >= 2 && us[j] > 1) ? 1 : 0);
    paths.forEach(pp => pulse(ctx, pp, per)); };
  const r2 = (ctx, v) => { tree2(ctx, [0]); gauge(ctx, v, ghostOf(2, v), 100, [0, 25, 50, 75, 100], 'your chance'); given(ctx, ['p = 0.6', 'q = 0.4']); };
  const r3 = (ctx, v) => { tree2(ctx, [1, 2]); gauge(ctx, v, ghostOf(3, v), 100, [0, 25, 50, 75, 100], 'your chance'); given(ctx, ['p = 0.6', 'q = 0.4']); };
  // R4: the deuce chain; a token steps through a fixed sequence of points (one game won, one lost), one point per 0.8 s
  const CHN = [[80, 'game lost', OPP], [215, 'advantage', OPP], [360, 'deuce', INK], [505, 'advantage', YOU], [640, 'game won', YOU]], CY = 370;
  const SEQ = [2, 3, 2, 1, 2, 3, 4, 4, 2, 3, 2, 1, 0, 0];   // the token's states, in order (it rests two steps at each end)
  const chain = ctx => { board(ctx); const t = now();
    for (let i = 0; i < 4; i++) { const a = CHN[i][0], b = CHN[i + 1][0], m = (a + b) / 2;
      if (i > 0) { ctx.strokeStyle = 'rgba(47,109,181,.7)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(a + 10, CY - 26); ctx.quadraticCurveTo(m, CY - 78, b - 14, CY - 28); ctx.stroke(); arrow(ctx, b - 26, CY - 38, b - 12, CY - 27, YOU, 2.5); U.text(ctx, '0.6', m, CY - 60, { size:14, color:YOU, align:'center', bg:'rgba(255,255,255,.85)' }); }
      if (i < 3) { ctx.strokeStyle = 'rgba(217,130,43,.8)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(b - 10, CY + 26); ctx.quadraticCurveTo(m, CY + 78, a + 14, CY + 28); ctx.stroke(); arrow(ctx, a + 26, CY + 38, a + 12, CY + 27, OPP, 2.5); U.text(ctx, '0.4', m, CY + 70, { size:14, color:OPP, align:'center', bg:'rgba(255,255,255,.85)' }); } }
    CHN.forEach(([x, w, c], i) => { circ(ctx, x, CY, i === 2 ? 28 : 24, '#fff', c, 2.5); if (i === 2) U.text(ctx, '40–40', x, CY + 5, { size:13, color:INK, align:'center' }); word(ctx, w, x, CY - (i % 2 ? 92 : -100) + (i % 2 ? 0 : 0), c, 14, 'center', 130); });
    const u = fr(t / (SEQ.length * 0.8) + 0.05) * SEQ.length, i = Math.floor(u), f = sm((u - i) / 0.5), a = CHN[SEQ[i]][0], b = CHN[SEQ[(i + 1) % SEQ.length]][0], x = a + (b - a) * f;
    circ(ctx, x, CY - 2 * Math.sin(Math.PI * f) * 8 - 3 * Math.abs(Math.sin(now() * 2.4)), 11, '#d8ea3a', '#8f9a20', 1.5);   // a small bounce while it waits
    circ(ctx, 50, 226, 7, YOU); word(ctx, 'you', 64, 231, YOU, 14, 'left', 120); circ(ctx, 200, 226, 7, OPP); word(ctx, 'opponent', 214, 231, OPP, 14, 'left', 140); };
  const r4 = (ctx, v) => { chain(ctx); gauge(ctx, v, ghostOf(4, v), 100, [0, 25, 50, 75, 100], 'your chance'); given(ctx, ['p² ÷ (p² + q²)', 'p = 0.6', 'q = 0.4']); };
  // R5: the score grid from 0–0 to deuce; a ball walks a fixed game (one point per 0.7 s)
  const GX = i => 120 + i * 105, GYp = j => 456 - j * 62, LBL = ['0', '15', '30', '40'];
  const WALK = [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2], [3, 3], [4, 3], [3, 3], [3, 4], [3, 3], [4, 3], [5, 3]];   // [your points, opponent's points]
  const grid = ctx => { board(ctx); for (let i = 0; i <= 3; i++) for (let j = 0; j <= 3; j++) { if (i < 3) line(ctx, GX(i), GYp(j), GX(i + 1), GYp(j), 'rgba(47,109,181,.3)', 2); if (j < 3) line(ctx, GX(i), GYp(j), GX(i), GYp(j + 1), 'rgba(217,130,43,.35)', 2); }
    for (let k = 0; k < 3; k++) { line(ctx, GX(3), GYp(k), GX(3) + 90, GYp(k), 'rgba(47,109,181,.3)', 2); line(ctx, GX(k), GYp(3), GX(k), GYp(3) - 40, 'rgba(217,130,43,.35)', 2); }
    for (let i = 0; i <= 3; i++) for (let j = 0; j <= 3; j++) circ(ctx, GX(i), GYp(j), i === 3 && j === 3 ? 14 : 7, i === 3 && j === 3 ? 'rgba(255,214,74,.6)' : '#fff', INK, 2);
    LBL.forEach((s, i) => { U.text(ctx, s, GX(i), 488, { size:13, color:YOU, align:'center' }); U.text(ctx, s, 82, GYp(i) + 5, { size:13, color:OPP, align:'center' }); });
    word(ctx, 'game won', GX(3) + 98, GYp(1) + 5, YOU, 14, 'left', 150); word(ctx, 'game lost', GX(1) - 20, GYp(3) - 48, OPP, 14, 'right', 150);
    U.text(ctx, '40–40', GX(3) + 20, GYp(3) - 16, { size:13, color:INK }); const pos = p => p[0] > 3 || p[1] > 3 ? (p[0] > 3 ? [GX(3) + 60 * (p[0] - 3), GYp(3)] : [GX(3), GYp(3) - 40]) : [GX(p[0]), GYp(p[1])];
    const u = fr(now() / (WALK.length * 0.7) + 0.1) * WALK.length, i = Math.min(WALK.length - 1, Math.floor(u)), f = sm((u - i) / 0.5), a = pos(WALK[i]), b = pos(WALK[Math.min(i + 1, WALK.length - 1)]);
    circ(ctx, a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f - 3 * Math.abs(Math.sin(now() * 2.4)), 10, '#d8ea3a', '#8f9a20', 1.5);
    circ(ctx, 440, 226, 7, YOU); word(ctx, 'you', 454, 231, YOU, 14, 'left', 100); circ(ctx, 560, 226, 7, OPP); word(ctx, 'opponent', 574, 231, OPP, 14, 'left', 110); };
  const r5 = (ctx, v) => { grid(ctx); gauge(ctx, v, ghostOf(5, v), 100, [0, 25, 50, 75, 100], 'your chance'); given(ctx, ['54.43 %', '27.65 %', '69.23 %']); };
  // R7: paths across the 3 × 3 score grid; a few sample orders are traced one after another (not all of them)
  const PATHS = ['WWWLLL', 'WLWLWL', 'LLWWLW', 'WLLWWL', 'LWLWLW', 'LLLWWW'];
  const lattice = (ctx, x0, y0, s) => { for (let i = 0; i <= 3; i++) { line(ctx, x0, y0 - i * s, x0 + 3 * s, y0 - i * s, 'rgba(43,35,64,.25)', 2); line(ctx, x0 + i * s, y0, x0 + i * s, y0 - 3 * s, 'rgba(43,35,64,.25)', 2); }
    const per = 2.4, u = fr(now() / (per * PATHS.length) + 0.02) * PATHS.length, n = Math.floor(u), f = (u - n);
    [n - 1, n].forEach((m, z) => { if (m < 0) return; const p = PATHS[m]; let x = x0, y = y0; ctx.strokeStyle = z ? '#e0a400' : 'rgba(224,164,0,.3)'; ctx.lineWidth = z ? 5 : 3; ctx.beginPath(); ctx.moveTo(x, y);
      const steps = z ? Math.min(6, f * 6.5) : 6; for (let k = 0; k < Math.floor(steps); k++) { p[k] === 'W' ? x += s : y -= s; ctx.lineTo(x, y); }
      if (z && steps < 6) { const fk = steps - Math.floor(steps), k = Math.floor(steps); const nx = p[k] === 'W' ? x + s * fk : x, ny = p[k] === 'W' ? y : y - s * fk; ctx.lineTo(nx, ny); ctx.stroke(); circ(ctx, nx, ny, 9, '#d8ea3a', '#8f9a20', 1.5); } else ctx.stroke(); });
    for (let i = 0; i <= 3; i++) for (let j = 0; j <= 3; j++) circ(ctx, x0 + i * s, y0 - j * s, 5, '#fff', INK, 1.5);
    { const k = fr(now() / 1.6); circ(ctx, x0 + 3 * s, y0 - 3 * s, 8 + 14 * k, null, 'rgba(224,164,0,' + (0.6 * (1 - k)).toFixed(2) + ')', 2.5); }   // the target 3–3 breathes
    U.text(ctx, '0–0', x0 - 8, y0 + 22, { size:14, color:INK, align:'center' }); U.text(ctx, '3–3', x0 + 3 * s + 8, y0 - 3 * s - 12, { size:14, color:INK, align:'center' });
    arrow(ctx, x0, y0 + 34, x0 + 60, y0 + 34, YOU, 3); word(ctx, 'you', x0 + 68, y0 + 39, YOU, 13, 'left', 100); arrow(ctx, x0 - 34, y0, x0 - 34, y0 - 60, OPP, 3); word(ctx, 'opponent', x0 - 34, y0 - 70, OPP, 13, 'center', 110); };
  const r7 = (ctx, v) => { board(ctx); lattice(ctx, 240, 430, 66); dots(ctx, v, 40, 'your count'); given(ctx, ['⁶C₃ = 6! ÷ (3! × 3!)']); };
  // R8: six points in order; the last is won; the two lost points move between sample places among the first five
  const ARR = [[0, 1], [1, 3], [0, 4], [2, 3], [1, 4]];
  const r8 = (ctx, v) => { board(ctx); const per = 2.2, u = fr(now() / (per * ARR.length) + 0.03) * ARR.length, n = Math.floor(u), f = sm(cl((u - n) * per / 0.8, 0, 1)), A = ARR[n], B = ARR[(n + 1) % ARR.length];
    for (let i = 0; i < 6; i++) { const x = 90 + i * 98, y = 330; ctx.fillStyle = i === 5 ? 'rgba(47,109,181,.15)' : '#fff'; U.rr(ctx, x - 36, y - 40, 72, 80, 12); ctx.fill(); ctx.strokeStyle = i === 5 ? YOU : '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, String(i + 1), x, y + 66, { size:14, color:SOFT, align:'center' }); }
    const pos = i => 90 + i * 98; [0, 1].forEach(z => { const x = pos(A[z]) + (pos(B[z]) - pos(A[z])) * f, lift = Math.sin(Math.PI * f) * 40; circ(ctx, x, 330 - lift, 26, OPP); U.text(ctx, 'L', x, 336 - lift, { size:20, color:'#fff', align:'center' }); });
    for (let i = 0; i < 6; i++) { const occ = [0, 1].some(z => (f < 0.5 ? A[z] : B[z]) === i); if (!occ || i === 5) { circ(ctx, pos(i), 330, 24, 'rgba(47,109,181,' + (i === 5 ? 1 : 0.55) + ')'); U.text(ctx, 'W', pos(i), 336, { size:19, color:'#fff', align:'center' }); } }
    { const k = fr(now() / 1.6); ctx.strokeStyle = 'rgba(47,109,181,' + (0.6 * (1 - k)).toFixed(2) + ')'; ctx.lineWidth = 2.5; U.rr(ctx, pos(5) - 40 - 10 * k, 286 - 10 * k, 80 + 20 * k, 88 + 20 * k, 14); ctx.stroke(); }   // the fixed last point
    line(ctx, pos(4) + 49, 270, pos(4) + 49, 400, 'rgba(43,35,64,.4)', 2); U.text(ctx, '4–2', pos(5), 250, { size:18, color:YOU, align:'center' });
    dots(ctx, v, 30, 'your count'); given(ctx, ['⁵C₂']); };
  // R6: "play 1000 games": a tally of points and games fills up (the game chance was found in the round before)
  const r6 = ctx => { ctx.fillStyle = '#fbfaff'; U.rr(ctx, 20, 120, 486, 380, 16); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke(); const k = 0.12 + 0.88 * fr(now() / 8 + 0.4), N = Math.round(1000 * k);
    U.text(ctx, String(N), 160, 172, { size:30, color:INK, align:'right' }); word(ctx, 'games played', 172, 170, SOFT, 16, 'left', 300);
    [['points won', 0.6, 230], ['games won', 0.736, 360]].forEach(([w, p, y]) => { word(ctx, w, 40, y, INK, 16, 'left', 420); const W = 420; ctx.fillStyle = '#efeaff'; U.rr(ctx, 40, y + 14, W, 46, 10); ctx.fill();
      ctx.fillStyle = YOU; U.rr(ctx, 40, y + 14, W * p * k, 46, 10); ctx.fill(); ctx.fillStyle = OPP; U.rr(ctx, 40 + W * p * k, y + 14, W * (1 - p) * k, 46, 10); ctx.fill();
      for (let s = 0; s <= 4; s++) line(ctx, 40 + W * s / 4, y + 64, 40 + W * s / 4, y + 72, SOFT, 1.5); });
    circ(ctx, 50, 466, 7, YOU); word(ctx, 'you', 64, 471, YOU, 14, 'left', 120); circ(ctx, 220, 466, 7, OPP); word(ctx, 'opponent', 234, 471, OPP, 14, 'left', 160); };

  /* ---- four-option rounds: the picture on the left (x < 505), the options on the right ---- */
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };

  /* ================= H194 · Deuce Maths ================= */
  G('w-sport')('H194', 'sptndeuce', '🔢', 'Deuce Maths', 'Probability: Independent Events, Repeats and Counting Paths',
    'If points are independent, the chance of several things all happening is the <b>product</b> of their chances, and the chance of either of two separate ways is the <b>sum</b>. From <b>deuce</b> (40–40) a player must win two points in a row; if the points are split, the score goes back to deuce, again and again. Adding up all those repeats gives a neat result: from deuce you win with probability <b>p² ÷ (p² + q²)</b>. To count the different orders of points, use combinations: <b>ⁿCₖ</b> ways to choose which k of n points one player wins.',
    'P(A and B) = P(A) × P(B)      P(A or B) = P(A) + P(B) (separate ways)      q = 1 − p      win from deuce = p² ÷ (p² + q²)      ⁿCₖ = n! ÷ (k! × (n − k)!)',
    'Multiply along a path and add separate paths. Turn a probability into a percentage by multiplying by 100.',
    'Toss a coin 20 times and record H or T. Count how often you get two heads in a row before two tails in a row, and compare it with ½ × ½ ÷ (½ × ½ + ½ × ½) = ½.',
    [ pic('Love game', 'A player wins each point with probability <b>p = 0.6</b>, and points are independent. What is the chance of winning a game <b>to love</b>: four points in a row (as a percentage)?', 13, [0, 50, 0.1, 'chance of four in a row (%)'],
        '0.6 × 0.6 × 0.6 × 0.6 = 0.6⁴ = 0.1296 ≈ 13.0 %.', r1),
      pic('Two in a row', 'At <b>deuce</b> (40–40) a player must win two points in a row to take the game. With p = <b>0.6</b>, what is the chance of winning the next two points?', 36, [0, 100, 1, 'chance of two in a row (%)'],
        '0.6 × 0.6 = 0.36 = 36 %.', r2),
      pic('Back to deuce', 'From deuce, the score returns to deuce if each player wins one of the next two points, in either order. What is the chance, with p = <b>0.6</b> and q = <b>0.4</b>?', 48, [0, 100, 1, 'chance back to deuce (%)'],
        'Win then lose, or lose then win: 0.6 × 0.4 + 0.4 × 0.6 = 2pq = 0.48 = 48 %.', r3),
      pic('Win from deuce', 'From deuce the chance of winning the game is <b>p² ÷ (p² + q²)</b>, because every pair of points either decides the game or returns to deuce. Work it out for p = <b>0.6</b>, q = <b>0.4</b>.', 69.2, [0, 100, 0.1, 'chance to win from deuce (%)'],
        'p² = 0.36 and q² = 0.16, so 0.36 ÷ (0.36 + 0.16) = 0.36 ÷ 0.52 ≈ 0.692 = 69.2 %.', r4),
      pic('Win the game', 'With p = 0.6 a player wins the game before deuce (4–0, 4–1 or 4–2) with probability <b>54.43 %</b>, reaches deuce with probability <b>27.65 %</b>, and from deuce wins <b>69.23 %</b> of the time. What is the total chance of winning the game?', 73.6, [0, 100, 0.1, 'chance to win the game (%)'],
        '54.43 % + 27.65 % × 0.6923 ≈ 54.43 % + 19.14 % ≈ 73.6 %.', r5),
      chp('A small edge grows', 'Winning <b>60 %</b> of points turns into winning about <b>74 %</b> of games. Why does a small edge on each point grow?', ['The better player always gets to serve more often', 'Players tire much faster when they are losing points', 'Deuce gives the weaker player an extra chance to win', 'Games need several points and a two-point lead'], 4,
        'One lucky point rarely decides a game: the winner needs at least four points and a two-point lead, so the stronger player\'s small edge on each point adds up.', r6),
      pic('Ways to deuce', 'How many different orders of points lead from 0–0 to <b>3–3</b>, with each player winning 3 of the first 6 points? Use <b>⁶C₃</b>.', 20, [0, 40, 1, 'ways to reach 3–3'],
        '⁶C₃ = 6! ÷ (3! × 3!) = 720 ÷ 36 = 20.', r7),
      pic('Ways to win 4–2', 'A player wins a game <b>4–2</b>. The last point must be theirs, so the opponent\'s 2 points are somewhere among the first <b>5</b>. How many different orders are possible?', 10, [0, 30, 1, 'ways to win 4–2'],
        '⁵C₂ = 5! ÷ (2! × 3!) = 120 ÷ 12 = 10.', r8) ]);
})();
