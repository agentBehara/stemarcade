// Practice bank: atomic structure, ions, electron shells (2, 8, 8 rule for Z ≤ 20) and isotopes.
// Format: /home/claude/t/bank/BANK-FORMAT.md
(function(){
const r4 = x => Math.round(x * 10000) / 10000;
// [symbol, Z, mass number of the common isotope]
const EL = [['H', 1, 1], ['He', 2, 4], ['Li', 3, 7], ['Be', 4, 9], ['B', 5, 11], ['C', 6, 12], ['N', 7, 14], ['O', 8, 16], ['F', 9, 19], ['Ne', 10, 20], ['Na', 11, 23], ['Mg', 12, 24], ['Al', 13, 27],
  ['Si', 14, 28], ['P', 15, 31], ['S', 16, 32], ['Cl', 17, 35], ['Ar', 18, 40], ['K', 19, 39], ['Ca', 20, 40]];
// ions: [symbol, Z, charge]
const ION = [['Li', 3, 1], ['Na', 11, 1], ['K', 19, 1], ['Mg', 12, 2], ['Ca', 20, 2], ['Al', 13, 3], ['F', 9, -1], ['Cl', 17, -1], ['O', 8, -2], ['S', 16, -2], ['N', 7, -3]];
const SUP = { 1: '⁺', 2: '²⁺', 3: '³⁺', '-1': '⁻', '-2': '²⁻', '-3': '³⁻' };
const shells = z => { const s = []; for (const cap of [2, 8, 8, 2]) { if (z <= 0) break; const k = Math.min(cap, z); s.push(k); z -= k; } return s; };
const txt = s => s.join(', ');
const M = { s1: 'N = A − Z = {A} − {Z} = {N}', s2: '{Z} = {s}', s3: '{Z} − {e} = {q}', s4: '{Z} − ({q}) = {e}',
  s5: '({A1} × {p1} + {A2} × {p2}) ÷ 100 = {Ar}', s6b: '{A1}x + {A2}(100 − x) = 100 × {Ar} → x = 100 × ({A2} − {Ar}) ÷ ({A2} − {A1}) = {x} %' };
TB_BANK.atom = {
  g: [
    { lv: 1, f(R) { const [s, Z, A0] = R.pick(EL), A = A0 + R.pick([0, 0, 1, 2]), N = A - Z;
      return { q: ['q1', { s, A, Z }], a: N, h: ['h1'], st: [['s1', { A, Z, N }]] }; } },
    { lv: 1, f(R) { const [s, Z] = R.pick(EL.slice(2)), c = shells(Z), cand = [txt(c)];
      const alt = [[Z], c.length > 1 ? c.slice().reverse() : [1, Z - 1], [2, Z - 2], Z > 8 ? [8, Z - 8] : [Z - 1, 1], c.length > 2 ? [c[0], c[1] - 1, c[2] + 1] : [c[0] + 1, c[1] - 1], c.length > 1 ? [c[0], c[1] + 1].concat(c.slice(2)).map((x, i, a) => i === a.length - 1 ? x - 1 : x).filter(x => x > 0) : [Z]];
      for (const a of alt) { const t = txt(a); if (a.every(x => x > 0) && a.reduce((p, q) => p + q, 0) === Z && !cand.includes(t) && cand.length < 4) cand.push(t); }
      const o = R.shuffle(cand);
      return { q: ['q2', { s, Z }], o, a: o.indexOf(txt(c)), h: ['h2'], st: [['s2', { Z, s: c.join(' + ') }], ['ans', { x: txt(c) }]] }; } },
    { lv: 2, f(R) { const [s, Z, q] = R.pick(ION), e = Z - q;
      return { q: ['q3', { Z, e }], a: q, atol: 0.1, h: ['h3'], st: [['s3', { Z, e, q }], [q > 0 ? 's3p' : 's3n', { q: Math.abs(q), i: s + SUP[q] }]] }; } },
    { lv: 2, f(R) { const [s, Z, q] = R.pick(ION), e = Z - q;
      return { q: ['q4', { i: s + SUP[q], Z }], a: e, h: ['h4'], st: [[q > 0 ? 's4p' : 's4n', { q: Math.abs(q) }], ['s4', { Z, q, e }]] }; } },
    { lv: 2, f(R) { const [, Z] = R.pick(EL.slice(2)), N = Z + R.int(0, 2), k = R.pick(['iso', 'diff', 'same']), Z2 = k === 'diff' ? Z + R.pick([-1, 1]) : Z, N2 = k === 'iso' ? N + R.pick([1, 2]) : k === 'diff' ? N : N, o = ['iso', 'diff', 'same'];
      return { q: ['q5', { Z, N, Z2, N2 }], o, a: o.indexOf(k), h: ['h5'], st: [['s5' + k]] }; } },
    { lv: 3, f(R) { const A1 = R.int(20, 80), A2 = A1 + R.pick([1, 2]), p1 = R.pick([10, 20, 25, 40, 60, 75, 80, 90]), p2 = 100 - p1, Ar = r4((A1 * p1 + A2 * p2) / 100);
      return { q: ['q6', { A1, p1, A2, p2 }], a: Ar, h: ['h6'], st: [['s5', { A1, p1, A2, p2, Ar }]] }; } },
    { lv: 3, f(R) { const A1 = R.int(20, 80), A2 = A1 + 2, x = R.pick([10, 20, 25, 40, 60, 75, 80, 90]), Ar = r4((A1 * x + A2 * (100 - x)) / 100);
      return { q: ['q7', { Ar, A1, A2 }], a: x, u: '%', h: [['h7', { A1, A2, Ar }]], st: [['s6a', { A1 }], ['s6b', { A1, A2, Ar, x }]] }; } },
  ],
  c: [
    { q: 'c1q', o: ['c1a', 'c1b', 'c1c', 'c1d'], a: 0, e: 'c1e' },
    { q: 'c2q', o: ['c2a', 'c2b', 'c2c', 'c2d'], a: 2, e: 'c2e' },
    { q: 'c3q', o: ['c3a', 'c3b', 'c3c', 'c3d'], a: 1, e: 'c3e' },
    { q: 'c4q', o: ['c4a', 'c4b', 'c4c', 'c4d'], a: 3, e: 'c4e' },
  ],
  s: {
    en: { ...M,
      ans: 'Answer: {x}', iso: 'Isotopes of the same element', diff: 'Atoms of different elements', same: 'Atoms of the same isotope',
      q1: 'An atom of {s}-{A} has atomic number {Z}. How many neutrons are in its nucleus?', h1: 'Mass number A = protons + neutrons, so N = A − Z.',
      q2: 'An atom of {s} has {Z} electrons. How are its electrons arranged in shells?', h2: 'Fill the shells in order: 2 in the first, then up to 8, then up to 8.', s2: '{Z} electrons fill the shells in order: {s}',
      q3: 'A particle has {Z} protons and {e} electrons. What is its charge? (type a negative number for a negative charge)', h3: 'Charge = protons − electrons.', s3p: 'It has lost {q} electron(s): a positive ion, {i}', s3n: 'It has gained {q} electron(s): a negative ion, {i}',
      q4: 'How many electrons does the ion {i} have? (atomic number {Z})', h4: 'A positive ion has lost electrons; a negative ion has gained them.', s4p: 'Positive charge: {q} electron(s) lost', s4n: 'Negative charge: {q} electron(s) gained',
      q5: 'Atom A has {Z} protons and {N} neutrons. Atom B has {Z2} protons and {N2} neutrons. What are they?', h5: 'The number of protons decides the element.',
      s5iso: 'Same number of protons, different numbers of neutrons: isotopes of the same element.', s5diff: 'Different numbers of protons: different elements.', s5same: 'Same protons and same neutrons: the same isotope.',
      q6: 'An element has two isotopes: mass {A1} ({p1} %) and mass {A2} ({p2} %). What is its relative atomic mass?', h6: 'Weighted average: multiply each mass by its percentage, add, divide by 100.',
      q7: 'An element has isotopes of mass {A1} and {A2}, and its relative atomic mass is {Ar}. What percentage of its atoms have mass {A1}?', h7: 'Let x % have mass {A1}; then (100 − x) % have mass {A2}. Set the weighted average equal to {Ar}.', s6a: 'Let x % be mass {A1}',
      c1q: 'What decides which element an atom is?', c1a: 'The number of protons', c1b: 'The number of neutrons', c1c: 'The mass number', c1d: 'The number of shells', c1e: 'Every atom with 6 protons is carbon, whatever its neutrons or electrons. The proton number (atomic number) defines the element.',
      c2q: 'Carbon-12 and carbon-14 are isotopes. Why do they react in the same way?', c2a: 'They have the same mass', c2b: 'They have the same number of neutrons', c2c: 'They have the same number and arrangement of electrons', c2d: 'Isotopes do not react at all', c2e: 'Chemistry depends on electrons. Isotopes have the same protons, so the same electrons; only the neutrons and the mass differ.',
      c3q: 'In the gold-foil experiment almost all alpha particles went straight through the foil. What does this show?', c3a: 'Atoms are solid balls', c3b: 'Most of an atom is empty space around a tiny nucleus', c3c: 'Gold has no electrons', c3d: 'Alpha particles have no mass', c3e: 'Most particles met nothing, so the atom is mostly empty; the few that bounced back hit a tiny, dense, positive nucleus.',
      c4q: 'Why are electrons not counted in the mass number?', c4a: 'Electrons have no charge', c4b: 'Electrons are outside the atom', c4c: 'Electrons are counted twice elsewhere', c4d: 'An electron’s mass is tiny, about 1/1840 of a proton’s', c4e: 'Protons and neutrons each have a mass of about 1 unit; electrons are about 1840 times lighter, so they hardly change the mass.',
    },
    es: { ...M,
      ans: 'Respuesta: {x}', iso: 'Isótopos del mismo elemento', diff: 'Átomos de elementos distintos', same: 'Átomos del mismo isótopo',
      q1: 'Un átomo de {s}-{A} tiene número atómico {Z}. ¿Cuántos neutrones hay en su núcleo?', h1: 'Número másico A = protones + neutrones, así que N = A − Z.',
      q2: 'Un átomo de {s} tiene {Z} electrones. ¿Cómo se reparten sus electrones en capas?', h2: 'Llena las capas en orden: 2 en la primera, luego hasta 8, luego hasta 8.', s2: '{Z} electrones llenan las capas en orden: {s}',
      q3: 'Una partícula tiene {Z} protones y {e} electrones. ¿Cuál es su carga? (escribe un número negativo si la carga es negativa)', h3: 'Carga = protones − electrones.', s3p: 'Ha perdido {q} electrón(es): ion positivo, {i}', s3n: 'Ha ganado {q} electrón(es): ion negativo, {i}',
      q4: '¿Cuántos electrones tiene el ion {i}? (número atómico {Z})', h4: 'Un ion positivo ha perdido electrones; uno negativo los ha ganado.', s4p: 'Carga positiva: ha perdido {q} electrón(es)', s4n: 'Carga negativa: ha ganado {q} electrón(es)',
      q5: 'El átomo A tiene {Z} protones y {N} neutrones. El átomo B tiene {Z2} protones y {N2} neutrones. ¿Qué son?', h5: 'El número de protones decide el elemento.',
      s5iso: 'Mismo número de protones y distinto de neutrones: isótopos del mismo elemento.', s5diff: 'Distinto número de protones: elementos distintos.', s5same: 'Mismos protones y mismos neutrones: el mismo isótopo.',
      q6: 'Un elemento tiene dos isótopos: masa {A1} ({p1} %) y masa {A2} ({p2} %). ¿Cuál es su masa atómica relativa?', h6: 'Media ponderada: multiplica cada masa por su porcentaje, suma y divide entre 100.',
      q7: 'Un elemento tiene isótopos de masa {A1} y {A2}, y su masa atómica relativa es {Ar}. ¿Qué porcentaje de sus átomos tiene masa {A1}?', h7: 'Sea x % de masa {A1}; entonces (100 − x) % tienen masa {A2}. Iguala la media ponderada a {Ar}.', s6a: 'Sea x % de masa {A1}',
      c1q: '¿Qué decide de qué elemento es un átomo?', c1a: 'El número de protones', c1b: 'El número de neutrones', c1c: 'El número másico', c1d: 'El número de capas', c1e: 'Todo átomo con 6 protones es carbono, tenga los neutrones o electrones que tenga. El número de protones (número atómico) define el elemento.',
      c2q: 'El carbono-12 y el carbono-14 son isótopos. ¿Por qué reaccionan igual?', c2a: 'Tienen la misma masa', c2b: 'Tienen el mismo número de neutrones', c2c: 'Tienen el mismo número y reparto de electrones', c2d: 'Los isótopos no reaccionan', c2e: 'La química depende de los electrones. Los isótopos tienen los mismos protones y por tanto los mismos electrones; solo cambian los neutrones y la masa.',
      c3q: 'En el experimento de la lámina de oro casi todas las partículas alfa la atravesaron sin desviarse. ¿Qué muestra esto?', c3a: 'Los átomos son bolas macizas', c3b: 'Casi todo el átomo es espacio vacío alrededor de un núcleo diminuto', c3c: 'El oro no tiene electrones', c3d: 'Las partículas alfa no tienen masa', c3e: 'Casi todas no encontraron nada, así que el átomo está casi vacío; las pocas que rebotaron chocaron con un núcleo diminuto, denso y positivo.',
      c4q: '¿Por qué los electrones no cuentan en el número másico?', c4a: 'Los electrones no tienen carga', c4b: 'Los electrones están fuera del átomo', c4c: 'Los electrones se cuentan dos veces en otra parte', c4d: 'La masa de un electrón es mínima, unas 1/1840 de la de un protón', c4e: 'Protones y neutrones tienen masa de alrededor de 1 unidad; los electrones son unas 1840 veces más ligeros y casi no cambian la masa.',
    },
    hi: { ...M,
      ans: 'उत्तर: {x}', iso: 'एक ही तत्व के समस्थानिक', diff: 'अलग-अलग तत्वों के परमाणु', same: 'एक ही समस्थानिक के परमाणु',
      q1: '{s}-{A} के परमाणु की परमाणु संख्या {Z} है। उसके नाभिक में कितने न्यूट्रॉन हैं?', h1: 'द्रव्यमान संख्या A = प्रोटॉन + न्यूट्रॉन, इसलिए N = A − Z।',
      q2: '{s} के परमाणु में {Z} इलेक्ट्रॉन हैं। उसके इलेक्ट्रॉन कोशों में कैसे व्यवस्थित हैं?', h2: 'कोश क्रम से भरें: पहले में 2, फिर 8 तक, फिर 8 तक।', s2: '{Z} इलेक्ट्रॉन कोशों को क्रम से भरते हैं: {s}',
      q3: 'एक कण में {Z} प्रोटॉन और {e} इलेक्ट्रॉन हैं। उसका आवेश कितना है? (ऋण आवेश के लिए ऋणात्मक संख्या लिखें)', h3: 'आवेश = प्रोटॉन − इलेक्ट्रॉन।', s3p: 'उसने {q} इलेक्ट्रॉन खोए हैं: धनायन, {i}', s3n: 'उसने {q} इलेक्ट्रॉन पाए हैं: ऋणायन, {i}',
      q4: 'आयन {i} में कितने इलेक्ट्रॉन हैं? (परमाणु संख्या {Z})', h4: 'धनायन ने इलेक्ट्रॉन खोए हैं; ऋणायन ने पाए हैं।', s4p: 'धन आवेश: {q} इलेक्ट्रॉन खोए', s4n: 'ऋण आवेश: {q} इलेक्ट्रॉन पाए',
      q5: 'परमाणु A में {Z} प्रोटॉन और {N} न्यूट्रॉन हैं। परमाणु B में {Z2} प्रोटॉन और {N2} न्यूट्रॉन हैं। ये क्या हैं?', h5: 'प्रोटॉनों की संख्या तत्व तय करती है।',
      s5iso: 'प्रोटॉन बराबर, न्यूट्रॉन अलग: एक ही तत्व के समस्थानिक।', s5diff: 'प्रोटॉन अलग: अलग-अलग तत्व।', s5same: 'प्रोटॉन और न्यूट्रॉन दोनों बराबर: एक ही समस्थानिक।',
      q6: 'एक तत्व के दो समस्थानिक हैं: द्रव्यमान {A1} ({p1} %) और द्रव्यमान {A2} ({p2} %)। उसका सापेक्ष परमाणु द्रव्यमान कितना है?', h6: 'भारित औसत: हर द्रव्यमान को उसके प्रतिशत से गुणा करें, जोड़ें, 100 से भाग दें।',
      q7: 'एक तत्व के समस्थानिकों के द्रव्यमान {A1} और {A2} हैं, और उसका सापेक्ष परमाणु द्रव्यमान {Ar} है। उसके कितने प्रतिशत परमाणुओं का द्रव्यमान {A1} है?', h7: 'मान लें x % का द्रव्यमान {A1} है; तो (100 − x) % का {A2}। भारित औसत को {Ar} के बराबर रखें।', s6a: 'मान लें x % का द्रव्यमान {A1}',
      c1q: 'कोई परमाणु किस तत्व का है, यह किससे तय होता है?', c1a: 'प्रोटॉनों की संख्या से', c1b: 'न्यूट्रॉनों की संख्या से', c1c: 'द्रव्यमान संख्या से', c1d: 'कोशों की संख्या से', c1e: '6 प्रोटॉन वाला हर परमाणु कार्बन है, चाहे न्यूट्रॉन या इलेक्ट्रॉन कितने भी हों। प्रोटॉन संख्या (परमाणु संख्या) तत्व तय करती है।',
      c2q: 'कार्बन-12 और कार्बन-14 समस्थानिक हैं। वे एक जैसी अभिक्रिया क्यों करते हैं?', c2a: 'उनका द्रव्यमान बराबर है', c2b: 'उनमें न्यूट्रॉन बराबर हैं', c2c: 'उनमें इलेक्ट्रॉनों की संख्या और व्यवस्था एक जैसी है', c2d: 'समस्थानिक अभिक्रिया करते ही नहीं', c2e: 'रसायन इलेक्ट्रॉनों पर निर्भर है। समस्थानिकों में प्रोटॉन बराबर, इसलिए इलेक्ट्रॉन भी बराबर; केवल न्यूट्रॉन और द्रव्यमान अलग।',
      c3q: 'सोने की पन्नी वाले प्रयोग में लगभग सभी अल्फा कण सीधे निकल गए। इससे क्या पता चलता है?', c3a: 'परमाणु ठोस गेंदें हैं', c3b: 'परमाणु का अधिकांश भाग एक छोटे नाभिक के चारों ओर खाली जगह है', c3c: 'सोने में इलेक्ट्रॉन नहीं हैं', c3d: 'अल्फा कणों का कोई द्रव्यमान नहीं', c3e: 'अधिकांश कणों को कुछ नहीं मिला, इसलिए परमाणु लगभग खाली है; जो थोड़े लौटे वे एक छोटे, घने, धनावेशित नाभिक से टकराए।',
      c4q: 'द्रव्यमान संख्या में इलेक्ट्रॉन क्यों नहीं गिने जाते?', c4a: 'इलेक्ट्रॉनों पर आवेश नहीं होता', c4b: 'इलेक्ट्रॉन परमाणु के बाहर होते हैं', c4c: 'इलेक्ट्रॉन कहीं और दो बार गिने जाते हैं', c4d: 'इलेक्ट्रॉन का द्रव्यमान बहुत कम है, प्रोटॉन का लगभग 1/1840', c4e: 'प्रोटॉन और न्यूट्रॉन का द्रव्यमान लगभग 1 इकाई है; इलेक्ट्रॉन लगभग 1840 गुना हल्के हैं, इसलिए द्रव्यमान लगभग नहीं बदलते।',
    },
    te: { ...M,
      ans: 'జవాబు: {x}', iso: 'ఒకే మూలకం ఐసోటోపులు', diff: 'వేర్వేరు మూలకాల పరమాణువులు', same: 'ఒకే ఐసోటోపు పరమాణువులు',
      q1: '{s}-{A} పరమాణువు పరమాణు సంఖ్య {Z}. దాని కేంద్రకంలో ఎన్ని న్యూట్రాన్లు ఉన్నాయి?', h1: 'ద్రవ్యరాశి సంఖ్య A = ప్రోటాన్లు + న్యూట్రాన్లు, కాబట్టి N = A − Z.',
      q2: '{s} పరమాణువులో {Z} ఎలక్ట్రాన్లు ఉన్నాయి. దాని ఎలక్ట్రాన్లు కక్ష్యలలో ఎలా అమరి ఉన్నాయి?', h2: 'కక్ష్యలను వరుసగా నింపండి: మొదటిదానిలో 2, తర్వాత 8 వరకు, తర్వాత 8 వరకు.', s2: '{Z} ఎలక్ట్రాన్లు కక్ష్యలను వరుసగా నింపుతాయి: {s}',
      q3: 'ఒక కణంలో {Z} ప్రోటాన్లు, {e} ఎలక్ట్రాన్లు ఉన్నాయి. దాని ఆవేశం ఎంత? (ఋణ ఆవేశానికి ఋణ సంఖ్య రాయండి)', h3: 'ఆవేశం = ప్రోటాన్లు − ఎలక్ట్రాన్లు.', s3p: 'అది {q} ఎలక్ట్రాన్(లు) కోల్పోయింది: ధన అయాన్, {i}', s3n: 'అది {q} ఎలక్ట్రాన్(లు) పొందింది: ఋణ అయాన్, {i}',
      q4: '{i} అయాన్‌లో ఎన్ని ఎలక్ట్రాన్లు ఉన్నాయి? (పరమాణు సంఖ్య {Z})', h4: 'ధన అయాన్ ఎలక్ట్రాన్లను కోల్పోయింది; ఋణ అయాన్ పొందింది.', s4p: 'ధన ఆవేశం: {q} ఎలక్ట్రాన్(లు) కోల్పోయింది', s4n: 'ఋణ ఆవేశం: {q} ఎలక్ట్రాన్(లు) పొందింది',
      q5: 'పరమాణువు A లో {Z} ప్రోటాన్లు, {N} న్యూట్రాన్లు ఉన్నాయి. పరమాణువు B లో {Z2} ప్రోటాన్లు, {N2} న్యూట్రాన్లు ఉన్నాయి. ఇవి ఏమిటి?', h5: 'ప్రోటాన్ల సంఖ్య మూలకాన్ని నిర్ణయిస్తుంది.',
      s5iso: 'ప్రోటాన్లు సమానం, న్యూట్రాన్లు వేరు: ఒకే మూలకం ఐసోటోపులు.', s5diff: 'ప్రోటాన్లు వేరు: వేర్వేరు మూలకాలు.', s5same: 'ప్రోటాన్లు, న్యూట్రాన్లు రెండూ సమానం: ఒకే ఐసోటోపు.',
      q6: 'ఒక మూలకానికి రెండు ఐసోటోపులు: ద్రవ్యరాశి {A1} ({p1} %), ద్రవ్యరాశి {A2} ({p2} %). దాని సాపేక్ష పరమాణు ద్రవ్యరాశి ఎంత?', h6: 'భారిత సగటు: ప్రతి ద్రవ్యరాశిని దాని శాతంతో గుణించి, కలిపి, 100 తో భాగించండి.',
      q7: 'ఒక మూలకం ఐసోటోపుల ద్రవ్యరాశులు {A1}, {A2}; దాని సాపేక్ష పరమాణు ద్రవ్యరాశి {Ar}. దాని పరమాణువులలో ఎంత శాతానికి ద్రవ్యరాశి {A1}?', h7: 'x % కి ద్రవ్యరాశి {A1} అనుకోండి; అప్పుడు (100 − x) % కి {A2}. భారిత సగటును {Ar} కి సమానం చేయండి.', s6a: 'x % కి ద్రవ్యరాశి {A1} అనుకోండి',
      c1q: 'ఒక పరమాణువు ఏ మూలకమో ఏది నిర్ణయిస్తుంది?', c1a: 'ప్రోటాన్ల సంఖ్య', c1b: 'న్యూట్రాన్ల సంఖ్య', c1c: 'ద్రవ్యరాశి సంఖ్య', c1d: 'కక్ష్యల సంఖ్య', c1e: '6 ప్రోటాన్లు ఉన్న ప్రతి పరమాణువు కార్బన్, న్యూట్రాన్లు లేదా ఎలక్ట్రాన్లు ఎన్ని ఉన్నా. ప్రోటాన్ సంఖ్య (పరమాణు సంఖ్య) మూలకాన్ని నిర్ణయిస్తుంది.',
      c2q: 'కార్బన్-12, కార్బన్-14 ఐసోటోపులు. అవి ఒకేలా ఎందుకు చర్య జరుపుతాయి?', c2a: 'వాటి ద్రవ్యరాశి సమానం', c2b: 'వాటిలో న్యూట్రాన్లు సమానం', c2c: 'వాటిలో ఎలక్ట్రాన్ల సంఖ్య, అమరిక ఒకటే', c2d: 'ఐసోటోపులు అసలు చర్య జరపవు', c2e: 'రసాయన ధర్మాలు ఎలక్ట్రాన్లపై ఆధారపడతాయి. ఐసోటోపులకు ప్రోటాన్లు సమానం కాబట్టి ఎలక్ట్రాన్లూ సమానం; న్యూట్రాన్లు, ద్రవ్యరాశి మాత్రమే వేరు.',
      c3q: 'బంగారు రేకు ప్రయోగంలో దాదాపు అన్ని ఆల్ఫా కణాలు నేరుగా దూసుకుపోయాయి. ఇది ఏమి చూపిస్తుంది?', c3a: 'పరమాణువులు ఘన బంతులు', c3b: 'పరమాణువులో ఎక్కువ భాగం చిన్న కేంద్రకం చుట్టూ ఖాళీ స్థలం', c3c: 'బంగారంలో ఎలక్ట్రాన్లు లేవు', c3d: 'ఆల్ఫా కణాలకు ద్రవ్యరాశి లేదు', c3e: 'చాలా కణాలకు ఏమీ తగలలేదు, కాబట్టి పరమాణువు దాదాపు ఖాళీ; వెనక్కి వచ్చిన కొన్ని చిన్న, సాంద్రమైన, ధనావేశ కేంద్రకాన్ని ఢీకొన్నాయి.',
      c4q: 'ద్రవ్యరాశి సంఖ్యలో ఎలక్ట్రాన్లను ఎందుకు లెక్కించరు?', c4a: 'ఎలక్ట్రాన్లకు ఆవేశం లేదు', c4b: 'ఎలక్ట్రాన్లు పరమాణువు బయట ఉంటాయి', c4c: 'ఎలక్ట్రాన్లను వేరే చోట రెండుసార్లు లెక్కిస్తారు', c4d: 'ఎలక్ట్రాన్ ద్రవ్యరాశి చాలా తక్కువ, ప్రోటాన్‌లో దాదాపు 1/1840', c4e: 'ప్రోటాన్లు, న్యూట్రాన్ల ద్రవ్యరాశి దాదాపు 1 ప్రమాణం; ఎలక్ట్రాన్లు దాదాపు 1840 రెట్లు తేలిక, కాబట్టి ద్రవ్యరాశిని దాదాపు మార్చవు.',
    },
    ta: { ...M,
      ans: 'விடை: {x}', iso: 'ஒரே தனிமத்தின் ஐசோடோப்புகள்', diff: 'வெவ்வேறு தனிமங்களின் அணுக்கள்', same: 'ஒரே ஐசோடோப்பின் அணுக்கள்',
      q1: '{s}-{A} அணுவின் அணு எண் {Z}. அதன் உட்கருவில் எத்தனை நியூட்ரான்கள் உள்ளன?', h1: 'நிறை எண் A = புரோட்டான்கள் + நியூட்ரான்கள், எனவே N = A − Z.',
      q2: '{s} அணுவில் {Z} எலக்ட்ரான்கள் உள்ளன. அதன் எலக்ட்ரான்கள் கூடுகளில் எவ்வாறு அமைந்துள்ளன?', h2: 'கூடுகளை வரிசையாக நிரப்புங்கள்: முதலில் 2, பிறகு 8 வரை, பிறகு 8 வரை.', s2: '{Z} எலக்ட்ரான்கள் கூடுகளை வரிசையாக நிரப்புகின்றன: {s}',
      q3: 'ஒரு துகளில் {Z} புரோட்டான்களும் {e} எலக்ட்ரான்களும் உள்ளன. அதன் மின்சுமை என்ன? (எதிர் மின்சுமைக்கு எதிர்மறை எண்ணைத் தட்டச்சிடுங்கள்)', h3: 'மின்சுமை = புரோட்டான்கள் − எலக்ட்ரான்கள்.', s3p: 'அது {q} எலக்ட்ரான்(களை) இழந்துள்ளது: நேர் அயனி, {i}', s3n: 'அது {q} எலக்ட்ரான்(களை) பெற்றுள்ளது: எதிர் அயனி, {i}',
      q4: '{i} அயனியில் எத்தனை எலக்ட்ரான்கள் உள்ளன? (அணு எண் {Z})', h4: 'நேர் அயனி எலக்ட்ரான்களை இழந்துள்ளது; எதிர் அயனி பெற்றுள்ளது.', s4p: 'நேர் மின்சுமை: {q} எலக்ட்ரான்(கள்) இழப்பு', s4n: 'எதிர் மின்சுமை: {q} எலக்ட்ரான்(கள்) பெறுதல்',
      q5: 'அணு A இல் {Z} புரோட்டான்கள், {N} நியூட்ரான்கள். அணு B இல் {Z2} புரோட்டான்கள், {N2} நியூட்ரான்கள். இவை என்ன?', h5: 'புரோட்டான்களின் எண்ணிக்கையே தனிமத்தைத் தீர்மானிக்கிறது.',
      s5iso: 'புரோட்டான்கள் சமம், நியூட்ரான்கள் வேறு: ஒரே தனிமத்தின் ஐசோடோப்புகள்.', s5diff: 'புரோட்டான்கள் வேறு: வெவ்வேறு தனிமங்கள்.', s5same: 'புரோட்டான்களும் நியூட்ரான்களும் சமம்: ஒரே ஐசோடோப்பு.',
      q6: 'ஒரு தனிமத்துக்கு இரண்டு ஐசோடோப்புகள்: நிறை {A1} ({p1} %), நிறை {A2} ({p2} %). அதன் ஒப்பு அணு நிறை என்ன?', h6: 'எடையிட்ட சராசரி: ஒவ்வொரு நிறையையும் அதன் சதவீதத்தால் பெருக்கி, கூட்டி, 100 ஆல் வகுங்கள்.',
      q7: 'ஒரு தனிமத்தின் ஐசோடோப்புகளின் நிறைகள் {A1}, {A2}; அதன் ஒப்பு அணு நிறை {Ar}. அதன் அணுக்களில் எத்தனை சதவீதத்துக்கு நிறை {A1}?', h7: 'x % க்கு நிறை {A1} எனக் கொள்க; அப்போது (100 − x) % க்கு {A2}. எடையிட்ட சராசரியை {Ar} க்குச் சமமாக்குங்கள்.', s6a: 'x % க்கு நிறை {A1} எனக் கொள்க',
      c1q: 'ஓர் அணு எந்தத் தனிமம் என்பதை எது தீர்மானிக்கிறது?', c1a: 'புரோட்டான்களின் எண்ணிக்கை', c1b: 'நியூட்ரான்களின் எண்ணிக்கை', c1c: 'நிறை எண்', c1d: 'கூடுகளின் எண்ணிக்கை', c1e: '6 புரோட்டான்கள் உள்ள ஒவ்வொரு அணுவும் கார்பன், நியூட்ரான்கள் அல்லது எலக்ட்ரான்கள் எத்தனையாயினும். புரோட்டான் எண் (அணு எண்) தனிமத்தை வரையறுக்கிறது.',
      c2q: 'கார்பன்-12, கார்பன்-14 ஐசோடோப்புகள். அவை ஏன் ஒரே மாதிரி வினைபுரிகின்றன?', c2a: 'அவற்றின் நிறை சமம்', c2b: 'அவற்றில் நியூட்ரான்கள் சமம்', c2c: 'அவற்றில் எலக்ட்ரான்களின் எண்ணிக்கையும் அமைப்பும் ஒன்றே', c2d: 'ஐசோடோப்புகள் வினைபுரிவதே இல்லை', c2e: 'வேதியியல் எலக்ட்ரான்களைப் பொறுத்தது. ஐசோடோப்புகளுக்குப் புரோட்டான்கள் சமம், எனவே எலக்ட்ரான்களும் சமம்; நியூட்ரான்களும் நிறையும் மட்டுமே வேறு.',
      c3q: 'தங்கத் தகடு சோதனையில் ஏறத்தாழ எல்லா ஆல்ஃபா துகள்களும் நேராக ஊடுருவிச் சென்றன. இது எதைக் காட்டுகிறது?', c3a: 'அணுக்கள் திண்மப் பந்துகள்', c3b: 'அணுவின் பெரும்பகுதி ஒரு சிறிய உட்கருவைச் சுற்றியுள்ள வெற்றிடம்', c3c: 'தங்கத்தில் எலக்ட்ரான்கள் இல்லை', c3d: 'ஆல்ஃபா துகள்களுக்கு நிறை இல்லை', c3e: 'பெரும்பாலான துகள்கள் எதையும் சந்திக்கவில்லை, எனவே அணு பெரும்பாலும் வெற்றிடம்; திரும்பிய சில, சிறிய, அடர்த்தியான, நேர்மின் உட்கருவை மோதின.',
      c4q: 'நிறை எண்ணில் எலக்ட்ரான்கள் ஏன் கணக்கிடப்படுவதில்லை?', c4a: 'எலக்ட்ரான்களுக்கு மின்சுமை இல்லை', c4b: 'எலக்ட்ரான்கள் அணுவுக்கு வெளியே உள்ளன', c4c: 'எலக்ட்ரான்கள் வேறு இடத்தில் இருமுறை கணக்கிடப்படுகின்றன', c4d: 'எலக்ட்ரானின் நிறை மிகச் சிறியது, புரோட்டானில் சுமார் 1/1840', c4e: 'புரோட்டான், நியூட்ரான் ஒவ்வொன்றின் நிறையும் சுமார் 1 அலகு; எலக்ட்ரான்கள் சுமார் 1840 மடங்கு இலேசானவை, எனவே நிறையை அரிதாகவே மாற்றுகின்றன.',
    },
    kn: { ...M,
      ans: 'ಉತ್ತರ: {x}', iso: 'ಒಂದೇ ಧಾತುವಿನ ಸಮಸ್ಥಾನಿಗಳು', diff: 'ಬೇರೆ ಬೇರೆ ಧಾತುಗಳ ಪರಮಾಣುಗಳು', same: 'ಒಂದೇ ಸಮಸ್ಥಾನಿಯ ಪರಮಾಣುಗಳು',
      q1: '{s}-{A} ಪರಮಾಣುವಿನ ಪರಮಾಣು ಸಂಖ್ಯೆ {Z}. ಅದರ ನ್ಯೂಕ್ಲಿಯಸ್‌ನಲ್ಲಿ ಎಷ್ಟು ನ್ಯೂಟ್ರಾನ್‌ಗಳಿವೆ?', h1: 'ರಾಶಿ ಸಂಖ್ಯೆ A = ಪ್ರೋಟಾನ್‌ಗಳು + ನ್ಯೂಟ್ರಾನ್‌ಗಳು, ಆದ್ದರಿಂದ N = A − Z.',
      q2: '{s} ಪರಮಾಣುವಿನಲ್ಲಿ {Z} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ. ಅದರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಕವಚಗಳಲ್ಲಿ ಹೇಗೆ ಜೋಡಣೆಯಾಗಿವೆ?', h2: 'ಕವಚಗಳನ್ನು ಕ್ರಮವಾಗಿ ತುಂಬಿ: ಮೊದಲದರಲ್ಲಿ 2, ನಂತರ 8 ರವರೆಗೆ, ನಂತರ 8 ರವರೆಗೆ.', s2: '{Z} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಕವಚಗಳನ್ನು ಕ್ರಮವಾಗಿ ತುಂಬುತ್ತವೆ: {s}',
      q3: 'ಒಂದು ಕಣದಲ್ಲಿ {Z} ಪ್ರೋಟಾನ್‌ಗಳು ಮತ್ತು {e} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ. ಅದರ ಆವೇಶ ಎಷ್ಟು? (ಋಣ ಆವೇಶಕ್ಕೆ ಋಣ ಸಂಖ್ಯೆ ಬರೆಯಿರಿ)', h3: 'ಆವೇಶ = ಪ್ರೋಟಾನ್‌ಗಳು − ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು.', s3p: 'ಅದು {q} ಎಲೆಕ್ಟ್ರಾನ್ ಕಳೆದುಕೊಂಡಿದೆ: ಧನ ಅಯಾನು, {i}', s3n: 'ಅದು {q} ಎಲೆಕ್ಟ್ರಾನ್ ಪಡೆದಿದೆ: ಋಣ ಅಯಾನು, {i}',
      q4: '{i} ಅಯಾನಿನಲ್ಲಿ ಎಷ್ಟು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ? (ಪರಮಾಣು ಸಂಖ್ಯೆ {Z})', h4: 'ಧನ ಅಯಾನು ಎಲೆಕ್ಟ್ರಾನ್ ಕಳೆದುಕೊಂಡಿದೆ; ಋಣ ಅಯಾನು ಪಡೆದಿದೆ.', s4p: 'ಧನ ಆವೇಶ: {q} ಎಲೆಕ್ಟ್ರಾನ್ ಕಳೆದುಕೊಂಡಿದೆ', s4n: 'ಋಣ ಆವೇಶ: {q} ಎಲೆಕ್ಟ್ರಾನ್ ಪಡೆದಿದೆ',
      q5: 'ಪರಮಾಣು A ಯಲ್ಲಿ {Z} ಪ್ರೋಟಾನ್‌ಗಳು ಮತ್ತು {N} ನ್ಯೂಟ್ರಾನ್‌ಗಳಿವೆ. ಪರಮಾಣು B ಯಲ್ಲಿ {Z2} ಪ್ರೋಟಾನ್‌ಗಳು ಮತ್ತು {N2} ನ್ಯೂಟ್ರಾನ್‌ಗಳಿವೆ. ಇವು ಏನು?', h5: 'ಪ್ರೋಟಾನ್‌ಗಳ ಸಂಖ್ಯೆ ಧಾತುವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ.',
      s5iso: 'ಪ್ರೋಟಾನ್ ಸಮ, ನ್ಯೂಟ್ರಾನ್ ಬೇರೆ: ಒಂದೇ ಧಾತುವಿನ ಸಮಸ್ಥಾನಿಗಳು.', s5diff: 'ಪ್ರೋಟಾನ್ ಬೇರೆ: ಬೇರೆ ಬೇರೆ ಧಾತುಗಳು.', s5same: 'ಪ್ರೋಟಾನ್ ಮತ್ತು ನ್ಯೂಟ್ರಾನ್ ಎರಡೂ ಸಮ: ಒಂದೇ ಸಮಸ್ಥಾನಿ.',
      q6: 'ಒಂದು ಧಾತುವಿಗೆ ಎರಡು ಸಮಸ್ಥಾನಿಗಳು: ರಾಶಿ {A1} ({p1} %) ಮತ್ತು ರಾಶಿ {A2} ({p2} %). ಅದರ ಸಾಪೇಕ್ಷ ಪರಮಾಣು ರಾಶಿ ಎಷ್ಟು?', h6: 'ತೂಕದ ಸರಾಸರಿ: ಪ್ರತಿ ರಾಶಿಯನ್ನು ಅದರ ಶೇಕಡಾದಿಂದ ಗುಣಿಸಿ, ಕೂಡಿಸಿ, 100 ರಿಂದ ಭಾಗಿಸಿ.',
      q7: 'ಒಂದು ಧಾತುವಿನ ಸಮಸ್ಥಾನಿಗಳ ರಾಶಿಗಳು {A1} ಮತ್ತು {A2}; ಅದರ ಸಾಪೇಕ್ಷ ಪರಮಾಣು ರಾಶಿ {Ar}. ಅದರ ಪರಮಾಣುಗಳಲ್ಲಿ ಎಷ್ಟು ಶೇಕಡಾದ ರಾಶಿ {A1}?', h7: 'x % ರ ರಾಶಿ {A1} ಎಂದುಕೊಳ್ಳಿ; ಆಗ (100 − x) % ರ ರಾಶಿ {A2}. ತೂಕದ ಸರಾಸರಿಯನ್ನು {Ar} ಗೆ ಸಮ ಮಾಡಿ.', s6a: 'x % ರ ರಾಶಿ {A1} ಎಂದುಕೊಳ್ಳಿ',
      c1q: 'ಒಂದು ಪರಮಾಣು ಯಾವ ಧಾತು ಎಂದು ಯಾವುದು ನಿರ್ಧರಿಸುತ್ತದೆ?', c1a: 'ಪ್ರೋಟಾನ್‌ಗಳ ಸಂಖ್ಯೆ', c1b: 'ನ್ಯೂಟ್ರಾನ್‌ಗಳ ಸಂಖ್ಯೆ', c1c: 'ರಾಶಿ ಸಂಖ್ಯೆ', c1d: 'ಕವಚಗಳ ಸಂಖ್ಯೆ', c1e: '6 ಪ್ರೋಟಾನ್‌ಗಳಿರುವ ಪ್ರತಿ ಪರಮಾಣು ಕಾರ್ಬನ್, ನ್ಯೂಟ್ರಾನ್ ಅಥವಾ ಎಲೆಕ್ಟ್ರಾನ್ ಎಷ್ಟೇ ಇರಲಿ. ಪ್ರೋಟಾನ್ ಸಂಖ್ಯೆ (ಪರಮಾಣು ಸಂಖ್ಯೆ) ಧಾತುವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ.',
      c2q: 'ಕಾರ್ಬನ್-12 ಮತ್ತು ಕಾರ್ಬನ್-14 ಸಮಸ್ಥಾನಿಗಳು. ಅವು ಒಂದೇ ರೀತಿ ಕ್ರಿಯೆ ನಡೆಸುವುದೇಕೆ?', c2a: 'ಅವುಗಳ ರಾಶಿ ಸಮ', c2b: 'ಅವುಗಳಲ್ಲಿ ನ್ಯೂಟ್ರಾನ್ ಸಮ', c2c: 'ಅವುಗಳಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಸಂಖ್ಯೆ ಮತ್ತು ಜೋಡಣೆ ಒಂದೇ', c2d: 'ಸಮಸ್ಥಾನಿಗಳು ಕ್ರಿಯೆಯೇ ನಡೆಸುವುದಿಲ್ಲ', c2e: 'ರಸಾಯನ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಅವಲಂಬಿಸಿದೆ. ಸಮಸ್ಥಾನಿಗಳಿಗೆ ಪ್ರೋಟಾನ್ ಸಮ, ಆದ್ದರಿಂದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳೂ ಸಮ; ನ್ಯೂಟ್ರಾನ್ ಮತ್ತು ರಾಶಿ ಮಾತ್ರ ಬೇರೆ.',
      c3q: 'ಚಿನ್ನದ ಹಾಳೆಯ ಪ್ರಯೋಗದಲ್ಲಿ ಬಹುತೇಕ ಎಲ್ಲಾ ಆಲ್ಫಾ ಕಣಗಳು ನೇರವಾಗಿ ಹಾದುಹೋದವು. ಇದು ಏನನ್ನು ತೋರಿಸುತ್ತದೆ?', c3a: 'ಪರಮಾಣುಗಳು ಘನ ಚೆಂಡುಗಳು', c3b: 'ಪರಮಾಣುವಿನ ಹೆಚ್ಚಿನ ಭಾಗ ಸಣ್ಣ ನ್ಯೂಕ್ಲಿಯಸ್‌ನ ಸುತ್ತ ಖಾಲಿ ಜಾಗ', c3c: 'ಚಿನ್ನದಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಲ್ಲ', c3d: 'ಆಲ್ಫಾ ಕಣಗಳಿಗೆ ರಾಶಿ ಇಲ್ಲ', c3e: 'ಹೆಚ್ಚಿನ ಕಣಗಳಿಗೆ ಏನೂ ಸಿಗಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಪರಮಾಣು ಬಹುತೇಕ ಖಾಲಿ; ಹಿಂದಿರುಗಿದ ಕೆಲವು ಸಣ್ಣ, ಸಾಂದ್ರ, ಧನಾವೇಶದ ನ್ಯೂಕ್ಲಿಯಸ್‌ಗೆ ಡಿಕ್ಕಿ ಹೊಡೆದವು.',
      c4q: 'ರಾಶಿ ಸಂಖ್ಯೆಯಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಏಕೆ ಎಣಿಸುವುದಿಲ್ಲ?', c4a: 'ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಗೆ ಆವೇಶವಿಲ್ಲ', c4b: 'ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಪರಮಾಣುವಿನ ಹೊರಗಿವೆ', c4c: 'ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಬೇರೆಡೆ ಎರಡು ಬಾರಿ ಎಣಿಸಲಾಗುತ್ತದೆ', c4d: 'ಎಲೆಕ್ಟ್ರಾನ್‌ನ ರಾಶಿ ಬಹಳ ಕಡಿಮೆ, ಪ್ರೋಟಾನ್‌ನ ಸುಮಾರು 1/1840', c4e: 'ಪ್ರೋಟಾನ್ ಮತ್ತು ನ್ಯೂಟ್ರಾನ್‌ಗಳ ರಾಶಿ ತಲಾ ಸುಮಾರು 1 ಏಕಮಾನ; ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಸುಮಾರು 1840 ಪಟ್ಟು ಹಗುರ, ಆದ್ದರಿಂದ ರಾಶಿಯನ್ನು ಬಹುತೇಕ ಬದಲಿಸುವುದಿಲ್ಲ.',
    },
  },
};
})();
