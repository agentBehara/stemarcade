// Hyperbolic Functions: sinh, cosh, tanh, Osborn's Rule, Inverses and the Catenary — STEM Arcade Teacher Board topic. One file = one topic: scene,
// numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='hyperbolic', tx=TB.tr(ID), J='⁠';
// word joiner after "sin", "cos", "tan", "sec" keeps the names readable but not Latin words to the language checks
const SH='sin'+J+'h', CH='cos'+J+'h', TH='tan'+J+'h', SC='se'+J+'c', SCH='se'+J+'c'+J+'h', AS='ar'+J+SH, AC='ar'+J+CH, AT='ar'+J+TH;
const MD=['½(eˣ ± e⁻ˣ)','y = '+SH+', '+CH+', '+TH,CH+'² − '+SH+'² = 1',AS+' x = ln(x + √(x² + 1))','d/dx, ∫','y = a·'+CH+'(x ÷ a)'];
const MK=['def','gr','osb','inv','calc','cat'], mi=v=>Math.max(0,MD.indexOf(v));
const sh=Math.sinh, ch=Math.cosh, th=Math.tanh, ash=x=>Math.log(x+Math.sqrt(x*x+1)), ach=x=>x>=1?Math.log(x+Math.sqrt(x*x-1)):NaN, ath=x=>Math.abs(x)<1?0.5*Math.log((1+x)/(1-x)):NaN;
const OSB=[['cos²x + sin²x = 1',CH+'²x − '+SH+'²x = 1'],['1 + tan²x = '+SC+'²x','1 − '+TH+'²x = '+SCH+'²x'],['sin 2x = 2 sin x cos x',SH+' 2x = 2 '+SH+' x '+CH+' x'],['cos 2x = 1 − 2 sin²x',CH+' 2x = 1 + 2 '+SH+'²x']];
TB.topic({
id:ID, subj:'math', ord:173, short:CH+'²x − '+SH+'²x = 1',
hint:[],
route:[{re:'sinh|cosh|tanh|hyperbolic (function|sine|cosine|tangent)|\\bcatenar(y|ies)|osborn|arsinh|arcosh|artanh|funci[oó]n(es)? hiperb[oó]lica|seno hiperb[oó]lico|coseno hiperb[oó]lico|tangente hiperb[oó]lica|\\bcatenaria',kw:'hyw',s:45}],
formula:SH+' x = ½(eˣ − e⁻ˣ),  '+CH+' x = ½(eˣ + e⁻ˣ),  '+TH+' x = '+SH+' x ÷ '+CH+' x',
params:{ md:{l:'p.md',choice:MD}, x:{l:'p.x',u:'',min:-3,max:3,step:0.05}, a:{l:'p.a',u:'m',min:0.5,max:10,step:0.1,kind:'length'}, w:{l:'p.w',u:'m',min:1,max:20,step:0.5,kind:'length'} },
examples:[
  {id:'lines',set:{md:MD[5],x:1,a:8,w:10}},
  {id:'arch',set:{md:MD[5],x:1,a:3,w:5},inv:true},
  {id:'skydive',set:{md:MD[1],x:1.2,a:2,w:5}},
  {id:'calc',set:{md:MD[3],x:2,a:2,w:5}},
  {id:'rule',set:{md:MD[2],x:1,a:2,w:5}},
  {id:'chain',set:{md:MD[4],x:1,a:2,w:5}},
  {id:'growth',set:{md:MD[0],x:1.5,a:2,w:5}}
],
calc(p){ const mo=mi(p.md), x=p.x, a=p.a, w=p.w;
  const R={mo,x,ex:Math.exp(x),emx:Math.exp(-x),s:sh(x),c:ch(x),t:th(x),as:ash(x),ac:ach(x),at:ath(x)};
  R.id1=R.c*R.c-R.s*R.s; R.sech2=1/(R.c*R.c);
  R.sag=a*(ch(w/a)-1); R.len=2*a*sh(w/a); R.H=a*ch(w/a); R.slope=sh(w/a); R.ang=Math.atan(R.slope)*180/Math.PI;
  return R; },
vals(p,r,e){ const mo=r.mo, f=v=>fmt(v,4);
  if(mo===0) return [['x',fmt(p.x)],['eˣ',f(r.ex)],['e⁻ˣ',f(r.emx)],[SH+' x',f(r.s)],[CH+' x',f(r.c)]];
  if(mo===1) return [['x',fmt(p.x)],[SH+' x',f(r.s)],[CH+' x',f(r.c)],[TH+' x',f(r.t)]];
  if(mo===2) return [['x',fmt(p.x)],[CH+'² − '+SH+'²',f(r.id1)],['1 − '+TH+'²',f(1-r.t*r.t)],[SCH+'²x',f(r.sech2)]];
  if(mo===3) return [['x',fmt(p.x)],[AS+' x',f(r.as)],[AC+' x',isFinite(r.ac)?f(r.ac):tx('v.none')+' (x < 1)'],[AT+' x',isFinite(r.at)?f(r.at):tx('v.none')+' (|x| ≥ 1)']];
  if(mo===4) return [['x',fmt(p.x)],['d/dx '+CH+' x = '+SH+' x',f(r.s)],['d/dx '+TH+' x = '+SCH+'²x',f(r.sech2)],['∫₀ˣ dt ÷ √(t² + 1)',f(r.as)]];
  return [['a',fmt(p.a)+' m'],[tx('v.span'),fmt(2*p.w)+' m'],[tx('v.sag'),fmt(r.sag,3)+' m'],[tx('v.len'),fmt(r.len,3)+' m'],[tx('v.ang'),fmt(r.ang,1)+'°']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,e){ const mo=r.mo, f=v=>fmt(v,3).replace(/^-/,'−'), x=fmt(p.x).replace(/^-/,'−'), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(['lines','arch','skydive','calc','rule','chain','growth'].includes(e.id)?S('ex.'+e.id,{w:fmt(2*p.w)}):undefined);
  out.push(S('idea'));
  if(mo===5){ out.push(S('cat',{a:fmt(p.a)}));
    out.push(S(e.inv?'catInv':'catHang',{sag:fmt(r.sag,2),len:fmt(r.len,2),ang:fmt(r.ang,1)}));
    out.push(S('try5')); return out; }
  const v={x,ex:f(r.ex),emx:f(r.emx),c:f(r.c),s:f(r.s),t:f(r.t),s2:r.s<0?'('+f(r.s)+')':f(r.s),id1:f(r.id1),as:f(r.as),ac:f(r.ac)};
  out.push(mo===0?S('m0',v):mo===1?S('m1',v):mo===2?S('m2',v):mo===3?S('m3',v)+' '+(isFinite(r.ac)?S('acY',v):S('acN')):S('m4',v));
  out.push(S('try'));
  return out; },
talk(p,r,e){ const f=v=>fmt(v,4), o={x:fmt(p.x),ex:f(r.ex),emx:f(r.emx),s:f(r.s),c:f(r.c),t:f(r.t),as:f(r.as),ac:f(r.ac),at:f(r.at),id:f(r.id1),a:fmt(p.a),w:fmt(p.w),W:fmt(2*p.w),sag:fmt(r.sag,3),len:fmt(r.len,3),ang:fmt(r.ang,1)};
  return [tx('t1.'+MK[r.mo],o),tx('t2.'+MK[r.mo],o),tx('t3'),tx('t4.'+e.id)]; },
draw(c,W,H,p,r,t,e){
  sky(c,W,H); c.save(); const fin=t>=999, mo=r.mo, ph=fin?1:(t%6)/6;
  label(c,{lines:'⚡',arch:'🏛️',skydive:'🪂',calc:'🧮',rule:'📐',chain:'⛓️',growth:'📈'}[e.id]+' '+tx('c.m.'+MK[mo]),220,28,THEME.gold,17);
  if(mo===5){ // catenary between two poles (or an arch upside down)
    const a=p.a, w=p.w, x0=80, x1=620, gy=470, top=80, sc=Math.min((x1-x0)/(2*w),(gy-top-40)/Math.max(r.sag+a*0.2,0.5)), cx=(x0+x1)/2;
    const inv=!!e.inv, Yc=y=>inv?gy-(r.H-y)*sc:top+(r.H-y)*sc;
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(40,gy); c.lineTo(660,gy); c.stroke();
    if(!inv){ [-1,1].forEach(sd=>{ const px=cx+sd*w*sc; c.fillStyle=THEME.muted; c.fillRect(px-5,Yc(r.H)-4,10,gy-Yc(r.H)+4); }); }
    // parabola through the same three points, for comparison
    c.setLineDash([7,6]); c.strokeStyle=THEME.fric; c.lineWidth=2; c.beginPath(); for(let i=0;i<=80;i++){ const x=-w+2*w*i/80, y=a+r.sag*(x*x)/(w*w); i?c.lineTo(cx+x*sc,Yc(y)):c.moveTo(cx+x*sc,Yc(y)); } c.stroke(); c.setLineDash([]);
    const sway=fin?0:0.04*Math.sin(t*1.6);
    c.strokeStyle=inv?THEME.gold:THEME.vel; c.lineWidth=inv?10:4; c.beginPath(); for(let i=0;i<=120;i++){ const x=-w+2*w*i/120, y=a*ch(x/a)+(inv?0:sway*r.sag*(1-(x*x)/(w*w))); i?c.lineTo(cx+x*sc,Yc(y)):c.moveTo(cx+x*sc,Yc(y)); } c.stroke();
    const bx=-w+2*w*(fin?0.5:ph); c.fillStyle=THEME.force; c.beginPath(); c.arc(cx+bx*sc,Yc(a*ch(bx/a)),8,0,7); c.fill();
    c.strokeStyle=THEME.good; c.lineWidth=2; c.beginPath(); c.moveTo(cx,Yc(a)); c.lineTo(cx,Yc(r.H)); c.stroke();
    label(c,tx('c.sag')+' '+fmt(r.sag,2)+' m',cx+80,(Yc(a)+Yc(r.H))/2,THEME.good,14); label(c,'2w = '+fmt(2*w)+' m',cx,inv?gy+20:Yc(r.H)-18,THEME.ink,14);
    label(c,'— y = a·'+CH+'(x ÷ a)',200,500,inv?THEME.gold:THEME.vel,13); label(c,'- - '+tx('c.para'),470,500,THEME.fric,13);
    readout(c,['y = '+fmt(p.a)+'·'+CH+'(x ÷ '+fmt(p.a)+')',tx('c.sag')+' = a('+CH+'(w ÷ a) − 1) = '+fmt(r.sag,3)+' m',tx('c.len')+' = 2a·'+SH+'(w ÷ a) = '+fmt(r.len,3)+' m'],640,80);
    c.restore(); return; }
  const x0=60, x1=mo===2?530:600, y0=60, y1=480; let XL=-3.2, XR=3.2, YL=-4, YH=6;
  if(mo===2){ XL=-1; XR=6; YL=-5; YH=5; } if(mo===3){ XL=-3.2; XR=3.2; YL=-3.2; YH=3.2; } if(mo===4){ XL=-3.2; XR=3.2; YL=-1.5; YH=6; }
  const X=v=>x0+(v-XL)/(XR-XL)*(x1-x0), Y=v=>y1-(clamp(v,YL-5,YH+5)-YL)/(YH-YL)*(y1-y0);
  c.fillStyle=THEME.panel; c.fillRect(x0,y0,x1-x0,y1-y0); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(x0,Y(0)); c.lineTo(x1,Y(0)); c.moveTo(X(0),y0); c.lineTo(X(0),y1); c.stroke();
  c.save(); c.beginPath(); c.rect(x0,y0,x1-x0,y1-y0); c.clip();
  const curve=(f,col,w,a0=XL,b0=XR,dash)=>{ c.strokeStyle=col; c.lineWidth=w; if(dash) c.setLineDash(dash); c.beginPath(); let pen=false; for(let i=0;i<=240;i++){ const v=a0+(b0-a0)*i/240, y=f(v); if(!isFinite(y)){ pen=false; continue; } pen?c.lineTo(X(v),Y(y)):c.moveTo(X(v),Y(y)); pen=true; } c.stroke(); c.setLineDash([]); };
  const xx=p.x, xs=fin?xx:XL+(xx-XL)*clamp(ph*1.4,0,1);
  if(mo===0){ curve(Math.exp,THEME.muted,2,XL,XR,[6,5]); curve(v=>Math.exp(-v),THEME.muted,2,XL,XR,[2,5]); curve(sh,THEME.force,3.5); curve(ch,THEME.vel,3.5);
    c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(X(xs),Y(Math.exp(xs))); c.lineTo(X(xs),Y(Math.exp(-xs))); c.stroke();
    [[Math.exp(xs),THEME.muted],[Math.exp(-xs),THEME.muted],[sh(xs),THEME.force],[ch(xs),THEME.vel]].forEach(([v,col])=>{ c.fillStyle=col; c.beginPath(); c.arc(X(xs),Y(v),6,0,7); c.fill(); }); }
  else if(mo===1){ c.setLineDash([6,6]); c.strokeStyle=THEME.good; c.lineWidth=1.5; c.beginPath(); c.moveTo(x0,Y(1)); c.lineTo(x1,Y(1)); c.moveTo(x0,Y(-1)); c.lineTo(x1,Y(-1)); c.stroke(); c.setLineDash([]);
    curve(sh,THEME.force,3.5); curve(ch,THEME.vel,3.5); curve(th,THEME.good,3.5); [[sh(xs),THEME.force],[ch(xs),THEME.vel],[th(xs),THEME.good]].forEach(([v,col])=>{ c.fillStyle=col; c.beginPath(); c.arc(X(xs),Y(v),6,0,7); c.fill(); }); }
  else if(mo===2){ // unit hyperbola x² − y² = 1 traced by (cosh u, sinh u); shaded sector has area u ÷ 2
    const u=Math.abs(xx)>0?xx*(fin?1:clamp(ph*1.4,0,1)):0; c.fillStyle='rgba(255,201,77,0.3)'; c.beginPath(); c.moveTo(X(0),Y(0)); const n=40; for(let i=0;i<=n;i++){ const v=u*i/n; c.lineTo(X(ch(v)),Y(sh(v))); } c.closePath(); c.fill();
    c.strokeStyle=THEME.vel; c.lineWidth=3.5; c.beginPath(); for(let i=0;i<=200;i++){ const v=-2.4+4.8*i/200; i?c.lineTo(X(ch(v)),Y(sh(v))):c.moveTo(X(ch(v)),Y(sh(v))); } c.stroke();
    c.strokeStyle=THEME.muted; c.setLineDash([5,5]); c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(5),Y(5)); c.moveTo(X(0),Y(0)); c.lineTo(X(5),Y(-5)); c.stroke(); c.setLineDash([]);
    c.fillStyle=THEME.force; c.beginPath(); c.arc(X(ch(u)),Y(sh(u)),7,0,7); c.fill(); }
  else if(mo===3){ c.strokeStyle=THEME.muted; c.setLineDash([5,5]); c.beginPath(); c.moveTo(X(-3.2),Y(-3.2)); c.lineTo(X(3.2),Y(3.2)); c.stroke(); c.setLineDash([]);
    curve(sh,THEME.force,1.5,XL,XR,[4,4]); curve(ash,THEME.force,3.5); curve(ach,THEME.vel,3.5,1,XR); curve(ath,THEME.good,3.5,-0.999,0.999);
    [[ash(xs),THEME.force],[ach(xs),THEME.vel],[ath(xs),THEME.good]].forEach(([v,col])=>{ if(isFinite(v)){ c.fillStyle=col; c.beginPath(); c.arc(X(xs),Y(v),6,0,7); c.fill(); } }); }
  else { const g=v=>1/Math.sqrt(v*v+1); c.fillStyle='rgba(61,220,151,0.25)'; c.beginPath(); c.moveTo(X(0),Y(0)); for(let i=0;i<=60;i++){ const v=xs*i/60; c.lineTo(X(v),Y(g(v))); } c.lineTo(X(xs),Y(0)); c.closePath(); c.fill();
    curve(g,THEME.good,3); curve(ch,THEME.vel,3.5); const m=sh(xs), y0_=ch(xs); c.strokeStyle=THEME.force; c.lineWidth=2.5; c.beginPath(); c.moveTo(X(xs-1.2),Y(y0_-1.2*m)); c.lineTo(X(xs+1.2),Y(y0_+1.2*m)); c.stroke(); c.fillStyle=THEME.force; c.beginPath(); c.arc(X(xs),Y(y0_),6,0,7); c.fill(); }
  c.restore();
  const lg=mo===0?[[SH,THEME.force],[CH,THEME.vel],['eˣ, e⁻ˣ',THEME.muted]]:mo===1?[[SH,THEME.force],[CH,THEME.vel],[TH,THEME.good]]:mo===2?[['x² − y² = 1',THEME.vel]]:mo===3?[[AS,THEME.force],[AC,THEME.vel],[AT,THEME.good]]:[[CH,THEME.vel],['1 ÷ √(x² + 1)',THEME.good],[tx('c.tan'),THEME.force]];
  lg.forEach(([s,col],i)=>label(c,s,x0+70+i*150,y1+30,col,14));
  let L;
  if(mo===0) L=[`x = ${fmt(xx)}`,`${SH} x = (${fmt(r.ex,3)} − ${fmt(r.emx,3)}) ÷ 2 = ${fmt(r.s,4)}`,`${CH} x = (${fmt(r.ex,3)} + ${fmt(r.emx,3)}) ÷ 2 = ${fmt(r.c,4)}`];
  else if(mo===1) L=[`${SH} ${fmt(xx)} = ${fmt(r.s,4)}`,`${CH} ${fmt(xx)} = ${fmt(r.c,4)}`,`${TH} ${fmt(xx)} = ${fmt(r.t,4)}`,`−1 < ${TH} x < 1`];
  else if(mo===2) L=[tx('c.osb'),...OSB.map(o=>o[0]+'  →  '+o[1]),`${CH}²(${fmt(xx)}) − ${SH}²(${fmt(xx)}) = ${fmt(r.id1,4)}`];
  else if(mo===3) L=[`${AS} x = ln(x + √(x² + 1)) = ${fmt(r.as,4)}`,`${AC} x = ln(x + √(x² − 1)) = ${isFinite(r.ac)?fmt(r.ac,4):'—'}`,`${AT} x = ½ ln((1 + x) ÷ (1 − x)) = ${isFinite(r.at)?fmt(r.at,4):'—'}`];
  else L=[`(${SH} x)′ = ${CH} x,  (${CH} x)′ = ${SH} x`,`(${TH} x)′ = ${SCH}²x`,`∫ dx ÷ √(x² + 1) = ${AS} x + C`,`∫ dx ÷ √(x² − 1) = ${AC} x + C`,`∫₀^${fmt(xx)} = ${fmt(r.as,4)}`];
  readout(c,L,mo===2?560:620,70);
  c.restore(); },
problems(p,r,e){ const mo=r.mo, f=v=>fmt(v,4), xs=fmt(p.x); let cur;
  if(mo===0) cur={from:true,q:tx('q1.def',{x:xs}),steps:[`e^${xs} = ${f(r.ex)},  e^−${xs} = ${f(r.emx)}`,`${SH} = ${f(r.s)},  ${CH} = ${f(r.c)}`],ans:`${f(r.s)}; ${f(r.c)}`};
  else if(mo===1) cur={from:true,q:tx('q1.gr',{x:xs}),steps:[`${SH} ${xs} = ${f(r.s)},  ${CH} ${xs} = ${f(r.c)}`,`${TH} ${xs} = ${f(r.s)} ÷ ${f(r.c)} = ${f(r.t)}`],ans:f(r.t)};
  else if(mo===2) cur={from:true,q:tx('q1.osb',{x:xs}),steps:['cos²x + sin²x = 1  →  sin²x → −'+SH+'²x',`${CH}²x − ${SH}²x = 1`,`${f(r.c)}² − ${f(r.s)}² = ${f(r.id1)}`],ans:CH+'²x − '+SH+'²x = 1'};
  else if(mo===3) cur={from:true,q:tx('q1.inv',{x:xs}),steps:[`y = ${AS} x ⇒ x = ${SH} y ⇒ e²ʸ − 2x eʸ − 1 = 0`,`eʸ = x + √(x² + 1) ⇒ y = ln(${xs} + √(${xs}² + 1))`],ans:f(r.as)};
  else if(mo===4) cur={from:true,q:tx('q1.calc',{x:xs}),steps:[`d/dx ${CH} x = ${SH} x = ${f(r.s)}`,`∫₀^${xs} dx ÷ √(x² + 1) = ${AS} ${xs} = ${f(r.as)}`],ans:`${f(r.s)}; ${f(r.as)}`};
  else cur={from:true,q:tx('q1.cat',{a:fmt(p.a),W:fmt(2*p.w)}),steps:[`${tx('c.sag')} = ${fmt(p.a)}(${CH}(${fmt(p.w)} ÷ ${fmt(p.a)}) − 1) = ${fmt(r.sag,3)} m`,`${tx('c.len')} = 2 × ${fmt(p.a)} × ${SH}(${fmt(p.w)} ÷ ${fmt(p.a)}) = ${fmt(r.len,3)} m`],ans:`${fmt(r.sag,3)} m; ${fmt(r.len,3)} m`};
  const k2=pick([2,3,5]);
  const q2={q:tx('q2',{k:k2}),steps:[`${SH}(ln ${k2}) = (${k2} − 1/${k2}) ÷ 2 = ${fmt((k2-1/k2)/2,4)}`,`${CH}(ln ${k2}) = (${k2} + 1/${k2}) ÷ 2 = ${fmt((k2+1/k2)/2,4)}`],ans:`${fmt((k2-1/k2)/2,4)}; ${fmt((k2+1/k2)/2,4)}`};
  const c3=pick([2,3,5]), v3=Math.log(c3+Math.sqrt(c3*c3-1));
  const q3={q:tx('q3',{c:c3}),steps:[`x = ±${AC} ${c3} = ±ln(${c3} + √${c3*c3-1})`,`x = ±${fmt(v3,4)}`],ans:'±'+fmt(v3,4)};
  const b4=pick([1,2,3]);
  const q4={q:tx('q4',{b:b4}),steps:[`∫ dx ÷ √(x² + 1) = ${AS} x`,`${AS} ${b4} = ln(${b4} + √${b4*b4+1}) = ${fmt(ash(b4),4)}`],ans:fmt(ash(b4),4)};
  const a5=pick([5,10,20]), s5=pick([20,40,60]), g5=a5*(ch(s5/2/a5)-1);
  const q5={q:tx('q5',{a:a5,s:s5}),steps:[`w = ${s5/2} m,  ${tx('c.sag')} = a(${CH}(w ÷ a) − 1)`,`= ${a5}(${CH}(${fmt(s5/2/a5,3)}) − 1) = ${fmt(g5,3)} m`],ans:fmt(g5,3)+' m'};
  const o6=pick([[0,'cos 2x = 2cos²x − 1',CH+' 2x = 2'+CH+'²x − 1'],[1,'sin 2x = 2 sin x cos x',SH+' 2x = 2 '+SH+' x '+CH+' x'],[2,'cos 2x = 1 − 2 sin²x',CH+' 2x = 1 + 2 '+SH+'²x'],[3,'1 + tan²x = '+SC+'²x','1 − '+TH+'²x = '+SCH+'²x']]);
  const q6={q:tx('q6',{e:o6[1]}),steps:[tx('s6'),o6[0]===2?'sin²x → −'+SH+'²x':o6[0]===3?'tan²x → −'+TH+'²x':tx('s6n')],ans:o6[2]};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase(), used=v=>nums.forEach(u=>{ if(Math.abs(u.v-v)<1e-9) u.kind='used'; });
  let m=[...raw.matchAll(/\bx\s*=\s*(-?\d+(?:\.\d+)?)/g)].pop(); if(m){ setP('x',+m[1],'x = '+m[1]); used(Math.abs(+m[1])); }
  m=raw.match(/\ba\s*=\s*(\d+(?:\.\d+)?)/); if(m){ setP('a',+m[1],'a = '+m[1]+' m'); used(+m[1]); }
  const L=x.byKind('length').filter(n=>n.kind==='length'); m=raw.match(/(?:span|apart|vano|separad|दूरी|అంతరం|దూరం|இடைவெளி|ಅಂತರ)\D{0,12}(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*m\s*(?:span|apart|vano|separad|दूरी|అంతరం|దూరం|இடைவெளி|ಅಂತರ)/);
  if(m){ const v=+(m[1]||m[2]); setP('w',v/2,tx('p.w')+' = '+fmt(v/2)+' m'); used(v); L.forEach(n=>{ if(n.v===v) n.kind='used'; }); }
  nums.forEach(u=>{ if(!u.kind) u.kind='used'; }); },
tests:[
  ["en","catenary: power lines hanging between pylons 20 m apart, a = 8","lines",{"md":MD[5],"w":10,"a":8}],
  ["en","inverted catenary arch, span 10 m apart, a = 3","arch",{"md":MD[5],"w":5,"a":3}],
  ["en","tanh graph for a skydiver's speed, hyperbolic functions sinh cosh tanh at x = 1.2","skydive",{"md":MD[1],"x":1.2}],
  ["en","arsinh in log form on a calculator, x = 2","calc",{"md":MD[3],"x":2}],
  ["en","osborn's rule: cosh²x − sinh²x = 1, x = 1","rule",{"md":MD[2],"x":1}],
  ["en","derivative of cosh: slope of a hanging chain, x = 0.5","chain",{"md":MD[4],"x":0.5}],
  ["en","sinh and cosh from e^x: growth and decay, x = 1.5","growth",{"md":MD[0],"x":1.5}],
  ["es","catenaria: cables eléctricos entre torres separadas 30 m, a = 10","lines",{"md":MD[5],"w":15,"a":10}],
  ["es","regla de osborn para funciones hiperbólicas, x = 2","rule",{"md":MD[2],"x":2}],
  ["hi","अतिपरवलयिक फलन: बिजली के तार 24 m दूरी पर लटके, रज्जुवक्र, a = 6","lines",{"md":MD[5],"w":12,"a":6}],
  ["hi","अतिपरवलयिक फलन का लघुगणक रूप, कैलकुलेटर, x = 1.5","calc",{"md":MD[3],"x":1.5}],
  ["te","అతిపరావలయ ప్రమేయాలు: స్కైడైవర్ వేగం, x = 0.8","skydive",{"md":MD[1],"x":0.8}],
  ["te","ఆస్బోర్న్ నియమం, అతిపరావలయ సర్వసమీకరణాలు, x = 0.5","rule",{"md":MD[2],"x":0.5}],
  ["ta","அதிபரவளைய சார்புகள்: தொங்கும் சங்கிலியின் சாய்வு, x = 1.5","chain",{"md":MD[4],"x":1.5}],
  ["ta","தொங்குவளைவு வளைவு: 12 m இடைவெளி, a = 4, கட்டட வளைவு","arch",{"md":MD[5],"w":6,"a":4}],
  ["kn","ಅತಿಪರವಲಯ ಉತ್ಪನ್ನಗಳು: eˣ ಇಂದ ಬೆಳವಣಿಗೆ, x = 2","growth",{"md":MD[0],"x":2}],
  ["kn","ಸರಪಳಿ ವಕ್ರ: ವಿದ್ಯುತ್ ತಂತಿಗಳು 16 m ಅಂತರ, a = 5","lines",{"md":MD[5],"w":8,"a":5}]
],
i18n:{
 en:{
   "sw.ex.lines":"A power cable hangs between two poles {w} m apart.","sw.ex.arch":"An arch is built in the shape of an upside-down hanging chain, {w} m wide.","sw.ex.skydive":"A skydiver speeds up, then her speed levels off. The curve \"tanh\" describes that.","sw.ex.calc":"A calculator needs inverse hyperbolic functions, which can be written with logarithms.","sw.ex.rule":"Trig rules for sin and cos have twins for sinh and cosh.","sw.ex.chain":"We find the slope of a hanging chain's curve.","sw.ex.growth":"sinh and cosh are built from growth (eˣ) and decay (e⁻ˣ).","sw.idea":"<b>Hyperbolic functions</b> mix growth and decay: cosh x = (eˣ + e⁻ˣ) ÷ 2 and sinh x = (eˣ − e⁻ˣ) ÷ 2, where e ≈ 2.718.","sw.cat":"A freely hanging cable takes the shape y = a × cosh(x ÷ a) (a <b>catenary</b>), here with a = {a} m.","sw.catInv":"Flipped over, it is {sag} m high, {len} m along the curve, and meets the ground at {ang}°. This shape makes a very strong arch.","sw.catHang":"It sags <b>{sag} m</b> in the middle, is {len} m long, and meets each pole at {ang}°.","sw.try5":"Try it: make a smaller and watch the curve get deeper.","sw.m0":"At x = {x}: eˣ = {ex} and e⁻ˣ = {emx}. Half their sum: cosh = <b>{c}</b>; half their difference: sinh = <b>{s}</b>.","sw.m1":"At x = {x}: sinh = {s}, cosh = {c}, tanh = sinh ÷ cosh = <b>{t}</b>. tanh always stays between −1 and 1, like the skydiver's speed levelling off.","sw.m2":"Like cos² + sin² = 1 for circles, here cosh² − sinh² = 1: {c}² − {s2}² = <b>{id1}</b>. To swap a trig rule over, change the sign wherever two sines multiply.","sw.m3":"arsinh x = ln(x + √(x² + 1)): arsinh {x} = <b>{as}</b>.","sw.acY":"arcosh {x} = {ac}.","sw.acN":"arcosh needs x of 1 or more.","sw.m4":"The slope of cosh is sinh (and the slope of sinh is cosh, with no minus sign). At x = {x}: slope = <b>{s}</b>.","sw.try":"Try it: move x and watch the curves and numbers change.",
  "name":"Hyperbolic Functions: sinh, cosh, tanh and the Catenary",
  "fsub":"built from eˣ and e⁻ˣ; cosh² − sinh² = 1 plays the part of cos² + sin² = 1",
  "idea":"sinh x = ½(eˣ − e⁻ˣ) and cosh x = ½(eˣ + e⁻ˣ) are the odd and even halves of eˣ; tanh x = sinh x ÷ cosh x. The point (cosh u, sinh u) runs along the hyperbola x² − y² = 1, just as (cos u, sin u) runs round a circle. Osborn's rule turns trig identities into hyperbolic ones, the inverses have log forms, and a hanging cable takes the shape y = a cosh(x ÷ a).",
  "p.md":"view","p.x":"x","p.a":"catenary parameter a","p.w":"half-span w",
  "ex.lines":"⚡ Power lines between pylons (catenary)","ex.arch":"🏛️ An arch shaped like an upside-down chain","ex.skydive":"🪂 Skydiver's speed levels off (tanh)","ex.calc":"🧮 Inverse functions in log form","ex.rule":"📐 Osborn's rule: trig to hyperbolic","ex.chain":"⛓️ Slope of a hanging chain (derivatives)","ex.growth":"📈 Growth and decay: sinh and cosh from eˣ",
  "v.none":"not defined","v.span":"span 2w","v.sag":"sag","v.len":"cable length","v.ang":"angle at the pole",
  "c.m.def":"definitions from eˣ","c.m.gr":"graphs","c.m.osb":"Osborn's rule","c.m.inv":"inverse functions","c.m.calc":"derivatives and integrals","c.m.cat":"catenary","c.sag":"sag","c.len":"length","c.para":"parabola","c.tan":"tangent","c.osb":"trig → hyperbolic",
  "t1.def":"At x = {x}: eˣ = {ex}, e⁻ˣ = {emx}. Half their difference is sinh x = {s}; half their sum is cosh x = {c}.",
  "t2.def":"cosh is even (a U shape, lowest value 1 at x = 0) and sinh is odd (through the origin). For large x both are close to ½eˣ.",
  "t1.gr":"sinh {x} = {s}, cosh {x} = {c}, tanh {x} = {t}. tanh always stays between −1 and 1.",
  "t2.gr":"Domain of all three: every real x. Range: sinh all reals, cosh ≥ 1, tanh between −1 and 1 with asymptotes y = ±1.",
  "t1.osb":"cosh²x − sinh²x = {id} for x = {x}: the point (cosh x, sinh x) lies on x² − y² = 1.",
  "t2.osb":"Osborn's rule: replace cos by cosh and sin by sinh, but change the sign of every product of two sines (sin², tan², sin x sin y).",
  "t1.inv":"arsinh {x} = {as} = ln(x + √(x² + 1)). arcosh needs x ≥ 1, artanh needs |x| < 1.",
  "t2.inv":"Set y = arsinh x, so x = sinh y; this is a quadratic in eʸ, and the positive root gives the log form.",
  "t1.calc":"At x = {x} the tangent to cosh has slope sinh x = {s}. The area under 1 ÷ √(t² + 1) from 0 to x is arsinh x = {as}.",
  "t2.calc":"(sinh x)′ = cosh x and (cosh x)′ = sinh x — no minus sign, unlike sin and cos. Integrals like ∫ dx ÷ √(x² + 1) give inverse hyperbolic functions.",
  "t1.cat":"A cable with a = {a} m over a span of {W} m sags {sag} m and is {len} m long; at the poles it makes {ang}° with the horizontal.",
  "t2.cat":"A hanging cable is a catenary, not a parabola: near the bottom the two look alike, but the catenary is steeper near the poles.",
  "t3":"Ask: what changes and what stays the same when we go from circle functions (sin, cos) to hyperbolic ones (sinh, cosh)?",
  "t4.lines":"Engineers use y = a cosh(x ÷ a) to set how much power lines sag on hot days, when the wire expands.",
  "t4.arch":"Turned upside down, a hanging chain becomes the strongest arch shape: it is pure compression, as in many bridges and domes.",
  "t4.skydive":"A skydiver's speed follows v = vₜ tanh(gt ÷ vₜ): it rises fast, then levels off at the terminal speed vₜ.",
  "t4.calc":"Calculators work out arsinh and arcosh with logarithms, using the log forms on the board.",
  "t4.rule":"Osborn's rule saves memorising: one table of trig identities gives all the hyperbolic ones.",
  "t4.chain":"The slope of a hanging chain at a point is sinh(x ÷ a): this sets the angle and pull at each support.",
  "t4.growth":"Any mix of growth eˣ and decay e⁻ˣ can be written with sinh and cosh, as in heat flow along a cooling fin.",
  "q1.def":"On the board: find sinh x and cosh x for x = {x} from eˣ and e⁻ˣ.",
  "q1.gr":"On the board: find tanh x for x = {x}.",
  "q1.osb":"On the board: use Osborn's rule on cos²x + sin²x = 1 and check it numerically at x = {x}.",
  "q1.inv":"On the board: show arsinh x = ln(x + √(x² + 1)) and evaluate it at x = {x}.",
  "q1.calc":"On the board: find the gradient of y = cosh x at x = {x} and ∫ dx ÷ √(x² + 1) from 0 to {x}.",
  "q1.cat":"On the board: a cable hangs as y = {a} cosh(x ÷ {a}) over a span of {W} m. Find the sag and the cable length.",
  "q2":"Find the exact values of sinh(ln {k}) and cosh(ln {k}).",
  "q3":"Solve cosh x = {c}, giving the answers in log form and to 4 decimal places.",
  "q4":"Evaluate ∫ dx ÷ √(x² + 1) from 0 to {b}.",
  "q5":"A cable follows y = {a} cosh(x ÷ {a}) between poles {s} m apart. How far does it sag?",
  "q6":"Use Osborn's rule to write the hyperbolic version of {e}.",
  "s6":"replace cos by cosh and sin by sinh","s6n":"no product of two sines here, so no sign change"
 },
 es:{
   "sw.ex.lines":"Un cable eléctrico cuelga entre dos postes separados {w} m.","sw.ex.arch":"Un arco se construye con la forma de una cadena colgante puesta al revés, de {w} m de ancho.","sw.ex.skydive":"Una paracaidista acelera y luego su velocidad se estabiliza. La curva \"tanh\" lo describe.","sw.ex.calc":"Una calculadora necesita funciones hiperbólicas inversas, que se pueden escribir con logaritmos.","sw.ex.rule":"Las reglas trigonométricas de sin y cos tienen gemelas para sinh y cosh.","sw.ex.chain":"Hallamos la pendiente de la curva de una cadena colgante.","sw.ex.growth":"sinh y cosh se construyen con crecimiento (eˣ) y decrecimiento (e⁻ˣ).","sw.idea":"Las <b>funciones hiperbólicas</b> mezclan crecimiento y decrecimiento: cosh x = (eˣ + e⁻ˣ) ÷ 2 y sinh x = (eˣ − e⁻ˣ) ÷ 2, donde e ≈ 2.718.","sw.cat":"Un cable que cuelga libremente toma la forma y = a × cosh(x ÷ a) (una <b>catenaria</b>), aquí con a = {a} m.","sw.catInv":"Dada la vuelta, mide {sag} m de alto, {len} m a lo largo de la curva, y toca el suelo a {ang}°. Esta forma da un arco muy fuerte.","sw.catHang":"Se hunde <b>{sag} m</b> en el centro, mide {len} m de largo y llega a cada poste a {ang}°.","sw.try5":"Pruébalo: haz a más pequeño y mira cómo la curva se hace más honda.","sw.m0":"En x = {x}: eˣ = {ex} y e⁻ˣ = {emx}. La mitad de su suma: cosh = <b>{c}</b>; la mitad de su diferencia: sinh = <b>{s}</b>.","sw.m1":"En x = {x}: sinh = {s}, cosh = {c}, tanh = sinh ÷ cosh = <b>{t}</b>. tanh siempre queda entre −1 y 1, como la velocidad de la paracaidista al estabilizarse.","sw.m2":"Igual que cos² + sin² = 1 en los círculos, aquí cosh² − sinh² = 1: {c}² − {s2}² = <b>{id1}</b>. Para pasar una regla trigonométrica, cambia el signo donde se multiplican dos senos.","sw.m3":"arsinh x = ln(x + √(x² + 1)): arsinh {x} = <b>{as}</b>.","sw.acY":"arcosh {x} = {ac}.","sw.acN":"arcosh necesita x igual a 1 o más.","sw.m4":"La pendiente de cosh es sinh (y la pendiente de sinh es cosh, sin signo menos). En x = {x}: pendiente = <b>{s}</b>.","sw.try":"Pruébalo: mueve x y mira cómo cambian las curvas y los números.",
  "name":"Funciones hiperbólicas: senh, cosh, tanh y la catenaria",
  "fsub":"construidas con eˣ y e⁻ˣ; cosh² − sinh² = 1 hace el papel de cos² + sin² = 1",
  "idea":"sinh x = ½(eˣ − e⁻ˣ) y cosh x = ½(eˣ + e⁻ˣ) son las mitades impar y par de eˣ; tanh x = sinh x ÷ cosh x. El punto (cosh u, sinh u) recorre la hipérbola x² − y² = 1, igual que (cos u, sin u) recorre una circunferencia. La regla de Osborn convierte identidades trigonométricas en hiperbólicas, las inversas tienen forma logarítmica y un cable colgante toma la forma y = a cosh(x ÷ a).",
  "p.md":"vista","p.x":"x","p.a":"parámetro a de la catenaria","p.w":"semivano w",
  "ex.lines":"⚡ Cables eléctricos entre torres (catenaria)","ex.arch":"🏛️ Un arco con forma de cadena invertida","ex.skydive":"🪂 La velocidad del paracaidista se estabiliza (tanh)","ex.calc":"🧮 Funciones inversas en forma logarítmica","ex.rule":"📐 Regla de Osborn: de trigonométricas a hiperbólicas","ex.chain":"⛓️ Pendiente de una cadena colgante (derivadas)","ex.growth":"📈 Crecimiento y decaimiento: senh y cosh desde eˣ",
  "v.none":"no definido","v.span":"vano 2w","v.sag":"flecha","v.len":"longitud del cable","v.ang":"ángulo en el poste",
  "c.m.def":"definiciones desde eˣ","c.m.gr":"gráficas","c.m.osb":"regla de Osborn","c.m.inv":"funciones inversas","c.m.calc":"derivadas e integrales","c.m.cat":"catenaria","c.sag":"flecha","c.len":"longitud","c.para":"parábola","c.tan":"tangente","c.osb":"trigonométrica → hiperbólica",
  "t1.def":"En x = {x}: eˣ = {ex}, e⁻ˣ = {emx}. La mitad de su diferencia es sinh x = {s}; la mitad de su suma es cosh x = {c}.",
  "t2.def":"cosh es par (forma de U, valor mínimo 1 en x = 0) y sinh es impar (pasa por el origen). Para x grande ambas se acercan a ½eˣ.",
  "t1.gr":"sinh {x} = {s}, cosh {x} = {c}, tanh {x} = {t}. tanh siempre queda entre −1 y 1.",
  "t2.gr":"Dominio de las tres: todos los reales. Recorrido: sinh todos los reales, cosh ≥ 1, tanh entre −1 y 1 con asíntotas y = ±1.",
  "t1.osb":"cosh²x − sinh²x = {id} para x = {x}: el punto (cosh x, sinh x) está sobre x² − y² = 1.",
  "t2.osb":"Regla de Osborn: cambia cos por cosh y sin por sinh, pero cambia el signo de cada producto de dos senos (sin², tan², sin x sin y).",
  "t1.inv":"arsinh {x} = {as} = ln(x + √(x² + 1)). arcosh necesita x ≥ 1 y artanh necesita |x| < 1.",
  "t2.inv":"Toma y = arsinh x, así x = sinh y; queda una ecuación cuadrática en eʸ y la raíz positiva da la forma logarítmica.",
  "t1.calc":"En x = {x} la tangente a cosh tiene pendiente sinh x = {s}. El área bajo 1 ÷ √(t² + 1) de 0 a x es arsinh x = {as}.",
  "t2.calc":"(sinh x)′ = cosh x y (cosh x)′ = sinh x — sin signo menos, a diferencia de sin y cos. Integrales como ∫ dx ÷ √(x² + 1) dan funciones hiperbólicas inversas.",
  "t1.cat":"Un cable con a = {a} m sobre un vano de {W} m tiene una flecha de {sag} m y mide {len} m; en los postes forma {ang}° con la horizontal.",
  "t2.cat":"Un cable colgante es una catenaria, no una parábola: cerca del fondo se parecen, pero la catenaria es más empinada cerca de los postes.",
  "t3":"Pregunta: ¿qué cambia y qué se mantiene al pasar de las funciones circulares (sin, cos) a las hiperbólicas (sinh, cosh)?",
  "t4.lines":"Los ingenieros usan y = a cosh(x ÷ a) para fijar cuánto bajan los cables en días calurosos, cuando el metal se dilata.",
  "t4.arch":"Invertida, una cadena colgante da la forma de arco más resistente: trabaja solo a compresión, como en muchos puentes y cúpulas.",
  "t4.skydive":"La velocidad de un paracaidista sigue v = vₜ tanh(gt ÷ vₜ): sube rápido y luego se estabiliza en la velocidad límite vₜ.",
  "t4.calc":"Las calculadoras obtienen arsinh y arcosh con logaritmos, usando las formas logarítmicas de la pizarra.",
  "t4.rule":"La regla de Osborn ahorra memoria: una tabla de identidades trigonométricas da todas las hiperbólicas.",
  "t4.chain":"La pendiente de una cadena colgante en un punto es sinh(x ÷ a): fija el ángulo y la tracción en cada apoyo.",
  "t4.growth":"Cualquier mezcla de crecimiento eˣ y decaimiento e⁻ˣ se escribe con sinh y cosh, como el calor a lo largo de una aleta de enfriamiento.",
  "q1.def":"En la pizarra: halla sinh x y cosh x para x = {x} a partir de eˣ y e⁻ˣ.",
  "q1.gr":"En la pizarra: halla tanh x para x = {x}.",
  "q1.osb":"En la pizarra: aplica la regla de Osborn a cos²x + sin²x = 1 y compruébala numéricamente en x = {x}.",
  "q1.inv":"En la pizarra: demuestra que arsinh x = ln(x + √(x² + 1)) y evalúala en x = {x}.",
  "q1.calc":"En la pizarra: halla la pendiente de y = cosh x en x = {x} y ∫ dx ÷ √(x² + 1) de 0 a {x}.",
  "q1.cat":"En la pizarra: un cable cuelga como y = {a} cosh(x ÷ {a}) sobre un vano de {W} m. Halla la flecha y la longitud del cable.",
  "q2":"Halla los valores exactos de sinh(ln {k}) y cosh(ln {k}).",
  "q3":"Resuelve cosh x = {c}, con las respuestas en forma logarítmica y con 4 decimales.",
  "q4":"Calcula ∫ dx ÷ √(x² + 1) de 0 a {b}.",
  "q5":"Un cable sigue y = {a} cosh(x ÷ {a}) entre postes separados {s} m. ¿Cuánto baja?",
  "q6":"Usa la regla de Osborn para escribir la versión hiperbólica de {e}.",
  "s6":"cambia cos por cosh y sin por sinh","s6n":"aquí no hay producto de dos senos, así que no cambia el signo"
 },
 hi:{
   "sw.ex.lines":"एक बिजली का तार {w} m दूर दो खंभों के बीच लटका है।","sw.ex.arch":"एक मेहराब उलटी लटकती ज़ंजीर के आकार में बना है, {w} m चौड़ा।","sw.ex.skydive":"एक स्काइडाइवर की गति बढ़ती है, फिर स्थिर हो जाती है। वक्र \"tan⁠h\" यही बताता है।","sw.ex.calc":"कैलकुलेटर को प्रतिलोम अतिपरवलयिक फलन चाहिए, जिन्हें लघुगणक से लिखा जा सकता है।","sw.ex.rule":"sin और cos के त्रिकोणमितीय नियमों के जुड़वाँ sin⁠h और cos⁠h के लिए भी हैं।","sw.ex.chain":"हम लटकती ज़ंजीर के वक्र की ढाल निकालते हैं।","sw.ex.growth":"sin⁠h और cos⁠h वृद्धि (eˣ) और क्षय (e⁻ˣ) से बने हैं।","sw.idea":"<b>अतिपरवलयिक फलन</b> वृद्धि और क्षय को मिलाते हैं: cos⁠h x = (eˣ + e⁻ˣ) ÷ 2 और sin⁠h x = (eˣ − e⁻ˣ) ÷ 2, जहाँ e ≈ 2.718।","sw.cat":"खुला लटकता तार y = a × cos⁠h(x ÷ a) का आकार लेता है (एक <b>रज्जुवक्र</b>), यहाँ a = {a} m।","sw.catInv":"उलटने पर यह {sag} m ऊँचा है, वक्र के साथ {len} m लंबा, और ज़मीन से {ang}° पर मिलता है। यह आकार बहुत मज़बूत मेहराब बनाता है।","sw.catHang":"यह बीच में <b>{sag} m</b> झुकता है, {len} m लंबा है, और हर खंभे से {ang}° पर मिलता है।","sw.try5":"करके देखो: a छोटा करो और देखो वक्र गहरा होता है।","sw.m0":"x = {x} पर: eˣ = {ex} और e⁻ˣ = {emx}। इनके योग का आधा: cos⁠h = <b>{c}</b>; अंतर का आधा: sin⁠h = <b>{s}</b>।","sw.m1":"x = {x} पर: sin⁠h = {s}, cos⁠h = {c}, tan⁠h = sin⁠h ÷ cos⁠h = <b>{t}</b>। tan⁠h हमेशा −1 और 1 के बीच रहता है, जैसे स्काइडाइवर की गति स्थिर हो जाती है।","sw.m2":"जैसे वृत्तों के लिए cos² + sin² = 1, वैसे यहाँ cos⁠h² − sin⁠h² = 1: {c}² − {s2}² = <b>{id1}</b>। कोई त्रिकोणमितीय नियम बदलने के लिए, जहाँ दो sin गुणा होते हैं वहाँ चिह्न बदल दो।","sw.m3":"ar⁠sin⁠h x = ln(x + √(x² + 1)): ar⁠sin⁠h {x} = <b>{as}</b>।","sw.acY":"ar⁠cos⁠h {x} = {ac}।","sw.acN":"ar⁠cos⁠h के लिए x को 1 या उससे अधिक होना चाहिए।","sw.m4":"cos⁠h की ढाल sin⁠h है (और sin⁠h की ढाल cos⁠h, बिना ऋण चिह्न के)। x = {x} पर: ढाल = <b>{s}</b>।","sw.try":"करके देखो: x खिसकाओ और वक्रों व संख्याओं को बदलते देखो।",
  "name":"अतिपरवलयिक फलन और रज्जुवक्र",
  "fsub":"eˣ और e⁻ˣ से बने; cos⁠h² − sin⁠h² = 1, cos² + sin² = 1 की भूमिका निभाता है",
  "idea":"sin⁠h x = ½(eˣ − e⁻ˣ) और cos⁠h x = ½(eˣ + e⁻ˣ), eˣ के विषम और सम आधे भाग हैं; tan⁠h x = sin⁠h x ÷ cos⁠h x। बिंदु (cos⁠h u, sin⁠h u) अतिपरवलय x² − y² = 1 पर चलता है, जैसे (cos u, sin u) वृत्त पर। ऑस्बोर्न नियम त्रिकोणमितीय सर्वसमिकाओं को अतिपरवलयिक बनाता है, प्रतिलोमों के लघुगणक रूप हैं, और लटकता तार y = a cos⁠h(x ÷ a) आकार लेता है।",
  "p.md":"दृश्य","p.x":"x","p.a":"रज्जुवक्र प्राचल a","p.w":"आधा फैलाव w",
  "ex.lines":"⚡ खंभों के बीच बिजली के तार (रज्जुवक्र)","ex.arch":"🏛️ उल्टी लटकी जंजीर जैसा मेहराब","ex.skydive":"🪂 स्काईडाइवर की चाल स्थिर होती है","ex.calc":"🧮 प्रतिलोम फलन लघुगणक रूप में","ex.rule":"📐 ऑस्बोर्न नियम: त्रिकोणमितीय से अतिपरवलयिक","ex.chain":"⛓️ लटकती जंजीर की ढाल (अवकलज)","ex.growth":"📈 वृद्धि और क्षय: eˣ से अतिपरवलयिक फलन",
  "v.none":"अपरिभाषित","v.span":"फैलाव 2w","v.sag":"झोल","v.len":"तार की लंबाई","v.ang":"खंभे पर कोण",
  "c.m.def":"eˣ से परिभाषाएँ","c.m.gr":"आलेख","c.m.osb":"ऑस्बोर्न नियम","c.m.inv":"प्रतिलोम फलन","c.m.calc":"अवकलज और समाकल","c.m.cat":"रज्जुवक्र","c.sag":"झोल","c.len":"लंबाई","c.para":"परवलय","c.tan":"स्पर्श रेखा","c.osb":"त्रिकोणमितीय → अतिपरवलयिक",
  "t1.def":"x = {x} पर: eˣ = {ex}, e⁻ˣ = {emx}। इनके अंतर का आधा sin⁠h x = {s}; योग का आधा cos⁠h x = {c}।",
  "t2.def":"cos⁠h सम है (U आकार, x = 0 पर न्यूनतम मान 1) और sin⁠h विषम (मूल बिंदु से गुज़रता)। बड़े x पर दोनों लगभग ½eˣ हैं।",
  "t1.gr":"sin⁠h {x} = {s}, cos⁠h {x} = {c}, tan⁠h {x} = {t}। tan⁠h सदा −1 और 1 के बीच रहता है।",
  "t2.gr":"तीनों का प्रांत: सभी वास्तविक x। परिसर: sin⁠h सभी वास्तविक, cos⁠h ≥ 1, tan⁠h −1 और 1 के बीच, अनंतस्पर्शी y = ±1।",
  "t1.osb":"x = {x} पर cos⁠h²x − sin⁠h²x = {id}: बिंदु (cos⁠h x, sin⁠h x) वक्र x² − y² = 1 पर है।",
  "t2.osb":"ऑस्बोर्न नियम: cos को cos⁠h और sin को sin⁠h से बदलें, पर दो sin के हर गुणनफल (sin², tan², sin x sin y) का चिह्न बदलें।",
  "t1.inv":"ar⁠sin⁠h {x} = {as} = ln(x + √(x² + 1))। ar⁠cos⁠h के लिए x ≥ 1, ar⁠tan⁠h के लिए |x| < 1 चाहिए।",
  "t2.inv":"y = ar⁠sin⁠h x लें, तो x = sin⁠h y; यह eʸ में द्विघात है, और धनात्मक मूल लघुगणक रूप देता है।",
  "t1.calc":"x = {x} पर cos⁠h की स्पर्श रेखा की ढाल sin⁠h x = {s}। 0 से x तक 1 ÷ √(t² + 1) के नीचे का क्षेत्रफल ar⁠sin⁠h x = {as}।",
  "t2.calc":"(sin⁠h x)′ = cos⁠h x और (cos⁠h x)′ = sin⁠h x — sin और cos के विपरीत कोई ऋण चिह्न नहीं। ∫ dx ÷ √(x² + 1) जैसे समाकल प्रतिलोम अतिपरवलयिक फलन देते हैं।",
  "t1.cat":"a = {a} m वाला तार {W} m के फैलाव पर {sag} m झूलता है और {len} m लंबा है; खंभों पर यह क्षैतिज से {ang}° बनाता है।",
  "t2.cat":"लटकता तार रज्जुवक्र है, परवलय नहीं: नीचे दोनों मिलते-जुलते हैं, पर खंभों के पास रज्जुवक्र अधिक खड़ा है।",
  "t3":"पूछें: वृत्तीय फलनों (sin, cos) से अतिपरवलयिक (sin⁠h, cos⁠h) पर जाने में क्या बदलता है और क्या वही रहता है?",
  "t4.lines":"अभियंता y = a cos⁠h(x ÷ a) से तय करते हैं कि गर्म दिनों में तार फैलकर कितना झूलेंगे।",
  "t4.arch":"उल्टी की गई लटकती जंजीर सबसे मज़बूत मेहराब बनती है: केवल संपीडन, जैसे कई पुलों और गुंबदों में।",
  "t4.skydive":"स्काईडाइवर की चाल v = vₜ tan⁠h(gt ÷ vₜ) होती है: तेज़ी से बढ़कर सीमांत चाल vₜ पर स्थिर हो जाती है।",
  "t4.calc":"कैलकुलेटर बोर्ड पर दिए लघुगणक रूपों से ar⁠sin⁠h और ar⁠cos⁠h निकालते हैं।",
  "t4.rule":"ऑस्बोर्न नियम रटने से बचाता है: त्रिकोणमितीय सर्वसमिकाओं की एक तालिका से सभी अतिपरवलयिक मिल जाती हैं।",
  "t4.chain":"लटकती जंजीर की किसी बिंदु पर ढाल sin⁠h(x ÷ a) है: इससे हर सहारे पर कोण और खिंचाव तय होता है।",
  "t4.growth":"वृद्धि eˣ और क्षय e⁻ˣ का कोई भी मिश्रण sin⁠h और cos⁠h में लिखा जा सकता है, जैसे ठंडा करने वाली पंख-पट्टी में ऊष्मा प्रवाह।",
  "q1.def":"बोर्ड पर: eˣ और e⁻ˣ से x = {x} के लिए sin⁠h x और cos⁠h x ज्ञात करें।",
  "q1.gr":"बोर्ड पर: x = {x} के लिए tan⁠h x ज्ञात करें।",
  "q1.osb":"बोर्ड पर: cos²x + sin²x = 1 पर ऑस्बोर्न नियम लगाएँ और x = {x} पर संख्यात्मक जाँच करें।",
  "q1.inv":"बोर्ड पर: दिखाएँ कि ar⁠sin⁠h x = ln(x + √(x² + 1)) और x = {x} पर मान ज्ञात करें।",
  "q1.calc":"बोर्ड पर: x = {x} पर y = cos⁠h x की प्रवणता और 0 से {x} तक ∫ dx ÷ √(x² + 1) ज्ञात करें।",
  "q1.cat":"बोर्ड पर: एक तार {W} m फैलाव पर y = {a} cos⁠h(x ÷ {a}) की तरह लटका है। झोल और तार की लंबाई ज्ञात करें।",
  "q2":"sin⁠h(ln {k}) और cos⁠h(ln {k}) के सटीक मान ज्ञात करें।",
  "q3":"cos⁠h x = {c} हल करें, उत्तर लघुगणक रूप में और 4 दशमलव स्थानों तक दें।",
  "q4":"0 से {b} तक ∫ dx ÷ √(x² + 1) का मान ज्ञात करें।",
  "q5":"एक तार {s} m दूर खंभों के बीच y = {a} cos⁠h(x ÷ {a}) पर है। वह कितना झूलता है?",
  "q6":"ऑस्बोर्न नियम से {e} का अतिपरवलयिक रूप लिखें।",
  "s6":"cos को cos⁠h और sin को sin⁠h से बदलें","s6n":"यहाँ दो sin का गुणनफल नहीं, इसलिए चिह्न नहीं बदलता"
 },
 te:{
   "sw.ex.lines":"ఒక విద్యుత్ తీగ {w} m దూరంలో ఉన్న రెండు స్తంభాల మధ్య వేలాడుతోంది.","sw.ex.arch":"తలకిందులైన వేలాడే గొలుసు ఆకారంలో ఒక వంపు కట్టారు, {w} m వెడల్పు.","sw.ex.skydive":"ఒక స్కైడైవర్ వేగం పెరుగుతుంది, తర్వాత స్థిరపడుతుంది. \"tan⁠h\" వక్రం దాన్ని వివరిస్తుంది.","sw.ex.calc":"కాలిక్యులేటర్‌కు విలోమ అతిపరావలయ ప్రమేయాలు కావాలి, వాటిని సంవర్గమానాలతో రాయవచ్చు.","sw.ex.rule":"sin, cos త్రికోణమితి నియమాలకు sin⁠h, cos⁠h లకు కవలలు ఉన్నాయి.","sw.ex.chain":"వేలాడే గొలుసు వక్రం వాలును కనుగొందాం.","sw.ex.growth":"sin⁠h, cos⁠h లు పెరుగుదల (eˣ), క్షీణత (e⁻ˣ) నుంచి నిర్మితమవుతాయి.","sw.idea":"<b>అతిపరావలయ ప్రమేయాలు</b> పెరుగుదల, క్షీణతలను కలుపుతాయి: cos⁠h x = (eˣ + e⁻ˣ) ÷ 2, sin⁠h x = (eˣ − e⁻ˣ) ÷ 2, ఇక్కడ e ≈ 2.718.","sw.cat":"స్వేచ్ఛగా వేలాడే తీగ y = a × cos⁠h(x ÷ a) ఆకారం తీసుకుంటుంది (<b>వేలాడే గొలుసు వక్రం</b>), ఇక్కడ a = {a} m.","sw.catInv":"తిరగేస్తే అది {sag} m ఎత్తు, వక్రం వెంట {len} m పొడవు, నేలను {ang}° వద్ద తాకుతుంది. ఈ ఆకారం చాలా బలమైన వంపును ఇస్తుంది.","sw.catHang":"అది మధ్యలో <b>{sag} m</b> కుంగుతుంది, {len} m పొడవు, ప్రతి స్తంభాన్ని {ang}° వద్ద కలుస్తుంది.","sw.try5":"ప్రయత్నించు: a ని చిన్నది చేసి వక్రం లోతుగా అవ్వడం చూడు.","sw.m0":"x = {x} వద్ద: eˣ = {ex}, e⁻ˣ = {emx}. వాటి మొత్తంలో సగం: cos⁠h = <b>{c}</b>; వాటి తేడాలో సగం: sin⁠h = <b>{s}</b>.","sw.m1":"x = {x} వద్ద: sin⁠h = {s}, cos⁠h = {c}, tan⁠h = sin⁠h ÷ cos⁠h = <b>{t}</b>. tan⁠h ఎప్పుడూ −1, 1 మధ్యే ఉంటుంది, స్కైడైవర్ వేగం స్థిరపడినట్లు.","sw.m2":"వృత్తాలకు cos² + sin² = 1 లాగే, ఇక్కడ cos⁠h² − sin⁠h² = 1: {c}² − {s2}² = <b>{id1}</b>. త్రికోణమితి నియమాన్ని మార్చడానికి, రెండు sin లు గుణించే చోట గుర్తు మార్చు.","sw.m3":"ar⁠sin⁠h x = ln(x + √(x² + 1)): ar⁠sin⁠h {x} = <b>{as}</b>.","sw.acY":"ar⁠cos⁠h {x} = {ac}.","sw.acN":"ar⁠cos⁠h కి x విలువ 1 లేదా అంతకంటే ఎక్కువ ఉండాలి.","sw.m4":"cos⁠h వాలు sin⁠h (sin⁠h వాలు cos⁠h, మైనస్ గుర్తు లేకుండా). x = {x} వద్ద: వాలు = <b>{s}</b>.","sw.try":"ప్రయత్నించు: x ని కదిలించి వక్రాలు, సంఖ్యలు మారడం చూడు.",
  "name":"అతిపరావలయ ప్రమేయాలు, వేలాడే గొలుసు వక్రం",
  "fsub":"eˣ, e⁻ˣ లతో నిర్మితం; cos⁠h² − sin⁠h² = 1, cos² + sin² = 1 పాత్ర పోషిస్తుంది",
  "idea":"sin⁠h x = ½(eˣ − e⁻ˣ), cos⁠h x = ½(eˣ + e⁻ˣ) లు eˣ యొక్క బేసి, సరి భాగాలు; tan⁠h x = sin⁠h x ÷ cos⁠h x. బిందువు (cos⁠h u, sin⁠h u) అతిపరావలయం x² − y² = 1 పై కదులుతుంది, (cos u, sin u) వృత్తంపై కదిలినట్లే. ఆస్బోర్న్ నియమం త్రికోణమితి సర్వసమీకరణాలను అతిపరావలయ వాటిగా మారుస్తుంది, విలోమాలకు సంవర్గమాన రూపాలు ఉన్నాయి, వేలాడే తీగ y = a cos⁠h(x ÷ a) ఆకారం పొందుతుంది.",
  "p.md":"దృశ్యం","p.x":"x","p.a":"గొలుసు వక్ర పరామితి a","p.w":"సగం వ్యాప్తి w",
  "ex.lines":"⚡ స్తంభాల మధ్య విద్యుత్ తీగలు (గొలుసు వక్రం)","ex.arch":"🏛️ తలకిందుల గొలుసు ఆకారపు తోరణం","ex.skydive":"🪂 స్కైడైవర్ వేగం స్థిరపడుతుంది","ex.calc":"🧮 సంవర్గమాన రూపంలో విలోమ ప్రమేయాలు","ex.rule":"📐 ఆస్బోర్న్ నియమం: త్రికోణమితి నుంచి అతిపరావలయానికి","ex.chain":"⛓️ వేలాడే గొలుసు వాలు (అవకలజాలు)","ex.growth":"📈 పెరుగుదల, క్షయం: eˣ నుంచి అతిపరావలయ ప్రమేయాలు",
  "v.none":"నిర్వచించబడలేదు","v.span":"వ్యాప్తి 2w","v.sag":"వేలాడు లోతు","v.len":"తీగ పొడవు","v.ang":"స్తంభం వద్ద కోణం",
  "c.m.def":"eˣ నుంచి నిర్వచనాలు","c.m.gr":"రేఖాచిత్రాలు","c.m.osb":"ఆస్బోర్న్ నియమం","c.m.inv":"విలోమ ప్రమేయాలు","c.m.calc":"అవకలజాలు, సమాకలనాలు","c.m.cat":"గొలుసు వక్రం","c.sag":"వేలాడు లోతు","c.len":"పొడవు","c.para":"పరావలయం","c.tan":"స్పర్శరేఖ","c.osb":"త్రికోణమితి → అతిపరావలయ",
  "t1.def":"x = {x} వద్ద: eˣ = {ex}, e⁻ˣ = {emx}. వాటి భేదంలో సగం sin⁠h x = {s}; మొత్తంలో సగం cos⁠h x = {c}.",
  "t2.def":"cos⁠h సరి (U ఆకారం, x = 0 వద్ద కనిష్ఠ విలువ 1), sin⁠h బేసి (మూలబిందువు గుండా). పెద్ద x కి రెండూ దాదాపు ½eˣ.",
  "t1.gr":"sin⁠h {x} = {s}, cos⁠h {x} = {c}, tan⁠h {x} = {t}. tan⁠h ఎప్పుడూ −1, 1 మధ్య ఉంటుంది.",
  "t2.gr":"మూడింటి ప్రదేశం: అన్ని వాస్తవ x. వ్యాప్తి: sin⁠h అన్ని వాస్తవాలు, cos⁠h ≥ 1, tan⁠h −1, 1 మధ్య, అనంత స్పర్శరేఖలు y = ±1.",
  "t1.osb":"x = {x} కి cos⁠h²x − sin⁠h²x = {id}: బిందువు (cos⁠h x, sin⁠h x) వక్రం x² − y² = 1 పై ఉంది.",
  "t2.osb":"ఆస్బోర్న్ నియమం: cos ని cos⁠h తో, sin ని sin⁠h తో మార్చండి, కానీ రెండు sin ల ప్రతి లబ్ధం (sin², tan², sin x sin y) గుర్తు మార్చండి.",
  "t1.inv":"ar⁠sin⁠h {x} = {as} = ln(x + √(x² + 1)). ar⁠cos⁠h కి x ≥ 1, ar⁠tan⁠h కి |x| < 1 కావాలి.",
  "t2.inv":"y = ar⁠sin⁠h x తీసుకుంటే x = sin⁠h y; ఇది eʸ లో వర్గ సమీకరణం, ధన మూలం సంవర్గమాన రూపం ఇస్తుంది.",
  "t1.calc":"x = {x} వద్ద cos⁠h స్పర్శరేఖ వాలు sin⁠h x = {s}. 0 నుంచి x వరకు 1 ÷ √(t² + 1) కింది వైశాల్యం ar⁠sin⁠h x = {as}.",
  "t2.calc":"(sin⁠h x)′ = cos⁠h x, (cos⁠h x)′ = sin⁠h x — sin, cos లకు భిన్నంగా రుణ గుర్తు లేదు. ∫ dx ÷ √(x² + 1) లాంటి సమాకలనాలు విలోమ అతిపరావలయ ప్రమేయాలు ఇస్తాయి.",
  "t1.cat":"a = {a} m తీగ {W} m వ్యాప్తిపై {sag} m వేలాడుతుంది, పొడవు {len} m; స్తంభాల వద్ద క్షితిజ సమాంతరంతో {ang}° చేస్తుంది.",
  "t2.cat":"వేలాడే తీగ గొలుసు వక్రం, పరావలయం కాదు: అడుగున రెండూ ఒకేలా ఉంటాయి, కానీ స్తంభాల దగ్గర గొలుసు వక్రం ఎక్కువ నిటారుగా ఉంటుంది.",
  "t3":"అడగండి: వృత్తీయ ప్రమేయాలు (sin, cos) నుంచి అతిపరావలయ (sin⁠h, cos⁠h) కి వెళ్తే ఏమి మారుతుంది, ఏమి అలాగే ఉంటుంది?",
  "t4.lines":"వేడి రోజుల్లో తీగ వ్యాకోచించినప్పుడు ఎంత వేలాడుతుందో ఇంజినీర్లు y = a cos⁠h(x ÷ a) తో నిర్ణయిస్తారు.",
  "t4.arch":"తలకిందులుగా చేసిన వేలాడే గొలుసు అత్యంత బలమైన తోరణం: కేవలం సంపీడనం, చాలా వంతెనలు, గుమ్మటాల్లోలా.",
  "t4.skydive":"స్కైడైవర్ వేగం v = vₜ tan⁠h(gt ÷ vₜ): వేగంగా పెరిగి అంత్య వేగం vₜ వద్ద స్థిరపడుతుంది.",
  "t4.calc":"కాలిక్యులేటర్లు బోర్డుపై ఉన్న సంవర్గమాన రూపాలతో ar⁠sin⁠h, ar⁠cos⁠h కనుగొంటాయి.",
  "t4.rule":"ఆస్బోర్న్ నియమం బట్టీ పట్టడాన్ని తప్పిస్తుంది: త్రికోణమితి సర్వసమీకరణాల ఒక పట్టిక అన్ని అతిపరావలయ వాటిని ఇస్తుంది.",
  "t4.chain":"వేలాడే గొలుసు ఒక బిందువు వద్ద వాలు sin⁠h(x ÷ a): ఇది ప్రతి ఆధారం వద్ద కోణం, లాగుడును నిర్ణయిస్తుంది.",
  "t4.growth":"పెరుగుదల eˣ, క్షయం e⁻ˣ ల ఏ మిశ్రమాన్నైనా sin⁠h, cos⁠h లతో రాయవచ్చు, చల్లబరిచే రెక్కలో ఉష్ణ ప్రవాహంలా.",
  "q1.def":"బోర్డుపై: eˣ, e⁻ˣ నుంచి x = {x} కి sin⁠h x, cos⁠h x కనుగొనండి.",
  "q1.gr":"బోర్డుపై: x = {x} కి tan⁠h x కనుగొనండి.",
  "q1.osb":"బోర్డుపై: cos²x + sin²x = 1 పై ఆస్బోర్న్ నియమం వాడి x = {x} వద్ద సంఖ్యాత్మకంగా సరిచూడండి.",
  "q1.inv":"బోర్డుపై: ar⁠sin⁠h x = ln(x + √(x² + 1)) అని చూపి x = {x} వద్ద విలువ కనుగొనండి.",
  "q1.calc":"బోర్డుపై: x = {x} వద్ద y = cos⁠h x ప్రవణత, 0 నుంచి {x} వరకు ∫ dx ÷ √(x² + 1) కనుగొనండి.",
  "q1.cat":"బోర్డుపై: ఒక తీగ {W} m వ్యాప్తిపై y = {a} cos⁠h(x ÷ {a}) లా వేలాడుతోంది. వేలాడు లోతు, తీగ పొడవు కనుగొనండి.",
  "q2":"sin⁠h(ln {k}), cos⁠h(ln {k}) ల ఖచ్చిత విలువలు కనుగొనండి.",
  "q3":"cos⁠h x = {c} సాధించండి, సమాధానాలు సంవర్గమాన రూపంలో, 4 దశాంశ స్థానాలకు ఇవ్వండి.",
  "q4":"0 నుంచి {b} వరకు ∫ dx ÷ √(x² + 1) విలువ కనుగొనండి.",
  "q5":"ఒక తీగ {s} m దూరంలోని స్తంభాల మధ్య y = {a} cos⁠h(x ÷ {a}) అనుసరిస్తుంది. ఎంత వేలాడుతుంది?",
  "q6":"ఆస్బోర్న్ నియమంతో {e} యొక్క అతిపరావలయ రూపం రాయండి.",
  "s6":"cos ని cos⁠h తో, sin ని sin⁠h తో మార్చండి","s6n":"ఇక్కడ రెండు sin ల లబ్ధం లేదు, కాబట్టి గుర్తు మారదు"
 },
 ta:{
   "sw.ex.lines":"ஒரு மின் கம்பி {w} m இடைவெளியில் உள்ள இரண்டு கம்பங்களுக்கு இடையே தொங்குகிறது.","sw.ex.arch":"தலைகீழாகத் தொங்கும் சங்கிலியின் வடிவில் ஒரு வளைவு கட்டப்பட்டுள்ளது, {w} m அகலம்.","sw.ex.skydive":"ஒரு வான்குதிப்பவரின் வேகம் கூடுகிறது, பிறகு நிலைபெறுகிறது. \"tan⁠h\" வளைவு அதை விவரிக்கிறது.","sw.ex.calc":"கணிப்பானுக்கு எதிர் அதிபரவளைய சார்புகள் தேவை; அவற்றை மடக்கைகளால் எழுதலாம்.","sw.ex.rule":"sin, cos க்கான முக்கோணவியல் விதிகளுக்கு sin⁠h, cos⁠h க்கு இரட்டை விதிகள் உள்ளன.","sw.ex.chain":"தொங்கும் சங்கிலியின் வளைவின் சாய்வைக் காண்போம்.","sw.ex.growth":"sin⁠h, cos⁠h ஆகியவை வளர்ச்சி (eˣ), தேய்வு (e⁻ˣ) இலிருந்து உருவானவை.","sw.idea":"<b>அதிபரவளைய சார்புகள்</b> வளர்ச்சியையும் தேய்வையும் கலக்கின்றன: cos⁠h x = (eˣ + e⁻ˣ) ÷ 2, sin⁠h x = (eˣ − e⁻ˣ) ÷ 2, இங்கு e ≈ 2.718.","sw.cat":"தடையின்றித் தொங்கும் கம்பி y = a × cos⁠h(x ÷ a) வடிவம் பெறுகிறது (ஒரு <b>தொங்குவளைவு</b>), இங்கு a = {a} m.","sw.catInv":"தலைகீழாக்கினால் அது {sag} m உயரம், வளைவின் வழியே {len} m நீளம், தரையை {ang}° இல் சந்திக்கிறது. இந்த வடிவம் மிக வலுவான வளைவைத் தருகிறது.","sw.catHang":"அது நடுவில் <b>{sag} m</b> தொய்கிறது, {len} m நீளம், ஒவ்வொரு கம்பத்தையும் {ang}° இல் சந்திக்கிறது.","sw.try5":"முயன்று பார்: a ஐச் சிறியதாக்கி வளைவு ஆழமாவதைப் பார்.","sw.m0":"x = {x} இல்: eˣ = {ex}, e⁻ˣ = {emx}. அவற்றின் கூட்டலில் பாதி: cos⁠h = <b>{c}</b>; வேறுபாட்டில் பாதி: sin⁠h = <b>{s}</b>.","sw.m1":"x = {x} இல்: sin⁠h = {s}, cos⁠h = {c}, tan⁠h = sin⁠h ÷ cos⁠h = <b>{t}</b>. tan⁠h எப்போதும் −1, 1 க்கு இடையே இருக்கும், வான்குதிப்பவரின் வேகம் நிலைபெறுவது போல.","sw.m2":"வட்டங்களுக்கு cos² + sin² = 1 போல, இங்கு cos⁠h² − sin⁠h² = 1: {c}² − {s2}² = <b>{id1}</b>. ஒரு முக்கோணவியல் விதியை மாற்ற, இரண்டு sin பெருக்கப்படும் இடத்தில் குறியை மாற்று.","sw.m3":"ar⁠sin⁠h x = ln(x + √(x² + 1)): ar⁠sin⁠h {x} = <b>{as}</b>.","sw.acY":"ar⁠cos⁠h {x} = {ac}.","sw.acN":"ar⁠cos⁠h க்கு x 1 அல்லது அதற்கு மேல் இருக்க வேண்டும்.","sw.m4":"cos⁠h இன் சாய்வு sin⁠h (sin⁠h இன் சாய்வு cos⁠h, கழித்தல் குறி இல்லாமல்). x = {x} இல்: சாய்வு = <b>{s}</b>.","sw.try":"முயன்று பார்: x ஐ நகர்த்தி வளைவுகளும் எண்களும் மாறுவதைப் பார்.",
  "name":"அதிபரவளைய சார்புகளும் தொங்குவளைவும்",
  "fsub":"eˣ, e⁻ˣ இலிருந்து உருவானவை; cos⁠h² − sin⁠h² = 1, cos² + sin² = 1 இன் பங்கை வகிக்கிறது",
  "idea":"sin⁠h x = ½(eˣ − e⁻ˣ), cos⁠h x = ½(eˣ + e⁻ˣ) என்பவை eˣ இன் ஒற்றை, இரட்டைப் பாதிகள்; tan⁠h x = sin⁠h x ÷ cos⁠h x. புள்ளி (cos⁠h u, sin⁠h u) அதிபரவளையம் x² − y² = 1 இல் நகர்கிறது, (cos u, sin u) வட்டத்தில் நகர்வது போல. ஆஸ்போர்ன் விதி முக்கோணவியல் முற்றொருமைகளை அதிபரவளைய முற்றொருமைகளாக்குகிறது, நேர்மாறுகளுக்கு மடக்கை வடிவங்கள் உண்டு, தொங்கும் கம்பி y = a cos⁠h(x ÷ a) வடிவம் பெறுகிறது.",
  "p.md":"காட்சி","p.x":"x","p.a":"தொங்குவளைவு அளவுரு a","p.w":"அரை இடைவெளி w",
  "ex.lines":"⚡ கோபுரங்களுக்கு இடையே மின் கம்பிகள் (தொங்குவளைவு)","ex.arch":"🏛️ தலைகீழ்ச் சங்கிலி வடிவ வளைவு","ex.skydive":"🪂 வான்குதிப்பவரின் வேகம் நிலைபெறுகிறது","ex.calc":"🧮 மடக்கை வடிவில் நேர்மாறுச் சார்புகள்","ex.rule":"📐 ஆஸ்போர்ன் விதி: முக்கோணவியலிலிருந்து அதிபரவளையத்துக்கு","ex.chain":"⛓️ தொங்கும் சங்கிலியின் சாய்வு (வகைக்கெழுக்கள்)","ex.growth":"📈 வளர்ச்சி, தேய்வு: eˣ இலிருந்து அதிபரவளையச் சார்புகள்",
  "v.none":"வரையறுக்கப்படவில்லை","v.span":"இடைவெளி 2w","v.sag":"தொய்வு","v.len":"கம்பி நீளம்","v.ang":"கம்பத்தில் கோணம்",
  "c.m.def":"eˣ இலிருந்து வரையறைகள்","c.m.gr":"வரைபடங்கள்","c.m.osb":"ஆஸ்போர்ன் விதி","c.m.inv":"நேர்மாறுச் சார்புகள்","c.m.calc":"வகைக்கெழுக்களும் தொகையீடுகளும்","c.m.cat":"தொங்குவளைவு","c.sag":"தொய்வு","c.len":"நீளம்","c.para":"பரவளையம்","c.tan":"தொடுகோடு","c.osb":"முக்கோணவியல் → அதிபரவளையம்",
  "t1.def":"x = {x} இல்: eˣ = {ex}, e⁻ˣ = {emx}. அவற்றின் வேறுபாட்டின் பாதி sin⁠h x = {s}; கூடுதலின் பாதி cos⁠h x = {c}.",
  "t2.def":"cos⁠h இரட்டைச் சார்பு (U வடிவம், x = 0 இல் சிறும மதிப்பு 1), sin⁠h ஒற்றைச் சார்பு (ஆதிப்புள்ளி வழியே). பெரிய x க்கு இரண்டும் ஏறக்குறைய ½eˣ.",
  "t1.gr":"sin⁠h {x} = {s}, cos⁠h {x} = {c}, tan⁠h {x} = {t}. tan⁠h எப்போதும் −1, 1 இடையே இருக்கும்.",
  "t2.gr":"மூன்றின் சார்பகம்: எல்லா மெய் x. வீச்சு: sin⁠h எல்லா மெய்யெண்களும், cos⁠h ≥ 1, tan⁠h −1, 1 இடையே, அணுகுகோடுகள் y = ±1.",
  "t1.osb":"x = {x} க்கு cos⁠h²x − sin⁠h²x = {id}: புள்ளி (cos⁠h x, sin⁠h x) வளைவு x² − y² = 1 இல் உள்ளது.",
  "t2.osb":"ஆஸ்போர்ன் விதி: cos ஐ cos⁠h ஆகவும் sin ஐ sin⁠h ஆகவும் மாற்றுக, ஆனால் இரண்டு sin களின் ஒவ்வொரு பெருக்கலின் (sin², tan², sin x sin y) குறியை மாற்றுக.",
  "t1.inv":"ar⁠sin⁠h {x} = {as} = ln(x + √(x² + 1)). ar⁠cos⁠h க்கு x ≥ 1, ar⁠tan⁠h க்கு |x| < 1 வேண்டும்.",
  "t2.inv":"y = ar⁠sin⁠h x எனில் x = sin⁠h y; இது eʸ இல் இருபடிச் சமன்பாடு, நேர் மூலம் மடக்கை வடிவம் தருகிறது.",
  "t1.calc":"x = {x} இல் cos⁠h இன் தொடுகோட்டுச் சாய்வு sin⁠h x = {s}. 0 முதல் x வரை 1 ÷ √(t² + 1) இன் கீழ்ப் பரப்பு ar⁠sin⁠h x = {as}.",
  "t2.calc":"(sin⁠h x)′ = cos⁠h x, (cos⁠h x)′ = sin⁠h x — sin, cos போலன்றி கழித்தல் குறி இல்லை. ∫ dx ÷ √(x² + 1) போன்ற தொகையீடுகள் நேர்மாறு அதிபரவளையச் சார்புகளைத் தருகின்றன.",
  "t1.cat":"a = {a} m கம்பி {W} m இடைவெளியில் {sag} m தொய்கிறது, நீளம் {len} m; கம்பங்களில் கிடைமட்டத்துடன் {ang}° ஆக்குகிறது.",
  "t2.cat":"தொங்கும் கம்பி தொங்குவளைவு, பரவளையம் அல்ல: அடியில் இரண்டும் ஒத்திருக்கும், ஆனால் கம்பங்களருகே தொங்குவளைவு அதிகச் செங்குத்து.",
  "t3":"கேளுங்கள்: வட்டச் சார்புகளிலிருந்து (sin, cos) அதிபரவளையச் சார்புகளுக்கு (sin⁠h, cos⁠h) செல்லும்போது எது மாறுகிறது, எது மாறவில்லை?",
  "t4.lines":"வெப்பமான நாளில் கம்பி விரிவடையும்போது எவ்வளவு தொய்யும் என்பதைப் பொறியாளர்கள் y = a cos⁠h(x ÷ a) மூலம் தீர்மானிக்கின்றனர்.",
  "t4.arch":"தலைகீழாக்கிய தொங்கும் சங்கிலி மிக வலிமையான வளைவு வடிவம்: முற்றிலும் அமுக்கம், பல பாலங்களிலும் குவிமாடங்களிலும் போல.",
  "t4.skydive":"வான்குதிப்பவரின் வேகம் v = vₜ tan⁠h(gt ÷ vₜ): விரைவாக உயர்ந்து முனைய வேகம் vₜ இல் நிலைபெறுகிறது.",
  "t4.calc":"கணிப்பான்கள் பலகையிலுள்ள மடக்கை வடிவங்களால் ar⁠sin⁠h, ar⁠cos⁠h காண்கின்றன.",
  "t4.rule":"ஆஸ்போர்ன் விதி மனப்பாடத்தைக் குறைக்கிறது: முக்கோணவியல் முற்றொருமைகளின் ஓர் அட்டவணை எல்லா அதிபரவளைய முற்றொருமைகளையும் தரும்.",
  "t4.chain":"தொங்கும் சங்கிலியின் ஒரு புள்ளியில் சாய்வு sin⁠h(x ÷ a): இது ஒவ்வொரு தாங்கியிலும் கோணத்தையும் இழுவிசையையும் தீர்மானிக்கிறது.",
  "t4.growth":"வளர்ச்சி eˣ, தேய்வு e⁻ˣ இன் எந்தக் கலவையையும் sin⁠h, cos⁠h ஆல் எழுதலாம், குளிர்விக்கும் துடுப்பில் வெப்ப ஓட்டம் போல.",
  "q1.def":"பலகையில்: eˣ, e⁻ˣ இலிருந்து x = {x} க்கு sin⁠h x, cos⁠h x காண்க.",
  "q1.gr":"பலகையில்: x = {x} க்கு tan⁠h x காண்க.",
  "q1.osb":"பலகையில்: cos²x + sin²x = 1 க்கு ஆஸ்போர்ன் விதியைப் பயன்படுத்தி x = {x} இல் எண்ணியலாகச் சரிபார்க்க.",
  "q1.inv":"பலகையில்: ar⁠sin⁠h x = ln(x + √(x² + 1)) எனக் காட்டி x = {x} இல் மதிப்பு காண்க.",
  "q1.calc":"பலகையில்: x = {x} இல் y = cos⁠h x இன் சாய்வையும் 0 முதல் {x} வரை ∫ dx ÷ √(x² + 1) ஐயும் காண்க.",
  "q1.cat":"பலகையில்: ஒரு கம்பி {W} m இடைவெளியில் y = {a} cos⁠h(x ÷ {a}) ஆகத் தொங்குகிறது. தொய்வையும் கம்பி நீளத்தையும் காண்க.",
  "q2":"sin⁠h(ln {k}), cos⁠h(ln {k}) இன் துல்லிய மதிப்புகளைக் காண்க.",
  "q3":"cos⁠h x = {c} ஐத் தீர்க்க; விடைகளை மடக்கை வடிவிலும் 4 தசம இடங்களுக்கும் தருக.",
  "q4":"0 முதல் {b} வரை ∫ dx ÷ √(x² + 1) மதிப்பிடுக.",
  "q5":"ஒரு கம்பி {s} m இடைவெளிக் கம்பங்களுக்கு இடையே y = {a} cos⁠h(x ÷ {a}) ஐப் பின்பற்றுகிறது. எவ்வளவு தொய்கிறது?",
  "q6":"ஆஸ்போர்ன் விதியால் {e} இன் அதிபரவளைய வடிவை எழுதுக.",
  "s6":"cos ஐ cos⁠h ஆகவும் sin ஐ sin⁠h ஆகவும் மாற்றுக","s6n":"இங்கு இரண்டு sin களின் பெருக்கல் இல்லை, எனவே குறி மாறாது"
 },
 kn:{
   "sw.ex.lines":"ಒಂದು ವಿದ್ಯುತ್ ತಂತಿ {w} m ದೂರದ ಎರಡು ಕಂಬಗಳ ನಡುವೆ ತೂಗಾಡುತ್ತಿದೆ.","sw.ex.arch":"ತಲೆಕೆಳಗಾದ ತೂಗುವ ಸರಪಳಿಯ ಆಕಾರದಲ್ಲಿ ಒಂದು ಕಮಾನು ಕಟ್ಟಲಾಗಿದೆ, {w} m ಅಗಲ.","sw.ex.skydive":"ಒಬ್ಬ ಸ್ಕೈಡೈವರ್‌ನ ವೇಗ ಹೆಚ್ಚುತ್ತದೆ, ನಂತರ ಸ್ಥಿರವಾಗುತ್ತದೆ. \"tan⁠h\" ವಕ್ರ ಅದನ್ನು ವಿವರಿಸುತ್ತದೆ.","sw.ex.calc":"ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗೆ ವಿಲೋಮ ಅತಿಪರವಲಯ ಉತ್ಪನ್ನಗಳು ಬೇಕು; ಅವನ್ನು ಲಘುಗಣಕಗಳಿಂದ ಬರೆಯಬಹುದು.","sw.ex.rule":"sin, cos ನ ತ್ರಿಕೋನಮಿತಿ ನಿಯಮಗಳಿಗೆ sin⁠h, cos⁠h ಗಾಗಿ ಅವಳಿ ನಿಯಮಗಳಿವೆ.","sw.ex.chain":"ತೂಗುವ ಸರಪಳಿಯ ವಕ್ರದ ಇಳಿಜಾರನ್ನು ಕಂಡುಹಿಡಿಯೋಣ.","sw.ex.growth":"sin⁠h, cos⁠h ಗಳು ಬೆಳವಣಿಗೆ (eˣ) ಮತ್ತು ಕ್ಷಯ (e⁻ˣ) ದಿಂದ ನಿರ್ಮಿತ.","sw.idea":"<b>ಅತಿಪರವಲಯ ಉತ್ಪನ್ನಗಳು</b> ಬೆಳವಣಿಗೆ ಮತ್ತು ಕ್ಷಯವನ್ನು ಬೆರೆಸುತ್ತವೆ: cos⁠h x = (eˣ + e⁻ˣ) ÷ 2 ಮತ್ತು sin⁠h x = (eˣ − e⁻ˣ) ÷ 2, ಇಲ್ಲಿ e ≈ 2.718.","sw.cat":"ಮುಕ್ತವಾಗಿ ತೂಗುವ ತಂತಿ y = a × cos⁠h(x ÷ a) ಆಕಾರ ಪಡೆಯುತ್ತದೆ (ಒಂದು <b>ಸರಪಳಿ ವಕ್ರ</b>), ಇಲ್ಲಿ a = {a} m.","sw.catInv":"ತಿರುಗಿಸಿದರೆ ಅದು {sag} m ಎತ್ತರ, ವಕ್ರದ ಉದ್ದಕ್ಕೂ {len} m, ಮತ್ತು ನೆಲವನ್ನು {ang}° ನಲ್ಲಿ ಸಂಧಿಸುತ್ತದೆ. ಈ ಆಕಾರ ತುಂಬಾ ಬಲವಾದ ಕಮಾನು ಕೊಡುತ್ತದೆ.","sw.catHang":"ಅದು ಮಧ್ಯದಲ್ಲಿ <b>{sag} m</b> ಜೋಲುತ್ತದೆ, {len} m ಉದ್ದ, ಮತ್ತು ಪ್ರತಿ ಕಂಬವನ್ನು {ang}° ನಲ್ಲಿ ಸಂಧಿಸುತ್ತದೆ.","sw.try5":"ಪ್ರಯತ್ನಿಸಿ: a ಚಿಕ್ಕದು ಮಾಡಿ ವಕ್ರ ಆಳವಾಗುವುದನ್ನು ನೋಡಿ.","sw.m0":"x = {x} ನಲ್ಲಿ: eˣ = {ex}, e⁻ˣ = {emx}. ಅವುಗಳ ಮೊತ್ತದ ಅರ್ಧ: cos⁠h = <b>{c}</b>; ವ್ಯತ್ಯಾಸದ ಅರ್ಧ: sin⁠h = <b>{s}</b>.","sw.m1":"x = {x} ನಲ್ಲಿ: sin⁠h = {s}, cos⁠h = {c}, tan⁠h = sin⁠h ÷ cos⁠h = <b>{t}</b>. tan⁠h ಯಾವಾಗಲೂ −1 ಮತ್ತು 1 ರ ನಡುವೆ ಇರುತ್ತದೆ, ಸ್ಕೈಡೈವರ್‌ನ ವೇಗ ಸ್ಥಿರವಾದಂತೆ.","sw.m2":"ವೃತ್ತಗಳಿಗೆ cos² + sin² = 1 ಇರುವಂತೆ, ಇಲ್ಲಿ cos⁠h² − sin⁠h² = 1: {c}² − {s2}² = <b>{id1}</b>. ತ್ರಿಕೋನಮಿತಿ ನಿಯಮವನ್ನು ಬದಲಿಸಲು, ಎರಡು sin ಗುಣಿಸುವಲ್ಲಿ ಚಿಹ್ನೆ ಬದಲಿಸಿ.","sw.m3":"ar⁠sin⁠h x = ln(x + √(x² + 1)): ar⁠sin⁠h {x} = <b>{as}</b>.","sw.acY":"ar⁠cos⁠h {x} = {ac}.","sw.acN":"ar⁠cos⁠h ಗೆ x 1 ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚು ಇರಬೇಕು.","sw.m4":"cos⁠h ನ ಇಳಿಜಾರು sin⁠h (sin⁠h ನ ಇಳಿಜಾರು cos⁠h, ಋಣ ಚಿಹ್ನೆ ಇಲ್ಲದೆ). x = {x} ನಲ್ಲಿ: ಇಳಿಜಾರು = <b>{s}</b>.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: x ಸರಿಸಿ ವಕ್ರಗಳು ಮತ್ತು ಸಂಖ್ಯೆಗಳು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಅತಿಪರವಲಯ ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಸರಪಳಿ ವಕ್ರ",
  "fsub":"eˣ, e⁻ˣ ಗಳಿಂದ ನಿರ್ಮಿತ; cos⁠h² − sin⁠h² = 1, cos² + sin² = 1 ರ ಪಾತ್ರ ವಹಿಸುತ್ತದೆ",
  "idea":"sin⁠h x = ½(eˣ − e⁻ˣ), cos⁠h x = ½(eˣ + e⁻ˣ) ಗಳು eˣ ನ ಬೆಸ, ಸಮ ಅರ್ಧಗಳು; tan⁠h x = sin⁠h x ÷ cos⁠h x. ಬಿಂದು (cos⁠h u, sin⁠h u) ಅತಿಪರವಲಯ x² − y² = 1 ರ ಮೇಲೆ ಚಲಿಸುತ್ತದೆ, (cos u, sin u) ವೃತ್ತದ ಮೇಲೆ ಚಲಿಸುವಂತೆ. ಆಸ್ಬೋರ್ನ್ ನಿಯಮ ತ್ರಿಕೋನಮಿತಿ ನಿತ್ಯಸಮೀಕರಣಗಳನ್ನು ಅತಿಪರವಲಯ ರೂಪಕ್ಕೆ ತರುತ್ತದೆ, ವಿಲೋಮಗಳಿಗೆ ಲಘುಗಣಕ ರೂಪಗಳಿವೆ, ನೇತಾಡುವ ತಂತಿ y = a cos⁠h(x ÷ a) ಆಕಾರ ಪಡೆಯುತ್ತದೆ.",
  "p.md":"ನೋಟ","p.x":"x","p.a":"ಸರಪಳಿ ವಕ್ರ ಪ್ರಾಚಲ a","p.w":"ಅರ್ಧ ಅಂತರ w",
  "ex.lines":"⚡ ಕಂಬಗಳ ನಡುವೆ ವಿದ್ಯುತ್ ತಂತಿಗಳು (ಸರಪಳಿ ವಕ್ರ)","ex.arch":"🏛️ ತಲೆಕೆಳಗಾದ ಸರಪಳಿಯಂಥ ಕಮಾನು","ex.skydive":"🪂 ಸ್ಕೈಡೈವರ್ ವೇಗ ಸ್ಥಿರವಾಗುತ್ತದೆ","ex.calc":"🧮 ಲಘುಗಣಕ ರೂಪದಲ್ಲಿ ವಿಲೋಮ ಉತ್ಪನ್ನಗಳು","ex.rule":"📐 ಆಸ್ಬೋರ್ನ್ ನಿಯಮ: ತ್ರಿಕೋನಮಿತಿಯಿಂದ ಅತಿಪರವಲಯಕ್ಕೆ","ex.chain":"⛓️ ನೇತಾಡುವ ಸರಪಳಿಯ ಇಳಿಜಾರು (ಅವಕಲಜಗಳು)","ex.growth":"📈 ಬೆಳವಣಿಗೆ, ಕ್ಷಯ: eˣ ಇಂದ ಅತಿಪರವಲಯ ಉತ್ಪನ್ನಗಳು",
  "v.none":"ನಿರೂಪಿತವಲ್ಲ","v.span":"ಅಂತರ 2w","v.sag":"ಜೋಲು","v.len":"ತಂತಿಯ ಉದ್ದ","v.ang":"ಕಂಬದಲ್ಲಿ ಕೋನ",
  "c.m.def":"eˣ ಇಂದ ವ್ಯಾಖ್ಯಾನಗಳು","c.m.gr":"ನಕ್ಷೆಗಳು","c.m.osb":"ಆಸ್ಬೋರ್ನ್ ನಿಯಮ","c.m.inv":"ವಿಲೋಮ ಉತ್ಪನ್ನಗಳು","c.m.calc":"ಅವಕಲಜ ಮತ್ತು ಸಮಾಕಲನ","c.m.cat":"ಸರಪಳಿ ವಕ್ರ","c.sag":"ಜೋಲು","c.len":"ಉದ್ದ","c.para":"ಪರವಲಯ","c.tan":"ಸ್ಪರ್ಶಕ","c.osb":"ತ್ರಿಕೋನಮಿತಿ → ಅತಿಪರವಲಯ",
  "t1.def":"x = {x} ನಲ್ಲಿ: eˣ = {ex}, e⁻ˣ = {emx}. ಅವುಗಳ ವ್ಯತ್ಯಾಸದ ಅರ್ಧ sin⁠h x = {s}; ಮೊತ್ತದ ಅರ್ಧ cos⁠h x = {c}.",
  "t2.def":"cos⁠h ಸಮ (U ಆಕಾರ, x = 0 ನಲ್ಲಿ ಕನಿಷ್ಠ ಮೌಲ್ಯ 1), sin⁠h ಬೆಸ (ಮೂಲಬಿಂದುವಿನ ಮೂಲಕ). ದೊಡ್ಡ x ಗೆ ಎರಡೂ ಸುಮಾರು ½eˣ.",
  "t1.gr":"sin⁠h {x} = {s}, cos⁠h {x} = {c}, tan⁠h {x} = {t}. tan⁠h ಯಾವಾಗಲೂ −1, 1 ರ ನಡುವೆ ಇರುತ್ತದೆ.",
  "t2.gr":"ಮೂರರ ಪ್ರದೇಶ: ಎಲ್ಲ ವಾಸ್ತವ x. ವ್ಯಾಪ್ತಿ: sin⁠h ಎಲ್ಲ ವಾಸ್ತವಗಳು, cos⁠h ≥ 1, tan⁠h −1, 1 ರ ನಡುವೆ, ಅನಂತಸ್ಪರ್ಶಿಗಳು y = ±1.",
  "t1.osb":"x = {x} ಗೆ cos⁠h²x − sin⁠h²x = {id}: ಬಿಂದು (cos⁠h x, sin⁠h x) ವಕ್ರ x² − y² = 1 ರ ಮೇಲಿದೆ.",
  "t2.osb":"ಆಸ್ಬೋರ್ನ್ ನಿಯಮ: cos ಅನ್ನು cos⁠h ಆಗಿ, sin ಅನ್ನು sin⁠h ಆಗಿ ಬದಲಿಸಿ, ಆದರೆ ಎರಡು sin ಗಳ ಪ್ರತಿ ಗುಣಲಬ್ಧದ (sin², tan², sin x sin y) ಚಿಹ್ನೆ ಬದಲಿಸಿ.",
  "t1.inv":"ar⁠sin⁠h {x} = {as} = ln(x + √(x² + 1)). ar⁠cos⁠h ಗೆ x ≥ 1, ar⁠tan⁠h ಗೆ |x| < 1 ಬೇಕು.",
  "t2.inv":"y = ar⁠sin⁠h x ಎಂದರೆ x = sin⁠h y; ಇದು eʸ ನಲ್ಲಿ ವರ್ಗ ಸಮೀಕರಣ, ಧನ ಮೂಲ ಲಘುಗಣಕ ರೂಪ ಕೊಡುತ್ತದೆ.",
  "t1.calc":"x = {x} ನಲ್ಲಿ cos⁠h ನ ಸ್ಪರ್ಶಕದ ಇಳಿಜಾರು sin⁠h x = {s}. 0 ಯಿಂದ x ವರೆಗೆ 1 ÷ √(t² + 1) ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣ ar⁠sin⁠h x = {as}.",
  "t2.calc":"(sin⁠h x)′ = cos⁠h x, (cos⁠h x)′ = sin⁠h x — sin, cos ಗೆ ಭಿನ್ನವಾಗಿ ಋಣ ಚಿಹ್ನೆ ಇಲ್ಲ. ∫ dx ÷ √(x² + 1) ನಂತಹ ಸಮಾಕಲನಗಳು ವಿಲೋಮ ಅತಿಪರವಲಯ ಉತ್ಪನ್ನಗಳನ್ನು ಕೊಡುತ್ತವೆ.",
  "t1.cat":"a = {a} m ತಂತಿ {W} m ಅಂತರದಲ್ಲಿ {sag} m ಜೋಲುತ್ತದೆ, ಉದ್ದ {len} m; ಕಂಬಗಳಲ್ಲಿ ಸಮತಲದೊಂದಿಗೆ {ang}° ಮಾಡುತ್ತದೆ.",
  "t2.cat":"ನೇತಾಡುವ ತಂತಿ ಸರಪಳಿ ವಕ್ರ, ಪರವಲಯ ಅಲ್ಲ: ತಳದಲ್ಲಿ ಎರಡೂ ಒಂದೇ ತರಹ, ಆದರೆ ಕಂಬಗಳ ಬಳಿ ಸರಪಳಿ ವಕ್ರ ಹೆಚ್ಚು ಕಡಿದು.",
  "t3":"ಕೇಳಿ: ವೃತ್ತೀಯ ಉತ್ಪನ್ನಗಳಿಂದ (sin, cos) ಅತಿಪರವಲಯ ಉತ್ಪನ್ನಗಳಿಗೆ (sin⁠h, cos⁠h) ಹೋದಾಗ ಏನು ಬದಲಾಗುತ್ತದೆ, ಏನು ಹಾಗೆಯೇ ಇರುತ್ತದೆ?",
  "t4.lines":"ಬಿಸಿ ದಿನಗಳಲ್ಲಿ ತಂತಿ ವಿಸ್ತರಿಸಿದಾಗ ಎಷ್ಟು ಜೋಲುತ್ತದೆ ಎಂಬುದನ್ನು ಎಂಜಿನಿಯರ್‌ಗಳು y = a cos⁠h(x ÷ a) ಇಂದ ನಿರ್ಧರಿಸುತ್ತಾರೆ.",
  "t4.arch":"ತಲೆಕೆಳಗಾದ ನೇತಾಡುವ ಸರಪಳಿ ಅತ್ಯಂತ ಬಲವಾದ ಕಮಾನು: ಕೇವಲ ಸಂಪೀಡನ, ಅನೇಕ ಸೇತುವೆ, ಗುಮ್ಮಟಗಳಂತೆ.",
  "t4.skydive":"ಸ್ಕೈಡೈವರ್ ವೇಗ v = vₜ tan⁠h(gt ÷ vₜ): ವೇಗವಾಗಿ ಏರಿ ಅಂತ್ಯ ವೇಗ vₜ ನಲ್ಲಿ ಸ್ಥಿರವಾಗುತ್ತದೆ.",
  "t4.calc":"ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗಳು ಫಲಕದಲ್ಲಿರುವ ಲಘುಗಣಕ ರೂಪಗಳಿಂದ ar⁠sin⁠h, ar⁠cos⁠h ಕಂಡುಹಿಡಿಯುತ್ತವೆ.",
  "t4.rule":"ಆಸ್ಬೋರ್ನ್ ನಿಯಮ ಬಾಯಿಪಾಠ ಉಳಿಸುತ್ತದೆ: ತ್ರಿಕೋನಮಿತಿ ನಿತ್ಯಸಮೀಕರಣಗಳ ಒಂದು ಪಟ್ಟಿ ಎಲ್ಲ ಅತಿಪರವಲಯ ರೂಪಗಳನ್ನು ಕೊಡುತ್ತದೆ.",
  "t4.chain":"ನೇತಾಡುವ ಸರಪಳಿಯ ಒಂದು ಬಿಂದುವಿನಲ್ಲಿ ಇಳಿಜಾರು sin⁠h(x ÷ a): ಇದು ಪ್ರತಿ ಆಧಾರದಲ್ಲಿ ಕೋನ ಮತ್ತು ಎಳೆತ ನಿರ್ಧರಿಸುತ್ತದೆ.",
  "t4.growth":"ಬೆಳವಣಿಗೆ eˣ, ಕ್ಷಯ e⁻ˣ ಗಳ ಯಾವುದೇ ಮಿಶ್ರಣವನ್ನು sin⁠h, cos⁠h ಗಳಿಂದ ಬರೆಯಬಹುದು, ತಂಪಾಗಿಸುವ ರೆಕ್ಕೆಯಲ್ಲಿ ಶಾಖ ಹರಿವಿನಂತೆ.",
  "q1.def":"ಫಲಕದಲ್ಲಿ: eˣ, e⁻ˣ ಗಳಿಂದ x = {x} ಗೆ sin⁠h x, cos⁠h x ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.gr":"ಫಲಕದಲ್ಲಿ: x = {x} ಗೆ tan⁠h x ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.osb":"ಫಲಕದಲ್ಲಿ: cos²x + sin²x = 1 ಕ್ಕೆ ಆಸ್ಬೋರ್ನ್ ನಿಯಮ ಬಳಸಿ x = {x} ನಲ್ಲಿ ಸಂಖ್ಯಾತ್ಮಕವಾಗಿ ಪರೀಕ್ಷಿಸಿ.",
  "q1.inv":"ಫಲಕದಲ್ಲಿ: ar⁠sin⁠h x = ln(x + √(x² + 1)) ಎಂದು ತೋರಿಸಿ x = {x} ನಲ್ಲಿ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.calc":"ಫಲಕದಲ್ಲಿ: x = {x} ನಲ್ಲಿ y = cos⁠h x ನ ಇಳಿಜಾರು ಮತ್ತು 0 ಯಿಂದ {x} ವರೆಗೆ ∫ dx ÷ √(x² + 1) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.cat":"ಫಲಕದಲ್ಲಿ: ಒಂದು ತಂತಿ {W} m ಅಂತರದಲ್ಲಿ y = {a} cos⁠h(x ÷ {a}) ಆಗಿ ನೇತಾಡುತ್ತದೆ. ಜೋಲು ಮತ್ತು ತಂತಿಯ ಉದ್ದ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"sin⁠h(ln {k}), cos⁠h(ln {k}) ಗಳ ನಿಖರ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"cos⁠h x = {c} ಬಿಡಿಸಿ; ಉತ್ತರಗಳನ್ನು ಲಘುಗಣಕ ರೂಪದಲ್ಲಿ ಮತ್ತು 4 ದಶಮಾಂಶ ಸ್ಥಾನಗಳಿಗೆ ಕೊಡಿ.",
  "q4":"0 ಯಿಂದ {b} ವರೆಗೆ ∫ dx ÷ √(x² + 1) ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"ಒಂದು ತಂತಿ {s} m ಅಂತರದ ಕಂಬಗಳ ನಡುವೆ y = {a} cos⁠h(x ÷ {a}) ಅನುಸರಿಸುತ್ತದೆ. ಅದು ಎಷ್ಟು ಜೋಲುತ್ತದೆ?",
  "q6":"ಆಸ್ಬೋರ್ನ್ ನಿಯಮದಿಂದ {e} ನ ಅತಿಪರವಲಯ ರೂಪ ಬರೆಯಿರಿ.",
  "s6":"cos ಅನ್ನು cos⁠h ಆಗಿ, sin ಅನ್ನು sin⁠h ಆಗಿ ಬದಲಿಸಿ","s6n":"ಇಲ್ಲಿ ಎರಡು sin ಗಳ ಗುಣಲಬ್ಧ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಚಿಹ್ನೆ ಬದಲಾಗದು"
 }
},
kw:{
  en:{law:["hyperbolic function","sinh","cosh","tanh","catenary","osborn","arsinh","arcosh","artanh"],
    ex:{lines:["power lines","pylons","overhead cable"],arch:["arch","inverted catenary"],skydive:["skydiver","terminal speed","tanh graph"],calc:["log form","calculator"],rule:["osborn's rule","identities"],chain:["hanging chain","derivative of cosh","slope of a hanging"],growth:["from e^x","growth and decay"]},
    hyw:["hyperbolic function","catenary","osborn"],param:{a:["parameter"],w:["span"]}},
  es:{law:["función hiperbólica","funciones hiperbólicas","seno hiperbólico","coseno hiperbólico","catenaria","osborn"],
    ex:{lines:["cables eléctricos","torres"],arch:["arco","catenaria invertida"],skydive:["paracaidista","velocidad límite"],calc:["forma logarítmica","calculadora"],rule:["regla de osborn","identidades"],chain:["cadena colgante","pendiente"],growth:["crecimiento y decaimiento","desde e^x"]},
    hyw:["funciones hiperbólicas","función hiperbólica","catenaria"],param:{a:["parámetro"],w:["semivano"]}},
  hi:{law:["अतिपरवलयिक फलन","रज्जुवक्र","ऑस्बोर्न"],
    ex:{lines:["बिजली के तार","खंभे"],arch:["मेहराब"],skydive:["स्काईडाइवर"],calc:["लघुगणक रूप","कैलकुलेटर"],rule:["ऑस्बोर्न नियम"],chain:["लटकती जंजीर"],growth:["वृद्धि और क्षय"]},
    hyw:["अतिपरवलयिक फलन","रज्जुवक्र","ऑस्बोर्न"],param:{a:["प्राचल"],w:["फैलाव"]}},
  te:{law:["అతిపరావలయ ప్రమేయ","గొలుసు వక్రం","ఆస్బోర్న్"],
    ex:{lines:["విద్యుత్ తీగలు","స్తంభాలు"],arch:["తోరణం"],skydive:["స్కైడైవర్"],calc:["సంవర్గమాన రూపం","కాలిక్యులేటర్"],rule:["ఆస్బోర్న్ నియమం","సర్వసమీకరణాలు"],chain:["వేలాడే గొలుసు"],growth:["పెరుగుదల"]},
    hyw:["అతిపరావలయ ప్రమేయ","గొలుసు వక్రం","ఆస్బోర్న్"],param:{a:["పరామితి"],w:["వ్యాప్తి"]}},
  ta:{law:["அதிபரவளைய சார்பு","தொங்குவளைவு","ஆஸ்போர்ன்"],
    ex:{lines:["மின் கம்பிகள்","கோபுரங்கள்"],arch:["கட்டட வளைவு","தலைகீழ்"],skydive:["வான்குதி"],calc:["மடக்கை வடிவ","கணிப்பான்"],rule:["ஆஸ்போர்ன் விதி"],chain:["தொங்கும் சங்கிலி"],growth:["வளர்ச்சி"]},
    hyw:["அதிபரவளைய சார்பு","தொங்குவளைவு","ஆஸ்போர்ன்"],param:{a:["அளவுரு"],w:["இடைவெளி"]}},
  kn:{law:["ಅತಿಪರವಲಯ ಉತ್ಪನ್ನ","ಸರಪಳಿ ವಕ್ರ","ಆಸ್ಬೋರ್ನ್"],
    ex:{lines:["ವಿದ್ಯುತ್ ತಂತಿ","ಕಂಬಗಳು"],arch:["ಕಮಾನು"],skydive:["ಸ್ಕೈಡೈವರ್"],calc:["ಲಘುಗಣಕ ರೂಪ","ಕ್ಯಾಲ್ಕುಲೇಟರ್"],rule:["ಆಸ್ಬೋರ್ನ್ ನಿಯಮ"],chain:["ನೇತಾಡುವ ಸರಪಳಿ"],growth:["ಬೆಳವಣಿಗೆ"]},
    hyw:["ಅತಿಪರವಲಯ ಉತ್ಪನ್ನ","ಸರಪಳಿ ವಕ್ರ","ಆಸ್ಬೋರ್ನ್"],param:{a:["ಪ್ರಾಚಲ"],w:["ಅಂತರ"]}}
}
});
})(window.TB);
