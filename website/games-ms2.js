/* ================= MIDDLE SCHOOL · Life science (syllabus-map topics S27–S34, S36–S39) =================
   One game per topic, four rounds each. Rounds are either a slider answer or a four-way choice.
   Every word drawn on the canvas goes through TL(), so the pictures follow the chosen language.
   Topic 35 (adolescence and reproduction) is deliberately not a game. */
(() => {
  const K = window.MSK; if (!K) return;
  const { LANGS, game, rd, fmt, big, note, fill, row, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K;
  const T = s => (window.TL ? TL(s) : s);

  /* ---- the Biology room opens, with one middle-school section ---- */
  const bio = SUBJECTS.find(x => x.id === 'bio'); if (bio) bio.soon = false;
  window.SUB_BIO = { en:'{n} games · life science for grades 6 to 12. Win the game → you have learned the idea.',
    es:'{n} juegos · ciencias de la vida para los grados 6 a 12. Si ganas el juego → ya aprendiste la idea.',
    hi:'{n} खेल · कक्षा 6 से 12 का जीव विज्ञान। खेल जीतिए → विचार सीख लिया।',
    te:'{n} ఆటలు · 6 నుంచి 12 తరగతుల జీవశాస్త్రం. ఆట గెలిస్తే → భావన నేర్చుకున్నట్లే.',
    ta:'{n} விளையாட்டுகள் · 6 முதல் 12 வகுப்புகளுக்கான உயிரியல். விளையாட்டில் வென்றால் → கருத்தைக் கற்றுவிட்டீர்கள்.',
    kn:'{n} ಆಟಗಳು · 6 ರಿಂದ 12ನೇ ತರಗತಿಯ ಜೀವವಿಜ್ಞಾನ. ಆಟ ಗೆದ್ದರೆ → ವಿಚಾರ ಕಲಿತಂತೆ.' };
  window.LIVE_BIO = { en:'Live science', es:'Ciencia en vivo', hi:'लाइव विज्ञान', te:'లైవ్ సైన్స్', ta:'நேரடி அறிவியல்', kn:'ಲೈವ್ ವಿಜ್ಞಾನ' };
  const C = { id:'ms-life', sub:'bio', name:'Middle School · Life Science', icon:'🧬', note:'Grades 6–8 · Classification · Cells · Health · Plants · Heredity · Ecosystems' };
  const CTR = { es:'Secundaria básica · Ciencias de la vida', hi:'माध्यमिक कक्षाएँ · जीव विज्ञान', te:'మాధ్యమిక తరగతులు · జీవశాస్త్రం', ta:'நடுநிலை வகுப்புகள் · உயிரியல்', kn:'ಮಾಧ್ಯಮಿಕ ತರಗತಿಗಳು · ಜೀವವಿಜ್ಞಾನ' };
  if (!CATS.some(x => x.id === C.id)) { CATS.push(C); if (window.CATS_EN) CATS_EN[C.id] = C;
    LANGS.forEach(l => { const L = window.I18N && I18N[l]; if (!L) return; L.ui = L.ui || {}; L.ui.cats = L.ui.cats || {}; if (!L.ui.cats[C.id]) L.ui.cats[C.id] = [CTR[l], C.note]; }); }

  /* ---- round builders ---- */
  const CONTROLS = [{ id:'o', label:'Your pick', options:['—', 'A', 'B', 'C', 'D'], value:0 }, { id:'v', label:'answer', min:0, max:100, step:1, value:0, dec:2 }];
  // four-way choice: k is the correct option, 1–4. Option 0 ("—") means nothing picked yet.
  // text-choice rounds: the four answers slide in one after another when the round opens (all alike, so no answer stands out)
  const CHIN = new WeakMap();
  const choices = (ctx, list, sel) => { const t = ANIM_NOW(), m = CHIN.get(list); if (!m || t - m.last > 0.5) CHIN.set(list, { t0:t, last:t }); else m.last = t;
    const t0 = CHIN.get(list).t0; list.forEach((o, i) => { const k = t ? Math.min(1, Math.max(0, (t - t0 - i * 0.12) / 0.35)) : 1, e = 1 - Math.pow(1 - k, 3);
    ctx.save(); ctx.globalAlpha = e; ctx.translate((1 - e) * 60, 0); drawChoice(ctx, o, i, sel); ctx.restore(); }); };
  const drawChoice = (ctx, o, i, sel) => { const on = sel === i + 1, y = 110 + i * 84; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 130, y, 700, 66, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    if (on) { const k = 0.5 + 0.5 * Math.sin(ANIM_NOW() * 4); ctx.save(); ctx.globalAlpha = 0.25 + 0.45 * k; ctx.strokeStyle = '#ffd54a'; ctx.lineWidth = 4 + 3 * k; U.rr(ctx, 126 - 2 * k, y - 4 - 2 * k, 708 + 4 * k, 74 + 4 * k, 19); ctx.stroke(); ctx.restore(); } // the picked answer glows gently
    const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 158, y + 42, { size: s.length > 52 ? 15 : s.length > 40 ? 17 : 20, color: on ? '#fff' : INK }); };
  const ch = (t, m, opts, k, why) => ({ t, m, why, k, opts, ok:p => p.o === k, miss:() => T('Not yet'), ctl:{ o:{ value:0 } }, ro:p => '<span class="k">' + T('Your pick') + ':</span> <b>' + (p.o ? 'ABCD'[p.o - 1] : '—') + '</b>', _d:(ctx, v, r, p) => choices(ctx, opts, p.o) });
  // numeric round with a row of icons and a live line of working
  const num = (t, m, ans, c, why, icon, line) => rd(t, m, ans, c, why, (ctx, v, r) => { big(ctx, fmt(v), T(r.ctl.v.label), 200); if (icon) row(ctx, icon, 8, 320, 8); if (line) { const x = line(v); note(ctx, x[0], 420, SOFT); } });
  const G = (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, 'ms-life', icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, 'Middle School Science · Grades 6–8');

  // shared with the later batches
  window.MSK2 = { T, CONTROLS, choices, ch, num };

  /* ---- local animation helpers (this file's games only; MSK2 above is unchanged) ---- */
  const now = () => ANIM_NOW();
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x);
  // like num(), but the icon row is replaced by a moving picture anim(ctx, v, t)
  const numA = (t, m, ans, c, why, anim, line) => rd(t, m, ans, c, why, (ctx, v, r) => { big(ctx, fmt(v), T(r.ctl.v.label), 200); anim(ctx, v, now()); if (line) { const x = line(v); note(ctx, x[0], 420, SOFT); } });
  // one emoji at (x, y) (centre-ish), scaled and rotated
  const em = (ctx, ic, x, y, o = {}) => { ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a; ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale((o.flip ? -1 : 1) * (o.sx || o.s || 1), o.sy || o.s || 1); U.text(ctx, ic, 0, 11, { size:o.size || 30, align:'center' }); ctx.restore(); };
  const ROWX = i => 298 + i * 52;   // the eight icon places of the old static row (centres)
  // eight animals walking left across the row (the emojis face left), fading in and out at the ends
  const walk = (ctx, ic, t, speed, bob = 2) => { for (let i = 0; i < 8; i++) { const u = fr(i / 8 + t * speed / 660), x = 820 - u * 660, a = Math.min(1, u / 0.07, (1 - u) / 0.07); em(ctx, ic, x, 309 + bob * Math.sin(t * 8 + i * 1.7), { a }); } };
  // a soft puff (steam, vapour) rising from (x, y) by h px over one loop of period p
  const puff = (ctx, x, y, h, t, p, ph, a0 = 0.5, col = '#9aa3b8') => { const u = fr(t / p + ph); ctx.save(); ctx.globalAlpha = a0 * Math.sin(Math.PI * u); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x + 4 * Math.sin(u * 6 + ph * 9), y - u * h, 3 + 4 * u, 0, TAU); ctx.fill(); ctx.restore(); };
  // fixed seeded numbers (no Math.random in a draw)
  const seed = (n, k) => Array.from({ length:n }, (_, i) => fr(Math.sin((i + 1) * 12.9898 + k * 78.233) * 43758.5453));

  /* ================= S27 · Sorting living things ================= */
  G('S27', 'mssort', '🦉', 'Ranger\'s Field Guide', 'Classification of Living Things',
    'Scientists sort living things into groups by the <b>features they share</b>. Animals with a backbone are <b>vertebrates</b>: fish, amphibians, reptiles, birds and mammals. Animals without one are <b>invertebrates</b>, such as insects (6 legs), spiders (8 legs), worms and snails.',
    'birds: feathers, beak, eggs      mammals: hair, feed young on milk      amphibians: moist skin, water then land      insects: 6 legs      spiders: 8 legs',
    'Look for the one feature that only a single group has: feathers, hair, scales, moist skin, or the number of legs.',
    'Pick three animals near your home and write the features that put each one in its group.',
    [ ch('Feathers and a beak', 'The ranger sees an animal with <b>feathers</b>, a <b>beak</b> and a nest of <b>eggs</b>. Which group does it belong to?', ['Mammal', 'Reptile', 'Bird', 'Fish'], 3, 'Only birds have feathers. They also have beaks and lay eggs.'),
      ch('Water, then land', 'This animal has <b>moist skin</b>. It lives in <b>water when young</b> and on <b>land as an adult</b>. Which group is it?', ['Amphibian', 'Fish', 'Insect', 'Reptile'], 1, 'Frogs and other amphibians start life in water with gills and later live on land. Their skin stays moist.'),
      numA('Count the legs', 'Insects have <b>6 legs</b> and spiders have <b>8 legs</b>. The ranger\'s tray holds <b>4 beetles</b> and <b>5 spiders</b>. How many <b>legs</b> are there altogether?', 64, [0, 100, 1, 'legs'], '4 × 6 = 24 and 5 × 8 = 40. 24 + 40 = 64 legs.', (ctx, v, t) => walk(ctx, '🪲', t, 40), v => ['4 × 6 + 5 × 8 = ?', false]),
      ch('Who has a backbone?', 'Which of these animals is a <b>vertebrate</b> (it has a backbone)?', ['Earthworm', 'Butterfly', 'Snail', 'Snake'], 4, 'A snake is a reptile with a long backbone. Worms, butterflies and snails have no backbone.') ]);

  /* ================= S28 · What makes something alive; life cycles ================= */
  G('S28', 'mscycle', '🦟', 'Mosquito Patrol', 'Living Things & Life Cycles',
    'Living things <b>grow, respire, respond, need food and reproduce</b>. Many animals pass through stages in a <b>life cycle</b>. A mosquito goes from <b>egg → larva → pupa → adult</b>, and the first three stages all live in still water, so removing standing water breaks the cycle.',
    'mosquito: egg → larva → pupa → adult      butterfly: egg → caterpillar → pupa → adult      frog: egg → tadpole → froglet → frog',
    'Ask where each stage lives and what it needs. The stage that cannot move away is the easiest one to stop.',
    'Look for standing water around your home (pots, tyres, coolers) and empty it once a week.',
    [ ch('Put the stages in order', 'Which line shows the <b>mosquito life cycle</b> in the correct order?', ['egg → pupa → larva → adult', 'egg → larva → pupa → adult', 'larva → egg → adult → pupa', 'adult → pupa → larva → egg'], 2, 'The egg hatches into a larva, the larva becomes a pupa, and the adult comes out of the pupa.'),
      numA('Days to an adult', 'The <b>egg</b> stage lasts <b>2 days</b>, the <b>larva</b> stage <b>5 days</b> and the <b>pupa</b> stage <b>2 days</b>. How many days pass from egg to adult?', 9, [0, 20, 1, 'days'], '2 + 5 + 2 = 9 days. Emptying water once a week stops them before they can fly.', (ctx, v, t) => { ctx.fillStyle = '#cfe6f7'; U.rr(ctx, 270, 346, 420, 16, 8); ctx.fill(); // still water under hovering adults
          for (let k = 0; k < 3; k++) { const u = fr(t / 3 + k / 3); ctx.save(); ctx.globalAlpha = 0.6 * (1 - u); ctx.strokeStyle = '#5b8fd0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(340 + k * 140, 354, 6 + 30 * u, 2 + 4 * u, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
          for (let i = 0; i < 8; i++) em(ctx, '🦟', ROWX(i) + 10 * Math.sin(t * 1.7 + i * 2), 300 + 6 * Math.sin(t * 2.3 + i * 1.3)); }, v => ['2 + 5 + 2 = ?', false]),
      ch('Break the cycle', 'Eggs, larvae and pupae all live in <b>still water</b>. What is the best way to stop mosquitoes in a town?', ['Leave the street lights on', 'Plant more flowers', 'Spray perfume indoors', 'Empty standing water every week'], 4, 'With no still water, the eggs, larvae and pupae cannot survive, so no new adults appear.'),
      ch('Is it alive?', 'Living things grow, respire and can reproduce. Which of these is <b>alive</b>?', ['A seed', 'A river', 'A candle flame', 'A cloud'], 1, 'A seed respires slowly and can grow into a plant that makes more seeds. The others move or change but are not alive.') ]);

  /* ================= S29 · Food, nutrients, balanced diet ================= */
  G('S29', 'msfood', '🍱', 'Lunch Planner', 'Food, Nutrients & a Balanced Diet',
    'Food gives us <b>carbohydrates and fats</b> for energy, <b>proteins</b> to build and repair the body, and <b>vitamins, minerals, fibre and water</b> to keep it working. A <b>balanced diet</b> has all of these in the right amounts.',
    'carbohydrates and fats → energy      proteins → growth and repair      vitamins and minerals → protection      percent = part ÷ whole × 100',
    'Check that the plate has an energy food, a protein food, and vegetables or fruit.',
    'Read the label on one packaged snack and find how much sugar is in one serving.',
    [ ch('Body builder', 'Which nutrient mainly <b>builds and repairs</b> the body?', ['Carbohydrates', 'Proteins', 'Fats', 'Water'], 2, 'Proteins (from pulses, milk, eggs, fish and meat) build muscles and repair the body.'),
      ch('Balance the plate', 'A school lunch has <b>rice, dal and curd</b>. Which addition makes it more balanced?', ['More rice', 'A sweet fizzy drink', 'A vegetable salad', 'Fried chips'], 3, 'The plate already has energy and protein foods. Vegetables add the missing vitamins, minerals and fibre.'),
      numA('Energy left', 'The lunch should give <b>600 kcal</b>. Rice gives <b>250</b>, dal <b>150</b> and vegetables <b>80</b>. How many kcal are left for fruit and curd?', 120, [0, 300, 10, 'kcal left'], '250 + 150 + 80 = 480. 600 − 480 = 120 kcal.', (ctx, v, t) => { for (let i = 0; i < 8; i++) { em(ctx, '🍚', ROWX(i), 309); for (let k = 0; k < 2; k++) puff(ctx, ROWX(i), 292, 32, t, 2.4, i * 0.37 + k * 0.5, 0.45); } }, v => ['250 + 150 + 80 + ' + v + ' = ' + (480 + v) + ' kcal', 480 + v === 600]),
      numA('Read the label', 'A snack label says <b>8 g of sugar</b> in a <b>20 g</b> serving. What <b>percentage</b> of the snack is sugar?', 40, [0, 100, 5, 'per cent sugar'], '8 ÷ 20 = 0.4, which is 40%. That is a very sugary snack.', (ctx, v, t) => { for (let i = 0; i < 8; i++) em(ctx, '🍬', ROWX(i), 309, { rot:0.25 * Math.sin(t * 1.5 + i) }); }, v => [v + '% × 20 g = ' + fmt(v / 100 * 20) + ' g', v === 40]) ]);

  /* ================= S30 · Cells and the microscope ================= */
  G('S30', 'mscell', '🔬', 'Cell Detective', 'Cells & the Microscope',
    'All living things are made of <b>cells</b>. Every cell has a <b>membrane</b>, <b>cytoplasm</b> and (in plants and animals) a <b>nucleus</b> that controls it. <b>Plant cells</b> also have a <b>cell wall</b>, <b>chloroplasts</b> and a large vacuole. A microscope\'s total magnification is the eyepiece power times the objective power.',
    'total magnification = eyepiece × objective      image size = real size × magnification      plant cell: wall + chloroplasts',
    'Plant or animal? Look for a cell wall and green chloroplasts. For magnification, multiply the two lens powers.',
    'Look at an onion skin or a leaf through a magnifying glass and sketch what you see.',
    [ numA('Set the microscope', 'The <b>eyepiece</b> magnifies <b>10×</b> and the <b>objective lens</b> magnifies <b>40×</b>. What is the <b>total magnification</b>?', 400, [0, 1000, 50, 'total magnification (×)'], '10 × 40 = 400×.', (ctx, v, t) => { for (let i = 0; i < 8; i++) { em(ctx, '🔬', ROWX(i), 309); const u = fr(t / 1.6 + i * 0.13); ctx.save(); ctx.globalAlpha = 0.8 * Math.sin(Math.PI * u); ctx.fillStyle = '#ffd54a'; ctx.beginPath(); ctx.arc(ROWX(i) + 2, 334 - u * 44, 4, 0, TAU); ctx.fill(); ctx.restore(); } }, v => ['10 × 40 = ?', false]),
      ch('Plant or animal?', 'The cells in the sample have a <b>cell wall</b> and green <b>chloroplasts</b>. What are they?', ['Animal cells', 'Red blood cells', 'Viruses', 'Plant cells'], 4, 'Only plant cells have both a cell wall and chloroplasts. Animal cells have neither.'),
      ch('The control centre', 'Which part <b>controls the cell</b> and holds its genetic material?', ['Nucleus', 'Cell membrane', 'Cytoplasm', 'Vacuole'], 1, 'The nucleus holds the genetic material and directs what the cell does.'),
      numA('How big does it look?', 'A cell is <b>0.05 mm</b> wide. Under <b>400×</b> magnification, how wide does it <b>appear</b>, in mm?', 20, [0, 50, 1, 'apparent width (mm)'], '0.05 × 400 = 20 mm.', (ctx, v, t) => { for (let i = 0; i < 8; i++) { const w = 0.08 * Math.sin(t * 2 + i * 1.1); em(ctx, '🦠', ROWX(i) + 4 * Math.sin(t * 0.9 + i), 309, { sx:1 + w, sy:1 - w }); } }, v => ['0.05 mm × 400 = ?', false]) ]);

  /* ================= S31 · Microbes ================= */
  G('S31', 'msmicrobe', '🥛', 'Curd Maker', 'Microbes: Helpful & Harmful',
    'Microbes are living things too small to see: <b>bacteria, fungi (such as yeast), protozoa, algae</b> and viruses. Many are helpful: <b>Lactobacillus</b> bacteria turn milk into curd and <b>yeast</b> makes dough rise by releasing carbon dioxide. Others spoil food or cause disease, and they multiply fastest when it is warm and moist.',
    'milk + Lactobacillus (warm) → curd      sugar + yeast → carbon dioxide + alcohol      cold slows microbes down',
    'Helpful microbes need the right warmth. Harmful ones are kept away by cold, cleanliness and closed containers.',
    'Set curd at home and note how long it takes on a warm day and on a cool day.',
    [ ch('Who makes curd?', 'Which microbe turns <b>milk into curd</b>?', ['Yeast', 'A virus', 'Lactobacillus bacteria', 'Algae'], 3, 'Lactobacillus bacteria change milk sugar into lactic acid, which sets the milk into curd.'),
      numA('Warm, not hot', 'Lactobacillus grows fastest between <b>35 °C and 45 °C</b>. Set the milk to the <b>middle</b> of that range.', 40, [0, 100, 1, 'milk temperature (°C)', 20], 'The middle of 35 and 45 is 40 °C. Much hotter kills the bacteria, and much colder slows them.', (ctx, v, t) => { const a = 0.1 + 0.5 * Math.max(0, Math.min(1, v / 100)); for (let i = 0; i < 8; i++) { em(ctx, '🥛', ROWX(i), 309); for (let k = 0; k < 2; k++) puff(ctx, ROWX(i), 290, 32, t, 2.6, i * 0.29 + k * 0.5, a); } }, v => [T(v < 35 ? 'too cold: the bacteria grow slowly' : v > 45 ? 'too hot: the bacteria die' : 'inside the best range'), v >= 35 && v <= 45]),
      ch('Keep food safe', 'Which choice keeps <b>harmful microbes</b> out of cooked food for the longest time?', ['Leave it open on the table', 'Keep it in a closed box in the fridge', 'Keep it in a warm cupboard', 'Add a little water'], 2, 'Cold slows microbes down and a closed box keeps new ones out.'),
      ch('Why dough rises', 'Yeast makes bread dough rise because it releases which gas?', ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'], 2, 'Yeast feeds on sugar and releases carbon dioxide. The gas bubbles puff up the dough.') ]);

  /* ================= S32 · Health, disease spread, immunity ================= */
  G('S32', 'msoutbreak', '🧼', 'Outbreak Stopper', 'Health, How Disease Spreads & Immunity',
    'Infectious diseases are caused by <b>germs</b> that pass from person to person through <b>air, water, food, touch or insects</b>. One case can quickly become many. <b>Hand washing, clean water</b> and covering coughs block the spread, and a <b>vaccine</b> trains the immune system to recognise a germ before it attacks.',
    'cases doubling each day: 1, 2, 4, 8, 16 …      vaccinated % = vaccinated ÷ total × 100',
    'Find how the germ travels, then block that path. For doubling, multiply by 2 for each day.',
    'Wash your hands with soap for 20 seconds before meals for one week and teach one other person to do the same.',
    [ numA('How fast it grows', 'On <b>day 1</b> there is <b>1</b> new case of a cold. Each day the number of new cases <b>doubles</b>. How many new cases are there on <b>day 5</b>?', 16, [0, 40, 1, 'new cases on day 5'], '1, 2, 4, 8, 16: doubling four times gives 16.', (ctx, v, t) => { for (let i = 0; i < 8; i++) { em(ctx, '🤧', ROWX(i), 309); for (let k = 0; k < 4; k++) { const u = fr(t / 2.5 + i * 0.21 + k * 0.07); ctx.save(); ctx.globalAlpha = 0.7 * (1 - u); ctx.fillStyle = '#5b8fd0'; ctx.beginPath(); ctx.arc(ROWX(i) + 10 + u * 22, 306 + (k - 1.5) * u * 7, 2.2, 0, TAU); ctx.fill(); ctx.restore(); } } }, v => ['1 → 2 → 4 → 8 → ?', false]),
      ch('Dirty water', 'A disease is spreading through <b>dirty drinking water</b>. What is the best action?', ['Boil or filter the water', 'Close all the windows', 'Wear sunglasses', 'Eat less food'], 1, 'Boiling or filtering removes or kills the germs in the water, which blocks the path they travel by.'),
      ch('How a vaccine works', 'How does a <b>vaccine</b> protect you?', ['It cools a fever', 'It kills every germ in the air', 'It is a strong antibiotic', 'It trains the immune system to recognise the germ'], 4, 'A vaccine shows the body a harmless piece or form of the germ, so the immune system is ready when the real germ arrives.'),
      numA('Class cover', 'In a class of <b>40</b> students, <b>30</b> are vaccinated. What <b>percentage</b> of the class is protected?', 75, [0, 100, 5, 'per cent vaccinated'], '30 ÷ 40 = 0.75, which is 75%.', (ctx, v, t) => { for (let i = 0; i < 8; i++) em(ctx, '🧒', ROWX(i), 309 + 1.5 * Math.sin(t * 2 + i)); for (let k = 0; k < 6; k++) { const u = fr(t / 7 + k / 6); ctx.save(); ctx.globalAlpha = 0.7 * Math.sin(Math.PI * u); ctx.fillStyle = '#8bb34a'; ctx.beginPath(); ctx.arc(250 + u * 460, 272 + 7 * Math.sin(u * 9 + k), 4, 0, TAU); ctx.fill(); ctx.restore(); } }, v => [v + '% × 40 = ' + fmt(v / 100 * 40), v === 75]) ]);

  /* ================= S33 · Human body systems ================= */
  G('S33', 'msbody', '🏃', 'Race Day Body', 'Human Body Systems',
    'The body\'s systems work as a team. The <b>digestive system</b> breaks food into nutrients, the <b>respiratory system</b> brings oxygen into the lungs, and the <b>circulatory system</b> (heart and blood) carries both to every muscle. During exercise the heart and lungs work faster to keep up.',
    'pulse per minute = beats in 15 s × 4      lungs: oxygen in, carbon dioxide out      heart pumps blood to every cell',
    'Follow the journey: food through the gut, oxygen through the lungs, then both through the blood.',
    'Count your pulse for 15 seconds while resting and again after one minute of jumping. Multiply each by 4.',
    [ numA('Check the pulse', 'A runner counts <b>18 beats</b> in <b>15 seconds</b> before the race. What is her pulse in <b>beats per minute</b>?', 72, [0, 200, 1, 'beats per minute'], 'A minute is 4 × 15 seconds, so 18 × 4 = 72 beats per minute.', (ctx, v, t) => { for (let i = 0; i < 8; i++) { const p = fr(t * 0.9 + i * 0.11), b = Math.pow(Math.max(0, Math.sin(TAU * p)), 6) + 0.6 * Math.pow(Math.max(0, Math.sin(TAU * (p - 0.17))), 6); em(ctx, '❤️', ROWX(i), 309, { s:1 + 0.12 * b }); } }, v => ['18 × 4 = ?', false]),
      ch('Delivery service', 'Which body system <b>carries oxygen and food</b> to the muscles?', ['Digestive system', 'Skeletal system', 'Circulatory system', 'Nervous system'], 3, 'The heart pumps blood through the blood vessels, and the blood carries oxygen and nutrients to every cell.'),
      ch('Where oxygen enters', 'In which organ does oxygen pass <b>from the air into the blood</b>?', ['Stomach', 'Lungs', 'Kidneys', 'Heart'], 2, 'In the tiny air sacs of the lungs, oxygen moves into the blood and carbon dioxide moves out.'),
      numA('Heart in the race', 'At rest the heart beats <b>70</b> times a minute. In the race it beats <b>150</b> times a minute. How many <b>more</b> beats per minute is that?', 80, [0, 150, 5, 'extra beats per minute'], '150 − 70 = 80 more beats each minute, to send more oxygen to the muscles.', (ctx, v, t) => walk(ctx, '🏃', t, 90, 3), v => ['70 + ' + v + ' = ' + (70 + v), v === 80]) ]);

  /* ================= S34 · Plant processes ================= */
  G('S34', 'msplant', '🌿', 'Greenhouse Grower', 'Photosynthesis & Transport in Plants',
    'In <b>photosynthesis</b>, green leaves use <b>light</b> to turn <b>carbon dioxide and water</b> into <b>sugar</b>, releasing <b>oxygen</b>. <b>Xylem</b> tubes carry water and minerals up from the roots; <b>phloem</b> tubes carry the sugar to the rest of the plant.',
    'carbon dioxide + water —light, chlorophyll→ sugar + oxygen      xylem: water up      phloem: food around',
    'A plant needs light, water and carbon dioxide together. If one is missing, growth slows.',
    'Cover one leaf of a potted plant with dark paper for a week and compare it with the other leaves.',
    [ ch('Raw materials', 'Using light, a plant makes its food from which <b>two raw materials</b>?', ['Oxygen and sugar', 'Soil and oxygen', 'Nitrogen and sugar', 'Carbon dioxide and water'], 4, 'Leaves take in carbon dioxide from the air and water from the roots, and use light to make sugar.'),
      ch('The gas we breathe', 'Which gas do plants <b>release</b> during photosynthesis?', ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'], 1, 'Oxygen is released as plants make sugar. Animals and people breathe it in.'),
      ch('Water pipes', 'Which tubes carry <b>water up</b> from the roots to the leaves?', ['Phloem', 'Stomata', 'Xylem', 'Root hairs'], 3, 'Xylem carries water and minerals upward. Phloem carries food made in the leaves.'),
      numA('Ready to harvest', 'With good light, water and air, a crop grows <b>3 cm a day</b>. How many days does it take to grow from <b>6 cm</b> to <b>30 cm</b>?', 8, [0, 20, 1, 'days'], 'It must grow 30 − 6 = 24 cm. 24 ÷ 3 = 8 days.', (ctx, v, t) => { for (let k = 0; k < 10; k++) { const u = fr(t / 1.8 + k * 0.37), x = 282 + k * 44; ctx.save(); ctx.globalAlpha = 0.7 * Math.sin(Math.PI * u); ctx.strokeStyle = '#f2c230'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, 258 + u * 26); ctx.lineTo(x - 2, 266 + u * 26); ctx.stroke(); ctx.restore(); } // sunlight falls on the leaves
          for (let i = 0; i < 8; i++) { ctx.save(); ctx.translate(ROWX(i), 324); ctx.rotate(0.07 * Math.sin(t * 1.3 + i * 0.6)); U.text(ctx, '🌱', 0, -4, { size:30, align:'center' }); ctx.restore(); } }, v => ['6 + 3 × ' + v + ' = ' + (6 + 3 * v) + ' cm', 6 + 3 * v === 30]) ]);

  /* ================= S36 · Heredity ================= */
  const punnett = (ctx, a, b, v, lab) => { const x0 = 330, y0 = 150, s = 110; ctx.lineWidth = 2;
    for (let i = 0; i < 2; i++) { U.text(ctx, a[i], x0 + s * i + s / 2, y0 - 16, { align:'center', size:26, color:BLU }); U.text(ctx, b[i], x0 - 30, y0 + s * i + s / 2 + 9, { align:'center', size:26, color:ORG }); }
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const g = [a[i], b[j]].sort().join(''), tall = g.indexOf('T') >= 0; ctx.fillStyle = tall ? '#cfeccf' : '#fde2c8'; ctx.fillRect(x0 + s * i, y0 + s * j, s, s); ctx.strokeStyle = '#7b6aa8'; ctx.strokeRect(x0 + s * i, y0 + s * j, s, s); U.text(ctx, g, x0 + s * i + s / 2, y0 + s * j + s / 2 + 10, { align:'center', size:28, color:INK }); }
    // each parent's gene copies travel into the boxes: one copy from the top parent, one from the side parent
    const u = fr(now() / 3), e = u * u * (3 - 2 * u); ctx.save(); ctx.globalAlpha = 0.55 * Math.sin(Math.PI * u);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const bx = x0 + s * i, by = y0 + s * j;
      const lerp = (p, q) => p + (q - p) * e;
      U.text(ctx, a[i], lerp(bx + s / 2, bx + 24), lerp(y0 - 16, by + 30), { align:'center', size:20, color:BLU });
      U.text(ctx, b[j], lerp(x0 - 30, bx + 24), lerp(by + s / 2 + 9, by + s - 12), { align:'center', size:20, color:ORG }); }
    ctx.restore();
    U.text(ctx, T('T = tall (dominant)   ·   t = short'), 480, y0 + 2 * s + 40, { align:'center', size:16, color:SOFT }); U.text(ctx, T(lab) + ': ' + v + '%', 480, y0 + 2 * s + 78, { align:'center', size:22, color:VIO }); };
  G('S36', 'msgene', '🫛', 'Pea Breeder', 'Heredity & Punnett Squares',
    'Each parent passes on <b>one copy of each gene</b>. A <b>dominant</b> version (T) shows even when there is only one copy; a <b>recessive</b> version (t) shows only when both copies are recessive. A <b>Punnett square</b> lists every combination the offspring can get and how likely each one is.',
    'TT and Tt → tall      tt → short      Tt × Tt → 1 TT : 2 Tt : 1 tt      each box = 25%',
    'Fill in the four boxes. Any box with a capital T is tall. Each box is one quarter, or 25%.',
    'Ask family members whether they can roll their tongue, and see how the trait runs in the family.',
    [ rd('Two mixed parents', 'Tall (<b>T</b>) is dominant over short (<b>t</b>). A farmer crosses <b>Tt × Tt</b>. What <b>percentage</b> of the offspring are expected to be <b>tall</b>?', 75, [0, 100, 25, 'tall offspring'], 'The boxes are TT, Tt, Tt and tt. Three of the four have a T, so 75% are tall.', (ctx, v) => punnett(ctx, 'Tt', 'Tt', v, 'tall offspring')),
      rd('Mixed and short', 'Now the farmer crosses <b>Tt × tt</b>. What percentage of the offspring are expected to be <b>short</b>?', 50, [0, 100, 25, 'short offspring'], 'The boxes are Tt, Tt, tt and tt. Two of the four are tt, so 50% are short.', (ctx, v) => punnett(ctx, 'Tt', 'tt', v, 'short offspring')),
      ch('Name the gene', 'A plant with the genes <b>Tt</b> is tall, so the T version hides the t version. What is the <b>T</b> version called?', ['Recessive', 'A mutation', 'A chromosome', 'Dominant'], 4, 'A dominant version shows its effect even with only one copy present.'),
      rd('Pure tall and pure short', 'The farmer crosses <b>TT × tt</b>. What percentage of the offspring are expected to be <b>tall</b>?', 100, [0, 100, 25, 'tall offspring'], 'Every box is Tt. Each has one dominant T, so 100% are tall.', (ctx, v) => punnett(ctx, 'TT', 'tt', v, 'tall offspring')) ]);

  /* ================= S37 · Food webs, energy flow ================= */
  // energy moves up the pyramid as dots: at each step only one dot in ten carries on, the rest leave as heat
  const qb = (p, q, c, u) => [(1 - u) * (1 - u) * p[0] + 2 * u * (1 - u) * c[0] + u * u * q[0], (1 - u) * (1 - u) * p[1] + 2 * u * (1 - u) * c[1] + u * u * q[1]];
  const WEBA = [[836, 362], [696, 272], [860, 290]], WEBB = [[696, 262], [586, 186], [700, 200]];
  const webFlow = (ctx, t) => { [WEBA, WEBB].forEach(([p, q, c], s) => { ctx.save(); ctx.strokeStyle = 'rgba(120,110,160,.35)'; ctx.lineWidth = 2; ctx.setLineDash([5, 6]); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(c[0], c[1], q[0], q[1]); ctx.stroke(); ctx.restore();
    for (let k = 0; k < 10; k++) { const u = fr(t / 3 + k / 10 + s * 0.05); let x, y, col = '#f2b705', a = 1;
      if (k === 0 || u < 0.5) [x, y] = qb(p, q, c, u); else { const h = (u - 0.5) / 0.5; [x, y] = qb(p, q, c, 0.5); x += 40 * h + 6 * Math.sin(k * 2); y += -18 * h + (k - 5) * 5 * h; col = '#e0603a'; a = 1 - h; }
      if (k === 0 && u > 0.85) a = (1 - u) / 0.15; if (u < 0.08) a = Math.min(a, u / 0.08);
      ctx.save(); ctx.globalAlpha = 0.9 * a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 4, 0, TAU); ctx.fill(); ctx.restore(); } }); };
  G('S37', 'msweb', '🐸', 'Pond Web', 'Food Webs & Energy Flow',
    '<b>Producers</b> (plants) make food from sunlight. <b>Consumers</b> eat plants or other animals, and <b>decomposers</b> return nutrients from dead things to the soil. Only about <b>one tenth</b> of the energy passes on at each step of a food chain, so removing one link changes the numbers of everything connected to it.',
    'producer → herbivore → carnivore → top carnivore      energy passed on at each step ≈ 10%',
    'Ask "who eats whom?". If a predator goes, its prey increases first. For energy, divide by 10 at each step.',
    'Draw a food chain with four links for a pond, field or garden near you.',
    [ ch('Start of the chain', 'In the chain <b>grass → grasshopper → frog → snake</b>, which one is the <b>producer</b>?', ['Grasshopper', 'Frog', 'Grass', 'Snake'], 3, 'Grass makes its own food from sunlight. Everything else in the chain is a consumer.'),
      rd('Energy for the frog', 'Pond plants hold <b>10,000 kJ</b> of energy. About <b>one tenth</b> passes on at each step. How much reaches the <b>frogs</b>, two steps up (plants → insects → frogs)?', 100, [0, 2000, 50, 'energy reaching frogs (kJ)'], 'Insects get 10,000 ÷ 10 = 1000 kJ. Frogs get 1000 ÷ 10 = 100 kJ.',
        (ctx, v) => { [['🌿', 10000, 700, GRN], ['🦗', 1000, 420, ORG], ['🐸', v, 200, BLU]].forEach(([ic, e, w, col], i) => { ctx.fillStyle = col; U.rr(ctx, 480 - w / 2, 330 - i * 90, w, 70, 10); ctx.fill(); U.text(ctx, ic + '  ' + fmt(e) + ' kJ', 480, 374 - i * 90, { align:'center', size:22, color:'#fff' }); }); note(ctx, '÷ 10   ·   ÷ 10', 450); webFlow(ctx, now()); }),
      ch('The frogs vanish', 'The pond loses all its <b>frogs</b>. Frogs eat insects. What happens <b>first</b>?', ['Insect numbers go up', 'Insect numbers go down', 'The plants disappear at once', 'Nothing changes'], 1, 'With no frogs eating them, more insects survive, so their numbers rise. Later the plants they eat may suffer.'),
      ch('Nature\'s recyclers', 'Which living things return nutrients from <b>dead plants and animals</b> to the soil?', ['Producers', 'Decomposers', 'Herbivores', 'Carnivores'], 2, 'Decomposers such as fungi and bacteria break down dead material and release its nutrients.') ]);

  /* ================= S38 · Populations, habitats, biodiversity ================= */
  G('S38', 'mspop', '🐅', 'Tiger Reserve', 'Populations, Habitats & Biodiversity',
    'A <b>population</b> is all the members of one species in a place. Its size depends on <b>food, water, space and predators</b>. Predator and prey numbers rise and fall together. <b>Biodiversity</b>, the variety of living things, stays high when habitats are large, connected and protected.',
    'prey needed = predators × prey each      space each = area ÷ number      less prey → fewer predators later',
    'Check whether the habitat has enough food and space for the number of animals in it.',
    'List the different birds you see in one week. More kinds means more biodiversity.',
    [ numA('Food for the tigers', 'One tiger needs about <b>50 deer</b> a year. The reserve has <b>12 tigers</b>. How many deer do they need each year?', 600, [0, 1000, 10, 'deer needed each year'], '12 × 50 = 600 deer a year.', (ctx, v, t) => walk(ctx, '🦌', t, 110, 3), v => ['12 × 50 = ?', false]),
      numA('Room to roam', 'The reserve covers <b>800 km²</b> and has <b>40 tigers</b>. How much space is that <b>for each tiger</b>?', 20, [0, 100, 1, 'km² for each tiger'], '800 ÷ 40 = 20 km² each.', (ctx, v, t) => walk(ctx, '🐅', t, 35), v => ['40 × ' + v + ' = ' + 40 * v + ' km²', 40 * v === 800]),
      ch('Fewer deer', 'Disease sharply cuts the number of <b>deer</b>. What happens to the <b>tiger</b> population after a while?', ['It rises', 'It stays the same', 'Tigers start eating grass', 'It falls'], 4, 'With less prey, some tigers starve or move away, so their numbers fall.'),
      ch('Protect the variety', 'Which action best protects <b>biodiversity</b> around the reserve?', ['Clear the forest for one crop', 'Keep forest corridors that link habitats', 'Remove all predators', 'Release animals from other countries'], 2, 'Corridors let animals move, find food and mates, and keep many species alive.') ]);

  /* ================= S39 · Evolution ================= */
  G('S39', 'msevolve', '🪲', 'Beetle Survivors', 'Fossils, Adaptation & Natural Selection',
    'Individuals of a species <b>vary</b>. Those whose features suit the surroundings are more likely to <b>survive and have offspring</b>, so helpful features become more common over generations. This is <b>natural selection</b>. <b>Fossils</b> in rock layers record how life has changed: deeper layers are older.',
    'variation + survival of the best suited + inheritance → change over generations      deeper rock layer → older fossil',
    'Ask which variety is hardest for the predator to find, or best suited to the new conditions. That variety leaves the most offspring.',
    'Find an animal whose colour matches where it lives and explain how that helps it.',
    [ ch('After the fire', 'A fire turns the forest floor <b>dark</b>. Birds eat the beetles they can <b>see</b>. Which beetles survive best?', ['Bright yellow beetles', 'Dark brown beetles', 'White beetles', 'Light green beetles'], 2, 'Dark beetles are hardest to see on dark ground, so more of them survive and breed.'),
      numA('Count the survivors', 'There are <b>20 dark</b> and <b>80 light</b> beetles. Birds eat <b>10% of the dark</b> ones and <b>50% of the light</b> ones. How many beetles <b>survive</b> altogether?', 58, [0, 100, 1, 'surviving beetles'], '18 dark survive (20 − 2) and 40 light survive (80 − 40). 18 + 40 = 58.', (ctx, v, t) => walk(ctx, '🪲', t, 40), v => ['(20 − 2) + (80 − 40) = ?', false]),
      ch('Reading the rocks', 'In undisturbed rock, fossils found in <b>deeper layers</b> are usually what?', ['Older', 'Younger', 'The same age', 'Not real fossils'], 1, 'New layers settle on top of old ones, so the deepest layers and their fossils are the oldest.'),
      ch('Germs that resist', 'After an antibiotic is used, a few bacteria survive and multiply. Why?', ['The bacteria learned to hide', 'The antibiotic fed them', 'They were not bacteria', 'A few already had a feature that resists it'], 4, 'A few bacteria already had a resistant feature. They survive, multiply and pass it on. That is natural selection.') ]);
})();
