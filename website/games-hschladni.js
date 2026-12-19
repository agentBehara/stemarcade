/* ================= HIGH SCHOOL · Physics · Oscillations & waves · Chladni plates (syllabus topic H85) =================
   A metal plate, driven at its centre by a signal generator, vibrates in a standing-wave mode; sand sprinkled on it
   is tossed about by the moving parts and settles on the nodal lines, where the plate stays still.
   Eight rounds: wave speed v = fλ, a higher frequency gives more nodal lines, node spacing λ/2, why sand goes to the
   nodes, why only resonant frequencies give a pattern, period T = 1/f, counting the nodal lines of a round plate,
   and doubling the frequency halves the wavelength.
   Motion: the plate's up and down parts swap slowly (the real 1000-Hz shaking slowed right down), most of the sand
   already lies on the nodal lines (so the picture is complete at time 0) while a few grains hop toward them. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Oscillations & Waves · Chladni Plates';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, METAL = '#4b5468', EDGE = '#2f3546', SAND = '#f3e2a8', WIRE = '#c8742c';
  const WV = TAU * 0.5;           // the plate's swing shown on screen: one slow cycle every 2 s
  const ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(13, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // a word or two drawn on the canvas, shrunk to fit maxW in any language
  const fit = (ctx, s, x, y, maxW, col = SOFT, size = 15, align = 'center') => { ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, align); };
  const data = (ctx, list, x = 530, y = 228, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));

  /* ---- plate modes: displacement w(u, v) with u, v in −1…1 (plate centre at 0, 0), largest |w| about 1 ----
     square plate: cos(mπa)cos(nπb) + s·cos(nπa)cos(mπb) with a, b in 0…1 (free edges);
     round plate: cos(nθ)·cos(k r), which has n straight nodal lines through the centre and a ring wherever k r = π/2, 3π/2 … */
  const wfun = M => M.kind === 'ci'
    ? (u, v) => Math.cos(M.n * Math.atan2(v, u)) * Math.cos(M.k * Math.hypot(u, v))
    : (u, v) => { const a = (u + 1) / 2, b = (v + 1) / 2, P = Math.PI; return (Math.cos(M.m * P * a) * Math.cos(M.n * P * b) + M.s * Math.cos(M.n * P * a) * Math.cos(M.m * P * b)) / (M.s ? 2 : 1); };
  const inside = (M, u, v, e = 0.97) => M.kind === 'ci' ? Math.hypot(u, v) <= e : Math.abs(u) <= e && Math.abs(v) <= e;
  // slide a point along the slope of |w| onto the nearest nodal line (Newton steps); null if it does not settle
  const settle = (M, f, u, v) => { const h = 1e-4;
    for (let i = 0; i < 14; i++) { const w = f(u, v), gu = (f(u + h, v) - f(u - h, v)) / (2 * h), gv = (f(u, v + h) - f(u, v - h)) / (2 * h), g2 = gu * gu + gv * gv; if (g2 < 1e-6) return null;
      let du = w * gu / g2, dv = w * gv / g2; const L = Math.hypot(du, dv); if (L > 0.05) { du *= 0.05 / L; dv *= 0.05 / L; } u -= du; v -= dv; if (!inside(M, u, v)) return null; }
    return Math.abs(f(u, v)) < 0.01 ? [u, v] : null; };
  const CACHE = {};
  const build = M => { const key = JSON.stringify(M); if (CACHE[key]) return CACHE[key]; const f = wfun(M), R = rng(M.seed || 7), on = [], drift = [];
    for (let i = 0; i < 2600 && on.length < 560; i++) { const u = R() * 2 - 1, v = R() * 2 - 1; if (!inside(M, u, v)) continue; const p = settle(M, f, u, v); if (p) on.push([p[0] + (R() - 0.5) * 0.014, p[1] + (R() - 0.5) * 0.014]); }
    for (let i = 0; i < 600 && drift.length < 46; i++) { const u = R() * 2 - 1, v = R() * 2 - 1; if (!inside(M, u, v, 0.92)) continue; const p = settle(M, f, u, v); if (p) drift.push([u, v, p[0], p[1], R()]); }
    return (CACHE[key] = { f, on, drift, shade:{} }); };
  // two cached pictures of the bent plate (raised parts light, lowered parts dark) and the same with the parts swapped
  const shade = (B, M, S) => { if (B.shade[S] !== undefined) return B.shade[S]; if (typeof document === 'undefined') return (B.shade[S] = null);
    const mk = sg => { const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), n = Math.ceil(S / 3);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const u = (i + 0.5) / n * 2 - 1, v = (j + 0.5) / n * 2 - 1; if (!inside(M, u, v, 1)) continue; const w = sg * B.f(u, v);
        g.fillStyle = w > 0 ? 'rgba(255,255,255,' + (0.30 * w).toFixed(3) + ')' : 'rgba(10,14,30,' + (-0.34 * w).toFixed(3) + ')'; g.fillRect(i * S / n, j * S / n, S / n + 0.6, S / n + 0.6); }
      return c; };
    return (B.shade[S] = [mk(1), mk(-1)]); };
  const SCAT = (() => { const R = rng(99), a = []; for (let i = 0; i < 300; i++) a.push([R() * 2 - 1, R() * 2 - 1, R() * TAU]); return a; })();

  /* ---- the plate seen from above: x, y top-left corner, S its size in pixels ----
     o.calm: no hopping grains (the round asks why the sand moves); o.scatter: no clear pattern, sand just shuffling */
  const plate = (ctx, x, y, S, M, o = {}) => { const t = now(), c = x + S / 2, d = y + S / 2, r = S / 2, round = M.kind === 'ci';
    const outline = () => { ctx.beginPath(); if (round) ctx.arc(c, d, r, 0, TAU); else U.rr(ctx, x, y, S, S, 6); };
    ctx.save(); ctx.fillStyle = 'rgba(40,40,60,.18)'; ctx.beginPath(); if (round) ctx.arc(c + 6, d + 8, r, 0, TAU); else U.rr(ctx, x + 6, y + 8, S, S, 6); ctx.fill();
    outline(); ctx.fillStyle = METAL; ctx.fill(); ctx.clip();
    const sw = Math.cos(WV * t);
    if (!o.scatter) { const B = build(M), sh = shade(B, M, S); if (sh) { ctx.globalAlpha = Math.max(0, sw); ctx.drawImage(sh[0], x, y, S, S); ctx.globalAlpha = Math.max(0, -sw); ctx.drawImage(sh[1], x, y, S, S); ctx.globalAlpha = 1; }
      ctx.fillStyle = SAND; ctx.beginPath(); B.on.forEach(([u, v]) => ctx.rect(c + u * r - 1.2, d + v * r - 1.2, 2.4, 2.4)); ctx.fill();
      if (!o.calm) { ctx.beginPath(); B.drift.forEach(([u0, v0, u1, v1, ph]) => { const p = (t * 0.11 + ph) % 1, k = ease(p / 0.8), u = u0 + (u1 - u0) * k, v = v0 + (v1 - v0) * k;
          if (p > 0.92) return; const hop = 5 * Math.min(1, Math.abs(B.f(u, v)) * 1.6) * Math.abs(Math.sin(t * 5 + ph * 40));
          ctx.rect(c + u * r - 1.3, d + v * r - 1.3 - hop, 2.6, 2.6); }); ctx.fill(); } }
    else { ctx.fillStyle = 'rgba(255,255,255,' + (0.05 + 0.04 * sw).toFixed(3) + ')'; ctx.fillRect(x, y, S, S);
      ctx.fillStyle = SAND; ctx.beginPath(); SCAT.forEach(([u, v, ph]) => { if (!inside(M, u, v)) return; ctx.rect(c + u * r - 1.2 + 1.6 * Math.sin(t * 2.1 + ph), d + v * r - 1.2 + 1.6 * Math.cos(t * 1.7 + ph * 1.3), 2.4, 2.4); }); ctx.fill(); }
    ctx.restore(); outline(); ctx.strokeStyle = EDGE; ctx.lineWidth = 3; ctx.stroke();
    // the bolt at the centre, where the vibrator under the plate holds and shakes it
    dot(ctx, c, d, '#9aa1b2', 7); dot(ctx, c, d, EDGE, 3); };

  /* ---- signal generator with a frequency display (f) and a knob; sweep: the knob turns slowly through its range ---- */
  const gen = (ctx, x, y, f, tx, ty, sweep) => { const t = now();
    ctx.strokeStyle = WIRE; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 120, y + 62); ctx.bezierCurveTo(x + 150, y + 62, tx - 40, ty + 30, tx, ty); ctx.stroke();
    ctx.fillStyle = '#e8ebf3'; U.rr(ctx, x, y, 128, 86, 10); ctx.fill(); ctx.strokeStyle = '#6b7184'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = '#1f2a24'; U.rr(ctx, x + 10, y + 10, 108, 30, 5); ctx.fill();
    if (f) txt(ctx, f + ' Hz', x + 64, y + 32, '#8df0b0', 17, 'center');
    else { ctx.strokeStyle = '#8df0b0'; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const X = x + 18 + i * 2.3, Y = y + 25 + 7 * Math.sin(i * 0.5 - t * 3); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); }
    const kx = x + 34, ky = y + 63, fr = sweep ? 0.5 - 0.5 * Math.cos(t * 0.45) : f ? Math.min(1, Math.max(0, Math.log(f / 100) / Math.log(30))) : 0.5, a = Math.PI * (0.75 + 1.5 * fr);
    dot(ctx, kx, ky, '#c9cfdc', 15); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(kx, ky, 15, 0, TAU); ctx.stroke(); line(ctx, kx, ky, kx + 12 * Math.cos(a), ky + 12 * Math.sin(a), '#2f3445', 3);
    dot(ctx, x + 84, y + 63, '#2f3445', 5); dot(ctx, x + 104, y + 63, RED, 5);
    fit(ctx, T('signal generator'), x + 64, y + 106, 140, SOFT, 14); };

  /* ---- a scale under the picture showing the slider value as a bar (its own scale, not the picture's) ---- */
  const ruler = (ctx, x0, x1, y, max, every, v, unit) => { const X = q => x0 + (x1 - x0) * q / max;
    ctx.fillStyle = '#eef0f6'; U.rr(ctx, x0 - 10, y - 18, x1 - x0 + 20, 54, 8); ctx.fill();
    const L = Math.max(0, Math.min(max, v)); ctx.fillStyle = 'rgba(58,47,176,.75)'; U.rr(ctx, x0, y - 9, Math.max(0.5, X(L) - x0), 12, 4); ctx.fill();
    line(ctx, x0, y + 4, x1, y + 4, SOFT, 2); for (let q = 0; q <= max + 1e-9; q += every) { const X0 = X(q); line(ctx, X0, y + 4, X0, y + 11, SOFT, 2); txt(ctx, fmt(q), X0, y + 28, SOFT, 13, 'center'); }
    txt(ctx, unit, x1 + 16, y + 9, SOFT, 14, 'left'); };

  /* ---- a travelling wave strip (x0…x1 at height y): wavelength lam px, crest speed spd px/s ---- */
  const strip = (ctx, x0, x1, y, lam, spd, amp = 22, col = ORG) => { const t = now();
    ctx.fillStyle = '#f4f6fb'; U.rr(ctx, x0 - 8, y - amp - 14, x1 - x0 + 16, 2 * amp + 28, 10); ctx.fill(); line(ctx, x0, y, x1, y, '#c3c8d6', 1.5);
    ctx.strokeStyle = col; ctx.lineWidth = 3.5; ctx.beginPath(); for (let X = x0; X <= x1; X += 3) { const Y = y - amp * Math.sin(TAU * (X - x0 - spd * t) / lam); X === x0 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); } ctx.stroke(); };
  // a dimension line between xa and xb at height y with a text above
  const dim = (ctx, xa, xb, y, s, col = BLU) => { arrow(ctx, (xa + xb) / 2, y, xa, y, col, 2); arrow(ctx, (xa + xb) / 2, y, xb, y, col, 2); line(ctx, xa, y - 7, xa, y + 7, col, 2); line(ctx, xb, y - 7, xb, y + 7, col, 2); txt(ctx, s, (xa + xb) / 2, y - 10, col, 16, 'center'); };

  /* ---- choice rounds: picture on the left (x < 500), four option boxes on the right ---- */
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 45, on ? '#fff' : INK, 20); fit(ctx, T(o), 572, y + 45, 345, on ? '#fff' : INK, 19, 'left'); }); };
    return r; };

  /* ---- the plate modes used by the rounds ---- */
  const M1 = { kind:'sq', m:4, n:2, s:1, seed:11 }, M2a = { kind:'sq', m:2, n:1, s:-1, seed:12 }, M3 = { kind:'sq', m:4, n:1, s:1, seed:13 }, M4 = { kind:'sq', m:3, n:2, s:1, seed:14 };
  const M6 = { kind:'sq', m:5, n:1, s:-1, seed:16 }, M7 = { kind:'ci', n:3, k:Math.PI / 2 / 0.28, seed:17 }, M8 = { kind:'sq', m:3, n:1, s:1, seed:18 }, MS = { kind:'sq', m:1, n:1, s:0 };
  const PX = 190, PY = 150, PS = 290;   // the big plate: x 190…480, y 150…440
  const big1 = (ctx, M, f, o) => { gen(ctx, 24, 300, f, PX + PS / 2, PY + PS / 2, o && o.sweep); plate(ctx, PX, PY, PS, M, o); };

  // R1: v = fλ; the travelling wave keeps its wavelength and its crests move at the speed set on the slider
  const r1 = (ctx, v) => { big1(ctx, M1, 1200); data(ctx, ['f = 1200 Hz', 'λ = 0.25 m']);
    const lam = 110, x0 = 540, x1 = 900; strip(ctx, x0, x1, 340, lam, Math.max(0, v) * 0.15); dim(ctx, x0 + 40, x0 + 40 + lam, 290, 'λ');
    const L = Math.min(1, Math.max(0, v) / 600) * 330; if (L > 3) arrow(ctx, 560, 410, 560 + L, 410, VIO, 4); txt(ctx, 'v', 548, 416, VIO, 18, 'right'); };
  // R2: a clear pattern at 400 Hz; at 1600 Hz the sand is still shuffling (no answer shown)
  const r2 = ctx => { plate(ctx, 40, 200, 200, M2a); plate(ctx, 280, 200, 200, MS, { scatter:true });
    txt(ctx, '400 Hz', 140, 186, INK, 20, 'center'); txt(ctx, '1600 Hz', 380, 186, INK, 20, 'center'); txt(ctx, '?', 380, 448, VIO, 34, 'center');
    arrow(ctx, 196, 179, 322, 179, ORG, 3); };
  // R3: side view of the bent plate: standing wave, sand piles at the nodes, λ marked; the slider fills a separate scale
  const r3 = (ctx, v) => { big1(ctx, M3, null); const t = now(), x0 = 540, x1 = 900, y = 340, lam = 180, A = 26, sw = Math.cos(WV * t);
    ctx.strokeStyle = '#b9b2d6'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]); [-1, 1].forEach(sg => { ctx.beginPath(); for (let X = x0; X <= x1; X += 3) { const Y = y + sg * A * Math.sin(TAU * (X - x0) / lam); X === x0 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); } ctx.stroke(); }); ctx.setLineDash([]);
    ctx.strokeStyle = METAL; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); for (let X = x0; X <= x1; X += 3) { const Y = y - A * sw * Math.sin(TAU * (X - x0) / lam); X === x0 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); } ctx.stroke(); ctx.lineCap = 'butt';
    for (let X = x0; X <= x1 + 1; X += lam / 2) { ctx.fillStyle = SAND; ctx.beginPath(); ctx.ellipse(X, y - 4, 9, 5, 0, Math.PI, TAU); ctx.fill(); ctx.strokeStyle = '#b89a54'; ctx.lineWidth = 1; ctx.stroke(); dot(ctx, X, y, RED, 3.5); }
    dim(ctx, x0, x0 + lam, 282, 'λ = 30 cm'); fit(ctx, T('nodal line'), x0 + lam / 2, y + 44, 120, RED, 13);
    ruler(ctx, 560, 880, 440, 50, 10, v, 'cm'); };
  // R4: the pattern with the plate swinging slowly, no hopping grains (the question is why the sand goes there)
  const r4 = ctx => { big1(ctx, M4, 900, { calm:true }); fit(ctx, T('sand'), PX + PS / 2, PY + PS + 34, 200, SOFT, 15); };
  // R5: a slow sweep of the generator; the sand just shuffles
  const r5 = ctx => { big1(ctx, MS, null, { scatter:true, sweep:true }); txt(ctx, '200 Hz → 2000 Hz', PX + PS / 2, PY + PS + 34, INK, 18, 'center'); };
  // R6: T = 1/f; an oscilloscope trace drawn by a moving spot, and the slider value on a time scale
  const r6 = (ctx, v) => { big1(ctx, M6, 1250); data(ctx, ['f = 1250 Hz']); const t = now(), x0 = 540, x1 = 900, y0 = 262, y1 = 402, ym = (y0 + y1) / 2;
    ctx.fillStyle = '#16241c'; U.rr(ctx, x0 - 8, y0 - 8, x1 - x0 + 16, y1 - y0 + 16, 10); ctx.fill();
    for (let i = 1; i < 8; i++) line(ctx, x0 + (x1 - x0) * i / 8, y0, x0 + (x1 - x0) * i / 8, y1, 'rgba(141,240,176,.15)', 1); for (let j = 1; j < 4; j++) line(ctx, x0, y0 + (y1 - y0) * j / 4, x1, y0 + (y1 - y0) * j / 4, 'rgba(141,240,176,.15)', 1);
    const Y = X => ym - 50 * Math.sin(TAU * 4 * (X - x0) / (x1 - x0)), sx = x0 + (x1 - x0) * ((t / 3) % 1);
    ctx.strokeStyle = 'rgba(141,240,176,.45)'; ctx.lineWidth = 2.5; ctx.beginPath(); for (let X = x0; X <= x1; X += 2) X === x0 ? ctx.moveTo(X, Y(X)) : ctx.lineTo(X, Y(X)); ctx.stroke();
    ctx.strokeStyle = '#8df0b0'; ctx.lineWidth = 3; ctx.beginPath(); for (let X = Math.max(x0, sx - 90); X <= sx; X += 2) X <= Math.max(x0, sx - 90) ? ctx.moveTo(X, Y(X)) : ctx.lineTo(X, Y(X)); ctx.stroke(); dot(ctx, sx, Y(sx), '#e9fff0', 4.5);
    fit(ctx, T('oscilloscope'), (x0 + x1) / 2, y1 + 26, 300, SOFT, 14); ruler(ctx, 560, 880, 458, 5, 1, v, 'ms'); };
  // R7: a round plate with 3 straight nodal lines and 2 rings
  const r7 = ctx => { gen(ctx, 24, 300, null, 335, 300); plate(ctx, 185, 150, 300, M7); };
  // R8: the 800-Hz wave with its wavelength marked; the slider sets a bar on a metre scale
  const r8 = (ctx, v) => { big1(ctx, M8, 800); data(ctx, ['800 Hz: λ = 0.4 m', '1600 Hz: λ = ?']); const x0 = 540, x1 = 900, lam = 150; strip(ctx, x0, x1, 350, lam, 40, 22, ORG); dim(ctx, x0 + 30, x0 + 30 + lam, 302, 'λ = 0.4 m', ORG);
    txt(ctx, '800 Hz', x1, 302, ORG, 15, 'right'); ruler(ctx, 560, 880, 446, 1, 0.2, v, 'm'); };

  /* ================= H85 · Chladni plates ================= */
  G('osc')('H85', 'hschladni', '🔊', 'Chladni Plates', 'Standing Waves on a Plate: v = fλ, Nodes λ/2 Apart',
    'A metal plate held at its centre and shaken by a vibrator at frequency f carries bending waves that reflect from its edges. At a <b>natural (resonant) frequency</b> the reflections add in step and make a <b>standing wave</b>: some lines on the plate, the <b>nodal lines</b>, stay still, while the parts between them (the antinodes) move up and down the most. Sand tossed about by the moving parts comes to rest on the nodal lines and draws the pattern. The waves obey <b>v = fλ</b>, neighbouring nodal lines are <b>λ/2</b> apart, and one vibration takes <b>T = 1/f</b>. With the wave speed fixed, a higher frequency gives a shorter wavelength, so more nodal lines fit on the plate. (On a real plate the speed of bending waves also rises a little with frequency, but the pattern still gets finer.)',
    'v = fλ      λ = v ÷ f      node spacing = λ/2      T = 1/f      doubling f (same v) halves λ',
    'Use v = fλ for speeds and wavelengths, and remember that neighbouring nodes are half a wavelength apart. For a period in milliseconds, work out 1/f in seconds and multiply by 1000.',
    'Stretch a balloon over a bowl, sprinkle a little salt on it, and play a steady tone from a phone speaker beside it. Keep the volume low and change the pitch slowly: the salt dances, then settles into a pattern only at certain notes.',
    [ pic('Wave speed on the plate', 'A signal generator shakes the plate at <b>1200 Hz</b>, and the bending wave on the plate has a wavelength of <b>0.25 m</b>. Set the speed of the wave on the plate.', 300, [0, 600, 10, 'wave speed (m/s)'],
        'v = fλ = 1200 × 0.25 = 300 m/s: every second 1200 waves, each 0.25 m long, pass any point on the plate.', r1),
      chp('Turn up the frequency', 'The plate shows a clear pattern at <b>400 Hz</b>. The generator is turned up to <b>1600 Hz</b>, where the plate resonates again. How does the sand pattern change?', ['More nodal lines, closer together', 'Fewer nodal lines, further apart', 'Same pattern, just shaking harder', 'All the sand slides to the edges'], 1,
        'A higher frequency means a shorter wavelength (λ = v ÷ f), and neighbouring nodal lines are only λ/2 apart. Going from 400 Hz to 1600 Hz makes the waves much shorter, so many more nodal lines fit on the plate, closer together.', r2),
      pic('Node spacing', 'Seen from the side, the vibrating plate bends into a standing wave with a wavelength of <b>30 cm</b>. How far apart are two neighbouring nodal lines, in cm?', 15, [0, 50, 0.5, 'node spacing (cm)'],
        'One wavelength of a standing wave holds two loops, and a node sits at each end of every loop, so the node spacing = λ/2 = 30 ÷ 2 = 15 cm.', r3),
      chp('Why the sand moves', 'Sand sprinkled evenly over the plate ends up only on the <b>nodal lines</b>, where the plate does not move. Why does it gather there?', ['Moving parts toss it; at nodes it rests', 'Nodal lines are magnetic and pull it', 'It rolls downhill into dips in the metal', 'Air from the vibrator blows it into lines'], 1,
        'Where the plate moves up and down (the antinodes), grains are thrown into the air again and again and land somewhere new. Only on a nodal line does the plate stay still, so nothing throws them any more and they pile up there.', r4),
      chp('Only at resonance', 'The generator is swept slowly from <b>200 Hz</b> to <b>2000 Hz</b>. The sand forms a sharp pattern only at a few frequencies and just shuffles about in between. Why?', ['Only natural frequencies build a standing wave', 'The vibrator is only loud at those frequencies', 'The sand is too heavy at other frequencies', 'The plate only warms up at those frequencies'], 1,
        'Waves bounce back from the edges of the plate. Only at a natural frequency, when the half-wavelengths fit the plate exactly, do the reflections add in step and build a large standing wave (resonance). In between they partly cancel, the plate hardly moves, and no clear nodal lines form.', r5),
      pic('One vibration', 'At <b>1250 Hz</b> the plate goes up and down 1250 times every second. How long does one vibration take, in milliseconds?', 0.8, [0, 5, 0.1, 'period (ms)'],
        'T = 1/f = 1 ÷ 1250 = 0.0008 s, and 0.0008 × 1000 = 0.8 ms.', r6),
      pic('Count the lines', 'A round plate shows this sand pattern. Count its nodal lines: each straight line right across the plate counts <b>once</b>, and so does each ring.', 5, [0, 12, 1, 'nodal lines'],
        'There are 3 straight lines through the centre (they make 6 spokes, but each line goes right across) and 2 rings, so 3 + 2 = 5 nodal lines.', r7),
      pic('Double the frequency', 'At <b>800 Hz</b> the wave on a plate has a wavelength of <b>0.4 m</b>. The frequency is doubled to <b>1600 Hz</b>, and the wave speed stays the same. Set the new wavelength, in m.', 0.2, [0, 1, 0.05, 'wavelength (m)'],
        'v = fλ = 800 × 0.4 = 320 m/s. At 1600 Hz, λ = v ÷ f = 320 ÷ 1600 = 0.2 m: doubling the frequency halves the wavelength.', r8) ]);
})();
