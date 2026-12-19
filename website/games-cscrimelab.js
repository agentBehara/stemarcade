/* ================= HIGH SCHOOL · Real world · Career Case File: a forensic analyst in a state crime lab (syllabus topic H154) =================
   Original drawings, kept calm and neutral: a top-down skid-mark diagram with a car outline, a measuring tape and a
   surveyor's wheel; glass fragments in an evidence bag with a laser bending through a polished fragment and three
   reference plates; a drawn loop fingerprint on a lift card with its core-to-delta line; DNA bar profiles on lab
   screens and cards; evidence bags of paint flecks and a tyre fragment on a lab bench. No crime scene, weapon, injury
   or person is drawn. The case is fictional (a hit-and-run in which no one was hurt). Eight rounds (case-file format):
   speed from a skid, which window the glass is consistent with, a ridge count, expected people sharing a DNA profile,
   the chance one of them is the source, two independent clues combined, honest courtroom wording, and why labs report
   likelihood ratios. No picture marks an answer: the gauge, tally, cards and bars follow the slider only, nothing is
   aligned with an answer, and the motion (rolling wheel, sweeping laser, light bands, scan line) runs from the round's
   given data only. Not legal advice. Placed in Real World → Law & Justice. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, BLU } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Real World · Career Case Files · Crime Lab & Evidence';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4f5568', PAPER = '#fffdf6', RIDGE = '#3d4152', MARK = '#d9772f',
    BENCH = '#d5dae4', BENCHD = '#8f98ad', FILL = 'rgba(123,92,255,.78)';
  const fr = x => x - Math.floor(x), clamp = (x, a, b) => Math.max(a, Math.min(b, x)), ease = q => q * q * (3 - 2 * q);
  const FONT = n => '800 ' + n + 'px "Nunito", "Noto Sans", sans-serif';
  const wid = (ctx, s, size) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const fitSize = (ctx, s, maxW, hi, lo) => { let size = hi; while (size > lo && wid(ctx, s, size) > maxW) size--; return size; };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const box = (ctx, x, y, w, h, fill, stroke, r = 10, lw = 2) => { U.rr(ctx, x, y, w, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, fill, stroke, lw = 1.5) => { ctx.beginPath(); pts.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };

  /* ---- shared pieces ---- */
  // the lab bench: a pale worktop with two legs down to the floor
  const bench = (ctx, x, y, w) => { ctx.fillStyle = '#c3c9d6'; ctx.fillRect(x + 18, y + 16, 14, 520 - y - 16); ctx.fillRect(x + w - 32, y + 16, 14, 520 - y - 16); box(ctx, x, y, w, 16, BENCH, BENCHD, 4, 2); };
  // a soft light band sweeping slowly across a region, looping every `per` seconds (the same for every value)
  const beam = (ctx, x, y, w, h, per = 7) => { const bx = x - 60 + fr(now() / per) * (w + 120), g = ctx.createLinearGradient(bx - 50, 0, bx + 50, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,250,215,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.save(); ctx.beginPath(); ctx.rect(x - 6, y - 6, w + 12, h + 12); ctx.clip(); ctx.fillStyle = g; ctx.fillRect(bx - 50, y - 6, 100, h + 12); ctx.restore(); };
  // glass fragments, paint flecks and a tyre fragment (fixed shapes around a centre)
  const SHARDS = [[[-34, -6], [-16, -18], [-8, 0], [-26, 10]], [[0, -16], [20, -12], [13, 4]], [[-10, 10], [8, 6], [4, 22], [-14, 21]], [[18, 8], [33, 2], [29, 19]], [[-40, 14], [-28, 16], [-34, 24]]];
  const shards = (ctx, cx, cy, s = 1) => SHARDS.forEach(p => { poly(ctx, p.map(([a, b]) => [cx + a * s, cy + b * s]), 'rgba(170,210,235,.8)', '#6f9cbf', 1.5);
    line(ctx, cx + p[0][0] * s + 3, cy + p[0][1] * s + 1, cx + p[1][0] * s - 2, cy + p[1][1] * s + 2, 'rgba(255,255,255,.9)', 1.5); });
  const FLECKS = [[-22, -8, 0.3], [4, -12, -0.4], [-6, 8, 0.8], [18, 6, 0.1], [-26, 14, -0.7]];
  const flecks = (ctx, cx, cy) => FLECKS.forEach(([a, b, r]) => { ctx.save(); ctx.translate(cx + a, cy + b); ctx.rotate(r); poly(ctx, [[-7, -4], [6, -5], [8, 3], [-5, 5]], '#4f7cc9', '#2f4f8a', 1.2); ctx.restore(); });
  const tyre = (ctx, cx, cy) => { box(ctx, cx - 34, cy - 16, 68, 32, '#3a3d48', null, 6); ctx.fillStyle = '#5c6070';
    for (let k = 0; k < 6; k++) poly(ctx, [[cx - 30 + k * 11, cy - 14], [cx - 24 + k * 11, cy - 14], [cx - 28 + k * 11, cy + 14], [cx - 34 + k * 11, cy + 14]].map(([a, b]) => [clamp(a, cx - 32, cx + 32), b]), '#5c6070'); };
  // a clear evidence bag with a seal strip and a blank label; `fill` draws the contents at the given centre
  const bag = (ctx, x, y, w, h, fill) => { box(ctx, x, y, w, h, 'rgba(226,236,248,.7)', '#9fb2c9', 8, 2);
    ctx.fillStyle = '#c8553d'; ctx.fillRect(x + 5, y + 8, w - 10, 6); box(ctx, x + 10, y + 22, w - 20, 28, '#fff', '#c9cfdc', 4, 1.2);
    ctx.fillStyle = '#c3c8d6'; ctx.fillRect(x + 16, y + 30, w - 44, 3); ctx.fillRect(x + 16, y + 39, w - 56, 3);
    fill(ctx, x + w / 2, y + 52 + (h - 52) / 2); line(ctx, x + 8, y + 58, x + 8, y + h - 14, 'rgba(255,255,255,.85)', 3); };
  // a DNA bar profile: one bar per marker, heights from the profile, on a baseline
  const DYE = ['#4f7cc9', '#3f9a6e', '#c9a43a', '#8a6fd1'];
  const EVID = [0.62, 0.9, 0.48, 0.8, 0.7, 0.42, 0.95, 0.56, 0.74, 0.5];
  const dna = (ctx, x, y, w, h, P = EVID, lw = 2) => { const s = w / P.length;
    P.forEach((p, i) => { ctx.fillStyle = DYE[Math.floor(i * DYE.length / P.length)]; ctx.fillRect(x + i * s + s * 0.22, y + h - p * h, s * 0.56, p * h); });
    line(ctx, x, y + h, x + w, y + h, DARK, lw); };
  // other people's profiles: fixed pseudo-random bars (seeded once), all different from the evidence profile
  const BANK = (() => { let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; return Array.from({ length:32 }, () => EVID.map(() => 0.25 + 0.7 * r())); })();
  const card = (ctx, x, y, w, h, P) => { box(ctx, x, y, w, h, '#fff', '#b9c1d3', 5, 1.4); dna(ctx, x + 5, y + 5, w - 10, h - 11, P, 1.2); };
  // a lab screen showing a DNA profile
  const screen = (ctx, x, y, w, h, P = EVID) => { box(ctx, x, y, w, h, '#2f3445', null, 10); box(ctx, x + 8, y + 8, w - 16, h - 16, '#f6f7fb', null, 6);
    ctx.strokeStyle = '#e2e5ee'; ctx.lineWidth = 1; for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x + 16, y + 8 + k * (h - 16) / 4); ctx.lineTo(x + w - 16, y + 8 + k * (h - 16) / 4); ctx.stroke(); }
    dna(ctx, x + 18, y + 18, w - 36, h - 40, P); ctx.fillStyle = '#3a4052'; ctx.fillRect(x + w / 2 - 8, y + h, 16, 10); };
  // a horizontal bar on its own scale 0…max with ticks every `tick`, filled to v; no target mark
  const hbar = (ctx, x, y, w, v, max, tick, fill = FILL) => { box(ctx, x, y, w, 30, '#f1f2f6', null, 4); ctx.fillStyle = fill; ctx.fillRect(x, y, clamp(v, 0, max) / max * w, 30);
    ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, 30);
    for (let k = 0; k <= max + 1e-9; k += tick) { const xx = x + k / max * w; line(ctx, xx, y + 30, xx, y + 38, SOFT, 2); txt(ctx, fmt(k), xx, y + 56, SOFT, 13, 'center'); } };

  /* ---- round pictures ---- */
  // R1: top-down skid-mark diagram: road, two locked-wheel marks under a car outline, a tape (1 m ticks) and a
  // surveyor's wheel rolling along it; a speed gauge on the right follows the slider
  const SK0 = 171, SK1 = 571, PXM = 20;   // the marks: 400 px = 20 m
  const carTop = (ctx, x, y) => { box(ctx, x, y, 112, 56, '#f6f7fb', DARK, 14, 2.5);
    [[x + 14, y - 4], [x + 76, y - 4], [x + 14, y + 52], [x + 76, y + 52]].forEach(([a, b]) => box(ctx, a, b, 22, 8, '#3a3d48', null, 3));
    poly(ctx, [[x + 70, y + 8], [x + 84, y + 12], [x + 84, y + 44], [x + 70, y + 48]], '#cfe0f2', DARK, 1.5);
    poly(ctx, [[x + 30, y + 10], [x + 22, y + 14], [x + 22, y + 42], [x + 30, y + 46]], '#cfe0f2', DARK, 1.5); line(ctx, x + 36, y + 10, x + 64, y + 10, DARK, 1.5); line(ctx, x + 36, y + 46, x + 64, y + 46, DARK, 1.5); };
  const r1 = (ctx, v) => { const t = now();
    ctx.fillStyle = '#e4efd9'; ctx.fillRect(30, 232, 640, 236); ctx.fillStyle = '#9aa0ad'; ctx.fillRect(30, 256, 640, 152);
    line(ctx, 30, 262, 670, 262, '#f6f7fb', 3); line(ctx, 30, 402, 670, 402, '#f6f7fb', 3);
    for (let x = 40; x < 670; x += 60) line(ctx, x, 330, x + 32, 330, '#f6f7fb', 3);
    // direction of travel
    line(ctx, 60, 370, 112, 370, '#f6f7fb', 4); poly(ctx, [[122, 370], [108, 361], [108, 379]], '#f6f7fb');
    // skid marks of the two wheel tracks: dark streaks, fading in where the wheels locked
    [348, 392].forEach(y => { const g = ctx.createLinearGradient(SK0, 0, SK0 + 50, 0); g.addColorStop(0, 'rgba(45,48,58,0)'); g.addColorStop(1, 'rgba(45,48,58,.85)');
      ctx.fillStyle = g; ctx.fillRect(SK0, y - 5, 50, 10); ctx.fillStyle = 'rgba(45,48,58,.85)'; ctx.fillRect(SK0 + 50, y - 5, SK1 - SK0 - 50, 10); });
    carTop(ctx, SK1 - 76 - 11, 342);
    // the tape on the verge, 1 m ticks, longer every 5 m
    box(ctx, SK0 - 4, 424, SK1 - SK0 + 8, 14, '#f2d36b', '#b5952a', 3, 1.5);
    for (let m = 0; m <= 20; m++) { const x = SK0 + m * PXM; line(ctx, x, 424, x, m % 5 ? 431 : 438, '#6b5a1e', m % 5 ? 1.5 : 2.5); }
    line(ctx, SK0, 404, SK0, 444, DARK, 2); line(ctx, SK1, 404, SK1, 444, DARK, 2);
    // the surveyor's wheel rolls the length of the marks every 8 s, then waits
    const p = fr(t / 8), e = ease(clamp(p / 0.8, 0, 1)), wx = SK0 + (SK1 - SK0) * e, R = 13, wy = 450 + R, a = (wx - SK0) / R;
    line(ctx, wx, wy, wx - 34, wy - 46, DARK, 3); line(ctx, wx - 40, wy - 46, wx - 28, wy - 46, DARK, 4);
    circ(ctx, wx, wy, R, '#fff', DARK, 2.5); for (let k = 0; k < 3; k++) line(ctx, wx, wy, wx + R * Math.cos(a + k * TAU / 3), wy + R * Math.sin(a + k * TAU / 3), DARK, 1.6); circ(ctx, wx, wy, 2.5, DARK);
    // the speed gauge (0–30 m/s) follows the slider
    const gx = 812, gy = 430, GR = 92; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(gx, gy, GR + 14, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    for (let k = 0; k <= 30; k++) { const an = Math.PI + k / 30 * Math.PI, r0 = k % 5 ? GR - 8 : GR - 16; line(ctx, gx + r0 * Math.cos(an), gy + r0 * Math.sin(an), gx + GR * Math.cos(an), gy + GR * Math.sin(an), DARK, k % 5 ? 1.5 : 3);
      if (k % 10 === 0) txt(ctx, fmt(k), gx + (GR - 32) * Math.cos(an) + (k === 0 ? 4 : k === 30 ? -4 : 0), gy + (GR - 32) * Math.sin(an) + (k % 30 ? 6 : -10), SOFT, 15, 'center'); }
    const an = Math.PI + clamp(v, 0, 30) / 30 * Math.PI; line(ctx, gx, gy, gx + (GR - 12) * Math.cos(an), gy + (GR - 12) * Math.sin(an), '#7b5cff', 4); circ(ctx, gx, gy, 7, DARK);
    txt(ctx, 'm/s', gx, gy - 30, SOFT, 15, 'center'); };

  // R2: an evidence bag of glass fragments, a polished fragment with a laser bending through it (n of the fragment),
  // and three identical reference plates A, B and C on the bench
  const r2 = ctx => { const t = now();
    // the polished fragment and the laser: angle of incidence sweeps 25°–55° every 9 s; refraction uses the fragment's own index
    const X0 = 90, X1 = 420, Y0 = 172, Y1 = 226, ex = 250;
    poly(ctx, [[X0, Y0], [X1 - 6, Y0], [X1, Y0 + 14], [X1 - 8, Y0 + 30], [X1 + 2, Y0 + 46], [X1 - 4, Y1], [X0 + 4, Y1], [X0 - 4, Y0 + 40], [X0 + 6, Y0 + 22]], 'rgba(170,210,235,.55)', '#6f9cbf', 2);
    line(ctx, X0 + 8, Y0 + 6, X1 - 30, Y0 + 6, 'rgba(255,255,255,.9)', 2);
    const th = (40 - 15 * Math.cos(TAU * t / 9)) * Math.PI / 180, rr = Math.asin(Math.sin(th) / 1.52), L = 50, LAS = '#2f9e6a';
    ctx.setLineDash([4, 5]); line(ctx, ex, Y0 - 44, ex, Y1 + 30, SOFT, 1.5); ctx.setLineDash([]);
    const xb = ex + (Y1 - Y0) * Math.tan(rr);
    line(ctx, ex - L * Math.sin(th), Y0 - L * Math.cos(th), ex, Y0, LAS, 3); line(ctx, ex, Y0, xb, Y1, LAS, 3); line(ctx, xb, Y1, xb + 30 * Math.sin(th), Y1 + 30 * Math.cos(th), LAS, 3);
    box(ctx, ex - L * Math.sin(th) - 14, Y0 - L * Math.cos(th) - 9, 22, 14, DARK, null, 3);
    bench(ctx, 20, 440, 480);
    bag(ctx, 36, 304, 140, 136, (c, x, y) => shards(c, x, y, 1.05));
    // three reference plates in stands, all alike
    ['A', 'B', 'C'].forEach((L2, i) => { const px = 222 + i * 92; box(ctx, px - 6, 424, 64, 16, '#b9c0cf', BENCHD, 3, 1.5);
      poly(ctx, [[px + 6, 330], [px + 48, 326], [px + 52, 424], [px + 4, 424]], 'rgba(170,210,235,.6)', '#6f9cbf', 2); line(ctx, px + 12, 336, px + 14, 410, 'rgba(255,255,255,.9)', 2);
      box(ctx, px + 12, 296, 28, 24, '#fff', '#b9c1d3', 5, 1.5); txt(ctx, L2, px + 26, 315, INK, 17, 'center'); }); };

  // R3: a loop fingerprint on a lift card. Twelve nested loops lie between the core (dot) and the delta (triangle);
  // the straight core-to-delta line crosses each of them once. Outer ridges above the delta fan out to the right and
  // the ridges below it run sideways, so neither touches the line. A tally on the right follows the slider.
  const CX = 250, CY = 310, SP = 12, RK = k => 6 + SP * k, NL = 12, DX = CX + RK(NL) + 20;
  const PRINT = (() => { const P = [], B = 540; // each ridge as a list of points (built once)
    for (let k = 1; k <= NL; k++) { const r = RK(k), a = [[CX - r, B]]; for (let j = 0; j <= 40; j++) { const f = Math.PI + j / 40 * Math.PI; a.push([CX + r * Math.cos(f), CY + r * Math.sin(f)]); } a.push([CX + r, B]); P.push(a); }
    for (let k = NL + 1; k <= NL + 7; k++) { const r = RK(k), lift = 18 + 9 * (k - NL - 1), aEnd = Math.asin(Math.min(0.95, lift / r)), a = [[CX - r, B]];
      for (let j = 0; j <= 40; j++) { const f = Math.PI + j / 40 * (Math.PI - aEnd - 0.3); a.push([CX + r * Math.cos(f), CY + r * Math.sin(f)]); }
      const [sx, sy] = a[a.length - 1], qx = CX + r * Math.cos(aEnd), qy = CY - lift, tx = qx + 34, ty = qy - 5; // smooth turn outwards
      for (let j = 1; j <= 10; j++) { const q = j / 10; a.push([(1 - q) * (1 - q) * sx + 2 * q * (1 - q) * qx + q * q * tx, (1 - q) * (1 - q) * sy + 2 * q * (1 - q) * qy + q * q * ty]); }
      for (let j = 1; j <= 6; j++) a.push([tx + j * 16, ty - j * 2]); P.push(a); }
    for (let j = 0; j < 12; j++) { const y = CY + 18 + SP * j; P.push([[DX - 2, y], [DX + 40, y + 2], [DX + 120, y + 8]]); }
    P.push([[CX, CY + 16], [CX, B]]);
    return P; })();
  const r3 = (ctx, v) => {
    box(ctx, 34, 124, 476, 392, '#fff', '#c9cfdc', 12, 2); ctx.save(); ctx.beginPath(); ctx.ellipse(270, 322, 214, 180, 0, 0, TAU); ctx.fillStyle = '#f5f1ea'; ctx.fill(); ctx.clip();
    ctx.strokeStyle = RIDGE; ctx.lineWidth = 4.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    PRINT.forEach(a => { ctx.beginPath(); a.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); });
    beam(ctx, 56, 142, 428, 360, 8); ctx.restore(); ctx.lineCap = 'butt';
    // the count line, the core and the delta
    line(ctx, CX, CY, DX, CY, MARK, 2.5); circ(ctx, CX, CY, 6, MARK, '#fff', 2);
    poly(ctx, [[DX, CY - 9], [DX + 9, CY + 7], [DX - 9, CY + 7]], '#fff', MARK, 2.5);
    // tally marks (groups of five) follow the slider
    box(ctx, 712, 236, 220, 96, '#fff', '#c9cfdc', 10, 2); const n = clamp(v, 0, 20);
    for (let i = 0; i < Math.ceil(n - 1e-9); i++) { const f = clamp(n - i, 0, 1), g = Math.floor(i / 5), j = i % 5, gx = 728 + g * 50, y0 = 256, y1 = 312;
      if (j < 4) line(ctx, gx + j * 9, y1, gx + j * 9, y1 - (y1 - y0) * f, INK, 3); else line(ctx, gx - 6, y1 - 6, gx - 6 + 42 * f, y1 - 6 - 40 * f, INK, 3); } };

  // R4: the evidence profile on a lab screen, a bank of other people's profile cards under a sweeping light, and a tray
  // that holds v copies of the evidence profile
  const r4 = (ctx, v) => { screen(ctx, 40, 128, 270, 150);
    for (let i = 0; i < 32; i++) card(ctx, 340 + (i % 8) * 42, 128 + Math.floor(i / 8) * 38, 36, 32, BANK[i]); beam(ctx, 340, 128, 332, 148, 6);
    bench(ctx, 30, 470, 650); box(ctx, 40, 318, 640, 148, PAPER, '#c9bfa6', 12, 2); const n = clamp(v, 0, 20);
    for (let i = 0; i < 20; i++) { const x = 52 + (i % 10) * 62, y = 330 + Math.floor(i / 10) * 66; box(ctx, x, y, 54, 58, null, '#e0d8c4', 6, 1.5);
      const f = clamp(n - i, 0, 1); if (f > 0) { ctx.globalAlpha = f; card(ctx, x + 2, y + 2, 50, 54, EVID); ctx.globalAlpha = 1; } } };

  // R5: five cards with the same profile on the bench; a soft light visits each in turn for the same time; below,
  // a 0–100 % bar follows the slider (its scale is not lined up with the cards)
  const r5 = (ctx, v) => { const t = now(), cur = Math.floor(t / 1.6) % 5, ph = fr(t / 1.6);
    bench(ctx, 30, 300, 640);
    for (let i = 0; i < 5; i++) { const x = 64 + i * 112, glow = i === cur ? Math.sin(Math.PI * ph) : 0;
      if (glow > 0) { ctx.fillStyle = 'rgba(255,240,170,' + (0.55 * glow).toFixed(3) + ')'; U.rr(ctx, x - 10, 136, 104, 160, 14); ctx.fill(); }
      card(ctx, x, 146, 84, 140, EVID); }
    hbar(ctx, 40, 372, 640, v, 100, 10); };

  // R6: two evidence bags (paint flecks and a tyre fragment) side by side on the bench under a sweeping light,
  // and a "1 in …" bar from 0 to 10 000 that follows the slider
  const r6 = (ctx, v) => { bench(ctx, 30, 316, 640);
    bag(ctx, 90, 134, 180, 182, flecks); bag(ctx, 420, 134, 180, 182, tyre); beam(ctx, 90, 134, 510, 182, 7);
    line(ctx, 330, 210, 360, 240, DARK, 4); line(ctx, 360, 210, 330, 240, DARK, 4);
    hbar(ctx, 40, 394, 640, v, 10000, 2000); };

  // R7: the evidence and reference profiles on two screens on the bench, with a scan line moving across both
  const r7 = ctx => { const t = now(); screen(ctx, 40, 128, 440, 140); screen(ctx, 40, 290, 440, 140);
    const sx = 62 + fr(t / 6) * 396; ctx.fillStyle = 'rgba(123,92,255,.18)'; ctx.fillRect(sx - 6, 136, 12, 124); ctx.fillRect(sx - 6, 298, 12, 124);
    bench(ctx, 20, 462, 480); };

  // R8: three evidence bags on the bench and a screen with the profile, under a sweeping light
  const r8 = ctx => { screen(ctx, 60, 128, 400, 160); beam(ctx, 60, 128, 400, 160, 8);
    bench(ctx, 20, 470, 480);
    bag(ctx, 40, 330, 130, 140, (c, x, y) => shards(c, x, y, 0.95)); bag(ctx, 190, 330, 130, 140, flecks); bag(ctx, 340, 330, 130, 140, tyre); };

  /* ---- four-way choice with the picture on the left; long options shrink to 17 px, then wrap onto two lines ---- */
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, MW = 345; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o), col = on ? '#fff' : INK; U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:col });
      if (wid(ctx, s, 17) <= MW) U.text(ctx, s, 568, y + 45, { size:fitSize(ctx, s, MW, 20, 17), color:col });
      else { const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m2 = Math.max(wid(ctx, w.slice(0, j).join(' '), 17), wid(ctx, w.slice(j).join(' '), 17)); if (m2 < bw) { bw = m2; best = j; } }
        const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, MW, 17, 11), fitSize(ctx, b, MW, 17, 11));
        U.text(ctx, a, 568, y + 33, { size:sz, color:col }); U.text(ctx, b, 568, y + 58, { size:sz, color:col }); } }); };
    return r; };

  /* ================= H154 · Career Case File: crime lab & evidence ================= */
  G('w-law')('H154', 'cscrimelab', '🔬', 'Crime Lab & Evidence', 'Evidence shifts the odds: speed from skids, match chances and likelihood ratios',
    'Forensic science uses physics, chemistry, biology and statistics to answer questions that come up in an investigation or in court. Forensic analysts measure physical traces such as tyre marks, glass, fibres, paint, fingerprints and DNA, and then report what the measurements show and how strongly they support one explanation over another. Physics links a skid mark to a speed, because friction has to do work equal to the car\'s kinetic energy before it stops. Glass is compared by its <b>refractive index</b>, fingerprints by their ridge patterns and tiny ridge details, and DNA by the lengths of short repeated sections at a set of places on the chromosomes. A <b>random-match probability</b> says how often an unrelated person would have the same DNA profile; multiplied by a population, it gives the expected number of people who share it. The <b>prosecutor\'s fallacy</b> mixes up two different chances: the chance of a match if a person is not the source, and the chance a person is not the source given that they match; a profile shared by 1 in 1 000 000 people still fits several people in a city of millions. Independent clues can be combined by multiplying their chances, but only if they really are independent. The central idea is that evidence shifts the odds rather than proving anything on its own, so many labs report a <b>likelihood ratio</b>: how many times more likely the evidence is if the suspect is the source than if an unrelated person is, and the court weighs it with everything else. Forensic scientists, lawyers and investigators all need this careful reasoning. The case in this game is fictional, and nothing here is legal advice.',
    'v = √(2 μ g d)      expected matches = population × match probability      P(source | match) ≈ 1 ÷ number of matching people      independent clues: P = P₁ × P₂      LR = P(evidence | source) ÷ P(evidence | someone else)',
    'Write the formula first and put the numbers in. Keep two questions apart: how likely the evidence is if this person is the source, and how likely it is if someone else is.',
    'Choose a feature you can check without asking anything private, such as being left-handed or having a birthday in March. Estimate how common it is, multiply by the number of students in your school to find how many share it, and then combine two features you believe are independent by multiplying their chances. Ask yourself whether the two features really are independent.',
    [ pic('Skid marks on Elm Road', '<b>Case file:</b> you are a forensic analyst at a state crime lab. In a fictional hit-and-run on Elm Road, a driver braked hard, skidded to a stop, then scraped a parked van while pulling away and drove off; no one was hurt. The skid marks are <b>20 m</b> long, the road\'s friction coefficient is <b>μ = 0.7</b> and g = <b>10 m/s²</b>. Friction does work μmg × d equal to the kinetic energy ½mv², so <b>v = √(2μgd)</b>. Set the speed at the start of the skid, in m/s.', 16.7, [0, 30, 0.1, 'skid start speed (m/s)'],
        'v = √(2 × 0.7 × 10 × 20) = √280 ≈ 16.7 m/s, about 60 km/h. The mass cancels, so the skid length and the road surface are enough; the result is a minimum speed, because the car may have slowed a little before its wheels locked.', r1),
      chp('Glass from the scene', 'Small glass fragments were found by the van. In the lab you measure their <b>refractive index</b>, how strongly the glass bends light: <b>n = 1.52</b>. Three reference samples were tested the same way: window A has n = <b>1.48</b>, window B has n = <b>1.52</b> and window C has n = <b>1.58</b>. Which window are the fragments consistent with?',
        ['Window A, n = 1.48', 'Window B, n = 1.52', 'Window C, n = 1.58', 'None of the three windows'], 2,
        'The fragments\' n = 1.52 equals window B\'s, while windows A (1.48) and C (1.58) differ by 0.04 and 0.06, far more than the lab\'s measurement error. But "consistent with" is not "came from": a great deal of ordinary window glass has an index close to 1.52, so the next rounds ask how rare a match really is.', r2),
      pic('Counting ridges', 'A partial fingerprint was lifted from the van\'s door. Examiners sort loop prints by their <b>ridge count</b>: the number of ridges that cross a straight line from the <b>core</b> (the dot at the centre of the loop) to the <b>delta</b> (the triangle where the ridges split). The core and the delta are not counted. Count the ridges the line crosses in the drawing.', 12, [0, 20, 1, 'ridge count'],
        'Following the line from the core dot to the delta triangle, it crosses 12 ridges, so the ridge count is 12. Ridge counts help sort prints into groups quickly; an identification rests on comparing many small details, such as where ridges end or split, and a second examiner checks it.', r3),
      pic('How common is the profile?', 'A DNA profile was taken from a coffee cup left by the van. Lab databases show that this profile is shared by about <b>1 in 1 000 000</b> people. The city has <b>5 000 000</b> people. Expected number of people with the profile = population × chance. Set it.', 5, [0, 20, 1, 'people with the profile'],
        '5 000 000 × 1 ÷ 1 000 000 = 5. So about 5 people in the city are expected to share the profile, even though "1 in 1 000 000" sounds unique.', r4),
      pic('One match among five', 'A database search finds one person in the city whose profile matches, and that person becomes a suspect only because of the match. Assume the source lives in the city, and that with no other evidence each of the about <b>5</b> people who share the profile is equally likely to be the source. Set the chance that this suspect is the source, in %.', 20, [0, 100, 1, 'chance of source (%)'],
        '1 ÷ 5 = 0.2 = 20 %. The 1 in 1 000 000 answers "how likely is a match if this person is not the source?", not "how likely is this person not the source, given the match?"; mixing the two up is the prosecutor\'s fallacy. Other evidence, such as the glass and the car, is what changes the 20 %.', r5),
      pic('Two clues together', 'Two more clues point to the driver\'s car: a <b>paint fleck</b> whose colour and layers match about <b>1 in 100</b> cars, and a <b>tyre fragment</b> whose tread pattern is found on about <b>1 in 50</b> cars. If the clues are <b>independent</b>, multiply their chances. Set the combined chance that a random car shows both, as "1 in …".', 5000, [0, 10000, 100, 'combined: 1 in …'],
        '1/100 × 1/50 = 1/5000, so about 1 car in 5000 would show both clues. Multiplying is fair only if the clues are independent: if that paint colour were mostly sold on a model that comes with that tyre, cars with both would be much more common than 1 in 5000.', r6),
      chp('Words in the courtroom', 'You are called to testify about the DNA match from the coffee cup, a profile shared by about <b>1 in 1 000 000</b> people. Lawyers on both sides want one clear sentence. Which sentence states the result honestly?',
        ['The chance the suspect is innocent is 1 in a million', 'About 1 in a million unrelated people would match', 'The DNA proves the suspect was the driver', 'Only one person in the world has this DNA profile'], 2,
        'The match chance describes the evidence, not the suspect: about 1 in 1 000 000 unrelated people would show the same profile, so about 5 would in a city of 5 000 000. Turning it into a chance of innocence is the prosecutor\'s fallacy, and "proves" or "only one person" claim more than the numbers can. The other view: a jury needs words it can follow, and a sentence such as "very strong support" is easier to hear; labs answer this by giving the careful number together with plain words, and leaving guilt to the court.', r7),
      chp('The lesson: weigh, don\'t prove', 'The lesson. Many labs now report a <b>likelihood ratio</b>: how many times more likely the evidence is if the suspect is the source than if an unrelated person is. For this DNA it is 1 ÷ (1/1 000 000) = <b>1 000 000</b>. Why do labs report this instead of calling a match certain?',
        ['Because DNA tests are wrong most of the time', 'Because courts do not allow numbers as evidence', 'Evidence shifts the odds; the court weighs it all', 'Because a big ratio impresses the jury more'], 3,
        'A likelihood ratio says how strongly the evidence supports one explanation over the other: here a match is 1 000 000 times more likely if the suspect is the source. It does not say how likely the suspect is to be guilty, which also depends on all the other evidence, such as the about 5 people who share the profile, and that judgment belongs to the court. DNA tests are very reliable and courts do accept numbers, and a ratio is chosen for honesty, not to impress.', r8) ]);
})();
