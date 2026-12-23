// Volumes of Revolution, Cross-Sections & Arc Length — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='revolution', tx=TB.tr(ID);
// method (choice): disc, washer (inner radius c), shell about the y-axis, square cross-sections, arc length
const M=['V = π∫ f(x)² dx','V = π∫ (f² − c²) dx','V = 2π∫ x·f(x) dx','V = ∫ f(x)² dx  □','L = ∫ √(1 + f′²) dx'], md=v=>Math.max(0,M.indexOf(v));
const simpson=(g,a,b,N=200)=>{ if(b<=a) return 0; const h=(b-a)/N; let s=g(a)+g(b); for(let i=1;i<N;i++) s+=g(a+i*h)*(i%2?4:2); return s*h/3; };
const fstr=(k,n)=>(fmt(k)==='1'?'':fmt(k))+(n===0.5?'√x':n===1?'x':n===2?'x²':n===3?'x³':'x^'+fmt(n));
TB.topic({
id:ID, subj:'math', ord:142, short:"V = π∫ y² dx",
hint:[],
route:[{re:'solids? of revolution|volumes? of revolution|disc method|disk method|washer method|shell method|cylindrical shells?|known cross[- ]?sections?|square cross[- ]?sections?|volume by cross[- ]?sections?|arc length of (the |a )?(curve|graph|parabola|cable|y)|revolved about|rotated about|rotating the region|s[oó]lidos? de revoluci[oó]n|m[eé]todo de (discos|arandelas|capas)|longitud de (arco|la curva)',kw:'rvw',s:30}],
formula:'V = ∫ A(x) dx,  L = ∫ √(1 + (dy/dx)²) dx',
params:{ m:{l:'p.m',choice:M}, k:{l:'p.k',u:'',min:0.01,max:3,step:0.01}, n:{l:'p.n',u:'',min:0.5,max:3,step:0.5}, a:{l:'p.a',u:'cm',min:0,max:8,step:0.5}, b:{l:'p.b',u:'cm',min:0.5,max:12,step:0.5}, c:{l:'p.c',u:'cm',min:0,max:5,step:0.25} },
examples:[
  {id:'vase',set:{m:M[0],k:1.5,n:0.5,a:0,b:9,c:0}},
  {id:'cone',set:{m:M[0],k:0.4,n:1,a:0,b:10,c:0}},
  {id:'bush',set:{m:M[1],k:2,n:0.5,a:1,b:9,c:1}},
  {id:'wheel',set:{m:M[2],k:0.2,n:2,a:1,b:6,c:0}},
  {id:'sculpt',set:{m:M[3],k:0.5,n:1,a:0,b:8,c:0}},
  {id:'cable',set:{m:M[4],k:0.05,n:2,a:0,b:12,c:0}}
],
calc(p){ const mode=md(p.m), k=p.k, n=p.n, lo=Math.min(p.a,p.b), hi=Math.max(p.a,p.b), c=p.c, f=x=>k*Math.pow(Math.max(x,0),n);
  const disc=Math.PI*k*k*(Math.pow(hi,2*n+1)-Math.pow(lo,2*n+1))/(2*n+1);
  const wash=Math.PI*simpson(x=>{ const R=f(x), r0=Math.min(c,R); return R*R-r0*r0; },lo,hi,400);
  const shell=2*Math.PI*k*(Math.pow(hi,n+2)-Math.pow(lo,n+2))/(n+2);
  const sq=disc/Math.PI;
  const arcG=u=>2*Math.sqrt(u*u+k*k*n*n*Math.pow(u,4*n-2)); // x = u²: √(1 + f′²) dx = 2√(u² + k²n²u^(4n−2)) du
  const arc=simpson(arcG,Math.sqrt(lo),Math.sqrt(hi),400), chord=Math.hypot(hi-lo,f(hi)-f(lo));
  const V=[disc,wash,shell,sq,arc][mode];
  return {mode,k,n,lo,hi,c,f,disc,wash,shell,sq,arc,chord,V,fh:f(hi),fl:f(lo)}; },
vals(p,r,ex){ const o=[['f(x)',fstr(p.k,p.n)],['a … b',fmt(r.lo)+' … '+fmt(r.hi)+' cm']];
  if(r.mode===1) o.push(['c',fmt(p.c)+' cm']);
  if(r.mode===4) o.push([tx('v.chord'),fmt(r.chord,3)+' cm'],[tx('v.L'),fmt(r.arc,4)+' cm']);
  else o.push([tx('v.V'),fmt(r.V,4)+' cm³'],[tx('v.cyl'),fmt(Math.PI*Math.max(r.fh,r.fl)*Math.max(r.fh,r.fl)*(r.hi-r.lo),4)+' cm³']);
  return o; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const m=r.mode, fs=fstr(p.k,p.n), a=fmt(r.lo), b=fmt(r.hi), out=[], S=(k,v)=>tx('sw.'+k,v), V=v=>v<0.01?S('lt'):fmt(v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and formulas are filled in with {placeholders}.
  const w={fs,a,b,c:fmt(p.c),chord:fmt(r.chord,2),arc:fmt(r.arc,2),V:V(r.V)};
  out.push(S(ex.id,w)+' '+S('range',w));
  if(m===4){ out.push(S('arc1'));
    out.push(S('arc2',w));
    out.push(S('arcTry')); return out; }
  out.push(S('vol'));
  out.push(S(m===0?'m0':m===1?'m1':m===2?'m2':'m3',w));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const o={f:fstr(p.k,p.n),a:fmt(r.lo),b:fmt(r.hi),c:fmt(p.c),V:fmt(r.V,4),L:fmt(r.arc,4),C:fmt(r.chord,3),R:fmt(r.fh,3)};
  return [tx('t1.'+r.mode,o),tx('t2.'+r.mode,o),tx('t3.'+r.mode,o),tx('t4.'+ex.id),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); c.save();
  const fin=t>=999, ph=fin?1:clamp(((t%7)/7)*1.15,0,1), lo=r.lo, hi=r.hi, span=Math.max(hi-lo,1e-6), u=lo+span*ph;
  const fmax=Math.max(r.fh,r.fl,r.mode===1?p.c:0,1e-6), gx0=60, gx1=460, gy1=430, gy0=90;
  const X=x=>gx0+(x-lo)/span*(gx1-gx0), Y=y=>gy1-y/fmax*(gy1-gy0);
  // 2-D region
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx0-10,gy1); c.lineTo(gx1+20,gy1); c.moveTo(gx0,gy1+10); c.lineTo(gx0,gy0-30); c.stroke();
  c.fillStyle='rgba(57,208,255,0.18)'; c.beginPath(); c.moveTo(X(lo),gy1); for(let i=0;i<=80;i++){ const x=lo+span*i/80; c.lineTo(X(x),Y(r.f(x))); } c.lineTo(X(hi),gy1); c.closePath(); c.fill();
  if(r.mode===1){ c.fillStyle=THEME.sky; c.beginPath(); c.moveTo(X(lo),gy1); for(let i=0;i<=80;i++){ const x=lo+span*i/80; c.lineTo(X(x),Y(Math.min(p.c,r.f(x)))); } c.lineTo(X(hi),gy1); c.closePath(); c.fill();
    c.setLineDash([7,6]); c.strokeStyle=THEME.force; c.beginPath(); c.moveTo(gx0,Y(p.c)); c.lineTo(gx1,Y(p.c)); c.stroke(); c.setLineDash([]); label(c,'y = '+fmt(p.c),gx1-30,Y(p.c)-16,THEME.force,13); }
  c.strokeStyle=THEME.vel; c.lineWidth=3.5; c.beginPath(); for(let i=0;i<=120;i++){ const x=lo+span*i/120; i?c.lineTo(X(x),Y(r.f(x))):c.moveTo(X(x),Y(r.f(x))); } c.stroke();
  if(r.mode===4){ const ns=fin?32:Math.pow(2,1+Math.floor(ph*4.99)); let L=0; c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.beginPath();
    for(let i=0;i<=ns;i++){ const x=lo+span*i/ns, y=r.f(x); if(i){ const xp=lo+span*(i-1)/ns; L+=Math.hypot(x-xp,y-r.f(xp)); } i?c.lineTo(X(x),Y(y)):c.moveTo(X(x),Y(y)); } c.stroke();
    for(let i=0;i<=ns;i++){ const x=lo+span*i/ns; c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(x),Y(r.f(x)),3,0,7); c.fill(); }
    label(c,tx('c.seg',{n:ns})+': '+fmt(L,4)+' cm',260,40,THEME.gold,15); }
  else { const dx=span/24, x1=Math.min(u,hi), x0s=Math.max(lo,x1-dx); c.fillStyle=THEME.force; c.globalAlpha=0.55;
    if(r.mode===1){ c.fillRect(X(x0s),Y(r.f(x1)),X(x1)-X(x0s),Y(Math.min(p.c,r.f(x1)))-Y(r.f(x1))); } else c.fillRect(X(x0s),Y(r.f(x1)),X(x1)-X(x0s),gy1-Y(r.f(x1))); c.globalAlpha=1;
    label(c,(r.mode===2?'r = x = ':'x = ')+fmt(x1),X(x1),gy1+22,THEME.force,13); }
  label(c,'y = '+fstr(p.k,p.n),gx0+90,gy0-40,THEME.vel,15); label(c,fmt(lo),X(lo),gy1+44,THEME.muted,12); label(c,fmt(hi),X(hi),gy1+44,THEME.muted,12);
  // 3-D view (right)
  const ox=540, ow=380, oy=240, rh=150, Xs=x=>ox+(x-lo)/span*ow, Rs=y=>y/fmax*rh, e=0.28;
  if(r.mode===0||r.mode===1){ const N=18; c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.setLineDash([5,5]); c.beginPath(); c.moveTo(ox-20,oy); c.lineTo(ox+ow+20,oy); c.stroke(); c.setLineDash([]);
    for(let i=0;i<=N;i++){ const x=lo+span*i/N; if(x>u+1e-9) break; const R=Rs(r.f(x)), r0=r.mode===1?Rs(Math.min(p.c,r.f(x))):0;
      c.strokeStyle='rgba(57,208,255,0.75)'; c.lineWidth=2; c.beginPath(); c.ellipse(Xs(x),oy,Math.max(R*e,0.5),Math.max(R,0.5),0,0,7); c.stroke();
      if(r0>0.5){ c.strokeStyle='rgba(255,95,168,0.75)'; c.beginPath(); c.ellipse(Xs(x),oy,r0*e,r0,0,0,7); c.stroke(); } }
    c.strokeStyle=THEME.vel; c.lineWidth=3; [1,-1].forEach(sg=>{ c.beginPath(); for(let i=0;i<=60;i++){ const x=lo+span*i/60; if(x>u+1e-9) break; const yy=oy-sg*Rs(r.f(x)); i?c.lineTo(Xs(x),yy):c.moveTo(Xs(x),yy); } c.stroke(); }); }
  else if(r.mode===2){ const ax=ox+ow/2, base=400, hs=200/fmax, ws=(ow/2)/Math.max(hi,1e-6); c.strokeStyle=THEME.muted; c.setLineDash([5,5]); c.beginPath(); c.moveTo(ax,base+20); c.lineTo(ax,base-230); c.stroke(); c.setLineDash([]);
    for(let i=0;i<=10;i++){ const x=lo+span*i/10; if(x>u+1e-9) break; const R=x*ws, hgt=r.f(x)*hs; c.strokeStyle=i%2?'rgba(57,208,255,0.8)':'rgba(255,201,77,0.8)'; c.lineWidth=2;
      c.beginPath(); c.ellipse(ax,base,Math.max(R,0.5),Math.max(R*e,0.5),0,0,7); c.stroke(); c.beginPath(); c.ellipse(ax,base-hgt,Math.max(R,0.5),Math.max(R*e,0.5),0,0,7); c.stroke();
      c.beginPath(); c.moveTo(ax-R,base); c.lineTo(ax-R,base-hgt); c.moveTo(ax+R,base); c.lineTo(ax+R,base-hgt); c.stroke(); } label(c,'y',ax+14,base-226,THEME.muted,13); }
  else if(r.mode===3){ const N=14; for(let i=0;i<=N;i++){ const x=lo+span*i/N; if(x>u+1e-9) break; const s=Rs(r.f(x)), bx=Xs(x)-s*0.35, by=oy+90;
      c.fillStyle='rgba(255,201,77,0.35)'; c.strokeStyle=THEME.gold; c.lineWidth=1.5; c.beginPath(); c.moveTo(bx,by); c.lineTo(bx+s*0.35,by-s*0.35); c.lineTo(bx+s*0.35,by-s*0.35-s); c.lineTo(bx,by-s); c.closePath(); c.fill(); c.stroke(); }
    label(c,'□  A(x) = f(x)²',ox+ow/2,oy+130,THEME.gold,14); }
  else { const rows=[2,4,8,16,32].map(ns=>{ let L=0; for(let i=1;i<=ns;i++){ const x=lo+span*i/ns, xp=lo+span*(i-1)/ns; L+=Math.hypot(x-xp,r.f(x)-r.f(xp)); } return ns+':  '+fmt(L,4); });
    readout(c,[tx('c.chords'),...rows,'∫ → '+fmt(r.arc,4)+' cm'],ox+60,90); }
  const acc=r.mode===4?r.arc:r.mode===0?Math.PI*r.k*r.k*(Math.pow(u,2*r.n+1)-Math.pow(lo,2*r.n+1))/(2*r.n+1):r.mode===2?2*Math.PI*r.k*(Math.pow(u,r.n+2)-Math.pow(lo,r.n+2))/(r.n+2):r.mode===3?r.k*r.k*(Math.pow(u,2*r.n+1)-Math.pow(lo,2*r.n+1))/(2*r.n+1):Math.PI*simpson(x=>{ const R=r.f(x), r0=Math.min(p.c,R); return R*R-r0*r0; },lo,u,40);
  const lines=r.mode===4?[M[4],'x = '+fmt(lo)+' … '+fmt(hi),'L = '+fmt(r.arc,4)+' cm']:[M[r.mode],'∫ '+fmt(lo)+' … '+fmt(u,3)+':  '+fmt(acc,4)+' cm³','V = '+fmt(r.V,4)+' cm³'];
  readout(c,lines,W-410,r.mode===4?400:20);
  c.restore(); },
problems(p,r,ex){ const F=fstr(p.k,p.n), a=fmt(r.lo), b=fmt(r.hi), k=fmt(p.k), n=p.n; let cur;
  if(r.mode===0) cur={from:true,q:tx('q1.0',{f:F,a,b}),steps:[`V = π∫ (${k}x^${fmt(n)})² dx = π × ${fmt(p.k*p.k,4)} ∫ x^${fmt(2*n)} dx`,`= π × ${fmt(p.k*p.k,4)} × [x^${fmt(2*n+1)} ÷ ${fmt(2*n+1)}]  (${a} → ${b})`],ans:`${fmt(r.disc,4)} cm³`};
  else if(r.mode===1) cur={from:true,q:tx('q1.1',{f:F,a,b,c:fmt(p.c)}),steps:[`R = ${F},  r = ${fmt(p.c)}`,`V = π∫ (R² − r²) dx  (${a} → ${b})`],ans:`${fmt(r.wash,4)} cm³`};
  else if(r.mode===2) cur={from:true,q:tx('q1.2',{f:F,a,b}),steps:[`V = 2π∫ x × ${F} dx = 2π × ${k} ∫ x^${fmt(n+1)} dx`,`= 2π × ${k} × [x^${fmt(n+2)} ÷ ${fmt(n+2)}]  (${a} → ${b})`],ans:`${fmt(r.shell,4)} cm³`};
  else if(r.mode===3) cur={from:true,q:tx('q1.3',{f:F,a,b}),steps:[`A(x) = (${F})² = ${fmt(p.k*p.k,4)}x^${fmt(2*n)}`,`V = ∫ A(x) dx = ${fmt(p.k*p.k,4)} × [x^${fmt(2*n+1)} ÷ ${fmt(2*n+1)}]  (${a} → ${b})`],ans:`${fmt(r.sq,4)} cm³`};
  else cur={from:true,q:tx('q1.4',{f:F,a,b}),steps:[`dy/dx = ${fmt(p.k*n,4)}x^${fmt(n-1)}`,`L = ∫ √(1 + (${fmt(p.k*n,4)}x^${fmt(n-1)})²) dx  (${a} → ${b})`,tx('s1.4',{C:fmt(r.chord,3)})],ans:`${fmt(r.arc,4)} cm`};
  const b2=pick([2,4,6,8]); const q2={q:tx('q2',{b:b2}),steps:['V = π∫ (√x)² dx = π∫ x dx',`= π × ${b2}² ÷ 2 = ${b2*b2/2}π`],ans:`${b2*b2/2}π ≈ ${fmt(Math.PI*b2*b2/2,4)}`};
  const k3=pick([1,2,3]); const q3={q:tx('q3',{k:k3}),steps:[tx('s3a',{k:k3}),`V = π∫ ((${k3}x)² − (${k3}x²)²) dx = ${k3*k3}π∫ (x² − x⁴) dx  (0 → 1)`,`= ${k3*k3}π(1/3 − 1/5) = ${2*k3*k3}π/15`],ans:`${2*k3*k3}π/15 ≈ ${fmt(2*k3*k3*Math.PI/15,4)}`};
  const b4=pick([1,2,3]); const q4={q:tx('q4',{b:b4}),steps:['V = 2π∫ x·x² dx = 2π∫ x³ dx',`= 2π × ${b4}⁴ ÷ 4 = ${b4**4/2}π`],ans:`${b4**4/2}π ≈ ${fmt(Math.PI*b4**4/2,4)}`};
  const k5=pick([1,2,3]), b5=pick([3,6]); const q5={q:tx('q5',{k:k5,b:b5}),steps:[`A(x) = (${k5}x)² = ${k5*k5}x²`,`V = ∫ ${k5*k5}x² dx = ${k5*k5} × ${b5}³ ÷ 3`],ans:`${k5*k5*b5**3/3}`};
  const b6=pick([3,8,15,24]), s6=Math.sqrt(1+b6); const q6={q:tx('q6',{b:b6}),steps:['dy/dx = √x ⇒ √(1 + (dy/dx)²) = √(1 + x)',`L = ∫ √(1 + x) dx = (2/3)[(1 + x)^(3/2)]  (0 → ${b6})`,`= (2/3)(${fmt(s6**3)} − 1)`],ans:fmt(2*(s6**3-1)/3,4)};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase().replace(/−/g,'-');
  if(x.has(q,K.mw)) setP('m',M[1],tx('und.1')); else if(x.has(q,K.ms)) setP('m',M[2],tx('und.2')); else if(x.has(q,K.mx)) setP('m',M[3],tx('und.3')); else if(x.has(q,K.ml)) setP('m',M[4],tx('und.4')); else if(x.has(q,K.md)) setP('m',M[0],tx('und.0'));
  const used=v=>nums.forEach(n=>{ if(Math.abs(n.v-v)<1e-9) n.kind='used'; });
  const fm=low.match(/y\s*=\s*(\d+(?:\.\d+)?)?\s*(?:\*|·|×)?\s*(√\s*x|sqrt\s*\(?\s*x\s*\)?|x\s*\^\s*(\d+(?:\.\d+)?)|x²|x³|x)/);
  if(fm){ const k=fm[1]?+fm[1]:1, e=/√|sqrt/.test(fm[2])?0.5:fm[3]?+fm[3]:/²/.test(fm[2])?2:/³/.test(fm[2])?3:1; setP('k',k,'y = '+fstr(k,e)); setP('n',e,'n = '+fmt(e)); if(fm[1]) used(k); if(fm[3]) used(e); }
  const rg=low.match(/(?:from|de|से|నుండి|నుంచి|முதல்|ರಿಂದ)?\s*x?\s*=?\s*(\d+(?:\.\d+)?)\s*(?:to|a|तक|से|వరకు|నుండి|வரை|ರವರೆಗೆ|…|\.\.|–|-)\s*(\d+(?:\.\d+)?)/);
  if(rg){ const A=+rg[1], B=+rg[2]; if(B>A){ setP('a',A,'a = '+fmt(A)); setP('b',B,'b = '+fmt(B)); used(A); used(B); } }
  const cm=low.match(/(?:y|c)\s*=\s*(\d+(?:\.\d+)?)\s*(?:line|recta|रेखा|రేఖ|கோடு|ರೇಖೆ)/); if(cm){ setP('c',+cm[1],'c = '+cm[1]); used(+cm[1]); } },
tests:[
  ["en","volume of revolution: flower vase, y = 1.5√x from 0 to 9 rotated about the x-axis, disc method","vase",{"m":M[0],"k":1.5,"n":0.5,"a":0,"b":9}],
  ["en","ice cream cone as a solid of revolution, y = 0.4x from 0 to 10, disc method","cone",{"m":M[0],"k":0.4,"n":1,"a":0,"b":10}],
  ["en","washer method: metal bushing, region between y = 2√x and the line y = 1, from 1 to 9","bush",{"m":M[1],"k":2,"n":0.5,"a":1,"b":9}],
  ["en","shell method on a pottery wheel: y = 0.2x² from 1 to 6 rotated about the y-axis","wheel",{"m":M[2],"k":0.2,"n":2,"a":1,"b":6}],
  ["en","volume with known square cross-sections for a sculpture, base under y = 0.5x from 0 to 8","sculpt",{"m":M[3],"k":0.5,"n":1,"a":0,"b":8}],
  ["en","arc length of the curve of a bridge cable y = 0.05x² from 0 to 12","cable",{"m":M[4],"k":0.05,"n":2,"a":0,"b":12}],
  ["es","sólido de revolución: florero, y = 2√x de 0 a 4, método de discos","vase",{"m":M[0],"k":2,"n":0.5,"a":0,"b":4}],
  ["es","longitud de arco del cable de un puente, y = 0.1x² de 0 a 10","cable",{"m":M[4],"k":0.1,"n":2,"a":0,"b":10}],
  ["hi","परिक्रमण ठोस का आयतन: आइसक्रीम कोन, y = 0.5x, 0 से 6 तक, चकती विधि","cone",{"m":M[0],"k":0.5,"n":1,"a":0,"b":6}],
  ["hi","चाप की लंबाई: पुल का केबल वक्र y = 0.05x², 0 से 10 तक","cable",{"m":M[4],"a":0,"b":10}],
  ["te","భ్రమణ ఘనపరిమాణం: కుండల చక్రం, స్థూపాకార పొర పద్ధతి, y = 0.2x²","wheel",{"m":M[2],"k":0.2,"n":2}],
  ["te","వక్రరేఖ చాప పొడవు: వంతెన కేబుల్ y = 0.05x²","cable",{"m":M[4]}],
  ["ta","சுழற்சித் திண்மம்: பூச்சாடி, y = 1.5√x, வட்டுத் தட்டு முறை","vase",{"m":M[0],"k":1.5,"n":0.5}],
  ["ta","வளையத் தட்டு முறை: உலோகப் புதர், y = 2√x","bush",{"m":M[1],"k":2,"n":0.5}],
  ["kn","ಪರಿಭ್ರಮಣ ಘನ: ಶಿಲ್ಪ, ತಿಳಿದ ಚೌಕ ಅಡ್ಡಛೇದಗಳು, y = 0.5x","sculpt",{"m":M[3],"k":0.5,"n":1}],
  ["kn","ಪರಿಭ್ರಮಣ ಘನ: ಐಸ್‌ಕ್ರೀಮ್ ಕೋನ್, ಬಿಲ್ಲೆ ವಿಧಾನ, y = 0.4x","cone",{"m":M[0],"k":0.4,"n":1}]
],
i18n:{
 en:{
   "sw.lt":"less than 0.01","sw.vase":"A potter spins the curve y = {fs} to make a vase.","sw.cone":"The straight line y = {fs} is spun round to make an ice-cream cone.","sw.bush":"A metal bushing: the curve y = {fs} is spun round, with a hole of radius {c} cm through the middle.","sw.wheel":"On a pottery wheel, the curve y = {fs} is spun around the upright axis to make a dish.","sw.sculpt":"A sculpture has square slices; each square's side is y = {fs}.","sw.cable":"A bridge cable hangs in the curve y = {fs}.","sw.range":"We look from x = {a} to x = {b} cm.","sw.arc1":"To measure a curvy line, cut it into many tiny straight pieces and add their lengths (each one is a little slope, found with Pythagoras).","sw.arc2":"The straight line between the ends is {chord} cm. The curve itself is longer: <b>{arc} cm</b>.","sw.arcTry":"Try it: make k bigger so the cable sags more, and watch its length grow.","sw.vol":"To find a solid's volume, cut it into very thin slices, find each slice's volume, and add them all up (that adding is an <b>integral</b>).","sw.m0":"Each slice is a thin coin (disc) of radius y: volume π × y² × thickness. Adding them from {a} to {b} gives <b>{V} cm³</b>.","sw.m1":"Each slice is a coin with a hole (a washer): π × (outer² − hole²) × thickness. Adding them gives <b>{V} cm³</b>.","sw.m2":"Each slice is a thin tube (a shell) of radius x and height y: 2π × x × y × thickness. Adding them gives <b>{V} cm³</b>.","sw.m3":"Each slice is a thin square tile of side y: y × y × thickness. Adding them gives <b>{V} cm³</b>.","sw.try":"Try it: move \"to x = b\" further and watch the solid and its volume grow.",
  "name":"Volumes of Revolution, Cross-Sections & Arc Length",
  "fsub":"slice the solid into thin discs, washers, shells or known cross-sections and add them with an integral; arc length adds tiny hypotenuses",
  "idea":"Spin a region around an axis and you get a solid. Cut it into thin slices: each disc has volume πr²·dx, each washer π(R² − r²)·dx, each shell 2πr·h·dx. The integral adds infinitely many slices. In the same way, a curve's length adds tiny pieces √(dx² + dy²).",
  "p.m":"method","p.k":"k in y = kxⁿ","p.n":"power n","p.a":"from x = a","p.b":"to x = b","p.c":"inner radius c (washer)",
  "ex.vase":"🏺 Flower vase (disc)","ex.cone":"🍦 Ice-cream cone (disc)","ex.bush":"🔩 Machined bushing (washer)","ex.wheel":"🏺 Pottery-wheel dish (shell)","ex.sculpt":"🗿 Sculpture with square slices","ex.cable":"🌉 Bridge cable length",
  "v.V":"volume","v.cyl":"bounding cylinder","v.chord":"straight chord","v.L":"arc length",
  "t1.0":"Each slice at x is a disc of radius f(x), volume π f(x)² dx. Adding them from {a} to {b} for y = {f} gives V = {V} cm³.",
  "t1.1":"Each slice is a washer: outer radius f(x) = {f}, inner radius {c}. V = π∫ (R² − r²) dx = {V} cm³ — the hole removes the inner cylinder.",
  "t1.2":"Rotating about the y-axis, each strip at x becomes a thin cylindrical shell: radius x, height f(x), thickness dx. V = 2π∫ x f(x) dx = {V} cm³.",
  "t1.3":"Here nothing spins: every slice across the base is a square of side f(x) = {f}, so A(x) = f(x)² and V = ∫ A(x) dx = {V} cm³.",
  "t1.4":"Join points on y = {f} with straight segments: more segments → closer to the curve. The straight chord is {C} cm; the arc is L = {L} cm.",
  "t2.0":"Why it works: volume = area of the slice × thickness. As dx → 0 the sum of discs becomes the integral (a Riemann sum).",
  "t2.1":"Washer = big disc minus small disc. Never write π(R − r)²: square each radius first, then subtract.",
  "t2.2":"Shells are best when the axis is vertical but y = f(x) is given: unroll a shell into a thin slab of length 2πx, height f(x), thickness dx.",
  "t2.3":"Any known cross-section works: squares (A = s²), semicircles (A = πs²/8), equilateral triangles (A = √3 s²/4). Find A(x), then integrate.",
  "t2.4":"A tiny piece of curve is the hypotenuse of a triangle with sides dx and dy: √(dx² + dy²) = √(1 + (dy/dx)²) dx.",
  "t3.0":"Ask: which simple solid has the same volume as y = kx rotated from 0 to h? (A cone: πr²h ÷ 3.)",
  "t3.1":"Ask: what happens to the volume if c grows until it equals f(x) everywhere? (It becomes 0: no material left.)",
  "t3.2":"Ask: could you get the same volume with discs/washers in y? (Yes, but you would have to solve y = f(x) for x first.)",
  "t3.3":"Ask: how would the volume change if the squares were replaced by semicircles of the same width? (Multiply by π/8.)",
  "t3.4":"Ask: why is the arc always at least as long as the straight chord? (The shortest path between two points is the straight line.)",
  "t4.vase":"Glass blowers and potters shape vases by spinning: the profile curve decides how much water the vase holds.",
  "t4.cone":"An ice-cream cone is y = kx rotated: the integral gives the cone formula ⅓πr²h without memorising it.",
  "t4.bush":"Factories turn metal bushings and pipe fittings on a lathe: outer shape minus the drilled hole is a washer integral.",
  "t4.wheel":"On a pottery wheel the clay spins about a vertical axis, so shells about the y-axis are the natural slices.",
  "t4.sculpt":"Architects and 3-D printers build objects layer by layer: volume = sum of slice areas × thickness.",
  "t4.cable":"Engineers need the exact length of a hanging bridge cable to order the steel: the arc length integral gives it.",
  "t5":"Choose the slice that is perpendicular to the axis of rotation for discs/washers, and parallel to it for shells.",
  "q1.0":"On the board: the region under y = {f} from x = {a} to {b} is rotated about the x-axis. Find the volume (cm³).",
  "q1.1":"On the board: the region between y = {f} and y = {c} from x = {a} to {b} is rotated about the x-axis. Find the volume (cm³).",
  "q1.2":"On the board: the region under y = {f} from x = {a} to {b} is rotated about the y-axis. Use shells to find the volume (cm³).",
  "q1.3":"On the board: a solid has the region under y = {f} (x from {a} to {b}) as its base; every cross-section across the x-axis is a square. Find its volume (cm³).",
  "q1.4":"On the board: find the length of the curve y = {f} from x = {a} to {b} (cm).",
  "s1.4":"Check: the arc must be longer than the chord {C} cm.",
  "q2":"The region under y = √x from 0 to {b} is rotated about the x-axis. Find the volume.",
  "q3":"Find the volume when the region between y = {k}x and y = {k}x² (0 ≤ x ≤ 1) is rotated about the x-axis.",
  "s3a":"Outer radius {k}x, inner radius {k}x² (they meet at x = 0 and x = 1).",
  "q4":"The region under y = x² from 0 to {b} is rotated about the y-axis. Use shells to find the volume.",
  "q5":"A solid's base is the triangle under y = {k}x from 0 to {b}; cross-sections across the x-axis are squares. Find its volume.",
  "q6":"Find the length of y = (2/3)x^(3/2) from x = 0 to {b}.",
  "c.seg":"{n} segments","c.chords":"segments: length",
  "und.0":"disc method","und.1":"washer method","und.2":"shell method","und.3":"known cross-sections","und.4":"arc length"
 },
 es:{
   "sw.lt":"menos de 0.01","sw.vase":"Un alfarero gira la curva y = {fs} para hacer un jarrón.","sw.cone":"La recta y = {fs} se gira para hacer un cucurucho de helado.","sw.bush":"Un casquillo de metal: la curva y = {fs} se gira, con un agujero de radio {c} cm por el centro.","sw.wheel":"En un torno de alfarero, la curva y = {fs} se gira alrededor del eje vertical para hacer un plato.","sw.sculpt":"Una escultura tiene rebanadas cuadradas; el lado de cada cuadrado es y = {fs}.","sw.cable":"Un cable de puente cuelga con la forma de la curva y = {fs}.","sw.range":"Miramos desde x = {a} hasta x = {b} cm.","sw.arc1":"Para medir una línea curva, córtala en muchos trocitos rectos y suma sus longitudes (cada uno es una pequeña pendiente, que se halla con Pitágoras).","sw.arc2":"La recta entre los extremos mide {chord} cm. La curva en sí es más larga: <b>{arc} cm</b>.","sw.arcTry":"Pruébalo: haz k más grande para que el cable cuelgue más y mira cómo crece su longitud.","sw.vol":"Para hallar el volumen de un sólido, córtalo en rebanadas muy finas, halla el volumen de cada una y súmalas todas (esa suma es una <b>integral</b>).","sw.m0":"Cada rebanada es una moneda fina (disco) de radio y: volumen π × y² × grosor. Sumarlas de {a} a {b} da <b>{V} cm³</b>.","sw.m1":"Cada rebanada es una moneda con agujero (una arandela): π × (exterior² − agujero²) × grosor. Sumarlas da <b>{V} cm³</b>.","sw.m2":"Cada rebanada es un tubo fino (una capa) de radio x y altura y: 2π × x × y × grosor. Sumarlas da <b>{V} cm³</b>.","sw.m3":"Cada rebanada es una baldosa cuadrada fina de lado y: y × y × grosor. Sumarlas da <b>{V} cm³</b>.","sw.try":"Pruébalo: mueve \"hasta x = b\" más lejos y mira cómo crecen el sólido y su volumen.",
  "name":"Volúmenes de revolución, secciones transversales y longitud de arco",
  "fsub":"corta el sólido en discos, arandelas, capas o secciones conocidas muy delgadas y súmalas con una integral; la longitud de arco suma hipotenusas diminutas",
  "idea":"Gira una región alrededor de un eje y obtienes un sólido. Córtalo en rebanadas finas: cada disco tiene volumen πr²·dx, cada arandela π(R² − r²)·dx, cada capa 2πr·h·dx. La integral suma infinitas rebanadas. Igual, la longitud de una curva suma trocitos √(dx² + dy²).",
  "p.m":"método","p.k":"k en y = kxⁿ","p.n":"potencia n","p.a":"desde x = a","p.b":"hasta x = b","p.c":"radio interior c (arandela)",
  "ex.vase":"🏺 Florero (discos)","ex.cone":"🍦 Cono de helado (discos)","ex.bush":"🔩 Buje torneado (arandelas)","ex.wheel":"🏺 Plato en torno de alfarero (capas)","ex.sculpt":"🗿 Escultura con rebanadas cuadradas","ex.cable":"🌉 Longitud del cable de un puente",
  "v.V":"volumen","v.cyl":"cilindro envolvente","v.chord":"cuerda recta","v.L":"longitud de arco",
  "t1.0":"Cada rebanada en x es un disco de radio f(x), volumen π f(x)² dx. Sumando de {a} a {b} para y = {f} se obtiene V = {V} cm³.",
  "t1.1":"Cada rebanada es una arandela: radio exterior f(x) = {f}, radio interior {c}. V = π∫ (R² − r²) dx = {V} cm³: el hueco quita el cilindro interior.",
  "t1.2":"Al girar alrededor del eje y, cada franja en x se vuelve una capa cilíndrica: radio x, altura f(x), grosor dx. V = 2π∫ x f(x) dx = {V} cm³.",
  "t1.3":"Aquí nada gira: cada corte sobre la base es un cuadrado de lado f(x) = {f}, así que A(x) = f(x)² y V = ∫ A(x) dx = {V} cm³.",
  "t1.4":"Une puntos de y = {f} con segmentos rectos: más segmentos → más cerca de la curva. La cuerda recta mide {C} cm; el arco mide L = {L} cm.",
  "t2.0":"Por qué funciona: volumen = área de la rebanada × grosor. Cuando dx → 0, la suma de discos se convierte en la integral (una suma de Riemann).",
  "t2.1":"Arandela = disco grande menos disco pequeño. Nunca escribas π(R − r)²: eleva al cuadrado cada radio y luego resta.",
  "t2.2":"Las capas convienen cuando el eje es vertical pero tienes y = f(x): desenrolla una capa en una lámina de largo 2πx, alto f(x) y grosor dx.",
  "t2.3":"Sirve cualquier sección conocida: cuadrados (A = s²), semicírculos (A = πs²/8), triángulos equiláteros (A = √3 s²/4). Halla A(x) e integra.",
  "t2.4":"Un trocito de curva es la hipotenusa de un triángulo de lados dx y dy: √(dx² + dy²) = √(1 + (dy/dx)²) dx.",
  "t3.0":"Pregunta: ¿qué sólido sencillo tiene el mismo volumen que y = kx girada de 0 a h? (Un cono: πr²h ÷ 3.)",
  "t3.1":"Pregunta: ¿qué pasa con el volumen si c crece hasta igualar f(x) en todas partes? (Se vuelve 0: no queda material.)",
  "t3.2":"Pregunta: ¿podrías obtener el mismo volumen con discos/arandelas en y? (Sí, pero primero tendrías que despejar x de y = f(x).)",
  "t3.3":"Pregunta: ¿cómo cambiaría el volumen si los cuadrados fueran semicírculos del mismo ancho? (Se multiplica por π/8.)",
  "t3.4":"Pregunta: ¿por qué el arco es siempre al menos tan largo como la cuerda? (El camino más corto entre dos puntos es la recta.)",
  "t4.vase":"Sopladores de vidrio y alfareros dan forma a los floreros girándolos: la curva del perfil decide cuánta agua cabe.",
  "t4.cone":"Un cono de helado es y = kx girada: la integral da la fórmula ⅓πr²h sin memorizarla.",
  "t4.bush":"Las fábricas tornean bujes y accesorios de tubería: forma exterior menos agujero taladrado es una integral de arandelas.",
  "t4.wheel":"En el torno de alfarero el barro gira alrededor de un eje vertical, así que las capas alrededor del eje y son el corte natural.",
  "t4.sculpt":"Arquitectos e impresoras 3D construyen capa por capa: volumen = suma de áreas de las rebanadas × grosor.",
  "t4.cable":"Los ingenieros necesitan la longitud exacta del cable colgante de un puente para pedir el acero: la integral de longitud de arco la da.",
  "t5":"Elige la rebanada perpendicular al eje de giro para discos/arandelas y paralela a él para capas.",
  "q1.0":"En la pizarra: la región bajo y = {f} de x = {a} a {b} gira alrededor del eje x. Halla el volumen (cm³).",
  "q1.1":"En la pizarra: la región entre y = {f} e y = {c} de x = {a} a {b} gira alrededor del eje x. Halla el volumen (cm³).",
  "q1.2":"En la pizarra: la región bajo y = {f} de x = {a} a {b} gira alrededor del eje y. Usa capas para hallar el volumen (cm³).",
  "q1.3":"En la pizarra: un sólido tiene como base la región bajo y = {f} (x de {a} a {b}); cada sección perpendicular al eje x es un cuadrado. Halla su volumen (cm³).",
  "q1.4":"En la pizarra: halla la longitud de la curva y = {f} de x = {a} a {b} (cm).",
  "s1.4":"Comprueba: el arco debe ser más largo que la cuerda de {C} cm.",
  "q2":"La región bajo y = √x de 0 a {b} gira alrededor del eje x. Halla el volumen.",
  "q3":"Halla el volumen cuando la región entre y = {k}x e y = {k}x² (0 ≤ x ≤ 1) gira alrededor del eje x.",
  "s3a":"Radio exterior {k}x, radio interior {k}x² (se cortan en x = 0 y x = 1).",
  "q4":"La región bajo y = x² de 0 a {b} gira alrededor del eje y. Usa capas para hallar el volumen.",
  "q5":"La base de un sólido es el triángulo bajo y = {k}x de 0 a {b}; las secciones perpendiculares al eje x son cuadrados. Halla su volumen.",
  "q6":"Halla la longitud de y = (2/3)x^(3/2) de x = 0 a {b}.",
  "c.seg":"{n} segmentos","c.chords":"segmentos: longitud",
  "und.0":"método de discos","und.1":"método de arandelas","und.2":"método de capas","und.3":"secciones conocidas","und.4":"longitud de arco"
 },
 hi:{
   "sw.lt":"0.01 से कम","sw.vase":"एक कुम्हार फूलदान बनाने के लिए वक्र y = {fs} को घुमाता है।","sw.cone":"सीधी रेखा y = {fs} को घुमाकर आइसक्रीम कोन बनाया जाता है।","sw.bush":"धातु की एक झाड़ी (बुशिंग): वक्र y = {fs} को घुमाया जाता है, बीच में {c} cm त्रिज्या का छेद होता है।","sw.wheel":"कुम्हार के चाक पर वक्र y = {fs} को खड़े अक्ष के चारों ओर घुमाकर एक कटोरा बनाया जाता है।","sw.sculpt":"एक मूर्ति में वर्गाकार टुकड़े हैं; हर वर्ग की भुजा y = {fs} है।","sw.cable":"पुल का एक केबल वक्र y = {fs} के आकार में लटकता है।","sw.range":"हम x = {a} से x = {b} cm तक देखते हैं।","sw.arc1":"टेढ़ी रेखा नापने के लिए उसे बहुत से नन्हे सीधे टुकड़ों में काटो और उनकी लंबाइयाँ जोड़ो (हर एक छोटी ढलान है, जो पाइथागोरस से मिलती है)।","sw.arc2":"सिरों के बीच की सीधी रेखा {chord} cm है। वक्र खुद लंबा है: <b>{arc} cm</b>।","sw.arcTry":"करके देखो: k बड़ा करो ताकि केबल ज़्यादा झूले, और उसकी लंबाई बढ़ती देखो।","sw.vol":"किसी ठोस का आयतन निकालने के लिए उसे बहुत पतले टुकड़ों में काटो, हर टुकड़े का आयतन निकालो, और सबको जोड़ो (यह जोड़ना <b>समाकल</b> है)।","sw.m0":"हर टुकड़ा y त्रिज्या का पतला सिक्का (चकती) है: आयतन π × y² × मोटाई। {a} से {b} तक जोड़ने पर <b>{V} cm³</b> मिलता है।","sw.m1":"हर टुकड़ा छेद वाला सिक्का (वॉशर) है: π × (बाहरी² − छेद²) × मोटाई। जोड़ने पर <b>{V} cm³</b> मिलता है।","sw.m2":"हर टुकड़ा x त्रिज्या और y ऊँचाई की पतली नली (कोश) है: 2π × x × y × मोटाई। जोड़ने पर <b>{V} cm³</b> मिलता है।","sw.m3":"हर टुकड़ा y भुजा की पतली वर्गाकार टाइल है: y × y × मोटाई। जोड़ने पर <b>{V} cm³</b> मिलता है।","sw.try":"करके देखो: \"x = b तक\" को और आगे ले जाओ और ठोस और उसका आयतन बढ़ता देखो।",
  "name":"परिक्रमण ठोसों के आयतन, अनुप्रस्थ काट और चाप की लंबाई",
  "fsub":"ठोस को पतली चकतियों, वलयों, कोशों या ज्ञात अनुप्रस्थ काटों में काटें और समाकल से जोड़ें; चाप की लंबाई छोटे-छोटे कर्णों को जोड़ती है",
  "idea":"किसी क्षेत्र को एक अक्ष के चारों ओर घुमाएँ तो ठोस बनता है। उसे पतले टुकड़ों में काटें: हर चकती का आयतन πr²·dx, हर वलय का π(R² − r²)·dx, हर कोश का 2πr·h·dx। समाकल अनगिनत टुकड़ों को जोड़ता है। इसी तरह वक्र की लंबाई छोटे टुकड़ों √(dx² + dy²) को जोड़ती है।",
  "p.m":"विधि","p.k":"y = kxⁿ में k","p.n":"घात n","p.a":"x = a से","p.b":"x = b तक","p.c":"भीतरी त्रिज्या c (वलय)",
  "ex.vase":"🏺 फूलदान (चकती)","ex.cone":"🍦 आइसक्रीम कोन (चकती)","ex.bush":"🔩 खराद पर बनी बुश (वलय)","ex.wheel":"🏺 कुम्हार के चाक पर थाली (कोश)","ex.sculpt":"🗿 वर्गाकार काट वाली मूर्ति","ex.cable":"🌉 पुल के केबल की लंबाई",
  "v.V":"आयतन","v.cyl":"घेरने वाला बेलन","v.chord":"सीधी जीवा","v.L":"चाप की लंबाई",
  "t1.0":"x पर हर टुकड़ा f(x) त्रिज्या की चकती है, आयतन π f(x)² dx। y = {f} के लिए {a} से {b} तक जोड़ने पर V = {V} cm³।",
  "t1.1":"हर टुकड़ा एक वलय है: बाहरी त्रिज्या f(x) = {f}, भीतरी त्रिज्या {c}। V = π∫ (R² − r²) dx = {V} cm³: छेद भीतरी बेलन को हटा देता है।",
  "t1.2":"y-अक्ष के चारों ओर घुमाने पर x पर हर पट्टी एक पतला बेलनाकार कोश बनती है: त्रिज्या x, ऊँचाई f(x), मोटाई dx। V = 2π∫ x f(x) dx = {V} cm³।",
  "t1.3":"यहाँ कुछ नहीं घूमता: आधार पर हर काट f(x) = {f} भुजा वाला वर्ग है, इसलिए A(x) = f(x)² और V = ∫ A(x) dx = {V} cm³।",
  "t1.4":"y = {f} पर बिंदुओं को सीधे खंडों से जोड़ें: अधिक खंड → वक्र के अधिक पास। सीधी जीवा {C} cm है; चाप L = {L} cm है।",
  "t2.0":"क्यों: आयतन = टुकड़े का क्षेत्रफल × मोटाई। dx → 0 होने पर चकतियों का योग समाकल (रीमान योग) बन जाता है।",
  "t2.1":"वलय = बड़ी चकती − छोटी चकती। कभी π(R − r)² न लिखें: पहले हर त्रिज्या का वर्ग करें, फिर घटाएँ।",
  "t2.2":"अक्ष ऊर्ध्वाधर हो पर y = f(x) दिया हो तो कोश सबसे अच्छे हैं: कोश को खोलें तो 2πx लंबी, f(x) ऊँची, dx मोटी पट्टी बनती है।",
  "t2.3":"कोई भी ज्ञात काट चलेगी: वर्ग (A = s²), अर्धवृत्त (A = πs²/8), समबाहु त्रिभुज (A = √3 s²/4)। A(x) ज्ञात करें, फिर समाकलन करें।",
  "t2.4":"वक्र का छोटा टुकड़ा dx और dy भुजाओं वाले त्रिभुज का कर्ण है: √(dx² + dy²) = √(1 + (dy/dx)²) dx।",
  "t3.0":"पूछें: 0 से h तक घुमाए गए y = kx जितना आयतन किस सरल ठोस का है? (शंकु: πr²h ÷ 3।)",
  "t3.1":"पूछें: c बढ़ते-बढ़ते हर जगह f(x) के बराबर हो जाए तो आयतन का क्या होगा? (0: कोई पदार्थ नहीं बचता।)",
  "t3.2":"पूछें: क्या y में चकतियों/वलयों से वही आयतन मिल सकता है? (हाँ, पर पहले y = f(x) से x निकालना होगा।)",
  "t3.3":"पूछें: वर्गों की जगह उतनी ही चौड़ाई के अर्धवृत्त हों तो आयतन कैसे बदलेगा? (π/8 से गुणा।)",
  "t3.4":"पूछें: चाप हमेशा सीधी जीवा जितनी लंबी कम से कम क्यों होती है? (दो बिंदुओं के बीच सबसे छोटा रास्ता सीधी रेखा है।)",
  "t4.vase":"काँच फूँकने वाले और कुम्हार घुमाकर फूलदान बनाते हैं: प्रोफ़ाइल वक्र तय करता है कि उसमें कितना पानी आएगा।",
  "t4.cone":"आइसक्रीम कोन घुमाया गया y = kx है: समाकल बिना रटे ⅓πr²h सूत्र देता है।",
  "t4.bush":"कारखाने खराद पर धातु की बुश और पाइप फिटिंग बनाते हैं: बाहरी आकार − ड्रिल किया छेद = वलय समाकल।",
  "t4.wheel":"कुम्हार के चाक पर मिट्टी ऊर्ध्वाधर अक्ष के चारों ओर घूमती है, इसलिए y-अक्ष के चारों ओर कोश स्वाभाविक टुकड़े हैं।",
  "t4.sculpt":"वास्तुकार और 3D प्रिंटर परत-दर-परत वस्तुएँ बनाते हैं: आयतन = टुकड़ों के क्षेत्रफलों का योग × मोटाई।",
  "t4.cable":"इस्पात मँगाने के लिए इंजीनियरों को लटकते पुल केबल की सटीक लंबाई चाहिए: चाप लंबाई समाकल यह देता है।",
  "t5":"चकती/वलय के लिए घूर्णन अक्ष के लंबवत टुकड़ा चुनें, और कोश के लिए अक्ष के समांतर।",
  "q1.0":"बोर्ड पर: x = {a} से {b} तक y = {f} के नीचे का क्षेत्र x-अक्ष के चारों ओर घुमाया गया। आयतन (cm³) ज्ञात करें।",
  "q1.1":"बोर्ड पर: x = {a} से {b} तक y = {f} और y = {c} के बीच का क्षेत्र x-अक्ष के चारों ओर घुमाया गया। आयतन (cm³) ज्ञात करें।",
  "q1.2":"बोर्ड पर: x = {a} से {b} तक y = {f} के नीचे का क्षेत्र y-अक्ष के चारों ओर घुमाया गया। कोश विधि से आयतन (cm³) ज्ञात करें।",
  "q1.3":"बोर्ड पर: एक ठोस का आधार y = {f} के नीचे का क्षेत्र है (x = {a} से {b}); x-अक्ष के लंबवत हर काट वर्ग है। आयतन (cm³) ज्ञात करें।",
  "q1.4":"बोर्ड पर: x = {a} से {b} तक वक्र y = {f} की लंबाई (cm) ज्ञात करें।",
  "s1.4":"जाँच: चाप जीवा {C} cm से लंबी होनी चाहिए।",
  "q2":"0 से {b} तक y = √x के नीचे का क्षेत्र x-अक्ष के चारों ओर घुमाया गया। आयतन ज्ञात करें।",
  "q3":"y = {k}x और y = {k}x² (0 ≤ x ≤ 1) के बीच का क्षेत्र x-अक्ष के चारों ओर घुमाने पर आयतन ज्ञात करें।",
  "s3a":"बाहरी त्रिज्या {k}x, भीतरी त्रिज्या {k}x² (वे x = 0 और x = 1 पर मिलते हैं)।",
  "q4":"0 से {b} तक y = x² के नीचे का क्षेत्र y-अक्ष के चारों ओर घुमाया गया। कोश विधि से आयतन ज्ञात करें।",
  "q5":"एक ठोस का आधार 0 से {b} तक y = {k}x के नीचे का त्रिभुज है; x-अक्ष के लंबवत काट वर्ग हैं। आयतन ज्ञात करें।",
  "q6":"x = 0 से {b} तक y = (2/3)x^(3/2) की लंबाई ज्ञात करें।",
  "c.seg":"{n} खंड","c.chords":"खंड: लंबाई",
  "und.0":"चकती विधि","und.1":"वलय विधि","und.2":"कोश विधि","und.3":"ज्ञात अनुप्रस्थ काट","und.4":"चाप की लंबाई"
 },
 te:{
   "sw.lt":"0.01 కంటే తక్కువ","sw.vase":"ఒక కుమ్మరి పూలకుండీ చేయడానికి వక్రం y = {fs} ను తిప్పుతాడు.","sw.cone":"సరళ రేఖ y = {fs} ను తిప్పి ఐస్‌క్రీమ్ కోన్ తయారు చేస్తారు.","sw.bush":"ఒక లోహపు బుషింగ్: వక్రం y = {fs} ను తిప్పుతారు, మధ్యలో {c} cm వ్యాసార్ధం గల రంధ్రం ఉంటుంది.","sw.wheel":"కుమ్మరి చక్రంపై వక్రం y = {fs} ను నిలువు అక్షం చుట్టూ తిప్పి ఒక పళ్లెం తయారు చేస్తారు.","sw.sculpt":"ఒక శిల్పానికి చతురస్ర ముక్కలు ఉన్నాయి; ప్రతి చతురస్రం భుజం y = {fs}.","sw.cable":"వంతెన తీగ వక్రం y = {fs} ఆకారంలో వేలాడుతుంది.","sw.range":"మనం x = {a} నుంచి x = {b} cm వరకు చూస్తాం.","sw.arc1":"వంకర గీతను కొలవడానికి దాన్ని ఎన్నో చిన్న సరళ ముక్కలుగా కోసి వాటి పొడవులను కలుపు (ప్రతిదీ ఒక చిన్న వాలు, పైథాగరస్‌తో కనుగొంటాం).","sw.arc2":"చివరల మధ్య సరళ రేఖ {chord} cm. వక్రం దానికంటే పొడవు: <b>{arc} cm</b>.","sw.arcTry":"ప్రయత్నించు: k ను పెంచు, తీగ ఇంకా వేలాడుతుంది, దాని పొడవు పెరగడం చూడు.","sw.vol":"ఒక ఘనం ఘనపరిమాణం కనుగొనడానికి దాన్ని చాలా పలుచని ముక్కలుగా కోసి, ప్రతి ముక్క ఘనపరిమాణం కనుగొని, అన్నీ కలుపు (ఆ కలపడమే <b>సమాకలనం</b>).","sw.m0":"ప్రతి ముక్క y వ్యాసార్ధం గల పలుచని నాణెం (బిళ్ల): ఘనపరిమాణం π × y² × మందం. {a} నుంచి {b} వరకు కలిపితే <b>{V} cm³</b>.","sw.m1":"ప్రతి ముక్క రంధ్రం ఉన్న నాణెం (వాషర్): π × (బయటి² − రంధ్రం²) × మందం. కలిపితే <b>{V} cm³</b>.","sw.m2":"ప్రతి ముక్క x వ్యాసార్ధం, y ఎత్తు గల పలుచని గొట్టం (పొర): 2π × x × y × మందం. కలిపితే <b>{V} cm³</b>.","sw.m3":"ప్రతి ముక్క y భుజం గల పలుచని చతురస్ర పలక: y × y × మందం. కలిపితే <b>{V} cm³</b>.","sw.try":"ప్రయత్నించు: \"x = b వరకు\" ను ఇంకా దూరం జరుపు, ఘనం, దాని ఘనపరిమాణం పెరగడం చూడు.",
  "name":"భ్రమణ ఘనపరిమాణాలు, అడ్డుకోతలు, చాప పొడవు",
  "fsub":"ఘనాన్ని పలుచని బిళ్లలు, వలయాలు, పొరలు లేదా తెలిసిన అడ్డుకోతలుగా కోసి సమాకలనంతో కలపండి; చాప పొడవు చిన్న కర్ణాలను కలుపుతుంది",
  "idea":"ఒక ప్రాంతాన్ని అక్షం చుట్టూ తిప్పితే ఘనం వస్తుంది. దాన్ని పలుచని ముక్కలుగా కోయండి: ప్రతి బిళ్ల ఘనపరిమాణం πr²·dx, ప్రతి వలయం π(R² − r²)·dx, ప్రతి పొర 2πr·h·dx. సమాకలనం అనంతమైన ముక్కలను కలుపుతుంది. అలాగే వక్రరేఖ పొడవు చిన్న ముక్కలు √(dx² + dy²) ని కలుపుతుంది.",
  "p.m":"పద్ధతి","p.k":"y = kxⁿ లో k","p.n":"ఘాతం n","p.a":"x = a నుంచి","p.b":"x = b వరకు","p.c":"లోపలి వ్యాసార్ధం c (వలయం)",
  "ex.vase":"🏺 పూలకుండీ (బిళ్ల)","ex.cone":"🍦 ఐస్‌క్రీమ్ కోన్ (బిళ్ల)","ex.bush":"🔩 లేత్‌పై చేసిన బుష్ (వలయం)","ex.wheel":"🏺 కుండల చక్రంపై పళ్లెం (పొర)","ex.sculpt":"🗿 చతురస్ర ముక్కల శిల్పం","ex.cable":"🌉 వంతెన కేబుల్ పొడవు",
  "v.V":"ఘనపరిమాణం","v.cyl":"చుట్టూ స్థూపం","v.chord":"సరళ జ్యా","v.L":"చాప పొడవు",
  "t1.0":"x వద్ద ప్రతి ముక్క f(x) వ్యాసార్ధ బిళ్ల, ఘనపరిమాణం π f(x)² dx. y = {f} కి {a} నుంచి {b} వరకు కలిపితే V = {V} cm³.",
  "t1.1":"ప్రతి ముక్క ఒక వలయం: బయటి వ్యాసార్ధం f(x) = {f}, లోపలి వ్యాసార్ధం {c}. V = π∫ (R² − r²) dx = {V} cm³: రంధ్రం లోపలి స్థూపాన్ని తీసివేస్తుంది.",
  "t1.2":"y-అక్షం చుట్టూ తిప్పితే x వద్ద ప్రతి పట్టీ పలుచని స్థూపాకార పొర అవుతుంది: వ్యాసార్ధం x, ఎత్తు f(x), మందం dx. V = 2π∫ x f(x) dx = {V} cm³.",
  "t1.3":"ఇక్కడ ఏదీ తిరగదు: ఆధారంపై ప్రతి కోత f(x) = {f} భుజం ఉన్న చతురస్రం, కాబట్టి A(x) = f(x)², V = ∫ A(x) dx = {V} cm³.",
  "t1.4":"y = {f} పై బిందువులను సరళ ఖండాలతో కలపండి: ఎక్కువ ఖండాలు → వక్రానికి దగ్గర. సరళ జ్యా {C} cm; చాపం L = {L} cm.",
  "t2.0":"ఎందుకు: ఘనపరిమాణం = ముక్క వైశాల్యం × మందం. dx → 0 అయితే బిళ్లల మొత్తం సమాకలనం (రీమాన్ మొత్తం) అవుతుంది.",
  "t2.1":"వలయం = పెద్ద బిళ్ల − చిన్న బిళ్ల. π(R − r)² అని ఎప్పుడూ రాయకండి: ముందు ప్రతి వ్యాసార్ధాన్ని వర్గం చేసి తర్వాత తీసివేయండి.",
  "t2.2":"అక్షం నిలువుగా ఉండి y = f(x) ఇస్తే పొరలు ఉత్తమం: పొరను విప్పితే 2πx పొడవు, f(x) ఎత్తు, dx మందం ఉన్న పలక వస్తుంది.",
  "t2.3":"ఏ తెలిసిన అడ్డుకోతైనా సరే: చతురస్రాలు (A = s²), అర్ధవృత్తాలు (A = πs²/8), సమబాహు త్రిభుజాలు (A = √3 s²/4). A(x) కనుగొని సమాకలనం చేయండి.",
  "t2.4":"వక్రరేఖ చిన్న ముక్క dx, dy భుజాలున్న త్రిభుజం కర్ణం: √(dx² + dy²) = √(1 + (dy/dx)²) dx.",
  "t3.0":"అడగండి: 0 నుంచి h వరకు తిప్పిన y = kx కి సమాన ఘనపరిమాణం ఏ సరళ ఘనానికి ఉంది? (శంకువు: πr²h ÷ 3.)",
  "t3.1":"అడగండి: c పెరిగి అంతటా f(x) కి సమానమైతే ఘనపరిమాణం ఏమవుతుంది? (0: పదార్థం మిగలదు.)",
  "t3.2":"అడగండి: y లో బిళ్లలు/వలయాలతో అదే ఘనపరిమాణం రాగలదా? (అవును, కానీ ముందు y = f(x) నుంచి x కనుగొనాలి.)",
  "t3.3":"అడగండి: చతురస్రాల బదులు అదే వెడల్పు అర్ధవృత్తాలు ఉంటే ఘనపరిమాణం ఎలా మారుతుంది? (π/8 తో గుణించాలి.)",
  "t3.4":"అడగండి: చాపం ఎప్పుడూ సరళ జ్యా కంటే కనీసం అంత పొడవు ఎందుకు? (రెండు బిందువుల మధ్య అతి చిన్న దారి సరళ రేఖ.)",
  "t4.vase":"గాజు ఊదేవారు, కుమ్మరులు తిప్పుతూ పూలకుండీలు తయారు చేస్తారు: ప్రొఫైల్ వక్రం అందులో ఎంత నీరు పడుతుందో నిర్ణయిస్తుంది.",
  "t4.cone":"ఐస్‌క్రీమ్ కోన్ అంటే తిప్పిన y = kx: సమాకలనం బట్టీ పట్టకుండానే ⅓πr²h సూత్రాన్ని ఇస్తుంది.",
  "t4.bush":"కర్మాగారాలు లేత్‌పై లోహపు బుష్‌లు, పైపు ఫిట్టింగులు చేస్తాయి: బయటి ఆకారం − వేసిన రంధ్రం = వలయ సమాకలనం.",
  "t4.wheel":"కుండల చక్రంపై మట్టి నిలువు అక్షం చుట్టూ తిరుగుతుంది, కాబట్టి y-అక్షం చుట్టూ పొరలు సహజ ముక్కలు.",
  "t4.sculpt":"వాస్తుశిల్పులు, 3D ప్రింటర్లు పొర పొరగా వస్తువులను నిర్మిస్తాయి: ఘనపరిమాణం = ముక్కల వైశాల్యాల మొత్తం × మందం.",
  "t4.cable":"ఉక్కు ఆర్డర్ చేయడానికి ఇంజనీర్లకు వేలాడే వంతెన కేబుల్ ఖచ్చిత పొడవు కావాలి: చాప పొడవు సమాకలనం దాన్ని ఇస్తుంది.",
  "t5":"బిళ్లలు/వలయాలకు భ్రమణ అక్షానికి లంబంగా, పొరలకు అక్షానికి సమాంతరంగా ముక్కను ఎంచుకోండి.",
  "q1.0":"బోర్డుపై: x = {a} నుంచి {b} వరకు y = {f} కింది ప్రాంతాన్ని x-అక్షం చుట్టూ తిప్పారు. ఘనపరిమాణం (cm³) కనుగొనండి.",
  "q1.1":"బోర్డుపై: x = {a} నుంచి {b} వరకు y = {f}, y = {c} మధ్య ప్రాంతాన్ని x-అక్షం చుట్టూ తిప్పారు. ఘనపరిమాణం (cm³) కనుగొనండి.",
  "q1.2":"బోర్డుపై: x = {a} నుంచి {b} వరకు y = {f} కింది ప్రాంతాన్ని y-అక్షం చుట్టూ తిప్పారు. పొరల పద్ధతితో ఘనపరిమాణం (cm³) కనుగొనండి.",
  "q1.3":"బోర్డుపై: ఒక ఘనానికి ఆధారం y = {f} కింది ప్రాంతం (x = {a} నుంచి {b}); x-అక్షానికి లంబంగా ప్రతి అడ్డుకోత చతురస్రం. ఘనపరిమాణం (cm³) కనుగొనండి.",
  "q1.4":"బోర్డుపై: x = {a} నుంచి {b} వరకు వక్రరేఖ y = {f} పొడవు (cm) కనుగొనండి.",
  "s1.4":"సరిచూడండి: చాపం జ్యా {C} cm కంటే పొడవుగా ఉండాలి.",
  "q2":"0 నుంచి {b} వరకు y = √x కింది ప్రాంతాన్ని x-అక్షం చుట్టూ తిప్పారు. ఘనపరిమాణం కనుగొనండి.",
  "q3":"y = {k}x, y = {k}x² (0 ≤ x ≤ 1) మధ్య ప్రాంతాన్ని x-అక్షం చుట్టూ తిప్పితే ఘనపరిమాణం కనుగొనండి.",
  "s3a":"బయటి వ్యాసార్ధం {k}x, లోపలి వ్యాసార్ధం {k}x² (అవి x = 0, x = 1 వద్ద కలుస్తాయి).",
  "q4":"0 నుంచి {b} వరకు y = x² కింది ప్రాంతాన్ని y-అక్షం చుట్టూ తిప్పారు. పొరలతో ఘనపరిమాణం కనుగొనండి.",
  "q5":"ఒక ఘనానికి ఆధారం 0 నుంచి {b} వరకు y = {k}x కింది త్రిభుజం; x-అక్షానికి లంబంగా అడ్డుకోతలు చతురస్రాలు. ఘనపరిమాణం కనుగొనండి.",
  "q6":"x = 0 నుంచి {b} వరకు y = (2/3)x^(3/2) పొడవు కనుగొనండి.",
  "c.seg":"{n} ఖండాలు","c.chords":"ఖండాలు: పొడవు",
  "und.0":"బిళ్ల పద్ధతి","und.1":"వలయ పద్ధతి","und.2":"స్థూపాకార పొర పద్ధతి","und.3":"తెలిసిన అడ్డుకోతలు","und.4":"చాప పొడవు"
 },
 ta:{
   "sw.lt":"0.01 ஐ விடக் குறைவு","sw.vase":"ஒரு குயவர் பூச்சாடி செய்ய வளைவரை y = {fs} ஐச் சுழற்றுகிறார்.","sw.cone":"நேர்கோடு y = {fs} ஐச் சுழற்றி ஐஸ்கிரீம் கூம்பு செய்யப்படுகிறது.","sw.bush":"ஓர் உலோகப் புஷிங்: வளைவரை y = {fs} சுழற்றப்படுகிறது, நடுவில் {c} cm ஆரம் கொண்ட துளையுடன்.","sw.wheel":"குயவர் சக்கரத்தில் வளைவரை y = {fs} செங்குத்து அச்சைச் சுற்றிச் சுழற்றப்பட்டு ஒரு தட்டு செய்யப்படுகிறது.","sw.sculpt":"ஒரு சிற்பத்தில் சதுரத் துண்டுகள் உள்ளன; ஒவ்வொரு சதுரத்தின் பக்கம் y = {fs}.","sw.cable":"ஒரு பாலக் கம்பிவடம் வளைவரை y = {fs} வடிவில் தொங்குகிறது.","sw.range":"நாம் x = {a} முதல் x = {b} cm வரை பார்க்கிறோம்.","sw.arc1":"வளைந்த கோட்டை அளக்க, அதைப் பல சிறிய நேர்த் துண்டுகளாக வெட்டி அவற்றின் நீளங்களைக் கூட்டு (ஒவ்வொன்றும் ஒரு சிறு சரிவு, பைதாகரஸ் மூலம் கண்டறியப்படுகிறது).","sw.arc2":"முனைகளுக்கு இடையிலான நேர்கோடு {chord} cm. வளைவரை அதைவிட நீளம்: <b>{arc} cm</b>.","sw.arcTry":"செய்து பார்: k ஐப் பெரிதாக்கு, கம்பிவடம் இன்னும் தொய்யும், அதன் நீளம் வளர்வதைப் பார்.","sw.vol":"ஒரு திண்மத்தின் கனஅளவைக் காண, அதை மிக மெல்லிய துண்டுகளாக வெட்டி, ஒவ்வொரு துண்டின் கனஅளவையும் கண்டு, எல்லாவற்றையும் கூட்டு (அந்தக் கூட்டலே <b>தொகையீடு</b>).","sw.m0":"ஒவ்வொரு துண்டும் y ஆரம் கொண்ட மெல்லிய நாணயம் (வட்டு): கனஅளவு π × y² × தடிமன். {a} முதல் {b} வரை கூட்டினால் <b>{V} cm³</b>.","sw.m1":"ஒவ்வொரு துண்டும் துளையுள்ள நாணயம் (வாஷர்): π × (வெளி² − துளை²) × தடிமன். கூட்டினால் <b>{V} cm³</b>.","sw.m2":"ஒவ்வொரு துண்டும் x ஆரமும் y உயரமும் கொண்ட மெல்லிய குழாய் (ஓடு): 2π × x × y × தடிமன். கூட்டினால் <b>{V} cm³</b>.","sw.m3":"ஒவ்வொரு துண்டும் y பக்கமுள்ள மெல்லிய சதுர ஓடு: y × y × தடிமன். கூட்டினால் <b>{V} cm³</b>.","sw.try":"செய்து பார்: \"x = b வரை\" ஐ இன்னும் தள்ளி, திண்மமும் அதன் கனஅளவும் வளர்வதைப் பார்.",
  "name":"சுழற்சித் திண்மங்களின் கனஅளவு, குறுக்குவெட்டுகள், வளைவரை நீளம்",
  "fsub":"திண்மத்தை மெல்லிய வட்டுகள், வளையங்கள், ஓடுகள் அல்லது தெரிந்த குறுக்குவெட்டுகளாக வெட்டி தொகையீட்டால் கூட்டுக; வளைவரை நீளம் சிறிய கர்ணங்களைக் கூட்டுகிறது",
  "idea":"ஒரு பகுதியை அச்சைச் சுற்றிச் சுழற்றினால் திண்மம் கிடைக்கிறது. அதை மெல்லிய துண்டுகளாக வெட்டுக: ஒவ்வொரு வட்டின் கனஅளவு πr²·dx, வளையம் π(R² − r²)·dx, ஓடு 2πr·h·dx. தொகையீடு எண்ணற்ற துண்டுகளைக் கூட்டுகிறது. அதுபோல வளைவரை நீளம் சிறு துண்டுகள் √(dx² + dy²) ஐக் கூட்டுகிறது.",
  "p.m":"முறை","p.k":"y = kxⁿ இல் k","p.n":"அடுக்கு n","p.a":"x = a முதல்","p.b":"x = b வரை","p.c":"உள் ஆரம் c (வளையம்)",
  "ex.vase":"🏺 பூச்சாடி (வட்டு)","ex.cone":"🍦 ஐஸ்கிரீம் கூம்பு (வட்டு)","ex.bush":"🔩 கடைசலில் செய்த உலோகப் புதர் (வளையம்)","ex.wheel":"🏺 குயவர் சக்கரத் தட்டு (ஓடு)","ex.sculpt":"🗿 சதுரத் துண்டுகள் கொண்ட சிற்பம்","ex.cable":"🌉 பாலக் கம்பிவடத்தின் நீளம்",
  "v.V":"கனஅளவு","v.cyl":"சூழும் உருளை","v.chord":"நேர் நாண்","v.L":"வளைவரை நீளம்",
  "t1.0":"x இல் ஒவ்வொரு துண்டும் f(x) ஆரமுள்ள வட்டு, கனஅளவு π f(x)² dx. y = {f} க்கு {a} முதல் {b} வரை கூட்டினால் V = {V} cm³.",
  "t1.1":"ஒவ்வொரு துண்டும் வளையம்: வெளி ஆரம் f(x) = {f}, உள் ஆரம் {c}. V = π∫ (R² − r²) dx = {V} cm³: துளை உள் உருளையை நீக்குகிறது.",
  "t1.2":"y-அச்சைச் சுற்றிச் சுழற்றும்போது x இல் ஒவ்வொரு பட்டையும் மெல்லிய உருளை ஓடு ஆகிறது: ஆரம் x, உயரம் f(x), தடிமன் dx. V = 2π∫ x f(x) dx = {V} cm³.",
  "t1.3":"இங்கே எதுவும் சுழலவில்லை: அடிப்பகுதியின் ஒவ்வொரு வெட்டும் f(x) = {f} பக்கமுள்ள சதுரம், எனவே A(x) = f(x)², V = ∫ A(x) dx = {V} cm³.",
  "t1.4":"y = {f} இல் புள்ளிகளை நேர்த் துண்டுகளால் இணைக்கவும்: அதிகத் துண்டுகள் → வளைவரைக்கு அருகில். நேர் நாண் {C} cm; வளைவு L = {L} cm.",
  "t2.0":"ஏன்: கனஅளவு = துண்டின் பரப்பு × தடிமன். dx → 0 ஆகும்போது வட்டுகளின் கூட்டல் தொகையீடு (ரீமான் கூட்டல்) ஆகிறது.",
  "t2.1":"வளையம் = பெரிய வட்டு − சிறிய வட்டு. π(R − r)² என்று ஒருபோதும் எழுதாதீர்: முதலில் ஒவ்வொரு ஆரத்தையும் வர்க்கப்படுத்தி பிறகு கழிக்கவும்.",
  "t2.2":"அச்சு நிலைக்குத்தாக இருந்து y = f(x) கொடுக்கப்பட்டால் ஓடுகள் சிறந்தவை: ஓட்டை விரித்தால் 2πx நீளம், f(x) உயரம், dx தடிமன் கொண்ட பலகை கிடைக்கும்.",
  "t2.3":"எந்தத் தெரிந்த குறுக்குவெட்டும் சரி: சதுரங்கள் (A = s²), அரைவட்டங்கள் (A = πs²/8), சமபக்க முக்கோணங்கள் (A = √3 s²/4). A(x) கண்டு தொகையிடுக.",
  "t2.4":"வளைவரையின் சிறு துண்டு dx, dy பக்கங்களுள்ள முக்கோணத்தின் கர்ணம்: √(dx² + dy²) = √(1 + (dy/dx)²) dx.",
  "t3.0":"கேளுங்கள்: 0 முதல் h வரை சுழற்றிய y = kx இன் கனஅளவு எந்த எளிய திண்மத்துக்குச் சமம்? (கூம்பு: πr²h ÷ 3.)",
  "t3.1":"கேளுங்கள்: c வளர்ந்து எல்லா இடத்திலும் f(x) க்குச் சமமானால் கனஅளவு என்னவாகும்? (0: பொருள் எதுவும் இல்லை.)",
  "t3.2":"கேளுங்கள்: y இல் வட்டுகள்/வளையங்களால் அதே கனஅளவு கிடைக்குமா? (ஆம், ஆனால் முதலில் y = f(x) இலிருந்து x காண வேண்டும்.)",
  "t3.3":"கேளுங்கள்: சதுரங்களுக்குப் பதில் அதே அகல அரைவட்டங்கள் இருந்தால் கனஅளவு எப்படி மாறும்? (π/8 ஆல் பெருக்கு.)",
  "t3.4":"கேளுங்கள்: வளைவு ஏன் எப்போதும் நேர் நாணைவிடக் குறைந்தது அதே நீளம்? (இரு புள்ளிகளுக்கிடையே குறுகிய பாதை நேர்கோடு.)",
  "t4.vase":"கண்ணாடி ஊதுபவர்களும் குயவர்களும் சுழற்றி பூச்சாடிகளை உருவாக்குகின்றனர்: விளிம்பு வளைவு அதில் எவ்வளவு நீர் கொள்ளும் என்று தீர்மானிக்கிறது.",
  "t4.cone":"ஐஸ்கிரீம் கூம்பு என்பது சுழற்றிய y = kx: மனப்பாடம் இல்லாமலே தொகையீடு ⅓πr²h சூத்திரத்தைத் தருகிறது.",
  "t4.bush":"தொழிற்சாலைகள் கடைசல் இயந்திரத்தில் உலோகப் புதர்கள், குழாய் இணைப்புகள் செய்கின்றன: வெளி வடிவம் − துளையிட்ட ஓட்டை = வளையத் தொகையீடு.",
  "t4.wheel":"குயவர் சக்கரத்தில் களிமண் நிலைக்குத்து அச்சைச் சுற்றிச் சுழல்கிறது, எனவே y-அச்சைச் சுற்றிய ஓடுகள் இயல்பான துண்டுகள்.",
  "t4.sculpt":"கட்டடக் கலைஞர்களும் 3D அச்சுப்பொறிகளும் அடுக்கு அடுக்காகக் கட்டுகின்றனர்: கனஅளவு = துண்டுப் பரப்புகளின் கூட்டல் × தடிமன்.",
  "t4.cable":"எஃகு வாங்க பொறியாளர்களுக்குத் தொங்கும் பாலக் கம்பிவடத்தின் துல்லிய நீளம் தேவை: வளைவரை நீளத் தொகையீடு அதைத் தருகிறது.",
  "t5":"வட்டு/வளையத்துக்கு சுழற்சி அச்சுக்குச் செங்குத்தான துண்டையும், ஓட்டுக்கு அச்சுக்கு இணையான துண்டையும் தேர்ந்தெடுக்கவும்.",
  "q1.0":"பலகையில்: x = {a} முதல் {b} வரை y = {f} க்குக் கீழுள்ள பகுதி x-அச்சைச் சுற்றிச் சுழற்றப்படுகிறது. கனஅளவு (cm³) காண்க.",
  "q1.1":"பலகையில்: x = {a} முதல் {b} வரை y = {f}, y = {c} இடையிலான பகுதி x-அச்சைச் சுற்றிச் சுழற்றப்படுகிறது. கனஅளவு (cm³) காண்க.",
  "q1.2":"பலகையில்: x = {a} முதல் {b} வரை y = {f} க்குக் கீழுள்ள பகுதி y-அச்சைச் சுற்றிச் சுழற்றப்படுகிறது. ஓடு முறையில் கனஅளவு (cm³) காண்க.",
  "q1.3":"பலகையில்: ஒரு திண்மத்தின் அடி y = {f} க்குக் கீழுள்ள பகுதி (x = {a} முதல் {b}); x-அச்சுக்குச் செங்குத்தான ஒவ்வொரு குறுக்குவெட்டும் சதுரம். கனஅளவு (cm³) காண்க.",
  "q1.4":"பலகையில்: x = {a} முதல் {b} வரை வளைவரை y = {f} இன் நீளம் (cm) காண்க.",
  "s1.4":"சரிபார்: வளைவு நாண் {C} cm ஐவிட நீளமாக இருக்க வேண்டும்.",
  "q2":"0 முதல் {b} வரை y = √x க்குக் கீழுள்ள பகுதி x-அச்சைச் சுற்றிச் சுழற்றப்படுகிறது. கனஅளவு காண்க.",
  "q3":"y = {k}x, y = {k}x² (0 ≤ x ≤ 1) இடையிலான பகுதியை x-அச்சைச் சுற்றிச் சுழற்றும்போது கனஅளவு காண்க.",
  "s3a":"வெளி ஆரம் {k}x, உள் ஆரம் {k}x² (அவை x = 0, x = 1 இல் சந்திக்கின்றன).",
  "q4":"0 முதல் {b} வரை y = x² க்குக் கீழுள்ள பகுதி y-அச்சைச் சுற்றிச் சுழற்றப்படுகிறது. ஓடுகளால் கனஅளவு காண்க.",
  "q5":"ஒரு திண்மத்தின் அடி 0 முதல் {b} வரை y = {k}x க்குக் கீழுள்ள முக்கோணம்; x-அச்சுக்குச் செங்குத்தான குறுக்குவெட்டுகள் சதுரங்கள். கனஅளவு காண்க.",
  "q6":"x = 0 முதல் {b} வரை y = (2/3)x^(3/2) இன் நீளம் காண்க.",
  "c.seg":"{n} துண்டுகள்","c.chords":"துண்டுகள்: நீளம்",
  "und.0":"வட்டுத் தட்டு முறை","und.1":"வளையத் தட்டு முறை","und.2":"உருளை ஓடு முறை","und.3":"தெரிந்த குறுக்குவெட்டுகள்","und.4":"வளைவரை நீளம்"
 },
 kn:{
   "sw.lt":"0.01 ಕ್ಕಿಂತ ಕಡಿಮೆ","sw.vase":"ಒಬ್ಬ ಕುಂಬಾರ ಹೂದಾನಿ ಮಾಡಲು ವಕ್ರರೇಖೆ y = {fs} ಅನ್ನು ತಿರುಗಿಸುತ್ತಾನೆ.","sw.cone":"ಸರಳ ರೇಖೆ y = {fs} ಅನ್ನು ತಿರುಗಿಸಿ ಐಸ್‌ಕ್ರೀಮ್ ಕೋನ್ ಮಾಡಲಾಗುತ್ತದೆ.","sw.bush":"ಒಂದು ಲೋಹದ ಬುಶಿಂಗ್: ವಕ್ರರೇಖೆ y = {fs} ಅನ್ನು ತಿರುಗಿಸಲಾಗುತ್ತದೆ, ಮಧ್ಯದಲ್ಲಿ {c} cm ತ್ರಿಜ್ಯದ ರಂಧ್ರದೊಂದಿಗೆ.","sw.wheel":"ಕುಂಬಾರನ ಚಕ್ರದ ಮೇಲೆ ವಕ್ರರೇಖೆ y = {fs} ಅನ್ನು ನೇರ ಅಕ್ಷದ ಸುತ್ತ ತಿರುಗಿಸಿ ಒಂದು ತಟ್ಟೆ ಮಾಡಲಾಗುತ್ತದೆ.","sw.sculpt":"ಒಂದು ಶಿಲ್ಪದಲ್ಲಿ ಚೌಕಾಕಾರದ ಹೋಳುಗಳಿವೆ; ಪ್ರತಿ ಚೌಕದ ಬಾಹು y = {fs}.","sw.cable":"ಸೇತುವೆಯ ಕೇಬಲ್ ವಕ್ರರೇಖೆ y = {fs} ಆಕಾರದಲ್ಲಿ ತೂಗುತ್ತದೆ.","sw.range":"ನಾವು x = {a} ರಿಂದ x = {b} cm ವರೆಗೆ ನೋಡುತ್ತೇವೆ.","sw.arc1":"ಬಾಗಿದ ಗೆರೆಯನ್ನು ಅಳೆಯಲು, ಅದನ್ನು ಹಲವು ಚಿಕ್ಕ ನೇರ ತುಂಡುಗಳಾಗಿ ಕತ್ತರಿಸಿ ಅವುಗಳ ಉದ್ದಗಳನ್ನು ಕೂಡಿಸು (ಪ್ರತಿಯೊಂದೂ ಒಂದು ಚಿಕ್ಕ ಇಳಿಜಾರು, ಪೈಥಾಗರಸ್‌ನಿಂದ ಕಂಡುಹಿಡಿಯಲಾಗುತ್ತದೆ).","sw.arc2":"ತುದಿಗಳ ನಡುವಿನ ನೇರ ಗೆರೆ {chord} cm. ವಕ್ರರೇಖೆ ಅದಕ್ಕಿಂತ ಉದ್ದ: <b>{arc} cm</b>.","sw.arcTry":"ಮಾಡಿ ನೋಡು: k ದೊಡ್ಡದು ಮಾಡು, ಕೇಬಲ್ ಇನ್ನಷ್ಟು ಜೋತುಬೀಳುತ್ತದೆ, ಅದರ ಉದ್ದ ಬೆಳೆಯುವುದನ್ನು ನೋಡು.","sw.vol":"ಒಂದು ಘನದ ಘನಫಲ ಕಂಡುಹಿಡಿಯಲು, ಅದನ್ನು ತುಂಬಾ ತೆಳು ಹೋಳುಗಳಾಗಿ ಕತ್ತರಿಸಿ, ಪ್ರತಿ ಹೋಳಿನ ಘನಫಲ ಕಂಡುಹಿಡಿದು, ಎಲ್ಲವನ್ನೂ ಕೂಡಿಸು (ಆ ಕೂಡಿಸುವಿಕೆಯೇ <b>ಸಮಾಕಲನ</b>).","sw.m0":"ಪ್ರತಿ ಹೋಳು y ತ್ರಿಜ್ಯದ ತೆಳು ನಾಣ್ಯ (ಬಿಲ್ಲೆ): ಘನಫಲ π × y² × ದಪ್ಪ. {a} ರಿಂದ {b} ವರೆಗೆ ಕೂಡಿಸಿದರೆ <b>{V} cm³</b>.","sw.m1":"ಪ್ರತಿ ಹೋಳು ರಂಧ್ರವಿರುವ ನಾಣ್ಯ (ವಾಷರ್): π × (ಹೊರಗಿನ² − ರಂಧ್ರ²) × ದಪ್ಪ. ಕೂಡಿಸಿದರೆ <b>{V} cm³</b>.","sw.m2":"ಪ್ರತಿ ಹೋಳು x ತ್ರಿಜ್ಯ ಮತ್ತು y ಎತ್ತರದ ತೆಳು ಕೊಳವೆ (ಕವಚ): 2π × x × y × ದಪ್ಪ. ಕೂಡಿಸಿದರೆ <b>{V} cm³</b>.","sw.m3":"ಪ್ರತಿ ಹೋಳು y ಬಾಹುವಿನ ತೆಳು ಚೌಕ ಹೆಂಚು: y × y × ದಪ್ಪ. ಕೂಡಿಸಿದರೆ <b>{V} cm³</b>.","sw.try":"ಮಾಡಿ ನೋಡು: \"x = b ವರೆಗೆ\" ಅನ್ನು ಇನ್ನೂ ದೂರ ಸರಿಸು, ಘನ ಮತ್ತು ಅದರ ಘನಫಲ ಬೆಳೆಯುವುದನ್ನು ನೋಡು.",
  "name":"ಪರಿಭ್ರಮಣ ಘನಗಳ ಘನಫಲ, ಅಡ್ಡಛೇದಗಳು ಮತ್ತು ವಕ್ರರೇಖೆಯ ಉದ್ದ",
  "fsub":"ಘನವನ್ನು ತೆಳುವಾದ ಬಿಲ್ಲೆಗಳು, ವಲಯಗಳು, ಪದರಗಳು ಅಥವಾ ತಿಳಿದ ಅಡ್ಡಛೇದಗಳಾಗಿ ಕತ್ತರಿಸಿ ಅನುಕಲನದಿಂದ ಕೂಡಿಸಿ; ವಕ್ರರೇಖೆಯ ಉದ್ದ ಸಣ್ಣ ವಿಕರ್ಣಗಳನ್ನು ಕೂಡಿಸುತ್ತದೆ",
  "idea":"ಒಂದು ಪ್ರದೇಶವನ್ನು ಅಕ್ಷದ ಸುತ್ತ ತಿರುಗಿಸಿದರೆ ಘನ ದೊರೆಯುತ್ತದೆ. ಅದನ್ನು ತೆಳು ತುಂಡುಗಳಾಗಿ ಕತ್ತರಿಸಿ: ಪ್ರತಿ ಬಿಲ್ಲೆಯ ಘನಫಲ πr²·dx, ಪ್ರತಿ ವಲಯ π(R² − r²)·dx, ಪ್ರತಿ ಪದರ 2πr·h·dx. ಅನುಕಲನ ಅನಂತ ತುಂಡುಗಳನ್ನು ಕೂಡಿಸುತ್ತದೆ. ಹಾಗೆಯೇ ವಕ್ರರೇಖೆಯ ಉದ್ದ ಸಣ್ಣ ತುಂಡುಗಳು √(dx² + dy²) ಅನ್ನು ಕೂಡಿಸುತ್ತದೆ.",
  "p.m":"ವಿಧಾನ","p.k":"y = kxⁿ ನಲ್ಲಿ k","p.n":"ಘಾತ n","p.a":"x = a ಯಿಂದ","p.b":"x = b ವರೆಗೆ","p.c":"ಒಳ ತ್ರಿಜ್ಯ c (ವಲಯ)",
  "ex.vase":"🏺 ಹೂದಾನಿ (ಬಿಲ್ಲೆ)","ex.cone":"🍦 ಐಸ್‌ಕ್ರೀಮ್ ಕೋನ್ (ಬಿಲ್ಲೆ)","ex.bush":"🔩 ಲೇತ್‌ನಲ್ಲಿ ಮಾಡಿದ ಬುಷ್ (ವಲಯ)","ex.wheel":"🏺 ಕುಂಬಾರ ಚಕ್ರದ ತಟ್ಟೆ (ಪದರ)","ex.sculpt":"🗿 ಚೌಕ ತುಂಡುಗಳ ಶಿಲ್ಪ","ex.cable":"🌉 ಸೇತುವೆ ಕೇಬಲ್‌ನ ಉದ್ದ",
  "v.V":"ಘನಫಲ","v.cyl":"ಸುತ್ತುವರಿದ ಸಿಲಿಂಡರ್","v.chord":"ನೇರ ಜ್ಯಾ","v.L":"ವಕ್ರರೇಖೆಯ ಉದ್ದ",
  "t1.0":"x ನಲ್ಲಿ ಪ್ರತಿ ತುಂಡು f(x) ತ್ರಿಜ್ಯದ ಬಿಲ್ಲೆ, ಘನಫಲ π f(x)² dx. y = {f} ಗೆ {a} ಯಿಂದ {b} ವರೆಗೆ ಕೂಡಿಸಿದರೆ V = {V} cm³.",
  "t1.1":"ಪ್ರತಿ ತುಂಡು ಒಂದು ವಲಯ: ಹೊರ ತ್ರಿಜ್ಯ f(x) = {f}, ಒಳ ತ್ರಿಜ್ಯ {c}. V = π∫ (R² − r²) dx = {V} cm³: ರಂಧ್ರ ಒಳಗಿನ ಸಿಲಿಂಡರ್ ಅನ್ನು ತೆಗೆಯುತ್ತದೆ.",
  "t1.2":"y-ಅಕ್ಷದ ಸುತ್ತ ತಿರುಗಿಸಿದಾಗ x ನಲ್ಲಿ ಪ್ರತಿ ಪಟ್ಟಿ ತೆಳು ಸಿಲಿಂಡರ್ ಪದರವಾಗುತ್ತದೆ: ತ್ರಿಜ್ಯ x, ಎತ್ತರ f(x), ದಪ್ಪ dx. V = 2π∫ x f(x) dx = {V} cm³.",
  "t1.3":"ಇಲ್ಲಿ ಏನೂ ತಿರುಗುವುದಿಲ್ಲ: ತಳದ ಮೇಲಿನ ಪ್ರತಿ ಛೇದ f(x) = {f} ಬಾಹುವಿನ ಚೌಕ, ಆದ್ದರಿಂದ A(x) = f(x)² ಮತ್ತು V = ∫ A(x) dx = {V} cm³.",
  "t1.4":"y = {f} ಮೇಲಿನ ಬಿಂದುಗಳನ್ನು ನೇರ ಖಂಡಗಳಿಂದ ಜೋಡಿಸಿ: ಹೆಚ್ಚು ಖಂಡಗಳು → ವಕ್ರರೇಖೆಗೆ ಹತ್ತಿರ. ನೇರ ಜ್ಯಾ {C} cm; ಕಮಾನು L = {L} cm.",
  "t2.0":"ಏಕೆ: ಘನಫಲ = ತುಂಡಿನ ವಿಸ್ತೀರ್ಣ × ದಪ್ಪ. dx → 0 ಆದಾಗ ಬಿಲ್ಲೆಗಳ ಮೊತ್ತ ಅನುಕಲನ (ರೀಮಾನ್ ಮೊತ್ತ) ಆಗುತ್ತದೆ.",
  "t2.1":"ವಲಯ = ದೊಡ್ಡ ಬಿಲ್ಲೆ − ಚಿಕ್ಕ ಬಿಲ್ಲೆ. π(R − r)² ಎಂದು ಎಂದೂ ಬರೆಯಬೇಡಿ: ಮೊದಲು ಪ್ರತಿ ತ್ರಿಜ್ಯದ ವರ್ಗ ಮಾಡಿ, ನಂತರ ಕಳೆಯಿರಿ.",
  "t2.2":"ಅಕ್ಷ ಲಂಬವಾಗಿದ್ದು y = f(x) ಕೊಟ್ಟಿದ್ದರೆ ಪದರಗಳು ಉತ್ತಮ: ಪದರವನ್ನು ಬಿಡಿಸಿದರೆ 2πx ಉದ್ದ, f(x) ಎತ್ತರ, dx ದಪ್ಪದ ಹಲಗೆ ಸಿಗುತ್ತದೆ.",
  "t2.3":"ಯಾವುದೇ ತಿಳಿದ ಅಡ್ಡಛೇದ ಸರಿ: ಚೌಕಗಳು (A = s²), ಅರ್ಧವೃತ್ತಗಳು (A = πs²/8), ಸಮಬಾಹು ತ್ರಿಭುಜಗಳು (A = √3 s²/4). A(x) ಕಂಡು ಅನುಕಲಿಸಿ.",
  "t2.4":"ವಕ್ರರೇಖೆಯ ಸಣ್ಣ ತುಂಡು dx, dy ಬಾಹುಗಳ ತ್ರಿಭುಜದ ವಿಕರ್ಣ: √(dx² + dy²) = √(1 + (dy/dx)²) dx.",
  "t3.0":"ಕೇಳಿ: 0 ಯಿಂದ h ವರೆಗೆ ತಿರುಗಿಸಿದ y = kx ನಷ್ಟೇ ಘನಫಲ ಯಾವ ಸರಳ ಘನಕ್ಕಿದೆ? (ಶಂಕು: πr²h ÷ 3.)",
  "t3.1":"ಕೇಳಿ: c ಬೆಳೆದು ಎಲ್ಲೆಡೆ f(x) ಗೆ ಸಮವಾದರೆ ಘನಫಲ ಏನಾಗುತ್ತದೆ? (0: ವಸ್ತು ಉಳಿಯುವುದಿಲ್ಲ.)",
  "t3.2":"ಕೇಳಿ: y ಯಲ್ಲಿ ಬಿಲ್ಲೆ/ವಲಯಗಳಿಂದ ಅದೇ ಘನಫಲ ಸಿಗಬಹುದೇ? (ಹೌದು, ಆದರೆ ಮೊದಲು y = f(x) ನಿಂದ x ಕಂಡುಹಿಡಿಯಬೇಕು.)",
  "t3.3":"ಕೇಳಿ: ಚೌಕಗಳ ಬದಲು ಅದೇ ಅಗಲದ ಅರ್ಧವೃತ್ತಗಳಿದ್ದರೆ ಘನಫಲ ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ? (π/8 ರಿಂದ ಗುಣಿಸಿ.)",
  "t3.4":"ಕೇಳಿ: ಕಮಾನು ಯಾವಾಗಲೂ ನೇರ ಜ್ಯಾದಷ್ಟಾದರೂ ಉದ್ದ ಏಕೆ? (ಎರಡು ಬಿಂದುಗಳ ನಡುವಿನ ಕಿರಿಯ ದಾರಿ ನೇರ ರೇಖೆ.)",
  "t4.vase":"ಗಾಜು ಊದುವವರು ಮತ್ತು ಕುಂಬಾರರು ತಿರುಗಿಸುತ್ತಾ ಹೂದಾನಿ ರೂಪಿಸುತ್ತಾರೆ: ಹೊರರೇಖೆಯ ವಕ್ರ ಅದರಲ್ಲಿ ಎಷ್ಟು ನೀರು ಹಿಡಿಯುತ್ತದೆ ಎಂದು ನಿರ್ಧರಿಸುತ್ತದೆ.",
  "t4.cone":"ಐಸ್‌ಕ್ರೀಮ್ ಕೋನ್ ಎಂದರೆ ತಿರುಗಿಸಿದ y = kx: ಬಾಯಿಪಾಠವಿಲ್ಲದೆ ಅನುಕಲನ ⅓πr²h ಸೂತ್ರ ಕೊಡುತ್ತದೆ.",
  "t4.bush":"ಕಾರ್ಖಾನೆಗಳು ಲೇತ್‌ನಲ್ಲಿ ಲೋಹದ ಬುಷ್ ಮತ್ತು ಕೊಳವೆ ಜೋಡಕಗಳನ್ನು ಮಾಡುತ್ತವೆ: ಹೊರ ಆಕಾರ − ಕೊರೆದ ರಂಧ್ರ = ವಲಯ ಅನುಕಲನ.",
  "t4.wheel":"ಕುಂಬಾರ ಚಕ್ರದಲ್ಲಿ ಮಣ್ಣು ಲಂಬ ಅಕ್ಷದ ಸುತ್ತ ತಿರುಗುತ್ತದೆ, ಆದ್ದರಿಂದ y-ಅಕ್ಷದ ಸುತ್ತಲಿನ ಪದರಗಳು ಸಹಜ ತುಂಡುಗಳು.",
  "t4.sculpt":"ವಾಸ್ತುಶಿಲ್ಪಿಗಳು ಮತ್ತು 3D ಮುದ್ರಕಗಳು ಪದರ ಪದರವಾಗಿ ವಸ್ತುಗಳನ್ನು ಕಟ್ಟುತ್ತವೆ: ಘನಫಲ = ತುಂಡುಗಳ ವಿಸ್ತೀರ್ಣಗಳ ಮೊತ್ತ × ದಪ್ಪ.",
  "t4.cable":"ಉಕ್ಕು ತರಿಸಲು ಎಂಜಿನಿಯರ್‌ಗಳಿಗೆ ನೇತಾಡುವ ಸೇತುವೆ ಕೇಬಲ್‌ನ ನಿಖರ ಉದ್ದ ಬೇಕು: ವಕ್ರರೇಖೆಯ ಉದ್ದದ ಅನುಕಲನ ಅದನ್ನು ಕೊಡುತ್ತದೆ.",
  "t5":"ಬಿಲ್ಲೆ/ವಲಯಕ್ಕೆ ಪರಿಭ್ರಮಣ ಅಕ್ಷಕ್ಕೆ ಲಂಬವಾದ ತುಂಡು, ಪದರಕ್ಕೆ ಅಕ್ಷಕ್ಕೆ ಸಮಾಂತರವಾದ ತುಂಡು ಆರಿಸಿ.",
  "q1.0":"ಫಲಕದಲ್ಲಿ: x = {a} ಯಿಂದ {b} ವರೆಗೆ y = {f} ಕೆಳಗಿನ ಪ್ರದೇಶವನ್ನು x-ಅಕ್ಷದ ಸುತ್ತ ತಿರುಗಿಸಲಾಗಿದೆ. ಘನಫಲ (cm³) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.1":"ಫಲಕದಲ್ಲಿ: x = {a} ಯಿಂದ {b} ವರೆಗೆ y = {f} ಮತ್ತು y = {c} ನಡುವಿನ ಪ್ರದೇಶವನ್ನು x-ಅಕ್ಷದ ಸುತ್ತ ತಿರುಗಿಸಲಾಗಿದೆ. ಘನಫಲ (cm³) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.2":"ಫಲಕದಲ್ಲಿ: x = {a} ಯಿಂದ {b} ವರೆಗೆ y = {f} ಕೆಳಗಿನ ಪ್ರದೇಶವನ್ನು y-ಅಕ್ಷದ ಸುತ್ತ ತಿರುಗಿಸಲಾಗಿದೆ. ಪದರ ವಿಧಾನದಿಂದ ಘನಫಲ (cm³) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.3":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಘನದ ತಳ y = {f} ಕೆಳಗಿನ ಪ್ರದೇಶ (x = {a} ಯಿಂದ {b}); x-ಅಕ್ಷಕ್ಕೆ ಲಂಬವಾದ ಪ್ರತಿ ಅಡ್ಡಛೇದ ಚೌಕ. ಘನಫಲ (cm³) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.4":"ಫಲಕದಲ್ಲಿ: x = {a} ಯಿಂದ {b} ವರೆಗೆ ವಕ್ರರೇಖೆ y = {f} ನ ಉದ್ದ (cm) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1.4":"ಪರಿಶೀಲಿಸಿ: ಕಮಾನು ಜ್ಯಾ {C} cm ಗಿಂತ ಉದ್ದವಿರಬೇಕು.",
  "q2":"0 ಯಿಂದ {b} ವರೆಗೆ y = √x ಕೆಳಗಿನ ಪ್ರದೇಶವನ್ನು x-ಅಕ್ಷದ ಸುತ್ತ ತಿರುಗಿಸಲಾಗಿದೆ. ಘನಫಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"y = {k}x ಮತ್ತು y = {k}x² (0 ≤ x ≤ 1) ನಡುವಿನ ಪ್ರದೇಶವನ್ನು x-ಅಕ್ಷದ ಸುತ್ತ ತಿರುಗಿಸಿದಾಗ ಘನಫಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3a":"ಹೊರ ತ್ರಿಜ್ಯ {k}x, ಒಳ ತ್ರಿಜ್ಯ {k}x² (ಅವು x = 0 ಮತ್ತು x = 1 ನಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ).",
  "q4":"0 ಯಿಂದ {b} ವರೆಗೆ y = x² ಕೆಳಗಿನ ಪ್ರದೇಶವನ್ನು y-ಅಕ್ಷದ ಸುತ್ತ ತಿರುಗಿಸಲಾಗಿದೆ. ಪದರಗಳಿಂದ ಘನಫಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"ಒಂದು ಘನದ ತಳ 0 ಯಿಂದ {b} ವರೆಗೆ y = {k}x ಕೆಳಗಿನ ತ್ರಿಭುಜ; x-ಅಕ್ಷಕ್ಕೆ ಲಂಬವಾದ ಅಡ್ಡಛೇದಗಳು ಚೌಕಗಳು. ಘನಫಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6":"x = 0 ಯಿಂದ {b} ವರೆಗೆ y = (2/3)x^(3/2) ನ ಉದ್ದ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "c.seg":"{n} ಖಂಡಗಳು","c.chords":"ಖಂಡಗಳು: ಉದ್ದ",
  "und.0":"ಬಿಲ್ಲೆ ವಿಧಾನ","und.1":"ವಲಯ ವಿಧಾನ","und.2":"ಪದರ ವಿಧಾನ","und.3":"ತಿಳಿದ ಅಡ್ಡಛೇದಗಳು","und.4":"ವಕ್ರರೇಖೆಯ ಉದ್ದ"
 }
},
kw:{
  en:{law:["solid of revolution","solids of revolution","volume of revolution","disc method","disk method","washer method","shell method","known cross-section","square cross-section","arc length of"],
    ex:{vase:["vase"],cone:["ice cream cone","ice-cream cone"],bush:["bushing","washer"],wheel:["pottery wheel","shell method"],sculpt:["sculpture","square cross"],cable:["bridge cable","cable"]},
    rvw:["solid of revolution","volume of revolution","disc method","washer method","shell method"],md:["disc method","disk method","discs"],mw:["washer"],ms:["shell"],mx:["known cross-section","square cross-section","known cross section","square cross section"],ml:["arc length","length of the curve"],param:{k:["coefficient"],b:["upper limit"]}},
  es:{law:["sólido de revolución","volumen de revolución","método de discos","método de arandelas","método de capas","secciones transversales conocidas","longitud de arco"],
    ex:{vase:["florero"],cone:["cono de helado"],bush:["buje","arandela"],wheel:["torno de alfarero"],sculpt:["escultura"],cable:["cable de un puente","cable"]},
    rvw:["método de discos","método de arandelas","método de capas","sólido de revolución","volumen de revolución","longitud de arco"],md:["discos"],mw:["arandela"],ms:["capas"],mx:["secciones transversales conocidas","secciones cuadradas"],ml:["longitud de arco"],param:{k:["coeficiente"]}},
  hi:{law:["परिक्रमण ठोस","घूर्णन ठोस","चकती विधि","वलय विधि","कोश विधि","ज्ञात अनुप्रस्थ काट","चाप की लंबाई"],
    ex:{vase:["फूलदान"],cone:["आइसक्रीम कोन"],bush:["बुश","खराद"],wheel:["कुम्हार","चाक"],sculpt:["मूर्ति"],cable:["पुल का केबल","केबल"]},
    rvw:["चकती विधि","वलय विधि","कोश विधि","परिक्रमण ठोस","घूर्णन ठोस","चाप की लंबाई"],md:["चकती"],mw:["वलय"],ms:["कोश"],mx:["ज्ञात अनुप्रस्थ काट","वर्गाकार अनुप्रस्थ काट"],ml:["चाप की लंबाई"],param:{k:["गुणांक"]}},
  te:{law:["భ్రమణ ఘనపరిమాణ","భ్రమణ ఘనం","బిళ్ల పద్ధతి","వలయ పద్ధతి","పొర పద్ధతి","తెలిసిన అడ్డుకోత","చాప పొడవు"],
    ex:{vase:["పూలకుండీ"],cone:["ఐస్‌క్రీమ్ కోన్"],bush:["బుష్","లేత్"],wheel:["కుండల చక్రం","కుమ్మరి"],sculpt:["శిల్పం"],cable:["వంతెన కేబుల్","కేబుల్"]},
    rvw:["బిళ్ల పద్ధతి","వలయ పద్ధతి","పొర పద్ధతి","భ్రమణ ఘన","చాప పొడవు"],md:["బిళ్ల"],mw:["వలయ పద్ధతి"],ms:["పొర పద్ధతి"],mx:["తెలిసిన అడ్డుకోత","చతురస్ర అడ్డుకోత"],ml:["చాప పొడవు"],param:{k:["గుణకం"]}},
  ta:{law:["சுழற்சித் திண்ம","சுழற்சியால் உருவாகும் கனஅளவு","வட்டுத் தட்டு முறை","வளையத் தட்டு முறை","உருளை ஓடு முறை","சதுரக் குறுக்குவெட்டு","வளைவரை நீளம்"],
    ex:{vase:["பூச்சாடி"],cone:["ஐஸ்கிரீம் கூம்பு"],bush:["புதர்","கடைசல்"],wheel:["குயவர் சக்கர"],sculpt:["சிற்பம்"],cable:["பாலக் கம்பிவட","கம்பிவட"]},
    rvw:["வட்டுத் தட்டு முறை","வளையத் தட்டு முறை","உருளை ஓடு முறை","சுழற்சித் திண்ம","வளைவரை நீளம்"],md:["வட்டுத் தட்டு"],mw:["வளையத் தட்டு"],ms:["உருளை ஓடு"],mx:["சதுரக் குறுக்குவெட்டு","தெரிந்த குறுக்குவெட்டு"],ml:["வளைவரை நீளம்"],param:{k:["கெழு"]}},
  kn:{law:["ಪರಿಭ್ರಮಣ ಘನ","ಬಿಲ್ಲೆ ವಿಧಾನ","ವಲಯ ವಿಧಾನ","ಪದರ ವಿಧಾನ","ಚೌಕ ಅಡ್ಡಛೇದ","ವಕ್ರರೇಖೆಯ ಉದ್ದ"],
    ex:{vase:["ಹೂದಾನಿ"],cone:["ಐಸ್‌ಕ್ರೀಮ್ ಕೋನ್"],bush:["ಬುಷ್","ಲೇತ್"],wheel:["ಕುಂಬಾರ ಚಕ್ರ"],sculpt:["ಶಿಲ್ಪ"],cable:["ಸೇತುವೆ ಕೇಬಲ್","ಕೇಬಲ್"]},
    rvw:["ಬಿಲ್ಲೆ ವಿಧಾನ","ವಲಯ ವಿಧಾನ","ಪದರ ವಿಧಾನ","ಪರಿಭ್ರಮಣ ಘನ","ವಕ್ರರೇಖೆಯ ಉದ್ದ"],md:["ಬಿಲ್ಲೆ"],mw:["ವಲಯ ವಿಧಾನ"],ms:["ಪದರ ವಿಧಾನ"],mx:["ಚೌಕ ಅಡ್ಡಛೇದ","ತಿಳಿದ ಅಡ್ಡಛೇದ"],ml:["ವಕ್ರರೇಖೆಯ ಉದ್ದ"],param:{k:["ಗುಣಾಂಕ"]}}
}
});
})(window.TB);
