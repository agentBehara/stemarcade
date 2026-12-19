/* School level and grade for every game, and the Level / Grade filter on the home page.
   Middle-school games carry one typical grade (6, 7 or 8). High-school sections carry a grade range.
   Grades are the grade a topic is usually first taught; boards differ, so edit the two tables below to suit a school.
   Nothing else depends on this file: without it the home page shows every game as before. */
(() => {
  /* ---- middle school: typical grade per game ---- */
  const MS = {};
  const put = (gr, ids) => ids.split(' ').forEach(id => MS[id] = gr);
  put(6, 'msbig msfactor msfrac msrecipe msdec msfuel mslift mslock msrate msorder msexpr msangle mssymmetry msarea mscoord mspicto msmean ' +
         'mssort mscycle msfood msmeasure msmagnet mscircuit msshadow msmaterial msstate msseparate msseason mssolar mscalendar mswater msfairtest');
  put(7, 'msledger msmap mssale msdistrib msequation msinequal msparallel mstriangle mscongruent mstiling mscircle mslinepie mssample msprob msmoney ' +
         'mscell msbody msplant msweb mspop msspeed mselectromag mstemp msheat mslens msparticle msacid mschange mssolution msquake msrock msweather msclimate msriver msdesign');
  put(8, 'mspower msroot msdiag msbinary mspump msslope msfunction mssystem msquad mstransform mspythag mssolid msscatter ' +
         'msmicrobe msoutbreak msgene msevolve mscrop msforce mspressure msenergy msmachine mswave mssignal msmetal msatom msreact msperiodic msfabric msflame msfossil msresource msimpact mshazard');
  /* ---- high school: games that belong to one grade, whatever their unit ---- */
  const HSG = { hsset:[11,11], hsrel:[11,12], hstrigeq:[11,11], hscomplex:[11,11], hsperm:[11,11], hsbinom:[11,11], hsconic:[11,11], hs3d:[11,11], hslimit:[11,11],
    hsinvtrig:[12,12], hsdet:[12,12], hscontinuity:[12,12], hsintegral:[12,12], hsarea:[12,12], hsvector:[12,12], hsplane:[12,12], hscirc:[11,12], hsshm:[11,12], hscomp:[10,12], hshydro:[9,12], hsflow:[11,12], m12lp:[12,12], m11gp:[11,11], m10ap:[10,10], m9parallel:[9,9], m8factor:[8,8], m7symmetry:[7,7], m6integer:[6,6], b12dna:[12,12], b11photo:[11,11], b10heart:[10,10], b9tissue:[9,9], b8microbe:[8,8], b7breath:[7,7], b6joints:[6,6], k12haloalkane:[12,12], k11hydrocarbon:[11,11], k10soap:[10,10], k9mixture:[9,9], k8plastic:[8,8], k7indicator:[7,7], k6separate:[6,6], p12ruth:[12,12], p11ktg:[11,11], p10magnet:[10,10], p9sound:[9,9], p8static:[8,8], p7mirror:[7,7], p6motion:[6,6], spcrtrack:[10,12], spcrsix:[9,12], spcrbowl:[7,10], spcrnrr:[9,12], spcrrate:[6,9], sptncourt:[8,10], sptnbounce:[8,11], sptndeuce:[10,12], sptnspin:[11,12], sptnserve:[10,12], spswpool:[7,11], spswdrag:[10,12], spswfloat:[7,10], spswstroke:[6,9], spswlap:[6,8], spfbgates:[6,10], spfbhelmet:[9,12], spfbfg:[9,12], spfb4th:[9,12], spfbdrive:[8,11], spsctable:[6,8], spscpass:[10,12], spscshoot:[10,12], spscpen:[7,10], spscangle:[8,11], spbbobp:[8,11], spbbsteal:[7,10], spbbhr:[10,12], spbbbat:[10,12], spbbpitch:[6,9], hsaidc:[10,12], csteleop:[9,12], hsrl:[10,12], hsllm:[10,12], hsspam:[10,12], hskmeans:[9,12], mspath:[6,9], hspid:[10,12], hsarm:[10,12], hsbondprop:[9,11], hsdamp:[11,12], hscapmotor:[10,12], hsdrive:[9,12], csbankrun:[10,12], cscat:[10,12], csinsure:[8,11], csgrid:[9,12], cssurgery:[8,12], cssensor:[9,12], cskidney:[8,12], csbridge:[9,12], csfailsafe:[9,12], cscrimelab:[9,12], csprivacy:[9,12], cslawai:[11,12], cscoldchain:[8,12], csmap:[9,12], cscensus:[10,12], cscity:[7,10], csballot:[8,12], hsfaceid:[9,12], hscpu:[9,12], hssignal:[9,12], mssurvive:[6,8], msplantmove:[6,8], hsscatter:[9,12], hsdesal:[9,12], hsvideocall:[9,12], hsqr:[9,12], hs3dprint:[9,12], hsinduction:[9,12], hssewage:[9,12], hselevator:[9,12], hsescalator:[9,12], hsrust:[9,12], hsboil:[9,12], hslap:[9,12], hsrefinery:[9,12], hsfuelcell:[9,12], hspwm:[10,12], hscombined:[10,12], hssolarhome:[8,12], hsfound:[9,12], hsconcrete:[9,12], hsjack:[9,11], hsflywheel:[10,12], hswindmon:[10,12], hsdrill:[10,12], hsliion:[9,12], hsrelativity:[11,12], hsnn:[11,12], hsf1aero:[10,12], hsdoa:[9,12], hsblanket:[11,12], hsloop:[11,12], hsfuse:[9,12], hsevbrake:[10,12], hsgreat:[11,12], hstap:[9,12], hsecu:[10,12], hsengine:[9,12], hsoptix:[6,8], hsyagi:[11,12], hsrelay:[10,12], hsheli:[10,12], hsaero:[10,12], hsmeter:[11,12], hshx:[11,12], hsqubit:[11,12], hshvac:[11,12], hsseed:[9,12], hscar:[10,12], hsradar:[9,12], hsbearing:[10,12], hsphase:[6,8], hsinfinity:[9,11], hschladni:[10,12], hswell:[9,12], hsairtrick:[9,11], hscone:[9,11], hscradle:[9,11], hscoiltrain:[10,12], hstherm:[10,12], hsxfmr:[11,12], hspump:[11,12], hsplant:[10,12], hsmri:[11,12], hsbelt:[11,12], hslaundry:[9,12], hsturbo:[11,12], hsrf:[11,12], hscool:[10,12], hslaunch:[11,12], hsatm:[9,12], hsbank:[11,12], hstower:[10,12], hssensor:[9,12], hstrafo:[10,12], hsmotorpick:[9,12], hsmotor:[10,12], hsarch:[11,12], hsquad:[9,12], hslight:[12,12], hsebeam:[11,12], hscapstan:[11,12], hskeel:[11,12], hsgauge:[10,12], hsgen:[12,12], hsblock:[11,12], hspolybio:[12,12], hsmetal:[12,12], hsmagmat:[12,12], hsemspec:[12,12], hsnuke:[12,12], hscyclo:[12,12], hsunits:[11,11], hscable:[11,11], hspoisson:[12,12], hslines:[11,11], hspf:[12,12], hserr:[11,11], hsmvt:[11,11], hsdemoivre:[12,12], hstri:[11,11], hsheat:[11,11], hselastic:[11,11], hswave:[11,11], hscoord:[12,12], hsorgrx:[12,12], hsgibbs:[11,11], hskeq:[11,11], hscolli:[12,12], hscrystal:[12,12], hsrate:[12,12], hscell:[12,12], hsgates:[12,12], hsrot:[11,11], hscap:[12,12], hslcr:[12,12], hslens:[11,12] };
  /* ---- high school: grade range per section (unit) ---- */
  const HS = { mech:[9,11], fluid:[11,11], elec:[10,12], osc:[11,11], wave:[10,12], modern:[12,12],
    'c-atom':[9,10], 'c-bond':[9,10], 'c-stoich':[10,11], 'c-sol':[10,11], 'c-kin':[11,12], 'c-org':[12,12],
    'm-alg':[9,9], 'm-func':[10,11], 'm-geo':[10,10], 'm-trig':[11,11], 'm-stat':[11,12], 'm-pre':[11,12], 'm-calc':[12,12] };
  const T = {
    en:{ all:'All levels', ms:'Middle School', hs:'High School', grade:'Grade', grades:'Grades', gr:'Gr', level:'School level', pick:'Grade' },
    es:{ all:'Todos los niveles', ms:'Secundaria básica', hs:'Bachillerato', grade:'Grado', grades:'Grados', gr:'Gr.', level:'Nivel escolar', pick:'Grado' },
    hi:{ all:'सभी स्तर', ms:'माध्यमिक कक्षाएँ', hs:'उच्च माध्यमिक कक्षाएँ', grade:'कक्षा', grades:'कक्षा', gr:'कक्षा', level:'स्कूल स्तर', pick:'कक्षा' },
    te:{ all:'అన్ని స్థాయిలు', ms:'మాధ్యమిక తరగతులు', hs:'ఉన్నత తరగతులు', grade:'తరగతి', grades:'తరగతులు', gr:'తరగతి', level:'పాఠశాల స్థాయి', pick:'తరగతి' },
    ta:{ all:'எல்லா நிலைகளும்', ms:'நடுநிலை வகுப்புகள்', hs:'மேல்நிலை வகுப்புகள்', grade:'வகுப்பு', grades:'வகுப்புகள்', gr:'வகுப்பு', level:'பள்ளி நிலை', pick:'வகுப்பு' },
    kn:{ all:'ಎಲ್ಲ ಹಂತಗಳು', ms:'ಮಾಧ್ಯಮಿಕ ತರಗತಿಗಳು', hs:'ಪ್ರೌಢ ತರಗತಿಗಳು', grade:'ತರಗತಿ', grades:'ತರಗತಿಗಳು', gr:'ತರಗತಿ', level:'ಶಾಲಾ ಹಂತ', pick:'ತರಗತಿ' } };
  const t = k => { let l = 'en'; try { l = LANG; } catch (e) {} return (T[l] || T.en)[k] || T.en[k]; };
  const range = g => MS[g.id] ? [MS[g.id], MS[g.id]] : HSG[g.id] ? HSG[g.id] : /^ms/.test(g.id) ? [6, 8] : (HS[g.cat] || [9, 12]);
  const levelOf = g => range(g)[0] <= 8 ? 'ms' : 'hs';
  let level = 'all', grade = 0;
  try { const a = localStorage.getItem('pa_level'), b = +localStorage.getItem('pa_grade'); if (a === 'ms' || a === 'hs') level = a; if (b >= 6 && b <= 12) grade = b; } catch (e) {}
  const save = () => { try { localStorage.setItem('pa_level', level); localStorage.setItem('pa_grade', grade || ''); } catch (e) {} };
  const show = g => { const r = range(g); if (level !== 'all' && levelOf(g) !== level) return false; return !grade || (r[0] <= grade && grade <= r[1]); };
  const span = r => r[0] === r[1] ? t('gr') + ' ' + r[0] : t('gr') + ' ' + r[0] + '–' + r[1];
  const chip = (txt, on, fn, cls) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'lv-chip' + (cls ? ' ' + cls : '') + (on ? ' on' : ''); b.setAttribute('aria-pressed', on); b.textContent = txt; b.onclick = fn; return b; };
  window.LEVELS = { MS, HS, HSG, range, levelOf, show, t,
    get: () => ({ level, grade }),
    set(l, g) { level = l; grade = g; save(); },
    tag: g => '<span class="gr ' + levelOf(g) + '">' + span(range(g)) + '</span>',
    q: g => { const r = range(g); let s = (levelOf(g) === 'ms' ? 'middle school ' + t('ms') : 'high school ' + t('hs')); for (let n = r[0]; n <= r[1]; n++) s += ' grade ' + n + ' ' + t('grade') + ' ' + n; return s; },
    sortCats(cats, gamesOf) { const lv = c => { const g = gamesOf(c)[0]; return g && levelOf(g) === 'ms' ? 0 : 1; }; const tagged = cats.map((c, i) => [lv(c), i, c]); tagged.sort((a, b) => a[0] - b[0] || a[1] - b[1]); cats.splice(0, cats.length, ...tagged.map(x => x[2])); },
    sortGames(games) { const tagged = games.map((g, i) => [range(g)[0], i, g]); tagged.sort((a, b) => a[0] - b[0] || a[1] - b[1]); games.splice(0, games.length, ...tagged.map(x => x[2])); },
    head(lv, n, word) { const h = document.createElement('h3'); h.className = 'lvl-head ' + lv; h.innerHTML = (lv === 'ms' ? '🎒 ' : '🎓 ') + t(lv) + ' <small>' + t('grades') + ' ' + (lv === 'ms' ? '6–8' : '9–12') + ' · ' + n + ' ' + word + '</small>'; return h; },
    bar(redraw) { const bar = document.createElement('div'); bar.className = 'lv-bar';
      const a = document.createElement('div'); a.className = 'lv-row'; a.setAttribute('role', 'group'); a.setAttribute('aria-label', t('level'));
      [['all', t('all')], ['ms', '🎒 ' + t('ms') + ' · 6–8'], ['hs', '🎓 ' + t('hs') + ' · 9–12']].forEach(([id, txt]) => a.appendChild(chip(txt, level === id, () => { level = id; if (grade && ((id === 'ms' && grade > 8) || (id === 'hs' && grade < 9))) grade = 0; save(); redraw(); })));
      const b = document.createElement('div'); b.className = 'lv-row'; b.setAttribute('role', 'group'); b.setAttribute('aria-label', t('pick'));
      const lab = document.createElement('span'); lab.className = 'lv-lab'; lab.textContent = t('pick'); b.appendChild(lab);
      (level === 'ms' ? [6, 7, 8] : level === 'hs' ? [9, 10, 11, 12] : [6, 7, 8, 9, 10, 11, 12]).forEach(n => b.appendChild(chip(String(n), grade === n, () => { grade = grade === n ? 0 : n; save(); redraw(); }, 'num')));
      bar.appendChild(a); bar.appendChild(b); return bar; } };
})();
