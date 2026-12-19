/* ================= MIDDLE SCHOOL · Matter (syllabus-map topics S16–S26) =================
   One game per topic, four rounds each (slider answer or four-way choice), in the Chemistry room. */
(() => {
  const K = window.MSK, K2 = window.MSK2; if (!K || !K2) return;
  const { LANGS, game, fmt, big, rd, note, GRN, SOFT } = K, { CONTROLS, ch, num, T } = K2;
  const C = { id:'ms-matter', sub:'chem', name:'Middle School · Matter', icon:'🧊', note:'Grades 6–8 · Materials · States of matter · Mixtures · Acids and bases · Atoms · Reactions' };
  const CTR = { es:'Secundaria básica · La materia', hi:'माध्यमिक कक्षाएँ · पदार्थ', te:'మాధ్యమిక తరగతులు · పదార్థం', ta:'நடுநிலை வகுப்புகள் · பருப்பொருள்', kn:'ಮಾಧ್ಯಮಿಕ ತರಗತಿಗಳು · ದ್ರವ್ಯ' };
  if (!CATS.some(x => x.id === C.id)) { CATS.push(C); if (window.CATS_EN) CATS_EN[C.id] = C;
    LANGS.forEach(l => { const L = window.I18N && I18N[l]; if (!L) return; L.ui = L.ui || {}; L.ui.cats = L.ui.cats || {}; if (!L.ui.cats[C.id]) L.ui.cats[C.id] = [CTR[l], C.note]; }); }
  const G = (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, 'ms-matter', icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, 'Middle School Science · Grades 6–8');
  const w = s => () => [s, false];

  /* ---- local animation helpers (num() from MSK2 is not changed; numA is a moving copy of it) ---- */
  const now = () => ANIM_NOW();
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const numA = (t, m, ans, c, why, anim, line) => rd(t, m, ans, c, why, (ctx, v, r) => { big(ctx, fmt(v), T(r.ctl.v.label), 200); anim(ctx, v, now()); if (line) { const x = line(v); note(ctx, x[0], 420, SOFT); } });
  const em = (ctx, ic, x, y, o = {}) => { ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a; ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(o.sx || o.s || 1, o.sy || o.s || 1); U.text(ctx, ic, 0, 11, { size:o.size || 30, align:'center' }); ctx.restore(); };
  const dot = (ctx, x, y, r, col, a = 1) => { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore(); };
  const puff = (ctx, x, y, h, t, p, ph, a0 = 0.5, col = '#9aa3b8') => { const u = fr(t / p + ph); dot(ctx, x + 4 * Math.sin(u * 6 + ph * 9), y - u * h, 3 + 4 * u, col, a0 * Math.sin(Math.PI * u)); };
  const seed = (n, k) => Array.from({ length:n }, (_, i) => fr(Math.sin((i + 1) * 12.9898 + k * 78.233) * 43758.5453));
  const bounce = (p, a, b) => { const L = b - a, q = fr((p - a) / (2 * L)) * 2 * L; return a + (q < L ? q : 2 * L - q); }; // reflect inside [a, b]
  const ROWX = i => 298 + i * 52;
  const S1 = seed(40, 1), S2 = seed(40, 2), S3 = seed(40, 3);
  const flame = (ctx, x, y, t, s = 1) => { [['#f39c34', 1], ['#ffd54a', 0.55]].forEach(([c, k], j) => { const h = (26 + 4 * Math.sin(t * 7 + j) + 3 * Math.sin(t * 4.3)) * s * k; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - 10 * s * k, y); ctx.quadraticCurveTo(x - 9 * s * k, y - h * 0.6, x + 1.5 * Math.sin(t * 5), y - h); ctx.quadraticCurveTo(x + 9 * s * k, y - h * 0.6, x + 10 * s * k, y); ctx.closePath(); ctx.fill(); }); };
  const A = {
    // an elastic band pulled out and let go between two pegs
    band:(ctx, v, t) => { const L = 170 + 120 * (0.5 - 0.5 * Math.cos(t * TAU / 3)), x1 = 480 - L / 2 - 10, x2 = x1 + L, th = 7 * 170 / L;
      ctx.strokeStyle = '#c0392b'; ctx.lineWidth = Math.max(2, th * 0.5); ctx.beginPath(); ctx.moveTo(x1, 300 - th); ctx.lineTo(x2, 300 - th * 0.6); ctx.lineTo(x2, 300 + th * 0.6); ctx.lineTo(x1, 300 + th); ctx.closePath(); ctx.stroke();
      [[x1, '#7b6aa8'], [x2, '#3a6fd8']].forEach(([x, c]) => dot(ctx, x, 300, 9, c)); em(ctx, '🤏', x2 + 26, 300); },
    // water particles jiggling; a little more when warmer
    jiggle:(ctx, v, t) => { const amp = 5 * (v + 273) / 293; ctx.fillStyle = '#eaf4fd'; U.rr(ctx, 330, 272, 300, 120, 14); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      for (let i = 0; i < 24; i++) dot(ctx, 350 + S1[i] * 260 + amp * Math.sin(t * (5 + 3 * S2[i]) + i), 290 + S2[i] * 84 + amp * Math.cos(t * (4.5 + 3 * S3[i]) + i * 2), 7, '#3a6fd8', 0.85); },
    // a steel rail and its expansion gap; its atoms vibrate
    rail:(ctx, v, t) => { const g = 30 - 1.6 * v, y = 300, xl = 480 - g / 2, xr = 480 + g / 2, amp = 1 + 0.12 * v;
      ctx.fillStyle = '#b9c0cc'; ctx.fillRect(200, y - 14, xl - 200, 28); ctx.fillRect(xr, y - 14, 760 - xr, 28); ctx.strokeStyle = '#6b7280'; ctx.lineWidth = 2; ctx.strokeRect(200, y - 14, xl - 200, 28); ctx.strokeRect(xr, y - 14, 760 - xr, 28);
      for (let i = 0; i < 26; i++) { const r = i < 13, x = r ? 212 + i * ((xl - 224) / 12) : xr + 12 + (i - 13) * ((748 - xr - 12) / 12); for (let j = 0; j < 2; j++) dot(ctx, x + amp * Math.sin(t * 9 + i * 1.3 + j), y - 6 + j * 12 + amp * Math.cos(t * 8 + i * 2.1 + j), 3.5, '#4b5563', 0.8); } },
    // sea water in a shallow pan: vapour rises in the sun, the salt stays behind
    pan:(ctx, v, t) => { ctx.save(); ctx.translate(200, 318); ctx.rotate(t * 0.4); ctx.strokeStyle = '#f2b705'; ctx.lineWidth = 3; for (let k = 0; k < 8; k++) { const a = k * TAU / 8; ctx.beginPath(); ctx.moveTo(30 * Math.cos(a), 30 * Math.sin(a)); ctx.lineTo(40 * Math.cos(a), 40 * Math.sin(a)); ctx.stroke(); } ctx.restore(); dot(ctx, 200, 318, 22, '#ffd54a');
      ctx.fillStyle = '#8fc3ea'; ctx.fillRect(320, 340, 340, 22); ctx.strokeStyle = '#6b7280'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(310, 332); ctx.lineTo(320, 370); ctx.lineTo(660, 370); ctx.lineTo(670, 332); ctx.stroke();
      for (let i = 0; i < 18; i++) { ctx.fillStyle = '#fff'; ctx.fillRect(330 + i * 18 + 6 * S1[i], 362, 5, 5); }
      for (let i = 0; i < 9; i++) puff(ctx, 340 + i * 38, 336, 60, t, 3, S2[i], 0.45, '#a9c7e6'); },
    // water in a beaker: the molecules keep moving
    beaker:(ctx, v, t) => { ctx.fillStyle = '#dcecf9'; ctx.fillRect(402, 300, 156, 98); ctx.strokeStyle = '#6b7280'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(400, 270); ctx.lineTo(400, 400); ctx.lineTo(560, 400); ctx.lineTo(560, 270); ctx.stroke();
      for (let i = 0; i < 12; i++) { const x = bounce(420 + S1[i] * 120 + t * (14 + 12 * S2[i]), 416, 544), y = bounce(316 + S2[i] * 70 + t * (10 + 10 * S3[i]), 314, 386), a = t * (0.8 + S3[i]) + i;
        dot(ctx, x, y, 6, '#d9534f'); dot(ctx, x + 8 * Math.cos(a), y + 8 * Math.sin(a), 3.5, '#8a94a6'); dot(ctx, x + 8 * Math.cos(a + 1.82), y + 8 * Math.sin(a + 1.82), 3.5, '#8a94a6'); } },
    // a crucible of molten copper with a little tin, stirred by convection over a flame
    crucible:(ctx, v, t) => { ctx.save(); ctx.translate(0, -8); ctx.fillStyle = '#6b7280'; ctx.beginPath(); ctx.moveTo(400, 280); ctx.lineTo(560, 280); ctx.lineTo(540, 370); ctx.lineTo(420, 370); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#f0a35e'; ctx.beginPath(); ctx.moveTo(408, 292); ctx.lineTo(552, 292); ctx.lineTo(536, 362); ctx.lineTo(424, 362); ctx.closePath(); ctx.fill();
      for (let i = 0; i < 20; i++) { const a = t * 0.9 + i * TAU / 20, r = 0.4 + 0.5 * S1[i]; dot(ctx, 480 + 58 * r * Math.cos(a), 327 + 26 * r * Math.sin(a), 5, i % 10 === 3 ? '#9ca3af' : '#c46a2b'); }
      for (let k = 0; k < 3; k++) flame(ctx, 450 + k * 30, 396, t + k); ctx.restore(); },
    // food on the stove: the flame flickers and steam rises
    stove:(ctx, v, t) => { em(ctx, '🍳', 480, 316, { size:56 }); for (let k = 0; k < 4; k++) puff(ctx, 456 + k * 16, 282, 30, t, 2.2, k * 0.27, 0.45); ctx.fillStyle = '#4b5563'; ctx.fillRect(420, 360, 120, 8); for (let k = 0; k < 3; k++) flame(ctx, 450 + k * 30, 398, t + k * 1.7, 0.8); },
    // atoms: an electron circles each one
    atoms:(ctx, v, t) => { for (let i = 0; i < 8; i++) { em(ctx, '⚛️', ROWX(i), 309); const a = t * 2.2 + i * 0.8; dot(ctx, ROWX(i) + 22 * Math.cos(a), 309 + 9 * Math.sin(a), 3.5, '#3a6fd8'); } },
    // a kitchen scale whose needle swings and settles
    scale:(ctx, v, t) => { ctx.save(); ctx.translate(0, 22); const u = fr(t / 4), d = 0.5 * Math.exp(-4 * u) * Math.cos(u * 26) * Math.min(1, u * 20); em(ctx, '🪵', 480, 268, { size:40 }); ctx.fillStyle = '#7b6aa8'; ctx.fillRect(410, 292, 140, 8); ctx.fillStyle = '#fff'; U.rr(ctx, 420, 300, 120, 74, 12); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath(); ctx.arc(480, 360, 30, Math.PI, TAU); ctx.stroke(); ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(480, 360); ctx.lineTo(480 + 26 * Math.sin(0.3 + d), 360 - 26 * Math.cos(0.3 + d)); ctx.stroke(); ctx.restore(); },
    // sugar stirred into water dissolves and spreads out
    stir:(ctx, v, t) => { ctx.fillStyle = '#e6f2fb'; ctx.fillRect(412, 286, 136, 108); ctx.strokeStyle = '#6b7280'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(408, 266); ctx.lineTo(414, 398); ctx.lineTo(546, 398); ctx.lineTo(552, 266); ctx.stroke();
      for (let i = 0; i < 26; i++) { const u = fr(t / 5 + S1[i]), a = t * 1.6 + i * 2.4, r = 8 + 50 * u; dot(ctx, 480 + r * Math.cos(a), 346 + 0.7 * r * Math.sin(a) * 0.6 - 10 * (1 - u), 3.5 - 2 * u, '#fff', 1 - u); dot(ctx, 480 + r * Math.cos(a), 346 + 0.42 * r * Math.sin(a), 3.5 - 2 * u, '#c9b98a', 0.6 * (1 - u)); }
      const a = t * 1.6; ctx.strokeStyle = '#8a94a6'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(480 + 22 * Math.cos(a), 360 + 8 * Math.sin(a)); ctx.lineTo(520 + 6 * Math.cos(a), 250); ctx.stroke(); },
    // a closed flask on a level balance: bubbles of gas form inside, nothing gets out
    flask:(ctx, v, t) => { ctx.save(); ctx.translate(0, -16); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(300, 380); ctx.lineTo(660, 380); ctx.stroke(); ctx.fillStyle = '#7b6aa8'; ctx.beginPath(); ctx.moveTo(480, 380); ctx.lineTo(462, 410); ctx.lineTo(498, 410); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#dcecf9'; ctx.beginPath(); ctx.moveTo(352, 280); ctx.lineTo(368, 280); ctx.lineTo(368, 310); ctx.lineTo(400, 372); ctx.lineTo(320, 372); ctx.lineTo(352, 310); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#6b7280'; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = '#6b4f3a'; ctx.fillRect(348, 272, 24, 10);
      for (let i = 0; i < 7; i++) { const u = fr(t / 2 + S1[i]); dot(ctx, 340 + 40 * S2[i] + 3 * Math.sin(u * 8), 368 - u * 52, 3, '#fff', Math.sin(Math.PI * u)); ctx.save(); ctx.globalAlpha = 0.5 * Math.sin(Math.PI * u); ctx.strokeStyle = '#3a6fd8'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(340 + 40 * S2[i] + 3 * Math.sin(u * 8), 368 - u * 52, 3, 0, TAU); ctx.stroke(); ctx.restore(); }
      ctx.fillStyle = '#9ca3af'; U.rr(ctx, 570, 330, 70, 50, 6); ctx.fill(); ctx.restore(); },
    // hydrogen and oxygen molecules moving about before they react
    gas:(ctx, v, t) => { ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; U.rr(ctx, 300, 272, 360, 120, 14); ctx.stroke();
      [['#e5e7eb', 0], ['#e5e7eb', 1], ['#d9534f', 2]].forEach(([c, i]) => { const x = bounce(330 + S1[i] * 300 + t * (40 + 20 * S2[i]), 322, 638), y = bounce(292 + S2[i] * 80 + t * (25 + 15 * S3[i]), 292, 372), a = t * (1 + S3[i]) + i, r = c === '#d9534f' ? 10 : 8;
        [-1, 1].forEach(sg => { dot(ctx, x + sg * r * 0.8 * Math.cos(a), y + sg * r * 0.8 * Math.sin(a), r, c); ctx.strokeStyle = '#6b7280'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x + sg * r * 0.8 * Math.cos(a), y + sg * r * 0.8 * Math.sin(a), r, 0, TAU); ctx.stroke(); }); }); },
    // the periodic table: a glow walks through the elements in order of atomic number
    table:(ctx, v, t) => { const cells = []; const add = (row, c0, c1) => { for (let c = c0; c <= c1; c++) cells.push([c, row]); };
      add(0, 0, 0); add(0, 17, 17); add(1, 0, 1); add(1, 12, 17); add(2, 0, 1); add(2, 12, 17); add(3, 0, 17);
      const X = c => 282 + c * 22, Y = r => 284 + r * 26;
      cells.forEach(([c, r]) => { ctx.fillStyle = c < 2 || (c < 12 && r === 3) ? '#e8e2fb' : c === 17 ? '#d9ecf9' : '#fdf0dc'; ctx.fillRect(X(c), Y(r), 20, 24); ctx.strokeStyle = '#a99bd0'; ctx.lineWidth = 1; ctx.strokeRect(X(c), Y(r), 20, 24); });
      const p = fr(t / 14) * cells.length, k = Math.floor(p), f = p - k, [c, r] = cells[k], [c2, r2] = cells[(k + 1) % cells.length], e = f < 0.7 ? 0 : (f - 0.7) / 0.3;
      ctx.save(); ctx.strokeStyle = '#3a2fb0'; ctx.lineWidth = 3; ctx.strokeRect(X(c + (c2 - c) * e) - 1, Y(r + (r2 - r) * e) - 1, 22, 26); ctx.restore(); } };

  G('S16', 'msmaterial', '🧥', 'Material Picker', 'Materials & Their Properties',
    'Every material has <b>properties</b>: it may be hard or soft, transparent or opaque, waterproof or absorbent, a conductor or an insulator, stiff or elastic. We choose a material because its properties match the job.',
    'transparent: light passes through      waterproof: water does not pass      conductor: heat or electricity passes easily      elastic: returns to its shape',
    'First say what the object must do. Then pick the material whose properties do exactly that.',
    'Choose one object at home and list three properties of the material it is made from.',
    [ ch('Stay dry', 'Which material is best for a <b>raincoat</b>?', ['Cotton cloth', 'Wool', 'Paper', 'Waterproof plastic'], 4, 'A raincoat must not let water through, so a waterproof material is needed.'),
      ch('Cook the food', 'The <b>base of a frying pan</b> must pass heat quickly to the food. What should it be made of?', ['A good conductor of heat, such as aluminium', 'An insulator, such as wood', 'Soft rubber', 'Thick cloth'], 1, 'Metals such as aluminium conduct heat well. The handle, not the base, is made from an insulator.'),
      ch('See outside', 'A <b>window</b> needs a material with which property?', ['Opaque', 'Magnetic', 'Transparent', 'Absorbent'], 3, 'Transparent materials such as glass let light through, so we can see out.'),
      numA('Stretch test', 'An elastic band is <b>10 cm</b> long. When pulled it becomes <b>25 cm</b> long. By how many centimetres did it <b>stretch</b>?', 15, [0, 30, 1, 'stretch (cm)'], '25 − 10 = 15 cm. An elastic material returns to its length when released.', A.band, w('25 − 10 = ?')) ]);

  G('S17', 'msstate', '🍦', 'Ice-Cream Cart', 'States of Matter & Changes of State',
    'Matter is found as a <b>solid</b> (fixed shape and volume), a <b>liquid</b> (fixed volume, takes the shape of its container) or a <b>gas</b> (fills any space). Heating or cooling changes the state: <b>melting, freezing, evaporation, boiling and condensation</b>. Pure water freezes at 0 °C and boils at 100 °C.',
    'solid ⇄ liquid: melting / freezing (0 °C for water)      liquid ⇄ gas: boiling or evaporation / condensation (100 °C for water)',
    'Heating moves a substance from solid to liquid to gas. Cooling moves it back the other way.',
    'Leave an ice cube on a plate and time how long it takes to melt in the sun and in the shade.',
    [ ch('Ice to water', 'On a hot day the ice in the cart turns into water. What is this change called?', ['Freezing', 'Boiling', 'Condensation', 'Melting'], 4, 'A solid changing into a liquid is melting.'),
      ch('Wet glass', 'Water droplets appear on the <b>outside</b> of a cold glass. How do they form?', ['By evaporation', 'By melting', 'By condensation', 'By freezing'], 3, 'Water vapour in the air cools on the cold glass and changes back into liquid water.'),
      numA('Freezing point', 'At what temperature does <b>pure water freeze</b> into ice?', 0, [-20, 40, 1, 'temperature (°C)', 20], 'Pure water freezes, and ice melts, at 0 °C.', A.jiggle, null),
      ch('Fixed shape', 'Which state of matter has a <b>fixed shape and a fixed volume</b>?', ['Solid', 'Liquid', 'Gas', 'Steam'], 1, 'The particles of a solid are held in place, so it keeps its shape and volume.') ]);

  G('S18', 'msparticle', '🎈', 'Shrinking Balloon', 'The Particle Model of Matter',
    'All matter is made of <b>tiny particles that are always moving</b>. In a solid they vibrate in place, in a liquid they slide past each other, and in a gas they are far apart and move fast. <b>Heating makes particles move faster and spread out</b>, so most things expand when hot and shrink when cold.',
    'solid: close, vibrating      liquid: close, sliding      gas: far apart, fast      hotter → faster particles → expansion',
    'Think about how fast the particles are moving and how much room they need.',
    'Blow up a balloon, measure round it, put it in the fridge for an hour and measure again.',
    [ ch('Particles in a gas', 'How are the particles arranged in a <b>gas</b>?', ['Packed tightly in rows', 'Close together and sliding past each other', 'Far apart and moving fast', 'Not moving at all'], 3, 'Gas particles are far apart and move quickly in all directions, so a gas fills its container.'),
      ch('Balloon in the fridge', 'Why does a balloon <b>shrink</b> when it is put in the fridge?', ['The particles get smaller', 'The particles move slower and take up less space', 'The particles escape through the rubber', 'The air turns into a liquid'], 2, 'Cooler particles move more slowly and push less on the balloon, so it shrinks. The particles themselves do not change size.'),
      ch('Spreading smell', 'Perfume sprayed in one corner is soon smelt across the room. What is this spreading called?', ['Diffusion', 'Condensation', 'Melting', 'Conduction'], 1, 'Moving particles of perfume mix with the moving particles of air. This is diffusion.'),
      numA('Gap in the track', 'A steel rail grows <b>2.4 mm</b> longer for every <b>10 °C</b> rise in temperature. How much longer does it get when the temperature rises by <b>30 °C</b>?', 7.2, [0, 15, 0.1, 'expansion (mm)'], '30 °C is three lots of 10 °C, so 3 × 2.4 = 7.2 mm. Gaps are left in tracks for this.', A.rail, w('3 × 2.4 = ?')) ]);

  G('S19', 'msseparate', '💧', 'Flood Water Fix', 'Separating Mixtures',
    'The parts of a mixture can be separated because they have <b>different properties</b>. <b>Filtration</b> removes solids that do not dissolve, <b>evaporation</b> recovers a dissolved solid, a <b>magnet</b> pulls out iron, and <b>sieving</b> separates pieces of different sizes.',
    'insoluble solid + liquid → filter      dissolved solid → evaporate      iron → magnet      different sizes → sieve',
    'Find the property that is different (size, dissolving, magnetism) and use the method that depends on it.',
    'Mix sand and salt in water, then get both back using a filter and evaporation.',
    [ ch('Muddy water', 'Flood water is full of <b>mud</b> that does not dissolve. Which method removes the mud?', ['Filtration', 'Evaporation', 'Using a magnet', 'Handpicking'], 1, 'The filter lets water through but holds back the mud particles.'),
      ch('Salt from the sea', 'How do salt makers get <b>salt</b> back from sea water?', ['Filtration', 'Evaporation', 'Sieving', 'Handpicking'], 2, 'The Sun evaporates the water and the dissolved salt is left behind.'),
      ch('Iron in the sand', 'Iron filings are mixed with sand. What is the quickest way to separate them?', ['Filtration', 'Evaporation', 'Using a magnet', 'Dissolving in water'], 3, 'Iron is magnetic and sand is not, so a magnet lifts the iron out.'),
      numA('How much salt?', 'Sea water is about <b>3.5%</b> salt. How many grams of salt are left when <b>500 g</b> of sea water evaporates?', 17.5, [0, 50, 0.5, 'salt (g)'], '3.5% of 500 g = 3.5 × 5 = 17.5 g.', A.pan, w('3.5 × 500 ÷ 100 = ?')) ]);

  G('S20', 'msacid', '🧪', 'Soil Tester', 'Acids, Bases & Indicators',
    '<b>Acids</b> taste sour and turn blue litmus red; <b>bases</b> feel soapy and turn red litmus blue. The <b>pH scale</b> runs from 0 to 14: below 7 is acidic, 7 is neutral and above 7 is basic. An acid and a base <b>neutralise</b> each other, forming a salt and water.',
    'pH < 7 acid      pH = 7 neutral      pH > 7 base      acid + base → salt + water',
    'Use the indicator to find which side of 7 you are on. To correct it, add a little of the opposite kind.',
    'Dip turmeric paper (or red cabbage juice) into lemon juice and into soapy water and compare the colours.',
    [ ch('Litmus test', 'Blue litmus paper turns <b>red</b> when dipped in what?', ['An acid', 'A base', 'Pure water', 'Salt solution'], 1, 'Acids turn blue litmus red. Bases turn red litmus blue.'),
      numA('Neutral', 'Pure water is <b>neutral</b>: neither acidic nor basic. What is its <b>pH</b>?', 7, [0, 14, 1, 'pH'], 'pH 7 is neutral. Lower numbers are acids and higher numbers are bases.', A.beaker, null),
      ch('Fix the soil', 'A farmer\'s soil is <b>too acidic</b> for the crop. What should be added?', ['Vinegar', 'Lime, which is a base', 'Lemon juice', 'Only more water'], 2, 'A base neutralises the extra acid. Farmers spread lime on acidic soil.'),
      ch('Neutralisation', 'What forms when an <b>acid reacts with a base</b>?', ['Sugar and oil', 'A metal', 'Salt and water', 'Only oxygen'], 3, 'Acid + base → salt + water. This reaction is called neutralisation.') ]);

  G('S21', 'msmetal', '🌉', 'Bridge Builder', 'Metals & Non-metals',
    '<b>Metals</b> are usually shiny, strong, good conductors of heat and electricity, and can be beaten into sheets or drawn into wires. <b>Non-metals</b> are usually dull, brittle and poor conductors. Iron <b>rusts</b> when both air and water reach it; paint, oil or a zinc coating keeps them away.',
    'metals: shiny, malleable, ductile, conductors      non-metals: dull, brittle, insulators      iron + air + water → rust',
    'For wires and pans choose a metal. To stop rust, keep air and water away from the iron.',
    'Find three metal objects at home and check which of them a magnet attracts.',
    [ ch('Spot the metal', 'Which description fits <b>most metals</b>?', ['Dull and brittle', 'Always liquid', 'Transparent', 'Shiny and good conductors'], 4, 'Most metals are shiny and conduct heat and electricity well.'),
      ch('Wire material', 'Which material is best for an <b>electric wire</b>?', ['Copper', 'Sulfur', 'Wood', 'Glass'], 1, 'Copper is a metal: it conducts electricity very well and can be drawn into wires.'),
      ch('What rust needs', 'An iron bridge <b>rusts</b> when it is in contact with what?', ['Only air', 'Only water', 'Both air and water', 'Neither air nor water'], 3, 'Rusting needs both air (oxygen) and water. Paint or a zinc coating keeps them off the iron.'),
      numA('Making bronze', 'Bronze is an alloy of <b>90% copper</b> and <b>10% tin</b>. How many grams of <b>tin</b> are in <b>500 g</b> of bronze?', 50, [0, 200, 5, 'tin (g)'], '10% of 500 g = 50 g of tin.', A.crucible, w('10 × 500 ÷ 100 = ?')) ]);

  G('S22', 'mschange', '🍳', 'Kitchen Changes', 'Physical & Chemical Changes',
    'In a <b>physical change</b> the substance stays the same and only its shape, size or state changes; it can often be reversed. In a <b>chemical change</b> a <b>new substance</b> forms, often with a change of colour, gas bubbles, heat or light, and it usually cannot be reversed.',
    'physical: same substance (melting, dissolving, cutting)      chemical: new substance (burning, rusting, cooking, souring)',
    'Ask: is there a new substance at the end? If yes, the change is chemical.',
    'Watch someone cook a meal and list two physical changes and two chemical changes.',
    [ ch('Still the same stuff', 'Which of these is a <b>physical</b> change?', ['Burning paper', 'Melting ice', 'Rusting iron', 'Frying an egg'], 2, 'Melted ice is still water and can be frozen again. The others make new substances.'),
      ch('Something new', 'Which of these is a <b>chemical</b> change?', ['Dissolving sugar in tea', 'Tearing paper', 'Boiling water', 'Milk turning sour'], 4, 'Sour milk contains new substances and cannot be turned back into fresh milk.'),
      ch('The sure sign', 'What is the surest sign of a <b>chemical</b> change?', ['A new substance forms', 'Only the shape changes', 'The object gets wet', 'The object is cut smaller'], 1, 'A chemical change always makes at least one new substance.'),
      numA('Sort the kitchen', 'Eight things happen in a kitchen: ice melts, wax melts, water boils, vegetables are cut, toast burns, an egg fries, milk sets into curd and gas burns. How many are <b>chemical</b> changes?', 4, [0, 8, 1, 'chemical changes'], 'Toast burning, egg frying, curd setting and gas burning make new substances: 4. The other four are physical.', A.stove, null) ]);

  G('S23', 'msatom', '⚗️', 'Lab Shelf Sorter', 'Atoms, Elements, Compounds & Mixtures',
    'An <b>element</b> is made of only one kind of atom (oxygen, iron, gold). A <b>compound</b> has atoms of different elements <b>chemically joined</b> in a fixed ratio (water, salt, carbon dioxide). A <b>mixture</b> has substances mingled but not joined, in any amounts (air, sea water, steel).',
    'element: one kind of atom      compound: fixed formula, e.g. H₂O, CO₂      mixture: no fixed formula',
    'One kind of atom → element. A formula with two or more elements → compound. Just mingled together → mixture.',
    'Read the ingredients on a packet and decide whether the food is a mixture.',
    [ ch('Water', 'Water has the formula <b>H₂O</b>: hydrogen and oxygen joined together. What is water?', ['An element', 'A compound', 'A mixture', 'A single atom'], 2, 'Two different elements are chemically joined in a fixed ratio, so water is a compound.'),
      ch('Air', 'Air contains nitrogen, oxygen and other gases <b>mingled but not joined</b>. What is air?', ['An element', 'A compound', 'A mixture', 'A molecule'], 3, 'The gases in air are not chemically joined and their amounts can vary, so air is a mixture.'),
      ch('Find the element', 'Which bottle on the shelf holds an <b>element</b>?', ['Salt', 'Sugar', 'Steel', 'Oxygen'], 4, 'Oxygen contains only oxygen atoms. Salt and sugar are compounds, and steel is a mixture (an alloy).'),
      numA('Count the atoms', 'One molecule of carbon dioxide is written <b>CO₂</b>. How many <b>atoms</b> does it contain in total?', 3, [0, 10, 1, 'atoms'], 'One carbon atom and two oxygen atoms: 1 + 2 = 3 atoms.', A.atoms, w('C + O + O')) ]);

  G('S24', 'mssolution', '🥤', 'ORS Mixer', 'Solutions, Solubility & Density',
    'In a <b>solution</b> the <b>solute</b> (such as salt) dissolves in the <b>solvent</b> (such as water). <b>Density</b> is the mass packed into each unit of volume. An object <b>floats</b> in water if its density is less than 1 g/cm³ and sinks if it is more.',
    'solution = solute + solvent      density = mass ÷ volume      density of water = 1 g/cm³',
    'The solute is the part that dissolves. For floating, compare the density with that of water.',
    'Drop a grape, a coin and a cork into water. Which have a density greater than water?',
    [ ch('Name the part', 'In <b>salt water</b>, what is the salt called?', ['The solvent', 'The solute', 'The solution', 'The residue'], 2, 'Salt is the solute (it dissolves), water is the solvent and the mixture is the solution.'),
      numA('Find the density', 'A wooden block has a mass of <b>200 g</b> and a volume of <b>250 cm³</b>. What is its <b>density</b>?', 0.8, [0, 2, 0.1, 'density (g/cm³)'], '200 ÷ 250 = 0.8 g/cm³.', A.scale, w('200 ÷ 250 = ?')),
      ch('Sink or float?', 'The block\'s density is <b>0.8 g/cm³</b> and water\'s is <b>1 g/cm³</b>. What does the block do in water?', ['It sinks', 'It dissolves', 'It floats', 'It evaporates'], 3, 'It is less dense than water, so it floats.'),
      numA('Half a litre', 'A home rehydration drink uses <b>6 teaspoons of sugar</b> (and half a teaspoon of salt) in <b>1 litre</b> of clean water. How many teaspoons of sugar are needed for <b>half a litre</b>?', 3, [0, 12, 0.5, 'teaspoons of sugar'], 'Half the water needs half the sugar: 6 ÷ 2 = 3 teaspoons.', A.stir, w('6 ÷ 2 = ?')) ]);

  G('S25', 'msreact', '⚖️', 'Factory Balance', 'Chemical Reactions & Conservation of Mass',
    'In a chemical reaction, <b>atoms are rearranged</b> to make new substances; none are created or destroyed. So the <b>total mass of the products equals the total mass of the reactants</b>, and a balanced equation has the same number of each kind of atom on both sides.',
    'mass of reactants = mass of products      2H₂ + O₂ → 2H₂O      C + O₂ → CO₂',
    'Count each kind of atom on both sides. Add up the masses before and after: they must match.',
    'Weigh an unopened fizzy drink, open it, let the gas escape and weigh it again. Where did the mass go?',
    [ numA('Nothing lost', '<b>12 g</b> of carbon burns completely with <b>32 g</b> of oxygen. What <b>mass of carbon dioxide</b> is made?', 44, [0, 60, 1, 'mass of product (g)'], '12 + 32 = 44 g. Mass is conserved in a chemical reaction.', A.flask, w('12 + 32 = ?')),
      ch('What happens to atoms?', 'What happens to the <b>atoms</b> in a chemical reaction?', ['They are destroyed', 'They are rearranged', 'New atoms are created', 'They melt'], 2, 'Atoms are only rearranged into new combinations, which is why mass is conserved.'),
      numA('Balance it', 'Hydrogen burns in oxygen: <b>2H₂ + O₂ → ? H₂O</b>. How many molecules of water are made?', 2, [0, 6, 1, 'molecules of water'], 'There are 4 hydrogen atoms and 2 oxygen atoms on the left. 2 molecules of H₂O use exactly those.', A.gas, v => ['H: 4 → ' + 2 * v + '     O: 2 → ' + v, v === 2]),
      ch('Signs of a reaction', 'Vinegar is poured onto baking soda. What shows that a <b>chemical reaction</b> is taking place?', ['It becomes magnetic', 'Nothing happens', 'It turns to ice', 'Bubbles of gas form'], 4, 'The bubbles are carbon dioxide, a new substance made by the reaction.') ]);

  G('S26', 'msperiodic', '🎈', 'Element Finder', 'The Periodic Table',
    'The <b>periodic table</b> lists the elements in order of <b>atomic number</b> (the number of protons). Elements in the same <b>group</b> (column) have similar properties. Metals are on the left and in the middle, non-metals on the right, and the <b>noble gases</b> in the last column are very unreactive.',
    'atomic number = number of protons      same group → similar properties      last group: noble gases (helium, neon, argon …)',
    'Look at the group to predict how an element behaves. The noble gases at the far right do not react.',
    'Find the symbols of five elements you have at home (for example Fe, Al, Cu, C, O).',
    [ ch('Party balloons', 'Which gas is <b>safe</b> for filling party balloons because it is light and does not burn?', ['Hydrogen', 'Oxygen', 'Chlorine', 'Helium'], 4, 'Helium is a light noble gas that does not react or burn. Hydrogen is light too, but it burns easily.'),
      ch('Same column', 'Elements in the <b>same group</b> (column) of the periodic table have what?', ['Similar properties', 'The same mass', 'The same colour', 'No protons'], 1, 'Elements in a group behave in similar ways, which lets us predict their properties.'),
      numA('Count the protons', '<b>Carbon</b> has atomic number <b>6</b>. How many <b>protons</b> does a carbon atom have?', 6, [0, 20, 1, 'protons'], 'The atomic number is the number of protons, so carbon has 6.', A.table, null),
      ch('Noble gas', 'Which of these elements is a <b>noble gas</b>?', ['Sodium', 'Iron', 'Neon', 'Carbon'], 3, 'Neon is in the last group of the table. It is used in glowing signs because it does not react.') ]);
})();
