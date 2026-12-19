// Exam Drill chapter: Mechanical Properties of Solids (AP Inter 1st year physics / JEE Main). Original problems.
(function () {
  const fr = DR.fr;
  const ok2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  // value in scientific form, e.g. 2 × 10¹¹
  const sci = x => {
    let e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = Math.round(x / Math.pow(10, e) * 100) / 100;
    if (Math.abs(m) >= 10) { m = Math.round(m) / 10; e++; }
    const p = '10' + String(e).split('').map(c => SUP[c]).join('');
    return { h: (m === 1 ? '' : DR.n(m) + ' × ') + p, k: 'e' + m + '_' + e, x: m * Math.pow(10, e) };
  };

  DR.add('sol', { subj: 'physics', name: { en: 'Mechanical Properties of Solids' }, sub: { en: 'Stress, strain, Young’s modulus, bulk modulus, Poisson’s ratio, elastic energy' } }, [
    { id: 'sol1', type: 'num', unit: 'mm', make(r) {
        for (;;) {
          const m = r.pick([10, 20, 30, 40, 50, 60, 80, 100]), L = r.pick([2, 3, 4, 5]), A = r.pick([1, 2, 4, 5]), y = r.pick([1, 2]);
          const ans = m * L / (10 * A * y);
          if (Number.isInteger(ans) && ans <= 8 && ok2(ans / L)) return { v: { m, L, A, y, F: 10 * m }, ans, wr: [[ans / 10, 0], [ans / L, 1], [ans / 100, 2]] };
        }
      },
      T: { en: { q: 'A load of <b>{m} kg</b> hangs from a wire of length <b>{L} m</b> and cross-section <b>{A} mm²</b>. Young’s modulus Y = <b>{y} × 10¹¹ N/m²</b>. Find the extension (in mm). g = 10 m/s².',
        s: 'F = mg = {F} N, A = {A} × 10⁻⁶ m². ΔL = FL ⁄ (AY) = {F} × {L} ⁄ ({A} × 10⁻⁶ × {y} × 10¹¹) = {ans} × 10⁻³ m = {ans} mm.',
        t: ['You used the mass in kg as the force. Force = mg = {F} N.', 'You found F/(AY), which is the strain. Multiply by the length {L} m.', '1 mm² = 10⁻⁶ m², not 10⁻⁴ m² (that is 1 cm²).'] } } },

    { id: 'sol2', type: 'mcq', make(r) {
        for (;;) {
          const a = r.int(1, 4), b = r.int(1, 4), c = r.int(1, 3), d = r.int(1, 3);
          if (a === b || c === d || DR.gcd(a, b) > 1 || DR.gcd(c, d) > 1) continue;
          const ans = fr(a * d * d, b * c * c);
          return { v: { a, b, c, d }, ans, wr: [[fr(a * d, b * c), 0], [fr(b * c * c, a * d * d), 1], [fr(a * c * c, b * d * d), 2]] };
        }
      },
      T: { en: { q: 'Two wires P and Q of the same material carry the same load. Their lengths are in the ratio <b>{a} : {b}</b> and radii in the ratio <b>{c} : {d}</b>. The ratio of extensions ΔL<sub>P</sub> : ΔL<sub>Q</sub> is',
        s: 'ΔL = FL ⁄ (πr²Y), so ΔL ∝ L ⁄ r². Ratio = ({a} ⁄ {b}) × ({d} ⁄ {c})² = {ans}.',
        t: ['Area is πr², so the radius ratio must be squared.', 'You turned the ratio upside down: ΔL grows with L and falls with r².', 'A thicker wire stretches less: r² goes in the denominator.'] } } },

    { id: 'sol3', type: 'num', unit: '%', make(r) {
        const b = r.pick([1, 2, 2.5, 4, 5]), ans = r.pick([1, 2, 4, 5]), P = 10 * b * ans;
        return { v: { b: DR.n(b), P }, ans, wr: [[ans / 100, 0], [P / b, 1], [1000 * b / P, 2]] };
      },
      T: { en: { q: 'A liquid has bulk modulus <b>{b} × 10⁹ N/m²</b>. The pressure on it is increased by <b>{P} × 10⁶ N/m²</b>. By what percentage does its volume decrease?',
        s: 'ΔV ⁄ V = ΔP ⁄ B = {P} × 10⁶ ⁄ ({b} × 10⁹). As a percentage: × 100 = {ans} %.',
        t: ['That is the fraction ΔV/V. Multiply by 100 for the percentage.', 'You dropped the powers of ten: 10⁶ ÷ 10⁹ = 10⁻³.', 'You divided B by ΔP. Volume strain = ΔP / B.'] } } },

    { id: 'sol4', type: 'num', make(r) {
        for (;;) {
          const s = r.pick([0.2, 0.25, 0.3, 0.4, 0.5]), L = r.pick([1, 2, 3, 4]), k = r.pick([1, 2, 3]), d = r.pick([1, 2, 4, 5]);
          const dL = k * L, dd = s * k * d;
          if (ok2(dd) && ok2(1 / s)) return { v: { L, dL, d, dd: DR.n(dd), k }, ans: s, wr: [[1 / s, 0], [1000 * s, 1], [2 * s, 2]] };
        }
      },
      T: { en: { q: 'A wire of length <b>{L} m</b> and diameter <b>{d} mm</b> is stretched by <b>{dL} mm</b>. Its diameter decreases by <b>{dd} μm</b>. Find Poisson’s ratio.',
        s: 'Longitudinal strain = {dL} mm ⁄ {L} m = {k} × 10⁻³. Lateral strain = {dd} μm ⁄ {d} mm = {dd} × 10⁻³ ⁄ {d}. Poisson’s ratio = lateral ⁄ longitudinal = {ans}.',
        t: ['Upside down: Poisson’s ratio = lateral strain ÷ longitudinal strain.', 'Units mixed: the diameter change is in μm but the diameter is in mm (1 μm = 10⁻³ mm).', 'Lateral strain is Δd/d. You used 2Δd/d, which is the change in area.'] } } },

    { id: 'sol5', type: 'num', unit: 'J', make(r) {
        for (;;) {
          const m = r.pick([10, 20, 40, 50, 60, 80, 100]), x = r.pick([1, 2, 3, 4, 5]);
          const ans = m * x / 200;
          if (ok2(ans) && ok2(ans / 10)) return { v: { m, x, F: 10 * m }, ans, wr: [[2 * ans, 0], [ans / 10, 1], [ans * 1000, 2]] };
        }
      },
      T: { en: { q: 'A load of <b>{m} kg</b> stretches a wire by <b>{x} mm</b>. Find the elastic energy stored in the wire (in J). g = 10 m/s².',
        s: 'U = ½ F ΔL = ½ × {F} N × {x} × 10⁻³ m = {ans} J.',
        t: ['You left out the ½. The force grows from 0 to F, so the average force is F/2.', 'You used the mass as the force. F = mg = {F} N.', 'ΔL must be in metres: {x} mm = {x} × 10⁻³ m.'] } } },

    { id: 'sol6', type: 'mcq', unit: 'N/m²', make(r) {
        for (;;) {
          const m = r.pick([10, 20, 25, 40, 50]), L = r.pick([1, 2, 3, 4]), A = r.pick([1, 2, 4, 5]), x = r.pick([1, 2, 4, 5]);
          const Y = 10 * m * L / (A * 1e-6 * x * 1e-3);
          if (Y < 4e10 || Y > 4e11) continue;
          const mant = Y / Math.pow(10, Math.floor(Math.log10(Y)));
          if (!ok2(mant)) continue;
          const st = 10 * m / (A * 1e-6), strain = x * 1e-3 / L;
          return { v: { m, L, A, x, F: 10 * m }, ans: sci(Y), wr: [[sci(Y / 10), 0], [sci(st * strain), 1], [sci(Y / 1000), 2]] };
        }
      },
      T: { en: { q: 'A wire of length <b>{L} m</b> and cross-section <b>{A} mm²</b> stretches by <b>{x} mm</b> when a load of <b>{m} kg</b> is hung from it. Young’s modulus of the wire is (g = 10 m/s²)',
        s: 'Stress = mg ⁄ A = {F} ⁄ ({A} × 10⁻⁶) N/m². Strain = ΔL ⁄ L = {x} × 10⁻³ ⁄ {L}. Y = stress ⁄ strain = {ans} N/m².',
        t: ['You used the mass as the force. F = mg = {F} N.', 'You multiplied stress by strain. Y = stress ÷ strain.', 'The extension must be in metres: {x} mm = {x} × 10⁻³ m.'] } } }
  ]);
})();
