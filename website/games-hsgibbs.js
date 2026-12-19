/* ================= HIGH SCHOOL · Chemistry: chemical thermodynamics and spontaneity (syllabus topic H32) =================
   Will It Go?: six rounds on the first law and Gibbs energy, drawn with a piston and cylinder, a heat arrow,
   a ΔG–T line that crosses zero and a lime kiln.
   ΔU = q + w, ΔH = ΔU + Δn_g RT, ΔG = ΔH − TΔS, the crossover temperature T = ΔH/ΔS, the sign table,
   and ΔG° = −2.303RT log K. (Hess's law itself is the game "hess".)
   Built on the same round builder as the high-school maths games (games-hs1.js / games-hs2.js). */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch, T } = K2, { pic, dot, line } = H;
  const CH = 'High School Chemistry · Thermodynamics';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawing (canvas 960 × 520; the value badge sits at x 700–920, y 90–186) ---- */
  const STEEL = '#7b6aa8', GAS = 'rgba(58,111,216,.12)';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 5) => { line(ctx, x0, y0, x1, y1, col, lw); const a = Math.atan2(y1 - y0, x1 - x0), s = 9 + lw;
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1 + Math.cos(a) * 4, y1 + Math.sin(a) * 4); ctx.lineTo(x1 - s * Math.cos(a - 0.45), y1 - s * Math.sin(a - 0.45)); ctx.lineTo(x1 - s * Math.cos(a + 0.45), y1 - s * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // wavy heat arrow pointing up
  const heat = (ctx, x, y0, y1, col = ORG) => { ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath();
    for (let y = y0; y >= y1 + 14; y -= 2) { const dx = 8 * Math.sin((y0 - y) / 9); y === y0 ? ctx.moveTo(x + dx, y) : ctx.lineTo(x + dx, y); } ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y1 - 4); ctx.lineTo(x - 12, y1 + 16); ctx.lineTo(x + 12, y1 + 16); ctx.closePath(); ctx.fill(); };
  const flame = (ctx, x, y, s) => { const t = (ANIM_NOW() * 1000 / 160); [[ORG, 1], ['#f5c542', 0.55]].forEach(([c, k]) => { const h = s * k * (1 + 0.08 * Math.sin(t)), w = s * k * 0.45;
    ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x - w, y - h * 0.5, x, y - h); ctx.quadraticCurveTo(x + w, y - h * 0.5, x + w, y); ctx.closePath(); ctx.fill(); }); };
  // cylinder: walls from x..x+w, floor at base, piston at height h above the floor; mols = list of [colour, atoms]
  const cyl = (ctx, x, base, w, h, mols, speed = 1, o = {}) => { const top = base - h, t = (ANIM_NOW() * 1000 / 1000) * speed;
    ctx.fillStyle = GAS; ctx.fillRect(x, top, w, h);
    mols.forEach(([c, n], i) => { const px = x + 22 + ((i * 53 + 17) % (w - 44)) + 10 * Math.sin(t * 2.1 + i * 1.7), py = top + 22 + ((i * 37 + 11) % Math.max(10, h - 44)) + 10 * Math.cos(t * 1.7 + i * 2.3);
      for (let k = 0; k < n; k++) dot(ctx, px + (k - (n - 1) / 2) * 11, py + (k === 2 ? 9 : 0), c, 7); });
    ctx.fillStyle = '#9aa3b2'; ctx.fillRect(x - 4, top - 18, w + 8, 18); ctx.fillRect(x + w / 2 - 6, top - 70, 12, 52);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(x - 4, top - 18, w + 8, 18);
    line(ctx, x - 6, base - (o.wall || 300), x - 6, base, STEEL, 5); line(ctx, x + w + 6, base - (o.wall || 300), x + w + 6, base, STEEL, 5); line(ctx, x - 8, base + 2, x + w + 8, base + 2, STEEL, 6); return top; };
  // graph box below the badge: x X0..X1, y Y0..Y1; curves [f, colour]; returns the mapping
  const graph = (ctx, X0, X1, Y0, Y1, xl, yl, curves, xt, yt) => { const L = 615, R = 925, Tp = 225, B = 455, X = x => L + (x - X0) / (X1 - X0) * (R - L), Y = y => B - (y - Y0) / (Y1 - Y0) * (B - Tp);
    ctx.fillStyle = 'rgba(255,255,255,.75)'; U.rr(ctx, L - 50, Tp - 30, R - L + 70, B - Tp + 78, 12); ctx.fill();
    line(ctx, L, B, R + 5, B, INK, 2); line(ctx, L, B, L, Tp - 8, INK, 2);
    if (Y0 < 0 && Y1 > 0) { ctx.setLineDash([6, 5]); line(ctx, L, Y(0), R, Y(0), SOFT, 2); ctx.setLineDash([]); }
    xt.forEach(x => { line(ctx, X(x), B, X(x), B + 6, INK, 2); U.text(ctx, fmt(x), X(x), B + 22, { align:'center', size:13, color:SOFT }); });
    yt.forEach(y => { line(ctx, L - 6, Y(y), L, Y(y), INK, 2); U.text(ctx, fmt(y), L - 9, Y(y) + 5, { align:'right', size:13, color:SOFT }); });
    U.text(ctx, xl, R, B + 42, { align:'right', size:14, color:INK }); U.text(ctx, yl, L - 44, Tp - 12, { size:14, color:INK });
    curves.forEach(([f, c, w]) => { ctx.strokeStyle = c; ctx.lineWidth = w || 3; ctx.beginPath(); let on = false;
      for (let i = 0; i <= 160; i++) { const x = X0 + (X1 - X0) * i / 160, y = f(x); if (!(y >= Y0 - 1e-9 && y <= Y1 + 1e-9)) { on = false; continue; } on ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y)); on = true; } ctx.stroke(); });
    return { X, Y, L, R, Tp, B }; };
  const info = (ctx, lines, x, y) => lines.forEach(([s, c, sz], i) => U.text(ctx, s, x, y + i * 28, { size:sz || 18, color:c || INK }));
  // a four-way choice with a picture on the left and the options on the right; draw gets the current pick
  const pchoices = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 110 + i * 84; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 490, y, 430, 66, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 514, y + 42, { size: s.length > 30 ? 16 : 22, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx, p.o); pchoices(ctx, opts, p.o); } });

  /* ---- round pictures ---- */
  // 1 · first law: heat in (q = +500 J), gas lifts the piston (w = −200 J); the meter shows ΔU = v
  const firstLaw = (ctx, v) => { const x = 170, base = 430, w = 200; flame(ctx, x + w / 2, base + 70, 50);
    const mols = Array.from({ length: 9 }, () => [BLU, 2]); const top = cyl(ctx, x, base, w, 230, mols, 0.6 + Math.max(0, v + 1000) / 700, { wall:250 });
    heat(ctx, x - 75, base + 50, base - 100); U.text(ctx, 'q = +500 J', x - 75, base - 130, { align:'center', size:18, color:ORG }); U.text(ctx, T('heat in'), x - 75, base - 154, { align:'center', size:15, color:ORG });
    arrow(ctx, x + w / 2 + 30, top - 25, x + w / 2 + 30, top - 90, RED); U.text(ctx, 'w = −200 J', x + w / 2 + 46, top - 68, { size:18, color:RED }); U.text(ctx, T('gas does work'), x + w / 2 + 46, top - 46, { size:15, color:RED });
    // ΔU meter
    const mx = 575, y0 = 140, y1 = 440, Y = u => (y0 + y1) / 2 - u / 1000 * (y1 - y0) / 2; ctx.fillStyle = '#fff'; U.rr(ctx, mx - 16, y0, 32, y1 - y0, 10); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = v >= 0 ? GRN : BLU; const a = Y(Math.max(-1000, Math.min(1000, v))), z = Y(0); ctx.fillRect(mx - 10, Math.min(a, z), 20, Math.abs(a - z));
    [-1000, -500, 0, 500, 1000].forEach(u => { line(ctx, mx + 16, Y(u), mx + 26, Y(u), INK, 2); U.text(ctx, fmt(u), mx + 30, Y(u) + 5, { size:13, color:SOFT }); });
    U.text(ctx, 'ΔU = q + w', mx, y0 - 14, { align:'center', size:18, color:VIO }); };
  // 2 · ammonia: 4 gas molecules → 2, piston drops; number line from ΔU to ΔH
  const nh3 = (ctx, v) => { const N2 = [BLU, 2], H2 = ['#9aa3b2', 2], NH = [GRN, 3];
    cyl(ctx, 70, 440, 170, 220, [N2, H2, H2, H2], 1, { wall:260 }); cyl(ctx, 330, 440, 170, 110, [NH, NH], 1, { wall:260 });
    arrow(ctx, 255, 330, 315, 330, INK, 4); arrow(ctx, 472, 236, 472, 296, RED, 4);
    U.text(ctx, 'N₂ + 3H₂', 155, 470, { align:'center', size:18, color:INK }); U.text(ctx, '2NH₃', 415, 470, { align:'center', size:18, color:INK });
    U.text(ctx, T('gas moles') + ': 4', 155, 500, { align:'center', size:15, color:SOFT }); U.text(ctx, T('gas moles') + ': 2', 415, 500, { align:'center', size:15, color:SOFT });
    U.text(ctx, 'Δn_g = ?', 285, 150, { align:'center', size:20, color:VIO }); U.text(ctx, 'RT = 2.5 kJ/mol', 285, 176, { align:'center', size:16, color:SOFT });
    // number line −110 … −70 kJ/mol
    const L = 590, R = 920, y = 330, X = e => L + (e + 110) / 40 * (R - L); ctx.fillStyle = 'rgba(255,255,255,.8)'; U.rr(ctx, L - 30, y - 110, R - L + 60, 190, 12); ctx.fill();
    line(ctx, L, y, R, y, INK, 2); [-110, -100, -90, -80, -70].forEach(e => { line(ctx, X(e), y - 6, X(e), y + 6, INK, 2); U.text(ctx, String(e), X(e), y + 26, { align:'center', size:13, color:SOFT }); });
    U.text(ctx, 'kJ/mol', R, y + 50, { align:'right', size:14, color:INK });
    dot(ctx, X(-87), y, BLU, 9); U.text(ctx, 'ΔU = −87', X(-87), y + 54, { align:'center', size:16, color:BLU });
    const xv = X(Math.max(-110, Math.min(-70, v))); line(ctx, xv, y - 70, xv, y, ORG, 3); dot(ctx, xv, y, ORG, 8); U.text(ctx, 'ΔH', xv, y - 78, { align:'center', size:18, color:ORG }); };
  // 3 · bars: ΔH = +40, −TΔS = −36, ΔG = ? (4 px per kJ/mol); the pick lights up the ΔG bar
  const bars = (ctx, pick) => { const z = 310, s = 3.5; line(ctx, 50, z, 470, z, INK, 2); U.text(ctx, 'T = 300 K      ΔS = +0.120 kJ/(mol·K)', 260, 118, { align:'center', size:17, color:INK });
    const bar = (x, val, col, lab, txt) => { ctx.fillStyle = col; ctx.fillRect(x - 34, Math.min(z, z - val * s), 68, Math.abs(val * s));
      { const hgt = Math.abs(val * s), dir = val >= 0 ? -1 : 1, off = (ANIM_NOW() * 14) % 14; ctx.save(); ctx.beginPath(); ctx.rect(x - 34, Math.min(z, z - val * s), 68, hgt); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 3;
        for (let d = off; d < hgt + 14; d += 14) { const yy = z + dir * d; ctx.beginPath(); ctx.moveTo(x - 34, yy); ctx.lineTo(x + 34, yy); ctx.stroke(); } ctx.restore(); }
      U.text(ctx, lab, x, val >= 0 ? z + 26 : z - 12, { align:'center', size:18, color:INK }); if (txt) U.text(ctx, txt, x, val >= 0 ? z - val * s - 10 : z - val * s + 24, { align:'center', size:17, color:col }); };
    bar(110, 40, ORG, 'ΔH', '+40'); bar(240, -36, BLU, '−TΔS', '−36');
    const g = pick === 2 ? -4 : pick === 3 ? 76 : pick ? 4 : 0, col = pick ? (g < 0 ? GRN : RED) : SOFT;
    if (pick) bar(380, Math.min(g, 45), col, 'ΔG', (g > 0 ? '+' : '') + fmt(g).replace('-', '−'));
    else { ctx.strokeStyle = SOFT; ctx.setLineDash([5, 5]); ctx.lineDashOffset = -(ANIM_NOW() * 8) % 10; ctx.lineWidth = 2; ctx.strokeRect(346, z - 50, 68, 50); ctx.setLineDash([]); ctx.lineDashOffset = 0; U.text(ctx, 'ΔG = ?', 380, z - 72, { align:'center', size:18, color:VIO }); U.text(ctx, 'ΔG', 380, z + 26, { align:'center', size:18, color:INK }); }
  };
  // 4 · lime kiln heated to v kelvin with the ΔG–T line 176 − 0.160 T
  const kiln = (ctx, v) => { const dG = 176 - 0.16 * v, go = dG <= 1e-9, cx = 250, base = 470;
    // brick tower
    ctx.fillStyle = '#b5653f'; ctx.beginPath(); ctx.moveTo(cx - 120, base); ctx.lineTo(cx - 70, base - 290); ctx.lineTo(cx + 70, base - 290); ctx.lineTo(cx + 120, base); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2; for (let k = 1; k < 10; k++) { const y = base - k * 29, hw = 120 - k * 5; line(ctx, cx - hw, y, cx + hw, y, 'rgba(255,255,255,.35)', 2); }
    ctx.fillStyle = '#3b2a22'; U.rr(ctx, cx - 58, base - 250, 116, 170, 10); ctx.fill();
    const glow = Math.max(0, Math.min(1, (v - 300) / 1300)); ctx.fillStyle = 'rgba(255,' + Math.round(120 + 100 * glow) + ',40,' + (0.15 + 0.6 * glow).toFixed(2) + ')'; U.rr(ctx, cx - 58, base - 250, 116, 170, 10); ctx.fill();
    for (let i = 0; i < 9; i++) { const x = cx - 40 + (i % 3) * 40, y = base - 225 + Math.floor(i / 3) * 50; ctx.fillStyle = go ? '#f4f1ea' : '#a7a29a'; ctx.beginPath(); ctx.ellipse(x, y, 17, 13, 0.3 * i, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#222'; U.rr(ctx, cx - 40, base - 62, 80, 52, 8); ctx.fill(); flame(ctx, cx, base - 14, 20 + 30 * glow);
    if (go) { const t = (ANIM_NOW() * 1000 / 1000); for (let i = 0; i < 4; i++) { const ph = (t * 0.4 + i / 4) % 1; ctx.fillStyle = 'rgba(150,150,160,' + (0.6 * (1 - ph)).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(cx + 45 + 12 * Math.sin(i * 2 + t), base - 300 - ph * 90, 14 + ph * 16, 0, 7); ctx.fill(); }
      U.text(ctx, 'CO₂', cx + 105, base - 300, { size:18, color:SOFT }); }
    U.text(ctx, 'CaCO₃ → CaO + CO₂', 40, 116, { size:20, color:INK });
    U.text(ctx, fmt(v) + ' K', cx, base + 34, { align:'center', size:20, color:ORG, bg:'rgba(255,255,255,.85)' });
    const g = graph(ctx, 0, 2000, -160, 200, 'T (K)', 'ΔG (kJ/mol)', [[t => 176 - 0.16 * t, VIO]], [0, 500, 1000, 1500, 2000], [-150, 0, 100, 200]);
    line(ctx, g.X(v), g.B, g.X(v), g.Tp, ORG, 2); dot(ctx, g.X(v), g.Y(dG), go ? GRN : RED, 8);
    U.text(ctx, 'ΔG = ' + fmt(dG).replace('-', '−') + ' kJ/mol', 770, 212, { align:'center', size:16, color:go ? GRN : RED });
    U.text(ctx, T(go ? 'spontaneous' : 'not spontaneous'), 40, 146, { size:17, color:go ? GRN : RED }); };
  // 5 · sign table; the picked cell lights up
  const CELL = { 1:[1, 1], 2:[0, 1], 3:[0, 0], 4:[1, 0] }; // pick → [row (0: ΔH < 0, 1: ΔH > 0), col (0: ΔS > 0, 1: ΔS < 0)]
  const table = (ctx, pick) => { const x0 = 150, y0 = 190, cw = 150, rh = 110;
    U.text(ctx, 'ΔG = ΔH − TΔS', 260, 128, { align:'center', size:22, color:VIO });
    ['ΔS > 0', 'ΔS < 0'].forEach((s, j) => U.text(ctx, s, x0 + j * cw + cw / 2, y0 - 14, { align:'center', size:17, color:INK }));
    ['ΔH < 0', 'ΔH > 0'].forEach((s, i) => U.text(ctx, s, x0 - 12, y0 + i * rh + rh / 2 + 6, { align:'right', size:17, color:INK }));
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const on = pick && CELL[pick][0] === i && CELL[pick][1] === j; ctx.fillStyle = on ? 'rgba(58,111,216,.25)' : '#fff'; U.rr(ctx, x0 + j * cw + 4, y0 + i * rh + 4, cw - 8, rh - 8, 12); ctx.fill();
      ctx.strokeStyle = on ? BLU : STEEL; ctx.lineWidth = on ? 3 : 2; ctx.stroke();
      // the two terms' signs in each cell: ΔH and −TΔS
      U.text(ctx, (i ? '+' : '−') + '   ' + (j ? '+' : '−'), x0 + j * cw + cw / 2, y0 + i * rh + 50, { align:'center', size:24, color:INK });
      U.text(ctx, 'ΔH  −TΔS', x0 + j * cw + cw / 2, y0 + i * rh + 78, { align:'center', size:13, color:SOFT }); }
    U.text(ctx, 'ΔG < 0 ?', 260, 460, { align:'center', size:18, color:GRN });
    { const tx = 470, t0 = 196, t1 = 396, lv = 0.5 - 0.42 * Math.cos(ANIM_NOW() * 0.9), yl = t1 - lv * (t1 - t0);
      ctx.fillStyle = '#fff'; U.rr(ctx, tx - 7, t0 - 6, 14, t1 - t0 + 12, 7); ctx.fill(); ctx.strokeStyle = STEEL; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = RED; ctx.fillRect(tx - 3, yl, 6, t1 + 4 - yl); ctx.beginPath(); ctx.arc(tx, t1 + 14, 11, 0, 7); ctx.fill(); ctx.strokeStyle = STEEL; ctx.stroke();
      for (let k = 1; k < 5; k++) line(ctx, tx + 7, t1 - k * (t1 - t0) / 5, tx + 12, t1 - k * (t1 - t0) / 5, STEEL, 1.5); } };
  // 6 · ΔG° = −5.7 log K: the flask shows products vs reactants for the K that matches v
  const eqK = (ctx, v) => { const lk = -v / 5.7, Kv = Math.pow(10, lk), np = Math.round(40 * Kv / (1 + Kv));
    ctx.fillStyle = '#fff'; U.rr(ctx, 70, 150, 400, 250, 16); ctx.fill(); ctx.strokeStyle = STEEL; ctx.lineWidth = 3; ctx.stroke();
    const tj = ANIM_NOW(); for (let i = 0; i < 40; i++) { const x = 100 + (i % 10) * 38 + 3 * Math.sin(tj * 2.3 + i * 1.7), y = 185 + Math.floor(i / 10) * 55 + 3 * Math.cos(tj * 1.9 + i * 2.9); dot(ctx, x, y, i < np ? GRN : BLU, 12); }
    dot(ctx, 110, 430, BLU, 9); U.text(ctx, T('reactant'), 126, 436, { size:16, color:INK }); dot(ctx, 290, 430, GRN, 9); U.text(ctx, T('reaction product'), 306, 436, { size:16, color:INK });
    U.text(ctx, '2.303RT = 5.7 kJ/mol', 270, 122, { align:'center', size:18, color:SOFT });
    const g = graph(ctx, -3, 5, -30, 20, 'log K', 'ΔG° (kJ/mol)', [[x => -5.7 * x, VIO]], [-2, 0, 2, 4], [-30, -15, 0, 15]);
    if (lk >= -3 && lk <= 5) { line(ctx, g.L, g.Y(v), g.X(lk), g.Y(v), ORG, 2); dot(ctx, g.X(lk), g.Y(v), ORG, 8); }
    U.text(ctx, 'log K = ' + fmt(lk).replace('-', '−'), 770, 212, { align:'center', size:16, color:ORG }); };

  /* ================= H32 · Chemical thermodynamics: spontaneity ================= */
  G('c-kin')('H32', 'hsgibbs', '🔥', 'Will It Go?', 'Gibbs Energy & Spontaneity',
    'The <b>first law</b> says energy is conserved: ΔU = q + w, where q is heat taken in by the system and w is work done on it (so a gas that expands and pushes a piston has w < 0). At constant pressure the heat is the <b>enthalpy change</b> ΔH = ΔU + Δn_g RT, where Δn_g counts gas moles of products minus reactants. Whether a reaction goes by itself is decided by the <b>Gibbs energy</b> ΔG = ΔH − TΔS: ΔG < 0 means spontaneous, ΔG > 0 means not, ΔG = 0 means equilibrium. When ΔH and ΔS have the same sign, the temperature decides, and the switch happens at T = ΔH/ΔS — that is why limestone only turns into lime in a very hot kiln. ΔH < 0 with ΔS > 0 is spontaneous at every temperature; ΔH > 0 with ΔS < 0 never is. The standard Gibbs energy is tied to the equilibrium constant: ΔG° = −2.303RT log K, so K > 1 means ΔG° < 0.',
    'ΔU = q + w      ΔH = ΔU + Δn_g RT      ΔG = ΔH − TΔS  (ΔG < 0: spontaneous)      T = ΔH ÷ ΔS when ΔG = 0      ΔG° = −2.303RT log K',
    'Heat in and work done on the gas are positive; work done by the gas is negative. Change ΔS from J to kJ before you use ΔG = ΔH − TΔS. ΔG < 0 means the reaction goes by itself.',
    'Dissolve a spoon of ammonium chloride (or squeeze an instant cold pack) in water: it gets colder, so ΔH > 0, yet it still dissolves by itself — the rise in entropy makes ΔG negative.',
    [ pic('Heat in, work out', 'A gas in a cylinder absorbs <b>500 J</b> of heat from the flame and pushes the piston up, doing <b>200 J</b> of work on the surroundings. Use ΔU = q + w (q is positive when heat goes in, w is negative when the gas does work) and set the change in internal energy ΔU.', 300, [-1000, 1000, 50, 'internal energy change ΔU (J)', 0],
        'Heat goes in, so q = +500 J; the gas does work on the surroundings, so w = −200 J. ΔU = q + w = 500 − 200 = +300 J.', firstLaw),
      pic('Fewer gas molecules', 'Ammonia is made at 300 K: N₂(g) + 3H₂(g) → 2NH₃(g), with ΔU = <b>−87 kJ/mol</b>. Take RT = <b>2.5 kJ/mol</b>. Set ΔH = ΔU + Δn_g RT.', -92, [-110, -70, 1, 'enthalpy change ΔH (kJ/mol)'],
        'Gas moles go from 1 + 3 = 4 to 2, so Δn_g = 2 − 4 = −2. ΔH = −87 + (−2 × 2.5) = −87 − 5 = −92 kJ/mol.', nh3),
      chp('Does it go at 300 K?', 'A reaction has ΔH = <b>+40 kJ/mol</b> and ΔS = <b>+120 J/(mol·K)</b>. At <b>300 K</b>, what is ΔG = ΔH − TΔS, and is the reaction spontaneous?', ['+4 kJ/mol, not spontaneous', '−4 kJ/mol, spontaneous', '+76 kJ/mol, not spontaneous', '+4 kJ/mol, spontaneous'], 1,
        'TΔS = 300 × 0.120 = 36 kJ/mol, so ΔG = 40 − 36 = +4 kJ/mol. ΔG is positive, so the reaction is not spontaneous at 300 K; it needs a higher temperature.', bars),
      pic('The lime kiln', 'Limestone is heated in a kiln: CaCO₃(s) → CaO(s) + CO₂(g), with ΔH = <b>+176 kJ/mol</b> and ΔS = <b>+160 J/(mol·K)</b>. Heat the kiln to the temperature above which the decomposition becomes spontaneous (where ΔG = 0).', 1100, [300, 2000, 50, 'temperature (K)'],
        'ΔG = 0 when T = ΔH ÷ ΔS = 176 ÷ 0.160 = 1100 K (about 827 °C). Above that, TΔS is bigger than ΔH, so ΔG < 0 and the limestone breaks down.', kiln),
      chp('The sign table', 'Using ΔG = ΔH − TΔS, which pair of signs makes a reaction spontaneous at <b>every</b> temperature?', ['ΔH > 0, ΔS < 0', 'ΔH < 0, ΔS < 0', 'ΔH < 0, ΔS > 0', 'ΔH > 0, ΔS > 0'], 3,
        'With ΔH < 0 and ΔS > 0, both ΔH and −TΔS are negative, so ΔG < 0 at any T (like 2H₂O₂ → 2H₂O + O₂). ΔH > 0 with ΔS < 0 is never spontaneous, and the other two pairs depend on the temperature.', table),
      pic('Gibbs energy and K', 'At 298 K an equilibrium has K = <b>1000</b>. Take 2.303RT = <b>5.7 kJ/mol</b>. Set the standard Gibbs energy ΔG° = −2.303RT log K.', -17.1, [-30, 10, 0.1, 'Gibbs energy ΔG° (kJ/mol)', 0],
        'log 1000 = 3, so ΔG° = −5.7 × 3 = −17.1 kJ/mol. K > 1 means products are favoured, so ΔG° is negative.', eqK) ]);
})();
