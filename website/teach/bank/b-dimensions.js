// Practice bank: units and dimensional analysis. Dimensions, conversions, formula checks and exponents are all worked out by the code
// below from the [M, L, T] powers in the tables. Format: /home/claude/t/bank/BANK-FORMAT.md
(function(){
const SUP = { '-': '⁻', '.': '·', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const sup = n => String(n).split('').map(c => SUP[c] || c).join('');
const dimStr = d => `[M${sup(d[0])} L${sup(d[1])} T${sup(d[2])}]`;
const unitStr = (names, d) => names.map((n, i) => d[i] ? n + (d[i] === 1 ? '' : sup(d[i])) : '').filter(Boolean).join(' ');
const add = (x, y, k = 1) => x.map((v, i) => v + k * y[i]), same = (x, y) => x.every((v, i) => Math.abs(v - y[i]) < 1e-9);
const rd = x => +x.toPrecision(12);
// quantities and their [M, L, T] powers (names come from the topic's qn.* strings)
const Q = { mass: [1, 0, 0], length: [0, 1, 0], time: [0, 0, 1], area: [0, 2, 0], volume: [0, 3, 0], speed: [0, 1, -1], acc: [0, 1, -2], mom: [1, 1, -1],
  force: [1, 1, -2], energy: [1, 2, -2], power: [1, 2, -3], pressure: [1, -1, -2], density: [1, -3, 0], freq: [0, 0, -1] };
// symbols used in formulas
const SY = { s: [0, 1, 0], u: [0, 1, -1], v: [0, 1, -1], a: [0, 1, -2], g: [0, 1, -2], t: [0, 0, 1], T: [0, 0, 1], m: [1, 0, 0], F: [1, 1, -2], E: [1, 2, -2],
  h: [0, 1, 0], L: [0, 1, 0], p: [1, -1, -2], A: [0, 2, 0], P: [1, 2, -3], k: [1, 0, -2], r: [0, 1, 0], μ: [1, -1, 0] };
const dimOf = term => term.reduce((d, [s, n]) => add(d, SY[s], n), [0, 0, 0]);
// formulas: [shown text, left side, terms of the right side]; dimensionally correct when every term has the left side's dimensions
const FO = [['v = u + at', [['v', 1]], [[['u', 1]], [['a', 1], ['t', 1]]]], ['s = ut + ½at²', [['s', 1]], [[['u', 1], ['t', 1]], [['a', 1], ['t', 2]]]],
  ['v² = u² + 2as', [['v', 2]], [[['u', 2]], [['a', 1], ['s', 1]]]], ['E = mgh', [['E', 1]], [[['m', 1], ['g', 1], ['h', 1]]]], ['p = F ÷ A', [['p', 1]], [[['F', 1], ['A', -1]]]],
  ['P = Fv', [['P', 1]], [[['F', 1], ['v', 1]]]], ['T = 2π√(L ÷ g)', [['T', 1]], [[['L', 0.5], ['g', -0.5]]]], ['E = ½mv²', [['E', 1]], [[['m', 1], ['v', 2]]]],
  ['F = mv ÷ t', [['F', 1]], [[['m', 1], ['v', 1], ['t', -1]]]], ['s = ut + ½at', [['s', 1]], [[['u', 1], ['t', 1]], [['a', 1], ['t', 1]]]],
  ['v = u + at²', [['v', 1]], [[['u', 1]], [['a', 1], ['t', 2]]]], ['E = mv', [['E', 1]], [[['m', 1], ['v', 1]]]], ['T = 2π√(g ÷ L)', [['T', 1]], [[['g', 0.5], ['L', -0.5]]]],
  ['F = mv²', [['F', 1]], [[['m', 1], ['v', 2]]]], ['p = F × A', [['p', 1]], [[['F', 1], ['A', 1]]]]];
const ok = f => f[2].every(t => same(dimOf(t), dimOf(f[1])));
// "which power?" cases: target symbol and the symbols it depends on
const EX = { pend: ['T', ['L', 'g']], spring: ['T', ['m', 'k']], string: ['v', ['F', 'μ']], ke: ['E', ['m', 'v']], cent: ['F', ['m', 'v', 'r']] };
const XYZ = ['x', 'y', 'z'];
// solve sum_j e_j * dim(var_j) = dim(target) for the exponents e (Gaussian elimination on the M, L, T rows)
function solve(tg, vars) { const n = vars.length, A = [0, 1, 2].map(r => vars.map(v => SY[v][r]).concat([SY[tg][r]]));
  let row = 0; const piv = [];
  for (let c = 0; c < n; c++) { let p = -1; for (let r = row; r < 3; r++) if (Math.abs(A[r][c]) > 1e-9 && (p < 0 || Math.abs(A[r][c]) > Math.abs(A[p][c]))) p = r;
    if (p < 0) continue; [A[row], A[p]] = [A[p], A[row]]; for (let r = 0; r < 3; r++) if (r !== row) { const f = A[r][c] / A[row][c]; for (let k = c; k <= n; k++) A[r][k] -= f * A[row][k]; } piv.push([row, c]); row++; }
  const e = new Array(n).fill(0); piv.forEach(([r, c]) => { e[c] = rd(A[r][n] / A[r][c]); }); return e; }
const eqs = (tg, vars) => ['M', 'L', 'T'].map((b, r) => { const lhs = vars.map((v, j) => SY[v][r] ? (SY[v][r] === 1 ? '' : SY[v][r] === -1 ? '−' : String(SY[v][r]).replace('-', '−')) + XYZ[j] : '').filter(Boolean).join(' + ').replace(/\+ −/g, '− ');
  return lhs ? b + ': ' + lhs + ' = ' + String(SY[tg][r]).replace('-', '−') : ''; }).filter(Boolean).join(';  ');
const SYSN = ['g', 'cm', 's'], SIN = ['kg', 'm', 's'];
const M = {
  s2a: 'v = {v} × 1000 ÷ 3600 = {v} ÷ 3.6 = {w} m/s', s2b: 'v = {v} × 3600 ÷ 1000 = {v} × 3.6 = {w} km/h',
  s3: '{dx} {op} {dy} = {d}', s4a: '(10⁻³){sa} × (10⁻²){sb} = 10{se}', s4b: '{n1} × 10{se} = {n2} {u2}',
  s6b: '{eq}', s6c: '{sol}', s7: '{n1} × {al}{sa} × {be}{sb} × {ga}{sc} = {n2}', rt: '{r}',
};
const four = (R, ans, pool) => { const o = R.shuffle([ans, ...R.shuffle([...new Set(pool.filter(x => x !== ans))]).slice(0, 3)]); return { o, a: o.indexOf(ans) }; };
TB_BANK.dimensions = {
  g: [
    { lv: 1, f(R) { const q = R.pick(Object.keys(Q)), { o, a } = four(R, dimStr(Q[q]), Object.keys(Q).map(k => dimStr(Q[k])));
      return { q: ['q0', { q: ['qn.' + q] }], o, a, h: ['h0'], st: [['s0.' + q], ['rt', { r: dimStr(Q[q]) }]] }; } },
    { lv: 1, f(R) { const q = R.pick(Object.keys(Q)), { o, a } = four(R, 'qn.' + q, Object.keys(Q).filter(k => !same(Q[k], Q[q])).map(k => 'qn.' + k));
      return { q: ['q1', { d: dimStr(Q[q]) }], o, a, h: ['h0'], st: [['s0.' + q], ['qn.' + q]] }; } },
    { lv: 1, f(R) { const k = R.int(1, 8), toSI = R.r() < 0.6, v = toSI ? 18 * k : 5 * k, w = toSI ? 5 * k : 18 * k;
      return { q: [toSI ? 'q2a' : 'q2b', { v }], a: w, u: toSI ? 'm/s' : 'km/h', h: ['h2'], st: [[toSI ? 's2a' : 's2b', { v, w }]] }; } },
    { lv: 2, f(R) { const ks = Object.keys(Q).filter(k => !['length', 'time', 'mass'].includes(k)), X = R.pick(ks), Y = R.pick(['time', 'length', 'speed', 'area', 'mass', 'acc'].filter(k => k !== X)), mul = R.r() < 0.5,
        d = add(Q[X], Q[Y], mul ? 1 : -1), { o, a } = four(R, dimStr(d), [dimStr(add(Q[X], Q[Y], mul ? -1 : 1)), dimStr(add(Q[Y], Q[X], -1)), dimStr(add(Q[X], Q[Y], mul ? 2 : -2)), ...Object.keys(Q).map(k => dimStr(Q[k]))]);
      return { q: [mul ? 'q3m' : 'q3d', { x: ['qn.' + X], y: ['qn.' + Y] }], o, a, h: ['h3'], st: [['s3', { dx: dimStr(Q[X]), op: mul ? '×' : '÷', dy: dimStr(Q[Y]), d: dimStr(d) }]] }; } },
    { lv: 2, f(R) { const q = R.pick(['force', 'energy', 'pressure', 'density', 'mom', 'acc']), d = Q[q], e = -3 * d[0] - 2 * d[1];
        let n1s, n2; if (e > 0) { const k = R.pick([1.2, 2.5, 7.8, 0.9, 1.5]); n1s = String(k); n2 = rd(k * Math.pow(10, e)); }
        else { const k = R.pick([2, 3, 4.5, 6, 8]), x = -e; n2 = k; n1s = x >= 3 ? k + ' × 10' + sup(x) : String(rd(k * Math.pow(10, x))); }
      return { q: ['q4', { n1: n1s, u1: unitStr(SYSN, d), q: ['qn.' + q], u2: unitStr(SIN, d) }], a: n2, u: unitStr(SIN, d), h: ['h4'],
        st: [['s4a', { sa: sup(d[0]), sb: sup(d[1]), se: sup(e) }], ['s4b', { n1: n1s, se: sup(e), n2, u2: unitStr(SIN, d) }]] }; } },
    { lv: 2, f(R) { const bad = R.pick(FO.filter(f => !ok(f))), good = R.shuffle(FO.filter(f => ok(f) && f[1][0][0] !== bad[1][0][0])).slice(0, 3), o = R.shuffle([bad, ...good]);
      return { q: ['q5'], o: o.map(f => f[0]), a: o.indexOf(bad), h: ['h5'], st: [['s5', { f: bad[0], l: dimStr(dimOf(bad[1])), d: bad[2].map(t => dimStr(dimOf(t))).join(', ') }]] }; } },
    { lv: 3, f(R) { const c = R.pick(Object.keys(EX)), [tg, vars] = EX[c], e = solve(tg, vars), j = R.int(0, vars.length - 1);
      return { q: ['q6.' + c, { w: XYZ[j] }], a: e[j], atol: 1e-6, tol: 0.001, h: ['h6'], st: [['s6a'], ['s6b', { eq: eqs(tg, vars) }], ['s6c', { sol: vars.map((v, i) => XYZ[i] + ' = ' + String(e[i]).replace('-', '−')).join(', ') }]] }; } },
    { lv: 3, f(R) { const q = R.pick(['force', 'energy', 'power', 'pressure', 'mom']), d = Q[q], al = R.pick([2, 4, 5, 10]), be = R.pick([2, 5, 10]), ga = R.pick([2, 5, 10]), n1 = R.pick([10, 20, 50, 100]),
        n2 = rd(n1 * Math.pow(al, -d[0]) * Math.pow(be, -d[1]) * Math.pow(ga, -d[2]));
      return { q: ['q7', { al, be, ga, q: ['qn.' + q], n1, u: unitStr(SIN, d) }], a: n2, sf: 4, tol: 0.005, h: ['h7'], st: [['s7a', { d: dimStr(d) }], ['s7', { n1, al, be, ga, sa: sup(-d[0]), sb: sup(-d[1]), sc: sup(-d[2]), n2 }]] }; } },
  ],
  c: [
    { q: 'c1q', o: ['c1a', 'c1b', 'c1c', 'c1d'], a: 0, e: 'c1e' },
    { q: 'c2q', o: ['c2a', 'c2b', 'c2c', 'c2d'], a: 2, e: 'c2e' },
    { q: 'c3q', o: ['c3a', 'c3b', 'c3c', 'c3d'], a: 1, e: 'c3e' },
    { q: 'c4q', o: ['c4a', 'c4b', 'c4c', 'c4d'], a: 3, e: 'c4e' },
  ],
  s: {
    en: { ...M,
      q0: 'What is the dimensional formula of {q}?', q1: 'Which quantity has the dimensional formula {d}?', h0: 'Write the quantity from its defining formula, then replace each base quantity by M, L or T.',
      q2a: 'A bus travels at {v} km/h. What is its speed in m/s?', q2b: 'A cyclist rides at {v} m/s. What is the speed in km/h?', h2: '1 km = 1000 m and 1 h = 3600 s, so 1 km/h = 1 ÷ 3.6 m/s.',
      q3m: 'What are the dimensions of ({x}) × ({y})?', q3d: 'What are the dimensions of ({x}) ÷ ({y})?', h3: 'Multiplying adds the powers of M, L and T; dividing subtracts them.',
      q4: 'Convert {n1} {u1} into SI units ({u2}). The quantity is {q}.', h4: '1 g = 10⁻³ kg and 1 cm = 10⁻² m. Raise each factor to the power the quantity has.',
      q5: 'Which of these formulas is dimensionally wrong?', h5: 'Every term added or equated must have the same dimensions. Check each term.', s5: '{f}: left side {l}, right side {d}. The dimensions do not match.',
      'q6.pend': 'The period T of a pendulum depends on its length L and on g: T = k Lˣ gʸ (k is a pure number). Use dimensions to find {w}.', 'q6.spring': 'The period T of a mass m on a spring of spring constant k depends on them as T = C mˣ kʸ (C is a pure number). Use dimensions to find {w}.',
      'q6.string': 'The speed v of a wave on a string depends on the tension F and the mass per unit length μ: v = C Fˣ μʸ. Use dimensions to find {w}.', 'q6.ke': 'The kinetic energy E of a body depends on its mass m and speed v: E = C mˣ vʸ. Use dimensions to find {w}.',
      'q6.cent': 'The force F needed to keep a mass m moving in a circle of radius r at speed v is F = C mˣ vʸ rᶻ. Use dimensions to find {w}.', h6: 'Write both sides in M, L and T, then make the powers of M, L and T equal on both sides.', s6a: 'Compare the powers of M, L and T on both sides:',
      q7: 'In a new system the unit of mass is {al} kg, of length {be} m and of time {ga} s. A quantity ({q}) is {n1} {u} in SI units. What is its value in the new units?', h7: 'n₂ = n₁ × (M₁/M₂)ᵃ (L₁/L₂)ᵇ (T₁/T₂)ᶜ, where a, b, c are the powers in its dimensional formula.', s7a: 'Its dimensional formula is {d}.',
      'qn.mass': 'mass', 'qn.length': 'length', 'qn.time': 'time', 'qn.area': 'area', 'qn.volume': 'volume', 'qn.speed': 'speed', 'qn.acc': 'acceleration', 'qn.mom': 'momentum', 'qn.force': 'force', 'qn.energy': 'energy or work', 'qn.power': 'power', 'qn.pressure': 'pressure or stress', 'qn.density': 'density', 'qn.freq': 'frequency',
      's0.mass': 'Mass is a base quantity.', 's0.length': 'Length is a base quantity.', 's0.time': 'Time is a base quantity.', 's0.area': 'Area = length × length.', 's0.volume': 'Volume = length × length × length.', 's0.speed': 'Speed = distance ÷ time.', 's0.acc': 'Acceleration = change in velocity ÷ time.', 's0.mom': 'Momentum = mass × velocity.', 's0.force': 'Force = mass × acceleration.', 's0.energy': 'Work = force × distance.', 's0.power': 'Power = work ÷ time.', 's0.pressure': 'Pressure = force ÷ area.', 's0.density': 'Density = mass ÷ volume.', 's0.freq': 'Frequency = 1 ÷ time period.',
      c1q: 'Which pair has the same dimensions?', c1a: 'Work and torque', c1b: 'Force and energy', c1c: 'Power and energy', c1d: 'Pressure and force', c1e: 'Work and torque are both force × distance: [M L² T⁻²]. Having the same dimensions does not make them the same physical quantity.',
      c2q: 'A formula is dimensionally correct. What can you say?', c2a: 'It must be physically correct', c2b: 'It must be wrong', c2c: 'It may be correct; dimensions cannot prove it', c2d: 'It has no numerical constants', c2e: 'A dimension check can only show that a formula is wrong. A correct-looking formula may still have the wrong number in it (for example ½ missing).',
      c3q: 'What can dimensional analysis NOT give you?', c3a: 'How to convert a value between unit systems', c3b: 'Pure numbers in a formula, such as 2π or ½', c3c: 'A check that a formula is consistent', c3d: 'How a quantity depends on three others', c3e: 'Pure numbers have no dimensions, so dimensional analysis cannot find them. They come from experiment or full theory.',
      c4q: 'Why can you not add a length to a time?', c4a: 'Because their units are both SI units', c4b: 'Because the numbers would be too big', c4c: 'You can, if you use the same number of significant figures', c4d: 'Only quantities with the same dimensions can be added or compared', c4e: 'Terms that are added, subtracted or equated must have the same dimensions: 3 m + 2 s has no meaning.',
    },
    es: { ...M,
      q0: '¿Cuál es la fórmula dimensional de {q}?', q1: '¿Qué magnitud tiene la fórmula dimensional {d}?', h0: 'Escribe la magnitud con su fórmula de definición y cambia cada magnitud fundamental por M, L o T.',
      q2a: 'Un autobús va a {v} km/h. ¿Cuál es su rapidez en m/s?', q2b: 'Una ciclista va a {v} m/s. ¿Cuál es su rapidez en km/h?', h2: '1 km = 1000 m y 1 h = 3600 s, así que 1 km/h = 1 ÷ 3.6 m/s.',
      q3m: '¿Cuáles son las dimensiones de ({x}) × ({y})?', q3d: '¿Cuáles son las dimensiones de ({x}) ÷ ({y})?', h3: 'Al multiplicar se suman los exponentes de M, L y T; al dividir se restan.',
      q4: 'Convierte {n1} {u1} a unidades del SI ({u2}). La magnitud es: {q}.', h4: '1 g = 10⁻³ kg y 1 cm = 10⁻² m. Eleva cada factor al exponente que tiene la magnitud.',
      q5: '¿Cuál de estas fórmulas es dimensionalmente incorrecta?', h5: 'Todos los términos que se suman o se igualan deben tener las mismas dimensiones. Revisa cada término.', s5: '{f}: lado izquierdo {l}, lado derecho {d}. Las dimensiones no coinciden.',
      'q6.pend': 'El período T de un péndulo depende de su longitud L y de g: T = k Lˣ gʸ (k es un número puro). Usa dimensiones para hallar {w}.', 'q6.spring': 'El período T de una masa m en un resorte de constante k depende de ellas como T = C mˣ kʸ (C es un número puro). Usa dimensiones para hallar {w}.',
      'q6.string': 'La rapidez v de una onda en una cuerda depende de la tensión F y de la masa por unidad de longitud μ: v = C Fˣ μʸ. Usa dimensiones para hallar {w}.', 'q6.ke': 'La energía cinética E de un cuerpo depende de su masa m y su rapidez v: E = C mˣ vʸ. Usa dimensiones para hallar {w}.',
      'q6.cent': 'La fuerza F para mantener una masa m en un círculo de radio r a rapidez v es F = C mˣ vʸ rᶻ. Usa dimensiones para hallar {w}.', h6: 'Escribe los dos lados en M, L y T e iguala los exponentes de M, L y T.', s6a: 'Iguala los exponentes de M, L y T en los dos lados:',
      q7: 'En un sistema nuevo, la unidad de masa es {al} kg, la de longitud {be} m y la de tiempo {ga} s. Una magnitud ({q}) vale {n1} {u} en el SI. ¿Cuánto vale en las unidades nuevas?', h7: 'n₂ = n₁ × (M₁/M₂)ᵃ (L₁/L₂)ᵇ (T₁/T₂)ᶜ, donde a, b, c son los exponentes de su fórmula dimensional.', s7a: 'Su fórmula dimensional es {d}.',
      'qn.mass': 'masa', 'qn.length': 'longitud', 'qn.time': 'tiempo', 'qn.area': 'área', 'qn.volume': 'volumen', 'qn.speed': 'rapidez', 'qn.acc': 'aceleración', 'qn.mom': 'cantidad de movimiento', 'qn.force': 'fuerza', 'qn.energy': 'energía o trabajo', 'qn.power': 'potencia', 'qn.pressure': 'presión o esfuerzo', 'qn.density': 'densidad', 'qn.freq': 'frecuencia',
      's0.mass': 'La masa es una magnitud fundamental.', 's0.length': 'La longitud es una magnitud fundamental.', 's0.time': 'El tiempo es una magnitud fundamental.', 's0.area': 'Área = longitud × longitud.', 's0.volume': 'Volumen = longitud × longitud × longitud.', 's0.speed': 'Rapidez = distancia ÷ tiempo.', 's0.acc': 'Aceleración = cambio de velocidad ÷ tiempo.', 's0.mom': 'Cantidad de movimiento = masa × velocidad.', 's0.force': 'Fuerza = masa × aceleración.', 's0.energy': 'Trabajo = fuerza × distancia.', 's0.power': 'Potencia = trabajo ÷ tiempo.', 's0.pressure': 'Presión = fuerza ÷ área.', 's0.density': 'Densidad = masa ÷ volumen.', 's0.freq': 'Frecuencia = 1 ÷ período.',
      c1q: '¿Qué pareja tiene las mismas dimensiones?', c1a: 'Trabajo y momento de una fuerza', c1b: 'Fuerza y energía', c1c: 'Potencia y energía', c1d: 'Presión y fuerza', c1e: 'Trabajo y momento de una fuerza son fuerza × distancia: [M L² T⁻²]. Tener las mismas dimensiones no las hace la misma magnitud física.',
      c2q: 'Una fórmula es dimensionalmente correcta. ¿Qué puedes decir?', c2a: 'Tiene que ser físicamente correcta', c2b: 'Tiene que ser incorrecta', c2c: 'Puede ser correcta; las dimensiones no lo prueban', c2d: 'No tiene constantes numéricas', c2e: 'La comprobación dimensional solo demuestra que una fórmula está mal. Una fórmula que la pasa aún puede tener un número equivocado (por ejemplo, faltar ½).',
      c3q: '¿Qué NO puede darte el análisis dimensional?', c3a: 'Cómo convertir un valor entre sistemas de unidades', c3b: 'Números puros de una fórmula, como 2π o ½', c3c: 'Una comprobación de que una fórmula es coherente', c3d: 'Cómo depende una magnitud de otras tres', c3e: 'Los números puros no tienen dimensiones, así que el análisis dimensional no los encuentra. Salen del experimento o de la teoría completa.',
      c4q: '¿Por qué no se puede sumar una longitud y un tiempo?', c4a: 'Porque las dos unidades son del SI', c4b: 'Porque los números serían muy grandes', c4c: 'Sí se puede, con las mismas cifras significativas', c4d: 'Solo se pueden sumar o comparar magnitudes con las mismas dimensiones', c4e: 'Los términos que se suman, restan o igualan deben tener las mismas dimensiones: 3 m + 2 s no tiene sentido.',
    },
    hi: { ...M,
      q0: '{q} का विमीय सूत्र क्या है?', q1: 'किस राशि का विमीय सूत्र {d} है?', h0: 'राशि को उसके परिभाषा सूत्र से लिखिए, फिर हर मूल राशि की जगह M, L या T रखिए।',
      q2a: 'एक बस {v} km/h से चलती है। m/s में उसकी चाल कितनी है?', q2b: 'एक साइकिल सवार {v} m/s से चलती है। km/h में चाल कितनी है?', h2: '1 km = 1000 m और 1 h = 3600 s, इसलिए 1 km/h = 1 ÷ 3.6 m/s।',
      q3m: '({x}) × ({y}) की विमाएँ क्या हैं?', q3d: '({x}) ÷ ({y}) की विमाएँ क्या हैं?', h3: 'गुणा करने पर M, L और T की घातें जुड़ती हैं; भाग देने पर घटती हैं।',
      q4: '{n1} {u1} ({q}) को अंतरराष्ट्रीय पद्धति के मात्रकों ({u2}) में बदलिए।', h4: '1 g = 10⁻³ kg और 1 cm = 10⁻² m। हर गुणक को राशि की घात तक उठाइए।',
      q5: 'इनमें से कौन-सा सूत्र विमीय रूप से गलत है?', h5: 'जोड़े जाने वाले या बराबर रखे जाने वाले हर पद की विमा समान होनी चाहिए। हर पद जाँचिए।', s5: '{f}: बायाँ पक्ष {l}, दायाँ पक्ष {d}। विमाएँ मेल नहीं खातीं।',
      'q6.pend': 'लोलक का आवर्तकाल T उसकी लंबाई L और g पर निर्भर है: T = k Lˣ gʸ (k एक शुद्ध संख्या है)। विमाओं से {w} निकालिए।', 'q6.spring': 'कमानी नियतांक k वाली कमानी पर द्रव्यमान m का आवर्तकाल T = C mˣ kʸ है (C एक शुद्ध संख्या है)। विमाओं से {w} निकालिए।',
      'q6.string': 'डोरी पर तरंग की चाल v तनाव F और प्रति एकांक लंबाई द्रव्यमान μ पर निर्भर है: v = C Fˣ μʸ। विमाओं से {w} निकालिए।', 'q6.ke': 'किसी पिंड की गतिज ऊर्जा E उसके द्रव्यमान m और चाल v पर निर्भर है: E = C mˣ vʸ। विमाओं से {w} निकालिए।',
      'q6.cent': 'द्रव्यमान m को त्रिज्या r के वृत्त में चाल v से घुमाने के लिए आवश्यक बल F = C mˣ vʸ rᶻ है। विमाओं से {w} निकालिए।', h6: 'दोनों पक्षों को M, L और T में लिखिए, फिर दोनों ओर M, L और T की घातें बराबर कीजिए।', s6a: 'दोनों पक्षों में M, L और T की घातें बराबर कीजिए:',
      q7: 'एक नई पद्धति में द्रव्यमान का मात्रक {al} kg, लंबाई का {be} m और समय का {ga} s है। एक {q} अंतरराष्ट्रीय पद्धति में {n1} {u} है। नए मात्रकों में उसका मान कितना है?', h7: 'n₂ = n₁ × (M₁/M₂)ᵃ (L₁/L₂)ᵇ (T₁/T₂)ᶜ, जहाँ a, b, c उसके विमीय सूत्र की घातें हैं।', s7a: 'उसका विमीय सूत्र {d} है।',
      'qn.mass': 'द्रव्यमान', 'qn.length': 'लंबाई', 'qn.time': 'समय', 'qn.area': 'क्षेत्रफल', 'qn.volume': 'आयतन', 'qn.speed': 'चाल', 'qn.acc': 'त्वरण', 'qn.mom': 'संवेग', 'qn.force': 'बल', 'qn.energy': 'ऊर्जा या कार्य', 'qn.power': 'शक्ति', 'qn.pressure': 'दाब या प्रतिबल', 'qn.density': 'घनत्व', 'qn.freq': 'आवृत्ति',
      's0.mass': 'द्रव्यमान एक मूल राशि है।', 's0.length': 'लंबाई एक मूल राशि है।', 's0.time': 'समय एक मूल राशि है।', 's0.area': 'क्षेत्रफल = लंबाई × लंबाई।', 's0.volume': 'आयतन = लंबाई × लंबाई × लंबाई।', 's0.speed': 'चाल = दूरी ÷ समय।', 's0.acc': 'त्वरण = वेग में परिवर्तन ÷ समय।', 's0.mom': 'संवेग = द्रव्यमान × वेग।', 's0.force': 'बल = द्रव्यमान × त्वरण।', 's0.energy': 'कार्य = बल × दूरी।', 's0.power': 'शक्ति = कार्य ÷ समय।', 's0.pressure': 'दाब = बल ÷ क्षेत्रफल।', 's0.density': 'घनत्व = द्रव्यमान ÷ आयतन।', 's0.freq': 'आवृत्ति = 1 ÷ आवर्तकाल।',
      c1q: 'किस जोड़ी की विमाएँ समान हैं?', c1a: 'कार्य और बल आघूर्ण', c1b: 'बल और ऊर्जा', c1c: 'शक्ति और ऊर्जा', c1d: 'दाब और बल', c1e: 'कार्य और बल आघूर्ण दोनों बल × दूरी हैं: [M L² T⁻²]। समान विमाएँ होने से वे एक ही भौतिक राशि नहीं बन जाते।',
      c2q: 'एक सूत्र विमीय रूप से सही है। आप क्या कह सकते हैं?', c2a: 'वह भौतिक रूप से भी सही होगा', c2b: 'वह गलत होगा', c2c: 'वह सही हो सकता है; विमाएँ इसे सिद्ध नहीं करतीं', c2d: 'उसमें कोई संख्यात्मक नियतांक नहीं है', c2e: 'विमीय जाँच केवल यह दिखा सकती है कि सूत्र गलत है। जाँच पास करने वाले सूत्र में भी संख्या गलत हो सकती है (जैसे ½ छूट जाना)।',
      c3q: 'विमीय विश्लेषण से क्या नहीं मिल सकता?', c3a: 'मात्रक पद्धतियों के बीच मान कैसे बदलें', c3b: 'सूत्र की शुद्ध संख्याएँ, जैसे 2π या ½', c3c: 'सूत्र की संगति की जाँच', c3d: 'कोई राशि तीन अन्य पर कैसे निर्भर है', c3e: 'शुद्ध संख्याओं की कोई विमा नहीं होती, इसलिए विमीय विश्लेषण उन्हें नहीं निकाल सकता। वे प्रयोग या पूरे सिद्धांत से मिलती हैं।',
      c4q: 'लंबाई में समय क्यों नहीं जोड़ सकते?', c4a: 'क्योंकि दोनों अंतरराष्ट्रीय मात्रक हैं', c4b: 'क्योंकि संख्याएँ बहुत बड़ी हो जाएँगी', c4c: 'जोड़ सकते हैं, यदि सार्थक अंक समान हों', c4d: 'केवल समान विमा वाली राशियाँ जोड़ी या तुलना की जा सकती हैं', c4e: 'जोड़े, घटाए या बराबर रखे जाने वाले पदों की विमा समान होनी चाहिए: 3 m + 2 s का कोई अर्थ नहीं।',
    },
    te: { ...M,
      q0: '{q} మితి సూత్రం ఏది?', q1: 'ఏ రాశికి మితి సూత్రం {d}?', h0: 'రాశిని దాని నిర్వచన సూత్రంతో రాసి, ప్రతి ప్రాథమిక రాశికి బదులుగా M, L లేదా T ఉంచండి.',
      q2a: 'ఒక బస్సు {v} km/h తో వెళ్తోంది. m/s లో దాని వడి ఎంత?', q2b: 'ఒక సైకిలిస్టు {v} m/s తో వెళ్తోంది. km/h లో వడి ఎంత?', h2: '1 km = 1000 m, 1 h = 3600 s, కాబట్టి 1 km/h = 1 ÷ 3.6 m/s.',
      q3m: '({x}) × ({y}) మితులు ఏవి?', q3d: '({x}) ÷ ({y}) మితులు ఏవి?', h3: 'గుణిస్తే M, L, T ఘాతాలు కలుస్తాయి; భాగిస్తే తీసివేయబడతాయి.',
      q4: '{n1} {u1} ({q}) ను అంతర్జాతీయ ప్రమాణాల్లోకి ({u2}) మార్చండి.', h4: '1 g = 10⁻³ kg, 1 cm = 10⁻² m. ప్రతి గుణకాన్ని రాశికి ఉన్న ఘాతానికి పెంచండి.',
      q5: 'వీటిలో మితీయంగా తప్పు సూత్రం ఏది?', h5: 'కలిపే లేదా సమానం చేసే ప్రతి పదానికి ఒకే మితులు ఉండాలి. ప్రతి పదాన్ని సరిచూడండి.', s5: '{f}: ఎడమవైపు {l}, కుడివైపు {d}. మితులు సరిపోలవు.',
      'q6.pend': 'లోలకం ఆవర్తన కాలం T దాని పొడవు L, g లపై ఆధారపడుతుంది: T = k Lˣ gʸ (k శుద్ధ సంఖ్య). మితులతో {w} కనుగొనండి.', 'q6.spring': 'స్ప్రింగ్ స్థిరాంకం k ఉన్న స్ప్రింగ్‌పై ద్రవ్యరాశి m ఆవర్తన కాలం T = C mˣ kʸ (C శుద్ధ సంఖ్య). మితులతో {w} కనుగొనండి.',
      'q6.string': 'తీగపై తరంగ వడి v తన్యత F, ఏకాంక పొడవుకు ద్రవ్యరాశి μ లపై ఆధారపడుతుంది: v = C Fˣ μʸ. మితులతో {w} కనుగొనండి.', 'q6.ke': 'ఒక వస్తువు గతిజ శక్తి E దాని ద్రవ్యరాశి m, వడి v లపై ఆధారపడుతుంది: E = C mˣ vʸ. మితులతో {w} కనుగొనండి.',
      'q6.cent': 'ద్రవ్యరాశి m ను వ్యాసార్థం r వృత్తంలో వడి v తో తిప్పడానికి కావలసిన బలం F = C mˣ vʸ rᶻ. మితులతో {w} కనుగొనండి.', h6: 'రెండు వైపులా M, L, T లలో రాసి, M, L, T ఘాతాలను సమానం చేయండి.', s6a: 'రెండు వైపులా M, L, T ఘాతాలను సమానం చేయండి:',
      q7: 'ఒక కొత్త వ్యవస్థలో ద్రవ్యరాశి ప్రమాణం {al} kg, పొడవు ప్రమాణం {be} m, కాల ప్రమాణం {ga} s. ఒక {q} అంతర్జాతీయ ప్రమాణాల్లో {n1} {u}. కొత్త ప్రమాణాల్లో దాని విలువ ఎంత?', h7: 'n₂ = n₁ × (M₁/M₂)ᵃ (L₁/L₂)ᵇ (T₁/T₂)ᶜ, ఇక్కడ a, b, c దాని మితి సూత్రంలోని ఘాతాలు.', s7a: 'దాని మితి సూత్రం {d}.',
      'qn.mass': 'ద్రవ్యరాశి', 'qn.length': 'పొడవు', 'qn.time': 'కాలం', 'qn.area': 'వైశాల్యం', 'qn.volume': 'ఘనపరిమాణం', 'qn.speed': 'వడి', 'qn.acc': 'త్వరణం', 'qn.mom': 'ద్రవ్యవేగం', 'qn.force': 'బలం', 'qn.energy': 'శక్తి లేదా పని', 'qn.power': 'సామర్థ్యం', 'qn.pressure': 'పీడనం లేదా ప్రతిబలం', 'qn.density': 'సాంద్రత', 'qn.freq': 'పౌనఃపున్యం',
      's0.mass': 'ద్రవ్యరాశి ఒక ప్రాథమిక రాశి.', 's0.length': 'పొడవు ఒక ప్రాథమిక రాశి.', 's0.time': 'కాలం ఒక ప్రాథమిక రాశి.', 's0.area': 'వైశాల్యం = పొడవు × పొడవు.', 's0.volume': 'ఘనపరిమాణం = పొడవు × పొడవు × పొడవు.', 's0.speed': 'వడి = దూరం ÷ కాలం.', 's0.acc': 'త్వరణం = వేగంలో మార్పు ÷ కాలం.', 's0.mom': 'ద్రవ్యవేగం = ద్రవ్యరాశి × వేగం.', 's0.force': 'బలం = ద్రవ్యరాశి × త్వరణం.', 's0.energy': 'పని = బలం × దూరం.', 's0.power': 'సామర్థ్యం = పని ÷ కాలం.', 's0.pressure': 'పీడనం = బలం ÷ వైశాల్యం.', 's0.density': 'సాంద్రత = ద్రవ్యరాశి ÷ ఘనపరిమాణం.', 's0.freq': 'పౌనఃపున్యం = 1 ÷ ఆవర్తన కాలం.',
      c1q: 'ఏ జతకు ఒకే మితులు ఉన్నాయి?', c1a: 'పని, టార్క్', c1b: 'బలం, శక్తి', c1c: 'సామర్థ్యం, శక్తి', c1d: 'పీడనం, బలం', c1e: 'పని, టార్క్ రెండూ బలం × దూరం: [M L² T⁻²]. ఒకే మితులు ఉన్నంత మాత్రాన అవి ఒకే భౌతిక రాశి కావు.',
      c2q: 'ఒక సూత్రం మితీయంగా సరైనది. ఏమి చెప్పగలం?', c2a: 'అది భౌతికంగా కూడా సరైనదే', c2b: 'అది తప్పు', c2c: 'అది సరైనది కావచ్చు; మితులు దానిని నిరూపించవు', c2d: 'దానిలో సంఖ్యా స్థిరాంకాలు ఉండవు', c2e: 'మితి పరీక్ష సూత్రం తప్పని మాత్రమే చూపగలదు. పరీక్షలో నెగ్గిన సూత్రంలోనూ సంఖ్య తప్పు ఉండవచ్చు (ఉదా. ½ వదిలేయడం).',
      c3q: 'మితీయ విశ్లేషణ ఏది ఇవ్వలేదు?', c3a: 'ప్రమాణ వ్యవస్థల మధ్య విలువను ఎలా మార్చాలి', c3b: 'సూత్రంలోని శుద్ధ సంఖ్యలు, 2π లేదా ½ వంటివి', c3c: 'సూత్రం సుసంగతంగా ఉందో లేదో సరిచూపు', c3d: 'ఒక రాశి మరో మూడింటిపై ఎలా ఆధారపడుతుంది', c3e: 'శుద్ధ సంఖ్యలకు మితులు లేవు, కాబట్టి మితీయ విశ్లేషణ వాటిని కనుగొనలేదు. అవి ప్రయోగం లేదా పూర్తి సిద్ధాంతం నుండి వస్తాయి.',
      c4q: 'పొడవుకు కాలాన్ని ఎందుకు కలపలేము?', c4a: 'రెండూ అంతర్జాతీయ ప్రమాణాలు కాబట్టి', c4b: 'సంఖ్యలు చాలా పెద్దవి అవుతాయి కాబట్టి', c4c: 'సార్థక అంకెలు ఒకటే అయితే కలపవచ్చు', c4d: 'ఒకే మితులు ఉన్న రాశులను మాత్రమే కలపవచ్చు లేదా పోల్చవచ్చు', c4e: 'కలిపే, తీసివేసే లేదా సమానం చేసే పదాలకు ఒకే మితులు ఉండాలి: 3 m + 2 s కు అర్థం లేదు.',
    },
    ta: { ...M,
      q0: '{q} இன் பரிமாண வாய்பாடு என்ன?', q1: 'எந்த அளவின் பரிமாண வாய்பாடு {d}?', h0: 'அளவை அதன் வரையறைச் சூத்திரத்தால் எழுதி, ஒவ்வொரு அடிப்படை அளவுக்கும் பதிலாக M, L அல்லது T இடுங்கள்.',
      q2a: 'ஒரு பேருந்து {v} km/h வேகத்தில் செல்கிறது. m/s இல் அதன் வேகம் எவ்வளவு?', q2b: 'ஒரு மிதிவண்டி ஓட்டுநர் {v} m/s வேகத்தில் செல்கிறார். km/h இல் வேகம் எவ்வளவு?', h2: '1 km = 1000 m, 1 h = 3600 s, எனவே 1 km/h = 1 ÷ 3.6 m/s.',
      q3m: '({x}) × ({y}) இன் பரிமாணங்கள் என்ன?', q3d: '({x}) ÷ ({y}) இன் பரிமாணங்கள் என்ன?', h3: 'பெருக்கினால் M, L, T அடுக்குகள் கூடும்; வகுத்தால் கழியும்.',
      q4: '{n1} {u1} ({q}) ஐப் பன்னாட்டு அலகுகளுக்கு ({u2}) மாற்றுங்கள்.', h4: '1 g = 10⁻³ kg, 1 cm = 10⁻² m. ஒவ்வொரு காரணியையும் அளவின் அடுக்குக்கு உயர்த்துங்கள்.',
      q5: 'இவற்றில் பரிமாண முறையில் தவறான சூத்திரம் எது?', h5: 'கூட்டப்படும் அல்லது சமப்படுத்தப்படும் ஒவ்வொரு உறுப்புக்கும் ஒரே பரிமாணம் இருக்க வேண்டும். ஒவ்வொரு உறுப்பையும் சரிபாருங்கள்.', s5: '{f}: இடப்பக்கம் {l}, வலப்பக்கம் {d}. பரிமாணங்கள் பொருந்தவில்லை.',
      'q6.pend': 'ஊசலின் அலைவுநேரம் T அதன் நீளம் L, g ஆகியவற்றைச் சார்ந்தது: T = k Lˣ gʸ (k ஒரு தூய எண்). பரிமாணங்களால் {w} ஐக் காணுங்கள்.', 'q6.spring': 'சுருள்வில் மாறிலி k உள்ள சுருள்வில்லில் நிறை m இன் அலைவுநேரம் T = C mˣ kʸ (C ஒரு தூய எண்). பரிமாணங்களால் {w} ஐக் காணுங்கள்.',
      'q6.string': 'கம்பியில் அலையின் வேகம் v இழுவிசை F, ஓரலகு நீள நிறை μ ஆகியவற்றைச் சார்ந்தது: v = C Fˣ μʸ. பரிமாணங்களால் {w} ஐக் காணுங்கள்.', 'q6.ke': 'ஒரு பொருளின் இயக்க ஆற்றல் E அதன் நிறை m, வேகம் v ஆகியவற்றைச் சார்ந்தது: E = C mˣ vʸ. பரிமாணங்களால் {w} ஐக் காணுங்கள்.',
      'q6.cent': 'நிறை m ஐ ஆரம் r உள்ள வட்டத்தில் வேகம் v உடன் இயக்கத் தேவையான விசை F = C mˣ vʸ rᶻ. பரிமாணங்களால் {w} ஐக் காணுங்கள்.', h6: 'இரு பக்கங்களையும் M, L, T இல் எழுதி, M, L, T அடுக்குகளைச் சமப்படுத்துங்கள்.', s6a: 'இரு பக்கங்களிலும் M, L, T அடுக்குகளைச் சமப்படுத்துங்கள்:',
      q7: 'ஒரு புதிய முறையில் நிறையின் அலகு {al} kg, நீளத்தின் அலகு {be} m, காலத்தின் அலகு {ga} s. ஒரு {q} பன்னாட்டு அலகுகளில் {n1} {u}. புதிய அலகுகளில் அதன் மதிப்பு என்ன?', h7: 'n₂ = n₁ × (M₁/M₂)ᵃ (L₁/L₂)ᵇ (T₁/T₂)ᶜ; இங்கு a, b, c அதன் பரிமாண வாய்பாட்டின் அடுக்குகள்.', s7a: 'அதன் பரிமாண வாய்பாடு {d}.',
      'qn.mass': 'நிறை', 'qn.length': 'நீளம்', 'qn.time': 'காலம்', 'qn.area': 'பரப்பு', 'qn.volume': 'கனஅளவு', 'qn.speed': 'வேகம்', 'qn.acc': 'முடுக்கம்', 'qn.mom': 'உந்தம்', 'qn.force': 'விசை', 'qn.energy': 'ஆற்றல் அல்லது வேலை', 'qn.power': 'திறன்', 'qn.pressure': 'அழுத்தம் அல்லது தகைவு', 'qn.density': 'அடர்த்தி', 'qn.freq': 'அதிர்வெண்',
      's0.mass': 'நிறை ஓர் அடிப்படை அளவு.', 's0.length': 'நீளம் ஓர் அடிப்படை அளவு.', 's0.time': 'காலம் ஓர் அடிப்படை அளவு.', 's0.area': 'பரப்பு = நீளம் × நீளம்.', 's0.volume': 'கனஅளவு = நீளம் × நீளம் × நீளம்.', 's0.speed': 'வேகம் = தொலைவு ÷ காலம்.', 's0.acc': 'முடுக்கம் = திசைவேக மாற்றம் ÷ காலம்.', 's0.mom': 'உந்தம் = நிறை × திசைவேகம்.', 's0.force': 'விசை = நிறை × முடுக்கம்.', 's0.energy': 'வேலை = விசை × தொலைவு.', 's0.power': 'திறன் = வேலை ÷ காலம்.', 's0.pressure': 'அழுத்தம் = விசை ÷ பரப்பு.', 's0.density': 'அடர்த்தி = நிறை ÷ கனஅளவு.', 's0.freq': 'அதிர்வெண் = 1 ÷ அலைவுநேரம்.',
      c1q: 'எந்த இணைக்கு ஒரே பரிமாணம் உள்ளது?', c1a: 'வேலை, திருப்பு விசை', c1b: 'விசை, ஆற்றல்', c1c: 'திறன், ஆற்றல்', c1d: 'அழுத்தம், விசை', c1e: 'வேலையும் திருப்பு விசையும் விசை × தொலைவு: [M L² T⁻²]. ஒரே பரிமாணம் இருப்பதால் அவை ஒரே இயற்பியல் அளவு ஆகிவிடாது.',
      c2q: 'ஒரு சூத்திரம் பரிமாண முறையில் சரியானது. என்ன சொல்லலாம்?', c2a: 'அது இயற்பியல் ரீதியாகவும் சரியானதே', c2b: 'அது தவறானது', c2c: 'அது சரியாக இருக்கலாம்; பரிமாணங்கள் அதை நிரூபிக்காது', c2d: 'அதில் எண் மாறிலிகள் இல்லை', c2e: 'பரிமாணச் சோதனை ஒரு சூத்திரம் தவறு என்பதை மட்டுமே காட்டும். சோதனையில் தேறிய சூத்திரத்திலும் எண் தவறாக இருக்கலாம் (எ.கா. ½ விடுபடுதல்).',
      c3q: 'பரிமாணப் பகுப்பாய்வு எதைத் தர முடியாது?', c3a: 'அலகு முறைகளுக்கு இடையே மதிப்பை மாற்றும் வழி', c3b: 'சூத்திரத்தில் உள்ள தூய எண்கள், 2π அல்லது ½ போன்றவை', c3c: 'சூத்திரம் ஒத்திசைவானதா என்ற சரிபார்ப்பு', c3d: 'ஓர் அளவு மூன்று பிறவற்றைச் சார்ந்திருக்கும் விதம்', c3e: 'தூய எண்களுக்குப் பரிமாணம் இல்லை, எனவே பரிமாணப் பகுப்பாய்வு அவற்றைக் காண முடியாது. அவை சோதனை அல்லது முழுக் கோட்பாட்டிலிருந்து வருகின்றன.',
      c4q: 'நீளத்துடன் காலத்தை ஏன் கூட்ட முடியாது?', c4a: 'இரண்டும் பன்னாட்டு அலகுகள் என்பதால்', c4b: 'எண்கள் மிகப் பெரியதாகிவிடும் என்பதால்', c4c: 'முக்கிய எண்ணுருக்கள் ஒன்றாக இருந்தால் கூட்டலாம்', c4d: 'ஒரே பரிமாணம் உள்ள அளவுகளை மட்டுமே கூட்டவோ ஒப்பிடவோ முடியும்', c4e: 'கூட்டப்படும், கழிக்கப்படும் அல்லது சமப்படுத்தப்படும் உறுப்புகளுக்கு ஒரே பரிமாணம் இருக்க வேண்டும்: 3 m + 2 s க்குப் பொருள் இல்லை.',
    },
    kn: { ...M,
      q0: '{q} ಇದರ ಆಯಾಮ ಸೂತ್ರ ಯಾವುದು?', q1: 'ಯಾವ ಪರಿಮಾಣದ ಆಯಾಮ ಸೂತ್ರ {d}?', h0: 'ಪರಿಮಾಣವನ್ನು ಅದರ ವ್ಯಾಖ್ಯಾನ ಸೂತ್ರದಿಂದ ಬರೆದು, ಪ್ರತಿ ಮೂಲ ಪರಿಮಾಣದ ಬದಲು M, L ಅಥವಾ T ಇಡಿ.',
      q2a: 'ಒಂದು ಬಸ್ {v} km/h ನಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. m/s ನಲ್ಲಿ ಅದರ ಜವ ಎಷ್ಟು?', q2b: 'ಒಬ್ಬ ಸೈಕಲ್ ಸವಾರ {v} m/s ನಲ್ಲಿ ಚಲಿಸುತ್ತಾಳೆ. km/h ನಲ್ಲಿ ಜವ ಎಷ್ಟು?', h2: '1 km = 1000 m ಮತ್ತು 1 h = 3600 s, ಆದ್ದರಿಂದ 1 km/h = 1 ÷ 3.6 m/s.',
      q3m: '({x}) × ({y}) ಇದರ ಆಯಾಮಗಳು ಯಾವುವು?', q3d: '({x}) ÷ ({y}) ಇದರ ಆಯಾಮಗಳು ಯಾವುವು?', h3: 'ಗುಣಿಸಿದಾಗ M, L, T ಘಾತಗಳು ಕೂಡುತ್ತವೆ; ಭಾಗಿಸಿದಾಗ ಕಳೆಯುತ್ತವೆ.',
      q4: '{n1} {u1} ({q}) ಅನ್ನು ಅಂತರರಾಷ್ಟ್ರೀಯ ಏಕಮಾನಗಳಿಗೆ ({u2}) ಬದಲಿಸಿ.', h4: '1 g = 10⁻³ kg ಮತ್ತು 1 cm = 10⁻² m. ಪ್ರತಿ ಅಂಶವನ್ನು ಪರಿಮಾಣದ ಘಾತಕ್ಕೆ ಏರಿಸಿ.',
      q5: 'ಇವುಗಳಲ್ಲಿ ಆಯಾಮವಾಗಿ ತಪ್ಪಾದ ಸೂತ್ರ ಯಾವುದು?', h5: 'ಕೂಡಿಸುವ ಅಥವಾ ಸಮೀಕರಿಸುವ ಪ್ರತಿ ಪದಕ್ಕೂ ಒಂದೇ ಆಯಾಮ ಇರಬೇಕು. ಪ್ರತಿ ಪದವನ್ನು ಪರಿಶೀಲಿಸಿ.', s5: '{f}: ಎಡಬದಿ {l}, ಬಲಬದಿ {d}. ಆಯಾಮಗಳು ಹೊಂದುವುದಿಲ್ಲ.',
      'q6.pend': 'ಲೋಲಕದ ಆವರ್ತ ಕಾಲ T ಅದರ ಉದ್ದ L ಮತ್ತು g ಮೇಲೆ ಅವಲಂಬಿತ: T = k Lˣ gʸ (k ಶುದ್ಧ ಸಂಖ್ಯೆ). ಆಯಾಮಗಳಿಂದ {w} ಕಂಡುಹಿಡಿಯಿರಿ.', 'q6.spring': 'ಸ್ಪ್ರಿಂಗ್ ಸ್ಥಿರಾಂಕ k ಇರುವ ಸ್ಪ್ರಿಂಗ್ ಮೇಲಿನ ರಾಶಿ m ಇದರ ಆವರ್ತ ಕಾಲ T = C mˣ kʸ (C ಶುದ್ಧ ಸಂಖ್ಯೆ). ಆಯಾಮಗಳಿಂದ {w} ಕಂಡುಹಿಡಿಯಿರಿ.',
      'q6.string': 'ತಂತಿಯ ಮೇಲಿನ ಅಲೆಯ ಜವ v ಸೆಳೆತ F ಮತ್ತು ಏಕಮಾನ ಉದ್ದದ ರಾಶಿ μ ಮೇಲೆ ಅವಲಂಬಿತ: v = C Fˣ μʸ. ಆಯಾಮಗಳಿಂದ {w} ಕಂಡುಹಿಡಿಯಿರಿ.', 'q6.ke': 'ಒಂದು ವಸ್ತುವಿನ ಚಲನ ಶಕ್ತಿ E ಅದರ ರಾಶಿ m ಮತ್ತು ಜವ v ಮೇಲೆ ಅವಲಂಬಿತ: E = C mˣ vʸ. ಆಯಾಮಗಳಿಂದ {w} ಕಂಡುಹಿಡಿಯಿರಿ.',
      'q6.cent': 'ರಾಶಿ m ಅನ್ನು ತ್ರಿಜ್ಯ r ಇರುವ ವೃತ್ತದಲ್ಲಿ ಜವ v ನಿಂದ ಚಲಿಸಲು ಬೇಕಾದ ಬಲ F = C mˣ vʸ rᶻ. ಆಯಾಮಗಳಿಂದ {w} ಕಂಡುಹಿಡಿಯಿರಿ.', h6: 'ಎರಡೂ ಬದಿಗಳನ್ನು M, L, T ಗಳಲ್ಲಿ ಬರೆದು, M, L, T ಘಾತಗಳನ್ನು ಸಮೀಕರಿಸಿ.', s6a: 'ಎರಡೂ ಬದಿಗಳಲ್ಲಿ M, L, T ಘಾತಗಳನ್ನು ಸಮೀಕರಿಸಿ:',
      q7: 'ಒಂದು ಹೊಸ ಪದ್ಧತಿಯಲ್ಲಿ ರಾಶಿಯ ಏಕಮಾನ {al} kg, ಉದ್ದದ ಏಕಮಾನ {be} m, ಕಾಲದ ಏಕಮಾನ {ga} s. ಒಂದು {q} ಅಂತರರಾಷ್ಟ್ರೀಯ ಏಕಮಾನಗಳಲ್ಲಿ {n1} {u}. ಹೊಸ ಏಕಮಾನಗಳಲ್ಲಿ ಅದರ ಮೌಲ್ಯ ಎಷ್ಟು?', h7: 'n₂ = n₁ × (M₁/M₂)ᵃ (L₁/L₂)ᵇ (T₁/T₂)ᶜ; ಇಲ್ಲಿ a, b, c ಅದರ ಆಯಾಮ ಸೂತ್ರದ ಘಾತಗಳು.', s7a: 'ಅದರ ಆಯಾಮ ಸೂತ್ರ {d}.',
      'qn.mass': 'ರಾಶಿ', 'qn.length': 'ಉದ್ದ', 'qn.time': 'ಕಾಲ', 'qn.area': 'ವಿಸ್ತೀರ್ಣ', 'qn.volume': 'ಗಾತ್ರ', 'qn.speed': 'ಜವ', 'qn.acc': 'ವೇಗೋತ್ಕರ್ಷ', 'qn.mom': 'ಸಂವೇಗ', 'qn.force': 'ಬಲ', 'qn.energy': 'ಶಕ್ತಿ ಅಥವಾ ಕೆಲಸ', 'qn.power': 'ಸಾಮರ್ಥ್ಯ', 'qn.pressure': 'ಒತ್ತಡ ಅಥವಾ ಪ್ರತಿಬಲ', 'qn.density': 'ಸಾಂದ್ರತೆ', 'qn.freq': 'ಆವೃತ್ತಿ',
      's0.mass': 'ರಾಶಿ ಒಂದು ಮೂಲ ಪರಿಮಾಣ.', 's0.length': 'ಉದ್ದ ಒಂದು ಮೂಲ ಪರಿಮಾಣ.', 's0.time': 'ಕಾಲ ಒಂದು ಮೂಲ ಪರಿಮಾಣ.', 's0.area': 'ವಿಸ್ತೀರ್ಣ = ಉದ್ದ × ಉದ್ದ.', 's0.volume': 'ಗಾತ್ರ = ಉದ್ದ × ಉದ್ದ × ಉದ್ದ.', 's0.speed': 'ಜವ = ದೂರ ÷ ಕಾಲ.', 's0.acc': 'ವೇಗೋತ್ಕರ್ಷ = ವೇಗದ ಬದಲಾವಣೆ ÷ ಕಾಲ.', 's0.mom': 'ಸಂವೇಗ = ರಾಶಿ × ವೇಗ.', 's0.force': 'ಬಲ = ರಾಶಿ × ವೇಗೋತ್ಕರ್ಷ.', 's0.energy': 'ಕೆಲಸ = ಬಲ × ದೂರ.', 's0.power': 'ಸಾಮರ್ಥ್ಯ = ಕೆಲಸ ÷ ಕಾಲ.', 's0.pressure': 'ಒತ್ತಡ = ಬಲ ÷ ವಿಸ್ತೀರ್ಣ.', 's0.density': 'ಸಾಂದ್ರತೆ = ರಾಶಿ ÷ ಗಾತ್ರ.', 's0.freq': 'ಆವೃತ್ತಿ = 1 ÷ ಆವರ್ತ ಕಾಲ.',
      c1q: 'ಯಾವ ಜೋಡಿಗೆ ಒಂದೇ ಆಯಾಮಗಳಿವೆ?', c1a: 'ಕೆಲಸ ಮತ್ತು ಟಾರ್ಕ್', c1b: 'ಬಲ ಮತ್ತು ಶಕ್ತಿ', c1c: 'ಸಾಮರ್ಥ್ಯ ಮತ್ತು ಶಕ್ತಿ', c1d: 'ಒತ್ತಡ ಮತ್ತು ಬಲ', c1e: 'ಕೆಲಸ ಮತ್ತು ಟಾರ್ಕ್ ಎರಡೂ ಬಲ × ದೂರ: [M L² T⁻²]. ಒಂದೇ ಆಯಾಮ ಇದ್ದ ಮಾತ್ರಕ್ಕೆ ಅವು ಒಂದೇ ಭೌತ ಪರಿಮಾಣ ಆಗುವುದಿಲ್ಲ.',
      c2q: 'ಒಂದು ಸೂತ್ರ ಆಯಾಮವಾಗಿ ಸರಿಯಾಗಿದೆ. ಏನು ಹೇಳಬಹುದು?', c2a: 'ಅದು ಭೌತಿಕವಾಗಿಯೂ ಸರಿಯೇ', c2b: 'ಅದು ತಪ್ಪು', c2c: 'ಅದು ಸರಿಯಿರಬಹುದು; ಆಯಾಮಗಳು ಅದನ್ನು ಸಾಬೀತುಪಡಿಸುವುದಿಲ್ಲ', c2d: 'ಅದರಲ್ಲಿ ಸಂಖ್ಯಾ ಸ್ಥಿರಾಂಕಗಳಿಲ್ಲ', c2e: 'ಆಯಾಮ ಪರಿಶೀಲನೆ ಸೂತ್ರ ತಪ್ಪು ಎಂದು ಮಾತ್ರ ತೋರಿಸಬಲ್ಲದು. ಪರಿಶೀಲನೆಯಲ್ಲಿ ಗೆದ್ದ ಸೂತ್ರದಲ್ಲೂ ಸಂಖ್ಯೆ ತಪ್ಪಿರಬಹುದು (ಉದಾ. ½ ಬಿಟ್ಟುಹೋಗುವುದು).',
      c3q: 'ಆಯಾಮ ವಿಶ್ಲೇಷಣೆ ಏನನ್ನು ನೀಡಲಾರದು?', c3a: 'ಏಕಮಾನ ಪದ್ಧತಿಗಳ ನಡುವೆ ಮೌಲ್ಯ ಬದಲಿಸುವ ರೀತಿ', c3b: 'ಸೂತ್ರದಲ್ಲಿನ ಶುದ್ಧ ಸಂಖ್ಯೆಗಳು, 2π ಅಥವಾ ½ ಹಾಗೆ', c3c: 'ಸೂತ್ರ ಸುಸಂಗತವೇ ಎಂಬ ಪರಿಶೀಲನೆ', c3d: 'ಒಂದು ಪರಿಮಾಣ ಇತರ ಮೂರರ ಮೇಲೆ ಹೇಗೆ ಅವಲಂಬಿತ', c3e: 'ಶುದ್ಧ ಸಂಖ್ಯೆಗಳಿಗೆ ಆಯಾಮವಿಲ್ಲ, ಆದ್ದರಿಂದ ಆಯಾಮ ವಿಶ್ಲೇಷಣೆ ಅವುಗಳನ್ನು ಕಂಡುಹಿಡಿಯಲಾರದು. ಅವು ಪ್ರಯೋಗ ಅಥವಾ ಪೂರ್ಣ ಸಿದ್ಧಾಂತದಿಂದ ಬರುತ್ತವೆ.',
      c4q: 'ಉದ್ದಕ್ಕೆ ಕಾಲವನ್ನು ಏಕೆ ಕೂಡಿಸಲಾಗದು?', c4a: 'ಎರಡೂ ಅಂತರರಾಷ್ಟ್ರೀಯ ಏಕಮಾನಗಳಾದ್ದರಿಂದ', c4b: 'ಸಂಖ್ಯೆಗಳು ತುಂಬಾ ದೊಡ್ಡದಾಗುವುದರಿಂದ', c4c: 'ಮಹತ್ವದ ಅಂಕಿಗಳು ಒಂದೇ ಇದ್ದರೆ ಕೂಡಿಸಬಹುದು', c4d: 'ಒಂದೇ ಆಯಾಮದ ಪರಿಮಾಣಗಳನ್ನು ಮಾತ್ರ ಕೂಡಿಸಬಹುದು ಅಥವಾ ಹೋಲಿಸಬಹುದು', c4e: 'ಕೂಡಿಸುವ, ಕಳೆಯುವ ಅಥವಾ ಸಮೀಕರಿಸುವ ಪದಗಳಿಗೆ ಒಂದೇ ಆಯಾಮ ಇರಬೇಕು: 3 m + 2 s ಗೆ ಅರ್ಥವಿಲ್ಲ.',
    },
  },
};
})();
