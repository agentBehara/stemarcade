// Triangles: Angle Sum & Congruence — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='triangles', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const COL={A:'#ef5350',B:'#42a5f5',C:'#66bb6a'};
TB.topic({
id:ID, subj:'math', ord:45, short:"∠A + ∠B + ∠C = 180°",
hint:["angle"],
// "angles of a triangle", "third angle", congruent, isosceles, set square, truss …: this topic (not trig, polygons or similar triangles)
route:[{kw:'trw',s:8}],
formula:'∠A + ∠B + ∠C = 180°',
params:{ A:{l:'p.A',u:'°',min:5,max:170,step:1,kind:'angle'}, B:{l:'p.B',u:'°',min:5,max:170,step:1,kind:'angle'}, c:{l:'p.c',u:'m',min:0.05,max:30,step:0.01,kind:'length'} },
examples:[
  {id:'roof',set:{A:30,B:30,c:8}},
  {id:'bridge',set:{A:60,B:60,c:4}},
  {id:'sandwich',set:{A:45,B:45,c:0.17}},
  {id:'setsq',set:{A:30,B:90,c:0.2}},
  {id:'sticks',set:{A:50,B:60,c:7}},
  {id:'tent',set:{A:65,B:65,c:3}}
],
calc(p){ const A=p.A, B=clamp(p.B,5,175-A), C=180-A-B, sC=Math.sin(C*RAD), a=p.c*Math.sin(A*RAD)/sC, b=p.c*Math.sin(B*RAD)/sC, mx=Math.max(A,B,C);
  const ta=Math.abs(mx-90)<1e-6?'right':mx>90?'obtuse':'acute', ts=(A===B&&B===C)?'eq':(A===B||B===C||A===C)?'iso':'sca';
  return {A,B,C,a,b,e:A+B,adj:B!==p.B,ta,ts,h:b*Math.sin(A*RAD),med:Math.sqrt(Math.max(0,(2*a*a+2*b*b-p.c*p.c)/4))}; },
vals(p,r,ex){ const d=v=>fmt(v)+'°'; return [['∠A',d(r.A)],['∠B',d(r.B)],['∠C',d(r.C)],['∠A + ∠B + ∠C',d(r.A+r.B+r.C)],[tx('v.ext'),d(r.e)],[tx('v.ta'),tx('ty.'+r.ta)],[tx('v.ts'),tx('ty.'+r.ts)],[tx('v.c'),fmt(p.c)+' m']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], d=v=>fmt(v)+'°', S=(k,v)=>tx('sw.'+k,v), m=v=>v<1?S('mCm',{v:fmt(v),cm:fmt(v*100)}):fmt(v)+' m', ang=S('ang',{A:d(r.A),B:d(p.B)});
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('intro.'+ex.id,{c:m(p.c),ang})+' '+S('deg'));
  out.push(S('tear'));
  out.push((r.adj?S('adj',{B:d(r.B)})+' ':'')+S('Cis',{A:fmt(r.A),B:fmt(r.B),C:d(r.C)}));
  out.push(S('type',{ta:S('ta.'+(r.ta==='right'?'right':r.ta==='obtuse'?'obtuse':'acute')),ts:S('ts.'+(r.ts==='eq'?'eq':r.ts==='iso'?'iso':'sca'))}));
  if(ex.id==='sticks') out.push(S('sticks',{a:fmt(r.a),b:fmt(r.b),e:Math.abs(+fmt(r.a).replace(/,/g,'')+ +fmt(r.b).replace(/,/g,'')- +fmt(r.a+r.b).replace(/,/g,''))<1e-9?'=':'≈',s:fmt(r.a+r.b),c:fmt(p.c)}));
  else if(ex.id==='tent') out.push(S('tent',{h:fmt(r.h)}));
  else out.push(S('ext',{A:fmt(r.A),B:fmt(r.B),E:d(r.e)}));
  out.push(S(r.C<=10?'trySmall':'tryBig'));
  return out; },
talk(p,r,ex){ const o={A:fmt(r.A),B:fmt(r.B),C:fmt(r.C),e:fmt(r.e),c:fmt(p.c),ta:tx('ty.'+r.ta),ts:tx('ty.'+r.ts),asa:tx('r.asa'),sss:tx('r.sss')};
  Object.assign(o,{a:fmt(r.a),b:fmt(r.b),ab:fmt(r.a+r.b),h:fmt(r.h),m:fmt(r.med)});
  const t5=tx(r.ts==='eq'?'t5eq':r.ts==='iso'?'t5iso':'t5sca',o);
  if(ex.id==='sticks') return [tx(r.adj?'t1adj':'t1',o),tx('t2s',o),tx('t3s',o),tx('t4.sticks',o),t5];
  if(ex.id==='tent') return [tx(r.adj?'t1adj':'t1',o),tx('t2h',o),tx('t3h',o),tx('t4.tent',o),t5];
  return [tx(r.adj?'t1adj':'t1',o),tx('t2',o),tx('t3',o),tx('t4.'+ex.id,o),t5]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky);
  const fin=t>=999, ph=fin?1:(t%9)/9, k3=[0.25,0.38,0.51].map(s=>fin?1:clamp((ph-s)/0.13,0,1));
  const A=r.A*RAD, B=r.B*RAD, C=r.C*RAD, bb=r.b/p.c;   // unit triangle with base c = 1
  const U={A:[0,0],B:[1,0],C:[bb*Math.cos(A),-bb*Math.sin(A)]};
  const pts=[U.A,U.B,U.C]; let Cp=null;
  if(ex.id==='sandwich'){ Cp=[1-U.C[0],-U.C[1]]; pts.push(Cp); }
  if(ex.id==='roof') pts.push([0,Math.max(0.35,-U.C[1]*0.9)]);
  const xs=pts.map(q=>q[0]), ys=pts.map(q=>q[1]), s=Math.min(500/(Math.max(...xs)-Math.min(...xs)),260/(Math.max(...ys)-Math.min(...ys)||1)),
    ox=290-(Math.max(...xs)+Math.min(...xs))/2*s, oy=205-(Math.max(...ys)+Math.min(...ys))/2*s, P=q=>({x:ox+q[0]*s,y:oy+q[1]*s});
  const PA=P(U.A), PB=P(U.B), PC=P(U.C);
  c.save();
  const tri=(a,b,cc)=>{ c.beginPath(); c.moveTo(a.x,a.y); c.lineTo(b.x,b.y); c.lineTo(cc.x,cc.y); c.closePath(); };
  // context
  if(ex.id==='roof'){ const wb=P([0,Math.max(0.35,-U.C[1]*0.9)]).y, w0=PA.x+(PB.x-PA.x)*0.08, w1=PB.x-(PB.x-PA.x)*0.08;
    c.fillStyle='#ffe0b2'; c.fillRect(w0,PA.y,w1-w0,wb-PA.y); c.fillStyle='#8d6e63'; c.fillRect((w0+w1)/2-18,wb-Math.min(60,(wb-PA.y)*0.7),36,Math.min(60,(wb-PA.y)*0.7));
    tri(PA,PB,PC); c.fillStyle='#c0603a'; c.fill(); const M={x:(PA.x+PB.x)/2,y:PA.y}; c.strokeStyle='#5d4037'; c.lineWidth=3; c.beginPath(); c.moveTo(PC.x,PC.y); c.lineTo(M.x,M.y);
    c.moveTo(M.x,M.y); c.lineTo((PA.x+PC.x)/2,(PA.y+PC.y)/2); c.moveTo(M.x,M.y); c.lineTo((PB.x+PC.x)/2,(PB.y+PC.y)/2); c.stroke(); }
  else if(ex.id==='bridge'){ c.fillStyle='#29b6f6'; c.fillRect(0,PA.y+14,600,40); c.save(); c.beginPath(); c.rect(0,0,600,H); c.clip(); const dx=PB.x-PA.x;
    c.globalAlpha=0.35; c.strokeStyle=THEME.ink; c.lineWidth=3; for(let i=-3;i<=3;i++){ if(!i) continue; const sh={x:i*dx,y:0}; tri({x:PA.x+sh.x,y:PA.y},{x:PB.x+sh.x,y:PB.y},{x:PC.x+sh.x,y:PC.y}); c.stroke(); } c.restore();
    c.globalAlpha=0.5; c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(0,PC.y); c.lineTo(600,PC.y); c.stroke(); c.globalAlpha=1;
    c.fillStyle='#78909c'; c.fillRect(0,PA.y-2,600,10); }
  else if(ex.id==='sandwich'){ const Q=P(Cp); c.fillStyle='#c68642'; c.beginPath(); c.moveTo(PA.x,PA.y); c.lineTo(PC.x,PC.y); c.lineTo(PB.x,PB.y); c.lineTo(Q.x,Q.y); c.closePath(); c.fill();
    c.fillStyle='#fff3d6'; c.save(); c.beginPath(); c.moveTo(PA.x,PA.y); c.lineTo(PC.x,PC.y); c.lineTo(PB.x,PB.y); c.lineTo(Q.x,Q.y); c.closePath(); c.clip(); c.lineWidth=18; c.strokeStyle='#c68642'; c.stroke(); c.restore();
    c.globalAlpha=0.55; tri(PA,PB,Q); c.fillStyle='#fff3d6'; c.fill(); c.globalAlpha=1; c.strokeStyle='#7cb342'; c.lineWidth=5; c.setLineDash([10,8]); c.beginPath(); c.moveTo(PA.x,PA.y); c.lineTo(PB.x,PB.y); c.stroke(); c.setLineDash([]); }
  else if(ex.id==='sticks'){ [[PA,PB,'#e53935'],[PB,PC,'#1e88e5'],[PC,PA,'#43a047']].forEach(([u,v,col])=>{ c.strokeStyle=col; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(u.x,u.y); c.lineTo(v.x,v.y); c.stroke(); }); }
  else if(ex.id==='tent'){ tri(PA,PB,PC); c.fillStyle='rgba(255,138,101,0.55)'; c.fill(); const F={x:PA.x+(PC.x-PA.x)*0+((PC.x-PA.x)),y:PA.y}, M={x:(PA.x+PB.x)/2,y:PA.y}, kk=fin?1:clamp((ph-0.65)/0.2,0,1);
    c.strokeStyle='#6d4c41'; c.lineWidth=5; c.beginPath(); c.moveTo(PC.x,PC.y); c.lineTo(PC.x,PC.y+(PA.y-PC.y)*kk); c.stroke(); c.strokeStyle=THEME.good; c.lineWidth=2; c.strokeRect(PC.x,PA.y-12,12,12);
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.setLineDash([8,6]); c.beginPath(); c.moveTo(PC.x,PC.y); c.lineTo(PC.x+(M.x-PC.x)*kk,PC.y+(M.y-PC.y)*kk); c.stroke(); c.setLineDash([]);
    label(c,tx('c.alt',{h:fmt(r.h)}),PC.x-70,(PC.y+PA.y)/2,'#6d4c41',14); label(c,tx('c.med',{m:fmt(r.med)}),M.x+80,(PC.y+PA.y)/2+30,THEME.vel,14); }
  else { tri(PA,PB,PC); c.fillStyle='rgba(128,222,234,0.45)'; c.fill(); const G={x:(PA.x+PB.x+PC.x)/3,y:(PA.y+PB.y+PC.y)/3}, sh=q=>({x:G.x+(q.x-G.x)*0.42,y:G.y+(q.y-G.y)*0.42});
    tri(sh(PA),sh(PB),sh(PC)); c.fillStyle=THEME.sky; c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.stroke();
    c.beginPath(); const L=Math.hypot(PB.x-PA.x,PB.y-PA.y); for(let i=1;i*12<L-6;i++){ const x=PA.x+i*12; c.moveTo(x,PA.y); c.lineTo(x,PA.y-(i%5?6:12)); } c.strokeStyle=THEME.ink; c.stroke(); }
  // the triangle and its angles
  tri(PA,PB,PC); c.strokeStyle=THEME.ink; c.lineWidth=3; c.stroke();
  const rad=Math.max(16,Math.min(34,Math.hypot(PB.x-PA.x,PB.y-PA.y)*0.18));
  const W0={A:[PA,-A,0],B:[PB,Math.PI,Math.PI+B],C:[PC,B,Math.PI-A]};
  Object.entries(W0).forEach(([n,[V,a0,a1]])=>{ c.globalAlpha=0.5; c.fillStyle=COL[n]; c.beginPath(); c.moveTo(V.x,V.y); c.arc(V.x,V.y,rad,a0,a1); c.closePath(); c.fill(); c.globalAlpha=1;
    const m=(a0+a1)/2; label(c,n+' '+fmt(r[n])+'°',V.x+Math.cos(m)*(rad+30),V.y+Math.sin(m)*(rad+30),COL[n],15); });
  label(c,'c = '+fmt(p.c)+' m',(PA.x+PB.x)/2,PA.y+22,THEME.ink,14);
  // tear the corners off and line them up on a straight line: they fill 180°
  const Q={x:300,y:470}, Rw=54, slot={A:-Math.PI,C:-Math.PI+A,B:-Math.PI+A+C}, ord=['A','C','B'];
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(Q.x-110,Q.y); c.lineTo(Q.x+110,Q.y); c.stroke();
  ord.forEach((n,i)=>{ const k=k3[i]; if(k<=0) return; const [V,a0,a1]=W0[n], x=V.x+(Q.x-V.x)*k, y=V.y+(Q.y-V.y)*k, st=a0+(slot[n]-a0)*k, rr2=rad+(Rw-rad)*k;
    c.globalAlpha=0.85; c.fillStyle=COL[n]; c.beginPath(); c.moveTo(x,y); c.arc(x,y,rr2,st,st+(a1-a0)); c.closePath(); c.fill(); c.globalAlpha=1;
    if(k>=1){ const m=slot[n]+(a1-a0)/2; c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(n,Q.x+Math.cos(m)*(Rw+12),Q.y+Math.sin(m)*(Rw+12)); } });
  if(k3[2]>=1) label(c,`${fmt(r.A)}° + ${fmt(r.B)}° + ${fmt(r.C)}° = 180°`,Q.x,Q.y+40,THEME.gold,16);
  // a congruent copy (same A, B and c between them): ASA
  const cx0=650, cy0=230, cw=260, ch=140, s2=Math.min(cw/(Math.max(1,U.C[0])-Math.min(0,U.C[0])),ch/(-U.C[1]||1)), m2=q=>({x:cx0+cw/2-(q[0]-(Math.max(1,U.C[0])+Math.min(0,U.C[0]))/2)*s2,y:cy0+ch+q[1]*s2});
  const shift=fin?0:6*Math.sin(t*2.5);
  c.save(); c.translate(0,shift); tri(m2(U.A),m2(U.B),m2(U.C)); c.fillStyle='rgba(255,201,77,0.18)'; c.fill(); c.strokeStyle=THEME.gold; c.lineWidth=3; c.setLineDash([8,6]); c.stroke(); c.setLineDash([]); c.restore();
  label(c,'≅ '+tx('r.asa'),cx0+cw/2,cy0+ch+40,THEME.gold,17);
  if(ex.id==='sticks') readout(c,[tx('c.ineq'),`${fmt(r.a)} + ${fmt(r.b)} > ${fmt(p.c)}`,`${fmt(r.b)} + ${fmt(p.c)} > ${fmt(r.a)}`,`${fmt(p.c)} + ${fmt(r.a)} > ${fmt(r.b)}`],620,24); else
  readout(c,['∠A + ∠B + ∠C = 180°',`∠C = 180° − ${fmt(r.A)}° − ${fmt(r.B)}° = ${fmt(r.C)}°`,tx('c.ext',{e:fmt(r.e)}),tx('ty.'+r.ta)+' · '+tx('ty.'+r.ts)],620,24);
  if(r.adj) label(c,tx('c.adj',{B:fmt(r.B)}),290,40,THEME.force,15);
  c.restore();
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{A:fmt(r.A),B:fmt(r.B)}),steps:[`∠C = 180° − ${fmt(r.A)}° − ${fmt(r.B)}° = ${fmt(r.C)}°`,tx('s1b',{A:fmt(r.A),B:fmt(r.B),e:fmt(r.e)})],ans:tx('a1',{C:fmt(r.C),e:fmt(r.e)})};
  const ap=pick([20,30,40,50,70,80,100,110,120]), ba=(180-ap)/2;
  const q2={q:tx('q2',{a:ap}),steps:[tx('s2a'),`2x + ${ap}° = 180° → x = ${ba}°`],ans:tx('a2',{x:ba})};
  const Rt=pick([[1,2,3],[2,3,4],[1,1,2],[3,4,5],[2,3,5],[4,5,6],[1,4,7]]), sm=Rt[0]+Rt[1]+Rt[2], u=180/sm;
  const q3={q:tx('q3',{r:Rt.join(' : ')}),steps:[`${Rt[0]}x + ${Rt[1]}x + ${Rt[2]}x = 180°`,`${sm}x = 180° → x = ${u}°`],ans:Rt.map(v=>v*u+'°').join(', ')};
  const rule=pick(['sss','sas','asa','rhs']), x=rint(4,9), y=rint(5,12), z=rule==='rhs'?x+rint(2,6):rint(Math.abs(x-y)+1,x+y-1), g=rint(35,75,5), h=rint(40,80,5);
  const q4={q:tx('q4.'+rule,{x,y,z,g,h})+' '+tx('q4'),steps:[tx('s4.'+rule),tx('s4b',{r:tx('r.'+rule)})],ans:tx('a4',{r:tx('r.'+rule)})};
  const T5=pick([[3,4,8],[4,5,6],[2,3,5],[5,6,10],[6,7,12],[3,8,9],[4,4,9],[5,5,8],[7,9,15]]), ok5=T5[0]+T5[1]>T5[2];
  const q5={q:tx('q5',{x:T5[0],y:T5[1],z:T5[2]}),steps:[tx('s5a'),`${T5[0]} + ${T5[1]} = ${T5[0]+T5[1]} ${ok5?'>':'≤'} ${T5[2]}`],ans:tx(ok5?'a5y':'a5n')};
  const S6=pick([[30,10,6,2],[30,10,5,1],[30,10,4,0],[30,10,12,1],[30,8,5,2],[30,8,3,0]]), n6=S6[3];
  const q6={q:tx('q6',{A:S6[0],b:S6[1],a:S6[2]}),steps:[tx('s6a',{b:S6[1],h:fmt(S6[1]/2)}),tx(n6===2?'s6two':n6===1?'s6one':'s6none',{a:S6[2],b:S6[1],h:fmt(S6[1]/2)})],ans:tx('a6',{n:n6})};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const raw=x.raw, K=x.KW;
  nums.forEach(n=>{ if(!n.kind&&/^\s*cm\b/i.test(raw.slice(n.at+String(n.v).length))){ n.kind='length'; n.f=0.01; n.cm=true; } });
  const rt=raw.match(/(\d+)\s*:\s*(\d+)\s*:\s*(\d+)/);
  if(rt){ const a=+rt[1], b=+rt[2], d=+rt[3], sm=a+b+d; nums.forEach(n=>{ if(n.at>=rt.index&&n.at<rt.index+rt[0].length) n.kind='used'; });
    if(sm>0){ setP('A',180*a/sm,'∠A = '+fmt(180*a/sm)+'°'); setP('B',180*b/sm,'∠B = '+fmt(180*b/sm)+'°'); } }
  else { const an=x.byKind('angle'); if(an[0]) setP('A',an[0].v); if(an[1]) setP('B',an[1].v); an.forEach(n=>n.kind='used');
    if(!an.length&&x.has(q,K.equi)){ setP('A',60); setP('B',60); } }
  const ln=nums.filter(n=>n.kind==='length'); if(ln[0]){ setP('c',ln[0].v*ln[0].f); ln[0].kind='used'; } },
tests:[
  ["en","roof truss with base angles 30° and 30°, span 8 m","roof",{"A":30,"B":30,"c":8}],
  ["en","bridge truss made of equilateral triangles: angles 60° and 60°, side 4 m","bridge",{"A":60,"B":60,"c":4}],
  ["en","sandwich cut corner to corner: angles 45° and 45°, cut 17 cm","sandwich",{"A":45,"B":45,"c":0.17}],
  ["en","set square with angles 30° and 90°: find the third angle","setsq",{"A":30,"B":90}],
  ["en","the three angles of a triangle are in the ratio 2:3:4","setsq",{"A":40,"B":60}],
  ["es","cercha de tejado con ángulos de 30° y 30°","roof",{"A":30,"B":30}],
  ["es","escuadra con ángulos de 30° y 90°: halla el tercer ángulo","setsq",{"A":30,"B":90}],
  ["hi","पुल में समबाहु त्रिभुज, कोण 60° और 60°","bridge",{"A":60,"B":60}],
  ["hi","छत का त्रिभुजाकार ढाँचा: कोण 30° और 30°, चौड़ाई 8 मीटर","roof",{"A":30,"B":30,"c":8}],
  ["te","సెట్ స్క్వేర్ కోణాలు 30°, 90°: మూడవ కోణం","setsq",{"A":30,"B":90}],
  ["ta","சாண்ட்விச்சை மூலைவிட்டமாக வெட்டிய இரு முக்கோணங்கள்: கோணங்கள் 45°, 45°","sandwich",{"A":45,"B":45}],
  ["kn","ಛಾವಣಿಯ ತ್ರಿಭುಜಾಕಾರದ ಚೌಕಟ್ಟು: ಕೋನಗಳು 30° ಮತ್ತು 30°, ಅಗಲ 8 ಮೀಟರ್","roof",{"A":30,"B":30,"c":8}],
  ["en", "three sticks: can it close? triangle inequality with angles 50° and 60° on a 7 m side", "sticks", {"A": 50, "B": 60}],
  ["en", "a tent: altitude and median of a triangle with base angles 65° and 65°", "tent", {"A": 65, "B": 65}],
  ["es", "tres palitos: desigualdad triangular con ángulos de 50° y 60°", "sticks", {"A": 50, "B": 60}],
  ["es", "tienda de campaña: altura y mediana con ángulos de 65° y 65°", "tent", {"A": 65, "B": 65}],
  ["hi", "तीन डंडियाँ: त्रिभुज असमिका, कोण 50° और 60°", "sticks", {"A": 50, "B": 60}],
  ["hi", "तंबू: शीर्षलंब और माध्यिका, कोण 65° और 65°", "tent", {"A": 65, "B": 65}],
  ["te", "మూడు పుల్లలు: త్రిభుజ అసమానత, కోణాలు 50° మరియు 60°", "sticks", {"A": 50, "B": 60}],
  ["te", "గుడారం: ఉన్నతి, మధ్యగత రేఖ, కోణాలు 65° మరియు 65°", "tent", {"A": 65, "B": 65}],
  ["ta", "மூன்று குச்சிகள்: முக்கோணச் சமனின்மை, கோணங்கள் 50° மற்றும் 60°", "sticks", {"A": 50, "B": 60}],
  ["ta", "கூடாரம்: குத்துயரம், நடுக்கோடு, கோணங்கள் 65° மற்றும் 65°", "tent", {"A": 65, "B": 65}],
  ["kn", "ಮೂರು ಕಡ್ಡಿಗಳು: ತ್ರಿಭುಜ ಅಸಮತೆ, ಕೋನಗಳು 50° ಮತ್ತು 60°", "sticks", {"A": 50, "B": 60}],
  ["kn", "ಡೇರೆ: ಎತ್ತರ ರೇಖೆ ಮತ್ತು ಮಧ್ಯರೇಖೆ, ಕೋನಗಳು 65° ಮತ್ತು 65°", "tent", {"A": 65, "B": 65}]
],
i18n:{
 en:{
   "sw.mCm":"{v} m ({cm} cm)","sw.ang":"angles of {A} at red corner A and {B} at blue corner B","sw.deg":"(° means degrees.)","sw.intro.roof":"A roof frame (truss) is a triangle of beams. The bottom beam is {c} long, with {ang}.","sw.intro.bridge":"A bridge side is built from triangles of steel. One triangle has a {c} bottom bar, with {ang}.","sw.intro.sandwich":"A square sandwich cut corner to corner gives two triangles. One has a {c} edge, with {ang}.","sw.intro.setsq":"A set square is a triangle-shaped ruler for drawing. Its edge is {c}, with {ang}.","sw.intro.sticks":"Three sticks are laid out as a triangle. One is {c} long, with {ang}.","sw.intro.tent":"From the front, a tent is a triangle. Its floor is {c} wide, with {ang}.","sw.tear":"Tear the three corners off any triangle and put them side by side: they always make a straight line, <b>180°</b>.","sw.adj":"But A and B must leave room for a third corner, so the board uses {B} for B.","sw.Cis":"Green corner C = 180 − {A} − {B} = <b>{C}</b>.","sw.type":"It has {ta}, and {ts}.","sw.ta.right":"one <b>right angle</b> (90°)","sw.ta.obtuse":"one <b>wide angle</b> (over 90°)","sw.ta.acute":"all angles <b>under 90°</b>","sw.ts.eq":"all three sides equal (equilateral)","sw.ts.iso":"two equal angles, so two equal sides (isosceles)","sw.ts.sca":"all sides different (scalene)","sw.sticks":"The other sticks are {a} m and {b} m. Any two sides must add to more than the third: {a} + {b} {e} {s}, more than {c}, so the ends <b>meet</b>.","sw.tent":"The tent pole goes straight up from the floor to the top (the <b>height</b>): about {h} m.","sw.ext":"The outside angle at C (made by stretching a side past C) is {A} + {B} = <b>{E}</b>: the two far corners added.","sw.trySmall":"Try it: make angle A smaller and watch the green angle C grow, so the total stays 180°.","sw.tryBig":"Try it: make angle A bigger and watch the green angle C shrink, so the total stays 180°.",
  "name":"Triangles: Angle Sum & Congruence",
  "fsub":"the exterior angle at C = ∠A + ∠B; two triangles with the same two angles and the side between them are congruent (ASA)",
  "idea":"Tear the three corners off any triangle and put them side by side: they always make a straight line, 180°.",
  "p.A":"angle A","p.B":"angle B","p.c":"side c (between A and B)",
  "ex.roof":"🏠 Roof truss","ex.bridge":"🌉 Bridge triangles","ex.sandwich":"🥪 Sandwich cut in half","ex.setsq":"📐 Set square",
  "v.ext":"exterior angle at C","v.ta":"type by angles","v.ts":"type by sides","v.c":"side c",
  "ty.acute":"acute-angled","ty.right":"right-angled","ty.obtuse":"obtuse-angled","ty.eq":"equilateral","ty.iso":"isosceles","ty.sca":"scalene",
  "r.sss":"SSS","r.sas":"SAS","r.asa":"ASA","r.rhs":"RHS",
  "t1":"∠A + ∠B + ∠C = 180°, so ∠C = 180° − {A}° − {B}° = {C}°.",
  "t1adj":"∠A and ∠B must leave room for ∠C, so the board uses ∠B = {B}°. Then ∠C = 180° − {A}° − {B}° = {C}°.",
  "t2":"The three torn-off corners fit together on a straight line. The exterior angle at C is {e}°, the same as ∠A + ∠B.",
  "t3":"This triangle is {ta} and {ts}. Ask: can a triangle have two right angles? Why not?",
  "t4.roof":"Real life: a triangle cannot change shape unless a side changes length, so roofs use triangles. Every truss cut with {A}°, {B}° and {c} m between them is congruent ({asa}).",
  "t4.bridge":"Real life: a bridge truss repeats congruent triangles, each with angles {A}°, {B}° and {C}°, so the load is shared evenly.",
  "t4.sandwich":"The cut makes two congruent halves: the same three sides ({sss}). Each half has angles {A}°, {B}° and {C}°.",
  "t4.setsq":"Real life: set squares come as 45°-45°-90° and 30°-60°-90°. This one has {A}°, {B}° and {C}°.",
  "q1":"On the board: ∠A = {A}° and ∠B = {B}°. Find ∠C and the exterior angle at C.",
  "s1b":"Exterior angle at C = ∠A + ∠B = {A}° + {B}° = {e}°","a1":"∠C = {C}°; exterior angle = {e}°",
  "q2":"An isosceles triangle has a top angle of {a}°. Find each of the two equal base angles.","s2a":"The two base angles are equal: call each x.","a2":"each base angle = {x}°",
  "q3":"The angles of a triangle are in the ratio {r}. Find the three angles.",
  "q4.sss":"Two triangles have AB = PQ = {x} cm, BC = QR = {y} cm and CA = RP = {z} cm.",
  "q4.sas":"Two triangles have AB = PQ = {x} cm, ∠B = ∠Q = {g}° and BC = QR = {y} cm.",
  "q4.asa":"Two triangles have ∠A = ∠P = {g}°, AB = PQ = {x} cm and ∠B = ∠Q = {h}°.",
  "q4.rhs":"Two right-angled triangles have ∠C = ∠R = 90°, hypotenuse AB = PQ = {z} cm and BC = QR = {x} cm.",
  "q4":"Are they congruent? By which rule?",
  "s4.sss":"All three pairs of sides are equal.","s4.sas":"Two pairs of sides are equal, and so is the angle between them.","s4.asa":"Two pairs of angles are equal, and so is the side between them.","s4.rhs":"Both have a right angle, equal hypotenuses and one more equal side.",
  "s4b":"Rule: {r}","a4":"Yes, congruent by {r}",
  "c.ext":"exterior angle at C = ∠A + ∠B = {e}°","c.adj":"∠B reduced to {B}°",
  "ex.sticks":"🥢 Three sticks: can they close?",
  "ex.tent":"⛺ Tent (altitude and median)",
  "t2s":"Triangle inequality: any two sides add to more than the third. Here {a} + {b} = {ab} m is more than {c} m, so the sticks close.",
  "t3s":"Ask: sticks of 3, 4 and 8 cm: can they make a triangle? (No: 3 + 4 < 8, the ends cannot meet.) Given three sides there is one triangle, or none.",
  "t4.sticks":"Two sides and an angle that is not between them (SSA) do not always fix a triangle: the third side can swing to two places.",
  "t2h":"The tent pole is the altitude: it meets the base at 90° and is {h} m tall. The median goes from the top to the middle of the base: {m} m.",
  "t3h":"Ask: in which triangle are the altitude and the median from the top the same line? (Isosceles, with the top between the equal sides.)",
  "t4.tent":"Every triangle has three altitudes and three medians; the medians meet at the centroid, the balance point.",
  "t5eq":"Equilateral: all three sides equal, so every angle is 60°.",
  "t5iso":"Isosceles: the angles opposite the equal sides are equal, and the converse is true too: if two angles are equal, the sides opposite them are equal.",
  "t5sca":"Scalene: all sides differ, so all angles differ; the biggest angle faces the longest side.",
  "c.alt":"altitude {h} m",
  "c.med":"median {m} m",
  "c.ineq":"each pair of sides > the third",
  "q5":"Can sticks of {x} cm, {y} cm and {z} cm make a triangle?",
  "s5a":"add the two shorter sides and compare with the longest",
  "a5y":"yes, a triangle can be made",
  "a5n":"no: the two shorter sticks are too short",
  "q6":"In triangle ABC, ∠A = {A}°, AC = {b} cm and BC = {a} cm (SSA). How many different triangles fit?",
  "s6a":"the shortest distance from C to the other arm is {b} × sin 30° = {h} cm",
  "s6two":"{h} < {a} < {b}: the side BC can swing to two places",
  "s6one":"BC meets the other arm at only one point",
  "s6none":"{a} < {h}: BC is too short to reach the arm",
  "a6":"{n} triangle(s)"
 },
 es:{
   "sw.mCm":"{v} m ({cm} cm)","sw.ang":"ángulos de {A} en la esquina roja A y {B} en la esquina azul B","sw.deg":"(° significa grados.)","sw.intro.roof":"La armadura de un tejado (cercha) es un triángulo de vigas. La viga de abajo mide {c}, con {ang}.","sw.intro.bridge":"Un lado de un puente está hecho de triángulos de acero. Un triángulo tiene una barra inferior de {c}, con {ang}.","sw.intro.sandwich":"Un sándwich cuadrado cortado de esquina a esquina da dos triángulos. Uno tiene un borde de {c}, con {ang}.","sw.intro.setsq":"Una escuadra es una regla con forma de triángulo para dibujar. Su borde mide {c}, con {ang}.","sw.intro.sticks":"Tres palitos forman un triángulo. Uno mide {c}, con {ang}.","sw.intro.tent":"Vista de frente, una tienda de campaña es un triángulo. Su suelo mide {c} de ancho, con {ang}.","sw.tear":"Arranca las tres esquinas de cualquier triángulo y ponlas una junto a otra: siempre forman una línea recta, <b>180°</b>.","sw.adj":"Pero A y B deben dejar sitio para una tercera esquina, así que la pizarra usa {B} para B.","sw.Cis":"Esquina verde C = 180 − {A} − {B} = <b>{C}</b>.","sw.type":"Tiene {ta}, y {ts}.","sw.ta.right":"un <b>ángulo recto</b> (90°)","sw.ta.obtuse":"un <b>ángulo abierto</b> (más de 90°)","sw.ta.acute":"todos los ángulos <b>menores de 90°</b>","sw.ts.eq":"los tres lados iguales (equilátero)","sw.ts.iso":"dos ángulos iguales, así que dos lados iguales (isósceles)","sw.ts.sca":"todos los lados distintos (escaleno)","sw.sticks":"Los otros palitos miden {a} m y {b} m. Dos lados cualesquiera deben sumar más que el tercero: {a} + {b} {e} {s}, más que {c}, así que los extremos <b>se juntan</b>.","sw.tent":"El palo de la tienda sube recto desde el suelo hasta la punta (la <b>altura</b>): unos {h} m.","sw.ext":"El ángulo exterior en C (formado al alargar un lado más allá de C) es {A} + {B} = <b>{E}</b>: la suma de las dos esquinas lejanas.","sw.trySmall":"Pruébalo: haz más pequeño el ángulo A y mira cómo crece el ángulo verde C, para que el total siga siendo 180°.","sw.tryBig":"Pruébalo: haz más grande el ángulo A y mira cómo se achica el ángulo verde C, para que el total siga siendo 180°.",
  "name":"Triángulos: suma de ángulos y congruencia",
  "fsub":"el ángulo exterior en C = ∠A + ∠B; dos triángulos con dos ángulos iguales y el lado entre ellos igual son congruentes (ALA)",
  "idea":"Arranca las tres esquinas de cualquier triángulo y ponlas juntas: siempre forman una línea recta, 180°.",
  "p.A":"ángulo A","p.B":"ángulo B","p.c":"lado c (entre A y B)",
  "ex.roof":"🏠 Cercha de tejado","ex.bridge":"🌉 Triángulos de un puente","ex.sandwich":"🥪 Sándwich cortado por la mitad","ex.setsq":"📐 Escuadra",
  "v.ext":"ángulo exterior en C","v.ta":"tipo según ángulos","v.ts":"tipo según lados","v.c":"lado c",
  "ty.acute":"acutángulo","ty.right":"rectángulo","ty.obtuse":"obtusángulo","ty.eq":"equilátero","ty.iso":"isósceles","ty.sca":"escaleno",
  "r.sss":"LLL","r.sas":"LAL","r.asa":"ALA","r.rhs":"hipotenusa-cateto",
  "t1":"∠A + ∠B + ∠C = 180°, así que ∠C = 180° − {A}° − {B}° = {C}°.",
  "t1adj":"∠A y ∠B deben dejar sitio a ∠C, así que la pizarra usa ∠B = {B}°. Entonces ∠C = 180° − {A}° − {B}° = {C}°.",
  "t2":"Las tres esquinas arrancadas encajan en una línea recta. El ángulo exterior en C mide {e}°, igual que ∠A + ∠B.",
  "t3":"Este triángulo es {ta} y {ts}. Pregunta: ¿puede un triángulo tener dos ángulos rectos? ¿Por qué no?",
  "t4.roof":"En la vida real: un triángulo no cambia de forma si no cambia la longitud de un lado, por eso los tejados usan triángulos. Toda cercha con {A}°, {B}° y {c} m entre ellos es congruente ({asa}).",
  "t4.bridge":"En la vida real: la estructura de un puente repite triángulos congruentes, cada uno con ángulos de {A}°, {B}° y {C}°, y así reparte la carga.",
  "t4.sandwich":"El corte da dos mitades congruentes: los mismos tres lados ({sss}). Cada mitad tiene ángulos de {A}°, {B}° y {C}°.",
  "t4.setsq":"En la vida real: las escuadras vienen de 45°-45°-90° y de 30°-60°-90°. Esta tiene {A}°, {B}° y {C}°.",
  "q1":"En la pizarra: ∠A = {A}° y ∠B = {B}°. Halla ∠C y el ángulo exterior en C.",
  "s1b":"Ángulo exterior en C = ∠A + ∠B = {A}° + {B}° = {e}°","a1":"∠C = {C}°; ángulo exterior = {e}°",
  "q2":"Un triángulo isósceles tiene un ángulo superior de {a}°. Halla cada uno de los dos ángulos iguales de la base.","s2a":"Los dos ángulos de la base son iguales: llama x a cada uno.","a2":"cada ángulo de la base = {x}°",
  "q3":"Los ángulos de un triángulo están en la razón {r}. Halla los tres ángulos.",
  "q4.sss":"Dos triángulos tienen AB = PQ = {x} cm, BC = QR = {y} cm y CA = RP = {z} cm.",
  "q4.sas":"Dos triángulos tienen AB = PQ = {x} cm, ∠B = ∠Q = {g}° y BC = QR = {y} cm.",
  "q4.asa":"Dos triángulos tienen ∠A = ∠P = {g}°, AB = PQ = {x} cm y ∠B = ∠Q = {h}°.",
  "q4.rhs":"Dos triángulos rectángulos tienen ∠C = ∠R = 90°, hipotenusa AB = PQ = {z} cm y BC = QR = {x} cm.",
  "q4":"¿Son congruentes? ¿Por qué criterio?",
  "s4.sss":"Los tres pares de lados son iguales.","s4.sas":"Dos pares de lados son iguales, y también el ángulo entre ellos.","s4.asa":"Dos pares de ángulos son iguales, y también el lado entre ellos.","s4.rhs":"Los dos tienen un ángulo recto, la misma hipotenusa y otro lado igual.",
  "s4b":"Criterio: {r}","a4":"Sí, congruentes por {r}",
  "c.ext":"ángulo exterior en C = ∠A + ∠B = {e}°","c.adj":"∠B reducido a {B}°",
  "ex.sticks":"🥢 Tres palitos: ¿cierran?",
  "ex.tent":"⛺ Tienda de campaña (altura y mediana)",
  "t2s":"Desigualdad triangular: dos lados cualesquiera suman más que el tercero. Aquí {a} + {b} = {ab} m es más que {c} m, así que los palitos cierran.",
  "t3s":"Pregunta: palitos de 3, 4 y 8 cm, ¿forman un triángulo? (No: 3 + 4 < 8, los extremos no se juntan.) Con tres lados hay un triángulo o ninguno.",
  "t4.sticks":"Dos lados y un ángulo que no está entre ellos (LLA) no siempre fijan un triángulo: el tercer lado puede caer en dos sitios.",
  "t2h":"El mástil de la tienda es la altura: corta la base a 90° y mide {h} m. La mediana va de la punta al punto medio de la base: {m} m.",
  "t3h":"Pregunta: ¿en qué triángulo la altura y la mediana desde la punta son la misma recta? (En el isósceles, con la punta entre los lados iguales.)",
  "t4.tent":"Todo triángulo tiene tres alturas y tres medianas; las medianas se cortan en el baricentro, el punto de equilibrio.",
  "t5eq":"Equilátero: los tres lados iguales, así que cada ángulo mide 60°.",
  "t5iso":"Isósceles: los ángulos opuestos a los lados iguales son iguales, y el recíproco también: si dos ángulos son iguales, los lados opuestos lo son.",
  "t5sca":"Escaleno: todos los lados distintos, así que todos los ángulos distintos; el mayor ángulo está frente al lado mayor.",
  "c.alt":"altura {h} m",
  "c.med":"mediana {m} m",
  "c.ineq":"cada par de lados > el tercero",
  "q5":"¿Pueden palitos de {x} cm, {y} cm y {z} cm formar un triángulo?",
  "s5a":"suma los dos lados menores y compara con el mayor",
  "a5y":"sí, se puede formar un triángulo",
  "a5n":"no: los dos palitos menores son demasiado cortos",
  "q6":"En el triángulo ABC, ∠A = {A}°, AC = {b} cm y BC = {a} cm (LLA). ¿Cuántos triángulos distintos caben?",
  "s6a":"la distancia más corta de C al otro lado es {b} × sen 30° = {h} cm",
  "s6two":"{h} < {a} < {b}: el lado BC puede caer en dos sitios",
  "s6one":"BC toca el otro lado en un solo punto",
  "s6none":"{a} < {h}: BC es demasiado corto para llegar",
  "a6":"{n} triángulo(s)"
 },
 hi:{
   "sw.mCm":"{v} m ({cm} cm)","sw.ang":"लाल कोने A पर {A} और नीले कोने B पर {B} के कोण","sw.deg":"(° का मतलब है डिग्री।)","sw.intro.roof":"छत का ढाँचा कड़ियों से बना एक त्रिभुज है। नीचे की कड़ी {c} लंबी है, और इसमें {ang} हैं।","sw.intro.bridge":"पुल का एक किनारा स्टील के त्रिभुजों से बना है। एक त्रिभुज की नीचे की छड़ {c} है, और इसमें {ang} हैं।","sw.intro.sandwich":"वर्गाकार सैंडविच को कोने से कोने तक काटने पर दो त्रिभुज बनते हैं। एक का किनारा {c} है, और इसमें {ang} हैं।","sw.intro.setsq":"सेट स्क्वायर चित्र बनाने के लिए त्रिभुज के आकार का पैमाना है। इसका किनारा {c} है, और इसमें {ang} हैं।","sw.intro.sticks":"तीन डंडियाँ त्रिभुज की तरह रखी हैं। एक {c} लंबी है, और इसमें {ang} हैं।","sw.intro.tent":"सामने से देखने पर तंबू एक त्रिभुज है। इसका फ़र्श {c} चौड़ा है, और इसमें {ang} हैं।","sw.tear":"किसी भी त्रिभुज के तीनों कोने फाड़कर पास-पास रखिए: वे हमेशा एक सीधी रेखा बनाते हैं, <b>180°</b>।","sw.adj":"पर A और B को तीसरे कोने के लिए जगह छोड़नी होगी, इसलिए बोर्ड B के लिए {B} लेता है।","sw.Cis":"हरा कोना C = 180 − {A} − {B} = <b>{C}</b>।","sw.type":"कोणों में: {ta}; भुजाओं में: {ts}।","sw.ta.right":"एक <b>समकोण</b> (90°)","sw.ta.obtuse":"एक <b>चौड़ा कोण</b> (90° से अधिक)","sw.ta.acute":"सभी कोण <b>90° से कम</b>","sw.ts.eq":"तीनों भुजाएँ बराबर (समबाहु)","sw.ts.iso":"दो कोण बराबर, इसलिए दो भुजाएँ बराबर (समद्विबाहु)","sw.ts.sca":"सभी भुजाएँ अलग (विषमबाहु)","sw.sticks":"बाकी डंडियाँ {a} m और {b} m की हैं। कोई भी दो भुजाएँ मिलकर तीसरी से बड़ी होनी चाहिए: {a} + {b} {e} {s}, जो {c} से अधिक है, इसलिए सिरे <b>मिल जाते हैं</b>।","sw.tent":"तंबू का खंभा फ़र्श से सीधा ऊपर चोटी तक जाता है (<b>ऊँचाई</b>): लगभग {h} m।","sw.ext":"C पर बाहरी कोण (एक भुजा को C के आगे बढ़ाने से बना) {A} + {B} = <b>{E}</b> है: दोनों दूर वाले कोनों का योग।","sw.trySmall":"करके देखिए: कोण A छोटा कीजिए और हरे कोण C को बढ़ते देखिए, ताकि कुल 180° ही रहे।","sw.tryBig":"करके देखिए: कोण A बड़ा कीजिए और हरे कोण C को घटते देखिए, ताकि कुल 180° ही रहे।",
  "name":"त्रिभुज: कोणों का योग और सर्वांगसमता",
  "fsub":"C पर बहिष्कोण = ∠A + ∠B; जिन दो त्रिभुजों के दो कोण और उनके बीच की भुजा बराबर हों, वे सर्वांगसम होते हैं (को-भु-को)",
  "idea":"किसी भी त्रिभुज के तीनों कोने काटकर पास-पास रखिए: वे हमेशा एक सरल रेखा, 180°, बनाते हैं।",
  "p.A":"कोण A","p.B":"कोण B","p.c":"भुजा c (A और B के बीच)",
  "ex.roof":"🏠 छत का ढाँचा","ex.bridge":"🌉 पुल के त्रिभुज","ex.sandwich":"🥪 आधा कटा सैंडविच","ex.setsq":"📐 सेट स्क्वायर",
  "v.ext":"C पर बहिष्कोण","v.ta":"कोणों के अनुसार प्रकार","v.ts":"भुजाओं के अनुसार प्रकार","v.c":"भुजा c",
  "ty.acute":"न्यूनकोण","ty.right":"समकोण","ty.obtuse":"अधिककोण","ty.eq":"समबाहु","ty.iso":"समद्विबाहु","ty.sca":"विषमबाहु",
  "r.sss":"भु-भु-भु","r.sas":"भु-को-भु","r.asa":"को-भु-को","r.rhs":"स-क-भु",
  "t1":"∠A + ∠B + ∠C = 180°, इसलिए ∠C = 180° − {A}° − {B}° = {C}°।",
  "t1adj":"∠A और ∠B को ∠C के लिए जगह छोड़नी होगी, इसलिए बोर्ड ∠B = {B}° लेता है। तब ∠C = 180° − {A}° − {B}° = {C}°।",
  "t2":"काटे गए तीनों कोने एक सरल रेखा पर ठीक बैठते हैं। C पर बहिष्कोण {e}° है, जो ∠A + ∠B के बराबर है।",
  "t3":"यह त्रिभुज {ta} और {ts} है। पूछिए: क्या किसी त्रिभुज में दो समकोण हो सकते हैं? क्यों नहीं?",
  "t4.roof":"वास्तविक जीवन: भुजा की लंबाई बदले बिना त्रिभुज का आकार नहीं बदलता, इसलिए छतों में त्रिभुज लगते हैं। {A}°, {B}° और उनके बीच {c} m वाला हर ढाँचा सर्वांगसम है ({asa})।",
  "t4.bridge":"वास्तविक जीवन: पुल का ढाँचा सर्वांगसम त्रिभुज दोहराता है, हर एक के कोण {A}°, {B}° और {C}°, जिससे भार बराबर बँटता है।",
  "t4.sandwich":"काटने से दो सर्वांगसम आधे बनते हैं: तीनों भुजाएँ बराबर ({sss})। हर आधे के कोण {A}°, {B}° और {C}° हैं।",
  "t4.setsq":"वास्तविक जीवन: सेट स्क्वायर 45°-45°-90° और 30°-60°-90° के होते हैं। इसके कोण {A}°, {B}° और {C}° हैं।",
  "q1":"बोर्ड पर: ∠A = {A}° और ∠B = {B}°। ∠C और C पर बहिष्कोण ज्ञात कीजिए।",
  "s1b":"C पर बहिष्कोण = ∠A + ∠B = {A}° + {B}° = {e}°","a1":"∠C = {C}°; बहिष्कोण = {e}°",
  "q2":"एक समद्विबाहु त्रिभुज का शीर्ष कोण {a}° है। आधार के दोनों बराबर कोण ज्ञात कीजिए।","s2a":"आधार के दोनों कोण बराबर हैं: हर एक को x मानिए।","a2":"हर आधार कोण = {x}°",
  "q3":"एक त्रिभुज के कोण {r} के अनुपात में हैं। तीनों कोण ज्ञात कीजिए।",
  "q4.sss":"दो त्रिभुजों में AB = PQ = {x} cm, BC = QR = {y} cm और CA = RP = {z} cm है।",
  "q4.sas":"दो त्रिभुजों में AB = PQ = {x} cm, ∠B = ∠Q = {g}° और BC = QR = {y} cm है।",
  "q4.asa":"दो त्रिभुजों में ∠A = ∠P = {g}°, AB = PQ = {x} cm और ∠B = ∠Q = {h}° है।",
  "q4.rhs":"दो समकोण त्रिभुजों में ∠C = ∠R = 90°, कर्ण AB = PQ = {z} cm और BC = QR = {x} cm है।",
  "q4":"क्या वे सर्वांगसम हैं? किस नियम से?",
  "s4.sss":"भुजाओं के तीनों जोड़े बराबर हैं।","s4.sas":"भुजाओं के दो जोड़े बराबर हैं और उनके बीच का कोण भी।","s4.asa":"कोणों के दो जोड़े बराबर हैं और उनके बीच की भुजा भी।","s4.rhs":"दोनों में समकोण है, कर्ण बराबर हैं और एक और भुजा बराबर है।",
  "s4b":"नियम: {r}","a4":"हाँ, {r} से सर्वांगसम",
  "c.ext":"C पर बहिष्कोण = ∠A + ∠B = {e}°","c.adj":"∠B को {B}° किया गया",
  "ex.sticks":"🥢 तीन डंडियाँ: क्या त्रिभुज बनेगा?",
  "ex.tent":"⛺ तंबू (शीर्षलंब और माध्यिका)",
  "t2s":"त्रिभुज असमिका: किन्हीं दो भुजाओं का योग तीसरी से अधिक होता है। यहाँ {a} + {b} = {ab} m, {c} m से अधिक है, इसलिए डंडियाँ जुड़ जाती हैं।",
  "t3s":"पूछिए: 3, 4 और 8 cm की डंडियों से त्रिभुज बनेगा? (नहीं: 3 + 4 < 8, सिरे नहीं मिलते।) तीन भुजाओं से एक त्रिभुज बनता है या कोई नहीं।",
  "t4.sticks":"दो भुजाएँ और ऐसा कोण जो उनके बीच न हो (भुभुको) हमेशा त्रिभुज तय नहीं करते: तीसरी भुजा दो जगह घूम सकती है।",
  "t2h":"तंबू का खंभा शीर्षलंब है: यह आधार से 90° पर मिलता है और {h} m ऊँचा है। माध्यिका शिखर से आधार के मध्य बिंदु तक जाती है: {m} m।",
  "t3h":"पूछिए: किस त्रिभुज में शिखर से शीर्षलंब और माध्यिका एक ही रेखा होती है? (समद्विबाहु में, जब शिखर बराबर भुजाओं के बीच हो।)",
  "t4.tent":"हर त्रिभुज में तीन शीर्षलंब और तीन माध्यिकाएँ होती हैं; माध्यिकाएँ केंद्रक पर मिलती हैं, जो संतुलन बिंदु है।",
  "t5eq":"समबाहु: तीनों भुजाएँ बराबर, इसलिए हर कोण 60° है।",
  "t5iso":"समद्विबाहु: बराबर भुजाओं के सामने के कोण बराबर होते हैं, और विलोम भी सत्य है: दो कोण बराबर हों तो उनके सामने की भुजाएँ बराबर होती हैं।",
  "t5sca":"विषमबाहु: सब भुजाएँ अलग, इसलिए सब कोण अलग; सबसे बड़ा कोण सबसे लंबी भुजा के सामने होता है।",
  "c.alt":"शीर्षलंब {h} m",
  "c.med":"माध्यिका {m} m",
  "c.ineq":"हर दो भुजाएँ > तीसरी",
  "q5":"क्या {x} cm, {y} cm और {z} cm की डंडियों से त्रिभुज बन सकता है?",
  "s5a":"छोटी दो भुजाएँ जोड़कर सबसे लंबी से तुलना कीजिए",
  "a5y":"हाँ, त्रिभुज बन सकता है",
  "a5n":"नहीं: छोटी दो डंडियाँ बहुत छोटी हैं",
  "q6":"त्रिभुज A⁠B⁠C में ∠A = {A}°, AC = {b} cm और BC = {a} cm (भुभुको)। कितने अलग त्रिभुज बनते हैं?",
  "s6a":"C से दूसरी भुजा तक सबसे छोटी दूरी {b} × sin 30° = {h} cm है",
  "s6two":"{h} < {a} < {b}: भुजा BC दो जगह घूम सकती है",
  "s6one":"BC दूसरी भुजा को एक ही बिंदु पर मिलती है",
  "s6none":"{a} < {h}: BC भुजा तक पहुँचने के लिए बहुत छोटी है",
  "a6":"{n} त्रिभुज"
 },
 te:{
   "sw.mCm":"{v} m ({cm} cm)","sw.ang":"ఎరుపు మూల A వద్ద {A}, నీలి మూల B వద్ద {B} కోణాలు","sw.deg":"(° అంటే డిగ్రీలు.)","sw.intro.roof":"పైకప్పు చట్రం దూలాలతో చేసిన త్రిభుజం. కింది దూలం పొడవు {c}; దీనికి {ang} ఉన్నాయి.","sw.intro.bridge":"వంతెన ఒక పక్క ఉక్కు త్రిభుజాలతో కట్టారు. ఒక త్రిభుజం కింది కడ్డీ {c}; దీనికి {ang} ఉన్నాయి.","sw.intro.sandwich":"చతురస్రాకార శాండ్‌విచ్‌ను మూల నుంచి మూలకు కోస్తే రెండు త్రిభుజాలు వస్తాయి. ఒకదాని అంచు {c}; దీనికి {ang} ఉన్నాయి.","sw.intro.setsq":"సెట్ స్క్వేర్ బొమ్మలు గీయడానికి త్రిభుజాకార స్కేలు. దాని అంచు {c}; దీనికి {ang} ఉన్నాయి.","sw.intro.sticks":"మూడు పుల్లలను త్రిభుజంలా పెట్టారు. ఒకటి పొడవు {c}; దీనికి {ang} ఉన్నాయి.","sw.intro.tent":"ముందు నుంచి చూస్తే గుడారం ఒక త్రిభుజం. దాని నేల వెడల్పు {c}; దీనికి {ang} ఉన్నాయి.","sw.tear":"ఏ త్రిభుజం మూడు మూలలనైనా చించి పక్కపక్కన పెట్టండి: అవి ఎప్పుడూ ఒక సరళరేఖను చేస్తాయి, <b>180°</b>.","sw.adj":"కానీ A, B మూడో మూలకు చోటు వదలాలి, కాబట్టి బోర్డు B కి {B} తీసుకుంటుంది.","sw.Cis":"ఆకుపచ్చ మూల C = 180 − {A} − {B} = <b>{C}</b>.","sw.type":"కోణాల్లో: {ta}; భుజాల్లో: {ts}.","sw.ta.right":"ఒక <b>లంబ కోణం</b> (90°)","sw.ta.obtuse":"ఒక <b>వెడల్పు కోణం</b> (90° కంటే ఎక్కువ)","sw.ta.acute":"అన్ని కోణాలూ <b>90° కంటే తక్కువ</b>","sw.ts.eq":"మూడు భుజాలూ సమానం (సమబాహు)","sw.ts.iso":"రెండు కోణాలు సమానం, కాబట్టి రెండు భుజాలు సమానం (సమద్విబాహు)","sw.ts.sca":"అన్ని భుజాలూ వేర్వేరు (విషమబాహు)","sw.sticks":"మిగతా పుల్లలు {a} m, {b} m. ఏ రెండు భుజాలు కలిపినా మూడో దాని కంటే ఎక్కువ కావాలి: {a} + {b} {e} {s}, ఇది {c} కంటే ఎక్కువ, కాబట్టి చివర్లు <b>కలుస్తాయి</b>.","sw.tent":"గుడారం స్తంభం నేల నుంచి నేరుగా పైకొన వరకు వెళ్తుంది (<b>ఎత్తు</b>): సుమారు {h} m.","sw.ext":"C వద్ద బాహ్య కోణం (ఒక భుజాన్ని C దాటి పొడిగిస్తే వచ్చేది) {A} + {B} = <b>{E}</b>: దూరంగా ఉన్న రెండు మూలల మొత్తం.","sw.trySmall":"ప్రయత్నించండి: కోణం A ని చిన్నది చేసి, మొత్తం 180° గానే ఉండేలా ఆకుపచ్చ కోణం C పెరగడం చూడండి.","sw.tryBig":"ప్రయత్నించండి: కోణం A ని పెద్దది చేసి, మొత్తం 180° గానే ఉండేలా ఆకుపచ్చ కోణం C తగ్గడం చూడండి.",
  "name":"త్రిభుజాలు: కోణాల మొత్తం, సర్వసమానత్వం",
  "fsub":"C వద్ద బాహ్య కోణం = ∠A + ∠B; రెండు కోణాలు, వాటి మధ్య భుజం సమానమైన రెండు త్రిభుజాలు సర్వసమానం (కో.భు.కో.)",
  "idea":"ఏ త్రిభుజం మూడు మూలలనైనా కోసి పక్కపక్కన పెట్టండి: అవి ఎప్పుడూ ఒక సరళ రేఖ, 180°, ఏర్పరుస్తాయి.",
  "p.A":"కోణం A","p.B":"కోణం B","p.c":"భుజం c (A, B ల మధ్య)",
  "ex.roof":"🏠 పైకప్పు చట్రం","ex.bridge":"🌉 వంతెన త్రిభుజాలు","ex.sandwich":"🥪 సగానికి కోసిన శాండ్‌విచ్","ex.setsq":"📐 సెట్ స్క్వేర్",
  "v.ext":"C వద్ద బాహ్య కోణం","v.ta":"కోణాల ప్రకారం రకం","v.ts":"భుజాల ప్రకారం రకం","v.c":"భుజం c",
  "ty.acute":"అల్పకోణ","ty.right":"లంబకోణ","ty.obtuse":"అధికకోణ","ty.eq":"సమబాహు","ty.iso":"సమద్విబాహు","ty.sca":"విషమబాహు",
  "r.sss":"భు.భు.భు.","r.sas":"భు.కో.భు.","r.asa":"కో.భు.కో.","r.rhs":"లం.క.భు.",
  "t1":"∠A + ∠B + ∠C = 180°, కాబట్టి ∠C = 180° − {A}° − {B}° = {C}°.",
  "t1adj":"∠A, ∠B లు ∠C కి చోటు వదలాలి, కాబట్టి బోర్డు ∠B = {B}° తీసుకుంటుంది. అప్పుడు ∠C = 180° − {A}° − {B}° = {C}°.",
  "t2":"కోసిన మూడు మూలలు ఒక సరళ రేఖపై సరిగ్గా అమరుతాయి. C వద్ద బాహ్య కోణం {e}°, ఇది ∠A + ∠B కు సమానం.",
  "t3":"ఈ త్రిభుజం {ta}, {ts} త్రిభుజం. అడగండి: ఒక త్రిభుజంలో రెండు లంబకోణాలు ఉండగలవా? ఎందుకు కాదు?",
  "t4.roof":"నిజ జీవితంలో: భుజం పొడవు మారకుండా త్రిభుజం ఆకారం మారదు, అందుకే పైకప్పుల్లో త్రిభుజాలు వాడతారు. {A}°, {B}°, వాటి మధ్య {c} m ఉన్న ప్రతి చట్రం సర్వసమానం ({asa}).",
  "t4.bridge":"నిజ జీవితంలో: వంతెన చట్రం సర్వసమాన త్రిభుజాలను పునరావృతం చేస్తుంది, ప్రతిదాని కోణాలు {A}°, {B}°, {C}°, అందుకే బరువు సమానంగా పంచబడుతుంది.",
  "t4.sandwich":"కోత రెండు సర్వసమాన సగాలను ఇస్తుంది: మూడు భుజాలూ సమానం ({sss}). ప్రతి సగం కోణాలు {A}°, {B}°, {C}°.",
  "t4.setsq":"నిజ జీవితంలో: సెట్ స్క్వేర్లు 45°-45°-90°, 30°-60°-90° రకాలు. దీని కోణాలు {A}°, {B}°, {C}°.",
  "q1":"బోర్డుపై: ∠A = {A}°, ∠B = {B}°. ∠C, C వద్ద బాహ్య కోణం కనుగొనండి.",
  "s1b":"C వద్ద బాహ్య కోణం = ∠A + ∠B = {A}° + {B}° = {e}°","a1":"∠C = {C}°; బాహ్య కోణం = {e}°",
  "q2":"ఒక సమద్విబాహు త్రిభుజం శీర్ష కోణం {a}°. సమానమైన రెండు భూకోణాలు కనుగొనండి.","s2a":"రెండు భూకోణాలు సమానం: ఒక్కొక్కటి x అనుకోండి.","a2":"ప్రతి భూకోణం = {x}°",
  "q3":"ఒక త్రిభుజం కోణాలు {r} నిష్పత్తిలో ఉన్నాయి. మూడు కోణాలు కనుగొనండి.",
  "q4.sss":"రెండు త్రిభుజాల్లో AB = PQ = {x} cm, BC = QR = {y} cm, CA = RP = {z} cm.",
  "q4.sas":"రెండు త్రిభుజాల్లో AB = PQ = {x} cm, ∠B = ∠Q = {g}°, BC = QR = {y} cm.",
  "q4.asa":"రెండు త్రిభుజాల్లో ∠A = ∠P = {g}°, AB = PQ = {x} cm, ∠B = ∠Q = {h}°.",
  "q4.rhs":"రెండు లంబకోణ త్రిభుజాల్లో ∠C = ∠R = 90°, కర్ణం AB = PQ = {z} cm, BC = QR = {x} cm.",
  "q4":"అవి సర్వసమానమా? ఏ నియమం ద్వారా?",
  "s4.sss":"మూడు జతల భుజాలూ సమానం.","s4.sas":"రెండు జతల భుజాలు సమానం, వాటి మధ్య కోణం కూడా.","s4.asa":"రెండు జతల కోణాలు సమానం, వాటి మధ్య భుజం కూడా.","s4.rhs":"రెండింటిలో లంబకోణం ఉంది, కర్ణాలు సమానం, మరో భుజం కూడా సమానం.",
  "s4b":"నియమం: {r}","a4":"అవును, {r} ద్వారా సర్వసమానం",
  "c.ext":"C వద్ద బాహ్య కోణం = ∠A + ∠B = {e}°","c.adj":"∠B ని {B}° కి తగ్గించాం",
  "ex.sticks":"🥢 మూడు పుల్లలు: త్రిభుజం మూసుకుంటుందా?",
  "ex.tent":"⛺ గుడారం (ఉన్నతి, మధ్యగత రేఖ)",
  "t2s":"త్రిభుజ అసమానత: ఏ రెండు భుజాల మొత్తమైనా మూడో భుజం కంటే ఎక్కువ. ఇక్కడ {a} + {b} = {ab} m, {c} m కంటే ఎక్కువ, కాబట్టి పుల్లలు కలుస్తాయి.",
  "t3s":"అడగండి: 3, 4, 8 cm పుల్లలతో త్రిభుజం అవుతుందా? (కాదు: 3 + 4 < 8, చివరలు కలవవు.) మూడు భుజాలతో ఒక త్రిభుజం లేదా ఏదీ లేదు.",
  "t4.sticks":"రెండు భుజాలు, వాటి మధ్య లేని కోణం (భు.భు.కో.) ఎప్పుడూ త్రిభుజాన్ని నిర్ణయించవు: మూడో భుజం రెండు చోట్లకు తిరగవచ్చు.",
  "t2h":"గుడారం స్తంభం ఉన్నతి: అది భూమిని 90° వద్ద కలుస్తుంది, ఎత్తు {h} m. మధ్యగత రేఖ శిఖరం నుంచి భూమి మధ్య బిందువుకు: {m} m.",
  "t3h":"అడగండి: ఏ త్రిభుజంలో శిఖరం నుంచి ఉన్నతి, మధ్యగత రేఖ ఒకటే? (సమద్విబాహు, శిఖరం సమాన భుజాల మధ్య ఉన్నప్పుడు.)",
  "t4.tent":"ప్రతి త్రిభుజానికి మూడు ఉన్నతులు, మూడు మధ్యగత రేఖలు; మధ్యగత రేఖలు గురుత్వ కేంద్రం వద్ద కలుస్తాయి.",
  "t5eq":"సమబాహు: మూడు భుజాలూ సమానం, కాబట్టి ప్రతి కోణం 60°.",
  "t5iso":"సమద్విబాహు: సమాన భుజాలకు ఎదురు కోణాలు సమానం; విపర్యయం కూడా నిజం: రెండు కోణాలు సమానమైతే వాటికి ఎదురు భుజాలు సమానం.",
  "t5sca":"విషమబాహు: భుజాలన్నీ వేరు, కాబట్టి కోణాలన్నీ వేరు; పెద్ద కోణం పొడవైన భుజానికి ఎదురుగా ఉంటుంది.",
  "c.alt":"ఉన్నతి {h} m",
  "c.med":"మధ్యగత రేఖ {m} m",
  "c.ineq":"ప్రతి రెండు భుజాలు > మూడోది",
  "q5":"{x} cm, {y} cm, {z} cm పుల్లలతో త్రిభుజం చేయగలమా?",
  "s5a":"చిన్న రెండు భుజాలు కలిపి పెద్దదానితో పోల్చండి",
  "a5y":"అవును, త్రిభుజం అవుతుంది",
  "a5n":"కాదు: చిన్న రెండు పుల్లలు మరీ పొట్టివి",
  "q6":"త్రిభుజం A⁠B⁠C లో ∠A = {A}°, AC = {b} cm, BC = {a} cm (భు.భు.కో.). ఎన్ని వేర్వేరు త్రిభుజాలు సరిపోతాయి?",
  "s6a":"C నుంచి మరో భుజానికి కనిష్ఠ దూరం {b} × sin 30° = {h} cm",
  "s6two":"{h} < {a} < {b}: భుజం BC రెండు చోట్లకు తిరగవచ్చు",
  "s6one":"BC మరో భుజాన్ని ఒకే బిందువు వద్ద కలుస్తుంది",
  "s6none":"{a} < {h}: BC భుజాన్ని చేరలేనంత పొట్టి",
  "a6":"{n} త్రిభుజం(లు)"
 },
 ta:{
   "sw.mCm":"{v} m ({cm} cm)","sw.ang":"சிவப்பு மூலை A இல் {A}, நீல மூலை B இல் {B} கோணங்கள்","sw.deg":"(° என்றால் பாகைகள்.)","sw.intro.roof":"கூரைச் சட்டம் உத்தரங்களால் ஆன முக்கோணம். கீழ் உத்தரம் {c} நீளம்; இதில் {ang} உள்ளன.","sw.intro.bridge":"பாலத்தின் ஒரு பக்கம் எஃகு முக்கோணங்களால் கட்டப்பட்டுள்ளது. ஒரு முக்கோணத்தின் கீழ்க் கம்பி {c}; இதில் {ang} உள்ளன.","sw.intro.sandwich":"சதுர சாண்ட்விச்சை மூலையிலிருந்து மூலைக்கு வெட்டினால் இரண்டு முக்கோணங்கள் கிடைக்கும். ஒன்றின் விளிம்பு {c}; இதில் {ang} உள்ளன.","sw.intro.setsq":"மூலைமட்டம் வரைவதற்கான முக்கோண வடிவ அளவுகோல். அதன் விளிம்பு {c}; இதில் {ang} உள்ளன.","sw.intro.sticks":"மூன்று குச்சிகள் முக்கோணமாக வைக்கப்பட்டுள்ளன. ஒன்று {c} நீளம்; இதில் {ang} உள்ளன.","sw.intro.tent":"முன்பக்கத்திலிருந்து பார்த்தால் கூடாரம் ஒரு முக்கோணம். அதன் தரை {c} அகலம்; இதில் {ang} உள்ளன.","sw.tear":"எந்த முக்கோணத்தின் மூன்று மூலைகளையும் கிழித்து அருகருகே வையுங்கள்: அவை எப்போதும் ஒரு நேர்கோட்டை உருவாக்கும், <b>180°</b>.","sw.adj":"ஆனால் A, B மூன்றாவது மூலைக்கு இடம் விட வேண்டும், எனவே பலகை B க்கு {B} எடுத்துக்கொள்கிறது.","sw.Cis":"பச்சை மூலை C = 180 − {A} − {B} = <b>{C}</b>.","sw.type":"கோணங்களில்: {ta}; பக்கங்களில்: {ts}.","sw.ta.right":"ஒரு <b>செங்கோணம்</b> (90°)","sw.ta.obtuse":"ஒரு <b>அகன்ற கோணம்</b> (90° க்கு மேல்)","sw.ta.acute":"எல்லாக் கோணங்களும் <b>90° க்குக் கீழ்</b>","sw.ts.eq":"மூன்று பக்கங்களும் சமம் (சமபக்க)","sw.ts.iso":"இரண்டு கோணங்கள் சமம், எனவே இரண்டு பக்கங்கள் சமம் (இருசமபக்க)","sw.ts.sca":"எல்லாப் பக்கங்களும் வேறுபட்டவை (அசமபக்க)","sw.sticks":"மற்ற குச்சிகள் {a} m, {b} m. எந்த இரண்டு பக்கங்களின் கூடுதலும் மூன்றாவதை விட அதிகமாக இருக்க வேண்டும்: {a} + {b} {e} {s}, இது {c} ஐ விட அதிகம், எனவே முனைகள் <b>சந்திக்கின்றன</b>.","sw.tent":"கூடாரக் கம்பம் தரையிலிருந்து நேராக உச்சி வரை செல்கிறது (<b>உயரம்</b>): சுமார் {h} m.","sw.ext":"C இல் வெளிக்கோணம் (ஒரு பக்கத்தை C க்கு அப்பால் நீட்டினால் வருவது) {A} + {B} = <b>{E}</b>: தொலைவிலுள்ள இரண்டு மூலைகளின் கூடுதல்.","sw.trySmall":"முயன்று பாருங்கள்: கோணம் A ஐச் சிறிதாக்கி, மொத்தம் 180° ஆகவே இருக்கும்படி பச்சைக் கோணம் C வளர்வதைப் பாருங்கள்.","sw.tryBig":"முயன்று பாருங்கள்: கோணம் A ஐப் பெரிதாக்கி, மொத்தம் 180° ஆகவே இருக்கும்படி பச்சைக் கோணம் C சுருங்குவதைப் பாருங்கள்.",
  "name":"முக்கோணங்கள்: கோணங்களின் கூடுதல், சர்வசமம்",
  "fsub":"C-இல் வெளிக்கோணம் = ∠A + ∠B; இரு கோணங்களும் அவற்றுக்கிடையேயான பக்கமும் சமமான இரு முக்கோணங்கள் சர்வசமம் (கோ.ப.கோ.)",
  "idea":"எந்த முக்கோணத்தின் மூன்று மூலைகளையும் வெட்டி அருகருகே வைத்தால் அவை எப்போதும் ஒரு நேர்கோடு, 180°, ஆகும்.",
  "p.A":"கோணம் A","p.B":"கோணம் B","p.c":"பக்கம் c (A, B இடையே)",
  "ex.roof":"🏠 கூரைச் சட்டம்","ex.bridge":"🌉 பால முக்கோணங்கள்","ex.sandwich":"🥪 பாதியாக வெட்டிய சாண்ட்விச்","ex.setsq":"📐 மூலைமட்டம்",
  "v.ext":"C-இல் வெளிக்கோணம்","v.ta":"கோணங்களின்படி வகை","v.ts":"பக்கங்களின்படி வகை","v.c":"பக்கம் c",
  "ty.acute":"குறுங்கோண","ty.right":"செங்கோண","ty.obtuse":"விரிகோண","ty.eq":"சமபக்க","ty.iso":"இருசமபக்க","ty.sca":"அசமபக்க",
  "r.sss":"ப.ப.ப.","r.sas":"ப.கோ.ப.","r.asa":"கோ.ப.கோ.","r.rhs":"செ.க.ப.",
  "t1":"∠A + ∠B + ∠C = 180°, எனவே ∠C = 180° − {A}° − {B}° = {C}°.",
  "t1adj":"∠A, ∠B ஆகியவை ∠C-க்கு இடம் விட வேண்டும், எனவே பலகை ∠B = {B}° எடுக்கிறது. அப்போது ∠C = 180° − {A}° − {B}° = {C}°.",
  "t2":"வெட்டிய மூன்று மூலைகளும் ஒரு நேர்கோட்டில் சரியாகப் பொருந்துகின்றன. C-இல் வெளிக்கோணம் {e}°, இது ∠A + ∠B-க்குச் சமம்.",
  "t3":"இந்த முக்கோணம் {ta}, {ts} முக்கோணம். கேளுங்கள்: ஒரு முக்கோணத்தில் இரண்டு செங்கோணங்கள் இருக்க முடியுமா? ஏன் இல்லை?",
  "t4.roof":"நிஜ வாழ்வில்: பக்க நீளம் மாறாமல் முக்கோணத்தின் வடிவம் மாறாது; எனவே கூரைகளில் முக்கோணங்கள். {A}°, {B}°, இடையே {c} m கொண்ட ஒவ்வொரு சட்டமும் சர்வசமம் ({asa}).",
  "t4.bridge":"நிஜ வாழ்வில்: பாலச் சட்டம் சர்வசம முக்கோணங்களைத் திரும்பத் திரும்ப அமைக்கிறது; ஒவ்வொன்றின் கோணங்களும் {A}°, {B}°, {C}°, எனவே சுமை சமமாகப் பகிரப்படுகிறது.",
  "t4.sandwich":"வெட்டு இரு சர்வசமப் பாதிகளைத் தருகிறது: மூன்று பக்கங்களும் சமம் ({sss}). ஒவ்வொரு பாதியின் கோணங்கள் {A}°, {B}°, {C}°.",
  "t4.setsq":"நிஜ வாழ்வில்: மூலைமட்டங்கள் 45°-45°-90°, 30°-60°-90° வகைகளில் வருகின்றன. இதன் கோணங்கள் {A}°, {B}°, {C}°.",
  "q1":"பலகையில்: ∠A = {A}°, ∠B = {B}°. ∠C-ஐயும் C-இல் வெளிக்கோணத்தையும் காண்க.",
  "s1b":"C-இல் வெளிக்கோணம் = ∠A + ∠B = {A}° + {B}° = {e}°","a1":"∠C = {C}°; வெளிக்கோணம் = {e}°",
  "q2":"ஓர் இருசமபக்க முக்கோணத்தின் உச்சிக் கோணம் {a}°. சமமான இரு அடிக்கோணங்களைக் காண்க.","s2a":"இரு அடிக்கோணங்களும் சமம்: ஒவ்வொன்றையும் x என்க.","a2":"ஒவ்வொரு அடிக்கோணமும் = {x}°",
  "q3":"ஒரு முக்கோணத்தின் கோணங்கள் {r} என்ற விகிதத்தில் உள்ளன. மூன்று கோணங்களையும் காண்க.",
  "q4.sss":"இரு முக்கோணங்களில் AB = PQ = {x} cm, BC = QR = {y} cm, CA = RP = {z} cm.",
  "q4.sas":"இரு முக்கோணங்களில் AB = PQ = {x} cm, ∠B = ∠Q = {g}°, BC = QR = {y} cm.",
  "q4.asa":"இரு முக்கோணங்களில் ∠A = ∠P = {g}°, AB = PQ = {x} cm, ∠B = ∠Q = {h}°.",
  "q4.rhs":"இரு செங்கோண முக்கோணங்களில் ∠C = ∠R = 90°, கர்ணம் AB = PQ = {z} cm, BC = QR = {x} cm.",
  "q4":"அவை சர்வசமமா? எந்த விதிப்படி?",
  "s4.sss":"மூன்று சோடிப் பக்கங்களும் சமம்.","s4.sas":"இரு சோடிப் பக்கங்கள் சமம், அவற்றுக்கிடையேயான கோணமும் சமம்.","s4.asa":"இரு சோடிக் கோணங்கள் சமம், அவற்றுக்கிடையேயான பக்கமும் சமம்.","s4.rhs":"இரண்டிலும் செங்கோணம், சம கர்ணம், மேலும் ஒரு சம பக்கம் உள்ளன.",
  "s4b":"விதி: {r}","a4":"ஆம், {r} விதிப்படி சர்வசமம்",
  "c.ext":"C-இல் வெளிக்கோணம் = ∠A + ∠B = {e}°","c.adj":"∠B = {B}° ஆகக் குறைக்கப்பட்டது",
  "ex.sticks":"🥢 மூன்று குச்சிகள்: முக்கோணம் மூடுமா?",
  "ex.tent":"⛺ கூடாரம் (குத்துயரம், நடுக்கோடு)",
  "t2s":"முக்கோணச் சமனின்மை: எந்த இரு பக்கங்களின் கூடுதலும் மூன்றாவதைவிட அதிகம். இங்கே {a} + {b} = {ab} m, {c} m-ஐவிட அதிகம்; எனவே குச்சிகள் மூடுகின்றன.",
  "t3s":"கேளுங்கள்: 3, 4, 8 cm குச்சிகளால் முக்கோணம் அமையுமா? (இல்லை: 3 + 4 < 8, முனைகள் சந்திக்காது.) மூன்று பக்கங்களால் ஒரு முக்கோணம் அல்லது எதுவும் இல்லை.",
  "t4.sticks":"இரு பக்கங்களும் இடைப்படாத ஒரு கோணமும் (ப.ப.கோ.) எப்போதும் முக்கோணத்தை நிர்ணயிப்பதில்லை: மூன்றாம் பக்கம் இரு இடங்களுக்குச் சுழலலாம்.",
  "t2h":"கூடாரக் கம்பம் குத்துயரம்: அடிப்பக்கத்தை 90° இல் சந்திக்கிறது, உயரம் {h} m. நடுக்கோடு உச்சியிலிருந்து அடிப்பக்க நடுப்புள்ளிக்கு: {m} m.",
  "t3h":"கேளுங்கள்: எந்த முக்கோணத்தில் உச்சியிலிருந்து குத்துயரமும் நடுக்கோடும் ஒரே கோடு? (இருசமபக்க முக்கோணத்தில், உச்சி சம பக்கங்களுக்கு இடையே இருக்கும்போது.)",
  "t4.tent":"ஒவ்வொரு முக்கோணத்திற்கும் மூன்று குத்துயரங்கள், மூன்று நடுக்கோடுகள்; நடுக்கோடுகள் நடுக்கோட்டு மையத்தில் சந்திக்கின்றன.",
  "t5eq":"சமபக்கம்: மூன்று பக்கங்களும் சமம், எனவே ஒவ்வொரு கோணமும் 60°.",
  "t5iso":"இருசமபக்கம்: சம பக்கங்களுக்கு எதிர்க் கோணங்கள் சமம்; மறுதலையும் உண்மை: இரு கோணங்கள் சமமானால் அவற்றின் எதிர்ப் பக்கங்கள் சமம்.",
  "t5sca":"அசமபக்கம்: எல்லாப் பக்கங்களும் வேறு, எனவே எல்லாக் கோணங்களும் வேறு; பெரிய கோணம் நீண்ட பக்கத்திற்கு எதிரே.",
  "c.alt":"குத்துயரம் {h} m",
  "c.med":"நடுக்கோடு {m} m",
  "c.ineq":"ஒவ்வோர் இரு பக்கமும் > மூன்றாவது",
  "q5":"{x} cm, {y} cm, {z} cm குச்சிகளால் முக்கோணம் அமையுமா?",
  "s5a":"சிறிய இரு பக்கங்களைக் கூட்டி நீண்டதுடன் ஒப்பிடுக",
  "a5y":"ஆம், முக்கோணம் அமையும்",
  "a5n":"இல்லை: சிறிய இரு குச்சிகள் மிகக் குட்டை",
  "q6":"முக்கோணம் A⁠B⁠C இல் ∠A = {A}°, AC = {b} cm, BC = {a} cm (ப.ப.கோ.). எத்தனை வேறு முக்கோணங்கள் பொருந்தும்?",
  "s6a":"C இலிருந்து மற்றப் புயத்திற்கு மிகக் குறைந்த தொலைவு {b} × sin 30° = {h} cm",
  "s6two":"{h} < {a} < {b}: பக்கம் BC இரு இடங்களுக்குச் சுழலும்",
  "s6one":"BC மற்றப் புயத்தை ஒரே புள்ளியில் சந்திக்கிறது",
  "s6none":"{a} < {h}: BC புயத்தை அடைய முடியாத அளவு குட்டை",
  "a6":"{n} முக்கோணம்"
 },
 kn:{
   "sw.mCm":"{v} m ({cm} cm)","sw.ang":"ಕೆಂಪು ಮೂಲೆ A ಯಲ್ಲಿ {A} ಮತ್ತು ನೀಲಿ ಮೂಲೆ B ಯಲ್ಲಿ {B} ಕೋನಗಳು","sw.deg":"(° ಎಂದರೆ ಡಿಗ್ರಿ.)","sw.intro.roof":"ಛಾವಣಿಯ ಚೌಕಟ್ಟು ತೊಲೆಗಳಿಂದ ಮಾಡಿದ ತ್ರಿಭುಜ. ಕೆಳಗಿನ ತೊಲೆ {c} ಉದ್ದ; ಇದರಲ್ಲಿ {ang} ಇವೆ.","sw.intro.bridge":"ಸೇತುವೆಯ ಒಂದು ಬದಿಯನ್ನು ಉಕ್ಕಿನ ತ್ರಿಭುಜಗಳಿಂದ ಕಟ್ಟಲಾಗಿದೆ. ಒಂದು ತ್ರಿಭುಜದ ಕೆಳಗಿನ ಸರಳು {c}; ಇದರಲ್ಲಿ {ang} ಇವೆ.","sw.intro.sandwich":"ಚೌಕಾಕಾರದ ಸ್ಯಾಂಡ್‌ವಿಚ್ ಅನ್ನು ಮೂಲೆಯಿಂದ ಮೂಲೆಗೆ ಕತ್ತರಿಸಿದರೆ ಎರಡು ತ್ರಿಭುಜಗಳು ಸಿಗುತ್ತವೆ. ಒಂದರ ಅಂಚು {c}; ಇದರಲ್ಲಿ {ang} ಇವೆ.","sw.intro.setsq":"ಸೆಟ್ ಸ್ಕ್ವೇರ್ ಚಿತ್ರ ಬರೆಯಲು ತ್ರಿಭುಜಾಕಾರದ ಅಳತೆಪಟ್ಟಿ. ಅದರ ಅಂಚು {c}; ಇದರಲ್ಲಿ {ang} ಇವೆ.","sw.intro.sticks":"ಮೂರು ಕಡ್ಡಿಗಳನ್ನು ತ್ರಿಭುಜದಂತೆ ಇಡಲಾಗಿದೆ. ಒಂದು {c} ಉದ್ದ; ಇದರಲ್ಲಿ {ang} ಇವೆ.","sw.intro.tent":"ಮುಂದಿನಿಂದ ನೋಡಿದರೆ ಡೇರೆ ಒಂದು ತ್ರಿಭುಜ. ಅದರ ನೆಲ {c} ಅಗಲ; ಇದರಲ್ಲಿ {ang} ಇವೆ.","sw.tear":"ಯಾವುದೇ ತ್ರಿಭುಜದ ಮೂರು ಮೂಲೆಗಳನ್ನು ಹರಿದು ಪಕ್ಕಪಕ್ಕ ಇಡಿ: ಅವು ಯಾವಾಗಲೂ ಒಂದು ನೇರ ರೇಖೆ ಮಾಡುತ್ತವೆ, <b>180°</b>.","sw.adj":"ಆದರೆ A ಮತ್ತು B ಮೂರನೇ ಮೂಲೆಗೆ ಜಾಗ ಬಿಡಬೇಕು, ಆದ್ದರಿಂದ ಬೋರ್ಡ್ B ಗೆ {B} ಬಳಸುತ್ತದೆ.","sw.Cis":"ಹಸಿರು ಮೂಲೆ C = 180 − {A} − {B} = <b>{C}</b>.","sw.type":"ಕೋನಗಳಲ್ಲಿ: {ta}; ಬಾಹುಗಳಲ್ಲಿ: {ts}.","sw.ta.right":"ಒಂದು <b>ಲಂಬ ಕೋನ</b> (90°)","sw.ta.obtuse":"ಒಂದು <b>ಅಗಲ ಕೋನ</b> (90° ಕ್ಕಿಂತ ಹೆಚ್ಚು)","sw.ta.acute":"ಎಲ್ಲ ಕೋನಗಳೂ <b>90° ಕ್ಕಿಂತ ಕಡಿಮೆ</b>","sw.ts.eq":"ಮೂರೂ ಬಾಹುಗಳು ಸಮ (ಸಮಬಾಹು)","sw.ts.iso":"ಎರಡು ಕೋನಗಳು ಸಮ, ಆದ್ದರಿಂದ ಎರಡು ಬಾಹುಗಳು ಸಮ (ಸಮದ್ವಿಬಾಹು)","sw.ts.sca":"ಎಲ್ಲ ಬಾಹುಗಳೂ ಬೇರೆ ಬೇರೆ (ವಿಷಮಬಾಹು)","sw.sticks":"ಉಳಿದ ಕಡ್ಡಿಗಳು {a} m ಮತ್ತು {b} m. ಯಾವುದೇ ಎರಡು ಬಾಹುಗಳ ಮೊತ್ತ ಮೂರನೆಯದಕ್ಕಿಂತ ಹೆಚ್ಚಿರಬೇಕು: {a} + {b} {e} {s}, ಇದು {c} ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ತುದಿಗಳು <b>ಸೇರುತ್ತವೆ</b>.","sw.tent":"ಡೇರೆಯ ಕಂಬ ನೆಲದಿಂದ ನೇರವಾಗಿ ತುದಿಯವರೆಗೆ ಹೋಗುತ್ತದೆ (<b>ಎತ್ತರ</b>): ಸುಮಾರು {h} m.","sw.ext":"C ಯಲ್ಲಿನ ಬಾಹ್ಯ ಕೋನ (ಒಂದು ಬಾಹುವನ್ನು C ಆಚೆಗೆ ವಿಸ್ತರಿಸಿದಾಗ ಬರುವುದು) {A} + {B} = <b>{E}</b>: ದೂರದ ಎರಡು ಮೂಲೆಗಳ ಮೊತ್ತ.","sw.trySmall":"ಪ್ರಯತ್ನಿಸಿ: ಕೋನ A ಯನ್ನು ಚಿಕ್ಕದು ಮಾಡಿ, ಒಟ್ಟು 180° ಆಗಿಯೇ ಉಳಿಯುವಂತೆ ಹಸಿರು ಕೋನ C ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.","sw.tryBig":"ಪ್ರಯತ್ನಿಸಿ: ಕೋನ A ಯನ್ನು ದೊಡ್ಡದು ಮಾಡಿ, ಒಟ್ಟು 180° ಆಗಿಯೇ ಉಳಿಯುವಂತೆ ಹಸಿರು ಕೋನ C ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ತ್ರಿಭುಜಗಳು: ಕೋನಗಳ ಮೊತ್ತ ಮತ್ತು ಸರ್ವಸಮತೆ",
  "fsub":"C ಯಲ್ಲಿ ಬಾಹ್ಯ ಕೋನ = ∠A + ∠B; ಎರಡು ಕೋನಗಳು ಮತ್ತು ಅವುಗಳ ನಡುವಿನ ಬಾಹು ಸಮವಿರುವ ಎರಡು ತ್ರಿಭುಜಗಳು ಸರ್ವಸಮ (ಕೋ.ಬಾ.ಕೋ.)",
  "idea":"ಯಾವುದೇ ತ್ರಿಭುಜದ ಮೂರು ಮೂಲೆಗಳನ್ನು ಕತ್ತರಿಸಿ ಪಕ್ಕಪಕ್ಕ ಇಟ್ಟರೆ ಅವು ಯಾವಾಗಲೂ ಒಂದು ಸರಳ ರೇಖೆ, 180°, ಆಗುತ್ತವೆ.",
  "p.A":"ಕೋನ A","p.B":"ಕೋನ B","p.c":"ಬಾಹು c (A ಮತ್ತು B ನಡುವೆ)",
  "ex.roof":"🏠 ಛಾವಣಿಯ ಚೌಕಟ್ಟು","ex.bridge":"🌉 ಸೇತುವೆಯ ತ್ರಿಭುಜಗಳು","ex.sandwich":"🥪 ಅರ್ಧಕ್ಕೆ ಕತ್ತರಿಸಿದ ಸ್ಯಾಂಡ್‌ವಿಚ್","ex.setsq":"📐 ಸೆಟ್ ಸ್ಕ್ವೇರ್",
  "v.ext":"C ಯಲ್ಲಿ ಬಾಹ್ಯ ಕೋನ","v.ta":"ಕೋನಗಳ ಪ್ರಕಾರ ವಿಧ","v.ts":"ಬಾಹುಗಳ ಪ್ರಕಾರ ವಿಧ","v.c":"ಬಾಹು c",
  "ty.acute":"ಲಘುಕೋನ","ty.right":"ಲಂಬಕೋನ","ty.obtuse":"ವಿಶಾಲಕೋನ","ty.eq":"ಸಮಬಾಹು","ty.iso":"ಸಮದ್ವಿಬಾಹು","ty.sca":"ವಿಷಮಬಾಹು",
  "r.sss":"ಬಾ.ಬಾ.ಬಾ.","r.sas":"ಬಾ.ಕೋ.ಬಾ.","r.asa":"ಕೋ.ಬಾ.ಕೋ.","r.rhs":"ಲಂ.ವಿ.ಬಾ.",
  "t1":"∠A + ∠B + ∠C = 180°, ಆದ್ದರಿಂದ ∠C = 180° − {A}° − {B}° = {C}°.",
  "t1adj":"∠A ಮತ್ತು ∠B, ∠C ಗೆ ಜಾಗ ಬಿಡಬೇಕು, ಆದ್ದರಿಂದ ಫಲಕ ∠B = {B}° ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ. ಆಗ ∠C = 180° − {A}° − {B}° = {C}°.",
  "t2":"ಕತ್ತರಿಸಿದ ಮೂರು ಮೂಲೆಗಳು ಒಂದು ಸರಳ ರೇಖೆಯ ಮೇಲೆ ಸರಿಯಾಗಿ ಹೊಂದುತ್ತವೆ. C ಯಲ್ಲಿ ಬಾಹ್ಯ ಕೋನ {e}°, ಇದು ∠A + ∠B ಗೆ ಸಮ.",
  "t3":"ಈ ತ್ರಿಭುಜ {ta} ಮತ್ತು {ts} ತ್ರಿಭುಜ. ಕೇಳಿ: ಒಂದು ತ್ರಿಭುಜದಲ್ಲಿ ಎರಡು ಲಂಬಕೋನಗಳು ಇರಬಹುದೇ? ಏಕೆ ಇಲ್ಲ?",
  "t4.roof":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಬಾಹುವಿನ ಉದ್ದ ಬದಲಾಗದೆ ತ್ರಿಭುಜದ ಆಕಾರ ಬದಲಾಗದು, ಆದ್ದರಿಂದ ಛಾವಣಿಗಳಲ್ಲಿ ತ್ರಿಭುಜಗಳು. {A}°, {B}° ಮತ್ತು ನಡುವೆ {c} m ಇರುವ ಪ್ರತಿ ಚೌಕಟ್ಟು ಸರ್ವಸಮ ({asa}).",
  "t4.bridge":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಸೇತುವೆಯ ಚೌಕಟ್ಟು ಸರ್ವಸಮ ತ್ರಿಭುಜಗಳನ್ನು ಪುನರಾವರ್ತಿಸುತ್ತದೆ, ಪ್ರತಿಯೊಂದರ ಕೋನಗಳು {A}°, {B}°, {C}°, ಆದ್ದರಿಂದ ಭಾರ ಸಮವಾಗಿ ಹಂಚುತ್ತದೆ.",
  "t4.sandwich":"ಕತ್ತರಿಸಿದಾಗ ಎರಡು ಸರ್ವಸಮ ಅರ್ಧಗಳು ಸಿಗುತ್ತವೆ: ಮೂರೂ ಬಾಹುಗಳು ಸಮ ({sss}). ಪ್ರತಿ ಅರ್ಧದ ಕೋನಗಳು {A}°, {B}°, {C}°.",
  "t4.setsq":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಸೆಟ್ ಸ್ಕ್ವೇರ್‌ಗಳು 45°-45°-90° ಮತ್ತು 30°-60°-90° ವಿಧಗಳಲ್ಲಿ ಬರುತ್ತವೆ. ಇದರ ಕೋನಗಳು {A}°, {B}°, {C}°.",
  "q1":"ಫಲಕದಲ್ಲಿ: ∠A = {A}°, ∠B = {B}°. ∠C ಮತ್ತು C ಯಲ್ಲಿ ಬಾಹ್ಯ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1b":"C ಯಲ್ಲಿ ಬಾಹ್ಯ ಕೋನ = ∠A + ∠B = {A}° + {B}° = {e}°","a1":"∠C = {C}°; ಬಾಹ್ಯ ಕೋನ = {e}°",
  "q2":"ಒಂದು ಸಮದ್ವಿಬಾಹು ತ್ರಿಭುಜದ ಶೃಂಗ ಕೋನ {a}°. ಸಮವಾದ ಎರಡು ಪಾದ ಕೋನಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.","s2a":"ಎರಡು ಪಾದ ಕೋನಗಳು ಸಮ: ಪ್ರತಿಯೊಂದನ್ನು x ಎನ್ನಿ.","a2":"ಪ್ರತಿ ಪಾದ ಕೋನ = {x}°",
  "q3":"ಒಂದು ತ್ರಿಭುಜದ ಕೋನಗಳು {r} ಅನುಪಾತದಲ್ಲಿವೆ. ಮೂರು ಕೋನಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4.sss":"ಎರಡು ತ್ರಿಭುಜಗಳಲ್ಲಿ AB = PQ = {x} cm, BC = QR = {y} cm ಮತ್ತು CA = RP = {z} cm.",
  "q4.sas":"ಎರಡು ತ್ರಿಭುಜಗಳಲ್ಲಿ AB = PQ = {x} cm, ∠B = ∠Q = {g}° ಮತ್ತು BC = QR = {y} cm.",
  "q4.asa":"ಎರಡು ತ್ರಿಭುಜಗಳಲ್ಲಿ ∠A = ∠P = {g}°, AB = PQ = {x} cm ಮತ್ತು ∠B = ∠Q = {h}°.",
  "q4.rhs":"ಎರಡು ಲಂಬಕೋನ ತ್ರಿಭುಜಗಳಲ್ಲಿ ∠C = ∠R = 90°, ವಿಕರ್ಣ AB = PQ = {z} cm ಮತ್ತು BC = QR = {x} cm.",
  "q4":"ಅವು ಸರ್ವಸಮವೇ? ಯಾವ ನಿಯಮದಿಂದ?",
  "s4.sss":"ಮೂರೂ ಜೋಡಿ ಬಾಹುಗಳು ಸಮ.","s4.sas":"ಎರಡು ಜೋಡಿ ಬಾಹುಗಳು ಸಮ, ಅವುಗಳ ನಡುವಿನ ಕೋನವೂ ಸಮ.","s4.asa":"ಎರಡು ಜೋಡಿ ಕೋನಗಳು ಸಮ, ಅವುಗಳ ನಡುವಿನ ಬಾಹುವೂ ಸಮ.","s4.rhs":"ಎರಡರಲ್ಲೂ ಲಂಬಕೋನ, ಸಮ ವಿಕರ್ಣ ಮತ್ತು ಇನ್ನೊಂದು ಸಮ ಬಾಹು ಇವೆ.",
  "s4b":"ನಿಯಮ: {r}","a4":"ಹೌದು, {r} ನಿಯಮದಿಂದ ಸರ್ವಸಮ",
  "c.ext":"C ಯಲ್ಲಿ ಬಾಹ್ಯ ಕೋನ = ∠A + ∠B = {e}°","c.adj":"∠B ಅನ್ನು {B}° ಗೆ ಇಳಿಸಲಾಗಿದೆ",
  "ex.sticks":"🥢 ಮೂರು ಕಡ್ಡಿಗಳು: ತ್ರಿಭುಜ ಮುಚ್ಚುತ್ತದೆಯೇ?",
  "ex.tent":"⛺ ಡೇರೆ (ಎತ್ತರ ರೇಖೆ, ಮಧ್ಯರೇಖೆ)",
  "t2s":"ತ್ರಿಭುಜ ಅಸಮತೆ: ಯಾವುದೇ ಎರಡು ಬಾಹುಗಳ ಮೊತ್ತ ಮೂರನೆಯದಕ್ಕಿಂತ ಹೆಚ್ಚು. ಇಲ್ಲಿ {a} + {b} = {ab} m, {c} m ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಕಡ್ಡಿಗಳು ಮುಚ್ಚುತ್ತವೆ.",
  "t3s":"ಕೇಳಿ: 3, 4, 8 cm ಕಡ್ಡಿಗಳಿಂದ ತ್ರಿಭುಜವಾಗುತ್ತದೆಯೇ? (ಇಲ್ಲ: 3 + 4 < 8, ತುದಿಗಳು ಸೇರುವುದಿಲ್ಲ.) ಮೂರು ಬಾಹುಗಳಿಂದ ಒಂದು ತ್ರಿಭುಜ ಅಥವಾ ಯಾವುದೂ ಇಲ್ಲ.",
  "t4.sticks":"ಎರಡು ಬಾಹುಗಳು ಮತ್ತು ನಡುವಿನದಲ್ಲದ ಕೋನ (ಬಾ.ಬಾ.ಕೋ.) ಯಾವಾಗಲೂ ತ್ರಿಭುಜವನ್ನು ನಿರ್ಧರಿಸುವುದಿಲ್ಲ: ಮೂರನೇ ಬಾಹು ಎರಡು ಕಡೆ ತಿರುಗಬಹುದು.",
  "t2h":"ಡೇರೆಯ ಕಂಬ ಎತ್ತರ ರೇಖೆ: ಪಾದವನ್ನು 90° ನಲ್ಲಿ ಸೇರುತ್ತದೆ, ಎತ್ತರ {h} m. ಮಧ್ಯರೇಖೆ ತುದಿಯಿಂದ ಪಾದದ ಮಧ್ಯಬಿಂದುವಿಗೆ: {m} m.",
  "t3h":"ಕೇಳಿ: ಯಾವ ತ್ರಿಭುಜದಲ್ಲಿ ತುದಿಯಿಂದ ಎತ್ತರ ರೇಖೆ ಮತ್ತು ಮಧ್ಯರೇಖೆ ಒಂದೇ? (ಸಮದ್ವಿಬಾಹು, ತುದಿ ಸಮ ಬಾಹುಗಳ ನಡುವೆ ಇದ್ದಾಗ.)",
  "t4.tent":"ಪ್ರತಿ ತ್ರಿಭುಜಕ್ಕೆ ಮೂರು ಎತ್ತರ ರೇಖೆಗಳು, ಮೂರು ಮಧ್ಯರೇಖೆಗಳು; ಮಧ್ಯರೇಖೆಗಳು ಗುರುತ್ವ ಕೇಂದ್ರದಲ್ಲಿ ಸೇರುತ್ತವೆ.",
  "t5eq":"ಸಮಬಾಹು: ಮೂರೂ ಬಾಹುಗಳು ಸಮ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಕೋನ 60°.",
  "t5iso":"ಸಮದ್ವಿಬಾಹು: ಸಮ ಬಾಹುಗಳ ಎದುರಿನ ಕೋನಗಳು ಸಮ; ವಿಲೋಮವೂ ಸತ್ಯ: ಎರಡು ಕೋನಗಳು ಸಮವಾದರೆ ಅವುಗಳ ಎದುರಿನ ಬಾಹುಗಳು ಸಮ.",
  "t5sca":"ವಿಷಮಬಾಹು: ಎಲ್ಲ ಬಾಹುಗಳು ಬೇರೆ, ಆದ್ದರಿಂದ ಎಲ್ಲ ಕೋನಗಳು ಬೇರೆ; ದೊಡ್ಡ ಕೋನ ಉದ್ದದ ಬಾಹುವಿನ ಎದುರು.",
  "c.alt":"ಎತ್ತರ {h} m",
  "c.med":"ಮಧ್ಯರೇಖೆ {m} m",
  "c.ineq":"ಪ್ರತಿ ಎರಡು ಬಾಹು > ಮೂರನೆಯದು",
  "q5":"{x} cm, {y} cm, {z} cm ಕಡ್ಡಿಗಳಿಂದ ತ್ರಿಭುಜ ಮಾಡಬಹುದೇ?",
  "s5a":"ಚಿಕ್ಕ ಎರಡು ಬಾಹುಗಳನ್ನು ಕೂಡಿಸಿ ಉದ್ದದ್ದರೊಂದಿಗೆ ಹೋಲಿಸಿ",
  "a5y":"ಹೌದು, ತ್ರಿಭುಜವಾಗುತ್ತದೆ",
  "a5n":"ಇಲ್ಲ: ಚಿಕ್ಕ ಎರಡು ಕಡ್ಡಿಗಳು ತುಂಬಾ ಗಿಡ್ಡ",
  "q6":"ತ್ರಿಭುಜ A⁠B⁠C ಯಲ್ಲಿ ∠A = {A}°, AC = {b} cm ಮತ್ತು BC = {a} cm (ಬಾ.ಬಾ.ಕೋ.). ಎಷ್ಟು ಬೇರೆ ತ್ರಿಭುಜಗಳು ಹೊಂದುತ್ತವೆ?",
  "s6a":"C ಇಂದ ಇನ್ನೊಂದು ಬಾಹುವಿಗೆ ಕನಿಷ್ಠ ದೂರ {b} × sin 30° = {h} cm",
  "s6two":"{h} < {a} < {b}: ಬಾಹು BC ಎರಡು ಕಡೆ ತಿರುಗಬಹುದು",
  "s6one":"BC ಇನ್ನೊಂದು ಬಾಹುವನ್ನು ಒಂದೇ ಬಿಂದುವಿನಲ್ಲಿ ಸೇರುತ್ತದೆ",
  "s6none":"{a} < {h}: BC ತಲುಪಲಾಗದಷ್ಟು ಗಿಡ್ಡ",
  "a6":"{n} ತ್ರಿಭುಜ(ಗಳು)"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; trw = route boost; equi = "equilateral" (parse sets 60° and 60°)
kw:{
  en:{law:["triangle","angles of a triangle","angle sum","third angle","exterior angle","congruent","congruence","isosceles","equilateral","scalene"],
    ex:{roof:["roof","roof truss","rafter"],bridge:["bridge","bridge truss"],sandwich:["sandwich","corner to corner"],setsq:["set square","geometry box"],sticks:["sticks", "triangle inequality", "can it close", "three sticks"],tent:["tent", "altitude", "median"]},
    param:{A:["angle"],c:["side"]},
    trw:["angles of a triangle","of a triangle","in a triangle","third angle","congruent","congruence","isosceles","equilateral","scalene","set square","roof truss","bridge truss","triangle inequality","altitude of a triangle","median of a triangle","ssa"],
    equi:["equilateral"]},
  es:{law:["triángulo","ángulos de un triángulo","tercer ángulo","ángulo exterior","congruente","isósceles","equilátero","escaleno"],
    ex:{roof:["tejado","techo","cercha"],bridge:["puente"],sandwich:["sándwich","sandwich","de esquina a esquina"],setsq:["escuadra","cartabón"],sticks:["palitos", "desigualdad triangular"],tent:["tienda de campaña", "altura", "mediana"]},
    param:{A:["ángulo"],c:["lado"]},
    trw:["ángulos de un triángulo","de un triángulo","tercer ángulo","congruente","isósceles","equilátero","escaleno","escuadra","cartabón","cercha","desigualdad triangular"],
    equi:["equilátero"]},
  hi:{law:["त्रिभुज","त्रिभुज के कोण","तीसरा कोण","बहिष्कोण","सर्वांगसम","समद्विबाहु","समबाहु","विषमबाहु"],
    ex:{roof:["छत","ढाँचा","ढांचा"],bridge:["पुल"],sandwich:["सैंडविच"],setsq:["सेट स्क्वायर","सेट-स्क्वायर"],sticks:["डंडियाँ", "त्रिभुज असमिका"],tent:["तंबू", "शीर्षलंब", "माध्यिका"]},
    param:{A:["कोण"],c:["भुजा"]},
    trw:["त्रिभुज के कोण", "त्रिभुजाकार", "तीसरा कोण", "बहिष्कोण", "सर्वांगसम", "समद्विबाहु", "समबाहु", "विषमबाहु", "सेट स्क्वायर", "त्रिभुज असमिका"],
    equi:["समबाहु"]},
  te:{law:["త్రిభుజ","త్రిభుజ కోణాల","మూడవ కోణం","బాహ్య కోణం","సర్వసమాన","సమద్విబాహు","సమబాహు","విషమబాహు"],
    ex:{roof:["పైకప్పు","చట్రం"],bridge:["వంతెన"],sandwich:["శాండ్‌విచ్","శాండ్విచ్"],setsq:["సెట్ స్క్వేర్"],sticks:["పుల్లలు", "త్రిభుజ అసమానత"],tent:["గుడారం", "ఉన్నతి", "మధ్యగత రేఖ"]},
    param:{A:["కోణం"],c:["భుజం"]},
    trw:["త్రిభుజ కోణాల", "మూడవ కోణం", "సర్వసమాన", "సమద్విబాహు", "సమబాహు", "విషమబాహు", "సెట్ స్క్వేర్", "త్రిభుజ అసమానత"],
    equi:["సమబాహు"]},
  ta:{law:["முக்கோண","முக்கோணத்தின் கோண","மூன்றாவது கோணம்","வெளிக்கோணம்","சர்வசம","இருசமபக்க","சமபக்க","அசமபக்க"],
    ex:{roof:["கூரை"],bridge:["பால"],sandwich:["சாண்ட்விச்"],setsq:["மூலைமட்டம்"],sticks:["குச்சிகள்", "முக்கோணச் சமனின்மை"],tent:["கூடாரம்", "குத்துயரம்", "நடுக்கோடு"]},
    param:{A:["கோணம்"],c:["பக்கம்"]},
    trw:["முக்கோணத்தின் கோண", "இரு முக்கோண", "மூன்றாவது கோணம்", "சர்வசம", "இருசமபக்க", "சமபக்க முக்கோண", "அசமபக்க", "மூலைமட்டம்", "முக்கோணச் சமனின்மை"],
    equi:["சமபக்க முக்கோண"]},
  kn:{law:["ತ್ರಿಭುಜ","ತ್ರಿಭುಜದ ಕೋನ","ಮೂರನೇ ಕೋನ","ಬಾಹ್ಯ ಕೋನ","ಸರ್ವಸಮ","ಸಮದ್ವಿಬಾಹು","ಸಮಬಾಹು","ವಿಷಮಬಾಹು"],
    ex:{roof:["ಛಾವಣಿ","ಚಾವಣಿ"],bridge:["ಸೇತುವೆ"],sandwich:["ಸ್ಯಾಂಡ್‌ವಿಚ್"],setsq:["ಸೆಟ್ ಸ್ಕ್ವೇರ್"],sticks:["ಕಡ್ಡಿಗಳು", "ತ್ರಿಭುಜ ಅಸಮತೆ"],tent:["ಡೇರೆ", "ಎತ್ತರ ರೇಖೆ", "ಮಧ್ಯರೇಖೆ"]},
    param:{A:["ಕೋನ"],c:["ಬಾಹು"]},
    trw:["ತ್ರಿಭುಜದ ಕೋನ", "ತ್ರಿಭುಜಾಕಾರ", "ಮೂರನೇ ಕೋನ", "ಸರ್ವಸಮ", "ಸಮದ್ವಿಬಾಹು", "ಸಮಬಾಹು", "ವಿಷಮಬಾಹು", "ಸೆಟ್ ಸ್ಕ್ವೇರ್", "ತ್ರಿಭುಜ ಅಸಮತೆ"],
    equi:["ಸಮಬಾಹು"]}
}
});
})(window.TB);
