// The Ozone Layer: UV, CFCs & Recovery — STEM Arcade Teacher Board topic (English only). One file = one topic: scene, numbers, talk points,
// problems and prompt parsing. Brief: tools/briefs/EARTH_BRIEF.md. Run tools/teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='ozone', tx=TB.tr(ID);
// Clear-sky UV index ≈ 12.5 × μ^2.42 × (Ω ÷ 300 DU)^−1.23, μ = sin(Sun's elevation) (Madronich 2007, an analytic fit to radiative-transfer models).
// UV index 1 = 0.025 W/m² of sunburn-weighted UV; a minimal sunburn dose for fair skin (type II) is about 250 J/m², so t ≈ 10 000 ÷ UVI s ≈ 167 ÷ UVI min.
// 1 Dobson unit = a 0.01 mm layer of pure ozone at 0 °C and 1 atm. One chlorine atom can destroy about 100 000 ozone molecules (US EPA).
// Chlorine curve: a schematic of the WMO/UNEP ozone assessments (rise from the 1960s, peak in the late 1990s, back to 1980 levels over
// Antarctica around 2066). Ozone hole = total ozone below 220 DU.
const TAU=Math.PI*2, RAD=Math.PI/180;
const CL=[[1960,0.25],[1970,0.38],[1980,0.6],[1990,0.9],[1997,1],[2010,0.93],[2020,0.86],[2040,0.73],[2066,0.6],[2080,0.55]];
const chl=y=>{ for(let i=1;i<CL.length;i++) if(y<=CL[i][0]){ const [a,u]=CL[i-1],[b,v]=CL[i]; return u+(v-u)*clamp((y-a)/(b-a),0,1); } return CL[CL.length-1][1]; };
const stage=y=>y<1980?'pre':y<1987?'grow':y<2000?'peak':y<2066?'heal':'back';
function mol(c,x,y,n,col){ c.fillStyle=col; for(let i=0;i<n;i++){ c.beginPath(); c.arc(x+(i-(n-1)/2)*13,y+(i===1&&n===3?-6:0),8,0,TAU); c.fill(); } }
TB.topic({
id:ID, subj:'earth', ord:23, enOnly:true, short:'UVI ≈ 12.5 μ^2.42 (Ω ÷ 300)^−1.23',
hint:['angle'],
route:[{kw:'oz',s:16}],
formula:'UVI ≈ 12.5 × (sin h)<sup>2.42</sup> × (Ω ÷ 300 DU)<sup>−1.23</sup>',
params:{ DU:{l:'p.DU',u:'DU',min:100,max:500,step:5}, el:{l:'p.el',u:'°',min:5,max:90,step:1,kind:'angle'}, yr:{l:'p.yr',u:'',min:1960,max:2080,step:1} },
examples:[
  {id:'uv',set:{DU:290,el:70,yr:2026}},
  {id:'chapman',set:{DU:300,el:50,yr:2026}},
  {id:'cfc',set:{DU:250,el:40,yr:1995}},
  {id:'hole',set:{DU:200,el:20,yr:2000}}
],
calc(p){ const DU=clamp(+p.DU||300,50,700), el=clamp(+p.el||0,0,90), yr=clamp(Math.round(+p.yr||2026),1900,2100);
  const mu=Math.sin(el*RAD), uvi=12.5*Math.pow(mu,2.42)*Math.pow(DU/300,-1.23), burn=uvi>0.05?166.7/uvi:Infinity, cl=chl(yr);
  return {DU,el,yr,mu,uvi,burn,mm:DU/100,cl,st:stage(yr),hole:DU<220,left:Math.max(0,2066-yr)}; },
vals(p,r,ex){ return [[tx('p.DU'),fmt(r.DU)+' DU = '+fmt(r.mm,2)+' mm'],[tx('p.el'),fmt(r.el)+'°'],[tx('v.uvi'),fmt(r.uvi,1)+' · '+tx('lv.'+lev(r.uvi))],
  [tx('v.burn'),r.burn>600?tx('v.long'):fmt(r.burn,0)+' min'],[tx('p.yr'),String(r.yr)],[tx('v.cl'),fmt(r.cl*100,0)+' %'],[tx('v.st'),tx('st.'+r.st)],[tx('v.hole'),tx(r.hole?'yes':'no')]]; },
simple(p,r,ex){ const DU=fmt(r.DU), mm=fmt(r.mm,2), el=fmt(r.el), u=fmt(r.uvi,1), lv=tx('lv.'+lev(r.uvi)), id=ex.id, out=[];
  const burn=r.burn>600?`there is <b>no burn risk</b> right now`:`fair skin can burn in about <b>${fmt(r.burn,0)} minutes</b>`;
  out.push({uv:`A day at the beach: the Sun is ${el}° above the horizon, and the ozone overhead is ${DU} DU (Dobson units).`,
    chapman:`High in the sky, 15–35 km up, the ozone layer is ${DU} DU thick (Dobson units), with the Sun ${el}° high.`,
    cfc:`It is ${r.yr}. Chlorine from old fridge and spray gases (CFCs) has drifted high into the sky, and the ozone is down to ${DU} DU.`,
    hole:`It is spring over Antarctica in ${r.yr}. The ozone overhead is ${DU} DU, and the Sun is only ${el}° high.`}[id]);
  out.push({uv:`<b>Ozone</b> is a gas high in the sky that soaks up harmful <b>UV</b> (ultraviolet) sunlight. Less ozone, or a higher Sun, lets more UV reach us.`,
    chapman:`Strong UV splits oxygen, and the pieces join oxygen to make <b>ozone</b>. Ozone then soaks up UV and splits again. Made and broken all the time, it stays balanced.`,
    cfc:`Each chlorine atom breaks ozone again and again without being used up: one atom can destroy about <b>100,000</b> ozone molecules.`,
    hole:`In the cold, dark polar winter, icy clouds help chlorine destroy ozone fast when spring sunlight returns: an <b>ozone hole</b> opens.`}[id]);
  out.push(`${DU} DU means all the ozone, squashed down to the ground, would be a layer only ${mm} mm thick! With the Sun ${el}° high, the UV index is about <b>${u}</b> (${lv}): ${burn}.`);
  out.push(id==='uv'||id==='chapman'?(r.uvi>=3?`Safety: at UV index 3 or more, use shade at midday, a hat, sunglasses and sunscreen (SPF 30 or more).`:`At this low UV index, a little sun is fine and even helps your body make vitamin D.`)
    :`${r.hole?`Below 220 DU counts as an ozone <b>hole</b>, and ${DU} is below that.`:`An ozone hole means below 220 DU; ${DU} is not that low.`} In ${r.yr} chlorine was ${fmt(r.cl*100,0)} % of its peak: ${tx('st.'+r.st)}. A world treaty (the Montreal Protocol, 1987) banned CFCs.`);
  out.push(`Try it: ${id==='uv'||id==='chapman'?'lower the ozone slider and watch the UV index rise':'move the year slider and watch the chlorine level fall after 2000'}.`);
  return out; },
talk(p,r,ex){ return [tx('t1',{DU:fmt(r.DU),mm:fmt(r.mm,2),el:fmt(r.el),u:fmt(r.uvi,1),lv:tx('lv.'+lev(r.uvi)),b:r.burn>600?tx('v.long'):fmt(r.burn,0)+' min',yr:String(r.yr),cl:fmt(r.cl*100,0),st:tx('st.'+r.st)}),
  tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0:t;
  const RO=[tx('c.uvi',{u:fmt(r.uvi,1),lv:tx('lv.'+lev(r.uvi))}),tx('c.du',{d:fmt(r.DU),mm:fmt(r.mm,2)}),tx('c.yr',{y:String(r.yr),c:fmt(r.cl*100,0)})];
  if(id==='uv'){
    sky(c,W,H,'#4aa3e0','#cfeaff'); c.fillStyle='#f3d9a4'; c.fillRect(0,440,W,100); c.fillStyle='#1e88e5'; c.fillRect(0,420,W,24);
    // ozone layer as a band whose thickness follows the Dobson units
    const oy=150, th=clamp(r.DU/10,8,50); c.fillStyle='rgba(129,199,132,0.55)'; c.fillRect(0,oy,W,th); label(c,tx('c.layer',{mm:fmt(r.mm,2)}),130,oy+th/2,THEME.good,12);
    // the Sun at its elevation, rays through the layer to the beach
    const bx=420, by=430, sd=420, sx=bx-sd*Math.cos(r.el*RAD), sy=by-sd*Math.sin(r.el*RAD); const sunx=clamp(sx,40,920), suny=clamp(sy,30,400);
    c.fillStyle='#ffd54f'; c.beginPath(); c.arc(sunx,suny,26,0,TAU); c.fill();
    const ph=fin?0.5:(T*0.6)%1, stop=clamp(1-(r.DU-100)/450,0.1,0.95);
    for(let i=0;i<5;i++){ const ox=(i-2)*26, f=(ph+i/5)%1, x1=sunx+ox, y1=suny, x2=bx+ox, y2=by; c.strokeStyle='rgba(171,71,188,'+(0.25+0.6*stop)+')'; c.lineWidth=3; c.setLineDash([10,8]); c.lineDashOffset=-f*36; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); }
    c.setLineDash([]); c.lineDashOffset=0;
    c.font='34px '+CF; c.textAlign='center'; c.fillText('🏖️',bx-120,470); c.fillText('🏐',bx+90,455+(fin?0:Math.abs(Math.sin(T*3))*-30));
    label(c,tx('c.el',{e:fmt(r.el)}),bx-90,by-40,THEME.gold,13);
    // UV index scale
    const gx=700, gy=200; c.fillStyle=THEME.panel; rr(c,gx-20,gy-40,270,250,12); c.fill();
    const cols=['#4caf50','#4caf50','#4caf50','#ffeb3b','#ffeb3b','#ffeb3b','#ff9800','#ff9800','#f44336','#f44336','#f44336','#9c27b0','#9c27b0','#9c27b0'];
    for(let i=0;i<13;i++){ c.fillStyle=cols[i]; c.globalAlpha=i<r.uvi?1:0.25; c.fillRect(gx+i*18,gy+40-i*3,15,20+i*3+60); } c.globalAlpha=1;
    c.fillStyle=THEME.ink; c.font='800 16px '+CF; c.textAlign='left'; c.fillText(tx('c.uvi',{u:fmt(r.uvi,1),lv:tx('lv.'+lev(r.uvi))}),gx,gy-12,240);
    c.font='700 13px '+CF; c.fillText(tx('c.burn',{b:r.burn>600?tx('v.long'):fmt(r.burn,0)}),gx,gy+150,240); c.fillText(tx('c.tip.'+lev(r.uvi)),gx,gy+174,240);
    readout(c,[tx('c.du',{d:fmt(r.DU),mm:fmt(r.mm,2)}),tx('c.yr',{y:String(r.yr),c:fmt(r.cl*100,0)})],680,440); return;
  } else if(id==='chapman'){
    sky(c,W,H,'#0b1240','#24407a'); c.fillStyle='rgba(129,199,132,0.18)'; c.fillRect(0,170,W,220);
    label(c,tx('c.strat'),120,190,THEME.good,12);
    const ang=(90-r.el)*RAD; // UV comes in at the Sun's angle
    const steps=[{x:170,k:'c.s1',a:[2,'#4fc3f7'],b:[1,'#4fc3f7']},{x:480,k:'c.s2',a:[1,'#4fc3f7'],b:[3,'#81c784']},{x:790,k:'c.s3',a:[3,'#81c784'],b:[2,'#4fc3f7']}];
    const ph=fin?1:((T*0.35)%1.4)/1.2;
    steps.forEach((s,i)=>{ const f=clamp(ph*1.2-i*0.1,0,1);
      if(i!==1){ const L=150, x0=s.x+L*Math.sin(ang)*-1, y0=80; arrow(c,x0,y0,x0+(s.x-x0)*f,y0+(250-y0)*f,'#ce93d8',null,4); label(c,i===0?'UV-C':'UV-B',x0,y0-14,THEME.force,12); }
      mol(c,s.x,280,s.a[0],s.a[1]); if(i===1) mol(c,s.x+40,280,2,'#4fc3f7');
      arrow(c,s.x,310,s.x,340,'#ffffff',null,3); c.globalAlpha=0.3+0.7*f; mol(c,s.x,370,s.b[0],s.b[1]); if(i!==1) mol(c,s.x+40,370,1,'#4fc3f7'); c.globalAlpha=1;
      label(c,tx(s.k),s.x,430,THEME.ink,13); });
    c.fillStyle='#eef1ff'; c.font='800 15px '+CF; c.textAlign='center'; c.fillText('O₂ + UV → O + O',170,470,300); c.fillText('O + O₂ → O₃',480,470,300); c.fillText('O₃ + UV → O₂ + O',790,470,300);
    // more ozone (higher DU) = more green molecules floating; chlorine dots from the year's level
    const nO3=Math.round(clamp(r.DU/25,4,20)), nCl=Math.round(r.cl*8);
    for(let i=0;i<nO3;i++){ const x=(i*97+(fin?0:T*20))%W, y=200+(i*53)%40; mol(c,x,y,3,'rgba(129,199,132,0.55)'); }
    for(let i=0;i<nCl;i++){ c.fillStyle='#ffeb3b'; const x=(i*131+(fin?0:T*35))%W; c.beginPath(); c.arc(x,385-(i%3)*12,5,0,TAU); c.fill(); }
    label(c,tx('c.cldots',{n:nCl}),780,515,THEME.gold,12);
  } else if(id==='cfc'){
    sky(c,W,H,'#0e1a4a','#7fb3e0'); c.fillStyle='#8bc34a'; c.fillRect(0,480,W,60);
    c.fillStyle='rgba(129,199,132,0.4)'; c.fillRect(0,70,W,clamp(r.DU/8,12,60)); label(c,tx('c.layer',{mm:fmt(r.mm,2)}),150,92,THEME.good,12);
    // old fridge and spray can releasing CFC molecules that drift up for years
    c.fillStyle='#eceff1'; rr(c,60,330,90,150,8); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=2; c.beginPath(); c.moveTo(60,390); c.lineTo(150,390); c.stroke(); label(c,tx('c.fridge'),105,310,THEME.ink,12);
    const nC=Math.round(4+r.cl*10); for(let i=0;i<nC;i++){ const f=fin?(i/nC):((T*0.12+i/nC)%1), x=120+i*14+Math.sin(f*8+i)*14, y=470-f*360; c.fillStyle='#bdbdbd'; c.beginPath(); c.arc(x,y,5,0,TAU); c.fill(); c.fillStyle='#ffeb3b'; c.beginPath(); c.arc(x+6,y-3,3,0,TAU); c.fill(); }
    label(c,tx('c.drift'),300,260,THEME.ink,12);
    // the chlorine cycle in the stratosphere
    const cx=640, cy=230, R=110, a=fin?0:T*1.2; c.strokeStyle='rgba(255,235,59,0.6)'; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,R,0,TAU); c.stroke();
    const px=cx+R*Math.cos(a), py=cy+R*Math.sin(a); c.fillStyle='#ffeb3b'; c.beginPath(); c.arc(px,py,10,0,TAU); c.fill();
    c.fillStyle='#eef1ff'; c.font='800 14px '+CF; c.textAlign='center'; c.fillText('Cl + O₃ → ClO + O₂',cx,cy-R-14,300); c.fillText('ClO + O → Cl + O₂',cx,cy+R+26,300);
    const killed=fin?100000:Math.floor(((T*0.25)%1)*100000); label(c,tx('c.count',{n:fmt(killed,0)}),cx,cy,THEME.gold,14);
    label(c,tx('st.'+r.st),cx,cy+R+62,THEME.force,13);
  } else { // the Antarctic ozone hole and the recovery timeline
    sky(c,W,H,'#050a24','#0d1640'); const gx=230, gy=250, R=170;
    c.fillStyle='#1565c0'; c.beginPath(); c.arc(gx,gy,R,0,TAU); c.fill(); c.fillStyle='#eceff1'; c.beginPath(); c.ellipse(gx,gy,70,60,0.3,0,TAU); c.fill();
    c.fillStyle='#8d6e63'; c.beginPath(); c.ellipse(gx+120,gy-80,40,25,0.6,0,TAU); c.ellipse(gx-120,gy+90,30,40,-0.4,0,TAU); c.fill();
    const hsz=clamp((r.cl-0.55)/0.45,0,1)*120*(r.DU<220?1:0.6)+(r.DU<220?20:0), pul=fin?1:1+0.05*Math.sin(T*2);
    if(hsz>2){ const g=c.createRadialGradient(gx,gy,0,gx,gy,hsz*pul); g.addColorStop(0,'rgba(156,39,176,0.85)'); g.addColorStop(1,'rgba(156,39,176,0)'); c.fillStyle=g; c.beginPath(); c.arc(gx,gy,hsz*pul,0,TAU); c.fill(); }
    c.strokeStyle='rgba(255,255,255,0.25)'; c.lineWidth=1; for(let k=1;k<=3;k++){ c.beginPath(); c.arc(gx,gy,k*55,0,TAU); c.stroke(); }
    label(c,tx('c.ant'),gx,gy+R+22,THEME.ink,12); label(c,tx(r.hole?'c.holeyes':'c.holeno',{d:fmt(r.DU)}),gx,gy-R-20,r.hole?THEME.force:THEME.good,13);
    // timeline of ozone-destroying chlorine
    const tx0=470, ty0=120, tw=460, th=300, X=y=>tx0+(y-1960)/120*tw, Y=v=>ty0+th-v*th*0.9;
    c.fillStyle=THEME.panel; rr(c,tx0-14,ty0-40,tw+28,th+90,12); c.fill();
    c.strokeStyle=THEME.grid; [1980,2000,2020,2040,2060,2080].forEach(y=>{ c.beginPath(); c.moveTo(X(y),ty0); c.lineTo(X(y),ty0+th); c.stroke(); });
    c.strokeStyle=THEME.muted; c.setLineDash([5,5]); c.beginPath(); c.moveTo(X(1960),Y(0.6)); c.lineTo(X(2080),Y(0.6)); c.stroke(); c.setLineDash([]);
    const n=fin?1:clamp((T%7)/5,0.1,1); c.strokeStyle='#ffeb3b'; c.lineWidth=3; c.beginPath(); for(let y=1960;y<=1960+120*n;y+=2){ const x=X(y), v=Y(chl(y)); y===1960?c.moveTo(x,v):c.lineTo(x,v); } c.stroke();
    c.strokeStyle=THEME.force; c.lineWidth=2; c.beginPath(); c.moveTo(X(r.yr),ty0); c.lineTo(X(r.yr),ty0+th); c.stroke(); c.fillStyle=THEME.force; c.beginPath(); c.arc(X(r.yr),Y(r.cl),7,0,TAU); c.fill();
    c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='left'; c.fillText(tx('c.tl'),tx0,ty0-16,tw);
    c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; [1960,1980,2000,2020,2040,2060,2080].forEach(y=>c.fillText(String(y),X(y),ty0+th+18));
    c.fillText(tx('c.l1980'),X(2020),Y(0.6)-8,200); label(c,'1987: '+tx('c.mp'),X(1987)+60,ty0+th+40,THEME.good,12);
    readout(c,RO,16,462); return;
  }
  readout(c,RO,id==='chapman'?330:640,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{DU:fmt(r.DU),el:fmt(r.el)}),
    steps:[`μ = sin ${fmt(r.el)}° = ${fmt(r.mu,3)}`,`UVI ≈ 12.5 × ${fmt(r.mu,3)}^2.42 × (${fmt(r.DU)} ÷ 300)^−1.23 = ${fmt(r.uvi,1)}`,
      r.burn>600?tx('v.long'):`t ≈ 167 ÷ ${fmt(r.uvi,1)} = ${fmt(r.burn,0)} min`,`${fmt(r.DU)} DU × 0.01 mm = ${fmt(r.mm,2)} mm`],
    ans:tx('a1',{u:fmt(r.uvi,1),b:r.burn>600?tx('v.long'):fmt(r.burn,0)+' min',mm:fmt(r.mm,2)})};
  const D=pick([120,180,220,250,300,350,420]);
  const q2={q:tx('q2',{d:D}),steps:['1 DU = 0.01 mm',`${D} × 0.01 mm = ${fmt(D/100,2)} mm`,tx(D<220?'s2h':'s2n')],ans:fmt(D/100,2)+' mm'};
  const U=pick([4,5,6,8,10,12]), b=166.7/U, spf=pick([15,30,50]);
  const q3={q:tx('q3',{u:U,s:spf}),steps:[`t ≈ 167 ÷ ${U} = ${fmt(b,0)} min`,tx('s3b',{b:fmt(b,0),s:spf,t:fmt(b*spf/60,1)}),tx('s3c')],ans:tx('a3',{b:fmt(b,0)})};
  const N=pick([5,20,50,200,1000]);
  const q4={q:tx('q4',{n:N}),steps:[tx('s4a'),`${N} × 100 000 = ${fmt(N*1e5,0)}`],ans:fmt(N*1e5,0)};
  return [cur,q2,q3,q4];
},
// "290 DU" / "290 dobson units" → total ozone; "70°" → Sun's elevation; a year 1960–2080 → year
parse(q,nums,setP,x){
  const use=v=>{ const n=nums.find(n=>n.kind!=='used'&&Math.abs(n.v-v)<1e-9); if(n) n.kind='used'; };
  let m=q.match(/(\d+(?:\.\d+)?)\s*(?:du\b|dobson)/); if(m){ setP('DU',+m[1]); use(+m[1]); }
  nums.forEach(n=>{ if(n.kind==='angle'){ setP('el',n.v); n.kind='used'; } });
  m=q.match(/\b(19[6-9]\d|20[0-8]\d)\b/); if(m){ setP('yr',+m[1]); use(+m[1]); } },
tests:[
  ["en","uv index at the beach: the sun is 70° high and the ozone is 290 dobson units","uv",{"el":70,"DU":290}],
  ["en","chapman cycle: how uv light makes and breaks ozone, 300 du","chapman",{"DU":300}],
  ["en","ozone-depleting cfcs from an old fridge: one chlorine atom, the year 1995","cfc",{"yr":1995}],
  ["en","antarctic ozone hole in 2000 and its recovery after the montreal protocol","hole",{"yr":2000}],
  ["en","now double the dobson units","hole",{"DU":400}]
],
i18n:{
 en:{
  "name":"The Ozone Layer: UV, CFCs & Recovery",
  "fsub":"UVI = UV index (sunburn strength of sunlight), h = the Sun's height above the horizon, Ω = total ozone in Dobson units (1 DU = a 0.01 mm layer of pure ozone at the ground). Less ozone or a higher Sun → more UV",
  "idea":"About 90 % of Earth's ozone (O₃) sits in the stratosphere, 15–35 km up. It is made and broken by ultraviolet light all the time, and this absorbs most of the Sun's harmful UV. Chlorine from CFCs speeds up the breaking, which thinned the layer and opened a hole over Antarctica each spring. After the Montreal Protocol banned CFCs, the layer is slowly healing.",
  "p.DU":"total ozone Ω","p.el":"Sun's height above the horizon","p.yr":"year",
  "ex.uv":"☀️ UV index at the beach","ex.chapman":"⚗️ How ozone is made & broken","ex.cfc":"🧊 CFCs and chlorine's chain reaction","ex.hole":"🐧 The ozone hole & recovery",
  "v.uvi":"UV index (clear sky)","v.burn":"time to sunburn, fair skin","v.long":"no burn risk now","v.cl":"ozone-destroying chlorine (vs the peak)","v.st":"stage","v.hole":"ozone hole (below 220 DU)?",
  "yes":"yes","no":"no",
  "lv.low":"low","lv.mod":"moderate","lv.high":"high","lv.vhigh":"very high","lv.ext":"extreme",
  "st.pre":"before the ozone hole","st.grow":"ozone hole growing","st.peak":"chlorine near its peak","st.heal":"slowly healing","st.back":"back near 1980 levels (projected)",
  "t1":"With {DU} DU of ozone (a layer only {mm} mm thick if brought to the ground) and the Sun {el}° high, the UV index is about {u} ({lv}): fair skin burns in about {b}. In {yr} the stratosphere held {cl} % of its peak chlorine: {st}.",
  "t2.uv":"Why the Sun's height matters: when the Sun is high (around noon, in summer, in the tropics) its light crosses less air and ozone, so more UV-B reaches the ground. That is why the UV index in Chennai or Miami can reach 11–12+, but is low in winter at high latitudes.",
  "t3.uv":"Ask: at what time of day is UV strongest, and why can you still burn on a cloudy day or on snow? (Thin clouds let most UV through; snow reflects it.)",
  "t4.uv":"Staying safe: at UV index 3 or more, use shade around midday, a hat, sunglasses and broad-spectrum sunscreen of SPF 30 or more, and reapply it every 2 hours and after swimming. UV also gives us vitamin D, so a little sun is healthy.",
  "t2.chapman":"The Chapman cycle: strong UV-C splits oxygen (O₂) into two oxygen atoms; each atom joins an O₂ to make ozone (O₃). Ozone then absorbs UV-B and splits back into O₂ and O. Each step turns harmful UV into heat, which is why the stratosphere gets warmer with height.",
  "t3.chapman":"Ask: if ozone is broken by UV all the time, why does the layer not disappear? (It is made again just as fast, so the amount stays balanced until something like chlorine speeds up the breaking.)",
  "t4.chapman":"Ozone near the ground is different: it forms in smog from car and factory exhaust and harms lungs and crops. Good up high, bad nearby. See Earth as a System for the layers of the atmosphere.",
  "t2.cfc":"Why CFCs are dangerous: chlorofluorocarbons from old fridges, air conditioners, foams and sprays do not break down in the lower air. Over a few years they drift up to the stratosphere, where UV frees their chlorine. One chlorine atom is not used up: it can destroy about 100 000 ozone molecules before it is locked away.",
  "t3.cfc":"Ask: why does a catalyst that is not used up make the damage so much worse than an ordinary reaction?",
  "t4.cfc":"What changed: the Montreal Protocol (1987) is the first treaty signed by every country in the world. CFCs were replaced, first by HCFCs and then by HFCs, which do not harm ozone; the Kigali Amendment (2016) is now cutting HFCs too, because they are strong greenhouse gases.",
  "t2.hole":"Why over Antarctica: in the long, dark polar winter the stratosphere gets cold enough (below about −78 °C) for polar stratospheric clouds to form. On their ice crystals chlorine is turned into forms that sunlight breaks open in spring (September–October), destroying ozone very fast.",
  "t3.hole":"Ask: CFCs were mostly released in the northern hemisphere, so why did the biggest hole appear over the South Pole?",
  "t4.hole":"Recovery: the WMO/UNEP scientific assessments expect ozone to return to 1980 values around 2040 for most of the world, around 2045 over the Arctic and around 2066 over Antarctica, if the Montreal Protocol is followed. In the 2000s the hole often grew larger than North America.",
  "q1":"On the board: total ozone is {DU} DU and the Sun is {el}° above the horizon. Find the clear-sky UV index, about how long fair skin takes to burn, and how thick the ozone would be if brought to the ground.",
  "a1":"UVI ≈ {u} · burn in ≈ {b} · {mm} mm",
  "q2":"A satellite measures {d} DU of total ozone. How thick would this ozone be as a pure layer at the ground? Is it an ozone hole?",
  "s2h":"Below 220 DU → counted as an ozone hole","s2n":"220 DU or more → not an ozone hole",
  "q3":"The UV index is {u}. About how long until fair skin burns without protection? What does SPF {s} sunscreen change?",
  "s3b":"Ideal SPF {s} sunscreen (thick layer) makes the dose about {s} × smaller: about {s} × {b} min ≈ {t} h","s3c":"Real use is thinner and rubs off, so reapply every 2 hours and still use shade and a hat",
  "a3":"about {b} min unprotected; sunscreen stretches this but must be reapplied",
  "q4":"In the stratosphere {n} chlorine atoms are freed from CFC molecules. About how many ozone molecules can they destroy?",
  "s4a":"Each chlorine atom is a catalyst: about 100 000 ozone molecules before it is locked away",
  "c.uvi":"UV index {u}: {lv}","c.du":"ozone {d} DU = {mm} mm","c.yr":"{y}: chlorine {c} % of peak","c.layer":"ozone layer ({mm} mm at the ground)","c.el":"Sun {e}° high",
  "c.burn":"fair skin burns in ≈ {b} min","c.tip.low":"low: little protection needed","c.tip.mod":"moderate: shade at midday","c.tip.high":"high: hat, shade, SPF 30+",
  "c.tip.vhigh":"very high: avoid midday sun","c.tip.ext":"extreme: stay in the shade",
  "c.strat":"stratosphere, 15–35 km","c.s1":"UV splits O₂","c.s2":"O joins O₂: ozone","c.s3":"ozone absorbs UV","c.cldots":"chlorine atoms: {n}",
  "c.fridge":"old fridge","c.drift":"CFCs drift up for years","c.count":"ozone destroyed: {n}","c.ant":"Antarctica (South Pole view)",
  "c.holeyes":"{d} DU: ozone hole","c.holeno":"{d} DU: no hole here","c.tl":"ozone-destroying chlorine over time","c.l1980":"1980 level","c.mp":"Montreal Protocol"
 }
},
kw:{
  en:{law:["ozone layer","ozone hole","ozone depletion","dobson","uv index","ultraviolet index","chapman cycle","montreal protocol","sunburn","uv-b","uvb"],
    ex:{uv:["uv index","sunburn","sunscreen","beach","spf"],chapman:["chapman","makes and breaks","oxygen atoms","ozone formation"],cfc:["chlorine atom","cfcs","fridge","aerosol spray","catalyst"],hole:["ozone hole","antarctic","antarctica","recovery","montreal"]},
    param:{DU:["ozone","thickness","dobson"],el:["sun","angle","elevation"],yr:["year"]},
    oz:["dobson","uv index","ultraviolet index","chapman","montreal protocol","ozone depletion","ozone-depleting","ozone depleting","chlorine atom","ozone recovery","sunburn","uv-b","uvb"]}
}
});
// UV index bands (WHO): 0–2 low, 3–5 moderate, 6–7 high, 8–10 very high, 11+ extreme
function lev(u){ return u<2.5?'low':u<5.5?'mod':u<7.5?'high':u<10.5?'vhigh':'ext'; }
})(window.TB);
