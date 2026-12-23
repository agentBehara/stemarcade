// Conductance & Kohlrausch's Law — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='conductance', tx=TB.tr(ID);
// strong: Λm = Λ°m − A√c (Kohlrausch); weak: α from Ka (Ostwald), Λm = αΛ°m; κ = Λm·c ÷ 1000 (S/cm); G = κ ÷ G*; R = 1 ÷ G
const J='⁠', jf=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+J).replace(/\bmol\b/g,'m'+J+'ol');   // word joiner: formulas, not English words
const fixJ=o=>{ Object.values(o).forEach(L=>Object.keys(L).forEach(k=>{ L[k]=jf(L[k]); })); return o; };
const UL=jf('S cm² mol⁻¹'), num=(v,d)=>isFinite(+v)?+v:d;
const EL=[jf('KCl'),jf('NaCl'),jf('HCl'),jf('CH₃COOH')], EID=['kcl','nacl','hcl','ac'];
const D=[{L0:149.9,A:86},{L0:126.4,A:80},{L0:426.2,A:150},{L0:390.5,Ka:1.8e-5}];
function calc(p){ let i=EL.indexOf(p.el); if(i<0) i=0; const d=D[i], c=clamp(num(p.c,0.01),0.0005,0.1), k=clamp(num(p.k,1),0.2,2), weak=!!d.Ka;
  const a=weak?(-d.Ka+Math.sqrt(d.Ka*d.Ka+4*d.Ka*c))/(2*c):1, L=weak?a*d.L0:Math.max(d.L0-d.A*Math.sqrt(c),0.5*d.L0);
  const kap=L*c/1000, G=kap/k, R=1/G;
  return {i,el:EL[i],eid:EID[i],L0:d.L0,A:d.A||0,Ka:d.Ka||0,weak,c,k,a,L,kap,us:kap*1e6,G,R}; }
const kfmt=us=>us>=1000?fmt(us/1000,2)+' mS/cm':fmt(us,us<10?2:1)+' μS/cm';
const rfmt=R=>R>=1000?fmt(R/1000,2)+' kΩ':fmt(R,1)+' Ω';
const Lam=(d,c)=>d.Ka?(-d.Ka+Math.sqrt(d.Ka*d.Ka+4*d.Ka*c))/(2*c)*d.L0:Math.max(d.L0-d.A*Math.sqrt(c),0.5*d.L0);
const after=(x,n)=>x.raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,'');
TB.topic({
id:ID, subj:'chem', ord:71, short:"Λm = Λ°m − A√c",
hint:[],
route:[{re:'kohlrau|molar conduct|limiting molar|cell constant|electrolytic conduct|(conductivity|conductance) of (the |a )?(water|solution|tap|distilled|acid|vinegar|electrolyte|salt|kcl|nacl|hcl)|strong electrolyte|weak electrolyte|conductivity (meter|cell)|conductividad molar|conductancia|constante de (la )?celda|electrolito (fuerte|débil)|\\d\\s*(μ|µ|u|m)s\\s*/\\s*cm', kw:'kc', s:14},{re:'\\d\\s*(m|mm)\\s+kcl\\b|kcl (solution|standard)|kohlrau|molar conduct|conductividad molar', kw:'k2', s:24}],   // beats Electrolysis, Metals ("conductivity"), Water Purification, Titration (vinegar)
formula:'κ = G × G* · Λm = κ × 1000 ÷ c · Λm = Λ°m − A√c (strong) · Λ°m = λ°₊ + λ°₋',
params:{ el:{l:'p.el',choice:EL}, c:{l:'p.c',u:'M',min:0.0005,max:0.1,step:0.0005}, k:{l:'p.k',u:'cm⁻¹',min:0.2,max:2,step:0.1} },
examples:[
  {id:'tap',set:{el:EL[1],c:0.002,k:1}},
  {id:'battery',set:{el:EL[2],c:0.05,k:1}},
  {id:'vinegar',set:{el:EL[3],c:0.05,k:1}},
  {id:'meter',set:{el:EL[0],c:0.01,k:1}}
],
calc,
vals(p,r,ex){ return [[tx('v.el'),r.el+' ('+tx('el.'+r.eid)+')'],['c',fmt(r.c,4)+' M'],['Λm',fmt(r.L,1)+' '+UL],['Λ°m',fmt(r.L0,1)+' '+UL],
  [tx('v.a'),fmt(r.a*100,r.weak?2:0)+' %'],['κ',kfmt(r.us)],['G*',fmt(r.k,1)+' cm⁻¹'],[tx('v.G'),fmt(r.G*1000,3)+' mS'],[tx('v.R'),rfmt(r.R)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), nm=S('n'+r.i), home={tap:1,battery:2,vinegar:3,meter:0}[ex.id], at=home===r.i;
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and formulas are filled in with {placeholders}.
  out.push((at?S('st_'+ex.id)+' ':'')+S(r.c<0.01?'boardMilli':'boardM',{nm,el:r.el,c:r.c<0.01?fmt(r.c*1000,1):fmt(r.c,3),k:fmt(r.k,1)}));
  out.push(S('idea'));
  out.push(r.weak?S('weak',{a:fmt(r.a*100,2)}):S('strong'+r.i));
  out.push(S(r.us>=1000?'kapM':'kapU',{k:kfmt(r.us),R:rfmt(r.R),u:r.us>=1000?'mS':'μS'}));
  out.push(S(r.weak?'diluteWeak':'dilute'));
  if(at&&ex.id==='meter') out.push(S('meterT'));
  if(at&&ex.id==='tap') out.push(S('tapT'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{el:r.el,c:fmt(r.c,4),L:fmt(r.L,1),k:kfmt(r.us)}),
  r.weak?tx('t2w',{a:fmt(r.a*100,2),L0:fmt(r.L0,1)}):tx('t2s',{el:r.el,L0:fmt(r.L0,1),A:fmt(r.A,0)}),tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=t>=999?1:clamp((t%8)/3,0,1), d=D[r.i];
  c.fillStyle=THEME.panel; rr(c,16,16,440,372,14); c.fill(); rr(c,470,16,474,372,14); c.fill(); c.textBaseline='middle';
  // 1) Λm against √c
  label(c,tx('c.graph'),236,36,THEME.ink,15);
  const X0=70, X1=430, Y0=330, Y1=70, S1=0.32, top=r.L0*1.1, lo=r.weak?0:r.L0*0.6, gx=s=>X0+(X1-X0)*s/S1, gy=L=>Y0-(Y0-Y1)*(L-lo)/(top-lo);
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let s=0.1;s<S1;s+=0.1){ c.beginPath(); c.moveTo(gx(s),Y1); c.lineTo(gx(s),Y0); c.stroke(); }
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(X0,Y1-10); c.lineTo(X0,Y0); c.lineTo(X1,Y0); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; [0,0.1,0.2,0.3].forEach(s=>c.fillText(String(s),gx(s),Y0+14));
  label(c,'√c →',X1-10,Y0-14,THEME.muted,12,'right'); c.textAlign='right'; c.fillText(fmt(top,0),X0-4,Y1); c.fillText(fmt(lo,0),X0-4,Y0); c.textAlign='left'; c.fillText('Λm',X0+4,Y1-12);
  c.setLineDash([5,5]); c.strokeStyle=THEME.good; c.lineWidth=1.5; c.beginPath(); c.moveTo(X0,gy(r.L0)); c.lineTo(X1,gy(r.L0)); c.stroke(); c.setLineDash([]);
  label(c,'Λ°m = '+fmt(r.L0,1),X1-6,gy(r.L0)-15,THEME.good,12,'right');
  c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); const sm=0.012+(S1-0.012)*g;
  for(let k=0;k<=48;k++){ const s=0.012+(sm-0.012)*k/48, y=gy(Lam(d,s*s)); if(k) c.lineTo(gx(s),y); else c.moveTo(gx(s),y); } c.stroke();
  if(!r.weak){ c.setLineDash([3,6]); c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(gx(0),gy(r.L0)); c.lineTo(gx(0.012),gy(Lam(d,0.000144))); c.stroke(); c.setLineDash([]);
    label(c,tx('c.kohl'),gx(0.2),gy(r.L0)+48,THEME.gold,12); }
  else label(c,tx('c.noext'),gx(0.17),gy(r.L0*0.55),THEME.gold,12);
  const sx=Math.sqrt(r.c), px=gx(sx), py=gy(r.L); c.fillStyle=THEME.force; c.beginPath(); c.arc(px,py,7+1.5*Math.sin(t*4),0,7); c.fill();
  label(c,'Λm = '+fmt(r.L,1),clamp(px,X0+60,X1-50),py+(py>Y0-40?-22:22),THEME.force,14);
  label(c,UL,236,374,THEME.muted,12);
  // 2) the conductivity cell: ions drift to the plates
  label(c,tx('c.'+ex.id),707,36,THEME.ink,15);
  const bx0=560, bx1=850, by0=120, by1=330, plateL=600, plateR=810, sep=clamp(70+120*r.k,100,250);
  const pL=705-sep/2, pR=705+sep/2;
  c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(bx0,by0); c.lineTo(bx0+6,by1); c.lineTo(bx1-6,by1); c.lineTo(bx1,by0); c.stroke();
  const tint=ex.id==='tap'?'100,181,246':ex.id==='battery'?'255,213,79':ex.id==='vinegar'?'215,204,200':'129,199,132';
  c.fillStyle='rgba('+tint+',0.28)'; c.fillRect(bx0+4,by0+30,bx1-bx0-8,by1-by0-32);
  c.fillStyle='#90a4ae'; c.fillRect(pL-5,96,10,200); c.fillRect(pR-5,96,10,200);
  c.strokeStyle=THEME.muted; c.lineWidth=2.5; c.beginPath(); c.moveTo(pL,96); c.lineTo(pL,72); c.lineTo(668,72); c.moveTo(742,72); c.lineTo(pR,72); c.lineTo(pR,96); c.stroke();
  c.fillStyle=THEME.panel; rr(c,668,54,74,36,8); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=2; c.stroke();
  c.fillStyle=THEME.gold; c.font='900 12px '+CF; c.textAlign='center'; c.fillText(kfmt(r.us),705,72,70);
  label(c,'−',pL-18,110,THEME.vel,14); label(c,'+',pR+18,110,THEME.force,14);
  const nI=Math.round(clamp(4+40*Math.sqrt(r.a*r.c/0.1),4,44)), nM=r.weak?Math.round(clamp(30*Math.sqrt((1-r.a)*r.c/0.1),3,26)):0;
  const sp=(r.eid==='hcl'?0.35:r.eid==='ac'?0.3:0.16), w=pR-pL-24;
  for(let k=0;k<nI;k++){ const y=by0+44+((k*53)%150), ph=((k*0.618)%1), f=(ph+t*sp)%1;
    const xc=pR-12-f*w, xa=pL+12+((ph*0.7+t*sp*0.6)%1)*w;   // cations to the − plate, anions to the + plate (slower)
    c.fillStyle=THEME.force; c.beginPath(); c.arc(xc,y,5,0,7); c.fill(); c.fillStyle=THEME.vel; c.beginPath(); c.arc(xa,y+9,5,0,7); c.fill(); }
  c.fillStyle=THEME.muted; for(let k=0;k<nM;k++){ const x=pL+18+((k*71+t*12)%(w-12)), y=by0+50+((k*37)%140); c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }
  label(c,tx('c.cat'),pL,by1+22,THEME.force,11); label(c,tx('c.an'),pR,by1+22,THEME.vel,11);
  label(c,r.el+' · '+fmt(r.c,4)+' M',705,by1+50,THEME.gold,13);
  // 3) cards
  const cards=[['Λm',fmt(r.L,1)],['κ',kfmt(r.us)],['G = κ ÷ G*',fmt(r.G*1000,3)+' mS'],[tx('v.a'),fmt(r.a*100,r.weak?2:0)+' %']];
  cards.forEach(([a,b],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+110,430,205); c.fillStyle=i===0?THEME.gold:THEME.ink; c.font='900 26px '+CF; c.fillText(b,x+110,478,205); });
},
problems(p,r,ex){
  const s1=r.weak?`α = ${fmt(r.a,4)} (Ka = 1.8 × 10⁻⁵) → Λm = α × Λ°m = ${fmt(r.a,4)} × ${fmt(r.L0,1)} = ${fmt(r.L,1)} ${UL}`
    :`Λm = Λ°m − A√c = ${fmt(r.L0,1)} − ${fmt(r.A,0)} × ${fmt(Math.sqrt(r.c),4)} = ${fmt(r.L,1)} ${UL}`;
  const cur={from:true,q:tx('q1',{el:r.el,c:fmt(r.c,4),k:fmt(r.k,1)}),
    steps:[s1,`κ = Λm × c ÷ 1000 = ${fmt(r.L,1)} × ${fmt(r.c,4)} ÷ 1000 = ${kfmt(r.us)}`,`G = κ ÷ G* = ${fmt(r.kap*1000,4)} mS/cm ÷ ${fmt(r.k,1)} cm⁻¹ = ${fmt(r.G*1000,3)} mS; R = 1 ÷ G = ${rfmt(r.R)}`],
    ans:'Λm = '+fmt(r.L,1)+' '+UL+', κ = '+kfmt(r.us)+', G = '+fmt(r.G*1000,3)+' mS'};
  const [w,a1,a2,a3,b1,b2,b3]=pick([[jf('CH₃COOH'),jf('HCl'),jf('CH₃COONa'),jf('NaCl'),426.2,91.0,126.4],[jf('HCOOH'),jf('HCl'),jf('HCOONa'),jf('NaCl'),426.2,104.7,126.4],
    [jf('NH₄OH'),jf('NH₄Cl'),jf('NaOH'),jf('NaCl'),149.7,248.1,126.4],[jf('CH₃COOH'),jf('H₂SO₄') ,jf('CH₃COOK'),jf('K₂SO₄'),859.6,114.4,307.2]]);
  const half=b1===859.6, L2=half?(b1+2*b2-b3)/2:b1+b2-b3;
  const q2={q:tx('q2',{w,a:a1,b:a2,c:a3,x:b1,y:b2,z:b3}),steps:[half?`2Λ°(${w}) = Λ°(${a1}) + 2Λ°(${a2}) − Λ°(${a3})`:`Λ°(${w}) = Λ°(${a1}) + Λ°(${a2}) − Λ°(${a3})`,
    half?`Λ°(${w}) = (${b1} + 2 × ${b2} − ${b3}) ÷ 2 = ${fmt(L2,1)} ${UL}`:`Λ°(${w}) = ${b1} + ${b2} − ${b3} = ${fmt(L2,1)} ${UL}`],ans:'Λ°m = '+fmt(L2,1)+' '+UL};
  const a3v=pick([0.02,0.04,0.05,0.1,0.125]), c3=pick([0.001,0.002,0.01,0.02]), L3=a3v*390.5, K3=c3*a3v*a3v/(1-a3v);
  const q3={q:tx('q3',{c:c3,L:fmt(L3,2)}),steps:[`α = Λm ÷ Λ°m = ${fmt(L3,2)} ÷ 390.5 = ${fmt(a3v,3)}`,`Ka = cα² ÷ (1 − α) = ${c3} × ${fmt(a3v,3)}² ÷ ${fmt(1-a3v,3)} = ${fmt(K3*1e5,2)} × 10⁻⁵`],ans:'α = '+fmt(a3v*100,1)+' %, Ka ≈ '+fmt(K3*1e5,2)+' × 10⁻⁵'};
  const k4=pick([0.5,1,1.5,2]), R4=pick([100,200,250,500,1000]), c4=pick([0.01,0.02,0.05,0.1]), kap4=k4/R4, L4=kap4*1000/c4;
  const q4={q:tx('q4',{k:k4,R:R4,c:c4}),steps:[`κ = G* ÷ R = ${k4} ÷ ${R4} = ${fmt(kap4*1000,3)} × 10⁻³ S/cm`,`Λm = κ × 1000 ÷ c = ${fmt(kap4,5)} × 1000 ÷ ${c4} = ${fmt(L4,1)} ${UL}`],ans:'κ = '+fmt(kap4*1000,3)+' mS/cm, Λm = '+fmt(L4,1)+' '+UL};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW;
  const which=[['ac',3],['hcl',2],['kcl',0],['nacl',1]].find(([g])=>x.has(q,KW[g]||[])); if(which) setP('el',EL[which[1]],tx('v.el')+': '+EL[which[1]]);
  nums.forEach(n=>{ const a=after(x,n);
    if(/^(mM|mmol\s*\/\s*l|milli\s?molar)/.test(a)){ setP('c',n.v/1000,'c = '+fmt(n.v/1000,4)+' M'); n.kind='used'; }
    else if(/^(M(?![a-zA-Z])|mol\s*\/\s*(l|dm)|molar|mol\s*l)/i.test(a)&&!/^m\s*(\/|²|s\b)/i.test(a)){ setP('c',n.v,'c = '+fmt(n.v,4)+' M'); n.kind='used'; }
    else if(/^(cm⁻¹|cm\^?-1|\/\s*cm\b|per cm)/i.test(a)){ setP('k',n.v,'G* = '+fmt(n.v,1)+' cm⁻¹'); n.kind='used'; }
    else if(/^(μ|µ|u|m)s\s*\/\s*cm/i.test(a)) n.kind='used'; });
  const cc=KW.cc||[]; for(const w of cc){ const i=q.indexOf(w); if(i<0) continue; const m=q.slice(i+w.length).match(/^[^\d]{0,12}?(\d+(?:\.\d+)?)/); if(m){ setP('k',+m[1],'G* = '+fmt(+m[1],1)+' cm⁻¹'); nums.forEach(n=>{ if(n.v===+m[1]) n.kind='used'; }); } break; } },
tests:[
  ["en","conductivity of tap water: like 0.002 M NaCl in a cell with cell constant 1 cm⁻¹","tap",{"el":EL[1],"c":0.002,"k":1}],
  ["en","molar conductivity of battery acid, a strong acid HCl, 0.05 M","battery",{"el":EL[2],"c":0.05,"k":1}],
  ["en","weak electrolyte: conductivity of vinegar (acetic acid) at 0.01 M","vinegar",{"el":EL[3],"c":0.01,"k":1}],
  ["en","water purity meter calibrated with 0.01 M KCl, cell constant 1.5 cm⁻¹","meter",{"el":EL[0],"c":0.01,"k":1.5}],
  ["en","Kohlrausch's law: molar conductivity of 0.02 M KCl","meter",{"el":EL[0],"c":0.02,"k":1}],
  ["es","conductividad molar del vinagre (ácido acético, electrolito débil) 0.1 M","vinegar",{"el":EL[3],"c":0.1,"k":1}],
  ["es","conductividad del agua del grifo, NaCl 0.005 M","tap",{"el":EL[1],"c":0.005,"k":1}],
  ["hi","नल के पानी की चालकता, 0.002 M NaCl","tap",{"el":EL[1],"c":0.002,"k":1}],
  ["hi","सिरके की मोलर चालकता, दुर्बल अम्ल 0.05 M","vinegar",{"el":EL[3],"c":0.05,"k":1}],
  ["te","బ్యాటరీ ఆమ్లం మోలార్ వాహకత, 0.02 M","battery",{"el":EL[2],"c":0.02,"k":1}],
  ["te","నీటి స్వచ్ఛత మీటర్: 0.01 M KCl వాహకత","meter",{"el":EL[0],"c":0.01,"k":1}],
  ["ta","குழாய் நீரின் கடத்துத்திறன், 0.004 M","tap",{"el":EL[1],"c":0.004,"k":1}],
  ["ta","வினிகரின் மோலார் கடத்துத்திறன் 0.05 M","vinegar",{"el":EL[3],"c":0.05,"k":1}],
  ["kn","ಬ್ಯಾಟರಿ ಆಮ್ಲದ ಮೋಲಾರ್ ವಾಹಕತೆ 0.05 M","battery",{"el":EL[2],"c":0.05,"k":1}],
  ["kn","ನೀರಿನ ಶುದ್ಧತೆ ಮೀಟರ್ ವಾಹಕತೆ, 0.01 M","meter",{"el":EL[0],"c":0.01,"k":1}]
],
i18n:fixJ({
 en:{
  "sw.n0":"potassium chloride","sw.n1":"sodium chloride","sw.n2":"hydrochloric acid","sw.n3":"acetic acid","sw.st_tap":"Tap water conducts electricity because of dissolved salts.","sw.st_battery":"The strong acid in a battery carries big currents.","sw.st_vinegar":"Vinegar is dilute acetic acid.","sw.st_meter":"Factories check water purity with a conductivity meter.","sw.boardMilli":"Board: {nm} ({el}) at {c} thousandths of a mole per litre, in a cell with G* = {k} cm⁻¹ (gap length ÷ plate area).","sw.boardM":"Board: {nm} ({el}) at {c} M (moles per litre), in a cell with G* = {k} cm⁻¹ (gap length ÷ plate area).","sw.idea":"Current flows through a solution because <b>ions</b> (charged particles) move. More ions, and faster ions, make a better conductor.","sw.weak":"Acetic acid is a <b>weak</b> electrolyte: only {a} % of its molecules split into ions here.","sw.strong0":"Potassium chloride is a <b>strong</b> electrolyte: it splits fully into ions.","sw.strong1":"Sodium chloride is a <b>strong</b> electrolyte: it splits fully into ions.","sw.strong2":"Hydrochloric acid is a <b>strong</b> electrolyte: it splits fully into ions. H⁺ ions are the fastest of all, so acids conduct best.","sw.strong3":"Acetic acid is a <b>strong</b> electrolyte: it splits fully into ions.","sw.kapM":"So the solution's conductivity is κ = <b>{k}</b> ({u}: thousandths of a siemens per cm; higher = current flows more easily). In this cell the resistance is G* ÷ κ = <b>{R}</b>.","sw.kapU":"So the solution's conductivity is κ = <b>{k}</b> ({u}: millionths of a siemens per cm; higher = current flows more easily). In this cell the resistance is G* ÷ κ = <b>{R}</b>.","sw.dilute":"Diluting leaves fewer ions in each cm³, so κ falls, even though each ion then moves a little more freely.","sw.diluteWeak":"Diluting leaves fewer ions in each cm³, so κ falls, even though each ion then moves a little more freely and more acid splits into ions.","sw.meterT":"Meters are checked with 0.01 M potassium chloride, which reads 1413 μS/cm.","sw.tapT":"Distilled water has almost no ions, so it barely conducts.","sw.try":"Try it: lower the concentration and watch κ fall and the resistance rise.",
  "name":"Conductance & Kohlrausch's Law",
  "fsub":"molar conductivity Λm = κ × 1000 ÷ c rises on dilution; for strong electrolytes Λm = Λ°m − A√c, and Λ°m is the sum of the ions' limiting conductivities",
  "idea":"Ions carry current through a solution. Conductivity κ (S/cm) depends on how many ions there are; molar conductivity Λm = κ × 1000 ÷ c tells how well one mole conducts. On dilution κ falls (fewer ions per cm³) but Λm rises (ions move more freely, and weak electrolytes ionise more). Kohlrausch: at infinite dilution every ion adds its own share, Λ°m = ν₊λ°₊ + ν₋λ°₋, so Λ°m of a weak electrolyte comes from strong ones.",
  "p.el":"electrolyte","p.c":"concentration c","p.k":"cell constant G* = l ÷ A",
  "ex.tap":"🚰 Tap water vs distilled water","ex.battery":"🔋 Battery acid (strong acid)","ex.vinegar":"🍶 Vinegar: a weak electrolyte","ex.meter":"🏭 Water purity meter",
  "el.kcl":"potassium chloride","el.nacl":"sodium chloride","el.hcl":"hydrochloric acid","el.ac":"acetic acid",
  "v.el":"electrolyte","v.a":"degree of ionisation α","v.G":"conductance G","v.R":"resistance R",
  "t1":"{el} at c = {c} M: Λm = {L} S cm² mol⁻¹, so the conductivity κ = Λm × c ÷ 1000 = {k}.",
  "t2s":"{el} is a strong electrolyte, fully ionised. Λm falls only a little as c rises (Λm = {L0} − {A}√c), because crowded ions pull on each other. Extend the straight line to c = 0 to read Λ°m = {L0}.",
  "t2w":"Acetic acid is a weak electrolyte: only α = {a} % of it is ionised here. Dilution ionises more of it, so Λm shoots up near c = 0 and never gives a straight line. Its Λ°m = {L0} comes from Kohlrausch's law instead.",
  "t3":"Ask: when you dilute a solution, κ goes down but Λm goes up. How can both be true? (κ counts ions in 1 cm³; Λm counts the conducting power of one mole, wherever it is spread.)",
  "t4.tap":"Tap water has dissolved salts, about 200–800 μS/cm. Distilled water has almost no ions, about 1 μS/cm, so it conducts very poorly. A pinch of salt makes it conduct at once.",
  "t4.battery":"Acids conduct best because H⁺ ions move fastest (λ°(H⁺) ≈ 350 S cm² mol⁻¹, about five times Na⁺). That is why the strong acid in a car battery carries large currents easily.",
  "t4.vinegar":"Vinegar is dilute acetic acid. At the same concentration it conducts far less than hydrochloric acid, because most of its molecules stay un-ionised. A bulb glows brightly in a strong acid but dimly in vinegar.",
  "t4.meter":"Purity meters in medicine factories and RO plants measure κ. They are checked with 0.01 M KCl, whose κ is 1413 μS/cm at 25 °C. Ultra-pure water reads below 0.1 μS/cm.",
  "c.graph":"Λm against √c","c.kohl":"straight line → Λ°m","c.noext":"weak: no straight line",
  "c.cat":"← cations","c.an":"anions →",
  "c.tap":"tap water in a cell","c.battery":"strong acid in a cell","c.vinegar":"vinegar in a cell","c.meter":"purity meter probe",
  "q1":"On the board: {el} at {c} M in a cell with G* = {k} cm⁻¹. Find Λm, the conductivity κ and the conductance G.",
  "q2":"Λ°m of {a}, {b} and {c} are {x}, {y} and {z} S cm² mol⁻¹. Use Kohlrausch's law to find Λ°m of {w}.",
  "q3":"A {c} M acetic acid solution has Λm = {L} S cm² mol⁻¹ (Λ°m = 390.5). Find its degree of ionisation α and Ka.",
  "q4":"A cell with cell constant {k} cm⁻¹ has resistance {R} Ω when filled with a {c} M solution. Find κ and Λm."
 },
 es:{
  "sw.n0":"cloruro de potasio","sw.n1":"cloruro de sodio","sw.n2":"ácido clorhídrico","sw.n3":"ácido acético","sw.st_tap":"El agua del grifo conduce la electricidad por las sales disueltas.","sw.st_battery":"El ácido fuerte de una batería transporta grandes corrientes.","sw.st_vinegar":"El vinagre es ácido acético diluido.","sw.st_meter":"Las fábricas comprueban la pureza del agua con un conductímetro.","sw.boardMilli":"En la pizarra: {nm} ({el}) a {c} milésimas de mol por litro, en una celda con G* = {k} cm⁻¹ (distancia entre placas ÷ área de placa).","sw.boardM":"En la pizarra: {nm} ({el}) a {c} M (moles por litro), en una celda con G* = {k} cm⁻¹ (distancia entre placas ÷ área de placa).","sw.idea":"La corriente pasa por una disolución porque se mueven <b>iones</b> (partículas con carga). Más iones, y más rápidos, hacen un mejor conductor.","sw.weak":"El ácido acético es un electrolito <b>débil</b>: aquí solo el {a} % de sus moléculas se separa en iones.","sw.strong0":"El cloruro de potasio es un electrolito <b>fuerte</b>: se separa por completo en iones.","sw.strong1":"El cloruro de sodio es un electrolito <b>fuerte</b>: se separa por completo en iones.","sw.strong2":"El ácido clorhídrico es un electrolito <b>fuerte</b>: se separa por completo en iones. Los iones H⁺ son los más rápidos de todos, así que los ácidos conducen mejor.","sw.strong3":"El ácido acético es un electrolito <b>fuerte</b>: se separa por completo en iones.","sw.kapM":"Así que la conductividad de la disolución es κ = <b>{k}</b> ({u}: milésimas de siemens por cm; cuanto más alta, más fácil pasa la corriente). En esta celda la resistencia es G* ÷ κ = <b>{R}</b>.","sw.kapU":"Así que la conductividad de la disolución es κ = <b>{k}</b> ({u}: millonésimas de siemens por cm; cuanto más alta, más fácil pasa la corriente). En esta celda la resistencia es G* ÷ κ = <b>{R}</b>.","sw.dilute":"Al diluir quedan menos iones en cada cm³, así que κ baja, aunque cada ion se mueva entonces un poco más libre.","sw.diluteWeak":"Al diluir quedan menos iones en cada cm³, así que κ baja, aunque cada ion se mueva entonces un poco más libre y más ácido se separe en iones.","sw.meterT":"Los conductímetros se comprueban con cloruro de potasio 0.01 M, que marca 1413 μS/cm.","sw.tapT":"El agua destilada casi no tiene iones, así que apenas conduce.","sw.try":"Pruébalo: baja la concentración y mira cómo κ baja y la resistencia sube.",
  "name":"Conductancia y ley de Kohlrausch",
  "fsub":"la conductividad molar Λm = κ × 1000 ÷ c aumenta al diluir; en electrolitos fuertes Λm = Λ°m − A√c, y Λ°m es la suma de las conductividades límite de los iones",
  "idea":"Los iones transportan la corriente en una disolución. La conductividad κ (S/cm) depende de cuántos iones hay; la conductividad molar Λm = κ × 1000 ÷ c indica cuánto conduce un mol. Al diluir, κ baja (menos iones por cm³) pero Λm sube (los iones se mueven con más libertad y los electrolitos débiles se ionizan más). Kohlrausch: a dilución infinita cada ion aporta su parte, Λ°m = ν₊λ°₊ + ν₋λ°₋, así que Λ°m de un electrolito débil se obtiene de los fuertes.",
  "p.el":"electrolito","p.c":"concentración c","p.k":"constante de celda G* = l ÷ A",
  "ex.tap":"🚰 Agua del grifo y agua destilada","ex.battery":"🔋 Ácido de batería (ácido fuerte)","ex.vinegar":"🍶 Vinagre: electrolito débil","ex.meter":"🏭 Medidor de pureza del agua",
  "el.kcl":"cloruro de potasio","el.nacl":"cloruro de sodio","el.hcl":"ácido clorhídrico","el.ac":"ácido acético",
  "v.el":"electrolito","v.a":"grado de ionización α","v.G":"conductancia G","v.R":"resistencia R",
  "t1":"{el} con c = {c} M: Λm = {L} S cm² mol⁻¹, así que la conductividad κ = Λm × c ÷ 1000 = {k}.",
  "t2s":"{el} es un electrolito fuerte, totalmente ionizado. Λm baja solo un poco al subir c (Λm = {L0} − {A}√c), porque los iones apiñados se frenan entre sí. Prolonga la recta hasta c = 0 para leer Λ°m = {L0}.",
  "t2w":"El ácido acético es un electrolito débil: aquí solo está ionizado un α = {a} %. Al diluir se ioniza más, así que Λm se dispara cerca de c = 0 y nunca da una recta. Su Λ°m = {L0} se obtiene con la ley de Kohlrausch.",
  "t3":"Pregunta: al diluir una disolución, κ baja pero Λm sube. ¿Cómo pueden ser ciertas ambas cosas? (κ cuenta los iones en 1 cm³; Λm mide lo que conduce un mol, esté donde esté repartido.)",
  "t4.tap":"El agua del grifo lleva sales disueltas, unos 200–800 μS/cm. El agua destilada casi no tiene iones, cerca de 1 μS/cm, y conduce muy mal. Una pizca de sal la hace conducir enseguida.",
  "t4.battery":"Los ácidos conducen mejor porque el ion H⁺ es el más rápido (λ°(H⁺) ≈ 350 S cm² mol⁻¹, unas cinco veces el Na⁺). Por eso el ácido fuerte de una batería de coche lleva grandes corrientes con facilidad.",
  "t4.vinegar":"El vinagre es ácido acético diluido. A la misma concentración conduce mucho menos que el ácido clorhídrico, porque casi todas sus moléculas quedan sin ionizar. Una bombilla brilla mucho en un ácido fuerte y poco en vinagre.",
  "t4.meter":"Los medidores de pureza de fábricas de medicamentos y plantas de ósmosis inversa miden κ. Se comprueban con KCl 0.01 M, cuya κ es 1413 μS/cm a 25 °C. El agua ultrapura marca menos de 0.1 μS/cm.",
  "c.graph":"Λm frente a √c","c.kohl":"recta → Λ°m","c.noext":"débil: no hay recta",
  "c.cat":"← cationes","c.an":"aniones →",
  "c.tap":"agua del grifo en la celda","c.battery":"ácido fuerte en la celda","c.vinegar":"vinagre en la celda","c.meter":"sonda del medidor",
  "q1":"En la pizarra: {el} a {c} M en una celda con G* = {k} cm⁻¹. Halla Λm, la conductividad κ y la conductancia G.",
  "q2":"Λ°m de {a}, {b} y {c} valen {x}, {y} y {z} S cm² mol⁻¹. Usa la ley de Kohlrausch para hallar Λ°m de {w}.",
  "q3":"Una disolución de ácido acético {c} M tiene Λm = {L} S cm² mol⁻¹ (Λ°m = 390.5). Halla su grado de ionización α y Ka.",
  "q4":"Una celda con constante {k} cm⁻¹ tiene una resistencia de {R} Ω llena con una disolución {c} M. Halla κ y Λm."
 },
 hi:{
  "sw.n0":"पोटैशियम क्लोराइड","sw.n1":"सोडियम क्लोराइड","sw.n2":"हाइड्रोक्लोरिक अम्ल","sw.n3":"ऐसीटिक अम्ल","sw.st_tap":"नल का पानी घुले लवणों के कारण बिजली का चालन करता है।","sw.st_battery":"बैटरी का प्रबल अम्ल बड़ी धाराएँ ले जाता है।","sw.st_vinegar":"सिरका तनु ऐसीटिक अम्ल है।","sw.st_meter":"कारखाने चालकता मीटर से पानी की शुद्धता जाँचते हैं।","sw.boardMilli":"बोर्ड पर: {nm} ({el}), सांद्रता {c} हज़ारवाँ मोल प्रति लीटर, एक सेल में जिसका G* = {k} cm⁻¹ (प्लेटों की दूरी ÷ प्लेट का क्षेत्रफल)।","sw.boardM":"बोर्ड पर: {nm} ({el}), सांद्रता {c} M (मोल प्रति लीटर), एक सेल में जिसका G* = {k} cm⁻¹ (प्लेटों की दूरी ÷ प्लेट का क्षेत्रफल)।","sw.idea":"विलयन में धारा इसलिए बहती है क्योंकि <b>आयन</b> (आवेशित कण) चलते हैं। ज़्यादा आयन, और तेज़ आयन, बेहतर चालक बनाते हैं।","sw.weak":"ऐसीटिक अम्ल एक <b>दुर्बल</b> विद्युत-अपघट्य है: यहाँ उसके केवल {a} % अणु आयनों में टूटते हैं।","sw.strong0":"पोटैशियम क्लोराइड एक <b>प्रबल</b> विद्युत-अपघट्य है: यह पूरी तरह आयनों में टूट जाता है।","sw.strong1":"सोडियम क्लोराइड एक <b>प्रबल</b> विद्युत-अपघट्य है: यह पूरी तरह आयनों में टूट जाता है।","sw.strong2":"हाइड्रोक्लोरिक अम्ल एक <b>प्रबल</b> विद्युत-अपघट्य है: यह पूरी तरह आयनों में टूट जाता है। H⁺ आयन सबसे तेज़ होते हैं, इसलिए अम्ल सबसे अच्छा चालन करते हैं।","sw.strong3":"ऐसीटिक अम्ल एक <b>प्रबल</b> विद्युत-अपघट्य है: यह पूरी तरह आयनों में टूट जाता है।","sw.kapM":"इसलिए विलयन की चालकता κ = <b>{k}</b> है ({u}: सीमेंस का हज़ारवाँ भाग प्रति cm; ज़्यादा = धारा आसानी से बहती है)। इस सेल में प्रतिरोध G* ÷ κ = <b>{R}</b> है।","sw.kapU":"इसलिए विलयन की चालकता κ = <b>{k}</b> है ({u}: सीमेंस का दस लाखवाँ भाग प्रति cm; ज़्यादा = धारा आसानी से बहती है)। इस सेल में प्रतिरोध G* ÷ κ = <b>{R}</b> है।","sw.dilute":"तनु करने पर हर cm³ में कम आयन बचते हैं, इसलिए κ घटती है, भले ही तब हर आयन थोड़ा और आज़ादी से चलता है।","sw.diluteWeak":"तनु करने पर हर cm³ में कम आयन बचते हैं, इसलिए κ घटती है, भले ही तब हर आयन थोड़ा और आज़ादी से चलता है और ज़्यादा अम्ल आयनों में टूटता है।","sw.meterT":"मीटरों को 0.01 M पोटैशियम क्लोराइड से जाँचा जाता है, जो 1413 μS/cm दिखाता है।","sw.tapT":"आसुत जल में लगभग कोई आयन नहीं होते, इसलिए वह मुश्किल से चालन करता है।","sw.try":"करके देखिए: सांद्रता घटाइए और κ को घटते व प्रतिरोध को बढ़ते देखिए।",
  "name":"चालकत्व और कोलराउश नियम",
  "fsub":"मोलर चालकता Λm = κ × 1000 ÷ c तनुकरण पर बढ़ती है; प्रबल विद्युत-अपघट्य के लिए Λm = Λ°m − A√c, और Λ°m आयनों की सीमांत चालकताओं का योग है",
  "idea":"विलयन में धारा आयन ले जाते हैं। चालकता κ (S/cm) आयनों की संख्या पर निर्भर है; मोलर चालकता Λm = κ × 1000 ÷ c बताती है कि एक मोल कितना चालन करता है। तनुकरण पर κ घटती है (प्रति cm³ कम आयन) पर Λm बढ़ती है (आयन अधिक स्वतंत्र चलते हैं, और दुर्बल विद्युत-अपघट्य अधिक आयनित होते हैं)। कोलराउश: अनंत तनुता पर हर आयन अपना भाग जोड़ता है, Λ°m = ν₊λ°₊ + ν₋λ°₋, इसलिए दुर्बल विद्युत-अपघट्य का Λ°m प्रबल वालों से मिलता है।",
  "p.el":"विद्युत-अपघट्य","p.c":"सांद्रता c","p.k":"सेल स्थिरांक G* = l ÷ A",
  "ex.tap":"🚰 नल का पानी और आसुत जल","ex.battery":"🔋 बैटरी का अम्ल (प्रबल अम्ल)","ex.vinegar":"🍶 सिरका: दुर्बल विद्युत-अपघट्य","ex.meter":"🏭 जल शुद्धता मीटर",
  "el.kcl":"पोटैशियम क्लोराइड","el.nacl":"सोडियम क्लोराइड","el.hcl":"हाइड्रोक्लोरिक अम्ल","el.ac":"ऐसीटिक अम्ल",
  "v.el":"विद्युत-अपघट्य","v.a":"आयनन की मात्रा α","v.G":"चालकत्व G","v.R":"प्रतिरोध R",
  "t1":"{el}, c = {c} M पर: Λm = {L} S cm² mol⁻¹, इसलिए चालकता κ = Λm × c ÷ 1000 = {k}।",
  "t2s":"{el} प्रबल विद्युत-अपघट्य है, पूरा आयनित। c बढ़ने पर Λm थोड़ा ही घटता है (Λm = {L0} − {A}√c), क्योंकि भीड़ में आयन एक-दूसरे को खींचते हैं। सीधी रेखा को c = 0 तक बढ़ाकर Λ°m = {L0} पढ़िए।",
  "t2w":"ऐसीटिक अम्ल दुर्बल विद्युत-अपघट्य है: यहाँ केवल α = {a} % आयनित है। तनुकरण से अधिक आयनन होता है, इसलिए c = 0 के पास Λm तेज़ी से बढ़ता है और कभी सीधी रेखा नहीं बनती। इसका Λ°m = {L0} कोलराउश नियम से मिलता है।",
  "t3":"पूछिए: विलयन को तनु करने पर κ घटती है पर Λm बढ़ती है। दोनों सही कैसे? (κ, 1 cm³ के आयन गिनती है; Λm एक मोल की चालन क्षमता है, वह कितना भी फैला हो।)",
  "t4.tap":"नल के पानी में घुले लवण होते हैं, लगभग 200–800 μS/cm। आसुत जल में लगभग कोई आयन नहीं, लगभग 1 μS/cm, इसलिए वह बहुत कम चालन करता है। चुटकी भर नमक डालते ही वह चालन करने लगता है।",
  "t4.battery":"अम्ल सबसे अच्छा चालन करते हैं क्योंकि H⁺ आयन सबसे तेज़ चलते हैं (λ°(H⁺) ≈ 350 S cm² mol⁻¹, Na⁺ का लगभग पाँच गुना)। इसीलिए कार बैटरी का प्रबल अम्ल बड़ी धारा आसानी से ले जाता है।",
  "t4.vinegar":"सिरका तनु ऐसीटिक अम्ल है। उसी सांद्रता पर यह हाइड्रोक्लोरिक अम्ल से बहुत कम चालन करता है, क्योंकि इसके अधिकांश अणु आयनित नहीं होते। प्रबल अम्ल में बल्ब तेज़ जलता है, सिरके में धीमा।",
  "t4.meter":"दवा कारख़ानों और आर-ओ संयंत्रों के शुद्धता मीटर κ मापते हैं। इन्हें 0.01 M KCl से जाँचा जाता है, जिसकी κ 25 °C पर 1413 μS/cm है। अति-शुद्ध जल 0.1 μS/cm से कम दिखाता है।",
  "c.graph":"Λm बनाम √c","c.kohl":"सीधी रेखा → Λ°m","c.noext":"दुर्बल: सीधी रेखा नहीं",
  "c.cat":"← धनायन","c.an":"ऋणायन →",
  "c.tap":"सेल में नल का पानी","c.battery":"सेल में प्रबल अम्ल","c.vinegar":"सेल में सिरका","c.meter":"शुद्धता मीटर का प्रोब",
  "q1":"बोर्ड पर: {el}, {c} M, सेल स्थिरांक G* = {k} cm⁻¹। Λm, चालकता κ और चालकत्व G ज्ञात कीजिए।",
  "q2":"{a}, {b} और {c} के Λ°m क्रमशः {x}, {y} और {z} S cm² mol⁻¹ हैं। कोलराउश नियम से {w} का Λ°m ज्ञात कीजिए।",
  "q3":"{c} M ऐसीटिक अम्ल विलयन का Λm = {L} S cm² mol⁻¹ है (Λ°m = 390.5)। आयनन की मात्रा α और Ka ज्ञात कीजिए।",
  "q4":"सेल स्थिरांक {k} cm⁻¹ वाले सेल में {c} M विलयन भरने पर प्रतिरोध {R} Ω है। κ और Λm ज्ञात कीजिए।"
 },
 te:{
  "sw.n0":"పొటాషియం క్లోరైడ్","sw.n1":"సోడియం క్లోరైడ్","sw.n2":"హైడ్రోక్లోరిక్ ఆమ్లం","sw.n3":"ఎసిటిక్ ఆమ్లం","sw.st_tap":"కుళాయి నీటిలో కరిగిన లవణాల వల్ల అది విద్యుత్‌ను ప్రసరిస్తుంది.","sw.st_battery":"బ్యాటరీలోని బలమైన ఆమ్లం పెద్ద విద్యుత్ ప్రవాహాలను మోస్తుంది.","sw.st_vinegar":"వెనిగర్ అంటే విలీన ఎసిటిక్ ఆమ్లం.","sw.st_meter":"కర్మాగారాలు వాహకత మీటర్‌తో నీటి స్వచ్ఛతను సరిచూస్తాయి.","sw.boardMilli":"బోర్డుపై: {nm} ({el}), గాఢత లీటరుకు {c} వెయ్యోవంతుల మోల్, ఘట స్థిరాంకం G* = {k} cm⁻¹ (పలకల మధ్య దూరం ÷ పలక వైశాల్యం).","sw.boardM":"బోర్డుపై: {nm} ({el}), గాఢత {c} M (లీటరుకు మోల్‌లు), ఘట స్థిరాంకం G* = {k} cm⁻¹ (పలకల మధ్య దూరం ÷ పలక వైశాల్యం).","sw.idea":"<b>అయాన్లు</b> (ఆవేశిత కణాలు) కదలడం వల్ల ద్రావణం గుండా విద్యుత్ ప్రవహిస్తుంది. ఎక్కువ అయాన్లు, వేగవంతమైన అయాన్లు మంచి వాహకాన్ని చేస్తాయి.","sw.weak":"ఎసిటిక్ ఆమ్లం <b>బలహీన</b> విద్యుద్విశ్లేష్యం: ఇక్కడ దాని అణువుల్లో {a} % మాత్రమే అయాన్లుగా విడిపోతాయి.","sw.strong0":"పొటాషియం క్లోరైడ్ <b>బలమైన</b> విద్యుద్విశ్లేష్యం: అది పూర్తిగా అయాన్లుగా విడిపోతుంది.","sw.strong1":"సోడియం క్లోరైడ్ <b>బలమైన</b> విద్యుద్విశ్లేష్యం: అది పూర్తిగా అయాన్లుగా విడిపోతుంది.","sw.strong2":"హైడ్రోక్లోరిక్ ఆమ్లం <b>బలమైన</b> విద్యుద్విశ్లేష్యం: అది పూర్తిగా అయాన్లుగా విడిపోతుంది. H⁺ అయాన్లు అన్నిటికంటే వేగవంతమైనవి, కాబట్టి ఆమ్లాలు బాగా ప్రసరిస్తాయి.","sw.strong3":"ఎసిటిక్ ఆమ్లం <b>బలమైన</b> విద్యుద్విశ్లేష్యం: అది పూర్తిగా అయాన్లుగా విడిపోతుంది.","sw.kapM":"కాబట్టి ద్రావణపు వాహకత κ = <b>{k}</b> ({u}: cm కి సీమెన్స్‌లో వెయ్యోవంతు; ఎక్కువ అంటే విద్యుత్ సులభంగా ప్రవహిస్తుంది). ఈ ఘటంలో నిరోధం G* ÷ κ = <b>{R}</b>.","sw.kapU":"కాబట్టి ద్రావణపు వాహకత κ = <b>{k}</b> ({u}: cm కి సీమెన్స్‌లో పది లక్షలో వంతు; ఎక్కువ అంటే విద్యుత్ సులభంగా ప్రవహిస్తుంది). ఈ ఘటంలో నిరోధం G* ÷ κ = <b>{R}</b>.","sw.dilute":"విలీనం చేస్తే ప్రతి cm³ లో తక్కువ అయాన్లు మిగులుతాయి, కాబట్టి κ తగ్గుతుంది, ప్రతి అయాన్ అప్పుడు కొంచెం స్వేచ్ఛగా కదిలినా సరే.","sw.diluteWeak":"విలీనం చేస్తే ప్రతి cm³ లో తక్కువ అయాన్లు మిగులుతాయి, కాబట్టి κ తగ్గుతుంది, ప్రతి అయాన్ అప్పుడు కొంచెం స్వేచ్ఛగా కదిలినా, ఎక్కువ ఆమ్లం అయాన్లుగా విడిపోయినా సరే.","sw.meterT":"మీటర్లను 0.01 M పొటాషియం క్లోరైడ్‌తో సరిచూస్తారు, అది 1413 μS/cm చూపుతుంది.","sw.tapT":"స్వేదన జలంలో దాదాపు అయాన్లు ఉండవు, కాబట్టి అది దాదాపు ప్రసరించదు.","sw.try":"ప్రయత్నించండి: గాఢతను తగ్గించి, κ తగ్గడం, నిరోధం పెరగడం చూడండి.",
  "name":"వాహకత్వం, కోల్‌రాష్ నియమం",
  "fsub":"మోలార్ వాహకత Λm = κ × 1000 ÷ c విలీనం చేస్తే పెరుగుతుంది; బలమైన విద్యుద్విశ్లేష్యాలకు Λm = Λ°m − A√c, Λ°m అయాన్ల అవధి వాహకతల మొత్తం",
  "idea":"ద్రావణంలో విద్యుత్‌ను అయాన్లు మోస్తాయి. వాహకత κ (S/cm) అయాన్ల సంఖ్యపై ఆధారపడుతుంది; మోలార్ వాహకత Λm = κ × 1000 ÷ c ఒక మోల్ ఎంత వాహకమో చెబుతుంది. విలీనం చేస్తే κ తగ్గుతుంది (ఒక cm³ లో తక్కువ అయాన్లు) కానీ Λm పెరుగుతుంది (అయాన్లు స్వేచ్ఛగా కదులుతాయి, బలహీన విద్యుద్విశ్లేష్యాలు ఎక్కువ అయనీకరణం చెందుతాయి). కోల్‌రాష్: అనంత విలీనంలో ప్రతి అయాన్ తన వాటా కలుపుతుంది, Λ°m = ν₊λ°₊ + ν₋λ°₋, కాబట్టి బలహీన విద్యుద్విశ్లేష్యం Λ°m బలమైన వాటి నుండి వస్తుంది.",
  "p.el":"విద్యుద్విశ్లేష్యం","p.c":"గాఢత c","p.k":"ఘట స్థిరాంకం G* = l ÷ A",
  "ex.tap":"🚰 కుళాయి నీరు, స్వేదన జలం","ex.battery":"🔋 బ్యాటరీ ఆమ్లం (బలమైన ఆమ్లం)","ex.vinegar":"🍶 వెనిగర్: బలహీన విద్యుద్విశ్లేష్యం","ex.meter":"🏭 నీటి స్వచ్ఛత మీటర్",
  "el.kcl":"పొటాషియం క్లోరైడ్","el.nacl":"సోడియం క్లోరైడ్","el.hcl":"హైడ్రోక్లోరిక్ ఆమ్లం","el.ac":"ఎసిటిక్ ఆమ్లం",
  "v.el":"విద్యుద్విశ్లేష్యం","v.a":"అయనీకరణ అవధి α","v.G":"వాహకత్వం G","v.R":"నిరోధం R",
  "t1":"{el}, c = {c} M వద్ద: Λm = {L} S cm² mol⁻¹, కాబట్టి వాహకత κ = Λm × c ÷ 1000 = {k}.",
  "t2s":"{el} బలమైన విద్యుద్విశ్లేష్యం, పూర్తిగా అయనీకరణం చెందింది. c పెరిగితే Λm కొంచెమే తగ్గుతుంది (Λm = {L0} − {A}√c), ఎందుకంటే గుమిగూడిన అయాన్లు ఒకదాన్నొకటి లాగుతాయి. సరళరేఖను c = 0 వరకు పొడిగించి Λ°m = {L0} చదవండి.",
  "t2w":"ఎసిటిక్ ఆమ్లం బలహీన విద్యుద్విశ్లేష్యం: ఇక్కడ α = {a} % మాత్రమే అయనీకరణం చెందింది. విలీనం ఎక్కువ అయనీకరణం చేస్తుంది, కాబట్టి c = 0 దగ్గర Λm వేగంగా పెరుగుతుంది, సరళరేఖ రాదు. దీని Λ°m = {L0} కోల్‌రాష్ నియమం నుండి వస్తుంది.",
  "t3":"అడగండి: ద్రావణాన్ని విలీనం చేస్తే κ తగ్గుతుంది కానీ Λm పెరుగుతుంది. రెండూ ఎలా నిజం? (κ ఒక cm³ లోని అయాన్లను లెక్కిస్తుంది; Λm ఒక మోల్ వాహక శక్తి, అది ఎంత పరచుకున్నా.)",
  "t4.tap":"కుళాయి నీటిలో కరిగిన లవణాలు ఉంటాయి, సుమారు 200–800 μS/cm. స్వేదన జలంలో దాదాపు అయాన్లు ఉండవు, సుమారు 1 μS/cm, కాబట్టి చాలా తక్కువ వాహకం. చిటికెడు ఉప్పు వేస్తే వెంటనే వాహకమవుతుంది.",
  "t4.battery":"ఆమ్లాలు బాగా వాహకాలు ఎందుకంటే H⁺ అయాన్లు అత్యంత వేగంగా కదులుతాయి (λ°(H⁺) ≈ 350 S cm² mol⁻¹, Na⁺ కి సుమారు ఐదు రెట్లు). అందుకే కారు బ్యాటరీలోని బలమైన ఆమ్లం పెద్ద విద్యుత్‌ను సులభంగా మోస్తుంది.",
  "t4.vinegar":"వెనిగర్ విలీన ఎసిటిక్ ఆమ్లం. అదే గాఢత వద్ద ఇది హైడ్రోక్లోరిక్ ఆమ్లం కంటే చాలా తక్కువ వాహకం, ఎందుకంటే దాని అణువుల్లో ఎక్కువ భాగం అయనీకరణం చెందవు. బలమైన ఆమ్లంలో బల్బు ప్రకాశంగా, వెనిగర్‌లో మసకగా వెలుగుతుంది.",
  "t4.meter":"మందుల కర్మాగారాలు, ఆర్-ఓ ప్లాంట్లలోని స్వచ్ఛత మీటర్లు κ కొలుస్తాయి. వాటిని 0.01 M KCl తో సరిచూస్తారు, దాని κ 25 °C వద్ద 1413 μS/cm. అతి శుద్ధ నీరు 0.1 μS/cm కంటే తక్కువ చూపుతుంది.",
  "c.graph":"Λm మరియు √c","c.kohl":"సరళరేఖ → Λ°m","c.noext":"బలహీనం: సరళరేఖ లేదు",
  "c.cat":"← కాటయాన్లు","c.an":"ఆనయాన్లు →",
  "c.tap":"ఘటంలో కుళాయి నీరు","c.battery":"ఘటంలో బలమైన ఆమ్లం","c.vinegar":"ఘటంలో వెనిగర్","c.meter":"స్వచ్ఛత మీటర్ ప్రోబ్",
  "q1":"బోర్డుపై: {el}, {c} M, ఘట స్థిరాంకం G* = {k} cm⁻¹. Λm, వాహకత κ, వాహకత్వం G కనుగొనండి.",
  "q2":"{a}, {b}, {c} ల Λ°m వరుసగా {x}, {y}, {z} S cm² mol⁻¹. కోల్‌రాష్ నియమంతో {w} Λ°m కనుగొనండి.",
  "q3":"{c} M ఎసిటిక్ ఆమ్ల ద్రావణానికి Λm = {L} S cm² mol⁻¹ (Λ°m = 390.5). అయనీకరణ అవధి α, Ka కనుగొనండి.",
  "q4":"ఘట స్థిరాంకం {k} cm⁻¹ ఉన్న ఘటంలో {c} M ద్రావణం నింపితే నిరోధం {R} Ω. κ, Λm కనుగొనండి."
 },
 ta:{
  "sw.n0":"பொட்டாசியம் குளோரைடு","sw.n1":"சோடியம் குளோரைடு","sw.n2":"ஹைட்ரோகுளோரிக் அமிலம்","sw.n3":"அசிட்டிக் அமிலம்","sw.st_tap":"குழாய் நீர் அதில் கரைந்த உப்புகளால் மின்சாரத்தைக் கடத்துகிறது.","sw.st_battery":"மின்கலத்தில் உள்ள வலிமையான அமிலம் பெரிய மின்னோட்டங்களைச் சுமக்கிறது.","sw.st_vinegar":"வினிகர் என்பது நீர்த்த அசிட்டிக் அமிலம்.","sw.st_meter":"தொழிற்சாலைகள் கடத்துத்திறன் அளவியால் நீரின் தூய்மையைச் சரிபார்க்கின்றன.","sw.boardMilli":"பலகையில்: {nm} ({el}), செறிவு லிட்டருக்கு {c} ஆயிரத்தில் ஒரு பங்கு மோல், கலன் மாறிலி G* = {k} cm⁻¹ (தகடுகளுக்கு இடையிலான தூரம் ÷ தகட்டின் பரப்பு).","sw.boardM":"பலகையில்: {nm} ({el}), செறிவு {c} M (லிட்டருக்கு மோல்), கலன் மாறிலி G* = {k} cm⁻¹ (தகடுகளுக்கு இடையிலான தூரம் ÷ தகட்டின் பரப்பு).","sw.idea":"<b>அயனிகள்</b> (மின்னூட்டம் கொண்ட துகள்கள்) நகர்வதால் கரைசல் வழியே மின்னோட்டம் பாய்கிறது. அதிக அயனிகளும் வேகமான அயனிகளும் சிறந்த கடத்தியை உருவாக்குகின்றன.","sw.weak":"அசிட்டிக் அமிலம் ஒரு <b>வலுக்குறைந்த</b> மின்பகுளி: இங்கே அதன் மூலக்கூறுகளில் {a} % மட்டுமே அயனிகளாகப் பிரிகின்றன.","sw.strong0":"பொட்டாசியம் குளோரைடு ஒரு <b>வலிமையான</b> மின்பகுளி: அது முழுமையாக அயனிகளாகப் பிரிகிறது.","sw.strong1":"சோடியம் குளோரைடு ஒரு <b>வலிமையான</b> மின்பகுளி: அது முழுமையாக அயனிகளாகப் பிரிகிறது.","sw.strong2":"ஹைட்ரோகுளோரிக் அமிலம் ஒரு <b>வலிமையான</b> மின்பகுளி: அது முழுமையாக அயனிகளாகப் பிரிகிறது. H⁺ அயனிகள் எல்லாவற்றிலும் வேகமானவை, எனவே அமிலங்கள் மிகச் சிறப்பாகக் கடத்துகின்றன.","sw.strong3":"அசிட்டிக் அமிலம் ஒரு <b>வலிமையான</b> மின்பகுளி: அது முழுமையாக அயனிகளாகப் பிரிகிறது.","sw.kapM":"எனவே கரைசலின் கடத்துத்திறன் κ = <b>{k}</b> ({u}: ஒரு cm க்கு சீமென்ஸின் ஆயிரத்தில் ஒரு பங்கு; அதிகம் என்றால் மின்னோட்டம் எளிதாகப் பாயும்). இந்தக் கலனில் மின்தடை G* ÷ κ = <b>{R}</b>.","sw.kapU":"எனவே கரைசலின் கடத்துத்திறன் κ = <b>{k}</b> ({u}: ஒரு cm க்கு சீமென்ஸின் பத்து லட்சத்தில் ஒரு பங்கு; அதிகம் என்றால் மின்னோட்டம் எளிதாகப் பாயும்). இந்தக் கலனில் மின்தடை G* ÷ κ = <b>{R}</b>.","sw.dilute":"நீர்த்தால் ஒவ்வொரு cm³ இலும் குறைவான அயனிகள் மிஞ்சுகின்றன, எனவே κ குறைகிறது; அப்போது ஒவ்வோர் அயனியும் சற்றுச் சுதந்திரமாக நகர்ந்தாலும் கூட.","sw.diluteWeak":"நீர்த்தால் ஒவ்வொரு cm³ இலும் குறைவான அயனிகள் மிஞ்சுகின்றன, எனவே κ குறைகிறது; அப்போது ஒவ்வோர் அயனியும் சற்றுச் சுதந்திரமாக நகர்ந்தாலும், அதிக அமிலம் அயனிகளாகப் பிரிந்தாலும் கூட.","sw.meterT":"அளவிகள் 0.01 M பொட்டாசியம் குளோரைடால் சரிபார்க்கப்படுகின்றன; அது 1413 μS/cm காட்டுகிறது.","sw.tapT":"காய்ச்சி வடித்த நீரில் கிட்டத்தட்ட அயனிகள் இல்லை, எனவே அது அரிதாகவே கடத்துகிறது.","sw.try":"முயன்று பாருங்கள்: செறிவைக் குறைத்து, κ குறைவதையும் மின்தடை கூடுவதையும் பாருங்கள்.",
  "name":"கடத்துத்தன்மை, கோல்ராஷ் விதி",
  "fsub":"மோலார் கடத்துத்திறன் Λm = κ × 1000 ÷ c நீர்த்தலில் கூடுகிறது; வலிமை மிகு மின்பகுளிகளுக்கு Λm = Λ°m − A√c, Λ°m அயனிகளின் வரம்புக் கடத்துத்திறன்களின் கூடுதல்",
  "idea":"கரைசலில் மின்னோட்டத்தை அயனிகள் சுமக்கின்றன. கடத்துத்திறன் κ (S/cm) அயனிகளின் எண்ணிக்கையைப் பொறுத்தது; மோலார் கடத்துத்திறன் Λm = κ × 1000 ÷ c ஒரு மோல் எவ்வளவு கடத்தும் எனக் காட்டுகிறது. நீர்த்தால் κ குறைகிறது (ஒரு cm³ இல் குறைவான அயனிகள்), ஆனால் Λm கூடுகிறது (அயனிகள் தடையின்றி நகர்கின்றன, வலிமை குறை மின்பகுளிகள் அதிகம் அயனியாகின்றன). கோல்ராஷ்: முடிவிலா நீர்த்தலில் ஒவ்வொரு அயனியும் தன் பங்கைச் சேர்க்கிறது, Λ°m = ν₊λ°₊ + ν₋λ°₋; எனவே வலிமை குறை மின்பகுளியின் Λ°m வலிமை மிகு மின்பகுளிகளிலிருந்து கிடைக்கிறது.",
  "p.el":"மின்பகுளி","p.c":"செறிவு c","p.k":"கலன் மாறிலி G* = l ÷ A",
  "ex.tap":"🚰 குழாய் நீரும் காய்ச்சி வடித்த நீரும்","ex.battery":"🔋 மின்கல அமிலம் (வலிமை மிகு அமிலம்)","ex.vinegar":"🍶 வினிகர்: வலிமை குறை மின்பகுளி","ex.meter":"🏭 நீர்த் தூய்மை மீட்டர்",
  "el.kcl":"பொட்டாசியம் குளோரைடு","el.nacl":"சோடியம் குளோரைடு","el.hcl":"ஹைட்ரோகுளோரிக் அமிலம்","el.ac":"அசிட்டிக் அமிலம்",
  "v.el":"மின்பகுளி","v.a":"அயனியாதல் அளவு α","v.G":"கடத்துத்தன்மை G","v.R":"மின்தடை R",
  "t1":"{el}, c = {c} M இல்: Λm = {L} S cm² mol⁻¹, எனவே கடத்துத்திறன் κ = Λm × c ÷ 1000 = {k}.",
  "t2s":"{el} வலிமை மிகு மின்பகுளி, முழுமையாக அயனியானது. c கூடும்போது Λm சிறிதே குறைகிறது (Λm = {L0} − {A}√c), ஏனெனில் நெருக்கமான அயனிகள் ஒன்றையொன்று இழுக்கின்றன. நேர்கோட்டை c = 0 வரை நீட்டி Λ°m = {L0} எனப் படியுங்கள்.",
  "t2w":"அசிட்டிக் அமிலம் வலிமை குறை மின்பகுளி: இங்கு α = {a} % மட்டுமே அயனியாகியுள்ளது. நீர்த்தல் அயனியாதலைக் கூட்டுகிறது, எனவே c = 0 அருகே Λm வேகமாக உயர்கிறது, நேர்கோடு கிடைக்காது. இதன் Λ°m = {L0} கோல்ராஷ் விதியால் கிடைக்கிறது.",
  "t3":"கேளுங்கள்: கரைசலை நீர்த்தால் κ குறைகிறது, ஆனால் Λm கூடுகிறது. இரண்டும் எப்படிச் சரி? (κ ஒரு cm³ இல் உள்ள அயனிகளை எண்ணுகிறது; Λm ஒரு மோலின் கடத்தும் திறன், அது எவ்வளவு பரவியிருந்தாலும்.)",
  "t4.tap":"குழாய் நீரில் கரைந்த உப்புகள் உள்ளன, சுமார் 200–800 μS/cm. காய்ச்சி வடித்த நீரில் அயனிகள் ஏறக்குறைய இல்லை, சுமார் 1 μS/cm, எனவே மிகக் குறைவாகக் கடத்துகிறது. ஒரு சிட்டிகை உப்பு சேர்த்தவுடன் கடத்தத் தொடங்குகிறது.",
  "t4.battery":"அமிலங்கள் நன்றாகக் கடத்துகின்றன, ஏனெனில் H⁺ அயனிகள் மிக வேகமாக நகர்கின்றன (λ°(H⁺) ≈ 350 S cm² mol⁻¹, Na⁺ ஐ விட சுமார் ஐந்து மடங்கு). அதனால் கார் மின்கலத்தின் வலிமை மிகு அமிலம் பெரிய மின்னோட்டத்தை எளிதில் சுமக்கிறது.",
  "t4.vinegar":"வினிகர் நீர்த்த அசிட்டிக் அமிலம். அதே செறிவில் இது ஹைட்ரோகுளோரிக் அமிலத்தை விட மிகக் குறைவாகக் கடத்துகிறது, ஏனெனில் அதன் பெரும்பாலான மூலக்கூறுகள் அயனியாவதில்லை. வலிமை மிகு அமிலத்தில் விளக்கு பிரகாசமாகவும் வினிகரில் மங்கலாகவும் எரிகிறது.",
  "t4.meter":"மருந்துத் தொழிற்சாலைகள், ஆர்-ஓ நிலையங்களின் தூய்மை மீட்டர்கள் κ ஐ அளக்கின்றன. அவை 0.01 M KCl கொண்டு சரிபார்க்கப்படுகின்றன; அதன் κ 25 °C இல் 1413 μS/cm. மிகத் தூய நீர் 0.1 μS/cm க்கும் குறைவாகக் காட்டும்.",
  "c.graph":"Λm எதிர் √c","c.kohl":"நேர்கோடு → Λ°m","c.noext":"வலிமை குறை: நேர்கோடு இல்லை",
  "c.cat":"← நேர் அயனிகள்","c.an":"எதிர் அயனிகள் →",
  "c.tap":"கலனில் குழாய் நீர்","c.battery":"கலனில் வலிமை மிகு அமிலம்","c.vinegar":"கலனில் வினிகர்","c.meter":"தூய்மை மீட்டர் ஆய்வுமுனை",
  "q1":"பலகையில்: {el}, {c} M, கலன் மாறிலி G* = {k} cm⁻¹. Λm, கடத்துத்திறன் κ, கடத்துத்தன்மை G காண்க.",
  "q2":"{a}, {b}, {c} இவற்றின் Λ°m முறையே {x}, {y}, {z} S cm² mol⁻¹. கோல்ராஷ் விதிப்படி {w} இன் Λ°m காண்க.",
  "q3":"{c} M அசிட்டிக் அமிலக் கரைசலின் Λm = {L} S cm² mol⁻¹ (Λ°m = 390.5). அயனியாதல் அளவு α, Ka காண்க.",
  "q4":"கலன் மாறிலி {k} cm⁻¹ உள்ள கலனில் {c} M கரைசல் நிரப்பினால் மின்தடை {R} Ω. κ, Λm காண்க."
 },
 kn:{
  "sw.n0":"ಪೊಟ್ಯಾಸಿಯಂ ಕ್ಲೋರೈಡ್","sw.n1":"ಸೋಡಿಯಂ ಕ್ಲೋರೈಡ್","sw.n2":"ಹೈಡ್ರೋಕ್ಲೋರಿಕ್ ಆಮ್ಲ","sw.n3":"ಅಸಿಟಿಕ್ ಆಮ್ಲ","sw.st_tap":"ನಲ್ಲಿ ನೀರು ಅದರಲ್ಲಿ ಕರಗಿದ ಲವಣಗಳಿಂದಾಗಿ ವಿದ್ಯುತ್ ವಾಹಕವಾಗುತ್ತದೆ.","sw.st_battery":"ಬ್ಯಾಟರಿಯ ಪ್ರಬಲ ಆಮ್ಲ ದೊಡ್ಡ ವಿದ್ಯುತ್ ಪ್ರವಾಹಗಳನ್ನು ಒಯ್ಯುತ್ತದೆ.","sw.st_vinegar":"ವಿನೆಗರ್ ಎಂದರೆ ದುರ್ಬಲಗೊಳಿಸಿದ ಅಸಿಟಿಕ್ ಆಮ್ಲ.","sw.st_meter":"ಕಾರ್ಖಾನೆಗಳು ವಾಹಕತೆ ಮೀಟರ್‌ನಿಂದ ನೀರಿನ ಶುದ್ಧತೆಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತವೆ.","sw.boardMilli":"ಫಲಕದಲ್ಲಿ: {nm} ({el}), ಸಾರತೆ ಲೀಟರಿಗೆ {c} ಸಾವಿರದಲ್ಲೊಂದು ಮೋಲ್, ಕೋಶ ಸ್ಥಿರಾಂಕ G* = {k} cm⁻¹ (ಫಲಕಗಳ ನಡುವಿನ ದೂರ ÷ ಫಲಕದ ವಿಸ್ತೀರ್ಣ).","sw.boardM":"ಫಲಕದಲ್ಲಿ: {nm} ({el}), ಸಾರತೆ {c} M (ಲೀಟರಿಗೆ ಮೋಲ್), ಕೋಶ ಸ್ಥಿರಾಂಕ G* = {k} cm⁻¹ (ಫಲಕಗಳ ನಡುವಿನ ದೂರ ÷ ಫಲಕದ ವಿಸ್ತೀರ್ಣ).","sw.idea":"<b>ಅಯಾನುಗಳು</b> (ಆವೇಶಿತ ಕಣಗಳು) ಚಲಿಸುವುದರಿಂದ ದ್ರಾವಣದ ಮೂಲಕ ವಿದ್ಯುತ್ ಹರಿಯುತ್ತದೆ. ಹೆಚ್ಚು ಅಯಾನುಗಳು ಮತ್ತು ವೇಗದ ಅಯಾನುಗಳು ಉತ್ತಮ ವಾಹಕವನ್ನು ಮಾಡುತ್ತವೆ.","sw.weak":"ಅಸಿಟಿಕ್ ಆಮ್ಲ ಒಂದು <b>ದುರ್ಬಲ</b> ವಿದ್ಯುದ್ವಿಭಜ್ಯ: ಇಲ್ಲಿ ಅದರ ಅಣುಗಳಲ್ಲಿ {a} % ಮಾತ್ರ ಅಯಾನುಗಳಾಗಿ ಒಡೆಯುತ್ತವೆ.","sw.strong0":"ಪೊಟ್ಯಾಸಿಯಂ ಕ್ಲೋರೈಡ್ ಒಂದು <b>ಪ್ರಬಲ</b> ವಿದ್ಯುದ್ವಿಭಜ್ಯ: ಅದು ಸಂಪೂರ್ಣವಾಗಿ ಅಯಾನುಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ.","sw.strong1":"ಸೋಡಿಯಂ ಕ್ಲೋರೈಡ್ ಒಂದು <b>ಪ್ರಬಲ</b> ವಿದ್ಯುದ್ವಿಭಜ್ಯ: ಅದು ಸಂಪೂರ್ಣವಾಗಿ ಅಯಾನುಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ.","sw.strong2":"ಹೈಡ್ರೋಕ್ಲೋರಿಕ್ ಆಮ್ಲ ಒಂದು <b>ಪ್ರಬಲ</b> ವಿದ್ಯುದ್ವಿಭಜ್ಯ: ಅದು ಸಂಪೂರ್ಣವಾಗಿ ಅಯಾನುಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ. H⁺ ಅಯಾನುಗಳು ಎಲ್ಲಕ್ಕಿಂತ ವೇಗವಾದವು, ಆದ್ದರಿಂದ ಆಮ್ಲಗಳು ಅತ್ಯುತ್ತಮವಾಗಿ ವಾಹಕವಾಗುತ್ತವೆ.","sw.strong3":"ಅಸಿಟಿಕ್ ಆಮ್ಲ ಒಂದು <b>ಪ್ರಬಲ</b> ವಿದ್ಯುದ್ವಿಭಜ್ಯ: ಅದು ಸಂಪೂರ್ಣವಾಗಿ ಅಯಾನುಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ.","sw.kapM":"ಆದ್ದರಿಂದ ದ್ರಾವಣದ ವಾಹಕತೆ κ = <b>{k}</b> ({u}: ಪ್ರತಿ cm ಗೆ ಸೀಮೆನ್ಸ್‌ನ ಸಾವಿರದಲ್ಲೊಂದು ಭಾಗ; ಹೆಚ್ಚು ಎಂದರೆ ವಿದ್ಯುತ್ ಸುಲಭವಾಗಿ ಹರಿಯುತ್ತದೆ). ಈ ಕೋಶದಲ್ಲಿ ರೋಧ G* ÷ κ = <b>{R}</b>.","sw.kapU":"ಆದ್ದರಿಂದ ದ್ರಾವಣದ ವಾಹಕತೆ κ = <b>{k}</b> ({u}: ಪ್ರತಿ cm ಗೆ ಸೀಮೆನ್ಸ್‌ನ ಹತ್ತು ಲಕ್ಷದಲ್ಲೊಂದು ಭಾಗ; ಹೆಚ್ಚು ಎಂದರೆ ವಿದ್ಯುತ್ ಸುಲಭವಾಗಿ ಹರಿಯುತ್ತದೆ). ಈ ಕೋಶದಲ್ಲಿ ರೋಧ G* ÷ κ = <b>{R}</b>.","sw.dilute":"ದುರ್ಬಲಗೊಳಿಸಿದರೆ ಪ್ರತಿ cm³ ನಲ್ಲಿ ಕಡಿಮೆ ಅಯಾನುಗಳು ಉಳಿಯುತ್ತವೆ, ಆದ್ದರಿಂದ κ ಇಳಿಯುತ್ತದೆ; ಆಗ ಪ್ರತಿ ಅಯಾನು ಸ್ವಲ್ಪ ಹೆಚ್ಚು ಸ್ವತಂತ್ರವಾಗಿ ಚಲಿಸಿದರೂ ಸಹ.","sw.diluteWeak":"ದುರ್ಬಲಗೊಳಿಸಿದರೆ ಪ್ರತಿ cm³ ನಲ್ಲಿ ಕಡಿಮೆ ಅಯಾನುಗಳು ಉಳಿಯುತ್ತವೆ, ಆದ್ದರಿಂದ κ ಇಳಿಯುತ್ತದೆ; ಆಗ ಪ್ರತಿ ಅಯಾನು ಸ್ವಲ್ಪ ಹೆಚ್ಚು ಸ್ವತಂತ್ರವಾಗಿ ಚಲಿಸಿದರೂ, ಹೆಚ್ಚು ಆಮ್ಲ ಅಯಾನುಗಳಾಗಿ ಒಡೆದರೂ ಸಹ.","sw.meterT":"ಮೀಟರ್‌ಗಳನ್ನು 0.01 M ಪೊಟ್ಯಾಸಿಯಂ ಕ್ಲೋರೈಡ್‌ನಿಂದ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ; ಅದು 1413 μS/cm ತೋರಿಸುತ್ತದೆ.","sw.tapT":"ಬಟ್ಟಿ ಇಳಿಸಿದ ನೀರಿನಲ್ಲಿ ಬಹುತೇಕ ಅಯಾನುಗಳಿಲ್ಲ, ಆದ್ದರಿಂದ ಅದು ಕಷ್ಟದಿಂದ ವಾಹಕವಾಗುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಸಾರತೆಯನ್ನು ಕಡಿಮೆ ಮಾಡಿ, κ ಇಳಿಯುವುದನ್ನು ಮತ್ತು ರೋಧ ಏರುವುದನ್ನು ನೋಡಿ.",
  "name":"ವಾಹಕತ್ವ ಮತ್ತು ಕೊಲ್‌ರಾಷ್ ನಿಯಮ",
  "fsub":"ಮೋಲಾರ್ ವಾಹಕತೆ Λm = κ × 1000 ÷ c ದುರ್ಬಲಗೊಳಿಸಿದಾಗ ಏರುತ್ತದೆ; ಪ್ರಬಲ ವಿದ್ಯುದ್ವಿಭಜ್ಯಗಳಿಗೆ Λm = Λ°m − A√c, Λ°m ಅಯಾನುಗಳ ಮಿತಿ ವಾಹಕತೆಗಳ ಮೊತ್ತ",
  "idea":"ದ್ರಾವಣದಲ್ಲಿ ವಿದ್ಯುತ್ತನ್ನು ಅಯಾನುಗಳು ಒಯ್ಯುತ್ತವೆ. ವಾಹಕತೆ κ (S/cm) ಅಯಾನುಗಳ ಸಂಖ್ಯೆಯನ್ನು ಅವಲಂಬಿಸಿದೆ; ಮೋಲಾರ್ ವಾಹಕತೆ Λm = κ × 1000 ÷ c ಒಂದು ಮೋಲ್ ಎಷ್ಟು ವಾಹಕ ಎಂದು ತಿಳಿಸುತ್ತದೆ. ದುರ್ಬಲಗೊಳಿಸಿದಾಗ κ ಇಳಿಯುತ್ತದೆ (ಒಂದು cm³ ನಲ್ಲಿ ಕಡಿಮೆ ಅಯಾನುಗಳು), ಆದರೆ Λm ಏರುತ್ತದೆ (ಅಯಾನುಗಳು ಸ್ವತಂತ್ರವಾಗಿ ಚಲಿಸುತ್ತವೆ, ದುರ್ಬಲ ವಿದ್ಯುದ್ವಿಭಜ್ಯಗಳು ಹೆಚ್ಚು ಅಯಾನೀಕರಣಗೊಳ್ಳುತ್ತವೆ). ಕೊಲ್‌ರಾಷ್: ಅನಂತ ದುರ್ಬಲತೆಯಲ್ಲಿ ಪ್ರತಿ ಅಯಾನು ತನ್ನ ಪಾಲು ಸೇರಿಸುತ್ತದೆ, Λ°m = ν₊λ°₊ + ν₋λ°₋; ಹೀಗಾಗಿ ದುರ್ಬಲ ವಿದ್ಯುದ್ವಿಭಜ್ಯದ Λ°m ಪ್ರಬಲವಾದವುಗಳಿಂದ ಸಿಗುತ್ತದೆ.",
  "p.el":"ವಿದ್ಯುದ್ವಿಭಜ್ಯ","p.c":"ಸಾರತೆ c","p.k":"ಕೋಶ ಸ್ಥಿರಾಂಕ G* = l ÷ A",
  "ex.tap":"🚰 ನಲ್ಲಿ ನೀರು ಮತ್ತು ಬಟ್ಟಿ ಇಳಿಸಿದ ನೀರು","ex.battery":"🔋 ಬ್ಯಾಟರಿ ಆಮ್ಲ (ಪ್ರಬಲ ಆಮ್ಲ)","ex.vinegar":"🍶 ವಿನೆಗರ್: ದುರ್ಬಲ ವಿದ್ಯುದ್ವಿಭಜ್ಯ","ex.meter":"🏭 ನೀರಿನ ಶುದ್ಧತೆ ಮೀಟರ್",
  "el.kcl":"ಪೊಟ್ಯಾಸಿಯಮ್ ಕ್ಲೋರೈಡ್","el.nacl":"ಸೋಡಿಯಮ್ ಕ್ಲೋರೈಡ್","el.hcl":"ಹೈಡ್ರೋಕ್ಲೋರಿಕ್ ಆಮ್ಲ","el.ac":"ಅಸಿಟಿಕ್ ಆಮ್ಲ",
  "v.el":"ವಿದ್ಯುದ್ವಿಭಜ್ಯ","v.a":"ಅಯಾನೀಕರಣ ಮಟ್ಟ α","v.G":"ವಾಹಕತ್ವ G","v.R":"ರೋಧ R",
  "t1":"{el}, c = {c} M ನಲ್ಲಿ: Λm = {L} S cm² mol⁻¹, ಆದ್ದರಿಂದ ವಾಹಕತೆ κ = Λm × c ÷ 1000 = {k}.",
  "t2s":"{el} ಪ್ರಬಲ ವಿದ್ಯುದ್ವಿಭಜ್ಯ, ಪೂರ್ತಿ ಅಯಾನೀಕರಣಗೊಂಡಿದೆ. c ಏರಿದಾಗ Λm ಸ್ವಲ್ಪವೇ ಇಳಿಯುತ್ತದೆ (Λm = {L0} − {A}√c), ಏಕೆಂದರೆ ಒತ್ತೊತ್ತಾದ ಅಯಾನುಗಳು ಒಂದನ್ನೊಂದು ಎಳೆಯುತ್ತವೆ. ಸರಳರೇಖೆಯನ್ನು c = 0 ವರೆಗೆ ವಿಸ್ತರಿಸಿ Λ°m = {L0} ಓದಿ.",
  "t2w":"ಅಸಿಟಿಕ್ ಆಮ್ಲ ದುರ್ಬಲ ವಿದ್ಯುದ್ವಿಭಜ್ಯ: ಇಲ್ಲಿ α = {a} % ಮಾತ್ರ ಅಯಾನೀಕರಣಗೊಂಡಿದೆ. ದುರ್ಬಲಗೊಳಿಸುವಿಕೆ ಹೆಚ್ಚು ಅಯಾನೀಕರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ c = 0 ಬಳಿ Λm ವೇಗವಾಗಿ ಏರುತ್ತದೆ, ಸರಳರೇಖೆ ಬರುವುದಿಲ್ಲ. ಇದರ Λ°m = {L0} ಕೊಲ್‌ರಾಷ್ ನಿಯಮದಿಂದ ಸಿಗುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ದ್ರಾವಣವನ್ನು ದುರ್ಬಲಗೊಳಿಸಿದಾಗ κ ಇಳಿಯುತ್ತದೆ, ಆದರೆ Λm ಏರುತ್ತದೆ. ಎರಡೂ ಹೇಗೆ ಸರಿ? (κ ಒಂದು cm³ ನ ಅಯಾನುಗಳನ್ನು ಎಣಿಸುತ್ತದೆ; Λm ಒಂದು ಮೋಲ್‌ನ ವಾಹಕ ಶಕ್ತಿ, ಅದು ಎಷ್ಟೇ ಹರಡಿರಲಿ.)",
  "t4.tap":"ನಲ್ಲಿ ನೀರಿನಲ್ಲಿ ಕರಗಿದ ಲವಣಗಳಿವೆ, ಸುಮಾರು 200–800 μS/cm. ಬಟ್ಟಿ ಇಳಿಸಿದ ನೀರಿನಲ್ಲಿ ಬಹುತೇಕ ಅಯಾನುಗಳಿಲ್ಲ, ಸುಮಾರು 1 μS/cm, ಆದ್ದರಿಂದ ತುಂಬಾ ಕಡಿಮೆ ವಾಹಕ. ಚಿಟಿಕೆ ಉಪ್ಪು ಹಾಕಿದರೆ ತಕ್ಷಣ ವಾಹಕವಾಗುತ್ತದೆ.",
  "t4.battery":"ಆಮ್ಲಗಳು ಉತ್ತಮ ವಾಹಕಗಳು, ಏಕೆಂದರೆ H⁺ ಅಯಾನುಗಳು ಅತಿ ವೇಗವಾಗಿ ಚಲಿಸುತ್ತವೆ (λ°(H⁺) ≈ 350 S cm² mol⁻¹, Na⁺ ನ ಸುಮಾರು ಐದು ಪಟ್ಟು). ಹೀಗಾಗಿ ಕಾರಿನ ಬ್ಯಾಟರಿಯ ಪ್ರಬಲ ಆಮ್ಲ ದೊಡ್ಡ ವಿದ್ಯುತ್ತನ್ನು ಸುಲಭವಾಗಿ ಒಯ್ಯುತ್ತದೆ.",
  "t4.vinegar":"ವಿನೆಗರ್ ದುರ್ಬಲ ಅಸಿಟಿಕ್ ಆಮ್ಲ. ಅದೇ ಸಾರತೆಯಲ್ಲಿ ಇದು ಹೈಡ್ರೋಕ್ಲೋರಿಕ್ ಆಮ್ಲಕ್ಕಿಂತ ತುಂಬಾ ಕಡಿಮೆ ವಾಹಕ, ಏಕೆಂದರೆ ಅದರ ಹೆಚ್ಚಿನ ಅಣುಗಳು ಅಯಾನೀಕರಣಗೊಳ್ಳುವುದಿಲ್ಲ. ಪ್ರಬಲ ಆಮ್ಲದಲ್ಲಿ ಬಲ್ಬ್ ಪ್ರಕಾಶವಾಗಿ, ವಿನೆಗರ್‌ನಲ್ಲಿ ಮಂದವಾಗಿ ಉರಿಯುತ್ತದೆ.",
  "t4.meter":"ಔಷಧ ಕಾರ್ಖಾನೆಗಳು ಮತ್ತು ಆರ್-ಓ ಘಟಕಗಳ ಶುದ್ಧತೆ ಮೀಟರ್‌ಗಳು κ ಅಳೆಯುತ್ತವೆ. ಅವನ್ನು 0.01 M KCl ನಿಂದ ಪರಿಶೀಲಿಸುತ್ತಾರೆ; ಅದರ κ 25 °C ನಲ್ಲಿ 1413 μS/cm. ಅತಿ ಶುದ್ಧ ನೀರು 0.1 μS/cm ಗಿಂತ ಕಡಿಮೆ ತೋರಿಸುತ್ತದೆ.",
  "c.graph":"Λm ಮತ್ತು √c","c.kohl":"ಸರಳರೇಖೆ → Λ°m","c.noext":"ದುರ್ಬಲ: ಸರಳರೇಖೆ ಇಲ್ಲ",
  "c.cat":"← ಧನ ಅಯಾನುಗಳು","c.an":"ಋಣ ಅಯಾನುಗಳು →",
  "c.tap":"ಕೋಶದಲ್ಲಿ ನಲ್ಲಿ ನೀರು","c.battery":"ಕೋಶದಲ್ಲಿ ಪ್ರಬಲ ಆಮ್ಲ","c.vinegar":"ಕೋಶದಲ್ಲಿ ವಿನೆಗರ್","c.meter":"ಶುದ್ಧತೆ ಮೀಟರ್ ಶೋಧಕ",
  "q1":"ಫಲಕದಲ್ಲಿ: {el}, {c} M, ಕೋಶ ಸ್ಥಿರಾಂಕ G* = {k} cm⁻¹. Λm, ವಾಹಕತೆ κ ಮತ್ತು ವಾಹಕತ್ವ G ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"{a}, {b}, {c} ಗಳ Λ°m ಕ್ರಮವಾಗಿ {x}, {y}, {z} S cm² mol⁻¹. ಕೊಲ್‌ರಾಷ್ ನಿಯಮದಿಂದ {w} ನ Λ°m ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"{c} M ಅಸಿಟಿಕ್ ಆಮ್ಲ ದ್ರಾವಣದ Λm = {L} S cm² mol⁻¹ (Λ°m = 390.5). ಅಯಾನೀಕರಣ ಮಟ್ಟ α ಮತ್ತು Ka ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಕೋಶ ಸ್ಥಿರಾಂಕ {k} cm⁻¹ ಇರುವ ಕೋಶದಲ್ಲಿ {c} M ದ್ರಾವಣ ತುಂಬಿದಾಗ ರೋಧ {R} Ω. κ ಮತ್ತು Λm ಕಂಡುಹಿಡಿಯಿರಿ."
 }
}),
kw:{
  en:{law:["kohlrausch","molar conductivity","molar conductance","limiting molar","electrolytic conductance","conductivity of","conductance","cell constant","strong electrolyte","weak electrolyte"],
    ex:{tap:["tap water","distilled water","drinking water","tds"],battery:["battery acid","strong acid","hydrochloric"],vinegar:["vinegar","acetic acid","ethanoic","weak acid"],meter:["purity meter","conductivity meter","water purity","calibrat","kcl"]},
    param:{c:["concentration"],k:["constant"]},kc:["kohlrausch","molar conductivity","molar conductance","cell constant","conductivity of"],
    kcl:["kcl","potassium chloride"],nacl:["nacl","sodium chloride","common salt"],hcl:["hcl","hydrochloric","battery acid","strong acid"],ac:["acetic","ethanoic","vinegar","ch3cooh","ch₃cooh","weak acid"],cc:["cell constant"],k2:["kohlrausch","molar conductivity"]},
  es:{law:["kohlrausch","conductividad molar","conductancia","constante de celda","electrolito fuerte","electrolito débil","conductividad del"],
    ex:{tap:["agua del grifo","agua destilada","agua potable"],battery:["ácido de batería","ácido fuerte","clorhídrico"],vinegar:["vinagre","ácido acético","ácido débil"],meter:["medidor de pureza","conductímetro","pureza del agua"]},
    param:{c:["concentración"],k:["constante"]},kc:["kohlrausch","conductividad molar","conductancia","constante de celda","conductividad del"],
    kcl:["cloruro de potasio"],nacl:["cloruro de sodio","sal común"],hcl:["clorhídrico","ácido de batería"],ac:["acético","vinagre"],cc:["constante de celda"],k2:["kohlrausch","conductividad molar"]},
  hi:{law:["कोलराउश","मोलर चालकता","चालकत्व","चालकता","सेल स्थिरांक","विद्युत-अपघट्य"],
    ex:{tap:["नल के पानी","नल का पानी","आसुत जल"],battery:["बैटरी का अम्ल","बैटरी अम्ल","प्रबल अम्ल"],vinegar:["सिरक","ऐसीटिक","दुर्बल अम्ल"],meter:["शुद्धता मीटर","चालकता मीटर"]},
    param:{c:["सांद्रता"],k:["सेल स्थिरांक"]},kc:["कोलराउश","मोलर चालकता","चालकत्व","चालकता"],
    kcl:["पोटैशियम क्लोराइड"],nacl:["सोडियम क्लोराइड","नल के पानी"],hcl:["हाइड्रोक्लोरिक","बैटरी","प्रबल अम्ल"],ac:["ऐसीटिक","सिरक"],cc:["सेल स्थिरांक"],k2:["कोलराउश","मोलर चालकता"]},
  te:{law:["కోల్‌రాష్","మోలార్ వాహకత","వాహకత్వ","వాహకత","ఘట స్థిరాంక","విద్యుద్విశ్లేష్య"],
    ex:{tap:["కుళాయి నీ","స్వేదన జల"],battery:["బ్యాటరీ ఆమ్ల","బలమైన ఆమ్ల"],vinegar:["వెనిగర్","ఎసిటిక్","బలహీన ఆమ్ల"],meter:["స్వచ్ఛత మీటర్","వాహకత మీటర్"]},
    param:{c:["గాఢత"],k:["ఘట స్థిరాంక"]},kc:["కోల్‌రాష్","మోలార్ వాహకత","వాహకత్వ","వాహకత"],
    kcl:["పొటాషియం క్లోరైడ్"],nacl:["సోడియం క్లోరైడ్","కుళాయి నీ"],hcl:["హైడ్రోక్లోరిక్","బ్యాటరీ ఆమ్ల"],ac:["ఎసిటిక్","వెనిగర్"],cc:["ఘట స్థిరాంక"],k2:["కోల్‌రాష్","మోలార్ వాహకత"]},
  ta:{law:["கோல்ராஷ்","மோலார் கடத்துத்திறன்","கடத்துத்திறன்","கடத்துத்தன்மை","கலன் மாறிலி","மின்பகுளி"],
    ex:{tap:["குழாய் நீர","காய்ச்சி வடித்த நீர"],battery:["மின்கல அமில","பேட்டரி அமில","வலிமை மிகு அமில"],vinegar:["வினிகர","அசிட்டிக்","வலிமை குறை அமில"],meter:["தூய்மை மீட்டர","கடத்துத்திறன் மீட்டர"]},
    param:{c:["செறிவு"],k:["கலன் மாறிலி"]},kc:["கோல்ராஷ்","மோலார் கடத்துத்திறன்","கடத்துத்திறன்","கடத்துத்தன்மை"],
    kcl:["பொட்டாசியம் குளோரைடு"],nacl:["சோடியம் குளோரைடு","குழாய் நீர"],hcl:["ஹைட்ரோகுளோரிக்","மின்கல அமில","பேட்டரி அமில"],ac:["அசிட்டிக்","வினிகர"],cc:["கலன் மாறிலி"],k2:["கோல்ராஷ்","மோலார் கடத்துத்திறன்"]},
  kn:{law:["ಕೊಲ್‌ರಾಷ್","ಮೋಲಾರ್ ವಾಹಕತೆ","ವಾಹಕತ್ವ","ವಾಹಕತೆ","ಕೋಶ ಸ್ಥಿರಾಂಕ","ವಿದ್ಯುದ್ವಿಭಜ್ಯ"],
    ex:{tap:["ನಲ್ಲಿ ನೀರ","ಬಟ್ಟಿ ಇಳಿಸಿದ ನೀರ"],battery:["ಬ್ಯಾಟರಿ ಆಮ್ಲ","ಪ್ರಬಲ ಆಮ್ಲ"],vinegar:["ವಿನೆಗರ್","ಅಸಿಟಿಕ್","ದುರ್ಬಲ ಆಮ್ಲ"],meter:["ಶುದ್ಧತೆ ಮೀಟರ್","ವಾಹಕತೆ ಮೀಟರ್"]},
    param:{c:["ಸಾರತೆ"],k:["ಕೋಶ ಸ್ಥಿರಾಂಕ"]},kc:["ಕೊಲ್‌ರಾಷ್","ಮೋಲಾರ್ ವಾಹಕತೆ","ವಾಹಕತ್ವ","ವಾಹಕತೆ"],
    kcl:["ಪೊಟ್ಯಾಸಿಯಮ್ ಕ್ಲೋರೈಡ್"],nacl:["ಸೋಡಿಯಮ್ ಕ್ಲೋರೈಡ್","ನಲ್ಲಿ ನೀರ"],hcl:["ಹೈಡ್ರೋಕ್ಲೋರಿಕ್","ಬ್ಯಾಟರಿ ಆಮ್ಲ"],ac:["ಅಸಿಟಿಕ್","ವಿನೆಗರ್"],cc:["ಕೋಶ ಸ್ಥಿರಾಂಕ"],k2:["ಕೊಲ್‌ರಾಷ್","ಮೋಲಾರ್ ವಾಹಕತೆ"]}
}
});
})(window.TB);
