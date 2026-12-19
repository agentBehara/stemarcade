// Exam Drill chapter: Communication Systems (AP Inter 2nd year physics / JEE Main). Original problems.
(function () {
  const ok2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const r2 = x => Math.round(x * 100) / 100;
  const sci = x => {
    let e = Math.floor(Math.log10(x) + 1e-9), m = Math.round(x / Math.pow(10, e) * 100) / 100;
    if (m >= 10) { m = Math.round(m) / 10; e++; }
    return { h: (m === 1 ? '' : DR.n(m) + ' × ') + '10<sup>' + e + '</sup>', k: 'e' + m + '_' + e, x: m * Math.pow(10, e) };
  };

  DR.add('comm', { subj: 'physics', name: { en: 'Communication Systems' }, sub: { en: 'Antennas, amplitude modulation, sidebands, TV range, sky waves' } }, [
    { id: 'comm1', type: 'num', unit: 'm', make(r) {
        const f = r.pick([3, 5, 7.5, 15, 25, 30, 50, 75, 150, 300]);
        return { v: { f: DR.n(f), lam: DR.n(300 / f) }, ans: r2(75 / f), wr: [[r2(300 / f), 0], [r2(150 / f), 1], [r2(75000 / f), 2]] };
      },
      T: { en: { q: 'A quarter-wave (λ ⁄ 4) antenna is used to send a signal of frequency <b>{f} MHz</b>. Find the length of the antenna (in m). c = 3 × 10<sup>8</sup> m/s.',
        s: 'λ = c ⁄ f = 3 × 10<sup>8</sup> ⁄ ({f} × 10<sup>6</sup>) = {lam} m. Length = λ ⁄ 4 = {ans} m.',
        t: ['That is the full wavelength. The antenna is λ/4 long.', 'That is λ/2 (a half-wave dipole). Here it is a quarter-wave antenna.', '1 MHz = 10⁶ Hz, not 10³ Hz.'] } } },

    { id: 'comm2', type: 'num', make(r) {
        for (;;) {
          const mx = r.int(6, 24), mn = r.int(1, mx - 2);
          const mu = (mx - mn) / (mx + mn), w0 = mn / mx, w1 = (mx - mn) / mx, w2 = (mx - mn) / 2;
          if (![mu, w0, w1, w2].every(ok2) || new Set([mu, w0, w1, w2]).size < 4) continue;
          return { v: { mx, mn, d: mx - mn, s: mx + mn }, ans: mu, wr: [[w0, 0], [w1, 1], [w2, 2]] };
        }
      },
      T: { en: { q: 'An AM wave on a CRO swings between a maximum amplitude of <b>{mx} V</b> and a minimum amplitude of <b>{mn} V</b>. Find the modulation index.',
        s: 'μ = (A<sub>max</sub> − A<sub>min</sub>) ⁄ (A<sub>max</sub> + A<sub>min</sub>) = {d} ⁄ {s} = {ans}.',
        t: ['μ is not A<sub>min</sub>/A<sub>max</sub>. Use (A<sub>max</sub> − A<sub>min</sub>)/(A<sub>max</sub> + A<sub>min</sub>).', 'Divide by A<sub>max</sub> + A<sub>min</sub> (twice the carrier amplitude), not by A<sub>max</sub>.', 'That is the message amplitude A<sub>m</sub> in volts. μ = A<sub>m</sub>/A<sub>c</sub> has no unit.'] } } },

    { id: 'comm3', type: 'num', unit: 'kHz', make(r) {
        const fc = r.pick([500, 600, 800, 1000]), fm = r.pick([8, 10, 12, 15, 20]), k = r.int(0, 2);
        const opt = [
          [fc + fm, [[fc - fm, 1], [2 * fm, 2], [fc + 2 * fm, 4]]],
          [fc - fm, [[fc + fm, 1], [2 * fm, 2], [fc - 2 * fm, 4]]],
          [2 * fm, [[fm, 0], [fc + fm, 3], [2 * fc, 5]]]][k];
        return { v: { fc, fm, aI: k, u: fc + fm, l: fc - fm }, ans: opt[0], wr: opt[1] };
      },
      T: { en: { w: { a: ['upper sideband frequency', 'lower sideband frequency', 'bandwidth'] }, q: 'A carrier of <b>{fc} kHz</b> is amplitude modulated by an audio signal of <b>{fm} kHz</b>. Find the <b>{a}</b> (in kHz).',
        s: 'Sidebands: f<sub>c</sub> + f<sub>m</sub> = {u} kHz and f<sub>c</sub> − f<sub>m</sub> = {l} kHz. Bandwidth = {u} − {l} = 2f<sub>m</sub>. Answer: {ans} kHz.',
        t: ['Bandwidth = USB − LSB = 2f<sub>m</sub>, not f<sub>m</sub>.', 'You found the other sideband: USB = f<sub>c</sub> + f<sub>m</sub>, LSB = f<sub>c</sub> − f<sub>m</sub>.', 'That is the bandwidth (2f<sub>m</sub>), not a sideband frequency.', 'That is the upper sideband frequency, not the bandwidth.', 'The sidebands are at f<sub>c</sub> ± f<sub>m</sub>, not f<sub>c</sub> ± 2f<sub>m</sub>.', 'Bandwidth is the difference of the two sideband frequencies, not their sum.'] } } },

    { id: 'comm4', type: 'num', unit: 'km', make(r) {
        const k = r.int(2, 9), h = 5 * k * k;
        return { v: { h, hk: String(+(h / 1000).toFixed(3)), P: 64 * k * k }, ans: 8 * k, wr: [[8000 * k, 0], [16 * k, 1], [r2(8 * k / Math.SQRT2), 2]] };
      },
      T: { en: { q: 'A TV tower is <b>{h} m</b> tall. Up to what distance (in km) from the tower can its signal be received directly? Radius of the earth R = 6400 km.',
        s: 'h = {h} m = {hk} km. d = √(2Rh) = √(2 × 6400 × {hk}) = √{P} = {ans} km.',
        t: ['That is in metres. Put h in km when R is in km.', 'd = √(2Rh) is the radius of the area covered, not its diameter.', 'You missed the 2: d = √(2Rh).'] } } },

    { id: 'comm5', type: 'num', unit: 'MHz', make(r) {
        const k = r.int(1, 4), sc = r() < 0.5, si = sc ? 0.8 : 0.6, co = sc ? 0.6 : 0.8, fc = 9 * k;
        return { v: { N: sci(k * k * 1e12), sq: k === 1 ? '10<sup>6</sup>' : k + ' × 10<sup>6</sup>', fc, si: DR.n(si), co: DR.n(co) }, ans: r2(fc / co),
          wr: [[fc, 0], [r2(fc * co), 1], [r2(fc / si), 2]] };
      },
      T: { en: { q: 'An ionospheric layer has maximum electron density <b>{N} m<sup>−3</sup></b>. A sky wave meets it at angle of incidence i with <b>sin i = {si}</b> (cos i = {co}). Find the maximum usable frequency (in MHz). Take f<sub>c</sub> = 9√N.',
        s: 'Critical frequency f<sub>c</sub> = 9√N = 9 × {sq} Hz = {fc} MHz. MUF = f<sub>c</sub> ⁄ cos i = {fc} ⁄ {co} = {ans} MHz.',
        t: ['That is the critical frequency, for a wave going straight up. A slanting wave can use a higher frequency.', 'MUF = f<sub>c</sub>/cos i (f<sub>c</sub> sec i). Divide by cos i, do not multiply.', 'Use cos i, not sin i: the angle of incidence is measured from the normal.'] } } },

    { id: 'comm6', type: 'num', unit: 'W', make(r) {
        for (;;) {
          const Pc = r.pick([100, 200, 400, 500, 800, 1000]), mu = r.pick([0.2, 0.4, 0.5, 0.6, 0.8]);
          const P = Pc * (1 + mu * mu / 2), w0 = Pc * (1 + mu * mu), w1 = Pc * (1 + mu / 2), w2 = Pc * mu * mu / 2;
          if (![P, w0, w1, w2].every(ok2)) continue;
          return { v: { Pc, mu: DR.n(mu), sb: r2(w2) }, ans: r2(P), wr: [[r2(w0), 0], [r2(w1), 1], [r2(w2), 2]] };
        }
      },
      T: { en: { q: 'A carrier wave of power <b>{Pc} W</b> is amplitude modulated with modulation index <b>{mu}</b>. Find the total power (in W) of the modulated wave.',
        s: 'P<sub>t</sub> = P<sub>c</sub> (1 + μ² ⁄ 2) = {Pc} × (1 + {mu}² ⁄ 2) = {Pc} + {sb} = {ans} W.',
        t: ['The two sidebands together carry P<sub>c</sub>μ²/2, not P<sub>c</sub>μ².', 'Square the modulation index: P<sub>t</sub> = P<sub>c</sub>(1 + μ²/2).', 'That is the sideband power only. Add the carrier power.'] } } }
  ]);
})();
