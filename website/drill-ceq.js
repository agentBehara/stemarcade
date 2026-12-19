// Exam Drill chapter: Chemical Equilibrium (AP Inter 1st year chemistry / JEE Main). Original problems.
(function () {
  const fr = DR.fr;
  const cl = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const far = (a, ws) => ws.every(w => Math.abs(w[0] - a) > Math.max(0.03, Math.abs(a) * 0.02));
  const r2 = x => Math.round(x * 100) / 100;
  // translated word options
  const WD = {
    fwd: { L: { en: 'shifts forward (to the right)', te: 'ముందుకు (కుడి వైపు) జరుగుతుంది', ta: 'முன்னோக்கி (வலப்புறம்) நகரும்', kn: 'ಮುಂದಕ್ಕೆ (ಬಲಕ್ಕೆ) ಸರಿಯುತ್ತದೆ', ml: 'മുന്നോട്ട് (വലത്തേക്ക്) നീങ്ങും' }, k: 'w-fwd', x: 1 },
    bwd: { L: { en: 'shifts backward (to the left)', te: 'వెనుకకు (ఎడమ వైపు) జరుగుతుంది', ta: 'பின்னோக்கி (இடப்புறம்) நகரும்', kn: 'ಹಿಂದಕ್ಕೆ (ಎಡಕ್ಕೆ) ಸರಿಯುತ್ತದೆ', ml: 'പിന്നോട്ട് (ഇടത്തേക്ക്) നീങ്ങും' }, k: 'w-bwd', x: 2 },
    none: { L: { en: 'no shift in position', te: 'స్థానంలో మార్పు ఉండదు', ta: 'நிலையில் மாற்றம் இல்லை', kn: 'ಸ್ಥಾನದಲ್ಲಿ ಬದಲಾವಣೆ ಇಲ್ಲ', ml: 'സ്ഥാനത്തിൽ മാറ്റമില്ല' }, k: 'w-none', x: 3 },
    eq: { L: { en: 'already at equilibrium (no net change)', te: 'ఇప్పటికే సమతాస్థితిలో ఉంది (నికర మార్పు లేదు)', ta: 'ஏற்கனவே சமநிலையில் உள்ளது (நிகர மாற்றம் இல்லை)', kn: 'ಈಗಾಗಲೇ ಸಮತೋಲನದಲ್ಲಿದೆ (ನಿವ್ವಳ ಬದಲಾವಣೆ ಇಲ್ಲ)', ml: 'ഇതിനകം സന്തുലനത്തിലാണ് (നെറ്റ് മാറ്റമില്ല)' }, k: 'w-eq', x: 4 },
    cant: { L: { en: 'cannot be predicted', te: 'ఊహించలేము', ta: 'கணிக்க முடியாது', kn: 'ಊಹಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ', ml: 'പ്രവചിക്കാൻ കഴിയില്ല' }, k: 'w-cant', x: 5 }
  };
  const coef = c => c === 1 ? '' : c === 0.5 ? '½' : c === 1.5 ? '3⁄2' : String(c);
  const side = a => a.map(([c, s]) => coef(c) + s + '(g)').join(' + ');
  const rxn = (L, R, f, rev) => { const s = a => a.map(([c, x]) => [c * f, x]); return rev ? side(s(R)) + ' ⇌ ' + side(s(L)) : side(s(L)) + ' ⇌ ' + side(s(R)); };

  DR.add('ceq', { subj: 'chemistry', name: { en: 'Chemical Equilibrium' }, sub: { en: 'Kc, Kp and Δn, combining K, degree of dissociation, Q vs K, Le Chatelier' } }, [
    { id: 'ceq1', type: 'num', make(r) {
        for (;;) {
          const V = r.pick([2, 4, 5, 10]);
          if (r() < .5) {
            const n1 = r.pick([0.1, 0.2, 0.4, 0.5, 1, 2]), n2 = r.pick([0.2, 0.4, 0.5, 1, 2, 3]);
            const K = n2 * n2 / (n1 * V); if (!cl(K) || K < 0.01 || K > 200) continue;
            const wr = [[n2 * n2 / n1, 0], [n2 / n1, 1], [n1 * V / (n2 * n2), 2], [n2 * n2 / (n1 * V * V), 4]]; if (!far(K, wr)) continue;
            return { v: { V, rx: 'N₂O₄(g) ⇌ 2NO₂(g)', am: n1 + ' mol N₂O₄ + ' + n2 + ' mol NO₂',
              ex: 'K<sub>c</sub> = [NO₂]² ⁄ [N₂O₄] = (' + n2 + '⁄' + V + ')² ⁄ (' + n1 + '⁄' + V + ')' },
              ans: K, wr };
          }
          const a = r.pick([0.1, 0.2, 0.4, 0.5, 1, 2]), b = r.pick([0.2, 0.4, 0.5, 1, 2]), c = r.pick([0.2, 0.5, 1, 2, 3]);
          const K = b * c / (a * V); if (!cl(K) || K < 0.01 || K > 200) continue;
          const wr = [[b * c / a, 0], [(b + c) / (a * V), 3], [a * V / (b * c), 2], [b * c / (a * V * V), 4]]; if (!far(K, wr)) continue;
          return { v: { V, rx: 'PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)', am: a + ' mol PCl₅ + ' + b + ' mol PCl₃ + ' + c + ' mol Cl₂',
            ex: 'K<sub>c</sub> = [PCl₃][Cl₂] ⁄ [PCl₅] = (' + b + '⁄' + V + ')(' + c + '⁄' + V + ') ⁄ (' + a + '⁄' + V + ')' },
            ans: K, wr };
        }
      },
      T: { en: { q: 'For <b>{rx}</b>, a <b>{V} L</b> vessel at equilibrium holds <b>{am}</b>. Find K<sub>c</sub> (in mol L⁻¹).',
        s: 'Concentration = moles ÷ {V} L. {ex} = {ans}.',
        t: ['Use concentrations (mol ÷ volume), not moles. The volume does not cancel here.', 'NO₂ has coefficient 2, so its concentration is squared.', 'Expression upside down: products go on top, reactants below.', 'Product concentrations are multiplied, not added.', 'Divide every amount by the volume, the reactant too.'] } } },

    { id: 'ceq2', type: 'num', make(r) {
        // [reaction, Δn, Δn if solids/liquids are counted, gas moles of products, gas moles of reactants]
        const B = [
          ['N₂(g) + 3H₂(g) ⇌ 2NH₃(g)', -2, -2, 2, 4, -1], ['PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)', 1, 1, 2, 1, 1],
          ['2SO₂(g) + O₂(g) ⇌ 2SO₃(g)', -1, -1, 2, 3, -1], ['N₂O₄(g) ⇌ 2NO₂(g)', 1, 1, 2, 1, 0],
          ['H₂(g) + I₂(g) ⇌ 2HI(g)', 0, 0, 2, 2, -1], ['NH₄HS(s) ⇌ NH₃(g) + H₂S(g)', 2, 1, 2, 0, 2],
          ['C(s) + H₂O(g) ⇌ CO(g) + H₂(g)', 1, 0, 2, 1, 1], ['CO(g) + 2H₂(g) ⇌ CH₃OH(g)', -2, -2, 1, 3, -1],
          ['2H₂(g) + O₂(g) ⇌ 2H₂O(l)', -3, -1, 0, 3, -2], ['3Fe(s) + 4H₂O(g) ⇌ Fe₃O₄(s) + 4H₂(g)', 0, -2, 4, 4, 0],
          ['2N₂O₅(g) ⇌ 4NO₂(g) + O₂(g)', 3, 3, 5, 2, 1], ['NH₂COONH₄(s) ⇌ 2NH₃(g) + CO₂(g)', 3, 2, 3, 0, 2],
          ['2C(s) + O₂(g) ⇌ 2CO(g)', 1, -1, 2, 1, 0]];
        const [rx, dn, dw, pg, rg, sp] = r.pick(B);
        return { v: { rx, pg, rg }, ans: dn, wr: [[-dn, 0], [dw, 1], [sp, 4], [pg, 2], [-rg, 3]] };
      },
      T: { en: { q: 'For <b>{rx}</b>, K<sub>p</sub> = K<sub>c</sub>(RT)<sup>x</sup>. Find x.',
        s: 'x = Δn = (moles of gaseous products) − (moles of gaseous reactants) = {pg} − {rg} = {ans}.',
        t: ['Sign reversed: Δn = products − reactants.', 'Count only gases in Δn; solids and liquids are left out.', 'That is only the gaseous products; subtract the gaseous reactants.', 'You took only the reactant side; x = products − reactants.', 'Use the coefficients (moles of each gas), not just the number of different gases.'] } } },

    { id: 'ceq3', type: 'mcq', make(r) {
        const B = [[[[1, 'N₂'], [3, 'H₂']], [[2, 'NH₃']]], [[[2, 'SO₂'], [1, 'O₂']], [[2, 'SO₃']]], [[[1, 'H₂'], [1, 'I₂']], [[2, 'HI']]], [[[2, 'NO'], [1, 'O₂']], [[2, 'NO₂']]]];
        if (r() < .65) {
          const [L, R] = r.pick(B), q = r.int(3, 10), K = q * q;
          const e = r.pick([2, 0.5, -0.5, -2]), f = Math.abs(e), rev = e < 0;
          const pw = { 2: fr(K * K, 1), 0.5: fr(q, 1), '-0.5': fr(1, q), '-2': fr(1, K * K) };
          const t0 = { 2: fr(2 * K, 1), 0.5: fr(K, 2), '-0.5': fr(2, K), '-2': fr(1, 2 * K) };
          const es = { 2: '2', 0.5: '½', '-0.5': '−½', '-2': '−2' }[e];
          return { v: { given: '<b>' + rxn(L, R, 1, false) + '</b>, K = <b>' + K + '</b>', tg: rxn(L, R, f, rev), calc: 'K′ = K<sup>' + es + '</sup> = ' + K + '<sup>' + es + '</sup>' },
            ans: pw[e], wr: [[t0[e], 0], [pw[-e], 1], [fr(K, 1), 2]] };
        }
        const sum = r() < .5;
        let K1, K2; do { K1 = r.pick([2, 3, 4, 5, 6, 8, 10]); K2 = r.pick([2, 3, 4, 5, 6, 8]); } while (K1 <= K2 || K1 - K2 === K1 / K2);
        const given = 'R1: <b>N₂(g) + O₂(g) ⇌ 2NO(g)</b>, K₁ = <b>' + K1 + '</b>; R2: <b>2NO(g) + O₂(g) ⇌ 2NO₂(g)</b>, K₂ = <b>' + K2 + '</b>';
        if (sum) return { v: { given, tg: 'N₂(g) + 2O₂(g) ⇌ 2NO₂(g)', calc: 'R1 + R2: K = K₁ × K₂ = ' + K1 + ' × ' + K2 },
          ans: fr(K1 * K2, 1), wr: [[fr(K1 + K2, 1), 3], [fr(K1, K2), 4], [fr(K2, K1), 4]] };
        return { v: { given, tg: 'N₂(g) + 2NO₂(g) ⇌ 4NO(g)', calc: 'R1 − R2: K = K₁ ⁄ K₂ = ' + K1 + ' ⁄ ' + K2 },
          ans: fr(K1, K2), wr: [[fr(K1 * K2, 1), 5], [fr(K2, K1), 6], [fr(K1 - K2, 1), 3]] };
      },
      T: { en: { q: 'Given {given}. Find K for <b>{tg}</b> at the same temperature.',
        s: 'Multiplying an equation by n gives Kⁿ; reversing it gives 1⁄K; adding equations multiplies their K values. Here {calc} = {ans}.',
        t: ['Multiplying the coefficients by n raises K to the power n; it does not multiply K by n.', 'Check the direction: only a reversed equation takes the reciprocal of K.', 'Changing the coefficients or the direction changes K.', 'When equations are added, their K values multiply (subtracting divides); K values are never added or subtracted.', 'R2 appears as written in the target, so multiply by K₂.', 'In the target R2 is reversed, so use 1⁄K₂.', 'Wrong equation reversed: R1 is used as written and R2 is reversed.'] } } },

    { id: 'ceq4', type: 'num', make(r) {
        for (;;) {
          const a = r.pick([1, 2, 3, 4, 5]), V = r.pick([2, 4, 5, 10]), al = r.pick([0.2, 0.4, 0.5, 0.6, 0.8]), c = a / V;
          if (!cl(c)) continue;
          const pcl = r() < .5, f = pcl ? 1 : 4, K = f * c * al * al / (1 - al);
          if (!cl(K) || K < 0.01) continue;
          const om = DR.n(1 - al);
          const ex = pcl ? 'K<sub>c</sub> = (αc)(αc) ⁄ ((1 − α)c) = cα² ⁄ (1 − α) = ' + DR.n(c) + ' × ' + al + '² ⁄ ' + om
            : 'K<sub>c</sub> = (2αc)² ⁄ ((1 − α)c) = 4cα² ⁄ (1 − α) = 4 × ' + DR.n(c) + ' × ' + al + '² ⁄ ' + om;
          const wr = [[f * c * al * al, 0], [f * a * al * al / (1 - al), 1], pcl ? [c * al / (1 - al), 2] : [c * al * al / (1 - al), 3], [f * c * al * al / (1 + al), 4]];
          if (!far(K, wr)) continue;
          return { v: { a, V, al, c: DR.n(c), A: pcl ? 'PCl₅' : 'N₂O₄', rx: pcl ? 'PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)' : 'N₂O₄(g) ⇌ 2NO₂(g)', ex },
            ans: K, wr };
        }
      },
      T: { en: { q: '<b>{a} mol</b> of {A} is taken in a <b>{V} L</b> vessel: {rx}. At equilibrium its degree of dissociation α = <b>{al}</b>. Find K<sub>c</sub> (in mol L⁻¹).',
        s: 'Initial c = {a} ⁄ {V} = {c} mol L⁻¹. {ex} = {ans}.',
        t: ['The undissociated part (1 − α)c stays in the denominator.', 'Divide the moles by the volume to get concentration first.', 'Each product has concentration αc, so their product has α², not α.', 'NO₂ is 2αc, and it is squared: (2αc)² = 4α²c².', 'Below the line goes only the undissociated {A}, (1 − α)c, not (1 + α)c.'] } } },

    { id: 'ceq5', type: 'mcq', make(r) {
        for (;;) {
          const P = [0.1, 0.2, 0.4, 0.5, 1, 2], k = r.int(0, 2);
          let Q, cs, qx;
          if (k === 0) { const a = r.pick(P), b = r.pick(P), h = r.pick(P); Q = h * h / (a * b); cs = '[H₂] = ' + a + ', [I₂] = ' + b + ', [HI] = ' + h; qx = '[HI]² ⁄ ([H₂][I₂]) = ' + h + '² ⁄ (' + a + ' × ' + b + ')'; }
          else if (k === 1) { const d = r.pick(P), n = r.pick(P); Q = n * n / d; cs = '[N₂O₄] = ' + d + ', [NO₂] = ' + n; qx = '[NO₂]² ⁄ [N₂O₄] = ' + n + '² ⁄ ' + d; }
          else { const a = r.pick(P), b = r.pick(P), c = r.pick(P); Q = b * c / a; cs = '[PCl₅] = ' + a + ', [PCl₃] = ' + b + ', [Cl₂] = ' + c; qx = '[PCl₃][Cl₂] ⁄ [PCl₅] = ' + b + ' × ' + c + ' ⁄ ' + a; }
          if (!cl(Q) || Q < 0.01 || Q > 400) continue;
          const m = r.pick([0, 1, 2, 2]);
          const K = m === 0 ? Q : m === 1 ? Q * r.pick([4, 5, 10]) : Q / r.pick([4, 5, 10]);
          if (!cl(K) || K < 0.01) continue;
          const rx = ['H₂(g) + I₂(g) ⇌ 2HI(g)', 'N₂O₄(g) ⇌ 2NO₂(g)', 'PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)'][k];
          const v = { rx, cs, qx, Q: DR.n(Q), K: DR.n(K), cmp: m === 0 ? 'Q = K' : m === 1 ? 'Q < K' : 'Q > K' };
          if (m === 0) return { v, ans: WD.eq, wr: [[WD.fwd, 3], [WD.bwd, 3], [WD.cant, 2]] };
          return { v, ans: m === 1 ? WD.fwd : WD.bwd, wr: [[m === 1 ? WD.bwd : WD.fwd, 0], [WD.eq, 1], [WD.cant, 2]] };
        }
      },
      T: { en: { q: 'For <b>{rx}</b>, K<sub>c</sub> = <b>{K}</b>. A mixture has <b>{cs}</b> (mol L⁻¹). The reaction',
        s: 'Q = {qx} = {Q}. {cmp}, so the reaction: {ans}.',
        t: ['Direction mixed up: Q < K means too little product, so it moves forward; Q > K moves backward.', 'Q = {Q} is not equal to K = {K}, so the mixture is not at equilibrium.', 'Comparing Q with K always tells the direction.', 'Q = {Q} equals K, so there is no net change.'] } } },

    { id: 'ceq6', type: 'mcq', make(r) {
        // [reaction, Δn(gas), ΔH sign]
        const B = [['N₂(g) + 3H₂(g) ⇌ 2NH₃(g)', -2, -1], ['2SO₂(g) + O₂(g) ⇌ 2SO₃(g)', -1, -1], ['N₂(g) + O₂(g) ⇌ 2NO(g)', 0, 1],
          ['N₂O₄(g) ⇌ 2NO₂(g)', 1, 1], ['PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)', 1, 1], ['CO(g) + 2H₂(g) ⇌ CH₃OH(g)', -2, -1], ['CaCO₃(s) ⇌ CaO(s) + CO₂(g)', 1, 1]];
        const [rx, dn, dh] = r.pick(B);
        const chg = r.pick(rx[0] === 'C' && rx[1] === 'a' ? [0, 1, 2, 3, 6, 7] : [0, 0, 1, 1, 2, 2, 3, 3, 4, 5, 6, 7]); // CaCO₃: reactant/product partly solid, skip those changes
        let s; // +1 forward, -1 backward, 0 none
        if (chg === 0) s = -Math.sign(dn); else if (chg === 1) s = Math.sign(dn);
        else if (chg === 2) s = dh; else if (chg === 3) s = -dh; else if (chg < 6) s = 1; else s = 0;
        const v = { rx, dh: dh < 0 ? 'ΔH < 0' : 'ΔH > 0', dn: DR.n(dn), chgI: chg, ruleI: [0, 0, 1, 1, 2, 2, 3, 4][chg] };
        if (s === 0) return { v, ans: WD.none, wr: [[WD.fwd, 3], [WD.bwd, 3], [WD.cant, 2]] };
        return { v, ans: s > 0 ? WD.fwd : WD.bwd, wr: [[s > 0 ? WD.bwd : WD.fwd, 0], [WD.none, 1], [WD.cant, 2]] };
      },
      T: { en: { w: { chg: ['the pressure is increased (volume reduced)', 'the pressure is decreased (volume increased)', 'the temperature is raised', 'the temperature is lowered', 'more of a reactant is added', 'some product is removed', 'a catalyst is added', 'an inert gas is added at constant volume'],
          rule: ['Higher pressure favours the side with fewer gas moles; lower pressure favours the side with more.', 'Raising the temperature favours the endothermic direction; lowering it favours the exothermic direction.', 'Adding a reactant or removing a product pushes the reaction forward.', 'A catalyst speeds up both directions equally, so the position does not change.', 'An inert gas at constant volume does not change any concentration or partial pressure.'] },
        q: 'Reaction at equilibrium: <b>{rx}</b>, {dh}. Now {chg}. The equilibrium',
        s: 'Δn(gas) = {dn}, {dh}. {rule} Answer: {ans}.',
        t: ['Direction reversed: the equilibrium shifts so as to undo the change that was made.', 'This change does disturb the equilibrium, so its position moves.', 'Le Chatelier\'s principle always predicts the direction for such a change.', 'This change does not favour either side, so the position stays the same.'] } } }
  ]);
})();
