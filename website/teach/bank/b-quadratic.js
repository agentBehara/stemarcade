// Practice bank: quadratic equations (factorising, formula, discriminant, vertex form, contexts). A numeric answer must be a single
// number, so the questions ask for the larger root, the sum of the roots, a value of k or a choice. Format: /home/claude/t/bank/BANK-FORMAT.md
(function(){
const m = n => n < 0 ? '−' + (-n) : String(n), neg = n => n < 0 ? '(−' + (-n) + ')' : String(n);
const r3 = x => Math.round(x * 1000) / 1000;
// a x² + b x + c written the usual way: x² − 5x + 6, 2x² + x − 3, −x² + 4
const poly = (a, b, c, v = 'x') => { const t = (k, s, first) => { if (!k) return ''; const abs = Math.abs(k), body = (abs === 1 && s ? '' : abs) + s; return first ? (k < 0 ? '−' : '') + body : (k < 0 ? ' − ' : ' + ') + body; };
  let out = t(a, v + '²', true); out += out ? t(b, v, false) : t(b, v, true); out += out ? t(c, '', false) : t(c, '', true); return out || '0'; };
const br = (r, v = 'x') => r > 0 ? v + ' − ' + r : v + ' + ' + (-r);   // the bracket that is zero at x = r
const nz = (R, a, b) => { let x; do { x = R.int(a, b); } while (!x); return x; };
const M = {
  s1a: '{f1} = 0 → x = {r1};  {f2} = 0 → x = {r2}', s2: 'D = b² − 4ac = {b}² − 4 × {a} × {c} = {B} − {ac} = {D}',
  s4b: '({f1})({f2}) = 0', s5b: 'x = (−b ± √D) ÷ 2a = ({nb} ± √{D}) ÷ {a2}', s5c: 'x = ({nb} + {sD}) ÷ {a2} = {x}',
  s6b: '{s1} + {s2} = {s}', s7a: '(x + {h})² = x² + {b}x + {hh}', s7b: 'y = (x + {h})² + {c} − {hh} = (x + {h})² {k}',
  s7an: '(x − {h})² = x² − {b}x + {hh}', s7bn: 'y = (x − {h})² + {c} − {hh} = (x − {h})² {k}',
  s8a: 'x(x + {d}) = {A} → x² + {d}x − {A} = 0', s9a: '{u}t − 5t² = {H} → 5t² − {u}t + {H} = 0 → t² − {s}t + {p} = 0', s9b: '(t − {t1})(t − {t2}) = 0',
  s10a: 'D = k² − 4 × 1 × {c} = 0', s10b: 'k² = {c4} → k = √{c4} = {k}',
};
TB_BANK.quadratic = {
  g: [
    { lv: 1, f(R) { let r1, r2; do { r1 = nz(R, -9, 9); r2 = nz(R, -9, 9); } while (r1 === r2); const x = Math.max(r1, r2), eq = '(' + br(r1) + ')(' + br(r2) + ')';
      return { q: ['q1', { eq }], a: x, h: ['h1'], st: [['s1a', { f1: br(r1), f2: br(r2), r1: m(r1), r2: m(r2) }], ['big', { r: m(x) }]] }; } },
    { lv: 1, f(R) { const a = R.pick([1, 2, 3, -1, -2]), b = R.int(-9, 9), c = nz(R, -9, 9), D = b * b - 4 * a * c;
      return { q: ['q2', { eq: poly(a, b, c) }], a: D, h: ['h2'], st: [['s2', { a: neg(a), b: neg(b), c: neg(c), B: b * b, ac: neg(4 * a * c), D: m(D) }]] }; } },
    { lv: 1, f(R) { const kind = R.pick(['two', 'one', 'none']); let a, b, c, D;
      if (kind === 'one') { const r = nz(R, -6, 6); a = R.pick([1, 2]); b = -2 * a * r; c = a * r * r; }
      else do { a = R.pick([1, 2, 3]); b = R.int(-8, 8); c = nz(R, -9, 9); D = b * b - 4 * a * c; } while (kind === 'two' ? D <= 0 : D >= 0);
      D = b * b - 4 * a * c; const o = ['nat.two', 'nat.one', 'nat.none'];
      return { q: ['q3', { eq: poly(a, b, c) }], o, a: o.indexOf('nat.' + kind), h: ['h3'], st: [['s2', { a: neg(a), b: neg(b), c: neg(c), B: b * b, ac: neg(4 * a * c), D: m(D) }], ['nat.' + kind]] }; } },
    { lv: 2, f(R) { let r1, r2; do { r1 = nz(R, -9, 9); r2 = nz(R, -9, 9); } while (r1 === r2 || r1 + r2 === 0); const b = -(r1 + r2), c = r1 * r2, x = Math.max(r1, r2);
      return { q: ['q4', { eq: poly(1, b, c) }], a: x, h: ['h4'], st: [['s4a', { p: m(c), s: m(b), m1: m(-r1), m2: m(-r2) }], ['s4b', { f1: br(r1), f2: br(r2) }], ['s1a', { f1: br(r1), f2: br(r2), r1: m(r1), r2: m(r2) }], ['big', { r: m(x) }]] }; } },
    { lv: 2, f(R) { let a, b, c, D, x; do { a = R.pick([1, 2, 3]); b = R.int(-9, 9); c = nz(R, -9, 9); D = b * b - 4 * a * c; x = (-b + Math.sqrt(D)) / (2 * a); }
        while (D <= 0 || Number.isInteger(Math.sqrt(D)) || Math.abs(x) < 0.2);
      return { q: ['q5', { eq: poly(a, b, c) }], a: x, sf: 3, h: ['h5'], st: [['s2', { a: neg(a), b: neg(b), c: neg(c), B: b * b, ac: neg(4 * a * c), D: m(D) }], ['s5b', { nb: m(-b), D, a2: 2 * a }], ['s5c', { nb: m(-b), sD: r3(Math.sqrt(D)), a2: 2 * a, x: m(r3(x)), _d: { sD: 3 } }], ['big', { r: m(r3(x)) }]] }; } },
    { lv: 2, f(R) { let p, k, n, s; do { p = R.pick([2, 3]); k = nz(R, -7, 7); n = nz(R, -7, 7); s = k / p + n; } while (k % p === 0 || Math.abs(s) < 0.3);
        // (p x − k)(x − n) = p x² − (p n + k) x + k n ; roots k/p and n
      const a = p, b = -(p * n + k), c = k * n, f1 = (k > 0 ? p + 'x − ' + k : p + 'x + ' + (-k)), f2 = br(n), x1 = r3(k / p);
      return { q: ['q6', { eq: poly(a, b, c) }], a: s, sf: 3, h: ['h6'], st: [['s4b', { f1, f2 }], ['s1a', { f1, f2, r1: m(x1), r2: m(n) }], ['s6b', { s1: neg(x1), s2: neg(n), s: m(r3(s)) }]] }; } },
    { lv: 3, f(R) { const h = nz(R, -6, 6), b = 2 * h, c = R.int(-9, 15), hh = h * h, k = c - hh, pos = h > 0;
      return { q: ['q7', { eq: poly(1, b, c) }], a: k, h: ['h7'], st: [[pos ? 's7a' : 's7an', { h: Math.abs(h), b: Math.abs(b), hh }], [pos ? 's7b' : 's7bn', { h: Math.abs(h), c: neg(c), hh, k: (k < 0 ? '− ' + (-k) : '+ ' + k) }], ['s7c', { k: m(k), x: m(-h) }]] }; } },
    { lv: 3, f(R) { const w = R.int(4, 15), d = R.int(2, 9), A = w * (w + d), r2 = -(w + d);
      return { q: ['q8', { d, A }], a: w, u: 'm', h: [['h8', { d, A }]], st: [['s8a', { d, A }], ['s4b', { f1: br(w), f2: br(r2) }], ['s1a', { f1: br(w), f2: br(r2), r1: w, r2: m(r2) }], ['s8c', { w, L: w + d }]] }; } },
    { lv: 3, f(R) { const t1 = R.int(1, 3), t2 = t1 + R.int(1, 3), u = 5 * (t1 + t2), H = 5 * t1 * t2;
      return { q: ['q9', { u, H }], a: t2, u: 's', h: [['h9', { H }]], st: [['s9a', { u, H, s: t1 + t2, p: t1 * t2 }], ['s9b', { t1, t2 }], ['s9c', { t1, t2 }]] }; } },
    { lv: 3, f(R) { const n = R.int(2, 9), c = n * n, k = 2 * n;
      return { q: ['q10', { c }], a: k, h: ['h10'], st: [['s10a', { c }], ['s10b', { c4: 4 * c, k }]] }; } },
  ],
  c: [
    { q: 'c1q', o: ['c1a', 'c1b', 'c1c', 'c1d'], a: 3, e: 'c1e' },
    { q: 'c2q', o: ['c2a', 'c2b', 'c2c', 'c2d'], a: 1, e: 'c2e' },
    { q: 'c3q', o: ['c3a', 'c3b', 'c3c', 'c3d'], a: 2, e: 'c3e' },
    { q: 'c4q', o: ['c4a', 'c4b', 'c4c', 'c4d'], a: 0, e: 'c4e' },
  ],
  s: {
    en: { ...M,
      q1: 'Solve {eq} = 0. Give the larger root.', h1: 'A product is zero only if one of the brackets is zero.', big: 'The larger root is x = {r}.',
      q2: 'Find the discriminant of {eq} = 0.', h2: 'D = b² − 4ac. Watch the signs of a, b and c.',
      q3: 'Without solving, what can you say about the roots of {eq} = 0?', h3: 'Work out D = b² − 4ac and look at its sign.',
      'nat.two': 'D > 0: two different real roots', 'nat.one': 'D = 0: two equal real roots', 'nat.none': 'D < 0: no real roots',
      q4: 'Solve {eq} = 0 by factorising. Give the larger root.', h4: 'Find two numbers that multiply to give c and add to give b.', s4a: 'Two numbers with product {p} and sum {s}: {m1} and {m2}',
      q5: 'Solve {eq} = 0 with the quadratic formula. Give the larger root to 3 significant figures.', h5: 'x = (−b ± √(b² − 4ac)) ÷ 2a. The + sign gives the larger root.',
      q6: 'The equation {eq} = 0 factorises. Find the sum of its two roots.', h6: 'Factorise into two brackets, find each root, then add them. (Check: the sum is −b ÷ a.)',
      q7: 'Write y = {eq} in vertex form. What is the minimum value of y?', h7: 'Halve the coefficient of x: x² + bx = (x + b/2)² − (b/2)².', s7c: 'At x = {x} the minimum value is y = {k}.',
      q8: 'A rectangular garden is {d} m longer than it is wide, and its area is {A} m². How wide is it?', h8: 'Call the width x: then x(x + {d}) = {A}. Solve, and keep the root that makes sense.', s8c: 'A width cannot be negative. Length {L} m; width {w} m.',
      q9: 'A ball is thrown up; its height after t seconds is h = {u}t − 5t² metres. At what time is it {H} m high on the way down?', h9: 'Set h = {H}, rearrange to … = 0 and factorise. There are two times: on the way up and on the way down.', s9c: 'It is at that height at t = {t1} s (going up) and t = {t2} s (coming down): the answer is {t2} s.',
      q10: 'For what positive value of k does x² + kx + {c} = 0 have two equal roots?', h10: 'Equal roots means D = 0.',
      c1q: 'The discriminant of a quadratic is negative. What does its graph look like?', c1a: 'It crosses the x-axis twice', c1b: 'It touches the x-axis once', c1c: 'It is a straight line', c1d: 'It does not meet the x-axis at all', c1e: 'The roots are where the parabola meets the x-axis. With D < 0 there is no real square root, so there are no real roots and no crossing.',
      c2q: 'What are the solutions of x² = 9?', c2a: 'Only x = 3', c2b: 'x = 3 and x = −3', c2c: 'x = 4.5', c2d: 'x = 81', c2e: '(−3)² = 9 as well as 3² = 9. Taking a square root gives ± : x² − 9 = (x − 3)(x + 3) = 0.',
      c3q: 'What are the roots of (x − 2)(x + 5) = 0?', c3a: 'x = −2 and x = 5', c3b: 'x = 2 and x = 5', c3c: 'x = 2 and x = −5', c3d: 'x = −2 and x = −5', c3e: 'Each bracket is zero for the opposite sign: x − 2 = 0 gives x = 2 and x + 5 = 0 gives x = −5.',
      c4q: 'How many real roots can a quadratic equation have?', c4a: 'At most two', c4b: 'Always exactly two', c4c: 'Any number', c4d: 'Always at least one', c4e: 'A parabola can cross the x-axis twice, touch it once (two equal roots) or miss it; it can never cross three times.',
    },
    es: { ...M,
      q1: 'Resuelve {eq} = 0. Da la raíz mayor.', h1: 'Un producto es cero solo si uno de los paréntesis es cero.', big: 'La raíz mayor es x = {r}.',
      q2: 'Halla el discriminante de {eq} = 0.', h2: 'D = b² − 4ac. Cuidado con los signos de a, b y c.',
      q3: 'Sin resolver, ¿qué puedes decir de las raíces de {eq} = 0?', h3: 'Calcula D = b² − 4ac y mira su signo.',
      'nat.two': 'D > 0: dos raíces reales distintas', 'nat.one': 'D = 0: dos raíces reales iguales', 'nat.none': 'D < 0: no hay raíces reales',
      q4: 'Resuelve {eq} = 0 por factorización. Da la raíz mayor.', h4: 'Busca dos números que multiplicados den c y sumados den b.', s4a: 'Dos números con producto {p} y suma {s}: {m1} y {m2}',
      q5: 'Resuelve {eq} = 0 con la fórmula general. Da la raíz mayor con 3 cifras significativas.', h5: 'x = (−b ± √(b² − 4ac)) ÷ 2a. El signo + da la raíz mayor.',
      q6: 'La ecuación {eq} = 0 se puede factorizar. Halla la suma de sus dos raíces.', h6: 'Factoriza en dos paréntesis, halla cada raíz y súmalas. (Comprueba: la suma es −b ÷ a.)',
      q7: 'Escribe y = {eq} en forma de vértice. ¿Cuál es el valor mínimo de y?', h7: 'Toma la mitad del coeficiente de x: x² + bx = (x + b/2)² − (b/2)².', s7c: 'En x = {x} el valor mínimo es y = {k}.',
      q8: 'Un jardín rectangular es {d} m más largo que ancho y su área es {A} m². ¿Cuánto mide de ancho?', h8: 'Llama x al ancho: entonces x(x + {d}) = {A}. Resuelve y quédate con la raíz que tiene sentido.', s8c: 'Un ancho no puede ser negativo. Largo {L} m; ancho {w} m.',
      q9: 'Se lanza una pelota hacia arriba; su altura tras t segundos es h = {u}t − 5t² metros. ¿En qué momento está a {H} m de altura al bajar?', h9: 'Iguala h = {H}, pásalo a … = 0 y factoriza. Hay dos momentos: al subir y al bajar.', s9c: 'Está a esa altura en t = {t1} s (subiendo) y en t = {t2} s (bajando): la respuesta es {t2} s.',
      q10: '¿Para qué valor positivo de k la ecuación x² + kx + {c} = 0 tiene dos raíces iguales?', h10: 'Raíces iguales significa D = 0.',
      c1q: 'El discriminante de una cuadrática es negativo. ¿Cómo es su gráfica?', c1a: 'Corta el eje x dos veces', c1b: 'Toca el eje x una vez', c1c: 'Es una recta', c1d: 'No toca el eje x', c1e: 'Las raíces son los puntos donde la parábola toca el eje x. Con D < 0 no hay raíz cuadrada real, así que no hay raíces reales ni cortes.',
      c2q: '¿Cuáles son las soluciones de x² = 9?', c2a: 'Solo x = 3', c2b: 'x = 3 y x = −3', c2c: 'x = 4.5', c2d: 'x = 81', c2e: '(−3)² = 9 igual que 3² = 9. Al sacar la raíz cuadrada aparece ±: x² − 9 = (x − 3)(x + 3) = 0.',
      c3q: '¿Cuáles son las raíces de (x − 2)(x + 5) = 0?', c3a: 'x = −2 y x = 5', c3b: 'x = 2 y x = 5', c3c: 'x = 2 y x = −5', c3d: 'x = −2 y x = −5', c3e: 'Cada paréntesis se anula con el signo contrario: x − 2 = 0 da x = 2 y x + 5 = 0 da x = −5.',
      c4q: '¿Cuántas raíces reales puede tener una ecuación cuadrática?', c4a: 'Como máximo dos', c4b: 'Siempre exactamente dos', c4c: 'Cualquier número', c4d: 'Siempre al menos una', c4e: 'Una parábola puede cortar el eje x dos veces, tocarlo una vez (dos raíces iguales) o no tocarlo; nunca lo corta tres veces.',
    },
    hi: { ...M,
      q1: '{eq} = 0 को हल कीजिए। बड़ा मूल दीजिए।', h1: 'गुणनफल तभी शून्य होता है जब कोई एक कोष्ठक शून्य हो।', big: 'बड़ा मूल x = {r} है।',
      q2: '{eq} = 0 का विविक्तकर ज्ञात कीजिए।', h2: 'D = b² − 4ac। a, b और c के चिह्नों का ध्यान रखिए।',
      q3: 'हल किए बिना बताइए कि {eq} = 0 के मूलों के बारे में क्या कहा जा सकता है?', h3: 'D = b² − 4ac निकालकर उसका चिह्न देखिए।',
      'nat.two': 'D > 0: दो भिन्न वास्तविक मूल', 'nat.one': 'D = 0: दो बराबर वास्तविक मूल', 'nat.none': 'D < 0: कोई वास्तविक मूल नहीं',
      q4: 'गुणनखंड विधि से {eq} = 0 हल कीजिए। बड़ा मूल दीजिए।', h4: 'ऐसी दो संख्याएँ ढूँढिए जिनका गुणनफल c और योग b हो।', s4a: 'गुणनफल {p} और योग {s} वाली दो संख्याएँ: {m1} और {m2}',
      q5: 'द्विघाती सूत्र से {eq} = 0 हल कीजिए। बड़ा मूल 3 सार्थक अंकों तक दीजिए।', h5: 'x = (−b ± √(b² − 4ac)) ÷ 2a। + चिह्न बड़ा मूल देता है।',
      q6: 'समीकरण {eq} = 0 के गुणनखंड हो सकते हैं। उसके दोनों मूलों का योग ज्ञात कीजिए।', h6: 'दो कोष्ठकों में गुणनखंड कीजिए, हर मूल निकालकर जोड़िए। (जाँच: योग −b ÷ a है।)',
      q7: 'y = {eq} को शीर्ष रूप में लिखिए। y का न्यूनतम मान क्या है?', h7: 'x के गुणांक का आधा लीजिए: x² + bx = (x + b/2)² − (b/2)²।', s7c: 'x = {x} पर न्यूनतम मान y = {k}',
      q8: 'एक आयताकार बगीचे की लंबाई उसकी चौड़ाई से {d} m अधिक है और क्षेत्रफल {A} m² है। उसकी चौड़ाई कितनी है?', h8: 'चौड़ाई x मानिए: तब x(x + {d}) = {A}। हल करके वह मूल लीजिए जो अर्थपूर्ण हो।', s8c: 'चौड़ाई ऋणात्मक नहीं हो सकती। लंबाई {L} m; चौड़ाई {w} m',
      q9: 'एक गेंद ऊपर फेंकी जाती है; t सेकंड बाद उसकी ऊँचाई h = {u}t − 5t² मीटर है। नीचे आते समय वह किस समय {H} m ऊँचाई पर होगी?', h9: 'h = {H} रखिए, … = 0 के रूप में लिखकर गुणनखंड कीजिए। दो समय होंगे: ऊपर जाते और नीचे आते।', s9c: 'वह इस ऊँचाई पर t = {t1} s (ऊपर जाते) और t = {t2} s (नीचे आते) पर है: उत्तर {t2} s है।',
      q10: 'k के किस धनात्मक मान के लिए x² + kx + {c} = 0 के दो बराबर मूल हैं?', h10: 'बराबर मूलों का अर्थ है D = 0।',
      c1q: 'किसी द्विघात का विविक्तकर ऋणात्मक है। उसका ग्राफ़ कैसा दिखता है?', c1a: 'वह x-अक्ष को दो बार काटता है', c1b: 'वह x-अक्ष को एक बार छूता है', c1c: 'वह सीधी रेखा है', c1d: 'वह x-अक्ष से मिलता ही नहीं', c1e: 'मूल वे बिंदु हैं जहाँ परवलय x-अक्ष से मिलता है। D < 0 होने पर वास्तविक वर्गमूल नहीं होता, इसलिए कोई वास्तविक मूल नहीं और कोई कटान नहीं।',
      c2q: 'x² = 9 के हल क्या हैं?', c2a: 'केवल x = 3', c2b: 'x = 3 और x = −3', c2c: 'x = 4.5', c2d: 'x = 81', c2e: '3² = 9 की तरह (−3)² = 9 भी है। वर्गमूल लेने पर ± आता है: x² − 9 = (x − 3)(x + 3) = 0।',
      c3q: '(x − 2)(x + 5) = 0 के मूल क्या हैं?', c3a: 'x = −2 और x = 5', c3b: 'x = 2 और x = 5', c3c: 'x = 2 और x = −5', c3d: 'x = −2 और x = −5', c3e: 'हर कोष्ठक उल्टे चिह्न पर शून्य होता है: x − 2 = 0 से x = 2 और x + 5 = 0 से x = −5।',
      c4q: 'किसी द्विघात समीकरण के कितने वास्तविक मूल हो सकते हैं?', c4a: 'अधिक से अधिक दो', c4b: 'हमेशा ठीक दो', c4c: 'कितने भी', c4d: 'हमेशा कम से कम एक', c4e: 'परवलय x-अक्ष को दो बार काट सकता है, एक बार छू सकता है (दो बराबर मूल) या उससे दूर रह सकता है; वह तीन बार कभी नहीं काटता।',
    },
    te: { ...M,
      q1: '{eq} = 0 ను సాధించండి. పెద్ద మూలాన్ని ఇవ్వండి.', h1: 'ఒక కుండలీకరణం సున్నా అయితేనే లబ్ధం సున్నా అవుతుంది.', big: 'పెద్ద మూలం x = {r}.',
      q2: '{eq} = 0 విచక్షణి కనుగొనండి.', h2: 'D = b² − 4ac. a, b, c గుర్తులను జాగ్రత్తగా చూడండి.',
      q3: 'సాధించకుండానే {eq} = 0 మూలాల గురించి ఏమి చెప్పవచ్చు?', h3: 'D = b² − 4ac కనుగొని దాని గుర్తు చూడండి.',
      'nat.two': 'D > 0: రెండు వేర్వేరు వాస్తవ మూలాలు', 'nat.one': 'D = 0: రెండు సమాన వాస్తవ మూలాలు', 'nat.none': 'D < 0: వాస్తవ మూలాలు లేవు',
      q4: 'కారణాంకాల పద్ధతిలో {eq} = 0 ను సాధించండి. పెద్ద మూలాన్ని ఇవ్వండి.', h4: 'గుణిస్తే c, కూడితే b వచ్చే రెండు సంఖ్యలు కనుగొనండి.', s4a: 'లబ్ధం {p}, మొత్తం {s} అయ్యే రెండు సంఖ్యలు: {m1}, {m2}',
      q5: 'వర్గ సూత్రంతో {eq} = 0 ను సాధించండి. పెద్ద మూలాన్ని 3 సార్థక అంకెలకు ఇవ్వండి.', h5: 'x = (−b ± √(b² − 4ac)) ÷ 2a. + గుర్తు పెద్ద మూలాన్ని ఇస్తుంది.',
      q6: '{eq} = 0 సమీకరణానికి కారణాంకాలు ఉన్నాయి. దాని రెండు మూలాల మొత్తం కనుగొనండి.', h6: 'రెండు కుండలీకరణాలుగా కారణాంకాలు చేసి, ప్రతి మూలం కనుగొని కూడండి. (సరిచూడండి: మొత్తం −b ÷ a.)',
      q7: 'y = {eq} ను శీర్ష రూపంలో రాయండి. y కనిష్ఠ విలువ ఎంత?', h7: 'x గుణకంలో సగం తీసుకోండి: x² + bx = (x + b/2)² − (b/2)².', s7c: 'x = {x} వద్ద కనిష్ఠ విలువ y = {k}',
      q8: 'ఒక దీర్ఘచతురస్ర తోట పొడవు దాని వెడల్పు కంటే {d} m ఎక్కువ, వైశాల్యం {A} m². దాని వెడల్పు ఎంత?', h8: 'వెడల్పును x అనుకోండి: అప్పుడు x(x + {d}) = {A}. సాధించి అర్థవంతమైన మూలాన్ని తీసుకోండి.', s8c: 'వెడల్పు రుణాత్మకం కాదు. పొడవు {L} m; వెడల్పు {w} m',
      q9: 'ఒక బంతిని పైకి విసిరారు; t సెకన్ల తర్వాత దాని ఎత్తు h = {u}t − 5t² మీటర్లు. కిందికి వస్తూ అది ఏ సమయంలో {H} m ఎత్తులో ఉంటుంది?', h9: 'h = {H} పెట్టి, … = 0 గా మార్చి కారణాంకాలు చేయండి. రెండు సమయాలు ఉంటాయి: పైకి వెళ్తూ, కిందికి వస్తూ.', s9c: 'అది ఆ ఎత్తులో t = {t1} s (పైకి వెళ్తూ), t = {t2} s (కిందికి వస్తూ) ఉంటుంది: జవాబు {t2} s.',
      q10: 'k యొక్క ఏ ధన విలువకు x² + kx + {c} = 0 కి రెండు సమాన మూలాలు ఉంటాయి?', h10: 'సమాన మూలాలు అంటే D = 0.',
      c1q: 'ఒక వర్గ సమీకరణం విచక్షణి రుణాత్మకం. దాని గ్రాఫ్ ఎలా ఉంటుంది?', c1a: 'x-అక్షాన్ని రెండుసార్లు ఖండిస్తుంది', c1b: 'x-అక్షాన్ని ఒకసారి తాకుతుంది', c1c: 'సరళరేఖ', c1d: 'x-అక్షాన్ని అసలు కలవదు', c1e: 'పరావలయం x-అక్షాన్ని కలిసే బిందువులే మూలాలు. D < 0 అయితే వాస్తవ వర్గమూలం లేదు, కాబట్టి వాస్తవ మూలాలు లేవు, ఖండనం లేదు.',
      c2q: 'x² = 9 సాధనలు ఏమిటి?', c2a: 'x = 3 మాత్రమే', c2b: 'x = 3, x = −3', c2c: 'x = 4.5', c2d: 'x = 81', c2e: '3² = 9 లాగే (−3)² = 9 కూడా. వర్గమూలం తీస్తే ± వస్తుంది: x² − 9 = (x − 3)(x + 3) = 0.',
      c3q: '(x − 2)(x + 5) = 0 మూలాలు ఏమిటి?', c3a: 'x = −2, x = 5', c3b: 'x = 2, x = 5', c3c: 'x = 2, x = −5', c3d: 'x = −2, x = −5', c3e: 'ప్రతి కుండలీకరణం వ్యతిరేక గుర్తు వద్ద సున్నా అవుతుంది: x − 2 = 0 నుండి x = 2, x + 5 = 0 నుండి x = −5.',
      c4q: 'ఒక వర్గ సమీకరణానికి ఎన్ని వాస్తవ మూలాలు ఉండవచ్చు?', c4a: 'గరిష్ఠంగా రెండు', c4b: 'ఎప్పుడూ సరిగ్గా రెండు', c4c: 'ఎన్నైనా', c4d: 'ఎప్పుడూ కనీసం ఒకటి', c4e: 'పరావలయం x-అక్షాన్ని రెండుసార్లు ఖండించవచ్చు, ఒకసారి తాకవచ్చు (రెండు సమాన మూలాలు) లేదా కలవకపోవచ్చు; మూడుసార్లు ఎప్పుడూ ఖండించదు.',
    },
    ta: { ...M,
      q1: '{eq} = 0 ஐத் தீர்க்க. பெரிய மூலத்தைத் தருக.', h1: 'ஏதாவது ஒரு அடைப்பு சுழியானால் மட்டுமே பெருக்கற்பலன் சுழியாகும்.', big: 'பெரிய மூலம் x = {r}.',
      q2: '{eq} = 0 இன் தன்மைகாட்டியைக் காண்க.', h2: 'D = b² − 4ac. a, b, c இன் குறிகளைக் கவனியுங்கள்.',
      q3: 'தீர்க்காமல் {eq} = 0 இன் மூலங்களைப் பற்றி என்ன சொல்லலாம்?', h3: 'D = b² − 4ac ஐக் கண்டு அதன் குறியைப் பாருங்கள்.',
      'nat.two': 'D > 0: இரண்டு வெவ்வேறு மெய் மூலங்கள்', 'nat.one': 'D = 0: இரண்டு சமமான மெய் மூலங்கள்', 'nat.none': 'D < 0: மெய் மூலங்கள் இல்லை',
      q4: 'காரணிப்படுத்தல் முறையில் {eq} = 0 ஐத் தீர்க்க. பெரிய மூலத்தைத் தருக.', h4: 'பெருக்கினால் c, கூட்டினால் b தரும் இரண்டு எண்களைக் காண்க.', s4a: 'பெருக்கற்பலன் {p}, கூடுதல் {s} ஆகும் இரண்டு எண்கள்: {m1}, {m2}',
      q5: 'இருபடிச் சூத்திரத்தால் {eq} = 0 ஐத் தீர்க்க. பெரிய மூலத்தை 3 முக்கிய இலக்கங்களுக்குத் தருக.', h5: 'x = (−b ± √(b² − 4ac)) ÷ 2a. + குறி பெரிய மூலத்தைத் தரும்.',
      q6: '{eq} = 0 சமன்பாட்டைக் காரணிப்படுத்தலாம். அதன் இரண்டு மூலங்களின் கூடுதலைக் காண்க.', h6: 'இரண்டு அடைப்புகளாகக் காரணிப்படுத்தி, ஒவ்வொரு மூலத்தையும் கண்டு கூட்டுக. (சரிபார்ப்பு: கூடுதல் −b ÷ a.)',
      q7: 'y = {eq} ஐ முனை வடிவில் எழுதுக. y இன் சிறும மதிப்பு என்ன?', h7: 'x இன் கெழுவின் பாதியை எடுங்கள்: x² + bx = (x + b/2)² − (b/2)².', s7c: 'x = {x} இல் சிறும மதிப்பு y = {k}',
      q8: 'ஒரு செவ்வகத் தோட்டத்தின் நீளம் அகலத்தைவிட {d} m அதிகம், பரப்பு {A} m². அதன் அகலம் என்ன?', h8: 'அகலத்தை x எனக் கொள்க: அப்போது x(x + {d}) = {A}. தீர்த்து, பொருள் உள்ள மூலத்தை எடுங்கள்.', s8c: 'அகலம் குறை எண்ணாக இருக்காது. நீளம் {L} m; அகலம் {w} m',
      q9: 'ஒரு பந்து மேலே எறியப்படுகிறது; t வினாடிகளுக்குப் பின் அதன் உயரம் h = {u}t − 5t² மீட்டர். கீழே வரும்போது எந்த நேரத்தில் அது {H} m உயரத்தில் இருக்கும்?', h9: 'h = {H} என வைத்து … = 0 ஆக மாற்றிக் காரணிப்படுத்துங்கள். இரண்டு நேரங்கள்: மேலே செல்லும்போதும் கீழே வரும்போதும்.', s9c: 'அது அந்த உயரத்தில் t = {t1} s (மேலே செல்லும்போது), t = {t2} s (கீழே வரும்போது) இருக்கும்: விடை {t2} s.',
      q10: 'k இன் எந்த மிகை மதிப்புக்கு x² + kx + {c} = 0 க்கு இரண்டு சம மூலங்கள் உண்டு?', h10: 'சம மூலங்கள் என்றால் D = 0.',
      c1q: 'ஓர் இருபடியின் தன்மைகாட்டி குறை எண். அதன் வரைபடம் எப்படி இருக்கும்?', c1a: 'x-அச்சை இருமுறை வெட்டும்', c1b: 'x-அச்சை ஒருமுறை தொடும்', c1c: 'அது ஒரு நேர்கோடு', c1d: 'x-அச்சைச் சந்திக்கவே சந்திக்காது', c1e: 'பரவளையம் x-அச்சைச் சந்திக்கும் புள்ளிகளே மூலங்கள். D < 0 எனில் மெய் வர்க்கமூலம் இல்லை, எனவே மெய் மூலங்களும் வெட்டுப்புள்ளிகளும் இல்லை.',
      c2q: 'x² = 9 இன் தீர்வுகள் என்ன?', c2a: 'x = 3 மட்டும்', c2b: 'x = 3, x = −3', c2c: 'x = 4.5', c2d: 'x = 81', c2e: '3² = 9 போலவே (−3)² = 9 உம். வர்க்கமூலம் எடுக்கும்போது ± வரும்: x² − 9 = (x − 3)(x + 3) = 0.',
      c3q: '(x − 2)(x + 5) = 0 இன் மூலங்கள் என்ன?', c3a: 'x = −2, x = 5', c3b: 'x = 2, x = 5', c3c: 'x = 2, x = −5', c3d: 'x = −2, x = −5', c3e: 'ஒவ்வொரு அடைப்பும் எதிர்க் குறியில் சுழியாகும்: x − 2 = 0 இலிருந்து x = 2, x + 5 = 0 இலிருந்து x = −5.',
      c4q: 'ஓர் இருபடிச் சமன்பாட்டுக்கு எத்தனை மெய் மூலங்கள் இருக்கலாம்?', c4a: 'அதிகபட்சம் இரண்டு', c4b: 'எப்போதும் சரியாக இரண்டு', c4c: 'எத்தனை வேண்டுமானாலும்', c4d: 'எப்போதும் குறைந்தது ஒன்று', c4e: 'பரவளையம் x-அச்சை இருமுறை வெட்டலாம், ஒருமுறை தொடலாம் (இரண்டு சம மூலங்கள்) அல்லது சந்திக்காமல் இருக்கலாம்; மூன்று முறை ஒருபோதும் வெட்டாது.',
    },
    kn: { ...M,
      q1: '{eq} = 0 ಬಿಡಿಸಿ. ದೊಡ್ಡ ಮೂಲವನ್ನು ನೀಡಿ.', h1: 'ಯಾವುದಾದರೂ ಒಂದು ಆವರಣ ಸೊನ್ನೆಯಾದರೆ ಮಾತ್ರ ಗುಣಲಬ್ಧ ಸೊನ್ನೆಯಾಗುತ್ತದೆ.', big: 'ದೊಡ್ಡ ಮೂಲ x = {r}.',
      q2: '{eq} = 0 ನ ಶೋಧಕ ಕಂಡುಹಿಡಿಯಿರಿ.', h2: 'D = b² − 4ac. a, b, c ಗಳ ಚಿಹ್ನೆಗಳನ್ನು ಗಮನಿಸಿ.',
      q3: 'ಬಿಡಿಸದೆ {eq} = 0 ನ ಮೂಲಗಳ ಬಗ್ಗೆ ಏನು ಹೇಳಬಹುದು?', h3: 'D = b² − 4ac ಕಂಡುಹಿಡಿದು ಅದರ ಚಿಹ್ನೆ ನೋಡಿ.',
      'nat.two': 'D > 0: ಎರಡು ಭಿನ್ನ ವಾಸ್ತವ ಮೂಲಗಳು', 'nat.one': 'D = 0: ಎರಡು ಸಮಾನ ವಾಸ್ತವ ಮೂಲಗಳು', 'nat.none': 'D < 0: ವಾಸ್ತವ ಮೂಲಗಳಿಲ್ಲ',
      q4: 'ಅಪವರ್ತನ ವಿಧಾನದಿಂದ {eq} = 0 ಬಿಡಿಸಿ. ದೊಡ್ಡ ಮೂಲವನ್ನು ನೀಡಿ.', h4: 'ಗುಣಿಸಿದರೆ c, ಕೂಡಿಸಿದರೆ b ಆಗುವ ಎರಡು ಸಂಖ್ಯೆಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.', s4a: 'ಗುಣಲಬ್ಧ {p} ಮತ್ತು ಮೊತ್ತ {s} ಆಗುವ ಎರಡು ಸಂಖ್ಯೆಗಳು: {m1} ಮತ್ತು {m2}',
      q5: 'ವರ್ಗ ಸೂತ್ರದಿಂದ {eq} = 0 ಬಿಡಿಸಿ. ದೊಡ್ಡ ಮೂಲವನ್ನು 3 ಸಾರ್ಥಕ ಅಂಕಿಗಳಿಗೆ ನೀಡಿ.', h5: 'x = (−b ± √(b² − 4ac)) ÷ 2a. + ಚಿಹ್ನೆ ದೊಡ್ಡ ಮೂಲ ನೀಡುತ್ತದೆ.',
      q6: '{eq} = 0 ಸಮೀಕರಣವನ್ನು ಅಪವರ್ತಿಸಬಹುದು. ಅದರ ಎರಡು ಮೂಲಗಳ ಮೊತ್ತ ಕಂಡುಹಿಡಿಯಿರಿ.', h6: 'ಎರಡು ಆವರಣಗಳಾಗಿ ಅಪವರ್ತಿಸಿ, ಪ್ರತಿ ಮೂಲ ಕಂಡು ಕೂಡಿಸಿ. (ಪರಿಶೀಲನೆ: ಮೊತ್ತ −b ÷ a.)',
      q7: 'y = {eq} ಅನ್ನು ಶೃಂಗ ರೂಪದಲ್ಲಿ ಬರೆಯಿರಿ. y ಯ ಕನಿಷ್ಠ ಬೆಲೆ ಎಷ್ಟು?', h7: 'x ನ ಗುಣಾಂಕದ ಅರ್ಧ ತೆಗೆದುಕೊಳ್ಳಿ: x² + bx = (x + b/2)² − (b/2)².', s7c: 'x = {x} ನಲ್ಲಿ ಕನಿಷ್ಠ ಬೆಲೆ y = {k}',
      q8: 'ಒಂದು ಆಯತಾಕಾರದ ತೋಟದ ಉದ್ದ ಅದರ ಅಗಲಕ್ಕಿಂತ {d} m ಹೆಚ್ಚು, ವಿಸ್ತೀರ್ಣ {A} m². ಅದರ ಅಗಲ ಎಷ್ಟು?', h8: 'ಅಗಲವನ್ನು x ಎನ್ನಿ: ಆಗ x(x + {d}) = {A}. ಬಿಡಿಸಿ, ಅರ್ಥಪೂರ್ಣ ಮೂಲವನ್ನು ಇಟ್ಟುಕೊಳ್ಳಿ.', s8c: 'ಅಗಲ ಋಣಾತ್ಮಕವಾಗದು. ಉದ್ದ {L} m; ಅಗಲ {w} m',
      q9: 'ಒಂದು ಚೆಂಡನ್ನು ಮೇಲಕ್ಕೆ ಎಸೆಯಲಾಗಿದೆ; t ಸೆಕೆಂಡುಗಳ ನಂತರ ಅದರ ಎತ್ತರ h = {u}t − 5t² ಮೀಟರ್. ಕೆಳಗೆ ಬರುವಾಗ ಯಾವ ಸಮಯದಲ್ಲಿ ಅದು {H} m ಎತ್ತರದಲ್ಲಿರುತ್ತದೆ?', h9: 'h = {H} ಇಟ್ಟು, … = 0 ಆಗಿ ಬದಲಿಸಿ ಅಪವರ್ತಿಸಿ. ಎರಡು ಸಮಯಗಳಿವೆ: ಮೇಲೆ ಹೋಗುವಾಗ ಮತ್ತು ಕೆಳಗೆ ಬರುವಾಗ.', s9c: 'ಅದು ಆ ಎತ್ತರದಲ್ಲಿ t = {t1} s (ಮೇಲೆ ಹೋಗುವಾಗ) ಮತ್ತು t = {t2} s (ಕೆಳಗೆ ಬರುವಾಗ) ಇರುತ್ತದೆ: ಉತ್ತರ {t2} s.',
      q10: 'k ಯ ಯಾವ ಧನ ಬೆಲೆಗೆ x² + kx + {c} = 0 ಗೆ ಎರಡು ಸಮಾನ ಮೂಲಗಳಿವೆ?', h10: 'ಸಮಾನ ಮೂಲಗಳು ಎಂದರೆ D = 0.',
      c1q: 'ಒಂದು ವರ್ಗ ಸಮೀಕರಣದ ಶೋಧಕ ಋಣಾತ್ಮಕ. ಅದರ ನಕ್ಷೆ ಹೇಗಿರುತ್ತದೆ?', c1a: 'x-ಅಕ್ಷವನ್ನು ಎರಡು ಬಾರಿ ಛೇದಿಸುತ್ತದೆ', c1b: 'x-ಅಕ್ಷವನ್ನು ಒಮ್ಮೆ ಸ್ಪರ್ಶಿಸುತ್ತದೆ', c1c: 'ಅದು ಸರಳರೇಖೆ', c1d: 'x-ಅಕ್ಷವನ್ನು ಸಂಧಿಸುವುದೇ ಇಲ್ಲ', c1e: 'ಪರವಲಯ x-ಅಕ್ಷವನ್ನು ಸಂಧಿಸುವ ಬಿಂದುಗಳೇ ಮೂಲಗಳು. D < 0 ಆದರೆ ವಾಸ್ತವ ವರ್ಗಮೂಲವಿಲ್ಲ, ಆದ್ದರಿಂದ ವಾಸ್ತವ ಮೂಲಗಳೂ ಛೇದನವೂ ಇಲ್ಲ.',
      c2q: 'x² = 9 ರ ಪರಿಹಾರಗಳು ಯಾವುವು?', c2a: 'x = 3 ಮಾತ್ರ', c2b: 'x = 3 ಮತ್ತು x = −3', c2c: 'x = 4.5', c2d: 'x = 81', c2e: '3² = 9 ರಂತೆ (−3)² = 9 ಕೂಡ. ವರ್ಗಮೂಲ ತೆಗೆದಾಗ ± ಬರುತ್ತದೆ: x² − 9 = (x − 3)(x + 3) = 0.',
      c3q: '(x − 2)(x + 5) = 0 ನ ಮೂಲಗಳು ಯಾವುವು?', c3a: 'x = −2 ಮತ್ತು x = 5', c3b: 'x = 2 ಮತ್ತು x = 5', c3c: 'x = 2 ಮತ್ತು x = −5', c3d: 'x = −2 ಮತ್ತು x = −5', c3e: 'ಪ್ರತಿ ಆವರಣ ವಿರುದ್ಧ ಚಿಹ್ನೆಯಲ್ಲಿ ಸೊನ್ನೆಯಾಗುತ್ತದೆ: x − 2 = 0 ರಿಂದ x = 2, x + 5 = 0 ರಿಂದ x = −5.',
      c4q: 'ಒಂದು ವರ್ಗ ಸಮೀಕರಣಕ್ಕೆ ಎಷ್ಟು ವಾಸ್ತವ ಮೂಲಗಳಿರಬಹುದು?', c4a: 'ಗರಿಷ್ಠ ಎರಡು', c4b: 'ಯಾವಾಗಲೂ ನಿಖರವಾಗಿ ಎರಡು', c4c: 'ಎಷ್ಟಾದರೂ', c4d: 'ಯಾವಾಗಲೂ ಕನಿಷ್ಠ ಒಂದು', c4e: 'ಪರವಲಯ x-ಅಕ್ಷವನ್ನು ಎರಡು ಬಾರಿ ಛೇದಿಸಬಹುದು, ಒಮ್ಮೆ ಸ್ಪರ್ಶಿಸಬಹುದು (ಎರಡು ಸಮಾನ ಮೂಲಗಳು) ಅಥವಾ ಸಂಧಿಸದಿರಬಹುದು; ಮೂರು ಬಾರಿ ಎಂದೂ ಛೇದಿಸದು.',
    },
  },
};
})();
