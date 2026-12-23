// Inverse Trigonometric Functions (sin⁻¹, cos⁻¹, tan⁻¹ and principal values) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='inversetrig', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const FN=['sin⁻¹','cos⁻¹','tan⁻¹'], RT=['sin','cos','tan'];
const RG=['−90° ≤ θ ≤ 90°','0° ≤ θ ≤ 180°','−90° < θ < 90°'], DOM=['−1 ≤ x ≤ 1','−1 ≤ x ≤ 1','x ∈ ℝ'];
const fOf=p=>{ const i=FN.indexOf(p.fn); return i<0?0:i; };   // any unknown function name → sin⁻¹
const z0=v=>Math.abs(v)<1e-9?0:v;
const FNRE=/(sin|cos|tan)\s*(?:⁻¹|\^\s*\(?\s*-\s*1\s*\)?|-1(?![\d.]))|\barc\s*(sin|cos|tan)|\b(sin|cos|tan)\s+inverse|inverse\s+(sin|cos|tan)/;
TB.topic({
id:ID, subj:'math', ord:90, short:"θ = sin⁻¹ x",
hint:[],
route:[{re:'(sin|cos|tan)\\s*(⁻¹|\\^\\s*\\(?\\s*-\\s*1|-1(?![\\d.]))|\\barc\\s*(sin|cos|tan)|\\b(sin|cos|tan)\\s+inverse|inverse\\s+(trig|sin|cos|tan)',kw:'itb',s:16}],   // sin⁻¹ / arcsin / "sin inverse" and principal-value words beat Heights & Distances, Trig Identities and Pythagoras (ladder, kite, ramp)
formula:'θ = sin⁻¹ x ⇔ sin θ = x · θ = cos⁻¹ x ⇔ cos θ = x · θ = tan⁻¹ x ⇔ tan θ = x',
params:{ fn:{l:'p.fn',choice:FN}, x:{l:'p.x',u:'',min:-3,max:3,step:0.01} },
examples:[
  {id:'ramp',set:{fn:'tan⁻¹',x:0.25}},
  {id:'ladder',set:{fn:'cos⁻¹',x:0.25}},
  {id:'kite',set:{fn:'sin⁻¹',x:0.6}},
  {id:'calc',set:{fn:'sin⁻¹',x:-0.5}}
],
calc(p){ const i=fOf(p), x=clamp(isFinite(+p.x)?+p.x:0,-3,3), ok=i===2||Math.abs(x)<=1+1e-12, xx=clamp(x,-1,1);
  const th=!ok?NaN:z0((i===0?Math.asin(xx):i===1?Math.acos(xx):Math.atan(x))/RAD);
  const oth=!ok?NaN:z0(i===0?180-th:i===1?-th:th+180);
  return {i,x,ok,th,oth,f:FN[i],r:RT[i]}; },
vals(p,r,ex){ return [[tx('p.fn'),r.f],['x',fmt(r.x,3)],[tx('v.th'),r.ok?fmt(r.th)+'°':tx('nodom')],[tx('v.rad'),r.ok?fmt(r.th/180,3)+'π':'—'],
  [tx('v.rg'),RG[r.i]],[tx('v.dom'),DOM[r.i]],[tx('v.chk'),r.ok?r.r+' '+fmt(r.th)+'° = '+fmt(r.x,3):'—'],[tx('v.oth'),r.ok?fmt(r.oth)+'°':'—'],
  [tx('v.id'),r.i<2?'sin⁻¹x + cos⁻¹x = 90°':'tan⁻¹(−x) = −tan⁻¹x']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const M=v=>fmt(v).replace(/^-/,'−'), X=fmt(r.x,3).replace(/^-/,'−'), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and symbols are filled in with {placeholders}.
  const rg=RG[r.i].split(/ [≤<] θ [≤<] /), v={X,f:r.f,r:r.r,nm:['sin','cos','tan'].includes(r.r)?S('nm.'+r.r):undefined,th:M(r.th),oth:M(r.oth),lo:rg[0],hi:rg[1]};
  out.push(['ramp','ladder','kite','calc'].includes(ex.id)?S('ex.'+ex.id,v):undefined);
  out.push(S('idea',v));
  if(!r.ok){ out.push(S('none',v)); out.push(S('tryNone')); return out; }
  out.push(S('ans',v));
  out.push(S('other',v)+(ex.id==='ladder'?' '+S('ladder'):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const X=fmt(r.x,3);
  return [r.ok?tx('t1',{f:r.f,x:X,r:r.r,th:fmt(r.th)}):tx('t1n',{f:r.f,x:X,r:r.r}),
    r.ok?tx('t2',{th:fmt(r.th),oth:fmt(r.oth),x:X,rg:RG[r.i]}):tx('t2n',{f:r.f}),
    tx('t3.'+ex.id),tx('t4',{f:r.f,r:r.r,dom:DOM[r.i],rg:RG[r.i]}),...this._props(r)]; },
// properties: sin⁻¹x + cos⁻¹x = 90°, tan⁻¹x + tan⁻¹(1/x) = 90°, f(−x), and the tan⁻¹ sum formula — with the board's x
_props(r){ const xc=clamp(r.x,-1,1), a=z0(Math.asin(xc)/RAD), b=z0(Math.acos(xc)/RAD), out=[];
  if(r.i===2&&Math.abs(r.x)>1e-9){ const ta=Math.atan(r.x)/RAD, tb=Math.atan(1/r.x)/RAD; out.push(tx('t5t',{x:fmt(r.x,3),ix:fmt(1/r.x,3),a:fmt(ta),b:fmt(tb),s:fmt(ta+tb)})); }
  else out.push(tx('t5',{x:fmt(xc,3),a:fmt(a),b:fmt(b)}));
  out.push(tx('t6',{f:r.f,nx:fmt(z0(-r.x),3),nv:r.ok?fmt(z0(r.i===1?180-r.th:-r.th)):'—'}),tx('t7'));
  return out; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, tt=t>=999?0:t, k=t>=999?1:clamp((t%8)/1.6,0,1);
  if(id==='kite') sky(c,W,H,THEME.sky2,THEME.sky); else sky(c,W,H);
  c.save();
  // ---- left: the example, a line at angle θ from a pivot, with its two legs
  const ox=70, oy=440, L=300, a=(r.ok?r.th:0)*RAD*k, ca=Math.cos(a), sa=Math.sin(a);
  c.fillStyle=id==='kite'?'#6aa84f':'rgba(120,120,120,0.35)'; c.fillRect(0,oy,450,H-oy);
  if(id==='calc'){ // a calculator and a unit circle
    c.fillStyle='#37474f'; rr(c,30,150,170,250,16); c.fill(); c.fillStyle='#c5e1a5'; rr(c,45,165,140,50,8); c.fill();
    c.fillStyle='#1b5e20'; c.font='800 15px '+CF; c.textAlign='right'; c.textBaseline='middle'; c.fillText(r.ok?fmt(r.th)+'°':'—',178,190,130);
    for(let i=0;i<4;i++) for(let j=0;j<3;j++){ c.fillStyle=(i+j)%3?'#90a4ae':'#ffb74d'; rr(c,52+j*44,232+i*40,34,28,6); c.fill(); }
    const ux=330, uy=290, R=90; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.arc(ux,uy,R,0,7); c.moveTo(ux-R-15,uy); c.lineTo(ux+R+15,uy); c.moveTo(ux,uy-R-15); c.lineTo(ux,uy+R+15); c.stroke();
    if(r.ok){ c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(ux,uy,30,0,-a,a>0); c.stroke(); c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); c.moveTo(ux,uy); c.lineTo(ux+R*ca,uy-R*sa); c.stroke();
      c.fillStyle=THEME.vel; c.beginPath(); c.arc(ux+R*ca,uy-R*sa,6,0,7); c.fill();
      const b=r.oth*RAD; c.strokeStyle=THEME.muted; c.setLineDash([5,5]); c.beginPath(); c.moveTo(ux,uy); c.lineTo(ux+R*Math.cos(b),uy-R*Math.sin(b)); c.stroke(); c.setLineDash([]); }
    label(c,tx('c.pv'),ux,uy+R+34,THEME.vel,14);
  } else if(r.ok){
    const P=[ox+L*ca,oy-L*sa];
    if(id==='ladder'){ c.fillStyle='#a1887f'; c.fillRect(P[0],Math.min(P[1],oy)-30,24,Math.abs(oy-P[1])+30); }
    // legs
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.setLineDash([7,5]); c.beginPath(); c.moveTo(ox,oy); c.lineTo(P[0],oy); c.stroke();
    c.strokeStyle=THEME.force; c.beginPath(); c.moveTo(P[0],oy); c.lineTo(P[0],P[1]); c.stroke(); c.setLineDash([]);
    // the object along the slanted side
    if(id==='ramp'){ c.fillStyle='rgba(200,162,106,0.55)'; c.beginPath(); c.moveTo(ox,oy); c.lineTo(P[0],P[1]); c.lineTo(P[0],oy); c.closePath(); c.fill();
      c.strokeStyle='#c8a26a'; c.lineWidth=10; c.beginPath(); c.moveTo(ox,oy); c.lineTo(P[0],P[1]); c.stroke();
      const f=(tt*0.15)%1, bx=ox+L*ca*f, by=oy-L*sa*f; c.save(); c.translate(bx,by); c.rotate(-a); c.fillStyle='#8d6e63'; c.fillRect(-18,-36,36,30); c.restore(); }
    else if(id==='ladder'){ c.strokeStyle='#ffb300'; c.lineWidth=5; const nx=-sa*10, ny=-ca*10;
      c.beginPath(); c.moveTo(ox+nx,oy+ny); c.lineTo(P[0]+nx,P[1]+ny); c.moveTo(ox-nx,oy-ny); c.lineTo(P[0]-nx,P[1]-ny); c.stroke();
      c.lineWidth=3; for(let i=1;i<10;i++){ const q=[ox+L*ca*i/10,oy-L*sa*i/10]; c.beginPath(); c.moveTo(q[0]+nx,q[1]+ny); c.lineTo(q[0]-nx,q[1]-ny); c.stroke(); }
      const f=0.2+0.5*(0.5+0.5*Math.sin(tt*0.8)); person(c,ox+L*ca*f+8,oy-L*sa*f,0.5,THEME.ink); }
    else { c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.beginPath(); c.moveTo(ox,oy-30); c.quadraticCurveTo((ox+P[0])/2,(oy+P[1])/2+12,P[0],P[1]); c.stroke(); person(c,ox,oy,0.7,THEME.ink);
      const bob=Math.sin(tt*2)*5; c.save(); c.translate(P[0],P[1]+bob); c.rotate(0.3*Math.sin(tt)); c.fillStyle='#e53935'; c.beginPath(); c.moveTo(0,-26); c.lineTo(18,0); c.lineTo(0,26); c.lineTo(-18,0); c.closePath(); c.fill(); c.restore(); }
    // angle arc
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(ox,oy,46,0,-a,a>0); c.stroke();
    label(c,'θ = '+fmt(r.th*k)+'°',ox+95,oy+(a>=0?-22:22),THEME.gold,15,'left');
    const lab=id==='ramp'?['c.rise','c.run','']:id==='ladder'?['','c.foot','c.lad']:['c.h','','c.str'];
    if(lab[0]) label(c,tx(lab[0]),clamp(P[0]+12,20,440),(oy+P[1])/2,THEME.force,14,'left');
    if(lab[1]) label(c,tx(lab[1]),clamp((ox+P[0])/2,40,420),oy+24,THEME.vel,14);
    if(lab[2]) label(c,tx(lab[2]),clamp((ox+P[0])/2-24,40,420),(oy+P[1])/2-26,THEME.ink,14);
  }
  if(!r.ok) label(c,tx('c.nodom'),225,300,THEME.force,17);
  // ---- right: the graph y = f⁻¹(x) with its principal branch, domain and range
  const gx0=490, gx1=930, gy0=150, gy1=515, X=v=>gx0+(v+3)/6*(gx1-gx0), Y=d=>gy1-(d+100)/290*(gy1-gy0);
  const ranges=[[-90,90],[0,180],[-90,90]][r.i];
  c.fillStyle='rgba(255,201,77,0.13)'; c.fillRect(gx0,Y(ranges[1]),gx1-gx0,Y(ranges[0])-Y(ranges[1]));
  if(r.i<2){ c.fillStyle='rgba(57,208,255,0.12)'; c.fillRect(X(-1),gy0,X(1)-X(-1),gy1-gy0); }
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(gx0,Y(0)); c.lineTo(gx1,Y(0)); c.moveTo(X(0),gy0); c.lineTo(X(0),gy1); c.stroke();
  c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='right'; c.textBaseline='middle';
  [-90,90,180].forEach(d=>{ c.fillText(d+'°',X(0)-6,Y(d)); c.fillRect(X(0)-3,Y(d),6,1); });
  c.textAlign='center'; c.textBaseline='top'; [-3,-2,-1,1,2,3].forEach(v=>{ c.fillText(String(v),X(v),Y(0)+5); });
  // the whole (many-valued) relation, faint, then the principal branch
  c.save(); c.beginPath(); c.rect(gx0,gy0,gx1-gx0,gy1-gy0); c.clip();
  c.strokeStyle='rgba(154,163,212,0.45)'; c.lineWidth=2;
  if(r.i<2){ c.beginPath(); for(let d=-100;d<=190;d+=2){ const v=r.i===0?Math.sin(d*RAD):Math.cos(d*RAD); d>-100?c.lineTo(X(v),Y(d)):c.moveTo(X(v),Y(d)); } c.stroke(); }
  else { [-90,90].forEach(o=>{ c.beginPath(); for(let d=o+1;d<=o+179;d+=2){ const v=clamp(Math.tan(d*RAD),-4,4); d>o+1?c.lineTo(X(v),Y(d)):c.moveTo(X(v),Y(d)); } c.stroke(); }); }
  c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); const N=60;
  for(let j=0;j<=N*k;j++){ let v,d; if(r.i===2){ v=-3+6*j/N; d=Math.atan(v)/RAD; } else { v=-1+2*j/N; d=(r.i===0?Math.asin(v):Math.acos(v))/RAD; } j?c.lineTo(X(v),Y(d)):c.moveTo(X(v),Y(d)); } c.stroke();
  c.restore();
  // the cursor at x
  c.strokeStyle=THEME.force; c.lineWidth=2; c.setLineDash([5,4]); c.beginPath(); c.moveTo(X(r.x),gy0); c.lineTo(X(r.x),gy1); c.stroke(); c.setLineDash([]);
  if(r.ok){ c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(r.x),Y(r.th),8,0,7); c.fill();
    c.strokeStyle=THEME.gold; c.setLineDash([3,4]); c.beginPath(); c.moveTo(X(r.x),Y(r.th)); c.lineTo(X(0),Y(r.th)); c.stroke(); c.setLineDash([]); }
  label(c,'y = '+r.f+'x',gx1-60,gy0+16,THEME.vel,15);
  label(c,tx('c.rng')+': '+RG[r.i],gx0+120,Y(ranges[1])-14<gy0+8?gy0+44:Y(ranges[1])-14,THEME.gold,13);
  label(c,tx('c.dom')+': '+DOM[r.i],gx1-110,gy1-14,THEME.vel,13);
  readout(c,[r.ok?'θ = '+r.f+'('+fmt(r.x,3)+') = '+fmt(r.th)+'°':'θ = '+r.f+'('+fmt(r.x,3)+') = —',r.ok?'θ = '+fmt(r.th/180,3)+'π':'|x| > 1',
    r.ok?'✓ '+r.r+' '+fmt(r.th)+'° = '+fmt(r.x,3):DOM[r.i],RG[r.i]],16,12);
  c.restore();
},
problems(p,r,ex){ const X=fmt(r.x,3);
  const cur={from:true,q:tx('q1',{f:r.f,x:X}),
    steps:r.ok?[tx('s1a',{rg:RG[r.i]}),`θ = ${r.f}(${X}) = ${fmt(r.th)}° = ${fmt(r.th/180,3)}π`,`${r.r} ${fmt(r.th)}° = ${fmt(r.i===0?Math.sin(r.th*RAD):r.i===1?Math.cos(r.th*RAD):Math.tan(r.th*RAD),3)} ✓`]:[`|${X}| > 1`,tx('s1n')],
    ans:r.ok?`θ = ${fmt(r.th)}° = ${fmt(r.th/180,3)}π`:tx('nodom')};
  const [fi,xs,an]=pick([[0,'−1/2',-30],[1,'−1/2',120],[2,'−√3',-60],[1,'−√3/2',150],[0,'√3/2',60],[2,'1',45],[1,'−1',180],[0,'−1/√2',-45],[2,'1/√3',30],[1,'1/√2',45]]);
  const q2={q:tx('q2',{e:`${FN[fi]}(${xs})`}),steps:[tx('s2a',{rg:RG[fi]}),`${RT[fi]}(${an}°) = ${xs}`],ans:`${an}°`};
  const [h,d]=pick([[1,12],[0.5,4],[1.2,5],[2,10],[0.9,3],[1.5,6]]), t3=Math.atan(h/d)/RAD;
  const q3={q:tx('q3',{h:fmt(h),d:fmt(d)}),steps:[`tan θ = ${fmt(h)} ÷ ${fmt(d)} = ${fmt(h/d,3)}`,`θ = tan⁻¹(${fmt(h/d,3)}) = ${fmt(t3)}°`],ans:`θ = ${fmt(t3)}°`};
  const [a4,b4,h4]=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]), ty=pick([0,1]);
  const q4=ty===0?{q:tx('q4',{e:`sin(cos⁻¹(${a4}/${h4}))`}),steps:[tx('s4c',{a:a4,h:h4}),`√(${h4}² − ${a4}²) = ${b4}`,`sin θ = ${b4}/${h4}`],ans:`${b4}/${h4}`}
    :{q:tx('q4',{e:`tan(sin⁻¹(${a4}/${h4}))`}),steps:[tx('s4s',{a:a4,h:h4}),`√(${h4}² − ${a4}²) = ${b4}`,`tan θ = ${a4}/${b4}`],ans:`${a4}/${b4}`};
  // 5: tan⁻¹x + tan⁻¹y = tan⁻¹((x + y) ÷ (1 − xy)) when xy < 1
  const [x5,y5,n5,d5,v5]=pick([['1/2','1/3',5/6,5/6,'45°'],['1/4','3/5',17/20,17/20,'45°'],['1/5','2/3',13/15,13/15,'45°'],['1/2','1/5',7/10,9/10,'tan⁻¹(7/9)'],['1/3','1/4',7/12,11/12,'tan⁻¹(7/11)'],['1/7','1/8',15/56,55/56,'tan⁻¹(3/11)']]);
  const q5={q:tx('q5',{a:x5,b:y5}),steps:[`tan⁻¹x + tan⁻¹y = tan⁻¹((x + y) ÷ (1 − xy)), xy = ${x5} × ${y5} < 1`,`(x + y) ÷ (1 − xy) = ${fmt(n5,4)} ÷ ${fmt(d5,4)} = ${fmt(n5/d5,4)}`],ans:v5};
  // 6: cos⁻¹(−x) = 180° − cos⁻¹x and sin⁻¹x = 90° − cos⁻¹x
  const [x6,a6]=pick([['1/2',60],['√3/2',30],['1/√2',45],['0',90]]);
  const q6={q:tx('q6',{x:x6,a:a6}),steps:[`cos⁻¹(−${x6}) = 180° − cos⁻¹(${x6}) = 180° − ${a6}° = ${180-a6}°`,`sin⁻¹(${x6}) = 90° − cos⁻¹(${x6}) = 90° − ${a6}° = ${90-a6}°`],ans:`${180-a6}°, ${90-a6}°`};
  return [cur,pick([q2,q6]),q3,pick([q4,q5])]; },
parse(q,nums,setP,x){ const s=q.replace(/−/g,'-'), KW=x.KW||{};
  const used=v=>nums.forEach(n=>{ if(!n.kind&&n.v===v) n.kind='used'; });
  let fi=-1, at=-1, m=s.match(FNRE);
  if(m){ fi=RT.indexOf(m[1]||m[2]||m[3]||m[4]); at=m.index+m[0].length; used(-1); }
  else { [['fsin',0],['fcos',1],['ftan',2]].forEach(([g,i])=>{ if(fi>=0) return; for(const w of (KW[g]||[])){ const j=s.indexOf(w); if(j>=0){ fi=i; at=j+w.length; break; } } }); }
  if(fi>=0) setP('fn',FN[fi],null);
  let val=null, mm;
  if(at>=0&&(mm=s.slice(at).match(/^[^\d-]{0,24}?\(?\s*(-?\d*\.?\d+)(?:\s*\/\s*(\d*\.?\d+))?/))){ val=+mm[1]/(mm[2]?+mm[2]:1); used(+mm[1]); if(mm[2]) used(+mm[2]); }
  if(val==null&&(mm=s.match(/(\d+(?:\.\d+)?)\s*in\s*(\d+(?:\.\d+)?)/))&&+mm[2]>0){ val=+mm[1]/+mm[2]; used(+mm[1]); used(+mm[2]); if(fi<0) setP('fn','tan⁻¹',null); }
  if(val==null){ const ls=x.byKind('length'); if(ls.length>=2){ const a=ls[0].v*ls[0].f, b=ls[1].v*ls[1].f; if(Math.max(a,b)>0) val=Math.min(a,b)/Math.max(a,b); } }
  if(val!=null) setP('x',val,'x = '+fmt(val,3)); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","angle of a loading ramp: tan⁻¹(0.25)","ramp",{"fn":"tan⁻¹","x":0.25}],
  ["en","ladder foot 1 m from the wall, ladder 4 m long: find the angle with cos inverse","ladder",{"fn":"cos⁻¹","x":0.25}],
  ["en","kite string 50 m, kite 30 m high: arcsin gives the angle","kite",{"fn":"sin⁻¹","x":0.6}],
  ["en","calculator principal value of sin^-1(-0.5)","calc",{"fn":"sin⁻¹","x":-0.5}],
  ["es","ángulo de una rampa de carga con arcotangente 0.2","ramp",{"fn":"tan⁻¹","x":0.2}],
  ["hi","सीढ़ी का कोण cos⁻¹(0.3), मुख्य मान","ladder",{"fn":"cos⁻¹","x":0.3}],
  ["te","గాలిపటం దారం కోణం sin⁻¹(0.5) ప్రధాన విలువ","kite",{"fn":"sin⁻¹","x":0.5}],
  ["ta","கணிப்பான் முதன்மை மதிப்பு cos⁻¹(-0.5)","calc",{"fn":"cos⁻¹","x":-0.5}],
  ["kn","ಲೋಡಿಂಗ್ ಇಳಿಜಾರು tan⁻¹ 0.5 ಕೋನ","ramp",{"fn":"tan⁻¹","x":0.5}]
],
i18n:{
 en:{
   "sw.nm.sin":"opposite side ÷ slope side (hypotenuse)","sw.nm.cos":"side along the ground ÷ slope side (hypotenuse)","sw.nm.tan":"height ÷ length along the ground","sw.ex.ramp":"A loading ramp rises {X} m for every 1 m along the ground. How steep is it?","sw.ex.ladder":"A ladder's foot stands out from the wall by {X} of its length. What angle does it make with the ground?","sw.ex.kite":"A kite string: the kite's height is {X} of the string's length. What angle does the string make?","sw.ex.calc":"A calculator is asked for {f}({X}).","sw.idea":"Normal trig turns an angle into a ratio. The <b>inverse</b> (written {f}) runs it <b>backwards</b>: ratio in, angle out. Here {r} means {nm}.","sw.none":"But {r} of an angle is never bigger than 1 or smaller than −1, so {f}({X}) has <b>no answer</b>.","sw.tryNone":"Try it: bring x between −1 and 1 and watch the angle appear.","sw.ans":"{f}({X}) = <b>{th}°</b>. Check: {r} {th}° = {X}.","sw.other":"Other angles have the same {r} (like {oth}°), so the calculator always picks one agreed answer, between {lo} and {hi}.","sw.ladder":"Safety tip: a ladder is safest at about 75° to the ground.","sw.try":"Try it: switch between sin⁻¹, cos⁻¹ and tan⁻¹ and watch the gold angle in the triangle change.",
  "v.id":"identity",
  "t5":"Property: sin⁻¹x + cos⁻¹x = 90° (π/2) for every x in [−1, 1]. Here sin⁻¹({x}) + cos⁻¹({x}) = {a}° + {b}° = 90°: the two acute angles of one right triangle.",
  "t5t":"Property: tan⁻¹x + tan⁻¹(1/x) = 90° when x > 0 (and −90° when x < 0). Here tan⁻¹({x}) + tan⁻¹({ix}) = {a}° + {b}° = {s}°.",
  "t6":"Negative inputs: sin⁻¹(−x) = −sin⁻¹x and tan⁻¹(−x) = −tan⁻¹x, but cos⁻¹(−x) = 180° − cos⁻¹x (its range is 0° to 180°). So {f}({nx}) = {nv}°.",
  "t7":"Sum formula: tan⁻¹x + tan⁻¹y = tan⁻¹((x + y) ÷ (1 − xy)) when xy < 1. Example: tan⁻¹(1/2) + tan⁻¹(1/3) = tan⁻¹(1) = 45°. Also 2 tan⁻¹x = tan⁻¹(2x ÷ (1 − x²)) for −1 < x < 1.",
  "q5":"Find tan⁻¹({a}) + tan⁻¹({b}).",
  "q6":"Given cos⁻¹({x}) = {a}°, find cos⁻¹(−{x}) and sin⁻¹({x}) without a calculator.",
  "name":"Inverse Trigonometric Functions",
  "fsub":"θ = sin⁻¹ x means sin θ = x with −90° ≤ θ ≤ 90°; cos⁻¹ x: 0° ≤ θ ≤ 180°; tan⁻¹ x: −90° < θ < 90°",
  "idea":"An inverse trig function runs a ratio backwards: give it a ratio and it returns the angle. Many angles share each ratio, so it gives one agreed answer: the principal value.",
  "p.fn":"function","p.x":"ratio x",
  "ex.ramp":"📦 Angle of a loading ramp","ex.ladder":"🪜 Safe ladder angle","ex.kite":"🪁 Kite string angle","ex.calc":"🧮 Calculator principal value",
  "v.th":"angle θ","v.rad":"θ in radians","v.rg":"principal range","v.chk":"check","v.oth":"another angle, same ratio","v.dom":"domain",
  "nodom":"no angle: x is outside −1 ≤ x ≤ 1",
  "t1":"{f}({x}) asks: which angle has {r} θ = {x}? The board answers θ = {th}°.",
  "t1n":"{f}({x}) has no answer: {r} θ is never more than 1 or less than −1.",
  "t2":"Many angles share this ratio ({th}° and {oth}° both give {x}), so the function returns one agreed value, the principal value, in the range {rg}.",
  "t2n":"The domain of {f} is −1 ≤ x ≤ 1. Only tan⁻¹ accepts every number, because tan θ can be any size.",
  "t3.ramp":"Ask: why tan⁻¹ for a ramp? (We know the rise and the run, the two shorter sides: tan θ = rise ÷ run.) A wheelchair ramp of 1 in 12 has θ = tan⁻¹(1/12) ≈ 4.8°.",
  "t3.ladder":"Ask: why cos⁻¹ for a ladder? (We know how far the foot is from the wall and the ladder's length: cos θ = foot ÷ length.) The safety rule, foot = ¼ of the length, gives cos⁻¹ 0.25 ≈ 75.5°.",
  "t3.kite":"Ask: why sin⁻¹ for a kite? (We know the height and the string length: sin θ = height ÷ string.) A 50 m string with the kite 30 m up gives sin⁻¹ 0.6 ≈ 36.9°.",
  "t3.calc":"Ask: sin 210° is also −0.5. Why does the calculator say sin⁻¹(−0.5) = −30°? (sin⁻¹ only answers with angles from −90° to 90°.)",
  "t4":"The graph of y = {f}(x) is the mirror image of the restricted {r} graph in the line y = x: domain {dom}, range {rg}.",
  "q1":"On the board: θ = {f}({x}). Find θ in degrees and in radians, and check your answer.",
  "s1a":"The principal value lies in {rg}.",
  "s1n":"There is no angle: the ratio must lie between −1 and 1.",
  "q2":"Find the principal value of {e}.",
  "s2a":"Look for the angle in {rg} with this ratio.",
  "q3":"A loading ramp rises {h} m over a horizontal run of {d} m. Find its angle with the ground.",
  "q4":"Without a calculator, find {e}.",
  "s4c":"Let θ = cos⁻¹({a}/{h}): adjacent side {a}, hypotenuse {h}.",
  "s4s":"Let θ = sin⁻¹({a}/{h}): opposite side {a}, hypotenuse {h}.",
  "c.rise":"rise","c.run":"run","c.foot":"foot to wall","c.lad":"ladder","c.h":"height","c.str":"string","c.dom":"domain","c.rng":"range","c.nodom":"no angle: |x| > 1","c.pv":"principal value"
 },
 es:{
   "sw.nm.sin":"cateto opuesto ÷ lado inclinado (hipotenusa)","sw.nm.cos":"lado sobre el suelo ÷ lado inclinado (hipotenusa)","sw.nm.tan":"altura ÷ longitud sobre el suelo","sw.ex.ramp":"Una rampa de carga sube {X} m por cada 1 m sobre el suelo. ¿Qué inclinación tiene?","sw.ex.ladder":"El pie de una escalera se separa de la pared {X} de su longitud. ¿Qué ángulo forma con el suelo?","sw.ex.kite":"El hilo de una cometa: la altura de la cometa es {X} de la longitud del hilo. ¿Qué ángulo forma el hilo?","sw.ex.calc":"A una calculadora se le pide {f}({X}).","sw.idea":"La trigonometría normal convierte un ángulo en una razón. La <b>inversa</b> (escrita {f}) lo hace <b>al revés</b>: entra una razón, sale un ángulo. Aquí {r} significa {nm}.","sw.none":"Pero el {r} de un ángulo nunca es mayor que 1 ni menor que −1, así que {f}({X}) <b>no tiene respuesta</b>.","sw.tryNone":"Pruébalo: lleva x entre −1 y 1 y mira cómo aparece el ángulo.","sw.ans":"{f}({X}) = <b>{th}°</b>. Comprobación: {r} {th}° = {X}.","sw.other":"Otros ángulos tienen el mismo {r} (como {oth}°), así que la calculadora siempre elige una respuesta acordada, entre {lo} y {hi}.","sw.ladder":"Consejo de seguridad: una escalera es más segura a unos 75° del suelo.","sw.try":"Pruébalo: cambia entre sin⁻¹, cos⁻¹ y tan⁻¹ y mira cómo cambia el ángulo dorado del triángulo.",
  "v.id":"identidad",
  "t5":"Propiedad: sin⁻¹x + cos⁻¹x = 90° (π/2) para todo x en [−1, 1]. Aquí sin⁻¹({x}) + cos⁻¹({x}) = {a}° + {b}° = 90°: los dos ángulos agudos de un mismo triángulo rectángulo.",
  "t5t":"Propiedad: tan⁻¹x + tan⁻¹(1/x) = 90° si x > 0 (y −90° si x < 0). Aquí tan⁻¹({x}) + tan⁻¹({ix}) = {a}° + {b}° = {s}°.",
  "t6":"Entradas negativas: sin⁻¹(−x) = −sin⁻¹x y tan⁻¹(−x) = −tan⁻¹x, pero cos⁻¹(−x) = 180° − cos⁻¹x (su rango va de 0° a 180°). Así {f}({nx}) = {nv}°.",
  "t7":"Fórmula de la suma: tan⁻¹x + tan⁻¹y = tan⁻¹((x + y) ÷ (1 − xy)) si xy < 1. Ejemplo: tan⁻¹(1/2) + tan⁻¹(1/3) = tan⁻¹(1) = 45°. También 2 tan⁻¹x = tan⁻¹(2x ÷ (1 − x²)) para −1 < x < 1.",
  "q5":"Halla tan⁻¹({a}) + tan⁻¹({b}).",
  "q6":"Si cos⁻¹({x}) = {a}°, halla cos⁻¹(−{x}) y sin⁻¹({x}) sin calculadora.",
  "name":"Funciones trigonométricas inversas",
  "fsub":"θ = sin⁻¹ x significa sin θ = x con −90° ≤ θ ≤ 90°; cos⁻¹ x: 0° ≤ θ ≤ 180°; tan⁻¹ x: −90° < θ < 90°",
  "idea":"Una función trigonométrica inversa recorre una razón al revés: le das la razón y devuelve el ángulo. Muchos ángulos comparten cada razón, así que da una respuesta acordada: el valor principal.",
  "p.fn":"función","p.x":"razón x",
  "ex.ramp":"📦 Ángulo de una rampa de carga","ex.ladder":"🪜 Ángulo seguro de una escalera","ex.kite":"🪁 Ángulo del hilo de una cometa","ex.calc":"🧮 Valor principal en la calculadora",
  "v.th":"ángulo θ","v.rad":"θ en radianes","v.rg":"rango principal","v.chk":"comprobación","v.oth":"otro ángulo, misma razón","v.dom":"dominio",
  "nodom":"no hay ángulo: x está fuera de −1 ≤ x ≤ 1",
  "t1":"{f}({x}) pregunta: ¿qué ángulo tiene {r} θ = {x}? La pizarra responde θ = {th}°.",
  "t1n":"{f}({x}) no tiene respuesta: {r} θ nunca es mayor que 1 ni menor que −1.",
  "t2":"Muchos ángulos comparten esta razón ({th}° y {oth}° dan {x}), así que la función devuelve un valor acordado, el valor principal, en el rango {rg}.",
  "t2n":"El dominio de {f} es −1 ≤ x ≤ 1. Solo tan⁻¹ acepta cualquier número, porque tan θ puede tomar cualquier tamaño.",
  "t3.ramp":"Pregunta: ¿por qué tan⁻¹ para una rampa? (Conocemos la subida y el avance, los dos lados cortos: tan θ = subida ÷ avance.) Una rampa para silla de ruedas de 1 en 12 tiene θ = tan⁻¹(1/12) ≈ 4.8°.",
  "t3.ladder":"Pregunta: ¿por qué cos⁻¹ para una escalera? (Conocemos la distancia del pie a la pared y el largo: cos θ = pie ÷ largo.) La regla de seguridad, pie = ¼ del largo, da cos⁻¹ 0.25 ≈ 75.5°.",
  "t3.kite":"Pregunta: ¿por qué sin⁻¹ para una cometa? (Conocemos la altura y el largo del hilo: sin θ = altura ÷ hilo.) Un hilo de 50 m con la cometa a 30 m da sin⁻¹ 0.6 ≈ 36.9°.",
  "t3.calc":"Pregunta: sin 210° también vale −0.5. ¿Por qué la calculadora dice sin⁻¹(−0.5) = −30°? (sin⁻¹ solo responde con ángulos de −90° a 90°.)",
  "t4":"La gráfica de y = {f}(x) es el reflejo de la gráfica restringida de {r} en la recta y = x: dominio {dom}, rango {rg}.",
  "q1":"En la pizarra: θ = {f}({x}). Halla θ en grados y en radianes, y comprueba la respuesta.",
  "s1a":"El valor principal está en {rg}.",
  "s1n":"No hay ángulo: la razón debe estar entre −1 y 1.",
  "q2":"Halla el valor principal de {e}.",
  "s2a":"Busca el ángulo en {rg} con esta razón.",
  "q3":"Una rampa de carga sube {h} m en un avance horizontal de {d} m. Halla su ángulo con el suelo.",
  "q4":"Sin calculadora, halla {e}.",
  "s4c":"Sea θ = cos⁻¹({a}/{h}): cateto contiguo {a}, hipotenusa {h}.",
  "s4s":"Sea θ = sin⁻¹({a}/{h}): cateto opuesto {a}, hipotenusa {h}.",
  "c.rise":"subida","c.run":"avance","c.foot":"pie a la pared","c.lad":"escalera","c.h":"altura","c.str":"hilo","c.dom":"dominio","c.rng":"rango","c.nodom":"sin ángulo: |x| > 1","c.pv":"valor principal"
 },
 hi:{
   "sw.nm.sin":"सामने की भुजा ÷ ढलान वाली भुजा (कर्ण)","sw.nm.cos":"ज़मीन के साथ की भुजा ÷ ढलान वाली भुजा (कर्ण)","sw.nm.tan":"ऊँचाई ÷ ज़मीन के साथ लंबाई","sw.ex.ramp":"एक लोडिंग रैंप ज़मीन के साथ हर 1 m पर {X} m ऊपर उठता है। यह कितना खड़ा है?","sw.ex.ladder":"एक सीढ़ी का पैर दीवार से उसकी लंबाई के {X} भाग जितना दूर है। यह ज़मीन से कितना कोण बनाती है?","sw.ex.kite":"पतंग की डोर: पतंग की ऊँचाई डोर की लंबाई का {X} भाग है। डोर कितना कोण बनाती है?","sw.ex.calc":"कैलकुलेटर से {f}({X}) पूछा जाता है।","sw.idea":"सामान्य त्रिकोणमिति एक कोण को अनुपात में बदलती है। <b>प्रतिलोम</b> ({f} लिखा जाता है) इसे <b>उलटा</b> चलाता है: अनुपात अंदर, कोण बाहर। यहाँ {r} का अर्थ है {nm}।","sw.none":"पर किसी कोण का {r} कभी 1 से बड़ा या −1 से छोटा नहीं होता, इसलिए {f}({X}) का <b>कोई उत्तर नहीं</b> है।","sw.tryNone":"करके देखो: x को −1 और 1 के बीच लाओ और देखो कोण दिखाई देता है।","sw.ans":"{f}({X}) = <b>{th}°</b>। जाँच: {r} {th}° = {X}।","sw.other":"दूसरे कोणों का भी वही {r} होता है (जैसे {oth}°), इसलिए कैलकुलेटर हमेशा एक तय उत्तर चुनता है, {lo} और {hi} के बीच।","sw.ladder":"सुरक्षा सुझाव: सीढ़ी ज़मीन से लगभग 75° पर सबसे सुरक्षित होती है।","sw.try":"करके देखो: sin⁻¹, cos⁻¹ और tan⁻¹ के बीच बदलो और देखो त्रिभुज में सुनहरा कोण बदलता है।",
  "v.id":"सर्वसमिका",
  "t5":"गुण: [−1, 1] के हर x के लिए sin⁻¹x + cos⁻¹x = 90° (π/2)। यहाँ sin⁻¹({x}) + cos⁻¹({x}) = {a}° + {b}° = 90°: एक ही समकोण त्रिभुज के दो न्यून कोण।",
  "t5t":"गुण: x > 0 पर tan⁻¹x + tan⁻¹(1/x) = 90° (और x < 0 पर −90°)। यहाँ tan⁻¹({x}) + tan⁻¹({ix}) = {a}° + {b}° = {s}°।",
  "t6":"ऋणात्मक निवेश: sin⁻¹(−x) = −sin⁻¹x और tan⁻¹(−x) = −tan⁻¹x, पर cos⁻¹(−x) = 180° − cos⁻¹x (इसका परिसर 0° से 180° है)। अतः {f}({nx}) = {nv}°।",
  "t7":"योग सूत्र: xy < 1 हो तो tan⁻¹x + tan⁻¹y = tan⁻¹((x + y) ÷ (1 − xy))। उदाहरण: tan⁻¹(1/2) + tan⁻¹(1/3) = tan⁻¹(1) = 45°। साथ ही −1 < x < 1 के लिए 2 tan⁻¹x = tan⁻¹(2x ÷ (1 − x²))।",
  "q5":"tan⁻¹({a}) + tan⁻¹({b}) ज्ञात कीजिए।",
  "q6":"यदि cos⁻¹({x}) = {a}° है, तो बिना कैलकुलेटर के cos⁻¹(−{x}) और sin⁻¹({x}) ज्ञात कीजिए।",
  "name":"प्रतिलोम त्रिकोणमितीय फलन",
  "fsub":"θ = sin⁻¹ x का अर्थ है sin θ = x, जहाँ −90° ≤ θ ≤ 90°; cos⁻¹ x: 0° ≤ θ ≤ 180°; tan⁻¹ x: −90° < θ < 90°",
  "idea":"प्रतिलोम त्रिकोणमितीय फलन अनुपात को उल्टा चलाता है: अनुपात दीजिए, वह कोण लौटाता है। हर अनुपात कई कोणों का होता है, इसलिए वह एक तय उत्तर देता है: मुख्य मान।",
  "p.fn":"फलन","p.x":"अनुपात x",
  "ex.ramp":"📦 लोडिंग रैंप का कोण","ex.ladder":"🪜 सीढ़ी का सुरक्षित कोण","ex.kite":"🪁 पतंग की डोर का कोण","ex.calc":"🧮 कैलकुलेटर का मुख्य मान",
  "v.th":"कोण θ","v.rad":"θ रेडियन में","v.rg":"मुख्य मान परिसर","v.chk":"जाँच","v.oth":"समान अनुपात वाला दूसरा कोण","v.dom":"प्रांत",
  "nodom":"कोई कोण नहीं: x, −1 ≤ x ≤ 1 के बाहर है",
  "t1":"{f}({x}) पूछता है: किस कोण का {r} θ = {x} है? बोर्ड का उत्तर θ = {th}°।",
  "t1n":"{f}({x}) का कोई उत्तर नहीं: {r} θ कभी 1 से अधिक या −1 से कम नहीं होता।",
  "t2":"कई कोणों का यही अनुपात है ({th}° और {oth}° दोनों से {x} मिलता है), इसलिए फलन एक तय मान, मुख्य मान, देता है जो {rg} में होता है।",
  "t2n":"{f} का प्रांत −1 ≤ x ≤ 1 है। केवल tan⁻¹ हर संख्या स्वीकार करता है, क्योंकि tan θ कितना भी बड़ा हो सकता है।",
  "t3.ramp":"पूछिए: रैंप के लिए tan⁻¹ क्यों? (हमें ऊँचाई और क्षैतिज दूरी, दो छोटी भुजाएँ, पता हैं: tan θ = ऊँचाई ÷ क्षैतिज दूरी।) 12 में 1 वाले व्हीलचेयर रैंप का θ = tan⁻¹(1/12) ≈ 4.8°।",
  "t3.ladder":"पूछिए: सीढ़ी के लिए cos⁻¹ क्यों? (हमें दीवार से पैर की दूरी और सीढ़ी की लंबाई पता है: cos θ = पैर की दूरी ÷ लंबाई।) सुरक्षा नियम, दूरी = लंबाई का ¼, से cos⁻¹ 0.25 ≈ 75.5°।",
  "t3.kite":"पूछिए: पतंग के लिए sin⁻¹ क्यों? (हमें ऊँचाई और डोर की लंबाई पता है: sin θ = ऊँचाई ÷ डोर।) 50 m डोर और 30 m ऊँची पतंग से sin⁻¹ 0.6 ≈ 36.9°।",
  "t3.calc":"पूछिए: sin 210° भी −0.5 है। फिर कैलकुलेटर sin⁻¹(−0.5) = −30° क्यों बताता है? (sin⁻¹ केवल −90° से 90° तक के कोण देता है।)",
  "t4":"y = {f}(x) का ग्राफ़ सीमित {r} ग्राफ़ का रेखा y = x में दर्पण प्रतिबिंब है: प्रांत {dom}, परिसर {rg}।",
  "q1":"बोर्ड पर: θ = {f}({x})। θ को अंशों और रेडियन में ज्ञात कीजिए, और उत्तर जाँचिए।",
  "s1a":"मुख्य मान {rg} में होता है।",
  "s1n":"कोई कोण नहीं है: अनुपात −1 और 1 के बीच होना चाहिए।",
  "q2":"{e} का मुख्य मान ज्ञात कीजिए।",
  "s2a":"{rg} में वह कोण खोजिए जिसका यह अनुपात है।",
  "q3":"एक लोडिंग रैंप {d} m क्षैतिज दूरी में {h} m ऊपर उठता है। ज़मीन से इसका कोण ज्ञात कीजिए।",
  "q4":"बिना कैलकुलेटर के {e} ज्ञात कीजिए।",
  "s4c":"मान लीजिए θ = cos⁻¹({a}/{h}): आसन्न भुजा {a}, कर्ण {h}।",
  "s4s":"मान लीजिए θ = sin⁻¹({a}/{h}): सम्मुख भुजा {a}, कर्ण {h}।",
  "c.rise":"ऊँचाई","c.run":"क्षैतिज दूरी","c.foot":"दीवार से दूरी","c.lad":"सीढ़ी","c.h":"ऊँचाई","c.str":"डोर","c.dom":"प्रांत","c.rng":"परिसर","c.nodom":"कोई कोण नहीं: |x| > 1","c.pv":"मुख्य मान"
 },
 te:{
   "sw.nm.sin":"ఎదుటి భుజం ÷ వాలు భుజం (కర్ణం)","sw.nm.cos":"నేల వెంట భుజం ÷ వాలు భుజం (కర్ణం)","sw.nm.tan":"ఎత్తు ÷ నేల వెంట పొడవు","sw.ex.ramp":"ఒక లోడింగ్ ర్యాంప్ నేల వెంట ప్రతి 1 m కి {X} m పైకి లేస్తుంది. అది ఎంత ఏటవాలుగా ఉంది?","sw.ex.ladder":"ఒక నిచ్చెన అడుగు గోడ నుంచి దాని పొడవులో {X} భాగం దూరంలో ఉంది. అది నేలతో ఏ కోణం చేస్తుంది?","sw.ex.kite":"గాలిపటం దారం: గాలిపటం ఎత్తు దారం పొడవులో {X} భాగం. దారం ఏ కోణం చేస్తుంది?","sw.ex.calc":"కాలిక్యులేటర్‌ను {f}({X}) అడుగుతారు.","sw.idea":"సాధారణ త్రికోణమితి ఒక కోణాన్ని నిష్పత్తిగా మారుస్తుంది. <b>విలోమం</b> ({f} అని రాస్తారు) దాన్ని <b>వెనక్కి</b> నడుపుతుంది: నిష్పత్తి లోపలికి, కోణం బయటికి. ఇక్కడ {r} అంటే {nm}.","sw.none":"కానీ ఏ కోణం {r} అయినా ఎప్పుడూ 1 కంటే ఎక్కువ లేదా −1 కంటే తక్కువ కాదు, కాబట్టి {f}({X}) కి <b>సమాధానం లేదు</b>.","sw.tryNone":"ప్రయత్నించు: x ని −1, 1 మధ్యకు తెచ్చి కోణం కనిపించడం చూడు.","sw.ans":"{f}({X}) = <b>{th}°</b>. సరిచూడు: {r} {th}° = {X}.","sw.other":"వేరే కోణాలకూ అదే {r} ఉంటుంది (ఉదా. {oth}°), కాబట్టి కాలిక్యులేటర్ ఎప్పుడూ ఒప్పుకున్న ఒక సమాధానాన్ని {lo}, {hi} మధ్య ఎంచుకుంటుంది.","sw.ladder":"భద్రతా సూచన: నిచ్చెన నేలతో సుమారు 75° వద్ద అత్యంత సురక్షితం.","sw.try":"ప్రయత్నించు: sin⁻¹, cos⁻¹, tan⁻¹ మధ్య మార్చి త్రిభుజంలో బంగారు కోణం మారడం చూడు.",
  "v.id":"సర్వసమీకరణం",
  "t5":"ధర్మం: [−1, 1] లోని ప్రతి x కి sin⁻¹x + cos⁻¹x = 90° (π/2). ఇక్కడ sin⁻¹({x}) + cos⁻¹({x}) = {a}° + {b}° = 90°: ఒకే లంబకోణ త్రిభుజంలోని రెండు అల్పకోణాలు.",
  "t5t":"ధర్మం: x > 0 అయితే tan⁻¹x + tan⁻¹(1/x) = 90° (x < 0 అయితే −90°). ఇక్కడ tan⁻¹({x}) + tan⁻¹({ix}) = {a}° + {b}° = {s}°.",
  "t6":"ఋణ విలువలు: sin⁻¹(−x) = −sin⁻¹x, tan⁻¹(−x) = −tan⁻¹x, కానీ cos⁻¹(−x) = 180° − cos⁻¹x (దాని వ్యాప్తి 0° నుండి 180°). కాబట్టి {f}({nx}) = {nv}°.",
  "t7":"మొత్త సూత్రం: xy < 1 అయితే tan⁻¹x + tan⁻¹y = tan⁻¹((x + y) ÷ (1 − xy)). ఉదాహరణ: tan⁻¹(1/2) + tan⁻¹(1/3) = tan⁻¹(1) = 45°. అలాగే −1 < x < 1 కి 2 tan⁻¹x = tan⁻¹(2x ÷ (1 − x²)).",
  "q5":"tan⁻¹({a}) + tan⁻¹({b}) కనుగొనండి.",
  "q6":"cos⁻¹({x}) = {a}° అయితే కాలిక్యులేటర్ లేకుండా cos⁻¹(−{x}), sin⁻¹({x}) కనుగొనండి.",
  "name":"విలోమ త్రికోణమితీయ ప్రమేయాలు",
  "fsub":"θ = sin⁻¹ x అంటే sin θ = x, −90° ≤ θ ≤ 90°; cos⁻¹ x: 0° ≤ θ ≤ 180°; tan⁻¹ x: −90° < θ < 90°",
  "idea":"విలోమ త్రికోణమితీయ ప్రమేయం నిష్పత్తిని వెనక్కి నడుపుతుంది: నిష్పత్తి ఇస్తే కోణం ఇస్తుంది. ప్రతి నిష్పత్తి ఎన్నో కోణాలకు ఉంటుంది, అందుకే అది ఒప్పుకున్న ఒకే జవాబు ఇస్తుంది: ప్రధాన విలువ.",
  "p.fn":"ప్రమేయం","p.x":"నిష్పత్తి x",
  "ex.ramp":"📦 లోడింగ్ ర్యాంప్ కోణం","ex.ladder":"🪜 నిచ్చెన సురక్షిత కోణం","ex.kite":"🪁 గాలిపటం దారం కోణం","ex.calc":"🧮 కాలిక్యులేటర్ ప్రధాన విలువ",
  "v.th":"కోణం θ","v.rad":"θ రేడియన్లలో","v.rg":"ప్రధాన విలువల వ్యాప్తి","v.chk":"సరిచూపు","v.oth":"అదే నిష్పత్తి గల మరో కోణం","v.dom":"ప్రదేశం",
  "nodom":"కోణం లేదు: x, −1 ≤ x ≤ 1 బయట ఉంది",
  "t1":"{f}({x}) అడుగుతుంది: ఏ కోణానికి {r} θ = {x}? బోర్డు జవాబు θ = {th}°.",
  "t1n":"{f}({x}) కి జవాబు లేదు: {r} θ ఎప్పుడూ 1 కంటే ఎక్కువ, −1 కంటే తక్కువ కాదు.",
  "t2":"ఎన్నో కోణాలకు ఇదే నిష్పత్తి ఉంటుంది ({th}°, {oth}° రెండూ {x} ఇస్తాయి), కాబట్టి ప్రమేయం ఒప్పుకున్న ఒకే విలువ, ప్రధాన విలువ, ఇస్తుంది; అది {rg} లో ఉంటుంది.",
  "t2n":"{f} ప్రదేశం −1 ≤ x ≤ 1. tan θ ఎంత పెద్దదైనా కావచ్చు కాబట్టి tan⁻¹ మాత్రమే ప్రతి సంఖ్యను స్వీకరిస్తుంది.",
  "t3.ramp":"అడగండి: ర్యాంప్‌కు tan⁻¹ ఎందుకు? (ఎత్తు, అడ్డదూరం అనే రెండు చిన్న భుజాలు తెలుసు: tan θ = ఎత్తు ÷ అడ్డదూరం.) 12 కి 1 వాలు ఉన్న వీల్‌చైర్ ర్యాంప్ θ = tan⁻¹(1/12) ≈ 4.8°.",
  "t3.ladder":"అడగండి: నిచ్చెనకు cos⁻¹ ఎందుకు? (గోడ నుండి అడుగు దూరం, నిచ్చెన పొడవు తెలుసు: cos θ = అడుగు దూరం ÷ పొడవు.) భద్రతా నియమం, దూరం = పొడవులో ¼, అంటే cos⁻¹ 0.25 ≈ 75.5°.",
  "t3.kite":"అడగండి: గాలిపటానికి sin⁻¹ ఎందుకు? (ఎత్తు, దారం పొడవు తెలుసు: sin θ = ఎత్తు ÷ దారం.) 50 m దారం, 30 m ఎత్తులో గాలిపటం అయితే sin⁻¹ 0.6 ≈ 36.9°.",
  "t3.calc":"అడగండి: sin 210° కూడా −0.5. మరి కాలిక్యులేటర్ sin⁻¹(−0.5) = −30° అని ఎందుకు చెబుతుంది? (sin⁻¹ −90° నుండి 90° వరకు కోణాలనే ఇస్తుంది.)",
  "t4":"y = {f}(x) గ్రాఫ్, పరిమితం చేసిన {r} గ్రాఫ్‌కు y = x రేఖలో దర్పణ ప్రతిబింబం: ప్రదేశం {dom}, వ్యాప్తి {rg}.",
  "q1":"బోర్డుపై: θ = {f}({x}). θ ను డిగ్రీలలో, రేడియన్లలో కనుగొని, జవాబును సరిచూడండి.",
  "s1a":"ప్రధాన విలువ {rg} లో ఉంటుంది.",
  "s1n":"కోణం లేదు: నిష్పత్తి −1, 1 మధ్య ఉండాలి.",
  "q2":"{e} ప్రధాన విలువ కనుగొనండి.",
  "s2a":"{rg} లో ఈ నిష్పత్తి గల కోణాన్ని వెతకండి.",
  "q3":"ఒక లోడింగ్ ర్యాంప్ {d} m అడ్డదూరంలో {h} m పైకి లేస్తుంది. నేలతో దాని కోణం కనుగొనండి.",
  "q4":"కాలిక్యులేటర్ లేకుండా {e} కనుగొనండి.",
  "s4c":"θ = cos⁻¹({a}/{h}) అనుకోండి: ఆసన్న భుజం {a}, కర్ణం {h}.",
  "s4s":"θ = sin⁻¹({a}/{h}) అనుకోండి: ఎదుటి భుజం {a}, కర్ణం {h}.",
  "c.rise":"ఎత్తు","c.run":"అడ్డదూరం","c.foot":"గోడ నుండి దూరం","c.lad":"నిచ్చెన","c.h":"ఎత్తు","c.str":"దారం","c.dom":"ప్రదేశం","c.rng":"వ్యాప్తి","c.nodom":"కోణం లేదు: |x| > 1","c.pv":"ప్రధాన విలువ"
 },
 ta:{
   "sw.nm.sin":"எதிர்ப் பக்கம் ÷ சாய்வுப் பக்கம் (கர்ணம்)","sw.nm.cos":"தரை வழிப் பக்கம் ÷ சாய்வுப் பக்கம் (கர்ணம்)","sw.nm.tan":"உயரம் ÷ தரை வழி நீளம்","sw.ex.ramp":"ஒரு ஏற்றுச் சரிவு தரை வழியே ஒவ்வொரு 1 m க்கும் {X} m உயர்கிறது. அது எவ்வளவு செங்குத்தானது?","sw.ex.ladder":"ஒரு ஏணியின் அடி சுவரிலிருந்து அதன் நீளத்தில் {X} பங்கு தொலைவில் உள்ளது. அது தரையுடன் என்ன கோணம் அமைக்கிறது?","sw.ex.kite":"பட்டத்தின் நூல்: பட்டத்தின் உயரம் நூலின் நீளத்தில் {X} பங்கு. நூல் என்ன கோணம் அமைக்கிறது?","sw.ex.calc":"கணிப்பானிடம் {f}({X}) கேட்கப்படுகிறது.","sw.idea":"சாதாரண முக்கோணவியல் ஒரு கோணத்தை விகிதமாக மாற்றுகிறது. <b>நேர்மாறு</b> ({f} என எழுதப்படும்) அதை <b>பின்னோக்கி</b> இயக்குகிறது: விகிதம் உள்ளே, கோணம் வெளியே. இங்கு {r} என்றால் {nm}.","sw.none":"ஆனால் ஒரு கோணத்தின் {r} ஒருபோதும் 1 ஐ விடப் பெரியதோ −1 ஐ விடச் சிறியதோ அல்ல, எனவே {f}({X}) க்கு <b>விடை இல்லை</b>.","sw.tryNone":"முயன்று பார்: x ஐ −1 க்கும் 1 க்கும் இடையே கொண்டுவந்து கோணம் தோன்றுவதைப் பார்.","sw.ans":"{f}({X}) = <b>{th}°</b>. சரிபார்ப்பு: {r} {th}° = {X}.","sw.other":"மற்ற கோணங்களுக்கும் அதே {r} உண்டு (எ.கா. {oth}°), எனவே கணிப்பான் எப்போதும் ஒப்புக்கொண்ட ஒரு விடையை {lo} க்கும் {hi} க்கும் இடையே தேர்ந்தெடுக்கிறது.","sw.ladder":"பாதுகாப்புக் குறிப்பு: ஏணி தரையுடன் சுமார் 75° இல் மிகப் பாதுகாப்பானது.","sw.try":"முயன்று பார்: sin⁻¹, cos⁻¹, tan⁻¹ இடையே மாற்றி, முக்கோணத்தில் தங்கக் கோணம் மாறுவதைப் பார்.",
  "v.id":"முற்றொருமை",
  "t5":"பண்பு: [−1, 1] இல் உள்ள ஒவ்வொரு x க்கும் sin⁻¹x + cos⁻¹x = 90° (π/2). இங்கு sin⁻¹({x}) + cos⁻¹({x}) = {a}° + {b}° = 90°: ஒரே செங்கோண முக்கோணத்தின் இரு குறுங்கோணங்கள்.",
  "t5t":"பண்பு: x > 0 எனில் tan⁻¹x + tan⁻¹(1/x) = 90° (x < 0 எனில் −90°). இங்கு tan⁻¹({x}) + tan⁻¹({ix}) = {a}° + {b}° = {s}°.",
  "t6":"குறை உள்ளீடுகள்: sin⁻¹(−x) = −sin⁻¹x, tan⁻¹(−x) = −tan⁻¹x, ஆனால் cos⁻¹(−x) = 180° − cos⁻¹x (அதன் வீச்சு 0° முதல் 180°). எனவே {f}({nx}) = {nv}°.",
  "t7":"கூட்டல் சூத்திரம்: xy < 1 எனில் tan⁻¹x + tan⁻¹y = tan⁻¹((x + y) ÷ (1 − xy)). எடுத்துக்காட்டு: tan⁻¹(1/2) + tan⁻¹(1/3) = tan⁻¹(1) = 45°. மேலும் −1 < x < 1 க்கு 2 tan⁻¹x = tan⁻¹(2x ÷ (1 − x²)).",
  "q5":"tan⁻¹({a}) + tan⁻¹({b}) காண்க.",
  "q6":"cos⁻¹({x}) = {a}° எனில் கணிப்பான் இன்றி cos⁻¹(−{x}), sin⁻¹({x}) காண்க.",
  "name":"நேர்மாறு முக்கோணவியல் சார்புகள்",
  "fsub":"θ = sin⁻¹ x என்றால் sin θ = x, −90° ≤ θ ≤ 90°; cos⁻¹ x: 0° ≤ θ ≤ 180°; tan⁻¹ x: −90° < θ < 90°",
  "idea":"நேர்மாறு முக்கோணவியல் சார்பு விகிதத்தைப் பின்னோக்கி இயக்குகிறது: விகிதம் கொடுத்தால் கோணம் தரும். ஒவ்வொரு விகிதமும் பல கோணங்களுக்கு உரியது; எனவே அது ஒப்புக்கொண்ட ஒரே விடையைத் தரும்: முதன்மை மதிப்பு.",
  "p.fn":"சார்பு","p.x":"விகிதம் x",
  "ex.ramp":"📦 ஏற்றுச் சாய்தளத்தின் கோணம்","ex.ladder":"🪜 ஏணியின் பாதுகாப்பான கோணம்","ex.kite":"🪁 பட்ட நூலின் கோணம்","ex.calc":"🧮 கணிப்பானின் முதன்மை மதிப்பு",
  "v.th":"கோணம் θ","v.rad":"θ ரேடியனில்","v.rg":"முதன்மை மதிப்பு வீச்சு","v.chk":"சரிபார்ப்பு","v.oth":"அதே விகிதமுள்ள மற்றொரு கோணம்","v.dom":"சார்பகம்",
  "nodom":"கோணம் இல்லை: x, −1 ≤ x ≤ 1-க்கு வெளியே உள்ளது",
  "t1":"{f}({x}) கேட்பது: எந்தக் கோணத்துக்கு {r} θ = {x}? பலகையின் விடை θ = {th}°.",
  "t1n":"{f}({x})-க்கு விடை இல்லை: {r} θ ஒருபோதும் 1-ஐ விட அதிகமோ −1-ஐ விடக் குறைவோ ஆகாது.",
  "t2":"பல கோணங்களுக்கு இதே விகிதம் உண்டு ({th}°, {oth}° இரண்டும் {x} தரும்); எனவே சார்பு ஒப்புக்கொண்ட ஒரே மதிப்பான முதன்மை மதிப்பைத் தருகிறது, அது {rg}-இல் இருக்கும்.",
  "t2n":"{f}-இன் சார்பகம் −1 ≤ x ≤ 1. tan θ எவ்வளவு பெரிதாகவும் இருக்கலாம் என்பதால் tan⁻¹ மட்டுமே எல்லா எண்களையும் ஏற்கும்.",
  "t3.ramp":"கேளுங்கள்: சாய்தளத்துக்கு ஏன் tan⁻¹? (உயரமும் கிடைமட்டத் தூரமும், இரண்டு சிறிய பக்கங்கள், தெரியும்: tan θ = உயரம் ÷ கிடைமட்டத் தூரம்.) 12-க்கு 1 சாய்வுள்ள சக்கர நாற்காலிச் சாய்தளத்தின் θ = tan⁻¹(1/12) ≈ 4.8°.",
  "t3.ladder":"கேளுங்கள்: ஏணிக்கு ஏன் cos⁻¹? (சுவரிலிருந்து அடியின் தூரமும் ஏணியின் நீளமும் தெரியும்: cos θ = அடித் தூரம் ÷ நீளம்.) பாதுகாப்பு விதி, தூரம் = நீளத்தின் ¼, எனில் cos⁻¹ 0.25 ≈ 75.5°.",
  "t3.kite":"கேளுங்கள்: பட்டத்துக்கு ஏன் sin⁻¹? (உயரமும் நூலின் நீளமும் தெரியும்: sin θ = உயரம் ÷ நூல்.) 50 m நூலில் 30 m உயரத்தில் பட்டம் எனில் sin⁻¹ 0.6 ≈ 36.9°.",
  "t3.calc":"கேளுங்கள்: sin 210°-உம் −0.5 தான். பின் கணிப்பான் ஏன் sin⁻¹(−0.5) = −30° என்கிறது? (sin⁻¹ −90° முதல் 90° வரையிலான கோணங்களை மட்டுமே தரும்.)",
  "t4":"y = {f}(x)-இன் வரைபடம், கட்டுப்படுத்திய {r} வரைபடத்தின் y = x கோட்டில் ஆடி பிம்பம்: சார்பகம் {dom}, வீச்சு {rg}.",
  "q1":"பலகையில்: θ = {f}({x}). θ-ஐப் பாகையிலும் ரேடியனிலும் கண்டு, விடையைச் சரிபார்க்க.",
  "s1a":"முதன்மை மதிப்பு {rg}-இல் இருக்கும்.",
  "s1n":"கோணம் இல்லை: விகிதம் −1-க்கும் 1-க்கும் இடையில் இருக்க வேண்டும்.",
  "q2":"{e}-இன் முதன்மை மதிப்பைக் காண்க.",
  "s2a":"{rg}-இல் இந்த விகிதம் உள்ள கோணத்தைத் தேடுக.",
  "q3":"ஓர் ஏற்றுச் சாய்தளம் {d} m கிடைமட்டத் தூரத்தில் {h} m உயர்கிறது. தரையுடன் அதன் கோணம் காண்க.",
  "q4":"கணிப்பான் இல்லாமல் {e} காண்க.",
  "s4c":"θ = cos⁻¹({a}/{h}) என்க: அடுத்துள்ள பக்கம் {a}, கர்ணம் {h}.",
  "s4s":"θ = sin⁻¹({a}/{h}) என்க: எதிர்ப் பக்கம் {a}, கர்ணம் {h}.",
  "c.rise":"உயரம்","c.run":"கிடைமட்டத் தூரம்","c.foot":"சுவரிலிருந்து தூரம்","c.lad":"ஏணி","c.h":"உயரம்","c.str":"நூல்","c.dom":"சார்பகம்","c.rng":"வீச்சு","c.nodom":"கோணம் இல்லை: |x| > 1","c.pv":"முதன்மை மதிப்பு"
 },
 kn:{
   "sw.nm.sin":"ಎದುರು ಬಾಹು ÷ ಇಳಿಜಾರು ಬಾಹು (ವಿಕರ್ಣ)","sw.nm.cos":"ನೆಲದ ಉದ್ದಕ್ಕಿನ ಬಾಹು ÷ ಇಳಿಜಾರು ಬಾಹು (ವಿಕರ್ಣ)","sw.nm.tan":"ಎತ್ತರ ÷ ನೆಲದ ಉದ್ದಕ್ಕಿನ ಉದ್ದ","sw.ex.ramp":"ಒಂದು ಲೋಡಿಂಗ್ ರ‍್ಯಾಂಪ್ ನೆಲದ ಉದ್ದಕ್ಕೂ ಪ್ರತಿ 1 m ಗೆ {X} m ಏರುತ್ತದೆ. ಅದು ಎಷ್ಟು ಕಡಿದಾಗಿದೆ?","sw.ex.ladder":"ಏಣಿಯ ಪಾದ ಗೋಡೆಯಿಂದ ಅದರ ಉದ್ದದ {X} ಭಾಗದಷ್ಟು ದೂರದಲ್ಲಿದೆ. ಅದು ನೆಲದೊಂದಿಗೆ ಯಾವ ಕೋನ ಮಾಡುತ್ತದೆ?","sw.ex.kite":"ಗಾಳಿಪಟದ ದಾರ: ಗಾಳಿಪಟದ ಎತ್ತರ ದಾರದ ಉದ್ದದ {X} ಭಾಗ. ದಾರ ಯಾವ ಕೋನ ಮಾಡುತ್ತದೆ?","sw.ex.calc":"ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗೆ {f}({X}) ಕೇಳಲಾಗುತ್ತದೆ.","sw.idea":"ಸಾಮಾನ್ಯ ತ್ರಿಕೋನಮಿತಿ ಒಂದು ಕೋನವನ್ನು ಅನುಪಾತವಾಗಿ ಬದಲಿಸುತ್ತದೆ. <b>ವಿಲೋಮ</b> ({f} ಎಂದು ಬರೆಯುತ್ತಾರೆ) ಅದನ್ನು <b>ಹಿಮ್ಮುಖವಾಗಿ</b> ನಡೆಸುತ್ತದೆ: ಅನುಪಾತ ಒಳಗೆ, ಕೋನ ಹೊರಗೆ. ಇಲ್ಲಿ {r} ಎಂದರೆ {nm}.","sw.none":"ಆದರೆ ಯಾವುದೇ ಕೋನದ {r} ಎಂದಿಗೂ 1 ಕ್ಕಿಂತ ದೊಡ್ಡದು ಅಥವಾ −1 ಕ್ಕಿಂತ ಚಿಕ್ಕದು ಆಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ {f}({X}) ಗೆ <b>ಉತ್ತರವಿಲ್ಲ</b>.","sw.tryNone":"ಪ್ರಯತ್ನಿಸಿ: x ಅನ್ನು −1 ಮತ್ತು 1 ರ ನಡುವೆ ತಂದು ಕೋನ ಕಾಣಿಸುವುದನ್ನು ನೋಡಿ.","sw.ans":"{f}({X}) = <b>{th}°</b>. ಪರಿಶೀಲನೆ: {r} {th}° = {X}.","sw.other":"ಬೇರೆ ಕೋನಗಳಿಗೂ ಅದೇ {r} ಇರುತ್ತದೆ (ಉದಾ. {oth}°), ಆದ್ದರಿಂದ ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಯಾವಾಗಲೂ ಒಪ್ಪಿದ ಒಂದು ಉತ್ತರವನ್ನು {lo} ಮತ್ತು {hi} ನಡುವೆ ಆರಿಸುತ್ತದೆ.","sw.ladder":"ಸುರಕ್ಷತಾ ಸಲಹೆ: ಏಣಿ ನೆಲದೊಂದಿಗೆ ಸುಮಾರು 75° ನಲ್ಲಿ ಅತ್ಯಂತ ಸುರಕ್ಷಿತ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: sin⁻¹, cos⁻¹ ಮತ್ತು tan⁻¹ ನಡುವೆ ಬದಲಿಸಿ, ತ್ರಿಭುಜದ ಚಿನ್ನದ ಕೋನ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "v.id":"ಸರ್ವಸಮತೆ",
  "t5":"ಗುಣ: [−1, 1] ರ ಪ್ರತಿ x ಗೆ sin⁻¹x + cos⁻¹x = 90° (π/2). ಇಲ್ಲಿ sin⁻¹({x}) + cos⁻¹({x}) = {a}° + {b}° = 90°: ಒಂದೇ ಲಂಬಕೋನ ತ್ರಿಭುಜದ ಎರಡು ಲಘುಕೋನಗಳು.",
  "t5t":"ಗುಣ: x > 0 ಆದರೆ tan⁻¹x + tan⁻¹(1/x) = 90° (x < 0 ಆದರೆ −90°). ಇಲ್ಲಿ tan⁻¹({x}) + tan⁻¹({ix}) = {a}° + {b}° = {s}°.",
  "t6":"ಋಣ ಮೌಲ್ಯಗಳು: sin⁻¹(−x) = −sin⁻¹x ಮತ್ತು tan⁻¹(−x) = −tan⁻¹x, ಆದರೆ cos⁻¹(−x) = 180° − cos⁻¹x (ಅದರ ವ್ಯಾಪ್ತಿ 0° ಇಂದ 180°). ಆದ್ದರಿಂದ {f}({nx}) = {nv}°.",
  "t7":"ಮೊತ್ತದ ಸೂತ್ರ: xy < 1 ಆದರೆ tan⁻¹x + tan⁻¹y = tan⁻¹((x + y) ÷ (1 − xy)). ಉದಾಹರಣೆ: tan⁻¹(1/2) + tan⁻¹(1/3) = tan⁻¹(1) = 45°. ಹಾಗೆಯೇ −1 < x < 1 ಗೆ 2 tan⁻¹x = tan⁻¹(2x ÷ (1 − x²)).",
  "q5":"tan⁻¹({a}) + tan⁻¹({b}) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6":"cos⁻¹({x}) = {a}° ಆದರೆ ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಇಲ್ಲದೆ cos⁻¹(−{x}) ಮತ್ತು sin⁻¹({x}) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "name":"ವಿಲೋಮ ತ್ರಿಕೋನಮಿತೀಯ ಫಲನಗಳು",
  "fsub":"θ = sin⁻¹ x ಎಂದರೆ sin θ = x, −90° ≤ θ ≤ 90°; cos⁻¹ x: 0° ≤ θ ≤ 180°; tan⁻¹ x: −90° < θ < 90°",
  "idea":"ವಿಲೋಮ ತ್ರಿಕೋನಮಿತೀಯ ಫಲನ ಅನುಪಾತವನ್ನು ಹಿಮ್ಮುಖವಾಗಿ ನಡೆಸುತ್ತದೆ: ಅನುಪಾತ ಕೊಟ್ಟರೆ ಕೋನ ಕೊಡುತ್ತದೆ. ಪ್ರತಿ ಅನುಪಾತ ಹಲವು ಕೋನಗಳಿಗೆ ಸೇರಿದೆ; ಆದ್ದರಿಂದ ಅದು ಒಪ್ಪಿದ ಒಂದೇ ಉತ್ತರ ಕೊಡುತ್ತದೆ: ಪ್ರಧಾನ ಮೌಲ್ಯ.",
  "p.fn":"ಫಲನ","p.x":"ಅನುಪಾತ x",
  "ex.ramp":"📦 ಲೋಡಿಂಗ್ ಇಳಿಜಾರಿನ ಕೋನ","ex.ladder":"🪜 ಏಣಿಯ ಸುರಕ್ಷಿತ ಕೋನ","ex.kite":"🪁 ಗಾಳಿಪಟದ ದಾರದ ಕೋನ","ex.calc":"🧮 ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ನ ಪ್ರಧಾನ ಮೌಲ್ಯ",
  "v.th":"ಕೋನ θ","v.rad":"θ ರೇಡಿಯನ್‌ಗಳಲ್ಲಿ","v.rg":"ಪ್ರಧಾನ ಮೌಲ್ಯದ ವ್ಯಾಪ್ತಿ","v.chk":"ಪರಿಶೀಲನೆ","v.oth":"ಅದೇ ಅನುಪಾತದ ಇನ್ನೊಂದು ಕೋನ","v.dom":"ಪ್ರಾಂತ",
  "nodom":"ಕೋನವಿಲ್ಲ: x, −1 ≤ x ≤ 1 ರ ಹೊರಗಿದೆ",
  "t1":"{f}({x}) ಕೇಳುತ್ತದೆ: ಯಾವ ಕೋನಕ್ಕೆ {r} θ = {x}? ಫಲಕದ ಉತ್ತರ θ = {th}°.",
  "t1n":"{f}({x}) ಗೆ ಉತ್ತರವಿಲ್ಲ: {r} θ ಎಂದಿಗೂ 1 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಅಥವಾ −1 ಕ್ಕಿಂತ ಕಡಿಮೆ ಆಗುವುದಿಲ್ಲ.",
  "t2":"ಹಲವು ಕೋನಗಳಿಗೆ ಇದೇ ಅನುಪಾತ ಇದೆ ({th}° ಮತ್ತು {oth}° ಎರಡೂ {x} ಕೊಡುತ್ತವೆ); ಆದ್ದರಿಂದ ಫಲನ ಒಪ್ಪಿದ ಒಂದೇ ಮೌಲ್ಯ, ಪ್ರಧಾನ ಮೌಲ್ಯ, ಕೊಡುತ್ತದೆ; ಅದು {rg} ನಲ್ಲಿರುತ್ತದೆ.",
  "t2n":"{f} ನ ಪ್ರಾಂತ −1 ≤ x ≤ 1. tan θ ಎಷ್ಟು ದೊಡ್ಡದಾದರೂ ಆಗಬಹುದು, ಆದ್ದರಿಂದ tan⁻¹ ಮಾತ್ರ ಎಲ್ಲ ಸಂಖ್ಯೆಗಳನ್ನು ಸ್ವೀಕರಿಸುತ್ತದೆ.",
  "t3.ramp":"ಕೇಳಿ: ಇಳಿಜಾರಿಗೆ tan⁻¹ ಏಕೆ? (ಎತ್ತರ ಮತ್ತು ಅಡ್ಡ ದೂರ, ಎರಡು ಚಿಕ್ಕ ಬಾಹುಗಳು, ತಿಳಿದಿವೆ: tan θ = ಎತ್ತರ ÷ ಅಡ್ಡ ದೂರ.) 12 ಕ್ಕೆ 1 ಇಳಿಜಾರಿನ ಗಾಲಿಕುರ್ಚಿ ದಾರಿಗೆ θ = tan⁻¹(1/12) ≈ 4.8°.",
  "t3.ladder":"ಕೇಳಿ: ಏಣಿಗೆ cos⁻¹ ಏಕೆ? (ಗೋಡೆಯಿಂದ ಕಾಲಿನ ದೂರ ಮತ್ತು ಏಣಿಯ ಉದ್ದ ತಿಳಿದಿವೆ: cos θ = ಕಾಲಿನ ದೂರ ÷ ಉದ್ದ.) ಸುರಕ್ಷತಾ ನಿಯಮ, ದೂರ = ಉದ್ದದ ¼, ಆದರೆ cos⁻¹ 0.25 ≈ 75.5°.",
  "t3.kite":"ಕೇಳಿ: ಗಾಳಿಪಟಕ್ಕೆ sin⁻¹ ಏಕೆ? (ಎತ್ತರ ಮತ್ತು ದಾರದ ಉದ್ದ ತಿಳಿದಿವೆ: sin θ = ಎತ್ತರ ÷ ದಾರ.) 50 m ದಾರ, 30 m ಎತ್ತರದ ಗಾಳಿಪಟ ಆದರೆ sin⁻¹ 0.6 ≈ 36.9°.",
  "t3.calc":"ಕೇಳಿ: sin 210° ಕೂಡ −0.5. ಹಾಗಾದರೆ ಕ್ಯಾಲ್ಕುಲೇಟರ್ sin⁻¹(−0.5) = −30° ಎಂದು ಏಕೆ ಹೇಳುತ್ತದೆ? (sin⁻¹ −90° ಯಿಂದ 90° ವರೆಗಿನ ಕೋನಗಳನ್ನು ಮಾತ್ರ ಕೊಡುತ್ತದೆ.)",
  "t4":"y = {f}(x) ನ ನಕ್ಷೆ, ನಿರ್ಬಂಧಿತ {r} ನಕ್ಷೆಯ y = x ರೇಖೆಯಲ್ಲಿನ ಕನ್ನಡಿ ಬಿಂಬ: ಪ್ರಾಂತ {dom}, ವ್ಯಾಪ್ತಿ {rg}.",
  "q1":"ಫಲಕದಲ್ಲಿ: θ = {f}({x}). θ ಅನ್ನು ಡಿಗ್ರಿ ಮತ್ತು ರೇಡಿಯನ್‌ಗಳಲ್ಲಿ ಕಂಡುಹಿಡಿದು, ಉತ್ತರ ಪರಿಶೀಲಿಸಿ.",
  "s1a":"ಪ್ರಧಾನ ಮೌಲ್ಯ {rg} ನಲ್ಲಿರುತ್ತದೆ.",
  "s1n":"ಕೋನವಿಲ್ಲ: ಅನುಪಾತ −1 ಮತ್ತು 1 ರ ನಡುವೆ ಇರಬೇಕು.",
  "q2":"{e} ನ ಪ್ರಧಾನ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s2a":"{rg} ನಲ್ಲಿ ಈ ಅನುಪಾತದ ಕೋನವನ್ನು ಹುಡುಕಿ.",
  "q3":"ಒಂದು ಲೋಡಿಂಗ್ ಇಳಿಜಾರು {d} m ಅಡ್ಡ ದೂರದಲ್ಲಿ {h} m ಏರುತ್ತದೆ. ನೆಲದೊಂದಿಗೆ ಅದರ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಇಲ್ಲದೆ {e} ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4c":"θ = cos⁻¹({a}/{h}) ಎನ್ನಿ: ಪಕ್ಕದ ಬಾಹು {a}, ವಿಕರ್ಣ {h}.",
  "s4s":"θ = sin⁻¹({a}/{h}) ಎನ್ನಿ: ಎದುರು ಬಾಹು {a}, ವಿಕರ್ಣ {h}.",
  "c.rise":"ಎತ್ತರ","c.run":"ಅಡ್ಡ ದೂರ","c.foot":"ಗೋಡೆಯಿಂದ ದೂರ","c.lad":"ಏಣಿ","c.h":"ಎತ್ತರ","c.str":"ದಾರ","c.dom":"ಪ್ರಾಂತ","c.rng":"ವ್ಯಾಪ್ತಿ","c.nodom":"ಕೋನವಿಲ್ಲ: |x| > 1","c.pv":"ಪ್ರಧಾನ ಮೌಲ್ಯ"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words,
// itb = route-boost words, fsin / fcos / ftan = the inverse function named in words (a number may follow)
kw:{
  en:{law:["properties of inverse trig","sin⁻¹x + cos⁻¹x","inverse trig","inverse trigonometric","sin inverse","cos inverse","tan inverse","arcsin","arccos","arctan","sin⁻¹","cos⁻¹","tan⁻¹","sin^-1","cos^-1","tan^-1","principal value"],
    ex:{ramp:["loading ramp","ramp angle","angle of a ramp","angle of the ramp","gradient of a ramp"],ladder:["ladder"],kite:["kite"],calc:["calculator","principal branch"]},
    param:{x:["ratio"]},
    itb:["inverse trig","principal value","principal branch","sin⁻¹","cos⁻¹","tan⁻¹","arcsine","arccosine","arctangent"],
    fsin:["arcsine","inverse sine"],fcos:["arccosine","inverse cosine"],ftan:["arctangent","inverse tangent"]},
  es:{law:["propiedades de las funciones trigonométricas inversas","trigonométricas inversas","trigonométrica inversa","arcoseno","arcocoseno","arcotangente","seno inverso","coseno inverso","tangente inversa","valor principal"],
    ex:{ramp:["rampa de carga","ángulo de la rampa","ángulo de una rampa"],ladder:["escalera"],kite:["cometa","papalote"],calc:["calculadora"]},
    param:{x:["razón"]},
    itb:["trigonométricas inversas","trigonométrica inversa","arcoseno","arcocoseno","arcotangente","seno inverso","coseno inverso","tangente inversa","valor principal"],
    fsin:["arcoseno","seno inverso"],fcos:["arcocoseno","coseno inverso"],ftan:["arcotangente","tangente inversa"]},
  hi:{law:["प्रतिलोम त्रिकोणमितीय फलनों के गुण","प्रतिलोम त्रिकोणमितीय","प्रतिलोम फलन","मुख्य मान"],
    ex:{ramp:["लोडिंग रैंप","रैंप का कोण"],ladder:["सीढ़ी"],kite:["पतंग"],calc:["कैलकुलेटर"]},
    param:{x:["अनुपात"]},
    itb:["प्रतिलोम त्रिकोणमितीय","प्रतिलोम फलन","मुख्य मान"]},
  te:{law:["విలోమ త్రికోణమితీయ ప్రమేయాల ధర్మాలు","విలోమ త్రికోణమితీయ","విలోమ ప్రమేయ","ప్రధాన విలువ"],
    ex:{ramp:["లోడింగ్ ర్యాంప్","ర్యాంప్ కోణ"],ladder:["నిచ్చెన"],kite:["గాలిపటం","గాలిపట"],calc:["కాలిక్యులేటర్"]},
    param:{x:["నిష్పత్తి"]},
    itb:["విలోమ త్రికోణమితీయ","విలోమ ప్రమేయ","ప్రధాన విలువ"]},
  ta:{law:["நேர்மாறு முக்கோணவியல் சார்புகளின் பண்புகள்","நேர்மாறு முக்கோணவியல்","நேர்மாறு சார்பு","முதன்மை மதிப்பு"],
    ex:{ramp:["ஏற்றுச் சாய்தள","சாய்தளத்தின் கோண"],ladder:["ஏணி"],kite:["பட்ட நூல்","பட்டத்தின்"],calc:["கணிப்பான்"]},
    param:{x:["விகிதம்"]},
    itb:["நேர்மாறு முக்கோணவியல்","நேர்மாறு சார்பு","முதன்மை மதிப்பு"]},
  kn:{law:["ವಿಲೋಮ ತ್ರಿಕೋನಮಿತೀಯ ಫಲನಗಳ ಗುಣಗಳು","ವಿಲೋಮ ತ್ರಿಕೋನಮಿತೀಯ","ವಿಲೋಮ ಫಲನ","ಪ್ರಧಾನ ಮೌಲ್ಯ"],
    ex:{ramp:["ಲೋಡಿಂಗ್ ಇಳಿಜಾರು","ಇಳಿಜಾರಿನ ಕೋನ"],ladder:["ಏಣಿ"],kite:["ಗಾಳಿಪಟ"],calc:["ಕ್ಯಾಲ್ಕುಲೇಟರ್"]},
    param:{x:["ಅನುಪಾತ"]},
    itb:["ವಿಲೋಮ ತ್ರಿಕೋನಮಿತೀಯ","ವಿಲೋಮ ಫಲನ","ಪ್ರಧಾನ ಮೌಲ್ಯ"]}
}
});
})(window.TB);
