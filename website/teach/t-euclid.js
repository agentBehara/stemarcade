// Euclid's Geometry: Axioms, Postulates, Propositions & Converses — STEM Arcade Teacher Board topic. One file = one topic: scene,
// numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='euclid', tx=TB.tr(ID);
TB.topic({
id:ID, subj:'math', ord:134, short:"P ⇒ Q,  Q ⇒ P ?",
hint:["length","angle"],
formula:'P ⇒ Q  ≠  Q ⇒ P',
route:[{kw:'eb',s:26}],   // Euclid / postulate / counterexample words beat matrix-inverse words (ವಿಲೋಮ = inverse and converse)
params:{ d:{l:'p.d',u:'m',min:0.5,max:50,step:0.5,kind:'length'}, ang:{l:'p.ang',u:'°',min:20,max:160,step:1,kind:'angle'}, tilt:{l:'p.tilt',u:'°',min:-30,max:30,step:1} },
examples:[
  {id:'roads',set:{d:12,ang:70,tilt:0}},
  {id:'goat',set:{d:5,ang:70,tilt:0}},
  {id:'rails',set:{d:10,ang:70,tilt:-8}},
  {id:'converse',set:{d:2,ang:60,tilt:0}},
  {id:'ribbons',set:{d:1.5,ang:70,tilt:0}}
],
calc(p){ const d=Math.max(+p.d||1,0.01), ang=clamp(+p.ang||90,1,179), tilt=clamp(+p.tilt||0,-89,89), b=180-ang+tilt, sum=ang+b;
  return {d,ang,tilt,b,sum,side:Math.abs(tilt)<0.5?0:tilt<0?1:-1,sq:Math.abs(ang-90)<0.5,C:2*Math.PI*d,A:Math.PI*d*d}; },
vals(p,r,ex){ const M=v=>fmt(v)+' m', A=v=>fmt(v,1)+'°';
  if(ex.id==='roads') return [['AB',M(r.d)],[tx('v.lines'),'1'],['AC = AB + BC',M(r.d*1.5)]];
  if(ex.id==='goat') return [[tx('v.rope'),M(r.d)],[tx('v.circ'),M(r.C)],[tx('v.area'),fmt(r.A)+' m²']];
  if(ex.id==='rails') return [[tx('v.a1'),A(r.ang)],[tx('v.a2'),A(r.b)],[tx('v.sum'),A(r.sum)],[tx('v.meet'),tx(r.side===0?'c.never':r.side>0?'c.right':'c.left')]];
  if(ex.id==='converse') return [[tx('v.sides'),M(r.d)],[tx('v.ang'),A(r.ang)],['P ⇒ Q','✓'],['Q ⇒ P',r.sq?'✓':'✗']];
  return [['A = B',M(r.d)],['B = C',M(r.d)],['A = C',M(r.d)],[tx('v.part'),M(r.d*0.4)+' < '+M(r.d)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], d=fmt(r.d), id=ex.id, A=v=>fmt(v,1)+'°', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(id==='roads'){ out.push(S('roads1',{d}), S('roads2'), S('roads3'), S('roads4',{c:fmt(r.d*1.5)}), S('roads5')); return out; }
  if(id==='goat'){ out.push(S('goat1',{d}), S('goat2'), S('goat3',{d,C:fmt(r.C)}), S('goat4',{d,A:fmt(r.A)}), S('goat5')); return out; }
  if(id==='rails'){ const v={a:A(r.ang),b:A(r.b),s:A(r.sum)};
    out.push(S('rails1',v), S('rails2'), S('rails3',v));
    out.push(r.side===0?S('railsPar'):S('rails'+(r.sum<180?'Less':'More')+(r.side>0?'R':'L')));
    out.push(S('rails5')); return out; }
  if(id==='converse'){ out.push(S('conv1',{d,a:A(r.ang)}), S('conv2'));
    out.push(r.sq?S('convSq'):S('convRh',{a:A(r.ang)}));
    out.push(S(r.sq?'cexSq':'cexRh'));
    out.push(S('conv5')); return out; }
  out.push(S('rib1',{d}), S('rib2'), S('rib3',{d}), S('rib4',{d,k:fmt(r.d*0.4)}), S('rib5')); return out; },
talk(p,r,ex){ const o={d:fmt(r.d),e:fmt(r.d/2),f:fmt(r.d*1.5),a:fmt(r.ang,1),b:fmt(r.b,1),s:fmt(r.sum,1),C:fmt(r.C),k:fmt(r.d*0.4)};
  if(ex.id==='roads') return [tx('t1.roads',o),tx('t2.roads'),tx('t.def'),tx('t.euclid')];
  if(ex.id==='goat') return [tx('t1.goat',o),tx('t2.goat'),tx('t3.goat'),tx('t.euclid')];
  if(ex.id==='rails') return [tx(r.side===0?'t1.par':'t1.rails',o),tx('t2.rails'),tx('t3.rails'),tx('t4.rails')];
  if(ex.id==='converse') return [tx('t1.conv',o),tx(r.sq?'t2.sq':'t2.conv',o),tx('t3.conv'),tx('t4.conv')];
  return [tx('t1.rib',o),tx('t2.rib',o),tx('t3.rib'),tx('t.euclid')]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, ph=fin?1:(t%8)/8, k=fin?1:clamp(ph/0.6,0,1); sky(c,W,H);
  if(ex.id==='roads'){ c.fillStyle='#7cb342'; c.fillRect(0,300,W,H-300);
    const A=[220,330], B=[600,260], dx=B[0]-A[0], dy=B[1]-A[1];
    // many curved paths, one straight road
    c.setLineDash([5,6]); c.strokeStyle=THEME.muted; c.lineWidth=2; [-120,-60,70,130].forEach(h=>{ c.beginPath(); c.moveTo(...A); c.quadraticCurveTo((A[0]+B[0])/2,(A[1]+B[1])/2+h,B[0],B[1]); c.stroke(); }); c.setLineDash([]);
    const e=clamp(k*1.4-0.3,0,1)*1.6; c.strokeStyle='#8d6e63'; c.lineWidth=10; c.beginPath(); c.moveTo(A[0]-dx*e*0.45,A[1]-dy*e*0.45); c.lineTo(B[0]+dx*e*0.45,B[1]+dy*e*0.45); c.stroke();
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke();
    [[A,'A'],[B,'B']].forEach(([P,L])=>{ c.fillStyle='#ffcc80'; c.fillRect(P[0]-18,P[1]-30,36,24); c.fillStyle='#d84315'; c.beginPath(); c.moveTo(P[0]-22,P[1]-30); c.lineTo(P[0],P[1]-48); c.lineTo(P[0]+22,P[1]-30); c.fill(); label(c,L,P[0],P[1]+18,THEME.ink,15); });
    const C=[B[0]+dx*0.5,B[1]+dy*0.5]; c.fillStyle=THEME.vel; c.beginPath(); c.arc(C[0],C[1],7,0,7); c.fill(); label(c,'C',C[0],C[1]+22,THEME.vel,14);
    label(c,'AB = '+fmt(r.d)+' m',(A[0]+B[0])/2,(A[1]+B[1])/2-26,THEME.gold,15);
    readout(c,[tx('c.p1'),tx('c.p2'),'AC = AB + BC = '+fmt(r.d*1.5)+' m'],W-370,24);
  } else if(ex.id==='goat'){ c.fillStyle='#9ccc65'; c.fillRect(0,0,W,H); const O=[340,280], R=200, a=fin?0.8:t*0.9;
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.setLineDash([8,6]); c.beginPath(); c.arc(O[0],O[1],R,0,fin?7:Math.min(7,a)); c.stroke(); c.setLineDash([]);
    const G=[O[0]+R*Math.cos(a),O[1]+R*Math.sin(a)]; c.strokeStyle='#6d4c41'; c.lineWidth=3; c.beginPath(); c.moveTo(...O); c.lineTo(...G); c.stroke();
    c.fillStyle='#6d4c41'; c.fillRect(O[0]-5,O[1]-30,10,32); c.font='40px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🐐',G[0],G[1]);
    label(c,'r = '+fmt(r.d)+' m',(O[0]+G[0])/2,(O[1]+G[1])/2-20,THEME.force,15);
    readout(c,[tx('c.p3'),'C = 2πr = '+fmt(r.C)+' m','A = πr² = '+fmt(r.A)+' m²'],W-340,24);
  } else if(ex.id==='rails'){ const y1=170, y2=380, x1=330, x2=x1+(y2-y1)/Math.tan(75*RAD);
    c.fillStyle='#a1887f'; c.fillRect(0,y1-4,W,8);
    // line 2 through (x2,y2) turned by tilt
    const tt=r.tilt*RAD*k; c.save(); c.translate(x2,y2); c.rotate(tt); c.fillStyle='#a1887f'; c.fillRect(-1200,-4,2400,8); c.restore();
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(x1-(y1-60)/Math.tan(75*RAD),60); c.lineTo(x2+(500-y2)/Math.tan(75*RAD),500); c.stroke();
    label(c,fmt(r.ang,1)+'°',x1+46,y1+28,THEME.force,16); label(c,fmt(r.b,1)+'°',x2+48,y2-28,THEME.vel,16);
    label(c,'ℓ₁',40,y1-22,THEME.ink,15); label(c,'ℓ₂',40,y2+24,THEME.ink,15);
    if(r.side!==0&&k>=1){ const s=Math.tan(r.tilt*RAD), xm=x2+(y1-y2)/s; if(xm>0&&xm<W){ c.fillStyle=THEME.gold; c.beginPath(); c.arc(xm,y1,9,0,7); c.fill(); label(c,tx('c.meet'),xm,y1-30,THEME.gold,15); }
      else arrow(c,r.side>0?W-120:120,(y1+y2)/2,r.side>0?W-30:30,(y1+y2)/2,THEME.gold,tx('c.meet')); }
    readout(c,[fmt(r.ang,1)+'° + '+fmt(r.b,1)+'° = '+fmt(r.sum,1)+'°',tx(r.side===0?'c.par':r.side>0?'c.right':'c.left')],W-360,24);
  } else if(ex.id==='converse'){ const s=170, a=r.ang*RAD*(0.3+0.7*k)+(1-(0.3+0.7*k))*Math.PI/2, ox=250, oy=420;
    const P=[[ox,oy],[ox+s,oy],[ox+s+s*Math.cos(a),oy-s*Math.sin(a)],[ox+s*Math.cos(a),oy-s*Math.sin(a)]];
    c.fillStyle='#4fc3f7'; c.globalAlpha=0.4; c.beginPath(); P.forEach((Q,i)=>i?c.lineTo(...Q):c.moveTo(...Q)); c.closePath(); c.fill(); c.globalAlpha=1;
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.stroke();
    P.forEach((Q,i)=>{ const R2=P[(i+1)%4], m=[(Q[0]+R2[0])/2,(Q[1]+R2[1])/2], nx=-(R2[1]-Q[1]), ny=R2[0]-Q[0], L=Math.hypot(nx,ny)||1; c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(m[0]-nx/L*8+(R2[0]-Q[0])/L*0,m[1]-ny/L*8); c.lineTo(m[0]+nx/L*8,m[1]+ny/L*8); c.stroke(); });
    label(c,fmt(r.ang,1)+'°',ox+48,oy-22,THEME.force,15); label(c,fmt(r.d)+' m',ox+s/2,oy+24,THEME.muted,14);
    label(c,'P ⇒ Q  ✓',W-200,300,THEME.good,22); label(c,'Q ⇒ P  '+(r.sq?'✓':'✗'),W-200,350,r.sq?THEME.good:THEME.force,22);
    readout(c,['P: '+tx('c.P'),'Q: '+tx('c.Q'),r.sq?tx('c.sq'):tx('c.counter')],W-430,24);
  } else { const L=Math.min(560,60+r.d*60), x0=120, cols=['#ef5350','#42a5f5','#66bb6a'], f=k;
    ['A','B','C'].forEach((n,i)=>{ const y=170+i*80, len=i===0?L:L*Math.min(1,f*1.2); c.fillStyle=cols[i]; c.fillRect(x0,y,len,24); label(c,n,x0-30,y+12,THEME.ink,16); });
    c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([5,5]); c.beginPath(); c.moveTo(x0+L,140); c.lineTo(x0+L,420); c.stroke(); c.setLineDash([]);
    const part=L*0.4; c.fillStyle='#ffca28'; c.fillRect(x0,430,part,20); c.fillStyle='#8d6e63'; c.fillRect(x0+part+8,430,L-part,20);
    label(c,fmt(r.d*0.4)+' m < '+fmt(r.d)+' m',x0+L/2,480,THEME.muted,14);
    readout(c,['A = B, B = C  ⇒  A = C',tx('c.whole')],W-380,24);
  } },
problems(p,r,ex){ const F=v=>fmt(v); let cur;
  if(ex.id==='roads') cur={from:true,q:tx('q1.roads',{d:F(r.d),e:F(r.d/2)}),steps:[tx('s.whole'),`AC = ${F(r.d)} + ${F(r.d/2)}`],ans:`AC = ${F(r.d*1.5)} m`};
  else if(ex.id==='goat') cur={from:true,q:tx('q1.goat',{d:F(r.d)}),steps:[tx('s.p3'),`C = 2π × ${F(r.d)}`],ans:`${F(r.d)} m, ${F(r.C)} m`};
  else if(ex.id==='rails') cur={from:true,q:tx('q1.rails',{a:fmt(r.ang,1),b:fmt(r.b,1)}),steps:[tx('s.p5'),`${fmt(r.ang,1)}° + ${fmt(r.b,1)}° = ${fmt(r.sum,1)}°`],ans:tx(r.side===0?'c.par':r.side>0?'c.right':'c.left')};
  else if(ex.id==='converse') cur={from:true,q:tx('q1.conv',{d:F(r.d),a:fmt(r.ang,1)}),steps:[tx('s.conv1'),tx(r.sq?'s.conv2':'s.conv3')],ans:tx(r.sq?'a.yes':'a.no')};
  else cur={from:true,q:tx('q1.rib',{d:F(r.d)}),steps:[tx('s.ax1'),'A = B, B = C ⇒ A = C'],ans:`C = ${F(r.d)} m`};
  const S=pick([1,2,3]); const q2={q:tx('q2',{s:tx('st'+S)}),steps:[tx('s2a'),tx('cv'+S)],ans:tx('av'+S)};
  const a3=rint(60,120), b3=pick([180-a3,180-a3-5,180-a3+6]), sm=a3+b3;
  const q3={q:tx('q3',{a:a3,b:b3}),steps:[tx('s.p5'),`${a3}° + ${b3}° = ${sm}°`],ans:tx(sm===180?'c.par':sm<180?'a3s':'a3o')};
  const n4=pick([1,2,3]); const q4={q:tx('q4.'+n4),steps:[tx('s4.'+n4),tx('s4b')],ans:tx('a4.'+n4)};
  const c5=pick([1,2,3]); const q5={q:tx('q5',{s:tx('cl'+c5)}),steps:[tx('s5a'),tx('ce'+c5)],ans:tx('ca'+c5)};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const L=nums.filter(n=>n.kind==='length'), A=nums.filter(n=>n.kind==='angle');
  if(L[0]) setP('d',L[0].v*(L[0].f||1)); if(A[0]) setP('ang',A[0].v);
  if(x.ex.id==='rails'&&A[1]) setP('tilt',clamp(A[0].v+A[1].v-180,-30,30)); },
tests:[
  ["en","euclid's postulate: one straight road through two villages 12 m apart","roads",{"d":12}],
  ["en","euclid's third postulate: a goat tied with a 5 m rope draws a circle","goat",{"d":5}],
  ["en","euclid's fifth postulate: railway tracks, interior angles 70° and 102°","rails",{"ang":70,"tilt":-8}],
  ["en","proposition and its converse: a rhombus with sides 2 m and angle 60° is a counterexample","converse",{"d":2,"ang":60}],
  ["en","euclid's axioms: ribbons equal to the same thing are equal, 1.5 m","ribbons",{"d":1.5}],
  ["es","quinto postulado de euclides: vías del tren, ángulos interiores 70° y 102°","rails",{"ang":70,"tilt":-8}],
  ["es","proposición y su recíproco: un rombo de lado 2 m como contraejemplo","converse",{"d":2}],
  ["hi","यूक्लिड की अभिधारणा: रस्सी 5 m से बँधी बकरी वृत्त बनाती है","goat",{"d":5}],
  ["te","యూక్లిడ్ స్వీకృతం: రెండు గ్రామాల గుండా ఒకే సరళ రోడ్డు, 12 m","roads",{"d":12}],
  ["ta","யூக்ளிடின் அடிக்கோள்கள்: ஒரே பொருளுக்குச் சமமானவை சமம், நாடா 1.5 m","ribbons",{"d":1.5}],
  ["kn","ಪ್ರತಿಜ್ಞೆ ಮತ್ತು ಅದರ ವಿಲೋಮ: ವಜ್ರಾಕೃತಿ ಪ್ರತಿ ಉದಾಹರಣೆ, ಕೋನ 60°","converse",{"ang":60}]
],
i18n:{
 en:{
  "sw.roads1":"Two villages, A and B, are {d} m (metres) apart. How many straight roads can join them?","sw.roads2":"Euclid built geometry from a few starting rules everyone accepts, called <b>postulates</b>. Everything else is proved from them, step by step.","sw.roads3":"Rule 1: through two points there is <b>exactly one</b> straight line. The dashed paths also join A and B, but they bend, and they are longer.","sw.roads4":"Rule 2: a straight line can be made as long as we like. Going on half as far again past B reaches C, {c} m from A.","sw.roads5":"Try it: change the distance. There is still only one straight road.","sw.goat1":"A goat is tied to a post with a rope {d} m (metres) long. Walking with the rope tight, it traces a circle.","sw.goat2":"Euclid's rule 3 (a <b>postulate</b>: a starting rule accepted without proof): you can draw a circle with any centre and any radius (the distance from the centre to the edge).","sw.goat3":"The rope is the radius. The walk around is 2 × π × {d} ≈ <b>{C} m</b> (π ≈ 3.14).","sw.goat4":"The grass it can reach is the disc inside: π × {d} × {d} ≈ <b>{A} m²</b> (square metres).","sw.goat5":"Try it: double the rope. The walk doubles, but the grass area becomes four times as big.","sw.rails1":"Two railway lines cross a sleeper. The inside angles on one side are {a} and {b} (degrees).","sw.rails2":"Euclid's rule 5 (the <b>parallel postulate</b>): if the two inside angles on one side add up to less than 180°, the lines meet on that side.","sw.rails3":"{a} + {b} = <b>{s}</b>.","sw.railsPar":"Exactly 180°: the lines <b>never meet</b>. They are parallel, like safe railway tracks.","sw.railsLessR":"That is less than 180°. The lines lean together and <b>meet on the right</b>. Rails like that would cause a crash.","sw.railsLessL":"That is less than 180°. The lines lean together and <b>meet on the left</b>. Rails like that would cause a crash.","sw.railsMoreR":"That is more than 180°, so on the other side the angles add to less. The lines lean together and <b>meet on the right</b>. Rails like that would cause a crash.","sw.railsMoreL":"That is more than 180°, so on the other side the angles add to less. The lines lean together and <b>meet on the left</b>. Rails like that would cause a crash.","sw.rails5":"Try it: set the turn of the second line to 0. The angles add up to 180° and the lines become parallel.","sw.conv1":"A shape has four sides, each {d} m (metres) long, and a corner angle of {a}.","sw.conv2":"\"If it is a square, then its four sides are equal\" is true. Its <b>converse</b> swaps the two parts: \"if the four sides are equal, then it is a square\". A converse must be checked on its own.","sw.convSq":"At 90° this shape is a square, so here the converse looks true.","sw.convRh":"Here the four sides are equal, but the angle is {a}, not 90°: it is a rhombus (a pushed-over square), not a square.","sw.cexSq":"One example that breaks a rule is a <b>counterexample</b>. Any other angle gives one, so the converse is <b>false</b>.","sw.cexRh":"One example that breaks a rule is a <b>counterexample</b>. This shape is one, so the converse is <b>false</b>.","sw.conv5":"Try it: set the angle to 90°. Then change it again: every other angle gives a counterexample.","sw.rib1":"Ribbon A is as long as ribbon B, and B is as long as C: each is {d} m (metres).","sw.rib2":"Euclid also used a few common-sense rules called <b>axioms</b>, true in all of maths, not just geometry.","sw.rib3":"Things equal to the same thing are equal to each other: A = B and B = C, so <b>A = C</b> = {d} m.","sw.rib4":"The whole is bigger than a part: a {k} m piece cut from it is shorter than the {d} m ribbon.","sw.rib5":"Try it: change the length. All three ribbons stay equal, and every piece stays shorter than its ribbon.",
  "name":"Euclid's Geometry: Axioms, Postulates & Converses",
  "fsub":"definitions → axioms and postulates → propositions proved step by step · a converse swaps 'if' and 'then' · one counterexample disproves a claim",
  "idea":"Euclid built geometry from a few statements accepted without proof; everything else is proved from them, and a statement's converse must be proved separately.",
  "p.d":"length d","p.ang":"angle","p.tilt":"turn of the second line",
  "ex.roads":"🏘️ One road through two villages","ex.goat":"🐐 A goat on a rope: circle postulate","ex.rails":"🚆 Railway tracks: fifth postulate","ex.converse":"🔷 Converse and counterexample","ex.ribbons":"🎀 Equal ribbons: Euclid's axioms",
  "v.lines":"straight lines through A and B","v.rope":"rope (radius)","v.circ":"circle walked","v.area":"grazing area","v.a1":"interior angle on ℓ₁","v.a2":"interior angle on ℓ₂","v.sum":"sum","v.meet":"lines meet",
  "v.sides":"each side","v.ang":"angle","v.part":"part < whole",
  "t1.roads":"Postulate 1: exactly one straight line passes through two points A and B ({d} m apart). Postulate 2: it can be extended as far as we like.",
  "t2.roads":"The dashed paths also join A and B, but only one of them is straight, and it is the shortest.",
  "t.def":"Definitions: a segment has two ends; a ray has one end; an angle is two rays from one point; perpendicular lines meet at 90°; parallel lines in a plane never meet; a circle is all points at one distance from a centre.",
  "t.euclid":"Euclid's 'Elements' (about 300 BCE) started with 23 definitions, 5 postulates and 5 common notions and proved 465 propositions from them.",
  "t1.goat":"Postulate 3: a circle can be drawn with any centre and any radius. The rope ({d} m) is the radius; the goat walks a circle {C} m long.",
  "t2.goat":"Postulate 4: all right angles are equal to one another: a set square fits every corner of a rectangle.",
  "t3.goat":"Ask: is the grazing area a circle or a disc? (The boundary is the circle; the grass eaten is the disc inside it.)",
  "t1.rails":"Interior angles on the same side add to {s}°, less than 180° on one side: Postulate 5 says the lines meet on that side.",
  "t1.par":"Interior angles {a}° + {b}° = 180°: the lines never meet. They are parallel, like rails.",
  "t2.rails":"Playfair's form: through a point not on a line there is exactly one line parallel to it.",
  "t3.rails":"For 2,000 years people tried to prove Postulate 5 from the other four. They failed: on a sphere there are no parallels at all (non-Euclidean geometry).",
  "t4.rails":"Ask: two angles on one side are 88° and 92°. Are the rails parallel? (Yes: 88 + 92 = 180.)",
  "t1.conv":"P: 'the quadrilateral is a square'. Q: 'its four sides are equal'. If P then Q is true. The converse, if Q then P, swaps them.",
  "t2.conv":"Here all four sides are {d} m but the angle is {a}°: a rhombus. One counterexample shows the converse is false.",
  "t2.sq":"At 90° this rhombus is a square, but one counterexample at any other angle is enough to make the converse false.",
  "t3.conv":"Some converses are true: if a triangle's sides satisfy a² + b² = c², it is right-angled (converse of Pythagoras).",
  "t4.conv":"Ask: 'If it is raining, the ground is wet.' Is the converse true? (No: a sprinkler can wet the ground.)",
  "t1.rib":"Ribbon A = ribbon B = {d} m and B = C, so A = C: things equal to the same thing are equal to one another.",
  "t2.rib":"The whole is greater than the part: a {k} m piece is shorter than the {d} m ribbon it was cut from.",
  "t3.rib":"Other axioms: equals added to equals give equals; equals taken from equals leave equals; things that coincide are equal.",
  "q1.roads":"On the board: A, B, C are on one straight line in that order. AB = {d} m and BC = {e} m. Find AC.","s.whole":"The whole equals the sum of its parts: AC = AB + BC",
  "q1.goat":"On the board: a goat is tied with a {d} m rope. How far from the post can it graze, and how long is the circle it walks?","s.p3":"Postulate 3: the rope is the radius of a circle",
  "q1.rails":"On the board: a line crosses two lines. Interior angles on one side are {a}° and {b}°. Do the lines meet?","s.p5":"Postulate 5: if the interior angles on one side add to less than 180°, the lines meet on that side",
  "q1.conv":"On the board: a quadrilateral has four sides of {d} m and an angle of {a}°. Is it a square?","s.conv1":"Equal sides alone do not make a square","s.conv2":"The angle is 90°, so it is a square","s.conv3":"The angle is not 90°: it is a rhombus",
  "a.yes":"Yes","a.no":"No: a rhombus (counterexample)",
  "q1.rib":"On the board: ribbon A = ribbon B, ribbon B = ribbon C, and A is {d} m. How long is C? Which axiom?","s.ax1":"Things equal to the same thing are equal to one another",
  "q2":"Write the converse and say whether it is true: '{s}'","s2a":"Swap the 'if' part and the 'then' part",
  "st1":"If two angles are vertically opposite, they are equal.","cv1":"If two angles are equal, they are vertically opposite.","av1":"False: two equal angles can be far apart",
  "st2":"If a triangle has three equal sides, it has three equal angles.","cv2":"If a triangle has three equal angles, it has three equal sides.","av2":"True",
  "st3":"If a number is divisible by 6, it is divisible by 3.","cv3":"If a number is divisible by 3, it is divisible by 6.","av3":"False: 9 is divisible by 3 but not by 6",
  "q3":"A line crosses two lines. The interior angles on one side are {a}° and {b}°. Are the lines parallel?","a3s":"No: they meet on this side","a3o":"No: they meet on the other side",
  "q4.1":"How many lines can pass through one given point?","s4.1":"Turn a ruler about the point","a4.1":"Infinitely many",
  "q4.2":"How many straight lines can pass through two different points?","s4.2":"Postulate 1","a4.2":"Exactly one",
  "q4.3":"In how many points can two different straight lines meet?","s4.3":"If they met in two points, two lines would pass through those two points","a4.3":"At most one",
  "s4b":"Think of the postulates, not of a drawing",
  "q5":"Find a counterexample: '{s}'","s5a":"One example where the claim fails is enough",
  "cl1":"Every prime number is odd.","ce1":"2 is prime and even","ca1":"2",
  "cl2":"A quadrilateral with equal diagonals is a square.","ce2":"A rectangle that is not a square has equal diagonals","ca2":"A 4 cm × 6 cm rectangle",
  "cl3":"The square of a number is always bigger than the number.","ce3":"0.5² = 0.25, which is smaller","ca3":"0.5 (or 1, or 0)",
  "c.p1":"one line through A and B","c.p2":"it can be extended","c.p3":"any centre, any radius","c.meet":"meet","c.never":"never","c.right":"on the right","c.left":"on the left","c.par":"parallel: never meet",
  "c.P":"square","c.Q":"4 equal sides","c.counter":"counterexample: rhombus","c.sq":"this one is a square","c.whole":"whole > part"
 },
 es:{
  "sw.roads1":"Dos pueblos, A y B, están a {d} m (metros) de distancia. ¿Cuántos caminos rectos pueden unirlos?","sw.roads2":"Euclides construyó la geometría a partir de unas pocas reglas de partida que todos aceptan, llamadas <b>postulados</b>. Todo lo demás se demuestra a partir de ellas, paso a paso.","sw.roads3":"Regla 1: por dos puntos pasa <b>exactamente una</b> recta. Los caminos discontinuos también unen A y B, pero se curvan y son más largos.","sw.roads4":"Regla 2: una recta se puede alargar tanto como queramos. Si seguimos la mitad de la distancia más allá de B, llegamos a C, a {c} m de A.","sw.roads5":"Pruébalo: cambia la distancia. Sigue habiendo un solo camino recto.","sw.goat1":"Una cabra está atada a un poste con una cuerda de {d} m (metros). Si camina con la cuerda tensa, dibuja un círculo.","sw.goat2":"Regla 3 de Euclides (un <b>postulado</b>: una regla de partida aceptada sin demostración): se puede dibujar un círculo con cualquier centro y cualquier radio (la distancia del centro al borde).","sw.goat3":"La cuerda es el radio. La vuelta completa mide 2 × π × {d} ≈ <b>{C} m</b> (π ≈ 3.14).","sw.goat4":"La hierba que alcanza es el círculo de dentro: π × {d} × {d} ≈ <b>{A} m²</b> (metros cuadrados).","sw.goat5":"Pruébalo: duplica la cuerda. La vuelta se duplica, pero el área de hierba se hace cuatro veces mayor.","sw.rails1":"Dos rieles cruzan una traviesa. Los ángulos interiores de un lado miden {a} y {b} (grados).","sw.rails2":"Regla 5 de Euclides (el <b>postulado de las paralelas</b>): si los dos ángulos interiores de un lado suman menos de 180°, las rectas se cortan por ese lado.","sw.rails3":"{a} + {b} = <b>{s}</b>.","sw.railsPar":"Exactamente 180°: las rectas <b>nunca se cortan</b>. Son paralelas, como unas vías de tren seguras.","sw.railsLessR":"Eso es menos de 180°. Las rectas se inclinan una hacia la otra y <b>se cortan por la derecha</b>. Unos rieles así provocarían un accidente.","sw.railsLessL":"Eso es menos de 180°. Las rectas se inclinan una hacia la otra y <b>se cortan por la izquierda</b>. Unos rieles así provocarían un accidente.","sw.railsMoreR":"Eso es más de 180°, así que por el otro lado los ángulos suman menos. Las rectas se inclinan una hacia la otra y <b>se cortan por la derecha</b>. Unos rieles así provocarían un accidente.","sw.railsMoreL":"Eso es más de 180°, así que por el otro lado los ángulos suman menos. Las rectas se inclinan una hacia la otra y <b>se cortan por la izquierda</b>. Unos rieles así provocarían un accidente.","sw.rails5":"Pruébalo: pon el giro de la segunda recta en 0. Los ángulos suman 180° y las rectas se vuelven paralelas.","sw.conv1":"Una figura tiene cuatro lados de {d} m (metros) cada uno y un ángulo en la esquina de {a}.","sw.conv2":"\"Si es un cuadrado, entonces sus cuatro lados son iguales\" es verdad. Su <b>recíproco</b> intercambia las dos partes: \"si los cuatro lados son iguales, entonces es un cuadrado\". Un recíproco hay que comprobarlo por separado.","sw.convSq":"A 90° esta figura es un cuadrado, así que aquí el recíproco parece verdadero.","sw.convRh":"Aquí los cuatro lados son iguales, pero el ángulo es {a}, no 90°: es un rombo (un cuadrado empujado de lado), no un cuadrado.","sw.cexSq":"Un ejemplo que rompe una regla es un <b>contraejemplo</b>. Cualquier otro ángulo da uno, así que el recíproco es <b>falso</b>.","sw.cexRh":"Un ejemplo que rompe una regla es un <b>contraejemplo</b>. Esta figura es uno, así que el recíproco es <b>falso</b>.","sw.conv5":"Pruébalo: pon el ángulo en 90°. Luego cámbialo otra vez: cualquier otro ángulo da un contraejemplo.","sw.rib1":"La cinta A es tan larga como la B, y la B tan larga como la C: cada una mide {d} m (metros).","sw.rib2":"Euclides también usó unas pocas reglas de sentido común llamadas <b>axiomas</b>, verdaderas en todas las matemáticas, no solo en geometría.","sw.rib3":"Las cosas iguales a una misma cosa son iguales entre sí: A = B y B = C, así que <b>A = C</b> = {d} m.","sw.rib4":"El todo es mayor que una parte: un trozo de {k} m cortado de ella es más corto que la cinta de {d} m.","sw.rib5":"Pruébalo: cambia la longitud. Las tres cintas siguen siendo iguales, y cada trozo sigue siendo más corto que su cinta.",
  "name":"Geometría de Euclides: axiomas, postulados y recíprocos",
  "fsub":"definiciones → axiomas y postulados → proposiciones demostradas paso a paso · el recíproco intercambia «si» y «entonces» · un contraejemplo refuta una afirmación",
  "idea":"Euclides construyó la geometría a partir de unas pocas afirmaciones aceptadas sin demostración; todo lo demás se demuestra con ellas, y el recíproco de un enunciado debe demostrarse aparte.",
  "p.d":"longitud d","p.ang":"ángulo","p.tilt":"giro de la segunda recta",
  "ex.roads":"🏘️ Un camino por dos pueblos","ex.goat":"🐐 Cabra atada: postulado del círculo","ex.rails":"🚆 Vías del tren: quinto postulado","ex.converse":"🔷 Recíproco y contraejemplo","ex.ribbons":"🎀 Cintas iguales: axiomas de Euclides",
  "v.lines":"rectas por A y B","v.rope":"cuerda (radio)","v.circ":"círculo recorrido","v.area":"área de pasto","v.a1":"ángulo interior en ℓ₁","v.a2":"ángulo interior en ℓ₂","v.sum":"suma","v.meet":"las rectas se cortan",
  "v.sides":"cada lado","v.ang":"ángulo","v.part":"parte < todo",
  "t1.roads":"Postulado 1: por dos puntos A y B ({d} m de distancia) pasa exactamente una recta. Postulado 2: se puede prolongar tanto como queramos.",
  "t2.roads":"Los caminos punteados también unen A y B, pero solo uno es recto, y es el más corto.",
  "t.def":"Definiciones: un segmento tiene dos extremos; una semirrecta, uno; un ángulo son dos semirrectas desde un punto; las perpendiculares se cortan a 90°; las paralelas de un plano nunca se cortan; una circunferencia son los puntos a una misma distancia de un centro.",
  "t.euclid":"Los «Elementos» de Euclides (hacia el 300 a. C.) empezaban con 23 definiciones, 5 postulados y 5 nociones comunes, y demostraban 465 proposiciones.",
  "t1.goat":"Postulado 3: se puede trazar un círculo con cualquier centro y cualquier radio. La cuerda ({d} m) es el radio; la cabra recorre un círculo de {C} m.",
  "t2.goat":"Postulado 4: todos los ángulos rectos son iguales: una escuadra encaja en cada esquina de un rectángulo.",
  "t3.goat":"Pregunta: ¿el área de pasto es una circunferencia o un círculo? (El borde es la circunferencia; la hierba comida es el círculo de dentro.)",
  "t1.rails":"Los ángulos interiores de un mismo lado suman {s}°, menos de 180° de un lado: el postulado 5 dice que las rectas se cortan de ese lado.",
  "t1.par":"Ángulos interiores {a}° + {b}° = 180°: las rectas nunca se cortan. Son paralelas, como los rieles.",
  "t2.rails":"Forma de Playfair: por un punto exterior a una recta pasa exactamente una paralela.",
  "t3.rails":"Durante 2000 años se intentó demostrar el postulado 5 a partir de los otros cuatro. No se pudo: en una esfera no hay paralelas (geometría no euclidiana).",
  "t4.rails":"Pregunta: dos ángulos de un lado miden 88° y 92°. ¿Son paralelos los rieles? (Sí: 88 + 92 = 180.)",
  "t1.conv":"P: «el cuadrilátero es un cuadrado». Q: «sus cuatro lados son iguales». Si P entonces Q es verdad. El recíproco, si Q entonces P, los intercambia.",
  "t2.conv":"Aquí los cuatro lados miden {d} m pero el ángulo es {a}°: un rombo. Un solo contraejemplo muestra que el recíproco es falso.",
  "t2.sq":"A 90° este rombo es un cuadrado, pero un contraejemplo con cualquier otro ángulo basta para que el recíproco sea falso.",
  "t3.conv":"Algunos recíprocos son verdaderos: si los lados de un triángulo cumplen a² + b² = c², es rectángulo (recíproco de Pitágoras).",
  "t4.conv":"Pregunta: «Si llueve, el suelo está mojado». ¿Es verdadero el recíproco? (No: un aspersor también lo moja.)",
  "t1.rib":"Cinta A = cinta B = {d} m y B = C, así que A = C: cosas iguales a una misma cosa son iguales entre sí.",
  "t2.rib":"El todo es mayor que la parte: un trozo de {k} m es más corto que la cinta de {d} m de la que se cortó.",
  "t3.rib":"Otros axiomas: si a iguales se suman iguales, los resultados son iguales; si a iguales se restan iguales, los restos son iguales; las cosas que coinciden son iguales.",
  "q1.roads":"En la pizarra: A, B, C están en una recta en ese orden. AB = {d} m y BC = {e} m. Halla AC.","s.whole":"El todo es la suma de sus partes: AC = AB + BC",
  "q1.goat":"En la pizarra: una cabra está atada con una cuerda de {d} m. ¿Hasta qué distancia del poste puede pastar y cuánto mide el círculo que recorre?","s.p3":"Postulado 3: la cuerda es el radio de un círculo",
  "q1.rails":"En la pizarra: una recta corta a otras dos. Los ángulos interiores de un lado miden {a}° y {b}°. ¿Se cortan las rectas?","s.p5":"Postulado 5: si los ángulos interiores de un lado suman menos de 180°, las rectas se cortan de ese lado",
  "q1.conv":"En la pizarra: un cuadrilátero tiene cuatro lados de {d} m y un ángulo de {a}°. ¿Es un cuadrado?","s.conv1":"Lados iguales no bastan para un cuadrado","s.conv2":"El ángulo mide 90°, así que es un cuadrado","s.conv3":"El ángulo no mide 90°: es un rombo",
  "a.yes":"Sí","a.no":"No: es un rombo (contraejemplo)",
  "q1.rib":"En la pizarra: cinta A = cinta B, cinta B = cinta C, y A mide {d} m. ¿Cuánto mide C? ¿Qué axioma?","s.ax1":"Cosas iguales a una misma cosa son iguales entre sí",
  "q2":"Escribe el recíproco y di si es verdadero: «{s}»","s2a":"Intercambia la parte «si» y la parte «entonces»",
  "st1":"Si dos ángulos son opuestos por el vértice, son iguales.","cv1":"Si dos ángulos son iguales, son opuestos por el vértice.","av1":"Falso: dos ángulos iguales pueden estar lejos",
  "st2":"Si un triángulo tiene tres lados iguales, tiene tres ángulos iguales.","cv2":"Si un triángulo tiene tres ángulos iguales, tiene tres lados iguales.","av2":"Verdadero",
  "st3":"Si un número es divisible entre 6, es divisible entre 3.","cv3":"Si un número es divisible entre 3, es divisible entre 6.","av3":"Falso: 9 es divisible entre 3 pero no entre 6",
  "q3":"Una recta corta a otras dos. Los ángulos interiores de un lado miden {a}° y {b}°. ¿Son paralelas?","a3s":"No: se cortan de este lado","a3o":"No: se cortan del otro lado",
  "q4.1":"¿Cuántas rectas pasan por un punto dado?","s4.1":"Gira una regla alrededor del punto","a4.1":"Infinitas",
  "q4.2":"¿Cuántas rectas pasan por dos puntos distintos?","s4.2":"Postulado 1","a4.2":"Exactamente una",
  "q4.3":"¿En cuántos puntos pueden cortarse dos rectas distintas?","s4.3":"Si se cortaran en dos puntos, pasarían dos rectas por esos dos puntos","a4.3":"Como mucho en uno",
  "s4b":"Piensa en los postulados, no en un dibujo",
  "q5":"Halla un contraejemplo: «{s}»","s5a":"Basta un ejemplo en que la afirmación falle",
  "cl1":"Todo número primo es impar.","ce1":"2 es primo y par","ca1":"2",
  "cl2":"Un cuadrilátero con diagonales iguales es un cuadrado.","ce2":"Un rectángulo que no es cuadrado tiene diagonales iguales","ca2":"Un rectángulo de 4 cm × 6 cm",
  "cl3":"El cuadrado de un número siempre es mayor que el número.","ce3":"0.5² = 0.25, que es menor","ca3":"0.5 (o 1, o 0)",
  "c.p1":"una recta por A y B","c.p2":"se puede prolongar","c.p3":"cualquier centro y radio","c.meet":"se cortan","c.never":"nunca","c.right":"a la derecha","c.left":"a la izquierda","c.par":"paralelas: no se cortan",
  "c.P":"cuadrado","c.Q":"4 lados iguales","c.counter":"contraejemplo: rombo","c.sq":"este es un cuadrado","c.whole":"todo > parte"
 },
 hi:{
  "sw.roads1":"दो गाँव, A और B, {d} m (मीटर) की दूरी पर हैं। उन्हें कितनी सीधी सड़कें जोड़ सकती हैं?","sw.roads2":"यूक्लिड ने ज्यामिति कुछ ऐसे शुरुआती नियमों से बनाई जिन्हें सब मानते हैं; इन्हें <b>अभिधारणाएँ</b> कहते हैं। बाकी सब कुछ इन्हीं से, कदम-दर-कदम, सिद्ध किया जाता है।","sw.roads3":"नियम 1: दो बिंदुओं से होकर <b>ठीक एक</b> सीधी रेखा जाती है। टूटी रेखा वाले रास्ते भी A और B को जोड़ते हैं, पर वे मुड़ते हैं और लंबे हैं।","sw.roads4":"नियम 2: सीधी रेखा को जितना चाहें उतना बढ़ाया जा सकता है। B के आगे आधी दूरी और जाने पर हम C पर पहुँचते हैं, जो A से {c} m दूर है।","sw.roads5":"करके देखिए: दूरी बदलिए। सीधी सड़क अब भी एक ही है।","sw.goat1":"एक बकरी {d} m (मीटर) लंबी रस्सी से खूँटे से बँधी है। रस्सी तानकर चलने पर वह एक वृत्त बनाती है।","sw.goat2":"यूक्लिड का नियम 3 (एक <b>अभिधारणा</b>: बिना उपपत्ति माना गया शुरुआती नियम): किसी भी केंद्र और किसी भी त्रिज्या (केंद्र से किनारे तक की दूरी) से वृत्त खींचा जा सकता है।","sw.goat3":"रस्सी त्रिज्या है। पूरा चक्कर 2 × π × {d} ≈ <b>{C} m</b> है (π ≈ 3.14)।","sw.goat4":"जहाँ तक वह घास खा सकती है, वह अंदर का पूरा गोल भाग है: π × {d} × {d} ≈ <b>{A} m²</b> (वर्ग मीटर)।","sw.goat5":"करके देखिए: रस्सी दुगुनी कीजिए। चक्कर दुगुना होता है, पर घास का क्षेत्रफल चार गुना हो जाता है।","sw.rails1":"रेल की दो पटरियाँ एक स्लीपर को काटती हैं। एक ओर के अंदर वाले कोण {a} और {b} (डिग्री) हैं।","sw.rails2":"यूक्लिड का नियम 5 (<b>समांतर अभिधारणा</b>): अगर एक ओर के दोनों अंदर वाले कोणों का जोड़ 180° से कम है, तो रेखाएँ उसी ओर मिलती हैं।","sw.rails3":"{a} + {b} = <b>{s}</b>।","sw.railsPar":"ठीक 180°: रेखाएँ <b>कभी नहीं मिलतीं</b>। वे समांतर हैं, सुरक्षित रेल पटरियों जैसी।","sw.railsLessR":"यह 180° से कम है। रेखाएँ एक-दूसरे की ओर झुकती हैं और <b>दाईं ओर मिलती हैं</b>। ऐसी पटरियाँ दुर्घटना करा देंगी।","sw.railsLessL":"यह 180° से कम है। रेखाएँ एक-दूसरे की ओर झुकती हैं और <b>बाईं ओर मिलती हैं</b>। ऐसी पटरियाँ दुर्घटना करा देंगी।","sw.railsMoreR":"यह 180° से ज़्यादा है, इसलिए दूसरी ओर के कोणों का जोड़ कम है। रेखाएँ एक-दूसरे की ओर झुकती हैं और <b>दाईं ओर मिलती हैं</b>। ऐसी पटरियाँ दुर्घटना करा देंगी।","sw.railsMoreL":"यह 180° से ज़्यादा है, इसलिए दूसरी ओर के कोणों का जोड़ कम है। रेखाएँ एक-दूसरे की ओर झुकती हैं और <b>बाईं ओर मिलती हैं</b>। ऐसी पटरियाँ दुर्घटना करा देंगी।","sw.rails5":"करके देखिए: दूसरी रेखा का घुमाव 0 कीजिए। कोणों का जोड़ 180° हो जाता है और रेखाएँ समांतर हो जाती हैं।","sw.conv1":"एक आकृति की चार भुजाएँ हैं, हर एक {d} m (मीटर) लंबी, और एक कोने का कोण {a} है।","sw.conv2":"\"अगर यह वर्ग है, तो इसकी चारों भुजाएँ बराबर हैं\" सत्य है। इसका <b>विलोम</b> दोनों हिस्सों की जगह बदल देता है: \"अगर चारों भुजाएँ बराबर हैं, तो यह वर्ग है\"। विलोम को अलग से जाँचना पड़ता है।","sw.convSq":"90° पर यह आकृति वर्ग है, इसलिए यहाँ विलोम सत्य लगता है।","sw.convRh":"यहाँ चारों भुजाएँ बराबर हैं, पर कोण {a} है, 90° नहीं: यह समचतुर्भुज (एक ओर धकेला हुआ वर्ग) है, वर्ग नहीं।","sw.cexSq":"किसी नियम को तोड़ने वाला एक उदाहरण <b>प्रति-उदाहरण</b> कहलाता है। कोई भी दूसरा कोण एक प्रति-उदाहरण देता है, इसलिए विलोम <b>असत्य</b> है।","sw.cexRh":"किसी नियम को तोड़ने वाला एक उदाहरण <b>प्रति-उदाहरण</b> कहलाता है। यह आकृति एक प्रति-उदाहरण है, इसलिए विलोम <b>असत्य</b> है।","sw.conv5":"करके देखिए: कोण 90° कीजिए। फिर उसे दोबारा बदलिए: हर दूसरा कोण एक प्रति-उदाहरण देता है।","sw.rib1":"रिबन A उतना ही लंबा है जितना रिबन B, और B उतना ही लंबा है जितना C: हर एक {d} m (मीटर) है।","sw.rib2":"यूक्लिड ने कुछ सामान्य समझ वाले नियम भी इस्तेमाल किए जिन्हें <b>अभिगृहीत</b> कहते हैं; ये केवल ज्यामिति में नहीं, पूरे गणित में सत्य हैं।","sw.rib3":"जो चीज़ें एक ही चीज़ के बराबर हों, वे आपस में भी बराबर होती हैं: A = B और B = C, इसलिए <b>A = C</b> = {d} m।","sw.rib4":"पूर्ण अपने भाग से बड़ा होता है: उससे काटा गया {k} m का टुकड़ा {d} m के रिबन से छोटा है।","sw.rib5":"करके देखिए: लंबाई बदलिए। तीनों रिबन बराबर रहते हैं, और हर टुकड़ा अपने रिबन से छोटा रहता है।",
  "name":"यूक्लिड की ज्यामिति: अभिगृहीत, अभिधारणाएँ और विलोम",
  "fsub":"परिभाषाएँ → अभिगृहीत और अभिधारणाएँ → चरणबद्ध सिद्ध प्रतिज्ञप्तियाँ · विलोम में 'यदि' और 'तो' बदल जाते हैं · एक प्रति-उदाहरण किसी दावे को गलत सिद्ध करता है",
  "idea":"यूक्लिड ने कुछ ऐसे कथनों से ज्यामिति बनाई जो बिना उपपत्ति माने जाते हैं; बाकी सब उनसे सिद्ध होता है, और किसी कथन का विलोम अलग से सिद्ध करना पड़ता है।",
  "p.d":"लंबाई d","p.ang":"कोण","p.tilt":"दूसरी रेखा का घुमाव",
  "ex.roads":"🏘️ दो गाँवों से एक सड़क","ex.goat":"🐐 रस्सी से बँधी बकरी: वृत्त की अभिधारणा","ex.rails":"🚆 रेल की पटरियाँ: पाँचवीं अभिधारणा","ex.converse":"🔷 विलोम और प्रति-उदाहरण","ex.ribbons":"🎀 बराबर फीते: यूक्लिड के अभिगृहीत",
  "v.lines":"A और B से सरल रेखाएँ","v.rope":"रस्सी (त्रिज्या)","v.circ":"चला गया वृत्त","v.area":"चरने का क्षेत्र","v.a1":"ℓ₁ पर अंतः कोण","v.a2":"ℓ₂ पर अंतः कोण","v.sum":"योग","v.meet":"रेखाएँ मिलती हैं",
  "v.sides":"हर भुजा","v.ang":"कोण","v.part":"भाग < पूर्ण",
  "t1.roads":"अभिधारणा 1: दो बिंदुओं A और B ({d} m दूर) से ठीक एक सरल रेखा गुज़रती है। अभिधारणा 2: उसे जितना चाहें बढ़ाया जा सकता है।",
  "t2.roads":"बिंदीदार रास्ते भी A और B को जोड़ते हैं, पर उनमें केवल एक सीधा है, और वही सबसे छोटा है।",
  "t.def":"परिभाषाएँ: रेखाखंड के दो सिरे होते हैं; किरण का एक सिरा; कोण एक बिंदु से निकली दो किरणें; लंब रेखाएँ 90° पर मिलती हैं; एक तल की समांतर रेखाएँ कभी नहीं मिलतीं; वृत्त केंद्र से समान दूरी के सभी बिंदु है।",
  "t.euclid":"यूक्लिड की 'एलिमेंट्स' (लगभग 300 ई.पू.) 23 परिभाषाओं, 5 अभिधारणाओं और 5 सामान्य धारणाओं से शुरू होकर 465 प्रतिज्ञप्तियाँ सिद्ध करती है।",
  "t1.goat":"अभिधारणा 3: किसी भी केंद्र और किसी भी त्रिज्या से वृत्त खींचा जा सकता है। रस्सी ({d} m) त्रिज्या है; बकरी {C} m लंबा वृत्त चलती है।",
  "t2.goat":"अभिधारणा 4: सभी समकोण एक-दूसरे के बराबर होते हैं: सेट स्क्वेयर आयत के हर कोने में बैठता है।",
  "t3.goat":"पूछिए: चरने का क्षेत्र वृत्त है या वृत्ताकार क्षेत्र? (सीमा वृत्त है; खाई गई घास अंदर का क्षेत्र है।)",
  "t1.rails":"एक ही ओर के अंतः कोणों का योग {s}° है, एक ओर 180° से कम: अभिधारणा 5 कहती है कि रेखाएँ उसी ओर मिलेंगी।",
  "t1.par":"अंतः कोण {a}° + {b}° = 180°: रेखाएँ कभी नहीं मिलतीं। वे रेल की पटरियों की तरह समांतर हैं।",
  "t2.rails":"प्लेफ़ेयर का रूप: किसी रेखा के बाहर के बिंदु से उसके समांतर ठीक एक रेखा खींची जा सकती है।",
  "t3.rails":"2000 वर्षों तक लोगों ने अभिधारणा 5 को बाकी चार से सिद्ध करने की कोशिश की। वे असफल रहे: गोले पर कोई समांतर रेखाएँ नहीं होतीं (अयूक्लिडीय ज्यामिति)।",
  "t4.rails":"पूछिए: एक ओर के दो कोण 88° और 92° हैं। क्या पटरियाँ समांतर हैं? (हाँ: 88 + 92 = 180।)",
  "t1.conv":"P: 'चतुर्भुज एक वर्ग है'। Q: 'उसकी चारों भुजाएँ बराबर हैं'। यदि P तो Q सत्य है। विलोम, यदि Q तो P, इन्हें बदल देता है।",
  "t2.conv":"यहाँ चारों भुजाएँ {d} m हैं पर कोण {a}° है: समचतुर्भुज। एक प्रति-उदाहरण दिखाता है कि विलोम असत्य है।",
  "t2.sq":"90° पर यह समचतुर्भुज वर्ग है, पर किसी और कोण पर एक प्रति-उदाहरण विलोम को असत्य करने के लिए काफ़ी है।",
  "t3.conv":"कुछ विलोम सत्य होते हैं: यदि त्रिभुज की भुजाएँ a² + b² = c² को संतुष्ट करें, तो वह समकोण है (पाइथागोरस का विलोम)।",
  "t4.conv":"पूछिए: 'यदि बारिश हो रही है, तो ज़मीन गीली है।' क्या विलोम सत्य है? (नहीं: फव्वारा भी ज़मीन गीली कर सकता है।)",
  "t1.rib":"फीता A = फीता B = {d} m और B = C, इसलिए A = C: एक ही वस्तु के बराबर वस्तुएँ आपस में बराबर होती हैं।",
  "t2.rib":"पूर्ण अपने भाग से बड़ा होता है: {k} m का टुकड़ा उस {d} m फीते से छोटा है जिससे वह काटा गया।",
  "t3.rib":"अन्य अभिगृहीत: बराबरों में बराबर जोड़ने पर बराबर; बराबरों में से बराबर घटाने पर बराबर; जो वस्तुएँ संपाती हों वे बराबर होती हैं।",
  "q1.roads":"बोर्ड पर: A, B, C इसी क्रम में एक सरल रेखा पर हैं। AB = {d} m और BC = {e} m। AC ज्ञात कीजिए।","s.whole":"पूर्ण अपने भागों के योग के बराबर है: AC = AB + BC",
  "q1.goat":"बोर्ड पर: एक बकरी {d} m रस्सी से बँधी है। वह खूँटे से कितनी दूर तक चर सकती है, और वह कितना लंबा वृत्त चलती है?","s.p3":"अभिधारणा 3: रस्सी वृत्त की त्रिज्या है",
  "q1.rails":"बोर्ड पर: एक रेखा दो रेखाओं को काटती है। एक ओर के अंतः कोण {a}° और {b}° हैं। क्या रेखाएँ मिलती हैं?","s.p5":"अभिधारणा 5: यदि एक ओर के अंतः कोणों का योग 180° से कम हो, तो रेखाएँ उसी ओर मिलती हैं",
  "q1.conv":"बोर्ड पर: एक चतुर्भुज की चारों भुजाएँ {d} m हैं और एक कोण {a}° है। क्या वह वर्ग है?","s.conv1":"केवल बराबर भुजाओं से वर्ग नहीं बनता","s.conv2":"कोण 90° है, इसलिए यह वर्ग है","s.conv3":"कोण 90° नहीं है: यह समचतुर्भुज है",
  "a.yes":"हाँ","a.no":"नहीं: समचतुर्भुज (प्रति-उदाहरण)",
  "q1.rib":"बोर्ड पर: फीता A = फीता B, फीता B = फीता C, और A = {d} m। C कितना लंबा है? कौन-सा अभिगृहीत?","s.ax1":"एक ही वस्तु के बराबर वस्तुएँ आपस में बराबर होती हैं",
  "q2":"विलोम लिखिए और बताइए कि वह सत्य है या नहीं: '{s}'","s2a":"'यदि' वाला भाग और 'तो' वाला भाग बदलिए",
  "st1":"यदि दो कोण शीर्षाभिमुख हैं, तो वे बराबर हैं।","cv1":"यदि दो कोण बराबर हैं, तो वे शीर्षाभिमुख हैं।","av1":"असत्य: दो बराबर कोण दूर-दूर भी हो सकते हैं",
  "st2":"यदि त्रिभुज की तीनों भुजाएँ बराबर हैं, तो तीनों कोण बराबर हैं।","cv2":"यदि त्रिभुज के तीनों कोण बराबर हैं, तो तीनों भुजाएँ बराबर हैं।","av2":"सत्य",
  "st3":"यदि कोई संख्या 6 से विभाज्य है, तो वह 3 से विभाज्य है।","cv3":"यदि कोई संख्या 3 से विभाज्य है, तो वह 6 से विभाज्य है।","av3":"असत्य: 9, 3 से विभाज्य है पर 6 से नहीं",
  "q3":"एक रेखा दो रेखाओं को काटती है। एक ओर के अंतः कोण {a}° और {b}° हैं। क्या रेखाएँ समांतर हैं?","a3s":"नहीं: वे इसी ओर मिलती हैं","a3o":"नहीं: वे दूसरी ओर मिलती हैं",
  "q4.1":"एक दिए गए बिंदु से कितनी रेखाएँ गुज़र सकती हैं?","s4.1":"बिंदु के चारों ओर पटरी घुमाइए","a4.1":"अनगिनत",
  "q4.2":"दो भिन्न बिंदुओं से कितनी सरल रेखाएँ गुज़र सकती हैं?","s4.2":"अभिधारणा 1","a4.2":"ठीक एक",
  "q4.3":"दो भिन्न सरल रेखाएँ कितने बिंदुओं पर मिल सकती हैं?","s4.3":"यदि वे दो बिंदुओं पर मिलें, तो उन दो बिंदुओं से दो रेखाएँ गुज़रेंगी","a4.3":"अधिकतम एक",
  "s4b":"चित्र के बजाय अभिधारणाओं के बारे में सोचिए",
  "q5":"प्रति-उदाहरण दीजिए: '{s}'","s5a":"एक उदाहरण जहाँ दावा गलत हो, काफ़ी है",
  "cl1":"हर अभाज्य संख्या विषम है।","ce1":"2 अभाज्य है और सम है","ca1":"2",
  "cl2":"बराबर विकर्णों वाला चतुर्भुज वर्ग होता है।","ce2":"जो आयत वर्ग नहीं है, उसके विकर्ण भी बराबर होते हैं","ca2":"4 cm × 6 cm का आयत",
  "cl3":"किसी संख्या का वर्ग हमेशा उस संख्या से बड़ा होता है।","ce3":"0.5² = 0.25, जो छोटा है","ca3":"0.5 (या 1, या 0)",
  "c.p1":"A और B से एक रेखा","c.p2":"बढ़ाई जा सकती है","c.p3":"कोई भी केंद्र, कोई भी त्रिज्या","c.meet":"मिलती हैं","c.never":"कभी नहीं","c.right":"दाईं ओर","c.left":"बाईं ओर","c.par":"समांतर: कभी नहीं मिलतीं",
  "c.P":"वर्ग","c.Q":"4 बराबर भुजाएँ","c.counter":"प्रति-उदाहरण: समचतुर्भुज","c.sq":"यह वर्ग है","c.whole":"पूर्ण > भाग"
 },
 te:{
  "sw.roads1":"A, B అనే రెండు గ్రామాల మధ్య దూరం {d} m (మీటర్లు). వాటిని ఎన్ని సరళ రోడ్లు కలపగలవు?","sw.roads2":"యూక్లిడ్ అందరూ అంగీకరించే కొన్ని ప్రారంభ నియమాలతో జ్యామితిని నిర్మించాడు; వాటిని <b>స్వీకృతాలు</b> అంటారు. మిగతావన్నీ వాటి నుంచే, అంచెలంచెలుగా, నిరూపిస్తారు.","sw.roads3":"నియమం 1: రెండు బిందువుల గుండా <b>ఖచ్చితంగా ఒకే ఒక</b> సరళ రేఖ వెళ్తుంది. చుక్కల దారులు కూడా A, B లను కలుపుతాయి, కానీ అవి వంగుతాయి, పొడవుగా ఉంటాయి.","sw.roads4":"నియమం 2: సరళ రేఖను మనకు కావలసినంత పొడిగించవచ్చు. B దాటి ఇంకా సగం దూరం వెళ్తే C చేరుతాం, అది A నుంచి {c} m దూరంలో ఉంది.","sw.roads5":"ప్రయత్నించండి: దూరాన్ని మార్చండి. సరళ రోడ్డు ఇప్పటికీ ఒక్కటే.","sw.goat1":"ఒక మేక {d} m (మీటర్లు) పొడవైన తాడుతో ఒక కొయ్యకు కట్టి ఉంది. తాడు బిగుతుగా ఉంచి నడిస్తే అది ఒక వృత్తాన్ని గీస్తుంది.","sw.goat2":"యూక్లిడ్ నియమం 3 (ఒక <b>స్వీకృతం</b>: నిరూపణ లేకుండా అంగీకరించిన ప్రారంభ నియమం): ఏ కేంద్రంతోనైనా, ఏ వ్యాసార్ధంతోనైనా (కేంద్రం నుంచి అంచు వరకు దూరం) వృత్తం గీయవచ్చు.","sw.goat3":"తాడే వ్యాసార్ధం. చుట్టూ నడక 2 × π × {d} ≈ <b>{C} m</b> (π ≈ 3.14).","sw.goat4":"అది అందుకోగల గడ్డి లోపలి వృత్త భాగం: π × {d} × {d} ≈ <b>{A} m²</b> (చదరపు మీటర్లు).","sw.goat5":"ప్రయత్నించండి: తాడును రెట్టింపు చేయండి. నడక రెట్టింపవుతుంది, కానీ గడ్డి వైశాల్యం నాలుగు రెట్లు అవుతుంది.","sw.rails1":"రెండు రైలు పట్టాలు ఒక స్లీపర్‌ను ఖండిస్తాయి. ఒక వైపు లోపలి కోణాలు {a}, {b} (డిగ్రీలు).","sw.rails2":"యూక్లిడ్ నియమం 5 (<b>సమాంతర స్వీకృతం</b>): ఒక వైపు రెండు లోపలి కోణాల మొత్తం 180° కంటే తక్కువైతే, రేఖలు ఆ వైపే కలుస్తాయి.","sw.rails3":"{a} + {b} = <b>{s}</b>.","sw.railsPar":"సరిగ్గా 180°: రేఖలు <b>ఎప్పటికీ కలవవు</b>. అవి సమాంతరం, సురక్షితమైన రైలు పట్టాల లాగా.","sw.railsLessR":"ఇది 180° కంటే తక్కువ. రేఖలు ఒకదాని వైపు ఒకటి వాలి <b>కుడివైపు కలుస్తాయి</b>. అలాంటి పట్టాలు ప్రమాదానికి దారితీస్తాయి.","sw.railsLessL":"ఇది 180° కంటే తక్కువ. రేఖలు ఒకదాని వైపు ఒకటి వాలి <b>ఎడమవైపు కలుస్తాయి</b>. అలాంటి పట్టాలు ప్రమాదానికి దారితీస్తాయి.","sw.railsMoreR":"ఇది 180° కంటే ఎక్కువ, కాబట్టి అవతలి వైపు కోణాల మొత్తం తక్కువ. రేఖలు ఒకదాని వైపు ఒకటి వాలి <b>కుడివైపు కలుస్తాయి</b>. అలాంటి పట్టాలు ప్రమాదానికి దారితీస్తాయి.","sw.railsMoreL":"ఇది 180° కంటే ఎక్కువ, కాబట్టి అవతలి వైపు కోణాల మొత్తం తక్కువ. రేఖలు ఒకదాని వైపు ఒకటి వాలి <b>ఎడమవైపు కలుస్తాయి</b>. అలాంటి పట్టాలు ప్రమాదానికి దారితీస్తాయి.","sw.rails5":"ప్రయత్నించండి: రెండో రేఖ తిరుగుడును 0 చేయండి. కోణాల మొత్తం 180° అవుతుంది, రేఖలు సమాంతరమవుతాయి.","sw.conv1":"ఒక ఆకారానికి నాలుగు భుజాలు ఉన్నాయి, ఒక్కొక్కటి {d} m (మీటర్లు) పొడవు, ఒక మూల కోణం {a}.","sw.conv2":"\"అది చతురస్రమైతే, దాని నాలుగు భుజాలు సమానం\" నిజం. దాని <b>విపర్యయం</b> రెండు భాగాలను తారుమారు చేస్తుంది: \"నాలుగు భుజాలు సమానమైతే, అది చతురస్రం\". విపర్యయాన్ని విడిగా సరిచూడాలి.","sw.convSq":"90° వద్ద ఈ ఆకారం చతురస్రం, కాబట్టి ఇక్కడ విపర్యయం నిజమనిపిస్తుంది.","sw.convRh":"ఇక్కడ నాలుగు భుజాలు సమానమే, కానీ కోణం {a}, 90° కాదు: ఇది సమచతుర్భుజం (ఒక వైపుకు నెట్టిన చతురస్రం), చతురస్రం కాదు.","sw.cexSq":"ఒక నియమాన్ని తప్పని చూపే ఒక ఉదాహరణను <b>ప్రత్యుదాహరణ</b> అంటారు. ఇంకే కోణమైనా ఒక ప్రత్యుదాహరణ ఇస్తుంది, కాబట్టి విపర్యయం <b>అసత్యం</b>.","sw.cexRh":"ఒక నియమాన్ని తప్పని చూపే ఒక ఉదాహరణను <b>ప్రత్యుదాహరణ</b> అంటారు. ఈ ఆకారమే ఒక ప్రత్యుదాహరణ, కాబట్టి విపర్యయం <b>అసత్యం</b>.","sw.conv5":"ప్రయత్నించండి: కోణాన్ని 90° చేయండి. తర్వాత మళ్లీ మార్చండి: ఇంకే కోణమైనా ఒక ప్రత్యుదాహరణ ఇస్తుంది.","sw.rib1":"రిబ్బన్ A, రిబ్బన్ B అంత పొడవు; B, C అంత పొడవు: ఒక్కొక్కటి {d} m (మీటర్లు).","sw.rib2":"యూక్లిడ్ <b>స్వయం సిద్ధాలు</b> అనే కొన్ని సామాన్య జ్ఞాన నియమాలను కూడా వాడాడు; అవి జ్యామితిలోనే కాదు, గణితమంతటా నిజం.","sw.rib3":"ఒకే వస్తువుకు సమానమైనవి ఒకదానికొకటి సమానం: A = B, B = C, కాబట్టి <b>A = C</b> = {d} m.","sw.rib4":"పూర్ణం దాని భాగం కంటే పెద్దది: దాని నుంచి కోసిన {k} m ముక్క {d} m రిబ్బన్ కంటే చిన్నది.","sw.rib5":"ప్రయత్నించండి: పొడవును మార్చండి. మూడు రిబ్బన్లు సమానంగానే ఉంటాయి, ప్రతి ముక్క దాని రిబ్బన్ కంటే చిన్నదిగానే ఉంటుంది.",
  "name":"యూక్లిడ్ జ్యామితి: స్వయం సిద్ధాలు, స్వీకృతాలు, విపర్యయాలు",
  "fsub":"నిర్వచనాలు → స్వయం సిద్ధాలు, స్వీకృతాలు → దశలవారీగా నిరూపించిన ప్రతిపాదనలు · విపర్యయం 'అయితే', 'అప్పుడు' లను మారుస్తుంది · ఒక ప్రత్యుదాహరణ వాదనను తప్పని చూపుతుంది",
  "idea":"యూక్లిడ్ నిరూపణ లేకుండా అంగీకరించిన కొన్ని ప్రవచనాల నుండి జ్యామితిని నిర్మించాడు; మిగతావన్నీ వాటి నుండే నిరూపిస్తారు, ఒక ప్రవచన విపర్యయాన్ని వేరుగా నిరూపించాలి.",
  "p.d":"పొడవు d","p.ang":"కోణం","p.tilt":"రెండో రేఖ తిరుగుడు",
  "ex.roads":"🏘️ రెండు గ్రామాల గుండా ఒకే రోడ్డు","ex.goat":"🐐 తాడుకు కట్టిన మేక: వృత్త స్వీకృతం","ex.rails":"🚆 రైలు పట్టాలు: ఐదో స్వీకృతం","ex.converse":"🔷 విపర్యయం, ప్రత్యుదాహరణ","ex.ribbons":"🎀 సమాన రిబ్బన్లు: యూక్లిడ్ స్వయం సిద్ధాలు",
  "v.lines":"A, B గుండా సరళరేఖలు","v.rope":"తాడు (వ్యాసార్ధం)","v.circ":"నడిచిన వృత్తం","v.area":"మేత వైశాల్యం","v.a1":"ℓ₁ పై అంతర కోణం","v.a2":"ℓ₂ పై అంతర కోణం","v.sum":"మొత్తం","v.meet":"రేఖలు కలుస్తాయి",
  "v.sides":"ప్రతి భుజం","v.ang":"కోణం","v.part":"భాగం < పూర్తి",
  "t1.roads":"స్వీకృతం 1: రెండు బిందువులు A, B ({d} m దూరం) గుండా సరిగ్గా ఒకే సరళరేఖ వెళ్తుంది. స్వీకృతం 2: దానిని ఎంతైనా పొడిగించవచ్చు.",
  "t2.roads":"చుక్కల దారులు కూడా A, B లను కలుపుతాయి, కానీ వాటిలో ఒక్కటే సరళం, అదే అతి చిన్నది.",
  "t.def":"నిర్వచనాలు: రేఖాఖండానికి రెండు చివరలు; కిరణానికి ఒకటి; కోణం ఒకే బిందువు నుండి రెండు కిరణాలు; లంబ రేఖలు 90° వద్ద కలుస్తాయి; ఒకే తలంలోని సమాంతర రేఖలు ఎప్పుడూ కలవవు; వృత్తం కేంద్రం నుండి సమాన దూరంలోని బిందువులన్నీ.",
  "t.euclid":"యూక్లిడ్ 'ఎలిమెంట్స్' (సుమారు క్రీ.పూ. 300) 23 నిర్వచనాలు, 5 స్వీకృతాలు, 5 సామాన్య భావనలతో మొదలై 465 ప్రతిపాదనలను నిరూపించింది.",
  "t1.goat":"స్వీకృతం 3: ఏ కేంద్రంతోనైనా, ఏ వ్యాసార్ధంతోనైనా వృత్తం గీయవచ్చు. తాడు ({d} m) వ్యాసార్ధం; మేక {C} m పొడవైన వృత్తం నడుస్తుంది.",
  "t2.goat":"స్వీకృతం 4: అన్ని లంబకోణాలు పరస్పరం సమానం: సెట్ స్క్వేర్ దీర్ఘచతురస్రం ప్రతి మూలలో సరిపోతుంది.",
  "t3.goat":"అడగండి: మేత ప్రాంతం వృత్తమా, వృత్తాకార ప్రాంతమా? (అంచు వృత్తం; తిన్న గడ్డి లోపలి ప్రాంతం.)",
  "t1.rails":"ఒకే వైపు అంతర కోణాల మొత్తం {s}°, ఒక వైపు 180° కంటే తక్కువ: స్వీకృతం 5 ప్రకారం రేఖలు ఆ వైపు కలుస్తాయి.",
  "t1.par":"అంతర కోణాలు {a}° + {b}° = 180°: రేఖలు ఎప్పుడూ కలవవు. అవి పట్టాల లాగా సమాంతరం.",
  "t2.rails":"ప్లేఫెయిర్ రూపం: ఒక రేఖపై లేని బిందువు గుండా దానికి సమాంతరంగా సరిగ్గా ఒకే రేఖ ఉంటుంది.",
  "t3.rails":"2000 సంవత్సరాలు ప్రజలు స్వీకృతం 5 ను మిగతా నాలుగింటి నుండి నిరూపించడానికి ప్రయత్నించారు. విఫలమయ్యారు: గోళంపై సమాంతర రేఖలే లేవు (యూక్లిడేతర జ్యామితి).",
  "t4.rails":"అడగండి: ఒక వైపు రెండు కోణాలు 88°, 92°. పట్టాలు సమాంతరమా? (అవును: 88 + 92 = 180.)",
  "t1.conv":"P: 'చతుర్భుజం చతురస్రం'. Q: 'దాని నాలుగు భుజాలు సమానం'. P అయితే Q నిజం. విపర్యయం, Q అయితే P, వాటిని మారుస్తుంది.",
  "t2.conv":"ఇక్కడ నాలుగు భుజాలు {d} m కానీ కోణం {a}°: సమచతుర్భుజం. ఒక్క ప్రత్యుదాహరణ విపర్యయం అసత్యమని చూపుతుంది.",
  "t2.sq":"90° వద్ద ఈ సమచతుర్భుజం చతురస్రం, కానీ వేరే ఏ కోణం వద్దనైనా ఒక్క ప్రత్యుదాహరణ విపర్యయాన్ని అసత్యం చేస్తుంది.",
  "t3.conv":"కొన్ని విపర్యయాలు నిజం: త్రిభుజ భుజాలు a² + b² = c² ని తృప్తిపరిస్తే అది లంబకోణ త్రిభుజం (పైథాగరస్ విపర్యయం).",
  "t4.conv":"అడగండి: 'వర్షం పడుతుంటే నేల తడిగా ఉంటుంది.' విపర్యయం నిజమా? (కాదు: నీటి స్ప్రింక్లర్ కూడా నేలను తడుపుతుంది.)",
  "t1.rib":"రిబ్బన్ A = రిబ్బన్ B = {d} m, B = C, కాబట్టి A = C: ఒకే దానికి సమానమైనవి పరస్పరం సమానం.",
  "t2.rib":"పూర్తి దాని భాగం కంటే పెద్దది: {k} m ముక్క అది కత్తిరించిన {d} m రిబ్బన్ కంటే చిన్నది.",
  "t3.rib":"ఇతర స్వయం సిద్ధాలు: సమానాలకు సమానాలు కలిపితే సమానాలు; సమానాల నుండి సమానాలు తీసివేస్తే సమానాలు; ఏకీభవించేవి సమానం.",
  "q1.roads":"బోర్డుపై: A, B, C ఈ క్రమంలో ఒకే సరళరేఖపై ఉన్నాయి. AB = {d} m, BC = {e} m. AC కనుక్కోండి.","s.whole":"పూర్తి దాని భాగాల మొత్తానికి సమానం: AC = AB + BC",
  "q1.goat":"బోర్డుపై: ఒక మేక {d} m తాడుతో కట్టబడింది. గుంజ నుండి ఎంత దూరం వరకు మేయగలదు, అది నడిచే వృత్తం పొడవు ఎంత?","s.p3":"స్వీకృతం 3: తాడు వృత్త వ్యాసార్ధం",
  "q1.rails":"బోర్డుపై: ఒక రేఖ రెండు రేఖలను ఖండిస్తుంది. ఒక వైపు అంతర కోణాలు {a}°, {b}°. రేఖలు కలుస్తాయా?","s.p5":"స్వీకృతం 5: ఒక వైపు అంతర కోణాల మొత్తం 180° కంటే తక్కువైతే రేఖలు ఆ వైపు కలుస్తాయి",
  "q1.conv":"బోర్డుపై: ఒక చతుర్భుజానికి నాలుగు భుజాలు {d} m, ఒక కోణం {a}°. అది చతురస్రమా?","s.conv1":"సమాన భుజాలు మాత్రమే చతురస్రాన్ని ఇవ్వవు","s.conv2":"కోణం 90°, కాబట్టి ఇది చతురస్రం","s.conv3":"కోణం 90° కాదు: ఇది సమచతుర్భుజం",
  "a.yes":"అవును","a.no":"కాదు: సమచతుర్భుజం (ప్రత్యుదాహరణ)",
  "q1.rib":"బోర్డుపై: రిబ్బన్ A = రిబ్బన్ B, రిబ్బన్ B = రిబ్బన్ C, A = {d} m. C పొడవు ఎంత? ఏ స్వయం సిద్ధం?","s.ax1":"ఒకే దానికి సమానమైనవి పరస్పరం సమానం",
  "q2":"విపర్యయం రాసి అది నిజమో కాదో చెప్పండి: '{s}'","s2a":"'అయితే' భాగాన్ని, 'అప్పుడు' భాగాన్ని మార్చండి",
  "st1":"రెండు కోణాలు శీర్షాభిముఖ కోణాలైతే అవి సమానం.","cv1":"రెండు కోణాలు సమానమైతే అవి శీర్షాభిముఖ కోణాలు.","av1":"అసత్యం: రెండు సమాన కోణాలు దూరంగా ఉండవచ్చు",
  "st2":"త్రిభుజంలో మూడు భుజాలు సమానమైతే మూడు కోణాలు సమానం.","cv2":"త్రిభుజంలో మూడు కోణాలు సమానమైతే మూడు భుజాలు సమానం.","av2":"సత్యం",
  "st3":"ఒక సంఖ్య 6 చే భాగించబడితే అది 3 చే భాగించబడుతుంది.","cv3":"ఒక సంఖ్య 3 చే భాగించబడితే అది 6 చే భాగించబడుతుంది.","av3":"అసత్యం: 9, 3 చే భాగించబడుతుంది కానీ 6 చే కాదు",
  "q3":"ఒక రేఖ రెండు రేఖలను ఖండిస్తుంది. ఒక వైపు అంతర కోణాలు {a}°, {b}°. రేఖలు సమాంతరమా?","a3s":"కాదు: అవి ఈ వైపు కలుస్తాయి","a3o":"కాదు: అవి అవతలి వైపు కలుస్తాయి",
  "q4.1":"ఇచ్చిన ఒక బిందువు గుండా ఎన్ని రేఖలు వెళ్లగలవు?","s4.1":"బిందువు చుట్టూ స్కేలును తిప్పండి","a4.1":"అనంతం",
  "q4.2":"రెండు వేర్వేరు బిందువుల గుండా ఎన్ని సరళరేఖలు వెళ్లగలవు?","s4.2":"స్వీకృతం 1","a4.2":"సరిగ్గా ఒకటి",
  "q4.3":"రెండు వేర్వేరు సరళరేఖలు ఎన్ని బిందువుల వద్ద కలవగలవు?","s4.3":"రెండు బిందువుల వద్ద కలిస్తే, ఆ రెండు బిందువుల గుండా రెండు రేఖలు వెళ్తాయి","a4.3":"గరిష్ఠంగా ఒకటి",
  "s4b":"బొమ్మ గురించి కాకుండా స్వీకృతాల గురించి ఆలోచించండి",
  "q5":"ప్రత్యుదాహరణ ఇవ్వండి: '{s}'","s5a":"వాదన విఫలమయ్యే ఒక్క ఉదాహరణ చాలు",
  "cl1":"ప్రతి ప్రధాన సంఖ్య బేసి సంఖ్య.","ce1":"2 ప్రధాన సంఖ్య, సరి సంఖ్య కూడా","ca1":"2",
  "cl2":"సమాన కర్ణాలున్న చతుర్భుజం చతురస్రం.","ce2":"చతురస్రం కాని దీర్ఘచతురస్రానికీ సమాన కర్ణాలు ఉంటాయి","ca2":"4 cm × 6 cm దీర్ఘచతురస్రం",
  "cl3":"ఒక సంఖ్య వర్గం ఎప్పుడూ ఆ సంఖ్య కంటే పెద్దది.","ce3":"0.5² = 0.25, ఇది చిన్నది","ca3":"0.5 (లేదా 1, లేదా 0)",
  "c.p1":"A, B గుండా ఒకే రేఖ","c.p2":"పొడిగించవచ్చు","c.p3":"ఏ కేంద్రం, ఏ వ్యాసార్ధం","c.meet":"కలుస్తాయి","c.never":"ఎప్పుడూ కాదు","c.right":"కుడి వైపు","c.left":"ఎడమ వైపు","c.par":"సమాంతరం: ఎప్పుడూ కలవవు",
  "c.P":"చతురస్రం","c.Q":"4 సమాన భుజాలు","c.counter":"ప్రత్యుదాహరణ: సమచతుర్భుజం","c.sq":"ఇది చతురస్రం","c.whole":"పూర్తి > భాగం"
 },
 ta:{
  "sw.roads1":"A, B என்ற இரண்டு ஊர்களுக்கு இடையே {d} m (மீட்டர்) தூரம். அவற்றை எத்தனை நேர்ச் சாலைகள் இணைக்க முடியும்?","sw.roads2":"எல்லோரும் ஏற்கும் சில தொடக்க விதிகளிலிருந்து யூக்ளிட் வடிவியலைக் கட்டினார்; அவை <b>எடுகோள்கள்</b> எனப்படும். மற்ற அனைத்தும் அவற்றிலிருந்தே, படிப்படியாக, நிரூபிக்கப்படுகின்றன.","sw.roads3":"விதி 1: இரண்டு புள்ளிகள் வழியே <b>சரியாக ஒரே ஒரு</b> நேர்கோடு செல்கிறது. புள்ளிக்கோட்டுப் பாதைகளும் A, B ஐ இணைக்கின்றன, ஆனால் அவை வளைகின்றன, நீளமாகவும் உள்ளன.","sw.roads4":"விதி 2: நேர்கோட்டை நாம் விரும்பும் அளவு நீட்டலாம். B ஐத் தாண்டி இன்னும் பாதி தூரம் சென்றால் C ஐ அடைகிறோம்; அது A இலிருந்து {c} m தொலைவில் உள்ளது.","sw.roads5":"முயன்று பாருங்கள்: தூரத்தை மாற்றுங்கள். நேர்ச் சாலை இன்னும் ஒன்றே ஒன்றுதான்.","sw.goat1":"ஓர் ஆடு {d} m (மீட்டர்) நீளக் கயிற்றால் ஒரு கம்பத்தில் கட்டப்பட்டுள்ளது. கயிறு இறுக்கமாக இருக்க நடந்தால் அது ஒரு வட்டம் வரைகிறது.","sw.goat2":"யூக்ளிடின் விதி 3 (ஓர் <b>எடுகோள்</b>: நிரூபணம் இன்றி ஏற்கப்பட்ட தொடக்க விதி): எந்த மையத்துடனும் எந்த ஆரத்துடனும் (மையத்திலிருந்து விளிம்பு வரை உள்ள தூரம்) வட்டம் வரையலாம்.","sw.goat3":"கயிறுதான் ஆரம். சுற்றி நடக்கும் தூரம் 2 × π × {d} ≈ <b>{C} m</b> (π ≈ 3.14).","sw.goat4":"அது எட்டக்கூடிய புல் உள்ளே உள்ள வட்டப் பகுதி: π × {d} × {d} ≈ <b>{A} m²</b> (சதுர மீட்டர்).","sw.goat5":"முயன்று பாருங்கள்: கயிற்றை இரட்டிப்பாக்குங்கள். சுற்று இரட்டிப்பாகிறது, ஆனால் புல்லின் பரப்பு நான்கு மடங்காகிறது.","sw.rails1":"இரண்டு ரயில் தண்டவாளங்கள் ஒரு குறுக்குக் கட்டையை வெட்டுகின்றன. ஒரு பக்க உள் கோணங்கள் {a}, {b} (பாகைகள்).","sw.rails2":"யூக்ளிடின் விதி 5 (<b>இணைகோட்டு எடுகோள்</b>): ஒரு பக்கத்தின் இரண்டு உள் கோணங்களின் கூட்டுத்தொகை 180° ஐ விடக் குறைவாக இருந்தால், கோடுகள் அந்தப் பக்கத்தில் சந்திக்கின்றன.","sw.rails3":"{a} + {b} = <b>{s}</b>.","sw.railsPar":"சரியாக 180°: கோடுகள் <b>ஒருபோதும் சந்திப்பதில்லை</b>. அவை இணைகோடுகள், பாதுகாப்பான ரயில் தண்டவாளங்கள் போல.","sw.railsLessR":"இது 180° ஐ விடக் குறைவு. கோடுகள் ஒன்றை நோக்கி ஒன்று சாய்ந்து <b>வலப்பக்கம் சந்திக்கின்றன</b>. அப்படிப்பட்ட தண்டவாளங்கள் விபத்தை உண்டாக்கும்.","sw.railsLessL":"இது 180° ஐ விடக் குறைவு. கோடுகள் ஒன்றை நோக்கி ஒன்று சாய்ந்து <b>இடப்பக்கம் சந்திக்கின்றன</b>. அப்படிப்பட்ட தண்டவாளங்கள் விபத்தை உண்டாக்கும்.","sw.railsMoreR":"இது 180° ஐ விட அதிகம், எனவே மறுபக்கக் கோணங்களின் கூட்டுத்தொகை குறைவு. கோடுகள் ஒன்றை நோக்கி ஒன்று சாய்ந்து <b>வலப்பக்கம் சந்திக்கின்றன</b>. அப்படிப்பட்ட தண்டவாளங்கள் விபத்தை உண்டாக்கும்.","sw.railsMoreL":"இது 180° ஐ விட அதிகம், எனவே மறுபக்கக் கோணங்களின் கூட்டுத்தொகை குறைவு. கோடுகள் ஒன்றை நோக்கி ஒன்று சாய்ந்து <b>இடப்பக்கம் சந்திக்கின்றன</b>. அப்படிப்பட்ட தண்டவாளங்கள் விபத்தை உண்டாக்கும்.","sw.rails5":"முயன்று பாருங்கள்: இரண்டாம் கோட்டின் சுழற்சியை 0 ஆக்குங்கள். கோணங்களின் கூட்டுத்தொகை 180° ஆகி, கோடுகள் இணையாகின்றன.","sw.conv1":"ஒரு வடிவத்துக்கு நான்கு பக்கங்கள், ஒவ்வொன்றும் {d} m (மீட்டர்) நீளம், ஒரு மூலைக் கோணம் {a}.","sw.conv2":"\"அது சதுரம் என்றால், அதன் நான்கு பக்கங்களும் சமம்\" என்பது உண்மை. அதன் <b>மறுதலை</b> இரண்டு பகுதிகளையும் இடம் மாற்றுகிறது: \"நான்கு பக்கங்களும் சமம் என்றால், அது சதுரம்\". மறுதலையைத் தனியாகச் சரிபார்க்க வேண்டும்.","sw.convSq":"90° இல் இந்த வடிவம் சதுரம், எனவே இங்கே மறுதலை உண்மையாகத் தெரிகிறது.","sw.convRh":"இங்கே நான்கு பக்கங்களும் சமம், ஆனால் கோணம் {a}, 90° அல்ல: இது சாய்சதுரம் (ஒரு பக்கமாகத் தள்ளப்பட்ட சதுரம்), சதுரம் அல்ல.","sw.cexSq":"ஒரு விதியை உடைக்கும் ஓர் உதாரணம் <b>எதிர் எடுத்துக்காட்டு</b> எனப்படும். வேறு எந்தக் கோணமும் ஓர் எதிர் எடுத்துக்காட்டைத் தருகிறது, எனவே மறுதலை <b>பொய்</b>.","sw.cexRh":"ஒரு விதியை உடைக்கும் ஓர் உதாரணம் <b>எதிர் எடுத்துக்காட்டு</b> எனப்படும். இந்த வடிவமே ஓர் எதிர் எடுத்துக்காட்டு, எனவே மறுதலை <b>பொய்</b>.","sw.conv5":"முயன்று பாருங்கள்: கோணத்தை 90° ஆக்குங்கள். பிறகு மீண்டும் மாற்றுங்கள்: வேறு எந்தக் கோணமும் ஓர் எதிர் எடுத்துக்காட்டைத் தருகிறது.","sw.rib1":"நாடா A, நாடா B அளவு நீளம்; B, C அளவு நீளம்: ஒவ்வொன்றும் {d} m (மீட்டர்).","sw.rib2":"யூக்ளிட் <b>அடிக்கோள்கள்</b> எனப்படும் சில பொது அறிவு விதிகளையும் பயன்படுத்தினார்; அவை வடிவியலில் மட்டுமல்ல, கணிதம் முழுவதிலும் உண்மை.","sw.rib3":"ஒரே பொருளுக்குச் சமமானவை ஒன்றுக்கொன்று சமம்: A = B, B = C, எனவே <b>A = C</b> = {d} m.","sw.rib4":"முழுமை அதன் பகுதியை விடப் பெரியது: அதிலிருந்து வெட்டிய {k} m துண்டு {d} m நாடாவை விடக் குட்டையானது.","sw.rib5":"முயன்று பாருங்கள்: நீளத்தை மாற்றுங்கள். மூன்று நாடாக்களும் சமமாகவே இருக்கின்றன, ஒவ்வொரு துண்டும் அதன் நாடாவை விடக் குட்டையாகவே இருக்கிறது.",
  "name":"யூக்ளிடின் வடிவியல்: அடிக்கோள்கள், எடுகோள்கள், மறுதலைகள்",
  "fsub":"வரையறைகள் → அடிக்கோள்கள், எடுகோள்கள் → படிப்படியாக நிரூபித்த முன்மொழிவுகள் · மறுதலை 'எனில்', 'எனவே' பகுதிகளை மாற்றும் · ஒரு எதிர் எடுத்துக்காட்டு ஒரு கூற்றைப் பொய்யாக்கும்",
  "idea":"நிரூபணம் இன்றி ஏற்கப்பட்ட சில கூற்றுகளிலிருந்து யூக்ளிட் வடிவியலைக் கட்டினார்; மற்ற அனைத்தும் அவற்றிலிருந்து நிரூபிக்கப்படும், ஒரு கூற்றின் மறுதலையைத் தனியே நிரூபிக்க வேண்டும்.",
  "p.d":"நீளம் d","p.ang":"கோணம்","p.tilt":"இரண்டாம் கோட்டின் சுழற்சி",
  "ex.roads":"🏘️ இரண்டு ஊர்களின் வழியே ஒரே சாலை","ex.goat":"🐐 கயிற்றில் கட்டிய ஆடு: வட்ட எடுகோள்","ex.rails":"🚆 ரயில் தண்டவாளங்கள்: ஐந்தாம் எடுகோள்","ex.converse":"🔷 மறுதலையும் எதிர் எடுத்துக்காட்டும்","ex.ribbons":"🎀 சம நாடாக்கள்: யூக்ளிடின் அடிக்கோள்கள்",
  "v.lines":"A, B வழியே நேர்கோடுகள்","v.rope":"கயிறு (ஆரம்)","v.circ":"நடந்த வட்டம்","v.area":"மேயும் பரப்பு","v.a1":"ℓ₁ இல் உள் கோணம்","v.a2":"ℓ₂ இல் உள் கோணம்","v.sum":"கூடுதல்","v.meet":"கோடுகள் சந்திக்கும்",
  "v.sides":"ஒவ்வொரு பக்கம்","v.ang":"கோணம்","v.part":"பகுதி < முழுமை",
  "t1.roads":"எடுகோள் 1: இரண்டு புள்ளிகள் A, B ({d} m இடைவெளி) வழியே சரியாக ஒரே நேர்கோடு செல்லும். எடுகோள் 2: அதை எவ்வளவு வேண்டுமானாலும் நீட்டலாம்.",
  "t2.roads":"புள்ளியிட்ட பாதைகளும் A, B ஐ இணைக்கின்றன, ஆனால் ஒன்றுதான் நேரானது, அதுவே மிகக் குறுகியது.",
  "t.def":"வரையறைகள்: கோட்டுத்துண்டுக்கு இரண்டு முனைகள்; கதிருக்கு ஒன்று; கோணம் ஒரு புள்ளியிலிருந்து இரண்டு கதிர்கள்; செங்குத்துக் கோடுகள் 90° இல் சந்திக்கும்; ஒரே தளத்தின் இணைகோடுகள் சந்திப்பதில்லை; வட்டம் மையத்திலிருந்து சம தொலைவிலுள்ள எல்லாப் புள்ளிகளும்.",
  "t.euclid":"யூக்ளிடின் 'எலிமென்ட்ஸ்' (சுமார் கி.மு. 300) 23 வரையறைகள், 5 எடுகோள்கள், 5 பொதுக் கருத்துகளில் தொடங்கி 465 முன்மொழிவுகளை நிரூபித்தது.",
  "t1.goat":"எடுகோள் 3: எந்த மையத்துடனும் எந்த ஆரத்துடனும் வட்டம் வரையலாம். கயிறு ({d} m) ஆரம்; ஆடு {C} m நீள வட்டத்தில் நடக்கும்.",
  "t2.goat":"எடுகோள் 4: எல்லாச் செங்கோணங்களும் ஒன்றுக்கொன்று சமம்: மூலைமட்டம் செவ்வகத்தின் ஒவ்வொரு மூலையிலும் பொருந்தும்.",
  "t3.goat":"கேளுங்கள்: மேயும் பகுதி வட்டமா, வட்டப் பரப்பா? (எல்லை வட்டம்; தின்ற புல் உள்ளே உள்ள பரப்பு.)",
  "t1.rails":"ஒரே பக்க உள் கோணங்களின் கூடுதல் {s}°, ஒரு பக்கம் 180° ஐ விடக் குறைவு: எடுகோள் 5 படி கோடுகள் அந்தப் பக்கம் சந்திக்கும்.",
  "t1.par":"உள் கோணங்கள் {a}° + {b}° = 180°: கோடுகள் ஒருபோதும் சந்திக்காது. அவை தண்டவாளங்கள் போல இணை.",
  "t2.rails":"பிளேஃபேர் வடிவம்: ஒரு கோட்டின் மேல் இல்லாத புள்ளி வழியே அதற்கு இணையாகச் சரியாக ஒரே கோடு உண்டு.",
  "t3.rails":"2000 ஆண்டுகள் மக்கள் எடுகோள் 5 ஐ மற்ற நான்கிலிருந்து நிரூபிக்க முயன்றனர். முடியவில்லை: கோளத்தின் மேல் இணைகோடுகளே இல்லை (யூக்ளிடல்லாத வடிவியல்).",
  "t4.rails":"கேளுங்கள்: ஒரு பக்கத்தின் இரண்டு கோணங்கள் 88°, 92°. தண்டவாளங்கள் இணையா? (ஆம்: 88 + 92 = 180.)",
  "t1.conv":"P: 'நாற்கரம் ஒரு சதுரம்'. Q: 'அதன் நான்கு பக்கங்களும் சமம்'. P எனில் Q உண்மை. மறுதலை, Q எனில் P, இவற்றை மாற்றுகிறது.",
  "t2.conv":"இங்கே நான்கு பக்கங்களும் {d} m, ஆனால் கோணம் {a}°: சாய்சதுரம். ஒரே எதிர் எடுத்துக்காட்டு மறுதலை பொய் எனக் காட்டும்.",
  "t2.sq":"90° இல் இந்தச் சாய்சதுரம் சதுரம், ஆனால் வேறு எந்தக் கோணத்திலும் ஒரு எதிர் எடுத்துக்காட்டு மறுதலையைப் பொய்யாக்கப் போதும்.",
  "t3.conv":"சில மறுதலைகள் உண்மை: முக்கோணத்தின் பக்கங்கள் a² + b² = c² ஐ நிறைவு செய்தால் அது செங்கோண முக்கோணம் (பித்தாகரஸ் மறுதலை).",
  "t4.conv":"கேளுங்கள்: 'மழை பெய்தால் தரை ஈரமாகும்.' மறுதலை உண்மையா? (இல்லை: நீர்த்தெளிப்பானும் தரையை நனைக்கும்.)",
  "t1.rib":"நாடா A = நாடா B = {d} m, B = C, எனவே A = C: ஒன்றுக்குச் சமமானவை ஒன்றுக்கொன்று சமம்.",
  "t2.rib":"முழுமை அதன் பகுதியை விடப் பெரியது: {k} m துண்டு அது வெட்டப்பட்ட {d} m நாடாவை விடக் குறுகியது.",
  "t3.rib":"பிற அடிக்கோள்கள்: சமங்களுடன் சமங்களைக் கூட்டினால் சமம்; சமங்களிலிருந்து சமங்களைக் கழித்தால் சமம்; ஒன்றின் மேல் ஒன்று பொருந்துபவை சமம்.",
  "q1.roads":"பலகையில்: A, B, C இந்த வரிசையில் ஒரே நேர்கோட்டில் உள்ளன. AB = {d} m, BC = {e} m. AC காண்க.","s.whole":"முழுமை அதன் பகுதிகளின் கூடுதலுக்குச் சமம்: AC = AB + BC",
  "q1.goat":"பலகையில்: ஓர் ஆடு {d} m கயிற்றில் கட்டப்பட்டுள்ளது. முளையிலிருந்து எவ்வளவு தொலைவு வரை மேயலாம், அது நடக்கும் வட்டத்தின் நீளம் என்ன?","s.p3":"எடுகோள் 3: கயிறு வட்டத்தின் ஆரம்",
  "q1.rails":"பலகையில்: ஒரு கோடு இரண்டு கோடுகளை வெட்டுகிறது. ஒரு பக்க உள் கோணங்கள் {a}°, {b}°. கோடுகள் சந்திக்குமா?","s.p5":"எடுகோள் 5: ஒரு பக்க உள் கோணங்களின் கூடுதல் 180° ஐ விடக் குறைவானால் கோடுகள் அந்தப் பக்கம் சந்திக்கும்",
  "q1.conv":"பலகையில்: ஒரு நாற்கரத்தின் நான்கு பக்கங்களும் {d} m, ஒரு கோணம் {a}°. அது சதுரமா?","s.conv1":"சம பக்கங்கள் மட்டும் சதுரம் ஆகாது","s.conv2":"கோணம் 90°, எனவே இது சதுரம்","s.conv3":"கோணம் 90° அல்ல: இது சாய்சதுரம்",
  "a.yes":"ஆம்","a.no":"இல்லை: சாய்சதுரம் (எதிர் எடுத்துக்காட்டு)",
  "q1.rib":"பலகையில்: நாடா A = நாடா B, நாடா B = நாடா C, A = {d} m. C இன் நீளம் என்ன? எந்த அடிக்கோள்?","s.ax1":"ஒன்றுக்குச் சமமானவை ஒன்றுக்கொன்று சமம்",
  "q2":"மறுதலையை எழுதி அது உண்மையா எனக் கூறுக: '{s}'","s2a":"'எனில்' பகுதியையும் 'எனவே' பகுதியையும் மாற்றுக",
  "st1":"இரண்டு கோணங்கள் குத்தெதிர்க் கோணங்கள் எனில் அவை சமம்.","cv1":"இரண்டு கோணங்கள் சமம் எனில் அவை குத்தெதிர்க் கோணங்கள்.","av1":"பொய்: இரண்டு சம கோணங்கள் தொலைவில் இருக்கலாம்",
  "st2":"முக்கோணத்தின் மூன்று பக்கங்களும் சமம் எனில் மூன்று கோணங்களும் சமம்.","cv2":"முக்கோணத்தின் மூன்று கோணங்களும் சமம் எனில் மூன்று பக்கங்களும் சமம்.","av2":"உண்மை",
  "st3":"ஓர் எண் 6 ஆல் வகுபடும் எனில் அது 3 ஆல் வகுபடும்.","cv3":"ஓர் எண் 3 ஆல் வகுபடும் எனில் அது 6 ஆல் வகுபடும்.","av3":"பொய்: 9, 3 ஆல் வகுபடும், 6 ஆல் அல்ல",
  "q3":"ஒரு கோடு இரண்டு கோடுகளை வெட்டுகிறது. ஒரு பக்க உள் கோணங்கள் {a}°, {b}°. கோடுகள் இணையா?","a3s":"இல்லை: இந்தப் பக்கம் சந்திக்கும்","a3o":"இல்லை: மறு பக்கம் சந்திக்கும்",
  "q4.1":"கொடுக்கப்பட்ட ஒரு புள்ளி வழியே எத்தனை கோடுகள் செல்லலாம்?","s4.1":"புள்ளியைச் சுற்றி அளவுகோலைச் சுழற்றுக","a4.1":"எண்ணற்றவை",
  "q4.2":"இரண்டு வெவ்வேறு புள்ளிகள் வழியே எத்தனை நேர்கோடுகள் செல்லலாம்?","s4.2":"எடுகோள் 1","a4.2":"சரியாக ஒன்று",
  "q4.3":"இரண்டு வெவ்வேறு நேர்கோடுகள் எத்தனை புள்ளிகளில் சந்திக்கலாம்?","s4.3":"இரண்டு புள்ளிகளில் சந்தித்தால், அந்த இரண்டு புள்ளிகள் வழியே இரண்டு கோடுகள் செல்லும்","a4.3":"அதிகபட்சம் ஒன்று",
  "s4b":"படத்தைப் பற்றி அல்ல, எடுகோள்களைப் பற்றிச் சிந்தியுங்கள்",
  "q5":"எதிர் எடுத்துக்காட்டு தருக: '{s}'","s5a":"கூற்று தவறும் ஒரே எடுத்துக்காட்டு போதும்",
  "cl1":"ஒவ்வொரு பகா எண்ணும் ஒற்றை எண்.","ce1":"2 பகா எண், இரட்டை எண்ணும் கூட","ca1":"2",
  "cl2":"சம மூலைவிட்டங்கள் உள்ள நாற்கரம் சதுரம்.","ce2":"சதுரமல்லாத செவ்வகத்துக்கும் சம மூலைவிட்டங்கள் உண்டு","ca2":"4 cm × 6 cm செவ்வகம்",
  "cl3":"ஓர் எண்ணின் வர்க்கம் எப்போதும் அந்த எண்ணை விடப் பெரியது.","ce3":"0.5² = 0.25, இது சிறியது","ca3":"0.5 (அல்லது 1, அல்லது 0)",
  "c.p1":"A, B வழியே ஒரே கோடு","c.p2":"நீட்டலாம்","c.p3":"எந்த மையம், எந்த ஆரம்","c.meet":"சந்திக்கும்","c.never":"ஒருபோதும் இல்லை","c.right":"வலப்பக்கம்","c.left":"இடப்பக்கம்","c.par":"இணை: சந்திக்காது",
  "c.P":"சதுரம்","c.Q":"4 சம பக்கங்கள்","c.counter":"எதிர் எடுத்துக்காட்டு: சாய்சதுரம்","c.sq":"இது சதுரம்","c.whole":"முழுமை > பகுதி"
 },
 kn:{
  "sw.roads1":"A ಮತ್ತು B ಎಂಬ ಎರಡು ಹಳ್ಳಿಗಳ ನಡುವಿನ ದೂರ {d} m (ಮೀಟರ್). ಅವುಗಳನ್ನು ಎಷ್ಟು ನೇರ ರಸ್ತೆಗಳು ಸೇರಿಸಬಲ್ಲವು?","sw.roads2":"ಎಲ್ಲರೂ ಒಪ್ಪುವ ಕೆಲವು ಆರಂಭಿಕ ನಿಯಮಗಳಿಂದ ಯೂಕ್ಲಿಡ್ ರೇಖಾಗಣಿತವನ್ನು ಕಟ್ಟಿದರು; ಅವನ್ನು <b>ಆಧಾರ ಪ್ರತಿಜ್ಞೆಗಳು</b> ಎನ್ನುತ್ತಾರೆ. ಉಳಿದೆಲ್ಲವನ್ನೂ ಅವುಗಳಿಂದಲೇ, ಹಂತ ಹಂತವಾಗಿ, ಸಾಧಿಸಲಾಗುತ್ತದೆ.","sw.roads3":"ನಿಯಮ 1: ಎರಡು ಬಿಂದುಗಳ ಮೂಲಕ <b>ನಿಖರವಾಗಿ ಒಂದೇ</b> ಸರಳ ರೇಖೆ ಹಾದುಹೋಗುತ್ತದೆ. ಚುಕ್ಕೆ ದಾರಿಗಳೂ A ಮತ್ತು B ಯನ್ನು ಸೇರಿಸುತ್ತವೆ, ಆದರೆ ಅವು ಬಾಗುತ್ತವೆ ಮತ್ತು ಉದ್ದವಾಗಿವೆ.","sw.roads4":"ನಿಯಮ 2: ಸರಳ ರೇಖೆಯನ್ನು ನಮಗೆ ಬೇಕಾದಷ್ಟು ಉದ್ದ ಮಾಡಬಹುದು. B ದಾಟಿ ಇನ್ನೂ ಅರ್ಧ ದೂರ ಹೋದರೆ C ತಲುಪುತ್ತೇವೆ; ಅದು A ಯಿಂದ {c} m ದೂರದಲ್ಲಿದೆ.","sw.roads5":"ಪ್ರಯತ್ನಿಸಿ: ದೂರವನ್ನು ಬದಲಾಯಿಸಿ. ನೇರ ರಸ್ತೆ ಇನ್ನೂ ಒಂದೇ.","sw.goat1":"ಒಂದು ಮೇಕೆಯನ್ನು {d} m (ಮೀಟರ್) ಉದ್ದದ ಹಗ್ಗದಿಂದ ಕಂಬಕ್ಕೆ ಕಟ್ಟಲಾಗಿದೆ. ಹಗ್ಗ ಬಿಗಿಯಾಗಿರುವಂತೆ ನಡೆದರೆ ಅದು ಒಂದು ವೃತ್ತವನ್ನು ಎಳೆಯುತ್ತದೆ.","sw.goat2":"ಯೂಕ್ಲಿಡ್‌ನ ನಿಯಮ 3 (ಒಂದು <b>ಆಧಾರ ಪ್ರತಿಜ್ಞೆ</b>: ಸಾಧನೆ ಇಲ್ಲದೆ ಒಪ್ಪಿಕೊಂಡ ಆರಂಭಿಕ ನಿಯಮ): ಯಾವುದೇ ಕೇಂದ್ರ ಮತ್ತು ಯಾವುದೇ ತ್ರಿಜ್ಯದಿಂದ (ಕೇಂದ್ರದಿಂದ ಅಂಚಿನವರೆಗಿನ ದೂರ) ವೃತ್ತ ಎಳೆಯಬಹುದು.","sw.goat3":"ಹಗ್ಗವೇ ತ್ರಿಜ್ಯ. ಸುತ್ತಲಿನ ನಡಿಗೆ 2 × π × {d} ≈ <b>{C} m</b> (π ≈ 3.14).","sw.goat4":"ಅದು ತಲುಪಬಲ್ಲ ಹುಲ್ಲು ಒಳಗಿನ ವೃತ್ತ ಭಾಗ: π × {d} × {d} ≈ <b>{A} m²</b> (ಚದರ ಮೀಟರ್).","sw.goat5":"ಪ್ರಯತ್ನಿಸಿ: ಹಗ್ಗವನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿ. ನಡಿಗೆ ಎರಡರಷ್ಟಾಗುತ್ತದೆ, ಆದರೆ ಹುಲ್ಲಿನ ವಿಸ್ತೀರ್ಣ ನಾಲ್ಕರಷ್ಟಾಗುತ್ತದೆ.","sw.rails1":"ಎರಡು ರೈಲು ಹಳಿಗಳು ಒಂದು ಸ್ಲೀಪರ್ ಅನ್ನು ಛೇದಿಸುತ್ತವೆ. ಒಂದು ಬದಿಯ ಒಳ ಕೋನಗಳು {a} ಮತ್ತು {b} (ಡಿಗ್ರಿ).","sw.rails2":"ಯೂಕ್ಲಿಡ್‌ನ ನಿಯಮ 5 (<b>ಸಮಾಂತರ ಆಧಾರ ಪ್ರತಿಜ್ಞೆ</b>): ಒಂದು ಬದಿಯ ಎರಡು ಒಳ ಕೋನಗಳ ಮೊತ್ತ 180° ಗಿಂತ ಕಡಿಮೆಯಾದರೆ, ರೇಖೆಗಳು ಆ ಬದಿಯಲ್ಲೇ ಸಂಧಿಸುತ್ತವೆ.","sw.rails3":"{a} + {b} = <b>{s}</b>.","sw.railsPar":"ನಿಖರವಾಗಿ 180°: ರೇಖೆಗಳು <b>ಎಂದಿಗೂ ಸಂಧಿಸುವುದಿಲ್ಲ</b>. ಅವು ಸಮಾಂತರ, ಸುರಕ್ಷಿತ ರೈಲು ಹಳಿಗಳಂತೆ.","sw.railsLessR":"ಇದು 180° ಗಿಂತ ಕಡಿಮೆ. ರೇಖೆಗಳು ಒಂದರ ಕಡೆಗೆ ಇನ್ನೊಂದು ಬಾಗಿ <b>ಬಲಬದಿಯಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ</b>. ಅಂಥ ಹಳಿಗಳು ಅಪಘಾತಕ್ಕೆ ಕಾರಣವಾಗುತ್ತವೆ.","sw.railsLessL":"ಇದು 180° ಗಿಂತ ಕಡಿಮೆ. ರೇಖೆಗಳು ಒಂದರ ಕಡೆಗೆ ಇನ್ನೊಂದು ಬಾಗಿ <b>ಎಡಬದಿಯಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ</b>. ಅಂಥ ಹಳಿಗಳು ಅಪಘಾತಕ್ಕೆ ಕಾರಣವಾಗುತ್ತವೆ.","sw.railsMoreR":"ಇದು 180° ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಇನ್ನೊಂದು ಬದಿಯ ಕೋನಗಳ ಮೊತ್ತ ಕಡಿಮೆ. ರೇಖೆಗಳು ಒಂದರ ಕಡೆಗೆ ಇನ್ನೊಂದು ಬಾಗಿ <b>ಬಲಬದಿಯಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ</b>. ಅಂಥ ಹಳಿಗಳು ಅಪಘಾತಕ್ಕೆ ಕಾರಣವಾಗುತ್ತವೆ.","sw.railsMoreL":"ಇದು 180° ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಇನ್ನೊಂದು ಬದಿಯ ಕೋನಗಳ ಮೊತ್ತ ಕಡಿಮೆ. ರೇಖೆಗಳು ಒಂದರ ಕಡೆಗೆ ಇನ್ನೊಂದು ಬಾಗಿ <b>ಎಡಬದಿಯಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ</b>. ಅಂಥ ಹಳಿಗಳು ಅಪಘಾತಕ್ಕೆ ಕಾರಣವಾಗುತ್ತವೆ.","sw.rails5":"ಪ್ರಯತ್ನಿಸಿ: ಎರಡನೇ ರೇಖೆಯ ತಿರುವನ್ನು 0 ಮಾಡಿ. ಕೋನಗಳ ಮೊತ್ತ 180° ಆಗುತ್ತದೆ, ರೇಖೆಗಳು ಸಮಾಂತರವಾಗುತ್ತವೆ.","sw.conv1":"ಒಂದು ಆಕೃತಿಗೆ ನಾಲ್ಕು ಬಾಹುಗಳಿವೆ, ಪ್ರತಿಯೊಂದೂ {d} m (ಮೀಟರ್) ಉದ್ದ, ಮತ್ತು ಒಂದು ಮೂಲೆಯ ಕೋನ {a}.","sw.conv2":"\"ಅದು ಚೌಕವಾದರೆ, ಅದರ ನಾಲ್ಕೂ ಬಾಹುಗಳು ಸಮ\" ಎಂಬುದು ಸತ್ಯ. ಅದರ <b>ವಿಲೋಮ</b> ಎರಡು ಭಾಗಗಳನ್ನು ಅದಲುಬದಲು ಮಾಡುತ್ತದೆ: \"ನಾಲ್ಕೂ ಬಾಹುಗಳು ಸಮವಾದರೆ, ಅದು ಚೌಕ\". ವಿಲೋಮವನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಪರಿಶೀಲಿಸಬೇಕು.","sw.convSq":"90° ನಲ್ಲಿ ಈ ಆಕೃತಿ ಚೌಕ, ಆದ್ದರಿಂದ ಇಲ್ಲಿ ವಿಲೋಮ ಸತ್ಯವೆಂದು ತೋರುತ್ತದೆ.","sw.convRh":"ಇಲ್ಲಿ ನಾಲ್ಕೂ ಬಾಹುಗಳು ಸಮ, ಆದರೆ ಕೋನ {a}, 90° ಅಲ್ಲ: ಇದು ವಜ್ರಾಕೃತಿ (ಒಂದು ಕಡೆಗೆ ತಳ್ಳಿದ ಚೌಕ), ಚೌಕವಲ್ಲ.","sw.cexSq":"ಒಂದು ನಿಯಮವನ್ನು ಮುರಿಯುವ ಒಂದು ಉದಾಹರಣೆಯನ್ನು <b>ಪ್ರತಿ ಉದಾಹರಣೆ</b> ಎನ್ನುತ್ತಾರೆ. ಬೇರೆ ಯಾವುದೇ ಕೋನ ಒಂದು ಪ್ರತಿ ಉದಾಹರಣೆ ಕೊಡುತ್ತದೆ, ಆದ್ದರಿಂದ ವಿಲೋಮ <b>ಸುಳ್ಳು</b>.","sw.cexRh":"ಒಂದು ನಿಯಮವನ್ನು ಮುರಿಯುವ ಒಂದು ಉದಾಹರಣೆಯನ್ನು <b>ಪ್ರತಿ ಉದಾಹರಣೆ</b> ಎನ್ನುತ್ತಾರೆ. ಈ ಆಕೃತಿಯೇ ಒಂದು ಪ್ರತಿ ಉದಾಹರಣೆ, ಆದ್ದರಿಂದ ವಿಲೋಮ <b>ಸುಳ್ಳು</b>.","sw.conv5":"ಪ್ರಯತ್ನಿಸಿ: ಕೋನವನ್ನು 90° ಮಾಡಿ. ನಂತರ ಮತ್ತೆ ಬದಲಾಯಿಸಿ: ಬೇರೆ ಯಾವುದೇ ಕೋನ ಒಂದು ಪ್ರತಿ ಉದಾಹರಣೆ ಕೊಡುತ್ತದೆ.","sw.rib1":"ರಿಬ್ಬನ್ A, ರಿಬ್ಬನ್ B ಯಷ್ಟೇ ಉದ್ದ; B, C ಯಷ್ಟೇ ಉದ್ದ: ಪ್ರತಿಯೊಂದೂ {d} m (ಮೀಟರ್).","sw.rib2":"ಯೂಕ್ಲಿಡ್ <b>ಸ್ವಯಂಸಿದ್ಧಗಳು</b> ಎಂಬ ಕೆಲವು ಸಾಮಾನ್ಯ ತಿಳಿವಿನ ನಿಯಮಗಳನ್ನೂ ಬಳಸಿದರು; ಅವು ರೇಖಾಗಣಿತದಲ್ಲಿ ಮಾತ್ರವಲ್ಲ, ಇಡೀ ಗಣಿತದಲ್ಲಿ ಸತ್ಯ.","sw.rib3":"ಒಂದೇ ವಸ್ತುವಿಗೆ ಸಮವಾದವು ಪರಸ್ಪರ ಸಮ: A = B ಮತ್ತು B = C, ಆದ್ದರಿಂದ <b>A = C</b> = {d} m.","sw.rib4":"ಪೂರ್ಣವು ಅದರ ಭಾಗಕ್ಕಿಂತ ದೊಡ್ಡದು: ಅದರಿಂದ ಕತ್ತರಿಸಿದ {k} m ತುಂಡು {d} m ರಿಬ್ಬನ್‌ಗಿಂತ ಚಿಕ್ಕದು.","sw.rib5":"ಪ್ರಯತ್ನಿಸಿ: ಉದ್ದವನ್ನು ಬದಲಾಯಿಸಿ. ಮೂರೂ ರಿಬ್ಬನ್‌ಗಳು ಸಮವಾಗಿಯೇ ಇರುತ್ತವೆ, ಪ್ರತಿ ತುಂಡೂ ಅದರ ರಿಬ್ಬನ್‌ಗಿಂತ ಚಿಕ್ಕದಾಗಿಯೇ ಇರುತ್ತದೆ.",
  "name":"ಯೂಕ್ಲಿಡ್‌ನ ರೇಖಾಗಣಿತ: ಸ್ವಯಂಸಿದ್ಧಗಳು, ಆಧಾರ ಪ್ರತಿಜ್ಞೆಗಳು, ವಿಲೋಮಗಳು",
  "fsub":"ವ್ಯಾಖ್ಯೆಗಳು → ಸ್ವಯಂಸಿದ್ಧಗಳು, ಆಧಾರ ಪ್ರತಿಜ್ಞೆಗಳು → ಹಂತ ಹಂತವಾಗಿ ಸಾಧಿಸಿದ ಪ್ರತಿಜ್ಞೆಗಳು · ವಿಲೋಮವು 'ಆದರೆ' ಮತ್ತು 'ಆಗ' ಭಾಗಗಳನ್ನು ಬದಲಿಸುತ್ತದೆ · ಒಂದು ಪ್ರತಿ ಉದಾಹರಣೆ ಹೇಳಿಕೆಯನ್ನು ತಪ್ಪೆಂದು ತೋರಿಸುತ್ತದೆ",
  "idea":"ಸಾಧನೆ ಇಲ್ಲದೆ ಒಪ್ಪಿಕೊಂಡ ಕೆಲವು ಹೇಳಿಕೆಗಳಿಂದ ಯೂಕ್ಲಿಡ್ ರೇಖಾಗಣಿತವನ್ನು ಕಟ್ಟಿದರು; ಉಳಿದೆಲ್ಲವನ್ನೂ ಅವುಗಳಿಂದ ಸಾಧಿಸಲಾಗುತ್ತದೆ, ಹೇಳಿಕೆಯ ವಿಲೋಮವನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಸಾಧಿಸಬೇಕು.",
  "p.d":"ಉದ್ದ d","p.ang":"ಕೋನ","p.tilt":"ಎರಡನೇ ರೇಖೆಯ ತಿರುವು",
  "ex.roads":"🏘️ ಎರಡು ಹಳ್ಳಿಗಳ ಮೂಲಕ ಒಂದೇ ರಸ್ತೆ","ex.goat":"🐐 ಹಗ್ಗಕ್ಕೆ ಕಟ್ಟಿದ ಮೇಕೆ: ವೃತ್ತದ ಆಧಾರ ಪ್ರತಿಜ್ಞೆ","ex.rails":"🚆 ರೈಲು ಹಳಿಗಳು: ಐದನೇ ಆಧಾರ ಪ್ರತಿಜ್ಞೆ","ex.converse":"🔷 ವಿಲೋಮ ಮತ್ತು ಪ್ರತಿ ಉದಾಹರಣೆ","ex.ribbons":"🎀 ಸಮ ರಿಬ್ಬನ್‌ಗಳು: ಯೂಕ್ಲಿಡ್‌ನ ಸ್ವಯಂಸಿದ್ಧಗಳು",
  "v.lines":"A, B ಮೂಲಕ ಸರಳರೇಖೆಗಳು","v.rope":"ಹಗ್ಗ (ತ್ರಿಜ್ಯ)","v.circ":"ನಡೆದ ವೃತ್ತ","v.area":"ಮೇಯುವ ವಿಸ್ತೀರ್ಣ","v.a1":"ℓ₁ ಮೇಲಿನ ಒಳ ಕೋನ","v.a2":"ℓ₂ ಮೇಲಿನ ಒಳ ಕೋನ","v.sum":"ಮೊತ್ತ","v.meet":"ರೇಖೆಗಳು ಸಂಧಿಸುತ್ತವೆ",
  "v.sides":"ಪ್ರತಿ ಬಾಹು","v.ang":"ಕೋನ","v.part":"ಭಾಗ < ಪೂರ್ಣ",
  "t1.roads":"ಆಧಾರ ಪ್ರತಿಜ್ಞೆ 1: ಎರಡು ಬಿಂದುಗಳು A, B ({d} m ಅಂತರ) ಮೂಲಕ ನಿಖರವಾಗಿ ಒಂದೇ ಸರಳರೇಖೆ ಹೋಗುತ್ತದೆ. ಆಧಾರ ಪ್ರತಿಜ್ಞೆ 2: ಅದನ್ನು ಎಷ್ಟು ಬೇಕಾದರೂ ವಿಸ್ತರಿಸಬಹುದು.",
  "t2.roads":"ಚುಕ್ಕೆ ದಾರಿಗಳೂ A, B ಯನ್ನು ಸೇರಿಸುತ್ತವೆ, ಆದರೆ ಒಂದೇ ನೇರ, ಅದೇ ಅತಿ ಚಿಕ್ಕದು.",
  "t.def":"ವ್ಯಾಖ್ಯೆಗಳು: ರೇಖಾಖಂಡಕ್ಕೆ ಎರಡು ತುದಿಗಳು; ಕಿರಣಕ್ಕೆ ಒಂದು; ಕೋನ ಒಂದು ಬಿಂದುವಿನಿಂದ ಎರಡು ಕಿರಣಗಳು; ಲಂಬ ರೇಖೆಗಳು 90° ಯಲ್ಲಿ ಸೇರುತ್ತವೆ; ಒಂದೇ ಸಮತಲದ ಸಮಾಂತರ ರೇಖೆಗಳು ಎಂದೂ ಸೇರುವುದಿಲ್ಲ; ವೃತ್ತ ಕೇಂದ್ರದಿಂದ ಸಮ ದೂರದ ಎಲ್ಲಾ ಬಿಂದುಗಳು.",
  "t.euclid":"ಯೂಕ್ಲಿಡ್‌ನ 'ಎಲಿಮೆಂಟ್ಸ್' (ಸುಮಾರು ಕ್ರಿ.ಪೂ. 300) 23 ವ್ಯಾಖ್ಯೆಗಳು, 5 ಆಧಾರ ಪ್ರತಿಜ್ಞೆಗಳು, 5 ಸಾಮಾನ್ಯ ಕಲ್ಪನೆಗಳಿಂದ ಆರಂಭಿಸಿ 465 ಪ್ರತಿಜ್ಞೆಗಳನ್ನು ಸಾಧಿಸಿತು.",
  "t1.goat":"ಆಧಾರ ಪ್ರತಿಜ್ಞೆ 3: ಯಾವುದೇ ಕೇಂದ್ರ ಮತ್ತು ಯಾವುದೇ ತ್ರಿಜ್ಯದಿಂದ ವೃತ್ತ ಎಳೆಯಬಹುದು. ಹಗ್ಗ ({d} m) ತ್ರಿಜ್ಯ; ಮೇಕೆ {C} m ಉದ್ದದ ವೃತ್ತದಲ್ಲಿ ನಡೆಯುತ್ತದೆ.",
  "t2.goat":"ಆಧಾರ ಪ್ರತಿಜ್ಞೆ 4: ಎಲ್ಲಾ ಲಂಬಕೋನಗಳು ಪರಸ್ಪರ ಸಮ: ಸೆಟ್ ಸ್ಕ್ವೇರ್ ಆಯತದ ಪ್ರತಿ ಮೂಲೆಯಲ್ಲೂ ಹೊಂದುತ್ತದೆ.",
  "t3.goat":"ಕೇಳಿ: ಮೇಯುವ ಭಾಗ ವೃತ್ತವೇ, ವೃತ್ತಾಕಾರದ ಪ್ರದೇಶವೇ? (ಅಂಚು ವೃತ್ತ; ತಿಂದ ಹುಲ್ಲು ಒಳಗಿನ ಪ್ರದೇಶ.)",
  "t1.rails":"ಒಂದೇ ಬದಿಯ ಒಳ ಕೋನಗಳ ಮೊತ್ತ {s}°, ಒಂದು ಬದಿಯಲ್ಲಿ 180° ಗಿಂತ ಕಡಿಮೆ: ಆಧಾರ ಪ್ರತಿಜ್ಞೆ 5 ರ ಪ್ರಕಾರ ರೇಖೆಗಳು ಆ ಬದಿಯಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ.",
  "t1.par":"ಒಳ ಕೋನಗಳು {a}° + {b}° = 180°: ರೇಖೆಗಳು ಎಂದೂ ಸಂಧಿಸುವುದಿಲ್ಲ. ಅವು ಹಳಿಗಳಂತೆ ಸಮಾಂತರ.",
  "t2.rails":"ಪ್ಲೇಫೇರ್ ರೂಪ: ಒಂದು ರೇಖೆಯ ಮೇಲಿಲ್ಲದ ಬಿಂದುವಿನ ಮೂಲಕ ಅದಕ್ಕೆ ಸಮಾಂತರವಾದ ನಿಖರವಾಗಿ ಒಂದೇ ರೇಖೆ ಇದೆ.",
  "t3.rails":"2000 ವರ್ಷಗಳ ಕಾಲ ಜನರು ಆಧಾರ ಪ್ರತಿಜ್ಞೆ 5 ನ್ನು ಉಳಿದ ನಾಲ್ಕರಿಂದ ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸಿದರು. ವಿಫಲರಾದರು: ಗೋಳದ ಮೇಲೆ ಸಮಾಂತರ ರೇಖೆಗಳೇ ಇಲ್ಲ (ಯೂಕ್ಲಿಡೇತರ ರೇಖಾಗಣಿತ).",
  "t4.rails":"ಕೇಳಿ: ಒಂದು ಬದಿಯ ಎರಡು ಕೋನಗಳು 88° ಮತ್ತು 92°. ಹಳಿಗಳು ಸಮಾಂತರವೇ? (ಹೌದು: 88 + 92 = 180.)",
  "t1.conv":"P: 'ಚತುರ್ಭುಜ ಒಂದು ಚೌಕ'. Q: 'ಅದರ ನಾಲ್ಕು ಬಾಹುಗಳು ಸಮ'. P ಆದರೆ Q ಸತ್ಯ. ವಿಲೋಮ, Q ಆದರೆ P, ಇವನ್ನು ಬದಲಿಸುತ್ತದೆ.",
  "t2.conv":"ಇಲ್ಲಿ ನಾಲ್ಕೂ ಬಾಹುಗಳು {d} m ಆದರೆ ಕೋನ {a}°: ವಜ್ರಾಕೃತಿ. ಒಂದೇ ಪ್ರತಿ ಉದಾಹರಣೆ ವಿಲೋಮ ಸುಳ್ಳೆಂದು ತೋರಿಸುತ್ತದೆ.",
  "t2.sq":"90° ಯಲ್ಲಿ ಈ ವಜ್ರಾಕೃತಿ ಚೌಕ, ಆದರೆ ಬೇರೆ ಯಾವುದೇ ಕೋನದಲ್ಲಿ ಒಂದು ಪ್ರತಿ ಉದಾಹರಣೆ ವಿಲೋಮವನ್ನು ಸುಳ್ಳಾಗಿಸಲು ಸಾಕು.",
  "t3.conv":"ಕೆಲವು ವಿಲೋಮಗಳು ಸತ್ಯ: ತ್ರಿಭುಜದ ಬಾಹುಗಳು a² + b² = c² ಅನ್ನು ಪೂರೈಸಿದರೆ ಅದು ಲಂಬಕೋನ ತ್ರಿಭುಜ (ಪೈಥಾಗೊರಸ್ ವಿಲೋಮ).",
  "t4.conv":"ಕೇಳಿ: 'ಮಳೆ ಬರುತ್ತಿದ್ದರೆ ನೆಲ ಒದ್ದೆಯಾಗಿರುತ್ತದೆ.' ವಿಲೋಮ ಸತ್ಯವೇ? (ಇಲ್ಲ: ನೀರಿನ ಸಿಂಪಡಕವೂ ನೆಲವನ್ನು ಒದ್ದೆ ಮಾಡುತ್ತದೆ.)",
  "t1.rib":"ರಿಬ್ಬನ್ A = ರಿಬ್ಬನ್ B = {d} m ಮತ್ತು B = C, ಆದ್ದರಿಂದ A = C: ಒಂದೇ ವಸ್ತುವಿಗೆ ಸಮವಾದವು ಪರಸ್ಪರ ಸಮ.",
  "t2.rib":"ಪೂರ್ಣವು ಅದರ ಭಾಗಕ್ಕಿಂತ ದೊಡ್ಡದು: {k} m ತುಂಡು ಅದನ್ನು ಕತ್ತರಿಸಿದ {d} m ರಿಬ್ಬನ್‌ಗಿಂತ ಚಿಕ್ಕದು.",
  "t3.rib":"ಇತರ ಸ್ವಯಂಸಿದ್ಧಗಳು: ಸಮಗಳಿಗೆ ಸಮಗಳನ್ನು ಕೂಡಿಸಿದರೆ ಸಮ; ಸಮಗಳಿಂದ ಸಮಗಳನ್ನು ಕಳೆದರೆ ಸಮ; ಒಂದರ ಮೇಲೊಂದು ಹೊಂದುವವು ಸಮ.",
  "q1.roads":"ಫಲಕದಲ್ಲಿ: A, B, C ಈ ಕ್ರಮದಲ್ಲಿ ಒಂದೇ ಸರಳರೇಖೆಯ ಮೇಲಿವೆ. AB = {d} m, BC = {e} m. AC ಕಂಡುಹಿಡಿಯಿರಿ.","s.whole":"ಪೂರ್ಣವು ಅದರ ಭಾಗಗಳ ಮೊತ್ತಕ್ಕೆ ಸಮ: AC = AB + BC",
  "q1.goat":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಮೇಕೆಯನ್ನು {d} m ಹಗ್ಗದಿಂದ ಕಟ್ಟಲಾಗಿದೆ. ಗೂಟದಿಂದ ಎಷ್ಟು ದೂರ ಮೇಯಬಹುದು, ಅದು ನಡೆಯುವ ವೃತ್ತ ಎಷ್ಟು ಉದ್ದ?","s.p3":"ಆಧಾರ ಪ್ರತಿಜ್ಞೆ 3: ಹಗ್ಗ ವೃತ್ತದ ತ್ರಿಜ್ಯ",
  "q1.rails":"ಫಲಕದಲ್ಲಿ: ಒಂದು ರೇಖೆ ಎರಡು ರೇಖೆಗಳನ್ನು ಛೇದಿಸುತ್ತದೆ. ಒಂದು ಬದಿಯ ಒಳ ಕೋನಗಳು {a}° ಮತ್ತು {b}°. ರೇಖೆಗಳು ಸಂಧಿಸುತ್ತವೆಯೇ?","s.p5":"ಆಧಾರ ಪ್ರತಿಜ್ಞೆ 5: ಒಂದು ಬದಿಯ ಒಳ ಕೋನಗಳ ಮೊತ್ತ 180° ಗಿಂತ ಕಡಿಮೆ ಇದ್ದರೆ ರೇಖೆಗಳು ಆ ಬದಿಯಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ",
  "q1.conv":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಚತುರ್ಭುಜದ ನಾಲ್ಕು ಬಾಹುಗಳು {d} m ಮತ್ತು ಒಂದು ಕೋನ {a}°. ಅದು ಚೌಕವೇ?","s.conv1":"ಸಮ ಬಾಹುಗಳು ಮಾತ್ರ ಚೌಕವನ್ನು ಕೊಡುವುದಿಲ್ಲ","s.conv2":"ಕೋನ 90°, ಆದ್ದರಿಂದ ಇದು ಚೌಕ","s.conv3":"ಕೋನ 90° ಅಲ್ಲ: ಇದು ವಜ್ರಾಕೃತಿ",
  "a.yes":"ಹೌದು","a.no":"ಇಲ್ಲ: ವಜ್ರಾಕೃತಿ (ಪ್ರತಿ ಉದಾಹರಣೆ)",
  "q1.rib":"ಫಲಕದಲ್ಲಿ: ರಿಬ್ಬನ್ A = ರಿಬ್ಬನ್ B, ರಿಬ್ಬನ್ B = ರಿಬ್ಬನ್ C, A = {d} m. C ಎಷ್ಟು ಉದ್ದ? ಯಾವ ಸ್ವಯಂಸಿದ್ಧ?","s.ax1":"ಒಂದೇ ವಸ್ತುವಿಗೆ ಸಮವಾದವು ಪರಸ್ಪರ ಸಮ",
  "q2":"ವಿಲೋಮವನ್ನು ಬರೆದು ಅದು ಸತ್ಯವೇ ಎಂದು ಹೇಳಿ: '{s}'","s2a":"'ಆದರೆ' ಭಾಗ ಮತ್ತು 'ಆಗ' ಭಾಗವನ್ನು ಅದಲುಬದಲು ಮಾಡಿ",
  "st1":"ಎರಡು ಕೋನಗಳು ಶೃಂಗಾಭಿಮುಖ ಕೋನಗಳಾದರೆ ಅವು ಸಮ.","cv1":"ಎರಡು ಕೋನಗಳು ಸಮವಾದರೆ ಅವು ಶೃಂಗಾಭಿಮುಖ ಕೋನಗಳು.","av1":"ಸುಳ್ಳು: ಎರಡು ಸಮ ಕೋನಗಳು ದೂರ ದೂರ ಇರಬಹುದು",
  "st2":"ತ್ರಿಭುಜದ ಮೂರು ಬಾಹುಗಳು ಸಮವಾದರೆ ಮೂರು ಕೋನಗಳು ಸಮ.","cv2":"ತ್ರಿಭುಜದ ಮೂರು ಕೋನಗಳು ಸಮವಾದರೆ ಮೂರು ಬಾಹುಗಳು ಸಮ.","av2":"ಸತ್ಯ",
  "st3":"ಒಂದು ಸಂಖ್ಯೆ 6 ರಿಂದ ಭಾಗವಾದರೆ ಅದು 3 ರಿಂದ ಭಾಗವಾಗುತ್ತದೆ.","cv3":"ಒಂದು ಸಂಖ್ಯೆ 3 ರಿಂದ ಭಾಗವಾದರೆ ಅದು 6 ರಿಂದ ಭಾಗವಾಗುತ್ತದೆ.","av3":"ಸುಳ್ಳು: 9, 3 ರಿಂದ ಭಾಗವಾಗುತ್ತದೆ ಆದರೆ 6 ರಿಂದ ಅಲ್ಲ",
  "q3":"ಒಂದು ರೇಖೆ ಎರಡು ರೇಖೆಗಳನ್ನು ಛೇದಿಸುತ್ತದೆ. ಒಂದು ಬದಿಯ ಒಳ ಕೋನಗಳು {a}° ಮತ್ತು {b}°. ರೇಖೆಗಳು ಸಮಾಂತರವೇ?","a3s":"ಇಲ್ಲ: ಈ ಬದಿಯಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ","a3o":"ಇಲ್ಲ: ಇನ್ನೊಂದು ಬದಿಯಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ",
  "q4.1":"ಕೊಟ್ಟ ಒಂದು ಬಿಂದುವಿನ ಮೂಲಕ ಎಷ್ಟು ರೇಖೆಗಳು ಹೋಗಬಹುದು?","s4.1":"ಬಿಂದುವಿನ ಸುತ್ತ ಅಳತೆಪಟ್ಟಿಯನ್ನು ತಿರುಗಿಸಿ","a4.1":"ಅನಂತ",
  "q4.2":"ಎರಡು ಬೇರೆ ಬಿಂದುಗಳ ಮೂಲಕ ಎಷ್ಟು ಸರಳರೇಖೆಗಳು ಹೋಗಬಹುದು?","s4.2":"ಆಧಾರ ಪ್ರತಿಜ್ಞೆ 1","a4.2":"ನಿಖರವಾಗಿ ಒಂದು",
  "q4.3":"ಎರಡು ಬೇರೆ ಸರಳರೇಖೆಗಳು ಎಷ್ಟು ಬಿಂದುಗಳಲ್ಲಿ ಸಂಧಿಸಬಹುದು?","s4.3":"ಎರಡು ಬಿಂದುಗಳಲ್ಲಿ ಸಂಧಿಸಿದರೆ ಆ ಎರಡು ಬಿಂದುಗಳ ಮೂಲಕ ಎರಡು ರೇಖೆಗಳು ಹೋಗುತ್ತವೆ","a4.3":"ಗರಿಷ್ಠ ಒಂದು",
  "s4b":"ಚಿತ್ರದ ಬಗ್ಗೆ ಅಲ್ಲ, ಆಧಾರ ಪ್ರತಿಜ್ಞೆಗಳ ಬಗ್ಗೆ ಯೋಚಿಸಿ",
  "q5":"ಪ್ರತಿ ಉದಾಹರಣೆ ಕೊಡಿ: '{s}'","s5a":"ಹೇಳಿಕೆ ತಪ್ಪುವ ಒಂದು ಉದಾಹರಣೆ ಸಾಕು",
  "cl1":"ಪ್ರತಿ ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆಯೂ ಬೆಸ.","ce1":"2 ಅವಿಭಾಜ್ಯ ಮತ್ತು ಸರಿ","ca1":"2",
  "cl2":"ಸಮ ಕರ್ಣಗಳ ಚತುರ್ಭುಜ ಚೌಕ.","ce2":"ಚೌಕವಲ್ಲದ ಆಯತಕ್ಕೂ ಸಮ ಕರ್ಣಗಳಿವೆ","ca2":"4 cm × 6 cm ಆಯತ",
  "cl3":"ಒಂದು ಸಂಖ್ಯೆಯ ವರ್ಗ ಯಾವಾಗಲೂ ಆ ಸಂಖ್ಯೆಗಿಂತ ದೊಡ್ಡದು.","ce3":"0.5² = 0.25, ಇದು ಚಿಕ್ಕದು","ca3":"0.5 (ಅಥವಾ 1, ಅಥವಾ 0)",
  "c.p1":"A, B ಮೂಲಕ ಒಂದೇ ರೇಖೆ","c.p2":"ವಿಸ್ತರಿಸಬಹುದು","c.p3":"ಯಾವುದೇ ಕೇಂದ್ರ, ಯಾವುದೇ ತ್ರಿಜ್ಯ","c.meet":"ಸಂಧಿಸುತ್ತವೆ","c.never":"ಎಂದೂ ಇಲ್ಲ","c.right":"ಬಲಕ್ಕೆ","c.left":"ಎಡಕ್ಕೆ","c.par":"ಸಮಾಂತರ: ಸಂಧಿಸುವುದಿಲ್ಲ",
  "c.P":"ಚೌಕ","c.Q":"4 ಸಮ ಬಾಹುಗಳು","c.counter":"ಪ್ರತಿ ಉದಾಹರಣೆ: ವಜ್ರಾಕೃತಿ","c.sq":"ಇದು ಚೌಕ","c.whole":"ಪೂರ್ಣ > ಭಾಗ"
 }
},
kw:{
  en:{law:["euclid's","axiom","postulate","proposition","converse","counterexample","common notion","fifth postulate"],
    eb:["euclid's postulate","euclid's axiom","fifth postulate","a counterexample"],
    ex:{roads:["two villages","two points","one straight","straight road","first postulate"],goat:["goat","rope","tied","third postulate","circle postulate"],rails:["railway tracks","fifth postulate","parallel postulate","interior angles"],
      converse:["converse","counterexample","proposition","rhombus"],ribbons:["ribbon","equal to the same","whole is greater","axioms"]},
    param:{d:["length"],ang:["angle"]}},
  es:{law:["euclides","axioma","postulado","proposición","recíproco","contraejemplo","noción común"],
    eb:["postulado de euclides","quinto postulado","un contraejemplo"],
    ex:{roads:["dos pueblos","dos puntos","camino recto"],goat:["cabra","cuerda","atada"],rails:["vías del tren","rieles","quinto postulado","ángulos interiores"],converse:["recíproco","contraejemplo","proposición"],ribbons:["cinta","iguales a una misma","el todo"]},
    param:{d:["longitud"],ang:["ángulo"]}},
  hi:{law:["यूक्लिड","अभिगृहीत","अभिधारणा","प्रतिज्ञप्ति","विलोम","प्रति-उदाहरण","प्रति उदाहरण"],
    eb:["यूक्लिड की अभिधारणा","यूक्लिड के अभिगृहीत","प्रति-उदाहरण","प्रति उदाहरण"],
    ex:{roads:["दो गाँव","दो बिंदु","सीधी सड़क"],goat:["बकरी","रस्सी","बँधी"],rails:["रेल","पटरी","पाँचवीं अभिधारणा","अंतः कोण"],converse:["विलोम","प्रति-उदाहरण","प्रति उदाहरण","प्रतिज्ञप्ति"],ribbons:["फीता","फीते","बराबर वस्तुएँ"]},
    param:{d:["लंबाई"],ang:["कोण"]}},
  te:{law:["యూక్లిడ్","స్వయం సిద్ధ","స్వీకృత","ప్రతిపాదన","విపర్యయ","ప్రత్యుదాహరణ"],
    eb:["యూక్లిడ్ స్వీకృత","యూక్లిడ్ స్వయం సిద్ధ","ప్రత్యుదాహరణ"],
    ex:{roads:["రెండు గ్రామాల","రెండు బిందువుల","సరళ రోడ్డు"],goat:["మేక","తాడు"],rails:["రైలు పట్టా","పట్టాలు","ఐదో స్వీకృత","అంతర కోణ"],converse:["విపర్యయ","ప్రత్యుదాహరణ","ప్రతిపాదన"],ribbons:["రిబ్బన్","సమానమైనవి"]},
    param:{d:["పొడవు"],ang:["కోణం"]}},
  ta:{law:["யூக்ளிட்","அடிக்கோள்","எடுகோள்","முன்மொழிவு","மறுதலை","எதிர் எடுத்துக்காட்டு"],
    eb:["யூக்ளிடின் அடிக்கோள்","யூக்ளிடின் எடுகோள்","ஐந்தாம் எடுகோள்","எதிர் எடுத்துக்காட்டு"],
    ex:{roads:["இரண்டு ஊர்","இரண்டு புள்ளி","நேரான சாலை"],goat:["ஆடு","கயிறு"],rails:["ஐந்தாம் எடுகோள்","உள் கோணங்கள்"],converse:["மறுதலை","எதிர் எடுத்துக்காட்டு","முன்மொழிவு"],ribbons:["நாடா","சமமானவை"]},
    param:{d:["நீளம்"],ang:["கோணம்"]}},
  kn:{law:["ಯೂಕ್ಲಿಡ್","ಸ್ವಯಂಸಿದ್ಧ","ಆಧಾರ ಪ್ರತಿಜ್ಞೆ","ಪ್ರತಿಜ್ಞೆ","ವಿಲೋಮ","ಪ್ರತಿ ಉದಾಹರಣೆ"],
    eb:["ಯೂಕ್ಲಿಡ್‌ನ ಆಧಾರ","ಆಧಾರ ಪ್ರತಿಜ್ಞೆ","ಪ್ರತಿ ಉದಾಹರಣೆ"],
    ex:{roads:["ಎರಡು ಹಳ್ಳಿ","ಎರಡು ಬಿಂದು","ನೇರ ರಸ್ತೆ"],goat:["ಮೇಕೆ","ಹಗ್ಗ"],rails:["ರೈಲು","ಹಳಿ","ಐದನೇ ಆಧಾರ","ಒಳ ಕೋನ"],converse:["ವಿಲೋಮ","ಪ್ರತಿ ಉದಾಹರಣೆ","ವಜ್ರಾಕೃತಿ"],ribbons:["ರಿಬ್ಬನ್","ಸಮವಾದವು"]},
    param:{d:["ಉದ್ದ"],ang:["ಕೋನ"]}}
}
});
})(window.TB);
