/* ================= HIGH SCHOOL · Physics · The uphill double cone (syllabus topic H82) =================
   A double cone (two equal cones joined base to base) on two rails that rise slightly and spread apart in a V.
   It seems to roll uphill, but as the rails spread it touches them where its radius is smaller, so it sinks
   between them: CG height = rail-top height + contact radius, and the CG falls if tan α < tan β · tan γ.
   Drawn in perspective with a live CG-height trace worked out from each round's given geometry.
   Eight rounds: where the CG of a symmetric body is, the simple +1 − 3 model, CG heights at two positions,
   ΔU = mgΔh, the slope condition, why it is no perpetual-motion machine, a cylinder on the same track, and
   why the lowest CG is the stable resting place. Placed in the Mechanics section. g = 10 m/s². */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'NCERT Class 11 · System of Particles & Rotational Motion · Centre of Gravity';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2;

  /* ---- a fixed pinhole camera (world in cm: x along the track, y across it, z up) ---- */
  const CAM = [-34, -10, 42], AIM = [10, 0, 6], FOC = 570, SX = 277, SY = 299;
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dt3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const nrm = a => { const l = Math.hypot(a[0], a[1], a[2]); return [a[0] / l, a[1] / l, a[2] / l]; };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const FW = nrm(sub(AIM, CAM)), RT = nrm(cross(FW, [0, 0, 1])), UP = cross(RT, FW);
  const P = (x, y, z) => { const d = sub([x, y, z], CAM), Z = dt3(d, FW); return [SX + FOC * dt3(d, RT) / Z, SY - FOC * dt3(d, UP) / Z, Z]; };
  const poly = (ctx, pts, fill, stroke, lw = 2) => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); } };
  const hull = pts => { const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], hi = []; p.forEach(q => { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); });
    for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (hi.length > 1 && cr(hi[hi.length - 2], hi[hi.length - 1], q) <= 0) hi.pop(); hi.push(q); }
    return lo.slice(0, -1).concat(hi.slice(0, -1)); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };

  /* ---- track geometries, one per situation (cm) ----
     R: cone radius at the middle, tg = tan γ (radius lost per cm from the middle), rails d0 → d1 from the centre line,
     rail tops h0 → h1, over a track of length len. CG height = rail top + contact radius. */
  const geo = (R, tg, d0, d1, h0, h1, len = 20) => ({ R, tg, d0, d1, h0, h1, len, L:R / tg,
    d:x => d0 + (d1 - d0) * x / len, h:x => h0 + (h1 - h0) * x / len, r(x) { return R - tg * this.d(x); }, z(x) { return this.h(x) + this.r(x); } });
  const GA = geo(6, 0.5, 2, 8, 10, 11);      // simple model: rails rise 1 cm, contact radius shrinks 3 cm
  const GB = geo(6, 0.4, 5, 10, 10, 11);     // tan γ = 0.4, rails 5 → 10 cm out, 10 → 11 cm high (tan β = 0.25, tan α = 0.05)
  const GC = geo(6, 0.5, 2, 10, 10, 11);     // CG falls 3 cm

  // rolling from the narrow end to the wide end, starting from rest: the CG falls steadily, so the speed grows
  // and the position goes as (time)²; it fades out as it reaches the end and the loop restarts. At time 0 the cone is part-way along.
  const roll = () => { const u = ((now() + 2.4) % 6) / 6, s = Math.min(1, (u / 0.9) ** 2), a = u < 0.05 ? u / 0.05 : u > 0.88 ? Math.max(0, (1 - u) / 0.12) : 1; return { s, a }; };
  const glint = () => 1 - Math.abs(((now() * 0.18 + 0.3) % 2) - 1);   // to and fro at a steady pace: no direction is favoured

  /* ---- the base board, the posts and the two rails ---- */
  const BASE = '#d9cbb0', WOOD = '#b08a5a', RAIL = '#6e7488';
  const rail = (ctx, g, side, x0, x1, col = RAIL) => { const a = P(x0, side * g.d(x0), g.h(x0)), b = P(x1, side * g.d(x1), g.h(x1));
    ctx.lineCap = 'round'; line(ctx, a[0], a[1], b[0], b[1], col, Math.max(3, 300 / ((a[2] + b[2]) / 2))); ctx.lineCap = 'butt'; };
  const post = (ctx, g, side, x) => { const a = P(x, side * g.d(x), 0), b = P(x, side * g.d(x), g.h(x)); line(ctx, a[0], a[1], b[0], b[1], WOOD, Math.max(4, 330 / a[2])); };
  const board = (ctx, g) => { poly(ctx, [P(-3, -13, 0), P(g.len + 3, -13, 0), P(g.len + 3, 13, 0), P(-3, 13, 0)], BASE, '#b9a582', 2);
    const front = [P(-3, -13, 0), P(g.len + 3, -13, 0), P(g.len + 3, -13, -1.5), P(-3, -13, -1.5)]; poly(ctx, front, '#c4b292', '#b9a582', 1.5); };
  const ends = (ctx, g) => { const a = P(-3, -13, -1.5), b = P(g.len + 3, -13, 0);
    fit(ctx, T('narrow, low end'), a[0] + 10, a[1] + 8, 500 - a[0] - 14); fit(ctx, T('wide, high end'), b[0] + 10, b[1] + 6, 505 - b[0] - 14); };
  // a small grey label that shrinks (down to 10 px) so it never runs into the option boxes or the graph
  const fit = (ctx, s, x, y, w) => { ctx.save(); ctx.font = '800 14px Nunito, "Noto Sans", sans-serif'; const m = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, SOFT, m > w ? Math.max(10, Math.floor(14 * w / m)) : 14); };
  // a gleam that slides to and fro along both rails (neutral motion), drawn only between x0 and x1
  const shine = (ctx, g, u, x0, x1, sides) => sides.forEach(side => { const a0 = Math.max(x0, u * g.len - 2.2), a1 = Math.min(x1, u * g.len + 2.2); if (a1 <= a0) return;
    const a = P(a0, side * g.d(a0), g.h(a0)), b = P(a1, side * g.d(a1), g.h(a1)); ctx.lineCap = 'round'; line(ctx, a[0], a[1] - 1, b[0], b[1] - 1, 'rgba(255,255,255,.9)', 3); ctx.lineCap = 'butt'; });
  const rails = (ctx, g, sides, x0, x1, u) => { if (x1 <= x0) return; sides.forEach(sd => rail(ctx, g, sd, x0, x1)); if (u != null) shine(ctx, g, u, x0, x1, sides); };

  /* ---- the double cone (axis across the track) at x; phi is how far it has turned ---- */
  const N = 48, RIM = [...Array(N)].map((_, i) => i * TAU / N);
  const cone = (ctx, g, x, phi, alpha = 1) => { const zc = g.z(x), L = g.L, R = g.R;
    const rim = RIM.map(t => P(x + R * Math.cos(t), 0, zc + R * Math.sin(t))), tipF = P(x, L, zc), tipN = P(x, -L, zc);
    ctx.save(); ctx.globalAlpha = alpha;
    // shadow on the board
    poly(ctx, RIM.map(t => P(x + R * 0.9 * Math.cos(t), L * 0.95 * Math.sin(t), 0)), 'rgba(60,45,20,.16)');
    poly(ctx, hull(rim.concat([tipF])), '#d98f2b', '#9c6419', 2);         // far half
    poly(ctx, hull(rim.concat([tipN])), '#f2b65a', '#9c6419', 2);         // near half
    // lines along the surface turn with the cone (rolling forward: the top moves the way it travels)
    for (let k = 0; k < 8; k++) { const t = k * TAU / 8 - phi, c = Math.cos(t), s = Math.sin(t), pr = [x + R * c, 0, zc + R * s];
      [[-1, tipN], [1, tipF]].forEach(([sd, tip]) => { const n = [c, sd * g.tg, s]; if (dt3(n, sub(CAM, pr)) <= 0) return; const a = P(pr[0], pr[1], pr[2]);
        line(ctx, a[0], a[1], tip[0], tip[1], sd < 0 ? 'rgba(156,100,25,.55)' : 'rgba(120,75,15,.45)', 1.6); }); }
    // the rim where the two cones meet (near side)
    ctx.strokeStyle = '#9c6419'; ctx.lineWidth = 2.2; ctx.beginPath(); rim.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.stroke();
    ctx.restore(); return { zc }; };
  const cyl = (ctx, g, x, Rc = 4.5, Lc = 12.5) => { const zc = g.h(x) + Rc, end = y => RIM.map(t => P(x + Rc * Math.cos(t), y, zc + Rc * Math.sin(t)));
    poly(ctx, RIM.map(t => P(x + Rc * 0.9 * Math.cos(t), Lc * 0.95 * Math.sin(t), 0)), 'rgba(60,45,20,.16)');
    const eN = end(-Lc), eF = end(Lc); poly(ctx, hull(eN.concat(eF)), '#5f9fd8', '#2f6aa3', 2);
    for (let k = 0; k < 8; k++) { const t = k * TAU / 8, n = [Math.cos(t), 0, Math.sin(t)], pr = [x + Rc * n[0], 0, zc + Rc * n[2]]; if (dt3(n, sub(CAM, pr)) <= 0) continue;
      const a = P(pr[0], -Lc, pr[2]), b = P(pr[0], Lc, pr[2]); line(ctx, a[0], a[1], b[0], b[1], 'rgba(47,106,163,.45)', 1.5); }
    poly(ctx, eN, '#9cc6ee', '#2f6aa3', 2); };
  const cgDot = (ctx, g, x, zc, alpha = 1) => { const c = P(x, 0, zc), f = P(x, 0, 0); ctx.save(); ctx.globalAlpha = alpha;
    ctx.setLineDash([4, 4]); line(ctx, c[0], c[1], f[0], f[1], '#5b3fd0', 1.6); ctx.setLineDash([]); dot(ctx, f[0], f[1], '#5b3fd0', 3);
    dot(ctx, c[0], c[1], '#fff', 8.5); dot(ctx, c[0], c[1], VIO, 6); txt(ctx, 'CG', c[0] + 12, c[1] - 8, VIO, 16); ctx.restore(); };
  const contacts = (ctx, g, x, alpha = 1) => { ctx.save(); ctx.globalAlpha = alpha; [-1, 1].forEach(sd => { const p = P(x, sd * g.d(x), g.h(x)); dot(ctx, p[0], p[1], RED, 4); }); ctx.restore(); };

  // the whole scene: board, the rails beyond the body, the body, then the nearer parts of the rails and the near posts
  const scene = (ctx, g, o = {}) => { const x = o.x != null ? o.x : 0, xc = o.body ? Math.max(0, Math.min(g.len, x)) : 0;
    board(ctx, g);
    [-1, 1].forEach(sd => post(ctx, g, sd, g.len)); post(ctx, g, 1, 0);
    if (o.stops) [-1, 1].forEach(sd => { const p = P(g.len + 0.3, sd * g.d(g.len), g.h(g.len) + 0.8); ctx.fillStyle = '#6b4d2a'; U.rr(ctx, p[0] - 5, p[1] - 8, 10, 14, 3); ctx.fill(); });
    rails(ctx, g, [1], 0, g.len, o.shine); rails(ctx, g, [-1], xc, g.len, o.shine);
    let zc = 0;
    if (o.body === 'cone') zc = cone(ctx, g, x, o.phi || 0, o.alpha).zc; else if (o.body === 'cyl') cyl(ctx, g, x);
    rails(ctx, g, [-1], 0, xc, o.shine); post(ctx, g, -1, 0);
    if (o.body === 'cone') contacts(ctx, g, x, o.alpha);
    if (o.cg && o.body === 'cone') cgDot(ctx, g, x, zc, o.alpha);
    ends(ctx, g); };

  // the cone rolling along the track; returns how far along it is (0…1)
  const rolling = (ctx, g) => { const { s, a } = roll(), x = s * g.len, rm = (g.r(0) + g.r(g.len)) / 2;
    scene(ctx, g, { body:'cone', x, phi:x / rm, alpha:a, cg:true }); return s; };

  /* ---- the live trace: CG height and rail-top height against the distance along the track (no numbers) ---- */
  const trace = (ctx, g, s, X = 548, Y = 222, W = 370, Hh = 250) => { const n = 40, zs = [], hs = [];
    for (let i = 0; i <= n; i++) { const x = g.len * i / n; zs.push(g.z(x)); hs.push(g.h(x)); }
    const lo = Math.min(...hs) - 1.2, hi = Math.max(...zs) + 1.2, px = i => X + 30 + (W - 50) * i / n, py = v => Y + Hh - 34 - (Hh - 60) * (v - lo) / (hi - lo);
    ctx.fillStyle = '#fbfaff'; U.rr(ctx, X, Y, W, Hh, 14); ctx.fill(); ctx.strokeStyle = '#d4cfe8'; ctx.lineWidth = 1.5; ctx.stroke();
    arrow(ctx, X + 30, Y + Hh - 34, X + W - 12, Y + Hh - 34, SOFT, 2); arrow(ctx, X + 30, Y + Hh - 34, X + 30, Y + 14, SOFT, 2);
    txt(ctx, T('along the track'), X + W - 14, Y + Hh - 10, SOFT, 14, 'right'); txt(ctx, T('height'), X + 38, Y + 26, SOFT, 14);
    ctx.setLineDash([7, 5]); ctx.strokeStyle = '#8a8fa8'; ctx.lineWidth = 2.5; ctx.beginPath(); hs.forEach((v, i) => i ? ctx.lineTo(px(i), py(v)) : ctx.moveTo(px(i), py(v))); ctx.stroke(); ctx.setLineDash([]);
    txt(ctx, T('rail top'), px(n) - 2, py(hs[n]) + 22, SOFT, 14, 'right');
    ctx.strokeStyle = 'rgba(123,92,255,.18)'; ctx.lineWidth = 3; ctx.beginPath(); zs.forEach((v, i) => i ? ctx.lineTo(px(i), py(v)) : ctx.moveTo(px(i), py(v))); ctx.stroke();
    const m = Math.max(0, Math.min(n, s * n)); ctx.strokeStyle = VIO; ctx.lineWidth = 3.5; ctx.beginPath();
    for (let i = 0; i <= Math.floor(m); i++) i ? ctx.lineTo(px(i), py(zs[i])) : ctx.moveTo(px(i), py(zs[i]));
    const xs = g.len * s, cx = X + 30 + (W - 50) * s, cy = py(g.z(xs)); ctx.lineTo(cx, cy); ctx.stroke(); dot(ctx, cx, cy, VIO, 6);
    txt(ctx, 'CG', px(0) + 6, py(zs[0]) - 12, VIO, 15); };

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: the cone resting part-way along (no CG mark: that is the question); a gleam runs to and fro along the rails
  const r1 = ctx => scene(ctx, GB, { body:'cone', x:8, phi:0.3, shine:glint() });
  // R2–R4: the cone rolls along its round's track; the CG trace is drawn from that geometry
  const r2 = ctx => { const s = rolling(ctx, GA); trace(ctx, GA, s); };
  const r3 = ctx => { const s = rolling(ctx, GB); trace(ctx, GB, s); };
  const r4 = (ctx, v) => { const s = rolling(ctx, GC); trace(ctx, GC, s, 548, 222, 300);
    // an energy bar that follows the slider (neutral colour; below zero means the energy went down)
    const bx = 872, by = 350, k = 200; line(ctx, bx - 16, by, bx + 40, by, SOFT, 2); const hh = Math.max(-1, Math.min(1, v / 0.5)) * (k / 2) * 0.95;
    ctx.fillStyle = 'rgba(91,143,208,.75)'; ctx.fillRect(bx, Math.min(by, by - hh), 24, Math.abs(hh)); txt(ctx, 'ΔU', bx + 12, by + k / 2 + 22, SOFT, 15, 'center'); };
  // R5: the cone on the track of the slope round; the slider tilts a little ramp (rise ÷ run = tan α)
  const r5 = (ctx, v) => { rolling(ctx, GB);
    const x0 = 580, y0 = 440, run = 300, rise = Math.max(0, Math.min(0.3, v)) * run; poly(ctx, [[x0, y0], [x0 + run, y0], [x0 + run, y0 - rise]], 'rgba(110,116,136,.25)', RAIL, 2.5);
    ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x0, y0, 70, -Math.atan2(rise, run), 0); ctx.stroke(); txt(ctx, 'α', x0 + 82, y0 - 6, INK, 18);
    txt(ctx, T('rail slope'), x0 + run / 2, y0 + 30, SOFT, 15, 'center'); };
  // R6: the cone held at the narrow, low end (still); a gleam runs along the rails
  const r6 = ctx => scene(ctx, GB, { body:'cone', x:0.4, phi:0, shine:glint(), cg:true });
  // R7: a cylinder resting on the middle of the same track (still); a gleam runs along the rails
  const r7 = ctx => scene(ctx, GB, { body:'cyl', x:10, shine:glint() });
  // R8: at the wide end against the stops; nudged back, it rolls back to the stops (as the mission says), again and again
  const r8 = ctx => { const x = GB.len - 0.4 - 2.2 * Math.abs(Math.sin(now() * 0.8)); scene(ctx, GB, { body:'cone', x, phi:x / 3, stops:true, cg:true }); };

  /* ================= H82 · The uphill double cone ================= */
  G('mech')('H82', 'hscone', '🔺', 'Uphill Double Cone', 'Centre of Gravity: Bodies Move to Lower Potential Energy',
    'A double cone on a V-shaped track whose rails rise seems to roll <b>uphill</b>. Its <b>centre of gravity</b> (CG) lies on its axis of symmetry, at the middle, and sits one <b>contact radius</b> above the rail tops. As the rails spread, they touch the cone nearer its tips, where it is thinner, so the cone <b>sinks</b> between them. CG height = rail-top height + contact radius: if the radius shrinks more than the rails rise, the CG goes <b>down</b>. With rail slope α, spread half-angle β and cone half-angle γ, the CG falls when <b>tan α < tan β · tan γ</b>. The cone loses potential energy <b>ΔU = mgΔh</b> (negative), so nothing is free, and it comes to rest where its CG is lowest: <b>stable equilibrium</b>.',
    'CG height = rail top + contact radius      r = R − d · tan γ      CG falls if tan α < tan β · tan γ      ΔU = mgΔh',
    'Follow the centre of gravity, not the rails: add the rise of the rail tops and the change in the contact radius. Change cm into m before using ΔU = mgΔh.',
    'Tape two paper cones (or two funnels) base to base. Lay two rulers in a V, resting the wide end on a thin book, and put the cone at the narrow end. Watch it climb, and watch its middle sink lower between the rulers.',
    [ chp('Where is the CG?', 'The double cone is two equal cones joined base to base, so it is <b>symmetric</b> about its long axis and about its middle. Where is its <b>centre of gravity</b>?', ['At the tip of one cone', 'Where it touches the rails', 'On the axis, at the middle', 'On the rim of the middle circle'], 3,
        'The CG of a symmetric body lies on every axis and plane of symmetry. The long axis and the middle plane cross at the centre, so the CG is on the axis, at the middle (inside the solid).', r1),
      pic('Simple model', 'As the cone rolls along, the rail tops under it rise by <b>1 cm</b>, but the rails spread so that they touch the cone where its radius is <b>3 cm</b> smaller. The CG sits one contact radius above the rail tops. By how much does the CG height change? (negative = it falls)', -2, [-6, 6, 0.5, 'change in CG height (cm)'],
        'CG height = rail top + contact radius, so the change is +1 − 3 = −2 cm: the CG falls 2 cm although the rails rise.', r2),
      pic('Two positions', 'The cone has radius <b>6 cm</b> at its middle and gets <b>0.4 cm</b> thinner for every cm from the middle (tan γ = 0.4). At the start the rails are <b>5 cm</b> from the centre line with tops <b>10 cm</b> high; further on they are <b>10 cm</b> out and <b>11 cm</b> high. By how much does the CG height change?', -1, [-5, 5, 0.5, 'change in CG height (cm)'],
        'Start: r = 6 − 0.4 × 5 = 4 cm, CG = 10 + 4 = 14 cm. Further on: r = 6 − 0.4 × 10 = 2 cm, CG = 11 + 2 = 13 cm. Change = 13 − 14 = −1 cm: the CG falls 1 cm.', r3),
      pic('Energy check', 'A double cone of mass <b>0.5 kg</b> rolls from the narrow end to the wide end of a V-track, and its CG falls by <b>3 cm</b>. Find the change in its potential energy, <b>ΔU = mgΔh</b> (g = 10 m/s²), in joules.', -0.15, [-0.5, 0.5, 0.01, 'energy change ΔU (J)'],
        'Δh = −3 cm = −0.03 m, so ΔU = 0.5 × 10 × (−0.03) = −0.15 J. The potential energy goes down: the cone moves to lower energy, and the 0.15 J becomes kinetic energy (later lost to friction).', r4),
      pic('Slope limit', 'The rails spread with <b>tan β = 0.25</b> and the cone\'s sides have <b>tan γ = 0.4</b>. The CG falls only while <b>tan α < tan β · tan γ</b>. What is the steepest rail slope tan α at which the cone still rolls "uphill"?', 0.1, [0, 0.3, 0.01, 'rail slope tan α'],
        'tan β · tan γ = 0.25 × 0.4 = 0.1. For any rail slope with tan α below 0.1 the CG falls, so the cone rolls up the rails; at a steeper slope the CG rises and it rolls back down.', r5),
      chp('Free energy?', 'The cone is let go at the <b>narrow, low</b> end of the V-track. Which way does it roll, and why is this <b>not</b> a perpetual-motion machine?', ['Up; it gains energy from the rails', 'Up; its CG goes down as it rolls', 'Down; things always roll downhill', 'Up; and it keeps going for ever'], 2,
        'Its CG falls as the rails spread (2 cm in the simple model), so it rolls towards the wide, high end and turns potential energy into motion. Once the CG is at its lowest it stops: no energy is made, so it cannot run for ever.', r6),
      chp('Swap in a cylinder', 'A <b>cylinder</b> of the same mass is put in the middle of the same V-track. Which way does it roll?', ['Up, just like the double cone', 'Up, and faster than the cone', 'Down: its radius is the same everywhere', 'It stays exactly where it is'], 3,
        'A cylinder touches both rails at the same radius wherever it is, so its CG is always one radius above the rail tops. The rails rise towards the wide end, so its CG is lowest at the narrow, low end, and it rolls down there.', r7),
      chp('Resting place', 'At the wide, high end the cone stops against two small end blocks. Nudge it back towards the narrow end and it rolls back to the blocks every time. Why is this a <b>stable</b> resting place?', ['Its CG is highest there', 'Its CG is lowest there', 'The rails are highest there', 'Friction is largest there'], 2,
        'A body is in stable equilibrium where its potential energy, and so its CG, is lowest: any small push raises the CG, and gravity brings it back. Here the cone has sunk furthest between the rails, so its CG is lowest.', r8) ]);
})();
