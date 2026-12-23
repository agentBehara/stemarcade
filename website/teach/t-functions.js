// Functions, Domain & Range — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='functions', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const GAT=function(p,r,ex){ return [tx('g1')]; }, GAP=function(p,r,ex){ const S=pick([[[1,3,7,13],'up'],[[10,14,16,16],'down'],[[0,1,8,27],'up'],[[20,19,16,11],'down'],[[2,5,8,11],'lin']]), y=S[0], d=[y[1]-y[0],y[2]-y[1],y[3]-y[2]];
  return [{q:tx('qc',{y:y.join(', ')}),steps:[tx('sc1',{d:d.join(', ')}),tx('sc.'+S[1])],ans:tx('ac.'+S[1])}]; };
const RULES=['ax + b','ax² + b','a√x + b','⌊x ÷ a⌋ + b','a|x| + b','a·𝗌𝗀𝗇(x) + b','a ÷ x + b','b'];
const kindOf=f=>Math.max(0,RULES.indexOf(f));   // any unknown value → the straight-line rule
const OPS=['f','f + g','f − g','f × g','f ÷ g'], opOf=p=>Math.max(0,OPS.indexOf(p.op));   // algebra of functions with g(x) = x; unknown → f alone
const sgn=x=>x>0?1:x<0?-1:0;
const SH=['f','⌁','Δ','⇆','📖'], shi=v=>Math.max(0,SH.indexOf(v));   // plain, key features, average rate of change, transformations, story graph
const ev0=(k,a,b,x)=>k===0?a*x+b:k===1?a*x*x+b:k===2?(x>=0?a*Math.sqrt(x)+b:NaN):k===3?(x>=0?Math.floor(x/a+1e-9)+b:NaN):k===4?a*Math.abs(x)+b:k===5?a*sgn(x)+b:k===6?(x===0?NaN:a/x+b):b;
const ev=(k,a,b,x,o)=>{ const f=ev0(k,a,b,x); return !o?f:o===1?f+x:o===2?f-x:o===3?f*x:(x===0?NaN:f/x); };
const ruleStr=(k,a,b)=>{ const A=a===1?'':fmt(a), B=b===0?'':b>0?' + '+fmt(b):' − '+fmt(-b);
  return k===0?A+'x'+B:k===1?A+'x²'+B:k===2?A+'√x'+B:k===3?'⌊x ÷ '+fmt(a)+'⌋'+B:k===4?A+'|x|'+B:k===5?(a===1?'':fmt(a)+'·')+'𝗌𝗀𝗇(x)'+B:k===6?fmt(a)+' ÷ x'+B:fmt(b); };
const OPN=['f','f + g','f − g','f × g','f ÷ g'].map(s=>'('+s+')'), OPS2=['',' + ',' − ',' × ',' ÷ '];
const xs=x=>x<0?'('+fmt(x)+')':fmt(x);
const subStr=(k,a,b,x)=>{ const A=a===1?'':fmt(a)+' × ', B=b===0?'':b>0?' + '+fmt(b):' − '+fmt(-b);   // f(x) with the number put in
  return k===0?A+xs(x)+B:k===1?A+xs(x)+'²'+B:k===2?A+'√'+fmt(x)+B:k===3?'⌊'+fmt(x)+' ÷ '+fmt(a)+'⌋'+B:k===4?A+'|'+fmt(x)+'|'+B:k===5?A+'𝗌𝗀𝗇('+fmt(x)+')'+B:k===6?fmt(a)+' ÷ '+xs(x)+B:fmt(b); };
const iv=(a,b)=>(a===-Infinity?'(−∞':'['+fmt(a))+', '+(b===Infinity?'∞)':fmt(b)+']');
// range on [D0, D1] by sampling (kinds 4–7 and f ⊕ g); a pole at x = 0 gives ±∞ ends
function sRange(k,a,b,o,D0,D1){ const pole=(k===6||o===4)&&D0<0&&D1>0, parts=pole?[[D0,-1e-9],[1e-9,D1]]:[[D0,D1]], out=[]; let p0=Infinity,p1=-Infinity;
  for(const [u,v] of parts){ let lo=Infinity,hi=-Infinity; const N=400; for(let i=0;i<=N;i++){ const x=u+(v-u)*i/N, y=ev(k,a,b,x,o); if(!isFinite(y)) continue; lo=Math.min(lo,y); hi=Math.max(hi,y);
      if(Math.abs(x)>(D1-D0)*0.04){ p0=Math.min(p0,y); p1=Math.max(p1,y); } }
    if(pole){ const near=ev(k,a,b,u<0?-1e-9:1e-9,o); if(Math.abs(near)>1e6){ if(near>0) hi=Infinity; else lo=-Infinity; } }
    out.push([lo,hi]); }
  if(!isFinite(p0)){ p0=Math.min(...out.map(q=>q[0]).filter(isFinite),0); p1=Math.max(...out.map(q=>q[1]).filter(isFinite),1); }
  return {out,p0,p1,pole}; }
const UX={taxi:'km',temp:'°C',vending:'',plant:'',ball:'',phone:'',ramp:'',walk:''}, UY={taxi:'',temp:'°F',vending:'',plant:'cm',ball:'',phone:'',ramp:'',walk:'m'}, ICON={taxi:'🚕',temp:'🌡️',vending:'🥤',plant:'🌱',ball:'⚽',phone:'📱',ramp:'🛹',walk:'🚶'};
TB.topic({
id:ID, subj:'math', ord:73, short:"f: x ↦ f(x)",
hint:[],
// "function / f(x) / domain / range / input → output": a rule machine with its graph (beats straight lines, quadratics and limits)
route:[{re:'key features of (the|a) graph|average rate of change|story graph|shift the graph|translate the graph|rasgos clave|tasa media de cambio|gráfica de una historia|mover la gráfica|मुख्य विशेषताएँ|औसत परिवर्तन दर|कहानी आलेख|आलेख खिसका|ముఖ్య లక్షణాలు|సగటు మార్పు రేటు|కథ గ్రాఫ్|గ్రాఫ్ జరప|முக்கியப் பண்புகள்|சராசரி மாறுவீதம்|கதை வரைபடம்|வரைபடத்தை நகர்த்த|ಮುಖ್ಯ ಲಕ್ಷಣಗಳು|ಸರಾಸರಿ ಬದಲಾವಣೆ ದರ|ಕಥೆ ನಕ್ಷೆ|ನಕ್ಷೆ ಸರಿಸ',s:16},{re:'\\bf\\s*\\(\\s*[x\\d]|\\b(domain|codomain)\\b',kw:'fw',s:12},{re:'modulus function|signum|sgn|𝗌𝗀𝗇|greatest integer function|reciprocal function|constant function|identity function|\\(\\s*f\\s*[-+−x*·÷/]\\s*g\\s*\\)',kw:'fstd',s:26}],
formula:'f: x ↦ f(x)',
params:{ f:{l:'p.f',choice:RULES}, op:{l:'p.op',choice:OPS}, a:{l:'p.a',u:'',min:0.1,max:50,step:0.1}, b:{l:'p.b',u:'',min:-50,max:200,step:1},
  x:{l:'p.x',u:'',min:-40,max:500,step:0.5}, lo:{l:'p.lo',u:'',min:-40,max:400,step:1}, hi:{l:'p.hi',u:'',min:-40,max:500,step:1}, sh:{l:'p.sh',choice:SH}, h:{l:'p.h',u:'',min:-20,max:20,step:1} },
examples:[
  {id:'taxi',set:{f:'ax + b',a:12,b:40,x:15,lo:0,hi:30,op:'f',sh:'f',h:0}},
  {id:'temp',set:{f:'ax + b',a:1.8,b:32,x:37,lo:-40,hi:100,op:'f',sh:'f',h:0}},
  {id:'vending',set:{f:'⌊x ÷ a⌋ + b',a:10,b:0,x:50,lo:0,hi:100,op:'f',sh:'f',h:0}},
  {id:'plant',set:{f:'a√x + b',a:5,b:2,x:36,lo:0,hi:100,op:'f',sh:'f',h:0}},
  {id:'ball',set:{f:'ax² + b',a:1,b:-16,x:3,lo:-6,hi:6,op:'f',sh:'⌁',h:0}},
  {id:'phone',set:{f:'ax² + b',a:2,b:0,x:4,lo:0,hi:6,op:'f',sh:'Δ',h:0}},
  {id:'ramp',set:{f:'a|x| + b',a:1,b:2,x:2,lo:-8,hi:8,op:'f',sh:'⇆',h:3}},
  {id:'walk',set:{f:'ax + b',a:50,b:0,x:10,lo:0,hi:30,op:'f',sh:'📖',h:0}}
],
calc(p){ const k=kindOf(p.f), o=opOf(p), a=Math.max(+p.a||0.1,0.01), b=+p.b||0, x=+p.x||0, lo=+p.lo||0, hi=+p.hi||0;
  let D0=lo, D1=Math.max(hi,lo); if(k===2||k===3){ D0=Math.max(D0,0); D1=Math.max(D1,D0); }
  const hole=(k===6||o===4)&&D0<=0&&D1>=0, old=k<=3&&!o;
  let r0,r1,rng,p0,p1;
  if(old){ const cand=[ev(k,a,b,D0),ev(k,a,b,D1)]; if(k===1&&D0<0&&D1>0) cand.push(b); r0=Math.min(...cand); r1=Math.max(...cand); rng=fmt(r0)+' ≤ f(x) ≤ '+fmt(r1); p0=r0; p1=r1; }
  else if(k===5&&!o){ const v=[]; if(D0<0) v.push(b-a); if(D0<=0&&D1>=0) v.push(b); if(D1>0) v.push(b+a); r0=Math.min(...v); r1=Math.max(...v); rng='｛'+v.map(u=>fmt(u)).join(', ')+'｝'; p0=r0; p1=r1; }
  else { const S=sRange(k,a,b,o,D0,D1); r0=Math.min(...S.out.map(q=>q[0])); r1=Math.max(...S.out.map(q=>q[1])); p0=S.p0; p1=S.p1;
    rng=S.out.length>1?iv(...S.out[0])+' ∪ '+iv(...S.out[1]):fmt(r0)+' ≤ f(x) ≤ '+fmt(r1); if(o) rng=rng.replace('f(x)','h(x)'); }
  const inD=x>=D0-1e-9&&x<=D1+1e-9&&!(hole&&x===0), y=inD?ev(k,a,b,x,o):NaN, fx=ev0(k,a,b,x);
  const dom=fmt(D0)+' ≤ x ≤ '+fmt(D1)+(hole?', x ≠ 0':''), rule=ruleStr(k,a,b), hn=o?OPN[o]:'f';
  const sh=shi(p.sh), hh=Math.round(+p.h||0), F=u=>ev(k,a,b,u,o);
  // key features on the domain: zeros, extreme values, where the graph rises or falls
  const N=240, S=[]; for(let i=0;i<=N;i++){ const u=D0+(D1-D0)*i/N; S.push([u,F(u)]); }
  const zs=[]; for(let i=1;i<=N;i++){ const [u0,y0]=S[i-1],[u1,y1]=S[i]; if(isFinite(y0)&&isFinite(y1)&&(y0===0||y0*y1<0)&&Math.abs(y1-y0)<Math.max(1,(Math.abs(r1)+Math.abs(r0))*0.5)) zs.push(y0===0?u0:u0+(u1-u0)*y0/(y0-y1)); }
  if(isFinite(S[N][1])&&S[N][1]===0) zs.push(S[N][0]);
  let mx=null,mn=null; S.forEach(([u,v])=>{ if(!isFinite(v)) return; if(!mx||v>mx[1]) mx=[u,v]; if(!mn||v<mn[1]) mn=[u,v]; });
  const runs=[]; for(let i=1;i<=N;i++){ const d=S[i][1]-S[i-1][1]; if(!isFinite(d)) continue; const s1=d>1e-9?1:d<-1e-9?-1:0, L=runs[runs.length-1]; if(L&&L[2]===s1) L[1]=S[i][0]; else runs.push([S[i-1][0],S[i][0],s1]); }
  const yi=D0<=0&&D1>=0?F(0):NaN, x1=Math.min(Math.max(x,D0),D1), aroc=Math.abs(x1-D0)>1e-9?(F(x1)-F(D0))/(x1-D0):NaN;
  const even=!o&&[1,4,7].includes(k), odd=!o&&b===0&&[0,5,6].includes(k);
  return {k,o,a,b,x,D0,D1,r0,r1,p0,p1,rng,dom,hole,old,inD,y,fx,rule,hn,full:o?'('+rule+')'+OPS2[o]+'x':rule,sh,hh,F,zs:zs.slice(0,4),mx,mn,runs,yi,x1,aroc,even,odd}; },
vals(p,r,ex){ const ux=ex.id==='plant'?' '+tx('u.day'):UX[ex.id]?' '+UX[ex.id]:'', uy=UY[ex.id]?' '+UY[ex.id]:'';
  const rows=[[tx('v.rule'),'f(x) = '+r.rule]]; if(r.o) rows.push(['g(x)','x'],[r.hn+'(x)',r.full]);
  rows.push([exT(this,ex,'x')+' x',fmt(r.x)+ux],[exT(this,ex,'y')+' '+r.hn+'(x)',r.inD?fmt(r.y)+uy:tx('c.no')],[tx('c.dom'),r.dom],[tx('c.rng'),r.rng]);
  if(r.sh) rows.push(...this.shRows(r,ex));
  return rows; },
shRows(r,ex){ const fx=v=>fmt(v,2);
  if(r.sh===1) return [[tx('v.zeros'),r.zs.length?r.zs.map(fx).join(', '):tx('none')],[tx('v.yint'),isFinite(r.yi)?fx(r.yi):tx('none')],[tx('v.max'),r.mx?fx(r.mx[1])+' (x = '+fx(r.mx[0])+')':'—'],[tx('v.min'),r.mn?fx(r.mn[1])+' (x = '+fx(r.mn[0])+')':'—'],[tx('v.sym'),tx(r.even?'sym.e':r.odd?'sym.o':'sym.n')]];
  if(r.sh===2) return [[tx('v.aroc',{a:fmt(r.D0),b:fmt(r.x1)}),fx(r.aroc)]];
  if(r.sh===3) return [[tx('v.tr'),'g(x) = '+(r.a===1?'':fmt(r.a)+'·')+'f₀(x '+(r.hh>=0?'−':'+')+' '+Math.abs(r.hh)+') '+(r.b>=0?'+':'−')+' '+fmt(Math.abs(r.b))]];
  return [[tx('v.story'),tx('story.sum',{t:fmt(this.stT(r)),d:fmt(r.a*this.stT(r))})]]; },
stT(r){ return clamp(r.x,1,20); },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), pz=(t,v)=>v<0?'('+t+')':t, f=v=>fmt(v), eq=v=>Math.abs(parseFloat(fmt(v).replace(/,/g,''))-v)<1e-9?'=':'≈', f2=v=>fmt(v,2), X=f(r.x), id=ex.id, k=r.k;
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); graph shapes and moves are keys too.
  const ux=id==='plant'?' '+S('days'):UX[id]?' '+UX[id]:'', uy=UY[id]?' '+UY[id]:'';
  out.push(['taxi','temp','vending','plant','ball','phone','ramp','walk'].includes(id)?S('in_'+id,{x:X}):S('in_def'));
  out.push(S('idea'));
  const help=[2,3,4,5].includes(k)?S('help'+k)+' ':'';
  if(r.sh===4){ const t1=this.stT(r);
    out.push(S('walk1',{a:f(r.a),t:f(t1),d:f(r.a*t1)}));
    out.push(S('walk2',{t2:f(2*t1+5)}));
    out.push(S('walkTry')); }
  else { if(r.inD) out.push(r.o?help+S('op'+r.o,{x:X,e1:eq(r.fx),fx:f(r.fx),hn:r.hn,e2:eq(r.y),y:f(r.y),uy})
      :help+S('put',{x:X,ux,sub:k===7?'':subStr(k,r.a,r.b,r.x)+' '+eq(r.y)+' ',y:f(r.y),uy}));
    else out.push(S('out',{x:X,dom:r.dom})+((k===2||k===3)&&r.x<0?' '+S('outNeg'):r.hole&&r.x===0?' '+S('out0'):''));
    if(r.sh===1) out.push(S(r.zs.length?(isFinite(r.yi)?'kpZY':'kpZ'):(isFinite(r.yi)?'kpNY':'kpN'),{zs:r.zs.map(f2).join(', '),yi:isFinite(r.yi)?f2(r.yi):''})+' '+S('hl',{mx:r.mx?f2(r.mx[1]):S('none'),mn:r.mn?f2(r.mn[1]):S('none')}));
    else if(r.sh===2) out.push(isFinite(r.aroc)?S('aroc',{x0:f(r.D0),x1:f(r.x1),f1:f2(r.F(r.x1)),f0:pz(f2(r.F(r.D0)),r.F(r.D0)),x0p:pz(f(r.D0),r.D0),e:Math.abs(r.aroc*100-Math.round(r.aroc*100))<1e-6?'=':'≈',ar:f2(r.aroc)}):S('aroc0'));
    else if(r.sh===3) out.push(S('tr',{sl:r.hh>0?S('slR',{h:r.hh}):r.hh<0?S('slL',{h:-r.hh}):S('sl0'),ud:S(r.b>=0?'up':'down',{b:f(Math.abs(r.b))}),st:r.a===1?S('st1'):S('stN',{a:f(r.a)})}));
    else { out.push((r.o?S('g0o'):S('g0',{shape:S('sh'+k,{b:f(r.b)})}))+' '+S(r.rng.includes('∞')?'drInf':'dr',{dom:r.dom,rng:k===7&&!r.o?S('just',{b:f(r.b)}):r.rng})); }
    out.push(S('try'+r.sh)); }
  return out.map(s=>s.replace(/(^|[^\w])-(?=\d)/g,'$1−')); },
talk(p,r,ex){ return this.talkB(p,r,ex).concat(GAT.call(this,p,r,ex)); },
talkB(p,r,ex){ const T0=this.talk0(p,r,ex); if(!r.sh) return T0; const fx=v=>fmt(v,2), t1=this.stT(r);
  const inc=r.runs.filter(q=>q[2]>0).map(q=>fx(q[0])+' – '+fx(q[1])).join(', ')||tx('none'), dec=r.runs.filter(q=>q[2]<0).map(q=>fx(q[0])+' – '+fx(q[1])).join(', ')||tx('none');
  const o={inc,dec,z:r.zs.length?r.zs.map(fx).join(', '):tx('none'),yi:isFinite(r.yi)?fx(r.yi):tx('none'),mx:r.mx?fx(r.mx[1]):'—',mn:r.mn?fx(r.mn[1]):'—',a0:fmt(r.D0),a1:fmt(r.x1),f0:fx(r.F(r.D0)),f1:fx(r.F(r.x1)),m:fx(r.aroc),
    h:Math.abs(r.hh),k:fmt(Math.abs(r.b)),s:fmt(r.a),t1:fmt(t1),t2:fmt(t1+5),t3:fmt(2*t1+5),d:fmt(r.a*t1),v:fmt(r.a)};
  const add=r.sh===1?[tx('k1',o),tx('k2',o),tx(r.even?'k3e':r.odd?'k3o':'k3n',o)]:r.sh===2?[tx('r1',o),tx('r2',o)]:r.sh===3?[tx(r.hh>0?'x1r':r.hh<0?'x1l':'x10',o),tx('x2',o),tx('x3',o)]:[tx('w1',o),tx('w2',o)];
  return add.concat(T0.slice(0,2),[tx('t4.'+ex.id)]); },
talk0(p,r,ex){ const mid=(r.D0+r.D1)/2, kk=Math.floor(Math.max(r.x,0)/r.a+1e-9);
  const o={x:fmt(r.x),y:fmt(r.y),rule:r.rule,d0:fmt(r.D0),d1:fmt(r.D1),r0:fmt(r.r0),r1:fmt(r.r1),a:fmt(r.a),b:fmt(r.b),Y:fmt(ev(0,r.a,r.b,mid)),X:fmt(mid),
    lo:fmt(kk*r.a),hi:fmt((kk+1)*r.a),s:fmt(kk+r.b)};
  Object.assign(o,{dom:r.dom,rng:r.rng,full:r.full,h:r.hn,fx:fmt(r.fx),hy:fmt(r.y),s2:fmt(r.b-r.a),s3:fmt(r.b+r.a),ob:OPS2[r.o].trim()});
  const out=[tx(r.inD?(r.o?'t1o':'t1'):'t1x',o),tx(r.old?'t2':'t2s',o),tx(['t3.lin','t3.sq','t3.rt','t3.st','t3.abs','t3.sgn','t3.rat','t3.con'][r.k],o),tx('t4.'+ex.id)];
  if(r.o) out.push(tx('t5.op',o),tx(r.o===4?'t6.div':'t6.op',o));
  return out; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, ph=fin?1:(t%6)/6, uy=UY[ex.id]?' '+UY[ex.id]:'';
  sky(c,W,H);
  if(r.sh){ this.sdraw(c,W,H,r,t,ex); return; }
  // ---- the function machine (left) ----
  const mx=70, my=210, mw=300, mh=150, hx=mx+mw/2;
  c.fillStyle='#5c6bc0'; c.beginPath(); c.moveTo(hx-70,150); c.lineTo(hx+70,150); c.lineTo(hx+34,my); c.lineTo(hx-34,my); c.closePath(); c.fill();
  c.fillStyle='#3949ab'; rr(c,mx,my,mw,mh,18); c.fill(); c.strokeStyle='#9fa8da'; c.lineWidth=3; rr(c,mx,my,mw,mh,18); c.stroke();
  c.fillStyle='#283593'; c.fillRect(mx+mw-10,my+mh-50,70,34);
  // gears turn while the machine works
  const ga=fin?0:t*2.2; [[mx+44,my+mh-34,20,1],[mx+82,my+mh-26,13,-1.6]].forEach(([gx,gy,R,s])=>{ c.save(); c.translate(gx,gy); c.rotate(ga*s); c.fillStyle='#ffca28'; c.beginPath(); for(let i=0;i<16;i++){ const rr2=i%2?R:R*1.3, an=i*Math.PI/8; c.lineTo(rr2*Math.cos(an),rr2*Math.sin(an)); } c.closePath(); c.fill(); c.fillStyle='#3949ab'; c.beginPath(); c.arc(0,0,R*0.35,0,7); c.fill(); c.restore(); });
  c.font='800 24px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle='#ffffff'; c.fillText(r.hn+'(x) = '+r.full,hx,my+52,mw-24);
  c.font='34px '+CF; c.fillText(ICON[ex.id],mx+mw-36,my+mh-30);
  // input ball drops in, output ball rolls out
  const inT=clamp(ph/0.35,0,1), outT=clamp((ph-0.55)/0.4,0,1);
  if(!fin&&ph<0.35){ c.fillStyle=THEME.vel; c.beginPath(); c.arc(hx,70+inT*110,22,0,7); c.fill(); }
  if(fin||ph>=0.55){ const ox=mx+mw+60+outT*40, oy=my+mh-33+outT*60; c.fillStyle=r.inD?THEME.good:THEME.force; c.beginPath(); c.arc(Math.min(ox,440),Math.min(oy,470),22,0,7); c.fill(); }
  label(c,tx('c.in')+': x = '+fmt(r.x),hx,48,THEME.vel,17);
  label(c,tx('c.out')+': '+(r.inD?r.hn+'('+fmt(r.x)+') = '+fmt(r.y)+uy:tx('c.no')+' ✗'),hx+10,505,r.inD?THEME.good:THEME.force,17);
  // ---- the graph (right) ----
  const gx0=520, gx1=920, gy0=180, gy1=440;
  let xa=Math.min(r.D0,r.x), xb=Math.max(r.D1,r.x); if(xb-xa<1e-6){ xa-=1; xb+=1; } const xp=(xb-xa)*0.06; xa-=xp; xb+=xp;
  let ya=r.p0, yb=r.p1; if(!isFinite(ya)||!isFinite(yb)){ ya=-1; yb=1; } if(yb-ya<1e-6){ ya-=1; yb+=1; } const yp=(yb-ya)*0.1; ya-=yp; yb+=yp;
  const X=v=>gx0+(v-xa)/(xb-xa)*(gx1-gx0), Y=v=>gy1-(v-ya)/(yb-ya)*(gy1-gy0);
  c.fillStyle=THEME.panel; rr(c,gx0-60,gy0-30,gx1-gx0+80,gy1-gy0+90,12); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx0,gy0); c.lineTo(gx0,gy1); c.lineTo(gx1,gy1); c.stroke();
  // domain bar on the x-axis, range bar on the y-axis
  c.lineWidth=8; c.lineCap='round'; c.strokeStyle=THEME.vel; c.beginPath(); c.moveTo(X(r.D0),gy1+14); c.lineTo(X(r.D1),gy1+14); c.stroke();
  const yc=v=>clamp(Y(clamp(v,ya,yb)),gy0,gy1);
  c.strokeStyle=THEME.good; c.beginPath(); c.moveTo(gx0-14,yc(r.r0)); c.lineTo(gx0-14,yc(r.r1)); c.stroke(); c.lineCap='butt';
  if(r.hole){ c.fillStyle=THEME.panel; c.strokeStyle=THEME.vel; c.lineWidth=2; c.beginPath(); c.arc(X(0),gy1+14,6,0,7); c.fill(); c.stroke(); }
  c.font='700 13px '+CF; c.fillStyle=THEME.vel; c.textAlign='center'; c.textBaseline='alphabetic'; c.fillText(fmt(r.D0),X(r.D0),gy1+36); c.fillText(fmt(r.D1),X(r.D1),gy1+36);
  c.fillStyle=THEME.good; c.textAlign='right'; c.fillText(isFinite(r.r0)?fmt(r.r0):'−∞',gx0-22,yc(r.r0)+4); c.fillText(isFinite(r.r1)?fmt(r.r1):'∞',gx0-22,yc(r.r1)+4);
  // the curve draws itself across the domain
  const reveal=fin?1:clamp(ph*1.5,0,1), N=160;
  c.save(); c.beginPath(); c.rect(gx0-4,gy0-26,gx1-gx0+24,gy1-gy0+30); c.clip();
  const curve=(o,col,w,full)=>{ c.strokeStyle=col; c.lineWidth=w; c.beginPath(); let started=false, prev=null, px=null;
    for(let i=0;i<=N*(full?1:reveal);i++){ const xv=r.D0+(r.D1-r.D0)*i/N, yv=o<0?xv:ev(r.k,r.a,r.b,xv,o); if(!isFinite(yv)){ started=false; continue; }
      const jump=px!==null&&((r.k>=5&&r.k<=6)||o===4)&&sgn(px)!==sgn(xv);
      if(r.k===3&&!o&&prev!==null&&yv!==prev&&started){ c.lineTo(X(xv),Y(prev)); c.moveTo(X(xv),Y(yv)); }
      if(!started||jump){ c.moveTo(X(xv),Y(yv)); started=true; } else c.lineTo(X(xv),Y(yv)); prev=yv; px=xv; }
    c.stroke(); };
  if(r.o){ c.globalAlpha=0.45; curve(0,THEME.vel,2.5,true); curve(-1,THEME.muted,2.5,true); c.globalAlpha=1; }
  curve(r.o,THEME.gold,3.5,false); c.restore();
  if(r.inD&&isFinite(r.y)){ const px=X(r.x), py=yc(r.y); c.setLineDash([6,5]); c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.beginPath(); c.moveTo(px,gy1); c.lineTo(px,py); c.lineTo(gx0,py); c.stroke(); c.setLineDash([]);
    c.fillStyle=THEME.force; c.beginPath(); c.arc(px,py,7+(fin?0:2*Math.sin(t*5)),0,7); c.fill(); }
  else { const px=X(clamp(r.x,xa,xb)); c.strokeStyle=THEME.force; c.lineWidth=4; c.beginPath(); c.moveTo(px-9,gy1-9); c.lineTo(px+9,gy1+9); c.moveTo(px+9,gy1-9); c.lineTo(px-9,gy1+9); c.stroke(); }
  label(c,tx('c.dom'),(X(r.D0)+X(r.D1))/2,gy1+58,THEME.vel,14); label(c,tx('c.rng'),gx0-14,gy0-14,THEME.good,14);
  readout(c,[r.hn+'(x) = '+r.full,tx('c.dom')+': '+r.dom,tx('c.rng')+': '+r.rng,r.hn+'('+fmt(r.x)+') = '+(r.inD?fmt(r.y):'✗')],W-400,12);
  if(r.o){ c.font='800 13px '+CF; c.textAlign='left'; c.textBaseline='middle'; let lx=gx0+70; [['f',THEME.vel],['g(x) = x',THEME.muted],[r.hn,THEME.gold]].forEach(([t2,col])=>{
      c.fillStyle=col; c.fillRect(lx,gy0-16,18,4); c.fillStyle=THEME.ink; c.fillText(t2,lx+24,gy0-14); lx+=c.measureText(t2).width+50; }); }
},
sdraw(c,W,H,r,t,ex){ const ph=t>=999?1:(t%7)/7, kk=clamp(ph*1.5,0,1), sh=r.sh, t1=this.stT(r);
  c.save(); label(c,ICON[ex.id]+' '+exName(this,ex),30,28,THEME.ink,16,'left'); label(c,tx('c.sh'+sh),30,60,THEME.gold,15,'left');
  const story=u=>u<=t1?r.a*u:u<=t1+5?r.a*t1:u<=2*t1+5?r.a*(2*t1+5-u):0;
  const D0=sh===4?0:r.D0, D1=sh===4?Math.max(30,2*t1+8):r.D1, f=sh===4?story:sh===3?(u=>ev(r.k,r.a,r.b,u-r.hh,r.o)):r.F, g0=u=>ev(r.k,1,0,u,0);
  let lo=Infinity, hi=-Infinity; for(let i=0;i<=200;i++){ const u=D0+(D1-D0)*i/200; [f(u),sh===3?g0(u):NaN].forEach(v=>{ if(isFinite(v)&&Math.abs(v)<1e6){ lo=Math.min(lo,v); hi=Math.max(hi,v); } }); }
  if(!isFinite(lo)){ lo=-1; hi=1; } lo=Math.min(lo,0); hi=Math.max(hi,0); if(hi-lo<1e-9) hi=lo+1; const pad=(hi-lo)*0.08; lo-=pad; hi+=pad;
  const X0=90, X1=640, Y0=480, Y1=110, X=u=>X0+(u-D0)/(D1-D0||1)*(X1-X0), Y=v=>Y0-(v-lo)/(hi-lo)*(Y0-Y1);
  c.strokeStyle=THEME.grid; c.lineWidth=1; c.fillStyle=THEME.muted; c.font='700 12px '+CF;
  for(let i=0;i<=5;i++){ const u=D0+(D1-D0)*i/5, v=lo+(hi-lo)*i/5; c.beginPath(); c.moveTo(X(u),Y1); c.lineTo(X(u),Y0); c.moveTo(X0,Y(v)); c.lineTo(X1,Y(v)); c.stroke(); c.textAlign='center'; c.fillText(fmt(u),X(u),Y0+16); c.textAlign='right'; c.fillText(fmt(v),X0-6,Y(v)+4); }
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(X0,Y(0)); c.lineTo(X1,Y(0)); if(D0<=0&&D1>=0){ c.moveTo(X(0),Y1); c.lineTo(X(0),Y0); } c.stroke();
  const plot=(fn,col,w,dash)=>{ c.strokeStyle=col; c.lineWidth=w; c.setLineDash(dash||[]); c.beginPath(); let on=false; const e=D0+(D1-D0)*kk; for(let i=0;i<=300;i++){ const u=D0+(D1-D0)*i/300; if(u>e) break; const v=fn(u); if(!isFinite(v)||Math.abs(v)>1e6){ on=false; continue; } on?c.lineTo(X(u),Y(clamp(v,lo,hi))):c.moveTo(X(u),Y(clamp(v,lo,hi))); on=true; } c.stroke(); c.setLineDash([]); };
  if(sh===1){ r.runs.forEach(([u0,u1,s1])=>{ if(!s1) return; c.fillStyle=s1>0?'rgba(61,220,151,0.35)':'rgba(255,95,168,0.35)'; c.fillRect(X(u0),Y0-10,X(u1)-X(u0),10); }); }
  if(sh===3) plot(g0,THEME.muted,2.5,[7,6]);
  plot(f,THEME.vel,3.5);
  if(sh===1&&kk>=1){ r.zs.forEach(z=>{ c.fillStyle=THEME.force; c.beginPath(); c.arc(X(z),Y(0),7,0,7); c.fill(); });
    if(isFinite(r.yi)){ c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(0),Y(r.yi),7,0,7); c.fill(); }
    if(r.mx) label(c,tx('c.max')+' '+fmt(r.mx[1],2),X(r.mx[0]),Y(r.mx[1])-18,THEME.good,13); if(r.mn) label(c,tx('c.min')+' '+fmt(r.mn[1],2),X(r.mn[0]),Y(r.mn[1])+20,THEME.force,13); }
  if(sh===2&&kk>=1){ const xa=r.D0, xb=r.x1; c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(X(xa),Y(r.F(xa))); c.lineTo(X(xb),Y(r.F(xb))); c.stroke();
    [xa,xb].forEach(u=>{ c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(u),Y(r.F(u)),7,0,7); c.fill(); }); label(c,tx('c.slope',{m:fmt(r.aroc,2)}),(X(xa)+X(xb))/2,Math.max(Y1+14,(Y(r.F(xa))+Y(r.F(xb)))/2-24),THEME.gold,14); }
  if(sh===3){ label(c,'f₀(x) = '+ruleStr(r.k,1,0),X1-4,Y1+6,THEME.muted,13,'right'); label(c,'g(x) = '+(r.a===1?'':fmt(r.a)+'·')+'f₀(x '+(r.hh>=0?'−':'+')+' '+Math.abs(r.hh)+') '+(r.b>=0?'+':'−')+' '+fmt(Math.abs(r.b)),X1-4,Y1+34,THEME.vel,13,'right'); }
  if(sh===4){ const u=t>=999?t1:(t*3)%(2*t1+5), px=X(u), py=Y(story(u)); c.font='26px '+CF; c.textAlign='center'; c.fillText('🚶',px,py-6);
    label(c,tx('c.walk1'),X(t1/2),Y1+14,THEME.good,13); label(c,tx('c.walk2'),X(t1+2.5),Y1+44,THEME.gold,13); label(c,tx('c.walk3'),X(1.5*t1+5),Y1+74,THEME.force,13);
    c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(tx('c.tmin'),(X0+X1)/2,Y0+34,X1-X0); c.textAlign='left'; c.fillText(tx('c.dist'),X0-20,Y1-12,400); }
  const L=sh===1?[tx('c.inc'),tx('c.dec')]:sh===2?['(f(b) − f(a)) ÷ (b − a)','= '+fmt(r.aroc,2)]:sh===3?['h = '+r.hh+', k = '+fmt(r.b)+', a = '+fmt(r.a)]:[tx('c.speed',{v:fmt(r.a)})];
  readout(c,L,W-300,16);
  if(sh===1){ c.fillStyle='rgba(61,220,151,0.8)'; c.fillRect(W-292,110,16,10); c.fillStyle='rgba(255,95,168,0.8)'; c.fillRect(W-292,134,16,10); }
  c.restore(); },
problems(p,r,ex){ return this.problemsB(p,r,ex).concat(GAP.call(this,p,r,ex)); },
problemsB(p,r,ex){
  const sub=r.k===0?`f(${fmt(r.x)}) = ${fmt(r.a)} × ${fmt(r.x)} + ${fmt(r.b)}`:r.k===1?`f(${fmt(r.x)}) = ${fmt(r.a)} × ${fmt(r.x)}² + ${fmt(r.b)}`:r.k===2?`f(${fmt(r.x)}) = ${fmt(r.a)} × √${fmt(r.x)} + ${fmt(r.b)}`:`f(${fmt(r.x)}) = ⌊${fmt(r.x)} ÷ ${fmt(r.a)}⌋ + ${fmt(r.b)}`;
  const rng=`f(${fmt(r.D0)}) … f(${fmt(r.D1)}) → ${fmt(r.r0)} ≤ f(x) ≤ ${fmt(r.r1)}`;
  let cur={from:true,q:tx('q1',{rule:r.rule,d0:fmt(r.D0),d1:fmt(r.D1),x:fmt(r.x)}),steps:r.inD?[sub+' = '+fmt(r.y),rng]:[tx('a1x',{x:fmt(r.x)}),rng],
    ans:(r.inD?`f(${fmt(r.x)}) = ${fmt(r.y)}`:tx('a1x',{x:fmt(r.x)}))+' · '+`${fmt(r.r0)} ≤ f(x) ≤ ${fmt(r.r1)}`};
  if(!r.old){ const fs=`f(${fmt(r.x)}) = ${subStr(r.k,r.a,r.b,r.x)} = ${fmt(r.fx)}`, hs=r.o?`${r.hn}(${fmt(r.x)}) = ${fmt(r.fx)}${OPS2[r.o]}${xs(r.x)} = ${fmt(r.y)}`:null;
    cur={from:true,q:tx(r.o?'q1o':'q1n',{rule:r.rule,dom:r.dom,x:fmt(r.x),h:r.hn}),steps:r.inD?[fs].concat(hs?[hs]:[],[tx('c.rng')+': '+r.rng]):[tx('a1x',{x:fmt(r.x)}),tx('c.rng')+': '+r.rng],
      ans:(r.inD?`${r.hn}(${fmt(r.x)}) = ${fmt(r.y)}`:tx('a1x',{x:fmt(r.x)}))+' · '+r.rng}; }
  const a2=pick([2,3,4,5]), b2=pick([-3,1,4,7]), p2=pick([2,5,10]), q2v=pick([-1,0,3]), f2=v=>a2*v+b2, bs=b2<0?' − '+(-b2):' + '+b2;
  const q2={q:tx('q2',{f:a2+'x'+bs,p:p2,q:q2v}),steps:[`f(${p2}) = ${a2} × ${p2}${bs} = ${f2(p2)}`,`f(${q2v}) = ${a2} × (${q2v})${bs} = ${f2(q2v)}`],ans:`f(${p2}) = ${f2(p2)},  f(${q2v}) = ${f2(q2v)}`};
  const k3=pick([2,3,5,7,9]);
  const q3={q:tx('q3',{k:k3}),steps:[tx('s3a',{k:k3}),`x ≥ ${k3}`],ans:`x ≥ ${k3}`};
  const c4=pick([1,2,5]), m4=pick([2,3]), n4=pick([3,4,5]), t4=n4*n4+c4;
  const q4={q:tx('q4',{c:c4,m:m4,n:n4}),steps:[tx('s4a',{c:c4}),tx('s4b',{n:n4,c:c4,t:t4})],ans:`${c4} ≤ f(x) ≤ ${t4}`};
  const a5=pick([2,3,4]), b5=pick([1,3,5]), c5=pick([1,2]), d5=pick([1,2,3]), k5=pick([1,2,3]), F5=a5*k5+b5, G5=c5*k5+d5, sd=d5<0?' − '+(-d5):' + '+d5;
  const q5={q:tx('q5',{f:`${a5}x + ${b5}`,g:`${c5===1?'':c5}x${sd}`,k:k5}),steps:[`f(${k5}) = ${F5},  g(${k5}) = ${G5}`,`(f + g)(${k5}) = ${F5+G5},  (f − g)(${k5}) = ${F5-G5}`,`(f × g)(${k5}) = ${F5*G5},  (f ÷ g)(${k5}) = ${F5} ÷ ${G5} = ${fmt(F5/G5)}`],
    ans:`${F5+G5}, ${F5-G5}, ${F5*G5}, ${fmt(F5/G5)}`};
  const u6=pick([3,4,5,7]), v6=pick([2.5,3.7,4.2,1.6]), w6=pick([-2.3,-1.5,-0.4]);
  const q6={q:tx("q6",{u:"−"+u6,v:v6,w:w6}),steps:[`|−${u6}| = ${u6},  𝗌𝗀𝗇(−${u6}) = −1,  𝗌𝗀𝗇(0) = 0`,`⌊${v6}⌋ = ${Math.floor(v6)},  ⌊${w6}⌋ = ${Math.floor(w6)}`],ans:`${u6}, −1, 0, ${Math.floor(v6)}, ${Math.floor(w6)}`};
  const c7=pick([1,2,3,-2]), a7=pick([1,2,4]), dn=c7<0?'x + '+(-c7):'x − '+c7;
  const q7={q:tx('q7',{a:a7,d:dn}),steps:[tx('s7a',{d:dn,c:c7}),tx('s7b',{c:c7})],ans:tx('a7',{c:c7})};
  const a8=pick([1,2,3]), p8=rint(0,3), q8v=p8+pick([2,3,4]), F8=u=>a8*u*u;
  const q8={q:tx('q8',{a:a8,p:p8,q:q8v}),steps:[`f(${p8}) = ${F8(p8)},  f(${q8v}) = ${F8(q8v)}`,`(${F8(q8v)} − ${F8(p8)}) ÷ (${q8v} − ${p8}) = ${fmt((F8(q8v)-F8(p8))/(q8v-p8))}`],ans:fmt((F8(q8v)-F8(p8))/(q8v-p8))};
  const h9=pick([-4,-3,-2,2,3,5]), k9=pick([-5,-2,1,4,6]), a9=pick([1,2,3]);
  const q9={q:tx('q9',{a:a9===1?'':a9,h:h9>0?'− '+h9:'+ '+(-h9),k:k9>=0?'+ '+k9:'− '+(-k9)}),steps:[tx(h9>0?'s9r':'s9l',{h:Math.abs(h9)}),tx(k9>=0?'s9u':'s9d',{k:Math.abs(k9)}),a9>1?tx('s9s',{a:a9}):tx('s9n')],ans:`(${h9}, ${k9})`};
  const v10=pick([50,60,75,80]), t10=pick([8,10,12]);
  const q10={q:tx('q10',{v:v10,t:t10}),steps:[tx('s10a',{t:t10,d:v10*t10}),tx('s10b',{t:t10,t2:t10+5,t3:2*t10+5})],ans:tx('a10',{d:v10*t10})};
  const base=[cur,q2,q3,r.o?q5:r.k===6?q7:r.k>=4?q6:pick([q4,q5,q6,q7])];
  return r.sh?base.concat([q8,q9,q10]):base; },
parse(q,nums,setP,x){ const raw=x.raw.replace(/−/g,'-'), K=x.KW, low=raw.toLowerCase();
  if(x.has(q,K.shst||[])) setP('sh',SH[4],tx('c.sh4')); else if(x.has(q,K.shtr||[])) setP('sh',SH[3],tx('c.sh3')); else if(x.has(q,K.shar||[])) setP('sh',SH[2],tx('c.sh2')); else if(x.has(q,K.shkf||[])) setP('sh',SH[1],tx('c.sh1'));
  { const used=(s,e)=>nums.forEach(n=>{ if(n.at>=s&&n.at<e) n.kind='used'; }), sgnB=(m,i)=>m[i+1]?(m[i]==='-'?-m[i+1]:+m[i+1]):0, F='f\\s*\\(\\s*x\\s*\\)\\s*=\\s*', T='\\s*(?:([+-])\\s*(\\d+(?:\\.\\d+)?))?';
    let m;
    if((m=raw.match(new RegExp(F+'(\\d+(?:\\.\\d+)?)?\\s*\\|\\s*x\\s*\\|'+T,'i')))){ setP('f',RULES[4]); setP('a',m[1]?+m[1]:1); setP('b',sgnB(m,2)); used(m.index,m.index+m[0].length); }
    else if((m=raw.match(new RegExp(F+'(\\d+(?:\\.\\d+)?)?\\s*[·*]?\\s*(?:sgn|𝗌𝗀𝗇)\\s*\\(?\\s*x\\s*\\)?'+T,'i')))){ setP('f',RULES[5]); setP('a',m[1]?+m[1]:1); setP('b',sgnB(m,2)); used(m.index,m.index+m[0].length); }
    else if((m=raw.match(new RegExp(F+'(\\d+(?:\\.\\d+)?)\\s*(?:\\/|÷)\\s*x(?![a-z²^])'+T,'i')))){ setP('f',RULES[6]); setP('a',+m[1]); setP('b',sgnB(m,2)); used(m.index,m.index+m[0].length); }
    else if((m=raw.match(new RegExp(F+'(-?\\d+(?:\\.\\d+)?)\\s*(?=$|[,;.]\\s|[,;]|\\s+[^\\dx+\\-*/^²√|⌊])','i')))&&!/x/.test(raw.slice(m.index+m[0].length,m.index+m[0].length+3))){ setP('f',RULES[7]); setP('b',+m[1]); used(m.index,m.index+m[0].length); }
    else if(x.has(q,K.absw)) setP('f',RULES[4]); else if(x.has(q,K.sgnw)) setP('f',RULES[5]); else if(x.has(q,K.ratw)) setP('f',RULES[6]); else if(x.has(q,K.conw)) setP('f',RULES[7]);
    const op=raw.match(/\(\s*f\s*([+\-×*·÷\/])\s*g\s*\)|\bf\s*([+\-×*·÷\/])\s*g\b/);
    const oc=op?(op[1]||op[2]):null, oi=oc?('+'===oc?1:'-'===oc?2:'×*·'.includes(oc)?3:4):x.has(q,K.sumw)?1:x.has(q,K.difw)?2:x.has(q,K.prodw)?3:x.has(q,K.quow)?4:0;
    if(oi) setP('op',OPS[oi]); else if(m&&x.p.op&&x.p.op!=='f') setP('op','f');
    const hx=raw.match(/g\s*\)\s*\(\s*(-?\d+(?:\.\d+)?)\s*\)/); if(hx){ setP('x',+hx[1]); used(hx.index,hx.index+hx[0].length); }
    nums.forEach(n=>{ if(n.kind!=='used'&&raw.slice(Math.max(0,n.at-8),n.at).match(/g\s*\(\s*x\s*\)\s*=\s*$/)) n.kind='used'; }); }
  const used=(s,e)=>nums.forEach(n=>{ if(n.at>=s&&n.at<e) n.kind='used'; });
  const m=raw.match(/f\s*\(\s*x\s*\)\s*=\s*(\d+(?:\.\d+)?)?\s*(x\s*(?:²|\^\s*2)|√\s*x|x)\s*(?:([+-])\s*(\d+(?:\.\d+)?))?/i);
  if(m){ const k=/²|\^/.test(m[2])?1:/√/.test(m[2])?2:0; setP('f',RULES[k]); setP('a',m[1]?+m[1]:1); setP('b',m[4]?(m[3]==='-'?-m[4]:+m[4]):0); used(m.index,m.index+m[0].length); }
  const st=raw.match(/⌊\s*x\s*(?:÷|\/)\s*(\d+(?:\.\d+)?)\s*⌋/); if(st){ setP('f',RULES[3]); setP('a',+st[1]); used(st.index,st.index+st[0].length); }
  const fx=raw.match(/f\s*\(\s*(-?\d+(?:\.\d+)?)\s*\)/); if(fx){ setP('x',+fx[1]); used(fx.index,fx.index+fx[0].length); }
  const dm=raw.match(/(-?\d+(?:\.\d+)?)\s*(?:≤|<=)\s*x\s*(?:≤|<=)\s*(-?\d+(?:\.\d+)?)/); if(dm){ setP('lo',+dm[1]); setP('hi',+dm[2]); used(dm.index,dm.index+dm[0].length); }
  const last=(s,list)=>Math.max(-1,...(list||[]).map(w=>s.lastIndexOf(w)));
  nums.forEach(n=>{ if(n.kind==='used') return; const bef=low.slice(Math.max(0,n.at-24),n.at), aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trimStart().slice(0,18);
    const sc={x:last(bef,K.xw),hi:last(bef,K.dw),a:Math.max(last(bef,K.aw),x.has(aft,K.awa)?0:-1),b:Math.max(last(bef,K.bw),x.has(aft,K.bwa)?0:-1)};
    const k=Object.keys(sc).filter(k=>sc[k]>=0).sort((u,v)=>sc[v]-sc[u])[0]; if(!k) return; setP(k,n.v); n.kind='used'; }); },
tests:[
  ["en","taxi fare function f(x) = 12x + 40, find f(15)","taxi",{"f":"ax + b","a":12,"b":40,"x":15}],
  ["en","temperature conversion as a function: f(x) = 1.8x + 32, input 37","temp",{"f":"ax + b","a":1.8,"b":32,"x":37}],
  ["en","vending machine function: input 50, price 10 per snack","vending",{"f":"⌊x ÷ a⌋ + b","a":10,"x":50}],
  ["en","plant growth function f(x) = 5√x + 2, domain 0 ≤ x ≤ 100 days, f(36)","plant",{"f":"a√x + b","a":5,"b":2,"lo":0,"hi":100,"x":36}],
  ["en","domain and range of f(x) = 2x² + 1 for -3 ≤ x ≤ 4","plant",{"f":"ax² + b","a":2,"b":1,"lo":-3,"hi":4}],
  ["es","función de la tarifa de taxi f(x) = 12x + 40, halla f(15)","taxi",{"f":"ax + b","a":12,"b":40,"x":15}],
  ["es","dominio y recorrido: crecimiento de una planta f(x) = 5√x + 2, f(36)","plant",{"f":"a√x + b","a":5,"b":2,"x":36}],
  ["hi","टैक्सी किराया फलन f(x) = 12x + 40, f(15) ज्ञात कीजिए","taxi",{"f":"ax + b","a":12,"b":40,"x":15}],
  ["hi","तापमान रूपांतरण फलन f(x) = 1.8x + 32, f(37)","temp",{"f":"ax + b","a":1.8,"b":32,"x":37}],
  ["te","టాక్సీ ఛార్జీ ప్రమేయం f(x) = 12x + 40, f(15) కనుగొనండి","taxi",{"f":"ax + b","a":12,"b":40,"x":15}],
  ["te","మొక్క పెరుగుదల ప్రమేయం f(x) = 5√x + 2, f(36)","plant",{"f":"a√x + b","a":5,"b":2,"x":36}],
  ["ta","டாக்ஸி கட்டணச் சார்பு f(x) = 12x + 40, f(15) காண்க","taxi",{"f":"ax + b","a":12,"b":40,"x":15}],
  ["ta","தானியங்கி விற்பனை இயந்திரம் சார்பு: உள்ளீடு 50, விலை 10","vending",{"f":"⌊x ÷ a⌋ + b","a":10,"x":50}],
  ["kn","ಟ್ಯಾಕ್ಸಿ ದರ ಫಲನ f(x) = 12x + 40, f(15) ಕಂಡುಹಿಡಿಯಿರಿ","taxi",{"f":"ax + b","a":12,"b":40,"x":15}],
  ["kn","ತಾಪಮಾನ ಪರಿವರ್ತನೆ ಫಲನ f(x) = 1.8x + 32, f(37)","temp",{"f":"ax + b","a":1.8,"b":32,"x":37}],
  ["en","graph of the modulus function f(x) = 2|x| + 1 for -5 ≤ x ≤ 5, find f(-3)","plant",{"f":"a|x| + b","a":2,"b":1,"lo":-5,"hi":5,"x":-3,"op":"f"}],
  ["en","signum function f(x) = sgn(x) for -4 ≤ x ≤ 4, f(2)","plant",{"f":"a·𝗌𝗀𝗇(x) + b","a":1,"b":0,"lo":-4,"hi":4,"x":2}],
  ["en","reciprocal function f(x) = 12/x for 1 ≤ x ≤ 12, find f(4)","plant",{"f":"a ÷ x + b","a":12,"b":0,"lo":1,"hi":12,"x":4}],
  ["en","constant function f(x) = 5, find f(3)","plant",{"f":"b","b":5,"x":3}],
  ["en","sum of functions: f(x) = 2x + 3 and g(x) = x, find (f + g)(4)","plant",{"f":"ax + b","a":2,"b":3,"op":"f + g","x":4}],
  ["en","product of functions f(x) = x + 2 and g(x) = x, (f × g)(3)","plant",{"f":"ax + b","a":1,"b":2,"op":"f × g","x":3}],
  ["en","quotient f ÷ g with f(x) = 3x + 6 and g(x) = x for 1 ≤ x ≤ 10, find (f ÷ g)(2)","plant",{"a":3,"b":6,"op":"f ÷ g","lo":1,"hi":10,"x":2}],
  ["en","difference of functions (f - g)(5) where f(x) = 4x + 1 and g(x) = x","plant",{"a":4,"b":1,"op":"f − g","x":5}],
  ["es","función valor absoluto f(x) = 3|x| + 2, halla f(-2)","plant",{"f":"a|x| + b","a":3,"b":2,"x":-2}],
  ["es","suma de funciones: f(x) = 2x + 1 y g(x) = x, halla (f + g)(3)","plant",{"a":2,"b":1,"op":"f + g","x":3}],
  ["hi","चिह्न फलन f(x) = sgn(x), f(-3) ज्ञात कीजिए","temp",{"f":"a·𝗌𝗀𝗇(x) + b","a":1,"b":0,"x":-3}],
  ["hi","फलनों का गुणनफल: f(x) = x + 4 और g(x) = x, (f × g)(2)","temp",{"a":1,"b":4,"op":"f × g","x":2}],
  ["te","వ్యుత్క్రమ ప్రమేయం f(x) = 8/x, f(2) కనుగొనండి","plant",{"f":"a ÷ x + b","a":8,"b":0,"x":2}],
  ["te","ప్రమేయాల వ్యత్యాసం: f(x) = 5x + 2, g(x) = x, (f - g)(3)","plant",{"a":5,"b":2,"op":"f − g","x":3}],
  ["ta","மாறிலிச் சார்பு f(x) = 7, f(4) காண்க","vending",{"f":"b","b":7,"x":4}],
  ["ta","சார்புகளின் வகுத்தல்: f(x) = 2x + 8, g(x) = x, (f ÷ g)(4)","vending",{"a":2,"b":8,"op":"f ÷ g","x":4}],
  ["kn","ಮಾಪಾಂಕ ಫಲನ f(x) = |x| + 1, f(-4) ಕಂಡುಹಿಡಿಯಿರಿ","temp",{"f":"a|x| + b","a":1,"b":1,"x":-4}],
  ["kn","ಫಲನಗಳ ಮೊತ್ತ: f(x) = 3x + 2, g(x) = x, (f + g)(2)","temp",{"a":3,"b":2,"op":"f + g","x":2}],
  ["en","key features of the graph of a ball height function f(x) = x² - 16: intercepts, increasing and decreasing intervals","ball",{"sh":"⌁"}],
  ["en","average rate of change of phone data f(x) = 2x² from week 0 to week 4","phone",{"sh":"Δ"}],
  ["en","skate ramp graph: shift the graph of |x| right by 3, f(x - 3) + 2","ramp",{"sh":"⇆","h":3}],
  ["en","story graph: walk to the shop, stop, walk back home","walk",{"sh":"📖"}],
  ["es","rasgos clave de la gráfica de la altura del balón","ball",{"sh":"⌁"}],
  ["es","tasa media de cambio de los datos del móvil","phone",{"sh":"Δ"}],
  ["es","rampa de patinaje: mover la gráfica a la derecha","ramp",{"sh":"⇆"}],
  ["es","gráfica de una historia: paseo a la tienda","walk",{"sh":"📖"}],
  ["hi","गेंद की ऊँचाई के फलन की मुख्य विशेषताएँ","ball",{"sh":"⌁"}],
  ["hi","फ़ोन डेटा की औसत परिवर्तन दर","phone",{"sh":"Δ"}],
  ["hi","स्केट ढलान: आलेख खिसकाना, रूपांतरण","ramp",{"sh":"⇆"}],
  ["hi","कहानी आलेख: दुकान तक सैर","walk",{"sh":"📖"}],
  ["te","బంతి ఎత్తు ప్రమేయం ముఖ్య లక్షణాలు","ball",{"sh":"⌁"}],
  ["te","ఫోన్ డేటా సగటు మార్పు రేటు","phone",{"sh":"Δ"}],
  ["te","స్కేట్ వాలు గ్రాఫ్ జరపడం","ramp",{"sh":"⇆"}],
  ["te","కథ గ్రాఫ్: దుకాణానికి నడక","walk",{"sh":"📖"}],
  ["ta","பந்தின் உயரம் சார்பின் முக்கியப் பண்புகள்","ball",{"sh":"⌁"}],
  ["ta","கைபேசித் தரவு சராசரி மாறுவீதம்","phone",{"sh":"Δ"}],
  ["ta","சறுக்குச் சரிவு வரைபடத்தை நகர்த்துதல்","ramp",{"sh":"⇆"}],
  ["ta","கதை வரைபடம்: கடைக்கு நடை","walk",{"sh":"📖"}],
  ["kn","ಚೆಂಡಿನ ಎತ್ತರ ಉತ್ಪನ್ನದ ಮುಖ್ಯ ಲಕ್ಷಣಗಳು","ball",{"sh":"⌁"}],
  ["kn","ಫೋನ್ ಡೇಟಾ ಸರಾಸರಿ ಬದಲಾವಣೆ ದರ","phone",{"sh":"Δ"}],
  ["kn","ಸ್ಕೇಟ್ ಇಳಿಜಾರು ನಕ್ಷೆ ಸರಿಸುವುದು","ramp",{"sh":"⇆"}],
  ["kn","ಕಥೆ ನಕ್ಷೆ: ಅಂಗಡಿಗೆ ನಡಿಗೆ","walk",{"sh":"📖"}]
],
i18n:{
 en:{
   "sw.days":"days","sw.in_taxi":"A taxi ride is {x} km (kilometres). The fare rule turns the distance into the price.","sw.in_temp":"A thermometer reads {x} °C. The rule turns it into °F, the other temperature scale.","sw.in_vending":"You put {x} into a vending machine. The rule says how many snacks come out.","sw.in_plant":"A plant is {x} days old. The rule gives its height in cm.","sw.in_ball":"We read the key points of a graph: where it crosses the axes, and its highest and lowest points.","sw.in_phone":"A phone uses more and more data each week. Its graph shows data used against weeks.","sw.in_ramp":"A skate ramp has a V shape. We can slide and stretch its graph.","sw.in_walk":"You walk to a shop, wait there, then walk home. The graph shows how far from home you are.","sw.in_def":"A rule turns each input into an output.","sw.idea":"A <b>function</b> is a rule machine: put in a number (the input x), get exactly one number out (the output). The <b>domain</b> is the inputs allowed; the <b>range</b> is the outputs you can get.","sw.help2":"√ means square root.","sw.help3":"⌊ ⌋ means round down to a whole number.","sw.help4":"|x| means x without its minus sign.","sw.help5":"sgn gives 1 for a positive x, −1 for a negative x and 0 for 0.","sw.walk1":"Walking away: {a} m (metres) each minute for {t} min, so {a} × {t} = <b>{d} m</b> from home. The graph <b>rises</b>.","sw.walk2":"At the shop for 5 min: the distance does not change, so the graph is <b>flat</b>. Walking back to minute {t2}: the graph <b>falls</b> to 0.","sw.walkTry":"Try it: change the speed a. The rising and falling pieces get steeper or gentler.","sw.put":"Put in x = {x}{ux}: f({x}) = {sub}<b>{y}{uy}</b>.","sw.op1":"Put in x = {x}: f({x}) {e1} {fx}. The board adds x: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.op2":"Put in x = {x}: f({x}) {e1} {fx}. The board subtracts x: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.op3":"Put in x = {x}: f({x}) {e1} {fx}. The board multiplies by x: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.op4":"Put in x = {x}: f({x}) {e1} {fx}. The board divides by x: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.out":"x = {x} is outside the domain ({dom}), so there is <b>no output</b>.","sw.outNeg":"This rule cannot take a negative number.","sw.out0":"You cannot divide by 0.","sw.kpZY":"Key points: it crosses the x-axis at {zs} and the y-axis at {yi}.","sw.kpZ":"Key points: it crosses the x-axis at {zs}.","sw.kpNY":"Key points: it crosses the x-axis at no point and the y-axis at {yi}.","sw.kpN":"Key points: it crosses the x-axis at no point.","sw.hl":"Highest value {mx}, lowest {mn}.","sw.none":"none","sw.aroc":"Average rate of change from x = {x0} to x = {x1}: ({f1} − {f0}) ÷ ({x1} − {x0p}) {e} <b>{ar}</b>. That is the slope of the line joining the two points.","sw.aroc0":"The input sits at the start of the domain, so there is no gap to measure a rate of change over. Move x further along.","sw.tr":"The dashed curve is the starting shape. The new graph {sl}, {ud} and {st}.","sw.slR":"slides {h} right","sw.slL":"slides {h} left","sw.sl0":"slides 0 sideways","sw.up":"moves up {b}","sw.down":"moves down {b}","sw.st1":"is not stretched","sw.stN":"is stretched {a} times taller","sw.g0o":"The new graph combines f and x.","sw.g0":"The graph is {shape}.","sw.sh0":"a straight line","sw.sh1":"a U shape (two inputs can share one output)","sw.sh2":"a curve that grows more and more slowly","sw.sh3":"a staircase that jumps in whole steps","sw.sh4":"a V shape","sw.sh5":"three flat pieces with jumps at 0","sw.sh6":"a curve with no point at x = 0","sw.sh7":"a flat line: every input gives {b}","sw.just":"just {b}","sw.dr":"Domain: {dom}. Range: {rng}.","sw.drInf":"Domain: {dom}. Range: {rng} (∞ means it goes on forever).","sw.try0":"Try it: slide the input x. The output on the graph moves with it.","sw.try1":"Try it: change b. The graph moves up or down, and the crossing points move too.","sw.try2":"Try it: move x further along. The rate of change changes on a curve, but not on a straight line.","sw.try3":"Try it: move the shift h. The whole graph slides left or right.",
  "g1":"Rates of change from a table: take equal steps in x and work out the average rate Δy ÷ Δx on each step. If the rates keep increasing, the graph is concave up (it bends upward, like x²); if they keep decreasing, it is concave down; equal rates mean a straight line.","qc":"x = 0, 1, 2, 3 gives y = {y}. Find the average rate of change on each step. Is the graph concave up, concave down or a straight line?","sc1":"Average rates on each step (Δx = 1): {d}","sc.up":"The rates increase","sc.down":"The rates decrease","sc.lin":"The rates are equal","ac.up":"concave up","ac.down":"concave down","ac.lin":"a straight line (linear)",
  "p.op":"combine with g(x) = x",
  "t1o":"Input {x} → f({x}) = {fx} and g({x}) = {x} → {h}({x}) = {hy}.",
  "t2s":"Domain (allowed inputs): {dom}. Range (outputs you can get): {rng}.",
  "t3.abs":"Modulus function: |x| = x when x ≥ 0 and −x when x < 0, so the graph is a V with its corner at (0, {b}). The inputs x and −x give the same output.",
  "t3.sgn":"Signum function: 𝗌𝗀𝗇(x) = 1 for x > 0, 0 at x = 0 and −1 for x < 0. Here the only outputs are {s2}, {b} and {s3}: the graph jumps at 0.",
  "t3.rat":"Rational (reciprocal) function: {a} ÷ x is not defined at x = 0, so 0 is left out of the domain. Near 0 the outputs shoot off towards ±∞; far from 0 they settle near {b}.",
  "t3.con":"Constant function: every input gives the same output {b}, so the graph is a flat line and the range is one number. The identity function f(x) = x is ax + b with a = 1, b = 0.",
  "t5.op":"Algebra of functions: {h}(x) = f(x) {ob} g(x). With g(x) = x this gives {h}(x) = {full}.",
  "t6.op":"The domain of f + g, f − g and f × g is where both f and g are defined: {dom}.",
  "t6.div":"For f ÷ g we also need g(x) ≠ 0, so x = 0 is left out of the domain: {dom}.",
  "q1n":"On the board: f(x) = {rule} with domain {dom}. Find f({x}) and the range.",
  "q1o":"On the board: f(x) = {rule}, g(x) = x, domain {dom}. Find {h}({x}) and the range of {h}.",
  "q5":"f(x) = {f} and g(x) = {g}. Find (f + g)({k}), (f − g)({k}), (f × g)({k}) and (f ÷ g)({k}).",
  "q6":"Find |{u}|, 𝗌𝗀𝗇({u}), 𝗌𝗀𝗇(0), ⌊{v}⌋ and ⌊{w}⌋.",
  "q7":"Find the domain and the range of f(x) = {a} ÷ ({d}).",
  "s7a":"The denominator {d} cannot be 0, so x ≠ {c}.",
  "s7b":"A fraction whose top is not 0 is never 0, and it takes every other real value.",
  "a7":"domain ℝ − ｛{c}｝, range ℝ − ｛0｝",
  "name":"Functions, Domain & Range",
  "fsub":"domain = the inputs allowed · range = the outputs you get",
  "idea":"A function is a rule that gives exactly one output for every allowed input.",
  "p.f":"rule f(x)","p.a":"number a","p.b":"number b","p.x":"input x","p.lo":"domain starts at","p.hi":"domain ends at",
  "ex.taxi":"🚕 Taxi fare","ex.temp":"🌡️ °C → °F conversion","ex.vending":"🥤 Vending machine","ex.plant":"🌱 Plant growth",
  "taxi.x":"distance","taxi.y":"fare","temp.x":"reading in °C","temp.y":"reading in °F","vending.x":"money put in","vending.y":"snacks out","plant.x":"age","plant.y":"height",
  "u.day":"days","v.rule":"rule",
  "t1":"Input {x} → rule f(x) = {rule} → output f({x}) = {y}.",
  "t1x":"x = {x} is outside the domain {d0} ≤ x ≤ {d1}, so f({x}) is not defined here.",
  "t2":"Domain (allowed inputs): {d0} ≤ x ≤ {d1}. Range (outputs you can get): {r0} ≤ f(x) ≤ {r1}.",
  "t3.lin":"Ask: which input gives {Y}? Undo the rule: x = ({Y} − {b}) ÷ {a} = {X}.",
  "t3.sq":"x² is never negative, so f(−2) = f(2): two inputs may share one output, and it is still a function.",
  "t3.rt":"√x needs x ≥ 0, so a negative input can never be in the domain. The outputs grow more and more slowly.",
  "t3.st":"The output jumps in whole steps: every input from {lo} up to just below {hi} gives {s}.",
  "t4.taxi":"Each distance gives exactly one fare: one input, one output. That is what makes it a function.",
  "t4.temp":"°F = 1.8 × °C + 32 is a function used every day; at −40 both scales show the same number.",
  "t4.vending":"A vending machine is a real function machine: the same money in always gives the same snacks out.",
  "t4.plant":"Each age gives one height. Growth slows as the plant gets older, so a curve fits better than a straight line.",
  "q1":"On the board: f(x) = {rule} with domain {d0} ≤ x ≤ {d1}. Find f({x}) and the range.",
  "a1x":"f({x}) is not defined: {x} is outside the domain",
  "q2":"f(x) = {f}. Find f({p}) and f({q}).",
  "q3":"What is the domain of f(x) = √(x − {k})?",
  "s3a":"The number under √ cannot be negative: x − {k} ≥ 0",
  "q4":"f(x) = x² + {c} for −{m} ≤ x ≤ {n}. Find the range.",
  "s4a":"Smallest output at x = 0: f(0) = {c}",
  "s4b":"Largest output at the end farthest from 0: f({n}) = {n}² + {c} = {t}",
  "c.dom":"domain","c.rng":"range","c.no":"not defined","c.in":"input","c.out":"output",
  "p.sh":"show","p.h":"horizontal shift h",
  "ex.ball":"⚽ Ball height: key features","ex.phone":"📱 Phone data: average rate of change","ex.ramp":"🛹 Skate ramp: moving a graph","ex.walk":"🚶 Walk to the shop: a story graph",
  "ball.x":"time","ball.y":"height","phone.x":"week","phone.y":"data used","ramp.x":"position","ramp.y":"height","walk.x":"minute","walk.y":"distance from home",
  "t4.ball":"Key features tell the story of a graph: where it crosses the axes, where it is highest or lowest, and where it rises or falls.",
  "t4.phone":"Average rate of change = change in output ÷ change in input: the slope of the line joining two points on the curve.",
  "t4.ramp":"Moving a graph: f(x) + k lifts it, f(x − h) slides it right, a·f(x) stretches it, −f(x) flips it over the x-axis.",
  "t4.walk":"A story graph: walking away (rising), standing still (flat) and walking back (falling). Straight pieces mean steady speeds.",
  "none":"none","v.zeros":"x-intercepts (zeros)","v.yint":"y-intercept","v.max":"highest value","v.min":"lowest value","v.sym":"symmetry","sym.e":"even: f(−x) = f(x)","sym.o":"odd: f(−x) = −f(x)","sym.n":"neither even nor odd",
  "v.aroc":"average rate of change from {a} to {b}","v.tr":"transformed graph","v.story":"story","story.sum":"walks {d} m in {t} min, stops 5 min, walks back",
  "k1":"Increasing on {inc}; decreasing on {dec}.","k2":"Zeros (x-intercepts): {z}; y-intercept: {yi}; highest value {mx}, lowest value {mn} on this domain.",
  "k3e":"Even function: the graph is symmetric about the y-axis, f(−x) = f(x).","k3o":"Odd function: the graph is symmetric about the origin, f(−x) = −f(x).","k3n":"This rule is neither even nor odd here.",
  "r1":"Average rate of change from x = {a0} to x = {a1}: (f({a1}) − f({a0})) ÷ ({a1} − {a0}) = ({f1} − {f0}) ÷ ({a1} − {a0}) = {m}.","r2":"It is the slope of the secant line through the two points; for a straight line it is the same everywhere, for a curve it changes.",
  "x1r":"f(x − {h}) slides the graph {h} units to the right.","x1l":"f(x + {h}) slides the graph {h} units to the left.","x10":"h = 0: no sideways shift. Move h to slide the graph left or right.",
  "x2":"+ {k} moves it up or down by {k}; the factor {s} stretches it vertically (above 1) or squashes it (below 1).","x3":"The dashed curve is the parent f₀(x); every point moves by the same rule.",
  "w1":"Increasing from 0 to {t1} min (walking away at {v} m per min), constant from {t1} to {t2} min (at the shop, {d} m from home), decreasing from {t2} to {t3} min (walking back).","w2":"Ask: sketch the graph for running back instead of walking. Which piece gets steeper?",
  "c.sh1":"key features","c.sh2":"average rate of change","c.sh3":"transformations of a graph","c.sh4":"story graph","c.max":"max","c.min":"min","c.slope":"slope {m}",
  "c.walk1":"walking","c.walk2":"at the shop","c.walk3":"walking back","c.tmin":"time (minutes)","c.dist":"distance from home (m)","c.inc":"increasing","c.dec":"decreasing","c.speed":"walking: {v} m per minute",
  "q8":"Find the average rate of change of f(x) = {a}x² from x = {p} to x = {q}.",
  "q9":"How is g(x) = {a}f(x {h}) {k} obtained from the graph of f(x)? Where does the point (0, 0) of f move?","s9r":"x − {h}: shift right by {h}","s9l":"x + {h}: shift left by {h}","s9u":"+ {k}: shift up by {k}","s9d":"− {k}: shift down by {k}","s9s":"× {a}: stretch vertically by {a}","s9n":"no vertical stretch",
  "q10":"Asha walks to a shop at {v} m per minute for {t} minutes, waits 5 minutes, then walks home at the same speed. Describe the distance–time graph.","s10a":"After {t} min she is {d} m from home","s10b":"Increasing 0–{t} min, constant {t}–{t2} min, decreasing {t2}–{t3} min","a10":"rise to {d} m, flat, then back to 0"
 },
 es:{
   "sw.days":"días","sw.in_taxi":"Un viaje en taxi es de {x} km (kilómetros). La regla de la tarifa convierte la distancia en el precio.","sw.in_temp":"Un termómetro marca {x} °C. La regla lo convierte en °F, la otra escala de temperatura.","sw.in_vending":"Metes {x} en una máquina expendedora. La regla dice cuántos aperitivos salen.","sw.in_plant":"Una planta tiene {x} días. La regla da su altura en cm.","sw.in_ball":"Leemos los puntos clave de una gráfica: dónde corta los ejes y sus puntos más alto y más bajo.","sw.in_phone":"Un teléfono usa cada vez más datos cada semana. Su gráfica muestra los datos usados frente a las semanas.","sw.in_ramp":"Una rampa de skate tiene forma de V. Podemos deslizar y estirar su gráfica.","sw.in_walk":"Caminas hasta una tienda, esperas allí y vuelves a casa caminando. La gráfica muestra a qué distancia de casa estás.","sw.in_def":"Una regla convierte cada entrada en una salida.","sw.idea":"Una <b>función</b> es una máquina de reglas: metes un número (la entrada x) y sale exactamente un número (la salida). El <b>dominio</b> son las entradas permitidas; el <b>recorrido</b> son las salidas que puedes obtener.","sw.help2":"√ significa raíz cuadrada.","sw.help3":"⌊ ⌋ significa redondear hacia abajo a un número entero.","sw.help4":"|x| significa x sin su signo menos.","sw.help5":"sgn da 1 para una x positiva, −1 para una x negativa y 0 para 0.","sw.walk1":"Al alejarte: {a} m (metros) cada minuto durante {t} min, así que {a} × {t} = <b>{d} m</b> desde casa. La gráfica <b>sube</b>.","sw.walk2":"En la tienda durante 5 min: la distancia no cambia, así que la gráfica es <b>plana</b>. Al volver, hasta el minuto {t2}: la gráfica <b>baja</b> hasta 0.","sw.walkTry":"Pruébalo: cambia la rapidez a. Los tramos que suben y bajan se vuelven más empinados o más suaves.","sw.put":"Mete x = {x}{ux}: f({x}) = {sub}<b>{y}{uy}</b>.","sw.op1":"Mete x = {x}: f({x}) {e1} {fx}. La pizarra suma x: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.op2":"Mete x = {x}: f({x}) {e1} {fx}. La pizarra resta x: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.op3":"Mete x = {x}: f({x}) {e1} {fx}. La pizarra multiplica por x: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.op4":"Mete x = {x}: f({x}) {e1} {fx}. La pizarra divide entre x: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.out":"x = {x} está fuera del dominio ({dom}), así que <b>no hay salida</b>.","sw.outNeg":"Esta regla no admite un número negativo.","sw.out0":"No se puede dividir entre 0.","sw.kpZY":"Puntos clave: corta el eje x en {zs} y el eje y en {yi}.","sw.kpZ":"Puntos clave: corta el eje x en {zs}.","sw.kpNY":"Puntos clave: no corta el eje x en ningún punto, y corta el eje y en {yi}.","sw.kpN":"Puntos clave: no corta el eje x en ningún punto.","sw.hl":"Valor más alto: {mx}; más bajo: {mn}.","sw.none":"ninguno","sw.aroc":"Tasa media de cambio de x = {x0} a x = {x1}: ({f1} − {f0}) ÷ ({x1} − {x0p}) {e} <b>{ar}</b>. Es la pendiente de la recta que une los dos puntos.","sw.aroc0":"La entrada está al principio del dominio, así que no hay tramo sobre el que medir una tasa de cambio. Mueve x más adelante.","sw.tr":"La curva discontinua es la forma inicial. La nueva gráfica {sl}, {ud} y {st}.","sw.slR":"se desliza {h} a la derecha","sw.slL":"se desliza {h} a la izquierda","sw.sl0":"se desliza 0 hacia los lados","sw.up":"sube {b}","sw.down":"baja {b}","sw.st1":"no se estira","sw.stN":"se estira {a} veces más alta","sw.g0o":"La nueva gráfica combina f y x.","sw.g0":"La gráfica es {shape}.","sw.sh0":"una recta","sw.sh1":"una forma de U (dos entradas pueden compartir una salida)","sw.sh2":"una curva que crece cada vez más despacio","sw.sh3":"una escalera que salta de entero en entero","sw.sh4":"una forma de V","sw.sh5":"tres tramos planos con saltos en 0","sw.sh6":"una curva sin punto en x = 0","sw.sh7":"una recta horizontal: cada entrada da {b}","sw.just":"solo {b}","sw.dr":"Dominio: {dom}. Recorrido: {rng}.","sw.drInf":"Dominio: {dom}. Recorrido: {rng} (∞ significa que sigue para siempre).","sw.try0":"Pruébalo: desliza la entrada x. La salida en la gráfica se mueve con ella.","sw.try1":"Pruébalo: cambia b. La gráfica sube o baja, y los puntos de corte también se mueven.","sw.try2":"Pruébalo: mueve x más adelante. La tasa de cambio cambia en una curva, pero no en una recta.","sw.try3":"Pruébalo: mueve el desplazamiento h. Toda la gráfica se desliza a la izquierda o a la derecha.",
  "g1":"Tasas de cambio a partir de una tabla: toma pasos iguales en x y calcula la tasa media Δy ÷ Δx en cada paso. Si las tasas aumentan, la gráfica es cóncava hacia arriba (se curva hacia arriba, como x²); si disminuyen, es cóncava hacia abajo; tasas iguales indican una recta.","qc":"x = 0, 1, 2, 3 da y = {y}. Halla la tasa media de cambio en cada paso. ¿La gráfica es cóncava hacia arriba, cóncava hacia abajo o una recta?","sc1":"Tasas medias en cada paso (Δx = 1): {d}","sc.up":"Las tasas aumentan","sc.down":"Las tasas disminuyen","sc.lin":"Las tasas son iguales","ac.up":"cóncava hacia arriba","ac.down":"cóncava hacia abajo","ac.lin":"una recta (lineal)",
  "p.op":"combinar con g(x) = x",
  "t1o":"Entrada {x} → f({x}) = {fx} y g({x}) = {x} → {h}({x}) = {hy}.",
  "t2s":"Dominio (entradas permitidas): {dom}. Recorrido (salidas posibles): {rng}.",
  "t3.abs":"Función valor absoluto: |x| = x si x ≥ 0 y −x si x < 0, así que la gráfica es una V con el vértice en (0, {b}). Las entradas x y −x dan la misma salida.",
  "t3.sgn":"Función signo: 𝗌𝗀𝗇(x) = 1 si x > 0, 0 en x = 0 y −1 si x < 0. Aquí las únicas salidas son {s2}, {b} y {s3}: la gráfica salta en 0.",
  "t3.rat":"Función racional (recíproca): {a} ÷ x no está definida en x = 0, así que 0 queda fuera del dominio. Cerca de 0 las salidas se disparan hacia ±∞; lejos de 0 se acercan a {b}.",
  "t3.con":"Función constante: toda entrada da la misma salida {b}, así que la gráfica es una recta horizontal y el recorrido es un solo número. La función identidad f(x) = x es ax + b con a = 1, b = 0.",
  "t5.op":"Álgebra de funciones: {h}(x) = f(x) {ob} g(x). Con g(x) = x queda {h}(x) = {full}.",
  "t6.op":"El dominio de f + g, f − g y f × g es donde f y g están definidas a la vez: {dom}.",
  "t6.div":"Para f ÷ g además hace falta g(x) ≠ 0, así que x = 0 queda fuera del dominio: {dom}.",
  "q1n":"En la pizarra: f(x) = {rule} con dominio {dom}. Halla f({x}) y el recorrido.",
  "q1o":"En la pizarra: f(x) = {rule}, g(x) = x, dominio {dom}. Halla {h}({x}) y el recorrido de {h}.",
  "q5":"f(x) = {f} y g(x) = {g}. Halla (f + g)({k}), (f − g)({k}), (f × g)({k}) y (f ÷ g)({k}).",
  "q6":"Halla |{u}|, 𝗌𝗀𝗇({u}), 𝗌𝗀𝗇(0), ⌊{v}⌋ y ⌊{w}⌋.",
  "q7":"Halla el dominio y el recorrido de f(x) = {a} ÷ ({d}).",
  "s7a":"El denominador {d} no puede ser 0, así que x ≠ {c}.",
  "s7b":"Una fracción con numerador distinto de 0 nunca vale 0, y toma todos los demás valores reales.",
  "a7":"dominio ℝ − ｛{c}｝, recorrido ℝ − ｛0｝",
  "name":"Funciones, dominio y recorrido",
  "fsub":"dominio = entradas permitidas · recorrido = salidas que se obtienen",
  "idea":"Una función es una regla que da exactamente una salida para cada entrada permitida.",
  "p.f":"regla f(x)","p.a":"número a","p.b":"número b","p.x":"entrada x","p.lo":"el dominio empieza en","p.hi":"el dominio termina en",
  "ex.taxi":"🚕 Tarifa de taxi","ex.temp":"🌡️ Conversión °C → °F","ex.vending":"🥤 Máquina expendedora","ex.plant":"🌱 Crecimiento de una planta",
  "taxi.x":"distancia","taxi.y":"tarifa","temp.x":"lectura en °C","temp.y":"lectura en °F","vending.x":"dinero introducido","vending.y":"golosinas que salen","plant.x":"edad","plant.y":"altura",
  "u.day":"días","v.rule":"regla",
  "t1":"Entrada {x} → regla f(x) = {rule} → salida f({x}) = {y}.",
  "t1x":"x = {x} está fuera del dominio {d0} ≤ x ≤ {d1}, así que f({x}) no está definida aquí.",
  "t2":"Dominio (entradas permitidas): {d0} ≤ x ≤ {d1}. Recorrido (salidas posibles): {r0} ≤ f(x) ≤ {r1}.",
  "t3.lin":"Pregunta: ¿qué entrada da {Y}? Deshaz la regla: x = ({Y} − {b}) ÷ {a} = {X}.",
  "t3.sq":"x² nunca es negativo, así que f(−2) = f(2): dos entradas pueden compartir una salida y sigue siendo función.",
  "t3.rt":"√x necesita x ≥ 0, así que una entrada negativa nunca está en el dominio. Las salidas crecen cada vez más despacio.",
  "t3.st":"La salida salta en pasos enteros: toda entrada desde {lo} hasta justo antes de {hi} da {s}.",
  "t4.taxi":"Cada distancia da exactamente una tarifa: una entrada, una salida. Eso la convierte en función.",
  "t4.temp":"°F = 1.8 × °C + 32 es una función de uso diario; a −40 las dos escalas marcan el mismo número.",
  "t4.vending":"Una máquina expendedora es una verdadera máquina de funciones: el mismo dinero siempre da las mismas golosinas.",
  "t4.plant":"Cada edad da una altura. El crecimiento se frena con la edad, por eso una curva encaja mejor que una recta.",
  "q1":"En la pizarra: f(x) = {rule} con dominio {d0} ≤ x ≤ {d1}. Halla f({x}) y el recorrido.",
  "a1x":"f({x}) no está definida: {x} está fuera del dominio",
  "q2":"f(x) = {f}. Halla f({p}) y f({q}).",
  "q3":"¿Cuál es el dominio de f(x) = √(x − {k})?",
  "s3a":"El número bajo √ no puede ser negativo: x − {k} ≥ 0",
  "q4":"f(x) = x² + {c} para −{m} ≤ x ≤ {n}. Halla el recorrido.",
  "s4a":"Salida mínima en x = 0: f(0) = {c}",
  "s4b":"Salida máxima en el extremo más lejano de 0: f({n}) = {n}² + {c} = {t}",
  "c.dom":"dominio","c.rng":"recorrido","c.no":"no definida","c.in":"entrada","c.out":"salida",
  "p.sh":"mostrar","p.h":"desplazamiento horizontal h",
  "ex.ball":"⚽ Altura de un balón: rasgos clave","ex.phone":"📱 Datos del móvil: tasa media de cambio","ex.ramp":"🛹 Rampa de patinaje: mover una gráfica","ex.walk":"🚶 Paseo a la tienda: gráfica de una historia",
  "ball.x":"tiempo","ball.y":"altura","phone.x":"semana","phone.y":"datos usados","ramp.x":"posición","ramp.y":"altura","walk.x":"minuto","walk.y":"distancia a casa",
  "t4.ball":"Los rasgos clave cuentan la historia de una gráfica: dónde corta los ejes, dónde es más alta o más baja y dónde sube o baja.",
  "t4.phone":"Tasa media de cambio = cambio de la salida ÷ cambio de la entrada: la pendiente de la recta que une dos puntos de la curva.",
  "t4.ramp":"Mover una gráfica: f(x) + k la sube, f(x − h) la corre a la derecha, a·f(x) la estira, −f(x) la refleja en el eje x.",
  "t4.walk":"Gráfica de una historia: alejarse (sube), quedarse quieto (plana) y volver (baja). Los tramos rectos son velocidades constantes.",
  "none":"ninguno","v.zeros":"cortes con el eje x (ceros)","v.yint":"corte con el eje y","v.max":"valor más alto","v.min":"valor más bajo","v.sym":"simetría","sym.e":"par: f(−x) = f(x)","sym.o":"impar: f(−x) = −f(x)","sym.n":"ni par ni impar",
  "v.aroc":"tasa media de cambio de {a} a {b}","v.tr":"gráfica transformada","v.story":"historia","story.sum":"camina {d} m en {t} minutos, se para 5 minutos y vuelve",
  "k1":"Creciente en {inc}; decreciente en {dec}.","k2":"Ceros (cortes con el eje x): {z}; corte con el eje y: {yi}; valor más alto {mx} y más bajo {mn} en este dominio.",
  "k3e":"Función par: la gráfica es simétrica respecto al eje y, f(−x) = f(x).","k3o":"Función impar: la gráfica es simétrica respecto al origen, f(−x) = −f(x).","k3n":"Aquí la regla no es par ni impar.",
  "r1":"Tasa media de cambio de x = {a0} a x = {a1}: (f({a1}) − f({a0})) ÷ ({a1} − {a0}) = ({f1} − {f0}) ÷ ({a1} − {a0}) = {m}.","r2":"Es la pendiente de la recta secante por los dos puntos; en una recta es igual en todas partes, en una curva cambia.",
  "x1r":"f(x − {h}) corre la gráfica {h} unidades a la derecha.","x1l":"f(x + {h}) corre la gráfica {h} unidades a la izquierda.","x10":"h = 0: sin desplazamiento lateral. Mueve h para correr la gráfica.",
  "x2":"+ {k} la sube o la baja {k}; el factor {s} la estira verticalmente (mayor que 1) o la aplasta (menor que 1).","x3":"La curva discontinua es la madre f₀(x); cada punto se mueve con la misma regla.",
  "w1":"Creciente de 0 a {t1} minutos (se aleja a {v} m por minuto), constante de {t1} a {t2} minutos (en la tienda, a {d} m de casa), decreciente de {t2} a {t3} minutos (vuelve).","w2":"Pregunta: dibuja la gráfica si vuelve corriendo. ¿Qué tramo se hace más empinado?",
  "c.sh1":"rasgos clave","c.sh2":"tasa media de cambio","c.sh3":"transformaciones de una gráfica","c.sh4":"gráfica de una historia","c.max":"máx","c.min":"mín","c.slope":"pendiente {m}",
  "c.walk1":"caminando","c.walk2":"en la tienda","c.walk3":"volviendo","c.tmin":"tiempo (minutos)","c.dist":"distancia a casa (m)","c.inc":"creciente","c.dec":"decreciente","c.speed":"caminando: {v} m por minuto",
  "q8":"Halla la tasa media de cambio de f(x) = {a}x² de x = {p} a x = {q}.",
  "q9":"¿Cómo se obtiene g(x) = {a}f(x {h}) {k} a partir de la gráfica de f(x)? ¿Adónde va el punto (0, 0) de f?","s9r":"x − {h}: corre a la derecha {h}","s9l":"x + {h}: corre a la izquierda {h}","s9u":"+ {k}: sube {k}","s9d":"− {k}: baja {k}","s9s":"× {a}: estira verticalmente por {a}","s9n":"sin estiramiento vertical",
  "q10":"Asha camina a una tienda a {v} m por minuto durante {t} minutos, espera 5 minutos y vuelve a la misma velocidad. Describe la gráfica distancia–tiempo.","s10a":"A los {t} minutos está a {d} m de casa","s10b":"Creciente 0–{t} minutos, constante {t}–{t2} minutos, decreciente {t2}–{t3} minutos","a10":"sube hasta {d} m, se mantiene y vuelve a 0"
 },
 hi:{
   "sw.days":"दिन","sw.in_taxi":"एक टैक्सी यात्रा {x} km (किलोमीटर) की है। किराए का नियम दूरी को कीमत में बदलता है।","sw.in_temp":"थर्मामीटर {x} °C दिखाता है। नियम इसे °F में बदलता है, जो तापमान का दूसरा पैमाना है।","sw.in_vending":"तुम वेंडिंग मशीन में {x} डालते हो। नियम बताता है कि कितने स्नैक्स निकलेंगे।","sw.in_plant":"एक पौधा {x} दिन पुराना है। नियम उसकी ऊँचाई cm में बताता है।","sw.in_ball":"हम ग्राफ़ के मुख्य बिंदु पढ़ते हैं: वह अक्षों को कहाँ काटता है, और उसके सबसे ऊँचे और सबसे नीचे के बिंदु।","sw.in_phone":"एक फ़ोन हर हफ़्ते और ज़्यादा डेटा इस्तेमाल करता है। उसका ग्राफ़ हफ़्तों के सामने इस्तेमाल हुआ डेटा दिखाता है।","sw.in_ramp":"एक स्केट रैंप का आकार V जैसा है। हम उसके ग्राफ़ को खिसका और खींच सकते हैं।","sw.in_walk":"तुम दुकान तक पैदल जाते हो, वहाँ रुकते हो, फिर पैदल घर लौटते हो। ग्राफ़ दिखाता है कि तुम घर से कितनी दूर हो।","sw.in_def":"एक नियम हर निवेश को एक निर्गत में बदलता है।","sw.idea":"<b>फलन</b> एक नियम-मशीन है: एक संख्या डालो (निवेश x), ठीक एक संख्या बाहर पाओ (निर्गत)। <b>प्रांत</b> अनुमत निवेश हैं; <b>परिसर</b> वे निर्गत हैं जो मिल सकते हैं।","sw.help2":"√ का मतलब वर्गमूल है।","sw.help3":"⌊ ⌋ का मतलब नीचे की ओर पूर्ण संख्या तक पूर्णांकन है।","sw.help4":"|x| का मतलब ऋण चिह्न के बिना x है।","sw.help5":"sgn धनात्मक x के लिए 1, ऋणात्मक x के लिए −1 और 0 के लिए 0 देता है।","sw.walk1":"दूर जाते हुए: हर मिनट {a} m (मीटर), {t} min तक, तो {a} × {t} = घर से <b>{d} m</b>। ग्राफ़ <b>ऊपर चढ़ता</b> है।","sw.walk2":"दुकान पर 5 min: दूरी नहीं बदलती, इसलिए ग्राफ़ <b>सपाट</b> है। मिनट {t2} तक लौटते हुए: ग्राफ़ <b>गिरकर</b> 0 पर आता है।","sw.walkTry":"करके देखो: चाल a बदलो। चढ़ते और गिरते हिस्से ज़्यादा खड़े या ज़्यादा ढलवाँ हो जाते हैं।","sw.put":"x = {x}{ux} डालो: f({x}) = {sub}<b>{y}{uy}</b>।","sw.op1":"x = {x} डालो: f({x}) {e1} {fx}। बोर्ड उसमें x जोड़ता है: {hn}({x}) {e2} <b>{y}{uy}</b>।","sw.op2":"x = {x} डालो: f({x}) {e1} {fx}। बोर्ड उसमें से x घटाता है: {hn}({x}) {e2} <b>{y}{uy}</b>।","sw.op3":"x = {x} डालो: f({x}) {e1} {fx}। बोर्ड उसे x से गुणा करता है: {hn}({x}) {e2} <b>{y}{uy}</b>।","sw.op4":"x = {x} डालो: f({x}) {e1} {fx}। बोर्ड उसे x से भाग देता है: {hn}({x}) {e2} <b>{y}{uy}</b>।","sw.out":"x = {x} प्रांत ({dom}) से बाहर है, इसलिए <b>कोई निर्गत नहीं</b>।","sw.outNeg":"यह नियम ऋणात्मक संख्या नहीं ले सकता।","sw.out0":"0 से भाग नहीं दिया जा सकता।","sw.kpZY":"मुख्य बिंदु: यह x-अक्ष को {zs} पर और y-अक्ष को {yi} पर काटता है।","sw.kpZ":"मुख्य बिंदु: यह x-अक्ष को {zs} पर काटता है।","sw.kpNY":"मुख्य बिंदु: यह x-अक्ष को कहीं नहीं काटता, और y-अक्ष को {yi} पर काटता है।","sw.kpN":"मुख्य बिंदु: यह x-अक्ष को कहीं नहीं काटता।","sw.hl":"सबसे बड़ा मान: {mx}, सबसे छोटा: {mn}।","sw.none":"कोई नहीं","sw.aroc":"x = {x0} से x = {x1} तक परिवर्तन की औसत दर: ({f1} − {f0}) ÷ ({x1} − {x0p}) {e} <b>{ar}</b>। यह दोनों बिंदुओं को जोड़ने वाली रेखा की ढलान है।","sw.aroc0":"निवेश प्रांत की शुरुआत पर है, इसलिए परिवर्तन की दर नापने के लिए कोई अंतराल नहीं है। x को आगे खिसकाओ।","sw.tr":"डैश वाला वक्र शुरुआती आकार है। नया ग्राफ़ {sl}, {ud} और {st}।","sw.slR":"{h} दाईं ओर खिसकता है","sw.slL":"{h} बाईं ओर खिसकता है","sw.sl0":"बगल में 0 खिसकता है","sw.up":"{b} ऊपर जाता है","sw.down":"{b} नीचे जाता है","sw.st1":"खिंचता नहीं है","sw.stN":"{a} गुना लंबा खिंच जाता है","sw.g0o":"नया ग्राफ़ f और x को जोड़ता है।","sw.g0":"ग्राफ़ {shape} है।","sw.sh0":"एक सीधी रेखा","sw.sh1":"U आकार का (दो निवेशों का एक ही निर्गत हो सकता है)","sw.sh2":"एक वक्र जो धीरे-धीरे और धीमा बढ़ता है","sw.sh3":"एक सीढ़ी जो पूरे-पूरे कदमों में उछलती है","sw.sh4":"V आकार का","sw.sh5":"तीन सपाट टुकड़े, जिनमें 0 पर उछाल है","sw.sh6":"एक वक्र जिसका x = 0 पर कोई बिंदु नहीं","sw.sh7":"एक सपाट रेखा: हर निवेश {b} देता है","sw.just":"सिर्फ़ {b}","sw.dr":"प्रांत: {dom}। परिसर: {rng}।","sw.drInf":"प्रांत: {dom}। परिसर: {rng} (∞ का मतलब है कि यह हमेशा चलता रहता है)।","sw.try0":"करके देखो: निवेश x खिसकाओ। ग्राफ़ पर निर्गत भी साथ में चलता है।","sw.try1":"करके देखो: b बदलो। ग्राफ़ ऊपर या नीचे जाता है, और कटान बिंदु भी खिसकते हैं।","sw.try2":"करके देखो: x को और आगे खिसकाओ। वक्र पर परिवर्तन की दर बदलती है, पर सीधी रेखा पर नहीं।","sw.try3":"करके देखो: खिसकाव h बदलो। पूरा ग्राफ़ बाएँ या दाएँ खिसकता है।",
  "g1":"सारणी से परिवर्तन की दर: x में बराबर कदम लें और हर कदम पर औसत दर Δy ÷ Δx निकालें। यदि दरें बढ़ती जाएँ तो ग्राफ़ ऊपर की ओर अवतल है (x² की तरह ऊपर मुड़ता है); घटती जाएँ तो नीचे की ओर अवतल; बराबर दरें यानी सीधी रेखा।","qc":"x = 0, 1, 2, 3 पर y = {y} है। हर कदम पर परिवर्तन की औसत दर ज्ञात कीजिए। ग्राफ़ ऊपर की ओर अवतल है, नीचे की ओर अवतल है या सीधी रेखा?","sc1":"हर कदम पर औसत दरें (Δx = 1): {d}","sc.up":"दरें बढ़ रही हैं","sc.down":"दरें घट रही हैं","sc.lin":"दरें बराबर हैं","ac.up":"ऊपर की ओर अवतल","ac.down":"नीचे की ओर अवतल","ac.lin":"सीधी रेखा (रैखिक)",
  "p.op":"g(x) = x के साथ संक्रिया",
  "t1o":"निवेश {x} → f({x}) = {fx} और g({x}) = {x} → {h}({x}) = {hy}।",
  "t2s":"प्रांत (अनुमत निवेश): {dom}। परिसर (मिलने वाले निर्गत): {rng}।",
  "t3.abs":"मापांक फलन: x ≥ 0 हो तो |x| = x और x < 0 हो तो −x, इसलिए आलेख V आकार का है जिसका कोना (0, {b}) पर है। निवेश x और −x एक ही निर्गत देते हैं।",
  "t3.sgn":"चिह्न फलन: x > 0 पर 𝗌𝗀𝗇(x) = 1, x = 0 पर 0 और x < 0 पर −1। यहाँ निर्गत केवल {s2}, {b} और {s3} हैं: आलेख 0 पर कूदता है।",
  "t3.rat":"परिमेय (व्युत्क्रम) फलन: {a} ÷ x, x = 0 पर परिभाषित नहीं है, इसलिए 0 प्रांत से बाहर है। 0 के पास निर्गत ±∞ की ओर भागते हैं; 0 से दूर वे {b} के पास आ जाते हैं।",
  "t3.con":"अचर फलन: हर निवेश का निर्गत एक ही {b} है, इसलिए आलेख एक क्षैतिज रेखा है और परिसर में केवल एक संख्या है। तत्समक फलन f(x) = x, ax + b में a = 1, b = 0 है।",
  "t5.op":"फलनों का बीजगणित: {h}(x) = f(x) {ob} g(x)। g(x) = x लेने पर {h}(x) = {full}।",
  "t6.op":"f + g, f − g और f × g का प्रांत वह है जहाँ f और g दोनों परिभाषित हों: {dom}।",
  "t6.div":"f ÷ g के लिए g(x) ≠ 0 भी चाहिए, इसलिए x = 0 प्रांत से बाहर है: {dom}।",
  "q1n":"बोर्ड पर: f(x) = {rule}, प्रांत {dom}। f({x}) और परिसर ज्ञात कीजिए।",
  "q1o":"बोर्ड पर: f(x) = {rule}, g(x) = x, प्रांत {dom}। {h}({x}) और {h} का परिसर ज्ञात कीजिए।",
  "q5":"f(x) = {f} और g(x) = {g}। (f + g)({k}), (f − g)({k}), (f × g)({k}) और (f ÷ g)({k}) ज्ञात कीजिए।",
  "q6":"|{u}|, 𝗌𝗀𝗇({u}), 𝗌𝗀𝗇(0), ⌊{v}⌋ और ⌊{w}⌋ ज्ञात कीजिए।",
  "q7":"f(x) = {a} ÷ ({d}) का प्रांत और परिसर ज्ञात कीजिए।",
  "s7a":"हर {d} शून्य नहीं हो सकता, इसलिए x ≠ {c}।",
  "s7b":"जिस भिन्न का अंश 0 नहीं है वह कभी 0 नहीं होती, और बाकी हर वास्तविक मान लेती है।",
  "a7":"प्रांत ℝ − ｛{c}｝, परिसर ℝ − ｛0｝",
  "name":"फलन, प्रांत और परिसर",
  "fsub":"प्रांत = अनुमत निवेश · परिसर = मिलने वाले निर्गत",
  "idea":"फलन एक ऐसा नियम है जो हर अनुमत निवेश के लिए ठीक एक निर्गत देता है।",
  "p.f":"नियम f(x)","p.a":"संख्या a","p.b":"संख्या b","p.x":"निवेश x","p.lo":"प्रांत की शुरुआत","p.hi":"प्रांत का अंत",
  "ex.taxi":"🚕 टैक्सी किराया","ex.temp":"🌡️ °C → °F रूपांतरण","ex.vending":"🥤 वेंडिंग मशीन","ex.plant":"🌱 पौधे की वृद्धि",
  "taxi.x":"दूरी","taxi.y":"किराया","temp.x":"°C में माप","temp.y":"°F में माप","vending.x":"डाले गए पैसे","vending.y":"निकले नाश्ते","plant.x":"उम्र","plant.y":"ऊँचाई",
  "u.day":"दिन","v.rule":"नियम",
  "t1":"निवेश {x} → नियम f(x) = {rule} → निर्गत f({x}) = {y}।",
  "t1x":"x = {x} प्रांत {d0} ≤ x ≤ {d1} से बाहर है, इसलिए यहाँ f({x}) परिभाषित नहीं है।",
  "t2":"प्रांत (अनुमत निवेश): {d0} ≤ x ≤ {d1}। परिसर (मिलने वाले निर्गत): {r0} ≤ f(x) ≤ {r1}।",
  "t3.lin":"पूछिए: कौन-सा निवेश {Y} देगा? नियम उलटिए: x = ({Y} − {b}) ÷ {a} = {X}।",
  "t3.sq":"x² कभी ऋणात्मक नहीं होता, इसलिए f(−2) = f(2): दो निवेशों का एक ही निर्गत हो सकता है, फिर भी यह फलन है।",
  "t3.rt":"√x के लिए x ≥ 0 चाहिए, इसलिए ऋणात्मक निवेश कभी प्रांत में नहीं हो सकता। निर्गत धीरे-धीरे और धीमे बढ़ते हैं।",
  "t3.st":"निर्गत पूरे कदमों में उछलता है: {lo} से {hi} के ठीक पहले तक हर निवेश {s} देता है।",
  "t4.taxi":"हर दूरी का ठीक एक किराया: एक निवेश, एक निर्गत। यही इसे फलन बनाता है।",
  "t4.temp":"°F = 1.8 × °C + 32 रोज़ काम आने वाला फलन है; −40 पर दोनों पैमाने एक ही संख्या दिखाते हैं।",
  "t4.vending":"वेंडिंग मशीन सचमुच फलन मशीन है: उतने ही पैसे डालने पर हमेशा उतने ही नाश्ते निकलते हैं।",
  "t4.plant":"हर उम्र की एक ऊँचाई होती है। उम्र के साथ वृद्धि धीमी होती है, इसलिए सीधी रेखा से वक्र बेहतर बैठता है।",
  "q1":"बोर्ड पर: f(x) = {rule}, प्रांत {d0} ≤ x ≤ {d1}। f({x}) और परिसर ज्ञात कीजिए।",
  "a1x":"f({x}) परिभाषित नहीं है: {x} प्रांत से बाहर है",
  "q2":"f(x) = {f}। f({p}) और f({q}) ज्ञात कीजिए।",
  "q3":"f(x) = √(x − {k}) का प्रांत क्या है?",
  "s3a":"√ के अंदर की संख्या ऋणात्मक नहीं हो सकती: x − {k} ≥ 0",
  "q4":"f(x) = x² + {c}, जहाँ −{m} ≤ x ≤ {n}। परिसर ज्ञात कीजिए।",
  "s4a":"सबसे छोटा निर्गत x = 0 पर: f(0) = {c}",
  "s4b":"सबसे बड़ा निर्गत 0 से सबसे दूर वाले सिरे पर: f({n}) = {n}² + {c} = {t}",
  "c.dom":"प्रांत","c.rng":"परिसर","c.no":"परिभाषित नहीं","c.in":"निवेश","c.out":"निर्गत",
  "p.sh":"दिखाएँ","p.h":"क्षैतिज खिसकाव h",
  "ex.ball":"⚽ गेंद की ऊँचाई: मुख्य विशेषताएँ","ex.phone":"📱 फ़ोन डेटा: औसत परिवर्तन दर","ex.ramp":"🛹 स्केट ढलान: आलेख खिसकाना","ex.walk":"🚶 दुकान तक सैर: कहानी आलेख",
  "ball.x":"समय","ball.y":"ऊँचाई","phone.x":"सप्ताह","phone.y":"प्रयुक्त डेटा","ramp.x":"स्थिति","ramp.y":"ऊँचाई","walk.x":"मिनट","walk.y":"घर से दूरी",
  "t4.ball":"मुख्य विशेषताएँ आलेख की कहानी बताती हैं: यह अक्षों को कहाँ काटता है, कहाँ सबसे ऊँचा या नीचा है, और कहाँ बढ़ता या घटता है।",
  "t4.phone":"औसत परिवर्तन दर = निर्गत में परिवर्तन ÷ निवेश में परिवर्तन: वक्र के दो बिंदुओं को मिलाने वाली रेखा का ढाल।",
  "t4.ramp":"आलेख खिसकाना: f(x) + k ऊपर उठाता है, f(x − h) दाएँ खिसकाता है, a·f(x) खींचता है, −f(x) उसे x-अक्ष पर उलट देता है।",
  "t4.walk":"कहानी आलेख: दूर जाना (बढ़ता), रुकना (समतल) और लौटना (घटता)। सीधे टुकड़े मतलब एकसमान चाल।",
  "none":"कोई नहीं","v.zeros":"x-अंतःखंड (शून्यक)","v.yint":"y-अंतःखंड","v.max":"सबसे बड़ा मान","v.min":"सबसे छोटा मान","v.sym":"सममिति","sym.e":"सम: f(−x) = f(x)","sym.o":"विषम: f(−x) = −f(x)","sym.n":"न सम, न विषम",
  "v.aroc":"{a} से {b} तक औसत परिवर्तन दर","v.tr":"रूपांतरित आलेख","v.story":"कहानी","story.sum":"{t} मिनट में {d} m चलता है, 5 मिनट रुकता है, लौटता है",
  "k1":"{inc} पर वर्धमान; {dec} पर ह्रासमान।","k2":"शून्यक (x-अंतःखंड): {z}; y-अंतःखंड: {yi}; इस प्रांत में सबसे बड़ा मान {mx}, सबसे छोटा {mn}।",
  "k3e":"सम फलन: आलेख y-अक्ष के सापेक्ष सममित है, f(−x) = f(x)।","k3o":"विषम फलन: आलेख मूलबिंदु के सापेक्ष सममित है, f(−x) = −f(x)।","k3n":"यहाँ नियम न सम है, न विषम।",
  "r1":"x = {a0} से x = {a1} तक औसत परिवर्तन दर: (f({a1}) − f({a0})) ÷ ({a1} − {a0}) = ({f1} − {f0}) ÷ ({a1} − {a0}) = {m}।","r2":"यह दोनों बिंदुओं से जाने वाली छेदक रेखा का ढाल है; सीधी रेखा में हर जगह समान, वक्र में बदलता है।",
  "x1r":"f(x − {h}) आलेख को {h} इकाई दाएँ खिसकाता है।","x1l":"f(x + {h}) आलेख को {h} इकाई बाएँ खिसकाता है।","x10":"h = 0: कोई बग़ल का खिसकाव नहीं। आलेख खिसकाने के लिए h बदलिए।",
  "x2":"+ {k} उसे {k} ऊपर या नीचे ले जाता है; गुणक {s} उसे ऊर्ध्वाधर खींचता (1 से अधिक) या दबाता (1 से कम) है।","x3":"बिंदुदार वक्र मूल f₀(x) है; हर बिंदु एक ही नियम से खिसकता है।",
  "w1":"0 से {t1} मिनट तक वर्धमान ({v} m प्रति मिनट से दूर जाना), {t1} से {t2} मिनट तक स्थिर (दुकान पर, घर से {d} m), {t2} से {t3} मिनट तक ह्रासमान (लौटना)।","w2":"पूछिए: लौटते समय दौड़े तो आलेख कैसा होगा? कौन-सा टुकड़ा अधिक खड़ा होगा?",
  "c.sh1":"मुख्य विशेषताएँ","c.sh2":"औसत परिवर्तन दर","c.sh3":"आलेख के रूपांतरण","c.sh4":"कहानी आलेख","c.max":"अधिकतम","c.min":"न्यूनतम","c.slope":"ढाल {m}",
  "c.walk1":"चलना","c.walk2":"दुकान पर","c.walk3":"लौटना","c.tmin":"समय (मिनट)","c.dist":"घर से दूरी (m)","c.inc":"वर्धमान","c.dec":"ह्रासमान","c.speed":"चलना: {v} m प्रति मिनट",
  "q8":"f(x) = {a}x² की x = {p} से x = {q} तक औसत परिवर्तन दर ज्ञात कीजिए।",
  "q9":"g(x) = {a}f(x {h}) {k} का आलेख f(x) के आलेख से कैसे मिलता है? f का बिंदु (0, 0) कहाँ जाता है?","s9r":"x − {h}: {h} दाएँ खिसकाव","s9l":"x + {h}: {h} बाएँ खिसकाव","s9u":"+ {k}: {k} ऊपर","s9d":"− {k}: {k} नीचे","s9s":"× {a}: ऊर्ध्वाधर {a} गुना खिंचाव","s9n":"कोई ऊर्ध्वाधर खिंचाव नहीं",
  "q10":"आशा {v} m प्रति मिनट से {t} मिनट तक दुकान जाती है, 5 मिनट रुकती है, फिर उसी चाल से घर लौटती है। दूरी–समय आलेख का वर्णन कीजिए।","s10a":"{t} मिनट बाद वह घर से {d} m दूर है","s10b":"0–{t} मिनट वर्धमान, {t}–{t2} मिनट स्थिर, {t2}–{t3} मिनट ह्रासमान","a10":"{d} m तक बढ़ता, स्थिर, फिर 0 पर वापस"
 },
 te:{
   "sw.days":"రోజులు","sw.in_taxi":"ఒక టాక్సీ ప్రయాణం {x} km (కిలోమీటర్లు). ఛార్జీ నియమం దూరాన్ని ధరగా మారుస్తుంది.","sw.in_temp":"థర్మామీటర్ {x} °C చూపిస్తుంది. నియమం దాన్ని °F గా మారుస్తుంది, అది మరో ఉష్ణోగ్రత కొలమానం.","sw.in_vending":"నువ్వు వెండింగ్ యంత్రంలో {x} వేస్తావు. ఎన్ని తినుబండారాలు వస్తాయో నియమం చెబుతుంది.","sw.in_plant":"ఒక మొక్క వయసు {x} రోజులు. నియమం దాని ఎత్తును cm లో ఇస్తుంది.","sw.in_ball":"గ్రాఫ్ ముఖ్య బిందువులను చదువుతాం: అది అక్షాలను ఎక్కడ ఖండిస్తుంది, దాని అత్యధిక, అత్యల్ప బిందువులు.","sw.in_phone":"ఒక ఫోన్ ప్రతి వారం మరింత ఎక్కువ డేటా వాడుతుంది. దాని గ్రాఫ్ వారాలకు ఎదురుగా వాడిన డేటాను చూపిస్తుంది.","sw.in_ramp":"స్కేట్ ర్యాంప్ V ఆకారంలో ఉంటుంది. దాని గ్రాఫ్‌ను జరపవచ్చు, సాగదీయవచ్చు.","sw.in_walk":"నువ్వు దుకాణానికి నడిచి వెళ్లి, అక్కడ ఆగి, మళ్లీ ఇంటికి నడుస్తావు. నువ్వు ఇంటి నుంచి ఎంత దూరంలో ఉన్నావో గ్రాఫ్ చూపిస్తుంది.","sw.in_def":"ఒక నియమం ప్రతి ఇన్‌పుట్‌ను ఒక ఫలితంగా మారుస్తుంది.","sw.idea":"<b>ప్రమేయం</b> ఒక నియమ యంత్రం: ఒక సంఖ్య వేయి (ఇన్‌పుట్ x), సరిగ్గా ఒకే సంఖ్య బయటకు వస్తుంది (ఫలితం). <b>ప్రదేశం</b> అంటే అనుమతించిన ఇన్‌పుట్‌లు; <b>వ్యాప్తి</b> అంటే వచ్చే ఫలితాలు.","sw.help2":"√ అంటే వర్గమూలం.","sw.help3":"⌊ ⌋ అంటే కిందికి పూర్ణ సంఖ్యకు సవరించడం.","sw.help4":"|x| అంటే రుణ గుర్తు లేని x.","sw.help5":"sgn ఇచ్చేది: x ధనాత్మకమైతే 1, x రుణాత్మకమైతే −1, x సున్నా అయితే 0.","sw.walk1":"దూరంగా నడుస్తూ: ప్రతి నిమిషానికి {a} m (మీటర్లు), {t} min పాటు, కాబట్టి {a} × {t} = ఇంటి నుంచి <b>{d} m</b>. గ్రాఫ్ <b>పైకి ఎక్కుతుంది</b>.","sw.walk2":"దుకాణంలో 5 min: దూరం మారదు, కాబట్టి గ్రాఫ్ <b>సమతలంగా</b> ఉంటుంది. నిమిషం {t2} అయ్యే వరకు తిరిగి నడుస్తూ: గ్రాఫ్ 0 అయ్యే వరకు <b>దిగుతుంది</b>.","sw.walkTry":"ప్రయత్నించు: వేగం a మార్చు. ఎక్కే, దిగే భాగాలు మరింత నిటారుగా లేదా మెల్లగా అవుతాయి.","sw.put":"x = {x}{ux} వేయి: f({x}) = {sub}<b>{y}{uy}</b>.","sw.op1":"x = {x} వేయి: f({x}) {e1} {fx}. బోర్డు దానికి x కలుపుతుంది: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.op2":"x = {x} వేయి: f({x}) {e1} {fx}. బోర్డు దాని నుంచి x తీసివేస్తుంది: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.op3":"x = {x} వేయి: f({x}) {e1} {fx}. బోర్డు దాన్ని x రెట్లు చేస్తుంది: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.op4":"x = {x} వేయి: f({x}) {e1} {fx}. బోర్డు దాన్ని x సమ భాగాలుగా విభజిస్తుంది: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.out":"x = {x} ప్రదేశం ({dom}) బయట ఉంది, కాబట్టి <b>ఫలితం లేదు</b>.","sw.outNeg":"ఈ నియమం రుణ సంఖ్యను తీసుకోలేదు.","sw.out0":"సున్నాతో (0) భాగించలేం.","sw.kpZY":"ముఖ్య బిందువులు: ఇది x-అక్షాన్ని {zs} వద్ద, y-అక్షాన్ని {yi} వద్ద ఖండిస్తుంది.","sw.kpZ":"ముఖ్య బిందువులు: ఇది x-అక్షాన్ని {zs} వద్ద ఖండిస్తుంది.","sw.kpNY":"ముఖ్య బిందువులు: ఇది x-అక్షాన్ని ఎక్కడా ఖండించదు, y-అక్షాన్ని {yi} వద్ద ఖండిస్తుంది.","sw.kpN":"ముఖ్య బిందువులు: ఇది x-అక్షాన్ని ఎక్కడా ఖండించదు.","sw.hl":"అత్యధిక విలువ: {mx}, అత్యల్పం: {mn}.","sw.none":"లేదు","sw.aroc":"x = {x0} నుంచి x = {x1} వరకు సగటు మార్పు రేటు: ({f1} − {f0}) ÷ ({x1} − {x0p}) {e} <b>{ar}</b>. అది రెండు బిందువులను కలిపే రేఖ వాలు.","sw.aroc0":"ఇన్‌పుట్ ప్రదేశం మొదట్లోనే ఉంది, కాబట్టి మార్పు రేటు కొలవడానికి అంతరం లేదు. x అనే ఇన్‌పుట్‌ను ఇంకా ముందుకు జరుపు.","sw.tr":"గీతల వక్రం మొదటి ఆకారం. కొత్త గ్రాఫ్ {sl}, {ud}, {st}.","sw.slR":"{h} కుడికి జరుగుతుంది","sw.slL":"{h} ఎడమకు జరుగుతుంది","sw.sl0":"పక్కకు 0 జరుగుతుంది","sw.up":"{b} పైకి కదులుతుంది","sw.down":"{b} కిందికి కదులుతుంది","sw.st1":"సాగదు","sw.stN":"{a} రెట్లు పొడవుగా సాగుతుంది","sw.g0o":"కొత్త గ్రాఫ్ f, x రెండింటినీ కలుపుతుంది.","sw.g0":"గ్రాఫ్ {shape}.","sw.sh0":"ఒక సరళ రేఖ","sw.sh1":"U ఆకారం (రెండు ఇన్‌పుట్‌లకు ఒకే ఫలితం రావచ్చు)","sw.sh2":"క్రమంగా మరింత నెమ్మదిగా పెరిగే వక్రం","sw.sh3":"పూర్తి మెట్లుగా దూకే మెట్ల వరుస","sw.sh4":"V ఆకారం","sw.sh5":"0 వద్ద దూకుళ్లతో మూడు సమతల ముక్కలు","sw.sh6":"x = 0 వద్ద బిందువు లేని వక్రం","sw.sh7":"ఒక సమతల రేఖ: ప్రతి ఇన్‌పుట్ {b} ఇస్తుంది","sw.just":"కేవలం {b}","sw.dr":"ప్రదేశం: {dom}. వ్యాప్తి: {rng}.","sw.drInf":"ప్రదేశం: {dom}. వ్యాప్తి: {rng} (∞ అంటే అది అంతులేకుండా కొనసాగుతుంది).","sw.try0":"ప్రయత్నించు: x అనే ఇన్‌పుట్‌ను జరుపు. గ్రాఫ్‌పై ఫలితం దానితో పాటు కదులుతుంది.","sw.try1":"ప్రయత్నించు: b మార్చు. గ్రాఫ్ పైకి లేదా కిందికి కదులుతుంది, ఖండన బిందువులు కూడా కదులుతాయి.","sw.try2":"ప్రయత్నించు: x అనే ఇన్‌పుట్‌ను ఇంకా ముందుకు జరుపు. వక్రంపై మార్పు రేటు మారుతుంది, సరళ రేఖపై మారదు.","sw.try3":"ప్రయత్నించు: జరుపు h మార్చు. మొత్తం గ్రాఫ్ ఎడమకు లేదా కుడికి జరుగుతుంది.",
  "g1":"పట్టిక నుంచి మార్పు రేటు: x లో సమాన అడుగులు తీసుకుని ప్రతి అడుగుకు సగటు రేటు Δy ÷ Δx కనుగొనండి. రేట్లు పెరుగుతూ ఉంటే గ్రాఫ్ పైకి పుటాకారం (x² లాగా పైకి వంగుతుంది); తగ్గుతూ ఉంటే కిందికి పుటాకారం; సమాన రేట్లు అంటే సరళరేఖ.","qc":"x = 0, 1, 2, 3 కి y = {y}. ప్రతి అడుగులో సగటు మార్పు రేటు కనుగొనండి. గ్రాఫ్ పైకి పుటాకారమా, కిందికి పుటాకారమా, సరళరేఖా?","sc1":"ప్రతి అడుగులో సగటు రేట్లు (Δx = 1): {d}","sc.up":"రేట్లు పెరుగుతున్నాయి","sc.down":"రేట్లు తగ్గుతున్నాయి","sc.lin":"రేట్లు సమానం","ac.up":"పైకి పుటాకారం","ac.down":"కిందికి పుటాకారం","ac.lin":"సరళరేఖ (రేఖీయ)",
  "p.op":"g(x) = x తో కలపడం",
  "t1o":"ఇన్‌పుట్ {x} → f({x}) = {fx}, g({x}) = {x} → {h}({x}) = {hy}.",
  "t2s":"ప్రదేశం (అనుమతించిన ఇన్‌పుట్‌లు): {dom}. వ్యాప్తి (వచ్చే ఫలితాలు): {rng}.",
  "t3.abs":"మాపాంక ప్రమేయం: x ≥ 0 అయితే |x| = x, x < 0 అయితే −x, కాబట్టి గ్రాఫ్ V ఆకారంలో ఉండి దాని మూల (0, {b}) వద్ద ఉంటుంది. ఇన్‌పుట్‌లు x, −x ఒకే ఫలితం ఇస్తాయి.",
  "t3.sgn":"సంకేత ప్రమేయం: x > 0 కి 𝗌𝗀𝗇(x) = 1, x = 0 వద్ద 0, x < 0 కి −1. ఇక్కడ ఫలితాలు {s2}, {b}, {s3} మాత్రమే: గ్రాఫ్ 0 వద్ద దూకుతుంది.",
  "t3.rat":"అకరణీయ (వ్యుత్క్రమ) ప్రమేయం: {a} ÷ x, x = 0 వద్ద నిర్వచించబడదు, కాబట్టి 0 ప్రదేశంలో ఉండదు. 0 దగ్గర ఫలితాలు ±∞ వైపు దూసుకుపోతాయి; 0కి దూరంగా {b} దగ్గర స్థిరపడతాయి.",
  "t3.con":"స్థిర ప్రమేయం: ప్రతి ఇన్‌పుట్‌కీ ఒకే ఫలితం {b}, కాబట్టి గ్రాఫ్ సమతల రేఖ, వ్యాప్తి ఒకే సంఖ్య. తత్సమ ప్రమేయం f(x) = x అంటే ax + b లో a = 1, b = 0.",
  "t5.op":"ప్రమేయాల బీజగణితం: {h}(x) = f(x) {ob} g(x). g(x) = x తీసుకుంటే {h}(x) = {full}.",
  "t6.op":"f + g, f − g, f × g ల ప్రదేశం f, g రెండూ నిర్వచించబడిన చోటు: {dom}.",
  "t6.div":"f ÷ g కి g(x) ≠ 0 కూడా కావాలి, కాబట్టి x = 0 ప్రదేశంలో ఉండదు: {dom}.",
  "q1n":"బోర్డుపై: f(x) = {rule}, ప్రదేశం {dom}. f({x}), వ్యాప్తి కనుగొనండి.",
  "q1o":"బోర్డుపై: f(x) = {rule}, g(x) = x, ప్రదేశం {dom}. {h}({x}), {h} వ్యాప్తి కనుగొనండి.",
  "q5":"f(x) = {f}, g(x) = {g}. (f + g)({k}), (f − g)({k}), (f × g)({k}), (f ÷ g)({k}) కనుగొనండి.",
  "q6":"|{u}|, 𝗌𝗀𝗇({u}), 𝗌𝗀𝗇(0), ⌊{v}⌋, ⌊{w}⌋ కనుగొనండి.",
  "q7":"f(x) = {a} ÷ ({d}) యొక్క ప్రదేశం, వ్యాప్తి కనుగొనండి.",
  "s7a":"హారం {d} సున్నా కాకూడదు, కాబట్టి x ≠ {c}.",
  "s7b":"లవం 0 కాని భిన్నం ఎప్పటికీ 0 కాదు, మిగతా అన్ని వాస్తవ విలువలనూ తీసుకుంటుంది.",
  "a7":"ప్రదేశం ℝ − ｛{c}｝, వ్యాప్తి ℝ − ｛0｝",
  "name":"ప్రమేయాలు, ప్రదేశం, వ్యాప్తి",
  "fsub":"ప్రదేశం = అనుమతించిన ఇన్‌పుట్‌లు · వ్యాప్తి = వచ్చే ఫలితాలు",
  "idea":"ప్రమేయం అంటే అనుమతించిన ప్రతి ఇన్‌పుట్‌కు సరిగ్గా ఒకే ఫలితం ఇచ్చే నియమం.",
  "p.f":"నియమం f(x)","p.a":"సంఖ్య a","p.b":"సంఖ్య b","p.x":"ఇన్‌పుట్ x","p.lo":"ప్రదేశం మొదలు","p.hi":"ప్రదేశం చివర",
  "ex.taxi":"🚕 టాక్సీ ఛార్జీ","ex.temp":"🌡️ °C → °F మార్పిడి","ex.vending":"🥤 వెండింగ్ యంత్రం","ex.plant":"🌱 మొక్క పెరుగుదల",
  "taxi.x":"దూరం","taxi.y":"ఛార్జీ","temp.x":"°C లో కొలత","temp.y":"°F లో కొలత","vending.x":"వేసిన డబ్బు","vending.y":"వచ్చిన తినుబండారాలు","plant.x":"వయస్సు","plant.y":"ఎత్తు",
  "u.day":"రోజులు","v.rule":"నియమం",
  "t1":"ఇన్‌పుట్ {x} → నియమం f(x) = {rule} → ఫలితం f({x}) = {y}.",
  "t1x":"x = {x} ప్రదేశం {d0} ≤ x ≤ {d1} బయట ఉంది, కాబట్టి ఇక్కడ f({x}) నిర్వచించబడలేదు.",
  "t2":"ప్రదేశం (అనుమతించిన ఇన్‌పుట్‌లు): {d0} ≤ x ≤ {d1}. వ్యాప్తి (వచ్చే ఫలితాలు): {r0} ≤ f(x) ≤ {r1}.",
  "t3.lin":"అడగండి: ఏ ఇన్‌పుట్ {Y} ఇస్తుంది? నియమాన్ని తిప్పండి: x = ({Y} − {b}) ÷ {a} = {X}.",
  "t3.sq":"x² ఎప్పుడూ ఋణాత్మకం కాదు, కాబట్టి f(−2) = f(2): రెండు ఇన్‌పుట్‌లకు ఒకే ఫలితం రావచ్చు, అయినా ఇది ప్రమేయమే.",
  "t3.rt":"√x కి x ≥ 0 కావాలి, కాబట్టి ఋణ ఇన్‌పుట్ ఎప్పటికీ ప్రదేశంలో ఉండదు. ఫలితాలు క్రమంగా మరింత నెమ్మదిగా పెరుగుతాయి.",
  "t3.st":"ఫలితం పూర్తి మెట్లలో దూకుతుంది: {lo} నుండి {hi} కి కొంచెం ముందు వరకు ప్రతి ఇన్‌పుట్ {s} ఇస్తుంది.",
  "t4.taxi":"ప్రతి దూరానికి సరిగ్గా ఒకే ఛార్జీ: ఒక ఇన్‌పుట్, ఒక ఫలితం. అదే దీన్ని ప్రమేయంగా చేస్తుంది.",
  "t4.temp":"°F = 1.8 × °C + 32 రోజూ వాడే ప్రమేయం; −40 వద్ద రెండు మానాలూ ఒకే సంఖ్య చూపుతాయి.",
  "t4.vending":"వెండింగ్ యంత్రం నిజమైన ప్రమేయ యంత్రం: అదే డబ్బు వేస్తే ఎప్పుడూ అవే తినుబండారాలు వస్తాయి.",
  "t4.plant":"ప్రతి వయస్సుకు ఒకే ఎత్తు. వయస్సుతో పెరుగుదల నెమ్మదిస్తుంది, అందుకే సరళ రేఖ కంటే వక్రం బాగా సరిపోతుంది.",
  "q1":"బోర్డుపై: f(x) = {rule}, ప్రదేశం {d0} ≤ x ≤ {d1}. f({x}) మరియు వ్యాప్తి కనుగొనండి.",
  "a1x":"f({x}) నిర్వచించబడలేదు: {x} ప్రదేశం బయట ఉంది",
  "q2":"f(x) = {f}. f({p}), f({q}) కనుగొనండి.",
  "q3":"f(x) = √(x − {k}) ప్రదేశం ఏమిటి?",
  "s3a":"√ లోపలి సంఖ్య ఋణాత్మకం కాకూడదు: x − {k} ≥ 0",
  "q4":"f(x) = x² + {c}, −{m} ≤ x ≤ {n}. వ్యాప్తి కనుగొనండి.",
  "s4a":"అతి చిన్న ఫలితం x = 0 వద్ద: f(0) = {c}",
  "s4b":"అతి పెద్ద ఫలితం 0 నుండి దూరమైన చివర: f({n}) = {n}² + {c} = {t}",
  "c.dom":"ప్రదేశం","c.rng":"వ్యాప్తి","c.no":"నిర్వచించబడలేదు","c.in":"ఇన్‌పుట్","c.out":"ఫలితం",
  "p.sh":"చూపించు","p.h":"క్షితిజ సమాంతర జరుపు h",
  "ex.ball":"⚽ బంతి ఎత్తు: ముఖ్య లక్షణాలు","ex.phone":"📱 ఫోన్ డేటా: సగటు మార్పు రేటు","ex.ramp":"🛹 స్కేట్ వాలు: గ్రాఫ్ జరపడం","ex.walk":"🚶 దుకాణానికి నడక: కథ గ్రాఫ్",
  "ball.x":"సమయం","ball.y":"ఎత్తు","phone.x":"వారం","phone.y":"వాడిన డేటా","ramp.x":"స్థానం","ramp.y":"ఎత్తు","walk.x":"నిమిషం","walk.y":"ఇంటి నుండి దూరం",
  "t4.ball":"ముఖ్య లక్షణాలు గ్రాఫ్ కథను చెబుతాయి: అక్షాలను ఎక్కడ ఖండిస్తుంది, ఎక్కడ అత్యధికం లేదా అత్యల్పం, ఎక్కడ పెరుగుతుంది లేదా తగ్గుతుంది.",
  "t4.phone":"సగటు మార్పు రేటు = ఫలితంలో మార్పు ÷ ఇన్‌పుట్‌లో మార్పు: వక్రంపై రెండు బిందువులను కలిపే రేఖ వాలు.",
  "t4.ramp":"గ్రాఫ్ జరపడం: f(x) + k పైకి ఎత్తుతుంది, f(x − h) కుడికి జరుపుతుంది, a·f(x) సాగదీస్తుంది, −f(x) x-అక్షంపై తిప్పుతుంది.",
  "t4.walk":"కథ గ్రాఫ్: దూరంగా వెళ్లడం (పెరుగుతుంది), ఆగడం (సమతలం), తిరిగి రావడం (తగ్గుతుంది). సరళ ముక్కలు అంటే స్థిర వేగం.",
  "none":"లేదు","v.zeros":"x-అంతర్ఖండాలు (శూన్యాలు)","v.yint":"y-అంతర్ఖండం","v.max":"గరిష్ఠ విలువ","v.min":"కనిష్ఠ విలువ","v.sym":"సౌష్ఠవం","sym.e":"సరి: f(−x) = f(x)","sym.o":"బేసి: f(−x) = −f(x)","sym.n":"సరి కాదు, బేసి కాదు",
  "v.aroc":"{a} నుండి {b} వరకు సగటు మార్పు రేటు","v.tr":"రూపాంతరిత గ్రాఫ్","v.story":"కథ","story.sum":"{t} నిమిషాల్లో {d} m నడుస్తారు, 5 నిమిషాలు ఆగి, తిరిగి వస్తారు",
  "k1":"{inc} పై వర్ధమానం; {dec} పై క్షీణం.","k2":"శూన్యాలు (x-అంతర్ఖండాలు): {z}; y-అంతర్ఖండం: {yi}; ఈ ప్రదేశంలో గరిష్ఠ విలువ {mx}, కనిష్ఠ విలువ {mn}.",
  "k3e":"సరి ప్రమేయం: గ్రాఫ్ y-అక్షం పరంగా సౌష్ఠవం, f(−x) = f(x).","k3o":"బేసి ప్రమేయం: గ్రాఫ్ మూలబిందువు పరంగా సౌష్ఠవం, f(−x) = −f(x).","k3n":"ఇక్కడ నియమం సరి కాదు, బేసి కాదు.",
  "r1":"x = {a0} నుండి x = {a1} వరకు సగటు మార్పు రేటు: (f({a1}) − f({a0})) ÷ ({a1} − {a0}) = ({f1} − {f0}) ÷ ({a1} − {a0}) = {m}.","r2":"ఇది రెండు బిందువుల గుండా పోయే ఛేదన రేఖ వాలు; సరళరేఖకు అంతటా ఒకటే, వక్రానికి మారుతుంది.",
  "x1r":"f(x − {h}) గ్రాఫ్‌ను {h} యూనిట్లు కుడికి జరుపుతుంది.","x1l":"f(x + {h}) గ్రాఫ్‌ను {h} యూనిట్లు ఎడమకు జరుపుతుంది.","x10":"h = 0: పక్కకు జరుపు లేదు. గ్రాఫ్ జరపడానికి h మార్చండి.",
  "x2":"+ {k} దానిని {k} పైకి లేదా కిందికి జరుపుతుంది; గుణకం {s} నిలువుగా సాగదీస్తుంది (1 కంటే ఎక్కువ) లేదా నొక్కుతుంది (1 కంటే తక్కువ).","x3":"చుక్కల వక్రం మూల f₀(x); ప్రతి బిందువు ఒకే నియమంతో కదులుతుంది.",
  "w1":"0 నుండి {t1} నిమిషాల వరకు వర్ధమానం (నిమిషానికి {v} m తో దూరం వెళ్లడం), {t1} నుండి {t2} వరకు స్థిరం (దుకాణం వద్ద, ఇంటి నుండి {d} m), {t2} నుండి {t3} వరకు క్షీణం (తిరిగి రావడం).","w2":"అడగండి: తిరిగి పరిగెత్తుకుంటూ వస్తే గ్రాఫ్ ఎలా ఉంటుంది? ఏ ముక్క ఏటవాలు అవుతుంది?",
  "c.sh1":"ముఖ్య లక్షణాలు","c.sh2":"సగటు మార్పు రేటు","c.sh3":"గ్రాఫ్ రూపాంతరాలు","c.sh4":"కథ గ్రాఫ్","c.max":"గరిష్ఠం","c.min":"కనిష్ఠం","c.slope":"వాలు {m}",
  "c.walk1":"నడక","c.walk2":"దుకాణం వద్ద","c.walk3":"తిరుగు నడక","c.tmin":"సమయం (నిమిషాలు)","c.dist":"ఇంటి నుండి దూరం (m)","c.inc":"వర్ధమానం","c.dec":"క్షీణం","c.speed":"నడక: నిమిషానికి {v} m",
  "q8":"f(x) = {a}x² కు x = {p} నుండి x = {q} వరకు సగటు మార్పు రేటు కనుగొనండి.",
  "q9":"g(x) = {a}f(x {h}) {k} గ్రాఫ్ f(x) గ్రాఫ్ నుండి ఎలా వస్తుంది? f పై బిందువు (0, 0) ఎక్కడికి వెళ్తుంది?","s9r":"x − {h}: {h} కుడికి","s9l":"x + {h}: {h} ఎడమకు","s9u":"+ {k}: {k} పైకి","s9d":"− {k}: {k} కిందికి","s9s":"× {a}: నిలువుగా {a} రెట్లు సాగదీత","s9n":"నిలువు సాగదీత లేదు",
  "q10":"ఆశ నిమిషానికి {v} m వేగంతో {t} నిమిషాలు దుకాణానికి నడుస్తుంది, 5 నిమిషాలు ఆగి, అదే వేగంతో ఇంటికి వస్తుంది. దూరం–కాలం గ్రాఫ్ వివరించండి.","s10a":"{t} నిమిషాల తర్వాత ఇంటి నుండి {d} m దూరం","s10b":"0–{t} వర్ధమానం, {t}–{t2} స్థిరం, {t2}–{t3} క్షీణం","a10":"{d} m వరకు పెరిగి, స్థిరంగా ఉండి, 0 కి తిరిగి"
 },
 ta:{
   "sw.days":"நாட்கள்","sw.in_taxi":"ஒரு டாக்ஸி பயணம் {x} km (கிலோமீட்டர்). கட்டண விதி தூரத்தை விலையாக மாற்றுகிறது.","sw.in_temp":"வெப்பமானி {x} °C காட்டுகிறது. விதி அதை °F ஆக மாற்றுகிறது, அது மற்றொரு வெப்பநிலை அளவுகோல்.","sw.in_vending":"நீ விற்பனை இயந்திரத்தில் {x} போடுகிறாய். எத்தனை தின்பண்டங்கள் வரும் என்று விதி சொல்கிறது.","sw.in_plant":"ஒரு செடிக்கு {x} நாட்கள் வயது. விதி அதன் உயரத்தை cm அளவில் தருகிறது.","sw.in_ball":"வரைபடத்தின் முக்கியப் புள்ளிகளைப் படிக்கிறோம்: அது அச்சுகளை எங்கே வெட்டுகிறது, அதன் மிக உயர்ந்த, மிகத் தாழ்ந்த புள்ளிகள்.","sw.in_phone":"ஒரு கைபேசி ஒவ்வொரு வாரமும் மேலும் மேலும் தரவைப் பயன்படுத்துகிறது. அதன் வரைபடம் வாரங்களுக்கு எதிராகப் பயன்பட்ட தரவைக் காட்டுகிறது.","sw.in_ramp":"ஒரு ஸ்கேட் சறுக்குத்தளம் V வடிவில் உள்ளது. அதன் வரைபடத்தை நகர்த்தவும் நீட்டவும் முடியும்.","sw.in_walk":"நீ ஒரு கடைக்கு நடந்து சென்று, அங்கே காத்திருந்து, பிறகு வீட்டுக்கு நடக்கிறாய். நீ வீட்டிலிருந்து எவ்வளவு தூரத்தில் இருக்கிறாய் என்று வரைபடம் காட்டுகிறது.","sw.in_def":"ஒரு விதி ஒவ்வொரு உள்ளீட்டையும் ஒரு வெளியீடாக மாற்றுகிறது.","sw.idea":"<b>சார்பு</b> ஒரு விதி இயந்திரம்: ஒரு எண்ணை உள்ளே போடு (உள்ளீடு x), சரியாக ஒரே ஒரு எண் வெளியே வரும் (வெளியீடு). <b>சார்பகம்</b> என்பது அனுமதிக்கப்பட்ட உள்ளீடுகள்; <b>வீச்சகம்</b> என்பது கிடைக்கும் வெளியீடுகள்.","sw.help2":"√ என்றால் வர்க்கமூலம்.","sw.help3":"⌊ ⌋ என்றால் கீழ்நோக்கி முழு எண்ணாக்குதல்.","sw.help4":"|x| என்றால் கழித்தல் குறி இல்லாத x.","sw.help5":"sgn தருவது: x நேர்மறை என்றால் 1, x எதிர்மறை என்றால் −1, x பூஜ்ஜியம் என்றால் 0.","sw.walk1":"விலகி நடக்கும்போது: ஒவ்வொரு நிமிடமும் {a} m (மீட்டர்), {t} min நேரம், எனவே {a} × {t} = வீட்டிலிருந்து <b>{d} m</b>. வரைபடம் <b>ஏறுகிறது</b>.","sw.walk2":"கடையில் 5 min: தூரம் மாறவில்லை, எனவே வரைபடம் <b>தட்டையாக</b> உள்ளது. நிமிடம் {t2} ஆகும் வரை திரும்பி நடக்கும்போது: வரைபடம் 0 ஆகும் வரை <b>இறங்குகிறது</b>.","sw.walkTry":"செய்து பார்: a என்ற வேகத்தை மாற்று. ஏறும், இறங்கும் பகுதிகள் செங்குத்தாகவோ மென்மையாகவோ மாறுகின்றன.","sw.put":"x = {x}{ux} போடு: f({x}) = {sub}<b>{y}{uy}</b>.","sw.op1":"x = {x} போடு: f({x}) {e1} {fx}. பலகை அதனுடன் x கூட்டுகிறது: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.op2":"x = {x} போடு: f({x}) {e1} {fx}. பலகை அதிலிருந்து x கழிக்கிறது: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.op3":"x = {x} போடு: f({x}) {e1} {fx}. பலகை அதை x மடங்காக்குகிறது: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.op4":"x = {x} போடு: f({x}) {e1} {fx}. பலகை அதை x சம பங்குகளாகப் பிரிக்கிறது: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.out":"x = {x} சார்பகத்துக்கு ({dom}) வெளியே உள்ளது, எனவே <b>வெளியீடு இல்லை</b>.","sw.outNeg":"இந்த விதி எதிர்மறை எண்ணை ஏற்காது.","sw.out0":"பூஜ்ஜியத்தால் (0) வகுக்க முடியாது.","sw.kpZY":"முக்கியப் புள்ளிகள்: இது x-அச்சை {zs} என்ற இடத்திலும், y-அச்சை {yi} என்ற இடத்திலும் வெட்டுகிறது.","sw.kpZ":"முக்கியப் புள்ளிகள்: இது x-அச்சை {zs} என்ற இடத்தில் வெட்டுகிறது.","sw.kpNY":"முக்கியப் புள்ளிகள்: இது x-அச்சை எங்கும் வெட்டுவதில்லை, y-அச்சை {yi} என்ற இடத்தில் வெட்டுகிறது.","sw.kpN":"முக்கியப் புள்ளிகள்: இது x-அச்சை எங்கும் வெட்டுவதில்லை.","sw.hl":"மிகப் பெரிய மதிப்பு: {mx}, மிகச் சிறியது: {mn}.","sw.none":"இல்லை","sw.aroc":"x = {x0} முதல் x = {x1} வரை சராசரி மாற்ற வீதம்: ({f1} − {f0}) ÷ ({x1} − {x0p}) {e} <b>{ar}</b>. அது இரு புள்ளிகளையும் இணைக்கும் கோட்டின் சாய்வு.","sw.aroc0":"உள்ளீடு சார்பகத்தின் தொடக்கத்தில் உள்ளது, எனவே மாற்ற வீதத்தை அளக்க இடைவெளி இல்லை. x என்ற உள்ளீட்டை இன்னும் முன்னே நகர்த்து.","sw.tr":"கோடிட்ட வளைவு தொடக்க வடிவம். புதிய வரைபடம் {sl}, {ud}, {st}.","sw.slR":"{h} வலப்புறம் நகர்கிறது","sw.slL":"{h} இடப்புறம் நகர்கிறது","sw.sl0":"பக்கவாட்டில் 0 நகர்கிறது","sw.up":"{b} மேலே செல்கிறது","sw.down":"{b} கீழே செல்கிறது","sw.st1":"நீட்டப்படவில்லை","sw.stN":"{a} மடங்கு உயரமாக நீட்டப்படுகிறது","sw.g0o":"புதிய வரைபடம் f, x இரண்டையும் இணைக்கிறது.","sw.g0":"வரைபடம் {shape}.","sw.sh0":"ஒரு நேர்கோடு","sw.sh1":"U வடிவம் (இரண்டு உள்ளீடுகளுக்கு ஒரே வெளியீடு இருக்கலாம்)","sw.sh2":"மேலும் மேலும் மெதுவாக வளரும் வளைவு","sw.sh3":"முழுப் படிகளாகத் தாவும் படிக்கட்டு","sw.sh4":"V வடிவம்","sw.sh5":"0 என்ற இடத்தில் தாவல்களுடன் மூன்று தட்டையான துண்டுகள்","sw.sh6":"x = 0 என்ற இடத்தில் புள்ளி இல்லாத வளைவு","sw.sh7":"ஒரு தட்டையான கோடு: ஒவ்வொரு உள்ளீடும் {b} தருகிறது","sw.just":"{b} மட்டும்","sw.dr":"சார்பகம்: {dom}. வீச்சகம்: {rng}.","sw.drInf":"சார்பகம்: {dom}. வீச்சகம்: {rng} (∞ என்றால் அது முடிவில்லாமல் தொடர்கிறது).","sw.try0":"செய்து பார்: x என்ற உள்ளீட்டை நகர்த்து. வரைபடத்தில் வெளியீடும் கூடவே நகர்கிறது.","sw.try1":"செய்து பார்: b என்ற எண்ணை மாற்று. வரைபடம் மேலே அல்லது கீழே நகர்கிறது, வெட்டும் புள்ளிகளும் நகர்கின்றன.","sw.try2":"செய்து பார்: x என்ற உள்ளீட்டை இன்னும் முன்னே நகர்த்து. வளைவில் மாற்ற வீதம் மாறுகிறது, நேர்கோட்டில் மாறுவதில்லை.","sw.try3":"செய்து பார்: h என்ற நகர்வை மாற்று. முழு வரைபடமும் இடப்புறம் அல்லது வலப்புறம் நகர்கிறது.",
  "g1":"அட்டவணையிலிருந்து மாற்ற வீதம்: x இல் சம படிகள் எடுத்து ஒவ்வொரு படிக்கும் சராசரி வீதம் Δy ÷ Δx காண்க. வீதங்கள் கூடிக்கொண்டே போனால் வரைபடம் மேல்நோக்கிக் குழிவு (x² போல மேலே வளைகிறது); குறைந்தால் கீழ்நோக்கிக் குழிவு; சம வீதங்கள் என்றால் நேர்கோடு.","qc":"x = 0, 1, 2, 3 க்கு y = {y}. ஒவ்வொரு படியிலும் சராசரி மாற்ற வீதத்தைக் காண்க. வரைபடம் மேல்நோக்கிக் குழிவா, கீழ்நோக்கிக் குழிவா, நேர்கோடா?","sc1":"ஒவ்வொரு படியிலும் சராசரி வீதங்கள் (Δx = 1): {d}","sc.up":"வீதங்கள் கூடுகின்றன","sc.down":"வீதங்கள் குறைகின்றன","sc.lin":"வீதங்கள் சமம்","ac.up":"மேல்நோக்கிக் குழிவு","ac.down":"கீழ்நோக்கிக் குழிவு","ac.lin":"நேர்கோடு (நேரியல்)",
  "p.op":"g(x) = x உடன் சேர்த்தல்",
  "t1o":"உள்ளீடு {x} → f({x}) = {fx}, g({x}) = {x} → {h}({x}) = {hy}.",
  "t2s":"சார்பகம் (அனுமதிக்கப்பட்ட உள்ளீடுகள்): {dom}. வீச்சகம் (கிடைக்கும் வெளியீடுகள்): {rng}.",
  "t3.abs":"மட்டுச் சார்பு: x ≥ 0 எனில் |x| = x, x < 0 எனில் −x; எனவே வரைபடம் V வடிவம், அதன் மூலை (0, {b}). உள்ளீடுகள் x, −x ஒரே வெளியீடு தரும்.",
  "t3.sgn":"குறிச் சார்பு: x > 0 எனில் 𝗌𝗀𝗇(x) = 1, x = 0 இல் 0, x < 0 எனில் −1. இங்கே வெளியீடுகள் {s2}, {b}, {s3} மட்டுமே: வரைபடம் 0 இல் தாவுகிறது.",
  "t3.rat":"விகிதமுறு (தலைகீழ்) சார்பு: {a} ÷ x, x = 0 இல் வரையறுக்கப்படவில்லை, எனவே 0 சார்பகத்தில் இல்லை. 0 அருகே வெளியீடுகள் ±∞ நோக்கிப் பாய்கின்றன; 0-இலிருந்து தொலைவில் {b} அருகே நிலைக்கின்றன.",
  "t3.con":"மாறிலிச் சார்பு: எல்லா உள்ளீடுகளுக்கும் ஒரே வெளியீடு {b}; எனவே வரைபடம் கிடைக்கோடு, வீச்சகம் ஒரே எண். சமனிச் சார்பு f(x) = x என்பது ax + b இல் a = 1, b = 0.",
  "t5.op":"சார்புகளின் இயற்கணிதம்: {h}(x) = f(x) {ob} g(x). g(x) = x எனில் {h}(x) = {full}.",
  "t6.op":"f + g, f − g, f × g இன் சார்பகம் f, g இரண்டும் வரையறுக்கப்பட்ட இடம்: {dom}.",
  "t6.div":"f ÷ g க்கு g(x) ≠ 0 உம் தேவை, எனவே x = 0 சார்பகத்தில் இல்லை: {dom}.",
  "q1n":"பலகையில்: f(x) = {rule}, சார்பகம் {dom}. f({x}), வீச்சகம் காண்க.",
  "q1o":"பலகையில்: f(x) = {rule}, g(x) = x, சார்பகம் {dom}. {h}({x}), {h} இன் வீச்சகம் காண்க.",
  "q5":"f(x) = {f}, g(x) = {g}. (f + g)({k}), (f − g)({k}), (f × g)({k}), (f ÷ g)({k}) காண்க.",
  "q6":"|{u}|, 𝗌𝗀𝗇({u}), 𝗌𝗀𝗇(0), ⌊{v}⌋, ⌊{w}⌋ காண்க.",
  "q7":"f(x) = {a} ÷ ({d}) இன் சார்பகம், வீச்சகம் காண்க.",
  "s7a":"பகுதி {d} பூஜ்யமாக இருக்கக் கூடாது, எனவே x ≠ {c}.",
  "s7b":"தொகுதி 0 அல்லாத பின்னம் ஒருபோதும் 0 ஆகாது; மற்ற எல்லா மெய் மதிப்புகளையும் எடுக்கும்.",
  "a7":"சார்பகம் ℝ − ｛{c}｝, வீச்சகம் ℝ − ｛0｝",
  "name":"சார்புகள், சார்பகம், வீச்சகம்",
  "fsub":"சார்பகம் = அனுமதிக்கப்பட்ட உள்ளீடுகள் · வீச்சகம் = கிடைக்கும் வெளியீடுகள்",
  "idea":"சார்பு என்பது அனுமதிக்கப்பட்ட ஒவ்வொரு உள்ளீட்டுக்கும் சரியாக ஒரே வெளியீட்டைத் தரும் விதி.",
  "p.f":"விதி f(x)","p.a":"எண் a","p.b":"எண் b","p.x":"உள்ளீடு x","p.lo":"சார்பகத் தொடக்கம்","p.hi":"சார்பக முடிவு",
  "ex.taxi":"🚕 டாக்ஸி கட்டணம்","ex.temp":"🌡️ °C → °F மாற்றம்","ex.vending":"🥤 தானியங்கி விற்பனை இயந்திரம்","ex.plant":"🌱 செடியின் வளர்ச்சி",
  "taxi.x":"தூரம்","taxi.y":"கட்டணம்","temp.x":"°C அளவீடு","temp.y":"°F அளவீடு","vending.x":"போட்ட பணம்","vending.y":"வரும் தின்பண்டங்கள்","plant.x":"வயது","plant.y":"உயரம்",
  "u.day":"நாள்கள்","v.rule":"விதி",
  "t1":"உள்ளீடு {x} → விதி f(x) = {rule} → வெளியீடு f({x}) = {y}.",
  "t1x":"x = {x} சார்பகம் {d0} ≤ x ≤ {d1}-க்கு வெளியே உள்ளது, எனவே இங்கு f({x}) வரையறுக்கப்படவில்லை.",
  "t2":"சார்பகம் (அனுமதிக்கப்பட்ட உள்ளீடுகள்): {d0} ≤ x ≤ {d1}. வீச்சகம் (கிடைக்கும் வெளியீடுகள்): {r0} ≤ f(x) ≤ {r1}.",
  "t3.lin":"கேளுங்கள்: எந்த உள்ளீடு {Y} தரும்? விதியைத் திருப்புக: x = ({Y} − {b}) ÷ {a} = {X}.",
  "t3.sq":"x² ஒருபோதும் குறையெண் அல்ல, எனவே f(−2) = f(2): இரண்டு உள்ளீடுகளுக்கு ஒரே வெளியீடு இருக்கலாம்; அப்போதும் இது சார்புதான்.",
  "t3.rt":"√x-க்கு x ≥ 0 தேவை, எனவே குறை உள்ளீடு ஒருபோதும் சார்பகத்தில் இருக்காது. வெளியீடுகள் மேலும் மேலும் மெதுவாக வளரும்.",
  "t3.st":"வெளியீடு முழுப் படிகளாகத் தாவும்: {lo} முதல் {hi}-க்குச் சற்று முன் வரை எல்லா உள்ளீடுகளும் {s} தரும்.",
  "t4.taxi":"ஒவ்வொரு தூரத்துக்கும் சரியாக ஒரே கட்டணம்: ஒரு உள்ளீடு, ஒரு வெளியீடு. அதுவே இதைச் சார்பாக்குகிறது.",
  "t4.temp":"°F = 1.8 × °C + 32 தினமும் பயன்படும் சார்பு; −40-இல் இரண்டு அளவுகோல்களும் ஒரே எண்ணைக் காட்டும்.",
  "t4.vending":"தானியங்கி விற்பனை இயந்திரம் ஓர் உண்மையான சார்பு இயந்திரம்: அதே பணம் போட்டால் எப்போதும் அதே தின்பண்டங்கள் வரும்.",
  "t4.plant":"ஒவ்வொரு வயதுக்கும் ஒரே உயரம். வயதாக ஆக வளர்ச்சி குறைகிறது, அதனால் நேர்கோட்டை விட வளைவு நன்றாகப் பொருந்தும்.",
  "q1":"பலகையில்: f(x) = {rule}, சார்பகம் {d0} ≤ x ≤ {d1}. f({x}) மற்றும் வீச்சகத்தைக் காண்க.",
  "a1x":"f({x}) வரையறுக்கப்படவில்லை: {x} சார்பகத்துக்கு வெளியே உள்ளது",
  "q2":"f(x) = {f}. f({p}), f({q}) காண்க.",
  "q3":"f(x) = √(x − {k})-இன் சார்பகம் என்ன?",
  "s3a":"√-இன் கீழ் உள்ள எண் குறையெண்ணாக இருக்க முடியாது: x − {k} ≥ 0",
  "q4":"f(x) = x² + {c}, −{m} ≤ x ≤ {n}. வீச்சகத்தைக் காண்க.",
  "s4a":"மிகச் சிறிய வெளியீடு x = 0-இல்: f(0) = {c}",
  "s4b":"மிகப் பெரிய வெளியீடு 0-இலிருந்து தொலைவான முனையில்: f({n}) = {n}² + {c} = {t}",
  "c.dom":"சார்பகம்","c.rng":"வீச்சகம்","c.no":"வரையறுக்கப்படவில்லை","c.in":"உள்ளீடு","c.out":"வெளியீடு",
  "p.sh":"காட்டு","p.h":"கிடைமட்ட நகர்வு h",
  "ex.ball":"⚽ பந்தின் உயரம்: முக்கியப் பண்புகள்","ex.phone":"📱 கைபேசித் தரவு: சராசரி மாறுவீதம்","ex.ramp":"🛹 சறுக்குச் சரிவு: வரைபடத்தை நகர்த்துதல்","ex.walk":"🚶 கடைக்கு நடை: கதை வரைபடம்",
  "ball.x":"நேரம்","ball.y":"உயரம்","phone.x":"வாரம்","phone.y":"பயன்படுத்திய தரவு","ramp.x":"நிலை","ramp.y":"உயரம்","walk.x":"நிமிடம்","walk.y":"வீட்டிலிருந்து தொலைவு",
  "t4.ball":"முக்கியப் பண்புகள் வரைபடத்தின் கதையைச் சொல்லும்: அச்சுகளை எங்கே வெட்டுகிறது, எங்கே உயர்ந்தது அல்லது தாழ்ந்தது, எங்கே ஏறுகிறது அல்லது இறங்குகிறது.",
  "t4.phone":"சராசரி மாறுவீதம் = வெளியீட்டின் மாற்றம் ÷ உள்ளீட்டின் மாற்றம்: வளைவின் இரு புள்ளிகளை இணைக்கும் கோட்டின் சாய்வு.",
  "t4.ramp":"வரைபடத்தை நகர்த்துதல்: f(x) + k மேலே தூக்கும், f(x − h) வலப்புறம் நகர்த்தும், a·f(x) நீட்டும், −f(x) x-அச்சில் கவிழ்க்கும்.",
  "t4.walk":"கதை வரைபடம்: விலகிச் செல்லுதல் (ஏறும்), நின்றிருத்தல் (சமதளம்), திரும்புதல் (இறங்கும்). நேர்த் துண்டுகள் என்றால் சீரான வேகம்.",
  "none":"இல்லை","v.zeros":"x-வெட்டுத்துண்டுகள் (பூச்சியங்கள்)","v.yint":"y-வெட்டுத்துண்டு","v.max":"பெரும மதிப்பு","v.min":"சிறும மதிப்பு","v.sym":"சமச்சீர்","sym.e":"இரட்டை: f(−x) = f(x)","sym.o":"ஒற்றை: f(−x) = −f(x)","sym.n":"இரட்டையும் இல்லை, ஒற்றையும் இல்லை",
  "v.aroc":"{a} முதல் {b} வரை சராசரி மாறுவீதம்","v.tr":"உருமாற்றிய வரைபடம்","v.story":"கதை","story.sum":"{t} நிமிடத்தில் {d} m நடக்கிறார், 5 நிமிடம் நின்று, திரும்புகிறார்",
  "k1":"{inc} இல் ஏறுமுகம்; {dec} இல் இறங்குமுகம்.","k2":"பூச்சியங்கள் (x-வெட்டுத்துண்டுகள்): {z}; y-வெட்டுத்துண்டு: {yi}; இந்த மண்டலத்தில் பெரும மதிப்பு {mx}, சிறும மதிப்பு {mn}.",
  "k3e":"இரட்டைச் சார்பு: வரைபடம் y-அச்சைப் பொறுத்துச் சமச்சீர், f(−x) = f(x).","k3o":"ஒற்றைச் சார்பு: வரைபடம் ஆதியைப் பொறுத்துச் சமச்சீர், f(−x) = −f(x).","k3n":"இங்கே விதி இரட்டையும் இல்லை, ஒற்றையும் இல்லை.",
  "r1":"x = {a0} முதல் x = {a1} வரை சராசரி மாறுவீதம்: (f({a1}) − f({a0})) ÷ ({a1} − {a0}) = ({f1} − {f0}) ÷ ({a1} − {a0}) = {m}.","r2":"இது இரு புள்ளிகள் வழியான வெட்டுக்கோட்டின் சாய்வு; நேர்கோட்டுக்கு எங்கும் ஒன்றே, வளைவுக்கு மாறும்.",
  "x1r":"f(x − {h}) வரைபடத்தை {h} அலகுகள் வலப்புறம் நகர்த்தும்.","x1l":"f(x + {h}) வரைபடத்தை {h} அலகுகள் இடப்புறம் நகர்த்தும்.","x10":"h = 0: பக்க நகர்வு இல்லை. வரைபடத்தை நகர்த்த h ஐ மாற்றுங்கள்.",
  "x2":"+ {k} அதை {k} மேலே அல்லது கீழே நகர்த்தும்; காரணி {s} அதைச் செங்குத்தாக நீட்டும் (1-க்கு மேல்) அல்லது அழுத்தும் (1-க்குக் கீழ்).","x3":"புள்ளிக்கோட்டு வளைவு மூல f₀(x); ஒவ்வொரு புள்ளியும் ஒரே விதிப்படி நகரும்.",
  "w1":"0 முதல் {t1} நிமிடம் வரை ஏறுமுகம் (நிமிடத்துக்கு {v} m வேகத்தில் விலகுதல்), {t1} முதல் {t2} வரை மாறிலி (கடையில், வீட்டிலிருந்து {d} m), {t2} முதல் {t3} வரை இறங்குமுகம் (திரும்புதல்).","w2":"கேளுங்கள்: ஓடித் திரும்பினால் வரைபடம் எப்படி இருக்கும்? எந்தத் துண்டு செங்குத்தாகும்?",
  "c.sh1":"முக்கியப் பண்புகள்","c.sh2":"சராசரி மாறுவீதம்","c.sh3":"வரைபட உருமாற்றங்கள்","c.sh4":"கதை வரைபடம்","c.max":"பெருமம்","c.min":"சிறுமம்","c.slope":"சாய்வு {m}",
  "c.walk1":"நடத்தல்","c.walk2":"கடையில்","c.walk3":"திரும்பி நடத்தல்","c.tmin":"நேரம் (நிமிடங்கள்)","c.dist":"வீட்டிலிருந்து தொலைவு (m)","c.inc":"ஏறுமுகம்","c.dec":"இறங்குமுகம்","c.speed":"நடை: நிமிடத்துக்கு {v} m",
  "q8":"f(x) = {a}x² க்கு x = {p} முதல் x = {q} வரை சராசரி மாறுவீதம் காண்க.",
  "q9":"g(x) = {a}f(x {h}) {k} இன் வரைபடம் f(x) இன் வரைபடத்திலிருந்து எப்படிப் பெறப்படுகிறது? f இன் புள்ளி (0, 0) எங்கே செல்லும்?","s9r":"x − {h}: {h} வலப்புறம்","s9l":"x + {h}: {h} இடப்புறம்","s9u":"+ {k}: {k} மேலே","s9d":"− {k}: {k} கீழே","s9s":"× {a}: செங்குத்தாக {a} மடங்கு நீட்சி","s9n":"செங்குத்து நீட்சி இல்லை",
  "q10":"ஆஷா நிமிடத்துக்கு {v} m வேகத்தில் {t} நிமிடம் கடைக்கு நடந்து, 5 நிமிடம் காத்திருந்து, அதே வேகத்தில் வீடு திரும்புகிறார். தொலைவு–நேர வரைபடத்தை விவரிக்க.","s10a":"{t} நிமிடத்துக்குப் பின் வீட்டிலிருந்து {d} m","s10b":"0–{t} ஏறுமுகம், {t}–{t2} மாறிலி, {t2}–{t3} இறங்குமுகம்","a10":"{d} m வரை ஏறி, சமதளமாகி, 0-க்குத் திரும்பும்"
 },
 kn:{
   "sw.days":"ದಿನಗಳು","sw.in_taxi":"ಒಂದು ಟ್ಯಾಕ್ಸಿ ಪ್ರಯಾಣ {x} km (ಕಿಲೋಮೀಟರ್). ದರದ ನಿಯಮ ದೂರವನ್ನು ಬೆಲೆಯಾಗಿ ಬದಲಿಸುತ್ತದೆ.","sw.in_temp":"ಥರ್ಮಾಮೀಟರ್ {x} °C ತೋರಿಸುತ್ತದೆ. ನಿಯಮ ಅದನ್ನು °F ಆಗಿ ಬದಲಿಸುತ್ತದೆ, ಅದು ಇನ್ನೊಂದು ತಾಪಮಾನದ ಅಳತೆಪಟ್ಟಿ.","sw.in_vending":"ನೀನು ವೆಂಡಿಂಗ್ ಯಂತ್ರದಲ್ಲಿ {x} ಹಾಕುತ್ತೀಯ. ಎಷ್ಟು ತಿಂಡಿಗಳು ಹೊರಬರುತ್ತವೆ ಎಂದು ನಿಯಮ ಹೇಳುತ್ತದೆ.","sw.in_plant":"ಒಂದು ಸಸ್ಯದ ವಯಸ್ಸು {x} ದಿನಗಳು. ನಿಯಮ ಅದರ ಎತ್ತರವನ್ನು cm ಅಳತೆಯಲ್ಲಿ ಕೊಡುತ್ತದೆ.","sw.in_ball":"ನಕ್ಷೆಯ ಮುಖ್ಯ ಬಿಂದುಗಳನ್ನು ಓದುತ್ತೇವೆ: ಅದು ಅಕ್ಷಗಳನ್ನು ಎಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ, ಅದರ ಅತಿ ಎತ್ತರದ ಮತ್ತು ಅತಿ ತಗ್ಗಿನ ಬಿಂದುಗಳು.","sw.in_phone":"ಒಂದು ಫೋನ್ ಪ್ರತಿ ವಾರ ಇನ್ನಷ್ಟು ಹೆಚ್ಚು ಡೇಟಾ ಬಳಸುತ್ತದೆ. ಅದರ ನಕ್ಷೆ ವಾರಗಳ ಎದುರು ಬಳಸಿದ ಡೇಟಾವನ್ನು ತೋರಿಸುತ್ತದೆ.","sw.in_ramp":"ಸ್ಕೇಟ್ ಇಳಿಜಾರು V ಆಕಾರದಲ್ಲಿದೆ. ಅದರ ನಕ್ಷೆಯನ್ನು ಸರಿಸಬಹುದು, ಹಿಗ್ಗಿಸಬಹುದು.","sw.in_walk":"ನೀನು ಅಂಗಡಿಗೆ ನಡೆದು ಹೋಗಿ, ಅಲ್ಲಿ ಕಾದು, ನಂತರ ಮನೆಗೆ ನಡೆಯುತ್ತೀಯ. ನೀನು ಮನೆಯಿಂದ ಎಷ್ಟು ದೂರದಲ್ಲಿದ್ದೀಯ ಎಂದು ನಕ್ಷೆ ತೋರಿಸುತ್ತದೆ.","sw.in_def":"ಒಂದು ನಿಯಮ ಪ್ರತಿ ಒಳಹರಿವನ್ನು ಒಂದು ಹೊರಹರಿವಾಗಿ ಬದಲಿಸುತ್ತದೆ.","sw.idea":"<b>ಫಲನ</b> ಒಂದು ನಿಯಮ ಯಂತ್ರ: ಒಂದು ಸಂಖ್ಯೆ ಹಾಕು (ಒಳಹರಿವು x), ಸರಿಯಾಗಿ ಒಂದೇ ಸಂಖ್ಯೆ ಹೊರಬರುತ್ತದೆ (ಹೊರಹರಿವು). <b>ಪ್ರದೇಶ</b> ಎಂದರೆ ಅನುಮತಿಸಿದ ಒಳಹರಿವುಗಳು; <b>ವ್ಯಾಪ್ತಿ</b> ಎಂದರೆ ಸಿಗುವ ಹೊರಹರಿವುಗಳು.","sw.help2":"√ ಎಂದರೆ ವರ್ಗಮೂಲ.","sw.help3":"⌊ ⌋ ಎಂದರೆ ಕೆಳಗಿನ ಪೂರ್ಣ ಸಂಖ್ಯೆಗೆ ಇಳಿಸುವುದು.","sw.help4":"|x| ಎಂದರೆ ಋಣ ಚಿಹ್ನೆ ಇಲ್ಲದ x.","sw.help5":"sgn ಕೊಡುವುದು: x ಧನವಾಗಿದ್ದರೆ 1, x ಋಣವಾಗಿದ್ದರೆ −1, x ಸೊನ್ನೆಯಾಗಿದ್ದರೆ 0.","sw.walk1":"ದೂರ ನಡೆಯುವಾಗ: ಪ್ರತಿ ನಿಮಿಷಕ್ಕೆ {a} m (ಮೀಟರ್), {t} min ಕಾಲ, ಆದ್ದರಿಂದ {a} × {t} = ಮನೆಯಿಂದ <b>{d} m</b>. ನಕ್ಷೆ <b>ಏರುತ್ತದೆ</b>.","sw.walk2":"ಅಂಗಡಿಯಲ್ಲಿ 5 min: ದೂರ ಬದಲಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ನಕ್ಷೆ <b>ಸಮತಟ್ಟಾಗಿದೆ</b>. ನಿಮಿಷ {t2} ಆಗುವವರೆಗೆ ಹಿಂದಿರುಗುವಾಗ: ನಕ್ಷೆ 0 ಆಗುವವರೆಗೆ <b>ಇಳಿಯುತ್ತದೆ</b>.","sw.walkTry":"ಮಾಡಿ ನೋಡು: ವೇಗ a ಬದಲಿಸು. ಏರುವ, ಇಳಿಯುವ ಭಾಗಗಳು ಹೆಚ್ಚು ಕಡಿದಾಗುತ್ತವೆ ಅಥವಾ ಮೃದುವಾಗುತ್ತವೆ.","sw.put":"x = {x}{ux} ಹಾಕು: f({x}) = {sub}<b>{y}{uy}</b>.","sw.op1":"x = {x} ಹಾಕು: f({x}) {e1} {fx}. ಫಲಕ ಅದಕ್ಕೆ x ಕೂಡಿಸುತ್ತದೆ: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.op2":"x = {x} ಹಾಕು: f({x}) {e1} {fx}. ಫಲಕ ಅದರಿಂದ x ಕಳೆಯುತ್ತದೆ: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.op3":"x = {x} ಹಾಕು: f({x}) {e1} {fx}. ಫಲಕ ಅದನ್ನು x ಪಟ್ಟು ಮಾಡುತ್ತದೆ: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.op4":"x = {x} ಹಾಕು: f({x}) {e1} {fx}. ಫಲಕ ಅದನ್ನು x ಸಮ ಭಾಗಗಳಾಗಿ ಹಂಚುತ್ತದೆ: {hn}({x}) {e2} <b>{y}{uy}</b>.","sw.out":"x = {x} ಪ್ರದೇಶದ ({dom}) ಹೊರಗಿದೆ, ಆದ್ದರಿಂದ <b>ಹೊರಹರಿವು ಇಲ್ಲ</b>.","sw.outNeg":"ಈ ನಿಯಮ ಋಣ ಸಂಖ್ಯೆಯನ್ನು ತೆಗೆದುಕೊಳ್ಳಲಾರದು.","sw.out0":"ಸೊನ್ನೆಯಿಂದ (0) ಭಾಗಿಸಲಾಗದು.","sw.kpZY":"ಮುಖ್ಯ ಬಿಂದುಗಳು: ಇದು x-ಅಕ್ಷವನ್ನು {zs} ಎಂಬಲ್ಲಿ, y-ಅಕ್ಷವನ್ನು {yi} ಎಂಬಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ.","sw.kpZ":"ಮುಖ್ಯ ಬಿಂದುಗಳು: ಇದು x-ಅಕ್ಷವನ್ನು {zs} ಎಂಬಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ.","sw.kpNY":"ಮುಖ್ಯ ಬಿಂದುಗಳು: ಇದು x-ಅಕ್ಷವನ್ನು ಎಲ್ಲಿಯೂ ಛೇದಿಸುವುದಿಲ್ಲ, y-ಅಕ್ಷವನ್ನು {yi} ಎಂಬಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ.","sw.kpN":"ಮುಖ್ಯ ಬಿಂದುಗಳು: ಇದು x-ಅಕ್ಷವನ್ನು ಎಲ್ಲಿಯೂ ಛೇದಿಸುವುದಿಲ್ಲ.","sw.hl":"ಅತಿ ದೊಡ್ಡ ಮೌಲ್ಯ: {mx}, ಅತಿ ಚಿಕ್ಕದು: {mn}.","sw.none":"ಇಲ್ಲ","sw.aroc":"x = {x0} ಎಂಬಲ್ಲಿಂದ x = {x1} ಎಂಬಲ್ಲಿಯವರೆಗೆ ಸರಾಸರಿ ಬದಲಾವಣೆಯ ದರ: ({f1} − {f0}) ÷ ({x1} − {x0p}) {e} <b>{ar}</b>. ಅದು ಎರಡು ಬಿಂದುಗಳನ್ನು ಸೇರಿಸುವ ರೇಖೆಯ ಇಳಿಜಾರು.","sw.aroc0":"ಒಳಹರಿವು ಪ್ರದೇಶದ ಆರಂಭದಲ್ಲೇ ಇದೆ, ಆದ್ದರಿಂದ ಬದಲಾವಣೆಯ ದರ ಅಳೆಯಲು ಅಂತರವಿಲ್ಲ. x ಎಂಬ ಒಳಹರಿವನ್ನು ಇನ್ನಷ್ಟು ಮುಂದಕ್ಕೆ ಸರಿಸು.","sw.tr":"ಗೆರೆಗೆರೆಯ ವಕ್ರ ಆರಂಭದ ಆಕಾರ. ಹೊಸ ನಕ್ಷೆ {sl}, {ud} ಮತ್ತು {st}.","sw.slR":"{h} ಬಲಕ್ಕೆ ಸರಿಯುತ್ತದೆ","sw.slL":"{h} ಎಡಕ್ಕೆ ಸರಿಯುತ್ತದೆ","sw.sl0":"ಪಕ್ಕಕ್ಕೆ 0 ಸರಿಯುತ್ತದೆ","sw.up":"{b} ಮೇಲೆ ಹೋಗುತ್ತದೆ","sw.down":"{b} ಕೆಳಗೆ ಹೋಗುತ್ತದೆ","sw.st1":"ಹಿಗ್ಗುವುದಿಲ್ಲ","sw.stN":"{a} ಪಟ್ಟು ಎತ್ತರವಾಗಿ ಹಿಗ್ಗುತ್ತದೆ","sw.g0o":"ಹೊಸ ನಕ್ಷೆ f ಮತ್ತು x ಎರಡನ್ನೂ ಸಂಯೋಜಿಸುತ್ತದೆ.","sw.g0":"ನಕ್ಷೆ {shape}.","sw.sh0":"ಒಂದು ಸರಳ ರೇಖೆ","sw.sh1":"U ಆಕಾರ (ಎರಡು ಒಳಹರಿವುಗಳಿಗೆ ಒಂದೇ ಹೊರಹರಿವು ಇರಬಹುದು)","sw.sh2":"ಹೆಚ್ಚು ಹೆಚ್ಚು ನಿಧಾನವಾಗಿ ಬೆಳೆಯುವ ವಕ್ರ","sw.sh3":"ಪೂರ್ಣ ಮೆಟ್ಟಿಲುಗಳಾಗಿ ಜಿಗಿಯುವ ಮೆಟ್ಟಿಲು ಸಾಲು","sw.sh4":"V ಆಕಾರ","sw.sh5":"0 ಎಂಬಲ್ಲಿ ಜಿಗಿತಗಳಿರುವ ಮೂರು ಸಮತಟ್ಟು ತುಂಡುಗಳು","sw.sh6":"x = 0 ಎಂಬಲ್ಲಿ ಬಿಂದು ಇಲ್ಲದ ವಕ್ರ","sw.sh7":"ಒಂದು ಸಮತಟ್ಟು ರೇಖೆ: ಪ್ರತಿ ಒಳಹರಿವು {b} ಕೊಡುತ್ತದೆ","sw.just":"ಕೇವಲ {b}","sw.dr":"ಪ್ರದೇಶ: {dom}. ವ್ಯಾಪ್ತಿ: {rng}.","sw.drInf":"ಪ್ರದೇಶ: {dom}. ವ್ಯಾಪ್ತಿ: {rng} (∞ ಎಂದರೆ ಅದು ಕೊನೆಯಿಲ್ಲದೆ ಮುಂದುವರಿಯುತ್ತದೆ).","sw.try0":"ಮಾಡಿ ನೋಡು: ಒಳಹರಿವು x ಸರಿಸು. ನಕ್ಷೆಯ ಮೇಲಿನ ಹೊರಹರಿವು ಅದರೊಂದಿಗೆ ಚಲಿಸುತ್ತದೆ.","sw.try1":"ಮಾಡಿ ನೋಡು: b ಬದಲಿಸು. ನಕ್ಷೆ ಮೇಲೆ ಅಥವಾ ಕೆಳಗೆ ಸರಿಯುತ್ತದೆ, ಛೇದನ ಬಿಂದುಗಳೂ ಸರಿಯುತ್ತವೆ.","sw.try2":"ಮಾಡಿ ನೋಡು: x ಎಂಬ ಒಳಹರಿವನ್ನು ಇನ್ನಷ್ಟು ಮುಂದಕ್ಕೆ ಸರಿಸು. ವಕ್ರದ ಮೇಲೆ ಬದಲಾವಣೆಯ ದರ ಬದಲಾಗುತ್ತದೆ, ಸರಳ ರೇಖೆಯ ಮೇಲೆ ಬದಲಾಗುವುದಿಲ್ಲ.","sw.try3":"ಮಾಡಿ ನೋಡು: ಸರಿತ h ಬದಲಿಸು. ಇಡೀ ನಕ್ಷೆ ಎಡಕ್ಕೆ ಅಥವಾ ಬಲಕ್ಕೆ ಸರಿಯುತ್ತದೆ.",
  "g1":"ಕೋಷ್ಟಕದಿಂದ ಬದಲಾವಣೆಯ ದರ: x ನಲ್ಲಿ ಸಮ ಹೆಜ್ಜೆಗಳನ್ನು ತೆಗೆದುಕೊಂಡು ಪ್ರತಿ ಹೆಜ್ಜೆಗೆ ಸರಾಸರಿ ದರ Δy ÷ Δx ಕಂಡುಹಿಡಿಯಿರಿ. ದರಗಳು ಹೆಚ್ಚುತ್ತಾ ಹೋದರೆ ನಕ್ಷೆ ಮೇಲ್ಮುಖ ನಿಮ್ನ (x² ನಂತೆ ಮೇಲಕ್ಕೆ ಬಾಗುತ್ತದೆ); ಕಡಿಮೆಯಾದರೆ ಕೆಳಮುಖ ನಿಮ್ನ; ಸಮ ದರಗಳು ಎಂದರೆ ಸರಳರೇಖೆ.","qc":"x = 0, 1, 2, 3 ಕ್ಕೆ y = {y}. ಪ್ರತಿ ಹೆಜ್ಜೆಯಲ್ಲಿ ಸರಾಸರಿ ಬದಲಾವಣೆಯ ದರ ಕಂಡುಹಿಡಿಯಿರಿ. ನಕ್ಷೆ ಮೇಲ್ಮುಖ ನಿಮ್ನವೇ, ಕೆಳಮುಖ ನಿಮ್ನವೇ, ಸರಳರೇಖೆಯೇ?","sc1":"ಪ್ರತಿ ಹೆಜ್ಜೆಯಲ್ಲಿ ಸರಾಸರಿ ದರಗಳು (Δx = 1): {d}","sc.up":"ದರಗಳು ಹೆಚ್ಚುತ್ತಿವೆ","sc.down":"ದರಗಳು ಕಡಿಮೆಯಾಗುತ್ತಿವೆ","sc.lin":"ದರಗಳು ಸಮ","ac.up":"ಮೇಲ್ಮುಖ ನಿಮ್ನ","ac.down":"ಕೆಳಮುಖ ನಿಮ್ನ","ac.lin":"ಸರಳರೇಖೆ (ರೇಖೀಯ)",
  "p.op":"g(x) = x ಜೊತೆ ಸಂಯೋಜನೆ",
  "t1o":"ಒಳಹರಿವು {x} → f({x}) = {fx}, g({x}) = {x} → {h}({x}) = {hy}.",
  "t2s":"ಪ್ರದೇಶ (ಅನುಮತಿಸಿದ ಒಳಹರಿವುಗಳು): {dom}. ವ್ಯಾಪ್ತಿ (ಸಿಗುವ ಹೊರಹರಿವುಗಳು): {rng}.",
  "t3.abs":"ಮಾಪಾಂಕ ಫಲನ: x ≥ 0 ಆದರೆ |x| = x, x < 0 ಆದರೆ −x; ಆದ್ದರಿಂದ ನಕ್ಷೆ V ಆಕಾರ, ಅದರ ಮೂಲೆ (0, {b}). ಒಳಹರಿವುಗಳು x ಮತ್ತು −x ಒಂದೇ ಹೊರಹರಿವು ಕೊಡುತ್ತವೆ.",
  "t3.sgn":"ಚಿಹ್ನೆ ಫಲನ: x > 0 ಗೆ 𝗌𝗀𝗇(x) = 1, x = 0 ನಲ್ಲಿ 0, x < 0 ಗೆ −1. ಇಲ್ಲಿ ಹೊರಹರಿವುಗಳು {s2}, {b}, {s3} ಮಾತ್ರ: ನಕ್ಷೆ 0 ನಲ್ಲಿ ಜಿಗಿಯುತ್ತದೆ.",
  "t3.rat":"ಭಾಗಲಬ್ಧ (ವ್ಯುತ್ಕ್ರಮ) ಫಲನ: {a} ÷ x, x = 0 ನಲ್ಲಿ ವ್ಯಾಖ್ಯಾನವಿಲ್ಲ, ಆದ್ದರಿಂದ 0 ಪ್ರದೇಶದಲ್ಲಿಲ್ಲ. 0 ಹತ್ತಿರ ಹೊರಹರಿವುಗಳು ±∞ ಕಡೆಗೆ ಓಡುತ್ತವೆ; 0 ಯಿಂದ ದೂರದಲ್ಲಿ {b} ಹತ್ತಿರ ನೆಲೆಸುತ್ತವೆ.",
  "t3.con":"ಸ್ಥಿರ ಫಲನ: ಪ್ರತಿಯೊಂದು ಒಳಹರಿವಿಗೂ ಒಂದೇ ಹೊರಹರಿವು {b}; ಆದ್ದರಿಂದ ನಕ್ಷೆ ಅಡ್ಡ ರೇಖೆ, ವ್ಯಾಪ್ತಿ ಒಂದೇ ಸಂಖ್ಯೆ. ಏಕಾತ್ಮಕ ಫಲನ f(x) = x ಎಂದರೆ ax + b ನಲ್ಲಿ a = 1, b = 0.",
  "t5.op":"ಫಲನಗಳ ಬೀಜಗಣಿತ: {h}(x) = f(x) {ob} g(x). g(x) = x ಆದರೆ {h}(x) = {full}.",
  "t6.op":"f + g, f − g, f × g ಯ ಪ್ರದೇಶ f ಮತ್ತು g ಎರಡೂ ವ್ಯಾಖ್ಯಾನಗೊಂಡ ಸ್ಥಳ: {dom}.",
  "t6.div":"f ÷ g ಗೆ g(x) ≠ 0 ಕೂಡ ಬೇಕು, ಆದ್ದರಿಂದ x = 0 ಪ್ರದೇಶದಲ್ಲಿಲ್ಲ: {dom}.",
  "q1n":"ಫಲಕದಲ್ಲಿ: f(x) = {rule}, ಪ್ರದೇಶ {dom}. f({x}) ಮತ್ತು ವ್ಯಾಪ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1o":"ಫಲಕದಲ್ಲಿ: f(x) = {rule}, g(x) = x, ಪ್ರದೇಶ {dom}. {h}({x}) ಮತ್ತು {h} ನ ವ್ಯಾಪ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"f(x) = {f}, g(x) = {g}. (f + g)({k}), (f − g)({k}), (f × g)({k}) ಮತ್ತು (f ÷ g)({k}) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6":"|{u}|, 𝗌𝗀𝗇({u}), 𝗌𝗀𝗇(0), ⌊{v}⌋ ಮತ್ತು ⌊{w}⌋ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q7":"f(x) = {a} ÷ ({d}) ಯ ಪ್ರದೇಶ ಮತ್ತು ವ್ಯಾಪ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s7a":"ಛೇದ {d} ಸೊನ್ನೆ ಆಗಬಾರದು, ಆದ್ದರಿಂದ x ≠ {c}.",
  "s7b":"ಅಂಶ 0 ಅಲ್ಲದ ಭಿನ್ನರಾಶಿ ಎಂದಿಗೂ 0 ಆಗುವುದಿಲ್ಲ, ಉಳಿದ ಎಲ್ಲಾ ವಾಸ್ತವ ಬೆಲೆಗಳನ್ನು ಪಡೆಯುತ್ತದೆ.",
  "a7":"ಪ್ರದೇಶ ℝ − ｛{c}｝, ವ್ಯಾಪ್ತಿ ℝ − ｛0｝",
  "name":"ಫಲನಗಳು, ಪ್ರದೇಶ ಮತ್ತು ವ್ಯಾಪ್ತಿ",
  "fsub":"ಪ್ರದೇಶ = ಅನುಮತಿಸಿದ ಒಳಹರಿವುಗಳು · ವ್ಯಾಪ್ತಿ = ಸಿಗುವ ಹೊರಹರಿವುಗಳು",
  "idea":"ಫಲನ ಎಂದರೆ ಅನುಮತಿಸಿದ ಪ್ರತಿ ಒಳಹರಿವಿಗೆ ನಿಖರವಾಗಿ ಒಂದೇ ಹೊರಹರಿವು ಕೊಡುವ ನಿಯಮ.",
  "p.f":"ನಿಯಮ f(x)","p.a":"ಸಂಖ್ಯೆ a","p.b":"ಸಂಖ್ಯೆ b","p.x":"ಒಳಹರಿವು x","p.lo":"ಪ್ರದೇಶದ ಆರಂಭ","p.hi":"ಪ್ರದೇಶದ ಅಂತ್ಯ",
  "ex.taxi":"🚕 ಟ್ಯಾಕ್ಸಿ ದರ","ex.temp":"🌡️ °C → °F ಪರಿವರ್ತನೆ","ex.vending":"🥤 ಮಾರಾಟ ಯಂತ್ರ","ex.plant":"🌱 ಸಸ್ಯದ ಬೆಳವಣಿಗೆ",
  "taxi.x":"ದೂರ","taxi.y":"ದರ","temp.x":"°C ಅಳತೆ","temp.y":"°F ಅಳತೆ","vending.x":"ಹಾಕಿದ ಹಣ","vending.y":"ಬರುವ ತಿಂಡಿಗಳು","plant.x":"ವಯಸ್ಸು","plant.y":"ಎತ್ತರ",
  "u.day":"ದಿನಗಳು","v.rule":"ನಿಯಮ",
  "t1":"ಒಳಹರಿವು {x} → ನಿಯಮ f(x) = {rule} → ಹೊರಹರಿವು f({x}) = {y}.",
  "t1x":"x = {x} ಪ್ರದೇಶ {d0} ≤ x ≤ {d1} ದ ಹೊರಗಿದೆ, ಆದ್ದರಿಂದ ಇಲ್ಲಿ f({x}) ವ್ಯಾಖ್ಯಾನವಾಗಿಲ್ಲ.",
  "t2":"ಪ್ರದೇಶ (ಅನುಮತಿಸಿದ ಒಳಹರಿವುಗಳು): {d0} ≤ x ≤ {d1}. ವ್ಯಾಪ್ತಿ (ಸಿಗುವ ಹೊರಹರಿವುಗಳು): {r0} ≤ f(x) ≤ {r1}.",
  "t3.lin":"ಕೇಳಿ: ಯಾವ ಒಳಹರಿವು {Y} ಕೊಡುತ್ತದೆ? ನಿಯಮವನ್ನು ತಿರುಗಿಸಿ: x = ({Y} − {b}) ÷ {a} = {X}.",
  "t3.sq":"x² ಎಂದಿಗೂ ಋಣವಲ್ಲ, ಆದ್ದರಿಂದ f(−2) = f(2): ಎರಡು ಒಳಹರಿವುಗಳಿಗೆ ಒಂದೇ ಹೊರಹರಿವು ಇರಬಹುದು, ಆದರೂ ಇದು ಫಲನವೇ.",
  "t3.rt":"√x ಗೆ x ≥ 0 ಬೇಕು, ಆದ್ದರಿಂದ ಋಣ ಒಳಹರಿವು ಎಂದಿಗೂ ಪ್ರದೇಶದಲ್ಲಿರದು. ಹೊರಹರಿವುಗಳು ಮತ್ತಷ್ಟು ನಿಧಾನವಾಗಿ ಬೆಳೆಯುತ್ತವೆ.",
  "t3.st":"ಹೊರಹರಿವು ಪೂರ್ಣ ಮೆಟ್ಟಿಲುಗಳಲ್ಲಿ ಜಿಗಿಯುತ್ತದೆ: {lo} ರಿಂದ {hi} ಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಮೊದಲಿನವರೆಗೆ ಪ್ರತಿ ಒಳಹರಿವು {s} ಕೊಡುತ್ತದೆ.",
  "t4.taxi":"ಪ್ರತಿ ದೂರಕ್ಕೆ ನಿಖರವಾಗಿ ಒಂದೇ ದರ: ಒಂದು ಒಳಹರಿವು, ಒಂದು ಹೊರಹರಿವು. ಅದೇ ಇದನ್ನು ಫಲನವನ್ನಾಗಿಸುತ್ತದೆ.",
  "t4.temp":"°F = 1.8 × °C + 32 ದಿನವೂ ಬಳಸುವ ಫಲನ; −40 ರಲ್ಲಿ ಎರಡೂ ಮಾಪಕಗಳು ಒಂದೇ ಸಂಖ್ಯೆ ತೋರಿಸುತ್ತವೆ.",
  "t4.vending":"ಮಾರಾಟ ಯಂತ್ರ ನಿಜವಾದ ಫಲನ ಯಂತ್ರ: ಅದೇ ಹಣ ಹಾಕಿದರೆ ಯಾವಾಗಲೂ ಅದೇ ತಿಂಡಿಗಳು ಬರುತ್ತವೆ.",
  "t4.plant":"ಪ್ರತಿ ವಯಸ್ಸಿಗೆ ಒಂದೇ ಎತ್ತರ. ವಯಸ್ಸಾದಂತೆ ಬೆಳವಣಿಗೆ ನಿಧಾನವಾಗುತ್ತದೆ, ಅದಕ್ಕೇ ಸರಳರೇಖೆಗಿಂತ ವಕ್ರರೇಖೆ ಚೆನ್ನಾಗಿ ಹೊಂದುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: f(x) = {rule}, ಪ್ರದೇಶ {d0} ≤ x ≤ {d1}. f({x}) ಮತ್ತು ವ್ಯಾಪ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1x":"f({x}) ವ್ಯಾಖ್ಯಾನವಾಗಿಲ್ಲ: {x} ಪ್ರದೇಶದ ಹೊರಗಿದೆ",
  "q2":"f(x) = {f}. f({p}) ಮತ್ತು f({q}) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"f(x) = √(x − {k}) ಯ ಪ್ರದೇಶ ಯಾವುದು?",
  "s3a":"√ ಒಳಗಿನ ಸಂಖ್ಯೆ ಋಣವಾಗಿರಬಾರದು: x − {k} ≥ 0",
  "q4":"f(x) = x² + {c}, −{m} ≤ x ≤ {n}. ವ್ಯಾಪ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4a":"ಅತಿ ಚಿಕ್ಕ ಹೊರಹರಿವು x = 0 ಯಲ್ಲಿ: f(0) = {c}",
  "s4b":"ಅತಿ ದೊಡ್ಡ ಹೊರಹರಿವು 0 ಯಿಂದ ದೂರದ ತುದಿಯಲ್ಲಿ: f({n}) = {n}² + {c} = {t}",
  "c.dom":"ಪ್ರದೇಶ","c.rng":"ವ್ಯಾಪ್ತಿ","c.no":"ವ್ಯಾಖ್ಯಾನವಿಲ್ಲ","c.in":"ಒಳಹರಿವು","c.out":"ಹೊರಹರಿವು",
  "p.sh":"ತೋರಿಸಿ","p.h":"ಅಡ್ಡ ಸರಿತ h",
  "ex.ball":"⚽ ಚೆಂಡಿನ ಎತ್ತರ: ಮುಖ್ಯ ಲಕ್ಷಣಗಳು","ex.phone":"📱 ಫೋನ್ ಡೇಟಾ: ಸರಾಸರಿ ಬದಲಾವಣೆ ದರ","ex.ramp":"🛹 ಸ್ಕೇಟ್ ಇಳಿಜಾರು: ನಕ್ಷೆ ಸರಿಸುವುದು","ex.walk":"🚶 ಅಂಗಡಿಗೆ ನಡಿಗೆ: ಕಥೆ ನಕ್ಷೆ",
  "ball.x":"ಸಮಯ","ball.y":"ಎತ್ತರ","phone.x":"ವಾರ","phone.y":"ಬಳಸಿದ ಡೇಟಾ","ramp.x":"ಸ್ಥಾನ","ramp.y":"ಎತ್ತರ","walk.x":"ನಿಮಿಷ","walk.y":"ಮನೆಯಿಂದ ದೂರ",
  "t4.ball":"ಮುಖ್ಯ ಲಕ್ಷಣಗಳು ನಕ್ಷೆಯ ಕಥೆ ಹೇಳುತ್ತವೆ: ಅಕ್ಷಗಳನ್ನು ಎಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ, ಎಲ್ಲಿ ಅತಿ ಎತ್ತರ ಅಥವಾ ತಗ್ಗು, ಎಲ್ಲಿ ಏರುತ್ತದೆ ಅಥವಾ ಇಳಿಯುತ್ತದೆ.",
  "t4.phone":"ಸರಾಸರಿ ಬದಲಾವಣೆ ದರ = ಫಲಿತದ ಬದಲಾವಣೆ ÷ ಒಳಹರಿವಿನ ಬದಲಾವಣೆ: ವಕ್ರದ ಎರಡು ಬಿಂದುಗಳನ್ನು ಜೋಡಿಸುವ ರೇಖೆಯ ಇಳಿಜಾರು.",
  "t4.ramp":"ನಕ್ಷೆ ಸರಿಸುವುದು: f(x) + k ಮೇಲೆತ್ತುತ್ತದೆ, f(x − h) ಬಲಕ್ಕೆ ಸರಿಸುತ್ತದೆ, a·f(x) ಹಿಗ್ಗಿಸುತ್ತದೆ, −f(x) x-ಅಕ್ಷದಲ್ಲಿ ತಿರುಗಿಸುತ್ತದೆ.",
  "t4.walk":"ಕಥೆ ನಕ್ಷೆ: ದೂರ ಹೋಗುವುದು (ಏರುತ್ತದೆ), ನಿಲ್ಲುವುದು (ಸಮತಟ್ಟು), ಹಿಂದಿರುಗುವುದು (ಇಳಿಯುತ್ತದೆ). ನೇರ ತುಂಡುಗಳೆಂದರೆ ಸ್ಥಿರ ವೇಗ.",
  "none":"ಇಲ್ಲ","v.zeros":"x-ಅಂತಃಖಂಡಗಳು (ಶೂನ್ಯಗಳು)","v.yint":"y-ಅಂತಃಖಂಡ","v.max":"ಗರಿಷ್ಠ ಮೌಲ್ಯ","v.min":"ಕನಿಷ್ಠ ಮೌಲ್ಯ","v.sym":"ಸಮಮಿತಿ","sym.e":"ಸಮ: f(−x) = f(x)","sym.o":"ಬೆಸ: f(−x) = −f(x)","sym.n":"ಸಮವೂ ಅಲ್ಲ, ಬೆಸವೂ ಅಲ್ಲ",
  "v.aroc":"{a} ರಿಂದ {b} ವರೆಗೆ ಸರಾಸರಿ ಬದಲಾವಣೆ ದರ","v.tr":"ರೂಪಾಂತರಿತ ನಕ್ಷೆ","v.story":"ಕಥೆ","story.sum":"{t} ನಿಮಿಷದಲ್ಲಿ {d} m ನಡೆದು, 5 ನಿಮಿಷ ನಿಂತು, ಹಿಂದಿರುಗುತ್ತಾರೆ",
  "k1":"{inc} ನಲ್ಲಿ ಏರಿಕೆ; {dec} ನಲ್ಲಿ ಇಳಿಕೆ.","k2":"ಶೂನ್ಯಗಳು (x-ಅಂತಃಖಂಡಗಳು): {z}; y-ಅಂತಃಖಂಡ: {yi}; ಈ ಪ್ರದೇಶದಲ್ಲಿ ಗರಿಷ್ಠ ಮೌಲ್ಯ {mx}, ಕನಿಷ್ಠ {mn}.",
  "k3e":"ಸಮ ಉತ್ಪನ್ನ: ನಕ್ಷೆ y-ಅಕ್ಷದ ಸುತ್ತ ಸಮಮಿತ, f(−x) = f(x).","k3o":"ಬೆಸ ಉತ್ಪನ್ನ: ನಕ್ಷೆ ಮೂಲಬಿಂದುವಿನ ಸುತ್ತ ಸಮಮಿತ, f(−x) = −f(x).","k3n":"ಇಲ್ಲಿ ನಿಯಮ ಸಮವೂ ಅಲ್ಲ, ಬೆಸವೂ ಅಲ್ಲ.",
  "r1":"x = {a0} ರಿಂದ x = {a1} ವರೆಗೆ ಸರಾಸರಿ ಬದಲಾವಣೆ ದರ: (f({a1}) − f({a0})) ÷ ({a1} − {a0}) = ({f1} − {f0}) ÷ ({a1} − {a0}) = {m}.","r2":"ಇದು ಎರಡು ಬಿಂದುಗಳ ಮೂಲಕ ಹೋಗುವ ಛೇದಕ ರೇಖೆಯ ಇಳಿಜಾರು; ನೇರ ರೇಖೆಗೆ ಎಲ್ಲೆಡೆ ಒಂದೇ, ವಕ್ರಕ್ಕೆ ಬದಲಾಗುತ್ತದೆ.",
  "x1r":"f(x − {h}) ನಕ್ಷೆಯನ್ನು {h} ಘಟಕ ಬಲಕ್ಕೆ ಸರಿಸುತ್ತದೆ.","x1l":"f(x + {h}) ನಕ್ಷೆಯನ್ನು {h} ಘಟಕ ಎಡಕ್ಕೆ ಸರಿಸುತ್ತದೆ.","x10":"h = 0: ಪಕ್ಕದ ಸರಿತ ಇಲ್ಲ. ನಕ್ಷೆ ಸರಿಸಲು h ಬದಲಿಸಿ.",
  "x2":"+ {k} ಅದನ್ನು {k} ಮೇಲೆ ಅಥವಾ ಕೆಳಗೆ ಸರಿಸುತ್ತದೆ; ಅಂಶ {s} ಅದನ್ನು ಲಂಬವಾಗಿ ಹಿಗ್ಗಿಸುತ್ತದೆ (1 ಕ್ಕಿಂತ ಹೆಚ್ಚು) ಅಥವಾ ಕುಗ್ಗಿಸುತ್ತದೆ (1 ಕ್ಕಿಂತ ಕಡಿಮೆ).","x3":"ಚುಕ್ಕೆ ವಕ್ರ ಮೂಲ f₀(x); ಪ್ರತಿ ಬಿಂದು ಒಂದೇ ನಿಯಮದಿಂದ ಚಲಿಸುತ್ತದೆ.",
  "w1":"0 ರಿಂದ {t1} ನಿಮಿಷ ಏರಿಕೆ (ನಿಮಿಷಕ್ಕೆ {v} m ವೇಗದಲ್ಲಿ ದೂರ ಹೋಗುವುದು), {t1} ರಿಂದ {t2} ಸ್ಥಿರ (ಅಂಗಡಿಯಲ್ಲಿ, ಮನೆಯಿಂದ {d} m), {t2} ರಿಂದ {t3} ಇಳಿಕೆ (ಹಿಂದಿರುಗುವುದು).","w2":"ಕೇಳಿ: ಓಡಿ ಹಿಂದಿರುಗಿದರೆ ನಕ್ಷೆ ಹೇಗಿರುತ್ತದೆ? ಯಾವ ತುಂಡು ಕಡಿದಾಗುತ್ತದೆ?",
  "c.sh1":"ಮುಖ್ಯ ಲಕ್ಷಣಗಳು","c.sh2":"ಸರಾಸರಿ ಬದಲಾವಣೆ ದರ","c.sh3":"ನಕ್ಷೆಯ ರೂಪಾಂತರಗಳು","c.sh4":"ಕಥೆ ನಕ್ಷೆ","c.max":"ಗರಿಷ್ಠ","c.min":"ಕನಿಷ್ಠ","c.slope":"ಇಳಿಜಾರು {m}",
  "c.walk1":"ನಡಿಗೆ","c.walk2":"ಅಂಗಡಿಯಲ್ಲಿ","c.walk3":"ಹಿಂದಿರುಗುವ ನಡಿಗೆ","c.tmin":"ಸಮಯ (ನಿಮಿಷ)","c.dist":"ಮನೆಯಿಂದ ದೂರ (m)","c.inc":"ಏರಿಕೆ","c.dec":"ಇಳಿಕೆ","c.speed":"ನಡಿಗೆ: ನಿಮಿಷಕ್ಕೆ {v} m",
  "q8":"f(x) = {a}x² ಗೆ x = {p} ರಿಂದ x = {q} ವರೆಗೆ ಸರಾಸರಿ ಬದಲಾವಣೆ ದರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q9":"g(x) = {a}f(x {h}) {k} ನ ನಕ್ಷೆ f(x) ನ ನಕ್ಷೆಯಿಂದ ಹೇಗೆ ಬರುತ್ತದೆ? f ನ ಬಿಂದು (0, 0) ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತದೆ?","s9r":"x − {h}: {h} ಬಲಕ್ಕೆ","s9l":"x + {h}: {h} ಎಡಕ್ಕೆ","s9u":"+ {k}: {k} ಮೇಲೆ","s9d":"− {k}: {k} ಕೆಳಗೆ","s9s":"× {a}: ಲಂಬವಾಗಿ {a} ಪಟ್ಟು ಹಿಗ್ಗುವಿಕೆ","s9n":"ಲಂಬ ಹಿಗ್ಗುವಿಕೆ ಇಲ್ಲ",
  "q10":"ಆಶಾ ನಿಮಿಷಕ್ಕೆ {v} m ವೇಗದಲ್ಲಿ {t} ನಿಮಿಷ ಅಂಗಡಿಗೆ ನಡೆದು, 5 ನಿಮಿಷ ಕಾಯ್ದು, ಅದೇ ವೇಗದಲ್ಲಿ ಮನೆಗೆ ಮರಳುತ್ತಾಳೆ. ದೂರ–ಸಮಯ ನಕ್ಷೆ ವಿವರಿಸಿ.","s10a":"{t} ನಿಮಿಷದ ನಂತರ ಮನೆಯಿಂದ {d} m","s10b":"0–{t} ಏರಿಕೆ, {t}–{t2} ಸ್ಥಿರ, {t2}–{t3} ಇಳಿಕೆ","a10":"{d} m ವರೆಗೆ ಏರಿ, ಸ್ಥಿರವಾಗಿ, 0 ಗೆ ಮರಳುತ್ತದೆ"
 }
},
kw:{
  en:{law:["function","f(x)","domain","mapping","codomain","modulus function","signum","greatest integer function","reciprocal function","rational function","constant function","identity function","sum of functions","product of functions","quotient of functions","difference of functions"],
    fstd:["modulus function","signum","greatest integer function","reciprocal function","constant function","identity function","sum of functions","product of functions","quotient of functions","difference of functions"],
    absw:["modulus","absolute value","|x|"],sgnw:["signum","sgn"],ratw:["reciprocal","rational function","1/x"],conw:["constant function"],sumw:["sum of functions","f + g"],difw:["difference of functions","f - g","f − g"],prodw:["product of functions","f × g","fg"],quow:["quotient of functions","f ÷ g","f/g"],
    shkf:["key features","intercepts","increasing","decreasing","maximum","minimum","even or odd"],shar:["average rate of change","rate of change"],shtr:["shift","transformation","f(x + ","f(x - ","f(x − ","stretch"],shst:["story graph","walk to the shop","sketch the graph"],ex:{ball:["ball height","key features"],phone:["phone data","average rate of change"],ramp:["skate ramp","shift the graph","translate the graph"],walk:["story graph","walk to the shop","distance-time story"],taxi:["taxi","cab","fare"],temp:["temperature","celsius","fahrenheit","conversion"],vending:["vending","snack","machine"],plant:["plant","growth","grow"]},
    param:{x:["input"],a:["multiplier"],b:["constant"]},
    fw:["function","domain","codomain","mapping","function machine"],
    xw:["input","x =","x=","for ","at "],dw:["domain up to","up to","at most","limit"],aw:["price","rate","per ","each"],awa:["per ","each"],bw:["start","base","fixed"],bwa:["to start","start","fixed"]},
  es:{law:["función","dominio","recorrido","valor absoluto","función signo","parte entera","función constante","suma de funciones","producto de funciones","cociente de funciones"],
    fstd:["función valor absoluto","función signo","función constante","función recíproca","suma de funciones","producto de funciones","cociente de funciones","diferencia de funciones"],
    absw:["valor absoluto","módulo"],sgnw:["signo"],ratw:["recíproca","racional"],conw:["constante"],sumw:["suma de funciones"],difw:["diferencia de funciones"],prodw:["producto de funciones"],quow:["cociente de funciones"],
    shkf:["rasgos clave","creciente","decreciente","par o impar"],shar:["tasa media de cambio"],shtr:["desplazamiento","mover la gráfica","transformación"],shst:["gráfica de una historia","paseo a la tienda"],ex:{ball:["altura del balón","rasgos clave"],phone:["datos del móvil","tasa media de cambio"],ramp:["rampa de patinaje","mover la gráfica"],walk:["gráfica de una historia","paseo a la tienda"],taxi:["taxi","tarifa"],temp:["temperatura","conversión","celsius","fahrenheit"],vending:["expendedora","golosina","máquina"],plant:["planta","crecimiento","crece"]},
    param:{x:["entrada"]},
    fw:["función","funcion","dominio","recorrido"],
    xw:["entrada","para "],dw:["hasta"],aw:["precio","por ","cada"],awa:["por ","cada"],bw:["inicio","base","fijo"],bwa:["al inicio","fijo"]},
  hi:{law:["फलन","प्रांत","परिसर","मापांक फलन","चिह्न फलन","महत्तम पूर्णांक","अचर फलन","परिमेय फलन","व्युत्क्रम फलन"],
    fstd:["मापांक फलन","चिह्न फलन","अचर फलन","व्युत्क्रम फलन","परिमेय फलन","फलनों का"],
    absw:["मापांक"],sgnw:["चिह्न फलन","चिन्ह फलन"],ratw:["परिमेय","व्युत्क्रम"],conw:["अचर"],sumw:["फलनों का योग"],difw:["फलनों का अंतर"],prodw:["फलनों का गुणनफल"],quow:["फलनों का भागफल"],
    shkf:["मुख्य विशेषताएँ","वर्धमान","ह्रासमान","सम या विषम"],shar:["औसत परिवर्तन दर"],shtr:["आलेख खिसका","रूपांतरण"],shst:["कहानी आलेख","दुकान तक सैर"],ex:{ball:["गेंद की ऊँचाई","मुख्य विशेषताएँ"],phone:["फ़ोन डेटा","औसत परिवर्तन दर"],ramp:["स्केट ढलान","आलेख खिसका"],walk:["कहानी आलेख","दुकान तक सैर"],taxi:["टैक्सी","किराया"],temp:["तापमान","रूपांतरण","सेल्सियस","फ़ारेनहाइट"],vending:["वेंडिंग","मशीन","नाश्ता"],plant:["पौधा","पौधे","वृद्धि"]},
    param:{x:["निवेश"]},
    fw:["फलन","प्रांत","परिसर"],
    xw:["निवेश"],dw:["तक"],aw:["कीमत","प्रति"],awa:["प्रति"],bw:["शुरुआत"],bwa:["शुरुआत"]},
  te:{law:["ప్రమేయం","ప్రమేయ","మాపాంక ప్రమేయ","సంకేత ప్రమేయ","స్థిర ప్రమేయ","అకరణీయ ప్రమేయ","వ్యుత్క్రమ ప్రమేయ"],
    fstd:["మాపాంక ప్రమేయ","సంకేత ప్రమేయ","స్థిర ప్రమేయ","వ్యుత్క్రమ ప్రమేయ","అకరణీయ ప్రమేయ","ప్రమేయాల"],
    absw:["మాపాంక"],sgnw:["సంకేత ప్రమేయ"],ratw:["అకరణీయ","వ్యుత్క్రమ"],conw:["స్థిర ప్రమేయ"],sumw:["ప్రమేయాల మొత్తం","ప్రమేయాల మొత్త"],difw:["ప్రమేయాల వ్యత్యాస"],prodw:["ప్రమేయాల లబ్ధ"],quow:["ప్రమేయాల భాగఫల"],
    shkf:["ముఖ్య లక్షణాలు","వర్ధమాన","క్షీణ"],shar:["సగటు మార్పు రేటు"],shtr:["గ్రాఫ్ జరప","రూపాంతర"],shst:["కథ గ్రాఫ్","దుకాణానికి నడక"],ex:{ball:["బంతి ఎత్తు","ముఖ్య లక్షణాలు"],phone:["ఫోన్ డేటా","సగటు మార్పు రేటు"],ramp:["స్కేట్ వాలు","గ్రాఫ్ జరప"],walk:["కథ గ్రాఫ్","దుకాణానికి నడక"],taxi:["టాక్సీ","ఛార్జీ"],temp:["ఉష్ణోగ్రత","మార్పిడి","సెల్సియస్"],vending:["వెండింగ్","యంత్రం","తినుబండార"],plant:["మొక్క","పెరుగుదల"]},
    param:{x:["ఇన్‌పుట్"]},
    fw:["ప్రమేయం","ప్రమేయ"],
    xw:["ఇన్‌పుట్"],dw:["వరకు"],aw:["ధర","ప్రతి"],awa:["ప్రతి"],bw:["మొదట"],bwa:["మొదట"]},
  ta:{law:["சார்பு","சார்பகம்","வீச்சகம்","மட்டுச் சார்பு","குறிச் சார்பு","மாறிலிச் சார்பு","விகிதமுறு சார்பு"],
    fstd:["மட்டுச் சார்பு","குறிச் சார்பு","மாறிலிச் சார்பு","விகிதமுறு சார்பு","சார்புகளின்"],
    absw:["மட்டு"],sgnw:["குறிச் சார்பு"],ratw:["விகிதமுறு","தலைகீழ்"],conw:["மாறிலிச் சார்பு","மாறிலி சார்பு"],sumw:["சார்புகளின் கூட்டல்"],difw:["சார்புகளின் கழித்தல்"],prodw:["சார்புகளின் பெருக்கல்"],quow:["சார்புகளின் வகுத்தல்"],
    shkf:["முக்கியப் பண்புகள்","ஏறுமுகம்","இறங்குமுகம்"],shar:["சராசரி மாறுவீதம்"],shtr:["வரைபடத்தை நகர்த்த","உருமாற்ற"],shst:["கதை வரைபடம்","கடைக்கு நடை"],ex:{ball:["பந்தின் உயரம்","முக்கியப் பண்புகள்"],phone:["கைபேசித் தரவு","சராசரி மாறுவீதம்"],ramp:["சறுக்குச் சரிவு","வரைபடத்தை நகர்த்த"],walk:["கதை வரைபடம்","கடைக்கு நடை"],taxi:["டாக்ஸி","கட்டண"],temp:["வெப்பநிலை","மாற்றம்","செல்சியஸ்"],vending:["விற்பனை இயந்திர","தின்பண்ட"],plant:["செடி","வளர்ச்சி"]},
    param:{x:["உள்ளீடு"]},
    fw:["சார்பு","சார்பகம்","வீச்சகம்"],
    xw:["உள்ளீடு"],dw:["வரை"],aw:["விலை","ஒவ்வொரு"],awa:["ஒவ்வொரு"],bw:["தொடக்க"],bwa:["தொடக்க"]},
  kn:{law:["ಫಲನ","ಮಾಪಾಂಕ ಫಲನ","ಚಿಹ್ನೆ ಫಲನ","ಸ್ಥಿರ ಫಲನ","ಭಾಗಲಬ್ಧ ಫಲನ"],
    fstd:["ಮಾಪಾಂಕ ಫಲನ","ಚಿಹ್ನೆ ಫಲನ","ಸ್ಥಿರ ಫಲನ","ಭಾಗಲಬ್ಧ ಫಲನ","ಫಲನಗಳ"],
    absw:["ಮಾಪಾಂಕ"],sgnw:["ಚಿಹ್ನೆ ಫಲನ"],ratw:["ಭಾಗಲಬ್ಧ","ವ್ಯುತ್ಕ್ರಮ"],conw:["ಸ್ಥಿರ ಫಲನ"],sumw:["ಫಲನಗಳ ಮೊತ್ತ"],difw:["ಫಲನಗಳ ವ್ಯತ್ಯಾಸ"],prodw:["ಫಲನಗಳ ಗುಣಲಬ್ಧ"],quow:["ಫಲನಗಳ ಭಾಗಲಬ್ಧ"],
    shkf:["ಮುಖ್ಯ ಲಕ್ಷಣಗಳು","ಏರಿಕೆ","ಇಳಿಕೆ"],shar:["ಸರಾಸರಿ ಬದಲಾವಣೆ ದರ"],shtr:["ನಕ್ಷೆ ಸರಿಸ","ರೂಪಾಂತರ"],shst:["ಕಥೆ ನಕ್ಷೆ","ಅಂಗಡಿಗೆ ನಡಿಗೆ"],ex:{ball:["ಚೆಂಡಿನ ಎತ್ತರ","ಮುಖ್ಯ ಲಕ್ಷಣಗಳು"],phone:["ಫೋನ್ ಡೇಟಾ","ಸರಾಸರಿ ಬದಲಾವಣೆ ದರ"],ramp:["ಸ್ಕೇಟ್ ಇಳಿಜಾರು","ನಕ್ಷೆ ಸರಿಸ"],walk:["ಕಥೆ ನಕ್ಷೆ","ಅಂಗಡಿಗೆ ನಡಿಗೆ"],taxi:["ಟ್ಯಾಕ್ಸಿ","ದರ"],temp:["ತಾಪಮಾನ","ಪರಿವರ್ತನೆ","ಸೆಲ್ಸಿಯಸ್"],vending:["ಮಾರಾಟ ಯಂತ್ರ","ತಿಂಡಿ"],plant:["ಸಸ್ಯ","ಬೆಳವಣಿಗೆ"]},
    param:{x:["ಒಳಹರಿವು"]},
    fw:["ಫಲನ"],
    xw:["ಒಳಹರಿವು"],dw:["ವರೆಗೆ"],aw:["ಬೆಲೆ","ಪ್ರತಿ"],awa:["ಪ್ರತಿ"],bw:["ಆರಂಭ"],bwa:["ಆರಂಭ"]}
}
});
})(window.TB);
