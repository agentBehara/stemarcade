// States of Matter & Particle Theory — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='states', tx=TB.tr(ID);
const ZK=273, R=8.314;
// substances: M g/mol, mp/bp °C (1 atm), rho = liquid density g/mL, Vm = L of gas per mol at the boiling point (1 atm)
const SUB=['💧 H₂O','🌸 C₂H₅OH','🔥 C₄H₁₀','🧈','🧂 Na⁠Cl'];
const D={'💧 H₂O':{k:'w',M:18,mp:0,bp:100,rho:1},'🌸 C₂H₅OH':{k:'e',M:46,mp:-114,bp:78,rho:0.79},'🔥 C₄H₁₀':{k:'b',M:58,mp:-138,bp:-1,rho:0.6},'🧈':{k:'bt',M:800,mp:34,bp:null,burn:150},'🧂 Na⁠Cl':{k:'s',M:58.5,mp:801,bp:1465,rho:1.55,ext:true}};
const stOf=(d,T)=>T<d.mp?'s':d.bp==null?(T>=d.burn?'x':'l'):T<d.bp?'l':'g';
const tri=u=>Math.abs(((u%2)+2)%2-1);
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
TB.topic({
id:ID, subj:'chem', ord:2, short:"🧊 → 💧 → ♨️",
hint:[],
route:[{re:'states? of matter|particle (theory|model)|kinetic (theory|particle)|solid,? liquid|solids?, liquids?|perfume|butter|ghee|gas cylinder|lpg cylinder|compressib|intermolecular|ice to water|water to steam|estados de la materia|teoría cinética|perfume|mantequilla|bombona|cilindro de gas', kw:'sm', s:10}],   // beats Latent Heat's " melt" boost, Osmosis' "diffusion" and Boyle's "compress"
formula:'T(K) = T(°C) + 273 · v ∝ √T',
params:{ sub:{l:'p.sub',choice:SUB}, T:{l:'p.T',u:'°C',min:-50,max:200,step:1} },
examples:[
  {id:'ice',set:{sub:'💧 H₂O',T:-10}},
  {id:'perfume',set:{sub:'🌸 C₂H₅OH',T:25}},
  {id:'cylinder',set:{sub:'🔥 C₄H₁₀',T:25}},
  {id:'butter',set:{sub:'🧈',T:40}},
  {id:'salt',set:{sub:'🧂 Na⁠Cl',T:25}}
],
calc(p){ const d=D[p.sub], K=p.T+ZK, st=stOf(d,p.T), r=Math.sqrt(K/ZK), v=Math.sqrt(3*R*K/(d.M/1000)), x=d.rho?82.06*K*d.rho/d.M:NaN; return {d,K,st,r,v,x}; },
vals(p,r,ex){ const v=[[tx('p.sub'),tx('s.'+r.d.k)],[tx('v.st'),tx('st.'+r.st)],[tx('v.K'),fmt(r.K)+' K'],[tx('v.mp'),fmt(r.d.mp)+' °C'],[tx('v.bp'),r.d.bp==null?tx('c.nobp'):fmt(r.d.bp)+' °C'],[tx('v.r'),'× '+fmt(r.r)]];
  if(r.st==='g') v.push([tx('v.v'),fmt(r.v)+' m/s'],[tx('v.x'),'× '+fmt(r.x)]); return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const d=r.d, S=tx('s.'+d.k), T=fmt(p.T), out=[], Sw=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const o={S,T,mp:d.mp==null?'':fmt(d.mp),bp:d.bp==null?'':fmt(d.bp),burn:d.burn,v:fmt(r.v),r:fmt(r.r)};
  out.push((['ice','perfume','cylinder','butter','salt'].includes(ex.id)?Sw('ex.'+ex.id)+' ':' ')+Sw('look',o));
  out.push(Sw('part'));
  if(r.st==='s') out.push(Sw('solid',o));
  else if(r.st==='g') out.push(Sw('gas',o));
  else if(r.st==='x') out.push(Sw('burn',o));
  else out.push(Sw(d.bp==null?'melted':'liquid',o));
  out.push(r.st==='s'?Sw(d.ext?'pSalt':'pSolid'):r.st==='g'?Sw('pGas',o):Sw('pLiquid'));
  out.push(Sw(p.T<0?'cold':p.T>0?'warm':'zero',o));
  out.push(Sw('try'));
  return out; },
talk(p,r,ex){ const S=tx('s.'+r.d.k);
  const t1=r.d.bp==null?tx('t1b',{T:fmt(p.T),st:tx('st.'+r.st),mp:fmt(r.d.mp),r:fmt(r.r)}):tx('t1',{S,T:fmt(p.T),st:tx('st.'+r.st),K:fmt(r.K),mp:fmt(r.d.mp),bp:fmt(r.d.bp),r:fmt(r.r)});
  const t2=r.st==='g'?tx('t2g',{v:fmt(r.v),x:fmt(r.x)}):r.d.ext?tx('t2x'):tx(r.st==='s'?'t2s':'t2l');
  return [t1,t2,tx('t3'),tx('t4.'+ex.id),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const d=r.d, st=r.st;
  c.fillStyle=THEME.panel; rr(c,16,16,320,370,14); c.fill(); rr(c,352,16,290,370,14); c.fill(); rr(c,656,16,288,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  const flame=(x,y,n)=>{ for(let k=0;k<n;k++){ const f=12+6*Math.sin(t*8+k*2); c.fillStyle=k%2?'#ff7043':'#ffca28'; c.beginPath(); c.moveTo(x+k*20-8,y); c.quadraticCurveTo(x+k*20,y-f*2,x+k*20+8,y); c.fill(); } };
  // the everyday setting
  if(ex.id==='ice'){ c.fillStyle='#424242'; c.fillRect(90,320,170,12); flame(110,320,7); c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(100,170,150,140);
    if(st==='s'){ c.fillStyle='rgba(225,245,254,0.95)'; [[120,250],[180,255],[150,205]].forEach(([x,y])=>{ rr(c,x,y,44,44,6); c.fill(); }); }
    else { c.fillStyle='rgba(79,195,247,0.6)'; c.fillRect(102,st==='g'?290:220,146,st==='g'?18:88); }
    if(st!=='s'){ c.fillStyle='rgba(255,255,255,0.8)'; for(let k=0;k<(st==='g'?14:5);k++){ const y=300-((t*(st==='g'?90:30)+k*23)%(st==='g'?260:80)); c.beginPath(); c.arc(115+((k*29)%120),y,4+(k%3),0,7); c.fill(); } }
    label(c,tx('st.'+st)+' · '+fmt(p.T)+' °C',176,140,THEME.gold,15); }
  else if(ex.id==='perfume'){ c.fillStyle='#f48fb1'; rr(c,40,240,50,70,10); c.fill(); c.fillStyle='#ad1457'; c.fillRect(56,224,18,18);
    const R0=30+((t*40)%230); c.fillStyle='#ec407a'; for(let k=0;k<40;k++){ const a=k*2.4, rr0=R0*Math.sqrt(((k*0.618)%1)); const x=75+rr0*Math.cos(a)*1.1, y=230+rr0*Math.sin(a)*0.7; if(x>24&&x<330&&y>30&&y<380){ c.beginPath(); c.arc(x,y,3,0,7); c.fill(); } }
    TB.person(c,280,330,1.2,THEME.ink); label(c,tx('c.smell'),176,60,THEME.ink,15); }
  else if(ex.id==='cylinder'){ c.fillStyle='#d32f2f'; rr(c,70,120,120,210,30); c.fill(); c.fillStyle='rgba(255,255,255,0.15)'; rr(c,82,140,96,170,20); c.fill();
    c.fillStyle='#4fc3f7'; c.fillRect(84,250,92,58); c.fillStyle='#ffe082'; for(let k=0;k<8;k++){ const x=90+tri(t*0.8+k*0.37)*80, y=150+tri(t*0.6+k*0.53)*90; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }
    c.fillStyle='#616161'; c.fillRect(120,100,20,22); c.strokeStyle='#616161'; c.lineWidth=5; c.beginPath(); c.moveTo(140,108); c.lineTo(250,108); c.lineTo(250,280); c.stroke();
    c.fillStyle='#424242'; c.fillRect(215,280,80,12); flame(225,280,4); label(c,tx('c.liq'),130,350,THEME.ink,14); label(c,'× '+fmt(r.x),255,240,THEME.gold,15); }
  else if(ex.id==='salt'){ c.fillStyle='#8d6e63'; c.beginPath(); c.ellipse(175,300,120,26,0,0,7); c.fill(); c.fillStyle='#d7ccc8'; c.beginPath(); c.ellipse(175,292,104,18,0,0,7); c.fill();
    for(let k=0;k<9;k++){ const x=100+(k%5)*34+(k>4?17:0), y=270-(k>4?26:0), s=22+(k%3)*4, w=0.15*Math.sin(t*1.2+k); c.save(); c.translate(x,y); c.rotate(w*0.2); c.fillStyle='rgba(245,245,245,0.95)'; c.fillRect(-s/2,-s/2,s,s); c.strokeStyle='#90a4ae'; c.lineWidth=1.5; c.strokeRect(-s/2,-s/2,s,s); c.restore(); }
    label(c,tx('c.giant'),176,140,THEME.gold,15); label(c,tx('st.'+st)+' · '+fmt(p.T)+' °C',176,350,THEME.ink,14); }
  else { c.fillStyle='#424242'; c.fillRect(60,300,230,14); flame(80,314,10); c.fillStyle='#616161'; c.beginPath(); c.ellipse(175,290,110,20,0,0,7); c.fill(); c.fillRect(280,282,50,8);
    c.fillStyle='#ffe082'; if(st==='s'){ rr(c,135,240,80,46,6); c.fill(); } else { const s=1+0.08*Math.sin(t*2); c.beginPath(); c.ellipse(175,288,70*s,11,0,0,7); c.fill(); if(st==='x'){ c.fillStyle='rgba(120,120,120,0.6)'; for(let k=0;k<4;k++){ const y=270-((t*40+k*25)%100); c.beginPath(); c.arc(150+k*16,y,8,0,7); c.fill(); } } }
    label(c,tx('st.'+st)+' · '+fmt(p.T)+' °C',176,140,THEME.gold,15); }
  // particles up close: vibrate (solid), slide (liquid), fly (gas)
  const sp=r.r, x0=368, y0=60, bw=256, bh=280; c.strokeStyle=THEME.muted; c.lineWidth=2; c.strokeRect(x0,y0,bw,bh);
  const col=st==='s'?'#90caf9':st==='g'?'#ffb74d':'#81c784';
  if(st==='g'){ for(let k=0;k<16;k++){ const vx=0.18+((k*7)%5)*0.05, vy=0.15+((k*3)%5)*0.05; const x=x0+12+tri(k*0.37+t*vx*sp)*(bw-24), y=y0+12+tri(k*0.61+t*vy*sp)*(bh-24);
      c.fillStyle=col; c.beginPath(); c.arc(x,y,10,0,7); c.fill(); } }
  else if(d.ext){ const amp=1+1.5*sp; c.strokeStyle=THEME.muted; c.lineWidth=2; for(let i=0;i<6;i++){ c.beginPath(); c.moveTo(x0+48,y0+bh-24-i*42); c.lineTo(x0+48+5*32,y0+bh-24-i*42); c.stroke(); } for(let i=0;i<6;i++){ c.beginPath(); c.moveTo(x0+48+i*32,y0+bh-24); c.lineTo(x0+48+i*32,y0+bh-24-5*42); c.stroke(); }
    for(let k=0;k<36;k++){ const i=k%6, j=Math.floor(k/6), na=(i+j)%2===0; const x=x0+48+i*32+amp*Math.sin(t*9+k*2.3), y=y0+bh-24-j*42+amp*Math.cos(t*8+k*1.9);
      c.fillStyle=na?'#b39ddb':'#80cbc4'; c.beginPath(); c.arc(x,y,na?9:13,0,7); c.fill(); c.fillStyle='#212121'; c.font='800 11px '+CF; c.fillText(na?'+':'−',x,y+1); } }
  else { const amp=st==='s'?1.5+2*sp:5+4*sp; for(let k=0;k<36;k++){ const i=k%6, j=Math.floor(k/6); let x=x0+48+i*32, y=y0+bh-24-j*32;
      if(st!=='s'){ x+=10*Math.sin(t*0.9*sp+k*1.7); y+=3*Math.sin(t*1.3+k); } x+=amp*Math.sin(t*9+k*2.3); y+=amp*Math.cos(t*8+k*1.9);
      c.fillStyle=col; c.beginPath(); c.arc(x,y,13,0,7); c.fill(); } }
  label(c,tx('c.close'),497,36,THEME.ink,15); label(c,d.ext?tx('c.lat'):tx('c.m'+st),497,366,col,15);
  // temperature scale −50 … 200 °C with this substance's melting and boiling points
  const Y=v=>340-280*(clamp(v,-50,200)+50)/250, bx=690;
  const bands=[[-50,d.mp,'#90caf9'],[d.mp,d.bp==null?d.burn:d.bp,'#81c784'],[d.bp==null?d.burn:d.bp,200,d.bp==null?'#a1887f':'#ffb74d']];
  bands.forEach(([a,b,cl])=>{ if(b>a){ c.fillStyle=cl; c.fillRect(bx,Y(b),30,Y(a)-Y(b)); } });
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='right'; [-50,0,100,200].forEach(v=>c.fillText(String(v),bx-6,Y(v),40)); c.textAlign='center';
  const marks=[[d.mp,'c.mp']].concat(d.bp==null?[[d.burn,'c.burn']]:[[d.bp,'c.bp']]);
  marks.forEach(([v,k],i)=>{ if(v<-50||v>200) return; c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(bx,Y(v)); c.lineTo(bx+44,Y(v)); c.stroke(); label(c,tx(k)+' '+fmt(v)+' °C',bx+130,Y(v)+(i?-12:12),THEME.ink,13); });
  const ty=Y(p.T); c.fillStyle=THEME.force; c.beginPath(); c.moveTo(bx+34,ty); c.lineTo(bx+48,ty-8); c.lineTo(bx+48,ty+8); c.fill(); c.fillRect(bx-4,ty-2,38,4);
  label(c,tx('c.scale'),800,36,THEME.ink,15); let ly=ty; marks.forEach(([v],i)=>{ const my=Y(v)+(i?-12:12); if(Math.abs(ly-my)<22) ly=my+(ly<=my?-24:24); }); label(c,fmt(p.T)+' °C',bx+92,clamp(ly,64,372),THEME.force,15);
  // cards
  const cards=[[tx('v.st'),tx('st.'+st)],[tx('v.K'),fmt(r.K)+' K'],[tx('v.r'),'× '+fmt(r.r)],st==='g'?[tx('v.x'),'× '+fmt(r.x)]:d.bp==null?[tx('v.mp'),fmt(d.mp)+' °C']:[tx('v.bp'),fmt(d.bp)+' °C']];
  cards.forEach(([a,b],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill();
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+110,430,205); c.fillStyle=THEME.ink; c.font='900 24px '+CF; c.fillText(b,x+110,478,205); });
},
problems(p,r,ex){ const d=r.d, S=tx('s.'+d.k);
  const cur={from:true,q:tx('q1',{S,T:fmt(p.T)}),
    steps:[d.bp==null?tx('s1b',{mp:fmt(d.mp),st:tx('st.'+r.st)}):tx('s1a',{mp:fmt(d.mp),bp:fmt(d.bp),st:tx('st.'+r.st)}),`T = ${fmt(p.T)} + 273 = ${fmt(r.K)} K`,`√(${fmt(r.K)} ÷ 273) = ${fmt(r.r)}`],
    ans:`${tx('st.'+r.st)} · ${fmt(r.K)} K · × ${fmt(r.r)}`};
  const pr=pick([[-73,527,2],[27,927,2],[-173,627,3],[0,819,2],[-248,127,4]]), Ka=pr[0]+273, Kb=pr[1]+273;
  const q2={q:tx('q2',{a:pr[0],b:pr[1]}),steps:[`${pr[0]} + 273 = ${Ka} K · ${pr[1]} + 273 = ${Kb} K`,`√(${Kb} ÷ ${Ka}) = √${Kb/Ka} = ${pr[2]}`],ans:tx('a2',{f:pr[2]})};
  const g=pick([['w',1,18,30.6],['e',0.79,46,28.9],['b',0.6,58,22.3]]), V=pick([1,5,10]), m=V*g[1], n=m/g[2], L=n*g[3];
  const q3={q:tx('q3',{V,S:tx('s.'+g[0]),rho:g[1],M:g[2],Vm:g[3]}),steps:[`m = ${V} × ${g[1]} = ${fmt(m)} g`,`n = ${fmt(m)} ÷ ${g[2]} = ${fmt(n,4)}`,`V = ${fmt(n,4)} × ${g[3]} = ${fmt(L)} L`],ans:tx('a3',{L:fmt(L),x:fmt(L*1000/V)})};
  const s4=pick(['💧 H₂O','🌸 C₂H₅OH','🔥 C₄H₁₀']), T4=pick([-150,-40,-5,25,90,150]), d4=D[s4], st4=stOf(d4,T4);
  const q4={q:tx('q4',{S:tx('s.'+d4.k),mp:d4.mp,bp:d4.bp,T:T4}),steps:[tx(T4<d4.mp?'s4s':T4<d4.bp?'s4l':'s4g',{T:T4,mp:d4.mp,bp:d4.bp})],ans:tx('st.'+st4)};
  q4.steps.push(tx('s4k',{K:T4+273}));
  const all=[['b',-1],['e',78],['w',100],['s',1465]], drop=pick([0,1,2,3]), set5=all.filter((_,i)=>i!==drop), sh=pick([[2,0,1],[1,2,0],[0,2,1],[2,1,0]]).map(i=>set5[i]);
  const q5={q:tx('q5',{a:tx('s.'+sh[0][0]),b:tx('s.'+sh[1][0]),c:tx('s.'+sh[2][0])}),steps:set5.map(g=>tx('f.'+g[0])),ans:set5.map(g=>tx('s.'+g[0])+' ('+fmt(g[1])+' °C)').join(' < ')};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const KW=x.KW; let best=null;
  SUB.forEach(s=>{ (KW['s'+D[s].k]||[]).forEach(w=>{ if(q.includes(w)&&(!best||w.length>best[1].length)) best=[s,w]; }); });
  if(best) setP('sub',best[0],tx('p.sub')+': '+tx('s.'+D[best[0]].k));
  nums.forEach(n=>{ const a=after(x,n);
    if(/^(k\b|kelvin)/.test(a)||(KW.kelv||[]).some(w=>a.startsWith(w))){ setP('T',n.v-ZK); n.kind='used'; }
    else if(/^(°\s*c|℃|celsius|°)/.test(a)||n.kind==='angle'||(KW.temp||[]).some(w=>a.startsWith(w))){ setP('T',n.v); n.kind='used'; } }); },
tests:[
  ["en","ice to water to steam: ice at -10 °C","ice",{"sub":"💧 H₂O","T":-10}],
  ["en","perfume spreading across a room at 25 °C","perfume",{"sub":"🌸 C₂H₅OH","T":25}],
  ["en","gas cylinder: LPG compressed into a liquid, 25 °C","cylinder",{"sub":"🔥 C₄H₁₀","T":25}],
  ["en","butter melting in a pan at 40 °C","butter",{"sub":"🧈","T":40}],
  ["es","perfume que se esparce por el aula a 25 °C","perfume",{"sub":"🌸 C₂H₅OH","T":25}],
  ["es","mantequilla derritiéndose a 40 °C","butter",{"sub":"🧈","T":40}],
  ["hi","बर्फ से पानी से भाप: -10 °C पर बर्फ","ice",{"sub":"💧 H₂O","T":-10}],
  ["hi","गैस सिलेंडर में एलपीजी द्रव बनकर भरी है, 25 °C","cylinder",{"sub":"🔥 C₄H₁₀","T":25}],
  ["te","25 °C వద్ద గదిలో వ్యాపించే సెంటు వాసన","perfume",{"sub":"🌸 C₂H₅OH","T":25}],
  ["te","పెనంపై వెన్న కరుగుతోంది 40 డిగ్రీ","butter",{"sub":"🧈","T":40}],
  ["ta","எரிவாயு உருளையில் எல்பிஜி திரவமாக, 25 °C","cylinder",{"sub":"🔥 C₄H₁₀","T":25}],
  ["ta","பனிக்கட்டியிலிருந்து நீர், நீரிலிருந்து நீராவி: -10 °C","ice",{"sub":"💧 H₂O","T":-10}],
  ["kn","ಬಾಣಲೆಯಲ್ಲಿ ಬೆಣ್ಣೆ ಕರಗುತ್ತಿದೆ 40 ಡಿಗ್ರಿ","butter",{"sub":"🧈","T":40}],
  ["kn","ಕೋಣೆಯಲ್ಲಿ ಹರಡುವ ಸುಗಂಧ 25 °C","perfume",{"sub":"🌸 C₂H₅OH","T":25}],
  ["en","salt crystal: a giant lattice of ions, not separate molecules, at 25 °C","salt",{"sub":"🧂 Na⁠Cl","T":25}],
  ["es","cristal de sal: una red gigante de iones a 25 °C","salt",{"sub":"🧂 Na⁠Cl","T":25}],
  ["hi","नमक का क्रिस्टल: आयनों का विशाल जालक, 25 °C","salt",{"sub":"🧂 Na⁠Cl","T":25}],
  ["te","ఉప్పు స్ఫటికం: అయాన్ల పెద్ద జాలకం, 25 °C","salt",{"sub":"🧂 Na⁠Cl","T":25}],
  ["ta","உப்புப் படிகம்: அயனிகளின் பெரிய படிகக்கூடு, 25 °C","salt",{"sub":"🧂 Na⁠Cl","T":25}],
  ["kn","ಉಪ್ಪಿನ ಹರಳು: ಅಯಾನುಗಳ ದೊಡ್ಡ ಜಾಲಕ, 25 °C","salt",{"sub":"🧂 Na⁠Cl","T":25}]
],
i18n:{
 en:{
  "sw.ex.ice":"A block of ice is warmed up step by step.","sw.ex.perfume":"Someone opens a bottle of perfume in a room.","sw.ex.cylinder":"Cooking gas (LPG) comes out of a cylinder.","sw.ex.butter":"A lump of butter sits in a warm pan.","sw.ex.salt":"Salt crystals sit on a table.","sw.look":"We look at {S} at {T} °C (degrees Celsius: how hot it is).","sw.part":"All matter is made of tiny <b>particles</b> that never stop moving. Heating makes them move faster.","sw.solid":"{T} °C is colder than its melting point ({mp} °C, where it turns to liquid), so it is a <b>solid</b>.","sw.gas":"{T} °C is at or above its boiling point ({bp} °C, where it turns to gas), so it is a <b>gas</b>.","sw.burn":"{T} °C is above about {burn} °C: butter starts to <b>burn</b> before it can ever boil.","sw.melted":"{T} °C is at or above its melting point ({mp} °C), so the butter has melted into a <b>liquid</b>.","sw.liquid":"{T} °C is between its melting point ({mp} °C) and its boiling point ({bp} °C), so it is a <b>liquid</b>.","sw.pSalt":"Its particles are locked together in one giant grid, so salt keeps its shape and only melts at 801 °C.","sw.pSolid":"Its particles are packed tight and only shake in place, so a solid keeps its own shape.","sw.pGas":"Its particles are far apart and fly about at about {v} m/s (metres every second), so a gas spreads out to fill the room.","sw.pLiquid":"Its particles are still close, but they slide past each other, so a liquid flows and takes the shape of its container.","sw.cold":"It is colder than 0 °C, so the particles move a bit slower: {r} times their speed at 0 °C.","sw.warm":"It is warmer than 0 °C, so the particles move faster: {r} times their speed at 0 °C.","sw.zero":"This is our starting point: 0 °C.","sw.try":"Try it: slide the temperature and watch the particles in the close-up circle.",
  "name":"States of Matter & Particle Theory",
  "fsub":"solid: particles vibrate in place · liquid: close but sliding · gas: far apart and fast",
  "idea":"All matter is made of tiny particles that are always moving. Heating makes them move faster: a solid melts when they break free of their places, and a liquid boils when they escape completely as a gas.",
  "p.sub":"substance","p.T":"temperature",
  "ex.ice":"🧊 Ice to water to steam","ex.perfume":"🌸 Perfume spreading in a room","ex.cylinder":"🛢️ LPG gas cylinder","ex.butter":"🧈 Butter melting in a pan",
  "s.w":"water","s.e":"ethanol (in perfume)","s.b":"butane (LPG)","s.bt":"butter",
  "st.s":"solid","st.l":"liquid","st.g":"gas","st.x":"liquid, starting to burn",
  "v.st":"state now","v.K":"temperature in kelvin","v.mp":"melts at","v.bp":"boils at","v.r":"particle speed vs 0 °C","v.v":"particle speed (as a gas)","v.x":"gas volume ÷ liquid volume",
  "t1":"{S} at {T} °C ({K} K) is a {st}: it melts at {mp} °C and boils at {bp} °C. Its particles move {r} times as fast as at 0 °C.",
  "t1b":"Butter at {T} °C is {st}. It melts at about {mp} °C, and above about 150 °C it burns before it can boil. Its particles move {r} times as fast as at 0 °C.",
  "t2s":"In a solid the particles are packed tightly and only vibrate about fixed places, so it keeps its own shape.",
  "t2l":"In a liquid the particles are still close but slide past each other, so it flows and takes the shape of its container.",
  "t2g":"In a gas the particles are far apart and fly about at about {v} m/s, so a gas spreads out and is easy to squeeze: it fills about {x} times the space of the liquid.",
  "t3":"Ask: if gas particles move at hundreds of metres per second, why does a smell take seconds to cross a room? (They keep bumping into air particles and change direction billions of times a second.)",
  "t4.ice":"Ice, water and steam are the same H₂O particles. Only their spacing and speed change: steam takes about 1700 times the space of the water it came from.",
  "t4.perfume":"Perfume is mostly ethanol. It evaporates fast and its particles diffuse through the air, so people across the room smell it a little later.",
  "t4.cylinder":"Butane boils at about −1 °C, so it is a gas in the room. In the cylinder high pressure squeezes it into a liquid that takes about 250 times less space. Only trained people refill cylinders.",
  "t4.butter":"Butter is a mixture of fats, so it softens over a range and melts at about 32–35 °C: warm in the hand, solid in the fridge.",
  "c.smell":"the smell spreads out","c.liq":"liquid under pressure","c.close":"the particles up close","c.ms":"vibrate in place","c.ml":"close, sliding","c.mg":"far apart, fast","c.mx":"close, sliding",
  "c.scale":"temperature","c.mp":"melts","c.bp":"boils","c.burn":"burns","c.nobp":"burns before boiling",
  "q1":"On the board: {S} at {T} °C. Is it a solid, a liquid or a gas? Write the temperature in kelvin. How many times faster do its particles move than at 0 °C?",
  "s1a":"Melts at {mp} °C, boils at {bp} °C → {st}","s1b":"Melts at {mp} °C → {st}",
  "q2":"A gas is heated from {a} °C to {b} °C. The average speed of its particles is proportional to √T (in kelvin). By what factor does the speed change?",
  "a2":"{f} times faster",
  "q3":"{V} mL of liquid {S} (density {rho} g/mL, M = {M} g/mol) boils. At its boiling point 1 mol of gas fills {Vm} L. What volume of gas forms?",
  "a3":"{L} L of gas: about {x} times the liquid",
  "q4":"{S} melts at {mp} °C and boils at {bp} °C. What is its state at {T} °C?",
  "s4s":"{T} °C is below {mp} °C","s4l":"{T} °C is between {mp} °C and {bp} °C","s4g":"{T} °C is above {bp} °C","s4k":"In kelvin: {K} K",
  "ex.salt":"🧂 Salt crystals: a giant lattice","s.s":"salt (Na⁠Cl)","t2x":"Salt has no separate molecules. Each Na⁺ ion is held by 6 Cl⁻ ions and each Cl⁻ by 6 Na⁺, all through the crystal: one giant lattice (an extended structure), like metals and diamond. Water, ethanol and butane are made of separate small molecules.","t4.salt":"A grain of salt is one piece of lattice with about 10¹⁸ ions. To melt it you must break strong attractions between ions everywhere, so salt melts only at 801 °C, while ice melts at 0 °C.","t5":"Compare boiling points: butane molecules attract each other weakly (−1 °C), ethanol molecules form hydrogen bonds (78 °C), water forms even more hydrogen bonds (100 °C), and salt is held by ionic bonds through the whole lattice (1465 °C). Stronger forces between particles → higher melting and boiling points.","c.giant":"one giant lattice","c.lat":"ions locked in a lattice","q5":"Put these in order of boiling point, lowest first, and explain using the forces between their particles: {a}, {b}, {c}.","f.b":"butane: only weak attractions between molecules","f.e":"ethanol: hydrogen bonds (one O–H per molecule)","f.w":"water: more hydrogen bonds (two O–H per molecule)","f.s":"salt: ionic bonds through a giant lattice"
 },
 es:{
  "sw.ex.ice":"Un bloque de hielo se calienta poco a poco.","sw.ex.perfume":"Alguien abre un frasco de perfume en una habitación.","sw.ex.cylinder":"El gas de cocina (GLP) sale de un cilindro.","sw.ex.butter":"Un trozo de mantequilla está en una sartén tibia.","sw.ex.salt":"Hay cristales de sal sobre una mesa.","sw.look":"Observamos {S} a {T} °C (grados Celsius: qué tan caliente está).","sw.part":"Toda la materia está hecha de <b>partículas</b> diminutas que nunca dejan de moverse. Al calentarlas se mueven más rápido.","sw.solid":"{T} °C es más frío que su punto de fusión ({mp} °C, donde se vuelve líquido), así que es un <b>sólido</b>.","sw.gas":"{T} °C está en su punto de ebullición o por encima ({bp} °C, donde se vuelve gas), así que es un <b>gas</b>.","sw.burn":"{T} °C está por encima de unos {burn} °C: la mantequilla empieza a <b>quemarse</b> antes de poder hervir.","sw.melted":"{T} °C está en su punto de fusión o por encima ({mp} °C), así que la mantequilla se ha derretido y es un <b>líquido</b>.","sw.liquid":"{T} °C está entre su punto de fusión ({mp} °C) y su punto de ebullición ({bp} °C), así que es un <b>líquido</b>.","sw.pSalt":"Sus partículas están unidas en una enorme red, así que la sal mantiene su forma y solo se funde a 801 °C.","sw.pSolid":"Sus partículas están muy juntas y solo vibran en su sitio, así que un sólido mantiene su forma.","sw.pGas":"Sus partículas están muy separadas y vuelan a unos {v} m/s (metros cada segundo), así que un gas se esparce y llena la habitación.","sw.pLiquid":"Sus partículas siguen juntas, pero se deslizan unas sobre otras, así que un líquido fluye y toma la forma de su recipiente.","sw.cold":"Está más frío que 0 °C, así que las partículas se mueven un poco más lento: {r} veces su rapidez a 0 °C.","sw.warm":"Está más caliente que 0 °C, así que las partículas se mueven más rápido: {r} veces su rapidez a 0 °C.","sw.zero":"Este es nuestro punto de partida: 0 °C.","sw.try":"Pruébalo: desliza la temperatura y mira las partículas en el círculo ampliado.",
  "name":"Estados de la materia y teoría de partículas",
  "fsub":"sólido: las partículas vibran en su sitio · líquido: juntas pero se deslizan · gas: separadas y rápidas",
  "idea":"Toda la materia está hecha de partículas diminutas que siempre se mueven. Al calentar se mueven más rápido: un sólido se funde cuando se sueltan de sus lugares, y un líquido hierve cuando escapan del todo como gas.",
  "p.sub":"sustancia","p.T":"temperatura",
  "ex.ice":"🧊 Hielo, agua y vapor","ex.perfume":"🌸 Perfume que se esparce","ex.cylinder":"🛢️ Bombona de gas LP","ex.butter":"🧈 Mantequilla derritiéndose",
  "s.w":"agua","s.e":"etanol (del perfume)","s.b":"butano (gas LP)","s.bt":"mantequilla",
  "st.s":"sólido","st.l":"líquido","st.g":"gaseoso","st.x":"líquido, empieza a quemarse",
  "v.st":"estado ahora","v.K":"temperatura en kelvin","v.mp":"se funde a","v.bp":"hierve a","v.r":"rapidez de partículas vs 0 °C","v.v":"rapidez de partículas (como gas)","v.x":"volumen de gas ÷ volumen líquido",
  "t1":"El {S} a {T} °C ({K} K) está en estado {st}: se funde a {mp} °C y hierve a {bp} °C. Sus partículas se mueven {r} veces más rápido que a 0 °C.",
  "t1b":"La mantequilla a {T} °C está en estado {st}. Se funde a unos {mp} °C, y por encima de unos 150 °C se quema antes de hervir. Sus partículas se mueven {r} veces más rápido que a 0 °C.",
  "t2s":"En un sólido las partículas están muy juntas y solo vibran en su sitio: conserva su forma.",
  "t2l":"En un líquido las partículas siguen juntas pero se deslizan unas sobre otras: fluye y toma la forma del recipiente.",
  "t2g":"En un gas las partículas están separadas y vuelan a unos {v} m/s: el gas se esparce y se comprime fácil; ocupa unas {x} veces el espacio del líquido.",
  "t3":"Pregunta: si las partículas de un gas van a cientos de metros por segundo, ¿por qué un olor tarda segundos en cruzar el aula? (Chocan con las partículas del aire y cambian de dirección miles de millones de veces por segundo.)",
  "t4.ice":"El hielo, el agua y el vapor son las mismas partículas de H₂O. Solo cambian su separación y su rapidez: el vapor ocupa unas 1700 veces el espacio del agua de la que salió.",
  "t4.perfume":"El perfume es sobre todo etanol. Se evapora rápido y sus partículas se difunden por el aire: quien está al otro lado del aula lo huele un poco después.",
  "t4.cylinder":"El butano hierve a unos −1 °C, así que en la habitación es gas. En la bombona la alta presión lo comprime en un líquido que ocupa unas 250 veces menos. Solo personal capacitado rellena las bombonas.",
  "t4.butter":"La mantequilla es una mezcla de grasas: se ablanda poco a poco y se funde a unos 32–35 °C: blanda en la mano, sólida en la nevera.",
  "c.smell":"el olor se esparce","c.liq":"líquido a presión","c.close":"las partículas de cerca","c.ms":"vibran en su sitio","c.ml":"juntas, se deslizan","c.mg":"separadas, rápidas","c.mx":"juntas, se deslizan",
  "c.scale":"temperatura","c.mp":"se funde","c.bp":"hierve","c.burn":"se quema","c.nobp":"se quema antes de hervir",
  "q1":"En la pizarra: {S} a {T} °C. ¿Es sólido, líquido o gas? Escribe la temperatura en kelvin. ¿Cuántas veces más rápido se mueven sus partículas que a 0 °C?",
  "s1a":"Se funde a {mp} °C, hierve a {bp} °C → {st}","s1b":"Se funde a {mp} °C → {st}",
  "q2":"Un gas se calienta de {a} °C a {b} °C. La rapidez media de sus partículas es proporcional a √T (en kelvin). ¿Por qué factor cambia la rapidez?",
  "a2":"{f} veces más rápido",
  "q3":"Hierven {V} mL de {S} líquido (densidad {rho} g/mL, M = {M} g/mol). En su punto de ebullición 1 mol de gas ocupa {Vm} L. ¿Qué volumen de gas se forma?",
  "a3":"{L} L de gas: unas {x} veces el líquido",
  "q4":"El {S} se funde a {mp} °C y hierve a {bp} °C. ¿En qué estado está a {T} °C?",
  "s4s":"{T} °C está por debajo de {mp} °C","s4l":"{T} °C está entre {mp} °C y {bp} °C","s4g":"{T} °C está por encima de {bp} °C","s4k":"En kelvin: {K} K",
  "ex.salt":"🧂 Cristales de sal: una red gigante","s.s":"sal (Na⁠Cl)","t2x":"La sal no tiene moléculas separadas. Cada ion Na⁺ está rodeado por 6 iones Cl⁻ y cada Cl⁻ por 6 Na⁺, en todo el cristal: una red gigante (estructura extendida), como los metales y el diamante. El agua, el etanol y el butano están hechos de moléculas pequeñas separadas.","t4.salt":"Un grano de sal es un solo trozo de red con unos 10¹⁸ iones. Para fundirlo hay que romper atracciones fuertes entre iones en todas partes: la sal se funde a 801 °C y el hielo a 0 °C.","t5":"Compara los puntos de ebullición: las moléculas de butano se atraen débilmente (−1 °C), las de etanol forman puentes de hidrógeno (78 °C), el agua forma aún más puentes de hidrógeno (100 °C) y la sal se mantiene unida por enlaces iónicos en toda la red (1465 °C). Fuerzas más fuertes entre partículas → puntos de fusión y ebullición más altos.","c.giant":"una red gigante","c.lat":"iones fijos en una red","q5":"Ordena por punto de ebullición, del más bajo al más alto, y explícalo con las fuerzas entre sus partículas: {a}, {b}, {c}.","f.b":"butano: solo atracciones débiles entre moléculas","f.e":"etanol: puentes de hidrógeno (un O–H por molécula)","f.w":"agua: más puentes de hidrógeno (dos O–H por molécula)","f.s":"sal: enlaces iónicos en una red gigante"
 },
 hi:{
  "sw.ex.ice":"बर्फ़ के एक टुकड़े को धीरे-धीरे गरम किया जाता है।","sw.ex.perfume":"कोई कमरे में इत्र की शीशी खोलता है।","sw.ex.cylinder":"रसोई गैस (एलपीजी) सिलेंडर से बाहर आती है।","sw.ex.butter":"मक्खन का एक टुकड़ा गरम कड़ाही में रखा है।","sw.ex.salt":"मेज़ पर नमक के क्रिस्टल रखे हैं।","sw.look":"हम {T} °C (डिग्री सेल्सियस: कितना गरम है) पर {S} को देखते हैं।","sw.part":"सारा पदार्थ छोटे-छोटे <b>कणों</b> से बना है जो कभी रुकते नहीं। गरम करने से वे और तेज़ चलते हैं।","sw.solid":"{T} °C उसके गलनांक ({mp} °C, जहाँ वह द्रव बनता है) से ठंडा है, इसलिए वह <b>ठोस</b> है।","sw.gas":"{T} °C उसके क्वथनांक ({bp} °C, जहाँ वह गैस बनता है) के बराबर या ऊपर है, इसलिए वह <b>गैस</b> है।","sw.burn":"{T} °C लगभग {burn} °C से ऊपर है: मक्खन उबलने से पहले ही <b>जलने</b> लगता है।","sw.melted":"{T} °C उसके गलनांक ({mp} °C) के बराबर या ऊपर है, इसलिए मक्खन पिघलकर <b>द्रव</b> बन गया है।","sw.liquid":"{T} °C उसके गलनांक ({mp} °C) और क्वथनांक ({bp} °C) के बीच है, इसलिए वह <b>द्रव</b> है।","sw.pSalt":"उसके कण एक विशाल जाली में कसकर जुड़े हैं, इसलिए नमक अपना आकार बनाए रखता है और सिर्फ़ 801 °C पर पिघलता है।","sw.pSolid":"उसके कण कसकर भरे हैं और बस अपनी जगह पर काँपते हैं, इसलिए ठोस अपना आकार बनाए रखता है।","sw.pGas":"उसके कण एक-दूसरे से दूर हैं और लगभग {v} m/s (हर सेकंड कितने मीटर) से उड़ते हैं, इसलिए गैस फैलकर पूरा कमरा भर देती है।","sw.pLiquid":"उसके कण अब भी पास हैं, पर एक-दूसरे पर फिसलते हैं, इसलिए द्रव बहता है और बर्तन का आकार ले लेता है।","sw.cold":"यह 0 °C से ठंडा है, इसलिए कण थोड़ा धीमे चलते हैं: 0 °C की अपनी चाल के {r} गुना।","sw.warm":"यह 0 °C से गरम है, इसलिए कण तेज़ चलते हैं: 0 °C की अपनी चाल के {r} गुना।","sw.zero":"यह हमारा शुरुआती बिंदु है: 0 °C।","sw.try":"करके देखिए: ताप खिसकाइए और बड़े किए गए गोले में कणों को देखिए।",
  "name":"पदार्थ की अवस्थाएँ और कण सिद्धांत",
  "fsub":"ठोस: कण अपनी जगह कंपन करते हैं · द्रव: पास-पास पर फिसलते हैं · गैस: दूर-दूर और तेज़",
  "idea":"सारा द्रव्य छोटे-छोटे कणों से बना है जो हमेशा गति करते रहते हैं। गरम करने पर वे तेज़ चलते हैं: ठोस तब पिघलता है जब कण अपनी जगह छोड़ देते हैं, और द्रव तब उबलता है जब कण पूरी तरह गैस बनकर निकल जाते हैं।",
  "p.sub":"पदार्थ","p.T":"ताप",
  "ex.ice":"🧊 बर्फ से पानी से भाप","ex.perfume":"🌸 कमरे में फैलता इत्र","ex.cylinder":"🛢️ एलपीजी गैस सिलेंडर","ex.butter":"🧈 तवे पर पिघलता मक्खन",
  "s.w":"जल","s.e":"एथेनॉल (इत्र में)","s.b":"ब्यूटेन (एलपीजी)","s.bt":"मक्खन",
  "st.s":"ठोस","st.l":"द्रव","st.g":"गैस","st.x":"द्रव, जलना शुरू",
  "v.st":"अभी की अवस्था","v.K":"केल्विन में ताप","v.mp":"पिघलता है","v.bp":"उबलता है","v.r":"0 °C की तुलना में कण-चाल","v.v":"कण-चाल (गैस में)","v.x":"गैस आयतन ÷ द्रव आयतन",
  "t1":"{T} °C ({K} K) पर {S} {st} है: यह {mp} °C पर पिघलता और {bp} °C पर उबलता है। इसके कण 0 °C की तुलना में {r} गुना तेज़ चलते हैं।",
  "t1b":"{T} °C पर मक्खन {st} है। यह लगभग {mp} °C पर पिघलता है, और लगभग 150 °C से ऊपर उबलने से पहले जलने लगता है। इसके कण 0 °C की तुलना में {r} गुना तेज़ चलते हैं।",
  "t2s":"ठोस में कण कसकर भरे रहते हैं और केवल अपनी जगह पर कंपन करते हैं, इसलिए उसका अपना आकार बना रहता है।",
  "t2l":"द्रव में कण पास-पास रहते हैं पर एक-दूसरे पर फिसलते हैं, इसलिए वह बहता है और पात्र का आकार ले लेता है।",
  "t2g":"गैस में कण दूर-दूर होते हैं और लगभग {v} m/s से उड़ते हैं, इसलिए गैस फैलती है और आसानी से दबती है: यह द्रव से लगभग {x} गुना जगह घेरती है।",
  "t3":"पूछिए: यदि गैस के कण सैकड़ों मीटर प्रति सेकंड चलते हैं, तो गंध को कमरा पार करने में कुछ सेकंड क्यों लगते हैं? (वे वायु के कणों से बार-बार टकराते हैं और हर सेकंड अरबों बार दिशा बदलते हैं।)",
  "t4.ice":"बर्फ, पानी और भाप एक ही H₂O कण हैं। केवल उनकी दूरी और चाल बदलती है: भाप उस पानी से लगभग 1700 गुना जगह घेरती है जिससे वह बनी।",
  "t4.perfume":"इत्र में अधिकतर एथेनॉल होता है। यह तेज़ी से वाष्पित होता है और इसके कण वायु में फैलते हैं, इसलिए कमरे के दूसरी ओर बैठे लोग इसे थोड़ी देर बाद सूँघते हैं।",
  "t4.cylinder":"ब्यूटेन लगभग −1 °C पर उबलता है, इसलिए कमरे में यह गैस है। सिलेंडर में उच्च दाब इसे द्रव बना देता है जो लगभग 250 गुना कम जगह लेता है। सिलेंडर केवल प्रशिक्षित लोग भरते हैं।",
  "t4.butter":"मक्खन वसाओं का मिश्रण है, इसलिए यह धीरे-धीरे नरम होकर लगभग 32–35 °C पर पिघलता है: हाथ में नरम, फ्रिज में ठोस।",
  "c.smell":"गंध फैलती है","c.liq":"दाब में द्रव","c.close":"कणों को पास से देखें","c.ms":"जगह पर कंपन","c.ml":"पास-पास, फिसलते","c.mg":"दूर-दूर, तेज़","c.mx":"पास-पास, फिसलते",
  "c.scale":"ताप","c.mp":"पिघलता","c.bp":"उबलता","c.burn":"जलता","c.nobp":"उबलने से पहले जलता",
  "q1":"बोर्ड पर: {T} °C पर {S}। यह ठोस, द्रव या गैस है? ताप केल्विन में लिखिए। इसके कण 0 °C की तुलना में कितने गुना तेज़ चलते हैं?",
  "s1a":"{mp} °C पर पिघलता, {bp} °C पर उबलता → {st}","s1b":"{mp} °C पर पिघलता → {st}",
  "q2":"एक गैस को {a} °C से {b} °C तक गरम किया गया। कणों की औसत चाल √T (केल्विन में) के समानुपाती है। चाल कितने गुना बदलती है?",
  "a2":"{f} गुना तेज़",
  "q3":"द्रव {S} के {V} mL (घनत्व {rho} g/mL, M = {M} g/मोल) उबलते हैं। क्वथनांक पर 1 मोल गैस {Vm} L घेरती है। कितनी गैस बनती है?",
  "a3":"{L} L गैस: द्रव से लगभग {x} गुना",
  "q4":"{S} {mp} °C पर पिघलता और {bp} °C पर उबलता है। {T} °C पर इसकी अवस्था क्या है?",
  "s4s":"{T} °C, {mp} °C से कम है","s4l":"{T} °C, {mp} °C और {bp} °C के बीच है","s4g":"{T} °C, {bp} °C से अधिक है","s4k":"केल्विन में: {K} K",
  "ex.salt":"🧂 नमक के क्रिस्टल: विशाल जालक","s.s":"नमक (Na⁠Cl)","t2x":"नमक में अलग-अलग अणु नहीं होते। हर Na⁺ आयन को 6 Cl⁻ आयन और हर Cl⁻ को 6 Na⁺ आयन पूरे क्रिस्टल में घेरे रहते हैं: एक विशाल जालक (विस्तृत संरचना), जैसे धातुएँ और हीरा। जल, एथेनॉल और ब्यूटेन अलग-अलग छोटे अणुओं से बने हैं।","t4.salt":"नमक का एक दाना लगभग 10¹⁸ आयनों वाला जालक का एक ही टुकड़ा है। इसे पिघलाने के लिए हर जगह आयनों के बीच प्रबल आकर्षण तोड़ना पड़ता है, इसलिए नमक 801 °C पर पिघलता है जबकि बर्फ 0 °C पर।","t5":"क्वथनांकों की तुलना कीजिए: ब्यूटेन के अणु एक-दूसरे को कमज़ोर खींचते हैं (−1 °C), एथेनॉल के अणु हाइड्रोजन आबंध बनाते हैं (78 °C), जल और अधिक हाइड्रोजन आबंध बनाता है (100 °C), और नमक पूरे जालक में आयनिक आबंधों से बँधा है (1465 °C)। कणों के बीच प्रबल बल → ऊँचे गलनांक और क्वथनांक।","c.giant":"एक विशाल जालक","c.lat":"जालक में बँधे आयन","q5":"इन्हें क्वथनांक के क्रम में (सबसे कम पहले) लिखिए और कणों के बीच के बलों से समझाइए: {a}, {b}, {c}।","f.b":"ब्यूटेन: अणुओं के बीच केवल कमज़ोर आकर्षण","f.e":"एथेनॉल: हाइड्रोजन आबंध (प्रति अणु एक O–H)","f.w":"जल: अधिक हाइड्रोजन आबंध (प्रति अणु दो O–H)","f.s":"नमक: विशाल जालक में आयनिक आबंध"
 },
 te:{
  "sw.ex.ice":"ఒక మంచు ముక్కను కొద్దికొద్దిగా వేడి చేస్తారు.","sw.ex.perfume":"ఒకరు గదిలో సెంటు సీసా తెరుస్తారు.","sw.ex.cylinder":"వంట గ్యాస్ (ఎల్పీజీ) సిలిండర్ నుంచి బయటకు వస్తుంది.","sw.ex.butter":"ఒక వెన్న ముద్ద వేడి బాణలిలో ఉంది.","sw.ex.salt":"బల్లపై ఉప్పు స్ఫటికాలు ఉన్నాయి.","sw.look":"{T} °C (డిగ్రీల సెల్సియస్: ఎంత వేడి) వద్ద {S} ఎలా ఉందో చూస్తాం.","sw.part":"పదార్థమంతా ఎప్పుడూ కదులుతూ ఉండే చిన్న చిన్న <b>కణాలతో</b> తయారైంది. వేడి చేస్తే అవి ఇంకా వేగంగా కదులుతాయి.","sw.solid":"{T} °C దాని ద్రవీభవన స్థానం ({mp} °C, ద్రవంగా మారే చోటు) కంటే చల్లగా ఉంది, కాబట్టి అది <b>ఘనం</b>.","sw.gas":"{T} °C దాని బాష్పీభవన స్థానం ({bp} °C, వాయువుగా మారే చోటు) వద్ద లేదా పైన ఉంది, కాబట్టి అది <b>వాయువు</b>.","sw.burn":"{T} °C సుమారు {burn} °C కంటే ఎక్కువ: వెన్న మరిగే లోపే <b>మాడిపోవడం</b> మొదలవుతుంది.","sw.melted":"{T} °C దాని ద్రవీభవన స్థానం ({mp} °C) వద్ద లేదా పైన ఉంది, కాబట్టి వెన్న కరిగి <b>ద్రవం</b> అయింది.","sw.liquid":"{T} °C దాని ద్రవీభవన స్థానం ({mp} °C), బాష్పీభవన స్థానం ({bp} °C) మధ్య ఉంది, కాబట్టి అది <b>ద్రవం</b>.","sw.pSalt":"దాని కణాలు ఒక పెద్ద జాలకంలో బిగుసుకుని ఉన్నాయి, కాబట్టి ఉప్పు తన ఆకారాన్ని ఉంచుకుంటుంది, 801 °C వద్దే కరుగుతుంది.","sw.pSolid":"దాని కణాలు దగ్గరగా కూరి ఉండి తమ చోటులోనే కంపిస్తాయి, కాబట్టి ఘనం తన ఆకారాన్ని ఉంచుకుంటుంది.","sw.pGas":"దాని కణాలు దూరదూరంగా ఉండి సుమారు {v} m/s (ప్రతి సెకనుకు మీటర్లు) వేగంతో ఎగురుతాయి, కాబట్టి వాయువు గదంతా వ్యాపిస్తుంది.","sw.pLiquid":"దాని కణాలు ఇంకా దగ్గరగానే ఉన్నాయి, కానీ ఒకదానిపై ఒకటి జారుతాయి, కాబట్టి ద్రవం ప్రవహించి పాత్ర ఆకారం తీసుకుంటుంది.","sw.cold":"ఇది 0 °C కంటే చల్లగా ఉంది, కాబట్టి కణాలు కొంచెం నెమ్మదిగా కదులుతాయి: 0 °C వద్ద వేగానికి {r} రెట్లు.","sw.warm":"ఇది 0 °C కంటే వేడిగా ఉంది, కాబట్టి కణాలు వేగంగా కదులుతాయి: 0 °C వద్ద వేగానికి {r} రెట్లు.","sw.zero":"ఇది మన మొదలు బిందువు: 0 °C.","sw.try":"ప్రయత్నించండి: ఉష్ణోగ్రతను జరిపి పెద్దగా చూపిన వృత్తంలో కణాలను చూడండి.",
  "name":"పదార్థ స్థితులు, కణ సిద్ధాంతం",
  "fsub":"ఘనం: కణాలు స్థానంలోనే కంపిస్తాయి · ద్రవం: దగ్గరగా ఉండి జారుతాయి · వాయువు: దూరంగా, వేగంగా",
  "idea":"పదార్థమంతా ఎప్పుడూ కదులుతూ ఉండే సూక్ష్మ కణాలతో ఏర్పడింది. వేడి చేస్తే అవి వేగంగా కదులుతాయి: కణాలు తమ స్థానాల నుండి విడిపోయినప్పుడు ఘనం కరుగుతుంది, పూర్తిగా వాయువుగా తప్పించుకున్నప్పుడు ద్రవం మరుగుతుంది.",
  "p.sub":"పదార్థం","p.T":"ఉష్ణోగ్రత",
  "ex.ice":"🧊 మంచు నుండి నీరు, ఆవిరి","ex.perfume":"🌸 గదిలో వ్యాపించే సెంటు","ex.cylinder":"🛢️ ఎల్పీజీ గ్యాస్ సిలిండర్","ex.butter":"🧈 పెనంపై కరిగే వెన్న",
  "s.w":"నీరు","s.e":"ఇథనాల్ (సెంటులో)","s.b":"బ్యూటేన్ (ఎల్పీజీ)","s.bt":"వెన్న",
  "st.s":"ఘనం","st.l":"ద్రవం","st.g":"వాయువు","st.x":"ద్రవం, మండటం మొదలు",
  "v.st":"ఇప్పటి స్థితి","v.K":"కెల్విన్‌లో ఉష్ణోగ్రత","v.mp":"కరిగేది","v.bp":"మరిగేది","v.r":"0 °C తో పోలిస్తే కణ వేగం","v.v":"కణ వేగం (వాయువుగా)","v.x":"వాయు ఘనపరిమాణం ÷ ద్రవ ఘనపరిమాణం",
  "t1":"{T} °C ({K} K) వద్ద {S} {st}: ఇది {mp} °C వద్ద కరుగుతుంది, {bp} °C వద్ద మరుగుతుంది. దాని కణాలు 0 °C కంటే {r} రెట్లు వేగంగా కదులుతాయి.",
  "t1b":"{T} °C వద్ద వెన్న {st}. ఇది సుమారు {mp} °C వద్ద కరుగుతుంది, సుమారు 150 °C పైన మరగకముందే మాడిపోతుంది. దాని కణాలు 0 °C కంటే {r} రెట్లు వేగంగా కదులుతాయి.",
  "t2s":"ఘనంలో కణాలు దగ్గరగా అమరి స్థిర స్థానాల చుట్టూ కంపిస్తాయి మాత్రమే, అందుకే దానికి సొంత ఆకారం ఉంటుంది.",
  "t2l":"ద్రవంలో కణాలు దగ్గరగానే ఉన్నా ఒకదానిపై ఒకటి జారుతాయి, అందుకే అది ప్రవహిస్తుంది, పాత్ర ఆకారం తీసుకుంటుంది.",
  "t2g":"వాయువులో కణాలు దూరంగా ఉండి సుమారు {v} m/s వేగంతో ఎగురుతాయి: వాయువు వ్యాపిస్తుంది, సులభంగా అణగుతుంది; ద్రవం కంటే సుమారు {x} రెట్లు స్థలం ఆక్రమిస్తుంది.",
  "t3":"అడగండి: వాయు కణాలు సెకనుకు వందల మీటర్లు కదిలితే, వాసన గది దాటడానికి కొన్ని సెకన్లు ఎందుకు పడుతుంది? (అవి గాలి కణాలను పదే పదే ఢీకొని, సెకనుకు కోట్లాది సార్లు దిశ మార్చుకుంటాయి.)",
  "t4.ice":"మంచు, నీరు, ఆవిరి ఒకే H₂O కణాలు. వాటి మధ్య దూరం, వేగం మాత్రమే మారతాయి: ఆవిరి అది వచ్చిన నీటి కంటే సుమారు 1700 రెట్లు స్థలం ఆక్రమిస్తుంది.",
  "t4.perfume":"సెంటులో ఎక్కువగా ఇథనాల్ ఉంటుంది. ఇది త్వరగా ఆవిరై, దాని కణాలు గాలిలో వ్యాపిస్తాయి: గది అవతల ఉన్నవారికి కొంచెం తర్వాత వాసన వస్తుంది.",
  "t4.cylinder":"బ్యూటేన్ సుమారు −1 °C వద్ద మరుగుతుంది, కాబట్టి గదిలో అది వాయువు. సిలిండర్‌లో అధిక పీడనం దాన్ని సుమారు 250 రెట్లు తక్కువ స్థలం తీసుకునే ద్రవంగా అణచివేస్తుంది. సిలిండర్లను శిక్షణ పొందినవారే నింపుతారు.",
  "t4.butter":"వెన్న కొవ్వుల మిశ్రమం, అందుకే అది నెమ్మదిగా మెత్తబడి సుమారు 32–35 °C వద్ద కరుగుతుంది: చేతిలో మెత్తగా, ఫ్రిజ్‌లో గట్టిగా.",
  "c.smell":"వాసన వ్యాపిస్తుంది","c.liq":"పీడనంలో ద్రవం","c.close":"కణాలను దగ్గరగా చూస్తే","c.ms":"స్థానంలో కంపనం","c.ml":"దగ్గరగా, జారుతూ","c.mg":"దూరంగా, వేగంగా","c.mx":"దగ్గరగా, జారుతూ",
  "c.scale":"ఉష్ణోగ్రత","c.mp":"కరుగుతుంది","c.bp":"మరుగుతుంది","c.burn":"మాడుతుంది","c.nobp":"మరగకముందే మాడుతుంది",
  "q1":"బోర్డుపై: {T} °C వద్ద {S}. ఇది ఘనమా, ద్రవమా, వాయువా? ఉష్ణోగ్రతను కెల్విన్‌లో రాయండి. దాని కణాలు 0 °C కంటే ఎన్ని రెట్లు వేగంగా కదులుతాయి?",
  "s1a":"{mp} °C వద్ద కరుగుతుంది, {bp} °C వద్ద మరుగుతుంది → {st}","s1b":"{mp} °C వద్ద కరుగుతుంది → {st}",
  "q2":"ఒక వాయువును {a} °C నుండి {b} °C కు వేడి చేశారు. కణాల సగటు వేగం √T (కెల్విన్‌లో) కి అనులోమానుపాతం. వేగం ఎన్ని రెట్లు మారుతుంది?",
  "a2":"{f} రెట్లు వేగంగా",
  "q3":"ద్రవ {S} {V} mL (సాంద్రత {rho} g/mL, M = {M} g/మోల్) మరుగుతుంది. మరిగే స్థానం వద్ద 1 మోల్ వాయువు {Vm} L ఆక్రమిస్తుంది. ఎంత వాయువు ఏర్పడుతుంది?",
  "a3":"{L} L వాయువు: ద్రవం కంటే సుమారు {x} రెట్లు",
  "q4":"{S} {mp} °C వద్ద కరుగుతుంది, {bp} °C వద్ద మరుగుతుంది. {T} °C వద్ద దాని స్థితి ఏమిటి?",
  "s4s":"{T} °C, {mp} °C కంటే తక్కువ","s4l":"{T} °C, {mp} °C, {bp} °C మధ్య ఉంది","s4g":"{T} °C, {bp} °C కంటే ఎక్కువ","s4k":"కెల్విన్‌లో: {K} K",
  "ex.salt":"🧂 ఉప్పు స్ఫటికాలు: పెద్ద జాలకం","s.s":"ఉప్పు (Na⁠Cl)","t2x":"ఉప్పులో వేర్వేరు అణువులు ఉండవు. ప్రతి Na⁺ అయాన్ చుట్టూ 6 Cl⁻ అయాన్లు, ప్రతి Cl⁻ చుట్టూ 6 Na⁺ అయాన్లు స్ఫటికమంతటా ఉంటాయి: ఒకే పెద్ద జాలకం (విస్తృత నిర్మాణం), లోహాలు, వజ్రం లాగా. నీరు, ఇథనాల్, బ్యూటేన్ వేర్వేరు చిన్న అణువులతో ఏర్పడతాయి.","t4.salt":"ఉప్పు రేణువు సుమారు 10¹⁸ అయాన్లు ఉన్న ఒకే జాలక ముక్క. దాన్ని కరిగించాలంటే అన్నిచోట్లా అయాన్ల మధ్య బలమైన ఆకర్షణను తెంచాలి, అందుకే ఉప్పు 801 °C వద్ద కరుగుతుంది, మంచు 0 °C వద్దే కరుగుతుంది.","t5":"బాష్పీభవన స్థానాలను పోల్చండి: బ్యూటేన్ అణువులు బలహీనంగా ఆకర్షించుకుంటాయి (−1 °C), ఇథనాల్ అణువులు హైడ్రోజన్ బంధాలు ఏర్పరుస్తాయి (78 °C), నీరు ఇంకా ఎక్కువ హైడ్రోజన్ బంధాలు ఏర్పరుస్తుంది (100 °C), ఉప్పు జాలకమంతటా అయానిక బంధాలతో ఉంటుంది (1465 °C). కణాల మధ్య బలం ఎక్కువ → ద్రవీభవన, బాష్పీభవన స్థానాలు ఎక్కువ.","c.giant":"ఒకే పెద్ద జాలకం","c.lat":"జాలకంలో బిగిసిన అయాన్లు","q5":"వీటిని బాష్పీభవన స్థానం క్రమంలో (తక్కువది ముందు) రాసి, కణాల మధ్య బలాలతో వివరించండి: {a}, {b}, {c}.","f.b":"బ్యూటేన్: అణువుల మధ్య బలహీన ఆకర్షణ మాత్రమే","f.e":"ఇథనాల్: హైడ్రోజన్ బంధాలు (ఒక అణువుకు ఒక O–H)","f.w":"నీరు: ఎక్కువ హైడ్రోజన్ బంధాలు (ఒక అణువుకు రెండు O–H)","f.s":"ఉప్పు: పెద్ద జాలకంలో అయానిక బంధాలు"
 },
 ta:{
  "sw.ex.ice":"ஒரு பனிக்கட்டி படிப்படியாகச் சூடாக்கப்படுகிறது.","sw.ex.perfume":"ஒருவர் அறையில் வாசனைத் திரவியப் புட்டியைத் திறக்கிறார்.","sw.ex.cylinder":"சமையல் வாயு (எல்பிஜி) உருளையிலிருந்து வெளியே வருகிறது.","sw.ex.butter":"ஒரு வெண்ணெய்க் கட்டி சூடான வாணலியில் உள்ளது.","sw.ex.salt":"மேசை மீது உப்புப் படிகங்கள் உள்ளன.","sw.look":"நாம் {T} °C (டிகிரி செல்சியஸ்: எவ்வளவு சூடு) இல் உள்ள {S} பற்றிப் பார்க்கிறோம்.","sw.part":"எல்லாப் பருப்பொருளும் ஒருபோதும் நிற்காமல் அசையும் சிறு <b>துகள்களால்</b> ஆனது. சூடாக்கினால் அவை இன்னும் வேகமாக அசைகின்றன.","sw.solid":"{T} °C அதன் உருகுநிலையை ({mp} °C, திரவமாக மாறும் இடம்) விடக் குளிர்ச்சியானது, எனவே அது <b>திண்மம்</b>.","sw.gas":"{T} °C அதன் கொதிநிலையில் ({bp} °C, வாயுவாக மாறும் இடம்) அல்லது அதற்கு மேல் உள்ளது, எனவே அது <b>வாயு</b>.","sw.burn":"{T} °C சுமார் {burn} °C க்கு மேல்: வெண்ணெய் கொதிக்கும் முன்பே <b>கருகத்</b> தொடங்குகிறது.","sw.melted":"{T} °C அதன் உருகுநிலையில் ({mp} °C) அல்லது அதற்கு மேல் உள்ளது, எனவே வெண்ணெய் உருகித் <b>திரவம்</b> ஆகிவிட்டது.","sw.liquid":"{T} °C அதன் உருகுநிலைக்கும் ({mp} °C) கொதிநிலைக்கும் ({bp} °C) இடையே உள்ளது, எனவே அது <b>திரவம்</b>.","sw.pSalt":"அதன் துகள்கள் ஒரு பெரிய வலைப்பின்னலில் பூட்டப்பட்டுள்ளன, எனவே உப்பு தன் வடிவத்தை வைத்திருக்கிறது, 801 °C இல் மட்டுமே உருகுகிறது.","sw.pSolid":"அதன் துகள்கள் நெருக்கமாக அடுக்கப்பட்டு தம் இடத்திலேயே அதிர்கின்றன, எனவே திண்மம் தன் வடிவத்தை வைத்திருக்கிறது.","sw.pGas":"அதன் துகள்கள் தொலைவில் விலகி சுமார் {v} m/s (ஒவ்வொரு விநாடிக்கும் மீட்டர்) வேகத்தில் பறக்கின்றன, எனவே வாயு பரவி அறையை நிரப்புகிறது.","sw.pLiquid":"அதன் துகள்கள் இன்னும் நெருக்கமாக உள்ளன, ஆனால் ஒன்றின் மீது ஒன்று நழுவுகின்றன, எனவே திரவம் பாய்ந்து பாத்திரத்தின் வடிவத்தை எடுக்கிறது.","sw.cold":"இது 0 °C ஐ விடக் குளிர்ச்சி, எனவே துகள்கள் சற்று மெதுவாக அசைகின்றன: 0 °C இல் உள்ள வேகத்தின் {r} மடங்கு.","sw.warm":"இது 0 °C ஐ விடச் சூடு, எனவே துகள்கள் வேகமாக அசைகின்றன: 0 °C இல் உள்ள வேகத்தின் {r} மடங்கு.","sw.zero":"இதுவே நம் தொடக்கப் புள்ளி: 0 °C.","sw.try":"முயன்று பாருங்கள்: வெப்பநிலையை நகர்த்தி, பெரிதாக்கிய வட்டத்தில் துகள்களைப் பாருங்கள்.",
  "name":"பருப்பொருளின் நிலைகளும் துகள் கொள்கையும்",
  "fsub":"திண்மம்: துகள்கள் இடத்திலேயே அதிர்கின்றன · திரவம்: நெருக்கமாக ஆனால் வழுக்கி நகரும் · வாயு: தொலைவில், வேகமாக",
  "idea":"எல்லாப் பருப்பொருளும் எப்போதும் நகரும் நுண்ணிய துகள்களால் ஆனது. சூடாக்கினால் அவை வேகமாக நகரும்: துகள்கள் தம் இடங்களிலிருந்து விடுபடும்போது திண்மம் உருகுகிறது, முழுவதுமாக வாயுவாகத் தப்பும்போது திரவம் கொதிக்கிறது.",
  "p.sub":"பொருள்","p.T":"வெப்பநிலை",
  "ex.ice":"🧊 பனிக்கட்டி, நீர், நீராவி","ex.perfume":"🌸 அறையில் பரவும் வாசனை திரவியம்","ex.cylinder":"🛢️ எல்பிஜி எரிவாயு உருளை","ex.butter":"🧈 வாணலியில் உருகும் வெண்ணெய்",
  "s.w":"நீர்","s.e":"எத்தனால் (வாசனை திரவியத்தில்)","s.b":"பியூட்டேன் (எல்பிஜி)","s.bt":"வெண்ணெய்",
  "st.s":"திண்மம்","st.l":"திரவம்","st.g":"வாயு","st.x":"திரவம், கருகத் தொடங்குகிறது",
  "v.st":"இப்போதைய நிலை","v.K":"கெல்வினில் வெப்பநிலை","v.mp":"உருகுவது","v.bp":"கொதிப்பது","v.r":"0 °C ஐ ஒப்பிடத் துகள் வேகம்","v.v":"துகள் வேகம் (வாயுவாக)","v.x":"வாயுக் கனஅளவு ÷ திரவக் கனஅளவு",
  "t1":"{T} °C ({K} K) இல் {S} {st}: இது {mp} °C இல் உருகும், {bp} °C இல் கொதிக்கும். அதன் துகள்கள் 0 °C ஐவிட {r} மடங்கு வேகமாக நகர்கின்றன.",
  "t1b":"{T} °C இல் வெண்ணெய் {st}. இது சுமார் {mp} °C இல் உருகும், சுமார் 150 °C க்கு மேல் கொதிக்கும் முன்பே கருகும். அதன் துகள்கள் 0 °C ஐவிட {r} மடங்கு வேகமாக நகர்கின்றன.",
  "t2s":"திண்மத்தில் துகள்கள் நெருக்கமாக அடுக்கப்பட்டு நிலையான இடங்களில் அதிர்கின்றன மட்டுமே, எனவே அதற்குச் சொந்த வடிவம் உண்டு.",
  "t2l":"திரவத்தில் துகள்கள் நெருக்கமாக இருந்தாலும் ஒன்றின் மேல் ஒன்று வழுக்கி நகர்கின்றன, எனவே அது ஓடும், பாத்திரத்தின் வடிவத்தைப் பெறும்.",
  "t2g":"வாயுவில் துகள்கள் தொலைவில் இருந்து சுமார் {v} m/s வேகத்தில் பறக்கின்றன: வாயு பரவும், எளிதில் அழுத்தலாம்; திரவத்தைவிட சுமார் {x} மடங்கு இடம் எடுக்கும்.",
  "t3":"கேளுங்கள்: வாயுத் துகள்கள் வினாடிக்கு நூற்றுக்கணக்கான மீட்டர் நகர்ந்தால், மணம் அறையைக் கடக்கச் சில வினாடிகள் ஏன் ஆகிறது? (அவை காற்றுத் துகள்களுடன் தொடர்ந்து மோதி, வினாடிக்குக் கோடிக்கணக்கான முறை திசை மாறுகின்றன.)",
  "t4.ice":"பனிக்கட்டி, நீர், நீராவி எல்லாம் ஒரே H₂O துகள்கள். அவற்றின் இடைவெளியும் வேகமும் மட்டுமே மாறுகின்றன: நீராவி அது வந்த நீரைவிட சுமார் 1700 மடங்கு இடம் எடுக்கும்.",
  "t4.perfume":"வாசனை திரவியத்தில் பெரும்பாலும் எத்தனால் உள்ளது. அது விரைவாக ஆவியாகி, அதன் துகள்கள் காற்றில் பரவுகின்றன: அறையின் மறுபக்கம் இருப்பவர்களுக்குச் சற்று பின் மணம் வரும்.",
  "t4.cylinder":"பியூட்டேன் சுமார் −1 °C இல் கொதிக்கும், எனவே அறையில் அது வாயு. உருளையில் அதிக அழுத்தம் அதைச் சுமார் 250 மடங்கு குறைந்த இடம் எடுக்கும் திரவமாக்குகிறது. பயிற்சி பெற்றவர்கள் மட்டுமே உருளைகளை நிரப்புவர்.",
  "t4.butter":"வெண்ணெய் கொழுப்புகளின் கலவை, எனவே அது மெல்ல மென்மையாகிச் சுமார் 32–35 °C இல் உருகும்: கையில் மென்மை, குளிர்பதனப் பெட்டியில் கெட்டி.",
  "c.smell":"மணம் பரவுகிறது","c.liq":"அழுத்தத்தில் திரவம்","c.close":"துகள்களை அருகில் பார்த்தால்","c.ms":"இடத்திலேயே அதிர்வு","c.ml":"நெருக்கமாக, வழுக்கி","c.mg":"தொலைவில், வேகமாக","c.mx":"நெருக்கமாக, வழுக்கி",
  "c.scale":"வெப்பநிலை","c.mp":"உருகும்","c.bp":"கொதிக்கும்","c.burn":"கருகும்","c.nobp":"கொதிக்கும் முன் கருகும்",
  "q1":"பலகையில்: {T} °C இல் {S}. இது திண்மமா, திரவமா, வாயுவா? வெப்பநிலையைக் கெல்வினில் எழுதுக. அதன் துகள்கள் 0 °C ஐவிட எத்தனை மடங்கு வேகமாக நகர்கின்றன?",
  "s1a":"{mp} °C இல் உருகும், {bp} °C இல் கொதிக்கும் → {st}","s1b":"{mp} °C இல் உருகும் → {st}",
  "q2":"ஒரு வாயு {a} °C இலிருந்து {b} °C க்குச் சூடாக்கப்பட்டது. துகள்களின் சராசரி வேகம் √T (கெல்வினில்) க்கு நேர்விகிதம். வேகம் எத்தனை மடங்கு மாறும்?",
  "a2":"{f} மடங்கு வேகமாக",
  "q3":"திரவ {S} {V} mL (அடர்த்தி {rho} g/mL, M = {M} g/மோல்) கொதிக்கிறது. கொதிநிலையில் 1 மோல் வாயு {Vm} L இடம் எடுக்கும். எவ்வளவு வாயு உருவாகும்?",
  "a3":"{L} L வாயு: திரவத்தைவிட சுமார் {x} மடங்கு",
  "q4":"{S} {mp} °C இல் உருகும், {bp} °C இல் கொதிக்கும். {T} °C இல் அதன் நிலை என்ன?",
  "s4s":"{T} °C, {mp} °C ஐவிடக் குறைவு","s4l":"{T} °C, {mp} °C க்கும் {bp} °C க்கும் இடையில்","s4g":"{T} °C, {bp} °C ஐவிட அதிகம்","s4k":"கெல்வினில்: {K} K",
  "ex.salt":"🧂 உப்புப் படிகங்கள்: பெரிய படிகக்கூடு","s.s":"உப்பு (Na⁠Cl)","t2x":"உப்பில் தனித்தனி மூலக்கூறுகள் இல்லை. ஒவ்வொரு Na⁺ அயனியையும் 6 Cl⁻ அயனிகளும், ஒவ்வொரு Cl⁻ ஐயும் 6 Na⁺ அயனிகளும் படிகம் முழுவதும் சூழ்ந்துள்ளன: ஒரே பெரிய படிகக்கூடு (விரிந்த அமைப்பு), உலோகங்களும் வைரமும் போல. நீர், எத்தனால், பியூட்டேன் தனித்தனி சிறிய மூலக்கூறுகளால் ஆனவை.","t4.salt":"ஒரு உப்புத் துகள் சுமார் 10¹⁸ அயனிகள் கொண்ட ஒரே படிகக்கூட்டுத் துண்டு. அதை உருக்க எல்லா இடத்திலும் அயனிகளுக்கு இடையிலான வலுவான ஈர்ப்பை உடைக்க வேண்டும், எனவே உப்பு 801 °C இல் உருகும், பனிக்கட்டி 0 °C இலேயே உருகும்.","t5":"கொதிநிலைகளை ஒப்பிடுங்கள்: பியூட்டேன் மூலக்கூறுகள் வலுவின்றி ஈர்க்கின்றன (−1 °C), எத்தனால் மூலக்கூறுகள் ஹைட்ரஜன் பிணைப்புகளை உருவாக்குகின்றன (78 °C), நீர் இன்னும் அதிக ஹைட்ரஜன் பிணைப்புகளை உருவாக்குகிறது (100 °C), உப்பு படிகக்கூடு முழுவதும் அயனிப் பிணைப்புகளால் இணைந்துள்ளது (1465 °C). துகள்களுக்கு இடையே வலுவான விசை → அதிக உருகுநிலை, கொதிநிலை.","c.giant":"ஒரே பெரிய படிகக்கூடு","c.lat":"படிகக்கூட்டில் பிணைந்த அயனிகள்","q5":"இவற்றைக் கொதிநிலை வரிசையில் (குறைந்தது முதலில்) எழுதி, துகள்களுக்கு இடையிலான விசைகளால் விளக்குங்கள்: {a}, {b}, {c}.","f.b":"பியூட்டேன்: மூலக்கூறுகளுக்கு இடையே வலுவற்ற ஈர்ப்பு மட்டும்","f.e":"எத்தனால்: ஹைட்ரஜன் பிணைப்புகள் (ஒரு மூலக்கூறுக்கு ஒரு O–H)","f.w":"நீர்: அதிக ஹைட்ரஜன் பிணைப்புகள் (ஒரு மூலக்கூறுக்கு இரண்டு O–H)","f.s":"உப்பு: பெரிய படிகக்கூட்டில் அயனிப் பிணைப்புகள்"
 },
 kn:{
  "sw.ex.ice":"ಒಂದು ಮಂಜುಗಡ್ಡೆಯ ತುಂಡನ್ನು ಹಂತ ಹಂತವಾಗಿ ಬಿಸಿ ಮಾಡಲಾಗುತ್ತದೆ.","sw.ex.perfume":"ಯಾರೋ ಕೋಣೆಯಲ್ಲಿ ಸುಗಂಧದ ಬಾಟಲಿ ತೆರೆಯುತ್ತಾರೆ.","sw.ex.cylinder":"ಅಡುಗೆ ಅನಿಲ (ಎಲ್‌ಪಿಜಿ) ಸಿಲಿಂಡರ್‌ನಿಂದ ಹೊರಬರುತ್ತದೆ.","sw.ex.butter":"ಒಂದು ಬೆಣ್ಣೆಯ ಉಂಡೆ ಬಿಸಿ ಬಾಣಲೆಯಲ್ಲಿದೆ.","sw.ex.salt":"ಮೇಜಿನ ಮೇಲೆ ಉಪ್ಪಿನ ಹರಳುಗಳಿವೆ.","sw.look":"{T} °C (ಡಿಗ್ರಿ ಸೆಲ್ಸಿಯಸ್: ಎಷ್ಟು ಬಿಸಿ) ನಲ್ಲಿ {S} ಹೇಗಿದೆ ಎಂದು ನೋಡುತ್ತೇವೆ.","sw.part":"ಎಲ್ಲ ದ್ರವ್ಯವೂ ಎಂದೂ ನಿಲ್ಲದೆ ಚಲಿಸುವ ಚಿಕ್ಕ <b>ಕಣಗಳಿಂದ</b> ಮಾಡಲ್ಪಟ್ಟಿದೆ. ಬಿಸಿ ಮಾಡಿದರೆ ಅವು ಇನ್ನೂ ವೇಗವಾಗಿ ಚಲಿಸುತ್ತವೆ.","sw.solid":"{T} °C ಅದರ ದ್ರವನ ಬಿಂದುವಿಗಿಂತ ({mp} °C, ದ್ರವವಾಗುವ ಸ್ಥಳ) ತಣ್ಣಗಿದೆ, ಆದ್ದರಿಂದ ಅದು <b>ಘನ</b>.","sw.gas":"{T} °C ಅದರ ಕುದಿಬಿಂದುವಿನಲ್ಲಿ ({bp} °C, ಅನಿಲವಾಗುವ ಸ್ಥಳ) ಅಥವಾ ಅದಕ್ಕಿಂತ ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ಅದು <b>ಅನಿಲ</b>.","sw.burn":"{T} °C ಸುಮಾರು {burn} °C ಗಿಂತ ಹೆಚ್ಚು: ಬೆಣ್ಣೆ ಕುದಿಯುವ ಮೊದಲೇ <b>ಸುಡಲು</b> ಆರಂಭಿಸುತ್ತದೆ.","sw.melted":"{T} °C ಅದರ ದ್ರವನ ಬಿಂದುವಿನಲ್ಲಿ ({mp} °C) ಅಥವಾ ಅದಕ್ಕಿಂತ ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ಬೆಣ್ಣೆ ಕರಗಿ <b>ದ್ರವ</b>ವಾಗಿದೆ.","sw.liquid":"{T} °C ಅದರ ದ್ರವನ ಬಿಂದು ({mp} °C) ಮತ್ತು ಕುದಿಬಿಂದುವಿನ ({bp} °C) ನಡುವೆ ಇದೆ, ಆದ್ದರಿಂದ ಅದು <b>ದ್ರವ</b>.","sw.pSalt":"ಅದರ ಕಣಗಳು ಒಂದು ದೊಡ್ಡ ಜಾಲರಿಯಲ್ಲಿ ಬಿಗಿಯಾಗಿ ಬಂಧಿಸಲ್ಪಟ್ಟಿವೆ, ಆದ್ದರಿಂದ ಉಪ್ಪು ತನ್ನ ಆಕಾರ ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ ಮತ್ತು 801 °C ನಲ್ಲಿ ಮಾತ್ರ ಕರಗುತ್ತದೆ.","sw.pSolid":"ಅದರ ಕಣಗಳು ಒತ್ತಾಗಿ ತುಂಬಿದ್ದು ತಮ್ಮ ಸ್ಥಳದಲ್ಲೇ ಕಂಪಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಘನ ತನ್ನ ಆಕಾರ ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ.","sw.pGas":"ಅದರ ಕಣಗಳು ದೂರ ದೂರ ಇದ್ದು ಸುಮಾರು {v} m/s (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ವೇಗದಲ್ಲಿ ಹಾರುತ್ತವೆ, ಆದ್ದರಿಂದ ಅನಿಲ ಹರಡಿ ಕೋಣೆಯನ್ನು ತುಂಬುತ್ತದೆ.","sw.pLiquid":"ಅದರ ಕಣಗಳು ಇನ್ನೂ ಹತ್ತಿರದಲ್ಲಿವೆ, ಆದರೆ ಒಂದರ ಮೇಲೊಂದು ಜಾರುತ್ತವೆ, ಆದ್ದರಿಂದ ದ್ರವ ಹರಿದು ಪಾತ್ರೆಯ ಆಕಾರ ಪಡೆಯುತ್ತದೆ.","sw.cold":"ಇದು 0 °C ಗಿಂತ ತಣ್ಣಗಿದೆ, ಆದ್ದರಿಂದ ಕಣಗಳು ಸ್ವಲ್ಪ ನಿಧಾನವಾಗಿ ಚಲಿಸುತ್ತವೆ: 0 °C ನಲ್ಲಿನ ವೇಗದ {r} ಪಟ್ಟು.","sw.warm":"ಇದು 0 °C ಗಿಂತ ಬಿಸಿಯಾಗಿದೆ, ಆದ್ದರಿಂದ ಕಣಗಳು ವೇಗವಾಗಿ ಚಲಿಸುತ್ತವೆ: 0 °C ನಲ್ಲಿನ ವೇಗದ {r} ಪಟ್ಟು.","sw.zero":"ಇದೇ ನಮ್ಮ ಆರಂಭ ಬಿಂದು: 0 °C.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ತಾಪವನ್ನು ಸರಿಸಿ ದೊಡ್ಡದಾಗಿ ತೋರಿಸಿದ ವೃತ್ತದಲ್ಲಿ ಕಣಗಳನ್ನು ನೋಡಿ.",
  "name":"ದ್ರವ್ಯದ ಸ್ಥಿತಿಗಳು ಮತ್ತು ಕಣ ಸಿದ್ಧಾಂತ",
  "fsub":"ಘನ: ಕಣಗಳು ಸ್ಥಳದಲ್ಲೇ ಕಂಪಿಸುತ್ತವೆ · ದ್ರವ: ಹತ್ತಿರ ಆದರೆ ಜಾರುತ್ತವೆ · ಅನಿಲ: ದೂರ, ವೇಗ",
  "idea":"ಎಲ್ಲಾ ದ್ರವ್ಯವೂ ಸದಾ ಚಲಿಸುವ ಸೂಕ್ಷ್ಮ ಕಣಗಳಿಂದ ಆಗಿದೆ. ಬಿಸಿ ಮಾಡಿದರೆ ಅವು ವೇಗವಾಗಿ ಚಲಿಸುತ್ತವೆ: ಕಣಗಳು ತಮ್ಮ ಸ್ಥಳದಿಂದ ಬಿಡುಗಡೆಯಾದಾಗ ಘನ ಕರಗುತ್ತದೆ, ಸಂಪೂರ್ಣವಾಗಿ ಅನಿಲವಾಗಿ ತಪ್ಪಿಸಿಕೊಂಡಾಗ ದ್ರವ ಕುದಿಯುತ್ತದೆ.",
  "p.sub":"ವಸ್ತು","p.T":"ತಾಪ",
  "ex.ice":"🧊 ಮಂಜುಗಡ್ಡೆ, ನೀರು, ಹಬೆ","ex.perfume":"🌸 ಕೋಣೆಯಲ್ಲಿ ಹರಡುವ ಸುಗಂಧ","ex.cylinder":"🛢️ ಎಲ್‌ಪಿಜಿ ಗ್ಯಾಸ್ ಸಿಲಿಂಡರ್","ex.butter":"🧈 ಬಾಣಲೆಯಲ್ಲಿ ಕರಗುವ ಬೆಣ್ಣೆ",
  "s.w":"ನೀರು","s.e":"ಎಥೆನಾಲ್ (ಸುಗಂಧದಲ್ಲಿ)","s.b":"ಬ್ಯೂಟೇನ್ (ಎಲ್‌ಪಿಜಿ)","s.bt":"ಬೆಣ್ಣೆ",
  "st.s":"ಘನ","st.l":"ದ್ರವ","st.g":"ಅನಿಲ","st.x":"ದ್ರವ, ಸುಡಲು ಆರಂಭ",
  "v.st":"ಈಗಿನ ಸ್ಥಿತಿ","v.K":"ಕೆಲ್ವಿನ್‌ನಲ್ಲಿ ತಾಪ","v.mp":"ಕರಗುವುದು","v.bp":"ಕುದಿಯುವುದು","v.r":"0 °C ಗೆ ಹೋಲಿಸಿ ಕಣ ವೇಗ","v.v":"ಕಣ ವೇಗ (ಅನಿಲವಾಗಿ)","v.x":"ಅನಿಲ ಗಾತ್ರ ÷ ದ್ರವ ಗಾತ್ರ",
  "t1":"{T} °C ({K} K) ನಲ್ಲಿ {S} {st}: ಇದು {mp} °C ನಲ್ಲಿ ಕರಗುತ್ತದೆ, {bp} °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ. ಅದರ ಕಣಗಳು 0 °C ಗಿಂತ {r} ಪಟ್ಟು ವೇಗವಾಗಿ ಚಲಿಸುತ್ತವೆ.",
  "t1b":"{T} °C ನಲ್ಲಿ ಬೆಣ್ಣೆ {st}. ಇದು ಸುಮಾರು {mp} °C ನಲ್ಲಿ ಕರಗುತ್ತದೆ, ಸುಮಾರು 150 °C ಮೇಲೆ ಕುದಿಯುವ ಮೊದಲೇ ಸೀದುಹೋಗುತ್ತದೆ. ಅದರ ಕಣಗಳು 0 °C ಗಿಂತ {r} ಪಟ್ಟು ವೇಗವಾಗಿ ಚಲಿಸುತ್ತವೆ.",
  "t2s":"ಘನದಲ್ಲಿ ಕಣಗಳು ಬಿಗಿಯಾಗಿ ಜೋಡಣೆಯಾಗಿ ಸ್ಥಿರ ಸ್ಥಳಗಳಲ್ಲಿ ಕಂಪಿಸುತ್ತವೆ ಮಾತ್ರ, ಆದ್ದರಿಂದ ಅದಕ್ಕೆ ತನ್ನದೇ ಆಕಾರವಿದೆ.",
  "t2l":"ದ್ರವದಲ್ಲಿ ಕಣಗಳು ಹತ್ತಿರವೇ ಇದ್ದರೂ ಒಂದರ ಮೇಲೊಂದು ಜಾರುತ್ತವೆ, ಆದ್ದರಿಂದ ಅದು ಹರಿಯುತ್ತದೆ, ಪಾತ್ರೆಯ ಆಕಾರ ಪಡೆಯುತ್ತದೆ.",
  "t2g":"ಅನಿಲದಲ್ಲಿ ಕಣಗಳು ದೂರದಲ್ಲಿದ್ದು ಸುಮಾರು {v} m/s ವೇಗದಲ್ಲಿ ಹಾರುತ್ತವೆ: ಅನಿಲ ಹರಡುತ್ತದೆ, ಸುಲಭವಾಗಿ ಸಂಕುಚಿಸುತ್ತದೆ; ದ್ರವಕ್ಕಿಂತ ಸುಮಾರು {x} ಪಟ್ಟು ಜಾಗ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಅನಿಲ ಕಣಗಳು ಸೆಕೆಂಡಿಗೆ ನೂರಾರು ಮೀಟರ್ ಚಲಿಸಿದರೆ, ವಾಸನೆ ಕೋಣೆ ದಾಟಲು ಕೆಲವು ಸೆಕೆಂಡು ಏಕೆ ಬೇಕು? (ಅವು ಗಾಳಿಯ ಕಣಗಳಿಗೆ ಪದೇ ಪದೇ ಡಿಕ್ಕಿ ಹೊಡೆದು ಸೆಕೆಂಡಿಗೆ ಕೋಟ್ಯಂತರ ಬಾರಿ ದಿಕ್ಕು ಬದಲಿಸುತ್ತವೆ.)",
  "t4.ice":"ಮಂಜುಗಡ್ಡೆ, ನೀರು, ಹಬೆ ಒಂದೇ H₂O ಕಣಗಳು. ಅವುಗಳ ಅಂತರ ಮತ್ತು ವೇಗ ಮಾತ್ರ ಬದಲಾಗುತ್ತವೆ: ಹಬೆ ತಾನು ಬಂದ ನೀರಿಗಿಂತ ಸುಮಾರು 1700 ಪಟ್ಟು ಜಾಗ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ.",
  "t4.perfume":"ಸುಗಂಧದಲ್ಲಿ ಹೆಚ್ಚಾಗಿ ಎಥೆನಾಲ್ ಇರುತ್ತದೆ. ಅದು ಬೇಗ ಆವಿಯಾಗಿ ಅದರ ಕಣಗಳು ಗಾಳಿಯಲ್ಲಿ ಹರಡುತ್ತವೆ: ಕೋಣೆಯ ಆಚೆ ಇರುವವರಿಗೆ ಸ್ವಲ್ಪ ತಡವಾಗಿ ವಾಸನೆ ಬರುತ್ತದೆ.",
  "t4.cylinder":"ಬ್ಯೂಟೇನ್ ಸುಮಾರು −1 °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಕೋಣೆಯಲ್ಲಿ ಅದು ಅನಿಲ. ಸಿಲಿಂಡರ್‌ನಲ್ಲಿ ಹೆಚ್ಚಿನ ಒತ್ತಡ ಅದನ್ನು ಸುಮಾರು 250 ಪಟ್ಟು ಕಡಿಮೆ ಜಾಗದ ದ್ರವವಾಗಿಸುತ್ತದೆ. ತರಬೇತಿ ಪಡೆದವರು ಮಾತ್ರ ಸಿಲಿಂಡರ್ ತುಂಬಿಸುತ್ತಾರೆ.",
  "t4.butter":"ಬೆಣ್ಣೆ ಕೊಬ್ಬುಗಳ ಮಿಶ್ರಣ, ಆದ್ದರಿಂದ ಅದು ನಿಧಾನವಾಗಿ ಮೆತ್ತಗಾಗಿ ಸುಮಾರು 32–35 °C ನಲ್ಲಿ ಕರಗುತ್ತದೆ: ಕೈಯಲ್ಲಿ ಮೆತ್ತಗೆ, ಫ್ರಿಜ್‌ನಲ್ಲಿ ಗಟ್ಟಿ.",
  "c.smell":"ವಾಸನೆ ಹರಡುತ್ತದೆ","c.liq":"ಒತ್ತಡದಲ್ಲಿ ದ್ರವ","c.close":"ಕಣಗಳನ್ನು ಹತ್ತಿರದಿಂದ","c.ms":"ಸ್ಥಳದಲ್ಲೇ ಕಂಪನ","c.ml":"ಹತ್ತಿರ, ಜಾರುತ್ತ","c.mg":"ದೂರ, ವೇಗ","c.mx":"ಹತ್ತಿರ, ಜಾರುತ್ತ",
  "c.scale":"ತಾಪ","c.mp":"ಕರಗುತ್ತದೆ","c.bp":"ಕುದಿಯುತ್ತದೆ","c.burn":"ಸೀದುಹೋಗುತ್ತದೆ","c.nobp":"ಕುದಿಯುವ ಮೊದಲೇ ಸೀದುಹೋಗುತ್ತದೆ",
  "q1":"ಫಲಕದಲ್ಲಿ: {T} °C ನಲ್ಲಿ {S}. ಇದು ಘನವೇ, ದ್ರವವೇ, ಅನಿಲವೇ? ತಾಪವನ್ನು ಕೆಲ್ವಿನ್‌ನಲ್ಲಿ ಬರೆಯಿರಿ. ಅದರ ಕಣಗಳು 0 °C ಗಿಂತ ಎಷ್ಟು ಪಟ್ಟು ವೇಗವಾಗಿ ಚಲಿಸುತ್ತವೆ?",
  "s1a":"{mp} °C ನಲ್ಲಿ ಕರಗುತ್ತದೆ, {bp} °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ → {st}","s1b":"{mp} °C ನಲ್ಲಿ ಕರಗುತ್ತದೆ → {st}",
  "q2":"ಒಂದು ಅನಿಲವನ್ನು {a} °C ಇಂದ {b} °C ಗೆ ಬಿಸಿ ಮಾಡಲಾಗಿದೆ. ಕಣಗಳ ಸರಾಸರಿ ವೇಗ √T (ಕೆಲ್ವಿನ್‌ನಲ್ಲಿ) ಗೆ ಅನುಪಾತೀಯ. ವೇಗ ಎಷ್ಟು ಪಟ್ಟು ಬದಲಾಗುತ್ತದೆ?",
  "a2":"{f} ಪಟ್ಟು ವೇಗ",
  "q3":"ದ್ರವ {S} ನ {V} mL (ಸಾಂದ್ರತೆ {rho} g/mL, M = {M} g/ಮೋಲ್) ಕುದಿಯುತ್ತದೆ. ಕುದಿಯುವ ಬಿಂದುವಿನಲ್ಲಿ 1 ಮೋಲ್ ಅನಿಲ {Vm} L ಜಾಗ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ. ಎಷ್ಟು ಅನಿಲ ಆಗುತ್ತದೆ?",
  "a3":"{L} L ಅನಿಲ: ದ್ರವಕ್ಕಿಂತ ಸುಮಾರು {x} ಪಟ್ಟು",
  "q4":"{S} {mp} °C ನಲ್ಲಿ ಕರಗುತ್ತದೆ, {bp} °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ. {T} °C ನಲ್ಲಿ ಅದರ ಸ್ಥಿತಿ ಏನು?",
  "s4s":"{T} °C, {mp} °C ಗಿಂತ ಕಡಿಮೆ","s4l":"{T} °C, {mp} °C ಮತ್ತು {bp} °C ನಡುವೆ","s4g":"{T} °C, {bp} °C ಗಿಂತ ಹೆಚ್ಚು","s4k":"ಕೆಲ್ವಿನ್‌ನಲ್ಲಿ: {K} K",
  "ex.salt":"🧂 ಉಪ್ಪಿನ ಹರಳುಗಳು: ದೊಡ್ಡ ಜಾಲಕ","s.s":"ಉಪ್ಪು (Na⁠Cl)","t2x":"ಉಪ್ಪಿನಲ್ಲಿ ಪ್ರತ್ಯೇಕ ಅಣುಗಳಿಲ್ಲ. ಪ್ರತಿ Na⁺ ಅಯಾನನ್ನು 6 Cl⁻ ಅಯಾನುಗಳು, ಪ್ರತಿ Cl⁻ ಅನ್ನು 6 Na⁺ ಅಯಾನುಗಳು ಹರಳಿನ ತುಂಬಾ ಸುತ್ತುವರಿದಿವೆ: ಒಂದೇ ದೊಡ್ಡ ಜಾಲಕ (ವಿಸ್ತೃತ ರಚನೆ), ಲೋಹಗಳು ಮತ್ತು ವಜ್ರದಂತೆ. ನೀರು, ಎಥೆನಾಲ್, ಬ್ಯೂಟೇನ್ ಪ್ರತ್ಯೇಕ ಸಣ್ಣ ಅಣುಗಳಿಂದ ಆಗಿವೆ.","t4.salt":"ಉಪ್ಪಿನ ಒಂದು ಕಾಳು ಸುಮಾರು 10¹⁸ ಅಯಾನುಗಳಿರುವ ಒಂದೇ ಜಾಲಕದ ತುಂಡು. ಅದನ್ನು ಕರಗಿಸಲು ಎಲ್ಲೆಡೆ ಅಯಾನುಗಳ ನಡುವಿನ ಪ್ರಬಲ ಆಕರ್ಷಣೆಯನ್ನು ಮುರಿಯಬೇಕು, ಆದ್ದರಿಂದ ಉಪ್ಪು 801 °C ನಲ್ಲಿ ಕರಗುತ್ತದೆ, ಮಂಜುಗಡ್ಡೆ 0 °C ನಲ್ಲೇ ಕರಗುತ್ತದೆ.","t5":"ಕುದಿಬಿಂದುಗಳನ್ನು ಹೋಲಿಸಿ: ಬ್ಯೂಟೇನ್ ಅಣುಗಳು ದುರ್ಬಲವಾಗಿ ಆಕರ್ಷಿಸುತ್ತವೆ (−1 °C), ಎಥೆನಾಲ್ ಅಣುಗಳು ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳನ್ನು ರಚಿಸುತ್ತವೆ (78 °C), ನೀರು ಇನ್ನೂ ಹೆಚ್ಚು ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳನ್ನು ರಚಿಸುತ್ತದೆ (100 °C), ಉಪ್ಪು ಜಾಲಕದ ತುಂಬಾ ಅಯಾನಿಕ ಬಂಧಗಳಿಂದ ಹಿಡಿದಿದೆ (1465 °C). ಕಣಗಳ ನಡುವೆ ಪ್ರಬಲ ಬಲ → ಹೆಚ್ಚಿನ ದ್ರವನ ಮತ್ತು ಕುದಿ ಬಿಂದು.","c.giant":"ಒಂದೇ ದೊಡ್ಡ ಜಾಲಕ","c.lat":"ಜಾಲಕದಲ್ಲಿ ಬಂಧಿತ ಅಯಾನುಗಳು","q5":"ಇವುಗಳನ್ನು ಕುದಿಬಿಂದುವಿನ ಕ್ರಮದಲ್ಲಿ (ಕಡಿಮೆಯದು ಮೊದಲು) ಬರೆದು, ಕಣಗಳ ನಡುವಿನ ಬಲಗಳಿಂದ ವಿವರಿಸಿ: {a}, {b}, {c}.","f.b":"ಬ್ಯೂಟೇನ್: ಅಣುಗಳ ನಡುವೆ ದುರ್ಬಲ ಆಕರ್ಷಣೆ ಮಾತ್ರ","f.e":"ಎಥೆನಾಲ್: ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳು (ಪ್ರತಿ ಅಣುವಿಗೆ ಒಂದು O–H)","f.w":"ನೀರು: ಹೆಚ್ಚು ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳು (ಪ್ರತಿ ಅಣುವಿಗೆ ಎರಡು O–H)","f.s":"ಉಪ್ಪು: ದೊಡ್ಡ ಜಾಲಕದಲ್ಲಿ ಅಯಾನಿಕ ಬಂಧಗಳು"
 }
},
kw:{
  en:{law:["states of matter","state of matter","particle theory","particle model","kinetic theory","solid, liquid","solid liquid gas","solids, liquids","sublimation","intermolecular"],
    ex:{ice:["ice to water","water to steam","ice to steam","melting ice"],perfume:["perfume","scent","deodorant","incense","agarbatti"],cylinder:["gas cylinder","lpg cylinder","lpg","cooking gas"],butter:["butter","ghee"],salt:["salt crystal","giant lattice","extended structure","lattice of ions"]},
    param:{T:["temperature"]},sm:["salt crystal","giant lattice","extended structure","boiling point and intermolecular","states of matter","particle theory","kinetic theory","perfume","butter","ghee","gas cylinder","lpg cylinder","ice to water","water to steam"],
    temp:["celsius","degree"],kelv:["kelvin"],sw:["water","ice","steam"],se:["perfume","ethanol","alcohol","spirit"],sb:["lpg","butane","cooking gas","gas cylinder"],sbt:["butter","ghee"],ss:["salt","sodium chloride","nacl"]},
  es:{law:["estados de la materia","estado de la materia","teoría cinética","teoría de partículas","modelo de partículas","sólido, líquido","sólido líquido gas","sublimación"],
    ex:{ice:["hielo a agua","agua a vapor","hielo derritiéndose"],perfume:["perfume","aroma","desodorante","incienso"],cylinder:["bombona","cilindro de gas","tanque de gas","gas lp"],butter:["mantequilla","manteca","ghee"],salt:["cristal de sal","cristales de sal","red gigante","estructura extendida"]},
    param:{T:["temperatura"]},sm:["cristal de sal","cristales de sal","red gigante","estructura extendida","estados de la materia","teoría cinética","perfume","mantequilla","bombona","cilindro de gas"],
    temp:["grados"],kelv:["kelvin"],sw:["agua","hielo","vapor"],se:["perfume","etanol","alcohol"],sb:["butano","gas lp","glp","bombona"],sbt:["mantequilla","manteca"],ss:["sal","cloruro de sodio"]},
  hi:{law:["पदार्थ की अवस्था","द्रव्य की अवस्था","कण सिद्धांत","अणुगति सिद्धांत","ठोस, द्रव","ठोस द्रव गैस","ऊर्ध्वपातन"],
    ex:{ice:["बर्फ से पानी","पानी से भाप","भाप"],perfume:["इत्र","परफ्यूम","अगरबत्ती","सुगंध"],cylinder:["गैस सिलेंडर","एलपीजी"],butter:["मक्खन","घी"],salt:["नमक का क्रिस्टल","नमक के क्रिस्टल","विशाल जालक"]},
    param:{T:["ताप","तापमान"]},sm:["नमक का क्रिस्टल","नमक के क्रिस्टल","विशाल जालक","पदार्थ की अवस्था","कण सिद्धांत","इत्र","परफ्यूम","मक्खन","घी","गैस सिलेंडर","बर्फ से पानी"],
    temp:["डिग्री","सेल्सियस"],kelv:["केल्विन"],sw:["पानी","जल","बर्फ","भाप"],se:["इत्र","परफ्यूम","एथेनॉल","ऐल्कोहॉल"],sb:["एलपीजी","ब्यूटेन","गैस सिलेंडर"],sbt:["मक्खन","घी"],ss:["नमक","सोडियम क्लोराइड"]},
  te:{law:["పదార్థ స్థితులు","పదార్థ స్థితి","కణ సిద్ధాంత","అణు చలన సిద్ధాంత","ఘన, ద్రవ","ఘన ద్రవ వాయు","ఉత్పతనం"],
    ex:{ice:["మంచు నుండి నీరు","నీటి నుండి ఆవిరి","ఆవిరి"],perfume:["సెంటు","అత్తరు","పరిమళ","అగరుబత్తి"],cylinder:["గ్యాస్ సిలిండర్","ఎల్పీజీ"],butter:["వెన్న","నెయ్యి"],salt:["ఉప్పు స్ఫటిక","పెద్ద జాలక"]},
    param:{T:["ఉష్ణోగ్రత"]},sm:["ఉప్పు స్ఫటిక","పెద్ద జాలక","పదార్థ స్థితి","కణ సిద్ధాంత","సెంటు","అత్తరు","వెన్న","నెయ్యి","గ్యాస్ సిలిండర్","మంచు నుండి నీరు"],
    temp:["డిగ్రీ","సెల్సియస్"],kelv:["కెల్విన్"],sw:["నీరు","నీటి","మంచు","ఆవిరి"],se:["సెంటు","అత్తరు","ఇథనాల్","ఆల్కహాల్"],sb:["ఎల్పీజీ","బ్యూటేన్","గ్యాస్ సిలిండర్"],sbt:["వెన్న","నెయ్యి"],ss:["ఉప్పు","సోడియం క్లోరైడ్"]},
  ta:{law:["பருப்பொருளின் நிலை","பொருளின் நிலைகள்","துகள் கொள்கை","இயக்கவியல் கொள்கை","திண்மம், திரவம்","திண்மம் திரவம் வாயு","பதங்கமாதல்"],
    ex:{ice:["பனிக்கட்டியிலிருந்து நீர்","நீரிலிருந்து நீராவி","நீராவி"],perfume:["வாசனை திரவிய","நறுமண","ஊதுபத்தி","சென்ட்"],cylinder:["எரிவாயு உருளை","எல்பிஜி"],butter:["வெண்ணெய்","நெய்"],salt:["உப்புப் படிக","பெரிய படிகக்கூடு"]},
    param:{T:["வெப்பநிலை"]},sm:["உப்புப் படிக","பெரிய படிகக்கூடு","பருப்பொருளின் நிலை","துகள் கொள்கை","வாசனை திரவிய","வெண்ணெய்","எரிவாயு உருளை","பனிக்கட்டியிலிருந்து நீர்"],
    temp:["டிகிரி","செல்சியஸ்"],kelv:["கெல்வின்"],sw:["நீர்","பனிக்கட்டி","நீராவி"],se:["வாசனை திரவிய","எத்தனால்","ஆல்கஹால்"],sb:["எல்பிஜி","பியூட்டேன்","எரிவாயு உருளை"],sbt:["வெண்ணெய்","நெய்"],ss:["உப்பு","சோடியம் குளோரைடு"]},
  kn:{law:["ದ್ರವ್ಯದ ಸ್ಥಿತಿ","ವಸ್ತುವಿನ ಸ್ಥಿತಿ","ಕಣ ಸಿದ್ಧಾಂತ","ಚಲನ ಸಿದ್ಧಾಂತ","ಘನ, ದ್ರವ","ಘನ ದ್ರವ ಅನಿಲ","ಉತ್ಪತನ"],
    ex:{ice:["ಮಂಜುಗಡ್ಡೆಯಿಂದ ನೀರು","ನೀರಿನಿಂದ ಹಬೆ","ಹಬೆ"],perfume:["ಸುಗಂಧ","ಪರ್ಫ್ಯೂಮ್","ಊದುಬತ್ತಿ","ಸೆಂಟ್"],cylinder:["ಗ್ಯಾಸ್ ಸಿಲಿಂಡರ್","ಎಲ್‌ಪಿಜಿ"],butter:["ಬೆಣ್ಣೆ","ತುಪ್ಪ"],salt:["ಉಪ್ಪಿನ ಹರಳು","ದೊಡ್ಡ ಜಾಲಕ"]},
    param:{T:["ತಾಪ"]},sm:["ಉಪ್ಪಿನ ಹರಳು","ದೊಡ್ಡ ಜಾಲಕ","ದ್ರವ್ಯದ ಸ್ಥಿತಿ","ಕಣ ಸಿದ್ಧಾಂತ","ಸುಗಂಧ","ಬೆಣ್ಣೆ","ತುಪ್ಪ","ಗ್ಯಾಸ್ ಸಿಲಿಂಡರ್","ಮಂಜುಗಡ್ಡೆಯಿಂದ ನೀರು"],
    temp:["ಡಿಗ್ರಿ","ಸೆಲ್ಸಿಯಸ್"],kelv:["ಕೆಲ್ವಿನ್"],sw:["ನೀರು","ಮಂಜುಗಡ್ಡೆ","ಹಬೆ"],se:["ಸುಗಂಧ","ಎಥೆನಾಲ್","ಆಲ್ಕೋಹಾಲ್"],sb:["ಎಲ್‌ಪಿಜಿ","ಬ್ಯೂಟೇನ್","ಗ್ಯಾಸ್ ಸಿಲಿಂಡರ್"],sbt:["ಬೆಣ್ಣೆ","ತುಪ್ಪ"],ss:["ಉಪ್ಪು","ಸೋಡಿಯಂ ಕ್ಲೋರೈಡ್"]}
}
});
})(window.TB);
