/* Order of sections and games on the home page.
   Physics, Chemistry, Maths: the usual unit sequence of a high-school syllabus (earlier units first).
   Real World: sections and games run from the topics students meet most often to the more specialised ones.
   To change the order, move the ids below — nothing else depends on it. Ids not listed keep their old place at the end. */
(() => {
  const ORDER = [
    /* ---- Physics ---- */
    ['ms-phys', 'msmeasure msspeed msforce mspressure msmagnet mscircuit mselectromag mstemp msheat msenergy msmachine msshadow mslens mswave mssignal hsoptix p6motion p7mirror p8static'],
    ['mech',   'vectors hsunits eqmotion projectile hscirc hsbank newton fma friction workenergy energy momentum angmom hsrot hscradle hscone hsflywheel hskeel gravity kepler hooke'],
    ['fluid',  'pascal hselastic archimedes flotation bernoulli hsflow hsairtrick hsjack stokes zeroth hsheat hsboil hshx cooling stefan thermo gaslaw equipartition p11ktg'],
    ['osc',    'shm hsshm hsdamp hswave hschladni echo doppler p9sound'],
    ['elec',   'charge coulomb gauss hscap ohm joule hsebeam kirchhoff wheatstone potentiometer biot hscyclo ampere hsmagmat fleming hsmotor hscapmotor faraday lenz hsgen hslcr hstrafo hsxfmr hsmeter hsrelay hsfuse hscomp hstherm hscoiltrain p10magnet'],
    ['wave',   'reflection snell tir hslens hsinfinity prism superposition interference diffraction brewster hsscatter hsemspec hslight decay'],
    ['modern', 'photoelectric debroglie bohr hsnuke hsgauge hsgates hsqubit hsgreat hsrelativity p12ruth'],
    /* ---- Chemistry ---- */
    ['ms-matter', 'msmaterial msstate msparticle msseparate msacid msmetal mschange msatom mssolution msreact msperiodic msfabric msflame hsphase k6separate k7indicator k8plastic'],
    ['c-atom',   'isotope aufbau trends hsblock'],
    ['c-bond',   'ionic hsbondprop lewis vsepr hscrystal hscoord'],
    ['c-stoich', 'balance rxntype limiting'],
    ['c-sol',    'solubility dilution phwar hscolli k9mixture'],
    ['c-kin',    'hess hsgibbs hsmetal collision hsrate lechatelier hskeq hscell hsrust'],
    ['c-org',    'redox organic hsorgrx hspolybio k10soap k11hydrocarbon k12haloalkane'],
    /* ---- Maths ---- */
    ['ms-num',   'msbig msfactor msfrac msrecipe msdec msfuel mslift msledger mspower msroot msdiag msbinary mslock m6integer'],
    ['ms-ratio', 'msrate msmap mssale mspump'],
    ['ms-alg',   'msorder msexpr msdistrib msequation msinequal msslope msfunction mssystem m8factor'],
    ['ms-geo',   'msangle msparallel mstriangle mscongruent msquad mstiling mssymmetry mstransform msarea mscircle mspythag mssolid mscoord m7symmetry'],
    ['ms-data',  'mspicto msmean mslinepie mssample msprob msscatter msmoney'],
    ['m-alg',  'solver curvematch threshold envelope hscomplex hsdemoivre hsperm hsbinom hspf m10ap'],
    ['m-func', 'hsset hsrel quadsolve transform polynomial inverse logrules hscable'],
    ['m-geo',  'slopes hslines surveyor congruence packer circles raypath hsconic hsarch hs3d hsvector hsplane m9parallel'],
    ['m-trig', 'crank phaselock identity hstrigeq hsinvtrig vectornav hstri hstower'],
    ['m-stat', 'datadesk fitcheck twoway riskev anomaly hypothesis hspoisson'],
    ['m-pre',  'recursion matrix hsdet markov m11gp m12lp'],
    ['m-calc', 'hslimit hscontinuity hsmvt ratecontrol hserr optimize hsintegral hsarea diffeq hsnn'],
    /* ---- Biology (middle school life science) ---- */
    ['ms-life', 'mssort mscycle msfood mscell msmicrobe msoutbreak msbody msplant msplantmove mssurvive msgene msweb mspop msevolve mscrop b6joints b7breath b8microbe'],
    ['b-hs',    'b9tissue b10heart b11photo b12dna'],
    /* ---- Real World: most common first ---- */
    ['ms-earth',    'msseason mssolar mscalendar msquake msrock msfossil mswater msweather msclimate msriver msresource msimpact mshazard'],
    ['ms-skill',    'msfairtest msdesign'],
    ['w-money',     'moneymelt loans tapgo hsatm bonds csbankrun orderbook csinsure cscat'],
    ['w-tech',      'battery hslaundry hsinduction hsbelt hsbearing hsdrill hs3dprint camera hsqr wifi hsvideocall hsrf gps hsmotorpick'],
    ['w-sport',     'sprint kick gymnast altitude hsf1aero spbbpitch spbbbat spbbhr spbbsteal spbbobp spscangle spscpen spscshoot spscpass spsctable spfbdrive spfb4th spfbfg spfbhelmet spfbgates spswlap spswstroke spswfloat spswdrag spswpool sptnserve sptnspin sptndeuce sptnbounce sptncourt spcrrate spcrnrr spcrbowl spcrsix spcrtrack'],
    ['w-energy',    'solarangle solarfarm hssolarhome windcube hshydro hsplant hscombined csgrid hsfuelcell hsrefinery hswindmon carbon cleanwater hsdesal gridbalance'],
    ['w-weather',   'monsoon forecast cyclone satellite'],
    ['w-food',      'harvest irrigation npk soil fresh greenhouse hsseed'],
    ['w-transport', 'route traffic hssignal csfailsafe crane hscapstan flightpath hsradar hsturbo hscar hsdrive hsengine hsecu hsevbrake hsaero hsheli'],
    ['w-sound',     'audio monitor surround laser voicesync hsdoa'],
    ['w-civil',     'hydraulic hspump hssewage hsblanket hshvac bridge mixmaster hsconcrete hslap highrise hsfound csbridge hsescalator hselevator tunnel'],
    ['w-med',       'bp eyepower ecg pacemaker mri hsmri cskidney cssensor cssurgery csteleop'],
    ['w-space',     'orbit rocketeq hslaunch hswell landing lifesupport'],
    ['w-chip',      'ssd hscpu drone hsquad lidar hssensor hsfaceid hstap hsliion hsloop hspwm hsyagi sandchip euv'],
    ['w-ai',        'mspath hspid hsarm hskmeans hsspam hsllm hsrl'],
    ['w-dc',        'powerchain voltwatch coolrace hscool hsaidc parallel'],
    ['w-law',       'csprivacy cscrimelab cslawai'],
    ['w-gov',       'cscity csballot cscoldchain csmap cscensus']
  ];
  const catPos = {}, gamePos = {}; let n = 0;
  ORDER.forEach(([cat, ids], i) => { catPos[cat] = i; ids.split(' ').forEach(id => gamePos[id] = n++); });
  const rank = (map, key, i) => (key in map ? map[key] : 1e6 + i);
  const stable = (arr, key, map) => { const tagged = arr.map((x, i) => [rank(map, x[key], i), x]); tagged.sort((a, b) => a[0] - b[0]); arr.splice(0, arr.length, ...tagged.map(t => t[1])); };
  try { stable(CATS, 'id', catPos); stable(GAMES, 'id', gamePos); } catch (e) {}
  window.SYLLABUS_ORDER = ORDER;
})();
