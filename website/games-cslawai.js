/* ================= HIGH SCHOOL · Real world · Career Case File: auditing a court risk tool (syllabus topic H146) =================
   Original drawings, kept calm and neutral: paper case cards (tinted by the later outcome, with a small flag when the
   tool marked the person "high risk"), a confusion-matrix board, share bars, a threshold dial over two score strips,
   and a balance with a magnifier over a row of case cards.
   Only the fictional Group A and Group B appear in play. Eight rounds (case-file format): the false positives in
   Group A, the accuracy of each group, the false-positive rate of each group, Group B's precision, whether one tool
   can satisfy every fairness measure when base rates differ (choice), and what an auditor asks for (choice).
   No picture marks an answer: the bars grow with the slider only, with no target line, and the motion (a review beam,
   a case card filed into each cell in turn, the dial needle, the balance) runs from the round's given data only.
   Placed in Real World → Law & Justice. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, BLU } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Real World · Career Case Files · Algorithm on Trial';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4f5568', LAB = '#4a4f63', PAPER = '#fffdf6',
    YES = '#f3d6a8', YESD = '#c39a5c', NO = '#cfe0f3', NOD = '#8fa9cf', FLAG = '#d9772f', BAR = 'rgba(123,92,255,.75)';
  const fr = x => x - Math.floor(x), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = n => '800 ' + n + 'px "Nunito", "Noto Sans", sans-serif';
  const wid = (ctx, s, size) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const fitSize = (ctx, s, maxW, hi, lo) => { let size = hi; while (size > lo && wid(ctx, s, size) > maxW) size--; return size; };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const box = (ctx, x, y, w, h, fill, stroke, r = 10, lw = 2) => { U.rr(ctx, x, y, w, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const dash = (ctx, x0, y0, x1, y1, col, lw = 2, d = [6, 5]) => { ctx.setLineDash(d); line(ctx, x0, y0, x1, y1, col, lw); ctx.setLineDash([]); };
  // a translated label that shrinks to fit maxW, then wraps onto two lines (the first line sits at y, the second below)
  const lab = (ctx, key, x, y, maxW = 200, col = LAB, hi = 15, align = 'left') => { const s = T(key), size = fitSize(ctx, s, maxW, hi, 12);
    if (wid(ctx, s, size) <= maxW || !s.includes(' ')) { txt(ctx, s, x, y, col, wid(ctx, s, size) <= maxW ? size : fitSize(ctx, s, maxW, 12, 8), align); return 1; }
    const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m = Math.max(wid(ctx, w.slice(0, j).join(' '), 13), wid(ctx, w.slice(j).join(' '), 13)); if (m < bw) { bw = m; best = j; } }
    const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, maxW, 14, 9), fitSize(ctx, b, maxW, 14, 9));
    txt(ctx, a, x, y, col, sz, align); txt(ctx, b, x, y + sz + 3, col, sz, align); return 2; };
  // two translated keys joined as "Group A · did not reoffend", shrunk to fit
  const head = (ctx, k1, k2, x, y, maxW, col = LAB) => { const s = T(k1) + ' · ' + T(k2); txt(ctx, s, x, y, col, fitSize(ctx, s, maxW, 18, 11)); };

  /* ---- shared pieces ---- */
  // a fixed, seeded choice of k positions out of n (which cards carry a flag); the same every frame
  const pick = (n, k, seed) => { const a = []; for (let i = 0; i < n; i++) a.push(i); let s = seed;
    for (let i = n - 1; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return new Set(a.slice(0, k)); };
  // a small flag on a pole, the tool's "high risk" mark
  const flag = (ctx, x, y, s = 1) => { line(ctx, x, y, x, y - 14 * s, DARK, 1.6); ctx.fillStyle = FLAG; ctx.beginPath(); ctx.moveTo(x, y - 14 * s); ctx.lineTo(x + 10 * s, y - 10.5 * s); ctx.lineTo(x, y - 7 * s); ctx.closePath(); ctx.fill(); };
  // one paper case card: tinted by the later outcome (yes = reoffended), two grey text lines, a flag if the tool flagged it
  const caseCard = (ctx, x, y, w, h, yes, flagged) => { box(ctx, x, y, w, h, yes ? YES : NO, yes ? YESD : NOD, 3, 1.2);
    ctx.fillStyle = 'rgba(80,86,105,.35)'; ctx.fillRect(x + 4, y + h * 0.38, w * 0.55, 2); ctx.fillRect(x + 4, y + h * 0.66, w * 0.4, 2);
    if (flagged) flag(ctx, x + w - 11, y + h - 3, Math.min(1, h / 22)); };
  // a grid of case cards; yesSet / flagSet are sets of indices
  const cards = (ctx, x, y, n, cols, w, h, gx, gy, yesFn, flagFn) => { for (let i = 0; i < n; i++) caseCard(ctx, x + (i % cols) * (w + gx), y + Math.floor(i / cols) * (h + gy), w, h, yesFn(i), flagFn(i)); };
  // the review beam: a soft light band sweeping slowly across a region, looping every 7 s
  const beam = (ctx, x, y, w, h) => { const bx = x - 60 + fr(now() / 7) * (w + 120), g = ctx.createLinearGradient(bx - 50, 0, bx + 50, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,250,215,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.save(); ctx.beginPath(); ctx.rect(x - 6, y - 6, w + 12, h + 12); ctx.clip(); ctx.fillStyle = g; ctx.fillRect(bx - 50, y - 6, 100, h + 12); ctx.restore(); };
  // the legend: card tints and the flag
  const legend = (ctx, x, y, items) => items.forEach((it, i) => { const yy = y + i * 34;
    if (it === 'flag') { box(ctx, x, yy - 14, 26, 18, '#f1f2f6', '#b9bfcf', 3, 1.2); flag(ctx, x + 15, yy + 2, 1); lab(ctx, 'flagged as high risk', x + 34, yy, 150, SOFT, 14); }
    else { caseCard(ctx, x, yy - 14, 26, 18, it === 'yes', false); lab(ctx, it === 'yes' ? 'reoffended' : 'did not reoffend', x + 34, yy, 150, SOFT, 14); } });
  // a horizontal share bar 0…max %, filled to the slider value; no target mark
  const hbar = (ctx, key, x, y, w, v, max) => { lab(ctx, key, x, y - 12, w, LAB, 15);
    box(ctx, x, y, w, 30, '#f1f2f6', null, 4); ctx.fillStyle = BAR; ctx.fillRect(x, y, clamp(v, 0, max) / max * w, 30); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, 30);
    for (let k = 0; k <= 4; k++) { const xx = x + k * w / 4; line(ctx, xx, y + 30, xx, y + 38, SOFT, 2); txt(ctx, fmt(k * max / 4) + ' %', xx, y + 56, SOFT, 13, 'center'); } };
  // a vertical share bar 0…100 %
  const vbar = (ctx, key, x, y, h, v) => { lab(ctx, key, x + 30, y - 14, 150, LAB, 15, 'center');
    box(ctx, x, y, 60, h, '#f1f2f6', null, 4); const f = clamp(v, 0, 100) / 100 * h; ctx.fillStyle = BAR; ctx.fillRect(x, y + h - f, 60, f); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(x, y, 60, h);
    [0, 25, 50, 75, 100].forEach(k => { const yy = y + h - k / 100 * h; line(ctx, x - 8, yy, x, yy, SOFT, 2); txt(ctx, k + ' %', x - 12, yy + 5, SOFT, 13, 'right'); }); };

  /* ---- round pictures ---- */
  // R1: Group A's 100 case cards in two blocks by outcome, flags where the tool flagged; a tray fills with the slider's count
  const FA1 = pick(50, 35, 11), FA0 = pick(50, 20, 23);
  const r1 = (ctx, v) => { lab(ctx, 'Group A', 40, 140, 300, INK, 19);
    lab(ctx, 'reoffended', 40, 168, 300, SOFT, 14); cards(ctx, 40, 178, 50, 10, 26, 18, 4, 5, () => true, i => FA1.has(i));
    lab(ctx, 'did not reoffend', 40, 324, 300, SOFT, 14); cards(ctx, 40, 334, 50, 10, 26, 18, 4, 5, () => false, i => FA0.has(i));
    beam(ctx, 40, 178, 296, 271);
    // the tray of false positives: one card per person on the slider
    box(ctx, 380, 236, 316, 150, PAPER, '#c9bfa6', 10, 2); lab(ctx, 'false positives', 388, 226, 300, LAB, 15);
    const n = Math.round(clamp(v, 0, 50)); cards(ctx, 390, 250, n, 10, 26, 18, 4, 7, () => false, () => true);
    legend(ctx, 400, 430, ['flag']); };
  // R2–R3: the confusion-matrix board of one group with a case card filed into each cell in turn; the accuracy bar follows the slider
  const board = (ctx, g, c) => { const x0 = 40, y0 = 152, rw = 130, cw = 150, hh = 46, chh = 110, t = now();
    lab(ctx, g, x0, 140, 300, INK, 19);
    box(ctx, x0, y0 + 6, rw + 2 * cw, hh + 2 * chh, '#fff', '#c9cfdc', 10, 2);
    lab(ctx, 'reoffended', x0 + rw + cw / 2, y0 + 38, cw - 12, SOFT, 15, 'center'); lab(ctx, 'did not reoffend', x0 + rw + 1.5 * cw, y0 + 38, cw - 12, SOFT, 15, 'center');
    lab(ctx, 'flagged', x0 + 12, y0 + hh + 60, rw - 20, SOFT, 15); lab(ctx, 'not flagged', x0 + 12, y0 + hh + chh + 60, rw - 20, SOFT, 15);
    for (let r = 0; r < 2; r++) for (let k = 0; k < 2; k++) { const x = x0 + rw + k * cw, y = y0 + hh + r * chh;
      box(ctx, x + 6, y + 6, cw - 12, chh - 12, k === 0 ? YES : NO, k === 0 ? YESD : NOD, 8, 1.5); if (r === 0) flag(ctx, x + cw - 26, y + 30, 1.2);
      txt(ctx, String(c[r * 2 + k]), x + cw / 2, y + chh / 2 + 13, INK, 36, 'center'); }
    // one case card at a time leaves the in-tray below and is filed into the cells in a fixed order, 2.5 s each
    const step = Math.floor(t / 2.5) % 4, p = fr(t / 2.5), r = step >> 1, k = step & 1, tx = x0 + rw + k * cw + cw / 2 - 13, ty = y0 + hh + r * chh + 18;
    const sx = x0 + 40, sy = 452, q = clamp(p / 0.7, 0, 1), e = q * q * (3 - 2 * q);
    box(ctx, x0 + 22, 446, 66, 30, '#eef0f5', '#b9bfcf', 4, 1.5); lab(ctx, 'new cases', x0 + 100, 467, 200, SOFT, 13);
    ctx.globalAlpha = p < 0.85 ? 1 : 1 - (p - 0.85) / 0.15; caseCard(ctx, sx + (tx - sx) * e, sy + (ty - sy) * e - 40 * Math.sin(Math.PI * e), 26, 18, k === 0, r === 0); ctx.globalAlpha = 1; };
  const r2 = (ctx, v) => { board(ctx, 'Group A', [35, 20, 15, 30]); vbar(ctx, 'accuracy', 560, 175, 260, v); };
  const r3 = (ctx, v) => { board(ctx, 'Group B', [18, 10, 12, 60]); vbar(ctx, 'accuracy', 560, 175, 260, v); };
  // R4–R5: the people in one group who did not reoffend, flagged ones marked; the false-positive-rate bar follows the slider
  const FN4 = pick(50, 20, 37), FN5 = pick(70, 10, 41);
  const r4 = (ctx, v) => { head(ctx, 'Group A', 'did not reoffend', 40, 146, 460, INK);
    cards(ctx, 40, 168, 50, 10, 40, 28, 6, 8, () => false, i => FN4.has(i)); beam(ctx, 40, 168, 454, 172);
    legend(ctx, 524, 210, ['no', 'flag']); hbar(ctx, 'false-positive rate', 40, 400, 450, v, 100); };
  const r5 = (ctx, v) => { head(ctx, 'Group B', 'did not reoffend', 40, 146, 460, INK);
    cards(ctx, 40, 166, 70, 10, 40, 24, 6, 6, () => false, i => FN5.has(i)); beam(ctx, 40, 166, 454, 204);
    legend(ctx, 524, 210, ['no', 'flag']); hbar(ctx, 'false-positive rate', 40, 412, 450, v, 50); };
  // R6: everyone the tool flagged in Group B, tinted by outcome; the precision bar follows the slider
  const Y6 = pick(28, 18, 53);
  const r6 = (ctx, v) => { head(ctx, 'Group B', 'flagged', 40, 146, 460, INK);
    cards(ctx, 40, 170, 28, 7, 52, 36, 12, 12, i => Y6.has(i), () => true); beam(ctx, 40, 170, 436, 180);
    legend(ctx, 524, 210, ['yes', 'no', 'flag']); hbar(ctx, 'precision', 40, 412, 450, v, 100); };
  // R7: a threshold dial; its needle swings slowly and the same cut-off line moves across both groups' score strips
  const strip = (n, nYes, seed) => { let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    return Array.from({ length: n }, (_, i) => { const yes = i < nYes, sc = yes ? 3.2 + 6 * rnd() : 0.6 + 6.4 * rnd(); return [clamp(sc, 0.3, 9.7), yes, rnd()]; }); };
  const SA = strip(20, 10, 71), SB = strip(20, 6, 97);
  const r7 = ctx => { const t = now(), th = 5.5 + 1.8 * Math.sin(t * 0.55), cx = 265, cy = 262, R = 96, X = s => 120 + s * 36;
    // the dial: 0…10 over a half circle
    ctx.fillStyle = '#f4f5f9'; ctx.beginPath(); ctx.arc(cx, cy, R + 14, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#c9cfdc'; ctx.lineWidth = 2; ctx.stroke();
    const ang = s => Math.PI + s / 10 * Math.PI;
    for (let k = 0; k <= 10; k++) { const a = ang(k), r0 = k % 5 ? R - 10 : R - 18; line(ctx, cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), cx + R * Math.cos(a), cy + R * Math.sin(a), DARK, 2); }
    ctx.strokeStyle = 'rgba(217,119,47,.35)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(cx, cy, R + 6, ang(th), TAU); ctx.stroke();
    const a = ang(th); line(ctx, cx, cy, cx + (R - 6) * Math.cos(a), cy + (R - 6) * Math.sin(a), INK, 4); circ(ctx, cx, cy, 8, DARK);
    lab(ctx, 'low risk', cx - R - 12, cy + 26, 140, SOFT, 14, 'center'); lab(ctx, 'high risk', cx + R + 12, cy + 26, 140, SOFT, 14, 'center'); lab(ctx, 'threshold', cx, cy + 30, 160, LAB, 15, 'center');
    // the two score strips with the moving cut-off; dots right of it carry a flag ring
    [['Group A', SA, 352], ['Group B', SB, 430]].forEach(([g, S, y]) => { lab(ctx, g, 40, y + 5, 74, INK, 15); line(ctx, X(0), y, X(10), y, '#c3c8d6', 3);
      S.forEach(([s, yes, j]) => { const x = X(s), yy = y - 12 + 24 * j; circ(ctx, x, yy, 7, yes ? YES : NO, yes ? YESD : NOD, 1.5); if (s > th) circ(ctx, x, yy, 10, null, FLAG, 2); }); });
    dash(ctx, X(th), 322, X(th), 458, FLAG, 2.5);
    legend(ctx, 40, 492, ['yes']); legend(ctx, 250, 492, ['no']); };
  // R8: a balance (each pan holding a mixed stack of case cards) swaying gently above a row of case cards, with a magnifier gliding along them
  const r8 = ctx => { const t = now(), cx = 260, a = 0.05 * Math.sin(t * 0.8);
    box(ctx, cx - 50, 392, 100, 14, '#c9cfdc', null, 4); line(ctx, cx, 392, cx, 200, DARK, 6); circ(ctx, cx, 196, 9, DARK);
    const ex = 150 * Math.cos(a), ey = 150 * Math.sin(a); line(ctx, cx - ex, 200 - ey, cx + ex, 200 + ey, DARK, 5);
    [[-1, 0], [1, 1]].forEach(([sgn]) => { const px = cx + sgn * ex, py = 200 + sgn * ey; line(ctx, px, py, px - 44, py + 92, '#8a90a2', 2); line(ctx, px, py, px + 44, py + 92, '#8a90a2', 2);
      ctx.fillStyle = '#d7dbe6'; ctx.beginPath(); ctx.ellipse(px, py + 94, 58, 12, 0, 0, TAU); ctx.fill();
      for (let k = 0; k < 3; k++) caseCard(ctx, px - 22 + k * 3, py + 66 - k * 8, 40, 26, (k + (sgn > 0 ? 1 : 0)) % 2 === 0, false); });
    // the row of cards and the magnifier
    for (let i = 0; i < 8; i++) caseCard(ctx, 52 + i * 54, 432, 44, 30, i % 3 === 0, i % 2 === 0);
    const mx = 70 + (0.5 - 0.5 * Math.cos(TAU * t / 9)) * 390, my = 446;
    circ(ctx, mx, my, 26, 'rgba(220,235,255,.35)', DARK, 4); line(ctx, mx + 19, my + 19, mx + 40, my + 40, DARK, 7); };

  /* ---- four-way choice with the picture on the left; long options shrink to 17 px, then wrap onto two lines ---- */
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, MW = 345; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o), col = on ? '#fff' : INK; U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:col });
      if (wid(ctx, s, 17) <= MW) U.text(ctx, s, 568, y + 45, { size:fitSize(ctx, s, MW, 20, 17), color:col });
      else { const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m2 = Math.max(wid(ctx, w.slice(0, j).join(' '), 17), wid(ctx, w.slice(j).join(' '), 17)); if (m2 < bw) { bw = m2; best = j; } }
        const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, MW, 17, 11), fitSize(ctx, b, MW, 17, 11));
        U.text(ctx, a, 568, y + 33, { size:sz, color:col }); U.text(ctx, b, 568, y + 58, { size:sz, color:col }); } }); };
    return r; };

  /* ================= H146 · Career Case File: algorithm on trial ================= */
  G('w-law')('H146', 'cslawai', '⚖️', 'Algorithm on Trial', 'Fairness Audit: accuracy, error rates and base rates',
    'A <b>risk-assessment tool</b> turns facts about a person into a score, and a court may use a cut-off on that score to label someone "high risk". Checking such a tool starts with a <b>confusion matrix</b> for each group: how many people were flagged or not, and how many later reoffended or not. A <b>false positive</b> is a person who was flagged but did not reoffend, and a <b>false negative</b> is a person who was not flagged but did reoffend. From these four counts an auditor works out the <b>accuracy</b> (right calls ÷ everyone), the <b>false-positive rate</b> (false positives ÷ everyone who did not reoffend) and the <b>precision</b> (people flagged who reoffended ÷ everyone flagged). The share of a group who reoffend is its <b>base rate</b>. One view of fairness asks for <b>equal error rates</b>: a person who will not reoffend should have the same chance of being wrongly flagged in every group. Another view asks for <b>calibration</b>: a flag, or a score, should mean the same chance of reoffending in every group. The central idea, proved by researchers in 2016 and 2017, is that when base rates differ, no tool that makes mistakes can meet both views at once, so people, not the tool, must choose the trade-off and explain it. Overall accuracy can hide very different error rates, which is why auditors ask for error rates by group, the base rates behind them, how the data was recorded (a recorded re-arrest is not the same as an offence) and human review of every score.',
    'accuracy = (TP + TN) ÷ N      false-positive rate = FP ÷ (FP + TN)      precision = TP ÷ (TP + FP)      base rate p = (TP + FN) ÷ N      FPR = p ÷ (1 − p) × (1 − precision) ÷ precision × TPR',
    'Always ask "out of whom?". Accuracy divides by everyone; the false-positive rate divides by the people who did not reoffend; precision divides by the people who were flagged.',
    'Make 20 paper case cards and write "yes" on 10 of them and "no" on the rest. Shuffle them face down and let a friend flag the cards they guess are "yes" from a made-up clue. Fill in a 2 × 2 table, then work out the accuracy, the false-positive rate and the precision. Repeat with 6 "yes" and 14 "no" cards and see which numbers move.',
    [ pic('The flagged cards', '<b>Case file:</b> you are a court data auditor checking a risk tool that flags people as <b>high risk</b> before trial. In the fictional <b>Group A</b>, <b>100</b> people were followed for two years: <b>50</b> reoffended and <b>50</b> did not. The tool had flagged <b>35</b> of the 50 who reoffended and <b>20</b> of the 50 who did not. A <b>false positive</b> is a person flagged who did not reoffend. Set the number of false positives in Group A.', 20, [0, 50, 1, 'false positives in Group A'],
        'A false positive was flagged but did not reoffend: that is the 20 flagged among the 50 who did not reoffend. The 35 flagged who did reoffend are true positives, and the 50 − 35 = 15 not flagged who reoffended are false negatives.', r1),
      pic('How often right? Group A', 'Group A\'s four counts form a <b>confusion matrix</b>: flagged and reoffended <b>35</b>, flagged but did not reoffend <b>20</b>, not flagged but reoffended <b>15</b>, not flagged and did not reoffend <b>30</b>. <b>Accuracy</b> is the share of all <b>100</b> people the tool called right. Set Group A\'s accuracy, in %.', 65, [0, 100, 1, 'Group A accuracy (%)'],
        'Right calls = flagged and reoffended + not flagged and did not reoffend = 35 + 30 = 65 out of 100, so the accuracy is 65 %. The other 20 + 15 = 35 people were wrong calls.', r2),
      pic('How often right? Group B', 'The fictional <b>Group B</b> also has <b>100</b> people, but only <b>30</b> reoffended. The tool flagged <b>18</b> of those 30 and <b>10</b> of the <b>70</b> who did not reoffend. Set Group B\'s accuracy, in %.', 78, [0, 100, 1, 'Group B accuracy (%)'],
        'Not flagged and did not reoffend = 70 − 10 = 60. Right calls = 18 + 60 = 78 out of 100, so the accuracy is 78 %. Group B scores higher partly because more of its people did not reoffend, and most of them were correctly left unflagged.', r3),
      pic('Wrongly flagged: Group A', 'The <b>false-positive rate</b> asks: of the people who did <b>not</b> reoffend, what share were flagged anyway? In Group A, <b>20</b> of the <b>50</b> people who did not reoffend were flagged. Set Group A\'s false-positive rate, in %.', 40, [0, 100, 1, 'Group A false-positive rate (%)'],
        'False-positive rate = false positives ÷ everyone who did not reoffend = 20 ÷ 50 = 0.4 = 40 %. Four in ten people in Group A who did not reoffend were still labelled high risk.', r4),
      pic('Wrongly flagged: Group B', 'In Group B, <b>10</b> of the <b>70</b> people who did not reoffend were flagged. Set Group B\'s false-positive rate, in %.', 14.3, [0, 50, 0.1, 'Group B false-positive rate (%)'],
        'False-positive rate = 10 ÷ 70 ≈ 0.143 = 14.3 %. A person in Group A who will not reoffend is 40 ÷ 14.3 ≈ 2.8 times as likely to be wrongly flagged as a person in Group B.', r5),
      pic('What does a flag mean?', '<b>Precision</b> asks the reverse question: of the people the tool <b>flagged</b>, what share did reoffend? In Group B, <b>28</b> people were flagged and <b>18</b> of them reoffended. Set Group B\'s precision, in %.', 64.3, [0, 100, 0.1, 'Group B precision (%)'],
        'Precision = 18 ÷ 28 ≈ 0.643 = 64.3 %. In Group A it is 35 ÷ 55 ≈ 63.6 %, almost the same: a flag means nearly the same chance of reoffending in both groups, even though the false-positive rates are 40 % and 14.3 %.', r6),
      chp('Can one tool be fair every way?', 'The <b>base rate</b> (the share who reoffend) is <b>50 %</b> in Group A and <b>30 %</b> in Group B. One side wants <b>equal error rates</b> in both groups; the other wants <b>equal precision</b>, so that a flag means the same in both. Can a tool that makes some mistakes give both groups equal error rates and equal precision?',
        ['Yes: a shared cut-off score makes all of them match', 'Yes: deleting the group column makes them all match', 'No: with unequal base rates they cannot all match', 'Yes: training on more past cases makes them all match'], 3,
        'No. The measures are tied together: FPR = p ÷ (1 − p) × (1 − precision) ÷ precision × TPR, where p is the base rate and TPR the share of reoffenders flagged. Group A: 1 × (20 ÷ 35) × 0.7 = 40 %; Group B: (30 ÷ 70) × (10 ÷ 18) × 0.6 ≈ 14.3 %. With equal precision, unequal base rates force unequal error rates, and the reverse. The makers\' view (equal precision: a flag means the same) and the critics\' view (equal error rates: no group carries more false flags) are both real ideas of fairness, so courts and the public must choose and explain the trade-off.', r7),
      chp('The auditor\'s lesson', 'The lesson: overall accuracy was <b>65 %</b> for Group A and <b>78 %</b> for Group B, yet the error rates told a different story. Before any court uses a risk tool, what should an auditor ask for?',
        ['Just the overall accuracy for everyone together', 'Error rates by group, base rates and human review', 'A promise from the makers that the score is right', 'One stricter cut-off score used for every person'], 2,
        'Overall accuracy (65 % and 78 %) hid false-positive rates of 40 % and 14.3 %. An audit reports each error rate and the precision by group, the base rates and how the data was recorded, and keeps a judge reviewing every score with the right to challenge it. A promise or a single accuracy number cannot show who carries the mistakes, and a stricter cut-off only trades false positives for false negatives.', r8) ]);
})();
