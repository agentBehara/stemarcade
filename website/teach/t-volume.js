// Volume & Surface Area — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='volume', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const GAT=function(p,r,ex){ return [tx('g1')]; }, GAP=function(p,r,ex){ const [rr,h]=pick([[5,3],[10,6],[13,5],[10,8]]), A=rr*rr-h*h;
  return [{q:tx('qc',{r:rr,h}),steps:[`π(r² − h²) = π(${rr}² − ${h}²) = ${A}π`,`πr² − πh² = ${rr*rr}π − ${h*h}π = ${A}π`,tx('sc1')],ans:`${A}π cm² · V = ⅔π × ${rr}³ = ${fmt(2/3*Math.PI*rr*rr*rr)} cm³`}]; };
const PI=Math.PI;
// example 8 (US HS Geometry, G-GMD.A.2): Cavalieri for the sphere — hemisphere slice vs cylinder-minus-cone ring at the same height (a = r, b = h)  CAVSPHERE_DONE
const VX=['pyramid','slice','stack','sphere'];
// every shape's numbers (lengths in cm): tank = cylinder (r = a, h = b), cone = cone + hemisphere scoop (r = a, h = b), box = cuboid (a × b × c), ball = sphere (r = a)
const G=(p,ex)=>{ const a=p.a,b=p.b,c=p.c;
  if(ex.id==='tank') return {V:PI*a*a*b,C:2*PI*a*b,T:2*PI*a*(a+b)};
  if(ex.id==='cone'){ const l=Math.hypot(a,b), Vc=PI*a*a*b/3, Vh=2*PI*a*a*a/3; return {l,Vc,Vh,V:Vc+Vh,C:PI*a*l}; }
  if(ex.id==='box') return {V:a*b*c,T:2*(a*b+b*c+c*a)};
  return {V:4*PI*a*a*a/3,T:4*PI*a*a}; };
TB.topic({
id:ID, subj:'math', ord:12, short:"V = πr²h",
hint:[],
route:[{kw:'vb',s:14},{re:'(cone|cylinder|pyramid|sphere|hemisphere|cono|cilindro|pirámide|esfera)[^.?]*(sliced|cut|cortad|secci[oó]n)|cross[- ]?section of a (cone|cylinder|pyramid|sphere|cube|prism)|cavalieri', s:20}],   // pyramid-volume, cross-section and Cavalieri words
formula:'V = πr²h,  ⅓πr²h,  lbh,  ⁴⁄₃πr³',
params:{ a:{l:'p.a',u:'cm',min:0.5,max:300,step:0.5}, b:{l:'p.b',u:'cm',min:0.5,max:300,step:0.5}, c:{l:'p.c',u:'cm',min:0.5,max:300,step:0.5} },
examples:[
  {id:'tank',set:{a:60,b:140,c:10}},
  {id:'cone',set:{a:3,b:10,c:10}},
  {id:'box',set:{a:30,b:20,c:10}},
  {id:'ball',set:{a:11,b:22,c:10}},
  {id:'pyramid',set:{a:10,b:12,c:10}},
  {id:'slice',set:{a:5,b:12,c:6}},
  {id:'stack',set:{a:1.2,b:4,c:10}},
  {id:'sphere',set:{a:6,b:3,c:10}}
],
calc(p){ return {cyl:PI*p.a*p.a*p.b,box:p.a*p.b*p.c,sph:4*PI*p.a**3/3}; },
vals(p,r,ex){ if(VX.includes(ex.id)){ const g=this.g2(p,ex);
    if(ex.id==='pyramid') return [['a, h',fmt(p.a)+', '+fmt(p.b)+' cm'],[tx('v.V')+' = ⅓a²h',fmt(g.V)+' cm³'],[tx('v.prism')+' = a²h',fmt(g.P)+' cm³'],[tx('v.l'),fmt(g.sl)+' cm']];
    if(ex.id==='sphere') return [['r, h',fmt(p.a)+', '+fmt(g.h)+' cm'],[tx('v.hs')+' = √(r² − h²)',fmt(g.rs)+' cm'],[tx('v.A1')+' = π(r² − h²)',fmt(g.As)+' cm²'],[tx('v.A2')+' = πr² − πh²',fmt(g.As)+' cm²'],[tx('v.Vhs')+' = πr³ − ⅓πr³ = ⅔πr³',fmt(g.V)+' cm³']];
    if(ex.id==='slice') return [['r, h',fmt(p.a)+', '+fmt(p.b)+' cm'],[tx('v.z'),fmt(g.z)+' cm'],[tx('v.rs'),fmt(g.rs)+' cm'],[tx('v.As'),fmt(g.As)+' cm²']];
    return [['r, h',fmt(p.a)+', '+fmt(p.b)+' cm'],[tx('v.V')+' = πr²h',fmt(g.V)+' cm³']]; }
  const g=G(p,ex), L=k=>exT(this,ex,k), cm=' cm', c2=' cm²', c3=' cm³';
  if(ex.id==='tank') return [[L('la')+' r',fmt(p.a)+cm],[L('lb')+' h',fmt(p.b)+cm],[tx('v.V')+' = πr²h',fmt(g.V)+c3],[tx('v.litre'),fmt(g.V/1000)+' L = '+fmt(g.V/1e6,3)+' m³'],[tx('v.C')+' = 2πrh',fmt(g.C)+c2],[tx('v.T')+' = 2πr(r + h)',fmt(g.T)+c2]];
  if(ex.id==='cone') return [[L('la')+' r',fmt(p.a)+cm],[L('lb')+' h',fmt(p.b)+cm],[tx('v.l')+' l = √(r² + h²)',fmt(g.l)+cm],[tx('v.Vc')+' = ⅓πr²h',fmt(g.Vc)+c3],[tx('v.Vh')+' = ⅔πr³',fmt(g.Vh)+c3],[tx('v.Vt'),fmt(g.V)+c3+' = '+fmt(g.V)+' mL'],[tx('v.C')+' = πrl',fmt(g.C)+c2]];
  if(ex.id==='box') return [[L('la')+' l',fmt(p.a)+cm],[L('lb')+' b',fmt(p.b)+cm],[L('lc')+' h',fmt(p.c)+cm],[tx('v.V')+' = l × b × h',fmt(g.V)+c3],[tx('v.T')+' = 2(lb + bh + hl)',fmt(g.T)+c2]];
  return [[L('la')+' r',fmt(p.a)+cm],[tx('v.d')+' d = 2r',fmt(2*p.a)+cm],[tx('v.V')+' = ⁴⁄₃πr³',fmt(g.V)+c3],[tx('v.S')+' = 4πr²',fmt(g.T)+c2]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], f=fmt, a=f(p.a), b=f(p.b), c=f(p.c), id=ex.id, S=(k,v)=>tx('sw.'+k,v), pi=S('pi');
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const idea=S('idea');
  if(VX.includes(id)){ const g=this.g2(p,ex);
    if(id==='pyramid'){ out.push(S('pyr1',{a,b}));
      out.push(S('pyr2'));
      const N=v=>+String(f(v)).replace(/,/g,''), Q=(x,y)=>Math.abs(x-N(y))<1e-9*Math.max(1,x)?'=':'≈';
      out.push(S('pyr3',{a,b,e1:Q(N(p.a)*N(p.a)*N(p.b),g.P),P:f(g.P),e2:Q(N(g.P)/3,g.V),V:f(g.V)}));
      out.push(S('pyrTry')); }
    else if(id==='slice'){ out.push(S('sl1',{a,b,z:f(g.z)}));
      out.push(S('sl2'));
      out.push(g.rs<1e-9?S('slTip'):S('sl3',{rs:f(g.rs),pi,A:f(g.As)}));
      out.push(S('slTry')); }
    else if(id==='stack'){ out.push(S('st1',{a,b}));
      out.push(S('cav')+' '+S('st2'));
      out.push(S('st3',{pi,a,b,V:f(g.V)}));
      out.push(S('stTry')); }
    else { out.push(S('sp1',{a,h:f(g.h)}));
      out.push(S('cav'));
      out.push(S('sp3',{A:f(g.As),a,h:f(g.h),V:f(g.V)}));
      out.push(S('spTry')); }
    return out; }
  const g=G(p,ex);
  if(id==='tank'){ out.push(S('tank1',{a,b})); out.push(idea);
    out.push(S('tank2',{pi,a,b,V:f(g.V),L:f(g.V/1000)}));
    out.push(S('tank3',{T:f(g.T)})); }
  else if(id==='cone'){ out.push(S('cone1',{a,b})); out.push(idea);
    out.push(S('cone2',{pi,a,b,Vc:f(g.Vc),Vh:f(g.Vh)}));
    out.push(S('cone3',{Vc:f(g.Vc),Vh:f(g.Vh),V:f(g.V),C:f(g.C)})); }
  else if(id==='box'){ out.push(S('box1',{a,b,c})); out.push(idea);
    out.push(S('box2',{a,b,c,V:f(g.V)}));
    out.push(S('box3',{a,b,c,T:f(g.T)})); }
  else { out.push(S('ball1',{a})); out.push(idea);
    out.push(S('ball2',{pi,a,V:f(g.V)}));
    out.push(S('ball3',{a,T:f(g.T)})); }
  out.push(S(id==='box'?'tryBox':'tryR'));
  return out; },
talk(p,r,ex){ return this.talkB(p,r,ex).concat(GAT.call(this,p,r,ex)); },
talkB(p,r,ex){ if(VX.includes(ex.id)){ const g=this.g2(p,ex), v={a:fmt(p.a),h:fmt(p.b),V:fmt(g.V),P:fmt(g.P||0),z:fmt(g.z||0),rs:fmt(g.rs||0),As:fmt(g.As||0)};
    if(ex.id==='sphere'){ const w={a:fmt(p.a),h:fmt(g.h),rs:fmt(g.rs),As:fmt(g.As),V:fmt(g.V)}; return [tx('t1.sphere',w),tx('t2.sphere',w),tx('t3.sphere',w),tx('t5')]; }
    return [tx('t1.'+ex.id,v),tx('t5'),tx('t6'),tx('t7')]; }
  const g=G(p,ex), v={a:fmt(p.a),b:fmt(p.b),c:fmt(p.c),V:fmt(g.V),L:fmt(g.V/1000),Vc:fmt(g.Vc),Vh:fmt(g.Vh),C:fmt(g.C),T:fmt(g.T),l:fmt(g.l),m3:fmt(g.V/1e6,3)};
  return [tx('t1.'+ex.id,v),tx('t2.'+ex.id,v),tx('t3.'+ex.id),tx('t4.'+ex.id,v),tx('t5'),tx('t6')]; },
g2(p,ex){ const a=p.a, b=p.b, c=p.c;
  if(ex.id==='pyramid') return {V:a*a*b/3,P:a*a*b,sl:Math.hypot(a/2,b)};
  if(ex.id==='sphere'){ const h=Math.min(b,a), rs=Math.sqrt(Math.max(0,a*a-h*h)); return {h,rs,As:PI*(a*a-h*h),V:2*PI*a*a*a/3,Vc:PI*a*a*a}; }
  if(ex.id==='slice'){ const z=Math.min(c,b), rr0=a*(1-z/b); return {V:PI*a*a*b/3,z,rs:rr0,As:PI*rr0*rr0}; }
  return {V:PI*a*a*b,n:Math.max(1,Math.round(b/0.2)),sl:c}; },
drawV2(c,W,H,p,t,ex){ const g=this.g2(p,ex), fin=t>=999, ph=fin?1:(t%8)/8, k=fin?1:clamp(ph/0.6,0,1); sky(c,W,H,THEME.sky,THEME.sky); c.save();
  const ell=(x,y,rx,ry,fill,stroke)=>{ c.beginPath(); c.ellipse(x,y,Math.max(rx,0.5),Math.max(ry,0.5),0,0,2*PI); if(fill){ c.fillStyle=fill; c.fill(); } if(stroke){ c.strokeStyle=stroke; c.lineWidth=2; c.stroke(); } };
  if(ex.id==='pyramid'){ const s=Math.min(150/p.a,300/p.b), A=p.a*s, Hh=p.b*s, base=440;
    // prism (box) on the right being filled by 3 pyramids of sand
    const bx=480, dx=A*0.5, dy=A*0.3; c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(bx,base-Hh,A,Hh); c.beginPath(); c.moveTo(bx,base-Hh); c.lineTo(bx+dx,base-Hh-dy); c.lineTo(bx+A+dx,base-Hh-dy); c.lineTo(bx+A,base-Hh); c.moveTo(bx+A+dx,base-Hh-dy); c.lineTo(bx+A+dx,base-dy); c.lineTo(bx+A,base); c.stroke();
    const fill=Math.min(3,Math.floor(k*3.99)); c.fillStyle='#ffcc80'; c.fillRect(bx,base-Hh*fill/3,A,Hh*fill/3);
    label(c,tx('c.pours',{n:fill}),bx+A/2,base+24,THEME.gold,15);
    const px=200; c.fillStyle='#ffe082'; c.beginPath(); c.moveTo(px-A/2,base); c.lineTo(px+A/2,base); c.lineTo(px+A/2+dx,base-dy); c.lineTo(px+dx/2,base-Hh-dy/2); c.closePath(); c.fill(); c.strokeStyle=THEME.ink; c.stroke();
    c.fillStyle='#ffca28'; c.beginPath(); c.moveTo(px-A/2,base); c.lineTo(px+A/2,base); c.lineTo(px+dx/2,base-Hh-dy/2); c.closePath(); c.fill(); c.stroke();
    label(c,'a = '+fmt(p.a)+' cm',px,base+24,THEME.vel,14); label(c,'h = '+fmt(p.b)+' cm',px-A/2-14,base-Hh/2,THEME.force,14,'right');
    readout(c,['V = ⅓ × a² × h','= ⅓ × '+fmt(p.a)+'² × '+fmt(p.b)+' = '+fmt(g.V)+' cm³',tx('c.third',{P:fmt(g.P)})],W-380,24); }
  else if(ex.id==='slice'){ const s=Math.min(160/p.a,330/p.b), R=p.a*s, Hh=p.b*s, base=450, cx=250, apex=base-Hh, z=g.z*k, yz=base-z*s, rz=R*(1-z/p.b);
    c.fillStyle='#ffcc80'; c.beginPath(); c.moveTo(cx-R,base); c.lineTo(cx,apex); c.lineTo(cx+R,base); c.closePath(); c.fill(); ell(cx,base,R,R*0.25,'#ffb74d',THEME.ink);
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(cx-R,base); c.lineTo(cx,apex); c.lineTo(cx+R,base); c.stroke();
    c.fillStyle='rgba(66,165,245,0.35)'; c.fillRect(cx-R-40,yz-2,2*R+80,4); ell(cx,yz,rz,rz*0.25,'#42a5f5',THEME.ink);
    ell(680,260,rz*1.2,rz*1.2,'#42a5f5',THEME.ink); label(c,tx('c.section'),680,260+rz*1.2+26,THEME.vel,15);
    label(c,'r = '+fmt(p.a)+' cm',cx+R/2,base+30,THEME.vel,14);
    readout(c,['r(z) = r × (1 − z ÷ h) = '+fmt(g.rs)+' cm','A = π r(z)² = '+fmt(g.As)+' cm²','V = ⅓πr²h = '+fmt(g.V)+' cm³'],W-380,24); }
  else if(ex.id==='sphere'){ const a=p.a, s=150/a, R=150, base=330, hh=g.h*k, rh=Math.sqrt(Math.max(0,a*a-hh*hh)), yh=base-hh*s, X1=230, X2=650, Ah=PI*(a*a-hh*hh);
    // left: hemisphere (flat face down)
    c.fillStyle='rgba(66,165,245,0.25)'; c.beginPath(); c.arc(X1,base,R,PI,2*PI); c.closePath(); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); c.arc(X1,base,R,PI,2*PI); c.stroke(); ell(X1,base,R,R*0.25,null,THEME.ink);
    // right: cylinder (radius r, height r) with a cone, tip down, taken out
    c.fillStyle='rgba(255,183,77,0.25)'; c.fillRect(X2-R,base-R,2*R,R); c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.strokeRect(X2-R,base-R,2*R,R); ell(X2,base-R,R,R*0.25,null,THEME.ink); ell(X2,base,R,R*0.25,null,THEME.ink);
    c.fillStyle=THEME.sky; c.globalAlpha=0.55; c.beginPath(); c.moveTo(X2,base); c.lineTo(X2-R,base-R); c.lineTo(X2+R,base-R); c.closePath(); c.fill(); c.globalAlpha=1;
    c.setLineDash([6,5]); c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(X2-R,base-R); c.lineTo(X2,base); c.lineTo(X2+R,base-R); c.stroke(); c.setLineDash([]);
    label(c,tx('c.hemi'),X1,base-R-22,THEME.vel,15); label(c,tx('c.ring'),X2,base-R-50,THEME.gold,15);
    // the slicing plane at height h, through both solids
    c.fillStyle='rgba(239,83,80,0.25)'; c.fillRect(50,yh-3,860,6); label(c,'h = '+fmt(hh)+' cm',470,yh-16,THEME.force,14);
    ell(X1,yh,rh*s,rh*s*0.25,'rgba(239,83,80,0.75)',THEME.ink);
    c.save(); c.beginPath(); c.ellipse(X2,yh,R,R*0.25,0,0,2*PI); c.ellipse(X2,yh,Math.max(hh*s,0.5),Math.max(hh*s*0.25,0.5),0,0,2*PI); c.fillStyle='rgba(239,83,80,0.75)'; c.fill('evenodd'); c.restore(); ell(X2,yh,R,R*0.25,null,THEME.ink);
    label(c,'r = '+fmt(a)+' cm',X1+R/2,base+30,THEME.vel,14); label(c,'r',X2+R+12,base-R/2,THEME.ink,14);
    // the two slices seen from above, with their areas
    const q=0.42, cy2=450; c.fillStyle='rgba(239,83,80,0.8)'; c.beginPath(); c.arc(X1-60,cy2,Math.max(rh*s*q,0.5),0,2*PI); c.fill();
    c.beginPath(); c.arc(X2-60,cy2,R*q,0,2*PI); c.arc(X2-60,cy2,Math.max(hh*s*q,0.5),0,2*PI); c.fill('evenodd'); c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.beginPath(); c.arc(X2-60,cy2,R*q,0,2*PI); c.stroke();
    label(c,'π(r² − h²) = '+fmt(Ah)+' cm²',X1+20,cy2,THEME.ink,15,'left'); label(c,'πr² − πh² = '+fmt(Ah)+' cm²',X2+20,cy2,THEME.ink,15,'left');
    label(c,'= ✓ '+tx('c.equal'),(X1+X2)/2-10,cy2+52,THEME.good,15);
    readout(c,['⅔πr³ = πr³ − ⅓πr³ = '+fmt(g.V)+' cm³','V = ⁴⁄₃πr³ = '+fmt(2*g.V)+' cm³'],W-360,16); }
  else { const n=Math.min(g.n,40), s=Math.min(110/p.a,300/(p.b)), R=p.a*s, th=p.b*s/n, base=460, sl=p.c%30*0.6*k;
    [[200,0],[600,1]].forEach(([cx,lean])=>{ for(let i=0;i<n;i++){ const off=lean?Math.sin(i/n*Math.PI*1.2)*sl*2+i*sl*0.25:0; ell(cx+off,base-i*th,R,R*0.28,i%2?'#ffd54f':'#ffca28',THEME.ink); } });
    label(c,tx('c.straight'),200,base+34,THEME.vel,15); label(c,tx('c.lean'),600,base+34,THEME.force,15);
    readout(c,['V = πr²h = π × '+fmt(p.a)+'² × '+fmt(p.b),'= '+fmt(g.V)+' cm³',tx('c.cav')],W-420,24); }
  c.restore(); },
draw(c,W,H,p,r,t,ex){
  if(VX.includes(ex.id)) return this.drawV2(c,W,H,p,t,ex);
  const g=G(p,ex), id=ex.id, ph=t>=999?1:(t%8)/8, k=clamp(ph/0.6,0,1);
  sky(c,W,H,THEME.sky,THEME.sky);
  c.save();
  const ell=(x,y,rx,ry,fill,stroke,lw)=>{ c.beginPath(); c.ellipse(x,y,Math.max(rx,0.5),Math.max(ry,0.5),0,0,2*PI); if(fill){ c.fillStyle=fill; c.fill(); } if(stroke){ c.strokeStyle=stroke; c.lineWidth=lw||2; c.stroke(); } };
  if(id==='tank'){
    c.fillStyle='#8d8d8d'; c.fillRect(0,470,W,70);
    const s=Math.min(170/p.a,330/p.b), rx=Math.max(p.a*s,6), hp=Math.max(p.b*s,6), ry=rx*0.28, cx=270, base=455, top=base-hp, wl=hp*k;
    c.fillStyle='rgba(69,90,100,0.55)'; c.fillRect(cx-rx,top,2*rx,hp); ell(cx,base,rx,ry,'rgba(69,90,100,0.55)');
    if(wl>0){ c.fillStyle='rgba(79,195,247,0.85)'; c.fillRect(cx-rx,base-wl,2*rx,wl); ell(cx,base,rx,ry,'rgba(79,195,247,0.85)'); ell(cx,base-wl,rx,ry,'#81d4fa'); }
    c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); c.moveTo(cx-rx,top); c.lineTo(cx-rx,base); c.moveTo(cx+rx,top); c.lineTo(cx+rx,base); c.stroke(); ell(cx,top,rx,ry,null,THEME.ink,2.5); c.beginPath(); c.ellipse(cx,base,rx,ry,0,0,PI); c.stroke();
    c.setLineDash([6,5]); c.beginPath(); c.moveTo(cx,top); c.lineTo(cx+rx,top); c.stroke(); c.setLineDash([]);
    label(c,'r = '+fmt(p.a)+' cm',cx+rx/2,top-ry-18,THEME.vel,15); label(c,'h = '+fmt(p.b)+' cm',cx+rx+10,top+hp/2,THEME.force,15,'left');
    label(c,'💧 '+fmt(g.V/1000*k)+' L',cx,clamp(base-wl/2,top+20,base-10),THEME.ink,16);
    label(c,tx('c.holds',{L:fmt(g.V/1000)}),cx,505,THEME.ink,16);
  } else if(id==='cone'){
    const s=Math.min(150/p.a,320/(p.b+p.a)), rx=Math.max(p.a*s,5), hp=Math.max(p.b*s,6), ry=rx*0.25, cx=270, apex=480, rim=apex-hp;
    // the wafer cone
    c.fillStyle='#d9a25f'; c.beginPath(); c.moveTo(cx,apex); c.lineTo(cx-rx,rim); c.lineTo(cx+rx,rim); c.closePath(); c.fill();
    c.save(); c.beginPath(); c.moveTo(cx,apex); c.lineTo(cx-rx,rim); c.lineTo(cx+rx,rim); c.closePath(); c.clip(); c.strokeStyle='rgba(120,70,20,0.5)'; c.lineWidth=1.5;
    for(let i=-12;i<=12;i++){ c.beginPath(); c.moveTo(cx+i*18-200,rim-200); c.lineTo(cx+i*18+200,rim+200); c.stroke(); c.beginPath(); c.moveTo(cx+i*18+200,rim-200); c.lineTo(cx+i*18-200,rim+200); c.stroke(); }
    const fl=hp*Math.min(1,k*1.6); if(fl>0){ c.fillStyle='rgba(255,182,193,0.75)'; c.fillRect(cx-rx,apex-fl,2*rx,fl); } c.restore();
    if(k>0.62){ const q=clamp((k-0.62)/0.38,0,1); c.fillStyle='#f8bbd0'; c.beginPath(); c.ellipse(cx,rim,rx,rx*q,0,PI,2*PI); c.fill(); }
    ell(cx,rim,rx,ry,'#f48fb1',THEME.ink,2);
    c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); c.moveTo(cx-rx,rim); c.lineTo(cx,apex); c.lineTo(cx+rx,rim); c.stroke();
    c.setLineDash([6,5]); c.lineWidth=2; c.beginPath(); c.moveTo(cx,rim); c.lineTo(cx,apex); c.moveTo(cx,rim); c.lineTo(cx+rx,rim); c.stroke(); c.setLineDash([]);
    label(c,'r = '+fmt(p.a)+' cm',cx+rx/2,rim+22,THEME.vel,15); label(c,'h = '+fmt(p.b)+' cm',cx-8,(rim+apex)/2,THEME.force,15,'right');
    label(c,'l = '+fmt(g.l)+' cm',cx+rx/2+16,(rim+apex)/2,THEME.gold,15,'left');
    label(c,tx('c.cone',{v:fmt(g.Vc)}),640,250,THEME.ink,15,'left'); label(c,tx('c.scoop',{v:fmt(g.Vh)}),640,285,THEME.ink,15,'left'); label(c,tx('c.total',{v:fmt(g.V)}),640,330,THEME.good,17,'left');
  } else if(id==='box'){
    const dx=0.45*Math.cos(PI/6), dy=0.45*Math.sin(PI/6), s=Math.min(330/(p.a+p.b*dx),270/(p.c+p.b*dy)), L=Math.max(p.a*s,6), D=Math.max(p.b*s,4), Hh=Math.max(p.c*s,4), x0=50, y0=440;
    const fx=x0, fy=y0-Hh, ox=D*dx, oy=D*dy;
    c.fillStyle='#e53935'; c.fillRect(fx,fy,L,Hh); c.fillStyle='#c62828'; c.beginPath(); c.moveTo(fx+L,fy); c.lineTo(fx+L+ox,fy-oy); c.lineTo(fx+L+ox,y0-oy); c.lineTo(fx+L,y0); c.closePath(); c.fill();
    c.fillStyle='#ef5350'; c.beginPath(); c.moveTo(fx,fy); c.lineTo(fx+ox,fy-oy); c.lineTo(fx+L+ox,fy-oy); c.lineTo(fx+L,fy); c.closePath(); c.fill();
    c.fillStyle='#ffd54f'; c.fillRect(fx+L/2-5,fy,10,Hh); c.beginPath(); c.moveTo(fx+L/2-5,fy); c.lineTo(fx+L/2-5+ox,fy-oy); c.lineTo(fx+L/2+5+ox,fy-oy); c.lineTo(fx+L/2+5,fy); c.closePath(); c.fill();
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(fx,fy,L,Hh);
    label(c,'l = '+fmt(p.a)+' cm',fx+L/2,y0+22,THEME.vel,15); label(c,'h = '+fmt(p.c)+' cm',fx+L+ox+8,y0-oy-Hh/2,THEME.force,15,'left'); label(c,'b = '+fmt(p.b)+' cm',fx+ox/2,fy-oy/2-18,THEME.gold,15);
    // the net (wrapping paper), face by face
    const nw=2*p.a+2*p.b, nh=p.c+2*p.b, ns=Math.min(400/nw,300/nh), nx=530, ny=170+(300-nh*ns)/2, a=p.a*ns, b=p.b*ns, h=p.c*ns;
    const faces=[[nx+b,ny+b,a,h],[nx,ny+b,b,h],[nx+b+a,ny+b,b,h],[nx+2*b+a,ny+b,a,h],[nx+b,ny,a,b],[nx+b,ny+b+h,a,b]], shown=Math.round(k*6);
    faces.forEach((f,i)=>{ c.fillStyle=i<shown?(i%2?'#ffcc80':'#ffe0b2'):'rgba(0,0,0,0)'; c.fillRect(f[0],f[1],Math.max(f[2],1),Math.max(f[3],1)); c.strokeStyle=THEME.muted; c.setLineDash(i<shown?[]:[4,4]); c.lineWidth=1.5; c.strokeRect(f[0],f[1],Math.max(f[2],1),Math.max(f[3],1)); }); c.setLineDash([]);
    label(c,tx('c.paper',{A:fmt(g.T*Math.min(shown,6)/6)}),nx+200,515,THEME.ink,16);
  } else {
    const R=140, cx=230, cy=300;
    c.fillStyle='#4caf50'; c.fillRect(0,470,W,70);
    c.fillStyle='#fafafa'; c.beginPath(); c.arc(cx,cy,R,0,2*PI); c.fill(); c.strokeStyle='#212121'; c.lineWidth=2.5; c.stroke();
    const pent=(x,y,s,rot)=>{ c.beginPath(); for(let i=0;i<5;i++){ const a=rot+i*2*PI/5; i?c.lineTo(x+s*Math.cos(a),y+s*Math.sin(a)):c.moveTo(x+s*Math.cos(a),y+s*Math.sin(a)); } c.closePath(); c.fill(); };
    c.save(); c.beginPath(); c.arc(cx,cy,R,0,2*PI); c.clip(); c.fillStyle='#212121'; const sp=t*0.3; pent(cx+Math.sin(sp)*20,cy,32,sp); [0,1,2,3,4].forEach(i=>{ const a=sp+i*2*PI/5-PI/2; pent(cx+Math.cos(a)*110,cy+Math.sin(a)*110,30,a); }); c.restore();
    c.strokeStyle=THEME.vel; c.lineWidth=2.5; c.setLineDash([6,5]); c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+R,cy); c.stroke(); c.setLineDash([]);
    label(c,'r = '+fmt(p.a)+' cm',cx+R/2,cy-18,THEME.vel,15);
    // 4 great circles = the surface
    const sr=48, shown=Math.round(k*4);
    for(let i=0;i<4;i++){ const x=470+(i%2)*120+60, y=230+Math.floor(i/2)*120; c.fillStyle=i<shown?'rgba(255,201,77,0.8)':'rgba(0,0,0,0)'; c.beginPath(); c.arc(x,y,sr,0,2*PI); c.fill(); c.strokeStyle=THEME.gold; c.setLineDash(i<shown?[]:[4,4]); c.lineWidth=2; c.stroke(); c.setLineDash([]);
      c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='center'; c.fillText('πr²',x,y+5); }
    label(c,'4πr² = '+fmt(g.T)+' cm²',590,370,THEME.gold,16); label(c,tx('c.air',{V:fmt(g.V)}),590,505,THEME.ink,16);
  }
  const R=id==='tank'?[`V = πr²h = π × ${fmt(p.a)}² × ${fmt(p.b)}`,`V = ${fmt(g.V)} cm³ = ${fmt(g.V/1000)} L`,`2πr(r + h) = ${fmt(g.T)} cm²`]
    :id==='cone'?[`⅓πr²h + ⅔πr³`,`= ${fmt(g.Vc)} + ${fmt(g.Vh)} = ${fmt(g.V)} cm³`,`πrl = ${fmt(g.C)} cm²`]
    :id==='box'?[`V = ${fmt(p.a)} × ${fmt(p.b)} × ${fmt(p.c)} = ${fmt(g.V)} cm³`,`2(lb + bh + hl) = ${fmt(g.T)} cm²`]
    :[`V = ⁴⁄₃πr³ = ${fmt(g.V)} cm³`,`4πr² = ${fmt(g.T)} cm²`];
  readout(c,R,W-330,24);
  c.restore();
},
problems(p,r,ex){ return this.problemsB(p,r,ex).concat(GAP.call(this,p,r,ex)); },
problemsB(p,r,ex){ if(VX.includes(ex.id)) return this.probV2(p,ex);
  const g=G(p,ex), v={a:fmt(p.a),b:fmt(p.b),c:fmt(p.c)}; let cur;
  if(ex.id==='tank') cur={from:true,q:tx('q1.tank',v),steps:[`V = πr²h = π × ${fmt(p.a)}² × ${fmt(p.b)} = ${fmt(g.V)} cm³`,tx('s.litre',{V:fmt(g.V),L:fmt(g.V/1000)})],ans:tx('a.litre',{L:fmt(g.V/1000)})};
  else if(ex.id==='cone') cur={from:true,q:tx('q1.cone',v),steps:[`${tx('v.Vc')}: ⅓πr²h = ⅓ × π × ${fmt(p.a)}² × ${fmt(p.b)} = ${fmt(g.Vc)} cm³`,`${tx('v.Vh')}: ⅔πr³ = ⅔ × π × ${fmt(p.a)}³ = ${fmt(g.Vh)} cm³`,`${fmt(g.Vc)} + ${fmt(g.Vh)} = ${fmt(g.V)} cm³`],ans:`${fmt(g.V)} cm³`};
  else if(ex.id==='box') cur={from:true,q:tx('q1.box',v),steps:[`V = l × b × h = ${fmt(p.a)} × ${fmt(p.b)} × ${fmt(p.c)} = ${fmt(g.V)} cm³`,`2(lb + bh + hl) = 2(${fmt(p.a*p.b)} + ${fmt(p.b*p.c)} + ${fmt(p.c*p.a)}) = ${fmt(g.T)} cm²`],ans:`V = ${fmt(g.V)} cm³, ${fmt(g.T)} cm²`};
  else cur={from:true,q:tx('q1.ball',v),steps:[`V = ⁴⁄₃πr³ = ⁴⁄₃ × π × ${fmt(p.a)}³ = ${fmt(g.V)} cm³`,`S = 4πr² = 4 × π × ${fmt(p.a)}² = ${fmt(g.T)} cm²`],ans:`V = ${fmt(g.V)} cm³, S = ${fmt(g.T)} cm²`};
  const l2=pick([2,3,4]), b2=pick([1.5,2,2.5]), h2=pick([1,1.5,2]), V2=l2*b2*h2;
  const q2={q:tx('q2',{l:l2,b:b2,h:h2}),steps:[`V = ${l2} × ${b2} × ${h2} = ${fmt(V2)} m³`,tx('s2',{V:fmt(V2),L:fmt(V2*1000)})],ans:tx('a.litre',{L:fmt(V2*1000)})};
  const r3=pick([7,14,21]), h3=pick([10,20,30]), C3=2*22/7*r3*h3;
  const q3={q:tx('q3',{r:r3,h:h3}),steps:['2πrh',`2 × 22/7 × ${r3} × ${h3} = ${fmt(C3)} cm²`],ans:`${fmt(C3)} cm²`};
  const r4=pick([7,14,21]), h4=pick([6,12,24]), V4=22/7*r4*r4*h4/3;
  const q4={q:tx('q4',{r:r4,h:h4}),steps:['V = ⅓πr²h',`⅓ × 22/7 × ${r4}² × ${h4} = ${fmt(V4)} cm³`],ans:`${fmt(V4)} cm³`};
  return [cur,q2,q3,q4,this.qp(),this.qc(),this.qd()]; },
qp(){ const a=pick([6,9,12]), h=pick([5,10,8]); return {q:tx('q5',{a,h}),steps:['V = ⅓ × a² × h',`⅓ × ${a}² × ${h}`],ans:`${a*a*h/3} cm³`}; },
qc(){ const r=pick([3,3.5,7]), h=pick([4,12,24]), l=Math.hypot(r,h); return {q:tx('q6',{r,h}),steps:[`l = √(${r}² + ${h}²) = ${fmt(l)} cm`,`πrl + 2πr² = ${fmt(PI*r*l)} + ${fmt(2*PI*r*r)}`],ans:`${fmt(PI*r*l+2*PI*r*r)} cm²`}; },
qd(){ const V=pick([500,1000,2000]), r=Math.cbrt(V/(2*PI)); return {q:tx('q7',{V}),steps:[tx('s7'),`πr² × 2r = ${V} → r = ∛(${V} ÷ 2π) ≈ ${fmt(r)} cm`],ans:`r ≈ ${fmt(r)} cm, h ≈ ${fmt(2*r)} cm`}; },
probV2(p,ex){ const g=this.g2(p,ex); let cur;
  if(ex.id==='pyramid') cur={from:true,q:tx('q1.pyramid',{a:fmt(p.a),h:fmt(p.b)}),steps:['V = ⅓ × a² × h',`⅓ × ${fmt(p.a)}² × ${fmt(p.b)}`],ans:fmt(g.V)+' cm³'};
  else if(ex.id==='slice') cur={from:true,q:tx('q1.slice',{r:fmt(p.a),h:fmt(p.b),z:fmt(g.z)}),steps:[tx('s.slice'),`r(z) = ${fmt(p.a)} × (1 − ${fmt(g.z)} ÷ ${fmt(p.b)}) = ${fmt(g.rs)} cm`,`A = π × ${fmt(g.rs)}²`],ans:fmt(g.As)+' cm²'};
  else if(ex.id==='sphere') cur={from:true,q:tx('q1.sphere',{r:fmt(p.a),h:fmt(g.h)}),steps:[tx('s.sphere'),`π(${fmt(p.a)}² − ${fmt(g.h)}²) = ${fmt(g.As)} cm²`,`π × ${fmt(p.a)}² − π × ${fmt(g.h)}² = ${fmt(PI*p.a*p.a)} − ${fmt(PI*g.h*g.h)} = ${fmt(g.As)} cm²`],ans:tx('a.sphere',{A:fmt(g.As)})};
  else cur={from:true,q:tx('q1.stack',{r:fmt(p.a),h:fmt(p.b)}),steps:[tx('s.cav'),`V = π × ${fmt(p.a)}² × ${fmt(p.b)}`],ans:fmt(g.V)+' cm³'};
  return [cur,this.qp(),this.qc(),this.qd()]; },
parse(q,nums,setP,x){ const ex=x.ex, K=x.KW, low=x.raw.toLowerCase();
  const after=n=>low.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,'');
  const starts=(s,list)=>(list||[]).some(w=>s.startsWith(w));
  const L=[]; nums.forEach(n=>{ const a=after(n); let v=null;
    if(n.kind==='length') v=n.v*n.f*100; else if(!n.kind&&starts(a,K.cm)) v=n.v; else if(!n.kind&&starts(a,K.mm)) v=n.v/10; else if(!n.kind&&!/^%/.test(a)) v=n.v;
    if(v==null) return; n.kind='used';
    const cs=Math.max(low.lastIndexOf(',',n.at),low.lastIndexOf(';',n.at),low.lastIndexOf(':',n.at))+1, prev=L.length?L[L.length-1].end:0;
    const tk=[]; for(const w of a.split(/\s+/)){ if(!w||/^[,;:]/.test(w)||(K.split||[]).includes(w)) break; tk.push(w); if(/[,;:]$/.test(w)||tk.length>=3) break; }
    const rl=t=>x.has(t,K.circ)?'C':x.has(t,K.rad)?'r':x.has(t,K.dia)?'d':x.has(t,K.high)?'h':null;
    const role=rl(tk.join(' '))||rl(low.slice(Math.max(cs,prev),n.at)); L.push({v,role,end:n.at+String(n.v).length}); });
  if(!L.length) return;
  const rOf=o=>o.role==='d'?o.v/2:o.role==='C'?o.v/(2*PI):o.v;
  const und=(k,v,o)=>exT(this,ex,k)+' = '+fmt(v)+' cm'+(o&&o.role==='d'?' ('+tx('und.d',{d:fmt(o.v)})+')':o&&o.role==='C'?' ('+tx('und.C',{C:fmt(o.v)})+')':'');
  if(ex.id==='box'){ const h=L.find(o=>o.role==='h'), rest=L.filter(o=>o!==h); if(rest[0]) setP('a',rest[0].v,und('la',rest[0].v)); if(rest[1]) setP('b',rest[1].v,und('lb',rest[1].v)); const hc=h||rest[2]; if(hc) setP('c',hc.v,und('lc',hc.v)); return; }
  const ro=L.find(o=>o.role&&o.role!=='h')||null, ho=L.find(o=>o.role==='h')||null, free=L.filter(o=>o!==ro&&o!==ho);
  const R=ro||free.shift(); if(R){ const rv=rOf(R); setP('a',rv,und('la',rv,R)); }
  if(ex.id==='ball') return;
  const Hh=ho||free.shift(); if(Hh) setP('b',Hh.v,und('lb',Hh.v)); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","cylindrical water tank, radius 60 cm, height 1.4 m: how many litres?","tank",{"a":60,"b":140}],
  ["en","ice-cream cone radius 3 cm, height 10 cm, with a scoop on top","cone",{"a":3,"b":10}],
  ["en","gift box 30 cm × 20 cm × 10 cm: how much wrapping paper?","box",{"a":30,"b":20,"c":10}],
  ["en","football of diameter 22 cm: volume and surface area","ball",{"a":11}],
  ["es","tanque de agua cilíndrico de 50 cm de radio y 120 cm de altura","tank",{"a":50,"b":120}],
  ["es","caja de regalo de 25 cm × 15 cm × 8 cm, papel para envolver","box",{"a":25,"b":15,"c":8}],
  ["hi","फ़ुटबॉल की त्रिज्या 11 सेमी, आयतन और पृष्ठीय क्षेत्रफल","ball",{"a":11}],
  ["hi","पानी की टंकी: त्रिज्या 70 सेमी, ऊँचाई 2 मीटर, आयतन","tank",{"a":70,"b":200}],
  ["te","ఐస్‌క్రీమ్ కోన్ వ్యాసార్ధం 3 సెం.మీ, ఎత్తు 12 సెం.మీ","cone",{"a":3,"b":12}],
  ["te","నీటి ట్యాంక్ వ్యాసార్ధం 50 సెం.మీ, ఎత్తు 1.2 మీటర్లు, ఘనపరిమాణం","tank",{"a":50,"b":120}],
  ["ta","பரிசுப் பெட்டி 25 செ.மீ × 20 செ.மீ × 8 செ.மீ, சுற்றும் காகிதம்","box",{"a":25,"b":20,"c":8}],
  ["ta","கால்பந்தின் ஆரம் 11 செ.மீ, கனஅளவு","ball",{"a":11}],
  ["kn","ನೀರಿನ ಟ್ಯಾಂಕ್ ತ್ರಿಜ್ಯ 50 ಸೆಂ.ಮೀ, ಎತ್ತರ 1.5 ಮೀಟರ್","tank",{"a":50,"b":150}],
  ["kn","ಐಸ್‌ಕ್ರೀಮ್ ಕೋನ್ ತ್ರಿಜ್ಯ 3.5 ಸೆಂ.ಮೀ, ಎತ್ತರ 12 ಸೆಂ.ಮೀ, ಘನಫಲ","cone",{"a":3.5,"b":12}],
  ["en","volume of a square pyramid model, base 10 cm, height 12 cm: one third of the square prism","pyramid",{"a":10,"b":12}],
  ["en","cross-section of a cone sliced 6 cm up, radius 5 cm, height 12 cm","slice",{"a":5,"b":12,"c":6}],
  ["en","cavalieri's principle with stacks of coins, radius 1.2 cm, height 4 cm","stack",{"a":1.2,"b":4}],
  ["es","volumen de una pirámide cuadrada de base 10 cm y altura 12 cm","pyramid",{"a":10,"b":12}],
  ["es","principio de cavalieri con pilas de monedas","stack",{}],
  ["hi","वर्ग पिरामिड का आयतन: आधार 10 सेमी, ऊँचाई 12 सेमी","pyramid",{"a":10,"b":12}],
  ["te","శంకువును ముక్కలు చేస్తే అడ్డుకోత: వ్యాసార్ధం 5 సెం.మీ, ఎత్తు 12 సెం.మీ","slice",{"a":5,"b":12}],
  ["ta","நாணயக் குவியல்கள்: கவாலியேரி கொள்கை","stack",{}],
  ["en","cavalieri: volume of a sphere from a hemisphere slice and a cylinder minus a cone, radius 6 cm, height 3 cm","sphere",{"a":6,"b":3}],
  ["es","cavalieri: volumen de la esfera, corte de la semiesfera y cilindro sin el cono, radio 6 cm, altura 3 cm","sphere",{"a":6,"b":3}],
  ["hi","कैवेलियरी: गोले का आयतन, अर्धगोले की काट और शंकु निकाला बेलन, त्रिज्या 6 सेमी, ऊँचाई 3 सेमी","sphere",{"a":6,"b":3}],
  ["te","కావలియేరి: గోళ ఘనపరిమాణం, అర్ధగోళ అడ్డుకోత, శంకువు తీసిన స్థూపం, వ్యాసార్ధం 6 సెం.మీ, ఎత్తు 3 సెం.మీ","sphere",{"a":6,"b":3}],
  ["ta","கவாலியேரி: கோளத்தின் கனஅளவு, அரைக்கோளக் குறுக்குவெட்டு, கூம்பு நீக்கிய உருளை, ஆரம் 6 செ.மீ, உயரம் 3 செ.மீ","sphere",{"a":6,"b":3}],
  ["kn","ಕ್ಯಾವಲಿಯೇರಿ: ಗೋಳದ ಘನಫಲ, ಅರ್ಧಗೋಳದ ಅಡ್ಡಛೇದ, ಶಂಕು ತೆಗೆದ ಸಿಲಿಂಡರ್, ತ್ರಿಜ್ಯ 6 ಸೆಂ.ಮೀ, ಎತ್ತರ 3 ಸೆಂ.ಮೀ","sphere",{"a":6,"b":3}],
  ["kn","ಚೌಕ ಪಿರಮಿಡ್‌ನ ಘನಫಲ: ಪಾದ 10 ಸೆಂ.ಮೀ, ಎತ್ತರ 12 ಸೆಂ.ಮೀ","pyramid",{"a":10,"b":12}]
],
// every string, by language; keys are written without the "volume." prefix
i18n:{
 en:{
   "sw.pi":"π (pi, about 3.14: how many diameters fit round a circle)","sw.idea":"<b>Volume</b> counts the little 1 cm cubes a solid holds (cm³); <b>surface area</b> counts the 1 cm squares that cover its outside (cm²).","sw.pyr1":"A pyramid model has a square base {a} cm on each side and is {b} cm tall.","sw.pyr2":"A pyramid holds exactly <b>one third</b> of a box (prism) with the same base and height: three pyramids of sand fill the box.","sw.pyr3":"Box: {a} × {a} × {b} {e1} {P} cm³. Pyramid: {P} ÷ 3 {e2} <b>{V} cm³</b> (cubic centimetres).","sw.pyrTry":"Try it: double the height and watch the volume double; double the base side and it grows 4 times.","sw.sl1":"An ice-cream cone (radius {a} cm, height {b} cm) is sliced flat at {z} cm up from its wide end.","sw.sl2":"Every flat slice of a cone is a <b>circle</b>; it gets smaller toward the tip. A slice straight down through the tip is a triangle.","sw.slTip":"At the very tip the slice shrinks to a single point: radius 0.","sw.sl3":"Here the circle has radius {rs} cm, so its area is {pi} × {rs} × {rs} ≈ <b>{A} cm²</b>.","sw.slTry":"Try it: move the slice height up and watch the circle shrink to a point at the tip.","sw.st1":"A stack of coins, radius {a} cm, is {b} cm tall. Now lean the stack over.","sw.cav":"<b>Cavalieri's idea</b>: if two solids have equal slices at every height, they hold the same volume.","sw.st2":"Leaning does not change any coin.","sw.st3":"So the volume stays {pi} × {a} × {a} × {b} ≈ <b>{V} cm³</b>, leaning or not.","sw.stTry":"Try it: change the lean slider: the stack slants, but the volume number stays the same.","sw.sp1":"Compare half a ball (radius {a} cm) with a can (same radius and height) that has a cone scooped out. Slice both at {h} cm up.","sw.sp3":"Both slices have area {A} cm² (π × ({a} × {a} − {h} × {h}), with π about 3.14). Equal at every height, so half a ball = can − cone ≈ <b>{V} cm³</b>.","sw.spTry":"Try it: move the slice height: the two gold areas always match.","sw.tank1":"A round water tank (a cylinder) has radius {a} cm (centre to edge) and height {b} cm.","sw.tank2":"Floor area × height: {pi} × {a} × {a} × {b} ≈ <b>{V} cm³</b>. 1,000 cm³ is 1 litre, so it holds about {L} litres.","sw.tank3":"Plastic to make it (sides, top and bottom): about {T} cm².","sw.cone1":"An ice-cream cone has radius {a} cm and height {b} cm, with a half-ball scoop on top.","sw.cone2":"Cone: {pi} × {a} × {a} × {b} ÷ 3 ≈ {Vc} cm³. Scoop (half a ball): ≈ {Vh} cm³.","sw.cone3":"Total ice cream: {Vc} + {Vh} ≈ <b>{V} cm³</b>. The wafer is about {C} cm².","sw.box1":"A gift box is {a} cm long, {b} cm wide and {c} cm high.","sw.box2":"Volume: {a} × {b} × {c} = <b>{V} cm³</b>.","sw.box3":"Wrapping paper covers 6 faces in 3 matching pairs: 2 × ({a} × {b} + {b} × {c} + {c} × {a}) = <b>{T} cm²</b>, plus a little for overlaps.","sw.ball1":"A football is a ball (sphere) with radius {a} cm.","sw.ball2":"Air inside: 4 ÷ 3 × {pi} × {a} × {a} × {a} ≈ <b>{V} cm³</b>.","sw.ball3":"Leather outside: 4 × π × {a} × {a} ≈ <b>{T} cm²</b>, the area of 4 circles of that radius.","sw.tryBox":"Try it: double one side and watch the volume double.","sw.tryR":"Try it: double the radius and watch the volume grow much faster than the radius.",
  "ex.sphere":"🌐 Sphere volume by Cavalieri (hemisphere vs cylinder − cone)",
  "sphere.la":"sphere radius",
  "sphere.lb":"slice height",
  "sphere.lc":"not used",
  "v.hs":"hemisphere slice radius",
  "v.A1":"hemisphere slice",
  "v.A2":"ring (cylinder − cone)",
  "v.Vhs":"hemisphere",
  "t1.sphere":"Slice both solids at height h = {h} cm (r = {a} cm). The hemisphere slice is a disc of radius √(r² − h²) = {rs} cm, area π(r² − h²) = {As} cm². The cylinder-minus-cone slice is a ring: πr² − πh² = {As} cm², the same.",
  "t2.sphere":"The cone inside the cylinder has its tip at the bottom, so at height h its radius is h: that is why the ring is πr² − πh².",
  "t3.sphere":"Equal slices at every height, so by Cavalieri's principle the volumes are equal: hemisphere = πr³ − ⅓πr³ = ⅔πr³ = {V} cm³, and the whole sphere is ⁴⁄₃πr³.",
  "c.hemi":"hemisphere",
  "c.ring":"cylinder − cone",
  "c.equal":"equal areas",
  "q1.sphere":"On the board: r = {r} cm, slice at height h = {h} cm. Find the area of the hemisphere slice and of the ring in the cylinder with the cone removed.",
  "s.sphere":"Hemisphere slice: radius² = r² − h² (Pythagoras), area π(r² − h²)",
  "a.sphere":"both are {A} cm²",
  "g1":"Cavalieri's principle: solids whose slices have equal areas at every height have equal volumes. Slice a hemisphere of radius r at height h: the slice is π(r² − h²). Slice a cylinder (radius r, height r) with a cone scooped out: the ring is πr² − πh², the same! So hemisphere = cylinder − cone = πr³ − ⅓πr³ = ⅔πr³, and a sphere is 4/3 πr³.","qc":"A hemisphere and a cylinder-minus-cone both have radius {r} cm and height {r} cm. Find the area of each slice at height {h} cm, and use Cavalieri's principle to find the hemisphere's volume.","sc1":"Equal slices at every height → equal volumes (Cavalieri)",
  "name":"Volume & Surface Area",
  "fsub":"cylinder πr²h · cone ⅓πr²h · cuboid l × b × h · sphere ⁴⁄₃πr³;  surface: cylinder 2πr(r + h), cone πrl, cuboid 2(lb + bh + hl), sphere 4πr²",
  "idea":"Volume counts the unit cubes a solid holds (cm³); surface area counts the unit squares that cover it (cm²).",
  "p.a":"a: radius (or length of the box)","p.b":"b: height (or width of the box)","p.c":"c: height of the box",
  "ex.tank":"🛢️ Water tank","ex.cone":"🍦 Ice-cream cone","ex.box":"🎁 Gift box wrapping","ex.ball":"⚽ Football",
  "tank.la":"radius","tank.lb":"height","tank.lc":"—",
  "cone.la":"radius","cone.lb":"height of the cone","cone.lc":"—",
  "box.la":"length","box.lb":"width","box.lc":"height",
  "ball.la":"radius","ball.lb":"—","ball.lc":"—",
  "v.V":"volume V","v.litre":"capacity","v.C":"curved surface","v.T":"total surface","v.l":"slant height","v.Vc":"cone","v.Vh":"scoop (hemisphere)","v.Vt":"total ice cream","v.d":"diameter","v.S":"surface area",
  "t1.tank":"V = πr²h = π × {a}² × {b} = {V} cm³ = {L} litres ({m3} m³).",
  "t1.cone":"Cone: ⅓πr²h = {Vc} cm³; scoop (hemisphere): ⅔πr³ = {Vh} cm³; total {V} cm³ of ice cream.",
  "t1.box":"V = l × b × h = {a} × {b} × {c} = {V} cm³.",
  "t1.ball":"V = ⁴⁄₃πr³ = ⁴⁄₃ × π × {a}³ = {V} cm³ of air.",
  "t2.tank":"Curved side 2πrh = {C} cm²; with the top and bottom, the total surface 2πr(r + h) = {T} cm² of plastic.",
  "t2.cone":"Slant height l = √(r² + h²) = {l} cm. The wafer is the curved surface: πrl = {C} cm².",
  "t2.box":"Wrapping paper = total surface 2(lb + bh + hl) = {T} cm², plus a little extra for the overlaps.",
  "t2.ball":"Surface 4πr² = {T} cm²: exactly the area of 4 circles with the same radius.",
  "t3.tank":"Ask: double the radius and keep the height: how many times more water? (4 times, because r is squared.)",
  "t3.cone":"Ask: a cylinder with the same r and h is filled by how many of these cones? (3.)",
  "t3.box":"Ask: would a cube with the same volume need more paper or less? (Less: a cube has the least surface for its volume.)",
  "t3.ball":"Ask: double the radius: how many times the leather, and how many times the air? (4 times and 8 times.)",
  "t4.tank":"1000 cm³ = 1 litre and 1 m³ = 1000 litres: this tank holds {L} litres.",
  "t4.cone":"1 cm³ = 1 mL, so this cone holds about {V} mL of ice cream.",
  "t4.box":"Volume uses cubic units (cm³) and surface uses square units (cm²): doubling every side multiplies the paper by 4 and the space inside by 8.",
  "t4.ball":"A size-5 football has a circumference of about 68–70 cm, so its radius is about 11 cm.",
  "q1.tank":"On the board: a cylindrical tank has radius {a} cm and height {b} cm. How many litres of water does it hold?",
  "q1.cone":"On the board: an ice-cream cone has radius {a} cm and height {b} cm, with a hemisphere of ice cream of the same radius on top. Find the total volume of ice cream.",
  "q1.box":"On the board: a gift box is {a} cm × {b} cm × {c} cm. Find its volume and the wrapping paper needed to cover it.",
  "q1.ball":"On the board: a football has a radius of {a} cm. Find its volume and its surface area.",
  "s.litre":"{V} cm³ ÷ 1000 = {L} litres","a.litre":"{L} litres",
  "q2":"A cuboid water tank is {l} m long, {b} m wide and {h} m deep. How many litres does it hold?","s2":"1 m³ = 1000 litres: {V} × 1000 = {L} litres",
  "q3":"A cylindrical pillar has radius {r} cm and height {h} cm. Find the area of its curved surface to be painted (π = 22/7).",
  "q4":"A cone has radius {r} cm and height {h} cm. Find its volume (π = 22/7).",
  "und.d":"diameter {d} cm","und.C":"circumference {C} cm",
  "c.holds":"holds {L} litres","c.cone":"cone {v} cm³","c.scoop":"scoop {v} cm³","c.total":"total {v} cm³","c.paper":"paper {A} cm²","c.air":"air inside {V} cm³",
  "ex.pyramid":"🔺 Pyramid model: ⅓ of the prism",
  "ex.slice":"🍦 Slicing a cone: cross-sections",
  "ex.stack":"🪙 Coin stacks: Cavalieri's principle",
  "pyramid.la":"base side",
  "pyramid.lb":"height",
  "pyramid.lc":"—",
  "slice.la":"radius",
  "slice.lb":"height",
  "slice.lc":"slice height",
  "stack.la":"coin radius",
  "stack.lb":"stack height",
  "stack.lc":"lean",
  "v.prism":"prism on the same base",
  "v.z":"slice height z",
  "v.rs":"radius of the slice",
  "v.As":"area of the slice",
  "c.pours":"{n} of 3 pyramids poured",
  "c.third":"prism a²h = {P} cm³ → pyramid = ⅓",
  "c.section":"cross-section: a circle",
  "c.straight":"straight stack",
  "c.lean":"leaning stack",
  "c.cav":"same slices → same volume",
  "t1.pyramid":"A pyramid on a {a} cm square base, {h} cm high, holds ⅓ of the prism on the same base: V = ⅓ × {a}² × {h} = {V} cm³. Three pyramids of sand fill the prism.",
  "t1.slice":"Slice the cone at height {z} cm: every horizontal slice is a circle, here of radius {rs} cm and area {As} cm². A vertical slice through the tip is a triangle.",
  "t1.stack":"Lean the stack of coins: every coin keeps the same area, so the volume stays πr²h = {V} cm³.",
  "t5":"Cavalieri's principle: if two solids have equal cross-section areas at every height, they have equal volumes. That is why a slanted cylinder has V = πr²h.",
  "t6":"Solids of revolution: spin a rectangle about one side → a cylinder; a right triangle about a leg → a cone; a semicircle about its diameter → a sphere.",
  "t7":"Slices of a cube can be squares, rectangles, triangles, even hexagons; slices of a pyramid parallel to the base are smaller squares.",
  "q1.pyramid":"On the board: a square pyramid has base side {a} cm and height {h} cm. Find its volume.",
  "q1.slice":"On the board: a cone has radius {r} cm and height {h} cm. It is sliced parallel to the base at height {z} cm. Find the area of the slice.",
  "s.slice":"Similar triangles: the radius shrinks in proportion to the height left",
  "q1.stack":"On the board: a stack of coins of radius {r} cm is {h} cm tall and leans. What is its volume?",
  "s.cav":"Each coin is the same circle: Cavalieri's principle",
  "q5":"A square pyramid has base side {a} cm and height {h} cm. Find its volume.",
  "q6":"A toy is a cone (radius {r} cm, height {h} cm) on a hemisphere of the same radius. Find its total surface area.",
  "q7":"A can must hold {V} cm³ using the least metal. Find its radius and height.",
  "s7":"Least surface area for a cylinder happens when h = 2r"
 },
 es:{
   "sw.pi":"π (pi, unos 3,14: cuántos diámetros caben alrededor de un círculo)","sw.idea":"El <b>volumen</b> cuenta los cubitos de 1 cm que caben en un sólido (cm³); el <b>área superficial</b> cuenta los cuadraditos de 1 cm que cubren su exterior (cm²).","sw.pyr1":"Una maqueta de pirámide tiene una base cuadrada de {a} cm de lado y {b} cm de altura.","sw.pyr2":"Una pirámide contiene exactamente <b>un tercio</b> de una caja (prisma) con la misma base y altura: tres pirámides de arena llenan la caja.","sw.pyr3":"Caja: {a} × {a} × {b} {e1} {P} cm³. Pirámide: {P} ÷ 3 {e2} <b>{V} cm³</b> (centímetros cúbicos).","sw.pyrTry":"Pruébalo: duplica la altura y mira cómo se duplica el volumen; duplica el lado de la base y crece 4 veces.","sw.sl1":"Un cono de helado (radio {a} cm, altura {b} cm) se corta en plano a {z} cm de su extremo ancho.","sw.sl2":"Cada corte plano de un cono es un <b>círculo</b>; se hace más pequeño hacia la punta. Un corte vertical por la punta es un triángulo.","sw.slTip":"Justo en la punta el corte se reduce a un solo punto: radio 0.","sw.sl3":"Aquí el círculo tiene radio {rs} cm, así que su área es {pi} × {rs} × {rs} ≈ <b>{A} cm²</b>.","sw.slTry":"Pruébalo: sube la altura del corte y mira cómo el círculo se reduce a un punto en la punta.","sw.st1":"Una pila de monedas de radio {a} cm mide {b} cm de alto. Ahora inclina la pila.","sw.cav":"<b>La idea de Cavalieri</b>: si dos sólidos tienen cortes iguales a cada altura, contienen el mismo volumen.","sw.st2":"Inclinar no cambia ninguna moneda.","sw.st3":"Así que el volumen sigue siendo {pi} × {a} × {a} × {b} ≈ <b>{V} cm³</b>, inclinada o no.","sw.stTry":"Pruébalo: cambia el control de inclinación: la pila se inclina, pero el número del volumen no cambia.","sw.sp1":"Compara media bola (radio {a} cm) con una lata (mismo radio y altura) a la que se le quitó un cono. Corta las dos a {h} cm de altura.","sw.sp3":"Los dos cortes tienen área {A} cm² (π × ({a} × {a} − {h} × {h}), con π unos 3,14). Son iguales a cada altura, así que media bola = lata − cono ≈ <b>{V} cm³</b>.","sw.spTry":"Pruébalo: mueve la altura del corte: las dos áreas doradas siempre coinciden.","sw.tank1":"Un tanque de agua redondo (un cilindro) tiene radio {a} cm (del centro al borde) y altura {b} cm.","sw.tank2":"Área del piso × altura: {pi} × {a} × {a} × {b} ≈ <b>{V} cm³</b>. 1000 cm³ son 1 litro, así que contiene unos {L} litros.","sw.tank3":"Plástico para hacerlo (lados, tapa y fondo): unos {T} cm².","sw.cone1":"Un cono de helado tiene radio {a} cm y altura {b} cm, con una bola de media esfera encima.","sw.cone2":"Cono: {pi} × {a} × {a} × {b} ÷ 3 ≈ {Vc} cm³. Bola (media esfera): ≈ {Vh} cm³.","sw.cone3":"Helado total: {Vc} + {Vh} ≈ <b>{V} cm³</b>. El barquillo mide unos {C} cm².","sw.box1":"Una caja de regalo mide {a} cm de largo, {b} cm de ancho y {c} cm de alto.","sw.box2":"Volumen: {a} × {b} × {c} = <b>{V} cm³</b>.","sw.box3":"El papel de regalo cubre 6 caras en 3 pares iguales: 2 × ({a} × {b} + {b} × {c} + {c} × {a}) = <b>{T} cm²</b>, más un poco para los solapes.","sw.ball1":"Un balón de fútbol es una bola (esfera) de radio {a} cm.","sw.ball2":"Aire dentro: 4 ÷ 3 × {pi} × {a} × {a} × {a} ≈ <b>{V} cm³</b>.","sw.ball3":"Cuero por fuera: 4 × π × {a} × {a} ≈ <b>{T} cm²</b>, el área de 4 círculos de ese radio.","sw.tryBox":"Pruébalo: duplica un lado y mira cómo se duplica el volumen.","sw.tryR":"Pruébalo: duplica el radio y mira cómo el volumen crece mucho más rápido que el radio.",
  "ex.sphere":"🌐 Volumen de la esfera por Cavalieri (semiesfera y cilindro − cono)",
  "sphere.la":"radio de la esfera",
  "sphere.lb":"altura del corte",
  "sphere.lc":"no se usa",
  "v.hs":"radio del corte de la semiesfera",
  "v.A1":"corte de la semiesfera",
  "v.A2":"anillo (cilindro − cono)",
  "v.Vhs":"semiesfera",
  "t1.sphere":"Corta los dos sólidos a la altura h = {h} cm (r = {a} cm). El corte de la semiesfera es un círculo de radio √(r² − h²) = {rs} cm, de área π(r² − h²) = {As} cm². El corte del cilindro sin el cono es un anillo: πr² − πh² = {As} cm², igual.",
  "t2.sphere":"El cono dentro del cilindro tiene el vértice abajo, así que a la altura h su radio es h: por eso el anillo mide πr² − πh².",
  "t3.sphere":"Cortes iguales a cada altura, así que por el principio de Cavalieri los volúmenes son iguales: semiesfera = πr³ − ⅓πr³ = ⅔πr³ = {V} cm³, y la esfera entera es ⁴⁄₃πr³.",
  "c.hemi":"semiesfera",
  "c.ring":"cilindro − cono",
  "c.equal":"áreas iguales",
  "q1.sphere":"En la pizarra: r = {r} cm, corte a la altura h = {h} cm. Halla el área del corte de la semiesfera y la del anillo del cilindro sin el cono.",
  "s.sphere":"Corte de la semiesfera: radio² = r² − h² (Pitágoras), área π(r² − h²)",
  "a.sphere":"las dos miden {A} cm²",
  "g1":"Principio de Cavalieri: los sólidos cuyas secciones tienen áreas iguales a cada altura tienen volúmenes iguales. Corta una semiesfera de radio r a la altura h: la sección es π(r² − h²). Corta un cilindro (radio r, altura r) al que se le quitó un cono: el anillo es πr² − πh², ¡lo mismo! Así, semiesfera = cilindro − cono = πr³ − ⅓πr³ = ⅔πr³, y una esfera es 4/3 πr³.","qc":"Una semiesfera y un cilindro sin cono tienen radio {r} cm y altura {r} cm. Halla el área de cada sección a la altura {h} cm y usa el principio de Cavalieri para hallar el volumen de la semiesfera.","sc1":"Secciones iguales a cada altura → volúmenes iguales (Cavalieri)",
  "name":"Volumen y área superficial",
  "fsub":"cilindro πr²h · cono ⅓πr²h · prisma rectangular l × b × h · esfera ⁴⁄₃πr³;  área: cilindro 2πr(r + h), cono πrl, prisma 2(lb + bh + hl), esfera 4πr²",
  "idea":"El volumen cuenta los cubos unidad que caben en un sólido (cm³); el área superficial cuenta los cuadrados unidad que lo cubren (cm²).",
  "p.a":"a: radio (o largo de la caja)","p.b":"b: altura (o ancho de la caja)","p.c":"c: altura de la caja",
  "ex.tank":"🛢️ Tanque de agua","ex.cone":"🍦 Cono de helado","ex.box":"🎁 Envolver una caja de regalo","ex.ball":"⚽ Balón de fútbol",
  "tank.la":"radio","tank.lb":"altura","tank.lc":"—",
  "cone.la":"radio","cone.lb":"altura del cono","cone.lc":"—",
  "box.la":"largo","box.lb":"ancho","box.lc":"alto",
  "ball.la":"radio","ball.lb":"—","ball.lc":"—",
  "v.V":"volumen V","v.litre":"capacidad","v.C":"área lateral","v.T":"área total","v.l":"generatriz","v.Vc":"cono","v.Vh":"bola (semiesfera)","v.Vt":"helado total","v.d":"diámetro","v.S":"área superficial",
  "t1.tank":"V = πr²h = π × {a}² × {b} = {V} cm³ = {L} litros ({m3} m³).",
  "t1.cone":"Cono: ⅓πr²h = {Vc} cm³; bola (semiesfera): ⅔πr³ = {Vh} cm³; en total {V} cm³ de helado.",
  "t1.box":"V = l × b × h = {a} × {b} × {c} = {V} cm³.",
  "t1.ball":"V = ⁴⁄₃πr³ = ⁴⁄₃ × π × {a}³ = {V} cm³ de aire.",
  "t2.tank":"Lado curvo 2πrh = {C} cm²; con la tapa y el fondo, el área total 2πr(r + h) = {T} cm² de plástico.",
  "t2.cone":"Generatriz l = √(r² + h²) = {l} cm. El barquillo es el área lateral: πrl = {C} cm².",
  "t2.box":"Papel de regalo = área total 2(lb + bh + hl) = {T} cm², más un poco para los traslapes.",
  "t2.ball":"Área 4πr² = {T} cm²: exactamente el área de 4 círculos del mismo radio.",
  "t3.tank":"Pregunta: si se duplica el radio y se mantiene la altura, ¿cuántas veces más agua cabe? (4 veces, porque r va al cuadrado.)",
  "t3.cone":"Pregunta: ¿cuántos de estos conos llenan un cilindro con el mismo r y h? (3.)",
  "t3.box":"Pregunta: un cubo con el mismo volumen, ¿necesita más o menos papel? (Menos: el cubo tiene la menor área para su volumen.)",
  "t3.ball":"Pregunta: si se duplica el radio, ¿cuántas veces más cuero y cuántas veces más aire? (4 y 8 veces.)",
  "t4.tank":"1000 cm³ = 1 litro y 1 m³ = 1000 litros: este tanque guarda {L} litros.",
  "t4.cone":"1 cm³ = 1 mL, así que este cono lleva unos {V} mL de helado.",
  "t4.box":"El volumen usa unidades cúbicas (cm³) y el área, cuadradas (cm²): al duplicar cada lado, el papel se multiplica por 4 y el espacio interior por 8.",
  "t4.ball":"Un balón talla 5 tiene una circunferencia de unos 68–70 cm, así que su radio es de unos 11 cm.",
  "q1.tank":"En la pizarra: un tanque cilíndrico tiene {a} cm de radio y {b} cm de altura. ¿Cuántos litros de agua caben?",
  "q1.cone":"En la pizarra: un cono de helado tiene {a} cm de radio y {b} cm de altura, con una semiesfera de helado del mismo radio encima. Halla el volumen total de helado.",
  "q1.box":"En la pizarra: una caja de regalo mide {a} cm × {b} cm × {c} cm. Halla su volumen y el papel necesario para envolverla.",
  "q1.ball":"En la pizarra: un balón tiene {a} cm de radio. Halla su volumen y su área superficial.",
  "s.litre":"{V} cm³ ÷ 1000 = {L} litros","a.litre":"{L} litros",
  "q2":"Un tanque de agua con forma de prisma mide {l} m de largo, {b} m de ancho y {h} m de profundidad. ¿Cuántos litros caben?","s2":"1 m³ = 1000 litros: {V} × 1000 = {L} litros",
  "q3":"Una columna cilíndrica tiene {r} cm de radio y {h} cm de altura. Halla el área lateral que hay que pintar (π = 22/7).",
  "q4":"Un cono tiene {r} cm de radio y {h} cm de altura. Halla su volumen (π = 22/7).",
  "und.d":"diámetro {d} cm","und.C":"circunferencia {C} cm",
  "c.holds":"caben {L} litros","c.cone":"cono {v} cm³","c.scoop":"bola {v} cm³","c.total":"total {v} cm³","c.paper":"papel {A} cm²","c.air":"aire {V} cm³",
  "ex.pyramid":"🔺 Maqueta de pirámide: ⅓ del prisma",
  "ex.slice":"🍦 Cortar un cono: secciones",
  "ex.stack":"🪙 Pilas de monedas: principio de Cavalieri",
  "pyramid.la":"lado de la base",
  "pyramid.lb":"altura",
  "pyramid.lc":"—",
  "slice.la":"radio",
  "slice.lb":"altura",
  "slice.lc":"altura del corte",
  "stack.la":"radio de la moneda",
  "stack.lb":"altura de la pila",
  "stack.lc":"inclinación",
  "v.prism":"prisma de la misma base",
  "v.z":"altura del corte z",
  "v.rs":"radio del corte",
  "v.As":"área del corte",
  "c.pours":"{n} de 3 pirámides vertidas",
  "c.third":"prisma a²h = {P} cm³ → pirámide = ⅓",
  "c.section":"sección: un círculo",
  "c.straight":"pila recta",
  "c.lean":"pila inclinada",
  "c.cav":"mismas secciones → mismo volumen",
  "t1.pyramid":"Una pirámide de base cuadrada de {a} cm y {h} cm de altura contiene ⅓ del prisma de la misma base: V = ⅓ × {a}² × {h} = {V} cm³. Tres pirámides de arena llenan el prisma.",
  "t1.slice":"Corta el cono a {z} cm de altura: cada corte horizontal es un círculo, aquí de radio {rs} cm y área {As} cm². Un corte vertical por el vértice es un triángulo.",
  "t1.stack":"Inclina la pila de monedas: cada moneda conserva su área, así que el volumen sigue siendo πr²h = {V} cm³.",
  "t5":"Principio de Cavalieri: si dos sólidos tienen secciones de igual área a cada altura, tienen el mismo volumen. Por eso un cilindro inclinado tiene V = πr²h.",
  "t6":"Sólidos de revolución: gira un rectángulo sobre un lado → cilindro; un triángulo rectángulo sobre un cateto → cono; un semicírculo sobre su diámetro → esfera.",
  "t7":"Las secciones de un cubo pueden ser cuadrados, rectángulos, triángulos e incluso hexágonos; las de una pirámide paralelas a la base son cuadrados más pequeños.",
  "q1.pyramid":"En la pizarra: una pirámide cuadrada tiene lado de base {a} cm y altura {h} cm. Halla su volumen.",
  "q1.slice":"En la pizarra: un cono tiene radio {r} cm y altura {h} cm. Se corta paralelo a la base a {z} cm de altura. Halla el área del corte.",
  "s.slice":"Triángulos semejantes: el radio disminuye en proporción a la altura que queda",
  "q1.stack":"En la pizarra: una pila de monedas de radio {r} cm mide {h} cm y está inclinada. ¿Cuál es su volumen?",
  "s.cav":"Cada moneda es el mismo círculo: principio de Cavalieri",
  "q5":"Una pirámide cuadrada tiene lado de base {a} cm y altura {h} cm. Halla su volumen.",
  "q6":"Un juguete es un cono (radio {r} cm, altura {h} cm) sobre una semiesfera del mismo radio. Halla su área total.",
  "q7":"Una lata debe contener {V} cm³ con el mínimo de metal. Halla su radio y su altura.",
  "s7":"Un cilindro tiene área mínima cuando h = 2r"
 },
 hi:{
   "sw.pi":"π (पाई, लगभग 3.14: वृत्त के चारों ओर कितने व्यास समाते हैं)","sw.idea":"<b>आयतन</b> उन छोटे 1 cm घनों को गिनता है जो किसी ठोस में समाते हैं (cm³); <b>पृष्ठीय क्षेत्रफल</b> उन 1 cm वर्गों को गिनता है जो उसके बाहर को ढकते हैं (cm²)।","sw.pyr1":"एक पिरामिड मॉडल का आधार वर्गाकार है जिसकी हर भुजा {a} cm है, और वह {b} cm ऊँचा है।","sw.pyr2":"पिरामिड में ठीक <b>एक-तिहाई</b> आता है उस डिब्बे (प्रिज़्म) का जिसका आधार और ऊँचाई वही हो: रेत के तीन पिरामिड डिब्बे को भर देते हैं।","sw.pyr3":"डिब्बा: {a} × {a} × {b} {e1} {P} cm³। पिरामिड: {P} ÷ 3 {e2} <b>{V} cm³</b> (घन सेंटीमीटर)।","sw.pyrTry":"करके देखिए: ऊँचाई दोगुनी कीजिए और आयतन दोगुना होते देखिए; आधार की भुजा दोगुनी कीजिए तो यह 4 गुना बढ़ता है।","sw.sl1":"एक आइसक्रीम कोन (त्रिज्या {a} cm, ऊँचाई {b} cm) को चौड़े सिरे से {z} cm ऊपर सपाट काटा गया है।","sw.sl2":"शंकु का हर सपाट टुकड़ा एक <b>वृत्त</b> होता है; नोक की ओर यह छोटा होता जाता है। नोक से सीधा नीचे का काट एक त्रिभुज होता है।","sw.slTip":"ठीक नोक पर काट सिकुड़कर एक बिंदु बन जाता है: त्रिज्या 0।","sw.sl3":"यहाँ वृत्त की त्रिज्या {rs} cm है, इसलिए उसका क्षेत्रफल {pi} × {rs} × {rs} ≈ <b>{A} cm²</b> है।","sw.slTry":"करके देखिए: काट की ऊँचाई बढ़ाइए और नोक पर वृत्त को एक बिंदु तक सिकुड़ते देखिए।","sw.st1":"सिक्कों का एक ढेर, त्रिज्या {a} cm, {b} cm ऊँचा है। अब ढेर को तिरछा कीजिए।","sw.cav":"<b>कावालिएरी का विचार</b>: अगर दो ठोसों के हर ऊँचाई पर टुकड़े बराबर हों, तो उनका आयतन बराबर होता है।","sw.st2":"तिरछा करने से कोई सिक्का नहीं बदलता।","sw.st3":"इसलिए आयतन {pi} × {a} × {a} × {b} ≈ <b>{V} cm³</b> ही रहता है, तिरछा हो या नहीं।","sw.stTry":"करके देखिए: झुकाव वाला स्लाइडर बदलिए: ढेर तिरछा होता है, पर आयतन की संख्या वही रहती है।","sw.sp1":"आधी गेंद (त्रिज्या {a} cm) की तुलना एक डिब्बे से कीजिए (वही त्रिज्या और ऊँचाई) जिसमें से एक शंकु निकाला गया है। दोनों को {h} cm ऊपर काटिए।","sw.sp3":"दोनों टुकड़ों का क्षेत्रफल {A} cm² है (π × ({a} × {a} − {h} × {h}), π लगभग 3.14)। हर ऊँचाई पर बराबर, इसलिए आधी गेंद = डिब्बा − शंकु ≈ <b>{V} cm³</b>।","sw.spTry":"करके देखिए: काट की ऊँचाई खिसकाइए: दोनों सुनहरे क्षेत्रफल हमेशा बराबर रहते हैं।","sw.tank1":"एक गोल पानी की टंकी (बेलन) की त्रिज्या {a} cm (केंद्र से किनारे तक) और ऊँचाई {b} cm है।","sw.tank2":"तल का क्षेत्रफल × ऊँचाई: {pi} × {a} × {a} × {b} ≈ <b>{V} cm³</b>। 1000 cm³ = 1 लीटर, इसलिए इसमें लगभग {L} लीटर आता है।","sw.tank3":"इसे बनाने का प्लास्टिक (किनारे, ऊपर और नीचे): लगभग {T} cm²।","sw.cone1":"एक आइसक्रीम कोन की त्रिज्या {a} cm और ऊँचाई {b} cm है, और ऊपर आधी गेंद जैसा स्कूप है।","sw.cone2":"शंकु: {pi} × {a} × {a} × {b} ÷ 3 ≈ {Vc} cm³। स्कूप (आधी गेंद): ≈ {Vh} cm³।","sw.cone3":"कुल आइसक्रीम: {Vc} + {Vh} ≈ <b>{V} cm³</b>। वेफ़र लगभग {C} cm² है।","sw.box1":"एक उपहार का डिब्बा {a} cm लंबा, {b} cm चौड़ा और {c} cm ऊँचा है।","sw.box2":"आयतन: {a} × {b} × {c} = <b>{V} cm³</b>।","sw.box3":"लपेटने का कागज़ 6 फलकों को 3 मिलते-जुलते जोड़ों में ढकता है: 2 × ({a} × {b} + {b} × {c} + {c} × {a}) = <b>{T} cm²</b>, और थोड़ा जोड़ों के लिए।","sw.ball1":"फ़ुटबॉल {a} cm त्रिज्या वाली एक गेंद (गोला) है।","sw.ball2":"अंदर की हवा: 4 ÷ 3 × {pi} × {a} × {a} × {a} ≈ <b>{V} cm³</b>।","sw.ball3":"बाहर का चमड़ा: 4 × π × {a} × {a} ≈ <b>{T} cm²</b>, उसी त्रिज्या के 4 वृत्तों का क्षेत्रफल।","sw.tryBox":"करके देखिए: एक भुजा दोगुनी कीजिए और आयतन दोगुना होते देखिए।","sw.tryR":"करके देखिए: त्रिज्या दोगुनी कीजिए और आयतन को त्रिज्या से कहीं तेज़ बढ़ते देखिए।",
  "ex.sphere":"🌐 कैवेलियरी से गोले का आयतन (अर्धगोला और बेलन − शंकु)",
  "sphere.la":"गोले की त्रिज्या",
  "sphere.lb":"काट की ऊँचाई",
  "sphere.lc":"उपयोग नहीं",
  "v.hs":"अर्धगोले की काट की त्रिज्या",
  "v.A1":"अर्धगोले की काट",
  "v.A2":"वलय (बेलन − शंकु)",
  "v.Vhs":"अर्धगोला",
  "t1.sphere":"दोनों ठोसों को ऊँचाई h = {h} cm पर काटिए (r = {a} cm)। अर्धगोले की काट त्रिज्या √(r² − h²) = {rs} cm की चकती है, क्षेत्रफल π(r² − h²) = {As} cm²। शंकु निकाले हुए बेलन की काट एक वलय है: πr² − πh² = {As} cm², उतना ही।",
  "t2.sphere":"बेलन के अंदर शंकु का शीर्ष नीचे है, इसलिए ऊँचाई h पर उसकी त्रिज्या h है: इसीलिए वलय πr² − πh² है।",
  "t3.sphere":"हर ऊँचाई पर काटें बराबर हैं, इसलिए कैवेलियरी सिद्धांत से आयतन बराबर हैं: अर्धगोला = πr³ − ⅓πr³ = ⅔πr³ = {V} cm³, और पूरा गोला ⁴⁄₃πr³।",
  "c.hemi":"अर्धगोला",
  "c.ring":"बेलन − शंकु",
  "c.equal":"क्षेत्रफल बराबर",
  "q1.sphere":"बोर्ड पर: r = {r} cm, ऊँचाई h = {h} cm पर काट। अर्धगोले की काट और शंकु निकाले हुए बेलन के वलय का क्षेत्रफल ज्ञात कीजिए।",
  "s.sphere":"अर्धगोले की काट: त्रिज्या² = r² − h² (पाइथागोरस), क्षेत्रफल π(r² − h²)",
  "a.sphere":"दोनों {A} cm²",
  "g1":"कैवेलियरी सिद्धांत: जिन ठोसों के हर ऊँचाई पर काट के क्षेत्रफल बराबर हों, उनके आयतन बराबर होते हैं। त्रिज्या r के अर्धगोले को ऊँचाई h पर काटें: काट π(r² − h²) है। बेलन (त्रिज्या r, ऊँचाई r) में से शंकु निकालकर काटें: वलय πr² − πh² है, वही! अतः अर्धगोला = बेलन − शंकु = πr³ − ⅓πr³ = ⅔πr³, और गोला 4/3 πr³।","qc":"एक अर्धगोला और शंकु-रहित बेलन दोनों की त्रिज्या {r} cm और ऊँचाई {r} cm है। ऊँचाई {h} cm पर हर काट का क्षेत्रफल ज्ञात कीजिए, और कैवेलियरी सिद्धांत से अर्धगोले का आयतन ज्ञात कीजिए।","sc1":"हर ऊँचाई पर बराबर काट → बराबर आयतन (कैवेलियरी)",
  "name":"आयतन और पृष्ठीय क्षेत्रफल",
  "fsub":"बेलन πr²h · शंकु ⅓πr²h · घनाभ l × b × h · गोला ⁴⁄₃πr³;  पृष्ठ: बेलन 2πr(r + h), शंकु πrl, घनाभ 2(lb + bh + hl), गोला 4πr²",
  "idea":"आयतन बताता है कि ठोस में कितने इकाई घन समाते हैं (cm³); पृष्ठीय क्षेत्रफल बताता है कि उसे कितने इकाई वर्ग ढकते हैं (cm²)।",
  "p.a":"a: त्रिज्या (या डिब्बे की लंबाई)","p.b":"b: ऊँचाई (या डिब्बे की चौड़ाई)","p.c":"c: डिब्बे की ऊँचाई",
  "ex.tank":"🛢️ पानी की टंकी","ex.cone":"🍦 आइसक्रीम कोन","ex.box":"🎁 उपहार का डिब्बा लपेटना","ex.ball":"⚽ फ़ुटबॉल",
  "tank.la":"त्रिज्या","tank.lb":"ऊँचाई","tank.lc":"—",
  "cone.la":"त्रिज्या","cone.lb":"शंकु की ऊँचाई","cone.lc":"—",
  "box.la":"लंबाई","box.lb":"चौड़ाई","box.lc":"ऊँचाई",
  "ball.la":"त्रिज्या","ball.lb":"—","ball.lc":"—",
  "v.V":"आयतन V","v.litre":"धारिता","v.C":"वक्र पृष्ठ","v.T":"संपूर्ण पृष्ठ","v.l":"तिर्यक ऊँचाई","v.Vc":"शंकु","v.Vh":"स्कूप (अर्धगोला)","v.Vt":"कुल आइसक्रीम","v.d":"व्यास","v.S":"पृष्ठीय क्षेत्रफल",
  "t1.tank":"V = πr²h = π × {a}² × {b} = {V} cm³ = {L} लीटर ({m3} m³)।",
  "t1.cone":"शंकु: ⅓πr²h = {Vc} cm³; स्कूप (अर्धगोला): ⅔πr³ = {Vh} cm³; कुल {V} cm³ आइसक्रीम।",
  "t1.box":"V = l × b × h = {a} × {b} × {c} = {V} cm³।",
  "t1.ball":"V = ⁴⁄₃πr³ = ⁴⁄₃ × π × {a}³ = {V} cm³ हवा।",
  "t2.tank":"वक्र भाग 2πrh = {C} cm²; ऊपर और नीचे सहित संपूर्ण पृष्ठ 2πr(r + h) = {T} cm² प्लास्टिक।",
  "t2.cone":"तिर्यक ऊँचाई l = √(r² + h²) = {l} cm। वेफ़र वक्र पृष्ठ है: πrl = {C} cm²।",
  "t2.box":"लपेटने का कागज़ = संपूर्ण पृष्ठ 2(lb + bh + hl) = {T} cm², और जोड़ों के लिए थोड़ा अतिरिक्त।",
  "t2.ball":"पृष्ठ 4πr² = {T} cm²: ठीक उसी त्रिज्या के 4 वृत्तों के क्षेत्रफल जितना।",
  "t3.tank":"पूछिए: ऊँचाई वही रखकर त्रिज्या दोगुनी करें तो कितने गुना पानी आएगा? (4 गुना, क्योंकि r का वर्ग होता है।)",
  "t3.cone":"पूछिए: उसी r और h वाले बेलन को ऐसे कितने शंकु भरेंगे? (3।)",
  "t3.box":"पूछिए: उतने ही आयतन वाले घन को अधिक कागज़ लगेगा या कम? (कम: घन का पृष्ठ अपने आयतन के लिए सबसे कम होता है।)",
  "t3.ball":"पूछिए: त्रिज्या दोगुनी करें तो चमड़ा कितने गुना और हवा कितने गुना? (4 गुना और 8 गुना।)",
  "t4.tank":"1000 cm³ = 1 लीटर और 1 m³ = 1000 लीटर: इस टंकी में {L} लीटर आता है।",
  "t4.cone":"1 cm³ = 1 mL, इसलिए इस कोन में लगभग {V} mL आइसक्रीम आती है।",
  "t4.box":"आयतन घन इकाइयों (cm³) में और पृष्ठ वर्ग इकाइयों (cm²) में: हर भुजा दोगुनी करने पर कागज़ 4 गुना और अंदर की जगह 8 गुना हो जाती है।",
  "t4.ball":"साइज़-5 फ़ुटबॉल की परिधि लगभग 68–70 cm होती है, इसलिए उसकी त्रिज्या लगभग 11 cm है।",
  "q1.tank":"बोर्ड पर: एक बेलनाकार टंकी की त्रिज्या {a} cm और ऊँचाई {b} cm है। इसमें कितने लीटर पानी आएगा?",
  "q1.cone":"बोर्ड पर: एक आइसक्रीम कोन की त्रिज्या {a} cm और ऊँचाई {b} cm है, ऊपर उसी त्रिज्या का आइसक्रीम का अर्धगोला है। कुल आइसक्रीम का आयतन ज्ञात कीजिए।",
  "q1.box":"बोर्ड पर: एक उपहार का डिब्बा {a} cm × {b} cm × {c} cm है। इसका आयतन और इसे लपेटने के लिए आवश्यक कागज़ ज्ञात कीजिए।",
  "q1.ball":"बोर्ड पर: एक फ़ुटबॉल की त्रिज्या {a} cm है। इसका आयतन और पृष्ठीय क्षेत्रफल ज्ञात कीजिए।",
  "s.litre":"{V} cm³ ÷ 1000 = {L} लीटर","a.litre":"{L} लीटर",
  "q2":"घनाभाकार पानी की टंकी {l} m लंबी, {b} m चौड़ी और {h} m गहरी है। इसमें कितने लीटर पानी आएगा?","s2":"1 m³ = 1000 लीटर: {V} × 1000 = {L} लीटर",
  "q3":"एक बेलनाकार खंभे की त्रिज्या {r} cm और ऊँचाई {h} cm है। रंगे जाने वाले वक्र पृष्ठ का क्षेत्रफल ज्ञात कीजिए (π = 22/7)।",
  "q4":"एक शंकु की त्रिज्या {r} cm और ऊँचाई {h} cm है। इसका आयतन ज्ञात कीजिए (π = 22/7)।",
  "und.d":"व्यास {d} cm","und.C":"परिधि {C} cm",
  "c.holds":"{L} लीटर आता है","c.cone":"शंकु {v} cm³","c.scoop":"स्कूप {v} cm³","c.total":"कुल {v} cm³","c.paper":"कागज़ {A} cm²","c.air":"अंदर हवा {V} cm³",
  "ex.pyramid":"🔺 पिरामिड मॉडल: प्रिज़्म का ⅓",
  "ex.slice":"🍦 शंकु को काटना: अनुप्रस्थ काट",
  "ex.stack":"🪙 सिक्कों के ढेर: कावालिएरी सिद्धांत",
  "pyramid.la":"आधार भुजा",
  "pyramid.lb":"ऊँचाई",
  "pyramid.lc":"—",
  "slice.la":"त्रिज्या",
  "slice.lb":"ऊँचाई",
  "slice.lc":"काट की ऊँचाई",
  "stack.la":"सिक्के की त्रिज्या",
  "stack.lb":"ढेर की ऊँचाई",
  "stack.lc":"झुकाव",
  "v.prism":"उसी आधार पर प्रिज़्म",
  "v.z":"काट की ऊँचाई z",
  "v.rs":"काट की त्रिज्या",
  "v.As":"काट का क्षेत्रफल",
  "c.pours":"3 में से {n} पिरामिड डाले",
  "c.third":"प्रिज़्म a²h = {P} cm³ → पिरामिड = ⅓",
  "c.section":"अनुप्रस्थ काट: वृत्त",
  "c.straight":"सीधा ढेर",
  "c.lean":"झुका ढेर",
  "c.cav":"समान काट → समान आयतन",
  "t1.pyramid":"{a} cm वर्ग आधार और {h} cm ऊँचाई वाला पिरामिड उसी आधार के प्रिज़्म का ⅓ भरता है: V = ⅓ × {a}² × {h} = {V} cm³। रेत के तीन पिरामिड प्रिज़्म भर देते हैं।",
  "t1.slice":"शंकु को {z} cm ऊँचाई पर काटिए: हर क्षैतिज काट एक वृत्त है, यहाँ त्रिज्या {rs} cm और क्षेत्रफल {As} cm²। शीर्ष से ऊर्ध्वाधर काट त्रिभुज होती है।",
  "t1.stack":"सिक्कों का ढेर झुकाइए: हर सिक्के का क्षेत्रफल वही रहता है, इसलिए आयतन πr²h = {V} cm³ ही रहता है।",
  "t5":"कावालिएरी सिद्धांत: यदि दो ठोसों की हर ऊँचाई पर काट का क्षेत्रफल बराबर हो, तो उनके आयतन बराबर होते हैं। इसीलिए तिरछे बेलन का V = πr²h।",
  "t6":"परिक्रमण ठोस: आयत को एक भुजा पर घुमाइए → बेलन; समकोण त्रिभुज को एक भुजा पर → शंकु; अर्धवृत्त को व्यास पर → गोला।",
  "t7":"घन की काटें वर्ग, आयत, त्रिभुज, यहाँ तक कि षट्भुज भी हो सकती हैं; आधार के समांतर पिरामिड की काटें छोटे वर्ग होती हैं।",
  "q1.pyramid":"बोर्ड पर: वर्ग पिरामिड की आधार भुजा {a} cm और ऊँचाई {h} cm है। आयतन ज्ञात कीजिए।",
  "q1.slice":"बोर्ड पर: शंकु की त्रिज्या {r} cm और ऊँचाई {h} cm है। उसे {z} cm ऊँचाई पर आधार के समांतर काटा गया। काट का क्षेत्रफल ज्ञात कीजिए।",
  "s.slice":"समरूप त्रिभुज: बची ऊँचाई के अनुपात में त्रिज्या घटती है",
  "q1.stack":"बोर्ड पर: {r} cm त्रिज्या के सिक्कों का ढेर {h} cm ऊँचा है और झुका है। आयतन कितना है?",
  "s.cav":"हर सिक्का वही वृत्त है: कावालिएरी सिद्धांत",
  "q5":"वर्ग पिरामिड की आधार भुजा {a} cm और ऊँचाई {h} cm है। आयतन ज्ञात कीजिए।",
  "q6":"एक खिलौना उसी त्रिज्या के अर्धगोले पर शंकु (त्रिज्या {r} cm, ऊँचाई {h} cm) है। कुल पृष्ठीय क्षेत्रफल ज्ञात कीजिए।",
  "q7":"एक डिब्बे में कम से कम धातु से {V} cm³ आना चाहिए। त्रिज्या और ऊँचाई ज्ञात कीजिए।",
  "s7":"बेलन का पृष्ठीय क्षेत्रफल h = 2r पर न्यूनतम होता है"
 },
 te:{
   "sw.pi":"π (పై, సుమారు 3.14: వృత్తం చుట్టూ ఎన్ని వ్యాసాలు పడతాయో)","sw.idea":"<b>ఘనపరిమాణం</b> ఒక ఘనవస్తువులో పట్టే 1 cm చిన్న ఘనాలను లెక్కిస్తుంది (cm³); <b>ఉపరితల వైశాల్యం</b> దాని బయటిని కప్పే 1 cm చతురస్రాలను లెక్కిస్తుంది (cm²).","sw.pyr1":"ఒక పిరమిడ్ నమూనాకు ప్రతి భుజం {a} cm ఉన్న చతురస్రాకార భూమి ఉంది, దాని ఎత్తు {b} cm.","sw.pyr2":"అదే భూమి, అదే ఎత్తు ఉన్న పెట్టెలో (పట్టకం) సరిగ్గా <b>మూడో వంతు</b> పిరమిడ్‌లో పడుతుంది: మూడు ఇసుక పిరమిడ్‌లు పెట్టెను నింపుతాయి.","sw.pyr3":"పెట్టె: {a} × {a} × {b} {e1} {P} cm³. పిరమిడ్: {P} ÷ 3 {e2} <b>{V} cm³</b> (ఘన సెంటీమీటర్లు).","sw.pyrTry":"ప్రయత్నించండి: ఎత్తును రెట్టింపు చేస్తే ఘనపరిమాణం రెట్టింపు అవుతుంది; భూమి భుజాన్ని రెట్టింపు చేస్తే అది 4 రెట్లు పెరుగుతుంది.","sw.sl1":"ఒక ఐస్‌క్రీమ్ కోన్‌ను (వ్యాసార్ధం {a} cm, ఎత్తు {b} cm) వెడల్పు చివర నుంచి {z} cm ఎత్తులో అడ్డంగా కోశారు.","sw.sl2":"శంకువు ప్రతి అడ్డుకోత ఒక <b>వృత్తం</b>; కొన వైపు అది చిన్నదవుతుంది. కొన గుండా నిలువుగా కోస్తే త్రిభుజం వస్తుంది.","sw.slTip":"సరిగ్గా కొన వద్ద కోత ఒకే బిందువుగా కుంచించుకుపోతుంది: వ్యాసార్ధం 0.","sw.sl3":"ఇక్కడ వృత్తం వ్యాసార్ధం {rs} cm, కాబట్టి దాని వైశాల్యం {pi} × {rs} × {rs} ≈ <b>{A} cm²</b>.","sw.slTry":"ప్రయత్నించండి: కోత ఎత్తును పెంచి, కొన వద్ద వృత్తం బిందువుగా కుంచించుకుపోవడం చూడండి.","sw.st1":"వ్యాసార్ధం {a} cm ఉన్న నాణేల దొంతర ఎత్తు {b} cm. ఇప్పుడు దొంతరను వాల్చండి.","sw.cav":"<b>కావలియేరి ఆలోచన</b>: రెండు ఘనవస్తువులకు ప్రతి ఎత్తు వద్ద సమానమైన కోతలు ఉంటే, వాటి ఘనపరిమాణం సమానం.","sw.st2":"వాల్చడం వల్ల ఏ నాణెమూ మారదు.","sw.st3":"కాబట్టి ఘనపరిమాణం {pi} × {a} × {a} × {b} ≈ <b>{V} cm³</b> గానే ఉంటుంది, వాల్చినా వాల్చకపోయినా.","sw.stTry":"ప్రయత్నించండి: వాలు స్లైడర్‌ను మార్చండి: దొంతర వాలుతుంది, కానీ ఘనపరిమాణం సంఖ్య మారదు.","sw.sp1":"సగం బంతిని (వ్యాసార్ధం {a} cm) ఒక డబ్బాతో పోల్చండి (అదే వ్యాసార్ధం, ఎత్తు), దానిలోంచి ఒక శంకువును తొలగించారు. రెండింటినీ {h} cm ఎత్తులో కోయండి.","sw.sp3":"రెండు కోతల వైశాల్యం {A} cm² (π × ({a} × {a} − {h} × {h}), π సుమారు 3.14). ప్రతి ఎత్తులో సమానం, కాబట్టి సగం బంతి = డబ్బా − శంకువు ≈ <b>{V} cm³</b>.","sw.spTry":"ప్రయత్నించండి: కోత ఎత్తును కదిలించండి: రెండు బంగారు వైశాల్యాలు ఎప్పుడూ సమానంగా ఉంటాయి.","sw.tank1":"ఒక గుండ్రని నీటి ట్యాంక్ (స్థూపం) వ్యాసార్ధం {a} cm (కేంద్రం నుంచి అంచు వరకు), ఎత్తు {b} cm.","sw.tank2":"అడుగు వైశాల్యం × ఎత్తు: {pi} × {a} × {a} × {b} ≈ <b>{V} cm³</b>. 1000 cm³ = 1 లీటరు, కాబట్టి దానిలో సుమారు {L} లీటర్లు పడతాయి.","sw.tank3":"దాన్ని తయారుచేయడానికి ప్లాస్టిక్ (పక్కలు, పైభాగం, అడుగు): సుమారు {T} cm².","sw.cone1":"ఒక ఐస్‌క్రీమ్ కోన్ వ్యాసార్ధం {a} cm, ఎత్తు {b} cm, పైన సగం బంతి ఆకారపు స్కూప్ ఉంది.","sw.cone2":"శంకువు: {pi} × {a} × {a} × {b} ÷ 3 ≈ {Vc} cm³. స్కూప్ (సగం బంతి): ≈ {Vh} cm³.","sw.cone3":"మొత్తం ఐస్‌క్రీమ్: {Vc} + {Vh} ≈ <b>{V} cm³</b>. వేఫర్ సుమారు {C} cm².","sw.box1":"ఒక బహుమతి పెట్టె పొడవు {a} cm, వెడల్పు {b} cm, ఎత్తు {c} cm.","sw.box2":"ఘనపరిమాణం: {a} × {b} × {c} = <b>{V} cm³</b>.","sw.box3":"చుట్టే కాగితం 6 ముఖాలను 3 సమాన జతలుగా కప్పుతుంది: 2 × ({a} × {b} + {b} × {c} + {c} × {a}) = <b>{T} cm²</b>, అతుకులకు కొంచెం అదనం.","sw.ball1":"ఫుట్‌బాల్ వ్యాసార్ధం {a} cm ఉన్న బంతి (గోళం).","sw.ball2":"లోపలి గాలి: 4 ÷ 3 × {pi} × {a} × {a} × {a} ≈ <b>{V} cm³</b>.","sw.ball3":"బయటి తోలు: 4 × π × {a} × {a} ≈ <b>{T} cm²</b>, అదే వ్యాసార్ధం ఉన్న 4 వృత్తాల వైశాల్యం.","sw.tryBox":"ప్రయత్నించండి: ఒక భుజాన్ని రెట్టింపు చేసి, ఘనపరిమాణం రెట్టింపు కావడం చూడండి.","sw.tryR":"ప్రయత్నించండి: వ్యాసార్ధాన్ని రెట్టింపు చేసి, ఘనపరిమాణం వ్యాసార్ధం కంటే చాలా వేగంగా పెరగడం చూడండి.",
  "ex.sphere":"🌐 కావలియేరి పద్ధతిలో గోళ ఘనపరిమాణం (అర్ధగోళం, స్థూపం − శంకువు)",
  "sphere.la":"గోళ వ్యాసార్ధం",
  "sphere.lb":"అడ్డుకోత ఎత్తు",
  "sphere.lc":"వాడలేదు",
  "v.hs":"అర్ధగోళ అడ్డుకోత వ్యాసార్ధం",
  "v.A1":"అర్ధగోళ అడ్డుకోత",
  "v.A2":"వలయం (స్థూపం − శంకువు)",
  "v.Vhs":"అర్ధగోళం",
  "t1.sphere":"రెండు ఘనాలను ఎత్తు h = {h} cm వద్ద కోయండి (r = {a} cm). అర్ధగోళ అడ్డుకోత వ్యాసార్ధం √(r² − h²) = {rs} cm గల బిళ్ళ, వైశాల్యం π(r² − h²) = {As} cm². శంకువు తీసిన స్థూపం అడ్డుకోత ఒక వలయం: πr² − πh² = {As} cm², అంతే.",
  "t2.sphere":"స్థూపం లోపలి శంకువు శీర్షం కింద ఉంది, కాబట్టి ఎత్తు h వద్ద దాని వ్యాసార్ధం h: అందుకే వలయం πr² − πh².",
  "t3.sphere":"ప్రతి ఎత్తులో అడ్డుకోతలు సమానం, కాబట్టి కావలియేరి సూత్రం ప్రకారం ఘనపరిమాణాలు సమానం: అర్ధగోళం = πr³ − ⅓πr³ = ⅔πr³ = {V} cm³, పూర్తి గోళం ⁴⁄₃πr³.",
  "c.hemi":"అర్ధగోళం",
  "c.ring":"స్థూపం − శంకువు",
  "c.equal":"సమాన వైశాల్యాలు",
  "q1.sphere":"బోర్డుపై: r = {r} cm, ఎత్తు h = {h} cm వద్ద అడ్డుకోత. అర్ధగోళ అడ్డుకోత వైశాల్యం, శంకువు తీసిన స్థూపంలోని వలయ వైశాల్యం కనుగొనండి.",
  "s.sphere":"అర్ధగోళ అడ్డుకోత: వ్యాసార్ధం² = r² − h² (పైథాగరస్), వైశాల్యం π(r² − h²)",
  "a.sphere":"రెండూ {A} cm²",
  "g1":"కావలియరీ సూత్రం: ప్రతి ఎత్తు వద్ద ఛేదాల వైశాల్యాలు సమానమైన ఘనాల ఘనపరిమాణాలు సమానం. వ్యాసార్ధం r గల అర్ధగోళాన్ని ఎత్తు h వద్ద ఛేదించండి: ఛేదం π(r² − h²). స్థూపం (వ్యాసార్ధం r, ఎత్తు r) నుంచి శంఖువును తీసి ఛేదిస్తే: వలయం πr² − πh², అదే! కాబట్టి అర్ధగోళం = స్థూపం − శంఖువు = πr³ − ⅓πr³ = ⅔πr³, గోళం 4/3 πr³.","qc":"ఒక అర్ధగోళం, శంఖువు తీసిన స్థూపం రెండింటి వ్యాసార్ధం {r} cm, ఎత్తు {r} cm. ఎత్తు {h} cm వద్ద ప్రతి ఛేదం వైశాల్యం కనుగొని, కావలియరీ సూత్రంతో అర్ధగోళ ఘనపరిమాణం కనుగొనండి.","sc1":"ప్రతి ఎత్తు వద్ద సమాన ఛేదాలు → సమాన ఘనపరిమాణాలు (కావలియరీ)",
  "name":"ఘనపరిమాణం, ఉపరితల వైశాల్యం",
  "fsub":"స్థూపం πr²h · శంకువు ⅓πr²h · దీర్ఘఘనం l × b × h · గోళం ⁴⁄₃πr³;  ఉపరితలం: స్థూపం 2πr(r + h), శంకువు πrl, దీర్ఘఘనం 2(lb + bh + hl), గోళం 4πr²",
  "idea":"ఒక ఘనంలో ఎన్ని ప్రమాణ ఘనాలు పడతాయో ఘనపరిమాణం (cm³); దాన్ని ఎన్ని ప్రమాణ చతురస్రాలు కప్పుతాయో ఉపరితల వైశాల్యం (cm²).",
  "p.a":"a: వ్యాసార్ధం (లేదా పెట్టె పొడవు)","p.b":"b: ఎత్తు (లేదా పెట్టె వెడల్పు)","p.c":"c: పెట్టె ఎత్తు",
  "ex.tank":"🛢️ నీటి ట్యాంక్","ex.cone":"🍦 ఐస్‌క్రీమ్ కోన్","ex.box":"🎁 బహుమతి పెట్టెకు కాగితం","ex.ball":"⚽ ఫుట్‌బాల్",
  "tank.la":"వ్యాసార్ధం","tank.lb":"ఎత్తు","tank.lc":"—",
  "cone.la":"వ్యాసార్ధం","cone.lb":"శంకువు ఎత్తు","cone.lc":"—",
  "box.la":"పొడవు","box.lb":"వెడల్పు","box.lc":"ఎత్తు",
  "ball.la":"వ్యాసార్ధం","ball.lb":"—","ball.lc":"—",
  "v.V":"ఘనపరిమాణం V","v.litre":"సామర్థ్యం","v.C":"వక్రతల వైశాల్యం","v.T":"సంపూర్ణతల వైశాల్యం","v.l":"ఏటవాలు ఎత్తు","v.Vc":"శంకువు","v.Vh":"స్కూప్ (అర్ధగోళం)","v.Vt":"మొత్తం ఐస్‌క్రీమ్","v.d":"వ్యాసం","v.S":"ఉపరితల వైశాల్యం",
  "t1.tank":"V = πr²h = π × {a}² × {b} = {V} cm³ = {L} లీటర్లు ({m3} m³).",
  "t1.cone":"శంకువు: ⅓πr²h = {Vc} cm³; స్కూప్ (అర్ధగోళం): ⅔πr³ = {Vh} cm³; మొత్తం {V} cm³ ఐస్‌క్రీమ్.",
  "t1.box":"V = l × b × h = {a} × {b} × {c} = {V} cm³.",
  "t1.ball":"V = ⁴⁄₃πr³ = ⁴⁄₃ × π × {a}³ = {V} cm³ గాలి.",
  "t2.tank":"వక్రతలం 2πrh = {C} cm²; పైన, కింద కలిపి సంపూర్ణతల వైశాల్యం 2πr(r + h) = {T} cm² ప్లాస్టిక్.",
  "t2.cone":"ఏటవాలు ఎత్తు l = √(r² + h²) = {l} cm. వేఫర్ వక్రతలం: πrl = {C} cm².",
  "t2.box":"చుట్టే కాగితం = సంపూర్ణతల వైశాల్యం 2(lb + bh + hl) = {T} cm², అతుకులకు కొంచెం ఎక్కువ.",
  "t2.ball":"ఉపరితలం 4πr² = {T} cm²: అదే వ్యాసార్ధం గల 4 వృత్తాల వైశాల్యానికి సమానం.",
  "t3.tank":"అడగండి: ఎత్తు అలాగే ఉంచి వ్యాసార్ధం రెట్టింపు చేస్తే ఎన్ని రెట్లు నీరు పడుతుంది? (4 రెట్లు, ఎందుకంటే r వర్గం అవుతుంది.)",
  "t3.cone":"అడగండి: అదే r, h గల స్థూపాన్ని ఇలాంటి ఎన్ని శంకువులు నింపుతాయి? (3.)",
  "t3.box":"అడగండి: అదే ఘనపరిమాణం గల ఘనానికి ఎక్కువ కాగితం కావాలా, తక్కువా? (తక్కువ: ఘనానికి తన ఘనపరిమాణానికి అతి తక్కువ ఉపరితలం ఉంటుంది.)",
  "t3.ball":"అడగండి: వ్యాసార్ధం రెట్టింపు చేస్తే తోలు ఎన్ని రెట్లు, గాలి ఎన్ని రెట్లు? (4 రెట్లు, 8 రెట్లు.)",
  "t4.tank":"1000 cm³ = 1 లీటరు, 1 m³ = 1000 లీటర్లు: ఈ ట్యాంకులో {L} లీటర్లు పడతాయి.",
  "t4.cone":"1 cm³ = 1 mL, కాబట్టి ఈ కోన్‌లో సుమారు {V} mL ఐస్‌క్రీమ్ పడుతుంది.",
  "t4.box":"ఘనపరిమాణం ఘన ప్రమాణాల్లో (cm³), ఉపరితలం చదరపు ప్రమాణాల్లో (cm²): ప్రతి భుజం రెట్టింపైతే కాగితం 4 రెట్లు, లోపలి స్థలం 8 రెట్లు.",
  "t4.ball":"సైజు-5 ఫుట్‌బాల్ పరిధి సుమారు 68–70 cm, కాబట్టి దాని వ్యాసార్ధం సుమారు 11 cm.",
  "q1.tank":"బోర్డుపై: స్థూపాకార ట్యాంకు వ్యాసార్ధం {a} cm, ఎత్తు {b} cm. దానిలో ఎన్ని లీటర్ల నీరు పడుతుంది?",
  "q1.cone":"బోర్డుపై: ఐస్‌క్రీమ్ కోన్ వ్యాసార్ధం {a} cm, ఎత్తు {b} cm; పైన అదే వ్యాసార్ధం గల ఐస్‌క్రీమ్ అర్ధగోళం ఉంది. మొత్తం ఐస్‌క్రీమ్ ఘనపరిమాణం కనుగొనండి.",
  "q1.box":"బోర్డుపై: ఒక బహుమతి పెట్టె {a} cm × {b} cm × {c} cm. దాని ఘనపరిమాణం, చుట్టడానికి కావలసిన కాగితం కనుగొనండి.",
  "q1.ball":"బోర్డుపై: ఒక ఫుట్‌బాల్ వ్యాసార్ధం {a} cm. దాని ఘనపరిమాణం, ఉపరితల వైశాల్యం కనుగొనండి.",
  "s.litre":"{V} cm³ ÷ 1000 = {L} లీటర్లు","a.litre":"{L} లీటర్లు",
  "q2":"దీర్ఘఘనాకార నీటి ట్యాంకు పొడవు {l} m, వెడల్పు {b} m, లోతు {h} m. దానిలో ఎన్ని లీటర్లు పడతాయి?","s2":"1 m³ = 1000 లీటర్లు: {V} × 1000 = {L} లీటర్లు",
  "q3":"స్థూపాకార స్తంభం వ్యాసార్ధం {r} cm, ఎత్తు {h} cm. రంగు వేయాల్సిన వక్రతల వైశాల్యం కనుగొనండి (π = 22/7).",
  "q4":"ఒక శంకువు వ్యాసార్ధం {r} cm, ఎత్తు {h} cm. దాని ఘనపరిమాణం కనుగొనండి (π = 22/7).",
  "und.d":"వ్యాసం {d} cm","und.C":"పరిధి {C} cm",
  "c.holds":"{L} లీటర్లు పడతాయి","c.cone":"శంకువు {v} cm³","c.scoop":"స్కూప్ {v} cm³","c.total":"మొత్తం {v} cm³","c.paper":"కాగితం {A} cm²","c.air":"లోపల గాలి {V} cm³",
  "ex.pyramid":"🔺 పిరమిడ్ నమూనా: పట్టకంలో ⅓",
  "ex.slice":"🍦 శంకువును కోయడం: అడ్డుకోతలు",
  "ex.stack":"🪙 నాణేల దొంతరలు: కావలియేరి సూత్రం",
  "pyramid.la":"భూమి భుజం",
  "pyramid.lb":"ఎత్తు",
  "pyramid.lc":"—",
  "slice.la":"వ్యాసార్ధం",
  "slice.lb":"ఎత్తు",
  "slice.lc":"కోత ఎత్తు",
  "stack.la":"నాణెం వ్యాసార్ధం",
  "stack.lb":"దొంతర ఎత్తు",
  "stack.lc":"వంపు",
  "v.prism":"అదే భూమిపై పట్టకం",
  "v.z":"కోత ఎత్తు z",
  "v.rs":"కోత వ్యాసార్ధం",
  "v.As":"కోత వైశాల్యం",
  "c.pours":"3 లో {n} పిరమిడ్లు పోశారు",
  "c.third":"పట్టకం a²h = {P} cm³ → పిరమిడ్ = ⅓",
  "c.section":"అడ్డుకోత: వృత్తం",
  "c.straight":"నిటారు దొంతర",
  "c.lean":"వంగిన దొంతర",
  "c.cav":"ఒకే కోతలు → ఒకే ఘనపరిమాణం",
  "t1.pyramid":"{a} cm చతురస్ర భూమి, {h} cm ఎత్తు గల పిరమిడ్ అదే భూమిపై పట్టకంలో ⅓ నింపుతుంది: V = ⅓ × {a}² × {h} = {V} cm³. ఇసుక మూడు పిరమిడ్లు పట్టకాన్ని నింపుతాయి.",
  "t1.slice":"శంకువును {z} cm ఎత్తులో కోయండి: ప్రతి సమతల కోత వృత్తం, ఇక్కడ వ్యాసార్ధం {rs} cm, వైశాల్యం {As} cm². శీర్షం గుండా నిలువు కోత త్రిభుజం.",
  "t1.stack":"నాణేల దొంతరను వంచండి: ప్రతి నాణెం వైశాల్యం అదే, కాబట్టి ఘనపరిమాణం πr²h = {V} cm³ గానే ఉంటుంది.",
  "t5":"కావలియేరి సూత్రం: రెండు ఘనాల అడ్డుకోతల వైశాల్యాలు ప్రతి ఎత్తులో సమానమైతే వాటి ఘనపరిమాణాలు సమానం. అందుకే వంగిన స్థూపానికి V = πr²h.",
  "t6":"భ్రమణ ఘనాలు: దీర్ఘచతురస్రాన్ని ఒక భుజం చుట్టూ తిప్పితే → స్థూపం; లంబకోణ త్రిభుజాన్ని ఒక భుజం చుట్టూ → శంకువు; అర్ధవృత్తాన్ని వ్యాసం చుట్టూ → గోళం.",
  "t7":"ఘనం కోతలు చతురస్రాలు, దీర్ఘచతురస్రాలు, త్రిభుజాలు, షడ్భుజులు కూడా కావచ్చు; భూమికి సమాంతర పిరమిడ్ కోతలు చిన్న చతురస్రాలు.",
  "q1.pyramid":"బోర్డుపై: చతురస్ర పిరమిడ్ భూమి భుజం {a} cm, ఎత్తు {h} cm. ఘనపరిమాణం కనుక్కోండి.",
  "q1.slice":"బోర్డుపై: శంకువు వ్యాసార్ధం {r} cm, ఎత్తు {h} cm. దానిని {z} cm ఎత్తులో భూమికి సమాంతరంగా కోశారు. కోత వైశాల్యం కనుక్కోండి.",
  "s.slice":"సరూప త్రిభుజాలు: మిగిలిన ఎత్తు నిష్పత్తిలో వ్యాసార్ధం తగ్గుతుంది",
  "q1.stack":"బోర్డుపై: {r} cm వ్యాసార్ధం గల నాణేల దొంతర {h} cm ఎత్తు, వంగి ఉంది. దాని ఘనపరిమాణం ఎంత?",
  "s.cav":"ప్రతి నాణెం అదే వృత్తం: కావలియేరి సూత్రం",
  "q5":"చతురస్ర పిరమిడ్ భూమి భుజం {a} cm, ఎత్తు {h} cm. ఘనపరిమాణం కనుక్కోండి.",
  "q6":"ఒక బొమ్మ అదే వ్యాసార్ధం గల అర్ధగోళంపై శంకువు (వ్యాసార్ధం {r} cm, ఎత్తు {h} cm). మొత్తం ఉపరితల వైశాల్యం కనుక్కోండి.",
  "q7":"తక్కువ లోహంతో ఒక డబ్బాలో {V} cm³ పట్టాలి. వ్యాసార్ధం, ఎత్తు కనుక్కోండి.",
  "s7":"స్థూపం ఉపరితల వైశాల్యం h = 2r వద్ద కనిష్ఠం"
 },
 ta:{
   "sw.pi":"π (பை, சுமார் 3.14: வட்டத்தைச் சுற்றி எத்தனை விட்டங்கள் அடங்கும்)","sw.idea":"<b>கனஅளவு</b> ஒரு திண்மத்தில் அடங்கும் 1 cm சிறு கனசதுரங்களை எண்ணுகிறது (cm³); <b>புறப்பரப்பு</b> அதன் வெளிப்புறத்தை மூடும் 1 cm சதுரங்களை எண்ணுகிறது (cm²).","sw.pyr1":"ஒரு பிரமிடு மாதிரிக்கு ஒவ்வொரு பக்கமும் {a} cm உள்ள சதுர அடிப்பக்கம் உள்ளது, அதன் உயரம் {b} cm.","sw.pyr2":"அதே அடிப்பக்கமும் உயரமும் உள்ள பெட்டியின் (பட்டகம்) சரியாக <b>மூன்றில் ஒரு பங்கு</b> பிரமிடில் அடங்கும்: மூன்று மணல் பிரமிடுகள் பெட்டியை நிரப்பும்.","sw.pyr3":"பெட்டி: {a} × {a} × {b} {e1} {P} cm³. பிரமிடு: {P} ÷ 3 {e2} <b>{V} cm³</b> (கன சென்டிமீட்டர்).","sw.pyrTry":"முயன்று பாருங்கள்: உயரத்தை இருமடங்காக்கினால் கனஅளவு இருமடங்காகும்; அடிப்பக்கத்தை இருமடங்காக்கினால் அது 4 மடங்கு வளரும்.","sw.sl1":"ஓர் ஐஸ்கிரீம் கோன் (ஆரம் {a} cm, உயரம் {b} cm) அகன்ற முனையிலிருந்து {z} cm உயரத்தில் கிடைமட்டமாக வெட்டப்படுகிறது.","sw.sl2":"கூம்பின் ஒவ்வொரு கிடைமட்ட வெட்டும் ஒரு <b>வட்டம்</b>; முனையை நோக்கி அது சிறிதாகிறது. முனை வழியே செங்குத்தாக வெட்டினால் முக்கோணம் கிடைக்கும்.","sw.slTip":"சரியாக முனையில் வெட்டு ஒரே புள்ளியாகச் சுருங்குகிறது: ஆரம் 0.","sw.sl3":"இங்கே வட்டத்தின் ஆரம் {rs} cm, எனவே அதன் பரப்பு {pi} × {rs} × {rs} ≈ <b>{A} cm²</b>.","sw.slTry":"முயன்று பாருங்கள்: வெட்டின் உயரத்தை அதிகரித்து, முனையில் வட்டம் புள்ளியாகச் சுருங்குவதைப் பாருங்கள்.","sw.st1":"ஆரம் {a} cm உள்ள நாணயக் குவியல் {b} cm உயரம். இப்போது குவியலைச் சாயுங்கள்.","sw.cav":"<b>கவாலியேரியின் கருத்து</b>: இரண்டு திண்மங்களுக்கு ஒவ்வோர் உயரத்திலும் சமமான வெட்டுகள் இருந்தால், அவற்றின் கனஅளவு சமம்.","sw.st2":"சாய்ப்பதால் எந்த நாணயமும் மாறாது.","sw.st3":"எனவே கனஅளவு {pi} × {a} × {a} × {b} ≈ <b>{V} cm³</b> ஆகவே இருக்கும், சாய்ந்தாலும் சாயாவிட்டாலும்.","sw.stTry":"முயன்று பாருங்கள்: சாய்வு நகர்த்தியை மாற்றுங்கள்: குவியல் சாய்கிறது, ஆனால் கனஅளவு எண் மாறாது.","sw.sp1":"அரைப் பந்தை (ஆரம் {a} cm) ஒரு டப்பாவுடன் ஒப்பிடுங்கள் (அதே ஆரம், உயரம்), அதிலிருந்து ஒரு கூம்பு தோண்டி எடுக்கப்பட்டுள்ளது. இரண்டையும் {h} cm உயரத்தில் வெட்டுங்கள்.","sw.sp3":"இரண்டு வெட்டுகளின் பரப்பும் {A} cm² (π × ({a} × {a} − {h} × {h}), π சுமார் 3.14). ஒவ்வோர் உயரத்திலும் சமம், எனவே அரைப் பந்து = டப்பா − கூம்பு ≈ <b>{V} cm³</b>.","sw.spTry":"முயன்று பாருங்கள்: வெட்டின் உயரத்தை நகர்த்துங்கள்: இரண்டு தங்கப் பரப்புகளும் எப்போதும் சமமாக இருக்கும்.","sw.tank1":"ஒரு வட்டத் தண்ணீர்த் தொட்டி (உருளை) ஆரம் {a} cm (மையத்திலிருந்து விளிம்பு வரை), உயரம் {b} cm.","sw.tank2":"அடிப்பரப்பு × உயரம்: {pi} × {a} × {a} × {b} ≈ <b>{V} cm³</b>. 1000 cm³ = 1 லிட்டர், எனவே அதில் சுமார் {L} லிட்டர் அடங்கும்.","sw.tank3":"அதைச் செய்யத் தேவையான பிளாஸ்டிக் (பக்கங்கள், மேல், அடி): சுமார் {T} cm².","sw.cone1":"ஓர் ஐஸ்கிரீம் கோனின் ஆரம் {a} cm, உயரம் {b} cm, மேலே அரைப் பந்து வடிவ ஸ்கூப் உள்ளது.","sw.cone2":"கூம்பு: {pi} × {a} × {a} × {b} ÷ 3 ≈ {Vc} cm³. ஸ்கூப் (அரைப் பந்து): ≈ {Vh} cm³.","sw.cone3":"மொத்த ஐஸ்கிரீம்: {Vc} + {Vh} ≈ <b>{V} cm³</b>. வேஃபர் சுமார் {C} cm².","sw.box1":"ஒரு பரிசுப் பெட்டி {a} cm நீளம், {b} cm அகலம், {c} cm உயரம்.","sw.box2":"கனஅளவு: {a} × {b} × {c} = <b>{V} cm³</b>.","sw.box3":"சுற்றும் தாள் 6 முகங்களை 3 சம ஜோடிகளாக மூடுகிறது: 2 × ({a} × {b} + {b} × {c} + {c} × {a}) = <b>{T} cm²</b>, மடிப்புகளுக்குச் சற்றுக் கூடுதல்.","sw.ball1":"கால்பந்து என்பது ஆரம் {a} cm உள்ள பந்து (கோளம்).","sw.ball2":"உள்ளே காற்று: 4 ÷ 3 × {pi} × {a} × {a} × {a} ≈ <b>{V} cm³</b>.","sw.ball3":"வெளியே தோல்: 4 × π × {a} × {a} ≈ <b>{T} cm²</b>, அதே ஆரமுள்ள 4 வட்டங்களின் பரப்பு.","sw.tryBox":"முயன்று பாருங்கள்: ஒரு பக்கத்தை இருமடங்காக்கி, கனஅளவு இருமடங்காவதைப் பாருங்கள்.","sw.tryR":"முயன்று பாருங்கள்: ஆரத்தை இருமடங்காக்கி, கனஅளவு ஆரத்தை விட மிக வேகமாக வளர்வதைப் பாருங்கள்.",
  "ex.sphere":"🌐 கவாலியேரி முறையில் கோளத்தின் கனஅளவு (அரைக்கோளம், உருளை − கூம்பு)",
  "sphere.la":"கோளத்தின் ஆரம்",
  "sphere.lb":"குறுக்குவெட்டின் உயரம்",
  "sphere.lc":"பயன்படவில்லை",
  "v.hs":"அரைக்கோளக் குறுக்குவெட்டின் ஆரம்",
  "v.A1":"அரைக்கோளக் குறுக்குவெட்டு",
  "v.A2":"வளையம் (உருளை − கூம்பு)",
  "v.Vhs":"அரைக்கோளம்",
  "t1.sphere":"இரண்டு திண்மங்களையும் உயரம் h = {h} cm இல் வெட்டுக (r = {a} cm). அரைக்கோளக் குறுக்குவெட்டு ஆரம் √(r² − h²) = {rs} cm உள்ள வட்டத்தட்டு, பரப்பு π(r² − h²) = {As} cm². கூம்பு நீக்கிய உருளையின் குறுக்குவெட்டு ஒரு வளையம்: πr² − πh² = {As} cm², அதே அளவு.",
  "t2.sphere":"உருளைக்குள் உள்ள கூம்பின் உச்சி கீழே உள்ளது, எனவே உயரம் h இல் அதன் ஆரம் h: அதனால்தான் வளையம் πr² − πh².",
  "t3.sphere":"ஒவ்வொரு உயரத்திலும் குறுக்குவெட்டுகள் சமம், எனவே கவாலியேரி கொள்கைப்படி கனஅளவுகள் சமம்: அரைக்கோளம் = πr³ − ⅓πr³ = ⅔πr³ = {V} cm³, முழுக் கோளம் ⁴⁄₃πr³.",
  "c.hemi":"அரைக்கோளம்",
  "c.ring":"உருளை − கூம்பு",
  "c.equal":"சம பரப்புகள்",
  "q1.sphere":"பலகையில்: r = {r} cm, உயரம் h = {h} cm இல் குறுக்குவெட்டு. அரைக்கோளக் குறுக்குவெட்டின் பரப்பையும், கூம்பு நீக்கிய உருளையின் வளையப் பரப்பையும் கண்டுபிடிக்கவும்.",
  "s.sphere":"அரைக்கோளக் குறுக்குவெட்டு: ஆரம்² = r² − h² (பித்தாகரஸ்), பரப்பு π(r² − h²)",
  "a.sphere":"இரண்டும் {A} cm²",
  "g1":"கவாலியேரி கொள்கை: ஒவ்வொரு உயரத்திலும் வெட்டுமுகப் பரப்புகள் சமமான திண்மங்களின் கனஅளவுகள் சமம். ஆரம் r உள்ள அரைக்கோளத்தை உயரம் h இல் வெட்டுக: வெட்டுமுகம் π(r² − h²). உருளையிலிருந்து (ஆரம் r, உயரம் r) கூம்பை நீக்கி வெட்டினால்: வளையம் πr² − πh², அதுவே! எனவே அரைக்கோளம் = உருளை − கூம்பு = πr³ − ⅓πr³ = ⅔πr³, கோளம் 4/3 πr³.","qc":"ஒரு அரைக்கோளமும் கூம்பு நீக்கிய உருளையும் ஆரம் {r} cm, உயரம் {r} cm கொண்டவை. உயரம் {h} cm இல் ஒவ்வொரு வெட்டுமுகப் பரப்பையும் கண்டு, கவாலியேரி கொள்கையால் அரைக்கோளத்தின் கனஅளவைக் காண்க.","sc1":"ஒவ்வொரு உயரத்திலும் சம வெட்டுமுகங்கள் → சம கனஅளவுகள் (கவாலியேரி)",
  "name":"கனஅளவும் புறப்பரப்பும்",
  "fsub":"உருளை πr²h · கூம்பு ⅓πr²h · கனச்செவ்வகம் l × b × h · கோளம் ⁴⁄₃πr³;  புறப்பரப்பு: உருளை 2πr(r + h), கூம்பு πrl, கனச்செவ்வகம் 2(lb + bh + hl), கோளம் 4πr²",
  "idea":"ஒரு திண்மத்துக்குள் எத்தனை அலகுக் கனசதுரங்கள் அடங்கும் என்பது கனஅளவு (cm³); அதை எத்தனை அலகுச் சதுரங்கள் மூடும் என்பது புறப்பரப்பு (cm²).",
  "p.a":"a: ஆரம் (அல்லது பெட்டியின் நீளம்)","p.b":"b: உயரம் (அல்லது பெட்டியின் அகலம்)","p.c":"c: பெட்டியின் உயரம்",
  "ex.tank":"🛢️ தண்ணீர்த் தொட்டி","ex.cone":"🍦 ஐஸ்கிரீம் கோன்","ex.box":"🎁 பரிசுப் பெட்டியைச் சுற்றுதல்","ex.ball":"⚽ கால்பந்து",
  "tank.la":"ஆரம்","tank.lb":"உயரம்","tank.lc":"—",
  "cone.la":"ஆரம்","cone.lb":"கூம்பின் உயரம்","cone.lc":"—",
  "box.la":"நீளம்","box.lb":"அகலம்","box.lc":"உயரம்",
  "ball.la":"ஆரம்","ball.lb":"—","ball.lc":"—",
  "v.V":"கனஅளவு V","v.litre":"கொள்ளளவு","v.C":"வளைபரப்பு","v.T":"மொத்தப் புறப்பரப்பு","v.l":"சாயுயரம்","v.Vc":"கூம்பு","v.Vh":"ஸ்கூப் (அரைக்கோளம்)","v.Vt":"மொத்த ஐஸ்கிரீம்","v.d":"விட்டம்","v.S":"புறப்பரப்பு",
  "t1.tank":"V = πr²h = π × {a}² × {b} = {V} cm³ = {L} லிட்டர் ({m3} m³).",
  "t1.cone":"கூம்பு: ⅓πr²h = {Vc} cm³; ஸ்கூப் (அரைக்கோளம்): ⅔πr³ = {Vh} cm³; மொத்தம் {V} cm³ ஐஸ்கிரீம்.",
  "t1.box":"V = l × b × h = {a} × {b} × {c} = {V} cm³.",
  "t1.ball":"V = ⁴⁄₃πr³ = ⁴⁄₃ × π × {a}³ = {V} cm³ காற்று.",
  "t2.tank":"வளைபரப்பு 2πrh = {C} cm²; மேல், கீழ் சேர்த்து மொத்தப் புறப்பரப்பு 2πr(r + h) = {T} cm² பிளாஸ்டிக்.",
  "t2.cone":"சாயுயரம் l = √(r² + h²) = {l} cm. வேஃபர் என்பது வளைபரப்பு: πrl = {C} cm².",
  "t2.box":"சுற்றும் காகிதம் = மொத்தப் புறப்பரப்பு 2(lb + bh + hl) = {T} cm², ஒன்றின்மேல் ஒன்று வர கொஞ்சம் கூடுதல்.",
  "t2.ball":"புறப்பரப்பு 4πr² = {T} cm²: அதே ஆரமுள்ள 4 வட்டங்களின் பரப்புக்குச் சமம்.",
  "t3.tank":"கேளுங்கள்: உயரத்தை மாற்றாமல் ஆரத்தை இருமடங்காக்கினால் எத்தனை மடங்கு தண்ணீர்? (4 மடங்கு, ஏனெனில் r வர்க்கமாகிறது.)",
  "t3.cone":"கேளுங்கள்: அதே r, h கொண்ட உருளையை இதுபோன்ற எத்தனை கூம்புகள் நிரப்பும்? (3.)",
  "t3.box":"கேளுங்கள்: அதே கனஅளவுள்ள கனசதுரத்துக்கு அதிகக் காகிதமா, குறைவா? (குறைவு: கனசதுரத்துக்குத் தன் கனஅளவுக்கு மிகக் குறைந்த புறப்பரப்பு.)",
  "t3.ball":"கேளுங்கள்: ஆரத்தை இருமடங்காக்கினால் தோல் எத்தனை மடங்கு, காற்று எத்தனை மடங்கு? (4 மடங்கு, 8 மடங்கு.)",
  "t4.tank":"1000 cm³ = 1 லிட்டர், 1 m³ = 1000 லிட்டர்: இந்தத் தொட்டியில் {L} லிட்டர் கொள்ளும்.",
  "t4.cone":"1 cm³ = 1 mL, எனவே இந்தக் கோனில் சுமார் {V} mL ஐஸ்கிரீம் கொள்ளும்.",
  "t4.box":"கனஅளவு கன அலகுகளில் (cm³), புறப்பரப்பு சதுர அலகுகளில் (cm²): ஒவ்வொரு பக்கத்தையும் இருமடங்காக்கினால் காகிதம் 4 மடங்கு, உள்ளே இடம் 8 மடங்கு.",
  "t4.ball":"அளவு-5 கால்பந்தின் பரிதி சுமார் 68–70 cm; எனவே அதன் ஆரம் சுமார் 11 cm.",
  "q1.tank":"பலகையில்: ஓர் உருளை வடிவத் தொட்டியின் ஆரம் {a} cm, உயரம் {b} cm. அதில் எத்தனை லிட்டர் தண்ணீர் கொள்ளும்?",
  "q1.cone":"பலகையில்: ஒரு ஐஸ்கிரீம் கோனின் ஆரம் {a} cm, உயரம் {b} cm; மேலே அதே ஆரமுள்ள ஐஸ்கிரீம் அரைக்கோளம் உள்ளது. மொத்த ஐஸ்கிரீமின் கனஅளவு காண்க.",
  "q1.box":"பலகையில்: ஒரு பரிசுப் பெட்டி {a} cm × {b} cm × {c} cm. அதன் கனஅளவையும் சுற்றத் தேவையான காகிதத்தையும் காண்க.",
  "q1.ball":"பலகையில்: ஒரு கால்பந்தின் ஆரம் {a} cm. அதன் கனஅளவையும் புறப்பரப்பையும் காண்க.",
  "s.litre":"{V} cm³ ÷ 1000 = {L} லிட்டர்","a.litre":"{L} லிட்டர்",
  "q2":"கனச்செவ்வக வடிவத் தண்ணீர்த் தொட்டி {l} m நீளம், {b} m அகலம், {h} m ஆழம். அதில் எத்தனை லிட்டர் கொள்ளும்?","s2":"1 m³ = 1000 லிட்டர்: {V} × 1000 = {L} லிட்டர்",
  "q3":"ஓர் உருளைத் தூணின் ஆரம் {r} cm, உயரம் {h} cm. வண்ணம் பூச வேண்டிய வளைபரப்பைக் காண்க (π = 22/7).",
  "q4":"ஒரு கூம்பின் ஆரம் {r} cm, உயரம் {h} cm. அதன் கனஅளவைக் காண்க (π = 22/7).",
  "und.d":"விட்டம் {d} cm","und.C":"பரிதி {C} cm",
  "c.holds":"{L} லிட்டர் கொள்ளும்","c.cone":"கூம்பு {v} cm³","c.scoop":"ஸ்கூப் {v} cm³","c.total":"மொத்தம் {v} cm³","c.paper":"காகிதம் {A} cm²","c.air":"உள்ளே காற்று {V} cm³",
  "ex.pyramid":"🔺 பிரமிடு மாதிரி: பட்டகத்தின் ⅓",
  "ex.slice":"🍦 கூம்பை வெட்டுதல்: குறுக்குவெட்டுகள்",
  "ex.stack":"🪙 நாணயக் குவியல்கள்: கவாலியேரி கொள்கை",
  "pyramid.la":"அடிப் பக்கம்",
  "pyramid.lb":"உயரம்",
  "pyramid.lc":"—",
  "slice.la":"ஆரம்",
  "slice.lb":"உயரம்",
  "slice.lc":"வெட்டு உயரம்",
  "stack.la":"நாணய ஆரம்",
  "stack.lb":"குவியல் உயரம்",
  "stack.lc":"சாய்வு",
  "v.prism":"அதே அடியில் பட்டகம்",
  "v.z":"வெட்டு உயரம் z",
  "v.rs":"வெட்டின் ஆரம்",
  "v.As":"வெட்டின் பரப்பு",
  "c.pours":"3 இல் {n} பிரமிடுகள் ஊற்றப்பட்டன",
  "c.third":"பட்டகம் a²h = {P} cm³ → பிரமிடு = ⅓",
  "c.section":"குறுக்குவெட்டு: வட்டம்",
  "c.straight":"நேரான குவியல்",
  "c.lean":"சாய்ந்த குவியல்",
  "c.cav":"ஒரே வெட்டுகள் → ஒரே கனஅளவு",
  "t1.pyramid":"{a} cm சதுர அடியும் {h} cm உயரமும் உள்ள பிரமிடு அதே அடியிலுள்ள பட்டகத்தின் ⅓ ஐ நிரப்பும்: V = ⅓ × {a}² × {h} = {V} cm³. மணலின் மூன்று பிரமிடுகள் பட்டகத்தை நிரப்பும்.",
  "t1.slice":"கூம்பை {z} cm உயரத்தில் வெட்டுக: ஒவ்வொரு கிடை வெட்டும் வட்டம், இங்கு ஆரம் {rs} cm, பரப்பு {As} cm². உச்சி வழியே செங்குத்து வெட்டு முக்கோணம்.",
  "t1.stack":"நாணயக் குவியலைச் சாய்க்க: ஒவ்வொரு நாணயத்தின் பரப்பும் அதே, எனவே கனஅளவு πr²h = {V} cm³ ஆகவே இருக்கும்.",
  "t5":"கவாலியேரி கொள்கை: இரண்டு திண்மங்களின் குறுக்குவெட்டுப் பரப்புகள் ஒவ்வொரு உயரத்திலும் சமம் எனில் கனஅளவுகள் சமம். அதனால்தான் சாய்ந்த உருளைக்கு V = πr²h.",
  "t6":"சுழற்சித் திண்மங்கள்: செவ்வகத்தை ஒரு பக்கம் பற்றிச் சுழற்றினால் → உருளை; செங்கோண முக்கோணத்தை ஒரு பக்கம் பற்றி → கூம்பு; அரைவட்டத்தை விட்டம் பற்றி → கோளம்.",
  "t7":"கனசதுர வெட்டுகள் சதுரம், செவ்வகம், முக்கோணம், அறுகோணம் கூட ஆகலாம்; அடிக்கு இணையான பிரமிடு வெட்டுகள் சிறிய சதுரங்கள்.",
  "q1.pyramid":"பலகையில்: சதுரப் பிரமிடின் அடிப் பக்கம் {a} cm, உயரம் {h} cm. கனஅளவு காண்க.",
  "q1.slice":"பலகையில்: கூம்பின் ஆரம் {r} cm, உயரம் {h} cm. அதை {z} cm உயரத்தில் அடிக்கு இணையாக வெட்டினர். வெட்டின் பரப்பு காண்க.",
  "s.slice":"வடிவொத்த முக்கோணங்கள்: மீதி உயரத்தின் விகிதத்தில் ஆரம் குறையும்",
  "q1.stack":"பலகையில்: {r} cm ஆர நாணயக் குவியல் {h} cm உயரம், சாய்ந்துள்ளது. கனஅளவு என்ன?",
  "s.cav":"ஒவ்வொரு நாணயமும் அதே வட்டம்: கவாலியேரி கொள்கை",
  "q5":"சதுரப் பிரமிடின் அடிப் பக்கம் {a} cm, உயரம் {h} cm. கனஅளவு காண்க.",
  "q6":"ஒரு பொம்மை அதே ஆரமுள்ள அரைக்கோளத்தின் மேல் கூம்பு (ஆரம் {r} cm, உயரம் {h} cm). மொத்தப் புறப்பரப்பு காண்க.",
  "q7":"குறைந்த உலோகத்தில் ஒரு டப்பாவில் {V} cm³ கொள்ள வேண்டும். ஆரமும் உயரமும் காண்க.",
  "s7":"உருளையின் புறப்பரப்பு h = 2r இல் மிகக் குறைவு"
 },
 kn:{
   "sw.pi":"π (ಪೈ, ಸುಮಾರು 3.14: ವೃತ್ತದ ಸುತ್ತ ಎಷ್ಟು ವ್ಯಾಸಗಳು ಹಿಡಿಯುತ್ತವೆ)","sw.idea":"<b>ಘನಫಲ</b> ಒಂದು ಘನವಸ್ತುವಿನಲ್ಲಿ ಹಿಡಿಯುವ 1 cm ಪುಟ್ಟ ಘನಗಳನ್ನು ಎಣಿಸುತ್ತದೆ (cm³); <b>ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ</b> ಅದರ ಹೊರಭಾಗವನ್ನು ಮುಚ್ಚುವ 1 cm ಚೌಕಗಳನ್ನು ಎಣಿಸುತ್ತದೆ (cm²).","sw.pyr1":"ಒಂದು ಪಿರಮಿಡ್ ಮಾದರಿಗೆ ಪ್ರತಿ ಬಾಹು {a} cm ಇರುವ ಚೌಕಾಕಾರದ ತಳವಿದೆ, ಅದರ ಎತ್ತರ {b} cm.","sw.pyr2":"ಅದೇ ತಳ ಮತ್ತು ಎತ್ತರದ ಪೆಟ್ಟಿಗೆಯ (ಪಟ್ಟಕ) ನಿಖರವಾಗಿ <b>ಮೂರನೇ ಒಂದು ಭಾಗ</b> ಪಿರಮಿಡ್‌ನಲ್ಲಿ ಹಿಡಿಯುತ್ತದೆ: ಮರಳಿನ ಮೂರು ಪಿರಮಿಡ್‌ಗಳು ಪೆಟ್ಟಿಗೆಯನ್ನು ತುಂಬುತ್ತವೆ.","sw.pyr3":"ಪೆಟ್ಟಿಗೆ: {a} × {a} × {b} {e1} {P} cm³. ಪಿರಮಿಡ್: {P} ÷ 3 {e2} <b>{V} cm³</b> (ಘನ ಸೆಂಟಿಮೀಟರ್).","sw.pyrTry":"ಪ್ರಯತ್ನಿಸಿ: ಎತ್ತರವನ್ನು ಇಮ್ಮಡಿ ಮಾಡಿದರೆ ಘನಫಲ ಇಮ್ಮಡಿಯಾಗುತ್ತದೆ; ತಳದ ಬಾಹುವನ್ನು ಇಮ್ಮಡಿ ಮಾಡಿದರೆ ಅದು 4 ಪಟ್ಟು ಬೆಳೆಯುತ್ತದೆ.","sw.sl1":"ಒಂದು ಐಸ್‌ಕ್ರೀಮ್ ಕೋನ್ ಅನ್ನು (ತ್ರಿಜ್ಯ {a} cm, ಎತ್ತರ {b} cm) ಅಗಲದ ತುದಿಯಿಂದ {z} cm ಎತ್ತರದಲ್ಲಿ ಅಡ್ಡವಾಗಿ ಕತ್ತರಿಸಲಾಗಿದೆ.","sw.sl2":"ಶಂಕುವಿನ ಪ್ರತಿ ಅಡ್ಡಛೇದ ಒಂದು <b>ವೃತ್ತ</b>; ತುದಿಯ ಕಡೆಗೆ ಅದು ಚಿಕ್ಕದಾಗುತ್ತದೆ. ತುದಿಯ ಮೂಲಕ ನೇರವಾಗಿ ಕೆಳಗೆ ಕತ್ತರಿಸಿದರೆ ತ್ರಿಭುಜ ಬರುತ್ತದೆ.","sw.slTip":"ಸರಿಯಾಗಿ ತುದಿಯಲ್ಲಿ ಛೇದ ಒಂದೇ ಬಿಂದುವಾಗಿ ಕುಗ್ಗುತ್ತದೆ: ತ್ರಿಜ್ಯ 0.","sw.sl3":"ಇಲ್ಲಿ ವೃತ್ತದ ತ್ರಿಜ್ಯ {rs} cm, ಆದ್ದರಿಂದ ಅದರ ವಿಸ್ತೀರ್ಣ {pi} × {rs} × {rs} ≈ <b>{A} cm²</b>.","sw.slTry":"ಪ್ರಯತ್ನಿಸಿ: ಛೇದದ ಎತ್ತರ ಹೆಚ್ಚಿಸಿ, ತುದಿಯಲ್ಲಿ ವೃತ್ತ ಬಿಂದುವಾಗಿ ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ.","sw.st1":"ತ್ರಿಜ್ಯ {a} cm ಇರುವ ನಾಣ್ಯಗಳ ರಾಶಿ {b} cm ಎತ್ತರ. ಈಗ ರಾಶಿಯನ್ನು ಓರೆ ಮಾಡಿ.","sw.cav":"<b>ಕವಲಿಯೇರಿಯ ಕಲ್ಪನೆ</b>: ಎರಡು ಘನವಸ್ತುಗಳಿಗೆ ಪ್ರತಿ ಎತ್ತರದಲ್ಲೂ ಸಮ ಛೇದಗಳಿದ್ದರೆ, ಅವುಗಳ ಘನಫಲ ಸಮ.","sw.st2":"ಓರೆ ಮಾಡುವುದರಿಂದ ಯಾವ ನಾಣ್ಯವೂ ಬದಲಾಗುವುದಿಲ್ಲ.","sw.st3":"ಆದ್ದರಿಂದ ಘನಫಲ {pi} × {a} × {a} × {b} ≈ <b>{V} cm³</b> ಆಗಿಯೇ ಇರುತ್ತದೆ, ಓರೆಯಾಗಿರಲಿ ಇಲ್ಲದಿರಲಿ.","sw.stTry":"ಪ್ರಯತ್ನಿಸಿ: ಓರೆಯ ಸ್ಲೈಡರ್ ಬದಲಿಸಿ: ರಾಶಿ ಓರೆಯಾಗುತ್ತದೆ, ಆದರೆ ಘನಫಲದ ಸಂಖ್ಯೆ ಬದಲಾಗುವುದಿಲ್ಲ.","sw.sp1":"ಅರ್ಧ ಚೆಂಡನ್ನು (ತ್ರಿಜ್ಯ {a} cm) ಒಂದು ಡಬ್ಬಿಯೊಂದಿಗೆ ಹೋಲಿಸಿ (ಅದೇ ತ್ರಿಜ್ಯ ಮತ್ತು ಎತ್ತರ), ಅದರಿಂದ ಒಂದು ಶಂಕುವನ್ನು ಕೊರೆದು ತೆಗೆಯಲಾಗಿದೆ. ಎರಡನ್ನೂ {h} cm ಎತ್ತರದಲ್ಲಿ ಕತ್ತರಿಸಿ.","sw.sp3":"ಎರಡೂ ಛೇದಗಳ ವಿಸ್ತೀರ್ಣ {A} cm² (π × ({a} × {a} − {h} × {h}), π ಸುಮಾರು 3.14). ಪ್ರತಿ ಎತ್ತರದಲ್ಲೂ ಸಮ, ಆದ್ದರಿಂದ ಅರ್ಧ ಚೆಂಡು = ಡಬ್ಬಿ − ಶಂಕು ≈ <b>{V} cm³</b>.","sw.spTry":"ಪ್ರಯತ್ನಿಸಿ: ಛೇದದ ಎತ್ತರ ಸರಿಸಿ: ಎರಡು ಚಿನ್ನದ ವಿಸ್ತೀರ್ಣಗಳು ಯಾವಾಗಲೂ ಸಮವಾಗಿರುತ್ತವೆ.","sw.tank1":"ಒಂದು ದುಂಡನೆಯ ನೀರಿನ ಟ್ಯಾಂಕ್ (ಸಿಲಿಂಡರ್) ತ್ರಿಜ್ಯ {a} cm (ಕೇಂದ್ರದಿಂದ ಅಂಚಿನವರೆಗೆ), ಎತ್ತರ {b} cm.","sw.tank2":"ತಳದ ವಿಸ್ತೀರ್ಣ × ಎತ್ತರ: {pi} × {a} × {a} × {b} ≈ <b>{V} cm³</b>. 1000 cm³ = 1 ಲೀಟರ್, ಆದ್ದರಿಂದ ಅದರಲ್ಲಿ ಸುಮಾರು {L} ಲೀಟರ್ ಹಿಡಿಯುತ್ತದೆ.","sw.tank3":"ಅದನ್ನು ಮಾಡಲು ಪ್ಲಾಸ್ಟಿಕ್ (ಬದಿಗಳು, ಮೇಲೆ, ತಳ): ಸುಮಾರು {T} cm².","sw.cone1":"ಒಂದು ಐಸ್‌ಕ್ರೀಮ್ ಕೋನ್ ತ್ರಿಜ್ಯ {a} cm, ಎತ್ತರ {b} cm, ಮೇಲೆ ಅರ್ಧ ಚೆಂಡಿನಂತಹ ಸ್ಕೂಪ್ ಇದೆ.","sw.cone2":"ಶಂಕು: {pi} × {a} × {a} × {b} ÷ 3 ≈ {Vc} cm³. ಸ್ಕೂಪ್ (ಅರ್ಧ ಚೆಂಡು): ≈ {Vh} cm³.","sw.cone3":"ಒಟ್ಟು ಐಸ್‌ಕ್ರೀಮ್: {Vc} + {Vh} ≈ <b>{V} cm³</b>. ವೇಫರ್ ಸುಮಾರು {C} cm².","sw.box1":"ಒಂದು ಉಡುಗೊರೆ ಪೆಟ್ಟಿಗೆ {a} cm ಉದ್ದ, {b} cm ಅಗಲ ಮತ್ತು {c} cm ಎತ್ತರ.","sw.box2":"ಘನಫಲ: {a} × {b} × {c} = <b>{V} cm³</b>.","sw.box3":"ಸುತ್ತುವ ಕಾಗದ 6 ಮುಖಗಳನ್ನು 3 ಸಮ ಜೋಡಿಗಳಾಗಿ ಮುಚ್ಚುತ್ತದೆ: 2 × ({a} × {b} + {b} × {c} + {c} × {a}) = <b>{T} cm²</b>, ಮಡಿಕೆಗಳಿಗೆ ಸ್ವಲ್ಪ ಹೆಚ್ಚು.","sw.ball1":"ಫುಟ್‌ಬಾಲ್ ತ್ರಿಜ್ಯ {a} cm ಇರುವ ಚೆಂಡು (ಗೋಳ).","sw.ball2":"ಒಳಗಿನ ಗಾಳಿ: 4 ÷ 3 × {pi} × {a} × {a} × {a} ≈ <b>{V} cm³</b>.","sw.ball3":"ಹೊರಗಿನ ಚರ್ಮ: 4 × π × {a} × {a} ≈ <b>{T} cm²</b>, ಅದೇ ತ್ರಿಜ್ಯದ 4 ವೃತ್ತಗಳ ವಿಸ್ತೀರ್ಣ.","sw.tryBox":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಬಾಹುವನ್ನು ಇಮ್ಮಡಿ ಮಾಡಿ, ಘನಫಲ ಇಮ್ಮಡಿಯಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryR":"ಪ್ರಯತ್ನಿಸಿ: ತ್ರಿಜ್ಯವನ್ನು ಇಮ್ಮಡಿ ಮಾಡಿ, ಘನಫಲ ತ್ರಿಜ್ಯಕ್ಕಿಂತ ತುಂಬಾ ವೇಗವಾಗಿ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.",
  "ex.sphere":"🌐 ಕ್ಯಾವಲಿಯೇರಿ ವಿಧಾನದಿಂದ ಗೋಳದ ಘನಫಲ (ಅರ್ಧಗೋಳ, ಸಿಲಿಂಡರ್ − ಶಂಕು)",
  "sphere.la":"ಗೋಳದ ತ್ರಿಜ್ಯ",
  "sphere.lb":"ಅಡ್ಡಛೇದದ ಎತ್ತರ",
  "sphere.lc":"ಬಳಸಿಲ್ಲ",
  "v.hs":"ಅರ್ಧಗೋಳದ ಅಡ್ಡಛೇದದ ತ್ರಿಜ್ಯ",
  "v.A1":"ಅರ್ಧಗೋಳದ ಅಡ್ಡಛೇದ",
  "v.A2":"ವಲಯ (ಸಿಲಿಂಡರ್ − ಶಂಕು)",
  "v.Vhs":"ಅರ್ಧಗೋಳ",
  "t1.sphere":"ಎರಡೂ ಘನಗಳನ್ನು ಎತ್ತರ h = {h} cm ನಲ್ಲಿ ಕತ್ತರಿಸಿ (r = {a} cm). ಅರ್ಧಗೋಳದ ಅಡ್ಡಛೇದ ತ್ರಿಜ್ಯ √(r² − h²) = {rs} cm ಇರುವ ತಟ್ಟೆ, ವಿಸ್ತೀರ್ಣ π(r² − h²) = {As} cm². ಶಂಕು ತೆಗೆದ ಸಿಲಿಂಡರ್‌ನ ಅಡ್ಡಛೇದ ಒಂದು ವಲಯ: πr² − πh² = {As} cm², ಅಷ್ಟೇ.",
  "t2.sphere":"ಸಿಲಿಂಡರ್ ಒಳಗಿನ ಶಂಕುವಿನ ಶೃಂಗ ಕೆಳಗಿದೆ, ಆದ್ದರಿಂದ ಎತ್ತರ h ನಲ್ಲಿ ಅದರ ತ್ರಿಜ್ಯ h: ಅದಕ್ಕೇ ವಲಯ πr² − πh².",
  "t3.sphere":"ಪ್ರತಿ ಎತ್ತರದಲ್ಲೂ ಅಡ್ಡಛೇದಗಳು ಸಮ, ಆದ್ದರಿಂದ ಕ್ಯಾವಲಿಯೇರಿ ತತ್ವದಿಂದ ಘನಫಲಗಳು ಸಮ: ಅರ್ಧಗೋಳ = πr³ − ⅓πr³ = ⅔πr³ = {V} cm³, ಪೂರ್ಣ ಗೋಳ ⁴⁄₃πr³.",
  "c.hemi":"ಅರ್ಧಗೋಳ",
  "c.ring":"ಸಿಲಿಂಡರ್ − ಶಂಕು",
  "c.equal":"ಸಮ ವಿಸ್ತೀರ್ಣಗಳು",
  "q1.sphere":"ಫಲಕದಲ್ಲಿ: r = {r} cm, ಎತ್ತರ h = {h} cm ನಲ್ಲಿ ಅಡ್ಡಛೇದ. ಅರ್ಧಗೋಳದ ಅಡ್ಡಛೇದ ಮತ್ತು ಶಂಕು ತೆಗೆದ ಸಿಲಿಂಡರ್‌ನ ವಲಯದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s.sphere":"ಅರ್ಧಗೋಳದ ಅಡ್ಡಛೇದ: ತ್ರಿಜ್ಯ² = r² − h² (ಪೈಥಾಗರಸ್), ವಿಸ್ತೀರ್ಣ π(r² − h²)",
  "a.sphere":"ಎರಡೂ {A} cm²",
  "g1":"ಕ್ಯಾವಲಿಯೇರಿ ತತ್ವ: ಪ್ರತಿ ಎತ್ತರದಲ್ಲಿ ಛೇದಗಳ ವಿಸ್ತೀರ್ಣ ಸಮವಿರುವ ಘನಗಳ ಘನಫಲಗಳು ಸಮ. ತ್ರಿಜ್ಯ r ನ ಅರ್ಧಗೋಳವನ್ನು ಎತ್ತರ h ನಲ್ಲಿ ಕತ್ತರಿಸಿ: ಛೇದ π(r² − h²). ಸಿಲಿಂಡರ್‌ನಿಂದ (ತ್ರಿಜ್ಯ r, ಎತ್ತರ r) ಶಂಕು ತೆಗೆದು ಕತ್ತರಿಸಿದರೆ: ಉಂಗುರ πr² − πh², ಅದೇ! ಆದ್ದರಿಂದ ಅರ್ಧಗೋಳ = ಸಿಲಿಂಡರ್ − ಶಂಕು = πr³ − ⅓πr³ = ⅔πr³, ಗೋಳ 4/3 πr³.","qc":"ಒಂದು ಅರ್ಧಗೋಳ ಮತ್ತು ಶಂಕು ತೆಗೆದ ಸಿಲಿಂಡರ್ ಎರಡರ ತ್ರಿಜ್ಯ {r} cm, ಎತ್ತರ {r} cm. ಎತ್ತರ {h} cm ನಲ್ಲಿ ಪ್ರತಿ ಛೇದದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿದು, ಕ್ಯಾವಲಿಯೇರಿ ತತ್ವದಿಂದ ಅರ್ಧಗೋಳದ ಘನಫಲ ಕಂಡುಹಿಡಿಯಿರಿ.","sc1":"ಪ್ರತಿ ಎತ್ತರದಲ್ಲಿ ಸಮ ಛೇದಗಳು → ಸಮ ಘನಫಲಗಳು (ಕ್ಯಾವಲಿಯೇರಿ)",
  "name":"ಘನಫಲ ಮತ್ತು ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ",
  "fsub":"ಸಿಲಿಂಡರ್ πr²h · ಶಂಕು ⅓πr²h · ಆಯತಘನ l × b × h · ಗೋಳ ⁴⁄₃πr³;  ಮೇಲ್ಮೈ: ಸಿಲಿಂಡರ್ 2πr(r + h), ಶಂಕು πrl, ಆಯತಘನ 2(lb + bh + hl), ಗೋಳ 4πr²",
  "idea":"ಘನಾಕೃತಿಯೊಳಗೆ ಎಷ್ಟು ಏಕಮಾನ ಘನಗಳು ಹಿಡಿಸುತ್ತವೆ ಎಂಬುದು ಘನಫಲ (cm³); ಅದನ್ನು ಎಷ್ಟು ಏಕಮಾನ ಚೌಕಗಳು ಮುಚ್ಚುತ್ತವೆ ಎಂಬುದು ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ (cm²).",
  "p.a":"a: ತ್ರಿಜ್ಯ (ಅಥವಾ ಪೆಟ್ಟಿಗೆಯ ಉದ್ದ)","p.b":"b: ಎತ್ತರ (ಅಥವಾ ಪೆಟ್ಟಿಗೆಯ ಅಗಲ)","p.c":"c: ಪೆಟ್ಟಿಗೆಯ ಎತ್ತರ",
  "ex.tank":"🛢️ ನೀರಿನ ಟ್ಯಾಂಕ್","ex.cone":"🍦 ಐಸ್‌ಕ್ರೀಮ್ ಕೋನ್","ex.box":"🎁 ಉಡುಗೊರೆ ಪೆಟ್ಟಿಗೆ ಸುತ್ತುವುದು","ex.ball":"⚽ ಫುಟ್‌ಬಾಲ್",
  "tank.la":"ತ್ರಿಜ್ಯ","tank.lb":"ಎತ್ತರ","tank.lc":"—",
  "cone.la":"ತ್ರಿಜ್ಯ","cone.lb":"ಶಂಕುವಿನ ಎತ್ತರ","cone.lc":"—",
  "box.la":"ಉದ್ದ","box.lb":"ಅಗಲ","box.lc":"ಎತ್ತರ",
  "ball.la":"ತ್ರಿಜ್ಯ","ball.lb":"—","ball.lc":"—",
  "v.V":"ಘನಫಲ V","v.litre":"ಧಾರಣಾ ಸಾಮರ್ಥ್ಯ","v.C":"ವಕ್ರ ಮೇಲ್ಮೈ","v.T":"ಪೂರ್ಣ ಮೇಲ್ಮೈ","v.l":"ಓರೆ ಎತ್ತರ","v.Vc":"ಶಂಕು","v.Vh":"ಸ್ಕೂಪ್ (ಅರ್ಧಗೋಳ)","v.Vt":"ಒಟ್ಟು ಐಸ್‌ಕ್ರೀಮ್","v.d":"ವ್ಯಾಸ","v.S":"ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ",
  "t1.tank":"V = πr²h = π × {a}² × {b} = {V} cm³ = {L} ಲೀಟರ್ ({m3} m³).",
  "t1.cone":"ಶಂಕು: ⅓πr²h = {Vc} cm³; ಸ್ಕೂಪ್ (ಅರ್ಧಗೋಳ): ⅔πr³ = {Vh} cm³; ಒಟ್ಟು {V} cm³ ಐಸ್‌ಕ್ರೀಮ್.",
  "t1.box":"V = l × b × h = {a} × {b} × {c} = {V} cm³.",
  "t1.ball":"V = ⁴⁄₃πr³ = ⁴⁄₃ × π × {a}³ = {V} cm³ ಗಾಳಿ.",
  "t2.tank":"ವಕ್ರ ಭಾಗ 2πrh = {C} cm²; ಮೇಲೆ ಮತ್ತು ಕೆಳಗೆ ಸೇರಿ ಪೂರ್ಣ ಮೇಲ್ಮೈ 2πr(r + h) = {T} cm² ಪ್ಲಾಸ್ಟಿಕ್.",
  "t2.cone":"ಓರೆ ಎತ್ತರ l = √(r² + h²) = {l} cm. ವೇಫರ್ ವಕ್ರ ಮೇಲ್ಮೈ: πrl = {C} cm².",
  "t2.box":"ಸುತ್ತುವ ಕಾಗದ = ಪೂರ್ಣ ಮೇಲ್ಮೈ 2(lb + bh + hl) = {T} cm², ಜೋಡಣೆಗೆ ಸ್ವಲ್ಪ ಹೆಚ್ಚು.",
  "t2.ball":"ಮೇಲ್ಮೈ 4πr² = {T} cm²: ಅದೇ ತ್ರಿಜ್ಯದ 4 ವೃತ್ತಗಳ ವಿಸ್ತೀರ್ಣಕ್ಕೆ ಸಮ.",
  "t3.tank":"ಕೇಳಿ: ಎತ್ತರ ಹಾಗೆಯೇ ಇಟ್ಟು ತ್ರಿಜ್ಯ ದುಪ್ಪಟ್ಟು ಮಾಡಿದರೆ ಎಷ್ಟು ಪಟ್ಟು ನೀರು? (4 ಪಟ್ಟು, ಏಕೆಂದರೆ r ವರ್ಗವಾಗುತ್ತದೆ.)",
  "t3.cone":"ಕೇಳಿ: ಅದೇ r, h ಇರುವ ಸಿಲಿಂಡರ್ ಅನ್ನು ಇಂತಹ ಎಷ್ಟು ಶಂಕುಗಳು ತುಂಬುತ್ತವೆ? (3.)",
  "t3.box":"ಕೇಳಿ: ಅದೇ ಘನಫಲದ ಘನಕ್ಕೆ ಹೆಚ್ಚು ಕಾಗದ ಬೇಕೇ ಕಡಿಮೆಯೇ? (ಕಡಿಮೆ: ಘನಕ್ಕೆ ತನ್ನ ಘನಫಲಕ್ಕೆ ಅತಿ ಕಡಿಮೆ ಮೇಲ್ಮೈ.)",
  "t3.ball":"ಕೇಳಿ: ತ್ರಿಜ್ಯ ದುಪ್ಪಟ್ಟಾದರೆ ಚರ್ಮ ಎಷ್ಟು ಪಟ್ಟು, ಗಾಳಿ ಎಷ್ಟು ಪಟ್ಟು? (4 ಪಟ್ಟು, 8 ಪಟ್ಟು.)",
  "t4.tank":"1000 cm³ = 1 ಲೀಟರ್, 1 m³ = 1000 ಲೀಟರ್: ಈ ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ {L} ಲೀಟರ್ ಹಿಡಿಸುತ್ತದೆ.",
  "t4.cone":"1 cm³ = 1 mL, ಆದ್ದರಿಂದ ಈ ಕೋನ್‌ನಲ್ಲಿ ಸುಮಾರು {V} mL ಐಸ್‌ಕ್ರೀಮ್ ಹಿಡಿಸುತ್ತದೆ.",
  "t4.box":"ಘನಫಲ ಘನ ಏಕಮಾನಗಳಲ್ಲಿ (cm³), ಮೇಲ್ಮೈ ಚದರ ಏಕಮಾನಗಳಲ್ಲಿ (cm²): ಪ್ರತಿ ಬಾಹು ದುಪ್ಪಟ್ಟಾದರೆ ಕಾಗದ 4 ಪಟ್ಟು, ಒಳಗಿನ ಜಾಗ 8 ಪಟ್ಟು.",
  "t4.ball":"ಗಾತ್ರ-5 ಫುಟ್‌ಬಾಲ್‌ನ ಪರಿಧಿ ಸುಮಾರು 68–70 cm, ಆದ್ದರಿಂದ ಅದರ ತ್ರಿಜ್ಯ ಸುಮಾರು 11 cm.",
  "q1.tank":"ಫಲಕದಲ್ಲಿ: ಸಿಲಿಂಡರ್ ಆಕಾರದ ಟ್ಯಾಂಕ್‌ನ ತ್ರಿಜ್ಯ {a} cm, ಎತ್ತರ {b} cm. ಅದರಲ್ಲಿ ಎಷ್ಟು ಲೀಟರ್ ನೀರು ಹಿಡಿಸುತ್ತದೆ?",
  "q1.cone":"ಫಲಕದಲ್ಲಿ: ಐಸ್‌ಕ್ರೀಮ್ ಕೋನ್‌ನ ತ್ರಿಜ್ಯ {a} cm, ಎತ್ತರ {b} cm; ಮೇಲೆ ಅದೇ ತ್ರಿಜ್ಯದ ಐಸ್‌ಕ್ರೀಮ್ ಅರ್ಧಗೋಳವಿದೆ. ಒಟ್ಟು ಐಸ್‌ಕ್ರೀಮ್‌ನ ಘನಫಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.box":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಉಡುಗೊರೆ ಪೆಟ್ಟಿಗೆ {a} cm × {b} cm × {c} cm. ಅದರ ಘನಫಲ ಮತ್ತು ಸುತ್ತಲು ಬೇಕಾದ ಕಾಗದ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.ball":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಫುಟ್‌ಬಾಲ್‌ನ ತ್ರಿಜ್ಯ {a} cm. ಅದರ ಘನಫಲ ಮತ್ತು ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s.litre":"{V} cm³ ÷ 1000 = {L} ಲೀಟರ್","a.litre":"{L} ಲೀಟರ್",
  "q2":"ಆಯತಘನಾಕಾರದ ನೀರಿನ ಟ್ಯಾಂಕ್ {l} m ಉದ್ದ, {b} m ಅಗಲ, {h} m ಆಳ. ಅದರಲ್ಲಿ ಎಷ್ಟು ಲೀಟರ್ ಹಿಡಿಸುತ್ತದೆ?","s2":"1 m³ = 1000 ಲೀಟರ್: {V} × 1000 = {L} ಲೀಟರ್",
  "q3":"ಸಿಲಿಂಡರ್ ಆಕಾರದ ಕಂಬದ ತ್ರಿಜ್ಯ {r} cm, ಎತ್ತರ {h} cm. ಬಣ್ಣ ಹಚ್ಚಬೇಕಾದ ವಕ್ರ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ (π = 22/7).",
  "q4":"ಒಂದು ಶಂಕುವಿನ ತ್ರಿಜ್ಯ {r} cm, ಎತ್ತರ {h} cm. ಅದರ ಘನಫಲ ಕಂಡುಹಿಡಿಯಿರಿ (π = 22/7).",
  "und.d":"ವ್ಯಾಸ {d} cm","und.C":"ಪರಿಧಿ {C} cm",
  "c.holds":"{L} ಲೀಟರ್ ಹಿಡಿಸುತ್ತದೆ","c.cone":"ಶಂಕು {v} cm³","c.scoop":"ಸ್ಕೂಪ್ {v} cm³","c.total":"ಒಟ್ಟು {v} cm³","c.paper":"ಕಾಗದ {A} cm²","c.air":"ಒಳಗಿನ ಗಾಳಿ {V} cm³",
  "ex.pyramid":"🔺 ಪಿರಮಿಡ್ ಮಾದರಿ: ಪಟ್ಟಕದ ⅓",
  "ex.slice":"🍦 ಶಂಕುವನ್ನು ಕತ್ತರಿಸುವುದು: ಅಡ್ಡಛೇದಗಳು",
  "ex.stack":"🪙 ನಾಣ್ಯಗಳ ರಾಶಿ: ಕವಲಿಯೇರಿ ತತ್ವ",
  "pyramid.la":"ಪಾದದ ಬಾಹು",
  "pyramid.lb":"ಎತ್ತರ",
  "pyramid.lc":"—",
  "slice.la":"ತ್ರಿಜ್ಯ",
  "slice.lb":"ಎತ್ತರ",
  "slice.lc":"ಕತ್ತರಿಸಿದ ಎತ್ತರ",
  "stack.la":"ನಾಣ್ಯದ ತ್ರಿಜ್ಯ",
  "stack.lb":"ರಾಶಿಯ ಎತ್ತರ",
  "stack.lc":"ಓರೆ",
  "v.prism":"ಅದೇ ಪಾದದ ಪಟ್ಟಕ",
  "v.z":"ಕತ್ತರಿಸಿದ ಎತ್ತರ z",
  "v.rs":"ಅಡ್ಡಛೇದದ ತ್ರಿಜ್ಯ",
  "v.As":"ಅಡ್ಡಛೇದದ ವಿಸ್ತೀರ್ಣ",
  "c.pours":"3 ರಲ್ಲಿ {n} ಪಿರಮಿಡ್ ಸುರಿಯಲಾಗಿದೆ",
  "c.third":"ಪಟ್ಟಕ a²h = {P} cm³ → ಪಿರಮಿಡ್ = ⅓",
  "c.section":"ಅಡ್ಡಛೇದ: ವೃತ್ತ",
  "c.straight":"ನೇರ ರಾಶಿ",
  "c.lean":"ಓರೆ ರಾಶಿ",
  "c.cav":"ಒಂದೇ ಅಡ್ಡಛೇದ → ಒಂದೇ ಘನಫಲ",
  "t1.pyramid":"{a} cm ಚೌಕ ಪಾದ, {h} cm ಎತ್ತರದ ಪಿರಮಿಡ್ ಅದೇ ಪಾದದ ಪಟ್ಟಕದ ⅓ ತುಂಬುತ್ತದೆ: V = ⅓ × {a}² × {h} = {V} cm³. ಮರಳಿನ ಮೂರು ಪಿರಮಿಡ್‌ಗಳು ಪಟ್ಟಕ ತುಂಬುತ್ತವೆ.",
  "t1.slice":"ಶಂಕುವನ್ನು {z} cm ಎತ್ತರದಲ್ಲಿ ಕತ್ತರಿಸಿ: ಪ್ರತಿ ಅಡ್ಡ ಕತ್ತರಿಕೆ ವೃತ್ತ, ಇಲ್ಲಿ ತ್ರಿಜ್ಯ {rs} cm, ವಿಸ್ತೀರ್ಣ {As} cm². ಶೃಂಗದ ಮೂಲಕ ಲಂಬ ಕತ್ತರಿಕೆ ತ್ರಿಭುಜ.",
  "t1.stack":"ನಾಣ್ಯಗಳ ರಾಶಿಯನ್ನು ಓರೆ ಮಾಡಿ: ಪ್ರತಿ ನಾಣ್ಯದ ವಿಸ್ತೀರ್ಣ ಅದೇ, ಆದ್ದರಿಂದ ಘನಫಲ πr²h = {V} cm³ ಆಗಿಯೇ ಇರುತ್ತದೆ.",
  "t5":"ಕವಲಿಯೇರಿ ತತ್ವ: ಎರಡು ಘನಗಳ ಅಡ್ಡಛೇದ ವಿಸ್ತೀರ್ಣಗಳು ಪ್ರತಿ ಎತ್ತರದಲ್ಲೂ ಸಮವಾದರೆ ಅವುಗಳ ಘನಫಲ ಸಮ. ಅದಕ್ಕೇ ಓರೆ ಸಿಲಿಂಡರ್‌ಗೆ V = πr²h.",
  "t6":"ಪರಿಭ್ರಮಣ ಘನಗಳು: ಆಯತವನ್ನು ಒಂದು ಬಾಹುವಿನ ಸುತ್ತ ತಿರುಗಿಸಿದರೆ → ಸಿಲಿಂಡರ್; ಲಂಬಕೋನ ತ್ರಿಭುಜವನ್ನು ಒಂದು ಬಾಹುವಿನ ಸುತ್ತ → ಶಂಕು; ಅರ್ಧವೃತ್ತವನ್ನು ವ್ಯಾಸದ ಸುತ್ತ → ಗೋಳ.",
  "t7":"ಘನದ ಅಡ್ಡಛೇದಗಳು ಚೌಕ, ಆಯತ, ತ್ರಿಭುಜ, ಷಡ್ಭುಜವೂ ಆಗಬಹುದು; ಪಾದಕ್ಕೆ ಸಮಾಂತರ ಪಿರಮಿಡ್ ಅಡ್ಡಛೇದಗಳು ಚಿಕ್ಕ ಚೌಕಗಳು.",
  "q1.pyramid":"ಫಲಕದಲ್ಲಿ: ಚೌಕ ಪಿರಮಿಡ್‌ನ ಪಾದದ ಬಾಹು {a} cm, ಎತ್ತರ {h} cm. ಘನಫಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.slice":"ಫಲಕದಲ್ಲಿ: ಶಂಕುವಿನ ತ್ರಿಜ್ಯ {r} cm, ಎತ್ತರ {h} cm. ಅದನ್ನು {z} cm ಎತ್ತರದಲ್ಲಿ ಪಾದಕ್ಕೆ ಸಮಾಂತರವಾಗಿ ಕತ್ತರಿಸಲಾಗಿದೆ. ಅಡ್ಡಛೇದದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s.slice":"ಸಮರೂಪ ತ್ರಿಭುಜಗಳು: ಉಳಿದ ಎತ್ತರದ ಅನುಪಾತದಲ್ಲಿ ತ್ರಿಜ್ಯ ಕಡಿಮೆಯಾಗುತ್ತದೆ",
  "q1.stack":"ಫಲಕದಲ್ಲಿ: {r} cm ತ್ರಿಜ್ಯದ ನಾಣ್ಯಗಳ ರಾಶಿ {h} cm ಎತ್ತರ, ಓರೆಯಾಗಿದೆ. ಅದರ ಘನಫಲ ಎಷ್ಟು?",
  "s.cav":"ಪ್ರತಿ ನಾಣ್ಯವೂ ಅದೇ ವೃತ್ತ: ಕವಲಿಯೇರಿ ತತ್ವ",
  "q5":"ಚೌಕ ಪಿರಮಿಡ್‌ನ ಪಾದದ ಬಾಹು {a} cm, ಎತ್ತರ {h} cm. ಘನಫಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6":"ಒಂದು ಆಟಿಕೆ ಅದೇ ತ್ರಿಜ್ಯದ ಅರ್ಧಗೋಳದ ಮೇಲೆ ಶಂಕು (ತ್ರಿಜ್ಯ {r} cm, ಎತ್ತರ {h} cm). ಒಟ್ಟು ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q7":"ಕಡಿಮೆ ಲೋಹದಿಂದ ಒಂದು ಡಬ್ಬಿಯಲ್ಲಿ {V} cm³ ಹಿಡಿಸಬೇಕು. ತ್ರಿಜ್ಯ ಮತ್ತು ಎತ್ತರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s7":"ಸಿಲಿಂಡರ್‌ನ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ h = 2r ನಲ್ಲಿ ಕನಿಷ್ಠ"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example; the other groups are read by parse()
kw:{
  en:{law:["volume","surface area","total surface","curved surface","cubic","cm³","capacity","cylindrical"," cone"," sphere","cuboid","hemisphere"],
    vb:["volume of a square pyramid","volume of a pyramid","cross-section of a cone","slice of a cone","cavalieri's principle"],ex:{sphere:["volume of a sphere", "hemisphere slice", "cylinder minus a cone", "cylinder minus cone", "cone removed"],pyramid:["pyramid","one third of the prism"],slice:["cone sliced","cross-section of a cone","solid of revolution"],stack:["cavalieri","stack of coins","stacks of coins","coins"],tank:["water tank","overhead tank","storage tank","cylindrical tank","litres","liters"],cone:["ice-cream","ice cream","cone","scoop","kulfi"],box:["gift box","box","wrapping","wrap ","present"],ball:["football","soccer ball","leather"]},
    param:{a:["radius"],b:["height"]},
    cm:["cm","centimet"],mm:["mm","millimet"],rad:["radius"],dia:["diameter","across"],high:["height","high","tall","deep"],circ:["circumference"],split:["and","with"]},
  es:{law:["volumen","área superficial","área total","área lateral","capacidad","cilindro","cilíndric","cono","esfera","prisma rectangular","semiesfera"],
    vb:["volumen de una pirámide","sección de un cono","principio de cavalieri"],ex:{sphere:["volumen de la esfera", "corte de la semiesfera", "cilindro menos", "cilindro sin el cono"],pyramid:["pirámide"],slice:["sección de un cono","sólido de revolución"],stack:["cavalieri","monedas"],tank:["tanque de agua","tinaco","depósito de agua","tanque"],cone:["cono de helado","helado","barquillo"],box:["caja de regalo","envolver","papel de regalo"],ball:["balón de fútbol","balón","pelota de fútbol"]},
    param:{a:["radio"]},
    cm:["centímetro"],mm:["milímetro"],rad:["radio"],dia:["diámetro"],high:["altura","alto","profundidad"],circ:["circunferencia"],split:["y","con"]},
  hi:{law:["आयतन","पृष्ठीय क्षेत्रफल","वक्र पृष्ठ","संपूर्ण पृष्ठ","धारिता","बेलन","शंकु","गोले","घनाभ","अर्धगोला"],
    vb:["पिरामिड का आयतन","शंकु की अनुप्रस्थ काट","कावालिएरी सिद्धांत"],ex:{sphere:["गोले का आयतन", "अर्धगोले की काट", "शंकु निकाला"],pyramid:["पिरामिड"],slice:["शंकु की अनुप्रस्थ काट","शंकु को काट"],stack:["कावालिएरी","सिक्कों"],tank:["पानी की टंकी","टंकी"],cone:["आइसक्रीम","कोन","कुल्फी"],box:["उपहार का डिब्बा","डिब्बा","डिब्बे","लपेट"],ball:["फ़ुटबॉल","फुटबॉल"]},
    param:{a:["त्रिज्या"]},
    cm:["सेमी","से.मी","सेंटीमीटर"],mm:["मिमी"],rad:["त्रिज्या"],dia:["व्यास"],high:["ऊँचाई","ऊंचाई","ऊँच","गहर"],circ:["परिधि"],split:["और"]},
  te:{law:["ఘనపరిమాణం","ఘనపరిమాణ","ఉపరితల వైశాల్యం","సంపూర్ణతల","వక్రతల","స్థూప","శంకువు","దీర్ఘఘనం","అర్ధగోళ"],
    vb:["పిరమిడ్ ఘనపరిమాణ","శంకువును ముక్కలు","కావలియేరి సూత్ర"],ex:{sphere:["గోళ ఘనపరిమాణం", "అర్ధగోళ అడ్డుకోత", "శంకువు తీసిన"],pyramid:["పిరమిడ్"],slice:["శంకువును ముక్కలు","శంకువు అడ్డుకోత"],stack:["కావలియేరి","నాణేల"],tank:["నీటి ట్యాంక్","ట్యాంకు","ట్యాంక్"],cone:["ఐస్‌క్రీమ్","ఐస్ క్రీమ్","ఐస్క్రీమ్","కోన్"],box:["బహుమతి పెట్టె","పెట్టె","చుట్టే కాగితం"],ball:["ఫుట్‌బాల్","ఫుట్ బాల్","ఫుట్బాల్"]},
    param:{a:["వ్యాసార్ధం"]},
    cm:["సెం.మీ","సెంమీ","సెంటీమీటర్"],mm:["మి.మీ"],rad:["వ్యాసార్ధ"],dia:["వ్యాసం"],high:["ఎత్తు","లోతు"],circ:["పరిధి"],split:["మరియు"]},
  ta:{law:["கனஅளவு","கன அளவு","புறப்பரப்பு","வளைபரப்பு","உருளை","கூம்பு","கனச்செவ்வகம்","அரைக்கோள"],
    vb:["பிரமிடின் கனஅளவு","கூம்பின் குறுக்குவெட்டு","கவாலியேரி கொள்கை"],ex:{sphere:["கோளத்தின் கனஅளவு", "அரைக்கோளக் குறுக்குவெட்டு", "கூம்பு நீக்கிய"],pyramid:["பிரமிடு"],slice:["கூம்பின் குறுக்குவெட்டு","கூம்பை வெட்டி"],stack:["கவாலியேரி","நாணயக் குவியல்"],tank:["தண்ணீர்த் தொட்டி","நீர்த்தொட்டி","தொட்டி"],cone:["ஐஸ்கிரீம்","கோன்","குல்பி"],box:["பரிசுப் பெட்டி","பெட்டி","சுற்றும் காகிதம்"],ball:["கால்பந்"]},
    param:{a:["ஆரம்"]},
    cm:["செ.மீ","சென்டிமீட்டர்"],mm:["மி.மீ"],rad:["ஆரம்"],dia:["விட்டம்"],high:["உயர","ஆழ"],circ:["பரிதி","சுற்றளவு"],split:["மற்றும்"]},
  kn:{law:["ಘನಫಲ","ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ","ಪೂರ್ಣ ಮೇಲ್ಮೈ","ವಕ್ರ ಮೇಲ್ಮೈ","ಸಿಲಿಂಡರ್ ಆಕಾರ","ಶಂಕು","ಆಯತಘನ","ಅರ್ಧಗೋಳ"],
    vb:["ಪಿರಮಿಡ್‌ನ ಘನಫಲ","ಶಂಕುವಿನ ಅಡ್ಡಛೇದ","ಕವಲಿಯೇರಿ ತತ್ವ"],ex:{sphere:["ಗೋಳದ ಘನಫಲ", "ಅರ್ಧಗೋಳದ ಅಡ್ಡಛೇದ", "ಶಂಕು ತೆಗೆದ"],pyramid:["ಪಿರಮಿಡ್"],slice:["ಶಂಕುವಿನ ಅಡ್ಡಛೇದ","ಶಂಕುವನ್ನು ಕತ್ತರಿಸಿ"],stack:["ಕವಲಿಯೇರಿ","ನಾಣ್ಯ"],tank:["ನೀರಿನ ಟ್ಯಾಂಕ್","ಟ್ಯಾಂಕ್","ತೊಟ್ಟಿ"],cone:["ಐಸ್‌ಕ್ರೀಮ್","ಐಸ್ ಕ್ರೀಮ್","ಐಸ್ಕ್ರೀಮ್"],box:["ಉಡುಗೊರೆ ಪೆಟ್ಟಿಗೆ","ಪೆಟ್ಟಿಗೆ","ಸುತ್ತುವ ಕಾಗದ"],ball:["ಫುಟ್‌ಬಾಲ್","ಫುಟ್ಬಾಲ್"]},
    param:{a:["ತ್ರಿಜ್ಯ"]},
    cm:["ಸೆಂ.ಮೀ","ಸೆಂಮೀ","ಸೆಂಟಿಮೀಟರ್"],mm:["ಮಿ.ಮೀ"],rad:["ತ್ರಿಜ್ಯ"],dia:["ವ್ಯಾಸ"],high:["ಎತ್ತರ","ಆಳ"],circ:["ಪರಿಧಿ"],split:["ಮತ್ತು"]}
}
});
})(window.TB);
