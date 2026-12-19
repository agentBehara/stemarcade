/* ================= HIGH SCHOOL · Real world · Sports: race car aerodynamics (syllabus topic H110) =================
   A generic open-wheel race car seen from the side in a moving stream of air (the car's own frame: the air and the
   track move past it). Streamlines bend over the body, a swirling wake trails behind, the wheels turn, and red / blue
   glows mark high and low pressure on the wings and under the floor.
   Eight rounds: downforce F = ½ρv²AC_L, drag F = ½ρv²AC_D, doubling the speed (F ∝ v²), continuity A₁v₁ = A₂v₂ under
   the floor, the Reynolds number Re = ρvL/μ, extra grip F = μ(mg + F_down), the corner speed limit v = √(μgr) without
   downforce, and the drag–downforce trade-off. Placed in Real World → Sports & the Human Body.
   Motion rules: the air, the wheels, the road and the wake move at the speed GIVEN in each round, never at a speed
   set by whether the slider is right. Slider-driven parts (arrows, bars, the throat particles in round 4, the
   velocity arrow in round 7) only draw the student's own value. Round 5 shows no wake eddies, so the picture does not
   act out the flow type it asks about; round 8 shows one middle wing setting. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Sports · Race Car Aero';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), DARK = '#2f3445', BODY = '#7b5cff', BODY2 = '#5a3fd6', STREAM = '#5b9be0';
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, fill, stroke, lw = 2) => { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const ell = (ctx, x, y, rx, ry, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill(); };
  const data = (ctx, list, x = 545, y = 236, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));
  // a part label on a white pill with a thin leader line; align 'left' puts the text right of (lx, ly)
  const tag = (ctx, key, px, py, lx, ly, align = 'left') => { line(ctx, px, py, lx, ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    U.text(ctx, T(key), lx + (align === 'left' ? 2 : -2), ly, { size:14, color:'#4a4f63', align, bg:'rgba(255,255,255,.85)' }); };

  /* ---- the car, side view, nose to the left; all x below are in car coordinates (drawn shifted 14 px left) ----
     ground y 392; front wheel (135, 354) r 38; rear wheel (385, 352) r 40; rear wing x 432…474, top y 236. */
  const GY = 392, SH = -14, FWH = [135, 354, 38], RWH = [385, 352, 40];
  const BODYP = [[48, 356], [110, 346], [170, 334], [205, 326], [222, 322], [250, 318], [268, 300], [288, 276], [302, 268], [318, 272], [360, 290], [420, 308], [440, 316], [446, 340], [440, 362], [175, 364], [150, 362], [60, 362]];
  // the car's top outline (smallest y at each x), used to bend the streamlines; cached once
  const X0 = 20, X1 = 540, DX = 5, NS = (X1 - X0) / DX + 1;
  const SIL = (() => { const top = new Array(NS).fill(GY);
    const seg = (a, b) => { for (let i = 0; i < NS; i++) { const x = X0 + i * DX; if (x < Math.min(a[0], b[0]) || x > Math.max(a[0], b[0]) || a[0] === b[0]) continue; const y = a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); top[i] = Math.min(top[i], y); } };
    for (let k = 0; k < BODYP.length; k++) seg(BODYP[k], BODYP[(k + 1) % BODYP.length]);
    [FWH, RWH].forEach(([cx, cy, r]) => { for (let i = 0; i < NS; i++) { const d = X0 + i * DX - cx; if (Math.abs(d) <= r) top[i] = Math.min(top[i], cy - Math.sqrt(r * r - d * d)); } });
    for (let i = 0; i < NS; i++) { const x = X0 + i * DX; if (x >= 430 && x <= 476) top[i] = Math.min(top[i], 234); if (x >= 34 && x <= 114) top[i] = Math.min(top[i], 352); }
    // an envelope that rises ahead of the body and falls slowly behind it, then smoothed twice so the lines bend gently
    const h = top.map(y => y < GY ? GY - y + 14 : 0), env = h.map((_, i) => { let m = 0; for (let j = 0; j < NS; j++) { const d = (i - j) * DX; m = Math.max(m, h[j] * Math.max(0, 1 - (d < 0 ? -d / 110 : d / 170))); } return m; });
    const sm = a => a.map((_, i) => { let s = 0, n = 0; for (let j = i - 4; j <= i + 4; j++) if (j >= 0 && j < NS) { s += a[j]; n++; } return s / n; });
    const e2 = sm(env); return e2.map((e, i) => Math.max(e, h[i] - 4)); })();
  // streamlines: start heights above the ground; H = √(H0² + h²) lifts each line over the body and lets it settle behind
  const LINES = [34, 68, 104, 142, 184, 228].map(H0 => SIL.map((h, i) => [X0 + i * DX, GY - Math.sqrt(H0 * H0 + h * h) - 6]));
  const UNDER = [[150, 381], [200, 382], [300, 382], [400, 380], [440, 374], [476, 360], [540, 352]];
  const strokePath = (ctx, pts) => { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };

  const wheel = (ctx, [cx, cy, r], ang) => { circ(ctx, cx, cy, r, '#23262f'); circ(ctx, cx, cy, r - 7, null, '#3d4252', 2);
    ctx.strokeStyle = '#7d8496'; ctx.lineWidth = 3; for (let k = 0; k < 3; k++) { const a = ang + k * TAU / 3; ctx.beginPath(); ctx.arc(cx, cy, r - 4, a, a + 0.7); ctx.stroke(); }
    circ(ctx, cx, cy, r * 0.52, '#aeb4c3'); for (let k = 0; k < 5; k++) { const a = ang + k * TAU / 5; line(ctx, cx, cy, cx + r * 0.48 * Math.cos(a), cy + r * 0.48 * Math.sin(a), '#6b7184', 3); } circ(ctx, cx, cy, 5, DARK); };

  // o.v: the round's air speed (m/s); o.press: strength of the pressure colours 0…1; o.wake: eddies behind the car 0…1;
  // o.wing: rear-wing flap angle (rad); o.over(ctx): extra drawing in car coordinates, on top of the car
  const scene = (ctx, o = {}) => { const t = now(), v = o.v || 50, spd = v * 2.4, press = o.press == null ? 1 : o.press, wk = o.wake == null ? 1 : o.wake;
    ctx.save(); ctx.beginPath(); ctx.rect(12, 112, 504, 300); ctx.clip(); ctx.translate(SH, 0);
    // the road moves past the car
    ctx.fillStyle = '#4a4f5e'; ctx.fillRect(20, GY, 520, 18); ctx.fillStyle = '#d9dce6';
    for (let k = 0; k < 7; k++) { const x = 20 + fr((k * 90 + t * spd) / 630) * 630 - 60; ctx.fillRect(x, GY + 7, 44, 4); }
    // streamlines over the body and the stream under the floor (all at the given air speed)
    ctx.setLineDash([16, 10]); ctx.lineDashOffset = -t * spd; ctx.lineWidth = 2.2; ctx.strokeStyle = STREAM; ctx.globalAlpha = 0.75;
    LINES.forEach(L => strokePath(ctx, L)); strokePath(ctx, UNDER); ctx.globalAlpha = 1; ctx.setLineDash([]); ctx.lineDashOffset = 0;
    // pressure colours: high (red) on top of the wings and at the nose, low (blue) under the wings and the floor
    if (press > 0) { const a = press * (0.24 + 0.05 * Math.sin(t * 1.4)), hi = 'rgba(232,80,60,' + a.toFixed(3) + ')', lo = 'rgba(50,110,235,' + (a * 1.15).toFixed(3) + ')';
      ell(ctx, 453, 240, 34, 13, hi); ell(ctx, 80, 359, 36, 9, hi); ell(ctx, 44, 356, 12, 16, hi);
      ell(ctx, 453, 276, 30, 12, lo); ell(ctx, 80, 386, 38, 6, lo); ell(ctx, 310, 378, 135, 11, lo); }
    // the car body
    poly(ctx, [[430, 316], [472, 326], [472, 342], [440, 346]], DARK);                                     // gearbox and crash structure
    ctx.fillStyle = 'rgba(47,52,69,.22)'; U.rr(ctx, 434, 232, 40, 92, 6); ctx.fill(); ctx.strokeStyle = 'rgba(47,52,69,.7)'; ctx.lineWidth = 2; ctx.stroke();   // rear-wing endplate
    line(ctx, 444, 314, 452, 266, DARK, 5);                                                                  // wing pillar
    poly(ctx, BODYP, BODY, BODY2, 2);
    poly(ctx, [[262, 330], [300, 322], [400, 320], [432, 332], [432, 358], [262, 358]], BODY2);               // sidepod
    poly(ctx, [[205, 326], [262, 318], [256, 327], [212, 331]], DARK);                                     // cockpit opening
    ell(ctx, 298, 272, 6, 5, DARK);                                                                          // air intake
    circ(ctx, 236, 307, 12, '#f2c14e', '#b8902a', 1.5); ctx.fillStyle = DARK; U.rr(ctx, 224, 301, 12, 5, 2); ctx.fill();   // helmet and visor
    ctx.strokeStyle = DARK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(212, 324); ctx.quadraticCurveTo(226, 290, 266, 300); ctx.stroke();   // halo
    poly(ctx, [[170, 362], [400, 362], [452, 366], [474, 352], [476, 358], [452, 372], [170, 369]], DARK);  // floor and diffuser
    poly(ctx, [[36, 376], [114, 371], [114, 377], [38, 383]], DARK); poly(ctx, [[58, 365], [112, 359], [112, 364], [60, 370]], DARK);   // front wing
    ctx.fillStyle = DARK; U.rr(ctx, 34, 354, 6, 30, 2); ctx.fill();
    // rear wing: main plane and a flap whose angle sets the downforce (and drag)
    poly(ctx, [[430, 262], [474, 256], [474, 263], [432, 268]], DARK);
    const wa = o.wing == null ? 0.22 : o.wing; ctx.save(); ctx.translate(474, 246); ctx.rotate(-wa); poly(ctx, [[-36, 2], [0, -3], [0, 3], [-34, 6]], DARK); ctx.restore();
    line(ctx, 190, 337, 135, 352, DARK, 3); line(ctx, 186, 350, 135, 356, DARK, 3); line(ctx, 420, 330, 385, 350, DARK, 3); line(ctx, 418, 352, 385, 354, DARK, 3);   // suspension
    // wheels roll at the given speed (the car moves left, so they turn anticlockwise)
    wheel(ctx, FWH, -t * spd / FWH[2]); wheel(ctx, RWH, -t * spd / RWH[2]);
    // the swirling wake: eddies leave the wing and the diffuser, drift back and fade
    if (wk > 0) for (let i = 0; i < 8; i++) { const p = fr(t * 0.006 * spd + i / 8), x = 478 + p * 56, y = (i % 2 ? 250 : 345) + 22 * Math.sin(i * 2.3) * (0.4 + 0.6 * p), r = 5 + 10 * p, al = Math.sin(Math.PI * p) * 0.65 * wk, dir = i % 2 ? 1 : -1, a0 = dir * t * 3 + i;
      ctx.strokeStyle = 'rgba(70,120,200,' + al.toFixed(3) + ')'; ctx.lineWidth = 2; ctx.beginPath();
      for (let k = 0; k <= 16; k++) { const q = k / 16, a = a0 + dir * q * 9, rr = r * q; k ? ctx.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)) : ctx.moveTo(x, y); } ctx.stroke(); }
    if (o.over) o.over(ctx);
    ctx.restore(); };
  const legend = (ctx, x = 40) => { ell(ctx, x, 445, 10, 7, 'rgba(232,80,60,.5)'); txt(ctx, T('high pressure'), x + 18, 450, '#4a4f63', 14); ell(ctx, x, 471, 10, 7, 'rgba(50,110,235,.55)'); txt(ctx, T('low pressure'), x + 18, 476, '#4a4f63', 14); };
  const wings = ctx => { tag(ctx, 'front wing', 70 + SH, 374, 22, 430); tag(ctx, 'rear wing', 466 + SH, 258, 500, 140, 'right'); };

  // a vertical scale on the right: the bar and the pointer show the slider value only
  const gauge = (ctx, x, v, max, tick, unit) => { const y0 = 470, y1 = 226, Y = q => y0 - (y0 - y1) * Math.max(0, Math.min(1, q / max));
    ctx.fillStyle = '#fff'; U.rr(ctx, x - 14, y1 - 8, 28, y0 - y1 + 16, 10); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    for (let q = 0; q <= max + 1e-9; q += tick) { line(ctx, x + 14, Y(q), x + 24, Y(q), '#5d6475', 2); txt(ctx, fmt(q), x + 28, Y(q) + 5, SOFT, 14); }
    ctx.fillStyle = 'rgba(123,92,255,.25)'; ctx.fillRect(x - 9, Y(v), 18, y0 - Y(v));
    ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(x - 16, Y(v)); ctx.lineTo(x - 30, Y(v) - 8); ctx.lineTo(x - 30, Y(v) + 8); ctx.closePath(); ctx.fill();
    txt(ctx, unit, x, 500, SOFT, 15, 'center'); };

  /* ---- choice rounds: four boxes on the right; long answers shrink to 17 px on one line, then wrap onto two ---- */
  const BOXX = 525, BOXW = 410, TXTX = BOXX + 50, TXTW = BOXW - 64;
  const fitText = (ctx, s) => { ctx.save(); const W = sz => { ctx.font = FONT(sz); return ctx.measureText(s).width; };
    for (let sz = 20; sz >= 17; sz--) if (W(sz) <= TXTW) { ctx.restore(); return { size:sz, rows:[s] }; }
    const words = s.split(' '); let best = null;
    for (let sz = 17; sz >= 12 && !best; sz--) { W(sz); let rows, a;
      // split at the word break that best balances the two rows
      let bi = -1, bw = Infinity; for (let i = 1; i < words.length; i++) { const l = ctx.measureText(words.slice(0, i).join(' ')).width, r = ctx.measureText(words.slice(i).join(' ')).width, m = Math.max(l, r); if (m < bw) { bw = m; bi = i; } }
      if (bi > 0) { rows = [words.slice(0, bi).join(' '), words.slice(bi).join(' ')]; a = bw; } else { rows = [s]; a = ctx.measureText(s).width; }
      if (a <= TXTW || sz === 12) best = { size:sz, rows }; }
    ctx.restore(); return best; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, BOXX, y, BOXW, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK, f = fitText(ctx, T(o)); txt(ctx, 'ABCD'[i], BOXX + 20, y + 45, col, 20);
      if (f.rows.length === 1) txt(ctx, f.rows[0], TXTX, y + 44, col, f.size); else f.rows.forEach((s, j) => txt(ctx, s, TXTX, y + 32 + j * (f.size + 5), col, f.size)); }); };
    return r; };

  /* ---- round pictures ---- */
  // three downforce arrows press on the front wing, the sidepod and the rear wing; their total length follows the slider
  const downArrows = (ctx, kN, col = VIO) => { const L = Math.max(0, kN) * 4.5; [[78, 356, 0.3], [330, 320, 0.3], [453, 234, 0.4]].forEach(([x, y, s]) => { if (L * s > 3) arrow(ctx, x, y - L * s - 6, x, y - 2, col, 3.5); }); };
  // R1: downforce at 60 m/s
  const r1 = (ctx, v) => { scene(ctx, { v:60, over:c => downArrows(c, v) }); wings(ctx); legend(ctx, 270);
    data(ctx, ['ρ = 1.2 kg/m³', 'v = 60 m/s', 'A = 1.5 m²', 'C_L = 3']); gauge(ctx, 840, v, 20, 5, 'kN'); };
  // R2: drag at 50 m/s; the backward arrow follows the slider
  const r2 = (ctx, v) => { scene(ctx, { v:50, over:c => { const L = Math.max(0, Math.min(5000, v)) / 5000 * 230; if (L > 3) arrow(c, 250, 200, 250 + L, 200, RED, 4); } }); legend(ctx);
    data(ctx, ['ρ = 1.2 kg/m³', 'v = 50 m/s', 'A = 1.5 m²', 'C_D = 0.8']); gauge(ctx, 840, v, 5000, 1000, 'N'); };
  // R3: the car at 80 m/s; bars compare the known 4 kN at 40 m/s with the student's value at 80 m/s
  const r3 = (ctx, v) => { scene(ctx, { v:80, over:c => downArrows(c, Math.min(32, v) * 0.6) }); legend(ctx);
    const y0 = 460, Y = q => y0 - 230 * Math.max(0, Math.min(1, q / 32)); line(ctx, 610, y0, 920, y0, '#5d6475', 2); line(ctx, 640, y0, 640, 222, '#5d6475', 2);
    for (let q = 0; q <= 32; q += 8) { line(ctx, 632, Y(q), 640, Y(q), '#5d6475', 2); txt(ctx, String(q), 626, Y(q) + 5, SOFT, 14, 'right'); } txt(ctx, 'kN', 640, 212, SOFT, 14, 'center');
    ctx.fillStyle = '#9aa8c4'; ctx.fillRect(690, Y(4), 70, y0 - Y(4)); ctx.fillStyle = 'rgba(123,92,255,.6)'; ctx.fillRect(820, Y(v), 70, y0 - Y(v));
    txt(ctx, '40 m/s', 725, 486, SOFT, 16, 'center'); txt(ctx, '80 m/s', 855, 486, SOFT, 16, 'center'); };
  // R4: a close-up of the gap under the floor; channel heights are in the ratio of the given areas.
  // The air moves at the given 60 m/s at the inlet and at the slider's speed in the throat.
  const CHX = [560, 640, 700, 790, 930], CHH = [90, 90, 60, 60, 110], CGY = 480;
  const chH = x => { for (let k = 0; k < 4; k++) if (x <= CHX[k + 1]) { const q = (x - CHX[k]) / (CHX[k + 1] - CHX[k]), s = q * q * (3 - 2 * q); return CHH[k] + (CHH[k + 1] - CHH[k]) * s; } return CHH[4]; };
  const r4 = (ctx, v) => { scene(ctx, { v:60 }); tag(ctx, 'floor', 300 + SH, 368, 330, 440); legend(ctx);
    data(ctx, ['A₁ = 0.30 m²', 'v₁ = 60 m/s', 'A₂ = 0.20 m²']);
    ctx.fillStyle = 'rgba(91,155,224,.13)'; ctx.beginPath(); ctx.moveTo(CHX[0], CGY); for (let x = CHX[0]; x <= CHX[4]; x += 5) ctx.lineTo(x, CGY - chH(x)); ctx.lineTo(CHX[4], CGY); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = DARK; ctx.lineWidth = 7; ctx.beginPath(); for (let x = CHX[0]; x <= CHX[4]; x += 5) x === CHX[0] ? ctx.moveTo(x, CGY - chH(x) - 3) : ctx.lineTo(x, CGY - chH(x) - 3); ctx.stroke();
    ctx.fillStyle = '#4a4f5e'; ctx.fillRect(CHX[0], CGY, CHX[4] - CHX[0], 10);
    // particle travel: speed (px/s) at each x; the inlet and the exit use the given flow, the throat the slider value
    const u1 = 60 * 1.1, u2 = Math.max(4, Math.min(150, v)) * 1.1, sp = x => x <= CHX[1] ? u1 : x >= CHX[3] ? u1 * 90 / chH(x) : x <= CHX[2] ? u1 + (u2 - u1) * (x - CHX[1]) / (CHX[2] - CHX[1]) : u2;
    const xs = [], ts = [0]; for (let x = CHX[0]; x <= CHX[4]; x += 5) xs.push(x); for (let k = 1; k < xs.length; k++) ts.push(ts[k - 1] + 5 / sp(xs[k] - 2.5));
    const tot = ts[ts.length - 1], t = now();
    for (let i = 0; i < 12; i++) { const tt = fr(t / tot + i / 12) * tot; let k = 1; while (k < ts.length - 1 && ts[k] < tt) k++; const x = xs[k - 1] + 5 * (tt - ts[k - 1]) / (ts[k] - ts[k - 1]), hh = chH(x);
      [0.25, 0.55, 0.82].forEach((f, j) => dot(ctx, x, CGY - hh * f, j === 1 ? '#3d74b8' : '#6aa0dc', 4)); }
    const dim = (x, lab) => { const hh = chH(x); arrow(ctx, x, CGY - hh / 2, x, CGY - hh + 6, '#3d74b8', 2); arrow(ctx, x, CGY - hh / 2, x, CGY - 4, '#3d74b8', 2); U.text(ctx, lab, x + 8, CGY - hh / 2 + 6, { size:16, color:'#3d74b8', bg:'rgba(255,255,255,.8)' }); };
    dim(600, 'A₁'); dim(745, 'A₂'); };
  // R5: smooth streamlines only (no eddies drawn), with the car's length marked
  const r5 = ctx => { scene(ctx, { v:60, wake:0 }); legend(ctx);
    const xa = 34 + SH, xb = 476 + SH; arrow(ctx, (xa + xb) / 2, 424, xa, 424, '#4a4f63', 2); arrow(ctx, (xa + xb) / 2, 424, xb, 424, '#4a4f63', 2); line(ctx, xa, 414, xa, 432, '#4a4f63', 1.5); line(ctx, xb, 414, xb, 432, '#4a4f63', 1.5);
    U.text(ctx, 'L', (xa + xb) / 2, 429, { size:17, color:'#4a4f63', align:'center', bg:'rgba(255,255,255,.9)' }); };
  // R6: given downforce and weight arrows (both 8 kN); the gauge shows the student's grip value
  const r6 = (ctx, v) => { scene(ctx, { v:50, over:c => { downArrows(c, 12); arrow(c, 300, 300, 300, 300 + 54, ORG, 4); U.text(c, 'mg', 308, 352, { size:16, color:ORG, bg:'rgba(255,255,255,.8)' }); } }); wings(ctx); legend(ctx, 270);
    data(ctx, ['m = 800 kg', 'μ = 1.5', 'F_down = 8 kN', 'g = 10 m/s²']); gauge(ctx, 840, v, 40, 10, 'kN'); };
  // R7: no downforce; the car goes round a circle of the given radius at a fixed demo pace; the velocity arrow follows the slider
  const r7 = (ctx, v) => { scene(ctx, { v:30, press:0 }); legend(ctx);
    data(ctx, ['μ = 1.5', 'r = 60 m', 'g = 10 m/s²']);
    const cx = 815, cy = 362, R = 96, t = now(); circ(ctx, cx, cy, R + 14, null, '#c3c8d6', 24); circ(ctx, cx, cy, R, null, '#ffffff', 1.5);
    ctx.setLineDash([5, 5]); line(ctx, cx, cy, cx + R * Math.cos(2.4), cy + R * Math.sin(2.4), '#4a4f63', 2); ctx.setLineDash([]); dot(ctx, cx, cy, '#4a4f63', 4);
    U.text(ctx, 'r', cx + 0.5 * R * Math.cos(2.4) - 4, cy + 0.5 * R * Math.sin(2.4) - 8, { size:17, color:'#4a4f63', align:'center' });
    const a = -t * TAU / 7, px = cx + R * Math.cos(a), py = cy + R * Math.sin(a), tx = Math.sin(a), ty = -Math.cos(a);   // anticlockwise on screen
    const L = Math.max(0, Math.min(60, v)) * 2.2; if (L > 3) arrow(ctx, px, py, px + tx * L, py + ty * L, VIO, 3.5);
    arrow(ctx, px, py, px - Math.cos(a) * 46, py - Math.sin(a) * 46, ORG, 3);
    ctx.save(); ctx.translate(px, py); ctx.rotate(Math.atan2(ty, tx)); ctx.fillStyle = BODY; U.rr(ctx, -13, -5, 26, 10, 4); ctx.fill(); ctx.fillStyle = DARK;
    [[-10, -9], [6, -9], [-10, 5], [6, 5]].forEach(([x, y]) => ctx.fillRect(x, y, 7, 4)); ctx.fillRect(-15, -7, 3, 14); ctx.fillRect(12, -8, 3, 16); ctx.restore();
    U.text(ctx, 'μmg', px - Math.cos(a) * 66, py - Math.sin(a) * 66 + 6, { size:15, color:ORG, align:'center', bg:'rgba(255,255,255,.8)' }); };
  // R8: one middle wing setting, and a twisty street circuit with a dot lapping it at a fixed pace
  const TRACK = Array.from({ length:121 }, (_, i) => { const s = i / 120 * TAU; return [400 + 88 * Math.cos(s) + 14 * Math.cos(3 * s), 463 + 30 * Math.sin(s) + 10 * Math.sin(4 * s)]; });
  const r8 = ctx => { scene(ctx, { v:45 }); legend(ctx); tag(ctx, 'rear wing', 466 + SH, 258, 500, 140, 'right');
    ctx.strokeStyle = '#9aa1b2'; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.beginPath(); TRACK.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
    const q = fr(now() / 10) * 120, i = Math.floor(q), f = q - i, [xa, ya] = TRACK[i], [xb, yb] = TRACK[Math.min(120, i + 1)]; circ(ctx, xa + (xb - xa) * f, ya + (yb - ya) * f, 6, BODY, '#fff', 2); };

  /* ================= H110 · Race car aerodynamics ================= */
  G('w-sport')('H110', 'hsf1aero', '🏎️', 'Race Car Aero', 'Air Forces on a Race Car: F = ½ρv²AC',
    'The air flowing round a race car is an <b>incompressible flow</b>. The Navier–Stokes idea says that each small parcel of air speeds up, slows down or turns (its <b>inertia</b>) because of <b>pressure</b> differences, <b>viscosity</b> (friction inside the air) and <b>body forces</b> such as gravity. The wings are upside-down aerofoils: air under them moves faster and its pressure is lower, so the car is pushed down with a downforce <b>F = ½ρv²AC_L</b>; the same flow holds it back with a drag <b>F = ½ρv²AC_D</b>. Both grow with <b>v²</b>, so twice the speed gives 4× the force. Under the floor the gap narrows and continuity, <b>A₁v₁ = A₂v₂</b>, makes the air faster there. The Reynolds number <b>Re = ρvL/μ</b> compares inertia with viscosity; millions means turbulent flow. Downforce presses the tyres harder, so the grip <b>F = μ(mg + F_down)</b> rises; without it the corner speed is limited to <b>v = √(μgr)</b>. More wing gives more grip but also more drag, so teams trade one for the other at each track.',
    'F = ½ρv²AC_L      F = ½ρv²AC_D      F ∝ v²      A₁v₁ = A₂v₂      Re = ρvL/μ      F = μ(mg + F_down)      v = √(μgr)',
    'Square the speed before you multiply: ½ × 1.2 × v² × A × C. Keep areas in m², speeds in m/s and forces in N, then divide by 1000 for kN.',
    'Hold a stiff card in the stream of a desk fan. Tilt its front edge down and feel it pushed downward; tilt it further and feel the backward drag grow as well. Move closer to the fan, where the air is faster, and both forces grow quickly.',
    [ pic('Downforce', 'A car\'s wings and floor have <b>C_L = 3</b> on an area <b>A = 1.5 m²</b>. At <b>v = 60 m/s</b> in air of density <b>ρ = 1.2 kg/m³</b>, find the downforce <b>F = ½ρv²AC_L</b> in kN, to the nearest 0.1.', 9.7, [0, 20, 0.1, 'downforce (kN)'],
        'F = ½ × 1.2 × 60² × 1.5 × 3 = 0.6 × 3600 × 4.5 = 9720 N ≈ 9.7 kN, more than the weight of the car itself.', r1),
      pic('Drag', 'The same flow also pushes the car backward. A car with <b>C_D = 0.8</b> and <b>A = 1.5 m²</b> drives at <b>50 m/s</b> (ρ = 1.2 kg/m³). Find the drag <b>F = ½ρv²AC_D</b> in newtons.', 1800, [0, 5000, 50, 'drag (N)'],
        'F = ½ × 1.2 × 50² × 1.5 × 0.8 = 0.6 × 2500 × 1.2 = 1800 N. The engine must push this hard just to hold a steady 50 m/s.', r2),
      pic('Twice as fast', 'At <b>40 m/s</b> the car makes <b>4 kN</b> of downforce. Nothing else changes. How much downforce does it make at <b>80 m/s</b>?', 16, [0, 32, 1, 'downforce (kN)'],
        'F ∝ v², and doubling the speed multiplies v² by 2² = 4, so F = 4 × 4 = 16 kN. Answering 8 kN would wrongly treat F as ∝ v.', r3),
      pic('Under the floor', 'Air enters the gap under the floor through an area <b>A₁ = 0.30 m²</b> at <b>v₁ = 60 m/s</b>, and the gap narrows to <b>A₂ = 0.20 m²</b>. The air is incompressible, so <b>A₁v₁ = A₂v₂</b>. Find v₂.', 90, [0, 150, 1, 'speed v₂ (m/s)'],
        'v₂ = A₁v₁ ÷ A₂ = 0.30 × 60 ÷ 0.20 = 18 ÷ 0.20 = 90 m/s. Faster air has lower pressure, so the floor is sucked toward the track.', r4),
      chp('Smooth or turbulent?', 'Air (<b>ρ = 1.2 kg/m³</b>, viscosity <b>μ = 1.8 × 10⁻⁵ Pa·s</b>) flows at <b>60 m/s</b> past a car <b>3 m</b> long. Find <b>Re = ρvL/μ</b>. What kind of flow is it?', ['Re = 216: laminar', 'Re = 1.2 × 10⁷: laminar', 'Re = 1.2 × 10⁷: turbulent', 'Re = 3.9 × 10⁻³: laminar'], 3,
        'Re = 1.2 × 60 × 3 ÷ (1.8 × 10⁻⁵) = 216 ÷ (1.8 × 10⁻⁵) = 1.2 × 10⁷. Inertia outweighs viscosity by millions of times, so the flow is turbulent, with eddies in the wake.', r5),
      pic('Grip with downforce', 'The car\'s mass is <b>800 kg</b> and its tyres have <b>μ = 1.5</b>. In a fast corner the wings add <b>8 kN</b> of downforce. Find the largest sideways grip <b>F = μ(mg + F_down)</b> in kN (g = 10 m/s²).', 24, [0, 40, 0.5, 'grip (kN)'],
        'mg = 800 × 10 = 8000 N, so F = 1.5 × (8000 + 8000) = 1.5 × 16000 = 24000 N = 24 kN, twice the 12 kN the tyres could give without downforce.', r6),
      pic('Corner limit', 'With <b>no downforce</b>, only friction <b>μmg</b> holds the car on a curve of radius <b>r = 60 m</b>. With <b>μ = 1.5</b> and g = 10 m/s², find the top corner speed <b>v = √(μgr)</b>.', 30, [0, 60, 1, 'speed (m/s)'],
        'μmg = mv²/r gives v = √(μgr) = √(1.5 × 10 × 60) = √900 = 30 m/s. The mass cancels; downforce raises this limit because it presses the tyres harder without adding mass.', r7),
      chp('Wing for the track', 'A twisty street circuit has many <b>slow corners</b> and only <b>short straights</b>. Which rear-wing setting should the team choose?', ['Flat wing: low drag, little downforce', 'Steep wing: more downforce, more drag', 'Steep wing: more downforce, less drag', 'No wing: the tyres alone give the grip'], 2,
        'In slow corners the grip from downforce saves the most time, and on short straights the extra drag costs little top speed. A steeper wing always brings more drag with its downforce; at a track with long straights teams choose a flatter wing.', r8) ]);
})();
