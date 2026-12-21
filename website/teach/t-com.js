// Centre of Mass (x_cm = Σmx ÷ Σm) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='com', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const G=9.8, IDS=['ruler','seesaw','truck','fosbury'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'ruler';
const PIVOT=2, HALF_TRACK=1;   // see-saw pivot at 2 m; truck wheels 1 m either side of the middle
const CM_RE=/(-?\d+(?:\.\d+)?)\s*(?:cm|सेमी|से\.मी|సెం\.మీ|సెంటీమీ|செ\.மீ|சென்டிமீ|ಸೆಂ\.ಮೀ|ಸೆಂಟಿಮೀ|cent[ií]metros?)/g;
const GRAM_RE=/(\d+(?:\.\d+)?)\s*(?:ग्राम|గ్రాము|గ్రాం|கிராம்|ಗ್ರಾಂ|gramos)/g;
const cmc=(c,x,y,R)=>{ c.save(); c.fillStyle='#fff'; c.strokeStyle='#212121'; c.lineWidth=2; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke();
  c.fillStyle='#212121'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,R,-Math.PI/2,0); c.closePath(); c.fill(); c.beginPath(); c.moveTo(x,y); c.arc(x,y,R,Math.PI/2,Math.PI); c.closePath(); c.fill(); c.restore(); };
TB.topic({
id:ID, subj:'phy', ord:4.6, short:"x_cm = Σmx ÷ Σm",
hint:[],
route:[{kw:'cb', s:30}],   // centre-of-mass words beat Moments (see-saw, balance) and Hooke/Free Fall
formula:'x<sub>cm</sub> = (m₁x₁ + m₂x₂ + m₃x₃) ÷ (m₁ + m₂ + m₃)',
params:{ m1:{l:'p.m1',u:'kg',min:0.001,max:20000,step:0.001,kind:'mass'}, x1:{l:'p.x1',u:'m',min:-5,max:10,step:0.01,kind:'length'},
         m2:{l:'p.m2',u:'kg',min:0.001,max:20000,step:0.001,kind:'mass'}, x2:{l:'p.x2',u:'m',min:-5,max:10,step:0.01,kind:'length'},
         m3:{l:'p.m3',u:'kg',min:0.001,max:20000,step:0.001,kind:'mass'}, x3:{l:'p.x3',u:'m',min:-5,max:10,step:0.01,kind:'length'} },
examples:[
  {id:'ruler',set:{m1:0.01,x1:0.05,m2:0.005,x2:0.28,m3:0.02,x3:0.15}},
  {id:'seesaw',set:{m1:30,x1:0.5,m2:20,x2:3.5,m3:20,x3:2}},
  {id:'truck',set:{m1:6000,x1:1,m2:8000,x2:2.6,m3:2000,x3:1.5}},
  {id:'fosbury',set:{m1:25,x1:-0.25,m2:30,x2:0.08,m3:15,x3:-0.3}}
],
calc(p){ const ms=[p.m1,p.m2,p.m3].map(m=>Math.max(+m||0,1e-9)), xs=[p.x1,p.x2,p.x3].map(x=>+x||0);
  const M=ms[0]+ms[1]+ms[2], S=ms[0]*xs[0]+ms[1]*xs[1]+ms[2]*xs[2], X=S/M, X12=(ms[0]*xs[0]+ms[1]*xs[1])/(ms[0]+ms[1]);
  const X2=(2*ms[0]*xs[0]+ms[1]*xs[1]+ms[2]*xs[2])/(M+ms[0]), hi=ms.indexOf(Math.max(...ms));
  const tip=X>0?Math.atan(HALF_TRACK/X)/RAD:90, torque=M*G*Math.abs(X-PIVOT);
  return {M,S,X,X12,X2,hi,mh:ms[hi],xh:xs[hi],tip,torque}; },
vals(p,r,ex){ const id=idOf(ex);
  const x=id==='ruler'?fmt(r.X*100)+' cm':id==='seesaw'?fmt(r.torque)+' N·m':id==='truck'?fmt(r.tip)+'°':fmt(r.X*100)+' cm';
  return [[tx('v.M'),fmt(r.M)+' kg'],[tx('v.S'),fmt(r.S)+' kg·m'],[tx('v.X'),fmt(r.X)+' m'],[tx('x.'+id),x]]; },
simple(p,r,ex){ const id=idOf(ex), out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈';
  const ru=id==='ruler', km=ru?1000:1, kx=ru?100:1, um=ru?'g':'kg', ux=ru?'cm':'m';
  const ms=[p.m1,p.m2,p.m3].map(m=>(+m||0)*km), xs=[p.x1,p.x2,p.x3].map(x=>(+x||0)*kx), f=v=>v<0?'(−'+fmt(-v)+')':fmt(v), g=v=>v<0?'−'+fmt(-v):fmt(v);
  const M=ms[0]+ms[1]+ms[2], S=ms[0]*xs[0]+ms[1]*xs[1]+ms[2]*xs[2], X=S/M, sM=fmt(M), sS=fmt(S), sX=fmt(X);
  out.push({ruler:`A ruler (${fmt(ms[2])} g, with its middle at the ${g(xs[2])} cm mark) has a ${fmt(ms[0])} g coin at ${g(xs[0])} cm and a ${fmt(ms[1])} g coin at ${g(xs[1])} cm. (g: grams; cm: centimetres.)`,
    seesaw:`On a see-saw, a ${fmt(ms[0])} kg child sits at ${g(xs[0])} m and a ${fmt(ms[1])} kg child at ${g(xs[1])} m; the ${fmt(ms[2])} kg plank's middle is at ${g(xs[2])} m. The pivot (where it turns) is at 2 m.`,
    truck:`A truck has three parts at different heights above the road: ${fmt(ms[0])} kg at ${g(xs[0])} m, ${fmt(ms[1])} kg at ${g(xs[1])} m and ${fmt(ms[2])} kg at ${g(xs[2])} m. (kg: kilograms.)`,
    fosbury:`A high jumper arches over the bar. Measured from the bar (minus = below it), body parts of ${fmt(ms[0])} kg, ${fmt(ms[1])} kg and ${fmt(ms[2])} kg are at ${g(xs[0])} m, ${g(xs[1])} m and ${g(xs[2])} m.`}[id]);
  out.push(`The <b>centre of mass</b> is the balance point: the spot where all the mass acts as if squeezed together. Heavier things pull it closer to themselves.`);
  out.push(`Multiply each mass by its position and add: ${f(ms[0])} × ${f(xs[0])} + ${f(ms[1])} × ${f(xs[1])} + ${f(ms[2])} × ${f(xs[2])} ${eq(pr(fmt(ms[0]))*pr(fmt(xs[0]))+pr(fmt(ms[1]))*pr(fmt(xs[1]))+pr(fmt(ms[2]))*pr(fmt(xs[2])),sS)} ${S<0?'−'+fmt(-S):sS}.`);
  out.push(`Divide by the total mass, ${sM} ${um}: ${S<0?'(−'+fmt(-S)+')':sS} ÷ ${sM} ${eq(pr(sS)/pr(sM)*(S<0?1:1),sX)} <b>${X<0?'−'+fmt(-X):sX} ${ux}</b>.`);
  if(ru&&(ms.some(m=>m>1000)||xs.slice(0,2).some(x=>x<0||x>30))) out.push(`Coins that heavy, or off the ends of the ruler, are just a what-if.`);
  if(id==='seesaw'&&(ms.slice(0,2).some(m=>m>150)||xs.slice(0,2).some(x=>x<0||x>4))) out.push(`A child that heavy, or sitting off the 4 m plank, is just a what-if.`);
  if(id==='fosbury'&&(ms.some(m=>m>80)||xs.some(x=>Math.abs(x)>1.5))) out.push(`A body part that heavy, or that far from the bar, is just a what-if.`);
  if(id==='ruler') out.push(X<0||X>30?`That is off the end of a 30 cm ruler, so no support under the ruler can balance it.`:`So a pencil under the ${sX} cm mark balances the ruler.`);
  else if(id==='seesaw') out.push(Math.abs(r.X-PIVOT)<0.005?`That is right over the pivot, so the see-saw <b>balances</b>.`:`The pivot is at 2 m, so the see-saw tips towards the ${r.X<PIVOT?'0 m':'far'} end, with a turning effect of ${fmt(r.torque)} N·m (newton-metres).`);
  else if(id==='truck') out.push(r.X>0?`If the road tilts by more than <b>${fmt(r.tip)}°</b>, the truck topples. Loading heavy goods low keeps it safer.`:`The balance point is at or below the road, so this load could not tip the truck: just a what-if, as real loads sit above the axles.`);
  else out.push(`So the balance point passes ${fmt(Math.abs(r.X)*100)} cm <b>${r.X<0?'below':'above'}</b> the bar`+(r.X<0?`, while each body part goes over it in turn: less lifting needed.`:`. Arching more would bring it under the bar.`));
  out.push(`Try it: make mass 1 heavier and watch the green "centre of mass" mark slide towards it.`);
  return out; },
talk(p,r,ex){ const id=idOf(ex);
  const t4=id==='fosbury'?(r.X<0?'t4.fosbury':'t4.fosup'):id==='truck'&&r.X<=0?'t4.truck0':'t4.'+id;
  return [tx('t1',{S:fmt(r.S),M:fmt(r.M),X:fmt(r.X)}), tx('t2',{m:fmt(r.mh),x:fmt(r.xh)}), tx('t3',{X:fmt(r.X2)}),
    tx(t4,{X:fmt(r.X),cm:fmt(r.X*100),T:fmt(r.torque),ang:fmt(r.tip),d:fmt(Math.abs(r.X*100))}), tx('t5',{M:fmt(r.M)})]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink, ms=[p.m1,p.m2,p.m3], xs=[p.x1,p.x2,p.x3], cols=['#1e88e5','#e53935','#8d6e63'];
  // the weighted point is built one mass at a time: x₁ → (m₁, m₂) → all three
  const ph=done?3:(t%6)/1.6, Xs=ph<1?xs[0]:ph<2?xs[0]+(r.X12-xs[0])*clamp((ph-1)*2,0,1):r.X12+(r.X-r.X12)*clamp((ph-2)*2,0,1), shown=done?3:Math.min(3,Math.floor(ph)+1);
  const lo=Math.min(...xs,r.X,id==='seesaw'?0:Infinity), hi2=Math.max(...xs,r.X,id==='seesaw'?4:-Infinity), span=Math.max(hi2-lo,1e-6);
  const mr=m=>clamp(10+6*Math.log10(Math.max(m,1e-3)/Math.max(...ms))+14,8,26);
  if(id==='seesaw') sky(c,W,H,'#81d4fa','#c8e6c9'); else if(id==='truck') sky(c,W,H,'#90caf9','#e3f2fd'); else if(id==='fosbury') sky(c,W,H,'#ffcc80','#fff3e0'); else sky(c,W,H);
  if(id==='ruler'||id==='seesaw'){
    const X0=80, X1=560, px=x=>X0+(x-lo)/span*(X1-X0), y0=id==='ruler'?330:360;
    if(id==='ruler'){ c.fillStyle='#8d6e63'; c.fillRect(0,430,620,110); }
    else { c.fillStyle='#7cb342'; c.fillRect(0,430,620,110); }
    // balance: the beam rests on a pivot under the centre of mass (ruler) or at 2 m (see-saw)
    const pv=id==='ruler'?r.X:PIVOT, tilt=id==='ruler'?0:clamp((r.X-PIVOT)/span*1.2,-0.3,0.3)*(done?1:clamp(ph/3,0,1));
    const pxv=px(pv); c.fillStyle=id==='ruler'?'#ffb300':'#5d4037'; c.beginPath(); c.moveTo(pxv,y0+10); c.lineTo(pxv-28,430); c.lineTo(pxv+28,430); c.closePath(); c.fill();
    c.save(); c.translate(pxv,y0); c.rotate(tilt);
    const bx=x=>px(x)-pxv; c.fillStyle=id==='ruler'?'#fff59d':'#a1887f'; c.fillRect(bx(lo)-20,-8,bx(hi2)-bx(lo)+40,16); c.strokeStyle='#5d4037'; c.lineWidth=1.5; c.strokeRect(bx(lo)-20,-8,bx(hi2)-bx(lo)+40,16);
    for(let i=0;i<3;i++){ if(i>=shown) continue; const x=bx(xs[i]), R=mr(ms[i]);
      if(i===2){ c.fillStyle=cols[2]; c.globalAlpha=0.8; c.fillRect(x-6,-20,12,12); c.globalAlpha=1; continue; }
      if(id==='ruler'){ const n=clamp(Math.round(ms[i]/0.005),1,8); c.fillStyle='#bdbdbd'; c.strokeStyle='#616161'; for(let k=0;k<n;k++){ c.beginPath(); c.ellipse(x,-12-k*7,16,5,0,0,7); c.fill(); c.stroke(); } }
      else person(c,x,-8,clamp(0.6+0.4*R/26,0.6,1),cols[i]); }
    c.restore();
    const yl=y0-110; for(let i=0;i<3;i++) label(c,'m'+'₁₂₃'[i]+' = '+fmt(ms[i])+' kg',clamp(px(xs[i]),70,560),yl-(i===2?0:(i?26:52)),cols[i]==='#8d6e63'?ink:cols[i],13);
    const yc=y0+Math.tan(tilt)*(px(Xs)-pxv); cmc(c,px(Xs),yc,11); label(c,tx('c.cm')+' '+fmt(Xs)+' m',clamp(px(Xs),80,540),y0+60,THEME.good,14);
    if(id==='seesaw') label(c,tx('c.pivot'),pxv,452,ink,13);
  } else if(id==='truck'){
    // rear view of the truck on a road that tilts; it topples once the line down from the centre of mass passes the wheel
    const tilt=(done?r.tip:Math.min((t%6)/4,1)*Math.min(r.tip+8,60))*RAD, base=440, sc=clamp(260/Math.max(hi2,0.5),20,150);
    c.save(); c.translate(320,base); c.rotate(-tilt);
    c.fillStyle='#616161'; c.fillRect(-260,0,520,24);
    c.fillStyle='#ffa000'; rr(c,-HALF_TRACK*sc-12,-Math.max(...xs,0.3)*sc-30,2*HALF_TRACK*sc+24,Math.max(...xs,0.3)*sc+10,8); c.fill();
    c.fillStyle='#212121'; [-HALF_TRACK*sc,HALF_TRACK*sc].forEach(x=>{ c.fillRect(x-14,-34,28,34); });
    for(let i=0;i<3;i++){ if(i>=shown) continue; const y=-xs[i]*sc, R=mr(ms[i]); c.fillStyle=cols[i]; c.fillRect(-R*1.6,y-R,R*3.2,R*2); }
    const yc=-Xs*sc; cmc(c,0,yc,11); c.restore();
    const cx=320-Math.sin(tilt)*Xs*sc, cy=base-Math.cos(tilt)*Xs*sc; c.setLineDash([5,5]); c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx,base+40); c.stroke(); c.setLineDash([]);
    label(c,tx('c.cm')+' '+fmt(Xs)+' m',cx-24,clamp(cy,30,470),THEME.good,14,'right');
    label(c,tx('c.tilt',{a:fmt(tilt/RAD)}),150,60,ink,15); label(c,tx('c.tip',{a:fmt(r.tip)}),150,96,THEME.force,14);
  } else {
    // Fosbury flop: heights are measured from the bar; the arched body clears it while the centre of mass may pass below
    const by=300, sc=clamp(220/Math.max(Math.abs(lo),Math.abs(hi2),0.3),60,500), move=done?0:Math.sin((t%6)/6*2*Math.PI)*40;
    c.fillStyle='#ff7043'; c.fillRect(0,470,620,70); c.strokeStyle='#37474f'; c.lineWidth=5; c.beginPath(); c.moveTo(90,by-10); c.lineTo(90,470); c.moveTo(530,by-10); c.lineTo(530,470); c.stroke();
    c.strokeStyle='#fdd835'; c.lineWidth=6; c.beginPath(); c.moveTo(90,by); c.lineTo(530,by); c.stroke(); label(c,tx('c.bar'),560,by,ink,13,'left');
    // the body is a curve through head, hips and legs (control point chosen so the curve passes through the hips)
    const pts=[[200+move,by-xs[2]*sc],[310+move,by-xs[1]*sc],[420+move,by-xs[0]*sc]];   // head+arms · hips · legs
    c.strokeStyle='#5e35b1'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(...pts[0]); c.quadraticCurveTo(2*pts[1][0]-(pts[0][0]+pts[2][0])/2,2*pts[1][1]-(pts[0][1]+pts[2][1])/2,pts[2][0],pts[2][1]); c.stroke();
    c.fillStyle='#ffcc80'; c.beginPath(); c.arc(pts[0][0]-12,pts[0][1]+4,14,0,7); c.fill();
    [2,1,0].forEach((i,k)=>{ if(i<3&&[0,1,2][k]<shown){ c.fillStyle=cols[i]; c.beginPath(); c.arc(pts[k][0],pts[k][1],mr(ms[i])*0.6,0,7); c.fill(); } });
    for(let k=0;k<3;k++){ const i=2-k; label(c,'m'+'₁₂₃'[i]+' = '+fmt(ms[i])+' kg',clamp(pts[k][0],70,540),clamp(pts[k][1]+(k===1?-50:46),20,500),cols[i]==='#8d6e63'?ink:cols[i],13); }
    const yc=by-Xs*sc; cmc(c,310+move,clamp(yc,20,520),11); label(c,tx('c.cm')+' '+fmt(Xs*100)+' cm',clamp(310+move+120,70,560),clamp(yc,30,500),THEME.good,14);
  }
  readout(c,['x_cm = Σmx ÷ Σm','= '+fmt(r.S)+' ÷ '+fmt(r.M),'= '+fmt(r.X)+' m'],660,20);
  // weighted average bars: each mass's share of the total
  const bx=660, by2=520, bw=270; c.fillStyle=THEME.panel; rr(c,bx-10,by2-150,bw+20,140,12); c.fill();
  c.save(); c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='left'; c.textBaseline='top'; c.fillText(tx('c.share'),bx,by2-142,bw); c.restore();
  let x0=bx; for(let i=0;i<3;i++){ const w=bw*ms[i]/r.M; c.fillStyle=cols[i]; c.fillRect(x0,by2-110,Math.max(w,1),34); x0+=w; }
  for(let i=0;i<3;i++) label(c,'m'+'₁₂₃'[i]+' '+fmt(100*ms[i]/r.M)+'%',bx+45+i*90,by2-40,cols[i]==='#8d6e63'?ink:cols[i],12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{m1:fmt(p.m1),x1:fmt(p.x1),m2:fmt(p.m2),x2:fmt(p.x2),m3:fmt(p.m3),x3:fmt(p.x3)}),
    steps:[`Σmx = ${fmt(p.m1)} × ${fmt(p.x1)} + ${fmt(p.m2)} × ${fmt(p.x2)} + ${fmt(p.m3)} × ${fmt(p.x3)} = ${fmt(r.S)} kg·m`,`Σm = ${fmt(r.M)} kg`,`x_cm = ${fmt(r.S)} ÷ ${fmt(r.M)}`],ans:`x_cm = ${fmt(r.X)} m`};
  const a=pick([20,30,40]), b=pick([20,25,30,50]), L=pick([2,3,4]);
  const q2={q:tx('q2',{a,b,L}),steps:[`x_cm = (${a} × 0 + ${b} × ${L}) ÷ (${a} + ${b})`,`= ${b*L} ÷ ${a+b}`],ans:`x_cm = ${fmt(b*L/(a+b))} m`};
  const m=pick([24,30,36,40]), d=pick([1,1.5,2]), n=pick([20,30,45,60]);
  const q3={q:tx('q3',{m,d,n}),steps:[tx('s3'),`${m} × ${d} = ${n} × x → x = ${m*d} ÷ ${n}`],ans:`x = ${fmt(m*d/n)} m`};
  const Mr=pick([1,2,3]), mm=pick([0.5,1,2]), Lr=pick([1,2]);
  const q4={q:tx('q4',{M:Mr,m:mm,L:Lr}),steps:[`x_cm = (${Mr} × ${fmt(Lr/2)} + ${mm} × ${Lr}) ÷ (${Mr} + ${mm})`,`= ${fmt(Mr*Lr/2+mm*Lr)} ÷ ${fmt(Mr+mm)}`],ans:`x_cm = ${fmt((Mr*Lr/2+mm*Lr)/(Mr+mm))} m`};
  const [a5,u5,b5,v5]=pick([[2,3,1,0],[4,2,2,5],[3,4,1,-2],[5,1,5,3]]), P5=a5*u5+b5*v5;
  const q5={q:tx('q5',{a:a5,u:u5,b:b5,v:v5}),steps:[`P = ${a5} × ${u5} + ${b5} × (${v5}) = ${P5} kg·m/s`,`v_cm = P ÷ M = ${P5} ÷ ${a5+b5}`],ans:`P = ${P5} kg·m/s · v_cm = ${fmt(P5/(a5+b5))} m/s`};
  const [M6,m6,v6]=pick([[10,4,30],[12,3,40],[6,2,50],[20,5,60]]), w6=m6*v6/(M6-m6);
  const q6={q:tx('q6',{M:M6,m:m6,v:v6}),steps:[tx('s6a'),`${m6} × ${v6} + ${M6-m6} × v₂ = 0 → v₂ = −${m6*v6} ÷ ${M6-m6}`],ans:tx('a6',{w:fmt(w6)})};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  let m; CM_RE.lastIndex=0; while((m=CM_RE.exec(q))){ const n=nums.find(n=>!n.kind&&n.v===+m[1]); if(n){ n.kind='length'; n.f=0.01; } }
  GRAM_RE.lastIndex=0; while((m=GRAM_RE.exec(q))){ const n=nums.find(n=>!n.kind&&n.v===+m[1]); if(n){ n.kind='mass'; n.f=0.001; } }
  const ms=x.byKind('mass'), ls=x.byKind('length');
  ['m1','m2','m3'].forEach((k,i)=>{ if(ms[i]) setP(k,ms[i].v*ms[i].f); });
  ['x1','x2','x3'].forEach((k,i)=>{ if(ls[i]) setP(k,ls[i].v*ls[i].f); });
},
tests:[
  ["en","centre of mass of a ruler: 10 g of coins at 5 cm, a 5 g coin at 28 cm, the 20 g ruler at 15 cm","ruler",{"m1":0.01,"x1":0.05,"m2":0.005,"x2":0.28,"m3":0.02,"x3":0.15}],
  ["en","center of mass of a see-saw: 30 kg child at 0.5 m, 20 kg child at 3.5 m, 20 kg plank at 2 m","seesaw",{"m1":30,"x1":0.5,"m2":20,"x2":3.5,"m3":20,"x3":2}],
  ["en","toppling truck: centre of gravity of a 6000 kg chassis at 1 m, 8000 kg load at 2.6 m, 2000 kg cab at 1.5 m","truck",{"m1":6000,"x1":1,"m2":8000,"x2":2.6,"m3":2000,"x3":1.5}],
  ["en","fosbury flop high jump: where is the centre of mass? legs 25 kg at -0.25 m, hips 30 kg at 0.08 m, arms and head 15 kg at -0.3 m","fosbury",{"m1":25,"x1":-0.25,"m2":30,"x2":0.08,"m3":15,"x3":-0.3}],
  ["es","centro de masas de un balancín: niño de 30 kg a 0.5 m, niña de 20 kg a 3.5 m","seesaw",{"m1":30,"x1":0.5,"m2":20,"x2":3.5}],
  ["hi","द्रव्यमान केंद्र: पैमाने पर 10 ग्राम सिक्के 5 सेमी पर","ruler",{"m1":0.01,"x1":0.05}],
  ["te","ద్రవ్యరాశి కేంద్రం: ట్రక్కు బోల్తా, 6000 కిలోలు 1 మీటర్ ఎత్తులో","truck",{"m1":6000,"x1":1}],
  ["ta","நிறை மையம்: உயரம் தாண்டுதல் ஃபாஸ்பரி","fosbury",{}],
  ["kn","ರಾಶಿ ಕೇಂದ್ರ: ಸೀಸಾ, 30 ಕಿಲೋ ಮಗು 0.5 m, 20 ಕಿಲೋ ಮಗು 3.5 m","seesaw",{"m1":30,"x1":0.5,"m2":20,"x2":3.5}]
],
i18n:{
 en:{
  "t5":"Motion of the centre of mass: the whole system (M = {M} kg) moves like one particle at x_cm, with total momentum P = M v_cm and M a_cm = F_ext. Internal pushes between the parts cannot move it: a firework that bursts in mid-air keeps its centre of mass on the same parabola.",
  "q5":"Two trolleys move along one track: {a} kg at {u} m/s and {b} kg at {v} m/s. Find the total momentum and the velocity of their centre of mass.",
  "q6":"A {M} kg shell at rest bursts into two pieces. A {m} kg piece flies off at {v} m/s. With no external force, what happens to the centre of mass, and how fast does the other piece move?",
  "s6a":"No external force → P stays 0 → the centre of mass stays at rest",
  "a6":"{w} m/s in the opposite direction",
  "name":"Centre of Mass",
  "fsub":"the centre of mass is the mass-weighted average position: the whole body balances, tips and moves as if all its mass were there",
  "idea":"Every object behaves as if all its mass sat at one point, the centre of mass. It is an average of the positions, weighted by mass, so it lies closer to the heavier parts. Support an object under it and it balances; tilt it until the centre of mass passes the edge of its base and it topples.",
  "p.m1":"mass 1 m₁","p.x1":"position of mass 1 x₁","p.m2":"mass 2 m₂","p.x2":"position of mass 2 x₂","p.m3":"mass 3 m₃","p.x3":"position of mass 3 x₃",
  "ex.ruler":"📏 Balancing a ruler with coins","ex.seesaw":"🛝 See-saw with two children","ex.truck":"🚚 Toppling truck load","ex.fosbury":"🏃 High jump: Fosbury flop",
  "v.M":"total mass Σm","v.S":"Σmx","v.X":"centre of mass x_cm",
  "x.ruler":"balance point on the ruler","x.seesaw":"turning effect about the pivot (2 m)","x.truck":"truck tips over beyond","x.fosbury":"centre of mass from the bar",
  "t1":"x_cm = Σmx ÷ Σm = {S} ÷ {M} = {X} m.",
  "t2":"It is a weighted average, so the heaviest mass ({m} kg at {x} m) pulls the centre of mass towards itself the most.",
  "t3":"Ask: what if m₁ were doubled? The centre of mass would move to {X} m. Which way, and why?",
  "t4.ruler":"Put a pencil under the {cm} cm mark and the ruler balances: the support is right under the centre of mass.",
  "t4.seesaw":"The pivot is at 2 m but the centre of mass is at {X} m, so the weight turns the see-saw with {T} N·m. To balance it, the lighter child moves out or the heavier one moves in.",
  "t4.truck":"The centre of mass is {X} m high and the wheels are 1 m either side of the middle, so tilted by more than {ang}° the truck topples. Heavy goods are loaded low to keep trucks and buses stable.",
  "t4.truck0":"The centre of mass is at or below the road, so this load could not tip the truck over: real loads always sit above the axle.",
  "t4.fosbury":"Arched over the bar, the jumper's centre of mass passes {d} cm below the bar while every part of the body goes over it, one part at a time.",
  "t4.fosup":"Here the centre of mass is {d} cm above the bar. Arching the back more, with head and legs lower, would bring it under the bar and save energy.",
  "q1":"On the board: {m1} kg at {x1} m, {m2} kg at {x2} m and {m3} kg at {x3} m. Find the centre of mass.",
  "q2":"Two children of {a} kg and {b} kg sit at the two ends of a light plank {L} m long. How far from the {a} kg child is the centre of mass?",
  "q3":"A {m} kg child sits {d} m from the pivot of a see-saw. Where must a {n} kg child sit on the other side to balance?",
  "s3":"balanced when the centre of mass is over the pivot: m₁d₁ = m₂d₂",
  "q4":"A uniform rod of {M} kg and length {L} m has a {m} kg mass fixed at one end. How far from the other end is the centre of mass?",
  "c.cm":"centre of mass","c.pivot":"pivot","c.bar":"bar","c.tilt":"road tilted {a}°","c.tip":"topples beyond {a}°","c.share":"share of the total mass"
 },
 es:{
  "t5":"Movimiento del centro de masa: todo el sistema (M = {M} kg) se mueve como una partícula en x_cm, con momento total P = M v_cm y M a_cm = F_ext. Los empujes internos entre las partes no lo mueven: un fuego artificial que estalla en el aire mantiene su centro de masa en la misma parábola.",
  "q5":"Dos carritos se mueven por una vía: {a} kg a {u} m/s y {b} kg a {v} m/s. Halla el momento total y la velocidad de su centro de masa.",
  "q6":"Un proyectil de {M} kg en reposo estalla en dos trozos. Un trozo de {m} kg sale a {v} m/s. Sin fuerza externa, ¿qué pasa con el centro de masa y a qué rapidez va el otro trozo?",
  "s6a":"Sin fuerza externa → P sigue siendo 0 → el centro de masa sigue en reposo",
  "a6":"{w} m/s en sentido contrario",
  "name":"Centro de masas",
  "fsub":"el centro de masas es la posición media ponderada por la masa: el cuerpo se equilibra, vuelca y se mueve como si toda su masa estuviera allí",
  "idea":"Todo objeto se comporta como si toda su masa estuviera en un punto, el centro de masas. Es una media de las posiciones ponderada por la masa, así que queda más cerca de las partes pesadas. Si lo apoyas justo debajo, se equilibra; si lo inclinas hasta que el centro de masas pasa el borde de su base, vuelca.",
  "p.m1":"masa 1 m₁","p.x1":"posición de la masa 1 x₁","p.m2":"masa 2 m₂","p.x2":"posición de la masa 2 x₂","p.m3":"masa 3 m₃","p.x3":"posición de la masa 3 x₃",
  "ex.ruler":"📏 Regla equilibrada con monedas","ex.seesaw":"🛝 Balancín con dos niños","ex.truck":"🚚 Camión cargado que vuelca","ex.fosbury":"🏃 Salto de altura: estilo Fosbury",
  "v.M":"masa total Σm","v.S":"Σmx","v.X":"centro de masas x_cm",
  "x.ruler":"punto de equilibrio en la regla","x.seesaw":"efecto de giro respecto al apoyo (2 m)","x.truck":"el camión vuelca a partir de","x.fosbury":"centro de masas respecto al listón",
  "t1":"x_cm = Σmx ÷ Σm = {S} ÷ {M} = {X} m.",
  "t2":"Es una media ponderada, así que la masa mayor ({m} kg en {x} m) es la que más atrae el centro de masas hacia sí.",
  "t3":"Pregunta: ¿y si m₁ fuera el doble? El centro de masas pasaría a {X} m. ¿Hacia dónde se mueve y por qué?",
  "t4.ruler":"Pon un lápiz bajo la marca de {cm} cm y la regla queda en equilibrio: el apoyo está justo debajo del centro de masas.",
  "t4.seesaw":"El apoyo está en 2 m pero el centro de masas está en {X} m, así que el peso hace girar el balancín con {T} N·m. Para equilibrarlo, el niño ligero se aleja o el pesado se acerca.",
  "t4.truck":"El centro de masas está a {X} m de altura y las ruedas a 1 m a cada lado del centro, así que si se inclina más de {ang}° el camión vuelca. La carga pesada se coloca abajo para que camiones y autobuses sean estables.",
  "t4.truck0":"El centro de masas está a la altura de la carretera o por debajo, así que esta carga no podría volcar el camión: una carga real siempre va por encima del eje.",
  "t4.fosbury":"Arqueado sobre el listón, el centro de masas del saltador pasa {d} cm por debajo del listón mientras cada parte del cuerpo lo supera, una tras otra.",
  "t4.fosup":"Aquí el centro de masas pasa {d} cm por encima del listón. Arqueando más la espalda, con cabeza y piernas más bajas, pasaría por debajo y ahorraría energía.",
  "q1":"En la pizarra: {m1} kg en {x1} m, {m2} kg en {x2} m y {m3} kg en {x3} m. Halla el centro de masas.",
  "q2":"Dos niños de {a} kg y {b} kg se sientan en los extremos de una tabla ligera de {L} m. ¿A qué distancia del niño de {a} kg está el centro de masas?",
  "q3":"Un niño de {m} kg se sienta a {d} m del apoyo de un balancín. ¿Dónde debe sentarse un niño de {n} kg al otro lado para equilibrarlo?",
  "s3":"hay equilibrio cuando el centro de masas está sobre el apoyo: m₁d₁ = m₂d₂",
  "q4":"Una varilla uniforme de {M} kg y {L} m de largo tiene una masa de {m} kg en un extremo. ¿A qué distancia del otro extremo está el centro de masas?",
  "c.cm":"centro de masas","c.pivot":"apoyo","c.bar":"listón","c.tilt":"carretera inclinada {a}°","c.tip":"vuelca a partir de {a}°","c.share":"parte de la masa total"
 },
 hi:{
  "t5":"द्रव्यमान केंद्र की गति: पूरा निकाय (M = {M} kg) x_cm पर एक कण की तरह चलता है, कुल संवेग P = M v_cm और M a_cm = F_बाह्य। भागों के बीच के आंतरिक बल इसे नहीं हिला सकते: हवा में फटने वाली आतिशबाज़ी का द्रव्यमान केंद्र उसी परवलय पर चलता रहता है।",
  "q5":"एक पटरी पर दो ट्रॉलियाँ: {a} kg, {u} m/s से और {b} kg, {v} m/s से। कुल संवेग और द्रव्यमान केंद्र का वेग ज्ञात कीजिए।",
  "q6":"विराम में {M} kg का गोला फटकर दो टुकड़े होता है। {m} kg का टुकड़ा {v} m/s से उड़ता है। बाह्य बल न हो तो द्रव्यमान केंद्र का क्या होगा, और दूसरा टुकड़ा कितनी चाल से चलेगा?",
  "s6a":"बाह्य बल नहीं → P = 0 ही रहता है → द्रव्यमान केंद्र विराम में रहता है",
  "a6":"विपरीत दिशा में {w} m/s",
  "name":"द्रव्यमान केंद्र",
  "fsub":"द्रव्यमान केंद्र द्रव्यमान से भारित औसत स्थिति है: पूरा पिंड ऐसे संतुलित होता, पलटता और चलता है मानो सारा द्रव्यमान वहीं हो",
  "idea":"हर वस्तु ऐसे व्यवहार करती है मानो उसका सारा द्रव्यमान एक बिंदु, द्रव्यमान केंद्र, पर हो। यह स्थितियों का द्रव्यमान से भारित औसत है, इसलिए भारी भागों के पास होता है। ठीक इसके नीचे सहारा दें तो वस्तु संतुलित रहती है; इतना झुकाएँ कि द्रव्यमान केंद्र आधार के किनारे से बाहर जाए तो वह पलट जाती है।",
  "p.m1":"द्रव्यमान 1 m₁","p.x1":"द्रव्यमान 1 की स्थिति x₁","p.m2":"द्रव्यमान 2 m₂","p.x2":"द्रव्यमान 2 की स्थिति x₂","p.m3":"द्रव्यमान 3 m₃","p.x3":"द्रव्यमान 3 की स्थिति x₃",
  "ex.ruler":"📏 सिक्कों से पैमाना संतुलित करना","ex.seesaw":"🛝 दो बच्चों का सी-सॉ","ex.truck":"🚚 लदे ट्रक का पलटना","ex.fosbury":"🏃 ऊँची कूद: फ़ॉसबरी फ़्लॉप",
  "v.M":"कुल द्रव्यमान Σm","v.S":"Σmx","v.X":"द्रव्यमान केंद्र x_cm",
  "x.ruler":"पैमाने पर संतुलन बिंदु","x.seesaw":"धुरी (2 m) के परितः घूर्णन प्रभाव","x.truck":"ट्रक इससे अधिक झुकने पर पलटता है","x.fosbury":"छड़ से द्रव्यमान केंद्र",
  "t1":"x_cm = Σmx ÷ Σm = {S} ÷ {M} = {X} m।",
  "t2":"यह भारित औसत है, इसलिए सबसे भारी द्रव्यमान ({m} kg, {x} m पर) द्रव्यमान केंद्र को सबसे अधिक अपनी ओर खींचता है।",
  "t3":"पूछिए: m₁ दोगुना हो तो? द्रव्यमान केंद्र {X} m पर चला जाएगा। किस ओर, और क्यों?",
  "t4.ruler":"{cm} cm के निशान के नीचे पेंसिल रखें, पैमाना संतुलित हो जाता है: सहारा ठीक द्रव्यमान केंद्र के नीचे है।",
  "t4.seesaw":"धुरी 2 m पर है पर द्रव्यमान केंद्र {X} m पर, इसलिए भार सी-सॉ को {T} N·m से घुमाता है। संतुलन के लिए हल्का बच्चा बाहर खिसके या भारी बच्चा अंदर।",
  "t4.truck":"द्रव्यमान केंद्र {X} m ऊँचा है और पहिये बीच से 1 m दोनों ओर हैं, इसलिए {ang}° से अधिक झुकने पर ट्रक पलट जाता है। भारी सामान नीचे लादा जाता है ताकि ट्रक और बसें स्थिर रहें।",
  "t4.truck0":"द्रव्यमान केंद्र सड़क के स्तर पर या नीचे है, इसलिए यह भार ट्रक को नहीं पलट सकता: असली भार हमेशा धुरे से ऊपर होता है।",
  "t4.fosbury":"छड़ के ऊपर कमान बने कूदने वाले का द्रव्यमान केंद्र छड़ से {d} cm नीचे से निकलता है, जबकि शरीर का हर भाग एक-एक करके छड़ के ऊपर से जाता है।",
  "t4.fosup":"यहाँ द्रव्यमान केंद्र छड़ से {d} cm ऊपर है। पीठ को और मोड़कर, सिर और पैर नीचे रखकर, वह छड़ के नीचे आ जाता और ऊर्जा बचती।",
  "q1":"बोर्ड पर: {m1} kg, {x1} m पर; {m2} kg, {x2} m पर और {m3} kg, {x3} m पर। द्रव्यमान केंद्र ज्ञात करें।",
  "q2":"{a} kg और {b} kg के दो बच्चे {L} m लंबे हल्के तख्ते के दोनों सिरों पर बैठे हैं। द्रव्यमान केंद्र {a} kg वाले बच्चे से कितनी दूर है?",
  "q3":"{m} kg का बच्चा सी-सॉ की धुरी से {d} m पर बैठा है। संतुलन के लिए {n} kg का बच्चा दूसरी ओर कहाँ बैठे?",
  "s3":"द्रव्यमान केंद्र धुरी के ऊपर होने पर संतुलन: m₁d₁ = m₂d₂",
  "q4":"{M} kg और {L} m लंबी एकसमान छड़ के एक सिरे पर {m} kg का द्रव्यमान लगा है। दूसरे सिरे से द्रव्यमान केंद्र कितनी दूर है?",
  "c.cm":"द्रव्यमान केंद्र","c.pivot":"धुरी","c.bar":"छड़","c.tilt":"सड़क {a}° झुकी","c.tip":"{a}° से अधिक पर पलटेगा","c.share":"कुल द्रव्यमान में हिस्सा"
 },
 te:{
  "t5":"ద్రవ్యరాశి కేంద్రం చలనం: మొత్తం వ్యవస్థ (M = {M} kg) x_cm వద్ద ఒకే కణంలా కదులుతుంది, మొత్తం ద్రవ్యవేగం P = M v_cm, M a_cm = F_బాహ్య. భాగాల మధ్య అంతర బలాలు దాన్ని కదిలించలేవు: గాలిలో పేలే బాణసంచా ద్రవ్యరాశి కేంద్రం అదే పరావలయంపై కొనసాగుతుంది.",
  "q5":"ఒకే పట్టాపై రెండు ట్రాలీలు: {a} kg {u} m/s తో, {b} kg {v} m/s తో. మొత్తం ద్రవ్యవేగం, ద్రవ్యరాశి కేంద్రం వేగం కనుగొనండి.",
  "q6":"నిశ్చలంగా ఉన్న {M} kg గుండు పేలి రెండు ముక్కలవుతుంది. {m} kg ముక్క {v} m/s తో ఎగురుతుంది. బాహ్య బలం లేకపోతే ద్రవ్యరాశి కేంద్రానికి ఏమవుతుంది, రెండో ముక్క ఎంత వేగంతో కదులుతుంది?",
  "s6a":"బాహ్య బలం లేదు → P = 0 గానే ఉంటుంది → ద్రవ్యరాశి కేంద్రం నిశ్చలంగానే ఉంటుంది",
  "a6":"వ్యతిరేక దిశలో {w} m/s",
  "name":"ద్రవ్యరాశి కేంద్రం",
  "fsub":"ద్రవ్యరాశి కేంద్రం ద్రవ్యరాశితో భారిత సగటు స్థానం: మొత్తం ద్రవ్యరాశి అక్కడే ఉన్నట్లు వస్తువు సమతుల్యమవుతుంది, బోల్తా పడుతుంది, కదులుతుంది",
  "idea":"ప్రతి వస్తువు తన మొత్తం ద్రవ్యరాశి ఒకే బిందువు, ద్రవ్యరాశి కేంద్రం వద్ద ఉన్నట్లు ప్రవర్తిస్తుంది. ఇది స్థానాల ద్రవ్యరాశి భారిత సగటు, కాబట్టి బరువైన భాగాలకు దగ్గరగా ఉంటుంది. దాని కింద ఆధారం ఇస్తే వస్తువు సమతుల్యమవుతుంది; ద్రవ్యరాశి కేంద్రం ఆధారం అంచు దాటేంత వంచితే బోల్తా పడుతుంది.",
  "p.m1":"ద్రవ్యరాశి 1 m₁","p.x1":"ద్రవ్యరాశి 1 స్థానం x₁","p.m2":"ద్రవ్యరాశి 2 m₂","p.x2":"ద్రవ్యరాశి 2 స్థానం x₂","p.m3":"ద్రవ్యరాశి 3 m₃","p.x3":"ద్రవ్యరాశి 3 స్థానం x₃",
  "ex.ruler":"📏 నాణేలతో స్కేలు సమతుల్యం","ex.seesaw":"🛝 ఇద్దరు పిల్లల సీసా","ex.truck":"🚚 లోడు ట్రక్కు బోల్తా","ex.fosbury":"🏃 హై జంప్: ఫాస్బరీ ఫ్లాప్",
  "v.M":"మొత్తం ద్రవ్యరాశి Σm","v.S":"Σmx","v.X":"ద్రవ్యరాశి కేంద్రం x_cm",
  "x.ruler":"స్కేలుపై సమతుల్య బిందువు","x.seesaw":"ఆధారం (2 m) చుట్టూ భ్రమణ ప్రభావం","x.truck":"దీనికి మించి వంగితే ట్రక్కు బోల్తా","x.fosbury":"కడ్డీ నుండి ద్రవ్యరాశి కేంద్రం",
  "t1":"x_cm = Σmx ÷ Σm = {S} ÷ {M} = {X} m.",
  "t2":"ఇది భారిత సగటు, కాబట్టి అత్యంత బరువైన ద్రవ్యరాశి ({m} kg, {x} m వద్ద) ద్రవ్యరాశి కేంద్రాన్ని ఎక్కువగా తన వైపు లాగుతుంది.",
  "t3":"అడగండి: m₁ రెట్టింపైతే? ద్రవ్యరాశి కేంద్రం {X} m కు జరుగుతుంది. ఏ వైపు, ఎందుకు?",
  "t4.ruler":"{cm} cm గుర్తు కింద పెన్సిల్ పెడితే స్కేలు సమతుల్యమవుతుంది: ఆధారం సరిగ్గా ద్రవ్యరాశి కేంద్రం కింద ఉంది.",
  "t4.seesaw":"ఆధారం 2 m వద్ద ఉంది కానీ ద్రవ్యరాశి కేంద్రం {X} m వద్ద, కాబట్టి బరువు సీసాను {T} N·m తో తిప్పుతుంది. సమతుల్యం కోసం తేలికైన పిల్లవాడు బయటికి లేదా బరువైనవాడు లోపలికి జరగాలి.",
  "t4.truck":"ద్రవ్యరాశి కేంద్రం {X} m ఎత్తులో ఉంది, చక్రాలు మధ్య నుండి రెండు వైపులా 1 m దూరంలో ఉన్నాయి, కాబట్టి {ang}° కంటే ఎక్కువ వంగితే ట్రక్కు బోల్తా పడుతుంది. ట్రక్కులు, బస్సులు స్థిరంగా ఉండేందుకు బరువైన సరుకు కిందే పెడతారు.",
  "t4.truck0":"ద్రవ్యరాశి కేంద్రం రోడ్డు స్థాయిలో లేదా కింద ఉంది, కాబట్టి ఈ లోడు ట్రక్కును బోల్తా పడేయలేదు: నిజమైన లోడు ఎప్పుడూ ఇరుసు పైనే ఉంటుంది.",
  "t4.fosbury":"కడ్డీపై వంపుగా వంగిన దూకేవారి ద్రవ్యరాశి కేంద్రం కడ్డీకి {d} cm కింద నుండి వెళ్తుంది, శరీరంలోని ప్రతి భాగం ఒక్కొక్కటిగా కడ్డీ పైనుండి దాటుతుంది.",
  "t4.fosup":"ఇక్కడ ద్రవ్యరాశి కేంద్రం కడ్డీకి {d} cm పైన ఉంది. వీపును ఇంకా వంచి, తల, కాళ్ళు కిందికి ఉంచితే అది కడ్డీ కిందికి వచ్చి శక్తి ఆదా అవుతుంది.",
  "q1":"బోర్డుపై: {m1} kg {x1} m వద్ద, {m2} kg {x2} m వద్ద, {m3} kg {x3} m వద్ద. ద్రవ్యరాశి కేంద్రం కనుగొనండి.",
  "q2":"{a} kg, {b} kg పిల్లలు {L} m పొడవైన తేలికపాటి పలక రెండు చివరల కూర్చున్నారు. ద్రవ్యరాశి కేంద్రం {a} kg పిల్లవాడి నుండి ఎంత దూరం?",
  "q3":"{m} kg పిల్లవాడు సీసా ఆధారం నుండి {d} m దూరంలో కూర్చున్నాడు. సమతుల్యం కోసం {n} kg పిల్లవాడు అవతలి వైపు ఎక్కడ కూర్చోవాలి?",
  "s3":"ద్రవ్యరాశి కేంద్రం ఆధారం పైన ఉన్నప్పుడు సమతుల్యం: m₁d₁ = m₂d₂",
  "q4":"{M} kg, {L} m పొడవైన ఏకరీతి కడ్డీ ఒక చివర {m} kg ద్రవ్యరాశి బిగించి ఉంది. మరో చివర నుండి ద్రవ్యరాశి కేంద్రం ఎంత దూరం?",
  "c.cm":"ద్రవ్యరాశి కేంద్రం","c.pivot":"ఆధారం","c.bar":"కడ్డీ","c.tilt":"రోడ్డు వాలు {a}°","c.tip":"{a}° దాటితే బోల్తా","c.share":"మొత్తం ద్రవ్యరాశిలో వాటా"
 },
 ta:{
  "t5":"நிறை மையத்தின் இயக்கம்: முழு அமைப்பும் (M = {M} kg) x_cm இல் ஒரே துகள் போல இயங்கும், மொத்த உந்தம் P = M v_cm, M a_cm = F_வெளி. பகுதிகளுக்கிடையான உள் விசைகள் அதை நகர்த்தா: வானில் வெடிக்கும் வாணவெடியின் நிறை மையம் அதே பரவளையத்தில் தொடரும்.",
  "q5":"ஒரே தண்டவாளத்தில் இரு தள்ளுவண்டிகள்: {a} kg {u} m/s-இல், {b} kg {v} m/s-இல். மொத்த உந்தத்தையும் நிறை மையத்தின் திசைவேகத்தையும் காண்க.",
  "q6":"ஓய்விலுள்ள {M} kg குண்டு வெடித்து இரு துண்டுகளாகிறது. {m} kg துண்டு {v} m/s-இல் பறக்கிறது. வெளி விசை இல்லையெனில் நிறை மையம் என்ன ஆகும், மற்ற துண்டு எவ்வளவு வேகத்தில் நகரும்?",
  "s6a":"வெளி விசை இல்லை → P = 0 ஆகவே இருக்கும் → நிறை மையம் ஓய்விலேயே இருக்கும்",
  "a6":"எதிர்த் திசையில் {w} m/s",
  "name":"நிறை மையம்",
  "fsub":"நிறை மையம் என்பது நிறையால் எடையிட்ட சராசரி நிலை: முழு நிறையும் அங்கேயே இருப்பதுபோல் பொருள் சமநிலை அடைகிறது, கவிழ்கிறது, நகர்கிறது",
  "idea":"ஒவ்வொரு பொருளும் தன் முழு நிறையும் ஒரே புள்ளியில், நிறை மையத்தில், இருப்பதுபோல் நடந்துகொள்கிறது. இது நிலைகளின் நிறையால் எடையிட்ட சராசரி, எனவே கனமான பகுதிகளுக்கு அருகில் இருக்கும். அதன் கீழே தாங்கினால் பொருள் சமநிலை அடையும்; நிறை மையம் அடிப்பகுதியின் விளிம்பைத் தாண்டும் அளவு சாய்த்தால் கவிழும்.",
  "p.m1":"நிறை 1 m₁","p.x1":"நிறை 1 இன் நிலை x₁","p.m2":"நிறை 2 m₂","p.x2":"நிறை 2 இன் நிலை x₂","p.m3":"நிறை 3 m₃","p.x3":"நிறை 3 இன் நிலை x₃",
  "ex.ruler":"📏 நாணயங்களால் அளவுகோலைச் சமநிலைப்படுத்தல்","ex.seesaw":"🛝 இரு குழந்தைகளின் சீசா","ex.truck":"🚚 சுமை லாரி கவிழ்தல்","ex.fosbury":"🏃 உயரம் தாண்டுதல்: ஃபாஸ்பரி தாவல்",
  "v.M":"மொத்த நிறை Σm","v.S":"Σmx","v.X":"நிறை மையம் x_cm",
  "x.ruler":"அளவுகோலில் சமநிலைப் புள்ளி","x.seesaw":"தாங்கியைப் (2 m) பற்றிய திருப்பு விளைவு","x.truck":"இதைத் தாண்டிச் சாய்ந்தால் லாரி கவிழும்","x.fosbury":"கம்பியிலிருந்து நிறை மையம்",
  "t1":"x_cm = Σmx ÷ Σm = {S} ÷ {M} = {X} m.",
  "t2":"இது எடையிட்ட சராசரி, எனவே மிகக் கனமான நிறை ({m} kg, {x} m இல்) நிறை மையத்தைத் தன் பக்கம் அதிகம் இழுக்கிறது.",
  "t3":"கேளுங்கள்: m₁ இரட்டிப்பானால்? நிறை மையம் {X} m க்கு நகரும். எப்பக்கம், ஏன்?",
  "t4.ruler":"{cm} cm குறியின் கீழ் பென்சிலை வைத்தால் அளவுகோல் சமநிலை அடைகிறது: தாங்கி சரியாக நிறை மையத்தின் கீழ் உள்ளது.",
  "t4.seesaw":"தாங்கி 2 m இல் உள்ளது, ஆனால் நிறை மையம் {X} m இல், எனவே எடை சீசாவை {T} N·m ஆல் திருப்புகிறது. சமநிலைக்கு இலேசான குழந்தை வெளியே அல்லது கனமான குழந்தை உள்ளே நகர வேண்டும்.",
  "t4.truck":"நிறை மையம் {X} m உயரத்தில் உள்ளது, சக்கரங்கள் நடுவிலிருந்து இருபுறமும் 1 m இல் உள்ளன, எனவே {ang}° க்கு மேல் சாய்ந்தால் லாரி கவிழும். லாரிகளும் பேருந்துகளும் நிலையாக இருக்கக் கனமான சரக்கு கீழே ஏற்றப்படுகிறது.",
  "t4.truck0":"நிறை மையம் சாலை மட்டத்தில் அல்லது கீழே உள்ளது, எனவே இந்தச் சுமை லாரியைக் கவிழ்க்க முடியாது: உண்மையான சுமை எப்போதும் அச்சுக்கு மேலே இருக்கும்.",
  "t4.fosbury":"கம்பி மேல் வளைந்த தாண்டுபவரின் நிறை மையம் கம்பிக்கு {d} cm கீழே செல்கிறது, உடலின் ஒவ்வொரு பகுதியும் ஒன்றன்பின் ஒன்றாகக் கம்பியைத் தாண்டுகிறது.",
  "t4.fosup":"இங்கே நிறை மையம் கம்பிக்கு {d} cm மேலே உள்ளது. முதுகை இன்னும் வளைத்து, தலையும் கால்களும் தாழ்வாக இருந்தால் அது கம்பிக்குக் கீழே வந்து ஆற்றல் மிச்சமாகும்.",
  "q1":"பலகையில்: {m1} kg, {x1} m இல்; {m2} kg, {x2} m இல்; {m3} kg, {x3} m இல். நிறை மையத்தைக் காண்க.",
  "q2":"{a} kg, {b} kg குழந்தைகள் {L} m நீள இலேசான பலகையின் இரு முனைகளில் அமர்ந்துள்ளனர். நிறை மையம் {a} kg குழந்தையிடமிருந்து எவ்வளவு தொலைவு?",
  "q3":"{m} kg குழந்தை சீசாவின் தாங்கியிலிருந்து {d} m இல் அமர்ந்துள்ளது. சமநிலைக்கு {n} kg குழந்தை மறுபுறம் எங்கே அமர வேண்டும்?",
  "s3":"நிறை மையம் தாங்கிக்கு மேல் இருக்கும்போது சமநிலை: m₁d₁ = m₂d₂",
  "q4":"{M} kg, {L} m நீள சீரான கம்பியின் ஒரு முனையில் {m} kg நிறை பொருத்தப்பட்டுள்ளது. மறுமுனையிலிருந்து நிறை மையம் எவ்வளவு தொலைவு?",
  "c.cm":"நிறை மையம்","c.pivot":"தாங்கி","c.bar":"கம்பி","c.tilt":"சாலை சாய்வு {a}°","c.tip":"{a}° தாண்டினால் கவிழும்","c.share":"மொத்த நிறையில் பங்கு"
 },
 kn:{
  "t5":"ದ್ರವ್ಯರಾಶಿ ಕೇಂದ್ರದ ಚಲನೆ: ಇಡೀ ವ್ಯವಸ್ಥೆ (M = {M} kg) x_cm ನಲ್ಲಿ ಒಂದೇ ಕಣದಂತೆ ಚಲಿಸುತ್ತದೆ, ಒಟ್ಟು ಸಂವೇಗ P = M v_cm ಮತ್ತು M a_cm = F_ಬಾಹ್ಯ. ಭಾಗಗಳ ನಡುವಿನ ಆಂತರಿಕ ಬಲಗಳು ಅದನ್ನು ಚಲಿಸಲಾರವು: ಗಾಳಿಯಲ್ಲಿ ಸಿಡಿಯುವ ಪಟಾಕಿಯ ದ್ರವ್ಯರಾಶಿ ಕೇಂದ್ರ ಅದೇ ಪರವಲಯದಲ್ಲಿ ಮುಂದುವರಿಯುತ್ತದೆ.",
  "q5":"ಒಂದೇ ಹಳಿಯ ಮೇಲೆ ಎರಡು ಟ್ರಾಲಿಗಳು: {a} kg {u} m/s ನಲ್ಲಿ, {b} kg {v} m/s ನಲ್ಲಿ. ಒಟ್ಟು ಸಂವೇಗ ಮತ್ತು ದ್ರವ್ಯರಾಶಿ ಕೇಂದ್ರದ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6":"ವಿರಾಮದಲ್ಲಿರುವ {M} kg ಗುಂಡು ಸಿಡಿದು ಎರಡು ತುಂಡಾಗುತ್ತದೆ. {m} kg ತುಂಡು {v} m/s ನಲ್ಲಿ ಹಾರುತ್ತದೆ. ಬಾಹ್ಯ ಬಲವಿಲ್ಲದಿದ್ದರೆ ದ್ರವ್ಯರಾಶಿ ಕೇಂದ್ರಕ್ಕೆ ಏನಾಗುತ್ತದೆ, ಇನ್ನೊಂದು ತುಂಡು ಎಷ್ಟು ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ?",
  "s6a":"ಬಾಹ್ಯ ಬಲವಿಲ್ಲ → P = 0 ಆಗಿಯೇ ಇರುತ್ತದೆ → ದ್ರವ್ಯರಾಶಿ ಕೇಂದ್ರ ವಿರಾಮದಲ್ಲೇ ಇರುತ್ತದೆ",
  "a6":"ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ {w} m/s",
  "name":"ರಾಶಿ ಕೇಂದ್ರ",
  "fsub":"ರಾಶಿ ಕೇಂದ್ರ ರಾಶಿಯಿಂದ ತೂಕಿಸಿದ ಸರಾಸರಿ ಸ್ಥಾನ: ಸಂಪೂರ್ಣ ರಾಶಿ ಅಲ್ಲೇ ಇರುವಂತೆ ವಸ್ತು ಸಮತೋಲನಗೊಳ್ಳುತ್ತದೆ, ಉರುಳುತ್ತದೆ, ಚಲಿಸುತ್ತದೆ",
  "idea":"ಪ್ರತಿ ವಸ್ತುವೂ ತನ್ನ ಸಂಪೂರ್ಣ ರಾಶಿ ಒಂದೇ ಬಿಂದು, ರಾಶಿ ಕೇಂದ್ರದಲ್ಲಿ ಇರುವಂತೆ ವರ್ತಿಸುತ್ತದೆ. ಇದು ಸ್ಥಾನಗಳ ರಾಶಿಯಿಂದ ತೂಕಿಸಿದ ಸರಾಸರಿ, ಆದ್ದರಿಂದ ಭಾರವಾದ ಭಾಗಗಳ ಹತ್ತಿರ ಇರುತ್ತದೆ. ಅದರ ಕೆಳಗೆ ಆಧಾರ ಕೊಟ್ಟರೆ ವಸ್ತು ಸಮತೋಲನಗೊಳ್ಳುತ್ತದೆ; ರಾಶಿ ಕೇಂದ್ರ ತಳದ ಅಂಚನ್ನು ದಾಟುವಷ್ಟು ಓರೆಯಾಗಿಸಿದರೆ ಉರುಳುತ್ತದೆ.",
  "p.m1":"ರಾಶಿ 1 m₁","p.x1":"ರಾಶಿ 1 ರ ಸ್ಥಾನ x₁","p.m2":"ರಾಶಿ 2 m₂","p.x2":"ರಾಶಿ 2 ರ ಸ್ಥಾನ x₂","p.m3":"ರಾಶಿ 3 m₃","p.x3":"ರಾಶಿ 3 ರ ಸ್ಥಾನ x₃",
  "ex.ruler":"📏 ನಾಣ್ಯಗಳಿಂದ ಅಳತೆಪಟ್ಟಿ ಸಮತೋಲನ","ex.seesaw":"🛝 ಇಬ್ಬರು ಮಕ್ಕಳ ಸೀಸಾ","ex.truck":"🚚 ಸರಕು ಲಾರಿ ಉರುಳುವುದು","ex.fosbury":"🏃 ಎತ್ತರ ಜಿಗಿತ: ಫಾಸ್ಬರಿ ಜಿಗಿತ",
  "v.M":"ಒಟ್ಟು ರಾಶಿ Σm","v.S":"Σmx","v.X":"ರಾಶಿ ಕೇಂದ್ರ x_cm",
  "x.ruler":"ಅಳತೆಪಟ್ಟಿಯ ಸಮತೋಲನ ಬಿಂದು","x.seesaw":"ಆಧಾರ (2 m) ದ ಸುತ್ತ ತಿರುಗಿಸುವ ಪರಿಣಾಮ","x.truck":"ಇದಕ್ಕಿಂತ ಓರೆಯಾದರೆ ಲಾರಿ ಉರುಳುತ್ತದೆ","x.fosbury":"ಸರಳಿನಿಂದ ರಾಶಿ ಕೇಂದ್ರ",
  "t1":"x_cm = Σmx ÷ Σm = {S} ÷ {M} = {X} m.",
  "t2":"ಇದು ತೂಕಿಸಿದ ಸರಾಸರಿ, ಆದ್ದರಿಂದ ಅತ್ಯಂತ ಭಾರವಾದ ರಾಶಿ ({m} kg, {x} m ನಲ್ಲಿ) ರಾಶಿ ಕೇಂದ್ರವನ್ನು ಹೆಚ್ಚು ತನ್ನ ಕಡೆಗೆ ಎಳೆಯುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: m₁ ಎರಡರಷ್ಟಾದರೆ? ರಾಶಿ ಕೇಂದ್ರ {X} m ಗೆ ಸರಿಯುತ್ತದೆ. ಯಾವ ಕಡೆ, ಏಕೆ?",
  "t4.ruler":"{cm} cm ಗುರುತಿನ ಕೆಳಗೆ ಪೆನ್ಸಿಲ್ ಇಟ್ಟರೆ ಅಳತೆಪಟ್ಟಿ ಸಮತೋಲನಗೊಳ್ಳುತ್ತದೆ: ಆಧಾರ ಸರಿಯಾಗಿ ರಾಶಿ ಕೇಂದ್ರದ ಕೆಳಗಿದೆ.",
  "t4.seesaw":"ಆಧಾರ 2 m ನಲ್ಲಿದೆ ಆದರೆ ರಾಶಿ ಕೇಂದ್ರ {X} m ನಲ್ಲಿ, ಆದ್ದರಿಂದ ತೂಕ ಸೀಸಾವನ್ನು {T} N·m ನಿಂದ ತಿರುಗಿಸುತ್ತದೆ. ಸಮತೋಲನಕ್ಕೆ ಹಗುರ ಮಗು ಹೊರಕ್ಕೆ ಅಥವಾ ಭಾರದ ಮಗು ಒಳಕ್ಕೆ ಸರಿಯಬೇಕು.",
  "t4.truck":"ರಾಶಿ ಕೇಂದ್ರ {X} m ಎತ್ತರದಲ್ಲಿದೆ, ಚಕ್ರಗಳು ಮಧ್ಯದಿಂದ ಎರಡೂ ಕಡೆ 1 m ದೂರದಲ್ಲಿವೆ, ಆದ್ದರಿಂದ {ang}° ಗಿಂತ ಹೆಚ್ಚು ಓರೆಯಾದರೆ ಲಾರಿ ಉರುಳುತ್ತದೆ. ಲಾರಿ, ಬಸ್ಸುಗಳು ಸ್ಥಿರವಾಗಿರಲು ಭಾರದ ಸರಕನ್ನು ಕೆಳಗೆ ತುಂಬುತ್ತಾರೆ.",
  "t4.truck0":"ರಾಶಿ ಕೇಂದ್ರ ರಸ್ತೆ ಮಟ್ಟದಲ್ಲಿ ಅಥವಾ ಕೆಳಗಿದೆ, ಆದ್ದರಿಂದ ಈ ಸರಕು ಲಾರಿಯನ್ನು ಉರುಳಿಸಲಾರದು: ನಿಜವಾದ ಸರಕು ಯಾವಾಗಲೂ ಅಚ್ಚಿನ ಮೇಲಿರುತ್ತದೆ.",
  "t4.fosbury":"ಸರಳಿನ ಮೇಲೆ ಬಾಗಿದ ಜಿಗಿಯುವವನ ರಾಶಿ ಕೇಂದ್ರ ಸರಳಿಗಿಂತ {d} cm ಕೆಳಗೆ ಹೋಗುತ್ತದೆ, ದೇಹದ ಪ್ರತಿ ಭಾಗ ಒಂದೊಂದಾಗಿ ಸರಳಿನ ಮೇಲೆ ದಾಟುತ್ತದೆ.",
  "t4.fosup":"ಇಲ್ಲಿ ರಾಶಿ ಕೇಂದ್ರ ಸರಳಿಗಿಂತ {d} cm ಮೇಲಿದೆ. ಬೆನ್ನನ್ನು ಇನ್ನೂ ಬಾಗಿಸಿ, ತಲೆ ಮತ್ತು ಕಾಲುಗಳನ್ನು ಕೆಳಗಿಟ್ಟರೆ ಅದು ಸರಳಿನ ಕೆಳಗೆ ಬಂದು ಶಕ್ತಿ ಉಳಿಯುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {m1} kg, {x1} m ನಲ್ಲಿ; {m2} kg, {x2} m ನಲ್ಲಿ; {m3} kg, {x3} m ನಲ್ಲಿ. ರಾಶಿ ಕೇಂದ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"{a} kg ಮತ್ತು {b} kg ಮಕ್ಕಳು {L} m ಉದ್ದದ ಹಗುರ ಹಲಗೆಯ ಎರಡು ತುದಿಗಳಲ್ಲಿ ಕುಳಿತಿದ್ದಾರೆ. ರಾಶಿ ಕೇಂದ್ರ {a} kg ಮಗುವಿನಿಂದ ಎಷ್ಟು ದೂರ?",
  "q3":"{m} kg ಮಗು ಸೀಸಾದ ಆಧಾರದಿಂದ {d} m ದೂರದಲ್ಲಿ ಕುಳಿತಿದೆ. ಸಮತೋಲನಕ್ಕೆ {n} kg ಮಗು ಇನ್ನೊಂದು ಕಡೆ ಎಲ್ಲಿ ಕುಳಿತುಕೊಳ್ಳಬೇಕು?",
  "s3":"ರಾಶಿ ಕೇಂದ್ರ ಆಧಾರದ ಮೇಲಿದ್ದಾಗ ಸಮತೋಲನ: m₁d₁ = m₂d₂",
  "q4":"{M} kg, {L} m ಉದ್ದದ ಏಕರೂಪ ಸರಳಿನ ಒಂದು ತುದಿಗೆ {m} kg ರಾಶಿ ಜೋಡಿಸಲಾಗಿದೆ. ಇನ್ನೊಂದು ತುದಿಯಿಂದ ರಾಶಿ ಕೇಂದ್ರ ಎಷ್ಟು ದೂರ?",
  "c.cm":"ರಾಶಿ ಕೇಂದ್ರ","c.pivot":"ಆಧಾರ","c.bar":"ಸರಳು","c.tilt":"ರಸ್ತೆ ಓರೆ {a}°","c.tip":"{a}° ದಾಟಿದರೆ ಉರುಳುತ್ತದೆ","c.share":"ಒಟ್ಟು ರಾಶಿಯಲ್ಲಿ ಪಾಲು"
 }
},
// cb = centre-of-mass words that win this topic over Moments (see-saw) and others
kw:{
  en:{law:["centre of mass","center of mass","centre of gravity","center of gravity","x_cm","weighted average position"],
    ex:{ruler:["ruler","pencil"],seesaw:["see-saw","seesaw","plank"],truck:["truck","lorry","toppl","topple"],fosbury:["fosbury","high jump","high jumper"]},
    param:{m1:["mass"],x1:["position"]},
    cb:["centre of mass","center of mass","centre of gravity","center of gravity","fosbury","toppling truck","x_cm"]},
  es:{law:["centro de masas","centro de masa","centro de gravedad"],
    ex:{ruler:["regla","lápiz"],seesaw:["balancín","subibaja"],truck:["camión","vuelca"],fosbury:["fosbury","salto de altura"]},
    param:{m1:["masa"],x1:["posición"]},
    cb:["centro de masas","centro de masa","centro de gravedad","fosbury"]},
  hi:{law:["द्रव्यमान केंद्र","द्रव्यमान केन्द्र","गुरुत्व केंद्र","गुरुत्व केन्द्र"],
    ex:{ruler:["पैमान","पेंसिल"],seesaw:["सी-सॉ","सीसॉ","झूला"],truck:["ट्रक","पलट"],fosbury:["फ़ॉसबरी","फॉसबरी","ऊँची कूद"]},
    param:{m1:["द्रव्यमान"],x1:["स्थिति"]},
    cb:["द्रव्यमान केंद्र","द्रव्यमान केन्द्र","गुरुत्व केंद्र","गुरुत्व केन्द्र","फ़ॉसबरी","फॉसबरी"]},
  te:{law:["ద్రవ్యరాశి కేంద్ర","గురుత్వ కేంద్ర"],
    ex:{ruler:["స్కేలు","పెన్సిల్"],seesaw:["సీసా"],truck:["ట్రక్కు","బోల్తా"],fosbury:["ఫాస్బరీ","హై జంప్","ఎత్తు దూకు"]},
    param:{m1:["ద్రవ్యరాశి"],x1:["స్థానం"]},
    cb:["ద్రవ్యరాశి కేంద్ర","గురుత్వ కేంద్ర","ఫాస్బరీ"]},
  ta:{law:["நிறை மையம்","ஈர்ப்பு மையம்"],
    ex:{ruler:["அளவுகோல்","பென்சில்"],seesaw:["சீசா","ஏற்ற இறக்க"],truck:["லாரி","கவிழ"],fosbury:["ஃபாஸ்பரி","உயரம் தாண்டு"]},
    param:{m1:["நிறை"],x1:["நிலை"]},
    cb:["நிறை மைய","ஈர்ப்பு மைய","ஃபாஸ்பரி"]},
  kn:{law:["ರಾಶಿ ಕೇಂದ್ರ","ಗುರುತ್ವ ಕೇಂದ್ರ"],
    ex:{ruler:["ಅಳತೆಪಟ್ಟಿ","ಪೆನ್ಸಿಲ್"],seesaw:["ಸೀಸಾ"],truck:["ಲಾರಿ","ಉರುಳು"],fosbury:["ಫಾಸ್ಬರಿ","ಎತ್ತರ ಜಿಗಿತ"]},
    param:{m1:["ರಾಶಿ"],x1:["ಸ್ಥಾನ"]},
    cb:["ರಾಶಿ ಕೇಂದ್ರ","ಗುರುತ್ವ ಕೇಂದ್ರ","ಫಾಸ್ಬರಿ"]}
}
});
})(window.TB);
