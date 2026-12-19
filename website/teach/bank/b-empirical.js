// Practice bank: percentage composition, empirical and molecular formulae, water of crystallisation. Every formula is built
// by the code from atom counts, so the right option is always the one the arithmetic gives. Format: /home/claude/t/bank/BANK-FORMAT.md
(function(){
const J = '⁠', F = s => s.replace(/[A-Za-z]{3,}/g, w => w[0] + w.slice(1).replace(/[A-Z]/g, c => J + c));   // word joiner keeps CuO, CaCO₃ … from reading as Latin words
const AR = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, P: 31, S: 32, K: 39, Ca: 40, Fe: 56, Cu: 64 };
const SUBD = '₀₁₂₃₄₅₆₇₈₉', sub = n => n === 1 ? '' : String(n).split('').map(d => SUBD[+d]).join('');
const fm = c => F(c.map(([e, k]) => e + sub(k)).join(''));   // [[el, count], …] → formula text
const gcd = (a, b) => b ? gcd(b, a % b) : a, gcdAll = c => c.reduce((g, [, k]) => gcd(g, k), 0);
const mass = c => c.reduce((s, [e, k]) => s + AR[e] * k, 0), terms = c => c.map(([e, k]) => k > 1 ? k + ' × ' + AR[e] : String(AR[e])).join(' + ');
const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100, s3 = x => +x.toPrecision(3);
const scale = (c, n) => c.map(([e, k]) => [e, k * n]);
// empirical formulae (already simplest), for working out from masses or percentages
const EMP = [[['C', 1], ['H', 4]], [['C', 1], ['H', 3]], [['C', 1], ['H', 2]], [['C', 1], ['H', 2], ['O', 1]], [['N', 1], ['O', 2]], [['P', 2], ['O', 5]], [['C', 2], ['H', 5]],
  [['Fe', 2], ['O', 3]], [['Al', 2], ['O', 3]], [['Mg', 1], ['O', 1]], [['Fe', 3], ['O', 4]], [['Ca', 1], ['C', 1], ['O', 3]], [['Na', 2], ['S', 1], ['O', 4]], [['Cu', 2], ['O', 1]], [['S', 1], ['O', 3]], [['C', 3], ['H', 8]], [['K', 2], ['O', 1]]];
// [empirical, multiplier] → molecular formulae of real substances
const MOL = [[[['C', 1], ['H', 2], ['O', 1]], 6], [[['C', 1], ['H', 2]], 2], [[['C', 1], ['H', 2]], 3], [[['C', 1], ['H', 1]], 6], [[['C', 2], ['H', 5]], 2], [[['C', 1], ['H', 3]], 2],
  [[['N', 1], ['O', 2]], 2], [[['P', 2], ['O', 5]], 2], [[['H', 1], ['O', 1]], 2], [[['C', 1], ['H', 2], ['O', 1]], 2], [[['C', 4], ['H', 9]], 2]];
// hydrates: [anhydrous formula, M, x]
const HYD = [['CuSO₄', 160, 5], ['MgSO₄', 120, 7], ['Na₂CO₃', 106, 10], ['BaCl₂', 208, 2], ['CaCl₂', 111, 6]];
// four different options, the right one first in the list given; returns shuffled {o, a}
const choose = (R, right, wrong) => { const o = [right]; for (const w of wrong) if (o.length < 4 && !o.includes(w)) o.push(w); const s = R.shuffle(o); return { o: s, a: s.indexOf(right) }; };
// working from grams (or % = grams in 100 g) of each element to the formula
const work = (c, g) => { const mn = Math.min(...c.map(([, k]) => k)), k = mn / gcdAll(c);
  return { mol: c.map(([e], i) => e + ': ' + g[i] + ' ÷ ' + AR[e] + ' = ' + s3(g[i] / AR[e])).join('; '), mn: s3(Math.min(...c.map(([e], i) => g[i] / AR[e]))),
    ra: c.map(([e, n]) => e + ' ' + r2(n / mn)).join(' : '), k }; };
const naive = (c, g) => { const mn = Math.min(...g); return fm(c.map(([e], i) => [e, Math.max(1, Math.round(g[i] / mn))])); };   // the "forgot to divide by Ar" mistake
const M = {
  s1a: 'M({f}) = {t} = {M} g/mol', s1b: '% {el} = {x} ÷ {M} × 100 = {p} %', mols: '{mol}', s4b: 'n = {M} ÷ {E} = {n}',
  s7c: 'x = {nw} ÷ {n} = {x}',
};
TB_BANK.empirical = {
  g: [
    { lv: 1, f(R) { const c = R.pick(EMP.concat(MOL.map(([e, n]) => scale(e, n)))), [el, k] = R.pick(c), Mm = mass(c), x = k * AR[el], p = x / Mm * 100;
      return { q: ['q1', { el, f: fm(c), g: c.map(([e]) => e + ' = ' + AR[e]).join(', ') }], a: p, u: '%', sf: 3, h: ['h1'], st: [['s1a', { f: fm(c), t: terms(c), M: Mm }], ['s1b', { el, x, M: Mm, p: r1(p) }]] }; } },
    { lv: 1, f(R) { const [e, n] = R.pick(MOL), m = scale(e, n), E = fm(e), w = [fm(m), fm(e.map(([x, k], i) => [x, i ? k * 2 : k])), fm(e.slice().reverse()), fm(scale(e, 2)), fm(e.map(([x, k]) => [x, k + 1]))], { o, a } = choose(R, E, w);
      return { q: ['q2', { f: fm(m) }], o, a, h: ['h2'], st: [['s2', { f: fm(m), n, e: E }]] }; } },
    { lv: 2, f(R) { const c = R.pick(EMP), t = R.pick([0.05, 0.1, 0.2, 0.25]), g = c.map(([e, k]) => r2(t * k * AR[e])), W = work(c, g), E = fm(c),
        { o, a } = choose(R, E, [naive(c, g), fm(c.slice().reverse()), fm(c.map(([x, k]) => [x, k + 1])), fm(scale(c, 2))]);
      return { q: ['q3', { list: c.map(([e], i) => g[i] + ' g ' + e).join(', ') }], o, a, h: ['h3'], st: [['mols', { mol: W.mol }], ['s3b', { mn: W.mn, ra: W.ra }], [W.k > 1 ? 's3c' : 's3d', { k: W.k, f: E }]] }; } },
    { lv: 2, f(R) { const [e, n] = R.pick(MOL), Ee = mass(e), Mm = Ee * n, ns = R.shuffle([1, 2, 3, 4, 6].filter(x => x !== n)).slice(0, 3), { o, a } = choose(R, fm(scale(e, n)), ns.map(k => fm(scale(e, k))));
      return { q: ['q4', { e: fm(e), M: Mm }], o, a, h: ['h4'], st: [['s4a', { e: fm(e), E: Ee }], ['s4b', { M: Mm, E: Ee, n }], ['s4c', { e: fm(e), n, f: fm(scale(e, n)) }]] }; } },
    { lv: 3, f(R) { const c = R.pick(EMP.filter(x => x.length > 1)), Mm = mass(c), p = c.map(([e, k]) => r1(k * AR[e] / Mm * 100)), W = work(c, p), E = fm(c),
        { o, a } = choose(R, E, [naive(c, p), fm(c.slice().reverse()), fm(c.map(([x, k]) => [x, k + 1])), fm(scale(c, 2))]);
      return { q: ['q5', { list: c.map(([e], i) => p[i] + ' % ' + e).join(', ') }], o, a, h: ['h5'], st: [['s5a'], ['mols', { mol: W.mol }], ['s3b', { mn: W.mn, ra: W.ra }], [W.k > 1 ? 's3c' : 's3d', { k: W.k, f: E }]] }; } },
    { lv: 3, f(R) { const [e, n] = R.pick(MOL), Ee = mass(e), Mm = Ee * n, p = e.map(([x, k]) => r1(k * AR[x] / Ee * 100)), W = work(e, p), ns = R.shuffle([1, 2, 3, 4, 6].filter(x => x !== n)).slice(0, 3),
        { o, a } = choose(R, fm(scale(e, n)), ns.map(k => fm(scale(e, k))));
      return { q: ['q6', { list: e.map(([x], i) => p[i] + ' % ' + x).join(', '), M: Mm }], o, a, h: ['h6'], st: [['mols', { mol: W.mol }], ['s3b', { mn: W.mn, ra: W.ra }], [W.k > 1 ? 's3c' : 's3d', { k: W.k, f: fm(e) }], ['s4a', { e: fm(e), E: Ee }], ['s4b', { M: Mm, E: Ee, n }], ['s4c', { e: fm(e), n, f: fm(scale(e, n)) }]] }; } },
    { lv: 3, f(R) { const [f, Mm, x] = R.pick(HYD), n = R.pick([0.01, 0.02, 0.025, 0.05]), m2 = +(n * Mm).toFixed(3), w = +(n * x * 18).toFixed(3), m1 = +(m2 + w).toFixed(3), nw = +(w / 18).toFixed(4);
      return { q: ['q7', { f: F(f), m1, m2, M: Mm }], a: x, h: ['h7'], st: [['s7a', { m1, m2, w }], ['s7b', { f: F(f), m2, M: Mm, n, w, nw }], ['s7c', { nw, n, x }]] }; } },
  ],
  c: [
    { q: 'c1q', o: ['c1a', 'c1b', 'c1c', 'c1d'], a: 3, e: 'c1e' },
    { q: 'c2q', o: ['c2a', 'c2b', 'c2c', 'c2d'], a: 0, e: 'c2e' },
    { q: 'c3q', o: ['c3a', 'c3b', 'c3c', 'c3d'], a: 2, e: 'c3e' },
    { q: 'c4q', o: ['c4a', 'c4b', 'c4c', 'c4d'], a: 1, e: 'c4e' },
  ],
  s: {
    en: { ...M,
      q1: 'What is the percentage by mass of {el} in {f}? ({g})', h1: 'Find the molar mass, then the mass of that element in it, as a percentage.',
      q2: 'What is the empirical formula of {f}?', h2: 'Divide all the numbers of atoms by the biggest number that goes into all of them.', s2: 'The numbers of atoms in {f} all divide by {n}: {e}',
      q3: 'A sample of a compound contains {list}. What is its empirical formula?', h3: 'Mass ÷ atomic mass gives moles; then divide by the smallest number of moles.',
      s3b: 'Divide by the smallest ({mn}): {ra}', s3c: 'Multiply by {k} to get whole numbers: {f}', s3d: 'These are already whole numbers: {f}',
      q4: 'A compound has the empirical formula {e} and a molar mass of {M} g/mol. What is its molecular formula?', h4: 'Molecular formula = (empirical formula) × (molar mass ÷ empirical formula mass).',
      s4a: 'Empirical formula mass of {e} = {E} g/mol', s4c: 'Molecular formula = ({e}) × {n} = {f}',
      q5: 'A compound contains {list} by mass. What is its empirical formula?', h5: 'Take 100 g, so each % becomes grams. Then grams ÷ atomic mass, and divide by the smallest.', s5a: 'In 100 g, each % is a mass in grams',
      q6: 'A compound contains {list} by mass, and its molar mass is {M} g/mol. What is its molecular formula?', h6: 'Find the empirical formula first, then compare its mass with the molar mass.',
      q7: 'In a school lab, {m1} g of hydrated {f} crystals ({f}·xH₂O) are heated in a crucible until only {m2} g of anhydrous {f} is left. What is x? ({f} = {M} g/mol, H₂O = 18 g/mol)', h7: 'The mass lost is water. Compare moles of water with moles of the anhydrous salt.',
      s7a: 'Mass of water lost = {m1} − {m2} = {w} g', s7b: 'n({f}) = {m2} ÷ {M} = {n} mol; n(H₂O) = {w} ÷ 18 = {nw} mol',
      c1q: 'Glucose is C₆H₁₂O₆ and ethanoic acid is C₂H₄O₂. What do they have in common?', c1a: 'The same molecular formula', c1b: 'The same molar mass', c1c: 'Nothing', c1d: 'The same empirical formula, CH₂O', c1e: 'Both reduce to the ratio 1 : 2 : 1, so both have the empirical formula CH₂O, but their molecules are different sizes.',
      c2q: 'Why do we “take 100 g” when working from percentages?', c2a: 'Then each percentage is simply a mass in grams', c2b: 'Because every compound weighs 100 g', c2c: 'Because a mole is 100 g', c2d: 'To make the answer bigger', c2e: 'Any mass would work, but in 100 g, 40 % means 40 g. The ratio of atoms does not depend on the sample size.',
      c3q: 'A student finds the ratio of atoms by dividing the percentages by each other, without using atomic masses. Why is this wrong?', c3a: 'Percentages cannot be divided', c3b: 'It is right, atoms all weigh the same', c3c: 'Atoms of different elements have different masses, so equal masses are not equal numbers of atoms', c3d: 'You must multiply by the atomic mass instead', c3e: 'A formula counts atoms. To turn grams into a count (moles) you divide by each element’s atomic mass.',
      c4q: 'The mole ratio comes out as Fe 1 : O 1.5. What is the empirical formula?', c4a: 'FeO', c4b: 'Fe₂O₃', c4c: 'FeO₂', c4d: 'Fe₁O₁.₅', c4e: 'Formulas need whole numbers. 1.5 is not a rounding error, so multiply both by 2: 2 : 3, Fe₂O₃.',
    },
    es: { ...M,
      q1: '¿Cuál es el porcentaje en masa de {el} en {f}? ({g})', h1: 'Halla la masa molar y después la masa de ese elemento que contiene, como porcentaje.',
      q2: '¿Cuál es la fórmula empírica de {f}?', h2: 'Divide todos los números de átomos entre el mayor número que los divida a todos.', s2: 'Los números de átomos de {f} se dividen todos entre {n}: {e}',
      q3: 'Una muestra de un compuesto contiene {list}. ¿Cuál es su fórmula empírica?', h3: 'Masa ÷ masa atómica da los moles; después divide entre el menor número de moles.',
      s3b: 'Divide entre el menor ({mn}): {ra}', s3c: 'Multiplica por {k} para tener enteros: {f}', s3d: 'Ya son números enteros: {f}',
      q4: 'Un compuesto tiene la fórmula empírica {e} y una masa molar de {M} g/mol. ¿Cuál es su fórmula molecular?', h4: 'Fórmula molecular = (fórmula empírica) × (masa molar ÷ masa de la fórmula empírica).',
      s4a: 'Masa de la fórmula empírica {e} = {E} g/mol', s4c: 'Fórmula molecular = ({e}) × {n} = {f}',
      q5: 'Un compuesto contiene {list} en masa. ¿Cuál es su fórmula empírica?', h5: 'Toma 100 g, así cada % son gramos. Después gramos ÷ masa atómica y divide entre el menor.', s5a: 'En 100 g, cada % es una masa en gramos',
      q6: 'Un compuesto contiene {list} en masa y su masa molar es {M} g/mol. ¿Cuál es su fórmula molecular?', h6: 'Primero halla la fórmula empírica y después compara su masa con la masa molar.',
      q7: 'En el laboratorio del colegio se calientan en un crisol {m1} g de cristales de {f} hidratado ({f}·xH₂O) hasta que quedan {m2} g de {f} anhidro. ¿Cuánto vale x? ({f} = {M} g/mol, H₂O = 18 g/mol)', h7: 'La masa perdida es agua. Compara los moles de agua con los moles de la sal anhidra.',
      s7a: 'Masa de agua perdida = {m1} − {m2} = {w} g', s7b: 'n({f}) = {m2} ÷ {M} = {n} mol; n(H₂O) = {w} ÷ 18 = {nw} mol',
      c1q: 'La glucosa es C₆H₁₂O₆ y el ácido etanoico es C₂H₄O₂. ¿Qué tienen en común?', c1a: 'La misma fórmula molecular', c1b: 'La misma masa molar', c1c: 'Nada', c1d: 'La misma fórmula empírica, CH₂O', c1e: 'Las dos se reducen a la razón 1 : 2 : 1, así que tienen la fórmula empírica CH₂O, aunque sus moléculas son de distinto tamaño.',
      c2q: '¿Por qué se «toman 100 g» al trabajar con porcentajes?', c2a: 'Así cada porcentaje es simplemente una masa en gramos', c2b: 'Porque todo compuesto pesa 100 g', c2c: 'Porque un mol son 100 g', c2d: 'Para que la respuesta salga mayor', c2e: 'Serviría cualquier masa, pero en 100 g, 40 % significa 40 g. La razón de átomos no depende del tamaño de la muestra.',
      c3q: 'Un estudiante halla la razón de átomos dividiendo los porcentajes entre sí, sin usar las masas atómicas. ¿Por qué está mal?', c3a: 'Los porcentajes no se pueden dividir', c3b: 'Está bien, todos los átomos pesan lo mismo', c3c: 'Los átomos de elementos distintos tienen masas distintas, así que masas iguales no son números iguales de átomos', c3d: 'Hay que multiplicar por la masa atómica', c3e: 'Una fórmula cuenta átomos. Para pasar de gramos a una cuenta (moles) se divide entre la masa atómica de cada elemento.',
      c4q: 'La razón de moles sale Fe 1 : O 1.5. ¿Cuál es la fórmula empírica?', c4a: 'FeO', c4b: 'Fe₂O₃', c4c: 'FeO₂', c4d: 'Fe₁O₁.₅', c4e: 'Las fórmulas necesitan números enteros. 1.5 no es un error de redondeo, así que se multiplican los dos por 2: 2 : 3, Fe₂O₃.',
    },
    hi: { ...M,
      q1: '{f} में {el} का द्रव्यमान प्रतिशत कितना है? ({g})', h1: 'मोलर द्रव्यमान निकालें, फिर उसमें उस तत्व का द्रव्यमान प्रतिशत के रूप में।',
      q2: '{f} का मूलानुपाती सूत्र क्या है?', h2: 'परमाणुओं की सभी संख्याओं को उस सबसे बड़ी संख्या से भाग दें जो सबको पूरा बाँटती है।', s2: '{f} के परमाणुओं की सभी संख्याएँ {n} से बँटती हैं: {e}',
      q3: 'एक यौगिक के नमूने में {list} है। उसका मूलानुपाती सूत्र क्या है?', h3: 'द्रव्यमान ÷ परमाणु द्रव्यमान से मोल मिलते हैं; फिर सबसे छोटे मोल से भाग दें।',
      s3b: 'सबसे छोटे ({mn}) से भाग दें: {ra}', s3c: 'पूर्ण संख्याओं के लिए {k} से गुणा करें: {f}', s3d: 'ये पहले से पूर्ण संख्याएँ हैं: {f}',
      q4: 'एक यौगिक का मूलानुपाती सूत्र {e} और मोलर द्रव्यमान {M} g/mol है। उसका आणविक सूत्र क्या है?', h4: 'आणविक सूत्र = (मूलानुपाती सूत्र) × (मोलर द्रव्यमान ÷ मूलानुपाती सूत्र द्रव्यमान)।',
      s4a: '{e} का मूलानुपाती सूत्र द्रव्यमान = {E} g/mol', s4c: 'आणविक सूत्र = ({e}) × {n} = {f}',
      q5: 'एक यौगिक में द्रव्यमान से {list} है। उसका मूलानुपाती सूत्र क्या है?', h5: '100 g लें, तो हर % ग्राम बन जाता है। फिर ग्राम ÷ परमाणु द्रव्यमान, और सबसे छोटे से भाग।', s5a: '100 g में हर % ग्राम में द्रव्यमान है',
      q6: 'एक यौगिक में द्रव्यमान से {list} है और उसका मोलर द्रव्यमान {M} g/mol है। उसका आणविक सूत्र क्या है?', h6: 'पहले मूलानुपाती सूत्र निकालें, फिर उसके द्रव्यमान की मोलर द्रव्यमान से तुलना करें।',
      q7: 'स्कूल की प्रयोगशाला में {m1} g जलयोजित {f} क्रिस्टल ({f}·xH₂O) को क्रूसिबल में तब तक गरम किया जाता है जब तक {m2} g निर्जल {f} न बचे। x कितना है? ({f} = {M} g/mol, H₂O = 18 g/mol)', h7: 'घटा हुआ द्रव्यमान पानी है। पानी के मोल की निर्जल लवण के मोल से तुलना करें।',
      s7a: 'निकला पानी = {m1} − {m2} = {w} g', s7b: 'n({f}) = {m2} ÷ {M} = {n} mol; n(H₂O) = {w} ÷ 18 = {nw} mol',
      c1q: 'ग्लूकोज़ C₆H₁₂O₆ है और एथेनोइक अम्ल C₂H₄O₂। इनमें क्या समान है?', c1a: 'एक ही आणविक सूत्र', c1b: 'एक ही मोलर द्रव्यमान', c1c: 'कुछ नहीं', c1d: 'एक ही मूलानुपाती सूत्र, CH₂O', c1e: 'दोनों 1 : 2 : 1 अनुपात में बदलते हैं, इसलिए दोनों का मूलानुपाती सूत्र CH₂O है, पर उनके अणु अलग आकार के हैं।',
      c2q: 'प्रतिशत से काम करते समय हम “100 g” क्यों लेते हैं?', c2a: 'तब हर प्रतिशत सीधे ग्राम में द्रव्यमान बन जाता है', c2b: 'क्योंकि हर यौगिक 100 g का होता है', c2c: 'क्योंकि एक मोल 100 g होता है', c2d: 'उत्तर बड़ा करने के लिए', c2e: 'कोई भी द्रव्यमान चलेगा, पर 100 g में 40 % का अर्थ 40 g है। परमाणुओं का अनुपात नमूने के आकार पर निर्भर नहीं करता।',
      c3q: 'एक विद्यार्थी परमाणु द्रव्यमान के बिना, प्रतिशतों को आपस में भाग देकर परमाणुओं का अनुपात निकालता है। यह गलत क्यों है?', c3a: 'प्रतिशतों को भाग नहीं दिया जा सकता', c3b: 'यह सही है, सब परमाणु बराबर भारी होते हैं', c3c: 'अलग तत्वों के परमाणुओं का द्रव्यमान अलग होता है, इसलिए बराबर द्रव्यमान का अर्थ बराबर परमाणु नहीं', c3d: 'परमाणु द्रव्यमान से गुणा करना चाहिए', c3e: 'सूत्र परमाणु गिनता है। ग्राम को गिनती (मोल) में बदलने के लिए हर तत्व के परमाणु द्रव्यमान से भाग देते हैं।',
      c4q: 'मोल अनुपात Fe 1 : O 1.5 आता है। मूलानुपाती सूत्र क्या है?', c4a: 'FeO', c4b: 'Fe₂O₃', c4c: 'FeO₂', c4d: 'Fe₁O₁.₅', c4e: 'सूत्र में पूर्ण संख्याएँ चाहिए। 1.5 पूर्णांकन की गलती नहीं है, इसलिए दोनों को 2 से गुणा करें: 2 : 3, Fe₂O₃।',
    },
    te: { ...M,
      q1: '{f} లో {el} ద్రవ్యరాశి శాతం ఎంత? ({g})', h1: 'మోలార్ ద్రవ్యరాశి కనుగొని, అందులో ఆ మూలకం ద్రవ్యరాశిని శాతంగా రాయండి.',
      q2: '{f} అనుభావిక సూత్రం ఏమిటి?', h2: 'అన్ని పరమాణు సంఖ్యలను వాటన్నిటినీ నిశ్శేషంగా భాగించే అతి పెద్ద సంఖ్యతో భాగించండి.', s2: '{f} లోని పరమాణు సంఖ్యలన్నీ {n} తో భాగించబడతాయి: {e}',
      q3: 'ఒక సమ్మేళనం నమూనాలో {list} ఉన్నాయి. దాని అనుభావిక సూత్రం ఏమిటి?', h3: 'ద్రవ్యరాశి ÷ పరమాణు ద్రవ్యరాశి = మోల్‌లు; తర్వాత అతి చిన్న మోల్ సంఖ్యతో భాగించండి.',
      s3b: 'అతి చిన్నదానితో ({mn}) భాగించండి: {ra}', s3c: 'పూర్ణ సంఖ్యల కోసం {k} తో గుణించండి: {f}', s3d: 'ఇవి ఇప్పటికే పూర్ణ సంఖ్యలు: {f}',
      q4: 'ఒక సమ్మేళనం అనుభావిక సూత్రం {e}, మోలార్ ద్రవ్యరాశి {M} g/mol. దాని అణు సూత్రం ఏమిటి?', h4: 'అణు సూత్రం = (అనుభావిక సూత్రం) × (మోలార్ ద్రవ్యరాశి ÷ అనుభావిక సూత్ర ద్రవ్యరాశి).',
      s4a: '{e} అనుభావిక సూత్ర ద్రవ్యరాశి = {E} g/mol', s4c: 'అణు సూత్రం = ({e}) × {n} = {f}',
      q5: 'ఒక సమ్మేళనంలో ద్రవ్యరాశి ప్రకారం {list} ఉన్నాయి. దాని అనుభావిక సూత్రం ఏమిటి?', h5: '100 g తీసుకుంటే ప్రతి % గ్రాములవుతుంది. తర్వాత గ్రాములు ÷ పరమాణు ద్రవ్యరాశి, అతి చిన్నదానితో భాగించండి.', s5a: '100 g లో ప్రతి % గ్రాములలో ద్రవ్యరాశి',
      q6: 'ఒక సమ్మేళనంలో ద్రవ్యరాశి ప్రకారం {list} ఉన్నాయి, దాని మోలార్ ద్రవ్యరాశి {M} g/mol. దాని అణు సూత్రం ఏమిటి?', h6: 'ముందుగా అనుభావిక సూత్రం కనుగొని, దాని ద్రవ్యరాశిని మోలార్ ద్రవ్యరాశితో పోల్చండి.',
      q7: 'పాఠశాల ప్రయోగశాలలో {m1} g జలయుత {f} స్ఫటికాలను ({f}·xH₂O) మూసలో {m2} g నిర్జల {f} మిగిలేవరకు వేడి చేశారు. x ఎంత? ({f} = {M} g/mol, H₂O = 18 g/mol)', h7: 'తగ్గిన ద్రవ్యరాశి నీరు. నీటి మోల్‌లను నిర్జల లవణం మోల్‌లతో పోల్చండి.',
      s7a: 'పోయిన నీరు = {m1} − {m2} = {w} g', s7b: 'n({f}) = {m2} ÷ {M} = {n} mol; n(H₂O) = {w} ÷ 18 = {nw} mol',
      c1q: 'గ్లూకోజ్ C₆H₁₂O₆, ఇథనోయిక్ ఆమ్లం C₂H₄O₂. వీటిలో ఏది ఒకటే?', c1a: 'ఒకే అణు సూత్రం', c1b: 'ఒకే మోలార్ ద్రవ్యరాశి', c1c: 'ఏమీ లేదు', c1d: 'ఒకే అనుభావిక సూత్రం, CH₂O', c1e: 'రెండూ 1 : 2 : 1 నిష్పత్తికి తగ్గుతాయి, కాబట్టి రెండింటి అనుభావిక సూత్రం CH₂O, కానీ వాటి అణువుల పరిమాణాలు వేరు.',
      c2q: 'శాతాల నుండి లెక్కించేటప్పుడు “100 g తీసుకుంటాం” ఎందుకు?', c2a: 'అప్పుడు ప్రతి శాతం నేరుగా గ్రాములలో ద్రవ్యరాశి అవుతుంది', c2b: 'ప్రతి సమ్మేళనం 100 g బరువు ఉంటుంది కాబట్టి', c2c: 'ఒక మోల్ 100 g కాబట్టి', c2d: 'జవాబు పెద్దది కావడానికి', c2e: 'ఏ ద్రవ్యరాశి అయినా సరిపోతుంది, కానీ 100 g లో 40 % అంటే 40 g. పరమాణు నిష్పత్తి నమూనా పరిమాణంపై ఆధారపడదు.',
      c3q: 'ఒక విద్యార్థి పరమాణు ద్రవ్యరాశులు వాడకుండా శాతాలను ఒకదానితో ఒకటి భాగించి పరమాణు నిష్పత్తి కనుగొంటాడు. ఇది ఎందుకు తప్పు?', c3a: 'శాతాలను భాగించలేం', c3b: 'సరైనదే, అన్ని పరమాణువులు ఒకే బరువు', c3c: 'వేర్వేరు మూలకాల పరమాణువుల ద్రవ్యరాశులు వేరు, కాబట్టి సమాన ద్రవ్యరాశి అంటే సమాన పరమాణువులు కాదు', c3d: 'పరమాణు ద్రవ్యరాశితో గుణించాలి', c3e: 'సూత్రం పరమాణువులను లెక్కిస్తుంది. గ్రాములను లెక్క (మోల్‌లు)గా మార్చడానికి ప్రతి మూలకం పరమాణు ద్రవ్యరాశితో భాగిస్తాం.',
      c4q: 'మోల్ నిష్పత్తి Fe 1 : O 1.5 వచ్చింది. అనుభావిక సూత్రం ఏమిటి?', c4a: 'FeO', c4b: 'Fe₂O₃', c4c: 'FeO₂', c4d: 'Fe₁O₁.₅', c4e: 'సూత్రాలకు పూర్ణ సంఖ్యలు కావాలి. 1.5 సవరణ తప్పు కాదు, కాబట్టి రెండింటినీ 2 తో గుణించండి: 2 : 3, Fe₂O₃.',
    },
    ta: { ...M,
      q1: '{f} இல் {el} இன் நிறை சதவீதம் என்ன? ({g})', h1: 'மோலார் நிறையைக் கண்டு, அதில் அந்தத் தனிமத்தின் நிறையைச் சதவீதமாக எழுதுங்கள்.',
      q2: '{f} இன் எளிய விகித வாய்பாடு என்ன?', h2: 'எல்லா அணு எண்ணிக்கைகளையும் அவை அனைத்தையும் மீதியின்றி வகுக்கும் மிகப் பெரிய எண்ணால் வகுங்கள்.', s2: '{f} இன் அணு எண்ணிக்கைகள் அனைத்தும் {n} ஆல் வகுபடும்: {e}',
      q3: 'ஒரு சேர்மத்தின் மாதிரியில் {list} உள்ளன. அதன் எளிய விகித வாய்பாடு என்ன?', h3: 'நிறை ÷ அணு நிறை = மோல்; பிறகு மிகச் சிறிய மோல் எண்ணால் வகுங்கள்.',
      s3b: 'மிகச் சிறியதால் ({mn}) வகுங்கள்: {ra}', s3c: 'முழு எண்களுக்கு {k} ஆல் பெருக்குங்கள்: {f}', s3d: 'இவை ஏற்கெனவே முழு எண்கள்: {f}',
      q4: 'ஒரு சேர்மத்தின் எளிய விகித வாய்பாடு {e}, மோலார் நிறை {M} g/mol. அதன் மூலக்கூறு வாய்பாடு என்ன?', h4: 'மூலக்கூறு வாய்பாடு = (எளிய வாய்பாடு) × (மோலார் நிறை ÷ எளிய வாய்பாட்டு நிறை).',
      s4a: '{e} இன் எளிய வாய்பாட்டு நிறை = {E} g/mol', s4c: 'மூலக்கூறு வாய்பாடு = ({e}) × {n} = {f}',
      q5: 'ஒரு சேர்மத்தில் நிறைப்படி {list} உள்ளன. அதன் எளிய விகித வாய்பாடு என்ன?', h5: '100 g எடுத்தால் ஒவ்வொரு % உம் கிராம் ஆகும். பிறகு கிராம் ÷ அணு நிறை, மிகச் சிறியதால் வகுங்கள்.', s5a: '100 g இல் ஒவ்வொரு % உம் கிராமில் நிறை',
      q6: 'ஒரு சேர்மத்தில் நிறைப்படி {list} உள்ளன, அதன் மோலார் நிறை {M} g/mol. அதன் மூலக்கூறு வாய்பாடு என்ன?', h6: 'முதலில் எளிய வாய்பாட்டைக் கண்டு, அதன் நிறையை மோலார் நிறையுடன் ஒப்பிடுங்கள்.',
      q7: 'பள்ளி ஆய்வகத்தில் {m1} g நீரேற்றிய {f} படிகங்கள் ({f}·xH₂O) புடக்குகையில் {m2} g நீரற்ற {f} மட்டும் மீதமாகும் வரை சூடாக்கப்படுகின்றன. x என்ன? ({f} = {M} g/mol, H₂O = 18 g/mol)', h7: 'இழந்த நிறை நீர். நீரின் மோலை நீரற்ற உப்பின் மோலுடன் ஒப்பிடுங்கள்.',
      s7a: 'இழந்த நீர் = {m1} − {m2} = {w} g', s7b: 'n({f}) = {m2} ÷ {M} = {n} mol; n(H₂O) = {w} ÷ 18 = {nw} mol',
      c1q: 'குளுக்கோஸ் C₆H₁₂O₆, எத்தனாயிக் அமிலம் C₂H₄O₂. இவற்றில் பொதுவானது எது?', c1a: 'ஒரே மூலக்கூறு வாய்பாடு', c1b: 'ஒரே மோலார் நிறை', c1c: 'ஒன்றுமில்லை', c1d: 'ஒரே எளிய விகித வாய்பாடு, CH₂O', c1e: 'இரண்டும் 1 : 2 : 1 விகிதத்திற்குச் சுருங்குகின்றன, எனவே இரண்டின் எளிய வாய்பாடும் CH₂O, ஆனால் மூலக்கூறுகளின் அளவு வேறு.',
      c2q: 'சதவீதங்களிலிருந்து கணக்கிடும்போது “100 g எடுத்துக்கொள்வது” ஏன்?', c2a: 'அப்போது ஒவ்வொரு சதவீதமும் நேரடியாகக் கிராமில் நிறை ஆகும்', c2b: 'ஒவ்வொரு சேர்மமும் 100 g எடை கொண்டது', c2c: 'ஒரு மோல் 100 g', c2d: 'விடையைப் பெரிதாக்க', c2e: 'எந்த நிறையும் சரியே, ஆனால் 100 g இல் 40 % என்றால் 40 g. அணு விகிதம் மாதிரியின் அளவைப் பொறுத்ததல்ல.',
      c3q: 'ஒரு மாணவர் அணு நிறைகளைப் பயன்படுத்தாமல் சதவீதங்களை ஒன்றால் ஒன்றை வகுத்து அணு விகிதம் காண்கிறார். இது ஏன் தவறு?', c3a: 'சதவீதங்களை வகுக்க முடியாது', c3b: 'சரிதான், எல்லா அணுக்களும் ஒரே எடை', c3c: 'வெவ்வேறு தனிமங்களின் அணுக்களுக்கு வெவ்வேறு நிறை, எனவே சம நிறை என்றால் சம அணுக்கள் அல்ல', c3d: 'அணு நிறையால் பெருக்க வேண்டும்', c3e: 'வாய்பாடு அணுக்களை எண்ணுகிறது. கிராமை எண்ணிக்கையாக (மோல்) மாற்ற ஒவ்வொரு தனிமத்தின் அணு நிறையால் வகுக்கிறோம்.',
      c4q: 'மோல் விகிதம் Fe 1 : O 1.5 என வருகிறது. எளிய விகித வாய்பாடு என்ன?', c4a: 'FeO', c4b: 'Fe₂O₃', c4c: 'FeO₂', c4d: 'Fe₁O₁.₅', c4e: 'வாய்பாடுகளுக்கு முழு எண்கள் தேவை. 1.5 முழுமையாக்கல் பிழை அல்ல, எனவே இரண்டையும் 2 ஆல் பெருக்குங்கள்: 2 : 3, Fe₂O₃.',
    },
    kn: { ...M,
      q1: '{f} ನಲ್ಲಿ {el} ನ ರಾಶಿ ಶೇಕಡಾ ಎಷ್ಟು? ({g})', h1: 'ಮೋಲಾರ್ ರಾಶಿ ಕಂಡುಹಿಡಿದು, ಅದರಲ್ಲಿ ಆ ಧಾತುವಿನ ರಾಶಿಯನ್ನು ಶೇಕಡಾವಾಗಿ ಬರೆಯಿರಿ.',
      q2: '{f} ನ ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ ಯಾವುದು?', h2: 'ಎಲ್ಲಾ ಪರಮಾಣು ಸಂಖ್ಯೆಗಳನ್ನು ಅವೆಲ್ಲವನ್ನೂ ನಿಶ್ಶೇಷವಾಗಿ ಭಾಗಿಸುವ ಅತಿ ದೊಡ್ಡ ಸಂಖ್ಯೆಯಿಂದ ಭಾಗಿಸಿ.', s2: '{f} ನ ಪರಮಾಣು ಸಂಖ್ಯೆಗಳೆಲ್ಲವೂ {n} ರಿಂದ ಭಾಗವಾಗುತ್ತವೆ: {e}',
      q3: 'ಒಂದು ಸಂಯುಕ್ತದ ಮಾದರಿಯಲ್ಲಿ {list} ಇವೆ. ಅದರ ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ ಯಾವುದು?', h3: 'ರಾಶಿ ÷ ಪರಮಾಣು ರಾಶಿ = ಮೋಲ್‌ಗಳು; ನಂತರ ಅತಿ ಚಿಕ್ಕ ಮೋಲ್ ಸಂಖ್ಯೆಯಿಂದ ಭಾಗಿಸಿ.',
      s3b: 'ಅತಿ ಚಿಕ್ಕದರಿಂದ ({mn}) ಭಾಗಿಸಿ: {ra}', s3c: 'ಪೂರ್ಣಾಂಕಗಳಿಗಾಗಿ {k} ಇಂದ ಗುಣಿಸಿ: {f}', s3d: 'ಇವು ಈಗಾಗಲೇ ಪೂರ್ಣಾಂಕಗಳು: {f}',
      q4: 'ಒಂದು ಸಂಯುಕ್ತದ ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ {e}, ಮೋಲಾರ್ ರಾಶಿ {M} g/mol. ಅದರ ಅಣು ಸೂತ್ರ ಯಾವುದು?', h4: 'ಅಣು ಸೂತ್ರ = (ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ) × (ಮೋಲಾರ್ ರಾಶಿ ÷ ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ ರಾಶಿ).',
      s4a: '{e} ನ ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ ರಾಶಿ = {E} g/mol', s4c: 'ಅಣು ಸೂತ್ರ = ({e}) × {n} = {f}',
      q5: 'ಒಂದು ಸಂಯುಕ್ತದಲ್ಲಿ ರಾಶಿಯಲ್ಲಿ {list} ಇವೆ. ಅದರ ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ ಯಾವುದು?', h5: '100 g ತೆಗೆದುಕೊಂಡರೆ ಪ್ರತಿ % ಗ್ರಾಂ ಆಗುತ್ತದೆ. ನಂತರ ಗ್ರಾಂ ÷ ಪರಮಾಣು ರಾಶಿ, ಅತಿ ಚಿಕ್ಕದರಿಂದ ಭಾಗಿಸಿ.', s5a: '100 g ನಲ್ಲಿ ಪ್ರತಿ % ಗ್ರಾಂನಲ್ಲಿ ರಾಶಿ',
      q6: 'ಒಂದು ಸಂಯುಕ್ತದಲ್ಲಿ ರಾಶಿಯಲ್ಲಿ {list} ಇವೆ, ಅದರ ಮೋಲಾರ್ ರಾಶಿ {M} g/mol. ಅದರ ಅಣು ಸೂತ್ರ ಯಾವುದು?', h6: 'ಮೊದಲು ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ ಕಂಡುಹಿಡಿದು, ಅದರ ರಾಶಿಯನ್ನು ಮೋಲಾರ್ ರಾಶಿಯೊಂದಿಗೆ ಹೋಲಿಸಿ.',
      q7: 'ಶಾಲೆಯ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ {m1} g ಜಲಯುಕ್ತ {f} ಹರಳುಗಳನ್ನು ({f}·xH₂O) ಮೂಸೆಯಲ್ಲಿ {m2} g ನಿರ್ಜಲ {f} ಉಳಿಯುವವರೆಗೆ ಕಾಯಿಸಲಾಗಿದೆ. x ಎಷ್ಟು? ({f} = {M} g/mol, H₂O = 18 g/mol)', h7: 'ಕಡಿಮೆಯಾದ ರಾಶಿ ನೀರು. ನೀರಿನ ಮೋಲ್‌ಗಳನ್ನು ನಿರ್ಜಲ ಲವಣದ ಮೋಲ್‌ಗಳೊಂದಿಗೆ ಹೋಲಿಸಿ.',
      s7a: 'ಹೋದ ನೀರು = {m1} − {m2} = {w} g', s7b: 'n({f}) = {m2} ÷ {M} = {n} mol; n(H₂O) = {w} ÷ 18 = {nw} mol',
      c1q: 'ಗ್ಲೂಕೋಸ್ C₆H₁₂O₆, ಎಥನೋಯಿಕ್ ಆಮ್ಲ C₂H₄O₂. ಇವುಗಳಲ್ಲಿ ಸಮಾನವಾದುದು ಯಾವುದು?', c1a: 'ಒಂದೇ ಅಣು ಸೂತ್ರ', c1b: 'ಒಂದೇ ಮೋಲಾರ್ ರಾಶಿ', c1c: 'ಏನೂ ಇಲ್ಲ', c1d: 'ಒಂದೇ ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ, CH₂O', c1e: 'ಎರಡೂ 1 : 2 : 1 ಅನುಪಾತಕ್ಕೆ ಇಳಿಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಎರಡರ ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರವೂ CH₂O, ಆದರೆ ಅಣುಗಳ ಗಾತ್ರ ಬೇರೆ.',
      c2q: 'ಶೇಕಡಾಗಳಿಂದ ಲೆಕ್ಕ ಮಾಡುವಾಗ “100 g ತೆಗೆದುಕೊಳ್ಳುವುದು” ಏಕೆ?', c2a: 'ಆಗ ಪ್ರತಿ ಶೇಕಡಾ ನೇರವಾಗಿ ಗ್ರಾಂನಲ್ಲಿ ರಾಶಿ ಆಗುತ್ತದೆ', c2b: 'ಪ್ರತಿ ಸಂಯುಕ್ತ 100 g ತೂಗುತ್ತದೆ', c2c: 'ಒಂದು ಮೋಲ್ 100 g', c2d: 'ಉತ್ತರ ದೊಡ್ಡದಾಗಲು', c2e: 'ಯಾವುದೇ ರಾಶಿ ಸರಿ, ಆದರೆ 100 g ನಲ್ಲಿ 40 % ಎಂದರೆ 40 g. ಪರಮಾಣು ಅನುಪಾತ ಮಾದರಿಯ ಗಾತ್ರವನ್ನು ಅವಲಂಬಿಸುವುದಿಲ್ಲ.',
      c3q: 'ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ ಪರಮಾಣು ರಾಶಿಗಳನ್ನು ಬಳಸದೆ ಶೇಕಡಾಗಳನ್ನು ಒಂದರಿಂದ ಒಂದು ಭಾಗಿಸಿ ಪರಮಾಣು ಅನುಪಾತ ಕಂಡುಹಿಡಿಯುತ್ತಾನೆ. ಇದು ಏಕೆ ತಪ್ಪು?', c3a: 'ಶೇಕಡಾಗಳನ್ನು ಭಾಗಿಸಲಾಗದು', c3b: 'ಸರಿಯೇ, ಎಲ್ಲಾ ಪರಮಾಣುಗಳು ಒಂದೇ ತೂಕ', c3c: 'ಬೇರೆ ಧಾತುಗಳ ಪರಮಾಣುಗಳಿಗೆ ಬೇರೆ ರಾಶಿ, ಆದ್ದರಿಂದ ಸಮ ರಾಶಿ ಎಂದರೆ ಸಮ ಪರಮಾಣುಗಳಲ್ಲ', c3d: 'ಪರಮಾಣು ರಾಶಿಯಿಂದ ಗುಣಿಸಬೇಕು', c3e: 'ಸೂತ್ರ ಪರಮಾಣುಗಳನ್ನು ಎಣಿಸುತ್ತದೆ. ಗ್ರಾಂ ಅನ್ನು ಎಣಿಕೆಗೆ (ಮೋಲ್) ಬದಲಿಸಲು ಪ್ರತಿ ಧಾತುವಿನ ಪರಮಾಣು ರಾಶಿಯಿಂದ ಭಾಗಿಸುತ್ತೇವೆ.',
      c4q: 'ಮೋಲ್ ಅನುಪಾತ Fe 1 : O 1.5 ಬಂದಿದೆ. ಪ್ರಾಯೋಗಿಕ ಸೂತ್ರ ಯಾವುದು?', c4a: 'FeO', c4b: 'Fe₂O₃', c4c: 'FeO₂', c4d: 'Fe₁O₁.₅', c4e: 'ಸೂತ್ರಗಳಿಗೆ ಪೂರ್ಣಾಂಕಗಳು ಬೇಕು. 1.5 ಪೂರ್ಣಾಂಕಗೊಳಿಸುವ ತಪ್ಪಲ್ಲ, ಆದ್ದರಿಂದ ಎರಡನ್ನೂ 2 ರಿಂದ ಗುಣಿಸಿ: 2 : 3, Fe₂O₃.',
    },
  },
};
const S = TB_BANK.empirical.s; for (const L in S) for (const k in S[L]) S[L][k] = S[L][k].replace(/\{\w+\}|[A-Za-z]{3,}/g, m => m[0] === '{' ? m : F(m));
})();
