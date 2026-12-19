// Practice bank: exponents and scientific notation (powers, index laws, zero/negative/fractional powers, standard form, products, doubling growth).
// Format: /home/claude/t/bank/BANK-FORMAT.md
(function(){
const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
const sup = n => String(n).split('').map(c => SUP[c]).join('');
const pw = (b, n) => (String(b).includes('/') || b < 0 ? '(' + b + ')' : String(b)) + sup(n);
const r6 = x => +x.toFixed(6), mstr = m => String(r6(m));
const sci = (m, n) => mstr(m) + ' × 10' + sup(n);
// a number with 3 significant figures given as mantissa digits and power: plain decimal text without grouping
const plain = (m, n) => { const s = (m * Math.pow(10, n)); return n >= 0 ? String(Math.round(s)) : s.toFixed(-n + 2).replace(/0+$/, ''); };
const M = {
  s0: '{e} = {x}',
  s1: '{rule}: {e} = {b}{k}',
  s2: '{e} = {x}',
  s3a: '{N} = {m} × 10{n}', s3b: '1 ≤ {m} < 10',
  s4a: '{b}^(1/{q}) = {r}', s4b: '{r}{pp} = {x}',
  s5a: '({a} × {b}) × 10{s} = {ab} × 10{s}', s5b: '= {res}',
  s6a: '{h} h = {T} min, {T} ÷ {m} = {k}', s6b: '{s} × 2{kk} = {s} × {p} = {x}',
};
TB_BANK.exponents = {
  g: [
    { lv: 1, f(R) { const b = R.pick([2, 3, 4, 5, 6, 10]), n = b === 10 ? R.int(2, 6) : b > 4 ? R.int(2, 3) : R.int(2, 5), x = Math.pow(b, n);
      return { q: ['q0', { e: pw(b, n) }], a: x, h: ['h0'], st: [['s0', { e: Array(n).fill(b).join(' × '), x }]] }; } },
    { lv: 1, f(R) { const b = R.pick([2, 3, 5, 7, 10]), t = R.pick(['m', 'd', 'p']), p = R.int(2, 9), q = R.int(2, t === 'd' ? p - 1 > 2 ? p - 1 : 2 : 6), k = t === 'm' ? p + q : t === 'd' ? p - q : p * q,
        e = t === 'm' ? pw(b, p) + ' × ' + pw(b, q) : t === 'd' ? pw(b, p) + ' ÷ ' + pw(b, q) : '(' + pw(b, p) + ')' + sup(q);
      return { q: ['q1', { e, b }], a: k, h: ['h1'], st: [['s1', { rule: ['r.' + t], e, b, k: sup(k) }]] }; } },
    { lv: 2, f(R) { const c = R.pick([['2', -1, 0.5], ['2', -2, 0.25], ['2', -3, 0.125], ['4', -1, 0.25], ['5', -1, 0.2], ['5', -2, 0.04], ['10', -2, 0.01], ['10', -3, 0.001], ['7', 0, 1], ['1/2', -2, 4], ['1/3', -2, 9], ['2/3', -2, 2.25]]), [b, n, x] = c;
      return { q: ['q2', { e: pw(b, n) }], a: x, atol: 1e-6, h: ['h2'], st: [[n === 0 ? 's2z' : 's2n', { e: pw(b, n), b, n: -n }], ['s2', { e: pw(b, n), x }]] }; } },
    { lv: 2, f(R) { const m = R.pick([1.2, 2.5, 3.45, 4.07, 5.6, 6.02, 7.3, 8.15, 9.1]), n = R.pick([-5, -4, -3, 3, 4, 5, 6, 7]), N = plain(m, n);
      const ans = sci(m, n), cand = [sci(m * 10, n - 1), sci(m, n - 1), sci(m, n + 1), sci(m / 10, n + 1), sci(m, -n)].filter((x, i, s) => x !== ans && s.indexOf(x) === i), o = R.shuffle([ans, ...R.shuffle(cand).slice(0, 3)]);
      return { q: ['q3', { N }], o, a: o.indexOf(ans), h: ['h3'], st: [['s3a', { N, m: mstr(m), n: sup(n) }], ['s3b', { m: mstr(m) }]] }; } },
    { lv: 2, f(R) { const [b, r, q] = R.pick([[8, 2, 3], [27, 3, 3], [16, 2, 4], [32, 2, 5], [25, 5, 2], [9, 3, 2], [64, 4, 3], [81, 3, 4], [4, 2, 2]]), p = R.pick([2, 3].filter(v => v !== q)), x = Math.pow(r, p);
      return { q: ['q4', { b, p, q }], a: x, h: [['h4', { p, q }]], st: [['s4a', { b, q, r }], ['s4b', { r, pp: sup(p), x }]] }; } },
    { lv: 3, f(R) { const a = R.pick([2, 3, 4, 1.5, 2.5, 5]), b = R.pick([2, 3, 4, 6, 8]), p = R.int(-4, 8), q = R.int(-3, 6), ab = r6(a * b), s = p + q, big = ab >= 10, m = big ? r6(ab / 10) : ab, n = big ? s + 1 : s;
      const ans = sci(m, n), cand = [sci(ab, s), sci(m, n - 1), sci(m, n + 1), sci(m, p * q), sci(r6(a + b), s)].filter((x, i, arr) => x !== ans && arr.indexOf(x) === i), o = R.shuffle([ans, ...R.shuffle(cand).slice(0, 3)]);
      return { q: ['q5', { x: sci(a, p), y: sci(b, q) }], o, a: o.indexOf(ans), h: ['h5'], st: [['s5a', { a, b, s: sup(s), ab }], ['s5b', { res: ans }]] }; } },
    { lv: 3, f(R) { const m = R.pick([10, 15, 20, 30]), h = R.pick([1, 2, 3]), T = 60 * h, k = T / m; if (k > 12) return this.f(R); const s = R.pick([1, 3, 5, 10, 50]), p = Math.pow(2, k), x = s * p;
      return { q: ['q6', { m, s, h }], a: x, h: ['h6'], st: [['s6a', { h, T, m, k }], ['s6b', { s, kk: sup(k), p, x }]] }; } },
  ],
  c: [
    { q: 'c1q', o: ['c1a', 'c1b', 'c1c', 'c1d'], a: 2, e: 'c1e' },
    { q: 'c2q', o: ['c2a', 'c2b', 'c2c', 'c2d'], a: 0, e: 'c2e' },
    { q: 'c3q', o: ['c3a', 'c3b', 'c3c', 'c3d'], a: 3, e: 'c3e' },
    { q: 'c4q', o: ['c4a', 'c4b', 'c4c', 'c4d'], a: 1, e: 'c4e' },
  ],
  s: {
    en: { ...M,
      q0: 'Evaluate {e}.', h0: 'The power tells you how many times to multiply the base by itself.',
      q1: 'Write {e} as a single power of {b}. What is the exponent?', h1: 'Multiplying: add the exponents. Dividing: subtract them. A power of a power: multiply them.', 'r.m': 'Same base, multiplying: add', 'r.d': 'Same base, dividing: subtract', 'r.p': 'Power of a power: multiply',
      q2: 'Evaluate {e}. (Give a decimal or whole number.)', h2: 'b⁰ = 1, and b⁻ⁿ = 1 ÷ bⁿ (a negative exponent means “one over”).', s2z: 'Any non-zero number to the power 0 is 1.', s2n: 'A negative exponent means one over the positive power: flip {b} and use the power {n}.',
      q3: 'Write {N} in scientific notation.', h3: 'Move the decimal point until the number in front is at least 1 and less than 10; count the moves for the power of 10 (negative for small numbers).',
      q4: 'Evaluate {b}^({p}/{q}) without a calculator.', h4: 'The bottom of the fraction is a root and the top is a power: take the {q}th root first, then raise to the power {p}.',
      q5: 'Work out ({x}) × ({y}). Which answer is in scientific notation?', h5: 'Multiply the front numbers, add the powers of 10, then adjust so the front number is between 1 and 10.',
      q6: 'A bacterium splits into 2 every {m} minutes. Starting with {s} bacteria, how many are there after {h} h?', h6: 'Count how many doubling times fit into the time, then multiply by 2 that many times.',
      c1q: 'What is 2³ × 2⁴?', c1a: '2¹²', c1b: '4⁷', c1c: '2⁷', c1d: '4¹²', c1e: 'Same base, multiplying: keep the base and add the exponents, 3 + 4 = 7. The base does not change.',
      c2q: 'What is 5⁰?', c2a: '1', c2b: '0', c2c: '5', c2d: 'It has no value', c2e: '5³ ÷ 5³ = 5⁰, and any number divided by itself is 1, so 5⁰ = 1.',
      c3q: 'Which of these is written correctly in scientific notation?', c3a: '45 × 10³', c3b: '0.45 × 10⁵', c3c: '4.5 × 3³', c3d: '4.5 × 10⁴', c3e: 'Scientific notation is m × 10ⁿ with 1 ≤ m < 10 and a power of 10. Only 4.5 × 10⁴ fits.',
      c4q: 'What does 10⁻³ equal?', c4a: '−1000', c4b: '0.001', c4c: '−30', c4d: '0.003', c4e: 'A negative exponent means one over: 10⁻³ = 1 ÷ 10³ = 0.001. It is small, not negative.',
    },
    es: { ...M,
      q0: 'Calcula {e}.', h0: 'El exponente indica cuántas veces se multiplica la base por sí misma.',
      q1: 'Escribe {e} como una sola potencia de {b}. ¿Cuál es el exponente?', h1: 'Al multiplicar se suman los exponentes; al dividir, se restan; en una potencia de una potencia, se multiplican.', 'r.m': 'Misma base, multiplicando: se suman', 'r.d': 'Misma base, dividiendo: se restan', 'r.p': 'Potencia de una potencia: se multiplican',
      q2: 'Calcula {e}. (Da un decimal o un entero.)', h2: 'b⁰ = 1 y b⁻ⁿ = 1 ÷ bⁿ (un exponente negativo significa “uno partido por”).', s2z: 'Cualquier número distinto de cero elevado a 0 es 1.', s2n: 'Un exponente negativo es uno partido por la potencia positiva: invierte {b} y usa el exponente {n}.',
      q3: 'Escribe {N} en notación científica.', h3: 'Mueve la coma decimal hasta que el número de delante esté entre 1 y 10; cuenta los movimientos para la potencia de 10 (negativa en números pequeños).',
      q4: 'Calcula {b}^({p}/{q}) sin calculadora.', h4: 'El denominador de la fracción es una raíz y el numerador una potencia: saca primero la raíz de índice {q} y luego eleva a {p}.',
      q5: 'Calcula ({x}) × ({y}). ¿Qué respuesta está en notación científica?', h5: 'Multiplica los números de delante, suma los exponentes de 10 y ajusta para que el número de delante esté entre 1 y 10.',
      q6: 'Una bacteria se divide en 2 cada {m} minutos. Si empiezas con {s} bacterias, ¿cuántas hay al cabo de {h} h?', h6: 'Cuenta cuántas veces cabe el tiempo de duplicación y multiplica por 2 ese número de veces.',
      c1q: '¿Cuánto es 2³ × 2⁴?', c1a: '2¹²', c1b: '4⁷', c1c: '2⁷', c1d: '4¹²', c1e: 'Misma base al multiplicar: se mantiene la base y se suman los exponentes, 3 + 4 = 7. La base no cambia.',
      c2q: '¿Cuánto es 5⁰?', c2a: '1', c2b: '0', c2c: '5', c2d: 'No tiene valor', c2e: '5³ ÷ 5³ = 5⁰, y cualquier número dividido entre sí mismo es 1, así que 5⁰ = 1.',
      c3q: '¿Cuál está bien escrito en notación científica?', c3a: '45 × 10³', c3b: '0.45 × 10⁵', c3c: '4.5 × 3³', c3d: '4.5 × 10⁴', c3e: 'La notación científica es m × 10ⁿ con 1 ≤ m < 10 y una potencia de 10. Solo encaja 4.5 × 10⁴.',
      c4q: '¿A qué es igual 10⁻³?', c4a: '−1000', c4b: '0.001', c4c: '−30', c4d: '0.003', c4e: 'Un exponente negativo significa uno partido por: 10⁻³ = 1 ÷ 10³ = 0.001. Es pequeño, no negativo.',
    },
    hi: { ...M,
      q0: '{e} का मान निकालिए।', h0: 'घातांक बताता है कि आधार को स्वयं से कितनी बार गुणा करना है।',
      q1: '{e} को {b} की एक ही घात के रूप में लिखिए। घातांक कितना है?', h1: 'गुणा में घातांक जुड़ते हैं, भाग में घटते हैं, और घात की घात में गुणा होते हैं।', 'r.m': 'समान आधार, गुणा: जोड़िए', 'r.d': 'समान आधार, भाग: घटाइए', 'r.p': 'घात की घात: गुणा कीजिए',
      q2: '{e} का मान निकालिए। (दशमलव या पूर्ण संख्या में।)', h2: 'b⁰ = 1, और b⁻ⁿ = 1 ÷ bⁿ (ऋणात्मक घातांक का अर्थ है “एक बटा”)।', s2z: 'शून्य के अलावा किसी भी संख्या की घात 0 हो तो मान 1 है।', s2n: 'ऋणात्मक घातांक का अर्थ है धनात्मक घात का व्युत्क्रम: {b} को उलटिए और घात {n} लीजिए।',
      q3: '{N} को वैज्ञानिक संकेतन में लिखिए।', h3: 'दशमलव बिंदु को तब तक खिसकाइए जब तक आगे की संख्या 1 या उससे बड़ी और 10 से छोटी न हो जाए; खिसकाने की गिनती 10 की घात है (छोटी संख्याओं के लिए ऋणात्मक)।',
      q4: 'बिना कैलकुलेटर के {b}^({p}/{q}) का मान निकालिए।', h4: 'भिन्न का हर मूल है और अंश घात: पहले {q}वाँ मूल लीजिए, फिर घात {p}।',
      q5: '({x}) × ({y}) निकालिए। कौन-सा उत्तर वैज्ञानिक संकेतन में है?', h5: 'आगे की संख्याएँ गुणा कीजिए, 10 की घातें जोड़िए, फिर आगे की संख्या 1 और 10 के बीच कीजिए।',
      q6: 'एक जीवाणु हर {m} मिनट में 2 में बँट जाता है। {s} जीवाणुओं से शुरू करें तो {h} घंटे बाद कितने होंगे?', h6: 'गिनिए कि समय में दोगुना होने का समय कितनी बार आता है, फिर उतनी बार 2 से गुणा कीजिए।',
      c1q: '2³ × 2⁴ कितना है?', c1a: '2¹²', c1b: '4⁷', c1c: '2⁷', c1d: '4¹²', c1e: 'समान आधार पर गुणा: आधार वही रखिए और घातांक जोड़िए, 3 + 4 = 7। आधार नहीं बदलता।',
      c2q: '5⁰ कितना है?', c2a: '1', c2b: '0', c2c: '5', c2d: 'इसका कोई मान नहीं', c2e: '5³ ÷ 5³ = 5⁰, और किसी संख्या को उसी से भाग देने पर 1 आता है, इसलिए 5⁰ = 1।',
      c3q: 'इनमें से कौन-सा वैज्ञानिक संकेतन में सही लिखा है?', c3a: '45 × 10³', c3b: '0.45 × 10⁵', c3c: '4.5 × 3³', c3d: '4.5 × 10⁴', c3e: 'वैज्ञानिक संकेतन m × 10ⁿ है, जहाँ 1 ≤ m < 10 और 10 की घात हो। केवल 4.5 × 10⁴ सही है।',
      c4q: '10⁻³ किसके बराबर है?', c4a: '−1000', c4b: '0.001', c4c: '−30', c4d: '0.003', c4e: 'ऋणात्मक घातांक का अर्थ है “एक बटा”: 10⁻³ = 1 ÷ 10³ = 0.001। यह छोटी संख्या है, ऋणात्मक नहीं।',
    },
    te: { ...M,
      q0: '{e} విలువ కనుగొనండి.', h0: 'భూమిని దానితోనే ఎన్నిసార్లు గుణించాలో ఘాతాంకం చెబుతుంది.',
      q1: '{e} ను {b} యొక్క ఒకే ఘాతంగా రాయండి. ఘాతాంకం ఎంత?', h1: 'గుణకారంలో ఘాతాంకాలు కలుపుతాం, భాగహారంలో తీసివేస్తాం, ఘాతానికి ఘాతంలో గుణిస్తాం.', 'r.m': 'ఒకే భూమి, గుణకారం: కలపండి', 'r.d': 'ఒకే భూమి, భాగహారం: తీసివేయండి', 'r.p': 'ఘాతానికి ఘాతం: గుణించండి',
      q2: '{e} విలువ కనుగొనండి. (దశాంశం లేదా పూర్ణాంకంలో.)', h2: 'b⁰ = 1, b⁻ⁿ = 1 ÷ bⁿ (రుణ ఘాతాంకం అంటే “ఒకటి బై”).', s2z: 'సున్నా కాని ఏ సంఖ్యకైనా ఘాతం 0 అయితే విలువ 1.', s2n: 'రుణ ఘాతాంకం అంటే ధన ఘాతానికి వ్యుత్క్రమం: {b} ను తిరగేసి ఘాతం {n} వాడండి.',
      q3: '{N} ను శాస్త్రీయ సంకేతంలో రాయండి.', h3: 'ముందు సంఖ్య 1 లేదా అంతకంటే ఎక్కువ, 10 కంటే తక్కువ అయ్యే వరకు దశాంశ బిందువును జరపండి; జరిపిన సార్లే 10 ఘాతం (చిన్న సంఖ్యలకు రుణాత్మకం).',
      q4: 'కాలిక్యులేటర్ లేకుండా {b}^({p}/{q}) విలువ కనుగొనండి.', h4: 'భిన్నంలో హారం మూలం, లవం ఘాతం: ముందు {q}వ మూలం తీసుకుని, తర్వాత ఘాతం {p}.',
      q5: '({x}) × ({y}) కనుగొనండి. ఏ జవాబు శాస్త్రీయ సంకేతంలో ఉంది?', h5: 'ముందు సంఖ్యలను గుణించి, 10 ఘాతాలను కలిపి, ముందు సంఖ్య 1, 10 మధ్య ఉండేలా సవరించండి.',
      q6: 'ఒక బ్యాక్టీరియం ప్రతి {m} నిమిషాలకు 2 గా విభజన చెందుతుంది. {s} బ్యాక్టీరియాతో మొదలుపెడితే {h} గంటల తర్వాత ఎన్ని ఉంటాయి?', h6: 'ఆ సమయంలో రెట్టింపు కాలం ఎన్నిసార్లు పడుతుందో లెక్కించి, అన్నిసార్లు 2 తో గుణించండి.',
      c1q: '2³ × 2⁴ ఎంత?', c1a: '2¹²', c1b: '4⁷', c1c: '2⁷', c1d: '4¹²', c1e: 'ఒకే భూమి గుణకారం: భూమిని అలాగే ఉంచి ఘాతాంకాలను కలపండి, 3 + 4 = 7. భూమి మారదు.',
      c2q: '5⁰ ఎంత?', c2a: '1', c2b: '0', c2c: '5', c2d: 'దానికి విలువ లేదు', c2e: '5³ ÷ 5³ = 5⁰, ఏ సంఖ్యనైనా దానితోనే భాగిస్తే 1, కాబట్టి 5⁰ = 1.',
      c3q: 'వీటిలో ఏది శాస్త్రీయ సంకేతంలో సరిగ్గా రాయబడింది?', c3a: '45 × 10³', c3b: '0.45 × 10⁵', c3c: '4.5 × 3³', c3d: '4.5 × 10⁴', c3e: 'శాస్త్రీయ సంకేతం m × 10ⁿ, 1 ≤ m < 10, 10 యొక్క ఘాతం. 4.5 × 10⁴ మాత్రమే సరిపోతుంది.',
      c4q: '10⁻³ దేనికి సమానం?', c4a: '−1000', c4b: '0.001', c4c: '−30', c4d: '0.003', c4e: 'రుణ ఘాతాంకం అంటే “ఒకటి బై”: 10⁻³ = 1 ÷ 10³ = 0.001. ఇది చిన్న సంఖ్య, రుణ సంఖ్య కాదు.',
    },
    ta: { ...M,
      q0: '{e} இன் மதிப்பைக் காணுங்கள்.', h0: 'அடிமானத்தை அதனாலேயே எத்தனை முறை பெருக்க வேண்டும் என அடுக்கு கூறுகிறது.',
      q1: '{e} ஐ {b} இன் ஒரே அடுக்காக எழுதுங்கள். அடுக்கு எவ்வளவு?', h1: 'பெருக்கலில் அடுக்குகளைக் கூட்டுங்கள், வகுத்தலில் கழியுங்கள், அடுக்கின் அடுக்கில் பெருக்குங்கள்.', 'r.m': 'ஒரே அடிமானம், பெருக்கல்: கூட்டுக', 'r.d': 'ஒரே அடிமானம், வகுத்தல்: கழிக்க', 'r.p': 'அடுக்கின் அடுக்கு: பெருக்குக',
      q2: '{e} இன் மதிப்பைக் காணுங்கள். (தசமம் அல்லது முழு எண்ணாக.)', h2: 'b⁰ = 1, b⁻ⁿ = 1 ÷ bⁿ (குறை அடுக்கு என்றால் “ஒன்றின் மேல்”).', s2z: 'சுழி அல்லாத எந்த எண்ணின் 0 ஆம் அடுக்கும் 1.', s2n: 'குறை அடுக்கு என்றால் நேர் அடுக்கின் தலைகீழ்: {b} ஐத் தலைகீழாக்கி அடுக்கு {n} ஐப் பயன்படுத்துங்கள்.',
      q3: '{N} ஐ அறிவியல் குறியீட்டில் எழுதுங்கள்.', h3: 'முன்னுள்ள எண் 1 அல்லது அதற்கு மேல், 10 க்குக் கீழ் ஆகும் வரை தசமப் புள்ளியை நகர்த்துங்கள்; நகர்த்திய முறைகளே 10 இன் அடுக்கு (சிறிய எண்களுக்குக் குறை).',
      q4: 'கணிப்பான் இல்லாமல் {b}^({p}/{q}) இன் மதிப்பைக் காணுங்கள்.', h4: 'பின்னத்தின் பகுதி மூலம், தொகுதி அடுக்கு: முதலில் {q}-ஆம் மூலம், பிறகு அடுக்கு {p}.',
      q5: '({x}) × ({y}) ஐக் காணுங்கள். எந்த விடை அறிவியல் குறியீட்டில் உள்ளது?', h5: 'முன்னுள்ள எண்களைப் பெருக்கி, 10 இன் அடுக்குகளைக் கூட்டி, முன்னுள்ள எண் 1, 10 க்கு இடையில் வரும்படி சரிசெய்யுங்கள்.',
      q6: 'ஒரு பாக்டீரியம் ஒவ்வொரு {m} நிமிடத்துக்கும் 2 ஆகப் பிரிகிறது. {s} பாக்டீரியாக்களுடன் தொடங்கினால் {h} மணி நேரத்துக்குப் பின் எத்தனை இருக்கும்?', h6: 'அந்த நேரத்தில் இரட்டிப்பு நேரம் எத்தனை முறை வருகிறது என எண்ணி, அத்தனை முறை 2 ஆல் பெருக்குங்கள்.',
      c1q: '2³ × 2⁴ எவ்வளவு?', c1a: '2¹²', c1b: '4⁷', c1c: '2⁷', c1d: '4¹²', c1e: 'ஒரே அடிமானப் பெருக்கல்: அடிமானத்தை அப்படியே வைத்து அடுக்குகளைக் கூட்டுங்கள், 3 + 4 = 7. அடிமானம் மாறாது.',
      c2q: '5⁰ எவ்வளவு?', c2a: '1', c2b: '0', c2c: '5', c2d: 'அதற்கு மதிப்பு இல்லை', c2e: '5³ ÷ 5³ = 5⁰, எந்த எண்ணையும் அதனாலேயே வகுத்தால் 1, எனவே 5⁰ = 1.',
      c3q: 'இவற்றில் எது அறிவியல் குறியீட்டில் சரியாக எழுதப்பட்டுள்ளது?', c3a: '45 × 10³', c3b: '0.45 × 10⁵', c3c: '4.5 × 3³', c3d: '4.5 × 10⁴', c3e: 'அறிவியல் குறியீடு m × 10ⁿ, இங்கு 1 ≤ m < 10, 10 இன் அடுக்கு. 4.5 × 10⁴ மட்டுமே பொருந்தும்.',
      c4q: '10⁻³ எதற்குச் சமம்?', c4a: '−1000', c4b: '0.001', c4c: '−30', c4d: '0.003', c4e: 'குறை அடுக்கு என்றால் “ஒன்றின் மேல்”: 10⁻³ = 1 ÷ 10³ = 0.001. இது சிறிய எண், குறை எண் அல்ல.',
    },
    kn: { ...M,
      q0: '{e} ಯ ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ.', h0: 'ಆಧಾರವನ್ನು ಅದರಿಂದಲೇ ಎಷ್ಟು ಬಾರಿ ಗುಣಿಸಬೇಕು ಎಂದು ಘಾತಾಂಕ ತಿಳಿಸುತ್ತದೆ.',
      q1: '{e} ಅನ್ನು {b} ಯ ಒಂದೇ ಘಾತವಾಗಿ ಬರೆಯಿರಿ. ಘಾತಾಂಕ ಎಷ್ಟು?', h1: 'ಗುಣಿಸುವಾಗ ಘಾತಾಂಕಗಳನ್ನು ಕೂಡಿಸಿ, ಭಾಗಿಸುವಾಗ ಕಳೆಯಿರಿ, ಘಾತದ ಘಾತದಲ್ಲಿ ಗುಣಿಸಿ.', 'r.m': 'ಒಂದೇ ಆಧಾರ, ಗುಣಾಕಾರ: ಕೂಡಿಸಿ', 'r.d': 'ಒಂದೇ ಆಧಾರ, ಭಾಗಾಕಾರ: ಕಳೆಯಿರಿ', 'r.p': 'ಘಾತದ ಘಾತ: ಗುಣಿಸಿ',
      q2: '{e} ಯ ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ. (ದಶಮಾಂಶ ಅಥವಾ ಪೂರ್ಣಾಂಕದಲ್ಲಿ.)', h2: 'b⁰ = 1, ಮತ್ತು b⁻ⁿ = 1 ÷ bⁿ (ಋಣ ಘಾತಾಂಕ ಎಂದರೆ “ಒಂದರ ಮೇಲೆ”).', s2z: 'ಸೊನ್ನೆಯಲ್ಲದ ಯಾವುದೇ ಸಂಖ್ಯೆಯ ಘಾತ 0 ಆದರೆ ಬೆಲೆ 1.', s2n: 'ಋಣ ಘಾತಾಂಕ ಎಂದರೆ ಧನ ಘಾತದ ವ್ಯುತ್ಕ್ರಮ: {b} ಅನ್ನು ತಲೆಕೆಳಗು ಮಾಡಿ ಘಾತ {n} ಬಳಸಿ.',
      q3: '{N} ಅನ್ನು ವೈಜ್ಞಾನಿಕ ಸಂಕೇತದಲ್ಲಿ ಬರೆಯಿರಿ.', h3: 'ಮುಂದಿನ ಸಂಖ್ಯೆ 1 ಅಥವಾ ಹೆಚ್ಚು ಮತ್ತು 10 ಕ್ಕಿಂತ ಕಡಿಮೆ ಆಗುವವರೆಗೆ ದಶಮಾಂಶ ಬಿಂದುವನ್ನು ಸರಿಸಿ; ಸರಿಸಿದ ಬಾರಿಗಳೇ 10 ರ ಘಾತ (ಚಿಕ್ಕ ಸಂಖ್ಯೆಗಳಿಗೆ ಋಣ).',
      q4: 'ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಇಲ್ಲದೆ {b}^({p}/{q}) ಯ ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ.', h4: 'ಭಿನ್ನರಾಶಿಯ ಛೇದ ಮೂಲ, ಅಂಶ ಘಾತ: ಮೊದಲು {q}ನೇ ಮೂಲ ತೆಗೆದು, ನಂತರ ಘಾತ {p}.',
      q5: '({x}) × ({y}) ಕಂಡುಹಿಡಿಯಿರಿ. ಯಾವ ಉತ್ತರ ವೈಜ್ಞಾನಿಕ ಸಂಕೇತದಲ್ಲಿದೆ?', h5: 'ಮುಂದಿನ ಸಂಖ್ಯೆಗಳನ್ನು ಗುಣಿಸಿ, 10 ರ ಘಾತಗಳನ್ನು ಕೂಡಿಸಿ, ನಂತರ ಮುಂದಿನ ಸಂಖ್ಯೆ 1 ಮತ್ತು 10 ರ ನಡುವೆ ಬರುವಂತೆ ಹೊಂದಿಸಿ.',
      q6: 'ಒಂದು ಬ್ಯಾಕ್ಟೀರಿಯಂ ಪ್ರತಿ {m} ನಿಮಿಷಕ್ಕೆ 2 ಆಗಿ ವಿಭಜನೆಯಾಗುತ್ತದೆ. {s} ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳಿಂದ ಆರಂಭಿಸಿದರೆ {h} ಗಂಟೆಗಳ ನಂತರ ಎಷ್ಟು ಇರುತ್ತವೆ?', h6: 'ಆ ಸಮಯದಲ್ಲಿ ದ್ವಿಗುಣಗೊಳ್ಳುವ ಅವಧಿ ಎಷ್ಟು ಬಾರಿ ಬರುತ್ತದೆ ಎಂದು ಎಣಿಸಿ, ಅಷ್ಟು ಬಾರಿ 2 ರಿಂದ ಗುಣಿಸಿ.',
      c1q: '2³ × 2⁴ ಎಷ್ಟು?', c1a: '2¹²', c1b: '4⁷', c1c: '2⁷', c1d: '4¹²', c1e: 'ಒಂದೇ ಆಧಾರದ ಗುಣಾಕಾರ: ಆಧಾರವನ್ನು ಹಾಗೆಯೇ ಇಟ್ಟು ಘಾತಾಂಕಗಳನ್ನು ಕೂಡಿಸಿ, 3 + 4 = 7. ಆಧಾರ ಬದಲಾಗುವುದಿಲ್ಲ.',
      c2q: '5⁰ ಎಷ್ಟು?', c2a: '1', c2b: '0', c2c: '5', c2d: 'ಅದಕ್ಕೆ ಬೆಲೆ ಇಲ್ಲ', c2e: '5³ ÷ 5³ = 5⁰, ಮತ್ತು ಯಾವುದೇ ಸಂಖ್ಯೆಯನ್ನು ಅದರಿಂದಲೇ ಭಾಗಿಸಿದರೆ 1, ಆದ್ದರಿಂದ 5⁰ = 1.',
      c3q: 'ಇವುಗಳಲ್ಲಿ ಯಾವುದು ವೈಜ್ಞಾನಿಕ ಸಂಕೇತದಲ್ಲಿ ಸರಿಯಾಗಿ ಬರೆಯಲಾಗಿದೆ?', c3a: '45 × 10³', c3b: '0.45 × 10⁵', c3c: '4.5 × 3³', c3d: '4.5 × 10⁴', c3e: 'ವೈಜ್ಞಾನಿಕ ಸಂಕೇತ m × 10ⁿ, ಇಲ್ಲಿ 1 ≤ m < 10 ಮತ್ತು 10 ರ ಘಾತ. 4.5 × 10⁴ ಮಾತ್ರ ಹೊಂದುತ್ತದೆ.',
      c4q: '10⁻³ ಯಾವುದಕ್ಕೆ ಸಮ?', c4a: '−1000', c4b: '0.001', c4c: '−30', c4d: '0.003', c4e: 'ಋಣ ಘಾತಾಂಕ ಎಂದರೆ “ಒಂದರ ಮೇಲೆ”: 10⁻³ = 1 ÷ 10³ = 0.001. ಇದು ಚಿಕ್ಕ ಸಂಖ್ಯೆ, ಋಣ ಸಂಖ್ಯೆಯಲ್ಲ.',
    },
  },
};
})();
