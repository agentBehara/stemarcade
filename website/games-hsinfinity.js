/* ================= HIGH SCHOOL · Physics · The infinity mirror (syllabus topic H86) =================
   A one-way (partly reflecting) front mirror and a full back mirror, with a low-voltage LED strip between them.
   The pictures are a cross-section (eye, front mirror, gap, back mirror, a light pulse bouncing across the gap and
   leaking a little light out at every pass through the front mirror) and a front view of the glowing tunnel whose
   rings recede and fade, with a calm brightness wave running inward.
   Eight rounds: depth of the n-th image 2n × d, brightness after n round trips (R_front × R_back)ⁿ, why the tunnel
   fades, images between angled mirrors 360° ÷ θ − 1, why you see the tunnel but hardly your face, plane-mirror image
   distance, the light delay t = distance ÷ c, and how many images stay brighter than 10 %. Placed in Waves & Optics. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Ray Optics · The Infinity Mirror';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, GLASS = '#7fb3e0', SILVER = '#8c93a6', DARK = '#5d6475', LED = '#ffd166', NIGHT = '#151a2b';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const data = (ctx, list, x = 712, y = 224, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 28, col, 19));
  const glow = (ctx, x, y, r, a = 1, col = '255,209,102') => { ctx.fillStyle = 'rgba(' + col + ',' + (0.22 * a).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(x, y, r * 2.2, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(' + col + ',' + Math.min(1, a).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };
  // a small eye looking to the right
  const eye = (ctx, x, y, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); x = 0; y = 0; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x - 20, y); ctx.quadraticCurveTo(x, y - 16, x + 20, y); ctx.quadraticCurveTo(x, y + 16, x - 20, y); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke(); circ(ctx, x + 6, y, 7, '#4f7fb8'); circ(ctx, x + 7, y, 3.2, INK); ctx.restore(); };
  // a mirror seen edge-on: one-way glass (thin silver film) or a full mirror (hatched back)
  const mirror = (ctx, x, y0, y1, full, back = 1) => { ctx.fillStyle = 'rgba(127,179,224,.35)'; ctx.fillRect(x - 5, y0, 10, y1 - y0);
    line(ctx, x, y0, x, y1, full ? SILVER : GLASS, full ? 5 : 3);
    if (full) for (let y = y0 + 6; y < y1; y += 14) line(ctx, x + back * 4, y, x + back * 14, y - 10, DARK, 1.5);
    else { ctx.setLineDash([3, 5]); line(ctx, x - 4, y0, x - 4, y1, SILVER, 1.5); ctx.setLineDash([]); } };

  /* ---- cross-section: eye on the left, front (one-way) mirror at FX, back mirror at FX + GP ----
     The LED sits against the inside of the front mirror at the top. A pulse runs down the zigzag between the mirrors:
     each pass through the front mirror leaks a little light out towards the eye. o.fade: the pulse dims at every
     reflection (×0.95 at the back, ×0.7 at the front); otherwise it keeps a steady brightness. */
  const zig = (FX, GP, Y0, n) => { const pts = []; for (let k = 0; k <= n; k++) pts.push([k % 2 ? FX + GP : FX, Y0 + k * 34]); return pts; };
  const along = (pts, u) => { const seg = []; let L = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
    let s = Math.max(0, Math.min(1, u)) * L; for (let i = 0; i < seg.length; i++) { if (s <= seg[i] || i === seg.length - 1) { const f = seg[i] ? Math.min(1, s / seg[i]) : 0; return { x:pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, y:pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, k:i }; } s -= seg[i]; }
    return { x:pts[0][0], y:pts[0][1], k:0 }; };
  const section = (ctx, o = {}) => { const t = now(), FX = o.fx || 190, GP = o.gp || 96, EX = o.ex || 80, Y0 = o.y0 || 168, Y1 = o.y1 || 384, n = 6;
    // room side and the box between the mirrors
    ctx.fillStyle = 'rgba(21,26,43,.06)'; ctx.fillRect(FX, Y0 - 26, GP, Y1 - Y0 + 52);
    ctx.fillStyle = '#4a4f63'; ctx.fillRect(FX - 6, Y0 - 32, GP + 22, 8); ctx.fillRect(FX - 6, Y1 + 24, GP + 22, 8);
    mirror(ctx, FX, Y0 - 24, Y1 + 24, false); mirror(ctx, FX + GP, Y0 - 24, Y1 + 24, true);
    // the static light path (faint), so the picture is complete when frozen
    const pts = zig(FX + 6, GP - 9, Y0 + 4, n);
    ctx.strokeStyle = 'rgba(224,168,0,.35)'; ctx.lineWidth = 2; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    // leaks out through the front mirror at each front hit (k even, k > 0), towards the eye
    let br = 1; const lev = [1];
    for (let k = 1; k <= n; k++) { br *= o.fade ? (k % 2 ? 0.95 : 0.7) : 1; lev.push(br); }
    for (let k = 2; k <= n; k += 2) { const [x, y] = pts[k], a = o.fade ? lev[k] : 0.8; ctx.globalAlpha = 0.25 + 0.6 * a; arrow(ctx, x - 6, y, x - 46, y + 4, '#e0a800', 2); ctx.globalAlpha = 1; }
    // the LED on the inside of the front mirror
    ctx.fillStyle = '#3f4456'; U.rr(ctx, FX + 4, Y0 - 12, 10, 16, 2); ctx.fill(); glow(ctx, FX + 9, Y0 + 2, 5);
    // the moving pulse: down the zigzag in 4 s, then a short rest at the far end
    const u = (t % 5) / 4, p = along(pts, u), a = o.fade ? lev[Math.min(n, p.k)] : 1;
    glow(ctx, p.x, p.y, 6, 0.3 + 0.7 * a);
    // the eye and its line of sight
    eye(ctx, EX, (Y0 + Y1) / 2); ctx.setLineDash([5, 6]); line(ctx, EX + 24, (Y0 + Y1) / 2, FX - 8, (Y0 + Y1) / 2, '#b9aee0', 2); ctx.setLineDash([]);
    if (o.d) { const y = Y1 + 46; line(ctx, FX, y - 6, FX, y + 6, DARK, 2); line(ctx, FX + GP, y - 6, FX + GP, y + 6, DARK, 2); line(ctx, FX, y, FX + GP, y, DARK, 2); txt(ctx, o.d, FX + GP / 2, y + 22, INK, 16, 'center'); }
    if (o.r) { txt(ctx, o.r[0], FX - 10, Y0 - 40, BLU, 16, 'right'); txt(ctx, o.r[1], FX + GP + 10, Y0 - 40, DARK, 16, 'left'); }
    return { FX, GP }; };

  /* ---- front view of the tunnel: rounded frames that shrink with depth; each ring keeps f of the one before ----
     o.mark: outline this ring (the image the mission is about); o.count: outline the first `count` rings. */
  const ring = (ctx, cx, cy, w, h, r) => { U.rr(ctx, cx - w, cy - h, 2 * w, 2 * h, r); };
  const tunnel = (ctx, cx, cy, W, Hh, o = {}) => { const t = now(), N = o.n || 9, f = o.f || 0.665, dots = 16;
    ctx.fillStyle = '#3f4456'; ring(ctx, cx, cy, W + 12, Hh + 12, 22); ctx.fill();
    ctx.fillStyle = NIGHT; ring(ctx, cx, cy, W, Hh, 16); ctx.fill();
    ctx.save(); ring(ctx, cx, cy, W, Hh, 16); ctx.clip();
    for (let k = N - 1; k >= 0; k--) { const s = 0.92 / (1 + 0.32 * k), w = W * s, h = Hh * s, b = Math.pow(f, k), wave = 0.82 + 0.18 * Math.sin(1.6 * t - 0.9 * k);
      ctx.strokeStyle = 'rgba(120,140,190,' + (0.25 * b + 0.05).toFixed(3) + ')'; ctx.lineWidth = 1.5; ring(ctx, cx, cy, w, h, 14 * s); ctx.stroke();
      for (let j = 0; j < dots; j++) { const q = j / dots, per = 4 * (w + h), d = q * per; let x, y;
        if (d < 2 * w) { x = cx - w + d; y = cy - h; } else if (d < 2 * w + 2 * h) { x = cx + w; y = cy - h + (d - 2 * w); } else if (d < 4 * w + 2 * h) { x = cx + w - (d - 2 * w - 2 * h); y = cy + h; } else { x = cx - w; y = cy + h - (d - 4 * w - 2 * h); }
        glow(ctx, x, y, Math.max(1.2, 4 * s), b * wave); } }
    // a faint reflection of the viewer's head and shoulders in the front glass
    if (o.face) { ctx.fillStyle = 'rgba(230,236,248,.13)'; ctx.beginPath(); ctx.ellipse(cx - W * 0.45, cy + Hh * 0.2, 30, 38, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(cx - W * 0.45, cy + Hh * 1.05, 70, 50, 0, Math.PI, TAU); ctx.fill(); }
    ctx.restore();
    const out = (k, col, lw) => { const s = 0.92 / (1 + 0.32 * k); ctx.strokeStyle = col; ctx.lineWidth = lw; ring(ctx, cx, cy, W * s + 7, Hh * s + 7, 14 * s + 4); ctx.stroke(); };
    if (o.mark != null) { ctx.setLineDash([7, 5]); out(o.mark, '#c7b8ff', 2.5); ctx.setLineDash([]); }
    if (o.count) for (let k = 0; k < Math.min(N, Math.round(o.count)); k++) out(k, 'rgba(199,184,255,.9)', 2);
 };

  // a ruler along y from x0 with px per unit s, labelled every `every`; a slider arrow to v
  const ruler = (ctx, x0, y, s, max, every, v, unit) => { line(ctx, x0, y, x0 + max * s, y, DARK, 2);
    for (let c = 0; c <= max + 1e-9; c += every) { const x = x0 + c * s; line(ctx, x, y - 6, x, y + 6, DARK, 2); txt(ctx, fmt(c), x, y + 24, SOFT, 13, 'center'); }
    txt(ctx, unit, x0 + max * s + 12, y + 5, SOFT, 14); const L = Math.max(0, Math.min(max, v)) * s; if (L > 3) arrow(ctx, x0, y - 16, x0 + L, y - 16, VIO, 4); };

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- angled mirrors seen from above: a ray from the LED bouncing inside the 60° corner (path computed once) ---- */
  const VX = 300, VY = 440, ML = 300, A1 = -Math.PI / 2 - Math.PI / 6, A2 = -Math.PI / 2 + Math.PI / 6, LP = [300, 300];
  const M1 = [Math.cos(A1), Math.sin(A1)], M2 = [Math.cos(A2), Math.sin(A2)];
  const wedgePath = (() => { const pts = [LP.slice()]; let p = LP.slice(), d = [Math.cos(1.4), Math.sin(1.4)];
    for (let b = 0; b < 8; b++) { let best = null;
      [M1, M2].forEach(m => { const nx = -m[1], ny = m[0], den = d[0] * nx + d[1] * ny; if (Math.abs(den) < 1e-9) return;
        const tt = ((VX - p[0]) * nx + (VY - p[1]) * ny) / den; if (tt < 1e-6) return; const hx = p[0] + d[0] * tt, hy = p[1] + d[1] * tt, s = (hx - VX) * m[0] + (hy - VY) * m[1];
        if (s > 0 && s < ML && (!best || tt < best.t)) best = { t:tt, x:hx, y:hy, nx, ny }; });
      if (!best) { pts.push([p[0] + d[0] * 200, p[1] + d[1] * 200]); break; }
      pts.push([best.x, best.y]); const dn = d[0] * best.nx + d[1] * best.ny; d = [d[0] - 2 * dn * best.nx, d[1] - 2 * dn * best.ny]; p = [best.x, best.y]; }
    return pts; })();
  const wedge = (ctx, v) => { const t = now();
    ctx.fillStyle = 'rgba(127,179,224,.12)'; ctx.beginPath(); ctx.moveTo(VX, VY); ctx.lineTo(VX + ML * M1[0], VY + ML * M1[1]); ctx.lineTo(VX + ML * M2[0], VY + ML * M2[1]); ctx.closePath(); ctx.fill();
    [[M1, M2], [M2, M1]].forEach(([m, o]) => { const ex = VX + ML * m[0], ey = VY + ML * m[1]; line(ctx, VX, VY, ex, ey, SILVER, 6);
      let nx = -m[1], ny = m[0]; if (nx * o[0] + ny * o[1] > 0) { nx = -nx; ny = -ny; }   // hatch on the back (outer) side
      for (let s = 16; s < ML; s += 18) { const x = VX + s * m[0] + nx * 4, y = VY + s * m[1] + ny * 4; line(ctx, x, y, x + nx * 10 - m[0] * 8, y + ny * 10 - m[1] * 8, DARK, 1.5); } });
    ctx.strokeStyle = ORG; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(VX, VY, 56, A1, A2); ctx.stroke(); txt(ctx, 'θ = 60°', VX, VY - 66, ORG, 18, 'center');
    // the ray path and a pulse running along it
    ctx.strokeStyle = 'rgba(224,168,0,.45)'; ctx.lineWidth = 2; ctx.beginPath(); wedgePath.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    const p = along(wedgePath, (t % 4.5) / 3.8); glow(ctx, p.x, p.y, 5, 0.9);
    ctx.fillStyle = '#3f4456'; U.rr(ctx, LP[0] - 6, LP[1] + 4, 12, 14, 2); ctx.fill(); glow(ctx, LP[0], LP[1], 7, 0.8 + 0.2 * Math.sin(t * 1.4));
    eye(ctx, VX, 160, Math.PI / 2);
    // the counter tray: 12 slots, v of them lit
    const n = Math.max(0, Math.min(12, Math.round(v))); ctx.fillStyle = '#fff'; U.rr(ctx, 600, 250, 320, 120, 16); ctx.fill(); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k < 12; k++) { const x = 630 + (k % 6) * 52, y = 285 + Math.floor(k / 6) * 52; if (k < n) { circ(ctx, x, y, 15, NIGHT); glow(ctx, x, y, 6, 0.95); } else circ(ctx, x, y, 15, null, '#c3c8d6', 2); } };

  /* ---- round pictures ---- */
  // R1: 3 cm gap; the 4th image is outlined in the tunnel; the arrow on the ruler is the depth set on the slider
  const r1 = (ctx, v) => { section(ctx, { d:'d = 3 cm', fade:true }); ruler(ctx, 190, 484, 6, 60, 10, v, 'cm'); tunnel(ctx, 800, 375, 110, 82, { mark:3 }); data(ctx, ['n = 4']); };
  // R2: the reflectances on the two mirrors; a light meter shows the brightness set on the slider
  const r2 = (ctx, v) => { section(ctx, { fade:true, r:['R = 0.7', 'R = 0.95'] }); tunnel(ctx, 800, 375, 110, 82, { mark:3 });
    const x = 560, y0 = 190, hh = 260, f = Math.max(0, Math.min(100, v)) / 100; ctx.fillStyle = '#fff'; U.rr(ctx, x - 20, y0, 40, hh, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(255,209,102,.9)'; U.rr(ctx, x - 14, y0 + 6 + (hh - 12) * (1 - f), 28, Math.max(0.1, (hh - 12) * f), 6); ctx.fill();
    [0, 50, 100].forEach(c => txt(ctx, c + ' %', x + 28, y0 + 6 + (hh - 12) * (1 - c / 100) + 5, SOFT, 13)); };
  // R3: the cross-section with a steady pulse, and the tunnel
  const r3 = ctx => { section(ctx, { fx:130, gp:90, ex:56, y0:190, y1:420 }); tunnel(ctx, 380, 300, 118, 96, { n:10 }); };
  // R4: two mirrors at 60°, seen from above, and the tray of images counted on the slider
  const r4 = (ctx, v) => wedge(ctx, v);
  // R5: a viewer in a dim room facing the glowing tunnel; a faint reflection of the head in the glass
  const r5 = ctx => { ctx.save(); ctx.fillStyle = '#2a3048'; U.rr(ctx, 24, 118, 482, 384, 18); ctx.fill(); ctx.clip();
    tunnel(ctx, 270, 270, 170, 118, { n:10, face:true });
    ctx.fillStyle = '#0d1120'; ctx.beginPath(); ctx.ellipse(150, 448, 42, 48, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(150, 520, 92, 50, 0, Math.PI, TAU); ctx.fill(); ctx.restore(); };
  // R6: your eye 40 cm in front of a plane mirror; the arrow is the distance set on the slider
  const r6 = (ctx, v) => { const ex = 110, s = 3, mx = ex + 40 * s, t = now();
    ctx.fillStyle = 'rgba(127,179,224,.10)'; ctx.fillRect(mx, 200, 420, 220); mirror(ctx, mx, 180, 420, true);
    eye(ctx, ex, 290);
    // a ray from the eye to the mirror and back (law of reflection), with a pulse on it
    const path = [[ex + 22, 284], [mx - 3, 254], [ex + 22, 224]]; ctx.strokeStyle = 'rgba(224,168,0,.5)'; ctx.lineWidth = 2; ctx.beginPath(); path.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    const p = along(path, (t % 3.5) / 3); glow(ctx, p.x, p.y, 5, 0.9);
    const y = 350; line(ctx, ex, y - 6, ex, y + 6, DARK, 2); line(ctx, mx, y - 6, mx, y + 6, DARK, 2); line(ctx, ex, y, mx, y, DARK, 2); txt(ctx, '40 cm', (ex + mx) / 2, y - 10, INK, 16, 'center');
    ruler(ctx, ex, 470, s, 160, 20, v, 'cm'); };
  // R7: a 4 cm gap; the 3rd image outlined; a time line in nanoseconds for the slider
  const r7 = (ctx, v) => { section(ctx, { d:'d = 4 cm', fade:true }); ruler(ctx, 190, 484, 120, 3, 0.5, v, 'ns'); tunnel(ctx, 800, 375, 110, 82, { mark:2 }); data(ctx, ['n = 3', 'c = 3 × 10⁸ m/s']); };
  // R8: a large tunnel of 12 images; the slider outlines how many are counted
  const r8 = (ctx, v) => { tunnel(ctx, 340, 318, 250, 170, { n:12, count:v }); data(ctx, ['I₁ = 100 %', '× 0.665', '10 %']); };

  /* ================= H86 · The infinity mirror ================= */
  G('wave')('H86', 'hsinfinity', '🪞', 'Infinity Mirror', 'Multiple Reflections: image depth = 2nd, I = I₀(R_front · R_back)ⁿ',
    'An infinity mirror has a <b>one-way front mirror</b> (it reflects part of the light and lets part through) and a <b>full back mirror</b>, with LEDs between them. Light bounces to and fro across the gap d. A plane mirror makes an image <b>as far behind it as the object is in front</b>, so with the LEDs against the front mirror each new image is one more round trip deeper: the n-th image appears <b>2n × d</b> behind the front glass. Each round trip keeps only <b>R_front × R_back</b> of the light, so the brightness falls as <b>I = I₀(R_front · R_back)ⁿ</b> and the "endless" tunnel fades out. Two mirrors at an angle θ give <b>360° ÷ θ − 1</b> images. You see the tunnel rather than your face because the LEDs inside are much brighter than your dimly lit face. Build one only with a battery or low-voltage LED strip, never with mains power.',
    'image depth = 2n × d      I = I₀(R_front × R_back)ⁿ      angled mirrors: images = 360° ÷ θ − 1      plane mirror: image distance = object distance      t = distance ÷ c',
    'Each image is one more round trip (2d) deeper and keeps R_front × R_back of the light. For angled mirrors use 360° ÷ θ − 1. Change cm into m before dividing by c = 3 × 10⁸ m/s.',
    'Hold two small mirrors face to face with a torch between them and peek over the edge of one: count the images before they fade. Then stand the two mirrors on a table hinged at 90°, then 60°, with a coin between them, and count the coins you see.',
    [ pic('Image depth', 'An infinity mirror has a one-way <b>front mirror</b> and a full <b>back mirror</b> with a gap of <b>d = 3 cm</b>. The LED strip sits right against the front mirror, and each image is one more round trip deeper. How deep behind the front mirror does the <b>4th image</b> appear?', 24, [0, 60, 1, 'depth (cm)'],
        'One round trip goes across the gap and back: 2 × 3 = 6 cm. The 4th image is 4 round trips deep: 2n × d = 2 × 4 × 3 = 24 cm.', r1),
      pic('Fading images', 'On each round trip the light reflects off the back mirror (<b>R = 0.95</b>) and the front mirror (<b>R = 0.7</b>). Compared with the 1st image, how bright is the image <b>3</b> round trips deeper, in %?', 29, [0, 100, 1, 'brightness (%)'],
        'One round trip keeps 0.7 × 0.95 = 0.665 of the light. After 3 round trips: 0.665³ = 0.665 × 0.665 × 0.665 ≈ 0.294, about 29 %.', r2),
      chp('Endless or not?', 'Two parallel mirrors should give an <b>endless</b> row of images, yet a real infinity mirror shows a tunnel that <b>fades out</b> after a dozen or so. Why?', ['Mirrors can only make 10 images', 'Each bounce loses some light', 'Light slows down far inside', 'Far images are too small to exist'], 2,
        'Every round trip does make a new image, but each reflection keeps only part of the light (about 0.665 per round trip here), so each image is dimmer than the one before until it is too faint to see. Light does not slow down or stop, and there is no fixed limit on the number of images.', r3),
      pic('Angled mirrors', 'Two plane mirrors meet at an angle of <b>θ = 60°</b> with an LED between them. How many images of the LED do you see? Use <b>360° ÷ θ − 1</b>.', 5, [0, 12, 1, 'images'],
        '360° ÷ 60° = 6 equal sectors around the corner. The LED itself fills one of them, and an image appears in each of the other 6 − 1 = 5.', r4),
      chp('Tunnel, not face', 'You look into an infinity mirror in a <b>dim room</b>. You see a bright LED tunnel, but your own face shows only <b>faintly</b> in the front glass. Why?', ['Glass lets light pass one way only', 'Front glass reflects nothing', 'Bright LEDs outshine your reflection', 'Warm LEDs stop the glass reflecting'], 3,
        'The front mirror reflects part of the light and lets part through, in both directions. Your dimly lit face sends little light to be reflected, while the bright LEDs send far more out through the glass, so the tunnel wins. Light the room brightly and your face shows up clearly.', r5),
      pic('Plane mirror', 'A plane mirror makes an image as far <b>behind</b> it as the object is in front. Your eye is <b>40 cm</b> in front of the mirror. How far from your eye is the image of your eye?', 80, [0, 160, 5, 'distance (cm)'],
        'The image of your eye is 40 cm behind the mirror and your eye is 40 cm in front, so they are 40 + 40 = 80 cm apart.', r6),
      pic('Light delay', 'The mirror gap is <b>d = 4 cm</b>. Light that forms the <b>3rd image</b> makes 3 round trips across the gap before it leaves. With <b>c = 3 × 10⁸ m/s</b>, how long do those round trips take, in nanoseconds (1 ns = 10⁻⁹ s)?', 0.8, [0, 3, 0.1, 'delay (ns)'],
        'Distance = 2 × 3 × 4 = 24 cm = 0.24 m. Time = distance ÷ c = 0.24 ÷ (3 × 10⁸) = 0.8 × 10⁻⁹ s = 0.8 ns, far too short for your eye to notice.', r7),
      pic('Bright images', 'Call the 1st image <b>100 %</b> bright. Each deeper image keeps <b>0.665</b> of the brightness of the one before. How many images, counting the 1st, are brighter than <b>10 %</b>?', 6, [0, 12, 1, 'images'],
        '100 % → 66.5 % → 44.2 % → 29.4 % → 19.6 % → 13.0 % → 8.6 %. The first 6 images are above 10 %; the 7th has dropped below it.', r8) ]);
})();
