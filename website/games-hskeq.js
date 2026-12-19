/* ================= HIGH SCHOOL · Chemistry: equilibrium constants (syllabus topic H31) =================
   Equilibrium Tank: six rounds on the numbers behind equilibrium, using a sealed reaction tank, a Q/K gauge,
   a pH meter and a saturated solution. Kc from concentrations, Kp = Kc(RT)^Δn, Q versus K,
   pH of a weak acid, buffer pH (Henderson–Hasselbalch) and solubility from Ksp.
   (The qualitative Le Chatelier shifts are the game "lechatelier".)
   Built on the same round builder as the high-school maths games (games-hs1.js / games-hs2.js). */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch, T } = K2, { pic, dot, line } = H;
  const CH = 'High School Chemistry · Equilibrium';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawing (canvas 960 × 520; the value badge sits at x 700–920, y 90–186) ---- */
  const GLASS = '#7b6aa8', TEAL = '#1f9e8f', GREY = '#8a8f9c', PUR = '#8e44ad', BRN = '#b5651d';
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  // molecules as little ball models: list of [dx, dy, r, colour]
  const MOL = {
    H2:[[-6, 0, 7, '#dfe4ea'], [6, 0, 7, '#dfe4ea']], I2:[[-8, 0, 10, PUR], [8, 0, 10, PUR]], HI:[[-9, 0, 6, '#dfe4ea'], [4, 0, 10, PUR]],
    N2O4:[[-7, 0, 8, BLU], [7, 0, 8, BLU], [-14, -9, 6, RED], [-14, 9, 6, RED], [14, -9, 6, RED], [14, 9, 6, RED]], NO2:[[0, 0, 8, BLU], [-10, 6, 6, RED], [10, 6, 6, RED]],
    PCl5:[[0, 0, 8, ORG], [0, -12, 6, GRN], [-12, -3, 6, GRN], [12, -3, 6, GRN], [-7, 10, 6, GRN], [7, 10, 6, GRN]], PCl3:[[0, -2, 8, ORG], [-11, 6, 6, GRN], [11, 6, 6, GRN], [0, 12, 6, GRN]], Cl2:[[-6, 0, 7, GRN], [6, 0, 7, GRN]],
    HA:[[-8, 0, 6, '#dfe4ea'], [4, 0, 10, TEAL]], A:[[0, 0, 10, TEAL]], M:[[0, 0, 8, ORG]], X:[[0, 0, 6, BLU]] };
  const mol = (ctx, type, x, y) => MOL[type].forEach(([dx, dy, r, c]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + dx, y + dy, r, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(43,35,64,.45)'; ctx.lineWidth = 1.2; ctx.stroke(); });
  // spread molecules over a box without overlaps: a jittered grid, gently jiggling
  const scatter = (ctx, x, y, w, h, groups, seed, cell = 46) => { const cols = Math.max(1, Math.floor(w / cell)), rows = Math.max(1, Math.floor(h / cell)), cw = w / cols, chh = h / rows;
    const slots = []; for (let i = 0; i < cols * rows; i++) slots.push(i); slots.sort((a, b) => rnd(a + seed) - rnd(b + seed));
    const t = (ANIM_NOW() * 1000 / 900); let k = 0;
    groups.forEach(([n, type]) => { for (let i = 0; i < n && k < slots.length; i++, k++) { const s = slots[k], cx = x + (s % cols + 0.5) * cw, cy = y + (Math.floor(s / cols) + 0.5) * chh;
      mol(ctx, type, cx + (rnd(s * 3 + seed) - 0.5) * cw * 0.3 + Math.sin(t + s) * 2, cy + (rnd(s * 7 + seed) - 0.5) * chh * 0.3 + Math.cos(t * 1.3 + s) * 2); } }); };
  // the sealed glass tank with a lid, its molecules and a legend underneath
  const tank = (ctx, x, y, w, h, groups, seed, tint) => { ctx.fillStyle = tint || 'rgba(230,240,255,.55)'; U.rr(ctx, x, y, w, h, 18); ctx.fill(); ctx.strokeStyle = GLASS; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = '#9aa3b2'; U.rr(ctx, x + w / 2 - 50, y - 16, 100, 16, 5); ctx.fill(); ctx.fillRect(x + w / 2 - 8, y - 26, 16, 12);
    line(ctx, x + 14, y + 20, x + 14, y + h - 20, 'rgba(255,255,255,.8)', 4);
    scatter(ctx, x + 10, y + 10, w - 20, h - 20, groups, seed);
    const gap = w / groups.length; groups.forEach(([n, type, name], i) => { const lx = x + gap * (i + 0.5); mol(ctx, type, lx - 30, y + h + 24); U.text(ctx, name, lx - 4, y + h + 30, { size:15, color:INK }); }); };
  const info = (ctx, lines, x, y, gap = 30) => lines.forEach(([s, c, sz], i) => U.text(ctx, s, x, y + i * gap, { size:sz || 18, color:c || INK }));
  // universal-indicator colour for a pH
  const ind = (pH, a = 0.55) => { const p = Math.max(0, Math.min(14, pH)), hue = p <= 7 ? p / 7 * 120 : 120 + (p - 7) / 7 * 160; return 'hsla(' + hue.toFixed(0) + ',75%,55%,' + a + ')'; };
  // beaker; returns the liquid top so things can be put inside it
  const beaker = (ctx, cx, base, w, h, fill) => { const L = cx - w / 2, top = base - h, lv = top + 40;
    ctx.fillStyle = fill; ctx.fillRect(L + 3, lv, w - 6, base - lv - 3);
    ctx.strokeStyle = GLASS; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(L - 10, top); ctx.lineTo(L, top + 8); ctx.lineTo(L, base); ctx.lineTo(L + w, base); ctx.lineTo(L + w, top + 8); ctx.lineTo(L + w + 10, top); ctx.stroke();
    for (let k = 1; k <= 3; k++) line(ctx, L + w - 26, base - k * (h - 40) / 4, L + w - 6, base - k * (h - 40) / 4, GLASS, 1.5);
    return { L, R: L + w, lv, base }; };
  // pH meter box at (x, y) whose probe dips into the beaker at (px, py)
  const meter = (ctx, x, y, pH, px, py) => { ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 20, y + 110); ctx.bezierCurveTo(x - 30, y + 170, px, py - 170, px, py - 110); ctx.stroke();
    ctx.fillStyle = '#c9ced8'; ctx.fillRect(px - 6, py - 112, 12, 90); ctx.fillStyle = '#eef3f7'; ctx.beginPath(); ctx.arc(px, py - 18, 10, 0, 7); ctx.fill(); ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#3b4252'; U.rr(ctx, x, y, 180, 112, 14); ctx.fill(); ctx.fillStyle = '#c8f7c5'; U.rr(ctx, x + 14, y + 14, 152, 56, 8); ctx.fill();
    U.text(ctx, fmt(pH), x + 152, y + 56, { align:'right', size:30, color:'#1b3a1a' }); U.text(ctx, 'pH', x + 22, y + 56, { size:18, color:'#1b3a1a' });
    [[x + 46, RED], [x + 90, '#f4d03f'], [x + 134, GRN]].forEach(([bx, c]) => dot(ctx, bx, y + 92, c, 7)); };
  // pH strip 0–14 under the badge with a marker at the reading
  const strip = (ctx, pH, y = 236) => { const L = 600, R = 920, X = p => L + p / 14 * (R - L);
    for (let i = 0; i < 70; i++) { ctx.fillStyle = ind(i / 5, 0.95); ctx.fillRect(X(i / 5), y, (R - L) / 70 + 1, 26); }
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(L, y, R - L, 26);
    [0, 2, 4, 6, 7, 8, 10, 12, 14].forEach(p => U.text(ctx, String(p), X(p), y + 46, { align:'center', size:13, color:SOFT }));
    const m = X(Math.max(0, Math.min(14, pH))); ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(m, y - 2); ctx.lineTo(m - 9, y - 16); ctx.lineTo(m + 9, y - 16); ctx.closePath(); ctx.fill(); };
  // Q/K gauge on a log scale from 10^lo to 10^hi with K marked; the arrow shows which way the picked answer moves Q
  // (forward makes more product, so Q grows; backward makes Q shrink; 0 = Q stays at K; null = nothing picked)
  const SUP = { '-':'⁻', 0:'⁰', 1:'¹', 2:'²', 3:'³', 4:'⁴', 5:'⁵', 6:'⁶', 7:'⁷', 8:'⁸', 9:'⁹' }, pow10 = e => '10' + String(e).split('').map(c => SUP[c]).join('');
  const gauge = (ctx, x0, x1, y, lo, hi, Kv, dir) => { const X = v => x0 + (Math.log10(v) - lo) / (hi - lo) * (x1 - x0);
    ctx.fillStyle = 'rgba(255,255,255,.85)'; U.rr(ctx, x0 - 24, y - 76, x1 - x0 + 48, 124, 14); ctx.fill(); ctx.strokeStyle = '#c7b8ff'; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, x0, y, x1, y, INK, 3); for (let e = lo; e <= hi; e++) { line(ctx, X(Math.pow(10, e)), y - 6, X(Math.pow(10, e)), y + 6, INK, 2); U.text(ctx, pow10(e), X(Math.pow(10, e)), y + 28, { align:'center', size:14, color:SOFT }); }
    const k = X(Kv); ctx.fillStyle = GRN; ctx.beginPath(); ctx.moveTo(k, y - 4); ctx.lineTo(k - 10, y - 22); ctx.lineTo(k + 10, y - 22); ctx.closePath(); ctx.fill(); U.text(ctx, 'K', k + 14, y - 8, { size:17, color:GRN });
    const cx = (x0 + x1) / 2, ay = y - 48;
    if (dir === 1 || dir === -1) { U.arrow(ctx, cx - dir * 70, ay, cx + dir * 70, ay, ORG, 4); U.text(ctx, dir > 0 ? 'Q ↑' : 'Q ↓', cx - dir * 100, ay + 6, { align:'center', size:18, color:ORG }); }
    else if (dir === 0) U.text(ctx, 'Q = K', cx, ay + 6, { align:'center', size:20, color:ORG });
    else if (dir === 2) U.text(ctx, 'Q ?', cx, ay + 6, { align:'center', size:20, color:ORG }); };
  // balance: left pan holds the numerator, right pan holds K × denominator; it levels when they match
  const balance = (ctx, cx, cy, left, right, lt, rt) => { const a = Math.max(-0.32, Math.min(0.32, (right - left) / Math.max(left, right, 1e-9) * 0.6)), arm = 130;
    ctx.fillStyle = '#9aa3b2'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 40, cy + 170); ctx.lineTo(cx + 40, cy + 170); ctx.closePath(); ctx.fill();
    const ex = arm * Math.cos(a), ey = arm * Math.sin(a); line(ctx, cx - ex, cy + ey, cx + ex, cy - ey, INK, 6); dot(ctx, cx, cy, INK, 7);
    [[-1, lt, BLU], [1, rt, ORG]].forEach(([s, txt, c]) => { const px = cx + s * ex, py = cy - s * ey; line(ctx, px, py, px - 34, py + 60, SOFT, 2); line(ctx, px, py, px + 34, py + 60, SOFT, 2);
      ctx.fillStyle = c; U.rr(ctx, px - 46, py + 60, 92, 12, 6); ctx.fill(); U.text(ctx, txt, px, py + 98, { align:'center', size:16, color:c, bg:'rgba(255,255,255,.85)' }); });
    if (Math.abs(right - left) < 1e-6 * Math.max(1, left)) U.text(ctx, '⚖ =', cx, cy - 22, { align:'center', size:22, color:GRN }); };
  // a four-way choice with a picture on the left and the options on the right
  const pchoices = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 110 + i * 84; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 490, y, 430, 66, 16); ctx.fill(); ctx.strokeStyle = GLASS; ctx.lineWidth = 2; ctx.stroke();
    const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 514, y + 42, { size: s.length > 30 ? 16 : 22, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx, p.o); pchoices(ctx, opts, p.o); } });

  /* ---- round pictures ---- */
  // 1 · Kc for H₂ + I₂ ⇌ 2HI: [H₂] 0.10, [I₂] 0.20, [HI] 1.0 (20 molecules per 1 M)
  const kc = (ctx, v) => { tank(ctx, 40, 140, 290, 290, [[2, 'H2', 'H₂'], [4, 'I2', 'I₂'], [20, 'HI', 'HI']], 3);
    info(ctx, [['H₂ + I₂ ⇌ 2HI', VIO, 22], ['Kc = [HI]² ÷ ([H₂][I₂])', INK, 17]], 370, 120);
    balance(ctx, 530, 270, 1.0, v * 0.020, '[HI]² = 1.0', fmt(v) + ' × 0.020'); };
  // 2 · Kp for N₂O₄ ⇌ 2NO₂
  const kp = (ctx, sel) => { tank(ctx, 30, 150, 220, 250, [[5, 'N2O4', 'N₂O₄'], [6, 'NO2', 'NO₂']], 11, 'rgba(214,150,90,.22)');
    const dn = [-1, 0, 1, 2][sel - 1];
    info(ctx, [['N₂O₄(g) ⇌ 2NO₂(g)', VIO, 18], ['Kc = 0.0040', INK], ['RT = 25 L·atm/mol', INK], ['Kp = Kc(RT)^Δn', SOFT], ['Δn = ' + (sel ? (dn > 0 ? '+' : '') + dn : '?'), ORG, 22]], 268, 160, 40); };
  // 3 · Q vs K for PCl₅ ⇌ PCl₃ + Cl₂ (20 molecules per 1 M)
  const qk = (ctx, sel) => { tank(ctx, 30, 120, 230, 205, [[10, 'PCl5', 'PCl₅'], [4, 'PCl3', 'PCl₃'], [4, 'Cl2', 'Cl₂']], 5);
    info(ctx, [['PCl₅ ⇌ PCl₃ + Cl₂', VIO, 17], ['K = 0.040', GRN], ['Q = ?', ORG]], 280, 160, 40);
    gauge(ctx, 60, 440, 452, -2, 0, 0.04, [null, 1, -1, 0, 2][sel || 0]); };
  // 4 · weak acid, 0.010 M, Ka 1.0 × 10⁻⁶
  const weak = (ctx, v) => { const b = beaker(ctx, 150, 470, 200, 250, ind(v)); scatter(ctx, b.L + 10, b.lv + 10, 135, 160, [[9, 'HA']], 7, 40);
    meter(ctx, 300, 150, v, 212, b.base - 30); U.text(ctx, 'HA', 150, b.base + 30, { align:'center', size:17, color:INK });
    info(ctx, [['HA ⇌ H⁺ + A⁻', VIO, 20], ['Ka = 1.0 × 10⁻⁶', INK], ['C = 0.010 M', INK]], 320, 340, 34); strip(ctx, v); };
  // 5 · acetate buffer, salt : acid = 2 : 1
  const buffer = (ctx, v) => { const b = beaker(ctx, 150, 470, 200, 250, ind(v)); scatter(ctx, b.L + 10, b.lv + 10, 135, 160, [[5, 'HA'], [10, 'A']], 9, 40);
    meter(ctx, 300, 150, v, 212, b.base - 30);
    mol(ctx, 'HA', 80, b.base + 26); U.text(ctx, 'CH₃COOH', 100, b.base + 32, { size:14, color:INK }); mol(ctx, 'A', 200, b.base + 26); U.text(ctx, 'CH₃COO⁻', 214, b.base + 32, { size:14, color:INK });
    info(ctx, [['pKa = 4.76', INK], ['[' + T('salt') + '] ÷ [' + T('acid') + '] = 2', INK], ['log 2 = 0.30', SOFT]], 320, 340, 34); strip(ctx, v); };
  // 6 · saturated MX₂ over its solid; the ions in solution follow s
  const sat = (ctx, v) => { const b = beaker(ctx, 200, 470, 260, 280, 'rgba(160,200,240,.35)');
    // small ripples on the liquid surface (same for every value of s)
    { const t = ANIM_NOW(); ctx.strokeStyle = 'rgba(90,140,200,.7)'; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const xx = b.L + 4 + i * (b.R - b.L - 8) / 40, yy = b.lv + 2 * Math.sin(i * 0.8 - t * 2.4); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
    ctx.fillStyle = '#f4f1ea'; ctx.beginPath(); ctx.moveTo(b.L + 6, b.base - 3); for (let i = 0; i <= 24; i++) { const x = b.L + 6 + i * (b.R - b.L - 12) / 24; ctx.lineTo(x, b.base - 22 - 14 * Math.sin(i / 24 * Math.PI) - 6 * rnd(i)); } ctx.lineTo(b.R - 6, b.base - 3); ctx.closePath(); ctx.fill(); ctx.strokeStyle = GREY; ctx.lineWidth = 1.5; ctx.stroke();
    for (let i = 0; i < 30; i++) { ctx.strokeStyle = '#c9c3b5'; ctx.strokeRect(b.L + 14 + rnd(i + 40) * (b.R - b.L - 34), b.base - 20 - rnd(i + 80) * 14, 6, 6); }
    U.text(ctx, 'MX₂(s) — ' + T('solid'), 200, b.base + 28, { align:'center', size:15, color:INK });
    const n = Math.round(v * 4); scatter(ctx, b.L + 10, b.lv + 8, b.R - b.L - 20, b.base - b.lv - 70, [[n, 'M'], [2 * n, 'X']], 13, 30);
    const f = 4 * v * v * v, ok = Math.abs(f - 4) < 0.05;
    info(ctx, [['MX₂(s) ⇌ M²⁺ + 2X⁻', VIO, 20], ['Ksp = [M²⁺][X⁻]² = s(2s)²', INK, 17], ['Ksp = 4.0 × 10⁻¹²', GRN]], 360, 230, 36);
    U.text(ctx, '4s³ = ' + fmt(f) + ' × 10⁻¹²', 360, 360, { size:22, color: ORG, bg:'rgba(255,255,255,.85)' });
    dot(ctx, 380, 410, ORG, 8); U.text(ctx, 'M²⁺', 394, 416, { size:16 }); dot(ctx, 470, 410, BLU, 6); U.text(ctx, 'X⁻', 482, 416, { size:16 }); };

  /* ================= H31 · Equilibrium constants ================= */
  G('c-kin')('H31', 'hskeq', '🧪', 'Equilibrium Tank', 'Kc, Kp, pH, Buffers & Ksp',
    'At <b>equilibrium</b> the forward and backward reactions run at the same speed, and the ratio <b>Kc</b> = [products] ÷ [reactants], each raised to its coefficient, is a constant at a given temperature. For gases, <b>Kp = Kc(RT)^Δn</b>, where Δn is moles of gaseous products minus moles of gaseous reactants. The <b>reaction quotient Q</b> uses the same expression for any mixture: if Q < K the reaction runs forward, if Q > K it runs backward, and if Q = K nothing changes overall. For a weak acid of concentration C, <b>pH = ½(pKa − log C)</b>. A <b>buffer</b> of a weak acid and its salt has pH = pKa + log([salt] ÷ [acid]) and resists changes in pH. For a sparingly soluble salt, the <b>solubility product</b> Ksp gives the molar solubility s: s = √Ksp for AB and s = ∛(Ksp ÷ 4) for AB₂.',
    'Kc = [C]ᶜ[D]ᵈ ÷ ([A]ᵃ[B]ᵇ)      Kp = Kc(RT)^Δn      Q < K → forward,  Q > K → backward      pH = ½(pKa − log C)      pH = pKa + log([salt] ÷ [acid])      AB: Ksp = s²,  AB₂: Ksp = 4s³',
    'Write K as products over reactants, each raised to its coefficient. Compare Q with K: Q bigger means backward, Q smaller means forward. Use powers of ten for the logs, and for AB₂ remember Ksp = 4s³.',
    'Stir salt into a glass of water until no more dissolves and some stays on the bottom. That saturated solution is a balance between dissolving and crystallising, the same balance that Ksp describes.',
    [ pic('Find Kc', 'Hydrogen and iodine are sealed in a hot tank: H₂ + I₂ ⇌ 2HI. At equilibrium [H₂] = <b>0.10 M</b>, [I₂] = <b>0.20 M</b> and [HI] = <b>1.0 M</b>. Set Kc so the balance levels, using Kc = [HI]² ÷ ([H₂][I₂]).', 50, [0, 100, 1, 'Kc value'],
        'Kc = 1.0² ÷ (0.10 × 0.20) = 1.0 ÷ 0.020 = 50. [HI] is squared because the equation makes 2 mol of HI.', kc),
      chp('From Kc to Kp', 'Colourless N₂O₄ splits into brown NO₂: N₂O₄(g) ⇌ 2NO₂(g), with Kc = <b>0.0040</b> at a temperature where RT = <b>25 L·atm/mol</b>. Use Kp = Kc(RT)^Δn. What is Kp?', ['0.00016', '0.0040', '0.10', '2.5'], 3,
        'Δn = 2 − 1 = +1 (moles of gas on the right minus the left), so Kp = 0.0040 × 25 = 0.10. Taking Δn = −1 gives 0.00016, and Δn = 0 would leave Kp equal to Kc.', kp),
      chp('Q or K?', 'At 250 °C, PCl₅ ⇌ PCl₃ + Cl₂ has K = <b>0.040</b>. A tank is filled with [PCl₅] = <b>0.50 M</b>, [PCl₃] = <b>0.20 M</b> and [Cl₂] = <b>0.20 M</b>. Work out Q. Which way does the reaction go?', ['Forward (to the right)', 'Backward (to the left)', 'No net change', 'It depends on the volume'], 2,
        'Q = (0.20 × 0.20) ÷ 0.50 = 0.080, which is bigger than K = 0.040. There is too much product, so the reaction runs backward and makes PCl₅ until Q falls to K.', qk),
      pic('Weak acid pH', 'A <b>0.010 M</b> solution of a weak acid HA has Ka = <b>1.0 × 10⁻⁶</b>. Set the reading of the pH meter, using pH = ½(pKa − log C).', 4, [0, 7, 0.1, 'pH reading'],
        'pKa = −log(1.0 × 10⁻⁶) = 6 and log 0.010 = −2, so pH = ½(6 + 2) = 4. Only about 1% of the acid molecules give up their H⁺.', weak),
      pic('Buffer pH', 'An acetic acid buffer has [CH₃COOH] = <b>0.10 M</b> and [CH₃COO⁻] = <b>0.20 M</b> from sodium acetate, and pKa = <b>4.76</b>. Set the pH meter, using pH = pKa + log([salt] ÷ [acid]) and log 2 = 0.30.', 5.06, [3, 7, 0.02, 'pH reading'],
        '[salt] ÷ [acid] = 0.20 ÷ 0.10 = 2, so pH = 4.76 + log 2 = 4.76 + 0.30 = 5.06. More salt than acid puts the pH above the pKa.', buffer),
      pic('Saturated solution', 'Solid MX₂ sits at the bottom of a saturated solution: MX₂(s) ⇌ M²⁺ + 2X⁻, with Ksp = <b>4.0 × 10⁻¹²</b>. Set the molar solubility s, using Ksp = s × (2s)² = 4s³.', 1, [0, 3, 0.1, 'solubility s (10⁻⁴ M)'],
        's³ = Ksp ÷ 4 = 1.0 × 10⁻¹², so s = ∛(1.0 × 10⁻¹²) = 1.0 × 10⁻⁴ M. For a salt AB you would use s = √Ksp instead, and forgetting the 4 gives about 1.6 × 10⁻⁴ M.', sat) ]);
})();
