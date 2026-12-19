/* ================= HIGH SCHOOL · Grade 11 maths topics (syllabus topics H1–H9) =================
   Sets, relations and functions, trigonometric equations, complex numbers, permutations and combinations,
   binomial theorem, conic sections, introduction to 3D geometry, limits.
   One game per topic, four rounds each (slider answer or four-way choice), placed in the matching high-school unit.
   Every game id starts with "hs". The "why it matters / where it is used / scenario" lines come from hs-topics.js. */
(() => {
  const K = window.MSK, K2 = window.MSK2; if (!K || !K2) return;
  const { game, rd, fmt, big, note, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch, num } = K2;
  const CH = 'High School Maths · Grade 11';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const w = s => () => [s, false];
  // value badge on the right, for rounds with a picture
  const badge = (ctx, v, label) => { ctx.fillStyle = '#fff'; U.rr(ctx, 700, 90, 220, 96, 18); ctx.fill(); ctx.strokeStyle = '#7b5cff'; ctx.lineWidth = 3; ctx.stroke();
    U.text(ctx, fmt(v), 810, 148, { align:'center', size:36, color:VIO }); U.text(ctx, window.TL ? TL(label) : label, 810, 174, { align:'center', size:14, color:SOFT }); };
  const pic = (t, m, ans, c, why, draw) => rd(t, m, ans, c, why, (ctx, v, r) => { draw(ctx, v); badge(ctx, v, r.ctl.v.label); });
  const dot = (ctx, x, y, col, R = 7) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); };
  const line = (ctx, a, b, c, d, col = INK, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); };
  const axes = (ctx, ox, oy, w, h) => { line(ctx, ox - w, oy, ox + w, oy, SOFT, 2); line(ctx, ox, oy + h, ox, oy - h, SOFT, 2); };

  /* ---- motion: smooth loops of ANIM_NOW(), complete at time 0, never tied to the answer ---- */
  const now = () => ANIM_NOW(), TAU = Math.PI * 2;
  const osc = (t, per) => 0.5 - 0.5 * Math.cos(TAU * t / per);              // 0 → 1 → 0 every `per` seconds
  const ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const along = (ctx, a, b, c, d, k, col, R = 5) => dot(ctx, a + (c - a) * k, b + (d - b) * k, col, R);   // a dot part-way along a segment
  const card = ctx => { ctx.fillStyle = 'rgba(255,255,255,0.85)'; U.rr(ctx, 28, 140, 216, 300, 20); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; ctx.stroke(); };
  const pathY = (ctx, f, x0, x1, X, Y) => { ctx.beginPath(); for (let x = x0, i = 0; x <= x1 + 1e-9; x += (x1 - x0) / 60, i++) { const px = X(x), py = Y(f(x)); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); };
  // small moving sketches for the slider rounds without a picture, drawn in a card on the left (x 28–244, y 140–440); no numbers on them
  const SK = {
    // three elements step in and out of a box, one arrangement after another
    subsets: (ctx, t) => { const st = Math.floor(t / 1.4), f = (t / 1.4) % 1, cols = [BLU, ORG, GRN];
      ctx.strokeStyle = VIO; ctx.lineWidth = 3; U.rr(ctx, 60, 300, 152, 90, 14); ctx.stroke();
      for (let j = 0; j < 3; j++) { const s0 = ((st % 8) >> j) & 1, s1 = (((st + 1) % 8) >> j) & 1, k = s0 + (s1 - s0) * ease((f - 0.55) / 0.4), x = 86 + j * 50; dot(ctx, x, 200 + 145 * k + 3 * Math.sin(t * 2.2 + j * 2), cols[j], 13); } },
    // a mapping diagram: dots travel along the arrows from one set to the other
    mapping: (ctx, t) => { const A = [[86, 230], [86, 290], [86, 350]], B = [[190, 240], [190, 300], [190, 360]], to = [0, 0, 2];
      [[86, A], [190, B]].forEach(([x, S]) => { ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, 295, 32, 92, 0, 0, TAU); ctx.stroke(); S.forEach(([a, b]) => dot(ctx, a, b, INK, 6)); });
      A.forEach(([a, b], i) => { const [c, d] = B[to[i]]; line(ctx, a + 8, b, c - 8, d, '#b9aee0', 2); along(ctx, a + 8, b, c - 8, d, (t * 0.5 + i / 3) % 1, ORG, 5); }); },
    // an input passes through machine f, then machine g
    machines: (ctx, t) => { const y = 290, x = 40 + 196 * ((t / 4) % 1); line(ctx, 40, y, 236, y, '#b9aee0', 2); dot(ctx, x, y, x < 78 ? BLU : x < 170 ? ORG : GRN, 8);
      [[78, 'f'], [170, 'g']].forEach(([cx, n]) => { ctx.fillStyle = '#efeaff'; U.rr(ctx, cx - 28, y - 34, 56, 68, 10); ctx.fill(); ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.stroke(); U.text(ctx, n, cx, y + 10, { align:'center', size:26, color:VIO }); }); },
    // a point and its conjugate, mirror images in the real axis, turning together
    conj: (ctx, t) => { const ox = 136, oy = 290, a = 0.35 + 0.9 * osc(t, 8) + 0.1, R = 80, x = ox + R * Math.cos(a), y = oy - R * Math.sin(a), y2 = oy + R * Math.sin(a);
      line(ctx, 44, oy, 228, oy, SOFT, 2); line(ctx, ox, 170, ox, 410, SOFT, 2); ctx.setLineDash([5, 5]); line(ctx, x, y, x, y2, '#b9aee0', 2); ctx.setLineDash([]);
      line(ctx, ox, oy, x, y, ORG, 3); line(ctx, ox, oy, x, y2, BLU, 3); dot(ctx, x, y, ORG, 7); dot(ctx, x, y2, BLU, 7); },
    // multiplying by i turns an arrow a quarter turn: an arrow turning round the plane
    turn: (ctx, t) => { const ox = 136, oy = 290, a = t * 0.6, R = 80, x = ox + R * Math.cos(a), y = oy - R * Math.sin(a);
      line(ctx, 44, oy, 228, oy, SOFT, 2); line(ctx, ox, 170, ox, 410, SOFT, 2); ctx.strokeStyle = '#d8d0f0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ox, oy, R, 0, TAU); ctx.stroke(); line(ctx, ox, oy, x, y, ORG, 4); dot(ctx, x, y, ORG, 7); },
    // three code wheels rolling (no digits)
    dials: (ctx, t) => { [70, 136, 202].forEach((cx, i) => { const off = (t * (40 + 17 * i)) % 24; ctx.save(); ctx.fillStyle = '#f4f1ff'; U.rr(ctx, cx - 26, 210, 52, 160, 10); ctx.fill(); ctx.clip();
      for (let y = 198 + off; y < 384; y += 24) { const k = Math.cos((y - 290) / 90); ctx.fillStyle = 'rgba(58,47,176,' + (0.15 + 0.5 * k * k) + ')'; ctx.fillRect(cx - 18, y, 36, 9 * k); } ctx.restore();
      ctx.strokeStyle = VIO; ctx.lineWidth = 3; U.rr(ctx, cx - 26, 210, 52, 160, 10); ctx.stroke(); }); line(ctx, 38, 290, 234, 290, ORG, 2); },
    // runners circling a track, overtaking one another
    track: (ctx, t) => { const cx = 136, cy = 290, cols = [RED, ORG, GRN, BLU, VIO]; ctx.strokeStyle = '#e0a070'; ctx.lineWidth = 22; ctx.beginPath(); ctx.ellipse(cx, cy, 82, 120, 0, 0, TAU); ctx.stroke();
      cols.forEach((c, i) => { const a = t * (0.5 + 0.06 * i) + i * 0.5; dot(ctx, cx + 82 * Math.cos(a), cy + 120 * Math.sin(a), c, 7); }); },
    // three chosen team members keep swapping places: the same team in any order
    team: (ctx, t) => { const S = [[136, 226], [80, 330], [192, 330]], cols = [BLU, ORG, GRN], k = (t / 2.4) % 3, st = Math.floor(k), f = ease((k - st - 0.5) / 0.5);
      ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(136, 296, 104, 0, TAU); ctx.stroke();
      cols.forEach((c, i) => { const p = S[(i + st) % 3], q = S[(i + st + 1) % 3]; dot(ctx, p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, c, 16); }); },
    // balls dropping through a small peg board, bouncing left or right at each peg
    galton: (ctx, t) => { const X = (row, j) => 136 + (j - row / 2) * 40, Y = row => 220 + row * 45, BITS = [5, 2, 7, 0, 3, 6, 1, 4, 2, 5, 6, 1, 3, 0, 7, 4];
      for (let r = 0; r < 3; r++) for (let j = 0; j <= r; j++) dot(ctx, X(r, j), Y(r), SOFT, 5);
      for (let j = 0; j <= 4; j++) line(ctx, 136 + (j - 2) * 40, 365, 136 + (j - 2) * 40, 410, '#b9aee0', 2); line(ctx, 56, 410, 216, 410, '#b9aee0', 2);
      const base = Math.floor(t / 0.5); for (let m = 0; m < 4; m++) { const n = base - m, age = t - n * 0.5, b = BITS[((n % 16) + 16) % 16]; if (age > 1.5) continue;
        let x, y; if (age < 0.3) { x = X(0, 0); y = 175 + (Y(0) - 12 - 175) * age / 0.3; } else { const s = Math.min(2, Math.floor((age - 0.3) / 0.4)), f = Math.min(1, (age - 0.3 - s * 0.4) / 0.4);
          let j = 0; for (let r = 0; r < s; r++) j += (b >> r) & 1; const j2 = j + ((b >> s) & 1), x1 = X(s, j), x2 = s < 3 ? X(s + 1, j2) : 136 + (j2 - 1.5) * 40, y1 = Y(s) - 12, y2 = s < 3 ? Y(s + 1) - 12 : 398;
          x = x1 + (x2 - x1) * f; y = y1 + (y2 - y1) * f - 14 * Math.sin(Math.PI * f); } dot(ctx, x, y, ORG, 7); } },
    // the pins-and-string construction of an ellipse: a pencil keeps the string tight
    string: (ctx, t) => { const cx = 136, cy = 290, a = 88, b = 62, c = Math.sqrt(a * a - b * b), th = t * 0.8, x = cx + a * Math.cos(th), y = cy - b * Math.sin(th);
      ctx.strokeStyle = BLU; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx, cy, a, b, 0, 0, TAU); ctx.stroke(); line(ctx, cx - c, cy, x, y, ORG, 2); line(ctx, cx + c, cy, x, y, ORG, 2);
      dot(ctx, cx - c, cy, INK, 5); dot(ctx, cx + c, cy, INK, 5); dot(ctx, x, y, RED, 7); },
    // a cuboid turning slowly, a dot running along its space diagonal
    box: (ctx, t) => { const a = t * 0.45, tl = 0.4, s = 44, cx = 136, cy = 290, D = [1.3, 0.9, 1.6], V = [];
      for (let i = 0; i < 8; i++) { const x = (i & 1 ? 1 : -1) * D[0], y = (i & 2 ? 1 : -1) * D[2], z = (i & 4 ? 1 : -1) * D[1], x1 = x * Math.cos(a) + z * Math.sin(a), z1 = -x * Math.sin(a) + z * Math.cos(a), y2 = y * Math.cos(tl) - z1 * Math.sin(tl), z2 = y * Math.sin(tl) + z1 * Math.cos(tl); V.push([cx + s * x1, cy - s * y2, z2]); }
      for (let i = 0; i < 8; i++) for (const b of [1, 2, 4]) if (!(i & b)) { const j = i | b; ctx.globalAlpha = V[i][2] + V[j][2] < -0.5 ? 0.35 : 1; line(ctx, V[i][0], V[i][1], V[j][0], V[j][1], VIO, 3); }
      ctx.globalAlpha = 1; line(ctx, V[0][0], V[0][1], V[7][0], V[7][1], ORG, 3); along(ctx, V[0][0], V[0][1], V[7][0], V[7][1], osc(t, 5), ORG, 7); },
    // a graph with a hole: two points slide along the curve toward the hole from both sides, never landing on it
    hole: (f, x0, x1, xa) => (ctx, t) => { let lo = Infinity, hi = -Infinity; for (let x = x0; x <= x1; x += (x1 - x0) / 60) { const y = f(x); lo = Math.min(lo, y); hi = Math.max(hi, y); }
      const X = x => 50 + (x - x0) / (x1 - x0) * 176, Y = y => 380 - (y - lo) / (hi - lo || 1) * 180; line(ctx, 44, 400, 232, 400, SOFT, 2); line(ctx, 50, 410, 50, 180, SOFT, 2);
      ctx.strokeStyle = BLU; ctx.lineWidth = 3; pathY(ctx, f, x0, x1, X, Y); const d = (x1 - x0) * 0.4 * (0.06 + 0.94 * (1 - osc(t, 6)));
      [xa - d, xa + d].forEach((x, i) => { ctx.setLineDash([4, 4]); line(ctx, X(x), Y(f(x)), X(x), 400, '#b9aee0', 2); ctx.setLineDash([]); dot(ctx, X(x), Y(f(x)), i ? ORG : GRN, 7); });
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(X(xa), Y(f(xa)), 6, 0, TAU); ctx.fill(); ctx.strokeStyle = BLU; ctx.lineWidth = 2.5; ctx.stroke(); } };
  const nm = (sk, ...a) => { const r = num(...a), d = r._d; r._d = (ctx, v, rr, p) => { d(ctx, v, rr, p); ctx.save(); card(ctx); sk(ctx, now()); ctx.restore(); }; return r; };

  // Venn diagram: only A, both, only B, outside; the answer slot shows "?"
  const venn = (only1, both, only2, out, i1, i2) => ctx => { ctx.globalAlpha = 0.25; ctx.fillStyle = BLU; ctx.beginPath(); ctx.arc(300, 300, 130, 0, 7); ctx.fill(); ctx.fillStyle = ORG; ctx.beginPath(); ctx.arc(470, 300, 130, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    ctx.strokeStyle = INK; ctx.lineWidth = 2; U.rr(ctx, 110, 130, 560, 340, 14); ctx.stroke(); [[300, BLU], [470, ORG]].forEach(([x, c]) => { ctx.strokeStyle = c; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, 300, 130, 0, 7); ctx.stroke(); });
    ctx.setLineDash([10, 16]); [[300, 1], [470, -1]].forEach(([x, d]) => { ctx.lineDashOffset = d * now() * 18; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, 300, 130, 0, TAU); ctx.stroke(); }); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    U.text(ctx, i1, 200, 200, { size:34 }); U.text(ctx, i2, 540, 200, { size:34 });
    [[only1, 245], [both, 385], [only2, 525]].forEach(([n, x]) => U.text(ctx, String(n), x, 312, { align:'center', size:32, color:INK })); U.text(ctx, String(out), 640, 455, { align:'center', size:26, color:RED }); };
  // unit circle with the angle v and the target line(s)
  const ucircle = (kind, val) => (ctx, v) => { const ox = 340, oy = 300, R = 160, a = v * Math.PI / 180; axes(ctx, ox, oy, 210, 200);
    ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ox, oy, R, 0, 7); ctx.stroke();
    const t = now(); ctx.setLineDash([8, 14]); ctx.lineDashOffset = -t * 16; ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(ox, oy, R + 6, 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    if (kind === 'sin') line(ctx, ox - 200, oy - R * val, ox + 200, oy - R * val, GRN, 2); else line(ctx, ox + R * val, oy - 190, ox + R * val, oy + 190, GRN, 2);
    const x = ox + R * Math.cos(a), y = oy - R * Math.sin(a), fx = kind === 'sin' ? x : ox, fy = kind === 'sin' ? oy : y;
    ctx.setLineDash([5, 5]); line(ctx, x, y, fx, fy, '#b9aee0', 2); ctx.setLineDash([]); along(ctx, fx, fy, x, y, osc(t, 3), VIO, 4);
    line(ctx, ox, oy, x, y, ORG, 4); dot(ctx, x, y, ORG, 9); if (Math.abs(a) > 0.05) { const b = a * ((t / 2.5) % 1); dot(ctx, ox + 34 * Math.cos(b), oy - 34 * Math.sin(b), ORG, 4); }
    ctx.strokeStyle = ORG; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ox, oy, 34, 0, -a, a > 0); ctx.stroke();
    U.text(ctx, (kind === 'sin' ? 'sin' : 'cos') + ' = ' + fmt(kind === 'sin' ? Math.sin(a) : Math.cos(a)), 810, 260, { align:'center', size:22, color:INK }); };
  // Argand plane with z = a + bi and a circle of radius v
  const argand = (a, b) => (ctx, v) => { const ox = 340, oy = 340, s = 38; axes(ctx, ox, oy, 240, 200);
    for (let k = -5; k <= 5; k++) if (k) { U.text(ctx, String(k), ox + k * s, oy + 22, { align:'center', size:12, color:SOFT }); U.text(ctx, String(k), ox - 18, oy - k * s + 4, { align:'center', size:12, color:SOFT }); }
    ctx.strokeStyle = GRN; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.lineDashOffset = -now() * 12; ctx.beginPath(); ctx.arc(ox, oy, Math.max(0.01, v * s), 0, 7); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    line(ctx, ox, oy, ox + a * s, oy - b * s, ORG, 4); along(ctx, ox, oy, ox + a * s, oy - b * s, (now() / 2.5) % 1, '#f4c542', 5); dot(ctx, ox + a * s, oy - b * s, ORG, 9); U.text(ctx, a + ' + ' + b + 'i', ox + a * s + 14, oy - b * s - 10, { size:20, color:ORG }); };
  // conic sections
  const ellipse = (a, b) => (ctx, v) => { const ox = 360, oy = 300, s = 36; axes(ctx, ox, oy, 260, 170); ctx.strokeStyle = BLU; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(ox, oy, a * s, b * s, 0, 0, 7); ctx.stroke();
    const th = now() * 0.7; dot(ctx, ox + a * s * Math.cos(th), oy - b * s * Math.sin(th), GRN, 7); [-1, 1].forEach(k => dot(ctx, ox + k * v * s, oy, ORG, 8)); U.text(ctx, 'a = ' + a + '   b = ' + b, ox, oy + b * s + 44, { align:'center', size:18, color:INK }); };
  const parabola = A => (ctx, v) => { const ox = 200, oy = 300, s = 22; axes(ctx, ox, oy, 120, 200); ctx.strokeStyle = BLU; ctx.lineWidth = 3; ctx.beginPath();
    for (let y = -8.5; y <= 8.5; y += 0.25) { const x = y * y / (4 * A); const X = ox + x * s, Y = oy - y * s; y === -8.5 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); } ctx.stroke();
    dot(ctx, ox + v * s, oy, ORG, 9); for (let k = -2; k <= 2; k++) { line(ctx, ox + 18 * s, oy - k * 70, ox + v * s, oy, '#f0b27a', 1); along(ctx, ox + 18 * s, oy - k * 70, ox + v * s, oy, (now() * 0.35 + (k + 2) * 0.23) % 1, ORG, 4); } };
  // a cuboid frame for 3D points
  const space = (P) => ctx => { const ox = 300, oy = 380, s = 28, X = (x, y, z) => [ox + x * s - y * s * 0.55, oy - z * s + y * s * 0.35];
    const ax = [[7, 0, 0, 'x'], [0, 7, 0, 'y'], [0, 0, 8, 'z']]; ax.forEach(([x, y, z, n]) => { const [a, b] = X(x, y, z); line(ctx, ox, oy, a, b, SOFT, 2); U.text(ctx, n, a + 8, b, { size:18, color:SOFT }); });
    const [px, py] = X(...P); const [fx, fy] = X(P[0], P[1], 0); line(ctx, px, py, fx, fy, '#c7b8ff', 2); line(ctx, ox, oy, px, py, ORG, 4); const t = now(); along(ctx, ox, oy, px, py, (t / 3) % 1, '#f4c542', 5); along(ctx, px, py, fx, fy, osc(t, 4), VIO, 4); dot(ctx, px, py, ORG, 9); U.text(ctx, '(' + P.join(', ') + ')', px + 14, py - 8, { size:18, color:ORG }); };

  window.HSK = { pic, badge, dot, line, axes, w };

  /* ================= H1 · Sets and Venn diagrams ================= */
  G('m-func')('H1', 'hsset', '🎪', 'Club Counter', 'Sets & Venn Diagrams',
    'A <b>set</b> is a well-defined collection of objects. The <b>union</b> A ∪ B holds everything in A or B, the <b>intersection</b> A ∩ B holds what is in both, and the <b>complement</b> A′ holds what is not in A. Counting a union, add both sets and subtract the overlap once, so nothing is counted twice. A set with n elements has 2ⁿ subsets.',
    'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)      neither = total − n(A ∪ B)      number of subsets = 2ⁿ',
    'Fill the overlap of the Venn diagram first, then the "only" parts, then whatever is left outside.',
    'Ask ten friends whether they like tea, coffee or both, and draw the Venn diagram.',
    [ pic('At least one sport', 'In a class of <b>40</b>, <b>25</b> play cricket, <b>18</b> play football and <b>10</b> play both. How many play <b>at least one</b> of the two?', 33, [0, 50, 1, 'students'], 'n(A ∪ B) = 25 + 18 − 10 = 33. The 10 who play both were counted twice, so they are subtracted once.', venn(15, 10, 8, '?', '🏏', '⚽')),
      pic('Neither sport', 'In the same class of <b>40</b>, how many students play <b>neither</b> cricket nor football?', 7, [0, 40, 1, 'students'], '40 − 33 = 7 students are outside both circles.', venn(15, 10, 8, '?', '🏏', '⚽')),
      ch('Intersection', 'A = {1, 2, 3, 4} and B = {3, 4, 5}. What is <b>A ∩ B</b>?', ['{1, 2, 3, 4, 5}', '{3, 4}', '{1, 2}', '{5}'], 2, 'The intersection keeps only the elements in both sets: 3 and 4. {1, 2, 3, 4, 5} is the union.'),
      nm(SK.subsets, 'Count the subsets', 'How many <b>subsets</b> does the set {a, b, c, d} have, including the empty set and the set itself?', 16, [0, 32, 1, 'subsets'], 'Each of the 4 elements is either in or out of a subset: 2⁴ = 16.', '📦', w('2 × 2 × 2 × 2')) ]);

  /* ================= H2 · Relations and types of functions ================= */
  G('m-func')('H2', 'hsrel', '🔗', 'Mapping Machine', 'Relations & Types of Functions',
    'A <b>relation</b> pairs elements of one set with elements of another. A <b>function</b> gives every input exactly one output. A function is <b>one-one</b> if different inputs always give different outputs, and <b>onto</b> if every element of the target set is reached. A function that is both has an <b>inverse</b>. A relation that is reflexive, symmetric and transitive is an <b>equivalence relation</b>.',
    'functions from A to B = n(B)^n(A)      one-one: f(a) = f(b) ⇒ a = b      (g ∘ f)(x) = g(f(x))',
    'For one-one, look for two inputs with the same output. For a composition, work from the inside out.',
    'Is "is a sibling of" reflexive, symmetric or transitive? Test it on your family.',
    [ nm(SK.mapping, 'Count the functions', 'Set A has <b>2</b> elements and set B has <b>3</b>. How many different <b>functions</b> from A to B are there?', 9, [0, 20, 1, 'functions'], 'Each of the 2 inputs can go to any of the 3 outputs: 3 × 3 = 3² = 9.', '🔗', w('3 × 3')),
      ch('One-one', 'Which function from the real numbers to the real numbers is <b>one-one</b>?', ['f(x) = x²', 'f(x) = 2x + 1', 'f(x) = |x|', 'f(x) = 5'], 2, '2x + 1 never gives the same output for two inputs. x² and |x| give the same output for 2 and −2, and f(x) = 5 gives 5 for everything.'),
      ch('Kind of relation', 'The relation "<b>is equal to</b>" on numbers is reflexive, symmetric and transitive. What is it called?', ['A one-one function', 'An empty relation', 'An equivalence relation', 'An onto function'], 3, 'A relation with all three properties is an equivalence relation.'),
      nm(SK.machines, 'Composition', 'f(x) = 2x + 1 and g(x) = x². What is <b>g(f(2))</b>?', 25, [0, 50, 1, 'value'], 'Inside first: f(2) = 5. Then g(5) = 5² = 25.', '⚙️', w('f(2) = 2 × 2 + 1')) ]);

  /* ================= H3 · Trigonometric equations ================= */
  G('m-trig')('H3', 'hstrigeq', '🎡', 'Ferris Wheel Timer', 'Trigonometric Equations',
    'Sine and cosine repeat every 360° (2π), so an equation such as sin x = ½ has <b>many solutions</b>. First find the solutions between 0° and 360° using the unit circle, then add whole turns. The <b>general solutions</b> are: sin x = sin α → x = nπ + (−1)ⁿα; cos x = cos α → x = 2nπ ± α; tan x = tan α → x = nπ + α.',
    'sin x = ½ → x = 30°, 150° (+ 360°n)      cos x = ½ → x = 60°, 300°      tan x = tan α → x = nπ + α',
    'Turn the arm until the green line is touched. Sine is the height of the point, cosine is how far across it is.',
    'Watch a Ferris wheel and note at which angles a seat is at half its full height.',
    [ pic('First solution', 'Turn the arm to solve <b>sin x = ½</b> for the <b>smallest positive</b> angle x, in degrees.', 30, [0, 180, 5, 'angle (°)'], 'sin 30° = ½, so x = 30°.', ucircle('sin', 0.5)),
      pic('Second solution', '<b>sin x = ½</b> has a second solution between 0° and 360°. Find it.', 150, [0, 360, 5, 'angle (°)'], 'Sine is positive in the first and second quadrants: x = 180° − 30° = 150°.', ucircle('sin', 0.5)),
      pic('Cosine equation', 'Solve <b>2 cos x − 1 = 0</b> for the angle x between 180° and 360°.', 300, [0, 360, 5, 'angle (°)'], 'cos x = ½ at 60° and at 360° − 60° = 300°. Only 300° is between 180° and 360°.', ucircle('cos', 0.5)),
      ch('General solution', 'Which is the <b>general solution</b> of tan x = 1?', ['x = nπ + π/4, n any integer', 'x = 2nπ only', 'x = nπ/4', 'x = π/4 only'], 1, 'tan repeats every π, and tan(π/4) = 1, so x = nπ + π/4.') ]);

  /* ================= H4 · Complex numbers ================= */
  G('m-alg')('H4', 'hscomplex', '🌀', 'Argand Navigator', 'Complex Numbers & the Argand Plane',
    'The number <b>i</b> is defined by <b>i² = −1</b>. A complex number z = a + bi has a real part a and an imaginary part b, and it is drawn as the point (a, b) on the <b>Argand plane</b>. Its <b>modulus</b> |z| = √(a² + b²) is the distance from 0. The <b>conjugate</b> of a + bi is a − bi, and z × z̄ = a² + b².',
    'i² = −1, i³ = −i, i⁴ = 1      |a + bi| = √(a² + b²)      (a + bi)(a − bi) = a² + b²',
    'Multiply complex numbers like brackets, then replace every i² with −1.',
    'Plot 1 + i, 2 + 2i and 3 + 3i. What do you notice about their moduli?',
    [ pic('How far from zero?', 'Drag the dashed circle to pass through <b>z = 3 + 4i</b>. What is the <b>modulus</b> |z|?', 5, [0, 8, 0.5, 'modulus'], '|3 + 4i| = √(3² + 4²) = √25 = 5.', argand(3, 4)),
      ch('Powers of i', 'What is <b>i³</b>?', ['1', '−1', 'i', '−i'], 4, 'i³ = i² × i = −1 × i = −i.'),
      nm(SK.conj, 'Times its conjugate', 'Work out <b>(2 + 3i)(2 − 3i)</b>.', 13, [0, 30, 1, 'value'], '4 − 6i + 6i − 9i² = 4 + 9 = 13. A number times its conjugate is always real.', '🌀', w('2² + 3²')),
      nm(SK.turn, 'Square it', '<b>(1 + i)²</b> = a + bi. What is <b>b</b>?', 2, [0, 5, 1, 'b'], '1 + 2i + i² = 1 + 2i − 1 = 2i, so a = 0 and b = 2.', '🌀', w('1 + 2i + i²')) ]);

  /* ================= H5 · Permutations and combinations ================= */
  G('m-alg')('H5', 'hsperm', '🔐', 'Lock & Team Picker', 'Permutations & Combinations',
    'If one choice can be made in m ways and the next in n ways, both together can be made in <b>m × n</b> ways. A <b>permutation</b> is an arrangement where <b>order matters</b>: ⁿPᵣ = n! ÷ (n − r)!. A <b>combination</b> is a selection where <b>order does not matter</b>: ⁿCᵣ = n! ÷ (r! (n − r)!).',
    'n! = n × (n − 1) × … × 1      ⁿPᵣ = n! ÷ (n − r)!      ⁿCᵣ = n! ÷ (r! (n − r)!)',
    'Ask: does swapping two chosen items give something new? If yes, it is a permutation; if no, a combination.',
    'Count how many different 4-digit PINs a phone allows.',
    [ nm(SK.dials, 'Bike lock', 'A bike lock has <b>3 dials</b>, each showing a digit from 0 to 9. How many different <b>codes</b> are possible?', 1000, [0, 2000, 100, 'codes'], '10 × 10 × 10 = 1000 codes.', '🔐', w('10 × 10 × 10')),
      nm(SK.track, 'Medal places', 'In how many ways can <b>5 runners</b> take the <b>1st, 2nd and 3rd</b> places?', 60, [0, 150, 5, 'ways'], 'Order matters: ⁵P₃ = 5 × 4 × 3 = 60.', '🏅', w('5 × 4 × 3')),
      nm(SK.team, 'Pick a team', 'In how many ways can a team of <b>3</b> be chosen from <b>5</b> students?', 10, [0, 30, 1, 'teams'], 'Order does not matter: ⁵C₃ = 60 ÷ 3! = 60 ÷ 6 = 10.', '👥', w('(5 × 4 × 3) ÷ (3 × 2 × 1)')),
      ch('Order or not?', 'Choosing a <b>captain and a vice-captain</b> from a class is counted as what?', ['A permutation, because order matters', 'A combination, because order does not matter', 'Neither of them', 'An addition problem'], 1, 'Ravi as captain with Meena as vice-captain is different from the other way round, so order matters.') ]);

  /* ================= H6 · Binomial theorem ================= */
  G('m-alg')('H6', 'hsbinom', '🔺', 'Pascal Pyramid', 'The Binomial Theorem',
    'The <b>binomial theorem</b> expands any power of a sum: (a + b)ⁿ = ⁿC₀aⁿ + ⁿC₁aⁿ⁻¹b + … + ⁿCₙbⁿ. The expansion has <b>n + 1</b> terms, the general term is Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ, and the coefficients are the rows of <b>Pascal\'s triangle</b>.',
    '(a + b)ⁿ: n + 1 terms      Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ      sum of coefficients of (1 + x)ⁿ = 2ⁿ',
    'For the coefficient of xʳ in (1 + x)ⁿ, use ⁿCᵣ. Putting x = 1 adds up all the coefficients.',
    'Write out Pascal\'s triangle to row 6 and check that each row adds up to a power of 2.',
    [ nm(SK.galton, 'Count the terms', 'How many <b>terms</b> are there in the expansion of <b>(a + b)⁶</b>?', 7, [0, 12, 1, 'terms'], 'There is always one more term than the power: 6 + 1 = 7.', '🔺', w('6 + 1')),
      nm(SK.galton, 'Find a coefficient', 'What is the <b>coefficient of x²</b> in <b>(1 + x)⁵</b>?', 10, [0, 30, 1, 'coefficient'], '⁵C₂ = (5 × 4) ÷ 2 = 10.', '🔺', w('(5 × 4) ÷ (2 × 1)')),
      nm(SK.galton, 'Add them all', 'What is the <b>sum of all the coefficients</b> of <b>(1 + x)⁴</b>?', 16, [0, 32, 1, 'sum'], 'Put x = 1: (1 + 1)⁴ = 2⁴ = 16. Check: 1 + 4 + 6 + 4 + 1 = 16.', '🔺', w('(1 + 1)⁴')),
      ch('Pascal row', 'Which row of Pascal\'s triangle gives the coefficients of <b>(a + b)³</b>?', ['1 2 1', '1 4 6 4 1', '1 3 3 1', '1 1'], 3, '(a + b)³ = a³ + 3a²b + 3ab² + b³, so the coefficients are 1 3 3 1.') ]);

  /* ================= H7 · Conic sections ================= */
  G('m-geo')('H7', 'hsconic', '📡', 'Dish & Orbit Designer', 'Conic Sections: Parabola, Ellipse & Hyperbola',
    'Slicing a cone gives a <b>circle, ellipse, parabola or hyperbola</b>. The parabola y² = 4ax has its <b>focus</b> at (a, 0): rays parallel to the axis all bounce to it. The ellipse x²/a² + y²/b² = 1 (a > b) has foci at (±c, 0) with <b>c² = a² − b²</b>. The <b>eccentricity</b> e = c/a tells the shape: e = 0 circle, e < 1 ellipse, e = 1 parabola, e > 1 hyperbola.',
    'parabola y² = 4ax: focus (a, 0)      ellipse: c² = a² − b², e = c/a      hyperbola: c² = a² + b², e > 1',
    'Match the equation to the standard form first, then read off a and b.',
    'Shine a torch at a wall at different angles and watch the patch change from circle to ellipse to parabola.',
    [ pic('Dish focus', 'A satellite dish has the cross-section <b>y² = 16x</b>. Slide the receiver to the <b>focus</b>: what is its x-coordinate?', 4, [0, 10, 0.5, 'focus x'], 'y² = 4ax with 4a = 16, so a = 4 and the focus is at (4, 0).', parabola(4)),
      pic('Ellipse foci', 'The ellipse <b>x²/25 + y²/9 = 1</b>. Move the two foci into place: how far is each from the centre?', 4, [0, 6, 0.5, 'c'], 'a² = 25 and b² = 9, so c² = 25 − 9 = 16 and c = 4.', ellipse(5, 3)),
      nm(SK.string, 'Eccentricity', 'What is the <b>eccentricity</b> of the ellipse x²/25 + y²/9 = 1?', 0.8, [0, 2, 0.05, 'eccentricity'], 'e = c/a = 4/5 = 0.8. It is less than 1, as every ellipse must be.', '🪐', w('c ÷ a = 4 ÷ 5')),
      ch('Which conic?', 'Which conic section has an eccentricity <b>greater than 1</b>?', ['Circle', 'Ellipse', 'Parabola', 'Hyperbola'], 4, 'A circle has e = 0, an ellipse 0 < e < 1, a parabola e = 1 and a hyperbola e > 1.') ]);

  /* ================= H8 · Introduction to 3D geometry ================= */
  G('m-geo')('H8', 'hs3d', '🛸', 'Drone Locator', 'Introduction to Three-dimensional Geometry',
    'A point in space needs <b>three coordinates</b> (x, y, z). The three axes split space into <b>eight octants</b>. The distance between two points is √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²). The <b>midpoint</b> averages each coordinate, and the <b>section formula</b> finds the point dividing a segment in a ratio m : n.',
    'distance = √(Δx² + Δy² + Δz²)      midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2, (z₁ + z₂)/2)      on the xy-plane, z = 0',
    'Find the change in x, y and z first. Square each, add them, and take the square root.',
    'Give the 3D coordinates of the light in your room, taking one corner of the floor as the origin.',
    [ pic('How far is the drone?', 'A drone hovers at <b>(2, 3, 6)</b> metres from its launch pad at the origin. How far away is it?', 7, [0, 15, 0.5, 'distance (m)'], '√(2² + 3² + 6²) = √(4 + 9 + 36) = √49 = 7 m.', space([2, 3, 6])),
      nm(SK.box, 'Two points', 'What is the distance between <b>(1, 2, 3)</b> and <b>(4, 6, 15)</b>?', 13, [0, 20, 1, 'distance'], 'The changes are 3, 4 and 12. √(9 + 16 + 144) = √169 = 13.', '📏', w('√(3² + 4² + 12²)')),
      nm(SK.box, 'Midpoint', 'What is the <b>z-coordinate</b> of the midpoint of <b>(2, 4, 6)</b> and <b>(8, 10, 12)</b>?', 9, [0, 15, 1, 'z'], '(6 + 12) ÷ 2 = 9. The midpoint is (5, 7, 9).', '📍', w('(6 + 12) ÷ 2')),
      ch('On the floor', 'Which coordinate is <b>always zero</b> for every point on the xy-plane?', ['x', 'y', 'z', 'None of them'], 3, 'The xy-plane is the "floor" where the height z is 0.') ]);

  /* ================= H9 · Limits ================= */
  G('m-calc')('H9', 'hslimit', '🎯', 'Approach Tracker', 'Limits',
    'The <b>limit</b> of f(x) as x → a is the value f(x) gets closer and closer to as x gets near a, even when f(a) itself cannot be calculated. Useful results: lim (xⁿ − aⁿ)/(x − a) = n·aⁿ⁻¹ as x → a, and <b>lim (sin x)/x = 1</b> as x → 0, with x in radians. Limits are the foundation of derivatives.',
    'lim x→a (xⁿ − aⁿ)/(x − a) = n·aⁿ⁻¹      lim x→0 (sin x)/x = 1      0/0 → factorise and cancel',
    'If putting the value in gives 0/0, factorise, cancel the common factor and then put the value in.',
    'On a calculator in radian mode, work out sin(0.1)/0.1 and sin(0.01)/0.01.',
    [ nm(SK.hole(x => x + 3, 0, 6, 3), 'Cancel and approach', 'Find <b>lim x→3 (x² − 9)/(x − 3)</b>.', 6, [0, 12, 1, 'limit'], '(x² − 9)/(x − 3) = x + 3 for x ≠ 3, which approaches 3 + 3 = 6.', '🎯', w('x = 2.99 → 5.99      x = 3.01 → 6.01')),
      nm(SK.hole(x => Math.abs(x) < 1e-9 ? 1 : Math.sin(x) / x, -9, 9, 0), 'A famous limit', 'Find <b>lim x→0 (sin x)/x</b>, with x in radians.', 1, [0, 3, 0.5, 'limit'], 'This standard limit is 1. For example, sin(0.01)/0.01 = 0.99998.', '〰️', w('x = 0.1 → 0.998      x = 0.01 → 0.99998')),
      nm(SK.hole(x => x * x + 2 * x + 4, 0, 4, 2), 'Power rule limit', 'Find <b>lim x→2 (x³ − 8)/(x − 2)</b>.', 12, [0, 20, 1, 'limit'], 'Use n·aⁿ⁻¹ with n = 3 and a = 2: 3 × 2² = 12.', '🎯', w('3 × 2²')),
      ch('Why not just put it in?', 'Why can\'t you find lim x→3 (x² − 9)/(x − 3) by putting x = 3 straight in?', ['It gives 0/0, which has no value', 'The answer would be infinity', 'Limits never exist at whole numbers', 'x is not allowed to be 3 in any equation'], 1, 'x = 3 gives 0/0. The limit looks at values near 3, not at 3 itself.') ]);
})();
