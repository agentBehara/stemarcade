/* web fonts load without holding up the first paint (index.html marks them media=print; switch them on here) */
try{ const f=document.getElementById('webFonts'); if(f) f.media='all'; }catch(e){}
/* ---------- shared helpers for game files ---------- */
window.GAMES = [];
window.addGame = g => GAMES.push(g);
/* Animation clock for game pictures (seconds). Students who ask their device for reduced motion get a still picture (time stays 0),
   so every drawing must also look right at time 0. */
window.ANIM_NOW = (() => { let still = false; try { const m = matchMedia('(prefers-reduced-motion: reduce)'); still = m.matches; m.addEventListener && m.addEventListener('change', e => { still = e.matches; }); } catch (e) {}
  return () => still ? 0 : performance.now() / 1000; })();
const W = 960, H = 520;
const STARS = Array.from({length:150},()=>[Math.random()*W,Math.random()*H,Math.random()*1.5+.3,Math.random()*6]);
const U = {
  clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),
  f:(n,d=1)=>(+n).toFixed(d),
  arrow(ctx,x1,y1,x2,y2,color,w=3,label){
    const a=Math.atan2(y2-y1,x2-x1), len=Math.hypot(x2-x1,y2-y1);
    if(len<2) return;
    const hl=Math.min(12,len*.6);
    ctx.save(); ctx.strokeStyle=color; ctx.fillStyle=color; ctx.lineWidth=w; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2-Math.cos(a)*hl*.6,y2-Math.sin(a)*hl*.6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2,y2); ctx.lineTo(x2-hl*Math.cos(a-.45),y2-hl*Math.sin(a-.45)); ctx.lineTo(x2-hl*Math.cos(a+.45),y2-hl*Math.sin(a+.45)); ctx.closePath(); ctx.fill();
    if(label){ U.text(ctx,label,x2+Math.cos(a)*10+(Math.abs(Math.cos(a))<.3?8:0),y2+Math.sin(a)*14+4,{color,size:13,align:Math.cos(a)<-.3?'right':'left'}); }
    ctx.restore();
  },
  text(ctx,t,x,y,o={}){
    ctx.save(); const ff=o.font||'Nunito'; ctx.font=(o.weight||800)+' '+(o.size||14)+'px '+(ff.includes(',')?ff:'"'+ff+'", Nunito, "Noto Sans", sans-serif'); ctx.fillStyle=o.color||'#2b2340';
    ctx.textAlign=o.align||'left'; ctx.textBaseline=o.base||'alphabetic';
    if(o.bg){ const m=ctx.measureText(t), pad=5, w=m.width+pad*2, h=(o.size||14)+8;
      const bx=o.align==='center'?x-w/2:o.align==='right'?x-w:x; ctx.fillStyle=o.bg; U.rr(ctx,bx-0,y-(o.size||14)-2,w,h,6); ctx.fill(); ctx.fillStyle=o.color||'#2b2340';
      ctx.fillText(t,o.align==='center'?x:o.align==='right'?x-pad:x+pad,y); }
    else ctx.fillText(t,x,y);
    ctx.restore();
  },
  rr(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); },
  space(ctx,t){
    const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,'#070a1e'); g.addColorStop(1,'#1d2350');
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H); ctx.fillStyle='#fff';
    STARS.forEach(([x,y,r,p])=>{ ctx.globalAlpha=.35+.65*Math.abs(Math.sin(t*.8+p)); ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill(); });
    ctx.globalAlpha=1;
  },
  sky(ctx,top='#7cc8ff',bot='#d9f1ff'){ const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,top); g.addColorStop(1,bot); ctx.fillStyle=g; ctx.fillRect(0,0,W,H); },
  lab(ctx){ const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,'#f4efe6'); g.addColorStop(1,'#e6dccb'); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='rgba(0,0,0,.04)'; ctx.lineWidth=1; for(let x=0;x<W;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();} for(let y=0;y<H;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();} },
  board(ctx){ ctx.fillStyle='#1f3b34'; ctx.fillRect(0,0,W,H); ctx.strokeStyle='rgba(255,255,255,.05)'; for(let x=0;x<W;x+=30){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();} for(let y=0;y<H;y+=30){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();} },
};
window.I18N = {};
const LANGS=[['en','English'],['es','Español'],['hi','हिन्दी'],['te','తెలుగు'],['ta','தமிழ்'],['gu','ગુજરાતી'],['kn','ಕನ್ನಡ'],['ml','മലയാളം']];
const UI_EN={title1:'Physics',title2:'Arcade',sub:"21 games · 21 laws of physics. Win the game → you've learned the law.",stars:'stars',back:'← All games',mission:'MISSION',live:'📟 Live physics',owl:'🧑‍🏫 Your Teacher says…',done:'Mission complete!',disc:'💡 You just discovered:',replay:'↺ Replay',allg:'All games',next:'Next:',music:'Music',reset:'↺ Reset',
  points:'points',pts:'pts',winReward:'for winning',firstTry:'first try',diff_easy:'Easy',diff_medium:'Medium',diff_hard:'Hard',diff_expert:'Expert',m_platinum:'Platinum',m_gold:'Gold',m_silver:'Silver',m_starter:'Rookie',practice:'Practice mode — you already mastered this game. No points won or lost.',thinkFirst:'Think before you try! Each wrong try costs',leaderboard:'🏆 Leaderboard',switchP:'Switch player',yourName:'What should we call you?',namePh:'Nickname',start:'Start with 1000 points',percentile:'Better than {p}% of {n} players',rank:'Rank',player:'players',wins:'Wins',misses:'Misses',earned:'Points earned',total:'Total',onlineNote:'Live leaderboard: everyone using this link',localNote:'Leaderboard: players on this device',close:'Close',medalGame:'Game medal',newPlayer:'+ New player',tierNext:'{x} more points to {m}',
  timeLeft:'left today',limitTitle:'⏱ Daily play time',limitPick:'Minutes allowed per day',noLimit:'No limit',setFirst:'A parent must set the daily play time before any game opens.',pinNew:'Parent PIN (4 digits) — needed to change the limit',pinAsk:'Enter parent PIN',pinWrong:'Wrong PIN',save:'Save',lockTitle:'Play time is over for today!',lockMsg:'Great work! Rest your eyes, go play outside, and come back tomorrow.',lockBack:'Games unlock in',parentAdd:'Parent: +15 min',warn5:'5 minutes of play time left',warn1:'1 minute left!',
  subChem:'{n} games · {n} chemistry principles. Win the game → you\'ve learned the principle.',soon:'coming soon',live2:'📟 Live chemistry',live3:'📟 Live maths',subMath:'{n} games · real-world maths. Win the game → you\'ve used the formula like an engineer.',search:'Search {n} games…',showAll:'Show all sections',hideAll:'Close all sections',gamesW:'games',cont:'Continue:',none:'No games match that search. Try another word.',usesT:'🌍 Where this is used in real life',subReal:'{n} games · pick a place you recognise and run the maths and science behind it.',live4:'📟 Live readings',
  cats:{mech:['Motion & Forces','Mechanics'],fluid:['Fluids & Heat','Fluids · Gases · Thermodynamics'],elec:['Electricity & Magnetism','Charges · Circuits · Induction'],wave:['Light, Waves & Atoms','Optics · Waves · Nuclear'],osc:['Sound & Oscillations','Echoes · Pendulums · Doppler'],modern:['Modern Physics','Photons · Matter waves · Atoms']}};
let LANG='en'; try{ LANG=localStorage.getItem('pa_lang')||'en'; }catch(e){}
const L_=()=>I18N[LANG]||{};
const ui=k=>(L_().ui&&L_().ui[k])||UI_EN[k];
const gtr=(g)=>(L_().games&&L_().games[g.id])||{};
const tb=(gid,id,fb)=>{ const T=(L_().games||{})[gid]||{}; return (T.b&&T.b[id])||fb; };
const CATS = [
  {id:'mech',  name:'Motion & Forces', icon:'🚀', note:'Mechanics'},
  {id:'fluid', name:'Fluids & Heat',   icon:'🌊', note:'Fluids · Gases · Thermodynamics'},
  {id:'elec',  name:'Electricity & Magnetism', icon:'⚡', note:'Charges · Circuits · Induction'},
  {id:'osc',   name:'Sound & Oscillations', icon:'🎵', note:'Echoes · Pendulums · Doppler'},
  {id:'wave',  name:'Light, Waves & Atoms', icon:'🔦', note:'Optics · Waves · Nuclear'},
  {id:'modern',name:'Modern Physics', icon:'⚛️', note:'Photons · Matter waves · Atoms'},
  {id:'c-atom', sub:'chem', name:'Atomic Structure & the Periodic Table', icon:'⚛️', note:'Grade 9–10 · Isotopes · Electron configuration · Periodic trends'},
  {id:'c-bond', sub:'chem', name:'Chemical Bonding & Nomenclature', icon:'🔗', note:'Grade 9–10 · Ionic · Covalent · Molecular shape'},
  {id:'c-stoich', sub:'chem', name:'Stoichiometry & Chemical Reactions', icon:'⚖️', note:'Grade 10–11 · Balancing · Reaction types · Limiting reactants'},
  {id:'c-sol', sub:'chem', name:'Solutions, Acids & Bases', icon:'🧪', note:'Grade 10–11 · Solubility · pH · Molarity'},
  {id:'c-kin', sub:'chem', name:'Thermochemistry, Kinetics & Equilibrium', icon:'🔥', note:'Grade 11–12 · Rates · Le Chatelier · Hess\'s law'},
  {id:'m-alg', sub:'math', name:'Algebra & Functions', icon:'📈', note:'Linear · Quadratic · Exponential · Logarithmic · Systems'},
  {id:'m-func', sub:'math', name:'Functions: Quadratic, Polynomial, Log & Inverse', icon:'🔧', note:'NC Math 1–4 · Factoring · Transformations · Inverses · Logs'},
  {id:'m-geo', sub:'math', name:'Geometry & Spatial Reasoning', icon:'📐', note:'Coordinates · Triangles · Solids · Conics'},
  {id:'m-trig', sub:'math', name:'Trigonometry & Periodic Functions', icon:'〰️', note:'Sinusoids · Vectors · Law of sines'},
  {id:'m-stat', sub:'math', name:'Statistics, Probability & Data', icon:'🎲', note:'Expected value · z-scores · Control limits'},
  {id:'m-pre', sub:'math', name:'Precalculus & Discrete Modelling', icon:'🔁', note:'Sequences · Matrices · Limits'},
  {id:'m-calc', sub:'math', name:'Calculus', icon:'∫', note:'AP / Grade 12 · Rates · Accumulation · Optimisation'},
  {id:'w-money', sub:'real', name:'Money & Markets', icon:'💰', note:'Stocks · Bonds · Loans · Cards · Tap-to-pay'},
  {id:'w-civil', sub:'real', name:'Roads, Tunnels & Buildings', icon:'🏗️', note:'Concrete · Tunnels · Bridges · Lifts · High-rises'},
  {id:'w-chip', sub:'real', name:'Chips & Smart Machines', icon:'🤖', note:'Silicon · EUV · SSDs · Drones · Self-driving cars'},
  {id:'w-med', sub:'real', name:'Medical Devices', icon:'🏥', note:'MRI · ECG · Transplants · Surgery · Pacemakers'},
  {id:'w-sound', sub:'real', name:'Sound, Light & Screens', icon:'🎬', note:'Audio · Lasers · Monitors · Surround sound · Voice sync'},
  {id:'w-space', sub:'real', name:'Aerospace & Rockets', icon:'🚀', note:'Orbits · Life support · Rocket equation · Reusable rockets'},
  {id:'w-dc', sub:'real', name:'Data Centres', icon:'🖥️', note:'Cooling · Power · Backup · Voltage monitoring'},
  {id:'w-tech', sub:'real', name:'Everyday Tech', icon:'📱', note:'Batteries · Wi-Fi · Cameras · GPS'},
  {id:'w-sport', sub:'real', name:'Sports & the Human Body', icon:'⚽', note:'Baseball · Soccer · Football · Swimming · Tennis · Cricket · Sprinting'},
  {id:'w-energy', sub:'real', name:'Energy & Environment', icon:'🌱', note:'Solar · Wind · The grid · Clean water · Carbon'},
  {id:'w-transport', sub:'real', name:'Transport & Logistics', icon:'🚚', note:'Routes · Traffic · Flight paths · Ports'},
  {id:'w-weather', sub:'real', name:'Weather & Climate', icon:'🌦️', note:'Monsoon · Cyclones · Forecasts · Satellites'},
  {id:'w-food', sub:'real', name:'Food & Agriculture', icon:'🌾', note:'Irrigation · Greenhouses · Soil · Yield · Fertiliser'},
  {id:'w-law', sub:'real', name:'Law & Justice', icon:'⚖️', note:'Evidence · Fair algorithms · Data privacy · Forensics'},
  {id:'w-gov', sub:'real', name:'Government & Elections', icon:'🏛️', note:'Ballots · District maps · Census · Public services'},
  {id:'w-ai', sub:'real', name:'AI & Robotics', icon:'🧠', note:'Robot arms · Control · Machine learning · Language models'},
  {id:'c-org', sub:'chem', name:'Electrochemistry & Organic Chemistry', icon:'🔋', note:'Grade 12 · Redox · Functional groups'},
  {id:'b-hs', sub:'bio', name:'High School Biology', icon:'🫀', note:'Grades 9–12 · Tissues · Circulation · Photosynthesis · DNA'},
];
CATS.forEach(c=>{ if(!c.sub) c.sub='phy'; });
window.CATS_EN={}; CATS.forEach(c=>CATS_EN[c.id]=c);
const subjName=x=>((L_().subj||{})[x.id])||x.name;
const SUBJECTS=[{id:'phy',icon:'⚛️',name:'Physics'},{id:'chem',icon:'🧪',name:'Chemistry'},{id:'math',icon:'📐',name:'Maths'},{id:'real',icon:'🌍',name:'Real World'},{id:'bio',icon:'🧬',name:'Biology',soon:true}];
const usesHTML=g=>{ const u=g.uses||((window.STUDY||{})[g.id]||{}).w; if(!u||!u.length) return ''; return '<h3>'+ui('usesT')+'</h3><ul>'+u.map(x=>'<li>'+(Array.isArray(x)?'<b>'+x[0]+':</b> '+x[1]:x)+'</li>').join('')+'</ul>'; };
addEventListener('load',()=>{ try{ (window.PENDING_VIDEOS||[]).forEach(([id,v])=>MA.video(id,v)); }catch(e){} });
const subjectOf=g=>((CATS.find(c=>c.id===g.cat)||{}).sub)||'phy';
