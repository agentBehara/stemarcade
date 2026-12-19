/* ================= MATHS · games that complete the NC Math 1–4 course list ================= */
MA.choices = (ctx, list, sel, y0 = 90) => list.forEach((o, i) => { const on = sel === i; ctx.fillStyle = on ? '#3a6fd8' : '#fff'; U.rr(ctx, 150, y0 + i * 70, 660, 56, 14); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, String.fromCharCode(65 + i) + ' · ' + o, 175, y0 + 36 + i * 70, { size:18, color: on ? '#fff' : '#2b2340' }); });
const LBL = ['Choice A','Choice B','Choice C','Choice D','Choice E','Choice F'];
const graph = (ctx, xr, yr, o) => MA.frame(ctx, { x:110, y:60, w:760, h:380 }, xr, yr, o || {});
const hline = (ctx, M, y, xr, col) => { ctx.strokeStyle = col; ctx.setLineDash([6, 4]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(M.X(xr[0]), M.Y(y)); ctx.lineTo(M.X(xr[1]), M.Y(y)); ctx.stroke(); ctx.setLineDash([]); };

/* ---- motion helpers for this file's pictures (on MAMO from games-math1.js; MA is unchanged) ---- */
// a dot running round a closed polygon at a steady pace
MAMO.perim = (ctx, pts, per, col = '#7b5cff', ph = 0) => { const L = pts.map((p, i) => Math.hypot(pts[(i + 1) % pts.length][0] - p[0], pts[(i + 1) % pts.length][1] - p[1])), tot = L.reduce((a, b) => a + b, 0);
  if (MAMO.now() <= 0) return; let d = MAMO.fr(MAMO.now() / per + ph) * tot, i = 0; while (d > L[i]) { d -= L[i]; i++; } const a = pts[i], b = pts[(i + 1) % pts.length], u = d / L[i]; MAMO.blob(ctx, a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, 6, col); };
// a dot moving once along a straight segment every `per` s
MAMO.seg = (ctx, x0, y0, x1, y1, per, col = '#7b5cff', r = 6) => { const u = MAMO.fr(MAMO.now() / per); MAMO.blob(ctx, x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, r, col, MAMO.fade(u)); };

/* ---- NC Math 1 · Equations, inequalities & literal equations ---- */
MA.roundGame({
  meta:{ id:'solver', cat:'m-alg', icon:'🟰', title:'Formula Rearranger', law:'Linear Equations, Inequalities & Literal Equations',
    chapter:'NC Math 1 · Equations and Inequalities',
    learned:'Solve an equation by doing the <b>same operation to both sides</b> until the unknown stands alone. Inequalities work the same way (but flip the sign when you multiply or divide by a negative). A <b>literal equation</b> is a formula you rearrange for a different letter — engineers do this constantly.',
    formula:'a + bx = c → x = (c − a)/b      a + bx ≤ c → x ≤ (c − a)/b (b > 0)      F = 9/5·C + 32 → C = 5/9·(F − 32)',
    uses:[['Transport','Taxi and ride-share apps solve fare = base + rate × distance for any unknown.'],['Phone & data plans','Budgets are inequalities: base + cost per GB ≤ what you can afford.'],['Medicine','Nurses rearrange dose formulas (dose = weight × mg/kg) for whichever value is unknown.'],['Engineering','Every formula sheet is a set of literal equations rearranged for the quantity being designed.']] },
  hint:'Undo operations in reverse order: first add/subtract, then multiply/divide. For a literal equation, treat every other letter as a number.',
  rounds:[
    { t:'Taxi fare', m:'A taxi charges <b>$3 + $2.50 per mile</b>. Your ride cost <b>$28</b>. How many miles was it? (3 + 2.5m = 28)', ctl:{ v:{ label:'miles m', min:0, max:20, step:0.5, value:0 } }, ans:10, why:'2.5m = 25 → m = 10 miles.', ro:p => '<span class="k">Fare for your m:</span> <b>$' + (3 + 2.5 * p.v).toFixed(2) + '</b>' },
    { t:'Data plan budget', m:'A plan costs <b>$20 + $0.50 per GB</b>. Your budget is <b>$45 or less</b>. What is the <b>most</b> data you can use? (20 + 0.5g ≤ 45)', ctl:{ v:{ label:'gigabytes g', min:0, max:100, step:1, value:0 } }, ans:50, why:'0.5g ≤ 25 → g ≤ 50 GB.', ro:p => '<span class="k">Cost:</span> <b>$' + (20 + 0.5 * p.v).toFixed(2) + '</b> ' + (20 + 0.5 * p.v <= 45 ? '✅' : '❌') },
    { t:'Fever check', m:'A US thermometer reads <b>98.6 °F</b>. Rearrange F = 9/5·C + 32 for C. What is the temperature in °C?', ctl:{ v:{ label:'°C', min:30, max:45, step:0.1, value:30 } }, ans:37, tol:0.05, why:'C = 5/9 (F − 32) = 5/9 × 66.6 = 37 °C.', ro:p => '<span class="k">Back to °F:</span> ' + (9 / 5 * p.v + 32).toFixed(1) },
    { t:'Fence design', m:'A rectangular dog run uses <b>50 m</b> of fence and is <b>15 m</b> long. Rearrange P = 2L + 2W for W. How wide is it?', ctl:{ v:{ label:'width W (m)', min:0, max:25, step:0.5, value:0 } }, ans:10, why:'W = (P − 2L)/2 = (50 − 30)/2 = 10 m.', ro:p => '<span class="k">Perimeter:</span> ' + (30 + 2 * p.v) + ' m' } ]
});

/* ---- NC Math 1 · Linear forms, parallel & perpendicular slopes ---- */
MA.roundGame({
  meta:{ id:'slopes', cat:'m-geo', icon:'🛣️', title:'Road & Ramp Designer', law:'Slope, Forms of Lines, Parallel & Perpendicular',
    chapter:'NC Math 1 · Linear Functions & Coordinate Geometry',
    learned:'<b>Slope</b> = rise ÷ run. A line can be written in slope-intercept form y = mx + b or point-slope form y − y₁ = m(x − x₁). <b>Parallel</b> lines share a slope; <b>perpendicular</b> slopes multiply to −1 (negative reciprocals).',
    formula:'m = Δy/Δx      y = mx + b      y − y₁ = m(x − x₁)      parallel: m₁ = m₂      perpendicular: m₁·m₂ = −1',
    uses:[['Construction & accessibility','ADA rules require wheelchair ramps no steeper than 1 : 12.'],['Civil engineering','Roads, pipes and drains are laid at set grades; cross-streets are often perpendicular.'],['Architecture','Roof pitch and stair rise/run are slopes.'],['Computer graphics & robotics','Robots plan paths and normals with perpendicular slopes.']] },
  hint:'Slope = rise/run. Parallel → same slope. Perpendicular → flip the fraction and change the sign. Then use a known point to find b.',
  rounds:[
    { t:'Wheelchair ramp', m:'A ramp must have slope <b>1 : 12</b> and rise <b>0.5 m</b> to a doorway. How long must its horizontal run be?', ctl:{ v:{ label:'run (m)', min:0, max:12, step:0.5, value:0 } }, ans:6, why:'run = rise / slope = 0.5 × 12 = 6 m.',
      draw:(ctx, p) => { const S = 60; ctx.fillStyle = '#b9b9c9'; ctx.beginPath(); ctx.moveTo(120, 420); ctx.lineTo(120 + p.v * S, 420); ctx.lineTo(120 + p.v * S, 420 - 0.5 * S * 4); ctx.fill(); U.text(ctx, '0.5 m rise (×4 scale)', 140 + p.v * S, 360, { size:14 });
        { const u = MAMO.fr(MAMO.now() / 4), run = p.v * S, a = Math.atan2(120, Math.max(run, 1e-6)), L1 = 70, L2 = run > 20 ? Math.hypot(run, 120) : 0, d = u * (L1 + L2), w = 9;   /* a wheel rolls to the ramp and up it */
          const x = d < L1 ? 50 + d : 120 + Math.cos(a) * (d - L1), y = d < L1 ? 420 : 420 - Math.sin(a) * (d - L1), rot = d / w; if (MAMO.now() > 0) { ctx.save(); ctx.globalAlpha = MAMO.fade(u); ctx.translate(x - Math.sin(d < L1 ? 0 : a) * w, y - Math.cos(d < L1 ? 0 : a) * w);
            ctx.strokeStyle = '#2b2340'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, w, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-w * Math.cos(rot), -w * Math.sin(rot)); ctx.lineTo(w * Math.cos(rot), w * Math.sin(rot)); ctx.stroke(); ctx.restore(); } } U.text(ctx, 'slope = ' + (p.v ? (0.5 / p.v).toFixed(3) : '∞') + ' (need 0.083)', 480, 470, { align:'center', size:16 }); } },
    { t:'Parallel service road', m:'The highway follows <b>y = 2x + 1</b>. A service road must be <b>parallel</b> and pass through the depot at <b>(3, 4)</b>. What is its y-intercept b?', ctl:{ v:{ label:'y-intercept b', min:-10, max:10, step:0.5, value:0 } }, ans:-2, why:'Same slope 2: 4 = 2·3 + b → b = −2. Road: y = 2x − 2.',
      draw:(ctx, p) => { const M = graph(ctx, [-2, 8], [-6, 14], { xl:'x (km)', yl:'y (km)' }); MA.curve(ctx, M, x => 2 * x + 1, [-2, 8], '#5b6378', 4); MA.curve(ctx, M, x => 2 * x + p.v, [-2, 8], '#3a6fd8', 3); MAMO.trace(ctx, M, x => 2 * x + 1, [-2, 8], { per:5, col:'#5b6378', yr:[-6, 14] }); MAMO.trace(ctx, M, x => 2 * x + p.v, [-2, 8], { per:5, ph:0.5, col:'#3a6fd8', yr:[-6, 14] }); MA.dot(ctx, M.X(3), M.Y(4), 9, '#e2463c'); } },
    { t:'Perpendicular drain pipe', m:'A sloped roof gutter has slope <b>3/4</b>. A drain pipe must meet it at a <b>right angle</b>. What is the pipe\'s slope?', ctl:{ v:{ label:'slope m', min:-3, max:3, step:0.01, value:0 } }, ans:-4 / 3, tol:0.01, why:'Negative reciprocal of 3/4 is −4/3 ≈ −1.33; check (3/4)(−4/3) = −1.',
      draw:(ctx, p) => { const M = graph(ctx, [-5, 5], [-5, 5]); MA.curve(ctx, M, x => 0.75 * x, [-5, 5], '#5b6378', 4); MA.curve(ctx, M, x => p.v * x, [-5, 5], '#3a6fd8', 3); MAMO.trace(ctx, M, x => 0.75 * x, [-5, 5], { per:5, col:'#5b6378', yr:[-5, 5] }); MAMO.trace(ctx, M, x => p.v * x, [-5, 5], { per:5, ph:0.5, col:'#3a6fd8', yr:[-5, 5] }); } },
    { t:'Delivery-cost line', m:'A battery\'s charge line passes through <b>(2 h, 5 units)</b> and falls with slope <b>−3</b> per hour. Using point-slope form, what is the line\'s <b>y-intercept</b> (the starting charge)?', ctl:{ v:{ label:'y-intercept', min:-5, max:20, step:0.5, value:0 } }, ans:11, why:'y − 5 = −3(x − 2) → y = −3x + 11.',
      draw:(ctx, p) => { const M = graph(ctx, [-1, 5], [-5, 15]); MA.curve(ctx, M, x => -3 * x + p.v, [-1, 5], '#3a6fd8', 3); MAMO.trace(ctx, M, x => -3 * x + p.v, [-1, 5], { per:5, col:'#3a6fd8', yr:[-5, 15] }); MA.dot(ctx, M.X(2), M.Y(5), 9, '#e2463c'); } } ]
});

/* ---- NC Math 1 & 2 · Quadratic equations ---- */
MA.roundGame({
  meta:{ id:'quadsolve', cat:'m-func', icon:'⛲', title:'Quadratic Launch Pad', law:'Factoring, Vertex Form, Quadratic Formula & Complex Roots',
    chapter:'NC Math 1–2 · Quadratic Functions and Equations',
    learned:'Quadratics can be solved by <b>factoring</b>, by <b>completing the square</b> (vertex form a(x − h)² + k shows the maximum or minimum), or with the <b>quadratic formula</b>. When the discriminant b² − 4ac is negative, the roots are <b>complex</b> (a ± bi) — engineers read this as "the system oscillates".',
    formula:'ax² + bx + c = 0 → x = (−b ± √(b² − 4ac)) / 2a      y = a(x − h)² + k, vertex (h, k)      i² = −1',
    uses:[['Sports & space','Projectile heights h(t) = −4.9t² + vt + h₀ predict when a ball, rocket or flare lands.'],['Architecture & landscaping','Garden and room sizes with a fixed area lead to quadratic equations.'],['Electronics','Complex roots of a circuit\'s quadratic mean it rings (oscillates) — used to design filters and radios.'],['Business','Profit = price × quantity often forms a parabola; its vertex is the best price.']] },
  hint:'Factor when the numbers are nice; otherwise use x = (−b ± √(b² − 4ac))/2a. Vertex x = −b/2a. If b² − 4ac < 0 the roots are −b/2a ± (√(4ac − b²)/2a)·i.',
  rounds:[
    { t:'Garden plot', m:'A rectangular garden is <b>5 m longer than it is wide</b> and has area <b>84 m²</b>: x(x + 5) = 84. Factor x² + 5x − 84 = 0 to find the width.', ctl:{ v:{ label:'width x (m)', min:0, max:20, step:1, value:0 } }, ans:7, why:'x² + 5x − 84 = (x + 12)(x − 7) = 0 → x = 7 m (−12 makes no sense for a length).',
      draw:(ctx, p) => { const M = graph(ctx, [-14, 10], [-100, 60], { xl:'x', yl:'x² + 5x − 84' }); MA.curve(ctx, M, x => x * x + 5 * x - 84, [-14, 10], '#3a6fd8', 4); MAMO.trace(ctx, M, x => x * x + 5 * x - 84, [-14, 10], { per:6, yr:[-100, 60] }); hline(ctx, M, 0, [-14, 10], '#5b6378'); MA.dot(ctx, M.X(p.v), M.Y(p.v * p.v + 5 * p.v - 84), 9, '#e3772c'); } },
    { t:'Fountain jet', m:'A fountain\'s jet follows <b>h = −2x² + 12x − 10</b>. Complete the square to vertex form. What is the <b>maximum height</b>?', ctl:{ v:{ label:'max height (m)', min:0, max:20, step:0.5, value:0 } }, ans:8, why:'−2(x² − 6x) − 10 = −2(x − 3)² + 18 − 10 = −2(x − 3)² + 8 → peak 8 m at x = 3.',
      draw:(ctx, p) => { const M = graph(ctx, [0, 6], [-2, 12], { xl:'x (m)', yl:'h (m)' }); MA.curve(ctx, M, x => -2 * x * x + 12 * x - 10, [0, 6], '#3a6fd8', 4); for (let i = 0; i < 5; i++) MAMO.trace(ctx, M, x => -2 * x * x + 12 * x - 10, [1, 5], { per:2.5, ph:i / 5, col:'#3a9ad8', r:4 });   /* water drops ride the jet */
          hline(ctx, M, p.v, [0, 6], '#e3772c'); } },
    { t:'Rescue flare', m:'A flare is fired from a 2 m deck: <b>h = −4.9t² + 20t + 2</b>. Use the quadratic formula: when does it hit the water?', ctl:{ v:{ label:'time t (s)', min:0, max:6, step:0.01, value:0 } }, ans:(20 + Math.sqrt(400 + 39.2)) / 9.8, tol:0.02, why:'t = (−20 − √(400 + 39.2))/(−9.8) = (20 + 20.96)/9.8 = 4.18 s (the other root is negative).',
      draw:(ctx, p) => { const M = graph(ctx, [0, 5], [-5, 25], { xl:'t (s)', yl:'h (m)' }); MA.curve(ctx, M, t => -4.9 * t * t + 20 * t + 2, [0, 5], '#3a6fd8', 4); MAMO.trace(ctx, M, t => -4.9 * t * t + 20 * t + 2, [0, 5], { per:5, col:'#e2463c', yr:[-5, 25] }); hline(ctx, M, 0, [0, 5], '#1f7fc1'); MA.dot(ctx, M.X(p.v), M.Y(-4.9 * p.v * p.v + 20 * p.v + 2), 9, '#e3772c'); } },
    { t:'Ringing circuit', m:'A circuit\'s behaviour is set by <b>x² + 2x + 5 = 0</b>. The discriminant is negative, so the roots are complex: x = −1 ± <b>?</b>i. What is the imaginary part?', ctl:{ v:{ label:'imaginary part', min:0, max:5, step:0.5, value:0 } }, ans:2, why:'x = (−2 ± √(4 − 20))/2 = (−2 ± √−16)/2 = −1 ± 2i. Complex roots → the current oscillates.',
      draw:(ctx, p) => { const M = graph(ctx, [-4, 2], [0, 12], { xl:'x', yl:'x² + 2x + 5' }); MA.curve(ctx, M, x => x * x + 2 * x + 5, [-4, 2], '#3a6fd8', 4); MAMO.trace(ctx, M, x => x * x + 2 * x + 5, [-4, 2], { per:5, yr:[0, 12] }); U.text(ctx, 'never touches 0 → no real roots', 480, 120, { align:'center', size:16, color:'#c0392b' }); } } ]
});

/* ---- NC Math 2 · Congruence & right-triangle trigonometry ---- */
MA.roundGame({
  meta:{ id:'congruence', cat:'m-geo', icon:'🏗️', title:'Truss Inspector', law:'Triangle Congruence, Special Right Triangles & SOH-CAH-TOA',
    chapter:'NC Math 2 · Congruence, Proof & Right Triangle Trigonometry',
    learned:'Two triangles are <b>congruent</b> if they match by <b>SSS, SAS, ASA, AAS</b> or (for right triangles) <b>HL</b>. SSA is not enough. <b>SOH-CAH-TOA</b> solves right triangles, and the special triangles 45-45-90 (1 : 1 : √2) and 30-60-90 (1 : √3 : 2) give exact answers.',
    formula:'sin = opp/hyp · cos = adj/hyp · tan = opp/adj      45-45-90: x, x, x√2      30-60-90: x, x√3, 2x',
    uses:[['Construction','Roof trusses and bridges are built from congruent triangles so every one carries the same load.'],['Manufacturing','Quality inspectors check parts are congruent to the design within tolerance.'],['Surveying & firefighting','Ladder heights, ramp angles and slopes use SOH-CAH-TOA.'],['Architecture & tiling','Diagonals of square tiles and hex bolts use the special right triangles.']] },
  hint:'Count what you know: three sides (SSS), two sides and the angle BETWEEN them (SAS), two angles and a side (ASA/AAS), or hypotenuse + leg in a right triangle (HL). Two sides and a non-included angle (SSA) is not enough.',
  controls:[{ id:'o', label:'Criterion', options:['SSS','SAS','ASA','AAS','HL','Not enough (SSA)'], value:0 }, { id:'v', label:'answer', min:0, max:20, step:0.01, value:0, dec:2 }],
  btn:'🔍 Inspect',
  rounds:[
    { t:'Bridge truss panels', m:'Two truss triangles have all <b>three sides</b> measured equal: 3 m, 4 m, 5 m. Which criterion proves they are congruent?', ctl:{ o:{ value:5 } }, ok:p => p.o === 0, why:'SSS: three pairs of equal sides.', ro:p => '<b>Chosen:</b> ' + ['SSS','SAS','ASA','AAS','HL','SSA'][p.o] },
    { t:'Roof gables', m:'Two gables have two equal rafters <b>and the angle between them</b> (the peak angle) equal. Which criterion?', ctl:{ o:{ value:5 } }, ok:p => p.o === 1, why:'SAS: two sides and the included angle.', ro:p => '<b>Chosen:</b> ' + ['SSS','SAS','ASA','AAS','HL','SSA'][p.o] },
    { t:'Crane braces — trap!', m:'Two braces share two equal sides and an equal angle that is <b>not</b> between those sides. Can the inspector sign them off as congruent?', ctl:{ o:{ value:0 } }, ok:p => p.o === 5, why:'SSA (side-side-angle) can make two different triangles — the ambiguous case. Not enough!', ro:p => '<b>Chosen:</b> ' + ['SSS','SAS','ASA','AAS','HL','SSA'][p.o] },
    { t:'Ladder brackets', m:'Two right-angled brackets have equal <b>hypotenuses</b> and one equal <b>leg</b>. Which criterion?', ctl:{ o:{ value:0 } }, ok:p => p.o === 4, why:'HL: hypotenuse-leg works for right triangles only.', ro:p => '<b>Chosen:</b> ' + ['SSS','SAS','ASA','AAS','HL','SSA'][p.o] },
    { t:'Fire ladder', m:'A <b>10 m</b> ladder leans at <b>60°</b> to the ground. How high up the wall does it reach? (SOH-CAH-TOA)', ctl:{ v:{ label:'height (m)', min:0, max:10, step:0.01, value:0 } }, ans:10 * Math.sin(Math.PI / 3), tol:0.02, why:'height = 10 sin 60° = 10 × √3/2 = 8.66 m (a 30-60-90 triangle).', ro:p => '<span class="k">Height:</span> <b>' + p.v + ' m</b>',
      draw:(ctx, p) => { ctx.fillStyle = '#c9b49a'; ctx.fillRect(600, 60, 40, 380); ctx.strokeStyle = '#e3772c'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(600 - 180, 440); ctx.lineTo(600, 440 - 311); ctx.stroke(); U.text(ctx, '60°', 450, 430, { size:16 }); U.text(ctx, '10 m', 480, 300, { size:16 }); MAMO.seg(ctx, 420, 440, 600, 129, 4, '#3a6fd8', 7); } },   /* a firefighter climbs the ladder */
    { t:'Floor tile diagonal', m:'A square floor tile has <b>sides of 4 cm</b>. How long is its diagonal? (45-45-90 triangle)', ctl:{ v:{ label:'diagonal (cm)', min:0, max:10, step:0.01, value:0 } }, ans:4 * Math.SQRT2, tol:0.02, why:'45-45-90: diagonal = side × √2 = 4√2 = 5.66 cm.', ro:p => '<span class="k">Diagonal:</span> <b>' + p.v + ' cm</b>',
      draw:(ctx) => { ctx.fillStyle = '#d4e3ff'; ctx.fillRect(330, 120, 300, 300); ctx.strokeStyle = '#3a6fd8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(330, 420); ctx.lineTo(630, 120); ctx.stroke(); U.text(ctx, '4 cm', 480, 450, { align:'center', size:16 }); MAMO.seg(ctx, 330, 420, 630, 120, 3.5, '#e3772c'); } } ].map(r => Object.assign({ draw:(ctx, p) => { const tri = (x, c) => { ctx.strokeStyle = c; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, 420); ctx.lineTo(x + 240, 420); ctx.lineTo(x + 60, 200); ctx.closePath(); ctx.stroke(); }; tri(150, '#3a6fd8'); tri(560, '#e3772c'); U.text(ctx, '≅ ?', 470, 330, { align:'center', size:30 });
      [150, 560].forEach(x => MAMO.perim(ctx, [[x, 420], [x + 240, 420], [x + 60, 200]], 6, '#7b5cff')); } }, r))   /* a checker walks round both triangles side by side */
});

/* ---- NC Math 2 & 4 · Function transformations ---- */
(() => {
  const PAR = ['x²','√x','|x|','1/x','2ˣ'], F = [x => x * x, x => x >= 0 ? Math.sqrt(x) : NaN, Math.abs, x => Math.abs(x) < 1e-6 ? NaN : 1 / x, x => Math.pow(2, x)];
  const g = (p, x) => p.a * F[p.f](x - p.h) + p.k;
  const T = [ { t:'Drone altitude profile', f:0, a:1, h:2, k:1, m:'Match the drone\'s flight path: shift the parabola <b>right 2</b> and <b>up 1</b>.' },
              { t:'Roof ridge (absolute value)', f:2, a:-1, h:-1, k:3, m:'A gable roof is an upside-down |x| with its peak at <b>(−1, 3)</b>. Build it.' },
              { t:'Water flow sensor (square root)', f:1, a:2, h:1, k:0, m:'A flow sensor reads <b>2√(x − 1)</b>: stretch by 2 and shift right 1.' },
              { t:'Lens brightness (rational)', f:3, a:1, h:3, k:2, m:'Light intensity behaves like <b>1/(x − 3) + 2</b>. Put the asymptotes at x = 3 and y = 2.' },
              { t:'Savings vs debt (exponential)', f:4, a:1, h:-1, k:-4, m:'A balance follows <b>2^(x + 1) − 4</b>. Shift left 1 and down 4.' } ];
  MA.roundGame({
    meta:{ id:'transform', cat:'m-func', icon:'🔧', title:'Graph Shifter', law:'Parent Functions & Transformations',
      chapter:'NC Math 2 & 4 · Transformations, Parent Functions and Modeling',
      learned:'Every graph y = a·f(x − h) + k is a <b>parent function</b> (x², √x, |x|, 1/x, 2ˣ…) moved: <b>h</b> shifts right, <b>k</b> shifts up, <b>a</b> stretches (and flips if negative). Rational parents have <b>asymptotes</b> that move with h and k. Spotting the parent lets you model any data shape.',
      formula:'y = a·f(x − h) + k      h → right, k → up, |a| > 1 stretch, a < 0 reflect      1/(x − h) + k: asymptotes x = h, y = k',
      uses:[['Engineering & science','Fitting a shifted parent function is the first step of modelling sensor data.'],['Animation & games','Characters\' jumps and camera moves are transformed parabolas and curves.'],['Architecture','Arches and roof lines are transformed parabolas and absolute-value shapes.'],['Finance','Shifted exponentials model savings with an initial debt or fee.']] },
    hint:'Find the parent shape first. Then where did the "anchor" point go? x² and |x| anchor at their vertex, √x at its start point, 1/x at the asymptote crossing, 2ˣ at (0, 1) with the asymptote y = 0.',
    controls:[{ id:'f', label:'Parent function', options:PAR, value:0 }, { id:'a', label:'stretch a', min:-3, max:3, step:0.5, value:1 }, { id:'h', label:'shift right h', min:-5, max:5, step:1, value:0 }, { id:'k', label:'shift up k', min:-5, max:5, step:1, value:0 }],
    btn:'🔧 Match graph',
    rounds:T.map(r => ({ t:r.t, m:r.m, ctl:{ f:{ value:0 }, a:{ value:1 }, h:{ value:0 }, k:{ value:0 } }, ok:p => p.f === r.f && p.a === r.a && p.h === r.h && p.k === r.k, why:'y = ' + r.a + '·' + PAR[r.f] + ' shifted (' + r.h + ', ' + r.k + ').',
      miss:p => p.f !== r.f ? 'Wrong parent shape' : 'Shape right — check a, h and k', ro:p => '<span class="k">Your function:</span> y = ' + p.a + '·f(x − ' + p.h + ') + ' + p.k + ', f = ' + PAR[p.f],
      draw:(ctx, p) => { const M = graph(ctx, [-6, 6], [-8, 10]); ctx.save(); ctx.beginPath(); ctx.rect(110, 60, 760, 380); ctx.clip();
        const plot = (pp, col, w, dash) => { if (pp.f === 3) { MA.curve(ctx, M, x => g(pp, x), [-6, pp.h - 0.02], col, w, dash); MA.curve(ctx, M, x => g(pp, x), [pp.h + 0.02, 6], col, w, dash); } else MA.curve(ctx, M, x => g(pp, x), [-6, 6], col, w, dash); };
        plot({ f:r.f, a:r.a, h:r.h, k:r.k }, 'rgba(47,143,107,.35)', 10); plot(p, '#3a6fd8', 3); MAMO.trace(ctx, M, x => g(p, x), [-6, 6], { per:6, col:'#3a6fd8', yr:[-8, 10] }); ctx.restore(); U.text(ctx, 'green = target · blue = yours', 120, 40, { size:14 }); } }))
  });
})();

/* ---- NC Math 2 & 3 · Composition, inverses, radical & rational equations, inverse variation ---- */
MA.roundGame({
  meta:{ id:'inverse', cat:'m-func', icon:'🔄', title:'Unit Converter Lab', law:'Composition, Inverses, Radical & Inverse-Variation Equations',
    chapter:'NC Math 2 & 3 · Functions and Their Inverses · Square Root & Inverse Variation',
    learned:'<b>Composition</b> g(f(x)) chains two machines. An <b>inverse</b> f⁻¹ undoes f. <b>Inverse variation</b> y = k/x means doubling x halves y. Squaring both sides of a <b>radical equation</b> can create <b>extraneous</b> solutions — always check. <b>Rational equations</b> model rates working together.',
    formula:'(g∘f)(x) = g(f(x))      f(f⁻¹(x)) = x      y = k/x (PV = constant)      1/t = 1/t₁ + 1/t₂',
    uses:[['Science & engineering','Unit conversions chain functions; sensors need inverse functions to turn readings back into quantities.'],['Medicine & diving','Boyle\'s law (P = k/V) explains lung pressure, syringes and scuba tanks.'],['Construction & plumbing','Two pumps or two workers sharing a job: 1/t = 1/t₁ + 1/t₂.'],['Physics & safety','Radical equations (v = √(2gh)) give impact speeds — extraneous answers must be rejected.']] },
  hint:'Composition: work inside-out. Inverse: swap input and output, then solve. Inverse variation: k = x·y stays constant. Radical equations: square both sides, then CHECK each answer.',
  rounds:[
    { t:'Road-trip converter', m:'f(x) = 1.6x converts miles to km; g(x) = 1000x converts km to metres. What is <b>g(f(5))</b>?', ctl:{ v:{ label:'g(f(5)) in metres', min:0, max:20000, step:100, value:0 } }, ans:8000, why:'f(5) = 8 km, g(8) = 8000 m.' },
    { t:'Oven display', m:'An oven converts °F to °C with C(F) = 5/9(F − 32). Use the <b>inverse</b> to find which °F gives <b>100 °C</b>.', ctl:{ v:{ label:'°F', min:0, max:400, step:1, value:0 } }, ans:212, why:'F = 9/5·C + 32 = 180 + 32 = 212 °F.' },
    { t:'Scuba tank (Boyle\'s law)', m:'Gas pressure varies inversely with volume: <b>P = k/V</b>. At 3 L the pressure is 200 kPa. What is it at <b>5 L</b>?', ctl:{ v:{ label:'pressure (kPa)', min:0, max:400, step:5, value:0 } }, ans:120, why:'k = 200 × 3 = 600 → P = 600/5 = 120 kPa.',
      draw:(ctx, p) => { const M = graph(ctx, [1, 10], [0, 600], { xl:'V (L)', yl:'P (kPa)' }); MA.curve(ctx, M, v => 600 / v, [1, 10], '#3a6fd8', 4); MAMO.trace(ctx, M, v => 600 / v, [1, 10], { per:6, yr:[0, 600] }); MA.dot(ctx, M.X(5), M.Y(p.v), 9, '#e3772c'); } },
    { t:'Safety-rail equation (extraneous root)', m:'Solve <b>√(x + 7) = x − 5</b>. Squaring gives two candidates — one is extraneous. Which x really works?', ctl:{ v:{ label:'x', min:0, max:15, step:1, value:0 } }, ans:9, why:'x + 7 = x² − 10x + 25 → x² − 11x + 18 = 0 → x = 9 or 2. Check: √16 = 4 = 9 − 5 ✓; √9 = 3 ≠ 2 − 5 ✗ (extraneous).' },
    { t:'Two pumps', m:'Pump A empties a flooded basement in <b>6 h</b>, pump B in <b>3 h</b>. Working together, how long? (1/t = 1/6 + 1/3)', ctl:{ v:{ label:'time together (h)', min:0, max:6, step:0.25, value:0 } }, ans:2, why:'1/t = 1/6 + 2/6 = 1/2 → t = 2 h.' } ]
});

/* ---- NC Math 3 · Polynomial functions ---- */
(() => {
  const P = x => (x + 2) * (x - 1) * (x - 4);
  MA.roundGame({
    meta:{ id:'polynomial', cat:'m-func', icon:'🎢', title:'Roller-Coaster Builder', law:'Polynomial Roots, Remainder & Factor Theorems, End Behaviour',
      chapter:'NC Math 3 · Polynomial Functions',
      learned:'A polynomial\'s <b>roots</b> are where it crosses the axis; in factored form you can read them off. The <b>remainder theorem</b>: dividing P(x) by (x − a) leaves P(a). The <b>factor theorem</b>: (x − a) is a factor exactly when P(a) = 0. The leading term decides <b>end behaviour</b>.',
      formula:'P(x) = a(x − r₁)(x − r₂)…      remainder of P(x) ÷ (x − a) = P(a)      P(a) = 0 ⇔ (x − a) is a factor      even degree & a < 0 → both ends down',
      uses:[['Theme parks','Roller-coaster track profiles are designed as polynomial curves that join smoothly.'],['Automotive & aerospace','Car bodies and wings are shaped with polynomial (spline) curves.'],['Electronics','Filters and control systems are designed by placing polynomial roots.'],['Packaging','Box volume V = x(L − 2x)(W − 2x) is a cubic used to size containers.']] },
    hint:'Roots: set each factor to zero. Remainder theorem: just evaluate P(a). End behaviour: look only at the highest-power term.',
    controls:[{ id:'o', label:'End behaviour', options:['↑ both ends up','↓ both ends down','↙ down left, ↗ up right','↖ up left, ↘ down right'], value:0 }, { id:'v', label:'answer', min:-10, max:10, step:1, value:0 }],
    rounds:[
      { t:'Track design', m:'The track height is <b>P(x) = (x + 2)(x − 1)(x − 4)</b>. Where does the track cross ground level the <b>furthest right</b>?', ctl:{ v:{ label:'root x', min:-5, max:6, step:1, value:0 } }, ans:4, why:'Roots −2, 1, 4. The furthest right is x = 4.',
        draw:(ctx, p) => { const M = graph(ctx, [-3, 5], [-30, 30]); MA.curve(ctx, M, P, [-3, 5], '#3a6fd8', 4); MAMO.trace(ctx, M, P, [-3, 5], { per:6, yr:[-30, 30] }); hline(ctx, M, 0, [-3, 5], '#5b6378'); MA.dot(ctx, M.X(p.v), M.Y(U.clamp(P(p.v), -30, 30)), 9, '#e3772c'); } },
      { t:'Quick check (remainder theorem)', m:'Find the remainder when <b>x³ − 3x² + 2x + 5</b> is divided by <b>(x − 2)</b> — without long division.', ctl:{ v:{ label:'remainder', min:-10, max:20, step:1, value:0 } }, ans:5, why:'P(2) = 8 − 12 + 4 + 5 = 5.' },
      { t:'Valley-shaped track', m:'A track section is <b>P(x) = −2x⁴ + 3x² + 1</b>. Which way do the ends go?', ctl:{ o:{ value:0 } }, ok:p => p.o === 1, why:'Leading term −2x⁴: even power, negative → both ends go down.',
        draw:(ctx, p) => { const M = graph(ctx, [-2, 2], [-8, 4]); MA.curve(ctx, M, x => -2 * x ** 4 + 3 * x * x + 1, [-2, 2], '#3a6fd8', 4); MAMO.trace(ctx, M, x => -2 * x ** 4 + 3 * x * x + 1, [-2, 2], { per:6, yr:[-8, 4] }); } },
      { t:'Factor finder', m:'For which <b>k</b> is (x − 1) a factor of <b>x³ + kx − 4</b>? (Factor theorem: P(1) = 0.)', ctl:{ v:{ label:'k', min:-10, max:10, step:1, value:0 } }, ans:3, why:'P(1) = 1 + k − 4 = 0 → k = 3.' } ]
  });
})();

/* ---- NC Math 3 & 4 · Logarithm properties ---- */
MA.roundGame({
  meta:{ id:'logrules', cat:'m-func', icon:'🪵', title:'Log Lab', law:'Properties of Logarithms & Exponential Equations',
    chapter:'NC Math 3 & 4 · Exponential and Logarithmic Functions',
    learned:'Logarithms turn multiplication into addition: log(ab) = log a + log b, log(a/b) = log a − log b, log(aⁿ) = n·log a. To solve bˣ = c take logs: x = log c / log b. Log equations can have extraneous answers (you can\'t take the log of a negative).',
    formula:'log_b(xy) = log_b x + log_b y      log_b(x/y) = log_b x − log_b y      log_b(xⁿ) = n log_b x      bˣ = c ⇔ x = log_b c',
    uses:[['Earth science','Each step of the Richter scale is ×10 in wave amplitude (≈ ×32 in energy).'],['Sound & electronics','Decibels add when signal powers multiply.'],['Chemistry & medicine','pH and drug half-life calculations use logarithms.'],['Computing','Search algorithms and data storage grow like log₂ n — why searching a billion items takes ~30 steps.']] },
  hint:'Break numbers into powers of the base: 8 = 2³, 16 = 2⁴. Product → add logs; quotient → subtract; power → multiply.',
  rounds:[
    { t:'Data packets', m:'A router doubles capacity each upgrade. Compute <b>log₂(8 · 16)</b>.', ctl:{ v:{ label:'value', min:0, max:20, step:1, value:0 } }, ans:7, why:'log₂ 8 + log₂ 16 = 3 + 4 = 7.' },
    { t:'Sound engineer', m:'Simplify <b>log(1000) − log(10)</b> (base 10).', ctl:{ v:{ label:'value', min:0, max:10, step:1, value:0 } }, ans:2, why:'log(1000/10) = log 100 = 2.' },
    { t:'Bacteria triple', m:'A culture triples every hour. When does it reach <b>81×</b> its start? Solve <b>3ˣ = 81</b>.', ctl:{ v:{ label:'x (hours)', min:0, max:10, step:1, value:0 } }, ans:4, why:'81 = 3⁴, so x = 4 (or x = log 81 / log 3).' },
    { t:'Earthquake comparison', m:'A magnitude <b>7</b> quake vs a magnitude <b>5</b>: how many times larger is the <b>wave amplitude</b>? (Richter is log₁₀ of amplitude.)', ctl:{ v:{ label:'times larger', min:0, max:1000, step:10, value:0 } }, ans:100, why:'Difference 2 on a log₁₀ scale → 10² = 100× the amplitude.' },
    { t:'Sensor equation (extraneous)', m:'Solve <b>log₂ x + log₂(x − 2) = 3</b>.', ctl:{ v:{ label:'x', min:-5, max:10, step:1, value:0 } }, ans:4, why:'log₂(x(x − 2)) = 3 → x² − 2x − 8 = 0 → x = 4 or −2. log of a negative is undefined, so x = 4.' } ]
});

/* ---- NC Math 3 · Circles & geometric modelling ---- */
MA.roundGame({
  meta:{ id:'circles', cat:'m-geo', icon:'⭕', title:'Circle Workshop', law:'Circle Equations, Arcs, Chords, Tangents, Surface Area & Volume',
    chapter:'NC Math 3 · Circles and Geometric Modeling',
    learned:'A circle with centre (h, k) and radius r is (x − h)² + (y − k)² = r². Arc length = rθ (θ in radians) and a <b>chord</b> at distance d from the centre has length 2√(r² − d²). A <b>tangent</b> meets the radius at 90°, so tangent length = √(d² − r²). Spheres: A = 4πr², V = 4/3·πr³.',
    formula:'(x − h)² + (y − k)² = r²      s = rθ      chord = 2√(r² − d²)      tangent = √(d² − r²)      sphere A = 4πr², V = 4/3πr³',
    uses:[['Irrigation & landscaping','Sprinkler coverage zones are circles; engineers overlap them to avoid dry spots.'],['Road design','Roundabouts and curved roads are laid out with arc lengths and radii.'],['Engineering','Pipes, gears and wheels use chord and tangent measurements.'],['Storage','Spherical and cylindrical tanks are sized with surface area (cost of steel) and volume (capacity).']] },
  hint:'Complete the squares to read the centre and radius. Arc: convert degrees to radians first. Chord and tangent: draw the radius and use Pythagoras.',
  rounds:[
    { t:'Sprinkler zone', m:'A sprinkler covers <b>x² − 6x + y² − 4y − 12 = 0</b>. Complete the squares: what is the spray radius?', ctl:{ v:{ label:'radius (m)', min:0, max:10, step:1, value:0 } }, ans:5, why:'(x − 3)² + (y − 2)² = 12 + 9 + 4 = 25 → r = 5 m, centre (3, 2).',
      draw:(ctx, p) => { const M = MA.frame(ctx, { x:280, y:50, w:400, h:400 }, [-4, 10], [-5, 9], { nx:7, ny:7 }); ctx.fillStyle = 'rgba(58,111,216,.2)'; ctx.beginPath(); ctx.arc(M.X(3), M.Y(2), p.v * 400 / 14, 0, 7); ctx.fill(); MA.dot(ctx, M.X(3), M.Y(2), 7, '#2b2340');
        { const a = MAMO.now() * 1.6, R = p.v * 400 / 14, cx = M.X(3), cy = M.Y(2); ctx.strokeStyle = '#2b2340'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 15 * Math.cos(a), cy + 15 * Math.sin(a)); ctx.stroke();   /* the head turns */
          if (R > 18) for (let i = 0; i < 4; i++) { const q = MAMO.fr(MAMO.now() / 1.2 + i / 4), b = a - q * 0.8; MAMO.blob(ctx, cx + (15 + q * (R - 15)) * Math.cos(b), cy + (15 + q * (R - 15)) * Math.sin(b), 3, '#3a6fd8', MAMO.fade(q)); } } } },
    { t:'Roundabout arc', m:'A roundabout has radius <b>10 m</b>. A car drives <b>72°</b> around it. How far does it travel?', ctl:{ v:{ label:'arc length (m)', min:0, max:40, step:0.01, value:0 } }, ans:10 * 72 * Math.PI / 180, tol:0.02, why:'72° = 0.4π rad → s = 10 × 0.4π = 12.57 m.' },
    { t:'Pipe water line', m:'Water fills a <b>13 cm</b>-radius pipe so its surface is <b>5 cm</b> below the centre. How wide is the water surface (the chord)?', ctl:{ v:{ label:'chord (cm)', min:0, max:26, step:1, value:0 } }, ans:24, why:'2√(13² − 5²) = 2√144 = 24 cm.' },
    { t:'Belt to a pulley', m:'A drive belt leaves a point <b>10 cm</b> from a pulley\'s centre and touches the <b>6 cm</b>-radius pulley tangentially. How long is that straight belt section?', ctl:{ v:{ label:'tangent length (cm)', min:0, max:12, step:1, value:0 } }, ans:8, why:'Radius ⟂ tangent: √(10² − 6²) = 8 cm.' },
    { t:'Spherical water tank', m:'A spherical tank has radius <b>3 m</b>. How many m² of steel cover its surface?', ctl:{ v:{ label:'surface area (m²)', min:0, max:200, step:0.1, value:0 } }, ans:36 * Math.PI, tol:0.1, why:'A = 4πr² = 36π ≈ 113.1 m² (and it holds V = 4/3π·27 ≈ 113.1 m³).' } ]
});

/* ---- NC Math 2 · Probability with sample spaces & two-way tables ---- */
(() => {
  const T = [[45, 15], [30, 110]]; // rows: flu yes/no · cols: vaccinated / not vaccinated  → wait: [[flu&vacc, flu&not],[noflu&vacc, noflu&not]]
  const tbl = ctx => { const rows = ['Flu', 'No flu', 'Total'], cols = ['Vaccinated', 'Not vaccinated', 'Total'], v = [[15, 45], [135, 5]], all = [[15, 45, 60], [135, 5, 140], [150, 50, 200]];
    cols.forEach((c, j) => U.text(ctx, c, 400 + j * 170, 110, { align:'center', size:16 })); rows.forEach((r, i) => { U.text(ctx, r, 230, 160 + i * 60, { size:16 }); all[i].forEach((n, j) => { ctx.fillStyle = i === 2 || j === 2 ? '#eef0f8' : '#fff'; U.rr(ctx, 330 + j * 170, 128 + i * 60, 140, 46, 10); ctx.fill(); U.text(ctx, '' + n, 400 + j * 170, 160 + i * 60, { align:'center', size:20 }); }); });
    for (let i = 0; i < 2; i++) MAMO.seg(ctx, 350, 167 + i * 60, 690, 167 + i * 60, 4, '#7b5cff', 4);            /* each row adds into its total */
    for (let j = 0; j < 2; j++) MAMO.seg(ctx, 455 + j * 170, 140, 455 + j * 170, 262, 4, '#2f8f6b', 4); };   /* each column adds into its total */
  MA.roundGame({
    meta:{ id:'twoway', cat:'m-stat', icon:'🧮', title:'Two-Way Table Clinic', law:'Sample Spaces, Conditional Probability, Independence & Two-Way Tables',
      chapter:'NC Math 2 · Probability',
      learned:'A <b>two-way table</b> counts outcomes for two categories at once. P(A) = count/total; <b>conditional</b> P(A | B) uses only the B row or column. A and B are <b>independent</b> exactly when P(A | B) = P(A). Listing a <b>sample space</b> (like 36 dice outcomes) makes probabilities countable.',
      formula:'P(A) = n(A)/n(total)      P(A | B) = n(A and B)/n(B)      independent ⇔ P(A | B) = P(A) ⇔ P(A and B) = P(A)·P(B)',
      uses:[['Public health','Hospitals use two-way tables to measure how well a vaccine or test works.'],['Manufacturing','Defect rates by machine and shift reveal which line has a problem.'],['Marketing & tech','A/B tests compare click rates between two website designs.'],['Games & insurance','Sample spaces and compound events set the odds for dice, cards and risk premiums.']] },
    hint:'For "given" questions, look only at the row or column of the condition. Compare P(A | B) with P(A) to test independence.',
    controls:[{ id:'o', label:'Independent?', options:['Independent','Not independent'], value:0 }, { id:'v', label:'probability', min:0, max:1, step:0.01, value:0, dec:2 }],
    rounds:[
      { t:'Flu season survey', m:'200 students were surveyed (table). What is <b>P(flu)</b> for a randomly chosen student?', ctl:{ v:{ label:'P(flu)', min:0, max:1, step:0.01, value:0 } }, ans:0.3, tol:0.001, why:'60 had flu out of 200 → 0.30.', draw:tbl },
      { t:'Given vaccinated', m:'Among the <b>vaccinated</b> students, what is <b>P(flu | vaccinated)</b>?', ctl:{ v:{ label:'P(flu | vaccinated)', min:0, max:1, step:0.01, value:0 } }, ans:0.1, tol:0.001, why:'15 of 150 vaccinated had flu → 0.10.', draw:tbl },
      { t:'Does the vaccine matter?', m:'Compare P(flu | vaccinated) = 0.10 with P(flu) = 0.30. Are flu and vaccination <b>independent</b>?', ctl:{ o:{ value:0 } }, ok:p => p.o === 1, why:'0.10 ≠ 0.30, so they are not independent — being vaccinated changes the chance of flu.', draw:tbl },
      { t:'Board-game dice', m:'Two dice are rolled (36 equally likely outcomes). What is <b>P(sum = 7)</b>?', ctl:{ v:{ label:'P(sum 7)', min:0, max:1, step:0.001, value:0 } }, ans:6 / 36, tol:0.002, why:'(1,6) (2,5) (3,4) (4,3) (5,2) (6,1): 6 of 36 = 1/6 ≈ 0.167.',
        draw:ctx => { for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) { ctx.fillStyle = a + b === 7 ? '#ffd166' : '#fff'; U.rr(ctx, 300 + a * 50, 60 + b * 50, 44, 44, 8); ctx.fill(); U.text(ctx, a + b + '', 322 + a * 50, 88 + b * 50, { align:'center', size:15 }); }
          const pts = []; for (let b = 1; b <= 6; b++) for (let a = 1; a <= 6; a++) pts.push([300 + a * 50 + 38, 60 + b * 50 + 8]); MAMO.hop(ctx, pts, 0.4, '#7b5cff', 5, 6); } } ]   /* a token steps through every outcome */
  });
})();

/* ---- NC Math 4 · Probability distributions & hypothesis testing ---- */
(() => {
  const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
  MA.roundGame({
    meta:{ id:'hypothesis', cat:'m-stat', icon:'🔬', title:'Quality Tester', law:'Binomial Distribution, Expected Value & Hypothesis Testing',
      chapter:'NC Math 4 · Probability Distributions & Statistical Inference',
      learned:'A <b>binomial distribution</b> counts successes in n independent trials: P(X = k) = C(n,k)pᵏ(1 − p)ⁿ⁻ᵏ, with mean np. A <b>hypothesis test</b> asks whether data are surprising if a claim were true: compute z = (x̄ − μ)/(σ/√n) and reject the claim at the 5% level when |z| > 1.96.',
      formula:'P(X = k) = C(n,k)·pᵏ(1 − p)ⁿ⁻ᵏ      E[X] = np      z = (x̄ − μ₀)/(σ/√n)      reject H₀ at 5% if |z| > 1.96',
      uses:[['Manufacturing','Factories sample parts and use binomial models to decide whether a batch passes.'],['Medicine','Drug trials use hypothesis tests to decide whether a treatment really works.'],['Consumer protection','Testers check if batteries, phones or cars meet advertised claims.'],['Tech & data centres','Engineers test whether a new server version is really faster or just noise.']] },
    hint:'Binomial: choose which k trials succeed (C(n,k)), multiply the probabilities. Test: standard error = σ/√n, then z = difference ÷ standard error.',
    controls:[{ id:'o', label:'Decision', options:['Reject the claim','Keep the claim (not enough evidence)'], value:1 }, { id:'v', label:'answer', min:0, max:1, step:0.0001, value:0, dec:4 }],
    rounds:[
      { t:'Chip defects', m:'10% of chips are defective. In a sample of <b>5</b>, what is P(<b>exactly 2</b> defective)?', ctl:{ v:{ label:'probability', min:0, max:1, step:0.0001, value:0 } }, ans:C(5, 2) * 0.01 * Math.pow(0.9, 3), tol:0.0006, why:'C(5,2)(0.1)²(0.9)³ = 10 × 0.01 × 0.729 = 0.0729.',
        draw:(ctx, p) => { for (let k = 0; k <= 5; k++) { const pr = C(5, k) * Math.pow(0.1, k) * Math.pow(0.9, 5 - k); ctx.fillStyle = k === 2 ? '#e3772c' : '#3a6fd8'; ctx.fillRect(220 + k * 100, 440 - pr * 600, 70, pr * 600); U.text(ctx, k + '', 255 + k * 100, 465, { align:'center', size:15 }); } U.text(ctx, 'defective chips in 5', 480, 495, { align:'center', size:14 });
          const pr = k => C(5, k) * Math.pow(0.1, k) * Math.pow(0.9, 5 - k); for (let i = 0; i < 10; i++) { let k = 0, c = pr(0); while (c < (i + 0.5) / 10 && k < 5) { k++; c += pr(k); }   // samples drop into each bar as often as its probability
            const q = MAMO.fr(MAMO.now() / 3 + i * 0.317), top = 440 - pr(k) * 600; MAMO.blob(ctx, 248 + k * 100 + (i % 3) * 7, top + 8 + q * (424 - top), 4, '#fff', MAMO.fade(q)); } } },
      { t:'Expected returns', m:'3% of online orders are returned. In <b>200</b> orders, how many returns do you <b>expect</b>?', ctl:{ v:{ label:'expected returns', min:0, max:20, step:1, value:0 } }, ans:6, why:'E[X] = np = 200 × 0.03 = 6.' },
      { t:'Battery claim — test statistic', m:'A maker claims batteries last <b>μ = 10 h</b> (σ = 1.2 h). You test <b>36</b> and get a mean of <b>9.6 h</b>. What is z?', ctl:{ v:{ label:'z', min:-4, max:4, step:0.1, value:0 } }, ans:-2, tol:0.01, why:'Standard error = 1.2/√36 = 0.2. z = (9.6 − 10)/0.2 = −2.0.',
        draw:(ctx, p) => { const M = { X:z => 480 + z * 100, Y:y => 440 - y * 800 }; MA.curve(ctx, M, z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI), [-4, 4], '#3a6fd8', 4); MAMO.trace(ctx, M, z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI), [-4, 4], { per:6 }); ctx.fillStyle = 'rgba(226,70,60,.3)'; ctx.fillRect(M.X(-4), 120, M.X(-1.96) - M.X(-4), 320); ctx.fillRect(M.X(1.96), 120, M.X(4) - M.X(1.96), 320); MA.dot(ctx, M.X(p.v), 440, 9, '#e3772c'); U.text(ctx, 'reject zones (5%)', 480, 110, { align:'center', size:14, color:'#c0392b' }); } },
      { t:'Battery claim — decision', m:'Your z = −2.0. At the <b>5% significance level</b> (|z| > 1.96), what do you conclude about the 10-hour claim?', ctl:{ o:{ value:1 } }, ok:p => p.o === 0, why:'|−2.0| > 1.96: a sample this low would happen less than 5% of the time if the claim were true, so we reject it.' } ]
  });
})();

/* ---- NC Math 4 · Trig identities & tangent graphs ---- */
MA.roundGame({
  meta:{ id:'identity', cat:'m-trig', icon:'☀️', title:'Solar Angle Lab', law:'Trigonometric Identities & Graphs of Tangent',
    chapter:'NC Math 3 & 4 · Trigonometry & the Unit Circle',
    learned:'The <b>Pythagorean identity</b> sin²θ + cos²θ = 1 gives one ratio from another. tan θ = sin θ / cos θ. <b>Double-angle</b>: sin 2θ = 2 sin θ cos θ. The tangent graph repeats every π/B and has vertical asymptotes where cos = 0.',
    formula:'sin²θ + cos²θ = 1      tan θ = sin θ / cos θ      sin 2θ = 2 sin θ cos θ      period of tan(Bx) = π/B',
    uses:[['Solar energy','Panel tilt and sun-angle calculations use sin, cos and tan identities to maximise power.'],['Navigation & GPS','Identities simplify the spherical trigonometry used for routes and satellite positions.'],['Audio & radio','Double-angle and product formulas explain how signals mix and create new frequencies.'],['Construction','Shadow lengths and roof angles use tan θ.']] },
  hint:'Draw a right triangle with hypotenuse 1: if sin θ = 0.6, the sides are 0.6 and 0.8. Then tan = opp/adj and sin 2θ = 2·sin·cos.',
  rounds:[
    { t:'Panel tilt', m:'The sun\'s elevation angle θ has <b>sin θ = 0.6</b> (θ acute). What is <b>cos θ</b>?', ctl:{ v:{ label:'cos θ', min:0, max:1, step:0.01, value:0 } }, ans:0.8, tol:0.001, why:'cos θ = √(1 − 0.36) = 0.8.' },
    { t:'Shadow ratio', m:'With sin θ = 0.6 and cos θ = 0.8, find <b>tan θ</b> — the height-to-shadow ratio of a pole.', ctl:{ v:{ label:'tan θ', min:0, max:2, step:0.01, value:0 } }, ans:0.75, tol:0.001, why:'tan θ = 0.6/0.8 = 0.75.' },
    { t:'Reflector angle', m:'A mirror doubles the angle: find <b>sin 2θ</b> using the double-angle identity.', ctl:{ v:{ label:'sin 2θ', min:0, max:1, step:0.01, value:0 } }, ans:0.96, tol:0.001, why:'2 × 0.6 × 0.8 = 0.96.' },
    { t:'Rotating beacon', m:'A lighthouse beam\'s spot on a wall follows <b>y = tan(2t)</b>. How often does the pattern repeat (its period)?', ctl:{ v:{ label:'period', min:0, max:4, step:0.01, value:0 } }, ans:Math.PI / 2, tol:0.01, why:'Period of tan(Bx) = π/B = π/2 ≈ 1.57.',
      draw:(ctx, p) => { const M = graph(ctx, [0, 3.2], [-6, 6]); ctx.save(); ctx.beginPath(); ctx.rect(110, 60, 760, 380); ctx.clip(); for (let k = -1; k < 3; k++) MA.curve(ctx, M, t => Math.tan(2 * t), [Math.PI / 4 + k * Math.PI / 2 + 0.01, Math.PI / 4 + (k + 1) * Math.PI / 2 - 0.01], '#3a6fd8', 3); MAMO.trace(ctx, M, t => Math.tan(2 * t), [0, 3.2], { per:8, yr:[-6, 6] }); ctx.restore(); ctx.fillStyle = 'rgba(227,119,44,.25)'; ctx.fillRect(M.X(0), 60, M.X(p.v) - M.X(0), 380); } } ]
});

/* ---- NC Math 1 & 4 · Box plots, correlation, residuals & goodness of fit ---- */
MA.roundGame({
  meta:{ id:'fitcheck', cat:'m-stat', icon:'📦', title:'Model Judge', law:'Box Plots, Correlation, Residuals & Goodness of Fit',
    chapter:'NC Math 1 & 4 · Statistics, Exploratory Data Analysis & Regression',
    learned:'A <b>box plot</b> shows the five-number summary; the <b>IQR</b> = Q3 − Q1 and points beyond Q3 + 1.5·IQR are outliers. The <b>correlation r</b> (−1 to 1) measures how straight a scatter is. A <b>residual</b> = actual − predicted, and <b>R²</b> tells what share of the variation a model explains — choose the model with the best fit and sensible shape.',
    formula:'IQR = Q3 − Q1      outlier if x > Q3 + 1.5·IQR or x < Q1 − 1.5·IQR      residual = y − ŷ      0 ≤ R² ≤ 1',
    uses:[['Data centres','Box plots of response times spot slow servers (outliers) instantly.'],['Sports & health','Coaches correlate training load with performance; doctors correlate dose with response.'],['Business forecasting','Analysts compare linear, exponential and quadratic models by R² before predicting sales.'],['Quality control','Residuals show where a machine drifts away from its calibration line.']] },
  hint:'IQR = Q3 − Q1; fence = Q3 + 1.5·IQR. r near ±1 = tight line; sign = direction. Residual = observed − predicted. Prefer the model with R² closest to 1 that also matches the shape of the data.',
  controls:[{ id:'o', label:'Your pick', options:LBL.slice(0, 4), value:0 }, { id:'v', label:'answer', min:0, max:50, step:0.5, value:0, dec:2 }],
  rounds:[
    { t:'Server response box plot', m:'Response times have <b>Q1 = 12 ms</b> and <b>Q3 = 20 ms</b>. Above what value is a time an <b>outlier</b>?', ctl:{ v:{ label:'upper fence (ms)', min:0, max:50, step:1, value:0 } }, ans:32, why:'IQR = 8 → fence = 20 + 1.5 × 8 = 32 ms.',
      draw:(ctx, p) => { const X = v => 150 + v * 15; ctx.strokeStyle = '#2b2340'; ctx.lineWidth = 3; ctx.strokeRect(X(12), 220, X(20) - X(12), 80); ctx.beginPath(); ctx.moveTo(X(15), 220); ctx.lineTo(X(15), 300); ctx.moveTo(X(5), 260); ctx.lineTo(X(12), 260); ctx.moveTo(X(20), 260); ctx.lineTo(X(30), 260); ctx.stroke(); MA.dot(ctx, X(44), 260, 7, '#e2463c');
        [6, 9, 11, 12.5, 13.5, 14.5, 15, 16, 17.5, 19, 21, 24, 28].forEach((v, i) => { const q = MAMO.fr(MAMO.now() / 4 + i * 0.41); MAMO.blob(ctx, X(v), 120 + q * 85, 4, '#7b5cff', MAMO.fade(q)); });   /* new response times dropping in */
        ctx.strokeStyle = '#e3772c'; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(X(p.v), 180); ctx.lineTo(X(p.v), 340); ctx.stroke(); ctx.setLineDash([]); for (let v = 0; v <= 50; v += 10) U.text(ctx, v + '', X(v), 380, { align:'center', size:13 }); } },
    { t:'Training vs race time', m:'Runners who train more finish faster, very consistently (tight downhill scatter). Which correlation fits best?', ctl:{ o:{ value:0 } }, ok:p => p.o === 0, why:'Downhill (negative) and tight (strong) → r ≈ −0.9.',
      draw:(ctx, p) => { MA.choices(ctx, ['r ≈ −0.9', 'r ≈ −0.2', 'r ≈ +0.3', 'r ≈ +0.9'], p.o); } },
    { t:'Fuel prediction residual', m:'The regression line predicts <b>9.05 L</b> at 130 km/h, but the car actually used <b>9.6 L</b>. What is the residual?', ctl:{ v:{ label:'residual (L)', min:-2, max:2, step:0.05, value:0 } }, ans:0.55, tol:0.001, why:'residual = actual − predicted = 9.6 − 9.05 = +0.55 L (the model under-predicted).' },
    { t:'Bacteria growth model', m:'Three models were fitted to bacteria counts that double every hour. Which should the lab use?', ctl:{ o:{ value:0 } }, ok:p => p.o === 1, why:'The exponential model has the highest R² AND matches the doubling mechanism. A good fit must also make sense.',
      draw:(ctx, p) => { MA.choices(ctx, ['Linear model, R² = 0.81', 'Exponential model, R² = 0.98', 'Quadratic model, R² = 0.93'], p.o); } } ]
});
