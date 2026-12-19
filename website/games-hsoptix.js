/* ================= MIDDLE SCHOOL · Physical science · Light behaviours (syllabus topic H100) =================
   Nine things light can do: reflect, refract, disperse, focus (converging lens), diverge (diverging lens), be absorbed,
   cast a shadow, be transmitted (through glass, along an optical fibre) and fluoresce (UV in, visible light out).
   Eight rounds: the law of reflection, shadow size from similar triangles, the colour order of a rainbow, a prism,
   a magnifying glass, a black T-shirt in the sun, an optical fibre and a highlighter under UV.
   Animated: light pulses travelling along rays, bouncing off a mirror, splitting in a prism and running along a fibre,
   rain falling, shirts swaying, a gently glowing fluorescent rock. Nothing flashes; every picture is complete at time 0.
   Placed in Middle School · Physical Science (Physics room), grades 6–8. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Middle School Science · Grades 6–8 · Light';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const FONT = z => '800 ' + z + 'px Nunito, "Noto Sans", sans-serif';
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DEG = Math.PI / 180, RAY = '#f2b233', PULSE = '#d9600f', DARK = '#5d6475';
  const seed = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };   // fixed pseudo-random numbers
  const fr = x => x - Math.floor(x);
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 2.5) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(11, L * 0.5);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const path = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  // light pulses running along a path of points: n short bright dashes, one lap every `per` seconds (evenly spread at time 0)
  const pulses = (ctx, pts, per, n, col = PULSE, len = 16, lw = 5) => { const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
    const at = s => { let i = 0; while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; } const f = seg[i] ? Math.max(0, Math.min(1, s / seg[i])) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; };
    const t = now(); for (let k = 0; k < n; k++) { const p = fr(t / per + (k + 0.5) / n), s = p * tot, a = at(s), b = at(Math.max(0, s - len));
      ctx.globalAlpha = Math.min(1, p / 0.06, (1 - p) / 0.06); line(ctx, b[0], b[1], a[0], a[1], col, lw); } ctx.globalAlpha = 1; };
  const ray = (ctx, pts, per = 3, n = 3) => { path(ctx, pts, RAY, 3); pulses(ctx, pts, per, n); };
  const sun = (ctx, x, y, r = 26) => { const t = now(); for (let k = 0; k < 12; k++) { const a = k * TAU / 12 + t * 0.15; line(ctx, x + (r + 6) * Math.cos(a), y + (r + 6) * Math.sin(a), x + (r + 16) * Math.cos(a), y + (r + 16) * Math.sin(a), '#f2b233', 3); }
    circ(ctx, x, y, r, '#ffd54a', '#e8a317', 2); };
  // a label in the chosen language, shrunk to fit maxW
  const lab = (ctx, key, x, y, align = 'center', col = SOFT, size = 15, maxW = 120) => { const s = T(key); ctx.save(); let z = size; for (; z > 10; z--) { ctx.font = FONT(z); if (ctx.measureText(s).width <= maxW) break; } ctx.restore(); txt(ctx, s, x, y, col, z, align); };
  const panel = (ctx, fill = 'rgba(255,255,255,.55)') => { ctx.fillStyle = fill; U.rr(ctx, 26, 92, 478, 410, 18); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; ctx.stroke(); };

  /* ---- four-option rounds: picture on the left, options on the right ----
     Each option fits its box: one line, shrinking from 20 px down to 17 px; if it is still too long, two lines (17 px, smaller only if needed). */
  const wrap2 = (ctx, s, maxW, z) => { ctx.font = FONT(z); const ws = s.split(' '); if (ws.length < 2) return null; let best = null;
    for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), w = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (!best || w < best.w) best = { a, b, w }; }
    return best && best.w <= maxW ? [best.a, best.b] : null; };
  const option = (ctx, s, x, y, maxW, col) => { ctx.save(); let done = false;
    for (let z = 20; z >= 17 && !done; z--) { ctx.font = FONT(z); if (ctx.measureText(s).width <= maxW) { ctx.restore(); txt(ctx, s, x, y + 45, col, z); return; } }
    for (let z = 17; z >= 12; z--) { const two = wrap2(ctx, s, maxW, z); if (two) { ctx.restore(); txt(ctx, two[0], x, y + 34, col, z); txt(ctx, two[1], x, y + 34 + z + 4, col, z); return; } }
    ctx.restore(); const two = wrap2(ctx, s, 1e9, 12) || [s, '']; txt(ctx, two[0], x, y + 34, col, 12); txt(ctx, two[1], x, y + 50, col, 12); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 45, on ? '#fff' : VIO, 20); option(ctx, T(o), 572, y, 345, on ? '#fff' : INK); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: a laser beam hits a flat mirror 35° from the normal; the reflected ray is drawn at the angle set on the slider
  const R1P = [330, 410], R1S = [R1P[0] - 250 * Math.sin(35 * DEG), R1P[1] - 250 * Math.cos(35 * DEG)];
  const r1 = (ctx, v) => { const [px, py] = R1P, th = Math.max(0, Math.min(90, v)) * DEG, E = [px + 250 * Math.sin(th), py - 250 * Math.cos(th)];
    // mirror: silvered strip with hatching behind it
    ctx.fillStyle = '#cfe3f2'; ctx.fillRect(80, py, 520, 10); line(ctx, 80, py, 600, py, '#5b7fa3', 3);
    for (let x = 86; x < 600; x += 16) line(ctx, x, py + 10, x - 10, py + 24, '#8a8fa8', 1.5);
    ctx.setLineDash([7, 6]); line(ctx, px, py, px, 140, SOFT, 2); ctx.setLineDash([]); line(ctx, px - 8, py, px - 8, py - 8, SOFT, 1.5); line(ctx, px - 8, py - 8, px, py - 8, SOFT, 1.5);
    // angle arcs: the given 35° on the incident side, the student's angle on the other side (no number there)
    ctx.strokeStyle = ORG; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(px, py, 64, -Math.PI / 2 - 35 * DEG, -Math.PI / 2); ctx.stroke();
    const ma = -Math.PI / 2 - 17.5 * DEG; txt(ctx, '35°', px + 88 * Math.cos(ma), py + 88 * Math.sin(ma) + 6, ORG, 18, 'center');
    if (th > 0.01) { ctx.strokeStyle = VIO; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(px, py, 52, -Math.PI / 2, -Math.PI / 2 + th); ctx.stroke(); }
    // laser pen at the start of the beam
    const a = Math.atan2(py - R1S[1], px - R1S[0]); ctx.save(); ctx.translate(R1S[0], R1S[1]); ctx.rotate(a); ctx.fillStyle = '#3f4456'; U.rr(ctx, -62, -9, 62, 18, 5); ctx.fill(); ctx.fillStyle = RED; ctx.fillRect(-4, -4, 4, 8); ctx.restore();
    ray(ctx, [R1S, R1P, E], 3, 3);
    lab(ctx, 'normal', px + 10, 156, 'left'); lab(ctx, 'mirror', 596, py + 44, 'right'); };

  // R2: lamp, card and screen to scale (5 px per cm); the shadow on the screen is the height set on the slider
  const S = 6, LX = 76, AX = 290, OX = LX + 20 * S, SX = LX + 60 * S;
  const RAYS2 = Array.from({ length: 9 }, (_, i) => -0.62 + i * 0.155);
  const r2 = (ctx, v) => { const t = now(), h = Math.max(0, Math.min(60, v)) * S / 2, GY = 472;
    line(ctx, 40, GY, 480, GY, '#a08a6a', 4);
    // light leaving the lamp (only near the lamp, so the picture does not draw the answer)
    ctx.save(); ctx.beginPath(); ctx.rect(LX, 150, OX - LX - 16, 300); ctx.clip();
    RAYS2.forEach((a, i) => { line(ctx, LX + 18 * Math.cos(a), AX + 18 * Math.sin(a), LX + 100 * Math.cos(a), AX + 100 * Math.sin(a), 'rgba(242,178,51,.45)', 2);
      const p = fr(t / 1.6 + i * 0.37), r = 20 + 80 * p; ctx.globalAlpha = 1 - p; dot(ctx, LX + r * Math.cos(a), AX + r * Math.sin(a), PULSE, 3.5); }); ctx.restore(); ctx.globalAlpha = 1;
    // lamp on its stand
    line(ctx, LX, AX + 16, LX, GY, DARK, 5); circ(ctx, LX, AX, 22 + 3 * Math.sin(t * TAU / 4), 'rgba(255,213,74,.35)'); circ(ctx, LX, AX, 14, '#ffe27a', '#c99a1b', 2);
    // the card on a thin stand
    line(ctx, OX, AX + 30, OX, GY, '#8a8fa8', 2); ctx.fillStyle = '#4a4f63'; ctx.fillRect(OX - 3, AX - 30, 6, 60);
    arrow(ctx, OX + 16, AX, OX + 16, AX - 29, ORG, 2); arrow(ctx, OX + 16, AX, OX + 16, AX + 29, ORG, 2); txt(ctx, '10 cm', OX + 24, AX + 6, ORG, 15, 'left');
    // screen, lit by the lamp, with the shadow set on the slider
    ctx.fillStyle = '#fff6cf'; ctx.fillRect(SX, 104, 16, GY - 104); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(SX, 104, 16, GY - 104);
    if (h > 0.5) { ctx.fillStyle = 'rgba(60,64,80,.82)'; ctx.fillRect(SX + 1, AX - h, 14, 2 * h);
      arrow(ctx, SX + 34, AX, SX + 34, AX - h, VIO, 2.5); arrow(ctx, SX + 34, AX, SX + 34, AX + h, VIO, 2.5); }
    // distances from the lamp
    const dim = (x1, y, s) => { line(ctx, LX, y, x1, y, SOFT, 1.5); line(ctx, LX, y - 6, LX, y + 6, SOFT, 1.5); line(ctx, x1, y - 6, x1, y + 6, SOFT, 1.5); U.text(ctx, s, (LX + x1) / 2, y + 5, { size:15, color:INK, align:'center', bg:'#f1ebe0' }); };
    dim(OX, 490, '20 cm'); dim(SX, 510, '60 cm');
    lab(ctx, 'lamp', LX, 252, 'center', SOFT, 15, 100); lab(ctx, 'object', OX, 248, 'center', SOFT, 15, 100); lab(ctx, 'screen', SX + 8, 96, 'center', SOFT, 15, 140); };

  // R3: a rainbow after a shower, its bands drawn without colour; rain falls from the cloud
  const DROPS = Array.from({ length: 34 }, (_, i) => [200 + seed(i) * 290, seed(i + 50), 0.8 + 0.4 * seed(i + 99)]);
  const r3 = ctx => { const t = now(); ctx.save(); U.rr(ctx, 26, 92, 478, 410, 18); ctx.clip();
    const g = ctx.createLinearGradient(0, 92, 0, 440); g.addColorStop(0, '#9fcdf0'); g.addColorStop(1, '#e3f2fb'); ctx.fillStyle = g; ctx.fillRect(26, 92, 478, 410);
    // rain under the cloud
    DROPS.forEach(([x, p, s]) => { const y = 170 + fr(p + t * 0.55 * s) * 270; line(ctx, x, y, x - 3, y + 12, 'rgba(70,110,170,.55)', 2); });
    // the rainbow: seven bands, all the same neutral shade, outside edge marked by an arrow
    const cx = 330, cy = 452; for (let i = 0; i < 7; i++) { ctx.strokeStyle = i % 2 ? 'rgba(235,238,245,.95)' : 'rgba(205,210,222,.95)'; ctx.lineWidth = 11; ctx.beginPath(); ctx.arc(cx, cy, 190 - i * 11 - 5.5, Math.PI, TAU); ctx.stroke(); }
    ctx.strokeStyle = '#8a8fa8'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, 190, Math.PI, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, 113, Math.PI, TAU); ctx.stroke();
    const sa = Math.PI + (Math.PI - 0.4) * fr(t / 7); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 4; [189, 114].forEach(r => { ctx.beginPath(); ctx.arc(cx, cy, r, sa, sa + 0.4); ctx.stroke(); });
    arrow(ctx, cx, cy - 232, cx, cy - 196, VIO, 3);
    // cloud, sun behind the viewer (low on the left), the ground and the viewer seen from behind
    [[300, 150, 34], [340, 136, 40], [385, 150, 34], [430, 156, 28], [262, 160, 24]].forEach(([x, y, r]) => circ(ctx, x + 6 * Math.sin(t * 0.3), y, r, '#8d97a8'));
    sun(ctx, 72, 400, 22);
    ctx.fillStyle = '#7dbb63'; ctx.fillRect(26, 440, 478, 70);
    const vx = 150, vy = 470; circ(ctx, vx, vy - 52, 12, '#5a3e2b'); ctx.fillStyle = '#3d6fb6'; U.rr(ctx, vx - 13, vy - 40, 26, 34, 8); ctx.fill(); line(ctx, vx - 6, vy - 8, vx - 7, vy + 12, '#2f3445', 6); line(ctx, vx + 6, vy - 8, vx + 7, vy + 12, '#2f3445', 6);
    ctx.restore(); };

  // R4: white light through a glass prism, fanning out into colours on a screen (red bent least, violet most)
  const SPEC = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#3949ab', '#8e24aa'];
  const PA = [260, 170], PB = [160, 340], PC = [360, 340], IN = [210, 255], OUT = [316, 265];
  const r4 = ctx => { const t = now(); panel(ctx);
    // the incoming white beam
    path(ctx, [[40, 262], IN], '#c9c2b0', 9); path(ctx, [[40, 262], IN], '#ffffff', 6); pulses(ctx, [[40, 262], IN], 2.2, 3, '#e8a317', 14, 4);
    // the prism
    ctx.fillStyle = 'rgba(190,225,245,.55)'; ctx.beginPath(); ctx.moveTo(...PA); ctx.lineTo(...PB); ctx.lineTo(...PC); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#5b7fa3'; ctx.lineWidth = 3; ctx.stroke();
    path(ctx, [IN, OUT], 'rgba(255,255,255,.95)', 6);
    // the fan of colours to the screen
    SPEC.forEach((c, i) => { const E = [468, 300 + i * 17]; path(ctx, [OUT, E], c, 3); pulses(ctx, [OUT, E], 2.2, 2, c, 12, 5); ctx.fillStyle = c; ctx.fillRect(470, E[1] - 8, 14, 17); });
    ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(470, 280, 14, 160);
    const k = 0.5 + 0.5 * Math.sin(t * TAU / 5); ctx.fillStyle = 'rgba(255,255,255,' + (0.1 + 0.15 * k).toFixed(2) + ')'; ctx.beginPath(); ctx.moveTo(...PA); ctx.lineTo(PA[0] - 14, PA[1] + 28); ctx.lineTo(PA[0] + 2, PA[1] + 28); ctx.closePath(); ctx.fill(); };

  // R5: sunlight arriving at a magnifying glass held over paper; a small bright spot on the paper (rays below the lens are not drawn)
  const r5 = ctx => { const t = now(); panel(ctx); sun(ctx, 260, 132, 24);
    const lx = 250, ly = 285, half = 120, th = 16;
    for (let i = 0; i < 7; i++) { const x = lx - 90 + i * 30, yb = ly - th * (1 - Math.pow((x - lx) / half, 2)) - 2; ray(ctx, [[x, 176], [x, yb]], 1.8, 2); }
    // the paper on the table
    ctx.fillStyle = '#fbfaf5'; ctx.beginPath(); ctx.moveTo(90, 470); ctx.lineTo(150, 420); ctx.lineTo(450, 420); ctx.lineTo(400, 470); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#b8ad96'; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k < 4; k++) line(ctx, 160 + k * 6, 430 + k * 10, 300 + k * 6, 430 + k * 10, '#d8d2c4', 2);
    // the lens (seen side-on) and its handle
    ctx.fillStyle = 'rgba(190,225,245,.7)'; ctx.beginPath(); ctx.moveTo(lx - half, ly); ctx.quadraticCurveTo(lx, ly - 2 * th, lx + half, ly); ctx.quadraticCurveTo(lx, ly + 2 * th, lx - half, ly); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#3f4456'; ctx.lineWidth = 4; ctx.stroke(); line(ctx, lx + half, ly, lx + half + 70, ly + 40, '#7a4b2a', 10);
    // the bright spot: a steady small glow that breathes slowly
    const k = 0.5 + 0.5 * Math.sin(t * TAU / 4); circ(ctx, lx, 446, 16 + 3 * k, 'rgba(255,214,74,.35)'); circ(ctx, lx, 446, 6, '#fffbe0', '#f2b233', 2); };

  // R6: a black and a white T-shirt on a washing line, the same sunlight reaching both
  const shirt = (ctx, x, y, fill, edge, a) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = fill; ctx.beginPath();
    ctx.moveTo(-28, 0); ctx.lineTo(-58, 22); ctx.lineTo(-44, 46); ctx.lineTo(-32, 38); ctx.lineTo(-32, 120); ctx.lineTo(32, 120); ctx.lineTo(32, 38); ctx.lineTo(44, 46); ctx.lineTo(58, 22); ctx.lineTo(28, 0); ctx.quadraticCurveTo(0, 16, -28, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = edge; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = '#e8c547'; ctx.fillRect(-30, -8, 6, 14); ctx.fillRect(24, -8, 6, 14); ctx.restore(); };
  const r6 = ctx => { const t = now(); panel(ctx); sun(ctx, 285, 136, 24);
    line(ctx, 60, 470, 60, 220, '#7a4b2a', 6); line(ctx, 476, 470, 476, 214, '#7a4b2a', 6); line(ctx, 60, 228, 476, 222, '#555', 2); line(ctx, 40, 470, 490, 470, '#7dbb63', 6);
    const SH = [[170, '#25272e', '#000'], [400, '#ffffff', '#9aa1b2']];
    SH.forEach(([x], i) => [[-20, 300], [6, 335], [22, 282]].forEach(([dx, ty], j) => { const sx = 285 + (i ? 1 : -1) * (10 + 9 * j), sy = 168 + 4 * j; ray(ctx, [[sx, sy], [x + dx, ty]], 2.4, 2); }));
    SH.forEach(([x, f, e], i) => shirt(ctx, x, 228 - (x - 60) * 6 / 416, f, e, 0.04 * Math.sin(t * 1.1 + i * 1.7))); };

  // R7: an optical fibre carrying light pulses from a source round its bends to a house
  const FIB = (() => { const P = [[96, 300], [150, 300], [190, 170], [260, 150], [300, 250], [250, 360], [330, 420], [420, 380], [440, 300]], out = [];
    for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
      for (let s = 0; s < 1; s += 0.1) { const s2 = s * s, s3 = s2 * s, c = (a, b, c2, d) => 0.5 * (2 * b + (-a + c2) * s + (2 * a - 5 * b + 4 * c2 - d) * s2 + (-a + 3 * b - 3 * c2 + d) * s3);
        out.push([c(p0[0], p1[0], p2[0], p3[0]), c(p0[1], p1[1], p2[1], p3[1])]); } } out.push(P[P.length - 1]); return out; })();
  const r7 = ctx => { const t = now(); panel(ctx);
    // light source box
    ctx.fillStyle = '#3f4456'; U.rr(ctx, 40, 278, 58, 44, 8); ctx.fill(); circ(ctx, 98, 300, 7, '#ffd54a', '#c99a1b', 2);
    // the fibre: cladding and glass core, pulses running along it
    path(ctx, FIB, 'rgba(120,150,185,.55)', 16); path(ctx, FIB, '#eef7ff', 6); pulses(ctx, FIB, 4, 5, '#ff8c1a', 18, 5);
    // the house at the far end, with a glow where the light arrives
    const hx = 420, hy = 230; ctx.fillStyle = '#f3e2c4'; ctx.fillRect(hx, hy, 70, 60); ctx.strokeStyle = '#8a6d45'; ctx.lineWidth = 2; ctx.strokeRect(hx, hy, 70, 60);
    ctx.fillStyle = '#c0504d'; ctx.beginPath(); ctx.moveTo(hx - 8, hy); ctx.lineTo(hx + 35, hy - 36); ctx.lineTo(hx + 78, hy); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#9cc6f0'; ctx.fillRect(hx + 40, hy + 14, 20, 18); ctx.fillStyle = '#7a4b2a'; ctx.fillRect(hx + 12, hy + 28, 16, 32);
    const k = 0.5 + 0.5 * Math.sin(t * TAU / 4); circ(ctx, 440, 300, 9 + 2 * k, 'rgba(255,170,60,.35)');
    // a cross-section of the fibre: glass core inside its cladding
    circ(ctx, 110, 440, 34, 'rgba(120,150,185,.55)', '#5b7fa3', 2); circ(ctx, 110, 440, 14, '#eef7ff', '#5b7fa3', 1.5); circ(ctx, 110, 440, 5 + 2 * k, 'rgba(255,140,26,.55)');
    ctx.setLineDash([4, 4]); line(ctx, 144, 440, 236, 372, '#8a8fa8', 1.5); ctx.setLineDash([]); };

  // R8: a UV lamp in a dark room; a highlighted page and a fluorescent rock glow softly
  const ROCK = Array.from({ length: 11 }, (_, i) => { const a = i * TAU / 11, r = 52 + 14 * seed(i + 7); return [370 + r * 1.25 * Math.cos(a), 420 + r * 0.62 * Math.sin(a)]; });
  const SPOTS = [[352, 404, 12], [392, 422, 9], [340, 432, 7], [404, 398, 7]];
  const r8 = ctx => { const t = now(); panel(ctx, '#1b1838');
    // the lamp tube with a soft violet halo
    ctx.fillStyle = 'rgba(150,90,255,.22)'; U.rr(ctx, 90, 118, 340, 36, 18); ctx.fill(); ctx.fillStyle = '#7e57c2'; U.rr(ctx, 104, 128, 312, 16, 8); ctx.fill(); ctx.fillStyle = '#3f4456'; ctx.fillRect(96, 124, 10, 24); ctx.fillRect(414, 124, 10, 24);
    // invisible UV drawn as faint dashed violet lines moving down
    ctx.setLineDash([6, 10]); ctx.lineDashOffset = -t * 30; [[150, 340], [200, 340], [250, 350], [330, 370], [380, 372], [420, 380]].forEach(([x1, y1], i) => line(ctx, 120 + i * 56, 150, x1, y1, 'rgba(170,120,255,.6)', 2)); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    const k = 0.5 + 0.5 * Math.sin(t * TAU / 4);
    // the page with dim lines of writing and a glowing highlighter stroke
    ctx.save(); ctx.translate(180, 410); ctx.rotate(-0.08); ctx.fillStyle = '#5a5870'; ctx.fillRect(-90, -60, 180, 120);
    for (let j = 0; j < 5; j++) line(ctx, -74, -40 + j * 20, 74 - (j % 2) * 30, -40 + j * 20, '#77748c', 3);
    ctx.fillStyle = 'rgba(220,255,80,' + (0.35 + 0.15 * k).toFixed(2) + ')'; ctx.fillRect(-82, -11, 150, 22); ctx.fillStyle = '#e6ff5c'; ctx.fillRect(-78, -7, 142, 14); ctx.restore();
    // the rock with glowing patches
    ctx.fillStyle = '#4b4a5c'; ctx.beginPath(); ROCK.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#2e2d3a'; ctx.lineWidth = 2; ctx.stroke();
    SPOTS.forEach(([x, y, r], i) => { circ(ctx, x, y, r + 6 + 2 * Math.sin(t * TAU / 5 + i), 'rgba(80,255,140,.25)'); circ(ctx, x, y, r, '#5dff9a'); }); };

  /* ================= H100 · Light behaviours ================= */
  G('ms-phys')('H100', 'hsoptix', '🌈', 'Light Behaviours', 'How Light Behaves: Reflect, Refract, Disperse, Focus, Absorb, Glow',
    'Light travels in straight lines until something changes its path. A mirror <b>reflects</b> it: the angle of reflection equals the angle of incidence, both measured from the <b>normal</b>, the line at 90° to the mirror. Because light goes straight, an object that blocks it casts a <b>shadow</b> whose size follows from similar triangles. Glass and water <b>refract</b> (bend) light, and each colour bends by a different amount, so a prism or a raindrop <b>disperses</b> white light into red, orange, yellow, green, blue, indigo and violet. A convex (converging) lens <b>focuses</b> rays to a point; a concave (diverging) lens <b>spreads</b> them out. Dark surfaces <b>absorb</b> light and warm up; clear materials <b>transmit</b> it, and an optical fibre keeps light inside its glass by <b>total internal reflection</b>. Some materials <b>fluoresce</b>: they take in invisible ultraviolet and give out visible light.',
    'angle of reflection = angle of incidence (both from the normal)      shadow height = object height × (lamp-to-screen ÷ lamp-to-object)      rainbow, outside → inside: red, orange, yellow, green, blue, indigo, violet',
    'Measure angles from the normal. For a shadow, compare the distances from the lamp: the shadow is bigger than the object by the same factor. In the choice rounds, ask what happens to the light: does it bounce, bend, split into colours, meet at a point, spread out, get soaked up, travel through, or come back as a different colour?',
    'Make shadow puppets on a wall and move your hand towards the lamp: the shadow grows. Shine a torch through a glass of water and look for colours at the edges. Hold a magnifying glass between a window and a sheet of paper and move it until a sharp picture of the window appears. Never look at the Sun, a laser or a UV lamp.',
    [ pic('Mirror bounce', 'A laser beam hits a flat mirror. The angle between the beam and the <b>normal</b> (the dashed line at 90° to the mirror) is <b>35°</b>. Set the angle of reflection, measured from the normal.', 35, [0, 90, 1, 'angle of reflection (°)'],
        'The law of reflection: the angle of reflection equals the angle of incidence, both measured from the normal. 35° in, so 35° out. (Measured from the mirror surface, both angles would be 90° − 35° = 55°.)', r1),
      pic('Shadow size', 'A lamp shines on a card <b>10 cm</b> tall standing <b>20 cm</b> from the lamp. A screen stands <b>60 cm</b> from the lamp. Light travels in straight lines. How tall is the card\'s shadow on the screen?', 30, [0, 60, 1, 'shadow height (cm)'],
        'The rays from the lamp past the top and bottom of the card spread out in straight lines and make similar triangles. The screen is 60 ÷ 20 = 3 times as far from the lamp as the card, so the shadow is 3 × 10 = 30 cm tall.', r2),
      chp('Rainbow order', 'After a shower the Sun is behind you, and a <b>rainbow</b> stands in the rain in front of you. Which list gives its colours in order, from the <b>outside edge</b> of the arch to the inside?', ['Violet, indigo, blue, green, yellow, orange, red', 'Red, orange, yellow, green, blue, indigo, violet', 'Red, yellow, orange, green, indigo, blue, violet', 'Red, orange, yellow, blue, green, indigo, violet'], 2,
        'Inside each raindrop sunlight bends, reflects off the back of the drop and bends again, and every colour bends by a different amount: red the least, violet the most. So red is always the outside edge and violet the inside: red, orange, yellow, green, blue, indigo, violet.', r3),
      chp('Through a prism', 'A narrow beam of white light passes through a glass <b>prism</b> and comes out as a fan of colours on a screen. Which behaviour of light is this?', ['Dispersion', 'Reflection', 'Absorption', 'Fluorescence'], 1,
        'Glass bends (refracts) each colour by a slightly different amount, violet the most and red the least, so the white beam spreads out into its colours. Splitting white light into colours is called dispersion.', r4),
      chp('Magnifying glass', 'On a sunny day a magnifying glass is held above a sheet of paper. Under it a <b>tiny, very bright spot</b> appears and the paper gets hot. What does the lens do to the sunlight? (Never look at the Sun through a lens.)', ['Diverging: it spreads the light out', 'Reflection: it bounces light back', 'Focusing: it brings light to a point', 'Dispersion: it splits light into colours'], 3,
        'A magnifying glass is a convex (converging) lens: thicker in the middle, it bends the parallel rays from the Sun inward so that they meet at one point, the focus. All the light that hit the lens lands on that tiny spot, so it is bright and hot. A concave lens would spread the rays out instead.', r5),
      chp('Black T-shirt', 'A <b>black</b> T-shirt and a <b>white</b> T-shirt hang in the same sunshine. After an hour the black one is much hotter. What happens to most of the light that hits the black shirt?', ['It is reflected back', 'It passes straight through', 'It is focused to a point', 'It is absorbed and turns into heat'], 4,
        'A black surface absorbs almost all the colours of light, and the absorbed energy warms the cloth. A white surface reflects most of the light, so it stays cooler. That is why light-coloured clothes feel cooler in summer.', r6),
      chp('Optical fibre', 'A thin glass <b>optical fibre</b> carries internet signals as pulses of light, even round the bends of the cable. The light stays inside the glass the whole way. What keeps it in?', ['The glass absorbs the light', 'Total internal reflection at the walls', 'The fibre splits light into colours', 'The light fluoresces in the glass'], 2,
        'Light in the glass core meets the wall at a large angle, bigger than the critical angle, so all of it reflects back into the core: total internal reflection. It zigzags along, bend after bend, so the fibre transmits the light from end to end with very little loss.', r7),
      chp('Glow under UV', 'In a dark room an <b>ultraviolet (UV)</b> lamp shines on a page marked with a highlighter pen and on a special rock. We cannot see UV, yet the ink and the rock glow with bright <b>visible</b> light. Which behaviour is this?', ['Reflection: UV bounces off', 'Refraction: UV bends', 'Fluorescence: UV in, visible light out', 'Shadow: UV is blocked'], 3,
        'The ink and some minerals fluoresce: they absorb invisible ultraviolet light and at once give the energy out again as visible light, here green and yellow. When the UV lamp is switched off, the glow stops.', r8) ]);
})();
