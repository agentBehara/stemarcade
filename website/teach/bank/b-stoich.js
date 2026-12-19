// Practice bank: moles, molar mass, reacting masses, limiting reagent and yield. Format: /home/claude/t/bank/BANK-FORMAT.md
(function(){
const J = '⁠', F = s => s.replace(/[A-Za-z]{3,}/g, w => w[0] + w.slice(1).replace(/[A-Z]/g, c => J + c));   // word joiner keeps NaCl, CaCO₃ … from reading as Latin words
const AR = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, S: 32, Cl: 35.5, K: 39, Ca: 40, Fe: 56 };
// substances for mole ↔ mass: [formula, M]
const SUB = [['H₂O', 18], ['CO₂', 44], ['NaCl', 58.5], ['CaCO₃', 100], ['NaOH', 40], ['O₂', 32], ['CH₄', 16], ['MgO', 40], ['NH₃', 17]];
// compounds for molar mass: [formula, [[element, count], …]]
const CMP = [['H₂SO₄', [['H', 2], ['S', 1], ['O', 4]]], ['CaCO₃', [['Ca', 1], ['C', 1], ['O', 3]]], ['Mg(OH)₂', [['Mg', 1], ['O', 2], ['H', 2]]], ['Fe₂O₃', [['Fe', 2], ['O', 3]]],
  ['NH₄Cl', [['N', 1], ['H', 4], ['Cl', 1]]], ['KNO₃', [['K', 1], ['N', 1], ['O', 3]]], ['C₆H₁₂O₆', [['C', 6], ['H', 12], ['O', 6]]], ['Na₂CO₃', [['Na', 2], ['C', 1], ['O', 3]]], ['Ca(OH)₂', [['Ca', 1], ['O', 2], ['H', 2]]]];
// percentage by mass: [formula, element of interest]
const PCT = [['H₂O', 'O'], ['CO₂', 'C'], ['NaCl', 'Na'], ['CaCO₃', 'Ca'], ['MgO', 'Mg'], ['NH₃', 'N'], ['Fe₂O₃', 'Fe'], ['CH₄', 'C'], ['NaOH', 'Na']];
const COMP = { 'H₂O': [['H', 2], ['O', 1]], 'CO₂': [['C', 1], ['O', 2]], NaCl: [['Na', 1], ['Cl', 1]], 'CaCO₃': [['Ca', 1], ['C', 1], ['O', 3]], MgO: [['Mg', 1], ['O', 1]], 'NH₃': [['N', 1], ['H', 3]], 'Fe₂O₃': [['Fe', 2], ['O', 3]], 'CH₄': [['C', 1], ['H', 4]], NaOH: [['Na', 1], ['O', 1], ['H', 1]] };
const molar = c => c.reduce((s, [e, k]) => s + AR[e] * k, 0);
const terms = c => c.map(([e, k]) => k > 1 ? k + ' × ' + AR[e] : String(AR[e])).join(' + ');
const given = c => c.map(([e]) => e + ' = ' + AR[e]).join(', ');
// one reactant → one product: [equation, A, MA, a, P, MP, p, mole choices for A]
const ONE = [['2Mg + O₂ → 2MgO', 'Mg', 24, 2, 'MgO', 40, 2, [0.5, 1, 2, 3]], ['CaCO₃ → CaO + CO₂', 'CaCO₃', 100, 1, 'CaO', 56, 1, [0.5, 1, 2, 5]], ['CaCO₃ → CaO + CO₂', 'CaCO₃', 100, 1, 'CO₂', 44, 1, [0.25, 0.5, 2, 4]],
  ['CH₄ + 2O₂ → CO₂ + 2H₂O', 'CH₄', 16, 1, 'H₂O', 18, 2, [0.5, 1, 2, 3]], ['Fe₂O₃ + 3CO → 2Fe + 3CO₂', 'Fe₂O₃', 160, 1, 'Fe', 56, 2, [0.5, 1, 2, 5]], ['N₂ + 3H₂ → 2NH₃', 'H₂', 2, 3, 'NH₃', 17, 2, [1.5, 3, 6, 30]],
  ['2Na + Cl₂ → 2NaCl', 'Na', 23, 2, 'NaCl', 58.5, 2, [0.2, 2, 4]]];
// two reactants: [equation, A, MA, a, B, MB, b, P, MP, p]
const TWO = [['2H₂ + O₂ → 2H₂O', 'H₂', 2, 2, 'O₂', 32, 1, 'H₂O', 18, 2], ['2Mg + O₂ → 2MgO', 'Mg', 24, 2, 'O₂', 32, 1, 'MgO', 40, 2], ['N₂ + 3H₂ → 2NH₃', 'N₂', 28, 1, 'H₂', 2, 3, 'NH₃', 17, 2],
  ['CH₄ + 2O₂ → CO₂ + 2H₂O', 'CH₄', 16, 1, 'O₂', 32, 2, 'CO₂', 44, 1], ['2Na + Cl₂ → 2NaCl', 'Na', 23, 2, 'Cl₂', 71, 1, 'NaCl', 58.5, 2]];
const r2 = x => Math.round(x * 1000) / 1000;
// show every number with its own exact decimals (the board's formatter would print 14.625 as 14.6)
const XD = v => { v._d = {}; for (const k in v) if (typeof v[k] === 'number') v._d[k] = (String(Math.round(v[k] * 1e4) / 1e4).split('.')[1] || '').length; return v; };
// pick an amount of each reactant, each a whole number of "reaction units" apart, so one of them clearly runs out first
const pickTwo = R => { const T = R.pick(TWO), [kA, kB] = R.shuffle([0.5, 1, 1.5, 2, 3]).slice(0, 2); return { T, kA, kB }; };
const M = {
  s1: 'n = m ÷ M = {m} ÷ {M} = {n} mol', s2: 'm = n × M = {n} × {M} = {m} g', s3: 'M({f}) = {t} = {M} g/mol',
  s4a: 'n({A}) = {m} ÷ {M} = {n} mol', s4c: 'm({P}) = {n} × {M} = {m} g', s6b: '% {el} = {x} ÷ {M} × 100 = {p} %',
  s7a: 'n({A}) = {mA} ÷ {MA} = {nA} mol · n({B}) = {mB} ÷ {MB} = {nB} mol',
};
TB_BANK.stoich = {
  g: [
    { lv: 1, f(R) { const [f, Mm] = R.pick(SUB), n = R.pick([0.25, 0.5, 1.5, 2, 3, 4]), m = n * Mm;
      return { q: ['q1', XD({ m, f: F(f), M: Mm })], a: n, u: 'mol', h: ['h1'], st: [['s1', XD({ m, M: Mm, n })]] }; } },
    { lv: 1, f(R) { const [f, Mm] = R.pick(SUB), n = R.pick([0.1, 0.5, 2, 2.5, 5, 10]), m = n * Mm;
      return { q: ['q2', XD({ n, f: F(f), M: Mm })], a: m, u: 'g', h: ['h2'], st: [['s2', XD({ n, M: Mm, m })]] }; } },
    { lv: 1, f(R) { const [f, c] = R.pick(CMP), Mm = molar(c);
      return { q: ['q3', XD({ f: F(f), g: given(c) })], a: Mm, u: 'g/mol', h: ['h3'], st: [['s3', XD({ f: F(f), t: terms(c), M: Mm })]] }; } },
    { lv: 2, f(R) { const [eq, A, MA, a, P, MP, p, ns] = R.pick(ONE), n = R.pick(ns), m = r2(n * MA), nP = r2(n * p / a), mP = r2(nP * MP);
      return { q: ['q4', XD({ eq: F(eq), m, A: F(A), P: F(P) })], a: mP, u: 'g', h: ['h4'], st: [['s4a', XD({ A: F(A), m, M: MA, n })], ['s4b', XD({ A: F(A), P: F(P), a, p, n, nP })], ['s4c', XD({ P: F(P), n: nP, M: MP, m: mP })]] }; } },
    { lv: 2, f(R) { const [eq, A, MA, a, P, MP, p, ns] = R.pick(ONE), n = R.pick(ns), m = r2(n * MA), nP = r2(n * p / a), mP = r2(nP * MP);
      return { q: ['q5', XD({ eq: F(eq), m: mP, A: F(A), P: F(P) })], a: m, u: 'g', h: [['h5', XD({ A: F(A), P: F(P) })]], st: [['s4a', XD({ A: F(P), m: mP, M: MP, n: nP })], ['s4b', XD({ A: F(P), P: F(A), a: p, p: a, n: nP, nP: n })], ['s4c', XD({ P: F(A), n, M: MA, m })]] }; } },
    { lv: 2, f(R) { const [f, el] = R.pick(PCT), c = COMP[f], Mm = molar(c), k = c.find(x => x[0] === el)[1], x = k * AR[el], p = x / Mm * 100;
      return { q: ['q6', XD({ f: F(f), el, g: given(c) })], a: p, u: '%', sf: 3, h: [['h6', XD({ el })]], st: [['s3', XD({ f: F(f), t: terms(c), M: Mm })], ['s6a', XD({ el, k, Ar: AR[el], x })], ['s6b', XD({ el, x, M: Mm, p })]] }; } },
    { lv: 3, f(R) { const { T: [eq, A, MA, a, B, MB, b, P, MP, p], kA, kB } = pickTwo(R), nA = a * kA, nB = b * kB, mA = r2(nA * MA), mB = r2(nB * MB), k = Math.min(kA, kB), lim = kA < kB ? A : B, nP = p * k, mP = r2(nP * MP);
      return { q: ['q7', XD({ eq: F(eq), mA, A: F(A), mB, B: F(B), P: F(P) })], a: mP, u: 'g', h: ['h7'],
        st: [['s7a', XD({ A: F(A), B: F(B), mA, MA, nA, mB, MB, nB })], ['s7b', XD({ A: F(A), B: F(B), xa: kA, xb: kB, lim: F(lim) })], ['s7c', XD({ P: F(P), p, k, nP })], ['s4c', XD({ P: F(P), n: nP, M: MP, m: mP })]] }; } },
    { lv: 3, f(R) { const { T: [eq, A, MA, a, B, MB, b, P], kA, kB } = pickTwo(R), nA = a * kA, nB = b * kB, mA = r2(nA * MA), mB = r2(nB * MB), k = Math.min(kA, kB),
        exA = kA > kB, X = exA ? A : B, cX = exA ? a : b, MX = exA ? MA : MB, nX = exA ? nA : nB, used = cX * k, left = r2(nX - used), mL = r2(left * MX);
      return { q: ['q8', XD({ eq: F(eq), mA, A: F(A), mB, B: F(B) })], a: mL, u: 'g', h: ['h8'],
        st: [['s7a', XD({ A: F(A), B: F(B), mA, MA, nA, mB, MB, nB })], ['s7b', XD({ A: F(A), B: F(B), xa: kA, xb: kB, lim: F(exA ? B : A) })], ['s8c', XD({ X: F(X), c: cX, k, u: used, n: nX, l: left })], ['s4c', XD({ P: F(X), n: left, M: MX, m: mL })]] }; } },
    { lv: 3, f(R) { const [m, th] = R.pick([[25, 14], [50, 28], [100, 56], [200, 112], [250, 140]]), Y = R.pick([70, 75, 80, 85, 90, 95]), act = r2(th * Y / 100);
      return { q: ['q9', XD({ m, act })], a: Y, u: '%', h: ['h9'], st: [['s4a', XD({ A: F('CaCO₃'), m, M: 100, n: m / 100 })], ['s9a', XD({ n: m / 100, th })], ['s9b', XD({ act, th, Y })]] }; } },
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
      q2: 'What is the mass of {n} mol of {f}? (M = {M} g/mol)', h2: 'Mass = moles × molar mass.',
      q3: 'Find the molar mass of {f}. ({g})', h3: 'Add up the atomic masses of every atom in the formula.',
      q4: 'In the reaction {eq}, what mass of {P} forms from {m} g of {A}?', h4: 'Mass → moles, use the mole ratio from the equation, then moles → mass.', s4b: 'Mole ratio {A} : {P} = {a} : {p}, so n({P}) = {n} × {p} ÷ {a} = {nP} mol',
      q5: 'In the reaction {eq}, what mass of {A} is needed to make {m} g of {P}?', h5: 'Work backwards: moles of {P} first, then the mole ratio, then the mass of {A}.',
      q6: 'What is the percentage by mass of {el} in {f}? ({g})', h6: 'Find the molar mass first, then the mass of {el} in it as a percentage.', s6a: 'Mass of {el} in 1 mol = {k} × {Ar} = {x} g',
      q7: '{mA} g of {A} and {mB} g of {B} react: {eq}. What mass of {P} forms?', h7: 'Find the moles of each reactant and divide by its coefficient. The smaller result is the limiting reagent: it decides the product.',
      s7b: 'Divide by the coefficients: {A} → {xa}, {B} → {xb}. The smaller is {lim}: it is the limiting reagent', s7c: 'n({P}) = {p} × {k} = {nP} mol',
      q8: '{mA} g of {A} and {mB} g of {B} react: {eq}. What mass of the reactant in excess is left over?', h8: 'Find the limiting reagent first. Then work out how much of the other one is used, and subtract.',
      s8c: '{X} used = {c} × {k} = {u} mol; left = {n} − {u} = {l} mol',
      q9: 'A teacher heats {m} g of calcium carbonate (CaCO₃ → CaO + CO₂) and gets {act} g of calcium oxide. What is the percentage yield? (CaCO₃ = 100, CaO = 56 g/mol)', h9: 'Theoretical yield from the equation, then % yield = actual ÷ theoretical × 100.',
      s9a: 'Theoretical yield: n(CaO) = {n} mol → {n} × 56 = {th} g', s9b: '% yield = {act} ÷ {th} × 100 = {Y} %',
      c1q: 'Which contains more molecules: 1 mol of hydrogen gas (H₂) or 1 mol of oxygen gas (O₂)?', c1a: 'Oxygen, because its molecules are heavier', c1b: 'Hydrogen, because its molecules are smaller', c1c: 'They contain the same number', c1d: 'It depends on the temperature', c1e: 'A mole is a count: 1 mol of anything is 6.022 × 10²³ particles. Oxygen is heavier per mole, but the number of molecules is the same.',
      c2q: 'When an equation is balanced, what is the same on both sides?', c2a: 'The number of molecules', c2b: 'The number of atoms of each element', c2c: 'The number of moles of substances', c2d: 'The state of each substance', c2e: 'Atoms are only rearranged, so each element has the same number of atoms on both sides (and so the same mass). The number of molecules or moles can change: 2H₂ + O₂ → 2H₂O has 3 molecules before and 2 after.',
      c3q: 'What is the limiting reagent in a reaction?', c3a: 'The reactant with the smaller mass', c3b: 'The reactant with the smaller molar mass', c3c: 'The product that forms last', c3d: 'The reactant that is used up first', c3e: 'Compare moles divided by coefficients, not masses: the reactant that runs out first stops the reaction and decides how much product forms.',
      c4q: 'Magnesium ribbon is burned in a crucible in air. Why is the white powder heavier than the ribbon?', c4a: 'Oxygen from the air has combined with the magnesium', c4b: 'Mass is created when it burns', c4c: 'The flame adds heat, and heat has mass', c4d: 'The magnesium expands', c4e: '2Mg + O₂ → 2MgO: the oxide contains the magnesium and the oxygen it took from the air. Mass is conserved when you count everything.',
    },
    es: { ...M,
      q1: '¿Cuántos moles hay en {m} g de {f}? (M = {M} g/mol)', h1: 'Moles = masa ÷ masa molar.',
      q2: '¿Cuál es la masa de {n} mol de {f}? (M = {M} g/mol)', h2: 'Masa = moles × masa molar.',
      q3: 'Halla la masa molar de {f}. ({g})', h3: 'Suma las masas atómicas de todos los átomos de la fórmula.',
      q4: 'En la reacción {eq}, ¿qué masa de {P} se forma a partir de {m} g de {A}?', h4: 'Masa → moles, usa la proporción en moles de la ecuación y luego moles → masa.', s4b: 'Proporción en moles {A} : {P} = {a} : {p}, así que n({P}) = {n} × {p} ÷ {a} = {nP} mol',
      q5: 'En la reacción {eq}, ¿qué masa de {A} se necesita para obtener {m} g de {P}?', h5: 'Trabaja hacia atrás: primero los moles de {P}, después la proporción en moles y luego la masa de {A}.',
      q6: '¿Cuál es el porcentaje en masa de {el} en {f}? ({g})', h6: 'Halla primero la masa molar y después la masa de {el} que contiene, como porcentaje.', s6a: 'Masa de {el} en 1 mol = {k} × {Ar} = {x} g',
      q7: 'Reaccionan {mA} g de {A} y {mB} g de {B}: {eq}. ¿Qué masa de {P} se forma?', h7: 'Halla los moles de cada reactivo y divide entre su coeficiente. El resultado menor es el reactivo limitante: decide cuánto producto se forma.',
      s7b: 'Divide entre los coeficientes: {A} → {xa}, {B} → {xb}. El menor es {lim}: es el reactivo limitante', s7c: 'n({P}) = {p} × {k} = {nP} mol',
      q8: 'Reaccionan {mA} g de {A} y {mB} g de {B}: {eq}. ¿Qué masa del reactivo en exceso sobra?', h8: 'Halla primero el reactivo limitante. Luego calcula cuánto se usa del otro y réstalo.',
      s8c: '{X} usado = {c} × {k} = {u} mol; sobra = {n} − {u} = {l} mol',
      q9: 'Una profesora calienta {m} g de carbonato de calcio (CaCO₃ → CaO + CO₂) y obtiene {act} g de óxido de calcio. ¿Cuál es el rendimiento porcentual? (CaCO₃ = 100, CaO = 56 g/mol)', h9: 'Rendimiento teórico a partir de la ecuación; después % de rendimiento = real ÷ teórico × 100.',
      s9a: 'Rendimiento teórico: n(CaO) = {n} mol → {n} × 56 = {th} g', s9b: '% de rendimiento = {act} ÷ {th} × 100 = {Y} %',
      c1q: '¿Qué contiene más moléculas: 1 mol de hidrógeno gaseoso (H₂) o 1 mol de oxígeno gaseoso (O₂)?', c1a: 'El oxígeno, porque sus moléculas pesan más', c1b: 'El hidrógeno, porque sus moléculas son más pequeñas', c1c: 'Contienen el mismo número', c1d: 'Depende de la temperatura', c1e: 'Un mol es un recuento: 1 mol de cualquier cosa son 6.022 × 10²³ partículas. El oxígeno pesa más por mol, pero el número de moléculas es el mismo.',
      c2q: 'Cuando una ecuación está balanceada, ¿qué es igual en los dos lados?', c2a: 'El número de moléculas', c2b: 'El número de átomos de cada elemento', c2c: 'El número de moles de sustancias', c2d: 'El estado de cada sustancia', c2e: 'Los átomos solo se reordenan, así que cada elemento tiene el mismo número de átomos en ambos lados (y por eso la misma masa). El número de moléculas o de moles puede cambiar: 2H₂ + O₂ → 2H₂O tiene 3 moléculas antes y 2 después.',
      c3q: '¿Qué es el reactivo limitante de una reacción?', c3a: 'El reactivo con menor masa', c3b: 'El reactivo con menor masa molar', c3c: 'El producto que se forma al final', c3d: 'El reactivo que se acaba primero', c3e: 'Compara moles divididos entre coeficientes, no masas: el reactivo que se acaba primero detiene la reacción y decide cuánto producto se forma.',
      c4q: 'Se quema cinta de magnesio en un crisol al aire. ¿Por qué el polvo blanco pesa más que la cinta?', c4a: 'El oxígeno del aire se ha unido al magnesio', c4b: 'Se crea masa al quemarse', c4c: 'La llama añade calor, y el calor tiene masa', c4d: 'El magnesio se dilata', c4e: '2Mg + O₂ → 2MgO: el óxido contiene el magnesio y el oxígeno que tomó del aire. La masa se conserva si se cuenta todo.',
    },
    hi: { ...M,
      q1: '{m} g {f} में कितने मोल हैं? (M = {M} g/mol)', h1: 'मोल = द्रव्यमान ÷ मोलर द्रव्यमान।',
      q2: '{n} मोल {f} का द्रव्यमान कितना है? (M = {M} g/mol)', h2: 'द्रव्यमान = मोल × मोलर द्रव्यमान।',
      q3: '{f} का मोलर द्रव्यमान ज्ञात कीजिए। ({g})', h3: 'सूत्र के हर परमाणु के परमाणु द्रव्यमान जोड़िए।',
      q4: 'अभिक्रिया {eq} में {m} g {A} से कितना {P} बनता है?', h4: 'द्रव्यमान → मोल, समीकरण का मोल अनुपात लगाइए, फिर मोल → द्रव्यमान।', s4b: 'मोल अनुपात {A} : {P} = {a} : {p}, इसलिए n({P}) = {n} × {p} ÷ {a} = {nP} mol',
      q5: 'अभिक्रिया {eq} में {m} g {P} बनाने के लिए कितना {A} चाहिए?', h5: 'उल्टा चलिए: पहले {P} के मोल, फिर मोल अनुपात, फिर {A} का द्रव्यमान।',
      q6: '{f} में {el} का द्रव्यमान प्रतिशत कितना है? ({g})', h6: 'पहले मोलर द्रव्यमान निकालिए, फिर उसमें {el} का द्रव्यमान प्रतिशत में।', s6a: '1 मोल में {el} का द्रव्यमान = {k} × {Ar} = {x} g',
      q7: '{mA} g {A} और {mB} g {B} की अभिक्रिया होती है: {eq}। कितना {P} बनता है?', h7: 'हर अभिकारक के मोल निकालकर उसके गुणांक से भाग दीजिए। छोटा परिणाम सीमांत अभिकर्मक है: वही उत्पाद तय करता है।',
      s7b: 'गुणांकों से भाग दीजिए: {A} → {xa}, {B} → {xb}। छोटा {lim} है: वही सीमांत अभिकर्मक है', s7c: 'n({P}) = {p} × {k} = {nP} mol',
      q8: '{mA} g {A} और {mB} g {B} की अभिक्रिया होती है: {eq}। अधिकता वाले अभिकारक का कितना द्रव्यमान बचता है?', h8: 'पहले सीमांत अभिकर्मक निकालिए। फिर दूसरे का कितना उपयोग हुआ, यह निकालकर घटाइए।',
      s8c: '{X} का उपयोग = {c} × {k} = {u} mol; बचा = {n} − {u} = {l} mol',
      q9: 'एक शिक्षिका {m} g कैल्शियम कार्बोनेट गरम करती हैं (CaCO₃ → CaO + CO₂) और {act} g कैल्शियम ऑक्साइड पाती हैं। प्रतिशत लब्धि कितनी है? (CaCO₃ = 100, CaO = 56 g/mol)', h9: 'समीकरण से सैद्धांतिक लब्धि, फिर % लब्धि = वास्तविक ÷ सैद्धांतिक × 100।',
      s9a: 'सैद्धांतिक लब्धि: n(CaO) = {n} मोल → {n} × 56 = {th} g', s9b: '% लब्धि = {act} ÷ {th} × 100 = {Y} %',
      c1q: 'किसमें अधिक अणु हैं: 1 मोल हाइड्रोजन गैस (H₂) या 1 मोल ऑक्सीजन गैस (O₂)?', c1a: 'ऑक्सीजन, क्योंकि उसके अणु भारी हैं', c1b: 'हाइड्रोजन, क्योंकि उसके अणु छोटे हैं', c1c: 'दोनों में बराबर', c1d: 'यह ताप पर निर्भर है', c1e: 'मोल एक गिनती है: किसी भी चीज़ के 1 मोल में 6.022 × 10²³ कण होते हैं। ऑक्सीजन प्रति मोल भारी है, पर अणुओं की संख्या बराबर है।',
      c2q: 'संतुलित समीकरण में दोनों ओर क्या बराबर होता है?', c2a: 'अणुओं की संख्या', c2b: 'हर तत्व के परमाणुओं की संख्या', c2c: 'पदार्थों के मोलों की संख्या', c2d: 'हर पदार्थ की अवस्था', c2e: 'परमाणु केवल पुनर्व्यवस्थित होते हैं, इसलिए हर तत्व के परमाणु दोनों ओर बराबर होते हैं (और इसलिए द्रव्यमान भी)। अणुओं या मोलों की संख्या बदल सकती है: 2H₂ + O₂ → 2H₂O में पहले 3 अणु और बाद में 2 हैं।',
      c3q: 'किसी अभिक्रिया में सीमांत अभिकर्मक क्या है?', c3a: 'कम द्रव्यमान वाला अभिकारक', c3b: 'कम मोलर द्रव्यमान वाला अभिकारक', c3c: 'सबसे अंत में बनने वाला उत्पाद', c3d: 'जो अभिकारक सबसे पहले खत्म होता है', c3e: 'द्रव्यमान नहीं, गुणांक से भाग दिए मोलों की तुलना कीजिए: जो अभिकारक पहले खत्म होता है वही अभिक्रिया रोकता है और उत्पाद की मात्रा तय करता है।',
      c4q: 'मैग्नीशियम का फीता हवा में एक क्रूसिबल में जलाया जाता है। सफ़ेद चूर्ण फीते से भारी क्यों है?', c4a: 'हवा की ऑक्सीजन मैग्नीशियम से जुड़ गई है', c4b: 'जलने पर द्रव्यमान बनता है', c4c: 'ज्वाला ऊष्मा देती है, और ऊष्मा का द्रव्यमान होता है', c4d: 'मैग्नीशियम फैल जाता है', c4e: '2Mg + O₂ → 2MgO: ऑक्साइड में मैग्नीशियम और हवा से ली गई ऑक्सीजन दोनों हैं। सब कुछ गिनें तो द्रव्यमान संरक्षित रहता है।',
    },
    te: { ...M,
      q1: '{m} g {f}లో ఎన్ని మోల్‌లు ఉన్నాయి? (M = {M} g/mol)', h1: 'మోల్‌లు = ద్రవ్యరాశి ÷ మోలార్ ద్రవ్యరాశి.',
      q2: '{n} మోల్ {f} ద్రవ్యరాశి ఎంత? (M = {M} g/mol)', h2: 'ద్రవ్యరాశి = మోల్‌లు × మోలార్ ద్రవ్యరాశి.',
      q3: '{f} మోలార్ ద్రవ్యరాశి కనుగొనండి. ({g})', h3: 'సూత్రంలోని ప్రతి పరమాణువు పరమాణు ద్రవ్యరాశిని కూడండి.',
      q4: '{eq} చర్యలో {m} g {A} నుండి ఎంత {P} ఏర్పడుతుంది?', h4: 'ద్రవ్యరాశి → మోల్‌లు, సమీకరణంలోని మోల్ నిష్పత్తి వాడండి, తర్వాత మోల్‌లు → ద్రవ్యరాశి.', s4b: 'మోల్ నిష్పత్తి {A} : {P} = {a} : {p}, కాబట్టి n({P}) = {n} × {p} ÷ {a} = {nP} mol',
      q5: '{eq} చర్యలో {m} g {P} తయారు చేయడానికి ఎంత {A} కావాలి?', h5: 'వెనక్కి పని చేయండి: ముందు {P} మోల్‌లు, తర్వాత మోల్ నిష్పత్తి, తర్వాత {A} ద్రవ్యరాశి.',
      q6: '{f}లో {el} ద్రవ్యరాశి శాతం ఎంత? ({g})', h6: 'ముందు మోలార్ ద్రవ్యరాశి కనుగొనండి, తర్వాత అందులో {el} ద్రవ్యరాశిని శాతంగా.', s6a: '1 మోల్‌లో {el} ద్రవ్యరాశి = {k} × {Ar} = {x} g',
      q7: '{mA} g {A}, {mB} g {B} చర్య జరుపుతాయి: {eq}. ఎంత {P} ఏర్పడుతుంది?', h7: 'ప్రతి క్రియాజనకం మోల్‌లు కనుగొని దాని గుణకంతో భాగించండి. చిన్న ఫలితం పరిమిత కారకం: అదే ఉత్పన్నాన్ని నిర్ణయిస్తుంది.',
      s7b: 'గుణకాలతో భాగించండి: {A} → {xa}, {B} → {xb}. చిన్నది {lim}: అదే పరిమిత కారకం', s7c: 'n({P}) = {p} × {k} = {nP} mol',
      q8: '{mA} g {A}, {mB} g {B} చర్య జరుపుతాయి: {eq}. అధికంగా ఉన్న క్రియాజనకం ఎంత ద్రవ్యరాశి మిగులుతుంది?', h8: 'ముందు పరిమిత కారకం కనుగొనండి. తర్వాత రెండోది ఎంత వాడబడిందో లెక్కించి తీసివేయండి.',
      s8c: '{X} వాడినది = {c} × {k} = {u} mol; మిగిలినది = {n} − {u} = {l} mol',
      q9: 'ఒక ఉపాధ్యాయురాలు {m} g కాల్షియం కార్బొనేట్‌ను వేడి చేసి (CaCO₃ → CaO + CO₂) {act} g కాల్షియం ఆక్సైడ్ పొందారు. శాత దిగుబడి ఎంత? (CaCO₃ = 100, CaO = 56 g/mol)', h9: 'సమీకరణం నుండి సైద్ధాంతిక దిగుబడి, తర్వాత % దిగుబడి = వాస్తవ ÷ సైద్ధాంతిక × 100.',
      s9a: 'సైద్ధాంతిక దిగుబడి: n(CaO) = {n} మోల్ → {n} × 56 = {th} g', s9b: '% దిగుబడి = {act} ÷ {th} × 100 = {Y} %',
      c1q: 'దేనిలో ఎక్కువ అణువులు ఉంటాయి: 1 మోల్ హైడ్రోజన్ వాయువు (H₂) లేదా 1 మోల్ ఆక్సిజన్ వాయువు (O₂)?', c1a: 'ఆక్సిజన్, దాని అణువులు బరువైనవి కాబట్టి', c1b: 'హైడ్రోజన్, దాని అణువులు చిన్నవి కాబట్టి', c1c: 'రెండింటిలో సమాన సంఖ్య', c1d: 'ఉష్ణోగ్రతపై ఆధారపడుతుంది', c1e: 'మోల్ ఒక లెక్క: దేనిదైనా 1 మోల్ అంటే 6.022 × 10²³ కణాలు. ఆక్సిజన్ మోల్‌కు బరువైనది, కానీ అణువుల సంఖ్య సమానం.',
      c2q: 'తుల్య సమీకరణంలో రెండు వైపులా ఏది సమానంగా ఉంటుంది?', c2a: 'అణువుల సంఖ్య', c2b: 'ప్రతి మూలకం పరమాణువుల సంఖ్య', c2c: 'పదార్థాల మోల్‌ల సంఖ్య', c2d: 'ప్రతి పదార్థం స్థితి', c2e: 'పరమాణువులు కేవలం తిరిగి అమరుతాయి, కాబట్టి ప్రతి మూలకం పరమాణువులు రెండు వైపులా సమానం (అందుకే ద్రవ్యరాశి కూడా). అణువుల లేదా మోల్‌ల సంఖ్య మారవచ్చు: 2H₂ + O₂ → 2H₂O లో ముందు 3 అణువులు, తర్వాత 2.',
      c3q: 'ఒక చర్యలో పరిమిత కారకం అంటే ఏమిటి?', c3a: 'తక్కువ ద్రవ్యరాశి ఉన్న క్రియాజనకం', c3b: 'తక్కువ మోలార్ ద్రవ్యరాశి ఉన్న క్రియాజనకం', c3c: 'చివరగా ఏర్పడే ఉత్పన్నం', c3d: 'ముందుగా అయిపోయే క్రియాజనకం', c3e: 'ద్రవ్యరాశులను కాదు, గుణకాలతో భాగించిన మోల్‌లను పోల్చండి: ముందుగా అయిపోయే క్రియాజనకం చర్యను ఆపి, ఉత్పన్నం ఎంతో నిర్ణయిస్తుంది.',
      c4q: 'మెగ్నీషియం రిబ్బనును గాలిలో మూసలో మండించారు. తెల్లని పొడి రిబ్బను కంటే బరువుగా ఎందుకు ఉంది?', c4a: 'గాలిలోని ఆక్సిజన్ మెగ్నీషియంతో కలిసింది', c4b: 'మండినప్పుడు ద్రవ్యరాశి పుడుతుంది', c4c: 'మంట ఉష్ణాన్ని ఇస్తుంది, ఉష్ణానికి ద్రవ్యరాశి ఉంది', c4d: 'మెగ్నీషియం వ్యాకోచిస్తుంది', c4e: '2Mg + O₂ → 2MgO: ఆక్సైడ్‌లో మెగ్నీషియం, గాలి నుండి తీసుకున్న ఆక్సిజన్ రెండూ ఉన్నాయి. అన్నీ లెక్కిస్తే ద్రవ్యరాశి నిత్యత్వం నిలుస్తుంది.',
    },
    ta: { ...M,
      q1: '{m} g {f} இல் எத்தனை மோல்கள் உள்ளன? (M = {M} g/mol)', h1: 'மோல்கள் = நிறை ÷ மோலார் நிறை.',
      q2: '{n} மோல் {f} இன் நிறை என்ன? (M = {M} g/mol)', h2: 'நிறை = மோல்கள் × மோலார் நிறை.',
      q3: '{f} இன் மோலார் நிறையைக் காணுங்கள். ({g})', h3: 'வாய்பாட்டில் உள்ள ஒவ்வொரு அணுவின் அணு நிறையையும் கூட்டுங்கள்.',
      q4: '{eq} வினையில் {m} g {A} இலிருந்து எவ்வளவு {P} உருவாகும்?', h4: 'நிறை → மோல்கள், சமன்பாட்டின் மோல் விகிதத்தைப் பயன்படுத்துங்கள், பிறகு மோல்கள் → நிறை.', s4b: 'மோல் விகிதம் {A} : {P} = {a} : {p}, எனவே n({P}) = {n} × {p} ÷ {a} = {nP} mol',
      q5: '{eq} வினையில் {m} g {P} தயாரிக்க எவ்வளவு {A} தேவை?', h5: 'பின்னோக்கிச் செல்லுங்கள்: முதலில் {P} இன் மோல்கள், பிறகு மோல் விகிதம், பிறகு {A} இன் நிறை.',
      q6: '{f} இல் {el} இன் நிறை சதவீதம் என்ன? ({g})', h6: 'முதலில் மோலார் நிறையைக் காணுங்கள், பிறகு அதில் {el} இன் நிறையைச் சதவீதமாக.', s6a: '1 மோலில் {el} இன் நிறை = {k} × {Ar} = {x} g',
      q7: '{mA} g {A}, {mB} g {B} வினைபுரிகின்றன: {eq}. எவ்வளவு {P} உருவாகும்?', h7: 'ஒவ்வொரு வினைபடு பொருளின் மோல்களைக் கண்டு அதன் கெழுவால் வகுக்கவும். சிறிய விடையே கட்டுப்படுத்தும் வினைப்பொருள்: அதுவே விளைபொருளைத் தீர்மானிக்கிறது.',
      s7b: 'கெழுக்களால் வகுக்கவும்: {A} → {xa}, {B} → {xb}. சிறியது {lim}: அதுவே கட்டுப்படுத்தும் வினைப்பொருள்', s7c: 'n({P}) = {p} × {k} = {nP} mol',
      q8: '{mA} g {A}, {mB} g {B} வினைபுரிகின்றன: {eq}. மிகுதியாக உள்ள வினைபடு பொருளில் எவ்வளவு நிறை மீதம் இருக்கும்?', h8: 'முதலில் கட்டுப்படுத்தும் வினைப்பொருளைக் காணுங்கள். பிறகு மற்றொன்றில் எவ்வளவு பயன்பட்டது எனக் கண்டு கழியுங்கள்.',
      s8c: '{X} பயன்பட்டது = {c} × {k} = {u} mol; மீதம் = {n} − {u} = {l} mol',
      q9: 'ஓர் ஆசிரியர் {m} g கால்சியம் கார்பனேட்டை வெப்பப்படுத்தி (CaCO₃ → CaO + CO₂) {act} g கால்சியம் ஆக்சைடு பெறுகிறார். சதவீத விளைச்சல் என்ன? (CaCO₃ = 100, CaO = 56 g/mol)', h9: 'சமன்பாட்டிலிருந்து கோட்பாட்டு விளைச்சல், பிறகு % விளைச்சல் = உண்மை ÷ கோட்பாட்டு × 100.',
      s9a: 'கோட்பாட்டு விளைச்சல்: n(CaO) = {n} மோல் → {n} × 56 = {th} g', s9b: '% விளைச்சல் = {act} ÷ {th} × 100 = {Y} %',
      c1q: 'எதில் அதிக மூலக்கூறுகள் உள்ளன: 1 மோல் ஹைட்ரஜன் வாயு (H₂) அல்லது 1 மோல் ஆக்சிஜன் வாயு (O₂)?', c1a: 'ஆக்சிஜன், அதன் மூலக்கூறுகள் கனமானவை என்பதால்', c1b: 'ஹைட்ரஜன், அதன் மூலக்கூறுகள் சிறியவை என்பதால்', c1c: 'இரண்டிலும் சம எண்ணிக்கை', c1d: 'வெப்பநிலையைப் பொறுத்தது', c1e: 'மோல் ஓர் எண்ணிக்கை: எதுவானாலும் 1 மோல் என்பது 6.022 × 10²³ துகள்கள். ஆக்சிஜன் ஒரு மோலுக்கு கனமானது, ஆனால் மூலக்கூறுகளின் எண்ணிக்கை சமம்.',
      c2q: 'சமன்செய்யப்பட்ட சமன்பாட்டில் இரு பக்கமும் எது சமமாக இருக்கும்?', c2a: 'மூலக்கூறுகளின் எண்ணிக்கை', c2b: 'ஒவ்வொரு தனிமத்தின் அணுக்களின் எண்ணிக்கை', c2c: 'பொருள்களின் மோல்களின் எண்ணிக்கை', c2d: 'ஒவ்வொரு பொருளின் நிலை', c2e: 'அணுக்கள் மறுசீரமைக்கப்படுகின்றன மட்டுமே, எனவே ஒவ்வொரு தனிமத்தின் அணுக்களும் இரு பக்கமும் சமம் (அதனால் நிறையும்). மூலக்கூறுகள் அல்லது மோல்களின் எண்ணிக்கை மாறலாம்: 2H₂ + O₂ → 2H₂O இல் முன்பு 3 மூலக்கூறுகள், பின்பு 2.',
      c3q: 'ஒரு வினையில் கட்டுப்படுத்தும் வினைப்பொருள் என்பது எது?', c3a: 'குறைந்த நிறை உள்ள வினைபடு பொருள்', c3b: 'குறைந்த மோலார் நிறை உள்ள வினைபடு பொருள்', c3c: 'கடைசியாக உருவாகும் விளைபொருள்', c3d: 'முதலில் தீர்ந்துவிடும் வினைபடு பொருள்', c3e: 'நிறைகளை அல்ல, கெழுக்களால் வகுத்த மோல்களை ஒப்பிடுங்கள்: முதலில் தீரும் வினைபடு பொருள் வினையை நிறுத்தி, விளைபொருளின் அளவைத் தீர்மானிக்கிறது.',
      c4q: 'மெக்னீசியம் நாடா காற்றில் ஒரு புடக்குகையில் எரிக்கப்படுகிறது. வெள்ளைத் தூள் நாடாவை விட ஏன் கனமாக உள்ளது?', c4a: 'காற்றிலுள்ள ஆக்சிஜன் மெக்னீசியத்துடன் சேர்ந்துள்ளது', c4b: 'எரியும்போது நிறை உருவாகிறது', c4c: 'சுடர் வெப்பம் தருகிறது, வெப்பத்துக்கு நிறை உண்டு', c4d: 'மெக்னீசியம் விரிவடைகிறது', c4e: '2Mg + O₂ → 2MgO: ஆக்சைடில் மெக்னீசியமும் காற்றிலிருந்து எடுத்த ஆக்சிஜனும் உள்ளன. எல்லாவற்றையும் கணக்கிட்டால் நிறை மாறாது.',
    },
    kn: { ...M,
      q1: '{m} g {f} ನಲ್ಲಿ ಎಷ್ಟು ಮೋಲ್‌ಗಳಿವೆ? (M = {M} g/mol)', h1: 'ಮೋಲ್‌ಗಳು = ರಾಶಿ ÷ ಮೋಲಾರ್ ರಾಶಿ.',
      q2: '{n} ಮೋಲ್ {f} ನ ರಾಶಿ ಎಷ್ಟು? (M = {M} g/mol)', h2: 'ರಾಶಿ = ಮೋಲ್‌ಗಳು × ಮೋಲಾರ್ ರಾಶಿ.',
      q3: '{f} ನ ಮೋಲಾರ್ ರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ. ({g})', h3: 'ಸೂತ್ರದಲ್ಲಿರುವ ಪ್ರತಿ ಪರಮಾಣುವಿನ ಪರಮಾಣು ರಾಶಿಯನ್ನು ಕೂಡಿಸಿ.',
      q4: '{eq} ಕ್ರಿಯೆಯಲ್ಲಿ {m} g {A} ಯಿಂದ ಎಷ್ಟು {P} ಉಂಟಾಗುತ್ತದೆ?', h4: 'ರಾಶಿ → ಮೋಲ್‌ಗಳು, ಸಮೀಕರಣದ ಮೋಲ್ ಅನುಪಾತ ಬಳಸಿ, ನಂತರ ಮೋಲ್‌ಗಳು → ರಾಶಿ.', s4b: 'ಮೋಲ್ ಅನುಪಾತ {A} : {P} = {a} : {p}, ಆದ್ದರಿಂದ n({P}) = {n} × {p} ÷ {a} = {nP} mol',
      q5: '{eq} ಕ್ರಿಯೆಯಲ್ಲಿ {m} g {P} ತಯಾರಿಸಲು ಎಷ್ಟು {A} ಬೇಕು?', h5: 'ಹಿಮ್ಮುಖವಾಗಿ ಹೋಗಿ: ಮೊದಲು {P} ನ ಮೋಲ್‌ಗಳು, ನಂತರ ಮೋಲ್ ಅನುಪಾತ, ನಂತರ {A} ನ ರಾಶಿ.',
      q6: '{f} ನಲ್ಲಿ {el} ನ ರಾಶಿ ಶೇಕಡಾ ಎಷ್ಟು? ({g})', h6: 'ಮೊದಲು ಮೋಲಾರ್ ರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ, ನಂತರ ಅದರಲ್ಲಿ {el} ನ ರಾಶಿಯನ್ನು ಶೇಕಡಾವಾಗಿ.', s6a: '1 ಮೋಲ್‌ನಲ್ಲಿ {el} ನ ರಾಶಿ = {k} × {Ar} = {x} g',
      q7: '{mA} g {A} ಮತ್ತು {mB} g {B} ಕ್ರಿಯೆ ನಡೆಸುತ್ತವೆ: {eq}. ಎಷ್ಟು {P} ಉಂಟಾಗುತ್ತದೆ?', h7: 'ಪ್ರತಿ ಕ್ರಿಯಾಕಾರಿಯ ಮೋಲ್‌ಗಳನ್ನು ಕಂಡು ಅದರ ಗುಣಾಂಕದಿಂದ ಭಾಗಿಸಿ. ಚಿಕ್ಕ ಫಲಿತಾಂಶವೇ ಮಿತಿಗೊಳಿಸುವ ಕಾರಕ: ಅದೇ ಉತ್ಪನ್ನವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ.',
      s7b: 'ಗುಣಾಂಕಗಳಿಂದ ಭಾಗಿಸಿ: {A} → {xa}, {B} → {xb}. ಚಿಕ್ಕದು {lim}: ಅದೇ ಮಿತಿಗೊಳಿಸುವ ಕಾರಕ', s7c: 'n({P}) = {p} × {k} = {nP} mol',
      q8: '{mA} g {A} ಮತ್ತು {mB} g {B} ಕ್ರಿಯೆ ನಡೆಸುತ್ತವೆ: {eq}. ಹೆಚ್ಚುವರಿಯಾಗಿರುವ ಕ್ರಿಯಾಕಾರಿಯ ಎಷ್ಟು ರಾಶಿ ಉಳಿಯುತ್ತದೆ?', h8: 'ಮೊದಲು ಮಿತಿಗೊಳಿಸುವ ಕಾರಕ ಕಂಡುಹಿಡಿಯಿರಿ. ನಂತರ ಇನ್ನೊಂದರ ಎಷ್ಟು ಬಳಕೆಯಾಯಿತು ಎಂದು ಕಂಡು ಕಳೆಯಿರಿ.',
      s8c: '{X} ಬಳಕೆ = {c} × {k} = {u} mol; ಉಳಿದದ್ದು = {n} − {u} = {l} mol',
      q9: 'ಒಬ್ಬ ಶಿಕ್ಷಕಿ {m} g ಕ್ಯಾಲ್ಸಿಯಂ ಕಾರ್ಬೊನೇಟ್ ಕಾಯಿಸಿ (CaCO₃ → CaO + CO₂) {act} g ಕ್ಯಾಲ್ಸಿಯಂ ಆಕ್ಸೈಡ್ ಪಡೆಯುತ್ತಾರೆ. ಶೇಕಡಾ ಇಳುವರಿ ಎಷ್ಟು? (CaCO₃ = 100, CaO = 56 g/mol)', h9: 'ಸಮೀಕರಣದಿಂದ ಸೈದ್ಧಾಂತಿಕ ಇಳುವರಿ, ನಂತರ % ಇಳುವರಿ = ನಿಜವಾದ ÷ ಸೈದ್ಧಾಂತಿಕ × 100.',
      s9a: 'ಸೈದ್ಧಾಂತಿಕ ಇಳುವರಿ: n(CaO) = {n} ಮೋಲ್ → {n} × 56 = {th} g', s9b: '% ಇಳುವರಿ = {act} ÷ {th} × 100 = {Y} %',
      c1q: 'ಯಾವುದರಲ್ಲಿ ಹೆಚ್ಚು ಅಣುಗಳಿವೆ: 1 ಮೋಲ್ ಹೈಡ್ರೋಜನ್ ಅನಿಲ (H₂) ಅಥವಾ 1 ಮೋಲ್ ಆಮ್ಲಜನಕ ಅನಿಲ (O₂)?', c1a: 'ಆಮ್ಲಜನಕ, ಅದರ ಅಣುಗಳು ಭಾರವಾದ್ದರಿಂದ', c1b: 'ಹೈಡ್ರೋಜನ್, ಅದರ ಅಣುಗಳು ಚಿಕ್ಕವಾದ್ದರಿಂದ', c1c: 'ಎರಡರಲ್ಲೂ ಸಮ ಸಂಖ್ಯೆ', c1d: 'ತಾಪವನ್ನು ಅವಲಂಬಿಸುತ್ತದೆ', c1e: 'ಮೋಲ್ ಒಂದು ಎಣಿಕೆ: ಯಾವುದರದ್ದೇ 1 ಮೋಲ್ ಎಂದರೆ 6.022 × 10²³ ಕಣಗಳು. ಆಮ್ಲಜನಕ ಪ್ರತಿ ಮೋಲ್‌ಗೆ ಭಾರ, ಆದರೆ ಅಣುಗಳ ಸಂಖ್ಯೆ ಸಮ.',
      c2q: 'ಸಮತೋಲಿತ ಸಮೀಕರಣದಲ್ಲಿ ಎರಡೂ ಕಡೆ ಯಾವುದು ಸಮವಾಗಿರುತ್ತದೆ?', c2a: 'ಅಣುಗಳ ಸಂಖ್ಯೆ', c2b: 'ಪ್ರತಿ ಧಾತುವಿನ ಪರಮಾಣುಗಳ ಸಂಖ್ಯೆ', c2c: 'ವಸ್ತುಗಳ ಮೋಲ್‌ಗಳ ಸಂಖ್ಯೆ', c2d: 'ಪ್ರತಿ ವಸ್ತುವಿನ ಸ್ಥಿತಿ', c2e: 'ಪರಮಾಣುಗಳು ಕೇವಲ ಮರುಜೋಡಣೆಯಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಧಾತುವಿನ ಪರಮಾಣುಗಳು ಎರಡೂ ಕಡೆ ಸಮ (ಆದ್ದರಿಂದ ರಾಶಿಯೂ). ಅಣುಗಳ ಅಥವಾ ಮೋಲ್‌ಗಳ ಸಂಖ್ಯೆ ಬದಲಾಗಬಹುದು: 2H₂ + O₂ → 2H₂O ನಲ್ಲಿ ಮೊದಲು 3 ಅಣುಗಳು, ನಂತರ 2.',
      c3q: 'ಕ್ರಿಯೆಯಲ್ಲಿ ಮಿತಿಗೊಳಿಸುವ ಕಾರಕ ಎಂದರೇನು?', c3a: 'ಕಡಿಮೆ ರಾಶಿಯ ಕ್ರಿಯಾಕಾರಿ', c3b: 'ಕಡಿಮೆ ಮೋಲಾರ್ ರಾಶಿಯ ಕ್ರಿಯಾಕಾರಿ', c3c: 'ಕೊನೆಯಲ್ಲಿ ಉಂಟಾಗುವ ಉತ್ಪನ್ನ', c3d: 'ಮೊದಲು ಮುಗಿದುಹೋಗುವ ಕ್ರಿಯಾಕಾರಿ', c3e: 'ರಾಶಿಗಳನ್ನಲ್ಲ, ಗುಣಾಂಕಗಳಿಂದ ಭಾಗಿಸಿದ ಮೋಲ್‌ಗಳನ್ನು ಹೋಲಿಸಿ: ಮೊದಲು ಮುಗಿಯುವ ಕ್ರಿಯಾಕಾರಿ ಕ್ರಿಯೆಯನ್ನು ನಿಲ್ಲಿಸಿ ಉತ್ಪನ್ನದ ಪ್ರಮಾಣ ನಿರ್ಧರಿಸುತ್ತದೆ.',
      c4q: 'ಮೆಗ್ನೀಸಿಯಮ್ ಪಟ್ಟಿಯನ್ನು ಗಾಳಿಯಲ್ಲಿ ಮೂಸೆಯಲ್ಲಿ ಉರಿಸಲಾಗಿದೆ. ಬಿಳಿ ಪುಡಿ ಪಟ್ಟಿಗಿಂತ ಭಾರವೇಕೆ?', c4a: 'ಗಾಳಿಯ ಆಮ್ಲಜನಕ ಮೆಗ್ನೀಸಿಯಮ್‌ನೊಂದಿಗೆ ಸೇರಿದೆ', c4b: 'ಉರಿಯುವಾಗ ರಾಶಿ ಸೃಷ್ಟಿಯಾಗುತ್ತದೆ', c4c: 'ಜ್ವಾಲೆ ಉಷ್ಣ ನೀಡುತ್ತದೆ, ಉಷ್ಣಕ್ಕೆ ರಾಶಿ ಇದೆ', c4d: 'ಮೆಗ್ನೀಸಿಯಮ್ ಹಿಗ್ಗುತ್ತದೆ', c4e: '2Mg + O₂ → 2MgO: ಆಕ್ಸೈಡ್‌ನಲ್ಲಿ ಮೆಗ್ನೀಸಿಯಮ್ ಮತ್ತು ಗಾಳಿಯಿಂದ ತೆಗೆದುಕೊಂಡ ಆಮ್ಲಜನಕ ಎರಡೂ ಇವೆ. ಎಲ್ಲವನ್ನೂ ಎಣಿಸಿದರೆ ರಾಶಿ ಸಂರಕ್ಷಿತವಾಗಿರುತ್ತದೆ.',
    },
  },
};
// formulas written inside the strings (CaCO₃, MgO …) get the same invisible joiner; {placeholders} are left alone
const S = TB_BANK.stoich.s; for (const L in S) for (const k in S[L]) S[L][k] = S[L][k].replace(/\{\w+\}|[A-Za-z]{3,}/g, m => m[0] === '{' ? m : F(m));
})();
