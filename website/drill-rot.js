// Exam Drill chapter: Systems of Particles and Rotational Motion (AP Inter 1st year physics / JEE Main). Original problems.
(function () {
  const nice = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const R2 = x => Math.round(x * 100) / 100;
  const far = (a, ws) => ws.every(w => Math.abs(w - a) > Math.max(0.02, Math.abs(a) * 0.01));

  DR.add('rot', { subj: 'physics', name: { en: 'Systems of Particles and Rotational Motion' }, sub: { en: 'Centre of mass, moment of inertia, torque, angular momentum, rolling' } }, [
    { id: 'rot1', type: 'num', unit: 'cm', make(r) {
        for (;;) {
          const m1 = r.int(1, 6), m2 = r.int(1, 6), m3 = r.int(1, 6), a = r.pick([10, 20, 30, 40]), b = a + r.pick([10, 20, 30, 40, 50]);
          const M = m1 + m2 + m3, S = m2 * a + m3 * b;
          if (M === 3 || !nice(S / M) || !nice(S / 3) || !nice((a + b) / 3) || !far(S / M, [(a + b) / 3, S / 3]) || new Set([S / M, (a + b) / 3, S, S / 3]).size < 4) continue;
          return { v: { m1, m2, m3, a, b, S, M }, ans: S / M, wr: [[(a + b) / 3, 0], [S, 1], [S / 3, 2]] };
        }
      },
      T: { en: { q: 'Masses <b>{m1} kg</b>, <b>{m2} kg</b> and <b>{m3} kg</b> lie on the x-axis at x = <b>0</b>, <b>{a} cm</b> and <b>{b} cm</b>. Find the x-coordinate of their centre of mass (in cm).',
        s: 'x = Σmx ⁄ Σm = ({m1} × 0 + {m2} × {a} + {m3} × {b}) ⁄ ({m1} + {m2} + {m3}) = {S} ⁄ {M} = {ans} cm.',
        t: ['That is the plain average of the positions. Heavier masses pull the centre of mass towards them.', 'You forgot to divide Σmx by the total mass.', 'Divide by the total mass {M} kg, not by the number of masses.'] } } },

    { id: 'rot2', type: 'num', unit: 'kg·m²', make(r) {
        // [coefficient, formula, size word index (0 length, 1 radius)]
        const B = [[1 / 12, 'ML²/12', 0], [1 / 2, 'MR²/2', 1], [1 / 4, 'MR²/4', 1], [1 / 2, 'MR²/2', 1], [2 / 5, '2MR²/5', 1], [2 / 3, '2MR²/3', 1]];
        for (;;) {
          const bi = r.int(0, 5), [c, cf, li] = B[bi], M = r.pick([1, 2, 3, 4, 5, 6, 10, 12]), s = r.pick([0.5, 1, 1.5, 2, 3]), d = r.pick([0.5, 1, 1.5, 2]);
          const Ic = c * M * s * s, Md = M * d * d, Ms = M * s * s;
          if (!nice(Ic) || new Set([Ic + Md, Ic, Md, Ms + Md].map(R2)).size < 4) continue;
          return { v: { bdI: bi, lrI: li, M, s: DR.n(s), d: DR.n(d), cf, Ic: DR.n(Ic), Md: DR.n(Md) }, ans: R2(Ic + Md), wr: [[Ic, 0], [Md, 1], [Ms + Md, 2]] };
        }
      },
      T: { en: { w: { bd: ['thin uniform rod, axis through its centre perpendicular to the rod', 'uniform disc, axis through its centre perpendicular to its plane', 'uniform disc, axis along a diameter', 'thin ring, axis along a diameter', 'solid sphere, axis along a diameter', 'thin hollow sphere, axis along a diameter'], lr: ['length', 'radius'] },
        q: 'Body: {bd}. Mass <b>{M} kg</b>, {lr} <b>{s} m</b>. Find its moment of inertia (in kg·m²) about a parallel axis at a distance of <b>{d} m</b> from this axis.',
        s: 'Parallel axis theorem: I = I<sub>cm</sub> + Md². I<sub>cm</sub> = {cf} = {Ic}. Md² = {M} × {d}² = {Md}. I = {Ic} + {Md} = {ans} kg·m².',
        t: ['That is I about the axis through the centre. Add Md² for the shifted axis.', 'You left out I<sub>cm</sub>: I = I<sub>cm</sub> + Md².', 'For this body I<sub>cm</sub> = {cf}, not MR² (or ML²).'] } } },

    { id: 'rot3', type: 'num', unit: 'N·m', make(r) {
        const F = r.pick([10, 20, 25, 40, 50, 80, 100]), rc = r.pick([10, 15, 20, 25, 30, 40, 50]), th = r.pick([37, 53]);
        const sn = th === 37 ? 0.6 : 0.8, rm = rc / 100;
        return { v: { F, r: rc, th, sn: DR.n(sn), rm: DR.n(rm) }, ans: R2(F * rm * sn), wr: [[R2(F * rm * (1.4 - sn)), 0], [R2(F * rc * sn), 1], [R2(F * rm), 2]] };
      },
      T: { en: { q: 'A force of <b>{F} N</b> is applied at the end of a <b>{r} cm</b> long spanner, at <b>{th}°</b> to the spanner. Find the torque about the bolt (in N·m). Take sin 37° = cos 53° = 0.6, sin 53° = cos 37° = 0.8.',
        s: 'τ = rF sin θ, where θ is the angle between the spanner and the force: {rm} × {F} × {sn} = {ans} N·m.',
        t: ['Torque uses sin θ (the part of the force perpendicular to the spanner), not cos θ.', 'Change cm to m: N·m needs r in metres.', 'rF is the torque only when the force is at 90° to the spanner.'] } } },

    { id: 'rot4', type: 'num', unit: 'rpm', make(r) {
        for (;;) {
          const I1 = r.pick([0.1, 0.2, 0.4, 0.5, 1, 2]), n1 = r.pick([30, 40, 45, 60, 90, 120]), m = r.pick([0.1, 0.2, 0.5, 1, 2]), rr = r.pick([0.1, 0.2, 0.5]);
          const mr = m * rr * rr, I2 = I1 + mr, n2 = I1 * n1 / I2, w = [n1 * I2 / I1, I1 * n1 / (I1 + m), n1 * I1 / mr];
          if (!nice(mr) || !nice(n2) || n2 < 1 || w.some(x => !nice(x) || x > 100000)) continue;
          return { v: { I1: DR.n(I1), n1, m: DR.n(m), r: DR.n(rr), I2: DR.n(I2) }, ans: n2, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'A turntable (moment of inertia <b>{I1} kg·m²</b>) spins freely at <b>{n1} rpm</b>. A <b>{m} kg</b> lump of clay is dropped on it at <b>{r} m</b> from the axis and sticks. Find the new speed (in rpm).',
        s: 'No outside torque, so L = Iω is conserved. New I = {I1} + {m} × {r}² = {I2} kg·m². n₂ = {I1} × {n1} ⁄ {I2} = {ans} rpm.',
        t: ['Upside down: more moment of inertia means slower spin, so n₂ < n₁.', 'The clay adds mr², not m, to the moment of inertia.', 'The turntable is still there: new I = I₁ + mr², not mr² alone.'] } } },

    { id: 'rot5', type: 'num', unit: 'J', make(r) {
        const B = [[1 / 2, '1/2', '3/2'], [2 / 5, '2/5', '7/5'], [2 / 3, '2/3', '5/3']];
        for (;;) {
          const bi = r.int(0, 2), [f, fs, f1] = B[bi], m = r.pick([1, 2, 3, 4, 5, 6, 10]), v = r.int(1, 6);
          const K = m * v * v / 2;
          if (!nice(K * (1 + f)) || !nice(K * f)) continue;
          return { v: { bdI: bi, m, v, fs, f1 }, ans: R2(K * (1 + f)), wr: [[K, 0], [R2(K * f), 1], [2 * K, 2]] };
        }
      },
      T: { en: { w: { bd: ['uniform disc', 'solid sphere', 'thin hollow sphere'] }, q: 'A {bd} of mass <b>{m} kg</b> rolls without slipping at <b>{v} m/s</b>. Find its total kinetic energy (in J).',
        s: 'Rolling KE = ½mv² + ½Iω² = ½mv²(1 + k²⁄R²). Here k²⁄R² = {fs}. KE = ½ × {m} × {v}² × {f1} = {ans} J.',
        t: ['That is only the KE of moving forward. A rolling body also spins.', 'That is only the spinning (rotational) KE. Add ½mv².', 'You used I = MR² (a ring). This body has k²⁄R² = {fs}.'] } } },

    { id: 'rot6', type: 'num', unit: 'rad/s²', make(r) {
        for (;;) {
          const bi = r.int(0, 1), c = bi ? 1 : 0.5, co = bi ? 0.5 : 1, M = r.pick([2, 4, 5, 10]), R = r.pick([0.1, 0.2, 0.25, 0.5]), F = r.pick([2, 5, 10, 20]);
          const I = c * M * R * R, al = F * R / I, w = [F / (co * M * R), F / M, F / I];
          if (!nice(I) || !nice(al) || w.some(x => !nice(x)) || new Set([al].concat(w)).size < 4) continue;
          return { v: { bdI: bi, M, R: DR.n(R), F, tq: DR.n(F * R), I: DR.n(I), cf: bi ? 'MR²' : 'MR²/2' }, ans: al, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { w: { bd: ['uniform disc', 'thin ring'] }, q: 'A string is wound round a {bd} of mass <b>{M} kg</b> and radius <b>{R} m</b>, which can turn about its fixed central axis. The string is pulled with a force of <b>{F} N</b>. Find the angular acceleration (in rad/s²).',
        s: 'τ = FR = {F} × {R} = {tq} N·m. I = {cf} = {I} kg·m². α = τ ⁄ I = {tq} ⁄ {I} = {ans} rad/s².',
        t: ['Wrong moment of inertia: a disc has MR²/2, a ring has MR².', 'F ⁄ M is a linear acceleration. For turning use τ = Iα.', 'Torque is F × R, not F.'] } } }
  ]);
})();
