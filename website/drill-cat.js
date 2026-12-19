// Exam Drill chapter: Atomic Structure (AP Inter 1st year chemistry / JEE Main). Original problems.
(function () {
  const clean = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const SP = ['', 'H', 'He⁺', 'Li²⁺', 'Be³⁺'];
  const W = (k, x, L) => ({ L, k, x });
  // rules of filling orbitals (word options)
  const RULE = [
    W('w-aufbau', 101, { en: 'Aufbau principle', te: 'ఆఫ్‌బౌ సూత్రం', ta: 'ஆஃபா தத்துவம்', kn: 'ಆಫ್‌ಬೌ ತತ್ವ', ml: 'ഓഫ്ബാ തത്ത്വം' }),
    W('w-hund', 102, { en: "Hund's rule", te: 'హుండ్ నియమం', ta: 'ஹூண்ட் விதி', kn: 'ಹುಂಡ್‌ನ ನಿಯಮ', ml: 'ഹുണ്ട് നിയമം' }),
    W('w-pauli', 103, { en: 'Pauli exclusion principle', te: 'పౌలీ వర్జన సూత్రం', ta: 'பௌலியின் தவிர்க்கைத் தத்துவம்', kn: 'ಪೌಲಿಯ ವರ್ಜನಾ ತತ್ವ', ml: 'പൗളിയുടെ അപവർജന തത്ത്വം' }),
    W('w-heis', 104, { en: 'Heisenberg uncertainty principle', te: 'హైసెన్‌బర్గ్ అనిశ్చితత్వ సూత్రం', ta: 'ஹைசன்பர்க் நிச்சயமற்ற தத்துவம்', kn: 'ಹೈಸನ್‌ಬರ್ಗ್‌ನ ಅನಿಶ್ಚಿತತಾ ತತ್ವ', ml: 'ഹൈസൻബർഗിന്റെ അനിശ്ചിതത്വ തത്ത്വം' })
  ];
  // ground-state arrangements that break one rule: [element, arrangement, rule index]
  const BAD = [
    ['Li', '1s² 2p¹', 0], ['B', '1s² 2s¹ 2p²', 0], ['Na', '[Ne] 3p¹', 0], ['K', '[Ar] 3d¹', 0], ['Ca', '[Ar] 3d²', 0], ['Be', '1s² 2p²', 0],
    ['C', '1s² 2s² 2p: [↑↓][  ][  ]', 1], ['N', '1s² 2s² 2p: [↑↓][↑ ][  ]', 1], ['O', '1s² 2s² 2p: [↑↓][↑↓][  ]', 1], ['Si', '[Ne] 3s² 3p: [↑↓][  ][  ]', 1], ['P', '[Ne] 3s² 3p: [↑↓][↑ ][  ]', 1],
    ['He', '1s: [↑↑]', 2], ['Be', '1s² 2s: [↑↑]', 2], ['Mg', '[Ne] 3s: [↑↑]', 2], ['Li', '1s³', 2], ['Na', '1s² 2s² 2p⁷', 2]
  ];
  // unpaired electrons: [species, element, Z, configuration, answer, [[wrong, trap], ...]]
  const UNP = [
    ['Cr', 'Cr', 24, '[Ar] 3d⁵ 4s¹', 6, [[4, 0], [5, 4], [2, 2]]],
    ['Mn', 'Mn', 25, '[Ar] 3d⁵ 4s²', 5, [[7, 3], [1, 2]]],
    ['Fe', 'Fe', 26, '[Ar] 3d⁶ 4s²', 4, [[6, 3], [0, 2], [8, 3]]],
    ['Fe³⁺', 'Fe', 26, '[Ar] 3d⁵', 5, [[3, 1], [1, 2]]],
    ['Fe²⁺', 'Fe', 26, '[Ar] 3d⁶', 4, [[6, 3], [0, 2]]],
    ['Mn²⁺', 'Mn', 25, '[Ar] 3d⁵', 5, [[3, 1], [1, 2]]],
    ['Co²⁺', 'Co', 27, '[Ar] 3d⁷', 3, [[5, 1], [7, 3], [1, 2]]],
    ['Ni²⁺', 'Ni', 28, '[Ar] 3d⁸', 2, [[4, 1], [8, 3], [0, 2]]],
    ['Cu²⁺', 'Cu', 29, '[Ar] 3d⁹', 1, [[3, 1], [9, 3]]],
    ['Cu⁺', 'Cu', 29, '[Ar] 3d¹⁰', 0, [[2, 1], [10, 3]]],
    ['Zn²⁺', 'Zn', 30, '[Ar] 3d¹⁰', 0, [[2, 1], [10, 3]]],
    ['Ti²⁺', 'Ti', 22, '[Ar] 3d²', 2, [[0, 1]]],
    ['V³⁺', 'V', 23, '[Ar] 3d²', 2, [[0, 1]]],
    ['N', 'N', 7, '1s² 2s² 2p³', 3, [[1, 2], [5, 3]]],
    ['O', 'O', 8, '1s² 2s² 2p⁴', 2, [[0, 2], [4, 3]]],
    ['C', 'C', 6, '1s² 2s² 2p²', 2, [[0, 2], [4, 3]]],
    ['P', 'P', 15, '[Ne] 3s² 3p³', 3, [[1, 2], [5, 3]]],
    ['S', 'S', 16, '[Ne] 3s² 3p⁴', 2, [[0, 2], [4, 3]]]
  ];
  const ML = 'spdf';
  const msS = c => ({ 1: '+½', '-1': '−½', 0: '0', 2: '+1' })[c];
  const qset = (n, l, ml, ms) => ({ h: 'n = ' + n + ', l = ' + l + ', mₗ = ' + (ml > 0 ? '+' : '') + DR.n(ml) + ', mₛ = ' + msS(ms), k: 'q' + n + l + ml + ms, x: n * 1000 + l * 100 + (ml + 5) * 10 + ({ 1: 1, '-1': 2, 0: 3, 2: 4 })[ms] });
  // de Broglie: particles p, d, α
  const PM = [1, 2, 4], PQ = [1, 1, 2], PS = ['p', 'd', 'α'];
  const ratio = (e2) => { // λ1/λ2 = 2^(e2/2)
    const a = Math.abs(e2), c = Math.pow(2, Math.floor(a / 2)), s = a % 2 ? (c === 1 ? '√2' : c + '√2') : String(c);
    return { h: e2 >= 0 ? s + ' : 1' : '1 : ' + s, k: 'r' + e2, x: Math.pow(2, e2 / 2) };
  };
  const lg = x => Math.round(Math.log2(x) * 2); // log2 of ratio², i.e. exponent of 2 in λ1²/λ2²

  DR.add('cat', { subj: 'chemistry', name: { en: 'Atomic Structure' }, sub: { en: 'Bohr model, spectra, de Broglie, quantum numbers, configuration, nodes' } }, [
    { id: 'cat1', type: 'num', make(r) {
        for (;;) {
          const Z = r.int(2, 4), n = r.int(2, 4), qi = r.int(0, 1);
          let ans, wr, f;
          if (qi === 0) { ans = -13.6 * Z * Z / (n * n); wr = [[-13.6 * Z / (n * n), 0], [-13.6 * Z * Z / n, 1], [-ans, 2]]; f = 'E = −13.6 × Z² ⁄ n² = −13.6 × ' + Z * Z + ' ⁄ ' + n * n; }
          else { ans = 0.53 * n * n / Z; wr = [[0.53 * n * n / (Z * Z), 0], [0.53 * n / Z, 1], [0.53 * n * n * Z, 2]]; f = 'r = 0.53 × n² ⁄ Z = 0.53 × ' + n * n + ' ⁄ ' + Z; }
          if (![ans].concat(wr.map(w => w[0])).every(clean)) continue;
          return { v: { sp: SP[Z], Z, n, qtyI: qi, t2I: qi, u: qi ? 'Å' : 'eV', f }, ans, wr };
        }
      },
      T: { en: { w: { qty: ['energy', 'orbit radius'], t2: ['A bound electron has negative energy; the positive value is the energy needed to remove it.', 'The radius gets smaller as Z grows: divide by Z, do not multiply.'] },
        q: 'For the hydrogen-like species <b>{sp}</b> (Z = {Z}), find the {qty} of the electron in Bohr orbit <b>n = {n}</b> (in {u}). Take E₁ of H = −13.6 eV and a₀ = 0.53 Å.',
        s: '{f} = {ans} {u}.',
        t: ['Energy goes as Z² ⁄ n² but radius as n² ⁄ Z: Z is squared only in the energy.', 'Both energy and radius depend on n², not on n.', '{t2}'] } } },

    { id: 'cat2', type: 'mcq', make(r) {
        const Z = r.pick([2, 3]), n1 = r.int(1, 3), n2 = n1 + r.int(1, 3), a = n1 * n1, b = n2 * n2;
        return { v: { sp: SP[Z], Z, Z2: Z * Z, n1, n2, a, b }, ans: DR.fr(Z * Z * (b - a), a * b, 'R'),
          wr: [[DR.fr(b - a, a * b, 'R'), 0], [DR.fr(Z * Z * (b + a), a * b, 'R'), 1], [DR.fr(Z * Z * (n2 - n1), n1 * n2, 'R'), 2], [DR.fr(Z * (b - a), a * b, 'R'), 0]] };
      },
      T: { en: { q: 'In <b>{sp}</b> (Z = {Z}), an electron jumps from <b>n = {n2}</b> to <b>n = {n1}</b>. The wave number of the emitted radiation is (R = Rydberg constant):',
        s: 'ν̄ = R Z² (1 ⁄ n₁² − 1 ⁄ n₂²) = R × {Z2} × (1 ⁄ {a} − 1 ⁄ {b}) = {ans}.',
        t: ['For a hydrogen-like ion multiply by Z² = {Z2}.', 'Take the difference of the two terms, not the sum.', 'Square the quantum numbers: use 1 ⁄ n², not 1 ⁄ n.'] } } },

    { id: 'cat3', type: 'mcq', make(r) {
        const [i, j] = r.shuffle([0, 1, 2]), c = r.int(0, 2);
        const e = [lg(PM[j] / PM[i]) , lg(Math.sqrt(PM[j] / PM[i])), lg(Math.sqrt(PM[j] * PQ[j] / (PM[i] * PQ[i])))];
        // e[k] = exponent of 2 in (λi/λj)² for condition k
        const wr = [[ratio(-e[c]), 0]];
        [0, 1, 2].forEach(k => { if (k !== c) wr.push([ratio(e[k]), 1 + k]); });
        [0, 1, 2].forEach(k => { if (k !== c) wr.push([ratio(-e[k]), 0]); });
        return { v: { paI: i, pbI: j, condI: c, ruleI: c, sa: PS[i], sb: PS[j] }, ans: ratio(e[c]), wr };
      },
      T: { en: { w: { pa: ['proton', 'deuteron', 'α-particle'], pb: ['proton', 'deuteron', 'α-particle'], cond: ['move with the same speed', 'have the same kinetic energy', 'are accelerated from rest through the same potential difference'], rule: ['λ ∝ 1 ⁄ m', 'λ ∝ 1 ⁄ √m', 'λ ∝ 1 ⁄ √(mq)'] },
        q: 'A {pa} ({sa}) and a {pb} ({sb}) {cond}. Find the ratio of their de Broglie wavelengths λ({sa}) : λ({sb}).',
        s: 'λ = h ⁄ (mv) = h ⁄ √(2mK), and K = qV. Here {rule}, with m(p) : m(d) : m(α) = 1 : 2 : 4 and q = 1 : 1 : 2. So λ({sa}) : λ({sb}) = {ans}.',
        t: ['Ratio inverted: λ = h ⁄ p, so the heavier particle has the shorter wavelength.', 'That rule (λ ∝ 1 ⁄ m) is for the same speed.', 'That rule (λ ∝ 1 ⁄ √m) is for the same kinetic energy.', 'That rule (λ ∝ 1 ⁄ √(mq)) is for the same accelerating voltage, where K = qV.'] } } },

    { id: 'cat4', type: 'num', make(r) {
        const k = r.int(0, 6), n = r.int(k === 3 ? 3 : 2, 5);
        const l = r.int(k === 2 || k === 5 ? 1 : 0, Math.min(k === 4 ? n - 2 : n - 1, 3)), orb = n + ML[l];
        let cond = 'n = ' + n, ans, wr, f;
        if (k === 0) { ans = n * n; wr = [[2 * n * n, 0], [n, 2], [2 * n - 1, 1]]; f = 'n² = ' + n + '²'; }
        if (k === 1) { ans = 2 * n * n; wr = [[n * n, 0], [2 * (2 * n - 1), 1], [2 * n, 2]]; f = '2n² = 2 × ' + n + '²'; }
        if (k === 2) { cond = 'n = ' + n + ', l = ' + l; ans = 2 * (2 * l + 1); wr = [[2 * l + 1, 0], [2 * n * n, 1], [2 * l, 1]]; f = '2(2l + 1) = 2 × ' + (2 * l + 1); }
        if (k === 3) { cond = 'n = ' + n + ', mₛ = +½'; ans = n * n; wr = [[2 * n * n, 3], [n, 2], [2 * n - 1, 1]]; f = 'n² × 1 = ' + n + '²'; }
        if (k === 4) { cond = orb; ans = n - l - 1; wr = [[l, 4], [n - 1, 4], [n - l, 4]]; f = 'n − l − 1 = ' + n + ' − ' + l + ' − 1'; }
        if (k === 5) { cond = orb; ans = l; wr = [[n - l - 1, 4], [n - 1, 4], [l + 1, 4]]; f = 'l'; }
        if (k === 6) { cond = orb; ans = n - 1; wr = [[n, 4], [l, 4], [n - l - 1, 4]]; f = 'n − 1 = ' + n + ' − 1'; }
        return { v: { cond, qqI: k, f }, ans, wr };
      },
      T: { en: { w: { qq: ['how many orbitals are possible?', 'maximum number of electrons?', 'maximum number of electrons?', 'maximum number of electrons?', 'number of radial nodes?', 'number of angular nodes?', 'total number of nodes?'] },
        q: '<b>{cond}</b>: {qq}',
        s: '{f} = {ans}.',
        t: ['Each orbital holds 2 electrons: orbitals and electrons differ by a factor of 2.', 'A subshell l has (2l + 1) orbitals; a whole shell n has n² orbitals.', 'Shell n has n subshells but n² orbitals.', 'mₛ = +½ allows only one electron per orbital.', 'Radial nodes = n − l − 1, angular nodes = l, total nodes = n − 1.'] } } },

    { id: 'cat5', type: 'num', make(r) {
        const [sp, el, Z, cfg, ans, wr] = r.pick(UNP);
        return { v: { sp, el, Z, cfg }, ans, wr };
      },
      T: { en: { q: 'How many unpaired electrons are there in ground-state <b>{sp}</b>? ({el}: Z = {Z})',
        s: 'Configuration of {sp}: {cfg}. Unpaired electrons = {ans}.',
        t: ['Cr and Cu are exceptions: half-filled 3d⁵ and full 3d¹⁰ are extra stable (Cr is 3d⁵ 4s¹).', 'When a transition metal forms a cation, the 4s electrons leave first, then the 3d.', "Hund's rule: electrons fill equal-energy orbitals singly (parallel spins) before pairing.", 'Not every electron is unpaired: count only orbitals holding a single electron.', 'Count the single 4s¹ electron too.'] } } },

    { id: 'cat6', type: 'mcq', make(r) {
        const vt = r.int(0, 2);
        const valid = () => { const n = r.int(1, 4), l = r.int(0, n - 1); return qset(n, l, r.int(-l, l), r.pick([1, -1])); };
        const invalid = t => {
          const n = r.int(1, 4);
          if (t === 0) return qset(n, n, r.int(-n, n), r.pick([1, -1]));
          const l = r.int(0, n - 1);
          if (t === 1) return qset(n, l, r.pick([-1, 1]) * (l + 1), r.pick([1, -1]));
          return qset(n, l, r.int(-l, l), r.pick([0, 2]));
        };
        if (vt === 2) {
          const [el, cfg, ri] = r.pick(BAD);
          return { v: { qqI: 2, solI: 1, cfg: el + ': ' + cfg }, ans: RULE[ri], wr: [0, 1, 2, 3].filter(i => i !== ri).map(i => [RULE[i], 4 + i]) };
        }
        for (;;) {
          let ans, wr;
          if (vt === 0) { ans = valid(); wr = [[invalid(0), 0], [invalid(1), 1], [invalid(2), 2]]; }
          else { const t = r.int(0, 2); ans = invalid(t); wr = [[valid(), 3], [valid(), 3], [valid(), 3]]; }
          if (new Set([ans.k].concat(wr.map(w => w[0].k))).size < 4) continue;
          return { v: { qqI: vt, solI: 0, cfg: '(n, l, mₗ, mₛ)' }, ans, wr };
        }
      },
      T: { en: { w: { qq: ['Which set of quantum numbers is allowed?', 'Which set of quantum numbers is NOT allowed?', 'This ground-state arrangement breaks which rule?'],
          sol: ['Rules: l = 0, 1, … , n − 1; mₗ = −l … +l; mₛ = +½ or −½.', 'Aufbau: fill lower (n + l) first. Hund: singly with parallel spins before pairing. Pauli: at most 2 electrons per orbital, with opposite spins.'] },
        q: '{qq} <b>{cfg}</b>',
        s: '{sol} Answer: {ans}.',
        t: ['l can only be 0 to n − 1, so l = n is impossible.', 'mₗ runs only from −l to +l.', 'mₛ can only be +½ or −½.', 'This set obeys all the rules: l < n, |mₗ| ≤ l, mₛ = ±½.',
          'Aufbau is about the order of filling (lower n + l first); that order is fine here.', "Hund's rule is about singly filling equal-energy orbitals before pairing; that is fine here.", 'Pauli allows at most two electrons, of opposite spin, in one orbital; that is fine here.', 'The uncertainty principle is about position and momentum, not about filling orbitals.'] } } }
  ]);
})();
