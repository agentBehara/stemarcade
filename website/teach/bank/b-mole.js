// Practice bank: the mole, Avogadro's number and molar mass. Particle counts are asked "in units of 10²³" so they can be typed.
// Format: /home/claude/t/bank/BANK-FORMAT.md
(function(){
const J = '⁠', F = s => s.replace(/[A-Za-z]{3,}/g, w => w[0] + w.slice(1).replace(/[A-Z]/g, c => J + c));   // word joiner keeps NaOH, CaCO₃ … from reading as Latin words
const AR = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, S: 32, Cl: 35.5, Ca: 40, Fe: 56, Cu: 64 };
// [formula, [[element, count], …]]
const CMP = [['H₂O', [['H', 2], ['O', 1]]], ['CO₂', [['C', 1], ['O', 2]]], ['NH₃', [['N', 1], ['H', 3]]], ['CH₄', [['C', 1], ['H', 4]]], ['NaOH', [['Na', 1], ['O', 1], ['H', 1]]],
  ['MgO', [['Mg', 1], ['O', 1]]], ['SO₂', [['S', 1], ['O', 2]]], ['CaCO₃', [['Ca', 1], ['C', 1], ['O', 3]]], ['H₂SO₄', [['H', 2], ['S', 1], ['O', 4]]], ['C₂H₆', [['C', 2], ['H', 6]]], ['Al₂O₃', [['Al', 2], ['O', 3]]]];
const molar = c => c.reduce((s, [e, k]) => s + AR[e] * k, 0);
const terms = c => c.map(([e, k]) => k > 1 ? k + ' × ' + AR[e] : String(AR[e])).join(' + ');
const given = c => c.map(([e]) => e + ' = ' + AR[e]).join(', ');
const METAL = [['Fe', 56], ['Cu', 64], ['Mg', 24], ['Al', 27], ['Ca', 40], ['C', 12]];
const r4 = x => Math.round(x * 10000) / 10000;
const M = {
  s1: 'n = m ÷ M = {m} ÷ {M} = {n} mol', s2: 'N = n × Nₐ = {n} × 6.022 × 10²³ = {N} × 10²³', s3: 'M({f}) = {t} = {M} g/mol',
  s5: 'n({f}) = {m} ÷ {M} = {n} mol', s6a: 'n = N ÷ Nₐ = {N} × 10²³ ÷ (6.022 × 10²³) = {n} mol', s6b: 'm = n × M = {n} × {M} = {m} g',
  s7: '{f}: {m} ÷ {M} = {n} mol',
};
TB_BANK.mole = {
  g: [
    { lv: 1, f(R) { const [f, c] = R.pick(CMP), Mm = molar(c), n = R.pick([0.1, 0.25, 0.5, 2, 3, 4, 5]), m = r4(n * Mm);
      return { q: ['q1', { m, f: F(f), M: Mm }], a: n, u: 'mol', h: ['h1'], st: [['s1', { m, M: Mm, n }]] }; } },
    { lv: 1, f(R) { const n = R.pick([0.25, 0.5, 1.5, 2, 3, 5]), N = r4(n * 6.022), [f] = R.pick(CMP);
      return { q: ['q2', { n, f: F(f) }], a: N, u: '× 10²³', h: ['h2'], st: [['s2', { n, N }]] }; } },
    { lv: 2, f(R) { const [f, c] = R.pick(CMP.slice(4)), Mm = molar(c);
      return { q: ['q3', { f: F(f), g: given(c) }], a: Mm, u: 'g/mol', h: ['h3'], st: [['s3', { f: F(f), t: terms(c), M: Mm }]] }; } },
    { lv: 2, f(R) { const [f, c] = R.pick(CMP), Mm = molar(c), n = R.pick([0.5, 2, 3, 0.25]), m = r4(n * Mm), N = r4(n * 6.022);
      return { q: ['q4', { m, f: F(f), M: Mm }], a: N, u: '× 10²³', h: ['h4'], st: [['s1', { m, M: Mm, n }], ['s2', { n, N }]] }; } },
    { lv: 3, f(R) { const [f, c] = R.pick(CMP.filter(x => x[1].some(e => e[1] > 1))), Mm = molar(c), [el, k] = c.find(e => e[1] > 1), n = R.pick([0.5, 1, 2, 0.25]), m = r4(n * Mm), na = n * k, N = r4(na * 6.022);
      return { q: ['q5', { m, f: F(f), el, M: Mm }], a: N, u: '× 10²³', h: [['h5', { f: F(f), el, k }]], st: [['s5', { f: F(f), m, M: Mm, n }], ['s5b', { f: F(f), el, k, n, na }], ['s2', { n: na, N }]] }; } },
    { lv: 3, f(R) { const [el, Ar] = R.pick(METAL), n = R.pick([0.25, 0.5, 1.5, 2, 3]), N = r4(n * 6.022), m = r4(n * Ar);
      return { q: ['q6', { N, el, M: Ar }], a: m, u: 'g', h: ['h6'], st: [['s6a', { N, n }], ['s6b', { n, M: Ar, m }]] }; } },
    { lv: 3, f(R) { const [A, B] = R.shuffle(CMP).slice(0, 2), MA = molar(A[1]), MB = molar(B[1]), nA = R.pick([0.5, 1, 2, 3]), nB = R.r() < 0.25 ? nA : R.pick([0.5, 1, 2, 3, 4].filter(x => x !== nA)),
        mA = r4(nA * MA), mB = r4(nB * MB), o = [F(A[0]), F(B[0]), 'same'], ans = nA === nB ? 2 : nA > nB ? 0 : 1;
      return { q: ['q7', { mA, A: F(A[0]), MA, mB, B: F(B[0]), MB }], o, a: ans, h: ['h7'], st: [['s7', { f: F(A[0]), m: mA, M: MA, n: nA }], ['s7', { f: F(B[0]), m: mB, M: MB, n: nB }], [o[ans] === 'same' ? 's7s' : 's7m', { f: o[ans] }]] }; } },
  ],
  c: [
    { q: 'c1q', o: ['c1a', 'c1b', 'c1c', 'c1d'], a: 2, e: 'c1e' },
    { q: 'c2q', o: ['c2a', 'c2b', 'c2c', 'c2d'], a: 1, e: 'c2e' },
    { q: 'c3q', o: ['c3a', 'c3b', 'c3c', 'c3d'], a: 3, e: 'c3e' },
    { q: 'c4q', o: ['c4a', 'c4b', 'c4c', 'c4d'], a: 0, e: 'c4e' },
  ],
  s: {
    en: { ...M,
      q1: 'How many moles are in {m} g of {f}? (M = {M} g/mol)', h1: 'Moles = mass ÷ molar mass.',
      q2: 'How many molecules are in {n} mol of {f}? Give the answer in units of 10²³. (Nₐ = 6.022 × 10²³ per mol)', h2: 'Particles = moles × Avogadro’s number.',
      q3: 'Work out the molar mass of {f}. ({g})', h3: 'Add up the atomic mass of every atom in the formula.',
      q4: 'How many molecules are in {m} g of {f}? (M = {M} g/mol, Nₐ = 6.022 × 10²³ per mol.) Give the answer in units of 10²³.', h4: 'Mass → moles → particles.',
      q5: 'How many {el} atoms are in {m} g of {f}? (M = {M} g/mol, Nₐ = 6.022 × 10²³ per mol.) Give the answer in units of 10²³.', h5: 'Each molecule of {f} has {k} {el} atoms, so moles of {el} atoms = {k} × moles of {f}.',
      s5b: 'One {f} has {k} {el} atoms: n({el}) = {k} × {n} = {na} mol',
      q6: 'A sample contains {N} × 10²³ atoms of {el}. What is its mass? (Ar = {M}, Nₐ = 6.022 × 10²³ per mol)', h6: 'Particles → moles (÷ Nₐ) → mass (× molar mass).',
      q7: 'Which contains more molecules: {mA} g of {A} (M = {MA} g/mol) or {mB} g of {B} (M = {MB} g/mol)?', same: 'Both the same', h7: 'Equal moles means equal numbers of particles. Compare moles, not grams.',
      s7m: '{f} has more moles, so more molecules', s7s: 'Equal moles, so the same number of molecules',
      c1q: 'Which is true of 1 mol of hydrogen gas (H₂) and 1 mol of carbon dioxide (CO₂)?', c1a: 'They have the same mass', c1b: 'CO₂ has more molecules because it is heavier', c1c: 'They have the same number of molecules', c1d: 'H₂ has more molecules because they are smaller', c1e: 'A mole is a number of particles (6.022 × 10²³). Same moles = same number of molecules, but different masses (2 g and 44 g).',
      c2q: 'Oxygen atoms have Ar = 16. What is the molar mass of oxygen gas, O₂?', c2a: '16 g/mol', c2b: '32 g/mol', c2c: '8 g/mol', c2d: '6.022 × 10²³ g', c2e: 'Oxygen gas is made of O₂ molecules: 2 × 16 = 32 g/mol.',
      c3q: 'How many moles of atoms are in 1 mol of water, H₂O?', c3a: '1 mol', c3b: '2 mol', c3c: '18 mol', c3d: '3 mol', c3e: 'Each H₂O molecule has 3 atoms (2 H + 1 O), so 1 mol of molecules holds 3 mol of atoms.',
      c4q: 'What does “one mole” of a substance mean?', c4a: 'The amount that contains 6.022 × 10²³ particles', c4b: 'Exactly 1 g of it', c4c: 'Exactly 1 L of it', c4d: 'One molecule of it', c4e: 'The mole is a counting unit, like a dozen but far bigger. Its mass in grams equals the formula mass.',
    },
    es: { ...M,
      q1: '¿Cuántos moles hay en {m} g de {f}? (M = {M} g/mol)', h1: 'Moles = masa ÷ masa molar.',
      q2: '¿Cuántas moléculas hay en {n} mol de {f}? Da la respuesta en unidades de 10²³. (Nₐ = 6.022 × 10²³ por mol)', h2: 'Partículas = moles × número de Avogadro.',
      q3: 'Calcula la masa molar de {f}. ({g})', h3: 'Suma la masa atómica de cada átomo de la fórmula.',
      q4: '¿Cuántas moléculas hay en {m} g de {f}? (M = {M} g/mol, Nₐ = 6.022 × 10²³ por mol.) Da la respuesta en unidades de 10²³.', h4: 'Masa → moles → partículas.',
      q5: '¿Cuántos átomos de {el} hay en {m} g de {f}? (M = {M} g/mol, Nₐ = 6.022 × 10²³ por mol.) Da la respuesta en unidades de 10²³.', h5: 'Cada molécula de {f} tiene {k} átomos de {el}, así que moles de átomos de {el} = {k} × moles de {f}.',
      s5b: 'Un {f} tiene {k} átomos de {el}: n({el}) = {k} × {n} = {na} mol',
      q6: 'Una muestra contiene {N} × 10²³ átomos de {el}. ¿Cuál es su masa? (Ar = {M}, Nₐ = 6.022 × 10²³ por mol)', h6: 'Partículas → moles (÷ Nₐ) → masa (× masa molar).',
      q7: '¿Qué contiene más moléculas: {mA} g de {A} (M = {MA} g/mol) o {mB} g de {B} (M = {MB} g/mol)?', same: 'Los dos igual', h7: 'Mismos moles significa el mismo número de partículas. Compara moles, no gramos.',
      s7m: '{f} tiene más moles, así que más moléculas', s7s: 'Mismos moles, así que el mismo número de moléculas',
      c1q: '¿Qué es cierto de 1 mol de hidrógeno gaseoso (H₂) y 1 mol de dióxido de carbono (CO₂)?', c1a: 'Tienen la misma masa', c1b: 'El CO₂ tiene más moléculas porque pesa más', c1c: 'Tienen el mismo número de moléculas', c1d: 'El H₂ tiene más moléculas porque son más pequeñas', c1e: 'Un mol es un número de partículas (6.022 × 10²³). Mismos moles = mismo número de moléculas, pero masas distintas (2 g y 44 g).',
      c2q: 'El oxígeno tiene Ar = 16. ¿Cuál es la masa molar del oxígeno gaseoso, O₂?', c2a: '16 g/mol', c2b: '32 g/mol', c2c: '8 g/mol', c2d: '6.022 × 10²³ g', c2e: 'El oxígeno gaseoso está formado por moléculas de O₂: 2 × 16 = 32 g/mol.',
      c3q: '¿Cuántos moles de átomos hay en 1 mol de agua, H₂O?', c3a: '1 mol', c3b: '2 mol', c3c: '18 mol', c3d: '3 mol', c3e: 'Cada molécula de H₂O tiene 3 átomos (2 H + 1 O), así que 1 mol de moléculas contiene 3 mol de átomos.',
      c4q: '¿Qué significa «un mol» de una sustancia?', c4a: 'La cantidad que contiene 6.022 × 10²³ partículas', c4b: 'Exactamente 1 g de ella', c4c: 'Exactamente 1 L de ella', c4d: 'Una molécula de ella', c4e: 'El mol es una unidad para contar, como la docena pero mucho mayor. Su masa en gramos es igual a la masa de la fórmula.',
    },
    hi: { ...M,
      q1: '{m} g {f} में कितने मोल हैं? (M = {M} g/mol)', h1: 'मोल = द्रव्यमान ÷ मोलर द्रव्यमान।',
      q2: '{n} मोल {f} में कितने अणु हैं? उत्तर 10²³ की इकाई में दें। (Nₐ = 6.022 × 10²³ प्रति मोल)', h2: 'कण = मोल × आवोगाद्रो संख्या।',
      q3: '{f} का मोलर द्रव्यमान निकालिए। ({g})', h3: 'सूत्र के हर परमाणु का परमाणु द्रव्यमान जोड़िए।',
      q4: '{m} g {f} में कितने अणु हैं? (M = {M} g/mol, Nₐ = 6.022 × 10²³ प्रति मोल।) उत्तर 10²³ की इकाई में दें।', h4: 'द्रव्यमान → मोल → कण।',
      q5: '{m} g {f} में {el} के कितने परमाणु हैं? (M = {M} g/mol, Nₐ = 6.022 × 10²³ प्रति मोल।) उत्तर 10²³ की इकाई में दें।', h5: '{f} के हर अणु में {el} के {k} परमाणु हैं, इसलिए {el} परमाणुओं के मोल = {k} × {f} के मोल।',
      s5b: 'एक {f} में {el} के {k} परमाणु: n({el}) = {k} × {n} = {na} mol',
      q6: 'एक नमूने में {el} के {N} × 10²³ परमाणु हैं। उसका द्रव्यमान कितना है? (Ar = {M}, Nₐ = 6.022 × 10²³ प्रति मोल)', h6: 'कण → मोल (÷ Nₐ) → द्रव्यमान (× मोलर द्रव्यमान)।',
      q7: 'किसमें अधिक अणु हैं: {mA} g {A} (M = {MA} g/mol) या {mB} g {B} (M = {MB} g/mol)?', same: 'दोनों में बराबर', h7: 'बराबर मोल का अर्थ है बराबर कण। ग्राम नहीं, मोल की तुलना करें।',
      s7m: '{f} के मोल अधिक हैं, इसलिए अणु अधिक हैं', s7s: 'मोल बराबर हैं, इसलिए अणु भी बराबर हैं',
      c1q: '1 मोल हाइड्रोजन गैस (H₂) और 1 मोल कार्बन डाइऑक्साइड (CO₂) के बारे में क्या सही है?', c1a: 'दोनों का द्रव्यमान बराबर है', c1b: 'CO₂ में अधिक अणु हैं क्योंकि वह भारी है', c1c: 'दोनों में अणुओं की संख्या बराबर है', c1d: 'H₂ में अधिक अणु हैं क्योंकि वे छोटे हैं', c1e: 'मोल कणों की एक संख्या है (6.022 × 10²³)। बराबर मोल = बराबर अणु, पर द्रव्यमान अलग (2 g और 44 g)।',
      c2q: 'ऑक्सीजन परमाणु का Ar = 16 है। ऑक्सीजन गैस O₂ का मोलर द्रव्यमान कितना है?', c2a: '16 g/mol', c2b: '32 g/mol', c2c: '8 g/mol', c2d: '6.022 × 10²³ g', c2e: 'ऑक्सीजन गैस O₂ अणुओं से बनी है: 2 × 16 = 32 g/mol।',
      c3q: '1 मोल पानी (H₂O) में परमाणुओं के कितने मोल हैं?', c3a: '1 मोल', c3b: '2 मोल', c3c: '18 मोल', c3d: '3 मोल', c3e: 'हर H₂O अणु में 3 परमाणु (2 H + 1 O) हैं, इसलिए 1 मोल अणुओं में 3 मोल परमाणु हैं।',
      c4q: 'किसी पदार्थ के “एक मोल” का क्या अर्थ है?', c4a: 'वह मात्रा जिसमें 6.022 × 10²³ कण हों', c4b: 'उसका ठीक 1 g', c4c: 'उसका ठीक 1 L', c4d: 'उसका एक अणु', c4e: 'मोल गिनने की इकाई है, दर्जन जैसी पर बहुत बड़ी। ग्राम में इसका द्रव्यमान सूत्र द्रव्यमान के बराबर होता है।',
    },
    te: { ...M,
      q1: '{m} g {f} లో ఎన్ని మోల్‌లు ఉన్నాయి? (M = {M} g/mol)', h1: 'మోల్‌లు = ద్రవ్యరాశి ÷ మోలార్ ద్రవ్యరాశి.',
      q2: '{n} మోల్ {f} లో ఎన్ని అణువులు ఉన్నాయి? జవాబును 10²³ యూనిట్లలో ఇవ్వండి. (Nₐ = మోల్‌కు 6.022 × 10²³)', h2: 'కణాలు = మోల్‌లు × అవొగాడ్రో సంఖ్య.',
      q3: '{f} మోలార్ ద్రవ్యరాశి కనుగొనండి. ({g})', h3: 'సూత్రంలోని ప్రతి పరమాణువు పరమాణు ద్రవ్యరాశిని కలపండి.',
      q4: '{m} g {f} లో ఎన్ని అణువులు ఉన్నాయి? (M = {M} g/mol, Nₐ = మోల్‌కు 6.022 × 10²³.) జవాబును 10²³ యూనిట్లలో ఇవ్వండి.', h4: 'ద్రవ్యరాశి → మోల్‌లు → కణాలు.',
      q5: '{m} g {f} లో ఎన్ని {el} పరమాణువులు ఉన్నాయి? (M = {M} g/mol, Nₐ = మోల్‌కు 6.022 × 10²³.) జవాబును 10²³ యూనిట్లలో ఇవ్వండి.', h5: '{f} ప్రతి అణువులో {k} {el} పరమాణువులు ఉంటాయి, కాబట్టి {el} పరమాణువుల మోల్‌లు = {k} × {f} మోల్‌లు.',
      s5b: 'ఒక {f} లో {k} {el} పరమాణువులు: n({el}) = {k} × {n} = {na} mol',
      q6: 'ఒక నమూనాలో {N} × 10²³ {el} పరమాణువులు ఉన్నాయి. దాని ద్రవ్యరాశి ఎంత? (Ar = {M}, Nₐ = మోల్‌కు 6.022 × 10²³)', h6: 'కణాలు → మోల్‌లు (÷ Nₐ) → ద్రవ్యరాశి (× మోలార్ ద్రవ్యరాశి).',
      q7: 'దేనిలో ఎక్కువ అణువులు ఉన్నాయి: {mA} g {A} (M = {MA} g/mol) లేదా {mB} g {B} (M = {MB} g/mol)?', same: 'రెండింటిలో సమానం', h7: 'సమాన మోల్‌లు అంటే సమాన సంఖ్యలో కణాలు. గ్రాములు కాదు, మోల్‌లను పోల్చండి.',
      s7m: '{f} కి ఎక్కువ మోల్‌లు, కాబట్టి ఎక్కువ అణువులు', s7s: 'మోల్‌లు సమానం, కాబట్టి అణువులు కూడా సమానం',
      c1q: '1 మోల్ హైడ్రోజన్ వాయువు (H₂), 1 మోల్ కార్బన్ డయాక్సైడ్ (CO₂) గురించి ఏది నిజం?', c1a: 'రెండింటి ద్రవ్యరాశి సమానం', c1b: 'CO₂ బరువైనది కాబట్టి దానిలో ఎక్కువ అణువులు', c1c: 'రెండింటిలో అణువుల సంఖ్య సమానం', c1d: 'H₂ అణువులు చిన్నవి కాబట్టి దానిలో ఎక్కువ అణువులు', c1e: 'మోల్ అంటే కణాల ఒక సంఖ్య (6.022 × 10²³). సమాన మోల్‌లు = సమాన అణువులు, కానీ ద్రవ్యరాశులు వేరు (2 g, 44 g).',
      c2q: 'ఆక్సిజన్ పరమాణువు Ar = 16. ఆక్సిజన్ వాయువు O₂ మోలార్ ద్రవ్యరాశి ఎంత?', c2a: '16 g/mol', c2b: '32 g/mol', c2c: '8 g/mol', c2d: '6.022 × 10²³ g', c2e: 'ఆక్సిజన్ వాయువు O₂ అణువులతో ఏర్పడింది: 2 × 16 = 32 g/mol.',
      c3q: '1 మోల్ నీటిలో (H₂O) ఎన్ని మోల్‌ల పరమాణువులు ఉన్నాయి?', c3a: '1 మోల్', c3b: '2 మోల్‌లు', c3c: '18 మోల్‌లు', c3d: '3 మోల్‌లు', c3e: 'ప్రతి H₂O అణువులో 3 పరమాణువులు (2 H + 1 O), కాబట్టి 1 మోల్ అణువుల్లో 3 మోల్ పరమాణువులు.',
      c4q: 'ఒక పదార్థం “ఒక మోల్” అంటే ఏమిటి?', c4a: '6.022 × 10²³ కణాలు ఉన్న పరిమాణం', c4b: 'దానిలో సరిగ్గా 1 g', c4c: 'దానిలో సరిగ్గా 1 L', c4d: 'దాని ఒక అణువు', c4e: 'మోల్ లెక్కించే ప్రమాణం, డజను లాంటిది కానీ చాలా పెద్దది. గ్రాములలో దాని ద్రవ్యరాశి సూత్ర ద్రవ్యరాశికి సమానం.',
    },
    ta: { ...M,
      q1: '{m} g {f} இல் எத்தனை மோல் உள்ளன? (M = {M} g/mol)', h1: 'மோல் = நிறை ÷ மோலார் நிறை.',
      q2: '{n} மோல் {f} இல் எத்தனை மூலக்கூறுகள் உள்ளன? விடையை 10²³ அலகில் தருக. (Nₐ = ஒரு மோலுக்கு 6.022 × 10²³)', h2: 'துகள்கள் = மோல் × அவகாட்ரோ எண்.',
      q3: '{f} இன் மோலார் நிறையைக் காண்க. ({g})', h3: 'வாய்பாட்டில் உள்ள ஒவ்வொரு அணுவின் அணு நிறையையும் கூட்டுங்கள்.',
      q4: '{m} g {f} இல் எத்தனை மூலக்கூறுகள் உள்ளன? (M = {M} g/mol, Nₐ = ஒரு மோலுக்கு 6.022 × 10²³.) விடையை 10²³ அலகில் தருக.', h4: 'நிறை → மோல் → துகள்கள்.',
      q5: '{m} g {f} இல் எத்தனை {el} அணுக்கள் உள்ளன? (M = {M} g/mol, Nₐ = ஒரு மோலுக்கு 6.022 × 10²³.) விடையை 10²³ அலகில் தருக.', h5: '{f} இன் ஒவ்வொரு மூலக்கூறிலும் {k} {el} அணுக்கள் உள்ளன, எனவே {el} அணுக்களின் மோல் = {k} × {f} இன் மோல்.',
      s5b: 'ஒரு {f} இல் {k} {el} அணுக்கள்: n({el}) = {k} × {n} = {na} mol',
      q6: 'ஒரு மாதிரியில் {N} × 10²³ {el} அணுக்கள் உள்ளன. அதன் நிறை என்ன? (Ar = {M}, Nₐ = ஒரு மோலுக்கு 6.022 × 10²³)', h6: 'துகள்கள் → மோல் (÷ Nₐ) → நிறை (× மோலார் நிறை).',
      q7: 'எதில் அதிக மூலக்கூறுகள் உள்ளன: {mA} g {A} (M = {MA} g/mol) அல்லது {mB} g {B} (M = {MB} g/mol)?', same: 'இரண்டிலும் சமம்', h7: 'சம மோல் என்றால் சம எண்ணிக்கை துகள்கள். கிராமை அல்ல, மோலை ஒப்பிடுங்கள்.',
      s7m: '{f} க்கு அதிக மோல், எனவே அதிக மூலக்கூறுகள்', s7s: 'மோல் சமம், எனவே மூலக்கூறுகளும் சமம்',
      c1q: '1 மோல் ஹைட்ரஜன் வாயு (H₂), 1 மோல் கார்பன் டை ஆக்சைடு (CO₂) பற்றி எது சரி?', c1a: 'இரண்டின் நிறையும் சமம்', c1b: 'CO₂ கனமானது, எனவே அதில் அதிக மூலக்கூறுகள்', c1c: 'இரண்டிலும் மூலக்கூறுகளின் எண்ணிக்கை சமம்', c1d: 'H₂ மூலக்கூறுகள் சிறியவை, எனவே அதில் அதிகம்', c1e: 'மோல் என்பது துகள்களின் ஓர் எண்ணிக்கை (6.022 × 10²³). சம மோல் = சம மூலக்கூறுகள், ஆனால் நிறைகள் வேறு (2 g, 44 g).',
      c2q: 'ஆக்சிஜன் அணுவின் Ar = 16. ஆக்சிஜன் வாயு O₂ இன் மோலார் நிறை என்ன?', c2a: '16 g/mol', c2b: '32 g/mol', c2c: '8 g/mol', c2d: '6.022 × 10²³ g', c2e: 'ஆக்சிஜன் வாயு O₂ மூலக்கூறுகளால் ஆனது: 2 × 16 = 32 g/mol.',
      c3q: '1 மோல் நீரில் (H₂O) எத்தனை மோல் அணுக்கள் உள்ளன?', c3a: '1 மோல்', c3b: '2 மோல்', c3c: '18 மோல்', c3d: '3 மோல்', c3e: 'ஒவ்வொரு H₂O மூலக்கூறிலும் 3 அணுக்கள் (2 H + 1 O), எனவே 1 மோல் மூலக்கூறுகளில் 3 மோல் அணுக்கள்.',
      c4q: 'ஒரு பொருளின் “ஒரு மோல்” என்றால் என்ன?', c4a: '6.022 × 10²³ துகள்கள் உள்ள அளவு', c4b: 'அதன் சரியாக 1 g', c4c: 'அதன் சரியாக 1 L', c4d: 'அதன் ஒரு மூலக்கூறு', c4e: 'மோல் என்பது எண்ணும் அலகு, டஜன் போன்றது ஆனால் மிகப் பெரியது. கிராமில் அதன் நிறை வாய்பாட்டு நிறைக்குச் சமம்.',
    },
    kn: { ...M,
      q1: '{m} g {f} ನಲ್ಲಿ ಎಷ್ಟು ಮೋಲ್‌ಗಳಿವೆ? (M = {M} g/mol)', h1: 'ಮೋಲ್‌ಗಳು = ರಾಶಿ ÷ ಮೋಲಾರ್ ರಾಶಿ.',
      q2: '{n} ಮೋಲ್ {f} ನಲ್ಲಿ ಎಷ್ಟು ಅಣುಗಳಿವೆ? ಉತ್ತರವನ್ನು 10²³ ಏಕಮಾನದಲ್ಲಿ ನೀಡಿ. (Nₐ = ಪ್ರತಿ ಮೋಲ್‌ಗೆ 6.022 × 10²³)', h2: 'ಕಣಗಳು = ಮೋಲ್‌ಗಳು × ಅವೊಗಾಡ್ರೊ ಸಂಖ್ಯೆ.',
      q3: '{f} ನ ಮೋಲಾರ್ ರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ. ({g})', h3: 'ಸೂತ್ರದ ಪ್ರತಿ ಪರಮಾಣುವಿನ ಪರಮಾಣು ರಾಶಿಯನ್ನು ಕೂಡಿಸಿ.',
      q4: '{m} g {f} ನಲ್ಲಿ ಎಷ್ಟು ಅಣುಗಳಿವೆ? (M = {M} g/mol, Nₐ = ಪ್ರತಿ ಮೋಲ್‌ಗೆ 6.022 × 10²³.) ಉತ್ತರವನ್ನು 10²³ ಏಕಮಾನದಲ್ಲಿ ನೀಡಿ.', h4: 'ರಾಶಿ → ಮೋಲ್‌ಗಳು → ಕಣಗಳು.',
      q5: '{m} g {f} ನಲ್ಲಿ ಎಷ್ಟು {el} ಪರಮಾಣುಗಳಿವೆ? (M = {M} g/mol, Nₐ = ಪ್ರತಿ ಮೋಲ್‌ಗೆ 6.022 × 10²³.) ಉತ್ತರವನ್ನು 10²³ ಏಕಮಾನದಲ್ಲಿ ನೀಡಿ.', h5: '{f} ನ ಪ್ರತಿ ಅಣುವಿನಲ್ಲಿ {k} {el} ಪರಮಾಣುಗಳಿವೆ, ಆದ್ದರಿಂದ {el} ಪರಮಾಣುಗಳ ಮೋಲ್‌ಗಳು = {k} × {f} ನ ಮೋಲ್‌ಗಳು.',
      s5b: 'ಒಂದು {f} ನಲ್ಲಿ {k} {el} ಪರಮಾಣುಗಳು: n({el}) = {k} × {n} = {na} mol',
      q6: 'ಒಂದು ಮಾದರಿಯಲ್ಲಿ {N} × 10²³ {el} ಪರಮಾಣುಗಳಿವೆ. ಅದರ ರಾಶಿ ಎಷ್ಟು? (Ar = {M}, Nₐ = ಪ್ರತಿ ಮೋಲ್‌ಗೆ 6.022 × 10²³)', h6: 'ಕಣಗಳು → ಮೋಲ್‌ಗಳು (÷ Nₐ) → ರಾಶಿ (× ಮೋಲಾರ್ ರಾಶಿ).',
      q7: 'ಯಾವುದರಲ್ಲಿ ಹೆಚ್ಚು ಅಣುಗಳಿವೆ: {mA} g {A} (M = {MA} g/mol) ಅಥವಾ {mB} g {B} (M = {MB} g/mol)?', same: 'ಎರಡರಲ್ಲೂ ಸಮ', h7: 'ಸಮ ಮೋಲ್‌ಗಳು ಎಂದರೆ ಸಮ ಸಂಖ್ಯೆಯ ಕಣಗಳು. ಗ್ರಾಂ ಅಲ್ಲ, ಮೋಲ್‌ಗಳನ್ನು ಹೋಲಿಸಿ.',
      s7m: '{f} ಗೆ ಹೆಚ್ಚು ಮೋಲ್‌ಗಳು, ಆದ್ದರಿಂದ ಹೆಚ್ಚು ಅಣುಗಳು', s7s: 'ಮೋಲ್‌ಗಳು ಸಮ, ಆದ್ದರಿಂದ ಅಣುಗಳೂ ಸಮ',
      c1q: '1 ಮೋಲ್ ಹೈಡ್ರೋಜನ್ ಅನಿಲ (H₂) ಮತ್ತು 1 ಮೋಲ್ ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ (CO₂) ಬಗ್ಗೆ ಯಾವುದು ಸರಿ?', c1a: 'ಎರಡರ ರಾಶಿಯೂ ಸಮ', c1b: 'CO₂ ಭಾರವಾದ್ದರಿಂದ ಅದರಲ್ಲಿ ಹೆಚ್ಚು ಅಣುಗಳು', c1c: 'ಎರಡರಲ್ಲೂ ಅಣುಗಳ ಸಂಖ್ಯೆ ಸಮ', c1d: 'H₂ ಅಣುಗಳು ಚಿಕ್ಕವು, ಆದ್ದರಿಂದ ಅದರಲ್ಲಿ ಹೆಚ್ಚು', c1e: 'ಮೋಲ್ ಎಂದರೆ ಕಣಗಳ ಒಂದು ಸಂಖ್ಯೆ (6.022 × 10²³). ಸಮ ಮೋಲ್‌ಗಳು = ಸಮ ಅಣುಗಳು, ಆದರೆ ರಾಶಿ ಬೇರೆ (2 g, 44 g).',
      c2q: 'ಆಮ್ಲಜನಕ ಪರಮಾಣುವಿನ Ar = 16. ಆಮ್ಲಜನಕ ಅನಿಲ O₂ ನ ಮೋಲಾರ್ ರಾಶಿ ಎಷ್ಟು?', c2a: '16 g/mol', c2b: '32 g/mol', c2c: '8 g/mol', c2d: '6.022 × 10²³ g', c2e: 'ಆಮ್ಲಜನಕ ಅನಿಲ O₂ ಅಣುಗಳಿಂದ ಆಗಿದೆ: 2 × 16 = 32 g/mol.',
      c3q: '1 ಮೋಲ್ ನೀರಿನಲ್ಲಿ (H₂O) ಎಷ್ಟು ಮೋಲ್ ಪರಮಾಣುಗಳಿವೆ?', c3a: '1 ಮೋಲ್', c3b: '2 ಮೋಲ್', c3c: '18 ಮೋಲ್', c3d: '3 ಮೋಲ್', c3e: 'ಪ್ರತಿ H₂O ಅಣುವಿನಲ್ಲಿ 3 ಪರಮಾಣುಗಳು (2 H + 1 O), ಆದ್ದರಿಂದ 1 ಮೋಲ್ ಅಣುಗಳಲ್ಲಿ 3 ಮೋಲ್ ಪರಮಾಣುಗಳು.',
      c4q: 'ಒಂದು ವಸ್ತುವಿನ “ಒಂದು ಮೋಲ್” ಎಂದರೇನು?', c4a: '6.022 × 10²³ ಕಣಗಳಿರುವ ಪ್ರಮಾಣ', c4b: 'ಅದರ ನಿಖರವಾಗಿ 1 g', c4c: 'ಅದರ ನಿಖರವಾಗಿ 1 L', c4d: 'ಅದರ ಒಂದು ಅಣು', c4e: 'ಮೋಲ್ ಎಣಿಸುವ ಏಕಮಾನ, ಡಜನ್‌ನಂತೆ ಆದರೆ ತುಂಬಾ ದೊಡ್ಡದು. ಗ್ರಾಂನಲ್ಲಿ ಅದರ ರಾಶಿ ಸೂತ್ರ ರಾಶಿಗೆ ಸಮ.',
    },
  },
};
})();
