// Exam Drill chapter: Dual Nature of Radiation and Matter (AP Inter 2nd year physics / JEE Main). hc = 1240 eV·nm. Original problems.
(function () {
  const ok2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const r2 = x => Math.round(x * 100) / 100;
  // value with 4 significant figures (for answers like 0.6135)
  const sig = x => { const s = String(+x.toPrecision(4)); return { h: s, k: 'g' + s, x }; };
  // a × 10^e in scientific form, mantissa to 2 dp
  const sci = x => {
    let e = Math.floor(Math.log10(x) + 1e-9), m = Math.round(x / Math.pow(10, e) * 100) / 100;
    if (m >= 10) { m = Math.round(m) / 10; e++; }
    const es = e < 0 ? '−' + (-e) : String(e);
    return { h: (m === 1 ? '' : DR.n(m) + ' × ') + '10<sup>' + es + '</sup>', k: 'e' + m + '_' + e, x: m * Math.pow(10, e) };
  };
  const EV = { 124: 10, 155: 8, 200: 6.2, 248: 5, 310: 4, 400: 3.1, 496: 2.5, 620: 2 }; // λ (nm) → photon energy (eV)
  const LS = Object.keys(EV).map(Number);
  // threshold-wavelength combos: photon λ, work function φ, KEmax K, all clean
  const TH = [];
  [124, 155, 200, 248, 310, 400].forEach(l => [1.24, 1.55, 2, 2.48, 2.5, 3.1, 4, 5].forEach(p => {
    const E = EV[l], K = Math.round((E - p) * 100) / 100;
    if (K >= 0.5 && Math.abs(K - p) > 0.01 && ok2(1240 / p)) TH.push([l, p, K]);
  }));

  DR.add('dual', { subj: 'physics', name: { en: 'Dual Nature of Radiation and Matter' }, sub: { en: 'Photons, photoelectric effect, stopping potential, de Broglie waves' } }, [
    { id: 'dual1', type: 'num', unit: 'eV', make(r) {
        const ln = r.pick([124, 155, 248, 310, 620, 1240]), E = 1240 / ln;
        return { v: { la: ln * 10, ln }, ans: E, wr: [[E / 10, 0], [E * 10, 1], [E / 100, 2]] };
      },
      T: { en: { q: 'Find the energy (in eV) of a photon of wavelength <b>{la} Å</b>. Take hc = 1240 eV·nm.',
        s: '{la} Å = {ln} nm (1 nm = 10 Å). E = hc ⁄ λ = 1240 ⁄ {ln} = {ans} eV.',
        t: ['You used the wavelength in Å with hc in eV·nm. Change Å to nm first (divide by 10).', 'You changed Å to nm but then used 12400, which is hc in eV·Å. Use 1240 with nm.', 'To change Å to nm, divide by 10, not multiply.'] } } },

    { id: 'dual2', type: 'num', unit: 'V', make(r) {
        for (;;) {
          const l = r.pick([124, 155, 200, 248, 310]), l0 = r.pick([248, 310, 400, 496, 620]);
          if (l0 <= l) continue;
          const E = EV[l], W = EV[l0], V = Math.round((E - W) * 100) / 100, sub = 1240 / (l0 - l);
          if (!ok2(sub) || V < 0.5 || new Set([V, sub, E, W]).size < 4) continue;
          return { v: { l, l0, E: DR.n(E), W: DR.n(W) }, ans: V, wr: [[sub, 0], [E, 1], [W, 2]] };
        }
      },
      T: { en: { q: 'Light of wavelength <b>{l} nm</b> falls on a metal whose threshold wavelength is <b>{l0} nm</b>. Find the stopping potential (in V). Take hc = 1240 eV·nm.',
        s: 'Photon energy = 1240 ⁄ {l} = {E} eV. Work function = 1240 ⁄ {l0} = {W} eV. eV₀ = {E} − {W}, so V₀ = {ans} V.',
        t: ['You subtracted the wavelengths. Subtract the energies: 1240/λ − 1240/λ₀.', 'That is the photon energy. Subtract the work function first.', 'That is the work function. The stopping potential comes from what is left after it.'] } } },

    { id: 'dual3', type: 'num', unit: 'nm', make(r) {
        const [l, p, K] = r.pick(TH), E = EV[l];
        return { v: { l, K: DR.n(K), E: DR.n(E), p: DR.n(p) }, ans: 1240 / p, wr: [[r2(1240 / K), 0], [r2(1240 / (E + K)), 1], [l, 2]] };
      },
      T: { en: { q: 'Light of wavelength <b>{l} nm</b> ejects electrons with maximum kinetic energy <b>{K} eV</b> from a metal. Find the threshold wavelength (in nm). Take hc = 1240 eV·nm.',
        s: 'Photon energy = 1240 ⁄ {l} = {E} eV. Work function φ = {E} − {K} = {p} eV. λ₀ = 1240 ⁄ φ = 1240 ⁄ {p} = {ans} nm.',
        t: ['You used the kinetic energy as the work function. φ = E − KEmax.', 'φ = E − KEmax: subtract the kinetic energy, do not add it.', 'That is the given wavelength. The threshold wavelength is longer: λ₀ = hc/φ.'] } } },

    { id: 'dual4', type: 'mcq', unit: 'Å', make(r) {
        const s = r.pick([20, 30, 50, 60, 100, 150]), V = s * s;
        return { v: { V, s }, ans: sig(12.27 / s), wr: [[sig(1.227 / s), 0], [sig(12.27 / V), 1], [sig(12.27 * s), 2]] };
      },
      T: { en: { q: 'An electron at rest is accelerated through <b>{V} V</b>. Find its de Broglie wavelength (in Å). Use λ = 1.227 ⁄ √V nm.',
        s: '√{V} = {s}. λ = 1.227 ⁄ {s} nm = 12.27 ⁄ {s} Å = {ans} Å.',
        t: ['That is the value in nm. 1 nm = 10 Å, so multiply by 10.', 'You forgot the square root of V.', 'Formula upside down: λ = 1.227/√V, so a larger V gives a shorter wavelength.'] } } },

    { id: 'dual5', type: 'mcq', unit: 's⁻¹', make(r) {
        const [l, E, EJ] = r.pick([[620, 2, 3.2], [496, 2.5, 4], [310, 4, 6.4], [248, 5, 8]]);
        const c = r.pick([1, 2, 3, 5]), k = r.int(15, 17), P = Math.round(c * EJ * 100) / 100, Pw = P * Math.pow(10, k - 16), n = c * Math.pow(10, k);
        // P shown in mW: P (mW) = c·EJ·10^(k−16)
        return { v: { l, E: DR.n(E), P: DR.n(Pw), EJ: DR.n(EJ) }, ans: sci(n), wr: [[sci(n * 1000), 0], [sci(n / 10), 1], [sci(Pw / 1000 / E), 2]] };
      },
      T: { en: { q: 'A lamp gives out <b>{P} mW</b> of light of wavelength <b>{l} nm</b>. How many photons does it emit per second? Take hc = 1240 eV·nm and 1 eV = 1.6 × 10<sup>−19</sup> J.',
        s: 'E = 1240 ⁄ {l} = {E} eV = {EJ} × 10<sup>−19</sup> J. n = P ⁄ E = {P} × 10<sup>−3</sup> ⁄ ({EJ} × 10<sup>−19</sup>) = {ans} per second.',
        t: ['Change mW to W first (× 10⁻³).', 'You used 12400 with λ in nm. 12400 is for Å; with nm use 1240.', 'You divided by the energy in eV. Change eV to joules (× 1.6 × 10⁻¹⁹) first.'] } } },

    { id: 'dual6', type: 'num', unit: 'V', make(r) {
        for (;;) {
          const l = r.pick([248, 310, 400, 496, 620]), E = EV[l], V1 = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]);
          if (V1 >= E - 0.5) continue;
          return { v: { l, V1: DR.n(V1), E: DR.n(E), l2: l / 2, E2: DR.n(2 * E), W: DR.n(E - V1) }, ans: E + V1, wr: [[2 * V1, 0], [2 * E, 1], [V1, 2]] };
        }
      },
      T: { en: { q: 'Light of wavelength <b>{l} nm</b> gives a stopping potential of <b>{V1} V</b> for a metal. Find the stopping potential (in V) when light of wavelength <b>{l2} nm</b> is used. Take hc = 1240 eV·nm.',
        s: 'First: E = 1240 ⁄ {l} = {E} eV, so φ = {E} − {V1} = {W} eV. Now E = 1240 ⁄ {l2} = {E2} eV. V₀ = {E2} − {W} = {ans} V.',
        t: ['Halving λ doubles the photon energy, but the work function stays the same, so V₀ does not simply double.', 'You forgot to subtract the work function.', 'The stopping potential depends on the frequency of light, so it changes.'] } } }
  ]);
})();
