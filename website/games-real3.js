/* ================= REAL WORLD ARCADE · worlds 7–12 ================= */
(() => {
const O = (list, id) => ({ id:id || 'o', label:'Your choice', options:list, value:0 });
const N = (max, step, min) => ({ id:'v', label:'answer', min:min || 0, max:max || 100, step:step || 1, value:min || 0, dec:2 });
const q = (t, m, label, ans, why, o) => Object.assign({ t, m, ctl:{ v:Object.assign({ label, value:0 }, (o && o.c) || {}) }, ans, why }, o && o.tol != null ? { tol:o.tol } : {});
const pick = (t, m, k, why) => ({ t, m, ctl:{ o:{ value:0 } }, ok:p => p.o === k, why });
const G = (id, cat, icon, title, law, diff, w, rounds, controls) => RW(id, cat, icon, title, law, diff, w, rounds, controls);

/* ---------- WORLD 7 · Energy & Environment ---------- */
const E = x => Object.assign({ world:'Energy & Environment', video:['https://www.youtube.com/watch?v=xKxrkht7CpY', null, 'how solar panels work'] }, x);
G('solarangle', 'w-energy', '☀️', 'Chase the Sun', 'Solar Panels, Angles & Energy', 'E', E({
  learned:'A solar panel makes its rated power only when sunlight hits it square-on. Tilt it away by an angle θ and it catches only cos θ of the light. Energy = power × time, so daily energy = rated power × peak sun hours × the fraction caught.',
  formula:'E = P × t      fraction caught = cos θ      1 kWh = 1,000 W for 1 hour',
  uses:[['Rooftop solar','Installers set tilt to the local latitude to catch the most sun.'],['Solar farms','Trackers turn panels through the day for up to 25% more energy.']],
  careers:'Solar installer, renewable-energy engineer, electrician.', trick:'Face the sun square-on — cosine eats the rest.', hint:'kWh = kW × hours. Tilted panel: multiply by cos θ or by the % caught.' }), [
  q('Perfect day', 'A <b>400 W</b> panel gets <b>5 peak sun hours</b>, square-on. Energy in a day (kWh)?', 'kWh', 2, '0.4 kW × 5 h = 2 kWh.', { c:{ max:5, step:0.1 } }),
  q('Badly tilted', 'Badly tilted, it catches only <b>70%</b>. Energy per day (kWh)?', 'kWh', 1.4, '2 × 0.7 = 1.4 kWh.', { c:{ max:5, step:0.1 }, tol:0.001 }),
  q('A year of losses', 'How many kWh does that bad tilt lose in a <b>year</b>?', 'kWh per year', 219, '0.6 × 365 = 219 kWh.', { c:{ max:500 } }),
  q('Cosine rule', 'The sun is <b>30°</b> away from square-on. What percent of full power does the panel make?', '% of full power', 86.6, 'cos 30° = 0.866 → 86.6%.', { c:{ max:100, step:0.1 }, tol:0.1 }) ], [N(500, 0.1)]);
G('windcube', 'w-energy', '🌬️', 'Wind Power', 'The Cube Law of Wind Power', 'M', E({
  learned:'The power in wind grows with the <b>cube</b> of its speed: P ∝ v³. Double the wind and you get 2³ = 8 times the power; halve it and you get one-eighth. That is why turbines sit on windy hills and offshore — and why they shut down in storms.',
  formula:'P ∝ v³      P₂ = P₁ × (v₂ ÷ v₁)³', uses:[['Wind farms','Sites are chosen from years of wind-speed data.'],['Storm safety','Turbines feather their blades and stop above about 25 m/s.']],
  careers:'Wind-turbine technician, energy analyst, mechanical engineer.', trick:'Double the wind, eight times the power.', hint:'Find the speed ratio, then cube it.' }), [
  q('Double the wind', 'A turbine makes <b>100 kW</b> at 6 m/s. What at <b>12 m/s</b> (kW)?', 'kW', 800, '2³ = 8 → 800 kW.', { c:{ max:1000, step:0.5 } }),
  q('Half the wind', 'And at <b>3 m/s</b> (kW)?', 'kW', 12.5, '(1/2)³ = 1/8 → 12.5 kW.', { c:{ max:1000, step:0.5 } }),
  q('A stiff breeze', 'And at <b>9 m/s</b> (kW)?', 'kW', 337.5, '1.5³ = 3.375 → 337.5 kW.', { c:{ max:1000, step:0.5 } }) ], [N(1000, 0.5)]);
G('gridbalance', 'w-energy', '🔆', 'Balance the Grid', 'Supply = Demand, Every Second', 'H', E({
  learned:'The grid stores almost nothing: generation must equal demand every second or the frequency drifts and equipment trips. As solar fades at sunset, demand climbs — the "duck curve" — and operators dispatch gas, hydro and batteries. Battery energy = power × time.',
  formula:'supply = demand      energy (GWh) = power (GW) × time (h)', uses:[['Grid control rooms','Operators forecast demand and schedule plants minute by minute.'],['Home batteries','Store noon solar for the evening peak.']],
  careers:'Grid operator, power-systems engineer, energy trader.', trick:'Every second, what goes in must come out.', hint:'Subtract to find the gap. GWh = GW × hours.' }), [
  q('Evening ramp', 'Demand climbs from <b>30 GW</b> to <b>38 GW</b> as solar fades. How many extra GW are needed?', 'GW', 8, '38 − 30 = 8 GW.', { c:{ max:40, step:0.5 } }),
  q('Fill the gap', 'Gas adds <b>5 GW</b> and hydro <b>2 GW</b>. How much must batteries supply (GW)?', 'GW', 1, '8 − 5 − 2 = 1 GW.', { c:{ max:40, step:0.5 } }),
  q('Battery size', 'The peak lasts <b>4 hours</b>. How much battery energy is needed (GWh)?', 'GWh', 4, '1 GW × 4 h = 4 GWh.', { c:{ max:40, step:0.5 } }) ], [N(40, 0.5)]);
G('cleanwater', 'w-energy', '💧', 'Clean Water Lab', 'pH, Logarithms & Water Treatment', 'M', E({
  learned:'Each step on the pH scale is a <b>tenfold</b> change in acidity. Drinking water should be about pH 6.5–8.5. Treatment plants settle and filter out particles and dose chemicals carefully — overshooting either way fails.',
  formula:'acidity ratio = 10^(pH difference)      safe band: pH 6.5–8.5', uses:[['Waterworks','Operators dose lime or acid and test pH around the clock.'],['Aquariums & pools','Fish and swimmers both need the right pH.']],
  careers:'Water-treatment operator, environmental chemist, public-health engineer.', trick:'One pH step, ten times the acid.', hint:'Count the pH steps, raise 10 to that power.' }), [
  q('Acid lake', 'Water at <b>pH 4</b> is how many times more acidic than <b>pH 7</b>?', 'times', 1000, '3 steps → 10³ = 1,000×.', { c:{ max:2000, step:10 } }),
  q('Two steps', 'pH 6 compared with pH 8 — how many times more acidic?', 'times', 100, '10² = 100×.', { c:{ max:2000, step:10 } }),
  pick('Safe to drink?', 'Three tanks read pH <b>5.8</b>, <b>7.2</b> and <b>9.1</b>. Which is in the safe 6.5–8.5 band?', 1, '7.2 is inside the band; 5.8 is too acidic and 9.1 too alkaline.') ], [O(['pH 5.8', 'pH 7.2', 'pH 9.1']), N(2000, 10)]);
G('carbon', 'w-energy', '👣', 'Carbon Footprint Counter', 'Emission Factors & Carbon Budgets', 'M', E({
  learned:'A carbon footprint is each activity multiplied by its <b>emission factor</b>, added up in kg of CO₂. Burning fuel makes CO₂ (fuel + oxygen → carbon dioxide + water). Finding the biggest numbers tells you where a change matters most.',
  formula:'footprint = activity × emission factor      % cut = saving ÷ total × 100', uses:[['Companies','Firms report their emissions every year using emission factors.'],['Households','Energy labels and apps estimate your footprint the same way.']],
  careers:'Sustainability analyst, environmental engineer, energy auditor.', trick:'Count what you cannot see — activity times factor.', hint:'Multiply each activity by its factor, then add.' }), [
  q('Electricity', 'A family uses <b>300 kWh</b> a month at <b>0.7 kg CO₂ per kWh</b>. Footprint (kg)?', 'kg CO₂', 210, '300 × 0.7 = 210 kg.', { c:{ max:1000 } }),
  q('Car travel', 'They drive <b>1,000 km</b> at <b>0.20 kg per km</b>. Footprint (kg)?', 'kg CO₂', 200, '1,000 × 0.20 = 200 kg.', { c:{ max:1000 } }),
  q('The month', 'Add <b>40 kg</b> for gas cooking. Total for the month (kg)?', 'kg CO₂', 450, '210 + 200 + 40 = 450 kg.', { c:{ max:1000 } }),
  q('Rooftop solar', 'Solar replaces <b>100 kWh</b> of that electricity. What percent of the month\'s footprint is cut?', '%', 15.6, '70 ÷ 450 ≈ 15.6%.', { c:{ max:100, step:0.1 }, tol:0.1 }) ], [N(1000, 0.1)]);
G('solarfarm', 'w-energy', '🔋', 'Solar Farm & Green Mix', 'Capacity, Sun Hours & Energy Mix', 'H', E({
  learned:'A solar farm only makes its rated power in strong, square-on sun, so its daily output is rated power × <b>peak sun hours</b>. Cloudy days cut it sharply, which is why green grids mix solar, wind, hydro and batteries.',
  formula:'daily energy = rated power × peak sun hours      homes = energy ÷ use per home', uses:[['Towns & cities','Planners size solar farms and batteries to local demand.'],['Developing regions','Mini-grids power villages far from the main grid.']],
  careers:'Renewable-energy planner, electrical engineer, project manager.', trick:'No single green source carries the town — mix and store.', hint:'MW × hours = MWh. 1 MWh = 1,000 kWh.' }), [
  q('Sunny day', 'A <b>10 MW</b> farm gets <b>5 peak sun hours</b>. Energy (MWh)?', 'MWh', 50, '10 × 5 = 50 MWh.', { c:{ max:100, step:1 } }),
  q('Homes powered', 'Each home uses <b>10 kWh</b> a day. How many homes does 50 MWh supply?', 'homes', 5000, '50,000 kWh ÷ 10 = 5,000 homes.', { c:{ max:10000, step:100 } }),
  q('Cloudy day', 'On a cloudy day output is <b>40%</b>. Energy (MWh)?', 'MWh', 20, '0.4 × 50 = 20 MWh — wind and batteries must fill the rest.', { c:{ max:100, step:1 } }) ], [N(10000, 1)]);

/* ---------- WORLD 8 · Everyday Tech ---------- */
const T = x => Object.assign({ world:'Everyday Tech' }, x);
G('battery', 'w-tech', '🔋', 'Battery Detective', 'Battery Capacity, Energy & Power', 'E', T({
  learned:'A battery stores chemical energy. Its capacity in mAh times its voltage gives energy in watt-hours: Wh = Ah × V. Running time = energy ÷ power, so a bright screen or a game drains it several times faster than reading.',
  formula:'Wh = (mAh ÷ 1000) × V      time = energy ÷ power', uses:[['Phones & laptops','Battery-life estimates use exactly this division.'],['Electric cars','Range = battery kWh ÷ energy used per km.']],
  careers:'Battery engineer, electronics engineer, product tester.', trick:'Amp-hours times volts is the tank; watts is the tap.', hint:'5,000 mAh = 5 Ah. Wh = Ah × V. Hours = Wh ÷ W.' }), [
  q('Energy stored', 'A <b>5,000 mAh</b> battery at <b>3.7 V</b> stores how many Wh?', 'Wh', 18.5, '5 Ah × 3.7 V = 18.5 Wh.', { c:{ max:40, step:0.1 }, tol:0.001 }),
  q('Gaming', 'Gaming draws <b>5 W</b>. How many hours does it last?', 'hours', 3.7, '18.5 ÷ 5 = 3.7 h.', { c:{ max:40, step:0.1 }, tol:0.001 }),
  q('Reading', 'Reading draws <b>1 W</b>. Hours?', 'hours', 18.5, '18.5 ÷ 1 = 18.5 h.', { c:{ max:40, step:0.1 }, tol:0.001 }) ], [N(40, 0.1)]);
G('wifi', 'w-tech', '📶', 'Wi-Fi Waves', 'Inverse-Square Law & Frequency Bands', 'M', T({
  learned:'Radio signals spread out, so strength falls with the <b>square</b> of distance: twice as far is one-quarter the signal. Higher-frequency 5 GHz Wi-Fi carries more data but is blocked by walls sooner; 2.4 GHz travels further and through walls better.',
  formula:'signal ∝ 1 ÷ d²', uses:[['Home networks','Router placement and mesh boosters fix dead zones.'],['Mobile networks','Cell towers are spaced using the same law.']],
  careers:'Network engineer, RF engineer, IT technician.', trick:'Twice as far, a quarter as strong.', hint:'Divide 1 by the distance ratio squared.' }), [
  q('Twice as far', 'You move twice as far from the router. What fraction of the signal remains?', 'fraction', 0.25, '1 ÷ 2² = 0.25.', { c:{ max:1, step:0.01 }, tol:0.001 }),
  q('Three times as far', 'And three times as far?', 'fraction', 0.11, '1 ÷ 3² ≈ 0.11.', { c:{ max:1, step:0.01 }, tol:0.005 }),
  pick('Corner room', 'A bedroom is behind <b>two brick walls</b>. Which band should it use?', 0, '2.4 GHz passes through walls better; 5 GHz is faster but fades.') ], [O(['2.4 GHz', '5 GHz']), N(1, 0.01)]);
G('camera', 'w-tech', '📷', 'Camera Maths', 'The Exposure Triangle', 'M', T({
  learned:'A photo needs the right amount of light, set by aperture, shutter time and ISO. Each "stop" doubles or halves the light. Going from f/2.8 to f/5.6 is two stops — one-quarter of the light — so the shutter must stay open four times longer (which can blur motion).',
  formula:'light ∝ 1 ÷ (f-number)²      1 stop = ×2 or ÷2', uses:[['Phones','Night mode trades long shutter times for more light.'],['Film & sport','Photographers balance blur, depth and noise.']],
  careers:'Photographer, camera engineer, cinematographer.', trick:'Halve the light, something else must double.', hint:'Light goes with 1/(f-number)². Count doublings for stops.' }), [
  q('Close the aperture', 'Going from <b>f/2.8</b> to <b>f/5.6</b>, what fraction of the light gets in?', 'fraction', 0.25, '(2.8 ÷ 5.6)² = 0.25.', { c:{ max:1, step:0.05 }, tol:0.001 }),
  q('Compensate', 'To keep the exposure, how many times longer must the shutter stay open?', 'times', 4, '1 ÷ 0.25 = 4× (1/250 s → about 1/60 s).', { c:{ max:16 } }),
  q('ISO stops', 'Raising ISO from <b>100 to 800</b> is how many stops?', 'stops', 3, '100 → 200 → 400 → 800: three doublings.', { c:{ max:16 } }) ], [N(16, 0.05)]);
G('gps', 'w-tech', '🛰️', 'GPS: Four Satellites and a Clock', 'Signal Timing & Trilateration', 'H', T({
  learned:'Your phone times radio signals from GPS satellites. Each time gives a distance (d = c × t), and distances from several satellites cross at one point. Because light is so fast, a tiny clock error is a big position error — so satellites carry atomic clocks and you need a 4th satellite to fix your phone\'s clock.',
  formula:'d = c × t, c = 3 × 10⁸ m/s      3 unknowns (x, y, z) + clock = 4 satellites', uses:[['Maps & ride apps','Navigation depends on nanosecond timing.'],['Farming & shipping','Tractors and ships steer by GPS.']],
  careers:'Navigation engineer, satellite engineer, geospatial analyst.', trick:'Four satellites: three for where, one for when.', hint:'Distance = 300,000,000 × time. GPS satellites are about 20,200 km up.' }), [
  q('Tiny error', 'A clock error of <b>1 microsecond</b> gives what distance error (m)?', 'metres', 300, '3 × 10⁸ × 10⁻⁶ = 300 m.', { c:{ max:1000, step:10 } }),
  q('Signal trip', 'A satellite is <b>20,200 km</b> away. How long does its signal take (milliseconds)?', 'ms', 67.3, '20,200 ÷ 300,000 = 0.0673 s = 67.3 ms.', { c:{ max:200, step:0.1 }, tol:0.1 }),
  q('How many satellites?', 'How many satellites does a phone need for position <b>and</b> clock correction?', 'satellites', 4, 'Three for x, y, z and one more for time.', { c:{ max:10 } }) ], [N(1000, 0.1)]);

/* ---------- WORLD 9 · Food & Agriculture ---------- */
const F = x => Object.assign({ world:'Food & Agriculture', read:[['NPK fertilisers lesson (Oak National Academy)', 'https://www.thenational.academy/pupils/programmes/chemistry-secondary-year-11-higher-aqa/units/industrial-chemistry/lessons/npk-fertilisers-agriculture-and-other-applications/video']] }, x);
G('irrigation', 'w-food', '🚿', 'Smart Irrigation', 'Water Volume, Area & Efficiency', 'M', F({
  learned:'Rain and irrigation are measured as a depth over an area: 1 mm on 1 m² is 1 litre. Flood irrigation loses about half its water; drip irrigation delivers about 90% to the roots. Water to pump = need ÷ efficiency.',
  formula:'volume (L) = depth (mm) × area (m²)      pumped = need ÷ efficiency', uses:[['Farms','Drip systems save water in dry regions.'],['Gardens & parks','Sprinkler timers use the same sums.']],
  careers:'Irrigation engineer, agronomist, water manager.', trick:'One millimetre on one square metre is one litre.', hint:'1 hectare = 10,000 m². Divide by the efficiency.' }), [
  q('Field need', 'A field of <b>1 hectare</b> needs <b>5 mm</b> of water. How many litres?', 'litres', 50000, '5 × 10,000 = 50,000 L.', { c:{ max:150000, step:100 } }),
  q('Flood irrigation', 'Flood irrigation is <b>50%</b> efficient. Litres to pump?', 'litres', 100000, '50,000 ÷ 0.5 = 100,000 L.', { c:{ max:150000, step:100 } }),
  q('Drip irrigation', 'Drip is <b>90%</b> efficient. Litres to pump?', 'litres', 50000 / 0.9, '50,000 ÷ 0.9 ≈ 55,600 L — nearly half the water saved.', { c:{ max:150000, step:100 }, tol:100 }) ], [N(150000, 100)]);
G('greenhouse', 'w-food', '🏡', 'Greenhouse Control', 'Heat Loss, Vents & Energy', 'E', F({
  learned:'A greenhouse traps the sun\'s heat. Crops need a temperature band (tomatoes like 22–26 °C by day); vents dump extra heat and heaters replace heat lost through the glass. Heat loss grows with the inside–outside temperature difference.',
  formula:'heater power = loss rate × ΔT      energy = power × time', uses:[['Year-round food','Greenhouses grow salad in winter and in deserts.'],['Vertical farms','Indoor farms control light, CO₂ and heat.']],
  careers:'Horticulturist, greenhouse technician, agricultural engineer.', trick:'Too hot, vent it; too cold, heat it — hold the band.', hint:'Multiply the loss per degree by the temperature difference.' }), [
  pick('Midday', 'It is <b>30 °C</b> inside and tomatoes want 22–26 °C. What do you do?', 0, 'Open the vents (and shade) to dump heat.'),
  q('Cold night', 'Outside is <b>6 °C</b>, target <b>22 °C</b>, and the glass loses <b>0.5 kW per °C</b>. Heater power (kW)?', 'kW', 8, '0.5 × 16 = 8 kW.', { c:{ max:100, step:0.5 } }),
  q('Night energy', 'Running that heater for <b>10 hours</b> uses how many kWh?', 'kWh', 80, '8 × 10 = 80 kWh.', { c:{ max:100, step:0.5 } }) ], [O(['Open vents', 'Turn on heaters', 'Close everything']), N(100, 0.5)]);
G('soil', 'w-food', '🧪', 'Soil Chemistry', 'Nutrient Dosage & Soil pH', 'M', F({
  learned:'A soil test says exactly how much nitrogen (N), phosphorus (P) and potassium (K) a field lacks. Dosing by the test instead of a blanket rate saves money and keeps fertiliser out of rivers. Acidic soil (low pH) is corrected with lime.',
  formula:'total = dose per hectare × area      lime raises pH', uses:[['Precision farming','GPS spreaders vary the dose metre by metre.'],['Rivers & lakes','Less runoff means fewer algal blooms.']],
  careers:'Agronomist, soil scientist, farm manager.', trick:'Feed the field, not the river.', hint:'Multiply dose by hectares. Lime neutralises acid.' }), [
  q('Dose the farm', 'A test calls for <b>40 kg N per hectare</b> on a <b>12-hectare</b> farm. Total nitrogen (kg)?', 'kg', 480, '40 × 12 = 480 kg.', { c:{ max:1000, step:10 } }),
  q('Savings', 'The blanket recommendation was <b>800 kg</b>. How much is saved (kg)?', 'kg', 320, '800 − 480 = 320 kg not wasted.', { c:{ max:1000, step:10 } }),
  pick('Acid soil', 'A field tests at <b>pH 5.2</b> — too acidic for wheat. What do you add?', 0, 'Lime (calcium carbonate) neutralises acid and raises pH.') ], [O(['Lime', 'Sulfur', 'More nitrogen']), N(1000, 10)]);
G('fresh', 'w-food', '🧊', 'Keep It Fresh', 'Temperature, Microbes & Preservation', 'E', F({
  learned:'Bacteria roughly <b>double</b> their growth rate for every 10 °C rise in the danger zone, so food at 30 °C spoils about four times faster than at 10 °C. Chilling, drying, salting, pickling (acid) and vacuum-packing each block a different route to spoilage.',
  formula:'rate factor = 2^(ΔT ÷ 10)', uses:[['Cold chain','Vaccines, milk and fish travel in chilled trucks.'],['Kitchens','Fridges at 4 °C slow bacteria to a crawl.']],
  careers:'Food technologist, microbiologist, cold-chain logistics manager.', trick:'Ten degrees warmer, twice as fast to rot.', hint:'Count the 10 °C steps and double for each.' }), [
  q('Left on the counter', 'How many times faster does food spoil at <b>30 °C</b> than at <b>10 °C</b>?', 'times', 4, '2 steps of 10 °C → 2² = 4×.', { c:{ max:20 } }),
  q('Hot car', 'And at <b>40 °C</b> compared with 10 °C?', 'times', 8, '3 steps → 2³ = 8×.', { c:{ max:20 } }),
  pick('Pickles', 'Pickling preserves food mainly by…', 1, 'Vinegar\'s acid (low pH) stops most bacteria from growing.') ], [O(['Removing oxygen', 'Making it too acidic for microbes', 'Freezing the water']), N(20)]);
G('harvest', 'w-food', '🌾', 'Harvest Maths', 'Crop Yield & Percentage Increase', 'M', F({
  learned:'Yield is harvest ÷ area, in tonnes per hectare. The same land can give far more with the right water, nutrients and seed — but the <b>limiting factor</b> is whichever input runs out first.',
  formula:'yield = harvest ÷ area      new = old × (1 + % ÷ 100)', uses:[['Food security','Higher yields feed more people from the same land.'],['Farm planning','Farmers forecast income from yield × price.']],
  careers:'Agronomist, agricultural economist, farm manager.', trick:'More from the same field beats more fields.', hint:'Divide harvest by hectares; multiply by 1.2 for +20%.' }), [
  q('This year', 'An <b>8-hectare</b> field harvests <b>28 tonnes</b> of wheat. Yield (t/ha)?', 't/ha', 3.5, '28 ÷ 8 = 3.5 t/ha.', { c:{ max:50, step:0.1 }, tol:0.001 }),
  q('Better farming', 'Better irrigation lifts yield by <b>20%</b>. New yield (t/ha)?', 't/ha', 4.2, '3.5 × 1.2 = 4.2 t/ha.', { c:{ max:50, step:0.1 }, tol:0.001 }),
  q('Extra grain', 'How many extra tonnes is that from the same 8 hectares?', 'tonnes', 5.6, '(4.2 − 3.5) × 8 = 5.6 t.', { c:{ max:50, step:0.1 }, tol:0.001 }) ], [N(50, 0.1)]);
G('npk', 'w-food', '🧴', 'Fertiliser Lab', 'NPK Percentages & Blending', 'H', F({
  learned:'A bag marked <b>10-26-26</b> is 10% nitrogen, 26% phosphorus (as P₂O₅) and 26% potassium (as K₂O) by mass. Nitrogen grows leaves, phosphorus roots, potassium fruit. Urea is 46% nitrogen, so a little goes a long way — blending avoids over-applying one nutrient.',
  formula:'nutrient mass = % × bag mass      bags = need ÷ nutrient per bag', uses:[['Farms','Blends are matched to crop and soil test.'],['Fertiliser plants','Chemists control composition to the percent.']],
  careers:'Agricultural chemist, agronomist, fertiliser plant engineer.', trick:'The three numbers are N-P-K percent — read the bag.', hint:'Percent of 50 kg gives kg per bag. Divide the need by that.' }), [
  q('Read the bag', 'How many kg of nitrogen are in one <b>50 kg</b> bag of <b>10-26-26</b>?', 'kg', 5, '10% of 50 = 5 kg.', { c:{ max:150, step:0.5 } }),
  q('Bags per hectare', 'A field needs <b>40 kg N per hectare</b>. How many bags per hectare?', 'bags', 8, '40 ÷ 5 = 8 bags.', { c:{ max:150, step:0.5 } }),
  q('Too much phosphorus', 'Those 8 bags also deliver how many kg of phosphorus (as P₂O₅)?', 'kg', 104, '8 × 13 = 104 kg — far more than needed.', { c:{ max:150, step:0.5 } }),
  q('Use urea', 'Urea is <b>46% N</b>. How many kg of urea give 40 kg of nitrogen?', 'kg', 40 / 0.46, '40 ÷ 0.46 ≈ 87 kg — with no extra phosphorus.', { c:{ max:150, step:0.5 }, tol:0.5 }) ], [N(150, 0.5)]);

/* ---------- WORLD 10 · Sports & the Human Body ---------- */
const S = x => Object.assign({ world:'Sports & the Human Body' }, x);
G('kick', 'w-sport', '⚽', 'The Perfect Kick', 'Projectile Range & Height', 'M', S({
  learned:'A kicked ball follows a parabola. Its range is R = v² sin(2θ) ÷ g, greatest at 45° in still air, and its peak height is v² sin²θ ÷ (2g). Lower or higher angles land shorter.',
  formula:'R = v² sin 2θ ÷ g      h = v² sin²θ ÷ 2g (g = 10 m/s²)', uses:[['Football & basketball','Players learn launch angles by feel; coaches use the maths.'],['Athletics','Javelin, shot put and long jump all chase the best angle.']],
  careers:'Sports scientist, biomechanist, coach, game physics programmer.', trick:'Forty-five flies furthest.', hint:'sin 90° = 1, sin 60° = 0.866, sin²45° = 0.5.' }), [
  q('Best angle', 'Kick at <b>20 m/s</b> at <b>45°</b>. Range (m)?', 'metres', 40, '400 × 1 ÷ 10 = 40 m.', { c:{ max:60, step:0.1 } }),
  q('Lower kick', 'Same speed at <b>30°</b>. Range (m)?', 'metres', 34.6, '400 × sin 60° ÷ 10 ≈ 34.6 m.', { c:{ max:60, step:0.1 }, tol:0.1 }),
  q('Peak height', 'How high does the 45° kick rise (m)?', 'metres', 10, '400 × 0.5 ÷ 20 = 10 m.', { c:{ max:60, step:0.1 } }) ], [N(60, 0.1)]);
G('altitude', 'w-sport', '🏔️', 'Altitude Advantage', 'Air Pressure, Oxygen & Training Windows', 'H', S({
  learned:'At 2,500 m, air pressure is about <b>74%</b> of sea level, so each breath carries about a quarter less oxygen. Over 3–4 weeks the body makes more red blood cells; back at sea level that extra oxygen capacity lasts a couple of weeks.',
  formula:'O₂ pressure = 21% × air pressure      % less = 100 − %', uses:[['Elite sport','Runners and cyclists train at altitude before big races.'],['Mountaineering & aviation','Climbers acclimatise; aircraft cabins are pressurised.']],
  careers:'Sports physiologist, coach, aviation doctor.', trick:'Thin air trains thick blood.', hint:'Oxygen is 21% of the air. Multiply by the pressure.' }), [
  q('Thin air', 'At 2,500 m pressure is <b>74%</b> of sea level. How much less oxygen per breath (%)?', '%', 26, '100 − 74 = 26% less.', { c:{ max:101, step:0.1 } }),
  q('Oxygen pressure', 'Sea-level air is <b>101 kPa</b> and 21% oxygen. What is the oxygen pressure at 2,500 m (kPa)?', 'kPa', 0.21 * 101 * 0.74, '0.21 × 101 × 0.74 ≈ 15.7 kPa (21.2 at sea level).', { c:{ max:101, step:0.1 }, tol:0.1 }),
  q('Race window', 'Adapt for <b>21 days</b>; the benefit lasts about <b>14 days</b> after returning. What is the latest race day, counted from arrival at camp?', 'day', 35, '21 + 14 = day 35.', { c:{ max:101, step:1 } }) ], [N(101, 0.1)]);
G('sprint', 'w-sport', '🏃', 'Sprint Science', 'Acceleration, Force & Reaction Time', 'M', S({
  learned:'A sprint has three parts: reacting to the gun, accelerating (limited by friction with the track: F = ma), and holding top speed. A slower reaction costs distance at full speed.',
  formula:'a = Δv ÷ t      F = m × a      distance lost = v × time lost      average speed = d ÷ t', uses:[['Athletics','Starting blocks have sensors timing reactions to the millisecond.'],['Team sports','Acceleration matters more than top speed in football.']],
  careers:'Sprint coach, sports scientist, physiotherapist.', trick:'React, drive, fly — three races in one.', hint:'a = change in speed ÷ time. F = ma.' }), [
  q('Drive phase', 'A sprinter reaches <b>10 m/s</b> in <b>2 s</b>. Acceleration (m/s²)?', 'm/s²', 5, '10 ÷ 2 = 5 m/s².', { c:{ max:500, step:0.01 } }),
  q('Push on the track', 'The sprinter is <b>70 kg</b>. Friction force needed (N)?', 'newtons', 350, '70 × 5 = 350 N.', { c:{ max:500, step:0.01 } }),
  q('Slow reaction', 'Reacting <b>0.1 s</b> late at <b>10 m/s</b> top speed costs how many metres?', 'metres', 1, '10 × 0.1 = 1 m.', { c:{ max:500, step:0.01 } }),
  q('World record', '100 m in <b>9.58 s</b>. Average speed (m/s)?', 'm/s', 100 / 9.58, '100 ÷ 9.58 ≈ 10.44 m/s.', { c:{ max:500, step:0.01 }, tol:0.01 }) ], [N(500, 0.01)]);
G('gymnast', 'w-sport', '🤸', 'Balance & Torque', 'Angular Momentum & Centre of Mass', 'H', S({
  learned:'A spinning gymnast or diver keeps the same <b>angular momentum</b> L = Iω. Tucking in makes the moment of inertia I smaller, so the spin rate ω goes up. Balance means keeping the centre of mass over the base; leaning creates a torque that must be corrected.',
  formula:'I₁ω₁ = I₂ω₂      torque = force × distance', uses:[['Diving & skating','Tucks and arm positions control spin speed.'],['Robotics & satellites','Reaction wheels turn spacecraft the same way.']],
  careers:'Gymnastics coach, biomechanist, robotics engineer.', trick:'Tuck in, spin up.', hint:'I₁ω₁ = I₂ω₂. Torque = weight × lean distance.' }), [
  q('Tuck', 'A diver halves her moment of inertia. In the same fall, 2 somersaults become how many?', 'somersaults', 4, 'Half the inertia → double the spin → 4.', { c:{ max:100, step:0.5 } }),
  q('Spin up', 'A skater goes from I = <b>12</b> to <b>4 kg·m²</b>, starting at <b>2 rad/s</b>. New spin (rad/s)?', 'rad/s', 6, '12 × 2 ÷ 4 = 6 rad/s.', { c:{ max:100, step:0.5 } }),
  q('On the beam', 'A <b>50 kg</b> gymnast\'s centre of mass is <b>0.1 m</b> off the beam. Tipping torque (N·m)?', 'N·m', 50, '500 N × 0.1 m = 50 N·m.', { c:{ max:100, step:0.5 } }) ], [N(100, 0.5)]);

/* ---------- WORLD 11 · Weather & Climate ---------- */
const WX = x => Object.assign({ world:'Weather & Climate' }, x);
G('monsoon', 'w-weather', '🌧️', 'The Monsoon Engine', 'Specific Heat & Sea Breezes', 'M', WX({
  learned:'Water needs about five times more energy than soil to warm by 1 °C (4.2 vs 0.8 kJ/kg·°C). So in summer the land heats faster, its air rises, pressure drops, and moist sea air rushes in — the monsoon.',
  formula:'Q = m × c × ΔT      c(water) = 4.2, c(soil) ≈ 0.8 kJ/kg·°C', uses:[['Farming','Monsoon rains water crops for over a billion people.'],['Coasts','The same effect makes daily sea breezes.']],
  careers:'Meteorologist, climate scientist, hydrologist.', trick:'Land heats fast, sea heats slow — the wind follows the heat.', hint:'ΔT = Q ÷ (m × c).' }), [
  q('Heat capacity', 'How many times more energy does water need than soil for the same warming?', 'times', 5.25, '4.2 ÷ 0.8 = 5.25×.', { c:{ max:100, step:0.05 }, tol:0.01 }),
  q('Same sunshine', '<b>42 kJ</b> warms 1 kg of water by 10 °C. How much does it warm 1 kg of dry soil (°C)?', '°C', 52.5, '42 ÷ 0.8 = 52.5 °C.', { c:{ max:100, step:0.05 }, tol:0.01 }),
  pick('Summer wind', 'In summer the land is hotter than the sea. Which way does the surface wind blow?', 0, 'Hot air rises over land; cooler, moist sea air flows in to replace it.') ], [O(['From sea to land', 'From land to sea']), N(100, 0.05)]);
G('cyclone', 'w-weather', '🌀', 'Cyclone Spin', 'Coriolis Effect & Wind Speed', 'H', WX({
  learned:'Air rushing toward low pressure is turned by Earth\'s rotation (the <b>Coriolis effect</b>) — to the right in the northern hemisphere — so storms spin anticlockwise north of the equator and clockwise south of it. A storm becomes a hurricane at about 119 km/h, and weakens over land because its warm-water fuel is cut off.',
  formula:'m/s = km/h ÷ 3.6      hurricane ≥ 119 km/h', uses:[['Storm warnings','Forecasters track spin and speed to order evacuations.'],['Shipping & flights','Routes bend around storms.']],
  careers:'Meteorologist, emergency planner, climate modeller.', trick:'North spins anticlockwise, south spins clockwise.', hint:'Divide km/h by 3.6 for m/s.' }), [
  pick('Northern storm', 'Which way does a cyclone spin in the <b>northern</b> hemisphere?', 1, 'Anticlockwise — winds are deflected right as they spiral inward.'),
  q('Hurricane threshold', 'Convert <b>119 km/h</b> to m/s.', 'm/s', 119 / 3.6, '119 ÷ 3.6 ≈ 33.1 m/s.', { c:{ max:100, step:0.1 }, tol:0.1 }),
  { t:'Landfall', m:'Why do cyclones weaken after reaching land?', ctl:{ o2:{ value:0 } }, ok:p => p.o2 === 1, why:'They are powered by warm ocean water evaporating — land cuts the fuel.' } ], [O(['Clockwise', 'Anticlockwise']), { id:'o2', label:'Your choice', options:['The land is colder', 'Their warm-water fuel is cut off', 'Mountains block the wind'], value:0 }, N(100, 0.1)]);
G('forecast', 'w-weather', '🌦️', 'Forecast Probability', 'Ensembles & Decisions Under Uncertainty', 'M', WX({
  learned:'Forecasters run the same model many times with slightly different starting data. If 7 of 10 runs give rain where you are, the forecast says <b>70%</b>. The right decision depends on costs: expected loss = probability × loss.',
  formula:'P(rain) = runs with rain ÷ total runs      expected loss = P × loss', uses:[['Events & farming','Organisers and farmers decide using probabilities.'],['Aviation','Pilots plan fuel and routes around forecast risk.']],
  careers:'Forecaster, risk analyst, event planner.', trick:'Seventy percent means seven runs in ten — not seven hours of rain.', hint:'Divide rainy runs by total. Compare expected loss with the cost of protection.' }), [
  q('Read the ensemble', '<b>7 of 10</b> model runs show rain. Chance of rain (%)?', '%', 70, '7 ÷ 10 = 70%.', { c:{ max:100 } }),
  q('Bigger ensemble', '<b>5 of 20</b> runs show rain. Chance (%)?', '%', 25, '5 ÷ 20 = 25%.', { c:{ max:100 } }),
  pick('Sports day', 'Rain would waste <b>$1,000</b> of food; a tent costs <b>$200</b>; rain chance is <b>30%</b>. What do you do?', 0, 'Expected loss without a tent = 0.3 × 1,000 = $300 > $200, so rent the tent.') ], [O(['Rent the tent', 'Take the risk']), N(100)]);
G('satellite', 'w-weather', '📡', 'Weather Satellites', 'Geostationary Orbits & Infrared Images', 'H', WX({
  learned:'Geostationary satellites sit about <b>36,000 km</b> up and orbit once every 24 hours, so they hover over one spot. Infrared cameras measure cloud-top temperature: the colder the top, the taller and stronger the storm.',
  formula:'t = d ÷ c (c = 300,000 km/s)      geostationary period = 24 h', uses:[['Storm tracking','Live loops show cyclones growing hour by hour.'],['TV & communications','Dishes point at geostationary satellites.']],
  careers:'Satellite meteorologist, remote-sensing scientist, aerospace engineer.', trick:'Colder cloud tops, taller storms.', hint:'Time = distance ÷ 300,000 km/s.' }), [
  q('Picture delay', 'How long does light take from a satellite <b>36,000 km</b> away (s)?', 'seconds', 0.12, '36,000 ÷ 300,000 = 0.12 s.', { c:{ max:48, step:0.01 }, tol:0.001 }),
  q('Hovering', 'How many hours does a geostationary satellite take for one orbit?', 'hours', 24, '24 h — matching Earth\'s spin.', { c:{ max:48, step:0.01 } }),
  pick('Read the image', 'Cloud A\'s top is −30 °C; cloud B\'s is −70 °C. Which storm is more dangerous?', 1, 'B: colder tops are higher — a taller, stronger storm.') ], [O(['Cloud A (−30 °C)', 'Cloud B (−70 °C)']), N(48, 0.01)]);

/* ---------- WORLD 12 · Transport & Logistics ---------- */
const TR = x => Object.assign({ world:'Transport & Logistics' }, x);
G('route', 'w-transport', '🗺️', 'Shortest Route', 'Time = Distance ÷ Speed & Weighted Graphs', 'M', TR({
  learned:'Navigation apps treat roads as a graph: junctions are nodes and roads are edges weighted by <b>time</b>, not distance. They search for the smallest total time and re-route when traffic changes the weights.',
  formula:'time = distance ÷ speed      minutes = hours × 60', uses:[['Map apps','Billions of routes are solved this way every day.'],['Deliveries','Couriers plan stops to save fuel and time.']],
  careers:'Software engineer, logistics planner, transport analyst.', trick:'The shortest road is not always the fastest trip.', hint:'Minutes = km ÷ km/h × 60.' }), [
  q('Ring road', 'Route A is <b>10 km</b> at <b>50 km/h</b>. Minutes?', 'minutes', 12, '10 ÷ 50 × 60 = 12 min.', { c:{ max:60, step:0.1 } }),
  q('Through town', 'Route B is <b>8 km</b> at <b>25 km/h</b>. Minutes?', 'minutes', 19.2, '8 ÷ 25 × 60 = 19.2 min.', { c:{ max:60, step:0.1 }, tol:0.01 }),
  pick('Choose', 'Which route should the app pick?', 0, 'Route A: longer in distance but 7 minutes faster.') ], [O(['Route A (10 km)', 'Route B (8 km)']), N(60, 0.1)]);
G('traffic', 'w-transport', '🚦', 'Traffic Flow', 'Flow = Density × Speed', 'H', TR({
  learned:'Traffic flow (cars per hour) = density (cars per km) × speed (km/h). A lane tops out near 1,800 cars per hour. If more arrive than can pass, the extra must queue — and above a critical density one brake tap grows into a jam with no accident at all.',
  formula:'flow = density × speed      queue growth = demand − capacity', uses:[['Motorways','Ramp meters and variable speed limits keep flow near the maximum.'],['City planning','Signal timing is designed from flow counts.']],
  careers:'Traffic engineer, urban planner, data scientist.', trick:'Steady and slower can move more cars than fast and bunched.', hint:'Multiply density by speed. Queue = extra cars per hour × hours.' }), [
  q('Lane flow', 'A lane has <b>30 cars per km</b> moving at <b>60 km/h</b>. Flow (cars per hour)?', 'cars/h', 1800, '30 × 60 = 1,800 cars/h.', { c:{ max:3000, step:10 } }),
  q('Too many', 'Demand is <b>2,000 cars/h</b> but capacity is 1,800. How many cars join the queue each hour?', 'cars', 200, '2,000 − 1,800 = 200.', { c:{ max:3000, step:10 } }),
  q('Half an hour later', 'How long is the queue after <b>30 minutes</b> (cars)?', 'cars', 100, '200 × 0.5 = 100 cars.', { c:{ max:3000, step:10 } }) ], [N(3000, 10)]);
G('flightpath', 'w-transport', '✈️', 'Flight Paths', 'Great Circles & Jet-Stream Winds', 'H', TR({
  learned:'On a globe the shortest path between two cities is a <b>great circle</b>, which looks curved on a flat map. Jets also ride the jet stream: ground speed = airspeed ± wind, so the same route takes hours longer against the wind.',
  formula:'ground speed = airspeed ± wind      time = distance ÷ ground speed', uses:[['Airlines','Flight plans are re-optimised daily for winds to save fuel.'],['Shipping','Ships follow great circles too.']],
  careers:'Pilot, flight dispatcher, aerospace engineer.', trick:'On a globe, the straight line looks curved.', hint:'Add a tailwind, subtract a headwind, then divide distance by speed.' }), [
  q('Free distance', 'A <b>200 km/h</b> tailwind over a <b>10-hour</b> flight gives how many km for free?', 'km', 2000, '200 × 10 = 2,000 km.', { c:{ max:3000, step:0.1 } }),
  q('Eastbound', '<b>11,000 km</b> at airspeed <b>900 km/h</b> with a <b>200 km/h tailwind</b>. Hours?', 'hours', 10, '11,000 ÷ 1,100 = 10 h.', { c:{ max:3000, step:0.1 } }),
  q('Westbound', 'The same trip into a <b>200 km/h headwind</b>. Hours?', 'hours', 11000 / 700, '11,000 ÷ 700 ≈ 15.7 h.', { c:{ max:3000, step:0.1 }, tol:0.1 }),
  pick('On the globe', 'The shortest route between two cities on a sphere is…', 0, 'A great circle — which is why New York–Delhi flies over the Arctic.') ], [O(['A great circle', 'A line of constant latitude', 'A straight line on the flat map']), N(3000, 0.1)]);
G('crane', 'w-transport', '🏗️', 'Port Cranes & Containers', 'Torque, Counterweights & Centre of Mass', 'X', TR({
  learned:'A crane holding a load far out on its boom feels a huge <b>torque</b> = force × distance, which a counterweight must balance. Ships are loaded heavy-low and light-high so the centre of mass stays low, with the next port\'s containers on top.',
  formula:'torque = m × g × d      balance: m₁d₁ = m₂d₂', uses:[['Ports','Cranes move 40-tonne boxes every two minutes.'],['Construction','Tower cranes use the same counterweights.']],
  careers:'Crane operator, naval architect, port logistics manager.', trick:'Heavy low, light high, next port on top.', hint:'Torque = mass × 10 × distance. Balance torques for the counterweight.' }), [
  q('Boom torque', 'A <b>40-tonne</b> container hangs <b>30 m</b> out. Torque in <b>MN·m</b>? (g = 10)', 'MN·m', 12, '40,000 × 10 × 30 = 12,000,000 N·m = 12 MN·m.', { c:{ max:200, step:0.5 } }),
  q('Counterweight', 'The counterweight sits <b>10 m</b> behind the pivot. How many tonnes balance it?', 'tonnes', 120, '40 × 30 ÷ 10 = 120 t.', { c:{ max:200, step:0.5 } }),
  pick('Load the ship', 'Where do the heaviest containers go?', 0, 'At the bottom — a low centre of mass keeps the ship upright.') ], [O(['At the bottom', 'On top', 'All on one side']), N(200, 0.5)]);
})();

/* ---------- Motion layer for this file's world pictures (drawing only; nothing here touches rounds or answers) ----------
   Each picture in scenes-games.js is kept, and a little science motion is drawn over it, timed by the shared ANIM_NOW() clock
   (which stays 0 for students who ask for reduced motion, so every picture below is complete when frozen). */
(() => {
  const GS = window.GAME_SCENES; if (!GS) return;
  const now = () => ANIM_NOW(), TAU = Math.PI * 2;
  const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
  const seg = (c, x1, y1, x2, y2, col, w) => { c.strokeStyle = col; c.lineWidth = w || 2; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
  const fr = x => x - Math.floor(x);
  const rnd = i => fr(Math.sin(i * 127.1) * 43758.5453);
  const along = (pts, u) => { let L = 0; const ls = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); ls.push(l); L += l; }
    let d = fr(u) * L; for (let i = 1; i < pts.length; i++) { if (d <= ls[i - 1]) { const k = ls[i - 1] ? d / ls[i - 1] : 0; return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k]; } d -= ls[i - 1]; } return pts[pts.length - 1]; };
  const wrap = (id, extra) => { const base = GS[id]; if (!base) return; GS[id] = (c, t, f, ri) => { base(c, t, f, ri); c.save(); extra(c, now(), f, ri); c.restore(); }; };

  // Chase the Sun: packets of sunlight travel down every ray from the Sun to the panel; the Sun's corona turns slowly
  wrap('solarangle', (c, t) => {
    for (let i = 0; i < 5; i++) { const x1 = 120 + i * 14, y1 = 80 + i * 6, x2 = 250 + i * 34, y2 = 170 + i * 8;
      for (let k = 0; k < 3; k++) { const u = fr(t * 0.45 + i * 0.21 + k / 3); dot(c, x1 + (x2 - x1) * u, y1 + (y2 - y1) * u, 3, '#fff3b0'); } }
    for (let k = 0; k < 10; k++) { const a = k * TAU / 10 + t * 0.25; seg(c, 90 + Math.cos(a) * 40, 60 + Math.sin(a) * 40, 90 + Math.cos(a) * 50, 60 + Math.sin(a) * 50, 'rgba(255,209,102,.75)', 3); }
  });

  // Balance the Grid: energy flows from the supply pan, along the beam, to the demand pan (the beam keeps the tilt the base picture gives it)
  wrap('gridbalance', (c, t, f) => {
    c.translate(250, 110); c.rotate((f - 0.5) * 0.5);
    const path = [[-170, 56], [-170, 0], [170, 0], [170, 56]];
    for (let k = 0; k < 9; k++) { const p = along(path, t * 0.16 + k / 9); dot(c, p[0], p[1], 4, '#ffd166'); }
  });

  // Solar farm: sunlight reaches the panels and electricity runs along a line to the homes
  wrap('solarfarm', (c, t) => {
    [[120, 92], [190, 104], [250, 125]].forEach((p, i) => { seg(c, 440, 46, p[0], p[1], 'rgba(255,209,102,.18)', 2);
      for (let k = 0; k < 3; k++) { const u = fr(t * 0.4 + k / 3 + i * 0.13); dot(c, 440 + (p[0] - 440) * u, 46 + (p[1] - 46) * u, 2.8, '#fff3b0'); } });
    seg(c, 230, 230, 470, 230, 'rgba(255,255,255,.28)', 3);
    for (let k = 0; k < 7; k++) { const u = fr(t * 0.22 + k / 7); dot(c, 230 + 240 * u, 230, 3.2, '#3ddc97'); }
  });

  // Battery Detective: charge flows out through a cable from the battery to the phone
  wrap('battery', (c, t) => {
    const path = [[382, 135], [404, 135], [404, 206], [440, 206], [440, 172]];
    c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 4; c.lineJoin = 'round'; c.beginPath(); path.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
    for (let k = 0; k < 6; k++) { const p = along(path, t * 0.3 + k / 6); dot(c, p[0], p[1], 3.2, '#ffd166'); }
  });

  // Camera Maths: light arrives from the scene; only rays inside the aperture opening get through, the rest stop at the blades
  wrap('camera', (c, t, f) => {
    const r = (14 + f * 70) * 0.9;
    for (let k = -5; k <= 5; k++) { const off = k * 16, y = 135 + off, pass = Math.abs(off) < r, xEnd = pass ? 170 : 170 - Math.sqrt(Math.max(0, 100 * 100 - off * off));
      for (let j = 0; j < 2; j++) { const x = fr(t * 0.5 + rnd(k + 20) + j / 2) * 175; if (x > xEnd) continue; dot(c, x, y, 2.6, pass ? '#fff6c7' : 'rgba(255,246,199,.55)'); } }
  });

  // Fertiliser Lab: granules pour from the bag into each nutrient bar (more granules for the bigger percentages)
  wrap('npk', (c, t) => {
    [[0.10, '#3ddc97'], [0.26, '#ffd166'], [0.26, '#ff6b9a']].forEach((m, i) => { const n = Math.round(m[0] * 20), bx = 293 + i * 70, top = 220 - 180 * m[0] * 2.6;
      for (let k = 0; k < n; k++) { const u = fr(t * 0.3 + k / n + i * 0.17), x = 214 + (bx - 214) * u, y = 150 + (top + 18 - 150) * u - Math.sin(u * Math.PI) * 50; dot(c, x, y, 3, m[1]); } });
  });

  // Altitude Advantage: air molecules drift on the wind; the runner jogs on the spot
  const altBase = GS.altitude;
  if (altBase) GS.altitude = (c, t0, f, ri) => { const t = now(), FILL = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fill(); };
    FILL([[0, 250], [150, 120], [230, 160], [340, 30], [500, 250]], '#6b7fa8'); FILL([[320, 56], [340, 30], [362, 60], [346, 54], [336, 64]], '#fff');
    const u = f, x = 40 + u * 290, y = 232 - u * 190 - Math.abs(Math.sin(t * 5)) * 3;
    c.font = '30px system-ui,"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText('🏃', x, y); c.textBaseline = 'alphabetic';
    c.fillStyle = 'rgba(255,255,255,.14)'; U.rr(c, 430, 30, 30, 200, 15); c.fill(); c.fillStyle = '#4cc9f0'; U.rr(c, 430, 230 - 200 * (1 - u * 0.45), 30, 200 * (1 - u * 0.45), 15); c.fill();
    U.text(c, 'O₂', 445, 252, { size:14, color:'#fff', align:'center' });
    for (let i = 0; i < 26; i++) { const mx = fr(rnd(i) + t * (0.02 + 0.015 * rnd(i + 60))) * 410, my = 20 + rnd(i + 30) * 220 + Math.sin(t * 1.3 + i) * 4; dot(c, mx, my, 2.2, 'rgba(255,255,255,' + (0.15 + 0.6 * rnd(i + 30)) + ')'); } };

  // Forecast Probability: rain falls in the rainy runs, the sun's rays turn in the dry ones (same split the picture already shows)
  wrap('forecast', (c, t, f) => {
    const n = Math.round(f * 10);
    for (let i = 0; i < 10; i++) { const x = 30 + (i % 5) * 92, y = 30 + Math.floor(i / 5) * 100;
      if (i < n) for (let k = 0; k < 3; k++) { const u = fr(t * 0.9 + k * 0.37 + i * 0.11), yy = y + 60 + u * 18; seg(c, x + 27 + k * 12, yy, x + 25 + k * 12, yy + 5, 'rgba(120,200,255,' + (0.9 - 0.6 * u) + ')', 2); }
      else for (let k = 0; k < 8; k++) { const a = k * TAU / 8 + t * 0.4; seg(c, x + 39 + Math.cos(a) * 23, y + 44 + Math.sin(a) * 23, x + 39 + Math.cos(a) * 30, y + 44 + Math.sin(a) * 30, 'rgba(255,209,102,.7)', 2); } }
  });
})();
