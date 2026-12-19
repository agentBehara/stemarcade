// Exam Drill chapter: Units and Measurements (AP Inter 1st year physics / JEE Main). Original problems.
(function () {
  const nice = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const sup = e => e === 1 ? '' : '<sup>' + DR.n(e) + '</sup>';
  const dimH = (a, b, c) => '[M' + sup(a) + 'L' + sup(b) + 'T' + sup(c) + ']';
  const dim = (a, b, c) => ({ h: dimH(a, b, c), k: 'd' + a + ',' + b + ',' + c, x: (a + 5) * 10000 + (b + 5) * 100 + (c + 5) });
  const sci = (m, e) => ({ h: e === 0 ? DR.n(m) : DR.n(m) + ' × 10<sup>' + DR.n(e) + '</sup>', k: 's' + m + 'e' + e, x: m * Math.pow(10, e) });
  const F2 = '[MLT<sup>−2</sup>]';
  // [quantity index, formula, worked dimensions, answer dims, related quantity r0, power-slip dims, related quantity r2]
  // names: 0 force, 1 momentum, 2 work, 3 power, 4 pressure, 5 surface tension, 6 viscosity, 7 Planck, 8 G, 9 spring const, 10 ang. mom., 11 impulse, 12 torque, 13 g
  const DIM = { 0: [1, 1, -2], 1: [1, 1, -1], 2: [1, 2, -2], 3: [1, 2, -3], 4: [1, -1, -2], 5: [1, 0, -2], 10: [1, 2, -1], 13: [0, 1, -2] };
  const QS = [
    [0, 'F = ma', '[M] × [LT<sup>−2</sup>]', [1, 1, -2], 1, [1, 1, 2], 2],
    [1, 'p = mv', '[M] × [LT<sup>−1</sup>]', [1, 1, -1], 0, [1, 1, 1], 10],
    [2, 'W = F·s', F2 + ' × [L]', [1, 2, -2], 3, [1, 2, 2], 0],
    [3, 'P = W ⁄ t', '[ML<sup>2</sup>T<sup>−2</sup>] ⁄ [T]', [1, 2, -3], 2, [1, 2, 3], 0],
    [4, 'P = F ⁄ A', F2 + ' ⁄ [L<sup>2</sup>]', [1, -1, -2], 0, [1, 3, -2], 5],
    [5, 'S = F ⁄ l', F2 + ' ⁄ [L]', [1, 0, -2], 0, [1, 2, -2], 4],
    [6, 'η = F ⁄ (A · dv⁄dx)', F2 + ' ⁄ ([L<sup>2</sup>] × [T<sup>−1</sup>])', [1, -1, -1], 4, [1, -1, -3], 1],
    [7, 'h = E ⁄ ν', '[ML<sup>2</sup>T<sup>−2</sup>] ⁄ [T<sup>−1</sup>]', [1, 2, -1], 2, [1, 2, -3], 1],
    [8, 'G = F r² ⁄ (m₁m₂)', F2 + ' × [L<sup>2</sup>] ⁄ [M<sup>2</sup>]', [-1, 3, -2], 0, [3, 3, -2], 13],
    [9, 'k = F ⁄ x', F2 + ' ⁄ [L]', [1, 0, -2], 0, [1, 2, -2], 4],
    [10, 'L = mvr', '[M] × [LT<sup>−1</sup>] × [L]', [1, 2, -1], 12, [1, 2, 1], 1],
    [11, 'J = F·Δt', F2 + ' × [T]', [1, 1, -1], 0, [1, 1, -3], 2],
    [12, 'τ = rF', '[L] × ' + F2, [1, 2, -2], 10, [1, 0, -2], 3]
  ];
  const DIM2 = Object.assign({ 12: [1, 2, -2] }, DIM);
  const NAMES = ['force', 'momentum', 'work', 'power', 'pressure', 'surface tension', 'coefficient of viscosity', 'Planck’s constant', 'gravitational constant G', 'spring constant', 'angular momentum', 'impulse', 'torque', 'acceleration due to gravity g'];

  DR.add('units', { subj: 'physics', name: { en: 'Units and Measurements' }, sub: { en: 'Dimensions, homogeneity, unit conversion, significant figures, errors' } }, [
    { id: 'units1', type: 'mcq', make(r) {
        const [q, f, wk, a, r0, sl, r2] = r.pick(QS);
        const d0 = DIM2[r0], d2 = DIM2[r2];
        return { v: { qnI: q, r0I: r0, r2I: r2, defn: f, wk }, ans: dim(...a), wr: [[dim(...d0), 0], [dim(...sl), 1], [dim(...d2), 2]] };
      },
      T: { en: { w: { qn: NAMES, r0: NAMES, r2: NAMES }, q: 'Physical quantity: <b>{qn}</b>. Its dimensional formula is',
        s: '{defn} → {wk} = {ans}.',
        t: ['That is the dimensional formula of {r0}, not {qn}.', 'Power slip: when you divide by a quantity, subtract its powers (multiplying adds them).', 'That is the dimensional formula of {r2}. Start from the defining formula {defn}.'] } } },

    { id: 'units2', type: 'mcq', make(r) {
        const Y = r.pick([['x', 0, [0, 1, 0]], ['v', 1, [0, 1, -1]], ['F', 2, [1, 1, -2]], ['E', 3, [1, 2, -2]]]);
        const [m, n] = r.shuffle([1, 2, 3]).slice(0, 2);
        const askA = r() < 0.5, p = askA ? m : n, o = askA ? n : m, [a, b, c] = Y[2];
        const tp = e => 't' + sup(e);
        return { v: { y: Y[0], qnI: Y[1], c: askA ? 'A' : 'B', tm: tp(m), tn: tp(n), tpp: tp(p), Tp: '[T' + sup(p) + ']', dy: dimH(a, b, c) },
          ans: dim(a, b, c - p), wr: [[dim(a, b, c + p), 0], [dim(a, b, c), 1], [dim(a, b, c - o), 2]] };
      },
      T: { en: { w: { qn: ['length', 'velocity', 'force', 'energy'] }, q: 'In the equation <b>{y} = A {tm} + B {tn}</b>, {y} stands for {qn} and t for time. The dimensions of <b>{c}</b> are',
        s: 'Every term must have the same dimensions as {y}, which is {dy}. So [{c}] × {Tp} = {dy}, giving [{c}] = {ans}.',
        t: ['Power slip: {c}·{tpp} must equal {y}, so divide by {tpp}. The power of T goes down, not up.', '{c} is multiplied by {tpp}, so {c} alone cannot have the same dimensions as {y}.', 'That belongs to the other coefficient. Match {c} with its own power of t.'] } } },

    { id: 'units3', type: 'mcq', make(r) {
        const [u1, u2, b] = r.pick([['N', 'dyne', 1], ['J', 'erg', 2], ['W', 'erg/s', 2], ['Pa', 'dyne/cm²', -1], ['kg·m/s', 'g·cm/s', 1]]);
        const a = r.int(2, 9), e = 3 + 2 * b;
        return { v: { a, u1, u2, b: DR.n(b), e: DR.n(e) }, ans: sci(a, e), wr: [[sci(a, 3), 0], [sci(a, -e), 1], [sci(a, 3 + 3 * b), 2]] };
      },
      T: { en: { q: 'Express <b>{a} {u1}</b> in CGS units ({u2}).',
        s: '1 kg = 10<sup>3</sup> g and 1 m = 10<sup>2</sup> cm. {u1} contains kg¹ and m<sup>{b}</sup>, so the factor is 10<sup>3</sup> × (10<sup>2</sup>)<sup>{b}</sup> = 10<sup>{e}</sup>. {a} {u1} = {ans} {u2}.',
        t: ['You changed kg to g but forgot to change m to cm.', 'Upside down: you divided by the factor instead of multiplying.', '1 m = 100 cm, not 1000 cm.'] } } },

    { id: 'units4', type: 'num', make(r) {
        for (;;) {
          const qi = r.int(0, 1), b = qi + 1, al = r.pick([2, 4, 5, 10]), be = r.pick([2, 5, 10]), ga = r.pick([2, 3, 5, 10]), n1 = r.pick([10, 20, 40, 50, 60, 100, 200, 500]);
          const L = Math.pow(be, b), ans = n1 * ga * ga / (al * L);
          const w = [n1 * al * L / (ga * ga), n1 * ga / (al * L), n1 / (al * L * ga * ga)];
          if (!nice(ans) || ans > 2000 || ans < 0.1 || w.some(x => !nice(x) || x < 0.01) || new Set([ans].concat(w)).size < 4) continue;
          return { v: { qnI: qi, u: qi ? 'J' : 'N', al, be, ga, n1, b, Lb: qi ? '(1 ⁄ ' + be + ')<sup>2</sup>' : '(1 ⁄ ' + be + ')', dm: dimH(1, b, -2) },
            ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { w: { qn: ['force', 'energy'] }, q: 'In a new system the unit of mass is <b>{al} kg</b>, of length <b>{be} m</b> and of time <b>{ga} s</b>. What is the numerical value of <b>{n1} {u}</b> ({qn}) in this system?',
        s: 'Dimensions {dm}. n₂ = n₁ (M₁⁄M₂)(L₁⁄L₂)<sup>{b}</sup>(T₁⁄T₂)<sup>−2</sup> = {n1} × (1 ⁄ {al}) × {Lb} × {ga}<sup>2</sup> = {ans}.',
        t: ['Upside down: n₂ = n₁ (M₁⁄M₂)(L₁⁄L₂)<sup>{b}</sup>(T₁⁄T₂)<sup>−2</sup>, with the old units on top.', 'Time appears as T<sup>−2</sup>: use {ga}², not {ga}.', 'T has a negative power, so the time factor {ga}² multiplies; it does not divide.'] } } },

    { id: 'units5', type: 'num', make(r) {
        const d = () => r.int(1, 9);
        const mid = r.pick(['0', '00', '0' + d(), d() + '0']);
        const tz = r.int(1, 2), z = r.int(1, 3);
        const D = d() + mid + d() + '0'.repeat(tz);
        const nz = D.replace(/0/g, '').length;
        return { v: { x: '0.' + '0'.repeat(z) + D, D }, ans: D.length, wr: [[D.length + z + 1, 0], [D.length - tz, 1], [nz, 2]] };
      },
      T: { en: { q: 'How many significant figures are there in <b>{x}</b>?',
        s: 'Zeros before the first non-zero digit only place the decimal point and do not count. Zeros between digits count, and zeros at the end after a decimal point count. Significant digits: {D} → {ans}.',
        t: ['Leading zeros (0.00…) are not significant.', 'Trailing zeros after a decimal point are significant: they show the precision.', 'Zeros between non-zero digits are always significant.'] } } },

    { id: 'units6', type: 'num', unit: '%', make(r) {
        for (;;) {
          const p = r.int(1, 3), q = r.int(1, 3), ea = r.pick([0.5, 1, 1.5, 2]), eb = r.pick([0.5, 1, 1.5, 2]), ec = r.int(1, 4);
          const ans = p * ea + q * eb + ec / 2, t0 = p * ea + q * eb - ec / 2;
          if (p === 1 && q === 1 || t0 <= 0 || new Set([ans, t0, ea + eb + ec, p * ea + q * eb + 2 * ec]).size < 4) continue;
          const pw = (s, e) => s + (e === 1 ? '' : '<sup>' + e + '</sup>');
          return { v: { p, q, ea: DR.n(ea), eb: DR.n(eb), ec, f: pw('a', p) + ' ' + pw('b', q) },
            ans, wr: [[t0, 0], [ea + eb + ec, 1], [p * ea + q * eb + 2 * ec, 2]] };
        }
      },
      T: { en: { q: 'Q = <b>{f} ⁄ √c</b>. The percentage errors in a, b and c are <b>{ea}%</b>, <b>{eb}%</b> and <b>{ec}%</b>. Find the maximum percentage error in Q.',
        s: 'In products and quotients the percentage errors always add, each multiplied by its power (√c = c<sup>1/2</sup>): {p} × {ea} + {q} × {eb} + ½ × {ec} = {ans} %.',
        t: ['Errors never cancel: even for a quantity in the denominator, add its error.', 'Multiply each error by the power of its quantity.', '√c means power ½, so take half the error of c, not double.'] } } }
  ]);
})();
