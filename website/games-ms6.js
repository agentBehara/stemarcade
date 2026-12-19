/* ================= MIDDLE SCHOOL · Geometry (syllabus-map topics M26–M38) =================
   One game per topic, four rounds each (slider answer or four-way choice), in the Maths room. */
(() => {
  const K = window.MSK, K2 = window.MSK2; if (!K || !K2) return;
  const { LANGS, game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch, num } = K2;
  const C = { id:'ms-geo', sub:'math', name:'Middle School · Geometry', icon:'📐', note:'Grades 6–8 · Angles · Triangles · Quadrilaterals · Symmetry · Area · Circles · Pythagoras · Solids · Coordinates' };
  const CTR = { es:'Secundaria básica · Geometría', hi:'माध्यमिक कक्षाएँ · ज्यामिति', te:'మాధ్యమిక తరగతులు · జ్యామితి', ta:'நடுநிலை வகுப்புகள் · வடிவியல்', kn:'ಮಾಧ್ಯಮಿಕ ತರಗತಿಗಳು · ರೇಖಾಗಣಿತ' };
  if (!CATS.some(x => x.id === C.id)) { CATS.push(C); if (window.CATS_EN) CATS_EN[C.id] = C;
    LANGS.forEach(l => { const L = window.I18N && I18N[l]; if (!L) return; L.ui = L.ui || {}; L.ui.cats = L.ui.cats || {}; if (!L.ui.cats[C.id]) L.ui.cats[C.id] = [CTR[l], C.note]; }); }
  const G = (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, 'ms-geo', icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS);
  const w = s => () => [s, false];
  const DEG = [0, 180, 5, 'angle (°)'];

  /* ---- moving sketches: every slider round gets a small animated drawing in a card on the left (x 28–244, y 140–440),
     clear of the title, the number box, the icon row and the working line. Each is a smooth loop of ANIM_NOW(),
     complete at time 0, shows no numbers, and moves the same way whatever the slider says. ---- */
  const now = () => ANIM_NOW(), TAU = Math.PI * 2, RAD = Math.PI / 180;
  const osc = (t, per) => 0.5 - 0.5 * Math.cos(TAU * t / per);              // 0 → 1 → 0 every `per` seconds, 0 at t = 0
  const ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const P = (cx, cy, r, a) => [cx + r * Math.cos(a), cy - r * Math.sin(a)];   // maths angle: anticlockwise, y up
  const seg = (ctx, a, b, c, d, col = INK, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); };
  const dot = (ctx, x, y, col = ORG, R = 6) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fill(); };
  const wedge = (ctx, cx, cy, r, a0, a1, col) => { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, -a1, -a0); ctx.closePath(); ctx.globalAlpha = 0.35; ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); };
  const ang = (V, Q) => Math.atan2(V[1] - Q[1], Q[0] - V[0]);
  const corner = (ctx, V, Q, R, col, r = 24) => { let a0 = ang(V, Q), a1 = ang(V, R), d = ((a1 - a0) % TAU + TAU) % TAU; if (d > Math.PI) { a0 = a1; d = TAU - d; } wedge(ctx, V[0], V[1], r, a0, a0 + d, col); };
  const poly = (ctx, pts, fill, stroke = INK, dash) => { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.setLineDash(dash || []); ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.stroke(); ctx.setLineDash([]); } };
  const card = ctx => { ctx.fillStyle = 'rgba(255,255,255,0.85)'; U.rr(ctx, 28, 140, 216, 300, 20); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; ctx.stroke(); };
  const FB = 'rgba(58,111,216,0.30)', FO = 'rgba(227,119,44,0.30)', FG = 'rgba(47,143,107,0.30)';
  const SK = {
    // a ray turning on a straight line: the two angles always fill the straight angle
    ray: (ctx, t) => { const cx = 136, cy = 340, a = (30 + 120 * osc(t, 6)) * RAD; wedge(ctx, cx, cy, 36, 0, a, ORG); wedge(ctx, cx, cy, 26, a, Math.PI, BLU);
      seg(ctx, 44, cy, 228, cy, INK, 4); const [x, y] = P(cx, cy, 92, a); seg(ctx, cx, cy, x, y, VIO, 4); dot(ctx, cx, cy, INK, 4); },
    // a clock running: one hour every 6 s
    clock: (ctx, t) => { const cx = 136, cy = 290, R = 86, h = 10.2 + t / 6; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
      for (let i = 0; i < 12; i++) { const a = i * TAU / 12, [x1, y1] = P(cx, cy, R - 5, a), [x2, y2] = P(cx, cy, R - (i % 3 ? 13 : 22), a); seg(ctx, x1, y1, x2, y2, SOFT, i % 3 ? 2 : 4); }
      const am = Math.PI / 2 - TAU * (h % 1), ah = Math.PI / 2 - TAU * h / 12; let [x, y] = P(cx, cy, 46, ah); seg(ctx, cx, cy, x, y, INK, 6); [x, y] = P(cx, cy, 70, am); seg(ctx, cx, cy, x, y, ORG, 4); dot(ctx, cx, cy, INK, 5); },
    // two crossing lines, one turning: opposite angles share a colour
    cross: (ctx, t) => { const cx = 136, cy = 290, b = (40 + 80 * osc(t, 7)) * RAD; wedge(ctx, cx, cy, 32, 0, b, ORG); wedge(ctx, cx, cy, 32, Math.PI, Math.PI + b, ORG); wedge(ctx, cx, cy, 22, b, Math.PI, BLU); wedge(ctx, cx, cy, 22, Math.PI + b, TAU, BLU);
      seg(ctx, 40, cy, 232, cy, INK, 4); const [x1, y1] = P(cx, cy, 100, b), [x2, y2] = P(cx, cy, 100, b + Math.PI); seg(ctx, x1, y1, x2, y2, INK, 4); dot(ctx, cx, cy, INK, 4); },
    // a transversal turning across two parallel rails; co = the two inside angles on one side, otherwise the matching (corresponding) pair
    rails: co => (ctx, t) => { const y1 = 245, y2 = 345, cx = 136, cy = 295, b = (55 + 50 * osc(t, 7)) * RAD, X = y => cx + (cy - y) / Math.tan(b);
      if (co) { wedge(ctx, X(y1), y1, 30, Math.PI + b, TAU, ORG); wedge(ctx, X(y2), y2, 30, 0, b, BLU); } else { wedge(ctx, X(y1), y1, 30, 0, b, ORG); wedge(ctx, X(y2), y2, 30, 0, b, ORG); }
      seg(ctx, 40, y1, 232, y1, INK, 4); seg(ctx, 40, y2, 232, y2, INK, 4); const [a1, b1] = P(cx, cy, 128, b), [a2, b2] = P(cx, cy, 128, b + Math.PI); seg(ctx, a1, b1, a2, b2, VIO, 4); },
    // the top corner of a triangle slides: the three angles change but always share the same total
    tri: (ctx, t) => { const A = [56, 380], B = [216, 380], C = [136 + 70 * Math.sin(TAU * t / 7), 215]; poly(ctx, [A, B, C], '#fff', null);
      corner(ctx, A, B, C, ORG); corner(ctx, B, C, A, BLU); corner(ctx, C, A, B, GRN); poly(ctx, [A, B, C], null, INK); },
    // a right triangle whose upright side grows and shrinks
    rtri: (ctx, t) => { const A = [62, 385], B = [222, 385], C = [62, 190 + 110 * osc(t, 6)]; poly(ctx, [A, B, C], '#fff', null);
      corner(ctx, B, C, A, ORG); corner(ctx, C, A, B, BLU); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(A[0], A[1] - 18, 18, 18); poly(ctx, [A, B, C], null, INK); },
    // a copy slides and turns until it fits exactly on the other triangle
    cong: (ctx, t) => { const S = [[-44, 34], [46, 34], [-14, -42]], k = ease(1.5 * osc(t, 6) - 0.25),
      place = (x, y, a) => S.map(([u, w]) => [x + u * Math.cos(a) - w * Math.sin(a), y + u * Math.sin(a) + w * Math.cos(a)]);
      ctx.lineDashOffset = -t * 10; poly(ctx, place(150, 362, 0), FO, ORG, [6, 5]); ctx.lineDashOffset = 0; poly(ctx, place(96 + 54 * k, 218 + 144 * k, 1.1 * (1 - k)), FB, BLU); },
    // a four-sided plot with one moving corner: four angle colours
    quad: (ctx, t) => { const s = TAU * t / 6, A = [60, 385], B = [214, 372], C = [196 + 22 * Math.sin(s), 222 + 26 * Math.sin(s + 1)], D = [72, 232];
      poly(ctx, [A, B, C, D], '#fff', null); corner(ctx, A, B, D, ORG); corner(ctx, B, C, A, BLU); corner(ctx, C, D, B, GRN); corner(ctx, D, A, C, RED); poly(ctx, [A, B, C, D], null, INK); },
    // a parallelogram leaning over: the two angles along one side change together
    para: (ctx, t) => { const s = 10 + 50 * osc(t, 7), A = [50, 370], B = [160, 370], C = [160 + s, 230], D = [50 + s, 230];
      poly(ctx, [A, B, C, D], '#fff', null); corner(ctx, A, B, D, ORG); corner(ctx, D, A, C, BLU); poly(ctx, [A, B, C, D], null, INK); },
    // a brick floor sliding past: shapes covering the plane with no gaps
    bricks: (ctx, t) => { ctx.save(); U.rr(ctx, 30, 142, 212, 296, 18); ctx.clip(); const w = 64, h = 32, oy = (t * 12) % (2 * h);
      for (let r = -2; r < 10; r++) { const y = 142 + r * h + oy - 2 * h, off = (r & 1) ? w / 2 : 0;
        for (let c = -1; c < 5; c++) { ctx.fillStyle = (c + 2 + (r & 1)) % 2 ? '#e9a46a' : '#d98c5f'; ctx.fillRect(30 + c * w + off, y, w, h); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.strokeRect(30 + c * w + off, y, w, h); } }
      ctx.restore(); },
    // a heart folds along its mirror line and opens again
    fold: (ctx, t) => { const cx = 136, cy = 300, k = ease(1.4 * osc(t, 6) - 0.2), half = () => { ctx.beginPath(); ctx.moveTo(0, 74); ctx.bezierCurveTo(-58, 26, -92, -24, -62, -62); ctx.bezierCurveTo(-38, -88, -6, -74, 0, -42); ctx.closePath(); };
      ctx.save(); ctx.translate(cx, cy); half(); ctx.fillStyle = '#f08a9c'; ctx.fill(); ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.stroke();
      const sx = -Math.cos(Math.PI * k); ctx.scale(Math.abs(sx) < 0.02 ? 0.02 : sx, 1); half(); ctx.fillStyle = sx > 0 ? 'rgba(192,57,43,0.55)' : '#f08a9c'; ctx.fill(); ctx.stroke(); ctx.restore();
      ctx.setLineDash([6, 6]); ctx.lineDashOffset = -t * 10; seg(ctx, cx, cy - 104, cx, cy + 98, VIO, 2); ctx.setLineDash([]); ctx.lineDashOffset = 0; },
    // a five-petal flower turning slowly
    flower: (ctx, t) => { ctx.save(); ctx.translate(136, 290); ctx.rotate(t * 0.5); for (let i = 0; i < 5; i++) { ctx.rotate(TAU / 5); ctx.beginPath(); ctx.ellipse(0, -48, 20, 42, 0, 0, TAU); ctx.fillStyle = 'rgba(227,119,44,0.55)'; ctx.fill(); ctx.strokeStyle = ORG; ctx.lineWidth = 2; ctx.stroke(); }
      ctx.restore(); dot(ctx, 136, 290, '#f4c542', 16); },
    // enlargement from a centre: the image grows and shrinks along the rays
    zoom: (ctx, t) => { const O = [54, 404], s = 1 + 1.3 * osc(t, 7), V = [[24, -26], [62, -26], [24, -70]], at = k => V.map(([u, w]) => [O[0] + u * k, O[1] + w * k]);
      ctx.setLineDash([4, 6]); at(2.4).forEach(([x, y]) => seg(ctx, O[0], O[1], x, y, '#b9aee0', 2)); ctx.setLineDash([]);
      poly(ctx, at(s), FB, BLU); poly(ctx, at(1), FO, ORG); dot(ctx, O[0], O[1], INK, 5); },
    // someone walks round the field along its fence
    fence: (ctx, t) => { const x0 = 56, y0 = 232, W = 160, H = 110, L = 2 * (W + H), d = (t * 60) % L;
      ctx.fillStyle = '#cfe8b8'; ctx.fillRect(x0, y0, W, H); ctx.setLineDash([10, 6]); ctx.lineDashOffset = -t * 20; ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 4; ctx.strokeRect(x0, y0, W, H); ctx.setLineDash([]); ctx.lineDashOffset = 0;
      const p = d < W ? [x0 + d, y0] : d < W + H ? [x0 + W, y0 + d - W] : d < 2 * W + H ? [x0 + W - (d - W - H), y0 + H] : [x0, y0 + H - (d - 2 * W - H)]; dot(ctx, p[0], p[1], ORG, 8); },
    // a roller paints a wall and the paint is wiped back
    paint: (ctx, t) => { const x0 = 50, y0 = 205, W = 172, H = 170, x = x0 + W * osc(t, 8); ctx.fillStyle = '#efe9dc'; ctx.fillRect(x0, y0, W, H); ctx.fillStyle = FB; ctx.fillRect(x0, y0, x - x0, H);
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(x0, y0, W, H); ctx.fillStyle = BLU; U.rr(ctx, x - 7, y0 + 50, 14, 70, 6); ctx.fill(); seg(ctx, x, y0 + 120, x, y0 + 158, INK, 4); },
    // a triangle under a rectangle: the top corner slides along the top edge, the base and height never change
    triArea: (ctx, t) => { const x0 = 56, x1 = 216, yt = 220, yb = 372, ax = x0 + (x1 - x0) * osc(t, 7);
      ctx.setLineDash([6, 6]); ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.strokeRect(x0, yt, x1 - x0, yb - yt); seg(ctx, ax, yt, ax, yb, VIO, 2); ctx.setLineDash([]); poly(ctx, [[x0, yb], [x1, yb], [ax, yt]], FG, GRN); },
    // square tiles laid row by row, then lifted again
    tiles: (ctx, t) => { const x0 = 46, y0 = 230, c = 30, n = Math.round(24 * osc(t, 10)); ctx.fillStyle = '#efe9dc'; ctx.fillRect(x0, y0, 6 * c, 4 * c);
      for (let i = 0; i < n; i++) { ctx.fillStyle = (i + Math.floor(i / 6)) % 2 ? '#d98c5f' : '#e9a46a'; ctx.fillRect(x0 + (i % 6) * c + 1, y0 + Math.floor(i / 6) * c + 1, c - 2, c - 2); }
      for (let i = 1; i < 6; i++) seg(ctx, x0 + i * c, y0, x0 + i * c, y0 + 4 * c, '#cdbfa6', 1); for (let i = 1; i < 4; i++) seg(ctx, x0, y0 + i * c, x0 + 6 * c, y0 + i * c, '#cdbfa6', 1);
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(x0, y0, 6 * c, 4 * c); },
    // a wheel rolls one way and back: the line it unrolls on the ground follows its turning
    wheel: (ctx, t) => { const r = 23, L = TAU * r, gy = 380, x0 = 58, d = L * osc(t, 7), cx = x0 + d, cy = gy - r, th = d / r;
      seg(ctx, 34, gy, 238, gy, SOFT, 2); seg(ctx, x0, gy, cx, gy, ORG, 5); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke();
      for (let i = 0; i < 4; i++) { const a = th + i * Math.PI / 2; seg(ctx, cx, cy, cx + r * Math.cos(a), cy + r * Math.sin(a), SOFT, 2); }
      const m = Math.PI / 2 + th; dot(ctx, cx + r * Math.cos(m), cy + r * Math.sin(m), ORG, 6); dot(ctx, cx, cy, INK, 3); },
    // a disc grows and shrinks inside a plate, its radius sweeping round
    disc: (ctx, t) => { const cx = 136, cy = 290, R = 84, rho = R * (0.25 + 0.75 * osc(t, 7)), a = t * 0.8; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke();
      ctx.fillStyle = FO; ctx.beginPath(); ctx.arc(cx, cy, rho, 0, TAU); ctx.fill(); const [x, y] = P(cx, cy, rho, a); seg(ctx, cx, cy, x, y, ORG, 3); dot(ctx, cx, cy, INK, 4); },
    // a ladder of fixed length slides down a wall: wall, floor and ladder always make a right triangle
    ladder: (ctx, t) => { const wx = 214, gy = 400, L = 190, f = 50 + 80 * osc(t, 7), h = Math.sqrt(L * L - f * f), fx = wx - f, ty = gy - h;
      poly(ctx, [[fx, gy], [wx, gy], [wx, ty]], FB, null); seg(ctx, wx, 150, wx, gy, SOFT, 6); seg(ctx, 38, gy, 236, gy, SOFT, 4); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(wx - 16, gy - 16, 16, 16);
      const ux = (wx - fx) / L, uy = (ty - gy) / L, nx = -uy * 6, ny = ux * 6; seg(ctx, fx + nx, gy + ny, wx + nx, ty + ny, '#a0642c', 4); seg(ctx, fx - nx, gy - ny, wx - nx, ty - ny, '#a0642c', 4);
      for (let s = 18; s < L; s += 22) seg(ctx, fx + ux * s + nx, gy + uy * s + ny, fx + ux * s - nx, gy + uy * s - ny, '#a0642c', 3); },
    // a screen with its diagonal: a dot runs corner to corner
    screen: (ctx, t) => { const x0 = 46, y0 = 222, W = 180, H = 120, k = osc(t, 5); ctx.fillStyle = INK; U.rr(ctx, x0 - 6, y0 - 6, W + 12, H + 12, 8); ctx.fill(); ctx.fillStyle = '#3d4a6b'; ctx.fillRect(x0, y0, W, H);
      seg(ctx, 136, y0 + H + 6, 136, y0 + H + 30, INK, 6); seg(ctx, 106, y0 + H + 32, 166, y0 + H + 32, INK, 6); seg(ctx, x0, y0 + H, x0 + W, y0, '#f4c542', 3); dot(ctx, x0 + W * k, y0 + H - H * k, ORG, 7); },
    // a tank filling and emptying, water pouring from a pipe
    tank: (ctx, t) => { const x0 = 56, x1 = 190, yt = 220, yb = 380, dx = 30, dy = -20, wy = yb - (yb - yt) * (0.15 + 0.7 * osc(t, 8));
      ctx.fillStyle = 'rgba(58,111,216,0.35)'; ctx.beginPath(); ctx.moveTo(x0, yb); for (let x = x0; x <= x1; x += 8) ctx.lineTo(x, wy + 3 * Math.sin(x * 0.09 + t * 3)); ctx.lineTo(x1, yb); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x1, yb); ctx.lineTo(x1, wy); ctx.lineTo(x1 + dx, wy + dy); ctx.lineTo(x1 + dx, yb + dy); ctx.closePath(); ctx.fillStyle = 'rgba(58,111,216,0.22)'; ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(x0, yt, x1 - x0, yb - yt); poly(ctx, [[x0, yt], [x0 + dx, yt + dy], [x1 + dx, yt + dy], [x1, yt]], null, INK); seg(ctx, x1 + dx, yt + dy, x1 + dx, yb + dy, INK, 3); seg(ctx, x1, yb, x1 + dx, yb + dy, INK, 3);
      seg(ctx, 40, 176, 100, 176, SOFT, 8); ctx.setLineDash([8, 6]); ctx.lineDashOffset = -t * 40; seg(ctx, 96, 180, 96, wy, BLU, 4); ctx.setLineDash([]); ctx.lineDashOffset = 0; },
    // a cube turning slowly in space
    cube: (ctx, t) => { const a = t * 0.5, tl = 0.45, s = 56, cx = 136, cy = 290, V = [];
      for (let i = 0; i < 8; i++) { const x = i & 1 ? 1 : -1, y = i & 2 ? 1 : -1, z = i & 4 ? 1 : -1, x1 = x * Math.cos(a) + z * Math.sin(a), z1 = -x * Math.sin(a) + z * Math.cos(a), y2 = y * Math.cos(tl) - z1 * Math.sin(tl), z2 = y * Math.sin(tl) + z1 * Math.cos(tl); V.push([cx + s * x1, cy - s * y2, z2]); }
      for (let i = 0; i < 8; i++) for (const b of [1, 2, 4]) if (!(i & b)) { const j = i | b, back = V[i][2] + V[j][2] < -0.4; ctx.globalAlpha = back ? 0.35 : 1; seg(ctx, V[i][0], V[i][1], V[j][0], V[j][1], back ? SOFT : VIO, back ? 2 : 4); }
      ctx.globalAlpha = 1; },
    // a walker goes across the grid between two points on one row
    walk: (ctx, t) => { const x0 = 46, y0 = 200, c = 30; ctx.strokeStyle = '#d8d0f0'; ctx.lineWidth = 1; for (let i = 0; i <= 6; i++) { seg(ctx, x0 + i * c, y0, x0 + i * c, y0 + 6 * c, '#d8d0f0', 1); seg(ctx, x0, y0 + i * c, x0 + 6 * c, y0 + i * c, '#d8d0f0', 1); }
      const y = y0 + 3 * c, xa = x0 + c, xb = x0 + 5 * c, x = xa + (xb - xa) * osc(t, 5); seg(ctx, xa, y, x, y, ORG, 4); dot(ctx, xa, y, BLU, 7); dot(ctx, xb, y, BLU, 7); dot(ctx, x, y, ORG, 6); },
    // a car drives between two towns on a map with a scale bar
    map: (ctx, t) => { ctx.fillStyle = '#e4f1d6'; U.rr(ctx, 42, 180, 188, 220, 12); ctx.fill(); const A = [70, 340], B = [200, 230], k = ease(1.3 * osc(t, 7) - 0.15);
      ctx.setLineDash([7, 6]); seg(ctx, A[0], A[1], B[0], B[1], SOFT, 3); ctx.setLineDash([]); dot(ctx, A[0], A[1], RED, 9); dot(ctx, B[0], B[1], RED, 9); dot(ctx, A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, BLU, 7);
      for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? '#fff' : INK; ctx.fillRect(60 + i * 30, 376, 30, 8); } ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(60, 376, 120, 8); } };
  // a slider round (MSK2.num) with one of the sketches above drawn on the left
  const nm = (sk, ...a) => { const r = num(...a), d = r._d; r._d = (ctx, v, rr, p) => { d(ctx, v, rr, p); ctx.save(); card(ctx); sk(ctx, now()); ctx.restore(); }; return r; };

  G('M26', 'msangle', '🕒', 'Clock Angles', 'Lines & Angles',
    'An <b>angle</b> measures a turn, in degrees. A full turn is <b>360°</b>, a straight line is <b>180°</b> and a right angle is <b>90°</b>. Angles on a straight line add to 180°, and <b>vertically opposite</b> angles, made where two lines cross, are equal.',
    'full turn = 360°      straight line = 180°      right angle = 90°      vertically opposite angles are equal',
    'Angles on a straight line add up to 180°. Where two lines cross, opposite angles are equal.',
    'Look at a clock at 3, 6 and 9 o\'clock and name the angle between the hands each time.',
    [ nm(SK.ray, 'On a straight line', 'Two angles sit side by side on a straight line. One is <b>65°</b>. What is the <b>other</b>?', 115, DEG, 'Angles on a straight line add up to 180°. 180 − 65 = 115°.', '📏', w('180 − 65')),
      nm(SK.clock, 'Three o\'clock', 'A clock face is a full turn of <b>360°</b> shared by <b>12</b> hours. What is the angle between the hands at <b>3 o\'clock</b>?', 90, DEG, 'Each hour is 360 ÷ 12 = 30°. Three hours make 3 × 30 = 90°, a right angle.', '🕒', w('360 ÷ 12 × 3')),
      ch('Name the angle', 'An angle of <b>120°</b> is called which kind of angle?', ['Acute', 'Right', 'Reflex', 'Obtuse'], 4, 'An obtuse angle is more than 90° and less than 180°.'),
      nm(SK.cross, 'Road junction', 'Two straight roads cross. One angle between them is <b>70°</b>. What is the angle <b>directly opposite</b> it?', 70, DEG, 'Vertically opposite angles are equal, so it is also 70°.', '🛣️', null) ]);

  G('M27', 'msparallel', '🛤️', 'Railway Crossing', 'Parallel Lines & Transversals',
    '<b>Parallel lines</b> stay the same distance apart and never meet. A line that crosses them is a <b>transversal</b>. It makes <b>corresponding</b> angles that are equal, <b>alternate</b> angles that are equal, and <b>co-interior</b> angles (inside, on the same side) that add up to 180°.',
    'corresponding angles are equal      alternate angles are equal      co-interior angles add to 180°',
    'Matching corners at the two crossings are equal. The two inside angles on the same side add up to 180°.',
    'Find a zebra crossing or a window grille and spot the equal angles.',
    [ nm(SK.rails(false), 'Matching corners', 'A road crosses two <b>parallel</b> rails. It makes an angle of <b>55°</b> with the first rail. What is the <b>corresponding</b> angle at the second rail?', 55, DEG, 'Corresponding angles on parallel lines are equal, so it is 55°.', '🛤️', null),
      nm(SK.rails(true), 'Same-side pair', 'Between two parallel lines, the two inside angles on the same side of a transversal add up to 180°. One is <b>110°</b>. What is the <b>other</b>?', 70, DEG, '180 − 110 = 70°.', '📐', w('180 − 110')),
      ch('Alternate angles', '<b>Alternate angles</b> between parallel lines are always what?', ['Equal', 'Add up to 90°', 'Add up to 180°', 'Always 90°'], 1, 'Alternate angles, on opposite sides of the transversal, are equal when the lines are parallel.'),
      ch('Are they parallel?', 'A line crosses two other lines. The corresponding angles are <b>60°</b> and <b>65°</b>. What can you say about the two lines?', ['Parallel', 'Not parallel', 'Perpendicular', 'The same line'], 2, 'Parallel lines give equal corresponding angles. 60° and 65° are not equal, so the lines are not parallel.') ]);

  G('M28', 'mstriangle', '🏠', 'Roof Frame', 'Triangles: Angle Sum & Inequality',
    'The three angles of any triangle add up to <b>180°</b>. Three lengths make a triangle only if the <b>two shorter sides together are longer than the longest side</b>. Triangles are rigid, which is why roofs and bridges are built from them.',
    'angle sum = 180°      a + b > c (two shorter sides beat the longest)      equilateral: 60°, 60°, 60°',
    'Subtract the angles you know from 180°. For lengths, add the two shorter sides and compare with the longest.',
    'Try to make a triangle from three sticks of 2, 3 and 6 units. What goes wrong?',
    [ nm(SK.tri, 'Missing angle', 'A roof frame is a triangle with angles of <b>50°</b> and <b>60°</b>. What is the <b>third</b> angle?', 70, DEG, '180 − 50 − 60 = 70°.', '🏠', w('180 − 50 − 60')),
      ch('Will it close?', 'Which three lengths can <b>not</b> make a triangle?', ['3, 4, 5', '5, 5, 8', '2, 3, 6', '6, 7, 10'], 3, '2 + 3 = 5, which is less than 6, so the two short sides cannot meet.'),
      nm(SK.tri, 'All sides equal', 'In an <b>equilateral</b> triangle all three angles are equal. How big is <b>each</b> one?', 60, DEG, '180 ÷ 3 = 60°.', '🔺', w('180 ÷ 3')),
      nm(SK.rtri, 'Right triangle', 'A right-angled triangle has one other angle of <b>35°</b>. What is the <b>third</b> angle?', 55, DEG, '180 − 90 − 35 = 55°.', '📐', w('180 − 90 − 35')) ]);

  G('M29', 'mscongruent', '🧩', 'Tile Match', 'Congruent Figures',
    'Two figures are <b>congruent</b> when one fits exactly on top of the other: the <b>same shape and the same size</b>. Matching sides and matching angles are equal. Triangles are congruent if they match by SSS, SAS, ASA or RHS.',
    'congruent = same shape and same size      SSS · SAS · ASA · RHS      matching parts are equal',
    'Congruent shapes are exact copies. Every matching side and angle is equal.',
    'Find two things at home that are congruent, such as two coins or two tiles.',
    [ ch('What does it mean?', 'Two figures are <b>congruent</b> when they have what?', ['The same shape and the same size', 'The same shape only', 'The same area only', 'The same colour'], 1, 'Congruent figures are exact copies: same shape and same size.'),
      nm(SK.cong, 'Matching sides', 'Triangle ABC is congruent to triangle PQR. Side <b>AB = 7 cm</b>. How long is the matching side <b>PQ</b>?', 7, [0, 20, 1, 'length (cm)'], 'Matching sides of congruent figures are equal, so PQ = 7 cm.', '📏', null),
      ch('Three sides', 'Which rule shows two triangles are congruent using <b>three pairs of equal sides</b>?', ['SAS', 'ASA', 'AAA', 'SSS'], 4, 'SSS means side, side, side. AAA gives only the same shape, not the same size.'),
      nm(SK.cong, 'Matching angles', 'Two triangles are congruent. One has angles of <b>40°</b> and <b>75°</b>. What is the <b>third</b> angle of the other triangle?', 65, DEG, 'Matching angles are equal, and 180 − 40 − 75 = 65°.', '🧩', w('180 − 40 − 75')) ]);

  G('M30', 'msquad', '🪟', 'Plot Shapes', 'Quadrilaterals & Their Properties',
    'A <b>quadrilateral</b> has four sides and its angles add up to <b>360°</b>. A parallelogram has opposite sides equal and parallel. A rectangle has four right angles, a rhombus has four equal sides, and a <b>square</b> has both.',
    'angle sum = 360°      parallelogram: opposite sides equal and parallel, neighbouring angles add to 180°',
    'The four angles add up to 360°. In a parallelogram, angles next to each other add up to 180°.',
    'Name the shape of a door, a kite and a floor tile, and say why.',
    [ nm(SK.quad, 'Fourth corner', 'A plot of land has four straight sides. Three of its angles are <b>90°</b>, <b>80°</b> and <b>110°</b>. What is the <b>fourth</b>?', 80, DEG, '360 − 90 − 80 − 110 = 80°.', '🗺️', w('360 − 90 − 80 − 110')),
      ch('Name the shape', 'Which quadrilateral has <b>four equal sides and four right angles</b>?', ['Rectangle', 'Square', 'Rhombus', 'Trapezium'], 2, 'A square has four equal sides and four right angles. A rhombus has equal sides but not always right angles.'),
      ch('Parallelogram', 'In a parallelogram, the opposite sides are what?', ['Perpendicular', 'Equal and parallel', 'Always different lengths', 'Curved'], 2, 'Opposite sides of a parallelogram are equal in length and parallel.'),
      nm(SK.para, 'Next-door angle', 'One angle of a parallelogram is <b>70°</b>. What is the angle <b>next to it</b>?', 110, DEG, 'Neighbouring angles of a parallelogram add up to 180°. 180 − 70 = 110°.', '🪟', w('180 − 70')) ]);

  G('M31', 'mstiling', '🧱', 'Floor Tiler', 'Constructions & Tilings',
    'A <b>tiling</b> covers a flat surface with shapes, leaving no gaps and no overlaps. The angles that meet at each point must add up to exactly <b>360°</b>. With a compass and ruler you can construct exact bisectors and perpendicular lines.',
    'angles at a point = 360°      square: 90° × 4      equilateral triangle: 60° × 6      regular hexagon: 120° × 3',
    'Divide 360° by the corner angle of the tile. If it divides exactly, the tile fits round a point.',
    'Look at a tiled floor or a honeycomb picture and count how many shapes meet at one corner.',
    [ ch('Which one fails?', 'Which regular shape can <b>not</b> tile a floor by itself without gaps?', ['Equilateral triangle', 'Square', 'Regular hexagon', 'Regular pentagon'], 4, 'Each angle of a regular pentagon is 108°, and 108 does not divide 360 exactly, so gaps are left.'),
      nm(SK.bricks, 'Square tiles', 'Each corner of a square tile is <b>90°</b>. How many square tiles meet at one point on the floor?', 4, [0, 8, 1, 'tiles'], '360 ÷ 90 = 4 tiles.', '🧱', w('360 ÷ 90')),
      nm(SK.bricks, 'Triangle tiles', 'Each corner of an equilateral triangle tile is <b>60°</b>. How many of these tiles meet at one point?', 6, [0, 8, 1, 'tiles'], '360 ÷ 60 = 6 tiles.', '🔺', w('360 ÷ 60')),
      ch('Compass work', 'To construct the <b>perpendicular bisector</b> of a line segment, you draw arcs from where?', ['Both ends, with the same radius', 'One end only', 'The midpoint only', 'Any two points'], 1, 'Arcs of the same radius from both ends cross at two points. The line through them cuts the segment in half at 90°.') ]);

  G('M32', 'mssymmetry', '🌸', 'Rangoli Maker', 'Symmetry',
    'A shape has <b>line symmetry</b> if a fold along a line makes the two halves match. It has <b>rotational symmetry</b> if it looks the same after part of a turn. Symmetry makes designs look balanced and makes machines such as aeroplanes fly straight.',
    'line symmetry: mirror halves      rotational symmetry: angle = 360° ÷ number of matching positions',
    'Imagine folding the shape or turning it. Count how many ways it matches itself.',
    'Fold a paper square in different ways and count the folds where the halves match.',
    [ nm(SK.fold, 'Fold a square', 'How many <b>lines of symmetry</b> does a square have?', 4, [0, 8, 1, 'lines'], 'Two through the middles of opposite sides and two along the diagonals: 4 lines.', '🟦', null),
      nm(SK.fold, 'Fold a triangle', 'How many <b>lines of symmetry</b> does an equilateral triangle have?', 3, [0, 8, 1, 'lines'], 'One from each corner to the middle of the opposite side: 3 lines.', '🔺', null),
      ch('Letter check', 'Which capital letter has <b>no</b> line of symmetry?', ['A', 'H', 'F', 'M'], 3, 'A, H and M each have a mirror line. F does not match itself in any fold.'),
      nm(SK.flower, 'Turn the rangoli', 'A rangoli pattern looks the same <b>6</b> times in one full turn of <b>360°</b>. What is the <b>smallest angle</b> you can turn it so that it looks the same?', 60, DEG, '360 ÷ 6 = 60°.', '🌸', w('360 ÷ 6')) ]);

  G('M33', 'mstransform', '🔍', 'Photo Zoom', 'Transformations & Similarity',
    'A shape can be moved by a <b>translation</b> (slide), a <b>reflection</b> (flip) or a <b>rotation</b> (turn) without changing its size. An <b>enlargement</b> changes the size by a <b>scale factor</b>, giving a <b>similar</b> shape: same angles, sides in the same ratio.',
    'new length = old length × scale factor      similar shapes: equal angles, sides in the same ratio',
    'Multiply every length by the same scale factor. Angles do not change.',
    'Zoom a photo on a phone and notice that shapes keep their angles while lengths grow.',
    [ nm(SK.zoom, 'Enlarge the photo', 'A photo is <b>4 cm wide and 6 cm tall</b>. It is enlarged with a scale factor of <b>3</b>. What is the new <b>height</b>?', 18, [0, 30, 1, 'height (cm)'], '6 × 3 = 18 cm. The width becomes 4 × 3 = 12 cm.', '🖼️', w('6 × 3')),
      ch('Name the move', 'Which transformation <b>flips</b> a shape over a mirror line?', ['Translation', 'Rotation', 'Enlargement', 'Reflection'], 4, 'A reflection flips a shape over a mirror line. A translation slides it and a rotation turns it.'),
      nm(SK.zoom, 'Similar triangles', 'Two triangles are similar. The small one has sides of <b>3 cm</b> and <b>5 cm</b>. In the large one, the side matching 3 cm is <b>9 cm</b>. How long is the side matching <b>5 cm</b>?', 15, [0, 30, 1, 'length (cm)'], 'The scale factor is 9 ÷ 3 = 3, so 5 × 3 = 15 cm.', '📐', w('9 ÷ 3 = 3,   5 × 3')),
      ch('What stays?', 'When a shape is enlarged, what happens to its <b>angles</b>?', ['They get bigger', 'They get smaller', 'They stay the same', 'They become right angles'], 3, 'Enlarging changes lengths only. The angles stay the same, so the shape is similar.') ]);

  G('M34', 'msarea', '🌾', 'Field Fencer', 'Perimeter & Area',
    '<b>Perimeter</b> is the distance all the way round a shape. <b>Area</b> is the amount of surface inside it, measured in square units. A rectangle\'s area is length × width, and a triangle\'s area is half of base × height.',
    'rectangle: P = 2(l + w), A = l × w      triangle: A = ½ × base × height',
    'Perimeter: add up all the sides. Area: multiply length by width, and halve it for a triangle.',
    'Measure your room and work out how many 1 m² tiles would cover the floor.',
    [ nm(SK.fence, 'Fence the field', 'A rectangular field is <b>30 m long and 20 m wide</b>. How much <b>fence</b> is needed to go all the way round?', 100, [0, 200, 10, 'perimeter (m)'], '2 × (30 + 20) = 100 m.', '🌾', w('2 × (30 + 20)')),
      nm(SK.paint, 'Paint the wall', 'A wall is <b>5 m long and 3 m high</b>. What <b>area</b> must be painted?', 15, [0, 30, 1, 'area (m²)'], '5 × 3 = 15 m².', '🎨', w('5 × 3')),
      nm(SK.triArea, 'Triangle plot', 'A triangular garden has a base of <b>10 m</b> and a height of <b>6 m</b>. What is its <b>area</b>?', 30, [0, 60, 1, 'area (m²)'], '½ × 10 × 6 = 30 m².', '🔺', w('½ × 10 × 6')),
      nm(SK.tiles, 'Lay the tiles', 'A floor is <b>4 m by 3 m</b>. Each square tile is <b>0.5 m by 0.5 m</b>. How many <b>tiles</b> are needed?', 48, [0, 100, 1, 'tiles'], 'Floor area is 12 m². Each tile is 0.25 m². 12 ÷ 0.25 = 48 tiles.', '🧱', w('(4 × 3) ÷ (0.5 × 0.5)')) ]);

  G('M35', 'mscircle', '🎡', 'Wheel Turner', 'Circles: Circumference & Area',
    'The <b>circumference</b> is the distance round a circle, and it is always <b>π</b> (about 22/7 or 3.14) times the diameter. The <b>area</b> is π times the radius squared. The diameter is twice the radius.',
    'd = 2r      C = π × d = 2πr      A = π × r²      π ≈ 22/7 ≈ 3.14',
    'For the distance round, multiply the diameter by π. For the area, multiply radius × radius by π.',
    'Wrap a string round a plate, measure it, and divide by the plate\'s diameter.',
    [ nm(SK.wheel, 'One turn of the wheel', 'A cycle wheel has a diameter of <b>70 cm</b>. How far does the cycle move in <b>one full turn</b>? Use π ≈ 22/7.', 220, [0, 400, 10, 'distance (cm)'], 'C = π × d = 22/7 × 70 = 220 cm.', '🚲', w('22/7 × 70')),
      nm(SK.disc, 'Round plate', 'A round plate has a radius of <b>7 cm</b>. What is its <b>area</b>? Use π ≈ 22/7.', 154, [0, 300, 2, 'area (cm²)'], 'A = π × r² = 22/7 × 7 × 7 = 154 cm².', '🍽️', w('22/7 × 7 × 7')),
      ch('Diameter and radius', 'Compared with the radius, the <b>diameter</b> of a circle is what?', ['Half', 'Twice', 'Equal to it', 'Three times'], 2, 'The diameter goes right across the circle through the centre, so it is twice the radius.'),
      ch('Pizza deal', 'Which gives <b>more pizza</b>: one pizza of diameter <b>30 cm</b>, or two pizzas of diameter <b>15 cm</b>?', ['One 30 cm pizza', 'Two 15 cm pizzas', 'They are equal', 'It cannot be found'], 1, 'Area depends on radius squared. One 30 cm pizza: π × 15² = 225π. Two 15 cm pizzas: 2 × π × 7.5² = 112.5π.') ]);

  G('M36', 'mspythag', '🪜', 'Ladder Safety', 'The Pythagoras Theorem',
    'In a <b>right-angled triangle</b>, the square on the longest side (the <b>hypotenuse</b>) equals the sum of the squares on the other two sides: <b>a² + b² = c²</b>. It lets you find a missing length without measuring it.',
    'a² + b² = c²      3, 4, 5      5, 12, 13      6, 8, 10',
    'Square the two shorter sides and add them. The square root of the total is the longest side.',
    'Measure the width and height of a screen and work out its diagonal.',
    [ nm(SK.ladder, 'How long a ladder?', 'A ladder\'s foot is <b>3 m</b> from a wall and it reaches <b>4 m</b> up the wall. How <b>long</b> is the ladder?', 5, [0, 10, 0.5, 'length (m)'], '3² + 4² = 9 + 16 = 25, and √25 = 5 m.', '🪜', v => ['3² + 4² = 25      ' + fmt(v) + '² = ' + fmt(v * v), v === 5]),
      nm(SK.screen, 'Screen size', 'A screen is <b>8</b> units wide and <b>6</b> units high. How long is its <b>diagonal</b>?', 10, [0, 20, 1, 'diagonal'], '8² + 6² = 64 + 36 = 100, and √100 = 10.', '📺', v => ['8² + 6² = 100      ' + v + '² = ' + v * v, v === 10]),
      nm(SK.ladder, 'How high does it reach?', 'A <b>13 m</b> ladder stands with its foot <b>5 m</b> from a wall. How <b>high</b> up the wall does it reach?', 12, [0, 20, 1, 'height (m)'], '13² − 5² = 169 − 25 = 144, and √144 = 12 m.', '🧗', v => ['13² − 5² = 144      ' + v + '² = ' + v * v, v === 12]),
      ch('Right angle test', 'Which side lengths make a <b>right-angled</b> triangle?', ['4, 5, 6', '5, 12, 13', '2, 3, 4', '6, 7, 8'], 2, '5² + 12² = 25 + 144 = 169 = 13², so 5, 12, 13 has a right angle.') ]);

  G('M37', 'mssolid', '📦', 'Tank Filler', 'Solid Shapes: Nets, Surface Area & Volume',
    '<b>Volume</b> is the space inside a solid, in cubic units. <b>Surface area</b> is the total area of all its faces. A <b>net</b> is the flat shape that folds up to make the solid. For a box, volume = length × width × height.',
    'box: V = l × w × h      cube: surface area = 6 × side²      1 m³ = 1000 litres',
    'Volume: multiply the three lengths. Surface area: add the areas of all the faces.',
    'Open a cardboard box flat to see its net, and count the faces.',
    [ nm(SK.tank, 'Fill the tank', 'A water tank is <b>2 m long, 1 m wide and 1.5 m high</b>. What is its <b>volume</b>?', 3, [0, 10, 0.5, 'volume (m³)'], '2 × 1 × 1.5 = 3 m³.', '🚰', w('2 × 1 × 1.5')),
      nm(SK.cube, 'Wrap the cube', 'A cube-shaped gift box has sides of <b>3 cm</b>. What is its total <b>surface area</b>?', 54, [0, 100, 1, 'area (cm²)'], 'Each face is 3 × 3 = 9 cm², and a cube has 6 faces. 6 × 9 = 54 cm².', '🎁', w('6 × 3 × 3')),
      ch('Net of a cube', 'How many <b>squares</b> are there in the net of a cube?', ['4', '5', '6', '8'], 3, 'A cube has 6 square faces, so its net has 6 squares.'),
      nm(SK.tank, 'Litres of water', 'One cubic metre holds <b>1000 litres</b>. How many litres does a <b>3 m³</b> tank hold?', 3000, [0, 5000, 100, 'litres'], '3 × 1000 = 3000 litres.', '💧', w('3 × 1000')) ]);

  G('M38', 'mscoord', '🗺️', 'Treasure Map', 'The Coordinate Plane & Scale Drawings',
    'A point on the <b>coordinate plane</b> is given by two numbers <b>(x, y)</b>: x is how far across and y is how far up. A <b>scale drawing</b> or map shrinks real distances by the same ratio everywhere, so 1 cm on the map stands for a fixed real distance.',
    '(x, y): across first, then up      real distance = map distance × scale      (−, +) is the second quadrant',
    'Read across first, then up. For a map, multiply the map distance by the scale.',
    'Draw a grid of your classroom and give the coordinates of your seat.',
    [ ch('Find the point', 'How do you reach the point <b>(3, 5)</b> from the origin?', ['5 right, then 3 up', '3 up, then 5 right', '3 left, then 5 down', '3 right, then 5 up'], 4, 'The first number is the x-coordinate (across) and the second is the y-coordinate (up): 3 right, then 5 up.'),
      nm(SK.walk, 'Along the grid', 'How far apart are the points <b>(2, 3)</b> and <b>(7, 3)</b>?', 5, [0, 10, 1, 'distance (units)'], 'They are on the same horizontal line, so the distance is 7 − 2 = 5 units.', '📍', w('7 − 2')),
      nm(SK.map, 'Map scale', 'On a map, <b>1 cm stands for 5 km</b>. Two towns are <b>4 cm</b> apart on the map. What is the real <b>distance</b>?', 20, [0, 50, 1, 'distance (km)'], '4 × 5 = 20 km.', '🗺️', w('4 × 5')),
      ch('Which quadrant?', 'In which quadrant is the point <b>(−2, 4)</b>?', ['First', 'Second', 'Third', 'Fourth'], 2, 'x is negative and y is positive, which is the second quadrant (top left).') ]);
})();
