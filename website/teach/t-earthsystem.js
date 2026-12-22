// Earth as a System (spheres, atmosphere layers, ozone layer, albedo and uneven heating, habitable zone) — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. Run teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='earthsystem', tx=TB.tr(ID);
// Models: planet with no air T₀ = 278.6 K × (1 − A)^¼ ÷ √d (d in AU, A = albedo); an Earth-like greenhouse blanket adds about 33 °C.
// Standard atmosphere (rounded): temperature by layer, pressure p ≈ 101.3 kPa × e^(−h ÷ 7.6 km). Noon sunlight on the ground ≈ 1000 W/m² × cos(latitude) at an equinox.
const TAU=Math.PI*2;
function airT(h){ return h<11?15-6.5*h:h<20?-56.5:h<32?-56.5+(h-20):h<47?-44.5+2.8*(h-32):h<51?-2.5:h<71?-2.5-2.8*(h-51):h<85?-58.5-2*(h-71):-86.5+0.57*(h-85); }
const layer=h=>h<12?'tro':h<50?'str':h<85?'mes':'the';
function sunAt(c,x,y,R){ c.fillStyle='rgba(255,200,60,0.35)'; c.beginPath(); c.arc(x,y,R*1.5,0,TAU); c.fill(); c.fillStyle='#ffd54f'; c.beginPath(); c.arc(x,y,R,0,TAU); c.fill(); }
TB.topic({
id:ID, subj:'bio', tab:'earth', ord:48.1, short:'T₀ = 279 K × ⁴√(1 − A) ÷ √d',
hint:[],
route:[{kw:'ey',s:13}],
formula:'T₀ = 278.6 K × ⁴√(1 − A) ÷ √d',
params:{ d:{l:'p.d',u:'AU',min:0.3,max:3,step:0.01}, A:{l:'p.A',u:'',min:0,max:0.9,step:0.01}, h:{l:'p.h',u:'km',min:0,max:100,step:1}, lat:{l:'p.lat',u:'°',min:0,max:80,step:1} },
examples:[
  {id:'spheres',set:{d:1,A:0.3,h:2,lat:20}},
  {id:'layers',set:{d:1,A:0.3,h:30,lat:20}},
  {id:'ozone',set:{d:1,A:0.3,h:25,lat:70}},
  {id:'albedo',set:{d:1,A:0.8,h:0,lat:60}},
  {id:'habitable',set:{d:1,A:0.3,h:0,lat:0}}
],
calc(p){ const d=clamp(+p.d||1,0.1,10), A=clamp(+p.A||0,0,0.99), h=clamp(+p.h||0,0,100), lat=clamp(+p.lat||0,0,90);
  const T0=278.6*Math.pow(1-A,0.25)/Math.sqrt(d)-273.15, Tg=T0+33, sun=1000*Math.cos(lat*RAD);
  return {d,A,h,lat,T0,Tg,liquid:Tg>0&&Tg<100,Th:airT(h),p:101.3*Math.exp(-h/7.6),ly:layer(h),oz:h>=15&&h<=35,sun,abs:sun*(1-A),refl:sun*A}; },
vals(p,r,ex){ return [[tx('p.d'),fmt(r.d,2)+' AU'],[tx('p.A'),fmt(r.A,2)+' ('+fmt(r.A*100)+' %)'],[tx('v.T0'),fmt(r.T0,1)+' °C'],[tx('v.Tg'),fmt(r.Tg,1)+' °C'],
  [tx('p.h'),fmt(r.h)+' km · '+tx('ly.'+r.ly)],[tx('v.Th'),fmt(r.Th,1)+' °C'],[tx('v.p'),fmt(r.p,r.p<1?3:1)+' kPa'],[tx('v.abs',{lat:fmt(r.lat)}),fmt(r.abs,0)+' W/m²']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const d=fmt(r.d,2), A=fmt(r.A,2), Ap=fmt(r.A*100), T0=fmt(r.T0,1), Tg=fmt(r.Tg,1), h=fmt(r.h), Th=fmt(r.Th,1), pr=fmt(r.p,r.p<1?3:1), L=tx('ly.'+r.ly), id=ex.id, out=[], S=(k,o)=>tx('sw.'+k,o);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const temp=S('temp',{d,Ap,T0,Tg});
  const water=S(r.liquid?'wLiquid':r.Tg>=100?'wBoil':'wFreeze');
  if(id==='spheres'){ out.push(S('s1'));
    out.push(S('s2'));
    out.push(S('s3')); out.push(temp+' '+water); }
  else if(id==='layers'||id==='ozone'){
    out.push(id==='layers'?S('l1',{h,Th,pr}):S('o1',{h,Th}));
    out.push(S(id==='layers'?'l2':'o2'));
    out.push(S('at',{h,L})+' '+S(r.h<0.5?'atGround':r.p<50?'atThin':'atLess'));
    out.push(id==='ozone'?S(r.oz?'oIn':'oOut'):S('l4')); }
  else if(id==='albedo'){ const s=fmt(r.sun,0);
    out.push(S('al1',{lat:fmt(r.lat),s,Ap}));
    out.push(S('al2'));
    out.push(S('al3',{s,A,abs:fmt(r.abs,0),refl:fmt(r.refl,0)}));
    out.push(S('al4')); }
  else { out.push(S('h1',{d}));
    out.push(S('h2'));
    out.push(temp); out.push(water); }
  out.push(S(id==='layers'||id==='ozone'?'tryH':id==='albedo'?'tryA':'tryD'));
  return out; },
talk(p,r,ex){ return [tx(ex.id==='layers'||ex.id==='ozone'?'t1a':ex.id==='albedo'?'t1b':'t1',{d:fmt(r.d,2),A:fmt(r.A,2),T0:fmt(r.T0,1),T:fmt(r.Tg,1),h:fmt(r.h),Th:fmt(r.Th,1),p:fmt(r.p,r.p<1?3:1),L:tx('ly.'+r.ly),lat:fmt(r.lat),s:fmt(r.sun,0),a:fmt(r.abs,0)}),
  tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0:t, RO=[];
  if(id==='layers'||id==='ozone'){
    sky(c,W,H,'#03051a','#5aa9e6'); const y=h=>500-h*4.6; // 0–100 km
    [[0,12,'tro','rgba(120,190,255,0.25)'],[12,50,'str','rgba(90,140,230,0.18)'],[50,85,'mes','rgba(60,80,180,0.15)'],[85,100,'the','rgba(40,30,120,0.18)']].forEach(([a,b,k,col])=>{ c.fillStyle=col; c.fillRect(0,y(b),620,y(a)-y(b)); });
    c.fillStyle='rgba(120,255,180,0.28)'; c.fillRect(220,y(35),400,y(15)-y(35)); label(c,tx('c.oz'),420,y(25),THEME.good,14);
    c.fillStyle='#4e7d3a'; c.fillRect(0,500,620,40); c.fillStyle='#6d4c41'; c.beginPath(); c.moveTo(430,500); c.lineTo(520,y(8.8)); c.lineTo(600,500); c.fill(); c.fillStyle='#eceff1'; c.beginPath(); c.moveTo(505,y(7)); c.lineTo(520,y(8.8)); c.lineTo(535,y(7)); c.fill();
    if(id==='layers'){ const bh=fin?r.h:Math.min(r.h,(T%8)/6*r.h), by=y(bh); c.strokeStyle=THEME.ink; c.lineWidth=1; c.beginPath(); c.moveTo(300,by+18); c.lineTo(300,by+40); c.stroke(); c.fillStyle='#ff7043'; c.beginPath(); c.arc(300,by,16,0,TAU); c.fill(); c.fillStyle='#ffe0b2'; c.fillRect(294,by+40,12,9);
      label(c,fmt(bh)+' km · '+fmt(airT(bh),1)+' °C',300,by-30,THEME.gold,14); for(let i=0;i<5;i++){ const cy=y(3+i%2*3)-((i*13)%10), cx=((i*130+T*20)%660)-20; c.fillStyle='rgba(255,255,255,0.85)'; c.beginPath(); c.arc(cx,cy,14,0,TAU); c.arc(cx+16,cy-6,16,0,TAU); c.arc(cx+32,cy,12,0,TAU); c.fill(); } }
    else { sunAt(c,560,40,24); for(let i=0;i<6;i++){ const x0=250+i*55, f=fin?1:((T*0.5+i/6)%1), yy=40+f*(500-40); const stop=i%3!==0, ye=stop?Math.min(yy,y(25)):yy;
        c.strokeStyle=stop?'#ce93d8':'#ff5252'; c.lineWidth=3; c.beginPath(); for(let k=0;k<12;k++){ const yk=40+(ye-40)*k/11; c.lineTo(x0+Math.sin(k*1.6)*6,yk); } c.stroke(); }
      label(c,tx('c.uv'),420,60,'#ce93d8',13); const cf=fin?0.5:(T*0.12)%1; c.fillStyle='#ffab91'; for(let i=0;i<4;i++){ const cy=480-((cf+i*0.25)%1)*300; c.beginPath(); c.arc(110+i*24,cy,6,0,TAU); c.fill(); } label(c,tx('c.cfc'),120,300,'#ffab91',13);
      if(r.lat>=60){ c.strokeStyle='#ff5252'; c.setLineDash([6,5]); c.lineWidth=2; c.strokeRect(230,y(35),180,y(15)-y(35)); c.setLineDash([]); label(c,tx('c.hole'),320,y(37)-12,'#ff5252',13); } }
    c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([5,5]); c.beginPath(); c.moveTo(0,y(r.h)); c.lineTo(620,y(r.h)); c.stroke(); c.setLineDash([]);
    [[0,12,'tro'],[12,50,'str'],[50,85,'mes'],[85,100,'the']].forEach(([a,b,k])=>label(c,tx('ly.'+k)+' '+a+'–'+b+' km',110,(y(a)+y(b))/2+(k==='tro'?12:0),THEME.ink,13));
    // temperature profile
    c.fillStyle=THEME.panel; rr(c,636,130,316,400,12); c.fill(); const gx=x=>660+(x+100)/130*270, gy=h=>510-h*3.6;
    c.strokeStyle=THEME.grid; c.lineWidth=1; [-80,-40,0].forEach(v=>{ c.beginPath(); c.moveTo(gx(v),150); c.lineTo(gx(v),510); c.stroke(); c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='center'; c.fillText(v+' °C',gx(v),524); });
    c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); for(let h=0;h<=100;h+=2) h?c.lineTo(gx(airT(h)),gy(h)):c.moveTo(gx(airT(h)),gy(h)); c.stroke();
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(gx(r.Th),gy(r.h),7,0,TAU); c.fill(); c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.fillText(tx('c.tprof'),794,150,300);
    RO.push(tx('p.h')+': '+fmt(r.h)+' km · '+tx('ly.'+r.ly),fmt(r.Th,1)+' °C · '+fmt(r.p,r.p<1?3:1)+' kPa');
  } else if(id==='albedo'){
    sky(c,W,H,'#7ec8f2','#d6efff'); sunAt(c,80,60,30);
    const S=[['c.snow',0.8,'#f5f7fa'],['c.sea',0.06,'#1565c0'],['c.forest',0.15,'#2e7d32'],['c.desert',0.35,'#e0c27a']];
    S.forEach(([k,a,col],i)=>{ const x0=20+i*150; c.fillStyle=col; c.fillRect(x0,400,140,60); label(c,tx(k)+' '+fmt(a),x0+70,480,THEME.ink,12);
      const f=fin?1:((T*0.6+i*0.2)%1.4)/1.0; const yy=clamp(f,0,1); arrow(c,x0+50,120,x0+50,120+280*Math.min(yy,1),'#ffb300',null,4); if(f>1){ arrow(c,x0+60,400,x0+90,400-260*a*(f-1)/0.4,'#ffffff',null,3+5*a); } });
    const ang=r.lat*RAD, bx=520, w=60/Math.max(Math.cos(ang),0.15); c.save(); c.translate(bx,300); c.fillStyle='rgba(255,213,79,0.35)'; c.beginPath(); c.moveTo(-30,-180); c.lineTo(30,-180); c.lineTo(w/2,100); c.lineTo(-w/2,100); c.fill(); c.restore();
    c.fillStyle='#455a64'; c.fillRect(bx-Math.min(w,200)/2,400,Math.min(w,200),10); label(c,tx('c.lat',{l:fmt(r.lat)}),bx,130,THEME.ink,13);
    c.fillStyle=THEME.panel; rr(c,636,160,316,200,12); c.fill(); c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='center';
    c.fillText(tx('c.sunin',{s:fmt(r.sun,0)}),794,200,300); c.fillStyle=THEME.good; c.fillText(tx('c.absb',{a:fmt(r.abs,0)}),794,240,300); c.fillStyle=THEME.vel; c.fillText(tx('c.refl',{r:fmt(r.refl,0)}),794,280,300);
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(tx('c.uneven'),794,330,300);
    RO.push(tx('p.A')+': '+fmt(r.A,2),tx('p.lat')+': '+fmt(r.lat)+'°');
  } else if(id==='habitable'){
    sky(c,W,H,'#03051a','#0b1238'); const X=d=>40+Math.log(d/0.2)/Math.log(15)*560, cy=280;
    const hz0=X(0.95), hz1=X(1.67); c.fillStyle='rgba(61,220,151,0.18)'; c.fillRect(hz0,120,hz1-hz0,320); label(c,tx('c.zone'),(hz0+hz1)/2,110,THEME.good,13);
    sunAt(c,X(0.2)-10,cy,34); [[0.72,'c.ve','#e8c48a'],[1,'c.ea','#3d8fd6'],[1.52,'c.ma','#d1603d']].forEach(([d,k,col])=>{ c.fillStyle=col; c.beginPath(); c.arc(X(d),cy+90,8,0,TAU); c.fill(); label(c,tx(k),X(d),cy+118,THEME.ink,12); });
    const px=X(clamp(r.d,0.2,3)), wob=fin?0:Math.sin(T*1.5)*3; c.fillStyle=r.liquid?'#3d8fd6':r.Tg>=100?'#ff7043':'#cfd8dc'; c.beginPath(); c.arc(px,cy+wob,22,0,TAU); c.fill();
    if(r.liquid){ c.fillStyle='#4caf50'; c.beginPath(); c.ellipse(px-6,cy-4+wob,8,10,0.4,0,TAU); c.fill(); }
    label(c,tx(r.liquid?'c.ok':r.Tg>=100?'c.hot':'c.cold'),px,cy-46,r.liquid?THEME.good:THEME.force,14);
    c.fillStyle=THEME.panel; rr(c,636,160,316,200,12); c.fill(); c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='center';
    c.fillText(tx('c.noair',{t:fmt(r.T0,1)}),794,200,300); c.fillText(tx('c.blank',{t:fmt(r.Tg,1)}),794,236,300); c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(tx('c.water'),794,280,300);
    RO.push(tx('p.d')+': '+fmt(r.d,2)+' AU',tx('p.A')+': '+fmt(r.A,2));
  } else { // spheres
    sky(c,W,H,'#8fd0ff','#e3f4ff'); sunAt(c,560,50,26);
    c.fillStyle='#1e88e5'; c.fillRect(0,360,280,180); c.fillStyle='#8d6e63'; c.beginPath(); c.moveTo(250,540); c.lineTo(250,360); c.lineTo(330,330); c.lineTo(440,210); c.lineTo(520,300); c.lineTo(620,320); c.lineTo(620,540); c.fill();
    c.fillStyle='#a1887f'; c.fillRect(250,470,370,70); c.fillStyle='#6d4c41'; for(let i=0;i<8;i++) c.fillRect(270+i*44,490+(i%2)*14,18,8);
    c.fillStyle='#e64a19'; c.beginPath(); c.moveTo(410,250); c.lineTo(440,210); c.lineTo(470,250); c.fill();
    for(let i=0;i<4;i++){ const f=fin?0.5:((T*0.3+i/4)%1); c.fillStyle='rgba(120,120,120,'+(0.6-f*0.5)+')'; c.beginPath(); c.arc(440+f*60,200-f*120,10+f*16,0,TAU); c.fill(); }
    [[330,320],[360,300],[540,295],[580,305]].forEach(([x,y])=>{ c.fillStyle='#5d4037'; c.fillRect(x-3,y-26,6,26); c.fillStyle='#2e7d32'; c.beginPath(); c.arc(x,y-32,14,0,TAU); c.fill(); });
    c.fillStyle='#fff'; c.beginPath(); c.arc(130,110,24,0,TAU); c.arc(160,100,30,0,TAU); c.arc(195,112,22,0,TAU); c.fill();
    for(let i=0;i<6;i++){ const f=fin?0.4:((T*0.8+i/6)%1); c.fillStyle='#64b5f6'; c.beginPath(); c.arc(140+i*12,140+f*220,3,0,TAU); c.fill(); }
    for(let i=0;i<4;i++){ const f=fin?0.6:((T*0.4+i/4)%1); c.fillStyle='rgba(179,229,252,0.8)'; c.beginPath(); c.arc(60+i*40,350-f*200,4,0,TAU); c.fill(); }
    label(c,tx('c.atmo'),300,40,THEME.ink,14); label(c,tx('c.hydro'),110,440,THEME.ink,14); label(c,tx('c.geo'),450,510,THEME.ink,14); label(c,tx('c.bio'),360,240,THEME.good,14);
    label(c,tx('c.i1'),180,200,THEME.vel,12); label(c,tx('c.i3'),520,170,'#ff7043',12); label(c,tx('c.i2'),560,250,THEME.good,12); label(c,tx('c.i4'),90,300,THEME.vel,12);
    c.fillStyle=THEME.panel; rr(c,636,160,316,170,12); c.fill(); c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center';
    c.fillText(tx('c.noair',{t:fmt(r.T0,1)}),794,200,300); c.fillText(tx('c.blank',{t:fmt(r.Tg,1)}),794,232,300); c.fillText(fmt(r.h)+' km: '+fmt(r.Th,1)+' °C · '+fmt(r.p,r.p<1?3:1)+' kPa',794,264,300);
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(tx('c.system'),794,300,300);
    RO.push(tx('p.d')+': '+fmt(r.d,2)+' AU · '+tx('p.A')+': '+fmt(r.A,2));
  }
  readout(c,RO,640,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{d:fmt(r.d,2),A:fmt(r.A,2),h:fmt(r.h)}),steps:[`T₀ = 278.6 × ⁴√(1 − ${fmt(r.A,2)}) ÷ √${fmt(r.d,2)} − 273 = ${fmt(r.T0,1)} °C`,tx('s1b',{t0:fmt(r.T0,1),t:fmt(r.Tg,1)}),
    `p = 101.3 × e^(−${fmt(r.h)} ÷ 7.6) = ${fmt(r.p,r.p<1?3:1)} kPa`],ans:tx('a1',{t0:fmt(r.T0,1),t:fmt(r.Tg,1),p:fmt(r.p,r.p<1?3:1)})};
  const S=pick([['c.snow',0.8],['c.sea',0.06],['c.forest',0.15],['c.desert',0.35]]), I=pick([600,800,1000]);
  const q2={q:tx('q2',{s:tx(S[0]),A:fmt(S[1]),I}),steps:[tx('s2a',{I,A:fmt(S[1]),r:fmt(I*S[1])}),tx('s2b',{I,r:fmt(I*S[1]),a:fmt(I*(1-S[1]))})],ans:fmt(I*(1-S[1]))+' W/m²'};
  const h3=pick([5.5,11,16.5,22]), f3=Math.pow(0.5,h3/5.5);
  const q3={q:tx('q3',{h:h3}),steps:[tx('s3a',{h:h3,n:fmt(h3/5.5)}),`(½)^${fmt(h3/5.5)} = ${fmt(f3,3)}`],ans:tx('a3',{f:fmt(f3*100,1)})};
  const T4=pick([20,25,30,35]), h4=pick([2,3,5,8,10]);
  const q4={q:tx('q4',{T:T4,h:h4}),steps:[tx('s4a',{h:h4,d:fmt(6.5*h4,1)}),`${T4} − ${fmt(6.5*h4,1)} = ${fmt(T4-6.5*h4,1)} °C`],ans:fmt(T4-6.5*h4,1)+' °C'};
  return [cur,q2,q3,q4];
},
// "1.5 AU" → d; "albedo 0.8" / "reflects 80 %" → A; "30 km" → height; "60°" → latitude
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase();
  nums.forEach(n=>{ if(n.kind==='used') return; const m=raw.slice(n.at).match(/^-?\d+(?:\.\d+)?/), a=raw.slice(n.at+(m?m[0].length:0)).trim(), b=raw.slice(Math.max(0,n.at-20),n.at);
    if(n.kind==='angle'){ setP('lat',Math.abs(n.v)); n.kind='used'; return; }
    if(/^(au|ua)\b/.test(a)){ setP('d',n.v); n.kind='used'; return; }
    if(/^(km|किमी|కి\.మీ|கி\.மீ|ಕಿ\.ಮೀ)/.test(a)||(n.kind==='length'&&n.f>=1000)){ setP('h',n.v); n.kind='used'; return; }
    if(a[0]==='%'){ setP('A',n.v/100); n.kind='used'; return; }
    if(!n.kind&&n.v>=0&&n.v<1){ setP('A',n.v); n.kind='used'; } }); },
tests:[
  ["en","earth's four spheres: geosphere, hydrosphere, atmosphere and biosphere interact","spheres",{}],
  ["en","layers of the atmosphere: a weather balloon rises to 30 km","layers",{"h":30}],
  ["en","ozone layer shield against uv at 25 km, polar 70°","ozone",{"h":25,"lat":70}],
  ["en","albedo of snow 0.8 and uneven heating at latitude 60°","albedo",{"A":0.8,"lat":60}],
  ["en","habitable zone: a planet at 1.5 au with albedo 0.3, can it have liquid water?","habitable",{"d":1.5,"A":0.3}],
  ["es","capas de la atmósfera: un globo sonda sube a 40 km","layers",{"h":40}],
  ["hi","पृथ्वी के मंडल: स्थलमंडल, जलमंडल, वायुमंडल और जैवमंडल","spheres",{}],
  ["te","ఓజోన్ పొర, అతినీలలోహిత కిరణాలు, 25 కి.మీ ఎత్తు","ozone",{"h":25}],
  ["ta","வாழத்தகு மண்டலம்: 1.2 au தொலைவில் ஒரு கோள்","habitable",{"d":1.2}],
  ["kn","ಆಲ್ಬೆಡೊ: ಹಿಮ 0.8, ಅಸಮ ಕಾಯುವಿಕೆ","albedo",{"A":0.8}]
],
i18n:{
 en:{
  "name":"Earth as a System: Spheres, Atmosphere, Ozone & the Habitable Zone",
  "fsub":"T₀ = average temperature of a planet with no air, A = albedo (share of sunlight reflected), d = distance from the Sun in AU (Earth = 1); Earth's greenhouse blanket adds about 33 °C",
  "idea":"Earth works as one system of four spheres: rock (geosphere), water (hydrosphere), air (atmosphere) and life (biosphere). Energy from the Sun and matter such as water and carbon flow between them. The right distance from the Sun, an atmosphere with a greenhouse blanket and an ozone shield keep water liquid and make life possible.",
  "p.d":"distance from the Sun","p.A":"albedo A (share reflected)","p.h":"height above the ground","p.lat":"latitude",
  "ex.spheres":"🌍 Four spheres working together","ex.layers":"🎈 Layers of the atmosphere","ex.ozone":"🛡️ Ozone layer & the ozone hole","ex.albedo":"❄️ Albedo & uneven heating","ex.habitable":"🪐 The habitable (Goldilocks) zone",
  "v.T0":"average with no air T₀","v.Tg":"with an Earth-like blanket","v.Th":"air temperature at that height","v.p":"air pressure there","v.abs":"sunlight absorbed at {lat}°",
  "ly.tro":"troposphere","ly.str":"stratosphere","ly.mes":"mesosphere","ly.the":"thermosphere",
  "t1":"At {d} AU with albedo {A}, a planet with no air would average {T0} °C; an Earth-like greenhouse blanket raises it to about {T} °C. At {h} km the air is {Th} °C at {p} kPa ({L}).",
  "t1a":"At {h} km you are in the {L}: the air is {Th} °C and the pressure is {p} kPa (101.3 kPa at sea level).",
  "t1b":"At latitude {lat}° the noon Sun gives about {s} W/m²; a surface with albedo {A} absorbs {a} W/m² and reflects the rest.",
  "t2.spheres":"Why a system: the spheres keep exchanging energy and matter. Rain (hydrosphere) wears down rock (geosphere) into soil; plants (biosphere) take CO₂ from the air and give out O₂; volcanoes add gases to the atmosphere; evaporation lifts water into the air.",
  "t3.spheres":"Ask: pick one event, such as a forest fire or a flood. Which spheres does it change, and how?",
  "t4.spheres":"Soil is where all four spheres meet: weathered rock, water, air in the pores and living things.",
  "t2.layers":"Why layers: temperature changes with height. In the troposphere air cools about 6.5 °C per km, and all weather happens there. The stratosphere warms because its ozone absorbs ultraviolet light; aircraft cruise near its base.",
  "t3.layers":"Ask: why do mountain tops stay cold even though they are closer to the Sun? (The air is heated from the ground up and thins and cools as it rises.)",
  "t4.layers":"Half of all the air lies below about 5.5 km. Meteors burn up in the mesosphere; auroras glow and the International Space Station orbits in the thermosphere.",
  "t2.ozone":"Ozone (O₃) in the stratosphere absorbs most of the Sun's harmful ultraviolet (UV) light, which can cause sunburn, skin cancer and eye damage and harms crops and plankton.",
  "t3.ozone":"Ask: chlorofluorocarbons (CFCs) from old refrigerators and sprays drifted up and released chlorine that destroys ozone. Why did the damage show up most over Antarctica in spring?",
  "t4.ozone":"The Montreal Protocol (1987), signed by every country, phased out CFCs. The ozone layer is slowly healing and is expected to recover around the middle of this century: a global environmental success.",
  "t2.albedo":"Why uneven heating: near the equator sunlight strikes almost straight down, so the same beam falls on a small area; near the poles it is spread out over a larger area. Bright surfaces (snow, clouds) reflect much more than dark ones (ocean, forest).",
  "t3.albedo":"Ask: if bright sea ice melts and dark ocean is exposed, does Earth absorb more or less sunlight? What happens next?",
  "t4.albedo":"Earth reflects about 30 % of sunlight overall (albedo 0.3). Uneven heating between the equator and the poles drives the winds and ocean currents.",
  "t2.habitable":"Why distance matters: closer to the Sun a planet gets more energy and heats up; farther away it freezes. The habitable zone is the band where liquid water can exist on the surface.",
  "t3.habitable":"Ask: Venus is in a similar size class to Earth but averages about 465 °C. What else besides distance decides whether a planet is habitable? (Its atmosphere and greenhouse blanket.)",
  "t4.habitable":"Earth is special: liquid water, a protective atmosphere and ozone layer, a magnetic field and a stable climate. Astronomers now search for planets around other stars in their own habitable zones.",
  "q1":"On the board: a planet {d} AU from the Sun with albedo {A}. Find its average temperature with no air, with an Earth-like blanket (+33 °C), and the air pressure at {h} km on Earth.",
  "s1b":"With the blanket: {t0} + 33 = {t} °C","a1":"T₀ = {t0} °C, about {t} °C with the blanket, {p} kPa",
  "q2":"Sunlight of {I} W/m² falls on {s} with albedo {A}. How much is absorbed?",
  "s2a":"Reflected = {I} × {A} = {r} W/m²","s2b":"Absorbed = {I} − {r} = {a} W/m²",
  "q3":"Air pressure halves about every 5.5 km of height. What share of the sea-level pressure is left at {h} km?",
  "s3a":"{h} km ÷ 5.5 km = {n} halvings","a3":"about {f} % of sea-level pressure",
  "q4":"In the troposphere air cools about 6.5 °C per km. It is {T} °C on the ground. What is the temperature {h} km up?",
  "s4a":"Drop = 6.5 × {h} = {d} °C",
  "c.oz":"ozone layer 15–35 km","c.uv":"UV from the Sun","c.cfc":"CFCs drift up","c.hole":"ozone hole (polar spring)","c.tprof":"temperature vs height",
  "c.snow":"snow","c.sea":"ocean","c.forest":"forest","c.desert":"desert","c.lat":"latitude {l}°: beam spreads","c.sunin":"sunlight in: {s} W/m²","c.absb":"absorbed: {a} W/m²","c.refl":"reflected: {r} W/m²",
  "c.uneven":"low Sun = energy spread thin","c.zone":"habitable zone","c.ve":"Venus","c.ea":"Earth","c.ma":"Mars","c.ok":"liquid water possible","c.hot":"too hot","c.cold":"too cold",
  "c.noair":"no air: {t} °C","c.blank":"with blanket: {t} °C","c.water":"water is liquid between 0 and 100 °C",
  "c.atmo":"atmosphere (air)","c.hydro":"hydrosphere (water)","c.geo":"geosphere (rock, soil)","c.bio":"biosphere (life)","c.i1":"rain wears rock","c.i2":"plants give O₂","c.i3":"volcano gases","c.i4":"evaporation",
  "c.system":"energy from the Sun drives the cycles",
  "sw.temp":"With no air, a planet {d} AU from the Sun that reflects {Ap} % of sunlight would average {T0} °C. A heat blanket of air like Earth's adds about 33: {T0} + 33 = <b>{Tg} °C</b>.",
  "sw.wLiquid":"That is between 0 and 100 °C, so water stays <b>liquid</b>: life is possible.",
  "sw.wBoil":"That is 100 °C or more: water would <b>boil away</b>.",
  "sw.wFreeze":"That is below 0 °C: water would <b>freeze</b>.",
  "sw.s1":"Look at Earth as one big machine with four parts: rock, water, air and life.",
  "sw.s2":"They are called <b>spheres</b>: geosphere (rock), hydrosphere (water), atmosphere (air) and biosphere (life). Energy from the Sun and water and carbon keep moving between them.",
  "sw.s3":"Example: rain (water) wears rock into soil; plants (life) take carbon dioxide from the air and give out oxygen.",
  "sw.l1":"A weather balloon rises {h} km (kilometres) above the ground. There the air is {Th} °C, and the air pressure is {pr} kPa (101.3 kPa at sea level).",
  "sw.o1":"High above the poles, at {h} km up, the air is {Th} °C. Here we look at the <b>ozone</b> layer, a gas that shields us.",
  "sw.l2":"The air has <b>layers</b>. In the lowest one, where all weather happens, air cools as you go up. Higher layers can warm again.",
  "sw.o2":"Ozone sits about 15 to 35 km up. It soaks up most of the Sun's <b>ultraviolet</b> (UV) light, which causes sunburn and eye damage.",
  "sw.at":"At {h} km you are in the <b>{L}</b>.",
  "sw.atGround":"This is ground level, where the air is thickest.",
  "sw.atThin":"The air is so thin that you could not breathe there.",
  "sw.atLess":"The air is thinner than at the ground.",
  "sw.oIn":"So you are inside the <b>ozone layer</b>. Old sprays and fridge gases (CFCs) thinned it; a world agreement banned them, and it is now slowly healing.",
  "sw.oOut":"You are outside the ozone layer (15 to 35 km). CFC gases from old sprays thinned it; now banned, the layer is slowly healing.",
  "sw.l4":"Half of all the air lies below about 5.5 km. That is why mountain tops are cold and the air there is thin.",
  "sw.al1":"At latitude {lat}° (how far from the equator), the noon Sun gives about {s} W/m² (watts of power on each square metre). The ground reflects {Ap} % of it.",
  "sw.al2":"<b>Albedo</b> is the share of sunlight a surface bounces back. Snow and clouds reflect a lot; ocean and forest absorb most. Near the poles, sunlight is also spread thin.",
  "sw.al3":"Absorbed = {s} × (1 − {A}) ≈ <b>{abs} W/m²</b>; the other {refl} W/m² is reflected.",
  "sw.al4":"So the equator heats up more than the poles. That uneven heating drives winds and ocean currents.",
  "sw.h1":"A planet circles a star at {d} AU (AU: Earth's distance from the Sun). Is it in the <b>Goldilocks zone</b>: not too hot, not too cold?",
  "sw.h2":"Too close to the star, water boils away. Too far, it freezes. In between, water stays liquid, and life as we know it needs <b>liquid water</b>.",
  "sw.tryH":"Try it: move the height slider and watch the layer name and temperature change.",
  "sw.tryA":"Try it: raise the albedo slider and watch the absorbed sunlight fall.",
  "sw.tryD":"Try it: move the distance slider and watch the label above the planet change."
 },
 es:{
  "name":"La Tierra como sistema: esferas, atmósfera, ozono y zona habitable",
  "fsub":"T₀ = temperatura media de un planeta sin aire, A = albedo (parte de la luz reflejada), d = distancia al Sol en UA (Tierra = 1); el manto de efecto invernadero de la Tierra añade unos 33 °C",
  "idea":"La Tierra funciona como un sistema de cuatro esferas: roca (geosfera), agua (hidrosfera), aire (atmósfera) y vida (biosfera). La energía del Sol y materia como el agua y el carbono circulan entre ellas. La distancia justa al Sol, una atmósfera con efecto invernadero y un escudo de ozono mantienen el agua líquida y hacen posible la vida.",
  "p.d":"distancia al Sol","p.A":"albedo A (parte reflejada)","p.h":"altura sobre el suelo","p.lat":"latitud",
  "ex.spheres":"🌍 Cuatro esferas que trabajan juntas","ex.layers":"🎈 Capas de la atmósfera","ex.ozone":"🛡️ Capa de ozono y agujero de ozono","ex.albedo":"❄️ Albedo y calentamiento desigual","ex.habitable":"🪐 La zona habitable (Ricitos de Oro)",
  "v.T0":"media sin aire T₀","v.Tg":"con un manto como el de la Tierra","v.Th":"temperatura del aire a esa altura","v.p":"presión del aire allí","v.abs":"luz absorbida a {lat}°",
  "ly.tro":"troposfera","ly.str":"estratosfera","ly.mes":"mesosfera","ly.the":"termosfera",
  "t1":"A {d} UA y con albedo {A}, un planeta sin aire tendría de media {T0} °C; un manto de efecto invernadero como el de la Tierra lo sube a unos {T} °C. A {h} km el aire está a {Th} °C y {p} kPa ({L}).",
  "t1a":"A {h} km estás en la {L}: el aire está a {Th} °C y la presión es {p} kPa (101,3 kPa al nivel del mar).",
  "t1b":"En la latitud {lat}° el Sol de mediodía da unos {s} W/m²; una superficie de albedo {A} absorbe {a} W/m² y refleja el resto.",
  "t2.spheres":"Por qué un sistema: las esferas intercambian energía y materia sin parar. La lluvia (hidrosfera) desgasta la roca (geosfera) y forma suelo; las plantas (biosfera) toman CO₂ del aire y dan O₂; los volcanes añaden gases a la atmósfera; la evaporación sube agua al aire.",
  "t3.spheres":"Pregunta: elige un suceso, como un incendio forestal o una inundación. ¿Qué esferas cambia y cómo?",
  "t4.spheres":"El suelo es donde se juntan las cuatro esferas: roca meteorizada, agua, aire en los poros y seres vivos.",
  "t2.layers":"Por qué hay capas: la temperatura cambia con la altura. En la troposfera el aire se enfría unos 6,5 °C por km y ahí ocurre todo el tiempo atmosférico. La estratosfera se calienta porque su ozono absorbe la luz ultravioleta; los aviones vuelan cerca de su base.",
  "t3.layers":"Pregunta: ¿por qué las cumbres de las montañas son frías si están más cerca del Sol? (El aire se calienta desde el suelo y se enrarece y enfría al subir.)",
  "t4.layers":"La mitad de todo el aire está por debajo de unos 5,5 km. Los meteoros arden en la mesosfera; las auroras brillan y la Estación Espacial Internacional orbita en la termosfera.",
  "t2.ozone":"El ozono (O₃) de la estratosfera absorbe casi toda la luz ultravioleta (UV) dañina del Sol, que causa quemaduras, cáncer de piel y daños en los ojos y perjudica cultivos y plancton.",
  "t3.ozone":"Pregunta: los clorofluorocarbonos (CFC) de neveras y aerosoles antiguos subieron y liberaron cloro que destruye el ozono. ¿Por qué el daño se vio sobre todo sobre la Antártida en primavera?",
  "t4.ozone":"El Protocolo de Montreal (1987), firmado por todos los países, eliminó los CFC. La capa de ozono se recupera poco a poco y se espera que sane hacia mediados de este siglo: un éxito ambiental mundial.",
  "t2.albedo":"Por qué el calentamiento es desigual: cerca del ecuador la luz cae casi vertical, así que el mismo haz cubre poca superficie; cerca de los polos se reparte sobre más superficie. Las superficies claras (nieve, nubes) reflejan mucho más que las oscuras (océano, bosque).",
  "t3.albedo":"Pregunta: si el hielo marino claro se derrite y deja ver el océano oscuro, ¿la Tierra absorbe más o menos luz? ¿Qué pasa después?",
  "t4.albedo":"La Tierra refleja en total un 30 % de la luz solar (albedo 0,3). El calentamiento desigual entre el ecuador y los polos mueve los vientos y las corrientes oceánicas.",
  "t2.habitable":"Por qué importa la distancia: cerca del Sol un planeta recibe más energía y se calienta; lejos, se congela. La zona habitable es la franja donde puede haber agua líquida en la superficie.",
  "t3.habitable":"Pregunta: Venus es de tamaño parecido a la Tierra pero tiene de media unos 465 °C. Además de la distancia, ¿qué decide si un planeta es habitable? (Su atmósfera y su efecto invernadero.)",
  "t4.habitable":"La Tierra es especial: agua líquida, una atmósfera protectora con capa de ozono, un campo magnético y un clima estable. Los astrónomos buscan planetas en las zonas habitables de otras estrellas.",
  "q1":"En la pizarra: un planeta a {d} UA del Sol con albedo {A}. Halla su temperatura media sin aire, con un manto como el de la Tierra (+33 °C) y la presión del aire a {h} km en la Tierra.",
  "s1b":"Con el manto: {t0} + 33 = {t} °C","a1":"T₀ = {t0} °C, unos {t} °C con el manto, {p} kPa",
  "q2":"Una luz solar de {I} W/m² cae sobre {s} con albedo {A}. ¿Cuánta se absorbe?",
  "s2a":"Reflejada = {I} × {A} = {r} W/m²","s2b":"Absorbida = {I} − {r} = {a} W/m²",
  "q3":"La presión del aire se reduce a la mitad cada 5,5 km de altura más o menos. ¿Qué parte de la presión al nivel del mar queda a {h} km?",
  "s3a":"{h} km ÷ 5,5 km = {n} mitades","a3":"cerca del {f} % de la presión al nivel del mar",
  "q4":"En la troposfera el aire se enfría unos 6,5 °C por km. En el suelo hay {T} °C. ¿Qué temperatura hay {h} km más arriba?",
  "s4a":"Descenso = 6,5 × {h} = {d} °C",
  "c.oz":"capa de ozono 15–35 km","c.uv":"UV del Sol","c.cfc":"los CFC suben","c.hole":"agujero de ozono (primavera polar)","c.tprof":"temperatura según la altura",
  "c.snow":"nieve","c.sea":"océano","c.forest":"bosque","c.desert":"desierto","c.lat":"latitud {l}°: el haz se reparte","c.sunin":"luz que llega: {s} W/m²","c.absb":"absorbida: {a} W/m²","c.refl":"reflejada: {r} W/m²",
  "c.uneven":"Sol bajo = energía más repartida","c.zone":"zona habitable","c.ve":"Venus","c.ea":"Tierra","c.ma":"Marte","c.ok":"puede haber agua líquida","c.hot":"demasiado caliente","c.cold":"demasiado frío",
  "c.noair":"sin aire: {t} °C","c.blank":"con manto: {t} °C","c.water":"el agua es líquida entre 0 y 100 °C",
  "c.atmo":"atmósfera (aire)","c.hydro":"hidrosfera (agua)","c.geo":"geosfera (roca, suelo)","c.bio":"biosfera (vida)","c.i1":"la lluvia desgasta la roca","c.i2":"las plantas dan O₂","c.i3":"gases del volcán","c.i4":"evaporación",
  "c.system":"la energía del Sol mueve los ciclos",
  "sw.temp":"Sin aire, un planeta a {d} UA del Sol que refleja el {Ap} % de la luz solar tendría de media {T0} °C. Una capa de aire que abriga como la de la Tierra suma unos 33: {T0} + 33 = <b>{Tg} °C</b>.",
  "sw.wLiquid":"Eso está entre 0 y 100 °C, así que el agua sigue <b>líquida</b>: la vida es posible.",
  "sw.wBoil":"Eso es 100 °C o más: el agua <b>se evaporaría</b> toda.",
  "sw.wFreeze":"Eso está por debajo de 0 °C: el agua se <b>congelaría</b>.",
  "sw.s1":"Mira la Tierra como una gran máquina con cuatro partes: roca, agua, aire y vida.",
  "sw.s2":"Se llaman <b>esferas</b>: geosfera (roca), hidrosfera (agua), atmósfera (aire) y biosfera (vida). La energía del Sol, el agua y el carbono se mueven sin parar entre ellas.",
  "sw.s3":"Ejemplo: la lluvia (agua) desgasta la roca y forma suelo; las plantas (vida) toman dióxido de carbono del aire y sueltan oxígeno.",
  "sw.l1":"Un globo meteorológico sube {h} km (kilómetros) sobre el suelo. Allí el aire está a {Th} °C y la presión del aire es {pr} kPa (101.3 kPa al nivel del mar).",
  "sw.o1":"Muy por encima de los polos, a {h} km de altura, el aire está a {Th} °C. Aquí miramos la capa de <b>ozono</b>, un gas que nos protege.",
  "sw.l2":"El aire tiene <b>capas</b>. En la más baja, donde ocurre todo el tiempo atmosférico, el aire se enfría al subir. Las capas más altas pueden volver a calentarse.",
  "sw.o2":"El ozono está a unos 15 a 35 km de altura. Absorbe la mayor parte de la luz <b>ultravioleta</b> (UV) del Sol, que causa quemaduras y daños en los ojos.",
  "sw.at":"A {h} km estás en la <b>{L}</b>.",
  "sw.atGround":"Esto es el nivel del suelo, donde el aire es más denso.",
  "sw.atThin":"El aire es tan fino que allí no podrías respirar.",
  "sw.atLess":"El aire es más fino que en el suelo.",
  "sw.oIn":"Así que estás dentro de la <b>capa de ozono</b>. Los aerosoles y gases de neveras antiguos (CFC) la adelgazaron; un acuerdo mundial los prohibió y ahora se está recuperando poco a poco.",
  "sw.oOut":"Estás fuera de la capa de ozono (15 a 35 km). Los gases CFC de los aerosoles antiguos la adelgazaron; ya prohibidos, la capa se está recuperando poco a poco.",
  "sw.l4":"La mitad de todo el aire está por debajo de unos 5.5 km. Por eso las cimas de las montañas son frías y allí el aire es fino.",
  "sw.al1":"A una latitud de {lat}° (lo lejos que está del ecuador), el Sol de mediodía da unos {s} W/m² (vatios de potencia en cada metro cuadrado). El suelo refleja el {Ap} %.",
  "sw.al2":"El <b>albedo</b> es la parte de la luz solar que una superficie devuelve. La nieve y las nubes reflejan mucho; el océano y el bosque absorben casi toda. Cerca de los polos, además, la luz llega más repartida.",
  "sw.al3":"Absorbido = {s} × (1 − {A}) ≈ <b>{abs} W/m²</b>; los otros {refl} W/m² se reflejan.",
  "sw.al4":"Así el ecuador se calienta más que los polos. Ese calentamiento desigual mueve los vientos y las corrientes del océano.",
  "sw.h1":"Un planeta gira alrededor de una estrella a {d} UA (UA: la distancia de la Tierra al Sol). ¿Está en la <b>zona Ricitos de Oro</b>: ni demasiado calor ni demasiado frío?",
  "sw.h2":"Muy cerca de la estrella, el agua se evapora. Muy lejos, se congela. En medio, el agua sigue líquida, y la vida tal como la conocemos necesita <b>agua líquida</b>.",
  "sw.tryH":"Pruébalo: mueve el control de la altura y mira cómo cambian el nombre de la capa y la temperatura.",
  "sw.tryA":"Pruébalo: sube el control del albedo y mira cómo baja la luz solar absorbida.",
  "sw.tryD":"Pruébalo: mueve el control de la distancia y mira cómo cambia la etiqueta sobre el planeta."
 },
 hi:{
  "name":"पृथ्वी एक तंत्र: मंडल, वायुमंडल, ओज़ोन और रहने योग्य क्षेत्र",
  "fsub":"T₀ = बिना वायु वाले ग्रह का औसत तापमान, A = ऐल्बिडो (परावर्तित धूप का भाग), d = सूर्य से दूरी खगोलीय इकाई में (पृथ्वी = 1); पृथ्वी का हरितगृह आवरण लगभग 33 °C जोड़ता है",
  "idea":"पृथ्वी चार मंडलों का एक तंत्र है: चट्टान (स्थलमंडल), जल (जलमंडल), वायु (वायुमंडल) और जीवन (जैवमंडल)। सूर्य की ऊर्जा और जल व कार्बन जैसे पदार्थ इनके बीच बहते रहते हैं। सूर्य से सही दूरी, हरितगृह आवरण वाला वायुमंडल और ओज़ोन कवच पानी को द्रव रखते हैं और जीवन को संभव बनाते हैं।",
  "p.d":"सूर्य से दूरी","p.A":"ऐल्बिडो A (परावर्तित भाग)","p.h":"ज़मीन से ऊँचाई","p.lat":"अक्षांश",
  "ex.spheres":"🌍 साथ काम करते चार मंडल","ex.layers":"🎈 वायुमंडल की परतें","ex.ozone":"🛡️ ओज़ोन परत और ओज़ोन छिद्र","ex.albedo":"❄️ ऐल्बिडो और असमान तापन","ex.habitable":"🪐 रहने योग्य क्षेत्र",
  "v.T0":"बिना वायु औसत T₀","v.Tg":"पृथ्वी जैसे आवरण के साथ","v.Th":"उस ऊँचाई पर वायु का ताप","v.p":"वहाँ वायुदाब","v.abs":"{lat}° पर अवशोषित धूप",
  "ly.tro":"क्षोभमंडल","ly.str":"समतापमंडल","ly.mes":"मध्यमंडल","ly.the":"तापमंडल",
  "t1":"{d} खगोलीय इकाई पर, ऐल्बिडो {A} वाले बिना वायु के ग्रह का औसत ताप {T0} °C होगा; पृथ्वी जैसा हरितगृह आवरण इसे लगभग {T} °C कर देता है। {h} km पर वायु {Th} °C और {p} kPa है ({L})।",
  "t1a":"{h} km पर आप {L} में हैं: वायु {Th} °C है और दाब {p} kPa है (समुद्र तल पर 101.3 kPa)।",
  "t1b":"अक्षांश {lat}° पर दोपहर का सूर्य लगभग {s} W/m² देता है; ऐल्बिडो {A} वाली सतह {a} W/m² सोखती है और बाकी परावर्तित करती है।",
  "t2.spheres":"तंत्र क्यों: मंडल लगातार ऊर्जा और पदार्थ का आदान-प्रदान करते हैं। वर्षा (जलमंडल) चट्टान (स्थलमंडल) को घिसकर मिट्टी बनाती है; पौधे (जैवमंडल) वायु से CO₂ लेकर O₂ देते हैं; ज्वालामुखी वायुमंडल में गैसें जोड़ते हैं; वाष्पीकरण पानी को हवा में उठाता है।",
  "t3.spheres":"पूछिए: कोई एक घटना चुनिए, जैसे जंगल की आग या बाढ़। वह किन मंडलों को बदलती है, और कैसे?",
  "t4.spheres":"मिट्टी वह जगह है जहाँ चारों मंडल मिलते हैं: अपक्षयित चट्टान, पानी, छिद्रों में हवा और जीव।",
  "t2.layers":"परतें क्यों: ऊँचाई के साथ ताप बदलता है। क्षोभमंडल में वायु प्रति km लगभग 6.5 °C ठंडी होती है, और सारा मौसम वहीं होता है। समतापमंडल गर्म होता है क्योंकि उसकी ओज़ोन पराबैंगनी प्रकाश सोखती है; विमान उसके निचले भाग के पास उड़ते हैं।",
  "t3.layers":"पूछिए: पहाड़ों की चोटियाँ सूर्य के अधिक पास होकर भी ठंडी क्यों रहती हैं? (वायु ज़मीन से गर्म होती है और ऊपर उठकर विरल और ठंडी हो जाती है।)",
  "t4.layers":"सारी वायु का आधा भाग लगभग 5.5 km से नीचे है। उल्काएँ मध्यमंडल में जलती हैं; ध्रुवीय ज्योति चमकती है और अंतरराष्ट्रीय अंतरिक्ष स्टेशन तापमंडल में परिक्रमा करता है।",
  "t2.ozone":"समतापमंडल की ओज़ोन (O₃) सूर्य के हानिकारक पराबैंगनी (UV) प्रकाश का अधिकांश भाग सोख लेती है, जो धूप से जलन, त्वचा कैंसर और आँखों को नुकसान करता है और फ़सलों व प्लवकों को हानि पहुँचाता है।",
  "t3.ozone":"पूछिए: पुराने फ्रिज और स्प्रे के क्लोरोफ्लोरोकार्बन (सी.एफ.सी.) ऊपर पहुँचे और क्लोरीन छोड़ी जो ओज़ोन नष्ट करती है। नुकसान सबसे अधिक वसंत में अंटार्कटिका के ऊपर क्यों दिखा?",
  "t4.ozone":"हर देश द्वारा हस्ताक्षरित मॉन्ट्रियल प्रोटोकॉल (1987) ने सी.एफ.सी. को चरणबद्ध रूप से बंद किया। ओज़ोन परत धीरे-धीरे ठीक हो रही है और इस सदी के मध्य तक उबरने की आशा है: एक वैश्विक पर्यावरणीय सफलता।",
  "t2.albedo":"असमान तापन क्यों: भूमध्य रेखा के पास धूप लगभग सीधी पड़ती है, इसलिए वही किरण-पुंज छोटे क्षेत्र पर गिरता है; ध्रुवों के पास वह बड़े क्षेत्र में फैल जाता है। चमकीली सतहें (बर्फ़, बादल) गहरी सतहों (महासागर, जंगल) से बहुत अधिक परावर्तन करती हैं।",
  "t3.albedo":"पूछिए: अगर चमकीली समुद्री बर्फ़ पिघलकर गहरा महासागर खोल दे, तो पृथ्वी अधिक धूप सोखेगी या कम? फिर क्या होगा?",
  "t4.albedo":"पृथ्वी कुल मिलाकर लगभग 30 % धूप परावर्तित करती है (ऐल्बिडो 0.3)। भूमध्य रेखा और ध्रुवों के बीच असमान तापन ही पवनों और महासागरीय धाराओं को चलाता है।",
  "t2.habitable":"दूरी क्यों मायने रखती है: सूर्य के पास ग्रह को अधिक ऊर्जा मिलती है और वह गर्म होता है; दूर जाकर वह जम जाता है। रहने योग्य क्षेत्र वह पट्टी है जहाँ सतह पर द्रव जल रह सकता है।",
  "t3.habitable":"पूछिए: शुक्र आकार में पृथ्वी जैसा है पर उसका औसत ताप लगभग 465 °C है। दूरी के अलावा और क्या तय करता है कि ग्रह रहने योग्य है? (उसका वायुमंडल और हरितगृह आवरण।)",
  "t4.habitable":"पृथ्वी विशेष है: द्रव जल, ओज़ोन परत सहित रक्षक वायुमंडल, चुंबकीय क्षेत्र और स्थिर जलवायु। खगोलविद अब दूसरे तारों के रहने योग्य क्षेत्रों में ग्रह खोज रहे हैं।",
  "q1":"बोर्ड पर: सूर्य से {d} खगोलीय इकाई दूर, ऐल्बिडो {A} वाला ग्रह। बिना वायु के उसका औसत ताप, पृथ्वी जैसे आवरण (+33 °C) के साथ ताप, और पृथ्वी पर {h} km ऊँचाई का वायुदाब ज्ञात कीजिए।",
  "s1b":"आवरण के साथ: {t0} + 33 = {t} °C","a1":"T₀ = {t0} °C, आवरण के साथ लगभग {t} °C, {p} kPa",
  "q2":"{I} W/m² की धूप ऐल्बिडो {A} वाले {s} पर पड़ती है। कितनी सोखी जाती है?",
  "s2a":"परावर्तित = {I} × {A} = {r} W/m²","s2b":"अवशोषित = {I} − {r} = {a} W/m²",
  "q3":"ऊँचाई के हर लगभग 5.5 km पर वायुदाब आधा हो जाता है। {h} km पर समुद्र तल के दाब का कितना भाग बचता है?",
  "s3a":"{h} km ÷ 5.5 km = {n} बार आधा","a3":"समुद्र तल के दाब का लगभग {f} %",
  "q4":"क्षोभमंडल में वायु प्रति km लगभग 6.5 °C ठंडी होती है। ज़मीन पर {T} °C है। {h} km ऊपर ताप कितना है?",
  "s4a":"गिरावट = 6.5 × {h} = {d} °C",
  "c.oz":"ओज़ोन परत 15–35 km","c.uv":"सूर्य की पराबैंगनी किरणें","c.cfc":"सी.एफ.सी. ऊपर जाते हैं","c.hole":"ओज़ोन छिद्र (ध्रुवीय वसंत)","c.tprof":"ऊँचाई के साथ ताप",
  "c.snow":"बर्फ़","c.sea":"महासागर","c.forest":"जंगल","c.desert":"मरुस्थल","c.lat":"अक्षांश {l}°: किरण-पुंज फैलता है","c.sunin":"आने वाली धूप: {s} W/m²","c.absb":"अवशोषित: {a} W/m²","c.refl":"परावर्तित: {r} W/m²",
  "c.uneven":"नीचा सूर्य = ऊर्जा फैली हुई","c.zone":"रहने योग्य क्षेत्र","c.ve":"शुक्र","c.ea":"पृथ्वी","c.ma":"मंगल","c.ok":"द्रव जल संभव","c.hot":"बहुत गर्म","c.cold":"बहुत ठंडा",
  "c.noair":"बिना वायु: {t} °C","c.blank":"आवरण के साथ: {t} °C","c.water":"पानी 0 से 100 °C के बीच द्रव रहता है",
  "c.atmo":"वायुमंडल (हवा)","c.hydro":"जलमंडल (पानी)","c.geo":"स्थलमंडल (चट्टान, मिट्टी)","c.bio":"जैवमंडल (जीवन)","c.i1":"वर्षा चट्टान घिसती है","c.i2":"पौधे O₂ देते हैं","c.i3":"ज्वालामुखी की गैसें","c.i4":"वाष्पीकरण",
  "c.system":"सूर्य की ऊर्जा चक्रों को चलाती है",
  "sw.temp":"बिना हवा के, सूर्य से {d} AU दूर एक ग्रह जो {Ap} % धूप लौटा देता है, औसतन {T0} °C होता। पृथ्वी जैसी हवा की गर्म परत लगभग 33 जोड़ती है: {T0} + 33 = <b>{Tg} °C</b>।",
  "sw.wLiquid":"यह 0 और 100 °C के बीच है, इसलिए पानी <b>द्रव</b> रहता है: जीवन संभव है।",
  "sw.wBoil":"यह 100 °C या ज़्यादा है: पानी <b>उबलकर उड़</b> जाएगा।",
  "sw.wFreeze":"यह 0 °C से कम है: पानी <b>जम</b> जाएगा।",
  "sw.s1":"पृथ्वी को चार भागों वाली एक बड़ी मशीन की तरह देखिए: चट्टान, पानी, हवा और जीवन।",
  "sw.s2":"इन्हें <b>मंडल</b> कहते हैं: स्थलमंडल (चट्टान), जलमंडल (पानी), वायुमंडल (हवा) और जैवमंडल (जीवन)। सूर्य की ऊर्जा, पानी और कार्बन इनके बीच घूमते रहते हैं।",
  "sw.s3":"उदाहरण: वर्षा (पानी) चट्टान को घिसकर मिट्टी बनाती है; पौधे (जीवन) हवा से कार्बन डाइऑक्साइड लेते हैं और ऑक्सीजन छोड़ते हैं।",
  "sw.l1":"एक मौसम गुब्बारा ज़मीन से {h} km (किलोमीटर) ऊपर उठता है। वहाँ हवा {Th} °C है, और वायुदाब {pr} kPa है (समुद्र तल पर 101.3 kPa)।",
  "sw.o1":"ध्रुवों के बहुत ऊपर, {h} km की ऊँचाई पर, हवा {Th} °C है। यहाँ हम <b>ओज़ोन</b> परत देखते हैं, एक गैस जो हमारी रक्षा करती है।",
  "sw.l2":"हवा की <b>परतें</b> होती हैं। सबसे नीचे वाली में, जहाँ सारा मौसम बनता है, ऊपर जाने पर हवा ठंडी होती है। ऊँची परतें फिर से गर्म हो सकती हैं।",
  "sw.o2":"ओज़ोन लगभग 15 से 35 km ऊपर होती है। यह सूर्य के ज़्यादातर <b>पराबैंगनी</b> (UV) प्रकाश को सोख लेती है, जो धूप से जलन और आँखों को नुकसान करता है।",
  "sw.at":"{h} km पर आप <b>{L}</b> में हैं।",
  "sw.atGround":"यह ज़मीन का स्तर है, जहाँ हवा सबसे घनी है।",
  "sw.atThin":"हवा इतनी पतली है कि आप वहाँ साँस नहीं ले सकते।",
  "sw.atLess":"हवा ज़मीन की तुलना में पतली है।",
  "sw.oIn":"तो आप <b>ओज़ोन परत</b> के अंदर हैं। पुराने स्प्रे और फ़्रिज की गैसों (CFC) ने इसे पतला किया; एक विश्व समझौते ने उन पर रोक लगाई, और अब यह धीरे-धीरे ठीक हो रही है।",
  "sw.oOut":"आप ओज़ोन परत (15 से 35 km) के बाहर हैं। पुराने स्प्रे की CFC गैसों ने इसे पतला किया; अब उन पर रोक है, और परत धीरे-धीरे ठीक हो रही है।",
  "sw.l4":"सारी हवा का आधा हिस्सा लगभग 5.5 km से नीचे है। इसीलिए पहाड़ों की चोटियाँ ठंडी होती हैं और वहाँ हवा पतली होती है।",
  "sw.al1":"{lat}° अक्षांश पर (भूमध्य रेखा से कितनी दूर), दोपहर का सूर्य लगभग {s} W/m² (हर वर्ग मीटर पर वाट शक्ति) देता है। ज़मीन उसका {Ap} % लौटा देती है।",
  "sw.al2":"<b>ऐल्बिडो</b> धूप का वह हिस्सा है जिसे कोई सतह वापस लौटा देती है। बर्फ़ और बादल बहुत लौटाते हैं; समुद्र और जंगल ज़्यादातर सोख लेते हैं। ध्रुवों के पास धूप फैलकर कमज़ोर भी हो जाती है।",
  "sw.al3":"सोखी गई = {s} × (1 − {A}) ≈ <b>{abs} W/m²</b>; बाकी {refl} W/m² लौट जाती है।",
  "sw.al4":"इसलिए भूमध्य रेखा ध्रुवों से ज़्यादा गर्म होती है। यह असमान गर्मी हवाओं और समुद्री धाराओं को चलाती है।",
  "sw.h1":"एक ग्रह किसी तारे का {d} AU की दूरी पर चक्कर लगाता है (AU: सूर्य से पृथ्वी की दूरी)। क्या वह <b>रहने योग्य क्षेत्र</b> में है: न बहुत गर्म, न बहुत ठंडा?",
  "sw.h2":"तारे के बहुत पास पानी उबलकर उड़ जाता है। बहुत दूर, वह जम जाता है। बीच में पानी द्रव रहता है, और जैसा जीवन हम जानते हैं उसे <b>द्रव पानी</b> चाहिए।",
  "sw.tryH":"करके देखिए: ऊँचाई वाला स्लाइडर खिसकाइए और परत का नाम तथा तापमान बदलते देखिए।",
  "sw.tryA":"करके देखिए: ऐल्बिडो वाला स्लाइडर बढ़ाइए और सोखी गई धूप को घटते देखिए।",
  "sw.tryD":"करके देखिए: दूरी वाला स्लाइडर खिसकाइए और ग्रह के ऊपर का लेबल बदलते देखिए।"
 },
 te:{
  "name":"భూమి ఒక వ్యవస్థ: ఆవరణాలు, వాతావరణం, ఓజోన్, నివాసయోగ్య మండలం",
  "fsub":"T₀ = గాలి లేని గ్రహం సగటు ఉష్ణోగ్రత, A = ఆల్బిడో (పరావర్తనమయ్యే ఎండ భాగం), d = సూర్యుని నుండి దూరం ఖగోళ ప్రమాణాల్లో (భూమి = 1); భూమి హరితగృహ దుప్పటి సుమారు 33 °C కలుపుతుంది",
  "idea":"భూమి నాలుగు ఆవరణాల వ్యవస్థ: శిల (శిలావరణం), నీరు (జలావరణం), గాలి (వాతావరణం), జీవం (జీవావరణం). సూర్యశక్తి, నీరు-కార్బన్ వంటి పదార్థాలు వీటి మధ్య ప్రవహిస్తాయి. సూర్యుని నుండి సరైన దూరం, హరితగృహ దుప్పటి ఉన్న వాతావరణం, ఓజోన్ కవచం నీటిని ద్రవంగా ఉంచి జీవాన్ని సాధ్యం చేస్తాయి.",
  "p.d":"సూర్యుని నుండి దూరం","p.A":"ఆల్బిడో A (పరావర్తన భాగం)","p.h":"నేల నుండి ఎత్తు","p.lat":"అక్షాంశం",
  "ex.spheres":"🌍 కలిసి పనిచేసే నాలుగు ఆవరణాలు","ex.layers":"🎈 వాతావరణ పొరలు","ex.ozone":"🛡️ ఓజోన్ పొర, ఓజోన్ రంధ్రం","ex.albedo":"❄️ ఆల్బిడో, అసమాన వేడెక్కడం","ex.habitable":"🪐 నివాసయోగ్య మండలం",
  "v.T0":"గాలి లేకుండా సగటు T₀","v.Tg":"భూమి వంటి దుప్పటితో","v.Th":"ఆ ఎత్తులో గాలి ఉష్ణోగ్రత","v.p":"అక్కడ వాయు పీడనం","v.abs":"{lat}° వద్ద శోషించిన ఎండ",
  "ly.tro":"ట్రోపోఆవరణం","ly.str":"స్ట్రాటోఆవరణం","ly.mes":"మీసోఆవరణం","ly.the":"థర్మోఆవరణం",
  "t1":"{d} ఖగోళ ప్రమాణాల దూరంలో, ఆల్బిడో {A} ఉన్న గాలి లేని గ్రహం సగటు {T0} °C; భూమి వంటి హరితగృహ దుప్పటి దాన్ని సుమారు {T} °C కి పెంచుతుంది. {h} km వద్ద గాలి {Th} °C, {p} kPa ({L}).",
  "t1a":"{h} km వద్ద మీరు {L} లో ఉన్నారు: గాలి {Th} °C, పీడనం {p} kPa (సముద్ర మట్టం వద్ద 101.3 kPa).",
  "t1b":"అక్షాంశం {lat}° వద్ద మధ్యాహ్న సూర్యుడు సుమారు {s} W/m² ఇస్తాడు; ఆల్బిడో {A} ఉన్న ఉపరితలం {a} W/m² శోషించి మిగిలినది పరావర్తనం చేస్తుంది.",
  "t2.spheres":"వ్యవస్థ ఎందుకు: ఆవరణాలు నిరంతరం శక్తి, పదార్థాన్ని మార్చుకుంటాయి. వాన (జలావరణం) శిలను (శిలావరణం) అరగదీసి మట్టిగా మారుస్తుంది; మొక్కలు (జీవావరణం) గాలి నుండి CO₂ తీసుకుని O₂ ఇస్తాయి; అగ్నిపర్వతాలు వాతావరణంలోకి వాయువులు చేరుస్తాయి; బాష్పీభవనం నీటిని గాలిలోకి ఎత్తుతుంది.",
  "t3.spheres":"అడగండి: అడవి మంట లేదా వరద వంటి ఒక సంఘటనను ఎంచుకోండి. అది ఏ ఆవరణాలను ఎలా మారుస్తుంది?",
  "t4.spheres":"నాలుగు ఆవరణాలు కలిసే చోటు మట్టి: శైథిల్యమైన శిల, నీరు, రంధ్రాల్లో గాలి, జీవులు.",
  "t2.layers":"పొరలు ఎందుకు: ఎత్తుతో ఉష్ణోగ్రత మారుతుంది. ట్రోపోఆవరణంలో గాలి ప్రతి km కు సుమారు 6.5 °C చల్లబడుతుంది, వాతావరణ మార్పులన్నీ అక్కడే. స్ట్రాటోఆవరణంలోని ఓజోన్ అతినీలలోహిత కాంతిని శోషించడం వల్ల అది వేడెక్కుతుంది; విమానాలు దాని అడుగు భాగం దగ్గర ఎగురుతాయి.",
  "t3.layers":"అడగండి: పర్వత శిఖరాలు సూర్యునికి దగ్గరగా ఉన్నా ఎందుకు చల్లగా ఉంటాయి? (గాలి నేల నుండి వేడెక్కుతుంది, పైకి వెళ్తూ పలుచబడి చల్లబడుతుంది.)",
  "t4.layers":"మొత్తం గాలిలో సగం సుమారు 5.5 km కింద ఉంటుంది. ఉల్కలు మీసోఆవరణంలో మండిపోతాయి; ధ్రువ కాంతులు మెరుస్తాయి, అంతర్జాతీయ అంతరిక్ష కేంద్రం థర్మోఆవరణంలో తిరుగుతుంది.",
  "t2.ozone":"స్ట్రాటోఆవరణంలోని ఓజోన్ (O₃) సూర్యుని హానికరమైన అతినీలలోహిత (UV) కాంతిలో ఎక్కువ భాగాన్ని శోషిస్తుంది; ఆ కాంతి వడదెబ్బ, చర్మ క్యాన్సర్, కంటి నష్టం కలిగిస్తుంది, పంటలు, ప్లవకాలకు హాని చేస్తుంది.",
  "t3.ozone":"అడగండి: పాత ఫ్రిజ్‌లు, స్ప్రేల నుండి వచ్చిన క్లోరోఫ్లోరోకార్బన్లు (సీఎఫ్‌సీలు) పైకి చేరి ఓజోన్‌ను నాశనం చేసే క్లోరిన్‌ను విడుదల చేశాయి. నష్టం వసంతంలో అంటార్కిటికా పైనే ఎక్కువగా ఎందుకు కనిపించింది?",
  "t4.ozone":"ప్రతి దేశం సంతకం చేసిన మాంట్రియల్ ఒప్పందం (1987) సీఎఫ్‌సీలను దశలవారీగా నిలిపింది. ఓజోన్ పొర నెమ్మదిగా కోలుకుంటోంది, ఈ శతాబ్ది మధ్యకు పూర్తిగా కోలుకుంటుందని అంచనా: ప్రపంచ పర్యావరణ విజయం.",
  "t2.albedo":"అసమాన వేడెక్కడం ఎందుకు: భూమధ్య రేఖ దగ్గర ఎండ దాదాపు నిటారుగా పడుతుంది, అదే కిరణపుంజం చిన్న ప్రాంతంపై పడుతుంది; ధ్రువాల దగ్గర అది పెద్ద ప్రాంతంపై విస్తరిస్తుంది. ప్రకాశవంతమైన ఉపరితలాలు (మంచు, మేఘాలు) చీకటి ఉపరితలాల (సముద్రం, అడవి) కంటే చాలా ఎక్కువ పరావర్తనం చేస్తాయి.",
  "t3.albedo":"అడగండి: ప్రకాశవంతమైన సముద్ర మంచు కరిగి చీకటి సముద్రం బయటపడితే, భూమి ఎక్కువ ఎండను శోషిస్తుందా, తక్కువా? తర్వాత ఏమవుతుంది?",
  "t4.albedo":"భూమి మొత్తంగా సుమారు 30 % ఎండను పరావర్తనం చేస్తుంది (ఆల్బిడో 0.3). భూమధ్య రేఖ, ధ్రువాల మధ్య అసమాన వేడెక్కడమే పవనాలను, సముద్ర ప్రవాహాలను నడుపుతుంది.",
  "t2.habitable":"దూరం ఎందుకు ముఖ్యం: సూర్యునికి దగ్గరగా ఉన్న గ్రహానికి ఎక్కువ శక్తి అంది వేడెక్కుతుంది; దూరంగా ఉంటే గడ్డకడుతుంది. ఉపరితలంపై ద్రవ నీరు ఉండగలిగే పట్టీయే నివాసయోగ్య మండలం.",
  "t3.habitable":"అడగండి: శుక్రుడు పరిమాణంలో భూమిలాంటివాడే, కానీ సగటు ఉష్ణోగ్రత సుమారు 465 °C. దూరం కాకుండా ఇంకా ఏది గ్రహం నివాసయోగ్యమో నిర్ణయిస్తుంది? (దాని వాతావరణం, హరితగృహ దుప్పటి.)",
  "t4.habitable":"భూమి ప్రత్యేకం: ద్రవ నీరు, ఓజోన్ పొరతో రక్షించే వాతావరణం, అయస్కాంత క్షేత్రం, స్థిరమైన శీతోష్ణస్థితి. ఖగోళ శాస్త్రవేత్తలు ఇతర నక్షత్రాల నివాసయోగ్య మండలాల్లో గ్రహాల కోసం వెతుకుతున్నారు.",
  "q1":"బోర్డుపై: సూర్యుని నుండి {d} ఖగోళ ప్రమాణాల దూరంలో, ఆల్బిడో {A} ఉన్న గ్రహం. గాలి లేకుండా దాని సగటు ఉష్ణోగ్రత, భూమి వంటి దుప్పటితో (+33 °C) ఉష్ణోగ్రత, భూమిపై {h} km ఎత్తులో వాయు పీడనం కనుక్కోండి.",
  "s1b":"దుప్పటితో: {t0} + 33 = {t} °C","a1":"T₀ = {t0} °C, దుప్పటితో సుమారు {t} °C, {p} kPa",
  "q2":"{I} W/m² ఎండ ఆల్బిడో {A} ఉన్న {s} పై పడుతుంది. ఎంత శోషించబడుతుంది?",
  "s2a":"పరావర్తనం = {I} × {A} = {r} W/m²","s2b":"శోషణ = {I} − {r} = {a} W/m²",
  "q3":"ప్రతి సుమారు 5.5 km ఎత్తుకు వాయు పీడనం సగమవుతుంది. {h} km వద్ద సముద్ర మట్ట పీడనంలో ఎంత భాగం మిగులుతుంది?",
  "s3a":"{h} km ÷ 5.5 km = {n} సార్లు సగం","a3":"సముద్ర మట్ట పీడనంలో సుమారు {f} %",
  "q4":"ట్రోపోఆవరణంలో గాలి ప్రతి km కు సుమారు 6.5 °C చల్లబడుతుంది. నేలపై {T} °C ఉంది. {h} km పైన ఉష్ణోగ్రత ఎంత?",
  "s4a":"తగ్గుదల = 6.5 × {h} = {d} °C",
  "c.oz":"ఓజోన్ పొర 15–35 km","c.uv":"సూర్యుని అతినీలలోహిత కిరణాలు","c.cfc":"సీఎఫ్‌సీలు పైకి","c.hole":"ఓజోన్ రంధ్రం (ధ్రువ వసంతం)","c.tprof":"ఎత్తుతో ఉష్ణోగ్రత",
  "c.snow":"మంచు","c.sea":"సముద్రం","c.forest":"అడవి","c.desert":"ఎడారి","c.lat":"అక్షాంశం {l}°: కిరణపుంజం విస్తరిస్తుంది","c.sunin":"వచ్చే ఎండ: {s} W/m²","c.absb":"శోషణ: {a} W/m²","c.refl":"పరావర్తనం: {r} W/m²",
  "c.uneven":"తక్కువ ఎత్తు సూర్యుడు = శక్తి పలుచగా","c.zone":"నివాసయోగ్య మండలం","c.ve":"శుక్రుడు","c.ea":"భూమి","c.ma":"అంగారకుడు","c.ok":"ద్రవ నీరు సాధ్యం","c.hot":"చాలా వేడి","c.cold":"చాలా చలి",
  "c.noair":"గాలి లేకుండా: {t} °C","c.blank":"దుప్పటితో: {t} °C","c.water":"నీరు 0 నుండి 100 °C మధ్య ద్రవం",
  "c.atmo":"వాతావరణం (గాలి)","c.hydro":"జలావరణం (నీరు)","c.geo":"శిలావరణం (శిల, మట్టి)","c.bio":"జీవావరణం (జీవం)","c.i1":"వాన శిలను అరగదీస్తుంది","c.i2":"మొక్కలు O₂ ఇస్తాయి","c.i3":"అగ్నిపర్వత వాయువులు","c.i4":"బాష్పీభవనం",
  "c.system":"సూర్యశక్తి చక్రాలను నడుపుతుంది",
  "sw.temp":"గాలి లేకపోతే, సూర్యుడికి {d} AU దూరంలో ఉండి సూర్యకాంతిలో {Ap} % పరావర్తనం చేసే గ్రహం సగటు ఉష్ణోగ్రత {T0} °C. భూమి లాంటి గాలి వేడి పొర సుమారు 33 కలుపుతుంది: {T0} + 33 = <b>{Tg} °C</b>.",
  "sw.wLiquid":"ఇది 0, 100 °C మధ్య ఉంది, కాబట్టి నీరు <b>ద్రవంగా</b> ఉంటుంది: జీవం సాధ్యం.",
  "sw.wBoil":"ఇది 100 °C లేదా అంతకంటే ఎక్కువ: నీరు <b>మరిగి ఆవిరైపోతుంది</b>.",
  "sw.wFreeze":"ఇది 0 °C కంటే తక్కువ: నీరు <b>గడ్డకడుతుంది</b>.",
  "sw.s1":"భూమిని నాలుగు భాగాలున్న ఒక పెద్ద యంత్రంలా చూడండి: రాయి, నీరు, గాలి, జీవం.",
  "sw.s2":"వీటిని <b>ఆవరణాలు</b> అంటారు: శిలావరణం (రాయి), జలావరణం (నీరు), వాతావరణం (గాలి), జీవావరణం (జీవం). సూర్యుడి శక్తి, నీరు, కార్బన్ వీటి మధ్య కదులుతూనే ఉంటాయి.",
  "sw.s3":"ఉదాహరణ: వాన (నీరు) రాయిని అరగదీసి మట్టిగా చేస్తుంది; మొక్కలు (జీవం) గాలి నుంచి కార్బన్ డయాక్సైడ్ తీసుకుని ఆక్సిజన్ విడుదల చేస్తాయి.",
  "sw.l1":"ఒక వాతావరణ బెలూన్ నేల నుంచి {h} km (కిలోమీటర్లు) పైకి లేస్తుంది. అక్కడ గాలి {Th} °C, వాయు పీడనం {pr} kPa (సముద్ర మట్టం వద్ద 101.3 kPa).",
  "sw.o1":"ధ్రువాల పైన చాలా ఎత్తులో, {h} km పైన, గాలి {Th} °C. ఇక్కడ మనం <b>ఓజోన్</b> పొరను చూస్తాం, అది మనల్ని కాపాడే వాయువు.",
  "sw.l2":"గాలికి <b>పొరలు</b> ఉన్నాయి. అన్నిటికంటే కింది పొరలో, అక్కడే వాతావరణ మార్పులన్నీ జరుగుతాయి, పైకి వెళ్ళే కొద్దీ గాలి చల్లబడుతుంది. పై పొరలు మళ్ళీ వేడెక్కవచ్చు.",
  "sw.o2":"ఓజోన్ సుమారు 15 నుంచి 35 km ఎత్తులో ఉంటుంది. అది సూర్యుడి <b>అతినీలలోహిత</b> (UV) కాంతిలో ఎక్కువ భాగాన్ని పీల్చుకుంటుంది; ఆ కాంతి ఎండ కాలిన గాయాలు, కంటి హాని కలిగిస్తుంది.",
  "sw.at":"{h} km ఎత్తులో మీరు ఉన్న పొర: <b>{L}</b>.",
  "sw.atGround":"ఇది నేల మట్టం, ఇక్కడ గాలి అత్యంత దట్టంగా ఉంటుంది.",
  "sw.atThin":"గాలి ఎంత పలుచగా ఉందంటే అక్కడ మీరు ఊపిరి పీల్చలేరు.",
  "sw.atLess":"గాలి నేల మీద కంటే పలుచగా ఉంది.",
  "sw.oIn":"కాబట్టి మీరు <b>ఓజోన్ పొర</b> లోపల ఉన్నారు. పాత స్ప్రేలు, ఫ్రిజ్ వాయువులు (CFCలు) దాన్ని పలుచన చేశాయి; ఒక ప్రపంచ ఒప్పందం వాటిని నిషేధించింది, ఇప్పుడు అది నెమ్మదిగా కోలుకుంటోంది.",
  "sw.oOut":"మీరు ఓజోన్ పొర (15 నుంచి 35 km) బయట ఉన్నారు. పాత స్ప్రేల CFC వాయువులు దాన్ని పలుచన చేశాయి; ఇప్పుడు నిషేధం ఉంది, పొర నెమ్మదిగా కోలుకుంటోంది.",
  "sw.l4":"మొత్తం గాలిలో సగం సుమారు 5.5 km కంటే కింద ఉంటుంది. అందుకే కొండ శిఖరాలు చల్లగా ఉంటాయి, అక్కడ గాలి పలుచగా ఉంటుంది.",
  "sw.al1":"అక్షాంశం {lat}° వద్ద (భూమధ్యరేఖ నుంచి ఎంత దూరం), మధ్యాహ్న సూర్యుడు సుమారు {s} W/m² (ప్రతి చదరపు మీటరుపై వాట్ల సామర్థ్యం) ఇస్తాడు. నేల అందులో {Ap} % పరావర్తనం చేస్తుంది.",
  "sw.al2":"<b>ఆల్బిడో</b> అంటే ఒక ఉపరితలం తిరిగి పంపే సూర్యకాంతి భాగం. మంచు, మేఘాలు ఎక్కువ పరావర్తనం చేస్తాయి; సముద్రం, అడవి ఎక్కువగా పీల్చుకుంటాయి. ధ్రువాల దగ్గర సూర్యకాంతి పలుచగా పరచుకుంటుంది కూడా.",
  "sw.al3":"పీల్చుకున్నది = {s} × (1 − {A}) ≈ <b>{abs} W/m²</b>; మిగతా {refl} W/m² పరావర్తనం అవుతుంది.",
  "sw.al4":"కాబట్టి భూమధ్యరేఖ ధ్రువాల కంటే ఎక్కువ వేడెక్కుతుంది. ఆ అసమాన వేడి గాలులను, సముద్ర ప్రవాహాలను నడిపిస్తుంది.",
  "sw.h1":"ఒక గ్రహం ఒక నక్షత్రం చుట్టూ {d} AU దూరంలో తిరుగుతుంది (AU: సూర్యుడి నుంచి భూమి దూరం). అది <b>నివాసయోగ్య మండలంలో</b> ఉందా: మరీ వేడీ కాదు, మరీ చల్లనూ కాదు?",
  "sw.h2":"నక్షత్రానికి మరీ దగ్గరైతే నీరు మరిగి ఆవిరైపోతుంది. మరీ దూరమైతే గడ్డకడుతుంది. మధ్యలో నీరు ద్రవంగా ఉంటుంది, మనకు తెలిసిన జీవానికి <b>ద్రవ నీరు</b> కావాలి.",
  "sw.tryH":"ప్రయత్నించండి: ఎత్తు స్లైడర్‌ను కదిలించి, పొర పేరు, ఉష్ణోగ్రత మారడం చూడండి.",
  "sw.tryA":"ప్రయత్నించండి: ఆల్బిడో స్లైడర్‌ను పెంచి, పీల్చుకున్న సూర్యకాంతి తగ్గడం చూడండి.",
  "sw.tryD":"ప్రయత్నించండి: దూరం స్లైడర్‌ను కదిలించి, గ్రహం పైన ఉన్న లేబుల్ మారడం చూడండి."
 },
 ta:{
  "name":"பூமி ஓர் அமைப்பு: கோளங்கள், வளிமண்டலம், ஓசோன், வாழத்தகு மண்டலம்",
  "fsub":"T₀ = காற்று இல்லாத கோளின் சராசரி வெப்பநிலை, A = எதிரொளிப்புத் திறன் (ஆல்பிடோ, எதிரொளிக்கும் வெயிலின் பங்கு), d = சூரியனிலிருந்து தொலைவு வானியல் அலகில் (பூமி = 1); பூமியின் பசுமைக்குடில் போர்வை சுமார் 33 °C சேர்க்கிறது",
  "idea":"பூமி நான்கு கோளங்களின் அமைப்பு: பாறை (நிலக்கோளம்), நீர் (நீர்க்கோளம்), காற்று (வளிமண்டலம்), உயிர் (உயிர்க்கோளம்). சூரிய ஆற்றலும் நீர், கார்பன் போன்ற பொருள்களும் இவற்றுக்கு இடையே பாய்கின்றன. சூரியனிலிருந்து சரியான தொலைவு, பசுமைக்குடில் போர்வையுள்ள வளிமண்டலம், ஓசோன் கவசம் ஆகியவை நீரைத் திரவமாக வைத்து உயிரை இயலச் செய்கின்றன.",
  "p.d":"சூரியனிலிருந்து தொலைவு","p.A":"ஆல்பிடோ A (எதிரொளிக்கும் பங்கு)","p.h":"தரையிலிருந்து உயரம்","p.lat":"அட்சரேகை",
  "ex.spheres":"🌍 சேர்ந்து இயங்கும் நான்கு கோளங்கள்","ex.layers":"🎈 வளிமண்டல அடுக்குகள்","ex.ozone":"🛡️ ஓசோன் படலமும் ஓசோன் துளையும்","ex.albedo":"❄️ ஆல்பிடோவும் சமமற்ற வெப்பமடைதலும்","ex.habitable":"🪐 வாழத்தகு மண்டலம்",
  "v.T0":"காற்று இல்லாமல் சராசரி T₀","v.Tg":"பூமி போன்ற போர்வையுடன்","v.Th":"அந்த உயரத்தில் காற்றின் வெப்பநிலை","v.p":"அங்கே காற்றழுத்தம்","v.abs":"{lat}° இல் உறிஞ்சப்படும் வெயில்",
  "ly.tro":"அடிவளிமண்டலம்","ly.str":"படைமண்டலம்","ly.mes":"இடைமண்டலம்","ly.the":"வெப்பமண்டலம்",
  "t1":"{d} வானியல் அலகுத் தொலைவில், ஆல்பிடோ {A} உள்ள காற்றில்லாக் கோளின் சராசரி {T0} °C; பூமி போன்ற பசுமைக்குடில் போர்வை அதைச் சுமார் {T} °C ஆக்குகிறது. {h} km இல் காற்று {Th} °C, {p} kPa ({L}).",
  "t1a":"{h} km இல் நீங்கள் {L} இல் இருக்கிறீர்கள்: காற்று {Th} °C, அழுத்தம் {p} kPa (கடல் மட்டத்தில் 101.3 kPa).",
  "t1b":"அட்சரேகை {lat}° இல் நண்பகல் சூரியன் சுமார் {s} W/m² தருகிறது; ஆல்பிடோ {A} உள்ள பரப்பு {a} W/m² உறிஞ்சி மீதியை எதிரொளிக்கிறது.",
  "t2.spheres":"ஏன் அமைப்பு: கோளங்கள் தொடர்ந்து ஆற்றலையும் பொருளையும் பரிமாறுகின்றன. மழை (நீர்க்கோளம்) பாறையை (நிலக்கோளம்) அரித்து மண்ணாக்குகிறது; தாவரங்கள் (உயிர்க்கோளம்) காற்றிலிருந்து CO₂ எடுத்து O₂ தருகின்றன; எரிமலைகள் வளிமண்டலத்தில் வாயுக்களைச் சேர்க்கின்றன; ஆவியாதல் நீரைக் காற்றுக்கு உயர்த்துகிறது.",
  "t3.spheres":"கேளுங்கள்: காட்டுத்தீ அல்லது வெள்ளம் போன்ற ஒரு நிகழ்வைத் தேர்ந்தெடுங்கள். அது எந்தக் கோளங்களை எப்படி மாற்றுகிறது?",
  "t4.spheres":"நான்கு கோளங்களும் சந்திக்கும் இடம் மண்: சிதைந்த பாறை, நீர், துளைகளில் காற்று, உயிரினங்கள்.",
  "t2.layers":"ஏன் அடுக்குகள்: உயரத்துடன் வெப்பநிலை மாறுகிறது. அடிவளிமண்டலத்தில் காற்று ஒவ்வொரு km க்கும் சுமார் 6.5 °C குளிர்கிறது; எல்லா வானிலையும் அங்கேதான். படைமண்டலத்தின் ஓசோன் புற ஊதா ஒளியை உறிஞ்சுவதால் அது வெப்பமடைகிறது; விமானங்கள் அதன் அடிப்பகுதி அருகே பறக்கின்றன.",
  "t3.layers":"கேளுங்கள்: மலை உச்சிகள் சூரியனுக்கு அருகில் இருந்தும் ஏன் குளிராக உள்ளன? (காற்று தரையிலிருந்து சூடாகிறது; மேலே செல்லச் செல்ல அடர்த்தி குறைந்து குளிர்கிறது.)",
  "t4.layers":"மொத்தக் காற்றில் பாதி சுமார் 5.5 km க்குக் கீழே உள்ளது. எரிகற்கள் இடைமண்டலத்தில் எரிகின்றன; துருவ ஒளி ஒளிர்கிறது, பன்னாட்டு விண்வெளி நிலையம் வெப்பமண்டலத்தில் சுற்றுகிறது.",
  "t2.ozone":"படைமண்டல ஓசோன் (O₃) சூரியனின் தீங்கான புற ஊதா (UV) ஒளியில் பெரும்பகுதியை உறிஞ்சுகிறது; அந்த ஒளி வெயில் புண், தோல் புற்றுநோய், கண் பாதிப்பு ஏற்படுத்தி, பயிர்களுக்கும் மிதவை உயிரிகளுக்கும் தீங்கு செய்கிறது.",
  "t3.ozone":"கேளுங்கள்: பழைய குளிர்சாதனப் பெட்டிகள், தெளிப்பான்களிலிருந்து வந்த குளோரோஃபுளோரோகார்பன்கள் (சி.எஃப்.சி.) மேலே சென்று ஓசோனை அழிக்கும் குளோரினை வெளியிட்டன. சேதம் ஏன் வசந்தகாலத்தில் அண்டார்க்டிகா மேல் அதிகம் தெரிந்தது?",
  "t4.ozone":"எல்லா நாடுகளும் கையெழுத்திட்ட மான்ட்ரியல் ஒப்பந்தம் (1987) சி.எஃப்.சி.களைப் படிப்படியாக நிறுத்தியது. ஓசோன் படலம் மெல்ல மீண்டு வருகிறது, இந்த நூற்றாண்டின் நடுப்பகுதியில் முழுமையாக மீளும் என எதிர்பார்க்கப்படுகிறது: உலகளாவிய சுற்றுச்சூழல் வெற்றி.",
  "t2.albedo":"சமமற்ற வெப்பமடைதல் ஏன்: நிலநடுக்கோட்டின் அருகே வெயில் கிட்டத்தட்ட நேராக விழுகிறது, அதே ஒளிக்கற்றை சிறிய பரப்பில் படுகிறது; துருவங்களின் அருகே அது பெரிய பரப்பில் பரவுகிறது. ஒளிரும் பரப்புகள் (பனி, மேகம்) இருண்டவற்றைவிட (கடல், காடு) மிக அதிகம் எதிரொளிக்கின்றன.",
  "t3.albedo":"கேளுங்கள்: ஒளிரும் கடல் பனி உருகி இருண்ட கடல் வெளிப்பட்டால், பூமி அதிக வெயிலை உறிஞ்சுமா, குறைவாகவா? பிறகு என்ன நடக்கும்?",
  "t4.albedo":"பூமி மொத்தமாகச் சுமார் 30 % வெயிலை எதிரொளிக்கிறது (ஆல்பிடோ 0.3). நிலநடுக்கோட்டுக்கும் துருவங்களுக்கும் இடையிலான சமமற்ற வெப்பமடைதலே காற்றுகளையும் கடல் நீரோட்டங்களையும் இயக்குகிறது.",
  "t2.habitable":"தொலைவு ஏன் முக்கியம்: சூரியனுக்கு அருகிலுள்ள கோள் அதிக ஆற்றல் பெற்று வெப்பமடைகிறது; தொலைவில் உறைந்துவிடுகிறது. பரப்பில் திரவ நீர் இருக்கக்கூடிய பட்டையே வாழத்தகு மண்டலம்.",
  "t3.habitable":"கேளுங்கள்: வெள்ளி அளவில் பூமி போன்றது, ஆனால் சராசரி வெப்பநிலை சுமார் 465 °C. தொலைவைத் தவிர வேறு எது ஒரு கோள் வாழத்தகுதியா என்பதைத் தீர்மானிக்கிறது? (அதன் வளிமண்டலமும் பசுமைக்குடில் போர்வையும்.)",
  "t4.habitable":"பூமி தனிச்சிறப்பானது: திரவ நீர், ஓசோன் படலத்துடன் காக்கும் வளிமண்டலம், காந்தப்புலம், நிலையான காலநிலை. வானியலாளர்கள் பிற விண்மீன்களின் வாழத்தகு மண்டலங்களில் கோள்களைத் தேடுகின்றனர்.",
  "q1":"பலகையில்: சூரியனிலிருந்து {d} வானியல் அலகுத் தொலைவில், ஆல்பிடோ {A} உள்ள கோள். காற்றில்லாமல் அதன் சராசரி வெப்பநிலை, பூமி போன்ற போர்வையுடன் (+33 °C) வெப்பநிலை, பூமியில் {h} km உயரத்தில் காற்றழுத்தம் ஆகியவற்றைக் காண்க.",
  "s1b":"போர்வையுடன்: {t0} + 33 = {t} °C","a1":"T₀ = {t0} °C, போர்வையுடன் சுமார் {t} °C, {p} kPa",
  "q2":"{I} W/m² வெயில் ஆல்பிடோ {A} உள்ள {s} மீது விழுகிறது. எவ்வளவு உறிஞ்சப்படுகிறது?",
  "s2a":"எதிரொளிப்பு = {I} × {A} = {r} W/m²","s2b":"உறிஞ்சுதல் = {I} − {r} = {a} W/m²",
  "q3":"ஒவ்வொரு சுமார் 5.5 km உயரத்துக்கும் காற்றழுத்தம் பாதியாகிறது. {h} km இல் கடல் மட்ட அழுத்தத்தில் எவ்வளவு பங்கு மீதமிருக்கும்?",
  "s3a":"{h} km ÷ 5.5 km = {n} முறை பாதி","a3":"கடல் மட்ட அழுத்தத்தின் சுமார் {f} %",
  "q4":"அடிவளிமண்டலத்தில் காற்று ஒவ்வொரு km க்கும் சுமார் 6.5 °C குளிர்கிறது. தரையில் {T} °C. {h} km மேலே வெப்பநிலை என்ன?",
  "s4a":"குறைவு = 6.5 × {h} = {d} °C",
  "c.oz":"ஓசோன் படலம் 15–35 km","c.uv":"சூரியனின் புற ஊதா","c.cfc":"சி.எஃப்.சி. மேலே செல்கின்றன","c.hole":"ஓசோன் துளை (துருவ வசந்தம்)","c.tprof":"உயரத்துடன் வெப்பநிலை",
  "c.snow":"பனி","c.sea":"கடல்","c.forest":"காடு","c.desert":"பாலைவனம்","c.lat":"அட்சரேகை {l}°: ஒளிக்கற்றை பரவுகிறது","c.sunin":"வரும் வெயில்: {s} W/m²","c.absb":"உறிஞ்சுதல்: {a} W/m²","c.refl":"எதிரொளிப்பு: {r} W/m²",
  "c.uneven":"தாழ்ந்த சூரியன் = ஆற்றல் பரவல்","c.zone":"வாழத்தகு மண்டலம்","c.ve":"வெள்ளி","c.ea":"பூமி","c.ma":"செவ்வாய்","c.ok":"திரவ நீர் இயலும்","c.hot":"மிகச் சூடு","c.cold":"மிகக் குளிர்",
  "c.noair":"காற்றில்லாமல்: {t} °C","c.blank":"போர்வையுடன்: {t} °C","c.water":"நீர் 0 முதல் 100 °C வரை திரவம்",
  "c.atmo":"வளிமண்டலம் (காற்று)","c.hydro":"நீர்க்கோளம் (நீர்)","c.geo":"நிலக்கோளம் (பாறை, மண்)","c.bio":"உயிர்க்கோளம் (உயிர்)","c.i1":"மழை பாறையை அரிக்கிறது","c.i2":"தாவரங்கள் O₂ தருகின்றன","c.i3":"எரிமலை வாயுக்கள்","c.i4":"ஆவியாதல்",
  "c.system":"சூரிய ஆற்றல் சுழற்சிகளை இயக்குகிறது",
  "sw.temp":"காற்று இல்லாவிட்டால், சூரியனிலிருந்து {d} AU தொலைவில், சூரிய ஒளியில் {Ap} % ஐத் திருப்பி அனுப்பும் ஒரு கோளின் சராசரி வெப்பநிலை {T0} °C. பூமியைப் போன்ற காற்றின் வெப்பப் போர்வை சுமார் 33 சேர்க்கிறது: {T0} + 33 = <b>{Tg} °C</b>.",
  "sw.wLiquid":"இது 0 க்கும் 100 °C க்கும் இடையில் உள்ளது, எனவே நீர் <b>திரவமாக</b> இருக்கும்: உயிர் வாழ முடியும்.",
  "sw.wBoil":"இது 100 °C அல்லது அதற்கு மேல்: நீர் <b>கொதித்து ஆவியாகிவிடும்</b>.",
  "sw.wFreeze":"இது 0 °C க்குக் கீழே: நீர் <b>உறைந்துவிடும்</b>.",
  "sw.s1":"பூமியை நான்கு பகுதிகள் உள்ள ஒரு பெரிய இயந்திரமாகப் பாருங்கள்: பாறை, நீர், காற்று, உயிர்.",
  "sw.s2":"இவை <b>கோளங்கள்</b> எனப்படும்: நிலக்கோளம் (பாறை), நீர்க்கோளம் (நீர்), வளிமண்டலம் (காற்று), உயிர்க்கோளம் (உயிர்). சூரியனின் ஆற்றல், நீர், கார்பன் இவற்றுக்கு இடையே நகர்ந்துகொண்டே இருக்கின்றன.",
  "sw.s3":"எடுத்துக்காட்டு: மழை (நீர்) பாறையை அரித்து மண்ணாக்குகிறது; தாவரங்கள் (உயிர்) காற்றிலிருந்து கார்பன் டைஆக்சைடை எடுத்து ஆக்சிஜனை வெளியிடுகின்றன.",
  "sw.l1":"ஒரு வானிலை பலூன் தரையிலிருந்து {h} km (கிலோமீட்டர்) மேலே எழுகிறது. அங்கே காற்று {Th} °C, காற்றழுத்தம் {pr} kPa (கடல் மட்டத்தில் 101.3 kPa).",
  "sw.o1":"துருவங்களுக்கு மேலே மிக உயரத்தில், {h} km உயரத்தில், காற்று {Th} °C. இங்கே நாம் <b>ஓசோன்</b> படலத்தைப் பார்க்கிறோம், நம்மைக் காக்கும் ஒரு வாயு.",
  "sw.l2":"காற்றுக்கு <b>அடுக்குகள்</b> உண்டு. எல்லா வானிலையும் நிகழும் மிகக் கீழ் அடுக்கில், மேலே செல்லச் செல்லக் காற்று குளிர்கிறது. மேல் அடுக்குகள் மீண்டும் சூடாகலாம்.",
  "sw.o2":"ஓசோன் சுமார் 15 முதல் 35 km உயரத்தில் உள்ளது. அது சூரியனின் <b>புற ஊதா</b> (UV) ஒளியில் பெரும்பகுதியை உறிஞ்சுகிறது; அந்த ஒளி வெயில் காயத்தையும் கண் பாதிப்பையும் ஏற்படுத்தும்.",
  "sw.at":"{h} km உயரத்தில் நீங்கள் இருக்கும் அடுக்கு: <b>{L}</b>.",
  "sw.atGround":"இது தரை மட்டம், இங்கே காற்று மிக அடர்த்தியானது.",
  "sw.atThin":"காற்று மிக மெல்லியதாக இருப்பதால் அங்கே நீங்கள் மூச்சுவிட முடியாது.",
  "sw.atLess":"காற்று தரையை விட மெல்லியதாக உள்ளது.",
  "sw.oIn":"எனவே நீங்கள் <b>ஓசோன் படலத்துக்குள்</b> இருக்கிறீர்கள். பழைய தெளிப்பான்களும் குளிர்சாதனப் பெட்டி வாயுக்களும் (CFC) அதை மெலிதாக்கின; ஓர் உலக ஒப்பந்தம் அவற்றைத் தடை செய்தது, இப்போது அது மெதுவாகச் சரியாகி வருகிறது.",
  "sw.oOut":"நீங்கள் ஓசோன் படலத்துக்கு (15 முதல் 35 km) வெளியே இருக்கிறீர்கள். பழைய தெளிப்பான்களின் CFC வாயுக்கள் அதை மெலிதாக்கின; இப்போது தடை உள்ளது, படலம் மெதுவாகச் சரியாகி வருகிறது.",
  "sw.l4":"மொத்தக் காற்றில் பாதி சுமார் 5.5 km க்குக் கீழே உள்ளது. அதனால்தான் மலை உச்சிகள் குளிராக உள்ளன, அங்கே காற்று மெல்லியதாக உள்ளது.",
  "sw.al1":"அட்சரேகை {lat}° இல் (நிலநடுக்கோட்டிலிருந்து எவ்வளவு தொலைவு), நண்பகல் சூரியன் சுமார் {s} W/m² (ஒவ்வொரு சதுர மீட்டருக்கும் வாட் திறன்) தருகிறது. தரை அதில் {Ap} % ஐத் திருப்பி அனுப்புகிறது.",
  "sw.al2":"<b>ஆல்பிடோ</b> என்பது ஒரு பரப்பு திருப்பி அனுப்பும் சூரிய ஒளியின் பங்கு. பனியும் மேகங்களும் அதிகம் திருப்புகின்றன; கடலும் காடும் பெரும்பகுதியை உறிஞ்சுகின்றன. துருவங்களுக்கு அருகே சூரிய ஒளி மெல்லியதாகப் பரவுகிறது.",
  "sw.al3":"உறிஞ்சியது = {s} × (1 − {A}) ≈ <b>{abs} W/m²</b>; மீதி {refl} W/m² திருப்பி அனுப்பப்படுகிறது.",
  "sw.al4":"எனவே நிலநடுக்கோடு துருவங்களை விட அதிகம் சூடாகிறது. அந்தச் சீரற்ற வெப்பம் காற்றுகளையும் கடல் நீரோட்டங்களையும் இயக்குகிறது.",
  "sw.h1":"ஒரு கோள் ஒரு விண்மீனைச் சுற்றி {d} AU தொலைவில் வலம் வருகிறது (AU: சூரியனிலிருந்து பூமியின் தொலைவு). அது <b>வாழத்தகு மண்டலத்தில்</b> உள்ளதா: மிகச் சூடும் இல்லை, மிகக் குளிரும் இல்லை?",
  "sw.h2":"விண்மீனுக்கு மிக அருகில் நீர் கொதித்து ஆவியாகிறது. மிகத் தொலைவில் அது உறைகிறது. இடையில் நீர் திரவமாக இருக்கிறது, நமக்குத் தெரிந்த உயிருக்குத் <b>திரவ நீர்</b> தேவை.",
  "sw.tryH":"முயன்று பாருங்கள்: உயர நகர்த்தியை நகர்த்தி, அடுக்கின் பெயரும் வெப்பநிலையும் மாறுவதைப் பாருங்கள்.",
  "sw.tryA":"முயன்று பாருங்கள்: ஆல்பிடோ நகர்த்தியை உயர்த்தி, உறிஞ்சப்படும் சூரிய ஒளி குறைவதைப் பாருங்கள்.",
  "sw.tryD":"முயன்று பாருங்கள்: தூர நகர்த்தியை நகர்த்தி, கோளின் மேலே உள்ள குறிப்பு மாறுவதைப் பாருங்கள்."
 },
 kn:{
  "name":"ಭೂಮಿ ಒಂದು ವ್ಯವಸ್ಥೆ: ಗೋಳಗಳು, ವಾತಾವರಣ, ಓಝೋನ್, ವಾಸಯೋಗ್ಯ ವಲಯ",
  "fsub":"T₀ = ಗಾಳಿಯಿಲ್ಲದ ಗ್ರಹದ ಸರಾಸರಿ ತಾಪಮಾನ, A = ಆಲ್ಬೆಡೊ (ಪ್ರತಿಫಲಿಸುವ ಬಿಸಿಲಿನ ಪಾಲು), d = ಸೂರ್ಯನಿಂದ ದೂರ ಖಗೋಳ ಮಾನದಲ್ಲಿ (ಭೂಮಿ = 1); ಭೂಮಿಯ ಹಸಿರುಮನೆ ಹೊದಿಕೆ ಸುಮಾರು 33 °C ಸೇರಿಸುತ್ತದೆ",
  "idea":"ಭೂಮಿ ನಾಲ್ಕು ಗೋಳಗಳ ವ್ಯವಸ್ಥೆ: ಶಿಲೆ (ಶಿಲಾಗೋಳ), ನೀರು (ಜಲಗೋಳ), ಗಾಳಿ (ವಾತಾವರಣ), ಜೀವ (ಜೀವಗೋಳ). ಸೂರ್ಯನ ಶಕ್ತಿ ಮತ್ತು ನೀರು, ಇಂಗಾಲದಂತಹ ವಸ್ತುಗಳು ಇವುಗಳ ನಡುವೆ ಹರಿಯುತ್ತವೆ. ಸೂರ್ಯನಿಂದ ಸರಿಯಾದ ದೂರ, ಹಸಿರುಮನೆ ಹೊದಿಕೆಯ ವಾತಾವರಣ ಮತ್ತು ಓಝೋನ್ ಕವಚ ನೀರನ್ನು ದ್ರವವಾಗಿರಿಸಿ ಜೀವವನ್ನು ಸಾಧ್ಯವಾಗಿಸುತ್ತವೆ.",
  "p.d":"ಸೂರ್ಯನಿಂದ ದೂರ","p.A":"ಆಲ್ಬೆಡೊ A (ಪ್ರತಿಫಲನ ಪಾಲು)","p.h":"ನೆಲದಿಂದ ಎತ್ತರ","p.lat":"ಅಕ್ಷಾಂಶ",
  "ex.spheres":"🌍 ಒಟ್ಟಿಗೆ ಕೆಲಸ ಮಾಡುವ ನಾಲ್ಕು ಗೋಳಗಳು","ex.layers":"🎈 ವಾತಾವರಣದ ಪದರಗಳು","ex.ozone":"🛡️ ಓಝೋನ್ ಪದರ ಮತ್ತು ಓಝೋನ್ ರಂಧ್ರ","ex.albedo":"❄️ ಆಲ್ಬೆಡೊ ಮತ್ತು ಅಸಮ ಕಾಯುವಿಕೆ","ex.habitable":"🪐 ವಾಸಯೋಗ್ಯ ವಲಯ",
  "v.T0":"ಗಾಳಿಯಿಲ್ಲದೆ ಸರಾಸರಿ T₀","v.Tg":"ಭೂಮಿಯಂತಹ ಹೊದಿಕೆಯೊಂದಿಗೆ","v.Th":"ಆ ಎತ್ತರದಲ್ಲಿ ಗಾಳಿಯ ತಾಪ","v.p":"ಅಲ್ಲಿ ವಾಯುಭಾರ","v.abs":"{lat}° ನಲ್ಲಿ ಹೀರಿದ ಬಿಸಿಲು",
  "ly.tro":"ಪರಿವರ್ತನಾಗೋಳ","ly.str":"ಸ್ತರಗೋಳ","ly.mes":"ಮಧ್ಯಗೋಳ","ly.the":"ಉಷ್ಣಗೋಳ",
  "t1":"{d} ಖಗೋಳ ಮಾನ ದೂರದಲ್ಲಿ, ಆಲ್ಬೆಡೊ {A} ಇರುವ ಗಾಳಿಯಿಲ್ಲದ ಗ್ರಹದ ಸರಾಸರಿ {T0} °C; ಭೂಮಿಯಂತಹ ಹಸಿರುಮನೆ ಹೊದಿಕೆ ಅದನ್ನು ಸುಮಾರು {T} °C ಗೆ ಏರಿಸುತ್ತದೆ. {h} km ನಲ್ಲಿ ಗಾಳಿ {Th} °C, {p} kPa ({L}).",
  "t1a":"{h} km ನಲ್ಲಿ ನೀವು {L} ದಲ್ಲಿದ್ದೀರಿ: ಗಾಳಿ {Th} °C, ಒತ್ತಡ {p} kPa (ಸಮುದ್ರ ಮಟ್ಟದಲ್ಲಿ 101.3 kPa).",
  "t1b":"ಅಕ್ಷಾಂಶ {lat}° ನಲ್ಲಿ ಮಧ್ಯಾಹ್ನದ ಸೂರ್ಯ ಸುಮಾರು {s} W/m² ನೀಡುತ್ತಾನೆ; ಆಲ್ಬೆಡೊ {A} ಇರುವ ಮೇಲ್ಮೈ {a} W/m² ಹೀರಿ ಉಳಿದದ್ದನ್ನು ಪ್ರತಿಫಲಿಸುತ್ತದೆ.",
  "t2.spheres":"ವ್ಯವಸ್ಥೆ ಏಕೆ: ಗೋಳಗಳು ನಿರಂತರವಾಗಿ ಶಕ್ತಿ ಮತ್ತು ವಸ್ತುವನ್ನು ವಿನಿಮಯ ಮಾಡುತ್ತವೆ. ಮಳೆ (ಜಲಗೋಳ) ಶಿಲೆಯನ್ನು (ಶಿಲಾಗೋಳ) ಸವೆಸಿ ಮಣ್ಣಾಗಿಸುತ್ತದೆ; ಸಸ್ಯಗಳು (ಜೀವಗೋಳ) ಗಾಳಿಯಿಂದ CO₂ ತೆಗೆದುಕೊಂಡು O₂ ನೀಡುತ್ತವೆ; ಜ್ವಾಲಾಮುಖಿಗಳು ವಾತಾವರಣಕ್ಕೆ ಅನಿಲ ಸೇರಿಸುತ್ತವೆ; ಆವಿಯಾಗುವಿಕೆ ನೀರನ್ನು ಗಾಳಿಗೆ ಎತ್ತುತ್ತದೆ.",
  "t3.spheres":"ಕೇಳಿ: ಕಾಡ್ಗಿಚ್ಚು ಅಥವಾ ಪ್ರವಾಹದಂತಹ ಒಂದು ಘಟನೆ ಆರಿಸಿ. ಅದು ಯಾವ ಗೋಳಗಳನ್ನು ಹೇಗೆ ಬದಲಾಯಿಸುತ್ತದೆ?",
  "t4.spheres":"ನಾಲ್ಕೂ ಗೋಳಗಳು ಸೇರುವ ಸ್ಥಳ ಮಣ್ಣು: ಶಿಥಿಲಗೊಂಡ ಶಿಲೆ, ನೀರು, ರಂಧ್ರಗಳಲ್ಲಿ ಗಾಳಿ, ಜೀವಿಗಳು.",
  "t2.layers":"ಪದರಗಳು ಏಕೆ: ಎತ್ತರದೊಂದಿಗೆ ತಾಪ ಬದಲಾಗುತ್ತದೆ. ಪರಿವರ್ತನಾಗೋಳದಲ್ಲಿ ಗಾಳಿ ಪ್ರತಿ km ಗೆ ಸುಮಾರು 6.5 °C ತಣ್ಣಗಾಗುತ್ತದೆ, ಎಲ್ಲ ಹವಾಮಾನವೂ ಅಲ್ಲೇ. ಸ್ತರಗೋಳದ ಓಝೋನ್ ನೇರಳಾತೀತ ಬೆಳಕನ್ನು ಹೀರುವುದರಿಂದ ಅದು ಬಿಸಿಯಾಗುತ್ತದೆ; ವಿಮಾನಗಳು ಅದರ ತಳದ ಬಳಿ ಹಾರುತ್ತವೆ.",
  "t3.layers":"ಕೇಳಿ: ಪರ್ವತ ಶಿಖರಗಳು ಸೂರ್ಯನಿಗೆ ಹತ್ತಿರವಿದ್ದರೂ ಏಕೆ ತಂಪಾಗಿರುತ್ತವೆ? (ಗಾಳಿ ನೆಲದಿಂದ ಬಿಸಿಯಾಗುತ್ತದೆ, ಮೇಲೇರಿದಂತೆ ವಿರಳವಾಗಿ ತಣ್ಣಗಾಗುತ್ತದೆ.)",
  "t4.layers":"ಒಟ್ಟು ಗಾಳಿಯ ಅರ್ಧ ಭಾಗ ಸುಮಾರು 5.5 km ಕೆಳಗಿದೆ. ಉಲ್ಕೆಗಳು ಮಧ್ಯಗೋಳದಲ್ಲಿ ಉರಿಯುತ್ತವೆ; ಧ್ರುವಪ್ರಭೆ ಹೊಳೆಯುತ್ತದೆ ಮತ್ತು ಅಂತರರಾಷ್ಟ್ರೀಯ ಬಾಹ್ಯಾಕಾಶ ನಿಲ್ದಾಣ ಉಷ್ಣಗೋಳದಲ್ಲಿ ಸುತ್ತುತ್ತದೆ.",
  "t2.ozone":"ಸ್ತರಗೋಳದ ಓಝೋನ್ (O₃) ಸೂರ್ಯನ ಹಾನಿಕಾರಕ ನೇರಳಾತೀತ (UV) ಬೆಳಕಿನ ಹೆಚ್ಚಿನ ಭಾಗವನ್ನು ಹೀರುತ್ತದೆ; ಆ ಬೆಳಕು ಬಿಸಿಲುಸುಡು, ಚರ್ಮದ ಕ್ಯಾನ್ಸರ್, ಕಣ್ಣಿನ ಹಾನಿ ಉಂಟುಮಾಡಿ ಬೆಳೆಗಳು ಮತ್ತು ಪ್ಲವಕಗಳಿಗೆ ಹಾನಿ ಮಾಡುತ್ತದೆ.",
  "t3.ozone":"ಕೇಳಿ: ಹಳೆಯ ಫ್ರಿಜ್ ಮತ್ತು ಸ್ಪ್ರೇಗಳ ಕ್ಲೋರೋಫ್ಲೋರೋಕಾರ್ಬನ್‌ಗಳು (ಸಿಎಫ್‌ಸಿ) ಮೇಲೇರಿ ಓಝೋನ್ ನಾಶಮಾಡುವ ಕ್ಲೋರಿನ್ ಬಿಡುಗಡೆ ಮಾಡಿದವು. ಹಾನಿ ವಸಂತದಲ್ಲಿ ಅಂಟಾರ್ಕ್ಟಿಕಾದ ಮೇಲೆ ಹೆಚ್ಚು ಏಕೆ ಕಂಡಿತು?",
  "t4.ozone":"ಎಲ್ಲ ದೇಶಗಳೂ ಸಹಿ ಮಾಡಿದ ಮಾಂಟ್ರಿಯಲ್ ಒಪ್ಪಂದ (1987) ಸಿಎಫ್‌ಸಿಗಳನ್ನು ಹಂತಹಂತವಾಗಿ ನಿಲ್ಲಿಸಿತು. ಓಝೋನ್ ಪದರ ನಿಧಾನವಾಗಿ ಚೇತರಿಸಿಕೊಳ್ಳುತ್ತಿದ್ದು ಈ ಶತಮಾನದ ಮಧ್ಯದ ವೇಳೆಗೆ ಸರಿಯಾಗುವ ನಿರೀಕ್ಷೆಯಿದೆ: ಜಾಗತಿಕ ಪರಿಸರ ಯಶಸ್ಸು.",
  "t2.albedo":"ಅಸಮ ಕಾಯುವಿಕೆ ಏಕೆ: ಸಮಭಾಜಕದ ಬಳಿ ಬಿಸಿಲು ಬಹುತೇಕ ನೇರವಾಗಿ ಬೀಳುತ್ತದೆ, ಅದೇ ಕಿರಣಪುಂಜ ಸಣ್ಣ ಪ್ರದೇಶದ ಮೇಲೆ ಬೀಳುತ್ತದೆ; ಧ್ರುವಗಳ ಬಳಿ ಅದು ದೊಡ್ಡ ಪ್ರದೇಶಕ್ಕೆ ಹರಡುತ್ತದೆ. ಹೊಳೆಯುವ ಮೇಲ್ಮೈಗಳು (ಹಿಮ, ಮೋಡ) ಕಪ್ಪು ಮೇಲ್ಮೈಗಳಿಗಿಂತ (ಸಾಗರ, ಕಾಡು) ಹೆಚ್ಚು ಪ್ರತಿಫಲಿಸುತ್ತವೆ.",
  "t3.albedo":"ಕೇಳಿ: ಹೊಳೆಯುವ ಸಮುದ್ರ ಮಂಜುಗಡ್ಡೆ ಕರಗಿ ಕಪ್ಪು ಸಾಗರ ಹೊರಬಂದರೆ ಭೂಮಿ ಹೆಚ್ಚು ಬಿಸಿಲು ಹೀರುತ್ತದೆಯೇ, ಕಡಿಮೆಯೇ? ಮುಂದೆ ಏನಾಗುತ್ತದೆ?",
  "t4.albedo":"ಭೂಮಿ ಒಟ್ಟಾರೆ ಸುಮಾರು 30 % ಬಿಸಿಲನ್ನು ಪ್ರತಿಫಲಿಸುತ್ತದೆ (ಆಲ್ಬೆಡೊ 0.3). ಸಮಭಾಜಕ ಮತ್ತು ಧ್ರುವಗಳ ನಡುವಿನ ಅಸಮ ಕಾಯುವಿಕೆಯೇ ಮಾರುತಗಳು ಮತ್ತು ಸಾಗರ ಪ್ರವಾಹಗಳನ್ನು ನಡೆಸುತ್ತದೆ.",
  "t2.habitable":"ದೂರ ಏಕೆ ಮುಖ್ಯ: ಸೂರ್ಯನ ಹತ್ತಿರದ ಗ್ರಹಕ್ಕೆ ಹೆಚ್ಚು ಶಕ್ತಿ ಸಿಕ್ಕು ಬಿಸಿಯಾಗುತ್ತದೆ; ದೂರದಲ್ಲಿ ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ. ಮೇಲ್ಮೈಯಲ್ಲಿ ದ್ರವ ನೀರು ಇರಬಲ್ಲ ಪಟ್ಟಿಯೇ ವಾಸಯೋಗ್ಯ ವಲಯ.",
  "t3.habitable":"ಕೇಳಿ: ಶುಕ್ರ ಗಾತ್ರದಲ್ಲಿ ಭೂಮಿಯಂತೆಯೇ, ಆದರೆ ಸರಾಸರಿ ತಾಪ ಸುಮಾರು 465 °C. ದೂರವಲ್ಲದೆ ಇನ್ನೇನು ಗ್ರಹ ವಾಸಯೋಗ್ಯವೇ ಎಂದು ನಿರ್ಧರಿಸುತ್ತದೆ? (ಅದರ ವಾತಾವರಣ ಮತ್ತು ಹಸಿರುಮನೆ ಹೊದಿಕೆ.)",
  "t4.habitable":"ಭೂಮಿ ವಿಶೇಷ: ದ್ರವ ನೀರು, ಓಝೋನ್ ಪದರದೊಂದಿಗೆ ರಕ್ಷಿಸುವ ವಾತಾವರಣ, ಕಾಂತಕ್ಷೇತ್ರ ಮತ್ತು ಸ್ಥಿರ ವಾಯುಗುಣ. ಖಗೋಳಶಾಸ್ತ್ರಜ್ಞರು ಬೇರೆ ನಕ್ಷತ್ರಗಳ ವಾಸಯೋಗ್ಯ ವಲಯಗಳಲ್ಲಿ ಗ್ರಹಗಳನ್ನು ಹುಡುಕುತ್ತಿದ್ದಾರೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಸೂರ್ಯನಿಂದ {d} ಖಗೋಳ ಮಾನ ದೂರದಲ್ಲಿ, ಆಲ್ಬೆಡೊ {A} ಇರುವ ಗ್ರಹ. ಗಾಳಿಯಿಲ್ಲದೆ ಅದರ ಸರಾಸರಿ ತಾಪ, ಭೂಮಿಯಂತಹ ಹೊದಿಕೆಯೊಂದಿಗೆ (+33 °C) ತಾಪ ಮತ್ತು ಭೂಮಿಯಲ್ಲಿ {h} km ಎತ್ತರದಲ್ಲಿ ವಾಯುಭಾರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1b":"ಹೊದಿಕೆಯೊಂದಿಗೆ: {t0} + 33 = {t} °C","a1":"T₀ = {t0} °C, ಹೊದಿಕೆಯೊಂದಿಗೆ ಸುಮಾರು {t} °C, {p} kPa",
  "q2":"{I} W/m² ಬಿಸಿಲು ಆಲ್ಬೆಡೊ {A} ಇರುವ {s} ಮೇಲೆ ಬೀಳುತ್ತದೆ. ಎಷ್ಟು ಹೀರಲ್ಪಡುತ್ತದೆ?",
  "s2a":"ಪ್ರತಿಫಲನ = {I} × {A} = {r} W/m²","s2b":"ಹೀರುವಿಕೆ = {I} − {r} = {a} W/m²",
  "q3":"ಪ್ರತಿ ಸುಮಾರು 5.5 km ಎತ್ತರಕ್ಕೆ ವಾಯುಭಾರ ಅರ್ಧವಾಗುತ್ತದೆ. {h} km ನಲ್ಲಿ ಸಮುದ್ರ ಮಟ್ಟದ ಒತ್ತಡದ ಎಷ್ಟು ಪಾಲು ಉಳಿಯುತ್ತದೆ?",
  "s3a":"{h} km ÷ 5.5 km = {n} ಬಾರಿ ಅರ್ಧ","a3":"ಸಮುದ್ರ ಮಟ್ಟದ ಒತ್ತಡದ ಸುಮಾರು {f} %",
  "q4":"ಪರಿವರ್ತನಾಗೋಳದಲ್ಲಿ ಗಾಳಿ ಪ್ರತಿ km ಗೆ ಸುಮಾರು 6.5 °C ತಣ್ಣಗಾಗುತ್ತದೆ. ನೆಲದಲ್ಲಿ {T} °C ಇದೆ. {h} km ಮೇಲೆ ತಾಪ ಎಷ್ಟು?",
  "s4a":"ಇಳಿಕೆ = 6.5 × {h} = {d} °C",
  "c.oz":"ಓಝೋನ್ ಪದರ 15–35 km","c.uv":"ಸೂರ್ಯನ ನೇರಳಾತೀತ ಕಿರಣ","c.cfc":"ಸಿಎಫ್‌ಸಿ ಮೇಲೇರುತ್ತವೆ","c.hole":"ಓಝೋನ್ ರಂಧ್ರ (ಧ್ರುವ ವಸಂತ)","c.tprof":"ಎತ್ತರದೊಂದಿಗೆ ತಾಪ",
  "c.snow":"ಹಿಮ","c.sea":"ಸಾಗರ","c.forest":"ಕಾಡು","c.desert":"ಮರುಭೂಮಿ","c.lat":"ಅಕ್ಷಾಂಶ {l}°: ಕಿರಣಪುಂಜ ಹರಡುತ್ತದೆ","c.sunin":"ಬರುವ ಬಿಸಿಲು: {s} W/m²","c.absb":"ಹೀರುವಿಕೆ: {a} W/m²","c.refl":"ಪ್ರತಿಫಲನ: {r} W/m²",
  "c.uneven":"ಕೆಳಗಿನ ಸೂರ್ಯ = ಶಕ್ತಿ ಹರಡುವಿಕೆ","c.zone":"ವಾಸಯೋಗ್ಯ ವಲಯ","c.ve":"ಶುಕ್ರ","c.ea":"ಭೂಮಿ","c.ma":"ಮಂಗಳ","c.ok":"ದ್ರವ ನೀರು ಸಾಧ್ಯ","c.hot":"ಅತಿ ಬಿಸಿ","c.cold":"ಅತಿ ಚಳಿ",
  "c.noair":"ಗಾಳಿಯಿಲ್ಲದೆ: {t} °C","c.blank":"ಹೊದಿಕೆಯೊಂದಿಗೆ: {t} °C","c.water":"ನೀರು 0 ರಿಂದ 100 °C ನಡುವೆ ದ್ರವ",
  "c.atmo":"ವಾತಾವರಣ (ಗಾಳಿ)","c.hydro":"ಜಲಗೋಳ (ನೀರು)","c.geo":"ಶಿಲಾಗೋಳ (ಶಿಲೆ, ಮಣ್ಣು)","c.bio":"ಜೀವಗೋಳ (ಜೀವ)","c.i1":"ಮಳೆ ಶಿಲೆ ಸವೆಸುತ್ತದೆ","c.i2":"ಸಸ್ಯಗಳು O₂ ನೀಡುತ್ತವೆ","c.i3":"ಜ್ವಾಲಾಮುಖಿ ಅನಿಲಗಳು","c.i4":"ಆವಿಯಾಗುವಿಕೆ",
  "c.system":"ಸೂರ್ಯನ ಶಕ್ತಿ ಚಕ್ರಗಳನ್ನು ನಡೆಸುತ್ತದೆ",
  "sw.temp":"ಗಾಳಿ ಇಲ್ಲದಿದ್ದರೆ, ಸೂರ್ಯನಿಂದ {d} AU ದೂರದಲ್ಲಿದ್ದು ಸೂರ್ಯನ ಬೆಳಕಿನ {Ap} % ಪ್ರತಿಫಲಿಸುವ ಗ್ರಹದ ಸರಾಸರಿ ತಾಪಮಾನ {T0} °C. ಭೂಮಿಯಂತಹ ಗಾಳಿಯ ಶಾಖದ ಪದರ ಸುಮಾರು 33 ಸೇರಿಸುತ್ತದೆ: {T0} + 33 = <b>{Tg} °C</b>.",
  "sw.wLiquid":"ಇದು 0 ಮತ್ತು 100 °C ನಡುವೆ ಇದೆ, ಆದ್ದರಿಂದ ನೀರು <b>ದ್ರವವಾಗಿ</b> ಉಳಿಯುತ್ತದೆ: ಜೀವ ಸಾಧ್ಯ.",
  "sw.wBoil":"ಇದು 100 °C ಅಥವಾ ಹೆಚ್ಚು: ನೀರು <b>ಕುದಿದು ಆವಿಯಾಗುತ್ತದೆ</b>.",
  "sw.wFreeze":"ಇದು 0 °C ಗಿಂತ ಕಡಿಮೆ: ನೀರು <b>ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ</b>.",
  "sw.s1":"ಭೂಮಿಯನ್ನು ನಾಲ್ಕು ಭಾಗಗಳಿರುವ ಒಂದು ದೊಡ್ಡ ಯಂತ್ರದಂತೆ ನೋಡಿ: ಶಿಲೆ, ನೀರು, ಗಾಳಿ ಮತ್ತು ಜೀವ.",
  "sw.s2":"ಇವನ್ನು <b>ಗೋಳಗಳು</b> ಎನ್ನುತ್ತಾರೆ: ಶಿಲಾಗೋಳ (ಶಿಲೆ), ಜಲಗೋಳ (ನೀರು), ವಾತಾವರಣ (ಗಾಳಿ) ಮತ್ತು ಜೀವಗೋಳ (ಜೀವ). ಸೂರ್ಯನ ಶಕ್ತಿ, ನೀರು ಮತ್ತು ಇಂಗಾಲ ಇವುಗಳ ನಡುವೆ ಚಲಿಸುತ್ತಲೇ ಇರುತ್ತವೆ.",
  "sw.s3":"ಉದಾಹರಣೆ: ಮಳೆ (ನೀರು) ಶಿಲೆಯನ್ನು ಸವೆಸಿ ಮಣ್ಣಾಗಿಸುತ್ತದೆ; ಸಸ್ಯಗಳು (ಜೀವ) ಗಾಳಿಯಿಂದ ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ತೆಗೆದುಕೊಂಡು ಆಮ್ಲಜನಕ ಬಿಡುತ್ತವೆ.",
  "sw.l1":"ಒಂದು ಹವಾಮಾನ ಬಲೂನ್ ನೆಲದಿಂದ {h} km (ಕಿಲೋಮೀಟರ್) ಮೇಲೇರುತ್ತದೆ. ಅಲ್ಲಿ ಗಾಳಿ {Th} °C, ವಾಯುಭಾರ {pr} kPa (ಸಮುದ್ರ ಮಟ್ಟದಲ್ಲಿ 101.3 kPa).",
  "sw.o1":"ಧ್ರುವಗಳ ಮೇಲೆ ತುಂಬಾ ಎತ್ತರದಲ್ಲಿ, {h} km ಎತ್ತರದಲ್ಲಿ, ಗಾಳಿ {Th} °C. ಇಲ್ಲಿ ನಾವು <b>ಓಝೋನ್</b> ಪದರವನ್ನು ನೋಡುತ್ತೇವೆ, ನಮ್ಮನ್ನು ರಕ್ಷಿಸುವ ಒಂದು ಅನಿಲ.",
  "sw.l2":"ಗಾಳಿಗೆ <b>ಪದರಗಳು</b> ಇವೆ. ಎಲ್ಲಾ ಹವಾಮಾನ ನಡೆಯುವ ಅತಿ ಕೆಳಗಿನ ಪದರದಲ್ಲಿ, ಮೇಲೆ ಹೋದಂತೆ ಗಾಳಿ ತಣ್ಣಗಾಗುತ್ತದೆ. ಮೇಲಿನ ಪದರಗಳು ಮತ್ತೆ ಬಿಸಿಯಾಗಬಹುದು.",
  "sw.o2":"ಓಝೋನ್ ಸುಮಾರು 15 ರಿಂದ 35 km ಎತ್ತರದಲ್ಲಿದೆ. ಅದು ಸೂರ್ಯನ <b>ನೇರಳಾತೀತ</b> (UV) ಬೆಳಕಿನ ಹೆಚ್ಚಿನ ಭಾಗವನ್ನು ಹೀರುತ್ತದೆ; ಆ ಬೆಳಕು ಬಿಸಿಲಿನ ಸುಟ್ಟಗಾಯ ಮತ್ತು ಕಣ್ಣಿನ ಹಾನಿ ಉಂಟುಮಾಡುತ್ತದೆ.",
  "sw.at":"{h} km ಎತ್ತರದಲ್ಲಿ ನೀವು ಇರುವ ಪದರ: <b>{L}</b>.",
  "sw.atGround":"ಇದು ನೆಲದ ಮಟ್ಟ, ಇಲ್ಲಿ ಗಾಳಿ ಅತಿ ದಟ್ಟವಾಗಿರುತ್ತದೆ.",
  "sw.atThin":"ಗಾಳಿ ಎಷ್ಟು ತೆಳುವಾಗಿದೆಯೆಂದರೆ ಅಲ್ಲಿ ನೀವು ಉಸಿರಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  "sw.atLess":"ಗಾಳಿ ನೆಲಕ್ಕಿಂತ ತೆಳುವಾಗಿದೆ.",
  "sw.oIn":"ಆದ್ದರಿಂದ ನೀವು <b>ಓಝೋನ್ ಪದರದ</b> ಒಳಗಿದ್ದೀರಿ. ಹಳೆಯ ಸ್ಪ್ರೇಗಳು ಮತ್ತು ಫ್ರಿಜ್ ಅನಿಲಗಳು (CFC) ಅದನ್ನು ತೆಳುವಾಗಿಸಿದವು; ಒಂದು ವಿಶ್ವ ಒಪ್ಪಂದ ಅವನ್ನು ನಿಷೇಧಿಸಿತು, ಈಗ ಅದು ನಿಧಾನವಾಗಿ ಸರಿಯಾಗುತ್ತಿದೆ.",
  "sw.oOut":"ನೀವು ಓಝೋನ್ ಪದರದ (15 ರಿಂದ 35 km) ಹೊರಗಿದ್ದೀರಿ. ಹಳೆಯ ಸ್ಪ್ರೇಗಳ CFC ಅನಿಲಗಳು ಅದನ್ನು ತೆಳುವಾಗಿಸಿದವು; ಈಗ ನಿಷೇಧವಿದೆ, ಪದರ ನಿಧಾನವಾಗಿ ಸರಿಯಾಗುತ್ತಿದೆ.",
  "sw.l4":"ಒಟ್ಟು ಗಾಳಿಯ ಅರ್ಧ ಭಾಗ ಸುಮಾರು 5.5 km ಗಿಂತ ಕೆಳಗಿದೆ. ಅದಕ್ಕೇ ಬೆಟ್ಟದ ತುದಿಗಳು ತಣ್ಣಗಿರುತ್ತವೆ, ಅಲ್ಲಿ ಗಾಳಿ ತೆಳುವಾಗಿರುತ್ತದೆ.",
  "sw.al1":"ಅಕ್ಷಾಂಶ {lat}° ನಲ್ಲಿ (ಸಮಭಾಜಕ ವೃತ್ತದಿಂದ ಎಷ್ಟು ದೂರ), ಮಧ್ಯಾಹ್ನದ ಸೂರ್ಯ ಸುಮಾರು {s} W/m² (ಪ್ರತಿ ಚದರ ಮೀಟರ್‌ಗೆ ವ್ಯಾಟ್ ಸಾಮರ್ಥ್ಯ) ಕೊಡುತ್ತಾನೆ. ನೆಲ ಅದರ {Ap} % ಪ್ರತಿಫಲಿಸುತ್ತದೆ.",
  "sw.al2":"<b>ಆಲ್ಬಿಡೋ</b> ಎಂದರೆ ಒಂದು ಮೇಲ್ಮೈ ಹಿಂದಕ್ಕೆ ಕಳುಹಿಸುವ ಸೂರ್ಯನ ಬೆಳಕಿನ ಪಾಲು. ಹಿಮ ಮತ್ತು ಮೋಡಗಳು ಹೆಚ್ಚು ಪ್ರತಿಫಲಿಸುತ್ತವೆ; ಸಮುದ್ರ ಮತ್ತು ಕಾಡು ಹೆಚ್ಚಿನದನ್ನು ಹೀರುತ್ತವೆ. ಧ್ರುವಗಳ ಹತ್ತಿರ ಸೂರ್ಯನ ಬೆಳಕು ತೆಳುವಾಗಿ ಹರಡುತ್ತದೆ ಕೂಡ.",
  "sw.al3":"ಹೀರಿದ್ದು = {s} × (1 − {A}) ≈ <b>{abs} W/m²</b>; ಉಳಿದ {refl} W/m² ಪ್ರತಿಫಲಿಸುತ್ತದೆ.",
  "sw.al4":"ಆದ್ದರಿಂದ ಸಮಭಾಜಕ ವೃತ್ತ ಧ್ರುವಗಳಿಗಿಂತ ಹೆಚ್ಚು ಬಿಸಿಯಾಗುತ್ತದೆ. ಆ ಅಸಮಾನ ಬಿಸಿ ಗಾಳಿಗಳನ್ನೂ ಸಮುದ್ರದ ಪ್ರವಾಹಗಳನ್ನೂ ನಡೆಸುತ್ತದೆ.",
  "sw.h1":"ಒಂದು ಗ್ರಹ ಒಂದು ನಕ್ಷತ್ರವನ್ನು {d} AU ದೂರದಲ್ಲಿ ಸುತ್ತುತ್ತದೆ (AU: ಸೂರ್ಯನಿಂದ ಭೂಮಿಯ ದೂರ). ಅದು <b>ವಾಸಯೋಗ್ಯ ವಲಯದಲ್ಲಿ</b> ಇದೆಯೇ: ತುಂಬಾ ಬಿಸಿಯೂ ಅಲ್ಲ, ತುಂಬಾ ತಣ್ಣಗೂ ಅಲ್ಲ?",
  "sw.h2":"ನಕ್ಷತ್ರಕ್ಕೆ ತುಂಬಾ ಹತ್ತಿರವಾದರೆ ನೀರು ಕುದಿದು ಆವಿಯಾಗುತ್ತದೆ. ತುಂಬಾ ದೂರವಾದರೆ ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ. ನಡುವೆ ನೀರು ದ್ರವವಾಗಿರುತ್ತದೆ, ನಮಗೆ ತಿಳಿದಿರುವ ಜೀವಕ್ಕೆ <b>ದ್ರವ ನೀರು</b> ಬೇಕು.",
  "sw.tryH":"ಪ್ರಯತ್ನಿಸಿ: ಎತ್ತರದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಪದರದ ಹೆಸರು ಮತ್ತು ತಾಪಮಾನ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "sw.tryA":"ಪ್ರಯತ್ನಿಸಿ: ಆಲ್ಬಿಡೋ ಸ್ಲೈಡರ್ ಹೆಚ್ಚಿಸಿ, ಹೀರಿದ ಸೂರ್ಯನ ಬೆಳಕು ಕಡಿಮೆಯಾಗುವುದನ್ನು ನೋಡಿ.",
  "sw.tryD":"ಪ್ರಯತ್ನಿಸಿ: ದೂರದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಗ್ರಹದ ಮೇಲಿನ ಲೇಬಲ್ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ."
 }
},
kw:{
  en:{law:["earth as a system","earth's spheres","four spheres","geosphere","hydrosphere","biosphere","layers of the atmosphere","atmosphere layers","troposphere","stratosphere","ozone layer","albedo","uneven heating","habitable zone","goldilocks"],
    ex:{spheres:["spheres","geosphere","hydrosphere","biosphere","lithosphere","interact"],layers:["layers of the atmosphere","atmosphere layers","troposphere","stratosphere","mesosphere","thermosphere","weather balloon"],
      ozone:["ozone layer","ozone shield","uv","ultraviolet","montreal"],albedo:["albedo","uneven heating","reflect sunlight","snow and ice"],habitable:["habitable","goldilocks","liquid water","life on other planets"]},
    param:{h:["height"],A:["albedo"]},ey:["earth as a system","earth's spheres","four spheres","geosphere","hydrosphere","biosphere","atmosphere","troposphere","stratosphere","ozone layer","albedo","uneven heating","habitable zone","goldilocks"]},
  es:{law:["la tierra como sistema","esferas de la tierra","geosfera","hidrosfera","biosfera","capas de la atmósfera","troposfera","estratosfera","capa de ozono","albedo","calentamiento desigual","zona habitable"],
    ex:{spheres:["esferas","geosfera","hidrosfera","biosfera","litosfera"],layers:["capas de la atmósfera","troposfera","estratosfera","mesosfera","termosfera","globo sonda"],ozone:["capa de ozono","ultravioleta","montreal"],albedo:["albedo","calentamiento desigual","reflejan"],habitable:["habitable","ricitos de oro","agua líquida"]},
    ey:["la tierra como sistema","geosfera","hidrosfera","biosfera","atmósfera","capa de ozono","albedo","zona habitable"]},
  hi:{law:["पृथ्वी एक तंत्र","पृथ्वी के मंडल","स्थलमंडल","जलमंडल","जैवमंडल","वायुमंडल की परत","क्षोभमंडल","समतापमंडल","ओज़ोन परत","ओजोन परत","ऐल्बिडो","असमान तापन","रहने योग्य क्षेत्र"],
    ex:{spheres:["स्थलमंडल","जलमंडल","जैवमंडल"],layers:["वायुमंडल की परत","क्षोभमंडल","समतापमंडल","मध्यमंडल","तापमंडल","मौसम गुब्बारा"],ozone:["ओज़ोन","ओजोन","पराबैंगनी"],albedo:["ऐल्बिडो","असमान तापन","परावर्तन"],habitable:["रहने योग्य","द्रव जल","जीवन योग्य"]},
    ey:["पृथ्वी के मंडल","स्थलमंडल","जलमंडल","जैवमंडल","ओज़ोन परत","ओजोन परत","ऐल्बिडो","रहने योग्य क्षेत्र"]},
  te:{law:["భూమి ఒక వ్యవస్థ","భూమి ఆవరణాలు","శిలావరణ","జలావరణ","జీవావరణ","వాతావరణ పొర","ట్రోపోఆవరణ","స్ట్రాటోఆవరణ","ఓజోన్ పొర","ఆల్బిడో","అసమాన వేడెక్క","నివాసయోగ్య మండల"],
    ex:{spheres:["ఆవరణాలు","శిలావరణ","జలావరణ","జీవావరణ"],layers:["వాతావరణ పొర","ట్రోపోఆవరణ","స్ట్రాటోఆవరణ","మీసోఆవరణ","థర్మోఆవరణ"],ozone:["ఓజోన్","అతినీలలోహిత"],albedo:["ఆల్బిడో","అసమాన వేడెక్క","పరావర్తన"],habitable:["నివాసయోగ్య","ద్రవ నీరు"]},
    ey:["భూమి ఆవరణాలు","శిలావరణ","జలావరణ","జీవావరణ","వాతావరణ పొర","ఓజోన్ పొర","ఆల్బిడో","నివాసయోగ్య"]},
  ta:{law:["பூமி ஓர் அமைப்பு","பூமியின் கோளங்கள்","நிலக்கோள","நீர்க்கோள","உயிர்க்கோள","வளிமண்டல அடுக்கு","அடிவளிமண்டல","படைமண்டல","ஓசோன் படல","ஆல்பிடோ","சமமற்ற வெப்ப","வாழத்தகு மண்டல"],
    ex:{spheres:["கோளங்கள்","நிலக்கோள","நீர்க்கோள","உயிர்க்கோள"],layers:["வளிமண்டல அடுக்கு","அடிவளிமண்டல","படைமண்டல","இடைமண்டல"],ozone:["ஓசோன்","புற ஊதா"],albedo:["ஆல்பிடோ","சமமற்ற வெப்ப","எதிரொளிப்பு"],habitable:["வாழத்தகு","திரவ நீர்"]},
    ey:["பூமியின் கோளங்கள்","நிலக்கோள","நீர்க்கோள","உயிர்க்கோள","வளிமண்டல அடுக்கு","ஓசோன் படல","ஆல்பிடோ","வாழத்தகு"]},
  kn:{law:["ಭೂಮಿ ಒಂದು ವ್ಯವಸ್ಥೆ","ಭೂಮಿಯ ಗೋಳಗಳು","ಶಿಲಾಗೋಳ","ಜಲಗೋಳ","ಜೀವಗೋಳ","ವಾತಾವರಣದ ಪದರ","ಪರಿವರ್ತನಾಗೋಳ","ಸ್ತರಗೋಳ","ಓಝೋನ್ ಪದರ","ಆಲ್ಬೆಡೊ","ಅಸಮ ಕಾಯುವಿಕೆ","ವಾಸಯೋಗ್ಯ ವಲಯ"],
    ex:{spheres:["ಗೋಳಗಳು","ಶಿಲಾಗೋಳ","ಜಲಗೋಳ","ಜೀವಗೋಳ"],layers:["ವಾತಾವರಣದ ಪದರ","ಪರಿವರ್ತನಾಗೋಳ","ಸ್ತರಗೋಳ","ಮಧ್ಯಗೋಳ"],ozone:["ಓಝೋನ್","ನೇರಳಾತೀತ"],albedo:["ಆಲ್ಬೆಡೊ","ಅಸಮ ಕಾಯುವಿಕೆ","ಪ್ರತಿಫಲನ"],habitable:["ವಾಸಯೋಗ್ಯ","ದ್ರವ ನೀರು"]},
    ey:["ಭೂಮಿಯ ಗೋಳಗಳು","ಶಿಲಾಗೋಳ","ಜಲಗೋಳ","ಜೀವಗೋಳ","ವಾತಾವರಣದ ಪದರ","ಓಝೋನ್ ಪದರ","ಆಲ್ಬೆಡೊ","ವಾಸಯೋಗ್ಯ"]}
}
});
})(window.TB);
