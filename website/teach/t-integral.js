// Area Under a Curve (Integration) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='integral', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const nice=v=>{ v=Math.max(v,1e-9); const e=Math.pow(10,Math.floor(Math.log10(v))), f=v/e; return (f<=1?1:f<=2?2:f<=5?5:10)*e; };
const PW=['','t','t²','t³'];
// "−0.05t² + 1.2t − 5.4" from [coefficient, power] pairs (highest power first; 0 when all are zero)
const poly=cs=>{ let s=''; cs.forEach(([k,pw])=>{ if(Math.abs(k)<1e-12) return; const m=Math.abs(k), num=(Math.abs(m-1)<1e-12&&pw)?'':fmt(m);
  s+=s?(k<0?' − ':' + ')+num+PW[pw]:(k<0?'−':'')+num+PW[pw]; }); return s||'0'; };
// read "= −0.2t² + 3t" (or x, ^2) from a prompt → {a,b,c,start,end}
function readPoly(q){ const re=/=/g; let m;
  while((m=re.exec(q))){ let i=m.index+1, a=0,b=0,c=0, terms=0, hasVar=false; const sk=()=>{ while(q[i]===' ') i++; };
    for(;;){ sk(); const j=i; let sign=1;
      if(q[i]==='+'){ i++; sk(); } else if(q[i]==='-'||q[i]==='−'){ sign=-1; i++; sk(); } else if(terms) break;
      const nm=/^\d+(?:\.\d+)?/.exec(q.slice(i)); let k=null; if(nm){ k=+nm[0]; i+=nm[0].length; sk(); }
      let pw=0; if((q[i]==='t'||q[i]==='x')&&!/[a-zऀ-෿]/.test(q[i+1]||'')){ i++; pw=1; sk(); if(q[i]==='²'){ pw=2; i++; } else if(q[i]==='^'&&q[i+1]==='2'){ pw=2; i+=2; } }
      if(k==null&&!pw){ i=j; break; } if(k==null) k=1;
      if(pw===2) a+=sign*k; else if(pw===1) b+=sign*k; else c+=sign*k; if(pw) hasVar=true; terms++; }
    if(hasVar) return {a,b,c,start:m.index,end:i}; }
  return null; }
const LOOK={speed:{ic:'🚴',span:10},tap:{ic:'🪣',span:15},solar:{ic:'☀️',span:24},rain:{ic:'🌧️',span:6}};
// modes: area under f · splitting/reversing limits (properties) · area between f and g (curve and line, or two curves) · ellipse/circle area
const M=['∫ f','∫ₐᶜ + ∫ᶜᵇ','∫ (f − g)','⬭ πab','Σ f(tᵢ)Δt','A(x) = ∫ₐˣ f(t) dt','f̄ = ∫ f ÷ (b − a)','v(t): ∫ v dt, ∫ |v| dt'], md=v=>Math.max(0,M.indexOf(v)), G0={m:M[0],gk:0,gd:0,ge:0,ea:4,eb:3,rn:8};
const eT=(ex,k)=>tx(ex.id+'.'+k);   // per-example words (units, axis titles)
TB.topic({
id:ID, subj:'math', ord:27, short:"A = ∫ f(t) dt",
hint:[],
route:[{kw:'avw',s:40},{kw:'pmw',s:40},{kw:'acw',s:40},{kw:'rsw',s:20},{re:'∫|integra|area under|under the (curve|graph)|area between (the|two) curves', kw:'ib', s:10},
  {re:'^(?=[\\s\\S]*(integra|∫|समाकल|సమాకల|தொகையீ|ಅನುಕಲನ))(?=[\\s\\S]*(ellip|elíp|elip|circle|círcul|दीर्घवृत्त|वृत्त|దీర్ఘవృత్త|వృత్త|நீள்வட்ட|வட்ட|ದೀರ್ಘವೃತ್ತ|ವೃತ್ತ))', s:30}],   // an integral of an ellipse/circle area beats the Conics x²/a² boost   // "area under the curve" / integral words (any language) beat motion graphs, area of shapes and rainfall statistics
formula:'∫ₐᵇ f(t) dt = F(b) − F(a)',
params:{ a:{l:'p.a',u:'',min:-2,max:2,step:0.01}, b:{l:'p.b',u:'',min:-20,max:20,step:0.1}, c:{l:'p.c',u:'',min:-50,max:100,step:0.1}, x1:{l:'p.x1',u:'',min:0,max:48,step:0.5}, x2:{l:'p.x2',u:'',min:0,max:48,step:0.5},
  m:{l:'p.m',choice:M}, gk:{l:'p.gk',u:'',min:-2,max:2,step:0.01}, gd:{l:'p.gd',u:'',min:-20,max:20,step:0.1}, ge:{l:'p.ge',u:'',min:-50,max:100,step:0.1},
  ea:{l:'p.ea',u:'m',min:0.5,max:60,step:0.5}, eb:{l:'p.eb',u:'m',min:0.5,max:60,step:0.5}, rn:{l:'p.rn',u:'',min:2,max:40,step:1} },
examples:[
  {id:'speed',set:Object.assign({a:0,b:2,c:4,x1:0,x2:10},G0)},
  {id:'tap',set:Object.assign({a:-0.2,b:3,c:0,x1:0,x2:15},G0)},
  {id:'solar',set:Object.assign({a:-0.05,b:1.2,c:-5.4,x1:6,x2:18},G0)},
  {id:'rain',set:Object.assign({a:0.25,b:0,c:1,x1:0,x2:6},G0)}
],
calc(p){ const r=this.calc0(p), f=v=>(+p.a||0)*v*v+(+p.b||0)*v+(+p.c||0), n=clamp(Math.round(+p.rn||8),2,40), lo=r.lo, hi=r.hi, w=(hi-lo)/n;
  let L=0,R=0,Mi=0; for(let i=0;i<n;i++){ L+=f(lo+i*w)*w; R+=f(lo+(i+1)*w)*w; Mi+=f(lo+(i+0.5)*w)*w; }
  let D=0; const N=400, h=(hi-lo)/N; for(let i=0;i<N;i++) D+=Math.abs(f(lo+(i+0.5)*h))*h;
  // G4: where f(t) = f̄ (average value) and where v(t) = 0 (particle turns), inside [lo, hi]
  const qr=(A0,B0,C0)=>{ if(Math.abs(A0)<1e-12) return Math.abs(B0)<1e-12?[]:[-C0/B0]; const D0=B0*B0-4*A0*C0; if(D0<0) return []; const q0=Math.sqrt(D0); return [(-B0-q0)/(2*A0),(-B0+q0)/(2*A0)].sort((u,v)=>u-v); };
  const inI=v=>v>=lo-1e-9&&v<=hi+1e-9, pa=+p.a||0, pb=+p.b||0, pc=+p.c||0;
  r.cav=qr(pa,pb,pc-r.avg).filter(inI); r.vz=qr(pa,pb,pc).filter(v=>v>lo+1e-9&&v<hi-1e-9);
  return Object.assign(r,{Fx:v=>(+p.a||0)*v*v*v/3+(+p.b||0)*v*v/2+(+p.c||0)*v,f,rn:n,rw:w,RL:L,RR:R,RM:Mi,RT:(L+R)/2,D,xm:(lo+hi)/2}); },
calc0(p){ const n=(k,d)=>{ const v=+p[k]; return isFinite(v)?v:d; }, a=n('a',0), b=n('b',0), cc=n('c',0), m=md(p.m);
  const f=v=>a*v*v+b*v+cc, F=v=>a*v*v*v/3+b*v*v/2+cc*v, x1=n('x1',0), x2=n('x2',10), lo=Math.min(x1,x2), hi=Math.max(x1,x2), A=F(hi)-F(lo);
  let S=0; const N=8, w=(hi-lo)/N; for(let i=0;i<N;i++) S+=f(lo+(i+0.5)*w)*w;
  const mid=(lo+hi)/2, A1=F(mid)-F(lo), A2=F(hi)-F(mid);
  // between f and g = gk t² + gd t + ge: h = f − g, its real roots, and the unsigned area (split where the curves cross)
  const gk=n('gk',0), gd=n('gd',0), ge=n('ge',0), ha=a-gk, hb=b-gd, hc=cc-ge, H=v=>ha*v*v*v/3+hb*v*v/2+hc*v; let roots=[];
  if(Math.abs(ha)<1e-12){ if(Math.abs(hb)>1e-12) roots=[-hc/hb]; } else { const D=hb*hb-4*ha*hc; if(D>=0){ const s=Math.sqrt(D); roots=[(-hb-s)/(2*ha),(-hb+s)/(2*ha)].sort((u,v)=>u-v); if(D<1e-12) roots=[roots[0]]; } }
  const cut=[lo].concat(roots.filter(v=>v>lo+1e-9&&v<hi-1e-9),[hi]); let Ab=0; for(let i=0;i+1<cut.length;i++) Ab+=Math.abs(H(cut[i+1])-H(cut[i]));
  const ea=clamp(n('ea',4),0.5,60), eb=clamp(n('eb',3),0.5,60);
  return {m,lo,hi,A,S,Flo:F(lo),Fhi:F(hi),avg:hi>lo?A/(hi-lo):f(lo),mid,A1,A2,gk,gd,ge,ha,hb,hc,roots,cut,Ab,Ah:H(hi)-H(lo),ea,eb,E:Math.PI*ea*eb}; },
vals(p,r,ex){ const tu=eT(ex,'tu'), fp0='f(t) = '+poly([[p.a,2],[p.b,1],[p.c,0]]);
  if(r.m===4) return [[tx('v.f'),fp0],['n, Δt',r.rn+', '+fmt(r.rw,3)+' '+eT(ex,'xu')],['L'+r.rn,fmt(r.RL,4)+' '+tu],['R'+r.rn,fmt(r.RR,4)+' '+tu],['M'+r.rn,fmt(r.RM,4)+' '+tu],['T'+r.rn,fmt(r.RT,4)+' '+tu],['∫',fmt(r.A,4)+' '+tu]];
  if(r.m===6) return [[tx('v.f'),fp0],[tx('v.lim'),fmt(r.lo)+' → '+fmt(r.hi)+' '+eT(ex,'xu')],['∫',fmt(r.A,4)+' '+tu],[tx('v.avg'),fmt(r.avg,4)+' '+eT(ex,'ru')],['f(c) = f̄',r.cav.length?r.cav.map(v=>'c = '+fmt(v,3)).join(', '):'—']];
  if(r.m===7) return [['v(t)',poly([[p.a,2],[p.b,1],[p.c,0]])+' m/s'],['t',fmt(r.lo)+' → '+fmt(r.hi)+' s'],[tx('v.disp'),fmt(r.A,4)+' m'],[tx('v.dist'),fmt(r.D,4)+' m'],[tx('v.turn'),r.vz.length?r.vz.map(v=>'t = '+fmt(v,3)).join(', '):'—']];
  if(r.m===5) return [[tx('v.f'),fp0],['x',fmt(r.xm)+' '+eT(ex,'xu')],['A(x)',fmt(r.Fx(r.xm)-r.Flo,4)+' '+tu],["A′(x) = f(x)",fmt(r.f(r.xm),4)+' '+eT(ex,'ru')],['A(b)',fmt(r.A,4)+' '+tu]];
  return this.vals0(p,r,ex,tu); },
vals0(p,r,ex,tu0){ const tu=eT(ex,'tu'), ru=eT(ex,'ru'), fp='f(t) = '+poly([[p.a,2],[p.b,1],[p.c,0]]), lim=[tx('v.lim'),fmt(r.lo)+' → '+fmt(r.hi)+' '+eT(ex,'xu')];
  if(r.m===1) return [[tx('v.f'),fp],lim,['c',fmt(r.mid)],['∫ₐᶜ',fmt(r.A1)+' '+tu],['∫ᶜᵇ',fmt(r.A2)+' '+tu],[tx('v.area'),fmt(r.A)+' '+tu],['∫ᵇₐ',fmt(-r.A)+' '+tu]];
  if(r.m===2) return [['f(t)',poly([[p.a,2],[p.b,1],[p.c,0]])],['g(t)',poly([[r.gk,2],[r.gd,1],[r.ge,0]])],['f − g',poly([[r.ha,2],[r.hb,1],[r.hc,0]])],
    [tx('v.meet'),r.roots.length?r.roots.map(v=>'t = '+fmt(v)).join(', '):'—'],lim,[tx('v.area'),fmt(r.Ab)+' '+tu]];
  if(r.m===3) return [['x²/a² + y²/b² = 1','a = '+fmt(r.ea)+' m, b = '+fmt(r.eb)+' m'],['y','(b/a)√(a² − x²)'],[tx('v.quarter'),fmt(r.E/4)+' m²'],[tx('v.area'),'πab = '+fmt(r.E)+' m²']];
  return [[tx('v.f'),fp],[tx('v.F'),'F(t) = '+poly([[p.a/3,3],[p.b/2,2],[p.c,1]])],lim,
    ['F(b) − F(a)',`${fmt(r.Fhi)} − ${r.Flo<0?'('+fmt(r.Flo)+')':fmt(r.Flo)}`],[tx('v.area'),fmt(r.A)+' '+tu],[tx('v.avg'),fmt(r.avg)+' '+ru]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const tu=eT(ex,'tu'), ru=eT(ex,'ru'), xu=eT(ex,'xu'), q=eT(ex,'q'), m=v=>fmt(v).replace(/^-/,'−'), lo=fmt(r.lo), hi=fmt(r.hi), out=[], fp=poly([[p.a,2],[p.b,1],[p.c,0]]), S=(k,v)=>tx('sw.'+k,v), and=' '+S('and')+' ';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers, units and formulas are filled in with {placeholders}.
  const v={tu,ru,xu,fp,lo,hi,A:m(r.A)};
  if(r.m===3){ out.push(S('ell1',{L:fmt(2*r.ea),Wd:fmt(2*r.eb),a:fmt(r.ea),b:fmt(r.eb)}));
    out.push(S('ell2'));
    out.push(S('ell3',{a:fmt(r.ea),b:fmt(r.eb),E:fmt(r.E)})+(Math.abs(r.ea-r.eb)<1e-9?' '+S('circle'):''));
    out.push(S('tryEll')); return out; }
  if(r.m===7){ out.push(S('mv1',v));
    out.push(S('mv2'));
    out.push(S('mv3',{A:m(r.A),D:fmt(r.D)}));
    out.push(r.vz.length?S('turn',{t:r.vz.map(v=>fmt(v,2)).join(and)}):S('noTurn'));
    out.push(S('tryMv')); return out; }
  out.push((['speed','tap','solar','rain'].includes(ex.id)?S('ex.'+ex.id,v):undefined)+' '+S('look',v));
  out.push(S('idea'));
  if(r.m===4){ out.push(S('rs1',Object.assign({n:r.rn,w:fmt(r.rw,3),RL:m(r.RL),RR:m(r.RR),RM:m(r.RM)},v)));
    out.push(S('rs2',v));
    out.push(S('tryRs')); return out; }
  if(r.m===5){ out.push(S('ft1',Object.assign({xm:fmt(r.xm),Ax:m(r.Fx(r.xm)-r.Flo)},v)));
    out.push(S('ft2',{xm:fmt(r.xm),fx:m(r.f(r.xm)),ru}));
    out.push(S('tryFt')); return out; }
  if(r.m===2){ out.push(S('btw1'));
    out.push(S('btw2',{lo,hi,Ab:fmt(r.Ab),tu})+(()=>{ const x=r.roots.filter(v=>v>=r.lo&&v<=r.hi); return x.length?' '+S('cross',{t:x.map(v=>m(v)).join(and)}):''; })());
    out.push(S('tryBtw')); return out; }
  if(r.hi-r.lo<1e-9){ out.push(S('zero',v)); out.push(S('tryZero')); return out; }
  out.push(S('sum8',Object.assign({S:m(r.S)},v))+(r.A<0?' '+S('neg'):''));
  out.push(r.m===1?S('split',Object.assign({mid:fmt(r.mid),A1:m(r.A1),A2:m(r.A2),nA:m(-r.A)},v))
    :r.m===6?S('avg',Object.assign({T:fmt(r.hi-r.lo),avg:m(r.avg)},v))
    :S('steady',Object.assign({T:fmt(r.hi-r.lo),avg:m(r.avg)},v)));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const tu=eT(ex,'tu'), ru=eT(ex,'ru'), xu=eT(ex,'xu'), o={n:r.rn,w:fmt(r.rw,3),L:fmt(r.RL,4),R:fmt(r.RR,4),M:fmt(r.RM,4),T:fmt(r.RT,4),A:fmt(r.A,4),tu,ru,xu,x:fmt(r.xm),Ax:fmt(r.Fx(r.xm)-r.Flo,4),fx:fmt(r.f(r.xm),4),avg:fmt(r.avg,4),D:fmt(r.D,4)};
  o.rw=fmt(r.rw,3); o.lo=fmt(r.lo); o.hi=fmt(r.hi); o.w=fmt(r.hi-r.lo); o.c=r.cav.map(v=>fmt(v,3)).join(', ')||'—'; o.z=r.vz.map(v=>fmt(v,3)).join(', '); o.f=poly([[p.a,2],[p.b,1],[p.c,0]]);
  const base=r.m===4?[tx('tr1',o),tx('tr2'),tx('tr3')]:r.m===5?[tx('ta1',o),tx('ta2',o),tx('ta3')]
    :r.m===6?[tx('av.t1',o),tx('av.t2',o),tx('av.t3',o),tx('av.t4')]
    :r.m===7?[tx('pm.t1',o),tx(r.vz.length?'pm.t2':'pm.t2n',o),tx('pm.t3',o),tx('pm.t4')]:this.talk0(p,r,ex);
  return base.concat([tx('tavg',o),tx('tdist',o),tx('tprop')]); },
talk0(p,r,ex){ const k={q:eT(ex,'q'),lo:fmt(r.lo),hi:fmt(r.hi),xu:eT(ex,'xu'),F:poly([[p.a/3,3],[p.b/2,2],[p.c,1]]),A:fmt(r.A),nA:fmt(-r.A),tu:eT(ex,'tu'),S:fmt(r.S),avg:fmt(r.avg),
    c:fmt(r.mid),A1:fmt(r.A1),A2:fmt(r.A2),Ab:fmt(r.Ab),Ah:fmt(r.Ah),rt:r.roots.map(v=>fmt(v)).join(', '),a:fmt(r.ea),b:fmt(r.eb),a2:fmt(r.ea*r.ea),b2:fmt(r.eb*r.eb),Q:fmt(r.E/4),E:fmt(r.E),ratio:fmt(r.eb/r.ea,3)};
  const t4=tx('t4.'+ex.id,k);
  if(r.m===1) return [tx('m1.t1',k),tx('m1.t2',k),tx('m1.t3',k),tx('m1.t4',k),t4];
  if(r.m===2) return [tx('m2.t1',k),tx(r.roots.length?'m2.t2':'m2.t2n',k),tx('m2.t3',k),tx('m2.t4',k),tx('m2.t5',k),tx('m2.t6',k)];
  if(r.m===3) return [tx('m3.t1',k),tx('m3.t2',k),tx('m3.t3',k),tx('m3.t4',k),tx('m3.t5',k)];
  return [tx('t1',k),tx('t2',k),tx('t3',k),t4,tx('t5',k)]; },
draw(c,W,H,p,r,t,ex){ if(r.m===6||r.m===7) return this.drawAV(c,W,H,p,r,t,ex); if(r.m>=4) return this.drawRS(c,W,H,p,r,t,ex);
  const LK=LOOK[ex.id]||LOOK.speed, fin=t>=999, T=8, ph=fin?1:(t%T)/T, f=v=>p.a*v*v+p.b*v+p.c, F=v=>p.a*v*v*v/3+p.b*v*v/2+p.c*v, g=v=>r.gk*v*v+r.gd*v+r.ge, tu=eT(ex,'tu');
  sky(c,W,H,THEME.sky2,THEME.sky);
  c.fillStyle=THEME.panel; rr(c,20,70,636,460,14); c.fill();
  const px=672, pw=270; c.fillStyle=THEME.panel; rr(c,px,70,pw,460,14); c.fill();
  c.font='44px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=THEME.ink; c.fillText(LK.ic,px+44,118);
  const k=fin?1:clamp(ph/0.55,0,1);
  if(r.m===3){ // the ellipse: strips fill the first quarter, then the whole ellipse
    const cx=338, cy=300, s=Math.min(280/r.ea,200/r.eb), A=r.ea*s, B=r.eb*s, xe=r.ea*k;
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(cx-300,cy); c.lineTo(cx+300,cy); c.moveTo(cx,cy+215); c.lineTo(cx,cy-215); c.stroke();
    if(ex.id==='speed'){ c.fillStyle='rgba(76,175,80,0.35)'; c.beginPath(); c.ellipse(cx,cy,A,B,0,0,7); c.fill(); }
    c.fillStyle=THEME.good; c.globalAlpha=0.5; c.beginPath(); c.moveTo(cx,cy); for(let i=0;i<=40;i++){ const x=xe*i/40; c.lineTo(cx+x*s,cy-(r.eb/r.ea)*Math.sqrt(Math.max(0,r.ea*r.ea-x*x))*s); } c.lineTo(cx+xe*s,cy); c.closePath(); c.fill();
    if(k>=1){ c.globalAlpha=fin?0.3:0.3*clamp((ph-0.55)/0.2,0,1); c.beginPath(); c.ellipse(cx,cy,A,B,0,0,7); c.fill(); }
    c.globalAlpha=1; c.strokeStyle=ex.id==='speed'?'#c0503a':THEME.vel; c.lineWidth=ex.id==='speed'?8:4; c.beginPath(); c.ellipse(cx,cy,A,B,0,0,7); c.stroke();
    c.strokeStyle=THEME.ink; c.lineWidth=1.5; for(let i=1;i<8;i++){ const x=r.ea*i/8; if(x>xe) break; const y=(r.eb/r.ea)*Math.sqrt(r.ea*r.ea-x*x); c.beginPath(); c.moveTo(cx+x*s,cy); c.lineTo(cx+x*s,cy-y*s); c.stroke(); }
    label(c,'a = '+fmt(r.ea)+' m',cx+A/2,cy+20,THEME.gold,14); label(c,'b = '+fmt(r.eb)+' m',cx-58,cy-B/2,THEME.gold,14);
    label(c,'∫ = '+fmt(r.E/4*k)+' m²',clamp(cx+A*0.4,120,560),clamp(cy-B*0.4,110,490),THEME.ink,15);
    label(c,'4 ∫₀ᵃ (b/a)√(a² − x²) dx',px+pw/2,210,THEME.muted,14); label(c,'= π × a × b',px+pw/2,250,THEME.muted,15);
    label(c,'= '+fmt(r.E)+' m²',px+pw/2,300,THEME.good,18); label(c,tx(Math.abs(r.ea-r.eb)<1e-9?'c.circ':'c.ell'),px+pw/2,380,THEME.gold,15);
    readout(c,[tx('c.m3'),'A = πab = '+fmt(r.E)+' m²'],16,10); return; }
  const tg=Math.max(LK.span||10,r.hi,1), xs=nice(tg/5), xmax=xs*Math.ceil(tg/xs-1e-9); let lo=0, hi=0;
  for(let i=0;i<=60;i++){ const v=f(xmax*i/60); lo=Math.min(lo,v); hi=Math.max(hi,v); if(r.m===2){ const u=g(xmax*i/60); lo=Math.min(lo,u); hi=Math.max(hi,u); } } if(hi-lo<1e-9) hi=lo+1;
  const ys=nice((hi-lo)/5), y0=Math.floor(lo/ys)*ys, y1=Math.ceil(hi/ys)*ys;
  const gx=96, gy=460, gw=540, gh=360, X=v=>gx+gw*v/xmax, Y=v=>gy-gh*(v-y0)/(y1-y0);
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let i=0;i*xs<=xmax+1e-9;i++){ c.beginPath(); c.moveTo(X(xs*i),gy); c.lineTo(X(xs*i),gy-gh); c.stroke(); }
  for(let v=y0;v<=y1+1e-9;v+=ys){ c.beginPath(); c.moveTo(gx,Y(v)); c.lineTo(gx+gw,Y(v)); c.stroke(); }
  c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.moveTo(gx,Y(0)); c.lineTo(gx+gw,Y(0)); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='alphabetic'; for(let i=0;i*xs<=xmax+1e-9;i++) c.fillText(fmt(xs*i),X(xs*i),gy+18);
  c.textAlign='right'; for(let v=y0;v<=y1+1e-9;v+=ys) c.fillText(fmt(v),gx-6,Y(v)+4);
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(eT(ex,'xl')+' →',gx+gw/2,gy+40,gw); label(c,eT(ex,'yl'),gx+80,84,THEME.muted,13);
  const xe=r.lo+(r.hi-r.lo)*k, run=r.m===2?(()=>{ let s=0; const cut=r.cut.filter(v=>v<xe).concat([xe]); const Hh=v=>r.ha*v*v*v/3+r.hb*v*v/2+r.hc*v; for(let i=0;i+1<cut.length;i++) s+=Math.abs(Hh(cut[i+1])-Hh(cut[i])); return s; })():F(xe)-F(r.lo);
  c.save(); c.beginPath(); c.rect(gx,gy-gh,gw,gh); c.clip();
  if(xe>r.lo){
    if(r.m===2){ c.beginPath(); for(let i=0;i<=50;i++){ const v=r.lo+(xe-r.lo)*i/50; i?c.lineTo(X(v),Y(f(v))):c.moveTo(X(v),Y(f(v))); } for(let i=50;i>=0;i--){ const v=r.lo+(xe-r.lo)*i/50; c.lineTo(X(v),Y(g(v))); } c.closePath(); c.fillStyle=THEME.good; c.globalAlpha=0.45; c.fill(); c.globalAlpha=1; }
    else { const part=(a0,a1,col)=>{ if(a1<=a0) return; const shape=()=>{ c.beginPath(); c.moveTo(X(a0),Y(0)); for(let i=0;i<=50;i++){ const v=a0+(a1-a0)*i/50; c.lineTo(X(v),Y(f(v))); } c.lineTo(X(a1),Y(0)); c.closePath(); };
        c.save(); c.beginPath(); c.rect(gx,gy-gh,gw,Y(0)-(gy-gh)); c.clip(); shape(); c.fillStyle=col; c.globalAlpha=0.45; c.fill(); c.restore();
        c.save(); c.beginPath(); c.rect(gx,Y(0),gw,gy-Y(0)+2); c.clip(); shape(); c.fillStyle=THEME.force; c.globalAlpha=0.45; c.fill(); c.restore(); };
      if(r.m===1){ part(r.lo,Math.min(xe,r.mid),THEME.good); part(r.mid,xe,THEME.vel); } else part(r.lo,xe,THEME.good); } }
  if(r.m===0&&k>=1&&r.hi>r.lo&&(fin||ph>0.62)){ const n=8, w=(r.hi-r.lo)/n; c.strokeStyle=THEME.ink; c.globalAlpha=0.7; c.lineWidth=1.5;
    for(let i=0;i<n;i++){ const h=f(r.lo+(i+0.5)*w); c.strokeRect(X(r.lo+i*w),Math.min(Y(h),Y(0)),X(w)-X(0),Math.abs(Y(h)-Y(0))); } c.globalAlpha=1; }
  c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); for(let i=0;i<=80;i++){ const v=xmax*i/80; i?c.lineTo(X(v),Y(f(v))):c.moveTo(X(v),Y(f(v))); } c.stroke();
  if(r.m===2){ c.strokeStyle=THEME.fric; c.lineWidth=4; c.beginPath(); for(let i=0;i<=80;i++){ const v=xmax*i/80; i?c.lineTo(X(v),Y(g(v))):c.moveTo(X(v),Y(g(v))); } c.stroke();
    c.fillStyle=THEME.gold; r.roots.forEach(v=>{ if(v>=0&&v<=xmax){ c.beginPath(); c.arc(X(v),Y(f(v)),6,0,7); c.fill(); } }); }
  c.restore();
  c.setLineDash([6,5]); c.strokeStyle=THEME.gold; c.lineWidth=2; (r.m===1?[r.lo,r.mid,r.hi]:[r.lo,r.hi]).forEach(v=>{ c.beginPath(); c.moveTo(X(v),gy); c.lineTo(X(v),gy-gh); c.stroke(); }); c.setLineDash([]);
  label(c,'t = '+fmt(r.lo),X(r.lo)+(r.lo===0?22:0),gy-gh+22,THEME.gold,13); if(r.hi>r.lo) label(c,'t = '+fmt(r.hi),X(r.hi),gy-gh+(X(r.hi)-X(r.lo)<90?48:22),THEME.gold,13);
  if(r.m===1&&r.hi>r.lo) label(c,'c = '+fmt(r.mid),X(r.mid),gy-gh+74,THEME.gold,13);
  if(r.m===2){ label(c,'f',clamp(X(xmax*0.92),gx+20,gx+gw-20),clamp(Y(f(xmax*0.92))-16,gy-gh+16,gy-16),THEME.vel,15); label(c,'g',clamp(X(xmax*0.82),gx+20,gx+gw-20),clamp(Y(g(xmax*0.82))+16,gy-gh+16,gy-16),THEME.fric,15); }
  if(k<1&&r.m!==2){ c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(X(xe),gy); c.lineTo(X(xe),Y(f(xe))); c.stroke(); }
  const midY=clamp(Y(f((r.lo+r.hi)/2)/2),gy-gh+40,gy-20);
  if(r.m===0) label(c,k<1?'∫ = '+fmt(run)+' '+tu:tx('c.strips',{n:8,S:fmt(r.S)}),clamp(X((r.lo+r.hi)/2),gx+90,gx+gw-90),midY,k<1?THEME.ink:THEME.gold,15);
  else if(r.m===1){ label(c,'∫ₐᶜ = '+fmt(r.A1),clamp(X((r.lo+r.mid)/2),gx+70,gx+gw-70),midY,THEME.good,14); label(c,'∫ᶜᵇ = '+fmt(r.A2),clamp(X((r.mid+r.hi)/2),gx+70,gx+gw-70),midY+30,THEME.vel,14); }
  else label(c,'∫ (f − g) = '+fmt(run)+' '+tu,clamp(X((r.lo+r.hi)/2),gx+110,gx+gw-110),gy-gh+110,THEME.ink,15);
  // right panel: the amount that piles up
  const tot=r.m===2?r.Ab:r.A, fr=Math.abs(tot)>1e-9?clamp(run/tot,0,1):0;
  if(ex.id==='speed'){ c.fillStyle='#777'; c.fillRect(px+20,330,pw-40,10); c.strokeStyle='#fff'; c.lineWidth=2; c.setLineDash([10,10]); c.beginPath(); c.moveTo(px+20,335); c.lineTo(px+pw-20,335); c.stroke(); c.setLineDash([]);
    c.save(); c.translate(px+36+(pw-72)*fr,306); c.scale(-1,1); c.font='34px '+CF; c.fillText('🚴',0,0); c.restore(); c.font='22px '+CF; c.fillText('🏁',px+pw-26,300); }
  else if(ex.id==='tap'){ const bx=px+80, by=240, bw=110, bh=170; c.font='36px '+CF; c.fillText('🚰',bx+30,190);
    if(k<1&&f(xe)>0){ c.strokeStyle='rgba(60,160,255,0.9)'; c.lineWidth=Math.max(2,Math.min(10,f(xe)*1.2)); c.setLineDash([8,6]); c.lineDashOffset=-t*40; c.beginPath(); c.moveTo(bx+22,210); c.lineTo(bx+22,by+bh-bh*fr); c.stroke(); c.setLineDash([]); }
    c.fillStyle='rgba(40,140,240,0.55)'; c.fillRect(bx,by+bh-bh*fr,bw,bh*fr); c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(bx-6,by); c.lineTo(bx,by+bh); c.lineTo(bx+bw,by+bh); c.lineTo(bx+bw+6,by); c.stroke(); }
  else if(ex.id==='solar'){ const cx=px+pw/2, cy=300, R=100, ang=Math.PI+Math.PI*clamp((xe-r.lo)/Math.max(r.hi-r.lo,1e-9),0,1);
    c.strokeStyle=THEME.muted; c.setLineDash([4,6]); c.lineWidth=2; c.beginPath(); c.arc(cx,cy,R,Math.PI,2*Math.PI); c.stroke(); c.setLineDash([]); c.font='30px '+CF; c.fillText('☀️',cx+R*Math.cos(ang),cy+R*Math.sin(ang));
    c.fillStyle='#2b4f8a'; c.save(); c.translate(cx,cy+30); c.transform(1,0,-0.4,1,0,0); c.fillRect(-50,0,100,34); c.restore();
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(px+60,390,140,40); c.fillRect(px+200,402,8,16); c.fillStyle=THEME.good; c.fillRect(px+64,394,132*fr,32); }
  else if(ex.id==='rain'){ const gx2=px+100, gy2=200, gw2=70, gh2=230; for(let i=0;i<14;i++){ const xx=px+20+((i*41)%(pw-40)), yy=150+((i*67+t*160)%200); c.strokeStyle='rgba(90,160,255,0.8)'; c.lineWidth=2; c.beginPath(); c.moveTo(xx,yy); c.lineTo(xx-3,yy+10); c.stroke(); }
    c.fillStyle='rgba(40,140,240,0.6)'; c.fillRect(gx2,gy2+gh2-gh2*fr,gw2,gh2*fr); c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(gx2,gy2,gw2,gh2);
    c.fillStyle=THEME.muted; for(let i=1;i<5;i++) c.fillRect(gx2+gw2-14,gy2+gh2*i/5,14,2); }
  label(c,'∫ = '+fmt(run)+' '+tu,px+pw/2,470,THEME.good,17);
  readout(c,[exName(this,ex),(r.m===2?'∫ |f − g| = '+fmt(r.Ab):'∫ = '+fmt(r.A))+' '+tu],16,10);
},
problems(p,r,ex){ const P0=this.problems0(p,r,ex), tu=eT(ex,'tu'), ru=eT(ex,'ru'), xu=eT(ex,'xu');
  if(r.m===4) P0[0]={from:true,q:tx('qr1',{f:poly([[p.a,2],[p.b,1],[p.c,0]]),lo:fmt(r.lo),hi:fmt(r.hi),n:r.rn}),steps:[`Δt = (${fmt(r.hi)} − ${fmt(r.lo)}) ÷ ${r.rn} = ${fmt(r.rw,4)}`,`L = ${fmt(r.RL,4)},  R = ${fmt(r.RR,4)}`,`M = ${fmt(r.RM,4)},  T = (L + R) ÷ 2 = ${fmt(r.RT,4)}`],ans:`L ${fmt(r.RL,4)}, R ${fmt(r.RR,4)}, M ${fmt(r.RM,4)}, T ${fmt(r.RT,4)} ${tu}`};
  if(r.m===6) P0[0]={from:true,q:tx('av.q1',{f:poly([[p.a,2],[p.b,1],[p.c,0]]),lo:fmt(r.lo),hi:fmt(r.hi)}),steps:[`∫ = F(${fmt(r.hi)}) − F(${fmt(r.lo)}) = ${fmt(r.A,4)}`,`f̄ = ${fmt(r.A,4)} ÷ (${fmt(r.hi)} − ${fmt(r.lo)}) = ${fmt(r.avg,4)}`,'f(c) = f̄: '+(r.cav.length?r.cav.map(v=>'c = '+fmt(v,3)).join(', '):'—')],ans:'f̄ = '+fmt(r.avg,4)+' '+ru};
  if(r.m===7) P0[0]={from:true,q:tx('pm.q1',{f:poly([[p.a,2],[p.b,1],[p.c,0]]),lo:fmt(r.lo),hi:fmt(r.hi)}),steps:[`∫ v dt = ${fmt(r.A,4)} m`].concat(r.vz.length?[tx('pm.s2',{z:r.vz.map(v=>fmt(v,3)).join(', ')})]:[],[`∫ |v| dt = ${fmt(r.D,4)} m`]),ans:tx('pm.a',{A:fmt(r.A,4),D:fmt(r.D,4)})};
  if(r.m===5) P0[0]={from:true,q:tx('qa1',{f:poly([[p.a,2],[p.b,1],[p.c,0]]),lo:fmt(r.lo),x:fmt(r.xm)}),steps:[`A(x) = F(x) − F(${fmt(r.lo)})`,`A(${fmt(r.xm)}) = ${fmt(r.Fx(r.xm)-r.Flo,4)}`,`A′(x) = f(x) ⇒ A′(${fmt(r.xm)}) = ${fmt(r.f(r.xm),4)}`],ans:`${fmt(r.Fx(r.xm)-r.Flo,4)} ${tu}; ${fmt(r.f(r.xm),4)} ${ru}`};
  const k5=pick([1,2,3]), b5=pick([3,6,9]);
  const q5={q:tx('qavg',{k:k5,b:b5}),steps:[`∫₀^${b5} ${k5}t² dt = ${k5} × ${b5}³ ÷ 3 = ${k5*b5**3/3}`,`f̄ = ${k5*b5**3/3} ÷ ${b5} = ${k5*b5*b5/3}`],ans:String(k5*b5*b5/3)};
  const k6=pick([1,2,3,4]);
  const q6={q:tx('qdist',{k:k6,T:3*k6}),steps:[`∫₀^${3*k6} (t − ${k6}) dt = ${fmt(4.5*k6*k6)} − ${3*k6*k6} = ${fmt(1.5*k6*k6)}`,`∫₀^${k6} (${k6} − t) dt + ∫_${k6}^${3*k6} (t − ${k6}) dt = ${fmt(0.5*k6*k6)} + ${2*k6*k6}`],ans:`${fmt(1.5*k6*k6)} m; ${fmt(2.5*k6*k6)} m`};
  const k7=pick([1,2,5]), m7=pick([2,3]);
  const q7={q:tx('qftc',{k:k7,m:m7}),steps:[tx('sftc'),`g′(x) = x³ + ${k7} ⇒ g′(${m7}) = ${m7**3+k7}`],ans:String(m7**3+k7)};
  return P0.concat([q5,q6,q7]); },
problems0(p,r,ex){ const tu=eT(ex,'tu');
  if(r.m===1){ const fp=poly([[p.a,2],[p.b,1],[p.c,0]]);
    const cur={from:true,q:tx('m1.q1',{f:fp,lo:fmt(r.lo),hi:fmt(r.hi),c:fmt(r.mid)}),steps:[`∫ₐᶜ = F(${fmt(r.mid)}) − F(${fmt(r.lo)}) = ${fmt(r.A1)}`,`∫ᶜᵇ = F(${fmt(r.hi)}) − F(${fmt(r.mid)}) = ${fmt(r.A2)}`,`${fmt(r.A1)} + ${fmt(r.A2)} = ${fmt(r.A)}`],ans:fmt(r.A)+' '+tu};
    const P=pick([5,8,12]), Q=pick([3,7,10]), k2=pick([2,3,4]), n2=k2+pick([2,3,5]);
    const q2={q:tx('m1.q2',{k:k2,n:n2,P,Q}),steps:[`∫₀^${n2} = ∫₀^${k2} + ∫${k2}^${n2} = ${P} + ${Q} = ${P+Q}`,`∫${n2}^0 = −∫₀^${n2} = −${P+Q}`],ans:`${P+Q} ; −${P+Q}`};
    const k3=pick([1,2,3]), c3=pick([2,3,5]);
    const q3={q:tx('m1.q3',{k:k3,c:c3}),steps:[`x³: f(−x) = −f(x) → ∫₋${k3}^${k3} x³ dx = 0`,`∫₋${k3}^${k3} ${c3} dx = 2 × ${k3} × ${c3}`],ans:String(2*k3*c3)};
    const k4=pick([3,6]);
    const q4={q:tx('m1.q4',{k:k4}),steps:[`x²: f(−x) = f(x) → ∫₋${k4}^${k4} x² dx = 2∫₀^${k4} x² dx`,`= 2 × ${k4}³ ÷ 3`],ans:fmt(2*k4*k4*k4/3)};
    return [cur,q2,q3,q4]; }
  if(r.m===2){ const hp=poly([[r.ha,2],[r.hb,1],[r.hc,0]]), ins=r.cut.slice(1,-1);
    const cur={from:true,q:tx('m2.q1',{f:poly([[p.a,2],[p.b,1],[p.c,0]]),g:poly([[r.gk,2],[r.gd,1],[r.ge,0]]),lo:fmt(r.lo),hi:fmt(r.hi)}),
      steps:[`f − g = ${hp}`].concat(ins.length?[tx('m2.split',{t:ins.map(v=>fmt(v)).join(', ')})]:[],[`∫ |f − g| dt = ${fmt(r.Ab)}`]),ans:fmt(r.Ab)+' '+tu};
    const k2=pick([2,3,4,6]); const q2={q:tx('m2.q2',{k:k2}),steps:[`x² = ${k2}x → x = 0, ${k2}`,`∫₀^${k2} (${k2}x − x²) dx = ${k2}³/2 − ${k2}³/3 = ${k2}³/6`],ans:fmt(k2*k2*k2/6)};
    const k3=pick([1,2,3,4]); const q3={q:tx('m2.q3',{c:k3*k3}),steps:[`x² = ${k3*k3} → x = ±${k3}`,`∫₋${k3}^${k3} (${k3*k3} − x²) dx = 4 × ${k3}³ ÷ 3`],ans:fmt(4*k3*k3*k3/3)};
    const k4=pick([1,2,3]); const q4={q:tx('m2.q4',{k:2*k4}),steps:[`x² = ${2*k4}x − x² → x = 0, ${k4}`,`∫₀^${k4} (${2*k4}x − 2x²) dx = ${k4}³ − 2 × ${k4}³/3 = ${k4}³/3`],ans:fmt(k4*k4*k4/3)};
    return [cur,q2,q3,q4]; }
  if(r.m===3){ const cur={from:true,q:tx('m3.q1',{a:fmt(r.ea),b:fmt(r.eb)}),steps:['y = (b/a)√(a² − x²);  A = 4∫₀ᵃ y dx',`A = 4 × (b/a) × πa²/4 = π × ${fmt(r.ea)} × ${fmt(r.eb)}`],ans:fmt(r.E)+' m²'};
    const r2=pick([3,5,7,10]); const q2={q:tx('m3.q2',{r2:r2*r2}),steps:[`r = √${r2*r2} = ${r2}; A = 4∫₀ʳ √(r² − x²) dx = πr²`,`π × ${r2}²`],ans:fmt(Math.PI*r2*r2)};
    const ab=pick([[4,3],[5,2],[6,4],[10,5]]); const q3={q:tx('m3.q3',{A:ab[0]*ab[0],B:ab[1]*ab[1]}),steps:[`a = ${ab[0]}, b = ${ab[1]}`,`A = π × ${ab[0]} × ${ab[1]}`],ans:fmt(Math.PI*ab[0]*ab[1])};
    const r4=pick([2,4,6]); const q4={q:tx('m3.q4',{r:r4,r2:r4*r4}),steps:[`∫₀^${r4} √(${r4*r4} − x²) dx = πr²/4`,`π × ${r4}² ÷ 4`],ans:fmt(Math.PI*r4*r4/4)};
    return [cur,q2,q3,q4]; }
  const cur={from:true,q:tx('q1',{f:poly([[p.a,2],[p.b,1],[p.c,0]]),lo:fmt(r.lo),hi:fmt(r.hi)}),
    steps:['F(t) = '+poly([[p.a/3,3],[p.b/2,2],[p.c,1]]),`F(${fmt(r.hi)}) − F(${fmt(r.lo)}) = ${fmt(r.Fhi)} − ${r.Flo<0?'('+fmt(r.Flo)+')':fmt(r.Flo)}`],ans:fmt(r.A)+' '+tu};
  const v2=pick([4,5,6,8]), t2=pick([20,30,45]);
  const q2={q:tx('q2',{v:v2,t:t2}),steps:[`A = ${v2} × ${t2}`,`= ${v2*t2} m`],ans:`${v2*t2} m`};
  const v3=pick([10,12,20]), t3=pick([5,8,10]);
  const q3={q:tx('q3',{v:v3,t:t3}),steps:[`A = ½ × ${t3} × ${v3}`,`= ${v3*t3/2} m`],ans:`${v3*t3/2} m`};
  const k4=pick([3,6]), T4=pick([1,2,3]);
  const q4={q:tx('q4',{k:k4,T:T4}),steps:[`∫ ${k4}t² dt = ${poly([[k4/3,3]])}`,`${poly([[k4/3,3]]).replace('t³','')}${k4===3?'':' × '}${T4}³ − 0 = ${k4*T4*T4*T4/3}`],ans:`${k4*T4*T4*T4/3} mm`};
  return [cur,q2,q3,q4];
},
drawAV(c,W,H,p,r,t,ex){ // G4: average value (curve levels into a rectangle) and particle motion (signed areas + a particle on a number line)
  const fin=t>=999, f=r.f, lo=r.lo, hi=r.hi>r.lo?r.hi:r.lo+1, tu=eT(ex,'tu'), ru=eT(ex,'ru'), av=r.m===6;
  sky(c,W,H,THEME.sky2,THEME.sky); c.save(); const x0=70, x1=600, y0=70, y1=av?470:380;
  let mn=0, mx=0; for(let i=0;i<=100;i++){ const v=f(lo+(hi-lo)*i/100); mn=Math.min(mn,v); mx=Math.max(mx,v); } if(mx-mn<1e-9) mx=mn+1;
  const pad=(mx-mn)*0.12, X=v=>x0+(v-lo)/(hi-lo)*(x1-x0), Y=v=>y1-(v-mn+pad)/(mx-mn+2*pad)*(y1-y0);
  c.fillStyle=THEME.panel; rr(c,x0-50,y0-40,x1-x0+70,y1-y0+80,14); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(x0,Y(0)); c.lineTo(x1,Y(0)); c.moveTo(x0,y0); c.lineTo(x0,y1); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='top'; c.fillText(fmt(lo),x0,y1+6); c.fillText(fmt(hi),x1,y1+6);
  c.textAlign='right'; c.textBaseline='middle'; c.fillText(fmt(mx,3),x0-6,Y(mx)); c.fillText(fmt(mn,3),x0-6,Y(mn)); c.fillText('0',x0-6,Y(0));
  const curve=g=>{ c.beginPath(); for(let i=0;i<=120;i++){ const v=lo+(hi-lo)*i/120; i?c.lineTo(X(v),Y(g(v))):c.moveTo(X(v),Y(g(v))); } };
  if(av){ // the area under f flows like water until it is level at height f̄: same area at every moment
    const ph=fin?1:(t%7)/7, sl=fin?1:clamp((ph-0.15)/0.55,0,1), g=v=>(1-sl)*f(v)+sl*r.avg;
    c.beginPath(); c.moveTo(X(lo),Y(0)); for(let i=0;i<=120;i++){ const v=lo+(hi-lo)*i/120; c.lineTo(X(v),Y(g(v))); } c.lineTo(X(hi),Y(0)); c.closePath(); c.fillStyle='rgba(57,208,255,0.35)'; c.fill();
    c.strokeStyle=THEME.vel; c.lineWidth=4; curve(f); c.stroke();
    c.setLineDash([8,6]); c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.beginPath(); c.moveTo(X(lo),Y(r.avg)); c.lineTo(X(hi),Y(r.avg)); c.stroke(); c.setLineDash([]);
    if(sl>=1) r.cav.forEach(v=>{ c.fillStyle=THEME.good; c.beginPath(); c.arc(X(v),Y(r.avg),7+(fin?0:1.5*Math.sin(t*5)),0,7); c.fill(); label(c,'c = '+fmt(v,3),X(v),clamp(Y(r.avg)+(r.avg>=0?26:-26),y0+12,y1-12),THEME.good,13); });
    label(c,'f̄ = '+fmt(r.avg,4)+' '+ru,clamp(X(lo)+90,x0+80,x1-80),clamp(Y(r.avg)-18,y0+10,y1-10),THEME.gold,15);
    label(c,'∫ = '+fmt(r.A,4)+' '+tu,(x0+x1)/2,y0-20,THEME.ink,15);
    readout(c,['f̄ = (1 ÷ (b − a)) ∫ₐᵇ f(t) dt',`= ${fmt(r.A,4)} ÷ ${fmt(hi-lo)} = ${fmt(r.avg,4)}`,`f̄ × (b − a) = ${fmt(r.avg*(hi-lo),4)} = ∫`,'f(c) = f̄: '+(r.cav.length?r.cav.map(v=>'c = '+fmt(v,3)).join(', '):'—')],630,60);
    label(c,tx(sl<1?'c.level':'c.same'),780,330,THEME.gold,15); label(c,exName(this,ex),780,380,THEME.muted,14); c.restore(); return; }
  // particle motion: green area above the axis (moving forward), pink below (moving back)
  const part=(sign,col)=>{ c.save(); c.beginPath(); if(sign>0) c.rect(x0,y0-pad,x1-x0,Y(0)-y0+pad); else c.rect(x0,Y(0),x1-x0,y1-Y(0)+pad); c.clip();
    c.beginPath(); c.moveTo(X(lo),Y(0)); for(let i=0;i<=120;i++){ const v=lo+(hi-lo)*i/120; c.lineTo(X(v),Y(f(v))); } c.lineTo(X(hi),Y(0)); c.closePath(); c.fillStyle=col; c.globalAlpha=0.4; c.fill(); c.restore(); };
  part(1,THEME.good); part(-1,THEME.force);
  c.strokeStyle=THEME.vel; c.lineWidth=4; curve(f); c.stroke();
  r.vz.forEach(v=>{ c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(v),Y(0),6,0,7); c.fill(); });
  const ph=fin?1:(t%8)/8, te=lo+(hi-lo)*(fin?1:clamp(ph/0.85,0,1)), S=v=>r.Fx(v)-r.Fx(lo);
  let dist=0; { const N=200, h=(te-lo)/N; for(let i=0;i<N;i++) dist+=Math.abs(f(lo+(i+0.5)*h))*h; }
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(X(te),y0); c.lineTo(X(te),y1); c.stroke();
  label(c,'v = '+fmt(f(te),3)+' m/s',clamp(X(te),x0+60,x1-60),y0-20,THEME.vel,14);
  // the number line with the particle
  let smn=0, smx=0; for(let i=0;i<=100;i++){ const v=S(lo+(hi-lo)*i/100); smn=Math.min(smn,v); smx=Math.max(smx,v); } if(smx-smn<1e-9){ smx+=1; smn-=1; }
  const nx0=70, nx1=600, ny=480, NX=v=>nx0+(v-smn)/(smx-smn)*(nx1-nx0);
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(nx0-10,ny); c.lineTo(nx1+10,ny); c.stroke();
  [smn,0,smx].forEach(v=>{ c.beginPath(); c.moveTo(NX(v),ny-6); c.lineTo(NX(v),ny+6); c.stroke(); c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.textBaseline='top'; c.fillText(fmt(v,3),NX(v),ny+9); });
  c.strokeStyle=THEME.gold; c.lineWidth=3; c.globalAlpha=0.6; c.beginPath(); for(let i=0;i<=60;i++){ const v=lo+(te-lo)*i/60, yy=ny-12-34*i/60; i?c.lineTo(NX(S(v)),yy):c.moveTo(NX(S(v)),yy); } c.stroke(); c.globalAlpha=1;
  c.fillStyle=THEME.force; c.beginPath(); c.arc(NX(S(te)),ny,9,0,7); c.fill();
  label(c,'s = '+fmt(S(te),3)+' m',clamp(NX(S(te)),nx0+50,nx1-50),ny-58,THEME.force,13);
  readout(c,['t = '+fmt(te,3)+' s',tx('v.disp')+': ∫ v dt = '+fmt(S(te),4)+' m',tx('v.dist')+': ∫ |v| dt = '+fmt(dist,4)+' m','v = 0: '+(r.vz.length?r.vz.map(v=>'t = '+fmt(v,3)).join(', '):'—')],630,60);
  label(c,'+ ∫ = '+fmt((r.D+r.A)/2,4),780,300,THEME.good,15); label(c,'− ∫ = '+fmt((r.D-r.A)/2,4),780,335,THEME.force,15);
  label(c,tx('c.pm',{A:fmt(r.A,4),D:fmt(r.D,4)}),780,380,THEME.gold,14);
  c.restore(); },
drawRS(c,W,H,p,r,t,ex){ const fin=t>=999, f=r.f, lo=r.lo, hi=r.hi>r.lo?r.hi:r.lo+1, tu=eT(ex,'tu'), LK=LOOK[ex.id]||LOOK.speed;
  sky(c,W,H,THEME.sky2,THEME.sky); c.save(); const x0=70, x1=600, y0=60, y1=470; let mn=0, mx=0; for(let i=0;i<=100;i++){ const v=f(lo+(hi-lo)*i/100); mn=Math.min(mn,v); mx=Math.max(mx,v); }
  if(mx-mn<1e-9) mx=mn+1; const pad=(mx-mn)*0.12, X=v=>x0+(v-lo)/(hi-lo)*(x1-x0), Y=v=>y1-(v-mn+pad)/(mx-mn+2*pad)*(y1-y0);
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(x0,Y(0)); c.lineTo(x1,Y(0)); c.moveTo(x0,y0); c.lineTo(x0,y1); c.stroke();
  if(r.m===4){ const K=['L','R','M','T'], k=fin?2:Math.floor(t/2)%4, n=r.rn, w=r.rw;
    for(let i=0;i<n;i++){ const a=lo+i*w, b=a+w, ya=f(a), yb=f(b), ym=f(a+w/2); c.fillStyle=(ya>=0?'rgba(57,208,255,0.35)':'rgba(255,95,168,0.35)'); c.strokeStyle=THEME.vel; c.lineWidth=1.2; c.beginPath();
      if(k===3){ c.moveTo(X(a),Y(0)); c.lineTo(X(a),Y(ya)); c.lineTo(X(b),Y(yb)); c.lineTo(X(b),Y(0)); } else { const h=k===0?ya:k===1?yb:ym; c.moveTo(X(a),Y(0)); c.lineTo(X(a),Y(h)); c.lineTo(X(b),Y(h)); c.lineTo(X(b),Y(0)); }
      c.closePath(); c.fill(); c.stroke(); }
    label(c,K[k]+n+' = '+fmt([r.RL,r.RR,r.RM,r.RT][k],4)+' '+tu,330,30,THEME.gold,16); }
  else { const xs=fin?r.xm:lo+(hi-lo)*((t%6)/6); c.fillStyle='rgba(255,201,77,0.4)'; c.beginPath(); c.moveTo(X(lo),Y(0)); for(let i=0;i<=60;i++){ const v=lo+(xs-lo)*i/60; c.lineTo(X(v),Y(f(v))); } c.lineTo(X(xs),Y(0)); c.closePath(); c.fill();
    c.strokeStyle=THEME.force; c.lineWidth=2.5; c.beginPath(); c.moveTo(X(xs),y0); c.lineTo(X(xs),y1); c.stroke(); label(c,'x = '+fmt(xs,3),X(xs),y1+14,THEME.force,13);
    const ax0=640, ax1=930, ay0=300, ay1=500, A=v=>r.Fx(v)-r.Flo; let am=0, aM=0; for(let i=0;i<=60;i++){ const v=A(lo+(hi-lo)*i/60); am=Math.min(am,v); aM=Math.max(aM,v); } if(aM-am<1e-9) aM=am+1;
    const AX=v=>ax0+(v-lo)/(hi-lo)*(ax1-ax0), AY=v=>ay1-(v-am)/(aM-am)*(ay1-ay0-20);
    c.fillStyle=THEME.panel; rr(c,ax0-10,ay0-30,ax1-ax0+20,ay1-ay0+40,10); c.fill(); c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.beginPath(); for(let i=0;i<=60;i++){ const v=lo+(hi-lo)*i/60; i?c.lineTo(AX(v),AY(A(v))):c.moveTo(AX(v),AY(A(v))); } c.stroke();
    c.fillStyle=THEME.force; c.beginPath(); c.arc(AX(xs),AY(A(xs)),6,0,7); c.fill(); const sl=f(xs)*(ay1-ay0-20)/(aM-am)*(hi-lo)/(ax1-ax0); c.strokeStyle=THEME.good; c.lineWidth=2; c.beginPath(); c.moveTo(AX(xs)-40,AY(A(xs))+40*sl); c.lineTo(AX(xs)+40,AY(A(xs))-40*sl); c.stroke();
    label(c,'A(x)',ax0+30,ay0-14,THEME.gold,14); label(c,'A(x) = '+fmt(A(xs),4)+',  A′ = f = '+fmt(f(xs),3),330,30,THEME.gold,15); }
  c.strokeStyle=THEME.vel; c.lineWidth=3.5; c.beginPath(); for(let i=0;i<=120;i++){ const v=lo+(hi-lo)*i/120; i?c.lineTo(X(v),Y(f(v))):c.moveTo(X(v),Y(f(v))); } c.stroke();
  label(c,fmt(lo),X(lo),y1+14,THEME.muted,12); label(c,fmt(hi),X(hi),y1+14,THEME.muted,12); label(c,LK.ic,x1-10,y0+10,THEME.ink,20);
  readout(c,r.m===4?['Σ f(tᵢ)Δt,  n = '+r.rn,'L = '+fmt(r.RL,4)+',  R = '+fmt(r.RR,4),'M = '+fmt(r.RM,4)+',  T = '+fmt(r.RT,4),'∫ = '+fmt(r.A,4)+' '+tu]:['A(x) = ∫ₐˣ f(t) dt','A′(x) = f(x)','∫ₐᵇ f = F(b) − F(a) = '+fmt(r.A,4)],W-330,20);
  c.restore(); },
parse(q,nums,setP,x){ const K=x.KW||{}; let q2=q;
  const sn=q.match(/(\d+)\s*(?:rectangles|strips|subintervals|rectángulos|franjas|आयत|पट्टियाँ|దీర్ఘచతురస్రాలు|పట్టీలు|செவ்வகங்கள்|பட்டைகள்|ಆಯತಗಳು|ಪಟ್ಟಿಗಳು)/);
  if(sn){ setP('rn',+sn[1],'n = '+sn[1]); nums.forEach(n=>{ if(n.v===+sn[1]) n.kind='used'; }); q2=q.replace(sn[0],' '); }
  this.parse0(q2,nums,setP,x);
  if(x.has(q,K.rsw||[])) setP('m',M[4],tx('c.m4')); else if(x.has(q,K.acw||[])) setP('m',M[5],tx('c.m5'));
  else if(x.has(q,K.avw||[])) setP('m',M[6],tx('c.m6')); else if(x.has(q,K.pmw||[])) setP('m',M[7],tx('c.m7')); },
parse0(q,nums,setP,x){ const K=x.KW||{}; let mode=null;
  if(x.has(q,K.ell||[])) mode=3; else if(x.has(q,K.btw||[])) mode=2; else if(x.has(q,K.prop||[])) mode=1;
  if(mode!=null&&md(x.p.m)!==mode) setP('m',M[mode],tx('c.m'+mode));
  const m=mode!=null?mode:md(x.p.m);
  if(m===3){ const e=/x(?:²|\^2)\s*\/\s*(\d+(?:\.\d+)?)\s*\+\s*y(?:²|\^2)\s*\/\s*(\d+(?:\.\d+)?)/.exec(q), ci=/x(?:²|\^2)\s*\+\s*y(?:²|\^2)\s*=\s*(\d+(?:\.\d+)?)/.exec(q);
    if(e){ setP('ea',Math.sqrt(+e[1])); setP('eb',Math.sqrt(+e[2])); }
    else if(ci){ setP('ea',Math.sqrt(+ci[1])); setP('eb',Math.sqrt(+ci[1])); }
    else { const all=(q.match(/\d+(?:\.\d+)?/g)||[]).map(Number).filter(v=>v>0); if(all.length>=2){ setP('ea',all[0]); setP('eb',all[1]); } else if(all.length===1){ setP('ea',all[0]); setP('eb',all[0]); } }
    nums.forEach(n=>{ n.kind='used'; }); return; }
  const P=readPoly(q); let rest=q;
  if(P){ setP('a',P.a,'f(t) = '+poly([[P.a,2],[P.b,1],[P.c,0]])); x.p.b=clamp(P.b,-20,20); x.p.c=clamp(P.c,-50,100); rest=q.slice(0,P.start)+' '+q.slice(P.end); }
  if(m===2){ const G=readPoly(rest); if(G){ setP('gk',G.a,'g(t) = '+poly([[G.a,2],[G.b,1],[G.c,0]])); x.p.gd=clamp(G.b,-20,20); x.p.ge=clamp(G.c,-50,100); rest=rest.slice(0,G.start)+' '+rest.slice(G.end); } }
  const all=(rest.match(/\d+(?:\.\d+)?/g)||[]).map(Number);
  if(all.length>=2){ setP('x1',all[0],'t = '+fmt(all[0])+' → '+fmt(all[1])); x.p.x2=clamp(all[1],0,48); } else if(all.length===1) setP('x2',all[0],'t → '+fmt(all[0]));
  else if(m===2){ const r=this.calc(x.p); if(r.roots.length===2&&r.roots[0]>=0&&r.roots[1]<=48){ setP('x1',r.roots[0],'t = '+fmt(r.roots[0])+' → '+fmt(r.roots[1])); x.p.x2=r.roots[1]; } }
  nums.forEach(n=>{ n.kind='used'; }); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en", "Riemann sums with 6 rectangles for the cyclist speed graph: left, right, midpoint and trapezoid rule", "speed", {"m": "Σ f(tᵢ)Δt", "rn": 6}],
  ["es", "sumas de Riemann con 10 rectángulos para el caudal del grifo, regla del trapecio", "tap", {"m": "Σ f(tᵢ)Δt", "rn": 10}],
  ["hi", "रीमान योग, 12 आयत, सौर पैनल की ऊर्जा", "solar", {"m": "Σ f(tᵢ)Δt", "rn": 12}],
  ["te", "రీమాన్ మొత్తాలు, 8 దీర్ఘచతురస్రాలు, సైక్లిస్ట్ వేగం", "speed", {"m": "Σ f(tᵢ)Δt", "rn": 8}],
  ["ta", "ரீமான் கூட்டல்கள், 5 செவ்வகங்கள், மழை அளவு", "rain", {"m": "Σ f(tᵢ)Δt", "rn": 5}],
  ["kn", "ರೀಮಾನ್ ಮೊತ್ತಗಳು, 20 ಆಯತಗಳು, ನಲ್ಲಿ ಹರಿವು", "tap", {"m": "Σ f(tᵢ)Δt", "rn": 20}],
  ["en", "accumulation function and the fundamental theorem of calculus for water from a tap", "tap", {"m": "A(x) = ∫ₐˣ f(t) dt"}],
  ["es", "función de acumulación y teorema fundamental del cálculo, ciclista", "speed", {"m": "A(x) = ∫ₐˣ f(t) dt"}],
  ["hi", "संचय फलन और कलन की मूलभूत प्रमेय, सौर पैनल", "solar", {"m": "A(x) = ∫ₐˣ f(t) dt"}],
  ["te", "సంచిత ప్రమేయం, కలన ప్రాథమిక సిద్ధాంతం, వర్షం", "rain", {"m": "A(x) = ∫ₐˣ f(t) dt"}],
  ["ta", "திரள் சார்பு, நுண்கணித அடிப்படைத் தேற்றம், மிதிவண்டி வேக வரைபடம்", "speed", {"m": "A(x) = ∫ₐˣ f(t) dt"}],
  ["kn", "ಸಂಚಯ ಫಲನ, ಮೂಲಭೂತ ಪ್ರಮೇಯ, ಸೌರ ಫಲಕ", "solar", {"m": "A(x) = ∫ₐˣ f(t) dt"}],
  ["en","speed–time graph v = 2t + 4 m/s: area under the graph from t = 0 to 10 s","speed",{"a":0,"b":2,"c":4,"x1":0,"x2":10}],
  ["en","tap flow rate r = −0.2t² + 3t litres per minute: area under the curve from t = 0 to 15","tap",{"a":-0.2,"b":3,"c":0,"x1":0,"x2":15}],
  ["en","solar panel: area under the power curve P = −0.05t² + 1.2t − 5.4 kW from t = 6 to 18 h","solar",{"a":-0.05,"b":1.2,"c":-5.4,"x1":6,"x2":18}],
  ["en","rain rate r = 0.25t² + 1 mm per hour: integrate from t = 0 to 6 for the total rain","rain",{"a":0.25,"b":0,"c":1,"x1":0,"x2":6}],
  ["es","área bajo la curva de velocidad v = 2t + 4 desde t = 0 hasta 10 s","speed",{"a":0,"b":2,"c":4,"x1":0,"x2":10}],
  ["hi","नल की प्रवाह दर r = −0.2t² + 3t, t = 0 से 15 मिनट तक वक्र के नीचे का क्षेत्रफल","tap",{"a":-0.2,"b":3,"c":0,"x1":0,"x2":15}],
  ["te","సౌర ఫలకం సామర్థ్యం P = −0.05t² + 1.2t − 5.4, t = 6 నుండి 18 వరకు వక్రం కింది వైశాల్యం","solar",{"a":-0.05,"b":1.2,"c":-5.4,"x1":6,"x2":18}],
  ["ta","மழை வீதம் r = 0.25t² + 1, t = 0 முதல் 6 வரை வளைவரையின் கீழ் உள்ள பரப்பு","rain",{"a":0.25,"b":0,"c":1,"x1":0,"x2":6}],
  ["kn","ವೇಗ v = 2t + 4, t = 0 ಇಂದ 10 ರವರೆಗೆ ವಕ್ರದ ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣ","speed",{"a":0,"b":2,"c":4,"x1":0,"x2":10}],
  ["en","speed graph v = 0.5t + 3 m/s: split the integral at the half-way time, from t = 0 to 12 s","speed",{"a":0,"b":0.5,"c":3,"x1":0,"x2":12,"m":"∫ₐᶜ + ∫ᶜᵇ"}],
  ["en","two taps: flow rates r = −0.1t² + 2t + 1 and r = 0.5t + 1 litres per minute, area between the curves = extra water","tap",{"a":-0.1,"b":2,"c":1,"gk":0,"gd":0.5,"ge":1,"x1":0,"x2":15,"m":"∫ (f − g)"}],
  ["en","two cyclists on a speed graph: v = −0.5t² + 6t and v = 0.5t², area between two curves is the gap","speed",{"a":-0.5,"b":6,"c":0,"gk":0.5,"gd":0,"ge":0,"x1":0,"x2":6,"m":"∫ (f − g)"}],
  ["en","area of the ellipse x²/1600 + y²/625 = 1 by integration","speed",{"ea":40,"eb":25,"m":"⬭ πab"}],
  ["es","gráfica de velocidad v = 0.5t + 3: divide la integral a mitad de tiempo, de t = 0 a 12","speed",{"a":0,"b":0.5,"c":3,"x1":0,"x2":12,"m":"∫ₐᶜ + ∫ᶜᵇ"}],
  ["es","dos llaves: caudales r = −0.1t² + 2t + 1 y r = 0.5t + 1, área entre las curvas por integración","tap",{"a":-0.1,"b":2,"c":1,"gk":0,"gd":0.5,"ge":1,"x1":0,"x2":15,"m":"∫ (f − g)"}],
  ["es","área de la elipse x²/1600 + y²/625 = 1 por integración","tap",{"ea":40,"eb":25,"m":"⬭ πab"}],
  ["hi","चाल-ग्राफ़ v = 0.5t + 3: समाकल को बाँटिए, t = 0 से 12 तक समाकलन","speed",{"a":0,"b":0.5,"c":3,"x1":0,"x2":12,"m":"∫ₐᶜ + ∫ᶜᵇ"}],
  ["hi","नल और दूसरा नल: प्रवाह दर r = −0.1t² + 2t + 1 और r = 0.5t + 1, वक्रों के बीच का क्षेत्रफल, समाकलन","tap",{"a":-0.1,"b":2,"c":1,"gk":0,"gd":0.5,"ge":1,"x1":0,"x2":15,"m":"∫ (f − g)"}],
  ["hi","दीर्घवृत्त x²/1600 + y²/625 = 1 का क्षेत्रफल समाकलन से","tap",{"ea":40,"eb":25,"m":"⬭ πab"}],
  ["te","వేగ గ్రాఫ్ v = 0.5t + 3: సమాకలనాన్ని సగం సమయం వద్ద విభజించండి, t = 0 నుండి 12 వరకు","speed",{"a":0,"b":0.5,"c":3,"x1":0,"x2":12,"m":"∫ₐᶜ + ∫ᶜᵇ"}],
  ["te","రెండు కుళాయిలు: ప్రవాహ రేటు r = −0.1t² + 2t + 1, r = 0.5t + 1, రెండు వక్రాల మధ్య వైశాల్యం, సమాకలనం","tap",{"a":-0.1,"b":2,"c":1,"gk":0,"gd":0.5,"ge":1,"x1":0,"x2":15,"m":"∫ (f − g)"}],
  ["te","దీర్ఘవృత్తం x²/1600 + y²/625 = 1 వైశాల్యం, సమాకలనంతో","tap",{"ea":40,"eb":25,"m":"⬭ πab"}],
  ["ta","வேக வரைபடம் v = 0.5t + 3: பாதி நேரத்தில் பிரித்து, t = 0 முதல் 12 வரை தொகையீடு","speed",{"a":0,"b":0.5,"c":3,"x1":0,"x2":12,"m":"∫ₐᶜ + ∫ᶜᵇ"}],
  ["ta","இரு குழாய்கள்: ஓட்ட வீதம் r = −0.1t² + 2t + 1, r = 0.5t + 1, இரு வளைவரைகளுக்கு இடையே பரப்பு, தொகையீடு","tap",{"a":-0.1,"b":2,"c":1,"gk":0,"gd":0.5,"ge":1,"x1":0,"x2":15,"m":"∫ (f − g)"}],
  ["ta","நீள்வட்டம் x²/1600 + y²/625 = 1 இன் பரப்பு, தொகையீடு மூலம்","tap",{"ea":40,"eb":25,"m":"⬭ πab"}],
  ["kn","ವೇಗದ ನಕ್ಷೆ v = 0.5t + 3: ಅನುಕಲನವನ್ನು ಅರ್ಧ ಸಮಯದಲ್ಲಿ ವಿಭಜಿಸಿ, t = 0 ಇಂದ 12 ರವರೆಗೆ","speed",{"a":0,"b":0.5,"c":3,"x1":0,"x2":12,"m":"∫ₐᶜ + ∫ᶜᵇ"}],
  ["kn","ನಲ್ಲಿಗಳು: ಹರಿವಿನ ದರ r = −0.1t² + 2t + 1, r = 0.5t + 1, ಎರಡು ವಕ್ರಗಳ ನಡುವಿನ ವಿಸ್ತೀರ್ಣ, ಅನುಕಲನ","tap",{"a":-0.1,"b":2,"c":1,"gk":0,"gd":0.5,"ge":1,"x1":0,"x2":15,"m":"∫ (f − g)"}],
  ["kn","ದೀರ್ಘವೃತ್ತ x²/1600 + y²/625 = 1 ರ ವಿಸ್ತೀರ್ಣ, ಅನುಕಲನದಿಂದ","tap",{"ea":40,"eb":25,"m":"⬭ πab"}],
  ["en","average value of the cyclist speed f(t) = 0.5t + 2 from 0 to 8","speed",{"m":"f̄ = ∫ f ÷ (b − a)","a":0,"b":0.5,"c":2,"x1":0,"x2":8}],
  ["en","cyclist velocity v = t - 3 from 0 to 6: displacement and total distance","speed",{"m":"v(t): ∫ v dt, ∫ |v| dt","a":0,"b":1,"c":-3,"x1":0,"x2":6}],
  ["es","valor medio de la velocidad del ciclista f(t) = t + 1 de 0 a 4","speed",{"m":"f̄ = ∫ f ÷ (b − a)","b":1,"c":1,"x1":0,"x2":4}],
  ["es","ciclista con velocidad v = t - 2 de 0 a 5: desplazamiento y distancia total","speed",{"m":"v(t): ∫ v dt, ∫ |v| dt","b":1,"c":-2,"x1":0,"x2":5}],
  ["hi","साइकिल की चाल f(t) = 2t + 1 का औसत मान, 0 से 6","speed",{"m":"f̄ = ∫ f ÷ (b − a)","b":2,"c":1,"x1":0,"x2":6}],
  ["hi","साइकिल का वेग v = t - 4, 0 से 8: विस्थापन और कुल दूरी","speed",{"m":"v(t): ∫ v dt, ∫ |v| dt","b":1,"c":-4,"x1":0,"x2":8}],
  ["te","సైకిల్ వేగం f(t) = t + 3 సగటు విలువ, 0 నుంచి 6","speed",{"m":"f̄ = ∫ f ÷ (b − a)","b":1,"c":3,"x1":0,"x2":6}],
  ["te","సైకిల్ వేగం v = t - 2, 0 నుంచి 6: స్థానభ్రంశం, మొత్తం దూరం","speed",{"m":"v(t): ∫ v dt, ∫ |v| dt","b":1,"c":-2,"x1":0,"x2":6}],
  ["ta","மிதிவண்டி வேகம் f(t) = 3t + 2 இன் சராசரி மதிப்பு, 0 முதல் 4","speed",{"m":"f̄ = ∫ f ÷ (b − a)","b":3,"c":2,"x1":0,"x2":4}],
  ["ta","மிதிவண்டி வேகம் v = t - 5, 0 முதல் 10: இடப்பெயர்ச்சி, மொத்தத் தொலைவு","speed",{"m":"v(t): ∫ v dt, ∫ |v| dt","b":1,"c":-5,"x1":0,"x2":10}],
  ["kn","ಸೈಕಲ್ ವೇಗ f(t) = t + 2 ರ ಸರಾಸರಿ ಮೌಲ್ಯ, 0 ರಿಂದ 6","speed",{"m":"f̄ = ∫ f ÷ (b − a)","b":1,"c":2,"x1":0,"x2":6}],
  ["kn","ಸೈಕಲ್ ವೇಗ v = t - 3, 0 ರಿಂದ 9: ಸ್ಥಾನಪಲ್ಲಟ ಮತ್ತು ಒಟ್ಟು ದೂರ","speed",{"m":"v(t): ∫ v dt, ∫ |v| dt","b":1,"c":-3,"x1":0,"x2":9}]
],
// every string, by language; keys are written without the "integral." prefix
i18n:{
 en:{
   "sw.and":"and","sw.ell1":"A field shaped like an oval (ellipse) is {L} m long and {Wd} m wide: half-widths a = {a} m and b = {b} m.","sw.ell2":"Integration adds up thin strips across the shape. For any oval the strips add up to the simple rule <b>π × a × b</b> (π ≈ 3.14).","sw.ell3":"Area = 3.14 × {a} × {b} ≈ <b>{E} m²</b>.","sw.circle":"With a = b it is a circle: π × r × r.","sw.tryEll":"Try it: make a and b equal and watch the oval become a circle.","sw.mv1":"An object moves with speed rule v(t) = {fp} m/s, from t = {lo} s to t = {hi} s. A negative speed means it moves backwards.","sw.mv2":"Adding up speed × time gives how far it went. Forward counts +, backward counts −.","sw.mv3":"Net change in position (<b>displacement</b>) = {A} m. Total ground covered (<b>distance</b>, all counted +) = {D} m.","sw.turn":"It turns around at t = {t} s, so the two numbers differ.","sw.noTurn":"It never turns around here, so both numbers are the same size.","sw.tryMv":"Try it: move the \"c\" slider down until the graph dips below the axis, and compare the two numbers.","sw.ex.speed":"A bike's speed changes with time: speed = {fp} m/s (metres each second).","sw.ex.tap":"Water flows from a tap at a changing rate: {fp} L/min (litres each minute).","sw.ex.solar":"A solar panel's power changes through the day: {fp} kW (kilowatts) at hour t.","sw.ex.rain":"Rain falls at a changing rate: {fp} mm/h (millimetres each hour).","sw.look":"We look from t = {lo} to t = {hi} {xu}.","sw.idea":"Rate × time = amount. When the rate keeps changing, cut the time into thin strips and add rate × width for each. That total is the <b>area under the graph</b>.","sw.rs1":"With {n} strips, each {w} {xu} wide: using the left edges gives {RL}, the right edges {RR}, the middles {RM} {tu}.","sw.rs2":"The exact area is <b>{A} {tu}</b>. More, thinner strips get closer to it.","sw.tryRs":"Try it: move the \"n strips\" slider up and watch the bars hug the curve.","sw.ft1":"The amount collected from t = {lo} up to t = {xm} {xu} is {Ax} {tu}; up to t = {hi} it is {A} {tu}.","sw.ft2":"At t = {xm} the amount is growing at {fx} {ru}: exactly the height of the rate graph there.","sw.tryFt":"Try it: change \"to t =\" and watch the collected amount grow.","sw.btw1":"Here we want the area <b>between</b> two graphs, f and g: add up (top − bottom) for each thin strip.","sw.btw2":"Area between them from t = {lo} to {hi}: <b>{Ab} {tu}</b>.","sw.cross":"They cross at t = {t}.","sw.tryBtw":"Try it: change g's constant and watch the shaded gap grow or shrink.","sw.zero":"From {lo} to {hi} no time passes, so the total is <b>0 {tu}</b>.","sw.tryZero":"Try it: move the \"to t =\" slider away from \"from t =\" and watch a shaded area appear.","sw.sum8":"With 8 strips the sum is {S} {tu}. The exact total is <b>{A} {tu}</b>.","sw.neg":"It is negative because the graph is mostly below the axis (area below counts as minus).","sw.split":"Split at the middle, t = {mid}: {A1} + {A2} = {A}. Going backwards (from {hi} to {lo}) flips the sign: {nA}.","sw.avg":"Average rate = total ÷ time = {A} ÷ {T} = <b>{avg} {ru}</b>: a steady rate that gives the same total.","sw.steady":"That is like a steady {avg} {ru} for the whole {T} {xu}.","sw.try":"Try it: move the \"to t =\" slider and watch the shaded area and the total change.",
  "c.m6":"average value","c.m7":"particle motion: displacement and distance","v.disp":"displacement","v.dist":"total distance","v.turn":"turns (v = 0)","av.t1":"f(t) = {f} from t = {lo} to {hi}: the area is ∫ = {A} {tu}.","av.t2":"Average value f̄ = area ÷ width = {A} ÷ {w} = {avg} {ru}. Watch the area level out like water: the flat rectangle of height f̄ holds exactly the same area.","av.t3":"Mean value theorem for integrals: a continuous f really takes the value f̄ somewhere inside: f(c) = f̄ at c = {c}.","av.t4":"Ask: is the average value the same as (f(a) + f(b)) ÷ 2? (Only for straight lines: a curve spends different amounts of time at each height.)","pm.t1":"If v(t) = {f} m/s, then ∫ v dt from {lo} to {hi} s is the displacement: {A} m (where the particle ends up, compared with its start).","pm.t2":"v = 0 at t = {z}: the particle stops and turns back. The pink area (v < 0) counts as moving backwards.","pm.t2n":"v never changes sign here, so the particle never turns back and distance = |displacement|.","pm.t3":"Total distance = ∫ |v| dt = {D} m: every bit of motion counts as positive, so add the green and pink areas instead of letting them cancel.","pm.t4":"Ask: when is the distance bigger than the displacement? (Whenever the particle turns back: split the integral at each v = 0.)","av.q1":"On the board: find the average value of f(t) = {f} from t = {lo} to {hi}, and a time c where f(c) equals it.","pm.q1":"On the board: a particle has velocity v(t) = {f} m/s from t = {lo} to {hi} s. Find its displacement and the total distance travelled.","pm.s2":"v = 0 at t = {z}: split the integral there","pm.a":"displacement {A} m; distance {D} m","c.level":"the area levels out…","c.same":"same area, height f̄","c.pm":"displacement {A}, distance {D}",
  "p.rn":"n strips (Riemann)","c.m4":"Riemann sums","c.m5":"accumulation function","tr1":"With n = {n} strips of width Δt = {rw} {xu}: left sum {L}, right sum {R}, midpoint {M}, trapezoid {T} — the exact integral is {A} {tu}.","tr2":"In sigma notation a Riemann sum is Σ f(tᵢ)Δt. The definite integral is its limit: ∫ₐᵇ f(t) dt = Σ f(tᵢ)Δt as n → ∞. Move the n slider and watch all four sums close in.","tr3":"Ask: when is the left sum too big? (When f is decreasing.) Why are the midpoint and trapezoid errors opposite for a curve that bends one way?","ta1":"A(x) = ∫ₐˣ f(t) dt collects area as x moves right. At x = {x} {xu}: A = {Ax} {tu}, and its slope A′(x) = f(x) = {fx} {ru} — the Fundamental Theorem of Calculus, part 1.","ta2":"Part 2: ∫ₐᵇ f(t) dt = F(b) − F(a) = {A} {tu} for any antiderivative F. Differentiating an accumulation undoes the integral; integrating a rate rebuilds the total.","ta3":"Ask: where is A(x) increasing? (Where f > 0.) Where does A have a maximum? (Where f changes from + to −.)","tavg":"Average value: f̄ = (1 ÷ (b − a)) ∫ₐᵇ f = {avg} {ru} — the height of the rectangle with the same area (mean value theorem for integrals).","tdist":"If f is a velocity, ∫ f is the displacement {A} {tu}; the total distance is ∫ |f| = {D} {tu}, which counts the parts below the axis as positive.","tprop":"Properties: ∫ₐᵃ f = 0, ∫ᵇₐ f = −∫ₐᵇ f, ∫ₐᶜ f + ∫ᶜᵇ f = ∫ₐᵇ f, ∫ k·f = k∫ f, ∫ (f + g) = ∫ f + ∫ g.","qr1":"On the board: f(t) = {f} from t = {lo} to {hi} with n = {n} strips. Find the left, right, midpoint and trapezoid sums.","qa1":"On the board: A(x) = ∫ from {lo} to x of ({f}) dt. Find A({x}) and A′({x}).","qavg":"Find the average value of f(t) = {k}t² on [0, {b}].","qdist":"A particle has velocity v(t) = t − {k} m/s for 0 ≤ t ≤ {T} s. Find its displacement and the total distance travelled.","qftc":"g(x) = ∫ from 1 to x of (t³ + {k}) dt. Find g′({m}).","sftc":"FTC part 1: d/dx ∫ₐˣ f(t) dt = f(x).",
  "name":"Area Under a Curve (Integration)",
  "fsub":"F is the antiderivative: for f(t) = at² + bt + c, F(t) = at³/3 + bt²/2 + ct. Area below the t-axis counts as negative.",
  "idea":"A rate × time gives an amount. When the rate keeps changing, add up thin strips: the total is the area under the rate graph.",
  "p.a":"a (t² term)","p.b":"b (t term)","p.c":"c (constant)","p.x1":"from t =","p.x2":"to t =",
  "ex.speed":"🚴 Distance from a speed graph","ex.tap":"🚰 Water from a tap","ex.solar":"☀️ Solar energy in a day","ex.rain":"🌧️ Total rainfall",
  "speed.xl":"time (s)","speed.yl":"speed (m/s)","speed.xu":"s","speed.ru":"m/s","speed.tu":"m","speed.q":"speed",
  "tap.xl":"time (min)","tap.yl":"flow rate (L/min)","tap.xu":"min","tap.ru":"L/min","tap.tu":"L","tap.q":"flow rate",
  "solar.xl":"time of day (h)","solar.yl":"power (kW)","solar.xu":"h","solar.ru":"kW","solar.tu":"kW·h","solar.q":"power",
  "rain.xl":"time (h)","rain.yl":"rain rate (mm/h)","rain.xu":"h","rain.ru":"mm/h","rain.tu":"mm","rain.q":"rainfall rate",
  "v.f":"rate graph","v.F":"antiderivative","v.lim":"from → to","v.area":"area (total)","v.avg":"average rate",
  "t1":"The total is the area under the {q} graph from t = {lo} to t = {hi} {xu}.",
  "t2":"Antiderivative: F(t) = {F}. Area = F({hi}) − F({lo}) = {A} {tu}.",
  "t3":"With 8 thin strips the sum is {S} {tu}; more, thinner strips get closer to the exact {A} {tu}.",
  "t4.speed":"Ask: what steady speed would cover the same {A} m in the same time? ({avg} m/s, the average height of the graph)",
  "t4.tap":"Ask: the flow rises and then falls. Where on the graph is the bucket filling fastest?",
  "t4.solar":"A rooftop panel's energy for the day is this area. Ask: how would a cloudy afternoon change the curve and the energy?",
  "t4.rain":"Rain gauges collect exactly this total. Ask: what does a tall, narrow peak in the rate mean for a storm?",
  "c.strips":"{n} strips ≈ {S}",
  "q1":"On the board: f(t) = {f}. Find the area under it from t = {lo} to t = {hi}.",
  "q2":"A cyclist rides at a steady {v} m/s for {t} s. How far does she go? (the area is a rectangle)",
  "q3":"A car speeds up evenly from 0 to {v} m/s in {t} s. How far does it travel? (the area is a triangle)",
  "q4":"Rain falls at r = {k}t² mm/h. How much rain falls from t = 0 to t = {T} h?",
  "p.m":"what to find","p.gk":"g: t² term","p.gd":"g: t term",
  "p.ge":"g: constant","p.ea":"semi-axis a","p.eb":"semi-axis b",
  "v.meet":"curves meet at","v.quarter":"one quarter (0 to a)",
  "t5":"Swap the limits and the sign flips: ∫ from {hi} to {lo} = {nA} {tu}.","m2.t5":"A farmer's plot between a curved canal and a straight road: its area is ∫ (upper − lower) along the road. Ask: where is the plot widest?",
  "m2.t6":"Two parabolas meet twice and close a leaf shape. Ask: why is no split needed between the two meeting points?","m3.t5":"A stadium field is close to an ellipse. Ask: if a and b both double, what happens to the area?","m1.t1":"Split at c = {c}: ∫ from {lo} to {c} = {A1} and ∫ from {c} to {hi} = {A2}. Together: {A} {tu}.",
  "m1.t2":"Swap the limits and the sign flips: ∫ from {hi} to {lo} = {nA} {tu}. Equal limits give 0.","m1.t3":"Odd function (f(−x) = −f(x)): ∫ from −a to a = 0. Even function (f(−x) = f(x)): ∫ from −a to a = 2 × ∫ from 0 to a.","m1.t4":"∫ from 0 to a of f(x) dx = ∫ from 0 to a of f(a − x) dx: flipping the graph left to right keeps its area. The letter does not matter: ∫ f(x) dx = ∫ f(t) dt.",
  "m2.t1":"Area between the curves = ∫ (upper − lower) dt from t = {lo} to {hi} = {Ab} {tu}.","m2.t2":"The curves meet where f − g = 0: t = {rt}. The meeting points are the natural limits of the region.","m2.t2n":"f − g = 0 has no real root: the curves never meet, so one stays above the other everywhere.",
  "m2.t3":"If the curves cross inside the limits, split there and add each part as positive. Without splitting, ∫ (f − g) dt = {Ah}.","m2.t4":"A curve and a straight line is the same idea: make g a line g(t) = dt + e by setting its t² term to 0.","m3.t1":"Ellipse x²/{a2} + y²/{b2} = 1 (a = {a}, b = {b}): the top half is y = (b/a)√(a² − x²).",
  "m3.t2":"Area = 4 × ∫ from 0 to a of (b/a)√(a² − x²) dx = 4 × {Q} = πab = {E} m².","m3.t3":"When a = b = r the ellipse is the circle x² + y² = r², and the same integral gives πr².","m3.t4":"Ask: compared with a circle of radius a, the ellipse's area is multiplied by b/a = {ratio}. Why?",
  "c.m1":"properties: split or swap the limits","c.m2":"area between two curves","c.m3":"area of an ellipse or circle",
  "c.circ":"a = b: a circle, πr²","c.ell":"ellipse: πab","m2.split":"split at t = {t} (the curves cross there)",
  "m1.q1":"On the board: f(t) = {f}. Show that ∫ from {lo} to {hi} = ∫ from {lo} to {c} + ∫ from {c} to {hi}.","m1.q2":"∫ from 0 to {k} of f(x) dx = {P} and ∫ from {k} to {n} of f(x) dx = {Q}. Find ∫ from 0 to {n} and ∫ from {n} to 0.","m1.q3":"Find ∫ from −{k} to {k} of (x³ + {c}) dx.",
  "m1.q4":"Use the even-function rule to find ∫ from −{k} to {k} of x² dx.","m2.q1":"On the board: f(t) = {f} and g(t) = {g}. Find the area between them from t = {lo} to t = {hi}.","m2.q2":"Find the area between the parabola y = x² and the line y = {k}x.",
  "m2.q3":"Find the area enclosed by the parabola y = x² and the line y = {c}.","m2.q4":"Find the area between the curves y = x² and y = {k}x − x².","m3.q1":"On the board: an ellipse with a = {a} m and b = {b} m. Find its area by integration.",
  "m3.q2":"Find the area of the circle x² + y² = {r2} by integration.","m3.q3":"Find the area of the ellipse x²/{A} + y²/{B} = 1.","m3.q4":"Find the area of the circle x² + y² = {r2} in the first quadrant (from x = 0 to x = {r})."
 },
 es:{
   "sw.and":"y","sw.ell1":"Un campo con forma de óvalo (elipse) mide {L} m de largo y {Wd} m de ancho: semiejes a = {a} m y b = {b} m.","sw.ell2":"La integración suma franjas finas a lo ancho de la figura. Para cualquier óvalo las franjas suman la regla sencilla <b>π × a × b</b> (π ≈ 3.14).","sw.ell3":"Área = 3.14 × {a} × {b} ≈ <b>{E} m²</b>.","sw.circle":"Con a = b es un círculo: π × r × r.","sw.tryEll":"Pruébalo: haz a y b iguales y mira cómo el óvalo se vuelve un círculo.","sw.mv1":"Un objeto se mueve con la regla de velocidad v(t) = {fp} m/s, desde t = {lo} s hasta t = {hi} s. Una velocidad negativa significa que va hacia atrás.","sw.mv2":"Sumar velocidad × tiempo da cuánto ha recorrido. Hacia delante cuenta +, hacia atrás cuenta −.","sw.mv3":"Cambio neto de posición (<b>desplazamiento</b>) = {A} m. Recorrido total (<b>distancia</b>, todo contado +) = {D} m.","sw.turn":"Da la vuelta en t = {t} s, por eso los dos números son distintos.","sw.noTurn":"Aquí nunca da la vuelta, así que los dos números tienen el mismo tamaño.","sw.tryMv":"Pruébalo: baja el control \"c\" hasta que la gráfica pase por debajo del eje y compara los dos números.","sw.ex.speed":"La velocidad de una bici cambia con el tiempo: velocidad = {fp} m/s (metros cada segundo).","sw.ex.tap":"El agua sale de un grifo a un ritmo que cambia: {fp} L/min (litros cada minuto).","sw.ex.solar":"La potencia de un panel solar cambia a lo largo del día: {fp} kW (kilovatios) en la hora t.","sw.ex.rain":"La lluvia cae a un ritmo que cambia: {fp} mm/h (milímetros cada hora).","sw.look":"Miramos desde t = {lo} hasta t = {hi} {xu}.","sw.idea":"Ritmo × tiempo = cantidad. Si el ritmo cambia todo el rato, corta el tiempo en franjas finas y suma ritmo × ancho de cada una. Ese total es el <b>área bajo la gráfica</b>.","sw.rs1":"Con {n} franjas de {w} {xu} de ancho: con los bordes izquierdos sale {RL}, con los derechos {RR}, con los centros {RM} {tu}.","sw.rs2":"El área exacta es <b>{A} {tu}</b>. Más franjas, y más finas, se acercan a ella.","sw.tryRs":"Pruébalo: sube el control \"n franjas\" y mira cómo las barras se ajustan a la curva.","sw.ft1":"La cantidad acumulada desde t = {lo} hasta t = {xm} {xu} es {Ax} {tu}; hasta t = {hi} es {A} {tu}.","sw.ft2":"En t = {xm} la cantidad crece a {fx} {ru}: justo la altura de la gráfica del ritmo ahí.","sw.tryFt":"Pruébalo: cambia el tiempo final y mira cómo crece la cantidad acumulada.","sw.btw1":"Aquí queremos el área <b>entre</b> dos gráficas, f y g: suma (arriba − abajo) en cada franja fina.","sw.btw2":"Área entre ellas desde t = {lo} hasta {hi}: <b>{Ab} {tu}</b>.","sw.cross":"Se cruzan en t = {t}.","sw.tryBtw":"Pruébalo: cambia la constante de g y mira cómo el hueco sombreado crece o se encoge.","sw.zero":"De {lo} a {hi} no pasa tiempo, así que el total es <b>0 {tu}</b>.","sw.tryZero":"Pruébalo: separa el tiempo final del tiempo inicial y mira cómo aparece un área sombreada.","sw.sum8":"Con 8 franjas la suma es {S} {tu}. El total exacto es <b>{A} {tu}</b>.","sw.neg":"Es negativo porque la gráfica está sobre todo por debajo del eje (el área de abajo cuenta como menos).","sw.split":"Partiendo por la mitad, t = {mid}: {A1} + {A2} = {A}. Ir hacia atrás (de {hi} a {lo}) cambia el signo: {nA}.","sw.avg":"Ritmo medio = total ÷ tiempo = {A} ÷ {T} = <b>{avg} {ru}</b>: un ritmo constante que da el mismo total.","sw.steady":"Es como un ritmo constante de {avg} {ru} durante los {T} {xu}.","sw.try":"Pruébalo: mueve el tiempo final y mira cómo cambian el área sombreada y el total.",
  "c.m6":"valor medio","c.m7":"movimiento de una partícula: desplazamiento y distancia","v.disp":"desplazamiento","v.dist":"distancia total","v.turn":"da la vuelta (v = 0)","av.t1":"f(t) = {f} de t = {lo} a {hi}: el área es ∫ = {A} {tu}.","av.t2":"Valor medio f̄ = área ÷ ancho = {A} ÷ {w} = {avg} {ru}. Mira cómo el área se nivela como el agua: el rectángulo plano de altura f̄ guarda exactamente la misma área.","av.t3":"Teorema del valor medio para integrales: una f continua toma de verdad el valor f̄ en algún punto interior: f(c) = f̄ en c = {c}.","av.t4":"Pregunta: ¿el valor medio es igual a (f(a) + f(b)) ÷ 2? (Solo para rectas: una curva pasa distinto tiempo en cada altura.)","pm.t1":"Si v(t) = {f} m/s, entonces ∫ v dt de {lo} a {hi} s es el desplazamiento: {A} m (dónde termina la partícula respecto a su salida).","pm.t2":"v = 0 en t = {z}: la partícula se detiene y vuelve. El área rosa (v < 0) cuenta como movimiento hacia atrás.","pm.t2n":"Aquí v nunca cambia de signo, así que la partícula nunca vuelve y distancia = |desplazamiento|.","pm.t3":"Distancia total = ∫ |v| dt = {D} m: todo el movimiento cuenta como positivo, así que suma las áreas verde y rosa en vez de dejar que se cancelen.","pm.t4":"Pregunta: ¿cuándo es la distancia mayor que el desplazamiento? (Siempre que la partícula vuelve: divide la integral en cada v = 0.)","av.q1":"En la pizarra: halla el valor medio de f(t) = {f} de t = {lo} a {hi}, y un instante c en el que f(c) lo iguala.","pm.q1":"En la pizarra: una partícula tiene velocidad v(t) = {f} m/s de t = {lo} a {hi} s. Halla su desplazamiento y la distancia total recorrida.","pm.s2":"v = 0 en t = {z}: divide la integral ahí","pm.a":"desplazamiento {A} m; distancia {D} m","c.level":"el área se nivela…","c.same":"misma área, altura f̄","c.pm":"desplazamiento {A}, distancia {D}",
  "p.rn":"n franjas (Riemann)","c.m4":"sumas de Riemann","c.m5":"función de acumulación","tr1":"Con n = {n} franjas de ancho Δt = {rw} {xu}: suma izquierda {L}, derecha {R}, punto medio {M}, trapecios {T}; la integral exacta es {A} {tu}.","tr2":"En notación sigma una suma de Riemann es Σ f(tᵢ)Δt. La integral definida es su límite: ∫ₐᵇ f(t) dt = Σ f(tᵢ)Δt cuando n → ∞. Mueve n y mira cómo se acercan las cuatro sumas.","tr3":"Pregunta: ¿cuándo la suma izquierda es demasiado grande? (Cuando f decrece.) ¿Por qué los errores del punto medio y del trapecio tienen signos opuestos si la curva se dobla hacia un lado?","ta1":"A(x) = ∫ₐˣ f(t) dt acumula área al mover x a la derecha. En x = {x} {xu}: A = {Ax} {tu} y su pendiente A′(x) = f(x) = {fx} {ru}: teorema fundamental del cálculo, parte 1.","ta2":"Parte 2: ∫ₐᵇ f(t) dt = F(b) − F(a) = {A} {tu} para cualquier antiderivada F. Derivar una acumulación deshace la integral; integrar una razón reconstruye el total.","ta3":"Pregunta: ¿dónde crece A(x)? (Donde f > 0.) ¿Dónde tiene A un máximo? (Donde f pasa de + a −.)","tavg":"Valor medio: f_med = (1 ÷ (b − a)) ∫ₐᵇ f = {avg} {ru}: la altura del rectángulo con la misma área (teorema del valor medio para integrales).","tdist":"Si f es una velocidad, ∫ f es el desplazamiento {A} {tu}; la distancia total es ∫ |f| = {D} {tu}, que cuenta como positivas las partes bajo el eje.","tprop":"Propiedades: ∫ₐᵃ f = 0, ∫ᵇₐ f = −∫ₐᵇ f, ∫ₐᶜ f + ∫ᶜᵇ f = ∫ₐᵇ f, ∫ k·f = k∫ f, ∫ (f + g) = ∫ f + ∫ g.","qr1":"En la pizarra: f(t) = {f} de t = {lo} a {hi} con n = {n} franjas. Halla las sumas izquierda, derecha, de punto medio y de trapecios.","qa1":"En la pizarra: A(x) = ∫ de {lo} a x de ({f}) dt. Halla A({x}) y A′({x}).","qavg":"Halla el valor medio de f(t) = {k}t² en [0, {b}].","qdist":"Una partícula tiene velocidad v(t) = t − {k} m/s para 0 ≤ t ≤ {T} s. Halla su desplazamiento y la distancia total recorrida.","qftc":"g(x) = ∫ de 1 a x de (t³ + {k}) dt. Halla g′({m}).","sftc":"TFC parte 1: d/dx ∫ₐˣ f(t) dt = f(x).",
  "name":"Área bajo una curva (integración)",
  "fsub":"F es la antiderivada: para f(t) = at² + bt + c, F(t) = at³/3 + bt²/2 + ct. El área por debajo del eje t cuenta como negativa.",
  "idea":"Una razón × tiempo da una cantidad. Si la razón cambia, suma franjas delgadas: el total es el área bajo la gráfica de la razón.",
  "p.a":"a (término en t²)","p.b":"b (término en t)","p.c":"c (constante)","p.x1":"desde t =","p.x2":"hasta t =",
  "ex.speed":"🚴 Distancia con una gráfica de rapidez","ex.tap":"🚰 Agua de una llave","ex.solar":"☀️ Energía solar en un día","ex.rain":"🌧️ Lluvia total",
  "speed.xl":"tiempo (s)","speed.yl":"rapidez (m/s)","speed.xu":"s","speed.ru":"m/s","speed.tu":"m","speed.q":"rapidez",
  "tap.xl":"tiempo (minutos)","tap.yl":"caudal (L/minuto)","tap.xu":"minutos","tap.ru":"L/minuto","tap.tu":"L","tap.q":"caudal",
  "solar.xl":"hora del día (h)","solar.yl":"potencia (kW)","solar.xu":"horas","solar.ru":"kW","solar.tu":"kW·h","solar.q":"potencia",
  "rain.xl":"tiempo (h)","rain.yl":"lluvia (mm/h)","rain.xu":"horas","rain.ru":"mm/h","rain.tu":"mm","rain.q":"intensidad de lluvia",
  "v.f":"gráfica de la razón","v.F":"antiderivada","v.lim":"desde → hasta","v.area":"área (total)","v.avg":"razón media",
  "t1":"El total es el área bajo la gráfica de {q} desde t = {lo} hasta t = {hi} {xu}.",
  "t2":"Antiderivada: F(t) = {F}. Área = F({hi}) − F({lo}) = {A} {tu}.",
  "t3":"Con 8 franjas delgadas la suma es {S} {tu}; con más franjas, más delgadas, se acerca al valor exacto {A} {tu}.",
  "t4.speed":"Pregunta: ¿qué rapidez constante recorrería los mismos {A} m en el mismo tiempo? ({avg} m/s, la altura media de la gráfica)",
  "t4.tap":"Pregunta: el caudal sube y luego baja. ¿En qué parte de la gráfica se llena más rápido la cubeta?",
  "t4.solar":"La energía diaria de un panel en el techo es esta área. Pregunta: ¿cómo cambiarían la curva y la energía con una tarde nublada?",
  "t4.rain":"Los pluviómetros recogen justo este total. Pregunta: ¿qué significa para una tormenta un pico alto y estrecho en la intensidad?",
  "c.strips":"{n} franjas ≈ {S}",
  "q1":"En la pizarra: f(t) = {f}. Halla el área bajo la curva desde t = {lo} hasta t = {hi}.",
  "q2":"Una ciclista va a {v} m/s constantes durante {t} s. ¿Qué distancia recorre? (el área es un rectángulo)",
  "q3":"Un auto acelera de manera uniforme de 0 a {v} m/s en {t} s. ¿Qué distancia recorre? (el área es un triángulo)",
  "q4":"La lluvia cae a r = {k}t² mm/h. ¿Cuánta lluvia cae desde t = 0 hasta t = {T} h?",
  "p.m":"qué calcular","p.gk":"g: término en t²","p.gd":"g: término en t",
  "p.ge":"g: constante","p.ea":"semieje a","p.eb":"semieje b",
  "v.meet":"las curvas se cortan en","v.quarter":"un cuarto (de 0 a a)",
  "t5":"Si se intercambian los límites, cambia el signo: ∫ de {hi} a {lo} = {nA} {tu}.","m2.t5":"Una parcela entre un canal curvo y una carretera recta: su área es ∫ (superior − inferior) a lo largo de la carretera. Pregunta: ¿dónde es más ancha?",
  "m2.t6":"Dos parábolas se cortan dos veces y cierran una forma de hoja. Pregunta: ¿por qué no hace falta dividir entre los dos puntos de corte?","m3.t5":"El campo de un estadio se parece a una elipse. Pregunta: si a y b se duplican, ¿qué le pasa al área?","m1.t1":"Dividimos en c = {c}: ∫ de {lo} a {c} = {A1} e ∫ de {c} a {hi} = {A2}. Juntas: {A} {tu}.",
  "m1.t2":"Si se intercambian los límites, cambia el signo: ∫ de {hi} a {lo} = {nA} {tu}. Con límites iguales da 0.","m1.t3":"Función impar (f(−x) = −f(x)): ∫ de −a a a = 0. Función par (f(−x) = f(x)): ∫ de −a a a = 2 × ∫ de 0 a a.","m1.t4":"∫ de 0 a a de f(x) dx = ∫ de 0 a a de f(a − x) dx: reflejar la gráfica de izquierda a derecha no cambia el área. La letra no importa: ∫ f(x) dx = ∫ f(t) dt.",
  "m2.t1":"Área entre las curvas = ∫ (superior − inferior) dt de t = {lo} a {hi} = {Ab} {tu}.","m2.t2":"Las curvas se cortan donde f − g = 0: t = {rt}. Los puntos de corte son los límites naturales de la región.","m2.t2n":"f − g = 0 no tiene raíz real: las curvas nunca se cortan y una queda siempre por encima de la otra.",
  "m2.t3":"Si las curvas se cruzan dentro de los límites, se divide ahí y cada parte se suma como positiva. Sin dividir, ∫ (f − g) dt = {Ah}.","m2.t4":"Una curva y una recta es la misma idea: g se vuelve la recta g(t) = dt + e si su término en t² vale 0.","m3.t1":"Elipse x²/{a2} + y²/{b2} = 1 (a = {a}, b = {b}): la mitad superior es y = (b/a)√(a² − x²).",
  "m3.t2":"Área = 4 × ∫ de 0 a a de (b/a)√(a² − x²) dx = 4 × {Q} = πab = {E} m².","m3.t3":"Si a = b = r, la elipse es la circunferencia x² + y² = r² y la misma integral da πr².","m3.t4":"Pregunta: comparada con un círculo de radio a, el área de la elipse se multiplica por b/a = {ratio}. ¿Por qué?",
  "c.m1":"propiedades: dividir o intercambiar límites","c.m2":"área entre dos curvas","c.m3":"área de una elipse o un círculo",
  "c.circ":"a = b: un círculo, πr²","c.ell":"elipse: πab","m2.split":"se divide en t = {t} (ahí se cruzan las curvas)",
  "m1.q1":"En la pizarra: f(t) = {f}. Demuestra que ∫ de {lo} a {hi} = ∫ de {lo} a {c} + ∫ de {c} a {hi}.","m1.q2":"∫ de 0 a {k} de f(x) dx = {P} e ∫ de {k} a {n} de f(x) dx = {Q}. Halla ∫ de 0 a {n} e ∫ de {n} a 0.","m1.q3":"Halla ∫ de −{k} a {k} de (x³ + {c}) dx.",
  "m1.q4":"Usa la regla de la función par para hallar ∫ de −{k} a {k} de x² dx.","m2.q1":"En la pizarra: f(t) = {f} y g(t) = {g}. Halla el área entre ellas de t = {lo} a t = {hi}.","m2.q2":"Halla el área entre la parábola y = x² y la recta y = {k}x.",
  "m2.q3":"Halla el área encerrada por la parábola y = x² y la recta y = {c}.","m2.q4":"Halla el área entre las curvas y = x² e y = {k}x − x².","m3.q1":"En la pizarra: una elipse con a = {a} m y b = {b} m. Halla su área por integración.",
  "m3.q2":"Halla por integración el área del círculo x² + y² = {r2}.","m3.q3":"Halla el área de la elipse x²/{A} + y²/{B} = 1.","m3.q4":"Halla el área del círculo x² + y² = {r2} en el primer cuadrante (de x = 0 a x = {r})."
 },
 hi:{
   "sw.and":"और","sw.ell1":"अंडाकार (दीर्घवृत्त) आकार का एक मैदान {L} m लंबा और {Wd} m चौड़ा है: अर्ध-अक्ष a = {a} m और b = {b} m।","sw.ell2":"समाकलन आकार के आर-पार पतली पट्टियों को जोड़ता है। किसी भी अंडाकार के लिए पट्टियाँ जुड़कर सरल नियम <b>π × a × b</b> देती हैं (π ≈ 3.14)।","sw.ell3":"क्षेत्रफल = 3.14 × {a} × {b} ≈ <b>{E} m²</b>।","sw.circle":"a = b होने पर यह वृत्त है: π × r × r।","sw.tryEll":"करके देखो: a और b बराबर करो और देखो अंडाकार वृत्त बन जाता है।","sw.mv1":"एक वस्तु चाल नियम v(t) = {fp} m/s से चलती है, t = {lo} s से t = {hi} s तक। ऋणात्मक चाल का अर्थ है कि वह पीछे जा रही है।","sw.mv2":"चाल × समय जोड़ने से पता चलता है कि वह कितनी दूर गई। आगे को + और पीछे को − गिनते हैं।","sw.mv3":"स्थिति में कुल बदलाव (<b>विस्थापन</b>) = {A} m। तय की गई कुल ज़मीन (<b>दूरी</b>, सब + गिना) = {D} m।","sw.turn":"यह t = {t} s पर मुड़ती है, इसलिए दोनों संख्याएँ अलग हैं।","sw.noTurn":"यहाँ यह कभी नहीं मुड़ती, इसलिए दोनों संख्याएँ बराबर आकार की हैं।","sw.tryMv":"करके देखो: \"c\" स्लाइडर को तब तक नीचे करो जब तक ग्राफ़ अक्ष के नीचे न जाए, और दोनों संख्याओं की तुलना करो।","sw.ex.speed":"एक साइकिल की चाल समय के साथ बदलती है: चाल = {fp} m/s (हर सेकंड मीटर)।","sw.ex.tap":"नल से पानी बदलती दर से बहता है: {fp} L/min (हर मिनट लीटर)।","sw.ex.solar":"सौर पैनल की शक्ति दिन भर बदलती है: घंटे t पर {fp} kW (किलोवाट)।","sw.ex.rain":"बारिश बदलती दर से गिरती है: {fp} mm/h (हर घंटे मिलीमीटर)।","sw.look":"हम t = {lo} से t = {hi} {xu} तक देखते हैं।","sw.idea":"दर × समय = मात्रा। जब दर बदलती रहे, तो समय को पतली पट्टियों में काटो और हर पट्टी के लिए दर × चौड़ाई जोड़ो। वही कुल <b>ग्राफ़ के नीचे का क्षेत्रफल</b> है।","sw.rs1":"{n} पट्टियों के साथ, हर एक {w} {xu} चौड़ी: बाएँ किनारों से {RL}, दाएँ किनारों से {RR}, बीच से {RM} {tu} मिलता है।","sw.rs2":"सटीक क्षेत्रफल <b>{A} {tu}</b> है। ज़्यादा और पतली पट्टियाँ उसके और पास आती हैं।","sw.tryRs":"करके देखो: \"n पट्टियाँ\" स्लाइडर बढ़ाओ और देखो छड़ें वक्र से चिपकती जाती हैं।","sw.ft1":"t = {lo} से t = {xm} {xu} तक जमा मात्रा {Ax} {tu} है; t = {hi} तक यह {A} {tu} है।","sw.ft2":"t = {xm} पर मात्रा {fx} {ru} की दर से बढ़ रही है: ठीक वहाँ दर-ग्राफ़ की ऊँचाई।","sw.tryFt":"करके देखो: अंतिम समय बदलो और देखो जमा मात्रा बढ़ती है।","sw.btw1":"यहाँ हमें दो ग्राफ़ों f और g के <b>बीच</b> का क्षेत्रफल चाहिए: हर पतली पट्टी के लिए (ऊपर − नीचे) जोड़ो।","sw.btw2":"t = {lo} से {hi} तक उनके बीच का क्षेत्रफल: <b>{Ab} {tu}</b>।","sw.cross":"वे t = {t} पर काटते हैं।","sw.tryBtw":"करके देखो: g का अचर बदलो और देखो छायांकित खाली जगह बढ़ती या घटती है।","sw.zero":"{lo} से {hi} तक कोई समय नहीं बीतता, इसलिए कुल <b>0 {tu}</b> है।","sw.tryZero":"करके देखो: अंतिम समय को शुरुआती समय से दूर ले जाओ और देखो छायांकित क्षेत्र दिखता है।","sw.sum8":"8 पट्टियों से योग {S} {tu} है। सटीक कुल <b>{A} {tu}</b> है।","sw.neg":"यह ऋणात्मक है क्योंकि ग्राफ़ ज़्यादातर अक्ष के नीचे है (नीचे का क्षेत्रफल ऋण गिना जाता है)।","sw.split":"बीच में t = {mid} पर बाँटो: {A1} + {A2} = {A}। उलटा चलने पर ({hi} से {lo} तक) चिह्न बदल जाता है: {nA}।","sw.avg":"औसत दर = कुल ÷ समय = {A} ÷ {T} = <b>{avg} {ru}</b>: एक स्थिर दर जो वही कुल देती है।","sw.steady":"यह पूरे {T} {xu} तक स्थिर {avg} {ru} जैसा है।","sw.try":"करके देखो: अंतिम समय का स्लाइडर खिसकाओ और देखो छायांकित क्षेत्र और कुल बदलते हैं।",
  "c.m6":"औसत मान","c.m7":"कण की गति: विस्थापन और दूरी","v.disp":"विस्थापन","v.dist":"कुल दूरी","v.turn":"मुड़ता है (v = 0)","av.t1":"t = {lo} से {hi} तक f(t) = {f}: क्षेत्रफल ∫ = {A} {tu} है।","av.t2":"औसत मान f̄ = क्षेत्रफल ÷ चौड़ाई = {A} ÷ {w} = {avg} {ru}। देखें क्षेत्रफल पानी की तरह समतल होता है: ऊँचाई f̄ वाले समतल आयत में ठीक उतना ही क्षेत्रफल है।","av.t3":"समाकलों के लिए माध्य मान प्रमेय: संतत f अंदर कहीं सचमुच मान f̄ लेता है: c = {c} पर f(c) = f̄।","av.t4":"पूछें: क्या औसत मान (f(a) + f(b)) ÷ 2 के बराबर है? (केवल सीधी रेखा के लिए: वक्र हर ऊँचाई पर अलग समय बिताता है।)","pm.t1":"यदि v(t) = {f} m/s है, तो {lo} से {hi} s तक ∫ v dt विस्थापन है: {A} m (कण शुरुआत की तुलना में कहाँ पहुँचा)।","pm.t2":"t = {z} पर v = 0: कण रुककर वापस मुड़ता है। गुलाबी क्षेत्रफल (v < 0) पीछे की गति गिना जाता है।","pm.t2n":"यहाँ v का चिह्न कभी नहीं बदलता, इसलिए कण कभी नहीं मुड़ता और दूरी = |विस्थापन|।","pm.t3":"कुल दूरी = ∫ |v| dt = {D} m: हर गति धनात्मक गिनी जाती है, इसलिए हरे और गुलाबी क्षेत्रफल को कटने देने के बजाय जोड़ें।","pm.t4":"पूछें: दूरी विस्थापन से कब बड़ी होती है? (जब भी कण वापस मुड़ता है: हर v = 0 पर समाकल को बाँटें।)","av.q1":"बोर्ड पर: t = {lo} से {hi} तक f(t) = {f} का औसत मान ज्ञात करें, और ऐसा समय c जहाँ f(c) उसके बराबर हो।","pm.q1":"बोर्ड पर: एक कण का वेग t = {lo} से {hi} s तक v(t) = {f} m/s है। उसका विस्थापन और कुल तय दूरी ज्ञात करें।","pm.s2":"t = {z} पर v = 0: समाकल को वहाँ बाँटें","pm.a":"विस्थापन {A} m; दूरी {D} m","c.level":"क्षेत्रफल समतल हो रहा है…","c.same":"वही क्षेत्रफल, ऊँचाई f̄","c.pm":"विस्थापन {A}, दूरी {D}",
  "p.rn":"n पट्टियाँ (रीमान)","c.m4":"रीमान योग","c.m5":"संचय फलन","tr1":"Δt = {rw} {xu} चौड़ाई की n = {n} पट्टियों से: बायाँ योग {L}, दायाँ {R}, मध्यबिंदु {M}, समलंब {T} — सटीक समाकल {A} {tu} है।","tr2":"सिग्मा संकेतन में रीमान योग Σ f(tᵢ)Δt है। निश्चित समाकल इसकी सीमा है: n → ∞ पर ∫ₐᵇ f(t) dt = Σ f(tᵢ)Δt। n स्लाइडर हिलाएँ और चारों योग पास आते देखें।","tr3":"पूछें: बायाँ योग कब बहुत बड़ा होता है? (जब f ह्रासमान हो।) एक ओर मुड़े वक्र के लिए मध्यबिंदु और समलंब की त्रुटियाँ उल्टी क्यों होती हैं?","ta1":"A(x) = ∫ₐˣ f(t) dt, x के दाएँ बढ़ने पर क्षेत्रफल जमा करता है। x = {x} {xu} पर: A = {Ax} {tu}, और इसकी प्रवणता A′(x) = f(x) = {fx} {ru} — कलन की मूलभूत प्रमेय, भाग 1।","ta2":"भाग 2: किसी भी प्रतिअवकलज F के लिए ∫ₐᵇ f(t) dt = F(b) − F(a) = {A} {tu}। संचय का अवकलन समाकल को उलट देता है; दर का समाकलन कुल को फिर बनाता है।","ta3":"पूछें: A(x) कहाँ बढ़ता है? (जहाँ f > 0।) A का अधिकतम कहाँ है? (जहाँ f, + से − में बदलता है।)","tavg":"औसत मान: f̄ = (1 ÷ (b − a)) ∫ₐᵇ f = {avg} {ru} — समान क्षेत्रफल वाले आयत की ऊँचाई (समाकलों का माध्य मान प्रमेय)।","tdist":"यदि f वेग है तो ∫ f विस्थापन {A} {tu} है; कुल दूरी ∫ |f| = {D} {tu} है, जो अक्ष के नीचे वाले भागों को भी धनात्मक गिनती है।","tprop":"गुण: ∫ₐᵃ f = 0, ∫ᵇₐ f = −∫ₐᵇ f, ∫ₐᶜ f + ∫ᶜᵇ f = ∫ₐᵇ f, ∫ k·f = k∫ f, ∫ (f + g) = ∫ f + ∫ g।","qr1":"बोर्ड पर: t = {lo} से {hi} तक f(t) = {f}, n = {n} पट्टियाँ। बायाँ, दायाँ, मध्यबिंदु और समलंब योग ज्ञात करें।","qa1":"बोर्ड पर: A(x) = {lo} से x तक ({f}) dt का समाकल। A({x}) और A′({x}) ज्ञात करें।","qavg":"[0, {b}] पर f(t) = {k}t² का औसत मान ज्ञात करें।","qdist":"एक कण का वेग 0 ≤ t ≤ {T} s के लिए v(t) = t − {k} m/s है। उसका विस्थापन और तय की गई कुल दूरी ज्ञात करें।","qftc":"g(x) = 1 से x तक (t³ + {k}) dt का समाकल। g′({m}) ज्ञात करें।","sftc":"मूलभूत प्रमेय भाग 1: d/dx ∫ₐˣ f(t) dt = f(x)।",
  "name":"वक्र के नीचे का क्षेत्रफल (समाकलन)",
  "fsub":"F प्रति-अवकलज है: f(t) = at² + bt + c के लिए F(t) = at³/3 + bt²/2 + ct। t-अक्ष के नीचे का क्षेत्रफल ऋणात्मक गिना जाता है।",
  "idea":"दर × समय से मात्रा मिलती है। जब दर बदलती रहे, तो पतली पट्टियाँ जोड़िए: कुल मात्रा दर-ग्राफ़ के नीचे का क्षेत्रफल है।",
  "p.a":"a (t² पद)","p.b":"b (t पद)","p.c":"c (अचर)","p.x1":"t से","p.x2":"t तक",
  "ex.speed":"🚴 चाल-ग्राफ़ से दूरी","ex.tap":"🚰 नल से पानी","ex.solar":"☀️ एक दिन की सौर ऊर्जा","ex.rain":"🌧️ कुल वर्षा",
  "speed.xl":"समय (s)","speed.yl":"चाल (m/s)","speed.xu":"s","speed.ru":"m/s","speed.tu":"m","speed.q":"चाल",
  "tap.xl":"समय (मिनट)","tap.yl":"प्रवाह दर (L/मिनट)","tap.xu":"मिनट","tap.ru":"L/मिनट","tap.tu":"L","tap.q":"प्रवाह दर",
  "solar.xl":"दिन का समय (घंटे)","solar.yl":"शक्ति (kW)","solar.xu":"घंटे","solar.ru":"kW","solar.tu":"kW·h","solar.q":"शक्ति",
  "rain.xl":"समय (घंटे)","rain.yl":"वर्षा दर (mm/घंटा)","rain.xu":"घंटे","rain.ru":"mm/घंटा","rain.tu":"mm","rain.q":"वर्षा दर",
  "v.f":"दर का ग्राफ़","v.F":"प्रति-अवकलज","v.lim":"से → तक","v.area":"क्षेत्रफल (कुल)","v.avg":"औसत दर",
  "t1":"कुल मात्रा t = {lo} से t = {hi} {xu} तक {q} के ग्राफ़ के नीचे का क्षेत्रफल है।",
  "t2":"प्रति-अवकलज: F(t) = {F}। क्षेत्रफल = F({hi}) − F({lo}) = {A} {tu}।",
  "t3":"8 पतली पट्टियों का योग {S} {tu} है; और पतली पट्टियाँ लेने पर योग सटीक मान {A} {tu} के पास पहुँचता है।",
  "t4.speed":"पूछिए: कौन-सी स्थिर चाल उतने ही समय में वही {A} m तय करेगी? ({avg} m/s, ग्राफ़ की औसत ऊँचाई)",
  "t4.tap":"पूछिए: प्रवाह पहले बढ़ता है, फिर घटता है। ग्राफ़ के किस भाग में बाल्टी सबसे तेज़ भरती है?",
  "t4.solar":"छत पर लगे पैनल की एक दिन की ऊर्जा यही क्षेत्रफल है। पूछिए: बादलों वाली दोपहर वक्र और ऊर्जा को कैसे बदलेगी?",
  "t4.rain":"वर्षामापी ठीक यही कुल मात्रा इकट्ठा करता है। पूछिए: दर में ऊँची और पतली चोटी तूफ़ान के बारे में क्या बताती है?",
  "c.strips":"{n} पट्टियाँ ≈ {S}",
  "q1":"बोर्ड पर: f(t) = {f}। t = {lo} से t = {hi} तक इसके नीचे का क्षेत्रफल ज्ञात कीजिए।",
  "q2":"एक साइकिल चालक {t} s तक {v} m/s की स्थिर चाल से चलती है। वह कितनी दूर जाती है? (क्षेत्रफल एक आयत है)",
  "q3":"एक कार {t} s में 0 से {v} m/s तक एकसमान रूप से तेज़ होती है। वह कितनी दूरी तय करती है? (क्षेत्रफल एक त्रिभुज है)",
  "q4":"वर्षा r = {k}t² mm/घंटा की दर से होती है। t = 0 से t = {T} घंटे तक कितनी वर्षा होती है?",
  "p.m":"क्या ज्ञात करें","p.gk":"g: t² पद","p.gd":"g: t पद",
  "p.ge":"g: अचर","p.ea":"अर्ध-अक्ष a","p.eb":"अर्ध-अक्ष b",
  "v.meet":"वक्र मिलते हैं","v.quarter":"एक चौथाई (0 से a)",
  "t5":"सीमाएँ आपस में बदलने पर चिह्न बदल जाता है: {hi} से {lo} तक ∫ = {nA} {tu}।","m2.t5":"घुमावदार नहर और सीधी सड़क के बीच किसान का खेत: इसका क्षेत्रफल सड़क के साथ ∫ (ऊपरी − निचला) है। पूछिए: खेत सबसे चौड़ा कहाँ है?",
  "m2.t6":"दो परवलय दो बार मिलकर पत्ती का आकार बनाते हैं। पूछिए: दोनों मिलन बिंदुओं के बीच समाकल को बाँटने की ज़रूरत क्यों नहीं है?","m3.t5":"स्टेडियम का मैदान लगभग दीर्घवृत्त होता है। पूछिए: a और b दोनों दोगुने हों तो क्षेत्रफल का क्या होगा?","m1.t1":"c = {c} पर बाँटिए: {lo} से {c} तक ∫ = {A1} और {c} से {hi} तक ∫ = {A2}। कुल: {A} {tu}।",
  "m1.t2":"सीमाएँ आपस में बदलने पर चिह्न बदल जाता है: {hi} से {lo} तक ∫ = {nA} {tu}। समान सीमाओं पर 0 मिलता है।","m1.t3":"विषम फलन (f(−x) = −f(x)): −a से a तक ∫ = 0। सम फलन (f(−x) = f(x)): −a से a तक ∫ = 2 × (0 से a तक ∫)।","m1.t4":"0 से a तक ∫ f(x) dx = 0 से a तक ∫ f(a − x) dx: ग्राफ़ को बाएँ-दाएँ पलटने से क्षेत्रफल नहीं बदलता। चर का अक्षर मायने नहीं रखता: ∫ f(x) dx = ∫ f(t) dt।",
  "m2.t1":"वक्रों के बीच का क्षेत्रफल = t = {lo} से {hi} तक ∫ (ऊपरी − निचला) dt = {Ab} {tu}।","m2.t2":"वक्र वहाँ मिलते हैं जहाँ f − g = 0: t = {rt}। मिलन बिंदु क्षेत्र की स्वाभाविक सीमाएँ हैं।","m2.t2n":"f − g = 0 का कोई वास्तविक मूल नहीं: वक्र कभी नहीं मिलते, एक हर जगह दूसरे के ऊपर रहता है।",
  "m2.t3":"यदि वक्र सीमाओं के भीतर काटते हैं, तो वहाँ बाँटिए और हर भाग को धनात्मक जोड़िए। बिना बाँटे ∫ (f − g) dt = {Ah}।","m2.t4":"वक्र और सीधी रेखा भी यही विचार है: g के t² पद को 0 कर दें तो g(t) = dt + e एक रेखा है।","m3.t1":"दीर्घवृत्त x²/{a2} + y²/{b2} = 1 (a = {a}, b = {b}): ऊपरी आधा भाग y = (b/a)√(a² − x²) है।",
  "m3.t2":"क्षेत्रफल = 4 × (0 से a तक ∫ (b/a)√(a² − x²) dx) = 4 × {Q} = πab = {E} m²।","m3.t3":"जब a = b = r हो, तो दीर्घवृत्त वृत्त x² + y² = r² बन जाता है और वही समाकल πr² देता है।","m3.t4":"पूछिए: त्रिज्या a वाले वृत्त की तुलना में दीर्घवृत्त का क्षेत्रफल b/a = {ratio} से गुणा होता है। क्यों?",
  "c.m1":"गुणधर्म: सीमाएँ बाँटना या बदलना","c.m2":"दो वक्रों के बीच क्षेत्रफल","c.m3":"दीर्घवृत्त या वृत्त का क्षेत्रफल",
  "c.circ":"a = b: वृत्त, πr²","c.ell":"दीर्घवृत्त: πab","m2.split":"t = {t} पर बाँटिए (वहाँ वक्र काटते हैं)",
  "m1.q1":"बोर्ड पर: f(t) = {f}। दिखाइए कि {lo} से {hi} तक ∫ = {lo} से {c} तक ∫ + {c} से {hi} तक ∫।","m1.q2":"0 से {k} तक ∫ f(x) dx = {P} और {k} से {n} तक ∫ f(x) dx = {Q}। 0 से {n} तक ∫ और {n} से 0 तक ∫ ज्ञात कीजिए।","m1.q3":"−{k} से {k} तक ∫ (x³ + {c}) dx ज्ञात कीजिए।",
  "m1.q4":"सम फलन के नियम से −{k} से {k} तक ∫ x² dx ज्ञात कीजिए।","m2.q1":"बोर्ड पर: f(t) = {f} और g(t) = {g}। t = {lo} से t = {hi} तक इनके बीच का क्षेत्रफल ज्ञात कीजिए।","m2.q2":"परवलय y = x² और रेखा y = {k}x के बीच का क्षेत्रफल ज्ञात कीजिए।",
  "m2.q3":"परवलय y = x² और रेखा y = {c} से घिरा क्षेत्रफल ज्ञात कीजिए।","m2.q4":"वक्रों y = x² और y = {k}x − x² के बीच का क्षेत्रफल ज्ञात कीजिए।","m3.q1":"बोर्ड पर: a = {a} m और b = {b} m वाला दीर्घवृत्त। समाकलन से इसका क्षेत्रफल ज्ञात कीजिए।",
  "m3.q2":"समाकलन से वृत्त x² + y² = {r2} का क्षेत्रफल ज्ञात कीजिए।","m3.q3":"दीर्घवृत्त x²/{A} + y²/{B} = 1 का क्षेत्रफल ज्ञात कीजिए।","m3.q4":"प्रथम चतुर्थांश में (x = 0 से x = {r} तक) वृत्त x² + y² = {r2} का क्षेत्रफल ज्ञात कीजिए।"
 },
 te:{
   "sw.and":"మరియు","sw.ell1":"అండాకారం (దీర్ఘవృత్తం) లో ఉన్న ఒక మైదానం {L} m పొడవు, {Wd} m వెడల్పు: అర్ధాక్షాలు a = {a} m, b = {b} m.","sw.ell2":"సమాకలనం ఆకారం అడ్డంగా సన్నని పట్టీలను కలుపుతుంది. ఏ అండాకారానికైనా పట్టీలు కలిసి సులభమైన నియమం <b>π × a × b</b> ఇస్తాయి (π ≈ 3.14).","sw.ell3":"వైశాల్యం = 3.14 × {a} × {b} ≈ <b>{E} m²</b>.","sw.circle":"a = b అయితే అది వృత్తం: π × r × r.","sw.tryEll":"ప్రయత్నించు: a, b సమానం చేసి అండాకారం వృత్తంగా మారడం చూడు.","sw.mv1":"ఒక వస్తువు వేగ నియమం v(t) = {fp} m/s తో కదులుతుంది, t = {lo} s నుంచి t = {hi} s వరకు. రుణ వేగం అంటే అది వెనక్కి కదులుతోంది.","sw.mv2":"వేగం × కాలం కలిపితే అది ఎంత దూరం వెళ్లిందో తెలుస్తుంది. ముందుకు + గా, వెనక్కి − గా లెక్కిస్తాం.","sw.mv3":"స్థానంలో నికర మార్పు (<b>స్థానభ్రంశం</b>) = {A} m. మొత్తం నడిచిన నేల (<b>దూరం</b>, అన్నీ + గా) = {D} m.","sw.turn":"అది t = {t} s వద్ద వెనుదిరుగుతుంది, కాబట్టి రెండు సంఖ్యలు వేరు.","sw.noTurn":"ఇక్కడ అది ఎప్పుడూ వెనుదిరగదు, కాబట్టి రెండు సంఖ్యల పరిమాణం ఒకటే.","sw.tryMv":"ప్రయత్నించు: గ్రాఫ్ అక్షం కిందికి దిగే వరకు \"c\" స్లైడర్‌ను తగ్గించి, రెండు సంఖ్యలను పోల్చు.","sw.ex.speed":"ఒక సైకిల్ వేగం కాలంతో మారుతుంది: వేగం = {fp} m/s (ప్రతి సెకనుకు మీటర్లు).","sw.ex.tap":"కుళాయి నుంచి నీరు మారుతున్న రేటుతో ప్రవహిస్తుంది: {fp} L/min (ప్రతి నిమిషానికి లీటర్లు).","sw.ex.solar":"సౌర ఫలకం శక్తి రోజంతా మారుతుంది: గంట t వద్ద {fp} kW (కిలోవాట్లు).","sw.ex.rain":"వర్షం మారుతున్న రేటుతో పడుతుంది: {fp} mm/h (ప్రతి గంటకు మిల్లీమీటర్లు).","sw.look":"మనం t = {lo} నుంచి t = {hi} {xu} వరకు చూస్తాం.","sw.idea":"రేటు × కాలం = పరిమాణం. రేటు మారుతూ ఉంటే, కాలాన్ని సన్నని పట్టీలుగా కోసి ప్రతిదానికీ రేటు × వెడల్పు కలుపు. ఆ మొత్తమే <b>గ్రాఫ్ కింది వైశాల్యం</b>.","sw.rs1":"{n} పట్టీలతో, ఒక్కొక్కటి {w} {xu} వెడల్పు: ఎడమ అంచులతో {RL}, కుడి అంచులతో {RR}, మధ్యలతో {RM} {tu} వస్తుంది.","sw.rs2":"ఖచ్చితమైన వైశాల్యం <b>{A} {tu}</b>. ఎక్కువ, సన్నని పట్టీలు దానికి మరింత దగ్గరవుతాయి.","sw.tryRs":"ప్రయత్నించు: \"n పట్టీలు\" స్లైడర్ పెంచి, కడ్డీలు వక్రాన్ని హత్తుకోవడం చూడు.","sw.ft1":"t = {lo} నుంచి t = {xm} {xu} వరకు సేకరించిన పరిమాణం {Ax} {tu}; t = {hi} వరకు అది {A} {tu}.","sw.ft2":"t = {xm} వద్ద పరిమాణం {fx} {ru} రేటుతో పెరుగుతోంది: అక్కడ రేటు గ్రాఫ్ ఎత్తు సరిగ్గా అదే.","sw.tryFt":"ప్రయత్నించు: చివరి సమయాన్ని మార్చి సేకరించిన పరిమాణం పెరగడం చూడు.","sw.btw1":"ఇక్కడ మనకు f, g అనే రెండు గ్రాఫ్‌ల <b>మధ్య</b> వైశాల్యం కావాలి: ప్రతి సన్నని పట్టీకి (పైది − కిందిది) కలుపు.","sw.btw2":"t = {lo} నుంచి {hi} వరకు వాటి మధ్య వైశాల్యం: <b>{Ab} {tu}</b>.","sw.cross":"అవి t = {t} వద్ద ఖండించుకుంటాయి.","sw.tryBtw":"ప్రయత్నించు: g స్థిరాంకాన్ని మార్చి, షేడ్ చేసిన ఖాళీ పెరగడం లేదా తగ్గడం చూడు.","sw.zero":"{lo} నుంచి {hi} వరకు కాలం గడవదు, కాబట్టి మొత్తం <b>0 {tu}</b>.","sw.tryZero":"ప్రయత్నించు: చివరి సమయాన్ని మొదటి సమయం నుంచి దూరం జరిపి, షేడ్ చేసిన వైశాల్యం కనిపించడం చూడు.","sw.sum8":"8 పట్టీలతో మొత్తం {S} {tu}. ఖచ్చితమైన మొత్తం <b>{A} {tu}</b>.","sw.neg":"గ్రాఫ్ ఎక్కువగా అక్షం కింద ఉన్నందున ఇది రుణం (కింది వైశాల్యం మైనస్‌గా లెక్కిస్తాం).","sw.split":"మధ్యలో t = {mid} వద్ద విభజిస్తే: {A1} + {A2} = {A}. వెనక్కి వెళ్తే ({hi} నుంచి {lo} కి) గుర్తు మారుతుంది: {nA}.","sw.avg":"సగటు రేటు = మొత్తం ÷ కాలం = {A} ÷ {T} = <b>{avg} {ru}</b>: అదే మొత్తాన్ని ఇచ్చే స్థిర రేటు.","sw.steady":"అది మొత్తం {T} {xu} పాటు స్థిరంగా {avg} {ru} లాంటిది.","sw.try":"ప్రయత్నించు: చివరి సమయం స్లైడర్‌ను కదిలించి, షేడ్ చేసిన వైశాల్యం, మొత్తం మారడం చూడు.",
  "c.m6":"సగటు విలువ","c.m7":"కణ చలనం: స్థానభ్రంశం, దూరం","v.disp":"స్థానభ్రంశం","v.dist":"మొత్తం దూరం","v.turn":"వెనుదిరుగుతుంది (v = 0)","av.t1":"t = {lo} నుంచి {hi} వరకు f(t) = {f}: వైశాల్యం ∫ = {A} {tu}.","av.t2":"సగటు విలువ f̄ = వైశాల్యం ÷ వెడల్పు = {A} ÷ {w} = {avg} {ru}. వైశాల్యం నీటిలా సమతలం కావడం చూడండి: f̄ ఎత్తు గల చదునైన దీర్ఘచతురస్రంలో సరిగ్గా అంతే వైశాల్యం ఉంటుంది.","av.t3":"సమాకలనాలకు మధ్యమ విలువ సిద్ధాంతం: అవిచ్ఛిన్న f లోపల ఎక్కడో నిజంగా f̄ విలువ పొందుతుంది: c = {c} వద్ద f(c) = f̄.","av.t4":"అడగండి: సగటు విలువ (f(a) + f(b)) ÷ 2 కి సమానమా? (సరళ రేఖలకు మాత్రమే: వక్రం ప్రతి ఎత్తులో వేర్వేరు సమయం గడుపుతుంది.)","pm.t1":"v(t) = {f} m/s అయితే, {lo} నుంచి {hi} s వరకు ∫ v dt స్థానభ్రంశం: {A} m (కణం మొదలుతో పోలిస్తే ఎక్కడ ఆగింది).","pm.t2":"t = {z} వద్ద v = 0: కణం ఆగి వెనుదిరుగుతుంది. గులాబీ వైశాల్యం (v < 0) వెనుకకు చలనంగా లెక్కిస్తారు.","pm.t2n":"ఇక్కడ v గుర్తు ఎప్పుడూ మారదు, కాబట్టి కణం వెనుదిరగదు, దూరం = |స్థానభ్రంశం|.","pm.t3":"మొత్తం దూరం = ∫ |v| dt = {D} m: ప్రతి చలనం ధనాత్మకంగా లెక్కిస్తారు, కాబట్టి ఆకుపచ్చ, గులాబీ వైశాల్యాలు రద్దు కానివ్వకుండా కలపండి.","pm.t4":"అడగండి: దూరం స్థానభ్రంశం కంటే ఎప్పుడు పెద్దది? (కణం వెనుదిరిగినప్పుడల్లా: ప్రతి v = 0 వద్ద సమాకలనాన్ని విభజించండి.)","av.q1":"బోర్డుపై: t = {lo} నుంచి {hi} వరకు f(t) = {f} సగటు విలువ, f(c) దానికి సమానమయ్యే సమయం c కనుగొనండి.","pm.q1":"బోర్డుపై: ఒక కణం వేగం t = {lo} నుంచి {hi} s వరకు v(t) = {f} m/s. దాని స్థానభ్రంశం, ప్రయాణించిన మొత్తం దూరం కనుగొనండి.","pm.s2":"t = {z} వద్ద v = 0: సమాకలనాన్ని అక్కడ విభజించండి","pm.a":"స్థానభ్రంశం {A} m; దూరం {D} m","c.level":"వైశాల్యం సమతలం అవుతోంది…","c.same":"అదే వైశాల్యం, ఎత్తు f̄","c.pm":"స్థానభ్రంశం {A}, దూరం {D}",
  "p.rn":"n పట్టీలు (రీమాన్)","c.m4":"రీమాన్ మొత్తాలు","c.m5":"సంచిత ప్రమేయం","tr1":"Δt = {rw} {xu} వెడల్పు ఉన్న n = {n} పట్టీలతో: ఎడమ మొత్తం {L}, కుడి {R}, మధ్యబిందువు {M}, సమలంబం {T} — ఖచ్చిత సమాకలనం {A} {tu}.","tr2":"సిగ్మా సంకేతంలో రీమాన్ మొత్తం Σ f(tᵢ)Δt. నిశ్చిత సమాకలనం దాని అవధి: n → ∞ అయినప్పుడు ∫ₐᵇ f(t) dt = Σ f(tᵢ)Δt. n స్లైడర్ కదిపి నాలుగు మొత్తాలు దగ్గరవడం చూడండి.","tr3":"అడగండి: ఎడమ మొత్తం ఎప్పుడు ఎక్కువ? (f తగ్గుతున్నప్పుడు.) ఒకవైపు వంగిన వక్రానికి మధ్యబిందువు, సమలంబ దోషాలు ఎందుకు వ్యతిరేకం?","ta1":"A(x) = ∫ₐˣ f(t) dt, x కుడికి కదిలేకొద్దీ వైశాల్యం కూడబెడుతుంది. x = {x} {xu} వద్ద: A = {Ax} {tu}, దాని వాలు A′(x) = f(x) = {fx} {ru} — కలన ప్రాథమిక సిద్ధాంతం, భాగం 1.","ta2":"భాగం 2: ఏ ప్రతి-అవకలజం F కైనా ∫ₐᵇ f(t) dt = F(b) − F(a) = {A} {tu}. సంచితాన్ని అవకలనం చేస్తే సమాకలనం రద్దవుతుంది; రేటును సమాకలనం చేస్తే మొత్తం తిరిగి వస్తుంది.","ta3":"అడగండి: A(x) ఎక్కడ పెరుగుతుంది? (f > 0 చోట.) A గరిష్ఠం ఎక్కడ? (f + నుంచి − కి మారే చోట.)","tavg":"సగటు విలువ: f̄ = (1 ÷ (b − a)) ∫ₐᵇ f = {avg} {ru} — అదే వైశాల్యం ఉన్న దీర్ఘచతురస్రం ఎత్తు (సమాకలనాల మధ్యమ విలువ సిద్ధాంతం).","tdist":"f వేగం అయితే ∫ f స్థానభ్రంశం {A} {tu}; మొత్తం దూరం ∫ |f| = {D} {tu}, ఇది అక్షం కింది భాగాలనూ ధనంగా లెక్కిస్తుంది.","tprop":"ధర్మాలు: ∫ₐᵃ f = 0, ∫ᵇₐ f = −∫ₐᵇ f, ∫ₐᶜ f + ∫ᶜᵇ f = ∫ₐᵇ f, ∫ k·f = k∫ f, ∫ (f + g) = ∫ f + ∫ g.","qr1":"బోర్డుపై: t = {lo} నుంచి {hi} వరకు f(t) = {f}, n = {n} పట్టీలు. ఎడమ, కుడి, మధ్యబిందువు, సమలంబ మొత్తాలు కనుగొనండి.","qa1":"బోర్డుపై: A(x) = {lo} నుంచి x వరకు ({f}) dt సమాకలనం. A({x}), A′({x}) కనుగొనండి.","qavg":"[0, {b}] పై f(t) = {k}t² సగటు విలువ కనుగొనండి.","qdist":"ఒక కణం వేగం 0 ≤ t ≤ {T} s కి v(t) = t − {k} m/s. దాని స్థానభ్రంశం, ప్రయాణించిన మొత్తం దూరం కనుగొనండి.","qftc":"g(x) = 1 నుంచి x వరకు (t³ + {k}) dt సమాకలనం. g′({m}) కనుగొనండి.","sftc":"ప్రాథమిక సిద్ధాంతం భాగం 1: d/dx ∫ₐˣ f(t) dt = f(x).",
  "name":"వక్రం కింది వైశాల్యం (సమాకలనం)",
  "fsub":"F అనేది ప్రతి-అవకలజం: f(t) = at² + bt + c కి F(t) = at³/3 + bt²/2 + ct. t-అక్షం కింది వైశాల్యాన్ని ఋణంగా లెక్కిస్తాం.",
  "idea":"రేటు × కాలం = పరిమాణం. రేటు మారుతూ ఉంటే, సన్నని పట్టీలను కలపండి: మొత్తం అంటే రేటు గ్రాఫ్ కింది వైశాల్యం.",
  "p.a":"a (t² పదం)","p.b":"b (t పదం)","p.c":"c (స్థిరాంకం)","p.x1":"t నుండి","p.x2":"t వరకు",
  "ex.speed":"🚴 వేగ గ్రాఫ్ నుండి దూరం","ex.tap":"🚰 కుళాయి నుండి నీరు","ex.solar":"☀️ ఒక రోజు సౌరశక్తి","ex.rain":"🌧️ మొత్తం వర్షపాతం",
  "speed.xl":"కాలం (s)","speed.yl":"వేగం (m/s)","speed.xu":"s","speed.ru":"m/s","speed.tu":"m","speed.q":"వేగం",
  "tap.xl":"కాలం (నిమిషాలు)","tap.yl":"ప్రవాహ రేటు (L/నిమిషం)","tap.xu":"నిమిషాలు","tap.ru":"L/నిమిషం","tap.tu":"L","tap.q":"ప్రవాహ రేటు",
  "solar.xl":"రోజులో సమయం (గంటలు)","solar.yl":"సామర్థ్యం (kW)","solar.xu":"గంటలు","solar.ru":"kW","solar.tu":"kW·h","solar.q":"సామర్థ్యం",
  "rain.xl":"కాలం (గంటలు)","rain.yl":"వర్ష రేటు (mm/గంట)","rain.xu":"గంటలు","rain.ru":"mm/గంట","rain.tu":"mm","rain.q":"వర్ష రేటు",
  "v.f":"రేటు గ్రాఫ్","v.F":"ప్రతి-అవకలజం","v.lim":"నుండి → వరకు","v.area":"వైశాల్యం (మొత్తం)","v.avg":"సగటు రేటు",
  "t1":"మొత్తం అంటే t = {lo} నుండి t = {hi} {xu} వరకు {q} గ్రాఫ్ కింది వైశాల్యం.",
  "t2":"ప్రతి-అవకలజం: F(t) = {F}. వైశాల్యం = F({hi}) − F({lo}) = {A} {tu}.",
  "t3":"8 సన్నని పట్టీలతో మొత్తం {S} {tu}; ఇంకా సన్నని పట్టీలు తీసుకుంటే ఖచ్చితమైన {A} {tu} కి దగ్గరవుతుంది.",
  "t4.speed":"అడగండి: అదే సమయంలో అదే {A} m దూరం వెళ్లాలంటే స్థిర వేగం ఎంత ఉండాలి? ({avg} m/s, గ్రాఫ్ సగటు ఎత్తు)",
  "t4.tap":"అడగండి: ప్రవాహం మొదట పెరిగి తర్వాత తగ్గుతుంది. గ్రాఫ్‌లో ఎక్కడ బకెట్ అత్యంత వేగంగా నిండుతుంది?",
  "t4.solar":"పైకప్పు సౌర ఫలకం ఒక రోజు శక్తి ఈ వైశాల్యమే. అడగండి: మబ్బులున్న మధ్యాహ్నం వక్రాన్ని, శక్తిని ఎలా మారుస్తుంది?",
  "t4.rain":"వర్షమాపకాలు సరిగ్గా ఈ మొత్తాన్నే సేకరిస్తాయి. అడగండి: రేటులో ఎత్తైన, సన్నని శిఖరం తుఫాను గురించి ఏం చెబుతుంది?",
  "c.strips":"{n} పట్టీలు ≈ {S}",
  "q1":"బోర్డుపై: f(t) = {f}. t = {lo} నుండి t = {hi} వరకు దాని కింది వైశాల్యం కనుగొనండి.",
  "q2":"ఒక సైక్లిస్ట్ {t} s పాటు {v} m/s స్థిర వేగంతో వెళ్తుంది. ఆమె ఎంత దూరం వెళ్తుంది? (వైశాల్యం ఒక దీర్ఘచతురస్రం)",
  "q3":"ఒక కారు {t} s లో 0 నుండి {v} m/s కి సమంగా వేగం పెంచుకుంటుంది. అది ఎంత దూరం వెళ్తుంది? (వైశాల్యం ఒక త్రిభుజం)",
  "q4":"వర్షం r = {k}t² mm/గంట రేటుతో పడుతుంది. t = 0 నుండి t = {T} గంటల వరకు ఎంత వర్షం పడుతుంది?",
  "p.m":"ఏమి కనుగొనాలి","p.gk":"g: t² పదం","p.gd":"g: t పదం",
  "p.ge":"g: స్థిరాంకం","p.ea":"అర్ధాక్షం a","p.eb":"అర్ధాక్షం b",
  "v.meet":"వక్రాలు కలిసే చోట","v.quarter":"నాలుగో భాగం (0 నుండి a)",
  "t5":"అవధులు తారుమారు చేస్తే గుర్తు మారుతుంది: {hi} నుండి {lo} వరకు ∫ = {nA} {tu}.","m2.t5":"వంకర కాలువ, తిన్నని రోడ్డు మధ్య రైతు పొలం: దాని వైశాల్యం రోడ్డు వెంబడి ∫ (పై − కింది). అడగండి: పొలం ఎక్కడ అత్యంత వెడల్పు?",
  "m2.t6":"రెండు పరావలయాలు రెండుసార్లు కలిసి ఆకు ఆకారాన్ని మూస్తాయి. అడగండి: రెండు కలిసే బిందువుల మధ్య ఎందుకు విభజించనవసరం లేదు?","m3.t5":"స్టేడియం మైదానం దాదాపు దీర్ఘవృత్తం. అడగండి: a, b రెండూ రెట్టింపైతే వైశాల్యం ఏమవుతుంది?","m1.t1":"c = {c} వద్ద విభజించండి: {lo} నుండి {c} వరకు ∫ = {A1}, {c} నుండి {hi} వరకు ∫ = {A2}. మొత్తం: {A} {tu}.",
  "m1.t2":"అవధులు తారుమారు చేస్తే గుర్తు మారుతుంది: {hi} నుండి {lo} వరకు ∫ = {nA} {tu}. సమాన అవధులకు 0.","m1.t3":"బేసి ప్రమేయం (f(−x) = −f(x)): −a నుండి a వరకు ∫ = 0. సరి ప్రమేయం (f(−x) = f(x)): −a నుండి a వరకు ∫ = 2 × (0 నుండి a వరకు ∫).","m1.t4":"0 నుండి a వరకు ∫ f(x) dx = 0 నుండి a వరకు ∫ f(a − x) dx: గ్రాఫ్‌ను ఎడమ-కుడి తిప్పినా వైశాల్యం మారదు. చరరాశి అక్షరం ముఖ్యం కాదు: ∫ f(x) dx = ∫ f(t) dt.",
  "m2.t1":"వక్రాల మధ్య వైశాల్యం = t = {lo} నుండి {hi} వరకు ∫ (పై − కింది) dt = {Ab} {tu}.","m2.t2":"f − g = 0 అయిన చోట వక్రాలు కలుస్తాయి: t = {rt}. ఈ బిందువులే ప్రాంతానికి సహజ అవధులు.","m2.t2n":"f − g = 0 కి వాస్తవ మూలం లేదు: వక్రాలు ఎప్పుడూ కలవవు, ఒకటి ఎప్పుడూ మరొకదానిపైనే ఉంటుంది.",
  "m2.t3":"అవధుల లోపల వక్రాలు ఖండిస్తే, అక్కడ విభజించి ప్రతి భాగాన్ని ధనాత్మకంగా కలపండి. విభజించకుండా ∫ (f − g) dt = {Ah}.","m2.t4":"వక్రం, సరళరేఖ కూడా ఇదే ఆలోచన: g లో t² పదాన్ని 0 చేస్తే g(t) = dt + e ఒక రేఖ.","m3.t1":"దీర్ఘవృత్తం x²/{a2} + y²/{b2} = 1 (a = {a}, b = {b}): పై సగం y = (b/a)√(a² − x²).",
  "m3.t2":"వైశాల్యం = 4 × (0 నుండి a వరకు ∫ (b/a)√(a² − x²) dx) = 4 × {Q} = πab = {E} m².","m3.t3":"a = b = r అయితే దీర్ఘవృత్తం వృత్తం x² + y² = r² అవుతుంది, అదే సమాకలనం πr² ఇస్తుంది.","m3.t4":"అడగండి: వ్యాసార్ధం a గల వృత్తంతో పోలిస్తే దీర్ఘవృత్త వైశాల్యం b/a = {ratio} తో గుణించబడుతుంది. ఎందుకు?",
  "c.m1":"ధర్మాలు: అవధులు విభజించడం, మార్చడం","c.m2":"రెండు వక్రాల మధ్య వైశాల్యం","c.m3":"దీర్ఘవృత్తం లేదా వృత్త వైశాల్యం",
  "c.circ":"a = b: వృత్తం, πr²","c.ell":"దీర్ఘవృత్తం: πab","m2.split":"t = {t} వద్ద విభజించండి (అక్కడ వక్రాలు ఖండిస్తాయి)",
  "m1.q1":"బోర్డుపై: f(t) = {f}. {lo} నుండి {hi} వరకు ∫ = {lo} నుండి {c} వరకు ∫ + {c} నుండి {hi} వరకు ∫ అని చూపండి.","m1.q2":"0 నుండి {k} వరకు ∫ f(x) dx = {P}, {k} నుండి {n} వరకు ∫ f(x) dx = {Q}. 0 నుండి {n} వరకు ∫, {n} నుండి 0 వరకు ∫ కనుగొనండి.","m1.q3":"−{k} నుండి {k} వరకు ∫ (x³ + {c}) dx కనుగొనండి.",
  "m1.q4":"సరి ప్రమేయ నియమంతో −{k} నుండి {k} వరకు ∫ x² dx కనుగొనండి.","m2.q1":"బోర్డుపై: f(t) = {f}, g(t) = {g}. t = {lo} నుండి t = {hi} వరకు వాటి మధ్య వైశాల్యం కనుగొనండి.","m2.q2":"పరావలయం y = x², రేఖ y = {k}x మధ్య వైశాల్యం కనుగొనండి.",
  "m2.q3":"పరావలయం y = x², రేఖ y = {c} తో పరిమితమైన వైశాల్యం కనుగొనండి.","m2.q4":"వక్రాలు y = x², y = {k}x − x² మధ్య వైశాల్యం కనుగొనండి.","m3.q1":"బోర్డుపై: a = {a} m, b = {b} m గల దీర్ఘవృత్తం. సమాకలనంతో దాని వైశాల్యం కనుగొనండి.",
  "m3.q2":"సమాకలనంతో వృత్తం x² + y² = {r2} వైశాల్యం కనుగొనండి.","m3.q3":"దీర్ఘవృత్తం x²/{A} + y²/{B} = 1 వైశాల్యం కనుగొనండి.","m3.q4":"మొదటి పాదంలో (x = 0 నుండి x = {r} వరకు) వృత్తం x² + y² = {r2} వైశాల్యం కనుగొనండి."
 },
 ta:{
   "sw.and":"மற்றும்","sw.ell1":"நீள்வட்ட வடிவிலான ஒரு மைதானம் {L} m நீளம், {Wd} m அகலம்: அரை அச்சுகள் a = {a} m, b = {b} m.","sw.ell2":"தொகையீடு வடிவத்தின் குறுக்கே மெல்லிய பட்டைகளைக் கூட்டுகிறது. எந்த நீள்வட்டத்துக்கும் பட்டைகள் கூடி <b>π × a × b</b> என்ற எளிய விதியைத் தருகின்றன (π ≈ 3.14).","sw.ell3":"பரப்பு = 3.14 × {a} × {b} ≈ <b>{E} m²</b>.","sw.circle":"a = b எனில் அது வட்டம்: π × r × r.","sw.tryEll":"முயன்று பார்: a, b ஐச் சமமாக்கி நீள்வட்டம் வட்டமாவதைப் பார்.","sw.mv1":"ஒரு பொருள் வேக விதி v(t) = {fp} m/s உடன் நகர்கிறது, t = {lo} s முதல் t = {hi} s வரை. எதிர்மறை வேகம் என்றால் அது பின்னோக்கி நகர்கிறது.","sw.mv2":"வேகம் × நேரத்தைக் கூட்டினால் அது எவ்வளவு தூரம் சென்றது என்று தெரியும். முன்னோக்கி + ஆகவும், பின்னோக்கி − ஆகவும் எண்ணப்படும்.","sw.mv3":"நிலையில் நிகர மாற்றம் (<b>இடப்பெயர்ச்சி</b>) = {A} m. கடந்த மொத்தத் தரை (<b>தொலைவு</b>, எல்லாம் + ஆக) = {D} m.","sw.turn":"அது t = {t} s இல் திரும்புகிறது, எனவே இரண்டு எண்களும் வேறுபடுகின்றன.","sw.noTurn":"இங்கு அது ஒருபோதும் திரும்புவதில்லை, எனவே இரண்டு எண்களும் ஒரே அளவு.","sw.tryMv":"முயன்று பார்: வரைபடம் அச்சுக்குக் கீழே இறங்கும் வரை \"c\" நகர்த்தியைக் குறை, இரண்டு எண்களையும் ஒப்பிடு.","sw.ex.speed":"ஒரு மிதிவண்டியின் வேகம் நேரத்தோடு மாறுகிறது: வேகம் = {fp} m/s (ஒவ்வொரு விநாடிக்கும் மீட்டர்).","sw.ex.tap":"குழாயிலிருந்து நீர் மாறும் வீதத்தில் வருகிறது: {fp} L/min (ஒவ்வொரு நிமிடத்துக்கும் லிட்டர்).","sw.ex.solar":"சூரியத் தகட்டின் திறன் நாள் முழுவதும் மாறுகிறது: மணி t இல் {fp} kW (கிலோவாட்).","sw.ex.rain":"மழை மாறும் வீதத்தில் பெய்கிறது: {fp} mm/h (ஒவ்வொரு மணிக்கும் மில்லிமீட்டர்).","sw.look":"நாம் t = {lo} முதல் t = {hi} {xu} வரை பார்க்கிறோம்.","sw.idea":"வீதம் × நேரம் = அளவு. வீதம் மாறிக்கொண்டே இருந்தால், நேரத்தை மெல்லிய பட்டைகளாக வெட்டி ஒவ்வொன்றுக்கும் வீதம் × அகலத்தைக் கூட்டு. அந்த மொத்தமே <b>வரைபடத்தின் கீழ் உள்ள பரப்பு</b>.","sw.rs1":"{n} பட்டைகளுடன், ஒவ்வொன்றும் {w} {xu} அகலம்: இடது விளிம்புகளால் {RL}, வலது விளிம்புகளால் {RR}, நடுப்பகுதிகளால் {RM} {tu} கிடைக்கிறது.","sw.rs2":"சரியான பரப்பு <b>{A} {tu}</b>. அதிகமான, மெல்லிய பட்டைகள் அதற்கு மேலும் நெருங்குகின்றன.","sw.tryRs":"முயன்று பார்: \"n பட்டைகள்\" நகர்த்தியைக் கூட்டி, கம்பிகள் வளைவை ஒட்டுவதைப் பார்.","sw.ft1":"t = {lo} முதல் t = {xm} {xu} வரை சேர்ந்த அளவு {Ax} {tu}; t = {hi} வரை அது {A} {tu}.","sw.ft2":"t = {xm} இல் அளவு {fx} {ru} வீதத்தில் வளர்கிறது: அங்கு வீத வரைபடத்தின் உயரம் சரியாக அதுவே.","sw.tryFt":"முயன்று பார்: இறுதி நேரத்தை மாற்றி, சேர்ந்த அளவு வளர்வதைப் பார்.","sw.btw1":"இங்கு f, g என்ற இரண்டு வரைபடங்களுக்கு <b>இடையிலான</b> பரப்பு வேண்டும்: ஒவ்வொரு மெல்லிய பட்டைக்கும் (மேல் − கீழ்) கூட்டு.","sw.btw2":"t = {lo} முதல் {hi} வரை அவற்றுக்கு இடையிலான பரப்பு: <b>{Ab} {tu}</b>.","sw.cross":"அவை t = {t} இல் வெட்டுகின்றன.","sw.tryBtw":"முயன்று பார்: g இன் மாறிலியை மாற்றி, நிழலிட்ட இடைவெளி வளர்வதையோ சுருங்குவதையோ பார்.","sw.zero":"{lo} முதல் {hi} வரை நேரம் கடப்பதில்லை, எனவே மொத்தம் <b>0 {tu}</b>.","sw.tryZero":"முயன்று பார்: இறுதி நேரத்தைத் தொடக்க நேரத்திலிருந்து விலக்கி, நிழலிட்ட பரப்பு தோன்றுவதைப் பார்.","sw.sum8":"8 பட்டைகளுடன் கூட்டுத்தொகை {S} {tu}. சரியான மொத்தம் <b>{A} {tu}</b>.","sw.neg":"வரைபடம் பெரும்பாலும் அச்சுக்குக் கீழே இருப்பதால் இது எதிர்மறை (கீழுள்ள பரப்பு கழித்தலாக எண்ணப்படும்).","sw.split":"நடுவில் t = {mid} இல் பிரித்தால்: {A1} + {A2} = {A}. பின்னோக்கிச் சென்றால் ({hi} இலிருந்து {lo} வரை) குறி மாறும்: {nA}.","sw.avg":"சராசரி வீதம் = மொத்தம் ÷ நேரம் = {A} ÷ {T} = <b>{avg} {ru}</b>: அதே மொத்தத்தைத் தரும் நிலையான வீதம்.","sw.steady":"அது முழு {T} {xu} க்கும் நிலையான {avg} {ru} போன்றது.","sw.try":"முயன்று பார்: இறுதி நேர நகர்த்தியை நகர்த்தி, நிழலிட்ட பரப்பும் மொத்தமும் மாறுவதைப் பார்.",
  "c.m6":"சராசரி மதிப்பு","c.m7":"துகள் இயக்கம்: இடப்பெயர்ச்சி, தொலைவு","v.disp":"இடப்பெயர்ச்சி","v.dist":"மொத்தத் தொலைவு","v.turn":"திரும்புகிறது (v = 0)","av.t1":"t = {lo} முதல் {hi} வரை f(t) = {f}: பரப்பு ∫ = {A} {tu}.","av.t2":"சராசரி மதிப்பு f̄ = பரப்பு ÷ அகலம் = {A} ÷ {w} = {avg} {ru}. பரப்பு நீர் போல சமமாவதைப் பாருங்கள்: f̄ உயரமுள்ள தட்டையான செவ்வகத்தில் சரியாக அதே பரப்பு உள்ளது.","av.t3":"தொகையீடுகளுக்கான இடைமதிப்புத் தேற்றம்: தொடர்ச்சியான f உள்ளே எங்கோ உண்மையில் f̄ மதிப்பை அடைகிறது: c = {c} இல் f(c) = f̄.","av.t4":"கேளுங்கள்: சராசரி மதிப்பு (f(a) + f(b)) ÷ 2 க்குச் சமமா? (நேர்கோடுகளுக்கு மட்டும்: வளைவரை ஒவ்வொரு உயரத்திலும் வெவ்வேறு நேரம் செலவிடுகிறது.)","pm.t1":"v(t) = {f} m/s எனில், {lo} முதல் {hi} s வரை ∫ v dt இடப்பெயர்ச்சி: {A} m (தொடக்கத்துடன் ஒப்பிட்டுத் துகள் எங்கே முடிகிறது).","pm.t2":"t = {z} இல் v = 0: துகள் நின்று திரும்புகிறது. இளஞ்சிவப்புப் பரப்பு (v < 0) பின்னோக்கிய இயக்கமாகக் கணக்கிடப்படும்.","pm.t2n":"இங்கு v இன் குறி மாறுவதே இல்லை, எனவே துகள் திரும்பாது, தொலைவு = |இடப்பெயர்ச்சி|.","pm.t3":"மொத்தத் தொலைவு = ∫ |v| dt = {D} m: ஒவ்வொரு இயக்கமும் நேர்மமாகக் கணக்கிடப்படுகிறது, எனவே பச்சை, இளஞ்சிவப்புப் பரப்புகளை நீக்காமல் கூட்டுக.","pm.t4":"கேளுங்கள்: தொலைவு இடப்பெயர்ச்சியை விட எப்போது பெரியது? (துகள் திரும்பும் போதெல்லாம்: ஒவ்வொரு v = 0 இலும் தொகையீட்டைப் பிரிக்கவும்.)","av.q1":"பலகையில்: t = {lo} முதல் {hi} வரை f(t) = {f} இன் சராசரி மதிப்பையும், f(c) அதற்குச் சமமாகும் நேரம் c ஐயும் காண்க.","pm.q1":"பலகையில்: ஒரு துகளின் திசைவேகம் t = {lo} முதல் {hi} s வரை v(t) = {f} m/s. அதன் இடப்பெயர்ச்சியையும் கடந்த மொத்தத் தொலைவையும் காண்க.","pm.s2":"t = {z} இல் v = 0: தொகையீட்டை அங்கு பிரிக்கவும்","pm.a":"இடப்பெயர்ச்சி {A} m; தொலைவு {D} m","c.level":"பரப்பு சமமாகிறது…","c.same":"அதே பரப்பு, உயரம் f̄","c.pm":"இடப்பெயர்ச்சி {A}, தொலைவு {D}",
  "p.rn":"n பட்டைகள் (ரீமான்)","c.m4":"ரீமான் கூட்டல்கள்","c.m5":"திரள் சார்பு","tr1":"Δt = {rw} {xu} அகலமுள்ள n = {n} பட்டைகளுடன்: இடக் கூட்டல் {L}, வலக் கூட்டல் {R}, நடுப்புள்ளி {M}, சரிவகம் {T} — துல்லியத் தொகையீடு {A} {tu}.","tr2":"சிக்மா குறியீட்டில் ரீமான் கூட்டல் Σ f(tᵢ)Δt. வரையறுத்த தொகையீடு அதன் எல்லை: n → ∞ ஆகும்போது ∫ₐᵇ f(t) dt = Σ f(tᵢ)Δt. n ஐ நகர்த்தி நான்கு கூட்டல்களும் நெருங்குவதைப் பாருங்கள்.","tr3":"கேளுங்கள்: இடக் கூட்டல் எப்போது அதிகம்? (f குறையும்போது.) ஒருபுறம் வளையும் வளைவரைக்கு நடுப்புள்ளி, சரிவகப் பிழைகள் ஏன் எதிர்க் குறி?","ta1":"A(x) = ∫ₐˣ f(t) dt, x வலப்புறம் நகரும்போது பரப்பைச் சேர்க்கிறது. x = {x} {xu} இல்: A = {Ax} {tu}, அதன் சாய்வு A′(x) = f(x) = {fx} {ru} — நுண்கணித அடிப்படைத் தேற்றம், பகுதி 1.","ta2":"பகுதி 2: எந்த எதிர்வகைக்கெழு F க்கும் ∫ₐᵇ f(t) dt = F(b) − F(a) = {A} {tu}. திரளை வகையிட்டால் தொகையீடு நீங்கும்; மாறுவீதத்தைத் தொகையிட்டால் மொத்தம் மீண்டும் கிடைக்கும்.","ta3":"கேளுங்கள்: A(x) எங்கே அதிகரிக்கிறது? (f > 0 இடத்தில்.) A இன் பெருமம் எங்கே? (f + இலிருந்து − க்கு மாறும் இடத்தில்.)","tavg":"சராசரி மதிப்பு: f̄ = (1 ÷ (b − a)) ∫ₐᵇ f = {avg} {ru} — அதே பரப்புள்ள செவ்வகத்தின் உயரம் (தொகையீடுகளுக்கான சராசரி மதிப்புத் தேற்றம்).","tdist":"f திசைவேகம் எனில் ∫ f இடப்பெயர்ச்சி {A} {tu}; மொத்தத் தூரம் ∫ |f| = {D} {tu}, இது அச்சுக்குக் கீழுள்ள பகுதிகளையும் நேராக எண்ணுகிறது.","tprop":"பண்புகள்: ∫ₐᵃ f = 0, ∫ᵇₐ f = −∫ₐᵇ f, ∫ₐᶜ f + ∫ᶜᵇ f = ∫ₐᵇ f, ∫ k·f = k∫ f, ∫ (f + g) = ∫ f + ∫ g.","qr1":"பலகையில்: t = {lo} முதல் {hi} வரை f(t) = {f}, n = {n} பட்டைகள். இட, வல, நடுப்புள்ளி, சரிவகக் கூட்டல்களைக் காண்க.","qa1":"பலகையில்: A(x) = {lo} முதல் x வரை ({f}) dt இன் தொகையீடு. A({x}), A′({x}) காண்க.","qavg":"[0, {b}] இல் f(t) = {k}t² இன் சராசரி மதிப்பு காண்க.","qdist":"ஒரு துகளின் திசைவேகம் 0 ≤ t ≤ {T} s க்கு v(t) = t − {k} m/s. அதன் இடப்பெயர்ச்சியும் கடந்த மொத்தத் தூரமும் காண்க.","qftc":"g(x) = 1 முதல் x வரை (t³ + {k}) dt இன் தொகையீடு. g′({m}) காண்க.","sftc":"அடிப்படைத் தேற்றம் பகுதி 1: d/dx ∫ₐˣ f(t) dt = f(x).",
  "name":"வளைவரையின் கீழ் உள்ள பரப்பு (தொகையீடு)",
  "fsub":"F என்பது எதிர்வகைக்கெழு: f(t) = at² + bt + c க்கு F(t) = at³/3 + bt²/2 + ct. t-அச்சுக்குக் கீழே உள்ள பரப்பு எதிர்மறையாகக் கணக்கிடப்படும்.",
  "idea":"வீதம் × நேரம் = அளவு. வீதம் மாறிக்கொண்டே இருந்தால், மெல்லிய பட்டைகளைக் கூட்டுங்கள்: மொத்தம் என்பது வீத வரைபடத்தின் கீழ் உள்ள பரப்பு.",
  "p.a":"a (t² உறுப்பு)","p.b":"b (t உறுப்பு)","p.c":"c (மாறிலி)","p.x1":"t தொடக்கம்","p.x2":"t முடிவு",
  "ex.speed":"🚴 வேக வரைபடத்திலிருந்து தொலைவு","ex.tap":"🚰 குழாயிலிருந்து நீர்","ex.solar":"☀️ ஒரு நாள் சூரிய ஆற்றல்","ex.rain":"🌧️ மொத்த மழைப்பொழிவு",
  "speed.xl":"நேரம் (s)","speed.yl":"வேகம் (m/s)","speed.xu":"s","speed.ru":"m/s","speed.tu":"m","speed.q":"வேக",
  "tap.xl":"நேரம் (நிமிடம்)","tap.yl":"ஓட்ட வீதம் (L/நிமிடம்)","tap.xu":"நிமிடம்","tap.ru":"L/நிமிடம்","tap.tu":"L","tap.q":"ஓட்ட வீத",
  "solar.xl":"நாளின் நேரம் (மணி)","solar.yl":"திறன் (kW)","solar.xu":"மணி","solar.ru":"kW","solar.tu":"kW·h","solar.q":"திறன்",
  "rain.xl":"நேரம் (மணி)","rain.yl":"மழை வீதம் (mm/மணி)","rain.xu":"மணி","rain.ru":"mm/மணி","rain.tu":"mm","rain.q":"மழை வீத",
  "v.f":"வீத வரைபடம்","v.F":"எதிர்வகைக்கெழு","v.lim":"தொடக்கம் → முடிவு","v.area":"பரப்பு (மொத்தம்)","v.avg":"சராசரி வீதம்",
  "t1":"மொத்தம் என்பது t = {lo} முதல் t = {hi} {xu} வரை {q} வரைபடத்தின் கீழ் உள்ள பரப்பு.",
  "t2":"எதிர்வகைக்கெழு: F(t) = {F}. பரப்பு = F({hi}) − F({lo}) = {A} {tu}.",
  "t3":"8 மெல்லிய பட்டைகளுடன் கூடுதல் {S} {tu}; இன்னும் மெல்லிய பட்டைகள் சரியான மதிப்பு {A} {tu} ஐ நெருங்குகின்றன.",
  "t4.speed":"கேளுங்கள்: அதே நேரத்தில் அதே {A} m செல்ல எந்த நிலையான வேகம் தேவை? ({avg} m/s, வரைபடத்தின் சராசரி உயரம்)",
  "t4.tap":"கேளுங்கள்: ஓட்டம் முதலில் கூடி பிறகு குறைகிறது. வரைபடத்தின் எந்த இடத்தில் வாளி மிக வேகமாக நிரம்புகிறது?",
  "t4.solar":"கூரைச் சூரியத் தகட்டின் ஒரு நாள் ஆற்றல் இந்தப் பரப்பே. கேளுங்கள்: மேகமூட்டமான மதியம் வளைவரையையும் ஆற்றலையும் எப்படி மாற்றும்?",
  "t4.rain":"மழைமானிகள் சரியாக இந்த மொத்தத்தையே சேகரிக்கின்றன. கேளுங்கள்: வீதத்தில் உயரமான, குறுகிய உச்சி புயலைப் பற்றி என்ன சொல்கிறது?",
  "c.strips":"{n} பட்டைகள் ≈ {S}",
  "q1":"பலகையில்: f(t) = {f}. t = {lo} முதல் t = {hi} வரை அதன் கீழ் உள்ள பரப்பைக் காண்க.",
  "q2":"ஒரு மிதிவண்டி ஓட்டுநர் {t} s நேரம் {v} m/s நிலையான வேகத்தில் செல்கிறார். அவர் எவ்வளவு தொலைவு செல்கிறார்? (பரப்பு ஒரு செவ்வகம்)",
  "q3":"ஒரு கார் {t} s இல் 0 இலிருந்து {v} m/s வரை சீராக வேகம் கூட்டுகிறது. அது எவ்வளவு தொலைவு செல்கிறது? (பரப்பு ஒரு முக்கோணம்)",
  "q4":"மழை r = {k}t² mm/மணி வீதத்தில் பெய்கிறது. t = 0 முதல் t = {T} மணி வரை எவ்வளவு மழை பெய்கிறது?",
  "p.m":"எதைக் காண்பது","p.gk":"g: t² உறுப்பு","p.gd":"g: t உறுப்பு",
  "p.ge":"g: மாறிலி","p.ea":"அரை அச்சு a","p.eb":"அரை அச்சு b",
  "v.meet":"வளைவரைகள் சந்திக்கும் இடம்","v.quarter":"கால் பகுதி (0 முதல் a)",
  "t5":"எல்லைகளை மாற்றினால் குறி மாறும்: {hi} முதல் {lo} வரை ∫ = {nA} {tu}.","m2.t5":"வளைந்த கால்வாய்க்கும் நேரான சாலைக்கும் இடையே விவசாயியின் வயல்: அதன் பரப்பு சாலை வழியே ∫ (மேல் − கீழ்). கேளுங்கள்: வயல் எங்கே மிக அகலமானது?",
  "m2.t6":"இரு பரவளையங்கள் இருமுறை சந்தித்து இலை வடிவத்தை மூடுகின்றன. கேளுங்கள்: இரு சந்திப்புப் புள்ளிகளுக்கு இடையே ஏன் பிரிக்கத் தேவையில்லை?","m3.t5":"மைதானம் கிட்டத்தட்ட நீள்வட்டம். கேளுங்கள்: a, b இரண்டும் இருமடங்கானால் பரப்பு என்ன ஆகும்?","m1.t1":"c = {c} இல் பிரிக்கவும்: {lo} முதல் {c} வரை ∫ = {A1}, {c} முதல் {hi} வரை ∫ = {A2}. மொத்தம்: {A} {tu}.",
  "m1.t2":"எல்லைகளை மாற்றினால் குறி மாறும்: {hi} முதல் {lo} வரை ∫ = {nA} {tu}. சம எல்லைகளுக்கு 0.","m1.t3":"ஒற்றைச் சார்பு (f(−x) = −f(x)): −a முதல் a வரை ∫ = 0. இரட்டைச் சார்பு (f(−x) = f(x)): −a முதல் a வரை ∫ = 2 × (0 முதல் a வரை ∫).","m1.t4":"0 முதல் a வரை ∫ f(x) dx = 0 முதல் a வரை ∫ f(a − x) dx: வரைபடத்தை இடம்-வலமாகப் புரட்டினாலும் பரப்பு மாறாது. மாறியின் எழுத்து முக்கியமல்ல: ∫ f(x) dx = ∫ f(t) dt.",
  "m2.t1":"வளைவரைகளுக்கு இடையே பரப்பு = t = {lo} முதல் {hi} வரை ∫ (மேல் − கீழ்) dt = {Ab} {tu}.","m2.t2":"f − g = 0 ஆகும் இடத்தில் வளைவரைகள் சந்திக்கின்றன: t = {rt}. இவையே பகுதியின் இயல்பான எல்லைகள்.","m2.t2n":"f − g = 0 க்கு மெய்யான மூலம் இல்லை: வளைவரைகள் சந்திப்பதே இல்லை, ஒன்று எப்போதும் மற்றொன்றின் மேலே இருக்கும்.",
  "m2.t3":"எல்லைகளுக்குள் வளைவரைகள் வெட்டினால், அங்கே பிரித்து ஒவ்வொரு பகுதியையும் நேர்மறையாகக் கூட்டுக. பிரிக்காமல் ∫ (f − g) dt = {Ah}.","m2.t4":"வளைவரையும் நேர்கோடும் அதே கருத்துதான்: g இன் t² உறுப்பை 0 ஆக்கினால் g(t) = dt + e ஒரு கோடு.","m3.t1":"நீள்வட்டம் x²/{a2} + y²/{b2} = 1 (a = {a}, b = {b}): மேல் பாதி y = (b/a)√(a² − x²).",
  "m3.t2":"பரப்பு = 4 × (0 முதல் a வரை ∫ (b/a)√(a² − x²) dx) = 4 × {Q} = πab = {E} m².","m3.t3":"a = b = r எனில் நீள்வட்டம் வட்டம் x² + y² = r² ஆகிறது; அதே தொகையீடு πr² தருகிறது.","m3.t4":"கேளுங்கள்: ஆரம் a உள்ள வட்டத்துடன் ஒப்பிட, நீள்வட்டப் பரப்பு b/a = {ratio} ஆல் பெருக்கப்படுகிறது. ஏன்?",
  "c.m1":"பண்புகள்: எல்லைகளைப் பிரித்தல், மாற்றுதல்","c.m2":"இரு வளைவரைகளுக்கு இடையே பரப்பு","c.m3":"நீள்வட்டம் அல்லது வட்டத்தின் பரப்பு",
  "c.circ":"a = b: வட்டம், πr²","c.ell":"நீள்வட்டம்: πab","m2.split":"t = {t} இல் பிரிக்கவும் (அங்கே வளைவரைகள் வெட்டுகின்றன)",
  "m1.q1":"பலகையில்: f(t) = {f}. {lo} முதல் {hi} வரை ∫ = {lo} முதல் {c} வரை ∫ + {c} முதல் {hi} வரை ∫ எனக் காட்டுக.","m1.q2":"0 முதல் {k} வரை ∫ f(x) dx = {P}, {k} முதல் {n} வரை ∫ f(x) dx = {Q}. 0 முதல் {n} வரை ∫, {n} முதல் 0 வரை ∫ காண்க.","m1.q3":"−{k} முதல் {k} வரை ∫ (x³ + {c}) dx காண்க.",
  "m1.q4":"இரட்டைச் சார்பு விதிப்படி −{k} முதல் {k} வரை ∫ x² dx காண்க.","m2.q1":"பலகையில்: f(t) = {f}, g(t) = {g}. t = {lo} முதல் t = {hi} வரை அவற்றுக்கு இடையே பரப்பைக் காண்க.","m2.q2":"பரவளையம் y = x², கோடு y = {k}x இடையே பரப்பைக் காண்க.",
  "m2.q3":"பரவளையம் y = x², கோடு y = {c} அடைக்கும் பரப்பைக் காண்க.","m2.q4":"வளைவரைகள் y = x², y = {k}x − x² இடையே பரப்பைக் காண்க.","m3.q1":"பலகையில்: a = {a} m, b = {b} m உள்ள நீள்வட்டம். தொகையீடு மூலம் அதன் பரப்பைக் காண்க.",
  "m3.q2":"தொகையீடு மூலம் வட்டம் x² + y² = {r2} இன் பரப்பைக் காண்க.","m3.q3":"நீள்வட்டம் x²/{A} + y²/{B} = 1 இன் பரப்பைக் காண்க.","m3.q4":"முதல் கால்பகுதியில் (x = 0 முதல் x = {r} வரை) வட்டம் x² + y² = {r2} இன் பரப்பைக் காண்க."
 },
 kn:{
   "sw.and":"ಮತ್ತು","sw.ell1":"ಅಂಡಾಕಾರದ (ದೀರ್ಘವೃತ್ತ) ಒಂದು ಮೈದಾನ {L} m ಉದ್ದ ಮತ್ತು {Wd} m ಅಗಲ: ಅರೆ ಅಕ್ಷಗಳು a = {a} m ಮತ್ತು b = {b} m.","sw.ell2":"ಅನುಕಲನ ಆಕಾರದ ಅಡ್ಡಲಾಗಿ ತೆಳು ಪಟ್ಟಿಗಳನ್ನು ಕೂಡಿಸುತ್ತದೆ. ಯಾವುದೇ ಅಂಡಾಕಾರಕ್ಕೆ ಪಟ್ಟಿಗಳು ಕೂಡಿ <b>π × a × b</b> ಎಂಬ ಸರಳ ನಿಯಮ ಕೊಡುತ್ತವೆ (π ≈ 3.14).","sw.ell3":"ವಿಸ್ತೀರ್ಣ = 3.14 × {a} × {b} ≈ <b>{E} m²</b>.","sw.circle":"a = b ಆದರೆ ಅದು ವೃತ್ತ: π × r × r.","sw.tryEll":"ಪ್ರಯತ್ನಿಸಿ: a ಮತ್ತು b ಸಮ ಮಾಡಿ, ಅಂಡಾಕಾರ ವೃತ್ತವಾಗುವುದನ್ನು ನೋಡಿ.","sw.mv1":"ಒಂದು ವಸ್ತು ವೇಗ ನಿಯಮ v(t) = {fp} m/s ನಲ್ಲಿ ಚಲಿಸುತ್ತದೆ, t = {lo} s ನಿಂದ t = {hi} s ವರೆಗೆ. ಋಣ ವೇಗ ಎಂದರೆ ಅದು ಹಿಂದಕ್ಕೆ ಚಲಿಸುತ್ತಿದೆ.","sw.mv2":"ವೇಗ × ಕಾಲವನ್ನು ಕೂಡಿಸಿದರೆ ಅದು ಎಷ್ಟು ದೂರ ಹೋಯಿತು ಎಂದು ತಿಳಿಯುತ್ತದೆ. ಮುಂದಕ್ಕೆ + ಆಗಿ, ಹಿಂದಕ್ಕೆ − ಆಗಿ ಎಣಿಸುತ್ತೇವೆ.","sw.mv3":"ಸ್ಥಾನದಲ್ಲಿ ನಿವ್ವಳ ಬದಲಾವಣೆ (<b>ಸ್ಥಾನಪಲ್ಲಟ</b>) = {A} m. ಒಟ್ಟು ಕ್ರಮಿಸಿದ ನೆಲ (<b>ದೂರ</b>, ಎಲ್ಲವೂ + ಆಗಿ) = {D} m.","sw.turn":"ಅದು t = {t} s ನಲ್ಲಿ ಹಿಂತಿರುಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಎರಡು ಸಂಖ್ಯೆಗಳು ಬೇರೆ.","sw.noTurn":"ಇಲ್ಲಿ ಅದು ಎಂದಿಗೂ ಹಿಂತಿರುಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಎರಡೂ ಸಂಖ್ಯೆಗಳು ಒಂದೇ ಗಾತ್ರ.","sw.tryMv":"ಪ್ರಯತ್ನಿಸಿ: ಗ್ರಾಫ್ ಅಕ್ಷದ ಕೆಳಗೆ ಇಳಿಯುವವರೆಗೆ \"c\" ಸ್ಲೈಡರ್ ಕಡಿಮೆ ಮಾಡಿ, ಎರಡು ಸಂಖ್ಯೆಗಳನ್ನು ಹೋಲಿಸಿ.","sw.ex.speed":"ಒಂದು ಸೈಕಲ್‌ನ ವೇಗ ಕಾಲದೊಂದಿಗೆ ಬದಲಾಗುತ್ತದೆ: ವೇಗ = {fp} m/s (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್).","sw.ex.tap":"ನಲ್ಲಿಯಿಂದ ನೀರು ಬದಲಾಗುವ ದರದಲ್ಲಿ ಹರಿಯುತ್ತದೆ: {fp} L/min (ಪ್ರತಿ ನಿಮಿಷಕ್ಕೆ ಲೀಟರ್).","sw.ex.solar":"ಸೌರ ಫಲಕದ ಶಕ್ತಿ ದಿನವಿಡೀ ಬದಲಾಗುತ್ತದೆ: ಗಂಟೆ t ನಲ್ಲಿ {fp} kW (ಕಿಲೋವ್ಯಾಟ್).","sw.ex.rain":"ಮಳೆ ಬದಲಾಗುವ ದರದಲ್ಲಿ ಬೀಳುತ್ತದೆ: {fp} mm/h (ಪ್ರತಿ ಗಂಟೆಗೆ ಮಿಲಿಮೀಟರ್).","sw.look":"ನಾವು t = {lo} ನಿಂದ t = {hi} {xu} ವರೆಗೆ ನೋಡುತ್ತೇವೆ.","sw.idea":"ದರ × ಕಾಲ = ಪ್ರಮಾಣ. ದರ ಬದಲಾಗುತ್ತಲೇ ಇದ್ದರೆ, ಕಾಲವನ್ನು ತೆಳು ಪಟ್ಟಿಗಳಾಗಿ ಕತ್ತರಿಸಿ ಪ್ರತಿಯೊಂದಕ್ಕೂ ದರ × ಅಗಲ ಕೂಡಿಸಿ. ಆ ಮೊತ್ತವೇ <b>ಗ್ರಾಫ್‌ನ ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣ</b>.","sw.rs1":"{n} ಪಟ್ಟಿಗಳೊಂದಿಗೆ, ಪ್ರತಿಯೊಂದೂ {w} {xu} ಅಗಲ: ಎಡ ಅಂಚುಗಳಿಂದ {RL}, ಬಲ ಅಂಚುಗಳಿಂದ {RR}, ಮಧ್ಯಗಳಿಂದ {RM} {tu} ಸಿಗುತ್ತದೆ.","sw.rs2":"ನಿಖರ ವಿಸ್ತೀರ್ಣ <b>{A} {tu}</b>. ಹೆಚ್ಚು, ತೆಳುವಾದ ಪಟ್ಟಿಗಳು ಅದಕ್ಕೆ ಇನ್ನಷ್ಟು ಹತ್ತಿರ ಬರುತ್ತವೆ.","sw.tryRs":"ಪ್ರಯತ್ನಿಸಿ: \"n ಪಟ್ಟಿಗಳು\" ಸ್ಲೈಡರ್ ಹೆಚ್ಚಿಸಿ, ಕಂಬಿಗಳು ವಕ್ರಕ್ಕೆ ಅಂಟಿಕೊಳ್ಳುವುದನ್ನು ನೋಡಿ.","sw.ft1":"t = {lo} ನಿಂದ t = {xm} {xu} ವರೆಗೆ ಸಂಗ್ರಹವಾದ ಪ್ರಮಾಣ {Ax} {tu}; t = {hi} ವರೆಗೆ ಅದು {A} {tu}.","sw.ft2":"t = {xm} ನಲ್ಲಿ ಪ್ರಮಾಣ {fx} {ru} ದರದಲ್ಲಿ ಬೆಳೆಯುತ್ತಿದೆ: ಅಲ್ಲಿ ದರ ಗ್ರಾಫ್‌ನ ಎತ್ತರ ನಿಖರವಾಗಿ ಅದೇ.","sw.tryFt":"ಪ್ರಯತ್ನಿಸಿ: ಕೊನೆಯ ಸಮಯವನ್ನು ಬದಲಿಸಿ, ಸಂಗ್ರಹವಾದ ಪ್ರಮಾಣ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.","sw.btw1":"ಇಲ್ಲಿ ನಮಗೆ f ಮತ್ತು g ಎಂಬ ಎರಡು ಗ್ರಾಫ್‌ಗಳ <b>ನಡುವಿನ</b> ವಿಸ್ತೀರ್ಣ ಬೇಕು: ಪ್ರತಿ ತೆಳು ಪಟ್ಟಿಗೆ (ಮೇಲು − ಕೆಳಗು) ಕೂಡಿಸಿ.","sw.btw2":"t = {lo} ನಿಂದ {hi} ವರೆಗೆ ಅವುಗಳ ನಡುವಿನ ವಿಸ್ತೀರ್ಣ: <b>{Ab} {tu}</b>.","sw.cross":"ಅವು t = {t} ನಲ್ಲಿ ಛೇದಿಸುತ್ತವೆ.","sw.tryBtw":"ಪ್ರಯತ್ನಿಸಿ: g ಯ ಸ್ಥಿರಾಂಕ ಬದಲಿಸಿ, ನೆರಳಿನ ಅಂತರ ಬೆಳೆಯುವುದನ್ನು ಅಥವಾ ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ.","sw.zero":"{lo} ನಿಂದ {hi} ವರೆಗೆ ಕಾಲ ಕಳೆಯುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಮೊತ್ತ <b>0 {tu}</b>.","sw.tryZero":"ಪ್ರಯತ್ನಿಸಿ: ಕೊನೆಯ ಸಮಯವನ್ನು ಆರಂಭದ ಸಮಯದಿಂದ ದೂರ ಸರಿಸಿ, ನೆರಳಿನ ವಿಸ್ತೀರ್ಣ ಕಾಣಿಸುವುದನ್ನು ನೋಡಿ.","sw.sum8":"8 ಪಟ್ಟಿಗಳೊಂದಿಗೆ ಮೊತ್ತ {S} {tu}. ನಿಖರ ಮೊತ್ತ <b>{A} {tu}</b>.","sw.neg":"ಗ್ರಾಫ್ ಹೆಚ್ಚಾಗಿ ಅಕ್ಷದ ಕೆಳಗಿರುವುದರಿಂದ ಇದು ಋಣ (ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣವನ್ನು ಮೈನಸ್ ಎಂದು ಎಣಿಸುತ್ತೇವೆ).","sw.split":"ಮಧ್ಯದಲ್ಲಿ t = {mid} ನಲ್ಲಿ ವಿಭಜಿಸಿದರೆ: {A1} + {A2} = {A}. ಹಿಂದಕ್ಕೆ ಹೋದರೆ ({hi} ನಿಂದ {lo} ಗೆ) ಚಿಹ್ನೆ ಬದಲಾಗುತ್ತದೆ: {nA}.","sw.avg":"ಸರಾಸರಿ ದರ = ಮೊತ್ತ ÷ ಕಾಲ = {A} ÷ {T} = <b>{avg} {ru}</b>: ಅದೇ ಮೊತ್ತ ಕೊಡುವ ಸ್ಥಿರ ದರ.","sw.steady":"ಅದು ಇಡೀ {T} {xu} ಉದ್ದಕ್ಕೂ ಸ್ಥಿರ {avg} {ru} ನಂತೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಕೊನೆಯ ಸಮಯದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ನೆರಳಿನ ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಮೊತ್ತ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "c.m6":"ಸರಾಸರಿ ಮೌಲ್ಯ","c.m7":"ಕಣದ ಚಲನೆ: ಸ್ಥಾನಪಲ್ಲಟ ಮತ್ತು ದೂರ","v.disp":"ಸ್ಥಾನಪಲ್ಲಟ","v.dist":"ಒಟ್ಟು ದೂರ","v.turn":"ಹಿಂತಿರುಗುತ್ತದೆ (v = 0)","av.t1":"t = {lo} ರಿಂದ {hi} ರವರೆಗೆ f(t) = {f}: ವಿಸ್ತೀರ್ಣ ∫ = {A} {tu}.","av.t2":"ಸರಾಸರಿ ಮೌಲ್ಯ f̄ = ವಿಸ್ತೀರ್ಣ ÷ ಅಗಲ = {A} ÷ {w} = {avg} {ru}. ವಿಸ್ತೀರ್ಣ ನೀರಿನಂತೆ ಸಮತಟ್ಟಾಗುವುದನ್ನು ನೋಡಿ: f̄ ಎತ್ತರದ ಸಮತಟ್ಟಾದ ಆಯತದಲ್ಲಿ ಸರಿಯಾಗಿ ಅಷ್ಟೇ ವಿಸ್ತೀರ್ಣವಿದೆ.","av.t3":"ಅನುಕಲನಗಳಿಗೆ ಮಧ್ಯಮ ಮೌಲ್ಯ ಪ್ರಮೇಯ: ನಿರಂತರ f ಒಳಗೆ ಎಲ್ಲೋ ನಿಜವಾಗಿಯೂ f̄ ಮೌಲ್ಯ ಪಡೆಯುತ್ತದೆ: c = {c} ನಲ್ಲಿ f(c) = f̄.","av.t4":"ಕೇಳಿ: ಸರಾಸರಿ ಮೌಲ್ಯ (f(a) + f(b)) ÷ 2 ಕ್ಕೆ ಸಮವೇ? (ನೇರ ರೇಖೆಗಳಿಗೆ ಮಾತ್ರ: ವಕ್ರರೇಖೆ ಪ್ರತಿ ಎತ್ತರದಲ್ಲಿ ಬೇರೆ ಬೇರೆ ಸಮಯ ಕಳೆಯುತ್ತದೆ.)","pm.t1":"v(t) = {f} m/s ಆದರೆ, {lo} ರಿಂದ {hi} s ರವರೆಗೆ ∫ v dt ಸ್ಥಾನಪಲ್ಲಟ: {A} m (ಆರಂಭಕ್ಕೆ ಹೋಲಿಸಿದರೆ ಕಣ ಎಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ).","pm.t2":"t = {z} ನಲ್ಲಿ v = 0: ಕಣ ನಿಂತು ಹಿಂತಿರುಗುತ್ತದೆ. ಗುಲಾಬಿ ವಿಸ್ತೀರ್ಣ (v < 0) ಹಿಮ್ಮುಖ ಚಲನೆ ಎಂದು ಎಣಿಸಲಾಗುತ್ತದೆ.","pm.t2n":"ಇಲ್ಲಿ v ಯ ಚಿಹ್ನೆ ಎಂದೂ ಬದಲಾಗದು, ಆದ್ದರಿಂದ ಕಣ ಹಿಂತಿರುಗದು, ದೂರ = |ಸ್ಥಾನಪಲ್ಲಟ|.","pm.t3":"ಒಟ್ಟು ದೂರ = ∫ |v| dt = {D} m: ಪ್ರತಿ ಚಲನೆಯೂ ಧನಾತ್ಮಕ, ಆದ್ದರಿಂದ ಹಸಿರು ಮತ್ತು ಗುಲಾಬಿ ವಿಸ್ತೀರ್ಣಗಳು ರದ್ದಾಗಲು ಬಿಡದೆ ಕೂಡಿಸಿ.","pm.t4":"ಕೇಳಿ: ದೂರ ಸ್ಥಾನಪಲ್ಲಟಕ್ಕಿಂತ ಯಾವಾಗ ದೊಡ್ಡದು? (ಕಣ ಹಿಂತಿರುಗಿದಾಗಲೆಲ್ಲ: ಪ್ರತಿ v = 0 ನಲ್ಲಿ ಅನುಕಲನವನ್ನು ವಿಭಜಿಸಿ.)","av.q1":"ಫಲಕದಲ್ಲಿ: t = {lo} ರಿಂದ {hi} ರವರೆಗೆ f(t) = {f} ನ ಸರಾಸರಿ ಮೌಲ್ಯ ಮತ್ತು f(c) ಅದಕ್ಕೆ ಸಮವಾಗುವ ಸಮಯ c ಕಂಡುಹಿಡಿಯಿರಿ.","pm.q1":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಕಣದ ವೇಗ t = {lo} ರಿಂದ {hi} s ರವರೆಗೆ v(t) = {f} m/s. ಅದರ ಸ್ಥಾನಪಲ್ಲಟ ಮತ್ತು ಕ್ರಮಿಸಿದ ಒಟ್ಟು ದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.","pm.s2":"t = {z} ನಲ್ಲಿ v = 0: ಅನುಕಲನವನ್ನು ಅಲ್ಲಿ ವಿಭಜಿಸಿ","pm.a":"ಸ್ಥಾನಪಲ್ಲಟ {A} m; ದೂರ {D} m","c.level":"ವಿಸ್ತೀರ್ಣ ಸಮತಟ್ಟಾಗುತ್ತಿದೆ…","c.same":"ಅದೇ ವಿಸ್ತೀರ್ಣ, ಎತ್ತರ f̄","c.pm":"ಸ್ಥಾನಪಲ್ಲಟ {A}, ದೂರ {D}",
  "p.rn":"n ಪಟ್ಟಿಗಳು (ರೀಮಾನ್)","c.m4":"ರೀಮಾನ್ ಮೊತ್ತಗಳು","c.m5":"ಸಂಚಯ ಫಲನ","tr1":"Δt = {rw} {xu} ಅಗಲದ n = {n} ಪಟ್ಟಿಗಳೊಂದಿಗೆ: ಎಡ ಮೊತ್ತ {L}, ಬಲ {R}, ಮಧ್ಯಬಿಂದು {M}, ತ್ರಾಪಿಜ್ಯ {T} — ನಿಖರ ಅನುಕಲನ {A} {tu}.","tr2":"ಸಿಗ್ಮಾ ಸಂಕೇತದಲ್ಲಿ ರೀಮಾನ್ ಮೊತ್ತ Σ f(tᵢ)Δt. ನಿಶ್ಚಿತ ಅನುಕಲನ ಅದರ ಮಿತಿ: n → ∞ ಆದಾಗ ∫ₐᵇ f(t) dt = Σ f(tᵢ)Δt. n ಸರಿಸಿ ನಾಲ್ಕೂ ಮೊತ್ತಗಳು ಹತ್ತಿರವಾಗುವುದನ್ನು ನೋಡಿ.","tr3":"ಕೇಳಿ: ಎಡ ಮೊತ್ತ ಯಾವಾಗ ಹೆಚ್ಚು? (f ಇಳಿಯುತ್ತಿರುವಾಗ.) ಒಂದು ಕಡೆ ಬಾಗಿದ ವಕ್ರಕ್ಕೆ ಮಧ್ಯಬಿಂದು ಮತ್ತು ತ್ರಾಪಿಜ್ಯ ದೋಷಗಳು ಏಕೆ ವಿರುದ್ಧ?","ta1":"A(x) = ∫ₐˣ f(t) dt, x ಬಲಕ್ಕೆ ಸರಿದಂತೆ ವಿಸ್ತೀರ್ಣ ಸಂಗ್ರಹಿಸುತ್ತದೆ. x = {x} {xu} ನಲ್ಲಿ: A = {Ax} {tu}, ಅದರ ಇಳಿಜಾರು A′(x) = f(x) = {fx} {ru} — ಕಲನಶಾಸ್ತ್ರದ ಮೂಲಭೂತ ಪ್ರಮೇಯ, ಭಾಗ 1.","ta2":"ಭಾಗ 2: ಯಾವುದೇ ಪ್ರತ್ಯವಕಲಜ F ಗೆ ∫ₐᵇ f(t) dt = F(b) − F(a) = {A} {tu}. ಸಂಚಯವನ್ನು ಅವಕಲಿಸಿದರೆ ಅನುಕಲನ ರದ್ದಾಗುತ್ತದೆ; ದರವನ್ನು ಅನುಕಲಿಸಿದರೆ ಒಟ್ಟು ಮತ್ತೆ ಸಿಗುತ್ತದೆ.","ta3":"ಕೇಳಿ: A(x) ಎಲ್ಲಿ ಹೆಚ್ಚುತ್ತದೆ? (f > 0 ಇರುವಲ್ಲಿ.) A ಗರಿಷ್ಠ ಎಲ್ಲಿ? (f + ನಿಂದ − ಗೆ ಬದಲಾಗುವಲ್ಲಿ.)","tavg":"ಸರಾಸರಿ ಬೆಲೆ: f̄ = (1 ÷ (b − a)) ∫ₐᵇ f = {avg} {ru} — ಅದೇ ವಿಸ್ತೀರ್ಣದ ಆಯತದ ಎತ್ತರ (ಅನುಕಲನಗಳ ಸರಾಸರಿ ಮೌಲ್ಯ ಪ್ರಮೇಯ).","tdist":"f ವೇಗವಾದರೆ ∫ f ಸ್ಥಾನಪಲ್ಲಟ {A} {tu}; ಒಟ್ಟು ದೂರ ∫ |f| = {D} {tu}, ಇದು ಅಕ್ಷದ ಕೆಳಗಿನ ಭಾಗಗಳನ್ನೂ ಧನವಾಗಿ ಎಣಿಸುತ್ತದೆ.","tprop":"ಗುಣಗಳು: ∫ₐᵃ f = 0, ∫ᵇₐ f = −∫ₐᵇ f, ∫ₐᶜ f + ∫ᶜᵇ f = ∫ₐᵇ f, ∫ k·f = k∫ f, ∫ (f + g) = ∫ f + ∫ g.","qr1":"ಫಲಕದಲ್ಲಿ: t = {lo} ಯಿಂದ {hi} ವರೆಗೆ f(t) = {f}, n = {n} ಪಟ್ಟಿಗಳು. ಎಡ, ಬಲ, ಮಧ್ಯಬಿಂದು ಮತ್ತು ತ್ರಾಪಿಜ್ಯ ಮೊತ್ತಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.","qa1":"ಫಲಕದಲ್ಲಿ: A(x) = {lo} ಯಿಂದ x ವರೆಗೆ ({f}) dt ಯ ಅನುಕಲನ. A({x}) ಮತ್ತು A′({x}) ಕಂಡುಹಿಡಿಯಿರಿ.","qavg":"[0, {b}] ಮೇಲೆ f(t) = {k}t² ನ ಸರಾಸರಿ ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ.","qdist":"ಒಂದು ಕಣದ ವೇಗ 0 ≤ t ≤ {T} s ಗೆ v(t) = t − {k} m/s. ಅದರ ಸ್ಥಾನಪಲ್ಲಟ ಮತ್ತು ಕ್ರಮಿಸಿದ ಒಟ್ಟು ದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.","qftc":"g(x) = 1 ರಿಂದ x ವರೆಗೆ (t³ + {k}) dt ಯ ಅನುಕಲನ. g′({m}) ಕಂಡುಹಿಡಿಯಿರಿ.","sftc":"ಮೂಲಭೂತ ಪ್ರಮೇಯ ಭಾಗ 1: d/dx ∫ₐˣ f(t) dt = f(x).",
  "name":"ವಕ್ರದ ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣ (ಅನುಕಲನ)",
  "fsub":"F ಎಂದರೆ ಪ್ರತಿ-ಅವಕಲಜ: f(t) = at² + bt + c ಗೆ F(t) = at³/3 + bt²/2 + ct. t-ಅಕ್ಷದ ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣವನ್ನು ಋಣವೆಂದು ಎಣಿಸಲಾಗುತ್ತದೆ.",
  "idea":"ದರ × ಕಾಲ = ಪ್ರಮಾಣ. ದರ ಬದಲಾಗುತ್ತಿದ್ದರೆ, ತೆಳುವಾದ ಪಟ್ಟಿಗಳನ್ನು ಕೂಡಿಸಿ: ಒಟ್ಟು ಮೊತ್ತವೇ ದರದ ನಕ್ಷೆಯ ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣ.",
  "p.a":"a (t² ಪದ)","p.b":"b (t ಪದ)","p.c":"c (ಸ್ಥಿರಾಂಕ)","p.x1":"t ಇಂದ","p.x2":"t ವರೆಗೆ",
  "ex.speed":"🚴 ವೇಗದ ನಕ್ಷೆಯಿಂದ ದೂರ","ex.tap":"🚰 ನಲ್ಲಿಯಿಂದ ನೀರು","ex.solar":"☀️ ಒಂದು ದಿನದ ಸೌರಶಕ್ತಿ","ex.rain":"🌧️ ಒಟ್ಟು ಮಳೆ",
  "speed.xl":"ಕಾಲ (s)","speed.yl":"ವೇಗ (m/s)","speed.xu":"s","speed.ru":"m/s","speed.tu":"m","speed.q":"ವೇಗದ",
  "tap.xl":"ಕಾಲ (ನಿಮಿಷ)","tap.yl":"ಹರಿವಿನ ದರ (L/ನಿಮಿಷ)","tap.xu":"ನಿಮಿಷ","tap.ru":"L/ನಿಮಿಷ","tap.tu":"L","tap.q":"ಹರಿವಿನ ದರದ",
  "solar.xl":"ದಿನದ ಸಮಯ (ಗಂಟೆ)","solar.yl":"ಸಾಮರ್ಥ್ಯ (kW)","solar.xu":"ಗಂಟೆ","solar.ru":"kW","solar.tu":"kW·h","solar.q":"ಸಾಮರ್ಥ್ಯದ",
  "rain.xl":"ಕಾಲ (ಗಂಟೆ)","rain.yl":"ಮಳೆಯ ದರ (mm/ಗಂಟೆ)","rain.xu":"ಗಂಟೆ","rain.ru":"mm/ಗಂಟೆ","rain.tu":"mm","rain.q":"ಮಳೆಯ ದರದ",
  "v.f":"ದರದ ನಕ್ಷೆ","v.F":"ಪ್ರತಿ-ಅವಕಲಜ","v.lim":"ಇಂದ → ವರೆಗೆ","v.area":"ವಿಸ್ತೀರ್ಣ (ಒಟ್ಟು)","v.avg":"ಸರಾಸರಿ ದರ",
  "t1":"ಒಟ್ಟು ಮೊತ್ತವೆಂದರೆ t = {lo} ಇಂದ t = {hi} {xu} ವರೆಗೆ {q} ನಕ್ಷೆಯ ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣ.",
  "t2":"ಪ್ರತಿ-ಅವಕಲಜ: F(t) = {F}. ವಿಸ್ತೀರ್ಣ = F({hi}) − F({lo}) = {A} {tu}.",
  "t3":"8 ತೆಳು ಪಟ್ಟಿಗಳೊಂದಿಗೆ ಮೊತ್ತ {S} {tu}; ಇನ್ನೂ ತೆಳುವಾದ ಪಟ್ಟಿಗಳು ನಿಖರ ಮೌಲ್ಯ {A} {tu} ಅನ್ನು ಸಮೀಪಿಸುತ್ತವೆ.",
  "t4.speed":"ಕೇಳಿ: ಅದೇ ಕಾಲದಲ್ಲಿ ಅದೇ {A} m ಕ್ರಮಿಸಲು ಯಾವ ಸ್ಥಿರ ವೇಗ ಬೇಕು? ({avg} m/s, ನಕ್ಷೆಯ ಸರಾಸರಿ ಎತ್ತರ)",
  "t4.tap":"ಕೇಳಿ: ಹರಿವು ಮೊದಲು ಹೆಚ್ಚಿ ನಂತರ ಕಡಿಮೆಯಾಗುತ್ತದೆ. ನಕ್ಷೆಯ ಯಾವ ಭಾಗದಲ್ಲಿ ಬಕೆಟ್ ಅತಿ ವೇಗವಾಗಿ ತುಂಬುತ್ತದೆ?",
  "t4.solar":"ಚಾವಣಿಯ ಸೌರ ಫಲಕದ ಒಂದು ದಿನದ ಶಕ್ತಿ ಇದೇ ವಿಸ್ತೀರ್ಣ. ಕೇಳಿ: ಮೋಡ ಕವಿದ ಮಧ್ಯಾಹ್ನ ವಕ್ರ ಮತ್ತು ಶಕ್ತಿಯನ್ನು ಹೇಗೆ ಬದಲಿಸುತ್ತದೆ?",
  "t4.rain":"ಮಳೆಮಾಪಕಗಳು ನಿಖರವಾಗಿ ಇದೇ ಒಟ್ಟು ಮೊತ್ತವನ್ನು ಸಂಗ್ರಹಿಸುತ್ತವೆ. ಕೇಳಿ: ದರದಲ್ಲಿನ ಎತ್ತರದ, ಕಿರಿದಾದ ಶಿಖರ ಬಿರುಗಾಳಿಯ ಬಗ್ಗೆ ಏನು ಹೇಳುತ್ತದೆ?",
  "c.strips":"{n} ಪಟ್ಟಿಗಳು ≈ {S}",
  "q1":"ಫಲಕದಲ್ಲಿ: f(t) = {f}. t = {lo} ಇಂದ t = {hi} ವರೆಗೆ ಅದರ ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಬ್ಬ ಸೈಕಲ್ ಸವಾರಳು {t} s ಕಾಲ {v} m/s ಸ್ಥಿರ ವೇಗದಲ್ಲಿ ಹೋಗುತ್ತಾಳೆ. ಅವಳು ಎಷ್ಟು ದೂರ ಹೋಗುತ್ತಾಳೆ? (ವಿಸ್ತೀರ್ಣ ಒಂದು ಆಯತ)",
  "q3":"ಒಂದು ಕಾರು {t} s ನಲ್ಲಿ 0 ಇಂದ {v} m/s ವರೆಗೆ ಏಕರೂಪವಾಗಿ ವೇಗ ಹೆಚ್ಚಿಸುತ್ತದೆ. ಅದು ಎಷ್ಟು ದೂರ ಕ್ರಮಿಸುತ್ತದೆ? (ವಿಸ್ತೀರ್ಣ ಒಂದು ತ್ರಿಭುಜ)",
  "q4":"ಮಳೆ r = {k}t² mm/ಗಂಟೆ ದರದಲ್ಲಿ ಬೀಳುತ್ತದೆ. t = 0 ಇಂದ t = {T} ಗಂಟೆಯವರೆಗೆ ಎಷ್ಟು ಮಳೆ ಬೀಳುತ್ತದೆ?",
  "p.m":"ಏನು ಕಂಡುಹಿಡಿಯಬೇಕು","p.gk":"g: t² ಪದ","p.gd":"g: t ಪದ",
  "p.ge":"g: ಸ್ಥಿರಾಂಕ","p.ea":"ಅರೆ ಅಕ್ಷ a","p.eb":"ಅರೆ ಅಕ್ಷ b",
  "v.meet":"ವಕ್ರಗಳು ಸಂಧಿಸುವಲ್ಲಿ","v.quarter":"ಕಾಲು ಭಾಗ (0 ಇಂದ a)",
  "t5":"ಮಿತಿಗಳನ್ನು ಅದಲುಬದಲು ಮಾಡಿದರೆ ಚಿಹ್ನೆ ಬದಲಾಗುತ್ತದೆ: {hi} ಇಂದ {lo} ವರೆಗೆ ∫ = {nA} {tu}.","m2.t5":"ಬಾಗಿದ ಕಾಲುವೆ ಮತ್ತು ನೇರ ರಸ್ತೆಯ ನಡುವಿನ ರೈತನ ಹೊಲ: ಅದರ ವಿಸ್ತೀರ್ಣ ರಸ್ತೆಯುದ್ದಕ್ಕೂ ∫ (ಮೇಲಿನ − ಕೆಳಗಿನ). ಕೇಳಿ: ಹೊಲ ಎಲ್ಲಿ ಅತಿ ಅಗಲವಾಗಿದೆ?",
  "m2.t6":"ಎರಡು ಪರವಲಯಗಳು ಎರಡು ಬಾರಿ ಸಂಧಿಸಿ ಎಲೆಯ ಆಕಾರ ಮುಚ್ಚುತ್ತವೆ. ಕೇಳಿ: ಎರಡು ಸಂಧಿ ಬಿಂದುಗಳ ನಡುವೆ ಏಕೆ ವಿಭಜಿಸಬೇಕಿಲ್ಲ?","m3.t5":"ಕ್ರೀಡಾಂಗಣದ ಮೈದಾನ ಸುಮಾರು ದೀರ್ಘವೃತ್ತ. ಕೇಳಿ: a ಮತ್ತು b ಎರಡೂ ದ್ವಿಗುಣವಾದರೆ ವಿಸ್ತೀರ್ಣಕ್ಕೆ ಏನಾಗುತ್ತದೆ?","m1.t1":"c = {c} ನಲ್ಲಿ ವಿಭಜಿಸಿ: {lo} ಇಂದ {c} ವರೆಗೆ ∫ = {A1}, {c} ಇಂದ {hi} ವರೆಗೆ ∫ = {A2}. ಒಟ್ಟು: {A} {tu}.",
  "m1.t2":"ಮಿತಿಗಳನ್ನು ಅದಲುಬದಲು ಮಾಡಿದರೆ ಚಿಹ್ನೆ ಬದಲಾಗುತ್ತದೆ: {hi} ಇಂದ {lo} ವರೆಗೆ ∫ = {nA} {tu}. ಸಮಾನ ಮಿತಿಗಳಿಗೆ 0.","m1.t3":"ಬೆಸ ಉತ್ಪನ್ನ (f(−x) = −f(x)): −a ಇಂದ a ವರೆಗೆ ∫ = 0. ಸಮ ಉತ್ಪನ್ನ (f(−x) = f(x)): −a ಇಂದ a ವರೆಗೆ ∫ = 2 × (0 ಇಂದ a ವರೆಗೆ ∫).","m1.t4":"0 ಇಂದ a ವರೆಗೆ ∫ f(x) dx = 0 ಇಂದ a ವರೆಗೆ ∫ f(a − x) dx: ನಕ್ಷೆಯನ್ನು ಎಡ-ಬಲ ತಿರುಗಿಸಿದರೂ ವಿಸ್ತೀರ್ಣ ಬದಲಾಗದು. ಚರದ ಅಕ್ಷರ ಮುಖ್ಯವಲ್ಲ: ∫ f(x) dx = ∫ f(t) dt.",
  "m2.t1":"ವಕ್ರಗಳ ನಡುವಿನ ವಿಸ್ತೀರ್ಣ = t = {lo} ಇಂದ {hi} ವರೆಗೆ ∫ (ಮೇಲಿನ − ಕೆಳಗಿನ) dt = {Ab} {tu}.","m2.t2":"f − g = 0 ಆಗುವಲ್ಲಿ ವಕ್ರಗಳು ಸಂಧಿಸುತ್ತವೆ: t = {rt}. ಈ ಬಿಂದುಗಳೇ ಪ್ರದೇಶದ ಸಹಜ ಮಿತಿಗಳು.","m2.t2n":"f − g = 0 ಗೆ ವಾಸ್ತವ ಮೂಲವಿಲ್ಲ: ವಕ್ರಗಳು ಎಂದೂ ಸಂಧಿಸುವುದಿಲ್ಲ, ಒಂದು ಯಾವಾಗಲೂ ಇನ್ನೊಂದರ ಮೇಲಿರುತ್ತದೆ.",
  "m2.t3":"ಮಿತಿಗಳೊಳಗೆ ವಕ್ರಗಳು ಛೇದಿಸಿದರೆ, ಅಲ್ಲಿ ವಿಭಜಿಸಿ ಪ್ರತಿ ಭಾಗವನ್ನು ಧನಾತ್ಮಕವಾಗಿ ಕೂಡಿಸಿ. ವಿಭಜಿಸದೆ ∫ (f − g) dt = {Ah}.","m2.t4":"ವಕ್ರ ಮತ್ತು ಸರಳರೇಖೆಯೂ ಇದೇ ಕಲ್ಪನೆ: g ಯ t² ಪದವನ್ನು 0 ಮಾಡಿದರೆ g(t) = dt + e ಒಂದು ರೇಖೆ.","m3.t1":"ದೀರ್ಘವೃತ್ತ x²/{a2} + y²/{b2} = 1 (a = {a}, b = {b}): ಮೇಲಿನ ಅರ್ಧ y = (b/a)√(a² − x²).",
  "m3.t2":"ವಿಸ್ತೀರ್ಣ = 4 × (0 ಇಂದ a ವರೆಗೆ ∫ (b/a)√(a² − x²) dx) = 4 × {Q} = πab = {E} m².","m3.t3":"a = b = r ಆದಾಗ ದೀರ್ಘವೃತ್ತವು ವೃತ್ತ x² + y² = r² ಆಗುತ್ತದೆ; ಅದೇ ಅನುಕಲನ πr² ಕೊಡುತ್ತದೆ.","m3.t4":"ಕೇಳಿ: ತ್ರಿಜ್ಯ a ಇರುವ ವೃತ್ತಕ್ಕೆ ಹೋಲಿಸಿದರೆ ದೀರ್ಘವೃತ್ತದ ವಿಸ್ತೀರ್ಣ b/a = {ratio} ರಿಂದ ಗುಣಿಸಲ್ಪಡುತ್ತದೆ. ಏಕೆ?",
  "c.m1":"ಗುಣಧರ್ಮಗಳು: ಮಿತಿ ವಿಭಜನೆ, ಅದಲುಬದಲು","c.m2":"ಎರಡು ವಕ್ರಗಳ ನಡುವಿನ ವಿಸ್ತೀರ್ಣ","c.m3":"ದೀರ್ಘವೃತ್ತ ಅಥವಾ ವೃತ್ತದ ವಿಸ್ತೀರ್ಣ",
  "c.circ":"a = b: ವೃತ್ತ, πr²","c.ell":"ದೀರ್ಘವೃತ್ತ: πab","m2.split":"t = {t} ನಲ್ಲಿ ವಿಭಜಿಸಿ (ಅಲ್ಲಿ ವಕ್ರಗಳು ಛೇದಿಸುತ್ತವೆ)",
  "m1.q1":"ಫಲಕದಲ್ಲಿ: f(t) = {f}. {lo} ಇಂದ {hi} ವರೆಗೆ ∫ = {lo} ಇಂದ {c} ವರೆಗೆ ∫ + {c} ಇಂದ {hi} ವರೆಗೆ ∫ ಎಂದು ತೋರಿಸಿ.","m1.q2":"0 ಇಂದ {k} ವರೆಗೆ ∫ f(x) dx = {P}, {k} ಇಂದ {n} ವರೆಗೆ ∫ f(x) dx = {Q}. 0 ಇಂದ {n} ವರೆಗೆ ∫ ಮತ್ತು {n} ಇಂದ 0 ವರೆಗೆ ∫ ಕಂಡುಹಿಡಿಯಿರಿ.","m1.q3":"−{k} ಇಂದ {k} ವರೆಗೆ ∫ (x³ + {c}) dx ಕಂಡುಹಿಡಿಯಿರಿ.",
  "m1.q4":"ಸಮ ಉತ್ಪನ್ನದ ನಿಯಮದಿಂದ −{k} ಇಂದ {k} ವರೆಗೆ ∫ x² dx ಕಂಡುಹಿಡಿಯಿರಿ.","m2.q1":"ಫಲಕದಲ್ಲಿ: f(t) = {f}, g(t) = {g}. t = {lo} ಇಂದ t = {hi} ವರೆಗೆ ಅವುಗಳ ನಡುವಿನ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.","m2.q2":"ಪರವಲಯ y = x² ಮತ್ತು ರೇಖೆ y = {k}x ನಡುವಿನ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "m2.q3":"ಪರವಲಯ y = x² ಮತ್ತು ರೇಖೆ y = {c} ಸುತ್ತುವರಿದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.","m2.q4":"ವಕ್ರಗಳು y = x² ಮತ್ತು y = {k}x − x² ನಡುವಿನ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.","m3.q1":"ಫಲಕದಲ್ಲಿ: a = {a} m, b = {b} m ಇರುವ ದೀರ್ಘವೃತ್ತ. ಅನುಕಲನದಿಂದ ಅದರ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "m3.q2":"ಅನುಕಲನದಿಂದ ವೃತ್ತ x² + y² = {r2} ರ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.","m3.q3":"ದೀರ್ಘವೃತ್ತ x²/{A} + y²/{B} = 1 ರ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.","m3.q4":"ಮೊದಲ ಚತುರ್ಥಕದಲ್ಲಿ (x = 0 ಇಂದ x = {r} ವರೆಗೆ) ವೃತ್ತ x² + y² = {r2} ರ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{avw:["average value"],pmw:["total distance","displacement and distance","displacement and the total distance"],rsw:["riemann", "left endpoint", "right endpoint", "midpoint sum", "trapezoid rule", "trapezoidal rule", "left sum", "right sum"],acw:["accumulation function", "fundamental theorem"],law:["area between the curves","area between two curves","integra","area under","under the curve","under the graph","∫","antiderivative"],
    ex:{speed:["speed–time","speed-time","speed graph","cyclist"],tap:["tap","flow rate","litres per minute","bucket"],solar:["solar","panel","sunlight"],rain:["rain rate","rainfall rate","rain gauge","total rain"]},
    prop:["split the integral","split at","properties of definite","property of definite","odd function","even function","swap the limits","reverse the limits","interchange the limits"],btw:["area between","between the curve","between two curves","enclosed between","bounded by the curve"],ell:["ellip","circle"],ib:["integra","area under","under the curve","under the graph","∫","antiderivative"]},
  es:{avw:["valor medio","valor promedio"],pmw:["distancia total","desplazamiento y distancia"],rsw:["riemann", "regla del trapecio", "suma izquierda", "suma derecha"],acw:["función de acumulación", "teorema fundamental"],law:["área entre las curvas","área entre dos curvas","integral","integra","área bajo","bajo la curva","bajo la gráfica","antiderivada"],
    ex:{speed:["curva de velocidad","gráfica de rapidez","gráfica de velocidad","ciclista"],tap:["llave","grifo","caudal","cubeta"],solar:["solar","panel"],rain:["lluvia","pluviómetro"]},
    prop:["divide la integral","dividir la integral","propiedad","función impar","función par","intercambiar los límites","invertir los límites"],btw:["área entre","entre la curva","entre las curvas","entre dos curvas"],ell:["elíp","elip","círculo","circunferencia"],ib:["integral","integra","área bajo","bajo la curva","bajo la gráfica","antiderivada"]},
  hi:{avw:["औसत मान"],pmw:["कुल दूरी"],rsw:["रीमान", "समलंब नियम"],acw:["संचय फलन", "मूलभूत प्रमेय"],law:["वक्रों के बीच का क्षेत्रफल","समाकलन","वक्र के नीचे","ग्राफ़ के नीचे","ग्राफ के नीचे","प्रति-अवकलज"],
    ex:{speed:["चाल-ग्राफ़","चाल v","साइकिल"],tap:["नल","प्रवाह दर","बाल्टी"],solar:["सौर","पैनल"],rain:["वर्षा","बारिश"]},
    prop:["समाकल को बाँट","गुणधर्म","विषम फलन","सम फलन","सीमाएँ बदल"],btw:["के बीच का क्षेत्रफल","वक्रों के बीच","दो वक्रों"],ell:["दीर्घवृत्त","वृत्त"],ib:["समाकलन","वक्र के नीचे","ग्राफ़ के नीचे","ग्राफ के नीचे"]},
  te:{avw:["సగటు విలువ"],pmw:["మొత్తం దూరం"],rsw:["రీమాన్", "సమలంబ నియమం"],acw:["సంచిత ప్రమేయ", "ప్రాథమిక సిద్ధాంత"],law:["వక్రాల మధ్య వైశాల్య","సమాకలన","వక్రం కింది","గ్రాఫ్ కింది","ప్రతి-అవకలజ"],
    ex:{speed:["వేగ గ్రాఫ్","వేగం v","సైకిల్"],tap:["కుళాయి","ప్రవాహ రేటు","బకెట్"],solar:["సౌర"],rain:["వర్షపాతం","వర్ష రేటు","వర్షం"]},
    prop:["విభజించ","ధర్మాలు","బేసి ప్రమేయ","సరి ప్రమేయ","అవధులు తారుమారు"],btw:["మధ్య వైశాల్య","వక్రాల మధ్య","రెండు వక్రాల"],ell:["దీర్ఘవృత్త","వృత్తం"],ib:["సమాకలన","వక్రం కింది","గ్రాఫ్ కింది"]},
  ta:{avw:["சராசரி மதிப்பு"],pmw:["மொத்தத் தொலைவு","மொத்த தொலைவு"],rsw:["ரீமான்", "சரிவக விதி"],acw:["திரள் சார்பு", "அடிப்படைத் தேற்றம்"],law:["வளைவரைகளுக்கு இடையே","தொகையீடு","வளைவரையின் கீழ்","வரைபடத்தின் கீழ்","எதிர்வகைக்கெழு"],
    ex:{speed:["வேக வரைபட","வேகம் v","மிதிவண்டி"],tap:["குழாய்","ஓட்ட வீதம்","வாளி"],solar:["சூரிய"],rain:["மழை"]},
    prop:["பிரித்து","பண்புகள்","ஒற்றைச் சார்பு","இரட்டைச் சார்பு","எல்லைகளை மாற்ற"],btw:["இடையே உள்ள பரப்பு","வளைவரைகளுக்கு இடையே","இரு வளைவரை"],ell:["நீள்வட்ட","வட்டம்"],ib:["தொகையீடு","வளைவரையின் கீழ்","வரைபடத்தின் கீழ்"]},
  kn:{avw:["ಸರಾಸರಿ ಮೌಲ್ಯ"],pmw:["ಒಟ್ಟು ದೂರ"],rsw:["ರೀಮಾನ್", "ತ್ರಾಪಿಜ್ಯ ನಿಯಮ"],acw:["ಸಂಚಯ ಫಲನ", "ಮೂಲಭೂತ ಪ್ರಮೇಯ"],law:["ವಕ್ರಗಳ ನಡುವಿನ ವಿಸ್ತೀರ್ಣ","ಅನುಕಲನ","ವಕ್ರದ ಕೆಳಗಿನ","ನಕ್ಷೆಯ ಕೆಳಗಿನ","ಪ್ರತಿ-ಅವಕಲಜ"],
    ex:{speed:["ವೇಗದ ನಕ್ಷೆ","ವೇಗ v","ಸೈಕಲ್"],tap:["ನಲ್ಲಿ","ಹರಿವಿನ ದರ","ಬಕೆಟ್"],solar:["ಸೌರ"],rain:["ಮಳೆ"]},
    prop:["ವಿಭಜಿಸ","ಗುಣಧರ್ಮ","ಬೆಸ ಉತ್ಪನ್ನ","ಸಮ ಉತ್ಪನ್ನ","ಮಿತಿಗಳನ್ನು ಅದಲುಬದಲು"],btw:["ನಡುವಿನ ವಿಸ್ತೀರ್ಣ","ವಕ್ರಗಳ ನಡುವಿನ","ಎರಡು ವಕ್ರ"],ell:["ದೀರ್ಘವೃತ್ತ","ವೃತ್ತ"],ib:["ಅನುಕಲನ","ವಕ್ರದ ಕೆಳಗಿನ","ನಕ್ಷೆಯ ಕೆಳಗಿನ"]}
}
});
})(window.TB);
