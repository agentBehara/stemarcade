/* ================= MIDDLE SCHOOL · Earth & Space, Science Skills, state-board topics (S40–S57) =================
   One game per topic, four rounds each (slider answer or four-way choice).
   S40–S52 and S53–S54 are in the Real World room; S55–S56 join "Matter" (Chemistry room); S57 joins "Life Science" (Biology room). */
(() => {
  const K = window.MSK, K2 = window.MSK2; if (!K || !K2) return;
  const { LANGS, game, fmt, big, rd, note, GRN, SOFT } = K, { CONTROLS, ch } = K2;
  /* ---- animated icon row for the slider rounds (same layout as MSK2.num; only the icons move) ---- */
  const now = () => ANIM_NOW();
  // how each round's icons move: the Moon goes through its phases, Earth spins, rain falls, a tsunami wave travels…
  const MODE = { '🌑':'moon', '👩‍🚀':'hop', '🌐':'spin', '🌍':'spin', '🌀':'cyclone', '🌊':'wave', '🌱':'grow', '🌳':'grow', '🏠':'rain', '🚰':'drip',
    '☀️':'glow', '💡':'glow', '🔥':'glow', '🚜':'drive' };
  const SEED = Array.from({ length: 24 }, (_, i) => ((i * 7919) % 97) / 97);
  const moon = (ctx, x, y, R, p) => { // p: 0 new → 0.5 full → 1 new (waxing lit on the right, as seen from the northern hemisphere)
    ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#2b3245'; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill();
    if (p >= 0.5) ctx.scale(-1, 1); const k = Math.cos(2 * Math.PI * p);
    ctx.fillStyle = '#f3e6b0'; ctx.beginPath(); ctx.arc(0, 0, R, -Math.PI / 2, Math.PI / 2); ctx.ellipse(0, 0, Math.max(0.01, Math.abs(k) * R), R, 0, Math.PI / 2, -Math.PI / 2, k > 0); ctx.fill();
    ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.stroke(); ctx.restore(); };
  const arow = (ctx, icon, n, y) => { const m = MODE[icon] || 'bob', tt = now(), x0 = 480 - n * 26;
    for (let i = 0; i < n; i++) { const cx = x0 + i * 52 + 17, cy = y - 10, ph = i / n;
      if (m === 'moon') { moon(ctx, cx, cy, 16, (ph + tt / 6) % 1); continue; }
      let dx = 0, dy = 0, rot = 0, sc = 1, al = 1;
      if (m === 'bob') dy = -4 * Math.sin(2 * Math.PI * (tt / 2.5 - ph));
      if (m === 'hop') { const f = ((tt / 2 + ph) % 1); dy = -60 * f * (1 - f); }        // slow, high hops: low gravity
      const spinDot = side => { if (m !== 'spin') return; const a = 2 * Math.PI * (tt / 6 + ph), front = Math.sin(a) > 0; if (front !== side) return; // a place on the equator crosses the front from west to east
        ctx.save(); ctx.globalAlpha = front ? 0.95 : 0.3; ctx.fillStyle = '#e3772c'; ctx.beginPath(); ctx.arc(cx - 21 * Math.cos(a), cy + 7 * Math.sin(a), 3.5, 0, 7); ctx.fill(); ctx.restore(); };
      spinDot(false);
      if (m === 'cyclone') rot = -2 * Math.PI * tt / 4;        // northern-hemisphere cyclones turn anticlockwise
      if (m === 'wave') { const sx = (x0 + i * 52 - 2 * Math.PI * 60 * tt / 3); dy = -8 * Math.sin(sx / 60); }
      if (m === 'grow') { sc = 1 + 0.08 * Math.sin(2 * Math.PI * (tt / 3 - ph)); rot = 0.06 * Math.sin(2 * Math.PI * (tt / 3 - ph)); }
      if (m === 'glow') { const k = 0.5 - 0.5 * Math.cos(2 * Math.PI * (tt / 2 - ph)); ctx.save(); ctx.globalAlpha = 0.25 * k; ctx.fillStyle = '#ffd54a'; ctx.beginPath(); ctx.arc(cx, cy, 20 + 6 * k, 0, 7); ctx.fill(); ctx.restore(); }
      if (m === 'drive') dx = ((tt * 30) % 52 + 52) % 52;
      if (m === 'rain' || m === 'drip') for (let j = 0; j < 2; j++) { const f = (tt / 1.2 + SEED[(i * 2 + j) % 24]) % 1, ddx = j ? 8 : -8;
        const yy = m === 'rain' ? cy - 54 + f * 38 : cy + 18 + f * 34; ctx.save(); ctx.globalAlpha = 0.8 * Math.sin(Math.PI * f); ctx.strokeStyle = '#3a6fd8'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(cx + ddx, yy); ctx.lineTo(cx + ddx, yy + 8); ctx.stroke(); ctx.restore(); }
      if (m === 'drive') { if (i > 0) continue; ctx.save(); ctx.beginPath(); ctx.rect(x0 - 6, cy - 30, n * 52 + 6, 60); ctx.clip();
        for (let j = -1; j < n; j++) U.text(ctx, icon, x0 + j * 52 + dx, y, { size: 30 }); ctx.restore(); continue; }
      ctx.save(); ctx.globalAlpha = al; ctx.translate(cx + dx, cy + dy); ctx.rotate(rot); ctx.scale(sc, sc); U.text(ctx, icon, 0, 10, { size: 30, align: 'center' }); ctx.restore(); spinDot(true); } };
  // numeric round: same as MSK2.num, with the icon row in motion
  const num = (t, m, ans, c, why, icon, line) => rd(t, m, ans, c, why, (ctx, v, r) => { big(ctx, fmt(v), K2.T(r.ctl.v.label), 200); if (icon) arow(ctx, icon, 8, 320); if (line) { const x = line(v); note(ctx, x[0], 420, SOFT); } });
  const NEW = [
    [{ id:'ms-earth', sub:'real', name:'Middle School · Earth & Space', icon:'🌍', note:'Grades 6–8 · Sun, Moon and planets · Rocks · Water cycle · Weather · Climate · Resources · Hazards' },
     { es:'Secundaria básica · Tierra y espacio', hi:'माध्यमिक कक्षाएँ · पृथ्वी और अंतरिक्ष', te:'మాధ్యమిక తరగతులు · భూమి, అంతరిక్షం', ta:'நடுநிலை வகுப்புகள் · புவியும் விண்வெளியும்', kn:'ಮಾಧ್ಯಮಿಕ ತರಗತಿಗಳು · ಭೂಮಿ ಮತ್ತು ಬಾಹ್ಯಾಕಾಶ' }],
    [{ id:'ms-skill', sub:'real', name:'Middle School · Science Skills', icon:'🧪', note:'Grades 6–8 · Fair tests · Variables · Engineering design' },
     { es:'Secundaria básica · Destrezas científicas', hi:'माध्यमिक कक्षाएँ · विज्ञान कौशल', te:'మాధ్యమిక తరగతులు · విజ్ఞాన నైపుణ్యాలు', ta:'நடுநிலை வகுப்புகள் · அறிவியல் திறன்கள்', kn:'ಮಾಧ್ಯಮಿಕ ತರಗತಿಗಳು · ವಿಜ್ಞಾನ ಕೌಶಲಗಳು' }] ];
  NEW.forEach(([C, CTR]) => { if (CATS.some(x => x.id === C.id)) return; CATS.push(C); if (window.CATS_EN) CATS_EN[C.id] = C;
    LANGS.forEach(l => { const L = window.I18N && I18N[l]; if (!L) return; L.ui = L.ui || {}; L.ui.cats = L.ui.cats || {}; if (!L.ui.cats[C.id]) L.ui.cats[C.id] = [CTR[l], C.note]; }); });
  const mk = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, 'Middle School Science · Grades 6–8');
  const E = mk('ms-earth'), P = mk('ms-skill'), M = mk('ms-matter'), L = mk('ms-life');
  const w = s => () => [s, false];

  E('S40', 'msseason', '🌗', 'Moon Watch', 'Earth, Moon & Sun: Seasons, Phases, Eclipses',
    'Earth spins once a day and goes round the Sun once a year. Its <b>tilted axis</b> gives us the seasons. The Moon goes round Earth about once a month, and we see different <b>phases</b> as different amounts of its sunlit half face us. An <b>eclipse</b> happens when the Sun, Earth and Moon line up.',
    'tilt of the axis → seasons      new moon → full moon → new moon ≈ 30 days      Sun, Earth and Moon in a line → eclipse',
    'Think about where the Sun, Earth and Moon are, and which side of the Moon is lit.',
    'Draw the shape of the Moon each night for two weeks.',
    [ ch('Why seasons?', 'What causes the <b>seasons</b> on Earth?', ['Earth is closer to the Sun in summer', 'The Moon blocking sunlight', 'Clouds covering the Sun', 'The tilt of Earth\'s axis'], 4, 'Earth\'s axis is tilted, so each half of the planet gets more direct sunlight for part of the year.'),
      ch('Dark Moon', 'Which phase do we see when the Moon is <b>between Earth and the Sun</b>?', ['Full moon', 'First quarter', 'New moon', 'Last quarter'], 3, 'The sunlit side faces away from us, so we see almost nothing: a new moon.'),
      num('Half a cycle', 'The Moon takes about <b>30 days</b> to go from one full moon to the next. A full moon is seen on day <b>4</b> of a month. About which <b>day</b> is the next new moon?', 19, [0, 30, 1, 'day of the month'], 'A new moon comes half a cycle after a full moon. 30 ÷ 2 = 15, and 4 + 15 = 19.', '🌑', w('4 + 30 ÷ 2')),
      ch('Lunar eclipse', 'In a <b>lunar eclipse</b>, what blocks sunlight from reaching the Moon?', ['Earth', 'The Sun', 'Clouds', 'Another planet'], 1, 'Earth comes between the Sun and the Moon, and Earth\'s shadow falls on the Moon.') ]);

  E('S41', 'mssolar', '🪐', 'Planet Scale', 'The Solar System, Gravity & Scale',
    'The Sun\'s <b>gravity</b> holds eight planets in orbit. Gravity is stronger for bigger masses and weaker with distance, so your weight changes from world to world while your mass stays the same. The solar system is so large that we need <b>scale models</b> to picture it.',
    'gravity holds orbits      weight on the Moon ≈ weight on Earth ÷ 6      model distance = real distance × scale',
    'Mass does not change from place to place. Weight depends on the gravity of the place.',
    'Make a scale model of the solar system along a corridor or a playground.',
    [ ch('What holds them?', 'What keeps the planets in <b>orbit</b> round the Sun?', ['Magnetism', 'Wind in space', 'The planets\' own light', 'The Sun\'s gravity'], 4, 'The Sun\'s gravity pulls on every planet and keeps it moving in its orbit.'),
      num('Weight on the Moon', 'Gravity on the Moon is about <b>one-sixth</b> of Earth\'s. An astronaut weighs <b>600 N</b> on Earth. What is the astronaut\'s <b>weight on the Moon</b>?', 100, [0, 600, 50, 'weight (N)'], '600 ÷ 6 = 100 N. The astronaut\'s mass stays the same.', '👩‍🚀', w('600 ÷ 6')),
      ch('Biggest planet', 'Which is the <b>largest</b> planet in the solar system?', ['Earth', 'Mars', 'Jupiter', 'Mercury'], 3, 'Jupiter is the largest planet. More than a thousand Earths would fit inside it.'),
      num('Scale model', 'In a model, the distance from the Sun to Earth is shown as <b>1 m</b>. Jupiter is about <b>5 times</b> as far from the Sun as Earth is. How far from the model Sun should <b>Jupiter</b> be?', 5, [0, 10, 0.5, 'distance (m)'], '5 × 1 = 5 m.', '📏', w('5 × 1')) ]);

  E('S42', 'mscalendar', '📅', 'Leap Year Keeper', 'Calendars & Keeping Time by the Sky',
    'A <b>day</b> is one spin of Earth, a <b>month</b> follows the Moon, and a <b>year</b> is one trip round the Sun, about 365.25 days. The extra quarter days add up to one <b>leap day</b> every four years. Because Earth spins, different places have different times: <b>time zones</b>.',
    '1 year ≈ 365.25 days      4 × 0.25 = 1 leap day      360° ÷ 24 hours = 15° per hour',
    'Earth turns towards the east, so places to the east see the Sun first.',
    'Find the time right now in a city on the other side of the world.',
    [ ch('One day', 'One <b>day</b> is the time Earth takes to do what?', ['Spin once on its axis', 'Go once round the Sun', 'Go once round the Moon', 'Tilt over'], 1, 'Earth spins once on its axis in about 24 hours. Going once round the Sun takes a year.'),
      num('Leap day', 'Earth takes about <b>365.25</b> days to go round the Sun, but a calendar year has <b>365</b> days. How many <b>extra days</b> build up in <b>4</b> years?', 1, [0, 4, 0.25, 'days'], '0.25 × 4 = 1 day. It is added as 29 February in a leap year.', '📅', w('0.25 × 4')),
      num('Time zones', 'Earth turns <b>360°</b> in <b>24</b> hours. Through how many <b>degrees</b> does it turn in one hour?', 15, [0, 30, 1, 'degrees per hour'], '360 ÷ 24 = 15° per hour. That is why time zones are about 15° wide.', '🌐', w('360 ÷ 24')),
      ch('East and west', 'It is noon in your city. What is the time in a city far to the <b>east</b>?', ['Earlier in the day', 'The same time', 'Later in the day', 'The day before'], 3, 'Earth turns towards the east, so places to the east saw the Sun earlier and their clocks are ahead.') ]);

  E('S43', 'msquake', '🌋', 'Quake Alert', 'Earth\'s Layers, Plates, Earthquakes & Volcanoes',
    'Earth has a thin <b>crust</b>, a thick <b>mantle</b>, and an <b>outer core</b> and <b>inner core</b> of metal. The crust is broken into <b>plates</b> that move slowly. Where plates meet, the ground can slip suddenly (earthquakes) and molten rock can rise (volcanoes).',
    'crust → mantle → outer core → inner core      earthquakes and volcanoes are found along plate boundaries      time = distance ÷ speed',
    'Most of the action is at the edges of the plates. For warning time, divide distance by speed.',
    'Find your country on a map of the plates and see how near the nearest plate boundary is.',
    [ ch('Deep inside', 'Which is the <b>innermost</b> layer of the Earth?', ['Crust', 'Mantle', 'Outer core', 'Inner core'], 4, 'From outside to inside: crust, mantle, outer core, inner core.'),
      ch('Where they strike', 'Where do <b>most earthquakes</b> happen?', ['In the middle of plates', 'Along plate boundaries', 'Only under oceans', 'Only near the poles'], 2, 'Plates push, pull and slide past each other at their boundaries, so most earthquakes happen there.'),
      num('Tsunami warning', 'A tsunami crosses the ocean at <b>700 km/h</b>. A coast is <b>2100 km</b> from the earthquake. How many <b>hours</b> of warning does the coast have?', 3, [0, 10, 0.5, 'hours'], '2100 ÷ 700 = 3 hours.', '🌊', w('2100 ÷ 700')),
      ch('Earthquake drill', 'What should you do if an earthquake starts while you are in class?', ['Run to the stairs', 'Stand next to the windows', 'Drop, take cover under a desk and hold on', 'Use the lift'], 3, 'Drop, cover and hold on protects you from falling objects. Stairs, windows and lifts are dangerous during shaking.') ]);

  E('S44', 'msrock', '🪨', 'Rock Sorter', 'Rocks, the Rock Cycle & Soil',
    '<b>Igneous</b> rock forms when molten rock cools. <b>Sedimentary</b> rock forms from layers of sediment pressed together. <b>Metamorphic</b> rock forms when heat and pressure change other rock. Over millions of years rocks change from one kind to another in the <b>rock cycle</b>, and weathered rock mixed with humus becomes <b>soil</b>.',
    'cooling → igneous      layers pressed → sedimentary      heat and pressure → metamorphic      water (%) = water ÷ wet mass × 100',
    'Ask how the rock formed: by cooling, by layers settling, or by heat and pressure.',
    'Collect three different stones and try to decide how each one formed.',
    [ ch('From fire', 'What kind of rock forms when molten magma or lava <b>cools</b>?', ['Sedimentary', 'Metamorphic', 'Igneous', 'Fossil'], 3, 'Igneous rock, such as granite and basalt, forms when molten rock cools and hardens.'),
      ch('Changed rock', 'Limestone is changed by heat and pressure into <b>marble</b>. What kind of rock is marble?', ['Metamorphic', 'Igneous', 'Sedimentary', 'A mineral ore'], 1, 'Rock changed by heat and pressure is metamorphic rock.'),
      ch('Holding water', 'Which holds the <b>most water</b>?', ['Sandy soil', 'Clay soil', 'Gravel', 'Pebbles'], 2, 'Clay has very fine particles with tiny spaces that hold water. Water drains quickly through sand and gravel.'),
      num('Soil moisture', 'A soil sample has a mass of <b>200 g</b>. After drying it has a mass of <b>150 g</b>. What <b>percentage</b> of the wet soil was water?', 25, [0, 100, 5, 'water (%)'], '200 − 150 = 50 g of water. 50 ÷ 200 = 0.25 = 25%.', '🌱', w('(200 − 150) ÷ 200')) ]);

  E('S45', 'msfossil', '🦴', 'Layer Reader', 'Earth\'s History from Rock Layers & Fossils',
    'Sediment settles in layers, so in undisturbed rock the <b>oldest layer is at the bottom</b>. <b>Fossils</b> in the layers are the preserved remains or traces of living things, and they show how life and the land have changed. Coal and oil formed from living things buried long ago.',
    'deeper layer = older      time = thickness ÷ rate of build-up      ancient buried plants → coal',
    'Read rock layers like the pages of a book, starting from the bottom.',
    'Look at a road cutting or a cliff photo and count the layers you can see.',
    [ ch('Which is oldest?', 'In rock layers that have not been disturbed, where is the <b>oldest</b> layer?', ['At the top', 'In the middle', 'At the bottom', 'It cannot be known'], 3, 'Each new layer settles on top of the older ones, so the oldest layer is at the bottom.'),
      ch('What is a fossil?', 'What is a <b>fossil</b>?', ['Any old rock', 'The preserved remains or traces of a living thing from long ago', 'A kind of metal', 'A young plant'], 2, 'Fossils are remains or traces, such as bones, shells or footprints, preserved in rock.'),
      num('Slow layers', 'Sediment builds up at <b>2 mm</b> a year. How many <b>years</b> does it take to form a layer <b>1000 mm</b> thick?', 500, [0, 1000, 50, 'years'], '1000 ÷ 2 = 500 years.', '⏳', w('1000 ÷ 2')),
      ch('Where coal comes from', 'What did <b>coal</b> mainly form from?', ['Ancient plants buried in swamps', 'Dinosaur bones', 'Volcanic lava', 'Sea salt'], 1, 'Coal formed from plants that were buried in swamps and pressed for millions of years.') ]);

  E('S46', 'mswater', '💧', 'Rain Catcher', 'The Water Cycle',
    'The Sun\'s heat makes water <b>evaporate</b>. Higher up, the vapour cools and <b>condenses</b> into clouds, then falls as rain or snow (<b>precipitation</b>). The water runs into rivers or soaks into the ground and returns to the sea. The same water goes round again and again.',
    'evaporation → condensation → precipitation → collection      volume = area × depth      1 m³ = 1000 litres',
    'Follow one drop: up as vapour, into a cloud, down as rain, and back to the sea.',
    'Put a lid on a bowl of warm water and watch droplets form under the lid.',
    [ ch('Up it goes', 'What is the change called when liquid water at the sea surface turns into <b>water vapour</b>?', ['Condensation', 'Evaporation', 'Precipitation', 'Infiltration'], 2, 'Evaporation changes liquid water into water vapour.'),
      ch('Making clouds', 'How do <b>clouds</b> form?', ['Water vapour cools and condenses into tiny droplets', 'Water vapour heats up and expands', 'Water turns into oxygen', 'Rain falls upwards'], 1, 'Rising air cools, and its water vapour condenses into tiny droplets that we see as clouds.'),
      num('Harvest the rain', 'A roof with an area of <b>100 m²</b> catches rain <b>0.02 m</b> deep. One cubic metre is <b>1000 litres</b>. How many <b>litres</b> of rain can be collected?', 2000, [0, 5000, 100, 'litres'], '100 × 0.02 = 2 m³, and 2 × 1000 = 2000 litres.', '🏠', w('100 × 0.02 × 1000')),
      ch('Into the ground', 'Rain that soaks down into the ground becomes what?', ['Groundwater', 'Water vapour', 'Sea water', 'Ice'], 1, 'Water that soaks into the ground is stored as groundwater, which feeds wells and springs.') ]);

  E('S47', 'msweather', '⛈️', 'Storm Tracker', 'Weather: Air Masses, Fronts, Storms & Forecasting',
    '<b>Weather</b> is the state of the air at one place and time: temperature, pressure, wind, humidity and rain. Where a cold air mass meets a warm one, a <b>front</b> forms and brings clouds and rain. Forecasters track pressure and storms to give warnings.',
    'falling pressure → clouds and rain      rising pressure → settled weather      time to arrive = distance ÷ speed',
    'Low or falling pressure usually brings rain. For a storm\'s arrival, divide distance by speed.',
    'Record the temperature and sky each day for a week and compare with the forecast.',
    [ ch('Right instrument', 'Which instrument measures <b>air pressure</b>?', ['Thermometer', 'Barometer', 'Rain gauge', 'Anemometer'], 2, 'A barometer measures air pressure. An anemometer measures wind speed.'),
      ch('Pressure drops', 'What does <b>falling</b> air pressure usually mean?', ['Clear, settled weather', 'No wind at all', 'A colder Sun', 'Clouds and rain are likely'], 4, 'Falling pressure means air is rising, cooling and forming clouds, so rain is likely.'),
      num('Cyclone clock', 'A cyclone is <b>600 km</b> from the coast and moving towards it at <b>20 km/h</b>. In how many <b>hours</b> will it reach the coast?', 30, [0, 60, 5, 'hours'], '600 ÷ 20 = 30 hours.', '🌀', w('600 ÷ 20')),
      ch('Cold front', 'What happens at a <b>cold front</b>?', ['Cold air pushes under warm air', 'Two oceans meet', 'The Sun sets', 'Warm air sinks under cold air'], 1, 'Cold air is denser, so it pushes under the warm air. The warm air rises, cools and forms clouds and rain.') ]);

  E('S48', 'msclimate', '🌬️', 'Monsoon Map', 'Atmosphere, Climate, Winds & Ocean Currents',
    '<b>Climate</b> is the average weather of a place over many years. The Sun heats land, sea and air unevenly, and this drives <b>winds</b> and <b>ocean currents</b> that carry heat round the planet. Air gets colder as you go higher.',
    'weather = today      climate = average over many years      about 6 °C cooler for every 1000 m higher      wind blows from cooler (high pressure) to warmer (low pressure)',
    'Warm air rises and cooler air moves in to take its place. That moving air is wind.',
    'Compare the yearly rainfall of your town with that of a town in a desert.',
    [ ch('Weather or climate?', 'What is <b>climate</b>?', ['Today\'s temperature', 'A single storm', 'The average weather of a place over many years', 'The forecast for tomorrow'], 3, 'Weather changes from day to day. Climate is the pattern of weather over many years.'),
      ch('Sea breeze', 'By day, land heats up faster than the sea. Which way does the <b>sea breeze</b> blow?', ['From land to sea', 'From sea to land', 'Straight up', 'It does not blow'], 2, 'Warm air rises over the land, and cooler air from the sea moves in to replace it.'),
      num('Up the hill', 'Air cools by about <b>6 °C</b> for every <b>1000 m</b> you climb. A town at sea level is at <b>30 °C</b>. What is the temperature at a hill station <b>2000 m</b> high?', 18, [0, 40, 1, 'temperature (°C)'], '2000 m is 2 × 1000 m, so the air is 2 × 6 = 12 °C cooler. 30 − 12 = 18 °C.', '⛰️', w('30 − 2 × 6')),
      ch('Most of the air', 'Which gas makes up <b>most</b> of the air?', ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'], 2, 'Air is about 78% nitrogen and 21% oxygen, with small amounts of other gases.') ]);

  E('S49', 'msriver', '🏞️', 'River Keeper', 'Fresh Water, River Basins & Water Quality',
    'Only a small part of Earth\'s water is <b>fresh</b>, and much of that is frozen. A <b>river basin</b> is all the land that drains into one river, so what happens upstream affects everyone downstream. Water is settled, filtered and disinfected to make it safe to drink.',
    'fresh water ≈ 3% of all water      settle → filter → disinfect      daily need = people × litres each',
    'Follow the water downhill: everything in the basin ends up in the river.',
    'Find out which river or lake your tap water comes from.',
    [ num('How much is fresh?', 'About <b>97%</b> of the water on Earth is salty. What <b>percentage</b> is fresh water?', 3, [0, 20, 1, 'fresh water (%)'], '100 − 97 = 3%.', '🌍', w('100 − 97')),
      ch('River basin', 'What is a <b>river basin</b>?', ['The mouth of a river', 'A dam', 'A kind of lake', 'All the land that drains into one river'], 4, 'Rain falling anywhere in the basin flows downhill into the same river.'),
      ch('Safe to drink', 'Which step at a water-treatment plant <b>kills germs</b>?', ['Settling', 'Filtering through sand', 'Adding chlorine', 'Pumping'], 3, 'Settling and filtering remove particles. Chlorine disinfects the water by killing germs.'),
      num('Town supply', 'A town has <b>5000</b> people, and each person needs <b>100 litres</b> of water a day. One kilolitre is <b>1000 litres</b>. How many <b>kilolitres</b> does the town need each day?', 500, [0, 1000, 50, 'kilolitres'], '5000 × 100 = 500,000 litres, and 500,000 ÷ 1000 = 500 kilolitres.', '🚰', w('5000 × 100 ÷ 1000')) ]);

  E('S50', 'msresource', '☀️', 'Power Picker', 'Natural Resources & Energy Sources',
    '<b>Renewable</b> resources such as sunlight, wind and flowing water are replaced naturally. <b>Non-renewable</b> resources such as coal, oil and gas took millions of years to form and will run out. Saving energy and recycling make resources last longer.',
    'renewable: solar, wind, hydro      non-renewable: coal, petroleum, natural gas      energy (Wh) = power (W) × time (h)',
    'Ask whether nature can replace it within a human lifetime. For energy, multiply watts by hours.',
    'Read the watts on three appliances at home and work out the energy each uses in an hour.',
    [ ch('Renewable', 'Which of these is a <b>renewable</b> energy source?', ['Coal', 'Petroleum', 'Natural gas', 'Wind'], 4, 'Wind keeps blowing and is never used up. Coal, petroleum and natural gas are fossil fuels.'),
      ch('Why they run out', 'Why are fossil fuels called <b>non-renewable</b>?', ['They take millions of years to form', 'They are found underground', 'They are black', 'They are liquids'], 1, 'We use fossil fuels far faster than nature can make them.'),
      num('Solar panel', 'A solar panel gives <b>300 W</b> of power. How much <b>energy</b> does it give in <b>5 hours</b> of sunshine?', 1500, [0, 3000, 100, 'energy (Wh)'], '300 × 5 = 1500 Wh, which is 1.5 kWh.', '☀️', w('300 × 5')),
      num('Switch to LED', 'A <b>60 W</b> bulb is replaced by a <b>10 W</b> LED lamp that is used for <b>4 hours</b> a day. How much <b>energy is saved</b> each day?', 200, [0, 400, 10, 'energy saved (Wh)'], '(60 − 10) × 4 = 200 Wh a day.', '💡', w('(60 − 10) × 4')) ]);

  E('S51', 'msimpact', '🏭', 'Clean Air Watch', 'Human Impact, Pollution & Climate Change',
    'Burning fuels adds <b>carbon dioxide</b> to the air, which traps heat and warms the planet. Smoke, waste and chemicals pollute air, water and soil. People can reduce the harm by using less fuel, planting trees, and sorting and recycling waste.',
    'burning fuels → carbon dioxide → warming      reduce · reuse · recycle      wet waste → compost',
    'Ask what goes into the air, water or soil, and how it could be reduced.',
    'Sort one day of your home\'s waste into wet, dry and hazardous.',
    [ ch('Warming gas', 'Which gas from burning fuels is the main cause of <b>global warming</b>?', ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Helium'], 3, 'Carbon dioxide traps heat in the atmosphere. Burning coal, oil and gas adds more of it.'),
      ch('Sort the waste', 'Which of these should go into the <b>compost</b> bin?', ['Plastic bottles', 'Glass jars', 'Batteries', 'Vegetable peels'], 4, 'Vegetable peels rot and turn into compost. Plastic and glass are recycled, and batteries are hazardous waste.'),
      num('Tree power', 'One tree takes in about <b>20 kg</b> of carbon dioxide a year. How many <b>trees</b> are needed to take in <b>1000 kg</b> a year?', 50, [0, 100, 5, 'trees'], '1000 ÷ 20 = 50 trees.', '🌳', w('1000 ÷ 20')),
      ch('Trip to school', 'Which way of getting to school causes the <b>least</b> air pollution?', ['Each student in a separate car', 'Leaving the engine running at the gate', 'Walking, cycling or sharing a bus', 'Burning leaves on the way'], 3, 'Walking and cycling burn no fuel, and one bus replaces many cars.') ]);

  E('S52', 'mshazard', '🌀', 'Shelter Planner', 'Natural Hazards',
    'Earthquakes, tsunamis, cyclones, floods and droughts are <b>natural hazards</b>. We cannot stop them, but warnings, maps, strong buildings, shelters and drills can <b>reduce the harm</b> they do. Knowing what to do before, during and after saves lives.',
    'warning → move to safety      flood → higher ground      thunderstorm → indoors      shelters needed = people ÷ capacity, rounded up',
    'Think: where is the danger coming from, and where is the safest place away from it?',
    'Find the safe meeting point for your school\'s emergency drill.',
    [ ch('Sea floor shock', 'Which hazard is caused by a sudden movement of the <b>sea floor</b>?', ['Drought', 'Tsunami', 'Heatwave', 'Fog'], 2, 'An undersea earthquake lifts the water above it and sends out a tsunami.'),
      ch('Flood warning', 'Where should you go when there is a <b>flood warning</b>?', ['The riverbank', 'A basement', 'Under a bridge', 'Higher ground'], 4, 'Flood water collects in low places, so move to higher ground.'),
      num('Enough shelters', 'A cyclone shelter holds <b>400</b> people. A village has <b>1400</b> people. How many <b>shelters</b> does the village need?', 4, [0, 10, 1, 'shelters'], '1400 ÷ 400 = 3.5, so 4 shelters are needed. Only 3 would leave 200 people outside.', '🏚️', v => [v + ' × 400 = ' + v * 400, v * 400 >= 1400]),
      ch('Thunderstorm', 'Where is the safest place during a <b>thunderstorm</b>?', ['Under a tall tree', 'In an open field', 'Inside a building', 'In a swimming pool'], 3, 'Lightning strikes tall objects, open ground and water. A building is the safest place.') ]);

  P('S53', 'msfairtest', '🧪', 'Fair Test Lab', 'Designing a Fair Test',
    'In a <b>fair test</b> you change only <b>one thing</b> (the independent variable), measure what happens (the dependent variable) and keep everything else the same (the controls). Repeating the test and taking the mean makes the result more reliable.',
    'change one thing · measure one thing · keep the rest the same      mean = total ÷ number of trials',
    'Ask three questions: what do I change, what do I measure, and what do I keep the same?',
    'Test which paper towel soaks up the most water, changing only the brand.',
    [ ch('Change one thing', 'You want to find out which <b>soil</b> grows beans best. What should you change in the test?', ['Only the type of soil', 'The soil, the water and the light', 'Nothing at all', 'The kind of seed and the soil'], 1, 'Change only the soil. If water or light also changed, you could not tell which one caused the difference.'),
      ch('Name the variable', 'You change the amount of water and measure the <b>height</b> of the plants. What is the height called?', ['Independent variable', 'Control variable', 'Dependent variable', 'Hypothesis'], 3, 'The dependent variable is what you measure. It depends on what you changed.'),
      num('Take the mean', 'Three trials give plant heights of <b>10 cm, 12 cm and 14 cm</b>. What is the <b>mean</b> height?', 12, [0, 20, 1, 'mean height (cm)'], '(10 + 12 + 14) ÷ 3 = 36 ÷ 3 = 12 cm.', '🌱', w('(10 + 12 + 14) ÷ 3')),
      ch('Do it again', 'Why do scientists <b>repeat</b> an experiment several times?', ['To make the results more reliable', 'To use up the materials', 'To change the answer', 'To make it take longer'], 1, 'One result could be a fluke. Repeated trials that agree give a result you can trust.') ]);

  P('S54', 'msdesign', '🛠️', 'Bridge Challenge', 'Engineering Design Challenge',
    'Engineers solve problems step by step: <b>define</b> the problem and its limits, <b>imagine</b> ideas, <b>build</b> a prototype, <b>test</b> it and <b>improve</b> it. A design must work within limits such as cost, materials and time, and a failed test shows what to fix.',
    'define → imagine → plan → build → test → improve      what is left = budget − fixed costs',
    'Start with what the problem needs and what the limits are. A failure in testing is information.',
    'Build a paper bridge between two books and see how many coins it can hold.',
    [ ch('First step', 'What is the <b>first step</b> in engineering design?', ['Build the final product', 'Sell the product', 'Paint it', 'Define the problem and its limits'], 4, 'You must know exactly what problem you are solving, and its limits, before designing anything.'),
      ch('Prototype', 'What is a <b>prototype</b>?', ['The final product sold in shops', 'A first model made to test an idea', 'A broken machine', 'A written report'], 2, 'A prototype is an early model that is built so that the idea can be tested and improved.'),
      num('Stay in budget', 'Your team has a budget of <b>100</b> for a model bridge. Glue costs <b>20</b>, and sticks cost <b>2</b> each. What is the <b>largest number of sticks</b> you can buy?', 40, [0, 60, 1, 'sticks'], '100 − 20 = 80 is left for sticks, and 80 ÷ 2 = 40 sticks.', '🌉', v => ['20 + 2 × ' + v + ' = ' + (20 + 2 * v), 20 + 2 * v === 100]),
      ch('It broke!', 'Your model bridge breaks during a test. What is the best next step?', ['Give up', 'Hide the result', 'Find where it failed, improve the design and test again', 'Test the same model again without changes'], 3, 'Engineers use failures to learn. Find the weak point, improve it and test again.') ]);

  M('S55', 'msfabric', '🧵', 'Fabric Finder', 'Fibres, Fabrics & Plastics',
    '<b>Natural fibres</b> come from plants (cotton, jute) or animals (wool, silk). <b>Synthetic fibres</b> such as nylon and polyester are made from chemicals: they are strong and dry quickly, but they melt when heated. Plastics are also synthetic, and those that soften on heating can be recycled.',
    'plant fibres: cotton, jute      animal fibres: wool, silk      synthetic: nylon, polyester, acrylic      thermoplastics soften on heating',
    'Ask where the fibre comes from, and what happens to it near heat.',
    'Read the labels on five pieces of clothing and sort them into natural and synthetic.',
    [ ch('From a plant', 'Which fibre comes from a <b>plant</b>?', ['Wool', 'Silk', 'Cotton', 'Nylon'], 3, 'Cotton comes from the cotton plant. Wool and silk come from animals, and nylon is synthetic.'),
      ch('Made in a factory', 'Which of these is a <b>synthetic</b> fibre?', ['Cotton', 'Jute', 'Wool', 'Polyester'], 4, 'Polyester is made from chemicals. Cotton and jute come from plants and wool comes from sheep.'),
      ch('Near the stove', 'Which fabric is <b>safest</b> to wear while cooking near a flame?', ['Cotton', 'Nylon', 'Polyester', 'Acrylic'], 1, 'Synthetic fibres melt and stick to the skin when they catch fire. Cotton does not melt.'),
      ch('Recycling', 'Why can the plastic used in bottles be <b>recycled</b>?', ['It never melts', 'It softens when heated and can be reshaped', 'It dissolves in water', 'It is made of metal'], 2, 'Thermoplastics soften on heating, so they can be melted and moulded into new things.') ]);

  M('S56', 'msflame', '🔥', 'Fire Triangle', 'Fuels: Coal, Petroleum, Combustion & Flame',
    '<b>Combustion</b> is burning: a fuel reacts with oxygen and gives out heat and light. A fire needs three things, <b>fuel, heat and oxygen</b>, and removing any one of them puts it out. A good fuel gives a lot of heat for each gram and burns cleanly.',
    'fire needs fuel + heat + oxygen      remove one → the fire goes out      energy = heat per gram × grams',
    'Think of the fire triangle. Which side does each method of putting out a fire remove?',
    'Find the fire extinguisher nearest to your classroom and read what kind of fire it is for.',
    [ ch('Fire triangle', 'Which three things does a fire <b>need</b>?', ['Fuel, heat and oxygen', 'Fuel, water and nitrogen', 'Heat, water and sand', 'Oxygen, carbon dioxide and ice'], 1, 'Fuel, heat and oxygen make up the fire triangle. Without any one of them, a fire cannot burn.'),
      ch('Put a lid on it', 'Covering a small pan fire with a lid puts it out. What does the lid <b>remove</b>?', ['Fuel', 'Heat', 'Oxygen', 'Smoke'], 3, 'The lid stops fresh air from reaching the fire, so it runs out of oxygen.'),
      num('Heat from fuel', 'A fuel gives <b>50 kJ</b> of heat for each gram burned. How much heat do you get from burning <b>4 g</b>?', 200, [0, 400, 10, 'energy (kJ)'], '50 × 4 = 200 kJ.', '🔥', w('50 × 4')),
      ch('Not water!', 'Why should you <b>never</b> pour water on burning oil or on an electrical fire?', ['Water is too cold', 'Water burns', 'Water is too heavy', 'Water spreads the oil and conducts electricity'], 4, 'Burning oil floats on water and spreads, and water can carry electric current to you.') ]);

  L('S57', 'mscrop', '🌾', 'Crop Planner', 'Crop Production & Food from Farms',
    'Growing a crop takes steps in order: <b>prepare the soil</b>, <b>sow</b> the seeds, add <b>manure or fertiliser</b>, <b>irrigate</b>, protect from weeds and pests, <b>harvest</b>, and <b>store</b> the grain dry. Good methods give a bigger yield from the same land with less water.',
    'ploughing → sowing → irrigation → harvesting → storage      harvest = yield per hectare × hectares',
    'Put the steps in the order a farmer does them through the season.',
    'Grow a few seeds in a pot and record what you do each week.',
    [ ch('In the right order', 'Which is the correct <b>order</b> of steps in farming?', ['Sowing → ploughing → harvesting → irrigation', 'Ploughing → sowing → irrigation → harvesting', 'Harvesting → sowing → ploughing → irrigation', 'Irrigation → harvesting → sowing → ploughing'], 2, 'The soil is ploughed first, then seeds are sown and watered, and the crop is harvested at the end.'),
      ch('Drop by drop', 'Why does <b>drip irrigation</b> save water?', ['Water goes straight to the roots, drop by drop', 'It floods the whole field', 'It works only when it rains', 'It uses sea water'], 1, 'Water is delivered to the roots of each plant, so very little is lost by evaporation or run-off.'),
      num('Harvest size', 'A field gives <b>3 tonnes</b> of grain for each hectare. A farm has <b>4 hectares</b>. How many <b>tonnes</b> will the harvest be?', 12, [0, 20, 1, 'tonnes'], '3 × 4 = 12 tonnes.', '🚜', w('3 × 4')),
      ch('Store it dry', 'Why is grain <b>dried</b> before it is stored?', ['To make it heavier', 'To change its colour', 'To stop moulds and insects from spoiling it', 'To make it sprout'], 3, 'Damp grain grows mould and attracts insects. Dry grain keeps for a long time.') ]);
})();
