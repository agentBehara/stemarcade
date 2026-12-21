// Land Use: Farming, Cities, Deforestation & Soil Loss — STEM Arcade Teacher Board topic (Earth & Space, English only). One file =
// one topic: scene, numbers, talk points, problems and prompt parsing. Brief: tools/briefs/EARTH_BRIEF.md. Run tools/teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='landuse', tx=TB.tr(ID);
// Universal Soil Loss Equation (USLE, SI units): A = R × K × LS × C × P  (t of soil per hectare per year)
//  R (rain erosivity) ≈ 0.0483 × P^1.61 (P = yearly rain in mm; Renard & Freimund 1994), K = 0.03 (loam), slope 50 m long:
//  LS = (50 ÷ 22.13)^m × (65.41 sin²θ + 4.56 sinθ + 0.065); C ≈ e^(−0.035 × % ground cover) (mulch-cover relation, simplified);
//  P = 1 (up-and-down tillage), ≈ 0.15 on bench terraces. Soil: 1.3 t/m³, so 13 t/ha = 1 mm. Soil forms ≈ 1 t/ha a year; the USDA
//  tolerable loss is at most ≈ 11 t/ha a year. Runoff: rule-of-thumb coefficients (rational-method tables): pavement/roofs ≈ 0.9,
//  bare soil ≈ 0.5, plants and forest floor ≈ 0.1, plus a little for steeper ground.
const TAU=Math.PI*2, TOL=11, FORM=1, BARE={farm:0.5,forest:0.45,city:0.9,terrace:0.5}, PF={farm:1,forest:1,city:1,terrace:0.15};
TB.topic({
id:ID, subj:'earth', ord:32, enOnly:true, short:'A = R·K·LS·C·P',
hint:[],
route:[{re:'land use|soil erosion|soil loss|erosion on|deforest|urbani[sz]|impervious|terrac|cover crop|contour (plough|plow|farm)|usle|green cover|storm ?water|urban runoff|paved|concrete jungle|tonnes? of soil|topsoil loss|slash and burn|cleared forest|forest cleared|forest cover',s:16}],
formula:'A = R × K × LS × C × P',
params:{ rain:{l:'p.rain',u:'mm',min:200,max:2500,step:10}, slope:{l:'p.slope',u:'%',min:0,max:30,step:1}, cover:{l:'p.cover',u:'%',min:0,max:100,step:1} },
examples:[
  {id:'farm',set:{rain:800,slope:4,cover:30}},
  {id:'forest',set:{rain:2000,slope:12,cover:30}},
  {id:'city',set:{rain:1000,slope:2,cover:20}},
  {id:'terrace',set:{rain:1500,slope:25,cover:40}}
],
calc(p,ex){ const rain=clamp(+p.rain||200,50,5000), sl=clamp(+p.slope||0,0,60), cov=clamp(+p.cover||0,0,100), id=(ex&&ex.id)||'farm';
  const R=0.0483*Math.pow(rain,1.61), K=0.03, th=Math.atan(sl/100), sn=Math.sin(th), m=sl>=5?0.5:sl>=3.5?0.4:sl>=1?0.3:0.2;
  const LS=Math.pow(50/22.13,m)*(65.41*sn*sn+4.56*sn+0.065), C=Math.exp(-0.035*cov), P=PF[id]||1, A=R*K*LS*C*P, A0=R*K*LS*P;
  const Cr=clamp((BARE[id]||0.5)*(1-cov/100)+0.1*cov/100+0.004*sl,0.05,0.95), run=Cr*rain*10, soak=(1-Cr)*rain*10;
  return {rain,sl,cov,R,K,LS,C,P,A,A0,mm:A/13,years:A>0?200/(A/13):Infinity,Cr,run,soak,deg:th*180/Math.PI}; },
vals(p,r0,ex){ const r=this.calc(p,ex), rows=[[tx('p.rain'),fmt(r.rain,0)+' mm'],[tx('p.slope'),fmt(r.sl,0)+' % ('+fmt(r.deg,1)+'°)'],[tx('p.cover'),fmt(r.cov,0)+' %'],['R · LS · C · P',fmt(r.R,0)+' · '+fmt(r.LS,2)+' · '+fmt(r.C,3)+' · '+fmt(r.P,2)]];
  if(ex.id==='city') rows.push([tx('v.Cr'),fmt(r.Cr*100,0)+' %'],[tx('v.run'),fmt(r.run,0)+' m³'],[tx('v.soak'),fmt(r.soak,0)+' m³'],[tx('v.A'),fmt(r.A,1)+' t/ha']);
  else rows.push([tx('v.A'),fmt(r.A,1)+' t/ha · '+tx(r.A<=FORM?'v.ok':r.A<=TOL?'v.tol':'v.bad')],[tx('v.mm'),fmt(r.mm,2)+' mm'],[tx('v.years'),r.years>1e5?tx('v.never'):fmt(r.years,0)+' '+tx('c.yrs')],[tx('v.bare'),fmt(r.A0,0)+' t/ha'],[tx('v.Cr'),fmt(r.Cr*100,0)+' %']);
  return rows; },
simple(p,r,ex){ r=this.calc(p,ex); const rain=fmt(r.rain,0), sl=fmt(r.sl,0), cov=fmt(r.cov,0), A=fmt(r.A,1), A0=fmt(r.A0,0), cr=fmt(r.Cr*100,0), id=ex.id, out=[];
  out.push({farm:`A farm field gets ${rain} mm of rain a year. It slopes ${sl} % and ${cov} % of the ground is covered by plants or crop leftovers.`,
    forest:`A hillside forest gets ${rain} mm of rain a year on a ${sl} % slope. After cutting, only ${cov} % of the ground is still covered.`,
    city:`A city area gets ${rain} mm of rain a year. ${r.cov>=100?'It is all green, with no roofs or roads.':`Only ${cov} % is green; the rest is roofs, roads and parking lots.`}`,
    terrace:`A steep hill farm, sloping ${sl} %, gets ${rain} mm of rain a year. It is cut into flat steps (<b>terraces</b>), with ${cov} % ground cover.`}[id]);
  out.push(id==='city'?`Rain cannot soak through concrete: it <b>runs off</b> into drains, causing floods, and less water refills the ground below.`
    :`Raindrops splash bare soil loose, and runoff carries it away: <b>erosion</b>. Plants and leftovers shield the soil${id==='terrace'?'; terraces slow the water down on each flat step':''}.`);
  if(id==='city'){ out.push(`About <b>${cr} %</b> of the rain runs off. On each hectare that is ${fmt(r.run,0)} m³ a year to the drains, and ${fmt(r.soak,0)} m³ soaks in.`);
    out.push(`More green cover (trees, lawns, rain gardens) lets more water soak in and lowers flood risk.`); }
  else { out.push(`Each year this land loses about <b>${A} t of soil per hectare</b> (t: tonnes), a layer ${fmt(r.mm,2)} mm thick. With bare ground it would lose ${A0} t.`);
    out.push(r.A<=FORM?`That is about what new soil can rebuild (1 t a year), so the soil <b>lasts</b>.`
      :r.A<=TOL?`That is more than soil rebuilds (1 t a year) but within the tolerable limit of 11 t. 20 cm of topsoil would last about ${fmt(r.years,0)} years.`
      :`That is <b>too fast</b>: above the 11 t limit. 20 cm of topsoil would be gone in about ${fmt(r.years,0)} years, while new soil takes centuries.`); }
  out.push(`Try it: raise the ground cover slider and watch the ${id==='city'?'runoff fall':'soil loss fall'}.`);
  return out; },
talk(p,r0,ex){ const r=this.calc(p,ex); return [tx(ex.id==='city'?'t1.city':'t1',{rain:fmt(r.rain,0),s:fmt(r.sl,0),c:fmt(r.cov,0),A:fmt(r.A,1),mm:fmt(r.mm,2),y:r.years>1e5?tx('v.never'):fmt(r.years,0),cr:fmt(r.Cr*100,0),run:fmt(r.run,0),soak:fmt(r.soak,0),bare:fmt(r.A0,0)}),
  tx('t2.'+ex.id,{A:fmt(r.A,1),bare:fmt(r.A0,0)}),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,rr0,t,ex){
  const r=this.calc(p,ex), id=ex.id, fin=t>=999, T=fin?0:t;
  sky(c,W,H,id==='city'?'#90a4ae':'#7fb8e0',id==='city'?'#cfd8dc':'#d9eef9');
  // clouds and rain (more drops for more rain)
  c.fillStyle='rgba(120,130,145,0.9)'; [[90,50],[250,40],[420,55]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,30,0,TAU); c.arc(x+34,y-10,34,0,TAU); c.arc(x+70,y,26,0,TAU); c.fill(); });
  const nd=Math.round(8+r.rain/40); c.strokeStyle='rgba(30,100,200,0.7)'; c.lineWidth=2;
  for(let i=0;i<nd;i++){ const f=fin?((i*0.37)%1):((T*1.4+i*0.37)%1), x=20+((i*53)%560), y=80+f*220; c.beginPath(); c.moveTo(x,y); c.lineTo(x-3,y+10); c.stroke(); }
  // the slope (angle drawn ×2 so gentle slopes are still visible)
  const x0=20, x1=600, yb=470, ang=clamp(r.deg*2*Math.PI/180,0,0.9), yt=yb-(x1-x0)*Math.tan(ang)*0.5-30, Yg=x=>yt+(x-x0)/(x1-x0)*(yb-yt);
  const sw=(x1-x0)/6, Ys=id==='terrace'?(x=>Yg(x0+Math.min(5,Math.floor((x-x0)/sw))*sw)):Yg, path=()=>{ c.moveTo(x0,Ys(x0)); if(id==='terrace') for(let k=0;k<6;k++){ const xa=x0+k*sw, xb=xa+sw; c.lineTo(xb,Yg(xa)); c.lineTo(xb,Yg(xb)); } else c.lineTo(x1,Yg(x1)); };
  c.fillStyle='#6d4c41'; c.beginPath(); path(); c.lineTo(x1,H); c.lineTo(x0,H); c.closePath(); c.fill();
  c.strokeStyle='#8d6e63'; c.lineWidth=22; c.lineJoin='round'; c.save(); c.beginPath(); path(); c.lineTo(x1,H); c.lineTo(x0,H); c.closePath(); c.clip(); c.beginPath(); path(); c.stroke(); c.restore(); // topsoil
  // cover: plants, trees or green patches; the rest is bare soil, stumps or pavement
  const n=24, nc=Math.round(n*r.cov/100);
  for(let i=0;i<n;i++){ const x=x0+12+i*(x1-x0-24)/(n-1), y=Ys(x), on=((i*7)%n)<nc, sw=fin?0:Math.sin(T*2+i)*2;
    if(id==='city'){ if(on){ c.fillStyle='#43a047'; c.beginPath(); c.arc(x+sw*0.5,y-14,10,0,TAU); c.fill(); c.fillStyle='#5d4037'; c.fillRect(x-2,y-6,4,6); }
      else if(i%3===0){ c.fillStyle='#78909c'; c.fillRect(x-10,y-46,22,46); c.fillStyle='#b0bec5'; for(let w=0;w<3;w++) c.fillRect(x-6,y-40+w*12,5,6); } else { c.fillStyle='#546e7a'; c.fillRect(x-12,y-3,24,5); } }
    else if(id==='forest'){ if(on){ c.fillStyle='#5d4037'; c.fillRect(x-3,y-30,6,30); c.fillStyle='#2e7d32'; c.beginPath(); c.arc(x+sw,y-40,16,0,TAU); c.fill(); } else { c.fillStyle='#8d6e63'; c.fillRect(x-5,y-8,10,8); c.fillStyle='#d7ccc8'; c.beginPath(); c.ellipse(x,y-8,5,2,0,0,TAU); c.fill(); } }
    else if(on){ c.strokeStyle='#7cb342'; c.lineWidth=3; for(let k=-1;k<=1;k++){ c.beginPath(); c.moveTo(x+k*4,y); c.lineTo(x+k*7+sw,y-16); c.stroke(); } } }
  // runoff sheet flowing downhill (thicker = more runoff) carrying soil (more dots = more soil loss)
  const th=2+r.Cr*10, ns=clamp(Math.round(Math.log10(r.A+1)*6),0,24);
  c.strokeStyle='rgba(66,165,245,0.75)'; c.lineWidth=th; c.save(); c.translate(0,-th/2); c.beginPath(); path(); c.stroke(); c.restore();
  for(let k=0;k<ns;k++){ const f=fin?k/ns:((T*0.25*(0.5+r.sl/20)+k/ns)%1), x=x0+f*(x1-x0); c.fillStyle='#a1662f'; c.beginPath(); c.arc(x,Ys(x)-th/2,3.5,0,TAU); c.fill(); }
  // infiltration: arrows down into the soil where it can soak in
  const ni=Math.round((1-r.Cr)*6); for(let k=0;k<ni;k++){ const x=x0+60+k*85, f=fin?0.5:((T*0.5+k*0.2)%1), y=Ys(x)+14+f*40; arrow(c,x,y,x,y+16,'#4fc3f7',null,3); }
  // muddy river at the foot of the slope
  const mud=clamp(Math.log10(r.A+1)/3,0,1); c.fillStyle=`rgb(${Math.round(50+120*mud)},${Math.round(130-20*mud)},${Math.round(200-130*mud)})`; c.fillRect(x1,yb-6,W-x1,H-yb+6);
  label(c,tx(id==='city'?'c.drain':'c.river'),x1+80,yb+30,THEME.ink,12);
  // right panel: soil loss compared with soil formation and the tolerable limit (log scale), or runoff vs soak-in for the city
  const px=640, py=170; c.fillStyle=THEME.panel; rr(c,px-12,py-34,320,250,12); c.fill(); c.font='800 13px '+CF; c.textAlign='left'; c.textBaseline='middle';
  const g=fin?1:clamp((T%6)/2.5,0.1,1);
  if(id==='city'){ const tot=r.rain*10; c.fillStyle=THEME.ink; c.fillText(tx('c.yearw',{v:fmt(tot,0)}),px,py-14,296);
    [[tx('c.run'),r.run,THEME.force],[tx('c.soak'),r.soak,THEME.vel]].forEach(([k,v,col],i)=>{ const y=py+20+i*70; c.fillStyle=col; c.fillRect(px,y,280*v/tot*g,26); c.fillStyle=THEME.ink; c.fillText(k+': '+fmt(v,0)+' m³',px,y+44,296); });
    c.fillStyle=THEME.muted; c.fillText(tx('c.perha'),px,py+178,296); }
  else { const L=v=>clamp(Math.log10(Math.max(v,0.1))+1,0.15,5)/5*280; c.fillStyle=THEME.ink; c.fillText(tx('c.cmp'),px,py-14,296);
    [[tx('c.form'),FORM,THEME.good],[tx('c.tol'),TOL,THEME.gold],[tx('c.now'),r.A,THEME.force]].forEach(([k,v,col],i)=>{ const y=py+12+i*62; c.fillStyle=col; c.fillRect(px,y,L(v)*(i===2?g:1),24); c.fillStyle=THEME.ink; c.fillText(k+': '+fmt(v,1)+' t/ha',px,y+40,296); });
    c.fillStyle=THEME.muted; c.fillText(tx('c.log'),px,py+196,296); }
  readout(c,id==='city'?[tx('v.Cr')+': '+fmt(r.Cr*100,0)+' %',tx('c.run')+': '+fmt(r.run,0)+' m³/ha']:['A = '+fmt(r.A,1)+' t/ha '+tx('c.peryr'),'= '+fmt(r.mm,2)+' mm '+tx('c.peryr')],640,20);
},
problems(p,r0,ex){ const r=this.calc(p,ex);
  const cur={from:true,q:tx('q1',{rain:fmt(r.rain,0),s:fmt(r.sl,0),c:fmt(r.cov,0),P:fmt(r.P,2)}),steps:[`R = 0.0483 × ${fmt(r.rain,0)}^1.61 = ${fmt(r.R,0)};  LS = ${fmt(r.LS,2)};  C = e^(−0.035 × ${fmt(r.cov,0)}) = ${fmt(r.C,3)}`,
    `A = ${fmt(r.R,0)} × 0.03 × ${fmt(r.LS,2)} × ${fmt(r.C,3)} × ${fmt(r.P,2)} = ${fmt(r.A,1)} t/ha`,tx('s1c',{A:fmt(r.A,1),mm:fmt(r.mm,2)})],ans:fmt(r.A,1)+' t/ha · '+fmt(r.mm,2)+' mm'};
  const Cr=pick([0.9,0.5,0.15]), st=pick([20,40,50]), ha=pick([2,5,10]), V=Cr*st/1000*ha*10000;
  const q2={q:tx('q2',{st,ha,cr:Cr}),steps:[tx('s2a'),`V = ${Cr} × ${st/1000} m × ${ha*10000} m² = ${fmt(V,0)} m³`],ans:fmt(V,0)+' m³'};
  const A3=pick([13,26,39,65]), d=pick([20,30]), yrs=d*10/(A3/13);
  const q3={q:tx('q3',{A:A3,d}),steps:[tx('s3a',{A:A3,mm:fmt(A3/13,0)}),tx('s3b',{d,mm:fmt(A3/13,0),y:fmt(yrs,0)})],ans:tx('a3',{y:fmt(yrs,0)})};
  const ha4=pick([10,20,50]), cs=pick([100,150,200]), co2=ha4*cs*44/12;
  const q4={q:tx('q4',{ha:ha4,c:cs}),steps:[`${tx('c.carbon')} = ${ha4} × ${cs} = ${fmt(ha4*cs,0)} t C`,`CO₂ = ${fmt(ha4*cs,0)} × 44 ÷ 12 = ${fmt(co2,0)} t`],ans:fmt(co2,0)+' t CO₂'};
  return [cur,q2,q3,q4];
},
// "800 mm of rain", "4% slope" / "slope of 12 %", "30% cover" / "green cover 20%" / "only 30% cover left"
parse(q,nums,setP,x){ const used=[];
  const rn=q.match(/(\d+(?:\.\d+)?)\s*mm/); if(rn){ setP('rain',+rn[1]); used.push(+rn[1]); }
  const sl=q.match(/(\d+(?:\.\d+)?)\s*%\s*(slope|gradient|steep)/)||q.match(/(slope|gradient)\D{0,10}?(\d+(?:\.\d+)?)\s*%/); if(sl){ const v=+(sl[2]&&/\d/.test(sl[2])?sl[2]:sl[1]); setP('slope',v); used.push(v); }
  const cv=q.match(/(\d+(?:\.\d+)?)\s*%\s*(?:[a-z-]+\s+){0,3}?(cover|green|trees|forest|plants|vegetation|residue)/)||q.match(/(cover|green|vegetation)\D{0,12}?(\d+(?:\.\d+)?)\s*%/);
  if(cv){ const v=+(/\d/.test(cv[1])?cv[1]:cv[2]); setP('cover',v); used.push(v); }
  nums.forEach(n=>{ if(used.includes(n.v)) n.kind='used'; }); },
tests:[
  ["en","soil erosion on a farm field: 800 mm of rain a year, 4% slope, 30% crop residue cover","farm",{"rain":800,"slope":4,"cover":30}],
  ["en","deforestation on a hillside: 2000 mm of rain, slope of 12%, only 30% forest cover left","forest",{"rain":2000,"slope":12,"cover":30}],
  ["en","urbanization: a city with 20% green cover, 1000 mm rain a year, 2% slope: how much stormwater runoff?","city",{"cover":20,"rain":1000,"slope":2}],
  ["en","terrace farming in the hills: 1500 mm rain, 25% slope, 40% plant cover","terrace",{"rain":1500,"slope":25,"cover":40}],
  ["en","now double the cover","terrace",{"cover":80}],
  ["en","soil loss on a bare field after ploughing, 0% cover, 1200 mm rain","farm",{"cover":0,"rain":1200}]
],
i18n:{
 en:{
  "name":"Land Use: Farming, Cities, Deforestation & Soil Loss",
  "fsub":"A = soil lost (tonnes per hectare per year), R = rain erosivity (from yearly rain), K = how easily the soil erodes (0.03 for loam), LS = slope length and steepness, C = cover (plants, crop residue, forest), P = conservation practice (1 = none, ≈ 0.15 for terraces). This is the Universal Soil Loss Equation (USLE).",
  "idea":"How we use land changes where rainwater goes. Plants, crop residue and forest floor shield the soil and let water soak in. Bare, steep or paved land sheds water fast: on fields and cleared hillsides that runoff carries topsoil away, much faster than new soil forms; in cities it rushes into drains and can flood streets. Cover crops, terraces, contour farming and green spaces slow the water down.",
  "p.rain":"yearly rainfall","p.slope":"slope","p.cover":"ground cover (plants)",
  "ex.farm":"🌾 Soil erosion on a farm field","ex.forest":"🪓 Deforestation on a hillside","ex.city":"🏙️ Urbanization & stormwater","ex.terrace":"⛰️ Terrace farming in the hills",
  "v.A":"soil lost A","v.mm":"topsoil lost per year","v.years":"until 20 cm of topsoil is gone","v.bare":"if the ground were bare","v.Cr":"rain that runs off","v.run":"runoff per hectare per year","v.soak":"soaks in per hectare per year",
  "v.ok":"about what soil can rebuild","v.tol":"within the tolerable limit","v.bad":"too fast: soil is being lost","v.never":"practically never",
  "t1":"With {rain} mm of rain a year on a {s} % slope with {c} % cover, this land loses about {A} t of soil per hectare a year, {mm} mm of topsoil: 20 cm would be gone in about {y} years. Bare, it would lose {bare} t/ha. About {cr} % of the rain runs off.",
  "t1.city":"With {c} % green cover and {rain} mm of rain a year, about {cr} % of the rain runs off the roofs and roads: {run} m³ per hectare each year goes to the drains, and only {soak} m³ soaks in to refill groundwater.",
  "t2.farm":"Why cover matters: a raindrop hitting bare soil splashes grains loose, and the runoff carries them away. Crop residue or a cover crop takes the hit and slows the water: here cover cuts the loss from {bare} to {A} t/ha.",
  "t3.farm":"Ask: soil forms at only about 1 t per hectare a year (roughly 1 cm per century). What happens to a field that loses 20 t a year for 50 years?",
  "t4.farm":"In the 1930s Dust Bowl, ploughed and drought-hit prairies in the USA lost huge amounts of topsoil to wind. Today no-till farming, cover crops and contour ploughing are used from Iowa to Punjab to keep soil in place.",
  "t2.forest":"Trees, roots and leaf litter hold the soil and let rain soak in slowly. After clearing, the same rain runs off: loss jumps toward {bare} t/ha, streams turn muddy and landslides become more likely on steep slopes.",
  "t3.forest":"Ask: why do rivers below cleared hills flood faster and carry more mud after heavy rain? (Less water soaks in, so more reaches the river at once.)",
  "t4.forest":"The world lost about 10 million hectares of forest a year in 2015–2020, mostly in the tropics, as land was turned into farms and pasture (FAO). Clearing also releases the carbon stored in trees (see Carbon & Nitrogen Cycles).",
  "t2.city":"Roofs, roads and parking lots are impervious: water cannot soak in. More runoff, arriving faster, means flash floods and polluted streams, while the ground below gets less water (see Water Pollution).",
  "t3.city":"Ask: what could a school do to make its grounds soak up more rain? (Rain gardens, trees, permeable paving, collecting roof water.)",
  "t4.city":"Cities such as Chennai and Houston have seen floods made worse by building over wetlands and lakes. Rainwater harvesting, compulsory for new buildings in Chennai since 2003, and green roofs help water soak in.",
  "t2.terrace":"Terraces cut a long steep slope into short flat steps, so water stops and soaks in on each step. In the equation that is P ≈ 0.15: it cuts the loss to {A} t/ha.",
  "t3.terrace":"Ask: why do farmers in the hills build terraces instead of ploughing straight down the slope? (Each step holds water and soil; ploughing up and down makes channels for runoff.)",
  "t4.terrace":"Terraced rice fields in the Himalayas, the Western Ghats and the Philippines have held their soil for centuries. On gentler land, contour ploughing and strips of grass do the same job.",
  "q1":"On the board: {rain} mm of rain a year, a {s} % slope, {c} % ground cover and P = {P}. Use the USLE to find the soil lost per hectare per year.",
  "s1c":"Depth: {A} t/ha ÷ 13 t per mm = {mm} mm a year",
  "q2":"A {st} mm storm falls on {ha} ha of land with a runoff coefficient of {cr}. How much water runs off?",
  "s2a":"V = runoff coefficient × rain depth × area (1 ha = 10 000 m²)",
  "q3":"A field loses {A} t of soil per hectare a year. Soil weighs about 1.3 t/m³, so 13 t/ha is 1 mm. How long until {d} cm of topsoil is gone?",
  "s3a":"{A} t/ha ÷ 13 = {mm} mm a year","s3b":"{d} cm = {d}0 mm; {d}0 ÷ {mm} = {y} years","a3":"about {y} years",
  "q4":"A farm clears {ha} ha of tropical forest that stores about {c} t of carbon per hectare in its trees. If it is all burned, how much CO₂ is released? (CO₂ = C × 44 ÷ 12)",
  "c.river":"muddy stream","c.drain":"storm drain → river","c.cmp":"soil, t per ha per year","c.form":"new soil forms","c.tol":"tolerable limit","c.now":"lost here","c.log":"bars on a log scale (× 10 per step)",
  "c.yearw":"rain per ha a year: {v} m³","c.run":"runs off","c.soak":"soaks in","c.perha":"1 mm on 1 ha = 10 m³","c.peryr":"per year","c.yrs":"years","c.carbon":"carbon"
 }
},
kw:{
  en:{law:["land use","soil erosion","soil loss","deforestation","urbanization","urbanisation","impervious","topsoil","cover crop","stormwater","terrace farming","usle","universal soil loss"],
    ex:{farm:["farm","field","plough","plow","crop","tillage","dust bowl","no-till","residue"],forest:["deforest","forest","hillside","logging","cleared","slash and burn","trees cut"],
      city:["city","urban","town","paved","concrete","stormwater","storm drain","parking"],terrace:["terrace","terrace farming","terraced","in the hills","hill farm","contour","step farm","rice terraces"]},
    param:{rain:["rain","rainfall"],slope:["slope"],cover:["cover","vegetation"]}}
}
});
})(window.TB);
