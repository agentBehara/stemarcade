// Dual Nature: de Broglie Wavelength — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='debroglie', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const H6=6.626e-34, QE=1.602e-19;
const KINDS=['e⁻','p⁺','n⁰','🏏'], MASS={'e⁻':9.109e-31,'p⁺':1.673e-27,'n⁰':1.675e-27,'🏏':0.16}, KEY={'e⁻':'e','p⁺':'p','n⁰':'n','🏏':'b'};
const kindOf=p=>KINDS.includes(p.kind)?p.kind:'e⁻';   // unknown particle → electron
const IDS=['micro','ball','crystal','neutron'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'micro';
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const pw=e=>'10'+String(e).split('').map(ch=>SUP[ch]||ch).join('');
const sci=x=>{ if(!isFinite(x)) return '—'; if(x===0) return '0'; const a=Math.abs(x); if(a>=0.01&&a<1e5) return fmt(x); const e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e); return fmt(m,2)+' × '+pw(e); };
const fL=l=>!isFinite(l)?'—':(l>=1e-12&&l<1e-6)?fmt(l*1e9,4)+' nm':sci(l)+' m';
const SUPD={'⁰':0,'¹':1,'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6,'⁷':7,'⁸':8,'⁹':9};
TB.topic({
id:ID, subj:'phy', ord:17.65, short:"λ = h/p = h/mv",
hint:[],
route:[{re:'broglie|brogli|matter waves?|wave[- ]particle duality|dual nature|davisson|germer|neutron diffraction|electron diffraction|electron microscope|ondas? de materia|dualidad onda|naturaleza dual|difracci[oó]n de (electrones|neutrones)|microscopio electr[oó]nico', kw:'db', s:22}],   // matter-wave words beat Photoelectric, Diffraction and Telescope (microscope)
formula:'λ = h ÷ p = h ÷ (mv) · h = 6.63 × 10⁻³⁴ J·s',
params:{ kind:{l:'p.kind',choice:KINDS}, v:{l:'p.v',u:'m/s',min:1,max:60000000,step:1,kind:'speed'} },
examples:[
  {id:'micro',set:{kind:'e⁻',v:59307676}},
  {id:'ball',set:{kind:'🏏',v:40}},
  {id:'crystal',set:{kind:'e⁻',v:4358206}},
  {id:'neutron',set:{kind:'n⁰',v:2200}}
],
calc(p){ const k=kindOf(p), m=MASS[k], v=Math.max(+p.v||1,1), mom=m*v, lam=H6/mom, KJ=0.5*m*v*v;
  return {k,m,v,mom,lam,KJ,KeV:KJ/QE,ratio:lam/1e-10,wave:lam>1e-12&&lam<1e-8}; },
vals(p,r,ex){ return [[tx('v.k'),tx('k.'+KEY[r.k])],[tx('v.m'),sci(r.m)+' kg'],[tx('v.v'),sci(r.v)+' m/s'],[tx('v.p'),sci(r.mom)+' kg·m/s'],[tx('v.lam'),fL(r.lam)],
  [tx('v.ke'),r.k==='🏏'?sci(r.KJ)+' J':sci(r.KeV)+' eV'],[tx('v.ratio'),sci(r.ratio)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=idOf(ex), k=r.k, out=[], ball=k==='🏏', S=(q,v)=>tx('sw.'+q,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const name=S({'e⁻':'pE','p⁺':'pP','n⁰':'pN','🏏':'pB'}[k]), v=fmt(r.v);
  const lam=fL(r.lam), nm=/nm/.test(lam), ez=s=>{ const m=/10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/.exec(s); if(!m) return ''; const n=m[1].split('').map(ch=>SUPD[ch]!=null?SUPD[ch]:'').join(''); return ' '+S('ez',{e:m[1].replace('⁻',''),n}); };
  out.push(S('in_'+id,{name,v}));
  out.push(S('idea'));
  out.push(S(ball?'planckBall':'planck',{ez:ez('10⁻³⁴'),v,lam,x:nm?' '+S('nmNote'):ez(lam)===ez('10⁻³⁴')?'':ez(lam)}));
  out.push(r.wave?S(id==='micro'?'waveMicro':'wave',{r:sci(r.ratio)})
    :ball||r.lam<1e-12?S(ball?'tinyBall':'tinyPart'):S('long'));
  if(id==='neutron') out.push(S('safe'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const id=idOf(ex);
  return [tx('t1',{k:tx('k.'+KEY[r.k]),m:sci(r.m),v:sci(r.v),p:sci(r.mom),L:fL(r.lam)}),
    tx(r.lam>=1e-12?'t2w':'t2s',{r:sci(r.ratio)}), tx('t3'), tx('t4.'+id,{L:fL(r.lam)})]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink, cy=id==='ball'?320:240;
  sky(c,W,H);
  if(id==='ball'){ c.fillStyle='#43a047'; c.fillRect(0,380,620,160); c.fillStyle='#d7ccc8'; c.fillRect(40,372,560,22); c.fillStyle='#f5f5f5'; for(let k=0;k<3;k++) c.fillRect(566+k*10,286,5,88); c.fillRect(564,284,30,4); }
  if(id==='micro'){ c.fillStyle='#546e7a'; rr(c,22,cy-30,52,60,8); c.fill(); c.fillStyle='#ffb74d'; c.beginPath(); c.arc(70,cy,6,0,7); c.fill();
    [230,390].forEach(x=>{ c.fillStyle='#8d6e63'; rr(c,x-18,cy-62,36,34,6); c.fill(); rr(c,x-18,cy+28,36,34,6); c.fill(); });
    c.fillStyle='#90a4ae'; c.fillRect(552,cy-46,12,92); label(c,tx('c.sample'),558,cy+72,THEME.muted,13); label(c,tx('c.lens'),230,cy+92,THEME.muted,13); }
  if(id==='crystal'||id==='neutron'){ c.fillStyle='#78909c'; for(let i=0;i<5;i++) for(let j=0;j<7;j++){ c.beginPath(); c.arc(480+i*18,cy-60+j*20,5,0,7); c.fill(); }
    const a0=id==='crystal'?-2.27:-0.5, n=id==='crystal'?1:3; c.strokeStyle=THEME.good; c.lineWidth=3;
    for(let k=0;k<n;k++){ const a=a0+(k-(n-1)/2)*0.45, L=done?150:60+90*((t*0.8+k*0.3)%1); c.beginPath(); c.moveTo(480,cy); c.lineTo(480+L*Math.cos(a),cy+L*Math.sin(a)); c.stroke(); }
    label(c,tx('c.crystal'),525,cy+90,THEME.muted,13); }
  if(id==='neutron'){ c.fillStyle='#455a64'; rr(c,16,cy-80,96,160,10); c.fill(); c.fillStyle='rgba(41,182,246,'+(0.5+0.3*Math.sin(done?0:t*4))+')'; rr(c,32,cy-56,64,112,8); c.fill(); label(c,tx('c.reactor'),64,cy+104,THEME.muted,13); }
  // the particle with its wave packet (on-screen wavelength and size grow with log λ; a cricket ball's wave is far too small to draw)
  const x0=id==='neutron'?120:80, x1=id==='ball'?560:470, f=done?0.5:((t*0.22)%1), px=x0+(x1-x0)*f;
  c.strokeStyle=THEME.path; c.lineWidth=1.5; c.setLineDash([4,6]); c.beginPath(); c.moveTo(x0,cy); c.lineTo(x1,cy); c.stroke(); c.setLineDash([]);
  const lg=Math.log10(r.lam), wl=clamp(6+(lg+12)*14,5,60), A=clamp((lg+16)*4,0,24), ph=done?0:t*9;
  if(A>0.5){ c.strokeStyle=THEME.vel; c.lineWidth=2.5; c.beginPath(); for(let dx=-110;dx<=110;dx+=2){ const y=cy+A*Math.exp(-(dx/55)*(dx/55))*Math.sin(2*Math.PI*dx/wl-ph); dx===-110?c.moveTo(px+dx,y):c.lineTo(px+dx,y); } c.stroke(); }
  if(id==='ball'){ c.fillStyle='#c62828'; c.beginPath(); c.arc(px,cy,12,0,7); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1.5; c.beginPath(); c.arc(px,cy,12,-1.2,1.2); c.stroke(); label(c,tx('c.tiny'),300,cy-92,THEME.fric,14); }
  else { c.fillStyle=r.k==='n⁰'?'#9e9e9e':r.k==='p⁺'?'#e53935':THEME.gold; c.beginPath(); c.arc(px,cy,7,0,7); c.fill(); }
  arrow(c,px+16,cy+34,px+56,cy+34,THEME.force,null,3);
  label(c,'λ = '+fL(r.lam),300,cy-56,THEME.vel,16);
  label(c,'v = '+sci(r.v)+' m/s',300,id==='ball'?cy+120:cy+124,THEME.force,14);
  label(c,tx('c.ex.'+id),300,40,ink,15);
  // size ruler: 10⁻⁵ m (top) to 10⁻³⁵ m (bottom), with an atom, a nucleus, light and this λ marked
  const yOf=e=>130+(-5-e)/30*360, rx=770;
  c.fillStyle=THEME.panel; rr(c,640,108,300,404,12); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(rx,yOf(-5)); c.lineTo(rx,yOf(-35)); c.stroke();
  c.save(); c.font='700 12px '+CF; c.textAlign='right'; c.textBaseline='middle'; c.fillStyle=THEME.muted;
  for(let e=-5;e>=-35;e-=5){ c.fillRect(rx-8,yOf(e)-1,16,2); c.fillText(pw(e)+' m',rx-14,yOf(e)); } c.restore();
  [['c.light',-6.3,THEME.gold],['c.atom',-10,THEME.good],['c.nuc',-15,THEME.fric]].forEach(([k,e,cc])=>{ c.fillStyle=cc; c.beginPath(); c.arc(rx,yOf(e),5,0,7); c.fill(); label(c,tx(k),rx+14,yOf(e),cc,12,'left'); });
  const ly=yOf(clamp(lg,-35,-5)); c.fillStyle=THEME.vel; c.fillRect(rx-22,ly-2,44,4);
  label(c,'λ ▶',652,ly,THEME.vel,13,'left');
  readout(c,['λ = h ÷ (mv)','p = '+sci(r.mom)+' kg·m/s','λ = '+fL(r.lam)],640,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{k:tx('k.'+KEY[r.k]),m:sci(r.m),v:sci(r.v)}),steps:['λ = h ÷ (mv)',`p = ${sci(r.m)} × ${sci(r.v)} = ${sci(r.mom)} kg·m/s`,`λ = 6.63 × 10⁻³⁴ ÷ ${sci(r.mom)}`],ans:'λ = '+fL(r.lam)};
  const V=pick([100,144,400,625,900]), q2={q:tx('q2',{V}),steps:['λ = 1.227 ÷ √V nm',`λ = 1.227 ÷ √${V} = 1.227 ÷ ${fmt(Math.sqrt(V))}`],ans:'λ = '+fmt(1.227/Math.sqrt(V),4)+' nm'};
  const m3=pick([0.15,0.16,0.2]), v3=pick([20,25,30,40]), q3={q:tx('q3',{m:m3,v:v3}),steps:['λ = h ÷ (mv)',`λ = 6.63 × 10⁻³⁴ ÷ (${m3} × ${v3})`],ans:'λ = '+sci(H6/(m3*v3))+' m'};
  const v4=pick([1,2,4,5]), q4={q:tx('q4',{v:v4}),steps:['λ = h ÷ (mv)',`λ = 6.63 × 10⁻³⁴ ÷ (9.11 × 10⁻³¹ × ${v4} × 10⁶)`],ans:'λ = '+fmt(0.7274/v4,3)+' nm'};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const K=x.KW||{}, use=v=>nums.forEach(n=>{ if(Math.abs(n.v-v)<1e-9) n.kind='used'; });
  let k=x.has(q,K.ne||[])?'n⁰':x.has(q,K.pr||[])?'p⁺':x.has(q,K.bl||[])?'🏏':x.has(q,K.el||[])?'e⁻':null;
  if(k) setP('kind',k,tx('p.kind')+' = '+tx('k.'+KEY[k]));
  const kk=k||kindOf(x.p), m=MASS[kk];
  // speed written as a × 10ⁿ m/s or a e n m/s
  const sm=q.match(/(\d+(?:\.\d+)?)\s*(?:x|\*)\s*10\s*(?:\^|\*\*)?\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]+|\d+)\s*(?:m\/s|मी\/से|మీ\/సె|மீ\/வி|ಮೀ\/ಸೆ)/)||q.match(/(\d+(?:\.\d+)?)e(\d+)\s*m\/s/);
  if(sm){ const e=/^\d+$/.test(sm[2])?+sm[2]:+sm[2].split('').map(ch=>SUPD[ch]).join(''), v=+sm[1]*Math.pow(10,e); use(+sm[1]); use(10); use(e); nums.forEach(n=>{ if(n.kind==='speed') n.kind='used'; }); setP('v',Math.round(v),'v = '+sci(v)+' m/s'); return; }
  const S=x.byKind('speed'); if(S.length){ S[0].kind='used'; setP('v',Math.round(S[0].v*S[0].f)); return; }
  const V=x.byKind('volt'); if(V.length&&kk!=='🏏'&&kk!=='n⁰'){ V[0].kind='used'; const volts=V[0].v*V[0].f, v=Math.sqrt(2*QE*volts/m); setP('v',Math.round(v),fmt(volts)+' V → v = '+sci(v)+' m/s'); }
},
tests:[
  ["en","de Broglie wavelength in an electron microscope: electrons accelerated through 10 kV","micro",{"kind":"e⁻","v":59307676}],
  ["en","de Broglie wavelength of a cricket ball bowled at 40 m/s","ball",{"kind":"🏏","v":40}],
  ["en","Davisson–Germer experiment: 54 V electrons diffracted by a nickel crystal","crystal",{"kind":"e⁻","v":4358206}],
  ["en","neutron diffraction: thermal neutrons at 2200 m/s from a reactor, de Broglie wavelength","neutron",{"kind":"n⁰","v":2200}],
  ["en","matter waves: a proton at 2 × 10⁶ m/s hitting a crystal","crystal",{"kind":"p⁺","v":2000000}],
  ["es","longitud de onda de De Broglie de una pelota de críquet a 40 m/s","ball",{"kind":"🏏","v":40}],
  ["es","microscopio electrónico: electrones acelerados con 100 V, onda de materia","micro",{"kind":"e⁻","v":5930768}],
  ["hi","दे ब्रॉग्ली तरंगदैर्ध्य: क्रिकेट गेंद 40 m/s","ball",{"kind":"🏏","v":40}],
  ["te","డి బ్రోగ్లీ తరంగదైర్ఘ్యం: రియాక్టర్ నుండి న్యూట్రాన్ వివర్తనం, 2200 m/s","neutron",{"kind":"n⁰","v":2200}],
  ["ta","டி பிராய் அலைநீளம்: எலக்ட்ரான் நுண்ணோக்கி","micro",{"kind":"e⁻"}],
  ["kn","ಡಿ ಬ್ರೋಗ್ಲಿ ತರಂಗದೂರ: ನಿಕ್ಕಲ್ ಹರಳಿನಲ್ಲಿ ಇಲೆಕ್ಟ್ರಾನ್ ವಿವರ್ತನೆ, 54 ವೋಲ್ಟ್","crystal",{"kind":"e⁻","v":4358206}]
],
i18n:{
 en:{
  "sw.pE":"an electron (e⁻)","sw.pP":"a proton (p⁺)","sw.pN":"a neutron (n⁰)","sw.pB":"a cricket ball (160 g)","sw.ez":"(10⁻{e} means: divide by 1 followed by {n} zeros)","sw.nmNote":"(nm: billionths of a metre)","sw.in_micro":"A hospital electron microscope fires {name} at {v} m/s (metres every second).","sw.in_ball":"A bowler sends {name} at {v} m/s (metres every second).","sw.in_crystal":"In a lab, {name} is fired at a crystal at {v} m/s (metres every second).","sw.in_neutron":"A research reactor sends out {name} at {v} m/s (metres every second).","sw.idea":"Every moving thing is also a tiny <b>wave</b>. Its wavelength (the gap between wave crests) = Planck's number ÷ (mass × speed). More mass or more speed means a <b>shorter</b> wave.","sw.planck":"Planck's number is tiny: 6.63 × 10⁻³⁴{ez}. So the wavelength is <b>{lam}</b>{x}.","sw.planckBall":"Planck's number is tiny: 6.63 × 10⁻³⁴{ez}. So the wavelength is 6.63 × 10⁻³⁴ ÷ (0.16 × {v}) ≈ <b>{lam}</b>{x}.","sw.wave":"That is about {r} times the size of an atom, like the gaps between atoms in a crystal. So these particles <b>spread out like waves</b> (diffraction).","sw.waveMicro":"That is about {r} times the size of an atom, like the gaps between atoms in a crystal. So these particles <b>spread out like waves</b> (diffraction), and short waves let the microscope see viruses.","sw.tinyBall":"That is far smaller than an atom, even than a nucleus. Nothing has gaps that small, so the wave can <b>never be noticed</b>: it acts like an ordinary ball.","sw.tinyPart":"That is far smaller than an atom, even than a nucleus. Nothing has gaps that small, so the wave can <b>never be noticed</b>: it acts like an ordinary particle.","sw.long":"That is much longer than the gaps between atoms, so a crystal would not spread it into a pattern.","sw.safe":"Reactors are run only by trained staff behind thick shielding.","sw.try":"Try it: double the speed and watch the blue wavelength λ halve.",
  "name":"Dual Nature: de Broglie Wavelength",
  "fsub":"every moving particle has a matter wave of wavelength λ = h/p = h/(mv); an electron accelerated through V volts has λ = 1.227/√V nm (slow particles, relativity ignored)",
  "idea":"Light behaves as waves and as particles (photons). De Broglie said matter does too: anything with momentum p has a wavelength h/p. For electrons this is about the spacing of atoms, so crystals diffract them. For a ball the wavelength is unimaginably small, so we never notice it.",
  "p.kind":"particle (e⁻ electron, p⁺ proton, n⁰ neutron, 🏏 cricket ball)","p.v":"speed v",
  "ex.micro":"🔬 Electron microscope (hospital lab)","ex.ball":"🏏 Cricket ball","ex.crystal":"💎 Electrons through a crystal (Davisson–Germer)","ex.neutron":"⚛️ Neutron diffraction (research reactor)",
  "k.e":"electron","k.p":"proton","k.n":"neutron","k.b":"cricket ball (0.16 kg)",
  "v.k":"particle","v.m":"mass m","v.v":"speed v","v.p":"momentum p = mv","v.lam":"de Broglie wavelength λ","v.ke":"kinetic energy","v.ratio":"λ ÷ size of an atom (10⁻¹⁰ m)",
  "t1":"A {k} of mass {m} kg at {v} m/s has momentum p = {p} kg·m/s, so λ = h/p = {L}.",
  "t2w":"That is {r} times the size of an atom, close to the gaps between atoms in a crystal, so the particle is diffracted: its wave nature shows.",
  "t2s":"That is only {r} of an atom's size. Nothing has gaps that small, so no diffraction can be seen: the object behaves like an ordinary particle.",
  "t3":"Ask: double the speed. What happens to λ? (p doubles, so λ halves.) Why do we never see a cricket ball spread out like a wave?",
  "t4.micro":"An electron microscope uses electrons of λ = {L}, thousands of times shorter than light, so it can show viruses and parts of cells far too small for an ordinary microscope.",
  "t4.ball":"A ball's wavelength {L} is smaller than a nucleus by a factor of trillions of trillions. Wave effects of everyday objects are real but impossible to notice.",
  "t4.crystal":"Davisson and Germer fired 54 V electrons at a nickel crystal and found a strong reflected beam at 50°, exactly as for waves of λ ≈ 0.167 nm: the first proof that electrons are waves.",
  "t4.neutron":"Slow neutrons from a reactor have λ ≈ {L}, like X-rays, but they are not charged and feel nuclei, so they show where light atoms such as hydrogen sit in a crystal.",
  "q1":"On the board: a {k} of mass {m} kg moves at {v} m/s. Find its de Broglie wavelength. (h = 6.63 × 10⁻³⁴ J·s)",
  "q2":"An electron is accelerated from rest through {V} V. Find its de Broglie wavelength.",
  "q3":"A ball of mass {m} kg moves at {v} m/s. Find its de Broglie wavelength.",
  "q4":"An electron (mass 9.11 × 10⁻³¹ kg) moves at {v} × 10⁶ m/s. Find its de Broglie wavelength.",
  "c.sample":"sample","c.lens":"magnetic lens","c.crystal":"crystal","c.reactor":"reactor","c.tiny":"wave far too small to see",
  "c.light":"visible light","c.atom":"atom","c.nuc":"nucleus",
  "c.ex.micro":"electron microscope","c.ex.ball":"cricket ball","c.ex.crystal":"electrons hit a crystal","c.ex.neutron":"neutron diffraction"
 },
 es:{
  "sw.pE":"un electrón (e⁻)","sw.pP":"un protón (p⁺)","sw.pN":"un neutrón (n⁰)","sw.pB":"una pelota de críquet (160 g)","sw.ez":"(10⁻{e} significa: dividir entre un 1 seguido de {n} ceros)","sw.nmNote":"(nm: milmillonésimas de metro)","sw.in_micro":"Un microscopio electrónico de hospital dispara {name} a {v} m/s (metros cada segundo).","sw.in_ball":"Un lanzador envía {name} a {v} m/s (metros cada segundo).","sw.in_crystal":"En un laboratorio se dispara {name} contra un cristal a {v} m/s (metros cada segundo).","sw.in_neutron":"Un reactor de investigación emite {name} a {v} m/s (metros cada segundo).","sw.idea":"Todo lo que se mueve es también una diminuta <b>onda</b>. Su longitud de onda (la distancia entre crestas) = número de Planck ÷ (masa × rapidez). Más masa o más rapidez significa una onda <b>más corta</b>.","sw.planck":"El número de Planck es diminuto: 6.63 × 10⁻³⁴{ez}. Así que la longitud de onda es <b>{lam}</b>{x}.","sw.planckBall":"El número de Planck es diminuto: 6.63 × 10⁻³⁴{ez}. Así que la longitud de onda es 6.63 × 10⁻³⁴ ÷ (0.16 × {v}) ≈ <b>{lam}</b>{x}.","sw.wave":"Eso es unas {r} veces el tamaño de un átomo, como los huecos entre átomos de un cristal. Así que estas partículas <b>se dispersan como ondas</b> (difracción).","sw.waveMicro":"Eso es unas {r} veces el tamaño de un átomo, como los huecos entre átomos de un cristal. Así que estas partículas <b>se dispersan como ondas</b> (difracción), y las ondas cortas permiten al microscopio ver virus.","sw.tinyBall":"Eso es muchísimo más pequeño que un átomo, incluso que un núcleo. Nada tiene huecos tan pequeños, así que la onda <b>nunca se nota</b>: se comporta como una pelota normal.","sw.tinyPart":"Eso es muchísimo más pequeño que un átomo, incluso que un núcleo. Nada tiene huecos tan pequeños, así que la onda <b>nunca se nota</b>: se comporta como una partícula normal.","sw.long":"Eso es mucho más largo que los huecos entre átomos, así que un cristal no lo dispersaría en un patrón.","sw.safe":"Los reactores solo los maneja personal formado, detrás de un blindaje grueso.","sw.try":"Pruébalo: duplica la rapidez y mira cómo la longitud de onda azul λ se reduce a la mitad.",
  "name":"Naturaleza dual: longitud de onda de De Broglie",
  "fsub":"toda partícula en movimiento tiene una onda de materia de longitud λ = h/p = h/(mv); un electrón acelerado con V voltios tiene λ = 1,227/√V nm (partículas lentas, sin relatividad)",
  "idea":"La luz se comporta como onda y como partícula (fotones). De Broglie dijo que la materia también: todo lo que tiene momento p tiene una longitud de onda h/p. Para los electrones es del orden de la distancia entre átomos, por eso los cristales los difractan. Para una pelota es increíblemente pequeña y nunca la notamos.",
  "p.kind":"partícula (e⁻ electrón, p⁺ protón, n⁰ neutrón, 🏏 pelota de críquet)","p.v":"velocidad v",
  "ex.micro":"🔬 Microscopio electrónico (laboratorio del hospital)","ex.ball":"🏏 Pelota de críquet","ex.crystal":"💎 Electrones a través de un cristal (Davisson–Germer)","ex.neutron":"⚛️ Difracción de neutrones (reactor de investigación)",
  "k.e":"electrón","k.p":"protón","k.n":"neutrón","k.b":"pelota de críquet (0,16 kg)",
  "v.k":"partícula","v.m":"masa m","v.v":"velocidad v","v.p":"momento p = mv","v.lam":"longitud de onda de De Broglie λ","v.ke":"energía cinética","v.ratio":"λ ÷ tamaño de un átomo (10⁻¹⁰ m)",
  "t1":"Un {k} de masa {m} kg a {v} m/s tiene momento p = {p} kg·m/s, así que λ = h/p = {L}.",
  "t2w":"Eso es {r} veces el tamaño de un átomo, parecido a la separación entre átomos de un cristal, así que la partícula se difracta: se ve su naturaleza de onda.",
  "t2s":"Eso es solo {r} del tamaño de un átomo. Nada tiene huecos tan pequeños, así que no se ve difracción: el objeto se comporta como una partícula normal.",
  "t3":"Pregunta: duplica la velocidad. ¿Qué le pasa a λ? (p se duplica, λ se reduce a la mitad.) ¿Por qué nunca vemos una pelota esparcirse como una onda?",
  "t4.micro":"Un microscopio electrónico usa electrones de λ = {L}, miles de veces más corta que la luz, por eso muestra virus y partes de células demasiado pequeñas para un microscopio normal.",
  "t4.ball":"La longitud de onda de la pelota, {L}, es billones de billones de veces menor que un núcleo. Los efectos de onda de los objetos cotidianos existen, pero es imposible notarlos.",
  "t4.crystal":"Davisson y Germer lanzaron electrones de 54 V contra un cristal de níquel y hallaron un haz reflejado intenso a 50°, justo como ondas de λ ≈ 0,167 nm: la primera prueba de que los electrones son ondas.",
  "t4.neutron":"Los neutrones lentos de un reactor tienen λ ≈ {L}, como los rayos X, pero no tienen carga e interactúan con los núcleos, así que muestran dónde están átomos ligeros como el hidrógeno en un cristal.",
  "q1":"En la pizarra: un {k} de masa {m} kg se mueve a {v} m/s. Halla su longitud de onda de De Broglie. (h = 6,63 × 10⁻³⁴ J·s)",
  "q2":"Un electrón parte del reposo y se acelera con {V} V. Halla su longitud de onda de De Broglie.",
  "q3":"Una pelota de {m} kg se mueve a {v} m/s. Halla su longitud de onda de De Broglie.",
  "q4":"Un electrón (masa 9,11 × 10⁻³¹ kg) se mueve a {v} × 10⁶ m/s. Halla su longitud de onda de De Broglie.",
  "c.sample":"muestra","c.lens":"lente magnética","c.crystal":"cristal","c.reactor":"reactor","c.tiny":"onda demasiado pequeña para verse",
  "c.light":"luz visible","c.atom":"átomo","c.nuc":"núcleo",
  "c.ex.micro":"microscopio electrónico","c.ex.ball":"pelota de críquet","c.ex.crystal":"electrones contra un cristal","c.ex.neutron":"difracción de neutrones"
 },
 hi:{
  "sw.pE":"एक इलेक्ट्रॉन (e⁻)","sw.pP":"एक प्रोटॉन (p⁺)","sw.pN":"एक न्यूट्रॉन (n⁰)","sw.pB":"एक क्रिकेट गेंद (160 g)","sw.ez":"(10⁻{e} का अर्थ: 1 के बाद इतने शून्य लगाकर भाग दीजिए: {n})","sw.nmNote":"(nm: मीटर का अरबवाँ भाग)","sw.in_micro":"अस्पताल का एक इलेक्ट्रॉन सूक्ष्मदर्शी {v} m/s (हर सेकंड इतने मीटर) की चाल से यह कण छोड़ता है: {name}।","sw.in_ball":"एक गेंदबाज़ {v} m/s (हर सेकंड इतने मीटर) की चाल से यह फेंकता है: {name}।","sw.in_crystal":"प्रयोगशाला में एक क्रिस्टल पर {v} m/s (हर सेकंड इतने मीटर) की चाल से यह छोड़ा जाता है: {name}।","sw.in_neutron":"एक शोध रिएक्टर {v} m/s (हर सेकंड इतने मीटर) की चाल से यह बाहर भेजता है: {name}।","sw.idea":"हर चलती चीज़ एक छोटी-सी <b>तरंग</b> भी है। उसका तरंगदैर्ध्य (तरंग के शिखरों के बीच की दूरी) = प्लांक की संख्या ÷ (द्रव्यमान × चाल)। ज़्यादा द्रव्यमान या ज़्यादा चाल से तरंग <b>छोटी</b> होती है।","sw.planck":"प्लांक की संख्या बहुत छोटी है: 6.63 × 10⁻³⁴{ez}। इसलिए तरंगदैर्ध्य है <b>{lam}</b>{x}।","sw.planckBall":"प्लांक की संख्या बहुत छोटी है: 6.63 × 10⁻³⁴{ez}। इसलिए तरंगदैर्ध्य है 6.63 × 10⁻³⁴ ÷ (0.16 × {v}) ≈ <b>{lam}</b>{x}।","sw.wave":"यह परमाणु के आकार का लगभग {r} गुना है, क्रिस्टल में परमाणुओं के बीच की दूरी जैसा। इसलिए ये कण <b>तरंगों की तरह फैलते हैं</b> (विवर्तन)।","sw.waveMicro":"यह परमाणु के आकार का लगभग {r} गुना है, क्रिस्टल में परमाणुओं के बीच की दूरी जैसा। इसलिए ये कण <b>तरंगों की तरह फैलते हैं</b> (विवर्तन), और छोटी तरंगों से सूक्ष्मदर्शी वायरस देख पाता है।","sw.tinyBall":"यह परमाणु से, यहाँ तक कि नाभिक से भी, बहुत छोटा है। किसी चीज़ में इतनी छोटी दरारें नहीं होतीं, इसलिए यह तरंग <b>कभी पता नहीं चलती</b>: यह एक साधारण गेंद की तरह व्यवहार करती है।","sw.tinyPart":"यह परमाणु से, यहाँ तक कि नाभिक से भी, बहुत छोटा है। किसी चीज़ में इतनी छोटी दरारें नहीं होतीं, इसलिए यह तरंग <b>कभी पता नहीं चलती</b>: यह एक साधारण कण की तरह व्यवहार करता है।","sw.long":"यह परमाणुओं के बीच की दूरी से बहुत लंबा है, इसलिए क्रिस्टल इसे किसी पैटर्न में नहीं फैलाएगा।","sw.safe":"रिएक्टर केवल प्रशिक्षित कर्मचारी मोटी परिरक्षण दीवारों के पीछे से चलाते हैं।","sw.try":"करके देखिए: चाल दुगुनी कीजिए और नीले तरंगदैर्ध्य λ को आधा होते देखिए।",
  "name":"द्वैत प्रकृति: दे ब्रॉग्ली तरंगदैर्ध्य",
  "fsub":"हर गतिशील कण की एक द्रव्य तरंग होती है, λ = h/p = h/(mv); V वोल्ट से त्वरित इलेक्ट्रॉन के लिए λ = 1.227/√V nm (धीमे कण, आपेक्षिकता नगण्य)",
  "idea":"प्रकाश तरंग की तरह भी व्यवहार करता है और कणों (फोटॉन) की तरह भी। दे ब्रॉग्ली ने कहा कि द्रव्य भी ऐसा ही है: संवेग p वाली हर वस्तु की तरंगदैर्ध्य h/p होती है। इलेक्ट्रॉनों के लिए यह परमाणुओं की दूरी जितनी है, इसलिए क्रिस्टल उनका विवर्तन करते हैं। गेंद के लिए यह कल्पना से भी छोटी है, इसलिए हमें कभी पता नहीं चलता।",
  "p.kind":"कण (e⁻ इलेक्ट्रॉन, p⁺ प्रोटॉन, n⁰ न्यूट्रॉन, 🏏 क्रिकेट गेंद)","p.v":"चाल v",
  "ex.micro":"🔬 इलेक्ट्रॉन सूक्ष्मदर्शी (अस्पताल प्रयोगशाला)","ex.ball":"🏏 क्रिकेट गेंद","ex.crystal":"💎 क्रिस्टल से गुजरते इलेक्ट्रॉन (डेविसन–जर्मर)","ex.neutron":"⚛️ न्यूट्रॉन विवर्तन (अनुसंधान रिएक्टर)",
  "k.e":"इलेक्ट्रॉन","k.p":"प्रोटॉन","k.n":"न्यूट्रॉन","k.b":"क्रिकेट गेंद (0.16 kg)",
  "v.k":"कण","v.m":"द्रव्यमान m","v.v":"चाल v","v.p":"संवेग p = mv","v.lam":"दे ब्रॉग्ली तरंगदैर्ध्य λ","v.ke":"गतिज ऊर्जा","v.ratio":"λ ÷ परमाणु का आकार (10⁻¹⁰ m)",
  "t1":"{m} kg द्रव्यमान का {k} {v} m/s पर चल रहा है, संवेग p = {p} kg·m/s, इसलिए λ = h/p = {L}।",
  "t2w":"यह परमाणु के आकार का {r} गुना है, क्रिस्टल में परमाणुओं की दूरी के लगभग बराबर, इसलिए कण का विवर्तन होता है: उसकी तरंग प्रकृति दिखती है।",
  "t2s":"यह परमाणु के आकार का केवल {r} गुना है। इतने छोटे अंतराल कहीं नहीं होते, इसलिए विवर्तन नहीं दिखता: वस्तु साधारण कण की तरह व्यवहार करती है।",
  "t3":"पूछिए: चाल दोगुनी करें तो λ का क्या होगा? (p दोगुना, λ आधा।) क्रिकेट गेंद तरंग की तरह फैलती क्यों नहीं दिखती?",
  "t4.micro":"इलेक्ट्रॉन सूक्ष्मदर्शी λ = {L} वाले इलेक्ट्रॉन लेता है, जो प्रकाश से हज़ारों गुना छोटी है, इसलिए वह विषाणु और कोशिका के ऐसे भाग दिखाता है जो साधारण सूक्ष्मदर्शी में नहीं दिखते।",
  "t4.ball":"गेंद की तरंगदैर्ध्य {L} नाभिक से भी अरबों-खरबों गुना छोटी है। रोज़ की वस्तुओं के तरंग प्रभाव होते तो हैं, पर उन्हें देख पाना असंभव है।",
  "t4.crystal":"डेविसन और जर्मर ने 54 V के इलेक्ट्रॉन निकेल क्रिस्टल पर डाले और 50° पर प्रबल परावर्तित किरणपुंज पाया, ठीक λ ≈ 0.167 nm की तरंगों जैसा: इलेक्ट्रॉन तरंग हैं, इसका पहला प्रमाण।",
  "t4.neutron":"रिएक्टर के धीमे न्यूट्रॉनों की λ ≈ {L} है, एक्स-किरणों जैसी, पर वे अनावेशित हैं और नाभिक से टकराते हैं, इसलिए क्रिस्टल में हाइड्रोजन जैसे हल्के परमाणुओं की जगह दिखाते हैं।",
  "q1":"बोर्ड पर: {m} kg द्रव्यमान का {k} {v} m/s से चल रहा है। उसकी दे ब्रॉग्ली तरंगदैर्ध्य ज्ञात करें। (h = 6.63 × 10⁻³⁴ J·s)",
  "q2":"एक इलेक्ट्रॉन विराम से {V} V विभवांतर द्वारा त्वरित होता है। उसकी दे ब्रॉग्ली तरंगदैर्ध्य ज्ञात करें।",
  "q3":"{m} kg की गेंद {v} m/s से चल रही है। उसकी दे ब्रॉग्ली तरंगदैर्ध्य ज्ञात करें।",
  "q4":"एक इलेक्ट्रॉन (द्रव्यमान 9.11 × 10⁻³¹ kg) {v} × 10⁶ m/s से चल रहा है। उसकी दे ब्रॉग्ली तरंगदैर्ध्य ज्ञात करें।",
  "c.sample":"नमूना","c.lens":"चुंबकीय लेंस","c.crystal":"क्रिस्टल","c.reactor":"रिएक्टर","c.tiny":"तरंग दिखने के लिए बहुत छोटी",
  "c.light":"दृश्य प्रकाश","c.atom":"परमाणु","c.nuc":"नाभिक",
  "c.ex.micro":"इलेक्ट्रॉन सूक्ष्मदर्शी","c.ex.ball":"क्रिकेट गेंद","c.ex.crystal":"क्रिस्टल पर इलेक्ट्रॉन","c.ex.neutron":"न्यूट्रॉन विवर्तन"
 },
 te:{
  "sw.pE":"ఒక ఎలక్ట్రాన్ (e⁻)","sw.pP":"ఒక ప్రోటాన్ (p⁺)","sw.pN":"ఒక న్యూట్రాన్ (n⁰)","sw.pB":"ఒక క్రికెట్ బంతి (160 g)","sw.ez":"(10⁻{e} అంటే: 1 తర్వాత ఇన్ని సున్నాలు ఉన్న సంఖ్యతో భాగించడం: {n})","sw.nmNote":"(nm: మీటరులో వంద కోట్లో వంతు)","sw.in_micro":"ఆసుపత్రి ఎలక్ట్రాన్ సూక్ష్మదర్శిని సెకనుకు {v} మీటర్ల (m/s) వేగంతో దీన్ని ప్రయోగిస్తుంది: {name}.","sw.in_ball":"ఒక బౌలర్ సెకనుకు {v} మీటర్ల (m/s) వేగంతో దీన్ని విసురుతాడు: {name}.","sw.in_crystal":"ప్రయోగశాలలో ఒక స్ఫటికంపైకి సెకనుకు {v} మీటర్ల (m/s) వేగంతో దీన్ని ప్రయోగిస్తారు: {name}.","sw.in_neutron":"ఒక పరిశోధన రియాక్టర్ సెకనుకు {v} మీటర్ల (m/s) వేగంతో దీన్ని బయటకు పంపుతుంది: {name}.","sw.idea":"కదిలే ప్రతి వస్తువూ ఒక చిన్న <b>తరంగం</b> కూడా. దాని తరంగదైర్ఘ్యం (తరంగ శిఖరాల మధ్య దూరం) = ప్లాంక్ సంఖ్య ÷ (ద్రవ్యరాశి × వేగం). ఎక్కువ ద్రవ్యరాశి లేదా ఎక్కువ వేగం అంటే <b>చిన్న</b> తరంగం.","sw.planck":"ప్లాంక్ సంఖ్య చాలా చిన్నది: 6.63 × 10⁻³⁴{ez}. కాబట్టి తరంగదైర్ఘ్యం <b>{lam}</b>{x}.","sw.planckBall":"ప్లాంక్ సంఖ్య చాలా చిన్నది: 6.63 × 10⁻³⁴{ez}. కాబట్టి తరంగదైర్ఘ్యం 6.63 × 10⁻³⁴ ÷ (0.16 × {v}) ≈ <b>{lam}</b>{x}.","sw.wave":"అది పరమాణువు పరిమాణానికి సుమారు {r} రెట్లు, స్ఫటికంలో పరమాణువుల మధ్య ఖాళీల లాగా. కాబట్టి ఈ కణాలు <b>తరంగాల్లా వ్యాపిస్తాయి</b> (వివర్తనం).","sw.waveMicro":"అది పరమాణువు పరిమాణానికి సుమారు {r} రెట్లు, స్ఫటికంలో పరమాణువుల మధ్య ఖాళీల లాగా. కాబట్టి ఈ కణాలు <b>తరంగాల్లా వ్యాపిస్తాయి</b> (వివర్తనం), చిన్న తరంగాల వల్ల సూక్ష్మదర్శిని వైరస్‌లను చూడగలుగుతుంది.","sw.tinyBall":"అది పరమాణువు కంటే, కేంద్రకం కంటే కూడా చాలా చిన్నది. అంత చిన్న ఖాళీలు దేనికీ ఉండవు, కాబట్టి ఆ తరంగం <b>ఎప్పటికీ గమనించబడదు</b>: అది సాధారణ బంతిలా ప్రవర్తిస్తుంది.","sw.tinyPart":"అది పరమాణువు కంటే, కేంద్రకం కంటే కూడా చాలా చిన్నది. అంత చిన్న ఖాళీలు దేనికీ ఉండవు, కాబట్టి ఆ తరంగం <b>ఎప్పటికీ గమనించబడదు</b>: అది సాధారణ కణంలా ప్రవర్తిస్తుంది.","sw.long":"అది పరమాణువుల మధ్య ఖాళీల కంటే చాలా పొడవు, కాబట్టి స్ఫటికం దాన్ని ఒక నమూనాగా వ్యాపింపజేయదు.","sw.safe":"రియాక్టర్లను శిక్షణ పొందిన సిబ్బంది మాత్రమే మందపాటి రక్షణ కవచం వెనక నుంచి నడుపుతారు.","sw.try":"ప్రయత్నించండి: వేగాన్ని రెట్టింపు చేసి, నీలి తరంగదైర్ఘ్యం λ సగమవడం చూడండి.",
  "name":"ద్వంద్వ స్వభావం: డి బ్రోగ్లీ తరంగదైర్ఘ్యం",
  "fsub":"కదిలే ప్రతి కణానికి ద్రవ్య తరంగం ఉంటుంది, λ = h/p = h/(mv); V వోల్టులతో త్వరణం పొందిన ఎలక్ట్రాన్‌కు λ = 1.227/√V nm (నెమ్మది కణాలు, సాపేక్షత విస్మరించాం)",
  "idea":"కాంతి తరంగంలాగా, కణాల (ఫోటాన్లు) లాగా కూడా ప్రవర్తిస్తుంది. ద్రవ్యం కూడా అంతే అని డి బ్రోగ్లీ చెప్పాడు: ద్రవ్యవేగం p ఉన్న ప్రతిదానికీ తరంగదైర్ఘ్యం h/p. ఎలక్ట్రాన్లకు ఇది పరమాణువుల మధ్య దూరమంత, అందుకే స్ఫటికాలు వాటిని వివర్తనం చేస్తాయి. బంతికి ఇది ఊహించలేనంత చిన్నది, కాబట్టి మనకు ఎప్పుడూ తెలియదు.",
  "p.kind":"కణం (e⁻ ఎలక్ట్రాన్, p⁺ ప్రోటాన్, n⁰ న్యూట్రాన్, 🏏 క్రికెట్ బంతి)","p.v":"వడి v",
  "ex.micro":"🔬 ఎలక్ట్రాన్ సూక్ష్మదర్శిని (ఆసుపత్రి ప్రయోగశాల)","ex.ball":"🏏 క్రికెట్ బంతి","ex.crystal":"💎 స్ఫటికం గుండా ఎలక్ట్రాన్లు (డేవిసన్–జెర్మర్)","ex.neutron":"⚛️ న్యూట్రాన్ వివర్తనం (పరిశోధన రియాక్టర్)",
  "k.e":"ఎలక్ట్రాన్","k.p":"ప్రోటాన్","k.n":"న్యూట్రాన్","k.b":"క్రికెట్ బంతి (0.16 kg)",
  "v.k":"కణం","v.m":"ద్రవ్యరాశి m","v.v":"వడి v","v.p":"ద్రవ్యవేగం p = mv","v.lam":"డి బ్రోగ్లీ తరంగదైర్ఘ్యం λ","v.ke":"గతిజ శక్తి","v.ratio":"λ ÷ పరమాణు పరిమాణం (10⁻¹⁰ m)",
  "t1":"{m} kg ద్రవ్యరాశి గల {k} {v} m/s వడితో కదులుతోంది, ద్రవ్యవేగం p = {p} kg·m/s, కాబట్టి λ = h/p = {L}.",
  "t2w":"ఇది పరమాణువు పరిమాణానికి {r} రెట్లు, స్ఫటికంలో పరమాణువుల మధ్య దూరానికి దగ్గరగా ఉంది, కాబట్టి కణం వివర్తనం చెందుతుంది: దాని తరంగ స్వభావం కనిపిస్తుంది.",
  "t2s":"ఇది పరమాణువు పరిమాణంలో {r} వంతు మాత్రమే. అంత చిన్న ఖాళీలు ఎక్కడా లేవు, కాబట్టి వివర్తనం కనిపించదు: వస్తువు సాధారణ కణంలా ప్రవర్తిస్తుంది.",
  "t3":"అడగండి: వడి రెట్టింపు చేస్తే λ ఏమవుతుంది? (p రెట్టింపు, λ సగం.) క్రికెట్ బంతి తరంగంలా వ్యాపించడం మనకు ఎందుకు కనిపించదు?",
  "t4.micro":"ఎలక్ట్రాన్ సూక్ష్మదర్శిని λ = {L} గల ఎలక్ట్రాన్లను వాడుతుంది, ఇది కాంతి కంటే వేల రెట్లు చిన్నది, కాబట్టి సాధారణ సూక్ష్మదర్శినికి కనిపించని వైరస్‌లు, కణ భాగాలను చూపుతుంది.",
  "t4.ball":"బంతి తరంగదైర్ఘ్యం {L} కేంద్రకం కంటే లక్షల కోట్ల కోట్ల రెట్లు చిన్నది. రోజువారీ వస్తువుల తరంగ ప్రభావాలు ఉన్నా, వాటిని గమనించడం అసాధ్యం.",
  "t4.crystal":"డేవిసన్, జెర్మర్ 54 V ఎలక్ట్రాన్లను నికెల్ స్ఫటికంపై పంపి 50° వద్ద బలమైన పరావర్తన పుంజాన్ని కనుగొన్నారు, సరిగ్గా λ ≈ 0.167 nm తరంగాలకు వలె: ఎలక్ట్రాన్లు తరంగాలు అనడానికి తొలి రుజువు.",
  "t4.neutron":"రియాక్టర్ నుండి వచ్చే నెమ్మది న్యూట్రాన్ల λ ≈ {L}, ఎక్స్-కిరణాల వంటిది, కానీ వాటికి ఆవేశం లేదు, కేంద్రకాలతో చర్య జరుపుతాయి, కాబట్టి స్ఫటికంలో హైడ్రోజన్ వంటి తేలికపాటి పరమాణువుల స్థానం చూపుతాయి.",
  "q1":"బోర్డుపై: {m} kg ద్రవ్యరాశి గల {k} {v} m/s వడితో కదులుతోంది. దాని డి బ్రోగ్లీ తరంగదైర్ఘ్యం కనుగొనండి. (h = 6.63 × 10⁻³⁴ J·s)",
  "q2":"ఒక ఎలక్ట్రాన్ నిశ్చల స్థితి నుండి {V} V తో త్వరణం పొందుతుంది. దాని డి బ్రోగ్లీ తరంగదైర్ఘ్యం కనుగొనండి.",
  "q3":"{m} kg బంతి {v} m/s వడితో కదులుతోంది. దాని డి బ్రోగ్లీ తరంగదైర్ఘ్యం కనుగొనండి.",
  "q4":"ఒక ఎలక్ట్రాన్ (ద్రవ్యరాశి 9.11 × 10⁻³¹ kg) {v} × 10⁶ m/s వడితో కదులుతోంది. దాని డి బ్రోగ్లీ తరంగదైర్ఘ్యం కనుగొనండి.",
  "c.sample":"నమూనా","c.lens":"అయస్కాంత కటకం","c.crystal":"స్ఫటికం","c.reactor":"రియాక్టర్","c.tiny":"చూడలేనంత చిన్న తరంగం",
  "c.light":"దృశ్య కాంతి","c.atom":"పరమాణువు","c.nuc":"కేంద్రకం",
  "c.ex.micro":"ఎలక్ట్రాన్ సూక్ష్మదర్శిని","c.ex.ball":"క్రికెట్ బంతి","c.ex.crystal":"స్ఫటికంపై ఎలక్ట్రాన్లు","c.ex.neutron":"న్యూట్రాన్ వివర్తనం"
 },
 ta:{
  "sw.pE":"ஓர் எலக்ட்ரான் (e⁻)","sw.pP":"ஒரு புரோட்டான் (p⁺)","sw.pN":"ஒரு நியூட்ரான் (n⁰)","sw.pB":"ஒரு கிரிக்கெட் பந்து (160 g)","sw.ez":"(10⁻{e} என்றால்: 1 க்குப் பின் இத்தனை பூஜ்ஜியங்கள் உள்ள எண்ணால் வகுத்தல்: {n})","sw.nmNote":"(nm: மீட்டரின் நூறு கோடியில் ஒரு பங்கு)","sw.in_micro":"மருத்துவமனை எலக்ட்ரான் நுண்ணோக்கி விநாடிக்கு {v} மீட்டர் (m/s) வேகத்தில் இதைச் செலுத்துகிறது: {name}.","sw.in_ball":"ஒரு பந்துவீச்சாளர் விநாடிக்கு {v} மீட்டர் (m/s) வேகத்தில் இதை வீசுகிறார்: {name}.","sw.in_crystal":"ஆய்வகத்தில் ஒரு படிகத்தின் மீது விநாடிக்கு {v} மீட்டர் (m/s) வேகத்தில் இது செலுத்தப்படுகிறது: {name}.","sw.in_neutron":"ஓர் ஆய்வு அணு உலை விநாடிக்கு {v} மீட்டர் (m/s) வேகத்தில் இதை வெளியே அனுப்புகிறது: {name}.","sw.idea":"நகரும் ஒவ்வொரு பொருளும் ஒரு சிறிய <b>அலை</b>யும் கூட. அதன் அலைநீளம் (அலை முகடுகளுக்கு இடையிலான தூரம்) = பிளாங்க் எண் ÷ (நிறை × வேகம்). அதிக நிறை அல்லது அதிக வேகம் என்றால் <b>குறுகிய</b> அலை.","sw.planck":"பிளாங்க் எண் மிகச் சிறியது: 6.63 × 10⁻³⁴{ez}. எனவே அலைநீளம் <b>{lam}</b>{x}.","sw.planckBall":"பிளாங்க் எண் மிகச் சிறியது: 6.63 × 10⁻³⁴{ez}. எனவே அலைநீளம் 6.63 × 10⁻³⁴ ÷ (0.16 × {v}) ≈ <b>{lam}</b>{x}.","sw.wave":"அது ஓர் அணுவின் அளவைப் போலச் சுமார் {r} மடங்கு, படிகத்தில் அணுக்களுக்கு இடையிலான இடைவெளிகள் போல. எனவே இந்தத் துகள்கள் <b>அலைகளைப் போலப் பரவுகின்றன</b> (விளிம்பு விளைவு).","sw.waveMicro":"அது ஓர் அணுவின் அளவைப் போலச் சுமார் {r} மடங்கு, படிகத்தில் அணுக்களுக்கு இடையிலான இடைவெளிகள் போல. எனவே இந்தத் துகள்கள் <b>அலைகளைப் போலப் பரவுகின்றன</b> (விளிம்பு விளைவு); குறுகிய அலைகளால் நுண்ணோக்கி வைரஸ்களைப் பார்க்க முடிகிறது.","sw.tinyBall":"அது அணுவை விட, உட்கருவை விடவும் மிக மிகச் சிறியது. அவ்வளவு சிறிய இடைவெளிகள் எதிலும் இல்லை, எனவே அந்த அலை <b>ஒருபோதும் கவனிக்கப்படாது</b>: அது ஒரு சாதாரணப் பந்து போல நடந்துகொள்கிறது.","sw.tinyPart":"அது அணுவை விட, உட்கருவை விடவும் மிக மிகச் சிறியது. அவ்வளவு சிறிய இடைவெளிகள் எதிலும் இல்லை, எனவே அந்த அலை <b>ஒருபோதும் கவனிக்கப்படாது</b>: அது ஒரு சாதாரணத் துகள் போல நடந்துகொள்கிறது.","sw.long":"அது அணுக்களுக்கு இடையிலான இடைவெளிகளை விட மிக நீளமானது, எனவே ஒரு படிகம் அதை ஒரு வடிவமைப்பாகப் பரப்பாது.","sw.safe":"அணு உலைகளைப் பயிற்சி பெற்ற பணியாளர்கள் மட்டுமே தடிமனான கவசத்துக்குப் பின்னால் இருந்து இயக்குகிறார்கள்.","sw.try":"முயன்று பாருங்கள்: வேகத்தை இரட்டிப்பாக்கி, நீல அலைநீளம் λ பாதியாவதைப் பாருங்கள்.",
  "name":"இரட்டைத் தன்மை: டி பிராய் அலைநீளம்",
  "fsub":"இயங்கும் ஒவ்வொரு துகளுக்கும் பருப்பொருள் அலை உண்டு, λ = h/p = h/(mv); V வோல்ட்டால் முடுக்கப்பட்ட எலக்ட்ரானுக்கு λ = 1.227/√V nm (மெதுவான துகள்கள், சார்பியல் புறக்கணிக்கப்பட்டது)",
  "idea":"ஒளி அலையாகவும் துகளாகவும் (ஃபோட்டான்) நடந்துகொள்கிறது. பருப்பொருளும் அப்படியே என்றார் டி பிராய்: உந்தம் p உள்ள எதற்கும் அலைநீளம் h/p. எலக்ட்ரான்களுக்கு இது அணுக்களுக்கு இடையிலான தொலைவு அளவு, அதனால் படிகங்கள் அவற்றை விளிம்பு விளைவு செய்கின்றன. பந்துக்கு இது கற்பனைக்கு எட்டாத அளவு சிறியது, அதனால் நாம் உணர்வதில்லை.",
  "p.kind":"துகள் (e⁻ எலக்ட்ரான், p⁺ புரோட்டான், n⁰ நியூட்ரான், 🏏 கிரிக்கெட் பந்து)","p.v":"வேகம் v",
  "ex.micro":"🔬 எலக்ட்ரான் நுண்ணோக்கி (மருத்துவமனை ஆய்வகம்)","ex.ball":"🏏 கிரிக்கெட் பந்து","ex.crystal":"💎 படிகத்தின் வழியே எலக்ட்ரான்கள் (டேவிசன்–ஜெர்மர்)","ex.neutron":"⚛️ நியூட்ரான் விளிம்பு விளைவு (ஆய்வு அணு உலை)",
  "k.e":"எலக்ட்ரான்","k.p":"புரோட்டான்","k.n":"நியூட்ரான்","k.b":"கிரிக்கெட் பந்து (0.16 kg)",
  "v.k":"துகள்","v.m":"நிறை m","v.v":"வேகம் v","v.p":"உந்தம் p = mv","v.lam":"டி பிராய் அலைநீளம் λ","v.ke":"இயக்க ஆற்றல்","v.ratio":"λ ÷ அணுவின் அளவு (10⁻¹⁰ m)",
  "t1":"{m} kg நிறையுள்ள {k} {v} m/s வேகத்தில் செல்கிறது, உந்தம் p = {p} kg·m/s, எனவே λ = h/p = {L}.",
  "t2w":"இது அணுவின் அளவைப் போல் {r} மடங்கு, படிகத்தில் அணுக்களுக்கு இடையிலான தொலைவுக்கு அருகில்; எனவே துகள் விளிம்பு விளைவு அடைகிறது: அதன் அலைத் தன்மை தெரிகிறது.",
  "t2s":"இது அணுவின் அளவில் {r} பங்கு மட்டுமே. அவ்வளவு சிறிய இடைவெளிகள் எங்கும் இல்லை, எனவே விளிம்பு விளைவு தெரியாது: பொருள் சாதாரணத் துகளாக நடந்துகொள்கிறது.",
  "t3":"கேளுங்கள்: வேகத்தை இரட்டிப்பாக்கினால் λ என்னவாகும்? (p இரட்டிப்பு, λ பாதி.) கிரிக்கெட் பந்து அலையாகப் பரவுவது ஏன் நமக்குத் தெரிவதில்லை?",
  "t4.micro":"எலக்ட்ரான் நுண்ணோக்கி λ = {L} உள்ள எலக்ட்ரான்களைப் பயன்படுத்துகிறது; இது ஒளியை விட ஆயிரக்கணக்கான மடங்கு சிறியது, எனவே சாதாரண நுண்ணோக்கியில் தெரியாத வைரஸ்களையும் செல் பகுதிகளையும் காட்டுகிறது.",
  "t4.ball":"பந்தின் அலைநீளம் {L} உட்கருவை விடப் பல கோடி கோடி மடங்கு சிறியது. அன்றாடப் பொருள்களின் அலை விளைவுகள் உண்மைதான், ஆனால் கவனிக்க இயலாது.",
  "t4.crystal":"டேவிசனும் ஜெர்மரும் 54 V எலக்ட்ரான்களை நிக்கல் படிகத்தின் மீது செலுத்தி 50° இல் வலுவான எதிரொளிப்புக் கற்றையைக் கண்டனர், λ ≈ 0.167 nm அலைகளுக்கு எதிர்பார்ப்பது போலவே: எலக்ட்ரான்கள் அலைகள் என்பதற்கான முதல் சான்று.",
  "t4.neutron":"அணு உலையிலிருந்து வரும் மெதுவான நியூட்ரான்களின் λ ≈ {L}, எக்ஸ்-கதிர் போல; ஆனால் அவற்றுக்கு மின்னூட்டம் இல்லை, உட்கருக்களுடன் வினைபுரிகின்றன, எனவே படிகத்தில் ஹைட்ரஜன் போன்ற லேசான அணுக்களின் இடத்தைக் காட்டுகின்றன.",
  "q1":"பலகையில்: {m} kg நிறையுள்ள {k} {v} m/s வேகத்தில் செல்கிறது. அதன் டி பிராய் அலைநீளத்தைக் காண்க. (h = 6.63 × 10⁻³⁴ J·s)",
  "q2":"ஒரு எலக்ட்ரான் ஓய்வு நிலையிலிருந்து {V} V ஆல் முடுக்கப்படுகிறது. அதன் டி பிராய் அலைநீளத்தைக் காண்க.",
  "q3":"{m} kg பந்து {v} m/s வேகத்தில் செல்கிறது. அதன் டி பிராய் அலைநீளத்தைக் காண்க.",
  "q4":"ஒரு எலக்ட்ரான் (நிறை 9.11 × 10⁻³¹ kg) {v} × 10⁶ m/s வேகத்தில் செல்கிறது. அதன் டி பிராய் அலைநீளத்தைக் காண்க.",
  "c.sample":"மாதிரி","c.lens":"காந்த லென்ஸ்","c.crystal":"படிகம்","c.reactor":"அணு உலை","c.tiny":"காண முடியாத அளவு சிறிய அலை",
  "c.light":"கட்புலனாகும் ஒளி","c.atom":"அணு","c.nuc":"உட்கரு",
  "c.ex.micro":"எலக்ட்ரான் நுண்ணோக்கி","c.ex.ball":"கிரிக்கெட் பந்து","c.ex.crystal":"படிகத்தில் எலக்ட்ரான்கள்","c.ex.neutron":"நியூட்ரான் விளிம்பு விளைவு"
 },
 kn:{
  "sw.pE":"ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ (e⁻)","sw.pP":"ಒಂದು ಪ್ರೋಟಾನ್ (p⁺)","sw.pN":"ಒಂದು ನ್ಯೂಟ್ರಾನ್ (n⁰)","sw.pB":"ಒಂದು ಕ್ರಿಕೆಟ್ ಚೆಂಡು (160 g)","sw.ez":"(10⁻{e} ಎಂದರೆ: 1 ರ ನಂತರ ಇಷ್ಟು ಸೊನ್ನೆಗಳಿರುವ ಸಂಖ್ಯೆಯಿಂದ ಭಾಗಿಸುವುದು: {n})","sw.nmNote":"(nm: ಮೀಟರಿನ ನೂರು ಕೋಟಿಯಲ್ಲೊಂದು ಭಾಗ)","sw.in_micro":"ಆಸ್ಪತ್ರೆಯ ಎಲೆಕ್ಟ್ರಾನ್ ಸೂಕ್ಷ್ಮದರ್ಶಕ ಸೆಕೆಂಡಿಗೆ {v} ಮೀಟರ್ (m/s) ವೇಗದಲ್ಲಿ ಇದನ್ನು ಹಾರಿಸುತ್ತದೆ: {name}.","sw.in_ball":"ಒಬ್ಬ ಬೌಲರ್ ಸೆಕೆಂಡಿಗೆ {v} ಮೀಟರ್ (m/s) ವೇಗದಲ್ಲಿ ಇದನ್ನು ಎಸೆಯುತ್ತಾನೆ: {name}.","sw.in_crystal":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಒಂದು ಹರಳಿನ ಮೇಲೆ ಸೆಕೆಂಡಿಗೆ {v} ಮೀಟರ್ (m/s) ವೇಗದಲ್ಲಿ ಇದನ್ನು ಹಾರಿಸಲಾಗುತ್ತದೆ: {name}.","sw.in_neutron":"ಒಂದು ಸಂಶೋಧನಾ ರಿಯಾಕ್ಟರ್ ಸೆಕೆಂಡಿಗೆ {v} ಮೀಟರ್ (m/s) ವೇಗದಲ್ಲಿ ಇದನ್ನು ಹೊರಗೆ ಕಳುಹಿಸುತ್ತದೆ: {name}.","sw.idea":"ಚಲಿಸುವ ಪ್ರತಿ ವಸ್ತುವೂ ಒಂದು ಚಿಕ್ಕ <b>ತರಂಗ</b> ಕೂಡ. ಅದರ ತರಂಗದೂರ (ತರಂಗದ ಶಿಖರಗಳ ನಡುವಿನ ದೂರ) = ಪ್ಲಾಂಕ್ ಸಂಖ್ಯೆ ÷ (ರಾಶಿ × ವೇಗ). ಹೆಚ್ಚು ರಾಶಿ ಅಥವಾ ಹೆಚ್ಚು ವೇಗ ಎಂದರೆ <b>ಚಿಕ್ಕ</b> ತರಂಗ.","sw.planck":"ಪ್ಲಾಂಕ್ ಸಂಖ್ಯೆ ತುಂಬಾ ಚಿಕ್ಕದು: 6.63 × 10⁻³⁴{ez}. ಆದ್ದರಿಂದ ತರಂಗದೂರ <b>{lam}</b>{x}.","sw.planckBall":"ಪ್ಲಾಂಕ್ ಸಂಖ್ಯೆ ತುಂಬಾ ಚಿಕ್ಕದು: 6.63 × 10⁻³⁴{ez}. ಆದ್ದರಿಂದ ತರಂಗದೂರ 6.63 × 10⁻³⁴ ÷ (0.16 × {v}) ≈ <b>{lam}</b>{x}.","sw.wave":"ಅದು ಪರಮಾಣುವಿನ ಗಾತ್ರದ ಸುಮಾರು {r} ಪಟ್ಟು, ಹರಳಿನಲ್ಲಿ ಪರಮಾಣುಗಳ ನಡುವಿನ ಅಂತರಗಳಂತೆ. ಆದ್ದರಿಂದ ಈ ಕಣಗಳು <b>ತರಂಗಗಳಂತೆ ಹರಡುತ್ತವೆ</b> (ವಿವರ್ತನೆ).","sw.waveMicro":"ಅದು ಪರಮಾಣುವಿನ ಗಾತ್ರದ ಸುಮಾರು {r} ಪಟ್ಟು, ಹರಳಿನಲ್ಲಿ ಪರಮಾಣುಗಳ ನಡುವಿನ ಅಂತರಗಳಂತೆ. ಆದ್ದರಿಂದ ಈ ಕಣಗಳು <b>ತರಂಗಗಳಂತೆ ಹರಡುತ್ತವೆ</b> (ವಿವರ್ತನೆ), ಮತ್ತು ಚಿಕ್ಕ ತರಂಗಗಳಿಂದ ಸೂಕ್ಷ್ಮದರ್ಶಕ ವೈರಸ್‌ಗಳನ್ನು ನೋಡಬಲ್ಲದು.","sw.tinyBall":"ಅದು ಪರಮಾಣುವಿಗಿಂತ, ನ್ಯೂಕ್ಲಿಯಸ್‌ಗಿಂತಲೂ ತುಂಬಾ ಚಿಕ್ಕದು. ಅಷ್ಟು ಚಿಕ್ಕ ಅಂತರಗಳು ಯಾವುದರಲ್ಲೂ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಆ ತರಂಗ <b>ಎಂದಿಗೂ ಗಮನಕ್ಕೆ ಬರುವುದಿಲ್ಲ</b>: ಅದು ಸಾಮಾನ್ಯ ಚೆಂಡಿನಂತೆ ವರ್ತಿಸುತ್ತದೆ.","sw.tinyPart":"ಅದು ಪರಮಾಣುವಿಗಿಂತ, ನ್ಯೂಕ್ಲಿಯಸ್‌ಗಿಂತಲೂ ತುಂಬಾ ಚಿಕ್ಕದು. ಅಷ್ಟು ಚಿಕ್ಕ ಅಂತರಗಳು ಯಾವುದರಲ್ಲೂ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಆ ತರಂಗ <b>ಎಂದಿಗೂ ಗಮನಕ್ಕೆ ಬರುವುದಿಲ್ಲ</b>: ಅದು ಸಾಮಾನ್ಯ ಕಣದಂತೆ ವರ್ತಿಸುತ್ತದೆ.","sw.long":"ಅದು ಪರಮಾಣುಗಳ ನಡುವಿನ ಅಂತರಗಳಿಗಿಂತ ತುಂಬಾ ಉದ್ದ, ಆದ್ದರಿಂದ ಹರಳು ಅದನ್ನು ಒಂದು ವಿನ್ಯಾಸವಾಗಿ ಹರಡುವುದಿಲ್ಲ.","sw.safe":"ರಿಯಾಕ್ಟರ್‌ಗಳನ್ನು ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿ ಮಾತ್ರ ದಪ್ಪ ರಕ್ಷಾಕವಚದ ಹಿಂದಿನಿಂದ ನಡೆಸುತ್ತಾರೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ವೇಗವನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿ, ನೀಲಿ ತರಂಗದೂರ λ ಅರ್ಧವಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ದ್ವಿಸ್ವಭಾವ: ಡಿ ಬ್ರೋಗ್ಲಿ ತರಂಗದೂರ",
  "fsub":"ಚಲಿಸುವ ಪ್ರತಿ ಕಣಕ್ಕೂ ದ್ರವ್ಯ ತರಂಗವಿದೆ, λ = h/p = h/(mv); V ವೋಲ್ಟ್‌ನಿಂದ ವೇಗೋತ್ಕರ್ಷಗೊಂಡ ಇಲೆಕ್ಟ್ರಾನ್‌ಗೆ λ = 1.227/√V nm (ನಿಧಾನ ಕಣಗಳು, ಸಾಪೇಕ್ಷತೆ ಕಡೆಗಣಿಸಲಾಗಿದೆ)",
  "idea":"ಬೆಳಕು ತರಂಗದಂತೆಯೂ ಕಣಗಳಂತೆಯೂ (ಫೋಟಾನ್) ವರ್ತಿಸುತ್ತದೆ. ದ್ರವ್ಯವೂ ಹಾಗೆಯೇ ಎಂದು ಡಿ ಬ್ರೋಗ್ಲಿ ಹೇಳಿದರು: ಸಂವೇಗ p ಇರುವ ಎಲ್ಲದಕ್ಕೂ ತರಂಗದೂರ h/p. ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಗೆ ಇದು ಪರಮಾಣುಗಳ ನಡುವಿನ ಅಂತರದಷ್ಟು, ಆದ್ದರಿಂದ ಹರಳುಗಳು ಅವುಗಳನ್ನು ವಿವರ್ತಿಸುತ್ತವೆ. ಚೆಂಡಿಗೆ ಇದು ಊಹಿಸಲಾಗದಷ್ಟು ಚಿಕ್ಕದು, ಹಾಗಾಗಿ ನಮಗೆ ತಿಳಿಯುವುದೇ ಇಲ್ಲ.",
  "p.kind":"ಕಣ (e⁻ ಇಲೆಕ್ಟ್ರಾನ್, p⁺ ಪ್ರೋಟಾನ್, n⁰ ನ್ಯೂಟ್ರಾನ್, 🏏 ಕ್ರಿಕೆಟ್ ಚೆಂಡು)","p.v":"ವೇಗ v",
  "ex.micro":"🔬 ಇಲೆಕ್ಟ್ರಾನ್ ಸೂಕ್ಷ್ಮದರ್ಶಕ (ಆಸ್ಪತ್ರೆ ಪ್ರಯೋಗಾಲಯ)","ex.ball":"🏏 ಕ್ರಿಕೆಟ್ ಚೆಂಡು","ex.crystal":"💎 ಹರಳಿನ ಮೂಲಕ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು (ಡೇವಿಸನ್–ಜರ್ಮರ್)","ex.neutron":"⚛️ ನ್ಯೂಟ್ರಾನ್ ವಿವರ್ತನೆ (ಸಂಶೋಧನಾ ರಿಯಾಕ್ಟರ್)",
  "k.e":"ಇಲೆಕ್ಟ್ರಾನ್","k.p":"ಪ್ರೋಟಾನ್","k.n":"ನ್ಯೂಟ್ರಾನ್","k.b":"ಕ್ರಿಕೆಟ್ ಚೆಂಡು (0.16 kg)",
  "v.k":"ಕಣ","v.m":"ರಾಶಿ m","v.v":"ವೇಗ v","v.p":"ಸಂವೇಗ p = mv","v.lam":"ಡಿ ಬ್ರೋಗ್ಲಿ ತರಂಗದೂರ λ","v.ke":"ಚಲನ ಶಕ್ತಿ","v.ratio":"λ ÷ ಪರಮಾಣುವಿನ ಗಾತ್ರ (10⁻¹⁰ m)",
  "t1":"{m} kg ರಾಶಿಯ {k} {v} m/s ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತಿದೆ, ಸಂವೇಗ p = {p} kg·m/s, ಆದ್ದರಿಂದ λ = h/p = {L}.",
  "t2w":"ಇದು ಪರಮಾಣುವಿನ ಗಾತ್ರದ {r} ಪಟ್ಟು, ಹರಳಿನಲ್ಲಿ ಪರಮಾಣುಗಳ ನಡುವಿನ ಅಂತರಕ್ಕೆ ಹತ್ತಿರ; ಆದ್ದರಿಂದ ಕಣ ವಿವರ್ತನೆಗೊಳ್ಳುತ್ತದೆ: ಅದರ ತರಂಗ ಸ್ವಭಾವ ಕಾಣುತ್ತದೆ.",
  "t2s":"ಇದು ಪರಮಾಣುವಿನ ಗಾತ್ರದ ಕೇವಲ {r} ಪಟ್ಟು. ಅಷ್ಟು ಚಿಕ್ಕ ಅಂತರಗಳು ಎಲ್ಲೂ ಇಲ್ಲ, ಆದ್ದರಿಂದ ವಿವರ್ತನೆ ಕಾಣುವುದಿಲ್ಲ: ವಸ್ತು ಸಾಮಾನ್ಯ ಕಣದಂತೆ ವರ್ತಿಸುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ವೇಗ ಎರಡರಷ್ಟು ಮಾಡಿದರೆ λ ಏನಾಗುತ್ತದೆ? (p ಎರಡರಷ್ಟು, λ ಅರ್ಧ.) ಕ್ರಿಕೆಟ್ ಚೆಂಡು ತರಂಗದಂತೆ ಹರಡುವುದು ನಮಗೆ ಏಕೆ ಕಾಣುವುದಿಲ್ಲ?",
  "t4.micro":"ಇಲೆಕ್ಟ್ರಾನ್ ಸೂಕ್ಷ್ಮದರ್ಶಕ λ = {L} ಇರುವ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಬಳಸುತ್ತದೆ, ಇದು ಬೆಳಕಿಗಿಂತ ಸಾವಿರಾರು ಪಟ್ಟು ಚಿಕ್ಕದು; ಆದ್ದರಿಂದ ಸಾಮಾನ್ಯ ಸೂಕ್ಷ್ಮದರ್ಶಕಕ್ಕೆ ಕಾಣದ ವೈರಸ್‌ಗಳು, ಜೀವಕೋಶದ ಭಾಗಗಳನ್ನು ತೋರಿಸುತ್ತದೆ.",
  "t4.ball":"ಚೆಂಡಿನ ತರಂಗದೂರ {L} ಬೀಜಕೇಂದ್ರಕ್ಕಿಂತ ಕೋಟಿ ಕೋಟಿ ಪಟ್ಟು ಚಿಕ್ಕದು. ದಿನನಿತ್ಯದ ವಸ್ತುಗಳ ತರಂಗ ಪರಿಣಾಮಗಳು ಇದ್ದರೂ ಅವನ್ನು ಗಮನಿಸುವುದು ಅಸಾಧ್ಯ.",
  "t4.crystal":"ಡೇವಿಸನ್ ಮತ್ತು ಜರ್ಮರ್ 54 V ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ನಿಕ್ಕಲ್ ಹರಳಿನ ಮೇಲೆ ಹಾರಿಸಿ 50° ನಲ್ಲಿ ಪ್ರಬಲ ಪ್ರತಿಫಲಿತ ಕಿರಣಪುಂಜ ಕಂಡರು, λ ≈ 0.167 nm ತರಂಗಗಳಿಗೆ ನಿರೀಕ್ಷಿಸಿದಂತೆಯೇ: ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ತರಂಗಗಳು ಎಂಬುದಕ್ಕೆ ಮೊದಲ ಪುರಾವೆ.",
  "t4.neutron":"ರಿಯಾಕ್ಟರ್‌ನ ನಿಧಾನ ನ್ಯೂಟ್ರಾನ್‌ಗಳ λ ≈ {L}, ಎಕ್ಸ್-ಕಿರಣಗಳಂತೆ; ಆದರೆ ಅವಕ್ಕೆ ಆವೇಶವಿಲ್ಲ, ಬೀಜಕೇಂದ್ರಗಳೊಂದಿಗೆ ವರ್ತಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಹರಳಿನಲ್ಲಿ ಹೈಡ್ರೋಜನ್‌ನಂತಹ ಹಗುರ ಪರಮಾಣುಗಳ ಸ್ಥಾನ ತೋರಿಸುತ್ತವೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} kg ರಾಶಿಯ {k} {v} m/s ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತಿದೆ. ಅದರ ಡಿ ಬ್ರೋಗ್ಲಿ ತರಂಗದೂರ ಕಂಡುಹಿಡಿಯಿರಿ. (h = 6.63 × 10⁻³⁴ J·s)",
  "q2":"ಒಂದು ಇಲೆಕ್ಟ್ರಾನ್ ವಿರಾಮದಿಂದ {V} V ಮೂಲಕ ವೇಗೋತ್ಕರ್ಷಗೊಳ್ಳುತ್ತದೆ. ಅದರ ಡಿ ಬ್ರೋಗ್ಲಿ ತರಂಗದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"{m} kg ಚೆಂಡು {v} m/s ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತಿದೆ. ಅದರ ಡಿ ಬ್ರೋಗ್ಲಿ ತರಂಗದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ಇಲೆಕ್ಟ್ರಾನ್ (ರಾಶಿ 9.11 × 10⁻³¹ kg) {v} × 10⁶ m/s ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತಿದೆ. ಅದರ ಡಿ ಬ್ರೋಗ್ಲಿ ತರಂಗದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "c.sample":"ಮಾದರಿ","c.lens":"ಕಾಂತೀಯ ಮಸೂರ","c.crystal":"ಹರಳು","c.reactor":"ರಿಯಾಕ್ಟರ್","c.tiny":"ಕಾಣಲಾಗದಷ್ಟು ಚಿಕ್ಕ ತರಂಗ",
  "c.light":"ಗೋಚರ ಬೆಳಕು","c.atom":"ಪರಮಾಣು","c.nuc":"ಬೀಜಕೇಂದ್ರ",
  "c.ex.micro":"ಇಲೆಕ್ಟ್ರಾನ್ ಸೂಕ್ಷ್ಮದರ್ಶಕ","c.ex.ball":"ಕ್ರಿಕೆಟ್ ಚೆಂಡು","c.ex.crystal":"ಹರಳಿನ ಮೇಲೆ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು","c.ex.neutron":"ನ್ಯೂಟ್ರಾನ್ ವಿವರ್ತನೆ"
 }
},
kw:{
  en:{law:["de broglie","debroglie","matter wave","wave-particle","dual nature","davisson","germer"],
    ex:{micro:["electron microscope","microscope"],ball:["cricket ball","bowled"],crystal:["nickel","crystal","davisson","germer"],neutron:["neutron diffraction","thermal neutron","reactor","neutrons"]},
    param:{v:["speed"]},
    db:["de broglie","debroglie","matter wave","dual nature"],
    el:["electron"],pr:["proton"],ne:["neutron"],bl:["ball"]},
  es:{law:["de broglie","onda de materia","ondas de materia","dualidad onda","naturaleza dual"],
    ex:{micro:["microscopio electrónico","microscopio","virus"],ball:["pelota de críquet","críquet"],crystal:["níquel","cristal"],neutron:["difracción de neutrones","neutrones térmicos","reactor"]},
    param:{v:["velocidad"]},
    db:["de broglie","onda de materia","ondas de materia","naturaleza dual"],
    el:["electrón","electrones"],pr:["protón"],ne:["neutrón","neutrones"],bl:["pelota"]},
  hi:{law:["दे ब्रॉग्ली","डी ब्रॉग्ली","द्रव्य तरंग","द्वैत प्रकृति","डेविसन"],
    ex:{micro:["इलेक्ट्रॉन सूक्ष्मदर्शी","सूक्ष्मदर्शी"],ball:["क्रिकेट गेंद","क्रिकेट"],crystal:["निकेल","क्रिस्टल"],neutron:["न्यूट्रॉन विवर्तन","रिएक्टर"]},
    param:{v:["चाल","वेग"]},
    db:["दे ब्रॉग्ली","डी ब्रॉग्ली","द्रव्य तरंग","द्वैत प्रकृति"],
    el:["इलेक्ट्रॉन"],pr:["प्रोटॉन"],ne:["न्यूट्रॉन"],bl:["गेंद"]},
  te:{law:["డి బ్రోగ్లీ","డిబ్రోగ్లీ","ద్రవ్య తరంగ","ద్వంద్వ స్వభావ","డేవిసన్"],
    ex:{micro:["ఎలక్ట్రాన్ సూక్ష్మదర్శిని","సూక్ష్మదర్శిని"],ball:["క్రికెట్ బంతి","క్రికెట్"],crystal:["నికెల్","స్ఫటిక"],neutron:["న్యూట్రాన్ వివర్తన","రియాక్టర్"]},
    param:{v:["వడి","వేగ"]},
    db:["డి బ్రోగ్లీ","డిబ్రోగ్లీ","ద్రవ్య తరంగ","ద్వంద్వ స్వభావ"],
    el:["ఎలక్ట్రాన్"],pr:["ప్రోటాన్"],ne:["న్యూట్రాన్"],bl:["బంతి"]},
  ta:{law:["டி பிராய்","டி பிராக்ளி","பருப்பொருள் அலை","இரட்டைத் தன்மை","டேவிசன்"],
    ex:{micro:["எலக்ட்ரான் நுண்ணோக்கி","நுண்ணோக்கி"],ball:["கிரிக்கெட் பந்து","கிரிக்கெட்"],crystal:["நிக்கல்","படிக"],neutron:["நியூட்ரான் விளிம்பு","அணு உலை"]},
    param:{v:["வேகம்"]},
    db:["டி பிராய்","டி பிராக்ளி","பருப்பொருள் அலை","இரட்டைத் தன்மை"],
    el:["எலக்ட்ரான்"],pr:["புரோட்டான்"],ne:["நியூட்ரான்"],bl:["பந்து"]},
  kn:{law:["ಡಿ ಬ್ರೋಗ್ಲಿ","ಡಿಬ್ರೋಗ್ಲಿ","ದ್ರವ್ಯ ತರಂಗ","ದ್ವಿಸ್ವಭಾವ","ಡೇವಿಸನ್"],
    ex:{micro:["ಇಲೆಕ್ಟ್ರಾನ್ ಸೂಕ್ಷ್ಮದರ್ಶಕ","ಸೂಕ್ಷ್ಮದರ್ಶಕ"],ball:["ಕ್ರಿಕೆಟ್ ಚೆಂಡು","ಕ್ರಿಕೆಟ್"],crystal:["ನಿಕ್ಕಲ್","ಹರಳು","ಹರಳಿನ"],neutron:["ನ್ಯೂಟ್ರಾನ್ ವಿವರ್ತನೆ","ರಿಯಾಕ್ಟರ್"]},
    param:{v:["ವೇಗ"]},
    db:["ಡಿ ಬ್ರೋಗ್ಲಿ","ಡಿಬ್ರೋಗ್ಲಿ","ದ್ರವ್ಯ ತರಂಗ","ದ್ವಿಸ್ವಭಾವ"],
    el:["ಇಲೆಕ್ಟ್ರಾನ್","ಎಲೆಕ್ಟ್ರಾನ್"],pr:["ಪ್ರೋಟಾನ್"],ne:["ನ್ಯೂಟ್ರಾನ್"],bl:["ಚೆಂಡು"]}
}
});
})(window.TB);
