// Electron Configuration (shells & subshells) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='electronconfig', tx=TB.tr(ID);
const SYM=['','H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca','Sc','Ti','V','Cr','Mn','Fe','Co','Ni','Cu','Zn','Ga','Ge','As','Se','Br','Kr'];
const ORDER=[['1s',2],['2s',2],['2p',6],['3s',2],['3p',6],['4s',2],['3d',10],['4p',6]];   // Aufbau (filling) order
const SHOW=['1s','2s','2p','3s','3p','3d','4s','4p'];                                      // written order (by shell)
const OB={s:1,p:3,d:5};
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=n=>String(n).split('').map(d=>SUP[+d]||'').join('');
const POS={'1s':[80,352],'2s':[80,302],'2p':[160,284],'3s':[80,236],'3p':[160,218],'4s':[80,170],'3d':[282,154],'4p':[160,104]};
function fill(Z){ const f={}; let left=Z; ORDER.forEach(([s,c])=>{ const k=Math.min(c,left); f[s]=k; left-=k; });
  if(Z===24){ f['3d']=5; f['4s']=1; } if(Z===29){ f['3d']=10; f['4s']=1; } return f; }
const conf=(f,from)=>SHOW.slice(from||0).filter(s=>f[s]>0).map(s=>s+sup(f[s])).join(' ');
const unp=(s,e)=>{ const o=OB[s[1]]; return e<=o?e:2*o-e; };
const boxes=(s,e)=>{ const o=OB[s[1]]; let out=''; for(let i=0;i<o;i++) out+='['+(e>o+i?'↑↓':e>i?'↑ ':'  ')+']'; return s+sup(e)+' '+out; };
function calc(p){ const Z=clamp(Math.round(+p.Z||1),1,36), f=fill(Z);
  const sh=[0,0,0,0]; SHOW.forEach(s=>{ sh[+s[0]-1]+=f[s]; }); const per=sh.filter(x=>x>0).length, shells=sh.slice(0,per);
  const last=ORDER.filter(([s])=>f[s]>0).pop()[0], blk=last[1];
  const ns=f[per+'s']||0, np=f[per+'p']||0;
  const grp=Z===2?18:blk==='s'?ns:blk==='p'?10+ns+np:(f['4s']+f['3d']);
  const u=SHOW.reduce((a,s)=>a+(f[s]?unp(s,f[s]):0),0);
  const core=Z>18?'[Ar] '+conf(f,5):Z>10?'[Ne] '+conf(f,3):Z>2?'[He] '+conf(f,1):conf(f);
  return {Z,f,sym:SYM[Z],conf:conf(f),core,shells,per,v:shells[per-1],blk,grp,u,exc:Z===24||Z===29}; }
TB.topic({
id:ID, subj:'chem', ord:41, short:"1s² 2s² 2p⁶ 3s¹",
hint:[],
route:[{re:'electron(ic)? config|configuraci[oó]n electr|orbital (box|diagram|filling)|\\borbitals\\b|sub-?shells?|aufbau|\\bhund|\\bspdf\\b|noble[- ]gas core|\\b[1-4][spd]\\s?[0-9¹²³⁴⁵⁶⁷⁸⁹⁰]+\\s+[1-4][spd]|subnivel|orbitales', kw:'ec', s:10}],   // beats Atomic Structure's "electron shell" and Periodic Trends' "neon sign"
formula:'1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p',
params:{ Z:{l:'p.Z',u:'',min:1,max:36,step:1} },
examples:[
  {id:'streetlight',set:{Z:11}},
  {id:'neon',set:{Z:10}},
  {id:'copper',set:{Z:29}},
  {id:'pool',set:{Z:17}}
],
calc,
vals(p,r,ex){ return [['Z',String(r.Z)],[tx('v.el'),r.sym],[tx('v.conf'),r.conf],[tx('v.core'),r.core],[tx('v.shells'),r.shells.join(', ')],
  [tx('v.val'),String(r.v)],[tx('v.pg'),tx('v.pgv',{p:r.per,g:r.grp})],[tx('v.blk'),r.blk],[tx('v.unp'),String(r.u)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], noble=[2,10,18,36].includes(r.Z), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={Z:r.Z,sym:r.sym,conf:r.conf,sh:r.shells.join(', '),n:r.v,per:r.per,grp:r.grp,blk:r.blk};
  out.push(S('st_'+ex.id)+' '+S(r.Z>1?'on':'on1',v));
  out.push(S('rooms'));
  out.push(S('fill',v)+(r.exc?' '+S('exc'):''));
  out.push(S(r.v>1?'shells':'shells1',v));
  out.push(noble?S('noble')
    :r.blk==='s'&&r.Z!==1?S(r.v>1?'sMetal':'sMetal1',v)
    :r.grp===17?S('halo')
    :r.Z===1?S('hyd')
    :S((r.v===1?'out1':'out')+(r.blk==='d'?'d':''),v));
  out.push(S(r.Z>=36?'tryDown':'tryUp'));
  return out; },
talk(p,r,ex){ return [tx('t1',{Z:r.Z,el:r.sym,conf:r.conf}),tx('t2',{sh:r.shells.join(', '),v:r.v,el:r.sym,p:r.per,g:r.grp,b:r.blk,u:r.u})+(r.exc?' '+tx('t2x'):''),tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=clamp((t%8)/4,0,1), shown=Math.round(r.Z*g);
  c.fillStyle=THEME.panel; rr(c,16,16,424,372,14); c.fill(); rr(c,452,16,250,372,14); c.fill(); rr(c,714,16,230,372,14); c.fill();
  // orbital boxes, filled in Aufbau order (one up-arrow in every box before pairing: Hund)
  label(c,tx('c.boxes'),228,36,THEME.ink,15); label(c,tx('c.energy'),30,64,THEME.muted,13,'left');
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(34,372); c.lineTo(34,84); c.stroke(); c.beginPath(); c.moveTo(34,80); c.lineTo(28,92); c.lineTo(40,92); c.closePath(); c.fillStyle=THEME.muted; c.fill();
  let left=shown; c.textBaseline='middle';
  ORDER.forEach(([s])=>{ const e=Math.min(r.f[s],left); left-=e; const o=OB[s[1]], [x0,y]=POS[s], full=r.f[s];
    c.font='800 14px '+CF; c.textAlign='right'; c.fillStyle=full?THEME.ink:THEME.muted; c.fillText(s,x0-5,y);
    for(let i=0;i<o;i++){ const bx=x0+i*28; c.fillStyle=full?THEME.panel:'rgba(128,128,128,0.08)'; c.fillRect(bx,y-13,28,26); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.strokeRect(bx,y-13,28,26);
      const ar=(x,up,col)=>{ c.strokeStyle=col; c.fillStyle=col; c.lineWidth=2.5; const y1=up?y+9:y-9, y2=up?y-9:y+9; c.beginPath(); c.moveTo(x,y1); c.lineTo(x,y2); c.stroke();
        c.beginPath(); c.moveTo(x,y2); c.lineTo(x-4,y2+(up?6:-6)); c.lineTo(x+4,y2+(up?6:-6)); c.closePath(); c.fill(); };
      if(e>i) ar(bx+9,true,THEME.vel); if(e>o+i) ar(bx+19,false,THEME.force); } });
  // Bohr picture: electrons per shell (outer shell in gold)
  const cx=577, cy=186; const cur=r.shells.map(()=>0);
  { let k=shown; ORDER.forEach(([s])=>{ const e=Math.min(r.f[s],k); k-=e; cur[+s[0]-1]+=e; }); }
  label(c,tx('c.shells'),cx,36,THEME.ink,15);
  r.shells.forEach((n,i)=>{ const R=49+23*i; c.globalAlpha=0.55; c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); c.globalAlpha=1;
    const m=cur[i], outer=i===r.shells.length-1; for(let j=0;j<m;j++){ const a=t*(1.2/(i+1))+j*2*Math.PI/Math.max(m,1); c.fillStyle=outer?THEME.gold:THEME.vel; c.beginPath(); c.arc(cx+R*Math.cos(a),cy+R*Math.sin(a),5,0,7); c.fill(); } });
  c.fillStyle='#ef5350'; c.beginPath(); c.arc(cx,cy,22,0,7); c.fill(); c.fillStyle='#fff'; c.font='900 17px '+CF; c.textAlign='center'; c.fillText(r.sym,cx,cy+1);
  label(c,r.shells.join(', '),cx,350,THEME.gold,18);
  // the everyday setting
  const sx=829; c.textAlign='center';
  c.fillStyle=THEME.ink; c.font='900 34px '+CF; c.fillText(r.sym,sx,62); c.font='800 15px '+CF; c.fillStyle=THEME.muted; c.fillText('Z = '+r.Z,sx,94);
  if(ex.id==='streetlight'){ c.fillStyle='#455a64'; c.fillRect(800,150,10,200); c.fillRect(800,150,60,8); c.fillStyle='#37474f'; rr(c,846,150,40,16,6); c.fill();
    const pu=0.55+0.25*Math.sin(t*3); const gr=c.createRadialGradient(866,170,4,866,170,90); gr.addColorStop(0,'rgba(255,200,40,'+pu+')'); gr.addColorStop(1,'rgba(255,200,40,0)'); c.fillStyle=gr; c.beginPath(); c.arc(866,170,90,0,7); c.fill();
    c.fillStyle='#ffca28'; c.beginPath(); c.ellipse(866,168,16,6,0,0,7); c.fill(); c.fillStyle='#546e7a'; c.fillRect(726,346,206,12); }
  else if(ex.id==='neon'){ c.fillStyle='#212121'; rr(c,736,120,186,150,12); c.fill(); const fl=0.65+0.35*Math.abs(Math.sin(t*5)); c.strokeStyle='rgba(255,80,50,'+fl+')'; c.lineWidth=6; c.shadowColor='#ff5030'; c.shadowBlur=14*fl;
    c.beginPath(); c.moveTo(756,240); for(let k=0;k<6;k++) c.lineTo(770+k*25,k%2?150:240); c.stroke(); c.beginPath(); c.arc(829,195,22,0,7); c.stroke(); c.shadowBlur=0; c.fillStyle='#78909c'; c.fillRect(760,270,4,70); c.fillRect(894,270,4,70); }
  else if(ex.id==='copper'){ c.strokeStyle='#d9822b'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(736,220); c.bezierCurveTo(790,150,870,290,922,220); c.stroke(); c.lineCap='butt';
    for(let k=0;k<7;k++){ const u=((t*0.25+k/7)%1), x=736+186*u, y=220+(-210*u*(1-u)*(1-2*u))*0.9; c.fillStyle=THEME.gold; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); }
    c.fillStyle='#8d6e63'; rr(c,736,300,186,30,8); c.fill(); }
  else { c.fillStyle='#29b6f6'; rr(c,730,170,198,180,10); c.fill(); c.strokeStyle='rgba(255,255,255,0.6)'; c.lineWidth=2;
    for(let k=0;k<4;k++){ c.beginPath(); for(let x=736;x<=922;x+=6){ const y=196+k*40+5*Math.sin(x/18+t*2+k); x===736?c.moveTo(x,y):c.lineTo(x,y); } c.stroke(); }
    for(let k=0;k<6;k++){ const y=340-((t*30+k*29)%160); c.fillStyle='rgba(255,255,255,0.8)'; c.beginPath(); c.arc(750+k*30,y,3,0,7); c.fill(); } }
  label(c,tx('c.'+ex.id),sx,370,THEME.ink,14);
  // cards
  const cards=[[tx('v.conf'),r.sym+': '+r.conf,16,454],[tx('v.shells'),r.shells.join(', '),482,221],[tx('v.pg'),tx('v.pgv',{p:r.per,g:r.grp}),715,229]];
  cards.forEach(([a,b,x,w])=>{ c.fillStyle=THEME.panel; rr(c,x,400,w,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+w/2,428,w-16); c.fillStyle=THEME.ink; c.font='900 22px '+CF; c.fillText(b,x+w/2,474,w-16); });
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{el:r.sym,Z:r.Z}),steps:['1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p',tx('s1a',{Z:r.Z}),r.conf+(r.exc?'  ('+r.core+')':''),'K, L, M, N: '+r.shells.join(', ')],ans:r.conf+' · '+r.shells.join(', ')};
  const Z2=pick([5,7,8,9,12,13,14,15,16,19,20]), r2=calc({Z:Z2});
  const q2={q:tx('q2',{Z:Z2}),steps:[r2.sym+': '+r2.conf,tx('s2b',{sh:r2.shells.join(', '),v:r2.v})],ans:tx('a2',{v:r2.v,p:r2.per,g:r2.grp})};
  const Z3=pick([6,10,13,15,17,18,20,26]), r3=calc({Z:Z3});
  const q3={q:tx('q3',{c:r3.conf}),steps:[SHOW.filter(s=>r3.f[s]>0).map(s=>r3.f[s]).join(' + ')+' = '+Z3,'Z = '+Z3+' → '+r3.sym],ans:'Z = '+Z3+' · '+r3.sym};
  const Z4=pick([6,7,8,15,16,24,26,29]), r4=calc({Z:Z4}), part=SHOW.filter(s=>r4.f[s]>0&&unp(s,r4.f[s])>0);
  const q4={q:tx('q4',{el:r4.sym,Z:Z4}),steps:[tx('s4a'),part.map(s=>boxes(s,r4.f[s])).join('  ')],ans:tx('a4',{u:r4.u})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW; let best=null;
  Object.entries(KW.el||{}).forEach(([k,list])=>{ list.forEach(w=>{ if(q.includes(w)&&(!best||w.length>best[1].length)) best=[+k.slice(1),w]; }); });
  if(best){ setP('Z',best[0],tx('und.el',{el:SYM[best[0]],Z:best[0]})); nums.forEach(n=>{ if(!n.kind&&n.v===best[0]) n.kind='used'; }); return; }
  const zn=q.match(/\bz\s*[=:]?\s*(\d{1,2})\b/);
  const bare=nums.filter(n=>!n.kind&&Number.isInteger(n.v)&&n.v>=1&&n.v<=36);
  const v=zn?+zn[1]:bare.length?bare[0].v:null;
  if(v!=null&&v>=1&&v<=36){ setP('Z',v,tx('und.el',{el:SYM[v],Z:v})); nums.forEach(n=>{ if(!n.kind&&n.v===v) n.kind='used'; }); } },
tests:[
  ["en","sodium streetlight: electron configuration of sodium","streetlight",{"Z":11}],
  ["en","neon sign glow: electron configuration of neon, Z = 10","neon",{"Z":10}],
  ["en","copper wire: why is the electron configuration of copper 3d10 4s1?","copper",{"Z":29}],
  ["en","chlorine in swimming pool water: orbital diagram and subshells of chlorine","pool",{"Z":17}],
  ["en","electron configuration for Z = 26","pool",{"Z":26}],
  ["es","farola de sodio: configuración electrónica del sodio","streetlight",{"Z":11}],
  ["es","letrero de neón: configuración electrónica, Z = 10","neon",{"Z":10}],
  ["hi","सोडियम स्ट्रीट लाइट: सोडियम का इलेक्ट्रॉनिक विन्यास","streetlight",{"Z":11}],
  ["hi","तांबे का तार: तांबे का इलेक्ट्रॉनिक विन्यास","copper",{"Z":29}],
  ["te","నియాన్ సైన్ బోర్డు: నియాన్ ఎలక్ట్రాన్ విన్యాసం","neon",{"Z":10}],
  ["te","ఈత కొలను నీటిలో క్లోరిన్: క్లోరిన్ ఎలక్ట్రాన్ విన్యాసం","pool",{"Z":17}],
  ["ta","தாமிரக் கம்பி: தாமிரத்தின் எலக்ட்ரான் அமைப்பு","copper",{"Z":29}],
  ["ta","சோடியம் தெருவிளக்கு: சோடியத்தின் எலக்ட்ரான் அமைப்பு","streetlight",{"Z":11}],
  ["kn","ಈಜುಕೊಳದ ನೀರಿನಲ್ಲಿ ಕ್ಲೋರಿನ್: ಕ್ಲೋರಿನ್‌ನ ಇಲೆಕ್ಟ್ರಾನ್ ವಿನ್ಯಾಸ","pool",{"Z":17}],
  ["kn","ನಿಯಾನ್ ಫಲಕ: ನಿಯಾನ್ ಇಲೆಕ್ಟ್ರಾನ್ ವಿನ್ಯಾಸ","neon",{"Z":10}]
],
i18n:{
 en:{
   "sw.st_streetlight":"Sodium streetlights glow orange.","sw.st_neon":"Neon signs glow red.","sw.st_copper":"Copper wire carries electricity.","sw.st_pool":"Chlorine keeps pool water clean.","sw.on1":"On the board: element number {Z}, <b>{sym}</b>, so each atom has {Z} electron (tiny negative particles around the centre).","sw.on":"On the board: element number {Z}, <b>{sym}</b>, so each atom has {Z} electrons (tiny negative particles around the centre).","sw.rooms":"Electrons live in layers called <b>shells</b>, split into smaller rooms called <b>subshells</b>: an s room holds 2, p holds 6, d holds 10. They fill the lowest-energy rooms first, like filling seats from the front row.","sw.fill":"Filling in that order gives <b>{conf}</b> (the small raised number is how many electrons are in each room).","sw.exc":"This is a special case: a half-full or full d room is extra stable, so one electron moves from 4s into 3d.","sw.shells1":"Shell by shell that is {sh}, so <b>{n}</b> electron is in the outer shell. That puts {sym} in period {per} (its row) and group {grp} (its column), in the {blk}-block.","sw.shells":"Shell by shell that is {sh}, so <b>{n}</b> electrons are in the outer shell. That puts {sym} in period {per} (its row) and group {grp} (its column), in the {blk}-block.","sw.noble":"Its outer shell is full, so it hardly reacts at all: a noble gas.","sw.sMetal1":"It easily gives away its {n} outer electron, so it is a reactive metal.","sw.sMetal":"It easily gives away its {n} outer electrons, so it is a reactive metal.","sw.halo":"It needs just 1 more electron to fill its outer shell, so it grabs one eagerly.","sw.hyd":"Hydrogen has just 1 electron: it can share it, gain one or lose it.","sw.out1":"Its 1 outer electron decides how it reacts.","sw.out1d":"Its 1 outer electron decides how it reacts: it is a transition metal, like iron and copper.","sw.out":"Its {n} outer electrons decide how it reacts.","sw.outd":"Its {n} outer electrons decide how it reacts: it is a transition metal, like iron and copper.","sw.tryDown":"Try it: lower the atomic number by one and watch the last electron leave the boxes.","sw.tryUp":"Try it: raise the atomic number by one and watch the next electron drop into the boxes.",
  "name":"Electron Configuration (shells & subshells)",
  "fsub":"filling order by energy · an s subshell holds 2, p holds 6, d holds 10 electrons",
  "idea":"Electrons fill the lowest-energy orbitals first (Aufbau), at most 2 per orbital with opposite spins (Pauli), and they spread out one per box before pairing (Hund). The outer-shell electrons decide how an element reacts.",
  "p.Z":"atomic number Z",
  "ex.streetlight":"🏙️ Sodium streetlight","ex.neon":"🪧 Neon sign","ex.copper":"🔌 Copper wire","ex.pool":"🏊 Chlorine in pool water",
  "v.el":"element","v.conf":"configuration","v.core":"short form","v.shells":"electrons per shell","v.val":"outer-shell electrons","v.pg":"period · group","v.pgv":"period {p}, group {g}","v.blk":"block","v.unp":"unpaired electrons",
  "t1":"Z = {Z}: {el} has {Z} electrons. Filling the lowest energy first gives {conf}.",
  "t2":"Shells K, L, M, N hold {sh}. The outer shell has {v} electron(s), so {el} sits in period {p}, group {g} ({b}-block), with {u} unpaired electron(s).",
  "t2x":"Exception: a half-full (3d⁵) or full (3d¹⁰) set is extra stable, so one 4s electron moves into 3d.",
  "t3":"Ask: why does 4s fill before 3d? (For these atoms 4s is slightly lower in energy, so it fills first; 3d comes next.)",
  "t4.streetlight":"Sodium has one outer electron (3s¹). In a streetlight the electric current lifts it up to 3p; when it falls back it gives out yellow light of about 589 nm.",
  "t4.neon":"Neon's shells are full (2, 8), so it does not react. In a sign the current excites its electrons; as they drop back they glow red-orange.",
  "t4.copper":"Copper is an exception: 3d¹⁰ 4s¹. That single, loosely held 4s electron moves easily through the metal, which is one reason copper wires carry current so well.",
  "t4.pool":"Chlorine has 7 outer electrons (3s² 3p⁵) and needs one more, so it pulls electrons away from the molecules of germs. That is why chlorine compounds disinfect pool water.",
  "c.boxes":"orbital boxes","c.energy":"energy","c.shells":"shells",
  "c.streetlight":"yellow light, 589 nm","c.neon":"red-orange glow","c.copper":"the 4s¹ electron flows","c.pool":"needs 1 more e⁻",
  "q1":"On the board: {el} has Z = {Z}. Write its electron configuration and the number of electrons in each shell.",
  "s1a":"fill {Z} electrons in this order: s takes 2, p takes 6, d takes 10",
  "q2":"An element has Z = {Z}. How many electrons are in its outer shell, and which period and group is it in?",
  "s2b":"shells: {sh} → the outer shell has {v}",
  "a2":"{v} outer electron(s), period {p}, group {g}",
  "q3":"An atom has the configuration {c}. What is its atomic number, and which element is it?",
  "q4":"How many unpaired electrons does {el} (Z = {Z}) have?",
  "s4a":"Hund's rule: one electron in each box before any pairing",
  "a4":"{u} unpaired electron(s)",
  "und.el":"{el}: Z = {Z}"
 },
 es:{
   "sw.st_streetlight":"Las farolas de sodio brillan de color naranja.","sw.st_neon":"Los letreros de neón brillan de color rojo.","sw.st_copper":"El cable de cobre lleva la electricidad.","sw.st_pool":"El cloro mantiene limpia el agua de la piscina.","sw.on1":"En el tablero: elemento número {Z}, <b>{sym}</b>, así que cada átomo tiene {Z} electrón (partículas negativas diminutas alrededor del centro).","sw.on":"En el tablero: elemento número {Z}, <b>{sym}</b>, así que cada átomo tiene {Z} electrones (partículas negativas diminutas alrededor del centro).","sw.rooms":"Los electrones viven en pisos llamados <b>capas</b>, divididos en cuartos más pequeños llamados <b>subniveles</b>: un cuarto s admite 2, p admite 6, d admite 10. Llenan primero los cuartos de menor energía, como ocupar asientos desde la primera fila.","sw.fill":"Llenando en ese orden sale <b>{conf}</b> (el numerito de arriba es cuántos electrones hay en cada cuarto).","sw.exc":"Es un caso especial: un cuarto d medio lleno o lleno es muy estable, así que un electrón pasa de 4s a 3d.","sw.shells1":"Capa por capa queda {sh}, así que hay <b>{n}</b> electrón en la última capa. Eso pone a {sym} en el periodo {per} (su fila) y el grupo {grp} (su columna), en el bloque {blk}.","sw.shells":"Capa por capa queda {sh}, así que hay <b>{n}</b> electrones en la última capa. Eso pone a {sym} en el periodo {per} (su fila) y el grupo {grp} (su columna), en el bloque {blk}.","sw.noble":"Su última capa está llena, así que casi no reacciona: es un gas noble.","sw.sMetal1":"Suelta con facilidad su {n} electrón de fuera, así que es un metal reactivo.","sw.sMetal":"Suelta con facilidad sus {n} electrones de fuera, así que es un metal reactivo.","sw.halo":"Solo le falta 1 electrón para llenar su última capa, así que atrapa uno con ganas.","sw.hyd":"El hidrógeno tiene solo 1 electrón: puede compartirlo, ganar otro o perderlo.","sw.out1":"Su 1 electrón de fuera decide cómo reacciona.","sw.out1d":"Su 1 electrón de fuera decide cómo reacciona: es un metal de transición, como el hierro y el cobre.","sw.out":"Sus {n} electrones de fuera deciden cómo reacciona.","sw.outd":"Sus {n} electrones de fuera deciden cómo reacciona: es un metal de transición, como el hierro y el cobre.","sw.tryDown":"Pruébalo: baja el número atómico en uno y mira cómo el último electrón sale de las casillas.","sw.tryUp":"Pruébalo: sube el número atómico en uno y mira cómo el siguiente electrón cae en las casillas.",
  "name":"Configuración electrónica (capas y subniveles)",
  "fsub":"orden de llenado por energía · un subnivel s admite 2, p admite 6 y d admite 10 electrones",
  "idea":"Los electrones ocupan primero los orbitales de menor energía (Aufbau), como máximo 2 por orbital con espines opuestos (Pauli), y se reparten uno por casilla antes de emparejarse (Hund). Los electrones de la última capa deciden cómo reacciona el elemento.",
  "p.Z":"número atómico Z",
  "ex.streetlight":"🏙️ Farola de sodio","ex.neon":"🪧 Letrero de neón","ex.copper":"🔌 Cable de cobre","ex.pool":"🏊 Cloro en el agua de la piscina",
  "v.el":"elemento","v.conf":"configuración","v.core":"forma abreviada","v.shells":"electrones por capa","v.val":"electrones de la última capa","v.pg":"periodo · grupo","v.pgv":"periodo {p}, grupo {g}","v.blk":"bloque","v.unp":"electrones desapareados",
  "t1":"Z = {Z}: el {el} tiene {Z} electrones. Al llenar primero la menor energía queda {conf}.",
  "t2":"Las capas K, L, M, N contienen {sh}. La última capa tiene {v} electrón(es): el {el} está en el periodo {p}, grupo {g} (bloque {b}), con {u} electrón(es) desapareado(s).",
  "t2x":"Excepción: un grupo 3d semilleno (3d⁵) o lleno (3d¹⁰) es muy estable, así que un electrón 4s pasa al 3d.",
  "t3":"Pregunta: ¿por qué se llena 4s antes que 3d? (En estos átomos 4s tiene un poco menos de energía, así que se llena primero; luego sigue 3d.)",
  "t4.streetlight":"El sodio tiene un electrón externo (3s¹). En la farola la corriente lo sube al 3p; al caer de nuevo emite luz amarilla de unos 589 nm.",
  "t4.neon":"Las capas del neón están llenas (2, 8), por eso no reacciona. En el letrero la corriente excita sus electrones; al bajar de nuevo brillan en rojo anaranjado.",
  "t4.copper":"El cobre es una excepción: 3d¹⁰ 4s¹. Ese único electrón 4s, poco sujeto, se mueve con facilidad por el metal; por eso, entre otras razones, el cobre conduce tan bien.",
  "t4.pool":"El cloro tiene 7 electrones externos (3s² 3p⁵) y le falta uno, así que arranca electrones a las moléculas de los microbios. Por eso los compuestos de cloro desinfectan la piscina.",
  "c.boxes":"casillas de orbitales","c.energy":"energía","c.shells":"capas",
  "c.streetlight":"luz amarilla, 589 nm","c.neon":"brillo rojo anaranjado","c.copper":"fluye el electrón 4s¹","c.pool":"le falta 1 e⁻",
  "q1":"En la pizarra: el {el} tiene Z = {Z}. Escribe su configuración electrónica y cuántos electrones hay en cada capa.",
  "s1a":"coloca {Z} electrones en este orden: s admite 2, p admite 6, d admite 10",
  "q2":"Un elemento tiene Z = {Z}. ¿Cuántos electrones hay en su última capa y en qué periodo y grupo está?",
  "s2b":"capas: {sh} → la última capa tiene {v}",
  "a2":"{v} electrón(es) externo(s), periodo {p}, grupo {g}",
  "q3":"Un átomo tiene la configuración {c}. ¿Cuál es su número atómico y qué elemento es?",
  "q4":"¿Cuántos electrones desapareados tiene el {el} (Z = {Z})?",
  "s4a":"regla de Hund: un electrón en cada casilla antes de emparejar",
  "a4":"{u} electrón(es) desapareado(s)",
  "und.el":"{el}: Z = {Z}"
 },
 hi:{
   "sw.st_streetlight":"सोडियम की सड़क-बत्तियाँ नारंगी चमकती हैं।","sw.st_neon":"नियॉन के साइनबोर्ड लाल चमकते हैं।","sw.st_copper":"ताँबे का तार बिजली ले जाता है।","sw.st_pool":"क्लोरीन स्विमिंग पूल का पानी साफ़ रखती है।","sw.on1":"बोर्ड पर: तत्व संख्या {Z}, <b>{sym}</b>, इसलिए हर परमाणु में {Z} इलेक्ट्रॉन है (केंद्र के चारों ओर छोटे ऋणात्मक कण)।","sw.on":"बोर्ड पर: तत्व संख्या {Z}, <b>{sym}</b>, इसलिए हर परमाणु में {Z} इलेक्ट्रॉन हैं (केंद्र के चारों ओर छोटे ऋणात्मक कण)।","sw.rooms":"इलेक्ट्रॉन परतों में रहते हैं जिन्हें <b>कोश</b> कहते हैं, जो छोटे कमरों में बँटे हैं जिन्हें <b>उपकोश</b> कहते हैं: s कमरे में 2, p में 6, d में 10 आते हैं। वे पहले सबसे कम ऊर्जा वाले कमरे भरते हैं, जैसे आगे की पंक्ति से सीटें भरना।","sw.fill":"इस क्रम में भरने पर <b>{conf}</b> मिलता है (ऊपर उठी छोटी संख्या बताती है कि हर कमरे में कितने इलेक्ट्रॉन हैं)।","sw.exc":"यह एक ख़ास मामला है: आधा भरा या पूरा भरा d कमरा ज़्यादा स्थायी होता है, इसलिए एक इलेक्ट्रॉन 4s से 3d में चला जाता है।","sw.shells1":"कोश-दर-कोश यह {sh} है, इसलिए बाहरी कोश में <b>{n}</b> इलेक्ट्रॉन है। इससे {sym} आवर्त {per} (उसकी पंक्ति) और समूह {grp} (उसका स्तंभ) में, {blk}-खंड में आता है।","sw.shells":"कोश-दर-कोश यह {sh} है, इसलिए बाहरी कोश में <b>{n}</b> इलेक्ट्रॉन हैं। इससे {sym} आवर्त {per} (उसकी पंक्ति) और समूह {grp} (उसका स्तंभ) में, {blk}-खंड में आता है।","sw.noble":"इसका बाहरी कोश भरा हुआ है, इसलिए यह लगभग अभिक्रिया नहीं करता: यह एक उत्कृष्ट गैस है।","sw.sMetal1":"यह अपना {n} बाहरी इलेक्ट्रॉन आसानी से दे देता है, इसलिए यह एक क्रियाशील धातु है।","sw.sMetal":"यह अपने {n} बाहरी इलेक्ट्रॉन आसानी से दे देता है, इसलिए यह एक क्रियाशील धातु है।","sw.halo":"इसे बाहरी कोश भरने के लिए बस 1 और इलेक्ट्रॉन चाहिए, इसलिए यह झट से एक पकड़ लेता है।","sw.hyd":"हाइड्रोजन में बस 1 इलेक्ट्रॉन है: वह इसे साझा कर सकता है, एक ले सकता है या खो सकता है।","sw.out1":"इसका 1 बाहरी इलेक्ट्रॉन तय करता है कि यह कैसे अभिक्रिया करता है।","sw.out1d":"इसका 1 बाहरी इलेक्ट्रॉन तय करता है कि यह कैसे अभिक्रिया करता है: यह लोहे और ताँबे की तरह एक संक्रमण धातु है।","sw.out":"इसके {n} बाहरी इलेक्ट्रॉन तय करते हैं कि यह कैसे अभिक्रिया करता है।","sw.outd":"इसके {n} बाहरी इलेक्ट्रॉन तय करते हैं कि यह कैसे अभिक्रिया करता है: यह लोहे और ताँबे की तरह एक संक्रमण धातु है।","sw.tryDown":"करके देखो: परमाणु क्रमांक एक घटाओ और आख़िरी इलेक्ट्रॉन को खानों से निकलते देखो।","sw.tryUp":"करके देखो: परमाणु क्रमांक एक बढ़ाओ और अगले इलेक्ट्रॉन को खानों में गिरते देखो।",
  "name":"इलेक्ट्रॉनिक विन्यास (कोश और उपकोश)",
  "fsub":"ऊर्जा के क्रम में भरना · s उपकोश में 2, p में 6, d में 10 इलेक्ट्रॉन",
  "idea":"इलेक्ट्रॉन पहले सबसे कम ऊर्जा वाले कक्षक भरते हैं (आफबाऊ नियम), हर कक्षक में अधिकतम 2, विपरीत चक्रण के साथ (पाउली), और जोड़ा बनाने से पहले हर खाने में एक-एक जाते हैं (हुंड)। बाहरी कोश के इलेक्ट्रॉन तय करते हैं कि तत्व कैसे अभिक्रिया करेगा।",
  "p.Z":"परमाणु क्रमांक Z",
  "ex.streetlight":"🏙️ सोडियम स्ट्रीट लाइट","ex.neon":"🪧 नियॉन साइन बोर्ड","ex.copper":"🔌 तांबे का तार","ex.pool":"🏊 तरणताल के पानी में क्लोरीन",
  "v.el":"तत्व","v.conf":"विन्यास","v.core":"संक्षिप्त रूप","v.shells":"हर कोश में इलेक्ट्रॉन","v.val":"बाहरी कोश के इलेक्ट्रॉन","v.pg":"आवर्त · समूह","v.pgv":"आवर्त {p}, समूह {g}","v.blk":"खंड","v.unp":"अयुग्मित इलेक्ट्रॉन",
  "t1":"Z = {Z}: {el} में {Z} इलेक्ट्रॉन हैं। सबसे कम ऊर्जा से भरने पर विन्यास {conf} बनता है।",
  "t2":"कोश K, L, M, N में {sh} इलेक्ट्रॉन हैं। बाहरी कोश में {v} इलेक्ट्रॉन हैं, इसलिए {el} आवर्त {p}, समूह {g} ({b}-खंड) में है, और इसमें {u} अयुग्मित इलेक्ट्रॉन हैं।",
  "t2x":"अपवाद: आधा भरा (3d⁵) या पूरा भरा (3d¹⁰) समूह अधिक स्थायी होता है, इसलिए एक 4s इलेक्ट्रॉन 3d में चला जाता है।",
  "t3":"पूछिए: 4s, 3d से पहले क्यों भरता है? (इन परमाणुओं में 4s की ऊर्जा थोड़ी कम है, इसलिए वह पहले भरता है; फिर 3d।)",
  "t4.streetlight":"सोडियम में एक बाहरी इलेक्ट्रॉन (3s¹) है। स्ट्रीट लाइट में विद्युत धारा उसे 3p तक उठाती है; वापस गिरते समय वह लगभग 589 nm का पीला प्रकाश देता है।",
  "t4.neon":"नियॉन के कोश पूरे भरे हैं (2, 8), इसलिए वह अभिक्रिया नहीं करता। साइन बोर्ड में धारा उसके इलेक्ट्रॉनों को उत्तेजित करती है; वापस लौटते समय वे लाल-नारंगी चमकते हैं।",
  "t4.copper":"तांबा एक अपवाद है: 3d¹⁰ 4s¹। वह अकेला, ढीला बंधा 4s इलेक्ट्रॉन धातु में आसानी से चलता है; यह एक कारण है कि तांबे के तार धारा इतनी अच्छी तरह बहाते हैं।",
  "t4.pool":"क्लोरीन में 7 बाहरी इलेक्ट्रॉन (3s² 3p⁵) हैं और उसे एक और चाहिए, इसलिए वह कीटाणुओं के अणुओं से इलेक्ट्रॉन खींच लेती है। इसी कारण क्लोरीन के यौगिक तरणताल के पानी को रोगाणुमुक्त करते हैं।",
  "c.boxes":"कक्षक के खाने","c.energy":"ऊर्जा","c.shells":"कोश",
  "c.streetlight":"पीला प्रकाश, 589 nm","c.neon":"लाल-नारंगी चमक","c.copper":"4s¹ इलेक्ट्रॉन बहता है","c.pool":"1 और e⁻ चाहिए",
  "q1":"बोर्ड पर: {el} का Z = {Z} है। इसका इलेक्ट्रॉनिक विन्यास और हर कोश में इलेक्ट्रॉनों की संख्या लिखिए।",
  "s1a":"{Z} इलेक्ट्रॉन इसी क्रम में भरिए: s में 2, p में 6, d में 10",
  "q2":"एक तत्व का Z = {Z} है। उसके बाहरी कोश में कितने इलेक्ट्रॉन हैं, और वह किस आवर्त और समूह में है?",
  "s2b":"कोश: {sh} → बाहरी कोश में {v}",
  "a2":"{v} बाहरी इलेक्ट्रॉन, आवर्त {p}, समूह {g}",
  "q3":"एक परमाणु का विन्यास {c} है। उसका परमाणु क्रमांक क्या है, और वह कौन-सा तत्व है?",
  "q4":"{el} (Z = {Z}) में कितने अयुग्मित इलेक्ट्रॉन हैं?",
  "s4a":"हुंड का नियम: जोड़ा बनाने से पहले हर खाने में एक इलेक्ट्रॉन",
  "a4":"{u} अयुग्मित इलेक्ट्रॉन",
  "und.el":"{el}: Z = {Z}"
 },
 te:{
   "sw.st_streetlight":"సోడియం వీధి దీపాలు నారింజ రంగులో వెలుగుతాయి.","sw.st_neon":"నియాన్ బోర్డులు ఎర్రగా వెలుగుతాయి.","sw.st_copper":"రాగి తీగ విద్యుత్తును మోసుకెళ్తుంది.","sw.st_pool":"క్లోరిన్ ఈత కొలను నీటిని శుభ్రంగా ఉంచుతుంది.","sw.on1":"బోర్డు మీద: మూలక సంఖ్య {Z}, <b>{sym}</b>, కాబట్టి ప్రతి పరమాణువులో ఎలక్ట్రాన్లు {Z} (కేంద్రం చుట్టూ ఉండే చిన్న ఋణ కణాలు).","sw.on":"బోర్డు మీద: మూలక సంఖ్య {Z}, <b>{sym}</b>, కాబట్టి ప్రతి పరమాణువులో ఎలక్ట్రాన్లు {Z} (కేంద్రం చుట్టూ ఉండే చిన్న ఋణ కణాలు).","sw.rooms":"ఎలక్ట్రాన్లు <b>కక్ష్యలు</b> అనే పొరల్లో ఉంటాయి; అవి <b>ఉపకక్ష్యలు</b> అనే చిన్న గదులుగా విభజించబడ్డాయి: s గదిలో 2, p లో 6, d లో 10 పడతాయి. ముందు వరుస నుంచి సీట్లు నింపినట్లు, అవి ముందుగా అతి తక్కువ శక్తి గదులను నింపుతాయి.","sw.fill":"ఆ క్రమంలో నింపితే వచ్చేది <b>{conf}</b> (పైకి ఉన్న చిన్న సంఖ్య = ప్రతి గదిలో ఎన్ని ఎలక్ట్రాన్లు).","sw.exc":"ఇది ప్రత్యేక సందర్భం: సగం నిండిన లేదా పూర్తిగా నిండిన d గది ఎక్కువ స్థిరమైనది, కాబట్టి ఒక ఎలక్ట్రాన్ 4s నుంచి 3d లోకి వెళ్తుంది.","sw.shells1":"కక్ష్య వారీగా అది {sh}, కాబట్టి బయటి కక్ష్యలో <b>{n}</b> ఎలక్ట్రాన్ ఉంది. అందువల్ల మూలకం {sym}: పీరియడ్ {per} (దాని వరుస), గ్రూపు {grp} (దాని నిలువు వరుస), బ్లాక్: {blk}.","sw.shells":"కక్ష్య వారీగా అది {sh}, కాబట్టి బయటి కక్ష్యలో <b>{n}</b> ఎలక్ట్రాన్లు ఉన్నాయి. అందువల్ల మూలకం {sym}: పీరియడ్ {per} (దాని వరుస), గ్రూపు {grp} (దాని నిలువు వరుస), బ్లాక్: {blk}.","sw.noble":"దీని బయటి కక్ష్య నిండి ఉంది, కాబట్టి ఇది దాదాపు చర్య జరపదు: ఇది ఒక జడ వాయువు.","sw.sMetal1":"ఇది తన బయటి ఎలక్ట్రాన్లను (సంఖ్య {n}) సులభంగా ఇచ్చేస్తుంది, కాబట్టి ఇది చురుకైన లోహం.","sw.sMetal":"ఇది తన బయటి ఎలక్ట్రాన్లను (సంఖ్య {n}) సులభంగా ఇచ్చేస్తుంది, కాబట్టి ఇది చురుకైన లోహం.","sw.halo":"బయటి కక్ష్య నిండటానికి దీనికి ఇంకా 1 ఎలక్ట్రాన్ చాలు, కాబట్టి అది ఆత్రంగా ఒకటి లాక్కుంటుంది.","sw.hyd":"హైడ్రోజన్‌కు 1 ఎలక్ట్రాన్ మాత్రమే: అది దాన్ని పంచుకోవచ్చు, ఒకటి తీసుకోవచ్చు లేదా పోగొట్టుకోవచ్చు.","sw.out1":"దీని 1 బయటి ఎలక్ట్రాన్ ఇది ఎలా చర్య జరుపుతుందో నిర్ణయిస్తుంది.","sw.out1d":"దీని 1 బయటి ఎలక్ట్రాన్ ఇది ఎలా చర్య జరుపుతుందో నిర్ణయిస్తుంది: ఇనుము, రాగి లాగా ఇది ఒక పరివర్తన లోహం.","sw.out":"దీని బయటి ఎలక్ట్రాన్లు ({n}) ఇది ఎలా చర్య జరుపుతుందో నిర్ణయిస్తాయి.","sw.outd":"దీని బయటి ఎలక్ట్రాన్లు ({n}) ఇది ఎలా చర్య జరుపుతుందో నిర్ణయిస్తాయి: ఇనుము, రాగి లాగా ఇది ఒక పరివర్తన లోహం.","sw.tryDown":"ప్రయత్నించు: పరమాణు సంఖ్యను ఒకటి తగ్గించి, చివరి ఎలక్ట్రాన్ పెట్టెల నుంచి వెళ్లిపోవడం చూడు.","sw.tryUp":"ప్రయత్నించు: పరమాణు సంఖ్యను ఒకటి పెంచి, తర్వాతి ఎలక్ట్రాన్ పెట్టెల్లోకి పడటం చూడు.",
  "name":"ఎలక్ట్రాన్ విన్యాసం (కక్ష్యలు, ఉపకక్ష్యలు)",
  "fsub":"శక్తి క్రమంలో నింపడం · s ఉపకక్ష్యలో 2, p లో 6, d లో 10 ఎలక్ట్రాన్లు",
  "idea":"ఎలక్ట్రాన్లు ముందుగా అతి తక్కువ శక్తి గల ఆర్బిటాళ్లను నింపుతాయి (ఆఫ్‌బౌ సూత్రం), ఒక్కో ఆర్బిటాల్‌లో వ్యతిరేక భ్రమణాలతో గరిష్ఠంగా 2 (పౌలీ), జత కావడానికి ముందు ప్రతి గదిలో ఒక్కొక్కటి చేరతాయి (హుండ్). బయటి కక్ష్య ఎలక్ట్రాన్లే మూలకం ఎలా చర్య జరుపుతుందో నిర్ణయిస్తాయి.",
  "p.Z":"పరమాణు సంఖ్య Z",
  "ex.streetlight":"🏙️ సోడియం వీధి దీపం","ex.neon":"🪧 నియాన్ సైన్ బోర్డు","ex.copper":"🔌 రాగి తీగ","ex.pool":"🏊 ఈత కొలను నీటిలో క్లోరిన్",
  "v.el":"మూలకం","v.conf":"విన్యాసం","v.core":"సంక్షిప్త రూపం","v.shells":"ప్రతి కక్ష్యలో ఎలక్ట్రాన్లు","v.val":"బయటి కక్ష్య ఎలక్ట్రాన్లు","v.pg":"పీరియడ్ · గ్రూపు","v.pgv":"పీరియడ్ {p}, గ్రూపు {g}","v.blk":"బ్లాక్","v.unp":"జతకాని ఎలక్ట్రాన్లు",
  "t1":"Z = {Z}: {el} లో {Z} ఎలక్ట్రాన్లు ఉన్నాయి. తక్కువ శక్తి నుండి నింపితే {conf} వస్తుంది.",
  "t2":"K, L, M, N కక్ష్యల్లో {sh} ఎలక్ట్రాన్లు. బయటి కక్ష్యలో {v} ఎలక్ట్రాన్లు, కాబట్టి {el} పీరియడ్ {p}, గ్రూపు {g} ({b}-బ్లాక్) లో ఉంటుంది; జతకాని ఎలక్ట్రాన్లు {u}.",
  "t2x":"మినహాయింపు: సగం నిండిన (3d⁵) లేదా పూర్తిగా నిండిన (3d¹⁰) సమూహం ఎక్కువ స్థిరమైనది, అందుకే ఒక 4s ఎలక్ట్రాన్ 3d లోకి వెళ్తుంది.",
  "t3":"అడగండి: 3d కంటే ముందు 4s ఎందుకు నిండుతుంది? (ఈ పరమాణువుల్లో 4s శక్తి కొంచెం తక్కువ, కాబట్టి అది ముందుగా నిండుతుంది; తర్వాత 3d.)",
  "t4.streetlight":"సోడియంలో ఒక బయటి ఎలక్ట్రాన్ (3s¹) ఉంది. వీధి దీపంలో విద్యుత్ ప్రవాహం దాన్ని 3p కి ఎత్తుతుంది; తిరిగి కిందికి పడినప్పుడు సుమారు 589 nm పసుపు కాంతి వస్తుంది.",
  "t4.neon":"నియాన్ కక్ష్యలు పూర్తిగా నిండి ఉన్నాయి (2, 8), కాబట్టి అది చర్య జరపదు. బోర్డులో విద్యుత్ దాని ఎలక్ట్రాన్లను ఉత్తేజపరుస్తుంది; అవి తిరిగి దిగుతున్నప్పుడు ఎరుపు-నారింజ రంగులో మెరుస్తాయి.",
  "t4.copper":"రాగి ఒక మినహాయింపు: 3d¹⁰ 4s¹. వదులుగా పట్టుకున్న ఆ ఒక్క 4s ఎలక్ట్రాన్ లోహంలో సులభంగా కదులుతుంది; రాగి తీగలు విద్యుత్తును బాగా ప్రవహింపజేయడానికి ఇది ఒక కారణం.",
  "t4.pool":"క్లోరిన్‌లో 7 బయటి ఎలక్ట్రాన్లు (3s² 3p⁵) ఉన్నాయి, దానికి ఇంకొకటి కావాలి, కాబట్టి అది సూక్ష్మజీవుల అణువుల నుండి ఎలక్ట్రాన్లను లాగుకుంటుంది. అందుకే క్లోరిన్ సమ్మేళనాలు ఈత కొలను నీటిని క్రిమిరహితం చేస్తాయి.",
  "c.boxes":"ఆర్బిటాల్ గదులు","c.energy":"శక్తి","c.shells":"కక్ష్యలు",
  "c.streetlight":"పసుపు కాంతి, 589 nm","c.neon":"ఎరుపు-నారింజ మెరుపు","c.copper":"4s¹ ఎలక్ట్రాన్ ప్రవహిస్తుంది","c.pool":"ఇంకా 1 e⁻ కావాలి",
  "q1":"బోర్డుపై: {el} యొక్క Z = {Z}. దాని ఎలక్ట్రాన్ విన్యాసం, ప్రతి కక్ష్యలోని ఎలక్ట్రాన్ల సంఖ్య రాయండి.",
  "s1a":"{Z} ఎలక్ట్రాన్లను ఈ క్రమంలో నింపండి: s లో 2, p లో 6, d లో 10",
  "q2":"ఒక మూలకం Z = {Z}. దాని బయటి కక్ష్యలో ఎన్ని ఎలక్ట్రాన్లు ఉన్నాయి, అది ఏ పీరియడ్, ఏ గ్రూపులో ఉంది?",
  "s2b":"కక్ష్యలు: {sh} → బయటి కక్ష్యలో {v}",
  "a2":"{v} బయటి ఎలక్ట్రాన్లు, పీరియడ్ {p}, గ్రూపు {g}",
  "q3":"ఒక పరమాణువు విన్యాసం {c}. దాని పరమాణు సంఖ్య ఎంత, అది ఏ మూలకం?",
  "q4":"{el} (Z = {Z}) లో ఎన్ని జతకాని ఎలక్ట్రాన్లు ఉన్నాయి?",
  "s4a":"హుండ్ నియమం: జత చేసే ముందు ప్రతి గదిలో ఒక ఎలక్ట్రాన్",
  "a4":"{u} జతకాని ఎలక్ట్రాన్లు",
  "und.el":"{el}: Z = {Z}"
 },
 ta:{
   "sw.st_streetlight":"சோடியம் தெருவிளக்குகள் ஆரஞ்சு நிறத்தில் ஒளிர்கின்றன.","sw.st_neon":"நியான் விளம்பரப் பலகைகள் சிவப்பாக ஒளிர்கின்றன.","sw.st_copper":"செப்புக் கம்பி மின்சாரத்தைக் கடத்துகிறது.","sw.st_pool":"குளோரின் நீச்சல் குள நீரைச் சுத்தமாக வைக்கிறது.","sw.on1":"பலகையில்: தனிம எண் {Z}, <b>{sym}</b>, எனவே ஒவ்வொரு அணுவிலும் உள்ள எலக்ட்ரான்கள்: {Z} (மையத்தைச் சுற்றியுள்ள சிறிய எதிர்மின் துகள்கள்).","sw.on":"பலகையில்: தனிம எண் {Z}, <b>{sym}</b>, எனவே ஒவ்வொரு அணுவிலும் உள்ள எலக்ட்ரான்கள்: {Z} (மையத்தைச் சுற்றியுள்ள சிறிய எதிர்மின் துகள்கள்).","sw.rooms":"எலக்ட்ரான்கள் <b>கூடுகள்</b> என்ற அடுக்குகளில் வாழ்கின்றன; அவை <b>துணைக்கூடுகள்</b> என்ற சிறிய அறைகளாகப் பிரிக்கப்பட்டுள்ளன: s அறையில் 2, p இல் 6, d இல் 10 இருக்கும். முன்வரிசையிலிருந்து இருக்கைகளை நிரப்புவது போல, அவை முதலில் மிகக் குறைந்த ஆற்றல் அறைகளை நிரப்புகின்றன.","sw.fill":"அந்த வரிசையில் நிரப்பினால் கிடைப்பது <b>{conf}</b> (மேலே உள்ள சிறிய எண் = ஒவ்வொரு அறையிலும் எத்தனை எலக்ட்ரான்கள்).","sw.exc":"இது ஒரு சிறப்பு நிலை: பாதி நிரம்பிய அல்லது முழுதும் நிரம்பிய d அறை கூடுதல் நிலையானது, எனவே ஒரு எலக்ட்ரான் 4s இலிருந்து 3d க்கு நகர்கிறது.","sw.shells1":"கூடு வாரியாக அது {sh}, எனவே வெளிக்கூட்டில் <b>{n}</b> எலக்ட்ரான் உள்ளது. ஆகவே தனிமம் {sym}: தொடர் {per} (அதன் கிடை வரிசை), தொகுதி {grp} (அதன் நெடுவரிசை), வகை: {blk}.","sw.shells":"கூடு வாரியாக அது {sh}, எனவே வெளிக்கூட்டில் <b>{n}</b> எலக்ட்ரான்கள் உள்ளன. ஆகவே தனிமம் {sym}: தொடர் {per} (அதன் கிடை வரிசை), தொகுதி {grp} (அதன் நெடுவரிசை), வகை: {blk}.","sw.noble":"இதன் வெளிக்கூடு நிரம்பியுள்ளது, எனவே இது அரிதாகவே வினைபுரிகிறது: இது ஒரு மந்த வாயு.","sw.sMetal1":"இது தன் வெளி எலக்ட்ரான்களை (எண்ணிக்கை {n}) எளிதாகக் கொடுத்துவிடும், எனவே இது வினைபுரியும் உலோகம்.","sw.sMetal":"இது தன் வெளி எலக்ட்ரான்களை (எண்ணிக்கை {n}) எளிதாகக் கொடுத்துவிடும், எனவே இது வினைபுரியும் உலோகம்.","sw.halo":"வெளிக்கூட்டை நிரப்ப இதற்கு இன்னும் 1 எலக்ட்ரான் போதும், எனவே அது ஆர்வத்துடன் ஒன்றைப் பிடித்துக்கொள்கிறது.","sw.hyd":"ஹைட்ரஜனுக்கு 1 எலக்ட்ரான் மட்டுமே: அதைப் பகிரலாம், ஒன்றைப் பெறலாம் அல்லது இழக்கலாம்.","sw.out1":"இதன் 1 வெளி எலக்ட்ரான் இது எப்படி வினைபுரியும் என்பதைத் தீர்மானிக்கிறது.","sw.out1d":"இதன் 1 வெளி எலக்ட்ரான் இது எப்படி வினைபுரியும் என்பதைத் தீர்மானிக்கிறது: இரும்பு, செம்பு போல இது ஒரு இடைநிலை உலோகம்.","sw.out":"இதன் வெளி எலக்ட்ரான்கள் ({n}) இது எப்படி வினைபுரியும் என்பதைத் தீர்மானிக்கின்றன.","sw.outd":"இதன் வெளி எலக்ட்ரான்கள் ({n}) இது எப்படி வினைபுரியும் என்பதைத் தீர்மானிக்கின்றன: இரும்பு, செம்பு போல இது ஒரு இடைநிலை உலோகம்.","sw.tryDown":"முயன்று பார்: அணு எண்ணை ஒன்று குறைத்து, கடைசி எலக்ட்ரான் பெட்டிகளிலிருந்து வெளியேறுவதைப் பார்.","sw.tryUp":"முயன்று பார்: அணு எண்ணை ஒன்று கூட்டி, அடுத்த எலக்ட்ரான் பெட்டிகளில் விழுவதைப் பார்.",
  "name":"எலக்ட்ரான் அமைப்பு (கூடுகள், துணைக்கூடுகள்)",
  "fsub":"ஆற்றல் வரிசையில் நிரப்புதல் · s துணைக்கூட்டில் 2, p இல் 6, d இல் 10 எலக்ட்ரான்கள்",
  "idea":"எலக்ட்ரான்கள் முதலில் மிகக் குறைந்த ஆற்றல் உள்ள ஆர்பிட்டால்களை நிரப்புகின்றன (ஆஃபா தத்துவம்), ஒரு ஆர்பிட்டாலில் எதிர்ச் சுழற்சியுடன் அதிகபட்சம் 2 (பௌலி), இணைவதற்கு முன் ஒவ்வொரு பெட்டியிலும் ஒவ்வொன்றாகப் பரவுகின்றன (ஹுண்ட்). வெளிக்கூட்டு எலக்ட்ரான்களே தனிமம் எப்படி வினைபுரியும் என்பதைத் தீர்மானிக்கின்றன.",
  "p.Z":"அணு எண் Z",
  "ex.streetlight":"🏙️ சோடியம் தெருவிளக்கு","ex.neon":"🪧 நியான் விளம்பரப் பலகை","ex.copper":"🔌 தாமிரக் கம்பி","ex.pool":"🏊 நீச்சல் குள நீரில் குளோரின்",
  "v.el":"தனிமம்","v.conf":"அமைப்பு","v.core":"சுருக்க வடிவம்","v.shells":"ஒவ்வொரு கூட்டிலும் எலக்ட்ரான்கள்","v.val":"வெளிக்கூட்டு எலக்ட்ரான்கள்","v.pg":"தொடர் · தொகுதி","v.pgv":"தொடர் {p}, தொகுதி {g}","v.blk":"வகை","v.unp":"இணையாகாத எலக்ட்ரான்கள்",
  "t1":"Z = {Z}: {el} இல் {Z} எலக்ட்ரான்கள் உள்ளன. குறைந்த ஆற்றலிலிருந்து நிரப்பினால் {conf} கிடைக்கிறது.",
  "t2":"K, L, M, N கூடுகளில் {sh} எலக்ட்ரான்கள். வெளிக்கூட்டில் {v} எலக்ட்ரான்கள், எனவே {el} தொடர் {p}, தொகுதி {g} இல் ({b}-வகை) உள்ளது; இணையாகாத எலக்ட்ரான்கள் {u}.",
  "t2x":"விதிவிலக்கு: பாதி நிரம்பிய (3d⁵) அல்லது முழுதும் நிரம்பிய (3d¹⁰) தொகுப்பு கூடுதல் நிலைப்புத்தன்மை உடையது, எனவே ஒரு 4s எலக்ட்ரான் 3d க்குச் செல்கிறது.",
  "t3":"கேளுங்கள்: 3d க்கு முன் 4s ஏன் நிரம்புகிறது? (இந்த அணுக்களில் 4s இன் ஆற்றல் சற்றுக் குறைவு, எனவே அது முதலில் நிரம்பும்; பிறகு 3d.)",
  "t4.streetlight":"சோடியத்தில் ஒரு வெளி எலக்ட்ரான் (3s¹) உள்ளது. தெருவிளக்கில் மின்னோட்டம் அதை 3p க்கு உயர்த்துகிறது; திரும்பக் கீழிறங்கும்போது சுமார் 589 nm மஞ்சள் ஒளி வெளிவருகிறது.",
  "t4.neon":"நியானின் கூடுகள் முழுதும் நிரம்பியவை (2, 8), எனவே அது வினைபுரியாது. பலகையில் மின்னோட்டம் அதன் எலக்ட்ரான்களைத் தூண்டுகிறது; அவை திரும்பும்போது சிவப்பு-ஆரஞ்சு நிறத்தில் ஒளிர்கின்றன.",
  "t4.copper":"தாமிரம் ஒரு விதிவிலக்கு: 3d¹⁰ 4s¹. தளர்வாகப் பிணைந்த அந்த ஒற்றை 4s எலக்ட்ரான் உலோகத்தினுள் எளிதாக நகர்கிறது; தாமிரக் கம்பிகள் மின்சாரத்தை நன்றாகக் கடத்த இது ஒரு காரணம்.",
  "t4.pool":"குளோரினில் 7 வெளி எலக்ட்ரான்கள் (3s² 3p⁵) உள்ளன, அதற்கு இன்னும் ஒன்று தேவை, எனவே அது நுண்ணுயிரிகளின் மூலக்கூறுகளிலிருந்து எலக்ட்ரான்களை இழுக்கிறது. அதனால்தான் குளோரின் சேர்மங்கள் நீச்சல் குள நீரைக் கிருமி நீக்குகின்றன.",
  "c.boxes":"ஆர்பிட்டால் பெட்டிகள்","c.energy":"ஆற்றல்","c.shells":"கூடுகள்",
  "c.streetlight":"மஞ்சள் ஒளி, 589 nm","c.neon":"சிவப்பு-ஆரஞ்சு ஒளிர்வு","c.copper":"4s¹ எலக்ட்ரான் பாய்கிறது","c.pool":"இன்னும் 1 e⁻ தேவை",
  "q1":"பலகையில்: {el} இன் Z = {Z}. அதன் எலக்ட்ரான் அமைப்பையும் ஒவ்வொரு கூட்டிலுமுள்ள எலக்ட்ரான்களின் எண்ணிக்கையையும் எழுதுக.",
  "s1a":"{Z} எலக்ட்ரான்களை இந்த வரிசையில் நிரப்புக: s இல் 2, p இல் 6, d இல் 10",
  "q2":"ஒரு தனிமத்தின் Z = {Z}. அதன் வெளிக்கூட்டில் எத்தனை எலக்ட்ரான்கள், அது எந்தத் தொடர், எந்தத் தொகுதியில் உள்ளது?",
  "s2b":"கூடுகள்: {sh} → வெளிக்கூட்டில் {v}",
  "a2":"{v} வெளி எலக்ட்ரான்கள், தொடர் {p}, தொகுதி {g}",
  "q3":"ஓர் அணுவின் அமைப்பு {c}. அதன் அணு எண் என்ன, அது எந்தத் தனிமம்?",
  "q4":"{el} (Z = {Z}) இல் எத்தனை இணையாகாத எலக்ட்ரான்கள் உள்ளன?",
  "s4a":"ஹுண்ட் விதி: இணைவதற்கு முன் ஒவ்வொரு பெட்டியிலும் ஓர் எலக்ட்ரான்",
  "a4":"{u} இணையாகாத எலக்ட்ரான்கள்",
  "und.el":"{el}: Z = {Z}"
 },
 kn:{
   "sw.st_streetlight":"ಸೋಡಿಯಂ ಬೀದಿದೀಪಗಳು ಕಿತ್ತಳೆ ಬಣ್ಣದಲ್ಲಿ ಹೊಳೆಯುತ್ತವೆ.","sw.st_neon":"ನಿಯಾನ್ ಫಲಕಗಳು ಕೆಂಪಾಗಿ ಹೊಳೆಯುತ್ತವೆ.","sw.st_copper":"ತಾಮ್ರದ ತಂತಿ ವಿದ್ಯುತ್ ಸಾಗಿಸುತ್ತದೆ.","sw.st_pool":"ಕ್ಲೋರಿನ್ ಈಜುಕೊಳದ ನೀರನ್ನು ಸ್ವಚ್ಛವಾಗಿಡುತ್ತದೆ.","sw.on1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: ಧಾತು ಸಂಖ್ಯೆ {Z}, <b>{sym}</b>, ಆದ್ದರಿಂದ ಪ್ರತಿ ಪರಮಾಣುವಿನಲ್ಲಿರುವ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು: {Z} (ಕೇಂದ್ರದ ಸುತ್ತ ಇರುವ ಸಣ್ಣ ಋಣ ಕಣಗಳು).","sw.on":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: ಧಾತು ಸಂಖ್ಯೆ {Z}, <b>{sym}</b>, ಆದ್ದರಿಂದ ಪ್ರತಿ ಪರಮಾಣುವಿನಲ್ಲಿರುವ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು: {Z} (ಕೇಂದ್ರದ ಸುತ್ತ ಇರುವ ಸಣ್ಣ ಋಣ ಕಣಗಳು).","sw.rooms":"ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು <b>ಕವಚಗಳು</b> ಎಂಬ ಪದರಗಳಲ್ಲಿ ವಾಸಿಸುತ್ತವೆ; ಅವು <b>ಉಪಕವಚಗಳು</b> ಎಂಬ ಸಣ್ಣ ಕೋಣೆಗಳಾಗಿ ವಿಂಗಡಣೆಯಾಗಿವೆ: s ಕೋಣೆಯಲ್ಲಿ 2, p ಯಲ್ಲಿ 6, d ಯಲ್ಲಿ 10 ಹಿಡಿಸುತ್ತವೆ. ಮುಂದಿನ ಸಾಲಿನಿಂದ ಆಸನ ತುಂಬುವಂತೆ, ಅವು ಮೊದಲು ಅತಿ ಕಡಿಮೆ ಶಕ್ತಿಯ ಕೋಣೆಗಳನ್ನು ತುಂಬುತ್ತವೆ.","sw.fill":"ಆ ಕ್ರಮದಲ್ಲಿ ತುಂಬಿದರೆ ಸಿಗುವುದು <b>{conf}</b> (ಮೇಲೆ ಏರಿದ ಸಣ್ಣ ಸಂಖ್ಯೆ = ಪ್ರತಿ ಕೋಣೆಯಲ್ಲಿ ಎಷ್ಟು ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು).","sw.exc":"ಇದು ವಿಶೇಷ ಸಂದರ್ಭ: ಅರ್ಧ ತುಂಬಿದ ಅಥವಾ ಪೂರ್ತಿ ತುಂಬಿದ d ಕೋಣೆ ಹೆಚ್ಚು ಸ್ಥಿರ, ಆದ್ದರಿಂದ ಒಂದು ಇಲೆಕ್ಟ್ರಾನ್ 4s ನಿಂದ 3d ಗೆ ಹೋಗುತ್ತದೆ.","sw.shells1":"ಕವಚವಾರು ಅದು {sh}, ಆದ್ದರಿಂದ ಹೊರಕವಚದಲ್ಲಿ <b>{n}</b> ಇಲೆಕ್ಟ್ರಾನ್ ಇದೆ. ಹೀಗಾಗಿ ಧಾತು {sym}: ಆವರ್ತ {per} (ಅದರ ಅಡ್ಡಸಾಲು), ಗುಂಪು {grp} (ಅದರ ಕಂಬಸಾಲು), ಖಂಡ: {blk}.","sw.shells":"ಕವಚವಾರು ಅದು {sh}, ಆದ್ದರಿಂದ ಹೊರಕವಚದಲ್ಲಿ <b>{n}</b> ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ. ಹೀಗಾಗಿ ಧಾತು {sym}: ಆವರ್ತ {per} (ಅದರ ಅಡ್ಡಸಾಲು), ಗುಂಪು {grp} (ಅದರ ಕಂಬಸಾಲು), ಖಂಡ: {blk}.","sw.noble":"ಇದರ ಹೊರಕವಚ ತುಂಬಿದೆ, ಆದ್ದರಿಂದ ಇದು ಬಹುತೇಕ ಕ್ರಿಯೆ ನಡೆಸುವುದಿಲ್ಲ: ಇದು ಒಂದು ಜಡ ಅನಿಲ.","sw.sMetal1":"ಇದು ತನ್ನ ಹೊರ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು (ಸಂಖ್ಯೆ {n}) ಸುಲಭವಾಗಿ ಕೊಟ್ಟುಬಿಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಇದು ಕ್ರಿಯಾಶೀಲ ಲೋಹ.","sw.sMetal":"ಇದು ತನ್ನ ಹೊರ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು (ಸಂಖ್ಯೆ {n}) ಸುಲಭವಾಗಿ ಕೊಟ್ಟುಬಿಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಇದು ಕ್ರಿಯಾಶೀಲ ಲೋಹ.","sw.halo":"ಹೊರಕವಚ ತುಂಬಲು ಇದಕ್ಕೆ ಇನ್ನು 1 ಇಲೆಕ್ಟ್ರಾನ್ ಸಾಕು, ಆದ್ದರಿಂದ ಅದು ಉತ್ಸಾಹದಿಂದ ಒಂದನ್ನು ಹಿಡಿದುಕೊಳ್ಳುತ್ತದೆ.","sw.hyd":"ಹೈಡ್ರೋಜನ್‌ಗೆ 1 ಇಲೆಕ್ಟ್ರಾನ್ ಮಾತ್ರ: ಅದು ಅದನ್ನು ಹಂಚಿಕೊಳ್ಳಬಹುದು, ಒಂದನ್ನು ಪಡೆಯಬಹುದು ಅಥವಾ ಕಳೆದುಕೊಳ್ಳಬಹುದು.","sw.out1":"ಇದರ 1 ಹೊರ ಇಲೆಕ್ಟ್ರಾನ್ ಇದು ಹೇಗೆ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ.","sw.out1d":"ಇದರ 1 ಹೊರ ಇಲೆಕ್ಟ್ರಾನ್ ಇದು ಹೇಗೆ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ: ಕಬ್ಬಿಣ, ತಾಮ್ರದಂತೆ ಇದು ಒಂದು ಸಂಕ್ರಮಣ ಲೋಹ.","sw.out":"ಇದರ ಹೊರ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ({n}) ಇದು ಹೇಗೆ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತವೆ.","sw.outd":"ಇದರ ಹೊರ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ({n}) ಇದು ಹೇಗೆ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತವೆ: ಕಬ್ಬಿಣ, ತಾಮ್ರದಂತೆ ಇದು ಒಂದು ಸಂಕ್ರಮಣ ಲೋಹ.","sw.tryDown":"ಪ್ರಯತ್ನಿಸು: ಪರಮಾಣು ಸಂಖ್ಯೆಯನ್ನು ಒಂದು ಕಡಿಮೆ ಮಾಡಿ, ಕೊನೆಯ ಇಲೆಕ್ಟ್ರಾನ್ ಪೆಟ್ಟಿಗೆಗಳಿಂದ ಹೊರಡುವುದನ್ನು ನೋಡು.","sw.tryUp":"ಪ್ರಯತ್ನಿಸು: ಪರಮಾಣು ಸಂಖ್ಯೆಯನ್ನು ಒಂದು ಹೆಚ್ಚಿಸಿ, ಮುಂದಿನ ಇಲೆಕ್ಟ್ರಾನ್ ಪೆಟ್ಟಿಗೆಗಳಿಗೆ ಬೀಳುವುದನ್ನು ನೋಡು.",
  "name":"ಇಲೆಕ್ಟ್ರಾನ್ ವಿನ್ಯಾಸ (ಕವಚಗಳು ಮತ್ತು ಉಪಕವಚಗಳು)",
  "fsub":"ಶಕ್ತಿಯ ಕ್ರಮದಲ್ಲಿ ತುಂಬುವುದು · s ಉಪಕವಚದಲ್ಲಿ 2, p ಯಲ್ಲಿ 6, d ಯಲ್ಲಿ 10 ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು",
  "idea":"ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಮೊದಲು ಅತಿ ಕಡಿಮೆ ಶಕ್ತಿಯ ಕಕ್ಷಕಗಳನ್ನು ತುಂಬುತ್ತವೆ (ಆಫ್‌ಬೌ ತತ್ವ), ಒಂದು ಕಕ್ಷಕದಲ್ಲಿ ವಿರುದ್ಧ ಗಿರಕಿಯೊಂದಿಗೆ ಗರಿಷ್ಠ 2 (ಪೌಲಿ), ಜೋಡಿಯಾಗುವ ಮೊದಲು ಪ್ರತಿ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಒಂದೊಂದಾಗಿ ಹರಡುತ್ತವೆ (ಹುಂಡ್). ಹೊರಕವಚದ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳೇ ಧಾತು ಹೇಗೆ ವರ್ತಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತವೆ.",
  "p.Z":"ಪರಮಾಣು ಸಂಖ್ಯೆ Z",
  "ex.streetlight":"🏙️ ಸೋಡಿಯಂ ಬೀದಿ ದೀಪ","ex.neon":"🪧 ನಿಯಾನ್ ಫಲಕ","ex.copper":"🔌 ತಾಮ್ರದ ತಂತಿ","ex.pool":"🏊 ಈಜುಕೊಳದ ನೀರಿನಲ್ಲಿ ಕ್ಲೋರಿನ್",
  "v.el":"ಧಾತು","v.conf":"ವಿನ್ಯಾಸ","v.core":"ಸಂಕ್ಷಿಪ್ತ ರೂಪ","v.shells":"ಪ್ರತಿ ಕವಚದ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು","v.val":"ಹೊರಕವಚದ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು","v.pg":"ಆವರ್ತ · ಗುಂಪು","v.pgv":"ಆವರ್ತ {p}, ಗುಂಪು {g}","v.blk":"ಖಂಡ","v.unp":"ಜೋಡಿಯಾಗದ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು",
  "t1":"Z = {Z}: {el} ನಲ್ಲಿ {Z} ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ. ಕಡಿಮೆ ಶಕ್ತಿಯಿಂದ ತುಂಬಿದರೆ {conf} ಸಿಗುತ್ತದೆ.",
  "t2":"K, L, M, N ಕವಚಗಳಲ್ಲಿ {sh} ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು. ಹೊರಕವಚದಲ್ಲಿ {v} ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು, ಆದ್ದರಿಂದ {el} ಆವರ್ತ {p}, ಗುಂಪು {g} ({b}-ಖಂಡ) ದಲ್ಲಿದೆ; ಜೋಡಿಯಾಗದ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು {u}.",
  "t2x":"ಅಪವಾದ: ಅರ್ಧ ತುಂಬಿದ (3d⁵) ಅಥವಾ ಪೂರ್ಣ ತುಂಬಿದ (3d¹⁰) ಗುಂಪು ಹೆಚ್ಚು ಸ್ಥಿರ, ಆದ್ದರಿಂದ ಒಂದು 4s ಇಲೆಕ್ಟ್ರಾನ್ 3d ಗೆ ಹೋಗುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: 3d ಗಿಂತ ಮೊದಲು 4s ಏಕೆ ತುಂಬುತ್ತದೆ? (ಈ ಪರಮಾಣುಗಳಲ್ಲಿ 4s ನ ಶಕ್ತಿ ಸ್ವಲ್ಪ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಅದು ಮೊದಲು ತುಂಬುತ್ತದೆ; ನಂತರ 3d.)",
  "t4.streetlight":"ಸೋಡಿಯಂನಲ್ಲಿ ಒಂದು ಹೊರ ಇಲೆಕ್ಟ್ರಾನ್ (3s¹) ಇದೆ. ಬೀದಿ ದೀಪದಲ್ಲಿ ವಿದ್ಯುತ್ ಪ್ರವಾಹ ಅದನ್ನು 3p ಗೆ ಏರಿಸುತ್ತದೆ; ಹಿಂದಕ್ಕೆ ಇಳಿಯುವಾಗ ಸುಮಾರು 589 nm ಹಳದಿ ಬೆಳಕು ಹೊರಬರುತ್ತದೆ.",
  "t4.neon":"ನಿಯಾನ್‌ನ ಕವಚಗಳು ಪೂರ್ಣ ತುಂಬಿವೆ (2, 8), ಆದ್ದರಿಂದ ಅದು ವರ್ತಿಸುವುದಿಲ್ಲ. ಫಲಕದಲ್ಲಿ ವಿದ್ಯುತ್ ಅದರ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಉದ್ರೇಕಿಸುತ್ತದೆ; ಅವು ಹಿಂದಿರುಗುವಾಗ ಕೆಂಪು-ಕಿತ್ತಳೆ ಬಣ್ಣದಲ್ಲಿ ಹೊಳೆಯುತ್ತವೆ.",
  "t4.copper":"ತಾಮ್ರ ಒಂದು ಅಪವಾದ: 3d¹⁰ 4s¹. ಸಡಿಲವಾಗಿ ಹಿಡಿದಿರುವ ಆ ಒಂದೇ 4s ಇಲೆಕ್ಟ್ರಾನ್ ಲೋಹದೊಳಗೆ ಸುಲಭವಾಗಿ ಚಲಿಸುತ್ತದೆ; ತಾಮ್ರದ ತಂತಿಗಳು ವಿದ್ಯುತ್ತನ್ನು ಚೆನ್ನಾಗಿ ಸಾಗಿಸಲು ಇದು ಒಂದು ಕಾರಣ.",
  "t4.pool":"ಕ್ಲೋರಿನ್‌ನಲ್ಲಿ 7 ಹೊರ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ (3s² 3p⁵), ಅದಕ್ಕೆ ಇನ್ನೊಂದು ಬೇಕು, ಆದ್ದರಿಂದ ಅದು ರೋಗಾಣುಗಳ ಅಣುಗಳಿಂದ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಎಳೆದುಕೊಳ್ಳುತ್ತದೆ. ಅದಕ್ಕಾಗಿಯೇ ಕ್ಲೋರಿನ್ ಸಂಯುಕ್ತಗಳು ಈಜುಕೊಳದ ನೀರನ್ನು ರೋಗಾಣುಮುಕ್ತಗೊಳಿಸುತ್ತವೆ.",
  "c.boxes":"ಕಕ್ಷಕ ಪೆಟ್ಟಿಗೆಗಳು","c.energy":"ಶಕ್ತಿ","c.shells":"ಕವಚಗಳು",
  "c.streetlight":"ಹಳದಿ ಬೆಳಕು, 589 nm","c.neon":"ಕೆಂಪು-ಕಿತ್ತಳೆ ಹೊಳಪು","c.copper":"4s¹ ಇಲೆಕ್ಟ್ರಾನ್ ಹರಿಯುತ್ತದೆ","c.pool":"ಇನ್ನೂ 1 e⁻ ಬೇಕು",
  "q1":"ಫಲಕದಲ್ಲಿ: {el} ನ Z = {Z}. ಅದರ ಇಲೆಕ್ಟ್ರಾನ್ ವಿನ್ಯಾಸ ಮತ್ತು ಪ್ರತಿ ಕವಚದ ಇಲೆಕ್ಟ್ರಾನ್ ಸಂಖ್ಯೆಯನ್ನು ಬರೆಯಿರಿ.",
  "s1a":"{Z} ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಈ ಕ್ರಮದಲ್ಲಿ ತುಂಬಿ: s ನಲ್ಲಿ 2, p ಯಲ್ಲಿ 6, d ಯಲ್ಲಿ 10",
  "q2":"ಒಂದು ಧಾತುವಿನ Z = {Z}. ಅದರ ಹೊರಕವಚದಲ್ಲಿ ಎಷ್ಟು ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ, ಅದು ಯಾವ ಆವರ್ತ ಮತ್ತು ಗುಂಪಿನಲ್ಲಿದೆ?",
  "s2b":"ಕವಚಗಳು: {sh} → ಹೊರಕವಚದಲ್ಲಿ {v}",
  "a2":"{v} ಹೊರ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು, ಆವರ್ತ {p}, ಗುಂಪು {g}",
  "q3":"ಒಂದು ಪರಮಾಣುವಿನ ವಿನ್ಯಾಸ {c}. ಅದರ ಪರಮಾಣು ಸಂಖ್ಯೆ ಎಷ್ಟು, ಅದು ಯಾವ ಧಾತು?",
  "q4":"{el} (Z = {Z}) ನಲ್ಲಿ ಎಷ್ಟು ಜೋಡಿಯಾಗದ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ?",
  "s4a":"ಹುಂಡ್ ನಿಯಮ: ಜೋಡಿ ಮಾಡುವ ಮೊದಲು ಪ್ರತಿ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಒಂದು ಇಲೆಕ್ಟ್ರಾನ್",
  "a4":"{u} ಜೋಡಿಯಾಗದ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು",
  "und.el":"{el}: Z = {Z}"
 }
},
kw:{
  en:{law:["electron configuration","electronic configuration","electron arrangement","orbital diagram","subshell","sub-shell","aufbau","hund's rule","pauli","spdf","orbital filling","noble gas core"],
    ex:{streetlight:["streetlight","street light","street lamp","sodium lamp","sodium vapour","sodium vapor"],neon:["neon sign","neon light","neon"],copper:["copper wire"],pool:["swimming pool","pool water","chlorine"]},
    param:{Z:["atomic"]},ec:["electron configuration","electronic configuration","electron arrangement","subshell","aufbau","orbital diagram","orbital box"],
    el:{e1:["hydrogen"],e2:["helium"],e3:["lithium"],e4:["beryllium"],e5:["boron"],e6:["carbon"],e7:["nitrogen"],e8:["oxygen"],e9:["fluorine"],e10:["neon"],e11:["sodium"],e12:["magnesium"],e13:["aluminium","aluminum"],e14:["silicon"],e15:["phosphorus"],e16:["sulphur","sulfur"],e17:["chlorine"],e18:["argon"],e19:["potassium"],e20:["calcium"],e21:["scandium"],e22:["titanium"],e23:["vanadium"],e24:["chromium"],e25:["manganese"],e26:[" iron"],e27:["cobalt"],e28:["nickel"],e29:["copper"],e30:["zinc"],e31:["gallium"],e32:["germanium"],e33:["arsenic"],e34:["selenium"],e35:["bromine"],e36:["krypton"]}},
  es:{law:["configuración electrónica","diagrama de orbitales","subnivel","principio de aufbau","regla de hund","orbitales"],
    ex:{streetlight:["farola","lámpara de sodio","alumbrado"],neon:["letrero de neón","neón"],copper:["cable de cobre","alambre de cobre"],pool:["piscina","alberca","cloro"]},
    param:{Z:["atómico"]},ec:["configuración electrónica","subnivel","diagrama de orbitales","orbitales"],
    el:{e1:["hidrógeno"],e2:["helio"],e6:["carbono"],e7:["nitrógeno"],e8:["oxígeno"],e10:["neón"],e11:["sodio"],e12:["magnesio"],e13:["aluminio"],e17:["cloro"],e18:["argón"],e19:["potasio"],e20:["calcio"],e26:["hierro"],e29:["cobre"],e30:["cinc","zinc"]}},
  hi:{law:["इलेक्ट्रॉनिक विन्यास","इलेक्ट्रॉन विन्यास","उपकोश","कक्षक","आफबाऊ","हुंड"],
    ex:{streetlight:["स्ट्रीट लाइट","सड़क की बत्ती","सोडियम लैंप"],neon:["नियॉन साइन","नियॉन"],copper:["तांबे का तार","तांबे के तार"],pool:["तरणताल","स्विमिंग पूल","क्लोरीन"]},
    param:{Z:["परमाणु क्रमांक"]},ec:["इलेक्ट्रॉनिक विन्यास","इलेक्ट्रॉन विन्यास","उपकोश","कक्षक","आफबाऊ"],
    el:{e1:["हाइड्रोजन"],e2:["हीलियम"],e6:["कार्बन"],e7:["नाइट्रोजन"],e8:["ऑक्सीजन"],e10:["नियॉन"],e11:["सोडियम"],e12:["मैग्नीशियम"],e13:["ऐलुमिनियम","एल्युमिनियम"],e17:["क्लोरीन"],e18:["आर्गन"],e19:["पोटैशियम"],e20:["कैल्शियम"],e26:["लोहा","लोहे"],e29:["तांबा","तांबे","कॉपर"],e30:["जस्ता","जिंक"]}},
  te:{law:["ఎలక్ట్రాన్ విన్యాస","ఉపకక్ష్య","ఆర్బిటాల్","ఆఫ్‌బౌ","హుండ్"],
    ex:{streetlight:["వీధి దీప","సోడియం దీప"],neon:["నియాన్ సైన్","నియాన్"],copper:["రాగి తీగ"],pool:["ఈత కొలను","స్విమ్మింగ్ పూల్","క్లోరిన్"]},
    param:{Z:["పరమాణు సంఖ్య"]},ec:["ఎలక్ట్రాన్ విన్యాస","ఉపకక్ష్య","ఆర్బిటాల్","ఆఫ్‌బౌ"],
    el:{e1:["హైడ్రోజన్"],e2:["హీలియం"],e6:["కార్బన్"],e7:["నైట్రోజన్"],e8:["ఆక్సిజన్"],e10:["నియాన్"],e11:["సోడియం"],e12:["మెగ్నీషియం"],e13:["అల్యూమినియం"],e17:["క్లోరిన్"],e18:["ఆర్గాన్"],e19:["పొటాషియం"],e20:["కాల్షియం"],e26:["ఇనుము"],e29:["రాగి"],e30:["జింక్"]}},
  ta:{law:["எலக்ட்ரான் அமைப்பு","துணைக்கூடு","ஆர்பிட்டால்","ஆஃபா","ஹுண்ட்"],
    ex:{streetlight:["தெருவிளக்கு","தெரு விளக்கு","சோடியம் விளக்கு"],neon:["நியான் விளம்பர","நியான்"],copper:["தாமிரக் கம்பி","செப்புக் கம்பி"],pool:["நீச்சல் குள","குளோரின்"]},
    param:{Z:["அணு எண்"]},ec:["எலக்ட்ரான் அமைப்பு","துணைக்கூடு","ஆர்பிட்டால்","ஆஃபா"],
    el:{e1:["ஹைட்ரஜன்"],e2:["ஹீலியம்"],e6:["கார்பன்"],e7:["நைட்ரஜன்"],e8:["ஆக்ஸிஜன்"],e10:["நியான்"],e11:["சோடிய"],e12:["மெக்னீசிய"],e13:["அலுமினிய"],e17:["குளோரின்"],e18:["ஆர்கான்"],e19:["பொட்டாசிய"],e20:["கால்சிய"],e26:["இரும்பு"],e29:["தாமிர","செம்பு"],e30:["துத்தநாக"]}},
  kn:{law:["ಇಲೆಕ್ಟ್ರಾನ್ ವಿನ್ಯಾಸ","ಎಲೆಕ್ಟ್ರಾನ್ ವಿನ್ಯಾಸ","ಉಪಕವಚ","ಕಕ್ಷಕ","ಆಫ್‌ಬೌ","ಹುಂಡ್"],
    ex:{streetlight:["ಬೀದಿ ದೀಪ","ಸೋಡಿಯಂ ದೀಪ"],neon:["ನಿಯಾನ್ ಫಲಕ","ನಿಯಾನ್"],copper:["ತಾಮ್ರದ ತಂತಿ"],pool:["ಈಜುಕೊಳ","ಕ್ಲೋರಿನ್"]},
    param:{Z:["ಪರಮಾಣು ಸಂಖ್ಯೆ"]},ec:["ಇಲೆಕ್ಟ್ರಾನ್ ವಿನ್ಯಾಸ","ಎಲೆಕ್ಟ್ರಾನ್ ವಿನ್ಯಾಸ","ಉಪಕವಚ","ಕಕ್ಷಕ","ಆಫ್‌ಬೌ"],
    el:{e1:["ಹೈಡ್ರೋಜನ್"],e2:["ಹೀಲಿಯಂ"],e6:["ಇಂಗಾಲ","ಕಾರ್ಬನ್"],e7:["ಸಾರಜನಕ","ನೈಟ್ರೋಜನ್"],e8:["ಆಮ್ಲಜನಕ","ಆಕ್ಸಿಜನ್"],e10:["ನಿಯಾನ್"],e11:["ಸೋಡಿಯಂ"],e12:["ಮೆಗ್ನೀಸಿಯಮ್"],e13:["ಅಲ್ಯೂಮಿನಿಯಂ"],e17:["ಕ್ಲೋರಿನ್"],e18:["ಆರ್ಗಾನ್"],e19:["ಪೊಟ್ಯಾಸಿಯಮ್"],e20:["ಕ್ಯಾಲ್ಸಿಯಂ"],e26:["ಕಬ್ಬಿಣ"],e29:["ತಾಮ್ರ"],e30:["ಸತು"]}}
}
});
})(window.TB);
