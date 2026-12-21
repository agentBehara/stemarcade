// Oceans: Currents, Thermohaline Circulation & Tides — STEM Arcade Teacher Board topic (English only). One file = one topic: scene, numbers,
// talk points, problems and prompt parsing. Brief: tools/briefs/EARTH_BRIEF.md. Run tools/teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='oceans', tx=TB.tr(ID);
// Sea-water density at the surface, fitted to the standard equation of state (UNESCO/TEOS-10 values at S = 35: 1028.1 kg/m³ at 0 °C,
// 1026.9 at 10 °C, 1024.8 at 20 °C, 1021.7 at 30 °C; about +0.78 kg/m³ for each extra g of salt per kg).
// North Atlantic Deep Water is about 3 °C and 34.9 g/kg (≈ 1027.8 kg/m³). Tides: the Sun's tide-raising force is about 46 % of the Moon's,
// so the range is about 1.46 × the Moon's alone at new and full moon (spring tide) and 0.54 × at the quarters (neap tide). Lunar month 29.53 days.
const TAU=Math.PI*2, K=0.46, MONTH=29.53, DEEP=1027.8, MID=1025.8;
const rho=(T,S)=>1028.1-0.0735*T-0.0047*T*T+0.78*(S-35);
const wcol=(T,a)=>{ const f=clamp((T+2)/32,0,1); return `rgba(${Math.round(20+40*f)},${Math.round(70+110*f)},${Math.round(150+40*f)},${a==null?1:a})`; };
const fate=d=>d>=DEEP?'deep':d>=MID?'mid':'top';
TB.topic({
id:ID, subj:'earth', ord:20, enOnly:true, short:'ρ(T, S) · tides',
hint:['length'],
route:[{kw:'oc',s:14}],
formula:'ρ ≈ 1028.1 − 0.0735 T − 0.0047 T² + 0.78 (S − 35)',
params:{ T:{l:'p.T',u:'°C',min:-2,max:32,step:0.5}, S:{l:'p.S',u:'g/kg',min:25,max:41,step:0.1}, day:{l:'p.day',u:'',min:0,max:29.5,step:0.5}, R:{l:'p.R',u:'m',min:0.2,max:12,step:0.1} },
examples:[
  {id:'upwelling',set:{T:14,S:34.8,day:3,R:1.2}},
  {id:'conveyor',set:{T:-1,S:35,day:10,R:1}},
  {id:'tank',set:{T:5,S:40,day:0,R:1}},
  {id:'tides',set:{T:28,S:35,day:0,R:2}}
],
calc(p){ const T=clamp(+p.T,-2,40), S=clamp(+p.S,0,45), day=clamp(+p.day||0,0,30), R=clamp(+p.R||0,0,20);
  const d=rho(T,S), E=TAU*day/MONTH, f=Math.sqrt(1+K*K+2*K*Math.cos(2*E));
  return {T,S,day,R,d,sig:d-1000,fate:fate(d),E,f,range:R*f,spring:R*(1+K),neap:R*(1-K),tank:rho(20,35)}; },
vals(p,r,ex){ return [[tx('p.T'),fmt(r.T,1)+' °C'],[tx('p.S'),fmt(r.S,1)+' g/kg'],[tx('v.rho'),fmt(r.d,1)+' kg/m³'],[tx('v.fate'),tx('f.'+r.fate)],
  [tx('p.day'),fmt(r.day,1)],[tx('v.range'),fmt(r.range,2)+' m'],[tx('v.sn'),fmt(r.spring,2)+' m · '+fmt(r.neap,2)+' m'],[tx('v.next'),'12 h 25 min']]; },
simple(p,r,ex){ const T=fmt(r.T,1), S=fmt(r.S,1), d=fmt(r.d,1), id=ex.id, out=[];
  if(id==='tides'){ const R=fmt(r.R,1), rg=fmt(r.range,2), day=fmt(r.day,1), kind=r.f>1.3?'spring':r.f<0.7?'neap':'mid';
    out.push(`At a harbour, the sea rises and falls twice a day. Today is ${day} days after new moon. The Moon alone would make a tide range (high minus low water) of ${R} m.`);
    out.push(`The Moon's pull makes two <b>bulges</b> of water; Earth turns under them, so high tides come about 12 h 25 min apart. The Sun pulls too, about 46 % as strongly as the Moon.`);
    out.push(kind==='spring'?`Near new or full moon, Sun and Moon pull in a line and add up: a <b>spring tide</b>. Range ≈ ${R} × ${fmt(r.f,2)} ≈ <b>${rg} m</b>.`
      :kind==='neap'?`Near a half moon, Sun and Moon pull at right angles and partly cancel: a <b>neap tide</b>. Range ≈ ${R} × ${fmt(r.f,2)} ≈ <b>${rg} m</b>.`
      :`Sun and Moon are partly lined up, so the tide is in between. Range ≈ ${R} × ${fmt(r.f,2)} ≈ <b>${rg} m</b>.`);
    out.push(`This month the tide swings between ${fmt(r.spring,2)} m (spring) and ${fmt(r.neap,2)} m (neap).`);
    out.push(`Try it: move the days since new moon slider to 7.5 and then to 15, and watch the tidal range change.`); return out; }
  out.push({upwelling:`Wind blows along a coast and pushes the surface water out to sea. Cold water from below rises up to replace it.`,
    conveyor:`Near the poles, icy winds cool the sea, and freezing sea ice leaves its salt behind in the water.`,
    tank:`In a clear tank of room-temperature water, we gently pour coloured water and watch where it goes.`}[id]
    +` This water is ${T} °C with ${S} g of salt in each kg (g/kg).`);
  out.push(`<b>Density</b> is how heavy a fixed amount of water is (kg in 1 m³). Colder or saltier water is <b>denser</b>, so it sinks under lighter water.`);
  out.push(`Here the density is about <b>${d} kg/m³</b> (fresh water is 1000). Each extra gram of salt adds about 0.78; warming takes some away.`);
  out.push(r.fate==='deep'?`That is at least 1027.8, as heavy as deep ocean water, so it would <b>sink to the deep ocean</b>${id==='conveyor'?' and creep along the floor for centuries: the ocean conveyor':''}.`
    :r.fate==='mid'?`That is between 1025.8 and 1027.8, so it would <b>sink to middle depths</b>, not all the way down.`
    :`That is below 1025.8, light enough to <b>stay at the surface</b>${id==='upwelling'?'; the upwelled water warms and spreads, bringing food for fish':''}.`);
  out.push(`Try it: lower the temperature or raise the salinity slider and watch the water sink deeper.`);
  return out; },
talk(p,r,ex){ const a={T:fmt(r.T,1),S:fmt(r.S,1),d:fmt(r.d,1),f:tx('f.'+r.fate),day:fmt(r.day,1),R:fmt(r.R,1),rg:fmt(r.range,2)};
  return [tx(ex.id==='tides'?'t1t':'t1',a),tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0:t;
  const RO=[tx('c.rho',{d:fmt(r.d,1)}),tx('f.'+r.fate)];
  if(id==='upwelling'){
    sky(c,W,H,'#7cc4f0','#d9f0ff');
    // ocean cross-section, coast on the right
    const sea=150, cx=640; c.fillStyle=wcol(r.T+12); c.fillRect(0,sea,cx,390);
    c.fillStyle=wcol(r.T); c.beginPath(); c.moveTo(cx,sea); c.quadraticCurveTo(cx-120,sea+120,cx-260,H); c.lineTo(cx,H); c.closePath(); c.fill();
    c.fillStyle='#a1887f'; c.beginPath(); c.moveTo(cx,sea-10); c.lineTo(W,sea-30); c.lineTo(W,H); c.lineTo(cx-30,H); c.lineTo(cx-10,sea+200); c.closePath(); c.fill();
    c.fillStyle='#7cb342'; c.fillRect(cx,sea-30,W-cx,22);
    // surface water pushed offshore, deep water rising
    const sp=fin?0:(T*0.25)%1;
    for(let i=0;i<5;i++){ const f=(sp+i/5)%1; arrow(c,cx-40-f*420,sea+18,cx-90-f*420,sea+18,'#ffffff',null,4); }
    for(let i=0;i<14;i++){ const f=(sp+i/14)%1, a=f*Math.PI/2, x=cx-30-260*Math.cos(a)*0.7, y=H-30-(H-sea-40)*Math.sin(a);
      c.fillStyle=i%3?'#a5d6a7':'#e0f7fa'; c.beginPath(); c.arc(x,y,4,0,TAU); c.fill(); }
    arrow(c,cx-80,H-60,cx-60,sea+70,THEME.vel,null,5);
    label(c,tx('c.off'),cx-300,sea+48,THEME.ink,13); label(c,tx('c.up',{T:fmt(r.T,1)}),cx-150,sea+230,THEME.vel,13); label(c,tx('c.nut'),cx-200,H-40,THEME.good,12);
    // fish where the nutrients reach sunlight
    c.font='22px '+CF; c.textAlign='center'; for(let i=0;i<3;i++){ const x=cx-120-i*60+(fin?0:Math.sin(T*1.5+i)*12); c.fillText('🐟',x,sea+100+i*16); }
    // inset map: wind along the coast, water turned 90° to its right (northern hemisphere)
    c.fillStyle=THEME.panel; rr(c,16,14,250,120,10); c.fill(); c.fillStyle='#a1887f'; c.fillRect(196,22,62,104); c.fillStyle='#4f9fd8'; c.fillRect(24,22,172,104);
    const wv=fin?0:(T*30)%30; arrow(c,180,30+wv,180,110+wv*0.2,THEME.gold,null,4); arrow(c,150,72,80,72,'#ffffff',null,4);
    c.fillStyle=THEME.ink; c.font='700 12px '+CF; c.textAlign='left'; c.fillText(tx('c.wind'),30,38,140); c.fillText(tx('c.ekman'),30,112,150);
  } else if(id==='conveyor'){
    sky(c,W,H,'#0d2747','#123a63');
    const top=80, bot=520; // depth bands by density
    const band=(y0,y1,col)=>{ c.fillStyle=col; c.fillRect(0,y0,W,y1-y0); };
    band(top,200,wcol(24)); band(200,340,wcol(10)); band(340,bot,wcol(1));
    c.fillStyle='#e3f2fd'; c.beginPath(); c.moveTo(800,top); c.lineTo(W,top); c.lineTo(W,top+16); c.lineTo(820,top+10); c.closePath(); c.fill();
    label(c,tx('c.eq'),70,top-24,THEME.ink,13); label(c,tx('c.pole'),870,top-24,THEME.ink,13); label(c,tx('c.ice'),860,top+40,THEME.ink,12);
    label(c,'< '+fmt(MID,1)+' kg/m³',90,150,THEME.ink,12); label(c,fmt(MID,1)+'–'+fmt(DEEP,1),90,270,THEME.ink,12); label(c,'≥ '+fmt(DEEP,1)+' kg/m³',90,430,THEME.ink,12);
    // the loop: warm surface current north, sinking, deep return south, slow upwelling
    const ph=fin?0:(T*0.08)%1; const loop=f=>{ f=(f+1)%1; if(f<0.35){ const k=f/0.35; return [180+k*600,top+30]; } if(f<0.5){ const k=(f-0.35)/0.15; return [780,top+30+k*390]; }
      if(f<0.85){ const k=(f-0.5)/0.35; return [780-k*600,top+420]; } const k=(f-0.85)/0.15; return [180,top+420-k*390]; };
    for(let i=0;i<24;i++){ const [x,y]=loop(ph+i/24); c.fillStyle=y<top+100?'#ff8a65':'#4fc3f7'; c.beginPath(); c.arc(x,y,5,0,TAU); c.fill(); }
    arrow(c,420,top+30,520,top+30,'#ff8a65',null,4); arrow(c,520,top+420,420,top+420,'#4fc3f7',null,4);
    label(c,tx('c.warm'),480,top+56,'#ff8a65',13); label(c,tx('c.deepc'),480,top+392,'#4fc3f7',13);
    // your water parcel at the polar end: sinks to the level of its density
    const tgt=r.d>=DEEP?top+380:r.d>=MID?top+120+(r.d-MID)/(DEEP-MID)*130:top+30+clamp((r.d-1018)/(MID-1018),0,1)*80;
    const k=fin?1:clamp(((T*0.35)%3)/2,0,1), py=top+30+(tgt-top-30)*k;
    c.fillStyle=wcol(r.T); c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(690,py,22,0,TAU); c.fill(); c.stroke();
    label(c,fmt(r.T,1)+' °C · '+fmt(r.S,1)+' g/kg',690,clamp(py-38,top+14,bot-20),THEME.gold,13);
    RO.push(tx('c.trip'));
  } else if(id==='tank'){
    sky(c,W,H,THEME.sky2,THEME.sky); c.fillStyle='#8d6e63'; c.fillRect(0,480,W,60);
    const x0=180,y0=120,w=520,h=340; c.fillStyle=wcol(20,0.75); c.fillRect(x0,y0,w,h); c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(x0,y0,w,h);
    label(c,tx('c.tankw',{d:fmt(r.tank,1)}),x0+w/2,y0+h+22,THEME.ink,13);
    // dropper and the blob of test water
    const cyc=fin?1:clamp(((T*0.4)%3)/2.2,0,1), dd=r.d-r.tank, down=dd>0.05, up=dd<-0.05;
    const yEnd=down?y0+h-24:up?y0+18:y0+h/2, yStart=y0+40, by=yStart+(yEnd-yStart)*cyc, spread=1+(down||up?cyc*cyc*3:0);
    c.fillStyle='#cfd8dc'; c.fillRect(x0+w/2-10,y0-70,20,70); c.fillStyle='#455a64'; c.beginPath(); c.ellipse(x0+w/2,y0-78,18,14,0,0,TAU); c.fill();
    const col=r.T<15?'#7b1fa2':'#e53935'; c.fillStyle=col; c.globalAlpha=0.8; c.beginPath(); c.ellipse(x0+w/2,by,22*spread,clamp(22/spread,7,22),0,0,TAU); c.fill(); c.globalAlpha=1;
    label(c,tx(down?'c.sinks':up?'c.floats':'c.hangs'),x0+w+120,y0+h/2,THEME.gold,15);
    label(c,fmt(r.T,1)+' °C, '+fmt(r.S,1)+' g/kg',x0+w+120,y0+h/2+34,col,13);
    label(c,tx('c.dye'),x0+w/2+110,y0-60,THEME.ink,12);
  } else { // tides: Sun, Earth and Moon from above, plus a harbour wall and the day's tide curve
    sky(c,W,H,'#060a22','#101a44');
    const ex0=230, ey0=200; c.fillStyle='#ffd54f'; c.beginPath(); c.arc(-20,ey0,70,0,TAU); c.fill(); label(c,tx('c.sun'),70,ey0-90,THEME.gold,12);
    const spin=fin?0:T*0.6, mA=r.E; // Moon's angle from the Sun–Earth line (0 = new moon)
    const mx=ex0-130*Math.cos(mA), my=ey0-130*Math.sin(mA), sf=r.f/(1+K);
    c.save(); c.translate(ex0,ey0); c.rotate(Math.atan2(my-ey0,mx-ex0)); c.fillStyle='rgba(79,195,247,0.45)'; c.beginPath(); c.ellipse(0,0,46+22*sf,46,0,0,TAU); c.fill(); c.restore();
    c.fillStyle='#1976d2'; c.beginPath(); c.arc(ex0,ey0,40,0,TAU); c.fill(); c.fillStyle='#43a047'; c.beginPath(); c.arc(ex0+12*Math.cos(spin),ey0+12*Math.sin(spin),14,0,TAU); c.fill();
    c.strokeStyle='rgba(255,255,255,0.25)'; c.setLineDash([4,6]); c.beginPath(); c.arc(ex0,ey0,130,0,TAU); c.stroke(); c.setLineDash([]);
    c.fillStyle='#cfd8dc'; c.beginPath(); c.arc(mx,my,13,0,TAU); c.fill();
    label(c,tx('c.moon'),mx,clamp(my-28,20,520),THEME.ink,12);
    const kind=r.f>1.3?'c.spring':r.f<0.7?'c.neap':'c.between'; label(c,tx(kind),ex0,ey0+180,THEME.gold,15);
    // harbour wall with the water going up and down twice a day
    const hx=470, hy=60, hw=460, hh=200, mid=hy+120, amp=clamp(r.range,0,14)/14*80;
    c.fillStyle='#78909c'; c.fillRect(hx+hw-60,hy,60,hh); c.fillStyle=wcol(r.T,0.9);
    const lvl=mid-amp*Math.cos(fin?0:T*0.9); c.fillRect(hx,lvl,hw-60,hy+hh-lvl); c.strokeStyle='#ffffff'; c.lineWidth=2; c.strokeRect(hx,hy,hw,hh);
    c.font='26px '+CF; c.textAlign='center'; c.fillText('⛵',hx+150,lvl-6);
    c.strokeStyle=THEME.gold; c.setLineDash([5,5]); c.beginPath(); c.moveTo(hx,mid-amp); c.lineTo(hx+hw-60,mid-amp); c.moveTo(hx,mid+amp); c.lineTo(hx+hw-60,mid+amp); c.stroke(); c.setLineDash([]);
    label(c,tx('c.rng',{r:fmt(r.range,2)}),hx+hw-150,hy+hh+22,THEME.gold,13);
    // 2-day tide curve
    const gx=hx, gy=300, gw=hw, gh=200; c.fillStyle=THEME.panel; rr(c,gx,gy,gw,gh,10); c.fill();
    c.strokeStyle=THEME.grid; c.lineWidth=1; for(let i=0;i<=4;i++){ const x=gx+20+i*(gw-40)/4; c.beginPath(); c.moveTo(x,gy+20); c.lineTo(x,gy+gh-30); c.stroke(); }
    const n=fin?1:clamp((T%6)/4,0.05,1), ah=clamp(r.range,0,14)/14*70; c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath();
    for(let i=0;i<=120*n;i++){ const hr=i*0.4, x=gx+20+i*(gw-40)/120, y=gy+gh/2-10-ah*Math.cos(TAU*hr/12.42); i?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; ['0 h','12 h','24 h','36 h','48 h'].forEach((s,i)=>c.fillText(s,gx+20+i*(gw-40)/4,gy+gh-12));
    c.fillStyle=THEME.ink; c.textAlign='left'; c.fillText(tx('c.curve'),gx+14,gy+16,gw-28);
    RO.length=0; RO.push(tx('c.rng',{r:fmt(r.range,2)}),tx('c.rho',{d:fmt(r.d,1)}));
    readout(c,RO,16,470); return;
  }
  readout(c,RO,640,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{T:fmt(r.T,1),S:fmt(r.S,1),day:fmt(r.day,1),R:fmt(r.R,1)}),
    steps:[`ρ ≈ 1028.1 − 0.0735 × ${fmt(r.T,1)} − 0.0047 × ${fmt(r.T,1)}² + 0.78 × (${fmt(r.S,1)} − 35) = ${fmt(r.d,1)} kg/m³`,
      tx('s1b',{d:fmt(r.d,1),f:tx('f.'+r.fate)}),tx('s1c',{day:fmt(r.day,1),f:fmt(r.f,2),R:fmt(r.R,1),rg:fmt(r.range,2)})],
    ans:fmt(r.d,1)+' kg/m³ · '+tx('f.'+r.fate)+' · '+fmt(r.range,2)+' m'};
  const A=pick([[3,34.9],[0,34.5],[13,38.5],[4,35]]), B=pick([[25,36],[20,37.5],[28,35],[18,36.5]]), dA=rho(A[0],A[1]), dB=rho(B[0],B[1]);
  const q2={q:tx('q2',{T1:A[0],S1:A[1],T2:B[0],S2:B[1]}),steps:[`A: ρ ≈ ${fmt(dA,1)} kg/m³`,`B: ρ ≈ ${fmt(dB,1)} kg/m³`,tx('s2c')],ans:tx(dA>dB?'a2A':'a2B')};
  const Rm=pick([0.8,1.5,2,2.5,4,6]);
  const q3={q:tx('q3',{R:Rm}),steps:[tx('s3a'),`${Rm} × 1.46 = ${fmt(Rm*1.46,2)} m`,`${Rm} × 0.54 = ${fmt(Rm*0.54,2)} m`],ans:tx('a3',{s:fmt(Rm*1.46,2),n:fmt(Rm*0.54,2)})};
  const hh=pick([1,2,3,4,5,6,7,8]), mm=pick([0,10,20,30]), t1=hh*60+mm+745, t2=hh*60+mm+1490;
  const hm=x=>{ x%=1440; return String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0'); };
  const q4={q:tx('q4',{t:hm(hh*60+mm)}),steps:[tx('s4a'),`${hm(hh*60+mm)} + 12 h 25 min = ${hm(t1)}`,`${hm(t1)} + 12 h 25 min = ${hm(t2)} ${tx('s4b')}`],ans:hm(t1)+' · '+hm(t2)};
  return [cur,q2,q3,q4];
},
// "14 °C" → temperature; "35 g/kg", "35 psu", "salinity 35" → salinity; "7 days" / "day 7" / "new moon" → day of the lunar month; "3 m" → tidal range
parse(q,nums,setP,x){
  const use=v=>{ const n=nums.find(n=>n.kind!=='used'&&Math.abs(n.v-v)<1e-9); if(n) n.kind='used'; };
  nums.forEach(n=>{ if(n.kind==='angle'){ setP('T',n.v); n.kind='used'; } else if(n.kind==='mass'&&n.u==='g'){ setP('S',n.v); n.kind='used'; } else if(n.kind==='length'){ setP('R',n.v*n.f); n.kind='used'; } });
  let m=q.match(/(-?\d+(?:\.\d+)?)\s*(?:psu|ppt|‰|parts per thousand)/)||q.match(/salinity\s*(?:of\s*)?(\d+(?:\.\d+)?)/); if(m){ setP('S',+m[1]); use(+m[1]); }
  m=q.match(/(-?\d+(?:\.\d+)?)\s*(?:°\s*)?c\b/); if(m&&!nums.some(n=>n.kind==='used'&&n.v===+m[1])){ setP('T',+m[1]); use(+m[1]); }
  m=q.match(/(\d+(?:\.\d+)?)\s*days?\b/)||q.match(/\bday\s*(\d+(?:\.\d+)?)/);
  if(m){ setP('day',+m[1]); use(+m[1]); } else if(/new moon/.test(q)) setP('day',0); else if(/full moon/.test(q)) setP('day',14.5); else if(/quarter|half moon/.test(q)) setP('day',7.5); },
tests:[
  ["en","coastal upwelling off peru: cold water at 14 °C rises to the surface","upwelling",{"T":14}],
  ["en","thermohaline circulation: polar water at -1 °C with salinity 35 g/kg sinks","conveyor",{"T":-1,"S":35}],
  ["en","seawater density tank in the school lab: cold salty water at 5 °C, 40 g/kg","tank",{"T":5,"S":40}],
  ["en","tidal range at the harbour: the moon's range is 3 m, 7 days after new moon","tides",{"R":3,"day":7}],
  ["en","now double the tidal range","tides",{"R":6}],
  ["en","ocean conveyor belt: warm salty water 25 °C, salinity 37","conveyor",{"T":25,"S":37}]
],
i18n:{
 en:{
  "name":"Oceans: Currents, Thermohaline Circulation & Tides",
  "fsub":"ρ = density of sea water (kg/m³), T = temperature (°C), S = salinity (grams of salt in 1 kg of sea water); cold and salty water is denser and sinks. Tides: the Moon pulls hardest, the Sun adds or takes away about 46 %",
  "idea":"Winds push the top of the ocean into surface currents, and Earth's spin turns them sideways. Deep down, the ocean is stirred by density: water that is cold and salty is heavy enough to sink near the poles and creep along the sea floor for centuries. Twice a day the Moon's (and Sun's) pull raises the tides.",
  "p.T":"water temperature","p.S":"salinity","p.day":"days since new moon","p.R":"Moon's tidal range here",
  "ex.upwelling":"🐟 Coastal upwelling & fishing grounds","ex.conveyor":"🌊 The global ocean conveyor","ex.tank":"🧪 Density lab: cold, salty water sinks","ex.tides":"⚓ Spring & neap tides at a harbour",
  "v.rho":"density ρ","v.fate":"this water would","v.range":"tidal range today","v.sn":"spring · neap range","v.next":"time between high tides",
  "f.top":"stay at the surface","f.mid":"sink to middle depths","f.deep":"sink to the deep ocean",
  "t1":"Water at {T} °C with {S} g/kg of salt has a density of about {d} kg/m³, so it would {f}. Make it colder or saltier and it gets denser.",
  "t1t":"{day} days after new moon the tidal range is about {rg} m (the Moon alone would give {R} m). Sea water here at {T} °C and {S} g/kg has a density of {d} kg/m³.",
  "t2.upwelling":"Why: when wind blows along a coast, Earth's spin (the Coriolis effect) turns the moving surface water about 90° to the right in the northern hemisphere (left in the southern). If that pushes water away from the shore, cold water from below rises to replace it.",
  "t3.upwelling":"Ask: upwelling zones cover a tiny part of the ocean, yet they supply a large share of the world's fish catch. What does the rising water bring up from the deep?",
  "t4.upwelling":"Real coasts: Peru and Chile, California, Namibia and the Somali and Arabian Sea coasts in the summer monsoon. In an El Niño year the upwelling off Peru weakens, the water warms and the anchovy catch can collapse.",
  "t2.conveyor":"Why it moves: in the far North Atlantic and around Antarctica, sea water is cooled by icy winds, and sea ice leaves its salt behind as it freezes. This cold, salty water is the densest in the ocean, so it sinks and spreads along the bottom; it returns to the surface slowly, far away.",
  "t3.conveyor":"Ask: if lots of fresh meltwater from Greenland's ice pours into the North Atlantic, what happens to the density of the surface water there, and to the sinking?",
  "t4.conveyor":"One full trip of the conveyor takes on the order of 1000 years. It carries heat toward the poles (with the Gulf Stream) and oxygen to the deep sea. See also Weather & Climate for the wind-driven surface gyres.",
  "t2.tank":"How to run it: fill a clear tank with room-temperature water, then gently add a few drops of food colouring in water that is colder and saltier (or warmer and fresher). Dense water slides to the bottom and spreads; light water spreads across the top.",
  "t3.tank":"Ask: which wins, temperature or salt? Try warm but very salty water. (A few grams of salt can outweigh several degrees of warming.)",
  "t4.tank":"The same layering happens where rivers meet the sea: fresh river water floats over salty sea water in an estuary, like the Hooghly or the Chesapeake Bay, until tides and waves mix them.",
  "t2.tides":"Why two tides a day: the Moon pulls the near side of Earth more than the centre, and the centre more than the far side, so the oceans bulge on both sides. Earth turns under the two bulges, so most coasts get two high tides about 12 h 25 min apart.",
  "t3.tides":"Ask: at new moon and full moon the Sun, Earth and Moon line up. Why does that give the biggest tides (spring tides), and why are the quarter-moon (neap) tides the smallest?",
  "t4.tides":"Real ranges: most open coasts have 1–3 m, the Gulf of Khambhat in Gujarat over 8 m, and the Bay of Fundy in Canada about 16 m at spring tides. Harbour pilots, fishers and tidal power plants plan by tide tables. See Earth, Moon & Sun for the phases.",
  "q1":"On the board: sea water at {T} °C with salinity {S} g/kg, and a coast where the Moon alone gives a {R} m tidal range, {day} days after new moon. Find the density, say whether this water sinks below deep water (1027.8 kg/m³), and find today's tidal range.",
  "s1b":"{d} kg/m³ → this water would {f}",
  "s1c":"day {day}: range factor √(1 + 0.46² + 2 × 0.46 × cos(2 × 360° × day ÷ 29.53)) = {f}, so {R} m × {f} = {rg} m",
  "q2":"Water A is {T1} °C with {S1} g/kg of salt. Water B is {T2} °C with {S2} g/kg. Which one sinks under the other?",
  "s2c":"The denser water sinks and slides under the lighter water","a2A":"A sinks below B","a2B":"B sinks below A",
  "q3":"At a port the Moon alone would raise a {R} m tidal range. Estimate the range at spring tide and at neap tide.",
  "s3a":"The Sun adds about 46 % at new and full moon and takes away 46 % at the quarters","a3":"spring ≈ {s} m, neap ≈ {n} m",
  "q4":"High tide at a harbour is at {t} today. When are the next two high tides?",
  "s4a":"High tides come about every 12 h 25 min (half of the 24 h 50 min lunar day)","s4b":"(the next day)",
  "c.rho":"density ≈ {d} kg/m³","c.off":"surface water pushed offshore","c.up":"cold water rises ({T} °C)","c.nut":"nutrients from the deep",
  "c.wind":"wind along the coast","c.ekman":"water moves 90° right","c.eq":"equator","c.pole":"polar sea","c.ice":"sea ice",
  "c.warm":"warm surface current","c.deepc":"cold deep current","c.trip":"one trip ≈ 1000 years",
  "c.tankw":"tank: 20 °C, 35 g/kg, {d} kg/m³","c.sinks":"denser: it sinks","c.floats":"lighter: it floats up","c.hangs":"same density: it hangs","c.dye":"coloured test water",
  "c.sun":"to the Sun","c.moon":"Moon","c.spring":"spring tide: big range","c.neap":"neap tide: small range","c.between":"between spring and neap",
  "c.rng":"tidal range {r} m","c.curve":"water level over two days"
 }
},
kw:{
  en:{law:["ocean","oceans","thermohaline","upwelling","salinity","sea water density","seawater density","density of sea water","deep water","ocean conveyor","conveyor belt","tidal range","ocean circulation"],
    ex:{upwelling:["upwelling","fishing ground","anchovy","el niño","el nino","ekman","peru"],conveyor:["thermohaline","conveyor","deep water","deep ocean","north atlantic","sinks near the poles"],
      tank:["tank","lab","food colouring","food coloring","experiment","salty water"],tides:["tide","harbour","harbor","high tide time","port"]},
    param:{T:["temperature"],S:["salinity","salt"],R:["tidal","range"],day:["day"]},
    oc:["thermohaline","upwelling","salinity","sea water density","seawater density","density of sea water","ocean conveyor","conveyor belt","tidal range","deep ocean current","ocean circulation"]}
}
});
})(window.TB);
