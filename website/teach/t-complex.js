// Complex Numbers (z = a + ib, modulus, argument) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='complex', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const GAT=function(p,r,ex){ const n=+p.n||0, mn=Math.pow(r.m,n);
  return [tx('g1',{z:cs(r.a,r.b),m:fmt(r.m,3),th:fmt(r.th),n,mn:fmt(mn,3),nth:fmt(n*r.th)}),tx('g2'),tx('g3',{m:fmt(r.m,3)})]; }, GAP=function(p,r,ex){ const D=pick([[5,5,1,2,3,-1],[10,0,3,1,3,-1],[7,1,1,-1,3,4],[-1,7,2,1,1,3]]), den=D[2]*D[2]+D[3]*D[3], cj=`${D[2]} ${D[3]<0?'+':'−'} ${Math.abs(D[3])}i`;
  const q1={q:tx('qd',{z:`${D[0]} ${D[1]<0?'−':'+'} ${Math.abs(D[1])}i`,w:`${D[2]} ${D[3]<0?'−':'+'} ${Math.abs(D[3])}i`}),steps:[tx('sd1',{c:cj}),`÷ (${D[2]}² + ${D[3]}²) = ÷ ${den}`],ans:`${D[4]} ${D[5]<0?'−':'+'} ${Math.abs(D[5])}i`};
  const [x1,y1]=pick([[1,2],[-2,1],[0,-3],[2,2]]), [dx,dy]=pick([[3,4],[6,8],[5,12],[-4,3]]);
  const q2={q:tx('qm',{z1:`${x1} ${y1<0?'−':'+'} ${Math.abs(y1)}i`,z2:`${x1+dx} ${y1+dy<0?'−':'+'} ${Math.abs(y1+dy)}i`}),steps:[`z₂ − z₁ = ${dx} ${dy<0?'−':'+'} ${Math.abs(dy)}i`,`|z₂ − z₁| = √(${dx}² + ${dy}²)`,`(z₁ + z₂) ÷ 2`],ans:`d = ${fmt(Math.hypot(dx,dy))} · M = ${fmt(x1+dx/2)} ${y1+dy/2<0?'−':'+'} ${fmt(Math.abs(y1+dy/2))}i`};
  const n3=pick([4,6,8]), R3={4:'−4',6:'−8i',8:'16'}[n3];
  const q3={q:tx('qv',{n:n3}),steps:['1 + i = √2 (cos 45° + i sin 45°)',`(1 + i)^${n3} = (√2)^${n3} (cos ${45*n3}° + i sin ${45*n3}°)`],ans:`(1 + i)^${n3} = ${R3}`};
  return [q1,q2,q3]; };
const z0=v=>Math.abs(v)<1e-9?0:v;   // no "-0" on the board
const cs=(a,b)=>{ a=z0(a); b=z0(b); const B=Math.abs(b); return (a<0?'−':'')+fmt(Math.abs(a))+' '+(b<0?'−':'+')+' '+(Math.abs(B-1)<1e-9?'':fmt(B))+'i'; };   // "3 + 4i", "−2 + i"
const SUP=['⁰','¹','²','³'];
const rot=(a,b,n)=>[[a,b],[-b,a],[-a,-b],[b,-a]][n];   // z × iⁿ
const polar=r=>fmt(r.m)+'(cos '+fmt(r.th)+'° + i sin '+fmt(r.th)+'°)';   // r(cos θ + i sin θ)
const nOf=p=>{ const n=Math.round(+p.n); return n>=0&&n<=3?n:0; };   // any unknown value → 0 turns
TB.topic({
id:ID, subj:'math', ord:86, short:"z = a + ib",
hint:[],
route:[{re:'\\d\\s*[+\\-−]\\s*(\\d+(\\.\\d+)?)?\\s*[ij](?![a-z])|\\bi\\s*(²|\\^\\s*2)|x\\s*(²|\\^\\s*2)\\s*\\+\\s*\\d+(\\.\\d+)?\\s*=\\s*0',kw:'cxb',s:14},{re:'\\d\\s*[+\\-−]\\s*(\\d+(\\.\\d+)?)?\\s*i(?![a-z])',s:10}],   // a written a + bi counts twice; "3 + 4i", "i²", "x² + 1 = 0" and complex-number words beat AC/DC, Coordinate Geometry, Quadratics and Coordination Compounds
formula:'z = a + ib · |z| = √(a² + b²) · tan θ = b ÷ a',
params:{ a:{l:'p.a',u:'',min:-10,max:10,step:0.5}, b:{l:'p.b',u:'',min:-10,max:10,step:0.5}, n:{l:'p.n',u:'',min:0,max:3,step:1} },
examples:[
  {id:'phasor',set:{a:3,b:4,n:0}},
  {id:'rotate',set:{a:4,b:1,n:1}},
  {id:'roots',set:{a:0,b:1,n:1}},
  {id:'argand',set:{a:-2,b:3,n:2}}
],
calc(p){ const a=z0(+p.a||0), b=z0(+p.b||0), n=nOf(p), m=Math.hypot(a,b);
  const th=m<1e-9?0:z0(Math.atan2(b,a)/RAD), al=m<1e-9?0:Math.atan2(Math.abs(b),Math.abs(a))/RAD;
  const qd=(a===0||b===0)?0:a>0?(b>0?1:4):(b>0?2:3), w=rot(a,b,n);
  return {a,b,n,m,th,al,qd,wa:z0(w[0]),wb:z0(w[1]),sa:z0(a*a-b*b),sb:z0(2*a*b)}; },
vals(p,r,ex){ return [['z',cs(r.a,r.b)],[tx('v.mod'),fmt(r.m)],[tx('v.arg'),fmt(r.th)+'° = '+fmt(r.th/180,3)+'π'],[tx('v.conj'),cs(r.a,-r.b)],
  [tx('v.q'),tx('qd'+r.qd)],['z²',cs(r.sa,r.sb)],['i'+SUP[r.n],r.n===0?'1':r.n===1?'i':r.n===2?'−1':'−i'],[tx('v.w'),cs(r.wa,r.wb)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const M=v=>fmt(v).replace(/^-/,'−'), z=cs(r.a,r.b), a=M(r.a), b=M(r.b), sq=v=>v<0?'('+fmt(v).replace('-','−')+')²':fmt(v)+'²', out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S(['phasor','rotate','roots','argand'].includes(ex.id)?ex.id:'argand',{a,b,z}));
  out.push(S('idea',{z}));
  out.push(r.m<1e-9?S('zero'):S('len',{a2:sq(r.a),b2:sq(r.b),m:fmt(r.m),th:M(r.th)}));
  out.push(S('rot'+r.n,{s:SUP[r.n],w:cs(r.wa,r.wb)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this.talkB(p,r,ex).concat(GAT.call(this,p,r,ex)); },
talkB(p,r,ex){ return [tx('t1',{z:cs(r.a,r.b),a:fmt(r.a),b:fmt(r.b)}),tx('t2',{a:fmt(r.a),b:fmt(r.b),m:fmt(r.m),th:fmt(r.th)}),
  tx('t3.'+ex.id,{m:fmt(r.m),a:fmt(r.a),b:fmt(r.b),ra:fmt(z0(-r.b)),rb:fmt(r.a),z:cs(r.a,r.b),z2:cs(r.sa,r.sb),q:tx('qd'+r.qd),th:fmt(r.th),c:cs(r.a,-r.b)}),
  tx('t4',{n:r.n,w:cs(r.wa,r.wb)}),tx(r.m>0?'t5':'t5z',{m:fmt(r.m),th:fmt(r.th),z:cs(r.a,r.b),p:polar(r)}),tx('t6',{z:cs(r.a,r.b),c:cs(r.a,-r.b)})]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, ph=t>=999?1:(t%7)/7, k=clamp(ph/0.3,0,1), kr=clamp((ph-0.4)/0.35,0,1);
  sky(c,W,H);
  c.save();
  const M=Math.max(Math.abs(r.a),Math.abs(r.b),1), S=clamp(180/M,17,80), cx=300, cy=290, G=Math.floor(225/S);
  if(id==='argand'){ c.fillStyle='rgba(46,125,80,0.22)'; rr(c,cx-262,cy-248,524,496,12); c.fill(); c.strokeStyle='#8d6e63'; c.lineWidth=8; rr(c,cx-262,cy-248,524,496,12); c.stroke(); }
  // grid, axes and tick numbers
  c.strokeStyle=THEME.grid.replace('0.06','0.14'); c.lineWidth=1; c.beginPath();
  for(let i=-G;i<=G;i++){ c.moveTo(cx+i*S,cy-G*S); c.lineTo(cx+i*S,cy+G*S); c.moveTo(cx-G*S,cy+i*S); c.lineTo(cx+G*S,cy+i*S); } c.stroke();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(cx-240,cy); c.lineTo(cx+240,cy); c.moveTo(cx,cy+235); c.lineTo(cx,cy-235); c.stroke();
  const u=M>6?5:M>3?2:1; c.font='700 13px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; c.textBaseline='top';
  for(let i=-G;i<=G;i++) if(i&&i%u===0){ c.fillText(String(i),cx+i*S,cy+5); c.textAlign='right'; c.fillText(i+'i',cx-5,cy-i*S-7); c.textAlign='center'; }
  label(c,tx('c.re'),cx+240,cy-18,THEME.muted,14,'right'); label(c,tx('c.im'),cx+10,cy-235,THEME.muted,14,'left');
  if(id==='argand'){ c.font='800 26px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; c.textBaseline='middle';
    [[1,1,'1'],[-1,1,'2'],[-1,-1,'3'],[1,-1,'4']].forEach(([sx,sy,s])=>c.fillText(s,cx+sx*190,cy-sy*190)); }
  // the conjugate (mirror in the real axis)
  if(r.b!==0){ c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([5,5]); c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+S*r.a,cy+S*r.b); c.stroke(); c.setLineDash([]);
    c.beginPath(); c.arc(cx+S*r.a,cy+S*r.b,6,0,7); c.stroke(); label(c,'z̄',cx+S*r.a+(r.a>=0?20:-20),cy+S*r.b+(r.b>0?14:-14),THEME.muted,15); }
  // z: the arrow grows, the projections, the modulus and the argument
  const P=[cx+S*r.a*k,cy-S*r.b*k];
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.setLineDash([6,5]); c.beginPath(); c.moveTo(P[0],P[1]); c.lineTo(P[0],cy); c.moveTo(P[0],P[1]); c.lineTo(cx,P[1]); c.stroke(); c.setLineDash([]);
  if(r.m>0) arrow(c,cx,cy,P[0],P[1],THEME.vel,null,5);
  c.fillStyle=THEME.vel; c.beginPath(); c.arc(P[0],P[1],7,0,7); c.fill();
  if(r.m>0){ c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,34,0,-r.th*RAD*k,r.th>0); c.stroke();
    const ma=r.th*RAD/2; label(c,'θ = '+fmt(r.th)+'°',cx+62*Math.cos(ma)+(Math.abs(r.th)<25?30:0),cy-62*Math.sin(ma)+(Math.abs(r.th)<25?(r.th>=0?-14:14):0),THEME.gold,15); }
  const up=r.b>=0;
  label(c,'a = '+fmt(r.a),cx+S*r.a,cy+(up?22:-22)+(Math.abs(r.a)*S<50?(up?22:-22):0),THEME.muted,14);
  label(c,'b = '+fmt(r.b),cx+(r.a>=0?-12:12),cy-S*r.b,THEME.muted,14,r.a>=0?'right':'left');
  const fz=S*r.m<140?1:0.5, oz=S*r.m<140?60:34; label(c,'|z| = '+fmt(r.m),cx+S*r.a*fz+oz*Math.sin(r.th*RAD),cy-S*r.b*fz+oz*Math.cos(r.th*RAD),THEME.vel,15);
  label(c,'z = '+cs(r.a,r.b),clamp(P[0],70,540),clamp(P[1]+(up?-24:24),18,522),THEME.vel,16);
  // multiplying by iⁿ: the point sweeps n quarter turns
  if(r.n>0&&r.m>0){ const a0=r.th*RAD, a1=a0+r.n*Math.PI/2*kr, R=S*r.m;
    c.strokeStyle=THEME.force; c.lineWidth=2.5; c.setLineDash([4,6]); c.beginPath(); c.arc(cx,cy,R,-a0,-a1,true); c.stroke(); c.setLineDash([]);
    const Q=[cx+R*Math.cos(a1),cy-R*Math.sin(a1)]; c.fillStyle=THEME.force; c.beginPath(); c.arc(Q[0],Q[1],8,0,7); c.fill();
    if(id==='rotate'){ c.font='30px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🤖',P[0]+30,P[1]+4); c.fillText('🤖',Q[0]+30,Q[1]+4); }
    if(kr>=1) label(c,'z × i'+SUP[r.n]+' = '+cs(r.wa,r.wb),clamp(Q[0],80,540),clamp(Q[1]+(r.wb>=0?-26:26)+0,18,522),THEME.force,15); }
  // right panel: the numbers, then the example's own picture
  readout(c,['z = '+cs(r.a,r.b),'|z| = √('+fmt(r.a*r.a)+' + '+fmt(r.b*r.b)+') = '+fmt(r.m),'θ = '+fmt(r.th)+'°   z̄ = '+cs(r.a,-r.b),'z × i'+SUP[r.n]+' = '+cs(r.wa,r.wb),'z = '+polar(r)],W-350,16);
  const bx=600, by=180;
  if(id==='phasor'){ // a turning phasor and the sine wave it traces
    const ox=670, oy=380, R=55, w=r.th*RAD+t*1.2; c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.arc(ox,oy,R,0,7); c.moveTo(ox-R-8,oy); c.lineTo(930,oy); c.stroke();
    arrow(c,ox,oy,ox+R*Math.cos(w),oy-R*Math.sin(w),THEME.vel,null,4);
    c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); for(let i=0;i<=60;i++){ const X=740+i*3.2, Y=oy-R*Math.sin(w-i*0.08); i?c.lineTo(X,Y):c.moveTo(X,Y); } c.stroke();
    c.strokeStyle=THEME.force; c.setLineDash([3,4]); c.beginPath(); c.moveTo(ox+R*Math.cos(w),oy-R*Math.sin(w)); c.lineTo(740,oy-R*Math.sin(w)); c.stroke(); c.setLineDash([]);
    label(c,tx('c.wave'),790,oy+R+32,THEME.force,14);
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(bx+40,by+20,240,60); c.fillStyle='#ffb300'; c.fillRect(bx+70,by+12,40,16); c.fillStyle='#b0bec5'; c.fillRect(bx+170,by+12,50,16);
    c.font='26px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('⚡',bx+40,by+50);
  } else if(id==='rotate'){ // a game screen
    c.fillStyle='rgba(0,0,0,0.25)'; rr(c,bx+20,by,320,300,14); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=3; rr(c,bx+20,by,320,300,14); c.stroke();
    for(let i=0;i<5;i++) for(let j=0;j<4;j++){ c.fillStyle=(i+j)%2?'rgba(57,208,255,0.18)':'rgba(255,201,77,0.18)'; c.fillRect(bx+50+i*52,by+40+j*52,52,52); }
    const s=Math.sin(t*2)*6; c.font='44px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🎮',bx+180,by+262+s);
    label(c,tx('c.game'),bx+180,by+20,THEME.ink,14);
  } else if(id==='roots'){ // y = x² + 1 never meets the x-axis
    const gx=bx+180, gy=by+260, sc=40; c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(gx-140,gy); c.lineTo(gx+140,gy); c.moveTo(gx,gy+20); c.lineTo(gx,gy-230); c.stroke();
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); const kk=t>=999?1:clamp((t%7)/3,0,1);
    for(let i=0;i<=40;i++){ const X=-2.2+4.4*i/40*kk, Y=X*X+1; const sx=gx+X*sc*1.4, sy=gy-Y*sc*0.9; i?c.lineTo(sx,sy):c.moveTo(sx,sy); } c.stroke();
    label(c,'y = x² + 1',gx+80,gy-200,THEME.gold,15); label(c,tx('c.noreal'),gx,gy+34,THEME.force,14);
    c.fillStyle=THEME.gold; [1,-1].forEach(s=>{ c.beginPath(); c.arc(cx,cy-s*S,5,0,7); c.fill(); }); label(c,'±i',cx+34,cy+S,THEME.gold,14);
  } else { // a teacher at the board
    person(c,800,520,1.3,THEME.ink); c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(810,430); c.lineTo(760+Math.sin(t*2)*8,400); c.stroke();
    c.font='40px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('📐',880,300);
  }
  c.restore();
},
problems(p,r,ex){ return this.problemsB(p,r,ex).concat(GAP.call(this,p,r,ex)); },
problemsB(p,r,ex){ const z=cs(r.a,r.b);
  const cur={from:true,q:tx('q1',{z,n:r.n}),steps:['|z| = √(a² + b²) = √('+fmt(r.a*r.a)+' + '+fmt(r.b*r.b)+') = '+fmt(r.m),
    tx('s1b',{al:fmt(r.al),q:tx('qd'+r.qd),th:fmt(r.th)}),'z̄ = '+cs(r.a,-r.b)+',   z × i'+SUP[r.n]+' = '+cs(r.wa,r.wb)],ans:'|z| = '+fmt(r.m)+', θ = '+fmt(r.th)+'°, z̄ = '+cs(r.a,-r.b)};
  const a1=rint(1,6), b1=pick([-4,-3,-2,-1,1,2,3,4]), a2=rint(1,5)*pick([1,-1]), b2=pick([-3,-2,-1,1,2,3,4]);
  const re=a1*a2-b1*b2, im=a1*b2+b1*a2;
  const q2={q:tx('q2',{z1:cs(a1,b1),z2:cs(a2,b2)}),steps:[tx('s2a'),`= ${a1*a2} + (${a1*b2})i + (${b1*a2})i + (${b1*b2})i²`,`= ${a1*a2} − (${b1*b2}) + (${a1*b2} + ${b1*a2})i = ${cs(re,im)}`],ans:cs(re,im)};
  const h=pick([1,2,3,-1,-2]), kk=pick([1,2,3,4]), pp=-2*h, qq=h*h+kk*kk, D=pp*pp-4*qq;
  const eq='x² '+(pp<0?'− ':'+ ')+Math.abs(pp)+'x + '+qq+' = 0', ki=(kk===1?'':kk)+'i';
  const q3={q:tx('q3',{eq}),steps:[tx('s3a'),`D = ${pp*pp} − ${4*qq} = ${fmt(D)}   →   √D = ${2*kk}i`,`x = (${-pp} ± ${2*kk}i) ÷ 2 = ${h} ± ${ki}`],ans:`x = ${h} + ${ki}, x = ${h} − ${ki}`};
  const x4=pick([1,2,3,4,5,-2,-3]), y4=pick([1,2,3,4,-1,-2,-4]), d=pick([90,180,270]), n4=d/90, w=rot(x4,y4,n4);
  const q4={q:tx('q4',{x:x4,y:y4,d}),steps:[tx('s4a',{d,n:n4}),`(${cs(x4,y4)}) × ${['','i','i²','i³'][n4]} = ${cs(w[0],w[1])}`+(n4>1?`   (${n4===2?'i² = −1':'i³ = −i'})`:'')],ans:`(${fmt(z0(w[0]))}, ${fmt(z0(w[1]))})`};
  const [r5,t5]=pick([[2,30],[2,60],[4,90],[2,120],[6,150],[4,180],[2,210],[4,300]]), a5=r5*Math.cos(t5*RAD), b5=r5*Math.sin(t5*RAD);
  const q5={q:tx('q5',{r:r5,th:t5}),steps:[`a = r cos θ = ${r5} × ${fmt(z0(Math.cos(t5*RAD)),3)} = ${fmt(z0(a5))}`,`b = r sin θ = ${r5} × ${fmt(z0(Math.sin(t5*RAD)),3)} = ${fmt(z0(b5))}`],ans:'z = '+cs(a5,b5)};
  const k6=pick([1,2,3,-1,-2]), m6=pick([1,2,3]), ks=k6<0?'x + '+(-k6):'x − '+k6, mi=(m6===1?'':m6)+'i';
  const q6={q:tx('q6',{p:`(${ks})(x² + ${m6*m6})`}),steps:[tx('s6a'),`${ks} = 0 → x = ${k6};   x² + ${m6*m6} = 0 → x = ±${mi}`],ans:`x = ${k6}, ${mi}, −${mi}`};
  return [cur,q2,q3,pick([q4,q5,q6])]; },
parse(q,nums,setP,x){ const s=q.replace(/−/g,'-');
  const used=v=>nums.forEach(n=>{ if(!n.kind&&Math.abs(n.v)===Math.abs(v)) n.kind='used'; });
  let m=s.match(/(-?\d+(?:\.\d+)?)\s*([+-])\s*(\d+(?:\.\d+)?)?\s*\*?\s*[ij](?![a-z])/);
  if(m){ const a=+m[1], b=(m[2]==='-'?-1:1)*(m[3]!=null?+m[3]:1); setP('a',a); setP('b',b); used(a); used(b); }
  else if((m=s.match(/x\s*(?:²|\^\s*2)\s*\+\s*(\d+(?:\.\d+)?)\s*=\s*0/))){ const c=+m[1], v=Math.sqrt(c); setP('a',0); setP('b',v,'x² + '+fmt(c)+' = 0 → x = ±'+fmt(v)+'i'); used(c); used(0); used(2); }
  else if((m=s.match(/(^|[^\d.])(-?\d+(?:\.\d+)?)\s*[ij](?![a-z])/))){ setP('a',0); setP('b',+m[2]); used(+m[2]); }
  else if((m=s.match(/\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)/))){ setP('a',+m[1]); setP('b',+m[2]); used(+m[1]); used(+m[2]); }
  const turn=x.ex.id==='rotate'||x.has(q,x.KW.turnw||[]);
  const an=x.byKind('angle');
  if(an[0]&&turn&&an[0].v%90===0){ const d=an[0].v, n=((Math.round(d/90)%4)+4)%4; setP('n',n,fmt(d)+'° → × i'+SUP[n]); }
  else if(/(times|multipl\w*|\sx)\s*(by\s*)?i(?![a-z0-9²])/.test(s)) setP('n',1,'× i'); },
pickEx(x){ const q=x.q.replace(/−/g,'-');
  if(/x\s*(?:²|\^\s*2)\s*\+\s*\d+(?:\.\d+)?\s*=\s*0/.test(q)) return this.examples[2];
  if(TB.has(q,(this.KW&&this.KW.turnw)||[])&&/(^|\D)(90|180|270)\s*°/.test(q)) return this.examples[1];
  return null; },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","AC circuit phasor 3 + 4i: find the modulus and argument","phasor",{"a":3,"b":4}],
  ["en","rotate the point 4 + i by 90° using complex numbers","rotate",{"a":4,"b":1,"n":1}],
  ["en","solve x² + 4 = 0 with complex numbers","roots",{"a":0,"b":2}],
  ["en","Argand diagram of z = -2 + 3i","argand",{"a":-2,"b":3}],
  ["es","fasor de un circuito, número complejo 6 + 8i: módulo y argumento","phasor",{"a":6,"b":8}],
  ["hi","आर्गंड आरेख पर सम्मिश्र संख्या 1 - 2i का कोणांक","argand",{"a":1,"b":-2}],
  ["te","సంకీర్ణ సంఖ్య 5 + 2i బిందువును 180° తిప్పండి","rotate",{"a":5,"b":2,"n":2}],
  ["ta","x² + 9 = 0 தீர்க்க, கலப்பு எண் மூலங்கள், மெய் மூலம் இல்லை","roots",{"a":0,"b":3}],
  ["kn","ಫೇಸರ್ 4 + 3i ಸಂಕೀರ್ಣ ಸಂಖ್ಯೆಯ ಮಾಪಾಂಕ","phasor",{"a":4,"b":3}]
],
i18n:{
 en:{
  "sw.phasor":"Engineers draw an AC voltage as an arrow: {a} across a resistor and {b} across a coil, at right angles.","sw.rotate":"A game character stands at the point ({a}, {b}) and must turn about the centre.","sw.roots":"No ordinary number squared gives −1, so x² + 1 = 0 seems impossible. Mathematicians invent <b>i</b>, with i × i = −1.","sw.argand":"We draw z = {z} on the board.","sw.idea":"A <b>complex number</b> z = a + bi is a point on a map: a steps right (real part) and b steps up (imaginary part, the \"i\" direction). Here z = {z}.","sw.zero":"z = 0 sits right at the centre: its length is 0.","sw.len":"Its length (distance from the centre, |z|) uses Pythagoras: √({a2} + {b2}) = <b>{m}</b>. Its angle from the right-pointing axis is {th}°.","sw.rot0":"Multiplying by i turns the point a quarter turn (90°) anticlockwise. With no turn, z × i{s} = <b>{w}</b>.","sw.rot1":"Multiplying by i turns the point a quarter turn (90°) anticlockwise. With a quarter turn, z × i{s} = <b>{w}</b>.","sw.rot2":"Multiplying by i turns the point a quarter turn (90°) anticlockwise. With a half turn, z × i{s} = <b>{w}</b>.","sw.rot3":"Multiplying by i turns the point a quarter turn (90°) anticlockwise. With three quarter turns, z × i{s} = <b>{w}</b>.","sw.try":"Try it: change n (the number of turns) and watch the red point jump around the centre by 90° each time.",
  "g1":"Multiplying by z = {z} turns every point by arg z = {th}° and stretches it by |z| = {m}. Powers repeat that: De Moivre, zⁿ = |z|ⁿ (cos nθ + i sin nθ); for n = {n}, |zⁿ| = {mn} and arg = {nth}°.","g2":"Dividing: multiply top and bottom by the conjugate of the bottom, so the denominator becomes real, c² + d². Factoring over complex numbers: x² + k² = (x + ki)(x − ki); for example x² + 4 = (x + 2i)(x − 2i).","g3":"On the Argand plane complex numbers behave like points: the distance between z₁ and z₂ is |z₁ − z₂| and the midpoint is (z₁ + z₂) ÷ 2. Here the distance from 0 to z is |z| = {m}.","qd":"Divide ({z}) ÷ ({w}). Give the answer as a + bi.","sd1":"Multiply top and bottom by the conjugate {c}","qm":"Find the distance between z₁ = {z1} and z₂ = {z2}, and their midpoint.","qv":"Use De Moivre's theorem to find (1 + i)^{n}.",
  "t5":"Polar form: z = r(cos θ + i sin θ) with r = |z| = {m} and θ = {th}°, so z = {p}.",
  "t5z":"z = 0 has modulus 0 and no argument, so it has no polar form; every other z can be written as r(cos θ + i sin θ).",
  "t6":"Fundamental Theorem of Algebra: a polynomial equation of degree n has exactly n roots among the complex numbers (repeats counted). With real coefficients the non-real roots come in conjugate pairs, like {z} and {c}.",
  "q5":"Write the complex number with modulus {r} and argument {th}° in the form a + ib.",
  "q6":"Solve {p} = 0. How many roots does the Fundamental Theorem of Algebra promise?",
  "s6a":"Degree 3, so there are exactly 3 roots: set each factor equal to 0.",
  "name":"Complex Numbers",
  "fsub":"z = a + ib with i² = −1; modulus |z| = √(a² + b²); argument θ with tan θ = b ÷ a, in the right quadrant",
  "idea":"A complex number is a point on a plane: a steps along the real axis and b steps up the imaginary axis. Its size is the modulus, its direction is the argument, and multiplying by i turns it 90°.",
  "p.a":"real part a","p.b":"imaginary part b","p.n":"turns n: × iⁿ",
  "ex.phasor":"⚡ AC circuit phasor","ex.rotate":"🎮 Turning a point by 90°","ex.roots":"✏️ Solving x² + 1 = 0","ex.argand":"🏫 Argand diagram on the board",
  "v.mod":"modulus |z|","v.arg":"argument θ","v.conj":"conjugate z̄","v.q":"where z is","v.w":"after × iⁿ",
  "qd0":"on an axis","qd1":"first quadrant","qd2":"second quadrant","qd3":"third quadrant","qd4":"fourth quadrant",
  "t1":"z = {z} is the point ({a}, {b}) on the Argand plane: {a} along the real axis and {b} along the imaginary axis.",
  "t2":"Its modulus |z| = √({a}² + {b}²) = {m} is the distance from 0 (Pythagoras). Its argument θ = {th}° is the turn from the positive real axis, kept between −180° and 180°.",
  "t3.phasor":"Ask: engineers draw an AC voltage as a turning arrow, a phasor. The real part is the voltage across the resistor, the imaginary part across the coil. Is the total {m}, or the two parts added? (It is |z| = {m}: the parts are at 90°.)",
  "t3.rotate":"Ask: a game character at ({a}, {b}) must turn 90° anticlockwise about the origin. Where does it land? (Multiply by i: ({ra}, {rb}).)",
  "t3.roots":"Ask: why has x² + 1 = 0 no real root? (No real number squared is negative.) With i² = −1 the roots are ±i. Now z = {z} and z² = {z2}.",
  "t3.argand":"Ask: where is z? ({q}.) How does the quadrant change the argument? Here θ = {th}°, and the conjugate z̄ = {c} is its mirror image in the real axis.",
  "t4":"Multiplying by i turns a point 90° anticlockwise about 0 and keeps its distance: i(a + ib) = −b + ia. After n = {n} turns, z × iⁿ = {w}.",
  "q1":"On the board: z = {z}. Find |z|, the argument θ, the conjugate z̄, and z × iⁿ for n = {n}.",
  "s1b":"Basic angle α = tan⁻¹(|b| ÷ |a|) = {al}°. z is in: {q}, so θ = {th}°.",
  "q2":"Multiply ({z1}) × ({z2}). Write the answer in the form a + ib.",
  "s2a":"Multiply out like brackets, then use i² = −1.",
  "q3":"Solve {eq}.",
  "s3a":"The discriminant D = b² − 4ac is negative, so √D = i√|D|.",
  "q4":"A drawing app turns the point ({x}, {y}) by {d}° anticlockwise about the origin. Where does it go? Use complex numbers.",
  "s4a":"A turn of {d}° anticlockwise means multiplying by iⁿ with n = {n}.",
  "c.re":"real axis","c.im":"imaginary axis","c.noreal":"no real root","c.wave":"shadow = sine wave","c.game":"game screen"
 },
 es:{
  "sw.phasor":"Los ingenieros dibujan una tensión alterna como una flecha: {a} en una resistencia y {b} en una bobina, en ángulo recto.","sw.rotate":"Un personaje de videojuego está en el punto ({a}, {b}) y tiene que girar alrededor del centro.","sw.roots":"Ningún número normal al cuadrado da −1, así que x² + 1 = 0 parece imposible. Los matemáticos inventan <b>i</b>, con i × i = −1.","sw.argand":"Dibujamos z = {z} en la pizarra.","sw.idea":"Un <b>número complejo</b> z = a + bi es un punto en un mapa: a pasos a la derecha (parte real) y b pasos hacia arriba (parte imaginaria, la dirección \"i\"). Aquí z = {z}.","sw.zero":"z = 0 está justo en el centro: su longitud es 0.","sw.len":"Su longitud (distancia al centro, |z|) se halla con Pitágoras: √({a2} + {b2}) = <b>{m}</b>. Su ángulo con el eje que apunta a la derecha es {th}°.","sw.rot0":"Multiplicar por i gira el punto un cuarto de vuelta (90°) en sentido antihorario. Sin girar, z × i{s} = <b>{w}</b>.","sw.rot1":"Multiplicar por i gira el punto un cuarto de vuelta (90°) en sentido antihorario. Con un cuarto de vuelta, z × i{s} = <b>{w}</b>.","sw.rot2":"Multiplicar por i gira el punto un cuarto de vuelta (90°) en sentido antihorario. Con media vuelta, z × i{s} = <b>{w}</b>.","sw.rot3":"Multiplicar por i gira el punto un cuarto de vuelta (90°) en sentido antihorario. Con tres cuartos de vuelta, z × i{s} = <b>{w}</b>.","sw.try":"Pruébalo: cambia n (el número de giros) y mira cómo el punto rojo salta alrededor del centro 90° cada vez.",
  "g1":"Multiplicar por z = {z} gira cada punto arg z = {th}° y lo estira |z| = {m}. Las potencias repiten eso: De Moivre, zⁿ = |z|ⁿ (cos nθ + i sen nθ); para n = {n}, |zⁿ| = {mn} y arg = {nth}°.","g2":"Dividir: multiplica numerador y denominador por el conjugado del denominador, que queda real, c² + d². Factorizar en complejos: x² + k² = (x + ki)(x − ki); por ejemplo x² + 4 = (x + 2i)(x − 2i).","g3":"En el plano de Argand los complejos se comportan como puntos: la distancia entre z₁ y z₂ es |z₁ − z₂| y el punto medio es (z₁ + z₂) ÷ 2. Aquí la distancia de 0 a z es |z| = {m}.","qd":"Divide ({z}) ÷ ({w}). Da la respuesta como a + bi.","sd1":"Multiplica numerador y denominador por el conjugado {c}","qm":"Halla la distancia entre z₁ = {z1} y z₂ = {z2}, y su punto medio.","qv":"Usa el teorema de De Moivre para hallar (1 + i)^{n}.",
  "t5":"Forma polar: z = r(cos θ + i sin θ) con r = |z| = {m} y θ = {th}°, así que z = {p}.",
  "t5z":"z = 0 tiene módulo 0 y no tiene argumento, así que no tiene forma polar; todo otro z se escribe como r(cos θ + i sin θ).",
  "t6":"Teorema fundamental del álgebra: una ecuación polinómica de grado n tiene exactamente n raíces en los números complejos (contando repeticiones). Con coeficientes reales, las raíces no reales van en pares conjugados, como {z} y {c}.",
  "q5":"Escribe en la forma a + ib el número complejo de módulo {r} y argumento {th}°.",
  "q6":"Resuelve {p} = 0. ¿Cuántas raíces asegura el teorema fundamental del álgebra?",
  "s6a":"Grado 3, así que hay exactamente 3 raíces: iguala cada factor a 0.",
  "name":"Números complejos",
  "fsub":"z = a + ib con i² = −1; módulo |z| = √(a² + b²); argumento θ con tan θ = b ÷ a, en el cuadrante correcto",
  "idea":"Un número complejo es un punto del plano: a pasos por el eje real y b pasos por el eje imaginario. Su tamaño es el módulo, su dirección es el argumento, y multiplicar por i lo gira 90°.",
  "p.a":"parte real a","p.b":"parte imaginaria b","p.n":"giros n: × iⁿ",
  "ex.phasor":"⚡ Fasor de un circuito de corriente alterna","ex.rotate":"🎮 Girar un punto 90°","ex.roots":"✏️ Resolver x² + 1 = 0","ex.argand":"🏫 Diagrama de Argand en la pizarra",
  "v.mod":"módulo |z|","v.arg":"argumento θ","v.conj":"conjugado z̄","v.q":"dónde está z","v.w":"tras × iⁿ",
  "qd0":"sobre un eje","qd1":"primer cuadrante","qd2":"segundo cuadrante","qd3":"tercer cuadrante","qd4":"cuarto cuadrante",
  "t1":"z = {z} es el punto ({a}, {b}) del plano de Argand: {a} por el eje real y {b} por el eje imaginario.",
  "t2":"Su módulo |z| = √({a}² + {b}²) = {m} es la distancia a 0 (Pitágoras). Su argumento θ = {th}° es el giro desde el eje real positivo, entre −180° y 180°.",
  "t3.phasor":"Pregunta: los ingenieros dibujan un voltaje alterno como una flecha que gira, un fasor. La parte real es el voltaje en la resistencia y la imaginaria en la bobina. ¿El total es {m} o la suma de las partes? (Es |z| = {m}: las partes forman 90°.)",
  "t3.rotate":"Pregunta: un personaje de videojuego en ({a}, {b}) debe girar 90° en sentido antihorario alrededor del origen. ¿Dónde termina? (Multiplica por i: ({ra}, {rb}).)",
  "t3.roots":"Pregunta: ¿por qué x² + 1 = 0 no tiene raíz real? (Ningún número real al cuadrado es negativo.) Con i² = −1 las raíces son ±i. Ahora z = {z} y z² = {z2}.",
  "t3.argand":"Pregunta: ¿dónde está z? ({q}.) ¿Cómo cambia el cuadrante al argumento? Aquí θ = {th}°, y el conjugado z̄ = {c} es su reflejo en el eje real.",
  "t4":"Multiplicar por i gira un punto 90° en sentido antihorario alrededor de 0 sin cambiar su distancia: i(a + ib) = −b + ia. Tras n = {n} giros, z × iⁿ = {w}.",
  "q1":"En la pizarra: z = {z}. Halla |z|, el argumento θ, el conjugado z̄ y z × iⁿ para n = {n}.",
  "s1b":"Ángulo básico α = tan⁻¹(|b| ÷ |a|) = {al}°. z está en: {q}, así que θ = {th}°.",
  "q2":"Multiplica ({z1}) × ({z2}). Escribe el resultado en la forma a + ib.",
  "s2a":"Multiplica como paréntesis y luego usa i² = −1.",
  "q3":"Resuelve {eq}.",
  "s3a":"El discriminante D = b² − 4ac es negativo, así que √D = i√|D|.",
  "q4":"Una aplicación de dibujo gira el punto ({x}, {y}) {d}° en sentido antihorario alrededor del origen. ¿Adónde va? Usa números complejos.",
  "s4a":"Un giro de {d}° antihorario es multiplicar por iⁿ con n = {n}.",
  "c.re":"eje real","c.im":"eje imaginario","c.noreal":"sin raíz real","c.wave":"sombra = onda seno","c.game":"pantalla del juego"
 },
 hi:{
  "sw.phasor":"इंजीनियर प्रत्यावर्ती वोल्टता को एक तीर से दिखाते हैं: प्रतिरोधक पर {a} और कुंडली पर {b}, आपस में समकोण पर।","sw.rotate":"खेल का एक पात्र बिंदु ({a}, {b}) पर खड़ा है और उसे केंद्र के चारों ओर घूमना है।","sw.roots":"किसी भी साधारण संख्या का वर्ग −1 नहीं होता, इसलिए x² + 1 = 0 असंभव लगता है। गणितज्ञ <b>i</b> बनाते हैं, जिसमें i × i = −1।","sw.argand":"हम बोर्ड पर z = {z} बनाते हैं।","sw.idea":"<b>सम्मिश्र संख्या</b> z = a + bi एक नक्शे पर बिंदु है: a कदम दाईं ओर (वास्तविक भाग) और b कदम ऊपर (काल्पनिक भाग, \"i\" की दिशा)। यहाँ z = {z}।","sw.zero":"z = 0 ठीक केंद्र पर है: उसकी लंबाई 0 है।","sw.len":"उसकी लंबाई (केंद्र से दूरी, |z|) पाइथागोरस से: √({a2} + {b2}) = <b>{m}</b>। दाईं ओर वाले अक्ष से उसका कोण {th}° है।","sw.rot0":"i से गुणा करने पर बिंदु वामावर्त एक चौथाई चक्कर (90°) घूमता है। बिना घुमाव के, z × i{s} = <b>{w}</b>।","sw.rot1":"i से गुणा करने पर बिंदु वामावर्त एक चौथाई चक्कर (90°) घूमता है। एक चौथाई चक्कर के साथ, z × i{s} = <b>{w}</b>।","sw.rot2":"i से गुणा करने पर बिंदु वामावर्त एक चौथाई चक्कर (90°) घूमता है। आधे चक्कर के साथ, z × i{s} = <b>{w}</b>।","sw.rot3":"i से गुणा करने पर बिंदु वामावर्त एक चौथाई चक्कर (90°) घूमता है। तीन चौथाई चक्कर के साथ, z × i{s} = <b>{w}</b>।","sw.try":"करके देखिए: n (घुमावों की संख्या) बदलिए और लाल बिंदु को हर बार 90° केंद्र के चारों ओर कूदते देखिए।",
  "g1":"z = {z} से गुणा करने पर हर बिंदु कोणांक = {th}° घूमता है और |z| = {m} गुना खिंचता है। घात यही दोहराती है: द मुआवर, zⁿ = |z|ⁿ (cos nθ + i sin nθ); n = {n} के लिए |zⁿ| = {mn} और कोणांक = {nth}°।","g2":"भाग: अंश और हर को हर के संयुग्मी से गुणा करें, तब हर वास्तविक बनता है, c² + d²। सम्मिश्र संख्याओं में गुणनखंड: x² + k² = (x + ki)(x − ki); जैसे x² + 4 = (x + 2i)(x − 2i)।","g3":"आर्गण्ड तल पर सम्मिश्र संख्याएँ बिंदुओं जैसी हैं: z₁ और z₂ की दूरी |z₁ − z₂| और मध्यबिंदु (z₁ + z₂) ÷ 2 है। यहाँ 0 से z की दूरी |z| = {m} है।","qd":"({z}) ÷ ({w}) का भाग कीजिए। उत्तर a + bi रूप में दीजिए।","sd1":"अंश और हर को संयुग्मी {c} से गुणा कीजिए","qm":"z₁ = {z1} और z₂ = {z2} के बीच की दूरी और उनका मध्यबिंदु ज्ञात कीजिए।","qv":"द मुआवर प्रमेय से (1 + i)^{n} ज्ञात कीजिए।",
  "t5":"ध्रुवीय रूप: z = r(cos θ + i sin θ), जहाँ r = |z| = {m} और θ = {th}°, इसलिए z = {p}।",
  "t5z":"z = 0 का मापांक 0 है और कोई कोणांक नहीं, इसलिए इसका ध्रुवीय रूप नहीं; बाकी हर z को r(cos θ + i sin θ) लिखा जा सकता है।",
  "t6":"बीजगणित का मूलभूत प्रमेय: घात n वाले बहुपद समीकरण के सम्मिश्र संख्याओं में ठीक n मूल होते हैं (दोहराए गए मूल भी गिनकर)। वास्तविक गुणांकों पर अवास्तविक मूल संयुग्मी जोड़ों में आते हैं, जैसे {z} और {c}।",
  "q5":"मापांक {r} और कोणांक {th}° वाली सम्मिश्र संख्या को a + ib रूप में लिखिए।",
  "q6":"{p} = 0 हल कीजिए। बीजगणित का मूलभूत प्रमेय कितने मूलों का वादा करता है?",
  "s6a":"घात 3 है, इसलिए ठीक 3 मूल हैं: हर गुणनखंड को 0 के बराबर रखिए।",
  "name":"सम्मिश्र संख्याएँ",
  "fsub":"z = a + ib, जहाँ i² = −1; मापांक |z| = √(a² + b²); कोणांक θ, जहाँ tan θ = b ÷ a, सही चतुर्थांश में",
  "idea":"सम्मिश्र संख्या एक तल पर बिंदु है: a वास्तविक अक्ष पर और b काल्पनिक अक्ष पर। उसका आकार मापांक है, उसकी दिशा कोणांक है, और i से गुणा करने पर वह 90° घूम जाती है।",
  "p.a":"वास्तविक भाग a","p.b":"काल्पनिक भाग b","p.n":"घुमाव n: × iⁿ",
  "ex.phasor":"⚡ प्रत्यावर्ती धारा परिपथ का फेज़र","ex.rotate":"🎮 बिंदु को 90° घुमाना","ex.roots":"✏️ x² + 1 = 0 हल करना","ex.argand":"🏫 बोर्ड पर आर्गंड आरेख",
  "v.mod":"मापांक |z|","v.arg":"कोणांक θ","v.conj":"संयुग्मी z̄","v.q":"z कहाँ है","v.w":"× iⁿ के बाद",
  "qd0":"किसी अक्ष पर","qd1":"पहला चतुर्थांश","qd2":"दूसरा चतुर्थांश","qd3":"तीसरा चतुर्थांश","qd4":"चौथा चतुर्थांश",
  "t1":"z = {z} आर्गंड तल पर बिंदु ({a}, {b}) है: वास्तविक अक्ष पर {a} और काल्पनिक अक्ष पर {b}।",
  "t2":"इसका मापांक |z| = √({a}² + {b}²) = {m} मूलबिंदु से दूरी है (पाइथागोरस)। इसका कोणांक θ = {th}° धनात्मक वास्तविक अक्ष से घुमाव है, जिसे −180° और 180° के बीच रखते हैं।",
  "t3.phasor":"पूछिए: इंजीनियर प्रत्यावर्ती वोल्टता को घूमते तीर, यानी फेज़र, से दिखाते हैं। वास्तविक भाग प्रतिरोधक पर वोल्टता है, काल्पनिक भाग कुंडली पर। कुल {m} है या दोनों भागों का योग? (|z| = {m}, क्योंकि भाग 90° पर हैं।)",
  "t3.rotate":"पूछिए: खेल का एक पात्र ({a}, {b}) पर है और उसे मूलबिंदु के चारों ओर 90° वामावर्त घूमना है। वह कहाँ पहुँचेगा? (i से गुणा: ({ra}, {rb})।)",
  "t3.roots":"पूछिए: x² + 1 = 0 का कोई वास्तविक मूल क्यों नहीं? (किसी वास्तविक संख्या का वर्ग ऋणात्मक नहीं होता।) i² = −1 लेने पर मूल ±i हैं। अभी z = {z} और z² = {z2}।",
  "t3.argand":"पूछिए: z कहाँ है? ({q}।) चतुर्थांश कोणांक को कैसे बदलता है? यहाँ θ = {th}°, और संयुग्मी z̄ = {c} वास्तविक अक्ष में इसका दर्पण प्रतिबिंब है।",
  "t4":"i से गुणा करने पर बिंदु मूलबिंदु के चारों ओर 90° वामावर्त घूमता है और दूरी वही रहती है: i(a + ib) = −b + ia। n = {n} घुमावों के बाद z × iⁿ = {w}।",
  "q1":"बोर्ड पर: z = {z}। |z|, कोणांक θ, संयुग्मी z̄ और n = {n} के लिए z × iⁿ ज्ञात कीजिए।",
  "s1b":"आधार कोण α = tan⁻¹(|b| ÷ |a|) = {al}°। z की स्थिति: {q}, अतः θ = {th}°।",
  "q2":"गुणा कीजिए: ({z1}) × ({z2})। उत्तर a + ib के रूप में लिखिए।",
  "s2a":"कोष्ठकों की तरह गुणा करें, फिर i² = −1 रखें।",
  "q3":"हल कीजिए: {eq}।",
  "s3a":"विविक्तकर D = b² − 4ac ऋणात्मक है, अतः √D = i√|D|।",
  "q4":"एक चित्र बनाने वाला ऐप बिंदु ({x}, {y}) को मूलबिंदु के चारों ओर {d}° वामावर्त घुमाता है। वह कहाँ पहुँचता है? सम्मिश्र संख्याओं का प्रयोग कीजिए।",
  "s4a":"{d}° वामावर्त घुमाव का अर्थ है iⁿ से गुणा, जहाँ n = {n}।",
  "c.re":"वास्तविक अक्ष","c.im":"काल्पनिक अक्ष","c.noreal":"कोई वास्तविक मूल नहीं","c.wave":"छाया = ज्या तरंग","c.game":"खेल की स्क्रीन"
 },
 te:{
  "sw.phasor":"ఇంజనీర్లు AC వోల్టేజీని ఒక బాణంగా గీస్తారు: నిరోధకంపై {a}, కాయిల్‌పై {b}, ఒకదానికొకటి లంబంగా.","sw.rotate":"ఆటలోని ఒక పాత్ర బిందువు ({a}, {b}) వద్ద నిలబడి, కేంద్రం చుట్టూ తిరగాలి.","sw.roots":"ఏ సాధారణ సంఖ్య వర్గమైనా −1 రాదు, కాబట్టి x² + 1 = 0 అసాధ్యంలా అనిపిస్తుంది. గణిత శాస్త్రవేత్తలు <b>i</b> ను సృష్టించారు, i × i = −1.","sw.argand":"బోర్డుపై z = {z} గీస్తాం.","sw.idea":"<b>సంకీర్ణ సంఖ్య</b> z = a + bi ఒక పటంపై బిందువు: కుడివైపు a అడుగులు (వాస్తవ భాగం), పైకి b అడుగులు (కల్పిత భాగం, \"i\" దిశ). ఇక్కడ z = {z}.","sw.zero":"z = 0 సరిగ్గా కేంద్రంలో ఉంది: దాని పొడవు 0.","sw.len":"దాని పొడవు (కేంద్రం నుంచి దూరం, |z|) పైథాగరస్‌తో: √({a2} + {b2}) = <b>{m}</b>. కుడివైపు అక్షం నుంచి దాని కోణం {th}°.","sw.rot0":"i తో గుణిస్తే బిందువు అపసవ్య దిశలో పావు భ్రమణం (90°) తిరుగుతుంది. భ్రమణం లేకుండా, z × i{s} = <b>{w}</b>.","sw.rot1":"i తో గుణిస్తే బిందువు అపసవ్య దిశలో పావు భ్రమణం (90°) తిరుగుతుంది. పావు భ్రమణంతో, z × i{s} = <b>{w}</b>.","sw.rot2":"i తో గుణిస్తే బిందువు అపసవ్య దిశలో పావు భ్రమణం (90°) తిరుగుతుంది. అర భ్రమణంతో, z × i{s} = <b>{w}</b>.","sw.rot3":"i తో గుణిస్తే బిందువు అపసవ్య దిశలో పావు భ్రమణం (90°) తిరుగుతుంది. ముప్పావు భ్రమణంతో, z × i{s} = <b>{w}</b>.","sw.try":"ప్రయత్నించండి: n (భ్రమణాల సంఖ్య) మార్చి, ఎరుపు బిందువు ప్రతిసారి 90° కేంద్రం చుట్టూ దూకడం చూడండి.",
  "g1":"z = {z} తో గుణిస్తే ప్రతి బిందువు కోణాంకం = {th}° తిరిగి |z| = {m} రెట్లు సాగుతుంది. ఘాతాలు అదే పునరావృతం చేస్తాయి: డి మోయివర్, zⁿ = |z|ⁿ (cos nθ + i sin nθ); n = {n} కి |zⁿ| = {mn}, కోణాంకం = {nth}°.","g2":"భాగహారం: లవ, హారాలను హారపు సంయుగ్మంతో గుణిస్తే హారం వాస్తవం అవుతుంది, c² + d². సంకీర్ణ సంఖ్యలలో కారణాంకాలు: x² + k² = (x + ki)(x − ki); ఉదా. x² + 4 = (x + 2i)(x − 2i).","g3":"ఆర్గాండ్ తలంలో సంకీర్ణ సంఖ్యలు బిందువుల్లా ప్రవర్తిస్తాయి: z₁, z₂ మధ్య దూరం |z₁ − z₂|, మధ్య బిందువు (z₁ + z₂) ÷ 2. ఇక్కడ 0 నుంచి z దూరం |z| = {m}.","qd":"({z}) ÷ ({w}) భాగించండి. సమాధానాన్ని a + bi రూపంలో ఇవ్వండి.","sd1":"లవ, హారాలను సంయుగ్మం {c} తో గుణించండి","qm":"z₁ = {z1}, z₂ = {z2} మధ్య దూరం, వాటి మధ్య బిందువు కనుగొనండి.","qv":"డి మోయివర్ సిద్ధాంతంతో (1 + i)^{n} కనుగొనండి.",
  "t5":"ధ్రువ రూపం: z = r(cos θ + i sin θ), ఇక్కడ r = |z| = {m}, θ = {th}°, కాబట్టి z = {p}.",
  "t5z":"z = 0 కి మాపాంకం 0, కోణాంకం లేదు, కాబట్టి ధ్రువ రూపం లేదు; మిగతా ప్రతి z ను r(cos θ + i sin θ) గా రాయవచ్చు.",
  "t6":"బీజగణిత ప్రాథమిక సిద్ధాంతం: n తరగతి బహుపది సమీకరణానికి సంకీర్ణ సంఖ్యలలో సరిగ్గా n మూలాలు ఉంటాయి (పునరావృతాలతో సహా). వాస్తవ గుణకాలు ఉంటే వాస్తవం కాని మూలాలు సంయుగ్మ జంటలుగా వస్తాయి, {z}, {c} లాగా.",
  "q5":"మాపాంకం {r}, కోణాంకం {th}° ఉన్న సంకీర్ణ సంఖ్యను a + ib రూపంలో రాయండి.",
  "q6":"{p} = 0 సాధించండి. బీజగణిత ప్రాథమిక సిద్ధాంతం ఎన్ని మూలాలను హామీ ఇస్తుంది?",
  "s6a":"తరగతి 3, కాబట్టి సరిగ్గా 3 మూలాలు: ప్రతి కారణాంకాన్ని 0 కి సమానం చేయండి.",
  "name":"సంకీర్ణ సంఖ్యలు",
  "fsub":"z = a + ib, ఇక్కడ i² = −1; మాపాంకం |z| = √(a² + b²); కోణాంకం θ, tan θ = b ÷ a, సరైన పాదంలో",
  "idea":"సంకీర్ణ సంఖ్య ఒక తలంపై బిందువు: a వాస్తవ అక్షం వెంట, b కల్పిత అక్షం వెంట. దాని పరిమాణం మాపాంకం, దిశ కోణాంకం; iతో గుణిస్తే అది 90° తిరుగుతుంది.",
  "p.a":"వాస్తవ భాగం a","p.b":"కల్పిత భాగం b","p.n":"భ్రమణాలు n: × iⁿ",
  "ex.phasor":"⚡ ప్రత్యావర్తన విద్యుత్ వలయం ఫేజర్","ex.rotate":"🎮 బిందువును 90° తిప్పడం","ex.roots":"✏️ x² + 1 = 0 సాధన","ex.argand":"🏫 బోర్డుపై ఆర్గాండ్ చిత్రం",
  "v.mod":"మాపాంకం |z|","v.arg":"కోణాంకం θ","v.conj":"సంయుగ్మం z̄","v.q":"z ఎక్కడ ఉంది","v.w":"× iⁿ తర్వాత",
  "qd0":"ఒక అక్షంపై","qd1":"మొదటి పాదం","qd2":"రెండవ పాదం","qd3":"మూడవ పాదం","qd4":"నాల్గవ పాదం",
  "t1":"z = {z} ఆర్గాండ్ తలంలో బిందువు ({a}, {b}): వాస్తవ అక్షం వెంట {a}, కల్పిత అక్షం వెంట {b}.",
  "t2":"దాని మాపాంకం |z| = √({a}² + {b}²) = {m} మూలబిందువు నుండి దూరం (పైథాగరస్). దాని కోణాంకం θ = {th}° ధన వాస్తవ అక్షం నుండి భ్రమణం; దీన్ని −180°, 180° మధ్య ఉంచుతాం.",
  "t3.phasor":"అడగండి: ఇంజనీర్లు ప్రత్యావర్తన వోల్టేజీని తిరిగే బాణంగా, అంటే ఫేజర్‌గా గీస్తారు. వాస్తవ భాగం నిరోధకంపై వోల్టేజీ, కల్పిత భాగం చుట్టపై. మొత్తం {m} నా, లేక రెండు భాగాల కూడికా? (|z| = {m}, ఎందుకంటే భాగాలు 90° వద్ద ఉన్నాయి.)",
  "t3.rotate":"అడగండి: ఆటలో ఒక పాత్ర ({a}, {b}) వద్ద ఉంది; మూలబిందువు చుట్టూ 90° అపసవ్య దిశలో తిరగాలి. అది ఎక్కడికి చేరుతుంది? (iతో గుణించండి: ({ra}, {rb}).)",
  "t3.roots":"అడగండి: x² + 1 = 0 కి వాస్తవ మూలం ఎందుకు లేదు? (ఏ వాస్తవ సంఖ్య వర్గమూ రుణం కాదు.) i² = −1 తీసుకుంటే మూలాలు ±i. ఇప్పుడు z = {z}, z² = {z2}.",
  "t3.argand":"అడగండి: z ఎక్కడ ఉంది? ({q}.) పాదం కోణాంకాన్ని ఎలా మారుస్తుంది? ఇక్కడ θ = {th}°; సంయుగ్మం z̄ = {c} వాస్తవ అక్షంలో దాని దర్పణ ప్రతిబింబం.",
  "t4":"iతో గుణిస్తే బిందువు మూలబిందువు చుట్టూ 90° అపసవ్య దిశలో తిరుగుతుంది, దూరం మారదు: i(a + ib) = −b + ia. n = {n} భ్రమణాల తర్వాత z × iⁿ = {w}.",
  "q1":"బోర్డుపై: z = {z}. |z|, కోణాంకం θ, సంయుగ్మం z̄, n = {n} కి z × iⁿ కనుగొనండి.",
  "s1b":"ప్రాథమిక కోణం α = tan⁻¹(|b| ÷ |a|) = {al}°. z స్థానం: {q}, కాబట్టి θ = {th}°.",
  "q2":"గుణించండి: ({z1}) × ({z2}). సమాధానాన్ని a + ib రూపంలో రాయండి.",
  "s2a":"బ్రాకెట్లలా గుణించి, తర్వాత i² = −1 ప్రతిక్షేపించండి.",
  "q3":"సాధించండి: {eq}.",
  "s3a":"విచక్షణి D = b² − 4ac రుణం, కాబట్టి √D = i√|D|.",
  "q4":"ఒక బొమ్మలు గీసే యాప్ బిందువు ({x}, {y}) ని మూలబిందువు చుట్టూ {d}° అపసవ్య దిశలో తిప్పుతుంది. అది ఎక్కడికి వెళ్తుంది? సంకీర్ణ సంఖ్యలు వాడండి.",
  "s4a":"{d}° అపసవ్య భ్రమణం అంటే iⁿ తో గుణించడం, n = {n}.",
  "c.re":"వాస్తవ అక్షం","c.im":"కల్పిత అక్షం","c.noreal":"వాస్తవ మూలం లేదు","c.wave":"నీడ = సైన్ తరంగం","c.game":"ఆట తెర"
 },
 ta:{
  "sw.phasor":"பொறியாளர்கள் மாறுதிசை மின்னழுத்தத்தை ஓர் அம்பாக வரைகிறார்கள்: மின்தடையின் குறுக்கே {a}, சுருளின் குறுக்கே {b}, ஒன்றுக்கொன்று செங்கோணத்தில்.","sw.rotate":"ஒரு விளையாட்டுப் பாத்திரம் புள்ளி ({a}, {b}) இல் நின்று மையத்தைச் சுற்றித் திரும்ப வேண்டும்.","sw.roots":"எந்தச் சாதாரண எண்ணின் வர்க்கமும் −1 ஆகாது, எனவே x² + 1 = 0 சாத்தியமில்லை போலத் தோன்றும். கணிதவியலாளர்கள் <b>i</b> ஐ உருவாக்கினர், i × i = −1.","sw.argand":"பலகையில் z = {z} ஐ வரைகிறோம்.","sw.idea":"<b>கலப்பு எண்</b> z = a + bi என்பது ஒரு வரைபடத்தில் உள்ள புள்ளி: வலப்புறம் a அடிகள் (மெய்ப் பகுதி), மேலே b அடிகள் (கற்பனைப் பகுதி, \"i\" திசை). இங்கே z = {z}.","sw.zero":"z = 0 சரியாக மையத்தில் உள்ளது: அதன் நீளம் 0.","sw.len":"அதன் நீளம் (மையத்திலிருந்து தூரம், |z|) பித்தகோரஸ் மூலம்: √({a2} + {b2}) = <b>{m}</b>. வலப்புற அச்சிலிருந்து அதன் கோணம் {th}°.","sw.rot0":"i ஆல் பெருக்கினால் புள்ளி இடஞ்சுழியாகக் கால் சுற்று (90°) திரும்புகிறது. சுற்று இல்லாமல், z × i{s} = <b>{w}</b>.","sw.rot1":"i ஆல் பெருக்கினால் புள்ளி இடஞ்சுழியாகக் கால் சுற்று (90°) திரும்புகிறது. கால் சுற்றுடன், z × i{s} = <b>{w}</b>.","sw.rot2":"i ஆல் பெருக்கினால் புள்ளி இடஞ்சுழியாகக் கால் சுற்று (90°) திரும்புகிறது. அரைச் சுற்றுடன், z × i{s} = <b>{w}</b>.","sw.rot3":"i ஆல் பெருக்கினால் புள்ளி இடஞ்சுழியாகக் கால் சுற்று (90°) திரும்புகிறது. முக்கால் சுற்றுடன், z × i{s} = <b>{w}</b>.","sw.try":"முயன்று பாருங்கள்: n (சுற்றுகளின் எண்ணிக்கை) ஐ மாற்றி, சிவப்புப் புள்ளி ஒவ்வொரு முறையும் 90° மையத்தைச் சுற்றித் தாவுவதைப் பாருங்கள்.",
  "g1":"z = {z} ஆல் பெருக்கினால் ஒவ்வொரு புள்ளியும் வீச்சு = {th}° சுழன்று |z| = {m} மடங்கு நீள்கிறது. அடுக்குகள் அதையே மீண்டும் செய்கின்றன: டி மாவர், zⁿ = |z|ⁿ (cos nθ + i sin nθ); n = {n} க்கு |zⁿ| = {mn}, வீச்சு = {nth}°.","g2":"வகுத்தல்: தொகுதியையும் பகுதியையும் பகுதியின் இணையிணையால் பெருக்கினால் பகுதி மெய்யெண் ஆகிறது, c² + d². கலப்பெண்களில் காரணிப்படுத்தல்: x² + k² = (x + ki)(x − ki); எ.கா. x² + 4 = (x + 2i)(x − 2i).","g3":"ஆர்கண்ட் தளத்தில் கலப்பெண்கள் புள்ளிகள் போலச் செயல்படுகின்றன: z₁, z₂ இடையே தூரம் |z₁ − z₂|, நடுப்புள்ளி (z₁ + z₂) ÷ 2. இங்கு 0 இலிருந்து z தூரம் |z| = {m}.","qd":"({z}) ÷ ({w}) வகுக்கவும். விடையை a + bi வடிவில் தருக.","sd1":"தொகுதி, பகுதி இரண்டையும் இணையிணை {c} ஆல் பெருக்குக","qm":"z₁ = {z1}, z₂ = {z2} இடையிலான தூரத்தையும் நடுப்புள்ளியையும் காண்க.","qv":"டி மாவர் தேற்றத்தால் (1 + i)^{n} காண்க.",
  "t5":"துருவ வடிவம்: z = r(cos θ + i sin θ), இங்கு r = |z| = {m}, θ = {th}°, எனவே z = {p}.",
  "t5z":"z = 0 இன் மட்டு 0, வீச்சு இல்லை, எனவே துருவ வடிவம் இல்லை; மற்ற ஒவ்வொரு z-ஐயும் r(cos θ + i sin θ) என எழுதலாம்.",
  "t6":"இயற்கணித அடிப்படைத் தேற்றம்: படி n கொண்ட பல்லுறுப்புச் சமன்பாட்டிற்குக் கலப்பு எண்களில் சரியாக n மூலங்கள் உண்டு (மீண்டும் வருவதையும் சேர்த்து). மெய்க் கெழுக்கள் இருந்தால் மெய்யல்லாத மூலங்கள் இணைச் சோடிகளாக வரும், {z}, {c} போல.",
  "q5":"மட்டு {r}, வீச்சு {th}° கொண்ட கலப்பு எண்ணை a + ib வடிவில் எழுதுக.",
  "q6":"{p} = 0 தீர்க்க. இயற்கணித அடிப்படைத் தேற்றம் எத்தனை மூலங்களை உறுதி செய்கிறது?",
  "s6a":"படி 3, எனவே சரியாக 3 மூலங்கள்: ஒவ்வொரு காரணியையும் 0-க்குச் சமமாக்குக.",
  "name":"கலப்பு எண்கள்",
  "fsub":"z = a + ib, இங்கு i² = −1; மட்டு |z| = √(a² + b²); வீச்சு θ, tan θ = b ÷ a, சரியான கால்பகுதியில்",
  "idea":"கலப்பு எண் என்பது ஒரு தளத்தில் உள்ள புள்ளி: a மெய் அச்சில், b கற்பனை அச்சில். அதன் அளவு மட்டு, திசை வீச்சு; i-ஆல் பெருக்கினால் அது 90° சுழலும்.",
  "p.a":"மெய்ப் பகுதி a","p.b":"கற்பனைப் பகுதி b","p.n":"சுழற்சிகள் n: × iⁿ",
  "ex.phasor":"⚡ மாறுதிசை மின்சுற்றின் ஃபேசர்","ex.rotate":"🎮 புள்ளியை 90° சுழற்றுதல்","ex.roots":"✏️ x² + 1 = 0 தீர்த்தல்","ex.argand":"🏫 பலகையில் ஆர்கண்ட் வரைபடம்",
  "v.mod":"மட்டு |z|","v.arg":"வீச்சு θ","v.conj":"இணை z̄","v.q":"z எங்கே","v.w":"× iⁿ-க்குப் பின்",
  "qd0":"ஓர் அச்சின் மேல்","qd1":"முதல் கால்பகுதி","qd2":"இரண்டாம் கால்பகுதி","qd3":"மூன்றாம் கால்பகுதி","qd4":"நான்காம் கால்பகுதி",
  "t1":"z = {z} என்பது ஆர்கண்ட் தளத்தில் புள்ளி ({a}, {b}): மெய் அச்சில் {a}, கற்பனை அச்சில் {b}.",
  "t2":"அதன் மட்டு |z| = √({a}² + {b}²) = {m} என்பது ஆதியிலிருந்து தூரம் (பித்தாகரஸ்). அதன் வீச்சு θ = {th}° நேர் மெய் அச்சிலிருந்து சுழற்சி; இது −180° முதல் 180° வரை வைக்கப்படும்.",
  "t3.phasor":"கேளுங்கள்: பொறியாளர்கள் மாறுதிசை மின்னழுத்தத்தைச் சுழலும் அம்பாக, அதாவது ஃபேசராக, வரைகிறார்கள். மெய்ப் பகுதி மின்தடையின் மின்னழுத்தம், கற்பனைப் பகுதி சுருளின் மின்னழுத்தம். மொத்தம் {m}-ஆ அல்லது இரு பகுதிகளின் கூடுதலா? (|z| = {m}, ஏனெனில் பகுதிகள் 90°-இல் உள்ளன.)",
  "t3.rotate":"கேளுங்கள்: விளையாட்டில் ஒரு பாத்திரம் ({a}, {b})-இல் உள்ளது; ஆதியைச் சுற்றி 90° இடஞ்சுழியாகத் திரும்ப வேண்டும். அது எங்கே சேரும்? (i-ஆல் பெருக்குக: ({ra}, {rb}).)",
  "t3.roots":"கேளுங்கள்: x² + 1 = 0-க்கு ஏன் மெய் மூலம் இல்லை? (எந்த மெய் எண்ணின் வர்க்கமும் குறை எண் அல்ல.) i² = −1 எனில் மூலங்கள் ±i. இப்போது z = {z}, z² = {z2}.",
  "t3.argand":"கேளுங்கள்: z எங்கே உள்ளது? ({q}.) கால்பகுதி வீச்சை எப்படி மாற்றுகிறது? இங்கே θ = {th}°; இணை z̄ = {c} மெய் அச்சில் அதன் ஆடி பிம்பம்.",
  "t4":"i-ஆல் பெருக்கினால் புள்ளி ஆதியைச் சுற்றி 90° இடஞ்சுழியாகச் சுழலும், தூரம் மாறாது: i(a + ib) = −b + ia. n = {n} சுழற்சிகளுக்குப் பின் z × iⁿ = {w}.",
  "q1":"பலகையில்: z = {z}. |z|, வீச்சு θ, இணை z̄, n = {n}-க்கு z × iⁿ காண்க.",
  "s1b":"அடிப்படைக் கோணம் α = tan⁻¹(|b| ÷ |a|) = {al}°. z-இன் இடம்: {q}, எனவே θ = {th}°.",
  "q2":"பெருக்குக: ({z1}) × ({z2}). விடையை a + ib வடிவில் எழுதுக.",
  "s2a":"அடைப்புகளைப் போலப் பெருக்கி, பின் i² = −1 எனப் பிரதியிடுக.",
  "q3":"தீர்க்க: {eq}.",
  "s3a":"தன்மைகாட்டி D = b² − 4ac குறை எண், எனவே √D = i√|D|.",
  "q4":"ஒரு வரைதல் செயலி ({x}, {y}) புள்ளியை ஆதியைச் சுற்றி {d}° இடஞ்சுழியாகச் சுழற்றுகிறது. அது எங்கே செல்லும்? கலப்பு எண்களைப் பயன்படுத்துக.",
  "s4a":"{d}° இடஞ்சுழிச் சுழற்சி என்பது iⁿ-ஆல் பெருக்குவது, n = {n}.",
  "c.re":"மெய் அச்சு","c.im":"கற்பனை அச்சு","c.noreal":"மெய் மூலம் இல்லை","c.wave":"நிழல் = சைன் அலை","c.game":"விளையாட்டுத் திரை"
 },
 kn:{
  "sw.phasor":"ಎಂಜಿನಿಯರ್‌ಗಳು AC ವೋಲ್ಟೇಜನ್ನು ಒಂದು ಬಾಣವಾಗಿ ಎಳೆಯುತ್ತಾರೆ: ರೋಧಕದ ಮೇಲೆ {a}, ಸುರುಳಿಯ ಮೇಲೆ {b}, ಪರಸ್ಪರ ಲಂಬವಾಗಿ.","sw.rotate":"ಆಟದ ಒಂದು ಪಾತ್ರ ಬಿಂದು ({a}, {b}) ನಲ್ಲಿ ನಿಂತಿದ್ದು, ಕೇಂದ್ರದ ಸುತ್ತ ತಿರುಗಬೇಕು.","sw.roots":"ಯಾವುದೇ ಸಾಮಾನ್ಯ ಸಂಖ್ಯೆಯ ವರ್ಗ −1 ಆಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ x² + 1 = 0 ಅಸಾಧ್ಯವೆಂದು ತೋರುತ್ತದೆ. ಗಣಿತಜ್ಞರು <b>i</b> ಅನ್ನು ಸೃಷ್ಟಿಸಿದರು, i × i = −1.","sw.argand":"ಫಲಕದ ಮೇಲೆ z = {z} ಎಳೆಯುತ್ತೇವೆ.","sw.idea":"<b>ಸಂಕೀರ್ಣ ಸಂಖ್ಯೆ</b> z = a + bi ಒಂದು ನಕ್ಷೆಯ ಮೇಲಿನ ಬಿಂದು: ಬಲಕ್ಕೆ a ಹೆಜ್ಜೆ (ವಾಸ್ತವ ಭಾಗ), ಮೇಲಕ್ಕೆ b ಹೆಜ್ಜೆ (ಕಾಲ್ಪನಿಕ ಭಾಗ, \"i\" ದಿಕ್ಕು). ಇಲ್ಲಿ z = {z}.","sw.zero":"z = 0 ನಿಖರವಾಗಿ ಕೇಂದ್ರದಲ್ಲಿದೆ: ಅದರ ಉದ್ದ 0.","sw.len":"ಅದರ ಉದ್ದ (ಕೇಂದ್ರದಿಂದ ದೂರ, |z|) ಪೈಥಾಗೊರಸ್ ಮೂಲಕ: √({a2} + {b2}) = <b>{m}</b>. ಬಲಕ್ಕೆ ಇರುವ ಅಕ್ಷದಿಂದ ಅದರ ಕೋನ {th}°.","sw.rot0":"i ಯಿಂದ ಗುಣಿಸಿದರೆ ಬಿಂದು ಅಪ್ರದಕ್ಷಿಣವಾಗಿ ಕಾಲು ಸುತ್ತು (90°) ತಿರುಗುತ್ತದೆ. ತಿರುಗದೆ, z × i{s} = <b>{w}</b>.","sw.rot1":"i ಯಿಂದ ಗುಣಿಸಿದರೆ ಬಿಂದು ಅಪ್ರದಕ್ಷಿಣವಾಗಿ ಕಾಲು ಸುತ್ತು (90°) ತಿರುಗುತ್ತದೆ. ಕಾಲು ಸುತ್ತಿನೊಂದಿಗೆ, z × i{s} = <b>{w}</b>.","sw.rot2":"i ಯಿಂದ ಗುಣಿಸಿದರೆ ಬಿಂದು ಅಪ್ರದಕ್ಷಿಣವಾಗಿ ಕಾಲು ಸುತ್ತು (90°) ತಿರುಗುತ್ತದೆ. ಅರ್ಧ ಸುತ್ತಿನೊಂದಿಗೆ, z × i{s} = <b>{w}</b>.","sw.rot3":"i ಯಿಂದ ಗುಣಿಸಿದರೆ ಬಿಂದು ಅಪ್ರದಕ್ಷಿಣವಾಗಿ ಕಾಲು ಸುತ್ತು (90°) ತಿರುಗುತ್ತದೆ. ಮುಕ್ಕಾಲು ಸುತ್ತಿನೊಂದಿಗೆ, z × i{s} = <b>{w}</b>.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: n (ಸುತ್ತುಗಳ ಸಂಖ್ಯೆ) ಬದಲಾಯಿಸಿ, ಕೆಂಪು ಬಿಂದು ಪ್ರತಿ ಬಾರಿ 90° ಕೇಂದ್ರದ ಸುತ್ತ ಜಿಗಿಯುವುದನ್ನು ನೋಡಿ.",
  "g1":"z = {z} ನಿಂದ ಗುಣಿಸಿದರೆ ಪ್ರತಿ ಬಿಂದುವೂ ಕೋನಾಂಕ = {th}° ತಿರುಗಿ |z| = {m} ಪಟ್ಟು ಹಿಗ್ಗುತ್ತದೆ. ಘಾತಗಳು ಅದನ್ನೇ ಪುನರಾವರ್ತಿಸುತ್ತವೆ: ಡಿ ಮೊಯಿವರ್, zⁿ = |z|ⁿ (cos nθ + i sin nθ); n = {n} ಗೆ |zⁿ| = {mn}, ಕೋನಾಂಕ = {nth}°.","g2":"ಭಾಗಾಕಾರ: ಅಂಶ ಮತ್ತು ಛೇದವನ್ನು ಛೇದದ ಸಂಯುಗ್ಮದಿಂದ ಗುಣಿಸಿದರೆ ಛೇದ ವಾಸ್ತವವಾಗುತ್ತದೆ, c² + d². ಸಂಕೀರ್ಣ ಸಂಖ್ಯೆಗಳಲ್ಲಿ ಅಪವರ್ತನ: x² + k² = (x + ki)(x − ki); ಉದಾ. x² + 4 = (x + 2i)(x − 2i).","g3":"ಆರ್ಗಂಡ್ ಸಮತಲದಲ್ಲಿ ಸಂಕೀರ್ಣ ಸಂಖ್ಯೆಗಳು ಬಿಂದುಗಳಂತೆ ವರ್ತಿಸುತ್ತವೆ: z₁, z₂ ನಡುವಿನ ದೂರ |z₁ − z₂|, ಮಧ್ಯಬಿಂದು (z₁ + z₂) ÷ 2. ಇಲ್ಲಿ 0 ಯಿಂದ z ದೂರ |z| = {m}.","qd":"({z}) ÷ ({w}) ಭಾಗಿಸಿ. ಉತ್ತರವನ್ನು a + bi ರೂಪದಲ್ಲಿ ನೀಡಿ.","sd1":"ಅಂಶ ಮತ್ತು ಛೇದವನ್ನು ಸಂಯುಗ್ಮ {c} ಯಿಂದ ಗುಣಿಸಿ","qm":"z₁ = {z1} ಮತ್ತು z₂ = {z2} ನಡುವಿನ ದೂರ ಮತ್ತು ಮಧ್ಯಬಿಂದು ಕಂಡುಹಿಡಿಯಿರಿ.","qv":"ಡಿ ಮೊಯಿವರ್ ಪ್ರಮೇಯದಿಂದ (1 + i)^{n} ಕಂಡುಹಿಡಿಯಿರಿ.",
  "t5":"ಧ್ರುವ ರೂಪ: z = r(cos θ + i sin θ), ಇಲ್ಲಿ r = |z| = {m} ಮತ್ತು θ = {th}°, ಆದ್ದರಿಂದ z = {p}.",
  "t5z":"z = 0 ಗೆ ಮಾಪಾಂಕ 0, ಕೋನಾಂಕವಿಲ್ಲ, ಆದ್ದರಿಂದ ಧ್ರುವ ರೂಪವಿಲ್ಲ; ಉಳಿದ ಪ್ರತಿಯೊಂದು z ಅನ್ನು r(cos θ + i sin θ) ಎಂದು ಬರೆಯಬಹುದು.",
  "t6":"ಬೀಜಗಣಿತದ ಮೂಲಭೂತ ಪ್ರಮೇಯ: ಘಾತ n ಇರುವ ಬಹುಪದೋಕ್ತಿ ಸಮೀಕರಣಕ್ಕೆ ಸಂಕೀರ್ಣ ಸಂಖ್ಯೆಗಳಲ್ಲಿ ನಿಖರವಾಗಿ n ಮೂಲಗಳಿವೆ (ಪುನರಾವರ್ತನೆ ಸೇರಿ). ವಾಸ್ತವ ಸಹಗುಣಕಗಳಿದ್ದರೆ ವಾಸ್ತವವಲ್ಲದ ಮೂಲಗಳು ಸಂಯುಗ್ಮ ಜೋಡಿಗಳಾಗಿ ಬರುತ್ತವೆ, {z} ಮತ್ತು {c} ಯಂತೆ.",
  "q5":"ಮಾಪಾಂಕ {r} ಮತ್ತು ಕೋನಾಂಕ {th}° ಇರುವ ಸಂಕೀರ್ಣ ಸಂಖ್ಯೆಯನ್ನು a + ib ರೂಪದಲ್ಲಿ ಬರೆಯಿರಿ.",
  "q6":"{p} = 0 ಬಿಡಿಸಿ. ಬೀಜಗಣಿತದ ಮೂಲಭೂತ ಪ್ರಮೇಯ ಎಷ್ಟು ಮೂಲಗಳನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ?",
  "s6a":"ಘಾತ 3, ಆದ್ದರಿಂದ ನಿಖರವಾಗಿ 3 ಮೂಲಗಳು: ಪ್ರತಿಯೊಂದು ಅಪವರ್ತನವನ್ನು 0 ಗೆ ಸಮಮಾಡಿ.",
  "name":"ಸಂಕೀರ್ಣ ಸಂಖ್ಯೆಗಳು",
  "fsub":"z = a + ib, ಇಲ್ಲಿ i² = −1; ಮಾಪಾಂಕ |z| = √(a² + b²); ಕೋನಾಂಕ θ, tan θ = b ÷ a, ಸರಿಯಾದ ಚತುರ್ಥಕದಲ್ಲಿ",
  "idea":"ಸಂಕೀರ್ಣ ಸಂಖ್ಯೆ ಒಂದು ಸಮತಲದ ಮೇಲಿನ ಬಿಂದು: a ವಾಸ್ತವ ಅಕ್ಷದ ಮೇಲೆ, b ಕಾಲ್ಪನಿಕ ಅಕ್ಷದ ಮೇಲೆ. ಅದರ ಗಾತ್ರ ಮಾಪಾಂಕ, ದಿಕ್ಕು ಕೋನಾಂಕ; i ಯಿಂದ ಗುಣಿಸಿದರೆ ಅದು 90° ತಿರುಗುತ್ತದೆ.",
  "p.a":"ವಾಸ್ತವ ಭಾಗ a","p.b":"ಕಾಲ್ಪನಿಕ ಭಾಗ b","p.n":"ತಿರುಗುವಿಕೆ n: × iⁿ",
  "ex.phasor":"⚡ ಪರ್ಯಾಯ ವಿದ್ಯುತ್ ಮಂಡಲದ ಫೇಸರ್","ex.rotate":"🎮 ಬಿಂದುವನ್ನು 90° ತಿರುಗಿಸುವುದು","ex.roots":"✏️ x² + 1 = 0 ಬಿಡಿಸುವುದು","ex.argand":"🏫 ಫಲಕದ ಮೇಲೆ ಆರ್ಗಂಡ್ ನಕ್ಷೆ",
  "v.mod":"ಮಾಪಾಂಕ |z|","v.arg":"ಕೋನಾಂಕ θ","v.conj":"ಸಂಯುಗ್ಮ z̄","v.q":"z ಎಲ್ಲಿದೆ","v.w":"× iⁿ ನಂತರ",
  "qd0":"ಒಂದು ಅಕ್ಷದ ಮೇಲೆ","qd1":"ಮೊದಲ ಚತುರ್ಥಕ","qd2":"ಎರಡನೇ ಚತುರ್ಥಕ","qd3":"ಮೂರನೇ ಚತುರ್ಥಕ","qd4":"ನಾಲ್ಕನೇ ಚತುರ್ಥಕ",
  "t1":"z = {z} ಆರ್ಗಂಡ್ ಸಮತಲದಲ್ಲಿ ಬಿಂದು ({a}, {b}): ವಾಸ್ತವ ಅಕ್ಷದಲ್ಲಿ {a}, ಕಾಲ್ಪನಿಕ ಅಕ್ಷದಲ್ಲಿ {b}.",
  "t2":"ಅದರ ಮಾಪಾಂಕ |z| = √({a}² + {b}²) = {m} ಮೂಲಬಿಂದುವಿನಿಂದ ದೂರ (ಪೈಥಾಗೊರಸ್). ಅದರ ಕೋನಾಂಕ θ = {th}° ಧನ ವಾಸ್ತವ ಅಕ್ಷದಿಂದ ತಿರುಗುವಿಕೆ; ಇದನ್ನು −180° ಮತ್ತು 180° ನಡುವೆ ಇಡುತ್ತೇವೆ.",
  "t3.phasor":"ಕೇಳಿ: ಎಂಜಿನಿಯರ್‌ಗಳು ಪರ್ಯಾಯ ವೋಲ್ಟೇಜನ್ನು ತಿರುಗುವ ಬಾಣವಾಗಿ, ಅಂದರೆ ಫೇಸರ್ ಆಗಿ, ಬಿಡಿಸುತ್ತಾರೆ. ವಾಸ್ತವ ಭಾಗ ರೋಧಕದ ಮೇಲಿನ ವೋಲ್ಟೇಜ್, ಕಾಲ್ಪನಿಕ ಭಾಗ ಸುರುಳಿಯ ಮೇಲಿನದು. ಒಟ್ಟು {m} ಆ, ಅಥವಾ ಎರಡು ಭಾಗಗಳ ಮೊತ್ತವೇ? (|z| = {m}, ಏಕೆಂದರೆ ಭಾಗಗಳು 90° ನಲ್ಲಿವೆ.)",
  "t3.rotate":"ಕೇಳಿ: ಆಟದ ಒಂದು ಪಾತ್ರ ({a}, {b}) ನಲ್ಲಿದೆ; ಮೂಲಬಿಂದುವಿನ ಸುತ್ತ 90° ಅಪ್ರದಕ್ಷಿಣವಾಗಿ ತಿರುಗಬೇಕು. ಅದು ಎಲ್ಲಿ ತಲುಪುತ್ತದೆ? (i ಯಿಂದ ಗುಣಿಸಿ: ({ra}, {rb}).)",
  "t3.roots":"ಕೇಳಿ: x² + 1 = 0 ಗೆ ವಾಸ್ತವ ಮೂಲ ಏಕಿಲ್ಲ? (ಯಾವ ವಾಸ್ತವ ಸಂಖ್ಯೆಯ ವರ್ಗವೂ ಋಣವಲ್ಲ.) i² = −1 ಆದರೆ ಮೂಲಗಳು ±i. ಈಗ z = {z}, z² = {z2}.",
  "t3.argand":"ಕೇಳಿ: z ಎಲ್ಲಿದೆ? ({q}.) ಚತುರ್ಥಕ ಕೋನಾಂಕವನ್ನು ಹೇಗೆ ಬದಲಿಸುತ್ತದೆ? ಇಲ್ಲಿ θ = {th}°; ಸಂಯುಗ್ಮ z̄ = {c} ವಾಸ್ತವ ಅಕ್ಷದಲ್ಲಿ ಅದರ ಕನ್ನಡಿ ಬಿಂಬ.",
  "t4":"i ಯಿಂದ ಗುಣಿಸಿದರೆ ಬಿಂದು ಮೂಲಬಿಂದುವಿನ ಸುತ್ತ 90° ಅಪ್ರದಕ್ಷಿಣವಾಗಿ ತಿರುಗುತ್ತದೆ, ದೂರ ಬದಲಾಗುವುದಿಲ್ಲ: i(a + ib) = −b + ia. n = {n} ತಿರುಗುವಿಕೆಗಳ ನಂತರ z × iⁿ = {w}.",
  "q1":"ಫಲಕದಲ್ಲಿ: z = {z}. |z|, ಕೋನಾಂಕ θ, ಸಂಯುಗ್ಮ z̄ ಮತ್ತು n = {n} ಗೆ z × iⁿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1b":"ಮೂಲ ಕೋನ α = tan⁻¹(|b| ÷ |a|) = {al}°. z ಸ್ಥಾನ: {q}, ಆದ್ದರಿಂದ θ = {th}°.",
  "q2":"ಗುಣಿಸಿ: ({z1}) × ({z2}). ಉತ್ತರವನ್ನು a + ib ರೂಪದಲ್ಲಿ ಬರೆಯಿರಿ.",
  "s2a":"ಆವರಣಗಳಂತೆ ಗುಣಿಸಿ, ನಂತರ i² = −1 ಆದೇಶಿಸಿ.",
  "q3":"ಬಿಡಿಸಿ: {eq}.",
  "s3a":"ಶೋಧಕ D = b² − 4ac ಋಣ, ಆದ್ದರಿಂದ √D = i√|D|.",
  "q4":"ಒಂದು ಚಿತ್ರ ಬಿಡಿಸುವ ಆಪ್ ಬಿಂದು ({x}, {y}) ಅನ್ನು ಮೂಲಬಿಂದುವಿನ ಸುತ್ತ {d}° ಅಪ್ರದಕ್ಷಿಣವಾಗಿ ತಿರುಗಿಸುತ್ತದೆ. ಅದು ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತದೆ? ಸಂಕೀರ್ಣ ಸಂಖ್ಯೆಗಳನ್ನು ಬಳಸಿ.",
  "s4a":"{d}° ಅಪ್ರದಕ್ಷಿಣ ತಿರುಗುವಿಕೆ ಎಂದರೆ iⁿ ನಿಂದ ಗುಣಿಸುವುದು, n = {n}.",
  "c.re":"ವಾಸ್ತವ ಅಕ್ಷ","c.im":"ಕಾಲ್ಪನಿಕ ಅಕ್ಷ","c.noreal":"ವಾಸ್ತವ ಮೂಲ ಇಲ್ಲ","c.wave":"ನೆರಳು = ಸೈನ್ ಅಲೆ","c.game":"ಆಟದ ಪರದೆ"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, cxb = route-boost words, turnw = "turn the point" words
kw:{
  en:{law:["complex number","imaginary number","imaginary unit","imaginary part","argand","iota","complex conjugate","complex plane","complex root","modulus and argument","a + ib"],
    ex:{phasor:["phasor","ac circuit","impedance"],rotate:["rotate the point","rotating a point","turn the point","turn a point","game sprite","game character"],roots:["x² + 1","x^2 + 1","x²+1","square root of -1","√-1","no real root"],argand:["argand diagram","argand plane","plot z","which quadrant"]},
    param:{a:["real"],b:["imaginary"],n:["turns"]},
    cxb:["complex number","imaginary number","imaginary unit","argand","iota","complex conjugate","complex plane","complex root","phasor"],
    turnw:["rotate","turn","spin"]},
  es:{law:["número complejo","números complejos","plano complejo","unidad imaginaria","parte imaginaria","argand","conjugado","módulo y argumento","raíces complejas"],
    ex:{phasor:["fasor","impedancia"],rotate:["girar el punto","girar un punto","rotar el punto","personaje de videojuego"],roots:["x² + 1","sin raíz real","raíz de -1"],argand:["diagrama de argand","plano de argand","cuadrante"]},
    param:{a:["parte real"],b:["parte imaginaria"],n:["giros"]},
    cxb:["número complejo","números complejos","plano complejo","unidad imaginaria","argand","fasor","raíces complejas"],
    turnw:["girar","gira","rotar"]},
  hi:{law:["सम्मिश्र","आर्गंड","कोणांक","काल्पनिक संख्या","काल्पनिक भाग","संयुग्मी"],
    ex:{phasor:["फेज़र","फेजर","प्रतिबाधा"],rotate:["बिंदु को घुमा","खेल का पात्र"],roots:["x² + 1","कोई वास्तविक मूल नहीं","वास्तविक मूल नहीं"],argand:["आर्गंड आरेख","आर्गंड तल","चतुर्थांश"]},
    param:{a:["वास्तविक भाग"],b:["काल्पनिक भाग"],n:["घुमाव"]},
    cxb:["सम्मिश्र","आर्गंड","फेज़र","फेजर"],
    turnw:["घुमा","घुमाव"]},
  te:{law:["సంకీర్ణ సంఖ్య","ఆర్గాండ్","కోణాంకం","కల్పిత సంఖ్య","కల్పిత భాగ","సంయుగ్మ"],
    ex:{phasor:["ఫేజర్"],rotate:["బిందువును తిప్ప","ఆటలో పాత్ర"],roots:["x² + 1","వాస్తవ మూలం లేదు","వాస్తవ మూలాలు లేవు"],argand:["ఆర్గాండ్ చిత్ర","ఆర్గాండ్ తల"]},
    param:{a:["వాస్తవ భాగ"],b:["కల్పిత భాగ"],n:["భ్రమణాలు"]},
    cxb:["సంకీర్ణ సంఖ్య","ఆర్గాండ్","ఫేజర్"],
    turnw:["తిప్ప","భ్రమణ"]},
  ta:{law:["கலப்பு எண்","கலப்பெண்","ஆர்கண்ட்","கற்பனை எண்","கற்பனைப் பகுதி"],
    ex:{phasor:["ஃபேசர்"],rotate:["புள்ளியைச் சுழற்ற","புள்ளியை சுழற்ற","விளையாட்டுப் பாத்திரம்"],roots:["x² + 1","மெய் மூலம் இல்லை","மெய் மூலங்கள் இல்லை"],argand:["ஆர்கண்ட் வரைபட","ஆர்கண்ட் தள"]},
    param:{a:["மெய்ப் பகுதி"],b:["கற்பனைப் பகுதி"],n:["சுழற்சிகள்"]},
    cxb:["கலப்பு எண்","கலப்பெண்","ஆர்கண்ட்","ஃபேசர்"],
    turnw:["சுழற்ற","சுழற்று"]},
  kn:{law:["ಸಂಕೀರ್ಣ ಸಂಖ್ಯೆ","ಆರ್ಗಂಡ್","ಕೋನಾಂಕ","ಕಾಲ್ಪನಿಕ ಸಂಖ್ಯೆ","ಕಾಲ್ಪನಿಕ ಭಾಗ","ಸಂಯುಗ್ಮ"],
    ex:{phasor:["ಫೇಸರ್"],rotate:["ಬಿಂದುವನ್ನು ತಿರುಗಿಸ","ಆಟದ ಪಾತ್ರ"],roots:["x² + 1","ವಾಸ್ತವ ಮೂಲ ಇಲ್ಲ","ವಾಸ್ತವ ಮೂಲಗಳಿಲ್ಲ"],argand:["ಆರ್ಗಂಡ್ ನಕ್ಷೆ","ಆರ್ಗಂಡ್ ಸಮತಲ"]},
    param:{a:["ವಾಸ್ತವ ಭಾಗ"],b:["ಕಾಲ್ಪನಿಕ ಭಾಗ"],n:["ತಿರುಗುವಿಕೆ"]},
    cxb:["ಸಂಕೀರ್ಣ ಸಂಖ್ಯೆ","ಆರ್ಗಂಡ್","ಫೇಸರ್"],
    turnw:["ತಿರುಗಿಸ"]}
}
});
})(window.TB);
