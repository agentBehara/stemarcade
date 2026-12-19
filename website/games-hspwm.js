/* ================= HIGH SCHOOL · Real world · PWM generator (syllabus topic H122) =================
   A comparator compares a triangle wave with a control voltage Vc and makes pulse-width modulation (PWM).
   A two-channel scope: the triangle scrolls with the control line across it, and the comparator output is drawn
   beneath, both from the round's given values; a dimming LED, a centre-zero voltmeter, an on-time ruler, a small
   LED-and-motor driver and an RC low-pass filter. Where the output trace would act out the answer it is left as '?'.
   Eight rounds: duty cycle from Vc, Vc for 25 %, average of a ±14 V output, on-time at 1 kHz, the comparator rule,
   whether Vc changes the frequency, why PWM wastes so little power, and the filtered average. Low voltage only.
   Placed in Real World → Chips & Smart Machines. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Electronics · PWM Generator';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#5d6475', GRID = '#d5d9e4', TRI = BLU, VC = ORG, OUT = VIO, WIRE = '#3f4456';
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const SPEED = 36;   // px per second that the traces scroll
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, col = WIRE, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const box = (ctx, x, y, w, h, fill, stroke = DARK, r = 6, lw = 2) => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, r); ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // a word (through the translation table), shrunk to fit maxW
  const word = (ctx, s, x, y, col = SOFT, size = 15, maxW = 140, align = 'left') => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, align); };
  const data = (ctx, list, x = 704, y = 228, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));
  // dots moving along a polyline: about one dot every `gap` px, `sp` px per second
  const dots = (ctx, pts, sp, col, gap = 34, R = 3.2) => { const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    const k = Math.max(1, Math.round(L / gap));
    for (let j = 0; j < k; j++) { let s = ((now() * sp + j * L / k) % L + L) % L, i = 0; while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; }
      const f = seg[i] ? s / seg[i] : 0; dot(ctx, pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, col, R); } };

  /* ---- the scope ----
     Channel A (centre ya, ±10 V = ±ha px): the triangle, minima at x = X0 − s + kP, maxima half a period later.
     Channel B (centre yb, high/low = ∓hb): the comparator output, high while Vc is above the triangle,
     i.e. for a share a = (Vc + 10) ÷ 40 of a period each side of every triangle minimum (D = 2a).
     o.vc: control voltage drawn across channel A (null = none); o.D: duty for a PWM-only trace (no triangle);
     o.out: 'sq' draws the output, 'q' leaves it unknown; o.rails: labels for the high and low levels. */
  const shift = P => ((now() * SPEED) % P + P) % P;
  const tri = (ctx, X0, X1, ya, ha, P) => { const s = shift(P); ctx.save(); ctx.beginPath(); ctx.rect(X0, ya - ha - 10, X1 - X0, 2 * ha + 20); ctx.clip();
    ctx.strokeStyle = TRI; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath();
    for (let j = -2; X0 - s + (j - 1) * P / 2 <= X1; j++) { const x = X0 - s + j * P / 2, y = j % 2 ? ya - ha : ya + ha; j === -2 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
    ctx.stroke(); ctx.restore(); };
  const square = (ctx, X0, X1, yHi, yLo, P, a, col = OUT) => { const s = shift(P); ctx.save(); ctx.beginPath(); ctx.rect(X0, yHi - 6, X1 - X0, yLo - yHi + 12); ctx.clip();
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineJoin = 'miter'; ctx.beginPath();
    if (a <= 0.001 || a >= 0.499) { const y = a <= 0.001 ? yLo : yHi; ctx.moveTo(X0, y); ctx.lineTo(X1, y); }
    else for (let k = -1; X0 - s + k * P - a * P <= X1 + 2; k++) { const xm = X0 - s + k * P, L = xm - a * P, R = xm + a * P;
      if (k === -1) ctx.moveTo(L - P, yLo); ctx.lineTo(L, yLo); ctx.lineTo(L, yHi); ctx.lineTo(R, yHi); ctx.lineTo(R, yLo); }
    ctx.stroke(); ctx.restore(); };
  const panel = (ctx, X0, X1, yc, h) => { box(ctx, X0 - 4, yc - h - 14, X1 - X0 + 8, 2 * h + 28, '#f8f9fc', '#b9bfcf', 8, 1.5); };
  const scope = (ctx, o) => { const { X0, X1, ya, ha, yb, hb, P } = o;
    // channel A
    panel(ctx, X0, X1, ya, ha); ctx.setLineDash([4, 5]); [-10, 0, 10].forEach(u => line(ctx, X0, ya - u / 10 * ha, X1, ya - u / 10 * ha, GRID, 1.5)); ctx.setLineDash([]);
    if (o.D == null) { txt(ctx, '+10 V', X0 - 8, ya - ha + 5, SOFT, 13, 'right'); txt(ctx, '0', X0 - 8, ya + 5, SOFT, 13, 'right'); txt(ctx, '−10 V', X0 - 8, ya + ha + 5, SOFT, 13, 'right');
      tri(ctx, X0, X1, ya, ha, P); word(ctx, T('triangle'), X0 + 4, ya - ha - 20, TRI, 14, 160); }
    else { txt(ctx, o.rails[0], X0 - 8, ya - ha + 5, SOFT, 13, 'right'); txt(ctx, o.rails[1], X0 - 8, ya + ha + 5, SOFT, 13, 'right');
      square(ctx, X0, X1, ya - ha, ya + ha, P, o.D / 2); word(ctx, 'PWM', X0 + 4, ya - ha - 20, OUT, 14, 160); }
    if (o.vc != null) { const y = ya - o.vc / 10 * ha; line(ctx, X0, y, X1, y, VC, 3); txt(ctx, 'Vc', X1 + 8, y + 5, VC, 15); }
    if (o.mark != null) { const y = ya - clamp(o.mark, -10, 10) / 10 * ha; ctx.fillStyle = VC; ctx.beginPath(); ctx.moveTo(X0 + 2, y); ctx.lineTo(X0 - 12, y - 8); ctx.lineTo(X0 - 12, y + 8); ctx.closePath(); ctx.fill();
      txt(ctx, 'Vc', X0 + 8, y - 8, VC, 15); }
    if (!o.out) return;
    // channel B
    panel(ctx, X0, X1, yb, hb); word(ctx, T('output'), X0 + 4, yb - hb - 20, OUT, 14, 160);
    if (o.out === 'q') { ctx.setLineDash([6, 6]); line(ctx, X0 + 6, yb, X1 - 6, yb, GRID, 2); ctx.setLineDash([]); txt(ctx, '?', (X0 + X1) / 2, yb + 13, OUT, 36, 'center'); return; }
    const a = (o.vc + 10) / 40; square(ctx, X0, X1, yb - hb, yb + hb, P, a);
    if (o.rails) { txt(ctx, o.rails[0], X0 - 8, yb - hb + 5, SOFT, 13, 'right'); txt(ctx, o.rails[1], X0 - 8, yb + hb + 5, SOFT, 13, 'right'); }
    // thin guides: each edge of the output sits under a crossing of Vc and the triangle
    if (o.guides && a > 0.001 && a < 0.499) { const s = shift(P), yv = ya - o.vc / 10 * ha; ctx.save(); ctx.beginPath(); ctx.rect(X0, ya - ha - 10, X1 - X0, yb + hb - ya + ha + 20); ctx.clip();
      ctx.setLineDash([3, 5]); for (let k = -1; X0 - s + k * P - a * P <= X1 + 2; k++) { const xm = X0 - s + k * P; [xm - a * P, xm + a * P].forEach(x => line(ctx, x, yv, x, yb - hb, 'rgba(93,100,117,.45)', 1.2)); }
      ctx.setLineDash([]); ctx.restore(); } };
  // slider rounds: the scope on the left, the right column (x 690…935, y 200…505) for gauges
  const BIG = { X0:84, X1:640, ya:215, ha:70, yb:404, hb:52, P:185 };
  const SMALL = { X0:74, X1:476, ya:200, ha:58, yb:380, hb:44, P:134 };

  /* ---- an LED with its glow; b = brightness 0…1 ---- */
  const led = (ctx, x, y, b, R = 26) => { b = clamp(b, 0, 1);
    for (let k = 4; k >= 1; k--) circ(ctx, x, y, R + k * 11 * b + 2, 'rgba(255,92,72,' + (0.07 * b * (5 - k)).toFixed(3) + ')');
    const r = Math.round(110 + 145 * b), g = Math.round(40 + 70 * b), bl = Math.round(40 + 40 * b), body = 'rgb(' + r + ',' + g + ',' + bl + ')';
    ctx.fillStyle = body; ctx.beginPath(); ctx.arc(x, y, R, Math.PI, 0); ctx.lineTo(x + R, y + R * 0.9); ctx.lineTo(x - R, y + R * 0.9); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#7a2b2b'; ctx.lineWidth = 2; ctx.stroke();
    box(ctx, x - R - 4, y + R * 0.9, 2 * R + 8, 8, '#c0c6d4', DARK, 2, 1.5); circ(ctx, x - R * 0.35, y - R * 0.3, R * 0.22, 'rgba(255,255,255,' + (0.25 + 0.5 * b).toFixed(2) + ')');
    line(ctx, x - 9, y + R * 0.9 + 8, x - 9, y + R + 46, '#9aa1b2', 3); line(ctx, x + 9, y + R * 0.9 + 8, x + 9, y + R + 38, '#9aa1b2', 3); };

  /* ---- a round meter: needle at v on a min…max scale (sweep 270°), numbered ticks ---- */
  const dial = (ctx, x, y, R, min, max, v, nums, unit) => { circ(ctx, x, y, R, '#fff', DARK, 4); const A = f => Math.PI * 0.75 + f * Math.PI * 1.5;
    for (let k = 0; k <= 20; k++) { const a = A(k / 20), r0 = k % 5 ? R - 10 : R - 18; line(ctx, x + r0 * Math.cos(a), y + r0 * Math.sin(a), x + (R - 4) * Math.cos(a), y + (R - 4) * Math.sin(a), DARK, k % 5 ? 1.5 : 2.5); }
    nums.forEach(n => { const a = A((n - min) / (max - min)); txt(ctx, String(n).replace('-', '−'), x + (R - 32) * Math.cos(a), y + (R - 32) * Math.sin(a) + 5, SOFT, 13, 'center'); });
    txt(ctx, unit, x, y + R * 0.55, INK, 18, 'center');
    const a = A(clamp((v - min) / (max - min), 0, 1)); line(ctx, x, y, x + (R - 14) * Math.cos(a), y + (R - 14) * Math.sin(a), RED, 4); dot(ctx, x, y, INK, 6); };

  /* ---- four-option boxes that shrink (20 → 17 px) and then wrap onto two lines, so every language fits ---- */
  const optText = (ctx, s, x, y, w, col) => { ctx.save(); let n = 20;
    for (; n >= 17; n--) { ctx.font = FONT(n); if (ctx.measureText(s).width <= w) break; }
    if (n >= 17) { ctx.restore(); txt(ctx, s, x, y + 45, col, n); return; }
    const ws = s.split(' '); let best = null;
    for (n = 17; n >= 11 && !best; n--) { ctx.font = FONT(n); let pick = null;
      for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (!pick || m < pick[2]) pick = [a, b, m]; }
      if (pick && pick[2] <= w) best = [pick[0], pick[1], n]; else if (!pick && ctx.measureText(s).width <= w) best = [s, '', n]; }
    if (!best) { ctx.font = FONT(11); best = [s, '', 11]; }
    ctx.restore(); if (best[1]) { txt(ctx, best[0], x, y + 32, col, best[2]); txt(ctx, best[1], x, y + 32 + best[2] + 6, col, best[2]); } else txt(ctx, best[0], x, y + 45, col, best[2]); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, col = on ? '#fff' : INK; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 45, col, 20); optText(ctx, T(o), 572, y, 340, col); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: Vc = +5 V across the triangle; the output is left unknown. The LED glows with the duty set on the slider.
  const r1 = (ctx, v) => { scope(ctx, { ...BIG, vc:5, out:'q' }); data(ctx, ['Vc = +5 V']); led(ctx, 812, 380, v / 100); txt(ctx, 'LED', 812, 500, SOFT, 15, 'center'); };
  // R2: the triangle only; a pointer on the axis shows the control voltage set on the slider. The LED glows at the given 25 %.
  const r2 = (ctx, v) => { scope(ctx, { ...BIG, mark:v, out:'q' }); data(ctx, ['D = 25 %']); led(ctx, 812, 380, 0.25); txt(ctx, 'LED', 812, 500, SOFT, 15, 'center'); };
  // R3: D = 75 % (Vc = +5 V) with ±14 V rails; a centre-zero voltmeter follows the slider
  const r3 = (ctx, v) => { scope(ctx, { ...BIG, vc:5, out:'sq', rails:['+14 V', '−14 V'], guides:true }); data(ctx, ['D = 75 %']);
    dial(ctx, 812, 400, 84, -14, 14, v, [-14, -7, 0, 7, 14], 'V'); };
  // R4: 1 kHz, D = 30 % (Vc = −4 V); one period bracketed; an on-time ruler follows the slider
  const r4 = (ctx, v) => { scope(ctx, { ...BIG, vc:-4, out:'sq', guides:true }); data(ctx, ['f = 1 kHz', 'D = 30 %']);
    const bx = BIG.X0 + 30, by = BIG.yb + BIG.hb + 26; line(ctx, bx, by, bx + BIG.P, by, DARK, 2); line(ctx, bx, by - 7, bx, by + 7, DARK, 2); line(ctx, bx + BIG.P, by - 7, bx + BIG.P, by + 7, DARK, 2);
    txt(ctx, 'T', bx + BIG.P / 2, by - 6, DARK, 14, 'center');
    const x0 = 704, w = 216, y = 420; line(ctx, x0, y, x0 + w, y, DARK, 2.5); for (let k = 0; k <= 10; k++) line(ctx, x0 + k * w / 10, y - (k % 5 ? 5 : 10), x0 + k * w / 10, y + (k % 5 ? 5 : 10), DARK, 1.5);
    ['0', '0.5', '1 ms'].forEach((s, i) => txt(ctx, s, x0 + i * w / 2, y + 28, SOFT, 13, 'center'));
    const L = clamp(v, 0, 1) * w; if (L > 1) box(ctx, x0, y - 44, L, 20, 'rgba(123,92,255,.25)', OUT, 3, 2); };
  // R5: the comparator: Vc on the + input, the triangle on the − input; the output is unknown
  const r5 = ctx => { const t = now(), cx = 300, cy = 236;
    // triangle generator box with a small scrolling triangle
    box(ctx, 40, 252, 96, 56, '#eef3ff', TRI, 8, 2); ctx.save(); ctx.beginPath(); ctx.rect(46, 258, 84, 44); ctx.clip(); ctx.strokeStyle = TRI; ctx.lineWidth = 2.5; ctx.beginPath();
    const s = (t * 14) % 28; for (let j = -1; j < 8; j++) { const x = 46 - s + j * 14, y = j % 2 ? 264 : 296; j === -1 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); ctx.restore();
    // control voltage: a small adjustable source
    box(ctx, 40, 144, 96, 56, '#fff4e8', VC, 8, 2); line(ctx, 56, 172, 120, 172, VC, 3); txt(ctx, 'Vc', 88, 194, VC, 14, 'center');
    // the comparator symbol
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(cx - 60, cy - 70); ctx.lineTo(cx + 60, cy); ctx.lineTo(cx - 60, cy + 70); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    txt(ctx, '+', cx - 46, cy - 26, INK, 24, 'center'); txt(ctx, '−', cx - 46, cy + 42, INK, 26, 'center');
    poly(ctx, [[136, 172], [190, 172], [190, cy - 34], [cx - 60, cy - 34]], VC, 3); poly(ctx, [[136, 280], [190, 280], [190, cy + 34], [cx - 60, cy + 34]], TRI, 3);
    poly(ctx, [[cx + 60, cy], [430, cy]], OUT, 3); box(ctx, 430, cy - 26, 52, 52, '#f4f0ff', OUT, 8, 2); txt(ctx, '?', 456, cy + 12, OUT, 30, 'center');
    word(ctx, T('comparator'), cx - 20, cy + 98, INK, 15, 200, 'center'); word(ctx, T('output'), 456, cy - 36, OUT, 14, 90, 'center');
    // the same two signals on the scope, with the control line across the triangle
    scope(ctx, { X0:74, X1:476, ya:410, ha:52, P:134, vc:3 }); };
  // R6: Vc = 0 V on a 1 kHz triangle: one pulse for every triangle cycle
  const r6 = ctx => { scope(ctx, { ...SMALL, vc:0, out:'sq', guides:true }); txt(ctx, 'f = 1 kHz', 476, 126, VIO, 17, 'right'); };
  // R7: PWM at 40 % drives a switch; an LED glows and a small motor's fan turns at a speed set by the given duty
  const r7 = ctx => { const t = now(), D = 0.4;
    scope(ctx, { X0:74, X1:476, ya:172, ha:34, P:134, D, rails:['5 V', '0 V'] });
    const top = 270, mid = 390, bot = 470, xb = 70, xl = 200, xm = 380, xs = 290;
    // 12 V battery
    box(ctx, xb - 24, 330, 48, 90, '#e8ebf3', DARK, 6, 2); txt(ctx, '12 V', xb, 380, INK, 15, 'center'); txt(ctx, '+', xb, 348, RED, 16, 'center'); txt(ctx, '−', xb, 414, INK, 18, 'center');
    poly(ctx, [[xb, 330], [xb, top], [xm, top], [xm, 300]]); poly(ctx, [[xl, top], [xl, 278]]); poly(ctx, [[xl, 360], [xl, mid], [xm, mid], [xm, 360]]);
    poly(ctx, [[xs, mid], [xs, 412]]); poly(ctx, [[xs, 448], [xs, bot], [xb, bot], [xb, 420]]);
    // resistor + LED branch
    ctx.strokeStyle = WIRE; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(xl, 278); for (let k = 1; k <= 7; k++) ctx.lineTo(xl + (k % 2 ? 7 : -7), 278 + k * 3); ctx.lineTo(xl, 302); ctx.lineTo(xl, 306); ctx.stroke();
    led(ctx, xl, 322, D, 16);
    // motor with a fan, turning at a speed set by the given duty
    circ(ctx, xm, 330, 28, '#c9cfdc', DARK, 2.5); txt(ctx, 'M', xm, 337, INK, 18, 'center'); const a = t * 6 * D;
    for (let k = 0; k < 3; k++) { const b = a + k * TAU / 3; ctx.save(); ctx.translate(xm + 52, 330); ctx.rotate(b); ctx.fillStyle = 'rgba(95,168,224,.8)'; ctx.beginPath(); ctx.ellipse(0, -15, 6, 14, 0, 0, TAU); ctx.fill(); ctx.restore(); }
    line(ctx, xm + 28, 330, xm + 52, 330, DARK, 3); circ(ctx, xm + 52, 330, 4, DARK);
    // the transistor switch, its gate fed by the PWM
    box(ctx, xs - 22, 412, 44, 36, '#eef1f6', INK, 6, 2.5); poly(ctx, [[xs - 8, 418], [xs - 8, 442]], INK, 3); poly(ctx, [[xs + 2, 416], [xs + 2, 444]], INK, 2);
    poly(ctx, [[476, 172], [492, 172], [492, 430], [xs + 22, 430]], OUT, 2); word(ctx, T('switch'), xs + 30, 470, INK, 14, 120);
    // a little current flows round the loop, at a speed set by the given duty
    dots(ctx, [[xb, 330], [xb, top], [xl, top], [xl, mid], [xs, mid], [xs, bot], [xb, bot], [xb, 420]], 60 * D, '#ff9f43', 40, 3); };
  // R8: 0–12 V PWM at 25 % into an RC low-pass filter; a voltmeter on the output follows the slider
  const r8 = (ctx, v) => { scope(ctx, { ...BIG, ya:205, ha:60, D:0.25, rails:['12 V', '0 V'] }); data(ctx, ['D = 25 %']);
    const y = 410, xr = 200, xc = 380;
    txt(ctx, 'PWM', 84, y + 5, OUT, 15); poly(ctx, [[130, y], [xr - 40, y]]);
    ctx.strokeStyle = WIRE; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xr - 40, y); for (let k = 1; k <= 8; k++) ctx.lineTo(xr - 40 + k * 10, y + (k === 8 ? 0 : k % 2 ? -9 : 9)); ctx.stroke(); txt(ctx, 'R', xr, y - 18, INK, 16, 'center');
    poly(ctx, [[xr + 40, y], [732, y]]); poly(ctx, [[xc, y], [xc, y + 22]]); line(ctx, xc - 22, y + 22, xc + 22, y + 22, WIRE, 4); line(ctx, xc - 22, y + 32, xc + 22, y + 32, WIRE, 4);
    poly(ctx, [[xc, y + 32], [xc, y + 60]]); line(ctx, xc - 16, y + 60, xc + 16, y + 60, WIRE, 3); line(ctx, xc - 9, y + 66, xc + 9, y + 66, WIRE, 2.5); txt(ctx, 'C', xc + 30, y + 34, INK, 16);
    dot(ctx, xc, y, WIRE, 5); word(ctx, T('low-pass filter'), xr + 80, y - 44, INK, 15, 220, 'center');
    // charge drifts in through R to the capacitor (the same for every slider value)
    dots(ctx, [[132, y], [xc, y], [xc, y + 20]], 40, '#ff9f43', 34, 3);
    dial(ctx, 812, 410, 80, 0, 12, v, [0, 3, 6, 9, 12], 'V'); };

  /* ================= H122 · PWM generator ================= */
  G('w-chip')('H122', 'hspwm', '〰️', 'PWM Generator', 'Comparator PWM: D = (Vc + 10) ÷ 20',
    'Pulse-width modulation (<b>PWM</b>) makes an in-between level from a switch that is only ever on or off. A <b>comparator</b> compares a triangle wave with a control voltage <b>Vc</b>: its output is high while the input on its + pin is above the one on its − pin. With Vc on + and a ±10 V triangle on −, the output is high while Vc is above the triangle, so the <b>duty cycle</b> is <b>D = (Vc + 10) ÷ 20</b> (Vc = 0 V gives 50 %). The triangle alone sets the <b>frequency</b>: one pulse per cycle, with an <b>on-time of D × T</b> where T = 1 ÷ f. An output that swings between rails of ±V has an <b>average of V × (2D − 1)</b>, a 0-to-V signal averages V × D, and an RC <b>low-pass filter</b> smooths PWM into that average. The switch is either fully on (almost no voltage across it) or fully off (no current), so it wastes very little power: that is how PWM dims LEDs and sets the speed of small motors.',
    'D = (Vc + 10) ÷ 20      Vc = 20D − 10      average = V × (2D − 1) for rails ±V      T = 1 ÷ f      on-time = D × T      filtered output = average',
    'With a ±10 V triangle, D = (Vc + 10) ÷ 20 as a fraction (× 100 for %). For rails of ±14 V the average output is 14 × (2D − 1). The period is T = 1 ÷ f and the on-time is D × T.',
    'Many small microcontroller boards can send PWM out of a pin. Connect an LED with a 330 Ω resistor to a 5 V board and step the duty cycle through 25 %, 50 % and 75 %: the LED looks steadily dimmer or brighter, but filmed in slow motion on a phone it is only ever fully on or fully off.',
    [ pic('Duty cycle from Vc', 'A <b>±10 V</b> triangle wave and a control voltage <b>Vc = +5 V</b> go into a comparator to make PWM. Set the <b>duty cycle</b> D, the share of each cycle that the output is high.', 75, [0, 100, 5, 'duty cycle (%)'],
        'The triangle spends equal time at every level from −10 V to +10 V, a range of 20 V. Vc = +5 V lies 15 V above the bottom, so D = (Vc + 10) ÷ 20 = (5 + 10) ÷ 20 = 15 ÷ 20 = 0.75 = 75 %.', r1),
      pic('Control for 25 %', 'With the same <b>±10 V</b> triangle, what control voltage <b>Vc</b> gives a duty cycle of <b>25 %</b>?', -5, [-10, 10, 0.5, 'control voltage (V)'],
        'Rearrange D = (Vc + 10) ÷ 20 to Vc = 20D − 10 = 20 × 0.25 − 10 = 5 − 10 = −5 V. A negative Vc sits below the middle of the triangle, so the output is high for less than half of each cycle.', r2),
      pic('Average output', 'The comparator output swings between its rails, <b>+14 V</b> and <b>−14 V</b>. With a duty cycle of <b>75 %</b>, set the <b>average</b> output voltage.', 7, [-14, 14, 0.5, 'average output (V)'],
        'Average = 14 × D + (−14) × (1 − D) = 14 × (2D − 1) = 14 × (2 × 0.75 − 1) = 14 × 0.5 = +7 V.', r3),
      pic('On-time', 'The triangle runs at <b>1 kHz</b> and the duty cycle is <b>30 %</b>. Set the <b>on-time</b>, how long the output stays high in each cycle, in ms.', 0.3, [0, 1, 0.05, 'on-time (ms)'],
        'Period T = 1 ÷ f = 1 ÷ 1000 = 0.001 s = 1 ms. On-time = D × T = 0.3 × 1 ms = 0.3 ms, and the output is low for the other 0.7 ms.', r4),
      chp('The comparator', 'In this circuit the control voltage <b>Vc</b> goes to the comparator\'s <b>+</b> input and the triangle to its <b>−</b> input. When is the output high?', ['While the triangle is above Vc', 'While Vc is above the triangle', 'Only at the peak of the triangle', 'Whenever Vc is a positive voltage'], 2,
        'A comparator\'s output goes high whenever its + input is above its − input. Here + is Vc, so the output is high while Vc is above the triangle: at Vc = 0 V that is (0 + 10) ÷ 20 = 50 % of each cycle, even though Vc is not positive.', r5),
      chp('Frequency', 'The triangle runs at <b>1 kHz</b>. What happens to the PWM frequency if <b>Vc</b> is raised from <b>0 V</b> to <b>+4 V</b>?', ['It rises, because Vc is higher', 'It falls, as the pulses get wider', 'It doubles to 2 kHz with the voltage', 'It stays 1 kHz: the triangle sets it'], 4,
        'Each triangle cycle crosses Vc once going down and once going up, so there is one pulse per cycle: 1 kHz in, 1 kHz out. Raising Vc only widens each pulse, from (0 + 10) ÷ 20 = 50 % to (4 + 10) ÷ 20 = 70 %.', r6),
      chp('Why PWM?', 'A transistor switched by PWM <b>dims an LED</b> or <b>slows a small motor</b>. Why does this waste so little power?', ['The switch is only fully on or off', 'A resistor drops the extra voltage', 'The load cools down between pulses', 'Fast pulses make the wires lossless'], 1,
        'Power lost in the switch is V × I. Fully on with 2 A through 0.05 Ω it loses 2 × 2 × 0.05 = 0.2 W; fully off no current flows, so it loses 0 W. A resistor dropping 6 V at 2 A would waste 6 × 2 = 12 W as heat.', r7),
      pic('Filter to DC', 'A <b>0–12 V</b> PWM signal with a duty cycle of <b>25 %</b> passes through an RC <b>low-pass filter</b>. Set the steady voltage at the filter\'s output.', 3, [0, 12, 0.5, 'output voltage (V)'],
        'The capacitor smooths out the fast pulses and passes only their average: 12 × 0.25 + 0 × 0.75 = 3 V. A slower filter (a bigger R × C) leaves less ripple on the 3 V.', r8) ]);
})();
