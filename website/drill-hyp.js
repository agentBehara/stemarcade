// Exam Drill chapter: Hyperbolic Functions (AP Inter 1A). Original problems. log means natural log (base e).
(function () {
  const fr = DR.fr;
  const T3 = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];
  const LG = 'log<sub>e</sub> ';
  const lg = (n, d, half) => { const f = fr(n, d), m = half || 1; return { h: (m === 0.5 ? '½ ' : m === 2 ? '2 ' : '') + LG + f.h, k: 'L' + m + f.k, x: m * Math.log(n / d) }; };
  const leg = r => { let [a, b, h] = r.pick(T3); if (r() < .5) [a, b] = [b, a]; return [a, b, h]; };

  DR.add('hyp', { subj: 'maths', name: { en: 'Hyperbolic Functions' }, sub: { en: 'sinh, cosh, tanh from eˣ, identities, double angles, inverse hyperbolic functions as logs' } }, [
    { id: 'hyp1', type: 'mcq', make(r) {
        const p = r.int(2, 7), sh = r() < .5, s = sh ? -1 : 1;
        return { v: { p, f: sh ? 'sinh' : 'cosh', g: sh ? 'cosh' : 'sinh', sg: sh ? '−' : '+' }, ans: fr(p * p + s, 2 * p),
          wr: [[fr(p * p - s, 2 * p), 0], [fr(p * p + s, p), 1], [sh ? p : 0, 2]] };
      },
      T: { en: { q: 'If x = <b>log<sub>e</sub> {p}</b>, then <b>{f} x</b> =',
        s: 'eˣ = {p} and e⁻ˣ = 1/{p}. {f} x = (eˣ {sg} e⁻ˣ) ⁄ 2 = ({p} {sg} 1/{p}) ⁄ 2 = {ans}.',
        t: ['That is {g} x: check the sign between eˣ and e⁻ˣ.', 'You forgot to divide by 2.', 'e⁻ˣ = 1/{p}, not −{p}.'] } } },

    { id: 'hyp2', type: 'mcq', make(r) {
        const p = r.int(2, 6), p2 = p * p;
        return { v: { p, p2 }, ans: fr(p2 - 1, p2 + 1), wr: [[fr(p2 + 1, p2 - 1), 0], [fr(p2 - 1, 2 * p), 1], [fr(p - 1, p + 1), 2]] };
      },
      T: { en: { q: 'If x = <b>log<sub>e</sub> {p}</b>, then <b>tanh x</b> =',
        s: 'tanh x = (eˣ − e⁻ˣ) ⁄ (eˣ + e⁻ˣ) = (e²ˣ − 1) ⁄ (e²ˣ + 1). Here e²ˣ = {p}² = {p2}, so tanh x = ({p2} − 1) ⁄ ({p2} + 1) = {ans}.',
        t: ['Upside down: that is coth x = cosh x ⁄ sinh x.', 'That is sinh x. tanh x = sinh x ⁄ cosh x.', 'Multiply top and bottom by eˣ: you need e²ˣ = {p2}, not eˣ = {p}.'] } } },

    { id: 'hyp3', type: 'mcq', make(r) {
        const [a, b, h] = leg(r);
        return { v: { s: fr(a, b), s2: fr(a * a, b * b), c2: fr(h * h, b * b) }, ans: fr(h, b),
          wr: [[fr(b, h), 0], [fr(a + b, b), 1], [fr(-h, b), 2]] };
      },
      T: { en: { q: 'If <b>sinh x = {s}</b>, then <b>cosh x</b> =',
        s: 'cosh²x − sinh²x = 1, so cosh²x = 1 + {s2} = {c2}. cosh x is always positive (in fact ≥ 1), so cosh x = {ans}.',
        t: ['Upside down: that is sech x = 1 ⁄ cosh x.', '√(1 + sinh²x) is not 1 + sinh x: square first, then take the root.', 'cosh x is never negative, so take the positive root.'] } } },

    { id: 'hyp4', type: 'mcq', make(r) {
        const [a, b, h] = leg(r), sh = r() < .5, b2 = b * b;
        const ans = sh ? fr(2 * a * h, b2) : fr(a * a + h * h, b2);
        const wr = sh ? [[fr(2 * a, b), 0], [fr(a * h, b2), 1], [fr(a * a + h * h, b2), 2]]
          : [[fr(b2 - 2 * a * a, b2), 3], [1, 4], [fr(2 * h - b, b), 5]];
        return { v: { s: fr(a, b), c: fr(h, b), f: sh ? 'sinh' : 'cosh', form: sh ? '2 sinh x cosh x' : 'cosh²x + sinh²x' }, ans, wr };
      },
      T: { en: { q: 'If <b>sinh x = {s}</b>, then <b>{f} 2x</b> =',
        s: 'cosh x = √(1 + sinh²x) = {c}. {f} 2x = {form}, which gives {ans}.',
        t: ['sinh 2x is not 2 sinh x: use 2 sinh x cosh x.', 'You forgot the factor 2 in sinh 2x = 2 sinh x cosh x.', 'That is cosh 2x = cosh²x + sinh²x.', 'cosh 2x = 1 + 2 sinh²x (plus sign), unlike cos 2x = 1 − 2 sin²x.', 'cosh²x − sinh²x is always 1; cosh 2x = cosh²x + sinh²x.', 'cosh 2x = 2 cosh²x − 1: you forgot to square cosh x.'] } } },

    { id: 'hyp5', type: 'mcq', make(r) {
        const [a, b, h] = leg(r), sh = r() < .5;
        // sinh⁻¹(a/b): root = h/b. cosh⁻¹(h/b): root = a/b. Both equal log((a + h)/b).
        return { v: { f: sh ? 'sinh' : 'cosh', xv: sh ? fr(a, b) : fr(h, b), root: sh ? fr(h, b) : fr(a, b), form: sh ? 'x + √(x² + 1)' : 'x + √(x² − 1)', pm: sh ? '+' : '−' },
          ans: lg(a + h, b), wr: [[lg(h - a, b), 0], [sh ? lg(2 * a + b, b) : lg(2 * h - b, b), 1], [lg(a + h, 1), 2]] };
      },
      T: { en: { q: '<b>{f}⁻¹({xv})</b> =',
        s: '{f}⁻¹x = log<sub>e</sub>({form}). Here √(x² {pm} 1) = {root}, so the value is log<sub>e</sub>({xv} + {root}) = {ans}.',
        t: ['The formula has x <b>+</b> √(x² {pm} 1); the other sign gives the wrong (negative) value.', '√(x² {pm} 1) is not x {pm} 1: square, then take the root.', 'You forgot to divide by the common denominator inside the log.'] } } },

    { id: 'hyp6', type: 'mcq', make(r) {
        const [p, q] = r.pick([[1, 2], [1, 3], [3, 5], [2, 3], [3, 4], [1, 5], [2, 5], [1, 4], [5, 7], [4, 7]]);
        return { v: { x: fr(p, q), qp: q + p, qm: q - p, q }, ans: lg(q + p, q - p, 0.5),
          wr: [[lg(q + p, q - p), 0], [lg(q - p, q + p, 0.5), 1], [lg(q + p, q - p, 2), 2]] };
      },
      T: { en: { q: '<b>tanh⁻¹({x})</b> =',
        s: 'tanh⁻¹x = ½ log<sub>e</sub>((1 + x) ⁄ (1 − x)). With x = {x}: (1 + x) ⁄ (1 − x) = ({qp}/{q}) ⁄ ({qm}/{q}), so the value is {ans}.',
        t: ['You forgot the factor ½ in front of the log.', 'Upside down: it is (1 + x) ⁄ (1 − x), which is more than 1 for x > 0.', 'The factor in front is ½, not 2.'] } } }
  ]);
})();
