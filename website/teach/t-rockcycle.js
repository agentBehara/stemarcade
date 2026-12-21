// Rocks & the Rock Cycle (igneous, sedimentary, metamorphic; weathering, erosion and deposition) — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. Run teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='rockcycle', tx=TB.tr(ID);
// Inside the crust temperature rises about 25 °C per km and pressure about 27 MPa per km (rock 2700 kg/m³). Erosion or deposition: thickness = rate × time
// (1 mm a year for 1000 years = 1 m). Water expands about 9 % when it freezes (frost wedging).
const MPA='M\u2060Pa', TAU=Math.PI*2, ST=['surf','sed','met','melt'];
const stage=d=>d<0.5?0:d<8?1:d<28?2:3;
const ROCK={mag:'#e64a19',ign:'#78909c',sedi:'#e0c27a',sedr:'#c9a26b',met:'#8e7cc3'};
function layers(c,x,y,w,h,n,cols){ for(let i=0;i<n;i++){ c.fillStyle=cols[i%cols.length]; c.fillRect(x,y+h*i/n,w,h/n+0.5); } }
TB.topic({
id:ID, subj:'bio', tab:'earth', ord:48.4, short:'h = r × t',
hint:[],
route:[{kw:'rk',s:12}],
formula:'h = r × t,  T ≈ 15 °C + 25 °C/km × d',
params:{ d:{l:'p.d',u:'km',min:0,max:40,step:0.5}, r:{l:'p.r',u:'mm',min:0.01,max:20,step:0.01}, ka:{l:'p.ka',u:'',min:1,max:10000,step:1} },
examples:[
  {id:'cycle',set:{d:15,r:0.3,ka:1000}},
  {id:'igneous',set:{d:30,r:0.1,ka:100}},
  {id:'sediment',set:{d:3,r:1,ka:10}},
  {id:'metamorphic',set:{d:15,r:0.1,ka:1000}},
  {id:'weathering',set:{d:0,r:0.05,ka:10}},
  {id:'canyon',set:{d:0,r:0.3,ka:5000}}
],
calc(p){ const d=clamp(+p.d||0,0,100), r=clamp(+p.r||0,0,100), ka=clamp(+p.ka||0,0,1e6);
  const T=15+25*d, P=27*d, m=r*ka, s=stage(d); return {d,r,ka,T,P,atm:P*1000/101.3,m,st:ST[s],si:s,cr:clamp(0.05+d*0.25,0.05,10),years:ka*1000}; },
vals(p,r,ex){ return [[tx('p.d'),fmt(r.d,1)+' km'],[tx('v.T'),fmt(r.T,0)+' °C'],[tx('v.P'),fmt(r.P,0)+' '+MPA+' (≈ '+fmt(r.atm,0)+' × '+tx('v.air')+')'],[tx('v.st'),tx('st.'+r.st)],
  [tx('p.r'),fmt(r.r,2)+' mm'],[tx('p.ka'),fmt(r.ka)],[tx('v.m'),fmt(r.m,1)+' m']]; },
simple(p,r,ex){ const d=fmt(r.d,1), T=fmt(r.T,0), P=fmt(r.P,0), rr_=fmt(r.r,2), ka=fmt(r.ka), m=fmt(r.m,r.m<1?2:1), kaS=r.ka>=1000?`${ka} thousand years (${fmt(r.ka/1000)} million)`:`${ka} thousand years`, st=tx('st.'+r.st), id=ex.id, out=[];
  const deep=r.d<0.25?`At the surface (0 km deep) the rock is at about 15 °C, with only air pressing on it. Here rock is broken up by weather and carried away.`
    :`Every km down adds about 25 °C and 27 MPa (megapascals) of pressure. At ${d} km: 15 + 25 × ${d} ${Number.isInteger(r.T)?"=":"≈"} <b>${T} °C</b>, and 27 × ${d} ≈ ${P} MPa, about ${fmt(r.atm,0)} times air pressure. What happens here — <b>${st}</b>.`;
  const wear=`Wearing away (or piling up) ${rr_} mm a year for ${kaS}: ${rr_} × ${ka} = <b>${m} m</b> (1 mm a year for 1000 years makes 1 m).`;
  out.push({cycle:`Follow a piece of rock ${d} km below the ground, where it is hot and squeezed.`,igneous:`Hot melted rock, called <b>magma</b>, sits in a chamber ${d} km underground.`,
    sediment:`A river drops mud and sand in a lake, ${rr_} mm a year, for ${ka} thousand years. The oldest layers are now ${d} km deep.`,
    metamorphic:`A layer of rock is buried ${d} km deep, under the weight of all the rock above it.`,
    weathering:`On a hillside, frost, plant roots and rain slowly break a rock apart: about ${rr_} mm a year for ${ka} thousand years.`,
    canyon:`A river cuts down into rock about ${rr_} mm a year, for ${ka} thousand years.`}[id]);
  out.push({cycle:`Rocks are always <b>recycled</b>: melted rock cools into igneous rock, rock wears into sand and mud, buried mud becomes sedimentary rock, and heat and pressure make metamorphic rock.`,
    igneous:`<b>Igneous</b> rock forms when magma cools. Cooling slowly underground gives big crystals (granite); fast at the surface gives tiny ones (basalt).`,
    sediment:`New layers settle on top of older ones. Their weight presses them and minerals glue them into <b>sedimentary</b> rock, like sandstone. The bottom layer is the oldest.`,
    metamorphic:`Deep heat and pressure change rock <b>without melting</b> it: limestone becomes marble, shale becomes slate.`,
    weathering:`<b>Weathering</b> breaks rock into pieces. Water in cracks freezes and grows about 9 % bigger, pushing the crack wider like a wedge.`,
    canyon:`<b>Erosion</b> is wind, water or ice carrying broken rock away. A fast river with sand in it scrapes its bed deeper, year after year.`}[id]);
  out.push(id==='weathering'||id==='canyon'||id==='sediment'?wear:deep);
  if(id==='cycle') out.push(wear);
  out.push(`Try it: ${id==='weathering'||id==='canyon'?'raise the time slider and watch how much rock is worn away':'move the depth slider and watch what happens to the rock in the right panel change'}.`);
  return out; },
talk(p,r,ex){ return [tx('t1',{d:fmt(r.d,1),T:fmt(r.T,0),P:fmt(r.P,0),s:tx('st.'+r.st),r:fmt(r.r,2),ka:fmt(r.ka),m:fmt(r.m,1)}),tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0:t, RO=[tx('p.d')+': '+fmt(r.d,1)+' km · '+fmt(r.T,0)+' °C',tx('v.st')+': '+tx('st.'+r.st)];
  if(id==='cycle'){
    sky(c,W,H,THEME.sky2,THEME.sky); const N=[['mag',300,450],['ign',110,330],['sedi',170,110],['sedr',430,110],['met',490,330]], P={}; N.forEach(([k,x,y])=>P[k]=[x,y]);
    const E=[['mag','ign','e.cool'],['ign','sedi','e.weather'],['sedi','sedr','e.compact'],['sedr','met','e.heat'],['met','mag','e.melt'],['ign','met','e.heat2'],['met','sedi','e.uplift']];
    E.forEach(([a,b,k],i)=>{ const [x1,y1]=P[a],[x2,y2]=P[b], dx=x2-x1, dy=y2-y1, L=Math.hypot(dx,dy), ux=dx/L, uy=dy/L, sh=i>=5?0.55:0; const s1=[x1+ux*55,y1+uy*55], s2=[x2-ux*55,y2-uy*55];
      arrow(c,s1[0],s1[1],s2[0],s2[1],i>=5?THEME.muted:THEME.ink,null,i>=5?2:3); label(c,tx(k),(s1[0]+s2[0])/2-uy*22*(1+sh),(s1[1]+s2[1])/2+ux*22*(1+sh),THEME.muted,11); });
    const hi=['sedi','sedr','met','mag'][r.si];
    N.forEach(([k,x,y])=>{ c.fillStyle=ROCK[k]; c.beginPath(); c.arc(x,y,44,0,TAU); c.fill(); if(k==='sedr'){ c.save(); c.beginPath(); c.arc(x,y,44,0,TAU); c.clip(); layers(c,x-44,y-44,88,88,6,['#c9a26b','#b08350']); c.restore(); }
      if(k===hi){ c.strokeStyle=THEME.gold; c.lineWidth=5; c.beginPath(); c.arc(x,y,50,0,TAU); c.stroke(); } label(c,tx('r.'+k),x,y,THEME.ink,13); });
    const order=['mag','ign','sedi','sedr','met','mag'], f=fin?0:(T*0.25)%5, i0=Math.floor(f), g=f-i0, [ax,ay]=P[order[i0]], [bx,by]=P[order[i0+1]];
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(ax+(bx-ax)*g,ay+(by-ay)*g,9,0,TAU); c.fill();
    label(c,tx('c.sun'),300,30,'#f57f17',12); label(c,tx('c.core'),300,515,ROCK.mag,12);
  } else if(id==='igneous'){
    sky(c,W,H,'#90caf9','#e3f2fd'); c.fillStyle='#8d6e63'; c.fillRect(0,260,640,280);
    c.fillStyle='#5d4037'; c.beginPath(); c.moveTo(160,260); c.lineTo(300,110); c.lineTo(440,260); c.fill();
    const my=clamp(260+r.d*6,300,500); c.fillStyle='#ff7043'; c.beginPath(); c.ellipse(300,my,110,40,0,0,TAU); c.fill(); c.strokeStyle='#ff5722'; c.lineWidth=12; c.beginPath(); c.moveTo(300,my-40); c.lineTo(300,120); c.stroke();
    for(let i=0;i<6;i++){ const f=fin?0.5:((T*0.6+i/6)%1); c.fillStyle='rgba(255,112,67,'+(1-f)+')'; c.beginPath(); c.arc(300+(i-3)*12+f*(i-3)*30,110-f*60,6,0,TAU); c.fill(); }
    c.fillStyle='#37474f'; c.beginPath(); c.moveTo(300,120); c.quadraticCurveTo(380,180,470,258); c.lineTo(440,262); c.quadraticCurveTo(360,190,300,130); c.fill();
    label(c,tx('c.lava'),500,230,THEME.ink,12); label(c,tx('c.chamber',{d:fmt(r.d,1)}),300,my+58,THEME.force,13);
    c.fillStyle=THEME.panel; rr(c,636,150,316,330,12); c.fill(); c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(tx('c.crystal',{s:fmt(r.cr,1)}),794,174,300);
    const g=clamp(r.cr*6,3,40); c.save(); c.beginPath(); rr(c,664,190,260,200,10); c.clip();
    for(let y=190;y<390;y+=g) for(let x=664;x<924;x+=g){ const k=((x*7+y*13)/g|0)%4; c.fillStyle=['#eceff1','#f8bbd0','#546e7a','#bdbdbd'][k]; c.fillRect(x,y,g-1,g-1); } c.restore();
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(tx(r.d<2?'c.basalt':'c.granite'),794,420,300); c.fillText(tx('c.slow'),794,446,300);
  } else if(id==='sediment'){
    sky(c,W,H,'#b3e5fc','#e1f5fe'); c.fillStyle='#689f38'; c.fillRect(0,150,120,40); c.fillRect(520,150,120,40);
    c.fillStyle='#4fc3f7'; c.fillRect(120,150,400,70); const nL=fin?10:clamp(Math.floor((T%8)/0.6)+3,3,10);
    const cols=['#d7b98e','#c9a26b','#e8d3a9','#b08350','#cfb08a'], th=clamp(r.r*r.ka/10,4,36);
    for(let i=0;i<nL;i++){ const y=480-(i+1)*th*0.9; c.fillStyle=cols[i%5]; c.fillRect(120,y,400,th*0.9); }
    c.fillStyle='#795548'; c.fillRect(120,480,400,60);
    for(let i=0;i<5;i++){ const f=fin?0.5:((T*0.5+i/5)%1); c.fillStyle='#a1887f'; c.beginPath(); c.arc(130+f*200,155+f*60+i*4,3,0,TAU); c.fill(); }
    [[200,440],[380,400],[300,350]].forEach(([x,y])=>{ c.strokeStyle='#fff8e1'; c.lineWidth=2; c.beginPath(); c.arc(x,y,7,Math.PI,0); c.stroke(); for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+k*3.5,y-7); c.stroke(); } });
    label(c,tx('c.young'),570,480-nL*th*0.9,THEME.ink,12); label(c,tx('c.old'),570,470,THEME.ink,12); label(c,tx('c.river'),70,130,THEME.vel,12); label(c,tx('c.fossil'),300,520,THEME.gold,12);
    RO.push(tx('c.thick',{m:fmt(r.m,1),ka:fmt(r.ka)}));
  } else if(id==='metamorphic'){
    sky(c,W,H,'#8d6e63','#3e2723'); const Y=d=>40+d/40*460;
    c.fillStyle='#a1887f'; c.fillRect(0,40,640,Y(8)-40); c.fillStyle='#8e7cc3'; c.fillRect(0,Y(8),640,Y(28)-Y(8)); c.fillStyle='#e64a19'; c.fillRect(0,Y(28),640,Y(40)-Y(28));
    label(c,tx('st.sed'),520,Y(4),THEME.ink,12); label(c,tx('st.met'),520,Y(18),THEME.ink,12); label(c,tx('st.melt'),520,Y(34),THEME.ink,12);
    const by=Y(r.d), sq=clamp(1-r.d/60,0.35,1), wob=fin?0:Math.sin(T*2)*3; c.save(); c.translate(220,by); c.scale(1,sq);
    for(let i=0;i<7;i++){ c.strokeStyle=i%2?'#ede7f6':'#5e35b1'; c.lineWidth=6; c.beginPath(); for(let x=-90;x<=90;x+=6) c.lineTo(x,-40+i*12+Math.sin(x/18+i)*(r.d/4)+wob); c.stroke(); } c.restore();
    arrow(c,220,by-110,220,by-50,THEME.force,null,4); arrow(c,60,by,120,by,THEME.force,null,4); arrow(c,380,by,320,by,THEME.force,null,4);
    label(c,fmt(r.d,1)+' km · '+fmt(r.T,0)+' °C · '+fmt(r.P,0)+' '+MPA,220,by+70,THEME.gold,13);
    c.fillStyle=THEME.panel; rr(c,636,150,316,230,12); c.fill(); c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center';
    ['c.m1','c.m2','c.m3','c.m4'].forEach((k,i)=>c.fillText(tx(k),794,186+i*44,300));
  } else if(id==='weathering'){
    sky(c,W,H,'#cfd8dc','#eceff1'); c.fillStyle='#78909c'; c.beginPath(); c.moveTo(80,420); c.lineTo(120,180); c.lineTo(420,160); c.lineTo(470,420); c.fill();
    const ph=fin?2:(T%6), freeze=ph>=3, w=freeze?14+Math.min(ph-3,3)*4:8; c.fillStyle='#eceff1'; c.beginPath(); c.moveTo(270-w/2,170); c.lineTo(270+w/2,170); c.lineTo(275,330); c.closePath(); c.fill();
    c.fillStyle=freeze?'#b3e5fc':'#29b6f6'; c.beginPath(); c.moveTo(270-w/2+2,200); c.lineTo(270+w/2-2,200); c.lineTo(274,320); c.closePath(); c.fill();
    label(c,tx(freeze?'c.ice':'c.water'),270,150,freeze?THEME.vel:THEME.vel,13); if(freeze){ arrow(c,262,250,230,250,THEME.force,null,3); arrow(c,282,250,314,250,THEME.force,null,3); }
    c.strokeStyle='#6d4c41'; c.lineWidth=5; c.beginPath(); c.moveTo(150,180); c.quadraticCurveTo(160,260,140,330); c.stroke(); c.fillStyle='#43a047'; c.beginPath(); c.arc(150,165,22,0,TAU); c.fill(); label(c,tx('c.root'),100,260,THEME.good,12);
    for(let i=0;i<6;i++){ const f=fin?0.5:((T*0.9+i/6)%1); c.strokeStyle='#90a4ae'; c.lineWidth=2; c.beginPath(); c.moveTo(360+i*12,40+f*120); c.lineTo(357+i*12,50+f*120); c.stroke(); } label(c,tx('c.acid'),400,40,THEME.ink,12);
    c.fillStyle='#8d6e63'; c.fillRect(0,420,640,120); for(let i=0;i<30;i++){ c.fillStyle='#a1887f'; c.fillRect((i*47)%620,430+(i*13)%60,8,6); } label(c,tx('c.soil'),320,500,THEME.ink,13);
    RO.push(tx('c.exp'));
  } else { // canyon
    sky(c,W,H,'#ffcc80','#fff3e0'); const D=clamp(r.m/2000*320,10,330), w=clamp(D*0.9,40,260);
    c.fillStyle='#d84315'; c.fillRect(0,160,640,380); for(let i=0;i<8;i++){ c.fillStyle=i%2?'#e64a19':'#bf360c'; c.fillRect(0,160+i*45,640,22); }
    c.fillStyle='#ffe0b2'; c.beginPath(); c.moveTo(300-w,160); c.lineTo(300-w*0.25,160+D); c.lineTo(300+w*0.25,160+D); c.lineTo(300+w,160); c.fill();
    c.fillStyle='#29b6f6'; c.fillRect(300-w*0.25,160+D-8,w*0.5,8);
    for(let i=0;i<5;i++){ const f=fin?0.5:((T*0.8+i/5)%1); c.fillStyle='#8d6e63'; c.beginPath(); c.arc(300-w*0.2+f*w*0.4,160+D-4,3,0,TAU); c.fill(); }
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(560,160); c.lineTo(560,160+D); c.stroke(); label(c,fmt(r.m,0)+' m',580,160+D/2,THEME.gold,14);
    c.fillStyle='#7cb342'; c.beginPath(); c.moveTo(0,160); c.lineTo(640,160); c.lineTo(640,150); c.lineTo(0,150); c.fill(); label(c,tx('c.delta'),120,120,THEME.ink,12);
    RO.push(tx('c.cut',{r:fmt(r.r,2),ka:fmt(r.ka),m:fmt(r.m,0)}));
  }
  readout(c,RO,640,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{d:fmt(r.d,1),r:fmt(r.r,2),ka:fmt(r.ka)}),steps:[`T ≈ 15 + 25 × ${fmt(r.d,1)} = ${fmt(r.T,0)} °C; P ≈ 27 × ${fmt(r.d,1)} = ${fmt(r.P,0)} ${MPA}`,
    tx('s1b',{s:tx('st.'+r.st)}),`${fmt(r.r,2)} mm × ${fmt(r.ka*1000)} = ${fmt(r.m*1000,0)} mm = ${fmt(r.m,1)} m`],ans:tx('a1',{T:fmt(r.T,0),s:tx('st.'+r.st),m:fmt(r.m,1)})};
  const r2=pick([0.5,1,2]), n2=pick([1000,5000,20000]);
  const q2={q:tx('q2',{r:r2,n:n2}),steps:[`${r2} mm × ${n2} = ${fmt(r2*n2)} mm`,`${fmt(r2*n2)} mm ÷ 1000 = ${fmt(r2*n2/1000,1)} m`],ans:fmt(r2*n2/1000,1)+' m'};
  const V=pick([10,20,50,100]);
  const q3={q:tx('q3',{V}),steps:[tx('s3a'),`${V} × 1.09 = ${fmt(V*1.09,1)} mL`],ans:tx('a3',{v:fmt(V*1.09,1),x:fmt(V*0.09,1)})};
  const r4=pick([0.2,0.3,0.5,1]), D4=pick([300,600,1500]);
  const q4={q:tx('q4',{r:r4,D:D4}),steps:[`${D4} m = ${fmt(D4*1000)} mm`,`${fmt(D4*1000)} ÷ ${r4} = ${fmt(D4*1000/r4)}`],ans:tx('a4',{y:fmt(D4*1000/r4)})};
  return [cur,q2,q3,q4];
},
// "15 km deep" → depth; "0.3 mm a year" → rate; "5000 thousand years" / "5 million years" → time
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase();
  nums.forEach(n=>{ if(n.kind==='used') return; const m=raw.slice(n.at).match(/^-?\d+(?:\.\d+)?/), a=raw.slice(n.at+(m?m[0].length:0)).trim();
    if(/^(km|किमी|కి\.మీ|கி\.மீ|ಕಿ\.ಮೀ)/.test(a)){ setP('d',n.v); n.kind='used'; return; }
    if(/^(mm|मिमी|మి\.మీ|மி\.மீ|ಮಿ\.ಮೀ)/.test(a)){ setP('r',n.v); n.kind='used'; return; }
    if(/^(million|millones|मिलियन|दस लाख|మిలియన్|மில்லியன்|ಮಿಲಿಯನ್)/.test(a)){ setP('ka',n.v*1000); n.kind='used'; return; }
    if(/^(thousand|mil años|हज़ार|हजार|వేల|ஆயிர|ಸಾವಿರ)/.test(a)){ setP('ka',n.v); n.kind='used'; return; }
    if(!n.kind&&/^(years?|años|वर्ष|साल|సంవత్సర|ఏళ్ల|ஆண்டு|ವರ್ಷ)/.test(a)){ setP('ka',n.v/1000); n.kind='used'; } }); },
tests:[
  ["en","the rock cycle: rock buried 15 km deep","cycle",{"d":15}],
  ["en","igneous rocks: magma cooling 30 km deep makes granite","igneous",{"d":30}],
  ["en","sedimentary rock layers: mud settles 1 mm a year for 10 thousand years","sediment",{"r":1,"ka":10}],
  ["en","metamorphic rock: limestone to marble at 15 km depth","metamorphic",{"d":15}],
  ["en","weathering: frost wedging and plant roots break rock","weathering",{}],
  ["en","erosion: a river cuts a canyon 0.3 mm a year for 5 million years","canyon",{"r":0.3,"ka":5000}],
  ["es","rocas metamórficas: mármol a 20 km de profundidad","metamorphic",{"d":20}],
  ["hi","शैल चक्र: आग्नेय, अवसादी और कायांतरित चट्टानें","cycle",{}],
  ["te","క్రమక్షయం: నది ఏటా 0.5 mm కోసి లోయ","canyon",{"r":0.5}],
  ["ta","வானிலைச் சிதைவு: பனி விரிசல், வேர்கள்","weathering",{}],
  ["kn","ಜಲಜ ಶಿಲೆಗಳು: ಪದರಗಳು ಮತ್ತು ಪಳೆಯುಳಿಕೆ","sediment",{}]
],
i18n:{
 en:{
  "name":"Rocks & the Rock Cycle: Weathering, Erosion & Deposition",
  "fsub":"rate = how fast rock is worn away or sediment piles up (mm per year); time in thousands of years; underground, temperature rises about 25 °C and pressure about 27 MPa for every km of depth",
  "idea":"Rocks are always being recycled. Magma cools into igneous rock; wind, water and ice break rocks into sediment and carry it away; buried layers of sediment are pressed into sedimentary rock; heat and pressure deep underground turn rocks into metamorphic rock, which can melt back into magma. The Sun powers the surface processes and Earth's inner heat drives the deep ones.",
  "p.d":"depth below the surface","p.r":"rate per year","p.ka":"time (thousands of years)",
  "ex.cycle":"🔄 The rock cycle","ex.igneous":"🌋 Igneous rocks from magma","ex.sediment":"🏞️ Sedimentary layers & fossils","ex.metamorphic":"💎 Metamorphic rocks: heat & pressure","ex.weathering":"🧊 Weathering: frost, roots, rain","ex.canyon":"🏜️ Erosion carves a canyon",
  "v.T":"temperature there","v.P":"pressure there","v.air":"air pressure","v.st":"what happens to rock","v.m":"worn away or piled up",
  "st.surf":"surface: weathering and erosion","st.sed":"buried sediment becomes sedimentary rock","st.met":"heat and pressure: metamorphic rock","st.melt":"rock may melt into magma",
  "r.mag":"magma","r.ign":"igneous rock","r.sedi":"sediments","r.sedr":"sedimentary rock","r.met":"metamorphic rock",
  "e.cool":"cooling","e.weather":"weathering & erosion","e.compact":"pressing & cementing","e.heat":"heat & pressure","e.melt":"melting","e.heat2":"heat & pressure","e.uplift":"uplift & erosion",
  "t1":"At {d} km depth the rock is at about {T} °C and {P} MPa: {s}. At the surface, wearing away (or piling up) {r} mm a year for {ka} thousand years makes {m} m.",
  "t2.cycle":"Why it is a cycle: no rock lasts for ever. Any rock type can become any other, by weathering and erosion, burial, heat and pressure, or melting. The same atoms are reused over millions of years.",
  "t3.cycle":"Ask: trace one sand grain from a granite mountain to a beach, into sandstone, and back into a mountain. Which energy source drives each step?",
  "t4.cycle":"Rocks are made of minerals (quartz, feldspar, mica, calcite). The Deccan Traps of India are huge basalt flows; the Appalachians in the USA are old folded mountains.",
  "t2.igneous":"Why crystal size differs: magma that cools slowly deep underground grows large crystals (granite); lava that cools fast at the surface gives tiny crystals (basalt) or glass (obsidian).",
  "t3.igneous":"Ask: a rock has crystals big enough to see. Did it cool quickly or slowly? Above or below ground?",
  "t4.igneous":"Granite is used for kitchen counters and temple steps; basalt for road gravel. Pumice is so full of gas bubbles that it floats on water.",
  "t2.sediment":"How layers form: rivers drop mud and sand in lakes and seas; new layers settle on top of older ones. Over time the weight presses them and minerals cement them into rock such as sandstone, shale and limestone.",
  "t3.sediment":"Ask: in undisturbed layers, which layer is the oldest? (The bottom one: the law of superposition.) Where would you look for the oldest fossils?",
  "t4.sediment":"Fossils are found mostly in sedimentary rocks. Coal and oil formed from buried plant and sea life in sedimentary basins.",
  "t2.metamorphic":"Why rocks change without melting: deep underground the heat and pressure rearrange the minerals. Limestone becomes marble, shale becomes slate, and granite becomes banded gneiss.",
  "t3.metamorphic":"Ask: the Taj Mahal is made of marble from Makrana in Rajasthan. What rock was that marble before, and how did it change?",
  "t4.metamorphic":"Slate splits into flat sheets for roofs and writing slates; marble is used in buildings and statues. Mountain-building squeezes rocks into metamorphic belts.",
  "t2.weathering":"How rocks break down: water in cracks freezes and expands about 9 %, wedging the cracks wider (frost wedging); roots grow in cracks; rain that is slightly acidic dissolves minerals such as calcite. Weathered rock mixed with humus becomes soil.",
  "t3.weathering":"Ask: why do potholes appear in roads after a cold, wet winter? Why do old marble statues lose their sharp edges?",
  "t4.weathering":"Weathering breaks rock in place; erosion carries the pieces away (by rivers, wind, glaciers, waves); deposition drops them somewhere else. Soil forms very slowly, about 1 cm in a few hundred years.",
  "t2.canyon":"Why canyons are deep: a river carries sand and pebbles that grind its bed. Even a fraction of a millimetre a year adds up to hundreds of metres over millions of years.",
  "t3.canyon":"Ask: the Grand Canyon is about 1.8 km deep. At 0.3 mm a year, how long might it take to cut? Where does all that rock go?",
  "t4.canyon":"Deposition builds new land where rivers slow down: the Ganga–Brahmaputra delta (Sundarbans) and the Mississippi delta are made of eroded sediment. Some processes are slow (canyons); others are fast (landslides, floods).",
  "q1":"On the board: rock lies {d} km deep, and at the surface a river cuts {r} mm a year for {ka} thousand years. Find the temperature and pressure at that depth, what happens to the rock, and how deep the river cuts.",
  "s1b":"At this depth: {s}","a1":"about {T} °C; {s}; {m} m cut",
  "q2":"A lake bed collects {r} mm of mud every year. How thick is the layer after {n} years?",
  "q3":"A crack in a rock holds {V} mL of water. Water expands about 9 % when it freezes. What volume does the ice take up?",
  "s3a":"Ice volume = water volume × 1.09","a3":"{v} mL: {x} mL more, which pushes the crack wider",
  "q4":"A river cuts down {r} mm a year. How many years does it need to carve a gorge {D} m deep?",
  "a4":"about {y} years",
  "c.sun":"surface: driven by the Sun","c.core":"deep: driven by Earth's inner heat","c.lava":"lava cools fast","c.chamber":"magma chamber {d} km down","c.crystal":"crystal size ≈ {s} mm",
  "c.basalt":"fast cooling: fine (basalt)","c.granite":"slow cooling: coarse (granite)","c.slow":"slower cooling = bigger crystals",
  "c.young":"youngest on top","c.old":"oldest at the bottom","c.river":"river brings sediment","c.fossil":"shells become fossils","c.thick":"{m} m in {ka} thousand years",
  "c.m1":"limestone → marble","c.m2":"shale → slate","c.m3":"granite → gneiss","c.m4":"sandstone → quartzite",
  "c.water":"water in the crack","c.ice":"ice: 9 % bigger","c.root":"roots split rock","c.acid":"slightly acidic rain","c.soil":"soil forms","c.exp":"water expands 9 % when it freezes",
  "c.delta":"sediment → delta downstream","c.cut":"{r} mm × {ka} thousand years = {m} m"
 },
 es:{
  "name":"Las rocas y el ciclo de las rocas: meteorización, erosión y sedimentación",
  "fsub":"ritmo = rapidez con que la roca se desgasta o se acumula sedimento (mm por año); tiempo en miles de años; bajo tierra la temperatura sube unos 25 °C y la presión unos 27 MPa por cada km de profundidad",
  "idea":"Las rocas se reciclan sin parar. El magma se enfría y forma roca ígnea; el viento, el agua y el hielo rompen las rocas en sedimentos y los transportan; las capas enterradas se compactan y forman roca sedimentaria; el calor y la presión profundos convierten las rocas en metamórficas, que pueden fundirse otra vez en magma. El Sol mueve los procesos de la superficie y el calor interno de la Tierra los profundos.",
  "p.d":"profundidad bajo la superficie","p.r":"ritmo por año","p.ka":"tiempo (miles de años)",
  "ex.cycle":"🔄 El ciclo de las rocas","ex.igneous":"🌋 Rocas ígneas a partir del magma","ex.sediment":"🏞️ Capas sedimentarias y fósiles","ex.metamorphic":"💎 Rocas metamórficas: calor y presión","ex.weathering":"🧊 Meteorización: hielo, raíces, lluvia","ex.canyon":"🏜️ La erosión excava un cañón",
  "v.T":"temperatura allí","v.P":"presión allí","v.air":"presión del aire","v.st":"qué le pasa a la roca","v.m":"desgastado o acumulado",
  "st.surf":"superficie: meteorización y erosión","st.sed":"el sedimento enterrado se vuelve roca sedimentaria","st.met":"calor y presión: roca metamórfica","st.melt":"la roca puede fundirse en magma",
  "r.mag":"magma","r.ign":"roca ígnea","r.sedi":"sedimentos","r.sedr":"roca sedimentaria","r.met":"roca metamórfica",
  "e.cool":"enfriamiento","e.weather":"meteorización y erosión","e.compact":"compactación y cementación","e.heat":"calor y presión","e.melt":"fusión","e.heat2":"calor y presión","e.uplift":"levantamiento y erosión",
  "t1":"A {d} km de profundidad la roca está a unos {T} °C y {P} MPa: {s}. En la superficie, desgastar (o acumular) {r} mm al año durante {ka} mil años da {m} m.",
  "t2.cycle":"Por qué es un ciclo: ninguna roca dura para siempre. Cualquier tipo de roca puede convertirse en otro por meteorización y erosión, enterramiento, calor y presión o fusión. Los mismos átomos se reutilizan durante millones de años.",
  "t3.cycle":"Pregunta: sigue un grano de arena desde una montaña de granito hasta una playa, una arenisca y otra vez una montaña. ¿Qué fuente de energía mueve cada paso?",
  "t4.cycle":"Las rocas están hechas de minerales (cuarzo, feldespato, mica, calcita). Los Traps del Decán en la India son enormes coladas de basalto; los Apalaches en EE. UU. son montañas plegadas antiguas.",
  "t2.igneous":"Por qué cambia el tamaño de los cristales: el magma que se enfría despacio en lo profundo forma cristales grandes (granito); la lava que se enfría rápido en la superficie da cristales diminutos (basalto) o vidrio (obsidiana).",
  "t3.igneous":"Pregunta: una roca tiene cristales que se ven a simple vista. ¿Se enfrió rápido o despacio? ¿Encima o debajo del suelo?",
  "t4.igneous":"El granito se usa en encimeras y escalones de templos; el basalto como grava para carreteras. La piedra pómez tiene tantas burbujas que flota en el agua.",
  "t2.sediment":"Cómo se forman las capas: los ríos dejan barro y arena en lagos y mares; las capas nuevas se depositan sobre las viejas. Con el tiempo el peso las compacta y los minerales las cementan en rocas como arenisca, lutita y caliza.",
  "t3.sediment":"Pregunta: en capas sin alterar, ¿cuál es la más antigua? (La de abajo: ley de superposición.) ¿Dónde buscarías los fósiles más antiguos?",
  "t4.sediment":"Los fósiles aparecen sobre todo en rocas sedimentarias. El carbón y el petróleo se formaron a partir de plantas y vida marina enterradas en cuencas sedimentarias.",
  "t2.metamorphic":"Por qué cambian las rocas sin fundirse: en lo profundo el calor y la presión reordenan los minerales. La caliza se vuelve mármol, la lutita pizarra y el granito gneis bandeado.",
  "t3.metamorphic":"Pregunta: el Taj Mahal es de mármol de Makrana (Rajastán). ¿Qué roca era ese mármol antes y cómo cambió?",
  "t4.metamorphic":"La pizarra se parte en láminas planas para tejados y pizarras de escribir; el mármol se usa en edificios y estatuas. La formación de montañas aprieta las rocas en cinturones metamórficos.",
  "t2.weathering":"Cómo se rompen las rocas: el agua en las grietas se congela y se expande un 9 %, abriendo las grietas (gelifracción); las raíces crecen en ellas; la lluvia ligeramente ácida disuelve minerales como la calcita. La roca meteorizada mezclada con humus se convierte en suelo.",
  "t3.weathering":"Pregunta: ¿por qué aparecen baches en las carreteras tras un invierno frío y húmedo? ¿Por qué las estatuas viejas de mármol pierden sus aristas?",
  "t4.weathering":"La meteorización rompe la roca donde está; la erosión se lleva los trozos (ríos, viento, glaciares, olas); la sedimentación los deja en otro sitio. El suelo se forma muy despacio: cerca de 1 cm en unos cientos de años.",
  "t2.canyon":"Por qué los cañones son profundos: el río arrastra arena y guijarros que muelen su lecho. Aunque sea una fracción de milímetro al año, en millones de años suman cientos de metros.",
  "t3.canyon":"Pregunta: el Gran Cañón tiene unos 1,8 km de profundidad. A 0,3 mm al año, ¿cuánto pudo tardar? ¿Adónde va toda esa roca?",
  "t4.canyon":"La sedimentación crea tierra nueva donde los ríos se frenan: el delta del Ganges–Brahmaputra (Sundarbans) y el del Misisipi están hechos de sedimentos erosionados. Unos procesos son lentos (cañones) y otros rápidos (deslizamientos, inundaciones).",
  "q1":"En la pizarra: una roca está a {d} km de profundidad y en la superficie un río excava {r} mm al año durante {ka} mil años. Halla la temperatura y la presión a esa profundidad, qué le pasa a la roca y cuánto excava el río.",
  "s1b":"A esta profundidad: {s}","a1":"unos {T} °C; {s}; {m} m excavados",
  "q2":"El fondo de un lago recibe {r} mm de barro cada año. ¿Qué grosor tiene la capa tras {n} años?",
  "q3":"Una grieta de una roca guarda {V} mL de agua. El agua se expande un 9 % al congelarse. ¿Qué volumen ocupa el hielo?",
  "s3a":"Volumen de hielo = volumen de agua × 1,09","a3":"{v} mL: {x} mL más, que empujan la grieta",
  "q4":"Un río excava {r} mm al año. ¿Cuántos años necesita para abrir un desfiladero de {D} m de profundidad?",
  "a4":"unos {y} años",
  "c.sun":"superficie: lo mueve el Sol","c.core":"profundo: lo mueve el calor interno","c.lava":"la lava se enfría rápido","c.chamber":"cámara magmática a {d} km","c.crystal":"tamaño de cristal ≈ {s} mm",
  "c.basalt":"enfriamiento rápido: grano fino (basalto)","c.granite":"enfriamiento lento: grano grueso (granito)","c.slow":"más lento = cristales más grandes",
  "c.young":"lo más joven arriba","c.old":"lo más antiguo abajo","c.river":"el río trae sedimento","c.fossil":"conchas que serán fósiles","c.thick":"{m} m en {ka} mil años",
  "c.m1":"caliza → mármol","c.m2":"lutita → pizarra","c.m3":"granito → gneis","c.m4":"arenisca → cuarcita",
  "c.water":"agua en la grieta","c.ice":"hielo: 9 % más","c.root":"las raíces parten la roca","c.acid":"lluvia algo ácida","c.soil":"se forma suelo","c.exp":"el agua se expande un 9 % al helarse",
  "c.delta":"sedimento → delta río abajo","c.cut":"{r} mm × {ka} mil años = {m} m"
 },
 hi:{
  "name":"चट्टानें और शैल चक्र: अपक्षय, अपरदन और निक्षेपण",
  "fsub":"दर = चट्टान कितनी तेज़ी से घिसती है या अवसाद जमता है (mm प्रति वर्ष); समय हज़ार वर्षों में; ज़मीन के नीचे हर km गहराई पर ताप लगभग 25 °C और दाब लगभग 27 M⁠Pa बढ़ता है",
  "idea":"चट्टानें लगातार पुनर्चक्रित होती रहती हैं। मैग्मा ठंडा होकर आग्नेय चट्टान बनता है; पवन, पानी और बर्फ़ चट्टानों को तोड़कर अवसाद बनाते और बहा ले जाते हैं; दबी हुई अवसाद परतें दबकर अवसादी चट्टान बनती हैं; गहराई की ऊष्मा और दाब चट्टानों को कायांतरित चट्टान बना देते हैं, जो पिघलकर फिर मैग्मा बन सकती है। सतह की प्रक्रियाएँ सूर्य से और गहरी प्रक्रियाएँ पृथ्वी की आंतरिक ऊष्मा से चलती हैं।",
  "p.d":"सतह से गहराई","p.r":"प्रति वर्ष दर","p.ka":"समय (हज़ार वर्ष)",
  "ex.cycle":"🔄 शैल चक्र","ex.igneous":"🌋 मैग्मा से आग्नेय चट्टानें","ex.sediment":"🏞️ अवसादी परतें और जीवाश्म","ex.metamorphic":"💎 कायांतरित चट्टानें: ऊष्मा और दाब","ex.weathering":"🧊 अपक्षय: पाला, जड़ें, वर्षा","ex.canyon":"🏜️ अपरदन से बनी घाटी",
  "v.T":"वहाँ ताप","v.P":"वहाँ दाब","v.air":"वायुदाब","v.st":"चट्टान के साथ क्या होता है","v.m":"घिसा या जमा हुआ",
  "st.surf":"सतह: अपक्षय और अपरदन","st.sed":"दबा अवसाद अवसादी चट्टान बनता है","st.met":"ऊष्मा और दाब: कायांतरित चट्टान","st.melt":"चट्टान पिघलकर मैग्मा बन सकती है",
  "r.mag":"मैग्मा","r.ign":"आग्नेय चट्टान","r.sedi":"अवसाद","r.sedr":"अवसादी चट्टान","r.met":"कायांतरित चट्टान",
  "e.cool":"ठंडा होना","e.weather":"अपक्षय और अपरदन","e.compact":"दबना और जुड़ना","e.heat":"ऊष्मा और दाब","e.melt":"पिघलना","e.heat2":"ऊष्मा और दाब","e.uplift":"उत्थान और अपरदन",
  "t1":"{d} km गहराई पर चट्टान लगभग {T} °C और {P} M⁠Pa पर है: {s}। सतह पर {ka} हज़ार वर्षों तक {r} mm प्रति वर्ष घिसना (या जमना) {m} m बनाता है।",
  "t2.cycle":"यह चक्र क्यों है: कोई चट्टान सदा नहीं रहती। अपक्षय और अपरदन, दबाव में दबना, ऊष्मा और दाब, या पिघलने से कोई भी चट्टान किसी और प्रकार में बदल सकती है। वही परमाणु करोड़ों वर्षों तक दोबारा काम आते हैं।",
  "t3.cycle":"पूछिए: ग्रेनाइट पर्वत से समुद्र तट, फिर बलुआ पत्थर, और फिर पर्वत तक रेत के एक कण की यात्रा बताइए। हर चरण कौन-सी ऊर्जा चलाती है?",
  "t4.cycle":"चट्टानें खनिजों (क्वार्ट्ज़, फ़ेल्डस्पार, अभ्रक, कैल्साइट) से बनी हैं। भारत के दक्कन ट्रैप विशाल बेसाल्ट लावा प्रवाह हैं; अमेरिका के ऐपलाचियन पुराने वलित पर्वत हैं।",
  "t2.igneous":"क्रिस्टल का आकार अलग क्यों: गहराई में धीरे ठंडा होने वाला मैग्मा बड़े क्रिस्टल (ग्रेनाइट) बनाता है; सतह पर तेज़ी से ठंडा लावा बहुत छोटे क्रिस्टल (बेसाल्ट) या काँच (ऑब्सिडियन) देता है।",
  "t3.igneous":"पूछिए: एक चट्टान में आँख से दिखने वाले बड़े क्रिस्टल हैं। वह जल्दी ठंडी हुई या धीरे? ज़मीन के ऊपर या नीचे?",
  "t4.igneous":"ग्रेनाइट रसोई के स्लैब और मंदिर की सीढ़ियों में लगता है; बेसाल्ट सड़क की गिट्टी में। झाँवा (प्यूमिस) में इतने गैस बुलबुले होते हैं कि वह पानी पर तैरता है।",
  "t2.sediment":"परतें कैसे बनती हैं: नदियाँ झीलों और समुद्रों में मिट्टी और रेत छोड़ती हैं; नई परतें पुरानी के ऊपर जमती हैं। समय के साथ भार उन्हें दबाता है और खनिज जोड़कर बलुआ पत्थर, शेल और चूना पत्थर जैसी चट्टानें बनाते हैं।",
  "t3.sediment":"पूछिए: बिना छेड़ी परतों में सबसे पुरानी परत कौन-सी है? (सबसे नीचे वाली: अध्यारोपण का नियम।) सबसे पुराने जीवाश्म कहाँ खोजेंगे?",
  "t4.sediment":"जीवाश्म अधिकतर अवसादी चट्टानों में मिलते हैं। कोयला और पेट्रोलियम अवसादी द्रोणियों में दबे पौधों और समुद्री जीवों से बने।",
  "t2.metamorphic":"चट्टानें बिना पिघले क्यों बदलती हैं: गहराई की ऊष्मा और दाब खनिजों को नए ढंग से जमाते हैं। चूना पत्थर संगमरमर, शेल स्लेट और ग्रेनाइट पट्टीदार नाइस बन जाता है।",
  "t3.metamorphic":"पूछिए: ताजमहल राजस्थान के मकराना के संगमरमर से बना है। वह संगमरमर पहले कौन-सी चट्टान था, और कैसे बदला?",
  "t4.metamorphic":"स्लेट चपटी परतों में टूटती है, छतों और लिखने की स्लेट के काम आती है; संगमरमर इमारतों और मूर्तियों में। पर्वत निर्माण चट्टानों को दबाकर कायांतरित पट्टियाँ बनाता है।",
  "t2.weathering":"चट्टानें कैसे टूटती हैं: दरारों का पानी जमकर लगभग 9 % फैलता है और दरारें चौड़ी करता है (पाला अपक्षय); जड़ें दरारों में बढ़ती हैं; हल्की अम्लीय वर्षा कैल्साइट जैसे खनिज घोलती है। ह्यूमस से मिली अपक्षयित चट्टान मिट्टी बनती है।",
  "t3.weathering":"पूछिए: ठंडी, गीली सर्दी के बाद सड़कों में गड्ढे क्यों बनते हैं? पुरानी संगमरमर की मूर्तियों के तीखे किनारे क्यों घिस जाते हैं?",
  "t4.weathering":"अपक्षय चट्टान को उसी जगह तोड़ता है; अपरदन टुकड़ों को बहा ले जाता है (नदी, पवन, हिमनद, लहरें); निक्षेपण उन्हें कहीं और जमा कर देता है। मिट्टी बहुत धीरे बनती है, कुछ सौ वर्षों में लगभग 1 cm।",
  "t2.canyon":"घाटियाँ गहरी क्यों: नदी रेत और कंकड़ बहाती है जो उसकी तली को घिसते हैं। वर्ष में मिलीमीटर का एक अंश भी करोड़ों वर्षों में सैकड़ों मीटर बन जाता है।",
  "t3.canyon":"पूछिए: ग्रैंड कैन्यन लगभग 1.8 km गहरा है। 0.3 mm प्रति वर्ष की दर से उसे काटने में कितना समय लगा होगा? वह सारी चट्टान कहाँ गई?",
  "t4.canyon":"जहाँ नदियाँ धीमी होती हैं, वहाँ निक्षेपण नई भूमि बनाता है: गंगा–ब्रह्मपुत्र डेल्टा (सुंदरबन) और मिसिसिपी डेल्टा अपरदित अवसाद से बने हैं। कुछ प्रक्रियाएँ धीमी हैं (घाटियाँ), कुछ तेज़ (भूस्खलन, बाढ़)।",
  "q1":"बोर्ड पर: चट्टान {d} km गहराई पर है, और सतह पर एक नदी {ka} हज़ार वर्षों तक {r} mm प्रति वर्ष काटती है। उस गहराई पर ताप और दाब, चट्टान के साथ क्या होता है, और नदी कितना गहरा काटती है, ज्ञात कीजिए।",
  "s1b":"इस गहराई पर: {s}","a1":"लगभग {T} °C; {s}; {m} m कटाव",
  "q2":"झील की तली में हर वर्ष {r} mm कीचड़ जमता है। {n} वर्ष बाद परत कितनी मोटी होगी?",
  "q3":"एक चट्टान की दरार में {V} mL पानी है। जमने पर पानी लगभग 9 % फैलता है। बर्फ़ कितना आयतन घेरेगी?",
  "s3a":"बर्फ़ का आयतन = पानी का आयतन × 1.09","a3":"{v} mL: {x} mL अधिक, जो दरार को चौड़ा धकेलता है",
  "q4":"एक नदी हर वर्ष {r} mm काटती है। {D} m गहरी घाटी काटने में कितने वर्ष लगेंगे?",
  "a4":"लगभग {y} वर्ष",
  "c.sun":"सतह: सूर्य से संचालित","c.core":"गहराई: पृथ्वी की आंतरिक ऊष्मा से","c.lava":"लावा जल्दी ठंडा होता है","c.chamber":"मैग्मा कक्ष {d} km नीचे","c.crystal":"क्रिस्टल आकार ≈ {s} mm",
  "c.basalt":"तेज़ ठंडा: बारीक (बेसाल्ट)","c.granite":"धीमा ठंडा: मोटे दाने (ग्रेनाइट)","c.slow":"धीमा ठंडा होना = बड़े क्रिस्टल",
  "c.young":"सबसे नई ऊपर","c.old":"सबसे पुरानी नीचे","c.river":"नदी अवसाद लाती है","c.fossil":"सीपियाँ जीवाश्म बनती हैं","c.thick":"{ka} हज़ार वर्ष में {m} m",
  "c.m1":"चूना पत्थर → संगमरमर","c.m2":"शेल → स्लेट","c.m3":"ग्रेनाइट → नाइस","c.m4":"बलुआ पत्थर → क्वार्ट्ज़ाइट",
  "c.water":"दरार में पानी","c.ice":"बर्फ़: 9 % बड़ी","c.root":"जड़ें चट्टान तोड़ती हैं","c.acid":"हल्की अम्लीय वर्षा","c.soil":"मिट्टी बनती है","c.exp":"जमने पर पानी 9 % फैलता है",
  "c.delta":"अवसाद → नीचे डेल्टा","c.cut":"{r} mm × {ka} हज़ार वर्ष = {m} m"
 },
 te:{
  "name":"శిలలు, శిలా చక్రం: శైథిల్యం, క్రమక్షయం, నిక్షేపణ",
  "fsub":"రేటు = శిల ఎంత వేగంగా అరిగిపోతుంది లేదా అవక్షేపం పేరుకుంటుంది (సంవత్సరానికి mm); కాలం వేల సంవత్సరాల్లో; భూమి లోపల ప్రతి km లోతుకు ఉష్ణోగ్రత సుమారు 25 °C, పీడనం సుమారు 27 M⁠Pa పెరుగుతుంది",
  "idea":"శిలలు నిరంతరం పునర్వినియోగమవుతాయి. శిలాద్రవం చల్లబడి అగ్ని శిల అవుతుంది; గాలి, నీరు, మంచు శిలలను ముక్కలుగా చేసి అవక్షేపంగా మోసుకెళ్తాయి; పూడుకుపోయిన అవక్షేప పొరలు ఒత్తిడితో అవక్షేప శిల అవుతాయి; లోతైన వేడి, పీడనం శిలలను రూపాంతర శిలలుగా మారుస్తాయి, అవి కరిగి మళ్లీ శిలాద్రవం కావచ్చు. ఉపరితల ప్రక్రియలను సూర్యుడు, లోతైనవాటిని భూమి అంతర్గత వేడి నడుపుతాయి.",
  "p.d":"ఉపరితలం నుండి లోతు","p.r":"సంవత్సరానికి రేటు","p.ka":"కాలం (వేల సంవత్సరాలు)",
  "ex.cycle":"🔄 శిలా చక్రం","ex.igneous":"🌋 శిలాద్రవం నుండి అగ్ని శిలలు","ex.sediment":"🏞️ అవక్షేప పొరలు, శిలాజాలు","ex.metamorphic":"💎 రూపాంతర శిలలు: వేడి, పీడనం","ex.weathering":"🧊 శైథిల్యం: మంచు, వేర్లు, వాన","ex.canyon":"🏜️ క్రమక్షయం లోయను తొలుస్తుంది",
  "v.T":"అక్కడ ఉష్ణోగ్రత","v.P":"అక్కడ పీడనం","v.air":"వాయు పీడనం","v.st":"శిలకు ఏమవుతుంది","v.m":"అరిగినది లేదా పేరుకున్నది",
  "st.surf":"ఉపరితలం: శైథిల్యం, క్రమక్షయం","st.sed":"పూడుకున్న అవక్షేపం అవక్షేప శిలగా మారుతుంది","st.met":"వేడి, పీడనం: రూపాంతర శిల","st.melt":"శిల కరిగి శిలాద్రవం కావచ్చు",
  "r.mag":"శిలాద్రవం","r.ign":"అగ్ని శిల","r.sedi":"అవక్షేపాలు","r.sedr":"అవక్షేప శిల","r.met":"రూపాంతర శిల",
  "e.cool":"చల్లబడటం","e.weather":"శైథిల్యం, క్రమక్షయం","e.compact":"నొక్కుకోవడం, అతుక్కోవడం","e.heat":"వేడి, పీడనం","e.melt":"కరగడం","e.heat2":"వేడి, పీడనం","e.uplift":"ఉద్ధరణ, క్రమక్షయం",
  "t1":"{d} km లోతులో శిల సుమారు {T} °C, {P} M⁠Pa వద్ద ఉంది: {s}. ఉపరితలంపై {ka} వేల సంవత్సరాలు ఏటా {r} mm అరగడం (లేదా పేరుకోవడం) {m} m అవుతుంది.",
  "t2.cycle":"ఇది చక్రం ఎందుకు: ఏ శిలా శాశ్వతం కాదు. శైథిల్యం, క్రమక్షయం, పూడుకుపోవడం, వేడి-పీడనం లేదా కరగడం ద్వారా ఏ శిల అయినా మరో రకంగా మారగలదు. అవే పరమాణువులు కోట్ల సంవత్సరాలు మళ్లీ మళ్లీ వాడబడతాయి.",
  "t3.cycle":"అడగండి: గ్రానైట్ కొండ నుండి సముద్ర తీరానికి, ఇసుకరాయిగా, మళ్లీ కొండగా ఒక ఇసుక రేణువు ప్రయాణాన్ని గీయండి. ప్రతి దశను ఏ శక్తి నడుపుతుంది?",
  "t4.cycle":"శిలలు ఖనిజాలతో (క్వార్ట్జ్, ఫెల్డ్‌స్పార్, అభ్రకం, కాల్సైట్) తయారవుతాయి. భారతదేశ దక్కన్ ట్రాప్స్ భారీ బసాల్ట్ లావా ప్రవాహాలు; అమెరికాలోని అప్పలాచియన్లు పాత ముడుత పర్వతాలు.",
  "t2.igneous":"స్ఫటిక పరిమాణం ఎందుకు మారుతుంది: లోతులో నెమ్మదిగా చల్లబడే శిలాద్రవం పెద్ద స్ఫటికాలు (గ్రానైట్) ఇస్తుంది; ఉపరితలంపై వేగంగా చల్లబడే లావా చిన్న స్ఫటికాలు (బసాల్ట్) లేదా గాజు (అబ్సిడియన్) ఇస్తుంది.",
  "t3.igneous":"అడగండి: ఒక శిలలో కంటికి కనిపించే పెద్ద స్ఫటికాలు ఉన్నాయి. అది త్వరగా చల్లబడిందా, నెమ్మదిగానా? నేల పైనా, కిందా?",
  "t4.igneous":"గ్రానైట్ వంటగది గట్లు, ఆలయ మెట్లకు; బసాల్ట్ రోడ్డు కంకరకు వాడతారు. ప్యూమిస్ రాయిలో ఎన్ని వాయు బుడగలంటే అది నీటిపై తేలుతుంది.",
  "t2.sediment":"పొరలు ఎలా ఏర్పడతాయి: నదులు సరస్సులు, సముద్రాల్లో బురద, ఇసుక వదులుతాయి; కొత్త పొరలు పాతవాటిపై పేరుకుంటాయి. కాలక్రమంలో బరువు వాటిని నొక్కి, ఖనిజాలు అతికించి ఇసుకరాయి, షేల్, సున్నపురాయి వంటి శిలలుగా చేస్తాయి.",
  "t3.sediment":"అడగండి: కదలని పొరల్లో ఏ పొర అతి పాతది? (అడుగుది: అధ్యారోపణ నియమం.) అతి పాత శిలాజాలను ఎక్కడ వెతుకుతారు?",
  "t4.sediment":"శిలాజాలు ఎక్కువగా అవక్షేప శిలల్లో దొరుకుతాయి. బొగ్గు, పెట్రోలియం అవక్షేప బేసిన్లలో పూడుకున్న మొక్కలు, సముద్ర జీవుల నుండి ఏర్పడ్డాయి.",
  "t2.metamorphic":"శిలలు కరగకుండా ఎందుకు మారతాయి: లోతులోని వేడి, పీడనం ఖనిజాలను కొత్తగా అమరుస్తాయి. సున్నపురాయి పాలరాయిగా, షేల్ స్లేట్‌గా, గ్రానైట్ పట్టీలున్న నైస్‌గా మారుతాయి.",
  "t3.metamorphic":"అడగండి: తాజ్ మహల్ రాజస్థాన్‌లోని మక్రానా పాలరాయితో కట్టారు. ఆ పాలరాయి ముందు ఏ శిల, ఎలా మారింది?",
  "t4.metamorphic":"స్లేట్ చదునైన పలకలుగా విడిపోతుంది, పైకప్పులకు, రాసే పలకలకు వాడతారు; పాలరాయి భవనాలు, విగ్రహాలకు. పర్వతాల నిర్మాణం శిలలను నొక్కి రూపాంతర మేఖలలను చేస్తుంది.",
  "t2.weathering":"శిలలు ఎలా విరుగుతాయి: పగుళ్లలోని నీరు గడ్డకట్టి సుమారు 9 % వ్యాకోచించి పగుళ్లను వెడల్పు చేస్తుంది (మంచు శైథిల్యం); వేర్లు పగుళ్లలో పెరుగుతాయి; స్వల్ప ఆమ్ల వర్షం కాల్సైట్ వంటి ఖనిజాలను కరిగిస్తుంది. హ్యూమస్‌తో కలిసిన శైథిల్య శిల మట్టి అవుతుంది.",
  "t3.weathering":"అడగండి: చల్లని, తడి చలికాలం తర్వాత రోడ్లపై గుంతలు ఎందుకు ఏర్పడతాయి? పాత పాలరాతి విగ్రహాల పదునైన అంచులు ఎందుకు అరిగిపోతాయి?",
  "t4.weathering":"శైథిల్యం శిలను అక్కడే విరుస్తుంది; క్రమక్షయం ముక్కలను మోసుకెళ్తుంది (నదులు, గాలి, హిమానీనదాలు, అలలు); నిక్షేపణ వాటిని మరో చోట పేరుస్తుంది. మట్టి చాలా నెమ్మదిగా ఏర్పడుతుంది, కొన్ని వందల ఏళ్లకు సుమారు 1 cm.",
  "t2.canyon":"లోయలు ఎందుకు లోతు: నది ఇసుక, గులకరాళ్లను మోసుకెళ్తూ తన అడుగును అరగదీస్తుంది. ఏటా మిల్లీమీటరులో భాగమైనా కోట్ల సంవత్సరాల్లో వందల మీటర్లు అవుతుంది.",
  "t3.canyon":"అడగండి: గ్రాండ్ కాన్యన్ సుమారు 1.8 km లోతు. ఏటా 0.3 mm చొప్పున దాన్ని తొలవడానికి ఎంత కాలం పట్టి ఉంటుంది? ఆ శిలంతా ఎక్కడికి పోయింది?",
  "t4.canyon":"నదులు నెమ్మదించిన చోట నిక్షేపణ కొత్త భూమిని నిర్మిస్తుంది: గంగా–బ్రహ్మపుత్ర డెల్టా (సుందర్బన్స్), మిసిసిపీ డెల్టా క్రమక్షయ అవక్షేపంతో తయారయ్యాయి. కొన్ని ప్రక్రియలు నెమ్మది (లోయలు), కొన్ని వేగం (కొండచరియలు, వరదలు).",
  "q1":"బోర్డుపై: శిల {d} km లోతులో ఉంది, ఉపరితలంపై ఒక నది {ka} వేల సంవత్సరాలు ఏటా {r} mm తొలుస్తుంది. ఆ లోతులో ఉష్ణోగ్రత, పీడనం, శిలకు ఏమవుతుంది, నది ఎంత లోతు తొలుస్తుంది కనుక్కోండి.",
  "s1b":"ఈ లోతులో: {s}","a1":"సుమారు {T} °C; {s}; {m} m తొలుపు",
  "q2":"సరస్సు అడుగున ఏటా {r} mm బురద పేరుకుంటుంది. {n} సంవత్సరాల తర్వాత పొర మందం ఎంత?",
  "q3":"ఒక శిల పగులులో {V} mL నీరు ఉంది. గడ్డకట్టినప్పుడు నీరు సుమారు 9 % వ్యాకోచిస్తుంది. మంచు ఎంత ఘనపరిమాణం ఆక్రమిస్తుంది?",
  "s3a":"మంచు ఘనపరిమాణం = నీటి ఘనపరిమాణం × 1.09","a3":"{v} mL: {x} mL ఎక్కువ, అది పగులును వెడల్పుగా నెడుతుంది",
  "q4":"ఒక నది ఏటా {r} mm తొలుస్తుంది. {D} m లోతైన కనుమను తొలవడానికి ఎన్ని సంవత్సరాలు?",
  "a4":"సుమారు {y} సంవత్సరాలు",
  "c.sun":"ఉపరితలం: సూర్యుడు నడుపుతాడు","c.core":"లోతు: భూమి అంతర్గత వేడి","c.lava":"లావా వేగంగా చల్లబడుతుంది","c.chamber":"శిలాద్రవ గది {d} km లోతు","c.crystal":"స్ఫటిక పరిమాణం ≈ {s} mm",
  "c.basalt":"వేగంగా చల్లబడటం: సన్నని (బసాల్ట్)","c.granite":"నెమ్మదిగా: ముతక (గ్రానైట్)","c.slow":"నెమ్మదిగా చల్లబడితే పెద్ద స్ఫటికాలు",
  "c.young":"కొత్తది పైన","c.old":"పాతది అడుగున","c.river":"నది అవక్షేపం తెస్తుంది","c.fossil":"గవ్వలు శిలాజాలవుతాయి","c.thick":"{ka} వేల సంవత్సరాల్లో {m} m",
  "c.m1":"సున్నపురాయి → పాలరాయి","c.m2":"షేల్ → స్లేట్","c.m3":"గ్రానైట్ → నైస్","c.m4":"ఇసుకరాయి → క్వార్ట్జైట్",
  "c.water":"పగులులో నీరు","c.ice":"మంచు: 9 % పెద్దది","c.root":"వేర్లు శిలను చీలుస్తాయి","c.acid":"స్వల్ప ఆమ్ల వర్షం","c.soil":"మట్టి ఏర్పడుతుంది","c.exp":"గడ్డకట్టితే నీరు 9 % వ్యాకోచిస్తుంది",
  "c.delta":"అవక్షేపం → దిగువన డెల్టా","c.cut":"{r} mm × {ka} వేల సంవత్సరాలు = {m} m"
 },
 ta:{
  "name":"பாறைகளும் பாறைச் சுழற்சியும்: வானிலைச் சிதைவு, அரிப்பு, படிதல்",
  "fsub":"வீதம் = பாறை எவ்வளவு வேகமாகத் தேய்கிறது அல்லது படிவு சேர்கிறது (ஆண்டுக்கு mm); காலம் ஆயிரம் ஆண்டுகளில்; நிலத்தடியில் ஒவ்வொரு km ஆழத்துக்கும் வெப்பநிலை சுமார் 25 °C, அழுத்தம் சுமார் 27 M⁠Pa உயர்கிறது",
  "idea":"பாறைகள் தொடர்ந்து மறுசுழற்சி ஆகின்றன. பாறைக்குழம்பு குளிர்ந்து தீப்பாறை ஆகிறது; காற்று, நீர், பனி பாறைகளை உடைத்துப் படிவாக்கிக் கொண்டு செல்கின்றன; புதைந்த படிவு அடுக்குகள் அழுத்தப்பட்டுப் படிவுப் பாறை ஆகின்றன; ஆழத்தின் வெப்பமும் அழுத்தமும் பாறைகளை உருமாறிய பாறைகளாக்குகின்றன; அவை உருகி மீண்டும் பாறைக்குழம்பாகலாம். மேற்பரப்புச் செயல்களைச் சூரியனும் ஆழமானவற்றைப் பூமியின் உள்வெப்பமும் இயக்குகின்றன.",
  "p.d":"மேற்பரப்பிலிருந்து ஆழம்","p.r":"ஆண்டுக்கு வீதம்","p.ka":"காலம் (ஆயிரம் ஆண்டுகள்)",
  "ex.cycle":"🔄 பாறைச் சுழற்சி","ex.igneous":"🌋 பாறைக்குழம்பிலிருந்து தீப்பாறைகள்","ex.sediment":"🏞️ படிவு அடுக்குகளும் புதைபடிவங்களும்","ex.metamorphic":"💎 உருமாறிய பாறைகள்: வெப்பம், அழுத்தம்","ex.weathering":"🧊 வானிலைச் சிதைவு: பனி, வேர், மழை","ex.canyon":"🏜️ அரிப்பு உருவாக்கும் பள்ளத்தாக்கு",
  "v.T":"அங்கே வெப்பநிலை","v.P":"அங்கே அழுத்தம்","v.air":"காற்றழுத்தம்","v.st":"பாறைக்கு என்ன ஆகிறது","v.m":"தேய்ந்தது அல்லது சேர்ந்தது",
  "st.surf":"மேற்பரப்பு: வானிலைச் சிதைவு, அரிப்பு","st.sed":"புதைந்த படிவு படிவுப் பாறை ஆகிறது","st.met":"வெப்பம், அழுத்தம்: உருமாறிய பாறை","st.melt":"பாறை உருகிப் பாறைக்குழம்பாகலாம்",
  "r.mag":"பாறைக்குழம்பு","r.ign":"தீப்பாறை","r.sedi":"படிவுகள்","r.sedr":"படிவுப் பாறை","r.met":"உருமாறிய பாறை",
  "e.cool":"குளிர்தல்","e.weather":"சிதைவு, அரிப்பு","e.compact":"அழுத்தமும் ஒட்டுதலும்","e.heat":"வெப்பம், அழுத்தம்","e.melt":"உருகுதல்","e.heat2":"வெப்பம், அழுத்தம்","e.uplift":"மேலெழுதல், அரிப்பு",
  "t1":"{d} km ஆழத்தில் பாறை சுமார் {T} °C, {P} M⁠Pa இல் உள்ளது: {s}. மேற்பரப்பில் {ka} ஆயிரம் ஆண்டுகள் ஆண்டுக்கு {r} mm தேய்வது (அல்லது சேர்வது) {m} m ஆகிறது.",
  "t2.cycle":"இது ஏன் சுழற்சி: எந்தப் பாறையும் நிரந்தரமல்ல. சிதைவு, அரிப்பு, புதைதல், வெப்பம்-அழுத்தம் அல்லது உருகுதல் மூலம் எந்தப் பாறையும் வேறு வகையாக மாறலாம். அதே அணுக்கள் பல கோடி ஆண்டுகள் மீண்டும் மீண்டும் பயன்படுகின்றன.",
  "t3.cycle":"கேளுங்கள்: கருங்கல் மலையிலிருந்து கடற்கரைக்கு, மணற்பாறையாக, மீண்டும் மலையாக ஒரு மணல் துகளின் பயணத்தைக் கூறுங்கள். ஒவ்வொரு படியையும் எந்த ஆற்றல் இயக்குகிறது?",
  "t4.cycle":"பாறைகள் கனிமங்களால் (குவார்ட்ஸ், ஃபெல்ட்ஸ்பார், மைக்கா, கால்சைட்) ஆனவை. இந்தியாவின் தக்காணப் பீடபூமிப் படிகள் பெரும் பசால்ட் எரிமலைக்குழம்பு ஓட்டங்கள்; அமெரிக்காவின் அப்பலாச்சியன் பழைய மடிப்பு மலைகள்.",
  "t2.igneous":"படிக அளவு ஏன் மாறுகிறது: ஆழத்தில் மெதுவாகக் குளிரும் பாறைக்குழம்பு பெரிய படிகங்களைத் (கருங்கல்) தருகிறது; மேற்பரப்பில் வேகமாகக் குளிரும் எரிமலைக்குழம்பு மிகச் சிறிய படிகங்களை (பசால்ட்) அல்லது கண்ணாடியை (அப்சிடியன்) தருகிறது.",
  "t3.igneous":"கேளுங்கள்: ஒரு பாறையில் கண்ணுக்குத் தெரியும் பெரிய படிகங்கள் உள்ளன. அது வேகமாகக் குளிர்ந்ததா, மெதுவாகவா? தரைக்கு மேலா, கீழா?",
  "t4.igneous":"கருங்கல் சமையலறைத் தளங்கள், கோயில் படிகளுக்கு; பசால்ட் சாலை ஜல்லிக்குப் பயன்படுகிறது. நுரைக்கல்லில் வாயுக் குமிழ்கள் நிறைந்து அது நீரில் மிதக்கிறது.",
  "t2.sediment":"அடுக்குகள் எப்படி உருவாகின்றன: ஆறுகள் ஏரிகளிலும் கடல்களிலும் சேறும் மணலும் விடுகின்றன; புதிய அடுக்குகள் பழையவற்றின் மேல் படிகின்றன. காலப்போக்கில் எடை அவற்றை அழுத்தி, கனிமங்கள் ஒட்டி மணற்பாறை, களிப்பாறை, சுண்ணாம்புக்கல் போன்ற பாறைகளாக்குகின்றன.",
  "t3.sediment":"கேளுங்கள்: குலையாத அடுக்குகளில் எது மிகப் பழையது? (அடியிலுள்ளது: மேலடுக்கு விதி.) மிகப் பழைய புதைபடிவங்களை எங்கே தேடுவீர்கள்?",
  "t4.sediment":"புதைபடிவங்கள் பெரும்பாலும் படிவுப் பாறைகளில் கிடைக்கின்றன. நிலக்கரியும் பெட்ரோலியமும் படிவுப் படுகைகளில் புதைந்த தாவரங்கள், கடல் உயிர்களிலிருந்து உருவானவை.",
  "t2.metamorphic":"பாறைகள் உருகாமல் ஏன் மாறுகின்றன: ஆழத்தின் வெப்பமும் அழுத்தமும் கனிமங்களை மறு அமைக்கின்றன. சுண்ணாம்புக்கல் பளிங்காகவும், களிப்பாறை பலகைக்கல்லாகவும், கருங்கல் பட்டைகள் கொண்ட நைஸ் பாறையாகவும் மாறுகின்றன.",
  "t3.metamorphic":"கேளுங்கள்: தாஜ்மஹால் ராஜஸ்தானின் மக்ரானா பளிங்கால் கட்டப்பட்டது. அந்தப் பளிங்கு முன்பு எந்தப் பாறை, எப்படி மாறியது?",
  "t4.metamorphic":"பலகைக்கல் தட்டையான தகடுகளாகப் பிரிகிறது, கூரைகளுக்கும் எழுதும் பலகைகளுக்கும் பயன்படுகிறது; பளிங்கு கட்டடங்கள், சிலைகளுக்கு. மலையாக்கம் பாறைகளை அழுத்தி உருமாற்றப் பட்டைகளை உருவாக்குகிறது.",
  "t2.weathering":"பாறைகள் எப்படி உடைகின்றன: விரிசல்களில் உள்ள நீர் உறைந்து சுமார் 9 % விரிந்து விரிசல்களை அகலமாக்குகிறது (உறைபனிச் சிதைவு); வேர்கள் விரிசல்களில் வளர்கின்றன; சற்று அமிலமான மழை கால்சைட் போன்ற கனிமங்களைக் கரைக்கிறது. மட்கோடு கலந்த சிதைந்த பாறை மண் ஆகிறது.",
  "t3.weathering":"கேளுங்கள்: குளிரான, ஈரமான குளிர்காலத்துக்குப் பின் சாலைகளில் ஏன் குழிகள் தோன்றுகின்றன? பழைய பளிங்குச் சிலைகளின் கூர்மையான விளிம்புகள் ஏன் தேய்கின்றன?",
  "t4.weathering":"சிதைவு பாறையை அதே இடத்தில் உடைக்கிறது; அரிப்பு துண்டுகளைக் கொண்டு செல்கிறது (ஆறு, காற்று, பனியாறு, அலை); படிதல் அவற்றை வேறிடத்தில் சேர்க்கிறது. மண் மிக மெதுவாக உருவாகிறது, சில நூறு ஆண்டுகளில் சுமார் 1 cm.",
  "t2.canyon":"பள்ளத்தாக்குகள் ஏன் ஆழம்: ஆறு மணலையும் கூழாங்கற்களையும் கொண்டு சென்று தன் படுகையைத் தேய்க்கிறது. ஆண்டுக்கு மில்லிமீட்டரின் ஒரு பகுதி கூடப் பல கோடி ஆண்டுகளில் நூற்றுக்கணக்கான மீட்டர் ஆகிறது.",
  "t3.canyon":"கேளுங்கள்: கிராண்ட் கேன்யன் சுமார் 1.8 km ஆழம். ஆண்டுக்கு 0.3 mm வீதத்தில் அதை வெட்ட எவ்வளவு காலம் ஆகியிருக்கும்? அந்தப் பாறை எல்லாம் எங்கே போனது?",
  "t4.canyon":"ஆறுகள் மெதுவாகும் இடங்களில் படிதல் புதிய நிலத்தை உருவாக்குகிறது: கங்கை–பிரம்மபுத்திரா கழிமுகம் (சுந்தரவனம்), மிசிசிப்பி கழிமுகம் அரிக்கப்பட்ட படிவால் ஆனவை. சில செயல்கள் மெதுவானவை (பள்ளத்தாக்குகள்), சில வேகமானவை (நிலச்சரிவு, வெள்ளம்).",
  "q1":"பலகையில்: பாறை {d} km ஆழத்தில் உள்ளது; மேற்பரப்பில் ஓர் ஆறு {ka} ஆயிரம் ஆண்டுகள் ஆண்டுக்கு {r} mm வெட்டுகிறது. அந்த ஆழத்தில் வெப்பநிலை, அழுத்தம், பாறைக்கு என்ன ஆகிறது, ஆறு எவ்வளவு ஆழம் வெட்டுகிறது என்பதைக் காண்க.",
  "s1b":"இந்த ஆழத்தில்: {s}","a1":"சுமார் {T} °C; {s}; {m} m வெட்டு",
  "q2":"ஏரிப் படுகையில் ஆண்டுதோறும் {r} mm சேறு படிகிறது. {n} ஆண்டுகளுக்குப் பின் அடுக்கு எவ்வளவு தடிமன்?",
  "q3":"ஒரு பாறை விரிசலில் {V} mL நீர் உள்ளது. உறையும்போது நீர் சுமார் 9 % விரிகிறது. பனி எவ்வளவு கனஅளவை எடுக்கும்?",
  "s3a":"பனியின் கனஅளவு = நீரின் கனஅளவு × 1.09","a3":"{v} mL: {x} mL கூடுதல், அது விரிசலை அகலமாகத் தள்ளுகிறது",
  "q4":"ஓர் ஆறு ஆண்டுக்கு {r} mm வெட்டுகிறது. {D} m ஆழமான கணவாயை வெட்ட எத்தனை ஆண்டுகள் தேவை?",
  "a4":"சுமார் {y} ஆண்டுகள்",
  "c.sun":"மேற்பரப்பு: சூரியன் இயக்குகிறது","c.core":"ஆழம்: பூமியின் உள்வெப்பம்","c.lava":"எரிமலைக்குழம்பு வேகமாகக் குளிர்கிறது","c.chamber":"பாறைக்குழம்பு அறை {d} km கீழே","c.crystal":"படிக அளவு ≈ {s} mm",
  "c.basalt":"வேகமான குளிர்வு: நுண்ணிய (பசால்ட்)","c.granite":"மெதுவான குளிர்வு: பருமன் (கருங்கல்)","c.slow":"மெதுவாகக் குளிர்ந்தால் பெரிய படிகங்கள்",
  "c.young":"புதியது மேலே","c.old":"பழையது அடியில்","c.river":"ஆறு படிவைக் கொண்டுவருகிறது","c.fossil":"சிப்பிகள் புதைபடிவமாகும்","c.thick":"{ka} ஆயிரம் ஆண்டுகளில் {m} m",
  "c.m1":"சுண்ணாம்புக்கல் → பளிங்கு","c.m2":"களிப்பாறை → பலகைக்கல்","c.m3":"கருங்கல் → நைஸ்","c.m4":"மணற்பாறை → குவார்ட்சைட்",
  "c.water":"விரிசலில் நீர்","c.ice":"பனி: 9 % பெரியது","c.root":"வேர்கள் பாறையைப் பிளக்கின்றன","c.acid":"சற்று அமில மழை","c.soil":"மண் உருவாகிறது","c.exp":"உறையும்போது நீர் 9 % விரிகிறது",
  "c.delta":"படிவு → கீழே கழிமுகம்","c.cut":"{r} mm × {ka} ஆயிரம் ஆண்டுகள் = {m} m"
 },
 kn:{
  "name":"ಶಿಲೆಗಳು ಮತ್ತು ಶಿಲಾ ಚಕ್ರ: ಶಿಥಿಲೀಕರಣ, ಸವೆತ, ನಿಕ್ಷೇಪ",
  "fsub":"ದರ = ಶಿಲೆ ಎಷ್ಟು ವೇಗವಾಗಿ ಸವೆಯುತ್ತದೆ ಅಥವಾ ಅವಸಾದ ಶೇಖರವಾಗುತ್ತದೆ (ವರ್ಷಕ್ಕೆ mm); ಕಾಲ ಸಾವಿರ ವರ್ಷಗಳಲ್ಲಿ; ನೆಲದೊಳಗೆ ಪ್ರತಿ km ಆಳಕ್ಕೆ ತಾಪ ಸುಮಾರು 25 °C, ಒತ್ತಡ ಸುಮಾರು 27 M⁠Pa ಏರುತ್ತದೆ",
  "idea":"ಶಿಲೆಗಳು ನಿರಂತರವಾಗಿ ಮರುಬಳಕೆಯಾಗುತ್ತವೆ. ಶಿಲಾಪಾಕ ತಣ್ಣಗಾಗಿ ಅಗ್ನಿಶಿಲೆಯಾಗುತ್ತದೆ; ಗಾಳಿ, ನೀರು, ಮಂಜುಗಡ್ಡೆ ಶಿಲೆಗಳನ್ನು ಒಡೆದು ಅವಸಾದವಾಗಿ ಒಯ್ಯುತ್ತವೆ; ಹೂತುಹೋದ ಅವಸಾದ ಪದರಗಳು ಒತ್ತಲ್ಪಟ್ಟು ಜಲಜ ಶಿಲೆಯಾಗುತ್ತವೆ; ಆಳದ ಶಾಖ ಮತ್ತು ಒತ್ತಡ ಶಿಲೆಗಳನ್ನು ರೂಪಾಂತರ ಶಿಲೆಗಳಾಗಿಸುತ್ತವೆ, ಅವು ಕರಗಿ ಮತ್ತೆ ಶಿಲಾಪಾಕವಾಗಬಹುದು. ಮೇಲ್ಮೈ ಪ್ರಕ್ರಿಯೆಗಳನ್ನು ಸೂರ್ಯ, ಆಳದವನ್ನು ಭೂಮಿಯ ಒಳಶಾಖ ನಡೆಸುತ್ತವೆ.",
  "p.d":"ಮೇಲ್ಮೈಯಿಂದ ಆಳ","p.r":"ವರ್ಷಕ್ಕೆ ದರ","p.ka":"ಕಾಲ (ಸಾವಿರ ವರ್ಷಗಳು)",
  "ex.cycle":"🔄 ಶಿಲಾ ಚಕ್ರ","ex.igneous":"🌋 ಶಿಲಾಪಾಕದಿಂದ ಅಗ್ನಿಶಿಲೆಗಳು","ex.sediment":"🏞️ ಜಲಜ ಪದರಗಳು ಮತ್ತು ಪಳೆಯುಳಿಕೆಗಳು","ex.metamorphic":"💎 ರೂಪಾಂತರ ಶಿಲೆಗಳು: ಶಾಖ, ಒತ್ತಡ","ex.weathering":"🧊 ಶಿಥಿಲೀಕರಣ: ಹಿಮ, ಬೇರು, ಮಳೆ","ex.canyon":"🏜️ ಸವೆತದಿಂದ ಕಣಿವೆ",
  "v.T":"ಅಲ್ಲಿನ ತಾಪ","v.P":"ಅಲ್ಲಿನ ಒತ್ತಡ","v.air":"ವಾಯುಭಾರ","v.st":"ಶಿಲೆಗೆ ಏನಾಗುತ್ತದೆ","v.m":"ಸವೆದದ್ದು ಅಥವಾ ಶೇಖರವಾದದ್ದು",
  "st.surf":"ಮೇಲ್ಮೈ: ಶಿಥಿಲೀಕರಣ, ಸವೆತ","st.sed":"ಹೂತ ಅವಸಾದ ಜಲಜ ಶಿಲೆಯಾಗುತ್ತದೆ","st.met":"ಶಾಖ, ಒತ್ತಡ: ರೂಪಾಂತರ ಶಿಲೆ","st.melt":"ಶಿಲೆ ಕರಗಿ ಶಿಲಾಪಾಕವಾಗಬಹುದು",
  "r.mag":"ಶಿಲಾಪಾಕ","r.ign":"ಅಗ್ನಿಶಿಲೆ","r.sedi":"ಅವಸಾದಗಳು","r.sedr":"ಜಲಜ ಶಿಲೆ","r.met":"ರೂಪಾಂತರ ಶಿಲೆ",
  "e.cool":"ತಣ್ಣಗಾಗುವಿಕೆ","e.weather":"ಶಿಥಿಲೀಕರಣ, ಸವೆತ","e.compact":"ಒತ್ತುವಿಕೆ, ಅಂಟುವಿಕೆ","e.heat":"ಶಾಖ, ಒತ್ತಡ","e.melt":"ಕರಗುವಿಕೆ","e.heat2":"ಶಾಖ, ಒತ್ತಡ","e.uplift":"ಮೇಲೇರುವಿಕೆ, ಸವೆತ",
  "t1":"{d} km ಆಳದಲ್ಲಿ ಶಿಲೆ ಸುಮಾರು {T} °C, {P} M⁠Pa ನಲ್ಲಿದೆ: {s}. ಮೇಲ್ಮೈಯಲ್ಲಿ {ka} ಸಾವಿರ ವರ್ಷ ವರ್ಷಕ್ಕೆ {r} mm ಸವೆತ (ಅಥವಾ ಶೇಖರಣೆ) {m} m ಆಗುತ್ತದೆ.",
  "t2.cycle":"ಇದು ಚಕ್ರ ಏಕೆ: ಯಾವ ಶಿಲೆಯೂ ಶಾಶ್ವತವಲ್ಲ. ಶಿಥಿಲೀಕರಣ, ಸವೆತ, ಹೂತುಹೋಗುವಿಕೆ, ಶಾಖ-ಒತ್ತಡ ಅಥವಾ ಕರಗುವಿಕೆಯಿಂದ ಯಾವ ಶಿಲೆಯೂ ಇನ್ನೊಂದು ಬಗೆಯಾಗಬಹುದು. ಅದೇ ಪರಮಾಣುಗಳು ಕೋಟ್ಯಂತರ ವರ್ಷ ಮರುಬಳಕೆಯಾಗುತ್ತವೆ.",
  "t3.cycle":"ಕೇಳಿ: ಗ್ರಾನೈಟ್ ಬೆಟ್ಟದಿಂದ ಕಡಲತೀರಕ್ಕೆ, ಮರಳುಗಲ್ಲಾಗಿ, ಮತ್ತೆ ಬೆಟ್ಟವಾಗಿ ಒಂದು ಮರಳಿನ ಕಣದ ಪಯಣವನ್ನು ವಿವರಿಸಿ. ಪ್ರತಿ ಹಂತವನ್ನು ಯಾವ ಶಕ್ತಿ ನಡೆಸುತ್ತದೆ?",
  "t4.cycle":"ಶಿಲೆಗಳು ಖನಿಜಗಳಿಂದ (ಸ್ಫಟಿಕ ಶಿಲೆ, ಫೆಲ್ಡ್‌ಸ್ಪಾರ್, ಅಭ್ರಕ, ಕ್ಯಾಲ್ಸೈಟ್) ಆಗಿವೆ. ಭಾರತದ ದಖ್ಖನ್ ಟ್ರ್ಯಾಪ್ ಭಾರಿ ಬಸಾಲ್ಟ್ ಲಾವಾ ಹರಿವುಗಳು; ಅಮೆರಿಕದ ಅಪಲಾಚಿಯನ್ ಹಳೆಯ ಮಡಿಕೆ ಪರ್ವತಗಳು.",
  "t2.igneous":"ಹರಳಿನ ಗಾತ್ರ ಏಕೆ ಬೇರೆ: ಆಳದಲ್ಲಿ ನಿಧಾನವಾಗಿ ತಣ್ಣಗಾಗುವ ಶಿಲಾಪಾಕ ದೊಡ್ಡ ಹರಳುಗಳನ್ನು (ಗ್ರಾನೈಟ್) ನೀಡುತ್ತದೆ; ಮೇಲ್ಮೈಯಲ್ಲಿ ವೇಗವಾಗಿ ತಣ್ಣಗಾಗುವ ಲಾವಾ ಚಿಕ್ಕ ಹರಳು (ಬಸಾಲ್ಟ್) ಅಥವಾ ಗಾಜು (ಅಬ್ಸಿಡಿಯನ್) ನೀಡುತ್ತದೆ.",
  "t3.igneous":"ಕೇಳಿ: ಒಂದು ಶಿಲೆಯಲ್ಲಿ ಕಣ್ಣಿಗೆ ಕಾಣುವ ದೊಡ್ಡ ಹರಳುಗಳಿವೆ. ಅದು ಬೇಗ ತಣ್ಣಗಾಯಿತೇ, ನಿಧಾನವಾಗಿಯೇ? ನೆಲದ ಮೇಲೆಯೇ, ಕೆಳಗೆಯೇ?",
  "t4.igneous":"ಗ್ರಾನೈಟ್ ಅಡುಗೆಮನೆ ಕಟ್ಟೆ, ದೇವಾಲಯದ ಮೆಟ್ಟಿಲುಗಳಿಗೆ; ಬಸಾಲ್ಟ್ ರಸ್ತೆ ಜಲ್ಲಿಗೆ ಬಳಕೆ. ಪ್ಯೂಮಿಸ್ ಕಲ್ಲಿನಲ್ಲಿ ಎಷ್ಟು ಅನಿಲ ಗುಳ್ಳೆಗಳಿವೆಯೆಂದರೆ ಅದು ನೀರಿನಲ್ಲಿ ತೇಲುತ್ತದೆ.",
  "t2.sediment":"ಪದರಗಳು ಹೇಗೆ ಆಗುತ್ತವೆ: ನದಿಗಳು ಕೆರೆ, ಸಮುದ್ರಗಳಲ್ಲಿ ಕೆಸರು, ಮರಳು ಬಿಡುತ್ತವೆ; ಹೊಸ ಪದರಗಳು ಹಳೆಯವುಗಳ ಮೇಲೆ ಕೂರುತ್ತವೆ. ಕಾಲಕ್ರಮೇಣ ಭಾರ ಅವನ್ನು ಒತ್ತಿ, ಖನಿಜಗಳು ಅಂಟಿಸಿ ಮರಳುಗಲ್ಲು, ಜೇಡಿಗಲ್ಲು, ಸುಣ್ಣದಕಲ್ಲು ಮುಂತಾದ ಶಿಲೆಗಳಾಗಿಸುತ್ತವೆ.",
  "t3.sediment":"ಕೇಳಿ: ಕದಡದ ಪದರಗಳಲ್ಲಿ ಯಾವುದು ಅತಿ ಹಳೆಯದು? (ಕೆಳಗಿನದು: ಮೇಲ್ಪದರದ ನಿಯಮ.) ಅತಿ ಹಳೆಯ ಪಳೆಯುಳಿಕೆಗಳನ್ನು ಎಲ್ಲಿ ಹುಡುಕುತ್ತೀರಿ?",
  "t4.sediment":"ಪಳೆಯುಳಿಕೆಗಳು ಹೆಚ್ಚಾಗಿ ಜಲಜ ಶಿಲೆಗಳಲ್ಲಿ ಸಿಗುತ್ತವೆ. ಕಲ್ಲಿದ್ದಲು ಮತ್ತು ಪೆಟ್ರೋಲಿಯಂ ಅವಸಾದ ಜಲಾನಯನಗಳಲ್ಲಿ ಹೂತ ಸಸ್ಯ ಮತ್ತು ಸಮುದ್ರ ಜೀವಿಗಳಿಂದ ಆದವು.",
  "t2.metamorphic":"ಶಿಲೆಗಳು ಕರಗದೆ ಏಕೆ ಬದಲಾಗುತ್ತವೆ: ಆಳದ ಶಾಖ ಮತ್ತು ಒತ್ತಡ ಖನಿಜಗಳನ್ನು ಮರುಜೋಡಿಸುತ್ತವೆ. ಸುಣ್ಣದಕಲ್ಲು ಅಮೃತಶಿಲೆ, ಜೇಡಿಗಲ್ಲು ಸ್ಲೇಟ್, ಗ್ರಾನೈಟ್ ಪಟ್ಟೆಗಳ ನೈಸ್ ಆಗುತ್ತವೆ.",
  "t3.metamorphic":"ಕೇಳಿ: ತಾಜ್ ಮಹಲ್ ರಾಜಸ್ಥಾನದ ಮಕ್ರಾನಾ ಅಮೃತಶಿಲೆಯಿಂದ ಕಟ್ಟಲ್ಪಟ್ಟಿದೆ. ಆ ಅಮೃತಶಿಲೆ ಮೊದಲು ಯಾವ ಶಿಲೆ, ಹೇಗೆ ಬದಲಾಯಿತು?",
  "t4.metamorphic":"ಸ್ಲೇಟ್ ಚಪ್ಪಟೆ ಹಾಳೆಗಳಾಗಿ ಸೀಳುತ್ತದೆ, ಛಾವಣಿ ಮತ್ತು ಬರೆಯುವ ಸ್ಲೇಟ್‌ಗಳಿಗೆ ಬಳಕೆ; ಅಮೃತಶಿಲೆ ಕಟ್ಟಡ, ವಿಗ್ರಹಗಳಿಗೆ. ಪರ್ವತ ನಿರ್ಮಾಣ ಶಿಲೆಗಳನ್ನು ಒತ್ತಿ ರೂಪಾಂತರ ಪಟ್ಟಿಗಳನ್ನು ಮಾಡುತ್ತದೆ.",
  "t2.weathering":"ಶಿಲೆಗಳು ಹೇಗೆ ಒಡೆಯುತ್ತವೆ: ಬಿರುಕುಗಳ ನೀರು ಹೆಪ್ಪುಗಟ್ಟಿ ಸುಮಾರು 9 % ಹಿಗ್ಗಿ ಬಿರುಕುಗಳನ್ನು ಅಗಲಿಸುತ್ತದೆ (ಹಿಮ ಶಿಥಿಲೀಕರಣ); ಬೇರುಗಳು ಬಿರುಕುಗಳಲ್ಲಿ ಬೆಳೆಯುತ್ತವೆ; ಸ್ವಲ್ಪ ಆಮ್ಲೀಯ ಮಳೆ ಕ್ಯಾಲ್ಸೈಟ್‌ನಂತಹ ಖನಿಜ ಕರಗಿಸುತ್ತದೆ. ಹ್ಯೂಮಸ್ ಸೇರಿದ ಶಿಥಿಲ ಶಿಲೆ ಮಣ್ಣಾಗುತ್ತದೆ.",
  "t3.weathering":"ಕೇಳಿ: ತಣ್ಣನೆಯ, ಒದ್ದೆ ಚಳಿಗಾಲದ ನಂತರ ರಸ್ತೆಗಳಲ್ಲಿ ಗುಂಡಿಗಳು ಏಕೆ ಬರುತ್ತವೆ? ಹಳೆಯ ಅಮೃತಶಿಲೆಯ ವಿಗ್ರಹಗಳ ಚೂಪಾದ ಅಂಚುಗಳು ಏಕೆ ಸವೆಯುತ್ತವೆ?",
  "t4.weathering":"ಶಿಥಿಲೀಕರಣ ಶಿಲೆಯನ್ನು ಅದೇ ಸ್ಥಳದಲ್ಲಿ ಒಡೆಯುತ್ತದೆ; ಸವೆತ ತುಂಡುಗಳನ್ನು ಒಯ್ಯುತ್ತದೆ (ನದಿ, ಗಾಳಿ, ಹಿಮನದಿ, ಅಲೆ); ನಿಕ್ಷೇಪ ಅವನ್ನು ಬೇರೆಡೆ ಇಳಿಸುತ್ತದೆ. ಮಣ್ಣು ತುಂಬಾ ನಿಧಾನವಾಗಿ ಆಗುತ್ತದೆ, ಕೆಲವು ನೂರು ವರ್ಷಕ್ಕೆ ಸುಮಾರು 1 cm.",
  "t2.canyon":"ಕಣಿವೆಗಳು ಏಕೆ ಆಳ: ನದಿ ಮರಳು, ಬೆಣಚುಕಲ್ಲುಗಳನ್ನು ಒಯ್ಯುತ್ತ ತನ್ನ ತಳವನ್ನು ಉಜ್ಜುತ್ತದೆ. ವರ್ಷಕ್ಕೆ ಮಿಲಿಮೀಟರ್‌ನ ಒಂದು ಭಾಗವೂ ಕೋಟ್ಯಂತರ ವರ್ಷಗಳಲ್ಲಿ ನೂರಾರು ಮೀಟರ್ ಆಗುತ್ತದೆ.",
  "t3.canyon":"ಕೇಳಿ: ಗ್ರ್ಯಾಂಡ್ ಕ್ಯಾನ್ಯನ್ ಸುಮಾರು 1.8 km ಆಳ. ವರ್ಷಕ್ಕೆ 0.3 mm ದರದಲ್ಲಿ ಅದನ್ನು ಕೊರೆಯಲು ಎಷ್ಟು ಕಾಲ ಬೇಕಾಗಿರಬಹುದು? ಆ ಶಿಲೆಯೆಲ್ಲ ಎಲ್ಲಿಗೆ ಹೋಯಿತು?",
  "t4.canyon":"ನದಿಗಳು ನಿಧಾನವಾಗುವಲ್ಲಿ ನಿಕ್ಷೇಪ ಹೊಸ ನೆಲ ನಿರ್ಮಿಸುತ್ತದೆ: ಗಂಗಾ–ಬ್ರಹ್ಮಪುತ್ರ ಮುಖಜಭೂಮಿ (ಸುಂದರಬನ) ಮತ್ತು ಮಿಸಿಸಿಪ್ಪಿ ಮುಖಜಭೂಮಿ ಸವೆದ ಅವಸಾದದಿಂದ ಆಗಿವೆ. ಕೆಲವು ಪ್ರಕ್ರಿಯೆಗಳು ನಿಧಾನ (ಕಣಿವೆ), ಕೆಲವು ವೇಗ (ಭೂಕುಸಿತ, ಪ್ರವಾಹ).",
  "q1":"ಫಲಕದಲ್ಲಿ: ಶಿಲೆ {d} km ಆಳದಲ್ಲಿದೆ, ಮೇಲ್ಮೈಯಲ್ಲಿ ಒಂದು ನದಿ {ka} ಸಾವಿರ ವರ್ಷ ವರ್ಷಕ್ಕೆ {r} mm ಕೊರೆಯುತ್ತದೆ. ಆ ಆಳದ ತಾಪ, ಒತ್ತಡ, ಶಿಲೆಗೆ ಏನಾಗುತ್ತದೆ, ನದಿ ಎಷ್ಟು ಆಳ ಕೊರೆಯುತ್ತದೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1b":"ಈ ಆಳದಲ್ಲಿ: {s}","a1":"ಸುಮಾರು {T} °C; {s}; {m} m ಕೊರೆತ",
  "q2":"ಕೆರೆಯ ತಳದಲ್ಲಿ ಪ್ರತಿ ವರ್ಷ {r} mm ಕೆಸರು ಕೂರುತ್ತದೆ. {n} ವರ್ಷಗಳ ನಂತರ ಪದರ ಎಷ್ಟು ದಪ್ಪ?",
  "q3":"ಶಿಲೆಯ ಬಿರುಕಿನಲ್ಲಿ {V} mL ನೀರಿದೆ. ಹೆಪ್ಪುಗಟ್ಟಿದಾಗ ನೀರು ಸುಮಾರು 9 % ಹಿಗ್ಗುತ್ತದೆ. ಮಂಜುಗಡ್ಡೆ ಎಷ್ಟು ಘನಫಲ ಆಕ್ರಮಿಸುತ್ತದೆ?",
  "s3a":"ಮಂಜುಗಡ್ಡೆಯ ಘನಫಲ = ನೀರಿನ ಘನಫಲ × 1.09","a3":"{v} mL: {x} mL ಹೆಚ್ಚು, ಅದು ಬಿರುಕನ್ನು ಅಗಲವಾಗಿ ತಳ್ಳುತ್ತದೆ",
  "q4":"ಒಂದು ನದಿ ವರ್ಷಕ್ಕೆ {r} mm ಕೊರೆಯುತ್ತದೆ. {D} m ಆಳದ ಕಮರಿ ಕೊರೆಯಲು ಎಷ್ಟು ವರ್ಷ ಬೇಕು?",
  "a4":"ಸುಮಾರು {y} ವರ್ಷ",
  "c.sun":"ಮೇಲ್ಮೈ: ಸೂರ್ಯನಿಂದ ಚಾಲಿತ","c.core":"ಆಳ: ಭೂಮಿಯ ಒಳಶಾಖ","c.lava":"ಲಾವಾ ಬೇಗ ತಣ್ಣಗಾಗುತ್ತದೆ","c.chamber":"ಶಿಲಾಪಾಕ ಕೋಣೆ {d} km ಕೆಳಗೆ","c.crystal":"ಹರಳಿನ ಗಾತ್ರ ≈ {s} mm",
  "c.basalt":"ವೇಗ ತಣಿವು: ನುಣುಪು (ಬಸಾಲ್ಟ್)","c.granite":"ನಿಧಾನ ತಣಿವು: ದಪ್ಪ ಹರಳು (ಗ್ರಾನೈಟ್)","c.slow":"ನಿಧಾನ ತಣಿವು = ದೊಡ್ಡ ಹರಳುಗಳು",
  "c.young":"ಹೊಸದು ಮೇಲೆ","c.old":"ಹಳೆಯದು ತಳದಲ್ಲಿ","c.river":"ನದಿ ಅವಸಾದ ತರುತ್ತದೆ","c.fossil":"ಚಿಪ್ಪುಗಳು ಪಳೆಯುಳಿಕೆಯಾಗುತ್ತವೆ","c.thick":"{ka} ಸಾವಿರ ವರ್ಷದಲ್ಲಿ {m} m",
  "c.m1":"ಸುಣ್ಣದಕಲ್ಲು → ಅಮೃತಶಿಲೆ","c.m2":"ಜೇಡಿಗಲ್ಲು → ಸ್ಲೇಟ್","c.m3":"ಗ್ರಾನೈಟ್ → ನೈಸ್","c.m4":"ಮರಳುಗಲ್ಲು → ಕ್ವಾರ್ಟ್‌ಜೈಟ್",
  "c.water":"ಬಿರುಕಿನಲ್ಲಿ ನೀರು","c.ice":"ಮಂಜುಗಡ್ಡೆ: 9 % ದೊಡ್ಡದು","c.root":"ಬೇರುಗಳು ಶಿಲೆ ಸೀಳುತ್ತವೆ","c.acid":"ಸ್ವಲ್ಪ ಆಮ್ಲೀಯ ಮಳೆ","c.soil":"ಮಣ್ಣು ಆಗುತ್ತದೆ","c.exp":"ಹೆಪ್ಪುಗಟ್ಟಿದಾಗ ನೀರು 9 % ಹಿಗ್ಗುತ್ತದೆ",
  "c.delta":"ಅವಸಾದ → ಕೆಳಗೆ ಮುಖಜಭೂಮಿ","c.cut":"{r} mm × {ka} ಸಾವಿರ ವರ್ಷ = {m} m"
 }
},
kw:{
  en:{law:["rock cycle", "igneous", "sedimentary", "metamorphic", "weathering", "erosion", "deposition", "magma", "granite", "basalt", "marble", "sandstone", "types of rocks", "frost wedging"],
    ex:{cycle:["rock cycle", "types of rocks", "three types of rock"],igneous:["igneous", "magma", "granite", "basalt", "obsidian", "pumice"],sediment:["sedimentary", "rock layers", "superposition", "sandstone", "limestone", "shale"],
      metamorphic:["metamorphic", "marble", "slate", "gneiss", "quartzite"],weathering:["weathering", "frost wedging", "freeze-thaw", "roots break rock", "pothole"],canyon:["erosion", "canyon", "gorge", "deposition", "delta", "grand canyon"]},
    param:{r:["rate"],d:["depth"]},rk:["rock cycle", "igneous", "sedimentary rock", "metamorphic", "weathering", "erosion", "canyon", "magma"]},
  es:{law:["ciclo de las rocas", "ígnea", "ígneas", "sedimentaria", "metamórfica", "meteorización", "erosión", "sedimentación", "magma", "granito", "basalto", "mármol"],
    ex:{cycle:["ciclo de las rocas", "tipos de rocas"],igneous:["ígnea", "ígneas", "magma", "granito", "basalto"],sediment:["sedimentaria", "capas de roca", "superposición", "arenisca", "caliza"],metamorphic:["metamórfica", "metamórficas", "mármol", "pizarra", "gneis"],
      weathering:["meteorización", "gelifracción", "raíces"],canyon:["erosión", "cañón", "desfiladero", "delta"]},
    rk:["ciclo de las rocas", "ígnea", "sedimentaria", "metamórfica", "meteorización", "erosión", "cañón"]},
  hi:{law:["शैल चक्र", "चट्टान चक्र", "आग्नेय", "अवसादी", "कायांतरित", "अपक्षय", "अपरदन", "निक्षेपण", "मैग्मा", "ग्रेनाइट", "बेसाल्ट", "संगमरमर"],
    ex:{cycle:["शैल चक्र", "चट्टान चक्र", "चट्टानों के प्रकार"],igneous:["आग्नेय", "मैग्मा", "ग्रेनाइट", "बेसाल्ट"],sediment:["अवसादी", "परतें", "जीवाश्म", "बलुआ पत्थर"],metamorphic:["कायांतरित", "संगमरमर", "स्लेट"],weathering:["अपक्षय", "पाला", "जड़ें"],canyon:["अपरदन", "घाटी", "कैन्यन", "डेल्टा"]},
    rk:["शैल चक्र", "चट्टान चक्र", "आग्नेय", "अवसादी", "कायांतरित", "अपक्षय", "अपरदन"]},
  te:{law:["శిలా చక్ర", "అగ్ని శిల", "అవక్షేప శిల", "రూపాంతర శిల", "శైథిల్య", "క్రమక్షయ", "నిక్షేపణ", "శిలాద్రవ", "గ్రానైట్", "బసాల్ట్", "పాలరాయి"],
    ex:{cycle:["శిలా చక్ర", "శిలల రకాలు"],igneous:["అగ్ని శిల", "శిలాద్రవ", "గ్రానైట్", "బసాల్ట్"],sediment:["అవక్షేప శిల", "పొరలు", "శిలాజ", "ఇసుకరాయి"],metamorphic:["రూపాంతర శిల", "పాలరాయి", "స్లేట్"],weathering:["శైథిల్య", "మంచు", "వేర్లు"],canyon:["క్రమక్షయ", "లోయ", "కాన్యన్", "డెల్టా"]},
    rk:["శిలా చక్ర", "అగ్ని శిల", "అవక్షేప శిల", "రూపాంతర శిల", "శైథిల్య", "క్రమక్షయ"]},
  ta:{law:["பாறைச் சுழற்சி", "தீப்பாறை", "படிவுப் பாறை", "உருமாறிய பாறை", "வானிலைச் சிதைவு", "அரிப்பு", "படிதல்", "பாறைக்குழம்பு", "கருங்கல்", "பசால்ட்", "பளிங்கு"],
    ex:{cycle:["பாறைச் சுழற்சி", "பாறை வகைகள்"],igneous:["தீப்பாறை", "பாறைக்குழம்பு", "கருங்கல்", "பசால்ட்"],sediment:["படிவுப் பாறை", "அடுக்குகள்", "புதைபடிவ", "மணற்பாறை"],metamorphic:["உருமாறிய பாறை", "பளிங்கு", "பலகைக்கல்"],weathering:["வானிலைச் சிதைவு", "பனி விரிசல்", "வேர்கள்"],canyon:["அரிப்பு", "பள்ளத்தாக்கு", "கணவாய்", "கழிமுக"]},
    rk:["பாறைச் சுழற்சி", "தீப்பாறை", "படிவுப் பாறை", "உருமாறிய பாறை", "வானிலைச் சிதைவு", "அரிப்பு"]},
  kn:{law:["ಶಿಲಾ ಚಕ್ರ", "ಅಗ್ನಿಶಿಲೆ", "ಜಲಜ ಶಿಲೆ", "ರೂಪಾಂತರ ಶಿಲೆ", "ಶಿಥಿಲೀಕರಣ", "ಮಣ್ಣಿನ ಸವೆತ", "ಶಿಲೆಗಳ ಸವೆತ", "ಸವೆತ ಮತ್ತು", "ನಿಕ್ಷೇಪ", "ಶಿಲಾಪಾಕ", "ಗ್ರಾನೈಟ್", "ಬಸಾಲ್ಟ್", "ಅಮೃತಶಿಲೆ"],
    ex:{cycle:["ಶಿಲಾ ಚಕ್ರ", "ಶಿಲೆಗಳ ವಿಧ"],igneous:["ಅಗ್ನಿಶಿಲೆ", "ಶಿಲಾಪಾಕ", "ಗ್ರಾನೈಟ್", "ಬಸಾಲ್ಟ್"],sediment:["ಜಲಜ ಶಿಲೆ", "ಪದರಗಳು", "ಪಳೆಯುಳಿಕೆ", "ಮರಳುಗಲ್ಲು"],metamorphic:["ರೂಪಾಂತರ ಶಿಲೆ", "ಅಮೃತಶಿಲೆ", "ಸ್ಲೇಟ್"],weathering:["ಶಿಥಿಲೀಕರಣ", "ಹಿಮ", "ಬೇರು"],canyon:["ಮಣ್ಣಿನ ಸವೆತ", "ಶಿಲೆಗಳ ಸವೆತ", "ಸವೆತ ಮತ್ತು", "ಕಣಿವೆ", "ಕಮರಿ", "ಮುಖಜಭೂಮಿ"]},
    rk:["ಶಿಲಾ ಚಕ್ರ", "ಅಗ್ನಿಶಿಲೆ", "ಜಲಜ ಶಿಲೆ", "ರೂಪಾಂತರ ಶಿಲೆ", "ಶಿಥಿಲೀಕರಣ", "ಮಣ್ಣಿನ ಸವೆತ", "ಶಿಲೆಗಳ ಸವೆತ", "ಸವೆತ ಮತ್ತು"]}
}
});
})(window.TB);
