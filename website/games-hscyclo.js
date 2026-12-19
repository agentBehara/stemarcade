/* ================= HIGH SCHOOL · Physics: moving charges in magnetic fields (syllabus topic H47) =================
   Six rounds: magnetic force qvB on a proton, radius mv/(qB) of its circle, cyclotron period independent of speed,
   force between two parallel currents, galvanometer to ammeter (shunt), galvanometer to voltmeter (series resistor).
   Field crosses/dots, the cyclotron dees with a spiralling proton, parallel wires and meters are drawn on the canvas.
   Pictures follow the slider honestly and never mark the right answer. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Magnetism';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- text that shrinks to fit a width ---- */
  const fit = (ctx, s, x, y, maxW, o) => { let size = o.size || 18; ctx.save(); for (; size > 11; size--) { ctx.font = '800 ' + size + 'px "Nunito", "Noto Sans", sans-serif'; if (ctx.measureText(s).width <= maxW) break; } ctx.restore(); U.text(ctx, s, x, y, Object.assign({}, o, { size })); };

  /* ---- four choices in a column on the right, picture on the left ---- */
  const side = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 96 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 540, y, 390, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    U.text(ctx, 'ABCD'[i], 562, y + 46, { size:22, color: on ? '#fff' : VIO }); fit(ctx, T(o), 596, y + 45, 318, { size:20, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx); side(ctx, opts, p.o); } });

  /* ---- small drawing helpers ---- */
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  // small arrowheads (conventional current) spaced sp along the polyline pts, shifted off px along it
  const chev = (ctx, pts, off, col = '#3a64c8', sp = 34) => { const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push([L, l, pts[i - 1], pts[i]]); L += l; }
    ctx.fillStyle = col; for (let s = ((off % sp) + sp) % sp + 6; s < L - 6; s += sp) { const g = seg.find(q => s <= q[0] + q[1]) || seg[seg.length - 1], f = (s - g[0]) / g[1], a = Math.atan2(g[3][1] - g[2][1], g[3][0] - g[2][0]);
      const x = g[2][0] + (g[3][0] - g[2][0]) * f, y = g[2][1] + (g[3][1] - g[2][1]) * f; ctx.beginPath(); ctx.moveTo(x + 6 * Math.cos(a), y + 6 * Math.sin(a)); ctx.lineTo(x - 5 * Math.cos(a) - 5 * Math.sin(a), y - 5 * Math.sin(a) + 5 * Math.cos(a)); ctx.lineTo(x - 5 * Math.cos(a) + 5 * Math.sin(a), y - 5 * Math.sin(a) - 5 * Math.cos(a)); ctx.closePath(); ctx.fill(); } };
  const arrow = (ctx, x1, y1, x2, y2, col, lw = 3, hd = 12) => { line(ctx, x1, y1, x2, y2, col, lw); const a = Math.atan2(y2 - y1, x2 - x1); ctx.fillStyle = col; ctx.beginPath();
    ctx.moveTo(x2, y2); ctx.lineTo(x2 - hd * Math.cos(a - 0.45), y2 - hd * Math.sin(a - 0.45)); ctx.lineTo(x2 - hd * Math.cos(a + 0.45), y2 - hd * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // a field region: crosses (into the page) or dots (out of the page)
  const field = (ctx, x0, y0, W, Hh, into, gap = 46) => { ctx.fillStyle = 'rgba(123,92,255,.06)'; ctx.fillRect(x0, y0, W, Hh);
    for (let x = x0 + gap / 2; x < x0 + W; x += gap) for (let y = y0 + gap / 2; y < y0 + Hh; y += gap) {
      if (into) { line(ctx, x - 6, y - 6, x + 6, y + 6, '#b9a7f0', 2); line(ctx, x - 6, y + 6, x + 6, y - 6, '#b9a7f0', 2); }
      else { ctx.strokeStyle = '#b9a7f0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.stroke(); dot(ctx, x, y, '#b9a7f0', 2.5); } } };
  // a label on a white pill so it stays readable over the field marks
  const tag = (ctx, s, x, y, col) => { ctx.save(); ctx.font = '800 20px "Nunito", "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore(); ctx.fillStyle = 'rgba(255,255,255,.92)'; U.rr(ctx, x - 8, y - 24, w + 16, 34, 10); ctx.fill(); U.text(ctx, s, x, y, { size:20, color:col }); };
  const proton = (ctx, x, y) => { dot(ctx, x, y, RED, 12); U.text(ctx, '+', x, y + 7, { align:'center', size:20, color:'#fff' }); };
  const stroke = (ctx, col = INK, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; };
  const wire = (ctx, pts, col = INK) => { stroke(ctx, col); ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  // resistor as a zig-zag from (x1, y) to (x2, y)
  const zig = (ctx, x1, x2, y, n = 6, h = 12) => { stroke(ctx); ctx.beginPath(); ctx.moveTo(x1, y); const d = (x2 - x1) / (2 * n);
    for (let i = 0; i < 2 * n; i++) ctx.lineTo(x1 + d * (i + 0.5), y + (i % 2 ? h : -h)); ctx.lineTo(x2, y); ctx.stroke(); };
  // galvanometer: a dial with a needle at full scale
  const meter = (ctx, cx, cy, R = 46) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill(); stroke(ctx, INK, 3); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
    stroke(ctx, SOFT, 2); ctx.beginPath(); ctx.arc(cx, cy + 10, R - 14, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke();
    line(ctx, cx, cy + 10, cx + (R - 16) * Math.cos(Math.PI * 1.75), cy + 10 + (R - 16) * Math.sin(Math.PI * 1.75), RED, 3); dot(ctx, cx, cy + 10, INK, 4);
    U.text(ctx, 'G', cx, cy + 34, { align:'center', size:18, color:INK }); };

  /* ---- round pictures ---- */
  // 1: proton crossing a field into the page; the force arrow grows with the slider (× 10⁻¹³ N)
  const forcePic = (ctx, v) => { field(ctx, 50, 100, 600, 380, true); const x = 260, y = 340;
    arrow(ctx, x, y, x + 170, y, BLU, 4); U.text(ctx, 'v = 5 × 10⁶ m/s', x + 30, y + 40, { size:18, color:BLU });
    if (v > 0) { arrow(ctx, x, y, x, y - v * 22, ORG, 5, 14); U.text(ctx, 'F = ' + fmt(v) + ' × 10⁻¹³ N', x + 18, y - v * 11, { size:18, color:ORG }); }
    if (now() > 0) { const u = (now() / 5) % 1, sA = -200 + 360 * u, Rr = 2400 / Math.max(v, 0.05), px = x + Rr * Math.sin(sA / Rr), py = y - Rr * (1 - Math.cos(sA / Rr));
      if (px > 60 && px < 640 && py > 110 && py < 470) { ctx.save(); ctx.globalAlpha = 0.45 * Math.min(1, u * 6, (1 - u) * 6); proton(ctx, px, py); ctx.restore(); } }
    proton(ctx, x, y); tag(ctx, '⊗ B = 0.5 T', 70, 458, VIO);
    U.text(ctx, 'F = qvB', 810, 260, { align:'center', size:24, color:VIO }); U.text(ctx, 'q = 1.6 × 10⁻¹⁹ C', 810, 296, { align:'center', size:17, color:SOFT }); };
  // 2: proton enters at the bottom and bends on a circle of the slider's radius (cm)
  const radiusPic = (ctx, v) => { const x0 = 50, y0 = 100, W = 600, Hh = 380, s = 8, ex = 230, ey = 450, R = v * s; field(ctx, x0, y0, W, Hh, true);
    line(ctx, 0, ey, ex, ey, BLU, 3); arrow(ctx, 90, ey, 140, ey, BLU, 3);
    if (R > 0) { ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, W, Hh); ctx.clip(); ctx.setLineDash([8, 6]); stroke(ctx, ORG, 3); ctx.beginPath(); ctx.arc(ex, ey - R, R, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      dot(ctx, ex, ey - R, ORG, 5); line(ctx, ex, ey - R, ex + R * Math.cos(-0.6), ey - R + R * Math.sin(-0.6), ORG, 2); ctx.restore();
      U.text(ctx, 'r', ex + R * 0.5 * Math.cos(-0.6) + 8, ey - R + R * 0.5 * Math.sin(-0.6) - 6, { size:20, color:ORG }); }
    if (now() > 0 && R <= 0) { const u = (now() / 3) % 1; ctx.save(); ctx.globalAlpha = 0.55 * Math.min(1, u * 6, (1 - u) * 6); proton(ctx, 20 + (ex - 20) * u, ey); ctx.restore(); }
    if (R > 0 && now() > 0) { const ph = now() * Math.PI * 2 / 4, px = ex + R * Math.sin(ph), py = ey - R + R * Math.cos(ph);
      if (px > x0 && px < x0 + W && py > y0 && py < y0 + Hh) { ctx.save(); ctx.globalAlpha = 0.55; proton(ctx, px, py); ctx.restore(); } }
    proton(ctx, ex, ey); tag(ctx, '⊗ B = 0.5 T', 490, 458, VIO);
    U.text(ctx, 'r = mv ÷ qB', 810, 260, { align:'center', size:24, color:VIO }); U.text(ctx, 'mv = 8 × 10⁻²¹ kg·m/s', 810, 296, { align:'center', size:16, color:SOFT });
    U.text(ctx, 'q = 1.6 × 10⁻¹⁹ C', 810, 322, { align:'center', size:16, color:SOFT }); };
  // 3: the two dees of a cyclotron, field out of the page, a proton spiralling outward
  const deesPic = ctx => { const cx = 270, cy = 280, R = 170, g = 14;
    field(ctx, 70, 96, 400, 368, false, 50);
    [[-1, Math.PI / 2, Math.PI * 1.5], [1, -Math.PI / 2, Math.PI / 2]].forEach(([k, a0, a1]) => { const x = cx + k * g; ctx.fillStyle = 'rgba(160,170,190,.35)'; ctx.beginPath(); ctx.arc(x, cy, R, a0, a1); ctx.closePath(); ctx.fill();
      const w = k * Math.sin(now() * Math.PI / 2); ctx.fillStyle = w > 0 ? 'rgba(232,87,79,' + (0.16 * w) + ')' : 'rgba(79,127,232,' + (-0.16 * w) + ')'; ctx.fill(); stroke(ctx, '#5b6478', 4); ctx.stroke(); });
    stroke(ctx, RED, 3); ctx.beginPath(); let r = 14; for (let i = 0; i < 9; i++) { const k = i % 2 ? -1 : 1, x = cx + k * g; ctx.arc(x, cy, r, k > 0 ? -Math.PI / 2 : Math.PI / 2, k > 0 ? Math.PI / 2 : Math.PI * 1.5); r += 16; } ctx.stroke();
    proton(ctx, cx + g, cy + r - 16);
    line(ctx, cx - g, cy + R, cx - g, cy + R + 26, INK, 3); line(ctx, cx + g, cy + R, cx + g, cy + R + 26, INK, 3); wire(ctx, [[cx - g, cy + R + 26], [cx - 40, cy + R + 26]]); wire(ctx, [[cx + g, cy + R + 26], [cx + 40, cy + R + 26]]);
    const ax = cx, ay = cy + R + 50; stroke(ctx, INK, 3); ctx.beginPath(); ctx.arc(ax, ay, 18, 0, 7); ctx.stroke(); wire(ctx, [[cx - 40, cy + R + 26], [cx - 40, ay], [ax - 18, ay]]); wire(ctx, [[cx + 40, cy + R + 26], [cx + 40, ay], [ax + 18, ay]]);
    U.text(ctx, '~', ax, ay + 8, { align:'center', size:24, color:INK }); tag(ctx, '⊙ B', 82, 486, VIO); };
  // 4: two long parallel wires with opposite currents, 5 cm apart
  const wiresPic = ctx => { const xa = 170, xb = 370, yt = 110, yb = 450;
    line(ctx, xa, yt, xa, yb, '#c07a2c', 8); line(ctx, xb, yt, xb, yb, '#c07a2c', 8);
    arrow(ctx, xa - 30, 330, xa - 30, 230, BLU, 4, 14); arrow(ctx, xb + 30, 230, xb + 30, 330, BLU, 4, 14);
    U.text(ctx, '10 A', xa - 40, 210, { align:'right', size:22, color:BLU }); U.text(ctx, '20 A', xb + 40, 360, { size:22, color:BLU });
    U.text(ctx, 'I₁', xa - 40, 360, { align:'right', size:20, color:INK }); U.text(ctx, 'I₂', xb + 40, 210, { size:20, color:INK });
    const y = 480; line(ctx, xa, y - 10, xa, y + 10, SOFT, 2); line(ctx, xb, y - 10, xb, y + 10, SOFT, 2); arrow(ctx, (xa + xb) / 2, y, xa + 2, y, SOFT, 2, 9); arrow(ctx, (xa + xb) / 2, y, xb - 2, y, SOFT, 2, 9);
    U.text(ctx, 'd = 5 cm', (xa + xb) / 2, y - 12, { align:'center', size:20, color:ORG });
    chev(ctx, [[xa, yb], [xa, yt]], now() * 22, '#fff4dc'); chev(ctx, [[xb, yt], [xb, yb]], now() * 44, '#fff4dc');
    U.text(ctx, 'F ÷ L = 2 × 10⁻⁷ I₁I₂ ÷ d', 270, 92, { align:'center', size:18, color:VIO }); };
  // 5: galvanometer with a shunt in parallel; the shunt's label and size follow the slider (Ω)
  const shuntPic = (ctx, v) => { const xl = 130, xr = 580, yt = 220, yb = 380, cx = (xl + xr) / 2;
    wire(ctx, [[20, 300], [xl, 300]]); wire(ctx, [[xr, 300], [640, 300]]); dot(ctx, xl, 300, INK, 6); dot(ctx, xr, 300, INK, 6); wire(ctx, [[xl, yt], [xl, yb]]); wire(ctx, [[xr, yt], [xr, yb]]);
    wire(ctx, [[xl, yt], [cx - 46, yt]]); wire(ctx, [[cx + 46, yt], [xr, yt]]); meter(ctx, cx, yt);
    U.text(ctx, 'G = 98 Ω', cx + 60, yt - 34, { size:18, color:INK }); U.text(ctx, 'Ig = 2 mA', xl + 20, yt - 14, { size:16, color:BLU });
    const len = 40 + v * 18; wire(ctx, [[xl, yb], [cx - len / 2, yb]]); wire(ctx, [[cx + len / 2, yb], [xr, yb]]); zig(ctx, cx - len / 2, cx + len / 2, yb, Math.max(3, Math.round(len / 22)));
    U.text(ctx, 'S = ' + fmt(v) + ' Ω', cx, yb + 46, { align:'center', size:20, color:ORG }); U.text(ctx, 'I − Ig', xl + 20, yb - 20, { size:16, color:BLU });
    arrow(ctx, 40, 300, 90, 300, BLU, 3); U.text(ctx, 'I = 100 mA', 14, 284, { size:16, color:BLU });
    { const o = now() * 50; chev(ctx, [[96, 300], [xl, 300]], o); chev(ctx, [[xr, 300], [640, 300]], o); chev(ctx, [[xl, 300], [xl, yb], [cx - len / 2, yb]], o * 0.98); chev(ctx, [[cx + len / 2, yb], [xr, yb], [xr, 300]], o * 0.98);
      chev(ctx, [[xl, 300], [xl, yt], [cx - 46, yt]], o * 0.02); chev(ctx, [[cx + 46, yt], [xr, yt], [xr, 300]], o * 0.02); }
    U.text(ctx, 'S = Ig G ÷ (I − Ig)', 810, 280, { align:'center', size:20, color:VIO }); };
  // 6: galvanometer with a resistor in series; the resistor's length follows the slider (Ω)
  const seriesPic = (ctx, v) => { const y = 300, mx = 170, x0 = 40, x1 = 640, len = 30 + v / 10000 * 340, rs = 250;
    dot(ctx, x0, y, INK, 7); dot(ctx, x1, y, INK, 7); wire(ctx, [[x0, y], [mx - 46, y]]); meter(ctx, mx, y); wire(ctx, [[mx + 46, y], [rs, y]]);
    zig(ctx, rs, rs + len, y, Math.max(3, Math.round(len / 24))); wire(ctx, [[rs + len, y], [x1, y]]);
    { const o = now() * 40; chev(ctx, [[x0, y], [mx - 46, y]], o); chev(ctx, [[mx + 46, y], [rs, y]], o); chev(ctx, [[rs + len, y], [x1, y]], o); }
    U.text(ctx, 'G = 50 Ω', mx, y - 66, { align:'center', size:18, color:INK }); U.text(ctx, 'Ig = 2 mA', mx, y + 80, { align:'center', size:16, color:BLU });
    U.text(ctx, 'R = ' + fmt(v) + ' Ω', rs + len / 2, y - 34, { align:'center', size:20, color:ORG });
    line(ctx, x0, y + 120, x1, y + 120, SOFT, 2); line(ctx, x0, y + 108, x0, y + 132, SOFT, 2); line(ctx, x1, y + 108, x1, y + 132, SOFT, 2);
    U.text(ctx, 'V = 10 V', (x0 + x1) / 2, y + 150, { align:'center', size:20, color:INK });
    U.text(ctx, 'R = V ÷ Ig − G', 810, 260, { align:'center', size:20, color:VIO }); };

  /* ================= H47 · Moving charges and magnetism ================= */
  G('elec')('H47', 'hscyclo', '🌀', 'Particle Accelerator', 'Moving Charges in Magnetic Fields',
    'A charge q moving with speed v at right angles to a field B feels a <b>magnetic force F = qvB</b>, always perpendicular to its velocity. The force changes the direction but never the speed, so the charge moves on a <b>circle of radius r = mv ÷ qB</b>. The time for one turn, T = 2πm ÷ qB, does not depend on speed: this is why a <b>cyclotron</b> can use one fixed frequency f = qB ÷ 2πm. Two parallel currents push or pull each other with <b>F ÷ L = 2 × 10⁻⁷ I₁I₂ ÷ d</b> (same direction attract, opposite repel). A galvanometer becomes an <b>ammeter</b> with a small shunt in parallel, and a <b>voltmeter</b> with a large resistance in series.',
    'F = qvB sin θ      r = mv ÷ qB      T = 2πm ÷ qB      f = qB ÷ 2πm      F ÷ L = 2 × 10⁻⁷ I₁I₂ ÷ d      shunt: S = Ig G ÷ (I − Ig)      series: R = V ÷ Ig − G',
    'Multiply the powers of ten carefully and change cm to m and mA to A first. For a meter, ask what current flows through the coil at full scale: for an ammeter the rest goes through the shunt, for a voltmeter the whole current flows through the coil and the series resistor.',
    'Hold a strong magnet near an old CRT television or monitor screen (never a modern flat screen), only with an adult\'s permission, and watch the picture bend: the moving electrons are pushed sideways by the magnetic force.',
    [ pic('Magnetic push', 'A proton (q = 1.6 × 10⁻¹⁹ C) enters the accelerator\'s <b>0.5 T</b> magnetic field at <b>5 × 10⁶ m/s</b>, moving at right angles to the field. What <b>magnetic force</b> acts on it?', 4, [0, 10, 0.5, 'force (× 10⁻¹³ N)'],
        'F = qvB = 1.6 × 10⁻¹⁹ × 5 × 10⁶ × 0.5 = 4 × 10⁻¹³ N. The force is at right angles to the velocity, so it bends the path but never changes the speed.', forcePic),
      pic('Circle size', 'In a <b>0.5 T</b> field, a proton (q = 1.6 × 10⁻¹⁹ C) has momentum <b>mv = 8 × 10⁻²¹ kg·m/s</b>. What is the <b>radius</b> of its circular path?', 10, [0, 30, 1, 'radius r (cm)'],
        'r = mv ÷ (qB) = 8 × 10⁻²¹ ÷ (1.6 × 10⁻¹⁹ × 0.5) = 8 × 10⁻²¹ ÷ (8 × 10⁻²⁰) = 0.1 m = 10 cm. A proton with twice the momentum would move on a circle twice as big.', radiusPic),
      chp('In step with the dees', 'In a cyclotron a proton circles inside the two dees, and the voltage across the gap flips every half-turn. When the proton\'s <b>speed doubles</b>, what happens to the <b>time for one turn</b>?', ['It doubles', 'It halves', 'It stays the same', 'It becomes four times longer'], 3,
        'r = mv ÷ (qB) doubles, so the path 2πr doubles, but the speed doubles too: T = 2πr ÷ v = 2πm ÷ (qB), which does not depend on v. That is why one fixed frequency f = qB ÷ (2πm) keeps the proton in step.', deesPic),
      chp('Cables in the hall', 'Two long parallel cables in the accelerator hall are <b>5 cm</b> apart. One carries <b>10 A</b> upward and the other <b>20 A</b> downward. What happens to them, and how big is the force on each metre?', ['attract, 8 × 10⁻⁴ N/m', 'repel, 8 × 10⁻⁴ N/m', 'repel, 8 × 10⁻⁶ N/m', 'attract, 4 × 10⁻⁵ N/m'], 2,
        'F ÷ L = 2 × 10⁻⁷ × I₁I₂ ÷ d = 2 × 10⁻⁷ × 10 × 20 ÷ 0.05 = 8 × 10⁻⁴ N/m. Currents in opposite directions repel; currents in the same direction attract.', wiresPic),
      pic('Make an ammeter', 'A galvanometer has resistance <b>G = 98 Ω</b> and reads full scale at <b>Ig = 2 mA</b>. What <b>shunt</b> resistance turns it into an ammeter that reads up to <b>100 mA</b>?', 2, [0, 10, 0.5, 'shunt S (Ω)'],
        'At full scale 2 mA flows through the coil, so 100 − 2 = 98 mA must go through the shunt. They share the same voltage: 0.002 × 98 = 0.098 × S, so S = 0.196 ÷ 0.098 = 2 Ω, a small resistance in parallel.', shuntPic),
      pic('Make a voltmeter', 'A galvanometer with <b>G = 50 Ω</b> reads full scale at <b>Ig = 2 mA</b>. What <b>series resistance</b> turns it into a voltmeter that reads up to <b>10 V</b>?', 4950, [0, 10000, 50, 'series R (Ω)'],
        'At full scale 2 mA flows with 10 V across the whole meter, so the total resistance is 10 ÷ 0.002 = 5000 Ω. The coil already gives 50 Ω, so R = 5000 − 50 = 4950 Ω, a large resistance in series.', seriesPic) ]);
})();
