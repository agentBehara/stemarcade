// Career Builder: trending career areas mapped to the games that teach their core topics.
// Demand sources: WEF Future of Jobs 2025, US BLS Employment Projections 2024-34, India Decoding Jobs 2026.
// CAREERS[i] = {id, icon, n: name, r: example roles, g: [[topic group, 'game ids']]}; translations in careers-i18n.js (CAREERS_T[lang][id] = [name, roles, [groups]]).
const CAREERS = [
  { id:'ai', icon:'🤖', n:'AI & Data Science', r:'ML engineer · Data scientist · Big-data specialist', g:[
    ['Machine learning & language models', 'hsnn hsllm hsspam hskmeans hsrl'],
    ['Statistics & data', 'datadesk fitcheck anomaly hypothesis msscatter msmean'],
    ['Probability & uncertainty', 'riskev twoway hspoisson hsperm forecast msprob'],
    ['Matrices, functions & optimisation', 'matrix hsdet markov curvematch optimize hsrel']]},
  { id:'dc', icon:'🖥️', n:'Data Centers & Cloud', r:'Data-center facility engineer · Cloud engineer · Power & cooling technician', g:[
    ['Power & electricity', 'powerchain voltwatch hstrafo hsmeter hsfuse ohm kirchhoff joule hslcr'],
    ['Cooling & heat', 'coolrace hscool hshvac hshx hsheat hsboil cooling thermo hsflow stefan'],
    ['Reliability & computing', 'hsaidc parallel ssd hsgates msbinary']]},
  { id:'cyber', icon:'🔐', n:'Cybersecurity & Networks', r:'Information security analyst · Network engineer · Telecom / 5G engineer', g:[
    ['Logic, codes & counting', 'hsgates hsqubit hsnn hsfaceid msbinary hsqr tapgo hsperm hsset'],
    ['Signals & wireless', 'wifi hsvideocall hsrf hsyagi mssignal hsemspec hslight tir audio'],
    ['Risk & network paths', 'riskev markov route anomaly']]},
  { id:'fin', icon:'💹', n:'FinTech & Quant Finance', r:'FinTech engineer · Risk analyst · Quant', g:[
    ['Money maths', 'moneymelt loans bonds orderbook hsatm msmoney mssale csinsure csbankrun cscat'],
    ['Growth, series & logs', 'recursion logrules curvematch diffeq'],
    ['Risk & statistics', 'riskev anomaly hspoisson datadesk']]},
  { id:'chip', icon:'💾', n:'Semiconductors & Chip Design', r:'VLSI design engineer · Verification engineer · Fab process engineer', g:[
    ['From sand to chip', 'sandchip euv hsinfinity hscrystal hsblock'],
    ['Devices & circuits', 'hsgates hscomp hstherm hscap ohm photoelectric'],
    ['Logic & memory', 'ssd hscpu msbinary']]},
  { id:'robot', icon:'🦾', n:'Robotics & Automation', r:'Robotics engineer · Automation engineer · Mechatronics technician', g:[
    ['Motion & forces', 'vectors newton fma friction hsrot hsbelt hsbearing hsdrill hs3dprint hsflywheel crane'],
    ['Motors & sensors', 'fleming hsinduction hsmotor hscapmotor hsmotorpick faraday hscomp hstherm hsrelay hstap hsecu hsloop hspwm hssensor drone lidar'],
    ['Geometry for robot arms', 'hsarm crank matrix hsvector hs3d'],
    ['Control & robot brains', 'hspid mspath hsrl']]},
  { id:'ev', icon:'🚗', n:'Electric Vehicles & Batteries', r:'EV powertrain engineer · Battery engineer · Charging technician', g:[
    ['Batteries & chemistry', 'hscell hsliion battery redox hsrust'],
    ['Motors & power', 'hsmotor hscar hsdrive hsengine hsecu hsevbrake fleming faraday lenz joule powerchain'],
    ['Motion & energy', 'workenergy friction momentum lidar']]},
  { id:'green', icon:'☀️', n:'Renewable Energy & Grid', r:'Wind turbine technician · Solar engineer · Grid engineer · Green-hydrogen engineer', g:[
    ['Solar power', 'solarangle solarfarm hssolarhome photoelectric hsgates'],
    ['Wind & water power', 'windcube hswindmon hshydro hsgen bernoulli hsflow'],
    ['Grid & storage', 'gridbalance csgrid hstrafo hsxfmr hstower faraday hslcr hscell']]},
  { id:'nuke', icon:'⚛️', n:'Nuclear Energy', r:'Reactor operator · Nuclear engineer · Radiation safety officer', g:[
    ['Nuclei & radiation', 'hsnuke hsgauge decay isotope bohr'],
    ['Heat to electricity', 'hsplant hscombined hsfuelcell thermo gaslaw faraday']]},
  { id:'climate', icon:'🌍', n:'Climate & Environment', r:'Environmental engineer · Sustainability (ESG) analyst · Climate scientist', g:[
    ['Climate & carbon', 'carbon msimpact msclimate monsoon hsairtrick hsscatter'],
    ['Water & air chemistry', 'cleanwater hsdesal hssewage phwar hskeq dilution'],
    ['Weather data', 'forecast cyclone satellite datadesk']]},
  { id:'aero', icon:'✈️', n:'Aeronautics, Aviation & Drones', r:'Aerospace engineer · Aircraft maintenance engineer · Drone engineer · Pilot', g:[
    ['How things fly', 'hsaero hsheli hsf1aero bernoulli hsairtrick hsturbo hsflow stokes vectornav flightpath'],
    ['Forces & motion', 'newton projectile hscirc hsbank angmom momentum hscradle'],
    ['Drones & control', 'drone hsquad hsheli battery lidar hs3d hsplane csfailsafe']]},
  { id:'space', icon:'🚀', n:'Space Technology', r:'Satellite engineer · Mission analyst · Rocket propulsion engineer', g:[
    ['Orbits', 'kepler gravity hswell hsgreat hsrelativity orbit hsconic satellite gps'],
    ['Rockets', 'hslaunch rocketeq momentum landing newton'],
    ['Living & talking in space', 'lifesupport hsemspec hscell']]},
  { id:'health', icon:'🩺', n:'Healthcare & Health Tech', r:'Nurse practitioner · Biomedical engineer · Imaging technologist', g:[
    ['Medical devices', 'bp ecg pacemaker mri hsmri eyepower cskidney'],
    ['Physics of the body', 'hsoptix hslens hsflow stokes echo hsnuke'],
    ['Health biology', 'msbody mscell msoutbreak msmicrobe']]},
  { id:'pharma', icon:'💊', n:'Pharma & Biotech', r:'Pharmaceutical chemist · Biotech researcher · Quality analyst', g:[
    ['Organic chemistry', 'organic hsorgrx hspolybio'],
    ['Solutions & reaction rates', 'dilution hscolli hsrate lechatelier hskeq'],
    ['Life science', 'mscell msgene msmicrobe']]},
  { id:'build', icon:'🏗️', n:'Construction & Buildings', r:'Structural engineer · Site engineer · Construction manager', g:[
    ['Loads & strength', 'highrise hsescalator hselevator hsfound hselastic hooke crane hskeel hscone congruence'],
    ['Building materials', 'mixmaster hsconcrete hslap msmetal hsmetal'],
    ['Measuring & geometry', 'surveyor hstower msarea mssolid hstri hsunits']]},
  { id:'roads', icon:'🌉', n:'Roads, Bridges & Tunnels', r:'Highway engineer · Bridge engineer · Traffic engineer · Tunnel engineer', g:[
    ['Bridges & cables', 'bridge csbridge hsdamp hsarch hscable hschladni congruence hselastic hsheat'],
    ['Roads & traffic', 'slopes traffic hssignal route friction hscirc hsbank'],
    ['Tunnels & ground', 'tunnel msquake msrock']]},
  { id:'airport', icon:'🛫', n:'Airports & Ports', r:'Airport planner · Air-traffic controller · Port & logistics engineer', g:[
    ['Runways & flight paths', 'workenergy eqmotion flightpath vectornav'],
    ['Navigation & radar', 'hsradar hsyagi hsdoa gps echo doppler wifi'],
    ['Cargo & ships', 'crane hscapstan flotation archimedes hydraulic']]},
  { id:'rail', icon:'🚆', n:'Railways & Metro', r:'Metro / rail engineer · Signalling engineer · Traction engineer', g:[
    ['Motion & braking', 'eqmotion lenz friction momentum hscradle hsevbrake'],
    ['Electric trains & maglev', 'hscoiltrain ampere fleming faraday hslcr'],
    ['Track & curves', 'hscirc hsheat slopes']]},
  { id:'mat', icon:'⚗️', n:'Chemical & Materials Engineering', r:'Process engineer · Materials scientist · Metallurgist', g:[
    ['Process chemistry', 'hess hsgibbs hskeq limiting balance hsloop hsrefinery'],
    ['Metals & solids', 'hsbondprop hsmetal hsebeam hscrystal hsblock hscoord'],
    ['Polymers & fibres', 'hspolybio msfabric'],
    ['Pumps & fluid flow', 'hspump hsblanket hsjack hshx hsflow bernoulli hydraulic']]},
  { id:'agri', icon:'🌾', n:'Agri-Tech & Food Tech', r:'Agri-drone operator · Soil scientist · Food technologist', g:[
    ['Soil & fertiliser', 'npk soil phwar'],
    ['Water & crops', 'irrigation harvest greenhouse hsseed mscrop msplant msplantmove mssurvive'],
    ['Food safety', 'fresh msmicrobe hsphase']]}
,
  { id:'law', icon:'⚖️', n:'Law & Forensics', r:'Lawyer · Forensic scientist · Judge · Privacy officer', g:[
    ['Evidence & forensics', 'cscrimelab snell decay friction riskev'],
    ['Data, privacy & fairness', 'csprivacy cslawai twoway anomaly'],
    ['Logic & argument', 'hsgates hsset msprob']]},
  { id:'gov', icon:'🏛️', n:'Government & Public Service', r:'City manager · Election administrator · Policy analyst · Emergency manager', g:[
    ['Elections & maps', 'csballot csmap mssample'],
    ['Public services & budgets', 'cscity cscoldchain msmoney mslinepie'],
    ['Data & census', 'cscensus datadesk msmean'],
    ['Emergencies', 'csgrid gridbalance msoutbreak']]},
  { id:'insure', icon:'🛡️', n:'Insurance & Actuarial', r:'Actuary · Underwriter · Claims analyst · Risk manager', g:[
    ['Pricing risk', 'csinsure cscat riskev hspoisson'],
    ['Banks & markets', 'csbankrun bonds loans moneymelt'],
    ['Statistics', 'anomaly datadesk hypothesis']]},
  { id:'surg', icon:'🩺', n:'Surgery & Medicine', r:'Surgeon · Physician assistant · Surgical robotics engineer · Biomedical engineer', g:[
    ['In the operating room', 'cssurgery csteleop cskidney msbody'],
    ['Measuring the body', 'cssensor bp ecg eyepower hsflow'],
    ['Imaging & devices', 'mri hsmri pacemaker echo']]},
  { id:'sport', icon:'🏅', n:'Sports Science & Analytics', r:'Sports data analyst · Biomechanist · Athletic trainer · Stadium operations engineer', g:[
    ['Motion, forces & collisions', 'spbbpitch spbbbat spbbhr spfbfg spfbhelmet sptnserve sptnspin sptnbounce spcrbowl spcrsix spswdrag spswfloat sprint kick gymnast hsf1aero'],
    ['Game statistics & probability', 'spbbobp spscshoot spsctable spfbdrive spfb4th sptndeuce spcrrate spcrnrr spcrtrack'],
    ['Geometry & timing of play', 'spscangle spscpen spscpass spbbsteal sptncourt spswlap spswstroke'],
    ['Venues & operations', 'spfbgates spswpool altitude msbig']]}
];
// "what's next" technologies, from the user's 2030 electronics poster; translations in careers-i18n.js (CAREER_NEXT_T)
const CAREER_NEXT = {
  chip:['Chiplets: several small dies working together in one package', 'GaN & SiC: wide-bandgap chips for efficient power electronics', 'Silicon photonics: moving data with light inside chips', 'Flexible electronics: bendable circuits for wearables'],
  ai:['Edge AI: AI running inside phones, cameras and sensors', 'Neuromorphic chips: brain-inspired hardware for AI']
};

// Best long-run careers per area: US Bureau of Labor Statistics, Employment Projections 2025–2035 (released 27 Aug 2026).
// [job title, % employment change 2025–35, US jobs in 2025 (thousands)]. All occupations average: +3.5 %.
const CAREER_JOBS = {
  ai:[['Data scientists',34.6,275.6],['Computer and information research scientists',21.8,38.6],['Statisticians',11.0,31.3]],
  dc:[['Computer and information systems managers',15.8,685.8],['Industrial machinery mechanics',17.8,446.9],['Electricians',9.2,821.0]],
  cyber:[['Information security analysts',21.0,192.9],['Software developers',10.2,1717.8],['Computer network architects',7.7,181.8]],
  fin:[['Operations research analysts',11.9,113.1],['Actuaries',9.2,31.2],['Financial risk specialists',7.4,66.0]],
  chip:[['Electrical engineers',9.9,199.7],['Computer hardware engineers',9.1,76.1],['Electronics engineers',3.7,98.2]],
  robot:[['Industrial machinery mechanics',17.8,446.9],['Industrial engineers',12.4,365.1],['Mechanical engineers',11.2,298.5]],
  ev:[['Mechanical engineers',11.2,298.5],['Electrical engineers',9.9,199.7],['Electricians',9.2,821.0]],
  green:[['Solar photovoltaic installers',36.5,31.1],['Wind turbine service technicians',29.5,11.8],['Electricians',9.2,821.0]],
  nuke:[['Physicists',7.2,23.2],['Nuclear technicians',1.1,6.7],['Nuclear engineers',0.4,16.6]],
  climate:[['Environmental engineers',6.3,39.1],['Environmental scientists',6.1,93.4],['Hydrologists',1.5,6.3]],
  aero:[['Airline pilots',8.3,104.6],['Aerospace engineers',8.3,68.7],['Aircraft mechanics',5.4,140.0]],
  space:[['Aerospace engineers',8.3,68.7],['Physicists',7.2,23.2],['Atmospheric and space scientists',2.6,10.7]],
  health:[['Nurse practitioners',41.0,336.3],['Medical and health services managers',24.2,640.4],['Physician assistants',21.1,168.9]],
  pharma:[['Epidemiologists',18.7,12.8],['Medical scientists',12.6,181.0],['Biochemists and biophysicists',12.3,35.2]],
  build:[['Electricians',9.2,821.0],['Construction managers',9.1,609.1],['Civil engineers',6.4,380.6]],
  roads:[['Civil engineers',6.4,380.6],['Surveyors',5.8,52.0],['Civil engineering technicians',3.2,70.9]],
  airport:[['Logisticians',17.6,255.1],['Airline pilots',8.3,104.6],['Air traffic controllers',1.7,24.0]],
  rail:[['Logisticians',17.6,255.1],['Electrical engineers',9.9,199.7],['Civil engineers',6.4,380.6]],
  mat:[['Materials scientists',8.3,8.6],['Materials engineers',7.5,23.8],['Chemical engineers',4.7,21.9]],
  law:[['Forensic science technicians',13.3,20.1],['Lawyers',4.7,863.7],['Paralegals and legal assistants',-0.3,404.9]],
  gov:[['Statisticians',11.0,31.3],['Emergency management directors',3.6,14.0],['Political scientists',-1.6,6.1]],
  insure:[['Actuaries',9.2,31.2],['Financial risk specialists',7.4,66.0],['Claims adjusters and examiners',-5.6,389.7]],
  surg:[['Physician assistants',21.1,168.9],['Surgeons',4.0,27.5],['Orthopedic surgeons',4.0,15.5]],
  agri:[['Agricultural engineers',6.9,1.5],['Soil and plant scientists',6.7,19.9],['Food scientists and technologists',6.2,14.1]],
  sport:[['Statisticians',11.0,31.3],['Athletic trainers',11,33.9],['Coaches and scouts',6,306.5]]
};
const CAREER_AVG = 3.5;
const CAREER_UI = { en: { tab:'Career Builder', intro:'Pick a career that is growing fast. See the topics it needs and play the games that teach them.', back:'All careers', jobs:'Jobs', games:'games', learn:'Topics to learn', next:'What is coming by 2030', played:'played', best:'Best careers to aim for: 2027–2037', avg:'All jobs (average)', grow:'10-year job growth', strong:'Strong growth', good:'Good growth', steady:'Steady', flat:'Flat', solid:'Number of jobs (2027 = 100)', dash:'', gsrc:'Growth rates: US Bureau of Labor Statistics, Employment Projections (latest 10-year rates, 2025–2035 release), applied to 2027–2037. Projections can change.', usjobs:'Jobs in the US today', motiv:'These jobs are growing faster than most. The topics and games below are your first step towards them.', src:'Growth areas from the WEF Future of Jobs 2025 report, US BLS projections 2024–34 and India Decoding Jobs 2026.' } };

window.CAREER = (() => {
  const L = () => (typeof LANG !== 'undefined' ? LANG : 'en');
  const T = () => (window.CAREERS_T && CAREERS_T[L()]) || {};
  const u = k => ((CAREER_UI[L()] || {})[k]) || CAREER_UI.en[k];
  const tr = c => { const t = T()[c.id] || []; return { n: t[0] || c.n, r: t[1] || c.r, g: c.g.map((x, i) => (t[2] && t[2][i]) || x[0]) }; };
  const ids = c => c.g.flatMap(x => x[1].split(' ')).filter((v, i, a) => a.indexOf(v) === i && GAMES.some(g => g.id === v));
  let open = null; try { open = sessionStorage.getItem('pa_career'); } catch (e) {}
  const setOpen = id => { open = id; try { id ? sessionStorage.setItem('pa_career', id) : sessionStorage.removeItem('pa_career'); } catch (e) {} };

  // job-growth panel: a small line chart (index 2025 = 100) plus one row per job
  const JT = t => (window.CAREER_JOB_T && CAREER_JOB_T[L()] && CAREER_JOB_T[L()][t]) || t;
  const COLS = ['#3df5ff', '#ffd166', '#ff7ab6'];
  const rate = g => u(g >= 15 ? 'strong' : g >= 7 ? 'good' : g >= CAREER_AVG ? 'steady' : 'flat');
  function jobsPanel(jb) {
    jb = jb.slice().sort((p, q) => q[1] - p[1]);
    const A = 2027, B = 2037, W = 560, Hh = 230, x0 = 46, x1 = W - 16, y0 = 20, y1 = Hh - 34, yr = y => x0 + (y - A) / (B - A) * (x1 - x0);
    const idx = (g, y) => 100 * Math.pow(1 + g / 100, (y - A) / 10);
    const top = Math.max(...jb.map(j => idx(j[1], B)), idx(CAREER_AVG, B)), lo = Math.min(100, ...jb.map(j => idx(j[1], B)));
    const max = Math.ceil(top / 5) * 5, min = Math.floor(lo / 5) * 5, Y = v => y1 - (v - min) / (max - min) * (y1 - y0);
    const path = (g, a, b) => { let d = ''; for (let y = a; y <= b; y++) d += (y === a ? 'M' : 'L') + yr(y).toFixed(1) + ' ' + Y(idx(g, y)).toFixed(1); return d; };
    let svg = `<svg viewBox="0 0 ${W} ${Hh}" class="cr-chart" role="img" aria-label="${u('best')}">`;
    for (let v = min; v <= max; v += (max - min > 40 ? 10 : 5)) svg += `<line x1="${x0}" x2="${x1}" y1="${Y(v)}" y2="${Y(v)}" stroke="rgba(255,255,255,.12)"/><text x="${x0 - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="11" fill="#aab">${v}</text>`;
    [2027, 2029, 2031, 2033, 2035, 2037].forEach(y => svg += `<text x="${yr(y)}" y="${Hh - 14}" text-anchor="middle" font-size="11" fill="#aab">${y}</text>`);
    const line = (g, col, w, dash) => `<path d="${path(g, A, B)}" fill="none" stroke="${col}" stroke-width="${w}"${dash ? ' stroke-dasharray="6 5"' : ''}/>`;
    svg += line(CAREER_AVG, '#8a8fb5', 2, true);
    jb.forEach((j, i) => { svg += line(j[1], COLS[i], 3); svg += `<circle cx="${yr(B)}" cy="${Y(idx(j[1], B))}" r="4" fill="${COLS[i]}"/>`; });
    let last = -99; jb.forEach((j, i) => { let ly = Math.max(Y(idx(j[1], B)) - 8, last + 13); last = ly; svg += `<text x="${yr(B) - 10}" y="${ly}" text-anchor="end" font-size="12" font-weight="800" fill="${COLS[i]}" stroke="#141a3c" stroke-width="4" paint-order="stroke">${Math.round(idx(j[1], B))}</text>`; });
    svg += `</svg>`;
    const rows = jb.map((j, i) => `<div class="cr-job"><span class="cr-dot" style="background:${COLS[i]}"></span><b>${JT(j[0])}</b><span class="cr-g">${j[1] > 0 ? '+' : ''}${j[1]} %</span><span class="cr-tag">${rate(j[1])}</span><span class="cr-n2">${u('usjobs')}: ${Math.round(j[2] * 1000).toLocaleString()}</span></div>`).join('')
      + `<div class="cr-job"><span class="cr-dot" style="background:#8a8fb5"></span>${u('avg')}<span class="cr-g">+${CAREER_AVG} %</span></div>`;
    const box = document.createElement('section'); box.className = 'cr-jobs';
    box.innerHTML = `<h3>📈 ${u('best')}</h3><p class="cr-motiv">${u('motiv')}</p><div class="cr-jwrap"><div>${svg}<div class="cr-key"><span>${u('solid')}</span><span>┅ ${u('avg')}</span></div></div><div class="cr-jl"><div class="cr-jh">${u('grow')}</div>${rows}</div></div><p class="cr-src">${u('gsrc')}</p>`;
    return box;
  }
  function render(box, api) {
    const done = api.done || {};
    const wrap = document.createElement('div'); wrap.className = 'career';
    const c = CAREERS.find(x => x.id === open);
    if (!c) {
      const grid = document.createElement('div'); grid.className = 'cr-grid';
      CAREERS.forEach(x => {
        const t = tr(x), list = ids(x), nd = list.filter(id => done[id]).length;
        const b = document.createElement('button'); b.className = 'cr-card';
        b.innerHTML = '<span class="cr-ic">' + x.icon + '</span><span class="cr-n">' + t.n + '</span><span class="cr-r">' + t.r + '</span><span class="cr-c">' + list.length + ' ' + u('games') + (nd ? ' · ' + nd + ' ' + u('played') : '') + '</span>';
        b.onclick = () => { setOpen(x.id); api.rerender(); window.scrollTo({ top: 0 }); };
        grid.appendChild(b);
      });
      wrap.appendChild(grid);
      const s = document.createElement('p'); s.className = 'cr-src'; s.textContent = u('src'); wrap.appendChild(s);
    } else {
      const t = tr(c);
      const back = document.createElement('button'); back.className = 'cr-back'; back.textContent = '← ' + u('back');
      back.onclick = () => { setOpen(null); api.rerender(); };
      wrap.appendChild(back);
      const h = document.createElement('div'); h.className = 'cr-head';
      h.innerHTML = '<span class="cr-ic">' + c.icon + '</span><div><h2>' + t.n + '</h2><p><b>' + u('jobs') + ':</b> ' + t.r + '</p></div>';
      wrap.appendChild(h);
      const nx = CAREER_NEXT[c.id]; if (nx) { const tn = (window.CAREER_NEXT_T && CAREER_NEXT_T[L()] && CAREER_NEXT_T[L()][c.id]) || nx;
        const bx = document.createElement('div'); bx.className = 'cr-next'; bx.innerHTML = '<b>🔭 ' + u('next') + '</b><ul>' + nx.map((x, i) => '<li>' + (tn[i] || x) + '</li>').join('') + '</ul>'; wrap.appendChild(bx); }
      const jb = CAREER_JOBS[c.id]; if (jb) wrap.appendChild(jobsPanel(jb));
      const lt = document.createElement('h3'); lt.className = 'cr-learn'; lt.textContent = u('learn'); wrap.appendChild(lt);
      c.g.forEach((grp, i) => {
        const games = grp[1].split(' ').map(id => GAMES.find(g => g.id === id)).filter(Boolean);
        const sec = document.createElement('section'); sec.className = 'cr-grp';
        sec.innerHTML = '<h4><span class="cr-num">' + (i + 1) + '</span>' + t.g[i] + '</h4>';
        const grid = document.createElement('div'); grid.className = 'grid';
        games.forEach(g => grid.appendChild(api.card(g)));
        sec.appendChild(grid); wrap.appendChild(sec);
      });
    }
    box.appendChild(wrap);
  }
  return { render, u, tr, ids, close: () => setOpen(null) };
})();
