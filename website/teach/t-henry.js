// Henry's Law & Osmotic Pressure — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='henry', tx=TB.tr(ID);
// Henry: dissolved gas S = k_H(T)·p (k_H falls as T rises); osmotic pressure π = iCRT (R = 0.08314 L bar K⁻¹ mol⁻¹); blood ≈ 0.30 osmol/L
const J='\u2060', jf=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+J).replace(/\b(os|m)?mol\b/g,(m,a)=>(a?a.split('').join(J)+J:'')+'m'+J+'ol').replace(/\bbar\b/g,'b'+J+'ar');   // word joiner: units and formulas, not English words
const fixJ=o=>{ Object.values(o).forEach(L=>Object.keys(L).forEach(k=>{ L[k]=jf(L[k]); })); return o; };
const PI0=0, PI=jf('π = iCRT'), BAR=jf('bar'), ML=jf('mol/L'), OSM=jf('osmol/L'), RL=0.08314, num=(v,d)=>isFinite(+v)?+v:d;
const GAS=['CO₂','N₂','O₂'], GID=['co2','n2','o2'], KH=[0.034,0.00061,0.0013], CT=[2400,1300,1700], MM=[44,28,32], IV=['1','2','3'];
function calc(p){ let gi=GAS.indexOf(p.gas); if(gi<0) gi=0; const i=IV.includes(String(p.i))?+p.i:2;
  const P=clamp(num(p.P,1),0.1,10), c=clamp(num(p.c,0.1),0.001,1.2), T=clamp(num(p.T,25),0,60), K=T+273.15;
  const kh=KH[gi]*Math.exp(CT[gi]*(1/K-1/298.15)), S=kh*P, mg=S*MM[gi]*1000, osm=i*c, pi=osm*RL*K, h=pi*1e5/(1000*9.81);
  const ton=Math.abs(osm-0.3)<=0.02?'iso':osm<0.3?'hypo':'hyper';
  return {gi,gas:GAS[gi],gid:GID[gi],i,P,c,T,K,kh,S,mg,osm,pi,h,ton}; }
const mgf=v=>v>=1000?fmt(v/1000,2)+' g/L':fmt(v,v<10?2:1)+' mg/L';
TB.topic({
id:ID, subj:'chem', ord:73, short:jf("p = K_H·x · π = iCRT"),
hint:["pressure"],
route:[{re:"henry.?s law|ley de henry|osmotic pressure|presi[oó]n osm[oó]tica|π\\s*=\\s*i?\\s*c\\s*r\\s*t|\\bicrt\\b|decompression|the bends|gas solubility|solubility of (a |the )?gas|solubilidad de (los |un |una )?gas", kw:'hn', s:34}],   // beats Solubility Curves ("solub"), Diffusion & Osmosis (isotonic), Dalton (diver), Water Purification (RO)
formula:'S = K_H·p (Henry) · π = iCRT, R = 0.0831 L bar K⁻¹ mol⁻¹',
params:{ gas:{l:'p.gas',choice:GAS}, P:{l:'p.P',u:BAR,min:0.1,max:10,step:0.01}, c:{l:'p.c',u:'M',min:0.001,max:1.2,step:0.001}, i:{l:'p.i',choice:IV}, T:{l:'p.T',u:'°C',min:0,max:60,step:1} },
examples:[
  {id:'soda',set:{gas:'CO₂',P:2.5,c:0.3,i:'1',T:5}},
  {id:'diver',set:{gas:'N₂',P:3.16,c:0.15,i:'2',T:37}},
  {id:'ro',set:{gas:'O₂',P:0.21,c:0.01,i:'2',T:25}},
  {id:'drip',set:{gas:'O₂',P:0.21,c:0.154,i:'2',T:37}}
],
calc,
vals(p,r,ex){ return [[tx('v.gas'),r.gas+' ('+tx('g.'+r.gid)+')'],['p',fmt(r.P,2)+' '+BAR],['K_H',fmt(r.kh*1000,3)+' × 10⁻³ '+jf('mol/(L·bar)')],[tx('v.S'),fmt(r.S*1000)+' m'+ML+' = '+mgf(r.mg)],
  ['i·C',fmt(r.osm,3)+' '+OSM],[PI,fmt(r.pi,2)+' '+BAR],[tx('v.h'),fmt(r.h,1)+' m'],[tx('v.ton'),tx('ton.'+r.ton)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], gn=tx('g.'+r.gid), N=t=>+String(t).replace(/,/g,''), gasEx=ex.id==='soda'||ex.id==='diver', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and names are filled in with {placeholders}.
  const st=['soda','diver','ro','drip'].includes(ex.id)?S('st_'+ex.id,{ro:'RO'}):'';
  out.push(st+' '+S('board',{U:'bar',g:gn,P:fmt(r.P,2),T:fmt(r.T,0)}));
  out.push(S('henry',{mg:mgf(r.mg)})+(ex.id==='soda'&&r.gi===0?' '+S('open'):ex.id==='diver'&&r.gi===1?' '+S('bends'):''));
  out.push(S('osm'));
  out.push(S('part',{U:'bar',i:r.i,c:fmt(r.c,3),q:Math.abs(r.i*N(fmt(r.c,3))-N(fmt(r.osm,3)))<1e-9?'=':'≈',o:fmt(r.osm,3),K:fmt(r.K,1),pi:fmt(r.pi,2),h:fmt(r.h,r.h<10?1:0)}));
  out.push(S(r.ton==='iso'?'iso':r.ton==='hypo'?'hypo':'hyper'));
  if(ex.id==='ro') out.push(S('ro'));
  if(ex.id==='drip') out.push(S('drip'));
  out.push(S(gasEx?'tryGas':'tryConc'));
  return out; },
talk(p,r,ex){ return [tx('t1',{gas:r.gas,P:fmt(r.P,2),T:fmt(r.T,0),S:fmt(r.S*1000),mg:mgf(r.mg)}),
  tx('t2',{i:r.i,c:fmt(r.c,3),K:fmt(r.K,1),pi:fmt(r.pi,2),h:fmt(r.h,0)})+' '+tx('t2.'+r.ton,{o:fmt(r.osm,3)}),tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=t>=999?1:clamp((t%8)/3,0,1);
  c.fillStyle=THEME.panel; rr(c,16,16,440,372,14); c.fill(); rr(c,470,16,474,372,14); c.fill(); c.textBaseline='middle';
  // 1) Henry: gas pressed onto a liquid; more pressure, more gas dissolves
  label(c,tx('c.gas'),236,36,THEME.ink,15);
  const L=110, R=360, top=96, surf=220, bot=330, pist=top+clamp(Math.log10(r.P*10)*14,0,30);
  c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(L,top-20); c.lineTo(L,bot); c.lineTo(R,bot); c.lineTo(R,top-20); c.stroke();
  const liq=ex.id==='soda'?'121,85,72':ex.id==='diver'?'198,40,40':'66,165,245'; c.fillStyle='rgba('+liq+',0.35)'; c.fillRect(L+2,surf,R-L-4,bot-surf-2);
  c.fillStyle='#90a4ae'; c.fillRect(L+3,pist-8,R-L-6,10); c.fillRect((L+R)/2-5,60,10,pist-68);
  const aL=clamp(10+r.P*5,12,60); for(const x of [L+50,R-50]){ c.strokeStyle=THEME.force; c.fillStyle=THEME.force; c.lineWidth=4; c.beginPath(); c.moveTo(x,pist-14-aL); c.lineTo(x,pist-18); c.stroke();
    c.beginPath(); c.moveTo(x,pist-12); c.lineTo(x-7,pist-24); c.lineTo(x+7,pist-24); c.closePath(); c.fill(); }
  label(c,'p = '+fmt(r.P,2)+' '+BAR,(L+R)/2,pist-36,THEME.force,13);
  const nG=Math.round(clamp(4+r.P*3,4,30)), nS=Math.round(clamp(3+Math.sqrt(r.S*1000)*2.2,3,40)), gc=r.gi===0?THEME.gold:r.gi===1?THEME.vel:THEME.good;
  c.fillStyle=gc; for(let k=0;k<nG;k++){ const x=L+12+((k*61+t*40*(k%2?1:-1))%(R-L-24)+(R-L-24))%(R-L-24), y=pist+10+((k*29+t*25)%Math.max(8,surf-pist-18)); c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }
  for(let k=0;k<nS;k++){ const x=L+12+((k*47+t*15)%(R-L-24)), y=surf+12+((k*37)%(bot-surf-24)); c.globalAlpha=0.8; c.beginPath(); c.arc(x,y,3.5,0,7); c.fill(); }
  c.globalAlpha=1; const ux=L+30+((t*30)%(R-L-60)), uy=surf-4-12*Math.abs(Math.sin(t*2)); c.fillStyle=gc; c.beginPath(); c.arc(ux,uy,4,0,7); c.fill();
  label(c,r.gas+' · '+fmt(r.T,0)+' °C',(L+R)/2,surf+18,THEME.ink,12);
  label(c,tx('v.S')+': '+mgf(r.mg),236,358,THEME.gold,13);
  // 2) osmotic pressure: U-tube with a membrane; water moves into the solution until the extra column balances π
  label(c,tx('c.osm'),707,36,THEME.ink,15);
  const lx=560, rx=850, mid=705, ub=320, base=230, hv=clamp(20+Math.log10(1+r.pi)*55,20,120)*g, wcol='rgba(100,181,246,0.45)', scol='rgba(255,183,77,0.5)';
  c.fillStyle=wcol; c.fillRect(lx,base+hv*0.5,mid-lx-4,ub-base-hv*0.5); c.fillStyle=scol; c.fillRect(mid+4,base-hv*0.5,rx-mid-4,ub-base+hv*0.5);
  c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(lx,80); c.lineTo(lx,ub); c.lineTo(rx,ub); c.lineTo(rx,80); c.stroke();
  c.setLineDash([6,5]); c.strokeStyle=THEME.good; c.lineWidth=3; c.beginPath(); c.moveTo(mid,110); c.lineTo(mid,ub); c.stroke(); c.setLineDash([]);
  label(c,tx('c.mem'),mid,96,THEME.good,11); label(c,tx('c.pure'),(lx+mid)/2,ub+20,THEME.vel,12); label(c,tx('c.sol'),(mid+rx)/2,ub+20,THEME.fric,12);
  const rev=ex.id==='ro'; for(let k=0;k<5;k++){ const f=((t*0.5+k/5)%1), y=base+40+k*14; const x=rev?mid+26-f*52:mid-26+f*52; c.fillStyle=THEME.vel; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }
  if(rev){ c.fillStyle='#90a4ae'; c.fillRect(mid+8,base-hv*0.5-10,rx-mid-12,10); c.strokeStyle=THEME.force; c.lineWidth=4; c.beginPath(); c.moveTo((mid+rx)/2,90); c.lineTo((mid+rx)/2,base-hv*0.5-16); c.stroke();
    label(c,tx('c.pump'),(mid+rx)/2,76,THEME.force,12); }
  else if(hv>4){ c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(rx+14,base-hv*0.5); c.lineTo(rx+14,base+hv*0.5); c.stroke(); label(c,'h',rx+28,base,THEME.gold,12); }
  label(c,'π = '+fmt(r.pi,2)+' '+BAR,mid,358,THEME.gold,14);
  // 3) cards
  const cards=[[tx('v.S'),fmt(r.S*1000)+' m'+ML],[PI,fmt(r.pi,2)+' '+BAR],[tx('v.h'),fmt(r.h,1)+' m'],[tx('v.ton'),tx('ton.'+r.ton)]];
  cards.forEach(([a,b],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+110,430,205); c.fillStyle=i===1?THEME.gold:THEME.ink; c.font='900 24px '+CF; c.fillText(b,x+110,478,205); });
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{gas:r.gas,P:fmt(r.P,2),T:fmt(r.T,0),c:fmt(r.c,3),i:r.i}),
    steps:[`K_H(${fmt(r.T,0)} °C) = ${fmt(r.kh*1000,3)} × 10⁻³ ${jf('mol/(L·bar)')}; S = K_H × p = ${fmt(r.kh*1000,3)} × 10⁻³ × ${fmt(r.P,2)} = ${fmt(r.S*1000)} m${ML}`,
      `${PI} = ${r.i} × ${fmt(r.c,3)} × 0.0831 × ${fmt(r.K,1)} = ${fmt(r.pi,2)} ${BAR}`,`i·C = ${fmt(r.osm,3)} ${OSM} → ${tx('ton.'+r.ton)}`],
    ans:'S = '+fmt(r.S*1000)+' m'+ML+', π = '+fmt(r.pi,2)+' '+BAR};
  const P2=pick([2,2.5,3,3.5,4]), V2=pick([0.3,0.5,1,2]), n2=0.034*P2*V2;
  const q2={q:tx('q2',{P:P2,V:V2}),steps:[`n = K_H × p × V = 0.034 × ${P2} × ${V2} = ${fmt(n2,4)} ${jf('mol')}`,`m = n × 44 = ${fmt(n2*44,2)} g`],ans:'≈ '+fmt(n2*44,2)+' g CO₂'};
  const [c3,i3]=pick([[0.1,1],[0.2,1],[0.3,1],[0.1,2],[0.15,2],[0.05,3]]), T3=pick([27,37]), p3=i3*c3*RL*(T3+273.15);
  const q3={q:tx('q3',{c:c3,i:i3,T:T3}),steps:[`T = ${T3} + 273 = ${T3+273} K`,`${PI} = ${i3} × ${c3} × 0.0831 × ${T3+273} = ${fmt(p3,2)} ${BAR}`],ans:'π ≈ '+fmt(p3,2)+' '+BAR};
  const w4=pick([0.5,1,2,5]), V4=pick([0.1,0.25,0.5]), M4=pick([20000,40000,50000,80000]), p4=w4*RL*300/(M4*V4);
  const q4={q:tx('q4',{w:w4,V:V4*1000,p:fmt(p4*1000,2)}),steps:[tx('s4a'),`M = ${w4} × 0.0831 × 300 ÷ (${fmt(p4*1000,2)} × 10⁻³ × ${V4}) = ${fmt(M4,0)} g/${jf('mol')}`],ans:'M ≈ '+fmt(M4,0)+' g/'+jf('mol')};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW, raw=x.raw, used=[];
  const gas=[['gco2',0],['gn2',1],['go2',2]].find(([gw])=>x.has(q,KW[gw]||[])); if(gas) setP('gas',GAS[gas[1]],tx('v.gas')+': '+GAS[gas[1]]);
  const iw=[['i3','3'],['i1','1'],['i2','2']].find(([gw])=>x.has(q,KW[gw]||[])); if(iw) setP('i',iw[1],'i = '+iw[1]);
  const pr=x.byKind('pressure'); if(pr[0]) setP('P',pr[0].v*pr[0].f/100,'p = '+fmt(pr[0].v*pr[0].f/100,2)+' '+BAR);
  else if(x.has(q,KW.dep||[])){ const d=nums.find(n=>n.kind==='length'); if(d){ const pp=0.79*(1+d.v*d.f/10); setP('gas',GAS[1]); setP('P',pp,tx('u.dep',{d:fmt(d.v*d.f,0),p:fmt(pp,2)})); d.kind='used'; } }
  const pc=raw.match(/(\d+(?:\.\d+)?)\s*%/); if(pc){ const glu=x.has(q,KW.i1||[]), cc=(+pc[1])*10/(glu?180:58.44); setP('c',cc,pc[1]+' % → C = '+fmt(cc,3)+' M'); if(!iw) setP('i',glu?'1':'2','i = '+(glu?'1':'2')); used.push(+pc[1]); }
  nums.forEach(n=>{ const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,'');
    if(/^(mM|mmol\s*\/\s*l)/.test(a)){ setP('c',n.v/1000,'C = '+fmt(n.v/1000,3)+' M'); n.kind='used'; }
    else if(/^(M(?![a-zA-Z])|mol\s*\/\s*l|molar)/.test(a)){ setP('c',n.v,'C = '+fmt(n.v,3)+' M'); n.kind='used'; } });
  const tc=raw.match(/(-?\d+(?:\.\d+)?)\s*(°\s*C|℃)/i); if(tc){ setP('T',+tc[1]); used.push(+tc[1]); }
  nums.forEach(n=>{ if((!n.kind||n.kind==='angle')&&used.includes(n.v)) n.kind='used'; }); },
tests:[
  ["en","Henry's law: soda bottle sealed with CO2 at 3 bar, 5 °C","soda",{"gas":"CO₂","P":3,"c":0.3,"i":"1","T":5}],
  ["en","the bends: diver at 30 m depth, nitrogen dissolving in blood, Henry's law","diver",{"gas":"N₂","P":3.16,"c":0.15,"i":"2","T":37}],
  ["en","osmotic pressure in an RO purifier: tap water 0.02 M salt at 25 °C","ro",{"gas":"O₂","P":0.21,"c":0.02,"i":"2","T":25}],
  ["en","saline drip 0.9 % NaCl at 37 °C: osmotic pressure, isotonic?","drip",{"gas":"O₂","P":0.21,"c":0.154,"i":"2","T":37}],
  ["en","osmotic pressure of a 5 % glucose drip at 37 °C","drip",{"gas":"O₂","P":0.21,"c":0.2778,"i":"1","T":37}],
  ["es","ley de Henry: botella de refresco con CO2 a 4 bar","soda",{"gas":"CO₂","P":4,"c":0.3,"i":"1","T":5}],
  ["es","presión osmótica del suero salino 0.9 % a 37 °C","drip",{"gas":"O₂","P":0.21,"c":0.154,"i":"2","T":37}],
  ["hi","हेनरी नियम: गोताखोर 20 m गहराई पर","diver",{"gas":"N₂","P":2.37,"c":0.15,"i":"2","T":37}],
  ["hi","परासरण दाब: आर-ओ शुद्धिकारक, 0.05 M लवण","ro",{"gas":"O₂","P":0.21,"c":0.05,"i":"2","T":25}],
  ["te","హెన్రీ నియమం: సోడా సీసాలో CO2 2 bar","soda",{"gas":"CO₂","P":2,"c":0.3,"i":"1","T":5}],
  ["te","ద్రవాభిసరణ పీడనం: సెలైన్ డ్రిప్ 0.9 %","drip",{"gas":"O₂","P":0.21,"c":0.154,"i":"2","T":37}],
  ["ta","ஹென்றி விதி: முக்குளிப்பவர் 40 m ஆழத்தில்","diver",{"gas":"N₂","P":3.95,"c":0.15,"i":"2","T":37}],
  ["ta","சவ்வூடுபரவல் அழுத்தம்: ஆர்-ஓ சுத்திகரிப்பான் 0.01 M","ro",{"gas":"O₂","P":0.21,"c":0.01,"i":"2","T":25}],
  ["kn","ಹೆನ್ರಿ ನಿಯಮ: ಸೋಡಾ ಬಾಟಲಿ CO2 3 bar","soda",{"gas":"CO₂","P":3,"c":0.3,"i":"1","T":5}],
  ["kn","ಅಭಿಸರಣ ಒತ್ತಡ: ಸಲೈನ್ ಡ್ರಿಪ್ 0.9 %","drip",{"gas":"O₂","P":0.21,"c":0.154,"i":"2","T":37}]
],
i18n:fixJ({
 en:{
   "sw.st_soda":"A soda bottle is filled with carbon dioxide under pressure.","sw.st_diver":"A diver deep under water breathes air at high pressure.","sw.st_ro":"A home water purifier ({ro}) pushes water through a thin membrane.","sw.st_drip":"A hospital saline drip must match the strength of blood.","sw.board":"Board: {g} at {P} {U} (1 {U} ≈ normal air pressure), {T} °C.","sw.henry":"<b>Henry's law</b>: press a gas harder onto a liquid and more dissolves (double the pressure, double the gas); warm liquids hold less. Here about <b>{mg}</b> dissolves.","sw.open":"Open the bottle: the pressure drops and the extra gas fizzes out.","sw.bends":"Rising too fast lets it form bubbles (the bends), so divers rise slowly.","sw.osm":"<b>Osmosis</b>: water moves through a membrane toward the saltier side. The push that stops it is the <b>osmotic pressure</b>.","sw.part":"Particles: {i} × {c} {q} {o} M. Push = {o} × 8.31 × {K} (kelvin) ÷ 100 ≈ <b>{pi} {U}</b>, enough to hold up about {h} m of water.","sw.iso":"That matches blood (about 0.30 M), so blood cells neither swell nor shrink: isotonic.","sw.hypo":"That is weaker than blood (about 0.30 M), so blood cells in it would swell: hypotonic.","sw.hyper":"That is stronger than blood (about 0.30 M), so blood cells in it would shrink: hypertonic.","sw.ro":"The purifier's pump pushes harder than this, squeezing clean water out of the salty side.","sw.drip":"Only trained staff give drips.","sw.tryGas":"Try it: raise the gas pressure and watch more gas dissolve.","sw.tryConc":"Try it: raise the concentration and watch the osmotic push grow.",
  "name":"Henry's Law & Osmotic Pressure",
  "fsub":"the amount of gas that dissolves is proportional to its partial pressure (S = K_H·p), and a solution separated from water by a membrane develops an osmotic pressure π = iCRT",
  "idea":"Henry's law: at a fixed temperature, the solubility of a gas is proportional to its partial pressure above the liquid; warm liquids hold less gas. Osmotic pressure: water moves through a semipermeable membrane into a solution, and the pressure that just stops it is π = iCRT, where C is molarity, i the van 't Hoff factor and R = 0.0831 L bar K⁻¹ mol⁻¹. Both depend only on how many particles there are, not what they are.",
  "p.gas":"gas","p.P":"partial pressure of the gas p","p.c":"solute concentration C","p.i":"van 't Hoff factor i","p.T":"temperature T",
  "ex.soda":"🥤 Soda bottle (CO₂ under pressure)","ex.diver":"🤿 Diver and the bends","ex.ro":"🚰 RO water purifier","ex.drip":"🏥 Saline drip (isotonic)",
  "g.co2":"carbon dioxide","g.n2":"nitrogen","g.o2":"oxygen",
  "v.gas":"gas","v.S":"dissolved gas","v.h":"water column for π","v.ton":"compared with blood",
  "ton.hypo":"hypotonic","ton.iso":"isotonic","ton.hyper":"hypertonic",
  "t1":"Henry's law: {gas} at p = {P} bar and {T} °C dissolves to S = {S} mmol/L ({mg}). Double the pressure and twice as much dissolves; warm the liquid and less does.",
  "t2":"Osmotic pressure: π = iCRT = {i} × {c} × 0.0831 × {K} = {pi} bar, enough to hold up a water column about {h} m tall.",
  "t2.hypo":"With i·C = {o} osmol/L it is weaker than blood (about 0.30): hypotonic.",
  "t2.iso":"With i·C = {o} osmol/L it matches blood (about 0.30): isotonic.",
  "t2.hyper":"With i·C = {o} osmol/L it is stronger than blood (about 0.30): hypertonic.",
  "t3":"Ask: why does a cold soda stay fizzy longer than a warm one, and why does it fizz the moment you open it? (Opening drops p, so S must fall; warm liquid has a smaller K_H.)",
  "t4.soda":"A soda is bottled with CO₂ at a few bar, so a lot of gas dissolves. Open it and the pressure falls to about 0.0004 bar of CO₂ in air: the extra gas comes out as bubbles.",
  "t4.diver":"Deep under water a diver breathes air at higher pressure, so more nitrogen dissolves in the blood. Rising too fast lets it come out as bubbles, the bends; divers rise slowly to stay safe. (General science, not medical advice.)",
  "t4.ro":"An RO purifier pushes tap water through a membrane with a pump stronger than the osmotic pressure, so water moves the wrong way: out of the salty side. Sea water (π ≈ 30 bar) needs much bigger pumps than tap water.",
  "t4.drip":"A hospital saline drip is 0.9 % salt, isotonic with blood, so red blood cells neither swell nor shrink. Only trained staff give drips; this is general science, not medical advice.",
  "c.gas":"gas pressed onto a liquid","c.osm":"osmotic pressure","c.mem":"membrane","c.pure":"pure water","c.sol":"solution","c.pump":"pump > π",
  "u.dep":"depth {d} m → p(N₂) ≈ {p} bar",
  "q1":"On the board: {gas} at {P} bar and {T} °C; a solution with C = {c} M and i = {i}. Find the dissolved gas and the osmotic pressure.",
  "q2":"A 1 L soda contains CO₂ dissolved at {P} bar (K_H = 0.034 mol L⁻¹ bar⁻¹). How many grams of CO₂ are in {V} L?",
  "q3":"Find the osmotic pressure of a {c} M solution with i = {i} at {T} °C.",
  "q4":"{w} g of a protein in {V} mL of water gives π = {p} × 10⁻³ bar at 300 K. Find its molar mass.",
  "s4a":"π = (w ÷ M)RT ÷ V, so M = wRT ÷ (πV)"
 },
 es:{
   "sw.st_soda":"Una botella de refresco se llena con dióxido de carbono a presión.","sw.st_diver":"Un buceador a gran profundidad respira aire a alta presión.","sw.st_ro":"Un purificador de agua de casa (ósmosis inversa; {ro}) empuja el agua a través de una membrana fina.","sw.st_drip":"Un suero salino de hospital debe igualar la concentración de la sangre.","sw.board":"Tablero: {g} a {P} {U} (1 {U} ≈ presión normal del aire), {T} °C.","sw.henry":"<b>Ley de Henry</b>: si aprietas más un gas contra un líquido, se disuelve más (doble presión, doble gas); los líquidos calientes guardan menos. Aquí se disuelven unos <b>{mg}</b>.","sw.open":"Abre la botella: la presión baja y el gas de más sale burbujeando.","sw.bends":"Subir demasiado rápido hace que forme burbujas (la enfermedad del buzo), así que los buceadores suben despacio.","sw.osm":"<b>Ósmosis</b>: el agua pasa por una membrana hacia el lado más salado. El empuje que la frena es la <b>presión osmótica</b>.","sw.part":"Partículas: {i} × {c} {q} {o} M. Empuje = {o} × 8.31 × {K} (kelvin) ÷ 100 ≈ <b>{pi} {U}</b>, suficiente para sostener unos {h} m de agua.","sw.iso":"Eso iguala a la sangre (unos 0.30 M), así que los glóbulos ni se hinchan ni se encogen: isotónica.","sw.hypo":"Eso es más flojo que la sangre (unos 0.30 M), así que los glóbulos se hincharían en ella: hipotónica.","sw.hyper":"Eso es más fuerte que la sangre (unos 0.30 M), así que los glóbulos se encogerían en ella: hipertónica.","sw.ro":"La bomba del purificador empuja más fuerte que esto y saca agua limpia del lado salado.","sw.drip":"Solo el personal formado pone sueros.","sw.tryGas":"Pruébalo: sube la presión del gas y mira cómo se disuelve más gas.","sw.tryConc":"Pruébalo: sube la concentración y mira cómo crece el empuje osmótico.",
  "name":"Ley de Henry y presión osmótica",
  "fsub":"la cantidad de gas que se disuelve es proporcional a su presión parcial (S = K_H·p), y una disolución separada del agua por una membrana desarrolla una presión osmótica π = iCRT",
  "idea":"Ley de Henry: a temperatura fija, la solubilidad de un gas es proporcional a su presión parcial sobre el líquido; los líquidos calientes retienen menos gas. Presión osmótica: el agua atraviesa una membrana semipermeable hacia la disolución, y la presión que lo detiene justo es π = iCRT, con C la molaridad, i el factor de van 't Hoff y R = 0.0831 L bar K⁻¹ mol⁻¹. Ambas dependen solo de cuántas partículas hay, no de cuáles son.",
  "p.gas":"gas","p.P":"presión parcial del gas p","p.c":"concentración de soluto C","p.i":"factor de van 't Hoff i","p.T":"temperatura T",
  "ex.soda":"🥤 Botella de refresco (CO₂ a presión)","ex.diver":"🤿 Buceador y la descompresión","ex.ro":"🚰 Purificador de ósmosis inversa","ex.drip":"🏥 Suero salino (isotónico)",
  "g.co2":"dióxido de carbono","g.n2":"nitrógeno","g.o2":"oxígeno",
  "v.gas":"gas","v.S":"gas disuelto","v.h":"columna de agua para π","v.ton":"frente a la sangre",
  "ton.hypo":"hipotónica","ton.iso":"isotónica","ton.hyper":"hipertónica",
  "t1":"Ley de Henry: {gas} a p = {P} bar y {T} °C se disuelve hasta S = {S} mmol/L ({mg}). Al doble de presión se disuelve el doble; al calentar el líquido, menos.",
  "t2":"Presión osmótica: π = iCRT = {i} × {c} × 0.0831 × {K} = {pi} bar, suficiente para sostener una columna de agua de unos {h} m.",
  "t2.hypo":"Con i·C = {o} osmol/L es más diluida que la sangre (unos 0.30): hipotónica.",
  "t2.iso":"Con i·C = {o} osmol/L iguala a la sangre (unos 0.30): isotónica.",
  "t2.hyper":"Con i·C = {o} osmol/L es más concentrada que la sangre (unos 0.30): hipertónica.",
  "t3":"Pregunta: ¿por qué un refresco frío conserva el gas más tiempo que uno caliente, y por qué burbujea al abrirlo? (Al abrir baja p, así que S debe bajar; el líquido caliente tiene menor K_H.)",
  "t4.soda":"Un refresco se embotella con CO₂ a unos pocos bar, así que se disuelve mucho gas. Al abrirlo la presión cae a unos 0.0004 bar de CO₂ del aire: el gas sobrante sale en burbujas.",
  "t4.diver":"En lo profundo un buceador respira aire a más presión, y se disuelve más nitrógeno en la sangre. Si sube muy deprisa, sale en burbujas (enfermedad por descompresión); por eso los buceadores suben despacio. (Ciencia general, no consejo médico.)",
  "t4.ro":"Un purificador de ósmosis inversa empuja el agua del grifo contra una membrana con una bomba más fuerte que la presión osmótica, y el agua va al revés: sale del lado salado. El agua de mar (π ≈ 30 bar) necesita bombas mucho mayores.",
  "t4.drip":"El suero salino del hospital tiene 0.9 % de sal, isotónico con la sangre, así que los glóbulos rojos ni se hinchan ni se encogen. Solo personal formado pone sueros; esto es ciencia general, no consejo médico.",
  "c.gas":"gas presionado sobre un líquido","c.osm":"presión osmótica","c.mem":"membrana","c.pure":"agua pura","c.sol":"disolución","c.pump":"bomba > π",
  "u.dep":"profundidad {d} m → p(N₂) ≈ {p} bar",
  "q1":"En la pizarra: {gas} a {P} bar y {T} °C; una disolución con C = {c} M e i = {i}. Halla el gas disuelto y la presión osmótica.",
  "q2":"Un refresco tiene CO₂ disuelto a {P} bar (K_H = 0.034 mol L⁻¹ bar⁻¹). ¿Cuántos gramos de CO₂ hay en {V} L?",
  "q3":"Halla la presión osmótica de una disolución {c} M con i = {i} a {T} °C.",
  "q4":"{w} g de una proteína en {V} mL de agua dan π = {p} × 10⁻³ bar a 300 K. Halla su masa molar.",
  "s4a":"π = (w ÷ M)RT ÷ V, así que M = wRT ÷ (πV)"
 },
 hi:{
   "sw.st_soda":"सोडा की बोतल दाब में कार्बन डाइऑक्साइड से भरी जाती है।","sw.st_diver":"पानी में गहरे गोताखोर ऊँचे दाब पर हवा में साँस लेता है।","sw.st_ro":"घर का जल शोधक (रिवर्स ऑस्मोसिस; {ro}) पानी को एक पतली झिल्ली से धकेलता है।","sw.st_drip":"अस्पताल की सेलाइन ड्रिप की सांद्रता रक्त के बराबर होनी चाहिए।","sw.board":"बोर्ड: {g}, {P} {U} पर (1 {U} ≈ सामान्य वायु दाब), {T} °C।","sw.henry":"<b>हेनरी नियम</b>: किसी गैस को द्रव पर ज़्यादा दबाओ तो ज़्यादा घुलती है (दोगुना दाब, दोगुनी गैस); गरम द्रव कम रखते हैं। यहाँ लगभग <b>{mg}</b> घुलती है।","sw.open":"बोतल खोलो: दाब घटता है और अतिरिक्त गैस बुलबुलों में निकल जाती है।","sw.bends":"बहुत तेज़ ऊपर आने से यह बुलबुले बना लेती है (बेंड्स), इसलिए गोताखोर धीरे ऊपर आते हैं।","sw.osm":"<b>परासरण</b>: पानी झिल्ली से होकर ज़्यादा नमकीन तरफ़ जाता है। जो धक्का इसे रोकता है, वह <b>परासरण दाब</b> है।","sw.part":"कण: {i} × {c} {q} {o} M। धक्का = {o} × 8.31 × {K} (केल्विन) ÷ 100 ≈ <b>{pi} {U}</b>, लगभग {h} m पानी थामने के लिए काफ़ी।","sw.iso":"यह रक्त (लगभग 0.30 M) के बराबर है, इसलिए रक्त कोशिकाएँ न फूलती हैं न सिकुड़ती हैं: समपरासारी।","sw.hypo":"यह रक्त (लगभग 0.30 M) से कमज़ोर है, इसलिए इसमें रक्त कोशिकाएँ फूल जाएँगी: अल्पपरासारी।","sw.hyper":"यह रक्त (लगभग 0.30 M) से तेज़ है, इसलिए इसमें रक्त कोशिकाएँ सिकुड़ जाएँगी: अतिपरासारी।","sw.ro":"शोधक का पंप इससे ज़्यादा ज़ोर से धकेलता है और नमकीन तरफ़ से साफ़ पानी निचोड़ लेता है।","sw.drip":"ड्रिप केवल प्रशिक्षित कर्मचारी ही लगाते हैं।","sw.tryGas":"करके देखो: गैस का दाब बढ़ाओ और ज़्यादा गैस घुलते देखो।","sw.tryConc":"करके देखो: सांद्रता बढ़ाओ और परासरण धक्का बढ़ते देखो।",
  "name":"हेनरी नियम और परासरण दाब",
  "fsub":"घुलने वाली गैस की मात्रा उसके आंशिक दाब के समानुपाती है (S = K_H·p), और झिल्ली द्वारा जल से अलग विलयन में परासरण दाब π = iCRT उत्पन्न होता है",
  "idea":"हेनरी नियम: स्थिर ताप पर किसी गैस की विलेयता द्रव के ऊपर उसके आंशिक दाब के समानुपाती होती है; गर्म द्रव कम गैस रखते हैं। परासरण दाब: जल अर्धपारगम्य झिल्ली से होकर विलयन में जाता है, और जो दाब इसे ठीक रोक दे वह π = iCRT है, जहाँ C मोलरता, i वांट हॉफ़ गुणक और R = 0.0831 L bar K⁻¹ mol⁻¹ है। दोनों केवल कणों की संख्या पर निर्भर हैं, उनकी प्रकृति पर नहीं।",
  "p.gas":"गैस","p.P":"गैस का आंशिक दाब p","p.c":"विलेय की सांद्रता C","p.i":"वांट हॉफ़ गुणक i","p.T":"ताप T",
  "ex.soda":"🥤 सोडा की बोतल (दाब में CO₂)","ex.diver":"🤿 गोताखोर और बेंड्स","ex.ro":"🚰 आर-ओ जल शोधक","ex.drip":"🏥 सलाइन ड्रिप (समपरासरी)",
  "g.co2":"कार्बन डाइऑक्साइड","g.n2":"नाइट्रोजन","g.o2":"ऑक्सीजन",
  "v.gas":"गैस","v.S":"घुली गैस","v.h":"π के लिए जल स्तंभ","v.ton":"रक्त की तुलना में",
  "ton.hypo":"अल्पपरासरी","ton.iso":"समपरासरी","ton.hyper":"अतिपरासरी",
  "t1":"हेनरी नियम: p = {P} bar और {T} °C पर {gas} घुलकर S = {S} mmol/L ({mg}) बनती है। दाब दोगुना तो दोगुनी गैस घुलेगी; द्रव गर्म करें तो कम।",
  "t2":"परासरण दाब: π = iCRT = {i} × {c} × 0.0831 × {K} = {pi} bar, जो लगभग {h} m ऊँचे जल स्तंभ को थाम सकता है।",
  "t2.hypo":"i·C = {o} osmol/L के साथ यह रक्त (लगभग 0.30) से तनु है: अल्पपरासरी।",
  "t2.iso":"i·C = {o} osmol/L के साथ यह रक्त (लगभग 0.30) के बराबर है: समपरासरी।",
  "t2.hyper":"i·C = {o} osmol/L के साथ यह रक्त (लगभग 0.30) से सांद्र है: अतिपरासरी।",
  "t3":"पूछिए: ठंडा सोडा गर्म सोडा से देर तक झागदार क्यों रहता है, और खोलते ही बुलबुले क्यों उठते हैं? (खोलने पर p घटता है, इसलिए S घटना ही चाहिए; गर्म द्रव का K_H छोटा होता है।)",
  "t4.soda":"सोडा कुछ bar दाब पर CO₂ के साथ भरा जाता है, इसलिए बहुत गैस घुलती है। खोलने पर दाब वायु के CO₂ के लगभग 0.0004 bar तक गिर जाता है: अतिरिक्त गैस बुलबुलों में निकलती है।",
  "t4.diver":"गहरे पानी में गोताखोर अधिक दाब पर वायु लेता है, इसलिए रक्त में अधिक नाइट्रोजन घुलती है। बहुत तेज़ ऊपर आने पर यह बुलबुले बनकर निकलती है (बेंड्स); इसलिए गोताखोर धीरे-धीरे ऊपर आते हैं। (सामान्य विज्ञान, चिकित्सा सलाह नहीं।)",
  "t4.ro":"आर-ओ शोधक नल के पानी को परासरण दाब से अधिक शक्तिशाली पंप से झिल्ली पर धकेलता है, इसलिए जल उल्टी दिशा में, लवणीय ओर से बाहर, जाता है। समुद्री जल (π ≈ 30 bar) के लिए बहुत बड़े पंप चाहिए।",
  "t4.drip":"अस्पताल की सलाइन ड्रिप में 0.9 % लवण होता है, जो रक्त के समपरासरी है, इसलिए लाल रक्त कोशिकाएँ न फूलती हैं न सिकुड़ती हैं। ड्रिप केवल प्रशिक्षित कर्मचारी लगाते हैं; यह सामान्य विज्ञान है, चिकित्सा सलाह नहीं।",
  "c.gas":"द्रव पर दबाई गई गैस","c.osm":"परासरण दाब","c.mem":"झिल्ली","c.pure":"शुद्ध जल","c.sol":"विलयन","c.pump":"पंप > π",
  "u.dep":"गहराई {d} m → p(N₂) ≈ {p} bar",
  "q1":"बोर्ड पर: {P} bar और {T} °C पर {gas}; C = {c} M और i = {i} वाला विलयन। घुली गैस और परासरण दाब ज्ञात कीजिए।",
  "q2":"एक सोडा में {P} bar पर CO₂ घुली है (K_H = 0.034 mol L⁻¹ bar⁻¹)। {V} L में कितने ग्राम CO₂ है?",
  "q3":"{T} °C पर i = {i} वाले {c} M विलयन का परासरण दाब ज्ञात कीजिए।",
  "q4":"{V} mL जल में {w} g प्रोटीन 300 K पर π = {p} × 10⁻³ bar देता है। उसका मोलर द्रव्यमान ज्ञात कीजिए।",
  "s4a":"π = (w ÷ M)RT ÷ V, इसलिए M = wRT ÷ (πV)"
 },
 te:{
   "sw.st_soda":"సోడా సీసాను పీడనంతో కార్బన్ డయాక్సైడ్‌తో నింపుతారు.","sw.st_diver":"నీటి అడుగున లోతులో ఉన్న డైవర్ అధిక పీడనం వద్ద గాలి పీలుస్తాడు.","sw.st_ro":"ఇంటి నీటి శుద్ధి యంత్రం (రివర్స్ ఆస్మోసిస్; {ro}) నీటిని సన్నని పొర గుండా నెడుతుంది.","sw.st_drip":"ఆసుపత్రి సెలైన్ డ్రిప్ గాఢత రక్తానికి సమానంగా ఉండాలి.","sw.board":"బోర్డు: {g}, పీడనం {P} {U} (1 {U} ≈ సాధారణ గాలి పీడనం), {T} °C.","sw.henry":"<b>హెన్రీ నియమం</b>: వాయువును ద్రవం మీద ఎక్కువగా నొక్కితే ఎక్కువ కరుగుతుంది (రెట్టింపు పీడనం, రెట్టింపు వాయువు); వేడి ద్రవాలు తక్కువ పట్టుకుంటాయి. ఇక్కడ సుమారు <b>{mg}</b> కరుగుతుంది.","sw.open":"సీసా తెరువు: పీడనం తగ్గుతుంది, అదనపు వాయువు బుడగలుగా బయటకు వస్తుంది.","sw.bends":"చాలా వేగంగా పైకి వస్తే అది బుడగలు ఏర్పరుస్తుంది (బెండ్స్), కాబట్టి డైవర్లు నెమ్మదిగా పైకి వస్తారు.","sw.osm":"<b>ద్రవాభిసరణం</b>: నీరు పొర గుండా ఎక్కువ ఉప్పగా ఉన్న వైపుకు కదులుతుంది. దాన్ని ఆపే నెట్టుడే <b>ద్రవాభిసరణ పీడనం</b>.","sw.part":"కణాలు: {i} × {c} {q} {o} M. నెట్టుడు = {o} × 8.31 × {K} (కెల్విన్) ÷ 100 ≈ <b>{pi} {U}</b>, సుమారు {h} m నీటిని నిలబెట్టేంత.","sw.iso":"ఇది రక్తానికి (సుమారు 0.30 M) సమానం, కాబట్టి రక్త కణాలు ఉబ్బవు, కుంచించుకుపోవు: సమ ద్రవాభిసరణ.","sw.hypo":"ఇది రక్తం (సుమారు 0.30 M) కంటే బలహీనం, కాబట్టి దీనిలో రక్త కణాలు ఉబ్బుతాయి: అల్ప ద్రవాభిసరణ.","sw.hyper":"ఇది రక్తం (సుమారు 0.30 M) కంటే బలమైనది, కాబట్టి దీనిలో రక్త కణాలు కుంచించుకుపోతాయి: అతి ద్రవాభిసరణ.","sw.ro":"శుద్ధి యంత్రం పంపు దీనికంటే గట్టిగా నెడుతుంది, ఉప్పు వైపు నుంచి శుభ్రమైన నీటిని పిండుతుంది.","sw.drip":"శిక్షణ పొందిన సిబ్బంది మాత్రమే డ్రిప్ పెడతారు.","sw.tryGas":"ప్రయత్నించు: వాయు పీడనం పెంచి, ఎక్కువ వాయువు కరగడం చూడు.","sw.tryConc":"ప్రయత్నించు: గాఢత పెంచి, ద్రవాభిసరణ నెట్టుడు పెరగడం చూడు.",
  "name":"హెన్రీ నియమం, ద్రవాభిసరణ పీడనం",
  "fsub":"కరిగే వాయువు పరిమాణం దాని పాక్షిక పీడనానికి అనులోమానుపాతం (S = K_H·p); పొర ద్వారా నీటి నుండి వేరైన ద్రావణంలో ద్రవాభిసరణ పీడనం π = iCRT ఏర్పడుతుంది",
  "idea":"హెన్రీ నియమం: స్థిర ఉష్ణోగ్రత వద్ద ఒక వాయువు ద్రావణీయత ద్రవంపై దాని పాక్షిక పీడనానికి అనులోమానుపాతం; వేడి ద్రవాలు తక్కువ వాయువును నిలుపుతాయి. ద్రవాభిసరణ పీడనం: నీరు అర్ధ పారగమ్య పొర ద్వారా ద్రావణంలోకి వెళుతుంది; దాన్ని సరిగ్గా ఆపే పీడనం π = iCRT, ఇక్కడ C మొలారిటీ, i వాంట్ హాఫ్ కారకం, R = 0.0831 L bar K⁻¹ mol⁻¹. రెండూ కణాల సంఖ్యపైనే ఆధారపడతాయి, వాటి స్వభావంపై కాదు.",
  "p.gas":"వాయువు","p.P":"వాయువు పాక్షిక పీడనం p","p.c":"ద్రావిత గాఢత C","p.i":"వాంట్ హాఫ్ కారకం i","p.T":"ఉష్ణోగ్రత T",
  "ex.soda":"🥤 సోడా సీసా (పీడనంలో CO₂)","ex.diver":"🤿 డైవర్, బెండ్స్","ex.ro":"🚰 ఆర్-ఓ నీటి శుద్ధి యంత్రం","ex.drip":"🏥 సెలైన్ డ్రిప్ (సమ ద్రవాభిసరణ)",
  "g.co2":"కార్బన్ డయాక్సైడ్","g.n2":"నైట్రోజన్","g.o2":"ఆక్సిజన్",
  "v.gas":"వాయువు","v.S":"కరిగిన వాయువు","v.h":"π కి నీటి స్తంభం","v.ton":"రక్తంతో పోలిస్తే",
  "ton.hypo":"అల్ప ద్రవాభిసరణ","ton.iso":"సమ ద్రవాభిసరణ","ton.hyper":"అతి ద్రవాభిసరణ",
  "t1":"హెన్రీ నియమం: p = {P} bar, {T} °C వద్ద {gas} కరిగి S = {S} mmol/L ({mg}) అవుతుంది. పీడనం రెట్టింపైతే రెట్టింపు కరుగుతుంది; ద్రవాన్ని వేడి చేస్తే తక్కువ.",
  "t2":"ద్రవాభిసరణ పీడనం: π = iCRT = {i} × {c} × 0.0831 × {K} = {pi} bar, ఇది సుమారు {h} m ఎత్తైన నీటి స్తంభాన్ని నిలపగలదు.",
  "t2.hypo":"i·C = {o} osmol/L తో ఇది రక్తం (సుమారు 0.30) కంటే పలుచన: అల్ప ద్రవాభిసరణ.",
  "t2.iso":"i·C = {o} osmol/L తో ఇది రక్తానికి (సుమారు 0.30) సమానం: సమ ద్రవాభిసరణ.",
  "t2.hyper":"i·C = {o} osmol/L తో ఇది రక్తం (సుమారు 0.30) కంటే గాఢం: అతి ద్రవాభిసరణ.",
  "t3":"అడగండి: చల్లని సోడా వేడి సోడా కంటే ఎక్కువ సేపు బుడగలతో ఎందుకు ఉంటుంది, తెరవగానే ఎందుకు పొంగుతుంది? (తెరిస్తే p తగ్గుతుంది, కాబట్టి S తగ్గాలి; వేడి ద్రవానికి K_H తక్కువ.)",
  "t4.soda":"సోడాను కొన్ని bar పీడనంలో CO₂ తో నింపుతారు, కాబట్టి చాలా వాయువు కరుగుతుంది. తెరిస్తే పీడనం గాలిలోని CO₂ కి సుమారు 0.0004 bar కి పడిపోతుంది: అదనపు వాయువు బుడగలుగా బయటకు వస్తుంది.",
  "t4.diver":"లోతైన నీటిలో డైవర్ ఎక్కువ పీడనంలో గాలి పీలుస్తాడు, కాబట్టి రక్తంలో ఎక్కువ నైట్రోజన్ కరుగుతుంది. చాలా వేగంగా పైకి వస్తే అది బుడగలుగా బయటకు వస్తుంది (బెండ్స్); అందుకే డైవర్లు నెమ్మదిగా పైకి వస్తారు. (సాధారణ శాస్త్రం, వైద్య సలహా కాదు.)",
  "t4.ro":"ఆర్-ఓ యంత్రం కుళాయి నీటిని ద్రవాభిసరణ పీడనం కంటే బలమైన పంపుతో పొరపైకి నెడుతుంది, కాబట్టి నీరు వ్యతిరేక దిశలో, ఉప్పు వైపు నుండి బయటకు, వెళుతుంది. సముద్రపు నీటికి (π ≈ 30 bar) చాలా పెద్ద పంపులు కావాలి.",
  "t4.drip":"ఆసుపత్రి సెలైన్ డ్రిప్‌లో 0.9 % ఉప్పు ఉంటుంది, ఇది రక్తానికి సమ ద్రవాభిసరణ, కాబట్టి ఎర్ర రక్త కణాలు ఉబ్బవు, ముడుచుకోవు. డ్రిప్‌ను శిక్షణ పొందిన సిబ్బందే పెడతారు; ఇది సాధారణ శాస్త్రం, వైద్య సలహా కాదు.",
  "c.gas":"ద్రవంపై నొక్కిన వాయువు","c.osm":"ద్రవాభిసరణ పీడనం","c.mem":"పొర","c.pure":"శుద్ధ నీరు","c.sol":"ద్రావణం","c.pump":"పంపు > π",
  "u.dep":"లోతు {d} m → p(N₂) ≈ {p} bar",
  "q1":"బోర్డుపై: {P} bar, {T} °C వద్ద {gas}; C = {c} M, i = {i} గల ద్రావణం. కరిగిన వాయువు, ద్రవాభిసరణ పీడనం కనుగొనండి.",
  "q2":"ఒక సోడాలో {P} bar వద్ద CO₂ కరిగి ఉంది (K_H = 0.034 mol L⁻¹ bar⁻¹). {V} L లో ఎన్ని గ్రాముల CO₂ ఉంది?",
  "q3":"{T} °C వద్ద i = {i} గల {c} M ద్రావణం ద్రవాభిసరణ పీడనం కనుగొనండి.",
  "q4":"{V} mL నీటిలో {w} g ప్రోటీన్ 300 K వద్ద π = {p} × 10⁻³ bar ఇస్తుంది. దాని మోలార్ ద్రవ్యరాశి కనుగొనండి.",
  "s4a":"π = (w ÷ M)RT ÷ V, కాబట్టి M = wRT ÷ (πV)"
 },
 ta:{
   "sw.st_soda":"ஒரு சோடா புட்டி அழுத்தத்தில் கார்பன் டைஆக்சைடால் நிரப்பப்படுகிறது.","sw.st_diver":"நீருக்கடியில் ஆழத்தில் உள்ள நீச்சல் வீரர் உயர் அழுத்தத்தில் காற்றைச் சுவாசிக்கிறார்.","sw.st_ro":"வீட்டு நீர் சுத்திகரிப்பான் (எதிர் சவ்வூடுபரவல்; {ro}) நீரை மெல்லிய சவ்வு வழியே தள்ளுகிறது.","sw.st_drip":"மருத்துவமனை உப்புநீர் சொட்டின் செறிவு இரத்தத்துக்குச் சமமாக இருக்க வேண்டும்.","sw.board":"பலகை: {g}, அழுத்தம் {P} {U} (1 {U} ≈ இயல்பான காற்றழுத்தம்), {T} °C.","sw.henry":"<b>ஹென்றி விதி</b>: ஒரு வாயுவைத் திரவத்தின் மீது அதிகமாக அழுத்தினால் அதிகம் கரையும் (இருமடங்கு அழுத்தம், இருமடங்கு வாயு); சூடான திரவங்கள் குறைவாகவே வைத்திருக்கும். இங்கே சுமார் <b>{mg}</b> கரைகிறது.","sw.open":"புட்டியைத் திற: அழுத்தம் குறைகிறது, கூடுதல் வாயு குமிழிகளாக வெளியேறுகிறது.","sw.bends":"மிக வேகமாக மேலே வந்தால் அது குமிழிகளை உருவாக்கும் (பெண்ட்ஸ்), எனவே நீச்சல் வீரர்கள் மெதுவாக மேலே வருகிறார்கள்.","sw.osm":"<b>சவ்வூடுபரவல்</b>: நீர் சவ்வு வழியே அதிக உப்புள்ள பக்கம் நகர்கிறது. அதைத் தடுக்கும் தள்ளலே <b>சவ்வூடுபரவல் அழுத்தம்</b>.","sw.part":"துகள்கள்: {i} × {c} {q} {o} M. தள்ளல் = {o} × 8.31 × {K} (கெல்வின்) ÷ 100 ≈ <b>{pi} {U}</b>, சுமார் {h} m நீரைத் தாங்கும் அளவு.","sw.iso":"இது இரத்தத்துக்கு (சுமார் 0.30 M) சமம், எனவே இரத்த செல்கள் வீங்கவோ சுருங்கவோ இல்லை: சம அழுத்தக் கரைசல்.","sw.hypo":"இது இரத்தத்தைவிட (சுமார் 0.30 M) வலிமை குறைந்தது, எனவே இதில் இரத்த செல்கள் வீங்கும்: குறை அழுத்தக் கரைசல்.","sw.hyper":"இது இரத்தத்தைவிட (சுமார் 0.30 M) வலிமையானது, எனவே இதில் இரத்த செல்கள் சுருங்கும்: மிகை அழுத்தக் கரைசல்.","sw.ro":"சுத்திகரிப்பானின் பம்ப் இதைவிட வலுவாகத் தள்ளி, உப்புப் பக்கத்திலிருந்து சுத்தமான நீரைப் பிழிகிறது.","sw.drip":"பயிற்சி பெற்ற பணியாளர்கள் மட்டுமே சொட்டு மருந்து ஏற்றுவார்கள்.","sw.tryGas":"முயன்று பார்: வாயு அழுத்தத்தை உயர்த்தி, அதிக வாயு கரைவதைப் பார்.","sw.tryConc":"முயன்று பார்: செறிவை உயர்த்தி, சவ்வூடுபரவல் தள்ளல் வளர்வதைப் பார்.",
  "name":"ஹென்றி விதி, சவ்வூடுபரவல் அழுத்தம்",
  "fsub":"கரையும் வாயுவின் அளவு அதன் பகுதி அழுத்தத்துக்கு நேர்விகிதம் (S = K_H·p); சவ்வால் நீரிலிருந்து பிரிக்கப்பட்ட கரைசலில் சவ்வூடுபரவல் அழுத்தம் π = iCRT உருவாகிறது",
  "idea":"ஹென்றி விதி: மாறா வெப்பநிலையில் ஒரு வாயுவின் கரைதிறன் திரவத்தின் மேல் அதன் பகுதி அழுத்தத்துக்கு நேர்விகிதம்; சூடான திரவங்கள் குறைந்த வாயுவையே வைத்திருக்கும். சவ்வூடுபரவல் அழுத்தம்: நீர் அரைகடத்து சவ்வு வழியாகக் கரைசலுக்குள் செல்கிறது; அதைச் சரியாக நிறுத்தும் அழுத்தம் π = iCRT; இங்கு C மோலாரிட்டி, i வாண்ட் ஹாஃப் காரணி, R = 0.0831 L bar K⁻¹ mol⁻¹. இரண்டும் துகள்களின் எண்ணிக்கையை மட்டுமே சார்ந்தவை, அவற்றின் தன்மையை அல்ல.",
  "p.gas":"வாயு","p.P":"வாயுவின் பகுதி அழுத்தம் p","p.c":"கரைபொருள் செறிவு C","p.i":"வாண்ட் ஹாஃப் காரணி i","p.T":"வெப்பநிலை T",
  "ex.soda":"🥤 சோடா பாட்டில் (அழுத்தத்தில் CO₂)","ex.diver":"🤿 முக்குளிப்பவரும் பெண்ட்ஸும்","ex.ro":"🚰 ஆர்-ஓ நீர் சுத்திகரிப்பான்","ex.drip":"🏥 உப்புநீர் சொட்டு (சம சவ்வூடுபரவல்)",
  "g.co2":"கார்பன் டைஆக்சைடு","g.n2":"நைட்ரஜன்","g.o2":"ஆக்சிஜன்",
  "v.gas":"வாயு","v.S":"கரைந்த வாயு","v.h":"π க்கான நீர்த்தம்பம்","v.ton":"இரத்தத்துடன் ஒப்பிட",
  "ton.hypo":"குறை சவ்வூடுபரவல்","ton.iso":"சம சவ்வூடுபரவல்","ton.hyper":"மிகை சவ்வூடுபரவல்",
  "t1":"ஹென்றி விதி: p = {P} bar, {T} °C இல் {gas} கரைந்து S = {S} mmol/L ({mg}) ஆகிறது. அழுத்தம் இருமடங்கானால் இருமடங்கு கரையும்; திரவத்தைச் சூடாக்கினால் குறைவு.",
  "t2":"சவ்வூடுபரவல் அழுத்தம்: π = iCRT = {i} × {c} × 0.0831 × {K} = {pi} bar; இது சுமார் {h} m உயர நீர்த்தம்பத்தைத் தாங்கும்.",
  "t2.hypo":"i·C = {o} osmol/L உடன் இது இரத்தத்தை (சுமார் 0.30) விட நீர்த்தது: குறை சவ்வூடுபரவல்.",
  "t2.iso":"i·C = {o} osmol/L உடன் இது இரத்தத்துக்கு (சுமார் 0.30) சமம்: சம சவ்வூடுபரவல்.",
  "t2.hyper":"i·C = {o} osmol/L உடன் இது இரத்தத்தை (சுமார் 0.30) விடச் செறிவானது: மிகை சவ்வூடுபரவல்.",
  "t3":"கேளுங்கள்: குளிர்ந்த சோடா சூடானதை விட ஏன் நீண்ட நேரம் குமிழியுடன் இருக்கிறது, திறந்தவுடன் ஏன் பொங்குகிறது? (திறந்தால் p குறைகிறது, எனவே S குறைய வேண்டும்; சூடான திரவத்தின் K_H சிறியது.)",
  "t4.soda":"சோடா சில bar அழுத்தத்தில் CO₂ உடன் நிரப்பப்படுகிறது, எனவே நிறைய வாயு கரைகிறது. திறந்தால் அழுத்தம் காற்றிலுள்ள CO₂ இன் சுமார் 0.0004 bar க்கு விழுகிறது: கூடுதல் வாயு குமிழிகளாக வெளியேறுகிறது.",
  "t4.diver":"ஆழ்கடலில் முக்குளிப்பவர் அதிக அழுத்தத்தில் காற்றைச் சுவாசிக்கிறார், எனவே இரத்தத்தில் அதிக நைட்ரஜன் கரைகிறது. மிக வேகமாக மேலே வந்தால் அது குமிழிகளாக வெளிவரும் (பெண்ட்ஸ்); அதனால் முக்குளிப்பவர்கள் மெதுவாக மேலே வருகிறார்கள். (பொது அறிவியல், மருத்துவ ஆலோசனை அல்ல.)",
  "t4.ro":"ஆர்-ஓ சுத்திகரிப்பான் குழாய் நீரை சவ்வூடுபரவல் அழுத்தத்தை விட வலிய பம்ப் மூலம் சவ்வின் மேல் தள்ளுகிறது; எனவே நீர் எதிர்த் திசையில், உப்புப் பக்கத்திலிருந்து வெளியே, செல்கிறது. கடல்நீருக்கு (π ≈ 30 bar) மிகப் பெரிய பம்புகள் தேவை.",
  "t4.drip":"மருத்துவமனை உப்புநீர் சொட்டில் 0.9 % உப்பு உள்ளது; இது இரத்தத்துக்குச் சம சவ்வூடுபரவல் உடையது, எனவே இரத்தச் சிவப்பணுக்கள் வீங்குவதோ சுருங்குவதோ இல்லை. சொட்டைப் பயிற்சி பெற்ற பணியாளர்களே செலுத்துவர்; இது பொது அறிவியல், மருத்துவ ஆலோசனை அல்ல.",
  "c.gas":"திரவத்தின் மேல் அழுத்திய வாயு","c.osm":"சவ்வூடுபரவல் அழுத்தம்","c.mem":"சவ்வு","c.pure":"தூய நீர்","c.sol":"கரைசல்","c.pump":"பம்ப் > π",
  "u.dep":"ஆழம் {d} m → p(N₂) ≈ {p} bar",
  "q1":"பலகையில்: {P} bar, {T} °C இல் {gas}; C = {c} M, i = {i} உள்ள கரைசல். கரைந்த வாயு, சவ்வூடுபரவல் அழுத்தம் காண்க.",
  "q2":"ஒரு சோடாவில் {P} bar இல் CO₂ கரைந்துள்ளது (K_H = 0.034 mol L⁻¹ bar⁻¹). {V} L இல் எத்தனை கிராம் CO₂ உள்ளது?",
  "q3":"{T} °C இல் i = {i} உள்ள {c} M கரைசலின் சவ்வூடுபரவல் அழுத்தம் காண்க.",
  "q4":"{V} mL நீரில் {w} g புரதம் 300 K இல் π = {p} × 10⁻³ bar தருகிறது. அதன் மோலார் நிறையைக் காண்க.",
  "s4a":"π = (w ÷ M)RT ÷ V, எனவே M = wRT ÷ (πV)"
 },
 kn:{
   "sw.st_soda":"ಸೋಡಾ ಬಾಟಲಿಯನ್ನು ಒತ್ತಡದಲ್ಲಿ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್‌ನಿಂದ ತುಂಬಿಸಲಾಗುತ್ತದೆ.","sw.st_diver":"ನೀರಿನಡಿ ಆಳದಲ್ಲಿರುವ ಮುಳುಗುಗಾರ ಹೆಚ್ಚಿನ ಒತ್ತಡದಲ್ಲಿ ಗಾಳಿ ಉಸಿರಾಡುತ್ತಾನೆ.","sw.st_ro":"ಮನೆಯ ನೀರು ಶುದ್ಧೀಕರಣ ಯಂತ್ರ (ರಿವರ್ಸ್ ಆಸ್ಮೋಸಿಸ್; {ro}) ನೀರನ್ನು ತೆಳು ಪೊರೆಯ ಮೂಲಕ ತಳ್ಳುತ್ತದೆ.","sw.st_drip":"ಆಸ್ಪತ್ರೆಯ ಸಲೈನ್ ಡ್ರಿಪ್‌ನ ಸಾಂದ್ರತೆ ರಕ್ತಕ್ಕೆ ಸಮವಾಗಿರಬೇಕು.","sw.board":"ಬೋರ್ಡ್: {g}, ಒತ್ತಡ {P} {U} (1 {U} ≈ ಸಾಮಾನ್ಯ ವಾಯು ಒತ್ತಡ), {T} °C.","sw.henry":"<b>ಹೆನ್ರಿ ನಿಯಮ</b>: ಅನಿಲವನ್ನು ದ್ರವದ ಮೇಲೆ ಹೆಚ್ಚು ಒತ್ತಿದರೆ ಹೆಚ್ಚು ಕರಗುತ್ತದೆ (ಎರಡು ಪಟ್ಟು ಒತ್ತಡ, ಎರಡು ಪಟ್ಟು ಅನಿಲ); ಬಿಸಿ ದ್ರವಗಳು ಕಡಿಮೆ ಹಿಡಿಯುತ್ತವೆ. ಇಲ್ಲಿ ಸುಮಾರು <b>{mg}</b> ಕರಗುತ್ತದೆ.","sw.open":"ಬಾಟಲಿ ತೆರೆ: ಒತ್ತಡ ಇಳಿಯುತ್ತದೆ ಮತ್ತು ಹೆಚ್ಚುವರಿ ಅನಿಲ ಗುಳ್ಳೆಗಳಾಗಿ ಹೊರಬರುತ್ತದೆ.","sw.bends":"ತುಂಬಾ ವೇಗವಾಗಿ ಮೇಲೆ ಬಂದರೆ ಅದು ಗುಳ್ಳೆಗಳಾಗುತ್ತದೆ (ಬೆಂಡ್ಸ್), ಆದ್ದರಿಂದ ಮುಳುಗುಗಾರರು ನಿಧಾನವಾಗಿ ಮೇಲೆ ಬರುತ್ತಾರೆ.","sw.osm":"<b>ಅಭಿಸರಣ</b>: ನೀರು ಪೊರೆಯ ಮೂಲಕ ಹೆಚ್ಚು ಉಪ್ಪಿನ ಬದಿಗೆ ಚಲಿಸುತ್ತದೆ. ಅದನ್ನು ತಡೆಯುವ ತಳ್ಳುವಿಕೆಯೇ <b>ಅಭಿಸರಣ ಒತ್ತಡ</b>.","sw.part":"ಕಣಗಳು: {i} × {c} {q} {o} M. ತಳ್ಳುವಿಕೆ = {o} × 8.31 × {K} (ಕೆಲ್ವಿನ್) ÷ 100 ≈ <b>{pi} {U}</b>, ಸುಮಾರು {h} m ನೀರನ್ನು ಎತ್ತಿ ಹಿಡಿಯುವಷ್ಟು.","sw.iso":"ಇದು ರಕ್ತಕ್ಕೆ (ಸುಮಾರು 0.30 M) ಸಮ, ಆದ್ದರಿಂದ ರಕ್ತ ಕಣಗಳು ಊದುವುದೂ ಇಲ್ಲ, ಕುಗ್ಗುವುದೂ ಇಲ್ಲ: ಸಮಾಭಿಸರಣ.","sw.hypo":"ಇದು ರಕ್ತಕ್ಕಿಂತ (ಸುಮಾರು 0.30 M) ದುರ್ಬಲ, ಆದ್ದರಿಂದ ಇದರಲ್ಲಿ ರಕ್ತ ಕಣಗಳು ಊದುತ್ತವೆ: ಅಲ್ಪಾಭಿಸರಣ.","sw.hyper":"ಇದು ರಕ್ತಕ್ಕಿಂತ (ಸುಮಾರು 0.30 M) ಪ್ರಬಲ, ಆದ್ದರಿಂದ ಇದರಲ್ಲಿ ರಕ್ತ ಕಣಗಳು ಕುಗ್ಗುತ್ತವೆ: ಅತ್ಯಭಿಸರಣ.","sw.ro":"ಶುದ್ಧೀಕರಣ ಯಂತ್ರದ ಪಂಪ್ ಇದಕ್ಕಿಂತ ಬಲವಾಗಿ ತಳ್ಳಿ, ಉಪ್ಪಿನ ಬದಿಯಿಂದ ಶುದ್ಧ ನೀರನ್ನು ಹಿಂಡುತ್ತದೆ.","sw.drip":"ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿ ಮಾತ್ರ ಡ್ರಿಪ್ ಹಾಕುತ್ತಾರೆ.","sw.tryGas":"ಪ್ರಯತ್ನಿಸು: ಅನಿಲದ ಒತ್ತಡ ಹೆಚ್ಚಿಸಿ, ಹೆಚ್ಚು ಅನಿಲ ಕರಗುವುದನ್ನು ನೋಡು.","sw.tryConc":"ಪ್ರಯತ್ನಿಸು: ಸಾಂದ್ರತೆ ಹೆಚ್ಚಿಸಿ, ಅಭಿಸರಣ ತಳ್ಳುವಿಕೆ ಬೆಳೆಯುವುದನ್ನು ನೋಡು.",
  "name":"ಹೆನ್ರಿ ನಿಯಮ ಮತ್ತು ಅಭಿಸರಣ ಒತ್ತಡ",
  "fsub":"ಕರಗುವ ಅನಿಲದ ಪ್ರಮಾಣ ಅದರ ಆಂಶಿಕ ಒತ್ತಡಕ್ಕೆ ಅನುಪಾತೀಯ (S = K_H·p); ಪೊರೆಯಿಂದ ನೀರಿನಿಂದ ಬೇರ್ಪಟ್ಟ ದ್ರಾವಣದಲ್ಲಿ ಅಭಿಸರಣ ಒತ್ತಡ π = iCRT ಉಂಟಾಗುತ್ತದೆ",
  "idea":"ಹೆನ್ರಿ ನಿಯಮ: ಸ್ಥಿರ ತಾಪದಲ್ಲಿ ಒಂದು ಅನಿಲದ ದ್ರಾವ್ಯತೆ ದ್ರವದ ಮೇಲಿನ ಅದರ ಆಂಶಿಕ ಒತ್ತಡಕ್ಕೆ ಅನುಪಾತೀಯ; ಬಿಸಿ ದ್ರವಗಳು ಕಡಿಮೆ ಅನಿಲ ಹಿಡಿದಿಡುತ್ತವೆ. ಅಭಿಸರಣ ಒತ್ತಡ: ನೀರು ಅರೆಪ್ರವೇಶ್ಯ ಪೊರೆಯ ಮೂಲಕ ದ್ರಾವಣದೊಳಗೆ ಹೋಗುತ್ತದೆ; ಅದನ್ನು ಸರಿಯಾಗಿ ನಿಲ್ಲಿಸುವ ಒತ್ತಡ π = iCRT; ಇಲ್ಲಿ C ಮೊಲಾರಿಟಿ, i ವಾಂಟ್ ಹಾಫ್ ಅಂಶ, R = 0.0831 L bar K⁻¹ mol⁻¹. ಎರಡೂ ಕಣಗಳ ಸಂಖ್ಯೆಯನ್ನು ಮಾತ್ರ ಅವಲಂಬಿಸಿವೆ, ಅವುಗಳ ಸ್ವಭಾವವನ್ನಲ್ಲ.",
  "p.gas":"ಅನಿಲ","p.P":"ಅನಿಲದ ಆಂಶಿಕ ಒತ್ತಡ p","p.c":"ದ್ರಾವ್ಯದ ಸಾರತೆ C","p.i":"ವಾಂಟ್ ಹಾಫ್ ಅಂಶ i","p.T":"ತಾಪ T",
  "ex.soda":"🥤 ಸೋಡಾ ಬಾಟಲಿ (ಒತ್ತಡದಲ್ಲಿ CO₂)","ex.diver":"🤿 ಮುಳುಗುಗಾರ ಮತ್ತು ಬೆಂಡ್ಸ್","ex.ro":"🚰 ಆರ್-ಓ ನೀರು ಶುದ್ಧೀಕಾರಕ","ex.drip":"🏥 ಸಲೈನ್ ಡ್ರಿಪ್ (ಸಮಾಭಿಸರಣ)",
  "g.co2":"ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್","g.n2":"ನೈಟ್ರೋಜನ್","g.o2":"ಆಮ್ಲಜನಕ",
  "v.gas":"ಅನಿಲ","v.S":"ಕರಗಿದ ಅನಿಲ","v.h":"π ಗೆ ನೀರಿನ ಕಂಬ","v.ton":"ರಕ್ತಕ್ಕೆ ಹೋಲಿಸಿದರೆ",
  "ton.hypo":"ನ್ಯೂನಾಭಿಸರಣ","ton.iso":"ಸಮಾಭಿಸರಣ","ton.hyper":"ಅಧಿಕಾಭಿಸರಣ",
  "t1":"ಹೆನ್ರಿ ನಿಯಮ: p = {P} bar, {T} °C ನಲ್ಲಿ {gas} ಕರಗಿ S = {S} mmol/L ({mg}) ಆಗುತ್ತದೆ. ಒತ್ತಡ ಇಮ್ಮಡಿಯಾದರೆ ಇಮ್ಮಡಿ ಕರಗುತ್ತದೆ; ದ್ರವ ಬಿಸಿ ಮಾಡಿದರೆ ಕಡಿಮೆ.",
  "t2":"ಅಭಿಸರಣ ಒತ್ತಡ: π = iCRT = {i} × {c} × 0.0831 × {K} = {pi} bar; ಇದು ಸುಮಾರು {h} m ಎತ್ತರದ ನೀರಿನ ಕಂಬವನ್ನು ತಡೆಯಬಲ್ಲದು.",
  "t2.hypo":"i·C = {o} osmol/L ನೊಂದಿಗೆ ಇದು ರಕ್ತಕ್ಕಿಂತ (ಸುಮಾರು 0.30) ತೆಳು: ನ್ಯೂನಾಭಿಸರಣ.",
  "t2.iso":"i·C = {o} osmol/L ನೊಂದಿಗೆ ಇದು ರಕ್ತಕ್ಕೆ (ಸುಮಾರು 0.30) ಸಮ: ಸಮಾಭಿಸರಣ.",
  "t2.hyper":"i·C = {o} osmol/L ನೊಂದಿಗೆ ಇದು ರಕ್ತಕ್ಕಿಂತ (ಸುಮಾರು 0.30) ಸಾರ: ಅಧಿಕಾಭಿಸರಣ.",
  "t3":"ಕೇಳಿ: ತಣ್ಣನೆಯ ಸೋಡಾ ಬಿಸಿಯದಕ್ಕಿಂತ ಹೆಚ್ಚು ಹೊತ್ತು ಗುಳ್ಳೆಗಳಿಂದ ಏಕೆ ಇರುತ್ತದೆ, ತೆರೆದ ತಕ್ಷಣ ಏಕೆ ನೊರೆಯುತ್ತದೆ? (ತೆರೆದಾಗ p ಇಳಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ S ಇಳಿಯಬೇಕು; ಬಿಸಿ ದ್ರವದ K_H ಚಿಕ್ಕದು.)",
  "t4.soda":"ಸೋಡಾವನ್ನು ಕೆಲವು bar ಒತ್ತಡದಲ್ಲಿ CO₂ ಜೊತೆ ತುಂಬುತ್ತಾರೆ, ಆದ್ದರಿಂದ ತುಂಬಾ ಅನಿಲ ಕರಗುತ್ತದೆ. ತೆರೆದಾಗ ಒತ್ತಡ ಗಾಳಿಯ CO₂ ನ ಸುಮಾರು 0.0004 bar ಗೆ ಇಳಿಯುತ್ತದೆ: ಹೆಚ್ಚುವರಿ ಅನಿಲ ಗುಳ್ಳೆಗಳಾಗಿ ಹೊರಬರುತ್ತದೆ.",
  "t4.diver":"ಆಳ ನೀರಿನಲ್ಲಿ ಮುಳುಗುಗಾರ ಹೆಚ್ಚು ಒತ್ತಡದಲ್ಲಿ ಗಾಳಿ ಉಸಿರಾಡುತ್ತಾನೆ, ಆದ್ದರಿಂದ ರಕ್ತದಲ್ಲಿ ಹೆಚ್ಚು ನೈಟ್ರೋಜನ್ ಕರಗುತ್ತದೆ. ತುಂಬಾ ವೇಗವಾಗಿ ಮೇಲೆ ಬಂದರೆ ಅದು ಗುಳ್ಳೆಗಳಾಗಿ ಹೊರಬರುತ್ತದೆ (ಬೆಂಡ್ಸ್); ಹೀಗಾಗಿ ಮುಳುಗುಗಾರರು ನಿಧಾನವಾಗಿ ಮೇಲೆ ಬರುತ್ತಾರೆ. (ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ, ವೈದ್ಯಕೀಯ ಸಲಹೆ ಅಲ್ಲ.)",
  "t4.ro":"ಆರ್-ಓ ಶುದ್ಧೀಕಾರಕ ನಲ್ಲಿ ನೀರನ್ನು ಅಭಿಸರಣ ಒತ್ತಡಕ್ಕಿಂತ ಬಲವಾದ ಪಂಪಿನಿಂದ ಪೊರೆಯ ಮೇಲೆ ತಳ್ಳುತ್ತದೆ; ಆದ್ದರಿಂದ ನೀರು ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ, ಉಪ್ಪಿನ ಬದಿಯಿಂದ ಹೊರಗೆ, ಹೋಗುತ್ತದೆ. ಸಮುದ್ರದ ನೀರಿಗೆ (π ≈ 30 bar) ತುಂಬಾ ದೊಡ್ಡ ಪಂಪುಗಳು ಬೇಕು.",
  "t4.drip":"ಆಸ್ಪತ್ರೆಯ ಸಲೈನ್ ಡ್ರಿಪ್‌ನಲ್ಲಿ 0.9 % ಉಪ್ಪು ಇರುತ್ತದೆ; ಇದು ರಕ್ತಕ್ಕೆ ಸಮಾಭಿಸರಣ, ಆದ್ದರಿಂದ ಕೆಂಪು ರಕ್ತಕಣಗಳು ಊದುವುದೂ ಇಲ್ಲ, ಕುಗ್ಗುವುದೂ ಇಲ್ಲ. ಡ್ರಿಪ್ ಅನ್ನು ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿ ಮಾತ್ರ ಹಾಕುತ್ತಾರೆ; ಇದು ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ, ವೈದ್ಯಕೀಯ ಸಲಹೆ ಅಲ್ಲ.",
  "c.gas":"ದ್ರವದ ಮೇಲೆ ಒತ್ತಿದ ಅನಿಲ","c.osm":"ಅಭಿಸರಣ ಒತ್ತಡ","c.mem":"ಪೊರೆ","c.pure":"ಶುದ್ಧ ನೀರು","c.sol":"ದ್ರಾವಣ","c.pump":"ಪಂಪ್ > π",
  "u.dep":"ಆಳ {d} m → p(N₂) ≈ {p} bar",
  "q1":"ಫಲಕದಲ್ಲಿ: {P} bar, {T} °C ನಲ್ಲಿ {gas}; C = {c} M, i = {i} ಇರುವ ದ್ರಾವಣ. ಕರಗಿದ ಅನಿಲ ಮತ್ತು ಅಭಿಸರಣ ಒತ್ತಡ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ಸೋಡಾದಲ್ಲಿ {P} bar ನಲ್ಲಿ CO₂ ಕರಗಿದೆ (K_H = 0.034 mol L⁻¹ bar⁻¹). {V} L ನಲ್ಲಿ ಎಷ್ಟು ಗ್ರಾಂ CO₂ ಇದೆ?",
  "q3":"{T} °C ನಲ್ಲಿ i = {i} ಇರುವ {c} M ದ್ರಾವಣದ ಅಭಿಸರಣ ಒತ್ತಡ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"{V} mL ನೀರಿನಲ್ಲಿ {w} g ಪ್ರೋಟೀನ್ 300 K ನಲ್ಲಿ π = {p} × 10⁻³ bar ನೀಡುತ್ತದೆ. ಅದರ ಮೋಲಾರ್ ರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4a":"π = (w ÷ M)RT ÷ V, ಆದ್ದರಿಂದ M = wRT ÷ (πV)"
 }
}),
kw:{
  en:{law:["henry's law","law of henry","osmotic pressure","gas solubility","solubility of gas","π = icrt"],
    ex:{soda:["soda bottle","soda","soft drink","cold drink","sealed bottle"],diver:["diver","diving","the bends","decompression","scuba"],ro:["ro purifier","ro water","reverse osmosis","water purifier","desalination"],drip:["saline drip","saline","iv drip","drip","glucose drip"]},
    param:{P:["pressure"],c:["concentration"],T:["temperature"]},hn:["henry's law","osmotic pressure","the bends","gas solubility"],
    gco2:["co2","co₂","carbon dioxide","soda"],gn2:["nitrogen","n2","n₂","the bends","diver"],go2:["oxygen","o2","o₂"],
    i1:["glucose","dextrose","sugar","urea","sucrose","protein"],i2:["nacl","salt","saline","sea water","seawater"],i3:["cacl2","cacl₂","calcium chloride"],dep:["deep","depth","under water","underwater"]},
  es:{law:["ley de henry","presión osmótica","solubilidad de los gases"],
    ex:{soda:["refresco","botella de soda","bebida gaseosa"],diver:["buceador","buceo","descompresión"],ro:["ósmosis inversa","purificador","desaliniz"],drip:["suero salino","suero","gotero","solución salina"]},
    param:{P:["presión"],c:["concentración"],T:["temperatura"]},hn:["ley de henry","presión osmótica","descompresión"],
    gco2:["dióxido de carbono","refresco"],gn2:["nitrógeno","buceador"],go2:["oxígeno"],i1:["glucosa","azúcar","urea","sacarosa","proteína"],i2:["sal","salino","agua de mar"],i3:["cloruro de calcio"],dep:["profundidad","bajo el agua"]},
  hi:{law:["हेनरी नियम","हेनरी का नियम","परासरण दाब","परासरणी दाब","गैस की विलेयता"],
    ex:{soda:["सोडा","कोल्ड ड्रिंक","ठंडा पेय"],diver:["गोताखोर","गोता","बेंड्स"],ro:["आर-ओ","आरओ","शोधक","शुद्धिकारक"],drip:["सलाइन","ड्रिप","ग्लूकोज़ ड्रिप"]},
    param:{P:["दाब"],c:["सांद्रता"],T:["ताप"]},hn:["हेनरी नियम","हेनरी का नियम","परासरण दाब","परासरणी दाब"],
    gco2:["कार्बन डाइऑक्साइड","सोडा"],gn2:["नाइट्रोजन","गोताखोर"],go2:["ऑक्सीजन"],i1:["ग्लूकोज़","ग्लूकोज","चीनी","यूरिया"],i2:["लवण","नमक","सलाइन","समुद्री जल"],i3:["कैल्शियम क्लोराइड"],dep:["गहराई","गहरे"]},
  te:{law:["హెన్రీ నియమ","ద్రవాభిసరణ పీడన","వాయు ద్రావణీయత"],
    ex:{soda:["సోడా","కూల్ డ్రింక్","శీతల పానీయ"],diver:["డైవర్","గజ ఈతగాడు","బెండ్స్"],ro:["ఆర్-ఓ","ఆర్ఓ","శుద్ధి యంత్ర"],drip:["సెలైన్","డ్రిప్","గ్లూకోజ్ డ్రిప్"]},
    param:{P:["పీడన"],c:["గాఢత"],T:["ఉష్ణోగ్రత"]},hn:["హెన్రీ నియమ","ద్రవాభిసరణ పీడన"],
    gco2:["కార్బన్ డయాక్సైడ్","సోడా"],gn2:["నైట్రోజన్","డైవర్"],go2:["ఆక్సిజన్"],i1:["గ్లూకోజ్","చక్కెర","యూరియా"],i2:["ఉప్పు","సెలైన్","సముద్రపు నీ"],i3:["కాల్షియం క్లోరైడ్"],dep:["లోతు","లోతైన"]},
  ta:{law:["ஹென்றி விதி","சவ்வூடுபரவல் அழுத்த","வாயுவின் கரைதிறன்"],
    ex:{soda:["சோடா","குளிர்பான"],diver:["முக்குளிப்பவர","முக்குளி","பெண்ட்ஸ்"],ro:["ஆர்-ஓ","ஆர்ஓ","சுத்திகரிப்பான"],drip:["உப்புநீர் சொட்டு","சலைன்","சொட்டு மருந்து","குளுக்கோஸ் சொட்டு"]},
    param:{P:["அழுத்த"],c:["செறிவு"],T:["வெப்பநிலை"]},hn:["ஹென்றி விதி","சவ்வூடுபரவல் அழுத்த"],
    gco2:["கார்பன் டைஆக்சைடு","சோடா"],gn2:["நைட்ரஜன","முக்குளிப்பவர"],go2:["ஆக்சிஜன"],i1:["குளுக்கோஸ","சர்க்கரை","யூரியா"],i2:["உப்பு","சலைன்","கடல்நீர"],i3:["கால்சியம் குளோரைடு"],dep:["ஆழ"]},
  kn:{law:["ಹೆನ್ರಿ ನಿಯಮ","ಅಭಿಸರಣ ಒತ್ತಡ","ಅನಿಲದ ದ್ರಾವ್ಯತೆ"],
    ex:{soda:["ಸೋಡಾ","ತಂಪು ಪಾನೀಯ"],diver:["ಮುಳುಗುಗಾರ","ಡೈವರ್","ಬೆಂಡ್ಸ್"],ro:["ಆರ್-ಓ","ಆರ್ಓ","ಶುದ್ಧೀಕಾರಕ"],drip:["ಸಲೈನ್","ಡ್ರಿಪ್","ಗ್ಲೂಕೋಸ್ ಡ್ರಿಪ್"]},
    param:{P:["ಒತ್ತಡ"],c:["ಸಾರತೆ"],T:["ತಾಪ"]},hn:["ಹೆನ್ರಿ ನಿಯಮ","ಅಭಿಸರಣ ಒತ್ತಡ"],
    gco2:["ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್","ಸೋಡಾ"],gn2:["ನೈಟ್ರೋಜನ್","ಮುಳುಗುಗಾರ"],go2:["ಆಮ್ಲಜನಕ"],i1:["ಗ್ಲೂಕೋಸ್","ಸಕ್ಕರೆ","ಯೂರಿಯಾ"],i2:["ಉಪ್ಪು","ಸಲೈನ್","ಸಮುದ್ರದ ನೀರ"],i3:["ಕ್ಯಾಲ್ಸಿಯಮ್ ಕ್ಲೋರೈಡ್"],dep:["ಆಳ"]}
}
});
})(window.TB);
