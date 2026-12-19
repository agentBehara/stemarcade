/* ================= MIDDLE SCHOOL · Physical science (syllabus-map topics S1–S15) =================
   One game per topic, four rounds each (slider answer or four-way choice), in the Physics room.
   Canvas text goes through TL(), so the pictures follow the chosen language. */
(() => {
  const K = window.MSK, K2 = window.MSK2; if (!K || !K2) return;
  const { LANGS, game, fmt, big } = K, { CONTROLS, ch } = K2;
  const C = { id:'ms-phys', sub:'phy', name:'Middle School · Physical Science', icon:'🔭', note:'Grades 6–8 · Measurement · Motion · Forces · Electricity · Heat · Light · Sound' };
  const CTR = { es:'Secundaria básica · Ciencias físicas', hi:'माध्यमिक कक्षाएँ · भौतिक विज्ञान', te:'మాధ్యమిక తరగతులు · భౌతిక శాస్త్రం', ta:'நடுநிலை வகுப்புகள் · இயற்பியல்', kn:'ಮಾಧ್ಯಮಿಕ ತರಗತಿಗಳು · ಭೌತ ವಿಜ್ಞಾನ' };
  if (!CATS.some(x => x.id === C.id)) { CATS.push(C); if (window.CATS_EN) CATS_EN[C.id] = C;
    LANGS.forEach(l => { const L = window.I18N && I18N[l]; if (!L) return; L.ui = L.ui || {}; L.ui.cats = L.ui.cats || {}; if (!L.ui.cats[C.id]) L.ui.cats[C.id] = [CTR[l], C.note]; }); }
  const G = (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, 'ms-phys', icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, 'Middle School Science · Grades 6–8');
  const w = s => () => [s, false];
  /* ---- moving pictures for the numeric rounds: drawn in the band y 270–400, where the row of icons used to be.
     They never depend on whether the answer is right; at time 0 (reduced motion) each picture is complete. ---- */
  const { rd, note, INK, SOFT, GRN, ORG, BLU, RED } = K, T = K2.T;
  const now = () => ANIM_NOW();
  const na = (t, m, ans, c, why, icon, line, scene) => rd(t, m, ans, c, why, (ctx, v, r) => { big(ctx, fmt(v), T(r.ctl.v.label), 200);
    ctx.save(); ctx.beginPath(); ctx.rect(30, 262, 900, 140); ctx.clip(); scene(ctx, v, now()); ctx.restore();
    if (line) { const x = line(v); note(ctx, x[0], 420, SOFT); } });
  // a phase that grows at a rate set by the slider (so a gliding slider never makes things jump)
  const integ = () => { let ph = 0, last = null; return (t, rate) => { if (last != null) { const dt = t - last; if (dt > 0 && dt < 0.25) ph += rate * dt; } last = t; return ph; }; };
  const cl = (v, a, b) => Math.max(a, Math.min(b, v)), fr = (t, p) => ((t % p) + p) % p / p, sm = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const L = (ctx, x1, y1, x2, y2, col, w = 3) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); };
  const D = (ctx, x, y, r, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, 7); ctx.fill(); };
  const R = (ctx, x, y, w, h, col, rad = 4, st) => { ctx.fillStyle = col; U.rr(ctx, x, y, w, h, rad); ctx.fill(); if (st) { ctx.strokeStyle = st; ctx.lineWidth = 2; ctx.stroke(); } };
  const wheel = (ctx, x, y, r, a) => { D(ctx, x, y, r, '#333'); D(ctx, x, y, r * 0.5, '#bbb'); L(ctx, x - Math.cos(a) * r * 0.45, y - Math.sin(a) * r * 0.45, x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.45, '#555', 2); };
  // a van facing right, standing on the ground at y; a = wheel turn
  const van = (ctx, x, y, col, a) => { R(ctx, x - 46, y - 42, 62, 32, col, 5, 'rgba(0,0,0,.25)'); R(ctx, x + 16, y - 32, 26, 22, col, 6, 'rgba(0,0,0,.25)'); R(ctx, x + 23, y - 29, 13, 10, '#cfe8ff', 3); wheel(ctx, x - 30, y - 8, 8, a); wheel(ctx, x + 26, y - 8, 8, a); };
  const road = (ctx, y) => { R(ctx, 30, y, 900, 24, '#8a8f99', 3); for (let x = 50; x < 930; x += 70) L(ctx, x, y + 12, x + 30, y + 12, '#fff', 3); };
  const clouds = (ctx, t) => [0, 1, 2].forEach(i => { const x = 10 + ((150 + i * 330 + t * (10 + i * 4)) % 980), y = 286 + i * 9; ctx.globalAlpha = 0.8; D(ctx, x, y, 12, '#fff'); D(ctx, x + 14, y - 5, 14, '#fff'); D(ctx, x + 30, y, 11, '#fff'); ctx.globalAlpha = 1; });
  // light pulses running along a path of points
  const pulses = (ctx, pts, t, per, n, col) => { const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
    const at = s => { let i = 0; while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; } const f = seg[i] ? cl(s / seg[i], 0, 1) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; };
    for (let k = 0; k < n; k++) { const p = fr(t / per + k / n, 1), s = p * tot, a = at(s), b = at(Math.max(0, s - 16)); ctx.globalAlpha = Math.min(1, (1 - p) / 0.08); L(ctx, b[0], b[1], a[0], a[1], col, 5); } ctx.globalAlpha = 1; };
  const PI = Math.PI;
  /* S1: tape pulled out to the slider length while a saw cuts the plank's far end */
  const sTape = (ctx, v, t) => { R(ctx, 140, 352, 740, 22, '#d9a66b', 3, '#a8742a'); for (let i = 0; i < 6; i++) L(ctx, 165 + i * 115, 360, 225 + i * 115, 366, '#c08a4e', 2);
    const len = cl(v, 0, 200) / 200 * 640; R(ctx, 100, 310, 44, 36, ORG, 9); D(ctx, 122, 328, 8, '#fff3cf');
    if (len > 1) { R(ctx, 140, 322, len, 14, '#ffd54a', 2, '#a8742a'); for (let x = 16; x < len; x += 16) L(ctx, 140 + x, 322, 140 + x, x % 32 ? 327 : 331, INK, x % 32 ? 1 : 1.6); L(ctx, 140 + len, 318, 140 + len, 340, INK, 3); }
    const sx = 836 + 16 * Math.sin(t * 2 * PI * 0.7); ctx.fillStyle = '#c9ced6'; ctx.beginPath(); ctx.moveTo(sx - 62, 336); ctx.lineTo(sx + 8, 326); ctx.lineTo(sx + 8, 352); ctx.lineTo(sx - 62, 352); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#6b7280'; ctx.lineWidth = 1.5; ctx.stroke();
    for (let k = 0; k < 10; k++) L(ctx, sx - 60 + k * 7, 352, sx - 57 + k * 7, 349, '#6b7280', 1.2); R(ctx, sx + 6, 320, 24, 30, '#8b4a2b', 8);
    for (let i = 0; i < 5; i++) { const p = fr(t * 0.9 + i * 0.2, 1); ctx.globalAlpha = 1 - p; D(ctx, 820 + i * 5 + 6 * Math.sin(i * 2.1 + p * 3), 378 + p * 20, 2.4, '#c08a4e'); } ctx.globalAlpha = 1; };
  /* S1: a pointer runs from the pencil's start mark to its end mark on the ruler */
  const sRuler = (ctx, v, t) => { const x0 = 150, k = 44; R(ctx, x0 - 14, 352, 15 * k + 28, 40, '#fff3cf', 4, '#a8742a'); for (let i = 0; i <= 30; i++) L(ctx, x0 + i * k / 2, 352, x0 + i * k / 2, 352 + (i % 2 ? 9 : 17), INK, i % 2 ? 1 : 2);
    const a = x0 + 2 * k, b = x0 + 9.5 * k; R(ctx, a + 18, 318, b - a - 32, 18, '#ffd54a', 3, '#a8742a'); R(ctx, b - 15, 318, 15, 18, '#f28ca8', 3, '#a8742a');
    ctx.fillStyle = '#f2d2a9'; ctx.beginPath(); ctx.moveTo(a, 327); ctx.lineTo(a + 18, 318); ctx.lineTo(a + 18, 336); ctx.closePath(); ctx.fill(); ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(a, 327); ctx.lineTo(a + 6, 324); ctx.lineTo(a + 6, 330); ctx.closePath(); ctx.fill();
    ctx.setLineDash([4, 4]); L(ctx, a, 338, a, 352, SOFT, 1.5); L(ctx, b, 338, b, 352, SOFT, 1.5); ctx.setLineDash([]);
    const mx = a + (b - a) * (0.5 - 0.5 * Math.cos(t * 2 * PI / 4)); ctx.fillStyle = BLU; ctx.beginPath(); ctx.moveTo(mx, 314); ctx.lineTo(mx - 8, 298); ctx.lineTo(mx + 8, 298); ctx.closePath(); ctx.fill(); };
  /* S2: the van drives along the road; in "How fast?" its speed follows the slider */
  const sDrive = (rate, clock) => { const P = integ(); return (ctx, v, t) => { const ph = P(t, rate(v)); clouds(ctx, t); road(ctx, 374);
    van(ctx, -20 + (((ph + 380) % 1000) + 1000) % 1000, 374, ORG, ph / 8);
    if (clock) { D(ctx, 110, 318, 30, '#7b6aa8'); D(ctx, 110, 318, 26, '#fff'); for (let i = 0; i < 12; i++) { const a = i * PI / 6; L(ctx, 110 + 21 * Math.cos(a), 318 + 21 * Math.sin(a), 110 + 24 * Math.cos(a), 318 + 24 * Math.sin(a), INK, 1.5); }
      const a = -PI / 2 + t * 2 * PI / 5; L(ctx, 110, 318, 110 + 19 * Math.cos(a), 318 + 19 * Math.sin(a), RED, 3); D(ctx, 110, 318, 3, INK); } }; };
  /* S3: two pushes forward, friction back; the cart speeds up, faster for a bigger net force */
  const sCart = (ctx, v, t) => { const P = 3.6, tau = (t + 0.6) % P, a = cl(v, 0, 300) * 0.12, d = 0.5 * a * tau * tau, x = 360 + d;
    L(ctx, 60, 394, 900, 394, INK, 2); for (let i = 0; i < 28; i++) L(ctx, 70 + i * 30, 394, 60 + i * 30, 401, SOFT, 1);
    ctx.globalAlpha = 1 - (1 - Math.min(1, tau / 0.3, (P - tau) / 0.3)) * Math.min(1, a / 3);
    const p = 3 * Math.sin(t * 2 * PI * 0.8); R(ctx, x - 60, 326, 120, 46, BLU, 6, '#22408a'); L(ctx, x - 60, 326, x - 76, 312, INK, 3); wheel(ctx, x - 38, 382, 11, d / 11); wheel(ctx, x + 38, 382, 11, d / 11);
    U.arrow(ctx, x - 140 - p, 338, x - 80, 338, GRN, 5); U.arrow(ctx, x - 120 - p, 360, x - 80, 360, GRN, 5); U.arrow(ctx, x + 46, 398, x + 22, 398, RED, 4); ctx.globalAlpha = 1; };
  /* S3: the bag hangs on a spring scale; the spring stretches with the weight and bobs as it settles */
  const sSpring = (ctx, v, t) => { const hx = 480, top = 276, tau = (t + 1.2) % 3.2, bob = 5 * Math.exp(-1.3 * tau) * Math.sin(2 * PI * 1.4 * tau), len = 30 + cl(v, 0, 100) * 0.5 + bob;
    L(ctx, hx - 44, top, hx + 44, top, INK, 5); ctx.strokeStyle = '#6b7280'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(hx, top); for (let i = 1; i <= 12; i++) ctx.lineTo(hx + (i === 12 ? 0 : i % 2 ? -10 : 10), top + len * i / 12); ctx.stroke();
    const by = top + len; L(ctx, hx, by, hx, by + 6, INK, 2.5); ctx.strokeStyle = '#8b4a2b'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(hx, by + 14, 9, PI, 0); ctx.stroke(); R(ctx, hx - 24, by + 12, 48, 34, ORG, 10, '#a8541f');
    if (v > 1) U.arrow(ctx, hx + 40, by + 12, hx + 40, by + 18 + cl(v, 0, 100) * 0.26, RED, 4); };
  /* S4: water ripples in the tank; the push on the ground below the base is shown as dots moving down, faster for a bigger pressure */
  const sTank = (bw, vmax) => { const P = integ(); return (ctx, v, t) => { const ph = P(t, 46 * cl(v, 0, vmax) / vmax);
    R(ctx, 30, 352, 900, 50, '#e9d8b8', 0); R(ctx, 400, 284, 160, 62, '#fff', 6, '#7b6aa8');
    ctx.fillStyle = '#7fc8f0'; ctx.beginPath(); ctx.moveTo(403, 343); for (let x = 403; x <= 557; x += 6) ctx.lineTo(x, 296 + 3 * Math.sin((x - 400) / 14 - t * 2.4)); ctx.lineTo(557, 343); ctx.closePath(); ctx.fill();
    R(ctx, 480 - bw / 2, 344, bw, 9, '#6b7280', 2); const n = Math.max(2, Math.round(bw / 18));
    for (let i = 0; i < n; i++) { const x = 480 - bw / 2 + (i + 0.5) * bw / n; for (let j = 0; j < 3; j++) { const p = fr((ph + j * 14) / 42, 1); ctx.globalAlpha = 1 - p; D(ctx, x, 358 + p * 40, 2.6, '#a8541f'); } } ctx.globalAlpha = 1; }; };
  /* S5: the compass needle swings and settles pointing north */
  const sCompass = (ctx, v, t) => { const cx = 480, cy = 333, tau = (t + 0.4) % 5, ang = 0.5 * Math.exp(-0.9 * tau) * Math.sin(2 * PI * 0.8 * tau);
    D(ctx, cx, cy, 64, '#a8742a'); D(ctx, cx, cy, 58, '#fffdf5'); for (let i = 0; i < 16; i++) { const a = i * PI / 8; L(ctx, cx + 50 * Math.cos(a), cy + 50 * Math.sin(a), cx + (i % 4 ? 54 : 46) * Math.cos(a), cy + (i % 4 ? 54 : 46) * Math.sin(a), SOFT, i % 4 ? 1 : 2); }
    U.text(ctx, 'N', cx, cy - 37, { align:'center', size:14, color:RED }); ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
    ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(0, -33); ctx.lineTo(6, 0); ctx.lineTo(-6, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#9aa3b2'; ctx.beginPath(); ctx.moveTo(0, 33); ctx.lineTo(6, 0); ctx.lineTo(-6, 0); ctx.closePath(); ctx.fill(); ctx.restore(); D(ctx, cx, cy, 4, INK); };
  /* S6: two cells in series light the bulb; current flows from + round to −, faster and brighter for a bigger voltage (charges always jiggle) */
  const sCircuit = () => { const P = integ(), X0 = 330, X1 = 630, Y0 = 285, Y1 = 385, C1 = 318, C2 = 352;
    const at = s => s < 300 ? [X0 + s, Y0] : s < 400 ? [X1, Y0 + s - 300] : s < 700 ? [X1 - (s - 400), Y1] : [X0, Y1 - (s - 700)];
    return (ctx, v, t) => { const g = cl(v / 6, 0, 1), ph = P(t, 14 * cl(v, 0, 6));
      L(ctx, X0, Y0, X1, Y0, INK, 3); L(ctx, X1, Y0, X1, 319, INK, 3); L(ctx, X1, 351, X1, Y1, INK, 3); L(ctx, X1, Y1, X0, Y1, INK, 3); L(ctx, X0, Y0, X0, C1 - 5, INK, 3); L(ctx, X0, C1 + 5, X0, C2 - 5, INK, 3); L(ctx, X0, C2 + 5, X0, Y1, INK, 3);
      [C1, C2].forEach(y => { L(ctx, X0 - 20, y - 5, X0 + 20, y - 5, INK, 2); L(ctx, X0 - 10, y + 5, X0 + 10, y + 5, INK, 6); U.text(ctx, '+', X0 + 26, y - 1, { size:13, color:RED }); });
      if (g > 0.01) D(ctx, X1, 335, 18 + 14 * g, 'rgba(255,213,74,' + (0.45 * g).toFixed(3) + ')'); D(ctx, X1, 335, 16, g > 0.01 ? 'rgba(255,226,120,' + (0.3 + 0.7 * g).toFixed(3) + ')' : '#f4f0e6');
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X1, 335, 16, 0, 7); ctx.stroke(); L(ctx, X1 - 7, 341, X1 + 7, 329, INK, 1.5);
      for (let i = 0; i < 20; i++) { const s = ((i * 40 + ph) % 800 + 800) % 800, p = at(s); if (p[0] === X0 && (Math.abs(p[1] - C1) < 9 || Math.abs(p[1] - C2) < 9)) continue; if (p[0] === X1 && Math.abs(p[1] - 335) < 17) continue;
        const j = 1.6 * Math.sin(t * 8 + i * 2.3); D(ctx, p[0] + (p[0] === X0 || p[0] === X1 ? j : 0), p[1] + (p[1] === Y0 || p[1] === Y1 ? j : 0), 3.2, ORG); } }; };
  /* S7: current runs round the coil; field lines loop from the top of the core round to the bottom; the clips sway */
  const sCrane = (ctx, v, t) => { const cx = 480; L(ctx, cx, 262, cx, 284, INK, 3);
    [-1, 1].forEach(s => [52, 82].forEach((rx, k) => { ctx.strokeStyle = 'rgba(58,111,216,.45)'; ctx.lineWidth = 1.6; ctx.beginPath(); for (let i = 0; i <= 24; i++) { const th = i * PI / 24; ctx.lineTo(cx + s * rx * Math.sin(th), 320 - 40 * Math.cos(th)); } ctx.stroke();
      for (let j = 0; j < 2; j++) { const th = fr(t / 3.2 + j / 2 + k * 0.25, 1) * PI; D(ctx, cx + s * rx * Math.sin(th), 320 - 40 * Math.cos(th), 3, BLU); } }));
    R(ctx, cx - 14, 282, 28, 76, '#8a8f99', 3, '#555');
    for (let i = 0; i < 7; i++) { const y = 290 + i * 10; ctx.strokeStyle = '#b8732e'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(cx, y, 24, 4, 0, 0, 2 * PI); ctx.stroke(); const p = fr(t * 0.7 + i * 0.13, 1); D(ctx, cx - 22 + 44 * p, y + 4 * Math.sin(PI * p), 2.4, ORG); }
    const sw = 0.14 * Math.sin(t * 2 * PI / 2.4); ctx.save(); ctx.translate(cx, 360); ctx.rotate(sw); ctx.strokeStyle = '#6b7280'; ctx.lineWidth = 2; for (let k = 0; k < 2; k++) { U.rr(ctx, -5, 2 + k * 18, 10, 16, 5); ctx.stroke(); } ctx.restore(); };
  /* S8: thermometer column set by the slider; the particles in the bulb jiggle faster when it is hotter */
  const sThermo = () => { const P = integ(); return (ctx, v, t) => { const f = cl((v - 35) / 7, 0, 1), ph = P(t, 3 + 7 * f);
    R(ctx, 250, 322, 480, 18, '#fff', 9, '#7b6aa8'); D(ctx, 232, 331, 22, '#7b6aa8'); D(ctx, 232, 331, 20, RED); R(ctx, 240, 326, 20 + f * 464, 10, RED, 5);
    for (let i = 0; i <= 14; i++) L(ctx, 258 + i * 32, 312, 258 + i * 32, i % 2 ? 317 : 320, INK, i % 2 ? 1 : 1.8);
    for (let i = 0; i < 6; i++) D(ctx, 224 + (i % 3) * 8 + 3 * Math.sin(ph + i * 1.7), 324 + Math.floor(i / 3) * 12 + 3 * Math.cos(ph * 1.3 + i * 2.1), 2.6, '#ffe0e0'); }; };
  /* S8: the Sun crosses the sky; the thermometer rises through the day, peaks in the afternoon and falls at night */
  const sDay = (ctx, v, t) => { const tau = fr(t + 2.4, 14), sh = 0.5 + 0.5 * Math.cos(2 * PI * (tau - 0.4));
    ctx.save(); ctx.beginPath(); ctx.rect(30, 262, 900, 130); ctx.clip(); if (tau < 0.62) { const a = PI * tau / 0.62, x = 480 - 210 * Math.cos(a), y = 394 - 100 * Math.sin(a); for (let i = 0; i < 8; i++) { const b = i * PI / 4 + t * 0.3; L(ctx, x + 18 * Math.cos(b), y + 18 * Math.sin(b), x + 26 * Math.cos(b), y + 26 * Math.sin(b), '#f0a020', 2.5); } D(ctx, x, y, 14, '#ffc531'); } ctx.restore();
    L(ctx, 230, 394, 730, 394, '#5e9e4a', 4); R(ctx, 772, 282, 16, 100, '#fff', 8, '#7b6aa8'); D(ctx, 780, 386, 13, RED); R(ctx, 776, 366 - 70 * sh, 8, 22 + 70 * sh, RED, 4); };
  /* S9: hot food in a foam box; a little heat still leaks out through the walls */
  const sBox = (ctx, v, t) => { R(ctx, 380, 300, 200, 92, '#efe6cf', 14, '#7b6aa8'); R(ctx, 398, 316, 164, 60, '#e3772c', 8); R(ctx, 372, 290, 216, 14, '#d8cdb3', 6, '#7b6aa8');
    for (let i = 0; i < 10; i++) { const p = fr(t / 3.5 + i * 0.1, 1), side = i % 3; ctx.globalAlpha = 1 - p; const x = side === 0 ? 398 - p * 40 : side === 1 ? 562 + p * 40 : 410 + i * 15, y = side === 2 ? 376 + p * 22 : 326 + (i * 13) % 44; D(ctx, x, y, 3, '#f0702a'); } ctx.globalAlpha = 1; };
  /* S10: the rider slides down, speeding up, and splashes into the pool; with friction, warm sparks trail behind */
  const sSlide = fric => (ctx, v, t) => { const P = 4.2, T0 = 2.2, tau = (t + 0.9) % P, s = tau < T0 ? (tau / T0) * (tau / T0) : 1, x = 300 + 340 * s, y = 286 + 94 * s;
    L(ctx, 284, 282, 284, 398, '#8b6b4a', 3); L(ctx, 302, 282, 302, 398, '#8b6b4a', 3); for (let k = 0; k < 6; k++) L(ctx, 284, 296 + k * 18, 302, 296 + k * 18, '#8b6b4a', 2);
    R(ctx, 630, 380, 220, 20, '#7fc8f0', 4); L(ctx, 296, 288, 644, 383, '#3a6fd8', 8); L(ctx, 470, 335, 470, 398, '#8a8f99', 3); L(ctx, 580, 366, 580, 398, '#8a8f99', 3);
    if (tau < T0) { if (fric && s > 0.03) for (let k = 1; k <= 5; k++) { const q = Math.max(0, s - k * 0.035); ctx.globalAlpha = 0.9 - k * 0.15; D(ctx, 300 + 340 * q, 290 + 94 * q - k * 2.5, 2.6, '#f0702a'); } ctx.globalAlpha = Math.min(1, tau / 0.3 + (fric ? 0 : 0)); D(ctx, x, y - 12, 9, ORG); D(ctx, x, y - 25, 6, '#f2c9a0'); ctx.globalAlpha = 1; }
    else { const p = (tau - T0) / (P - T0); ctx.strokeStyle = 'rgba(58,111,216,' + (1 - p).toFixed(3) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(660, 388, 10 + 50 * p, 3 + 8 * p, 0, 0, 2 * PI); ctx.stroke(); } };
  /* S11: a steady push rolls the drum across the floor */
  const sRoll = (ctx, v, t) => { const P = 5, tau = (t + 1.5) % P, s = Math.min(1, tau / 4), x = 300 + 360 * s; L(ctx, 120, 394, 840, 394, INK, 2);
    [300, 660].forEach(f => { L(ctx, f, 394, f, 330, SOFT, 2); ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(f, 330); ctx.lineTo(f + 18, 336); ctx.lineTo(f, 342); ctx.closePath(); ctx.fill(); });
    ctx.globalAlpha = Math.min(1, tau / 0.3, (P - tau) / 0.3); const a = (x - 300) / 24; D(ctx, x, 370, 24, '#5b6378'); D(ctx, x, 370, 19, '#8a8f99');
    L(ctx, x - 18 * Math.cos(a), 370 - 18 * Math.sin(a), x + 18 * Math.cos(a), 370 + 18 * Math.sin(a), '#e3772c', 4); U.arrow(ctx, x - 96, 370, x - 28, 370, GRN, 5); ctx.globalAlpha = 1; };
  /* S11: the lever with the drum near the pivot; the hand presses down far out, with an effort arrow as long as the slider says */
  const sLever = (ctx, v, t) => { const p = 3 * (0.5 + 0.5 * Math.sin(t * 2 * PI * 0.7)); ctx.fillStyle = '#6b7280'; ctx.beginPath(); ctx.moveTo(480, 360); ctx.lineTo(460, 394); ctx.lineTo(500, 394); ctx.closePath(); ctx.fill();
    R(ctx, 250, 350, 460, 10, '#a8742a', 3); R(ctx, 398, 304, 44, 46, '#8a8f99', 6, '#555'); L(ctx, 398, 318, 442, 318, '#e3772c', 3); L(ctx, 398, 336, 442, 336, '#e3772c', 3);
    U.arrow(ctx, 660, 346 - 12 - cl(v, 0, 600) * 0.09 - p, 660, 347 - p, GRN, 5); };
  /* S12: light pulses travel along the incoming ray to the mirror (the reflected ray is the question, so it is not drawn) */
  const sRay = (ctx, v, t) => { R(ctx, 300, 388, 360, 8, '#cfe8ff', 2, '#7b6aa8'); for (let x = 306; x < 660; x += 14) L(ctx, x, 398, x - 8, 404, SOFT, 1.2);
    ctx.setLineDash([6, 6]); L(ctx, 480, 276, 480, 388, SOFT, 1.5); ctx.setLineDash([]); const sx = 480 - 108 * Math.tan(35 * PI / 180);
    L(ctx, sx, 280, 480, 388, 'rgba(227,119,44,.35)', 3); pulses(ctx, [[sx, 280], [480, 388]], t, 1.8, 3, ORG); D(ctx, 480, 388, 4 + 1.5 * Math.sin(t * 2 * PI / 1.8), '#ffd54a'); };
  /* S12: light from the cyclist bounces off the flat mirror into the driver's eye (equal angles); the image is left for the student */
  const sMirror = () => { const O = [[338, 350], [326, 318]], E = [404, 300], hit = o => { const ox = 960 - o[0], u = (ox - 480) / (ox - E[0]); return [480, o[1] + (E[1] - o[1]) * u]; };
    return (ctx, v, t) => { R(ctx, 480, 280, 8, 116, '#cfe8ff', 2, '#7b6aa8'); for (let y = 286; y < 396; y += 14) L(ctx, 490, y, 498, y - 6, SOFT, 1.2); U.text(ctx, '🚲', 300, 362, { size:38 });
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(E[0], E[1], 14, 8, 0, 0, 2 * PI); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); D(ctx, E[0] - 4, E[1], 4, INK);
      O.forEach((o, i) => { const h = hit(o); L(ctx, o[0], o[1], h[0], h[1], 'rgba(227,119,44,.3)', 2); L(ctx, h[0], h[1], E[0] - 12, E[1], 'rgba(227,119,44,.3)', 2); pulses(ctx, [o, h, [E[0] - 12, E[1]]], t + i * 0.7, 2.2, 2, ORG); }); }; };
  /* S13: rays through a convex lens come together at the focus and spread out again */
  const sLens = (ctx, v, t) => { ctx.setLineDash([5, 6]); L(ctx, 250, 335, 720, 335, SOFT, 1.2); ctx.setLineDash([]); ctx.fillStyle = 'rgba(160,210,255,.6)'; ctx.beginPath(); ctx.ellipse(480, 335, 13, 56, 0, 0, 2 * PI); ctx.fill(); ctx.strokeStyle = BLU; ctx.lineWidth = 2; ctx.stroke();
    const F = [600, 335]; [300, 335, 370].forEach((y, i) => { const end = [720, 335 + (335 - y) * 120 / 120]; L(ctx, 260, y, 480, y, 'rgba(227,119,44,.3)', 2); L(ctx, 480, y, end[0], end[1], 'rgba(227,119,44,.3)', 2); pulses(ctx, [[260, y], [480, y], F, end], t + i * 0.35, 2.4, 2, ORG); }); D(ctx, F[0], F[1], 4, RED); };
  /* S14: the plucked string vibrates and sends out sound */
  const sString = (ctx, v, t) => { const c = Math.cos(2 * PI * 1.4 * t); D(ctx, 270, 335, 6, INK); D(ctx, 690, 335, 6, INK); ctx.strokeStyle = '#b8732e'; ctx.lineWidth = 3; ctx.beginPath();
    for (let x = 270; x <= 690; x += 10) ctx.lineTo(x, 335 + 24 * Math.sin(PI * (x - 270) / 420) * c); ctx.stroke();
    for (let i = 0; i < 3; i++) { const p = fr(t / 2.4 + i / 3, 1); ctx.strokeStyle = 'rgba(58,111,216,' + (0.7 * (1 - p)).toFixed(3) + ')'; ctx.lineWidth = 2; [[720, 0], [240, PI]].forEach(([x, a0]) => { ctx.beginPath(); ctx.arc(x, 335, 12 + p * 70, a0 - 0.6, a0 + 0.6); ctx.stroke(); }); } };
  /* S14: a speaker sends a sound wave along: squeezed and spread-out air moving at a steady speed */
  const sSound = (ctx, v, t) => { const lam = 120, c = 70, off = c * t, push = Math.cos(2 * PI * off / lam); R(ctx, 176, 306, 22, 58, INK, 4); ctx.fillStyle = '#5b6378'; ctx.beginPath(); ctx.moveTo(198, 318); ctx.lineTo(220 + 2 * push, 296); ctx.lineTo(220 + 2 * push, 374); ctx.lineTo(198, 352); ctx.closePath(); ctx.fill();
    for (let x = 236; x < 770; x += 7) { const k = 0.5 + 0.5 * Math.cos(2 * PI * (x - 236 - off) / lam); ctx.globalAlpha = 0.12 + 0.75 * k; L(ctx, x, 300, x, 370, BLU, 2); } ctx.globalAlpha = 1;
    ctx.strokeStyle = ORG; ctx.lineWidth = 2.5; ctx.beginPath(); for (let x = 236; x < 770; x += 6) ctx.lineTo(x, 386 - 9 * Math.cos(2 * PI * (x - 236 - off) / lam)); ctx.stroke(); };
  /* S15: a digital signal (only two levels) travels from the sender to the receiver */
  const BITS = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0];
  const sBits = (ctx, v, t) => { R(ctx, 120, 312, 76, 54, BLU, 8); L(ctx, 158, 312, 158, 286, INK, 2); D(ctx, 158, 284, 4, RED); R(ctx, 764, 312, 76, 54, GRN, 8); L(ctx, 200, 378, 760, 378, '#9aa3b2', 2);
    const off = (t * 44) % 480; ctx.save(); ctx.beginPath(); ctx.rect(206, 290, 552, 80); ctx.clip(); ctx.strokeStyle = ORG; ctx.lineWidth = 3; ctx.beginPath();
    for (let k = -2; k < 30; k++) { const x = 206 + k * 20 + (off % 20), b = BITS[(((k - Math.floor(off / 20)) % 24) + 24) % 24], y = b ? 314 : 354; if (k === -2) ctx.moveTo(x, y); else ctx.lineTo(x, y); ctx.lineTo(x + 20, y); } ctx.stroke(); ctx.restore(); };
  const SCENE = { 'Cut the shelf': sTape, 'Read the ruler': sRuler, 'How fast?': sDrive(v => 2.2 * cl(v, 0, 120)), 'How far?': sDrive(() => 120), 'How long?': sDrive(() => 110, true),
    'Net force': sCart, 'Weight of the load': sSpring, 'Spread the force': sTank(160, 600), 'Smaller base': sTank(40, 2000), 'Turn to camp': sCompass, 'Add the cells': sCircuit(), 'More turns': sCrane,
    'Fever check': sThermo(), 'Morning to afternoon': sDay, 'Still warm at noon?': sBox, 'Stored energy': sSlide(false), 'Speed at the bottom': sSlide(true), 'Work done': sRoll, 'Balance the lever': sLever,
    'Bounce angle': sRay, 'Behind the mirror': sMirror(), 'Magnifying glass': sLens, 'Count the vibrations': sString, 'Speed of sound': sSound, 'Count the bits': sBits };
  const num = (t, m, ans, c, why, icon, line) => SCENE[t] ? na(t, m, ans, c, why, icon, line, SCENE[t]) : K2.num(t, m, ans, c, why, icon, line);

  G('S1', 'msmeasure', '📏', 'Carpenter\'s Rule', 'Measuring Length & Units',
    'Length is measured in <b>standard units</b> so that everyone gets the same answer: <b>millimetres, centimetres, metres and kilometres</b>. Choose a unit and a tool that suit the size of the thing. Read a ruler from the mark where the object starts, not always from zero.',
    '1 cm = 10 mm      1 m = 100 cm      1 km = 1000 m      length = end reading − start reading',
    'Pick the unit that gives a sensible number, and the tool that can follow the shape. Subtract the start mark from the end mark.',
    'Measure the length of your desk in centimetres, then write it in metres.',
    [ num('Cut the shelf', 'The gap in the wall is <b>1.2 m</b> wide. The carpenter\'s rule is marked in centimetres. How many <b>centimetres</b> is that?', 120, [0, 200, 5, 'length (cm)'], '1 m = 100 cm, so 1.2 m = 1.2 × 100 = 120 cm.', '📏', w('1.2 × 100 = ?')),
      ch('Pick the unit', 'Which unit is best for the <b>distance between two cities</b>?', ['Millimetre', 'Centimetre', 'Metre', 'Kilometre'], 4, 'Cities are far apart, so kilometres give a sensible number.'),
      num('Read the ruler', 'A pencil starts at the <b>2 cm</b> mark of a ruler and ends at the <b>9.5 cm</b> mark. How long is the pencil?', 7.5, [0, 15, 0.5, 'length (cm)'], '9.5 − 2 = 7.5 cm. Always subtract the start mark.', '✏️', w('9.5 − 2 = ?')),
      ch('Pick the tool', 'Which tool is best for measuring <b>around a tree trunk</b>?', ['A metre rule', 'A measuring tape', 'A set square', 'A beam balance'], 2, 'A flexible measuring tape can bend around the curved trunk.') ]);

  G('S2', 'msspeed', '🚚', 'Delivery Dash', 'Motion, Speed & Distance-Time Graphs',
    '<b>Speed</b> tells how far something travels in each unit of time. On a <b>distance-time graph</b>, a steeper line means a faster speed and a flat line means the object has stopped.',
    'speed = distance ÷ time      distance = speed × time      time = distance ÷ speed',
    'Cover the quantity you want in the speed triangle. On a graph, flat means stopped and steep means fast.',
    'Time yourself walking 100 m and work out your speed in metres per second.',
    [ num('How fast?', 'A delivery van travels <b>120 km</b> in <b>2 hours</b>. What is its average <b>speed</b>?', 60, [0, 120, 5, 'speed (km/h)'], '120 ÷ 2 = 60 km/h.', '🚚', w('120 ÷ 2 = ?')),
      ch('Read the graph', 'On the van\'s distance-time graph, the line is <b>flat</b> for ten minutes. What was the van doing?', ['Moving very fast', 'Speeding up', 'Standing still', 'Going backwards'], 3, 'A flat line means the distance is not changing, so the van was stopped (perhaps in traffic).'),
      num('How far?', 'The van drives at <b>40 km/h</b> for <b>3 hours</b>. How far does it go?', 120, [0, 200, 10, 'distance (km)'], '40 × 3 = 120 km.', '🛣️', w('40 × 3 = ?')),
      num('How long?', 'The next stop is <b>90 km</b> away and the van travels at <b>45 km/h</b>. How long does the trip take?', 2, [0, 6, 0.5, 'time (hours)'], '90 ÷ 45 = 2 hours.', '⏱️', w('90 ÷ 45 = ?')) ]);

  G('S3', 'msforce', '🛒', 'Push the Cart', 'Forces: Balanced, Unbalanced, Friction & Gravity',
    'A <b>force</b> is a push or a pull. When forces are <b>balanced</b>, an object stays still or keeps moving at the same speed. An <b>unbalanced</b> (net) force changes its speed or direction. <b>Friction</b> opposes sliding, and <b>gravity</b> gives every mass a weight.',
    'net force = forces forward − forces backward      weight = mass × 10 N/kg (on Earth)',
    'Add the forces that act the same way and subtract the ones that act against them.',
    'Slide a book across a table, then across a towel. Which surface has more friction?',
    [ num('Net force', 'Two workers push a cart forward with <b>150 N</b> and <b>100 N</b>. Friction pushes back with <b>50 N</b>. What is the <b>net force</b> forward?', 200, [0, 300, 10, 'net force (N)'], '150 + 100 = 250 N forward. 250 − 50 = 200 N.', '🛒', w('150 + 100 − 50 = ?')),
      ch('Balanced forces', 'The cart is moving and the forces on it become <b>balanced</b>. What does it do?', ['It stops at once', 'It speeds up', 'It keeps moving at the same speed', 'It turns round'], 3, 'With no net force, a moving object keeps the same speed and direction.'),
      ch('Least friction', 'On which surface does the cart meet the <b>least friction</b>?', ['Rough concrete', 'Thick carpet', 'Loose sand', 'Smooth ice'], 4, 'Smooth ice has very little friction, which is why it is slippery.'),
      num('Weight of the load', 'A bag has a mass of <b>5 kg</b>. On Earth each kilogram weighs about <b>10 N</b>. What is the bag\'s <b>weight</b>?', 50, [0, 100, 5, 'weight (N)'], '5 × 10 = 50 N.', '🎒', w('5 × 10 = ?')) ]);

  G('S4', 'mspressure', '🚰', 'Water Tower', 'Pressure in Liquids & Air',
    '<b>Pressure</b> is force spread over an area: the same force on a smaller area gives a bigger pressure. In a liquid, pressure <b>increases with depth</b>, which is why water tanks are placed high up and dams are thickest at the bottom.',
    'pressure = force ÷ area      deeper liquid → greater pressure',
    'Same force, smaller area → more pressure. In a tank, look for the deepest point.',
    'Make three holes at different heights in a plastic bottle of water. Which jet goes farthest?',
    [ num('Spread the force', 'A tank pushes down with a force of <b>600 N</b> on a base of <b>2 m²</b>. What is the <b>pressure</b> on the base?', 300, [0, 600, 50, 'pressure (N/m²)'], '600 ÷ 2 = 300 N/m².', '🚰', w('600 ÷ 2 = ?')),
      ch('Deep water', 'Where is the <b>water pressure greatest</b> in a full tank?', ['At the top', 'In the middle', 'At the bottom', 'It is the same everywhere'], 3, 'Pressure grows with depth, so it is greatest at the bottom. That is why the tap at the bottom flows hardest.'),
      ch('Sharp knife', 'Why does a <b>sharp</b> knife cut better than a blunt one?', ['It is heavier', 'Its small edge area gives a large pressure', 'It has more friction', 'It is made of a different metal'], 2, 'The same force on a much smaller area gives a much larger pressure.'),
      num('Smaller base', 'The same <b>600 N</b> force now rests on a base of only <b>0.5 m²</b>. What is the pressure?', 1200, [0, 2000, 100, 'pressure (N/m²)'], '600 ÷ 0.5 = 1200 N/m². A smaller area gives a larger pressure.', '🧱', w('600 ÷ 0.5 = ?')) ]);

  G('S5', 'msmagnet', '🧭', 'Compass Trail', 'Magnets, Poles & the Compass',
    'A magnet attracts <b>iron, steel, nickel and cobalt</b>. It has a <b>north pole</b> and a <b>south pole</b>: <b>like poles repel</b> and <b>unlike poles attract</b>. A freely hanging magnet lines up north-south, which is how a compass works.',
    'N–N and S–S repel      N–S attract      compass needle points north',
    'Like poles push apart; unlike poles pull together. A compass needle always settles pointing north.',
    'Test ten objects at home with a fridge magnet and sort them into magnetic and non-magnetic.',
    [ ch('What sticks?', 'Which of these objects is <b>attracted</b> by a magnet?', ['A copper coin', 'An iron nail', 'A plastic spoon', 'A glass marble'], 2, 'Iron is a magnetic material. Copper, plastic and glass are not.'),
      ch('Two north poles', 'You bring the <b>north poles</b> of two magnets together. What happens?', ['They attract each other', 'Nothing happens', 'They repel each other', 'They lose their magnetism'], 3, 'Like poles repel. North repels north and south repels south.'),
      ch('Hanging magnet', 'A bar magnet hangs freely from a thread. In which direction does it come to rest?', ['East-west', 'North-south', 'Straight up and down', 'Any direction'], 2, 'It lines up with the Earth\'s magnetic field, pointing north-south.'),
      num('Turn to camp', 'Your compass needle points <b>north</b>. The camp lies due <b>east</b>. Through how many degrees must you turn <b>clockwise from north</b>?', 90, [0, 360, 15, 'turn (degrees)'], 'East is a quarter turn clockwise from north: 90°.', '🧭', v => ['N = 0°   ·   E = ?   ·   S = 180°   ·   W = 270°', false]) ]);

  G('S6', 'mscircuit', '🔦', 'Fix the Torch', 'Electric Circuits, Conductors & Insulators',
    'Current flows only round a <b>complete (closed) circuit</b>. <b>Conductors</b> such as metals let current pass; <b>insulators</b> such as plastic, rubber and wood do not. Cells joined in a row (in series) add their voltages.',
    'closed circuit → bulb lights      open circuit → no current      cells in series: voltages add',
    'Trace the path from one end of the cell to the other. Any gap, or any insulator in the path, stops the current.',
    'Open a torch (with an adult) and trace the path from the cells to the bulb and back.',
    [ ch('When does it light?', 'A torch bulb lights only when the circuit is what?', ['Open', 'Very long', 'Cold', 'Complete (closed)'], 4, 'Current needs an unbroken path from the cell, through the bulb and back.'),
      ch('Bridge the gap', 'There is a gap in the torch circuit. Which object will <b>fill the gap and light the bulb</b>?', ['A rubber band', 'A wooden stick', 'A steel spoon', 'A plastic ruler'], 3, 'Steel is a metal and a conductor. Rubber, wood and plastic are insulators.'),
      num('Add the cells', 'The torch holds <b>2 cells</b> of <b>1.5 V</b> each, joined in a row. What is the total <b>voltage</b>?', 3, [0, 6, 0.5, 'voltage (V)'], '1.5 + 1.5 = 3 V.', '🔋', w('1.5 + 1.5 = ?')),
      ch('Why the plastic?', 'Why are electric wires <b>covered in plastic</b>?', ['Plastic is an insulator, so it keeps us safe', 'Plastic makes the current faster', 'Plastic is a good conductor', 'Plastic makes the wire lighter'], 1, 'The plastic stops current from passing into our hands or into other wires.') ]);

  G('S7', 'mselectromag', '🧲', 'Scrapyard Crane', 'Electromagnets & the Heating Effect of Current',
    'A coil of wire carrying current around an <b>iron core</b> becomes an <b>electromagnet</b>. More turns or more current make it stronger, and it switches off when the current stops. Current also <b>heats</b> a wire, which is used in kettles, irons and fuses.',
    'more turns → stronger electromagnet      more current → stronger, and hotter wire      no current → no magnetism',
    'To make an electromagnet stronger, add turns or current. Remember that a wire carrying a large current gets hot.',
    'With an adult, wind wire round an iron nail, connect a cell and count how many paper clips it lifts.',
    [ ch('Make it stronger', 'Which change makes an electromagnet <b>stronger</b>?', ['More turns of wire', 'Fewer turns of wire', 'A plastic core', 'A weaker battery'], 1, 'More turns of wire around the iron core give a stronger magnetic field.'),
      ch('Switch off', 'What happens to an electromagnet when the <b>current is switched off</b>?', ['It stays magnetic for ever', 'It becomes stronger', 'It loses its magnetism', 'It melts'], 3, 'An electromagnet is a temporary magnet. That is how a crane drops its load.'),
      num('More turns', 'An electromagnet with <b>20 turns</b> lifts <b>4 paper clips</b>. The number it lifts grows in step with the turns. How many does it lift with <b>50 turns</b>?', 10, [0, 20, 1, 'paper clips lifted'], '50 turns is 2.5 times 20 turns, so it lifts 2.5 × 4 = 10 clips.', '📎', w('4 × 50 ÷ 20 = ?')),
      ch('Heating effect', 'Which device uses the <b>heating effect</b> of an electric current?', ['A compass', 'An electric bell', 'A loudspeaker', 'An electric kettle'], 4, 'The kettle\'s element is a wire that gets hot when current flows through it.') ]);

  G('S8', 'mstemp', '🌡️', 'Clinic Thermometer', 'Temperature & Thermometers',
    '<b>Temperature</b> tells how hot or cold something is, and a <b>thermometer</b> measures it. On the Celsius scale water freezes at <b>0 °C</b> and boils at <b>100 °C</b>. A healthy body is about <b>37 °C</b>, and a clinical thermometer is made to read just around that value.',
    'water freezes at 0 °C and boils at 100 °C      normal body temperature ≈ 37 °C      rise = final − starting temperature',
    'Read the scale carefully and say the unit. For a change in temperature, subtract.',
    'Note the highest and lowest temperature in your town today and find the difference.',
    [ num('Fever check', 'Normal body temperature is <b>37 °C</b>. A patient\'s temperature is <b>2.5 °C higher</b>. What does the thermometer read?', 39.5, [35, 42, 0.1, 'temperature (°C)'], '37 + 2.5 = 39.5 °C. That is a fever.', '🌡️', w('37 + 2.5 = ?')),
      ch('Boiling point', 'At what temperature does <b>water boil</b> at sea level?', ['0 °C', '37 °C', '100 °C', '1000 °C'], 3, 'Water boils at 100 °C and freezes at 0 °C.'),
      num('Morning to afternoon', 'The temperature was <b>18 °C</b> in the morning and <b>31 °C</b> in the afternoon. By how many degrees did it <b>rise</b>?', 13, [0, 30, 1, 'rise (°C)'], '31 − 18 = 13 °C.', '☀️', w('31 − 18 = ?')),
      ch('Right thermometer', 'Which thermometer does a nurse use to check for a <b>fever</b>?', ['A laboratory thermometer', 'An oven thermometer', 'A rain gauge', 'A clinical thermometer'], 4, 'A clinical thermometer covers only the range of body temperatures, so it is easy to read precisely.') ]);

  G('S9', 'msheat', '🍱', 'Hot Lunch Box', 'Heat Transfer: Conduction, Convection & Radiation',
    'Heat always flows from <b>hot to cold</b>. In solids it passes by <b>conduction</b>, in liquids and gases the warm part rises and carries heat by <b>convection</b>, and across empty space it travels as <b>radiation</b>. <b>Insulators</b> such as foam, wool and trapped air slow the flow.',
    'conduction: through solids      convection: moving liquids and gases      radiation: needs no material      insulators slow heat flow',
    'Ask how the heat is travelling: through a solid, with a moving fluid, or as rays. Then block that path.',
    'Wrap one glass of warm water in a towel and leave another bare. Which cools first?',
    [ ch('Along the spoon', 'A metal spoon left in hot soup becomes hot at the handle. How did the heat travel along it?', ['By conduction', 'By convection', 'By radiation', 'By evaporation'], 1, 'In a solid, heat passes from particle to particle. This is conduction.'),
      ch('From the Sun', 'How does the <b>Sun\'s heat</b> reach the Earth through empty space?', ['By conduction', 'By convection', 'By radiation', 'By insulation'], 3, 'Radiation needs no material to travel through, so it can cross space.'),
      ch('Choose the wall', 'Which material is best for the wall of a lunch box that must <b>keep food hot</b>?', ['Copper', 'Thick foam', 'Thin steel', 'Aluminium'], 2, 'Foam is full of trapped air and is a good insulator. Metals conduct heat away quickly.'),
      num('Still warm at noon?', 'Food at <b>80 °C</b> is put in an insulated box and cools by <b>5 °C each hour</b>. What is its temperature after <b>4 hours</b>?', 60, [0, 100, 5, 'temperature (°C)'], 'It loses 4 × 5 = 20 °C. 80 − 20 = 60 °C.', '🍛', w('80 − 4 × 5 = ?')) ]);

  G('S10', 'msenergy', '🎢', 'Water Slide', 'Kinetic & Potential Energy',
    'A raised object stores <b>gravitational potential energy</b>. As it falls, that energy changes into <b>kinetic energy</b>, the energy of movement. Energy is never lost: some of it simply ends up as heat because of friction.',
    'potential energy = weight × height = mass × 10 × height      energy at top = kinetic energy at bottom + heat lost',
    'Higher means more potential energy. Faster means more kinetic energy. Take away what friction turns into heat.',
    'Roll a ball down a ramp from two different heights and compare how far it travels.',
    [ ch('At the top', 'A rider sits still at the <b>top</b> of a water slide. What kind of energy does the rider mainly have?', ['Kinetic energy', 'Potential energy', 'Sound energy', 'Electrical energy'], 2, 'The rider is high up and not yet moving, so the energy is stored as potential energy.'),
      num('Stored energy', 'A <b>50 kg</b> rider is <b>4 m</b> above the pool. Each kilogram weighs <b>10 N</b>. How much <b>potential energy</b> does the rider have?', 2000, [0, 5000, 100, 'potential energy (J)'], '50 × 10 × 4 = 2000 J.', '🎢', w('50 × 10 × 4 = ?')),
      ch('On the way down', 'As the rider slides down, the potential energy changes mainly into what?', ['Kinetic energy', 'Light energy', 'Chemical energy', 'Nuclear energy'], 1, 'The rider speeds up, so the stored energy becomes kinetic energy.'),
      num('Speed at the bottom', 'The rider starts with <b>2000 J</b>. Friction turns <b>500 J</b> into heat on the way down. How much <b>kinetic energy</b> is left at the bottom?', 1500, [0, 3000, 100, 'kinetic energy (J)'], '2000 − 500 = 1500 J.', '💦', w('2000 − 500 = ?')) ]);

  G('S11', 'msmachine', '🏗️', 'Lift the Drum', 'Work & Simple Machines',
    '<b>Work</b> is done when a force moves something. <b>Simple machines</b> (lever, ramp, pulley, wheel and axle, wedge, screw) do not reduce the work, but they let a <b>smaller force act over a longer distance</b>. For a balanced lever, effort × its distance equals load × its distance from the pivot.',
    'work = force × distance      lever: effort × effort distance = load × load distance',
    'A machine trades force for distance. For a lever, multiply each force by its distance from the pivot and make the two sides equal.',
    'Find three simple machines at home (for example scissors, a ramp, a door handle) and say what each makes easier.',
    [ num('Work done', 'A worker pushes a drum with a force of <b>200 N</b> for <b>3 m</b>. How much <b>work</b> is done?', 600, [0, 1000, 50, 'work (J)'], '200 × 3 = 600 J.', '🛢️', w('200 × 3 = ?')),
      ch('Why use a ramp?', 'A ramp lets you raise a heavy drum onto a truck using what?', ['More force over a shorter distance', 'Less force over a longer distance', 'No force at all', 'Less work in total'], 2, 'The ramp is longer than the straight lift, so the push needed is smaller. The total work is not less.'),
      num('Balance the lever', 'A <b>600 N</b> drum sits <b>1 m</b> from the pivot of a lever. You push down <b>3 m</b> from the pivot on the other side. What <b>effort</b> balances it?', 200, [0, 600, 50, 'effort (N)'], '600 × 1 = effort × 3, so effort = 600 ÷ 3 = 200 N.', '⚖️', v => ['600 × 1 = ' + v + ' × 3 ?', v * 3 === 600]),
      ch('Spot the pulley', 'Which of these uses a <b>pulley</b>?', ['The rope and wheel on a flagpole', 'A pair of scissors', 'A wheelchair ramp', 'A screwdriver'], 1, 'A pulley is a wheel with a rope over it. Pulling down on the rope raises the flag.') ]);

  G('S12', 'msshadow', '🪞', 'Corner Mirror', 'Light: Shadows & Reflection',
    'Light travels in <b>straight lines</b>, so an object that blocks it casts a <b>shadow</b>. A mirror reflects light so that the <b>angle of reflection equals the angle of incidence</b>. The image in a flat mirror is as far behind the mirror as the object is in front.',
    'angle of reflection = angle of incidence      image distance = object distance (plane mirror)',
    'Light goes straight. At a mirror it bounces off at the same angle it arrived.',
    'Measure your shadow in the morning and at noon. When is it shorter?',
    [ num('Bounce angle', 'A ray of light hits a flat mirror at an <b>angle of incidence of 35°</b>. What is the <b>angle of reflection</b>?', 35, [0, 90, 5, 'angle of reflection (°)'], 'The angle of reflection always equals the angle of incidence: 35°.', '🔦', w('i = 35°   ·   r = ?')),
      ch('Why shadows form', 'Why does a wall cast a <b>shadow</b>?', ['Light bends round objects', 'Light is very slow', 'Light is a liquid', 'Light travels in straight lines'], 4, 'Light cannot bend round the wall, so the space behind it stays dark.'),
      ch('Longest shadow', 'When is your shadow <b>longest</b> on a sunny day?', ['At noon', 'When the Sun is overhead', 'In the early morning', 'It never changes'], 3, 'When the Sun is low in the sky, in the early morning or late evening, shadows are longest.'),
      num('Behind the mirror', 'A driver\'s mirror is flat. A cyclist is <b>20 cm</b> in front of it (in a model). How far <b>behind the mirror</b> does the image appear?', 20, [0, 50, 5, 'image distance (cm)'], 'In a flat mirror the image is as far behind the mirror as the object is in front: 20 cm.', '🚲', null) ]);

  G('S13', 'mslens', '👓', 'Lens Shop', 'Light: Mirrors & Lenses',
    'A <b>convex lens</b> is thicker in the middle and brings light together; it can magnify. A <b>concave lens</b> is thinner in the middle and spreads light out. A <b>convex mirror</b> gives a wide view (vehicle mirrors), and a <b>concave mirror</b> can give an enlarged image (dentist\'s mirror).',
    'convex lens: converges, magnifies      concave lens: diverges      image height = magnification × object height',
    'Thick in the middle brings light together. For a wide view choose a convex mirror; for a close, enlarged view choose a concave mirror.',
    'Look at your face in both sides of a shiny spoon. Which side is like a concave mirror?',
    [ ch('Name the lens', 'A lens is <b>thicker in the middle</b> than at the edges. What is it called?', ['A convex lens', 'A concave lens', 'A plane mirror', 'A prism'], 1, 'A convex lens bulges in the middle and brings rays of light together.'),
      ch('Wide view', 'Which mirror gives a driver the <b>widest view</b> of the road behind?', ['A plane mirror', 'A concave mirror', 'A convex mirror', 'Any lens'], 3, 'A convex mirror curves outward and shows a wide area, though things look smaller.'),
      num('Magnifying glass', 'A magnifying glass makes print look <b>3 times</b> bigger. A letter is <b>4 mm</b> tall. How tall does it <b>appear</b>?', 12, [0, 30, 1, 'image height (mm)'], '3 × 4 = 12 mm.', '🔍', w('3 × 4 = ?')),
      ch('Dentist\'s mirror', 'A dentist wants an <b>enlarged</b> view of a tooth. Which mirror does she hold close to it?', ['A convex mirror', 'A plane mirror', 'A glass slab', 'A concave mirror'], 4, 'A concave mirror held close gives an upright, enlarged image.') ]);

  G('S14', 'mswave', '🎸', 'Tune the String', 'Waves & Sound: Amplitude, Frequency, Wavelength',
    'Sound is a <b>vibration</b> that travels as a wave. <b>Frequency</b> is the number of vibrations each second (in hertz) and sets the <b>pitch</b>. <b>Amplitude</b> is the size of the vibration and sets the <b>loudness</b>. The speed of a wave is its frequency times its wavelength.',
    'frequency = vibrations ÷ time      wave speed = frequency × wavelength      bigger amplitude → louder      higher frequency → higher pitch',
    'Pitch goes with frequency; loudness goes with amplitude. A shorter or tighter string vibrates faster.',
    'Stretch a rubber band across a box and pluck it. Tighten it and listen to the pitch.',
    [ ch('High note', 'A note with a <b>higher pitch</b> has a higher what?', ['Amplitude', 'Wavelength', 'Loudness', 'Frequency'], 4, 'Pitch depends on frequency: more vibrations each second give a higher note.'),
      ch('Loud note', 'A <b>louder</b> sound has a larger what?', ['Amplitude', 'Frequency', 'Pitch', 'Speed'], 1, 'Loudness depends on amplitude, the size of the vibration.'),
      num('Count the vibrations', 'A guitar string makes <b>880 vibrations</b> in <b>2 seconds</b>. What is its <b>frequency</b>?', 440, [0, 1000, 10, 'frequency (Hz)'], '880 ÷ 2 = 440 vibrations each second = 440 Hz.', '🎸', w('880 ÷ 2 = ?')),
      num('Speed of sound', 'A sound wave has a frequency of <b>170 Hz</b> and a wavelength of <b>2 m</b>. What is its <b>speed</b>?', 340, [0, 500, 10, 'speed (m/s)'], '170 × 2 = 340 m/s, the speed of sound in air.', '🔊', w('170 × 2 = ?')) ]);

  G('S15', 'mssignal', '📡', 'Signal Sender', 'The Electromagnetic Spectrum & Digital Signals',
    'Light is one member of a family of waves, the <b>electromagnetic spectrum</b>: radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays. A <b>digital signal</b> carries information as only two values, <b>0 and 1</b>, so noise is easy to remove and the message stays clear.',
    'radio → microwaves → infrared → visible → ultraviolet → X-rays → gamma rays      1 byte = 8 bits',
    'Match the wave to the job: remotes use infrared, phones use radio and microwaves, bone pictures use X-rays.',
    'List five things at home that send or receive invisible waves.',
    [ ch('TV remote', 'Which waves does a <b>TV remote control</b> use?', ['X-rays', 'Infrared', 'Ultraviolet', 'Gamma rays'], 2, 'A remote sends pulses of infrared light, which we cannot see.'),
      ch('See the bones', 'Which waves pass through skin and are used to take pictures of <b>bones</b>?', ['Radio waves', 'Visible light', 'X-rays', 'Microwaves'], 3, 'X-rays pass through soft tissue but are stopped by bone.'),
      num('Count the bits', 'Each letter of a message is sent as <b>1 byte</b>, and 1 byte is <b>8 bits</b>. How many <b>bits</b> are needed for a <b>5-letter</b> word?', 40, [0, 100, 1, 'bits'], '5 × 8 = 40 bits.', '💾', w('5 × 8 = ?')),
      ch('Why digital stays clear', 'Why does a <b>digital</b> signal stay clear even when there is noise?', ['It has only two values, so noise is easy to remove', 'It is louder', 'It travels faster than light', 'It uses thicker wires'], 1, 'The receiver only has to decide between 0 and 1, so small disturbances do not change the message.') ]);
})();
