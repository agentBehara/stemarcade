/* ================= REAL WORLD ARCADE · shared builder ================= */
/* Each game follows the blueprint: Learn → Play → Why it matters → Careers → Memory trick. */
window.RW = (id, cat, icon, title, law, diff, o, rounds, controls) => {
  const uses = (o.uses || []).concat(o.careers ? [['👷 Careers', o.careers]] : [], o.trick ? [['🧠 Memory trick', '“' + o.trick + '”']] : []);
  MA.roundGame({ meta:{ id, cat, icon, title, law, chapter:'Real World Arcade · ' + o.world, learned:o.learned, formula:o.formula, uses },
    diff, hint:o.hint, rounds, controls, video:o.video, read:o.read, tryIt:o.tryIt, btn:o.btn });
};
const opt = list => ({ id:'o', label:'Your choice', options:list, value:0 });
const num = { id:'v', label:'answer', min:0, max:100, step:1, value:0, dec:2 };

/* ================= WORLD 6 · Money & Markets ================= */
(() => {
  const W6 = { world:'Money & Markets', video:['https://www.youtube.com/watch?v=ltaUjzhQZaQ', 'https://www.youtube.com/watch?v=937zqpbrTWc', 'how the stock market works'] };
  RW('moneymelt', 'w-money', '💸', 'Money Melt', 'Inflation, Real Value & the Rule of 72', 'M', Object.assign({}, W6, {
    learned:'Inflation makes prices rise, so money that just sits still buys less each year. Real value = amount ÷ (1 + inflation)^years. Your real return is roughly the interest rate minus inflation. The Rule of 72 says prices double in about 72 ÷ rate years.',
    formula:'real value = A ÷ (1 + i)ⁿ      real return ≈ interest − inflation      doubling time ≈ 72 ÷ rate',
    uses:[['Saving & pensions','Pension funds plan in real (inflation-adjusted) money, not just the number on the statement.'],['Wages','Workers compare pay rises with inflation to see whether they are really better off.'],['Governments','Central banks raise interest rates to keep inflation near 2%.']],
    careers:'Economist, financial planner, central-bank analyst, accountant.', trick:'Money under the mattress keeps its number and loses its power.',
    hint:'Divide by 1.06 once for every year of 6% inflation. Real return ≈ rate − inflation. Rule of 72: 72 ÷ rate.' }), [
    { t:'Five years in a drawer', m:'You hide <b>$100,000</b> for <b>5 years</b> while inflation is <b>6%</b> a year. What is it worth in today\'s money? (100,000 ÷ 1.06⁵)', ctl:{ v:{ label:'real value ($)', min:0, max:100000, step:10, value:100000 } }, ans:100000 / Math.pow(1.06, 5), tol:25, why:'100,000 ÷ 1.3382 ≈ $74,726 — a quarter of its power gone.' },
    { t:'Ten years in a drawer', m:'Same $100,000, same 6% inflation, but <b>10 years</b>. Real value?', ctl:{ v:{ label:'real value ($)', min:0, max:100000, step:10, value:100000 } }, ans:100000 / Math.pow(1.06, 10), tol:25, why:'100,000 ÷ 1.06¹⁰ ≈ $55,839.' },
    { t:'Savings account', m:'A bank pays <b>7%</b> interest while inflation is <b>6%</b>. Roughly what is your <b>real</b> return per year?', ctl:{ v:{ label:'real return (%)', min:0, max:10, step:0.05, value:0 } }, ans:1, tol:0.1, why:'≈ 7% − 6% = 1% a year (exactly 1.07/1.06 − 1 ≈ 0.94%).' },
    { t:'Rule of 72', m:'At <b>6%</b> inflation, about how many years until prices <b>double</b>?', ctl:{ v:{ label:'years', min:0, max:40, step:1, value:0 } }, ans:12, why:'72 ÷ 6 = 12 years.' } ], [num]);

  RW('orderbook', 'w-money', '📈', 'Market Matcher', 'Order Books, Averages, P/E & Index Weighting', 'M', Object.assign({}, W6, {
    learned:'A share price is simply the last price where a buyer and a seller agreed. Exchanges keep an <b>order book</b>: bids (buyers) and asks (sellers). A big market order eats through several asks, so it pays an average price. The P/E ratio compares price with yearly earnings, and an index like the S&P 500 moves mostly with its biggest companies.',
    formula:'average price = Σ(price × shares) ÷ Σ shares      P/E = price ÷ earnings per share      index change = Σ (weight × stock change)',
    uses:[['Stock exchanges','Matching engines match millions of orders a second using exactly this book.'],['Investing','Index funds hold the whole basket, weighted by company size.'],['Business news','"Shares fell 3%" just means the last agreed price dropped.']],
    careers:'Trader, market analyst, exchange engineer, quantitative developer.', trick:'Price is the last handshake between a buyer and a seller.',
    hint:'A market buy takes the cheapest asks first. Average = total money ÷ total shares. Index move = weight × move, added up.' }), [
    { t:'First trade', m:'Bids wait at 99, 98, 97; asks wait at <b>100</b>, 101, 102. A buyer sends a market order for 20 shares and the 100 ask has 30 shares. What is the new share price?', ctl:{ v:{ label:'price ($)', min:95, max:105, step:1, value:95 } }, ans:100, why:'The order meets the lowest ask, 100 — that handshake becomes the price.' },
    { t:'Big order', m:'A market order for <b>50 shares</b> meets asks of <b>30 shares at $100</b> and <b>40 shares at $101</b>. What average price does the buyer pay?', ctl:{ v:{ label:'average price ($)', min:99, max:102, step:0.1, value:99 } }, ans:100.4, tol:0.01, why:'30 × 100 + 20 × 101 = 5,020 ÷ 50 = $100.40.' },
    { t:'P/E ratio', m:'A company earns <b>$5 per share</b> a year and its shares cost <b>$100</b>. What is its P/E ratio?', ctl:{ v:{ label:'P/E', min:0, max:50, step:1, value:0 } }, ans:20, why:'100 ÷ 5 = 20 — buyers pay 20 years of today\'s earnings.' },
    { t:'Two-stock index', m:'An index holds Big Co (<b>90%</b> of the weight) and Small Co (<b>10%</b>). Big Co rises <b>10%</b>; Small Co falls <b>20%</b>. How much does the index move (%)?', ctl:{ v:{ label:'index change (%)', min:-20, max:20, step:0.5, value:0 } }, ans:7, why:'0.9 × 10 + 0.1 × (−20) = 9 − 2 = +7%. The big company dominates.' } ], [Object.assign({}, num, { min:-20, max:200, step:0.1 })]);

  RW('bonds', 'w-money', '🧾', 'Bond Seesaw', 'Bonds: Coupons, Prices & Yields', 'H', Object.assign({}, W6, {
    learned:'A bond is a loan: it pays a fixed <b>coupon</b> each year and returns its face value at the end. If the market price falls, the same coupon is a bigger percentage of what you paid — the <b>yield</b> rises. Price and yield sit on opposite ends of a seesaw.',
    formula:'coupon = rate × face value      current yield = coupon ÷ price      price down ⇔ yield up',
    uses:[['Governments','Countries borrow by selling bonds; the yield is what borrowing costs them.'],['Pensions & banks','Big funds hold bonds for steady income.'],['Mortgages','Home-loan rates follow government bond yields.']],
    careers:'Bond trader, treasury analyst, portfolio manager, economist.', trick:'Price down, yield up — they always sit on a seesaw.',
    hint:'Coupon = rate × 1,000. Current yield = coupon ÷ price. If new bonds pay more, old bonds must get cheaper.' }), [
    { t:'Coupon', m:'A bond has face value <b>$1,000</b> and a <b>5%</b> coupon. How much does it pay each year?', ctl:{ v:{ label:'coupon ($)', min:0, max:100, step:1, value:0 } }, ans:50, why:'5% of 1,000 = $50 a year.' },
    { t:'Bargain price', m:'The bond\'s price drops to <b>$950</b>. What is its current yield (coupon ÷ price)?', ctl:{ v:{ label:'yield (%)', min:0, max:10, step:0.01, value:0 } }, ans:50 / 950 * 100, tol:0.01, why:'50 ÷ 950 = 5.26% — higher than the 5% coupon.' },
    { t:'Rates jump', m:'New bonds now pay <b>7%</b>. What price makes our $50 coupon a 7% current yield?', ctl:{ v:{ label:'price ($)', min:500, max:1100, step:1, value:1000 } }, ans:50 / 0.07, tol:1, why:'50 ÷ 0.07 ≈ $714. Nobody pays $1,000 for a 5% bond when 7% is on offer.' },
    { t:'The seesaw', m:'Interest rates across the economy <b>rise</b>. What happens to the price of existing bonds?', ctl:{ o:{ value:0 } }, ok:p => p.o === 1, why:'Existing bonds pay less than new ones, so their prices fall until their yields match.' } ], [opt(['Price rises', 'Price falls', 'No change']), Object.assign({}, num, { max:1100, step:0.01 })]);

  RW('tapgo', 'w-money', '💳', 'Tap & Go', 'NFC, the Payment Chain & the Luhn Check', 'M', Object.assign({}, W6, {
    learned:'Tapping a card or phone uses <b>NFC</b>: the terminal\'s coil makes a changing magnetic field that powers a tiny chip a few centimetres away (electromagnetic induction). The payment then travels terminal → merchant\'s bank (acquirer) → card network (Visa, Mastercard) → your bank (issuer), which approves or declines — all in about two seconds. Card numbers carry a <b>Luhn check digit</b> that catches typing mistakes.',
    formula:'Luhn: from the right, double every 2nd digit (subtract 9 if > 9), add all digits → total must be a multiple of 10',
    uses:[['Shops & transport','Contactless cards and phones pay at tills and metro gates by NFC.'],['Card security','A one-time code (cryptogram) is made for each tap, so a copied tap can\'t be reused.'],['ATMs','Cash machines use the same network to ask your bank before counting out notes.']],
    careers:'Payments engineer, security engineer, bank technologist, network engineer.', trick:'Tap, ask, answer — five hops in two seconds.',
    hint:'Luhn: double every second digit from the right, add the digits, aim for a multiple of 10. The issuer is YOUR bank; the acquirer is the SHOP\'s bank.' }), [
    { t:'Luhn check digit', m:'The number <b>7992 7398 71?</b> needs a final check digit to pass the Luhn test. Which digit?', ctl:{ v:{ label:'check digit', min:0, max:9, step:1, value:0 } }, ans:3, why:'Luhn sum of the first 10 digits (with doubling) is 67; 67 + 3 = 70, a multiple of 10.' },
    { t:'First hop', m:'You tap your card. Where does the terminal send the payment <b>first</b>?', ctl:{ o:{ value:0 } }, ok:p => p.o === 1, why:'The shop\'s bank (acquirer) receives it first, then passes it to the card network.' },
    { t:'Who says yes?', m:'Which one finally <b>approves or declines</b> the payment?', ctl:{ o:{ value:0 } }, ok:p => p.o === 2, why:'Your own bank (the issuer) checks your balance and fraud signals and answers.' },
    { t:'ATM notes', m:'An ATM has <b>$50, $20 and $10</b> notes. What is the <b>fewest notes</b> it can use to pay out <b>$180</b>?', ctl:{ v:{ label:'notes', min:1, max:18, step:1, value:1 } }, ans:5, why:'3 × $50 + 1 × $20 + 1 × $10 = $180 with 5 notes.' } ],
    [opt(['Card network (Visa)', 'Shop\'s bank (acquirer)', 'Your bank (issuer)', 'Your phone']), Object.assign({}, num, { max:18 })]);

  RW('loans', 'w-money', '🏦', 'Debt Trap & Bell Curve', 'Loan Repayments, Credit-Card Interest & Market Risk', 'X', Object.assign({}, W6, {
    learned:'A loan repaid monthly charges interest on the shrinking balance; the fixed monthly payment is P·r(1+r)ⁿ ÷ ((1+r)ⁿ − 1). Credit cards charge interest on unpaid balances every month, so minimum payments barely dent the debt. Market risk is described with the <b>bell curve</b>: most days are near average, and big losses live in the thin tails.',
    formula:'payment = P·r(1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)      monthly rate r = yearly ÷ 12      z = (move − mean) ÷ σ',
    uses:[['Car & student loans','Every loan contract shows this payment formula.'],['Credit cards','A 24% card charges about 2% a month on what you don\'t pay off.'],['Banks & funds','Risk managers measure how many σ a bad day is.']],
    careers:'Loan officer, credit analyst, risk manager, financial counsellor.', trick:'Interest on interest works for savers and against borrowers.',
    hint:'r = 0.12 ÷ 12 = 0.01. Use the payment formula. Total interest = payments × months − loan. Card interest = 2% of the balance per month.' }), [
    { t:'Monthly payment', m:'Borrow <b>$10,000</b> at <b>12% a year</b>, repaid monthly over <b>12 months</b>. What is the monthly payment? (r = 0.01, n = 12)', ctl:{ v:{ label:'payment ($)', min:800, max:1000, step:0.1, value:800 } }, ans:10000 * 0.01 * Math.pow(1.01, 12) / (Math.pow(1.01, 12) - 1), tol:0.5, why:'10,000 × 0.01 × 1.1268 ÷ 0.1268 ≈ $888.49.' },
    { t:'Total interest', m:'Twelve payments of <b>$888.49</b>. How much interest did you pay in total?', ctl:{ v:{ label:'interest ($)', min:0, max:1500, step:1, value:0 } }, ans:888.49 * 12 - 10000, tol:2, why:'12 × 888.49 − 10,000 ≈ $662.' },
    { t:'Credit-card month', m:'You leave <b>$10,000</b> on a card charging <b>24% a year</b>. How much interest is added in the first month?', ctl:{ v:{ label:'interest ($)', min:0, max:500, step:5, value:0 } }, ans:200, why:'24% ÷ 12 = 2% a month → $200. Pay only a $250 minimum and the balance falls by just $50.' },
    { t:'A crash day', m:'Daily market moves average <b>0%</b> with a standard deviation of <b>1%</b>. A <b>−3%</b> day is how many standard deviations from normal?', ctl:{ v:{ label:'σ', min:0, max:6, step:0.5, value:0 } }, ans:3, why:'z = (−3 − 0) ÷ 1 = −3: a 3-sigma day — rare, but the tails are where crashes live.' } ], [Object.assign({}, num, { max:1500, step:0.1 })]);
})();

/* ================= WORLD 2 · Roads, Tunnels & Buildings ================= */
(() => {
  const W2 = { world:'Roads, Tunnels & Buildings', video:['https://www.youtube.com/watch?v=jGvCaobmYYw', 'https://www.youtube.com/shorts/OUqP985UnWk', 'how bridges work'],
    read:[['Every kind of bridge explained (Practical Engineering)', 'https://practical.engineering/blog/2024/5/21/every-kind-of-bridge-explained-in-15-minutes']] };
  RW('mixmaster', 'w-civil', '🧱', 'Mix Master', 'Concrete Ratios, Volumes & Cement Chemistry', 'E', Object.assign({}, W2, { video:['https://www.youtube.com/shorts/OUqP985UnWk', 'https://www.youtube.com/shorts/4vFGW7YzJrU', 'concrete mix ratio'],
    learned:'A mix ratio such as <b>1 : 2 : 4</b> means 1 part cement, 2 parts sand and 4 parts aggregate by volume — 7 parts in all. Concrete doesn\'t simply dry: cement <b>reacts with water</b> (hydration) to form hard crystals. Too much water leaves pores and makes it weaker; M20 concrete aims for 20 N/mm² after 28 days.',
    formula:'one part = total ÷ (sum of ratio)      cement mass ≈ volume × 1,440 kg/m³      water = w/c ratio × cement mass',
    uses:[['Construction sites','Site engineers order cement, sand and gravel from these ratios every day.'],['Roads & dams','Highways and dams use precise mixes and water–cement ratios for strength.'],['DIY','Bags of ready-mix print the same ratios for garden paths and fence posts.']],
    careers:'Civil engineer, site engineer, quantity surveyor, materials engineer.', trick:'Parts add up first — divide the total, then multiply the parts.',
    hint:'Add the ratio numbers, divide the total volume by that sum, then multiply by each part. Bags: always round UP.' }), [
    { t:'Slab recipe', m:'A slab needs <b>7 m³</b> of dry mix at <b>1 : 2 : 4</b>. How much cement (m³)?', ctl:{ v:{ label:'cement (m³)', min:0, max:7, step:0.5, value:0 } }, ans:1, why:'1 + 2 + 4 = 7 parts → 1 part = 1 m³ of cement.' },
    { t:'Order the bags', m:'That 1 m³ of cement weighs about <b>1,440 kg</b>. How many <b>50 kg bags</b> must you order?', ctl:{ v:{ label:'bags', min:0, max:60, step:1, value:0 } }, ans:29, why:'1,440 ÷ 50 = 28.8 → round up to 29 bags.' },
    { t:'Bigger slab', m:'A car park needs <b>21 m³</b> of the same 1 : 2 : 4 mix. How much <b>sand</b>?', ctl:{ v:{ label:'sand (m³)', min:0, max:21, step:0.5, value:0 } }, ans:6, why:'21 ÷ 7 = 3 m³ per part → sand = 2 × 3 = 6 m³.' },
    { t:'Water–cement ratio', m:'For strength the water–cement ratio must be <b>0.5</b>. With <b>300 kg</b> of cement, how much water (kg)?', ctl:{ v:{ label:'water (kg)', min:0, max:300, step:5, value:0 } }, ans:150, why:'0.5 × 300 = 150 kg (150 litres). More water = weaker concrete.' } ], [num]);

  RW('tunnel', 'w-civil', '🚇', 'Tunnel Builder', 'Rock Pressure, Excavation Volume & Gradients', 'H', Object.assign({}, W2, {
    learned:'Rock above a tunnel presses down with pressure <b>P = ρgh</b>. An arch shape turns that load into compression that flows around the opening into the rock; rock bolts and steel ribs hold it, and a tiny downhill tilt drains water. Tunnels under rivers must also hold back water pressure.',
    formula:'P = ρ × g × h      volume = cross-section area × length      gradient = rise ÷ run × 100%',
    uses:[['Railways & roads','Mountain tunnels cut journeys by hours.'],['Subways & water','City metros and water tunnels are designed against both rock and water pressure.'],['Mining','Miners use the same support patterns deep underground.']],
    careers:'Tunnel engineer, geotechnical engineer, mining engineer, structural engineer.', trick:'Arch, Anchor, Angle — shape carries it, bolts hold it, tilt drains it.',
    hint:'P = 2,400 × 10 × h. Atmospheric pressure ≈ 101 kPa. Volume = area × length. Gradient = drop ÷ length × 100.' }), [
    { t:'Mountain pressure', m:'There is <b>90 m</b> of rock (density 2,400 kg/m³) above the tunnel. What pressure presses down, in <b>kPa</b>? (g = 10)', ctl:{ v:{ label:'pressure (kPa)', min:0, max:4000, step:10, value:0 } }, ans:2160, why:'2,400 × 10 × 90 = 2,160,000 Pa = 2,160 kPa.' },
    { t:'How many atmospheres?', m:'Atmospheric pressure is about <b>101 kPa</b>. How many times bigger is 2,160 kPa?', ctl:{ v:{ label:'times', min:0, max:40, step:0.5, value:0 } }, ans:2160 / 101, tol:0.5, why:'2,160 ÷ 101 ≈ 21 atmospheres pressing on the arch.' },
    { t:'Rock to remove', m:'The tunnel\'s cross-section is <b>79.3 m²</b> and it is <b>800 m</b> long. How many m³ of rock must be dug out?', ctl:{ v:{ label:'volume (m³)', min:0, max:100000, step:10, value:0 } }, ans:63440, tol:10, why:'79.3 × 800 = 63,440 m³.' },
    { t:'Drainage tilt', m:'The floor drops <b>4 m</b> over the <b>800 m</b> tunnel so water drains out. What is the gradient (%)?', ctl:{ v:{ label:'gradient (%)', min:0, max:5, step:0.1, value:0 } }, ans:0.5, tol:0.01, why:'4 ÷ 800 × 100 = 0.5% (about 0.29°).' },
    { t:'Subway under a river', m:'A subway tunnel sits <b>20 m</b> below a river\'s surface. What water pressure must its lining hold back (kPa)? (water ρ = 1,000)', ctl:{ v:{ label:'pressure (kPa)', min:0, max:4000, step:10, value:0 } }, ans:200, why:'1,000 × 10 × 20 = 200,000 Pa = 200 kPa, pushing water in through every crack.' } ], [num]);

  RW('bridge', 'w-civil', '🌉', 'The Bridge With No Middle', 'Tension, Compression & Load Paths', 'M', Object.assign({}, W2, {
    learned:'Suspension and cable-stayed bridges hang the deck from cables in <b>tension</b>; the towers are squeezed in <b>compression</b>; the foundations push back. The load travels deck → hangers → main cable → tower → foundation, so no middle pillar is needed. Engineers multiply the expected load by a <b>safety factor</b>.',
    formula:'load per cable = total ÷ number of cables      design load = load × safety factor      cables pull (tension) · towers push (compression)',
    uses:[['Rivers & ports','Ships need a clear channel — no pillars in the middle.'],['Bridge inspection','Inspectors check every cable for corrosion and broken wires.'],['Stadium roofs','Big roofs hang from cables the same way.']],
    careers:'Bridge engineer, structural engineer, infrastructure inspector.', trick:'Cables pull, towers push, foundations finish the journey.',
    hint:'Share the load between cables. Multiply by the safety factor. Ropes and cables can only pull; towers and pillars push.' }), [
    { t:'Share the deck', m:'A deck section weighs <b>200 tonnes</b> and hangs from <b>2 main cables</b>. How many tonnes does each cable carry?', ctl:{ v:{ label:'tonnes per cable', min:0, max:200, step:5, value:0 } }, ans:100, why:'200 ÷ 2 = 100 tonnes each — before wind and traffic.' },
    { t:'Safety factor', m:'Engineers design each cable for <b>3 times</b> its normal load. What load must each cable be built for?', ctl:{ v:{ label:'design load (t)', min:0, max:600, step:10, value:0 } }, ans:300, why:'100 × 3 = 300 tonnes per cable.' },
    { t:'Who is squeezed?', m:'Which part of a suspension bridge works in <b>compression</b>?', ctl:{ o:{ value:0 } }, ok:p => p.o === 2, why:'The towers are pushed down by the cables — compression. Cables and hangers are in tension.' },
    { t:'Pick a bridge', m:'You must cross a <b>1,500 m</b> wide shipping strait with no pillars in the channel. Which bridge type?', ctl:{ o2:{ value:0 } }, ok:p => p.o2 === 2, why:'Only suspension bridges span well over 1,000 m (the record is over 2,000 m).' } ],
    [opt(['Main cable', 'Hangers', 'Towers', 'Deck']), { id:'o2', label:'Bridge type', options:['Beam bridge', 'Arch bridge', 'Suspension bridge'], value:0 }, Object.assign({}, num, { max:600 })]);

  RW('hydraulic', 'w-civil', '🛗', 'Lift by Water', 'Pascal\'s Principle & Hydraulic Lifts', 'M', Object.assign({}, W2, {
    learned:'In a confined fluid, pressure is passed on equally everywhere (<b>Pascal\'s principle</b>). Push a small piston and the same pressure acts on a big piston, so the force multiplies by the area ratio. The catch: the big piston moves a much shorter distance — work in equals work out.',
    formula:'P = F ÷ A      F₂ = F₁ × A₂ ÷ A₁      d₂ = d₁ × A₁ ÷ A₂      area of a circle = πr²',
    uses:[['Lifts & car jacks','Hydraulic lifts raise lifts, cars and dentists\' chairs.'],['Brakes','Your foot\'s push is multiplied to clamp all four wheels.'],['Construction machines','Diggers and cranes move tonnes with hydraulic rams.']],
    careers:'Mechanical engineer, hydraulics technician, lift engineer.', trick:'Pressure is shared, area decides the force — you trade distance for strength.',
    hint:'Pressure = force ÷ area. Same pressure on the big piston. Force ratio = area ratio = (radius ratio)².' }), [
    { t:'Pressure in the oil', m:'Push with <b>100 N</b> on a small piston of area <b>0.01 m²</b>. What pressure is in the fluid (Pa)?', ctl:{ v:{ label:'pressure (Pa)', min:0, max:20000, step:500, value:0 } }, ans:10000, why:'100 ÷ 0.01 = 10,000 Pa.' },
    { t:'Big piston', m:'That 10,000 Pa acts on a big piston of <b>0.5 m²</b>. What force does it lift (N)?', ctl:{ v:{ label:'force (N)', min:0, max:10000, step:100, value:0 } }, ans:5000, why:'10,000 × 0.5 = 5,000 N — enough for a 500 kg load.' },
    { t:'The trade-off', m:'The area ratio is 50 : 1. To raise the big piston <b>0.2 m</b>, how far must the small piston travel (m)?', ctl:{ v:{ label:'distance (m)', min:0, max:20, step:0.5, value:0 } }, ans:10, why:'0.2 × 50 = 10 m — the lift is strong but slow.' },
    { t:'Round pistons', m:'A car jack\'s pistons have radii <b>2 cm</b> and <b>20 cm</b>. By what factor is the force multiplied?', ctl:{ v:{ label:'factor', min:0, max:200, step:1, value:0 } }, ans:100, why:'Area ∝ r²: (20 ÷ 2)² = 100×.' } ], [Object.assign({}, num, { max:20000 })]);

  RW('highrise', 'w-civil', '🏙️', 'How Tall Can You Build?', 'Building Loads, Soil Pressure & Safety Factors', 'X', Object.assign({}, W2, {
    learned:'Every floor adds weight. The foundation spreads the total over an area, making a pressure on the soil: P = F ÷ A. If that is more than the soil can safely bear, engineers widen the foundation or drive deep piles. They also divide the soil\'s strength by a safety factor.',
    formula:'weight = mass × g      P = F ÷ A      required area = F ÷ allowable pressure      allowable = soil capacity ÷ safety factor',
    uses:[['Skyscrapers','Every tall building begins with a soil test and this calculation.'],['Bridges & dams','Their foundations are sized the same way.'],['Houses','Even a house needs footings wide enough for its soil.']],
    careers:'Structural engineer, geotechnical engineer, architect, construction manager.', trick:'Add the floors, spread the load, then ask the soil.',
    hint:'1 tonne weighs 10,000 N (g = 10). Pressure = force ÷ area. Area needed = force ÷ allowed pressure.' }), [
    { t:'Stack the floors', m:'Each floor weighs <b>1,000 tonnes</b> and there are <b>40 floors</b>. What is the total weight in <b>meganewtons</b> (MN)? (g = 10)', ctl:{ v:{ label:'weight (MN)', min:0, max:1000, step:10, value:0 } }, ans:400, why:'40,000 t × 1,000 kg × 10 = 400,000,000 N = 400 MN.' },
    { t:'Press on the soil', m:'The foundation covers <b>2,000 m²</b>. What pressure does the tower put on the soil (kPa)?', ctl:{ v:{ label:'pressure (kPa)', min:0, max:500, step:5, value:0 } }, ans:200, why:'400,000,000 ÷ 2,000 = 200,000 Pa = 200 kPa.' },
    { t:'Widen the base', m:'The soil safely bears only <b>150 kPa</b>. What foundation area is needed (m²)?', ctl:{ v:{ label:'area (m²)', min:0, max:6000, step:10, value:0 } }, ans:400000000 / 150000, tol:5, why:'400,000,000 ÷ 150,000 ≈ 2,667 m².' },
    { t:'Safety factor', m:'Engineers use a <b>safety factor of 2</b> on the soil (allow only 75 kPa). Now what area is needed (m²)?', ctl:{ v:{ label:'area (m²)', min:0, max:6000, step:10, value:0 } }, ans:400000000 / 75000, tol:5, why:'400,000,000 ÷ 75,000 ≈ 5,333 m² — or deep piles to stronger rock.' } ], [Object.assign({}, num, { max:6000 })]);
})();

/* ================= WORLD 4 · Chips & Smart Machines ================= */
(() => {
  const W4 = { world:'Chips & Smart Machines', video:['https://www.youtube.com/watch?v=nLSspTng0rk', 'https://www.youtube.com/shorts/Kc5bJ1-eWL0', 'how microchips are made'] };
  RW('sandchip', 'w-chip', '🔬', 'Sand to Chip', 'Silicon, Wafers & Chip Yield', 'M', Object.assign({}, W4, {
    learned:'Chips start as quartz sand (SiO₂). It is purified to 99.9999999% silicon, grown into one giant crystal, sliced into round <b>wafers</b>, then patterned and etched into billions of transistors. Silicon only switches usefully when <b>doped</b> with tiny amounts of boron or phosphorus. Not every chip on a wafer works — the share that does is the <b>yield</b>.',
    formula:'wafer area = πr²      chips ≈ wafer area ÷ chip area      good chips = chips × yield      cost per chip = wafer cost ÷ good chips',
    uses:[['Phones & cars','Every phone, car and washing machine runs on these wafers.'],['Chip factories','Fabs fight for every percent of yield — it decides profit.'],['World news','The 2021 chip shortage stopped car factories worldwide.']],
    careers:'Process engineer, materials scientist, semiconductor technician.', trick:'Sand, purified a billion times, learns to switch.',
    hint:'r = 150 mm for a 300 mm wafer. Divide areas. Multiply by the yield. Cost per chip = wafer cost ÷ good chips.' }), [
    { t:'Wafer area', m:'A wafer is <b>300 mm</b> across. What is its area (mm²)?', ctl:{ v:{ label:'area (mm²)', min:0, max:100000, step:10, value:0 } }, ans:Math.PI * 22500, tol:50, why:'π × 150² ≈ 70,686 mm².' },
    { t:'How many chips?', m:'Each chip is <b>100 mm²</b>. Ignoring edge losses, about how many fit on the wafer?', ctl:{ v:{ label:'chips', min:0, max:1000, step:1, value:0 } }, ans:707, tol:2, why:'70,686 ÷ 100 ≈ 707 chips (fewer in practice because edges are round).' },
    { t:'Yield', m:'Only <b>80%</b> of the 707 chips pass testing. How many good chips?', ctl:{ v:{ label:'good chips', min:0, max:1000, step:1, value:0 } }, ans:566, tol:1, why:'0.8 × 707 ≈ 566.' },
    { t:'Cost per chip', m:'A finished wafer costs <b>$10,000</b>. What does each good chip cost?', ctl:{ v:{ label:'$ per chip', min:0, max:50, step:0.1, value:0 } }, ans:10000 / 566, tol:0.2, why:'10,000 ÷ 566 ≈ $17.70 — better yield or smaller chips make it cheaper.' } ], [Object.assign({}, num, { max:100000 })]);

  RW('euv', 'w-chip', '💡', 'Tiny Light', 'Wavelength, Resolution & EUV Lithography', 'H', Object.assign({}, W4, {
    learned:'You can only print lines about as fine as the light you use. ASML\'s EUV machines make <b>extreme ultraviolet</b> light of <b>13.5 nm</b> wavelength by hitting tiny tin droplets with a laser about 50,000 times a second, then bounce it off ultra-smooth mirrors onto the wafer. Visible light (~500 nm) is far too coarse for modern chips.',
    formula:'smaller wavelength → finer features      ratio = λ₁ ÷ λ₂      period = 1 ÷ frequency      1 nm = 10⁻⁹ m',
    uses:[['Chip factories','Every leading phone and AI chip is printed with EUV.'],['Optics','The same wavelength rule limits microscopes and cameras.'],['Science','Nanometre thinking runs nanotech and medicine.']],
    careers:'Optical engineer, lithography engineer, physicist.', trick:'Smaller light draws smaller lines.',
    hint:'Divide the wavelengths. A hair is about 70,000 nm wide. 50,000 times a second → 1 ÷ 50,000 s each.' }), [
    { t:'Finer light', m:'Visible light is about <b>500 nm</b>; EUV is <b>13.5 nm</b>. How many times finer is EUV?', ctl:{ v:{ label:'times', min:0, max:60, step:0.1, value:0 } }, ans:500 / 13.5, tol:0.1, why:'500 ÷ 13.5 ≈ 37 times finer.' },
    { t:'Hair vs transistor', m:'A human hair is about <b>70,000 nm</b> wide. How many <b>3 nm</b> features fit across it?', ctl:{ v:{ label:'features', min:0, max:40000, step:100, value:0 } }, ans:70000 / 3, tol:50, why:'70,000 ÷ 3 ≈ 23,300 side by side.' },
    { t:'Tin droplets', m:'The laser hits <b>50,000</b> tin droplets a second. How many <b>microseconds</b> between hits?', ctl:{ v:{ label:'µs', min:0, max:100, step:1, value:0 } }, ans:20, why:'1 ÷ 50,000 s = 0.00002 s = 20 µs.' } ], [Object.assign({}, num, { max:40000 })]);

  RW('ssd', 'w-chip', '💾', 'Memory Maze', 'Binary, Bytes & Why SSDs Are Fast', 'E', Object.assign({}, W4, {
    learned:'Computers store everything as <b>bits</b> (0 or 1); 8 bits make a byte and 1 KB = 2¹⁰ bytes. An <b>SSD</b> stores bits as electric charge trapped in tiny cells (no moving parts); a hard drive stores them magnetically on spinning discs, so it must wait for the disc to turn. Cells that store 3 bits must tell 2³ = 8 charge levels apart.',
    formula:'1 byte = 8 bits      1 KB = 2¹⁰ B, 1 MB = 2²⁰ B, 1 GB = 2³⁰ B      levels = 2^(bits per cell)      total time = requests × time each',
    uses:[['Laptops & phones','Switching from hard drives to SSDs is why new devices start in seconds.'],['Data centres','Cloud services keep hot data on SSDs.'],['Cameras & games','Memory cards and consoles all use flash cells.']],
    careers:'Storage engineer, computer engineer, data-centre architect.', trick:'Powers of two all the way — 8 bits, one byte, no moving parts.',
    hint:'Binary place values: 8, 4, 2, 1. 1 GB = 2³⁰ ≈ 1.074 billion bytes. Levels = 2^bits.' }), [
    { t:'Read binary', m:'A memory cell row holds <b>1011</b> in binary. What number is that?', ctl:{ v:{ label:'decimal', min:0, max:15, step:1, value:0 } }, ans:11, why:'8 + 0 + 2 + 1 = 11.' },
    { t:'Real capacity', m:'A "512 GB" SSD holds 512 × 2³⁰ bytes. How many <b>billion</b> bytes is that?', ctl:{ v:{ label:'billion bytes', min:0, max:700, step:0.1, value:0 } }, ans:512 * Math.pow(2, 30) / 1e9, tol:0.1, why:'512 × 1,073,741,824 ≈ 549.8 billion bytes.' },
    { t:'Drive race', m:'100 file requests: a hard drive needs <b>10 ms</b> each, an SSD <b>0.1 ms</b>. How many times faster is the SSD?', ctl:{ v:{ label:'times faster', min:0, max:200, step:1, value:0 } }, ans:100, why:'1 s vs 0.01 s → 100× faster.' },
    { t:'Three bits per cell', m:'A TLC cell stores <b>3 bits</b>. How many different charge levels must it tell apart?', ctl:{ v:{ label:'levels', min:0, max:16, step:1, value:0 } }, ans:8, why:'2³ = 8 levels — more levels pack more data but wear out faster.' } ], [Object.assign({}, num, { max:700 })]);

  RW('drone', 'w-chip', '🚁', 'Drone Balance', 'Forces, Thrust & Feedback Control', 'M', Object.assign({}, W4, {
    learned:'A drone hovers when total thrust equals its weight (mg). To climb, thrust must exceed weight: F − mg = ma. A flight controller checks tilt sensors hundreds of times a second and speeds up or slows individual motors so the forces and turning effects (torques) balance — <b>feedback control</b>.',
    formula:'hover: total thrust = mg      climb: thrust = m(g + a)      per motor = total ÷ 4      torque = force × distance',
    uses:[['Delivery & filming','Camera and delivery drones fly level in gusty wind using this loop.'],['Rockets & robots','The same sense-compare-correct loop steadies rockets and robot arms.'],['Cars','Cruise control and stability control are feedback loops too.']],
    careers:'Drone pilot, robotics engineer, control systems engineer, aerospace engineer.', trick:'Lift equals weight, left torque equals right — check it 200 times a second.',
    hint:'Weight = mass × 10. Share it among 4 motors. To accelerate up, add m × a to the weight.' }), [
    { t:'Hover', m:'A <b>1 kg</b> drone hovers. What total thrust do its motors make (N)? (g = 10)', ctl:{ v:{ label:'thrust (N)', min:0, max:40, step:0.5, value:0 } }, ans:10, why:'mg = 1 × 10 = 10 N.' },
    { t:'Share the load', m:'It has <b>4 motors</b>. What does each push while hovering (N)?', ctl:{ v:{ label:'per motor (N)', min:0, max:20, step:0.5, value:0 } }, ans:2.5, why:'10 ÷ 4 = 2.5 N each.' },
    { t:'Delivery payload', m:'A <b>2 kg</b> delivery drone picks up a <b>1 kg</b> parcel. Thrust per motor to hover (N)?', ctl:{ v:{ label:'per motor (N)', min:0, max:20, step:0.5, value:0 } }, ans:7.5, why:'3 kg × 10 = 30 N ÷ 4 = 7.5 N.' },
    { t:'Climb', m:'The <b>1 kg</b> drone must climb with acceleration <b>2 m/s²</b>. Total thrust (N)?', ctl:{ v:{ label:'thrust (N)', min:0, max:40, step:0.5, value:0 } }, ans:12, why:'m(g + a) = 1 × (10 + 2) = 12 N.' } ], [Object.assign({}, num, { max:40, step:0.5 })]);

  RW('lidar', 'w-chip', '🚗', 'Self-Driving Eyes', 'Lidar Timing & Stopping Distance', 'X', Object.assign({}, W4, {
    learned:'Lidar fires laser pulses and times their echoes: distance = speed of light × time ÷ 2 (there and back). Radar does the same with radio waves. Once the car sees danger it must stop — braking distance grows with <b>speed squared</b>, and reaction time adds distance travelled before the brakes even start.',
    formula:'d = c × t ÷ 2, c = 3 × 10⁸ m/s      braking distance ∝ v²      reaction distance = v × reaction time',
    uses:[['Self-driving cars','Lidar, radar and cameras build a 3D map dozens of times a second.'],['Road safety','Speed limits near schools come straight from the v² rule.'],['Surveying & space','Lidar maps forests and measured the distance to the Moon.']],
    careers:'Autonomous-vehicle engineer, sensor engineer, safety engineer, software engineer.', trick:'There and back, divide by two — and braking obeys the square.',
    hint:'1 ns = 10⁻⁹ s. Distance = 3 × 10⁸ × t ÷ 2. Double the speed → four times the braking distance.' }), [
    { t:'Lidar echo', m:'A pulse returns after <b>200 nanoseconds</b>. How far away is the object (m)?', ctl:{ v:{ label:'distance (m)', min:0, max:200, step:1, value:0 } }, ans:30, why:'3 × 10⁸ × 200 × 10⁻⁹ ÷ 2 = 30 m.' },
    { t:'Far echo', m:'Another echo takes <b>1 microsecond</b>. Distance (m)?', ctl:{ v:{ label:'distance (m)', min:0, max:200, step:1, value:0 } }, ans:150, why:'3 × 10⁸ × 10⁻⁶ ÷ 2 = 150 m.' },
    { t:'Speed squared', m:'At <b>30 km/h</b> a car brakes in <b>5 m</b>. At <b>60 km/h</b>, what braking distance (m)?', ctl:{ v:{ label:'distance (m)', min:0, max:60, step:1, value:0 } }, ans:20, why:'Double the speed → 2² = 4 times the distance: 20 m.' },
    { t:'Reaction time', m:'At <b>25 m/s</b>, a computer reacts in <b>0.1 s</b>, a human in <b>1.5 s</b>. How many extra metres does the human travel before braking?', ctl:{ v:{ label:'metres', min:0, max:60, step:0.5, value:0 } }, ans:35, why:'25 × (1.5 − 0.1) = 35 m.' } ], [Object.assign({}, num, { max:200 })]);
})();

/* ---- motion layers: drawn over each game's shared scene panel (panel coordinates 500 × 270), time from ANIM_NOW ---- */
(() => {
  const K = 1.62, OX = (W - 500 * K) / 2, OY = 72, TAU = Math.PI * 2;
  const fOf = (def, r, s) => { const c0 = r.ctl && Object.keys(r.ctl)[0], d0 = (def.controls || []).find(x => x.id === c0) || {}, rc = (r.ctl || {})[c0] || {}; let f = 0.5;
    if (c0 && s.p[c0] != null) { if (d0.options) f = d0.options.length > 1 ? s.p[c0] / (d0.options.length - 1) : 0; else { const mn = rc.min != null ? rc.min : (d0.min || 0), mx = rc.max != null ? rc.max : d0.max; f = mx > mn ? (s.p[c0] - mn) / (mx - mn) : 0.5; } }
    return Math.max(0, Math.min(1, f)); };
  const layer = (id, fn) => { const def = MA._defs.find(d => d.meta.id === id); if (!def) return;
    def.rounds.forEach((r, ri) => { if (r.draw) return; r.draw = (ctx, p, s) => { MA.scene(ctx, s, def, r); if (!(window.GAME_SCENES || {})[id]) return;
      ctx.save(); ctx.translate(OX, OY); ctx.scale(K, K); ctx.beginPath(); U.rr(ctx, 0, 0, 500, 270, 14); ctx.clip();
      try { fn(ctx, ANIM_NOW(), fOf(def, r, s), ri); } catch (e) {} ctx.restore(); ctx.setLineDash([]); ctx.textBaseline = 'alphabetic'; ctx.lineCap = 'butt'; }; }); };
  const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); c.fill(); };
  const coin = (c, x, y, a) => { dot(c, x, y, 6, 'rgba(255,209,102,' + a.toFixed(3) + ')'); c.strokeStyle = 'rgba(160,110,20,' + a.toFixed(3) + ')'; c.lineWidth = 1.2; c.beginPath(); c.arc(x, y, 3.5, 0, 7); c.stroke(); };
  const hump = u => Math.sin(Math.PI * Math.max(0, Math.min(1, u)));

  // buyers and sellers send orders to the price line, where they meet
  layer('orderbook', (c, t, f) => { const mid = 60 + f * 150;
    for (let k = 0; k < 4; k++) { const u = (k / 4 + t * 0.22) % 1, a = hump(u); dot(c, 30 + u * 205, mid, 4.5, 'rgba(61,220,151,' + a.toFixed(3) + ')'); dot(c, 470 - u * 205, mid, 4.5, 'rgba(255,107,154,' + a.toFixed(3) + ')'); } });
  // the fixed coupon keeps arriving, year after year, whatever the price
  layer('bonds', (c, t, f) => { c.save(); c.translate(250, 150); c.rotate((f - 0.5) * 0.6);
    for (let k = 0; k < 4; k++) { const u = (k / 4 + t * 0.15) % 1; coin(c, -170 + u * 340, -18, hump(u)); } c.restore(); });
  // monthly payments leave the debt bar; a point samples the bell curve of daily moves
  layer('loans', (c, t, f) => { const h = 30 + f * 170, top = 220 - h, u = (t * 0.12) % 1, lvl = top + 8 + u * (h - 16);
    c.strokeStyle = 'rgba(255,255,255,' + (0.8 * hump(u * 1.25)).toFixed(3) + ')'; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(374, lvl); c.lineTo(446, lvl); c.stroke(); c.setLineDash([]);
    for (let k = 0; k < 3; k++) { const v = (k / 3 + t * 0.4) % 1; coin(c, 452 + v * 42, 212 - v * 10, hump(v)); }
    const w = (t * 0.1) % 1, g = Math.exp(-Math.pow((w - 0.5) * 5, 2)); dot(c, 30 + w * 280, 40 + 170 - g * 170, 6, '#ffd166'); });
  // oil carries the pressure from the narrow piston to the wide one (slower in the wide cylinder: same volume per second)
  layer('hydraulic', (c, t, f) => { const a = 40 + f * 110, b = a / 3, y1 = 66 + a, y3 = 206 - b, L1 = 214 - y1, L2 = 270, L3 = Math.max(4, 214 - y3), v = 30, vB = v * 52 / 142, T = L1 / v + L2 / v + L3 / vB;
    for (let lane = 0; lane < 3; lane++) for (let k = 0; k < 4; k++) { let q = ((k / 4 + lane * 0.083 + t / T) % 1) * T, x, y;
      if (q < L1 / v) { x = 78 + lane * 12; y = y1 + q * v; } else if ((q -= L1 / v) < L2 / v) { x = 90 + q * v; y = 208 + (lane - 1) * 9; } else { q -= L2 / v; x = 330 + lane * 45; y = 214 - Math.min(L3, q * vB); }
      dot(c, x, y, 3.2, 'rgba(255,255,255,.75)'); } });
  // the weight flows down into the soil and spreads out as pressure bulbs
  layer('highrise', (c, t) => { for (let i = 0; i < 5; i++) { const u = (i * 0.2 + t * 0.5) % 1; dot(c, 200 + i * 25, 218 + u * 28, 3, 'rgba(255,255,255,' + (0.9 * hump(u)).toFixed(3) + ')'); }
    for (let k = 0; k < 2; k++) { const u = (k / 2 + t * 0.25) % 1; c.strokeStyle = 'rgba(255,209,102,' + (0.6 * (1 - u)).toFixed(3) + ')'; c.lineWidth = 2; c.beginPath(); c.ellipse(250, 214, 60 + u * 120, 10 + u * 44, 0, 0, Math.PI); c.stroke(); } });
  // sand grains travel down to the chip; a test probe sweeps across the wafer
  layer('sandchip', (c, t) => { for (let k = 0; k < 4; k++) { const u = (k / 4 + t * 0.35) % 1; dot(c, 360 + Math.sin(u * 9 + k) * 3, 108 + u * 40, 3, 'rgba(255,209,102,' + hump(u).toFixed(3) + ')'); }
    const x = 70 + (0.5 - 0.5 * Math.cos(t * TAU / 6)) * 200; c.save(); c.beginPath(); c.arc(170, 135, 108, 0, 7); c.clip(); c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(x - 6, 20, 12, 240); c.restore(); });
})();
