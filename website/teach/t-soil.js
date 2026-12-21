// Soil Formation, Horizons & Texture (soil profile O-A-E-B-C-R, sand/silt/clay and the texture triangle, infiltration and runoff,
// erosion and conservation) — STEM Arcade Teacher Board topic. One file = one topic (English only). Run tools/teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,person,pick}=TB;
const ID='soil', tx=TB.tr(ID);
// Texture class: USDA soil texture triangle rules. Infiltration: typical steady rates by texture (FAO irrigation guides give ranges:
// sand > 30 mm/h, sandy loam 20–30, loam 10–20, clay loam 5–10, clay 1–5); one representative value per class is used here.
// Runoff = rain rate − infiltration rate (when the rain is faster). 1 mm of water over 1 hectare = 10 m³.
// Soil forms slowly: FAO (International Year of Soils 2015) says it can take up to 1000 years to form 1 cm of soil.
const TAU=Math.PI*2;
const INF={sand:30,lsand:25,sloam:20,loam:13,siloam:10,silt:8,scloam:8,cloam:6,sicloam:5,sclay:4,siclay:3,clay:2};
function texture(sa,si,cl){
  if(si+1.5*cl<15) return 'sand';
  if(si+1.5*cl>=15&&si+2*cl<30) return 'lsand';
  if((cl>=7&&cl<20&&sa>52&&si+2*cl>=30)||(cl<7&&si<50&&si+2*cl>=30)) return 'sloam';
  if(cl>=7&&cl<27&&si>=28&&si<50&&sa<=52) return 'loam';
  if((si>=50&&cl>=12&&cl<27)||(si>=50&&si<80&&cl<12)) return 'siloam';
  if(si>=80&&cl<12) return 'silt';
  if(cl>=20&&cl<35&&si<28&&sa>45) return 'scloam';
  if(cl>=27&&cl<40&&sa>20&&sa<=45) return 'cloam';
  if(cl>=27&&cl<40&&sa<=20) return 'sicloam';
  if(cl>=35&&sa>45) return 'sclay';
  if(cl>=40&&si>=40) return 'siclay';
  return 'clay'; }
function drops(c,x0,x1,y0,y1,n,t,sp){ c.strokeStyle='rgba(41,121,255,0.7)'; c.lineWidth=2; for(let i=0;i<n;i++){ const x=x0+((i*97)%(x1-x0)), y=y0+((i*53+t*sp)%(y1-y0)); c.beginPath(); c.moveTo(x,y); c.lineTo(x-2,y+9); c.stroke(); } }
TB.topic({
id:ID, subj:'earth', ord:14, enOnly:true, short:'silt = 100 − sand − clay',
hint:[],
route:[{kw:'sl',s:12}],
formula:'silt % = 100 − sand % − clay %,   runoff = rain rate − infiltration rate',
params:{ sa:{l:'p.sa',u:'%',min:0,max:100,step:1}, cl:{l:'p.cl',u:'%',min:0,max:100,step:1}, rain:{l:'p.rain',u:'mm/h',min:0,max:100,step:1} },
examples:[
  {id:'profile',set:{sa:40,cl:20,rain:10}},
  {id:'texture',set:{sa:65,cl:10,rain:10}},
  {id:'water',set:{sa:20,cl:45,rain:25}},
  {id:'erosion',set:{sa:20,cl:15,rain:40}}
],
calc(p){ let sa=clamp(+p.sa||0,0,100), cl=clamp(+p.cl||0,0,100); if(sa+cl>100){ const k=100/(sa+cl); sa*=k; cl*=k; } const si=Math.max(0,100-sa-cl), cls=texture(sa,si,cl), inf=INF[cls];
  const rain=clamp(+p.rain||0,0,500), run=Math.max(0,rain-inf), soak=Math.min(rain,inf); return {sa,cl,si,cls,inf,rain,run,soak,vol:run*10,erod:clamp(si/60,0.2,1.3)*(1-cl/150)}; },
vals(p,r,ex){ return [[tx('p.sa'),fmt(r.sa,0)+' %'],[tx('v.si'),fmt(r.si,0)+' %'],[tx('p.cl'),fmt(r.cl,0)+' %'],[tx('v.cls'),tx('k.'+r.cls)],[tx('v.inf'),fmt(r.inf)+' mm/h'],
  [tx('p.rain'),fmt(r.rain)+' mm/h'],[tx('v.run'),fmt(r.run)+' mm/h'],[tx('v.vol'),fmt(r.vol)+' m³']]; },
simple(p,r,ex){ const sa=fmt(r.sa,0), cl=fmt(r.cl,0), si=fmt(r.si,0), k=tx('k.'+r.cls), inf=fmt(r.inf), rain=fmt(r.rain), id=ex.id, out=[];
  out.push({profile:`We dig a pit in the school garden and look at the soil from top to bottom.`,texture:`We shake garden soil with water in a jar and let it settle into layers.`,
    water:`Rain falls on the school sports field at ${rain} mm an hour (mm/h).`,erosion:`Heavy rain of ${rain} mm an hour falls on a sloping farm field.`}[id]
    +` The soil is ${sa} % sand and ${cl} % clay.`);
  out.push(id==='profile'?`Soil forms very slowly as rock breaks down and plants, worms and fungi add dark rotting matter. It builds <b>layers</b>: dark topsoil, then subsoil, broken rock, and bedrock.`
    :id==='texture'?`Soil grains come in three sizes: gritty <b>sand</b> (biggest), smooth <b>silt</b>, and sticky <b>clay</b> (tiniest). Their mix is the soil's <b>texture</b>.`
    :`Water soaks in through the gaps between grains. Big sand gaps let it in fast; tiny clay gaps let it in slowly. Rain that cannot soak in <b>runs off</b>.`);
  out.push(`${(+p.sa)+(+p.cl)>100?'Sand and clay cannot add up to more than 100 %, so the board scales them down. ':''}Silt = 100 − ${sa} − ${cl} = ${si} %. On the texture triangle this mix is a <b>${k}</b>, which soaks up about ${inf} mm of water an hour.`);
  if(id!=='texture') out.push(r.rain<=0?`With no rain, there is nothing to soak in and <b>no runoff</b>.`:r.rain<=r.inf?`Rain at ${rain} mm/h is ${r.rain<r.inf?'slower than':'equal to'} ${inf} mm/h, so it all <b>soaks in</b>: no runoff.`
    :`Runoff = ${rain} − ${inf} = <b>${fmt(r.run)} mm/h</b>. On one hectare (100 m × 100 m) that is ${fmt(r.vol)} m³ of water rushing off each hour${id==='erosion'?', carrying soil with it. Terraces, cover crops and mulch slow it down':''}.`);
  if(id==='profile') out.push(`It can take up to 1000 years to form 1 cm of soil, so topsoil is precious.`);
  out.push(`Try it: ${id==='texture'?'move the sand and clay sliders and watch the dot move on the texture triangle':'raise the clay slider and watch the runoff grow'}.`);
  return out; },
talk(p,r,ex){ return [tx('t1',{sa:fmt(r.sa,0),si:fmt(r.si,0),cl:fmt(r.cl,0),k:tx('k.'+r.cls),i:fmt(r.inf),rain:fmt(r.rain),run:fmt(r.run),vol:fmt(r.vol)}),tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?4:t, RO=[], dark=clamp(0.25+r.cl/160,0,0.9), soilCol=`rgb(${150-90*dark|0},${110-70*dark|0},${70-45*dark|0})`;
  if(id==='profile'){
    sky(c,W,H,'#a5d6a7','#e8f5e9'); const x0=60, x1=560, gy=110;
    const HZ=[['O',18,'#3e2723'],['A',70,soilCol],['E',40,'#bcaaa4'],['B',110,'#a1673f'],['C',90,'#9e9e9e'],['R',80,'#616161']]; let y=gy;
    HZ.forEach(([k,h,col],i)=>{ c.fillStyle=col; c.fillRect(x0,y,x1-x0,h); c.fillStyle='rgba(0,0,0,0.18)';
      const grain=i===1||i===3?clamp(2+r.sa/25,2,6):2; for(let j=0;j<40;j++) c.fillRect(x0+((j*61+i*17)%(x1-x0)),y+((j*29)%h),grain,grain);
      if(k==='C'||k==='R'){ c.fillStyle=k==='R'?'#757575':'#8d8d8d'; for(let j=0;j<6;j++){ c.beginPath(); c.ellipse(x0+40+j*85,y+h/2,24,k==='R'?30:14,0.3,0,TAU); c.fill(); } }
      label(c,k+' · '+tx('h.'+k),x1+105,y+h/2,THEME.ink,12); y+=h; });
    // plants, roots, an earthworm; rain water leaching down through E into B
    c.strokeStyle='#2e7d32'; c.lineWidth=3; for(let k=0;k<6;k++){ const x=x0+50+k*85; c.beginPath(); c.moveTo(x,gy); c.lineTo(x,gy-30); c.stroke(); c.fillStyle='#43a047'; c.beginPath(); c.ellipse(x-8,gy-30,10,5,0.5,0,TAU); c.ellipse(x+8,gy-34,10,5,-0.5,0,TAU); c.fill();
      c.strokeStyle='#d7ccc8'; c.lineWidth=1.5; c.beginPath(); c.moveTo(x,gy); c.lineTo(x-10,gy+60); c.moveTo(x,gy); c.lineTo(x+12,gy+80); c.stroke(); c.strokeStyle='#2e7d32'; c.lineWidth=3; }
    const wx=x0+120+(fin?100:(T*20)%300); c.strokeStyle='#e57373'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); for(let k=0;k<6;k++) c.lineTo(wx+k*7,gy+50+4*Math.sin(T*4+k)); c.stroke(); c.lineCap='butt';
    if(r.rain>0) drops(c,x0,x1,0,gy,clamp(r.rain,3,60)|0,fin?0:T,90); const lf=fin?0.6:((T*0.5)%1);
    for(let k=0;k<4;k++){ const x=x0+90+k*120, yy=gy+20+lf*(110+clamp(r.inf*4,0,100)); c.fillStyle='rgba(41,121,255,0.6)'; c.beginPath(); c.arc(x,yy,5,0,TAU); c.fill(); }
    label(c,tx('c.weather'),x1-120,gy+400,THEME.ink,12);
    RO.push(tx('v.cls')+': '+tx('k.'+r.cls),tx('c.rate'));
  } else if(id==='texture'){
    sky(c,W,H,THEME.sky2,THEME.sky);
    // jar test: sand settles first, then silt, clay stays cloudy longest
    const jx=70, jw=150, jb=480, jt=170, f=fin?1:clamp(((T%8)/6),0,1), hs=(jb-jt-60);
    c.fillStyle='rgba(144,202,249,0.35)'; c.fillRect(jx,jt,jw,jb-jt); const hSa=hs*r.sa/100*clamp(f*3,0,1), hSi=hs*r.si/100*clamp(f*1.5-0.3,0,1), hCl=hs*r.cl/100*clamp(f*1.2-0.5,0,1);
    c.fillStyle='#e0c097'; c.fillRect(jx,jb-hSa,jw,hSa); c.fillStyle='#a1887f'; c.fillRect(jx,jb-hSa-hSi,jw,hSi); c.fillStyle='#6d4c41'; c.fillRect(jx,jb-hSa-hSi-hCl,jw,hCl);
    c.fillStyle=`rgba(121,85,72,${0.5*(1-f)})`; c.fillRect(jx,jt,jw,jb-jt-hSa-hSi-hCl); c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(jx,jt,jw,jb-jt); c.fillStyle='#90a4ae'; c.fillRect(jx-6,jt-20,jw+12,20);
    label(c,tx('c.jar'),jx+jw/2,jt-42,THEME.ink,12); const fS=hs*r.sa/100, fI=hs*r.si/100, fC=hs*r.cl/100; [[r.sa,'c.sand',jb-fS/2],[r.si,'c.silt',jb-fS-fI/2],[r.cl,'c.clay',jb-fS-fI-fC/2]].forEach(([v,k,y],i)=>{ if(v>0) label(c,tx(k)+' '+fmt(v,0)+' %',jx+jw+70,clamp(y,jt+10+i*0,jb-8)-(i-1)*0,THEME.ink,11); });
    // texture triangle: clay at the top, sand bottom-left, silt bottom-right
    const A=[620,150], B=[420,500], Cc=[820,500], P=(s,cl)=>{ const si=100-s-cl; return [(B[0]*s+Cc[0]*si+A[0]*cl)/100,(B[1]*s+Cc[1]*si+A[1]*cl)/100]; };
    c.fillStyle=THEME.panel; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.lineTo(...Cc); c.closePath(); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=1;
    for(let k=10;k<100;k+=10){ c.beginPath(); c.moveTo(...P(100-k,k)); c.lineTo(...P(0,k)); c.stroke(); c.beginPath(); c.moveTo(...P(k,0)); c.lineTo(...P(k,100-k)); c.stroke(); c.beginPath(); c.moveTo(...P(100-k,0)); c.lineTo(...P(0,100-k)); c.stroke(); }
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.lineTo(...Cc); c.closePath(); c.stroke();
    label(c,tx('c.clay')+' 100 %',A[0],A[1]-16,THEME.ink,11); label(c,tx('c.sand')+' 100 %',B[0]+10,B[1]+22,THEME.ink,11); label(c,tx('c.silt')+' 100 %',Cc[0]-10,Cc[1]+22,THEME.ink,11);
    const [px,py]=P(r.sa,r.cl), pul=fin?1:0.7+0.3*Math.sin(T*5); c.fillStyle=THEME.force; c.beginPath(); c.arc(px,py,7+3*pul,0,TAU); c.fill(); label(c,tx('k.'+r.cls),clamp(px,480,760),py-26,THEME.force,13);
    RO.push(tx('p.sa')+' '+fmt(r.sa,0)+' % · '+tx('v.si')+' '+fmt(r.si,0)+' % · '+tx('p.cl')+' '+fmt(r.cl,0)+' %',tx('v.cls')+': '+tx('k.'+r.cls));
  } else if(id==='water'){
    sky(c,W,H,'#78909c','#b0bec5'); const gy=250; c.fillStyle='#66bb6a'; c.fillRect(0,gy-8,W,10); c.fillStyle=soilCol; c.fillRect(0,gy,W,290);
    drops(c,0,W,0,gy-10,clamp(r.rain*1.2,0,110)|0,fin?0:T,260);
    // goal posts: a school sports field
    c.strokeStyle='#fff'; c.lineWidth=5; c.beginPath(); c.moveTo(80,gy-8); c.lineTo(80,gy-110); c.lineTo(200,gy-110); c.lineTo(200,gy-8); c.stroke(); label(c,tx('c.field'),140,gy-130,THEME.ink,12);
    const pud=clamp(r.run/40,0,1); if(pud>0){ c.fillStyle='rgba(66,165,245,0.75)'; c.beginPath(); c.ellipse(500,gy-4,60+220*pud*(fin?1:0.85+0.15*Math.sin(T*1.5)),6+6*pud,0,0,TAU); c.fill(); label(c,tx('c.puddle'),500,gy-40,THEME.ink,12); }
    // wetting front moving down at the infiltration rate
    const depth=clamp(r.soak*6,0,250)*(fin?1:clamp((T%5)/4,0,1)); c.fillStyle='rgba(41,121,255,0.35)'; c.fillRect(0,gy,W,depth); c.strokeStyle=THEME.vel; c.setLineDash([6,5]); c.lineWidth=2; c.beginPath(); c.moveTo(0,gy+depth); c.lineTo(W,gy+depth); c.stroke(); c.setLineDash([]);
    label(c,tx('c.front'),760,clamp(gy+depth+18,gy+20,520),THEME.vel,12);
    // bar chart: rain in, soaks in, runs off (mm/h)
    c.fillStyle=THEME.panel; rr(c,40,330,420,190,12); c.fill(); const sc=v=>clamp(v*2.2,0,220);
    [['c.rainin',r.rain,'#42a5f5'],['c.soak',r.soak,'#8d6e63'],['c.runoff',r.run,THEME.force]].forEach(([k,v,col],i)=>{ const y=360+i*52; c.fillStyle=col; c.fillRect(150,y,sc(v),26); c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='right'; c.fillText(tx(k),142,y+18,100); c.textAlign='left'; c.fillText(fmt(v)+' mm/h',156+sc(v),y+18); });
    RO.push(tx('v.cls')+': '+tx('k.'+r.cls),tx('v.inf')+': '+fmt(r.inf)+' mm/h',tx('v.run')+': '+fmt(r.run)+' mm/h');
  } else { // erosion
    sky(c,W,H,'#90a4ae','#cfd8dc'); drops(c,0,W,0,200,clamp(r.rain,0,90)|0,fin?0:T,240);
    // two sloping fields: bare (left) and with cover crop and contour strips (right)
    const slope=(x0,x1)=>{ c.fillStyle=soilCol; c.beginPath(); c.moveTo(x0,200); c.lineTo(x1,420); c.lineTo(x1,540); c.lineTo(x0,540); c.closePath(); c.fill(); };
    slope(20,450); slope(490,920); c.fillStyle='#43a047'; for(let k=0;k<8;k++){ const x=500+k*52, y=200+(x-490)*220/430; c.fillRect(x,y-10,40,10); }
    label(c,tx('c.bare'),230,170,THEME.ink,12); label(c,tx('c.cover'),700,170,THEME.good,12);
    // runoff carries soil grains downhill: many on the bare field, few under cover
    const nb=clamp(Math.round(r.run*r.erod*0.9),0,40), nc=clamp(Math.round(r.run*r.erod*0.12),0,8);
    [[20,450,nb],[490,920,nc]].forEach(([x0,x1,n])=>{ for(let i=0;i<n;i++){ const f=fin?(i/Math.max(n,1)):(((T*0.25)+i/n)%1), x=x0+20+f*(x1-x0-40), y=200+(x-x0)*220/(x1-x0)-4; c.fillStyle='#5d4037'; c.beginPath(); c.arc(x,y,3,0,TAU); c.fill(); } });
    const lossB=r.run*r.erod, lossC=lossB*0.12; c.fillStyle='rgba(121,85,72,0.8)'; c.beginPath(); c.ellipse(450,445,clamp(lossB*3,4,90),12,0,0,TAU); c.fill(); c.beginPath(); c.ellipse(920,445,clamp(lossC*3,3,40),8,0,0,TAU); c.fill();
    label(c,tx('c.lost'),300,480,THEME.force,12); label(c,tx('c.kept'),760,480,THEME.good,12);
    RO.push(tx('v.run')+': '+fmt(r.run)+' mm/h = '+fmt(r.vol)+' m³/ha',tx('v.cls')+': '+tx('k.'+r.cls),tx('c.silty'));
  }
  readout(c,RO,640,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{sa:fmt(r.sa,0),cl:fmt(r.cl,0),rain:fmt(r.rain)}),steps:[`silt = 100 − ${fmt(r.sa,0)} − ${fmt(r.cl,0)} = ${fmt(r.si,0)} %`,tx('s1b',{k:tx('k.'+r.cls),i:fmt(r.inf)}),
    r.run>0?`runoff = ${fmt(r.rain)} − ${fmt(r.inf)} = ${fmt(r.run)} mm/h  (${tx('s1d')})`:`${fmt(r.rain)} ≤ ${fmt(r.inf)} mm/h → runoff = 0  (${tx('s1e')})`,`${fmt(r.run)} mm × 10 = ${fmt(r.vol)} m³ / ha`],ans:tx('a1',{k:tx('k.'+r.cls),run:fmt(r.run),vol:fmt(r.vol)})};
  const q2s=pick([[40,20],[80,5],[20,50],[10,10],[30,30]]), si2=100-q2s[0]-q2s[1], k2=texture(q2s[0],si2,q2s[1]);
  const q2={q:tx('q2',{sa:q2s[0],cl:q2s[1]}),steps:[`silt = 100 − ${q2s[0]} − ${q2s[1]} = ${si2} %`,tx('s2b')],ans:tx('k.'+k2)};
  const y3=pick([100,400,1000]), d3=pick([5,15,25]); const q3={q:tx('q3',{y:y3,d:d3}),steps:[`${d3} cm × ${y3} ${tx('c.yr')}`,`= ${fmt(d3*y3)} ${tx('c.yr')}`],ans:fmt(d3*y3)+' '+tx('c.yr')};
  const R4=pick([20,30,50]), I4=pick([2,5,13]), h4=pick([1,2,3]); const q4={q:tx('q4',{R:R4,I:I4,h:h4}),steps:[`${R4} − ${I4} = ${R4-I4} mm/h`,`${R4-I4} × ${h4} = ${(R4-I4)*h4} mm`,`${(R4-I4)*h4} mm × 10 = ${(R4-I4)*h4*10} m³ / ha`],ans:tx('a4',{v:(R4-I4)*h4*10})};
  return [cur,q2,q3,q4];
},
// "40% sand", "clay 20%", "silt 50%" (the third is worked out); "30 mm/h" or "30 mm an hour" of rain
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase(), got={}, W3=/sand|silt|clay/g;
  const owner=n=>{ const tail=raw.slice(n.at).replace(/^-?[\d.]+/,''), aft=tail.slice(0,(tail.search(/\d/)+1||tail.length+1)-1).slice(0,25), bef=raw.slice(0,n.at).replace(/^[\s\S]*\d/,'').slice(-25);
    for(const seg of [aft,bef]){ const m=[...seg.matchAll(W3)]; if(m.length) return (seg===aft?m[0]:m[m.length-1])[0]; } return null; };
  nums.forEach(n=>{ if(n.kind==='used') return; const a=raw.slice(n.at).replace(/^-?[\d.]+/,'').trim();
    if(/^mm\s*(\/\s*h|per\s*h|an\s*h|a\s*h|of\s*rain|rain)/.test(a)||(/^mm/.test(a)&&/rain/.test(raw))){ setP('rain',n.v); n.kind='used'; return; }
    if(/^%/.test(a)||/^per\s*cent/.test(a)){ const o=owner(n); if(o){ got[o]=n.v; n.kind='used'; } } });
  if(got.sand!=null) setP('sa',got.sand); if(got.clay!=null) setP('cl',got.clay);
  if(got.silt!=null){ if(got.sand!=null&&got.clay==null) setP('cl',100-got.sand-got.silt); else if(got.clay!=null&&got.sand==null) setP('sa',100-got.clay-got.silt); } },
tests:[
  ["en","soil profile and soil horizons in the school garden: 40% sand and 20% clay","profile",{"sa":40,"cl":20}],
  ["en","jar test for soil texture: 65% sand, 25% silt","texture",{"sa":65,"cl":10}],
  ["en","infiltration and runoff on a clay soil sports field in 30 mm/h rain","water",{"rain":30}],
  ["en","soil erosion on a farm slope: silty soil with 20% sand and 15% clay, rain 50 mm per hour","erosion",{"sa":20,"cl":15,"rain":50}],
  ["en","now halve the downpour","erosion",{"rain":25}]
],
i18n:{
 en:{
  "name":"Soil Formation, Horizons & Texture",
  "fsub":"sand (2–0.05 mm), silt (0.05–0.002 mm) and clay (< 0.002 mm) add up to 100 %; their mix (texture) decides how fast water soaks in (infiltration, mm/h). Rain falling faster than that runs off",
  "idea":"Soil is weathered rock mixed with organic matter, water, air and living things. It forms very slowly as rock breaks down and plants, fungi and animals add organic matter, building layers called horizons. Its texture, the mix of sand, silt and clay, controls how water soaks in, how much it holds and how easily it washes away.",
  "p.sa":"sand","p.cl":"clay","p.rain":"rain intensity",
  "ex.profile":"🌱 Soil profile in the school garden","ex.texture":"🫙 Kitchen jar test & texture triangle","ex.water":"⚽ Rain on the sports field: soak or run off?","ex.erosion":"🚜 Farm slope: erosion & conservation",
  "v.si":"silt","v.cls":"texture class","v.inf":"infiltration rate (typical)","v.run":"runoff","v.vol":"runoff per hectare each hour",
  "k.sand":"sand","k.lsand":"loamy sand","k.sloam":"sandy loam","k.loam":"loam","k.siloam":"silt loam","k.silt":"silt","k.scloam":"sandy clay loam","k.cloam":"clay loam","k.sicloam":"silty clay loam","k.sclay":"sandy clay","k.siclay":"silty clay","k.clay":"clay",
  "h.O":"leaf litter, humus","h.A":"topsoil","h.E":"leached layer","h.B":"subsoil (clay, iron)","h.C":"broken rock","h.R":"bedrock",
  "t1":"This soil is {sa}% sand, {si}% silt and {cl}% clay: a {k}. It takes in about {i} mm of water an hour; rain at {rain} mm/h gives {run} mm/h of runoff, {vol} m³ per hectare each hour.",
  "t2.profile":"How soil forms: weathering breaks the bedrock (R) into pieces (C); plants, worms, fungi and bacteria add organic matter at the top (O and A); rain water carries clay and iron down from E into B. Climate, rock type, living things, slope and time decide what each soil looks like.",
  "t3.profile":"Ask: why is topsoil (A) darker than subsoil (B)? Why would a soil in a rainforest be very different from one in a desert, even on the same rock?",
  "t4.profile":"Soil forms slowly: it can take up to 1000 years to form 1 cm (FAO). A teaspoon of healthy soil can hold more microorganisms than there are people on Earth (USDA). See The Rock Cycle for weathering and Natural Resources for soil as a resource.",
  "t2.texture":"Particle size decides texture: sand grains are 2–0.05 mm and feel gritty, silt is 0.05–0.002 mm and feels smooth like flour, clay is under 0.002 mm and is sticky when wet. In the jar test, sand settles in a minute, silt in a few hours and clay can stay cloudy for days. The triangle turns the three percentages into a class name.",
  "t3.texture":"Ask: why do farmers often like loam best? What would you add to a heavy clay garden soil, or to a very sandy one?",
  "t4.texture":"Texture also sets how much water a soil holds: sand drains fast and dries out; clay holds a lot but much of it too tightly for plants; loams hold plenty of water that roots can use. The red soils of south India are often sandy loams; black cotton soils (regur) are rich in clay.",
  "t2.water":"Why fields flood: water soaks in only as fast as the pores allow. Big pores between sand grains let water in quickly; tiny pores in clay let it in slowly. When rain falls faster than the infiltration rate, the extra water ponds and runs off.",
  "t3.water":"Ask: the same storm falls on a sandy beach and on a clay football field. Where do puddles form, and why? How could you improve drainage on the field?",
  "t4.water":"Paved roofs, roads and compacted soil let almost no water in, so cities have more runoff and flash floods. Rain gardens, permeable paving and planting help water soak in and refill groundwater.",
  "t2.erosion":"How soil is lost: raindrops knock soil grains loose and runoff carries them downhill. Silt and fine sand wash away most easily; clay sticks together and big sand grains are heavy. Plants, roots and crop residue shield the soil and slow the water.",
  "t3.erosion":"Ask: if 1 cm of soil can take hundreds of years to form, what happens to a field that loses 1 cm in a few storms? Which farming methods could stop that?",
  "t4.erosion":"On bare, sloping fields soil can be lost 10 to 100 times faster than it forms. Contour ploughing, terraces, cover crops, mulch and planting trees on slopes keep soil in place, as in the hill terraces of India and the conservation farms of the US Midwest.",
  "q1":"On the board: a soil has {sa}% sand and {cl}% clay. Rain falls at {rain} mm/h. Find the silt %, the texture class, the runoff, and the runoff volume from 1 hectare in one hour.",
  "s1b":"texture triangle: {k}; typical infiltration ≈ {i} mm/h","s1d":"rain is faster than infiltration","s1e":"all the rain soaks in","a1":"{k}; runoff {run} mm/h = {vol} m³ per hectare per hour",
  "q2":"A soil sample has {sa}% sand and {cl}% clay. What is the silt %, and what is its texture class?","s2b":"find the point on the texture triangle",
  "q3":"In a place where 1 cm of soil forms every {y} years, how long does it take to form {d} cm of topsoil?",
  "q4":"Rain falls at {R} mm/h for {h} h on a field whose soil takes in {I} mm/h. How much water runs off 1 hectare (1 mm over 1 ha = 10 m³)?","a4":"{v} m³",
  "c.yr":"years","c.weather":"weathering of bedrock","c.rate":"≈ 1 cm of soil per 100–1000 years",
  "c.jar":"shake, then let it settle","c.sand":"sand","c.silt":"silt","c.clay":"clay",
  "c.field":"school sports field","c.puddle":"water ponds and runs off","c.front":"wetting front","c.rainin":"rain","c.soak":"soaks in","c.runoff":"runs off",
  "c.bare":"bare field","c.cover":"cover crop & contour strips","c.lost":"soil washed away","c.kept":"most soil stays","c.silty":"silt washes away most easily"
 }
},
kw:{
  en:{law:["soil","soil texture","soil horizon","horizons","texture triangle","loam","sand, silt","sand silt","infiltration","runoff","soil erosion","soil formation","jar test","soil profile","topsoil","subsoil"],
    ex:{profile:["soil profile","horizon","topsoil","subsoil","bedrock","humus","soil formation","school garden"],texture:["jar test","texture triangle","soil texture","sand, silt","sand silt","loam"],
      water:["infiltration","drainage","puddle","sports field","soak","waterlog"],erosion:["soil erosion","farm slope","terrac","contour","cover crop","soil conservation","soil loss"]},
    param:{rain:["rain","downpour"],sa:["sand"],cl:["clay"]},
    sl:["soil texture","soil horizon","texture triangle","jar test","infiltration","soil erosion","soil formation","soil profile","loam","sand, silt","sand silt","subsoil","clay soil","sandy soil","silty soil"]}
}
});
})(window.TB);
