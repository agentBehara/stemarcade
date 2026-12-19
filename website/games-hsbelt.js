/* ================= HIGH SCHOOL · Real world · Belt drives and gears (syllabus topic H74) =================
   Theory of Machines for grades 11–12 and diploma level: flat-belt drives and gear trains drawn front-on.
   Pulleys and gears turn at their true relative speeds (a pulley's angular speed ∝ 1/diameter, a gear's ∝ 1/teeth,
   scaled down so they are easy to follow), gear teeth mesh, the belt surface moves at the rim speed, the driven pulley
   lags a little with slip, tight/slack-side tension arrows and small outward centrifugal-tension arrows on the belt.
   Eight rounds: belt speed ratio without and with slip, which way the driven gear turns with an idler, simple and
   compound gear-train speeds, the tension ratio e^(μθ), power (T₁ − T₂)v and the belt speed for maximum power.
   Where the unknown is an output speed, the picture is driven by the given input only and the student's value is shown
   on a separate dial (no "it matches" cue). The idler-direction round keeps the gears still (turning them honestly would
   act out the answer); only the given input arrow flows. Placed in Real World → Technology. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Theory of Machines · Belts and Gears';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#5d6475', BELT = '#3f4456', STEEL = '#c9cfdc';
  const DRV = '#8d9bb5', IDL = '#b3bac8', OUT = '#b8a88c', BACK = '#a3aabb';   // neutral gear tones: driver, idler, driven, back-plane
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const fit = (ctx, s, maxW, size) => { for (let z = size; z > 9; z--) { ctx.font = '800 ' + z + 'px Nunito, "Noto Sans", sans-serif'; if (ctx.measureText(s).width <= maxW) return z; } return 9; };
  const word = (ctx, k, x, y, maxW = 130, col = SOFT, size = 15) => { const s = T(k); txt(ctx, s, x, y, col, fit(ctx, s, maxW, size), 'center'); };
  const data = (ctx, list, x = 712, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 18));
  const pill = (ctx, s, x, y) => { ctx.font = '800 14px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width + 14; ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, x - w / 2, y - 15, w, 21, 8); ctx.fill(); txt(ctx, s, x, y, INK, 14, 'center'); };

  /* ---- a spur gear: N teeth, module m (px per tooth of pitch diameter), angle ang of tooth 0 ---- */
  const gear = (ctx, x, y, N, m, ang, col, hf = 0.52) => { const r = m * N / 2, ra = r + m, rf = r - 1.25 * m, p = TAU / N;
    ctx.beginPath(); for (let k = 0; k < N; k++) { const a = ang + k * p;
      [[rf, -0.3], [ra, -0.15], [ra, 0.15], [rf, 0.3]].forEach(([rr, f], j) => { const px = x + rr * Math.cos(a + f * p), py = y + rr * Math.sin(a + f * p); (k || j) ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); }
    ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.6; ctx.stroke();
    circ(ctx, x, y, rf - m * 0.8, 'rgba(255,255,255,.18)', 'rgba(60,66,82,.35)', 1.2);
    const nh = N >= 40 ? 6 : 4, hr = Math.max(4, r * 0.13);   // lightening holes turn with the gear
    for (let k = 0; k < nh; k++) { const a = ang + k * TAU / nh + p / 2; circ(ctx, x + r * hf * Math.cos(a), y + r * hf * Math.sin(a), hr * (hf > 0.6 ? 0.8 : 1), '#eef0f5', 'rgba(60,66,82,.5)', 1.2); }
    circ(ctx, x, y, Math.max(7, r * 0.2), '#e2e6ef', DARK, 2); circ(ctx, x, y, 4, DARK);
    const ka = ang + p / 2; line(ctx, x + 4 * Math.cos(ka), y + 4 * Math.sin(ka), x + Math.max(7, r * 0.2) * Math.cos(ka), y + Math.max(7, r * 0.2) * Math.sin(ka), DARK, 2.5); };
  // angle of a gear (N2 teeth) meshing with gear 1 (N1 teeth, angle a1); phi: direction from gear 1's centre to gear 2's
  const mesh = (a1, N1, N2, phi) => phi + Math.PI - (a1 - phi) * N1 / N2 + Math.PI / N2;

  /* ---- a pulley with spokes; ang turns it ---- */
  const pulley = (ctx, x, y, r, ang, col = '#b4bccb') => { circ(ctx, x, y, r, col, DARK, 3); circ(ctx, x, y, r - 7, '#e9ecf2', 'rgba(60,66,82,.5)', 1.5);
    const ns = r > 60 ? 6 : 4; for (let k = 0; k < ns; k++) { const a = ang + k * TAU / ns; line(ctx, x + 10 * Math.cos(a), y + 10 * Math.sin(a), x + (r - 8) * Math.cos(a), y + (r - 8) * Math.sin(a), '#8d94a6', r > 60 ? 6 : 4); }
    circ(ctx, x, y, 12, '#c9cfdc', DARK, 2); circ(ctx, x, y, 4, DARK);
    dot(ctx, x + (r - 3.5) * Math.cos(ang), y + (r - 3.5) * Math.sin(ang), '#e07b39', 3.5); };   // one painted mark on the rim

  /* ---- belts: a polyline path, drawn thick with light dashes that slide along at the belt speed ---- */
  const pathLen = pts => { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; };
  // open belt round two pulleys (centres on one horizontal line, x1 < x2), running clockwise; sag pulls the top (slack) strand down
  const openBelt = (x1, x2, y, r1, r2, sag = 0) => { const L = x2 - x1, b = Math.asin((r2 - r1) / L), pts = [], a0 = -Math.PI / 2 - b, a1 = Math.PI / 2 + b;
    const P = (x, r, a) => [x + r * Math.cos(a), y + r * Math.sin(a)], A = P(x1, r1, a0), B = P(x2, r2, a0);
    for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push([A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u + sag * Math.sin(Math.PI * u)]); }
    for (let i = 1; i <= 30; i++) pts.push(P(x2, r2, a0 + (a1 - a0) * i / 30));
    const C = P(x2, r2, a1), D = P(x1, r1, a1); for (let i = 1; i <= 8; i++) { const u = i / 8; pts.push([C[0] + (D[0] - C[0]) * u, C[1] + (D[1] - C[1]) * u]); }
    for (let i = 1; i <= 24; i++) pts.push(P(x1, r1, a1 + (Math.PI - 2 * b) * i / 24));
    return { pts, L: pathLen(pts), b }; };
  const belt = (ctx, bp, s, closed = true) => { const n = Math.max(1, Math.round(bp.L / 22)), per = bp.L / n;
    ctx.lineJoin = 'round'; ctx.lineCap = 'butt'; ctx.beginPath(); bp.pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); if (closed) ctx.closePath();
    ctx.strokeStyle = BELT; ctx.lineWidth = 9; ctx.stroke();
    ctx.setLineDash([per * 0.35, per * 0.65]); ctx.lineDashOffset = -(((s % per) + per) % per); ctx.strokeStyle = '#8f96a8'; ctx.lineWidth = 3.5; ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; };

  /* ---- a speed dial for the student's value: semicircle min…max, needle at v ---- */
  const dial = (ctx, x, y, R, min, max, labs, v, unit = 'rpm') => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, R, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    const A = k => Math.PI + Math.PI * (k - min) / (max - min);
    labs.forEach(k => { const a = A(k); line(ctx, x + (R - 9) * Math.cos(a), y + (R - 9) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), INK, 2); txt(ctx, String(k), x + (R + 16) * Math.cos(a), y + (R + 16) * Math.sin(a) + 5, SOFT, 12, 'center'); });
    const a = A(Math.max(min, Math.min(max, v))); line(ctx, x, y, x + (R - 12) * Math.cos(a), y + (R - 12) * Math.sin(a), RED, 3); dot(ctx, x, y, INK, 5);
    txt(ctx, unit, x, y + 24, SOFT, 14, 'center'); };

  /* ---- the motor (end view, behind the driving pulley) and a bearing stand for a driven shaft ---- */
  const motor = (ctx, x, y) => { ctx.fillStyle = '#7d8496'; ctx.fillRect(x - 58, y + 46, 116, 14); ctx.fillRect(x - 34, y + 30, 68, 20);
    for (let k = 0; k < 16; k++) { const a = k * TAU / 16; line(ctx, x + 50 * Math.cos(a), y + 50 * Math.sin(a), x + 58 * Math.cos(a), y + 58 * Math.sin(a), '#6b7284', 4); }
    circ(ctx, x, y, 51, '#9aa1b2', DARK, 2); };
  const stand = (ctx, x, y, h) => { ctx.fillStyle = '#9aa1b2'; ctx.beginPath(); ctx.moveTo(x - 16, y); ctx.lineTo(x + 16, y); ctx.lineTo(x + 30, y + h); ctx.lineTo(x - 30, y + h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7d8496'; ctx.fillRect(x - 48, y + h, 96, 12); };

  /* ---- two-pulley drive used in rounds 1 and 2: driver d = 150 mm (r 40), driven d = 450 mm (r 120) ---- */
  const BP12 = openBelt(150, 470, 320, 40, 120);
  const drive12 = (ctx, slip) => { const t = now(), w1 = 1.6, vb = 40 * w1, w2 = vb * (1 - slip) / 120;   // belt moves with the driver's rim; slip lets the driven rim fall behind
    stand(ctx, 470, 320, 150); motor(ctx, 150, 320);
    belt(ctx, BP12, vb * t);
    pulley(ctx, 150, 320, 40, w1 * t); pulley(ctx, 470, 320, 120, w2 * t);
    word(ctx, 'driver', 150, 410, 130); word(ctx, 'driven', 470, 500, 160);
    arrow(ctx, 250, 226, 330, 206, SOFT, 2.5); };

  /* ---- three-gear train 20 → 40 (idler) → 60 ---- */
  const train3 = (ctx, x1, y, m, a1) => { const N = [20, 40, 60], r = N.map(n => m * n / 2), x2 = x1 + r[0] + r[1], x3 = x2 + r[1] + r[2];
    const a2 = mesh(a1, 20, 40, 0), a3 = mesh(a2, 40, 60, 0);
    gear(ctx, x3, y, 60, m, a3, OUT); gear(ctx, x2, y, 40, m, a2, IDL); gear(ctx, x1, y, 20, m, a1, DRV);
    return [x1, x2, x3, r]; };
  const trainLabels = (ctx, xs, r, y, ly) => { [['driver', 20], ['idler', 40], ['driven', 60]].forEach(([k, n], i) => { word(ctx, k, xs[i], ly, Math.max(84, r[i] * 1.8)); txt(ctx, n + ' T', xs[i], ly + 22, INK, 15, 'center'); }); };
  // a curved arrow round a gear (clockwise), its dashes flowing the same way
  const turnArrow = (ctx, x, y, R, a0, a1, col, flow) => { ctx.strokeStyle = col; ctx.lineWidth = 3.5; ctx.setLineDash([10, 6]); ctx.lineDashOffset = -flow; ctx.beginPath(); ctx.arc(x, y, R, a0, a1); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    const ex = x + R * Math.cos(a1), ey = y + R * Math.sin(a1), tx = -Math.sin(a1), ty = Math.cos(a1); arrow(ctx, ex - tx * 4, ey - ty * 4, ex + tx * 10, ey + ty * 10, col, 3.5); };

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: the belt drive turns from the given 1440 rpm input; the dial shows the student's N₂
  const r1 = (ctx, v) => { drive12(ctx, 0);
    data(ctx, ['d₁ = 150 mm', 'N₁ = 1440 rpm', 'd₂ = 450 mm']); dial(ctx, 810, 440, 72, 0, 1500, [0, 500, 1000, 1500], v); txt(ctx, 'N₂', 810, 350, INK, 16, 'center'); };
  // R2: the same drive with 2 % slip: the driven rim moves a little slower than the belt
  const r2 = (ctx, v) => { drive12(ctx, 0.02);
    data(ctx, ['d₁ = 150 mm', 'N₁ = 1440 rpm', 'd₂ = 450 mm', 's = 2 %']); dial(ctx, 810, 450, 66, 440, 500, [440, 460, 480, 500], v); txt(ctx, 'N₂', 810, 372, INK, 16, 'center'); };
  // R3: the gears stand still (turning them would show the answer); the given clockwise input arrow flows on the driver
  const r3 = ctx => { const t = now(), y = 320, m = 3.8; const [x1, x2, x3, r] = train3(ctx, 58, y, m, 0.3);
    const R0 = r[0] + 16, a0 = Math.PI * 1.05, a1 = Math.PI * 1.85; turnArrow(ctx, x1, y, R0, a0, a1, VIO, t * 14);
    const u = (t / 2.4) % 1, ab = a0 + (a1 - a0) * u; ctx.globalAlpha = Math.min(1, u * 6, (1 - u) * 6); circ(ctx, x1 + R0 * Math.cos(ab), y + R0 * Math.sin(ab), 6, '#fff', VIO, 3); ctx.globalAlpha = 1;   // the given input direction, travelling along the arrow
    txt(ctx, '?', x3, y - r[2] - 18 + 3 * Math.sin(t * TAU / 3), VIO, 26, 'center');
    trainLabels(ctx, [x1, x2, x3], r, y, 470); };
  // R4: the train turning at true relative speeds from the given 900 rpm input; the dial shows the student's value
  const r4 = (ctx, v) => { const t = now(), y = 300, m = 4.4, w1 = 1.2; const [x1, x2, x3, r] = train3(ctx, 66, y, m, w1 * t);
    turnArrow(ctx, x1, y, r[0] + 14, Math.PI * 1.05, Math.PI * 1.85, VIO, t * 14);
    trainLabels(ctx, [x1, x2, x3], r, y, 468);
    data(ctx, ['N₁ = 900 rpm']); dial(ctx, 810, 420, 76, 0, 1200, [0, 400, 800, 1200], v); txt(ctx, T('driven'), 810, 326, INK, fit(ctx, T('driven'), 200, 16), 'center'); };
  // R5: compound train A(20) → B(60); C(25) on B's shaft → D(50). B is the back layer, C and D are in front
  const r5 = (ctx, v) => { const t = now(), m = 4, y = 300, xa = 170, xb = 330, xd = 480, aA = 1.2 * t, aB = mesh(aA, 20, 60, 0), aC = aB * 1 + 0.2, aD = mesh(aC, 25, 50, 0);
    gear(ctx, xb, y, 60, m, aB, BACK, 0.74); gear(ctx, xa, y, 20, m, aA, DRV);
    ctx.save(); ctx.shadowColor = 'rgba(40,44,60,.35)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; gear(ctx, xd, y, 50, m, aD, OUT); gear(ctx, xb, y, 25, m, aC, IDL); ctx.restore();
    gear(ctx, xd, y, 50, m, aD, OUT); gear(ctx, xb, y, 25, m, aC, IDL);
    turnArrow(ctx, xa, y, 56, Math.PI * 1.05, Math.PI * 1.8, VIO, t * 14);
    pill(ctx, 'A · 20 T', xa, 378); pill(ctx, 'B · 60 T', xb, 452); pill(ctx, 'C · 25 T', xb, 238); pill(ctx, 'D · 50 T', xd + 10, 432);
    data(ctx, ['N_A = 1200 rpm']); dial(ctx, 810, 420, 76, 0, 1200, [0, 400, 800, 1200], v); txt(ctx, 'N_D', 810, 326, INK, 16, 'center'); };
  // R6: belt lapping 180° round a pulley; T₂ fixed, T₁ arrow set by the slider
  const BP6 = (() => { const pts = [], x = 420, y = 300, R = 110; for (let i = 0; i <= 20; i++) pts.push([90 + (x - 90) * i / 20, y - R]);
    for (let i = 1; i <= 40; i++) { const a = -Math.PI / 2 + Math.PI * i / 40; pts.push([x + R * Math.cos(a), y + R * Math.sin(a)]); }
    for (let i = 1; i <= 20; i++) pts.push([x - (x - 90) * i / 20, y + R]); return { pts, L: pathLen(pts) }; })();
  const r6 = (ctx, v) => { const t = now(), w = 0.7;
    ctx.setLineDash([6, 6]); ctx.strokeStyle = '#9aa0bd'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(420, 300, 142, -Math.PI / 2, Math.PI / 2); ctx.stroke(); ctx.setLineDash([]);
    txt(ctx, 'θ = 180°', 574, 306, INK, 17);
    belt(ctx, BP6, 110 * w * t, false); pulley(ctx, 420, 300, 105, w * t);
    const k = 0.13; arrow(ctx, 380, 172, 380 - 400 * k, 172, BLU, 4); txt(ctx, 'T₂ = 400 N', 388, 178, BLU, 16);
    const L = Math.max(0, Math.min(2000, v)) * k; if (L > 3) arrow(ctx, 380, 438, 380 - L, 438, ORG, 4); txt(ctx, 'T₁', 388, 444, ORG, 17);
    word(ctx, 'slack side', 160, 158, 170); word(ctx, 'tight side', 160, 476, 170);
    data(ctx, ['μ = 0.3', 'θ = π rad']); };
  // R7: two pulleys, slack strand on top sagging; tension arrows pull on the driven pulley; power bar from the slider
  const BP7 = openBelt(170, 500, 300, 70, 90, 10);
  const r7 = (ctx, v) => { const t = now(), w1 = 1.1, vb = 70 * w1;
    stand(ctx, 500, 300, 170); motor(ctx, 170, 300);
    belt(ctx, BP7, vb * t); pulley(ctx, 170, 300, 70, w1 * t); pulley(ctx, 500, 300, 90, vb / 90 * t);
    const yb = 300 + 90 * Math.cos(BP7.b) + 22; arrow(ctx, 470, yb + 4, 470 - 1000 * 0.16, yb + 2, ORG, 4); txt(ctx, 'T₁', 478, yb + 10, ORG, 17);
    arrow(ctx, 470, 172, 470 - 400 * 0.16, 176, BLU, 4); txt(ctx, 'T₂', 478, 178, BLU, 17);
    arrow(ctx, 290, 150, 370, 150, SOFT, 3); txt(ctx, 'v', 330, 140, SOFT, 17, 'center');
    word(ctx, 'driver', 170, 500, 140); word(ctx, 'driven', 500, 506, 160);
    data(ctx, ['T₁ = 1000 N', 'T₂ = 400 N', 'v = 10 m/s']);
    const bx = 760, by = 470, bh = 150, hh = bh * Math.max(0, Math.min(20, v)) / 20; ctx.fillStyle = '#f2f3f8'; ctx.fillRect(bx, by - bh, 50, bh);
    ctx.fillStyle = '#ff8a3a'; ctx.fillRect(bx, by - hh, 50, hh); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.strokeRect(bx, by - bh, 50, bh);
    [0, 10, 20].forEach(k => txt(ctx, k + ' kW', bx + 60, by - bh * k / 20 + 5, SOFT, 13)); };
  // R8: a fast belt with small outward centrifugal-tension arrows on the curved parts; speed on screen is fixed, not one of the options
  const BP8 = openBelt(110, 380, 330, 58, 84);
  const CF8 = (() => { const out = [], b = BP8.b; [[110, 58, Math.PI / 2 + b, 3 * Math.PI / 2 - b], [380, 84, -Math.PI / 2 - b, Math.PI / 2 + b]].forEach(([x, r, a0, a1]) => {
    const n = r > 70 ? 7 : 5; for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * (i + 0.5) / n; out.push([x, r, a]); } }); return out; })();
  const r8 = ctx => { const t = now(), w1 = 2.2, vb = 58 * w1, y = 330;
    stand(ctx, 380, y, 120); motor(ctx, 110, y);
    belt(ctx, BP8, vb * t); pulley(ctx, 110, y, 58, w1 * t); pulley(ctx, 380, y, 84, vb / 84 * t);
    CF8.forEach(([x, r, a]) => arrow(ctx, x + (r + 7) * Math.cos(a), y + (r + 7) * Math.sin(a), x + (r + 26) * Math.cos(a), y + (r + 26) * Math.sin(a), RED, 2.5));
    txt(ctx, 'T_c', 470, 215, RED, 17);
    data(ctx, ['T_max = 2400 N', 'm = 0.8 kg/m', 'T_c = mv²'], 30, 140); };

  /* ================= H74 · Belt drives and gears ================= */
  G('w-tech')('H74', 'hsbelt', '⚙️', 'Belt Drive & Gears', 'Theory of Machines: N₁d₁ = N₂d₂, N₁T₁ = N₂T₂, T₁/T₂ = e^(μθ)',
    'A belt that does not slip moves both pulley rims at the same speed, so the speeds go inversely as the diameters: <b>N₁d₁ = N₂d₂</b>. With a slip of s %, the driven pulley loses that share: <b>N₂ = N₁(d₁/d₂)(1 − s/100)</b>. Gears in mesh share the same teeth per second, so <b>N₁T₁ = N₂T₂</b>, and each mesh <b>reverses the direction</b>. An <b>idler</b> between driver and driven changes neither the ratio nor the speed, only the direction. In a <b>compound train</b> two gears share a shaft, and the train value is the <b>product of the driver teeth ÷ the product of the driven teeth</b>. A flat belt grips by friction: the tight and slack tensions satisfy <b>T₁/T₂ = e^(μθ)</b> with the lap angle θ in radians, and the power is <b>P = (T₁ − T₂)v</b>. At high speed the belt\'s own mass adds a <b>centrifugal tension T_c = mv²</b>, and the power is greatest when <b>T_c = T_max/3</b>.',
    'N₁d₁ = N₂d₂      N₂ = N₁(d₁/d₂)(1 − s/100)      N₁T₁ = N₂T₂      train value = product of driver teeth ÷ product of driven teeth      T₁/T₂ = e^(μθ), θ in rad      P = (T₁ − T₂)v      T_c = mv²      P max when T_c = T_max/3, v = √(T_max/(3m))',
    'Speeds go inversely as diameters (belts) or as teeth (gears). Slip takes s % off the driven speed. Every mesh reverses the direction. In e^(μθ) the angle must be in radians: 180° = π. Power uses the difference T₁ − T₂.',
    'Turn the pedals of a bicycle once by hand and count how many times the back wheel turns, then count the teeth on the two sprockets and compare. Wrap a rope once and then twice round a smooth pole and feel how much less you need to pull to hold a bucket.',
    [ pic('Belt drive, no slip', 'A motor pulley of diameter <b>150 mm</b> turns at <b>1440 rpm</b> and drives a <b>450 mm</b> pulley through a flat belt that does not slip. Set the speed N₂ of the driven pulley.', 480, [0, 1500, 10, 'driven speed (rpm)'],
        'With no slip both rims move at the belt speed, so N₁d₁ = N₂d₂: N₂ = 1440 × 150 ÷ 450 = 1440 ÷ 3 = 480 rpm. The bigger pulley turns more slowly.', r1),
      pic('Belt drive with slip', 'The same drive (<b>150 mm</b> at <b>1440 rpm</b> driving <b>450 mm</b>) now slips by <b>2 %</b>. Set the driven speed N₂ = N₁(d₁/d₂)(1 − s/100).', 470.4, [440, 500, 0.2, 'driven speed (rpm)'],
        'N₂ = 1440 × (150 ÷ 450) × (1 − 0.02) = 480 × 0.98 = 470.4 rpm. Slip always leaves the driven pulley a little slower than the no-slip 480 rpm.', r2),
      chp('Which way does it turn?', 'A <b>20-tooth</b> driver turns clockwise. It drives a <b>60-tooth</b> gear through a <b>40-tooth</b> idler in between. Which way does the driven gear turn?', ['Anticlockwise, opposite to the driver', 'Clockwise, the same as the driver', 'It depends on the idler size', 'It depends on the driven gear size'], 2,
        'Each mesh reverses the direction: the driver turns clockwise, the idler anticlockwise and the driven gear clockwise again. The size of the idler changes neither the direction nor the overall ratio.', r3),
      pic('Simple gear train', 'The <b>20-tooth</b> driver turns at <b>900 rpm</b> and drives a <b>40-tooth</b> idler, which drives a <b>60-tooth</b> gear. Set the speed of the driven gear.', 300, [0, 1200, 10, 'driven speed (rpm)'],
        'N₁T₁ = N₂T₂ along the train: the idler turns at 900 × 20 ÷ 40 = 450 rpm and the driven gear at 450 × 40 ÷ 60 = 300 rpm. The idler cancels out: 900 × 20 ÷ 60 = 300 rpm.', r4),
      pic('Compound gear train', 'Gear A (<b>20 teeth</b>, <b>1200 rpm</b>) drives gear B (<b>60 teeth</b>). Gear C (<b>25 teeth</b>) is fixed on the same shaft as B and drives gear D (<b>50 teeth</b>). Set the speed of D.', 200, [0, 1200, 10, 'driven speed (rpm)'],
        'Train value = product of driver teeth ÷ product of driven teeth = (20 × 25) ÷ (60 × 50) = 500 ÷ 3000 = 1/6, so N_D = 1200 ÷ 6 = 200 rpm. B and C share a shaft, so both turn at 1200 × 20 ÷ 60 = 400 rpm.', r5),
      pic('Tension ratio', 'A flat belt laps <b>180°</b> round a pulley with friction coefficient <b>μ = 0.3</b>. The slack side pulls with <b>T₂ = 400 N</b>. Using T₁/T₂ = e^(μθ) with θ in radians, set the tight-side tension T₁ to the nearest 10 N.', 1030, [0, 2000, 10, 'tight-side tension (N)'],
        'θ = 180° = π rad, so μθ = 0.3π ≈ 0.942 and e^(0.3π) ≈ 2.566. T₁ = 400 × 2.566 ≈ 1026 N, about 1030 N. Putting θ in degrees would give an impossible answer.', r6),
      pic('Power transmitted', 'The tight side of a belt pulls with <b>T₁ = 1000 N</b>, the slack side with <b>T₂ = 400 N</b>, and the belt runs at <b>v = 10 m/s</b>. Set the power transmitted P = (T₁ − T₂)v, in kW.', 6, [0, 20, 0.5, 'power (kW)'],
        'P = (1000 − 400) × 10 = 600 × 10 = 6000 W = 6 kW. Only the difference in tension turns the pulley; using T₁ alone would give 10 kW.', r7),
      chp('Speed for maximum power', 'A belt may carry at most <b>T_max = 2400 N</b> and has a mass of <b>0.8 kg</b> per metre, so its centrifugal tension is T_c = mv². At what belt speed does it transmit the most power?', ['54.8 m/s', '38.7 m/s', '31.6 m/s', '1000 m/s'], 3,
        'Power is greatest when T_c = T_max ÷ 3: 0.8v² = 800, so v² = 1000 and v = √1000 ≈ 31.6 m/s. At 54.8 m/s the whole 2400 N would be centrifugal tension and the belt would transmit nothing.', r8) ]);
})();
