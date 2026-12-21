// Topographic Maps & Contour Lines — STEM Arcade Teacher Board topic (English only). One file = one topic: scene, numbers, talk points,
// problems and prompt parsing. Brief: tools/briefs/EARTH_BRIEF.md. Run tools/teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,readout,pick}=TB;
const ID='topomaps', tx=TB.tr(ID);
// Map scale 1 : N → 1 cm on the map = N cm = N ÷ 100 m on the ground. Rise = number of contour intervals crossed × contour interval.
// Gradient = rise ÷ horizontal distance (× 100 for %); slope angle = arctan(gradient). Index contours: every 5th line, drawn thicker and labelled.
const TAU=Math.PI*2; // the map is drawn enlarged or reduced so the path fits; the scale bar shows the real size
const NICE=[5,10,20,50,100,200,500,1000,2000,5000,10000];
const ang=g=>Math.atan(g)*180/Math.PI;
TB.topic({
id:ID, subj:'earth', ord:24, enOnly:true, short:'gradient = rise ÷ run',
hint:['length'],
route:[{kw:'tm',s:14}],
formula:'D = d<sub>map</sub> × N,   rise = n × CI,   gradient = rise ÷ D',
params:{ CI:{l:'p.CI',u:'m',min:1,max:100,step:1}, N:{l:'p.N',u:'',min:5000,max:250000,step:5000}, dmap:{l:'p.dmap',u:'cm',min:0.5,max:20,step:0.1}, n:{l:'p.n',u:'',min:0,max:30,step:1} },
examples:[
  {id:'hike',set:{CI:20,N:50000,dmap:4,n:10}},
  {id:'school',set:{CI:2,N:10000,dmap:8,n:5}},
  {id:'valley',set:{CI:10,N:25000,dmap:6,n:8}},
  {id:'road',set:{CI:20,N:25000,dmap:4,n:5}}
],
calc(p){ const CI=clamp(+p.CI||1,0.1,1000), N=clamp(+p.N||1000,100,5e6), dmap=clamp(+p.dmap||0.1,0.01,100), n=clamp(Math.round(+p.n||0),0,200);
  const D=dmap*N/100, rise=n*CI, g=rise/D; return {CI,N,dmap,n,D,rise,g,pct:g*100,deg:ang(g),one:rise>0?D/rise:Infinity,cmkm:N/100000}; },
vals(p,r,ex){ return [[tx('p.N'),'1 : '+fmt(r.N)],[tx('v.cm'),'1 cm = '+fmt(r.N/100)+' m'],[tx('p.dmap'),fmt(r.dmap,1)+' cm'],[tx('v.D'),fmt(r.D)+' m'],
  [tx('p.CI'),fmt(r.CI)+' m'],[tx('p.n'),fmt(r.n)],[tx('v.rise'),fmt(r.rise)+' m'],[tx('v.g'),fmt(r.pct,1)+' % · '+fmt(r.deg,1)+'°'+(r.rise>0?' · 1 in '+fmt(r.one,0):'')]]; },
simple(p,r,ex){ const N=fmt(r.N), d=fmt(r.dmap,1), D=fmt(r.D), n=fmt(r.n), CI=fmt(r.CI), R=fmt(r.rise), g=fmt(r.pct,1), a=fmt(r.deg,1), id=ex.id, out=[];
  out.push({hike:`You plan a hike up a hill. On the map the trail is ${d} cm long and crosses ${n} contour line${r.n===1?'':'s'}.`,
    school:`On a map of your school neighbourhood, the walk from the gate to the playground is ${d} cm and crosses ${n} contour line${r.n===1?'':'s'}.`,
    valley:`On the map a stream runs down a valley. We follow it ${d} cm on the map, crossing ${n} contour line${r.n===1?'':'s'}.`,
    road:`A mountain road climbs a hill. On the map it is ${d} cm long and crosses ${n} contour line${r.n===1?'':'s'}.`}[id]
    +` The map scale is 1 : ${N}.`);
  out.push(`A <b>contour line</b> joins places at the same height; each line is ${CI} m higher than the last (the contour interval). Lines <b>close together</b> mean a steep slope.`);
  out.push(`Scale 1 : ${N} means 1 cm on the map is ${fmt(r.N/100)} m on the ground. So ${d} cm × ${fmt(r.N/100)} = <b>${D} m</b>. Height gained: ${n} × ${CI} = <b>${R} m</b>.`);
  out.push(r.rise<=0?`No contour lines are crossed, so the path is <b>flat</b>: gradient 0 %.`
    :`Gradient = ${R} ÷ ${D} × 100 ≈ <b>${g} %</b> (${r.deg<0.05?'less than 0.1°':'about '+a+'°'}), so you climb 1 m for every ${fmt(r.one,0)} m forward. ${id==='road'?(r.pct>8?'That is steeper than mountain highways (6–8 %): the road needs zigzag bends.':'That is gentle enough for buses and trucks.'):r.pct>30?'That is very steep: take care.':r.pct<5?'That is gentle.':''}`);
  if(id==='valley') out.push(`Where contours cross a stream they make a <b>V pointing uphill</b>; the water flows the other way, out of the V.`);
  out.push(`Try it: move the contour lines crossed slider and watch the gradient change.`);
  return out; },
talk(p,r,ex){ return [tx('t1',{N:fmt(r.N),d:fmt(r.dmap,1),D:fmt(r.D),n:fmt(r.n),CI:fmt(r.CI),R:fmt(r.rise),g:fmt(r.pct,1),a:fmt(r.deg,1)}),tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0:t;
  // map panel
  const mx=16, my=16, mw=600, mh=508; c.fillStyle=id==='school'?'#f4f1e8':'#eef3e2'; c.fillRect(0,0,W,H); c.fillStyle='#f7f3e6'; rr(c,mx,my,mw,mh,10); c.fill();
  c.save(); rr(c,mx,my,mw,mh,10); c.clip();
  const Lpx=clamp(r.dmap*60,120,500), ppc=Lpx/r.dmap, ax=mx+50, ay=my+mh-150, bx=ax+Lpx, by=ay; // path from A (low) to B (high)
  const sp=r.n>0?Lpx/r.n:0, brown='#a0522d', idx='#7a3410';
  const elev=k=>fmt(k*r.CI);
  if(id==='valley'){ // V-shaped contours pointing upstream (to the right), river along the middle
    c.fillStyle='#e3efd0'; c.fillRect(mx,my,mw,mh);
    for(let k=0;k<=r.n&&k<=40;k++){ const x=ax+k*sp; c.strokeStyle=k%5===0?idx:brown; c.lineWidth=k%5===0?2.4:1.2; c.beginPath(); c.moveTo(x-90,my); c.lineTo(x+40,ay); c.lineTo(x-90,my+mh); c.stroke();
      if(k%5===0&&k>0){ c.fillStyle=idx; c.font='700 11px '+CF; c.textAlign='center'; c.fillText(elev(k),x-60,my+30); } }
    const off=fin?0:(T*40)%24; c.strokeStyle='#1e88e5'; c.lineWidth=4; c.setLineDash([14,10]); c.lineDashOffset=off; c.beginPath(); c.moveTo(mx+mw,ay); c.lineTo(mx,ay); c.stroke(); c.setLineDash([]); c.lineDashOffset=0;
    arrow(c,ax+Lpx*0.6+40,ay+26,ax+Lpx*0.6-40,ay+26,'#1e88e5',null,3);
    label(c,tx('c.river'),clamp(ax+Lpx*0.6,90,560),ay+80,THEME.vel,12); label(c,tx('c.vrule'),mx+mw/2+60,my+60,THEME.gold,13);
  } else if(id==='school'){ // streets and buildings over gentle contours
    c.strokeStyle='#d7ccc8'; c.lineWidth=14; for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(mx,my+60+i*130); c.lineTo(mx+mw,my+60+i*130); c.stroke(); c.beginPath(); c.moveTo(mx+70+i*160,my); c.lineTo(mx+70+i*160,my+mh); c.stroke(); }
    [[120,100,'🏫'],[300,230,'🏟️'],[460,100,'🏠'],[460,360,'🏪'],[140,360,'🌳']].forEach(([x,y,e])=>{ c.fillStyle='#bcaaa4'; c.fillRect(mx+x-30,my+y-24,60,48); c.font='26px '+CF; c.textAlign='center'; c.fillText(e,mx+x,my+y+9); });
    for(let k=0;k<=r.n&&k<=40;k++){ const x=ax+k*sp; c.strokeStyle=k%5===0?idx:brown; c.lineWidth=k%5===0?2.2:1.1; c.beginPath(); for(let y=my;y<=my+mh;y+=12) c.lineTo(x+14*Math.sin(y/50+k),y); c.stroke(); }
  } else { // a hill: closed contours around the summit B
    for(let k=r.n;k>=0;k--){ if(k>40) continue; const R=Math.max(4,(r.n-k)*sp+6); c.strokeStyle=k%5===0?idx:brown; c.lineWidth=k%5===0?2.4:1.2;
      c.fillStyle=`rgba(${140+k*3},${170-k*2},${100},${0.08})`; c.beginPath(); c.ellipse(bx,by-R*0.15,R,R*0.72,-0.25,0,TAU); c.fill(); c.stroke();
      if(k%5===0&&k>0&&R>20){ c.fillStyle=idx; c.font='700 11px '+CF; c.textAlign='center'; c.fillText(elev(k),bx,by-R*0.15-R*0.72-3); } }
    c.fillStyle='#5d4037'; c.font='800 13px '+CF; c.textAlign='center'; c.fillText('▲ '+fmt(r.rise)+' m',bx,by-8);
    if(id==='road'){ // switchbacks climb with a gentler gradient than the straight line
      c.strokeStyle='#424242'; c.lineWidth=5; c.beginPath(); const zz=6; for(let i=0;i<=zz;i++){ const f=i/zz, x=ax+(bx-ax)*f, y=ay+(i%2?-60:60)*(1-f); c.lineTo(x,y); } c.stroke();
      const f=fin?0.5:((T*0.08)%1), seg=f*zz, i=Math.floor(seg), u=seg-i; const P=k=>[ax+(bx-ax)*k/zz,ay+(k%2?-60:60)*(1-k/zz)]; const [x1,y1]=P(i),[x2,y2]=P(Math.min(zz,i+1));
      c.font='22px '+CF; c.fillText('🚌',x1+(x2-x1)*u,y1+(y2-y1)*u+7); label(c,tx('c.switch'),ax+60,ay+92,THEME.ink,12);
    }
  }
  // the measured line A → B, with a walker
  c.strokeStyle='#d32f2f'; c.lineWidth=3; c.setLineDash([8,6]); c.beginPath(); c.moveTo(ax,ay); c.lineTo(bx,by); c.stroke(); c.setLineDash([]);
  [['A',ax],['B',bx]].forEach(([s,x])=>{ c.fillStyle='#d32f2f'; c.beginPath(); c.arc(x,ay,7,0,TAU); c.fill(); c.font='800 15px '+CF; c.textAlign='center'; c.fillText(s,x,ay+26); });
  const wf=fin?1:((T*0.15)%1); if(id!=='road'){ c.font='20px '+CF; c.textAlign='center'; c.fillText(id==='valley'?'🛶':'🚶',ax+(bx-ax)*wf,ay-10); }
  label(c,tx('c.dm',{d:fmt(r.dmap,1)}),(ax+bx)/2,ay+50,THEME.ink,13);
  c.restore();
  // scale bar
  const mpp=r.N/100/ppc; let bar=NICE[0]; NICE.forEach(v=>{ if(v/mpp<=170) bar=v; }); const bpx=bar/mpp;
  c.fillStyle='#212121'; c.fillRect(mx+20,my+mh-26,bpx,6); c.fillStyle='#ffffff'; c.fillRect(mx+20+bpx/2,my+mh-25,bpx/2,4);
  c.font='700 12px '+CF; c.textAlign='left'; c.fillStyle='#212121'; c.fillText(bar>=1000?fmt(bar/1000)+' km':bar+' m',mx+24+bpx,my+mh-18); c.fillText('1 : '+fmt(r.N)+' · CI '+fmt(r.CI)+' m',mx+20,my+mh-36,300);
  // profile A → B
  const px=640, py=250, pw=304, ph=230; c.fillStyle=THEME.panel; rr(c,px-8,py-34,pw+16,ph+70,12); c.fill();
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='left'; c.fillText(tx('c.prof'),px,py-12,pw);
  const ve=r.rise>0?clamp((ph-30)/(r.rise)/(pw/r.D),1,500):1, sx=pw/Math.max(r.D,1), sy=sx*ve; const k=fin?1:clamp((T%5)/3,0.05,1);
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let i=0;i<=r.n&&i<=40;i++){ const y=py+ph-i*r.CI*sy; if(y<py) break; c.beginPath(); c.moveTo(px,y); c.lineTo(px+pw,y); c.stroke(); }
  c.fillStyle='rgba(141,110,99,0.55)'; c.beginPath(); c.moveTo(px,py+ph); const prof=f=>id==='valley'?f:id==='school'?f:Math.pow(f,1.15);
  for(let i=0;i<=40*k;i++){ const f=i/40; c.lineTo(px+f*pw,py+ph-prof(f)*r.rise*sy); } c.lineTo(px+40*k/40*pw,py+ph); c.closePath(); c.fill();
  c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([5,5]); c.beginPath(); c.moveTo(px,py+ph); c.lineTo(px+pw,py+ph-r.rise*sy); c.stroke(); c.setLineDash([]);
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.fillText('A',px,py+ph+16); c.fillText('B · '+fmt(r.D)+' m',px+pw-30,py+ph+16,120);
  c.textAlign='left'; c.fillText(tx('c.ve',{v:fmt(ve,1)}),px,py+ph+32,pw);
  // true-angle triangle
  const tw=130, th=clamp(tw*r.g,0,90), ty=py-54; c.fillStyle=THEME.panel; rr(c,px-8,ty-th-14,pw+16,th+30,10); c.fill(); c.fillStyle='rgba(255,201,77,0.75)'; c.beginPath(); c.moveTo(px+6,ty); c.lineTo(px+6+tw,ty); c.lineTo(px+6+tw,ty-th); c.closePath(); c.fill();
  c.fillStyle=THEME.ink; c.font='700 12px '+CF; c.textAlign='left'; c.fillText(tx('c.true',{a:fmt(r.deg,1)}),px+150,ty-4,150);
  readout(c,[tx('c.D',{D:fmt(r.D)}),tx('c.rise',{R:fmt(r.rise)}),tx('c.g',{g:fmt(r.pct,1),a:fmt(r.deg,1)})],640,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{N:fmt(r.N),d:fmt(r.dmap,1),n:fmt(r.n),CI:fmt(r.CI)}),
    steps:[`D = ${fmt(r.dmap,1)} cm × ${fmt(r.N)} = ${fmt(r.dmap*r.N)} cm = ${fmt(r.D)} m`,`rise = ${fmt(r.n)} × ${fmt(r.CI)} m = ${fmt(r.rise)} m`,
      `gradient = ${fmt(r.rise)} ÷ ${fmt(r.D)} = ${fmt(r.g,4)} = ${fmt(r.pct,1)} %`,`angle = arctan(${fmt(r.g,4)}) = ${fmt(r.deg,1)}°`],
    ans:fmt(r.D)+' m · '+fmt(r.rise)+' m · '+fmt(r.pct,1)+' % · '+fmt(r.deg,1)+'°'};
  const d2=pick([3,4.5,6,8,2.5]), N2=pick([25000,50000,100000]), km=d2*N2/100000;
  const q2={q:tx('q2',{d:d2,N:fmt(N2)}),steps:[`${d2} cm × ${fmt(N2)} = ${fmt(d2*N2)} cm`,`${fmt(d2*N2)} cm ÷ 100 000 = ${fmt(km,3)} km`],ans:fmt(km,3)+' km'};
  const I=pick([100,200,500]), C=pick([10,20,25]), k=pick([1,2,3,4]);
  const q3={q:tx('q3',{I,C,k}),steps:[tx('s3a'),`${I} + ${k} × ${C} = ${I+k*C} m`],ans:(I+k*C)+' m'};
  const rs=pick([30,50,60,80,120]), run=pick([400,500,600,1000]), g=rs/run;
  const q4={q:tx('q4',{r:rs,d:run}),steps:[`${rs} ÷ ${run} = ${fmt(g,3)} → ${fmt(g*100,1)} %`,`1 in ${fmt(run/rs,1)}`,`arctan(${fmt(g,3)}) = ${fmt(ang(g),1)}°`],ans:fmt(g*100,1)+' % · '+fmt(ang(g),1)+'°'};
  return [cur,q2,q3,q4];
},
// "1:50000" → scale; "4 cm" → map distance; "2 km" → ground distance (turned into cm on the map); "10 contour lines" → n; "20 m" → contour interval
parse(q,nums,setP,x){
  const use=v=>{ const n=nums.find(n=>n.kind!=='used'&&Math.abs(n.v-v)<1e-9); if(n) n.kind='used'; };
  let m=q.match(/\b1\s*:\s*(\d{1,3}(?:[ ,]\d{3})+(?!\d)|\d+)/); let N=x.p.N;
  if(m){ const s=m[1].replace(/[ ,]/g,''); N=+s; setP('N',N,tx('und.N',{N:fmt(N)})); use(1); m[1].split(/[ ,]+/).forEach(v=>use(+v)); }
  m=q.match(/(\d+(?:\.\d+)?)\s*cm\b/); if(m){ setP('dmap',+m[1]); use(+m[1]); }
  else { m=q.match(/(\d+(?:\.\d+)?)\s*km\b/); if(m){ setP('dmap',+m[1]*1e5/N,tx('und.km',{k:m[1]})); use(+m[1]); } }
  m=q.match(/(\d+)\s*(?:contour lines|contours|contour|lines)\b/); if(m){ setP('n',+m[1]); use(+m[1]); }
  const L=nums.find(n=>n.kind==='length'); if(L){ setP('CI',L.v*L.f); L.kind='used'; }
  else { m=q.match(/interval\s*(?:of\s*|is\s*)?(\d+(?:\.\d+)?)/); if(m){ setP('CI',+m[1]); use(+m[1]); } } },
tests:[
  ["en","hike up a hill: map scale 1:50000, the trail is 4 cm on the map and crosses 10 contour lines, contour interval 20 m","hike",{"N":50000,"dmap":4,"n":10,"CI":20}],
  ["en","topographic map of our school neighbourhood at 1:10000, 8 cm across, contour interval 2 m","school",{"N":10000,"dmap":8,"CI":2}],
  ["en","rule of v's: a river valley on a contour map, 8 contours, interval 10 m","valley",{"n":8,"CI":10}],
  ["en","mountain road gradient on a topo map: 5 contour lines of 20 m in 4 cm at 1:25000","road",{"n":5,"CI":20,"dmap":4,"N":25000}],
  ["en","now double the contour interval","road",{"CI":40}]
],
i18n:{
 en:{
  "name":"Topographic Maps & Contour Lines",
  "fsub":"D = real horizontal distance, d<sub>map</sub> = distance on the map, 1 : N = map scale; n = number of contour lines crossed, CI = contour interval (height between lines); gradient × 100 = slope in %",
  "idea":"A topographic map shows the shape of the land on flat paper. Each contour line joins points at the same height, and the contour interval is the height step between lines. Lines close together mean a steep slope; lines far apart mean gentle ground. With the map scale you can turn centimetres on the map into real distances and work out how steep a path is.",
  "p.CI":"contour interval CI","p.N":"map scale 1 : N","p.dmap":"distance on the map","p.n":"contour intervals crossed n",
  "ex.hike":"🥾 Planning a hike up a hill","ex.school":"🏫 Map of the school neighbourhood","ex.valley":"🏞️ Rivers, valleys & the rule of V's","ex.road":"🚌 A mountain road's gradient",
  "v.cm":"on the ground","v.D":"real distance D","v.rise":"height gained","v.g":"gradient · angle",
  "und.N":"map scale = 1 : {N}","und.km":"{k} km on the ground → map distance",
  "t1":"At 1 : {N}, {d} cm on the map is {D} m on the ground. Crossing {n} contour lines {CI} m apart gains {R} m, so the gradient is {g} % (a slope of {a}°).",
  "t2.hike":"How to read the hill: closed rings of contour lines are a hill or mountain, with the summit inside the smallest ring. Where the rings crowd together the slope is steep; where they spread out it is gentle. Every 5th line (the index contour) is thicker and has its height written on it.",
  "t3.hike":"Ask: two trails go up the same hill. One crosses 10 contour lines in 2 cm, the other in 6 cm. Which is steeper, and which would you take with younger hikers?",
  "t4.hike":"Hikers and mountain rescue teams use contour maps (and GPS apps built on them) to plan routes, estimate time (a common rule adds about 1 hour for every 600 m of climb) and avoid cliffs, where many contours merge into one.",
  "t2.school":"Why the map works: the scale says how many times smaller the map is than the real ground. At 1 : 10 000, 1 cm on the map is 10 000 cm = 100 m. Even a flat-looking school area has small slopes, which is why map makers use a small contour interval here.",
  "t3.school":"Ask: measure the walk from the school gate to the playground with a ruler on the map. How far is it really, and would rainwater run toward or away from the school?",
  "t4.school":"Town planners use contour maps to plan drains, ramps and roads: rainwater always flows downhill, straight across the contour lines, so drains are placed at the low points.",
  "t2.valley":"The rule of V's: where contour lines cross a stream they bend into a V that points upstream (uphill), because the valley floor is lower than the land on both sides. Water flows the opposite way, out of the open end of the V, crossing every contour at a right angle.",
  "t3.valley":"Ask: on a map you see contour lines making a V pointing north. Which way does the stream flow? What does a V pointing downhill mean instead? (A ridge, or spur.)",
  "t4.valley":"Contour maps show watersheds (the high ground dividing two river basins) and help engineers choose dam sites, where a valley is narrow and steep-sided. See Groundwater & Aquifers and The Water Cycle for where the water goes.",
  "t2.road":"Why roads zigzag: a road going straight up would be too steep for buses and trucks. Hairpin bends (switchbacks) make the path longer, so the same rise is spread over more distance and the gradient falls. Mountain highways are usually built at about 6–8 % where they can be.",
  "t3.road":"Ask: a straight path climbs 100 m in 400 m (25 %). If the road zigzags so its length is 1500 m, what is its gradient now?",
  "t4.road":"The ghat roads of the Western Ghats and the Himalayas, and mountain highways in the Rockies, are designed from contour maps. Road signs often show the gradient in %; railways need much gentler slopes, usually only a few % at most.",
  "q1":"On the board: a map at 1 : {N}. A path is {d} cm long on the map and crosses {n} contour intervals of {CI} m. Find the real distance, the height gained, the gradient in % and the slope angle.",
  "q2":"On a 1 : {N} map, two villages are {d} cm apart. How far apart are they really?",
  "q3":"An index contour is labelled {I} m and the contour interval is {C} m. A hut is {k} lines uphill from it. What is the hut's height?",
  "s3a":"Each line uphill adds one contour interval",
  "q4":"A path climbs {r} m over a horizontal distance of {d} m. Find its gradient in % and its slope angle.",
  "c.river":"stream flows downhill","c.vrule":"V's point upstream","c.switch":"switchbacks: longer, gentler",
  "c.prof":"profile from A to B","c.ve":"height stretched × {v} to show it","c.true":"true slope {a}°","c.dm":"{d} cm on the map","c.D":"real distance {D} m","c.rise":"rise {R} m","c.g":"gradient {g} % ({a}°)"
 }
},
kw:{
  en:{law:["topographic map","topographic maps","topo map","contour line","contour lines","contour map","contour interval","map scale","gradient of a slope","relief map","index contour"],
    ex:{hike:["hike","hiking","trail","summit","mountain trek"],school:["school","neighbourhood","neighborhood","campus"],valley:["rule of v","valley","river","stream","watershed"],road:["road","switchback","hairpin","ghat"]},
    param:{CI:["contour","interval"],N:["scale"],dmap:["distance"],n:["lines"]},
    tm:["topographic","topo map","contour line","contour lines","contour map","contour interval","contours","rule of v","index contour"]}
}
});
})(window.TB);
