/* ================= HIGH SCHOOL · Real world · Civil & Water: the escalator (syllabus topic H128) =================
   An escalator is a loop of steps on a step chain. Each step has a front wheel on the chain track and a rear wheel on a
   second (trailer) track; the two tracks are offset so the tread always stays level, and the steps fold from stairs into
   a flat walkway at the landings. A motor drives the chain round a sprocket at the top and lifts the riders at a steady
   speed. Eight rounds: ride time t = L ÷ v with L = h ÷ sin θ, walking up (speeds add), walking down the up escalator
   (speeds subtract), lifting power P = mg × v sin θ, motor input at 75 % efficiency, why the steps stay level, why the
   handrail runs at the step speed, and the capacity in people per hour.
   Motion rules: the steps, chain, handrail and sprockets run at one fixed demo speed (the given 0.5 m/s, scaled up by a
   fixed factor, so the animation never times the answer); walkers move at the given walking speeds; riders ride along.
   Slider-driven parts only draw the student's own value (stopwatch sweep, power needle, capacity bar) in neutral colours.
   Nothing stops, lines up or changes colour at the correct value. Placed in Real World → Civil & Water. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Civil & Water · Escalators';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const STEP = '#b9bfcc', STEP2 = '#7d8496', TREAD = '#5d6475', EDGE = '#e8c547', CHAINC = '#3d5f9e', TRAILC = '#c46a24',
    CONC = '#c8cad1', CONC2 = '#9da2ae', TRUSS = '#eef0f5', TRUSS2 = '#c9ced9', RAIL = '#2f3445', GLASS = 'rgba(140,190,230,.16)';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // a part label with a thin leader line; long labels wrap inside maxW and shrink if one word is still too wide
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 110) => { line(ctx, px, py, lx + (side === 'r' ? -4 : 4), ly - 5, '#6f748a', 1.5); dot(ctx, px, py, '#6f748a', 3);
    const s = T(key); ctx.save(); ctx.font = FONT(14); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur);
    const wide = Math.max(...rows.map(r => ctx.measureText(r).width)); ctx.restore(); const sz = wide > maxW ? Math.max(10, Math.floor(14 * maxW / wide)) : 14;
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 16, '#3f4456', sz, side === 'r' ? 'left' : 'right')); };
  const data = (ctx, list, x = 706, y = 226, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 29, col, 18));

  /* ---- geometry, in metres with y up: rise 6 m at 30°, so 12 m along the slope; 3 m flat landings ---- */
  const RISE = 6, ANG = Math.PI / 6, RUN = RISE / Math.tan(ANG), LAND = 3, RF = 1.5, GAP = 1.0, XE = RUN + LAND, TRD = 0.24;
  // the upper (carrying) run of the chain: flat, a rounded bend, the 30° slope, a rounded bend, flat
  const UP = (() => { const d = RF * Math.tan(ANG / 2), p = [[-LAND, 0]];
    for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + ANG * i / 8; p.push([-d + RF * Math.cos(a), RF + RF * Math.sin(a)]); }
    for (let i = 0; i <= 8; i++) { const a = Math.PI / 2 + ANG * (1 - i / 8); p.push([RUN + d + RF * Math.cos(a), RISE - RF + RF * Math.sin(a)]); }
    p.push([XE, RISE]); return p; })();
  // a closed loop: the upper run, a half turn down at the right end, the return run underneath (gap g), a half turn up at the left end.
  // rot is the turn of a step on screen (0 level on top, π upside down underneath)
  const loop = (upper, g) => { const pts = [], add = (x, y, r) => pts.push([x, y, r]), n = upper.length, a = upper[n - 1], b = upper[0];
    upper.forEach(([x, y]) => add(x, y, 0));
    for (let i = 1; i < 16; i++) { const f = i / 16, t = Math.PI / 2 - Math.PI * f; add(a[0] + g / 2 * Math.cos(t), a[1] - g / 2 + g / 2 * Math.sin(t), Math.PI * f); }
    for (let i = n - 1; i >= 0; i--) add(upper[i][0], upper[i][1] - g, Math.PI);
    for (let i = 1; i < 16; i++) { const f = i / 16, t = -Math.PI / 2 - Math.PI * f; add(b[0] + g / 2 * Math.cos(t), b[1] - g / 2 + g / 2 * Math.sin(t), Math.PI + Math.PI * f); }
    add(b[0], b[1], TAU);
    const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    let upLen = 0; for (let i = 1; i < n; i++) upLen += Math.hypot(upper[i][0] - upper[i - 1][0], upper[i][1] - upper[i - 1][1]);
    const tot = cum[cum.length - 1];
    const at = s => { s = ((s % tot) + tot) % tot; let lo = 0, hi = cum.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] <= s) lo = m; else hi = m; }
      const f = (s - cum[lo]) / Math.max(1e-9, cum[hi] - cum[lo]), p = pts[lo], q = pts[hi]; return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, p[2] + (q[2] - p[2]) * f]; };
    return { pts, tot, upLen, at }; };
  const CHN = loop(UP, GAP);
  const NS = Math.round(CHN.tot / 0.4), SP = CHN.tot / NS;          // steps about 0.4 m apart along the chain
  // handrail: about 0.95 m above the treads, with a half-round newel at each end
  const HRH = TRD + 0.95, HRL = (() => { const p = UP.map(([x, y]) => [x, y + HRH]); p[0][0] = -LAND + 0.55; p[p.length - 1][0] = XE - 0.55; return loop(p, 0.55); })();
  const KDEMO = 1.6;            // the demo runs 1.6 × faster than real life (never times an answer)
  // where a point of the upper run is, as an arc length: the comb plates are at x = −2.6 m and x = XE − 0.4 m
  const sOfX = x => { let s = 0; for (let i = 1; i < UP.length; i++) { const [x0, y0] = UP[i - 1], [x1, y1] = UP[i], L = Math.hypot(x1 - x0, y1 - y0);
    if (x <= x1) return s + L * cl((x - x0) / (x1 - x0), 0, 1); s += L; } return s; };
  const SA = sOfX(-2.5), SB = sOfX(XE - 0.5);
  // step shape in its own frame (metres, x along travel, y down), front (chain) wheel at the origin, rear (trailer) wheel at (−0.30, 0.12)
  const BODY = [[0.03, -TRD], [-0.37, -TRD], [-0.37, -0.05], [-0.30, 0.12], [0.03, 0.02]], RW = [-0.30, 0.12];

  /* ---- the view: ox, oy (screen point of the world origin), sc (px per metre) ---- */
  const V = (ox, oy, sc) => ({ ox, oy, sc, X:x => ox + sc * x, Y:y => oy - sc * y });
  const VS = V(180, 444, 31), VC = V(119, 441, 26);                    // slider rounds, choice rounds
  const pathW = (ctx, v, pts, dx = 0, dy = 0) => { ctx.beginPath(); pts.forEach((p, i) => { const x = v.X(p[0] + dx), y = v.Y(p[1] + dy); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); };
  const SHIRT = ['#5fa8e0', '#e86a6a', '#7dc27a', '#f2a541', '#b98ee0', '#4fb7a8', '#d97fb0'];
  // a simple rider: feet at (fx, fy) on screen, h = 1 m in px, dir +1 faces right; ph: walking phase (null = standing), hand: screen point on the rail
  const rider = (ctx, fx, fy, h, col, dir = 1, ph = null, hand = null) => { const sw = ph == null ? 0.07 : 0.16 * Math.sin(ph), lw = Math.max(2, h * 0.11);
    ctx.lineCap = 'round'; line(ctx, fx, fy - 0.85 * h, fx + (0.07 + sw) * h * dir, fy, '#3f4456', lw); line(ctx, fx, fy - 0.85 * h, fx - (0.05 + sw) * h * dir, fy, '#3f4456', lw);
    ctx.fillStyle = col; U.rr(ctx, fx - 0.17 * h, fy - 1.42 * h, 0.34 * h, 0.62 * h, 0.12 * h); ctx.fill();
    circ(ctx, fx + 0.02 * h * dir, fy - 1.56 * h, 0.12 * h, '#e9b98f');
    if (hand) line(ctx, fx + 0.05 * h * dir, fy - 1.3 * h, hand[0], hand[1], '#e9b98f', Math.max(1.5, h * 0.07));
    ctx.lineCap = 'butt'; };

  /* ---- the cut-away escalator ----
     o.riders(k): true if step k carries a rider; o.walk: { v (m/s over the ground, + up, − down), rel (m/s against the steps) };
     o.spd: demo chain speed in m/s on screen; o.wheels: draw the wheels and both tracks boldly (close-up). */
  const escalator = (ctx, v, o = {}) => { const t = now(), sc = v.sc, spd = o.spd != null ? o.spd : 0.5 * KDEMO, sh = spd * t, X = v.X, Y = v.Y, bold = !!o.wheels;
    // building: machine pits behind, floor slabs at both landings
    ctx.fillStyle = '#f1efe9'; ctx.fillRect(X(-4.6), Y(TRD), (2.9) * sc, 1.9 * sc); ctx.fillRect(X(XE - 2.6), Y(RISE + TRD), 4.2 * sc, 2.7 * sc);
    // truss behind the loop, with light diagonals
    ctx.fillStyle = TRUSS; pathW(ctx, v, UP, 0, -0.1); for (let i = UP.length - 1; i >= 0; i--) ctx.lineTo(X(UP[i][0]), Y(UP[i][1] - GAP - 0.55)); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = TRUSS2; ctx.lineWidth = 1.2; for (let i = 0; i <= 14; i++) { const x0 = -1.2 + i * 0.85; if (x0 > RUN + 0.6) break; const y0 = x0 * Math.tan(ANG);
      ctx.beginPath(); ctx.moveTo(X(x0), Y(y0 - 0.15)); ctx.lineTo(X(x0 + 0.85), Y((x0 + 0.85) * Math.tan(ANG) - GAP - 0.45)); ctx.stroke(); }
    // glass balustrade between the treads and the handrail (the close-up leaves out the balustrade and handrail)
    if (!bold) { ctx.fillStyle = GLASS; pathW(ctx, v, UP.map(([x, y]) => [cl(x, -LAND + 0.55, XE - 0.55), y]), 0, HRH - 0.05); for (let i = UP.length - 1; i >= 0; i--) ctx.lineTo(X(cl(UP[i][0], -LAND + 0.55, XE - 0.55)), Y(UP[i][1] + TRD + 0.05)); ctx.closePath(); ctx.fill(); }
    // tracks: the chain track (front wheels) and the offset trailer track (rear wheels), on both runs
    const up = UP, lo = UP.map(([x, y]) => [x, y - GAP]);
    ctx.lineJoin = 'round'; ctx.strokeStyle = CHAINC; ctx.lineWidth = bold ? 6 : 2.5; pathW(ctx, v, up, 0, -0.07); ctx.stroke(); pathW(ctx, v, lo, 0, 0.07); ctx.stroke();
    ctx.strokeStyle = TRAILC; pathW(ctx, v, up, RW[0], -RW[1] - 0.07); ctx.stroke(); pathW(ctx, v, lo, -RW[0], RW[1] + 0.07); ctx.stroke();
    // the step chain itself, moving round the loop
    ctx.strokeStyle = '#2a2f3d'; ctx.lineWidth = bold ? 4 : 1.6; ctx.setLineDash([sc * 0.12, sc * 0.08]); ctx.lineDashOffset = -sh * sc; pathW(ctx, v, CHN.pts); ctx.closePath(); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    // sprockets at both ends (the top one is driven by the motor)
    const spro = (cx, cy) => { const R = GAP / 2 * sc; circ(ctx, X(cx), Y(cy), R * 0.92, '#dfe3ec', '#5d6475', 2); const a0 = sh / (GAP / 2);
      for (let k = 0; k < 6; k++) { const a = a0 + k * TAU / 6; line(ctx, X(cx), Y(cy), X(cx) + R * 0.85 * Math.cos(a), Y(cy) + R * 0.85 * Math.sin(a), '#5d6475', 2); } circ(ctx, X(cx), Y(cy), R * 0.18, '#5d6475'); };
    spro(XE, RISE - GAP / 2); spro(-LAND, -GAP / 2);
    // motor and drive chain under the top landing (left out of the close-up)
    if (!bold) { const mx = X(XE - 1.75), my = Y(RISE - 1.75), mr = 0.16 * sc;
    ctx.strokeStyle = '#3f4456'; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.lineDashOffset = -sh * sc * 0.5; ctx.beginPath(); ctx.moveTo(mx, my - mr); ctx.lineTo(X(XE), Y(RISE - GAP / 2) - GAP / 2 * sc * 0.6);
    ctx.moveTo(mx, my + mr); ctx.lineTo(X(XE), Y(RISE - GAP / 2) + GAP / 2 * sc * 0.6); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    ctx.fillStyle = '#7d8496'; U.rr(ctx, mx - 0.75 * sc, my - 0.32 * sc, 0.75 * sc, 0.64 * sc, 0.1 * sc); ctx.fill(); ctx.fillStyle = '#5d6475'; ctx.fillRect(mx - 0.62 * sc, my - 0.32 * sc, 0.08 * sc, 0.64 * sc); ctx.fillRect(mx - 0.42 * sc, my - 0.32 * sc, 0.08 * sc, 0.64 * sc);
    circ(ctx, mx, my, mr, '#c9cfdc', RAIL, 2); const ma = sh / 0.16; line(ctx, mx, my, mx + mr * Math.cos(ma), my + mr * Math.sin(ma), RAIL, 2); }
    // the steps: return run first, then the carrying run from the bottom up so each upper step covers the one below
    const list = []; for (let k = 0; k < NS; k++) { const s = fr((k * SP + sh) / CHN.tot) * CHN.tot; list.push([k, s, CHN.at(s)]); }
    const drawStep = ([k, s, [x, y, r]], full) => { ctx.save(); ctx.translate(X(x), Y(y)); ctx.rotate(r); ctx.scale(sc, sc);
      ctx.fillStyle = full ? STEP : '#cdd1db'; ctx.beginPath(); BODY.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = STEP2; ctx.lineWidth = 1.2 / sc; ctx.stroke();
      if (full) { ctx.fillStyle = TREAD; ctx.fillRect(-0.37, -TRD, 0.40, 0.045); ctx.fillStyle = EDGE; ctx.fillRect(-0.37, -TRD, 0.05, 0.045); ctx.fillRect(-0.02, -TRD, 0.05, 0.045); }
      if (full || bold) { ctx.fillStyle = CHAINC; ctx.beginPath(); ctx.arc(0, 0, bold ? 0.07 : 0.065, 0, TAU); ctx.fill(); ctx.fillStyle = TRAILC; ctx.beginPath(); ctx.arc(RW[0], RW[1], bold ? 0.07 : 0.065, 0, TAU); ctx.fill();
        if (bold) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 0.022, 0, TAU); ctx.arc(RW[0], RW[1], 0.022, 0, TAU); ctx.fill(); } }
      ctx.restore(); };
    list.filter(e => e[1] > CHN.upLen).forEach(e => drawStep(e, false));
    const top = list.filter(e => e[1] <= CHN.upLen).sort((a, b) => a[1] - b[1]); top.forEach(e => drawStep(e, true));
    // floor slabs and comb plates (they hide the steps turning under the landings)
    ctx.fillStyle = CONC; ctx.fillRect(X(-6), Y(TRD), (6 - 2.6) * sc, 0.4 * sc); ctx.fillRect(X(XE - 0.4), Y(RISE + TRD), 4.4 * sc, 0.4 * sc);
    ctx.strokeStyle = CONC2; ctx.lineWidth = 1.5; ctx.strokeRect(X(-6), Y(TRD), (6 - 2.6) * sc, 0.4 * sc); ctx.strokeRect(X(XE - 0.4), Y(RISE + TRD), 4.4 * sc, 0.4 * sc);
    ctx.fillStyle = '#4a4f63'; ctx.beginPath(); ctx.moveTo(X(-2.6), Y(TRD)); ctx.lineTo(X(-2.3), Y(TRD)); ctx.lineTo(X(-2.6), Y(TRD) + 0.12 * sc); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(X(XE - 0.4), Y(RISE + TRD)); ctx.lineTo(X(XE - 0.7), Y(RISE + TRD)); ctx.lineTo(X(XE - 0.4), Y(RISE + TRD) + 0.12 * sc); ctx.closePath(); ctx.fill();
    // handrail: a thick dark band whose light marks move with the steps
    if (!bold) { ctx.strokeStyle = RAIL; ctx.lineWidth = Math.max(3, 0.09 * sc); pathW(ctx, v, HRL.pts); ctx.closePath(); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = Math.max(1, 0.03 * sc); ctx.setLineDash([sc * 0.25, sc * 0.55]); ctx.lineDashOffset = -sh * sc; pathW(ctx, v, HRL.pts); ctx.closePath(); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    // newel posts down to the floors
    line(ctx, X(-LAND + 0.55), Y(HRH - 0.55), X(-LAND + 0.55), Y(TRD), '#9aa1b2', 2); line(ctx, X(XE - 0.55), Y(RISE + HRH - 0.55), X(XE - 0.55), Y(RISE + TRD), '#9aa1b2', 2); }
    // riders standing on their steps (fading in and out at the comb plates), and any walker
    const fadeA = s => cl(Math.min((s - SA) / 0.5, (SB - s) / 0.5), 0, 1);
    const handAt = x => { const xx = cl(x, -LAND + 0.6, XE - 0.6); let y = 0; for (let i = 1; i < UP.length; i++) if (xx <= UP[i][0]) { const [x0, y0] = UP[i - 1], [x1, y1] = UP[i]; y = y0 + (y1 - y0) * (xx - x0) / (x1 - x0); break; } return [X(xx), Y(y + HRH)]; };
    if (o.riders) top.forEach(([k, s, [x, y]]) => { if (!o.riders(k)) return; const a = fadeA(s); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
      const fx = x - 0.17, fy = y + TRD; rider(ctx, X(fx), Y(fy), sc, SHIRT[k % SHIRT.length], 1, null, handAt(fx + 0.28)); ctx.restore(); });
    if (o.walk) { const w = o.walk, Lr = SB - SA, p = fr(t * Math.abs(w.v) * KDEMO / Lr), s = w.v > 0 ? SA + p * Lr : SB - p * Lr, [x, y] = CHN.at(s), a = fadeA(s);
      ctx.save(); ctx.globalAlpha = Math.max(a, 0); rider(ctx, X(x - 0.17), Y(y + TRD), sc, '#d9473f', w.v > 0 ? 1 : -1, t * TAU * w.rel * KDEMO / 0.7, null); ctx.restore(); } };

  // the rise and the angle, drawn on the slider-round view
  const dims = (ctx, v, showAngle = true, showRise = true) => { const X = v.X, Y = v.Y;
    if (showRise) { const x = X(XE + 2.3); line(ctx, x, Y(TRD), x, Y(RISE + TRD), SOFT, 1.5); line(ctx, x - 7, Y(TRD), x + 7, Y(TRD), SOFT, 1.5); line(ctx, x - 7, Y(RISE + TRD), x + 7, Y(RISE + TRD), SOFT, 1.5);
      ctx.setLineDash([4, 4]); line(ctx, X(0.6), Y(TRD), x, Y(TRD), '#b5b9c7', 1); ctx.setLineDash([]); txt(ctx, '6 m', x - 8, Y(RISE / 2 + TRD) + 6, INK, 17, 'right'); }
    if (showAngle) { const cx = X(1.6), cy = Y(1.6 * Math.tan(ANG) - 0.95), R = 2.4 * v.sc; ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + R * 1.15, cy); ctx.moveTo(cx, cy); ctx.lineTo(cx + R * 1.15 * Math.cos(ANG), cy - R * 1.15 * Math.sin(ANG)); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.7, -ANG, 0); ctx.stroke(); txt(ctx, '30°', cx + R * 0.78, cy - 6, VIO, 16); } };

  /* ---- slider readouts (they show only the student's own value, in neutral colours) ---- */
  const stopwatch = (ctx, x, y, R, val, max, marks) => { const t = now(); circ(ctx, x, y, R, '#fff', '#4a4f63', 4); ctx.fillStyle = '#4a4f63'; U.rr(ctx, x - 9, y - R - 16, 18, 12, 3); ctx.fill();
    const a0 = -Math.PI / 2, a1 = a0 + cl(val, 0, max) / max * TAU;
    ctx.fillStyle = 'rgba(123,92,255,.20)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 5, a0, a1); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 12; k++) { const a = a0 + k / 12 * TAU; line(ctx, x + (R - 9) * Math.cos(a), y + (R - 9) * Math.sin(a), x + (R - 2) * Math.cos(a), y + (R - 2) * Math.sin(a), '#4a4f63', 2); }
    marks.forEach(m => { const a = a0 + m / max * TAU; txt(ctx, String(m), x + (R - 24) * Math.cos(a), y + (R - 24) * Math.sin(a) + 5, SOFT, 14, 'center'); });
    line(ctx, x, y, x + (R - 14) * Math.cos(a1), y + (R - 14) * Math.sin(a1), VIO, 4); dot(ctx, x, y, VIO, 5);
    // a small seconds tick that runs all the time (same for every value)
    const b = a0 + fr(t / 4) * TAU; line(ctx, x, y, x + 16 * Math.cos(b), y + 16 * Math.sin(b), '#9aa0b5', 2); txt(ctx, 's', x, y + R + 22, SOFT, 15, 'center'); };
  const meter = (ctx, x, y, R, val, max, marks, unit) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, R, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#4a4f63'; ctx.lineWidth = 3; ctx.stroke();
    for (let k = 0; k <= max; k++) { const a = Math.PI + k / max * Math.PI; line(ctx, x + (R - (marks.includes(k) ? 13 : 7)) * Math.cos(a), y + (R - (marks.includes(k) ? 13 : 7)) * Math.sin(a), x + (R - 2) * Math.cos(a), y + (R - 2) * Math.sin(a), '#4a4f63', 2); }
    marks.forEach(m => { const a = Math.PI + m / max * Math.PI; txt(ctx, String(m), x + (R - 27) * Math.cos(a), y + (R - 30) * Math.sin(a) + (Math.abs(Math.cos(a)) > 0.9 ? -8 : 10), SOFT, 14, 'center'); });
    const a = Math.PI + cl(val, 0, max) / max * Math.PI; line(ctx, x, y, x + (R - 10) * Math.cos(a), y + (R - 10) * Math.sin(a), VIO, 4); dot(ctx, x, y, VIO, 6); txt(ctx, unit, x, y + 24, SOFT, 15, 'center'); };

  /* ---- choice boxes on the right: 20 px if it fits, else 17 px, else two lines at 17 px (smaller only if still too long) ---- */
  const fit = (ctx, s, W) => { ctx.save(); ctx.font = FONT(20); const w20 = ctx.measureText(s).width; ctx.font = FONT(17); const w17 = ctx.measureText(s).width;
    if (w20 <= W) { ctx.restore(); return { sz:20, rows:[s] }; } if (w17 <= W) { ctx.restore(); return { sz:17, rows:[s] }; }
    const ws = s.split(' '); let best = null;
    for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (!best || m < best.m) best = { m, rows:[a, b] }; }
    ctx.restore(); if (!best) return { sz:Math.max(11, Math.floor(17 * W / w17)), rows:[s] };
    return { sz:best.m <= W ? 17 : Math.max(11, Math.floor(17 * W / best.m)), rows:best.rows }; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK; txt(ctx, 'ABCD'[i], 540, y + 45, col, 20); const f = fit(ctx, T(o), 345);
      if (f.rows.length === 1) txt(ctx, f.rows[0], 572, y + 44, col, f.sz); else f.rows.forEach((s, j) => txt(ctx, s, 572, y + 32 + j * (f.sz + 5), col, f.sz)); }); };
    r._fit = fit; return r; };

  /* ---- round pictures ---- */
  const few = k => k % 4 === 0, many = k => k % 3 !== 0, all = () => true;
  // R1: riders standing still; the stopwatch shows the time set
  const r1 = (ctx, v) => { escalator(ctx, VS, { riders:few }); dims(ctx, VS);
    data(ctx, ['h = 6 m', 'θ = 30°', 'v = 0.5 m/s']); stopwatch(ctx, 810, 400, 66, v, 60, [0, 15, 30, 45]); };
  // R2: one rider walks up the moving steps
  const r2 = (ctx, v) => { escalator(ctx, VS, { riders:few, walk:{ v:1.25, rel:0.75 } }); dims(ctx, VS, false, false);
    data(ctx, ['L = 12 m', 'v = 0.5 m/s', 'u = 0.75 m/s']); stopwatch(ctx, 810, 400, 66, v, 30, [0, 10, 20]); };
  // R3: one rider walks down against the up-moving steps
  const r3 = (ctx, v) => { escalator(ctx, VS, { riders:few, walk:{ v:-0.25, rel:0.75 } }); dims(ctx, VS, false, false);
    data(ctx, ['L = 12 m', 'v = 0.5 m/s', 'u = 0.75 m/s']); stopwatch(ctx, 810, 400, 66, v, 120, [0, 30, 60, 90]); };
  // R4: a crowded escalator; the meter shows the power set
  const r4 = (ctx, v) => { escalator(ctx, VS, { riders:many }); dims(ctx, VS);
    data(ctx, ['m = 20 × 60 kg', 'v = 0.5 m/s', 'θ = 30°', 'g = 10 m/s²']); meter(ctx, 810, 440, 80, v, 10, [0, 5, 10], 'kW'); };
  // R5: the motor under the top landing; the meter shows the input power set
  const r5 = (ctx, v) => { escalator(ctx, VS, { riders:many }); tag(ctx, 'motor', VS.X(XE - 2.1), VS.Y(RISE - 1.75), VS.X(XE - 3.4), VS.Y(RISE - 3.0), 'l', 100);
    data(ctx, ['P out = 3 kW', 'η = 75 %']); meter(ctx, 810, 440, 80, v, 10, [0, 5, 10], 'kW'); };
  // R6: a close-up of the top bend: steps, both wheels and both tracks
  const r6 = ctx => { const v = V(260 - 10.2 * 125, 309 + 5.35 * 125, 125); ctx.save(); U.rr(ctx, 14, 112, 492, 394, 16); ctx.fillStyle = '#fbfbfd'; ctx.fill(); ctx.clip();
    escalator(ctx, v, { wheels:true, spd:0.25 }); ctx.restore(); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 2; U.rr(ctx, 14, 112, 492, 394, 16); ctx.stroke();
    tag(ctx, 'step', v.X(8.9), v.Y(8.9 * Math.tan(ANG) + 0.12), 40, 150, 'r');
    tag(ctx, 'front wheel', v.X(11.2), v.Y(RISE - 0.07), 420, 330, 'r', 80); tag(ctx, 'rear wheel', v.X(10.6), v.Y(RISE - RW[1] - 0.07), 250, 348, 'r', 100); };
  // R7: riders holding the handrail
  const r7 = ctx => { ctx.save(); ctx.beginPath(); ctx.rect(0, 100, 508, 420); ctx.clip(); escalator(ctx, VC, { riders:few }); ctx.restore(); tag(ctx, 'handrail', VC.X(5), VC.Y(5 * Math.tan(ANG) + HRH), 120, 170, 'l'); tag(ctx, 'step', VC.X(2.4), VC.Y(2.4 * Math.tan(ANG) + 0.1), 230, 498, 'r'); };
  // R8: one rider on every step; the bar shows the capacity set
  const r8 = (ctx, v) => { escalator(ctx, VS, { riders:all }); dims(ctx, VS, false, false);
    data(ctx, ['v = 0.5 m/s', 'd = 0.4 m']); const x = 790, y0 = 470, H = 150, h = cl(v, 0, 9000) / 9000 * H;
    ctx.fillStyle = '#fff'; ctx.fillRect(x, y0 - H, 40, H); ctx.strokeStyle = '#4a4f63'; ctx.lineWidth = 2; ctx.strokeRect(x, y0 - H, 40, H);
    ctx.fillStyle = 'rgba(123,92,255,.45)'; ctx.fillRect(x + 2, y0 - h, 36, h);
    [0, 3000, 6000, 9000].forEach(m => { const y = y0 - m / 9000 * H; line(ctx, x + 40, y, x + 48, y, '#4a4f63', 2); txt(ctx, String(m), x + 54, y + 5, SOFT, 14); }); };

  /* ================= H128 · The escalator ================= */
  G('w-civil')('H128', 'hsescalator', '🏬', 'Escalator Engineer', 'The Escalator: t = L ÷ v, P = mg × v sin θ',
    'An escalator is a <b>loop of steps on a chain</b>. Each step has <b>two wheels</b> on each side: a front wheel that runs on the chain track and a rear wheel that runs on a <b>second, separate track</b>. The two tracks are spaced so the tread always stays <b>level</b>: on the slope the steps form a staircase, and near the landings the tracks bring them back into a flat walkway. A <b>motor</b> drives the chain round a sprocket at the top and lifts people at a <b>steady speed</b>. Along a slope of angle θ the travel length is <b>L = h ÷ sin θ</b>, and the ride takes <b>t = L ÷ v</b>. If you walk, your speeds <b>add</b> going up with the steps and <b>subtract</b> going against them. The motor raises the riders\' weight at the vertical speed <b>v sin θ</b>, so the useful power is <b>P = mg × v sin θ</b>; the motor takes in more than this, because <b>input = output ÷ efficiency</b>. The handrail moves at the <b>same speed</b> as the steps, so the hand and the feet travel together. With one person on every step, the capacity is <b>(v ÷ step spacing) × 3600</b> people per hour.',
    'L = h ÷ sin θ      t = L ÷ v      walking up: v = u + v_steps      walking down: v = u − v_steps      P = mg × v sin θ      input = output ÷ efficiency      people per hour = (v ÷ d) × 3600',
    'Find the travel length first: sin 30° = 0.5, so L = 2 × the rise. For power use only the vertical part of the speed, v × sin 30°. Speeds add when you walk with the steps and subtract when you walk against them.',
    'On your next ride up an escalator in a metro station, mall or airport, stand still and count the seconds from bottom to top, then count the steps on the slope (each about 0.4 m) and work out the speed. Watch the landings: the steps fold from stairs into a flat walkway and back.',
    [ pic('Ride time', 'An escalator at a metro station lifts riders through a rise of <b>6 m</b> along a slope of <b>30°</b>, and its steps move at <b>0.5 m/s</b>. Find the travel length along the slope, then set how long a rider who stands still takes, in seconds.', 24, [0, 60, 1, 'time (s)'],
        'Travel length L = h ÷ sin θ = 6 ÷ sin 30° = 6 ÷ 0.5 = 12 m. Time t = L ÷ v = 12 ÷ 0.5 = 24 s. Using the rise of 6 m instead of the slope length would give only 12 s.', r1),
      pic('Walk up', 'The travel length is <b>12 m</b> and the steps move up at <b>0.5 m/s</b>. A rider in a hurry walks up the moving steps at <b>0.75 m/s</b> relative to the steps. Set the time to the top, in seconds.', 9.6, [0, 30, 0.1, 'time (s)'],
        'Walking with the steps, the speeds add: 0.75 + 0.5 = 1.25 m/s along the slope. Time = 12 ÷ 1.25 = 9.6 s, much less than the 24 s of standing still.', r2),
      pic('The wrong way', 'In a safety study, a rider walks <b>down</b> the same <b>up</b> escalator at <b>0.75 m/s</b> relative to the steps, which move up at <b>0.5 m/s</b>. The travel length is <b>12 m</b>. How long does the rider take to reach the bottom, in seconds? (Never try this.)', 48, [0, 120, 1, 'time (s)'],
        'Walking against the steps, the speeds subtract: 0.75 − 0.5 = 0.25 m/s downward. Time = 12 ÷ 0.25 = 48 s, twice the time of riding up while standing still.', r3),
      pic('Lifting power', 'At rush hour <b>20</b> people of <b>60 kg</b> each stand on the escalator, whose steps move at <b>0.5 m/s</b> along the <b>30°</b> slope. Set the power needed just to lift them, in kW (g = 10 m/s²).', 3, [0, 10, 0.5, 'power (kW)'],
        'Mass m = 20 × 60 = 1200 kg, so the weight is mg = 1200 × 10 = 12 000 N. Vertical speed = 0.5 × sin 30° = 0.25 m/s. P = 12 000 × 0.25 = 3000 W = 3 kW. Using the full 0.5 m/s along the slope would give 6 kW, twice too much.', r4),
      pic('Motor input', 'Lifting the riders needs <b>3 kW</b> of useful power, and the motor, gearbox and chain together are <b>75 %</b> efficient. Set the electrical power the motor must take in, in kW.', 4, [0, 10, 0.5, 'input power (kW)'],
        'Efficiency = useful output ÷ input, so input = 3 ÷ 0.75 = 4 kW. The other 1 kW turns into heat and sound in the motor, gearbox and chain.', r5),
      chp('Level steps', 'On the slope the steps form a staircase, yet every tread stays <b>level</b>, and near the landings the steps fold into a flat walkway. What keeps each step level?', ['Riders\' weight presses each step flat', 'Two wheels per step, on two tracks', 'A motor inside each step tilts it', 'Springs under each step push it level'], 2,
        'Each step has a front wheel on the chain track and a rear wheel on a second, separate track. The gap between the two tracks keeps the tread level on the slope, and near the landings the tracks bring the steps into a flat walkway. No motor, spring or rider is needed.', r6),
      chp('Handrail speed', 'The rubber <b>handrail</b> is driven so that it moves at the <b>same speed</b> as the steps. Why does this matter?', ['To help the motor pull the steps up', 'So riders can climb faster by pulling', 'To keep the steps level at the top', 'So hand and feet move together'], 4,
        'If the handrail ran slower or faster than the steps, the rider\'s hand would be dragged back or pulled ahead while the feet move on, and the rider could lose balance. The handrail does not lift anyone and does not level the steps.', r7),
      pic('Rush-hour capacity', 'The steps move at <b>0.5 m/s</b> and pass the top <b>0.4 m</b> apart, with one person on every step. Set how many people the escalator can carry in one hour.', 4500, [0, 9000, 50, 'people per hour'],
        'Steps arrive at 0.5 ÷ 0.4 = 1.25 per second, one person on each, so 1.25 people per second. In an hour: 1.25 × 3600 = 4500 people. At a real rush hour not every step is full, so fewer get through.', r8) ]);
})();
