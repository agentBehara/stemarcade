// Natural Hazards: Forecasting & Staying Safe (earthquakes, floods, cyclones, volcanoes, tsunamis) — STEM Arcade Teacher Board topic.
// Science and preparedness only. One file = one topic, every string in 6 languages. Run teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,person,pick}=TB;
const ID='hazards', tx=TB.tr(ID);
// Earthquake energy E = 10^(1.5 M + 4.8) J (each magnitude step: 10 × the ground motion, about 32 × the energy); 1 tonne of TNT = 4.18 × 10⁹ J.
// Tsunami speed in the open ocean v = √(g × depth) ≈ 713 km/h at 4000 m. Runoff from a town = rain × area × share that runs off.
const TAU=Math.PI*2, SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
const sci=x=>{ if(!(x>0)) return '0'; const e=Math.floor(Math.log10(x)), m=x/Math.pow(10,e); if(e<4) return fmt(x,0); return fmt(m,1)+' × 10'+String(e).split('').map(d=>SUP[+d]).join(''); };
TB.topic({
id:ID, subj:'bio', tab:'earth', ord:48.6, short:'E ∝ 10^(1.5 M)',
hint:[],
route:[{kw:'hz',s:12}],
formula:'E = 10^(1.5 M + 4.8) J,   t = d ÷ v',
params:{ M:{l:'p.M',u:'',min:2,max:9.5,step:0.1}, rain:{l:'p.rain',u:'mm',min:0,max:500,step:5}, d:{l:'p.d',u:'km',min:1,max:3000,step:1} },
examples:[
  {id:'quake',set:{M:6.5,rain:20,d:50}},
  {id:'flood',set:{M:5,rain:200,d:40}},
  {id:'cyclone',set:{M:5,rain:250,d:500}},
  {id:'volcano',set:{M:4,rain:10,d:8}},
  {id:'tsunami',set:{M:9.1,rain:0,d:2000}}
],
calc(p){ const M=clamp(+p.M||0,0,10), rain=clamp(+p.rain||0,0,2000), d=clamp(+p.d||0,0,20000);
  const E=Math.pow(10,1.5*M+4.8), tnt=E/4.184e9, amp=Math.pow(10,M-5), tt=d/713, tc=d/15, V=rain*6000, warn=Math.max(0,d/3.5-10), tf=d/5;
  return {M,rain,d,E,tnt,amp,tt,tc,V,warn,tf,safe:d>=10}; },
vals(p,r,ex){ return [[tx('p.M'),fmt(r.M,1)],[tx('v.E'),sci(r.E)+' J ≈ '+sci(r.tnt)+' '+tx('u.t')],[tx('v.amp'),fmt(r.amp,r.amp<1?3:0)+' ×'],[tx('p.d'),fmt(r.d)+' km'],
  [tx('v.tt'),fmt(r.tt,1)+' h'],[tx('v.tc'),fmt(r.tc,0)+' h'],[tx('v.warn'),fmt(r.warn,0)+' s'],[tx('p.rain'),fmt(r.rain)+' mm'],[tx('v.V'),sci(r.V)+' m³']]; },
simple(p,r,ex){ const M=fmt(r.M,1), d=fmt(r.d), id=ex.id, out=[];
  const hm=h=>h<1?`${fmt(h*60,0)} minutes`:`${fmt(h,h<10?1:0)} hours`, big=x=>x<1?fmt(x*1000,0)+' kg':x<1e6?fmt(x,0)+' tonnes':x<1e9?fmt(x/1e6,1)+' million tonnes':fmt(x/1e9,1)+' billion tonnes';
  const amp=r.amp>=1?`${fmt(r.amp,0)} times the shaking`:`only 1/${fmt(1/r.amp,0)} of the shaking`;
  const mag=`A magnitude ${M} quake releases energy like about <b>${big(r.tnt)} of TNT</b> (an explosive). Each step up in magnitude means 10 times more shaking and about 32 times more energy, so this has ${amp} of a magnitude 5.`;
  if(id==='quake'){ out.push(`An earthquake of magnitude ${M} (a number for how big it is) hits a town.`);
    out.push(`Earthquakes cannot be stopped or predicted to the day. Most harm comes from <b>buildings that fall</b>; strong, braced buildings stay up.`);
    out.push(mag); out.push(`Safety: <b>drop, cover, hold on</b> under a sturdy table, keep away from windows, and go outside only after the shaking stops.`); }
  else if(id==='flood'){ out.push(`${fmt(r.rain)} mm of rain falls in one day on a town of 10 km² (square kilometres).`);
    out.push(`A <b>flood</b> happens when rain falls faster than the ground can soak it up. Roofs and roads send water straight into drains and rivers.`);
    out.push(r.rain<=0?`With no rain, no water runs off and there is no flood risk from rain today.`:`Rain on the town = ${fmt(r.rain)} ÷ 1000 m × 10,000,000 m² = ${fmt(r.rain*10000)} m³. If 60 % runs off, about <b>${fmt(r.V)} m³</b> rushes into drains and rivers.`);
    out.push(`Safety: never walk or drive through flood water: 15 cm of moving water can knock a person down.`); }
  else if(id==='cyclone'){ out.push(`A cyclone (a huge spinning storm) is ${d} km from the coast, moving about 15 km/h, with ${fmt(r.rain)} mm of rain expected.`);
    out.push(`Satellites and computer models <b>forecast</b> its path days ahead. The earlier people move to shelters, the more lives are saved.`);
    out.push(`Time to reach the coast = distance ÷ speed = ${d} ÷ 15 ≈ <b>${hm(r.tc)}</b> to get ready.`);
    out.push(`Safety: follow official warnings, keep a kit (water, food, medicines, torch, papers), and move to a shelter when told.`); }
  else if(id==='volcano'){ out.push(`A village lies ${d} km from an active volcano. Small earthquakes (magnitude ${M}) shake under it.`);
    out.push(`Before an eruption, rising magma (melted rock) causes small quakes, makes the ground <b>swell</b> and changes the gases. Scientists watch all three.`);
    out.push(r.safe?`At ${d} km, the village is outside the 10 km danger zone, so it is <b>safer</b>, but ash can still fall there.`:`At ${d} km, the village is inside the 10 km danger zone: it must <b>evacuate</b> (leave) when a warning comes.`);
    out.push(`Safety: always obey exclusion zones; hot gas flows, ash and mudflows move very fast.`); }
  else { out.push(`A magnitude ${M} earthquake under the ocean starts a <b>tsunami</b> (a giant wave) ${d} km from the coast.`);
    out.push(`In deep ocean the wave is low but races at about 713 km/h, as fast as a jet plane. Near the shore it slows down and piles up into a high wall of water.`);
    out.push(`Time to reach the coast = ${d} ÷ 713 ≈ <b>${hm(r.tt)}</b>. Warning centres use this time to tell people to move.`);
    out.push(`Safety: if the sea suddenly pulls far back after a strong quake, run to <b>high ground</b> at once; do not wait for a warning.`); }
  out.push(`Try it: ${id==='flood'?'move the rain slider and watch the runoff in the right panel':id==='quake'?'raise the magnitude by 1 and see the energy jump about 32 times':'move the distance slider and watch the warning time change'}.`);
  return out; },
talk(p,r,ex){ return [tx('t1',{M:fmt(r.M,1),tnt:sci(r.tnt),amp:fmt(r.amp,r.amp<1?3:0),d:fmt(r.d),tt:fmt(r.tt,1),tc:fmt(r.tc,0),rain:fmt(r.rain),V:sci(r.V)}),tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0:t, RO=[];
  if(id==='quake'){
    sky(c,W,H,'#b3e5fc','#e1f5fe'); const A=clamp((r.M-2)*2.2,0,16), sh=fin?0:Math.sin(T*18)*A*Math.max(0,Math.sin(T*1.2));
    c.fillStyle='#8d6e63'; c.fillRect(0,420,W,120); c.save(); c.translate(sh,0);
    // two buildings: braced (left) and unbraced (right)
    c.fillStyle='#90a4ae'; c.fillRect(120,220,110,200); c.strokeStyle='#37474f'; c.lineWidth=4; c.beginPath(); c.moveTo(120,220); c.lineTo(230,420); c.moveTo(230,220); c.lineTo(120,420); c.stroke();
    c.save(); c.translate(400,420); c.rotate(r.M>7?sh*0.004:sh*0.0015); c.fillStyle='#bcaaa4'; c.fillRect(-55,-200,110,200); c.restore();
    for(let i=0;i<4;i++){ c.fillStyle='#e3f2fd'; c.fillRect(135+(i%2)*50,240+Math.floor(i/2)*80,30,30); }
    c.restore(); label(c,tx('c.braced'),175,460,THEME.good,12); label(c,tx('c.weak'),400,460,THEME.force,12);
    c.fillStyle=THEME.panel; rr(c,636,150,316,280,12); c.fill(); const x0=660, w=270, X=m=>x0+(m-2)/7.5*w;
    for(let m=2;m<=9;m++){ c.fillStyle=m<5?'#81c784':m<7?'#ffb74d':'#e57373'; c.fillRect(X(m),200,w/7.5-2,26); c.fillStyle=THEME.ink; c.font='700 11px '+CF; c.textAlign='center'; c.fillText(String(m),X(m)+w/15,244); }
    c.fillStyle=THEME.force; c.beginPath(); c.moveTo(X(r.M),192); c.lineTo(X(r.M)-8,176); c.lineTo(X(r.M)+8,176); c.fill(); c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.fillText('M '+fmt(r.M,1),794,172,300);
    c.font='700 12px '+CF; c.fillText(tx('c.step'),794,280,300); c.fillText(tx('c.dch'),794,312,300); c.fillStyle=THEME.muted; c.fillText(tx('c.early',{w:fmt(r.warn,0)}),794,344,300);
    RO.push('E ≈ '+sci(r.tnt)+' '+tx('u.t'));
  } else if(id==='flood'){
    sky(c,W,H,'#78909c','#b0bec5'); const lvl=clamp(r.rain/500,0,1), rise=(fin?1:clamp((T%7)/5,0.2,1))*lvl*110;
    for(let i=0;i<clamp(Math.round(r.rain/12),0,40);i++){ const f=fin?0.5:((T*1.4+i*0.37)%1); c.strokeStyle='rgba(30,136,229,0.7)'; c.lineWidth=2; const x=(i*53)%620+10, y=20+f*300; c.beginPath(); c.moveTo(x,y); c.lineTo(x-3,y+12); c.stroke(); }
    c.fillStyle='#2e7d32'; c.fillRect(0,330,180,210); for(let i=0;i<5;i++){ c.fillStyle='#1b5e20'; c.beginPath(); c.arc(30+i*34,320,18,0,TAU); c.fill(); }
    c.fillStyle='#9e9e9e'; c.fillRect(400,330,240,210); for(let i=0;i<4;i++){ c.fillStyle='#cfd8dc'; c.fillRect(420+i*55,250,40,80); }
    c.fillStyle='#5d4037'; c.beginPath(); c.moveTo(180,330); c.lineTo(230,470); c.lineTo(350,470); c.lineTo(400,330); c.fill();
    c.fillStyle='rgba(41,121,255,0.75)'; const wy=460-rise-20; c.beginPath(); c.moveTo(230-(460-wy)*0.35,wy); c.lineTo(370+(460-wy)*0.35,wy); c.lineTo(350,470); c.lineTo(230,470); c.fill();
    if(wy<335){ c.fillRect(400,wy,240,330-wy+5); c.fillRect(0,wy,180,330-wy+5); }
    arrow(c,90,350,90,410,THEME.vel,null,3); label(c,tx('c.soak'),90,430,THEME.ink,12); arrow(c,450,345,410,370,THEME.vel,null,4); label(c,tx('c.runoff'),520,470,THEME.ink,12);
    c.strokeStyle=THEME.force; c.setLineDash([6,5]); c.beginPath(); c.moveTo(200,360); c.lineTo(380,360); c.stroke(); c.setLineDash([]); label(c,tx('c.danger'),290,345,THEME.force,12);
    RO.push(tx('p.rain')+': '+fmt(r.rain)+' mm',tx('v.V')+': '+sci(r.V)+' m³');
  } else if(id==='cyclone'){
    sky(c,W,H,'#0d47a1','#1976d2'); c.fillStyle='#4e7d3a'; c.beginPath(); c.moveTo(640,0); c.lineTo(470,0); c.quadraticCurveTo(430,200,500,320); c.quadraticCurveTo(560,420,520,540); c.lineTo(640,540); c.fill();
    const cy0=300, cx=clamp(470-r.d*0.4,40,430), rot=fin?0:-T*1.5; for(let arm=0;arm<3;arm++){ c.strokeStyle='rgba(255,255,255,0.8)'; c.lineWidth=8; c.beginPath(); for(let i=0;i<=24;i++){ const f=i/24, a=arm*TAU/3+rot+f*3.5, R=8+f*55; c.lineTo(cx+R*Math.cos(a),cy0+R*Math.sin(a)); } c.stroke(); }
    c.fillStyle='rgba(255,213,79,0.18)'; c.beginPath(); c.moveTo(cx,cy0-20); c.lineTo(520,cy0-110); c.lineTo(520,cy0+110); c.lineTo(cx,cy0+20); c.fill(); label(c,tx('c.cone'),clamp((cx+520)/2,100,500),cy0-80,THEME.gold,12);
    [[560,250],[590,330],[555,400]].forEach(([x,y])=>{ c.fillStyle='#fff'; c.fillRect(x-10,y-8,20,16); c.fillStyle='#d32f2f'; c.beginPath(); c.moveTo(x-12,y-8); c.lineTo(x,y-18); c.lineTo(x+12,y-8); c.fill(); });
    label(c,tx('c.shelter'),575,450,THEME.ink,12); label(c,tx('c.landfall',{h:fmt(r.tc,0)}),300,60,THEME.ink,14);
    c.fillStyle=THEME.panel; rr(c,636,150,316,200,12); c.fill(); c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center';
    ['c.w1','c.w2','c.w3','c.w4'].forEach((k,i)=>{ c.fillStyle=i===(r.tc<12?3:r.tc<24?2:r.tc<48?1:0)?THEME.force:THEME.ink; c.fillText(tx(k),794,186+i*40,300); });
    RO.push(tx('p.d')+': '+fmt(r.d)+' km',tx('p.rain')+': '+fmt(r.rain)+' mm');
  } else if(id==='volcano'){
    sky(c,W,H,'#90a4ae','#cfd8dc'); const vx=200; c.fillStyle='#6d4c41'; c.beginPath(); c.moveTo(20,460); c.lineTo(vx-30,180); c.lineTo(vx+30,180); c.lineTo(380,460); c.fill();
    for(let i=0;i<5;i++){ const f=fin?0.5:((T*0.3+i/5)%1); c.fillStyle='rgba(120,120,120,'+(0.7-f*0.6)+')'; c.beginPath(); c.arc(vx+f*40,170-f*130,14+f*20,0,TAU); c.fill(); }
    c.fillStyle='#795548'; c.fillRect(0,460,W,80); const km=24; [5,10,20].forEach((R,i)=>{ c.strokeStyle=['#d32f2f','#ff9800','#fdd835'][i]; c.lineWidth=2; c.setLineDash([6,5]); c.beginPath(); c.ellipse(vx,470,R*km,18+R*1.5,0,Math.PI,TAU); c.stroke(); c.setLineDash([]); label(c,R+' km',vx+R*km,452-R*1.5,THEME.ink,11); });
    const hx=clamp(vx+r.d*km,240,620); c.fillStyle=r.safe?'#43a047':'#e53935'; c.fillRect(hx-14,440,28,20); c.beginPath(); c.moveTo(hx-16,440); c.lineTo(hx,426); c.lineTo(hx+16,440); c.fill();
    label(c,tx(r.safe?'c.safe':'c.evac'),hx,410,r.safe?THEME.good:THEME.force,12);
    [[vx-60,300,'c.seis'],[vx+70,330,'c.gps'],[vx+10,120,'c.gas']].forEach(([x,y,k])=>{ c.fillStyle='#ffeb3b'; c.fillRect(x-5,y-5,10,10); label(c,tx(k),x,y-18,THEME.ink,11); });
    RO.push(tx('p.d')+': '+fmt(r.d)+' km',tx('c.zone'));
  } else { // tsunami
    sky(c,W,H,'#e1f5fe','#ffffff'); const sea=200, X=k=>40+k/Math.max(r.d,1)*520, f=fin?1:((T*0.18)%1.1), wx=X(clamp(f,0,1)*r.d);
    c.fillStyle='#1565c0'; c.beginPath(); c.moveTo(0,sea); c.lineTo(560,sea); c.lineTo(560,260); c.lineTo(620,240); c.lineTo(620,200); c.lineTo(W,200); c.lineTo(W,540); c.lineTo(0,540); c.fill();
    c.fillStyle='#5d4037'; c.beginPath(); c.moveTo(0,500); c.lineTo(450,500); c.lineTo(600,250); c.lineTo(W,200); c.lineTo(W,540); c.lineTo(0,540); c.fill(); c.fillStyle='#c8a165'; c.fillRect(600,190,W-600,12);
    const hgt=wx>450?6+(wx-450)/150*40:6; c.fillStyle='#64b5f6'; c.beginPath(); c.moveTo(wx-60,sea); c.quadraticCurveTo(wx,sea-hgt*2,wx+60,sea); c.fill();
    c.fillStyle='#ffeb3b'; c.beginPath(); c.arc(40,500,7,0,TAU); c.fill(); label(c,tx('c.qk'),60,470,THEME.ink,12); label(c,tx('c.deep'),220,300,'#ffffff',12); label(c,tx('c.shallow'),560,170,THEME.ink,12);
    label(c,tx('c.arrive',{h:fmt(r.tt,1)}),320,120,THEME.force,14); label(c,tx('c.higher'),700,300,THEME.ink,12);
    c.fillStyle='#d32f2f'; c.fillRect(760,140,8,50); c.beginPath(); c.moveTo(768,140); c.lineTo(790,150); c.lineTo(768,160); c.fill(); label(c,tx('c.siren'),790,120,THEME.force,12);
    RO.push(tx('p.d')+': '+fmt(r.d)+' km','v ≈ 713 km/h');
  }
  if(RO.length) readout(c,RO,640,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{M:fmt(r.M,1),d:fmt(r.d),rain:fmt(r.rain)}),steps:[`E = 10^(1.5 × ${fmt(r.M,1)} + 4.8) = ${sci(r.E)} J ≈ ${sci(r.tnt)} ${tx('u.t')}`,`t = ${fmt(r.d)} km ÷ 713 km/h = ${fmt(r.tt,1)} h`,
    tx('s1c',{rain:fmt(r.rain),V:sci(r.V)})],ans:tx('a1',{tnt:sci(r.tnt),tt:fmt(r.tt,1),V:sci(r.V)})};
  const P=pick([[6,5],[7,5],[8,6],[9,7],[7,6]]), dM=P[0]-P[1];
  const q2={q:tx('q2',{a:P[0],b:P[1]}),steps:[tx('s2a',{n:dM,x:fmt(Math.pow(10,dM))}),tx('s2b',{n:dM,e:fmt(Math.pow(31.6,dM),0)})],ans:tx('a2',{x:fmt(Math.pow(10,dM)),e:fmt(Math.pow(31.6,dM),0)})};
  const x3=pick([300,700,1500,2100]); const q3={q:tx('q3',{x:x3}),steps:['v = √(9.8 × 4000) ≈ 198 m/s ≈ 713 km/h',`t = ${x3} ÷ 713 = ${fmt(x3/713,2)} h ≈ ${fmt(x3/713*60,0)} ${tx('u.min')}`],ans:fmt(x3/713*60,0)+' '+tx('u.min')};
  const r4=pick([50,100,150]), A4=pick([2,5,10]), p4=pick([30,60,90]), V4=r4/1000*A4*1e6*p4/100;
  const q4={q:tx('q4',{r:r4,A:A4,p:p4}),steps:[`${r4} mm = ${fmt(r4/1000,2)} m; ${A4} km² = ${fmt(A4*1e6)} m²`,`${fmt(r4/1000,2)} × ${fmt(A4*1e6)} × ${p4/100} = ${fmt(V4)} m³`],ans:fmt(V4)+' m³'};
  return [cur,q2,q3,q4];
},
// "magnitude 7.2" / "M7" → magnitude; "200 mm" of rain → rain; "500 km" away → distance
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase();
  nums.forEach(n=>{ if(n.kind==='used') return; const m=raw.slice(n.at).match(/^-?\d+(?:\.\d+)?/), a=raw.slice(n.at+(m?m[0].length:0)).trim(), b=raw.slice(Math.max(0,n.at-14),n.at);
    if(/(magnitud\S*|\bm|तीव्रता|परिमाण|తీవ్రత|పరిమాణం|அளவு|ரிக்டர்|ತೀವ್ರತೆ|ಪ್ರಮಾಣ)\s*$/.test(b)&&n.v<=10){ setP('M',n.v); n.kind='used'; return; }
    if(/^(mm|मिमी|మి\.మీ|மி\.மீ|ಮಿ\.ಮೀ)/.test(a)){ setP('rain',n.v); n.kind='used'; return; }
    if(/^(km|किमी|కి\.మీ|கி\.மீ|ಕಿ\.ಮೀ)/.test(a)){ setP('d',n.v); n.kind='used'; return; }
    if(!n.kind&&!x.p.M_&&n.v>=2&&n.v<=9.5&&/(earthquake|quake|sismo|terremoto|भूकंप|భూకంప|நிலநடுக்க|ಭೂಕಂಪ)/.test(raw)){ setP('M',n.v); n.kind='used'; } }); },
tests:[
  ["en","earthquake of magnitude 6.5, 50 km away: safe buildings","quake",{"M":6.5,"d":50}],
  ["en","flood risk: 200 mm of rain in a day on a town","flood",{"rain":200}],
  ["en","cyclone warning and evacuation: storm 500 km from the coast","cyclone",{"d":500}],
  ["en","volcano monitoring and exclusion zone: village 8 km away","volcano",{"d":8}],
  ["en","tsunami warning: magnitude 9.1 earthquake 2000 km away","tsunami",{"M":9.1,"d":2000}],
  ["es","alerta de tsunami: terremoto de magnitud 8.5 a 1500 km","tsunami",{"M":8.5,"d":1500}],
  ["hi","बाढ़ का ख़तरा: एक दिन में 300 mm वर्षा","flood",{"rain":300}],
  ["te","భూకంపం తీవ్రత 7, సురక్షిత భవనాలు","quake",{"M":7}],
  ["ta","சுனாமி எச்சரிக்கை: 2000 km தொலைவில் நிலநடுக்கம்","tsunami",{"d":2000}],
  ["kn","ನೈಸರ್ಗಿಕ ವಿಕೋಪ: ಚಂಡಮಾರುತ ಎಚ್ಚರಿಕೆ ಮತ್ತು ಸ್ಥಳಾಂತರ, ಕರಾವಳಿಯಿಂದ 400 km","cyclone",{"d":400}]
],
i18n:{
 en:{
  "name":"Natural Hazards: Forecasting & Staying Safe",
  "fsub":"E = energy released by an earthquake of magnitude M (each step: 10 × the ground motion, about 32 × the energy); t = warning time for a hazard d km away moving at speed v",
  "idea":"Natural hazards such as earthquakes, floods, cyclones, volcanic eruptions and tsunamis cannot be stopped, but science can map where they happen, measure them and forecast many of them. Early warnings, safer buildings, land-use planning and practised safety drills turn hazards into far smaller disasters.",
  "p.M":"earthquake magnitude M","p.rain":"rain in one day","p.d":"distance away",
  "ex.quake":"📈 Earthquake magnitude & safe buildings","ex.flood":"🌧️ Floods: rain and runoff","ex.cyclone":"🌀 Cyclone forecasts & evacuation","ex.volcano":"🌋 Watching a volcano","ex.tsunami":"🌊 Tsunami warning",
  "v.E":"energy released","v.amp":"ground motion vs magnitude 5","v.tt":"tsunami arrival","v.tc":"cyclone arrival (15 km/h)","v.warn":"earthquake early warning","v.V":"runoff from a 10 km² town",
  "u.t":"tonnes of TNT","u.min":"min",
  "t1":"A magnitude {M} earthquake releases about {tnt} tonnes of TNT of energy, with {amp} × the ground motion of a magnitude 5. From {d} km away a tsunami would arrive in about {tt} h, and a cyclone moving 15 km/h in about {tc} h. {rain} mm of rain on a 10 km² town sends about {V} m³ of water into drains and rivers.",
  "t2.quake":"Why magnitude matters: the scale is logarithmic, so magnitude 7 shakes the ground 10 times more than magnitude 6 and releases about 32 times the energy. Most damage comes from buildings that fall; well-designed, braced buildings stay up.",
  "t3.quake":"Ask: during shaking, what should you do? (Drop, cover under a sturdy table, hold on; stay away from windows; go out only after the shaking stops.)",
  "t4.quake":"India's seismic zone map and building codes (BIS) and the US codes ask for stronger design in high-risk areas. Earthquakes cannot be predicted to the day, but hazard maps show where strong shaking is likely.",
  "t2.flood":"Why floods happen: heavy rain falls faster than soil can soak it up. Forests and fields absorb much of it; roofs, roads and concrete send most of it straight into drains and rivers, so the water rises quickly.",
  "t3.flood":"Ask: how could a town reduce flooding? (Keep wetlands and lakes, plant trees, use permeable paving, clean drains, harvest rainwater, avoid building on floodplains.)",
  "t4.flood":"Flood forecasts use rain gauges, river gauges and weather radar. Never walk or drive through flood water: 15 cm of moving water can knock a person down and 60 cm can carry a car.",
  "t2.cyclone":"Forecasting: satellites, radar and computer models track a cyclone and predict its path days ahead; the cone shows where the centre is likely to go. The earlier people move to shelters, the more lives are saved.",
  "t3.cyclone":"Ask: what should a family's emergency kit contain? (Water, dry food, medicines, torch, radio, important papers, phone charger.)",
  "t4.cyclone":"Odisha's warning system, cyclone shelters and evacuation of about a million people cut deaths from about 10 000 in the 1999 super cyclone to a few dozen in Cyclone Phailin (2013). The USA uses hurricane watches and warnings in the same way.",
  "t2.volcano":"Watching a volcano: before an eruption, magma moving up causes small earthquakes, makes the ground swell and changes the gases released. Scientists measure all three to give warnings.",
  "t3.volcano":"Ask: why do authorities set exclusion zones of several kilometres around an active volcano? (Ash, hot gas flows, falling rocks, mudflows.)",
  "t4.volcano":"India's only active volcano is on Barren Island in the Andaman Sea; the USA has active volcanoes in Hawaii, Alaska and the Cascades (Mount St Helens). Volcanic soils are also very fertile.",
  "t2.tsunami":"Why tsunamis are fast and tall: an undersea earthquake lifts a huge column of water. In deep ocean the wave travels about 700 km/h but is low; near the shore it slows and piles up into a high wall of water.",
  "t3.tsunami":"Ask: the sea suddenly pulls far back from the beach after a strong earthquake. What should you do? (Move to high ground at once; do not wait for an official warning.)",
  "t4.tsunami":"After the 2004 Indian Ocean tsunami, India set up its Tsunami Warning Centre (INCOIS, Hyderabad), which can issue alerts within minutes; the USA runs the Pacific Tsunami Warning Center.",
  "q1":"On the board: an earthquake of magnitude {M}, a coast {d} km away, and {rain} mm of rain on a 10 km² town (60 % runs off). Find the energy, the tsunami arrival time, and the runoff volume.",
  "s1c":"Runoff = {rain} mm × 10 km² × 0.6 = {V} m³","a1":"≈ {tnt} tonnes of TNT; {tt} h; {V} m³",
  "q2":"How many times more ground motion, and about how much more energy, does a magnitude {a} earthquake have than a magnitude {b}?",
  "s2a":"Motion: 10 to the power {n} = {x} ×","s2b":"Energy: about 31.6 to the power {n} = {e} ×","a2":"{x} × the motion, about {e} × the energy",
  "q3":"A tsunami crosses an ocean 4000 m deep. How long does it take to reach a coast {x} km away? (v = √(g × depth))",
  "q4":"{r} mm of rain falls on a {A} km² town and {p} % of it runs off. How many cubic metres of water flow into the drains?",
  "c.braced":"braced, well built","c.weak":"weak building","c.step":"+1 magnitude = 10 × motion, ≈ 32 × energy","c.dch":"drop · cover · hold on","c.early":"early warning ≈ {w} s before strong shaking",
  "c.soak":"forest soaks it up","c.runoff":"concrete: fast runoff","c.danger":"danger level","c.cone":"forecast cone","c.shelter":"cyclone shelters","c.landfall":"landfall in ≈ {h} h",
  "c.w1":"watch: be ready","c.w2":"alert: prepare","c.w3":"warning: move to shelter","c.w4":"danger: stay inside",
  "c.seis":"seismometer","c.gps":"ground swelling","c.gas":"gas sensor","c.safe":"outside the danger zone","c.evac":"evacuate","c.zone":"exclusion zones 5 · 10 · 20 km",
  "c.qk":"undersea quake","c.deep":"deep: fast, low","c.shallow":"shallow: slows, grows tall","c.arrive":"arrives in ≈ {h} h","c.higher":"go to high ground","c.siren":"warning siren"
 },
 es:{
  "name":"Riesgos naturales: previsión y seguridad",
  "fsub":"E = energía liberada por un terremoto de magnitud M (cada punto: 10 × el movimiento del suelo, unas 32 × la energía); t = tiempo de aviso para un fenómeno a d km que avanza a velocidad v",
  "idea":"Los riesgos naturales, como terremotos, inundaciones, ciclones, erupciones y tsunamis, no se pueden detener, pero la ciencia puede cartografiar dónde ocurren, medirlos y prever muchos de ellos. Los avisos tempranos, los edificios más seguros, la planificación del suelo y los simulacros convierten los riesgos en desastres mucho menores.",
  "p.M":"magnitud del terremoto M","p.rain":"lluvia en un día","p.d":"distancia",
  "ex.quake":"📈 Magnitud de un terremoto y edificios seguros","ex.flood":"🌧️ Inundaciones: lluvia y escorrentía","ex.cyclone":"🌀 Previsión de ciclones y evacuación","ex.volcano":"🌋 Vigilar un volcán","ex.tsunami":"🌊 Alerta de tsunami",
  "v.E":"energía liberada","v.amp":"movimiento del suelo frente a magnitud 5","v.tt":"llegada del tsunami","v.tc":"llegada del ciclón (15 km/h)","v.warn":"alerta sísmica temprana","v.V":"escorrentía de un pueblo de 10 km²",
  "u.t":"toneladas de TNT","u.min":"minutos",
  "t1":"Un terremoto de magnitud {M} libera unas {tnt} toneladas de TNT de energía, con {amp} × el movimiento del suelo de uno de magnitud 5. Desde {d} km un tsunami llegaría en unas {tt} h y un ciclón a 15 km/h en unas {tc} h. {rain} mm de lluvia sobre un pueblo de 10 km² envían unos {V} m³ de agua a desagües y ríos.",
  "t2.quake":"Por qué importa la magnitud: la escala es logarítmica, así que magnitud 7 mueve el suelo 10 veces más que magnitud 6 y libera unas 32 veces más energía. Casi todo el daño viene de edificios que caen; los bien diseñados y arriostrados aguantan.",
  "t3.quake":"Pregunta: durante el temblor, ¿qué debes hacer? (Agáchate, cúbrete bajo una mesa firme, sujétate; aléjate de ventanas; sal solo cuando pare.)",
  "t4.quake":"El mapa de zonas sísmicas y las normas de construcción de la India (BIS) y las de EE. UU. exigen diseños más fuertes en zonas de alto riesgo. Los terremotos no se pueden predecir al día, pero los mapas de peligro muestran dónde es probable un temblor fuerte.",
  "t2.flood":"Por qué hay inundaciones: la lluvia fuerte cae más rápido de lo que el suelo puede absorber. Bosques y campos absorben mucha; tejados, calles y hormigón la mandan casi toda a desagües y ríos, así que el agua sube rápido.",
  "t3.flood":"Pregunta: ¿cómo puede un pueblo reducir las inundaciones? (Conservar humedales y lagos, plantar árboles, usar pavimento permeable, limpiar desagües, recoger agua de lluvia, no construir en llanuras inundables.)",
  "t4.flood":"Las previsiones usan pluviómetros, medidores en ríos y radar meteorológico. Nunca camines ni conduzcas por agua de inundación: 15 cm de agua en movimiento pueden tirar a una persona y 60 cm arrastrar un coche.",
  "t2.cyclone":"Previsión: satélites, radar y modelos informáticos siguen un ciclón y predicen su trayectoria con días de antelación; el cono muestra por dónde es probable que vaya el centro. Cuanto antes se va la gente a los refugios, más vidas se salvan.",
  "t3.cyclone":"Pregunta: ¿qué debe llevar el kit de emergencia de una familia? (Agua, comida seca, medicinas, linterna, radio, documentos, cargador.)",
  "t4.cyclone":"El sistema de avisos de Odisha, sus refugios y la evacuación de cerca de un millón de personas bajaron las muertes de unas 10 000 en el superciclón de 1999 a unas pocas decenas con el ciclón Phailin (2013). EE. UU. usa vigilancias y avisos de huracán de la misma forma.",
  "t2.volcano":"Vigilar un volcán: antes de una erupción, el magma que sube causa pequeños sismos, hincha el suelo y cambia los gases que salen. Los científicos miden las tres cosas para avisar.",
  "t3.volcano":"Pregunta: ¿por qué las autoridades fijan zonas de exclusión de varios kilómetros alrededor de un volcán activo? (Ceniza, flujos de gas caliente, rocas que caen, coladas de barro.)",
  "t4.volcano":"El único volcán activo de la India está en la isla Barren, en el mar de Andamán; EE. UU. tiene volcanes activos en Hawái, Alaska y las Cascadas (monte Santa Helena). Los suelos volcánicos además son muy fértiles.",
  "t2.tsunami":"Por qué los tsunamis son rápidos y altos: un terremoto submarino levanta una enorme columna de agua. En el océano profundo la ola va a unos 700 km/h pero es baja; cerca de la costa frena y se amontona en un muro de agua alto.",
  "t3.tsunami":"Pregunta: tras un terremoto fuerte el mar se retira de golpe de la playa. ¿Qué debes hacer? (Subir a un lugar alto enseguida; no esperar el aviso oficial.)",
  "t4.tsunami":"Tras el tsunami del océano Índico de 2004, la India creó su Centro de Alerta de Tsunamis (INCOIS, Hyderabad), que avisa en minutos; EE. UU. tiene el Centro de Alerta de Tsunamis del Pacífico.",
  "q1":"En la pizarra: un terremoto de magnitud {M}, una costa a {d} km y {rain} mm de lluvia sobre un pueblo de 10 km² (escurre el 60 %). Halla la energía, el tiempo de llegada del tsunami y el volumen de escorrentía.",
  "s1c":"Escorrentía = {rain} mm × 10 km² × 0,6 = {V} m³","a1":"≈ {tnt} toneladas de TNT; {tt} h; {V} m³",
  "q2":"¿Cuántas veces más movimiento del suelo, y cuánta más energía aproximada, tiene un terremoto de magnitud {a} que uno de {b}?",
  "s2a":"Movimiento: 10 elevado a {n} = {x} ×","s2b":"Energía: unas 31,6 elevado a {n} = {e} ×","a2":"{x} × el movimiento, unas {e} × la energía",
  "q3":"Un tsunami cruza un océano de 4000 m de profundidad. ¿Cuánto tarda en llegar a una costa a {x} km? (v = √(g × profundidad))",
  "q4":"Caen {r} mm de lluvia sobre un pueblo de {A} km² y escurre el {p} %. ¿Cuántos metros cúbicos van a los desagües?",
  "c.braced":"arriostrado, bien hecho","c.weak":"edificio débil","c.step":"+1 de magnitud = 10 × movimiento, ≈ 32 × energía","c.dch":"agáchate · cúbrete · sujétate","c.early":"alerta temprana ≈ {w} s antes del temblor fuerte",
  "c.soak":"el bosque la absorbe","c.runoff":"hormigón: escorrentía rápida","c.danger":"nivel de peligro","c.cone":"cono de previsión","c.shelter":"refugios contra ciclones","c.landfall":"toca tierra en ≈ {h} h",
  "c.w1":"vigilancia: atentos","c.w2":"alerta: prepárate","c.w3":"aviso: ve al refugio","c.w4":"peligro: quédate dentro",
  "c.seis":"sismómetro","c.gps":"hinchazón del suelo","c.gas":"sensor de gases","c.safe":"fuera de la zona de peligro","c.evac":"evacuar","c.zone":"zonas de exclusión 5 · 10 · 20 km",
  "c.qk":"terremoto submarino","c.deep":"profundo: rápida y baja","c.shallow":"poco profundo: frena y crece","c.arrive":"llega en ≈ {h} h","c.higher":"sube a un lugar alto","c.siren":"sirena de alerta"
 },
 hi:{
  "name":"प्राकृतिक आपदाएँ: पूर्वानुमान और सुरक्षा",
  "fsub":"E = परिमाण M के भूकंप से निकली ऊर्जा (हर एक अंक: ज़मीन की गति 10 गुना, ऊर्जा लगभग 32 गुना); t = d km दूर से v चाल से आती आपदा के लिए चेतावनी का समय",
  "idea":"भूकंप, बाढ़, चक्रवात, ज्वालामुखी विस्फोट और सुनामी जैसी प्राकृतिक आपदाएँ रोकी नहीं जा सकतीं, पर विज्ञान यह मानचित्रित कर सकता है कि वे कहाँ होती हैं, उन्हें माप सकता है और कई का पूर्वानुमान लगा सकता है। समय पर चेतावनी, सुरक्षित भवन, भूमि-उपयोग योजना और अभ्यास की गई सुरक्षा ड्रिल आपदाओं के नुकसान को बहुत घटा देती हैं।",
  "p.M":"भूकंप का परिमाण M","p.rain":"एक दिन की वर्षा","p.d":"दूरी",
  "ex.quake":"📈 भूकंप का परिमाण और सुरक्षित भवन","ex.flood":"🌧️ बाढ़: वर्षा और अपवाह","ex.cyclone":"🌀 चक्रवात पूर्वानुमान और निकासी","ex.volcano":"🌋 ज्वालामुखी की निगरानी","ex.tsunami":"🌊 सुनामी चेतावनी",
  "v.E":"निकली ऊर्जा","v.amp":"परिमाण 5 की तुलना में ज़मीन की गति","v.tt":"सुनामी पहुँचने का समय","v.tc":"चक्रवात पहुँचने का समय (15 km/h)","v.warn":"भूकंप की पूर्व-चेतावनी","v.V":"10 km² के नगर से अपवाह",
  "u.t":"टन टीएनटी","u.min":"मिनट",
  "t1":"परिमाण {M} का भूकंप लगभग {tnt} टन टीएनटी जितनी ऊर्जा छोड़ता है, और ज़मीन को परिमाण 5 से {amp} गुना हिलाता है। {d} km दूर से सुनामी लगभग {tt} घंटे में और 15 km/h से चलता चक्रवात लगभग {tc} घंटे में पहुँचेगा। 10 km² के नगर पर {rain} mm वर्षा लगभग {V} m³ पानी नालियों और नदियों में भेजती है।",
  "t2.quake":"परिमाण क्यों मायने रखता है: पैमाना लघुगणकीय है, इसलिए परिमाण 7 ज़मीन को परिमाण 6 से 10 गुना अधिक हिलाता है और लगभग 32 गुना ऊर्जा छोड़ता है। अधिकतर नुकसान गिरते भवनों से होता है; अच्छी तरह बने, मज़बूत भवन खड़े रहते हैं।",
  "t3.quake":"पूछिए: झटकों के समय क्या करना चाहिए? (झुकें, मज़बूत मेज़ के नीचे छिपें, पकड़े रहें; खिड़कियों से दूर रहें; झटके रुकने पर ही बाहर जाएँ।)",
  "t4.quake":"भारत का भूकंपीय क्षेत्र मानचित्र और भवन संहिता (बी.आई.एस.) तथा अमेरिका की संहिताएँ उच्च जोखिम वाले क्षेत्रों में मज़बूत डिज़ाइन माँगती हैं। भूकंप की तारीख़ नहीं बताई जा सकती, पर संकट मानचित्र दिखाते हैं कि तेज़ झटके कहाँ संभावित हैं।",
  "t2.flood":"बाढ़ क्यों आती है: भारी वर्षा इतनी तेज़ गिरती है कि मिट्टी उसे सोख नहीं पाती। जंगल और खेत बहुत-सा पानी सोखते हैं; छतें, सड़कें और कंक्रीट लगभग सब नालियों और नदियों में भेज देते हैं, इसलिए पानी जल्दी चढ़ता है।",
  "t3.flood":"पूछिए: एक नगर बाढ़ कैसे घटा सकता है? (आर्द्रभूमियाँ और झीलें बचाएँ, पेड़ लगाएँ, पानी सोखने वाले फ़र्श, साफ़ नालियाँ, वर्षा जल संचयन, बाढ़ के मैदानों पर निर्माण न करें।)",
  "t4.flood":"बाढ़ पूर्वानुमान वर्षामापी, नदी जलस्तर मापी और मौसम रडार से होता है। बाढ़ के पानी में कभी पैदल न चलें, न गाड़ी चलाएँ: 15 cm बहता पानी व्यक्ति को गिरा सकता है और 60 cm कार बहा सकता है।",
  "t2.cyclone":"पूर्वानुमान: उपग्रह, रडार और कंप्यूटर मॉडल चक्रवात पर नज़र रखते हैं और कई दिन पहले उसका मार्ग बताते हैं; शंकु दिखाता है कि केंद्र कहाँ जा सकता है। लोग जितनी जल्दी आश्रयों में जाते हैं, उतनी अधिक जानें बचती हैं।",
  "t3.cyclone":"पूछिए: एक परिवार की आपात किट में क्या होना चाहिए? (पानी, सूखा भोजन, दवाइयाँ, टॉर्च, रेडियो, ज़रूरी काग़ज़, फ़ोन चार्जर।)",
  "t4.cyclone":"ओडिशा की चेतावनी व्यवस्था, चक्रवात आश्रयों और लगभग दस लाख लोगों की निकासी ने मौतें 1999 के महाचक्रवात की लगभग 10 000 से घटाकर चक्रवात फ़ैलिन (2013) में कुछ दर्जन तक कर दीं। अमेरिका भी इसी तरह हरिकेन वॉच और चेतावनियाँ देता है।",
  "t2.volcano":"ज्वालामुखी की निगरानी: विस्फोट से पहले ऊपर आता मैग्मा छोटे भूकंप लाता है, ज़मीन फुलाता है और निकलने वाली गैसें बदलता है। वैज्ञानिक चेतावनी देने के लिए तीनों को मापते हैं।",
  "t3.volcano":"पूछिए: सक्रिय ज्वालामुखी के चारों ओर कई किलोमीटर का प्रतिबंधित क्षेत्र क्यों रखा जाता है? (राख, गर्म गैसों के प्रवाह, गिरती चट्टानें, कीचड़ के बहाव।)",
  "t4.volcano":"भारत का एकमात्र सक्रिय ज्वालामुखी अंडमान सागर के बैरन द्वीप पर है; अमेरिका में हवाई, अलास्का और कैस्केड (माउंट सेंट हेलेंस) में सक्रिय ज्वालामुखी हैं। ज्वालामुखी मिट्टी बहुत उपजाऊ भी होती है।",
  "t2.tsunami":"सुनामी तेज़ और ऊँची क्यों: समुद्र के नीचे का भूकंप पानी के विशाल स्तंभ को उठाता है। गहरे महासागर में लहर लगभग 700 km/h से चलती है पर नीची होती है; तट के पास वह धीमी होकर पानी की ऊँची दीवार बन जाती है।",
  "t3.tsunami":"पूछिए: तेज़ भूकंप के बाद समुद्र अचानक तट से बहुत पीछे हट जाए तो क्या करें? (तुरंत ऊँची जगह जाएँ; आधिकारिक चेतावनी की प्रतीक्षा न करें।)",
  "t4.tsunami":"2004 की हिंद महासागर सुनामी के बाद भारत ने अपना सुनामी चेतावनी केंद्र (इनकॉइस, हैदराबाद) बनाया, जो मिनटों में अलर्ट दे सकता है; अमेरिका प्रशांत सुनामी चेतावनी केंद्र चलाता है।",
  "q1":"बोर्ड पर: परिमाण {M} का भूकंप, {d} km दूर तट, और 10 km² के नगर पर {rain} mm वर्षा (60 % बहकर जाती है)। ऊर्जा, सुनामी के पहुँचने का समय और अपवाह का आयतन ज्ञात कीजिए।",
  "s1c":"अपवाह = {rain} mm × 10 km² × 0.6 = {V} m³","a1":"≈ {tnt} टन टीएनटी; {tt} घंटे; {V} m³",
  "q2":"परिमाण {a} का भूकंप परिमाण {b} वाले से कितने गुना अधिक ज़मीन हिलाता है, और लगभग कितनी गुना अधिक ऊर्जा छोड़ता है?",
  "s2a":"गति: 10 की घात {n} = {x} गुना","s2b":"ऊर्जा: लगभग 31.6 की घात {n} = {e} गुना","a2":"गति {x} गुना, ऊर्जा लगभग {e} गुना",
  "q3":"एक सुनामी 4000 m गहरे महासागर को पार करती है। {x} km दूर के तट तक पहुँचने में कितना समय लगेगा? (v = √(g × गहराई))",
  "q4":"{A} km² के नगर पर {r} mm वर्षा होती है और उसका {p} % बह जाता है। कितने घन मीटर पानी नालियों में जाता है?",
  "c.braced":"मज़बूत, अच्छी तरह बना","c.weak":"कमज़ोर भवन","c.step":"+1 परिमाण = 10 गुना गति, ≈ 32 गुना ऊर्जा","c.dch":"झुकें · छिपें · पकड़े रहें","c.early":"तेज़ झटकों से ≈ {w} s पहले चेतावनी",
  "c.soak":"जंगल सोख लेता है","c.runoff":"कंक्रीट: तेज़ अपवाह","c.danger":"ख़तरे का स्तर","c.cone":"पूर्वानुमान शंकु","c.shelter":"चक्रवात आश्रय","c.landfall":"≈ {h} घंटे में तट पर",
  "c.w1":"निगरानी: तैयार रहें","c.w2":"सतर्कता: तैयारी करें","c.w3":"चेतावनी: आश्रय में जाएँ","c.w4":"ख़तरा: भीतर रहें",
  "c.seis":"भूकंपमापी","c.gps":"ज़मीन का फूलना","c.gas":"गैस संवेदक","c.safe":"ख़तरे के क्षेत्र से बाहर","c.evac":"निकासी करें","c.zone":"प्रतिबंधित क्षेत्र 5 · 10 · 20 km",
  "c.qk":"समुद्र के नीचे भूकंप","c.deep":"गहरा: तेज़, नीची","c.shallow":"उथला: धीमी, ऊँची","c.arrive":"≈ {h} घंटे में पहुँचेगी","c.higher":"ऊँची जगह जाएँ","c.siren":"चेतावनी सायरन"
 },
 te:{
  "name":"ప్రకృతి విపత్తులు: ముందస్తు అంచనా, భద్రత",
  "fsub":"E = పరిమాణం M ఉన్న భూకంపం విడుదల చేసే శక్తి (ప్రతి అంకెకు: నేల కదలిక 10 రెట్లు, శక్తి సుమారు 32 రెట్లు); t = d km దూరం నుండి v వేగంతో వచ్చే విపత్తుకు హెచ్చరిక సమయం",
  "idea":"భూకంపాలు, వరదలు, తుఫానులు, అగ్నిపర్వత విస్ఫోటనాలు, సునామీల వంటి ప్రకృతి విపత్తులను ఆపలేం, కానీ అవి ఎక్కడ జరుగుతాయో విజ్ఞానశాస్త్రం పటాలుగా గీయగలదు, కొలవగలదు, చాలా వాటిని ముందే అంచనా వేయగలదు. ముందస్తు హెచ్చరికలు, సురక్షిత భవనాలు, భూవినియోగ ప్రణాళిక, సాధన చేసిన భద్రతా డ్రిల్లులు నష్టాన్ని చాలా తగ్గిస్తాయి.",
  "p.M":"భూకంప పరిమాణం M","p.rain":"ఒక రోజు వర్షం","p.d":"దూరం",
  "ex.quake":"📈 భూకంప పరిమాణం, సురక్షిత భవనాలు","ex.flood":"🌧️ వరదలు: వర్షం, ప్రవాహం","ex.cyclone":"🌀 తుఫాను అంచనా, తరలింపు","ex.volcano":"🌋 అగ్నిపర్వత పర్యవేక్షణ","ex.tsunami":"🌊 సునామీ హెచ్చరిక",
  "v.E":"విడుదలైన శక్తి","v.amp":"పరిమాణం 5 తో పోలిస్తే నేల కదలిక","v.tt":"సునామీ చేరే సమయం","v.tc":"తుఫాను చేరే సమయం (15 km/h)","v.warn":"భూకంప ముందస్తు హెచ్చరిక","v.V":"10 km² పట్టణం నుండి ప్రవాహం",
  "u.t":"టన్నుల టీఎన్‌టీ","u.min":"నిమిషాలు",
  "t1":"పరిమాణం {M} భూకంపం సుమారు {tnt} టన్నుల టీఎన్‌టీ శక్తిని విడుదల చేస్తుంది, పరిమాణం 5 కంటే {amp} రెట్లు నేలను కదిలిస్తుంది. {d} km దూరం నుండి సునామీ సుమారు {tt} గంటల్లో, 15 km/h తో కదిలే తుఫాను సుమారు {tc} గంటల్లో చేరుతుంది. 10 km² పట్టణంపై {rain} mm వర్షం సుమారు {V} m³ నీటిని కాలువలు, నదుల్లోకి పంపుతుంది.",
  "t2.quake":"పరిమాణం ఎందుకు ముఖ్యం: స్కేలు సంవర్గమానాత్మకం, కాబట్టి పరిమాణం 7 నేలను పరిమాణం 6 కంటే 10 రెట్లు ఎక్కువ కదిలించి సుమారు 32 రెట్లు శక్తి విడుదల చేస్తుంది. ఎక్కువ నష్టం కూలే భవనాల వల్లే; బాగా రూపొందించిన, బలమైన భవనాలు నిలుస్తాయి.",
  "t3.quake":"అడగండి: కుదుపుల సమయంలో ఏం చేయాలి? (కిందకు వంగండి, గట్టి బల్ల కింద దాక్కోండి, పట్టుకోండి; కిటికీలకు దూరంగా ఉండండి; కుదుపులు ఆగాకే బయటకు వెళ్లండి.)",
  "t4.quake":"భారతదేశ భూకంప మండలాల పటం, భవన నియమావళి (బీఐఎస్), అమెరికా నియమావళులు అధిక ప్రమాద ప్రాంతాల్లో బలమైన రూపకల్పనను కోరతాయి. భూకంపాన్ని తేదీతో చెప్పలేం, కానీ ప్రమాద పటాలు బలమైన కుదుపులు ఎక్కడ రావచ్చో చూపిస్తాయి.",
  "t2.flood":"వరదలు ఎందుకు: నేల పీల్చుకోగలిగే దానికంటే వేగంగా భారీ వర్షం కురుస్తుంది. అడవులు, పొలాలు చాలా నీటిని పీల్చుకుంటాయి; పైకప్పులు, రోడ్లు, కాంక్రీటు దాదాపు అంతా కాలువలు, నదుల్లోకి పంపుతాయి, కాబట్టి నీరు వేగంగా పెరుగుతుంది.",
  "t3.flood":"అడగండి: ఒక పట్టణం వరదలను ఎలా తగ్గించగలదు? (చిత్తడి నేలలు, చెరువులను కాపాడాలి, చెట్లు నాటాలి, నీరు ఇంకే నేల, శుభ్రమైన కాలువలు, వర్షపు నీటి సేకరణ, వరద మైదానాల్లో నిర్మాణం వద్దు.)",
  "t4.flood":"వరద అంచనాకు వర్షమాపకాలు, నదీ నీటిమట్ట మాపకాలు, వాతావరణ రాడార్ వాడతారు. వరద నీటిలో ఎప్పుడూ నడవకండి, వాహనం నడపకండి: 15 cm ప్రవహించే నీరు మనిషిని పడగొట్టగలదు, 60 cm కారును కొట్టుకుపోగలదు.",
  "t2.cyclone":"అంచనా: ఉపగ్రహాలు, రాడార్, కంప్యూటర్ నమూనాలు తుఫానును గమనించి రోజుల ముందే దాని దారిని చెబుతాయి; శంకువు కేంద్రం ఎటు వెళ్లవచ్చో చూపిస్తుంది. ప్రజలు ఎంత త్వరగా ఆశ్రయాలకు వెళ్తే అంత ఎక్కువ ప్రాణాలు కాపాడబడతాయి.",
  "t3.cyclone":"అడగండి: కుటుంబ అత్యవసర సంచిలో ఏముండాలి? (నీరు, పొడి ఆహారం, మందులు, టార్చ్, రేడియో, ముఖ్య పత్రాలు, ఫోన్ ఛార్జర్.)",
  "t4.cyclone":"ఒడిశా హెచ్చరిక వ్యవస్థ, తుఫాను ఆశ్రయాలు, సుమారు పది లక్షల మంది తరలింపు వల్ల మరణాలు 1999 సూపర్ తుఫానులో సుమారు 10 000 నుండి ఫైలిన్ తుఫాను (2013) లో కొన్ని డజన్లకు తగ్గాయి. అమెరికా కూడా అలాగే హరికేన్ వాచ్‌లు, హెచ్చరికలు ఇస్తుంది.",
  "t2.volcano":"అగ్నిపర్వత పర్యవేక్షణ: విస్ఫోటనానికి ముందు పైకి కదిలే శిలాద్రవం చిన్న భూకంపాలు కలిగిస్తుంది, నేలను ఉబ్బిస్తుంది, విడుదలయ్యే వాయువులను మారుస్తుంది. హెచ్చరికల కోసం శాస్త్రవేత్తలు ఈ మూడింటినీ కొలుస్తారు.",
  "t3.volcano":"అడగండి: క్రియాశీల అగ్నిపర్వతం చుట్టూ అధికారులు అనేక కిలోమీటర్ల నిషేధిత మండలం ఎందుకు పెడతారు? (బూడిద, వేడి వాయు ప్రవాహాలు, పడే రాళ్లు, బురద ప్రవాహాలు.)",
  "t4.volcano":"భారత్‌లో ఏకైక క్రియాశీల అగ్నిపర్వతం అండమాన్ సముద్రంలోని బారెన్ దీవిలో ఉంది; అమెరికాలో హవాయి, అలాస్కా, క్యాస్కేడ్స్ (మౌంట్ సెయింట్ హెలెన్స్) లో ఉన్నాయి. అగ్నిపర్వత మట్టి చాలా సారవంతమైనది కూడా.",
  "t2.tsunami":"సునామీలు ఎందుకు వేగంగా, ఎత్తుగా: సముద్రం అడుగున భూకంపం భారీ నీటి స్తంభాన్ని పైకి లేపుతుంది. లోతైన సముద్రంలో అల సుమారు 700 km/h తో వెళ్తుంది కానీ తక్కువ ఎత్తు; తీరం దగ్గర అది నెమ్మదించి ఎత్తైన నీటి గోడగా పేరుకుంటుంది.",
  "t3.tsunami":"అడగండి: బలమైన భూకంపం తర్వాత సముద్రం ఒక్కసారిగా తీరం నుండి చాలా వెనక్కి వెళ్తే ఏం చేయాలి? (వెంటనే ఎత్తైన ప్రదేశానికి వెళ్లండి; అధికారిక హెచ్చరిక కోసం ఆగకండి.)",
  "t4.tsunami":"2004 హిందూ మహాసముద్ర సునామీ తర్వాత భారత్ తన సునామీ హెచ్చరిక కేంద్రాన్ని (ఇన్‌కాయిస్, హైదరాబాద్) ఏర్పాటు చేసింది, అది నిమిషాల్లో హెచ్చరికలు ఇవ్వగలదు; అమెరికా పసిఫిక్ సునామీ హెచ్చరిక కేంద్రాన్ని నడుపుతుంది.",
  "q1":"బోర్డుపై: పరిమాణం {M} భూకంపం, {d} km దూరంలో తీరం, 10 km² పట్టణంపై {rain} mm వర్షం (60 % ప్రవహిస్తుంది). శక్తి, సునామీ చేరే సమయం, ప్రవాహ ఘనపరిమాణం కనుక్కోండి.",
  "s1c":"ప్రవాహం = {rain} mm × 10 km² × 0.6 = {V} m³","a1":"≈ {tnt} టన్నుల టీఎన్‌టీ; {tt} గంటలు; {V} m³",
  "q2":"పరిమాణం {a} భూకంపం పరిమాణం {b} దాని కంటే ఎన్ని రెట్లు ఎక్కువ నేలను కదిలిస్తుంది, సుమారు ఎన్ని రెట్లు ఎక్కువ శక్తి?",
  "s2a":"కదలిక: 10 ఘాతం {n} = {x} రెట్లు","s2b":"శక్తి: సుమారు 31.6 ఘాతం {n} = {e} రెట్లు","a2":"కదలిక {x} రెట్లు, శక్తి సుమారు {e} రెట్లు",
  "q3":"ఒక సునామీ 4000 m లోతైన సముద్రాన్ని దాటుతుంది. {x} km దూరంలోని తీరానికి చేరడానికి ఎంత సమయం? (v = √(g × లోతు))",
  "q4":"{A} km² పట్టణంపై {r} mm వర్షం పడి దానిలో {p} % ప్రవహిస్తుంది. ఎన్ని ఘన మీటర్ల నీరు కాలువల్లోకి వెళ్తుంది?",
  "c.braced":"బలంగా కట్టిన భవనం","c.weak":"బలహీన భవనం","c.step":"+1 పరిమాణం = 10 రెట్ల కదలిక, ≈ 32 రెట్ల శక్తి","c.dch":"వంగండి · దాక్కోండి · పట్టుకోండి","c.early":"బలమైన కుదుపుకు ≈ {w} s ముందు హెచ్చరిక",
  "c.soak":"అడవి పీల్చుకుంటుంది","c.runoff":"కాంక్రీటు: వేగమైన ప్రవాహం","c.danger":"ప్రమాద స్థాయి","c.cone":"అంచనా శంకువు","c.shelter":"తుఫాను ఆశ్రయాలు","c.landfall":"≈ {h} గంటల్లో తీరం దాటుతుంది",
  "c.w1":"పర్యవేక్షణ: సిద్ధంగా ఉండండి","c.w2":"అప్రమత్తం: సన్నద్ధం","c.w3":"హెచ్చరిక: ఆశ్రయానికి వెళ్లండి","c.w4":"ప్రమాదం: లోపలే ఉండండి",
  "c.seis":"భూకంపమాపకం","c.gps":"నేల ఉబ్బడం","c.gas":"వాయు సెన్సర్","c.safe":"ప్రమాద మండలం వెలుపల","c.evac":"ఖాళీ చేయండి","c.zone":"నిషేధిత మండలాలు 5 · 10 · 20 km",
  "c.qk":"సముద్ర అడుగున భూకంపం","c.deep":"లోతు: వేగం, తక్కువ ఎత్తు","c.shallow":"లోతు తక్కువ: నెమ్మది, ఎత్తు","c.arrive":"≈ {h} గంటల్లో చేరుతుంది","c.higher":"ఎత్తైన చోటుకు వెళ్లండి","c.siren":"హెచ్చరిక సైరన్"
 },
 ta:{
  "name":"இயற்கைப் பேரிடர்கள்: முன்கணிப்பும் பாதுகாப்பும்",
  "fsub":"E = அளவு M கொண்ட நிலநடுக்கம் வெளியிடும் ஆற்றல் (ஒவ்வொரு படிக்கும்: நில அசைவு 10 மடங்கு, ஆற்றல் சுமார் 32 மடங்கு); t = d km தொலைவிலிருந்து v வேகத்தில் வரும் பேரிடருக்கு எச்சரிக்கை நேரம்",
  "idea":"நிலநடுக்கம், வெள்ளம், புயல், எரிமலை வெடிப்பு, சுனாமி போன்ற இயற்கைப் பேரிடர்களைத் தடுக்க முடியாது; ஆனால் அவை எங்கே நிகழும் என அறிவியல் வரைபடமாக்கி, அளந்து, பலவற்றை முன்கணிக்க முடியும். முன்னெச்சரிக்கை, பாதுகாப்பான கட்டடங்கள், நிலப் பயன்பாட்டுத் திட்டமிடல், பயிற்சி பெற்ற பாதுகாப்புப் பயிற்சிகள் சேதத்தைப் பெரிதும் குறைக்கின்றன.",
  "p.M":"நிலநடுக்க அளவு M","p.rain":"ஒரு நாள் மழை","p.d":"தொலைவு",
  "ex.quake":"📈 நிலநடுக்க அளவும் பாதுகாப்பான கட்டடங்களும்","ex.flood":"🌧️ வெள்ளம்: மழையும் வழிந்தோட்டமும்","ex.cyclone":"🌀 புயல் முன்கணிப்பும் வெளியேற்றமும்","ex.volcano":"🌋 எரிமலைக் கண்காணிப்பு","ex.tsunami":"🌊 சுனாமி எச்சரிக்கை",
  "v.E":"வெளியான ஆற்றல்","v.amp":"அளவு 5 உடன் ஒப்பிட நில அசைவு","v.tt":"சுனாமி வந்தடையும் நேரம்","v.tc":"புயல் வந்தடையும் நேரம் (15 km/h)","v.warn":"நிலநடுக்க முன்னெச்சரிக்கை","v.V":"10 km² நகரிலிருந்து வழிந்தோட்டம்",
  "u.t":"டன் டி.என்.டி.","u.min":"நிமிடம்",
  "t1":"அளவு {M} நிலநடுக்கம் சுமார் {tnt} டன் டி.என்.டி. அளவு ஆற்றலை வெளியிட்டு, அளவு 5 ஐவிட {amp} மடங்கு நிலத்தை அசைக்கிறது. {d} km தொலைவிலிருந்து சுனாமி சுமார் {tt} மணியிலும், 15 km/h வேகப் புயல் சுமார் {tc} மணியிலும் வந்தடையும். 10 km² நகரின் மேல் {rain} mm மழை சுமார் {V} m³ நீரைக் கால்வாய்களுக்கும் ஆறுகளுக்கும் அனுப்புகிறது.",
  "t2.quake":"அளவு ஏன் முக்கியம்: அளவுகோல் மடக்கை முறையானது; எனவே அளவு 7 நிலத்தை அளவு 6 ஐவிட 10 மடங்கு அசைத்து சுமார் 32 மடங்கு ஆற்றல் வெளியிடுகிறது. பெரும்பாலான சேதம் இடியும் கட்டடங்களால்; நன்கு வடிவமைத்த, வலுவான கட்டடங்கள் நிற்கின்றன.",
  "t3.quake":"கேளுங்கள்: அதிர்வின்போது என்ன செய்ய வேண்டும்? (குனியுங்கள், உறுதியான மேசைக்கு அடியில் ஒளியுங்கள், பிடித்துக்கொள்ளுங்கள்; சன்னல்களிலிருந்து விலகுங்கள்; அதிர்வு நின்ற பிறகே வெளியே செல்லுங்கள்.)",
  "t4.quake":"இந்தியாவின் நில அதிர்வு மண்டல வரைபடமும் கட்டட விதிகளும் (பி.ஐ.எஸ்.) அமெரிக்க விதிகளும் அதிக அபாயப் பகுதிகளில் வலுவான வடிவமைப்பைக் கோருகின்றன. நிலநடுக்கத்தை நாளுடன் கணிக்க முடியாது; ஆனால் அபாய வரைபடங்கள் கடும் அதிர்வு எங்கே வரலாம் எனக் காட்டுகின்றன.",
  "t2.flood":"வெள்ளம் ஏன்: மண் உறிஞ்சுவதைவிட வேகமாகக் கனமழை பெய்கிறது. காடுகளும் வயல்களும் பெருமளவு நீரை உறிஞ்சுகின்றன; கூரைகள், சாலைகள், காங்கிரீட் கிட்டத்தட்ட எல்லாவற்றையும் கால்வாய்களுக்கும் ஆறுகளுக்கும் அனுப்புகின்றன; எனவே நீர் விரைவாக உயர்கிறது.",
  "t3.flood":"கேளுங்கள்: ஒரு நகரம் வெள்ளத்தை எப்படிக் குறைக்கலாம்? (சதுப்பு நிலங்கள், ஏரிகளைக் காத்தல், மரம் நடுதல், நீர் ஊடுருவும் தளங்கள், சுத்தமான கால்வாய்கள், மழைநீர் சேகரிப்பு, வெள்ளச் சமவெளியில் கட்டாமை.)",
  "t4.flood":"வெள்ள முன்கணிப்பு மழைமானிகள், ஆற்று நீர்மட்டமானிகள், வானிலை ரேடார் மூலம் செய்யப்படுகிறது. வெள்ள நீரில் ஒருபோதும் நடக்கவோ வண்டி ஓட்டவோ வேண்டாம்: 15 cm ஓடும் நீர் ஆளைக் கீழே தள்ளும், 60 cm காரை அடித்துச் செல்லும்.",
  "t2.cyclone":"முன்கணிப்பு: செயற்கைக்கோள்கள், ரேடார், கணினி மாதிரிகள் புயலைக் கண்காணித்துப் பல நாள் முன்பே அதன் பாதையைக் கணிக்கின்றன; கூம்பு மையம் எங்கே செல்லக்கூடும் எனக் காட்டுகிறது. மக்கள் எவ்வளவு சீக்கிரம் தங்குமிடங்களுக்குச் செல்கிறார்களோ அவ்வளவு உயிர்கள் காக்கப்படுகின்றன.",
  "t3.cyclone":"கேளுங்கள்: குடும்ப அவசரப் பையில் என்ன இருக்க வேண்டும்? (நீர், உலர் உணவு, மருந்துகள், கைவிளக்கு, வானொலி, முக்கிய ஆவணங்கள், கைபேசி மின்னூட்டி.)",
  "t4.cyclone":"ஒடிசாவின் எச்சரிக்கை அமைப்பு, புயல் தங்குமிடங்கள், சுமார் பத்து லட்சம் பேரின் வெளியேற்றம் ஆகியவை உயிரிழப்பை 1999 சூப்பர் புயலின் சுமார் 10 000 இலிருந்து ஃபைலின் புயலில் (2013) சில டஜன்களாகக் குறைத்தன. அமெரிக்காவும் இதுபோல ஹரிகேன் கண்காணிப்பு, எச்சரிக்கைகளைப் பயன்படுத்துகிறது.",
  "t2.volcano":"எரிமலைக் கண்காணிப்பு: வெடிப்புக்கு முன் மேலே நகரும் பாறைக்குழம்பு சிறு நிலநடுக்கங்களை உண்டாக்குகிறது, நிலத்தை உப்பச் செய்கிறது, வெளியாகும் வாயுக்களை மாற்றுகிறது. எச்சரிக்கை தர அறிவியலாளர்கள் இம்மூன்றையும் அளக்கின்றனர்.",
  "t3.volcano":"கேளுங்கள்: செயல்படும் எரிமலையைச் சுற்றிப் பல கிலோமீட்டர் தடைசெய்யப்பட்ட மண்டலம் ஏன்? (சாம்பல், சூடான வாயு ஓட்டங்கள், விழும் பாறைகள், சேற்று ஓட்டங்கள்.)",
  "t4.volcano":"இந்தியாவின் ஒரே செயல்படும் எரிமலை அந்தமான் கடலிலுள்ள பாரன் தீவில் உள்ளது; அமெரிக்காவில் ஹவாய், அலாஸ்கா, கேஸ்கேட்ஸ் (செயின்ட் ஹெலன்ஸ் மலை) பகுதிகளில் உள்ளன. எரிமலை மண் மிக வளமானதும் கூட.",
  "t2.tsunami":"சுனாமி ஏன் வேகமாகவும் உயரமாகவும்: கடலடி நிலநடுக்கம் பெரும் நீர்த் தூணை உயர்த்துகிறது. ஆழ்கடலில் அலை சுமார் 700 km/h வேகத்தில் செல்கிறது, ஆனால் தாழ்வாக இருக்கிறது; கரை அருகே மெதுவாகி உயர்ந்த நீர்ச் சுவராகக் குவிகிறது.",
  "t3.tsunami":"கேளுங்கள்: கடும் நிலநடுக்கத்துக்குப் பின் கடல் திடீரெனக் கரையிலிருந்து வெகுதூரம் பின்வாங்கினால் என்ன செய்ய வேண்டும்? (உடனே உயரமான இடத்துக்குச் செல்லுங்கள்; அதிகாரப்பூர்வ எச்சரிக்கைக்குக் காத்திருக்க வேண்டாம்.)",
  "t4.tsunami":"2004 இந்தியப் பெருங்கடல் சுனாமிக்குப் பின் இந்தியா தனது சுனாமி எச்சரிக்கை மையத்தை (இன்காய்ஸ், ஹைதராபாத்) அமைத்தது, அது நிமிடங்களில் எச்சரிக்கை தரும்; அமெரிக்கா பசிபிக் சுனாமி எச்சரிக்கை மையத்தை நடத்துகிறது.",
  "q1":"பலகையில்: அளவு {M} நிலநடுக்கம், {d} km தொலைவில் கடற்கரை, 10 km² நகரில் {rain} mm மழை (60 % வழிந்தோடும்). ஆற்றல், சுனாமி வந்தடையும் நேரம், வழிந்தோட்டக் கனஅளவு ஆகியவற்றைக் காண்க.",
  "s1c":"வழிந்தோட்டம் = {rain} mm × 10 km² × 0.6 = {V} m³","a1":"≈ {tnt} டன் டி.என்.டி.; {tt} மணி; {V} m³",
  "q2":"அளவு {a} நிலநடுக்கம் அளவு {b} ஐவிட எத்தனை மடங்கு அதிகமாக நிலத்தை அசைக்கிறது, சுமார் எத்தனை மடங்கு அதிக ஆற்றல்?",
  "s2a":"அசைவு: 10 இன் அடுக்கு {n} = {x} மடங்கு","s2b":"ஆற்றல்: சுமார் 31.6 இன் அடுக்கு {n} = {e} மடங்கு","a2":"அசைவு {x} மடங்கு, ஆற்றல் சுமார் {e} மடங்கு",
  "q3":"ஒரு சுனாமி 4000 m ஆழமுள்ள கடலைக் கடக்கிறது. {x} km தொலைவிலுள்ள கரையை அடைய எவ்வளவு நேரம்? (v = √(g × ஆழம்))",
  "q4":"{A} km² நகரில் {r} mm மழை பெய்து அதில் {p} % வழிந்தோடுகிறது. எத்தனை கன மீட்டர் நீர் கால்வாய்களுக்குச் செல்கிறது?",
  "c.braced":"வலுவாகக் கட்டியது","c.weak":"பலவீனக் கட்டடம்","c.step":"+1 அளவு = 10 மடங்கு அசைவு, ≈ 32 மடங்கு ஆற்றல்","c.dch":"குனி · ஒளி · பிடி","c.early":"கடும் அதிர்வுக்கு ≈ {w} s முன் எச்சரிக்கை",
  "c.soak":"காடு உறிஞ்சுகிறது","c.runoff":"காங்கிரீட்: வேக வழிந்தோட்டம்","c.danger":"அபாய நிலை","c.cone":"முன்கணிப்புக் கூம்பு","c.shelter":"புயல் தங்குமிடங்கள்","c.landfall":"≈ {h} மணியில் கரை கடக்கும்",
  "c.w1":"கண்காணிப்பு: தயாராக","c.w2":"விழிப்பு: ஆயத்தம்","c.w3":"எச்சரிக்கை: தங்குமிடம் செல்","c.w4":"அபாயம்: உள்ளே இரு",
  "c.seis":"நில அதிர்வுமானி","c.gps":"நிலம் உப்புதல்","c.gas":"வாயு உணரி","c.safe":"அபாய மண்டலத்துக்கு வெளியே","c.evac":"வெளியேறு","c.zone":"தடை மண்டலங்கள் 5 · 10 · 20 km",
  "c.qk":"கடலடி நிலநடுக்கம்","c.deep":"ஆழம்: வேகம், தாழ்வு","c.shallow":"ஆழமின்மை: மெதுவு, உயர்வு","c.arrive":"≈ {h} மணியில் வரும்","c.higher":"உயரமான இடம் செல்","c.siren":"எச்சரிக்கை ஒலிப்பான்"
 },
 kn:{
  "name":"ನೈಸರ್ಗಿಕ ಅಪಾಯಗಳು: ಮುನ್ಸೂಚನೆ ಮತ್ತು ಸುರಕ್ಷತೆ",
  "fsub":"E = ಪ್ರಮಾಣ M ನ ಭೂಕಂಪ ಬಿಡುಗಡೆ ಮಾಡುವ ಶಕ್ತಿ (ಪ್ರತಿ ಹೆಜ್ಜೆಗೆ: ನೆಲದ ಚಲನೆ 10 ಪಟ್ಟು, ಶಕ್ತಿ ಸುಮಾರು 32 ಪಟ್ಟು); t = d km ದೂರದಿಂದ v ವೇಗದಲ್ಲಿ ಬರುವ ಅಪಾಯಕ್ಕೆ ಎಚ್ಚರಿಕೆ ಸಮಯ",
  "idea":"ಭೂಕಂಪ, ಪ್ರವಾಹ, ಚಂಡಮಾರುತ, ಜ್ವಾಲಾಮುಖಿ ಸ್ಫೋಟ, ಸುನಾಮಿಯಂತಹ ನೈಸರ್ಗಿಕ ಅಪಾಯಗಳನ್ನು ತಡೆಯಲಾಗದು; ಆದರೆ ಅವು ಎಲ್ಲಿ ಸಂಭವಿಸುತ್ತವೆ ಎಂದು ವಿಜ್ಞಾನ ನಕ್ಷೆ ಮಾಡಿ, ಅಳೆದು, ಹಲವನ್ನು ಮುನ್ಸೂಚಿಸಬಲ್ಲದು. ಮುನ್ನೆಚ್ಚರಿಕೆ, ಸುರಕ್ಷಿತ ಕಟ್ಟಡಗಳು, ಭೂಬಳಕೆ ಯೋಜನೆ ಮತ್ತು ಅಭ್ಯಾಸ ಮಾಡಿದ ಸುರಕ್ಷತಾ ತಾಲೀಮುಗಳು ಹಾನಿಯನ್ನು ಬಹಳ ಕಡಿಮೆ ಮಾಡುತ್ತವೆ.",
  "p.M":"ಭೂಕಂಪದ ಪ್ರಮಾಣ M","p.rain":"ಒಂದು ದಿನದ ಮಳೆ","p.d":"ದೂರ",
  "ex.quake":"📈 ಭೂಕಂಪದ ಪ್ರಮಾಣ ಮತ್ತು ಸುರಕ್ಷಿತ ಕಟ್ಟಡಗಳು","ex.flood":"🌧️ ಪ್ರವಾಹ: ಮಳೆ ಮತ್ತು ಹರಿವು","ex.cyclone":"🌀 ಚಂಡಮಾರುತ ಮುನ್ಸೂಚನೆ ಮತ್ತು ಸ್ಥಳಾಂತರ","ex.volcano":"🌋 ಜ್ವಾಲಾಮುಖಿಯ ಮೇಲ್ವಿಚಾರಣೆ","ex.tsunami":"🌊 ಸುನಾಮಿ ಎಚ್ಚರಿಕೆ",
  "v.E":"ಬಿಡುಗಡೆಯಾದ ಶಕ್ತಿ","v.amp":"ಪ್ರಮಾಣ 5 ಕ್ಕೆ ಹೋಲಿಸಿ ನೆಲದ ಚಲನೆ","v.tt":"ಸುನಾಮಿ ತಲುಪುವ ಸಮಯ","v.tc":"ಚಂಡಮಾರುತ ತಲುಪುವ ಸಮಯ (15 km/h)","v.warn":"ಭೂಕಂಪ ಮುನ್ನೆಚ್ಚರಿಕೆ","v.V":"10 km² ಪಟ್ಟಣದಿಂದ ಹರಿವು",
  "u.t":"ಟನ್ ಟಿಎನ್‌ಟಿ","u.min":"ನಿಮಿಷ",
  "t1":"ಪ್ರಮಾಣ {M} ಭೂಕಂಪ ಸುಮಾರು {tnt} ಟನ್ ಟಿಎನ್‌ಟಿಯಷ್ಟು ಶಕ್ತಿ ಬಿಡುಗಡೆ ಮಾಡಿ, ಪ್ರಮಾಣ 5 ಕ್ಕಿಂತ {amp} ಪಟ್ಟು ನೆಲ ಅಲುಗಿಸುತ್ತದೆ. {d} km ದೂರದಿಂದ ಸುನಾಮಿ ಸುಮಾರು {tt} ಗಂಟೆಯಲ್ಲಿ, 15 km/h ವೇಗದ ಚಂಡಮಾರುತ ಸುಮಾರು {tc} ಗಂಟೆಯಲ್ಲಿ ತಲುಪುತ್ತದೆ. 10 km² ಪಟ್ಟಣದ ಮೇಲೆ {rain} mm ಮಳೆ ಸುಮಾರು {V} m³ ನೀರನ್ನು ಚರಂಡಿ, ನದಿಗಳಿಗೆ ಕಳುಹಿಸುತ್ತದೆ.",
  "t2.quake":"ಪ್ರಮಾಣ ಏಕೆ ಮುಖ್ಯ: ಅಳತೆಪಟ್ಟಿ ಲಘುಗಣಕೀಯ, ಆದ್ದರಿಂದ ಪ್ರಮಾಣ 7 ನೆಲವನ್ನು ಪ್ರಮಾಣ 6 ಕ್ಕಿಂತ 10 ಪಟ್ಟು ಹೆಚ್ಚು ಅಲುಗಿಸಿ ಸುಮಾರು 32 ಪಟ್ಟು ಶಕ್ತಿ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ. ಹೆಚ್ಚಿನ ಹಾನಿ ಕುಸಿಯುವ ಕಟ್ಟಡಗಳಿಂದ; ಚೆನ್ನಾಗಿ ವಿನ್ಯಾಸಗೊಂಡ, ಬಲಪಡಿಸಿದ ಕಟ್ಟಡಗಳು ನಿಲ್ಲುತ್ತವೆ.",
  "t3.quake":"ಕೇಳಿ: ಅಲುಗಾಟದ ವೇಳೆ ಏನು ಮಾಡಬೇಕು? (ಬಗ್ಗಿ, ಗಟ್ಟಿ ಮೇಜಿನಡಿ ಅಡಗಿ, ಹಿಡಿದುಕೊಳ್ಳಿ; ಕಿಟಕಿಗಳಿಂದ ದೂರವಿರಿ; ಅಲುಗಾಟ ನಿಂತ ಮೇಲೆಯೇ ಹೊರಗೆ ಹೋಗಿ.)",
  "t4.quake":"ಭಾರತದ ಭೂಕಂಪ ವಲಯ ನಕ್ಷೆ ಮತ್ತು ಕಟ್ಟಡ ಸಂಹಿತೆ (ಬಿಐಎಸ್) ಹಾಗೂ ಅಮೆರಿಕದ ಸಂಹಿತೆಗಳು ಹೆಚ್ಚಿನ ಅಪಾಯದ ಪ್ರದೇಶಗಳಲ್ಲಿ ಬಲವಾದ ವಿನ್ಯಾಸ ಕೇಳುತ್ತವೆ. ಭೂಕಂಪವನ್ನು ದಿನದೊಂದಿಗೆ ಮುನ್ಸೂಚಿಸಲಾಗದು, ಆದರೆ ಅಪಾಯ ನಕ್ಷೆಗಳು ಬಲವಾದ ಅಲುಗಾಟ ಎಲ್ಲಿ ಸಂಭವನೀಯ ಎಂದು ತೋರಿಸುತ್ತವೆ.",
  "t2.flood":"ಪ್ರವಾಹ ಏಕೆ: ಮಣ್ಣು ಹೀರಬಲ್ಲದಕ್ಕಿಂತ ವೇಗವಾಗಿ ಭಾರಿ ಮಳೆ ಬೀಳುತ್ತದೆ. ಕಾಡು ಮತ್ತು ಹೊಲಗಳು ಹೆಚ್ಚಿನ ನೀರನ್ನು ಹೀರುತ್ತವೆ; ಛಾವಣಿ, ರಸ್ತೆ, ಕಾಂಕ್ರೀಟ್ ಬಹುತೇಕ ಎಲ್ಲವನ್ನೂ ಚರಂಡಿ, ನದಿಗಳಿಗೆ ಕಳುಹಿಸುತ್ತವೆ; ಆದ್ದರಿಂದ ನೀರು ಬೇಗ ಏರುತ್ತದೆ.",
  "t3.flood":"ಕೇಳಿ: ಒಂದು ಪಟ್ಟಣ ಪ್ರವಾಹವನ್ನು ಹೇಗೆ ಕಡಿಮೆ ಮಾಡಬಹುದು? (ಜೌಗು ಪ್ರದೇಶ, ಕೆರೆಗಳನ್ನು ಉಳಿಸಿ, ಮರ ನೆಡಿ, ನೀರು ಇಂಗುವ ನೆಲಹಾಸು, ಸ್ವಚ್ಛ ಚರಂಡಿ, ಮಳೆನೀರು ಸಂಗ್ರಹ, ಪ್ರವಾಹ ಬಯಲಿನಲ್ಲಿ ಕಟ್ಟಡ ಬೇಡ.)",
  "t4.flood":"ಪ್ರವಾಹ ಮುನ್ಸೂಚನೆಗೆ ಮಳೆಮಾಪಕ, ನದಿ ನೀರಿನ ಮಟ್ಟದ ಮಾಪಕ, ಹವಾಮಾನ ರಾಡಾರ್ ಬಳಸುತ್ತಾರೆ. ಪ್ರವಾಹದ ನೀರಿನಲ್ಲಿ ಎಂದಿಗೂ ನಡೆಯಬೇಡಿ, ವಾಹನ ಓಡಿಸಬೇಡಿ: 15 cm ಹರಿಯುವ ನೀರು ವ್ಯಕ್ತಿಯನ್ನು ಬೀಳಿಸಬಲ್ಲದು, 60 cm ಕಾರನ್ನು ಕೊಚ್ಚಿಕೊಂಡು ಹೋಗಬಲ್ಲದು.",
  "t2.cyclone":"ಮುನ್ಸೂಚನೆ: ಉಪಗ್ರಹ, ರಾಡಾರ್, ಕಂಪ್ಯೂಟರ್ ಮಾದರಿಗಳು ಚಂಡಮಾರುತವನ್ನು ಗಮನಿಸಿ ದಿನಗಳ ಮುಂಚೆಯೇ ಅದರ ಹಾದಿ ತಿಳಿಸುತ್ತವೆ; ಶಂಕು ಕೇಂದ್ರ ಎಲ್ಲಿಗೆ ಹೋಗಬಹುದು ಎಂದು ತೋರಿಸುತ್ತದೆ. ಜನರು ಎಷ್ಟು ಬೇಗ ಆಶ್ರಯಗಳಿಗೆ ಹೋಗುತ್ತಾರೋ ಅಷ್ಟು ಹೆಚ್ಚು ಜೀವ ಉಳಿಯುತ್ತದೆ.",
  "t3.cyclone":"ಕೇಳಿ: ಕುಟುಂಬದ ತುರ್ತು ಚೀಲದಲ್ಲಿ ಏನಿರಬೇಕು? (ನೀರು, ಒಣ ಆಹಾರ, ಔಷಧ, ಟಾರ್ಚ್, ರೇಡಿಯೊ, ಮುಖ್ಯ ದಾಖಲೆಗಳು, ಫೋನ್ ಚಾರ್ಜರ್.)",
  "t4.cyclone":"ಒಡಿಶಾದ ಎಚ್ಚರಿಕೆ ವ್ಯವಸ್ಥೆ, ಚಂಡಮಾರುತ ಆಶ್ರಯಗಳು ಮತ್ತು ಸುಮಾರು ಹತ್ತು ಲಕ್ಷ ಜನರ ಸ್ಥಳಾಂತರ ಸಾವುಗಳನ್ನು 1999ರ ಮಹಾ ಚಂಡಮಾರುತದ ಸುಮಾರು 10 000 ರಿಂದ ಫೈಲಿನ್ ಚಂಡಮಾರುತದಲ್ಲಿ (2013) ಕೆಲವು ಡಜನ್‌ಗಳಿಗೆ ಇಳಿಸಿದವು. ಅಮೆರಿಕವೂ ಹೀಗೆಯೇ ಹರಿಕೇನ್ ಎಚ್ಚರಿಕೆಗಳನ್ನು ನೀಡುತ್ತದೆ.",
  "t2.volcano":"ಜ್ವಾಲಾಮುಖಿಯ ಮೇಲ್ವಿಚಾರಣೆ: ಸ್ಫೋಟಕ್ಕೆ ಮುನ್ನ ಮೇಲೇರುವ ಶಿಲಾಪಾಕ ಸಣ್ಣ ಭೂಕಂಪಗಳನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ, ನೆಲವನ್ನು ಉಬ್ಬಿಸುತ್ತದೆ, ಹೊರಬರುವ ಅನಿಲಗಳನ್ನು ಬದಲಿಸುತ್ತದೆ. ಎಚ್ಚರಿಕೆ ನೀಡಲು ವಿಜ್ಞಾನಿಗಳು ಈ ಮೂರನ್ನೂ ಅಳೆಯುತ್ತಾರೆ.",
  "t3.volcano":"ಕೇಳಿ: ಸಕ್ರಿಯ ಜ್ವಾಲಾಮುಖಿಯ ಸುತ್ತ ಅಧಿಕಾರಿಗಳು ಹಲವು ಕಿಲೋಮೀಟರ್ ನಿಷೇಧಿತ ವಲಯ ಏಕೆ ಮಾಡುತ್ತಾರೆ? (ಬೂದಿ, ಬಿಸಿ ಅನಿಲ ಹರಿವು, ಬೀಳುವ ಕಲ್ಲುಗಳು, ಕೆಸರಿನ ಹರಿವು.)",
  "t4.volcano":"ಭಾರತದ ಏಕೈಕ ಸಕ್ರಿಯ ಜ್ವಾಲಾಮುಖಿ ಅಂಡಮಾನ್ ಸಮುದ್ರದ ಬ್ಯಾರೆನ್ ದ್ವೀಪದಲ್ಲಿದೆ; ಅಮೆರಿಕದಲ್ಲಿ ಹವಾಯಿ, ಅಲಾಸ್ಕಾ, ಕ್ಯಾಸ್ಕೇಡ್ಸ್ (ಮೌಂಟ್ ಸೇಂಟ್ ಹೆಲೆನ್ಸ್) ನಲ್ಲಿವೆ. ಜ್ವಾಲಾಮುಖಿ ಮಣ್ಣು ತುಂಬಾ ಫಲವತ್ತು ಕೂಡ.",
  "t2.tsunami":"ಸುನಾಮಿ ಏಕೆ ವೇಗ ಮತ್ತು ಎತ್ತರ: ಸಮುದ್ರದಡಿಯ ಭೂಕಂಪ ಭಾರಿ ನೀರಿನ ಸ್ತಂಭವನ್ನು ಎತ್ತುತ್ತದೆ. ಆಳ ಸಾಗರದಲ್ಲಿ ಅಲೆ ಸುಮಾರು 700 km/h ವೇಗದಲ್ಲಿ ಸಾಗುತ್ತದೆ ಆದರೆ ಕಡಿಮೆ ಎತ್ತರ; ತೀರದ ಬಳಿ ನಿಧಾನವಾಗಿ ಎತ್ತರದ ನೀರಿನ ಗೋಡೆಯಾಗುತ್ತದೆ.",
  "t3.tsunami":"ಕೇಳಿ: ಬಲವಾದ ಭೂಕಂಪದ ನಂತರ ಸಮುದ್ರ ಥಟ್ಟನೆ ತೀರದಿಂದ ತುಂಬಾ ಹಿಂದೆ ಸರಿದರೆ ಏನು ಮಾಡಬೇಕು? (ತಕ್ಷಣ ಎತ್ತರದ ಸ್ಥಳಕ್ಕೆ ಹೋಗಿ; ಅಧಿಕೃತ ಎಚ್ಚರಿಕೆಗೆ ಕಾಯಬೇಡಿ.)",
  "t4.tsunami":"2004ರ ಹಿಂದೂ ಮಹಾಸಾಗರ ಸುನಾಮಿಯ ನಂತರ ಭಾರತ ತನ್ನ ಸುನಾಮಿ ಎಚ್ಚರಿಕೆ ಕೇಂದ್ರವನ್ನು (ಇನ್‌ಕಾಯ್ಸ್, ಹೈದರಾಬಾದ್) ಸ್ಥಾಪಿಸಿತು, ಅದು ನಿಮಿಷಗಳಲ್ಲಿ ಎಚ್ಚರಿಕೆ ನೀಡಬಲ್ಲದು; ಅಮೆರಿಕ ಪೆಸಿಫಿಕ್ ಸುನಾಮಿ ಎಚ್ಚರಿಕೆ ಕೇಂದ್ರ ನಡೆಸುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಪ್ರಮಾಣ {M} ಭೂಕಂಪ, {d} km ದೂರದಲ್ಲಿ ಕರಾವಳಿ, 10 km² ಪಟ್ಟಣದ ಮೇಲೆ {rain} mm ಮಳೆ (60 % ಹರಿದುಹೋಗುತ್ತದೆ). ಶಕ್ತಿ, ಸುನಾಮಿ ತಲುಪುವ ಸಮಯ, ಹರಿವಿನ ಘನಫಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1c":"ಹರಿವು = {rain} mm × 10 km² × 0.6 = {V} m³","a1":"≈ {tnt} ಟನ್ ಟಿಎನ್‌ಟಿ; {tt} ಗಂಟೆ; {V} m³",
  "q2":"ಪ್ರಮಾಣ {a} ಭೂಕಂಪ ಪ್ರಮಾಣ {b} ಕ್ಕಿಂತ ಎಷ್ಟು ಪಟ್ಟು ಹೆಚ್ಚು ನೆಲ ಅಲುಗಿಸುತ್ತದೆ, ಸುಮಾರು ಎಷ್ಟು ಪಟ್ಟು ಹೆಚ್ಚು ಶಕ್ತಿ?",
  "s2a":"ಚಲನೆ: 10 ರ ಘಾತ {n} = {x} ಪಟ್ಟು","s2b":"ಶಕ್ತಿ: ಸುಮಾರು 31.6 ರ ಘಾತ {n} = {e} ಪಟ್ಟು","a2":"ಚಲನೆ {x} ಪಟ್ಟು, ಶಕ್ತಿ ಸುಮಾರು {e} ಪಟ್ಟು",
  "q3":"ಒಂದು ಸುನಾಮಿ 4000 m ಆಳದ ಸಾಗರ ದಾಟುತ್ತದೆ. {x} km ದೂರದ ಕರಾವಳಿ ತಲುಪಲು ಎಷ್ಟು ಸಮಯ? (v = √(g × ಆಳ))",
  "q4":"{A} km² ಪಟ್ಟಣದ ಮೇಲೆ {r} mm ಮಳೆ ಬಿದ್ದು ಅದರ {p} % ಹರಿದುಹೋಗುತ್ತದೆ. ಎಷ್ಟು ಘನ ಮೀಟರ್ ನೀರು ಚರಂಡಿಗಳಿಗೆ ಹೋಗುತ್ತದೆ?",
  "c.braced":"ಬಲವಾಗಿ ಕಟ್ಟಿದ್ದು","c.weak":"ದುರ್ಬಲ ಕಟ್ಟಡ","c.step":"+1 ಪ್ರಮಾಣ = 10 ಪಟ್ಟು ಚಲನೆ, ≈ 32 ಪಟ್ಟು ಶಕ್ತಿ","c.dch":"ಬಗ್ಗಿ · ಅಡಗಿ · ಹಿಡಿಯಿರಿ","c.early":"ಬಲವಾದ ಅಲುಗಾಟಕ್ಕೆ ≈ {w} s ಮುಂಚೆ ಎಚ್ಚರಿಕೆ",
  "c.soak":"ಕಾಡು ಹೀರುತ್ತದೆ","c.runoff":"ಕಾಂಕ್ರೀಟ್: ವೇಗದ ಹರಿವು","c.danger":"ಅಪಾಯದ ಮಟ್ಟ","c.cone":"ಮುನ್ಸೂಚನೆ ಶಂಕು","c.shelter":"ಚಂಡಮಾರುತ ಆಶ್ರಯಗಳು","c.landfall":"≈ {h} ಗಂಟೆಯಲ್ಲಿ ತೀರ ದಾಟುತ್ತದೆ",
  "c.w1":"ನಿಗಾ: ಸಿದ್ಧರಾಗಿ","c.w2":"ಎಚ್ಚರ: ಸಜ್ಜಾಗಿ","c.w3":"ಎಚ್ಚರಿಕೆ: ಆಶ್ರಯಕ್ಕೆ ಹೋಗಿ","c.w4":"ಅಪಾಯ: ಒಳಗೇ ಇರಿ",
  "c.seis":"ಭೂಕಂಪಮಾಪಕ","c.gps":"ನೆಲ ಉಬ್ಬುವಿಕೆ","c.gas":"ಅನಿಲ ಸಂವೇದಕ","c.safe":"ಅಪಾಯ ವಲಯದ ಹೊರಗೆ","c.evac":"ಸ್ಥಳಾಂತರಿಸಿ","c.zone":"ನಿಷೇಧಿತ ವಲಯಗಳು 5 · 10 · 20 km",
  "c.qk":"ಸಮುದ್ರದಡಿ ಭೂಕಂಪ","c.deep":"ಆಳ: ವೇಗ, ಕಡಿಮೆ ಎತ್ತರ","c.shallow":"ಕಡಿಮೆ ಆಳ: ನಿಧಾನ, ಎತ್ತರ","c.arrive":"≈ {h} ಗಂಟೆಯಲ್ಲಿ ತಲುಪುತ್ತದೆ","c.higher":"ಎತ್ತರದ ಸ್ಥಳಕ್ಕೆ ಹೋಗಿ","c.siren":"ಎಚ್ಚರಿಕೆ ಸೈರನ್"
 }
},
kw:{
  en:{law:["natural hazard", "natural disaster", "disaster management", "earthquake magnitude", "earthquake of magnitude", "richter", "tsunami", "flood", "volcano", "volcanic", "evacuation", "early warning", "landslide", "drop, cover"],
    ex:{quake:["earthquake magnitude", "earthquake of magnitude", "safe buildings", "magnitude of", "richter", "safe building", "earthquake drill", "drop, cover"],flood:["flood", "rainfall", "runoff", "flash flood"],cyclone:["cyclone warning", "hurricane warning", "evacuation", "cyclone shelter", "storm surge warning"],
      volcano:["volcano", "volcanic", "eruption", "exclusion zone", "lava"],tsunami:["tsunami", "tidal wave", "tsunami warning", "tsunami alert"]},
    param:{M:["earthquake magnitude", "magnitude of"],d:["distance"]},hz:["natural hazard", "natural disaster", "disaster management", "tsunami", "flood", "volcano", "evacuation", "early warning", "earthquake magnitude", "earthquake of magnitude", "magnitude of", "richter"]},
  es:{law:["riesgo natural", "desastre natural", "magnitud del terremoto", "sismo de magnitud", "terremoto de magnitud", "tsunami", "inundación", "volcán", "evacuación", "alerta temprana", "deslizamiento"],
    ex:{quake:["magnitud del terremoto", "richter", "edificio seguro", "simulacro"],flood:["inundación", "lluvia intensa", "mm de lluvia", "escorrentía"],cyclone:["aviso de ciclón", "aviso de huracán", "evacuación", "refugio"],volcano:["volcán", "erupción", "lava"],tsunami:["tsunami", "maremoto", "alerta de tsunami"]},
    hz:["riesgo natural", "desastre natural", "tsunami", "inundación", "volcán", "evacuación", "alerta temprana", "alerta de tsunami", "alerta de ciclón", "magnitud del terremoto", "sismo de magnitud", "terremoto de magnitud"]},
  hi:{law:["प्राकृतिक आपदा", "आपदा प्रबंधन", "भूकंप की तीव्रता", "सुनामी", "बाढ़ का", "बाढ़ से", "बाढ़ में", "बाढ़ आ", "ज्वालामुखी", "सुरक्षित निकासी", "लोगों की निकासी", "पूर्व चेतावनी", "सुनामी चेतावनी", "चक्रवात चेतावनी", "भूस्खलन"],
    ex:{quake:["भूकंप की तीव्रता", "भूकंप का परिमाण", "सुरक्षित भवन", "रिक्टर"],flood:["बाढ़ का", "बाढ़ से", "बाढ़ में", "बाढ़ आ", "भारी वर्षा", "अपवाह"],cyclone:["चक्रवात चेतावनी", "सुरक्षित निकासी", "लोगों की निकासी", "चक्रवात आश्रय"],volcano:["ज्वालामुखी", "ज्वालामुखी विस्फोट", "लावा"],tsunami:["सुनामी"]},
    hz:["प्राकृतिक आपदा", "आपदा प्रबंधन", "सुनामी", "बाढ़ का", "बाढ़ से", "बाढ़ में", "बाढ़ आ", "ज्वालामुखी", "सुरक्षित निकासी", "लोगों की निकासी", "पूर्व चेतावनी", "सुनामी चेतावनी", "चक्रवात चेतावनी"]},
  te:{law:["ప్రకృతి విపత్తు", "విపత్తు నిర్వహణ", "భూకంప తీవ్రత", "సునామీ", "వరద", "అగ్నిపర్వత", "తరలింపు", "ముందస్తు హెచ్చరిక", "సునామీ హెచ్చరిక", "తుఫాను హెచ్చరిక", "కొండచరియ"],
    ex:{quake:["భూకంపం తీవ్రత", "భూకంప తీవ్రత", "సురక్షిత భవన"],flood:["వరద", "భారీ వర్షం", "వరద ప్రవాహం"],cyclone:["తుఫాను హెచ్చరిక", "తరలింపు", "తుఫాను ఆశ్రయ"],volcano:["అగ్నిపర్వత", "అగ్నిపర్వత విస్ఫోటన", "లావా"],tsunami:["సునామీ"]},
    hz:["ప్రకృతి విపత్తు", "విపత్తు నిర్వహణ", "సునామీ", "వరద", "అగ్నిపర్వత", "తరలింపు", "ముందస్తు హెచ్చరిక", "సునామీ హెచ్చరిక", "తుఫాను హెచ్చరిక", "భూకంపం తీవ్రత"]},
  ta:{law:["இயற்கைப் பேரிடர்", "பேரிடர் மேலாண்மை", "நிலநடுக்க அளவு", "சுனாமி", "வெள்ளம்", "வெள்ளப் பெருக்கு", "வெள்ளத்தில்", "வெள்ளத்தால்", "எரிமலை", "மக்கள் வெளியேற்ற", "சுனாமி எச்சரிக்கை", "புயல் எச்சரிக்கை", "முன்னெச்சரிக்கை", "நிலச்சரிவு"],
    ex:{quake:["நிலநடுக்க அளவு", "ரிக்டர்", "பாதுகாப்பான கட்டட"],flood:["வெள்ளம்", "வெள்ளப் பெருக்கு", "வெள்ளத்தில்", "வெள்ளத்தால்", "கனமழை", "வழிந்தோட்ட"],cyclone:["புயல் எச்சரிக்கை", "மக்கள் வெளியேற்ற", "புயல் தங்குமிட"],volcano:["எரிமலை", "எரிமலை வெடிப்பு", "எரிமலைக் குழம்பு"],tsunami:["சுனாமி"]},
    hz:["இயற்கைப் பேரிடர்", "பேரிடர் மேலாண்மை", "சுனாமி", "வெள்ளம்", "வெள்ளப் பெருக்கு", "வெள்ளத்தில்", "வெள்ளத்தால்", "எரிமலை", "மக்கள் வெளியேற்ற", "சுனாமி எச்சரிக்கை", "புயல் எச்சரிக்கை", "முன்னெச்சரிக்கை"]},
  kn:{law:["ನೈಸರ್ಗಿಕ ಅಪಾಯ", "ನೈಸರ್ಗಿಕ ವಿಕೋಪ", "ವಿಪತ್ತು ನಿರ್ವಹಣೆ", "ಭೂಕಂಪದ ಪ್ರಮಾಣ", "ಸುನಾಮಿ", "ನೆರೆ ಪ್ರವಾಹ", "ಪ್ರವಾಹದ ಅಪಾಯ", "ನೆರೆಹಾವಳಿ", "ಜ್ವಾಲಾಮುಖಿ", "ಎಚ್ಚರಿಕೆ ಮತ್ತು ಸ್ಥಳಾಂತರ", "ಜನರ ಸ್ಥಳಾಂತರ", "ಮುನ್ನೆಚ್ಚರಿಕೆ", "ಚಂಡಮಾರುತ ಎಚ್ಚರಿಕೆ", "ಸುನಾಮಿ ಎಚ್ಚರಿಕೆ", "ಭೂಕುಸಿತ"],
    ex:{quake:["ಭೂಕಂಪದ ಪ್ರಮಾಣ", "ರಿಕ್ಟರ್", "ಸುರಕ್ಷಿತ ಕಟ್ಟಡ"],flood:["ನೆರೆ ಪ್ರವಾಹ", "ಪ್ರವಾಹದ ಅಪಾಯ", "ನೆರೆಹಾವಳಿ", "ಭಾರೀ ಮಳೆ", "ಮಳೆ ನೀರಿನ ಹರಿವು"],cyclone:["ಚಂಡಮಾರುತ ಎಚ್ಚರಿಕೆ", "ಎಚ್ಚರಿಕೆ ಮತ್ತು ಸ್ಥಳಾಂತರ", "ಜನರ ಸ್ಥಳಾಂತರ", "ಚಂಡಮಾರುತ ಆಶ್ರಯ"],volcano:["ಜ್ವಾಲಾಮುಖಿ", "ಜ್ವಾಲಾಮುಖಿ ಸ್ಫೋಟ", "ಲಾವಾ"],tsunami:["ಸುನಾಮಿ"]},
    hz:["ನೈಸರ್ಗಿಕ ಅಪಾಯ", "ನೈಸರ್ಗಿಕ ವಿಕೋಪ", "ವಿಕೋಪ ನಿರ್ವಹಣೆ", "ಸುನಾಮಿ", "ನೆರೆ ಪ್ರವಾಹ", "ಪ್ರವಾಹದ ಅಪಾಯ", "ನೆರೆಹಾವಳಿ", "ಜ್ವಾಲಾಮುಖಿ", "ಎಚ್ಚರಿಕೆ ಮತ್ತು ಸ್ಥಳಾಂತರ", "ಜನರ ಸ್ಥಳಾಂತರ", "ಮುನ್ನೆಚ್ಚರಿಕೆ", "ಚಂಡಮಾರುತ ಎಚ್ಚರಿಕೆ", "ಸುನಾಮಿ ಎಚ್ಚರಿಕೆ"]}
}
});
})(window.TB);
