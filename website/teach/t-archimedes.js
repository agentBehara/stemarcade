// Archimedes' Principle — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='archimedes', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const G=9.8;
// fluid words → density (kg/m³), checked in this order ("dead sea" before "sea", "salt water" before "water")
const FLUIDS=[['dead',1240],['salt',1150],['sea',1025],['fresh',1000]];
// the object's outline as a path: top-left corner (x0,y0), size w×h
function shape(c,id,x0,y0,w,h){ c.beginPath();
  if(id==='boat'){ c.moveTo(x0,y0+h*0.3); c.lineTo(x0+w,y0+h*0.3); c.lineTo(x0+w-w*0.1,y0+h); c.lineTo(x0+w*0.1,y0+h); c.closePath(); }
  else if(id==='iceberg'){ const P=[[0.42,0],[0.6,0.06],[0.7,0.12],[0.86,0.3],[1,0.55],[0.9,0.85],[0.62,1],[0.3,0.96],[0.06,0.78],[0,0.45],[0.16,0.2],[0.3,0.1]]; P.forEach(([a,b],i)=>i?c.lineTo(x0+a*w,y0+b*h):c.moveTo(x0+a*w,y0+b*h)); c.closePath(); }
  else if(id==='sub') rr(c,x0,y0,w,h,h/2);
  else c.ellipse(x0+w/2,y0+h/2,w/2,h/2,0,0,7);
}
TB.topic({
id:ID, subj:'phy', ord:5, short:"F_b = ρ V g",
hint:["mass","volume"],
route:[{kw:'wet',s:4}],   // a fluid word or litres in the prompt (seas, rivers, salt water) points here   // unit kinds in a prompt that point here (shared number parser: mass, force, speed, angle, volt, ohm, amp, pressure, volume, length)
formula:'F<sub>b</sub> = ρ × V × g',
params:{ m:{l:'p.m',u:'kg',min:0.01,max:30000,step:0.01,kind:'mass'}, V:{l:'p.V',u:'L',min:0.01,max:30000,step:0.005,kind:'volume'}, rf:{l:'p.rf',u:'kg/m³',min:700,max:1300,step:1} },
examples:[   // w,h = drawn size (px) at the example's own volume; col = fluid colour
  {id:'boat',set:{m:600,V:2000,rf:1000},w:280,h:120,col:'#3f86b8'},
  {id:'iceberg',set:{m:18340,V:20000,rf:1025},w:210,h:230,col:'#1f5f8f'},
  {id:'sub',set:{m:20600,V:20000,rf:1025},w:300,h:74,col:'#174f7a'},
  {id:'egg',set:{m:0.06,V:0.055,rf:1150},w:62,h:84,col:'#8fd3e8'}
],
calc(p){ const Vm=p.V/1000, ro=p.m/Vm, st=ro<p.rf-0.05?'float':ro>p.rf+0.05?'sink':'hover';
  const Vs=st==='float'?p.m/p.rf:Vm, mf=p.rf*Vs, Fb=mf*G, W=p.m*G;
  return {ro,st,VsL:Vs*1000,mf,Fb,W,frac:Vs/Vm,app:Math.max(0,W-Fb)}; },
vals(p,r,ex){ return [[tx('v.ro'),fmt(r.ro)+' kg/m³'],[tx('v.rf'),fmt(p.rf)+' kg/m³'],[tx('v.Vs'),fmt(r.VsL)+' L ('+fmt(r.frac*100,1)+' %)'],[tx('v.mf'),fmt(r.mf)+' kg'],
  [tx('v.Fb'),fmt(r.Fb)+' N'],[tx('v.W'),fmt(r.W)+' N'],[tx('v.st'),tx('st.'+r.st)],[tx('v.app'),fmt(r.app)+' N']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const m=fmt(p.m), V=fmt(p.V), rf=fmt(p.rf), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const ids=['boat','iceberg','sub','egg'], v={m,V,rf,ro:fmt(r.ro),pc:fmt(r.frac*100,1),Vs:fmt(r.VsL),Fb:fmt(r.Fb),W:fmt(r.W)};
  if(ids.includes(ex.id)) out.push(S(ex.id,v)+' '+S('densNote'));
  out.push(S('idea'));
  out.push(S('dens',v)+' '+S(r.st==='float'?'less':r.st==='sink'?'more':'equal',v));
  out.push(S(r.st==='float'?'whyFloat':r.st==='sink'?'whySink':'whyHover',v));
  if(ids.includes(ex.id)) out.push(S(ex.id+'2'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const ro=fmt(r.ro), rf=fmt(p.rf);
  return [tx('t1',{V:fmt(r.VsL),mf:fmt(r.mf),Fb:fmt(r.Fb)}),
    r.st==='float'?tx('t2f',{ro,rf,pc:fmt(r.frac*100,1)}):r.st==='sink'?tx('t2s',{ro,rf,Fb:fmt(r.Fb),W:fmt(r.W)}):tx('t2h',{ro}),
    tx('t3'), tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, tt=done?99:t%8, egg=ex.id==='egg', ys=250, cx=egg?320:300;
  sky(c,W,H);
  const s=clamp(Math.cbrt(p.V/ex.set.V),0.6,1.4), w=ex.w*s, h=ex.h*s;
  // fluid (a sea/river, or a glass jar for the egg); denser fluid is drawn a little lighter
  const fx0=egg?200:0, fx1=egg?440:W, fy1=egg?470:H, light=clamp((p.rf-1000)/300,-0.3,1);
  if(egg){ c.fillStyle='#d7ccc8'; c.fillRect(0,0,W,H); c.fillStyle='#8d6e63'; c.fillRect(0,470,W,70); }
  if(ex.id==='iceberg'){ c.fillStyle='#eceff1'; c.beginPath(); c.moveTo(640,ys); c.lineTo(700,170); c.lineTo(760,200); c.lineTo(830,140); c.lineTo(960,ys); c.fill(); }
  c.fillStyle=ex.col; c.fillRect(fx0,ys,fx1-fx0,fy1-ys); c.fillStyle='rgba(255,255,255,'+(0.08+0.22*Math.max(0,light))+')'; c.fillRect(fx0,ys,fx1-fx0,fy1-ys);
  c.strokeStyle='rgba(255,255,255,0.7)'; c.lineWidth=2; c.beginPath(); for(let x=fx0;x<=fx1;x+=8){ const y=ys+2*Math.sin(x/30+t*2); x===fx0?c.moveTo(x,y):c.lineTo(x,y); } c.stroke();
  if(ex.id==='boat'){ c.fillStyle='#6d9f3a'; c.fillRect(0,ys-26,120,26); c.fillRect(560,ys-26,W-560,26); }
  if(egg){ c.strokeStyle='rgba(255,255,255,0.85)'; c.lineWidth=5; c.beginPath(); c.moveTo(200,150); c.lineTo(200,472); c.lineTo(440,472); c.lineTo(440,150); c.stroke(); }
  // where the object ends up: floating with frac under the surface, or on the bottom, or hovering half-way
  const bottom=fy1-8, yEq=r.st==='float'?ys-(1-r.frac)*h:r.st==='sink'?bottom-h:(ys+bottom-h)/2, y0=ys-h-60;
  const yT=r.st==='float'?yEq+(y0-yEq)*Math.exp(-0.9*tt)*Math.cos(3*tt):y0+(yEq-y0)*(1-Math.pow(1-clamp(tt/4,0,1),2));
  const x0=cx-w/2;
  c.save(); shape(c,ex.id,x0,yT,w,h);
  c.fillStyle=ex.id==='boat'?'#c0392b':ex.id==='iceberg'?'#f4fbff':ex.id==='sub'?'#f2b632':'#f7ead2'; c.fill(); c.strokeStyle='#263238'; c.lineWidth=2; c.stroke(); c.restore();
  if(ex.id==='boat'){ c.fillStyle='#ffffff'; c.fillRect(cx-w*0.2,yT-h*0.25,w*0.4,h*0.55); c.fillStyle='#455a64'; c.fillRect(cx-w*0.15,yT-h*0.18,w*0.1,h*0.18); c.fillRect(cx+w*0.05,yT-h*0.18,w*0.1,h*0.18);
    c.strokeStyle='#ffffff'; c.lineWidth=2; c.beginPath(); c.arc(x0+w*0.8,yT+h*0.6,8,0,7); c.moveTo(x0+w*0.8-14,yT+h*0.6); c.lineTo(x0+w*0.8+14,yT+h*0.6); c.stroke(); }
  if(ex.id==='sub'){ c.fillStyle='#f2b632'; c.fillRect(cx-w*0.08,yT-h*0.35,w*0.16,h*0.4); c.strokeStyle='#263238'; c.strokeRect(cx-w*0.08,yT-h*0.35,w*0.16,h*0.4);
    const fill=clamp((r.ro-900)/250,0,1); c.fillStyle='#455a64'; rr(c,x0+w*0.12,yT+h*0.3,w*0.76,h*0.45,8); c.fill(); c.fillStyle='#4fc3f7'; c.fillRect(x0+w*0.12+4,yT+h*0.3+h*0.45*(1-fill)+2,w*0.76-8,Math.max(0,h*0.45*fill-4)); }
  // the part under the surface = the fluid it pushes aside
  c.save(); c.beginPath(); c.rect(fx0,ys,fx1-fx0,fy1-ys); c.clip(); shape(c,ex.id,x0,yT,w,h); c.fillStyle=THEME.vel; c.globalAlpha=0.35; c.fill(); c.restore();
  // forces from the centre: buoyancy up, weight down (final values)
  const cy=yT+h/2, big=Math.max(r.W,r.Fb,1e-9), room=clamp(cy-40,40,150), L=v=>16+(room-16)*v/big, lw=L(r.W);
  arrow(c,cx-14,cy,cx-14,cy-L(r.Fb),THEME.vel); if(cy+lw<530) arrow(c,cx+14,cy,cx+14,cy+lw,THEME.force); else arrow(c,cx+14,cy-lw,cx+14,cy,THEME.force);
  label(c,'F_b = '+fmt(r.Fb)+' N',x0-70,cy-26,THEME.vel,16); label(c,'W = '+fmt(r.W)+' N',x0+w+70,cy+26,THEME.force,16);
  label(c,tx('c.'+r.st),16,40,r.st==='float'?THEME.good:r.st==='sink'?THEME.fric:THEME.gold,20,'left');
  // the fluid pushed aside, in a beaker
  const bx=700, by=200; c.fillStyle=THEME.panel; rr(c,bx-10,by-10,250,300,12); c.fill();
  label(c,tx('c.disp'),bx+115,by+12,THEME.ink,15);
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(bx+50,by+40); c.lineTo(bx+50,by+230); c.lineTo(bx+180,by+230); c.lineTo(bx+180,by+40); c.stroke();
  const fl=done?1:clamp((tt-0.5)/2,0,1), lev=186*r.frac*fl; c.fillStyle=ex.col; c.fillRect(bx+52,by+228-lev,126,lev);
  label(c,fmt(r.VsL)+' L · '+fmt(r.mf)+' kg',bx+115,by+254,THEME.vel,15);
  readout(c,[tx('c.ro')+' = m ÷ V = '+fmt(r.ro)+' kg/m³',tx('c.rf')+' = '+fmt(p.rf)+' kg/m³','F_b = ρ V g = '+fmt(r.Fb)+' N','W = mg = '+fmt(r.W)+' N'],W-330,14);
},
problems(p,r,ex){
  const s1=r.st==='float'?tx('s1f',{ro:fmt(r.ro),rf:fmt(p.rf),V:fmt(r.VsL),pc:fmt(r.frac*100,1)}):r.st==='sink'?tx('s1s',{ro:fmt(r.ro),rf:fmt(p.rf),V:fmt(p.V)}):tx('s1h');
  const cur={from:true,q:tx('q1',{m:fmt(p.m),V:fmt(p.V),rf:fmt(p.rf)}),steps:[tx('s1a',{m:fmt(p.m),V:fmt(p.V),ro:fmt(r.ro)}),s1,`F_b = ${fmt(r.mf)} kg × 9.8 = ${fmt(r.Fb)} N`],
    ans:tx('a1.'+r.st,{Fb:fmt(r.Fb)})};
  const V2=pick([2,5,10,20]);
  const q2={q:tx('q2',{V:V2}),steps:[tx('s2a',{V:V2}),`F_b = ${V2} × 9.8`],ans:`F_b = ${fmt(V2*G)} N`};
  const D=pick([[600,1000],[800,1000],[917,1025],[700,1150]]);
  const q3={q:tx('q3',{ro:D[0],rf:D[1]}),steps:[tx('s3a'),`${D[0]} ÷ ${D[1]} = ${fmt(D[0]/D[1],3)}`],ans:`${fmt(D[0]/D[1]*100,1)} %`};
  const m4=pick([2,3,5]), V4=pick([0.5,0.8,1]), W4=m4*G, F4=V4*G;
  const q4={q:tx('q4',{m:m4,V:V4}),steps:[`W = ${m4} × 9.8 = ${fmt(W4)} N`,tx('s4b',{V:V4,Fb:fmt(F4)}),`${fmt(W4)} − ${fmt(F4)} = ${fmt(W4-F4)} N`],ans:tx('a4',{w:fmt(W4-F4)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const raw=x.raw; let V=null;
  // density numbers "1025 kg/m³": the shared parser reads them as a mass, so take them first
  const dens=[]; const re=/(\d+(?:\.\d+)?)\s*kg\s*\/\s*m(?:³|3|\^3)/gi; let mm;
  while((mm=re.exec(raw))){ dens.push(+mm[1]); const at=mm.index; nums.filter(n=>n.at===at).forEach(n=>n.kind='used'); }
  // litres and grams in Indian languages and Spanish (not shared unit words yet)
  const lit=/(\d+(?:\.\d+)?)\s*(लीटर|लिटर|లీటర్|లీటర్లు|லிட்டர்|ಲೀಟರ್|litros?)/.exec(q);
  const grm=/(\d+(?:\.\d+)?)\s*(ग्राम|గ్రాము|గ్రాం|கிராம்|ಗ್ರಾಂ|gramos?)/.exec(q);
  const vs=x.byKind('volume'); if(vs[0]) V=vs[0].v*vs[0].f/1000; else if(lit){ V=+lit[1]; const n=nums.find(n=>!n.kind&&n.v===V); if(n) n.kind='used'; }
  const ms=x.byKind('mass'); let m=ms[0]?ms[0].v*ms[0].f:null; if(m==null&&grm){ m=+grm[1]/1000; const n=nums.find(n=>!n.kind&&n.v===+grm[1]); if(n) n.kind='used'; }
  if(V!=null) setP('V',V); if(m!=null) setP('m',m);
  const fl=FLUIDS.find(([k])=>x.has(q,(x.KW.fluid||{})[k]||[]));
  if(fl) setP('rf',fl[1],tx('und.fluid',{f:tx('fl.'+fl[0]),rf:fl[1]}));
  if(dens.length>=2||(dens.length===1&&fl)){ const Vn=V!=null?V:x.p.V; setP('m',dens[0]*Vn/1000,tx('und.ro',{ro:fmt(dens[0]),m:fmt(dens[0]*Vn/1000)})); if(dens[1]) setP('rf',dens[1]); }
  else if(dens.length===1) setP('rf',dens[0]);
},
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","a 600 kg boat with a hull volume of 2000 litres on a river","boat",{"m":600,"V":2000,"rf":1000}],
  ["en","the same boat sails out to sea","boat",{"m":600,"rf":1025}],
  ["en","iceberg in sea water: 18340 kg of ice, volume 20000 L","iceberg",{"m":18340,"V":20000,"rf":1025}],
  ["en","a submarine of 20000 L and 20600 kg in the sea with full ballast tanks","sub",{"m":20600,"V":20000,"rf":1025}],
  ["en","an egg of 60 g and 55 mL in salt water","egg",{"m":0.06,"V":0.055,"rf":1150}],
  ["es","un huevo de 60 g y 55 mL en agua salada","egg",{"m":0.06,"V":0.055,"rf":1150}],
  ["hi","नदी में 600 किलो की नाव, आयतन 2000 लीटर","boat",{"m":600,"V":2000,"rf":1000}],
  ["hi","नमक के पानी में 60 ग्राम का अंडा, आयतन 55 मिली","egg",{"m":0.06,"V":0.055,"rf":1150}],
  ["te","సముద్రంలో మంచుకొండ: 18340 కిలోల మంచు, 20000 లీటర్లు","iceberg",{"m":18340,"V":20000,"rf":1025}],
  ["ta","கடலில் 20000 லிட்டர் நீர்மூழ்கிக் கப்பல், நிறை 20600 கிலோ","sub",{"m":20600,"V":20000,"rf":1025}],
  ["kn","ಉಪ್ಪು ನೀರಿನಲ್ಲಿ 60 ಗ್ರಾಂ ಮೊಟ್ಟೆ, ಪರಿಮಾಣ 55 ಮಿ.ಲೀ","egg",{"m":0.06,"V":0.055,"rf":1150}],
  ["kn","ಸಮುದ್ರದಲ್ಲಿ ಮಂಜುಗಡ್ಡೆಯ ಬಂಡೆ 18340 ಕಿಲೋ, 20000 ಲೀಟರ್","iceberg",{"m":18340,"V":20000,"rf":1025}]
],
// every string, by language; keys are written without the "archimedes." prefix
i18n:{
 en:{
  "sw.boat":"A boat has a mass of {m} kg and takes up {V} L (litres) of space. It sits in water of density {rf} kg/m³.","sw.iceberg":"An iceberg has a mass of {m} kg and takes up {V} L (litres) of space, in sea water of density {rf} kg/m³.","sw.sub":"A submarine has a mass of {m} kg and takes up {V} L (litres) of space, in sea water of density {rf} kg/m³.","sw.egg":"An egg has a mass of {m} kg and takes up {V} L (litres) of space, in salt water of density {rf} kg/m³.","sw.densNote":"(Density: kg in each cubic metre.)","sw.idea":"Water pushes up with a <b>buoyant force</b> equal to the weight of the water pushed aside. Things less dense than the water <b>float</b>; denser things <b>sink</b>.","sw.dens":"Its density: {m} ÷ {V} × 1000 = <b>{ro} kg/m³</b>.","sw.less":"That is less than the water's {rf}, so it <b>floats</b>, with {pc}% of it under the surface.","sw.more":"That is more than the water's {rf}, so it <b>sinks</b>.","sw.equal":"That equals the water's density, so it <b>hovers</b>: it neither rises nor sinks.","sw.whyFloat":"It sinks in until the {Vs} L of water it pushes aside weighs {Fb} N (newtons), the same as its own weight.","sw.whySink":"Even fully under, it pushes aside only {Vs} L of water, weighing {Fb} N (newtons). That is less than its own weight, {W} N, so it goes down.","sw.whyHover":"Fully under, it pushes aside {Vs} L of water, weighing {Fb} N (newtons), the same as its own weight.","sw.boat2":"In the sea (1025) it floats a little higher than in a river.","sw.iceberg2":"That is why most of an iceberg hides under the water.","sw.sub2":"A submarine sinks or rises by letting water into its tanks or blowing it out.","sw.egg2":"Salt makes water denser, which is why the egg can float.","sw.try":"Try it: move the fluid density slider and watch the FLOATS / SINKS label switch.",
  "name":"Archimedes' Principle",
  "fsub":"ρ = fluid density, V = volume under the surface: F_b is the weight of the fluid pushed aside",
  "idea":"A body in a fluid is pushed up by a force equal to the weight of the fluid it pushes aside. It floats if it is less dense than the fluid.",
  "p.m":"mass m","p.V":"volume V","p.rf":"fluid density ρ",
  "ex.boat":"⛵ Boat: river or sea","ex.iceberg":"🧊 Iceberg","ex.sub":"🚢 Submarine ballast","ex.egg":"🥚 Egg in salt water",
  "v.ro":"object density m ÷ V","v.rf":"fluid density","v.Vs":"volume under the surface","v.mf":"mass of fluid pushed aside","v.Fb":"buoyant force F_b","v.W":"weight W","v.st":"result","v.app":"apparent weight W − F_b",
  "st.float":"floats","st.sink":"sinks","st.hover":"hovers (neither)",
  "t1":"It pushes aside {V} L of fluid, which has a mass of {mf} kg, so the buoyant force is {mf} × 9.8 = {Fb} N.",
  "t2f":"Its density {ro} kg/m³ is less than the fluid's {rf} kg/m³, so it floats with {pc} % of its volume under the surface.",
  "t2s":"Its density {ro} kg/m³ is more than the fluid's {rf} kg/m³, so it sinks: the buoyant force {Fb} N is less than its weight {W} N.",
  "t2h":"Its density {ro} kg/m³ equals the fluid's, so it stays at any depth: neither rising nor sinking.",
  "t3":"Ask: does a boat float higher in the sea (1025 kg/m³) or in a river (1000 kg/m³)? (Higher in the sea: denser water, less of it needs to be pushed aside.)",
  "t4.boat":"The Plimsoll line on a ship's side marks how deep it may safely sit; the fresh-water mark is higher than the sea mark.",
  "t4.iceberg":"Ice (917 kg/m³) in sea water: about nine tenths stay hidden under the surface. Only the tip shows.",
  "t4.sub":"A submarine floods its ballast tanks to sink and blows them out with compressed air to rise: its volume stays the same, its mass changes.",
  "t4.egg":"A fresh egg sinks in tap water but floats in strong salt water: dissolved salt makes the water denser.",
  "q1":"On the board: an object of mass {m} kg and volume {V} L is put in a fluid of density {rf} kg/m³. Does it float, and what is the buoyant force?",
  "s1a":"Density = m ÷ V = {m} kg ÷ {V} L = {ro} kg/m³",
  "s1f":"{ro} < {rf}: it floats; it pushes aside {V} L ({pc} % of its volume)",
  "s1s":"{ro} > {rf}: it sinks; it pushes aside its whole volume, {V} L",
  "s1h":"The densities are equal: it hovers, fully under",
  "a1.float":"Floats; F_b = {Fb} N (equal to its weight)","a1.sink":"Sinks; F_b = {Fb} N","a1.hover":"Hovers; F_b = {Fb} N",
  "q2":"A {V} L block is held completely under fresh water. What buoyant force acts on it? (1 L of water has a mass of 1 kg)",
  "s2a":"It pushes aside {V} L of water = {V} kg",
  "q3":"A block of density {ro} kg/m³ floats in a liquid of density {rf} kg/m³. What fraction of it is under the surface?",
  "s3a":"Fraction under = ρ object ÷ ρ liquid",
  "q4":"A {m} kg stone of volume {V} L is hung completely under water. What is its apparent weight?",
  "s4b":"F_b = weight of {V} L of water = {V} × 9.8 = {Fb} N",
  "a4":"Apparent weight = {w} N",
  "fl.dead":"Dead Sea water","fl.salt":"salt water","fl.sea":"sea water","fl.fresh":"fresh water",
  "und.fluid":"{f}: ρ = {rf} kg/m³","und.ro":"object density {ro} kg/m³ → m = {m} kg",
  "c.float":"FLOATS","c.sink":"SINKS","c.hover":"HOVERS","c.disp":"fluid pushed aside","c.ro":"ρ object","c.rf":"ρ fluid"
 },
 es:{
  "sw.boat":"Un barco tiene una masa de {m} kg y ocupa {V} L (litros) de espacio. Está en agua de densidad {rf} kg/m³.","sw.iceberg":"Un iceberg tiene una masa de {m} kg y ocupa {V} L (litros) de espacio, en agua de mar de densidad {rf} kg/m³.","sw.sub":"Un submarino tiene una masa de {m} kg y ocupa {V} L (litros) de espacio, en agua de mar de densidad {rf} kg/m³.","sw.egg":"Un huevo tiene una masa de {m} kg y ocupa {V} L (litros) de espacio, en agua salada de densidad {rf} kg/m³.","sw.densNote":"(Densidad: kg en cada metro cúbico.)","sw.idea":"El agua empuja hacia arriba con una <b>fuerza de empuje</b> igual al peso del agua desplazada. Lo que es menos denso que el agua <b>flota</b>; lo más denso <b>se hunde</b>.","sw.dens":"Su densidad: {m} ÷ {V} × 1000 = <b>{ro} kg/m³</b>.","sw.less":"Es menor que la del agua, {rf}, así que <b>flota</b>, con un {pc}% bajo la superficie.","sw.more":"Es mayor que la del agua, {rf}, así que <b>se hunde</b>.","sw.equal":"Es igual a la densidad del agua, así que <b>queda suspendido</b>: ni sube ni se hunde.","sw.whyFloat":"Se hunde hasta que los {Vs} L de agua que desplaza pesan {Fb} N (newtons), lo mismo que su propio peso.","sw.whySink":"Aun totalmente sumergido, desplaza solo {Vs} L de agua, que pesan {Fb} N (newtons). Es menos que su propio peso, {W} N, así que baja.","sw.whyHover":"Totalmente sumergido, desplaza {Vs} L de agua, que pesan {Fb} N (newtons), lo mismo que su propio peso.","sw.boat2":"En el mar (1025) flota un poco más alto que en un río.","sw.iceberg2":"Por eso la mayor parte de un iceberg se esconde bajo el agua.","sw.sub2":"Un submarino baja o sube dejando entrar agua en sus tanques o expulsándola.","sw.egg2":"La sal hace el agua más densa, por eso el huevo puede flotar.","sw.try":"Pruébalo: mueve el control de la densidad del fluido y mira cómo cambia la etiqueta FLOTA / SE HUNDE.",
  "name":"Principio de Arquímedes",
  "fsub":"ρ = densidad del fluido, V = volumen sumergido: F_b es el peso del fluido desalojado",
  "idea":"Un cuerpo en un fluido recibe un empuje hacia arriba igual al peso del fluido que desaloja. Flota si es menos denso que el fluido.",
  "p.m":"masa m","p.V":"volumen V","p.rf":"densidad del fluido ρ",
  "ex.boat":"⛵ Barco: río o mar","ex.iceberg":"🧊 Témpano de hielo","ex.sub":"🚢 Lastre del submarino","ex.egg":"🥚 Huevo en agua salada",
  "v.ro":"densidad del objeto m ÷ V","v.rf":"densidad del fluido","v.Vs":"volumen sumergido","v.mf":"masa de fluido desalojado","v.Fb":"empuje F_b","v.W":"peso W","v.st":"resultado","v.app":"peso aparente W − F_b",
  "st.float":"flota","st.sink":"se hunde","st.hover":"queda suspendido",
  "t1":"Desaloja {V} L de fluido, con una masa de {mf} kg, así que el empuje es {mf} × 9.8 = {Fb} N.",
  "t2f":"Su densidad {ro} kg/m³ es menor que la del fluido, {rf} kg/m³: flota con el {pc} % de su volumen bajo la superficie.",
  "t2s":"Su densidad {ro} kg/m³ es mayor que la del fluido, {rf} kg/m³: se hunde, porque el empuje {Fb} N es menor que su peso {W} N.",
  "t2h":"Su densidad {ro} kg/m³ es igual a la del fluido: se queda a cualquier profundidad, sin subir ni bajar.",
  "t3":"Pregunta: ¿un barco flota más alto en el mar (1025 kg/m³) o en un río (1000 kg/m³)? (En el mar: el agua es más densa y necesita desalojar menos.)",
  "t4.boat":"La línea Plimsoll en el casco marca hasta dónde puede hundirse un barco con seguridad; la marca de agua dulce está más alta que la de mar.",
  "t4.iceberg":"Hielo (917 kg/m³) en agua de mar: unas nueve décimas partes quedan ocultas bajo la superficie. Solo se ve la punta.",
  "t4.sub":"Un submarino llena de agua sus tanques de lastre para bajar y los vacía con aire comprimido para subir: su volumen no cambia, su masa sí.",
  "t4.egg":"Un huevo fresco se hunde en agua del grifo pero flota en agua muy salada: la sal disuelta hace el agua más densa.",
  "q1":"En la pizarra: un objeto de {m} kg y {V} L se pone en un fluido de densidad {rf} kg/m³. ¿Flota? ¿Cuánto vale el empuje?",
  "s1a":"Densidad = m ÷ V = {m} kg ÷ {V} L = {ro} kg/m³",
  "s1f":"{ro} < {rf}: flota; desaloja {V} L (el {pc} % de su volumen)",
  "s1s":"{ro} > {rf}: se hunde; desaloja todo su volumen, {V} L",
  "s1h":"Las densidades son iguales: queda suspendido, totalmente sumergido",
  "a1.float":"Flota; F_b = {Fb} N (igual a su peso)","a1.sink":"Se hunde; F_b = {Fb} N","a1.hover":"Queda suspendido; F_b = {Fb} N",
  "q2":"Un bloque de {V} L se sujeta totalmente sumergido en agua dulce. ¿Qué empuje recibe? (1 L de agua tiene una masa de 1 kg)",
  "s2a":"Desaloja {V} L de agua = {V} kg",
  "q3":"Un bloque de densidad {ro} kg/m³ flota en un líquido de densidad {rf} kg/m³. ¿Qué fracción queda bajo la superficie?",
  "s3a":"Fracción sumergida = ρ objeto ÷ ρ líquido",
  "q4":"Una piedra de {m} kg y {V} L cuelga totalmente sumergida en agua. ¿Cuál es su peso aparente?",
  "s4b":"F_b = peso de {V} L de agua = {V} × 9.8 = {Fb} N",
  "a4":"Peso aparente = {w} N",
  "fl.dead":"agua del mar Muerto","fl.salt":"agua salada","fl.sea":"agua de mar","fl.fresh":"agua dulce",
  "und.fluid":"{f}: ρ = {rf} kg/m³","und.ro":"densidad del objeto {ro} kg/m³ → m = {m} kg",
  "c.float":"FLOTA","c.sink":"SE HUNDE","c.hover":"SUSPENDIDO","c.disp":"fluido desalojado","c.ro":"ρ objeto","c.rf":"ρ fluido"
 },
 hi:{
  "sw.boat":"एक नाव का द्रव्यमान {m} kg है और वह {V} L (लीटर) जगह घेरती है। वह {rf} kg/m³ घनत्व वाले पानी में है।","sw.iceberg":"एक हिमशैल का द्रव्यमान {m} kg है और वह {V} L (लीटर) जगह घेरता है, {rf} kg/m³ घनत्व वाले समुद्री पानी में।","sw.sub":"एक पनडुब्बी का द्रव्यमान {m} kg है और वह {V} L (लीटर) जगह घेरती है, {rf} kg/m³ घनत्व वाले समुद्री पानी में।","sw.egg":"एक अंडे का द्रव्यमान {m} kg है और वह {V} L (लीटर) जगह घेरता है, {rf} kg/m³ घनत्व वाले नमक के पानी में।","sw.densNote":"(घनत्व: हर घन मीटर में कितने kg।)","sw.idea":"पानी ऊपर की ओर <b>उत्प्लावन बल</b> से धकेलता है, जो हटाए गए पानी के भार के बराबर होता है। पानी से कम घनत्व वाली चीज़ें <b>तैरती हैं</b>; ज़्यादा घनत्व वाली <b>डूबती हैं</b>।","sw.dens":"इसका घनत्व: {m} ÷ {V} × 1000 = <b>{ro} kg/m³</b>।","sw.less":"यह पानी के {rf} से कम है, इसलिए यह <b>तैरती है</b>, और इसका {pc}% भाग सतह के नीचे रहता है।","sw.more":"यह पानी के {rf} से ज़्यादा है, इसलिए यह <b>डूबती है</b>।","sw.equal":"यह पानी के घनत्व के बराबर है, इसलिए यह <b>बीच में टिकी रहती है</b>: न ऊपर उठती है, न डूबती है।","sw.whyFloat":"यह तब तक नीचे जाती है जब तक इसके द्वारा हटाए गए {Vs} L पानी का भार {Fb} N (न्यूटन) न हो जाए, जो इसके अपने भार के बराबर है।","sw.whySink":"पूरी डूबकर भी यह केवल {Vs} L पानी हटाती है, जिसका भार {Fb} N (न्यूटन) है। यह इसके अपने भार {W} N से कम है, इसलिए यह नीचे जाती है।","sw.whyHover":"पूरी डूबकर यह {Vs} L पानी हटाती है, जिसका भार {Fb} N (न्यूटन) है, जो इसके अपने भार के बराबर है।","sw.boat2":"समुद्र में (1025) यह नदी की तुलना में थोड़ा ऊपर तैरती है।","sw.iceberg2":"इसीलिए हिमशैल का ज़्यादातर हिस्सा पानी के नीचे छिपा रहता है।","sw.sub2":"पनडुब्बी अपनी टंकियों में पानी भरकर या उसे बाहर निकालकर नीचे जाती या ऊपर आती है।","sw.egg2":"नमक पानी का घनत्व बढ़ाता है, इसीलिए अंडा तैर सकता है।","sw.try":"करके देखिए: द्रव के घनत्व का स्लाइडर खिसकाइए और \"तैरती है / डूबती है\" लेबल को बदलते देखिए।",
  "name":"आर्किमिडीज़ का सिद्धांत",
  "fsub":"ρ = द्रव का घनत्व, V = सतह के नीचे का आयतन: F_b हटाए गए द्रव का भार है",
  "idea":"द्रव में डूबी वस्तु पर ऊपर की ओर एक बल लगता है जो उसके द्वारा हटाए गए द्रव के भार के बराबर होता है। द्रव से कम घनत्व वाली वस्तु तैरती है।",
  "p.m":"द्रव्यमान m","p.V":"आयतन V","p.rf":"द्रव का घनत्व ρ",
  "ex.boat":"⛵ नाव: नदी या समुद्र","ex.iceberg":"🧊 हिमशैल","ex.sub":"🚢 पनडुब्बी की गिट्टी टंकी","ex.egg":"🥚 नमक के पानी में अंडा",
  "v.ro":"वस्तु का घनत्व m ÷ V","v.rf":"द्रव का घनत्व","v.Vs":"सतह के नीचे आयतन","v.mf":"हटाए गए द्रव का द्रव्यमान","v.Fb":"उत्प्लावन बल F_b","v.W":"भार W","v.st":"परिणाम","v.app":"आभासी भार W − F_b",
  "st.float":"तैरती है","st.sink":"डूबती है","st.hover":"बीच में टिकी रहती है",
  "t1":"यह {V} L द्रव हटाती है, जिसका द्रव्यमान {mf} kg है, इसलिए उत्प्लावन बल {mf} × 9.8 = {Fb} N है।",
  "t2f":"इसका घनत्व {ro} kg/m³ द्रव के घनत्व {rf} kg/m³ से कम है, इसलिए यह तैरती है और इसका {pc} % आयतन सतह के नीचे रहता है।",
  "t2s":"इसका घनत्व {ro} kg/m³ द्रव के घनत्व {rf} kg/m³ से अधिक है, इसलिए यह डूबती है: उत्प्लावन बल {Fb} N इसके भार {W} N से कम है।",
  "t2h":"इसका घनत्व {ro} kg/m³ द्रव के बराबर है, इसलिए यह किसी भी गहराई पर टिकी रहती है: न ऊपर उठती है, न डूबती है।",
  "t3":"पूछिए: नाव समुद्र (1025 kg/m³) में ज़्यादा ऊपर तैरेगी या नदी (1000 kg/m³) में? (समुद्र में: सघन पानी, कम हटाना पड़ता है।)",
  "t4.boat":"जहाज़ के किनारे की प्लिमसोल रेखा बताती है कि वह सुरक्षित रूप से कितना डूब सकता है; मीठे पानी का निशान समुद्री निशान से ऊपर होता है।",
  "t4.iceberg":"समुद्री पानी में बर्फ़ (917 kg/m³): लगभग नौ-दसवाँ भाग सतह के नीचे छिपा रहता है। केवल सिरा दिखता है।",
  "t4.sub":"पनडुब्बी नीचे जाने के लिए गिट्टी टंकियों में पानी भरती है और ऊपर आने के लिए संपीडित हवा से उसे बाहर निकालती है: आयतन वही रहता है, द्रव्यमान बदलता है।",
  "t4.egg":"ताज़ा अंडा नल के पानी में डूबता है पर गाढ़े नमक के पानी में तैरता है: घुला हुआ नमक पानी को अधिक सघन बनाता है।",
  "q1":"बोर्ड पर: {m} kg द्रव्यमान और {V} L आयतन वाली वस्तु {rf} kg/m³ घनत्व वाले द्रव में रखी है। क्या यह तैरेगी, और उत्प्लावन बल कितना है?",
  "s1a":"घनत्व = m ÷ V = {m} kg ÷ {V} L = {ro} kg/m³",
  "s1f":"{ro} < {rf}: यह तैरती है; यह {V} L द्रव हटाती है (आयतन का {pc} %)",
  "s1s":"{ro} > {rf}: यह डूबती है; यह अपना पूरा आयतन, {V} L, द्रव हटाती है",
  "s1h":"घनत्व बराबर हैं: यह पूरी डूबी हुई बीच में टिकी रहती है",
  "a1.float":"तैरती है; F_b = {Fb} N (इसके भार के बराबर)","a1.sink":"डूबती है; F_b = {Fb} N","a1.hover":"बीच में टिकी रहती है; F_b = {Fb} N",
  "q2":"{V} L का एक गुटका मीठे पानी में पूरा डुबोकर रखा है। उस पर कितना उत्प्लावन बल लगता है? (1 L पानी का द्रव्यमान 1 kg)",
  "s2a":"यह {V} L पानी हटाता है = {V} kg",
  "q3":"{ro} kg/m³ घनत्व वाला गुटका {rf} kg/m³ घनत्व वाले द्रव में तैरता है। उसका कितना भाग सतह के नीचे है?",
  "s3a":"नीचे का भाग = वस्तु का ρ ÷ द्रव का ρ",
  "q4":"{m} kg द्रव्यमान और {V} L आयतन वाला पत्थर पानी में पूरा डुबोकर लटकाया गया है। उसका आभासी भार कितना है?",
  "s4b":"F_b = {V} L पानी का भार = {V} × 9.8 = {Fb} N",
  "a4":"आभासी भार = {w} N",
  "fl.dead":"मृत सागर का पानी","fl.salt":"नमक का पानी","fl.sea":"समुद्री पानी","fl.fresh":"मीठा पानी",
  "und.fluid":"{f}: ρ = {rf} kg/m³","und.ro":"वस्तु का घनत्व {ro} kg/m³ → m = {m} kg",
  "c.float":"तैरती है","c.sink":"डूबती है","c.hover":"बीच में टिकी","c.disp":"हटाया गया द्रव","c.ro":"ρ वस्तु","c.rf":"ρ द्रव"
 },
 te:{
  "sw.boat":"ఒక పడవ ద్రవ్యరాశి {m} kg, అది {V} L (లీటర్లు) స్థలం ఆక్రమిస్తుంది. అది {rf} kg/m³ సాంద్రత ఉన్న నీటిలో ఉంది.","sw.iceberg":"ఒక మంచుకొండ ద్రవ్యరాశి {m} kg, అది {V} L (లీటర్లు) స్థలం ఆక్రమిస్తుంది, {rf} kg/m³ సాంద్రత ఉన్న సముద్రపు నీటిలో.","sw.sub":"ఒక జలాంతర్గామి ద్రవ్యరాశి {m} kg, అది {V} L (లీటర్లు) స్థలం ఆక్రమిస్తుంది, {rf} kg/m³ సాంద్రత ఉన్న సముద్రపు నీటిలో.","sw.egg":"ఒక గుడ్డు ద్రవ్యరాశి {m} kg, అది {V} L (లీటర్లు) స్థలం ఆక్రమిస్తుంది, {rf} kg/m³ సాంద్రత ఉన్న ఉప్పునీటిలో.","sw.densNote":"(సాంద్రత: ప్రతి ఘనపు మీటరులో ఎన్ని kg.)","sw.idea":"నీరు పక్కకు తొలగిన నీటి బరువుకు సమానమైన <b>ఉత్ప్లవన బలంతో</b> పైకి నెడుతుంది. నీటి కంటే తక్కువ సాంద్రత ఉన్నవి <b>తేలుతాయి</b>; ఎక్కువ సాంద్రత ఉన్నవి <b>మునుగుతాయి</b>.","sw.dens":"దాని సాంద్రత: {m} ÷ {V} × 1000 = <b>{ro} kg/m³</b>.","sw.less":"ఇది నీటి {rf} కంటే తక్కువ, కాబట్టి అది <b>తేలుతుంది</b>, దానిలో {pc}% ఉపరితలం కింద ఉంటుంది.","sw.more":"ఇది నీటి {rf} కంటే ఎక్కువ, కాబట్టి అది <b>మునుగుతుంది</b>.","sw.equal":"ఇది నీటి సాంద్రతకు సమానం, కాబట్టి అది <b>మధ్యలో నిలుస్తుంది</b>: పైకి లేవదు, మునగదు.","sw.whyFloat":"అది తొలగించే {Vs} L నీటి బరువు {Fb} N (న్యూటన్లు) అయ్యే వరకు, అంటే తన సొంత బరువుకు సమానమయ్యే వరకు, లోపలికి దిగుతుంది.","sw.whySink":"పూర్తిగా మునిగినా అది కేవలం {Vs} L నీటిని తొలగిస్తుంది, దాని బరువు {Fb} N (న్యూటన్లు). ఇది దాని సొంత బరువు {W} N కంటే తక్కువ, కాబట్టి అది కిందికి వెళ్తుంది.","sw.whyHover":"పూర్తిగా మునిగి అది {Vs} L నీటిని తొలగిస్తుంది, దాని బరువు {Fb} N (న్యూటన్లు), తన సొంత బరువుకు సమానం.","sw.boat2":"సముద్రంలో (1025) అది నది కంటే కొంచెం పైకి తేలుతుంది.","sw.iceberg2":"అందుకే మంచుకొండలో ఎక్కువ భాగం నీటి కింద దాగి ఉంటుంది.","sw.sub2":"జలాంతర్గామి తన ట్యాంకుల్లోకి నీరు నింపి లేదా దాన్ని బయటికి ఊది కిందికి దిగుతుంది లేదా పైకి లేస్తుంది.","sw.egg2":"ఉప్పు నీటి సాంద్రతను పెంచుతుంది, అందుకే గుడ్డు తేలగలదు.","sw.try":"ప్రయత్నించండి: ద్రవ సాంద్రత స్లైడర్‌ను కదిలించి \"తేలుతుంది / మునుగుతుంది\" లేబుల్ మారడం చూడండి.",
  "name":"ఆర్కిమెడిస్ సూత్రం",
  "fsub":"ρ = ద్రవ సాంద్రత, V = ఉపరితలం కింది ఘనపరిమాణం: F_b తొలగించిన ద్రవం భారం",
  "idea":"ద్రవంలో ఉన్న వస్తువుపై, అది తొలగించిన ద్రవం భారానికి సమానమైన బలం పైకి పనిచేస్తుంది. ద్రవం కంటే తక్కువ సాంద్రత ఉంటే అది తేలుతుంది.",
  "p.m":"ద్రవ్యరాశి m","p.V":"ఘనపరిమాణం V","p.rf":"ద్రవ సాంద్రత ρ",
  "ex.boat":"⛵ పడవ: నది లేదా సముద్రం","ex.iceberg":"🧊 మంచుకొండ","ex.sub":"🚢 జలాంతర్గామి బ్యాలస్ట్ ట్యాంకులు","ex.egg":"🥚 ఉప్పునీటిలో గుడ్డు",
  "v.ro":"వస్తువు సాంద్రత m ÷ V","v.rf":"ద్రవ సాంద్రత","v.Vs":"ఉపరితలం కింద ఘనపరిమాణం","v.mf":"తొలగించిన ద్రవ ద్రవ్యరాశి","v.Fb":"ఉత్ప్లవన బలం F_b","v.W":"భారం W","v.st":"ఫలితం","v.app":"దృశ్య భారం W − F_b",
  "st.float":"తేలుతుంది","st.sink":"మునుగుతుంది","st.hover":"మధ్యలో నిలుస్తుంది",
  "t1":"ఇది {V} L ద్రవాన్ని తొలగిస్తుంది, దాని ద్రవ్యరాశి {mf} kg, కాబట్టి ఉత్ప్లవన బలం {mf} × 9.8 = {Fb} N.",
  "t2f":"దీని సాంద్రత {ro} kg/m³ ద్రవ సాంద్రత {rf} kg/m³ కంటే తక్కువ, కాబట్టి ఇది తేలుతుంది; దీని ఘనపరిమాణంలో {pc} % ఉపరితలం కింద ఉంటుంది.",
  "t2s":"దీని సాంద్రత {ro} kg/m³ ద్రవ సాంద్రత {rf} kg/m³ కంటే ఎక్కువ, కాబట్టి ఇది మునుగుతుంది: ఉత్ప్లవన బలం {Fb} N దీని భారం {W} N కంటే తక్కువ.",
  "t2h":"దీని సాంద్రత {ro} kg/m³ ద్రవ సాంద్రతకు సమానం, కాబట్టి ఏ లోతులోనైనా నిలుస్తుంది: పైకీ రాదు, మునగదు.",
  "t3":"అడగండి: పడవ సముద్రంలో (1025 kg/m³) ఎక్కువ పైకి తేలుతుందా, నదిలో (1000 kg/m³) నా? (సముద్రంలో: సాంద్రమైన నీరు, తక్కువ తొలగిస్తే చాలు.)",
  "t4.boat":"ఓడ పక్కన ఉండే ప్లిమ్‌సోల్ రేఖ అది సురక్షితంగా ఎంత లోతు మునగవచ్చో చూపుతుంది; మంచినీటి గుర్తు సముద్ర గుర్తు కంటే పైన ఉంటుంది.",
  "t4.iceberg":"సముద్రపు నీటిలో మంచు (917 kg/m³): దాదాపు పదింట తొమ్మిది భాగాలు ఉపరితలం కింద దాగి ఉంటాయి. కొన మాత్రమే కనిపిస్తుంది.",
  "t4.sub":"జలాంతర్గామి మునగడానికి బ్యాలస్ట్ ట్యాంకులను నీటితో నింపుతుంది, పైకి రావడానికి సంపీడన గాలితో ఖాళీ చేస్తుంది: ఘనపరిమాణం మారదు, ద్రవ్యరాశి మారుతుంది.",
  "t4.egg":"తాజా గుడ్డు కుళాయి నీటిలో మునుగుతుంది కానీ గాఢమైన ఉప్పునీటిలో తేలుతుంది: కరిగిన ఉప్పు నీటి సాంద్రతను పెంచుతుంది.",
  "q1":"బోర్డుపై: {m} kg ద్రవ్యరాశి, {V} L ఘనపరిమాణం ఉన్న వస్తువును {rf} kg/m³ సాంద్రత గల ద్రవంలో ఉంచారు. అది తేలుతుందా, ఉత్ప్లవన బలం ఎంత?",
  "s1a":"సాంద్రత = m ÷ V = {m} kg ÷ {V} L = {ro} kg/m³",
  "s1f":"{ro} < {rf}: తేలుతుంది; {V} L ద్రవాన్ని తొలగిస్తుంది (ఘనపరిమాణంలో {pc} %)",
  "s1s":"{ro} > {rf}: మునుగుతుంది; తన పూర్తి ఘనపరిమాణం {V} L ద్రవాన్ని తొలగిస్తుంది",
  "s1h":"సాంద్రతలు సమానం: పూర్తిగా మునిగి మధ్యలో నిలుస్తుంది",
  "a1.float":"తేలుతుంది; F_b = {Fb} N (దాని భారానికి సమానం)","a1.sink":"మునుగుతుంది; F_b = {Fb} N","a1.hover":"మధ్యలో నిలుస్తుంది; F_b = {Fb} N",
  "q2":"{V} L దిమ్మెను మంచినీటిలో పూర్తిగా ముంచి పట్టుకున్నారు. దానిపై ఉత్ప్లవన బలం ఎంత? (1 L నీటి ద్రవ్యరాశి 1 kg)",
  "s2a":"ఇది {V} L నీటిని తొలగిస్తుంది = {V} kg",
  "q3":"{ro} kg/m³ సాంద్రత గల దిమ్మె {rf} kg/m³ సాంద్రత గల ద్రవంలో తేలుతోంది. దానిలో ఎంత భాగం ఉపరితలం కింద ఉంది?",
  "s3a":"కింద ఉన్న భాగం = వస్తువు ρ ÷ ద్రవ ρ",
  "q4":"{m} kg ద్రవ్యరాశి, {V} L ఘనపరిమాణం గల రాయిని నీటిలో పూర్తిగా ముంచి వేలాడదీశారు. దాని దృశ్య భారం ఎంత?",
  "s4b":"F_b = {V} L నీటి భారం = {V} × 9.8 = {Fb} N",
  "a4":"దృశ్య భారం = {w} N",
  "fl.dead":"మృత సముద్రపు నీరు","fl.salt":"ఉప్పునీరు","fl.sea":"సముద్రపు నీరు","fl.fresh":"మంచినీరు",
  "und.fluid":"{f}: ρ = {rf} kg/m³","und.ro":"వస్తువు సాంద్రత {ro} kg/m³ → m = {m} kg",
  "c.float":"తేలుతుంది","c.sink":"మునుగుతుంది","c.hover":"మధ్యలో నిలుస్తుంది","c.disp":"తొలగించిన ద్రవం","c.ro":"ρ వస్తువు","c.rf":"ρ ద్రవం"
 },
 ta:{
  "sw.boat":"ஒரு படகின் நிறை {m} kg, அது {V} L (லிட்டர்) இடத்தை அடைக்கிறது. அது {rf} kg/m³ அடர்த்தி உள்ள நீரில் உள்ளது.","sw.iceberg":"ஒரு பனிப்பாறையின் நிறை {m} kg, அது {V} L (லிட்டர்) இடத்தை அடைக்கிறது, {rf} kg/m³ அடர்த்தி உள்ள கடல் நீரில்.","sw.sub":"ஒரு நீர்மூழ்கிக் கப்பலின் நிறை {m} kg, அது {V} L (லிட்டர்) இடத்தை அடைக்கிறது, {rf} kg/m³ அடர்த்தி உள்ள கடல் நீரில்.","sw.egg":"ஒரு முட்டையின் நிறை {m} kg, அது {V} L (லிட்டர்) இடத்தை அடைக்கிறது, {rf} kg/m³ அடர்த்தி உள்ள உப்பு நீரில்.","sw.densNote":"(அடர்த்தி: ஒவ்வொரு கன மீட்டரிலும் எத்தனை kg.)","sw.idea":"நீர், வெளியேற்றப்பட்ட நீரின் எடைக்குச் சமமான <b>மிதப்பு விசையுடன்</b> மேல்நோக்கித் தள்ளுகிறது. நீரை விட அடர்த்தி குறைந்தவை <b>மிதக்கும்</b>; அதிக அடர்த்தியானவை <b>மூழ்கும்</b>.","sw.dens":"அதன் அடர்த்தி: {m} ÷ {V} × 1000 = <b>{ro} kg/m³</b>.","sw.less":"இது நீரின் {rf} ஐ விடக் குறைவு, எனவே அது <b>மிதக்கும்</b>, அதில் {pc}% மேற்பரப்புக்குக் கீழே இருக்கும்.","sw.more":"இது நீரின் {rf} ஐ விட அதிகம், எனவே அது <b>மூழ்கும்</b>.","sw.equal":"இது நீரின் அடர்த்திக்குச் சமம், எனவே அது <b>நடுவில் நிற்கும்</b>: மேலே எழாது, மூழ்கவும் செய்யாது.","sw.whyFloat":"அது வெளியேற்றும் {Vs} L நீரின் எடை {Fb} N (நியூட்டன்) ஆகும் வரை, அதாவது தன் சொந்த எடைக்குச் சமமாகும் வரை, உள்ளே இறங்குகிறது.","sw.whySink":"முழுமையாக மூழ்கினாலும் அது வெறும் {Vs} L நீரை மட்டுமே வெளியேற்றுகிறது, அதன் எடை {Fb} N (நியூட்டன்). இது அதன் சொந்த எடை {W} N ஐ விடக் குறைவு, எனவே அது கீழே செல்கிறது.","sw.whyHover":"முழுமையாக மூழ்கி அது {Vs} L நீரை வெளியேற்றுகிறது, அதன் எடை {Fb} N (நியூட்டன்), தன் சொந்த எடைக்குச் சமம்.","sw.boat2":"கடலில் (1025) அது ஆற்றை விடச் சற்று உயரமாக மிதக்கிறது.","sw.iceberg2":"அதனால்தான் பனிப்பாறையின் பெரும்பகுதி நீருக்கடியில் மறைந்திருக்கிறது.","sw.sub2":"நீர்மூழ்கிக் கப்பல் தன் தொட்டிகளில் நீரை நிரப்பியோ வெளியேற்றியோ கீழே இறங்குகிறது அல்லது மேலே எழுகிறது.","sw.egg2":"உப்பு நீரின் அடர்த்தியைக் கூட்டுகிறது, அதனால்தான் முட்டை மிதக்க முடிகிறது.","sw.try":"முயன்று பாருங்கள்: திரவ அடர்த்தி நகர்த்தியை நகர்த்தி, \"மிதக்கும் / மூழ்கும்\" குறிப்பு மாறுவதைப் பாருங்கள்.",
  "name":"ஆர்க்கிமிடிஸ் தத்துவம்",
  "fsub":"ρ = திரவ அடர்த்தி, V = மேற்பரப்புக்குக் கீழ் பருமன்: F_b வெளியேற்றப்பட்ட திரவத்தின் எடை",
  "idea":"திரவத்தில் உள்ள பொருளின் மீது, அது வெளியேற்றிய திரவத்தின் எடைக்குச் சமமான விசை மேல்நோக்கிச் செயல்படுகிறது. திரவத்தைவிட அடர்த்தி குறைவானால் அது மிதக்கும்.",
  "p.m":"நிறை m","p.V":"பருமன் V","p.rf":"திரவ அடர்த்தி ρ",
  "ex.boat":"⛵ படகு: ஆறு அல்லது கடல்","ex.iceberg":"🧊 பனிப்பாறை","ex.sub":"🚢 நீர்மூழ்கிக் கப்பல் நிலைப்படுத்தும் தொட்டி","ex.egg":"🥚 உப்பு நீரில் முட்டை",
  "v.ro":"பொருளின் அடர்த்தி m ÷ V","v.rf":"திரவ அடர்த்தி","v.Vs":"மேற்பரப்புக்குக் கீழ் பருமன்","v.mf":"வெளியேற்றிய திரவத்தின் நிறை","v.Fb":"மிதப்பு விசை F_b","v.W":"எடை W","v.st":"முடிவு","v.app":"தோற்ற எடை W − F_b",
  "st.float":"மிதக்கும்","st.sink":"மூழ்கும்","st.hover":"நடுவில் நிற்கும்",
  "t1":"இது {V} L திரவத்தை வெளியேற்றுகிறது, அதன் நிறை {mf} kg, எனவே மிதப்பு விசை {mf} × 9.8 = {Fb} N.",
  "t2f":"இதன் அடர்த்தி {ro} kg/m³ திரவ அடர்த்தி {rf} kg/m³ ஐவிடக் குறைவு, எனவே இது மிதக்கிறது; இதன் பருமனில் {pc} % மேற்பரப்புக்குக் கீழ் இருக்கும்.",
  "t2s":"இதன் அடர்த்தி {ro} kg/m³ திரவ அடர்த்தி {rf} kg/m³ ஐவிட அதிகம், எனவே இது மூழ்குகிறது: மிதப்பு விசை {Fb} N இதன் எடை {W} N ஐவிடக் குறைவு.",
  "t2h":"இதன் அடர்த்தி {ro} kg/m³ திரவ அடர்த்திக்குச் சமம், எனவே எந்த ஆழத்திலும் நிற்கும்: மேலே எழாது, மூழ்காது.",
  "t3":"கேளுங்கள்: படகு கடலில் (1025 kg/m³) அதிகம் உயர்ந்து மிதக்குமா, ஆற்றில் (1000 kg/m³) ஆ? (கடலில்: அடர்த்தியான நீர், குறைவாக வெளியேற்றினால் போதும்.)",
  "t4.boat":"கப்பலின் பக்கத்தில் உள்ள பிளிம்சால் கோடு அது பாதுகாப்பாக எவ்வளவு ஆழம் அமிழலாம் என்று காட்டும்; நன்னீர்க் குறி கடல் குறியைவிட மேலே இருக்கும்.",
  "t4.iceberg":"கடல் நீரில் பனிக்கட்டி (917 kg/m³): ஏறக்குறைய பத்தில் ஒன்பது பங்கு மேற்பரப்புக்குக் கீழ் மறைந்திருக்கும். நுனி மட்டுமே தெரியும்.",
  "t4.sub":"நீர்மூழ்கிக் கப்பல் மூழ்க நிலைப்படுத்தும் தொட்டிகளில் நீரை நிரப்புகிறது, மேலே வர அழுத்தப்பட்ட காற்றால் வெளியேற்றுகிறது: பருமன் மாறாது, நிறை மாறும்.",
  "t4.egg":"புதிய முட்டை குழாய் நீரில் மூழ்கும், ஆனால் அடர்த்தியான உப்பு நீரில் மிதக்கும்: கரைந்த உப்பு நீரின் அடர்த்தியைக் கூட்டுகிறது.",
  "q1":"பலகையில்: {m} kg நிறையும் {V} L பருமனும் கொண்ட பொருள் {rf} kg/m³ அடர்த்தி உள்ள திரவத்தில் வைக்கப்படுகிறது. அது மிதக்குமா, மிதப்பு விசை எவ்வளவு?",
  "s1a":"அடர்த்தி = m ÷ V = {m} kg ÷ {V} L = {ro} kg/m³",
  "s1f":"{ro} < {rf}: மிதக்கும்; {V} L திரவத்தை வெளியேற்றும் (பருமனில் {pc} %)",
  "s1s":"{ro} > {rf}: மூழ்கும்; தன் முழுப் பருமன் {V} L திரவத்தை வெளியேற்றும்",
  "s1h":"அடர்த்திகள் சமம்: முழுதும் மூழ்கி நடுவில் நிற்கும்",
  "a1.float":"மிதக்கும்; F_b = {Fb} N (அதன் எடைக்குச் சமம்)","a1.sink":"மூழ்கும்; F_b = {Fb} N","a1.hover":"நடுவில் நிற்கும்; F_b = {Fb} N",
  "q2":"{V} L கட்டை ஒன்று நன்னீரில் முழுவதும் அமிழ்த்திப் பிடிக்கப்பட்டுள்ளது. அதன் மீது மிதப்பு விசை எவ்வளவு? (1 L நீரின் நிறை 1 kg)",
  "s2a":"இது {V} L நீரை வெளியேற்றுகிறது = {V} kg",
  "q3":"{ro} kg/m³ அடர்த்தி உள்ள கட்டை {rf} kg/m³ அடர்த்தி உள்ள திரவத்தில் மிதக்கிறது. அதில் எந்தப் பங்கு மேற்பரப்புக்குக் கீழ் உள்ளது?",
  "s3a":"கீழ் உள்ள பங்கு = பொருளின் ρ ÷ திரவத்தின் ρ",
  "q4":"{m} kg நிறையும் {V} L பருமனும் கொண்ட கல் நீரில் முழுவதும் அமிழ்த்தித் தொங்கவிடப்பட்டுள்ளது. அதன் தோற்ற எடை என்ன?",
  "s4b":"F_b = {V} L நீரின் எடை = {V} × 9.8 = {Fb} N",
  "a4":"தோற்ற எடை = {w} N",
  "fl.dead":"சாக்கடல் நீர்","fl.salt":"உப்பு நீர்","fl.sea":"கடல் நீர்","fl.fresh":"நன்னீர்",
  "und.fluid":"{f}: ρ = {rf} kg/m³","und.ro":"பொருளின் அடர்த்தி {ro} kg/m³ → m = {m} kg",
  "c.float":"மிதக்கும்","c.sink":"மூழ்கும்","c.hover":"நடுவில் நிற்கும்","c.disp":"வெளியேற்றிய திரவம்","c.ro":"ρ பொருள்","c.rf":"ρ திரவம்"
 },
 kn:{
  "sw.boat":"ಒಂದು ದೋಣಿಯ ದ್ರವ್ಯರಾಶಿ {m} kg, ಅದು {V} L (ಲೀಟರ್) ಜಾಗ ಆಕ್ರಮಿಸುತ್ತದೆ. ಅದು {rf} kg/m³ ಸಾಂದ್ರತೆಯ ನೀರಿನಲ್ಲಿದೆ.","sw.iceberg":"ಒಂದು ಮಂಜುಗಡ್ಡೆಯ ಬಂಡೆಯ ದ್ರವ್ಯರಾಶಿ {m} kg, ಅದು {V} L (ಲೀಟರ್) ಜಾಗ ಆಕ್ರಮಿಸುತ್ತದೆ, {rf} kg/m³ ಸಾಂದ್ರತೆಯ ಸಮುದ್ರದ ನೀರಿನಲ್ಲಿ.","sw.sub":"ಒಂದು ಜಲಾಂತರ್ಗಾಮಿಯ ದ್ರವ್ಯರಾಶಿ {m} kg, ಅದು {V} L (ಲೀಟರ್) ಜಾಗ ಆಕ್ರಮಿಸುತ್ತದೆ, {rf} kg/m³ ಸಾಂದ್ರತೆಯ ಸಮುದ್ರದ ನೀರಿನಲ್ಲಿ.","sw.egg":"ಒಂದು ಮೊಟ್ಟೆಯ ದ್ರವ್ಯರಾಶಿ {m} kg, ಅದು {V} L (ಲೀಟರ್) ಜಾಗ ಆಕ್ರಮಿಸುತ್ತದೆ, {rf} kg/m³ ಸಾಂದ್ರತೆಯ ಉಪ್ಪು ನೀರಿನಲ್ಲಿ.","sw.densNote":"(ಸಾಂದ್ರತೆ: ಪ್ರತಿ ಘನ ಮೀಟರ್‌ನಲ್ಲಿ ಎಷ್ಟು kg.)","sw.idea":"ನೀರು, ಸ್ಥಳಾಂತರಗೊಂಡ ನೀರಿನ ತೂಕಕ್ಕೆ ಸಮನಾದ <b>ಪ್ಲವನ ಬಲದಿಂದ</b> ಮೇಲಕ್ಕೆ ತಳ್ಳುತ್ತದೆ. ನೀರಿಗಿಂತ ಕಡಿಮೆ ಸಾಂದ್ರತೆಯವು <b>ತೇಲುತ್ತವೆ</b>; ಹೆಚ್ಚು ಸಾಂದ್ರತೆಯವು <b>ಮುಳುಗುತ್ತವೆ</b>.","sw.dens":"ಅದರ ಸಾಂದ್ರತೆ: {m} ÷ {V} × 1000 = <b>{ro} kg/m³</b>.","sw.less":"ಇದು ನೀರಿನ {rf} ಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಅದು <b>ತೇಲುತ್ತದೆ</b>, ಅದರ {pc}% ಮೇಲ್ಮೈ ಕೆಳಗಿರುತ್ತದೆ.","sw.more":"ಇದು ನೀರಿನ {rf} ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಅದು <b>ಮುಳುಗುತ್ತದೆ</b>.","sw.equal":"ಇದು ನೀರಿನ ಸಾಂದ್ರತೆಗೆ ಸಮ, ಆದ್ದರಿಂದ ಅದು <b>ಮಧ್ಯದಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ</b>: ಮೇಲೇರುವುದೂ ಇಲ್ಲ, ಮುಳುಗುವುದೂ ಇಲ್ಲ.","sw.whyFloat":"ಅದು ಸ್ಥಳಾಂತರಿಸುವ {Vs} L ನೀರಿನ ತೂಕ {Fb} N (ನ್ಯೂಟನ್) ಆಗುವವರೆಗೆ, ಅಂದರೆ ತನ್ನದೇ ತೂಕಕ್ಕೆ ಸಮವಾಗುವವರೆಗೆ, ಒಳಗೆ ಇಳಿಯುತ್ತದೆ.","sw.whySink":"ಪೂರ್ತಿ ಮುಳುಗಿದರೂ ಅದು ಕೇವಲ {Vs} L ನೀರನ್ನು ಸ್ಥಳಾಂತರಿಸುತ್ತದೆ, ಅದರ ತೂಕ {Fb} N (ನ್ಯೂಟನ್). ಇದು ಅದರ ತೂಕ {W} N ಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಅದು ಕೆಳಗೆ ಹೋಗುತ್ತದೆ.","sw.whyHover":"ಪೂರ್ತಿ ಮುಳುಗಿ ಅದು {Vs} L ನೀರನ್ನು ಸ್ಥಳಾಂತರಿಸುತ್ತದೆ, ಅದರ ತೂಕ {Fb} N (ನ್ಯೂಟನ್), ತನ್ನದೇ ತೂಕಕ್ಕೆ ಸಮ.","sw.boat2":"ಸಮುದ್ರದಲ್ಲಿ (1025) ಅದು ನದಿಗಿಂತ ಸ್ವಲ್ಪ ಮೇಲೆ ತೇಲುತ್ತದೆ.","sw.iceberg2":"ಅದಕ್ಕೇ ಮಂಜುಗಡ್ಡೆಯ ಬಂಡೆಯ ಹೆಚ್ಚಿನ ಭಾಗ ನೀರಿನ ಕೆಳಗೆ ಅಡಗಿರುತ್ತದೆ.","sw.sub2":"ಜಲಾಂತರ್ಗಾಮಿ ತನ್ನ ತೊಟ್ಟಿಗಳಿಗೆ ನೀರು ತುಂಬಿಸಿ ಅಥವಾ ಹೊರಹಾಕಿ ಕೆಳಗೆ ಇಳಿಯುತ್ತದೆ ಅಥವಾ ಮೇಲೇರುತ್ತದೆ.","sw.egg2":"ಉಪ್ಪು ನೀರಿನ ಸಾಂದ್ರತೆಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ, ಅದಕ್ಕೇ ಮೊಟ್ಟೆ ತೇಲಬಹುದು.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ದ್ರವದ ಸಾಂದ್ರತೆ ಸ್ಲೈಡರ್ ಅನ್ನು ಸರಿಸಿ \"ತೇಲುತ್ತದೆ / ಮುಳುಗುತ್ತದೆ\" ಗುರುತು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಆರ್ಕಿಮಿಡೀಸ್ ತತ್ವ",
  "fsub":"ρ = ದ್ರವದ ಸಾಂದ್ರತೆ, V = ಮೇಲ್ಮೈ ಕೆಳಗಿನ ಗಾತ್ರ: F_b ಸ್ಥಳಾಂತರಗೊಂಡ ದ್ರವದ ತೂಕ",
  "idea":"ದ್ರವದಲ್ಲಿರುವ ವಸ್ತುವಿನ ಮೇಲೆ, ಅದು ಸ್ಥಳಾಂತರಿಸಿದ ದ್ರವದ ತೂಕಕ್ಕೆ ಸಮನಾದ ಬಲ ಮೇಲ್ಮುಖವಾಗಿ ವರ್ತಿಸುತ್ತದೆ. ದ್ರವಕ್ಕಿಂತ ಕಡಿಮೆ ಸಾಂದ್ರತೆ ಇದ್ದರೆ ಅದು ತೇಲುತ್ತದೆ.",
  "p.m":"ದ್ರವ್ಯರಾಶಿ m","p.V":"ಗಾತ್ರ V","p.rf":"ದ್ರವದ ಸಾಂದ್ರತೆ ρ",
  "ex.boat":"⛵ ದೋಣಿ: ನದಿ ಅಥವಾ ಸಮುದ್ರ","ex.iceberg":"🧊 ಮಂಜುಗಡ್ಡೆಯ ಬಂಡೆ","ex.sub":"🚢 ಜಲಾಂತರ್ಗಾಮಿಯ ನಿಲುಭಾರ ತೊಟ್ಟಿ","ex.egg":"🥚 ಉಪ್ಪು ನೀರಿನಲ್ಲಿ ಮೊಟ್ಟೆ",
  "v.ro":"ವಸ್ತುವಿನ ಸಾಂದ್ರತೆ m ÷ V","v.rf":"ದ್ರವದ ಸಾಂದ್ರತೆ","v.Vs":"ಮೇಲ್ಮೈ ಕೆಳಗಿನ ಗಾತ್ರ","v.mf":"ಸ್ಥಳಾಂತರಗೊಂಡ ದ್ರವದ ದ್ರವ್ಯರಾಶಿ","v.Fb":"ಪ್ಲವನ ಬಲ F_b","v.W":"ತೂಕ W","v.st":"ಫಲಿತಾಂಶ","v.app":"ತೋರಿಕೆಯ ತೂಕ W − F_b",
  "st.float":"ತೇಲುತ್ತದೆ","st.sink":"ಮುಳುಗುತ್ತದೆ","st.hover":"ಮಧ್ಯದಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ",
  "t1":"ಇದು {V} L ದ್ರವವನ್ನು ಸ್ಥಳಾಂತರಿಸುತ್ತದೆ, ಅದರ ದ್ರವ್ಯರಾಶಿ {mf} kg, ಆದ್ದರಿಂದ ಪ್ಲವನ ಬಲ {mf} × 9.8 = {Fb} N.",
  "t2f":"ಇದರ ಸಾಂದ್ರತೆ {ro} kg/m³ ದ್ರವದ ಸಾಂದ್ರತೆ {rf} kg/m³ ಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಇದು ತೇಲುತ್ತದೆ; ಇದರ ಗಾತ್ರದ {pc} % ಮೇಲ್ಮೈ ಕೆಳಗಿರುತ್ತದೆ.",
  "t2s":"ಇದರ ಸಾಂದ್ರತೆ {ro} kg/m³ ದ್ರವದ ಸಾಂದ್ರತೆ {rf} kg/m³ ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಇದು ಮುಳುಗುತ್ತದೆ: ಪ್ಲವನ ಬಲ {Fb} N ಇದರ ತೂಕ {W} N ಗಿಂತ ಕಡಿಮೆ.",
  "t2h":"ಇದರ ಸಾಂದ್ರತೆ {ro} kg/m³ ದ್ರವದ ಸಾಂದ್ರತೆಗೆ ಸಮ, ಆದ್ದರಿಂದ ಯಾವ ಆಳದಲ್ಲೂ ನಿಲ್ಲುತ್ತದೆ: ಮೇಲೇರುವುದಿಲ್ಲ, ಮುಳುಗುವುದಿಲ್ಲ.",
  "t3":"ಕೇಳಿ: ದೋಣಿ ಸಮುದ್ರದಲ್ಲಿ (1025 kg/m³) ಹೆಚ್ಚು ಮೇಲೆ ತೇಲುತ್ತದೆಯೇ, ನದಿಯಲ್ಲಿ (1000 kg/m³) ವೇ? (ಸಮುದ್ರದಲ್ಲಿ: ಸಾಂದ್ರ ನೀರು, ಕಡಿಮೆ ಸ್ಥಳಾಂತರಿಸಿದರೆ ಸಾಕು.)",
  "t4.boat":"ಹಡಗಿನ ಬದಿಯ ಪ್ಲಿಮ್‌ಸೋಲ್ ರೇಖೆ ಅದು ಸುರಕ್ಷಿತವಾಗಿ ಎಷ್ಟು ಆಳ ಮುಳುಗಬಹುದು ಎಂದು ತೋರಿಸುತ್ತದೆ; ಸಿಹಿನೀರಿನ ಗುರುತು ಸಮುದ್ರದ ಗುರುತಿಗಿಂತ ಮೇಲಿರುತ್ತದೆ.",
  "t4.iceberg":"ಸಮುದ್ರದ ನೀರಿನಲ್ಲಿ ಮಂಜುಗಡ್ಡೆ (917 kg/m³): ಸುಮಾರು ಹತ್ತರಲ್ಲಿ ಒಂಬತ್ತು ಭಾಗ ಮೇಲ್ಮೈ ಕೆಳಗೆ ಅಡಗಿರುತ್ತದೆ. ತುದಿ ಮಾತ್ರ ಕಾಣುತ್ತದೆ.",
  "t4.sub":"ಜಲಾಂತರ್ಗಾಮಿ ಮುಳುಗಲು ನಿಲುಭಾರ ತೊಟ್ಟಿಗಳಿಗೆ ನೀರು ತುಂಬುತ್ತದೆ, ಮೇಲೇರಲು ಸಂಪೀಡಿತ ಗಾಳಿಯಿಂದ ಹೊರಹಾಕುತ್ತದೆ: ಗಾತ್ರ ಬದಲಾಗದು, ದ್ರವ್ಯರಾಶಿ ಬದಲಾಗುತ್ತದೆ.",
  "t4.egg":"ತಾಜಾ ಮೊಟ್ಟೆ ನಲ್ಲಿ ನೀರಿನಲ್ಲಿ ಮುಳುಗುತ್ತದೆ, ಆದರೆ ಗಾಢ ಉಪ್ಪು ನೀರಿನಲ್ಲಿ ತೇಲುತ್ತದೆ: ಕರಗಿದ ಉಪ್ಪು ನೀರಿನ ಸಾಂದ್ರತೆಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} kg ದ್ರವ್ಯರಾಶಿ ಮತ್ತು {V} L ಗಾತ್ರದ ವಸ್ತುವನ್ನು {rf} kg/m³ ಸಾಂದ್ರತೆಯ ದ್ರವದಲ್ಲಿ ಇಡಲಾಗಿದೆ. ಅದು ತೇಲುತ್ತದೆಯೇ, ಪ್ಲವನ ಬಲ ಎಷ್ಟು?",
  "s1a":"ಸಾಂದ್ರತೆ = m ÷ V = {m} kg ÷ {V} L = {ro} kg/m³",
  "s1f":"{ro} < {rf}: ತೇಲುತ್ತದೆ; {V} L ದ್ರವವನ್ನು ಸ್ಥಳಾಂತರಿಸುತ್ತದೆ (ಗಾತ್ರದ {pc} %)",
  "s1s":"{ro} > {rf}: ಮುಳುಗುತ್ತದೆ; ತನ್ನ ಪೂರ್ಣ ಗಾತ್ರ {V} L ದ್ರವವನ್ನು ಸ್ಥಳಾಂತರಿಸುತ್ತದೆ",
  "s1h":"ಸಾಂದ್ರತೆಗಳು ಸಮ: ಪೂರ್ತಿ ಮುಳುಗಿ ಮಧ್ಯದಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ",
  "a1.float":"ತೇಲುತ್ತದೆ; F_b = {Fb} N (ಅದರ ತೂಕಕ್ಕೆ ಸಮ)","a1.sink":"ಮುಳುಗುತ್ತದೆ; F_b = {Fb} N","a1.hover":"ಮಧ್ಯದಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ; F_b = {Fb} N",
  "q2":"{V} L ಗಾತ್ರದ ಇಟ್ಟಿಗೆಯನ್ನು ಸಿಹಿನೀರಿನಲ್ಲಿ ಪೂರ್ತಿ ಮುಳುಗಿಸಿ ಹಿಡಿಯಲಾಗಿದೆ. ಅದರ ಮೇಲೆ ಪ್ಲವನ ಬಲ ಎಷ್ಟು? (1 L ನೀರಿನ ದ್ರವ್ಯರಾಶಿ 1 kg)",
  "s2a":"ಇದು {V} L ನೀರನ್ನು ಸ್ಥಳಾಂತರಿಸುತ್ತದೆ = {V} kg",
  "q3":"{ro} kg/m³ ಸಾಂದ್ರತೆಯ ಇಟ್ಟಿಗೆ {rf} kg/m³ ಸಾಂದ್ರತೆಯ ದ್ರವದಲ್ಲಿ ತೇಲುತ್ತಿದೆ. ಅದರ ಎಷ್ಟು ಭಾಗ ಮೇಲ್ಮೈ ಕೆಳಗಿದೆ?",
  "s3a":"ಕೆಳಗಿನ ಭಾಗ = ವಸ್ತುವಿನ ρ ÷ ದ್ರವದ ρ",
  "q4":"{m} kg ದ್ರವ್ಯರಾಶಿ ಮತ್ತು {V} L ಗಾತ್ರದ ಕಲ್ಲನ್ನು ನೀರಿನಲ್ಲಿ ಪೂರ್ತಿ ಮುಳುಗಿಸಿ ತೂಗುಹಾಕಲಾಗಿದೆ. ಅದರ ತೋರಿಕೆಯ ತೂಕ ಎಷ್ಟು?",
  "s4b":"F_b = {V} L ನೀರಿನ ತೂಕ = {V} × 9.8 = {Fb} N",
  "a4":"ತೋರಿಕೆಯ ತೂಕ = {w} N",
  "fl.dead":"ಮೃತ ಸಮುದ್ರದ ನೀರು","fl.salt":"ಉಪ್ಪು ನೀರು","fl.sea":"ಸಮುದ್ರದ ನೀರು","fl.fresh":"ಸಿಹಿನೀರು",
  "und.fluid":"{f}: ρ = {rf} kg/m³","und.ro":"ವಸ್ತುವಿನ ಸಾಂದ್ರತೆ {ro} kg/m³ → m = {m} kg",
  "c.float":"ತೇಲುತ್ತದೆ","c.sink":"ಮುಳುಗುತ್ತದೆ","c.hover":"ಮಧ್ಯದಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ","c.disp":"ಸ್ಥಳಾಂತರಗೊಂಡ ದ್ರವ","c.ro":"ρ ವಸ್ತು","c.rf":"ρ ದ್ರವ"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, fluid = parse() words
kw:{
  en:{law:["archimedes","buoyan","upthrust","float","sink","displace","plimsoll","ballast"],
    ex:{boat:["boat","ship","river","plimsoll","cargo"],iceberg:["iceberg","ice berg","tip of the"],sub:["submarine","ballast"],egg:["egg"]},
    param:{m:["mass"],V:["volume"],rf:["density"]},
    wet:[" sea"," ocean","river","salt water","litre","liter"],
    fluid:{dead:["dead sea"],salt:["salt water","salty","brine"],sea:["sea","ocean"],fresh:["river","fresh water","tap water","lake","pond"]}},
  es:{law:["arquímedes","empuje","flota","flotar","hunde","desaloja","flotación","lastre"],
    ex:{boat:["barco","bote","barca","río","buque"],iceberg:["iceberg","témpano"],sub:["submarino","lastre"],egg:["huevo"]},
    param:{m:["masa"],V:["volumen"],rf:["densidad"]},
    wet:[" mar ","océano","río","agua salada","litro"],
    fluid:{dead:["mar muerto"],salt:["agua salada","salmuera"],sea:["mar","océano"],fresh:["río","agua dulce","agua del grifo","lago"]}},
  hi:{law:["आर्किमिडीज","आर्किमिडीज़","उत्प्लावन","तैर","डूब","उत्प्लावकता"],
    ex:{boat:["नाव","जहाज","जहाज़","नदी"],iceberg:["हिमशैल","हिमखंड","आइसबर्ग"],sub:["पनडुब्बी","गिट्टी"],egg:["अंडा","अंडे"]},
    param:{m:["द्रव्यमान"],V:["आयतन"],rf:["घनत्व"]},
    wet:["समुद्र","सागर","नदी","नमक के पानी","खारे पानी","लीटर"],
    fluid:{dead:["मृत सागर"],salt:["नमक के पानी","नमकीन पानी","खारे पानी","खारा पानी"],sea:["समुद्र","सागर"],fresh:["नदी","मीठे पानी","मीठा पानी","नल का पानी","झील","तालाब"]}},
  te:{law:["ఆర్కిమెడిస్","ఉత్ప్లవన","ప్లవన","తేలు","మునుగు","మునిగి"],
    ex:{boat:["పడవ","ఓడ","నది"],iceberg:["మంచుకొండ","మంచు కొండ","హిమశైల","ఐస్‌బర్గ్"],sub:["జలాంతర్గామి","బ్యాలస్ట్"],egg:["గుడ్డు"]},
    param:{m:["ద్రవ్యరాశి"],V:["ఘనపరిమాణం"],rf:["సాంద్రత"]},
    wet:["సముద్ర","నది","నదిలో","ఉప్పునీ","లీటర్"],
    fluid:{dead:["మృత సముద్ర"],salt:["ఉప్పునీ","ఉప్పు నీ"],sea:["సముద్ర"],fresh:["నది","మంచినీ","కుళాయి","చెరువు"]}},
  ta:{law:["ஆர்க்கிமிடிஸ்","மிதப்பு","மிதக்","மூழ்க","மூழ்கு"],
    ex:{boat:["படகு","கப்பல் சுமை","ஆற்றில்","ஆறு"],iceberg:["பனிப்பாறை","பனிமலை"],sub:["நீர்மூழ்கி","நிலைப்படுத்தும் தொட்டி"],egg:["முட்டை"]},
    param:{m:["நிறை"],V:["பருமன்"],rf:["அடர்த்தி"]},
    wet:["கடல்","கடலில்","ஆற்றில்","உப்பு நீர்","லிட்டர்"],
    fluid:{dead:["சாக்கடல்"],salt:["உப்பு நீர்","உப்பு நீரில்","உப்புநீர்"],sea:["கடல்"],fresh:["ஆற்று","ஆற்றில்","நன்னீர்","குழாய் நீர்","ஏரி","குளம்"]}},
  kn:{law:["ಆರ್ಕಿಮಿಡೀಸ್","ಪ್ಲವನ","ತೇಲು","ಮುಳುಗು"],
    ex:{boat:["ದೋಣಿ","ಹಡಗು","ನದಿ"],iceberg:["ಮಂಜುಗಡ್ಡೆಯ ಬಂಡೆ","ಹಿಮಗಡ್ಡೆ","ಐಸ್‌ಬರ್ಗ್"],sub:["ಜಲಾಂತರ್ಗಾಮಿ","ನಿಲುಭಾರ"],egg:["ಮೊಟ್ಟೆ"]},
    param:{m:["ದ್ರವ್ಯರಾಶಿ"],V:["ಗಾತ್ರ"],rf:["ಸಾಂದ್ರತೆ"]},
    wet:["ಸಮುದ್ರ","ನದಿ","ಉಪ್ಪು ನೀರ","ಲೀಟರ್"],
    fluid:{dead:["ಮೃತ ಸಮುದ್ರ"],salt:["ಉಪ್ಪು ನೀರ"],sea:["ಸಮುದ್ರ"],fresh:["ನದಿ","ಸಿಹಿನೀರ","ನಲ್ಲಿ ನೀರ","ಕೆರೆ"]}}
}
});
})(window.TB);
