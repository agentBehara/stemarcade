// Exam Drill chapter: Chemical Kinetics (AP Inter 2nd year chemistry / JEE Main). Original problems.
(function () {
  const hash = s => { let a = 7; for (const ch of s) a = (a * 131 + ch.codePointAt(0)) % 1000003; return a + 0.5; };
  const SUP = ['⁰', '', '²', '³'];
  const law = (a, b) => 'rate = k' + (a ? '[A]' + SUP[a] : '') + (b ? '[B]' + SUP[b] : '');
  // unit of k for exponent e of (mol L⁻¹)
  const UN = { 1: 'mol L⁻¹ s⁻¹', 0: 's⁻¹', '-1': 'L mol⁻¹ s⁻¹', '-2': 'L² mol⁻² s⁻¹', 2: 'mol² L⁻² s⁻¹' };
  const U = e => ({ h: UN[e], k: 'ku' + e, x: e });
  const fm = x => String(Math.round(x * 10000) / 10000);

  DR.add('ckin', { subj: 'chemistry', name: { en: 'Chemical Kinetics' }, sub: { en: 'Rate laws and units, half-life, concentration and temperature effects, Arrhenius' } }, [
    { id: 'ckin1', type: 'mcq', make(r) {
        for (;;) {
          const a = r.int(0, 2), b = r.int(0, 2), n = a + b;
          if (n > 3) continue;
          const ans = U(1 - n), wr = [[U(1), 0], [U(1 - a), 1], [U(n - 1), 2]];
          if (new Set([ans.k].concat(wr.map(w => w[0].k))).size < 4) continue;
          return { v: { law: law(a, b), a, b, n }, ans, wr };
        }
      },
      T: { en: { q: 'For a reaction, <b>{law}</b>. The unit of the rate constant k is',
        s: 'Overall order n = {a} + {b} = {n}. Unit of k = (mol L⁻¹)<sup>1−n</sup> s⁻¹ = {ans}.',
        t: ['That is the unit of the rate itself; it fits k only for a zero-order reaction.', 'Use the overall order (sum of all powers), not the order in A alone.', 'Sign of the power flipped: k has unit (mol L⁻¹)<sup>1−n</sup> s⁻¹.'] } } },

    { id: 'ckin2', type: 'mcq', unit: 'min', make(r) {
        if (r() < 0.5) {
          const T = r.pick([5, 10, 15, 20, 25, 30, 40]), [x, R, m] = r.pick([[75, 4, 2], [87.5, 8, 3], [93.75, 16, 4]]);
          const lg = DR.n(0.3 * m), tau = T / 0.3;
          return { v: { giv: 't½ = ' + T + ' min', x: DR.n(x), R, st: '2.303 ⁄ k = t½ ⁄ log 2 = ' + T + ' ⁄ 0.30; t = (' + T + ' ⁄ 0.30) × log ' + R + ' = (' + T + ' ⁄ 0.30) × ' + lg },
            ans: m * T, wr: [[T * x / 50, 0], [tau * Math.log10(100 / x), 1], [m * T / 2.303, 2]] };
        }
        let tau, ks, x, R, m;
        do { [tau, ks] = r.pick([[10, '0.2303'], [50, '4.606 × 10⁻²'], [100, '2.303 × 10⁻²']]); [x, R, m] = r.pick([[90, 10, 1], [99, 100, 2], [99.9, 1000, 3]]); } while (tau * Math.log10(100 / x) < 0.1);
        return { v: { giv: 'k = ' + ks + ' min⁻¹', x: DR.n(x), R, st: '2.303 ⁄ k = ' + tau + ' min; t = ' + tau + ' × log ' + R + ' = ' + tau + ' × ' + m },
          ans: m * tau, wr: [[0.3 * tau * x / 50, 0], [tau * Math.log10(100 / x), 1], [m * tau / 2.303, 2]] };
      },
      T: { en: { q: 'A first-order reaction has <b>{giv}</b>. How long (in min) does it take to reach <b>{x}%</b> completion? (log 2 = 0.30)',
        s: 't = (2.303 ⁄ k) log ([A]₀ ⁄ [A]). Here [A]₀ ⁄ [A] = 100 ⁄ (100 − {x}) = {R}. {st} = {ans} min.',
        t: ['First-order decay is not linear: each half-life removes half of what is left, not a fixed amount.', 'Completed and remaining swapped: [A] is the amount left, 100 − {x}.', 'You dropped the 2.303 that converts ln to log.'] } } },

    { id: 'ckin3', type: 'num', unit: 's', make(r) {
        for (;;) {
          const a = r.pick([0.2, 0.4, 0.5, 0.6, 0.8, 1, 1.2]), k = r.pick([0.01, 0.02, 0.025, 0.04, 0.05, 0.06]);
          const tm = a / (2 * k), ans = tm * 60;
          if (Math.abs(tm * 100 - Math.round(tm * 100)) > 1e-6 || ans > 6000) continue;
          return { v: { a: DR.n(a), k: fm(k), tm: fm(tm) }, ans, wr: [[a / k * 60, 0], [0.693 / k * 60, 1], [tm, 2]] };
        }
      },
      T: { en: { q: 'A zero-order reaction has [A]₀ = <b>{a} mol L⁻¹</b> and k = <b>{k} mol L⁻¹ min⁻¹</b>. Find its half-life (in seconds).',
        s: 'For zero order, t½ = [A]₀ ⁄ (2k) = {a} ⁄ (2 × {k}) = {tm} min = {tm} × 60 = {ans} s.',
        t: ['[A]₀ ⁄ k is the time for the reaction to finish completely; half-life is half of that.', '0.693 ⁄ k is the half-life of a first-order reaction.', 'k is per minute, so the answer comes out in minutes: multiply by 60 for seconds.'] } } },

    { id: 'ckin4', type: 'mcq', make(r) {
        const CH = [2, 3, 0.5];
        for (;;) {
          const a = r.int(1, 2), b = r.int(1, 2), i = r.int(0, 2), j = r.int(0, 2), dT = r.pick([10, 20, 30]);
          const p = CH[i], q = CH[j], tf = Math.pow(2, dT / 10);
          const val = x => DR.fr(Math.round(x * 8), 8);
          const base = Math.pow(p, a) * Math.pow(q, b);
          const ans = val(base * tf), wr = [[val(p * q * tf), 0], [val(base), 1], [val(base * dT / 10), 2]];
          if (new Set([ans.k].concat(wr.map(w => w[0].k))).size < 4) continue;
          return { v: { law: law(a, b), caI: i, cbI: j, dT, fa: DR.fr(Math.round(Math.pow(p, a) * 8), 8), fb: DR.fr(Math.round(Math.pow(q, b) * 8), 8), ft: tf }, ans, wr };
        }
      },
      T: { en: { w: { ca: ['doubled', 'tripled', 'halved'], cb: ['doubled', 'tripled', 'halved'] },
        q: 'For A + B → products, <b>{law}</b>. [A] is <b>{ca}</b>, [B] is <b>{cb}</b> and the temperature is raised by <b>{dT} K</b> (the rate doubles for every 10 K rise). The new rate is how many times the old rate?',
        s: 'Factor from A: {fa}; from B: {fb}; from temperature: 2<sup>{dT}/10</sup> = {ft}. Total = {fa} × {fb} × {ft} = {ans}.',
        t: ['Raise each concentration factor to its order in the rate law.', 'You left out the temperature effect.', 'The rate doubles for each 10 K step, so the factor is 2 raised to (ΔT ⁄ 10), not ΔT ⁄ 10.'] } } },

    { id: 'ckin5', type: 'mcq', unit: 'kJ mol⁻¹', make(r) {
        const [T1, T2] = r.pick([[300, 310], [300, 320], [290, 300], [300, 350], [400, 500], [300, 400]]);
        const [k, lg] = r.pick([[2, 0.30], [3, 0.48], [4, 0.60], [10, 1]]);
        const F = T1 * T2 / (T2 - T1), ans = 19.15 * F * lg / 1000;
        return { v: { T1, T2, k, lg: lg.toFixed(2), F, P: T1 * T2, d: T2 - T1 }, ans, wr: [[8.314 * F * lg / 1000, 0], [19.15 * F * k / 1000, 1], [-ans, 2]] };
      },
      T: { en: { q: 'The rate constant of a reaction becomes <b>{k} times</b> when the temperature rises from <b>{T1} K</b> to <b>{T2} K</b>. Find the activation energy (in kJ mol⁻¹). R = 8.314 J mol⁻¹ K⁻¹ (2.303R = 19.15), log {k} = {lg}.',
        s: 'log (k₂ ⁄ k₁) = (Eₐ ⁄ 2.303R) × (T₂ − T₁) ⁄ (T₁T₂). Eₐ = 19.15 × ({P} ⁄ {d}) × {lg} = 19.15 × {F} × {lg} J mol⁻¹ ≈ {ans} kJ mol⁻¹.',
        t: ['You left out 2.303: with log (base 10) use 2.303R.', 'Take the log of the ratio: log {k} = {lg}, not {k}.', 'Sign slip: 1 ⁄ T₁ − 1 ⁄ T₂ is positive, so Eₐ is positive.'] } } },

    { id: 'ckin6', type: 'num', make(r) {
        for (;;) {
          const a = r.int(0, 2), b = r.int(0, 2), p = r.pick([2, 3]), q = r.pick([2, 3]), r0 = r.pick([1, 1.5, 2, 2.5, 3]);
          const n = a + b; if (!n) continue;
          const c0 = r.pick([0.1, 0.2]);
          const cand = [[a, 0], [b, 0], [Math.pow(p, a), 1], [Math.pow(q, b), 1]], seen = new Set([n]), wr = [];
          cand.forEach(c => { if (!seen.has(c[0])) { seen.add(c[0]); wr.push(c); } });
          if (wr.length < 3) continue;
          return { v: { c0: DR.n(c0), cA: DR.n(c0 * p), cB: DR.n(c0 * q), r1: DR.n(r0), r2: DR.n(r0 * Math.pow(p, a)), r3: DR.n(r0 * Math.pow(q, b)), p, q, a, b, fa: Math.pow(p, a), fb: Math.pow(q, b) }, ans: n, wr: wr.slice(0, 3) };
        }
      },
      T: { en: { q: 'For A + B → products (concentrations in mol L⁻¹, rates in 10⁻³ mol L⁻¹ s⁻¹): Exp 1: [A] = {c0}, [B] = {c0}, rate = <b>{r1}</b>; Exp 2: [A] = {cA}, [B] = {c0}, rate = <b>{r2}</b>; Exp 3: [A] = {c0}, [B] = {cB}, rate = <b>{r3}</b>. The overall order is',
        s: 'Exp 1 → 2: [A] × {p}, rate × {fa} = {p}<sup>{a}</sup>, so order in A = {a}. Exp 1 → 3: [B] × {q}, rate × {fb} = {q}<sup>{b}</sup>, so order in B = {b}. Overall order = {a} + {b} = {ans}.',
        t: ['That is the order in one reactant only. Add the orders in A and B.', 'The rate ratio is not the order: the order is the power x with (concentration ratio)<sup>x</sup> = rate ratio.'] } } }
  ]);
})();
