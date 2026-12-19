// Exam Drill chapter: Waves (AP Inter 2nd year physics / JEE Main). Original problems.
(function () {
  const ok2 = x => isFinite(x) && Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const c = x => Math.round(x * 1e6) / 1e6;
  DR.add('wav', { subj: 'physics', name: { en: 'Waves' }, sub: { en: 'Wave speed, strings, pipes, beats, Doppler effect, loudness' } }, [
    { id: 'wav1', type: 'num', unit: 'cm', make(r) {
        for (;;) {
          const v = r.pick([320, 330, 340, 350, 360]), f = r.pick([200, 250, 320, 400, 500, 550, 640, 680, 800, 850, 1000]);
          const lam = c(v * 100 / f);
          if (ok2(lam / 4) && lam >= 20) return { v: { v, f, lam: DR.n(lam) }, ans: c(lam / 2), wr: [[lam, 0], [c(lam / 200), 1], [c(lam / 4), 2]] };
        }
      },
      T: { en: { q: 'A source of frequency <b>{f} Hz</b> sends sound through air at <b>{v} m/s</b>. Find the distance between a compression and the nearest rarefaction (in cm).',
        s: 'λ = v ⁄ f = {v} ⁄ {f} m = {lam} cm. A compression and the next rarefaction are half a wavelength apart: {lam} ⁄ 2 = {ans} cm.',
        t: ['That is a full wavelength (compression to compression). Compression to rarefaction is λ/2.', 'That is λ/2 in metres. The answer is asked in cm.', 'λ/4 is the node–antinode distance. Compression to nearest rarefaction is λ/2.'] } } },

    { id: 'wav2', type: 'num', unit: 'Hz', make(r) {
        for (;;) {
          const v = r.pick([20, 30, 40, 50, 60, 80, 100, 120]), mu = r.pick([1, 2, 4, 5, 8, 10]), L = r.pick([0.4, 0.8, 1.25, 1.5, 2]);
          const m = c(mu * L), T = c(v * v * mu / 1000), f = c(v / (2 * L));
          if (ok2(m) && ok2(T) && T >= 1 && ok2(f) && f >= 10) return { v: { L: DR.n(L), m: DR.n(m), T: DR.n(T), mu: String(mu / 1000), vv: v, L2: DR.n(2 * L) }, ans: f, wr: [[v, 0], [c(v / L), 1], [c(v / (4 * L)), 2]] };
        }
      },
      T: { en: { q: 'A wire of length <b>{L} m</b> and mass <b>{m} g</b> is fixed at both ends and stretched with a tension of <b>{T} N</b>. Find its fundamental frequency (in Hz).',
        s: 'μ = mass ⁄ length = {mu} kg/m. Wave speed v = √(T ⁄ μ) = √({T} ⁄ {mu}) = {vv} m/s. Fundamental: L = λ ⁄ 2, so f = v ⁄ 2L = {vv} ⁄ {L2} = {ans} Hz.',
        t: ['That is the wave speed in m/s, not the frequency. Use f = v/2L.', 'In the fundamental mode the wire holds half a wavelength: f = v/2L, not v/L.', 'v/4L is for a pipe closed at one end. A wire fixed at both ends has L = λ/2.'] } } },

    { id: 'wav3', type: 'num', unit: 'Hz', make(r) {
        for (;;) {
          const v = r.pick([320, 330, 340, 350, 360]), L = r.pick([10, 15, 16, 20, 25, 30, 40, 50, 60, 75, 80]);
          const f1 = c(v * 100 / (4 * L));
          if (Number.isInteger(f1)) return { v: { v, L, f1 }, ans: 3 * f1, wr: [[f1, 0], [2 * f1, 1], [6 * f1, 2]] };
        }
      },
      T: { en: { q: 'A pipe <b>{L} cm</b> long is closed at one end. Speed of sound is <b>{v} m/s</b>. Find the frequency of its first overtone (in Hz).',
        s: 'Closed pipe: fundamental f₁ = v ⁄ 4L = {v} ⁄ (4 × {L} ⁄ 100) = {f1} Hz. Only odd harmonics occur, so the first overtone is 3f₁ = {ans} Hz.',
        t: ['That is the fundamental. The first overtone is the next allowed mode.', 'A closed pipe has only odd harmonics: the first overtone is 3f₁, not 2f₁.', 'You used the open-pipe formula 3v/2L. A pipe closed at one end has f = nv/4L (n odd).'] } } },

    { id: 'wav4', type: 'num', unit: 'dB', make(r) {
        const k = r.pick([10, 100, 1000]), e = Math.round(Math.log10(k));
        return { v: { k, e, e2: 2 * e }, ans: 20 * e, wr: [[10 * e, 0], [2 * e, 1], [k * k, 2]] };
      },
      T: { en: { q: 'The amplitude of a sound wave is made <b>{k} times</b> larger. By how much does its intensity level rise (in dB)?',
        s: 'I ∝ A², so the intensity becomes {k}² times. Rise = 10 log₁₀(I₂ ⁄ I₁) = 10 × {e2} = {ans} dB.',
        t: ['Intensity goes as amplitude squared, so the ratio is {k}², not {k}.', 'That is the rise in bels. 1 B = 10 dB.', 'That is the intensity ratio. Loudness in dB uses 10 log of the ratio.'] } } },

    { id: 'wav5', type: 'mcq', unit: 'Hz', make(r) {
        const f = r.pick([256, 288, 320, 384, 400, 426, 480, 512]), b = r.int(3, 8), d = r.int(1, b - 1), hi = r() < .5;
        const b2 = hi ? b - d : b + d, s = hi ? 1 : -1;
        return { v: { f, b, b2, sg: hi ? '+' : '−', rel: hi ? '&gt;' : '&lt;' }, ans: f + s * b, wr: [[f - s * b, 0], [f + s * b2, 1], [f - s * b2, 2]] };
      },
      T: { en: { q: 'Fork A gives <b>{b} beats/s</b> with fork B of <b>{f} Hz</b>. When A is loaded with a little wax, the beats become <b>{b2} per second</b>. Find the frequency of A (in Hz).',
        s: 'A is {f} ± {b} Hz. Wax lowers A\'s frequency. The beats went from {b} to {b2}, so f<sub>A</sub> {rel} {f}. f<sub>A</sub> = {f} {sg} {b} = {ans} Hz.',
        t: ['Loading with wax lowers A\'s frequency. If the beats fall, A was above B; if they rise, A was below B.', 'Use the beats before loading ({b}/s) to find A\'s own frequency.', 'Use the beats before loading, and remember wax lowers the frequency.'] } } },

    { id: 'wav6', type: 'mcq', unit: 'Hz', make(r) {
        for (;;) {
          const v = r.pick([320, 330, 340, 350, 360]), vs = r.pick([10, 20, 30, 40]), tw = r() < .5, f = 10 * r.int(30, 100);
          const den = tw ? v - vs : v + vs, ans = c(f * v / den);
          if (ok2(ans)) return { v: { v, vs, f, dirI: tw ? 0 : 1, sg: tw ? '−' : '+', den },
            ans, wr: [[c(f * v / (tw ? v + vs : v - vs)), 0], [c(f * (tw ? v + vs : v - vs) / v), 1], [c(f * den / v), 2]] };
        }
      },
      T: { en: { w: { dir: ['towards', 'away from'] }, q: 'A whistle of <b>{f} Hz</b> moves at <b>{vs} m/s</b> <b>{dir}</b> a person standing still. Speed of sound = <b>{v} m/s</b>. What frequency does the person hear (in Hz)?',
        s: 'Moving source: f′ = f · v ⁄ (v {sg} v<sub>s</sub>) = {f} × {v} ⁄ {den} = {ans} Hz.',
        t: ['Sign mix-up: a source coming closer gives a higher pitch, going away a lower pitch.', 'That is the moving-observer formula f(v ± v₀)/v. Here the source moves.', 'The ratio is upside down: for a moving source v stays on top, f′ = f·v/(v ∓ vₛ).'] } } }
  ]);
})();
