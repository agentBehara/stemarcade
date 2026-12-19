/* ================= HIGH SCHOOL · Physics · Units, dimensions and measurement errors (syllabus topic H46) =================
   Dimension Detective: the dimensional formula of pressure, finding the powers in the pendulum formula by dimensions,
   converting newton to dyne, significant figures in a product (ruler and vernier caliper), percentage error in a quotient
   and percentage error with powers. Six rounds (slider answer or four-way choice), placed in the Mechanics section.
   (The middle-school measuring game is "msmeasure".) Words drawn on the canvas go through T(). Topic notes: topics-hsunits.js. */
(() => {
  const K = window.MSK, K2 = window.MSK2; if (!K || !K2) return;
  const { game, rd, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch } = K2;
  const T = s => (window.TL ? TL(s) : s);
  const CH = 'NCERT Class 11 · Units & Measurement';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawing helpers (canvas 960 × 520; the value badge sits at x 700–920, y 90–186) ---- */
  const badge = (ctx, v, label) => { ctx.fillStyle = '#fff'; U.rr(ctx, 700, 90, 220, 96, 18); ctx.fill(); ctx.strokeStyle = '#7b5cff'; ctx.lineWidth = 3; ctx.stroke();
    U.text(ctx, fmt(v), 810, 148, { align:'center', size:36, color:VIO }); U.text(ctx, T(label), 810, 174, { align:'center', size:14, color:SOFT }); };
  const pic = (t, m, ans, c, why, draw) => rd(t, m, ans, c, why, (ctx, v, r) => { draw(ctx, v); badge(ctx, v, r.ctl.v.label); });
  const line = (ctx, a, b, c, d, col = INK, lw = 3, dash) => { ctx.strokeStyle = col; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); ctx.setLineDash([]); };
  const dot = (ctx, x, y, col, R = 7) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); };
  const txt = (ctx, s, x, y, col = INK, size = 17, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => (typeof ANIM_NOW === 'function' ? ANIM_NOW() : 0);
  // the detective's magnifying glass drifting slowly over a page: centre (cx, cy), drift (rx, ry)
  const glass = (ctx, cx, cy, rx, ry) => { const t = now(), x = cx + rx * Math.sin(t * 0.37), y = cy + ry * Math.sin(t * 0.29 + 1), R = 30;
    line(ctx, x + R * 0.72, y + R * 0.72, x + R * 1.6, y + R * 1.6, '#6b4a2a', 8); ctx.fillStyle = 'rgba(190,225,255,.22)'; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill();
    ctx.strokeStyle = '#4b4f63'; ctx.lineWidth = 5; ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, R - 8, -2.6, -1.9); ctx.stroke(); };
  const sgn = p => (p > 0 ? '+' : p < 0 ? '−' : '') + fmt(Math.abs(p));

  // a four-way choice with a picture on the left and the option boxes on the right; draw(ctx, pick)
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx, p.o); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, s = T(o); ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 400, 72, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i] + '    ' + s, 548, y + 46, { size: s.length > 24 ? 17 : 22, color:on ? '#fff' : INK }); }); };
    return r; };

  // the detective's notebook: cream page, ruled lines, red margin and spiral rings
  const notebook = (ctx, x, y, w, h, title) => {
    ctx.fillStyle = 'rgba(60,40,90,.12)'; U.rr(ctx, x + 6, y + 6, w, h, 10); ctx.fill();
    ctx.fillStyle = '#fffdf2'; U.rr(ctx, x, y, w, h, 10); ctx.fill(); ctx.strokeStyle = '#c9bfa3'; ctx.lineWidth = 2; ctx.stroke();
    for (let yy = y + 62; yy < y + h - 8; yy += 30) line(ctx, x + 10, yy, x + w - 10, yy, '#dbe6f4', 1.2);
    line(ctx, x + 46, y + 8, x + 46, y + h - 8, 'rgba(208,70,70,.45)', 1.5);
    for (let yy = y + 26; yy < y + h - 10; yy += 38) { ctx.strokeStyle = '#8d8aa0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + 4, yy, 8, Math.PI * 0.5, Math.PI * 1.5, true); ctx.stroke(); dot(ctx, x + 18, yy, '#e9e4d4', 4); }
    if (title) txt(ctx, title, x + 60, y + 44, VIO, 21); };

  // a stack of M, L or T blocks for the power p (half blocks for halves); positive powers rise from the baseline, negative ones hang below dashed
  const COL = { M:ORG, L:BLU, T:GRN }, S = 22;
  const stack = (ctx, x, base, p, letter) => { const col = COL[letter], n = Math.abs(p), up = p > 0;
    for (let i = 0; i < Math.ceil(n - 1e-9); i++) { const hgt = Math.min(1, n - i) * S, yy = up ? base - (i * S) - hgt : base + 4 + i * S;
      ctx.globalAlpha = up ? 0.9 : 0.25; ctx.fillStyle = col; ctx.fillRect(x, yy, S + 8, hgt); ctx.globalAlpha = 1;
      ctx.strokeStyle = col; ctx.lineWidth = 2; if (!up) ctx.setLineDash([4, 3]); ctx.strokeRect(x, yy, S + 8, hgt); ctx.setLineDash([]);
      if (hgt > 14) txt(ctx, letter, x + (S + 8) / 2, yy + hgt / 2 + 6, up ? '#fff' : col, 14, 'center'); } };
  // three columns M, L, T over a baseline, with the power written under each column and a caption above
  const group = (ctx, x, base, dims, cap) => { line(ctx, x - 6, base + 2, x + 104, base + 2, '#6d6a80', 2);
    ['M', 'L', 'T'].forEach((L, i) => { const p = dims ? dims[i] : null, cx = x + i * 36;
      if (p == null) txt(ctx, '?', cx + 15, base - 8, SOFT, 18, 'center'); else stack(ctx, cx, base, p, L);
      txt(ctx, L, cx + 15, base + 72, COL[L], 15, 'center'); txt(ctx, p == null ? '' : (p === 0 ? '0' : sgn(p)), cx + 15, base + 90, INK, 14, 'center'); });
    if (cap) txt(ctx, cap, x + 49, base - 74, INK, 15, 'center'); };

  /* round 1: pressure case notes, clue stacks for acceleration and area, and the stack of the option picked */
  const R1 = [[1, 1, -2], [1, -1, -2], [1, 2, -2], [1, -2, -2]];
  const r1 = (ctx, o) => { notebook(ctx, 20, 68, 480, 440, T('Case: pressure'));
    txt(ctx, T('pressure = force ÷ area'), 66, 146, INK, 18); txt(ctx, T('force = mass × acceleration'), 66, 176, INK, 18); txt(ctx, T('area = length × length'), 66, 206, INK, 18);
    group(ctx, 72, 344, [0, 1, -2], T('acceleration')); group(ctx, 210, 344, [0, 2, 0], T('area'));
    group(ctx, 350, 344, o ? R1[o - 1] : null, T('your pick'));
    txt(ctx, T('solid = positive power, dashed = negative'), 66, 494, SOFT, 13); glass(ctx, 432, 180, 35, 45); };

  /* round 2: pendulum T = k lᵃ gᵇ with b = −½; stacks for each side follow the slider a */
  const r2 = (ctx, v) => { notebook(ctx, 20, 68, 660, 440, T('Case: pendulum period'));
    txt(ctx, 'T = k · lᵃ · gᵇ', 66, 148, INK, 22); txt(ctx, 'b = −½', 300, 148, VIO, 20); txt(ctx, '[l] = L,   [g] = L T⁻²', 66, 180, SOFT, 17);
    group(ctx, 70, 330, [0, 0, 1], T('left side: T'));
    txt(ctx, '=', 196, 324, INK, 26, 'center');
    group(ctx, 228, 330, [0, v, 0], 'lᵃ'); txt(ctx, '×', 352, 324, INK, 24, 'center');
    group(ctx, 374, 330, [0, -0.5, 1], 'gᵇ'); txt(ctx, '→', 498, 324, INK, 24, 'center');
    group(ctx, 530, 330, [0, v - 0.5, 1], T('right side'));
    // a small swinging pendulum beside the notebook
    const px = 810, py = 230, l = 200, a = 0.32 * Math.sin(now() * 1000 / 520);
    ctx.fillStyle = '#8a6a4a'; ctx.fillRect(740, py - 12, 140, 12); line(ctx, px, py, px, py + l + 24, '#cfd6ea', 1.5, [5, 5]);
    const bx = px + l * Math.sin(a), by = py + l * Math.cos(a); line(ctx, px, py, bx, by, INK, 2.5); dot(ctx, bx, by, ORG, 16);
    txt(ctx, 'l', px + 12, py + 100, INK, 20); U.arrow(ctx, 900, 330, 900, 400, RED, 3); txt(ctx, 'g', 908, 372, RED, 18); };

  /* round 3: newton to dyne, one block per base unit with its conversion */
  const r3 = ctx => { notebook(ctx, 20, 68, 480, 440, T('Case: newton to dyne'));
    txt(ctx, '1 N = 1 kg · 1 m · 1 s⁻²', 66, 146, INK, 20); txt(ctx, '1 dyne = 1 g · 1 cm · 1 s⁻²', 66, 176, SOFT, 18);
    const row = (y, L, p, from, to) => { stack(ctx, 70, y + 12, p, L); txt(ctx, from, 130, y + 2, INK, 19); U.arrow(ctx, 196, y - 4, 250, y - 4, SOFT, 2); txt(ctx, to, 262, y + 2, INK, 19); };
    row(240, 'M', 1, '1 kg', '1000 g'); row(320, 'L', 1, '1 m', '100 cm');
    stack(ctx, 70, 360, -2, 'T'); txt(ctx, '1 s', 130, 410, INK, 19); U.arrow(ctx, 196, 404, 250, 404, SOFT, 2); txt(ctx, '1 s', 262, 410, INK, 19);
    txt(ctx, '1 N = ? dyne', 66, 492, VIO, 20); glass(ctx, 432, 330, 35, 100); };

  /* round 4: a ruler gives the length 8.4 cm, a vernier caliper gives the width 2.47 cm; the area is written with the chosen number of significant figures */
  const sf = (x, n) => { const s = x.toPrecision(n); if (!/e/.test(s)) return s; const [m, e] = s.split('e'); return m + ' × 10' + ({ '+1':'¹', '+2':'²' }[e] || e); };
  const r4 = (ctx, v) => {
    // metre rule 0–10 cm with the strip on it
    const X = c => 40 + c * 60; ctx.fillStyle = '#f3d98b'; ctx.fillRect(X(0) - 10, 96, 620, 44); ctx.strokeStyle = '#a88a35'; ctx.lineWidth = 1.5; ctx.strokeRect(X(0) - 10, 96, 620, 44);
    for (let mm = 0; mm <= 100; mm++) line(ctx, X(mm / 10), 96, X(mm / 10), 96 + (mm % 10 ? (mm % 5 ? 8 : 13) : 18), '#5b4710', 1.2);
    for (let c = 0; c <= 10; c++) txt(ctx, String(c), X(c), 134, '#5b4710', 13, 'center');
    ctx.fillStyle = '#b8c2d4'; ctx.fillRect(X(0), 62, 8.4 * 60, 32); ctx.strokeStyle = '#5d6678'; ctx.lineWidth = 2; ctx.strokeRect(X(0), 62, 8.4 * 60, 32);
    line(ctx, X(8.4), 56, X(8.4), 112, RED, 2); txt(ctx, T('length') + ' 8.4 cm (' + T('ruler') + ')', X(0) + 8, 84, INK, 15);
    // vernier caliper: main scale 2.0–3.9 cm, vernier of 10 divisions over 9 mm with its zero at 2.47 cm
    const M = c => 60 + (c - 2) * 300, z = M(2.47);
    txt(ctx, T('width') + ' (' + T('vernier caliper') + ', ' + T('least count') + ' 0.01 cm)', 40, 200, INK, 15);
    ctx.fillStyle = '#e4e8f0'; ctx.fillRect(40, 214, 600, 56); ctx.strokeStyle = '#6b7488'; ctx.lineWidth = 1.5; ctx.strokeRect(40, 214, 600, 56);
    for (let mm = 20; mm <= 39; mm++) line(ctx, M(mm / 10), 270, M(mm / 10), 270 - (mm % 10 ? (mm % 5 ? 12 : 18) : 26), INK, 1.5);
    [2, 3].forEach(c => txt(ctx, c + ' cm', M(c), 236, INK, 14, 'center'));
    ctx.fillStyle = '#cdd8ea'; ctx.fillRect(z - 20, 272, 310, 48); ctx.strokeStyle = '#6b7488'; ctx.strokeRect(z - 20, 272, 310, 48);
    for (let k = 0; k <= 10; k++) { const x = z + k * 27; line(ctx, x, 272, x, 272 + (k % 5 ? 12 : 20), BLU, 1.5); if (k % 5 === 0) txt(ctx, String(k), x, 312, BLU, 13, 'center'); }
    txt(ctx, T('vernier'), z + 300, 302, BLU, 13); glass(ctx, z + 120, 270, 150, 12);
    // the work in the notebook line below
    txt(ctx, T('area') + ' = 8.4 cm × 2.47 cm', 40, 380, INK, 19);
    txt(ctx, T('calculator') + ': 20.748 cm²', 40, 414, SOFT, 17);
    const n = Math.max(1, Math.min(6, Math.round(v)));
    txt(ctx, T('significant figures') + ': ' + n + '    →    ' + sf(20.748, n) + ' cm²', 40, 456, VIO, 21); };

  /* error bar rows: value ± e % drawn as a bar with caps, 1 % = px pixels around the centre cx */
  const ebar = (ctx, cx, y, e, px, col, lab, lim) => { line(ctx, cx - lim * px, y, cx + lim * px, y, '#dcd6ec', 1.5);
    const w = Math.max(0, Math.min(lim, e)) * px; ctx.globalAlpha = 0.35; ctx.fillStyle = col; ctx.fillRect(cx - w, y - 10, 2 * w, 20); ctx.globalAlpha = 1;
    line(ctx, cx - w, y, cx + w, y, col, 3); line(ctx, cx - w, y - 12, cx - w, y + 12, col, 3); line(ctx, cx + w, y - 12, cx + w, y + 12, col, 3); dot(ctx, cx, y, INK, 5);
    if (w > 1) { const t = now(), u = 0.6 * Math.sin(t * 1.3 + y) + 0.35 * Math.sin(t * 2.9 + 2 * y); ctx.globalAlpha = 0.85; dot(ctx, cx + w * u, y, col, 4.5); ctx.globalAlpha = 1; }
    txt(ctx, '± ' + fmt(e) + '%', cx + lim * px + 12, y + 6, col, 16); if (lab) txt(ctx, lab, cx - lim * px - 12, y + 6, INK, 16, 'right'); };
  const scale = (ctx, cx, y, px, lim, stepv) => { for (let k = -lim; k <= lim; k += stepv) { line(ctx, cx + k * px, y - 5, cx + k * px, y + 5, SOFT, 1.5); txt(ctx, String(k).replace('-', '−'), cx + k * px, y + 22, SOFT, 12, 'center'); } txt(ctx, '%', cx + lim * px + 14, y + 22, SOFT, 13); };

  /* round 5: a stone on a balance and in a measuring cylinder, with error bars for m, V and ρ */
  const r5 = (ctx, v) => {
    // balance with stone
    ctx.fillStyle = '#d7dbe6'; U.rr(ctx, 40, 150, 150, 34, 6); ctx.fill(); ctx.strokeStyle = '#6b7488'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#1f3a2e'; ctx.fillRect(70, 157, 90, 20); txt(ctx, '48.0 g', 115, 173, '#9ff0c8', 14, 'center');
    ctx.fillStyle = '#7d7468'; ctx.beginPath(); ctx.ellipse(115, 132, 34, 18, 0.15, 0, 7); ctx.fill(); line(ctx, 60, 150, 170, 150, '#6b7488', 3);
    // measuring cylinder
    ctx.fillStyle = 'rgba(150,200,255,.45)'; ctx.fillRect(232, 140, 50, 70); ctx.strokeStyle = '#6b7488'; ctx.lineWidth = 2; ctx.strokeRect(232, 70, 50, 140);
    for (let k = 0; k < 7; k++) line(ctx, 232, 80 + k * 20, 244, 80 + k * 20, '#6b7488', 1.2);
    ctx.fillStyle = '#7d7468'; ctx.beginPath(); ctx.ellipse(257, 190, 16, 10, 0.2, 0, 7); ctx.fill();
    for (let k = 0; k < 3; k++) { const q = (now() * 0.45 + k / 3) % 1; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(250 + k * 7 + 2 * Math.sin(q * 9 + k), 180 - q * 38, 2 + q, 0, 7); ctx.stroke(); }
    txt(ctx, T('error bars'), 70, 262, VIO, 18);
    const cx = 420, px = 30, lim = 6;
    ebar(ctx, cx, 300, 1, px, ORG, T('mass m'), lim); ebar(ctx, cx, 360, 2, px, BLU, T('volume V'), lim); ebar(ctx, cx, 420, v, px, VIO, 'ρ = m/V', lim);
    scale(ctx, cx, 462, px, lim, 2); };

  /* round 6: error bars for a, b and c and the chosen error in x = a²b³/c */
  const r6p = (ctx, v) => { notebook(ctx, 20, 68, 660, 124, null);
    txt(ctx, 'x = a² b³ / c', 70, 118, INK, 28); txt(ctx, T('measured errors') + ':  a 1%,  b 2%,  c 3%', 70, 164, SOFT, 18);
    txt(ctx, T('error bars'), 60, 230, VIO, 18);
    const cx = 460, px = 13, lim = 20;
    ebar(ctx, cx, 262, 1, px, ORG, 'a', lim); ebar(ctx, cx, 312, 2, px, BLU, 'b', lim); ebar(ctx, cx, 362, 3, px, GRN, 'c', lim); ebar(ctx, cx, 425, v, px, VIO, 'x', lim);
    scale(ctx, cx, 466, px, lim, 5); };

  /* ================= H46 · Units, dimensions and errors ================= */
  G('mech')('H46', 'hsunits', '🕵️', 'Dimension Detective', 'Units, Dimensions & Measurement Errors',
    'Every quantity in mechanics can be written with the base quantities <b>mass [M]</b>, <b>length [L]</b> and <b>time [T]</b>. Its <b>dimensional formula</b> shows the powers: force = mass × acceleration is [M L T⁻²], energy is [M L² T⁻²] and pressure = force ÷ area is [M L⁻¹ T⁻²]. Both sides of a correct equation have the same dimensions, so dimensions can <b>check a formula</b> or even find its powers, as in T = 2π√(l/g) for a pendulum. They also <b>convert units</b>: 1 N = 10³ g × 10² cm ÷ s² = 10⁵ dyne. A measurement is written with only its <b>significant figures</b>, and a product or quotient keeps as many as its least precise factor. When quantities are multiplied or divided, their <b>percentage errors add</b>, and a power multiplies its error: for x = a²b³/c, Δx/x = 2Δa/a + 3Δb/b + Δc/c.',
    '[force] = [M L T⁻²]      [energy] = [M L² T⁻²]      [pressure] = [M L⁻¹ T⁻²]      n₂ = n₁ (M₁/M₂)ᵃ (L₁/L₂)ᵇ (T₁/T₂)ᶜ      x = ab or a/b ⇒ Δx/x = Δa/a + Δb/b      x = aⁿ ⇒ Δx/x = n · Δa/a',
    'Write every quantity as powers of M, L and T and match the powers on both sides. For errors, turn each one into a percentage, multiply it by its power and add them all, even for the quantities that divide.',
    'Time 20 swings of a pendulum for a string 25 cm long and for one 100 cm long. Dimensions say T ∝ √l, so the period should only double when the length is four times as long.',
    [ chp('Pressure file', 'The notebook says <b>pressure = force ÷ area</b>, with force = mass × acceleration. What is the <b>dimensional formula of pressure</b>?', ['[M L T⁻²]', '[M L⁻¹ T⁻²]', '[M L² T⁻²]', '[M L⁻² T⁻²]'], 2,
        'Force is [M L T⁻²] and area is [L²], so pressure = [M L T⁻²] ÷ [L²] = [M L⁻¹ T⁻²]. [M L T⁻²] is force itself and [M L² T⁻²] is energy.', r1),
      pic('Pendulum powers', 'A detective guesses that a pendulum\'s period is <b>T = k lᵃ gᵇ</b>, with k a pure number. Matching the powers of time gives <b>b = −½</b>. Now match the powers of length and set <b>a</b>.', 0.5, [-2, 2, 0.5, 'power a of the length l'],
        '[T] = [L]ᵃ × [L T⁻²]ᵇ, so time gives −2b = 1, b = −½, and length gives a + b = 0, so a = ½. Hence T = k√(l/g), and experiment shows k = 2π.', r2),
      chp('Newton to dyne', 'A force of <b>1 N</b> must be written in the CGS unit, the <b>dyne</b> (1 g · cm/s²). Use [force] = [M L T⁻²] with 1 kg = 1000 g and 1 m = 100 cm. How many dyne is 1 N?', ['10³ dyne', '10⁷ dyne', '10⁵ dyne', '10² dyne'], 3,
        '1 N = 1 kg × 1 m ÷ 1 s² = 1000 g × 100 cm ÷ 1 s² = 10³ × 10² = 10⁵ dyne. Mass gives 10³, length gives 10² and the second stays the same; 10⁷ is the joule-to-erg factor, where length is squared.', r3),
      pic('Strip area', 'A metal strip is <b>8.4 cm</b> long by a ruler and <b>2.47 cm</b> wide by a vernier caliper. A calculator gives its area as 20.748 cm². With how many <b>significant figures</b> should the area be written?', 2, [1, 6, 1, 'significant figures'],
        '8.4 cm has 2 significant figures and 2.47 cm has 3. A product keeps as many as its least precise factor, 2, so the area is 21 cm². Writing 20.748 cm² claims a precision the ruler never had.', r4),
      pic('Stone density', 'A stone\'s mass is measured with an error of <b>1%</b> and its volume, in a measuring cylinder, with an error of <b>2%</b>. What is the percentage error in its density <b>ρ = m/V</b>?', 3, [0, 6, 0.5, 'error in density ρ (%)'],
        'For a quotient the percentage errors add, they never subtract: Δρ/ρ = Δm/m + ΔV/V = 1% + 2% = 3%. In the worst case a high mass reading and a low volume reading push ρ the same way.', r5),
      pic('Power play', 'A quantity is found from <b>x = a²b³/c</b>. The errors in a, b and c are <b>1%</b>, <b>2%</b> and <b>3%</b>. What is the maximum percentage error in <b>x</b>?', 11, [0, 20, 1, 'error in x (%)'],
        'Each error is multiplied by its power and all of them add: Δx/x = 2 × 1% + 3 × 2% + 1 × 3% = 2% + 6% + 3% = 11%. Adding 1% + 2% + 3% = 6% forgets the powers.', r6p) ]);
})();
