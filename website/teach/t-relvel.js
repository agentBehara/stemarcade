// Relative Velocity (v_AB = v_A − v_B) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='relvel', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const IDS=['trains','rain','boat','plane'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'trains';
// screen direction of v_A (radians) and the side v_B turns to, per example
const DIR={trains:[0,-1],rain:[Math.PI/2,-1],boat:[-Math.PI/2,1],plane:[-Math.PI/2,1]};
const TRAIN_L=400, RIVER=100;
TB.topic({
id:ID, subj:'phy', ord:2.1, short:"v_AB = v_A − v_B",
hint:[],
route:[{kw:'rb', s:14}],   // "relative velocity / umbrella / seen from" beat Vectors (boat, crosswind) and Speed-Distance-Time (trains)
formula:'v<sub>AB</sub> = v<sub>A</sub> − v<sub>B</sub> · |v<sub>AB</sub>| = √(v<sub>A</sub>² + v<sub>B</sub>² − 2v<sub>A</sub>v<sub>B</sub>cos θ)',
params:{ vA:{l:'p.vA',u:'m/s',min:0.1,max:300,step:0.1,kind:'speed'}, vB:{l:'p.vB',u:'m/s',min:0,max:300,step:0.1,kind:'speed'},
         th:{l:'p.th',u:'°',min:0,max:180,step:1,kind:'angle'} },
examples:[
  {id:'trains',set:{vA:20,vB:15,th:180}},
  {id:'rain',set:{vA:8,vB:6,th:90}},
  {id:'boat',set:{vA:4,vB:3,th:90}},
  {id:'plane',set:{vA:200,vB:30,th:90}}
],
calc(p){ const th=clamp(+p.th||0,0,180)*RAD, vA=Math.max(+p.vA||0,0), vB=Math.max(+p.vB||0,0);
  const rx=vA-vB*Math.cos(th), ry=vB*Math.sin(th), vr=Math.hypot(rx,ry), phi=vr>1e-9?Math.atan2(ry,rx)/RAD:0;
  return {vr,phi,rx,ry,same:Math.abs(vA-vB),opp:vA+vB}; },
extra(p,r,id){ return id==='trains'?(r.vr>1e-9?TRAIN_L/r.vr:Infinity):id==='boat'?RIVER/Math.max(p.vA,1e-9):Math.abs(r.phi); },
vals(p,r,ex){ const id=idOf(ex), x=this.extra(p,r,id);
  return [[tx('v.vr'),fmt(r.vr)+' m/s'],[tx('v.phi'),fmt(r.phi)+'°'],[tx('v.same'),fmt(r.same)+' m/s'],[tx('v.opp'),fmt(r.opp)+' m/s'],
    [tx('x.'+id),id==='trains'||id==='boat'?(isFinite(x)?fmt(x)+' s':tx('c.never')):fmt(x)+'°']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=idOf(ex), x=this.extra(p,r,id), vA=fmt(p.vA), vB=fmt(p.vB), vr=fmt(r.vr), th=+p.th, out=[], pr=s=>+String(s).replace(/,/g,''), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const ang=th>179.5?S('aOpp'):th<0.5?S('aSame'):Math.abs(th-90)<0.5?S('aRight'):S('aDeg',{th:fmt(th)});
  const ph=fmt(Math.abs(r.phi)), v={vA,vB,vr,ang,big:fmt(Math.max(p.vA,p.vB)),small:fmt(Math.min(p.vA,p.vB)),rx:fmt(r.rx),ry:fmt(r.ry),ph,x:fmt(x)};
  out.push(S({trains:'trains',rain:'rain',boat:'boat',plane:'plane'}[id],v));
  out.push(S('idea'));
  if(th<0.5) out.push(S('same',v)+(r.vr<1e-9?' '+S('still'):''));
  else if(th>179.5) out.push(S('opp',v));
  else if(Math.abs(th-90)<0.5) out.push(S('right',v));
  else out.push(S('other',v));
  if(id==='trains') out.push(isFinite(x)?S('trains2',Object.assign({eq:Math.abs(400/pr(vr)-pr(fmt(x)))<1e-9?'=':'≈'},v)):S('trainsNever'));
  else if(Math.abs(r.phi)<0.5) out.push(S({rain:'rain0',boat:'boat0',plane:'plane0'}[id],v));
  else if(id==='rain') out.push(S('rainS',v));
  else if(id==='boat') out.push(S('boatS',Object.assign({eq:Math.abs(100/pr(vA)-pr(fmt(x)))<1e-9?'=':'≈'},v)));
  else out.push(S('planeS',v));
  const wi=id==='rain'?(p.vA>10?'wiRain':p.vB>70?'wiCar':''):id==='boat'?(p.vA>30||p.vB>10?'wiBoat':''):id==='trains'?(Math.max(p.vA,p.vB)>170?'wiTrain':''):(p.vB>100?'wiWind':p.vA<60?'wiPlane':'');
  if(wi) out.push(S('whatif',{wi:S(wi)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const id=idOf(ex), x=this.extra(p,r,id);
  return [tx('t1',{vA:fmt(p.vA),vB:fmt(p.vB),th:fmt(p.th),vr:fmt(r.vr)}), tx('t2',{phi:fmt(r.phi)}),
    tx('t3',{d:fmt(r.same),s:fmt(r.opp)}), tx(id==='trains'&&!isFinite(x)?'t4.never':'t4.'+id,{t:fmt(x),phi:fmt(Math.abs(r.phi)),vr:fmt(r.vr)})]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink, tt=done?1.2:t, [aA,sg]=DIR[id], th=clamp(+p.th||0,0,180)*RAD, aB=aA+sg*th;
  const A=[Math.cos(aA)*p.vA,Math.sin(aA)*p.vA], B=[Math.cos(aB)*p.vB,Math.sin(aB)*p.vB], R=[A[0]-B[0],A[1]-B[1]];
  const vm=Math.max(p.vA,p.vB,r.vr,1e-9), ps=v=>v/vm;   // speeds as a fraction of the largest
  // ---- scene (left, x 0..600) ----
  if(id==='rain') sky(c,W,H,'#78909c','#b0bec5'); else if(id==='plane') sky(c,W,H,'#81d4fa','#e1f5fe'); else if(id==='boat') sky(c,W,H,'#a5d6a7','#81c784'); else sky(c,W,H);
  c.save(); c.beginPath(); c.rect(0,0,600,H); c.clip();
  if(id==='trains'){
    c.fillStyle='#8d6e63'; [250,370].forEach(y=>{ c.fillRect(0,y+30,600,6); for(let x=0;x<600;x+=24) c.fillRect(x,y+36,12,6); });
    [[A[0],250,'#1565c0','A'],[B[0],370,'#c62828','B']].forEach(([vx,y,col,nm])=>{ const s=ps(Math.abs(vx))*150*Math.sign(vx);
      const x0=((300+s*tt)%900+900)%900-150; for(let k=0;k<3;k++){ c.fillStyle=col; rr(c,x0+k*64-90,y-10,58,38,6); c.fill(); c.fillStyle='#e3f2fd'; c.fillRect(x0+k*64-82,y-2,16,12); c.fillRect(x0+k*64-60,y-2,16,12); }
      label(c,nm,Math.min(Math.max(x0,30),570),y-28,col,15); });
    label(c,tx('c.seen',{v:fmt(r.vr)}),300,470,THEME.vel,16);
  } else if(id==='rain'){
    c.fillStyle='#546e7a'; c.fillRect(0,420,600,120); c.fillStyle='#eceff1'; const sh=(ps(p.vB)*240*tt)%80; for(let x=-80;x<680;x+=80) c.fillRect(x-sh,476,40,6);
    for(let k=0;k<3;k++){ const px=((600-ps(p.vB)*240*tt*0.5+k*220)%660+660)%660-30; c.fillStyle='#455a64'; c.fillRect(px,250,8,170); }
    c.fillStyle='#ef6c00'; rr(c,180,330,250,70,16); c.fill(); rr(c,230,285,150,55,14); c.fill(); c.fillStyle='#b3e5fc'; rr(c,245,295,55,38,6); c.fill(); rr(c,310,295,55,38,6); c.fill();
    c.fillStyle='#263238'; [225,385].forEach(x=>{ c.beginPath(); c.arc(x,402,22,0,7); c.fill(); });
    const L=Math.hypot(R[0],R[1])||1, ux=R[0]/L, uy=R[1]/L; c.strokeStyle='rgba(225,245,254,0.9)'; c.lineWidth=2;
    for(let k=0;k<40;k++){ const s=((k*0.137+tt*0.6*Math.max(ps(r.vr),0.2))%1), x0=(k*53)%640-20, y0=(k*97)%300+20, x=x0+ux*s*200, y=y0+uy*s*200; if(y>410) continue; c.beginPath(); c.moveTo(x,y); c.lineTo(x-ux*18,y-uy*18); c.stroke(); }
    label(c,tx('c.streak',{phi:fmt(Math.abs(r.phi))}),300,40,ink,15);
  } else if(id==='boat'){
    c.fillStyle='#1e88e5'; c.fillRect(0,130,600,300); c.fillStyle='#a1887f'; c.fillRect(0,110,600,22); c.fillRect(0,428,600,22);
    c.strokeStyle='rgba(255,255,255,0.5)'; c.lineWidth=2; for(let k=0;k<14;k++){ const x=((k*90+ps(p.vB)*160*tt*sg)%720+720)%720-60, y=160+(k*47)%250; c.beginPath(); c.moveTo(x,y); c.lineTo(x+30,y); c.stroke(); }
    const u=done?0.7:(tt*0.15)%1, bx=300+A[0]/vm*80*u, by=420-u*280, ang=Math.atan2(R[1],R[0]);
    c.save(); c.translate(bx,by); c.rotate(ang+Math.PI/2); c.fillStyle='#ffca28'; c.beginPath(); c.moveTo(0,-26); c.quadraticCurveTo(14,0,10,22); c.lineTo(-10,22); c.quadraticCurveTo(-14,0,0,-26); c.fill(); c.restore();
    c.setLineDash([6,6]); c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(300,420); c.lineTo(300+A[0]/vm*80,140); c.stroke(); c.setLineDash([]);
    label(c,tx('c.head',{phi:fmt(Math.abs(r.phi))}),300,80,ink,15);
  } else {
    c.fillStyle='#8bc34a'; c.fillRect(0,0,600,H); c.globalAlpha=0.6; const sh=(tt*60*Math.max(ps(p.vA),0.15))%120;
    for(let y=-120;y<H+120;y+=120) for(let x=0;x<600;x+=150){ c.fillStyle=((x/150+Math.round(y/120))%2)?'#689f38':'#aed581'; c.fillRect(x,y+sh,148,118); } c.globalAlpha=1;
    c.strokeStyle='rgba(255,255,255,0.85)'; c.lineWidth=3; for(let k=0;k<8;k++){ const x=((k*110+tt*120*ps(p.vB)*sg)%700+700)%700-50, y=60+(k*61)%420; arrow(c,x,y,x+36*sg,y,'rgba(255,255,255,0.85)',null,3); }
    const ang=Math.atan2(R[1],R[0]); c.save(); c.translate(300,300); c.rotate(ang+Math.PI/2); c.fillStyle='#eceff1'; c.strokeStyle='#37474f'; c.lineWidth=2;
    c.beginPath(); c.ellipse(0,0,12,60,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-70,8); c.lineTo(70,8); c.lineTo(10,-12); c.lineTo(-10,-12); c.closePath(); c.fill(); c.stroke(); c.fillRect(-24,46,48,8); c.restore();
    c.setLineDash([6,6]); c.strokeStyle='#263238'; c.lineWidth=2; c.beginPath(); c.moveTo(300,520); c.lineTo(300,60); c.stroke(); c.setLineDash([]);
    label(c,tx('c.head',{phi:fmt(Math.abs(r.phi))}),300,40,ink,15);
  }
  c.restore();
  // ---- velocity triangle (right panel) ----
  const px=610, py=150, pw=340, ph=380; c.fillStyle=THEME.panel; rr(c,px,py,pw,ph,14); c.fill();
  const S=125, ox=px+pw/2-(A[0]+B[0])/2/vm*S*0.5, oy=py+ph/2+20-(A[1]+B[1])/2/vm*S*0.5, grow=done?1:clamp(t/1.5,0.15,1);
  // nearly in line (θ ≈ 0° or 180°): spread the three arrows sideways so none hides another
  const col=Math.abs(Math.sin(th))<0.12, nx=-Math.sin(aA)*(col?30:0), ny=Math.cos(aA)*(col?30:0);
  const ax=ox+A[0]/vm*S-nx, ay=oy+A[1]/vm*S-ny, bx=ox+B[0]/vm*S+nx, by=oy+B[1]/vm*S+ny, ax0=ox-nx, ay0=oy-ny, bx0=ox+nx, by0=oy+ny;
  arrow(c,ax0,ay0,ax0+(ax-ax0)*grow,ay0+(ay-ay0)*grow,'#42a5f5',null,5); arrow(c,bx0,by0,bx0+(bx-bx0)*grow,by0+(by-by0)*grow,'#ef5350',null,5);
  const rx0=col?ox+B[0]/vm*S:bx, ry0=col?oy+B[1]/vm*S:by, rx1=col?ox+A[0]/vm*S:ax, ry1=col?oy+A[1]/vm*S:ay;
  if(r.vr>1e-9&&grow>0.6){ const g2=clamp((grow-0.6)/0.4,0,1); arrow(c,rx0,ry0,rx0+(rx1-rx0)*g2,ry0+(ry1-ry0)*g2,THEME.good,null,5); }
  label(c,'v_A = '+fmt(p.vA),Math.max(Math.min(ax,px+pw-60),px+60),clamp(ay+(ay>=oy?18:-18),py+16,py+ph-16),'#42a5f5',14);
  label(c,'v_B = '+fmt(p.vB),Math.max(Math.min(bx,px+pw-60),px+60),clamp(by+(by>=oy?34:-34),py+16,py+ph-16),'#ef5350',14);
  label(c,'v_AB = '+fmt(r.vr)+' m/s',px+pw/2,py+ph-18,THEME.good,15);
  c.save(); c.font='700 13px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; c.textBaseline='top'; c.fillText(tx('c.tri'),px+pw/2,py+8,pw-20); c.restore();
  readout(c,['|v_AB| = √(v_A² + v_B² − 2v_Av_B cos θ)','= '+fmt(r.vr)+' m/s','θ = '+fmt(p.th)+'°  ·  φ = '+fmt(r.phi)+'°'],620,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{vA:fmt(p.vA),vB:fmt(p.vB),th:fmt(p.th)}),steps:['|v_AB| = √(v_A² + v_B² − 2v_Av_B cos θ)',`= √(${fmt(p.vA)}² + ${fmt(p.vB)}² − 2 × ${fmt(p.vA)} × ${fmt(p.vB)} × cos ${fmt(p.th)}°) = ${fmt(r.vr)} m/s`,`tan φ = v_B sin θ ÷ (v_A − v_B cos θ) → φ = ${fmt(r.phi)}°`],ans:`v_AB = ${fmt(r.vr)} m/s, φ = ${fmt(r.phi)}°`};
  const a=pick([36,54,72]), b=pick([36,54,72,90]), L1=pick([100,150,200,250]), L2=pick([100,150,200]), vs=(a+b)/3.6;
  const q2={q:tx('q2',{a,b,L1,L2}),steps:[tx('s2',{a,b,s:a+b,v:fmt(vs)}),`t = (${L1} + ${L2}) ÷ ${fmt(vs)}`],ans:`t = ${fmt((L1+L2)/vs)} s`};
  const [rv,wv]=pick([[8,6],[12,5],[4,3],[24,7],[15,8]]);
  const q3={q:tx('q3',{r:rv,w:wv}),steps:[`tan φ = ${wv} ÷ ${rv} = ${fmt(wv/rv,3)}`,`|v_AB| = √(${rv}² + ${wv}²) = ${fmt(Math.hypot(rv,wv))} m/s`],ans:tx('a3',{phi:fmt(Math.atan2(wv,rv)/RAD)})};
  const [w,u]=pick([[5,3],[5,4],[10,6],[13,5],[10,8]]), d=pick([60,120,240]), g=Math.sqrt(w*w-u*u);
  const q4={q:tx('q4',{w,u,d}),steps:[`sin α = ${u} ÷ ${w} → α = ${fmt(Math.asin(u/w)/RAD)}°`,`v = √(${w}² − ${u}²) = ${fmt(g)} m/s`,`t = ${d} ÷ ${fmt(g)}`],ans:tx('a4',{al:fmt(Math.asin(u/w)/RAD),t:fmt(d/g)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const sp=x.byKind('speed'); if(sp[0]) setP('vA',sp[0].v*sp[0].f); if(sp[1]) setP('vB',sp[1].v*sp[1].f);
  const an=x.byKind('angle'); if(an[0]) setP('th',an[0].v);
  else if(x.has(q,x.KW.opp||[])) setP('th',180,tx('u.opp'));
  else if(x.has(q,x.KW.same||[])) setP('th',0,tx('u.same'));
  else if(x.has(q,x.KW.perp||[])) setP('th',90,tx('u.perp'));
},
tests:[
  ["en","relative velocity: two trains in opposite directions at 20 m/s and 15 m/s","trains",{"vA":20,"vB":15,"th":180}],
  ["en","rain falls at 8 m/s, a car moves at 6 m/s: velocity of the rain relative to the car, umbrella angle","rain",{"vA":8,"vB":6}],
  ["en","relative velocity: boat must go straight across at 4 m/s while the river flows at 3 m/s, at right angles","boat",{"vA":4,"vB":3,"th":90}],
  ["en","plane in a crosswind: relative velocity, track 200 m/s, wind 30 m/s at 90°","plane",{"vA":200,"vB":30,"th":90}],
  ["en","two trains passing each other in the same direction at 25 m/s and 20 m/s","trains",{"vA":25,"vB":20,"th":0}],
  ["es","velocidad relativa: dos trenes en sentidos opuestos a 20 m/s y 15 m/s","trains",{"vA":20,"vB":15,"th":180}],
  ["hi","आपेक्षिक वेग: वर्षा 8 m/s से गिरती है, कार 6 m/s से चलती है, छाता","rain",{"vA":8,"vB":6}],
  ["te","సాపేక్ష వేగం: పడవ 4 m/s, నది ప్రవాహం 3 m/s, లంబంగా","boat",{"vA":4,"vB":3,"th":90}],
  ["ta","சார்பு திசைவேகம்: விமானம் 200 m/s, குறுக்குக் காற்று 30 m/s","plane",{"vA":200,"vB":30}],
  ["kn","ಸಾಪೇಕ್ಷ ವೇಗ: ಎರಡು ರೈಲುಗಳು ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ 20 m/s, 15 m/s","trains",{"vA":20,"vB":15,"th":180}]
],
i18n:{
 en:{
   "sw.aOpp":"in opposite directions","sw.aSame":"in the same direction","sw.aRight":"at a right angle (like the corner of a book)","sw.aDeg":"at {th}° to each other","sw.trains":"Train A runs at {vA} m/s (metres every second) and train B at {vB} m/s, {ang}.","sw.rain":"Rain falls at {vA} m/s (metres every second) and a car drives at {vB} m/s, {ang}.","sw.boat":"A boat must move across a river at {vA} m/s (metres every second), while the water flows at {vB} m/s, {ang}.","sw.plane":"A plane must move along its route at {vA} m/s (metres every second), while the wind blows at {vB} m/s, {ang}.","sw.idea":"<b>Relative velocity</b> is how fast something looks when you watch it from something that is itself moving. Take away the watcher's own motion: A seen from B = A's motion − B's motion.","sw.same":"Same direction, so take one from the other: {big} − {small} = <b>{vr} m/s</b>.","sw.still":"They move together, so each looks still to the other.","sw.opp":"Opposite directions, so the speeds <b>add</b>: {vA} + {vB} = <b>{vr} m/s</b>.","sw.right":"At a right angle, the answer is the long side of a right triangle: square each speed, add, take the square root. √({vA}² + {vB}²) = <b>{vr} m/s</b>.","sw.other":"Split B's motion into a part along A and a part across, take it away, then join the parts: along {rx}, across {ry}, total <b>{vr} m/s</b>.","sw.trains2":"Two trains, 200 m long each, need 400 ÷ {vr} {eq} <b>{x} s</b> to pass each other completely.","sw.trainsNever":"So the trains never pass each other.","sw.rain0":"So the rain still looks like it falls straight: no slant.","sw.boat0":"So the boat just points straight ahead, no turning needed. It crosses the 100 m river in {x} s.","sw.plane0":"So the pilot does not need to turn the nose at all.","sw.rainS":"From inside the car the rain seems to slant <b>{ph}°</b> from straight down, so the streaks on the side window lean.","sw.boatS":"So the boat must point <b>{ph}°</b> upstream and move at {vr} m/s through the water. It crosses the 100 m river in 100 ÷ {vA} {eq} {x} s.","sw.planeS":"So the pilot turns the nose <b>{ph}°</b> into the wind and flies at {vr} m/s through the air.","sw.wiRain":"real raindrops fall no faster than about 9 m/s","sw.wiCar":"no ordinary car goes that fast","sw.wiBoat":"no boat or river is that fast","sw.wiTrain":"the fastest trains reach about 170 m/s","sw.wiWind":"winds that strong only happen in the worst storms","sw.wiPlane":"a real plane needs about 60 m/s just to stay in the air","sw.whatif":"That is a what-if: {wi}.","sw.try":"Try it: drag the angle slider and watch the \"A seen from B\" arrow in the velocity triangle change length.",
  "name":"Relative Velocity",
  "fsub":"the velocity of A as seen from B is v_A − v_B: subtract B's velocity as a vector",
  "idea":"Motion depends on who is watching. To see how A moves from B, take away B's velocity from A's as vectors (head to head). Trains in opposite directions seem to rush past; rain that falls straight down hits a moving car at a slant.",
  "p.vA":"velocity of A v_A","p.vB":"velocity of B v_B","p.th":"angle between them θ",
  "ex.trains":"🚆 Two trains passing","ex.rain":"🌧️ Rain on a moving car","ex.boat":"🚤 Boat crossing a river","ex.plane":"✈️ Plane in a crosswind",
  "v.vr":"speed of A seen from B |v_AB|","v.phi":"angle of v_AB from v_A φ","v.same":"same direction (θ = 0°)","v.opp":"opposite directions (θ = 180°)",
  "x.trains":"time for two 200 m trains to pass","x.rain":"tilt of the rain streaks from vertical","x.boat":"time to cross a 100 m river","x.plane":"nose turned into the wind by",
  "t1":"v_A = {vA} m/s and v_B = {vB} m/s at {th}° to each other. Seen from B, A moves at |v_AB| = {vr} m/s.",
  "t2":"v_AB points {phi}° away from v_A: B's velocity is subtracted, so v_AB leans away from the way B moves.",
  "t3":"Ask: same direction gives {d} m/s, opposite directions give {s} m/s. Why do trains coming towards you seem so fast?",
  "t4.trains":"Two trains of 200 m each need 400 m ÷ {vr} m/s = {t} s to pass each other completely.",
  "t4.never":"At this setting A and B move together: seen from B, A stands still and the trains never pass.",
  "t4.rain":"From the moving car the rain comes in at {phi}° from vertical: the streaks on the side window slant, and a walker tilts the umbrella forward by the same angle.",
  "t4.boat":"To go straight across, the boat points {phi}° upstream and moves at {vr} m/s through the water. It crosses 100 m in {t} s.",
  "t4.plane":"To fly along its track, the pilot turns the nose {phi}° into the wind and flies at {vr} m/s through the air.",
  "q1":"On the board: A moves at {vA} m/s and B at {vB} m/s, with {th}° between their directions. Find the velocity of A relative to B.",
  "q2":"Two trains run on parallel tracks in opposite directions at {a} km/h and {b} km/h. They are {L1} m and {L2} m long. How long do they take to pass each other?",
  "s2":"relative speed = {a} + {b} = {s} km/h = {v} m/s",
  "q3":"Rain falls straight down at {r} m/s. A student cycles at {w} m/s. At what angle from vertical should the umbrella be tilted?",
  "a3":"tilt forward φ = {phi}°",
  "q4":"A boat moves at {w} m/s in still water. The river flows at {u} m/s and is {d} m wide. Which way must it point to cross straight, and how long does it take?",
  "a4":"α = {al}° upstream, t = {t} s",
  "u.opp":"opposite directions → θ = 180°","u.same":"same direction → θ = 0°","u.perp":"at right angles → θ = 90°",
  "c.seen":"A seen from B: {v} m/s","c.streak":"rain slants {phi}° from vertical","c.head":"nose turned {phi}°","c.tri":"velocity triangle: v_AB = v_A − v_B","c.never":"never"
 },
 es:{
   "sw.aOpp":"en sentidos opuestos","sw.aSame":"en el mismo sentido","sw.aRight":"en ángulo recto (como la esquina de un libro)","sw.aDeg":"a {th}° entre sí","sw.trains":"El tren A va a {vA} m/s (metros cada segundo) y el tren B a {vB} m/s, {ang}.","sw.rain":"La lluvia cae a {vA} m/s (metros cada segundo) y un coche va a {vB} m/s, {ang}.","sw.boat":"Un barco debe cruzar un río a {vA} m/s (metros cada segundo), mientras el agua corre a {vB} m/s, {ang}.","sw.plane":"Un avión debe avanzar por su ruta a {vA} m/s (metros cada segundo), mientras el viento sopla a {vB} m/s, {ang}.","sw.idea":"La <b>velocidad relativa</b> es lo rápido que parece moverse algo cuando lo miras desde algo que también se mueve. Quita el movimiento del observador: A visto desde B = movimiento de A − movimiento de B.","sw.same":"Mismo sentido, así que se restan: {big} − {small} = <b>{vr} m/s</b>.","sw.still":"Se mueven juntos, así que cada uno ve al otro quieto.","sw.opp":"Sentidos opuestos, así que las velocidades se <b>suman</b>: {vA} + {vB} = <b>{vr} m/s</b>.","sw.right":"En ángulo recto, la respuesta es el lado largo de un triángulo rectángulo: eleva al cuadrado cada velocidad, suma y saca la raíz cuadrada. √({vA}² + {vB}²) = <b>{vr} m/s</b>.","sw.other":"Divide el movimiento de B en una parte a lo largo de A y otra de lado, réstalo y luego junta las partes: a lo largo {rx}, de lado {ry}, total <b>{vr} m/s</b>.","sw.trains2":"Dos trenes de 200 m cada uno necesitan 400 ÷ {vr} {eq} <b>{x} s</b> para cruzarse por completo.","sw.trainsNever":"Así que los trenes nunca se cruzan.","sw.rain0":"Así que la lluvia sigue pareciendo que cae recta: sin inclinación.","sw.boat0":"Así que el barco apunta recto hacia delante, sin girar. Cruza el río de 100 m en {x} s.","sw.plane0":"Así que el piloto no necesita girar el morro en absoluto.","sw.rainS":"Desde dentro del coche la lluvia parece inclinarse <b>{ph}°</b> respecto a la vertical, así que las rayas en la ventanilla se inclinan.","sw.boatS":"Así que el barco debe apuntar <b>{ph}°</b> río arriba y moverse a {vr} m/s respecto al agua. Cruza el río de 100 m en 100 ÷ {vA} {eq} {x} s.","sw.planeS":"Así que el piloto gira el morro <b>{ph}°</b> hacia el viento y vuela a {vr} m/s respecto al aire.","sw.wiRain":"las gotas de lluvia reales no caen a más de unos 9 m/s","sw.wiCar":"ningún coche normal va tan rápido","sw.wiBoat":"ningún barco ni río es tan rápido","sw.wiTrain":"los trenes más rápidos llegan a unos 170 m/s","sw.wiWind":"vientos tan fuertes solo ocurren en las peores tormentas","sw.wiPlane":"un avión real necesita unos 60 m/s solo para mantenerse en el aire","sw.whatif":"Es solo un «¿y si...?»: {wi}.","sw.try":"Pruébalo: arrastra el control del ángulo y mira cómo cambia de largo la flecha \"A visto desde B\" en el triángulo de velocidades.",
  "name":"Velocidad relativa",
  "fsub":"la velocidad de A vista desde B es v_A − v_B: se resta la velocidad de B como vector",
  "idea":"El movimiento depende de quién lo mire. Para ver cómo se mueve A desde B, se resta la velocidad de B a la de A como vectores. Dos trenes en sentidos opuestos parecen pasar volando; la lluvia que cae en vertical golpea inclinada a un coche en marcha.",
  "p.vA":"velocidad de A v_A","p.vB":"velocidad de B v_B","p.th":"ángulo entre ellas θ",
  "ex.trains":"🚆 Dos trenes que se cruzan","ex.rain":"🌧️ Lluvia sobre un coche en marcha","ex.boat":"🚤 Barca que cruza un río","ex.plane":"✈️ Avión con viento cruzado",
  "v.vr":"rapidez de A vista desde B |v_AB|","v.phi":"ángulo de v_AB respecto a v_A φ","v.same":"mismo sentido (θ = 0°)","v.opp":"sentidos opuestos (θ = 180°)",
  "x.trains":"tiempo para cruzarse dos trenes de 200 m","x.rain":"inclinación de las gotas respecto a la vertical","x.boat":"tiempo para cruzar un río de 100 m","x.plane":"morro girado hacia el viento",
  "t1":"v_A = {vA} m/s y v_B = {vB} m/s forman {th}°. Vista desde B, A se mueve a |v_AB| = {vr} m/s.",
  "t2":"v_AB se separa {phi}° de v_A: al restar la velocidad de B, v_AB se inclina hacia el lado contrario al movimiento de B.",
  "t3":"Pregunta: en el mismo sentido salen {d} m/s y en sentidos opuestos {s} m/s. ¿Por qué un tren que viene de frente parece tan rápido?",
  "t4.trains":"Dos trenes de 200 m tardan 400 m ÷ {vr} m/s = {t} s en cruzarse por completo.",
  "t4.never":"Con estos valores A y B van juntos: desde B, A parece quieto y los trenes nunca se cruzan.",
  "t4.rain":"Desde el coche, la lluvia llega con {phi}° respecto a la vertical: las gotas en la ventanilla salen inclinadas, y quien camina inclina el paraguas hacia delante ese mismo ángulo.",
  "t4.boat":"Para cruzar en línea recta, la barca apunta {phi}° río arriba y avanza a {vr} m/s respecto al agua. Cruza los 100 m en {t} s.",
  "t4.plane":"Para seguir su ruta, el piloto gira el morro {phi}° hacia el viento y vuela a {vr} m/s respecto al aire.",
  "q1":"En la pizarra: A se mueve a {vA} m/s y B a {vB} m/s, con {th}° entre sus direcciones. Halla la velocidad de A respecto a B.",
  "q2":"Dos trenes van por vías paralelas en sentidos opuestos a {a} km/h y {b} km/h. Miden {L1} m y {L2} m. ¿Cuánto tardan en cruzarse?",
  "s2":"rapidez relativa = {a} + {b} = {s} km/h = {v} m/s",
  "q3":"La lluvia cae en vertical a {r} m/s. Una estudiante va en bici a {w} m/s. ¿Qué ángulo con la vertical debe tener el paraguas?",
  "a3":"inclinar hacia delante φ = {phi}°",
  "q4":"Una barca va a {w} m/s en agua quieta. El río corre a {u} m/s y mide {d} m de ancho. ¿Hacia dónde debe apuntar para cruzar en línea recta y cuánto tarda?",
  "a4":"α = {al}° río arriba, t = {t} s",
  "u.opp":"sentidos opuestos → θ = 180°","u.same":"mismo sentido → θ = 0°","u.perp":"perpendiculares → θ = 90°",
  "c.seen":"A visto desde B: {v} m/s","c.streak":"lluvia inclinada {phi}°","c.head":"morro girado {phi}°","c.tri":"triángulo de velocidades: v_AB = v_A − v_B","c.never":"nunca"
 },
 hi:{
   "sw.aOpp":"उलटी दिशाओं में","sw.aSame":"एक ही दिशा में","sw.aRight":"समकोण पर (किताब के कोने जैसा)","sw.aDeg":"एक-दूसरे से {th}° पर","sw.trains":"रेलगाड़ी A {vA} m/s (मीटर प्रति सेकंड) से और रेलगाड़ी B {vB} m/s से चलती है, {ang}।","sw.rain":"बारिश {vA} m/s (मीटर प्रति सेकंड) से गिरती है और एक कार {vB} m/s से चलती है, {ang}।","sw.boat":"एक नाव को {vA} m/s (मीटर प्रति सेकंड) से नदी के पार जाना है, जबकि पानी {vB} m/s से बहता है, {ang}।","sw.plane":"एक हवाई जहाज़ को अपने रास्ते पर {vA} m/s (मीटर प्रति सेकंड) से चलना है, जबकि हवा {vB} m/s से बहती है, {ang}।","sw.idea":"<b>आपेक्षिक वेग</b> बताता है कि कोई चीज़ कितनी तेज़ दिखती है जब तुम उसे किसी ऐसी चीज़ से देखते हो जो खुद चल रही है। देखने वाले की अपनी गति घटा दो: B से A = A की गति − B की गति।","sw.same":"एक ही दिशा, इसलिए एक को दूसरे से घटाओ: {big} − {small} = <b>{vr} m/s</b>।","sw.still":"वे साथ-साथ चलते हैं, इसलिए हर एक को दूसरा रुका हुआ दिखता है।","sw.opp":"उलटी दिशाएँ, इसलिए चालें <b>जुड़ती</b> हैं: {vA} + {vB} = <b>{vr} m/s</b>।","sw.right":"समकोण पर उत्तर समकोण त्रिभुज की लंबी भुजा है: हर चाल का वर्ग करो, जोड़ो, वर्गमूल लो। √({vA}² + {vB}²) = <b>{vr} m/s</b>।","sw.other":"B की गति को A के अनुदिश और आर-पार भाग में बाँटो, घटाओ, फिर भागों को जोड़ो: अनुदिश {rx}, आर-पार {ry}, कुल <b>{vr} m/s</b>।","sw.trains2":"200 m लंबी दो रेलगाड़ियों को एक-दूसरे को पूरा पार करने में 400 ÷ {vr} {eq} <b>{x} s</b> लगते हैं।","sw.trainsNever":"तो रेलगाड़ियाँ कभी एक-दूसरे को पार नहीं करतीं।","sw.rain0":"तो बारिश अब भी सीधी गिरती दिखती है: कोई तिरछापन नहीं।","sw.boat0":"तो नाव बस सीधी आगे की ओर रहती है, मुड़ने की ज़रूरत नहीं। वह 100 m चौड़ी नदी {x} s में पार करती है।","sw.plane0":"तो पायलट को नाक बिल्कुल नहीं मोड़नी पड़ती।","sw.rainS":"कार के अंदर से बारिश सीधी नीचे से <b>{ph}°</b> तिरछी दिखती है, इसलिए बगल की खिड़की पर धारियाँ झुकी होती हैं।","sw.boatS":"तो नाव को धारा के उलटी ओर <b>{ph}°</b> मुड़ना होगा और पानी में {vr} m/s से चलना होगा। वह 100 m चौड़ी नदी 100 ÷ {vA} {eq} {x} s में पार करती है।","sw.planeS":"तो पायलट नाक को हवा की ओर <b>{ph}°</b> मोड़ता है और हवा में {vr} m/s से उड़ता है।","sw.wiRain":"असली बारिश की बूँदें लगभग 9 m/s से तेज़ नहीं गिरतीं","sw.wiCar":"कोई साधारण कार इतनी तेज़ नहीं चलती","sw.wiBoat":"कोई नाव या नदी इतनी तेज़ नहीं होती","sw.wiTrain":"सबसे तेज़ रेलगाड़ियाँ लगभग 170 m/s तक पहुँचती हैं","sw.wiWind":"इतनी तेज़ हवाएँ केवल सबसे बुरे तूफ़ानों में चलती हैं","sw.wiPlane":"असली हवाई जहाज़ को हवा में टिके रहने के लिए ही लगभग 60 m/s चाहिए","sw.whatif":"यह बस एक कल्पना है: {wi}।","sw.try":"करके देखो: कोण का स्लाइडर खींचो और वेग त्रिभुज में \"B से A\" तीर की लंबाई बदलती देखो।",
  "name":"आपेक्षिक वेग",
  "fsub":"B से देखने पर A का वेग v_A − v_B है: B का वेग सदिश के रूप में घटाइए",
  "idea":"गति इस पर निर्भर है कि कौन देख रहा है। B से A की गति देखने के लिए A के वेग में से B का वेग सदिश रूप में घटाइए। विपरीत दिशा की रेलगाड़ियाँ तेज़ी से निकलती लगती हैं; सीधी गिरती वर्षा चलती कार पर तिरछी पड़ती है।",
  "p.vA":"A का वेग v_A","p.vB":"B का वेग v_B","p.th":"दोनों के बीच कोण θ",
  "ex.trains":"🚆 एक-दूसरे को पार करती दो रेलगाड़ियाँ","ex.rain":"🌧️ चलती कार पर वर्षा","ex.boat":"🚤 नदी पार करती नाव","ex.plane":"✈️ आड़ी हवा में विमान",
  "v.vr":"B से देखी A की चाल |v_AB|","v.phi":"v_A से v_AB का कोण φ","v.same":"एक ही दिशा (θ = 0°)","v.opp":"विपरीत दिशाएँ (θ = 180°)",
  "x.trains":"200 m की दो गाड़ियों के पार होने का समय","x.rain":"ऊर्ध्वाधर से बूँदों का झुकाव","x.boat":"100 m नदी पार करने का समय","x.plane":"हवा की ओर मुड़ी नाक",
  "t1":"v_A = {vA} m/s और v_B = {vB} m/s, आपस में {th}° पर। B से देखने पर A की चाल |v_AB| = {vr} m/s है।",
  "t2":"v_AB, v_A से {phi}° हटकर है: B का वेग घटाया जाता है, इसलिए v_AB, B की गति की उलटी ओर झुकता है।",
  "t3":"पूछिए: एक ही दिशा में {d} m/s, विपरीत दिशाओं में {s} m/s। सामने से आती रेलगाड़ी इतनी तेज़ क्यों लगती है?",
  "t4.trains":"200 m की दो गाड़ियाँ 400 m ÷ {vr} m/s = {t} s में एक-दूसरे को पूरा पार करती हैं।",
  "t4.never":"इन मानों पर A और B साथ-साथ चलते हैं: B से A स्थिर दिखता है और गाड़ियाँ कभी पार नहीं होतीं।",
  "t4.rain":"चलती कार से वर्षा ऊर्ध्वाधर से {phi}° पर आती दिखती है: खिड़की पर बूँदें तिरछी चलती हैं, और पैदल व्यक्ति छाता उतना ही आगे झुकाता है।",
  "t4.boat":"सीधा पार जाने के लिए नाव धारा की उलटी ओर {phi}° मुड़ती है और पानी के सापेक्ष {vr} m/s से चलती है। 100 m वह {t} s में पार करती है।",
  "t4.plane":"अपने मार्ग पर उड़ने के लिए चालक नाक को हवा की ओर {phi}° मोड़ता है और हवा के सापेक्ष {vr} m/s से उड़ता है।",
  "q1":"बोर्ड पर: A, {vA} m/s से और B, {vB} m/s से चलते हैं, दिशाओं के बीच {th}°। B के सापेक्ष A का वेग ज्ञात करें।",
  "q2":"दो रेलगाड़ियाँ समानांतर पटरियों पर विपरीत दिशाओं में {a} km/h और {b} km/h से चलती हैं। लंबाइयाँ {L1} m और {L2} m हैं। एक-दूसरे को पार करने में कितना समय लगेगा?",
  "s2":"आपेक्षिक चाल = {a} + {b} = {s} km/h = {v} m/s",
  "q3":"वर्षा {r} m/s से सीधी नीचे गिरती है। एक विद्यार्थी {w} m/s से साइकिल चलाता है। छाता ऊर्ध्वाधर से किस कोण पर झुकाए?",
  "a3":"आगे की ओर φ = {phi}°",
  "q4":"शांत पानी में नाव की चाल {w} m/s है। नदी {u} m/s से बहती है और {d} m चौड़ी है। सीधा पार जाने के लिए नाव किस ओर मुड़े और कितना समय लगेगा?",
  "a4":"धारा की उलटी ओर α = {al}°, t = {t} s",
  "u.opp":"विपरीत दिशाएँ → θ = 180°","u.same":"एक ही दिशा → θ = 0°","u.perp":"लंबवत → θ = 90°",
  "c.seen":"B से A: {v} m/s","c.streak":"वर्षा का झुकाव {phi}°","c.head":"नाक {phi}° मुड़ी","c.tri":"वेग त्रिभुज: v_AB = v_A − v_B","c.never":"कभी नहीं"
 },
 te:{
   "sw.aOpp":"వ్యతిరేక దిశల్లో","sw.aSame":"ఒకే దిశలో","sw.aRight":"లంబకోణంలో (పుస్తకం మూల లాగా)","sw.aDeg":"ఒకదానికొకటి {th}° కోణంలో","sw.trains":"రైలు A {vA} m/s (సెకనుకు మీటర్లు) వేగంతో, రైలు B {vB} m/s వేగంతో నడుస్తాయి, {ang}.","sw.rain":"వర్షం {vA} m/s (సెకనుకు మీటర్లు) వేగంతో పడుతుంది, ఒక కారు {vB} m/s వేగంతో వెళ్తుంది, {ang}.","sw.boat":"ఒక పడవ {vA} m/s (సెకనుకు మీటర్లు) వేగంతో నదిని దాటాలి, నీరు {vB} m/s వేగంతో ప్రవహిస్తుంది, {ang}.","sw.plane":"ఒక విమానం తన మార్గంలో {vA} m/s (సెకనుకు మీటర్లు) వేగంతో వెళ్లాలి, గాలి {vB} m/s వేగంతో వీస్తుంది, {ang}.","sw.idea":"<b>సాపేక్ష వేగం</b> అంటే తానే కదులుతున్న దాని నుంచి చూస్తే ఒక వస్తువు ఎంత వేగంగా కనిపిస్తుందో. చూసేవాడి సొంత కదలికను తీసేయి: B నుండి A = A కదలిక − B కదలిక.","sw.same":"ఒకే దిశ, కాబట్టి ఒకదాని నుంచి మరొకటి తీసేయి: {big} − {small} = <b>{vr} m/s</b>.","sw.still":"అవి కలిసి కదులుతాయి, కాబట్టి ఒకదానికి మరొకటి ఆగి ఉన్నట్టు కనిపిస్తుంది.","sw.opp":"వ్యతిరేక దిశలు, కాబట్టి వేగాలు <b>కలుస్తాయి</b>: {vA} + {vB} = <b>{vr} m/s</b>.","sw.right":"లంబకోణంలో జవాబు లంబకోణ త్రిభుజం పొడవైన భుజం: ప్రతి వేగాన్ని వర్గం చేసి, కలిపి, వర్గమూలం తీసుకో. √({vA}² + {vB}²) = <b>{vr} m/s</b>.","sw.other":"B కదలికను A వెంబడి ఒక భాగం, అడ్డంగా ఒక భాగంగా విడదీసి, తీసేసి, తర్వాత భాగాలను కలుపు: వెంబడి {rx}, అడ్డంగా {ry}, మొత్తం <b>{vr} m/s</b>.","sw.trains2":"ఒక్కొక్కటి 200 m పొడవున్న రెండు రైళ్లు ఒకదాన్నొకటి పూర్తిగా దాటడానికి 400 ÷ {vr} {eq} <b>{x} s</b> పడుతుంది.","sw.trainsNever":"కాబట్టి రైళ్లు ఎప్పటికీ ఒకదాన్నొకటి దాటవు.","sw.rain0":"కాబట్టి వర్షం ఇంకా నిటారుగా పడుతున్నట్టే కనిపిస్తుంది: వాలు లేదు.","sw.boat0":"కాబట్టి పడవ నేరుగా ముందుకే చూపుతుంది, తిరగాల్సిన పని లేదు. అది 100 m నదిని {x} s లో దాటుతుంది.","sw.plane0":"కాబట్టి పైలట్ ముక్కును అసలు తిప్పాల్సిన పని లేదు.","sw.rainS":"కారు లోపల నుంచి వర్షం నిటారు నుంచి <b>{ph}°</b> వాలుగా పడుతున్నట్టు కనిపిస్తుంది, కాబట్టి పక్క కిటికీపై గీతలు వాలుతాయి.","sw.boatS":"కాబట్టి పడవ ప్రవాహానికి ఎదురుగా <b>{ph}°</b> చూపాలి, నీటిలో {vr} m/s వేగంతో కదలాలి. అది 100 m నదిని 100 ÷ {vA} {eq} {x} s లో దాటుతుంది.","sw.planeS":"కాబట్టి పైలట్ ముక్కును గాలి వైపు <b>{ph}°</b> తిప్పి, గాలిలో {vr} m/s వేగంతో ఎగురుతాడు.","sw.wiRain":"నిజమైన వాన చుక్కలు సుమారు 9 m/s కంటే వేగంగా పడవు","sw.wiCar":"ఏ మామూలు కారూ అంత వేగంగా వెళ్లదు","sw.wiBoat":"ఏ పడవా, ఏ నదీ అంత వేగంగా ఉండదు","sw.wiTrain":"అత్యంత వేగమైన రైళ్లు సుమారు 170 m/s చేరుతాయి","sw.wiWind":"అంత బలమైన గాలులు అతి ఘోరమైన తుఫానుల్లో మాత్రమే వీస్తాయి","sw.wiPlane":"నిజమైన విమానం గాలిలో నిలవడానికే సుమారు 60 m/s కావాలి","sw.whatif":"ఇది కేవలం ఊహ: {wi}.","sw.try":"ప్రయత్నించు: కోణం స్లైడర్‌ను లాగు, వేగ త్రిభుజంలో \"B నుండి A\" బాణం పొడవు మారడం చూడు.",
  "name":"సాపేక్ష వేగం",
  "fsub":"B నుండి చూస్తే A వేగం v_A − v_B: B వేగాన్ని సదిశగా తీసివేయండి",
  "idea":"చలనం ఎవరు చూస్తున్నారన్న దానిపై ఆధారపడుతుంది. B నుండి A చలనం చూడాలంటే A వేగం నుండి B వేగాన్ని సదిశలుగా తీసివేయండి. ఎదురెదురుగా వెళ్ళే రైళ్ళు వేగంగా దాటినట్లు అనిపిస్తాయి; నిటారుగా పడే వర్షం కదిలే కారుపై వాలుగా పడుతుంది.",
  "p.vA":"A వేగం v_A","p.vB":"B వేగం v_B","p.th":"వాటి మధ్య కోణం θ",
  "ex.trains":"🚆 ఒకదాన్నొకటి దాటే రెండు రైళ్ళు","ex.rain":"🌧️ కదిలే కారుపై వర్షం","ex.boat":"🚤 నది దాటే పడవ","ex.plane":"✈️ అడ్డగాలిలో విమానం",
  "v.vr":"B నుండి చూసిన A వడి |v_AB|","v.phi":"v_A నుండి v_AB కోణం φ","v.same":"ఒకే దిశ (θ = 0°)","v.opp":"వ్యతిరేక దిశలు (θ = 180°)",
  "x.trains":"200 m రెండు రైళ్ళు దాటే సమయం","x.rain":"నిలువు నుండి చినుకుల వాలు","x.boat":"100 m నది దాటే సమయం","x.plane":"గాలి వైపు తిరిగిన ముక్కు",
  "t1":"v_A = {vA} m/s, v_B = {vB} m/s, వాటి మధ్య {th}°. B నుండి చూస్తే A వడి |v_AB| = {vr} m/s.",
  "t2":"v_AB, v_A నుండి {phi}° పక్కకు ఉంటుంది: B వేగం తీసివేయబడుతుంది కాబట్టి v_AB, B కదిలే దిశకు వ్యతిరేకంగా వాలుతుంది.",
  "t3":"అడగండి: ఒకే దిశలో {d} m/s, వ్యతిరేక దిశల్లో {s} m/s. ఎదురుగా వచ్చే రైలు ఎందుకు అంత వేగంగా అనిపిస్తుంది?",
  "t4.trains":"200 m పొడవైన రెండు రైళ్ళు 400 m ÷ {vr} m/s = {t} s లో పూర్తిగా దాటుతాయి.",
  "t4.never":"ఈ విలువల్లో A, B కలిసి కదులుతాయి: B నుండి A నిశ్చలంగా కనిపిస్తుంది, రైళ్ళు ఎప్పటికీ దాటవు.",
  "t4.rain":"కదిలే కారు నుండి వర్షం నిలువు నుండి {phi}° వాలుగా వస్తుంది: కిటికీపై చినుకులు వాలుగా జారుతాయి, నడిచేవారు గొడుగును అంతే కోణంలో ముందుకు వంచుతారు.",
  "t4.boat":"నేరుగా దాటాలంటే పడవ ప్రవాహానికి ఎదురుగా {phi}° తిరిగి, నీటి సాపేక్షంగా {vr} m/s తో కదులుతుంది. 100 m ను {t} s లో దాటుతుంది.",
  "t4.plane":"తన మార్గంలో ఎగరడానికి పైలట్ ముక్కును గాలి వైపు {phi}° తిప్పి, గాలి సాపేక్షంగా {vr} m/s తో ఎగురుతాడు.",
  "q1":"బోర్డుపై: A {vA} m/s తో, B {vB} m/s తో కదులుతాయి, దిశల మధ్య {th}°. B సాపేక్షంగా A వేగం కనుగొనండి.",
  "q2":"రెండు రైళ్ళు సమాంతర పట్టాలపై వ్యతిరేక దిశల్లో {a} km/h, {b} km/h తో వెళ్తున్నాయి. పొడవులు {L1} m, {L2} m. ఒకదాన్నొకటి దాటడానికి ఎంత సమయం?",
  "s2":"సాపేక్ష వడి = {a} + {b} = {s} km/h = {v} m/s",
  "q3":"వర్షం {r} m/s తో నిటారుగా పడుతోంది. ఒక విద్యార్థి {w} m/s తో సైకిల్ తొక్కుతున్నాడు. గొడుగును నిలువు నుండి ఏ కోణంలో వంచాలి?",
  "a3":"ముందుకు φ = {phi}°",
  "q4":"నిశ్చల నీటిలో పడవ వడి {w} m/s. నది {u} m/s తో ప్రవహిస్తుంది, వెడల్పు {d} m. నేరుగా దాటడానికి పడవ ఏ వైపు తిరగాలి, ఎంత సమయం?",
  "a4":"ప్రవాహానికి ఎదురుగా α = {al}°, t = {t} s",
  "u.opp":"వ్యతిరేక దిశలు → θ = 180°","u.same":"ఒకే దిశ → θ = 0°","u.perp":"లంబంగా → θ = 90°",
  "c.seen":"B నుండి A: {v} m/s","c.streak":"వర్షం వాలు {phi}°","c.head":"ముక్కు {phi}° తిరిగింది","c.tri":"వేగ త్రిభుజం: v_AB = v_A − v_B","c.never":"ఎప్పటికీ కాదు"
 },
 ta:{
   "sw.aOpp":"எதிர்த் திசைகளில்","sw.aSame":"ஒரே திசையில்","sw.aRight":"செங்கோணத்தில் (புத்தகத்தின் மூலை போல)","sw.aDeg":"ஒன்றுக்கொன்று {th}° கோணத்தில்","sw.trains":"தொடர்வண்டி A {vA} m/s (வினாடிக்கு மீட்டர்) வேகத்திலும் தொடர்வண்டி B {vB} m/s வேகத்திலும் ஓடுகின்றன, {ang}.","sw.rain":"மழை {vA} m/s (வினாடிக்கு மீட்டர்) வேகத்தில் விழுகிறது, ஒரு கார் {vB} m/s வேகத்தில் செல்கிறது, {ang}.","sw.boat":"ஒரு படகு {vA} m/s (வினாடிக்கு மீட்டர்) வேகத்தில் ஆற்றைக் கடக்க வேண்டும், நீர் {vB} m/s வேகத்தில் ஓடுகிறது, {ang}.","sw.plane":"ஒரு விமானம் தன் வழியில் {vA} m/s (வினாடிக்கு மீட்டர்) வேகத்தில் செல்ல வேண்டும், காற்று {vB} m/s வேகத்தில் வீசுகிறது, {ang}.","sw.idea":"<b>சார்பு திசைவேகம்</b> என்பது தானே நகரும் ஒன்றிலிருந்து பார்க்கும்போது ஒரு பொருள் எவ்வளவு வேகமாகத் தெரிகிறது என்பது. பார்ப்பவரின் சொந்த இயக்கத்தைக் கழி: B இலிருந்து A = A இன் இயக்கம் − B இன் இயக்கம்.","sw.same":"ஒரே திசை, எனவே ஒன்றிலிருந்து மற்றதைக் கழி: {big} − {small} = <b>{vr} m/s</b>.","sw.still":"அவை சேர்ந்து நகர்கின்றன, எனவே ஒன்றுக்கு மற்றது நிற்பது போலத் தெரிகிறது.","sw.opp":"எதிர்த் திசைகள், எனவே வேகங்கள் <b>கூடுகின்றன</b>: {vA} + {vB} = <b>{vr} m/s</b>.","sw.right":"செங்கோணத்தில் பதில் செங்கோண முக்கோணத்தின் நீண்ட பக்கம்: ஒவ்வொரு வேகத்தையும் வர்க்கப்படுத்தி, கூட்டி, வர்க்கமூலம் எடு. √({vA}² + {vB}²) = <b>{vr} m/s</b>.","sw.other":"B இன் இயக்கத்தை A இன் வழியே ஒரு பகுதி, குறுக்கே ஒரு பகுதியாகப் பிரித்து, கழித்து, பிறகு பகுதிகளைச் சேர்: வழியே {rx}, குறுக்கே {ry}, மொத்தம் <b>{vr} m/s</b>.","sw.trains2":"ஒவ்வொன்றும் 200 m நீளமுள்ள இரண்டு தொடர்வண்டிகள் ஒன்றையொன்று முழுமையாகக் கடக்க 400 ÷ {vr} {eq} <b>{x} s</b> ஆகிறது.","sw.trainsNever":"எனவே தொடர்வண்டிகள் ஒருபோதும் ஒன்றையொன்று கடப்பதில்லை.","sw.rain0":"எனவே மழை இன்னும் நேராக விழுவது போலவே தெரிகிறது: சாய்வு இல்லை.","sw.boat0":"எனவே படகு நேராக முன்னோக்கியே காட்டுகிறது, திரும்பத் தேவையில்லை. அது 100 m ஆற்றை {x} s இல் கடக்கிறது.","sw.plane0":"எனவே விமானி மூக்கைத் திருப்பவே தேவையில்லை.","sw.rainS":"காருக்குள்ளிருந்து மழை நேர்செங்குத்திலிருந்து <b>{ph}°</b> சாய்ந்து விழுவது போலத் தெரிகிறது, எனவே பக்கச் சன்னலில் கோடுகள் சாய்கின்றன.","sw.boatS":"எனவே படகு நீரோட்டத்துக்கு எதிராக <b>{ph}°</b> திரும்பி, நீரில் {vr} m/s வேகத்தில் செல்ல வேண்டும். அது 100 m ஆற்றை 100 ÷ {vA} {eq} {x} s இல் கடக்கிறது.","sw.planeS":"எனவே விமானி மூக்கைக் காற்றை நோக்கி <b>{ph}°</b> திருப்பி, காற்றில் {vr} m/s வேகத்தில் பறக்கிறார்.","sw.wiRain":"உண்மையான மழைத்துளிகள் சுமார் 9 m/s ஐ விட வேகமாக விழுவதில்லை","sw.wiCar":"எந்தச் சாதாரண காரும் அவ்வளவு வேகமாகச் செல்வதில்லை","sw.wiBoat":"எந்தப் படகும் ஆறும் அவ்வளவு வேகமில்லை","sw.wiTrain":"மிக வேகமான தொடர்வண்டிகள் சுமார் 170 m/s வரை செல்கின்றன","sw.wiWind":"அவ்வளவு வலுவான காற்று மிக மோசமான புயல்களில் மட்டுமே வீசும்","sw.wiPlane":"உண்மையான விமானம் காற்றில் நிலைக்கவே சுமார் 60 m/s தேவை","sw.whatif":"இது வெறும் கற்பனை: {wi}.","sw.try":"செய்து பார்: கோண நகர்த்தியை இழுத்து, திசைவேக முக்கோணத்தில் \"B இலிருந்து A\" அம்பின் நீளம் மாறுவதைப் பார்.",
  "name":"சார்பு திசைவேகம்",
  "fsub":"B இலிருந்து பார்க்கும்போது A இன் திசைவேகம் v_A − v_B: B இன் திசைவேகத்தை வெக்டராகக் கழிக்கவும்",
  "idea":"இயக்கம் யார் பார்க்கிறார் என்பதைப் பொறுத்தது. B இலிருந்து A இன் இயக்கத்தைக் காண, A இன் திசைவேகத்திலிருந்து B இன் திசைவேகத்தை வெக்டர்களாகக் கழிக்கவும். எதிர் திசையில் செல்லும் தொடர்வண்டிகள் வேகமாகக் கடப்பதுபோல் தெரியும்; நேராக விழும் மழை ஓடும் காரில் சாய்வாக விழும்.",
  "p.vA":"A இன் திசைவேகம் v_A","p.vB":"B இன் திசைவேகம் v_B","p.th":"இரண்டுக்கும் இடைக்கோணம் θ",
  "ex.trains":"🚆 ஒன்றையொன்று கடக்கும் இரு தொடர்வண்டிகள்","ex.rain":"🌧️ ஓடும் கார் மீது மழை","ex.boat":"🚤 ஆற்றைக் கடக்கும் படகு","ex.plane":"✈️ குறுக்குக் காற்றில் விமானம்",
  "v.vr":"B இலிருந்து பார்க்கும் A இன் வேகம் |v_AB|","v.phi":"v_A இலிருந்து v_AB இன் கோணம் φ","v.same":"ஒரே திசை (θ = 0°)","v.opp":"எதிர் திசைகள் (θ = 180°)",
  "x.trains":"200 m இரு வண்டிகள் கடக்கும் நேரம்","x.rain":"செங்குத்திலிருந்து துளிகளின் சாய்வு","x.boat":"100 m ஆற்றைக் கடக்கும் நேரம்","x.plane":"காற்றை நோக்கித் திரும்பிய மூக்கு",
  "t1":"v_A = {vA} m/s, v_B = {vB} m/s, இடையே {th}°. B இலிருந்து பார்த்தால் A இன் வேகம் |v_AB| = {vr} m/s.",
  "t2":"v_AB, v_A இலிருந்து {phi}° விலகியுள்ளது: B இன் திசைவேகம் கழிக்கப்படுவதால் v_AB, B செல்லும் திசைக்கு எதிராகச் சாய்கிறது.",
  "t3":"கேளுங்கள்: ஒரே திசையில் {d} m/s, எதிர் திசைகளில் {s} m/s. எதிரே வரும் வண்டி ஏன் இவ்வளவு வேகமாகத் தெரிகிறது?",
  "t4.trains":"200 m நீள இரு வண்டிகள் 400 m ÷ {vr} m/s = {t} s இல் முழுமையாகக் கடக்கின்றன.",
  "t4.never":"இந்த மதிப்புகளில் A யும் B யும் சேர்ந்து நகர்கின்றன: B இலிருந்து A அசையாமல் தெரியும், வண்டிகள் ஒருபோதும் கடக்காது.",
  "t4.rain":"ஓடும் காரிலிருந்து மழை செங்குத்திலிருந்து {phi}° சாய்வாக வருகிறது: சன்னலில் துளிகள் சாய்வாக வழிகின்றன, நடப்பவர் குடையை அதே கோணத்தில் முன்னே சாய்க்கிறார்.",
  "t4.boat":"நேராகக் கடக்கப் படகு நீரோட்டத்துக்கு எதிராக {phi}° திரும்பி, நீரைப் பொறுத்து {vr} m/s இல் செல்கிறது. 100 m ஐ {t} s இல் கடக்கிறது.",
  "t4.plane":"தன் பாதையில் பறக்க விமானி மூக்கைக் காற்றை நோக்கி {phi}° திருப்பி, காற்றைப் பொறுத்து {vr} m/s இல் பறக்கிறார்.",
  "q1":"பலகையில்: A {vA} m/s இலும், B {vB} m/s இலும் நகர்கின்றன, திசைகளுக்கு இடையே {th}°. B ஐப் பொறுத்து A இன் திசைவேகத்தைக் காண்க.",
  "q2":"இரு தொடர்வண்டிகள் இணையான தண்டவாளங்களில் எதிர் திசைகளில் {a} km/h, {b} km/h இல் செல்கின்றன. நீளங்கள் {L1} m, {L2} m. ஒன்றையொன்று கடக்க எவ்வளவு நேரம்?",
  "s2":"சார்பு வேகம் = {a} + {b} = {s} km/h = {v} m/s",
  "q3":"மழை {r} m/s இல் நேராகக் கீழே விழுகிறது. ஒரு மாணவர் {w} m/s இல் மிதிவண்டி ஓட்டுகிறார். குடையைச் செங்குத்திலிருந்து எந்தக் கோணத்தில் சாய்க்க வேண்டும்?",
  "a3":"முன்னே φ = {phi}°",
  "q4":"அமைதியான நீரில் படகின் வேகம் {w} m/s. ஆறு {u} m/s இல் ஓடுகிறது, அகலம் {d} m. நேராகக் கடக்கப் படகு எத்திசையில் திரும்ப வேண்டும், எவ்வளவு நேரம்?",
  "a4":"நீரோட்டத்துக்கு எதிராக α = {al}°, t = {t} s",
  "u.opp":"எதிர் திசைகள் → θ = 180°","u.same":"ஒரே திசை → θ = 0°","u.perp":"செங்குத்தாக → θ = 90°",
  "c.seen":"B இலிருந்து A: {v} m/s","c.streak":"மழைச் சாய்வு {phi}°","c.head":"மூக்கு {phi}° திரும்பியது","c.tri":"திசைவேக முக்கோணம்: v_AB = v_A − v_B","c.never":"ஒருபோதும் இல்லை"
 },
 kn:{
   "sw.aOpp":"ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಲ್ಲಿ","sw.aSame":"ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ","sw.aRight":"ಲಂಬಕೋನದಲ್ಲಿ (ಪುಸ್ತಕದ ಮೂಲೆಯಂತೆ)","sw.aDeg":"ಒಂದಕ್ಕೊಂದು {th}° ಕೋನದಲ್ಲಿ","sw.trains":"ರೈಲು A {vA} m/s (ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ವೇಗದಲ್ಲಿ ಮತ್ತು ರೈಲು B {vB} m/s ವೇಗದಲ್ಲಿ ಓಡುತ್ತವೆ, {ang}.","sw.rain":"ಮಳೆ {vA} m/s (ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ವೇಗದಲ್ಲಿ ಬೀಳುತ್ತದೆ ಮತ್ತು ಒಂದು ಕಾರು {vB} m/s ವೇಗದಲ್ಲಿ ಹೋಗುತ್ತದೆ, {ang}.","sw.boat":"ಒಂದು ದೋಣಿ {vA} m/s (ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ವೇಗದಲ್ಲಿ ನದಿ ದಾಟಬೇಕು, ನೀರು {vB} m/s ವೇಗದಲ್ಲಿ ಹರಿಯುತ್ತದೆ, {ang}.","sw.plane":"ಒಂದು ವಿಮಾನ ತನ್ನ ಮಾರ್ಗದಲ್ಲಿ {vA} m/s (ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ವೇಗದಲ್ಲಿ ಹೋಗಬೇಕು, ಗಾಳಿ {vB} m/s ವೇಗದಲ್ಲಿ ಬೀಸುತ್ತದೆ, {ang}.","sw.idea":"<b>ಸಾಪೇಕ್ಷ ವೇಗ</b> ಎಂದರೆ ತಾನೇ ಚಲಿಸುತ್ತಿರುವ ಯಾವುದರಿಂದಲೋ ನೋಡಿದಾಗ ಒಂದು ವಸ್ತು ಎಷ್ಟು ವೇಗವಾಗಿ ಕಾಣುತ್ತದೆ ಎಂಬುದು. ನೋಡುವವರ ಸ್ವಂತ ಚಲನೆಯನ್ನು ಕಳೆ: B ಯಿಂದ A = A ಯ ಚಲನೆ − B ಯ ಚಲನೆ.","sw.same":"ಒಂದೇ ದಿಕ್ಕು, ಆದ್ದರಿಂದ ಒಂದರಿಂದ ಇನ್ನೊಂದನ್ನು ಕಳೆ: {big} − {small} = <b>{vr} m/s</b>.","sw.still":"ಅವು ಜೊತೆಯಾಗಿ ಚಲಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಒಂದಕ್ಕೆ ಇನ್ನೊಂದು ನಿಂತಂತೆ ಕಾಣುತ್ತದೆ.","sw.opp":"ವಿರುದ್ಧ ದಿಕ್ಕುಗಳು, ಆದ್ದರಿಂದ ವೇಗಗಳು <b>ಕೂಡುತ್ತವೆ</b>: {vA} + {vB} = <b>{vr} m/s</b>.","sw.right":"ಲಂಬಕೋನದಲ್ಲಿ ಉತ್ತರ ಲಂಬಕೋನ ತ್ರಿಭುಜದ ಉದ್ದದ ಬಾಹು: ಪ್ರತಿ ವೇಗದ ವರ್ಗ ಮಾಡಿ, ಕೂಡಿಸಿ, ವರ್ಗಮೂಲ ತೆಗೆ. √({vA}² + {vB}²) = <b>{vr} m/s</b>.","sw.other":"B ಯ ಚಲನೆಯನ್ನು A ಯ ಉದ್ದಕ್ಕಿನ ಒಂದು ಭಾಗ ಮತ್ತು ಅಡ್ಡ ಭಾಗವಾಗಿ ವಿಭಜಿಸಿ, ಕಳೆದು, ನಂತರ ಭಾಗಗಳನ್ನು ಜೋಡಿಸು: ಉದ್ದಕ್ಕೆ {rx}, ಅಡ್ಡ {ry}, ಒಟ್ಟು <b>{vr} m/s</b>.","sw.trains2":"ತಲಾ 200 m ಉದ್ದದ ಎರಡು ರೈಲುಗಳು ಒಂದನ್ನೊಂದು ಪೂರ್ತಿ ದಾಟಲು 400 ÷ {vr} {eq} <b>{x} s</b> ಬೇಕು.","sw.trainsNever":"ಆದ್ದರಿಂದ ರೈಲುಗಳು ಎಂದಿಗೂ ಒಂದನ್ನೊಂದು ದಾಟುವುದಿಲ್ಲ.","sw.rain0":"ಆದ್ದರಿಂದ ಮಳೆ ಇನ್ನೂ ನೇರವಾಗಿ ಬೀಳುವಂತೆಯೇ ಕಾಣುತ್ತದೆ: ಓರೆ ಇಲ್ಲ.","sw.boat0":"ಆದ್ದರಿಂದ ದೋಣಿ ನೇರವಾಗಿ ಮುಂದಕ್ಕೇ ತೋರಿಸುತ್ತದೆ, ತಿರುಗುವ ಅಗತ್ಯವಿಲ್ಲ. ಅದು 100 m ನದಿಯನ್ನು {x} s ನಲ್ಲಿ ದಾಟುತ್ತದೆ.","sw.plane0":"ಆದ್ದರಿಂದ ಪೈಲಟ್ ಮೂಗನ್ನು ತಿರುಗಿಸುವ ಅಗತ್ಯವೇ ಇಲ್ಲ.","sw.rainS":"ಕಾರಿನ ಒಳಗಿನಿಂದ ಮಳೆ ನೇರ ಕೆಳಗಿನಿಂದ <b>{ph}°</b> ಓರೆಯಾಗಿ ಬೀಳುವಂತೆ ಕಾಣುತ್ತದೆ, ಆದ್ದರಿಂದ ಬದಿಯ ಕಿಟಕಿಯ ಮೇಲಿನ ಗೆರೆಗಳು ವಾಲುತ್ತವೆ.","sw.boatS":"ಆದ್ದರಿಂದ ದೋಣಿ ಪ್ರವಾಹಕ್ಕೆ ಎದುರಾಗಿ <b>{ph}°</b> ತೋರಿಸಬೇಕು ಮತ್ತು ನೀರಿನಲ್ಲಿ {vr} m/s ವೇಗದಲ್ಲಿ ಚಲಿಸಬೇಕು. ಅದು 100 m ನದಿಯನ್ನು 100 ÷ {vA} {eq} {x} s ನಲ್ಲಿ ದಾಟುತ್ತದೆ.","sw.planeS":"ಆದ್ದರಿಂದ ಪೈಲಟ್ ಮೂಗನ್ನು ಗಾಳಿಯ ಕಡೆಗೆ <b>{ph}°</b> ತಿರುಗಿಸಿ ಗಾಳಿಯಲ್ಲಿ {vr} m/s ವೇಗದಲ್ಲಿ ಹಾರುತ್ತಾರೆ.","sw.wiRain":"ನಿಜವಾದ ಮಳೆಹನಿಗಳು ಸುಮಾರು 9 m/s ಗಿಂತ ವೇಗವಾಗಿ ಬೀಳುವುದಿಲ್ಲ","sw.wiCar":"ಯಾವ ಸಾಮಾನ್ಯ ಕಾರೂ ಅಷ್ಟು ವೇಗವಾಗಿ ಹೋಗುವುದಿಲ್ಲ","sw.wiBoat":"ಯಾವ ದೋಣಿಯೂ ನದಿಯೂ ಅಷ್ಟು ವೇಗವಾಗಿಲ್ಲ","sw.wiTrain":"ಅತಿ ವೇಗದ ರೈಲುಗಳು ಸುಮಾರು 170 m/s ತಲುಪುತ್ತವೆ","sw.wiWind":"ಅಷ್ಟು ಬಲವಾದ ಗಾಳಿ ಅತಿ ಕೆಟ್ಟ ಬಿರುಗಾಳಿಗಳಲ್ಲಿ ಮಾತ್ರ ಬೀಸುತ್ತದೆ","sw.wiPlane":"ನಿಜವಾದ ವಿಮಾನಕ್ಕೆ ಗಾಳಿಯಲ್ಲಿ ಉಳಿಯಲೇ ಸುಮಾರು 60 m/s ಬೇಕು","sw.whatif":"ಇದು ಕೇವಲ ಕಲ್ಪನೆ: {wi}.","sw.try":"ಮಾಡಿ ನೋಡು: ಕೋನದ ಸ್ಲೈಡರ್ ಎಳೆ, ವೇಗ ತ್ರಿಭುಜದಲ್ಲಿ \"B ಯಿಂದ A\" ಬಾಣದ ಉದ್ದ ಬದಲಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಸಾಪೇಕ್ಷ ವೇಗ",
  "fsub":"B ಯಿಂದ ನೋಡಿದಾಗ A ಯ ವೇಗ v_A − v_B: B ಯ ವೇಗವನ್ನು ಸದಿಶವಾಗಿ ಕಳೆಯಿರಿ",
  "idea":"ಚಲನೆ ಯಾರು ನೋಡುತ್ತಿದ್ದಾರೆ ಎಂಬುದನ್ನು ಅವಲಂಬಿಸಿದೆ. B ಯಿಂದ A ಯ ಚಲನೆ ನೋಡಲು A ಯ ವೇಗದಿಂದ B ಯ ವೇಗವನ್ನು ಸದಿಶಗಳಾಗಿ ಕಳೆಯಿರಿ. ವಿರುದ್ಧ ದಿಕ್ಕಿನ ರೈಲುಗಳು ಬಹಳ ವೇಗವಾಗಿ ದಾಟಿದಂತೆ ಕಾಣುತ್ತವೆ; ನೇರವಾಗಿ ಬೀಳುವ ಮಳೆ ಚಲಿಸುವ ಕಾರಿನ ಮೇಲೆ ಓರೆಯಾಗಿ ಬೀಳುತ್ತದೆ.",
  "p.vA":"A ಯ ವೇಗ v_A","p.vB":"B ಯ ವೇಗ v_B","p.th":"ಅವುಗಳ ನಡುವಿನ ಕೋನ θ",
  "ex.trains":"🚆 ಒಂದನ್ನೊಂದು ದಾಟುವ ಎರಡು ರೈಲುಗಳು","ex.rain":"🌧️ ಚಲಿಸುವ ಕಾರಿನ ಮೇಲೆ ಮಳೆ","ex.boat":"🚤 ನದಿ ದಾಟುವ ದೋಣಿ","ex.plane":"✈️ ಅಡ್ಡಗಾಳಿಯಲ್ಲಿ ವಿಮಾನ",
  "v.vr":"B ಯಿಂದ ಕಂಡ A ಯ ಜವ |v_AB|","v.phi":"v_A ಯಿಂದ v_AB ಕೋನ φ","v.same":"ಒಂದೇ ದಿಕ್ಕು (θ = 0°)","v.opp":"ವಿರುದ್ಧ ದಿಕ್ಕುಗಳು (θ = 180°)",
  "x.trains":"200 m ಎರಡು ರೈಲುಗಳು ದಾಟುವ ಸಮಯ","x.rain":"ಲಂಬದಿಂದ ಹನಿಗಳ ಓರೆ","x.boat":"100 m ನದಿ ದಾಟುವ ಸಮಯ","x.plane":"ಗಾಳಿಯ ಕಡೆ ತಿರುಗಿದ ಮೂಗು",
  "t1":"v_A = {vA} m/s, v_B = {vB} m/s, ನಡುವೆ {th}°. B ಯಿಂದ ನೋಡಿದರೆ A ಯ ಜವ |v_AB| = {vr} m/s.",
  "t2":"v_AB, v_A ಯಿಂದ {phi}° ದೂರ ಸರಿದಿದೆ: B ಯ ವೇಗ ಕಳೆಯಲಾಗುವುದರಿಂದ v_AB, B ಚಲಿಸುವ ದಿಕ್ಕಿನ ವಿರುದ್ಧ ಓರೆಯಾಗುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ {d} m/s, ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಲ್ಲಿ {s} m/s. ಎದುರಿನಿಂದ ಬರುವ ರೈಲು ಏಕೆ ಅಷ್ಟು ವೇಗವಾಗಿ ಕಾಣುತ್ತದೆ?",
  "t4.trains":"200 m ಉದ್ದದ ಎರಡು ರೈಲುಗಳು 400 m ÷ {vr} m/s = {t} s ನಲ್ಲಿ ಸಂಪೂರ್ಣವಾಗಿ ದಾಟುತ್ತವೆ.",
  "t4.never":"ಈ ಮೌಲ್ಯಗಳಲ್ಲಿ A ಮತ್ತು B ಜೊತೆಯಾಗಿ ಚಲಿಸುತ್ತವೆ: B ಯಿಂದ A ನಿಶ್ಚಲವಾಗಿ ಕಾಣುತ್ತದೆ, ರೈಲುಗಳು ಎಂದಿಗೂ ದಾಟುವುದಿಲ್ಲ.",
  "t4.rain":"ಚಲಿಸುವ ಕಾರಿನಿಂದ ಮಳೆ ಲಂಬದಿಂದ {phi}° ಓರೆಯಾಗಿ ಬರುತ್ತದೆ: ಕಿಟಕಿಯ ಮೇಲೆ ಹನಿಗಳು ಓರೆಯಾಗಿ ಜಾರುತ್ತವೆ, ನಡೆಯುವವರು ಛತ್ರಿಯನ್ನು ಅಷ್ಟೇ ಕೋನದಲ್ಲಿ ಮುಂದಕ್ಕೆ ಬಾಗಿಸುತ್ತಾರೆ.",
  "t4.boat":"ನೇರವಾಗಿ ದಾಟಲು ದೋಣಿ ಪ್ರವಾಹದ ವಿರುದ್ಧ {phi}° ತಿರುಗಿ, ನೀರಿಗೆ ಸಾಪೇಕ್ಷವಾಗಿ {vr} m/s ನಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. 100 m ಅನ್ನು {t} s ನಲ್ಲಿ ದಾಟುತ್ತದೆ.",
  "t4.plane":"ತನ್ನ ಮಾರ್ಗದಲ್ಲಿ ಹಾರಲು ಚಾಲಕ ಮೂಗನ್ನು ಗಾಳಿಯ ಕಡೆ {phi}° ತಿರುಗಿಸಿ, ಗಾಳಿಗೆ ಸಾಪೇಕ್ಷವಾಗಿ {vr} m/s ನಲ್ಲಿ ಹಾರುತ್ತಾನೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: A {vA} m/s ನಲ್ಲಿ, B {vB} m/s ನಲ್ಲಿ ಚಲಿಸುತ್ತವೆ, ದಿಕ್ಕುಗಳ ನಡುವೆ {th}°. B ಗೆ ಸಾಪೇಕ್ಷವಾಗಿ A ಯ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಎರಡು ರೈಲುಗಳು ಸಮಾಂತರ ಹಳಿಗಳ ಮೇಲೆ ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಲ್ಲಿ {a} km/h, {b} km/h ನಲ್ಲಿ ಹೋಗುತ್ತಿವೆ. ಉದ್ದಗಳು {L1} m, {L2} m. ಒಂದನ್ನೊಂದು ದಾಟಲು ಎಷ್ಟು ಸಮಯ?",
  "s2":"ಸಾಪೇಕ್ಷ ಜವ = {a} + {b} = {s} km/h = {v} m/s",
  "q3":"ಮಳೆ {r} m/s ನಲ್ಲಿ ನೇರವಾಗಿ ಕೆಳಗೆ ಬೀಳುತ್ತಿದೆ. ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ {w} m/s ನಲ್ಲಿ ಸೈಕಲ್ ತುಳಿಯುತ್ತಾನೆ. ಛತ್ರಿಯನ್ನು ಲಂಬದಿಂದ ಯಾವ ಕೋನದಲ್ಲಿ ಬಾಗಿಸಬೇಕು?",
  "a3":"ಮುಂದಕ್ಕೆ φ = {phi}°",
  "q4":"ನಿಶ್ಚಲ ನೀರಿನಲ್ಲಿ ದೋಣಿಯ ಜವ {w} m/s. ನದಿ {u} m/s ನಲ್ಲಿ ಹರಿಯುತ್ತದೆ, ಅಗಲ {d} m. ನೇರವಾಗಿ ದಾಟಲು ದೋಣಿ ಯಾವ ಕಡೆ ತಿರುಗಬೇಕು, ಎಷ್ಟು ಸಮಯ?",
  "a4":"ಪ್ರವಾಹದ ವಿರುದ್ಧ α = {al}°, t = {t} s",
  "u.opp":"ವಿರುದ್ಧ ದಿಕ್ಕುಗಳು → θ = 180°","u.same":"ಒಂದೇ ದಿಕ್ಕು → θ = 0°","u.perp":"ಲಂಬವಾಗಿ → θ = 90°",
  "c.seen":"B ಯಿಂದ A: {v} m/s","c.streak":"ಮಳೆಯ ಓರೆ {phi}°","c.head":"ಮೂಗು {phi}° ತಿರುಗಿದೆ","c.tri":"ವೇಗ ತ್ರಿಭುಜ: v_AB = v_A − v_B","c.never":"ಎಂದಿಗೂ ಇಲ್ಲ"
 }
},
// rb = words that win this topic over Vectors (boat, crosswind) and Speed-Distance-Time (trains); opp/same/perp set θ
kw:{
  en:{law:["relative velocity","relative speed","relative to","with respect to","seen from","frame of reference","v_ab"],
    ex:{trains:["two trains","trains","train"],rain:["rain","umbrella"],boat:["boat","river"],plane:["plane","aeroplane","airplane","pilot"]},
    param:{vA:["velocity"],th:["angle"]},
    rb:["relative velocity","relative speed","relative to the","with respect to","seen from","frame of reference","umbrella","passing each other","pass each other","cross each other"],
    opp:["opposite direction","opposite way","towards each other","toward each other"],same:["same direction","same way"],perp:["right angle","perpendicular"]},
  es:{law:["velocidad relativa","rapidez relativa","respecto a","visto desde","sistema de referencia"],
    ex:{trains:["dos trenes","trenes","tren"],rain:["lluvia","paraguas"],boat:["barca","bote","río"],plane:["avión","piloto"]},
    param:{vA:["velocidad"],th:["ángulo"]},
    rb:["velocidad relativa","rapidez relativa","respecto a","visto desde","paraguas","se cruzan"],
    opp:["sentidos opuestos","sentido opuesto","direcciones opuestas"],same:["mismo sentido","misma dirección"],perp:["perpendicular","ángulo recto"]},
  hi:{law:["आपेक्षिक वेग","सापेक्ष वेग","आपेक्षिक चाल","के सापेक्ष"],
    ex:{trains:["रेलगाड़ि","रेलगाड़ी","ट्रेन"],rain:["वर्षा","बारिश","छाता"],boat:["नाव","नदी"],plane:["विमान","हवाई जहाज़"]},
    param:{vA:["वेग"],th:["कोण"]},
    rb:["आपेक्षिक","सापेक्ष","छाता"],
    opp:["विपरीत दिशा","उलटी दिशा"],same:["एक ही दिशा","समान दिशा"],perp:["लंबवत","समकोण"]},
  te:{law:["సాపేక్ష వేగం","సాపేక్ష వడి","సాపేక్షంగా"],
    ex:{trains:["రైళ్ళు","రైలు"],rain:["వర్షం"," గొడుగు"],boat:["పడవ","నది"],plane:["విమానం"]},
    param:{vA:["వేగం"],th:["కోణం"]},
    rb:["సాపేక్ష"," గొడుగు"],
    opp:["వ్యతిరేక దిశ","ఎదురెదురుగా"],same:["ఒకే దిశ"],perp:["లంబంగా","లంబకోణం"]},
  ta:{law:["சார்பு திசைவேகம்","சார்பு வேகம்","பொறுத்து"],
    ex:{trains:["தொடர்வண்டி","ரயில்"],rain:["மழை","குடை"],boat:["படகு","ஆறு"],plane:["விமான"]},
    param:{vA:["திசைவேகம்"],th:["கோணம்"]},
    rb:["சார்பு திசைவேக","சார்பு வேக","குடை"],
    opp:["எதிர் திசை"],same:["ஒரே திசை"],perp:["செங்குத்தாக","செங்கோண"]},
  kn:{law:["ಸಾಪೇಕ್ಷ ವೇಗ","ಸಾಪೇಕ್ಷ ಜವ","ಸಾಪೇಕ್ಷವಾಗಿ"],
    ex:{trains:["ರೈಲುಗಳು","ರೈಲು"],rain:["ಮಳೆ","ಛತ್ರಿ"],boat:["ದೋಣಿ","ನದಿ"],plane:["ವಿಮಾನ"]},
    param:{vA:["ವೇಗ"],th:["ಕೋನ"]},
    rb:["ಸಾಪೇಕ್ಷ","ಛತ್ರಿ"],
    opp:["ವಿರುದ್ಧ ದಿಕ್ಕು"],same:["ಒಂದೇ ದಿಕ್ಕು"],perp:["ಲಂಬವಾಗಿ","ಲಂಬಕೋನ"]}
}
});
})(window.TB);
