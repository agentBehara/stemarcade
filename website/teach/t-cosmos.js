// The Expanding Universe & the Big Bang (redshift, Hubble's law, cosmic microwave background, Big Bang timeline, galaxies) —
// STEM Arcade Teacher Board topic. One file = one topic, every string in 6 languages. Run teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='cosmos', tx=TB.tr(ID);
// Hubble's law v = H × d (H ≈ 21.5 km/s for every million light-years, i.e. about 70 km/s per megaparsec). Redshift z ≈ v ÷ c for nearby galaxies;
// a line of wavelength λ arrives at λ(1 + z). Age ≈ 1 ÷ H ≈ 13.9 billion years (measured age 13.8). CMB today 2.7 K.
const TAU=Math.PI*2, C=299792, EV=[[0,'e.bang'],[0.00038,'e.cmb'],[0.2,'e.stars'],[1,'e.gal'],[9.2,'e.sun'],[13.8,'e.now']];
TB.topic({
id:ID, subj:'phy', tab:'earth', ord:18.4, short:'v = H × d',
hint:['speed'],
route:[{kw:'cs',s:12}],
formula:'v = H × d,   λ′ = λ (1 + z),   z ≈ v ÷ c',
params:{ d:{l:'p.d',u:'',min:1,max:5000,step:1}, H:{l:'p.H',u:'km/s',min:15,max:30,step:0.1}, tl:{l:'p.tl',u:'',min:0,max:13.8,step:0.1} },
examples:[
  {id:'redshift',set:{d:500,H:21.5,tl:13.8}},
  {id:'hubble',set:{d:300,H:21.5,tl:13.8}},
  {id:'cmb',set:{d:1000,H:21.5,tl:0.3}},
  {id:'timeline',set:{d:100,H:21.5,tl:9.2}},
  {id:'galaxies',set:{d:2.5,H:21.5,tl:13.8}}
],
calc(p){ const d=clamp(+p.d||1,0.1,1e5), H=clamp(+p.H||21.5,1,100), tl=clamp(+p.tl||0,0,13.8);
  const v=H*d, z=v/C, lam=656.3*(1+z), age=9.46e18/H/3.156e16, ev=EV.filter(e=>e[0]<=tl+1e-9).pop()[1];
  return {d,H,tl,v,z,lam,age,ev}; },
vals(p,r,ex){ return [[tx('p.d'),fmt(r.d)],[tx('p.H'),fmt(r.H,1)+' km/s'],[tx('v.v'),fmt(r.v,0)+' km/s'],[tx('v.z'),fmt(r.z,4)+' ('+fmt(r.z*100,2)+' %)'],[tx('v.lam'),fmt(r.lam,1)+' nm'],[tx('v.age'),fmt(r.age,1)],[tx('p.tl'),fmt(r.tl,1)+' · '+tx(r.ev)]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), d=fmt(r.d), H=fmt(r.H,1), v=fmt(r.v,0), z=fmt(r.z*100,2), lam=fmt(r.lam,1), age=fmt(r.age,1), tl=fmt(r.tl,1), id=ex.id, out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and the board's stage names are filled in with {placeholders}.
  const eq=Math.abs(r.v-Math.round(r.v))<1e-9?'=':'≈', near=Math.abs(r.age-13.8)<0.5, agec=S(near?'ageNear':'ageFar'), V={d,H,v,z,lam,age,tl,eq,agec};
  const speed=S('speed',V);
  if(id==='redshift'||id==='hubble'){ const rs=id==='redshift';
    out.push(S(rs?'rs0':'hb0',V));
    out.push(S(rs?'rs1':'hb1'));
    out.push(speed);
    out.push(rs?S(r.lam>700?'rs3ir':'rs3',V):S('hb3',V));
    out.push(S(rs?'rsTry':'hbTry')); }
  else if(id==='cmb'){
    out.push(S('cm0',V)); out.push(S('cm1')); out.push(S('cm2')); out.push(S('cm3'));
    out.push(S('cmTry',{ev:tx(r.ev)})); }
  else if(id==='timeline'){
    out.push(S('tl0',{tl,ev:tx(r.ev)})); out.push(S('tl1')); out.push(S('tl2'));
    out.push(S('tl3',V));
    out.push(S('tlTry')); }
  else {
    out.push(S('ga0',V)); out.push(S('ga1'));
    out.push(speed);
    out.push(S(r.d<10?'gaNear':'gaFar'));
    out.push(S('gaTry')); }
  return out; },
talk(p,r,ex){ return [tx('t1',{d:fmt(r.d),v:fmt(r.v,0),z:fmt(r.z*100,2),lam:fmt(r.lam,1),age:fmt(r.age,1),tl:fmt(r.tl,1),e:tx(r.ev)}),tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0:t, RO=[tx('v.v')+': '+fmt(r.v,0)+' km/s','z = '+fmt(r.z,4)];
  sky(c,W,H,'#020312','#0a0d2e'); c.fillStyle='rgba(255,255,255,0.45)'; for(let i=0;i<40;i++){ c.beginPath(); c.arc((i*157)%620+6,(i*71)%520+10,1,0,TAU); c.fill(); }
  const spec=(y,shift,lab)=>{ const x0=60,w=520, X=nm=>x0+(nm-380)/(750-380)*w; for(let i=0;i<w;i++){ const nm=380+i/w*370, hue=270-(nm-380)/370*270; c.fillStyle='hsl('+hue+',90%,55%)'; c.fillRect(x0+i,y,1,40); }
    [486.1,656.3].forEach(L=>{ const x=X(clamp(L*(1+shift),380,750)); c.fillStyle='#000'; c.fillRect(x-2,y,4,40); }); label(c,lab,x0+w/2,y-16,THEME.ink,12); };
  if(id==='redshift'){
    const k=fin?1:clamp((T%6)/4,0,1); spec(120,0,tx('c.lab')); spec(260,r.z*k,tx('c.far',{d:fmt(r.d)}));
    const X=nm=>60+(nm-380)/370*520; arrow(c,X(656.3),330,X(clamp(656.3*(1+r.z*k),380,750)),330,THEME.force,null,3);
    label(c,'656.3 → '+fmt(656.3*(1+r.z*k),1)+' nm',320,370,THEME.force,13); label(c,tx('c.red'),320,430,THEME.ink,13);
  } else if(id==='hubble'){
    c.fillStyle=THEME.panel; rr(c,20,40,600,470,12); c.fill(); const X=d=>80+d/5000*500, Y=v=>460-v/(30*5000)*400;
    c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(80,60); c.lineTo(80,460); c.lineTo(590,460); c.stroke();
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(5000),Y(r.H*5000)); c.stroke();
    for(let i=0;i<14;i++){ const d=(i*371)%5000+150, v=21.5*d*(1+Math.sin(i*7.3)*0.12); c.fillStyle='#90caf9'; c.beginPath(); c.arc(X(d),Y(v),4,0,TAU); c.fill(); }
    const pul=fin?0:Math.sin(T*3)*2; c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.arc(X(r.d),Y(r.v),9+pul,0,TAU); c.stroke();
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.fillText(tx('c.xd'),335,490,500); c.save(); c.translate(48,260); c.rotate(-Math.PI/2); c.fillText(tx('c.yv'),0,0,380); c.restore();
    // raisin-bread analogy
    const s=fin?1.3:1+((T*0.2)%1)*0.6; c.fillStyle='rgba(255,224,178,0.15)'; c.beginPath(); c.arc(440,150,50*s,0,TAU); c.fill(); for(let i=0;i<6;i++){ const a=i*1.1; c.fillStyle='#ffcc80'; c.beginPath(); c.arc(440+28*s*Math.cos(a),150+28*s*Math.sin(a),4,0,TAU); c.fill(); }
    label(c,tx('c.bread'),440,90,THEME.ink,11);
  } else if(id==='cmb'){
    const cx=300,cy=280; c.save(); c.beginPath(); c.ellipse(cx,cy,260,140,0,0,TAU); c.clip();
    for(let i=0;i<900;i++){ const x=cx-260+((i*37)%52)*10, y=cy-140+Math.floor(i/52)*10+((i*13)%5), v=Math.sin(i*1.7+((fin?0:T*0.2)))*0.5+Math.sin(i*0.31)*0.5; c.fillStyle=v>0.2?'#ff8a65':v>-0.2?'#fff176':'#4fc3f7'; c.fillRect(x,y,10,10); } c.restore();
    c.strokeStyle='#fff'; c.lineWidth=2; c.beginPath(); c.ellipse(cx,cy,260,140,0,0,TAU); c.stroke(); label(c,tx('c.cmb'),cx,110,THEME.ink,13); label(c,tx('c.tiny'),cx,450,THEME.ink,12);
  } else if(id==='timeline'){
    const X=tt=>60+Math.sqrt(tt/13.8)*520; c.strokeStyle='#90caf9'; c.lineWidth=4; c.beginPath(); c.moveTo(60,300); c.lineTo(580,300); c.stroke();
    c.fillStyle='rgba(144,202,249,0.25)'; c.beginPath(); c.moveTo(60,300); c.lineTo(580,140); c.lineTo(580,460); c.closePath(); c.fill();
    EV.forEach(([tt,k],i)=>{ const x=X(tt); c.fillStyle=r.tl>=tt?THEME.gold:THEME.muted; c.beginPath(); c.arc(x,300,7,0,TAU); c.fill(); label(c,tx(k),clamp(x,70,560),i%2?350:250,r.tl>=tt?THEME.gold:THEME.ink,11); });
    const px=X(r.tl)+(fin?0:Math.sin(T*2)*2); c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(px,180); c.lineTo(px,420); c.stroke(); label(c,fmt(r.tl,1),px,160,THEME.force,13);
    label(c,tx('c.hhe'),320,500,THEME.ink,12);
  } else { // galaxies
    const sp=(x,y,R,rot)=>{ for(let arm=0;arm<2;arm++) for(let i=0;i<40;i++){ const f=i/40, a=arm*Math.PI+f*4+rot; c.fillStyle='rgba(200,220,255,'+(0.9-f*0.6)+')'; c.beginPath(); c.arc(x+R*f*Math.cos(a),y+R*f*0.5*Math.sin(a),1.6,0,TAU); c.fill(); } c.fillStyle='#fff3c4'; c.beginPath(); c.arc(x,y,5,0,TAU); c.fill(); };
    const rot=fin?0:T*0.1; sp(150,200,100,rot); label(c,tx('c.spiral'),150,290,THEME.ink,12);
    const g=c.createRadialGradient(430,200,2,430,200,70); g.addColorStop(0,'#ffe0b2'); g.addColorStop(1,'rgba(255,224,178,0)'); c.fillStyle=g; c.beginPath(); c.ellipse(430,200,80,50,0.3,0,TAU); c.fill(); label(c,tx('c.ellip'),430,290,THEME.ink,12);
    for(let i=0;i<30;i++){ c.fillStyle='rgba(206,147,216,0.8)'; c.beginPath(); c.arc(290+Math.sin(i*2.1)*40,420+Math.cos(i*1.3)*25,1.6,0,TAU); c.fill(); } label(c,tx('c.irr'),290,480,THEME.ink,12);
    label(c,tx('c.andro',{d:fmt(r.d,1)}),320,40,THEME.gold,13);
  }
  readout(c,RO,640,12);
  c.fillStyle=THEME.panel; rr(c,636,120,316,150,12); c.fill(); c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center';
  c.fillText(tx('c.age',{a:fmt(r.age,1)}),794,150,300); c.fillText(tx('c.now',{e:tx(r.ev)}),794,184,300); c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(tx('c.light',{d:fmt(r.d)}),794,220,300);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{d:fmt(r.d),H:fmt(r.H,1)}),steps:[`v = ${fmt(r.H,1)} × ${fmt(r.d)} = ${fmt(r.v,0)} km/s`,`z ≈ ${fmt(r.v,0)} ÷ 299 792 = ${fmt(r.z,4)}`,`λ′ = 656.3 × (1 + ${fmt(r.z,4)}) = ${fmt(r.lam,1)} nm`],ans:`v ≈ ${fmt(r.v,0)} km/s · λ′ ≈ ${fmt(r.lam,1)} nm`};
  const v2=pick([2150,4300,10750,21500]); const q2={q:tx('q2',{v:fmt(v2)}),steps:['d = v ÷ H',`d = ${fmt(v2)} ÷ 21.5 = ${fmt(v2/21.5)}`],ans:tx('a2',{d:fmt(v2/21.5)})};
  const z3=pick([0.01,0.02,0.05]), o3=656.3*(1+z3); const q3={q:tx('q3',{o:fmt(o3,1)}),steps:[`z = (${fmt(o3,1)} − 656.3) ÷ 656.3 = ${fmt(z3,3)}`,`v ≈ z × c = ${fmt(z3,3)} × 299 792 = ${fmt(z3*C,0)} km/s`],ans:fmt(z3*C,0)+' km/s'};
  const T4=pick([2.7,5.4,3000]); const q4={q:tx('q4',{T:fmt(T4)}),steps:['λ = 2.9 mm·K ÷ T',`λ = 2.9 ÷ ${fmt(T4)} = ${fmt(2.9/T4,T4>100?5:2)} mm`],ans:fmt(2.9/T4,T4>100?5:2)+' mm'};
  return [cur,q2,q3,q4];
},
// "500 million light-years" → distance; "21.5 km/s" (or a speed) → H; "9.2 billion years" → point on the timeline
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase();
  nums.forEach(n=>{ if(n.kind==='used') return; const m=raw.slice(n.at).match(/^-?\d+(?:\.\d+)?/), a=raw.slice(n.at+(m?m[0].length:0)).trim();
    if(n.kind==='speed'){ setP('H',n.v*n.f/1000); n.kind='used'; return; }
    if(/^(million|millones|मिलियन|दस लाख|మిలియన్|மில்லியன்|ಮಿಲಿಯನ್)/.test(a)){ setP('d',n.v); n.kind='used'; return; }
    if(/^(billion|mil millones|अरब|బిలియన్|பில்லியன்|ಶತಕೋಟಿ|ಬಿಲಿಯನ್)/.test(a)){ setP('tl',n.v); n.kind='used'; } }); },
tests:[
  ["en","redshift of a galaxy 500 million light-years away","redshift",{"d":500}],
  ["en","hubble's law: the expanding universe, galaxy 300 million light-years away","hubble",{"d":300}],
  ["en","cosmic microwave background radiation: evidence for the big bang","cmb",{}],
  ["en","big bang timeline: 9.2 billion years after the big bang","timeline",{"tl":9.2}],
  ["en","types of galaxies: spiral, elliptical and irregular","galaxies",{}],
  ["es","ley de Hubble: el universo en expansión, galaxia a 1000 millones de años luz","hubble",{"d":1000}],
  ["hi","महाविस्फोट के प्रमाण: अभिरक्त विस्थापन","redshift",{}],
  ["te","విశ్వ సూక్ష్మ తరంగ నేపథ్య వికిరణం","cmb",{}],
  ["ta","விண்மீன் திரள்களின் வகைகள்: சுருள், நீள்வட்டம்","galaxies",{}],
  ["kn","ಮಹಾಸ್ಫೋಟದ ಕಾಲರೇಖೆ: 1 ಶತಕೋಟಿ ವರ್ಷ","timeline",{"tl":1}]
],
i18n:{
 en:{
  "sw.ageNear":"close to the measured 13.8 billion years","sw.ageFar":"but measurements give 13.8 billion years, so the real H is near 21.5","sw.speed":"Speed = H × distance = {H} × {d} {eq} <b>{v} km/s</b> (kilometres every second) away from us.","sw.rs0":"A galaxy is {d} million light-years away (light-year: how far light goes in a year). Its hydrogen light should be at 656.3 nm (nm: a tiny unit of wavelength, the length of a light wave).","sw.hb0":"A galaxy is {d} million light-years away. The <b>Hubble constant</b> H = {H} says: every extra million light-years adds {H} km/s of speed.","sw.rs1":"Space is <b>expanding</b>, like a balloon being blown up. Light crossing it gets stretched to longer, redder waves: a <b>redshift</b>.","sw.hb1":"Space is <b>expanding</b>, like bread rising with raisins in it: every raisin moves away from every other, and far ones move away fastest.","sw.rs3":"That stretches the light by {v} ÷ 299,792 (the speed of light) ≈ {z} %, so the 656.3 nm line arrives at <b>{lam} nm</b>, shifted toward red.","sw.rs3ir":"That stretches the light by {v} ÷ 299,792 (the speed of light) ≈ {z} %, so the 656.3 nm line arrives at <b>{lam} nm</b>, pushed past red into infrared that our eyes cannot see.","sw.hb3":"Run the expansion backwards: everything was together about 1 ÷ H ≈ <b>{age} billion years</b> ago, {agec}.","sw.rsTry":"Try it: move the distance slider and watch the red lines slide further.","sw.hbTry":"Try it: make H bigger. Speeds go up, and the age from 1 ÷ H gets smaller.","sw.cm0":"The whole sky glows faintly with <b>microwaves</b> (radio-like waves), the same from every direction. The board is at {tl} billion years after the Big Bang.","sw.cm1":"About 380,000 years after the <b>Big Bang</b> (the hot, dense start of the universe), it cooled enough for light to fly free. That old light is still arriving.","sw.cm2":"Space has stretched that light so much that today it is only 2.7 K (2.7 degrees above the coldest possible temperature).","sw.cm3":"Tiny hot and cold spots in it were the <b>seeds</b> of the galaxies. Today the universe is 13.8 billion years old.","sw.cmTry":"Try it: move the time slider and watch the stage change: now it is \"{ev}\".","sw.tl0":"We are {tl} billion years after the <b>Big Bang</b> (the hot, dense start of the universe). At this time: <b>{ev}</b>.","sw.tl1":"The universe started tiny and hot, and has been <b>expanding</b> and cooling ever since, like a cloud of gas spreading out.","sw.tl2":"First came hydrogen and helium, then free light at 380,000 years, the first stars, galaxies, and the Sun and Earth at 9.2 billion years. Today is 13.8 billion years.","sw.tl3":"From H = {H}, the age is about 1 ÷ H ≈ {age} billion years, {agec}.","sw.tlTry":"Try it: move the time slider from 0 to 13.8 and watch each stage on the timeline light up.","sw.ga0":"A galaxy (a huge group of stars, gas and dust held by gravity) is {d} million light-years away. Its light left it {d} million years ago.","sw.ga1":"Galaxies come as spirals like our Milky Way, smooth ellipticals and irregular ones. Far galaxies move away from us because space is <b>expanding</b>.","sw.gaNear":"But this galaxy is close. Near us, <b>gravity</b> wins over the expansion: Andromeda (2.5 million light-years away) is actually moving toward us.","sw.gaFar":"The farther the galaxy, the faster it moves away. Twice as far means twice as fast.","sw.gaTry":"Try it: move the distance slider and watch the speed in the right panel grow.",
  "name":"The Expanding Universe & the Big Bang",
  "fsub":"v = speed at which a galaxy moves away, d = its distance in millions of light-years, H = Hubble constant (≈ 21.5 km/s per million light-years); z = redshift, the share by which its light is stretched",
  "idea":"Galaxies are moving away from us, and the farther they are, the faster they recede: space itself is expanding. Running the expansion backwards points to a hot, dense beginning about 13.8 billion years ago, the Big Bang. Three kinds of evidence support it: the redshift of galaxies, the cosmic microwave background (the faint afterglow of the early universe), and the amounts of hydrogen and helium made in the first minutes.",
  "p.d":"distance (million light-years)","p.H":"Hubble constant H (per million light-years)","p.tl":"time after the Big Bang (billion years)",
  "ex.redshift":"🌈 Redshift of galaxies","ex.hubble":"📈 Hubble's law: space is expanding","ex.cmb":"📡 Cosmic microwave background","ex.timeline":"⏳ The Big Bang timeline","ex.galaxies":"🌌 Galaxies near and far",
  "v.v":"speed moving away","v.z":"redshift z","v.lam":"hydrogen line 656.3 nm arrives at","v.age":"age from 1 ÷ H (billion years)",
  "e.bang":"Big Bang: hydrogen and helium form","e.cmb":"light breaks free (background radiation)","e.stars":"first stars","e.gal":"galaxies grow","e.sun":"Sun and Earth form","e.now":"today",
  "t1":"A galaxy {d} million light-years away moves away at about {v} km/s; its light is stretched by {z} %, so the 656.3 nm hydrogen line arrives at {lam} nm. Running the expansion backwards gives an age of about {age} billion years. At {tl} billion years after the Big Bang: {e}.",
  "t2.redshift":"Why the lines move: as light travels through expanding space, its waves are stretched to longer, redder wavelengths. The dark lines of hydrogen and other elements show up at longer wavelengths in distant galaxies.",
  "t3.redshift":"Ask: a star moving toward us shows a blueshift. What would it mean if every distant galaxy showed a blueshift instead?",
  "t4.redshift":"Vesto Slipher measured galaxy redshifts in the 1910s; the same Doppler idea explains a passing siren sounding lower as it moves away.",
  "t2.hubble":"Hubble's law (1929): a galaxy's speed is proportional to its distance. Like raisins in rising bread, every galaxy sees the others moving away; there is no centre.",
  "t3.hubble":"Ask: if H were larger, would the universe be younger or older? Move the slider and check.",
  "t4.hubble":"Edwin Hubble and Milton Humason used the Mount Wilson telescope; today the Hubble and James Webb space telescopes measure galaxies billions of light-years away.",
  "t2.cmb":"The cosmic microwave background is light released about 380 000 years after the Big Bang, when the universe cooled enough for atoms to form. Expansion has stretched it into microwaves at only 2.7 K, coming evenly from every direction.",
  "t3.cmb":"Ask: why do the tiny hot and cold spots (1 part in 100 000) matter? (They were the seeds of galaxies.)",
  "t4.cmb":"Arno Penzias and Robert Wilson found the background by accident in 1965 as a hiss in their antenna; satellites (COBE, WMAP, Planck) later mapped it in detail.",
  "t2.timeline":"Timeline: in the first minutes the universe made hydrogen and helium (about 3 : 1 by mass, matching what we measure); after 380 000 years light broke free; the first stars lit up within a few hundred million years; galaxies grew; the Sun formed about 4.6 billion years ago.",
  "t3.timeline":"Ask: if the universe's 13.8 billion years were one calendar year, on which day would the Sun form? (Early September.)",
  "t4.timeline":"Most of the hydrogen in your body's water was made in the first minutes after the Big Bang; heavier atoms were made later in stars.",
  "t2.galaxies":"Galaxies are huge systems of stars, gas and dust held by gravity: spirals like the Milky Way, smooth elliptical galaxies and irregular ones. There are hundreds of billions of them.",
  "t3.galaxies":"Ask: Andromeda is 2.5 million light-years away and approaching us. Why is it not red-shifted like distant galaxies? (Nearby, gravity wins over expansion.)",
  "t4.galaxies":"The Milky Way, Andromeda and about 80 smaller galaxies form the Local Group. Indian astronomers study galaxies with the AstroSat telescope and the Giant Metrewave Radio Telescope near Pune.",
  "q1":"On the board: a galaxy is {d} million light-years away and H = {H} km/s per million light-years. How fast does it move away, what is its redshift, and where does the 656.3 nm hydrogen line appear?",
  "q2":"A galaxy moves away at {v} km/s. Using H = 21.5 km/s per million light-years, how far away is it?",
  "a2":"about {d} million light-years",
  "q3":"The 656.3 nm hydrogen line from a galaxy is observed at {o} nm. What is its redshift, and how fast is it moving away?",
  "q4":"A glowing object at temperature T gives out most light at λ = 2.9 mm·K ÷ T. At what wavelength does radiation at {T} K peak?",
  "c.lab":"hydrogen lines in a lab","c.far":"galaxy {d} million light-years away","c.red":"lines shifted toward red","c.xd":"distance (million light-years)","c.yv":"speed (km/s)","c.bread":"raisins move apart as bread rises",
  "c.cmb":"the whole sky in microwaves","c.tiny":"tiny hot and cold spots: seeds of galaxies","c.hhe":"first minutes: about 75 % hydrogen, 25 % helium",
  "c.spiral":"spiral (Milky Way)","c.ellip":"elliptical","c.irr":"irregular","c.andro":"distance {d} million light-years",
  "c.age":"age ≈ {a} billion years","c.now":"stage: {e}","c.light":"light left {d} million years ago"
 },
 es:{
  "sw.ageNear":"cerca de los 13.8 mil millones de años medidos","sw.ageFar":"pero las mediciones dan 13.8 mil millones de años, así que el H real está cerca de 21.5","sw.speed":"Velocidad = H × distancia = {H} × {d} {eq} <b>{v} km/s</b> (kilómetros cada segundo) alejándose de nosotros.","sw.rs0":"Una galaxia está a {d} millones de años luz (año luz: lo que recorre la luz en un año). Su luz de hidrógeno debería estar en 656.3 nm (nm: una unidad diminuta de longitud de onda, el largo de una onda de luz).","sw.hb0":"Una galaxia está a {d} millones de años luz. La <b>constante de Hubble</b> H = {H} dice: cada millón de años luz extra suma {H} km/s de velocidad.","sw.rs1":"El espacio se está <b>expandiendo</b>, como un globo que se infla. La luz que lo cruza se estira en ondas más largas y más rojas: un <b>corrimiento al rojo</b>.","sw.hb1":"El espacio se está <b>expandiendo</b>, como un pan con pasas que crece: cada pasa se aleja de todas las demás, y las lejanas se alejan más rápido.","sw.rs3":"Eso estira la luz en {v} ÷ 299,792 (la velocidad de la luz) ≈ {z} %, así que la línea de 656.3 nm llega a <b>{lam} nm</b>, corrida hacia el rojo.","sw.rs3ir":"Eso estira la luz en {v} ÷ 299,792 (la velocidad de la luz) ≈ {z} %, así que la línea de 656.3 nm llega a <b>{lam} nm</b>, empujada más allá del rojo hasta el infrarrojo, que nuestros ojos no ven.","sw.hb3":"Haz la expansión hacia atrás: todo estaba junto hace unos 1 ÷ H ≈ <b>{age} mil millones de años</b>, {agec}.","sw.rsTry":"Pruébalo: mueve el control de la distancia y mira cómo las líneas rojas se corren más.","sw.hbTry":"Pruébalo: haz H más grande. Las velocidades suben y la edad de 1 ÷ H se hace menor.","sw.cm0":"Todo el cielo brilla débilmente con <b>microondas</b> (ondas parecidas a las de radio), igual en todas las direcciones. La pizarra está a {tl} mil millones de años después del Big Bang.","sw.cm1":"Unos 380,000 años después del <b>Big Bang</b> (el comienzo caliente y denso del universo), se enfrió lo bastante para que la luz viajara libre. Esa luz antigua todavía sigue llegando.","sw.cm2":"El espacio ha estirado tanto esa luz que hoy está a solo 2.7 K (2.7 grados por encima de la temperatura más fría posible).","sw.cm3":"Pequeñas manchas calientes y frías en ella fueron las <b>semillas</b> de las galaxias. Hoy el universo tiene 13.8 mil millones de años.","sw.cmTry":"Pruébalo: mueve el control del tiempo y mira cómo cambia la etapa: ahora es \"{ev}\".","sw.tl0":"Estamos a {tl} mil millones de años después del <b>Big Bang</b> (el comienzo caliente y denso del universo). En este momento: <b>{ev}</b>.","sw.tl1":"El universo empezó diminuto y caliente, y desde entonces se ha estado <b>expandiendo</b> y enfriando, como una nube de gas que se extiende.","sw.tl2":"Primero llegaron el hidrógeno y el helio, luego la luz libre a los 380,000 años, las primeras estrellas, las galaxias, y el Sol y la Tierra a los 9.2 mil millones de años. Hoy son 13.8 mil millones de años.","sw.tl3":"Con H = {H}, la edad es de unos 1 ÷ H ≈ {age} mil millones de años, {agec}.","sw.tlTry":"Pruébalo: mueve el control del tiempo de 0 a 13.8 y mira cómo se ilumina cada etapa de la línea del tiempo.","sw.ga0":"Una galaxia (un grupo enorme de estrellas, gas y polvo unido por la gravedad) está a {d} millones de años luz. Su luz salió de ella hace {d} millones de años.","sw.ga1":"Hay galaxias espirales como nuestra Vía Láctea, elípticas lisas e irregulares. Las galaxias lejanas se alejan de nosotros porque el espacio se está <b>expandiendo</b>.","sw.gaNear":"Pero esta galaxia está cerca. Cerca de nosotros la <b>gravedad</b> gana a la expansión: Andrómeda (a 2.5 millones de años luz) en realidad se acerca a nosotros.","sw.gaFar":"Cuanto más lejos está la galaxia, más rápido se aleja. El doble de lejos significa el doble de rápido.","sw.gaTry":"Pruébalo: mueve el control de la distancia y mira cómo crece la velocidad en el panel de la derecha.",
  "name":"El universo en expansión y el Big Bang",
  "fsub":"v = velocidad con que se aleja una galaxia, d = su distancia en millones de años luz, H = constante de Hubble (≈ 21,5 km/s por millón de años luz); z = corrimiento al rojo, la parte en que se estira su luz",
  "idea":"Las galaxias se alejan de nosotros, y cuanto más lejos están, más rápido: el propio espacio se expande. Si recorremos la expansión hacia atrás llegamos a un comienzo caliente y denso hace unos 13 800 millones de años, el Big Bang. Lo apoyan tres pruebas: el corrimiento al rojo de las galaxias, el fondo cósmico de microondas (el débil resplandor del universo temprano) y las cantidades de hidrógeno y helio formadas en los primeros minutos.",
  "p.d":"distancia (millones de años luz)","p.H":"constante de Hubble H (por millón de años luz)","p.tl":"tiempo tras el Big Bang (miles de millones de años)",
  "ex.redshift":"🌈 Corrimiento al rojo de las galaxias","ex.hubble":"📈 Ley de Hubble: el espacio se expande","ex.cmb":"📡 Fondo cósmico de microondas","ex.timeline":"⏳ La historia del Big Bang","ex.galaxies":"🌌 Galaxias cercanas y lejanas",
  "v.v":"velocidad de alejamiento","v.z":"corrimiento al rojo z","v.lam":"la línea de hidrógeno de 656,3 nm llega a","v.age":"edad según 1 ÷ H (miles de millones de años)",
  "e.bang":"Big Bang: se forman hidrógeno y helio","e.cmb":"la luz se libera (radiación de fondo)","e.stars":"primeras estrellas","e.gal":"crecen las galaxias","e.sun":"se forman el Sol y la Tierra","e.now":"hoy",
  "t1":"Una galaxia a {d} millones de años luz se aleja a unos {v} km/s; su luz se estira un {z} %, así que la línea de hidrógeno de 656,3 nm llega a {lam} nm. Recorrer la expansión hacia atrás da una edad de unos {age} mil millones de años. A {tl} mil millones de años del Big Bang: {e}.",
  "t2.redshift":"Por qué se mueven las líneas: al viajar por el espacio en expansión, las ondas de luz se estiran hacia longitudes más largas y rojas. Las líneas oscuras del hidrógeno y otros elementos aparecen más hacia el rojo en las galaxias lejanas.",
  "t3.redshift":"Pregunta: una estrella que se acerca muestra corrimiento al azul. ¿Qué significaría que todas las galaxias lejanas lo mostraran?",
  "t4.redshift":"Vesto Slipher midió corrimientos de galaxias en la década de 1910; la misma idea Doppler explica que una sirena suene más grave al alejarse.",
  "t2.hubble":"Ley de Hubble (1929): la velocidad de una galaxia es proporcional a su distancia. Como las pasas de un bizcocho que sube, cada galaxia ve a las demás alejarse; no hay centro.",
  "t3.hubble":"Pregunta: si H fuera mayor, ¿el universo sería más joven o más viejo? Mueve el control y compruébalo.",
  "t4.hubble":"Edwin Hubble y Milton Humason usaron el telescopio de Monte Wilson; hoy los telescopios espaciales Hubble y James Webb miden galaxias a miles de millones de años luz.",
  "t2.cmb":"El fondo cósmico de microondas es luz liberada unos 380 000 años después del Big Bang, cuando el universo se enfrió lo bastante para formar átomos. La expansión la ha estirado hasta microondas a solo 2,7 K, que llegan por igual de todas las direcciones.",
  "t3.cmb":"Pregunta: ¿por qué importan las diminutas zonas calientes y frías (1 parte en 100 000)? (Fueron las semillas de las galaxias.)",
  "t4.cmb":"Arno Penzias y Robert Wilson lo descubrieron por casualidad en 1965 como un ruido en su antena; después satélites (COBE, WMAP, Planck) lo cartografiaron en detalle.",
  "t2.timeline":"Cronología: en los primeros minutos se formaron hidrógeno y helio (unos 3 : 1 en masa, como medimos); a los 380 000 años la luz se liberó; las primeras estrellas se encendieron en unos cientos de millones de años; crecieron las galaxias; el Sol se formó hace unos 4600 millones de años.",
  "t3.timeline":"Pregunta: si los 13 800 millones de años del universo fueran un año de calendario, ¿qué día se formaría el Sol? (A principios de septiembre.)",
  "t4.timeline":"Casi todo el hidrógeno del agua de tu cuerpo se formó en los primeros minutos tras el Big Bang; los átomos más pesados se hicieron después en estrellas.",
  "t2.galaxies":"Las galaxias son enormes sistemas de estrellas, gas y polvo unidos por la gravedad: espirales como la Vía Láctea, galaxias elípticas lisas e irregulares. Hay cientos de miles de millones.",
  "t3.galaxies":"Pregunta: Andrómeda está a 2,5 millones de años luz y se acerca. ¿Por qué no muestra corrimiento al rojo como las lejanas? (Cerca, la gravedad gana a la expansión.)",
  "t4.galaxies":"La Vía Láctea, Andrómeda y unas 80 galaxias menores forman el Grupo Local. Los astrónomos indios estudian galaxias con el telescopio AstroSat y el Radiotelescopio Gigante de Ondas Métricas cerca de Pune.",
  "q1":"En la pizarra: una galaxia está a {d} millones de años luz y H = {H} km/s por millón de años luz. ¿A qué velocidad se aleja, cuál es su corrimiento al rojo y dónde aparece la línea de hidrógeno de 656,3 nm?",
  "q2":"Una galaxia se aleja a {v} km/s. Con H = 21,5 km/s por millón de años luz, ¿a qué distancia está?",
  "a2":"a unos {d} millones de años luz",
  "q3":"La línea de hidrógeno de 656,3 nm de una galaxia se observa en {o} nm. ¿Cuál es su corrimiento al rojo y a qué velocidad se aleja?",
  "q4":"Un objeto caliente a temperatura T emite sobre todo en λ = 2,9 mm·K ÷ T. ¿En qué longitud de onda tiene su máximo una radiación a {T} K?",
  "c.lab":"líneas de hidrógeno en el laboratorio","c.far":"galaxia a {d} millones de años luz","c.red":"líneas desplazadas al rojo","c.xd":"distancia (millones de años luz)","c.yv":"velocidad (km/s)","c.bread":"las pasas se separan al subir el bizcocho",
  "c.cmb":"todo el cielo en microondas","c.tiny":"diminutas zonas calientes y frías: semillas de galaxias","c.hhe":"primeros minutos: unos 75 % hidrógeno, 25 % helio",
  "c.spiral":"espiral (Vía Láctea)","c.ellip":"elíptica","c.irr":"irregular","c.andro":"distancia {d} millones de años luz",
  "c.age":"edad ≈ {a} mil millones de años","c.now":"etapa: {e}","c.light":"la luz salió hace {d} millones de años"
 },
 hi:{
  "sw.ageNear":"जो मापे गए 13.8 अरब वर्ष के करीब है","sw.ageFar":"पर माप 13.8 अरब वर्ष बताते हैं, इसलिए असली H लगभग 21.5 है","sw.speed":"चाल = H × दूरी = {H} × {d} {eq} <b>{v} km/s</b> (हर सेकंड कितने किलोमीटर), हमसे दूर जाते हुए।","sw.rs0":"एक मंदाकिनी {d} मिलियन प्रकाश-वर्ष दूर है (प्रकाश-वर्ष: एक वर्ष में प्रकाश जितनी दूरी तय करता है)। उसका हाइड्रोजन प्रकाश 656.3 nm पर होना चाहिए (nm: तरंगदैर्घ्य की एक बहुत छोटी इकाई, प्रकाश तरंग की लंबाई)।","sw.hb0":"एक मंदाकिनी {d} मिलियन प्रकाश-वर्ष दूर है। <b>हबल स्थिरांक</b> H = {H} बताता है: हर अतिरिक्त मिलियन प्रकाश-वर्ष पर चाल {H} km/s बढ़ जाती है।","sw.rs1":"अंतरिक्ष <b>फैल रहा है</b>, जैसे फुलाया जा रहा गुब्बारा। उसे पार करता प्रकाश खिंचकर लंबी, ज़्यादा लाल तरंगों में बदल जाता है: यह <b>अभिरक्त विस्थापन</b> है।","sw.hb1":"अंतरिक्ष <b>फैल रहा है</b>, जैसे किशमिश वाली फूलती डबलरोटी: हर किशमिश बाकी सबसे दूर जाती है, और दूर वाली सबसे तेज़ दूर जाती हैं।","sw.rs3":"इससे प्रकाश {v} ÷ 299,792 (प्रकाश की चाल) ≈ {z} % खिंचता है, इसलिए 656.3 nm वाली रेखा <b>{lam} nm</b> पर पहुँचती है, लाल की ओर खिसकी हुई।","sw.rs3ir":"इससे प्रकाश {v} ÷ 299,792 (प्रकाश की चाल) ≈ {z} % खिंचता है, इसलिए 656.3 nm वाली रेखा <b>{lam} nm</b> पर पहुँचती है, लाल से आगे अवरक्त में, जिसे हमारी आँखें नहीं देख सकतीं।","sw.hb3":"फैलाव को उलटा चलाओ: सब कुछ लगभग 1 ÷ H ≈ <b>{age} अरब वर्ष</b> पहले एक साथ था, {agec}।","sw.rsTry":"करके देखो: दूरी वाला स्लाइडर खिसकाओ और लाल रेखाओं को और खिसकते देखो।","sw.hbTry":"करके देखो: H बड़ा करो। चालें बढ़ती हैं, और 1 ÷ H से मिली आयु घटती है।","sw.cm0":"पूरा आकाश <b>सूक्ष्मतरंगों</b> (रेडियो जैसी तरंगों) से हल्का-हल्का चमकता है, हर दिशा से एक जैसा। बोर्ड महाविस्फोट के {tl} अरब वर्ष बाद पर है।","sw.cm1":"<b>महाविस्फोट</b> (ब्रह्मांड की गर्म, घनी शुरुआत) के लगभग 380,000 वर्ष बाद वह इतना ठंडा हुआ कि प्रकाश आज़ाद होकर चल सका। वह पुराना प्रकाश अब भी पहुँच रहा है।","sw.cm2":"अंतरिक्ष ने उस प्रकाश को इतना खींच दिया है कि आज वह सिर्फ़ 2.7 K है (सबसे ठंडे संभव तापमान से 2.7 डिग्री ऊपर)।","sw.cm3":"उसमें छोटे-छोटे गर्म और ठंडे धब्बे मंदाकिनियों के <b>बीज</b> थे। आज ब्रह्मांड 13.8 अरब वर्ष पुराना है।","sw.cmTry":"करके देखो: समय वाला स्लाइडर खिसकाओ और चरण बदलते देखो: अभी यह है \"{ev}\"।","sw.tl0":"हम <b>महाविस्फोट</b> (ब्रह्मांड की गर्म, घनी शुरुआत) के {tl} अरब वर्ष बाद पर हैं। इस समय: <b>{ev}</b>।","sw.tl1":"ब्रह्मांड बहुत छोटा और गर्म शुरू हुआ, और तब से <b>फैल रहा है</b> और ठंडा हो रहा है, जैसे फैलता हुआ गैस का बादल।","sw.tl2":"पहले हाइड्रोजन और हीलियम आए, फिर 380,000 वर्ष पर आज़ाद प्रकाश, पहले तारे, मंदाकिनियाँ, और 9.2 अरब वर्ष पर सूर्य और पृथ्वी। आज 13.8 अरब वर्ष है।","sw.tl3":"H = {H} से आयु लगभग 1 ÷ H ≈ {age} अरब वर्ष आती है, {agec}।","sw.tlTry":"करके देखो: समय वाला स्लाइडर 0 से 13.8 तक खिसकाओ और समयरेखा के हर चरण को जगमगाते देखो।","sw.ga0":"एक मंदाकिनी (गुरुत्व से बँधा तारों, गैस और धूल का विशाल समूह) {d} मिलियन प्रकाश-वर्ष दूर है। उसका प्रकाश {d} मिलियन वर्ष पहले चला था।","sw.ga1":"मंदाकिनियाँ हमारी आकाशगंगा जैसी सर्पिल, चिकनी दीर्घवृत्ताकार और अनियमित होती हैं। दूर की मंदाकिनियाँ हमसे दूर जा रही हैं क्योंकि अंतरिक्ष <b>फैल रहा है</b>।","sw.gaNear":"पर यह मंदाकिनी पास है। हमारे पास <b>गुरुत्व</b> फैलाव पर भारी पड़ता है: एंड्रोमेडा (2.5 मिलियन प्रकाश-वर्ष दूर) असल में हमारी ओर आ रही है।","sw.gaFar":"मंदाकिनी जितनी दूर, उतनी तेज़ दूर जाती है। दोगुनी दूर यानी दोगुनी तेज़।","sw.gaTry":"करके देखो: दूरी वाला स्लाइडर खिसकाओ और दाएँ पैनल में चाल को बढ़ते देखो।",
  "name":"फैलता ब्रह्मांड और महाविस्फोट",
  "fsub":"v = आकाशगंगा के दूर जाने की चाल, d = उसकी दूरी दस लाख प्रकाश वर्षों में, H = हबल स्थिरांक (≈ 21.5 km/s प्रति दस लाख प्रकाश वर्ष); z = अभिरक्त विस्थापन, उसके प्रकाश के खिंचने का भाग",
  "idea":"मंदाकिनियाँ हमसे दूर जा रही हैं, और जो जितनी दूर है वह उतनी तेज़ी से जा रही है: स्वयं अंतरिक्ष फैल रहा है। इस फैलाव को पीछे चलाने पर लगभग 13.8 अरब वर्ष पहले के एक गर्म, घने आरंभ, महाविस्फोट, तक पहुँचते हैं। तीन प्रमाण इसका समर्थन करते हैं: मंदाकिनियों का अभिरक्त विस्थापन, ब्रह्मांडीय सूक्ष्मतरंग पृष्ठभूमि (प्रारंभिक ब्रह्मांड की मंद चमक), और पहले कुछ मिनटों में बनी हाइड्रोजन और हीलियम की मात्रा।",
  "p.d":"दूरी (दस लाख प्रकाश वर्ष)","p.H":"हबल स्थिरांक H (प्रति दस लाख प्रकाश वर्ष)","p.tl":"महाविस्फोट के बाद समय (अरब वर्ष)",
  "ex.redshift":"🌈 मंदाकिनियों का अभिरक्त विस्थापन","ex.hubble":"📈 हबल नियम: अंतरिक्ष फैल रहा है","ex.cmb":"📡 ब्रह्मांडीय सूक्ष्मतरंग पृष्ठभूमि","ex.timeline":"⏳ महाविस्फोट की समयरेखा","ex.galaxies":"🌌 पास और दूर की मंदाकिनियाँ",
  "v.v":"दूर जाने की चाल","v.z":"अभिरक्त विस्थापन z","v.lam":"हाइड्रोजन रेखा 656.3 nm पहुँचती है","v.age":"1 ÷ H से आयु (अरब वर्ष)",
  "e.bang":"महाविस्फोट: हाइड्रोजन और हीलियम बने","e.cmb":"प्रकाश मुक्त हुआ (पृष्ठभूमि विकिरण)","e.stars":"पहले तारे","e.gal":"मंदाकिनियाँ बढ़ीं","e.sun":"सूर्य और पृथ्वी बने","e.now":"आज",
  "t1":"{d} दस लाख प्रकाश वर्ष दूर की मंदाकिनी लगभग {v} km/s से दूर जा रही है; उसका प्रकाश {z} % खिंचता है, इसलिए 656.3 nm की हाइड्रोजन रेखा {lam} nm पर पहुँचती है। फैलाव को पीछे चलाने पर आयु लगभग {age} अरब वर्ष आती है। महाविस्फोट के {tl} अरब वर्ष बाद: {e}।",
  "t2.redshift":"रेखाएँ क्यों खिसकती हैं: फैलते अंतरिक्ष से गुज़रते प्रकाश की तरंगें खिंचकर लंबी, लाल तरंगदैर्घ्य की हो जाती हैं। दूर की मंदाकिनियों में हाइड्रोजन और दूसरे तत्वों की काली रेखाएँ लंबी तरंगदैर्घ्य पर दिखती हैं।",
  "t3.redshift":"पूछिए: हमारी ओर आता तारा नीला विस्थापन दिखाता है। अगर हर दूर की मंदाकिनी नीला विस्थापन दिखाती तो इसका क्या अर्थ होता?",
  "t4.redshift":"वेस्टो स्लाइफ़र ने 1910 के दशक में मंदाकिनियों का अभिरक्त विस्थापन मापा; यही डॉप्लर विचार बताता है कि दूर जाता सायरन मोटा क्यों सुनाई देता है।",
  "t2.hubble":"हबल नियम (1929): मंदाकिनी की चाल उसकी दूरी के समानुपाती है। फूलती रोटी में किशमिश की तरह, हर मंदाकिनी दूसरों को दूर जाते देखती है; कोई केंद्र नहीं है।",
  "t3.hubble":"पूछिए: अगर H बड़ा होता, तो ब्रह्मांड छोटा (कम आयु का) होता या बड़ा? स्लाइडर हिलाकर देखिए।",
  "t4.hubble":"एडविन हबल और मिल्टन ह्यूमसन ने माउंट विल्सन दूरबीन का उपयोग किया; आज हबल और जेम्स वेब अंतरिक्ष दूरबीनें अरबों प्रकाश वर्ष दूर की मंदाकिनियाँ मापती हैं।",
  "t2.cmb":"ब्रह्मांडीय सूक्ष्मतरंग पृष्ठभूमि वह प्रकाश है जो महाविस्फोट के लगभग 3 लाख 80 हज़ार वर्ष बाद मुक्त हुआ, जब ब्रह्मांड परमाणु बनने लायक ठंडा हुआ। फैलाव ने उसे केवल 2.7 K की सूक्ष्मतरंगों में खींच दिया है, जो हर दिशा से बराबर आती हैं।",
  "t3.cmb":"पूछिए: छोटे गर्म और ठंडे धब्बे (1 लाख में 1 भाग) क्यों महत्वपूर्ण हैं? (वे मंदाकिनियों के बीज थे।)",
  "t4.cmb":"आर्नो पेंज़ियास और रॉबर्ट विल्सन ने 1965 में संयोग से अपने एंटीना में एक सरसराहट के रूप में इसे खोजा; बाद में उपग्रहों (कोबे, डब्ल्यूमैप, प्लांक) ने इसका विस्तृत मानचित्र बनाया।",
  "t2.timeline":"समयरेखा: पहले कुछ मिनटों में ब्रह्मांड ने हाइड्रोजन और हीलियम बनाए (द्रव्यमान में लगभग 3 : 1, जैसा हम मापते हैं); 3 लाख 80 हज़ार वर्ष बाद प्रकाश मुक्त हुआ; कुछ सौ करोड़ वर्षों में पहले तारे चमके; मंदाकिनियाँ बढ़ीं; सूर्य लगभग 4.6 अरब वर्ष पहले बना।",
  "t3.timeline":"पूछिए: अगर ब्रह्मांड के 13.8 अरब वर्ष एक कैलेंडर वर्ष होते, तो सूर्य किस दिन बनता? (सितंबर की शुरुआत में।)",
  "t4.timeline":"आपके शरीर के पानी की अधिकतर हाइड्रोजन महाविस्फोट के पहले कुछ मिनटों में बनी; भारी परमाणु बाद में तारों में बने।",
  "t2.galaxies":"मंदाकिनियाँ गुरुत्व से बँधे तारों, गैस और धूल के विशाल तंत्र हैं: आकाशगंगा जैसी सर्पिल, चिकनी दीर्घवृत्ताकार और अनियमित। ऐसी सैकड़ों अरब मंदाकिनियाँ हैं।",
  "t3.galaxies":"पूछिए: देवयानी (एंड्रोमेडा) 25 लाख प्रकाश वर्ष दूर है और हमारी ओर आ रही है। उसमें दूर की मंदाकिनियों जैसा अभिरक्त विस्थापन क्यों नहीं? (पास में गुरुत्व फैलाव पर भारी पड़ता है।)",
  "t4.galaxies":"आकाशगंगा, देवयानी और लगभग 80 छोटी मंदाकिनियाँ स्थानीय समूह बनाती हैं। भारतीय खगोलविद एस्ट्रोसैट दूरबीन और पुणे के पास विशाल मीटर-तरंग रेडियो दूरबीन से मंदाकिनियों का अध्ययन करते हैं।",
  "q1":"बोर्ड पर: एक मंदाकिनी {d} दस लाख प्रकाश वर्ष दूर है और H = {H} km/s प्रति दस लाख प्रकाश वर्ष। वह कितनी तेज़ी से दूर जा रही है, उसका अभिरक्त विस्थापन क्या है, और 656.3 nm की हाइड्रोजन रेखा कहाँ दिखती है?",
  "q2":"एक मंदाकिनी {v} km/s से दूर जा रही है। H = 21.5 km/s प्रति दस लाख प्रकाश वर्ष लेकर, वह कितनी दूर है?",
  "a2":"लगभग {d} दस लाख प्रकाश वर्ष",
  "q3":"एक मंदाकिनी की 656.3 nm हाइड्रोजन रेखा {o} nm पर दिखती है। उसका अभिरक्त विस्थापन क्या है, और वह कितनी तेज़ी से दूर जा रही है?",
  "q4":"ताप T पर चमकती वस्तु सबसे अधिक प्रकाश λ = 2.9 mm·K ÷ T पर देती है। {T} K पर विकिरण का शिखर किस तरंगदैर्घ्य पर है?",
  "c.lab":"प्रयोगशाला में हाइड्रोजन रेखाएँ","c.far":"{d} दस लाख प्रकाश वर्ष दूर मंदाकिनी","c.red":"रेखाएँ लाल की ओर खिसकीं","c.xd":"दूरी (दस लाख प्रकाश वर्ष)","c.yv":"चाल (km/s)","c.bread":"रोटी फूलने पर किशमिश दूर होती हैं",
  "c.cmb":"पूरा आकाश सूक्ष्मतरंगों में","c.tiny":"छोटे गर्म-ठंडे धब्बे: मंदाकिनियों के बीज","c.hhe":"पहले मिनट: लगभग 75 % हाइड्रोजन, 25 % हीलियम",
  "c.spiral":"सर्पिल (आकाशगंगा)","c.ellip":"दीर्घवृत्ताकार","c.irr":"अनियमित","c.andro":"दूरी {d} दस लाख प्रकाश वर्ष",
  "c.age":"आयु ≈ {a} अरब वर्ष","c.now":"अवस्था: {e}","c.light":"प्रकाश {d} दस लाख वर्ष पहले चला"
 },
 te:{
  "sw.ageNear":"కొలిచిన 13.8 బిలియన్ సంవత్సరాలకు దగ్గరగా","sw.ageFar":"కానీ కొలతలు 13.8 బిలియన్ సంవత్సరాలు చూపిస్తాయి, కాబట్టి నిజమైన H సుమారు 21.5","sw.speed":"వేగం = H × దూరం = {H} × {d} {eq} <b>{v} km/s</b> (ప్రతి సెకనుకు ఎన్ని కిలోమీటర్లు), మన నుంచి దూరంగా.","sw.rs0":"ఒక గెలాక్సీ {d} మిలియన్ కాంతి సంవత్సరాల దూరంలో ఉంది (కాంతి సంవత్సరం: ఒక సంవత్సరంలో కాంతి ప్రయాణించే దూరం). దాని హైడ్రోజన్ కాంతి 656.3 nm వద్ద ఉండాలి (nm: తరంగదైర్ఘ్యపు చాలా చిన్న యూనిట్, కాంతి తరంగం పొడవు).","sw.hb0":"ఒక గెలాక్సీ {d} మిలియన్ కాంతి సంవత్సరాల దూరంలో ఉంది. <b>హబుల్ స్థిరాంకం</b> H = {H} చెబుతుంది: ప్రతి అదనపు మిలియన్ కాంతి సంవత్సరాలకు వేగం {H} km/s పెరుగుతుంది.","sw.rs1":"అంతరిక్షం <b>విస్తరిస్తోంది</b>, ఊదుతున్న బెలూన్‌లాగా. దాన్ని దాటే కాంతి సాగి పొడవైన, ఎర్రని తరంగాలుగా మారుతుంది: అదే <b>ఎరుపు విస్థాపనం</b>.","sw.hb1":"అంతరిక్షం <b>విస్తరిస్తోంది</b>, ఎండుద్రాక్షలున్న రొట్టె ఉబ్బినట్లుగా: ప్రతి ఎండుద్రాక్షా మిగతా వాటి నుంచి దూరమవుతుంది, దూరంగా ఉన్నవి అత్యంత వేగంగా దూరమవుతాయి.","sw.rs3":"దానివల్ల కాంతి {v} ÷ 299,792 (కాంతి వేగం) ≈ {z} % సాగుతుంది, కాబట్టి 656.3 nm రేఖ <b>{lam} nm</b> వద్దకు చేరుతుంది, ఎరుపు వైపు జరిగి.","sw.rs3ir":"దానివల్ల కాంతి {v} ÷ 299,792 (కాంతి వేగం) ≈ {z} % సాగుతుంది, కాబట్టి 656.3 nm రేఖ <b>{lam} nm</b> వద్దకు చేరుతుంది, ఎరుపును దాటి మన కళ్ళు చూడలేని పరారుణంలోకి.","sw.hb3":"విస్తరణను వెనక్కి నడపండి: అన్నీ సుమారు 1 ÷ H ≈ <b>{age} బిలియన్ సంవత్సరాల</b> క్రితం కలిసి ఉన్నాయి, {agec}.","sw.rsTry":"ప్రయత్నించండి: దూరం స్లైడర్‌ను కదిలించి, ఎరుపు రేఖలు ఇంకా జరగడం చూడండి.","sw.hbTry":"ప్రయత్నించండి: H ని పెంచండి. వేగాలు పెరుగుతాయి, 1 ÷ H నుంచి వచ్చే వయసు తగ్గుతుంది.","sw.cm0":"ఆకాశం మొత్తం <b>సూక్ష్మ తరంగాలతో</b> (రేడియో లాంటి తరంగాలు) మసకగా మెరుస్తుంది, ప్రతి దిశ నుంచీ ఒకేలా. బోర్డు మహావిస్ఫోటనం తర్వాత {tl} బిలియన్ సంవత్సరాల వద్ద ఉంది.","sw.cm1":"<b>మహావిస్ఫోటనం</b> (విశ్వపు వేడి, దట్టమైన ప్రారంభం) తర్వాత సుమారు 380,000 సంవత్సరాలకు అది కాంతి స్వేచ్ఛగా ప్రయాణించేంతగా చల్లబడింది. ఆ పాత కాంతి ఇంకా వస్తూనే ఉంది.","sw.cm2":"అంతరిక్షం ఆ కాంతిని ఎంతగా సాగదీసిందంటే, ఈరోజు అది కేవలం 2.7 K (సాధ్యమైన అత్యంత చల్లని ఉష్ణోగ్రత కంటే 2.7 డిగ్రీలు ఎక్కువ).","sw.cm3":"అందులోని చిన్న వేడి, చల్లని మచ్చలే గెలాక్సీలకు <b>విత్తనాలు</b>. ఈరోజు విశ్వం వయసు 13.8 బిలియన్ సంవత్సరాలు.","sw.cmTry":"ప్రయత్నించండి: కాలం స్లైడర్‌ను కదిలించి, దశ మారడం చూడండి: ఇప్పుడు అది \"{ev}\".","sw.tl0":"మనం <b>మహావిస్ఫోటనం</b> (విశ్వపు వేడి, దట్టమైన ప్రారంభం) తర్వాత {tl} బిలియన్ సంవత్సరాల వద్ద ఉన్నాం. ఈ సమయంలో: <b>{ev}</b>.","sw.tl1":"విశ్వం చాలా చిన్నగా, వేడిగా మొదలై, అప్పటి నుంచి <b>విస్తరిస్తూ</b> చల్లబడుతూ ఉంది, వ్యాపిస్తున్న వాయు మేఘంలాగా.","sw.tl2":"ముందు హైడ్రోజన్, హీలియం వచ్చాయి, తర్వాత 380,000 సంవత్సరాలకు స్వేచ్ఛా కాంతి, మొదటి నక్షత్రాలు, గెలాక్సీలు, 9.2 బిలియన్ సంవత్సరాలకు సూర్యుడు, భూమి. ఈరోజు 13.8 బిలియన్ సంవత్సరాలు.","sw.tl3":"H = {H} నుంచి వయసు సుమారు 1 ÷ H ≈ {age} బిలియన్ సంవత్సరాలు, {agec}.","sw.tlTry":"ప్రయత్నించండి: కాలం స్లైడర్‌ను 0 నుంచి 13.8 వరకు కదిలించి, కాలరేఖలోని ప్రతి దశ వెలగడం చూడండి.","sw.ga0":"ఒక గెలాక్సీ (గురుత్వాకర్షణతో కలిసి ఉన్న నక్షత్రాలు, వాయువు, ధూళి గల భారీ సమూహం) {d} మిలియన్ కాంతి సంవత్సరాల దూరంలో ఉంది. దాని కాంతి {d} మిలియన్ సంవత్సరాల క్రితం బయలుదేరింది.","sw.ga1":"గెలాక్సీలు మన పాలపుంతలాంటి సర్పిలాలు, నునుపైన దీర్ఘవృత్తాకారాలు, క్రమరహితమైనవిగా ఉంటాయి. అంతరిక్షం <b>విస్తరిస్తోంది</b> కాబట్టి దూరపు గెలాక్సీలు మన నుంచి దూరమవుతాయి.","sw.gaNear":"కానీ ఈ గెలాక్సీ దగ్గరగా ఉంది. మన దగ్గర <b>గురుత్వాకర్షణ</b> విస్తరణను జయిస్తుంది: ఆండ్రోమెడా (2.5 మిలియన్ కాంతి సంవత్సరాల దూరం) నిజానికి మన వైపు వస్తోంది.","sw.gaFar":"గెలాక్సీ ఎంత దూరమైతే అంత వేగంగా దూరమవుతుంది. రెట్టింపు దూరం అంటే రెట్టింపు వేగం.","sw.gaTry":"ప్రయత్నించండి: దూరం స్లైడర్‌ను కదిలించి, కుడి ప్యానెల్‌లో వేగం పెరగడం చూడండి.",
  "name":"విస్తరిస్తున్న విశ్వం, మహావిస్ఫోటనం",
  "fsub":"v = గెలాక్సీ దూరమయ్యే వేగం, d = దాని దూరం మిలియన్ కాంతి సంవత్సరాల్లో, H = హబుల్ స్థిరాంకం (≈ మిలియన్ కాంతి సంవత్సరాలకు 21.5 km/s); z = ఎరుపు విస్థాపనం, దాని కాంతి సాగే భాగం",
  "idea":"గెలాక్సీలు మనకు దూరమవుతున్నాయి; ఎంత దూరమో అంత వేగంగా: అంతరిక్షమే విస్తరిస్తోంది. విస్తరణను వెనక్కి నడిపితే సుమారు 13.8 బిలియన్ సంవత్సరాల క్రితం వేడి, దట్టమైన ఆరంభం, మహావిస్ఫోటనం, కనిపిస్తుంది. మూడు సాక్ష్యాలు దీనికి మద్దతు ఇస్తాయి: గెలాక్సీల ఎరుపు విస్థాపనం, విశ్వ సూక్ష్మ తరంగ నేపథ్యం (తొలి విశ్వపు మసక వెలుగు), తొలి నిమిషాల్లో ఏర్పడిన హైడ్రోజన్, హీలియం పరిమాణాలు.",
  "p.d":"దూరం (మిలియన్ కాంతి సంవత్సరాలు)","p.H":"హబుల్ స్థిరాంకం H (మిలియన్ కాంతి సంవత్సరాలకు)","p.tl":"మహావిస్ఫోటనం తర్వాత కాలం (బిలియన్ సంవత్సరాలు)",
  "ex.redshift":"🌈 గెలాక్సీల ఎరుపు విస్థాపనం","ex.hubble":"📈 హబుల్ నియమం: అంతరిక్షం విస్తరిస్తోంది","ex.cmb":"📡 విశ్వ సూక్ష్మ తరంగ నేపథ్యం","ex.timeline":"⏳ మహావిస్ఫోటన కాలరేఖ","ex.galaxies":"🌌 దగ్గరి, దూరపు గెలాక్సీలు",
  "v.v":"దూరమయ్యే వేగం","v.z":"ఎరుపు విస్థాపనం z","v.lam":"హైడ్రోజన్ గీత 656.3 nm చేరేది","v.age":"1 ÷ H నుండి వయసు (బిలియన్ సంవత్సరాలు)",
  "e.bang":"మహావిస్ఫోటనం: హైడ్రోజన్, హీలియం ఏర్పడ్డాయి","e.cmb":"కాంతి విడుదలైంది (నేపథ్య వికిరణం)","e.stars":"తొలి నక్షత్రాలు","e.gal":"గెలాక్సీలు పెరిగాయి","e.sun":"సూర్యుడు, భూమి ఏర్పడ్డాయి","e.now":"నేడు",
  "t1":"{d} మిలియన్ కాంతి సంవత్సరాల దూరంలోని గెలాక్సీ సుమారు {v} km/s తో దూరమవుతోంది; దాని కాంతి {z} % సాగుతుంది, కాబట్టి 656.3 nm హైడ్రోజన్ గీత {lam} nm వద్ద చేరుతుంది. విస్తరణను వెనక్కి నడిపితే వయసు సుమారు {age} బిలియన్ సంవత్సరాలు. మహావిస్ఫోటనం తర్వాత {tl} బిలియన్ సంవత్సరాలకు: {e}.",
  "t2.redshift":"గీతలు ఎందుకు జరుగుతాయి: విస్తరించే అంతరిక్షంలో ప్రయాణించే కాంతి తరంగాలు సాగి పొడవైన, ఎర్రని తరంగదైర్ఘ్యాలకు మారుతాయి. దూరపు గెలాక్సీల్లో హైడ్రోజన్, ఇతర మూలకాల నల్లని గీతలు పొడవైన తరంగదైర్ఘ్యాల వద్ద కనిపిస్తాయి.",
  "t3.redshift":"అడగండి: మన వైపు వచ్చే నక్షత్రం నీలి విస్థాపనం చూపిస్తుంది. ప్రతి దూరపు గెలాక్సీ నీలి విస్థాపనం చూపిస్తే దాని అర్థం ఏమిటి?",
  "t4.redshift":"వెస్టో స్లైఫర్ 1910 దశకంలో గెలాక్సీల ఎరుపు విస్థాపనాలను కొలిచారు; దూరమయ్యే సైరన్ ఎందుకు బొంగురుగా వినిపిస్తుందో అదే డాప్లర్ భావన వివరిస్తుంది.",
  "t2.hubble":"హబుల్ నియమం (1929): గెలాక్సీ వేగం దాని దూరానికి అనులోమానుపాతం. ఉబ్బే రొట్టెలోని ఎండుద్రాక్షల్లాగే ప్రతి గెలాక్సీ మిగతావి దూరమవుతున్నట్లు చూస్తుంది; కేంద్రం లేదు.",
  "t3.hubble":"అడగండి: H ఎక్కువైతే విశ్వం తక్కువ వయసుదా, ఎక్కువ వయసుదా? స్లైడర్ కదిలించి చూడండి.",
  "t4.hubble":"ఎడ్విన్ హబుల్, మిల్టన్ హ్యూమసన్ మౌంట్ విల్సన్ దూరదర్శినిని వాడారు; నేడు హబుల్, జేమ్స్ వెబ్ అంతరిక్ష దూరదర్శినులు బిలియన్ల కాంతి సంవత్సరాల దూరపు గెలాక్సీలను కొలుస్తాయి.",
  "t2.cmb":"విశ్వ సూక్ష్మ తరంగ నేపథ్యం మహావిస్ఫోటనం తర్వాత సుమారు 3 లక్షల 80 వేల సంవత్సరాలకు, పరమాణువులు ఏర్పడేంత విశ్వం చల్లబడినప్పుడు విడుదలైన కాంతి. విస్తరణ దాన్ని కేవలం 2.7 K సూక్ష్మ తరంగాలుగా సాగదీసింది; అది అన్ని దిశల నుండి సమానంగా వస్తుంది.",
  "t3.cmb":"అడగండి: చిన్న వేడి, చల్లని మచ్చలు (లక్షలో 1 భాగం) ఎందుకు ముఖ్యం? (అవి గెలాక్సీల విత్తనాలు.)",
  "t4.cmb":"ఆర్నో పెన్జియాస్, రాబర్ట్ విల్సన్ 1965లో తమ యాంటెనాలో వచ్చిన గరగర శబ్దంగా దీన్ని అనుకోకుండా కనుగొన్నారు; తర్వాత ఉపగ్రహాలు (కోబ్, డబ్ల్యూమ్యాప్, ప్లాంక్) దాన్ని వివరంగా పటంగా గీశాయి.",
  "t2.timeline":"కాలరేఖ: తొలి నిమిషాల్లో విశ్వం హైడ్రోజన్, హీలియం తయారు చేసింది (ద్రవ్యరాశిలో సుమారు 3 : 1, మనం కొలిచినట్లే); 3 లక్షల 80 వేల ఏళ్లకు కాంతి విడుదలైంది; కొన్ని వందల మిలియన్ ఏళ్లలో తొలి నక్షత్రాలు వెలిగాయి; గెలాక్సీలు పెరిగాయి; సూర్యుడు సుమారు 4.6 బిలియన్ ఏళ్ల క్రితం ఏర్పడ్డాడు.",
  "t3.timeline":"అడగండి: విశ్వపు 13.8 బిలియన్ ఏళ్లు ఒక క్యాలెండర్ సంవత్సరమైతే, సూర్యుడు ఏ రోజు ఏర్పడతాడు? (సెప్టెంబరు మొదట్లో.)",
  "t4.timeline":"మీ శరీరంలోని నీటిలో ఎక్కువ హైడ్రోజన్ మహావిస్ఫోటనం తర్వాత తొలి నిమిషాల్లో ఏర్పడింది; బరువైన పరమాణువులు తర్వాత నక్షత్రాల్లో తయారయ్యాయి.",
  "t2.galaxies":"గెలాక్సీలు గురుత్వంతో కలిసి ఉన్న నక్షత్రాలు, వాయువు, ధూళి భారీ వ్యవస్థలు: పాలపుంత వంటి సర్పిలాలు, నునుపైన దీర్ఘవృత్తాకారాలు, క్రమరహితాలు. అవి వందల బిలియన్లు ఉన్నాయి.",
  "t3.galaxies":"అడగండి: ఆండ్రోమెడా 25 లక్షల కాంతి సంవత్సరాల దూరంలో ఉండి మన వైపు వస్తోంది. దూరపు గెలాక్సీల్లా దానికి ఎరుపు విస్థాపనం ఎందుకు లేదు? (దగ్గరలో గురుత్వం విస్తరణను గెలుస్తుంది.)",
  "t4.galaxies":"పాలపుంత, ఆండ్రోమెడా, సుమారు 80 చిన్న గెలాక్సీలు స్థానిక సమూహం. భారత ఖగోళ శాస్త్రవేత్తలు ఆస్ట్రోశాట్ దూరదర్శిని, పుణే దగ్గరి జెయింట్ మీటర్‌వేవ్ రేడియో దూరదర్శినితో గెలాక్సీలను అధ్యయనం చేస్తారు.",
  "q1":"బోర్డుపై: ఒక గెలాక్సీ {d} మిలియన్ కాంతి సంవత్సరాల దూరంలో ఉంది, H = మిలియన్ కాంతి సంవత్సరాలకు {H} km/s. అది ఎంత వేగంగా దూరమవుతోంది, ఎరుపు విస్థాపనం ఎంత, 656.3 nm హైడ్రోజన్ గీత ఎక్కడ కనిపిస్తుంది?",
  "q2":"ఒక గెలాక్సీ {v} km/s తో దూరమవుతోంది. H = మిలియన్ కాంతి సంవత్సరాలకు 21.5 km/s తీసుకుంటే అది ఎంత దూరం?",
  "a2":"సుమారు {d} మిలియన్ కాంతి సంవత్సరాలు",
  "q3":"ఒక గెలాక్సీ నుండి 656.3 nm హైడ్రోజన్ గీత {o} nm వద్ద కనిపించింది. దాని ఎరుపు విస్థాపనం ఎంత, ఎంత వేగంగా దూరమవుతోంది?",
  "q4":"ఉష్ణోగ్రత T వద్ద మెరిసే వస్తువు ఎక్కువ కాంతిని λ = 2.9 mm·K ÷ T వద్ద ఇస్తుంది. {T} K వికిరణం శిఖరం ఏ తరంగదైర్ఘ్యం?",
  "c.lab":"ప్రయోగశాలలో హైడ్రోజన్ గీతలు","c.far":"{d} మిలియన్ కాంతి సంవత్సరాల దూరపు గెలాక్సీ","c.red":"గీతలు ఎరుపు వైపు జరిగాయి","c.xd":"దూరం (మిలియన్ కాంతి సంవత్సరాలు)","c.yv":"వేగం (km/s)","c.bread":"రొట్టె ఉబ్బితే ఎండుద్రాక్షలు దూరమవుతాయి",
  "c.cmb":"సూక్ష్మ తరంగాల్లో మొత్తం ఆకాశం","c.tiny":"చిన్న వేడి-చల్లని మచ్చలు: గెలాక్సీల విత్తనాలు","c.hhe":"తొలి నిమిషాలు: సుమారు 75 % హైడ్రోజన్, 25 % హీలియం",
  "c.spiral":"సర్పిల (పాలపుంత)","c.ellip":"దీర్ఘవృత్తాకార","c.irr":"క్రమరహిత","c.andro":"దూరం {d} మిలియన్ కాంతి సంవత్సరాలు",
  "c.age":"వయసు ≈ {a} బిలియన్ సంవత్సరాలు","c.now":"దశ: {e}","c.light":"కాంతి {d} మిలియన్ ఏళ్ల క్రితం బయలుదేరింది"
 },
 ta:{
  "sw.ageNear":"அளக்கப்பட்ட 13.8 பில்லியன் ஆண்டுகளுக்கு அருகில்","sw.ageFar":"ஆனால் அளவீடுகள் 13.8 பில்லியன் ஆண்டுகள் எனக் காட்டுகின்றன, எனவே உண்மையான H சுமார் 21.5","sw.speed":"வேகம் = H × தொலைவு = {H} × {d} {eq} <b>{v} km/s</b> (ஒவ்வொரு வினாடிக்கும் எத்தனை கிலோமீட்டர்), நம்மிடமிருந்து விலகி.","sw.rs0":"ஒரு விண்மீன் திரள் {d} மில்லியன் ஒளியாண்டுகள் தொலைவில் உள்ளது (ஒளியாண்டு: ஓர் ஆண்டில் ஒளி செல்லும் தொலைவு). அதன் ஹைட்ரஜன் ஒளி 656.3 nm இல் இருக்க வேண்டும் (nm: அலைநீளத்தின் மிகச் சிறிய அலகு, ஒளி அலையின் நீளம்).","sw.hb0":"ஒரு விண்மீன் திரள் {d} மில்லியன் ஒளியாண்டுகள் தொலைவில் உள்ளது. <b>ஹபிள் மாறிலி</b> H = {H} சொல்கிறது: ஒவ்வொரு கூடுதல் மில்லியன் ஒளியாண்டுக்கும் வேகம் {H} km/s கூடுகிறது.","sw.rs1":"விண்வெளி <b>விரிவடைகிறது</b>, ஊதப்படும் பலூன் போல. அதைக் கடக்கும் ஒளி நீண்டு, நீளமான, சிவப்பான அலைகளாகிறது: இதுவே <b>செம்பெயர்ச்சி</b>.","sw.hb1":"விண்வெளி <b>விரிவடைகிறது</b>, உலர் திராட்சை உள்ள ரொட்டி உப்புவது போல: ஒவ்வொரு திராட்சையும் மற்ற எல்லாவற்றிலிருந்தும் விலகுகிறது, தொலைவில் உள்ளவை மிக வேகமாக விலகுகின்றன.","sw.rs3":"இதனால் ஒளி {v} ÷ 299,792 (ஒளியின் வேகம்) ≈ {z} % நீள்கிறது, எனவே 656.3 nm கோடு <b>{lam} nm</b> இல் வந்து சேர்கிறது, சிவப்பு நோக்கி நகர்ந்து.","sw.rs3ir":"இதனால் ஒளி {v} ÷ 299,792 (ஒளியின் வேகம்) ≈ {z} % நீள்கிறது, எனவே 656.3 nm கோடு <b>{lam} nm</b> இல் வந்து சேர்கிறது, சிவப்பைத் தாண்டி நம் கண்கள் பார்க்க முடியாத அகச்சிவப்புக்குள்.","sw.hb3":"விரிவைப் பின்னோக்கி ஓட்டுங்கள்: எல்லாம் சுமார் 1 ÷ H ≈ <b>{age} பில்லியன் ஆண்டுகளுக்கு</b> முன் ஒன்றாக இருந்தன, {agec}.","sw.rsTry":"முயன்று பாருங்கள்: தொலைவு நகர்த்தியை நகர்த்தி, சிவப்புக் கோடுகள் இன்னும் நகர்வதைப் பாருங்கள்.","sw.hbTry":"முயன்று பாருங்கள்: H ஐப் பெரிதாக்குங்கள். வேகங்கள் கூடுகின்றன, 1 ÷ H இலிருந்து வரும் வயது குறைகிறது.","sw.cm0":"வானம் முழுவதும் <b>நுண்ணலைகளால்</b> (வானொலி போன்ற அலைகள்) மங்கலாக ஒளிர்கிறது, எல்லாத் திசைகளிலிருந்தும் ஒரே மாதிரி. பலகை பெருவெடிப்புக்குப் பின் {tl} பில்லியன் ஆண்டுகளில் உள்ளது.","sw.cm1":"<b>பெருவெடிப்புக்குப்</b> (அண்டத்தின் சூடான, அடர்த்தியான தொடக்கம்) பின் சுமார் 380,000 ஆண்டுகளில், ஒளி சுதந்திரமாகப் பயணிக்கும் அளவுக்கு அது குளிர்ந்தது. அந்தப் பழைய ஒளி இன்னும் வந்துகொண்டிருக்கிறது.","sw.cm2":"விண்வெளி அந்த ஒளியை எவ்வளவு நீட்டியுள்ளது என்றால், இன்று அது வெறும் 2.7 K (சாத்தியமான மிகக் குளிர்ந்த வெப்பநிலையை விட 2.7 பாகை அதிகம்).","sw.cm3":"அதிலுள்ள சிறு சூடான, குளிர்ந்த புள்ளிகளே விண்மீன் திரள்களின் <b>விதைகள்</b>. இன்று அண்டத்தின் வயது 13.8 பில்லியன் ஆண்டுகள்.","sw.cmTry":"முயன்று பாருங்கள்: நேர நகர்த்தியை நகர்த்தி, கட்டம் மாறுவதைப் பாருங்கள்: இப்போது அது \"{ev}\".","sw.tl0":"நாம் <b>பெருவெடிப்புக்குப்</b> (அண்டத்தின் சூடான, அடர்த்தியான தொடக்கம்) பின் {tl} பில்லியன் ஆண்டுகளில் இருக்கிறோம். இந்த நேரத்தில்: <b>{ev}</b>.","sw.tl1":"அண்டம் மிகச் சிறியதாகவும் சூடாகவும் தொடங்கி, அன்றிலிருந்து <b>விரிவடைந்து</b> குளிர்ந்து வருகிறது, பரவும் வாயு மேகம் போல.","sw.tl2":"முதலில் ஹைட்ரஜனும் ஹீலியமும் வந்தன, பிறகு 380,000 ஆண்டுகளில் சுதந்திர ஒளி, முதல் விண்மீன்கள், திரள்கள், 9.2 பில்லியன் ஆண்டுகளில் சூரியனும் பூமியும். இன்று 13.8 பில்லியன் ஆண்டுகள்.","sw.tl3":"H = {H} இலிருந்து வயது சுமார் 1 ÷ H ≈ {age} பில்லியன் ஆண்டுகள், {agec}.","sw.tlTry":"முயன்று பாருங்கள்: நேர நகர்த்தியை 0 முதல் 13.8 வரை நகர்த்தி, காலவரிசையின் ஒவ்வொரு கட்டமும் ஒளிர்வதைப் பாருங்கள்.","sw.ga0":"ஒரு விண்மீன் திரள் (ஈர்ப்பால் பிணைந்த விண்மீன்கள், வாயு, தூசு ஆகியவற்றின் பெரும் கூட்டம்) {d} மில்லியன் ஒளியாண்டுகள் தொலைவில் உள்ளது. அதன் ஒளி {d} மில்லியன் ஆண்டுகளுக்கு முன் புறப்பட்டது.","sw.ga1":"விண்மீன் திரள்கள் நம் பால்வழி போன்ற சுருள்களாகவும், மென்மையான நீள்வட்டங்களாகவும், ஒழுங்கற்றவையாகவும் உள்ளன. விண்வெளி <b>விரிவடைவதால்</b> தொலைவுத் திரள்கள் நம்மிடமிருந்து விலகுகின்றன.","sw.gaNear":"ஆனால் இந்தத் திரள் அருகில் உள்ளது. நம் அருகில் <b>ஈர்ப்பு</b> விரிவை வெல்கிறது: ஆண்ட்ரோமெடா (2.5 மில்லியன் ஒளியாண்டுகள் தொலைவு) உண்மையில் நம்மை நோக்கி வருகிறது.","sw.gaFar":"திரள் எவ்வளவு தொலைவோ அவ்வளவு வேகமாக விலகுகிறது. இரு மடங்கு தொலைவு என்றால் இரு மடங்கு வேகம்.","sw.gaTry":"முயன்று பாருங்கள்: தொலைவு நகர்த்தியை நகர்த்தி, வலப் பலகத்தில் வேகம் கூடுவதைப் பாருங்கள்.",
  "name":"விரியும் அண்டமும் பெருவெடிப்பும்",
  "fsub":"v = விண்மீன் திரள் விலகும் வேகம், d = அதன் தொலைவு மில்லியன் ஒளியாண்டுகளில், H = ஹபிள் மாறிலி (≈ மில்லியன் ஒளியாண்டுக்கு 21.5 km/s); z = செம்பெயர்ச்சி, அதன் ஒளி நீளும் பங்கு",
  "idea":"விண்மீன் திரள்கள் நம்மிடமிருந்து விலகிச் செல்கின்றன; எவ்வளவு தொலைவோ அவ்வளவு வேகமாக: விண்வெளியே விரிகிறது. விரிவைப் பின்னோக்கி ஓட்டினால் சுமார் 13.8 பில்லியன் ஆண்டுகளுக்கு முன் சூடான, அடர்த்தியான தொடக்கம், பெருவெடிப்பு, தெரிகிறது. மூன்று சான்றுகள் இதை ஆதரிக்கின்றன: திரள்களின் செம்பெயர்ச்சி, அண்ட நுண்ணலைப் பின்புலம் (தொடக்க அண்டத்தின் மங்கிய ஒளி), முதல் நிமிடங்களில் உருவான ஹைட்ரஜன், ஹீலியம் அளவுகள்.",
  "p.d":"தொலைவு (மில்லியன் ஒளியாண்டுகள்)","p.H":"ஹபிள் மாறிலி H (மில்லியன் ஒளியாண்டுக்கு)","p.tl":"பெருவெடிப்புக்குப் பின் காலம் (பில்லியன் ஆண்டுகள்)",
  "ex.redshift":"🌈 விண்மீன் திரள்களின் செம்பெயர்ச்சி","ex.hubble":"📈 ஹபிள் விதி: விண்வெளி விரிகிறது","ex.cmb":"📡 அண்ட நுண்ணலைப் பின்புலம்","ex.timeline":"⏳ பெருவெடிப்புக் காலவரிசை","ex.galaxies":"🌌 அருகிலும் தொலைவிலும் திரள்கள்",
  "v.v":"விலகும் வேகம்","v.z":"செம்பெயர்ச்சி z","v.lam":"ஹைட்ரஜன் கோடு 656.3 nm வந்தடைவது","v.age":"1 ÷ H இலிருந்து வயது (பில்லியன் ஆண்டுகள்)",
  "e.bang":"பெருவெடிப்பு: ஹைட்ரஜன், ஹீலியம் உருவாயின","e.cmb":"ஒளி விடுபட்டது (பின்புலக் கதிர்வீச்சு)","e.stars":"முதல் விண்மீன்கள்","e.gal":"திரள்கள் வளர்ந்தன","e.sun":"சூரியனும் பூமியும் உருவாயின","e.now":"இன்று",
  "t1":"{d} மில்லியன் ஒளியாண்டு தொலைவிலுள்ள திரள் சுமார் {v} km/s வேகத்தில் விலகுகிறது; அதன் ஒளி {z} % நீள்கிறது, எனவே 656.3 nm ஹைட்ரஜன் கோடு {lam} nm இல் வருகிறது. விரிவைப் பின்னோக்கி ஓட்டினால் வயது சுமார் {age} பில்லியன் ஆண்டுகள். பெருவெடிப்புக்குப் பின் {tl} பில்லியன் ஆண்டுகளில்: {e}.",
  "t2.redshift":"கோடுகள் ஏன் நகர்கின்றன: விரியும் விண்வெளியில் பயணிக்கும் ஒளியின் அலைகள் நீண்டு, நீளமான சிவப்பு அலைநீளங்களாகின்றன. தொலைதூரத் திரள்களில் ஹைட்ரஜன் மற்றும் பிற தனிமங்களின் கருப்புக் கோடுகள் நீண்ட அலைநீளங்களில் தெரிகின்றன.",
  "t3.redshift":"கேளுங்கள்: நம்மை நோக்கி வரும் விண்மீன் நீலப்பெயர்ச்சி காட்டுகிறது. எல்லாத் தொலைதூரத் திரள்களும் நீலப்பெயர்ச்சி காட்டினால் அதன் பொருள் என்ன?",
  "t4.redshift":"வெஸ்டோ ஸ்லைஃபர் 1910 களில் திரள்களின் செம்பெயர்ச்சியை அளந்தார்; விலகும் சைரன் ஏன் தாழ்ந்து ஒலிக்கிறது என்பதையும் அதே டாப்ளர் கருத்து விளக்குகிறது.",
  "t2.hubble":"ஹபிள் விதி (1929): திரளின் வேகம் அதன் தொலைவுக்கு நேர்விகிதம். உப்பும் ரொட்டியில் உலர்திராட்சை போல ஒவ்வொரு திரளும் மற்றவை விலகுவதைப் பார்க்கிறது; மையம் இல்லை.",
  "t3.hubble":"கேளுங்கள்: H பெரிதானால் அண்டம் இளையதா, மூத்ததா? நழுவியை நகர்த்திப் பாருங்கள்.",
  "t4.hubble":"எட்வின் ஹபிளும் மில்டன் ஹ்யூமசனும் மவுண்ட் வில்சன் தொலைநோக்கியைப் பயன்படுத்தினர்; இன்று ஹபிள், ஜேம்ஸ் வெப் விண்வெளித் தொலைநோக்கிகள் பில்லியன் கணக்கான ஒளியாண்டு தொலைவுத் திரள்களை அளக்கின்றன.",
  "t2.cmb":"அண்ட நுண்ணலைப் பின்புலம் என்பது பெருவெடிப்புக்குச் சுமார் 3 லட்சத்து 80 ஆயிரம் ஆண்டுகளுக்குப் பின், அணுக்கள் உருவாகும் அளவு அண்டம் குளிர்ந்தபோது விடுபட்ட ஒளி. விரிவு அதை வெறும் 2.7 K நுண்ணலைகளாக நீட்டியுள்ளது; அது எல்லாத் திசைகளிலிருந்தும் சமமாக வருகிறது.",
  "t3.cmb":"கேளுங்கள்: சிறிய சூடான, குளிர்ந்த புள்ளிகள் (1 லட்சத்தில் 1 பங்கு) ஏன் முக்கியம்? (அவையே திரள்களின் விதைகள்.)",
  "t4.cmb":"ஆர்னோ பென்ஸியாஸ், ராபர்ட் வில்சன் 1965 இல் தங்கள் அலைவாங்கியில் ஓர் இரைச்சலாகத் தற்செயலாக இதைக் கண்டனர்; பின்னர் செயற்கைக்கோள்கள் (கோப், டபிள்யூமேப், பிளாங்க்) அதை விரிவாக வரைபடமாக்கின.",
  "t2.timeline":"காலவரிசை: முதல் நிமிடங்களில் அண்டம் ஹைட்ரஜனையும் ஹீலியத்தையும் உருவாக்கியது (நிறையில் சுமார் 3 : 1, நாம் அளப்பது போலவே); 3 லட்சத்து 80 ஆயிரம் ஆண்டுகளில் ஒளி விடுபட்டது; சில நூறு மில்லியன் ஆண்டுகளில் முதல் விண்மீன்கள் ஒளிர்ந்தன; திரள்கள் வளர்ந்தன; சூரியன் சுமார் 4.6 பில்லியன் ஆண்டுகளுக்கு முன் உருவானது.",
  "t3.timeline":"கேளுங்கள்: அண்டத்தின் 13.8 பில்லியன் ஆண்டுகள் ஒரு நாட்காட்டி ஆண்டு என்றால், சூரியன் எந்த நாளில் உருவாகும்? (செப்டம்பர் தொடக்கத்தில்.)",
  "t4.timeline":"உங்கள் உடலின் நீரிலுள்ள பெரும்பாலான ஹைட்ரஜன் பெருவெடிப்பின் முதல் நிமிடங்களில் உருவானது; கனமான அணுக்கள் பின்னர் விண்மீன்களில் உருவாயின.",
  "t2.galaxies":"விண்மீன் திரள்கள் ஈர்ப்பால் கட்டுண்ட விண்மீன்கள், வாயு, தூசியின் பெரும் அமைப்புகள்: பால்வழி போன்ற சுருள், மென்மையான நீள்வட்டம், ஒழுங்கற்றவை. அவை பல நூறு பில்லியன் உள்ளன.",
  "t3.galaxies":"கேளுங்கள்: ஆண்ட்ரோமெடா 25 லட்சம் ஒளியாண்டு தொலைவில் நம்மை நோக்கி வருகிறது. தொலைதூரத் திரள்கள் போல ஏன் செம்பெயர்ச்சி இல்லை? (அருகில் ஈர்ப்பு விரிவை வெல்கிறது.)",
  "t4.galaxies":"பால்வழி, ஆண்ட்ரோமெடா, சுமார் 80 சிறிய திரள்கள் உள்ளூர்க் குழுவை அமைக்கின்றன. இந்திய வானியலாளர்கள் ஆஸ்ட்ரோசாட் தொலைநோக்கி, புனே அருகிலுள்ள மாபெரும் மீட்டர் அலை வானொலித் தொலைநோக்கி மூலம் திரள்களை ஆய்கின்றனர்.",
  "q1":"பலகையில்: ஒரு திரள் {d} மில்லியன் ஒளியாண்டு தொலைவில், H = மில்லியன் ஒளியாண்டுக்கு {H} km/s. அது எவ்வளவு வேகமாக விலகுகிறது, அதன் செம்பெயர்ச்சி என்ன, 656.3 nm ஹைட்ரஜன் கோடு எங்கே தெரியும்?",
  "q2":"ஒரு திரள் {v} km/s வேகத்தில் விலகுகிறது. H = மில்லியன் ஒளியாண்டுக்கு 21.5 km/s எனக் கொண்டால் அது எவ்வளவு தொலைவில்?",
  "a2":"சுமார் {d} மில்லியன் ஒளியாண்டுகள்",
  "q3":"ஒரு திரளின் 656.3 nm ஹைட்ரஜன் கோடு {o} nm இல் தெரிகிறது. அதன் செம்பெயர்ச்சி என்ன, எவ்வளவு வேகமாக விலகுகிறது?",
  "q4":"வெப்பநிலை T இல் ஒளிரும் பொருள் பெரும்பாலான ஒளியை λ = 2.9 mm·K ÷ T இல் தருகிறது. {T} K கதிர்வீச்சின் உச்சம் எந்த அலைநீளம்?",
  "c.lab":"ஆய்வகத்தில் ஹைட்ரஜன் கோடுகள்","c.far":"{d} மில்லியன் ஒளியாண்டுத் திரள்","c.red":"கோடுகள் சிவப்பு நோக்கி நகர்ந்தன","c.xd":"தொலைவு (மில்லியன் ஒளியாண்டுகள்)","c.yv":"வேகம் (km/s)","c.bread":"ரொட்டி உப்ப உலர்திராட்சைகள் விலகுகின்றன",
  "c.cmb":"நுண்ணலைகளில் முழு வானம்","c.tiny":"சிறு சூடு-குளிர் புள்ளிகள்: திரள்களின் விதைகள்","c.hhe":"முதல் நிமிடங்கள்: சுமார் 75 % ஹைட்ரஜன், 25 % ஹீலியம்",
  "c.spiral":"சுருள் (பால்வழி)","c.ellip":"நீள்வட்டம்","c.irr":"ஒழுங்கற்றது","c.andro":"தொலைவு {d} மில்லியன் ஒளியாண்டுகள்",
  "c.age":"வயது ≈ {a} பில்லியன் ஆண்டுகள்","c.now":"நிலை: {e}","c.light":"ஒளி {d} மில்லியன் ஆண்டுகளுக்கு முன் புறப்பட்டது"
 },
 kn:{
  "sw.ageNear":"ಅಳೆದ 13.8 ಬಿಲಿಯನ್ ವರ್ಷಗಳಿಗೆ ಹತ್ತಿರ","sw.ageFar":"ಆದರೆ ಅಳತೆಗಳು 13.8 ಬಿಲಿಯನ್ ವರ್ಷ ಎನ್ನುತ್ತವೆ, ಆದ್ದರಿಂದ ನಿಜವಾದ H ಸುಮಾರು 21.5","sw.speed":"ವೇಗ = H × ದೂರ = {H} × {d} {eq} <b>{v} km/s</b> (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ಕಿಲೋಮೀಟರ್), ನಮ್ಮಿಂದ ದೂರ ಸರಿಯುತ್ತಾ.","sw.rs0":"ಒಂದು ಗ್ಯಾಲಕ್ಸಿ {d} ಮಿಲಿಯನ್ ಬೆಳಕಿನ ವರ್ಷ ದೂರದಲ್ಲಿದೆ (ಬೆಳಕಿನ ವರ್ಷ: ಒಂದು ವರ್ಷದಲ್ಲಿ ಬೆಳಕು ಸಾಗುವ ದೂರ). ಅದರ ಹೈಡ್ರೋಜನ್ ಬೆಳಕು 656.3 nm ನಲ್ಲಿರಬೇಕು (nm: ತರಂಗದೂರದ ಅತಿ ಚಿಕ್ಕ ಏಕಮಾನ, ಬೆಳಕಿನ ತರಂಗದ ಉದ್ದ).","sw.hb0":"ಒಂದು ಗ್ಯಾಲಕ್ಸಿ {d} ಮಿಲಿಯನ್ ಬೆಳಕಿನ ವರ್ಷ ದೂರದಲ್ಲಿದೆ. <b>ಹಬಲ್ ಸ್ಥಿರಾಂಕ</b> H = {H} ಹೇಳುತ್ತದೆ: ಪ್ರತಿ ಹೆಚ್ಚುವರಿ ಮಿಲಿಯನ್ ಬೆಳಕಿನ ವರ್ಷಕ್ಕೆ ವೇಗ {H} km/s ಹೆಚ್ಚುತ್ತದೆ.","sw.rs1":"ಬಾಹ್ಯಾಕಾಶ <b>ವಿಸ್ತರಿಸುತ್ತಿದೆ</b>, ಊದುತ್ತಿರುವ ಬಲೂನಿನಂತೆ. ಅದನ್ನು ದಾಟುವ ಬೆಳಕು ಹಿಗ್ಗಿ ಉದ್ದವಾದ, ಹೆಚ್ಚು ಕೆಂಪು ತರಂಗಗಳಾಗುತ್ತದೆ: ಇದೇ <b>ಕೆಂಪು ಸ್ಥಾನಪಲ್ಲಟ</b>.","sw.hb1":"ಬಾಹ್ಯಾಕಾಶ <b>ವಿಸ್ತರಿಸುತ್ತಿದೆ</b>, ಒಣದ್ರಾಕ್ಷಿ ಇರುವ ಬ್ರೆಡ್ ಉಬ್ಬುವಂತೆ: ಪ್ರತಿ ಒಣದ್ರಾಕ್ಷಿಯೂ ಉಳಿದ ಎಲ್ಲವುಗಳಿಂದ ದೂರ ಸರಿಯುತ್ತದೆ, ದೂರದವು ಅತಿ ವೇಗವಾಗಿ ದೂರ ಸರಿಯುತ್ತವೆ.","sw.rs3":"ಇದರಿಂದ ಬೆಳಕು {v} ÷ 299,792 (ಬೆಳಕಿನ ವೇಗ) ≈ {z} % ಹಿಗ್ಗುತ್ತದೆ, ಆದ್ದರಿಂದ 656.3 nm ರೇಖೆ <b>{lam} nm</b> ನಲ್ಲಿ ತಲುಪುತ್ತದೆ, ಕೆಂಪಿನ ಕಡೆಗೆ ಸರಿದು.","sw.rs3ir":"ಇದರಿಂದ ಬೆಳಕು {v} ÷ 299,792 (ಬೆಳಕಿನ ವೇಗ) ≈ {z} % ಹಿಗ್ಗುತ್ತದೆ, ಆದ್ದರಿಂದ 656.3 nm ರೇಖೆ <b>{lam} nm</b> ನಲ್ಲಿ ತಲುಪುತ್ತದೆ, ಕೆಂಪನ್ನು ದಾಟಿ ನಮ್ಮ ಕಣ್ಣಿಗೆ ಕಾಣದ ಅವಗೆಂಪಿಗೆ.","sw.hb3":"ವಿಸ್ತರಣೆಯನ್ನು ಹಿಂದಕ್ಕೆ ಓಡಿಸಿ: ಎಲ್ಲವೂ ಸುಮಾರು 1 ÷ H ≈ <b>{age} ಬಿಲಿಯನ್ ವರ್ಷ</b> ಹಿಂದೆ ಒಟ್ಟಿಗಿದ್ದವು, {agec}.","sw.rsTry":"ಪ್ರಯತ್ನಿಸಿ: ದೂರದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಕೆಂಪು ರೇಖೆಗಳು ಇನ್ನಷ್ಟು ಸರಿಯುವುದನ್ನು ನೋಡಿ.","sw.hbTry":"ಪ್ರಯತ್ನಿಸಿ: H ದೊಡ್ಡದು ಮಾಡಿ. ವೇಗಗಳು ಏರುತ್ತವೆ, 1 ÷ H ನಿಂದ ಬರುವ ವಯಸ್ಸು ಕಡಿಮೆಯಾಗುತ್ತದೆ.","sw.cm0":"ಇಡೀ ಆಕಾಶ <b>ಸೂಕ್ಷ್ಮತರಂಗಗಳಿಂದ</b> (ರೇಡಿಯೋ ತರಹದ ತರಂಗಗಳು) ಮಂದವಾಗಿ ಹೊಳೆಯುತ್ತದೆ, ಪ್ರತಿ ದಿಕ್ಕಿನಿಂದಲೂ ಒಂದೇ ರೀತಿ. ಫಲಕ ಮಹಾಸ್ಫೋಟದ {tl} ಬಿಲಿಯನ್ ವರ್ಷ ನಂತರದಲ್ಲಿದೆ.","sw.cm1":"<b>ಮಹಾಸ್ಫೋಟ</b>ದ (ವಿಶ್ವದ ಬಿಸಿಯಾದ, ದಟ್ಟವಾದ ಆರಂಭ) ಸುಮಾರು 380,000 ವರ್ಷ ನಂತರ, ಬೆಳಕು ಮುಕ್ತವಾಗಿ ಸಾಗುವಷ್ಟು ಅದು ತಣ್ಣಗಾಯಿತು. ಆ ಹಳೆಯ ಬೆಳಕು ಈಗಲೂ ಬರುತ್ತಿದೆ.","sw.cm2":"ಬಾಹ್ಯಾಕಾಶ ಆ ಬೆಳಕನ್ನು ಎಷ್ಟು ಹಿಗ್ಗಿಸಿದೆಯೆಂದರೆ, ಇಂದು ಅದು ಕೇವಲ 2.7 K (ಸಾಧ್ಯವಿರುವ ಅತಿ ತಣ್ಣನೆಯ ತಾಪಮಾನಕ್ಕಿಂತ 2.7 ಡಿಗ್ರಿ ಹೆಚ್ಚು).","sw.cm3":"ಅದರಲ್ಲಿನ ಚಿಕ್ಕ ಬಿಸಿ ಮತ್ತು ತಣ್ಣನೆಯ ಚುಕ್ಕೆಗಳೇ ಗ್ಯಾಲಕ್ಸಿಗಳ <b>ಬೀಜಗಳು</b>. ಇಂದು ವಿಶ್ವದ ವಯಸ್ಸು 13.8 ಬಿಲಿಯನ್ ವರ್ಷ.","sw.cmTry":"ಪ್ರಯತ್ನಿಸಿ: ಸಮಯದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಹಂತ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ: ಈಗ ಅದು \"{ev}\".","sw.tl0":"ನಾವು <b>ಮಹಾಸ್ಫೋಟ</b>ದ (ವಿಶ್ವದ ಬಿಸಿಯಾದ, ದಟ್ಟವಾದ ಆರಂಭ) {tl} ಬಿಲಿಯನ್ ವರ್ಷ ನಂತರದಲ್ಲಿದ್ದೇವೆ. ಈ ಸಮಯದಲ್ಲಿ: <b>{ev}</b>.","sw.tl1":"ವಿಶ್ವ ಅತಿ ಚಿಕ್ಕದಾಗಿ ಮತ್ತು ಬಿಸಿಯಾಗಿ ಆರಂಭವಾಯಿತು, ಅಂದಿನಿಂದ <b>ವಿಸ್ತರಿಸುತ್ತಾ</b> ತಣ್ಣಗಾಗುತ್ತಿದೆ, ಹರಡುವ ಅನಿಲದ ಮೋಡದಂತೆ.","sw.tl2":"ಮೊದಲು ಹೈಡ್ರೋಜನ್ ಮತ್ತು ಹೀಲಿಯಂ ಬಂದವು, ನಂತರ 380,000 ವರ್ಷದಲ್ಲಿ ಮುಕ್ತ ಬೆಳಕು, ಮೊದಲ ನಕ್ಷತ್ರಗಳು, ಗ್ಯಾಲಕ್ಸಿಗಳು, ಮತ್ತು 9.2 ಬಿಲಿಯನ್ ವರ್ಷದಲ್ಲಿ ಸೂರ್ಯ ಮತ್ತು ಭೂಮಿ. ಇಂದು 13.8 ಬಿಲಿಯನ್ ವರ್ಷ.","sw.tl3":"H = {H} ನಿಂದ ವಯಸ್ಸು ಸುಮಾರು 1 ÷ H ≈ {age} ಬಿಲಿಯನ್ ವರ್ಷ, {agec}.","sw.tlTry":"ಪ್ರಯತ್ನಿಸಿ: ಸಮಯದ ಸ್ಲೈಡರ್ ಅನ್ನು 0 ಯಿಂದ 13.8 ರವರೆಗೆ ಸರಿಸಿ, ಕಾಲರೇಖೆಯ ಪ್ರತಿ ಹಂತ ಬೆಳಗುವುದನ್ನು ನೋಡಿ.","sw.ga0":"ಒಂದು ಗ್ಯಾಲಕ್ಸಿ (ಗುರುತ್ವದಿಂದ ಹಿಡಿದಿಟ್ಟ ನಕ್ಷತ್ರಗಳು, ಅನಿಲ ಮತ್ತು ಧೂಳಿನ ಬೃಹತ್ ಗುಂಪು) {d} ಮಿಲಿಯನ್ ಬೆಳಕಿನ ವರ್ಷ ದೂರದಲ್ಲಿದೆ. ಅದರ ಬೆಳಕು {d} ಮಿಲಿಯನ್ ವರ್ಷ ಹಿಂದೆ ಹೊರಟಿತು.","sw.ga1":"ಗ್ಯಾಲಕ್ಸಿಗಳು ನಮ್ಮ ಆಕಾಶಗಂಗೆಯಂತೆ ಸುರುಳಿಗಳು, ನಯವಾದ ದೀರ್ಘವೃತ್ತಾಕಾರಗಳು ಮತ್ತು ಅನಿಯಮಿತವಾದವು ಇರುತ್ತವೆ. ಬಾಹ್ಯಾಕಾಶ <b>ವಿಸ್ತರಿಸುತ್ತಿರುವುದರಿಂದ</b> ದೂರದ ಗ್ಯಾಲಕ್ಸಿಗಳು ನಮ್ಮಿಂದ ದೂರ ಸರಿಯುತ್ತವೆ.","sw.gaNear":"ಆದರೆ ಈ ಗ್ಯಾಲಕ್ಸಿ ಹತ್ತಿರದಲ್ಲಿದೆ. ನಮ್ಮ ಹತ್ತಿರ <b>ಗುರುತ್ವ</b> ವಿಸ್ತರಣೆಯನ್ನು ಗೆಲ್ಲುತ್ತದೆ: ಆಂಡ್ರೊಮೆಡಾ (2.5 ಮಿಲಿಯನ್ ಬೆಳಕಿನ ವರ್ಷ ದೂರ) ನಿಜವಾಗಿ ನಮ್ಮ ಕಡೆಗೆ ಬರುತ್ತಿದೆ.","sw.gaFar":"ಗ್ಯಾಲಕ್ಸಿ ಎಷ್ಟು ದೂರವೋ ಅಷ್ಟು ವೇಗವಾಗಿ ದೂರ ಸರಿಯುತ್ತದೆ. ಎರಡು ಪಟ್ಟು ದೂರ ಎಂದರೆ ಎರಡು ಪಟ್ಟು ವೇಗ.","sw.gaTry":"ಪ್ರಯತ್ನಿಸಿ: ದೂರದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಬಲ ಫಲಕದಲ್ಲಿ ವೇಗ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ವಿಸ್ತರಿಸುವ ವಿಶ್ವ ಮತ್ತು ಮಹಾಸ್ಫೋಟ",
  "fsub":"v = ಗ್ಯಾಲಕ್ಸಿ ದೂರ ಸರಿಯುವ ವೇಗ, d = ಅದರ ದೂರ ಮಿಲಿಯನ್ ಜ್ಯೋತಿರ್ವರ್ಷಗಳಲ್ಲಿ, H = ಹಬಲ್ ಸ್ಥಿರಾಂಕ (≈ ಮಿಲಿಯನ್ ಜ್ಯೋತಿರ್ವರ್ಷಕ್ಕೆ 21.5 km/s); z = ಕೆಂಪು ಸ್ಥಾನಪಲ್ಲಟ, ಅದರ ಬೆಳಕು ಹಿಗ್ಗುವ ಪಾಲು",
  "idea":"ಗ್ಯಾಲಕ್ಸಿಗಳು ನಮ್ಮಿಂದ ದೂರ ಸರಿಯುತ್ತಿವೆ; ಎಷ್ಟು ದೂರವೋ ಅಷ್ಟು ವೇಗವಾಗಿ: ಬಾಹ್ಯಾಕಾಶವೇ ವಿಸ್ತರಿಸುತ್ತಿದೆ. ವಿಸ್ತರಣೆಯನ್ನು ಹಿಂದಕ್ಕೆ ಓಡಿಸಿದರೆ ಸುಮಾರು 13.8 ಶತಕೋಟಿ ವರ್ಷಗಳ ಹಿಂದಿನ ಬಿಸಿ, ದಟ್ಟ ಆರಂಭ, ಮಹಾಸ್ಫೋಟ, ಕಾಣುತ್ತದೆ. ಮೂರು ಸಾಕ್ಷ್ಯಗಳು ಇದನ್ನು ಬೆಂಬಲಿಸುತ್ತವೆ: ಗ್ಯಾಲಕ್ಸಿಗಳ ಕೆಂಪು ಸ್ಥಾನಪಲ್ಲಟ, ವಿಶ್ವ ಸೂಕ್ಷ್ಮತರಂಗ ಹಿನ್ನೆಲೆ (ಆರಂಭಿಕ ವಿಶ್ವದ ಮಸುಕು ಹೊಳಪು), ಮೊದಲ ನಿಮಿಷಗಳಲ್ಲಿ ಆದ ಹೈಡ್ರೋಜನ್, ಹೀಲಿಯಂ ಪ್ರಮಾಣಗಳು.",
  "p.d":"ದೂರ (ಮಿಲಿಯನ್ ಜ್ಯೋತಿರ್ವರ್ಷ)","p.H":"ಹಬಲ್ ಸ್ಥಿರಾಂಕ H (ಮಿಲಿಯನ್ ಜ್ಯೋತಿರ್ವರ್ಷಕ್ಕೆ)","p.tl":"ಮಹಾಸ್ಫೋಟದ ನಂತರದ ಕಾಲ (ಶತಕೋಟಿ ವರ್ಷ)",
  "ex.redshift":"🌈 ಗ್ಯಾಲಕ್ಸಿಗಳ ಕೆಂಪು ಸ್ಥಾನಪಲ್ಲಟ","ex.hubble":"📈 ಹಬಲ್ ನಿಯಮ: ಬಾಹ್ಯಾಕಾಶ ವಿಸ್ತರಿಸುತ್ತಿದೆ","ex.cmb":"📡 ವಿಶ್ವ ಸೂಕ್ಷ್ಮತರಂಗ ಹಿನ್ನೆಲೆ","ex.timeline":"⏳ ಮಹಾಸ್ಫೋಟದ ಕಾಲರೇಖೆ","ex.galaxies":"🌌 ಹತ್ತಿರದ ಮತ್ತು ದೂರದ ಗ್ಯಾಲಕ್ಸಿಗಳು",
  "v.v":"ದೂರ ಸರಿಯುವ ವೇಗ","v.z":"ಕೆಂಪು ಸ್ಥಾನಪಲ್ಲಟ z","v.lam":"ಹೈಡ್ರೋಜನ್ ಗೆರೆ 656.3 nm ತಲುಪುವುದು","v.age":"1 ÷ H ನಿಂದ ವಯಸ್ಸು (ಶತಕೋಟಿ ವರ್ಷ)",
  "e.bang":"ಮಹಾಸ್ಫೋಟ: ಹೈಡ್ರೋಜನ್, ಹೀಲಿಯಂ ಆದವು","e.cmb":"ಬೆಳಕು ಬಿಡುಗಡೆ (ಹಿನ್ನೆಲೆ ವಿಕಿರಣ)","e.stars":"ಮೊದಲ ನಕ್ಷತ್ರಗಳು","e.gal":"ಗ್ಯಾಲಕ್ಸಿಗಳು ಬೆಳೆದವು","e.sun":"ಸೂರ್ಯ ಮತ್ತು ಭೂಮಿ ಆದವು","e.now":"ಇಂದು",
  "t1":"{d} ಮಿಲಿಯನ್ ಜ್ಯೋತಿರ್ವರ್ಷ ದೂರದ ಗ್ಯಾಲಕ್ಸಿ ಸುಮಾರು {v} km/s ವೇಗದಲ್ಲಿ ದೂರ ಸರಿಯುತ್ತಿದೆ; ಅದರ ಬೆಳಕು {z} % ಹಿಗ್ಗುತ್ತದೆ, ಆದ್ದರಿಂದ 656.3 nm ಹೈಡ್ರೋಜನ್ ಗೆರೆ {lam} nm ನಲ್ಲಿ ತಲುಪುತ್ತದೆ. ವಿಸ್ತರಣೆಯನ್ನು ಹಿಂದಕ್ಕೆ ಓಡಿಸಿದರೆ ವಯಸ್ಸು ಸುಮಾರು {age} ಶತಕೋಟಿ ವರ್ಷ. ಮಹಾಸ್ಫೋಟದ {tl} ಶತಕೋಟಿ ವರ್ಷಗಳ ನಂತರ: {e}.",
  "t2.redshift":"ಗೆರೆಗಳು ಏಕೆ ಸರಿಯುತ್ತವೆ: ವಿಸ್ತರಿಸುವ ಬಾಹ್ಯಾಕಾಶದಲ್ಲಿ ಸಾಗುವ ಬೆಳಕಿನ ತರಂಗಗಳು ಹಿಗ್ಗಿ ಉದ್ದ, ಕೆಂಪು ತರಂಗಾಂತರಗಳಾಗುತ್ತವೆ. ದೂರದ ಗ್ಯಾಲಕ್ಸಿಗಳಲ್ಲಿ ಹೈಡ್ರೋಜನ್ ಮತ್ತು ಇತರ ಧಾತುಗಳ ಕಪ್ಪು ಗೆರೆಗಳು ಉದ್ದ ತರಂಗಾಂತರದಲ್ಲಿ ಕಾಣುತ್ತವೆ.",
  "t3.redshift":"ಕೇಳಿ: ನಮ್ಮತ್ತ ಬರುವ ನಕ್ಷತ್ರ ನೀಲಿ ಸ್ಥಾನಪಲ್ಲಟ ತೋರುತ್ತದೆ. ಎಲ್ಲ ದೂರದ ಗ್ಯಾಲಕ್ಸಿಗಳು ನೀಲಿ ಸ್ಥಾನಪಲ್ಲಟ ತೋರಿದರೆ ಅದರ ಅರ್ಥ ಏನು?",
  "t4.redshift":"ವೆಸ್ಟೊ ಸ್ಲೈಫರ್ 1910ರ ದಶಕದಲ್ಲಿ ಗ್ಯಾಲಕ್ಸಿಗಳ ಕೆಂಪು ಸ್ಥಾನಪಲ್ಲಟ ಅಳೆದರು; ದೂರ ಹೋಗುವ ಸೈರನ್ ಏಕೆ ತಗ್ಗಾಗಿ ಕೇಳುತ್ತದೆ ಎಂಬುದನ್ನೂ ಅದೇ ಡಾಪ್ಲರ್ ಕಲ್ಪನೆ ವಿವರಿಸುತ್ತದೆ.",
  "t2.hubble":"ಹಬಲ್ ನಿಯಮ (1929): ಗ್ಯಾಲಕ್ಸಿಯ ವೇಗ ಅದರ ದೂರಕ್ಕೆ ಅನುಪಾತೀಯ. ಉಬ್ಬುವ ಬ್ರೆಡ್‌ನ ಒಣದ್ರಾಕ್ಷಿಗಳಂತೆ ಪ್ರತಿ ಗ್ಯಾಲಕ್ಸಿ ಇತರವು ದೂರ ಸರಿಯುವುದನ್ನು ನೋಡುತ್ತದೆ; ಕೇಂದ್ರವಿಲ್ಲ.",
  "t3.hubble":"ಕೇಳಿ: H ದೊಡ್ಡದಾದರೆ ವಿಶ್ವ ಕಿರಿಯದೇ, ಹಿರಿಯದೇ? ಸ್ಲೈಡರ್ ಸರಿಸಿ ನೋಡಿ.",
  "t4.hubble":"ಎಡ್ವಿನ್ ಹಬಲ್ ಮತ್ತು ಮಿಲ್ಟನ್ ಹ್ಯೂಮಸನ್ ಮೌಂಟ್ ವಿಲ್ಸನ್ ದೂರದರ್ಶಕ ಬಳಸಿದರು; ಇಂದು ಹಬಲ್ ಮತ್ತು ಜೇಮ್ಸ್ ವೆಬ್ ಬಾಹ್ಯಾಕಾಶ ದೂರದರ್ಶಕಗಳು ಶತಕೋಟಿ ಜ್ಯೋತಿರ್ವರ್ಷ ದೂರದ ಗ್ಯಾಲಕ್ಸಿಗಳನ್ನು ಅಳೆಯುತ್ತವೆ.",
  "t2.cmb":"ವಿಶ್ವ ಸೂಕ್ಷ್ಮತರಂಗ ಹಿನ್ನೆಲೆ ಮಹಾಸ್ಫೋಟದ ಸುಮಾರು 3 ಲಕ್ಷ 80 ಸಾವಿರ ವರ್ಷಗಳ ನಂತರ, ಪರಮಾಣುಗಳು ಆಗುವಷ್ಟು ವಿಶ್ವ ತಣ್ಣಗಾದಾಗ ಬಿಡುಗಡೆಯಾದ ಬೆಳಕು. ವಿಸ್ತರಣೆ ಅದನ್ನು ಕೇವಲ 2.7 K ಸೂಕ್ಷ್ಮತರಂಗಗಳಾಗಿ ಹಿಗ್ಗಿಸಿದೆ; ಅದು ಎಲ್ಲ ದಿಕ್ಕುಗಳಿಂದ ಸಮನಾಗಿ ಬರುತ್ತದೆ.",
  "t3.cmb":"ಕೇಳಿ: ಸಣ್ಣ ಬಿಸಿ ಮತ್ತು ತಣ್ಣನೆಯ ಚುಕ್ಕೆಗಳು (ಲಕ್ಷದಲ್ಲಿ 1 ಭಾಗ) ಏಕೆ ಮುಖ್ಯ? (ಅವು ಗ್ಯಾಲಕ್ಸಿಗಳ ಬೀಜಗಳು.)",
  "t4.cmb":"ಆರ್ನೊ ಪೆನ್ಜಿಯಾಸ್ ಮತ್ತು ರಾಬರ್ಟ್ ವಿಲ್ಸನ್ 1965ರಲ್ಲಿ ತಮ್ಮ ಆಂಟೆನಾದಲ್ಲಿ ಗೊರಗೊರ ಸದ್ದಾಗಿ ಆಕಸ್ಮಿಕವಾಗಿ ಇದನ್ನು ಕಂಡುಕೊಂಡರು; ನಂತರ ಉಪಗ್ರಹಗಳು (ಕೋಬ್, ಡಬ್ಲ್ಯೂಮ್ಯಾಪ್, ಪ್ಲಾಂಕ್) ಅದನ್ನು ವಿವರವಾಗಿ ನಕ್ಷೆ ಮಾಡಿದವು.",
  "t2.timeline":"ಕಾಲರೇಖೆ: ಮೊದಲ ನಿಮಿಷಗಳಲ್ಲಿ ವಿಶ್ವ ಹೈಡ್ರೋಜನ್ ಮತ್ತು ಹೀಲಿಯಂ ತಯಾರಿಸಿತು (ದ್ರವ್ಯರಾಶಿಯಲ್ಲಿ ಸುಮಾರು 3 : 1, ನಾವು ಅಳೆಯುವಂತೆಯೇ); 3 ಲಕ್ಷ 80 ಸಾವಿರ ವರ್ಷಗಳಲ್ಲಿ ಬೆಳಕು ಬಿಡುಗಡೆಯಾಯಿತು; ಕೆಲವು ನೂರು ಮಿಲಿಯನ್ ವರ್ಷಗಳಲ್ಲಿ ಮೊದಲ ನಕ್ಷತ್ರಗಳು ಬೆಳಗಿದವು; ಗ್ಯಾಲಕ್ಸಿಗಳು ಬೆಳೆದವು; ಸೂರ್ಯ ಸುಮಾರು 4.6 ಶತಕೋಟಿ ವರ್ಷಗಳ ಹಿಂದೆ ಆದನು.",
  "t3.timeline":"ಕೇಳಿ: ವಿಶ್ವದ 13.8 ಶತಕೋಟಿ ವರ್ಷಗಳು ಒಂದು ಕ್ಯಾಲೆಂಡರ್ ವರ್ಷವಾದರೆ ಸೂರ್ಯ ಯಾವ ದಿನ ಆಗುತ್ತಾನೆ? (ಸೆಪ್ಟೆಂಬರ್ ಆರಂಭದಲ್ಲಿ.)",
  "t4.timeline":"ನಿಮ್ಮ ದೇಹದ ನೀರಿನ ಹೆಚ್ಚಿನ ಹೈಡ್ರೋಜನ್ ಮಹಾಸ್ಫೋಟದ ಮೊದಲ ನಿಮಿಷಗಳಲ್ಲಿ ಆಯಿತು; ಭಾರವಾದ ಪರಮಾಣುಗಳು ನಂತರ ನಕ್ಷತ್ರಗಳಲ್ಲಿ ಆದವು.",
  "t2.galaxies":"ಗ್ಯಾಲಕ್ಸಿಗಳು ಗುರುತ್ವದಿಂದ ಬಂಧಿತ ನಕ್ಷತ್ರ, ಅನಿಲ, ಧೂಳಿನ ದೈತ್ಯ ವ್ಯವಸ್ಥೆಗಳು: ಆಕಾಶಗಂಗೆಯಂತಹ ಸುರುಳಿ, ನಯವಾದ ದೀರ್ಘವೃತ್ತೀಯ ಮತ್ತು ಅನಿಯಮಿತ. ಅವು ನೂರಾರು ಶತಕೋಟಿ ಇವೆ.",
  "t3.galaxies":"ಕೇಳಿ: ಆಂಡ್ರೊಮೆಡಾ 25 ಲಕ್ಷ ಜ್ಯೋತಿರ್ವರ್ಷ ದೂರದಲ್ಲಿದ್ದು ನಮ್ಮತ್ತ ಬರುತ್ತಿದೆ. ದೂರದ ಗ್ಯಾಲಕ್ಸಿಗಳಂತೆ ಅದಕ್ಕೆ ಕೆಂಪು ಸ್ಥಾನಪಲ್ಲಟ ಏಕಿಲ್ಲ? (ಹತ್ತಿರದಲ್ಲಿ ಗುರುತ್ವ ವಿಸ್ತರಣೆಯನ್ನು ಗೆಲ್ಲುತ್ತದೆ.)",
  "t4.galaxies":"ಆಕಾಶಗಂಗೆ, ಆಂಡ್ರೊಮೆಡಾ ಮತ್ತು ಸುಮಾರು 80 ಸಣ್ಣ ಗ್ಯಾಲಕ್ಸಿಗಳು ಸ್ಥಳೀಯ ಗುಂಪು. ಭಾರತೀಯ ಖಗೋಳಶಾಸ್ತ್ರಜ್ಞರು ಆಸ್ಟ್ರೋಸ್ಯಾಟ್ ದೂರದರ್ಶಕ ಮತ್ತು ಪುಣೆ ಬಳಿಯ ದೈತ್ಯ ಮೀಟರ್‌ತರಂಗ ರೇಡಿಯೊ ದೂರದರ್ಶಕದಿಂದ ಗ್ಯಾಲಕ್ಸಿಗಳನ್ನು ಅಧ್ಯಯನ ಮಾಡುತ್ತಾರೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಗ್ಯಾಲಕ್ಸಿ {d} ಮಿಲಿಯನ್ ಜ್ಯೋತಿರ್ವರ್ಷ ದೂರದಲ್ಲಿದೆ, H = ಮಿಲಿಯನ್ ಜ್ಯೋತಿರ್ವರ್ಷಕ್ಕೆ {H} km/s. ಅದು ಎಷ್ಟು ವೇಗವಾಗಿ ದೂರ ಸರಿಯುತ್ತಿದೆ, ಕೆಂಪು ಸ್ಥಾನಪಲ್ಲಟ ಎಷ್ಟು, 656.3 nm ಹೈಡ್ರೋಜನ್ ಗೆರೆ ಎಲ್ಲಿ ಕಾಣುತ್ತದೆ?",
  "q2":"ಒಂದು ಗ್ಯಾಲಕ್ಸಿ {v} km/s ವೇಗದಲ್ಲಿ ದೂರ ಸರಿಯುತ್ತಿದೆ. H = ಮಿಲಿಯನ್ ಜ್ಯೋತಿರ್ವರ್ಷಕ್ಕೆ 21.5 km/s ಎಂದರೆ ಅದು ಎಷ್ಟು ದೂರ?",
  "a2":"ಸುಮಾರು {d} ಮಿಲಿಯನ್ ಜ್ಯೋತಿರ್ವರ್ಷ",
  "q3":"ಒಂದು ಗ್ಯಾಲಕ್ಸಿಯ 656.3 nm ಹೈಡ್ರೋಜನ್ ಗೆರೆ {o} nm ನಲ್ಲಿ ಕಾಣುತ್ತದೆ. ಅದರ ಕೆಂಪು ಸ್ಥಾನಪಲ್ಲಟ ಎಷ್ಟು, ಎಷ್ಟು ವೇಗವಾಗಿ ದೂರ ಸರಿಯುತ್ತಿದೆ?",
  "q4":"ತಾಪ T ನಲ್ಲಿ ಹೊಳೆಯುವ ವಸ್ತು ಹೆಚ್ಚಿನ ಬೆಳಕನ್ನು λ = 2.9 mm·K ÷ T ನಲ್ಲಿ ನೀಡುತ್ತದೆ. {T} K ವಿಕಿರಣದ ಶಿಖರ ಯಾವ ತರಂಗಾಂತರ?",
  "c.lab":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಹೈಡ್ರೋಜನ್ ಗೆರೆಗಳು","c.far":"{d} ಮಿಲಿಯನ್ ಜ್ಯೋತಿರ್ವರ್ಷ ದೂರದ ಗ್ಯಾಲಕ್ಸಿ","c.red":"ಗೆರೆಗಳು ಕೆಂಪಿನತ್ತ ಸರಿದವು","c.xd":"ದೂರ (ಮಿಲಿಯನ್ ಜ್ಯೋತಿರ್ವರ್ಷ)","c.yv":"ವೇಗ (km/s)","c.bread":"ಬ್ರೆಡ್ ಉಬ್ಬಿದಂತೆ ಒಣದ್ರಾಕ್ಷಿ ದೂರ ಸರಿಯುತ್ತವೆ",
  "c.cmb":"ಸೂಕ್ಷ್ಮತರಂಗಗಳಲ್ಲಿ ಇಡೀ ಆಕಾಶ","c.tiny":"ಸಣ್ಣ ಬಿಸಿ-ತಣ್ಣನೆ ಚುಕ್ಕೆಗಳು: ಗ್ಯಾಲಕ್ಸಿಗಳ ಬೀಜಗಳು","c.hhe":"ಮೊದಲ ನಿಮಿಷಗಳು: ಸುಮಾರು 75 % ಹೈಡ್ರೋಜನ್, 25 % ಹೀಲಿಯಂ",
  "c.spiral":"ಸುರುಳಿ (ಆಕಾಶಗಂಗೆ)","c.ellip":"ದೀರ್ಘವೃತ್ತೀಯ","c.irr":"ಅನಿಯಮಿತ","c.andro":"ದೂರ {d} ಮಿಲಿಯನ್ ಜ್ಯೋತಿರ್ವರ್ಷ",
  "c.age":"ವಯಸ್ಸು ≈ {a} ಶತಕೋಟಿ ವರ್ಷ","c.now":"ಹಂತ: {e}","c.light":"ಬೆಳಕು {d} ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ ಹೊರಟಿತು"
 }
},
kw:{
  en:{law:["big bang","expanding universe","redshift","red shift","hubble's law","hubble law","cosmic microwave background","cmb","galaxies","age of the universe","universe","million light-years"],
    ex:{redshift:["redshift","red shift","spectral lines","million light-years away"],hubble:["hubble's law","hubble law","expanding universe","hubble constant"],cmb:["cosmic microwave background","microwave background","cmb","afterglow"],timeline:["big bang timeline","after the big bang","history of the universe","first stars"],galaxies:["types of galaxies","spiral galaxy","elliptical galaxy","andromeda","local group"]},
    param:{d:["distance"]},cs:["big bang","expanding universe","redshift","red shift","hubble","cosmic microwave","age of the universe","types of galaxies","million light-years"]},
  es:{law:["big bang","universo en expansión","corrimiento al rojo","ley de hubble","fondo cósmico de microondas","galaxias","edad del universo"],
    ex:{redshift:["corrimiento al rojo","líneas espectrales"],hubble:["ley de hubble","universo en expansión","constante de hubble"],cmb:["fondo cósmico","microondas"],timeline:["historia del universo","después del big bang","primeras estrellas"],galaxies:["tipos de galaxias","galaxia espiral","andrómeda"]},
    cs:["big bang","universo en expansión","corrimiento al rojo","ley de hubble","fondo cósmico","tipos de galaxias"]},
  hi:{law:["महाविस्फोट","बिग बैंग","फैलता ब्रह्मांड","अभिरक्त विस्थापन","हबल नियम","सूक्ष्मतरंग पृष्ठभूमि","मंदाकिनियाँ","ब्रह्मांड की आयु"],
    ex:{redshift:["अभिरक्त विस्थापन","महाविस्फोट के प्रमाण"],hubble:["हबल नियम","फैलता ब्रह्मांड"],cmb:["सूक्ष्मतरंग पृष्ठभूमि"],timeline:["समयरेखा","महाविस्फोट के बाद"],galaxies:["मंदाकिनियों के प्रकार","सर्पिल मंदाकिनी"]},
    cs:["महाविस्फोट","बिग बैंग","फैलता ब्रह्मांड","अभिरक्त विस्थापन","हबल नियम","सूक्ष्मतरंग पृष्ठभूमि","मंदाकिनियों के प्रकार"]},
  te:{law:["మహావిస్ఫోటన","బిగ్ బ్యాంగ్","విస్తరిస్తున్న విశ్వ","ఎరుపు విస్థాపన","హబుల్ నియమ","సూక్ష్మ తరంగ నేపథ్య","గెలాక్సీ","విశ్వ వయసు"],
    ex:{redshift:["ఎరుపు విస్థాపన"],hubble:["హబుల్ నియమ","విస్తరిస్తున్న విశ్వ"],cmb:["సూక్ష్మ తరంగ నేపథ్య"],timeline:["కాలరేఖ","మహావిస్ఫోటనం తర్వాత"],galaxies:["గెలాక్సీల రకాలు","సర్పిల గెలాక్సీ"]},
    cs:["మహావిస్ఫోటన","బిగ్ బ్యాంగ్","విస్తరిస్తున్న విశ్వ","ఎరుపు విస్థాపన","హబుల్ నియమ","సూక్ష్మ తరంగ నేపథ్య","గెలాక్సీల రకాలు"]},
  ta:{law:["பெருவெடிப்பு","விரியும் அண்ட","செம்பெயர்ச்சி","ஹபிள் விதி","நுண்ணலைப் பின்புல","விண்மீன் திரள்","அண்டத்தின் வயது"],
    ex:{redshift:["செம்பெயர்ச்சி"],hubble:["ஹபிள் விதி","விரியும் அண்ட"],cmb:["நுண்ணலைப் பின்புல"],timeline:["காலவரிசை","பெருவெடிப்புக்குப் பின்"],galaxies:["திரள்களின் வகைகள்","சுருள்","நீள்வட்ட"]},
    cs:["பெருவெடிப்பு","விரியும் அண்ட","செம்பெயர்ச்சி","ஹபிள் விதி","நுண்ணலைப் பின்புல","திரள்களின் வகைகள்"]},
  kn:{law:["ಮಹಾಸ್ಫೋಟ","ವಿಸ್ತರಿಸುವ ವಿಶ್ವ","ಕೆಂಪು ಸ್ಥಾನಪಲ್ಲಟ","ಹಬಲ್ ನಿಯಮ","ಸೂಕ್ಷ್ಮತರಂಗ ಹಿನ್ನೆಲೆ","ಗ್ಯಾಲಕ್ಸಿ","ವಿಶ್ವದ ವಯಸ್ಸು"],
    ex:{redshift:["ಕೆಂಪು ಸ್ಥಾನಪಲ್ಲಟ"],hubble:["ಹಬಲ್ ನಿಯಮ","ವಿಸ್ತರಿಸುವ ವಿಶ್ವ"],cmb:["ಸೂಕ್ಷ್ಮತರಂಗ ಹಿನ್ನೆಲೆ"],timeline:["ಕಾಲರೇಖೆ","ಮಹಾಸ್ಫೋಟದ ನಂತರ"],galaxies:["ಗ್ಯಾಲಕ್ಸಿಗಳ ವಿಧ","ಸುರುಳಿ ಗ್ಯಾಲಕ್ಸಿ"]},
    cs:["ಮಹಾಸ್ಫೋಟ","ವಿಸ್ತರಿಸುವ ವಿಶ್ವ","ಕೆಂಪು ಸ್ಥಾನಪಲ್ಲಟ","ಹಬಲ್ ನಿಯಮ","ಸೂಕ್ಷ್ಮತರಂಗ ಹಿನ್ನೆಲೆ","ಗ್ಯಾಲಕ್ಸಿಗಳ ವಿಧ"]}
}
});
})(window.TB);
