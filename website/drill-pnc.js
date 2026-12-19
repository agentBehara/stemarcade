// Exam Drill chapter: Permutations and Combinations (AP Inter 2A / JEE Main). Original problems.
(function () {
  const F = n => { let p = 1; for (let i = 2; i <= n; i++) p *= i; return p; };
  const C = (n, k) => (k < 0 || k > n) ? 0 : F(n) / (F(k) * F(n - k));
  const P = (n, k) => F(n) / F(n - k);
  // word, its length, counts of repeated letters (largest first)
  const WORDS = [
    ['BANANA', 6, [3, 2]], ['PEPPER', 6, [3, 2]],
    ['SUCCESS', 7, [3, 2]], ['TATTOO', 6, [3, 2]],
    ['REFERRER', 8, [4, 3]], ['PARALLEL', 8, [3, 2]],
    ['STATISTICS', 10, [3, 3, 2]], ['EXCELLENCE', 10, [4, 2, 2]]
  ];

  DR.add('pnc', { subj: 'maths', name: { en: 'Permutations and Combinations' }, sub: { en: 'nPr and nCr, words with repeated letters, round tables, committees, diagonals' } }, [
    { id: 'pnc1', type: 'num', make(r) {
        const n = r.int(5, 9), k = r.int(2, 4);
        const fs = []; for (let i = 0; i < k; i++) fs.push(n - i);
        return { v: { n, k, fs: fs.join(' × ') }, ans: P(n, k), wr: [[C(n, k), 0], [n ** k, 1], [P(n, k) * (n - k), 2]] };
      },
      T: { en: { q: 'Find the value of <b><sup>{n}</sup>P<sub>{k}</sub></b>.',
        s: '<sup>n</sup>P<sub>r</sub> = n! ⁄ (n − r)! is the product of r numbers counting down from n: {fs} = {ans}.',
        t: ['That is <sup>{n}</sup>C<sub>{k}</sub>. For P do not divide by {k}!.', '{n}<sup>{k}</sup> counts arrangements with repetition allowed.', 'You took one factor too many: <sup>{n}</sup>P<sub>{k}</sub> has exactly {k} factors.'] } } },

    { id: 'pnc2', type: 'num', make(r) {
        const [wd, n, rep] = r.pick(WORDS);
        const den = rep.reduce((p, c) => p * F(c), 1), sum = rep.reduce((p, c) => p + F(c), 0);
        return { v: { wd, n, reps: rep.join(', '), dens: rep.map(c => c + '!').join(' · '), nf: F(n) }, ans: F(n) / den,
          wr: [[F(n), 0], [F(n) / F(rep[0]), 1], [F(n) / sum, 2]] };
      },
      T: { en: { q: 'In how many ways can the letters of the word <b>{wd}</b> be arranged?',
        s: '{n} letters; the repeated letters occur {reps} times. Number = {n}! ⁄ ({dens}) = {nf} ⁄ ({dens}) = {ans}.',
        t: ['Repeated letters look the same when swapped, so divide by the factorial of each repeat count.', 'Every repeated letter needs its own factorial in the denominator, not only the biggest one.', 'Multiply the factorials in the denominator; do not add them.'] } } },

    { id: 'pnc3', type: 'num', make(r) {
        const n = r.int(5, 8);
        return { v: { n, n1: n - 1, n2: n - 2, f: F(n - 2) }, ans: 2 * F(n - 2), wr: [[F(n - 2), 0], [2 * F(n - 1), 1], [F(n - 1), 2]] };
      },
      T: { en: { q: 'In how many ways can <b>{n}</b> people sit around a round table if two particular people must sit together?',
        s: 'Tie the two into one unit: {n1} units around a table give ({n1} − 1)! = {n2}! = {f} ways. The two can swap places: 2 × {f} = {ans}.',
        t: ['The two people inside the pair can swap seats: multiply by 2.', 'Round table: {n1} units give ({n1} − 1)!, not {n1}!.', 'That ignores the condition that the two sit together.'] } } },

    { id: 'pnc4', type: 'num', make(r) {
        let m, w, k; do { m = r.int(4, 7); w = r.int(2, 5); k = r.int(3, 4); } while (m < k);
        const tot = C(m + w, k), none = C(m, k);
        return { v: { m, w, k, t: m + w, tot, none }, ans: tot - none, wr: [[tot, 0], [w * C(m + w - 1, k - 1), 1], [none, 2]] };
      },
      T: { en: { q: 'A committee of <b>{k}</b> is chosen from <b>{m}</b> men and <b>{w}</b> women. In how many ways can it have at least one woman?',
        s: 'All committees: <sup>{t}</sup>C<sub>{k}</sub> = {tot}. Committees with no woman: <sup>{m}</sup>C<sub>{k}</sub> = {none}. At least one woman: {tot} − {none} = {ans}.',
        t: ['Remove the committees that have only men.', 'Choosing "one woman first" and then any {k} − 1 others counts the same committee many times.', 'That is the number with no woman at all.'] } } },

    { id: 'pnc5', type: 'num', make(r) {
        const n = r.int(6, 20);
        return { v: { n, n3: n - 3, c2: C(n, 2) }, ans: n * (n - 3) / 2, wr: [[C(n, 2), 0], [n * (n - 3), 1], [n * (n - 2), 2]] };
      },
      T: { en: { q: 'How many diagonals does a polygon with <b>{n}</b> sides have?',
        s: 'Lines joining two vertices: <sup>{n}</sup>C<sub>2</sub> = {c2}. Take away the {n} sides: {c2} − {n} = {ans}. (Same as n(n − 3) ⁄ 2.)',
        t: ['<sup>{n}</sup>C<sub>2</sub> also counts the {n} sides; subtract them.', 'Each diagonal was counted from both ends: divide by 2.', 'A line joins two points without order: use <sup>n</sup>C<sub>2</sub>, not <sup>n</sup>P<sub>2</sub>.'] } } },

    { id: 'pnc6', type: 'num', make(r) {
        const a = r.int(3, 6), b = r.int(a + 2, 11), n = a + b;
        return { v: { a, b, n }, ans: C(n, 2), wr: [[n, 0], [C(b - a, 2), 1], [n * (n - 1), 2]] };
      },
      T: { en: { q: 'If <b><sup>n</sup>C<sub>{a}</sub> = <sup>n</sup>C<sub>{b}</sub></b>, find <b><sup>n</sup>C<sub>2</sub></b>.',
        s: '<sup>n</sup>C<sub>r</sub> = <sup>n</sup>C<sub>s</sub> with r ≠ s means r + s = n, so n = {a} + {b} = {n}. Then <sup>{n}</sup>C<sub>2</sub> = {n} × ({n} − 1) ⁄ 2 = {ans}.',
        t: ['{n} is n itself; the question asks for <sup>n</sup>C<sub>2</sub>.', 'The rule is r + s = n, not s − r = n.', 'You forgot to divide by 2! in <sup>n</sup>C<sub>2</sub>.'] } } }
  ]);
})();
