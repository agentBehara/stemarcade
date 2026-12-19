// Practice bank: periodic table: period and group from electrons, outer electrons, size, ionisation energy,
// reactivity down groups 1 and 17, ion charges and formulas from valency. Groups numbered 1–18. Format: /home/claude/t/bank/BANK-FORMAT.md
(function(){
const J = '⁠', F = s => s.replace(/[A-Za-z]{3,}/g, w => w[0] + w.slice(1).replace(/[A-Z]/g, c => J + c));   // word joiner keeps MgCl₂, AlCl₃ … from reading as Latin words
// [symbol, Z, period, group]
const EL = [['H', 1, 1, 1], ['He', 2, 1, 18], ['Li', 3, 2, 1], ['Be', 4, 2, 2], ['B', 5, 2, 13], ['C', 6, 2, 14], ['N', 7, 2, 15], ['O', 8, 2, 16], ['F', 9, 2, 17], ['Ne', 10, 2, 18],
  ['Na', 11, 3, 1], ['Mg', 12, 3, 2], ['Al', 13, 3, 13], ['Si', 14, 3, 14], ['P', 15, 3, 15], ['S', 16, 3, 16], ['Cl', 17, 3, 17], ['Ar', 18, 3, 18], ['K', 19, 4, 1], ['Ca', 20, 4, 2],
  ['Br', 35, 4, 17], ['I', 53, 5, 17], ['Rb', 37, 5, 1], ['Cs', 55, 6, 1], ['Sr', 38, 5, 2], ['Ba', 56, 6, 2]];
const BY = s => EL.find(e => e[0] === s);
const shells = z => { const s = []; for (const cap of [2, 8, 8, 2]) { if (z <= 0) break; const k = Math.min(cap, z); s.push(k); z -= k; } return s; };
const outer = g => g <= 2 ? g : g - 10;
const SUBD = '₀₁₂₃₄₅₆₇₈₉', sub = n => n === 1 ? '' : String(n).split('').map(d => SUBD[+d]).join('');
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const formula = (A, qa, B, qb) => { const g = gcd(qa, qb); return F(A + sub(qb / g) + B + sub(qa / g)); };
const chg = q => (q > 0 ? '+' : '−') + Math.abs(q);
const M = {};
TB_BANK.periodic = {
  g: [
    { lv: 1, f(R) { const [s, Z, p, g] = R.pick(EL.slice(2, 20)), sh = shells(Z), right = ['pg', { p, g }], cand = [[p, g], [g > 9 ? g - 10 : g, p], [p + 1, g], [p, g === 18 ? 17 : g + 1], [p - 1, g]].filter(([a, b]) => a >= 1 && a <= 7 && b >= 1 && b <= 18);
      const seen = new Set(), o = []; for (const [a, b] of cand) { const k = a + '-' + b; if (!seen.has(k) && o.length < 4) { seen.add(k); o.push(['pg', { p: a, g: b }]); } }
      const os = R.shuffle(o);
      return { q: ['q1', { s, e: sh.join(', ') }], o: os, a: os.findIndex(x => x[1].p === p && x[1].g === g), h: ['h1'], st: [['s1a', { n: sh.length, p }], ['s1b', { o: sh[sh.length - 1], g }]] }; } },
    { lv: 1, f(R) { const [s, , , g] = R.pick(EL.filter(e => e[3] !== 18 && e[1] > 2)), o = outer(g);
      return { q: ['q2', { s, g }], a: o, h: ['h2'], st: [[g <= 2 ? 's2a' : 's2b', { g, o }]] }; } },
    { lv: 2, f(R) { const samePer = R.r() < 0.5, pool = EL.filter(e => e[3] !== 18 && e[1] > 2);
      let A, B; do { A = R.pick(pool); B = R.pick(pool); } while (A === B || (samePer ? A[2] !== B[2] : A[3] !== B[3]));
      const big = samePer ? (A[3] < B[3] ? A : B) : (A[2] > B[2] ? A : B), o = [A[0], B[0]];
      return { q: ['q3', { A: A[0], B: B[0] }], o, a: o.indexOf(big[0]), h: ['h3'], st: [[samePer ? 's3p' : 's3g', { x: big[0] }]] }; } },
    { lv: 2, f(R) { const samePer = R.r() < 0.5; let A, B;
      if (samePer) { const p = R.pick([2, 3]); A = R.pick(EL.filter(e => e[2] === p && e[3] <= 2)); B = R.pick(EL.filter(e => e[2] === p && e[3] >= 17)); }
      else { const g = R.pick([1, 2, 17, 18]), L = R.shuffle(EL.filter(e => e[3] === g)); A = L[0]; B = L[1]; }
      const hi = samePer ? B : (A[2] < B[2] ? A : B), o = R.shuffle([A[0], B[0]]);
      return { q: ['q4', { A: o[0], B: o[1] }], o, a: o.indexOf(hi[0]), h: ['h4'], st: [[samePer ? 's4p' : 's4g', { x: hi[0] }]] }; } },
    { lv: 2, f(R) { const g = R.pick([1, 17]), L = R.shuffle(EL.filter(e => e[3] === g && e[1] > 1)), [A, B] = L, more = g === 1 ? (A[2] > B[2] ? A : B) : (A[2] < B[2] ? A : B), o = [A[0], B[0]];
      return { q: ['q5', { A: A[0], B: B[0] }], o, a: o.indexOf(more[0]), h: ['h5'], st: [[g === 1 ? 's5m' : 's5h', { x: more[0] }]] }; } },
    { lv: 3, f(R) { const [s, Z, , g] = R.pick(EL.filter(e => [1, 2, 13, 15, 16, 17].includes(e[3]) && e[1] > 5 && e[1] <= 20)), q = g <= 13 ? (g <= 2 ? g : 3) : -(18 - g), all = [1, 2, 3, -1, -2, -3],
        o = R.shuffle([q, ...R.shuffle(all.filter(x => x !== q)).slice(0, 3)]).map(chg);
      return { q: ['q6', { s, e: shells(Z).join(', ') }], o, a: o.indexOf(chg(q)), h: ['h6'], st: [[q > 0 ? 's6p' : 's6n', { n: Math.abs(q), q: chg(q) }]] }; } },
    { lv: 3, f(R) { const [A, , , ga] = R.pick(EL.filter(e => [1, 2, 13].includes(e[3]) && e[1] > 2 && e[0] !== 'B')), [B, , , gb] = R.pick(EL.filter(e => [15, 16, 17].includes(e[3]) && e[1] > 2 && e[1] <= 20)),
        qa = ga <= 2 ? ga : 3, qb = 18 - gb, right = formula(A, qa, B, qb), w = [F(A + B), formula(A, qb, B, qa), F(A + sub(qa) + B + sub(qb)), F(A + B + sub(qb)), F(A + sub(qb) + B), F(A + '₂' + B), F(A + B + '₂'), F(A + '₂' + B + '₃'), F(A + '₃' + B + '₂')], o = [right];
      for (const x of w) if (o.length < 4 && !o.includes(x)) o.push(x);
      const os = R.shuffle(o);
      return { q: ['q7', { A, B, ga, gb }], o: os, a: os.indexOf(right), h: ['h7'], st: [['s7a', { A, qa: chg(qa), B, qb: chg(-qb) }], ['s7b', { f: right }]] }; } },
  ],
  c: [
    { q: 'c1q', o: ['c1a', 'c1b', 'c1c', 'c1d'], a: 2, e: 'c1e' },
    { q: 'c2q', o: ['c2a', 'c2b', 'c2c', 'c2d'], a: 0, e: 'c2e' },
    { q: 'c3q', o: ['c3a', 'c3b', 'c3c', 'c3d'], a: 3, e: 'c3e' },
    { q: 'c4q', o: ['c4a', 'c4b', 'c4c', 'c4d'], a: 1, e: 'c4e' },
  ],
  s: {
    en: { ...M,
      pg: 'period {p}, group {g}',
      q1: 'An atom of {s} has the electron arrangement {e}. Where is it in the periodic table?', h1: 'Number of shells = period. Outer electrons give the group (1, 2, then 13–18 for 3 to 8 outer electrons).',
      s1a: '{n} occupied shells → period {p}', s1b: '{o} outer electron(s) → group {g}',
      q2: '{s} is in group {g}. How many electrons are in the outer shell of its atom?', h2: 'Groups 1 and 2: the group number. Groups 13–17: the group number minus 10.', s2a: 'Group {g}: {o} outer electron(s)', s2b: 'Group {g}: {g} − 10 = {o} outer electrons',
      q3: 'Which atom is larger: {A} or {B}?', h3: 'Across a period atoms get smaller; down a group they get bigger.', s3p: 'Same period: more protons pull the same shells in tighter further right, so {x}, further left, is larger.', s3g: 'Same group: {x} is further down, with more shells, so it is larger.',
      q4: 'Which has the higher first ionisation energy: {A} or {B}?', h4: 'Ionisation energy rises across a period and falls down a group.', s4p: 'Same period: {x} is further right, with more protons holding a smaller atom’s electrons, so its ionisation energy is higher.', s4g: 'Same group: {x} is higher up; its outer electron is closer to the nucleus, so it is harder to remove.',
      q5: 'Which is more reactive: {A} or {B}?', h5: 'Group 1 metals get more reactive down the group; group 17 halogens get less reactive down the group.',
      s5m: 'Group 1: the outer electron is lost more easily in bigger atoms, so {x} (further down) is more reactive.', s5h: 'Group 17: smaller atoms attract an extra electron more strongly, so {x} (further up) is more reactive.',
      q6: 'An atom of {s} has the electron arrangement {e}. What charge does its usual ion have?', h6: 'Atoms lose or gain the fewest electrons that give a full outer shell.', s6p: 'Losing {n} outer electron(s) leaves a full shell: ion charge {q}', s6n: 'Gaining {n} electron(s) fills the outer shell: ion charge {q}',
      q7: '{A} is in group {ga} and {B} is in group {gb}. What is the formula of the compound they form?', h7: 'Find each ion’s charge, then balance the charges so the total is zero.', s7a: 'Ions: {A} {qa}, {B} {qb}', s7b: 'Balance the charges: {f}',
      c1q: 'Why do elements in the same group react in similar ways?', c1a: 'They have the same number of shells', c1b: 'They have the same atomic mass', c1c: 'They have the same number of outer electrons', c1d: 'They were discovered at the same time', c1e: 'Reactions involve the outer electrons. A group shares the same number of them, so its elements behave alike.',
      c2q: 'Across period 3 from sodium to chlorine, atoms get smaller even though they have more electrons. Why?', c2a: 'More protons pull the electrons, which are in the same number of shells, closer', c2b: 'Electrons shrink', c2c: 'Some shells are removed', c2d: 'The neutrons push the electrons in', c2e: 'Each step adds a proton and an electron to the same outer shell; the bigger nuclear charge pulls the whole cloud in.',
      c3q: 'Why are the noble gases (group 18) so unreactive?', c3a: 'They are gases', c3b: 'They have no electrons', c3c: 'They are very heavy', c3d: 'Their outer shells are full, so they do not need to gain, lose or share electrons', c3e: 'A full outer shell is very stable, so these atoms have almost no tendency to react.',
      c4q: 'Mendeleev left gaps in his table. Why was this a good idea?', c4a: 'He ran out of space', c4b: 'He predicted elements not yet discovered, and their properties', c4c: 'He wanted to group elements by colour', c4d: 'The gaps were for radioactive elements only', c4e: 'He kept similar elements in the same column and left gaps for missing ones; when gallium and germanium were found, they matched his predictions.',
    },
    es: { ...M,
      pg: 'periodo {p}, grupo {g}',
      q1: 'Un átomo de {s} tiene la configuración electrónica {e}. ¿Dónde está en la tabla periódica?', h1: 'Número de capas = periodo. Los electrones externos dan el grupo (1, 2 y luego 13–18 para 3 a 8 electrones externos).',
      s1a: '{n} capas ocupadas → periodo {p}', s1b: '{o} electrón(es) externo(s) → grupo {g}',
      q2: 'El {s} está en el grupo {g}. ¿Cuántos electrones hay en la capa externa de su átomo?', h2: 'Grupos 1 y 2: el número del grupo. Grupos 13–17: el número del grupo menos 10.', s2a: 'Grupo {g}: {o} electrón(es) externo(s)', s2b: 'Grupo {g}: {g} − 10 = {o} electrones externos',
      q3: '¿Qué átomo es más grande: {A} o {B}?', h3: 'A lo largo de un periodo los átomos se hacen más pequeños; al bajar en un grupo se hacen más grandes.', s3p: 'Mismo periodo: más a la derecha, más protones atraen las mismas capas, así que {x}, más a la izquierda, es mayor.', s3g: 'Mismo grupo: {x} está más abajo, con más capas, así que es mayor.',
      q4: '¿Cuál tiene mayor primera energía de ionización: {A} o {B}?', h4: 'La energía de ionización sube a lo largo de un periodo y baja al bajar en un grupo.', s4p: 'Mismo periodo: {x} está más a la derecha, con más protones sujetando los electrones de un átomo más pequeño, así que su energía de ionización es mayor.', s4g: 'Mismo grupo: {x} está más arriba; su electrón externo está más cerca del núcleo y cuesta más arrancarlo.',
      q5: '¿Cuál es más reactivo: {A} o {B}?', h5: 'Los metales del grupo 1 son más reactivos al bajar en el grupo; los halógenos del grupo 17, menos.',
      s5m: 'Grupo 1: en átomos más grandes el electrón externo se pierde más fácilmente, así que {x} (más abajo) es más reactivo.', s5h: 'Grupo 17: los átomos más pequeños atraen con más fuerza un electrón extra, así que {x} (más arriba) es más reactivo.',
      q6: 'Un átomo de {s} tiene la configuración electrónica {e}. ¿Qué carga tiene su ion habitual?', h6: 'Los átomos pierden o ganan el menor número de electrones que deja una capa externa completa.', s6p: 'Al perder {n} electrón(es) externo(s) queda una capa completa: carga del ion {q}', s6n: 'Al ganar {n} electrón(es) se completa la capa externa: carga del ion {q}',
      q7: 'El {A} está en el grupo {ga} y el {B} en el grupo {gb}. ¿Cuál es la fórmula del compuesto que forman?', h7: 'Halla la carga de cada ion y equilibra las cargas para que la suma sea cero.', s7a: 'Iones: {A} {qa}, {B} {qb}', s7b: 'Equilibra las cargas: {f}',
      c1q: '¿Por qué los elementos de un mismo grupo reaccionan de forma parecida?', c1a: 'Tienen el mismo número de capas', c1b: 'Tienen la misma masa atómica', c1c: 'Tienen el mismo número de electrones externos', c1d: 'Se descubrieron a la vez', c1e: 'En las reacciones intervienen los electrones externos. Un grupo comparte el mismo número de ellos, así que sus elementos se comportan igual.',
      c2q: 'A lo largo del periodo 3, del sodio al cloro, los átomos se hacen más pequeños aunque tienen más electrones. ¿Por qué?', c2a: 'Más protones atraen más cerca los electrones, que están en el mismo número de capas', c2b: 'Los electrones se encogen', c2c: 'Se quitan capas', c2d: 'Los neutrones empujan los electrones hacia dentro', c2e: 'Cada paso suma un protón y un electrón a la misma capa externa; la carga nuclear mayor atrae toda la nube hacia dentro.',
      c3q: '¿Por qué los gases nobles (grupo 18) son tan poco reactivos?', c3a: 'Porque son gases', c3b: 'No tienen electrones', c3c: 'Son muy pesados', c3d: 'Su capa externa está completa y no necesitan ganar, perder ni compartir electrones', c3e: 'Una capa externa completa es muy estable, así que estos átomos casi no tienden a reaccionar.',
      c4q: 'Mendeléiev dejó huecos en su tabla. ¿Por qué fue una buena idea?', c4a: 'Se quedó sin espacio', c4b: 'Predijo elementos aún no descubiertos y sus propiedades', c4c: 'Quería agrupar los elementos por color', c4d: 'Los huecos eran solo para elementos radiactivos', c4e: 'Mantuvo los elementos parecidos en la misma columna y dejó huecos para los que faltaban; al descubrirse el galio y el germanio, coincidieron con sus predicciones.',
    },
    hi: { ...M,
      pg: 'आवर्त {p}, समूह {g}',
      q1: '{s} के परमाणु का इलेक्ट्रॉन विन्यास {e} है। आवर्त सारणी में यह कहाँ है?', h1: 'कोशों की संख्या = आवर्त। बाहरी इलेक्ट्रॉन समूह बताते हैं (1, 2, फिर 3 से 8 बाहरी इलेक्ट्रॉन के लिए 13–18)।',
      s1a: '{n} भरे कोश → आवर्त {p}', s1b: '{o} बाहरी इलेक्ट्रॉन → समूह {g}',
      q2: '{s} समूह {g} में है। उसके परमाणु के बाहरी कोश में कितने इलेक्ट्रॉन हैं?', h2: 'समूह 1 और 2: समूह संख्या। समूह 13–17: समूह संख्या घटा 10।', s2a: 'समूह {g}: {o} बाहरी इलेक्ट्रॉन', s2b: 'समूह {g}: {g} − 10 = {o} बाहरी इलेक्ट्रॉन',
      q3: 'कौन सा परमाणु बड़ा है: {A} या {B}?', h3: 'आवर्त में आगे परमाणु छोटे होते हैं; समूह में नीचे बड़े।', s3p: 'एक ही आवर्त: दाईं ओर अधिक प्रोटॉन उन्हीं कोशों को अधिक खींचते हैं, इसलिए बाईं ओर वाला {x} बड़ा है।', s3g: 'एक ही समूह: {x} नीचे है, उसमें अधिक कोश हैं, इसलिए बड़ा है।',
      q4: 'किसकी प्रथम आयनन ऊर्जा अधिक है: {A} या {B}?', h4: 'आयनन ऊर्जा आवर्त में आगे बढ़ती है और समूह में नीचे घटती है।', s4p: 'एक ही आवर्त: {x} दाईं ओर है, अधिक प्रोटॉन छोटे परमाणु के इलेक्ट्रॉनों को पकड़ते हैं, इसलिए उसकी आयनन ऊर्जा अधिक है।', s4g: 'एक ही समूह: {x} ऊपर है; उसका बाहरी इलेक्ट्रॉन नाभिक के पास है, इसलिए निकालना कठिन है।',
      q5: 'कौन अधिक अभिक्रियाशील है: {A} या {B}?', h5: 'समूह 1 की धातुएँ नीचे जाने पर अधिक अभिक्रियाशील होती हैं; समूह 17 के हैलोजन नीचे जाने पर कम।',
      s5m: 'समूह 1: बड़े परमाणु बाहरी इलेक्ट्रॉन आसानी से खोते हैं, इसलिए {x} (नीचे वाला) अधिक अभिक्रियाशील है।', s5h: 'समूह 17: छोटे परमाणु अतिरिक्त इलेक्ट्रॉन को अधिक ज़ोर से खींचते हैं, इसलिए {x} (ऊपर वाला) अधिक अभिक्रियाशील है।',
      q6: '{s} के परमाणु का इलेक्ट्रॉन विन्यास {e} है। उसके सामान्य आयन पर कितना आवेश होता है?', h6: 'परमाणु उतने ही कम इलेक्ट्रॉन खोते या लेते हैं जिससे बाहरी कोश पूरा हो जाए।', s6p: '{n} बाहरी इलेक्ट्रॉन खोने पर पूरा कोश बचता है: आयन आवेश {q}', s6n: '{n} इलेक्ट्रॉन लेने पर बाहरी कोश पूरा होता है: आयन आवेश {q}',
      q7: '{A} समूह {ga} में और {B} समूह {gb} में है। उनसे बने यौगिक का सूत्र क्या है?', h7: 'हर आयन का आवेश निकालें, फिर आवेशों को संतुलित करें ताकि कुल शून्य हो।', s7a: 'आयन: {A} {qa}, {B} {qb}', s7b: 'आवेश संतुलित करें: {f}',
      c1q: 'एक ही समूह के तत्व एक जैसी अभिक्रियाएँ क्यों करते हैं?', c1a: 'उनमें कोशों की संख्या बराबर है', c1b: 'उनका परमाणु द्रव्यमान बराबर है', c1c: 'उनमें बाहरी इलेक्ट्रॉनों की संख्या बराबर है', c1d: 'वे एक ही समय खोजे गए', c1e: 'अभिक्रियाओं में बाहरी इलेक्ट्रॉन भाग लेते हैं। समूह में उनकी संख्या समान है, इसलिए तत्व एक जैसा व्यवहार करते हैं।',
      c2q: 'आवर्त 3 में सोडियम से क्लोरीन तक परमाणु छोटे होते जाते हैं, जबकि उनमें इलेक्ट्रॉन अधिक हैं। क्यों?', c2a: 'अधिक प्रोटॉन इलेक्ट्रॉनों को, जो उतने ही कोशों में हैं, पास खींचते हैं', c2b: 'इलेक्ट्रॉन सिकुड़ जाते हैं', c2c: 'कुछ कोश हट जाते हैं', c2d: 'न्यूट्रॉन इलेक्ट्रॉनों को अंदर धकेलते हैं', c2e: 'हर कदम पर उसी बाहरी कोश में एक प्रोटॉन और एक इलेक्ट्रॉन जुड़ता है; बढ़ा हुआ नाभिकीय आवेश पूरे बादल को अंदर खींचता है।',
      c3q: 'उत्कृष्ट गैसें (समूह 18) इतनी कम अभिक्रियाशील क्यों हैं?', c3a: 'क्योंकि वे गैसें हैं', c3b: 'उनमें इलेक्ट्रॉन नहीं हैं', c3c: 'वे बहुत भारी हैं', c3d: 'उनके बाहरी कोश पूरे भरे हैं, इसलिए उन्हें इलेक्ट्रॉन लेने, खोने या साझा करने की ज़रूरत नहीं', c3e: 'पूरा भरा बाहरी कोश बहुत स्थायी है, इसलिए इन परमाणुओं में अभिक्रिया की प्रवृत्ति लगभग नहीं होती।',
      c4q: 'मेंडेलीफ़ ने अपनी सारणी में रिक्त स्थान छोड़े। यह अच्छा विचार क्यों था?', c4a: 'उनके पास जगह कम पड़ गई', c4b: 'उन्होंने अनखोजे तत्वों और उनके गुणों की भविष्यवाणी की', c4c: 'वे तत्वों को रंग से समूहित करना चाहते थे', c4d: 'रिक्त स्थान केवल रेडियोधर्मी तत्वों के लिए थे', c4e: 'उन्होंने समान तत्वों को एक ही स्तंभ में रखा और अनुपस्थित तत्वों के लिए जगह छोड़ी; गैलियम और जर्मेनियम मिलने पर वे उनकी भविष्यवाणी से मेल खाए।',
    },
    te: { ...M,
      pg: 'పీరియడ్ {p}, గ్రూపు {g}',
      q1: '{s} పరమాణువు ఎలక్ట్రాన్ విన్యాసం {e}. ఆవర్తన పట్టికలో అది ఎక్కడ ఉంది?', h1: 'కక్ష్యల సంఖ్య = పీరియడ్. బాహ్య ఎలక్ట్రాన్‌లు గ్రూపును ఇస్తాయి (1, 2, తర్వాత 3 నుండి 8 బాహ్య ఎలక్ట్రాన్‌లకు 13–18).',
      s1a: '{n} నిండిన కక్ష్యలు → పీరియడ్ {p}', s1b: '{o} బాహ్య ఎలక్ట్రాన్(లు) → గ్రూపు {g}',
      q2: '{s} గ్రూపు {g} లో ఉంది. దాని పరమాణువు బాహ్య కక్ష్యలో ఎన్ని ఎలక్ట్రాన్‌లు ఉన్నాయి?', h2: 'గ్రూపులు 1, 2: గ్రూపు సంఖ్య. గ్రూపులు 13–17: గ్రూపు సంఖ్య మైనస్ 10.', s2a: 'గ్రూపు {g}: {o} బాహ్య ఎలక్ట్రాన్(లు)', s2b: 'గ్రూపు {g}: {g} − 10 = {o} బాహ్య ఎలక్ట్రాన్‌లు',
      q3: 'ఏ పరమాణువు పెద్దది: {A} లేదా {B}?', h3: 'పీరియడ్‌లో ముందుకు పరమాణువులు చిన్నవవుతాయి; గ్రూపులో కిందికి పెద్దవవుతాయి.', s3p: 'ఒకే పీరియడ్: కుడివైపు ఎక్కువ ప్రోటాన్‌లు అవే కక్ష్యలను ఎక్కువగా లాగుతాయి, కాబట్టి ఎడమవైపు ఉన్న {x} పెద్దది.', s3g: 'ఒకే గ్రూపు: {x} కిందికి ఉంది, ఎక్కువ కక్ష్యలు ఉన్నాయి, కాబట్టి పెద్దది.',
      q4: 'ఏది ఎక్కువ ప్రథమ అయనీకరణ శక్తి కలిగి ఉంది: {A} లేదా {B}?', h4: 'అయనీకరణ శక్తి పీరియడ్‌లో ముందుకు పెరుగుతుంది, గ్రూపులో కిందికి తగ్గుతుంది.', s4p: 'ఒకే పీరియడ్: {x} కుడివైపు ఉంది, ఎక్కువ ప్రోటాన్‌లు చిన్న పరమాణువు ఎలక్ట్రాన్‌లను పట్టుకుంటాయి, కాబట్టి దాని అయనీకరణ శక్తి ఎక్కువ.', s4g: 'ఒకే గ్రూపు: {x} పైన ఉంది; దాని బాహ్య ఎలక్ట్రాన్ కేంద్రకానికి దగ్గరగా ఉంది, కాబట్టి తీయడం కష్టం.',
      q5: 'ఏది ఎక్కువ చర్యాశీలం: {A} లేదా {B}?', h5: 'గ్రూపు 1 లోహాలు కిందికి వెళ్లేకొద్దీ ఎక్కువ చర్యాశీలం; గ్రూపు 17 హాలోజన్‌లు కిందికి వెళ్లేకొద్దీ తక్కువ.',
      s5m: 'గ్రూపు 1: పెద్ద పరమాణువులు బాహ్య ఎలక్ట్రాన్‌ను సులువుగా కోల్పోతాయి, కాబట్టి {x} (కింద ఉన్నది) ఎక్కువ చర్యాశీలం.', s5h: 'గ్రూపు 17: చిన్న పరమాణువులు అదనపు ఎలక్ట్రాన్‌ను బలంగా ఆకర్షిస్తాయి, కాబట్టి {x} (పైన ఉన్నది) ఎక్కువ చర్యాశీలం.',
      q6: '{s} పరమాణువు ఎలక్ట్రాన్ విన్యాసం {e}. దాని సాధారణ అయాన్‌కు ఎంత ఆవేశం ఉంటుంది?', h6: 'బాహ్య కక్ష్య నిండేలా పరమాణువులు అతి తక్కువ ఎలక్ట్రాన్‌లను కోల్పోతాయి లేదా పొందుతాయి.', s6p: '{n} బాహ్య ఎలక్ట్రాన్(లు) కోల్పోతే నిండిన కక్ష్య మిగులుతుంది: అయాన్ ఆవేశం {q}', s6n: '{n} ఎలక్ట్రాన్(లు) పొందితే బాహ్య కక్ష్య నిండుతుంది: అయాన్ ఆవేశం {q}',
      q7: '{A} గ్రూపు {ga} లో, {B} గ్రూపు {gb} లో ఉన్నాయి. అవి ఏర్పరిచే సమ్మేళనం ఫార్ములా ఏమిటి?', h7: 'ప్రతి అయాన్ ఆవేశం కనుగొని, మొత్తం సున్నా అయ్యేలా ఆవేశాలను సమతుల్యం చేయండి.', s7a: 'అయాన్‌లు: {A} {qa}, {B} {qb}', s7b: 'ఆవేశాలను సమతుల్యం చేయండి: {f}',
      c1q: 'ఒకే గ్రూపులోని మూలకాలు ఒకేలా ఎందుకు చర్య జరుపుతాయి?', c1a: 'వాటికి కక్ష్యల సంఖ్య సమానం', c1b: 'వాటి పరమాణు ద్రవ్యరాశి సమానం', c1c: 'వాటికి బాహ్య ఎలక్ట్రాన్‌ల సంఖ్య సమానం', c1d: 'అవి ఒకే సమయంలో కనుగొనబడ్డాయి', c1e: 'చర్యలలో బాహ్య ఎలక్ట్రాన్‌లు పాల్గొంటాయి. గ్రూపులో వాటి సంఖ్య సమానం, కాబట్టి మూలకాలు ఒకేలా ప్రవర్తిస్తాయి.',
      c2q: 'పీరియడ్ 3 లో సోడియం నుండి క్లోరిన్ వరకు ఎలక్ట్రాన్‌లు ఎక్కువైనా పరమాణువులు చిన్నవవుతాయి. ఎందుకు?', c2a: 'ఎక్కువ ప్రోటాన్‌లు అదే సంఖ్య కక్ష్యలలోని ఎలక్ట్రాన్‌లను దగ్గరకు లాగుతాయి', c2b: 'ఎలక్ట్రాన్‌లు కుంచించుకుపోతాయి', c2c: 'కొన్ని కక్ష్యలు తొలగుతాయి', c2d: 'న్యూట్రాన్‌లు ఎలక్ట్రాన్‌లను లోపలికి నెడతాయి', c2e: 'ప్రతి అడుగులో అదే బాహ్య కక్ష్యకు ఒక ప్రోటాన్, ఒక ఎలక్ట్రాన్ చేరుతాయి; పెరిగిన కేంద్రక ఆవేశం మొత్తం మేఘాన్ని లోపలికి లాగుతుంది.',
      c3q: 'జడ వాయువులు (గ్రూపు 18) ఎందుకు అంత తక్కువ చర్యాశీలం?', c3a: 'అవి వాయువులు కాబట్టి', c3b: 'వాటికి ఎలక్ట్రాన్‌లు లేవు', c3c: 'అవి చాలా బరువైనవి', c3d: 'వాటి బాహ్య కక్ష్యలు నిండి ఉన్నాయి, కాబట్టి ఎలక్ట్రాన్‌లను పొందడం, కోల్పోవడం లేదా పంచుకోవడం అవసరం లేదు', c3e: 'నిండిన బాహ్య కక్ష్య చాలా స్థిరమైనది, కాబట్టి ఈ పరమాణువులకు చర్య జరిపే ధోరణి దాదాపు లేదు.',
      c4q: 'మెండలీవ్ తన పట్టికలో ఖాళీలు వదిలాడు. ఇది ఎందుకు మంచి ఆలోచన?', c4a: 'అతనికి స్థలం సరిపోలేదు', c4b: 'ఇంకా కనుగొనని మూలకాలను, వాటి ధర్మాలను అతను ఊహించాడు', c4c: 'మూలకాలను రంగు ప్రకారం సమూహపరచాలనుకున్నాడు', c4d: 'ఖాళీలు రేడియోధార్మిక మూలకాలకు మాత్రమే', c4e: 'సారూప్య మూలకాలను ఒకే నిలువు వరుసలో ఉంచి, లేని వాటికి ఖాళీలు వదిలాడు; గాలియం, జెర్మేనియం దొరికినప్పుడు అవి అతని ఊహలకు సరిపోయాయి.',
    },
    ta: { ...M,
      pg: 'தொடர் {p}, தொகுதி {g}',
      q1: '{s} அணுவின் எலக்ட்ரான் அமைப்பு {e}. தனிம வரிசை அட்டவணையில் அது எங்கே உள்ளது?', h1: 'கூடுகளின் எண்ணிக்கை = தொடர். வெளி எலக்ட்ரான்கள் தொகுதியைத் தருகின்றன (1, 2, பிறகு 3 முதல் 8 வெளி எலக்ட்ரான்களுக்கு 13–18).',
      s1a: '{n} நிரம்பிய கூடுகள் → தொடர் {p}', s1b: '{o} வெளி எலக்ட்ரான்(கள்) → தொகுதி {g}',
      q2: '{s} தொகுதி {g} இல் உள்ளது. அதன் அணுவின் வெளிக்கூட்டில் எத்தனை எலக்ட்ரான்கள் உள்ளன?', h2: 'தொகுதி 1, 2: தொகுதி எண். தொகுதி 13–17: தொகுதி எண் கழித்தல் 10.', s2a: 'தொகுதி {g}: {o} வெளி எலக்ட்ரான்(கள்)', s2b: 'தொகுதி {g}: {g} − 10 = {o} வெளி எலக்ட்ரான்கள்',
      q3: 'எந்த அணு பெரியது: {A} அல்லது {B}?', h3: 'தொடரில் முன்னேறும்போது அணுக்கள் சிறியதாகின்றன; தொகுதியில் கீழே செல்லும்போது பெரியதாகின்றன.', s3p: 'ஒரே தொடர்: வலப்புறம் அதிகப் புரோட்டான்கள் அதே கூடுகளை அதிகம் இழுக்கின்றன, எனவே இடப்புறம் உள்ள {x} பெரியது.', s3g: 'ஒரே தொகுதி: {x} கீழே உள்ளது, அதிகக் கூடுகள், எனவே பெரியது.',
      q4: 'எதற்கு முதல் அயனியாக்கும் ஆற்றல் அதிகம்: {A} அல்லது {B}?', h4: 'அயனியாக்கும் ஆற்றல் தொடரில் முன்னேறும்போது கூடுகிறது, தொகுதியில் கீழே குறைகிறது.', s4p: 'ஒரே தொடர்: {x} வலப்புறம் உள்ளது, அதிகப் புரோட்டான்கள் சிறிய அணுவின் எலக்ட்ரான்களைப் பிடிக்கின்றன, எனவே அதன் அயனியாக்கும் ஆற்றல் அதிகம்.', s4g: 'ஒரே தொகுதி: {x} மேலே உள்ளது; அதன் வெளி எலக்ட்ரான் உட்கருவுக்கு அருகில், எனவே நீக்குவது கடினம்.',
      q5: 'எது அதிக வினைதிறன் கொண்டது: {A} அல்லது {B}?', h5: 'தொகுதி 1 உலோகங்கள் கீழே செல்லச் செல்ல அதிக வினைதிறன்; தொகுதி 17 ஹாலஜன்கள் கீழே செல்லச் செல்லக் குறைந்த வினைதிறன்.',
      s5m: 'தொகுதி 1: பெரிய அணுக்கள் வெளி எலக்ட்ரானை எளிதில் இழக்கின்றன, எனவே {x} (கீழே உள்ளது) அதிக வினைதிறன் கொண்டது.', s5h: 'தொகுதி 17: சிறிய அணுக்கள் கூடுதல் எலக்ட்ரானை வலுவாக ஈர்க்கின்றன, எனவே {x} (மேலே உள்ளது) அதிக வினைதிறன் கொண்டது.',
      q6: '{s} அணுவின் எலக்ட்ரான் அமைப்பு {e}. அதன் வழக்கமான அயனியின் மின்சுமை என்ன?', h6: 'வெளிக்கூடு நிரம்ப அணுக்கள் மிகக் குறைந்த எண்ணிக்கை எலக்ட்ரான்களை இழக்கின்றன அல்லது பெறுகின்றன.', s6p: '{n} வெளி எலக்ட்ரான்(களை) இழந்தால் நிரம்பிய கூடு மீதமிருக்கும்: அயனி மின்சுமை {q}', s6n: '{n} எலக்ட்ரான்(களை) பெற்றால் வெளிக்கூடு நிரம்பும்: அயனி மின்சுமை {q}',
      q7: '{A} தொகுதி {ga} இலும் {B} தொகுதி {gb} இலும் உள்ளன. அவை உருவாக்கும் சேர்மத்தின் வாய்பாடு என்ன?', h7: 'ஒவ்வொரு அயனியின் மின்சுமையைக் கண்டு, மொத்தம் சுழியாகும்படி மின்சுமைகளைச் சமன்செய்யுங்கள்.', s7a: 'அயனிகள்: {A} {qa}, {B} {qb}', s7b: 'மின்சுமைகளைச் சமன்செய்க: {f}',
      c1q: 'ஒரே தொகுதித் தனிமங்கள் ஏன் ஒத்த முறையில் வினைபுரிகின்றன?', c1a: 'அவற்றின் கூடுகளின் எண்ணிக்கை சமம்', c1b: 'அவற்றின் அணு நிறை சமம்', c1c: 'அவற்றின் வெளி எலக்ட்ரான்களின் எண்ணிக்கை சமம்', c1d: 'அவை ஒரே நேரத்தில் கண்டுபிடிக்கப்பட்டன', c1e: 'வினைகளில் வெளி எலக்ட்ரான்கள் பங்கேற்கின்றன. ஒரு தொகுதியில் அவற்றின் எண்ணிக்கை சமம், எனவே தனிமங்கள் ஒத்து நடக்கின்றன.',
      c2q: 'தொடர் 3 இல் சோடியம் முதல் குளோரின் வரை எலக்ட்ரான்கள் அதிகமானாலும் அணுக்கள் சிறியதாகின்றன. ஏன்?', c2a: 'அதிகப் புரோட்டான்கள், அதே எண்ணிக்கைக் கூடுகளில் உள்ள எலக்ட்ரான்களை அருகே இழுக்கின்றன', c2b: 'எலக்ட்ரான்கள் சுருங்குகின்றன', c2c: 'சில கூடுகள் நீக்கப்படுகின்றன', c2d: 'நியூட்ரான்கள் எலக்ட்ரான்களை உள்ளே தள்ளுகின்றன', c2e: 'ஒவ்வொரு படியிலும் அதே வெளிக்கூட்டில் ஒரு புரோட்டானும் ஓர் எலக்ட்ரானும் சேர்கின்றன; கூடிய அணுக்கரு மின்சுமை முழு மேகத்தையும் உள்ளே இழுக்கிறது.',
      c3q: 'மந்த வாயுக்கள் (தொகுதி 18) ஏன் இவ்வளவு குறைந்த வினைதிறன் கொண்டவை?', c3a: 'அவை வாயுக்கள் என்பதால்', c3b: 'அவற்றுக்கு எலக்ட்ரான்கள் இல்லை', c3c: 'அவை மிகக் கனமானவை', c3d: 'அவற்றின் வெளிக்கூடுகள் நிரம்பியுள்ளன, எனவே எலக்ட்ரான்களைப் பெறவோ இழக்கவோ பகிரவோ தேவையில்லை', c3e: 'நிரம்பிய வெளிக்கூடு மிக நிலையானது, எனவே இந்த அணுக்களுக்கு வினைபுரியும் போக்கு ஏறத்தாழ இல்லை.',
      c4q: 'மெண்டலீஃப் தன் அட்டவணையில் இடைவெளிகளை விட்டார். இது ஏன் நல்ல யோசனை?', c4a: 'அவருக்கு இடம் போதவில்லை', c4b: 'இன்னும் கண்டுபிடிக்கப்படாத தனிமங்களையும் அவற்றின் பண்புகளையும் அவர் முன்கணித்தார்', c4c: 'தனிமங்களை நிறப்படி தொகுக்க விரும்பினார்', c4d: 'இடைவெளிகள் கதிரியக்கத் தனிமங்களுக்கு மட்டுமே', c4e: 'ஒத்த தனிமங்களை ஒரே நெடுவரிசையில் வைத்து, இல்லாதவற்றுக்கு இடைவெளி விட்டார்; காலியம், ஜெர்மானியம் கண்டுபிடிக்கப்பட்டபோது அவை அவரது முன்கணிப்புகளுடன் பொருந்தின.',
    },
    kn: { ...M,
      pg: 'ಆವರ್ತ {p}, ಗುಂಪು {g}',
      q1: '{s} ಪರಮಾಣುವಿನ ಎಲೆಕ್ಟ್ರಾನ್ ವಿನ್ಯಾಸ {e}. ಆವರ್ತ ಕೋಷ್ಟಕದಲ್ಲಿ ಅದು ಎಲ್ಲಿದೆ?', h1: 'ಕವಚಗಳ ಸಂಖ್ಯೆ = ಆವರ್ತ. ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಗುಂಪನ್ನು ಕೊಡುತ್ತವೆ (1, 2, ನಂತರ 3 ರಿಂದ 8 ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಗೆ 13–18).',
      s1a: '{n} ತುಂಬಿದ ಕವಚಗಳು → ಆವರ್ತ {p}', s1b: '{o} ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್ → ಗುಂಪು {g}',
      q2: '{s} ಗುಂಪು {g} ಯಲ್ಲಿದೆ. ಅದರ ಪರಮಾಣುವಿನ ಹೊರ ಕವಚದಲ್ಲಿ ಎಷ್ಟು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ?', h2: 'ಗುಂಪು 1 ಮತ್ತು 2: ಗುಂಪಿನ ಸಂಖ್ಯೆ. ಗುಂಪು 13–17: ಗುಂಪಿನ ಸಂಖ್ಯೆ ಕಳೆ 10.', s2a: 'ಗುಂಪು {g}: {o} ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್', s2b: 'ಗುಂಪು {g}: {g} − 10 = {o} ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು',
      q3: 'ಯಾವ ಪರಮಾಣು ದೊಡ್ಡದು: {A} ಅಥವಾ {B}?', h3: 'ಆವರ್ತದಲ್ಲಿ ಮುಂದೆ ಪರಮಾಣುಗಳು ಚಿಕ್ಕದಾಗುತ್ತವೆ; ಗುಂಪಿನಲ್ಲಿ ಕೆಳಗೆ ದೊಡ್ಡದಾಗುತ್ತವೆ.', s3p: 'ಒಂದೇ ಆವರ್ತ: ಬಲಕ್ಕೆ ಹೆಚ್ಚು ಪ್ರೋಟಾನ್‌ಗಳು ಅದೇ ಕವಚಗಳನ್ನು ಹೆಚ್ಚು ಎಳೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಎಡಕ್ಕಿರುವ {x} ದೊಡ್ಡದು.', s3g: 'ಒಂದೇ ಗುಂಪು: {x} ಕೆಳಗಿದೆ, ಹೆಚ್ಚು ಕವಚಗಳಿವೆ, ಆದ್ದರಿಂದ ದೊಡ್ಡದು.',
      q4: 'ಯಾವುದರ ಪ್ರಥಮ ಅಯಾನೀಕರಣ ಶಕ್ತಿ ಹೆಚ್ಚು: {A} ಅಥವಾ {B}?', h4: 'ಅಯಾನೀಕರಣ ಶಕ್ತಿ ಆವರ್ತದಲ್ಲಿ ಮುಂದೆ ಹೆಚ್ಚುತ್ತದೆ, ಗುಂಪಿನಲ್ಲಿ ಕೆಳಗೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ.', s4p: 'ಒಂದೇ ಆವರ್ತ: {x} ಬಲಕ್ಕಿದೆ, ಹೆಚ್ಚು ಪ್ರೋಟಾನ್‌ಗಳು ಚಿಕ್ಕ ಪರಮಾಣುವಿನ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಹಿಡಿಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಅದರ ಅಯಾನೀಕರಣ ಶಕ್ತಿ ಹೆಚ್ಚು.', s4g: 'ಒಂದೇ ಗುಂಪು: {x} ಮೇಲಿದೆ; ಅದರ ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್ ನ್ಯೂಕ್ಲಿಯಸ್‌ಗೆ ಹತ್ತಿರ, ಆದ್ದರಿಂದ ತೆಗೆಯುವುದು ಕಷ್ಟ.',
      q5: 'ಯಾವುದು ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ: {A} ಅಥವಾ {B}?', h5: 'ಗುಂಪು 1 ರ ಲೋಹಗಳು ಕೆಳಗೆ ಹೋದಂತೆ ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ; ಗುಂಪು 17 ರ ಹ್ಯಾಲೋಜನ್‌ಗಳು ಕೆಳಗೆ ಹೋದಂತೆ ಕಡಿಮೆ.',
      s5m: 'ಗುಂಪು 1: ದೊಡ್ಡ ಪರಮಾಣುಗಳು ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್ ಅನ್ನು ಸುಲಭವಾಗಿ ಕಳೆದುಕೊಳ್ಳುತ್ತವೆ, ಆದ್ದರಿಂದ {x} (ಕೆಳಗಿರುವುದು) ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ.', s5h: 'ಗುಂಪು 17: ಚಿಕ್ಕ ಪರಮಾಣುಗಳು ಹೆಚ್ಚುವರಿ ಎಲೆಕ್ಟ್ರಾನ್ ಅನ್ನು ಬಲವಾಗಿ ಆಕರ್ಷಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ {x} (ಮೇಲಿರುವುದು) ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ.',
      q6: '{s} ಪರಮಾಣುವಿನ ಎಲೆಕ್ಟ್ರಾನ್ ವಿನ್ಯಾಸ {e}. ಅದರ ಸಾಮಾನ್ಯ ಅಯಾನಿನ ಆವೇಶ ಎಷ್ಟು?', h6: 'ಹೊರ ಕವಚ ತುಂಬುವಂತೆ ಪರಮಾಣುಗಳು ಅತಿ ಕಡಿಮೆ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಕಳೆದುಕೊಳ್ಳುತ್ತವೆ ಅಥವಾ ಪಡೆಯುತ್ತವೆ.', s6p: '{n} ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್ ಕಳೆದುಕೊಂಡರೆ ತುಂಬಿದ ಕವಚ ಉಳಿಯುತ್ತದೆ: ಅಯಾನು ಆವೇಶ {q}', s6n: '{n} ಎಲೆಕ್ಟ್ರಾನ್ ಪಡೆದರೆ ಹೊರ ಕವಚ ತುಂಬುತ್ತದೆ: ಅಯಾನು ಆವೇಶ {q}',
      q7: '{A} ಗುಂಪು {ga} ಯಲ್ಲಿ ಮತ್ತು {B} ಗುಂಪು {gb} ಯಲ್ಲಿದೆ. ಅವು ಉಂಟುಮಾಡುವ ಸಂಯುಕ್ತದ ಸೂತ್ರ ಯಾವುದು?', h7: 'ಪ್ರತಿ ಅಯಾನಿನ ಆವೇಶ ಕಂಡು, ಒಟ್ಟು ಸೊನ್ನೆ ಆಗುವಂತೆ ಆವೇಶಗಳನ್ನು ಸಮತೋಲನಗೊಳಿಸಿ.', s7a: 'ಅಯಾನುಗಳು: {A} {qa}, {B} {qb}', s7b: 'ಆವೇಶಗಳನ್ನು ಸಮತೋಲನಗೊಳಿಸಿ: {f}',
      c1q: 'ಒಂದೇ ಗುಂಪಿನ ಧಾತುಗಳು ಒಂದೇ ರೀತಿ ಕ್ರಿಯೆ ನಡೆಸುವುದೇಕೆ?', c1a: 'ಅವುಗಳ ಕವಚಗಳ ಸಂಖ್ಯೆ ಸಮ', c1b: 'ಅವುಗಳ ಪರಮಾಣು ರಾಶಿ ಸಮ', c1c: 'ಅವುಗಳ ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಸಂಖ್ಯೆ ಸಮ', c1d: 'ಅವು ಒಂದೇ ಸಮಯದಲ್ಲಿ ಪತ್ತೆಯಾದವು', c1e: 'ಕ್ರಿಯೆಗಳಲ್ಲಿ ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಭಾಗವಹಿಸುತ್ತವೆ. ಗುಂಪಿನಲ್ಲಿ ಅವುಗಳ ಸಂಖ್ಯೆ ಸಮ, ಆದ್ದರಿಂದ ಧಾತುಗಳು ಒಂದೇ ರೀತಿ ವರ್ತಿಸುತ್ತವೆ.',
      c2q: 'ಆವರ್ತ 3 ರಲ್ಲಿ ಸೋಡಿಯಂನಿಂದ ಕ್ಲೋರಿನ್‌ವರೆಗೆ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಹೆಚ್ಚಿದರೂ ಪರಮಾಣುಗಳು ಚಿಕ್ಕದಾಗುತ್ತವೆ. ಏಕೆ?', c2a: 'ಹೆಚ್ಚು ಪ್ರೋಟಾನ್‌ಗಳು, ಅದೇ ಸಂಖ್ಯೆಯ ಕವಚಗಳಲ್ಲಿರುವ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಹತ್ತಿರ ಎಳೆಯುತ್ತವೆ', c2b: 'ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಕುಗ್ಗುತ್ತವೆ', c2c: 'ಕೆಲವು ಕವಚಗಳು ತೆಗೆದುಹೋಗುತ್ತವೆ', c2d: 'ನ್ಯೂಟ್ರಾನ್‌ಗಳು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಒಳಗೆ ತಳ್ಳುತ್ತವೆ', c2e: 'ಪ್ರತಿ ಹೆಜ್ಜೆಯಲ್ಲಿ ಅದೇ ಹೊರ ಕವಚಕ್ಕೆ ಒಂದು ಪ್ರೋಟಾನ್ ಮತ್ತು ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ ಸೇರುತ್ತವೆ; ಹೆಚ್ಚಿದ ನ್ಯೂಕ್ಲಿಯರ್ ಆವೇಶ ಇಡೀ ಮೋಡವನ್ನು ಒಳಗೆಳೆಯುತ್ತದೆ.',
      c3q: 'ಜಡ ಅನಿಲಗಳು (ಗುಂಪು 18) ಏಕೆ ಇಷ್ಟು ಕಡಿಮೆ ಕ್ರಿಯಾಶೀಲ?', c3a: 'ಅವು ಅನಿಲಗಳಾದ್ದರಿಂದ', c3b: 'ಅವುಗಳಿಗೆ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಲ್ಲ', c3c: 'ಅವು ತುಂಬಾ ಭಾರ', c3d: 'ಅವುಗಳ ಹೊರ ಕವಚಗಳು ತುಂಬಿವೆ, ಆದ್ದರಿಂದ ಎಲೆಕ್ಟ್ರಾನ್ ಪಡೆಯುವ, ಕಳೆದುಕೊಳ್ಳುವ ಅಥವಾ ಹಂಚಿಕೊಳ್ಳುವ ಅಗತ್ಯವಿಲ್ಲ', c3e: 'ತುಂಬಿದ ಹೊರ ಕವಚ ಬಹಳ ಸ್ಥಿರ, ಆದ್ದರಿಂದ ಈ ಪರಮಾಣುಗಳಿಗೆ ಕ್ರಿಯೆ ನಡೆಸುವ ಪ್ರವೃತ್ತಿ ಬಹುತೇಕ ಇಲ್ಲ.',
      c4q: 'ಮೆಂಡಲೀವ್ ತನ್ನ ಕೋಷ್ಟಕದಲ್ಲಿ ಖಾಲಿ ಜಾಗಗಳನ್ನು ಬಿಟ್ಟರು. ಇದು ಏಕೆ ಒಳ್ಳೆಯ ಯೋಚನೆ?', c4a: 'ಅವರಿಗೆ ಜಾಗ ಸಾಲಲಿಲ್ಲ', c4b: 'ಇನ್ನೂ ಪತ್ತೆಯಾಗದ ಧಾತುಗಳನ್ನು ಮತ್ತು ಅವುಗಳ ಗುಣಗಳನ್ನು ಅವರು ಮುನ್ಸೂಚಿಸಿದರು', c4c: 'ಧಾತುಗಳನ್ನು ಬಣ್ಣದ ಪ್ರಕಾರ ಗುಂಪು ಮಾಡಲು ಬಯಸಿದರು', c4d: 'ಖಾಲಿ ಜಾಗಗಳು ವಿಕಿರಣಶೀಲ ಧಾತುಗಳಿಗೆ ಮಾತ್ರ', c4e: 'ಸಮಾನ ಧಾತುಗಳನ್ನು ಒಂದೇ ಕಂಬಸಾಲಿನಲ್ಲಿಟ್ಟು, ಇಲ್ಲದವುಗಳಿಗೆ ಜಾಗ ಬಿಟ್ಟರು; ಗ್ಯಾಲಿಯಂ ಮತ್ತು ಜರ್ಮೇನಿಯಂ ಸಿಕ್ಕಾಗ ಅವು ಅವರ ಮುನ್ಸೂಚನೆಗಳಿಗೆ ಹೊಂದಿದವು.',
    },
  },
};
})();
