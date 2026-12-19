/* ================= HIGH SCHOOL · Modern physics · Qubits & information (syllabus topic H93) =================
   Classical and quantum information, kept conceptual: bits for N messages, the 2ⁿ amplitudes of n qubits,
   measurement probability |α|², an entangled Bell pair, Shannon capacity, a repetition code, quantum key
   distribution and the known inclusions P ⊆ NP ⊆ PSPACE.
   Motion: Bloch-sphere arrows precessing, a measurement "collapse" with fixed demo outcomes, bits streaming
   through a noisy channel with a fixed pattern of flips, entangled pairs flying apart, photons in a fibre and a
   search tree being explored. Nothing in the motion depends on whether the student's value is right. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Modern Physics · Quantum Information';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const WIRE = '#8a8fa8', DARK = '#4a4f63', PALE = '#ece8fb';
  const fr = x => x - Math.floor(x);
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.5);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // a word that shrinks to fit maxW
  const fit = (ctx, s, x, y, maxW, col = DARK, size = 16, align = 'center') => { ctx.save(); for (; size > 10; size--) { ctx.font = FONT(size); if (ctx.measureText(s).width <= maxW) break; } ctx.restore(); txt(ctx, s, x, y, col, size, align); };
  // a bit drawn as a small disc with its digit
  const bit = (ctx, x, y, b, col = BLU, r = 11) => { circ(ctx, x, y, r, '#fff', col, 2.5); txt(ctx, String(b), x, y + 5.5, col, 15, 'center'); };
  // fixed pseudo-random numbers (no Math.random in a draw)
  const seed = n => fr(Math.sin(n * 127.1 + 311.7) * 43758.5453);
  const NOISE = Array.from({ length:64 }, (_, i) => seed(i + 1) * 2 - 1);
  // a jagged noise band between x0 and x1 around y, sliding slowly along
  const noise = (ctx, x0, x1, y, amp, col = 'rgba(217,71,63,.55)') => { const t = now(); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.beginPath();
    for (let x = x0, k = 0; x <= x1; x += 6, k++) { const j = Math.floor(k + t * 5), f = fr(k + t * 5), a = NOISE[((j % 64) + 64) % 64], b = NOISE[(((j + 1) % 64) + 64) % 64], yy = y + amp * (a + (b - a) * f); k ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); }
    ctx.stroke(); };

  /* ---- a Bloch sphere: the arrow points at polar angle th (from |0⟩ at the top) and azimuth ph ---- */
  const bloch = (ctx, cx, cy, R, th, ph, o = {}) => { const k = 0.28, lw = o.small ? 1.5 : 2;
    circ(ctx, cx, cy, R, o.fill || 'rgba(123,92,255,.06)', '#9b8fd0', lw);
    ctx.strokeStyle = '#b9b0e0'; ctx.lineWidth = lw; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.ellipse(cx, cy, R, R * k, 0, Math.PI, TAU); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.ellipse(cx, cy, R, R * k, 0, 0, Math.PI); ctx.stroke();
    ctx.setLineDash([3, 4]); line(ctx, cx, cy - R, cx, cy + R, '#b9b0e0', lw); ctx.setLineDash([]);
    if (!o.small) { txt(ctx, '|0⟩', cx, cy - R - 10, DARK, 18, 'center'); txt(ctx, '|1⟩', cx, cy + R + 34, DARK, 18, 'center'); }
    const s = Math.sin(th), c = Math.cos(th);
    if (!o.small && s > 0.05) { ctx.strokeStyle = 'rgba(227,119,44,.35)'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.ellipse(cx, cy - R * c, R * s, R * k * s, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]); }
    const X = cx + R * s * Math.cos(ph), Y = cy - R * c + R * k * s * Math.sin(ph);
    arrow(ctx, cx, cy, X, Y, o.col || ORG, o.small ? 2.5 : 4); dot(ctx, cx, cy, DARK, o.small ? 2 : 4); return [X, Y]; };

  /* ---- choice rounds: picture on the left, four boxes on the right; long options shrink or wrap to two lines ---- */
  const optText = (ctx, s, x, y, maxW, col) => { ctx.save(); let size = 20;
    for (; size >= 17; size--) { ctx.font = FONT(size); if (ctx.measureText(s).width <= maxW) { ctx.restore(); txt(ctx, s, x, y + 45, col, size); return; } }
    const ws = s.split(' '); let rows = [s, ''];
    for (size = 18; size >= 11; size--) { ctx.font = FONT(size); let a = '', i = 0;
      for (; i < ws.length; i++) { const c = a ? a + ' ' + ws[i] : ws[i]; if (a && ctx.measureText(c).width > maxW) break; a = c; }
      const b = ws.slice(i).join(' '); rows = [a, b]; if (ctx.measureText(a).width <= maxW && ctx.measureText(b).width <= maxW) break; }
    ctx.restore(); const g = size + 4; txt(ctx, rows[0], x, y + 37 - g / 2 + size / 2.6, col, size); txt(ctx, rows[1], x, y + 37 + g / 2 + size / 2.6, col, size); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK; txt(ctx, 'ABCD'[i], 542, y + 45, col, 20); optText(ctx, T(o), 574, y, 340, col); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: 64 message cards; one is picked at a time (fixed order) and its bits stream to the receiver; the slider sets the register length
  const PICKS = [19, 42, 7, 55, 30, 12, 61, 3], BITS = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 0, 1];
  const r1 = (ctx, v) => { const t = now(), pick = PICKS[Math.floor(t / 2.5) % PICKS.length];
    for (let i = 0; i < 64; i++) { const x = 44 + (i % 8) * 32, y = 130 + Math.floor(i / 8) * 30, on = i === pick;
      ctx.fillStyle = on ? '#ffe2c7' : '#fff'; U.rr(ctx, x, y, 26, 22, 4); ctx.fill(); ctx.strokeStyle = on ? ORG : '#a9a3c9'; ctx.lineWidth = on ? 2.5 : 1.5; ctx.stroke();
      line(ctx, x + 2, y + 3, x + 13, y + 12, on ? ORG : '#c3bedc', 1.2); line(ctx, x + 24, y + 3, x + 13, y + 12, on ? ORG : '#c3bedc', 1.2); }
    txt(ctx, 'N = 64', 170, 395, VIO, 19, 'center');
    // the wire and the receiver
    line(ctx, 306, 250, 640, 250, WIRE, 4); ctx.fillStyle = '#e8ebf3'; U.rr(ctx, 640, 222, 44, 56, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    circ(ctx, 662, 238, 6, '#c9cfdc', DARK, 1.5); line(ctx, 650, 262, 674, 262, DARK, 2);
    const sp = 34, off = fr(t / 3) * sp; for (let k = 0; k < 10; k++) { const x = 316 + k * sp + off; if (x > 626) continue; bit(ctx, x, 250, BITS[(k - Math.floor(t / 3) % 14 + 140) % 14], BLU, 11); }
    // the register: v bit cells
    const n = Math.max(0, Math.min(12, Math.round(v)));
    for (let k = 0; k < 12; k++) { const x = 44 + k * 46, y = 428, on = k < n; ctx.fillStyle = on ? PALE : 'rgba(255,255,255,.4)'; U.rr(ctx, x, y, 40, 40, 8); ctx.fill();
      ctx.strokeStyle = on ? VIO : '#d6d2ea'; ctx.lineWidth = on ? 2.5 : 1.2; ctx.setLineDash(on ? [] : [4, 4]); ctx.stroke(); ctx.setLineDash([]);
      if (on) txt(ctx, String(BITS[(k * 5 + 3) % 14]), x + 20, y + 27, VIO, 20, 'center'); } };

  // R2: ten qubits, each a small precessing Bloch sphere; below, the memory: one cell per 32 amplitudes, each amplitude a turning phasor
  const r2 = (ctx, v) => { const t = now();
    for (let i = 0; i < 10; i++) bloch(ctx, 62 + i * 62, 168, 24, 0.5 + 2.1 * seed(i + 7), t * (0.6 + 0.25 * seed(i + 20)) + i, { small:true });
    const n = Math.max(0, Math.min(128, Math.round(v / 32)));
    for (let k = 0; k < 128; k++) { const x = 40 + (k % 16) * 38, y = 224 + Math.floor(k / 16) * 28, on = k < n;
      ctx.fillStyle = on ? PALE : 'rgba(255,255,255,.45)'; ctx.fillRect(x, y, 34, 24); ctx.strokeStyle = on ? VIO : '#dcd8ee'; ctx.lineWidth = 1; ctx.strokeRect(x, y, 34, 24);
      if (on) { const a = t * 0.8 + seed(k) * TAU, L = 6 + 4 * seed(k + 300); line(ctx, x + 17, y + 12, x + 17 + L * Math.cos(a), y + 12 - L * Math.sin(a), VIO, 2); dot(ctx, x + 17, y + 12, VIO, 1.6); } }
    ctx.fillStyle = PALE; ctx.fillRect(40, 462, 34, 24); ctx.strokeStyle = VIO; ctx.lineWidth = 1; ctx.strokeRect(40, 462, 34, 24); txt(ctx, '= 32', 82, 481, VIO, 17); };

  // R3: the qubit 0.6|0⟩ + 0.8|1⟩ precessing on its Bloch sphere; every 6 s a demo measurement collapses it (fixed outcomes 0, 1, 0, 1 …)
  const TH3 = 2 * Math.acos(0.6);
  const r3 = (ctx, v) => { const t = now(), cyc = Math.floor(t / 6), q = t - 6 * cyc, out = cyc % 2;
    let th = TH3; const ph = t * 1.1;
    if (q > 4) { const e = Math.min(1, (q - 4) / 0.4), b = q > 5.5 ? Math.min(1, (q - 5.5) / 0.4) : 0, tgt = out ? Math.PI : 0, s = e * (1 - b); th = TH3 + (tgt - TH3) * s * s * (3 - 2 * s); }
    const [X, Y] = bloch(ctx, 190, 300, 125, th, ph);
    if (q > 4.3 && q < 5.6) { const a = Math.min(1, (q - 4.3) / 0.3, (5.6 - q) / 0.3); ctx.save(); ctx.globalAlpha = 0.5 * a; circ(ctx, X, Y, 14, null, ORG, 3); ctx.restore(); }
    // the meter beside the sphere
    ctx.fillStyle = '#e8ebf3'; U.rr(ctx, 350, 380, 90, 60, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    const ma = q > 4.3 && q < 5.6 ? (out ? -0.6 : -2.5) : -1.57; line(ctx, 395, 430, 395 + 30 * Math.cos(ma), 430 + 30 * Math.sin(ma), DARK, 3); dot(ctx, 395, 430, DARK, 4);
    txt(ctx, '0', 362, 405, SOFT, 14, 'center'); txt(ctx, '1', 428, 405, SOFT, 14, 'center');
    txt(ctx, '|ψ⟩ = α|0⟩ + β|1⟩', 340, 230, INK, 19); txt(ctx, 'α = 0.6', 340, 270, VIO, 20); txt(ctx, 'β = 0.8', 340, 305, VIO, 20);
    // bars for P(0) = slider and P(1) = 100 − slider
    const p0 = Math.max(0, Math.min(100, v)), base = 470, sc = 2.2;
    line(ctx, 690, base, 900, base, SOFT, 2); line(ctx, 690, base - 100 * sc, 900, base - 100 * sc, '#d6d2ea', 1);
    ctx.fillStyle = 'rgba(123,92,255,.75)'; ctx.fillRect(722, base - p0 * sc, 56, p0 * sc); ctx.fillStyle = 'rgba(58,100,200,.45)'; ctx.fillRect(812, base - (100 - p0) * sc, 56, (100 - p0) * sc);
    txt(ctx, '|0⟩', 750, base + 24, DARK, 17, 'center'); txt(ctx, '|1⟩', 840, base + 24, DARK, 17, 'center'); txt(ctx, '100 %', 686, base - 100 * sc + 5, SOFT, 13, 'right'); };

  // R4: a source sends entangled pairs to Alice and Bob; the detectors flash a neutral light, no outcomes shown
  const pairs = ctx => { const t = now(), sx = 260, y = 300, Lx = 72, Rx = 448, P = 2.4;
    line(ctx, Lx + 22, y, Rx - 22, y, '#e2def2', 3);
    for (let j = 0; j < 3; j++) { const ph = fr(t / P + j / 3), d = ph * (sx - Lx - 24); if (ph < 0.04) continue;
      const a = sx - d, b = sx + d; ctx.strokeStyle = 'rgba(123,92,255,.45)'; ctx.lineWidth = 2; ctx.beginPath();
      for (let x = a; x <= b; x += 4) { const yy = y - 26 - 6 * Math.sin((x - a) * 0.12 - t * 3); x === a ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke();
      line(ctx, a, y, a, y - 26, 'rgba(123,92,255,.3)', 1.5); line(ctx, b, y, b, y - 26, 'rgba(123,92,255,.3)', 1.5);
      circ(ctx, a, y, 9, VIO, '#fff', 2); circ(ctx, b, y, 9, VIO, '#fff', 2); }
    // source crystal
    ctx.fillStyle = '#d8e9ff'; ctx.beginPath(); ctx.moveTo(sx, y - 26); ctx.lineTo(sx + 22, y); ctx.lineTo(sx, y + 26); ctx.lineTo(sx - 22, y); ctx.closePath(); ctx.fill(); ctx.strokeStyle = BLU; ctx.lineWidth = 2.5; ctx.stroke();
    // detectors: glow softly as each particle arrives (same for both, every pair)
    const g = Math.max(0, 1 - fr(t / P + 1 / 3 + 0.02) * 4);
    [[Lx, 'Alice'], [Rx, 'Bob']].forEach(([x, who]) => { ctx.fillStyle = '#e8ebf3'; U.rr(ctx, x - 28, y - 36, 56, 72, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
      circ(ctx, x, y - 10, 12, 'rgba(244,197,66,' + (0.15 + 0.6 * g).toFixed(2) + ')', DARK, 2); ctx.fillStyle = '#2f3445'; U.rr(ctx, x - 16, y + 10, 32, 16, 4); ctx.fill();
      fit(ctx, T(who), x, y + 62, 110, DARK, 18); });
    txt(ctx, '(|00⟩ + |11⟩)/√2', sx, 200, VIO, 19, 'center');
    ctx.setLineDash([6, 6]); line(ctx, Lx, 420, Rx, 420, '#b9b0e0', 2); ctx.setLineDash([]); arrow(ctx, sx, 420, Lx, 420, '#b9b0e0', 2); arrow(ctx, sx, 420, Rx, 420, '#b9b0e0', 2); };

  // R5: bits stream from a transmitter through a noisy stretch to a receiver; their speed follows the slider; a fixed few come out flipped
  const S5 = [1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1], F5 = new Set([3, 9, 14]);
  const r5 = (ctx, v) => { const t = now(), y = 300, x0 = 90, x1 = 600, nz0 = 260, nz1 = 430;
    // transmitter mast and receiver dish
    line(ctx, 60, y + 120, 60, y - 20, DARK, 4); line(ctx, 40, y + 120, 60, y + 40, DARK, 3); line(ctx, 80, y + 120, 60, y + 40, DARK, 3);
    for (let k = 1; k <= 3; k++) { ctx.strokeStyle = 'rgba(58,100,200,' + (0.6 - k * 0.15) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(60, y - 20, 10 + k * 9 + 4 * fr(t * 0.8), -0.7, 0.7); ctx.stroke(); }
    ctx.fillStyle = '#e8ebf3'; U.rr(ctx, x1 + 8, y - 34, 52, 68, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke(); circ(ctx, x1 + 34, y - 10, 10, '#c9cfdc', DARK, 2); line(ctx, x1 + 18, y + 16, x1 + 50, y + 16, DARK, 2);
    line(ctx, x0, y, x1, y, WIRE, 4);
    ctx.fillStyle = 'rgba(217,71,63,.07)'; ctx.fillRect(nz0, y - 50, nz1 - nz0, 100); noise(ctx, nz0, nz1, y - 38, 10); noise(ctx, nz0, nz1, y + 38, 10, 'rgba(217,71,63,.4)');
    fit(ctx, T('noise'), (nz0 + nz1) / 2, y - 62, 160, RED, 16);
    // the stream: speed rises with the slider (more bits per second)
    const sp = 36, vel = 18 + 14 * Math.max(0, Math.min(10, v)), s = t * vel, base = Math.floor(s / sp), off = s - base * sp;
    for (let k = 0; k < 16; k++) { const x = x0 + 14 + k * sp + off - sp; if (x < x0 + 10 || x > x1 - 12) continue; const id = ((base - k) % 16 + 16) % 16, b = S5[id], fl = F5.has(id) && x > (nz0 + nz1) / 2;
      bit(ctx, x, y, fl ? 1 - b : b, fl ? ORG : BLU, 12); }
    txt(ctx, 'B = 1 MHz', 690, 250, VIO, 20); txt(ctx, 'S/N = 15', 690, 285, VIO, 20); txt(ctx, 'C = B log₂(1 + S/N)', 690, 330, INK, 18); };

  // R6: each bit is sent three times; a few copies get flipped in the noisy stretch (fixed pattern); the vote box turns, output not shown
  const B6 = [1, 0, 1, 1, 0, 0], F6 = [-1, 1, -1, 0, -1, 2];
  const r6 = ctx => { const t = now(), y = 300, xe = 90, xv = 420, nz0 = 200, nz1 = 330, P = 2.2;
    // encoder
    ctx.fillStyle = '#e6efff'; U.rr(ctx, xe - 34, y - 46, 68, 92, 12); ctx.fill(); ctx.strokeStyle = BLU; ctx.lineWidth = 2.5; ctx.stroke(); txt(ctx, '×3', xe, y + 8, BLU, 22, 'center');
    // the incoming single bits
    bit(ctx, 26, y, B6[(Math.floor(t / P) * 2 + 2) % 6], BLU, 12);
    ctx.fillStyle = 'rgba(217,71,63,.07)'; ctx.fillRect(nz0, y - 70, nz1 - nz0, 140); noise(ctx, nz0, nz1, y - 62, 7); noise(ctx, nz0, nz1, y + 62, 7, 'rgba(217,71,63,.4)');
    fit(ctx, T('noise'), (nz0 + nz1) / 2, y - 84, 140, RED, 16);
    line(ctx, xe + 34, y, xv - 40, y, '#e2def2', 3);
    // triples on their way: two in flight at once
    for (let j = 0; j < 2; j++) { const u = t / P + j / 2, ph = fr(u), id = (Math.floor(u) * 2 + j) % 6, x = xe + 46 + ph * (xv - 40 - xe - 46 - 14);
      for (let c = 0; c < 3; c++) { const fl = F6[id] === c && x > (nz0 + nz1) / 2, b = B6[id]; bit(ctx, x, y - 26 + c * 26, fl ? 1 - b : b, fl ? ORG : VIO, 11); } }
    // the vote box with a slowly turning wheel; nothing comes out in the picture
    ctx.fillStyle = '#f1ecff'; U.rr(ctx, xv - 40, y - 56, 80, 112, 12); ctx.fill(); ctx.strokeStyle = VIO; ctx.lineWidth = 2.5; ctx.stroke();
    const a = t * 1.2; circ(ctx, xv, y - 8, 20, '#fff', VIO, 2); for (let k = 0; k < 3; k++) line(ctx, xv, y - 8, xv + 18 * Math.cos(a + k * TAU / 3), y - 8 + 18 * Math.sin(a + k * TAU / 3), VIO, 2.5);
    fit(ctx, T('majority vote'), xv, y + 80, 150, VIO, 16);
    txt(ctx, '1 → 111', 160, 180, BLU, 18, 'center'); txt(ctx, '0 → 000', 300, 180, BLU, 18, 'center'); };

  // R7: Alice sends single photons (fixed sequence of polarisations) along a fibre to Bob; Eve has tapped the fibre
  const POL = [0, 2, 1, 3, 0, 1, 2, 2, 3, 0, 1, 3];
  const r7 = ctx => { const t = now(), y = 280, xa = 70, xb = 450, xe = 260;
    line(ctx, xa + 30, y, xb - 30, y, '#9cc6f0', 6); line(ctx, xa + 30, y, xb - 30, y, '#d8e9ff', 2);
    // Eve's tap: a small splitter block on the fibre and a lead down to her box
    ctx.fillStyle = 'rgba(80,80,100,.25)'; ctx.fillRect(xe - 12, y - 12, 24, 24); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(xe - 12, y - 12, 24, 24); line(ctx, xe - 12, y + 12, xe + 12, y - 12, DARK, 1.5);
    line(ctx, xe, y + 12, xe, 370, '#9cc6f0', 4);
    ctx.fillStyle = '#ece9f2'; U.rr(ctx, xe - 40, 370, 80, 56, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    circ(ctx, xe - 12, 394, 8, '#fff', DARK, 2); circ(ctx, xe + 12, 394, 8, '#fff', DARK, 2); line(ctx, xe - 4, 394, xe + 4, 394, DARK, 2); fit(ctx, T('Eve'), xe, 448, 120, DARK, 18);
    // Alice's source and Bob's detector
    ctx.fillStyle = '#ffe9d6'; U.rr(ctx, xa - 34, y - 36, 64, 72, 10); ctx.fill(); ctx.strokeStyle = ORG; ctx.lineWidth = 2.5; ctx.stroke(); circ(ctx, xa, y, 10, ORG);
    ctx.fillStyle = '#e8ebf3'; U.rr(ctx, xb - 30, y - 36, 64, 72, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.save(); ctx.translate(xb + 2, y); ctx.rotate(Math.PI / 4); ctx.strokeRect(-12, -12, 24, 24); ctx.restore();
    fit(ctx, T('Alice'), xa, y + 62, 110, DARK, 18); fit(ctx, T('Bob'), xb + 2, y + 62, 110, DARK, 18);
    // photons with their polarisation (double-headed arrows)
    const sp = 64, s = t * 40, base = Math.floor(s / sp), off = s - base * sp;
    for (let k = 0; k < 7; k++) { const x = xa + 34 + k * sp + off - sp; if (x < xa + 34 || x > xb - 34) continue; const pa = POL[((base - k) % 12 + 12) % 12] * Math.PI / 4, dx = 13 * Math.cos(pa), dy = 13 * Math.sin(pa);
      circ(ctx, x, y, 8, 'rgba(244,197,66,.85)', '#c99a1a', 1.5); arrow(ctx, x, y, x + dx, y - dy, '#8a5a00', 2); arrow(ctx, x, y, x - dx, y + dy, '#8a5a00', 2); }
  };

  // R8: a search tree being explored branch by branch (finding is slow), with a quick check at one leaf
  const TREE = (() => { const pts = []; const go = (x, y, w, d) => { if (d === 5) { pts.push([x, y]); return; } const c = [[x - w, y + 60], [x + w, y + 60]];
      c.forEach(([cx, cy]) => { pts.push([cx, cy]); go(cx, cy, w / 2, d + 1); pts.push([x, y]); }); };
    pts.push([260, 140]); go(260, 140, 112, 0); return pts; })();
  const r8 = ctx => { const t = now();
    const edge = (x, y, w, d) => { if (d === 5) return; [[x - w, y + 60], [x + w, y + 60]].forEach(([cx, cy]) => { line(ctx, x, y, cx, cy, '#cfc9e6', 2); edge(cx, cy, w / 2, d + 1); }); };
    edge(260, 140, 112, 0);
    const nodes = (x, y, w, d) => { circ(ctx, x, y, d === 5 ? 4 : 6, d === 5 ? '#fff' : PALE, d === 5 ? '#a9a3c9' : VIO, 1.5); if (d < 5) { nodes(x - w, y + 60, w / 2, d + 1); nodes(x + w, y + 60, w / 2, d + 1); } };
    nodes(260, 140, 112, 0);
    // the explorer walks the tree at a steady pace (depth first), leaving a short trail
    const N = TREE.length - 1, u = fr(t / 40) * N, i = Math.floor(u), f = u - i;
    for (let k = Math.max(0, i - 6); k < i; k++) line(ctx, TREE[k][0], TREE[k][1], TREE[k + 1][0], TREE[k + 1][1], 'rgba(227,119,44,' + (0.15 + 0.1 * (k - i + 6)).toFixed(2) + ')', 3.5);
    const [ax, ay] = TREE[i], [bx, by] = TREE[i + 1]; dot(ctx, ax + (bx - ax) * f, ay + (by - ay) * f, ORG, 7);
    // a 3 × 3 puzzle grid in the corner: filling it in is the hard part, checking a filled one is quick
    const gx = 40, gy = 150; for (let k = 0; k <= 3; k++) { line(ctx, gx, gy + k * 22, gx + 66, gy + k * 22, DARK, 1.5); line(ctx, gx + k * 22, gy, gx + k * 22, gy + 66, DARK, 1.5); }
    const sc = (fr(t / 4) * 9) | 0; ctx.fillStyle = 'rgba(58,100,200,.18)'; ctx.fillRect(gx + (sc % 3) * 22 + 1, gy + Math.floor(sc / 3) * 22 + 1, 20, 20);
    [2, 7, 6, 9, 5, 1, 4, 3, 8].forEach((n, k) => txt(ctx, String(n), gx + (k % 3) * 22 + 11, gy + Math.floor(k / 3) * 22 + 16, DARK, 13, 'center')); };

  /* ================= H93 · Qubits & information ================= */
  G('modern')('H93', 'hsqubit', '🧿', 'Qubits & Information', 'Information & Qubits: log₂ N, 2ⁿ Amplitudes, |α|², C = B log₂(1 + S/N)',
    'Information is measured in <b>bits</b>: picking one of N equally likely messages needs <b>log₂ N</b> bits. A <b>qubit</b> can be in a superposition α|0⟩ + β|1⟩; measuring it gives 0 with probability <b>|α|²</b> and 1 with probability |β|², and the state collapses to the result. Describing <b>n qubits</b> in general takes <b>2ⁿ</b> amplitudes, which is why quantum states are hard to simulate. <b>Entangled</b> qubits give matching results even far apart, yet they cannot carry a message faster than light. Every channel has a <b>Shannon capacity</b> C = B log₂(1 + S/N), and <b>error-correcting codes</b> such as the 3-bit repetition code fight noise. In <b>quantum key distribution</b>, an eavesdropper\'s measurements disturb the qubits and show up as errors. In complexity theory it is proved that <b>P ⊆ NP ⊆ PSPACE</b>, but whether P = NP is still open.',
    'bits = log₂ N      n qubits → 2ⁿ amplitudes      P(0) = |α|²,  P(1) = |β|²,  |α|² + |β|² = 1      C = B log₂(1 + S/N)      3-bit repetition code: majority vote fixes 1 flip      P ⊆ NP ⊆ PSPACE',
    'Think in powers of 2: 2⁴ = 16, 2⁶ = 64, 2¹⁰ = 1024. A probability is an amplitude squared. Entangled results match, but each side alone sees random results, so no message is sent.',
    'Play "20 questions" with a friend: each yes/no answer is one bit, so 20 questions can single out one thing from 2²⁰, about a million. Then toss two coins 20 times and count how often they match: ordinary coins agree only about half the time, unlike the results from an entangled pair.',
    [ pic('Bits per message', 'A space probe can send any one of <b>64</b> equally likely messages. How many <b>bits</b> does each message need? Use <b>bits = log₂ N</b>.', 6, [0, 12, 1, 'number of bits'],
        'Each extra bit doubles the number of patterns: 2⁶ = 64, so log₂ 64 = 6 bits. With 5 bits there are only 2⁵ = 32 patterns, too few for 64 messages.', r1),
      pic('Qubit memory', 'A quantum computer has <b>10 qubits</b>. To describe a general state of them on an ordinary computer, you store one <b>amplitude</b> for every pattern of 0s and 1s. How many amplitudes is that?', 1024, [0, 4096, 32, 'number of amplitudes'],
        '10 qubits have 2¹⁰ = 1024 patterns, from 00…0 to 11…1, and a general state needs an amplitude for each: 1024 amplitudes. Each extra qubit doubles the number, so 20 qubits already need about a million.', r2),
      pic('Measure the qubit', 'A qubit is in the state <b>0.6|0⟩ + 0.8|1⟩</b>. You measure it. What is the chance of getting <b>0</b>, in percent?', 36, [0, 100, 1, 'chance of 0 (%)'],
        'The chance is the amplitude squared: 0.6² = 0.36 = 36 % for 0, and 0.8² = 0.64 = 64 % for 1, which add up to 100 %. Answering 60 % forgets to square the amplitude.', r3),
      chp('Entangled pair', 'Alice and Bob share an entangled pair in the Bell state <b>(|00⟩ + |11⟩)/√2</b> and are far apart. Alice measures her qubit and gets <b>0</b>. What follows?', ['Bob gets 0, so Alice can signal faster than light', 'Bob gets 0, but no message travels faster than light', 'Bob still gets 0 or 1 at random, 50/50', 'Bob gets 1, always the opposite result'], 2,
        'In this Bell state the two results always match, so Bob will get 0. But Alice cannot choose her result: on each side alone the results are random, 50/50, so no message is sent. They only see the match when they compare notes by an ordinary signal.', ctx => pairs(ctx)),
      pic('Channel capacity', 'A radio link has a bandwidth <b>B = 1 MHz</b> and a signal-to-noise ratio <b>S/N = 15</b>. Use <b>C = B log₂(1 + S/N)</b> to find the most data it can carry without errors, in Mbit/s.', 4, [0, 10, 0.5, 'capacity (Mbit/s)'],
        '1 + S/N = 1 + 15 = 16, and log₂ 16 = 4 because 2⁴ = 16. C = 1 MHz × 4 = 4 Mbit/s. More noise would lower this limit, and no code can beat it.', r5),
      chp('Repetition code', 'To protect each bit, the sender transmits it <b>three times</b> (1 → 111, 0 → 000) and the receiver takes a <b>majority vote</b>. In each block of 3, how many flipped bits can this code always correct?', ['None: it can only detect errors', '1 flipped bit out of 3', '2 flipped bits out of 3', 'All 3 flipped bits'], 2,
        'With one flip, e.g. 111 → 101, two copies are still right and the vote gives 1. With two flips, 111 → 001, the vote gives 0, which is wrong. So the code corrects 1 flip in 3, at the price of sending 3 times as many bits.', r6),
      chp('Quantum key', 'Alice sends Bob single photons to build a secret key (<b>quantum key distribution</b>). Eve secretly measures some of the photons on the way. How can Alice and Bob find out?', ['The photons arrive later than expected', 'The key comes out longer than planned', 'Her measuring disturbs them: errors appear', 'They cannot: she stays hidden'], 3,
        'Measuring an unknown qubit generally changes it, and an unknown qubit cannot be copied perfectly. So Eve\'s measuring adds errors. When Alice and Bob openly compare a sample of their bits, too many errors show that someone listened, and they throw that key away.', r7),
      chp('Easy to check', '<b>P</b>: problems solvable in polynomial time. <b>NP</b>: problems whose answers can be checked in polynomial time. <b>PSPACE</b>: problems solvable with polynomial memory. Which statement is known to be true?', ['It is proved that PSPACE ⊆ NP ⊆ P', 'It is proved that P ≠ NP', 'P and NP have no problem in common', 'It is proved that P ⊆ NP ⊆ PSPACE'], 4,
        'If you can solve a problem quickly, you can check an answer quickly, so P ⊆ NP. Checking every possible answer one by one, reusing the same memory, needs only polynomial memory, so NP ⊆ PSPACE. Whether P = NP is still unsolved: nobody has proved it either way.', r8) ]);
})();
