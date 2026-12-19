// Exam Drill chapter: Probability (AP Inter 2A / JEE Main). Original problems.
(function () {
  const fr = DR.fr;
  const F = n => { let p = 1; for (let i = 2; i <= n; i++) p *= i; return p; };
  const C = (n, k) => F(n) / (F(k) * F(n - k));
  // all values different (so every option is a real trap)
  const ok = (ans, wr) => { const xs = [DR.val(ans).x].concat(wr.map(w => DR.val(w[0]).x)); return xs.every((x, i) => xs.findIndex(y => Math.abs(y - x) < 1e-9) === i); };
  // card events: [count in a pack of 52, word index], overlap table
  // 0 king, 1 queen, 2 ace, 3 heart, 4 spade, 5 face card, 6 red card, 7 black card
  const CNT = [4, 4, 4, 13, 13, 12, 26, 26];
  const PAIRS = [[0, 3, 1], [1, 4, 1], [2, 3, 1], [2, 7, 2], [0, 6, 2], [1, 7, 2], [5, 3, 3], [5, 4, 3], [5, 6, 6], [5, 7, 6], [2, 4, 1], [0, 7, 2]];

  DR.add('prob', { subj: 'maths', name: { en: 'Probability' }, sub: { en: 'Dice, coins, cards, addition theorem, conditional probability, independent events, Bayes’ theorem' } }, [
    { id: 'prob1', type: 'mcq', make(r) {
        const s = r.int(3, 11), c = 6 - Math.abs(s - 7), u = Math.ceil(c / 2);
        return { v: { s, c }, ans: fr(c, 36), wr: [[fr(1, 11), 0], [fr(u, 36), 1], [fr(u, 21), 2]] };
      },
      T: { en: { q: 'Two fair dice are thrown. Find the probability that the sum of the numbers is <b>{s}</b>.',
        s: 'There are 6 × 6 = 36 equally likely ordered outcomes. The ordered pairs (a, b) with a + b = {s} number {c}. P = {c} ⁄ 36 = {ans}.',
        t: ['The 11 possible sums (2 to 12) are not equally likely.', 'Count ordered pairs: (1, 2) and (2, 1) are different outcomes.', 'The 21 unordered pairs are not equally likely; use the 36 ordered outcomes.'] } } },

    { id: 'prob2', type: 'mcq', make(r) {
        const [a, b, o] = r.pick(PAIRS), na = CNT[a], nb = CNT[b];
        return { v: { eAI: a, eBI: b, na, nb, o }, ans: fr(na + nb - o, 52), wr: [[fr(na + nb, 52), 0], [fr(o, 52), 1], [fr(na + nb - 2 * o, 52), 2]] };
      },
      T: { en: { w: { eA: ['a king', 'a queen', 'an ace', 'a heart', 'a spade', 'a face card', 'a red card', 'a black card'], eB: ['a king', 'a queen', 'an ace', 'a heart', 'a spade', 'a face card', 'a red card', 'a black card'] },
        q: 'One card is drawn from a well-shuffled pack of 52 cards. Find the probability that it is <b>{eA}</b> or <b>{eB}</b>.',
        s: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = {na}⁄52 + {nb}⁄52 − {o}⁄52 = {ans}.',
        t: ['Cards that are both (here {o}) were counted twice: subtract P(A ∩ B).', 'That is P(A ∩ B), the chance of both together.', 'Subtract the common cards only once, not twice.'] } } },

    { id: 'prob3', type: 'mcq', make(r) {
      for (;;) {
        const N = r.pick([10, 12, 20]), a = r.int(2, N - 3), b = r.int(2, N - 3), c = r.int(1, Math.min(a, b) - 1), u = a + b - c;
        if (u >= N || a === b) continue;
        const ans = fr(c, b), wr = [[fr(c, a), 0], [fr(a, N), 1], [fr(c, N), 2]];
        if (!ok(ans, wr)) continue;
        return { v: { pa: fr(a, N), pb: fr(b, N), pu: fr(u, N), pab: fr(c, N) }, ans, wr };
      } },
      T: { en: { q: 'P(A) = <b>{pa}</b>, P(B) = <b>{pb}</b> and P(A ∪ B) = <b>{pu}</b>. Find <b>P(A | B)</b>.',
        s: 'P(A ∩ B) = P(A) + P(B) − P(A ∪ B) = {pab}. P(A | B) = P(A ∩ B) ⁄ P(B) = {pab} ⁄ {pb} = {ans}.',
        t: ['That is P(B | A): for P(A | B) divide by P(B).', 'P(A | B) = P(A) only when A and B are independent; here they are not.', 'You forgot to divide by P(B).'] } } },

    { id: 'prob4', type: 'mcq', make(r) {
      for (;;) {
        const d1 = r.int(2, 6), d2 = r.int(2, 6), n1 = r.int(1, d1 - 1), n2 = r.int(1, d2 - 1);
        const D = d1 * d2, both = n1 * n2, none = (d1 - n1) * (d2 - n2);
        const ans = fr(D - none, D), wr = [[fr(n1 * d2 + n2 * d1, D), 0], [fr(both, D), 1], [fr(none, D), 2]];
        if (DR.gcd(n1, d1) > 1 || DR.gcd(n2, d2) > 1 || !ok(ans, wr)) continue;
        return { v: { p1: fr(n1, d1), p2: fr(n2, d2), q1: fr(d1 - n1, d1), q2: fr(d2 - n2, d2), nn: fr(none, D) }, ans, wr };
      } },
      T: { en: { q: 'A can solve a problem with probability <b>{p1}</b> and B with probability <b>{p2}</b>, independently. Find the probability that the problem is solved.',
        s: 'It stays unsolved only if both fail: {q1} × {q2} = {nn}. P(solved) = 1 − {nn} = {ans}.',
        t: ['Adding counts the case "both solve" twice; use 1 − P(both fail).', 'That is the chance that both solve it; one is enough.', 'That is the chance that nobody solves it; subtract it from 1.'] } } },

    { id: 'prob5', type: 'mcq', make(r) {
      for (;;) {
        const r1 = r.int(1, 6), b1 = r.int(1, 6), r2 = r.int(1, 6), b2 = r.int(1, 6), n1 = r1 + b1, n2 = r2 + b2;
        if (n1 === n2) continue;
        const top = fr(r1, n1), tot = fr(r1 * n2 + r2 * n1, 2 * n1 * n2);
        const ans = fr(r1 * n2, r1 * n2 + r2 * n1), wr = [[fr(r1, r1 + r2), 0], [tot, 1], [fr(r1, 2 * n1), 2]];
        if (!ok(ans, wr)) continue;
        return { v: { r1, b1, r2, b2, n1, n2, p1: top, p2: fr(r2, n2), half1: fr(r1, 2 * n1), tot }, ans, wr };
      } },
      T: { en: { q: 'Bag I has <b>{r1}</b> red and <b>{b1}</b> black balls; Bag II has <b>{r2}</b> red and <b>{b2}</b> black balls. A bag is chosen at random and a ball drawn from it is red. Find the probability that it came from Bag I.',
        s: 'P(red) = ½ × {p1} + ½ × {p2} = {tot}. Bayes: P(I | red) = (½ × {p1}) ⁄ P(red) = {half1} ⁄ {tot} = {ans}.',
        t: ['The bags hold different numbers of balls, so you cannot just pool the red balls.', 'That is P(red), the total chance of drawing red; divide by it.', 'That is P(Bag I and red); divide it by P(red).'] } } },

    { id: 'prob6', type: 'mcq', make(r) {
      for (;;) {
        const n = r.int(3, 6), k = r.int(1, n - 1), c = C(n, k), T = 2 ** n;
        const ans = fr(c, T), wr = [[fr(1, T), 0], [fr(1, n + 1), 1], [fr(c, 2 * n), 2]];
        if (!ok(ans, wr)) continue;
        return { v: { n, k, c, T }, ans, wr };
      } },
      T: { en: { q: '<b>{n}</b> fair coins are tossed together. Find the probability that exactly <b>{k}</b> of them show heads.',
        s: 'Total outcomes = 2<sup>{n}</sup> = {T}. Ways to choose the {k} coins that show heads: <sup>{n}</sup>C<sub>{k}</sub> = {c}. P = {c} ⁄ {T} = {ans}.',
        t: ['The heads can fall on any {k} of the {n} coins: multiply by <sup>{n}</sup>C<sub>{k}</sub>.', 'The {n} + 1 possible head counts are not equally likely.', 'Each coin has 2 outcomes, so the total is 2<sup>{n}</sup>, not 2 × {n}.'] } } }
  ]);
})();
