/* ================= HIGH SCHOOL · Real world · How MRI works (syllabus topic H75) =================
   The MRI story in four steps: hydrogen nuclei (protons) spin every which way; in the strong field B₀ they precess
   and a small excess along B₀ gives a net magnetisation M; an RF pulse tips M away from B₀; as M relaxes back it sends
   a fading signal to the receiver coil and a computer turns it into an image.
   Eight rounds: order the four steps, Larmor frequency at 0.5 T, field from 85.16 MHz, why hydrogen, the length of a
   90° pulse, T1 recovery after 3·T1, T2 decay after 2·T2, and MRI safety. Placed in Real World → Medicine.
   (The older game "mri" in games-real2.js asks the basic 1.5 T / 3 T Larmor questions; these go further.) */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Medicine · How MRI Works';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, DARK = '#5d6475', SPIN = '#4a5068', FIELD = '#8a8fa8', COPPER = '#c8742c', WAVE = '#3a7bd5', TRACE = '#2f8f6a';
  const clamp = x => Math.max(0, Math.min(1, x)), ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };   // fixed seeded numbers
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(13, L * 0.5);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const frame = (ctx, x, y, w, h) => { ctx.fillStyle = '#f7f8fc'; U.rr(ctx, x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = '#c9cede'; ctx.lineWidth = 2; ctx.stroke(); };
  const data = (ctx, list, x, y, col = VIO, size = 19) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, size));

  /* ---- 3-D vectors: z is along B₀ (up the screen), x to the right, y into the screen (seen from a little above) ---- */
  const P3 = (cx, cy, L, v) => [cx + L * v[0], cy - L * (v[2] * 0.94 + v[1] * 0.34)];
  const dir = (th, ph) => [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)];
  // a proton: a small ball with its spin axis drawn through it; the half pointing into the screen goes behind the ball
  const proton = (ctx, x, y, v, s = 1) => { const [ax, ay] = P3(x, y, 21 * s, v), bx = 2 * x - ax, by = 2 * y - ay, back = v[1] > 0;
    const tip = () => arrow(ctx, x, y, ax, ay, SPIN, 2.5 * s), tail = () => line(ctx, bx, by, x, y, SPIN, 2.5 * s);
    back ? tip() : tail(); circ(ctx, x, y, 8 * s, '#dfe3ec', DARK, 1.5); dot(ctx, x - 2.5 * s, y - 2.5 * s, '#fff', 2.2 * s); back ? tail() : tip(); };
  // with no field: every proton turns slowly its own way
  const randDir = (i, t) => dir(Math.acos(2 * rnd(i) - 1) + 0.45 * Math.sin(t * (0.5 + 0.4 * rnd(i + 50)) + 6 * rnd(i + 9)),
    TAU * rnd(i + 20) + t * (0.5 + 0.5 * rnd(i + 30)) * (rnd(i + 40) < 0.5 ? -1 : 1));
  // in B₀: every proton precesses about B₀ at the same rate w; "down" ones point against B₀ (only slightly fewer of them)
  const DOWN = [1, 4, 6, 10, 11];
  const precDir = (i, t, w) => { const th = 0.6 + 0.08 * Math.sin(t * 0.9 + i), dn = DOWN.includes(i); return dir(dn ? Math.PI - th : th, TAU * rnd(i + 70) - t * w); };
  const cone = (ctx, cx, cy, L, th, col = '#b7bccb') => { const c = P3(cx, cy, L, [0, 0, Math.cos(th)]); ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = col; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(c[0], c[1], L * Math.sin(th), L * Math.sin(th) * 0.34, 0, 0, TAU); ctx.stroke(); ctx.restore(); };
  const B0 = (ctx, x, y0, y1, lw = 5) => { arrow(ctx, x, y0, x, y1, FIELD, lw); txt(ctx, 'B₀', x + 10, y1 + 14, FIELD, 17); };
  // a coil seen from the side (copper loops); used as the RF transmitter and as the receiver coil
  const coil = (ctx, x, y, h, n = 4) => { for (let k = 0; k < n; k++) { ctx.strokeStyle = COPPER; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x + k * 9, y, 6, h / 2, 0, 0, TAU); ctx.stroke(); }
    line(ctx, x, y + h / 2, x, y + h / 2 + 14, COPPER, 2.5); line(ctx, x + (n - 1) * 9, y + h / 2, x + (n - 1) * 9, y + h / 2 + 14, COPPER, 2.5); };
  // radio waves leaving (x0, y0) towards (x1, y1): arcs that grow and fade; a = strength 0…1
  const waves = (ctx, x0, y0, x1, y1, a = 1) => { if (a < 0.02) return; const t = now(), ang = Math.atan2(y1 - y0, x1 - x0), D = Math.hypot(x1 - x0, y1 - y0) - 8;
    for (let k = 0; k < 4; k++) { const d = (t * 45 + k * D / 4) % D, al = a * (0.15 + 0.7 * (1 - d / D)); ctx.strokeStyle = 'rgba(58,123,213,' + al.toFixed(2) + ')'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(x0, y0, Math.max(4, d), ang - 0.45, ang + 0.45); ctx.stroke(); } };
  // relaxation after a 90° pulse at fraction u (0…1) of the way back: Mz recovers, the transverse part dies away, and M precesses
  const relaxV = u => { const mz = 1 - Math.exp(-3 * u), mxy = Math.exp(-5 * u), ph = -u * 26; return [mxy * Math.cos(ph), mxy * Math.sin(ph), mz]; };
  const relax = (ctx, cx, cy, L, u, col = VIO) => { ctx.strokeStyle = 'rgba(123,92,255,.35)'; ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i <= 70; i++) { const p = P3(cx, cy, L, relaxV(u * i / 70)); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke();
    const p = P3(cx, cy, L, relaxV(u)); arrow(ctx, cx, cy, p[0], p[1], col, 4); return relaxV(u); };
  // a signal trace: a decaying oscillation drawn up to fraction u of its width
  const trace = (ctx, x, y, w, h, u, amp) => { line(ctx, x, y, x + w, y, '#c9cede', 1.5); ctx.strokeStyle = TRACE; ctx.lineWidth = 2.5; ctx.beginPath();
    const n = Math.max(1, Math.round(120 * u)); for (let i = 0; i <= n; i++) { const q = u * i / n, yy = y - h * amp(q) * Math.cos(q * 60); i ? ctx.lineTo(x + w * q, yy) : ctx.moveTo(x, yy); } ctx.stroke(); };

  /* ---- the four steps, each in its own panel (used together in round 1) ---- */
  // no field: protons point every which way
  const stepRandom = (ctx, x, y, w, h) => { const t = now(); for (let i = 0; i < 6; i++) proton(ctx, x + w * (0.2 + 0.3 * (i % 3)) + 6 * Math.sin(t * 0.7 + i), y + h * (0.34 + 0.4 * Math.floor(i / 3)) + 5 * Math.cos(t * 0.6 + i * 2), randDir(i + 3, t), 0.85); };
  // in B₀: precession on cones, slightly more along B₀, and the small net magnetisation
  const stepAlign = (ctx, x, y, w, h) => { const t = now(); B0(ctx, x + 20, y + h - 18, y + 30, 4);
    [0, 1, 2, 3, 4, 5].forEach((i, k) => proton(ctx, x + w * (0.27 + 0.22 * (k % 3)), y + h * (0.33 + 0.42 * Math.floor(k / 3)), precDir([0, 1, 2, 3, 5, 4][k], t, 1.6), 0.85));
    arrow(ctx, x + w - 22, y + h * 0.62, x + w - 22, y + h * 0.42, VIO, 4); txt(ctx, 'M', x + w - 16, y + h * 0.72, VIO, 15); };
  // the RF pulse arrives from the transmitter coil and tips M away from B₀
  const tipState = t => { const u = ((t + 2) % 5) / 5, a = u < 0.6 ? (Math.PI / 2) * ease(u / 0.6) : u < 0.8 ? Math.PI / 2 : (Math.PI / 2) * (1 - ease((u - 0.8) / 0.2)); return { u, a, rf:Math.sin(Math.PI * Math.min(1, u / 0.6)) }; };
  const stepTip = (ctx, x, y, w, h) => { const t = now(), s = tipState(t), cx = x + w * 0.62, cy = y + h * 0.62, L = h * 0.42; B0(ctx, x + 20, y + h - 18, y + 30, 4);
    coil(ctx, x + 40, cy - 10, 44, 3); ctx.strokeStyle = 'rgba(58,123,213,' + (0.2 + 0.8 * s.rf).toFixed(2) + ')'; ctx.lineWidth = 2.5; ctx.beginPath();
    for (let xx = x + 70; xx <= cx - 18; xx += 3) { const yy = cy - 10 - 12 * s.rf * Math.sin((xx - x) * 0.16 - t * 7); xx === x + 70 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); } ctx.stroke();
    cone(ctx, cx, cy, L, Math.max(0.05, s.a)); const p = P3(cx, cy, L, dir(s.a, -t * 2.2)); arrow(ctx, cx, cy, p[0], p[1], VIO, 4); };
  // relaxation: M spirals back to B₀, the receiver coil picks up a fading signal
  const relaxU = t => ((t + 2.5) % 6) / 6;
  const stepRelax = (ctx, x, y, w, h) => { const u = relaxU(now()), cx = x + w * 0.4, cy = y + h * 0.64, L = h * 0.36; B0(ctx, x + 20, y + h - 18, y + 30, 4);
    const m = relax(ctx, cx, cy, L, u), a = Math.hypot(m[0], m[1]); coil(ctx, x + w - 44, y + h * 0.35, 40, 3); waves(ctx, cx + 22, cy - 30, x + w - 46, y + h * 0.35, a);
    trace(ctx, x + w * 0.5, y + h - 26, w * 0.44, 18, u, q => Math.exp(-5 * q)); };
  const PANELS = [['P', stepTip], ['Q', stepRandom], ['R', stepRelax], ['S', stepAlign]];

  // chp: a four-way choice with the picture on the left and narrower option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  // a bar gauge 0–100 % for the relaxation rounds: the bar shows the slider value, the dashed line is the full value
  const gauge = (ctx, x, y0, y1, v, top) => { const H = y0 - y1; ctx.fillStyle = '#fff'; U.rr(ctx, x, y1, 70, H, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    const f = clamp(v / 100); ctx.fillStyle = 'rgba(123,92,255,.35)'; ctx.fillRect(x + 3, y0 - f * H, 64, f * H - 2);
    [0, 25, 50, 75, 100].forEach(p => { const yy = y0 - p / 100 * H; line(ctx, x - 8, yy, x, yy, DARK, 2); txt(ctx, p + ' %', x - 12, yy + 5, SOFT, 14, 'right'); });
    ctx.setLineDash([6, 5]); line(ctx, x - 4, y1, x + 84, y1, VIO, 2); ctx.setLineDash([]); txt(ctx, top, x + 35, y0 + 26, SOFT, 16, 'center'); };

  /* ---- round pictures ---- */
  // R1: the four steps, mixed up in panels P, Q, R, S
  const r1 = ctx => PANELS.forEach(([n, f], i) => { const x = 22 + (i % 2) * 245, y = 118 + Math.floor(i / 2) * 192, w = 233, h = 180;
    frame(ctx, x, y, w, h); ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); f(ctx, x, y, w, h); ctx.restore(); txt(ctx, n, x + w - 14, y + 26, VIO, 22, 'right'); });

  // the precessing protons in B₀ inside a frame, with the net magnetisation M beside them
  const cluster = (ctx, x, y, w, h, wr, s = 1) => { const t = now(); B0(ctx, x + 26, y + h - 24, y + 40);
    for (let i = 0; i < 12; i++) proton(ctx, x + 80 + (i % 3) * 62 * s + (Math.floor(i / 3) % 2) * 24, y + 70 + Math.floor(i / 3) * (h - 110) / 3, precDir(i, t, wr), s); };

  // R2: B₀ = 0.5 T; the transmitter's wave and its tuning dial follow the slider
  const r2 = (ctx, v) => { const t = now(); frame(ctx, 24, 118, 300, 380); cluster(ctx, 24, 118, 300, 380, 1.6);
    arrow(ctx, 296, 330, 296, 280, VIO, 4); txt(ctx, 'M', 286, 352, VIO, 16);
    data(ctx, ['B₀ = 0.5 T', 'γ/2π = 42.58 MHz/T'], 350, 140);
    // transmitter coil and its wave travelling left into the protons; more waves fit in when the frequency is higher
    coil(ctx, 612, 300, 70); const k = TAU * Math.max(0, v) / 2400;
    ctx.strokeStyle = WAVE; ctx.lineWidth = 3; ctx.beginPath(); for (let x = 340; x <= 600; x += 2) { const y = 300 - 22 * Math.sin(k * (x - 600) + t * 3); x === 340 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
    // the tuning dial, 0–60 MHz
    const cx = 800, cy = 450, R = 100; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    for (let m = 0; m <= 60; m += 5) { const a = Math.PI + m / 60 * Math.PI, r0 = m % 20 ? R - 9 : R - 16; line(ctx, cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), cx + R * Math.cos(a), cy + R * Math.sin(a), DARK, 2);
      if (!(m % 20)) txt(ctx, String(m), cx + (R - 32) * Math.cos(a), cy + (R - 32) * Math.sin(a) + 6, SOFT, 15, 'center'); }
    const a = Math.PI + clamp(v / 60) * Math.PI; line(ctx, cx, cy, cx + (R - 12) * Math.cos(a), cy + (R - 12) * Math.sin(a), RED, 3.5); dot(ctx, cx, cy, DARK, 6); txt(ctx, 'MHz', cx, cy + 26, SOFT, 15, 'center'); };

  // R3: a vertical magnet coil; its field lines get denser and the protons precess faster as the slider raises B₀
  const r3 = (ctx, v) => { const t = now(), B = Math.max(0, v), x0 = 60, x1 = 300, xc = (x0 + x1) / 2, rx = (x1 - x0) / 2, y0 = 150, y1 = 470;
    frame(ctx, 24, 118, 316, 380);
    for (let y = y0; y <= y1; y += 32) { ctx.strokeStyle = '#d8a274'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(xc, y, rx, 14, 0, Math.PI, TAU); ctx.stroke(); }
    const n = Math.round(B * 2); for (let k = 0; k < n; k++) { const x = x0 + 14 + (rx * 2 - 28) * (k + 0.5) / n; ctx.save(); ctx.setLineDash([10, 8]); ctx.lineDashOffset = t * 30; line(ctx, x, y1 + 6, x, y0 - 10, FIELD, 1.8); ctx.restore(); }
    arrow(ctx, x1 + 20, y0 + 70, x1 + 20, y0 + 6, FIELD, 3); txt(ctx, 'B₀', x1 + 12, y0 + 94, FIELD, 17);
    for (let i = 0; i < 6; i++) { const jig = 0.12 * Math.sin(t * 1.3 + i * 2); const v3 = precDir(i, t, 0.5 * B); proton(ctx, x0 + 50 + (i % 3) * 70, 250 + Math.floor(i / 3) * 110, dir(Math.acos(v3[2]) + jig, Math.atan2(v3[1], v3[0])), 0.95); }
    for (let y = y0; y <= y1; y += 32) { ctx.strokeStyle = COPPER; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(xc, y, rx, 14, 0, 0, Math.PI); ctx.stroke();
      for (let k = 0; k < 2; k++) { const a = (t * 0.25 * B + k * 0.5 + y * 0.01) % 1 * Math.PI; dot(ctx, xc + rx * Math.cos(a), y + 14 * Math.sin(a), '#ffe3b3', 3.5); } }
    data(ctx, ['f = 85.16 MHz', 'γ/2π = 42.58 MHz/T'], 360, 140);
    // one proton close up, precessing on its cone at a rate that grows with B₀
    const cx = 760, cy = 420, L = 150, th = 0.55; arrow(ctx, cx, cy + 30, cx, cy - L - 10, FIELD, 3); cone(ctx, cx, cy, L, th);
    const ph = -t * 0.5 * B + 0.8, p = P3(cx, cy, L, dir(th, ph)); arrow(ctx, cx, cy, p[0], p[1], SPIN, 4); circ(ctx, cx, cy, 14, '#dfe3ec', DARK, 2); dot(ctx, cx - 4, cy - 4, '#fff', 4); };

  // R4: a water molecule and a piece of fat, each hydrogen nucleus a wobbling proton
  const r4 = ctx => { const t = now();
    const wx = 250, wy = 172, bend = 0.06 * Math.sin(t * 2.2), hs = [[-1, 0.91 + bend], [1, 0.91 + bend]];
    hs.forEach(([sg, a]) => line(ctx, wx, wy, wx + sg * 78 * Math.sin(a), wy + 78 * Math.cos(a), '#9aa0b5', 7));
    circ(ctx, wx, wy, 38, '#e07a6f', '#b5524a', 2.5); txt(ctx, 'O', wx, wy + 8, '#fff', 24, 'center');
    hs.forEach(([sg, a], i) => { const x = wx + sg * 78 * Math.sin(a), y = wy + 78 * Math.cos(a); circ(ctx, x, y, 24, '#eef0f6', '#9aa0b5', 2); proton(ctx, x, y, randDir(i, t), 0.9); });
    txt(ctx, T('water'), wx, wy + 100, SOFT, 18, 'center');
    // a fat chain: carbon zigzag with two hydrogens on each carbon
    const cs = [0, 1, 2, 3, 4].map(k => [90 + k * 80, 400 + (k % 2 ? -22 : 22)]);
    cs.forEach(([x, y], k) => { if (k) line(ctx, cs[k - 1][0], cs[k - 1][1], x, y, '#6b7184', 6); });
    cs.forEach(([x, y], k) => { const up = k % 2 ? -1 : 1; [-0.6, 0.6].forEach((d, j) => { const hx = x + 48 * Math.sin(d), hy = y + up * 48 * Math.cos(d);
      line(ctx, x, y, hx, hy, '#9aa0b5', 4); circ(ctx, hx, hy, 17, '#eef0f6', '#9aa0b5', 2); proton(ctx, hx, hy, randDir(10 + k * 2 + j, t), 0.7); }); });
    cs.forEach(([x, y]) => { circ(ctx, x, y, 20, '#5d6475', '#3f4456', 2); txt(ctx, 'C', x, y + 6, '#fff', 17, 'center'); });
    txt(ctx, T('fat'), 250, 496, SOFT, 18, 'center'); };

  // R5: a 30° pulse, and the pulse length set on the slider on the same time axis
  const burst = (ctx, x, y, ms, sc) => { const t = now(), w = Math.max(0, ms) * sc; if (w < 1) return; ctx.fillStyle = 'rgba(58,123,213,.12)'; ctx.fillRect(x, y - 26, w, 52);
    ctx.strokeStyle = WAVE; ctx.lineWidth = 2.5; ctx.beginPath(); for (let i = 0; i <= w; i += 2) { const yy = y - 22 * Math.sin(i * 0.3 - t * 5); i ? ctx.lineTo(x + i, yy) : ctx.moveTo(x, yy); } ctx.stroke(); };
  const r5 = (ctx, v) => { const t = now(), cx = 190, cy = 360, L = 190, th = Math.PI / 6;
    frame(ctx, 24, 118, 316, 380); B0(ctx, 50, 470, 150);
    ctx.save(); ctx.setLineDash([4, 5]); line(ctx, cx, cy + 20, cx, cy - L - 10, FIELD, 1.5); ctx.restore(); cone(ctx, cx, cy, L, th);
    const p = P3(cx, cy, L, dir(th, -t * 1.4 + 0.6)); arrow(ctx, cx, cy, p[0], p[1], VIO, 5); txt(ctx, 'M', p[0] + 10, p[1] + 4, VIO, 17);
    const x = 430, sc = 80; txt(ctx, '30°', x - 20, 268, VIO, 20, 'right'); txt(ctx, '90°', x - 20, 388, VIO, 20, 'right');
    [262, 382].forEach(y => line(ctx, x, y, x + 6 * sc + 10, y, '#c9cede', 1.5)); burst(ctx, x, 262, 1, sc); burst(ctx, x, 382, v, sc);
    line(ctx, x, 440, x + 6 * sc, 440, DARK, 2); for (let m = 0; m <= 6; m++) { line(ctx, x + m * sc, 440, x + m * sc, 448, DARK, 2); txt(ctx, String(m), x + m * sc, 468, SOFT, 15, 'center'); }
    txt(ctx, 'ms', x + 6 * sc + 14, 446, SOFT, 15); };

  // R6: after a 90° pulse M spirals back up to M₀ (a loop, the same at every slider value); the gauge shows the slider
  const r6 = (ctx, v) => { const u = relaxU(now()), cx = 234, cy = 420, L = 196;
    frame(ctx, 24, 118, 420, 380); B0(ctx, 54, 470, 150);
    const ec = P3(cx, cy, L, [0, 0, 0]); ctx.strokeStyle = '#d3d7e3'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(ec[0], ec[1], L, L * 0.34, 0, 0, TAU); ctx.stroke();
    const top = P3(cx, cy, L, [0, 0, 1]); ctx.save(); ctx.setLineDash([6, 5]); line(ctx, cx - 70, top[1], cx + 70, top[1], VIO, 2); ctx.restore(); txt(ctx, 'M₀', cx + 78, top[1] + 6, VIO, 17);
    const m = relax(ctx, cx, cy, L, u); const pz = P3(cx, cy, L, [0, 0, m[2]]);
    ctx.save(); ctx.setLineDash([3, 4]); line(ctx, cx, cy, pz[0], pz[1], '#9aa0b5', 3); ctx.restore(); txt(ctx, 'Mz', cx - 12, pz[1] + 4, SOFT, 15, 'right');
    data(ctx, ['T1 = 800 ms', 't = 2400 ms'], 470, 140); gauge(ctx, 780, 460, 230, v, 'Mz'); };

  // R7: the protons fan out of step in the transverse plane; the net signal (their average) fades, the trace records it
  const SPREAD = [-3, -1.2, -0.5, 0, 0.5, 1.2, 3];   // spread of precession rates: a few far off, most close (gives a near-exponential fade)
  const fanS = u => u < 0.88 ? 1.1 * u / 0.88 : 1.1 * (1 - ease((u - 0.88) / 0.12));
  const fanA = u => { const s = fanS(u); return SPREAD.reduce((a, d) => a + Math.cos(d * s), 0) / SPREAD.length; };
  const r7 = (ctx, v) => { const t = now(), u = relaxU(t), cx = 190, cy = 250, L = 125, s = fanS(u), ph0 = -t * 1.3;
    frame(ctx, 24, 118, 420, 380);
    ctx.strokeStyle = '#d3d7e3'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(cx, cy, L, L * 0.34, 0, 0, TAU); ctx.stroke();
    SPREAD.forEach(d => { const p = P3(cx, cy, L * 0.92, [Math.cos(ph0 + d * s), Math.sin(ph0 + d * s), 0]); arrow(ctx, cx, cy, p[0], p[1], '#9aa0b5', 2.5); });
    const A = fanA(u), q = P3(cx, cy, L * 0.92 * A, [Math.cos(ph0), Math.sin(ph0), 0]); arrow(ctx, cx, cy, q[0], q[1], VIO, 5);
    coil(ctx, 372, 250, 60); waves(ctx, cx + 40, cy, 366, 250, Math.abs(A));
    const uu = Math.min(u, 0.88) / 0.88; trace(ctx, 50, 410, 370, 48, uu, w => fanA(w * 0.88));
    data(ctx, ['T2 = 80 ms', 't = 160 ms'], 470, 140); gauge(ctx, 780, 460, 230, v, 'S'); };

  // R8: the scanner from the side; the magnet's field lines run through the bore and loop round outside, always on
  const bez = (p0, p1, p2, p3, n) => Array.from({ length:n + 1 }, (_, i) => { const s = i / n, a = (1 - s) ** 3, b = 3 * (1 - s) ** 2 * s, c = 3 * (1 - s) * s * s, d = s ** 3;
    return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]]; });
  const FLINES = [[266, 136], [278, 156], [290, 424], [302, 450]].map(([y, Y]) => {
    const pts = [[80, y], [420, y]].concat(bez([420, y], [490, y], [480, Y], [250, Y], 24).slice(1), bez([250, Y], [20, Y], [10, y], [80, y], 24).slice(1));
    const seg = [0]; for (let i = 1; i < pts.length; i++) seg.push(seg[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts, seg }; });
  const at = (fl, d) => { const L = fl.seg[fl.seg.length - 1]; d = ((d % L) + L) % L; let i = 1; while (fl.seg[i] < d) i++; const k = (d - fl.seg[i - 1]) / (fl.seg[i] - fl.seg[i - 1] || 1), a = fl.pts[i - 1], b = fl.pts[i];
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
  const r8 = ctx => { const t = now();
    // the magnet housing with a bore through it, and the coil windings (current out of / into the screen)
    ctx.fillStyle = '#e3e6ee'; U.rr(ctx, 130, 178, 240, 224, 26); ctx.fill(); ctx.strokeStyle = '#8c93a6'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#f7f8fc'; ctx.fillRect(127, 256, 246, 68); line(ctx, 130, 256, 370, 256, '#8c93a6', 2); line(ctx, 130, 324, 370, 324, '#8c93a6', 2);
    for (let k = 0; k < 6; k++) { const x = 162 + k * 35; circ(ctx, x, 222, 10, '#fff', COPPER, 2.5); dot(ctx, x, 222, COPPER, 3); circ(ctx, x, 358, 10, '#fff', COPPER, 2.5);
      line(ctx, x - 5, 353, x + 5, 363, COPPER, 2); line(ctx, x + 5, 353, x - 5, 363, COPPER, 2); }
    // the patient table
    ctx.fillStyle = '#b9bfcd'; ctx.fillRect(60, 312, 330, 9); ctx.fillRect(70, 321, 12, 145); ctx.fillStyle = '#8c93a6'; ctx.fillRect(50, 466, 50, 8);
    // field lines with arrows moving along them
    FLINES.forEach((fl, j) => { ctx.strokeStyle = 'rgba(138,143,168,.75)'; ctx.lineWidth = 1.8; ctx.beginPath(); fl.pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
      const L = fl.seg[fl.seg.length - 1]; for (let k = 0; k < 5; k++) { const d = t * 40 + k * L / 5 + j * 37, p = at(fl, d), q = at(fl, d + 6); arrow(ctx, p[0], p[1], q[0] + (q[0] - p[0]) * 1.2, q[1] + (q[1] - p[1]) * 1.2, FIELD, 2); } });
    txt(ctx, 'B₀', 458, 296, FIELD, 18, 'center'); };

  /* ================= H75 · How MRI works ================= */
  G('w-med')('H75', 'hsmri', '🧲', 'How MRI Works', 'MRI: Larmor Precession, RF Pulses and Relaxation',
    'Your body is full of hydrogen nuclei (single <b>protons</b>), and each one is a tiny spinning magnet. Normally they point every which way. In the scanner\'s strong field <b>B₀</b> each proton <b>precesses</b> (its axis sweeps round B₀ like a tilted spinning top) at the <b>Larmor frequency f = (γ/2π)B₀</b>, where γ/2π = 42.58 MHz/T for hydrogen. Slightly more protons point along B₀ than against it, only about 5 in a million at 1.5 T, but there are so many that this small excess gives a <b>net magnetisation M</b>. A radio-frequency (<b>RF</b>) pulse at exactly the Larmor frequency <b>tips M</b> away from B₀: the tip angle grows in proportion to the pulse length, and a 90° pulse lays M in the transverse plane. As M precesses it induces a changing signal in the <b>receiver coil</b>. Then it relaxes: Mz grows back as <b>M₀(1 − e^(−t/T1))</b> and the signal fades as <b>e^(−t/T2)</b>. Different tissues have different T1 and T2, and a computer turns these differences into an image. MRI uses no ionising radiation, but its magnet is always on.',
    'f = (γ/2π) × B₀,  γ/2π = 42.58 MHz/T      tip angle ∝ pulse length      Mz = M₀(1 − e^(−t/T1))      S = S₀ e^(−t/T2)      e^(−1) ≈ 0.37',
    'For the Larmor rounds multiply or divide by 42.58 MHz/T. For relaxation, write the time as a whole number n of T1 or T2 and use e^(−n): e^(−1) ≈ 0.37, e^(−2) = e^(−1) × e^(−1), e^(−3) ≈ 0.05.',
    'Spin a top and give it a small tilt: instead of falling over, its axis sweeps round in a cone. That is precession, the same motion each proton makes about B₀. Spin it faster and watch how the sweep changes.',
    [ chp('Four steps', 'The four panels show the steps of an MRI scan, mixed up. Which order is right, from <b>first to last</b>?', ['S → Q → P → R', 'Q → P → S → R', 'Q → S → P → R', 'Q → S → R → P'], 3,
        'Q: with no field the protons point every which way. S: in B₀ they precess, and a small excess along B₀ gives a net magnetisation. P: an RF pulse tips it away from B₀. R: as it relaxes back it sends a fading signal to the receiver coil, and a computer turns the signals into an image.', r1),
      pic('Low-field scanner', 'An open, low-field scanner has <b>B₀ = 0.5 T</b>. For hydrogen <b>γ/2π = 42.58 MHz/T</b>. Tune the RF transmitter to the Larmor frequency, in MHz.', 21.29, [0, 60, 0.01, 'frequency (MHz)'],
        'f = (γ/2π)B₀ = 42.58 × 0.5 = 21.29 MHz. Only a pulse at this frequency keeps in step with the precessing protons, so only it can tip them: this is resonance.', r2),
      pic('Find the field', 'A scanner\'s RF system is tuned to <b>85.16 MHz</b> for hydrogen (<b>γ/2π = 42.58 MHz/T</b>). Set the magnet\'s field B₀ in tesla.', 2, [0, 4, 0.1, 'field (T)'],
        'B₀ = f ÷ (γ/2π) = 85.16 ÷ 42.58 = 2.0 T. The frequency is proportional to the field, so a stronger magnet means faster precession and a higher frequency.', r3),
      chp('Why hydrogen?', 'Nearly all MRI scans image <b>hydrogen</b> nuclei. Why hydrogen?', ['Only hydrogen nuclei are magnetic', 'Water and fat are full of hydrogen', 'Hydrogen absorbs X-rays strongly', 'Hydrogen nuclei do not spin'], 2,
        'Each water molecule carries two hydrogen nuclei, and the body is about 60 % water with plenty of fat too, so hydrogen gives by far the biggest signal. Some other nuclei, such as sodium and phosphorus, are magnetic too, but they are much rarer.', r4),
      pic('90° pulse', 'An RF pulse lasting <b>1.0 ms</b> tips the net magnetisation by <b>30°</b>. The tip angle grows in proportion to the pulse length. How long must the pulse be to tip M by <b>90°</b>, into the transverse plane?', 3, [0, 6, 0.1, 'pulse length (ms)'],
        '90° ÷ 30° = 3, so the pulse must last 3 × 1.0 = 3.0 ms. Then M lies at right angles to B₀ and gives the largest signal in the receiver coil.', r5),
      pic('T1 recovery', 'After a 90° pulse, Mz grows back as <b>Mz = M₀(1 − e^(−t/T1))</b>. A tissue has <b>T1 = 800 ms</b>. What percentage of M₀ has come back after <b>t = 2400 ms</b>, to the nearest 1 %?', 95, [0, 100, 1, 'Mz (% of M₀)'],
        't = 2400 ms = 3 × T1, so Mz = M₀(1 − e^(−3)) ≈ M₀(1 − 0.05) = 0.95 M₀: 95 %. After one T1 it would be only 63 %.', r6),
      pic('T2 decay', 'After the pulse the protons drift out of step and the signal fades as <b>S = S₀ e^(−t/T2)</b>. A tissue has <b>T2 = 80 ms</b>. What percentage of the starting signal is left after <b>t = 160 ms</b>?', 13.5, [0, 100, 0.5, 'signal (% of start)'],
        't = 160 ms = 2 × T2, so S = S₀ e^(−2) ≈ 0.135 S₀: about 13.5 %. After one T2 it is 37 %, and each further T2 multiplies it by 0.37 again.', r7),
      chp('Safe scanning', 'An MRI scanner uses a superconducting magnet. Which statement about MRI is <b>true</b>?', ['It uses X-rays, so it gives a dose', 'The magnet is turned off between patients', 'No ionising radiation; keep iron out', 'The field is too weak to pull on steel'], 3,
        'MRI uses a magnetic field and radio waves, whose photons have far too little energy to ionise atoms. The magnet stays on day and night and pulls hard on iron and steel, so loose metal objects are kept out of the room.', r8) ]);
})();
