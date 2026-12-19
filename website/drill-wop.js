// Exam Drill chapter: Wave Optics (AP Inter 2nd year physics / JEE Main). Original problems.
(function () {
  const ok2 = x => isFinite(x) && Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const c = x => Math.round(x * 1e6) / 1e6;
  // fringe width in mm from λ (nm), D (m), d (mm)
  const pickYD = r => { for (;;) {
    const lam = r.pick([400, 450, 480, 500, 540, 600, 640, 700]), D = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), d = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]);
    const b = c(lam * D / (d * 1000));
    if (ok2(b) && ok2(b / 2) && b >= 0.5 && b <= 10) return { lam, D, d, b };
  } };
  DR.add('wop', { subj: 'physics', name: { en: 'Wave Optics' }, sub: { en: 'Young\'s double slit, fringes, single slit, polarisation' } }, [
    { id: 'wop1', type: 'num', unit: 'mm', make(r) {
        const { lam, D, d, b } = pickYD(r);
        return { v: { lam, Dc: DR.n(D * 100), D: DR.n(D), d: DR.n(d) }, ans: b, wr: [[c(b / 2), 0], [c(2 * b), 1], [c(b * 100), 2]] };
      },
      T: { en: { q: 'In Young\'s double slit experiment, light of wavelength <b>{lam} nm</b> falls on slits <b>{d} mm</b> apart. The screen is <b>{Dc} cm</b> away. Find the distance between two neighbouring bright fringes (in mm).',
        s: 'β = λD ⁄ d = {lam} × 10⁻⁹ × {D} ⁄ ({d} × 10⁻³) m = {ans} mm.',
        t: ['That is bright-to-dark distance (β/2). Two neighbouring bright fringes are one full β apart.', '2λD/d is the width of the central maximum in single-slit diffraction (with slit width d), not the fringe width.', 'Convert D from cm to metres ({Dc} cm = {D} m).'] } } },

    { id: 'wop2', type: 'num', unit: 'mm', make(r) {
        const { lam, D, d, b } = pickYD(r), n = r.int(2, 5);
        return { v: { lam, D: DR.n(D), d: DR.n(d), n, b: DR.n(b), m: 2 * n - 1 }, ans: c((2 * n - 1) * b / 2), wr: [[c(n * b), 0], [c((2 * n + 1) * b / 2), 1], [c((2 * n - 1) * b), 2]] };
      },
      T: { en: { q: 'In a double slit experiment, λ = <b>{lam} nm</b>, slit separation = <b>{d} mm</b>, screen distance = <b>{D} m</b>. How far from the central bright fringe is the dark fringe number <b>{n}</b> (in mm)?',
        s: 'β = λD ⁄ d = {b} mm. The n-th dark fringe is at (2n − 1)β ⁄ 2 = {m} × {b} ⁄ 2 = {ans} mm.',
        t: ['nβ is the n-th bright fringe. Dark fringes lie halfway between bright ones.', 'The first dark fringe is at β/2, so the n-th is at (2n − 1)β/2, not (2n + 1)β/2.', 'You forgot to halve: y = (2n − 1)λD/(2d).'] } } },

    { id: 'wop3', type: 'num', unit: 'mm', make(r) {
        for (;;) {
          const [p, q] = r.pick([[4, 3], [3, 2], [5, 4], [5, 3]]), b = c(p * r.int(1, 6) * r.pick([0.1, 0.2, 0.5]));
          const ans = c(b * q / p), mu = p / q;
          if (ok2(ans) && ok2(b) && ok2(b * mu)) return { v: { p, q, b: DR.n(b) }, ans, wr: [[c(b * mu), 0], [b, 1], [c(b * (mu - 1)), 2]] };
        }
      },
      T: { en: { q: 'The fringe width in a double slit experiment is <b>{b} mm</b> in air. The whole set-up is now placed in a liquid of refractive index <b>{p}/{q}</b>. Find the new fringe width (in mm).',
        s: 'In the liquid λ becomes λ ⁄ μ, and β = λD ⁄ d. So β′ = β ⁄ μ = {b} × {q} ⁄ {p} = {ans} mm.',
        t: ['Light is slower in the liquid, so λ and β get smaller. Divide by μ.', 'The wavelength changes in the liquid, so the fringe width changes too.', '(μ − 1) is used for the shift caused by a thin sheet over one slit, not for immersion.'] } } },

    { id: 'wop4', type: 'num', unit: 'mm', make(r) {
        for (;;) {
          const lam = r.pick([400, 450, 500, 600, 700]), D = r.pick([0.5, 1, 1.5, 2]), a = r.pick([0.1, 0.2, 0.25, 0.4, 0.5]);
          const h = c(lam * D / (a * 1000));
          if (ok2(h) && ok2(h / 2) && h >= 0.5) return { v: { lam, D: DR.n(D), a: DR.n(a), h: DR.n(h) }, ans: 2 * h, wr: [[h, 0], [c(h / 2), 1], [4 * h, 2]] };
        }
      },
      T: { en: { q: 'Light of wavelength <b>{lam} nm</b> passes through a single slit of width <b>{a} mm</b>. The screen is <b>{D} m</b> away. Find the width of the central bright band (in mm).',
        s: 'The first minima are at y = λD ⁄ a = {h} mm on each side. Width of central maximum = 2λD ⁄ a = {ans} mm.',
        t: ['λD/a reaches only from the centre to the first minimum. The band spreads on both sides.', 'The first minimum is at a sinθ = λ, so y = λD/a, not λD/2a.', 'You doubled twice. The first minima are λD/a on each side, so the width is 2λD/a.'] } } },

    { id: 'wop5', type: 'num', unit: 'W/m²', make(r) {
        const I0 = r.pick([16, 32, 40, 48, 64, 80, 96]), th = r.pick([30, 60]), c2 = th === 30 ? 0.75 : 0.25, s2 = 1 - c2;
        return { v: { I0, th, h: I0 / 2, c2: DR.n(c2) }, ans: I0 / 2 * c2, wr: [[I0 * c2, 0], [c(I0 / 2 * Math.cos(th * Math.PI / 180)), 1], [I0 / 2 * s2, 2]] };
      },
      T: { en: { q: 'Unpolarised light of intensity <b>{I0} W/m²</b> passes through a polariser and then an analyser whose axis is at <b>{th}°</b> to the polariser. Find the intensity that comes out (in W/m²).',
        s: 'The polariser passes half: {I0} ⁄ 2 = {h} W/m². Malus\' law: I = {h} × cos²{th}° = {h} × {c2} = {ans} W/m².',
        t: ['The first polariser cuts unpolarised light to half before the analyser acts.', 'Malus\' law uses cos²θ, not cosθ.', 'Malus\' law uses cos²θ, where θ is the angle between the two axes.'] } } },

    { id: 'wop6', type: 'mcq', unit: '× 10⁸ m/s', make(r) {
        const [p, q] = r.pick([[4, 3], [12, 5], [15, 8], [3, 2], [5, 4], [2, 1]]), mu = p / q;
        return { v: { p, q, t: q === 1 ? p : p + '/' + q }, ans: c(3 / mu), wr: [[c(3 * mu), 0], [c(3 * p / Math.hypot(p, q)), 1], [c(mu), 2]] };
      },
      T: { en: { q: 'Light reflected from a glass surface is completely plane polarised when tan i = <b>{t}</b> (i = angle of incidence). Find the speed of light in this glass. c = 3 × 10⁸ m/s.',
        s: 'Brewster\'s law: μ = tan i<sub>B</sub> = {t}. Speed v = c ⁄ μ = 3 × 10⁸ × {q} ⁄ {p} = {ans} × 10⁸ m/s.',
        t: ['Light is slower in glass: v = c/μ, not cμ.', 'Brewster\'s law is μ = tan iB. μ = 1/sin C is for the critical angle.', 'That is the refractive index. The speed is c/μ.'] } } }
  ]);
})();
