/* ================= MIDDLE SCHOOL · Data & Money (syllabus-map topics M39–M45) =================
   One game per topic, four rounds each (slider answer or four-way choice), in the Maths room. */
(() => {
  const K = window.MSK, K2 = window.MSK2; if (!K || !K2) return;
  const { LANGS, game, fmt, big } = K, { CONTROLS, ch, num } = K2;
  const C = { id:'ms-data', sub:'math', name:'Middle School · Data & Money', icon:'📊', note:'Grades 6–8 · Graphs · Mean and median · Sampling · Probability · Scatter plots · Budgets and interest' };
  const CTR = { es:'Secundaria básica · Datos y dinero', hi:'माध्यमिक कक्षाएँ · आँकड़े और धन', te:'మాధ్యమిక తరగతులు · దత్తాంశం, డబ్బు', ta:'நடுநிலை வகுப்புகள் · தரவும் பணமும்', kn:'ಮಾಧ್ಯಮಿಕ ತರಗತಿಗಳು · ದತ್ತಾಂಶ ಮತ್ತು ಹಣ' };
  if (!CATS.some(x => x.id === C.id)) { CATS.push(C); if (window.CATS_EN) CATS_EN[C.id] = C;
    LANGS.forEach(l => { const L = window.I18N && I18N[l]; if (!L) return; L.ui = L.ui || {}; L.ui.cats = L.ui.cats || {}; if (!L.ui.cats[C.id]) L.ui.cats[C.id] = [CTR[l], C.note]; }); }
  const G = (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, 'ms-data', icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS);
  const w = s => () => [s, false];
  /* ---- motion: the same picture as MSK2.num (value box, eight icons, the sum line), with the icons moving and an optional animated extra.
     Only drawing changes: the round object (answer, slider, texts) still comes from num(). ---- */
  const { row, note, INK, SOFT, GRN, ORG, BLU, RED } = K, now = () => ANIM_NOW(), TAU = Math.PI * 2;
  const bobRow = (ctx, icon, y = 320) => { const x0 = 480 - 8 * 26, t = now(); for (let i = 0; i < 8; i++) U.text(ctx, icon, x0 + i * 52, y + 4 * Math.sin(t * 2.6 - i * 0.6), { size:30 }); };
  const numA = (t, m, ans, c, why, icon, line, extra) => { const rnd = num(t, m, ans, c, why, icon, line);
    rnd._d = (ctx, v, r) => { big(ctx, fmt(v), K2.T(r.ctl.v.label), 200); if (extra) extra(ctx, v); else if (icon) bobRow(ctx, icon); if (line) { const x = line(v); note(ctx, x[0], 420, SOFT); } }; return rnd; };
  // rain falling past a row of icons
  const rain = (ctx, icon) => { bobRow(ctx, icon, 330); ctx.strokeStyle = 'rgba(58,111,216,.6)'; ctx.lineWidth = 2; for (let k = 0; k < 16; k++) { const f = (now() / 1.1 + (k * 0.618) % 1) % 1, x = 280 + (k * 53) % 420, y = 262 + 50 * f; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 9); ctx.stroke(); } };
  // a magnifying lens gliding to and fro over a row of icons (taking a sample)
  const lens = (ctx, icon) => { bobRow(ctx, icon); const x = 480 + 190 * Math.sin(now() * 0.9), y = 308; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 30, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 21, y + 21); ctx.lineTo(x + 40, y + 40); ctx.stroke(); ctx.fillStyle = 'rgba(160,200,255,.22)'; ctx.beginPath(); ctx.arc(x, y, 28, 0, TAU); ctx.fill(); };
  // coins dropping one after another onto the row
  const coins = (ctx, icon) => { bobRow(ctx, icon, 335); for (let i = 0; i < 4; i++) { const f = (now() / 1.6 + i / 4) % 1, x = 330 + i * 100; ctx.globalAlpha = f > 0.85 ? (1 - f) / 0.15 : 1; ctx.fillStyle = '#f2c230'; ctx.beginPath(); ctx.arc(x, 262 + 34 * f * f, 8, 0, TAU); ctx.fill(); ctx.strokeStyle = '#a8742a'; ctx.lineWidth = 2; ctx.stroke(); ctx.globalAlpha = 1; } };

  G('M39', 'mspicto', '📊', 'Sales Chart', 'Pictographs & Bar Graphs',
    'A <b>pictograph</b> uses pictures to show numbers, and its <b>key</b> tells how many each picture stands for. A <b>bar graph</b> uses bars: the taller the bar, the bigger the value. Both let you compare amounts at a glance.',
    'value = number of pictures × key      taller bar = bigger value      read the scale on the axis',
    'Always read the key or the scale first. Then count the pictures or read the height of the bar.',
    'Make a bar graph of the number of hours you sleep each night for a week.',
    [ numA('Read the key', 'In a pictograph, each picture stands for <b>5 apples</b>. One row shows <b>4</b> pictures. How many <b>apples</b> is that?', 20, [0, 50, 1, 'apples'], '4 × 5 = 20 apples.', '🍎', w('4 × 5')),
      numA('Compare the bars', 'A bar graph shows <b>20 mm</b> of rain on Monday and <b>35 mm</b> on Tuesday. How much <b>more</b> rain fell on Tuesday?', 15, [0, 50, 5, 'difference (mm)'], '35 − 20 = 15 mm.', '🌧️', w('35 − 20'), ctx => rain(ctx, '🌧️')),
      ch('Tallest bar', 'What does the <b>tallest bar</b> in a bar graph show?', ['The smallest value', 'The average', 'The total', 'The largest value'], 4, 'The height of a bar shows its value, so the tallest bar is the largest value.'),
      numA('Add them up', 'A shop sells <b>12, 8, 15 and 5</b> items on four days. How many items is that <b>in total</b>?', 40, [0, 60, 1, 'items'], '12 + 8 + 15 + 5 = 40 items.', '🛒', w('12 + 8 + 15 + 5'), ctx => coins(ctx, '🛒')) ]);

  G('M40', 'msmean', '🏏', 'Batting Average', 'Mean, Median & Outliers',
    'The <b>mean</b> is the total shared out equally: add the values and divide by how many there are. The <b>median</b> is the middle value when they are put in order. An <b>outlier</b> is a value far from the rest, and it pulls the mean much more than the median.',
    'mean = total ÷ number of values      median = middle value in order      outlier = value far from the rest',
    'For the mean, add everything and divide by the count. For the median, put the values in order and take the middle one.',
    'Find the mean and the median of your last five test marks.',
    [ numA('Find the mean', 'A batter scores <b>20, 30, 40, 50 and 60</b> runs. What is the <b>mean</b> score?', 40, [0, 100, 1, 'mean'], 'The total is 200 and there are 5 scores. 200 ÷ 5 = 40.', '🏏', w('(20 + 30 + 40 + 50 + 60) ÷ 5')),
      numA('Find the median', 'Five quiz marks are <b>3, 9, 5, 7 and 4</b>. What is the <b>median</b>?', 5, [0, 10, 1, 'median'], 'In order: 3, 4, 5, 7, 9. The middle value is 5.', '📝', w('3, 4, 5, 7, 9')),
      ch('Spot the outlier', 'Five prices are <b>10, 12, 11, 13 and 90</b>. Which one is the <b>outlier</b>?', ['10', '13', '90', '11'], 3, '90 is far from the other prices, which are all close to 11 or 12.'),
      ch('Typical pay', 'Five workers earn <b>10, 10, 12, 12 and 100</b>. Which measure best shows the <b>typical</b> pay?', ['The mean', 'The median', 'The largest value', 'The total'], 2, 'The mean is 144 ÷ 5 = 28.8, pulled up by the 100. The median is 12, which is close to what most workers earn.') ]);

  G('M41', 'mslinepie', '🥧', 'Budget Slices', 'Line Graphs & Pie Charts',
    'A <b>line graph</b> shows how something <b>changes over time</b>: a steeper line means a faster change. A <b>pie chart</b> shows how a <b>whole is shared</b> into parts: the full circle is 100% or 360°.',
    'pie chart: whole = 100% = 360°      part = percentage × total      rate of change = rise ÷ time',
    'For a pie chart, find the percentage of the total. For a line graph, compare how much it rises with how long it takes.',
    'Draw a pie chart of how you spend the 24 hours of one day.',
    [ numA('Slice of the budget', 'A family\'s monthly budget is <b>2000</b>. A pie chart shows <b>25%</b> goes on food. How much is spent on <b>food</b>?', 500, [0, 2000, 100, 'amount'], '25% of 2000 = 0.25 × 2000 = 500.', '🥧', w('0.25 × 2000'), ctx => { const a = now() * 0.6; ctx.fillStyle = '#fff3cf'; ctx.beginPath(); ctx.arc(480, 320, 50, 0, TAU); ctx.fill(); ctx.fillStyle = ORG; ctx.beginPath(); ctx.moveTo(480, 320); ctx.arc(480, 320, 50, a, a + Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#a8742a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(480, 320, 50, 0, TAU); ctx.stroke(); }),
      numA('Half the pie', 'A pie chart is a full circle of <b>360°</b>. What angle shows <b>half</b> of the total?', 180, [0, 360, 10, 'angle (°)'], '360 ÷ 2 = 180°.', '◐', w('360 ÷ 2'), ctx => { const a = -Math.PI / 2 + (now() * 0.9) % TAU; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(480, 320, 50, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(58,111,216,.35)'; ctx.beginPath(); ctx.moveTo(480, 320); ctx.arc(480, 320, 50, -Math.PI / 2, a); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(480, 320, 50, 0, TAU); ctx.moveTo(480, 320); ctx.lineTo(480 + 50 * Math.cos(a), 320 + 50 * Math.sin(a)); ctx.stroke(); }),
      ch('Pick the graph', 'Which graph is best for showing how the <b>temperature changes</b> over a week?', ['Pie chart', 'Line graph', 'Pictograph', 'Tally table'], 2, 'A line graph shows change over time, so you can see the temperature rise and fall.'),
      numA('Growth rate', 'A line graph shows a plant is <b>4 cm</b> tall on day <b>2</b> and <b>10 cm</b> tall on day <b>5</b>. How fast does it grow, in <b>cm per day</b>?', 2, [0, 10, 0.5, 'cm per day'], '(10 − 4) ÷ (5 − 2) = 6 ÷ 3 = 2 cm per day.', '🌱', w('(10 − 4) ÷ (5 − 2)'), ctx => { const X = d => 330 + d * 50, Y = h => 395 - h * 11; ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(0), Y(12)); ctx.lineTo(X(0), Y(0)); ctx.lineTo(X(6), Y(0)); ctx.stroke(); ctx.strokeStyle = GRN; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X(2), Y(4)); ctx.lineTo(X(5), Y(10)); ctx.stroke(); [[2, 4], [5, 10]].forEach(([d, h]) => { ctx.fillStyle = GRN; ctx.beginPath(); ctx.arc(X(d), Y(h), 5, 0, TAU); ctx.fill(); }); const f = (now() / 3) % 1, d = 2 + 3 * f; ctx.fillStyle = ORG; ctx.beginPath(); ctx.arc(X(d), Y(4 + 2 * (d - 2)), 7, 0, TAU); ctx.fill(); const hh = 4 + 2 * (d - 2); U.text(ctx, '🌱', 610, 395, { size:10 + 2.4 * hh }); }) ]);

  G('M42', 'mssample', '🗳️', 'Opinion Poll', 'Sampling & Comparing Groups',
    'A <b>sample</b> is a small part of a group that is studied to learn about the whole group. A fair sample is chosen <b>at random</b>, so everyone has the same chance of being picked. Different samples give slightly different results, and that is normal.',
    'estimate for the whole group = (number in sample ÷ sample size) × group size',
    'Find the fraction in the sample, then multiply by the size of the whole group.',
    'Ask 10 classmates picked at random about their favourite fruit and estimate for the whole class.',
    [ ch('A fair sample', 'A school has <b>1000</b> students. Which sample is best for finding the school\'s <b>favourite sport</b>?', ['50 students picked at random from all classes', 'The 50 members of the cricket team', 'Your 5 best friends', 'Only the teachers'], 1, 'A random sample from all classes gives everyone the same chance. The other groups would be biased.'),
      numA('Scale it up', 'In a random sample of <b>50</b> students, <b>20</b> like football best. The school has <b>1000</b> students. About how many like <b>football</b> best?', 400, [0, 1000, 50, 'students'], '20 ÷ 50 = 0.4, and 0.4 × 1000 = 400 students.', '⚽', w('20 ÷ 50 × 1000'), ctx => lens(ctx, '👤')),
      numA('Quality check', 'A factory tests <b>100</b> bulbs and finds <b>3</b> faulty. In a batch of <b>2000</b> bulbs, about how many are expected to be <b>faulty</b>?', 60, [0, 200, 5, 'bulbs'], '3 ÷ 100 = 0.03, and 0.03 × 2000 = 60 bulbs.', '💡', w('3 ÷ 100 × 2000'), ctx => lens(ctx, '💡')),
      ch('Two samples', 'Two random samples of 50 students from the same school find <b>20</b> and <b>23</b> football fans. What does this small difference show?', ['Proof that one sample is wrong', 'Proof of cheating', 'Normal variation between samples', 'Something impossible'], 3, 'Samples are never exactly the same. A small difference like 20 and 23 is normal variation.') ]);

  G('M43', 'msprob', '🎲', 'Lucky Spinner', 'Probability & Chance',
    '<b>Probability</b> measures how likely something is, from 0 (impossible) to 1 (certain), or from 0% to 100%. When all outcomes are equally likely, probability = <b>favourable outcomes ÷ all outcomes</b>. The chance of something not happening is 100% minus the chance that it does.',
    'P = favourable outcomes ÷ all outcomes      P(not A) = 1 − P(A)      expected number = P × number of tries',
    'Count the outcomes you want and divide by all the possible outcomes.',
    'Flip a coin 20 times, count the heads and compare with what you expected.',
    [ numA('Pick a ball', 'A bag has <b>3 red</b> and <b>7 blue</b> balls. You pick one without looking. What is the chance, as a percentage, that it is <b>red</b>?', 30, [0, 100, 5, 'chance (%)'], '3 out of 10 balls are red. 3 ÷ 10 = 0.3 = 30%.', '🔴', w('3 ÷ (3 + 7)'), ctx => { ctx.fillStyle = '#f3e7d3'; ctx.beginPath(); ctx.ellipse(480, 330, 120, 58, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#a8742a'; ctx.lineWidth = 3; ctx.stroke(); const t = now(); for (let i = 0; i < 10; i++) { const bx = 480 + (i - 4.5) * 21 + 6 * Math.sin(t * 1.7 + i * 2.1), by = 330 + 18 * Math.sin(i * 1.9) + 6 * Math.cos(t * 1.3 + i * 1.3); ctx.fillStyle = i % 3 === 1 && i < 9 ? RED : BLU; ctx.beginPath(); ctx.arc(bx, by, 10, 0, TAU); ctx.fill(); } }),
      ch('Roll a six', 'What is the probability of rolling a <b>6</b> on a fair six-sided die?', ['1/6', '1/2', '1/3', '1/12'], 1, 'There are 6 equally likely faces and only one of them is a 6, so the probability is 1/6.'),
      numA('Will it stay dry?', 'The forecast says there is an <b>80%</b> chance of rain. What is the chance that it does <b>not</b> rain?', 20, [0, 100, 5, 'chance (%)'], '100 − 80 = 20%.', '☔', w('100 − 80'), ctx => rain(ctx, '☔')),
      numA('Coin flips', 'A fair coin is flipped <b>100</b> times. About how many <b>heads</b> would you expect?', 50, [0, 100, 5, 'heads'], 'The chance of heads is 1/2, and 1/2 × 100 = 50. The real result is usually close to 50, not exactly 50.', '🪙', w('½ × 100'), ctx => { const t = now(); for (let i = 0; i < 8; i++) { const x = 480 + (i - 3.5) * 60, c = Math.cos(t * 3 + i * 0.8); ctx.save(); ctx.translate(x, 310); ctx.scale(Math.max(0.08, Math.abs(c)), 1); ctx.fillStyle = c >= 0 ? '#f2c230' : '#d9a520'; ctx.beginPath(); ctx.arc(0, 0, 22, 0, TAU); ctx.fill(); ctx.strokeStyle = '#a8742a'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); } }) ]);

  G('M44', 'msscatter', '📈', 'Study Tracker', 'Scatter Plots & Two-way Tables',
    'A <b>scatter plot</b> shows pairs of values as dots. If the dots rise together, the relationship is <b>positive</b>; if one rises as the other falls, it is <b>negative</b>. A <b>two-way table</b> sorts a group by two questions at once, using rows and columns.',
    'both go up: positive      one up, one down: negative      two-way table: rows and columns add up to the totals',
    'Look at which way the dots slope. In a table, use the row and column totals to find a missing number.',
    'Plot hours of study against marks for your last few tests and look for a pattern.',
    [ ch('Which way?', 'On a scatter plot, students who study <b>longer</b> get <b>higher</b> marks. What kind of relationship is this?', ['Negative', 'None', 'Circular', 'Positive'], 4, 'Both values go up together, so the relationship is positive.'),
      ch('Going down', 'Which pair is most likely to show a <b>negative</b> relationship?', ['Height and shoe size', 'Speed and time taken for a trip', 'Study time and marks', 'Age of a child and height'], 2, 'The faster you travel, the less time the trip takes: one goes up as the other goes down.'),
      numA('Fill the table', 'A two-way table shows that <b>25</b> students play sport and <b>15</b> of them are girls. How many <b>boys</b> play sport?', 10, [0, 40, 1, 'students'], '25 − 15 = 10 boys.', '🏃', w('25 − 15')),
      numA('Add a column', 'In a two-way table, <b>12</b> girls and <b>6</b> boys prefer tea, while <b>8</b> girls and <b>14</b> boys prefer coffee. How many students prefer <b>tea</b> in all?', 18, [0, 40, 1, 'students'], '12 + 6 = 18 students prefer tea.', '🍵', w('12 + 6')) ]);

  G('M45', 'msmoney', '💰', 'Budget Boss', 'Money Maths: Budgets, Tax, Saving & Borrowing',
    'A <b>budget</b> is a plan: income minus spending leaves <b>savings</b>. <b>Sales tax</b> is a percentage added to a price. Money that is saved earns <b>interest</b>, and money that is borrowed costs interest, so a lower rate makes a loan cheaper.',
    'savings = income − spending      tax = price × rate      simple interest = principal × rate × years',
    'Turn the percentage into a decimal and multiply. For a budget, subtract all the spending from the income.',
    'Look at a shop bill at home and find the tax that was added.',
    [ numA('Add the tax', 'A bill comes to <b>200</b>, and <b>5%</b> sales tax is added. What is the <b>total</b> to pay?', 210, [0, 300, 5, 'total'], '5% of 200 = 10, so the total is 200 + 10 = 210.', '🧾', w('200 + 0.05 × 200'), ctx => coins(ctx, '🧾')),
      numA('Monthly budget', 'A family earns <b>1000</b> a month. It spends <b>400</b> on rent, <b>300</b> on food and <b>150</b> on other things. How much is left as <b>savings</b>?', 150, [0, 1000, 50, 'savings'], '1000 − 400 − 300 − 150 = 150.', '🏠', w('1000 − 400 − 300 − 150'), ctx => { bobRow(ctx, '🏠', 330); ctx.strokeStyle = 'rgba(0,0,0,.15)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(300, 270); ctx.lineTo(660, 270); ctx.stroke(); for (let k = 0; k < 6; k++) { const f = (k / 6 + now() / 3) % 1; ctx.fillStyle = '#f2c230'; ctx.beginPath(); ctx.arc(300 + 360 * f, 270, 7, 0, TAU); ctx.fill(); ctx.strokeStyle = '#a8742a'; ctx.stroke(); } }),
      numA('Earn interest', 'You save <b>500</b> at <b>10%</b> simple interest a year. How much <b>interest</b> do you earn in <b>2</b> years?', 100, [0, 300, 10, 'interest'], '500 × 0.10 × 2 = 100.', '🏦', w('500 × 0.10 × 2'), ctx => coins(ctx, '🏦')),
      ch('Cheaper loan', 'You need to borrow <b>1000</b> for one year. One lender charges <b>12%</b> interest and another charges <b>8%</b>. Which loan costs <b>less</b>?', ['The 12% loan', 'Both cost the same', 'The 8% loan', 'Neither has a cost'], 3, 'A year of interest is 120 at 12% and 80 at 8%, so the 8% loan costs less.') ]);
})();
