// Air Masses, Fronts & Weather Maps — STEM Arcade Teacher Board topic (English only). One file = one topic: scene, numbers, talk points,
// problems and prompt parsing. Brief: tools/briefs/EARTH_BRIEF.md. Run tools/teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='fronts', tx=TB.tr(ID);
// Cloud base of rising (cumulus) air ≈ 125 m for every °C between temperature and dew point (the dry rate 9.8 °C/km minus the dew-point
// fall of about 1.8 °C/km). Relative humidity from the Magnus formula (a = 17.625, b = 243.04 °C). Front slopes: cold fronts about 1:50–1:100,
// warm fronts about 1:100–1:200 (we draw 1:70 and 1:150). Air-mass letters: c = continental (dry), m = maritime (humid), T = tropical,
// P = polar, A = arctic. The board uses a classroom rule of thumb: dew point below 8 °C = dry (c); temperature 18 °C or more = T, below −10 °C = A.
const TAU=Math.PI*2, MA=17.625, MB=243.04;
const es=T=>Math.exp(MA*T/(MB+T));
const amass=(T,Td)=>T< -10?'cA':(Td<8?'c':'m')+(T>=18?'T':'P');
function cloud(c,x,y,s,col){ c.fillStyle=col||'rgba(255,255,255,0.92)'; c.beginPath(); c.arc(x,y,16*s,0,TAU); c.arc(x+18*s,y-8*s,20*s,0,TAU); c.arc(x+38*s,y,15*s,0,TAU); c.fill(); }
function frontLine(c,pts,kind,ph){ // cold: blue line with triangles; warm: red line with half circles (symbols on the side the front moves to)
  const col=kind==='cold'?'#1e63d6':'#e53935'; c.strokeStyle=col; c.fillStyle=col; c.lineWidth=4; c.beginPath(); pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.stroke();
  for(let i=0;i<pts.length-1;i++){ const [x1,y1]=pts[i],[x2,y2]=pts[i+1], a=Math.atan2(y2-y1,x2-x1), mx=(x1+x2)/2, my=(y1+y2)/2, nx=Math.sin(a), ny=-Math.cos(a);
    c.beginPath(); if(kind==='cold'){ c.moveTo(mx-9*Math.cos(a),my-9*Math.sin(a)); c.lineTo(mx+9*Math.cos(a),my+9*Math.sin(a)); c.lineTo(mx-nx*14,my-ny*14); } else c.arc(mx,my,9,a+Math.PI,a+TAU); c.closePath(); c.fill(); } }
TB.topic({
id:ID, subj:'earth', ord:21, enOnly:true, short:'h ≈ 125 m × (T − Td)',
hint:['speed'],
route:[{kw:'fr',s:14}],
formula:'cloud base h ≈ 125 m × (T − T<sub>d</sub>),   arrival time t = d ÷ v',
params:{ T:{l:'p.T',u:'°C',min:-20,max:40,step:0.5}, Td:{l:'p.Td',u:'°C',min:-25,max:30,step:0.5}, d:{l:'p.d',u:'km',min:0,max:1500,step:10}, v:{l:'p.v',u:'km/h',min:5,max:80,step:1} },
examples:[
  {id:'masses',set:{T:30,Td:24,d:800,v:25}},
  {id:'cold',set:{T:28,Td:18,d:300,v:40}},
  {id:'warm',set:{T:8,Td:4,d:600,v:20}},
  {id:'map',set:{T:12,Td:4,d:400,v:30}}
],
calc(p){ const T=clamp(+p.T,-40,50), Td=Math.min(clamp(+p.Td,-50,40),T), d=clamp(+p.d||0,0,5000), v=clamp(+p.v||1,1,200);
  const sp=T-Td, base=125*sp, RH=clamp(100*es(Td)/es(T),0,100), hrs=d/v, am=amass(T,Td);
  return {T,Td,sp,base,RH,d,v,hrs,am,cool:Td<+p.Td}; },
vals(p,r,ex){ return [[tx('p.T'),fmt(r.T,1)+' °C'],[tx('p.Td'),fmt(r.Td,1)+' °C'],[tx('v.sp'),fmt(r.sp,1)+' °C'],[tx('v.base'),fmt(r.base,0)+' m'],[tx('v.RH'),fmt(r.RH,0)+' %'],
  [tx('v.am'),r.am+' · '+tx('am.'+r.am)],[tx('p.d'),fmt(r.d)+' km'],[tx('p.v'),fmt(r.v)+' km/h'],[tx('v.hrs'),fmt(r.hrs,1)+' h']]; },
simple(p,r,ex){ const T=fmt(r.T,1), Td=fmt(r.Td,1), sp=fmt(r.sp,1), h=fmt(r.base,0), RH=fmt(r.RH,0), id=ex.id, out=[];
  const hrs=r.hrs<1?`${fmt(r.hrs*60,0)} minutes`:`${fmt(r.hrs,1)} hours`;
  out.push({masses:`A huge body of air (an <b>air mass</b>) sits over the land or sea. It is ${T} °C, with a dew point of ${Td} °C.`,
    cold:`A cold front is coming toward a town where the air is ${T} °C, with a dew point of ${Td} °C.`,
    warm:`A warm front is coming toward a town where the air is ${T} °C, with a dew point of ${Td} °C.`,
    map:`A weather map shows a station at ${T} °C with a dew point of ${Td} °C, and a front ${fmt(r.d)} km away.`}[id]
    +` (Dew point: the temperature where the air's water vapour turns into droplets.)`);
  out.push({masses:`Air that rests for days over cold land becomes cold and dry; over a warm sea it becomes warm and humid. Winds then carry that weather far away.`,
    cold:`At a <b>cold front</b>, heavy cold air pushes under warm air like a wedge and shoves it up fast: tall clouds, thunderstorms and gusts.`,
    warm:`At a <b>warm front</b>, light warm air slides gently up over the cold air: thin high clouds first, then long, steady rain.`,
    map:`On a weather map, blue lines with triangles are cold fronts and red lines with half circles are warm fronts. They point the way the front moves.`}[id]);
  out.push((r.cool?`The dew point cannot be above the air temperature, so the board uses ${Td} °C. `:'')+(r.sp<0.05?`Air and dew point are equal: the air is completely full of vapour (100 % humid), so cloud or fog forms right at the ground.`
    :`Gap = ${T} − ${r.Td<0?'('+Td+')':Td} = ${sp} °C. Rising air makes cloud about 125 m higher for each degree: 125 × ${sp} ≈ <b>${h} m</b>. Humidity is about ${RH} %.`));
  out.push(id==='masses'?`By the board's rule of thumb, this is <b>${r.am}</b> air: ${tx('am.'+r.am)}.`
    :`The front is ${fmt(r.d)} km away, moving ${fmt(r.v)} km/h: ${fmt(r.d)} ÷ ${fmt(r.v)} ≈ <b>${r.d<=0?'it is here now':hrs}</b>${r.d<=0?'':' until it arrives'}.${id==='cold'?' Safety: when thunder roars, go indoors and stay away from tall trees and water.':''}`);
  out.push(`Try it: ${id==='masses'?'move the dew point slider and watch the air mass type change':'lower the dew point slider and watch the cloud base rise higher'}.`);
  return out; },
talk(p,r,ex){ return [tx('t1',{T:fmt(r.T,1),Td:fmt(r.Td,1),RH:fmt(r.RH,0),h:fmt(r.base,0),am:r.am,n:tx('am.'+r.am),d:fmt(r.d),v:fmt(r.v),t:fmt(r.hrs,1)}),tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0:t;
  const RO=[tx('c.base',{h:fmt(r.base,0)}),tx('c.rh',{n:fmt(r.RH,0)}),tx('c.eta',{t:fmt(r.hrs,1)})];
  if(id==='masses'){
    sky(c,W,H,'#0b3d66','#1565a0');
    // a schematic continent between two oceans, with source regions around it
    c.fillStyle='#7c9a4a'; c.beginPath(); c.moveTo(250,70); c.lineTo(640,60); c.lineTo(700,200); c.lineTo(620,330); c.lineTo(520,470); c.lineTo(420,480); c.lineTo(330,360); c.lineTo(230,250); c.closePath(); c.fill();
    c.fillStyle='#d7b46a'; c.beginPath(); c.ellipse(330,330,70,45,0,0,TAU); c.fill();
    const src={cA:[430,40,'#e3f2fd'],cP:[450,140,'#90caf9'],mP:[130,170,'#4fc3f7'],cT:[330,330,'#ffb74d'],mT:[620,440,'#ff8a65']};
    const ph=fin?0.6:(T*0.3)%1;
    Object.entries(src).forEach(([k,[x,y,col]])=>{ const on=k===r.am; c.fillStyle=col; c.globalAlpha=on?0.95:0.45; c.beginPath(); c.arc(x,y,on?40:28,0,TAU); c.fill(); c.globalAlpha=1;
      if(on){ c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.arc(x,y,44+6*Math.sin(TAU*ph),0,TAU); c.stroke(); }
      c.fillStyle='#10213a'; c.font='800 18px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(k,x,y); c.textBaseline='alphabetic';
      const tx2=470, ty=280; if(on) arrow(c,x+(tx2-x)*0.25,y+(ty-y)*0.25,x+(tx2-x)*(0.45+0.35*ph),y+(ty-y)*(0.45+0.35*ph),THEME.gold,null,5); });
    c.fillStyle='#ffffff'; c.beginPath(); c.arc(470,280,7,0,TAU); c.fill(); label(c,tx('c.town'),470,256,THEME.ink,12);
    label(c,tx('c.ocean'),110,420,THEME.ink,12); label(c,tx('c.desert'),330,385,THEME.ink,12);
    // thermometer and dew-point gauge
    const gx=760, gy=170, gh=300, y=v=>gy+gh-clamp((v+25)/65,0,1)*gh;
    c.fillStyle=THEME.panel; rr(c,gx-50,gy-50,240,gh+80,12); c.fill();
    [[gx,r.T,'#ef5350','c.temp'],[gx+110,r.Td,'#42a5f5','c.dew']].forEach(([x,v,col,k])=>{ c.fillStyle='rgba(255,255,255,0.25)'; rr(c,x-8,gy,16,gh,8); c.fill();
      c.fillStyle=col; const top=y(v), hh=(gy+gh-top)*(fin?1:clamp((T%4)/1.5,0.2,1)); rr(c,x-8,gy+gh-hh,16,hh,8); c.fill(); c.beginPath(); c.arc(x,gy+gh+8,14,0,TAU); c.fill();
      c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(fmt(v,1)+' °C',x,gy-24,100); c.font='700 12px '+CF; c.fillText(tx(k),x,gy-6,104); });
    label(c,r.am+': '+tx('am.'+r.am),470,505,THEME.gold,15);
  } else if(id==='cold'||id==='warm'){
    const cold=id==='cold'; sky(c,W,H,cold?'#5b7184':'#8aa1b5','#cfd8dc'); const gy=470;
    c.fillStyle='#689f38'; c.fillRect(0,gy,W,H-gy);
    // the front moves toward a town on the right; its distance on the ground scales with d
    const town=860, sc=clamp(520/Math.max(r.d,300),0.25,1.6), move=fin?0:((T*r.v/40)%4)*8, fx=clamp(town-r.d*sc+move,40,town);
    if(cold){ c.fillStyle='rgba(66,133,244,0.45)'; c.beginPath(); c.moveTo(0,gy); c.lineTo(0,150); c.quadraticCurveTo(fx-40,170,fx,gy); c.closePath(); c.fill();
      c.fillStyle='rgba(255,138,101,0.25)'; c.beginPath(); c.moveTo(fx,gy); c.quadraticCurveTo(fx-40,170,0,150); c.lineTo(0,60); c.lineTo(W,60); c.lineTo(W,gy); c.closePath(); c.fill(); }
    else { const wy=gy-(W-fx)*0.22; c.fillStyle='rgba(66,133,244,0.45)'; c.beginPath(); c.moveTo(fx,gy); c.lineTo(W,gy); c.lineTo(W,wy); c.closePath(); c.fill();
      c.fillStyle='rgba(255,138,101,0.25)'; c.beginPath(); c.moveTo(0,gy); c.lineTo(fx,gy); c.lineTo(W,wy); c.lineTo(W,60); c.lineTo(0,60); c.closePath(); c.fill(); }
    // warm air rising along the front, with clouds and rain
    const ph=fin?0.5:(T*0.5)%1; const cb=clamp(gy-r.base/12,100,gy-20);
    if(cold){ for(let i=0;i<3;i++){ const k=(ph+i/3)%1; arrow(c,fx+60-k*20,gy-20-k*220,fx+50-k*20,gy-60-k*220,THEME.force,null,4); }
      c.fillStyle='rgba(236,239,241,0.95)'; rr(c,fx-110,60,180,cb-60,30); c.fill(); cloud(c,fx-160,70,1.6,'rgba(236,239,241,0.95)');
      for(let i=0;i<12;i++){ const f=(ph*2+i/12)%1; c.strokeStyle='#1565c0'; c.lineWidth=2; c.beginPath(); const x=fx-100+i*14, y=cb+f*(gy-cb); c.moveTo(x,y); c.lineTo(x-4,y+12); c.stroke(); }
      if(!fin&&Math.sin(T*3)>0.92){ c.strokeStyle='#fff176'; c.lineWidth=3; c.beginPath(); c.moveTo(fx-20,cb); c.lineTo(fx-40,cb+50); c.lineTo(fx-25,cb+50); c.lineTo(fx-45,cb+100); c.stroke(); }
      label(c,tx('c.cb'),fx-20,90,THEME.ink,13);
    } else { const pts=[[0.55,'c.ci',90],[0.35,'c.as',170],[0.12,'c.ns',cb]];
      pts.forEach(([f,k,y])=>{ const x=fx+(W-fx)*f; cloud(c,x-40,y,k==='c.ci'?0.8:1.3,k==='c.ci'?'rgba(255,255,255,0.7)':'rgba(207,216,220,0.95)'); label(c,tx(k),clamp(x,60,900),y-38,THEME.ink,12); });
      for(let i=0;i<14;i++){ const f=(ph+i/14)%1; c.strokeStyle='#1565c0'; c.lineWidth=2; c.beginPath(); const x=fx+10+i*10, y=cb+20+f*(gy-cb-20); c.moveTo(x,y); c.lineTo(x-3,y+10); c.stroke(); }
      for(let i=0;i<3;i++){ const k=(ph+i/3)%1; arrow(c,fx+40+k*300,gy-30-k*60,fx+90+k*300,gy-40-k*60,THEME.force,null,4); } }
    c.strokeStyle='rgba(255,255,255,0.8)'; c.setLineDash([6,6]); c.lineWidth=2; c.beginPath(); c.moveTo(0,cb); c.lineTo(W,cb); c.stroke(); c.setLineDash([]);
    label(c,tx('c.cbase',{h:fmt(r.base,0)}),110,cb-14,THEME.ink,12);
    frontLine(c,[[fx-60,gy+40],[fx,gy+40],[fx+60,gy+40]],cold?'cold':'warm');
    label(c,tx(cold?'c.coldm':'c.coolm'),cold?70:Math.min(W-90,fx+140),cold?420:gy-14,THEME.vel,13); label(c,tx('c.warmm'),cold?Math.min(W-80,fx+150):130,cold?330:190,THEME.force,13);
    c.font='30px '+CF; c.textAlign='center'; c.fillText('🏘️',town,gy-4); label(c,tx('c.dist',{d:fmt(r.d)}),Math.min(fx+(town-fx)/2,840),gy+62,THEME.gold,13);
    label(c,tx(cold?'c.slopec':'c.slopew'),480,520,THEME.muted,12);
  } else { // weather map with isobars, H and L, both fronts and a station model
    c.fillStyle='#e8efe0'; c.fillRect(0,0,W,H); c.fillStyle='#bcd7ee'; c.fillRect(0,400,W,140);
    const lx=330, ly=210, drift=fin?0:(T*r.v/30)%40;
    c.strokeStyle='#5d6b7a'; c.lineWidth=1.5; for(let k=1;k<=5;k++){ c.beginPath(); c.ellipse(lx+drift,ly,k*55,k*38,-0.2,0,TAU); c.stroke(); }
    c.fillStyle='#5d6b7a'; c.font='700 11px '+CF; c.textAlign='center'; for(let k=1;k<=4;k++) c.fillText(String(1000+k*4),lx+drift+k*55,ly-6);
    c.font='900 40px '+CF; c.fillStyle='#d32f2f'; c.fillText('L',lx+drift,ly+14); c.fillStyle='#1565c0'; c.fillText('H',840,90);
    frontLine(c,[[lx+drift,ly+10],[lx+drift-40,ly+90],[lx+drift-100,ly+160],[lx+drift-170,ly+220]],'cold');
    frontLine(c,[[lx+drift,ly+10],[lx+drift+80,ly+50],[lx+drift+160,ly+70],[lx+drift+240,ly+80]],'warm');
    label(c,tx('c.coldf'),lx+drift-150,ly+250,'#1e63d6',12); label(c,tx('c.warmf'),lx+drift+250,ly+110,'#e53935',12);
    // station model: circle, temperature top-left, dew point bottom-left, wind barb
    const sx=clamp(lx+drift+240-r.d*0.25,lx+drift-60,900), sy=ly+10+clamp(r.d,0,1500)*0.12;
    c.strokeStyle='#212121'; c.lineWidth=2; c.fillStyle='#ffffff'; c.beginPath(); c.arc(sx,sy,10,0,TAU); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(sx,sy-10); c.lineTo(sx+28,sy-48); c.stroke(); const bars=clamp(Math.round(r.v/20),0,4); for(let i=0;i<bars;i++){ const bx=sx+28-i*6, by=sy-48+i*8; c.beginPath(); c.moveTo(bx,by); c.lineTo(bx+16,by-6); c.stroke(); }
    c.font='800 16px '+CF; c.textAlign='right'; c.fillStyle='#c62828'; c.fillText(fmt(r.T,0),sx-14,sy-8); c.fillStyle='#2e7d32'; c.fillText(fmt(r.Td,0),sx-14,sy+20);
    c.textAlign='left'; c.fillStyle='#212121'; c.fillText('1008',sx+14,sy-14);
    // legend
    c.fillStyle='rgba(255,255,255,0.92)'; rr(c,640,330,300,190,12); c.fill(); c.fillStyle='#212121'; c.font='800 14px '+CF; c.textAlign='left';
    c.fillText(tx('c.station'),656,354,270); c.font='700 13px '+CF; c.fillStyle='#c62828'; c.fillText(tx('c.lt',{T:fmt(r.T,0)}),656,380,270); c.fillStyle='#2e7d32'; c.fillText(tx('c.ld',{d:fmt(r.Td,0)}),656,404,270);
    c.fillStyle='#212121'; c.fillText(tx('c.lp'),656,428,270); c.fillText(tx('c.lw'),656,452,270); c.fillText(tx('c.lfar',{d:fmt(r.d)}),656,476,270); c.fillText(tx('c.liso'),656,500,270);
  }
  readout(c,RO,id==='map'||id==='warm'?16:640,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{T:fmt(r.T,1),Td:fmt(r.Td,1),d:fmt(r.d),v:fmt(r.v)}),
    steps:[`T − Td = ${fmt(r.T,1)} − ${fmt(r.Td,1)} = ${fmt(r.sp,1)} °C`,`h ≈ 125 m × ${fmt(r.sp,1)} = ${fmt(r.base,0)} m`,`t = d ÷ v = ${fmt(r.d)} km ÷ ${fmt(r.v)} km/h = ${fmt(r.hrs,1)} h`,tx('s1d',{am:r.am,n:tx('am.'+r.am)})],
    ans:tx('a1',{h:fmt(r.base,0),t:fmt(r.hrs,1),am:r.am})};
  const T2=pick([24,26,28,30,32,34]), D2=pick([10,12,14,16,18,20]);
  const q2={q:tx('q2',{T:T2,Td:D2}),steps:[`T − Td = ${T2} − ${D2} = ${T2-D2} °C`,`h ≈ 125 m × ${T2-D2} = ${125*(T2-D2)} m`],ans:(125*(T2-D2))+' m'};
  const dv=pick([[240,40],[300,25],[450,30],[360,45],[200,50],[540,36]]);
  const q3={q:tx('q3',{d:dv[0],v:dv[1]}),steps:['t = d ÷ v',`${dv[0]} km ÷ ${dv[1]} km/h = ${fmt(dv[0]/dv[1],1)} h`],ans:fmt(dv[0]/dv[1],1)+' h'};
  const s=pick([[32,26],[-15,-22],[35,4],[2,-10],[12,9],[22,3]]), am=amass(s[0],s[1]);
  const q4={q:tx('q4',{T:s[0],Td:s[1]}),steps:[tx('s4a'),tx('s4b',{T:s[0],Td:s[1],am})],ans:am+' · '+tx('am.'+am)};
  return [cur,q2,q3,q4];
},
// "dew point 18 °C" → dew point; another "°C" → temperature; "300 km" → distance of the front; "40 km/h" → its speed
parse(q,nums,setP,x){
  const use=v=>{ const n=nums.find(n=>n.kind!=='used'&&Math.abs(n.v-v)<1e-9); if(n) n.kind='used'; };
  let m=q.match(/dew ?point\s*(?:of\s*|is\s*|=\s*)?(-?\d+(?:\.\d+)?)/)||q.match(/(-?\d+(?:\.\d+)?)\s*°?\s*c?\s*dew ?point/);
  const td=m?+m[1]:null; if(m){ setP('Td',td); use(td); }
  for(const k of q.matchAll(/(-?\d+(?:\.\d+)?)\s*°\s*c\b/g)) if(+k[1]!==td){ setP('T',+k[1]); use(+k[1]); break; }
  nums.forEach(n=>{ if(n.kind==='angle'){ setP('T',n.v); n.kind='used'; } else if(n.kind==='speed'){ setP('v',n.v*n.f*3.6); n.kind='used'; } });
  m=q.match(/(\d+(?:\.\d+)?)\s*km\b(?!\s*\/|\s*per|\s*an hour|\s*h\b)/); if(m){ setP('d',+m[1]); use(+m[1]); } },
tests:[
  ["en","air mass types: hot humid air at 32 °C with a dew point of 25 °C","masses",{"T":32,"Td":25}],
  ["en","cold front 300 km away moving at 40 km/h, air 26 °C, dew point 18 °C: when do the thunderstorms arrive?","cold",{"d":300,"v":40,"T":26,"Td":18}],
  ["en","warm front approaching with cirrus clouds: front 600 km away at 20 km/h","warm",{"d":600,"v":20}],
  ["en","read the station model on a weather map: temperature 12 °C, dew point 4 °C","map",{"T":12,"Td":4}],
  ["en","now double the speed","map",{"v":60}]
],
i18n:{
 en:{
  "name":"Air Masses, Fronts & Weather Maps",
  "fsub":"T = air temperature, T<sub>d</sub> = dew point (the temperature at which the air becomes saturated and water condenses); h = height of the cloud base for rising air; d = distance of the front, v = its speed",
  "idea":"An air mass is a huge body of air that takes on the temperature and moisture of the land or sea where it formed. Where two air masses meet is a front. Warm air is pushed up over the denser cold air, cools to its dew point, and clouds and rain form. Weather maps show the fronts, the high (H) and low (L) pressure centres and the reports of weather stations.",
  "p.T":"air temperature","p.Td":"dew point","p.d":"distance of the front","p.v":"speed of the front",
  "ex.masses":"🗺️ Air masses & where they form","ex.cold":"⛈️ Cold front & thunderstorms","ex.warm":"🌧️ Warm front & steady rain","ex.map":"📍 Reading a weather map",
  "v.sp":"temperature − dew point","v.base":"cloud base (rising air)","v.RH":"relative humidity","v.am":"air mass type (rule of thumb)","v.hrs":"time until the front arrives",
  "am.cA":"continental arctic: very cold, very dry","am.cP":"continental polar: cold, dry","am.mP":"maritime polar: cool, humid","am.cT":"continental tropical: hot, dry","am.mT":"maritime tropical: warm, humid",
  "t1":"Air at {T} °C with a dew point of {Td} °C has a relative humidity of about {RH} %, and rising air would form a cloud base near {h} m. That fits {am} air ({n}). A front {d} km away moving at {v} km/h arrives in about {t} h.",
  "t2.masses":"Why air masses differ: air resting for days over a cold land (northern Canada, Siberia) becomes cold and dry; over a warm sea (the Gulf of Mexico, the Bay of Bengal) it becomes warm and humid. Winds then carry the air mass, and its weather, far away.",
  "t3.masses":"Ask: the dew point tells you how much water vapour the air holds. Why does a summer day with a 25 °C dew point feel sticky, while 35 °C desert air with a 5 °C dew point feels dry?",
  "t4.masses":"Real examples: maritime tropical air from the Gulf brings humid summers and thunderstorms to the eastern USA; dry continental air from the northwest brings India's winter; monsoon winds carry maritime air from the Arabian Sea and Bay of Bengal.",
  "t2.cold":"How a cold front works: dense cold air pushes under warm air like a wedge. Its steep front edge (about 1 km of height for every 50–100 km) lifts the warm air fast, building tall cumulonimbus clouds. After it passes: temperature and dew point drop, the wind shifts and the sky clears.",
  "t3.cold":"Ask: the barometer falls as a cold front comes and rises after it passes. What do you predict for the next 12 hours if you see tall clouds in the west and the pressure falling?",
  "t4.cold":"Safety: cold fronts can bring thunderstorms, gusts and hail. When thunder roars, go indoors; stay out of water and away from tall trees, and follow the local weather service's warnings.",
  "t2.warm":"How a warm front works: lighter warm air slides up over the cold air on a gentle slope (about 1 km of height for every 100–200 km). Thin, high cirrus clouds appear up to a day ahead, then the clouds thicken and lower to altostratus and nimbostratus with long, steady rain.",
  "t3.warm":"Ask: you see wispy cirrus clouds today, then a grey sheet of cloud tomorrow morning. What weather is coming, and why does warm-front rain last longer than cold-front rain?",
  "t4.warm":"Two more fronts: a stationary front (neither air mass wins, so rain can sit over one area for days) and an occluded front, where a fast cold front catches up with a warm front and lifts the warm air right off the ground.",
  "t2.map":"How to read the map: isobars join places of equal pressure (in hPa); close isobars mean strong winds. Cold fronts are blue lines with triangles, warm fronts red lines with half circles, both pointing the way the front moves. Each station circle shows temperature (top left), dew point (bottom left), pressure (top right) and a wind barb.",
  "t3.map":"Ask: winds blow around a low anticlockwise in the northern hemisphere and spiral in. Which way will the wind turn at this station as the cold front passes?",
  "t4.map":"Forecasters combine thousands of station reports, weather balloons, radar and satellite pictures into these maps, and computer models move the fronts forward in time. See Air Pressure, Winds, Storms & Cyclones for how pressure drives wind.",
  "q1":"On the board: air temperature {T} °C, dew point {Td} °C, and a front {d} km away moving at {v} km/h. Find the cloud base for rising air, the time until the front arrives, and the air mass type.",
  "s1d":"Rule of thumb: {am} = {n}","a1":"cloud base ≈ {h} m · front in ≈ {t} h · {am}",
  "q2":"On a summer afternoon the temperature is {T} °C and the dew point is {Td} °C. About how high is the base of the cumulus clouds?",
  "q3":"A cold front is {d} km west of a town and moves east at {v} km/h. How long until it arrives?",
  "q4":"A station reports a temperature of {T} °C and a dew point of {Td} °C for several days. Which air mass is over it?",
  "s4a":"Dew point below 8 °C → continental (c, dry); otherwise maritime (m). Temperature 18 °C or more → tropical (T); below −10 °C → arctic (A); otherwise polar (P)",
  "s4b":"{T} °C and dew point {Td} °C → {am}",
  "c.base":"cloud base ≈ {h} m","c.rh":"humidity ≈ {n} %","c.eta":"front arrives in {t} h","c.town":"your town","c.ocean":"ocean","c.desert":"desert",
  "c.temp":"temperature","c.dew":"dew point","c.cb":"cumulonimbus","c.ci":"cirrus","c.as":"altostratus","c.ns":"nimbostratus","c.cbase":"cloud base {h} m",
  "c.coldm":"cold air","c.coolm":"cool air","c.warmm":"warm air","c.dist":"{d} km to town","c.slopec":"steep: about 1 in 70","c.slopew":"gentle: about 1 in 150",
  "c.coldf":"cold front","c.warmf":"warm front","c.station":"station model","c.lt":"temperature {T} °C (top left)","c.ld":"dew point {d} °C (bottom left)",
  "c.lp":"pressure 1008 hPa (top right)","c.lw":"wind barb: each line ≈ 20 km/h","c.lfar":"station {d} km from the front","c.liso":"isobars every 4 hPa"
 }
},
kw:{
  en:{law:["air mass","fronts","weather front","cold front","warm front","occluded front","stationary front","weather map","station model","dew point","cloud base","isobars"],
    ex:{masses:["air mass type","maritime tropical","continental polar","continental tropical","maritime polar","source region"],cold:["cold front","thunderstorm","squall line","cumulonimbus"],
      warm:["warm front","cirrus","nimbostratus","steady rain","altostratus"],map:["weather map","station model","isobar","synoptic","wind barb"]},
    param:{T:["temperature"],Td:["dew"],d:["distance"],v:["speed"]},
    fr:["air mass type","maritime tropical","continental polar","continental tropical","maritime polar","cold front","warm front","occluded front","stationary front","weather map","station model","isobars","wind barb"]}
}
});
})(window.TB);
