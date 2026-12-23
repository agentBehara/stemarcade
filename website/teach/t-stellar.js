// Stellar Physics: luminosity and the Stefan–Boltzmann law, apparent and absolute magnitude, parallax, the HR diagram, stellar
// evolution, the Hubble law and telescope resolution — STEM Arcade Teacher Board topic. One file = one topic. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='stellar', tx=TB.tr(ID);
const MODES=['L = 4πR²σT⁴','m − M = 5 log(d ÷ 10)','⭐ → ⚪ / 💥','θ = 1.22λ ÷ D'], MK=['hr','dist','evo','res'];
const BANDS=['550 nm','2.2 µm','1 mm','21 cm'], BL=[550e-9,2.2e-6,1e-3,0.21];
const TS=5772, SEP=1;   // Sun's surface temperature (K); separation of the double star in the resolution view (arcseconds)
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sci=x=>{ if(!isFinite(x)) return '—'; const a=Math.abs(x); if(a>=0.01&&a<1e5) return fmt(x); const e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e); return fmt(m,2)+' × 10'+String(e).split('').map(ch=>SUP[ch]||ch).join(''); };
const cls=T=>T>=30000?'O':T>=10000?'B':T>=7500?'A':T>=6000?'F':T>=5200?'G':T>=3700?'K':'M';
const starCol=T=>T>=10000?'#9bb0ff':T>=7500?'#cad7ff':T>=6000?'#f8f7ff':T>=5200?'#fff4ea':T>=3700?'#ffd2a1':'#ffb56c';
function calc(p){ const m=Math.max(0,MODES.indexOf(p.md)), md=MK[m];
  const R=clamp(+p.R||1,0.01,1000), T=clamp(+p.T||TS,2500,40000), L=R*R*Math.pow(T/TS,4), Lw=L*3.828e26, lms=Math.pow(T/TS,7.5);
  const reg=R<0.05?'wd':L>30*lms?(R>=100?'sg':'g'):'ms';
  const d=clamp(+p.d||10,1,1000), mm=clamp(+p.m||0,-2,20), par=1/d, M=mm-5*Math.log10(d/10), ly=3.26*d;
  const Ms=clamp(+p.Ms||1,0.1,40), life=1e10*Math.pow(Ms,-2.5), end=Ms<0.5?'rd':Ms<8?'wd':Ms<25?'ns':'bh';
  const D=clamp(+p.D||1,0.005,500), bi=Math.max(0,BANDS.indexOf(p.band)), lam=BL[bi], th=1.22*lam/D, tha=th*206265;
  return {m,md,R,T,L,Lw,reg,cl:cls(T),d,mm,par,M,ly,Ms,life,end,D,bi,lam,th,tha,ok:tha<SEP}; }
TB.topic({
id:ID, subj:'phy', ord:47.9, short:"L = 4πR²σT⁴ · d = 1 ÷ p",
hint:[],
route:[{re:'luminosit|absolute magnitude|apparent magnitude|parallax|parsec|stefan[- ]boltzmann.*star|main[- ]sequence lifetime|rayleigh criterion|resolving power|angular resolution|spectral class|luminosidad|magnitud (absoluta|aparente)|paralaje|pársec|criterio de rayleigh|poder de resoluci', s:18},{kw:'stx', s:18}],
formula:'L = 4πR²σT⁴ · d (pc) = 1 ÷ p (″) · m − M = 5 log₁₀(d ÷ 10 pc) · θ ≈ 1.22λ ÷ D',
params:{ md:{l:'p.md',choice:MODES}, R:{l:'p.R',u:'R☉',min:0.01,max:1000,step:0.01}, T:{l:'p.T',u:'K',min:2500,max:40000,step:10},
  d:{l:'p.d',u:'pc',min:1,max:1000,step:0.01}, m:{l:'p.m',u:'',min:-2,max:20,step:0.01}, Ms:{l:'p.Ms',u:'M☉',min:0.1,max:40,step:0.1},
  D:{l:'p.D',u:'m',min:0.005,max:500,step:0.005}, band:{l:'p.band',choice:BANDS} },
examples:[
  {id:'sun',set:{md:MODES[0],R:1,T:5772,d:10,m:4.83,Ms:1,D:0.2,band:BANDS[0]}},
  {id:'betel',set:{md:MODES[0],R:760,T:3600,d:10,m:4.83,Ms:1,D:0.2,band:BANDS[0]}},
  {id:'sirius',set:{md:MODES[1],R:1.7,T:9900,d:2.64,m:-1.46,Ms:2,D:0.2,band:BANDS[0]}},
  {id:'massive',set:{md:MODES[2],R:1,T:5772,d:10,m:4.83,Ms:20,D:0.2,band:BANDS[0]}},
  {id:'scope',set:{md:MODES[3],R:1,T:5772,d:10,m:4.83,Ms:1,D:0.2,band:BANDS[0]}},
  {id:'radio',set:{md:MODES[3],R:1,T:5772,d:10,m:4.83,Ms:1,D:100,band:BANDS[3]}}
],
calc,
vals(p,r,ex){ const v=[[tx('p.md'),tx('mode.'+r.md)]];
  if(r.md==='hr') v.push([tx('p.R'),fmt(r.R)+' R☉'],[tx('p.T'),fmt(r.T)+' K'],[tx('v.L'),sci(r.L)+' L☉'],[tx('v.Lw'),sci(r.Lw)+' W'],[tx('v.cl'),r.cl],[tx('v.reg'),tx('reg.'+r.reg)]);
  else if(r.md==='dist') v.push([tx('p.d'),fmt(r.d)+' pc'],[tx('v.ly'),fmt(r.ly)],[tx('v.par'),fmt(r.par,4)+'″'],[tx('p.m'),fmt(r.mm)],[tx('v.M'),fmt(r.M)]);
  else if(r.md==='evo') v.push([tx('p.Ms'),fmt(r.Ms)+' M☉'],[tx('v.life'),sci(r.life)],[tx('v.end'),tx('end.'+r.end)]);
  else v.push([tx('p.D'),fmt(r.D,3)+' m'],[tx('p.band'),BANDS[r.bi]],[tx('v.th'),sci(r.th)+' '+tx('u.rad')],[tx('v.tha'),sci(r.tha)+'″'],[tx('v.ok'),tx(r.ok?'res.yes':'res.no')]);
  return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', own=ex.set&&ex.set.md===p.md;
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const wd=x=>{ const a=Math.abs(x); return a>=1e12?S('tril',{n:fmt(x/1e12)}):a>=1e9?S('bil',{n:fmt(x/1e9)}):a>=1e6?S('mil',{n:fmt(x/1e6)}):a>=0.01?fmt(x):fmt(x,1-Math.floor(Math.log10(a))); };
  if(r.md==='hr'){ const same=own&&p.R===ex.set.R&&p.T===ex.set.T, star=same?{sun:'sun',betel:'betel'}[ex.id]:null;
    out.push(star==='sun'?S('sunRef'):S(r.R===1?'wide1':'wide',{who:S(star||'aStar'),R:fmt(r.R),T:fmt(r.T)}));
    out.push(S('lum'));
    out.push(S('comp',{R:fmt(r.R),T:fmt(r.T),L:wd(r.L)}));
    out.push(S('cls',{cl:r.cl,reg:tx('reg.'+r.reg)}));
    if(ex.id==='sun'||star==='sun') out.push(S('sunWarn'));
    out.push(S('tryHr')); return out; }
  if(r.md==='dist'){ const lg=Math.log10(r.d/10);
    out.push(S(r.d===1?'dist1':'dist',{who:S(own&&p.d===ex.set.d?'sirius':'aStar'),d:fmt(r.d),ly:fmt(r.ly)}));
    out.push(S('par'));
    out.push(S('parEq',{d:fmt(r.d),eq:eq(1/r.d,fmt(r.par,4)),p:fmt(r.par,4)}));
    const n=v=>fmt(v,v===lg?3:undefined).replace('-','−'), b=v=>v<0?'('+n(v)+')':n(v);
    out.push(S(lg<0?'magNeg':'mag',{m:n(r.mm),b:b(lg),eq:eq(r.mm-5*pr(fmt(lg,3)),fmt(r.M)),M:n(r.M),lg:n(lg)}));
    out.push(S('tryDist')); return out; }
  if(r.md==='evo'){
    out.push(S('born',{who:S(own?'massive':'aStar'),Ms:fmt(r.Ms)}));
    out.push(S('fuse'));
    out.push(S('life',{Ms:fmt(r.Ms),life:wd(r.life)}));
    out.push(S('then',{end:tx('end.'+r.end)}));
    out.push(S('tryMass')); return out; }
  out.push(S('scope',{who:S(own&&ex.id==='radio'?'whoDish':own?'whoSchool':'whoScope'),D:fmt(r.D,3),band:S('band'+r.bi),bw:BANDS[r.bi]}));
  out.push(S('waves'));
  out.push(S(r.tha>=1e5||r.tha<0.01?'angSci':'ang',{bw:BANDS[r.bi],D:fmt(r.D,3),th:sci(r.tha)}));
  out.push(S(r.ok?'two':'one'));
  if(r.bi===0) out.push(S('scopeWarn'));
  out.push(S('tryScope'));
  return out; },
talk(p,r,ex){ const o={R:fmt(r.R),T:fmt(r.T),L:sci(r.L),cl:r.cl,reg:tx('reg.'+r.reg),d:fmt(r.d),ly:fmt(r.ly),par:fmt(r.par,4),m:fmt(r.mm),M:fmt(r.M),Ms:fmt(r.Ms),life:sci(r.life),end:tx('end.'+r.end),
    D:fmt(r.D,3),b:BANDS[r.bi],tha:sci(r.tha),ok:tx(r.ok?'res.yes':'res.no')};
  const m=r.md; return [tx(m+'1',o),tx(m+'2',o),tx('ask.'+m),tx('x.'+ex.id),tx('hub')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const m=r.md, done=t>=999, u=done?0.7:(t%5)/5, ink=THEME.ink;
  c.fillStyle=THEME.panel; rr(c,16,16,600,420,14); c.fill(); rr(c,632,16,312,420,14); c.fill();
  label(c,tx('mode.'+m),788,40,THEME.gold,15);
  if(m==='hr'){
    // HR diagram: luminosity (log) up, temperature falling to the right
    const gx=80, gy=400, gw=500, gh=330, X=T=>gx+gw*(Math.log10(40000)-Math.log10(T))/(Math.log10(40000)-Math.log10(2500)), Y=L=>gy-gh*clamp((Math.log10(L)+5)/11,0,1);
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
    c.strokeStyle='rgba(255,213,79,0.35)'; c.lineWidth=18; c.lineCap='round'; c.beginPath(); for(let T=40000;T>=2600;T*=0.95){ const x=X(T), y=Y(Math.pow(T/TS,7.5)); if(T===40000) c.moveTo(x,y); else c.lineTo(x,y); } c.stroke(); c.lineCap='butt';
    c.fillStyle='rgba(239,83,80,0.18)'; c.beginPath(); c.ellipse(X(4200),Y(300),80,40,0,0,7); c.fill(); c.fillStyle='rgba(200,200,255,0.15)'; c.beginPath(); c.ellipse(X(15000),Y(0.003),70,26,0,0,7); c.fill();
    label(c,tx('reg.ms'),X(9000),Y(1e3)-10,THEME.gold,12); label(c,tx('reg.g'),X(4200),Y(300)-50,THEME.force,12); label(c,tx('reg.wd'),X(15000),Y(0.003)+40,THEME.muted,12); label(c,tx('reg.sg'),X(5000),Y(2e5),THEME.muted,12);
    ['O','B','A','F','G','K','M'].forEach((k,i)=>{ const T=[35000,15000,8500,6500,5600,4500,3000][i]; label(c,k,X(T),gy+16,THEME.muted,12); });
    label(c,tx('c.temp'),gx+gw/2,gy+34,ink,12); label(c,'L ÷ L☉',gx,gy-gh-14,ink,12); [1e-4,1,1e4].forEach(L=>label(c,sci(L),gx-34,Y(L),THEME.muted,11));
    const tw=done?1:0.85+0.15*Math.sin(t*4), sr=clamp(5+Math.log10(r.R+1)*6,5,24)*tw;
    c.fillStyle=starCol(r.T); c.beginPath(); c.arc(X(r.T),Y(r.L),sr,0,7); c.fill(); c.strokeStyle=THEME.force; c.lineWidth=2; c.beginPath(); c.arc(X(r.T),Y(r.L),sr+5,0,7); c.stroke();
    // right panel: the star to scale with the Sun
    const big=clamp(30*Math.sqrt(r.R),3,110); c.fillStyle=starCol(r.T); c.beginPath(); c.arc(788,200,big,0,7); c.fill(); c.fillStyle='#fff4ea'; c.beginPath(); c.arc(900,330,6,0,7); c.fill(); label(c,tx('c.sun'),900,356,THEME.muted,11);
    label(c,'R = '+fmt(r.R)+' R☉ · '+r.cl,788,350,ink,13); label(c,'L = '+sci(r.L)+' L☉',788,390,THEME.gold,14);
  } else if(m==='dist'){
    // parallax: the star shifts against far stars as Earth goes round the Sun
    const sx=150, sy=330, orb=80, a=(done?0.25:t*0.8)%(2*Math.PI), ex1=sx+orb*Math.cos(a), ey1=sy+orb*0.35*Math.sin(a);
    c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.ellipse(sx,sy,orb,orb*0.35,0,0,7); c.stroke();
    c.fillStyle='#ffd54f'; c.beginPath(); c.arc(sx,sy,12,0,7); c.fill(); c.fillStyle='#42a5f5'; c.beginPath(); c.arc(ex1,ey1,8,0,7); c.fill();
    const stx=clamp(sx+60+Math.log10(r.d)*120,240,560), sty=170; c.fillStyle=starCol(9000); c.beginPath(); c.arc(stx,sty,8,0,7); c.fill(); label(c,'d = '+fmt(r.d)+' pc',stx,sty+30,ink,13);
    c.strokeStyle=THEME.gold; c.setLineDash([5,5]); c.lineWidth=1.5; c.beginPath(); c.moveTo(sx-orb,sy); c.lineTo(stx,sty); c.lineTo(sx+orb,sy); c.stroke(); c.setLineDash([]);
    for(let i=0;i<14;i++){ c.fillStyle=THEME.muted; c.fillRect(40+i*40,100+(i*37)%30,2,2); }
    const sh=clamp(r.par*60,1,60); c.fillStyle=THEME.force; c.beginPath(); c.arc(stx-sh*Math.cos(a),112,5,0,7); c.fill(); label(c,'p = '+fmt(r.par,4)+'″',stx,136,THEME.force,13);
    label(c,'1 AU',sx,sy+orb*0.35+24,THEME.muted,11);
    // magnitude scale
    const mx=680, my0=90, mh=300, Y=v=>my0+mh*(v+5)/25; c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(mx,my0); c.lineTo(mx,my0+mh); c.stroke();
    [-5,0,5,10,15,20].forEach(v=>label(c,String(v),mx-22,Y(v),THEME.muted,11));
    label(c,'m = '+fmt(r.mm),mx+100,Y(r.mm),THEME.vel,13); label(c,'M = '+fmt(r.M),mx+100,Y(clamp(r.M,-5,20))+(Math.abs(r.M-r.mm)<1.5?26:0),THEME.gold,13);
    c.fillStyle=THEME.vel; c.beginPath(); c.arc(mx,Y(r.mm),7,0,7); c.fill(); c.fillStyle=THEME.gold; c.beginPath(); c.arc(mx,Y(clamp(r.M,-5,20)),7,0,7); c.fill();
    label(c,tx('c.bright'),mx+120,my0-14,THEME.muted,11); label(c,tx('c.faint'),mx+120,my0+mh+14,THEME.muted,11);
    readout(c,['d = 1 ÷ p = '+fmt(r.d)+' pc = '+fmt(r.ly)+' ly','M = m − 5 log(d ÷ 10) = '+fmt(r.M)],24,24);
  } else if(m==='evo'){
    // the life path depends on the starting mass
    const steps=r.end==='rd'?['neb','ms','g','wd']:r.end==='wd'?['neb','ms','g','pn','wd']:['neb','ms','sg','sn',r.end];
    const n=steps.length, k=done?n-1:Math.floor((t*0.8)%n);
    steps.forEach((s,i)=>{ const x=80+i*(470/(n-1)), y=200, rad={neb:30,ms:clamp(14*Math.sqrt(r.Ms),8,40),g:44,sg:56,pn:34,wd:7,sn:50,ns:6,bh:16}[s];
      const col={neb:'rgba(186,104,200,0.5)',ms:starCol(r.Ms>8?20000:r.Ms>2?9000:r.Ms>0.8?5800:3400),g:'#ff8a65',sg:'#ef5350',pn:'rgba(77,208,225,0.5)',wd:'#e3f2fd',sn:'#fff59d',ns:'#b3e5fc',bh:'#000'}[s];
      c.globalAlpha=i<=k?1:0.3; c.fillStyle=col; c.beginPath(); c.arc(x,y,rad,0,7); c.fill(); if(s==='bh'){ c.strokeStyle=THEME.gold; c.lineWidth=2; c.stroke(); }
      c.globalAlpha=1; label(c,tx('st.'+s),x,290+(i%2)*34,i===k?THEME.gold:ink,12);
      if(i<n-1) arrow(c,x+rad+6,y,x+470/(n-1)-30,y,THEME.muted,null,2); });
    label(c,'M = '+fmt(r.Ms)+' M☉',300,80,THEME.gold,16);
    label(c,tx('v.life'),788,110,ink,12); label(c,sci(r.life),788,140,THEME.gold,15); label(c,tx('v.end'),788,210,ink,12); label(c,tx('end.'+r.end),788,240,THEME.force,13);
    label(c,'8 M☉ · 25 M☉',788,320,THEME.muted,12); label(c,tx('c.limits'),788,350,THEME.muted,11);
    readout(c,['t ≈ 10¹⁰ × M⁻²·⁵ = '+sci(r.life)],24,24);
  } else {
    // two stars 1″ apart seen through an aperture D: blurred discs (Airy patterns) merge when θ > 1″
    const cx=316, cy=200, px=60;   // px per arcsecond
    const wpx=clamp(r.tha*px,2,260), sep=SEP*px, k=done?1:0.9+0.1*Math.sin(t*3);
    c.save(); rr(c,16,16,600,420,14); c.clip();
    [cx-sep/2,cx+sep/2].forEach(x=>{ const g=c.createRadialGradient(x,cy,0,x,cy,wpx); g.addColorStop(0,'rgba(255,255,255,'+(0.95*k)+')'); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=g; c.beginPath(); c.arc(x,cy,wpx,0,7); c.fill(); });
    // intensity profile
    const gx=60, gy=400, gw=520, hh=110; c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
    const I=x=>{ const f=a=>{ const z=(x-a)/Math.max(wpx*0.45,0.5); return Math.exp(-z*z); }; return f(cx-sep/2)+f(cx+sep/2); };
    c.strokeStyle=r.ok?THEME.good:THEME.force; c.lineWidth=3; c.beginPath(); for(let x=gx;x<=gx+gw;x+=3){ const y=gy-hh*clamp(I(x)/1.6,0,1); if(x===gx) c.moveTo(x,y); else c.lineTo(x,y); } c.stroke();
    c.restore(); label(c,(r.ok?'✓ ':'✗ ')+tx(r.ok?'res.yes':'res.no'),cx,300,r.ok?THEME.good:THEME.force,15);
    // aperture
    const ap=clamp(Math.log10(r.D*200)*40,8,140); c.strokeStyle=ink; c.lineWidth=4; c.beginPath(); c.arc(788,170,ap/2+4,0,7); c.stroke(); c.fillStyle='rgba(79,195,247,0.25)'; c.beginPath(); c.arc(788,170,ap/2,0,7); c.fill();
    label(c,'D = '+fmt(r.D,3)+' m',788,270,ink,13); label(c,'λ = '+BANDS[r.bi],788,305,THEME.vel,13); label(c,'θ = '+sci(r.tha)+'″',788,345,THEME.gold,14); label(c,tx('c.sep'),788,385,THEME.muted,11);
    readout(c,['θ ≈ 1.22λ ÷ D = '+sci(r.th)+' '+tx('u.rad'),'= '+sci(r.tha)+'″'],24,24);
  }
  c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=ink; c.font='900 19px '+CF; c.textAlign='center'; c.textBaseline='middle';
  if(m!=='hr') c.fillText(tx('c.s'+m),480,486,900); else { c.fillText(tx('c.shr'),300,486,560); readout(c,['L = 4πR²σT⁴','= '+fmt(r.R)+'² × ('+fmt(r.T)+' ÷ 5772)⁴ = '+sci(r.L)+' L☉'],600,456); }
},
problems(p,r,ex){ const m=r.md, cur={from:true};
  if(m==='hr'){ cur.q=tx('q1hr',{R:fmt(r.R),T:fmt(r.T)}); cur.steps=['L ÷ L☉ = (R ÷ R☉)² × (T ÷ T☉)⁴',fmt(r.R)+'² × ('+fmt(r.T)+' ÷ 5772)⁴']; cur.ans='L = '+sci(r.L)+' L☉ = '+sci(r.Lw)+' W'; }
  else if(m==='dist'){ cur.q=tx('q1dist',{p:fmt(r.par,4),m:fmt(r.mm)}); cur.steps=['d = 1 ÷ p = 1 ÷ '+fmt(r.par,4)+' = '+fmt(r.d)+' pc','M = m − 5 log₁₀(d ÷ 10) = '+fmt(r.mm)+' − 5 log₁₀('+fmt(r.d/10,4)+')']; cur.ans='d = '+fmt(r.d)+' pc, M = '+fmt(r.M); }
  else if(m==='evo'){ cur.q=tx('q1evo',{Ms:fmt(r.Ms)}); cur.steps=['t ≈ 10¹⁰ × M⁻²·⁵ = 10¹⁰ × '+fmt(r.Ms)+'⁻²·⁵',tx('s.end',{Ms:fmt(r.Ms)})]; cur.ans=sci(r.life)+' · '+tx('end.'+r.end); }
  else { cur.q=tx('q1res',{D:fmt(r.D,3),b:BANDS[r.bi]}); cur.steps=['θ ≈ 1.22λ ÷ D = 1.22 × '+sci(r.lam)+' ÷ '+fmt(r.D,3),'= '+sci(r.th)+' '+tx('u.rad')+' × 206 265 = '+sci(r.tha)+'″']; cur.ans='θ ≈ '+sci(r.tha)+'″ · '+tx(r.ok?'res.yes':'res.no'); }
  const p2=pick([0.1,0.25,0.5,0.772,0.04]);
  const q2={q:tx('q2',{p:p2}),steps:['d = 1 ÷ p = 1 ÷ '+p2,'1 pc = 3.26 ly'],ans:'d = '+fmt(1/p2,3)+' pc = '+fmt(3.26/p2,3)+' ly'};
  const [m3,d3]=pick([[6,100],[2,10],[10,1000],[8,40],[1,25]]), M3=m3-5*Math.log10(d3/10);
  const q3={q:tx('q3',{m:m3,d:d3}),steps:['M = m − 5 log₁₀(d ÷ 10)','M = '+m3+' − 5 × '+fmt(Math.log10(d3/10),3)],ans:'M = '+fmt(M3)};
  const [L4,T4]=pick([[100,5772],[10000,11544],[0.01,2886],[400,2886],[1,11544]]), R4=Math.sqrt(L4)/Math.pow(T4/TS,2);
  const q4={q:tx('q4',{L:fmt(L4),T:fmt(T4)}),steps:['L = 4πR²σT⁴ → R ÷ R☉ = √(L ÷ L☉) ÷ (T ÷ T☉)²','= √'+fmt(L4)+' ÷ ('+fmt(T4/TS,3)+')²'],ans:'R = '+fmt(R4,3)+' R☉'};
  const [D5,l5]=pick([[0.007,550],[0.1,550],[2.4,550],[8,500],[0.2,650]]), t5=1.22*l5*1e-9/D5*206265;
  const q5={q:tx('q5',{D:D5,l:l5}),steps:['θ ≈ 1.22λ ÷ D = 1.22 × '+l5+' × 10⁻⁹ ÷ '+D5+' '+tx('u.rad'),'× 206 265 → ″'],ans:'θ ≈ '+sci(t5)+'″'};
  const z6=pick([0.01,0.02,0.05,0.07]), v6=z6*3e5, d6=v6/70;
  const q6={q:tx('q6',{z:z6}),steps:['v = cz = 3 × 10⁵ × '+z6+' = '+fmt(v6)+' km/s','d = v ÷ H₀ = '+fmt(v6)+' ÷ 70'],ans:'d ≈ '+fmt(d6)+' '+tx('u.mpc')};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const KW=x.KW||{}, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  const mk=['res','evo','dist','hr'].find(k=>has(q,KW['m'+k])), md=mk?MK.indexOf(mk):-1; if(md>=0&&MODES[md]!==x.p.md) setP('md',MODES[md],tx('p.md')+' = '+tx('mode.'+MK[md]));
  const used=m=>{ const i=m.index-1, L=m[0].length; nums.forEach(n=>{ if(n.at>=i-1&&n.at<=i+L) n.kind='used'; }); };
  let mm;
  if((mm=/(\d+(?:\.\d+)?)\s*(k(?![a-z])|kelvin|केल्विन|కెల్విన్|கெல்வின்|ಕೆಲ್ವಿನ್)/.exec(q))){ setP('T',+mm[1]); used(mm); }
  if((mm=/(\d+(?:\.\d+)?)\s*(solar radi|radios? solar|सौर त्रिज्या|సౌర వ్యాసార్ధ|சூரிய ஆர|ಸೌರ ತ್ರಿಜ್ಯ|r☉)/.exec(q))){ setP('R',+mm[1]); used(mm); }
  if((mm=/(\d+(?:\.\d+)?)\s*(solar mass|masas? solar|सौर द्रव्यमान|సౌర ద్రవ్యరాశ|சூரிய நிறை|ಸೌರ ದ್ರವ್ಯರಾಶ|m☉)/.exec(q))){ setP('Ms',+mm[1]); used(mm); }
  if((mm=/(\d+(?:\.\d+)?)\s*(″|"|arc ?sec|segundos? de arco|चाप सेकंड|ఆర్క్ సెకన|வில் வினாடி|ಕಂಸ ಸೆಕೆಂಡ)/.exec(q))){ const pp=+mm[1]; if(pp>0) setP('d',1/pp,'p = '+fmt(pp,4)+'″ → d = '+fmt(1/pp)+' pc'); used(mm); }
  else if((mm=/(\d+(?:\.\d+)?)\s*(pc|parsec|pársec|पारसेक|పార్సెక్|பார்செக்|ಪಾರ್ಸೆಕ್)/.exec(q))){ setP('d',+mm[1]); used(mm); }
  if((mm=/(?:magnitude|magnitud|कांतिमान|ప్రకాశ పరిమాణం|ஒளிர்வெண்|ಕಾಂತಿಮಾನ)\D{0,12}?([-−]?\d+(?:\.\d+)?)/.exec(q))){ const v=+mm[1].replace('−','-'); setP('m',v,tx('p.m')+' = '+fmt(v)); used(mm); }
  if((mm=/(\d+(?:\.\d+)?)\s*(nm|µm|um|mm|cm)\b/.exec(q))&&has(q,KW.mres)){ const v=+mm[1]*({nm:1e-9,'µm':1e-6,um:1e-6,mm:1e-3,cm:1e-2}[mm[2]]), i=BL.reduce((b,l,j)=>Math.abs(Math.log(l/v))<Math.abs(Math.log(BL[b]/v))?j:b,0); setP('band',BANDS[i]); used(mm); }
  const ms=nums.filter(n=>n.kind==='length'&&n.u==='m'); if(ms[0]&&has(q,KW.mres)){ setP('D',ms[0].v); ms[0].kind='used'; } },
tests:[
  ["en","the sun's luminosity from the stefan-boltzmann law: radius 1 solar radius, 5772 k","sun",{"md":"L = 4πR²σT⁴","T":5772}],
  ["en","betelgeuse: luminosity of a red supergiant of 760 solar radii at 3600 k on the hr diagram","betel",{"md":"L = 4πR²σT⁴","R":760,"T":3600}],
  ["en","sirius: parallax 0.379 arcsec and apparent magnitude -1.46, find the absolute magnitude","sirius",{"md":"m − M = 5 log(d ÷ 10)","m":-1.46}],
  ["en","main-sequence lifetime and fate of a massive star of 20 solar masses","massive",{"md":"⭐ → ⚪ / 💥","Ms":20}],
  ["en","rayleigh criterion: resolving power of a 0.2 m school telescope at 550 nm","scope",{"md":"θ = 1.22λ ÷ D","D":0.2}],
  ["en","angular resolution of a 100 m radio dish at 21 cm","radio",{"md":"θ = 1.22λ ÷ D","D":100,"band":"21 cm"}],
  ["es","luminosidad de Betelgeuse, supergigante roja de 760 radios solares","betel",{"R":760}],
  ["es","paralaje de Sirio y magnitud absoluta","sirius",{"md":"m − M = 5 log(d ÷ 10)"}],
  ["hi","सूर्य की ज्योति: स्टीफ़न-बोल्ट्ज़मान नियम, 5772 केल्विन","sun",{"T":5772}],
  ["hi","रेले कसौटी: विद्यालय दूरबीन की विभेदन क्षमता","scope",{"md":"θ = 1.22λ ÷ D"}],
  ["te","20 సౌర ద్రవ్యరాశుల భారీ నక్షత్రం ప్రధాన శ్రేణి జీవితకాలం","massive",{"Ms":20}],
  ["te","సిరియస్ దృక్‌విక్షేపం, పరమ ప్రకాశ పరిమాణం","sirius",{"md":"m − M = 5 log(d ÷ 10)"}],
  ["ta","பீட்டல்ஜியூஸ் ஒளிர்திறன்: சிவப்பு மீப்பெரு விண்மீன்","betel",{"md":"L = 4πR²σT⁴"}],
  ["ta","ரேடியோ தட்டு வானொலித் தொலைநோக்கி பிரிதிறன் 21 cm","radio",{"md":"θ = 1.22λ ÷ D"}],
  ["kn","ಸೂರ್ಯನ ದೀಪ್ತಿ: ಸ್ಟೆಫಾನ್-ಬೋಲ್ಟ್ಜ್‌ಮನ್ ನಿಯಮ","sun",{"md":"L = 4πR²σT⁴"}],
  ["kn","ಬೃಹತ್ ನಕ್ಷತ್ರದ ಮುಖ್ಯ ಸರಣಿ ಜೀವಿತಾವಧಿ, 20 ಸೌರ ದ್ರವ್ಯರಾಶಿ","massive",{"Ms":20}]
],
i18n:{
 en:{
   "sw.tril":"{n} trillion","sw.bil":"{n} billion","sw.mil":"{n} million","sw.aStar":"A star","sw.betel":"Betelgeuse","sw.sirius":"Sirius","sw.massive":"A massive star","sw.sunRef":"The Sun is our measuring stick: its radius counts as 1 and its surface is 5,772 K (kelvin: degrees counted from absolute zero).","sw.wide":"{who} is {R} times as wide as the Sun, and its surface is {T} K (kelvin: degrees from absolute zero; the Sun is 5,772 K).","sw.wide1":"{who} is as wide as the Sun, and its surface is {T} K (kelvin: degrees from absolute zero; the Sun is 5,772 K).","sw.lum":"A star's power output (<b>luminosity</b>) grows with its surface area and very fast with temperature: twice as hot means 16 times the power.","sw.comp":"Compared with the Sun: {R} × {R} × ({T} ÷ 5,772)⁴ = <b>{L}</b> times the Sun's power (⁴ means multiply by itself 4 times).","sw.cls":"That makes it class {cl} (O is hottest and blue, M coolest and red), among the <b>{reg}</b> on the HR diagram, a chart of star power against temperature.","sw.sunWarn":"Never look straight at the Sun: it can blind you.","sw.tryHr":"Try it: double the temperature T and watch the star jump up the HR diagram, 16 times more powerful.","sw.dist":"{who} is {d} parsecs away (1 parsec = 3.26 light-years; a light-year is how far light goes in a year): {ly} light-years.","sw.dist1":"{who} is {d} parsec away (1 parsec = 3.26 light-years; a light-year is how far light goes in a year): {ly} light-years.","sw.par":"As Earth circles the Sun, a near star seems to shift a tiny bit against far ones: <b>parallax</b>. Nearer means a bigger shift. Brightness is counted in <b>magnitudes</b>: smaller numbers are brighter.","sw.parEq":"Parallax = 1 ÷ {d} {eq} <b>{p}″</b> (arcseconds: a 3,600th of a degree).","sw.mag":"It looks magnitude {m}. Moved to the standard 10 parsecs, it would be {m} − 5 × {b} {eq} <b>{M}</b>. ({lg} counts how many “times ten” farther than 10 parsecs it is; each adds 5 magnitudes.)","sw.magNeg":"It looks magnitude {m}. Moved to the standard 10 parsecs, it would be {m} − 5 × {b} {eq} <b>{M}</b>. ({lg} counts how many “times ten” farther than 10 parsecs it is, minus because it is nearer; each adds 5 magnitudes.)","sw.tryDist":"Try it: move the star farther away and watch its parallax shrink.","sw.born":"{who} is born with {Ms} times the Sun's mass.","sw.fuse":"Stars shine by fusing hydrogen into helium. Heavy stars burn it <b>much faster</b>, so they live shorter lives, and their mass decides how they die.","sw.life":"Life ≈ 10 billion years ÷ ({Ms} × {Ms} × √{Ms}) ≈ <b>{life} years</b> (√ means square root).","sw.then":"Then: <b>{end}</b>. (Under 0.5 Suns: a red dwarf; under 8: a white dwarf; under 25: a neutron star; above: a black hole.)","sw.tryMass":"Try it: lower the mass below 8 and watch the ending change from a supernova to a white dwarf.","sw.whoDish":"A radio dish","sw.whoSchool":"A school telescope","sw.whoScope":"A telescope","sw.band0":"green light","sw.band1":"infrared","sw.band2":"microwave","sw.band3":"radio","sw.scope":"{who} {D} m wide looks at {band} (wavelength {bw}) to try to split a double star whose two stars are 1″ apart (″, arcseconds: a 3,600th of a degree).","sw.waves":"Waves spread a little as they pass through any opening, so every star looks like a tiny blur. A <b>wider</b> telescope and <b>shorter</b> waves give smaller blurs and finer detail.","sw.ang":"Smallest angle = 1.22 × wavelength ÷ width = 1.22 × {bw} ÷ {D} m, then × 206,265 to turn it into arcseconds: <b>{th}″</b>.","sw.angSci":"Smallest angle = 1.22 × wavelength ÷ width = 1.22 × {bw} ÷ {D} m, then × 206,265 to turn it into arcseconds: <b>{th}″</b> (× 10 with a small raised number means: move the decimal point that many places).","sw.two":"That is smaller than 1″, so you see <b>two stars</b>.","sw.one":"That is bigger than 1″, so the two stars blur into <b>one</b>.","sw.scopeWarn":"Never point a telescope at the Sun: it can blind you instantly.","sw.tryScope":"Try it: make the aperture D bigger and watch the blur shrink until the two stars separate.",
  "name":"Stellar Physics: Luminosity, Magnitudes, Parallax, the HR Diagram & Telescopes",
  "fsub":"luminosity L = 4πR²σT⁴ (L☉ = 3.83 × 10²⁶ W); distance d (pc) = 1 ÷ parallax p (″), 1 pc = 3.26 ly; magnitudes m − M = 5 log₁₀(d ÷ 10 pc), 5 magnitudes = ×100 in brightness; main-sequence life ≈ 10¹⁰ × M⁻²·⁵ years; resolution θ ≈ 1.22λ ÷ D",
  "idea":"A star's power output (luminosity) depends on its size and surface temperature: L = 4πR²σT⁴. Plotting luminosity against temperature gives the HR diagram, where most stars sit on the main sequence. Astronomers find distances by parallax, compare true brightness with absolute magnitude, read a star's future from its mass, and need big telescopes to see fine detail.",
  "u.rad":"rad","u.mpc":"Mpc",
  "p.md":"what to show","p.R":"radius R","p.T":"surface temperature T","p.d":"distance d","p.m":"apparent magnitude m","p.Ms":"star's mass M","p.D":"aperture D","p.band":"wavelength λ",
  "ex.sun":"☀️ The Sun on the HR diagram","ex.betel":"🔴 Betelgeuse, a red supergiant","ex.sirius":"✨ Sirius: parallax and magnitudes","ex.massive":"💥 Life and death of a massive star","ex.scope":"🔭 School telescope: resolving a double star","ex.radio":"📡 Radio dish: resolution at 21 cm",
  "mode.hr":"luminosity and the HR diagram","mode.dist":"parallax and magnitudes","mode.evo":"stellar evolution","mode.res":"telescope resolution",
  "v.L":"luminosity (Sun = 1)","v.Lw":"luminosity in watts","v.cl":"spectral class","v.reg":"region of the HR diagram","v.ly":"distance in light-years","v.par":"parallax angle p","v.M":"absolute magnitude M","v.life":"main-sequence lifetime (years)","v.end":"end of life","v.th":"smallest angle θ","v.tha":"θ in arcseconds","v.ok":"double star 1″ apart",
  "reg.ms":"main sequence","reg.g":"giants","reg.sg":"supergiants","reg.wd":"white dwarfs",
  "end.rd":"red dwarf for trillions of years, then a white dwarf","end.wd":"red giant → planetary nebula → white dwarf","end.ns":"red supergiant → supernova → neutron star","end.bh":"red supergiant → supernova → black hole",
  "st.neb":"nebula","st.ms":"main sequence","st.g":"red giant","st.sg":"red supergiant","st.pn":"planetary nebula","st.wd":"white dwarf","st.sn":"supernova","st.ns":"neutron star","st.bh":"black hole",
  "res.yes":"resolved: two stars","res.no":"not resolved: one blur",
  "hr1":"A star of {R} solar radii at {T} K has L = R² × (T ÷ 5772)⁴ = {L} times the Sun's luminosity: class {cl}, in the {reg}.",
  "hr2":"Doubling the temperature multiplies L by 2⁴ = 16; doubling the radius multiplies it by 4. Big cool stars (giants) can outshine small hot ones.",
  "dist1":"A star {d} pc ({ly} light-years) away shows a parallax of {par}″. Its apparent magnitude m = {m} gives an absolute magnitude M = {M}.",
  "dist2":"Absolute magnitude is how bright a star would look from 10 pc. A smaller (or negative) magnitude means brighter; 5 magnitudes is a factor of 100.",
  "evo1":"A star of {Ms} solar masses stays on the main sequence for about {life} years, then: {end}.",
  "evo2":"Bigger stars burn their hydrogen much faster, so they live far shorter lives. Above about 8 solar masses the core collapses in a supernova.",
  "res1":"An aperture of {D} m at λ = {b} can separate stars about {tha}″ apart; for a double star 1″ apart: {ok}.",
  "res2":"Resolution improves with a bigger aperture and a shorter wavelength. Radio dishes must be huge, or linked across continents, to see fine detail.",
  "ask.hr":"Ask: two stars have the same temperature but one is 100 times more luminous. How do their radii compare?",
  "ask.dist":"Ask: why does parallax only work for nearby stars? What limits the smallest angle we can measure?",
  "ask.evo":"Ask: why will the Sun never become a supernova?",
  "ask.res":"Ask: why do professional observatories put telescopes on mountains or in space?",
  "x.sun":"The Sun is a middle-of-the-road G star on the main sequence, about 4.6 billion years into a 10 billion year life.",
  "x.betel":"Betelgeuse in Orion is cool (about 3600 K) but hundreds of times wider than the Sun, so it is about 100 000 times more luminous.",
  "x.sirius":"Sirius, the brightest night-time star, looks bright partly because it is close: only 2.64 pc (8.6 light-years) away.",
  "x.massive":"Massive stars make the heavy elements and scatter them in supernovae: the iron in your blood was made in such a star.",
  "x.scope":"A 0.2 m school telescope can split close double stars that the eye (pupil about 7 mm) sees as one point.",
  "x.radio":"Radio telescopes such as FAST in China and the GMRT in India observe hydrogen's 21 cm line; long wavelengths need very large dishes.",
  "hub":"Further out, distances come from redshift: v = cz and Hubble's law d = v ÷ H₀ (H₀ ≈ 70 km/s per Mpc).",
  "q1hr":"On the board: a star has a radius of {R} solar radii and a surface temperature of {T} K. Find its luminosity compared with the Sun. (T☉ = 5772 K)",
  "q1dist":"On the board: a star has a parallax of {p}″ and an apparent magnitude of {m}. Find its distance and absolute magnitude.",
  "q1evo":"On the board: estimate the main-sequence lifetime of a star of {Ms} solar masses and describe how it ends. (Sun: 10¹⁰ years)",
  "q1res":"On the board: what is the smallest angle a telescope of aperture {D} m can resolve at {b}? Can it split a double star 1″ apart?",
  "q2":"A star has a parallax of {p}″. How far away is it, in parsecs and light-years?",
  "q3":"A star of apparent magnitude {m} is {d} pc away. Find its absolute magnitude.",
  "q4":"A star is {L} times as luminous as the Sun and has a surface temperature of {T} K. How many times the Sun's radius is it? (T☉ = 5772 K)",
  "q5":"Find the smallest angle, in arcseconds, that an aperture of {D} m can resolve for light of {l} nm.",
  "q6":"A galaxy's spectral lines are redshifted by z = {z}. Find its recession speed and distance. (H₀ = 70 km/s per Mpc)",
  "s.end":"{Ms} solar masses → compare with the 8 and 25 solar-mass limits",
  "c.temp":"temperature (hot ← → cool)","c.sun":"Sun","c.bright":"brighter","c.faint":"fainter","c.limits":"mass limits for the end","c.sep":"double star 1″ apart",
  "c.shr":"bigger or hotter → more luminous","c.sdist":"parallax gives distance; distance turns m into M","c.sevo":"mass decides how long a star lives and how it dies","c.sres":"bigger aperture, shorter wavelength → finer detail"
 },
 es:{
   "sw.tril":"{n} billones","sw.bil":"{n} mil millones","sw.mil":"{n} millones","sw.aStar":"Una estrella","sw.betel":"Betelgeuse","sw.sirius":"Sirio","sw.massive":"Una estrella masiva","sw.sunRef":"El Sol es nuestra vara de medir: su radio cuenta como 1 y su superficie está a 5,772 K (kelvin: grados contados desde el cero absoluto).","sw.wide":"{who} es {R} veces tan ancha como el Sol, y su superficie está a {T} K (kelvin: grados desde el cero absoluto; el Sol está a 5,772 K).","sw.wide1":"{who} es tan ancha como el Sol, y su superficie está a {T} K (kelvin: grados desde el cero absoluto; el Sol está a 5,772 K).","sw.lum":"La potencia que emite una estrella (<b>luminosidad</b>) crece con el área de su superficie y muy deprisa con la temperatura: el doble de caliente da 16 veces la potencia.","sw.comp":"Comparada con el Sol: {R} × {R} × ({T} ÷ 5,772)⁴ = <b>{L}</b> veces la potencia del Sol (⁴ significa multiplicar por sí mismo 4 veces).","sw.cls":"Eso la hace de clase {cl} (O es la más caliente y azul, M la más fría y roja), entre las <b>{reg}</b> del diagrama HR, un gráfico de la potencia de las estrellas frente a su temperatura.","sw.sunWarn":"Nunca mires directamente al Sol: puede dejarte ciego.","sw.tryHr":"Pruébalo: duplica la temperatura T y mira cómo la estrella sube en el diagrama HR, 16 veces más potente.","sw.dist":"{who} está a {d} pársecs (1 pársec = 3.26 años luz; un año luz es lo que recorre la luz en un año): {ly} años luz.","sw.dist1":"{who} está a {d} pársec (1 pársec = 3.26 años luz; un año luz es lo que recorre la luz en un año): {ly} años luz.","sw.par":"Mientras la Tierra gira alrededor del Sol, una estrella cercana parece moverse un poquito frente a las lejanas: el <b>paralaje</b>. Más cerca significa un movimiento mayor. El brillo se cuenta en <b>magnitudes</b>: los números más pequeños son más brillantes.","sw.parEq":"Paralaje = 1 ÷ {d} {eq} <b>{p}″</b> (segundos de arco: la 3,600ª parte de un grado).","sw.mag":"Se ve con magnitud {m}. Llevada a la distancia estándar de 10 pársecs, sería {m} − 5 × {b} {eq} <b>{M}</b>. ({lg} cuenta cuántas “veces diez” más lejos de 10 pársecs está; cada una suma 5 magnitudes.)","sw.magNeg":"Se ve con magnitud {m}. Llevada a la distancia estándar de 10 pársecs, sería {m} − 5 × {b} {eq} <b>{M}</b>. ({lg} cuenta cuántas “veces diez” más lejos de 10 pársecs está, con signo menos porque está más cerca; cada una suma 5 magnitudes.)","sw.tryDist":"Pruébalo: aleja la estrella y mira cómo se encoge su paralaje.","sw.born":"{who} nace con {Ms} veces la masa del Sol.","sw.fuse":"Las estrellas brillan fusionando hidrógeno en helio. Las estrellas pesadas lo queman <b>mucho más rápido</b>, así que viven menos, y su masa decide cómo mueren.","sw.life":"Vida ≈ 10 mil millones de años ÷ ({Ms} × {Ms} × √{Ms}) ≈ <b>{life} años</b> (√ significa raíz cuadrada).","sw.then":"Después: <b>{end}</b>. (Menos de 0.5 Soles: una enana roja; menos de 8: una enana blanca; menos de 25: una estrella de neutrones; más: un agujero negro.)","sw.tryMass":"Pruébalo: baja la masa por debajo de 8 y mira cómo el final cambia de supernova a enana blanca.","sw.whoDish":"Un radiotelescopio","sw.whoSchool":"Un telescopio escolar","sw.whoScope":"Un telescopio","sw.band0":"luz verde","sw.band1":"infrarrojo","sw.band2":"microondas","sw.band3":"radio","sw.scope":"{who} de {D} m de ancho observa en {band} (longitud de onda {bw}) para intentar separar una estrella doble cuyas dos estrellas están a 1″ (″, segundos de arco: la 3,600ª parte de un grado).","sw.waves":"Las ondas se abren un poco al pasar por cualquier abertura, así que cada estrella se ve como una pequeña mancha borrosa. Un telescopio <b>más ancho</b> y ondas <b>más cortas</b> dan manchas más pequeñas y más detalle.","sw.ang":"Ángulo mínimo = 1.22 × longitud de onda ÷ ancho = 1.22 × {bw} ÷ {D} m, y luego × 206,265 para pasarlo a segundos de arco: <b>{th}″</b>.","sw.angSci":"Ángulo mínimo = 1.22 × longitud de onda ÷ ancho = 1.22 × {bw} ÷ {D} m, y luego × 206,265 para pasarlo a segundos de arco: <b>{th}″</b> (× 10 con un numerito elevado significa: mueve la coma decimal ese número de lugares).","sw.two":"Eso es menor que 1″, así que ves <b>dos estrellas</b>.","sw.one":"Eso es mayor que 1″, así que las dos estrellas se funden en <b>una</b>.","sw.scopeWarn":"Nunca apuntes un telescopio al Sol: puede dejarte ciego al instante.","sw.tryScope":"Pruébalo: haz más grande la apertura D y mira cómo la mancha se encoge hasta que las dos estrellas se separan.",
  "name":"Física estelar: luminosidad, magnitudes, paralaje, diagrama HR y telescopios",
  "fsub":"luminosidad L = 4πR²σT⁴ (L☉ = 3.83 × 10²⁶ W); distancia d (pc) = 1 ÷ paralaje p (″), 1 pc = 3.26 años luz; magnitudes m − M = 5 log₁₀(d ÷ 10 pc), 5 magnitudes = ×100 en brillo; vida en la secuencia principal ≈ 10¹⁰ × M⁻²·⁵ años; resolución θ ≈ 1.22λ ÷ D",
  "idea":"La potencia que emite una estrella (luminosidad) depende de su tamaño y de su temperatura superficial: L = 4πR²σT⁴. Representar la luminosidad frente a la temperatura da el diagrama HR, donde la mayoría de las estrellas están en la secuencia principal. Los astrónomos hallan distancias por paralaje, comparan el brillo real con la magnitud absoluta, predicen el futuro de una estrella por su masa y necesitan telescopios grandes para ver detalles finos.",
  "u.rad":"ra\u2060d","u.mpc":"Mp\u2060c",
  "p.md":"qué mostrar","p.R":"radio R","p.T":"temperatura superficial T","p.d":"distancia d","p.m":"magnitud aparente m","p.Ms":"masa de la estrella M","p.D":"apertura D","p.band":"longitud de onda λ",
  "ex.sun":"☀️ El Sol en el diagrama HR","ex.betel":"🔴 Betelgeuse, una supergigante roja","ex.sirius":"✨ Sirio: paralaje y magnitudes","ex.massive":"💥 Vida y muerte de una estrella masiva","ex.scope":"🔭 Telescopio escolar: separar una estrella doble","ex.radio":"📡 Radiotelescopio: resolución a 21 cm",
  "mode.hr":"luminosidad y diagrama HR","mode.dist":"paralaje y magnitudes","mode.evo":"evolución estelar","mode.res":"resolución del telescopio",
  "v.L":"luminosidad (Sol = 1)","v.Lw":"luminosidad en vatios","v.cl":"clase espectral","v.reg":"zona del diagrama HR","v.ly":"distancia en años luz","v.par":"ángulo de paralaje p","v.M":"magnitud absoluta M","v.life":"vida en la secuencia principal (años)","v.end":"final de su vida","v.th":"ángulo mínimo θ","v.tha":"θ en segundos de arco","v.ok":"estrella doble separada 1″",
  "reg.ms":"secuencia principal","reg.g":"gigantes","reg.sg":"supergigantes","reg.wd":"enanas blancas",
  "end.rd":"enana roja durante billones de años, luego enana blanca","end.wd":"gigante roja → nebulosa planetaria → enana blanca","end.ns":"supergigante roja → supernova → estrella de neutrones","end.bh":"supergigante roja → supernova → agujero negro",
  "st.neb":"nebulosa","st.ms":"secuencia principal","st.g":"gigante roja","st.sg":"supergigante roja","st.pn":"nebulosa planetaria","st.wd":"enana blanca","st.sn":"explosión de supernova","st.ns":"estrella de neutrones","st.bh":"agujero negro",
  "res.yes":"resuelta: dos estrellas","res.no":"no resuelta: una mancha",
  "hr1":"Una estrella de {R} radios solares a {T} K tiene L = R² × (T ÷ 5772)⁴ = {L} veces la luminosidad del Sol: clase {cl}, en la zona de {reg}.",
  "hr2":"Duplicar la temperatura multiplica L por 2⁴ = 16; duplicar el radio la multiplica por 4. Las estrellas grandes y frías (gigantes) pueden brillar más que las pequeñas y calientes.",
  "dist1":"Una estrella a {d} pc ({ly} años luz) muestra un paralaje de {par}″. Su magnitud aparente m = {m} da una magnitud absoluta M = {M}.",
  "dist2":"La magnitud absoluta es el brillo que tendría la estrella vista desde 10 pc. Una magnitud menor (o negativa) significa más brillo; 5 magnitudes son un factor 100.",
  "evo1":"Una estrella de {Ms} masas solares pasa unos {life} años en la secuencia principal y después: {end}.",
  "evo2":"Las estrellas grandes queman su hidrógeno mucho más deprisa, así que viven mucho menos. Por encima de unas 8 masas solares el núcleo colapsa en una supernova.",
  "res1":"Una apertura de {D} m a λ = {b} separa estrellas a unos {tha}″; para una estrella doble separada 1″: {ok}.",
  "res2":"La resolución mejora con una apertura mayor y una longitud de onda más corta. Los radiotelescopios deben ser enormes, o enlazarse entre continentes, para ver detalles finos.",
  "ask.hr":"Pregunta: dos estrellas tienen la misma temperatura pero una es 100 veces más luminosa. ¿Cómo se comparan sus radios?",
  "ask.dist":"Pregunta: ¿por qué el paralaje solo sirve para estrellas cercanas? ¿Qué limita el ángulo mínimo que podemos medir?",
  "ask.evo":"Pregunta: ¿por qué el Sol nunca será una supernova?",
  "ask.res":"Pregunta: ¿por qué los observatorios profesionales ponen los telescopios en montañas o en el espacio?",
  "x.sun":"El Sol es una estrella G corriente de la secuencia principal, a unos 4600 millones de años de una vida de 10 000 millones.",
  "x.betel":"Betelgeuse, en Orión, es fría (unos 3600 K) pero cientos de veces más ancha que el Sol, así que es unas 100 000 veces más luminosa.",
  "x.sirius":"Sirio, la estrella más brillante de la noche, se ve brillante en parte por estar cerca: solo a 2.64 pc (8.6 años luz).",
  "x.massive":"Las estrellas masivas fabrican los elementos pesados y los esparcen en supernovas: el hierro de tu sangre se hizo en una de ellas.",
  "x.scope":"Un telescopio escolar de 0.2 m separa estrellas dobles cercanas que el ojo (pupila de unos 7 mm) ve como un solo punto.",
  "x.radio":"Radiotelescopios como FAST en China y el GMRT en la India observan la línea de 21 cm del hidrógeno; las longitudes de onda largas necesitan antenas enormes.",
  "hub":"Más lejos, las distancias salen del corrimiento al rojo: v = cz y la ley de Hubble d = v ÷ H₀ (H₀ ≈ 70 km/s por Mpc).",
  "q1hr":"En la pizarra: una estrella tiene un radio de {R} radios solares y una temperatura superficial de {T} K. Halla su luminosidad comparada con el Sol. (T☉ = 5772 K)",
  "q1dist":"En la pizarra: una estrella tiene un paralaje de {p}″ y una magnitud aparente de {m}. Halla su distancia y su magnitud absoluta.",
  "q1evo":"En la pizarra: estima la vida en la secuencia principal de una estrella de {Ms} masas solares y describe cómo termina. (Sol: 10¹⁰ años)",
  "q1res":"En la pizarra: ¿cuál es el ángulo mínimo que resuelve un telescopio de {D} m de apertura a {b}? ¿Puede separar una estrella doble de 1″?",
  "q2":"Una estrella tiene un paralaje de {p}″. ¿A qué distancia está, en pársecs y en años luz?",
  "q3":"Una estrella de magnitud aparente {m} está a {d} pc. Halla su magnitud absoluta.",
  "q4":"Una estrella es {L} veces más luminosa que el Sol y su temperatura superficial es {T} K. ¿Cuántas veces el radio del Sol mide? (T☉ = 5772 K)",
  "q5":"Halla el ángulo mínimo, en segundos de arco, que resuelve una apertura de {D} m para luz de {l} nm.",
  "q6":"Las líneas espectrales de una galaxia tienen un corrimiento al rojo z = {z}. Halla su velocidad de alejamiento y su distancia. (H₀ = 70 km/s por Mpc)",
  "s.end":"{Ms} masas solares → compara con los límites de 8 y 25 masas solares",
  "c.temp":"temperatura (caliente ← → fría)","c.sun":"Sol","c.bright":"más brillante","c.faint":"más débil","c.limits":"límites de masa para el final","c.sep":"estrella doble separada 1″",
  "c.shr":"más grande o más caliente → más luminosa","c.sdist":"el paralaje da la distancia; la distancia convierte m en M","c.sevo":"la masa decide cuánto vive una estrella y cómo muere","c.sres":"apertura mayor, longitud de onda menor → más detalle"
 },
 hi:{
   "sw.tril":"{n} × 10¹²","sw.bil":"{n} × 10⁹","sw.mil":"{n} × 10⁶","sw.aStar":"एक तारा","sw.betel":"आर्द्रा (बीटलजूज़)","sw.sirius":"लुब्धक","sw.massive":"एक भारी तारा","sw.sunRef":"सूर्य हमारा मापदंड है: उसकी त्रिज्या 1 मानी जाती है और उसकी सतह 5,772 K है (केल्विन: परम शून्य से गिने गए अंश)।","sw.wide":"{who} सूर्य से {R} गुना चौड़ा है, और उसकी सतह {T} K है (केल्विन: परम शून्य से गिने गए अंश; सूर्य 5,772 K है)।","sw.wide1":"{who} सूर्य जितना ही चौड़ा है, और उसकी सतह {T} K है (केल्विन: परम शून्य से गिने गए अंश; सूर्य 5,772 K है)।","sw.lum":"तारे की उत्सर्जित शक्ति (<b>ज्योति</b>) उसकी सतह के क्षेत्रफल के साथ बढ़ती है, और ताप के साथ बहुत तेज़ी से: दोगुना गर्म मतलब 16 गुना शक्ति।","sw.comp":"सूर्य से तुलना: {R} × {R} × ({T} ÷ 5,772)⁴ = सूर्य की शक्ति का <b>{L}</b> गुना (⁴ का मतलब है संख्या को खुद से 4 बार गुणा करना)।","sw.cls":"इससे वह वर्ग {cl} का बनता है (O सबसे गर्म और नीला, M सबसे ठंडा और लाल), और एच-आर आरेख पर <b>{reg}</b> क्षेत्र में आता है; यह आरेख तारे की शक्ति को ताप के विरुद्ध दिखाता है।","sw.sunWarn":"सूर्य को कभी सीधे मत देखो: इससे आँखें अंधी हो सकती हैं।","sw.tryHr":"करके देखो: ताप T दोगुना करो और तारे को एच-आर आरेख पर ऊपर उछलते देखो, 16 गुना अधिक शक्तिशाली।","sw.dist":"{who} {d} पारसेक दूर है (1 पारसेक = 3.26 प्रकाश वर्ष; प्रकाश वर्ष वह दूरी है जो प्रकाश एक वर्ष में तय करता है): {ly} प्रकाश वर्ष।","sw.dist1":"{who} {d} पारसेक दूर है (1 पारसेक = 3.26 प्रकाश वर्ष; प्रकाश वर्ष वह दूरी है जो प्रकाश एक वर्ष में तय करता है): {ly} प्रकाश वर्ष।","sw.par":"जब पृथ्वी सूर्य का चक्कर लगाती है, तो पास का तारा दूर के तारों के सामने थोड़ा-सा खिसकता दिखता है: <b>लंबन</b>। जितना पास, उतना बड़ा खिसकाव। चमक को <b>कांतिमान</b> में गिनते हैं: छोटी संख्या मतलब ज़्यादा चमकीला।","sw.parEq":"लंबन = 1 ÷ {d} {eq} <b>{p}″</b> (चाप सेकंड: एक अंश का 3,600वाँ भाग)।","sw.mag":"इसका आभासी कांतिमान {m} है। मानक 10 पारसेक पर ले जाने पर यह {m} − 5 × {b} {eq} <b>{M}</b> होगा। ({lg} बताता है कि यह 10 पारसेक से कितने “दस गुना” दूर है; हर एक 5 कांतिमान जोड़ता है।)","sw.magNeg":"इसका आभासी कांतिमान {m} है। मानक 10 पारसेक पर ले जाने पर यह {m} − 5 × {b} {eq} <b>{M}</b> होगा। ({lg} बताता है कि यह 10 पारसेक से कितने “दस गुना” दूर है, ऋण इसलिए क्योंकि यह ज़्यादा पास है; हर एक 5 कांतिमान जोड़ता है।)","sw.tryDist":"करके देखो: तारे को और दूर ले जाओ और उसका लंबन घटते देखो।","sw.born":"{who} सूर्य के {Ms} गुना द्रव्यमान के साथ जन्म लेता है।","sw.fuse":"तारे हाइड्रोजन को हीलियम में संलयित करके चमकते हैं। भारी तारे इसे <b>बहुत तेज़ी से</b> जलाते हैं, इसलिए उनका जीवन छोटा होता है, और उनका द्रव्यमान तय करता है कि उनका अंत कैसे होगा।","sw.life":"जीवन ≈ 10 अरब वर्ष ÷ ({Ms} × {Ms} × √{Ms}) ≈ <b>{life} वर्ष</b> (√ का मतलब वर्गमूल)।","sw.then":"फिर: <b>{end}</b>। (0.5 सूर्य से कम: लाल वामन; 8 से कम: श्वेत वामन; 25 से कम: न्यूट्रॉन तारा; उससे ऊपर: कृष्ण विवर।)","sw.tryMass":"करके देखो: द्रव्यमान 8 से कम करो और अंत को अधिनवतारा से श्वेत वामन में बदलते देखो।","sw.whoDish":"एक रेडियो डिश","sw.whoSchool":"एक विद्यालय दूरबीन","sw.whoScope":"एक दूरबीन","sw.band0":"हरा प्रकाश","sw.band1":"अवरक्त","sw.band2":"सूक्ष्मतरंग","sw.band3":"रेडियो तरंगें","sw.scope":"{D} m चौड़ी {who} {band} (तरंगदैर्घ्य {bw}) से एक युग्म तारे को अलग देखने की कोशिश करती है, जिसके दोनों तारे 1″ दूर हैं (″, चाप सेकंड: एक अंश का 3,600वाँ भाग)।","sw.waves":"तरंगें किसी भी छेद से गुज़रते समय थोड़ी फैलती हैं, इसलिए हर तारा एक छोटे धुंधले धब्बे जैसा दिखता है। <b>चौड़ी</b> दूरबीन और <b>छोटी</b> तरंगें छोटे धब्बे और बारीक विवरण देती हैं।","sw.ang":"न्यूनतम कोण = 1.22 × तरंगदैर्घ्य ÷ चौड़ाई = 1.22 × {bw} ÷ {D} m, फिर चाप सेकंड में बदलने के लिए × 206,265: <b>{th}″</b>।","sw.angSci":"न्यूनतम कोण = 1.22 × तरंगदैर्घ्य ÷ चौड़ाई = 1.22 × {bw} ÷ {D} m, फिर चाप सेकंड में बदलने के लिए × 206,265: <b>{th}″</b> (10 के ऊपर छोटी संख्या का मतलब: दशमलव बिंदु को उतने स्थान खिसकाओ)।","sw.two":"यह 1″ से छोटा है, इसलिए तुम्हें <b>दो तारे</b> दिखते हैं।","sw.one":"यह 1″ से बड़ा है, इसलिए दोनों तारे धुंधले होकर <b>एक</b> दिखते हैं।","sw.scopeWarn":"दूरबीन को कभी सूर्य की ओर मत करो: इससे तुरंत अंधापन हो सकता है।","sw.tryScope":"करके देखो: द्वारक D बड़ा करो और धब्बे को तब तक छोटा होते देखो जब तक दोनों तारे अलग न दिखें।",
  "name":"तारकीय भौतिकी: ज्योति, कांतिमान, लंबन, एच-आर आरेख और दूरबीन",
  "fsub":"ज्योति L = 4πR²σT⁴ (L☉ = 3.83 × 10²⁶ W); दूरी d (पारसेक) = 1 ÷ लंबन p (″), 1 पारसेक = 3.26 प्रकाश वर्ष; कांतिमान m − M = 5 log₁₀(d ÷ 10), 5 कांतिमान = चमक ×100; मुख्य अनुक्रम आयु ≈ 10¹⁰ × M⁻²·⁵ वर्ष; विभेदन θ ≈ 1.22λ ÷ D",
  "idea":"तारे की उत्सर्जित शक्ति (ज्योति) उसके आकार और पृष्ठ ताप पर निर्भर है: L = 4πR²σT⁴। ज्योति को ताप के विरुद्ध आलेखित करने पर एच-आर आरेख बनता है, जिसमें अधिकांश तारे मुख्य अनुक्रम पर हैं। खगोलविद लंबन से दूरी ज्ञात करते हैं, निरपेक्ष कांतिमान से वास्तविक चमक की तुलना करते हैं, द्रव्यमान से तारे का भविष्य पढ़ते हैं, और बारीक विवरण के लिए बड़ी दूरबीनें चाहिए।",
  "u.rad":"रेडियन","u.mpc":"मेगापारसेक",
  "p.md":"क्या दिखाएँ","p.R":"त्रिज्या R","p.T":"पृष्ठ ताप T","p.d":"दूरी d","p.m":"आभासी कांतिमान m","p.Ms":"तारे का द्रव्यमान M","p.D":"द्वारक D","p.band":"तरंगदैर्घ्य λ",
  "ex.sun":"☀️ एच-आर आरेख पर सूर्य","ex.betel":"🔴 आर्द्रा (बीटलजूज़), लाल महादानव","ex.sirius":"✨ लुब्धक: लंबन और कांतिमान","ex.massive":"💥 भारी तारे का जीवन और अंत","ex.scope":"🔭 विद्यालय दूरबीन: युग्म तारे को अलग देखना","ex.radio":"📡 रेडियो डिश: 21 cm पर विभेदन",
  "mode.hr":"ज्योति और एच-आर आरेख","mode.dist":"लंबन और कांतिमान","mode.evo":"तारकीय विकास","mode.res":"दूरबीन का विभेदन",
  "v.L":"ज्योति (सूर्य = 1)","v.Lw":"वाट में ज्योति","v.cl":"वर्णक्रमीय वर्ग","v.reg":"एच-आर आरेख का क्षेत्र","v.ly":"प्रकाश वर्षों में दूरी","v.par":"लंबन कोण p","v.M":"निरपेक्ष कांतिमान M","v.life":"मुख्य अनुक्रम आयु (वर्ष)","v.end":"जीवन का अंत","v.th":"न्यूनतम कोण θ","v.tha":"चाप सेकंड में θ","v.ok":"1″ दूर युग्म तारा",
  "reg.ms":"मुख्य अनुक्रम","reg.g":"दानव तारे","reg.sg":"महादानव","reg.wd":"श्वेत वामन",
  "end.rd":"खरबों वर्ष लाल वामन, फिर श्वेत वामन","end.wd":"लाल दानव → ग्रहीय नीहारिका → श्वेत वामन","end.ns":"लाल महादानव → अधिनवतारा → न्यूट्रॉन तारा","end.bh":"लाल महादानव → अधिनवतारा → कृष्ण विवर",
  "st.neb":"नीहारिका","st.ms":"मुख्य अनुक्रम","st.g":"लाल दानव","st.sg":"लाल महादानव","st.pn":"ग्रहीय नीहारिका","st.wd":"श्वेत वामन","st.sn":"अधिनवतारा","st.ns":"न्यूट्रॉन तारा","st.bh":"कृष्ण विवर",
  "res.yes":"विभेदित: दो तारे","res.no":"विभेदित नहीं: एक धब्बा",
  "hr1":"{R} सौर त्रिज्या और {T} K वाले तारे की L = R² × (T ÷ 5772)⁴ = सूर्य की {L} गुना: वर्ग {cl}, क्षेत्र {reg}।",
  "hr2":"ताप दोगुना करने पर L 2⁴ = 16 गुना; त्रिज्या दोगुनी करने पर 4 गुना। बड़े ठंडे तारे (दानव) छोटे गर्म तारों से अधिक चमक सकते हैं।",
  "dist1":"{d} पारसेक ({ly} प्रकाश वर्ष) दूर तारे का लंबन {par}″ है। आभासी कांतिमान m = {m} से निरपेक्ष कांतिमान M = {M}।",
  "dist2":"निरपेक्ष कांतिमान बताता है कि 10 पारसेक से तारा कितना चमकीला दिखता। छोटा (या ऋणात्मक) कांतिमान अधिक चमक; 5 कांतिमान = 100 गुना।",
  "evo1":"{Ms} सौर द्रव्यमान का तारा लगभग {life} वर्ष मुख्य अनुक्रम पर रहता है, फिर: {end}।",
  "evo2":"बड़े तारे अपना हाइड्रोजन बहुत तेज़ी से जलाते हैं, इसलिए उनकी आयु बहुत कम होती है। लगभग 8 सौर द्रव्यमान से ऊपर क्रोड अधिनवतारा में ढहता है।",
  "res1":"{D} m द्वारक λ = {b} पर लगभग {tha}″ दूर तारों को अलग कर सकता है; 1″ दूर युग्म तारे के लिए: {ok}।",
  "res2":"बड़े द्वारक और छोटी तरंगदैर्घ्य से विभेदन सुधरता है। बारीक विवरण के लिए रेडियो डिश विशाल होनी चाहिए या महाद्वीपों में जुड़ी हों।",
  "ask.hr":"पूछिए: दो तारों का ताप समान है पर एक 100 गुना अधिक ज्योतिर्मय है। उनकी त्रिज्याओं की तुलना कैसी है?",
  "ask.dist":"पूछिए: लंबन केवल निकट तारों के लिए क्यों काम करता है? न्यूनतम मापे जा सकने वाले कोण को क्या सीमित करता है?",
  "ask.evo":"पूछिए: सूर्य कभी अधिनवतारा क्यों नहीं बनेगा?",
  "ask.res":"पूछिए: पेशेवर वेधशालाएँ दूरबीनें पहाड़ों पर या अंतरिक्ष में क्यों रखती हैं?",
  "x.sun":"सूर्य मुख्य अनुक्रम का एक सामान्य G तारा है, 10 अरब वर्ष की आयु में से लगभग 4.6 अरब वर्ष बीत चुके हैं।",
  "x.betel":"मृगशिरा का आर्द्रा ठंडा (लगभग 3600 K) है पर सूर्य से सैकड़ों गुना चौड़ा, इसलिए लगभग 1 लाख गुना ज्योतिर्मय है।",
  "x.sirius":"रात का सबसे चमकीला तारा लुब्धक आंशिक रूप से इसलिए चमकीला दिखता है कि वह निकट है: केवल 2.64 पारसेक (8.6 प्रकाश वर्ष)।",
  "x.massive":"भारी तारे भारी तत्व बनाते हैं और अधिनवतारा में बिखेरते हैं: आपके रक्त का लोहा ऐसे ही तारे में बना।",
  "x.scope":"0.2 m की विद्यालय दूरबीन निकट युग्म तारों को अलग दिखाती है जिन्हें आँख (पुतली लगभग 7 mm) एक बिंदु देखती है।",
  "x.radio":"चीन की फ़ास्ट और भारत की जी-एम-आर-टी जैसी रेडियो दूरबीनें हाइड्रोजन की 21 cm रेखा देखती हैं; लंबी तरंगदैर्घ्य के लिए बहुत बड़ी डिश चाहिए।",
  "hub":"और दूर, दूरियाँ अभिरक्त विस्थापन से मिलती हैं: v = cz और हबल नियम d = v ÷ H₀ (H₀ ≈ 70 km/s प्रति मेगापारसेक)।",
  "q1hr":"बोर्ड पर: एक तारे की त्रिज्या {R} सौर त्रिज्या और पृष्ठ ताप {T} K है। सूर्य की तुलना में उसकी ज्योति ज्ञात कीजिए। (T☉ = 5772 K)",
  "q1dist":"बोर्ड पर: एक तारे का लंबन {p}″ और आभासी कांतिमान {m} है। उसकी दूरी और निरपेक्ष कांतिमान ज्ञात कीजिए।",
  "q1evo":"बोर्ड पर: {Ms} सौर द्रव्यमान वाले तारे की मुख्य अनुक्रम आयु का अनुमान लगाइए और बताइए उसका अंत कैसे होगा। (सूर्य: 10¹⁰ वर्ष)",
  "q1res":"बोर्ड पर: {D} m द्वारक की दूरबीन {b} पर कितना न्यूनतम कोण विभेदित कर सकती है? क्या वह 1″ दूर युग्म तारे को अलग कर सकती है?",
  "q2":"एक तारे का लंबन {p}″ है। वह पारसेक और प्रकाश वर्ष में कितनी दूर है?",
  "q3":"{m} आभासी कांतिमान का तारा {d} पारसेक दूर है। उसका निरपेक्ष कांतिमान ज्ञात कीजिए।",
  "q4":"एक तारा सूर्य से {L} गुना ज्योतिर्मय है और उसका पृष्ठ ताप {T} K है। उसकी त्रिज्या सूर्य की कितनी गुना है? (T☉ = 5772 K)",
  "q5":"{l} nm प्रकाश के लिए {D} m द्वारक चाप सेकंड में कितना न्यूनतम कोण विभेदित कर सकता है?",
  "q6":"एक आकाशगंगा की वर्णक्रमीय रेखाओं का अभिरक्त विस्थापन z = {z} है। उसका दूर जाने का वेग और दूरी ज्ञात कीजिए। (H₀ = 70 km/s प्रति मेगापारसेक)",
  "s.end":"{Ms} सौर द्रव्यमान → 8 और 25 सौर द्रव्यमान की सीमाओं से तुलना",
  "c.temp":"ताप (गर्म ← → ठंडा)","c.sun":"सूर्य","c.bright":"अधिक चमकीला","c.faint":"अधिक धुंधला","c.limits":"अंत के लिए द्रव्यमान सीमाएँ","c.sep":"1″ दूर युग्म तारा",
  "c.shr":"बड़ा या गर्म → अधिक ज्योतिर्मय","c.sdist":"लंबन से दूरी; दूरी से m का M","c.sevo":"द्रव्यमान तय करता है तारा कितना जिएगा और कैसे मरेगा","c.sres":"बड़ा द्वारक, छोटी तरंगदैर्घ्य → बारीक विवरण"
 },
 te:{
   "sw.tril":"{n} × 10¹²","sw.bil":"{n} × 10⁹","sw.mil":"{n} × 10⁶","sw.aStar":"ఒక నక్షత్రం","sw.betel":"ఆరుద్ర (బీటల్‌జ్యూస్)","sw.sirius":"సిరియస్","sw.massive":"ఒక భారీ నక్షత్రం","sw.sunRef":"సూర్యుడే మన కొలబద్ద: సూర్యుని వ్యాసార్ధాన్ని 1గా లెక్కిస్తాం, దాని ఉపరితలం 5,772 K (కెల్విన్: పరమ శూన్యం నుండి లెక్కించే డిగ్రీలు).","sw.wide":"{who} సూర్యుని కంటే {R} రెట్లు వెడల్పు, దాని ఉపరితలం {T} K (కెల్విన్: పరమ శూన్యం నుండి డిగ్రీలు; సూర్యుడు 5,772 K).","sw.wide1":"{who} సూర్యుడంత వెడల్పు, దాని ఉపరితలం {T} K (కెల్విన్: పరమ శూన్యం నుండి డిగ్రీలు; సూర్యుడు 5,772 K).","sw.lum":"నక్షత్రం విడుదల చేసే శక్తి (<b>దీప్తి</b>) దాని ఉపరితల వైశాల్యంతో పెరుగుతుంది, ఉష్ణోగ్రతతో చాలా వేగంగా పెరుగుతుంది: రెండింతలు వేడి అంటే 16 రెట్లు శక్తి.","sw.comp":"సూర్యునితో పోలిస్తే: {R} × {R} × ({T} ÷ 5,772)⁴ = సూర్యుని శక్తికి <b>{L}</b> రెట్లు (⁴ అంటే ఆ సంఖ్యను దానితోనే 4 సార్లు గుణించడం).","sw.cls":"కాబట్టి అది తరగతి {cl} (O అత్యంత వేడి, నీలం; M అత్యంత చల్లని, ఎరుపు), హెచ్-ఆర్ పటంలో <b>{reg}</b> భాగంలో ఉంటుంది; ఈ పటం నక్షత్ర శక్తిని ఉష్ణోగ్రతకు ఎదురుగా చూపిస్తుంది.","sw.sunWarn":"సూర్యుని వైపు ఎప్పుడూ నేరుగా చూడకండి: కళ్ళు పోవచ్చు.","sw.tryHr":"ప్రయత్నించండి: ఉష్ణోగ్రత T రెట్టింపు చేసి, నక్షత్రం 16 రెట్లు శక్తితో హెచ్-ఆర్ పటంలో పైకి ఎగరడం చూడండి.","sw.dist":"{who} {d} పార్సెక్‌ల దూరంలో ఉంది (1 పార్సెక్ = 3.26 కాంతి సంవత్సరాలు; కాంతి ఒక సంవత్సరంలో ప్రయాణించే దూరమే కాంతి సంవత్సరం): {ly} కాంతి సంవత్సరాలు.","sw.dist1":"{who} {d} పార్సెక్ దూరంలో ఉంది (1 పార్సెక్ = 3.26 కాంతి సంవత్సరాలు; కాంతి ఒక సంవత్సరంలో ప్రయాణించే దూరమే కాంతి సంవత్సరం): {ly} కాంతి సంవత్సరాలు.","sw.par":"భూమి సూర్యుని చుట్టూ తిరిగేటప్పుడు, దగ్గరి నక్షత్రం దూరపు నక్షత్రాల ముందు కొంచెం జరిగినట్టు కనిపిస్తుంది: <b>దృక్‌విక్షేపం</b>. ఎంత దగ్గరైతే అంత ఎక్కువ జరుగుతుంది. ప్రకాశాన్ని <b>ప్రకాశ పరిమాణాల్లో</b> లెక్కిస్తారు: చిన్న సంఖ్య అంటే ఎక్కువ ప్రకాశం.","sw.parEq":"దృక్‌విక్షేపం = 1 ÷ {d} {eq} <b>{p}″</b> (ఆర్క్ సెకను: ఒక డిగ్రీలో 3,600వ భాగం).","sw.mag":"దాని దృశ్య ప్రకాశ పరిమాణం {m}. ప్రామాణిక 10 పార్సెక్‌ల దూరానికి తెస్తే అది {m} − 5 × {b} {eq} <b>{M}</b> అవుతుంది. ({lg} అనేది అది 10 పార్సెక్‌ల కంటే ఎన్ని “పది రెట్లు” దూరంలో ఉందో లెక్కిస్తుంది; ఒక్కొక్కటి 5 ప్రకాశ పరిమాణాలు కలుపుతుంది.)","sw.magNeg":"దాని దృశ్య ప్రకాశ పరిమాణం {m}. ప్రామాణిక 10 పార్సెక్‌ల దూరానికి తెస్తే అది {m} − 5 × {b} {eq} <b>{M}</b> అవుతుంది. ({lg} అనేది అది 10 పార్సెక్‌ల కంటే ఎన్ని “పది రెట్లు” దూరంలో ఉందో లెక్కిస్తుంది, అది దగ్గరగా ఉంది కాబట్టి రుణం; ఒక్కొక్కటి 5 ప్రకాశ పరిమాణాలు కలుపుతుంది.)","sw.tryDist":"ప్రయత్నించండి: నక్షత్రాన్ని ఇంకా దూరం జరిపి, దాని దృక్‌విక్షేపం తగ్గడం చూడండి.","sw.born":"{who} సూర్యుని ద్రవ్యరాశికి {Ms} రెట్ల ద్రవ్యరాశితో పుడుతుంది.","sw.fuse":"నక్షత్రాలు హైడ్రోజన్‌ను హీలియంగా సంలీనం చేసి ప్రకాశిస్తాయి. భారీ నక్షత్రాలు దాన్ని <b>చాలా వేగంగా</b> మండిస్తాయి, అందుకే తక్కువ కాలం జీవిస్తాయి; అవి ఎలా అంతమవుతాయో వాటి ద్రవ్యరాశే నిర్ణయిస్తుంది.","sw.life":"జీవితకాలం ≈ 1,000 కోట్ల సంవత్సరాలు ÷ ({Ms} × {Ms} × √{Ms}) ≈ <b>{life} సంవత్సరాలు</b> (√ అంటే వర్గమూలం).","sw.then":"తర్వాత: <b>{end}</b>. (0.5 సూర్యుల కంటే తక్కువ: ఎర్ర మరుగుజ్జు; 8 కంటే తక్కువ: శ్వేత మరుగుజ్జు; 25 కంటే తక్కువ: న్యూట్రాన్ నక్షత్రం; అంతకు మించి: కృష్ణ బిలం.)","sw.tryMass":"ప్రయత్నించండి: ద్రవ్యరాశిని 8 కంటే తగ్గించి, ముగింపు సూపర్‌నోవా నుండి శ్వేత మరుగుజ్జుగా మారడం చూడండి.","sw.whoDish":"ఒక రేడియో డిష్","sw.whoSchool":"ఒక పాఠశాల దూరదర్శిని","sw.whoScope":"ఒక దూరదర్శిని","sw.band0":"ఆకుపచ్చ కాంతి","sw.band1":"పరారుణ కాంతి","sw.band2":"సూక్ష్మ తరంగాలు","sw.band3":"రేడియో తరంగాలు","sw.scope":"{D} m వెడల్పు ఉన్న {who}, {band} (తరంగదైర్ఘ్యం {bw}) ఉపయోగించి, 1″ దూరంలో ఉన్న రెండు నక్షత్రాల జంట నక్షత్రాన్ని వేరుగా చూడటానికి ప్రయత్నిస్తుంది (″, ఆర్క్ సెకను: ఒక డిగ్రీలో 3,600వ భాగం).","sw.waves":"తరంగాలు ఏ రంధ్రం గుండా వెళ్ళినా కొంచెం విస్తరిస్తాయి, అందుకే ప్రతి నక్షత్రం ఒక చిన్న మసక మచ్చలా కనిపిస్తుంది. <b>వెడల్పైన</b> దూరదర్శిని, <b>పొట్టి</b> తరంగాలు చిన్న మచ్చలను, సూక్ష్మ వివరాలను ఇస్తాయి.","sw.ang":"కనిష్ఠ కోణం = 1.22 × తరంగదైర్ఘ్యం ÷ వెడల్పు = 1.22 × {bw} ÷ {D} m, తర్వాత ఆర్క్ సెకన్లలోకి మార్చడానికి × 206,265: <b>{th}″</b>.","sw.angSci":"కనిష్ఠ కోణం = 1.22 × తరంగదైర్ఘ్యం ÷ వెడల్పు = 1.22 × {bw} ÷ {D} m, తర్వాత ఆర్క్ సెకన్లలోకి మార్చడానికి × 206,265: <b>{th}″</b> (10 పైన చిన్న సంఖ్య అంటే: దశాంశ బిందువును అన్ని స్థానాలు జరపాలి).","sw.two":"అది 1″ కంటే చిన్నది, కాబట్టి మీకు <b>రెండు నక్షత్రాలు</b> కనిపిస్తాయి.","sw.one":"అది 1″ కంటే పెద్దది, కాబట్టి రెండు నక్షత్రాలు మసకబారి <b>ఒకటిగా</b> కనిపిస్తాయి.","sw.scopeWarn":"దూరదర్శినిని ఎప్పుడూ సూర్యుని వైపు తిప్పకండి: క్షణంలో కళ్ళు పోవచ్చు.","sw.tryScope":"ప్రయత్నించండి: ద్వారం D పెంచి, రెండు నక్షత్రాలు వేరయ్యే వరకు మచ్చ చిన్నదవడం చూడండి.",
  "name":"నక్షత్ర భౌతికశాస్త్రం: దీప్తి, ప్రకాశ పరిమాణాలు, దృక్‌విక్షేపం, హెచ్-ఆర్ పటం, దూరదర్శినులు",
  "fsub":"దీప్తి L = 4πR²σT⁴ (L☉ = 3.83 × 10²⁶ W); దూరం d (పార్సెక్) = 1 ÷ దృక్‌విక్షేపం p (″), 1 పార్సెక్ = 3.26 కాంతి సంవత్సరాలు; ప్రకాశ పరిమాణాలు m − M = 5 log₁₀(d ÷ 10), 5 పరిమాణాలు = ప్రకాశం ×100; ప్రధాన శ్రేణి జీవితకాలం ≈ 10¹⁰ × M⁻²·⁵ సంవత్సరాలు; విభేదనం θ ≈ 1.22λ ÷ D",
  "idea":"నక్షత్రం విడుదల చేసే శక్తి (దీప్తి) దాని పరిమాణం, ఉపరితల ఉష్ణోగ్రతపై ఆధారపడుతుంది: L = 4πR²σT⁴. దీప్తిని ఉష్ణోగ్రతకు వ్యతిరేకంగా గీస్తే హెచ్-ఆర్ పటం వస్తుంది; చాలా నక్షత్రాలు ప్రధాన శ్రేణిలో ఉంటాయి. ఖగోళ శాస్త్రవేత్తలు దృక్‌విక్షేపంతో దూరాలు కనుగొంటారు, పరమ ప్రకాశ పరిమాణంతో నిజ ప్రకాశాన్ని పోలుస్తారు, ద్రవ్యరాశి నుండి నక్షత్ర భవిష్యత్తు చదువుతారు, సూక్ష్మ వివరాలకు పెద్ద దూరదర్శినులు కావాలి.",
  "u.rad":"రేడియన్","u.mpc":"మెగాపార్సెక్",
  "p.md":"ఏమి చూపాలి","p.R":"వ్యాసార్ధం R","p.T":"ఉపరితల ఉష్ణోగ్రత T","p.d":"దూరం d","p.m":"దృశ్య ప్రకాశ పరిమాణం m","p.Ms":"నక్షత్ర ద్రవ్యరాశి M","p.D":"ద్వారం D","p.band":"తరంగదైర్ఘ్యం λ",
  "ex.sun":"☀️ హెచ్-ఆర్ పటంపై సూర్యుడు","ex.betel":"🔴 ఆరుద్ర (బీటల్‌జ్యూస్), ఎర్ర మహాదిగ్గజం","ex.sirius":"✨ సిరియస్: దృక్‌విక్షేపం, ప్రకాశ పరిమాణాలు","ex.massive":"💥 భారీ నక్షత్రం జీవితం, మరణం","ex.scope":"🔭 పాఠశాల దూరదర్శిని: జంట నక్షత్రాన్ని వేరు చేయడం","ex.radio":"📡 రేడియో డిష్: 21 cm వద్ద విభేదనం",
  "mode.hr":"దీప్తి, హెచ్-ఆర్ పటం","mode.dist":"దృక్‌విక్షేపం, ప్రకాశ పరిమాణాలు","mode.evo":"నక్షత్ర పరిణామం","mode.res":"దూరదర్శిని విభేదనం",
  "v.L":"దీప్తి (సూర్యుడు = 1)","v.Lw":"వాట్లలో దీప్తి","v.cl":"వర్ణపట తరగతి","v.reg":"హెచ్-ఆర్ పటంలో ప్రాంతం","v.ly":"కాంతి సంవత్సరాల్లో దూరం","v.par":"దృక్‌విక్షేప కోణం p","v.M":"పరమ ప్రకాశ పరిమాణం M","v.life":"ప్రధాన శ్రేణి జీవితకాలం (సంవత్సరాలు)","v.end":"జీవిత ముగింపు","v.th":"కనిష్ఠ కోణం θ","v.tha":"ఆర్క్ సెకన్లలో θ","v.ok":"1″ దూరపు జంట నక్షత్రం",
  "reg.ms":"ప్రధాన శ్రేణి","reg.g":"దిగ్గజాలు","reg.sg":"మహాదిగ్గజాలు","reg.wd":"శ్వేత మరుగుజ్జులు",
  "end.rd":"లక్షల కోట్ల సంవత్సరాలు ఎర్ర మరుగుజ్జు, తర్వాత శ్వేత మరుగుజ్జు","end.wd":"ఎర్ర దిగ్గజం → గ్రహ నీహారిక → శ్వేత మరుగుజ్జు","end.ns":"ఎర్ర మహాదిగ్గజం → సూపర్‌నోవా → న్యూట్రాన్ నక్షత్రం","end.bh":"ఎర్ర మహాదిగ్గజం → సూపర్‌నోవా → కృష్ణ బిలం",
  "st.neb":"నీహారిక","st.ms":"ప్రధాన శ్రేణి","st.g":"ఎర్ర దిగ్గజం","st.sg":"ఎర్ర మహాదిగ్గజం","st.pn":"గ్రహ నీహారిక","st.wd":"శ్వేత మరుగుజ్జు","st.sn":"సూపర్‌నోవా","st.ns":"న్యూట్రాన్ నక్షత్రం","st.bh":"కృష్ణ బిలం",
  "res.yes":"విభేదించింది: రెండు నక్షత్రాలు","res.no":"విభేదించలేదు: ఒకే మసక",
  "hr1":"{R} సౌర వ్యాసార్ధాలు, {T} K గల నక్షత్రానికి L = R² × (T ÷ 5772)⁴ = సూర్యుని దీప్తికి {L} రెట్లు: తరగతి {cl}, ప్రాంతం {reg}.",
  "hr2":"ఉష్ణోగ్రత రెట్టింపైతే L 2⁴ = 16 రెట్లు; వ్యాసార్ధం రెట్టింపైతే 4 రెట్లు. పెద్ద చల్లని నక్షత్రాలు (దిగ్గజాలు) చిన్న వేడి నక్షత్రాల కంటే ఎక్కువ ప్రకాశించగలవు.",
  "dist1":"{d} పార్సెక్ ({ly} కాంతి సంవత్సరాలు) దూరంలోని నక్షత్రం దృక్‌విక్షేపం {par}″. దృశ్య ప్రకాశ పరిమాణం m = {m} నుండి పరమ ప్రకాశ పరిమాణం M = {M}.",
  "dist2":"పరమ ప్రకాశ పరిమాణం అంటే 10 పార్సెక్ నుండి నక్షత్రం ఎంత ప్రకాశంగా కనిపిస్తుందో. చిన్న (లేదా రుణ) పరిమాణం అంటే ఎక్కువ ప్రకాశం; 5 పరిమాణాలు = 100 రెట్లు.",
  "evo1":"{Ms} సౌర ద్రవ్యరాశుల నక్షత్రం సుమారు {life} సంవత్సరాలు ప్రధాన శ్రేణిలో ఉంటుంది, తర్వాత: {end}.",
  "evo2":"పెద్ద నక్షత్రాలు హైడ్రోజన్‌ను చాలా వేగంగా మండిస్తాయి, కాబట్టి చాలా తక్కువ కాలం జీవిస్తాయి. సుమారు 8 సౌర ద్రవ్యరాశులు దాటితే కేంద్రం సూపర్‌నోవాగా కూలుతుంది.",
  "res1":"{D} m ద్వారం λ = {b} వద్ద సుమారు {tha}″ దూరంలోని నక్షత్రాలను వేరు చేయగలదు; 1″ దూరపు జంట నక్షత్రానికి: {ok}.",
  "res2":"పెద్ద ద్వారం, చిన్న తరంగదైర్ఘ్యంతో విభేదనం మెరుగవుతుంది. సూక్ష్మ వివరాలకు రేడియో డిష్‌లు భారీగా ఉండాలి లేదా ఖండాల మధ్య కలపాలి.",
  "ask.hr":"అడగండి: రెండు నక్షత్రాల ఉష్ణోగ్రత ఒకటే కానీ ఒకటి 100 రెట్లు ఎక్కువ దీప్తి గలది. వాటి వ్యాసార్ధాలు ఎలా పోలతాయి?",
  "ask.dist":"అడగండి: దృక్‌విక్షేపం దగ్గరి నక్షత్రాలకే ఎందుకు పనిచేస్తుంది? కొలవగల కనిష్ఠ కోణాన్ని ఏది పరిమితం చేస్తుంది?",
  "ask.evo":"అడగండి: సూర్యుడు ఎప్పటికీ సూపర్‌నోవా ఎందుకు కాడు?",
  "ask.res":"అడగండి: వృత్తిపరమైన వేధశాలలు దూరదర్శినులను పర్వతాలపై లేదా అంతరిక్షంలో ఎందుకు ఉంచుతాయి?",
  "x.sun":"సూర్యుడు ప్రధాన శ్రేణిలోని మామూలు G నక్షత్రం, 1000 కోట్ల సంవత్సరాల జీవితంలో సుమారు 460 కోట్ల సంవత్సరాలు గడిచాయి.",
  "x.betel":"ఓరియన్‌లోని ఆరుద్ర చల్లనిది (సుమారు 3600 K) కానీ సూర్యుని కంటే వందల రెట్లు వెడల్పు, కాబట్టి సుమారు 1 లక్ష రెట్లు ఎక్కువ దీప్తి.",
  "x.sirius":"రాత్రి ఆకాశంలో అత్యంత ప్రకాశవంతమైన సిరియస్ పాక్షికంగా దగ్గరగా ఉండటం వల్లే ప్రకాశంగా ఉంది: కేవలం 2.64 పార్సెక్ (8.6 కాంతి సంవత్సరాలు).",
  "x.massive":"భారీ నక్షత్రాలు బరువైన మూలకాలను తయారు చేసి సూపర్‌నోవాల్లో వెదజల్లుతాయి: మీ రక్తంలోని ఇనుము అలాంటి నక్షత్రంలోనే తయారైంది.",
  "x.scope":"0.2 m పాఠశాల దూరదర్శిని కన్ను (కనుపాప సుమారు 7 mm) ఒకే బిందువుగా చూసే దగ్గరి జంట నక్షత్రాలను వేరు చేస్తుంది.",
  "x.radio":"చైనాలోని ఫాస్ట్, భారత్‌లోని జీ-ఎం-ఆర్-టీ వంటి రేడియో దూరదర్శినులు హైడ్రోజన్ 21 cm రేఖను చూస్తాయి; పొడవైన తరంగదైర్ఘ్యాలకు చాలా పెద్ద డిష్‌లు కావాలి.",
  "hub":"ఇంకా దూరంగా, దూరాలు అరుణ విస్థాపనం నుండి వస్తాయి: v = cz, హబుల్ నియమం d = v ÷ H₀ (H₀ ≈ 70 km/s ప్రతి మెగాపార్సెక్).",
  "q1hr":"బోర్డుపై: ఒక నక్షత్రం వ్యాసార్ధం {R} సౌర వ్యాసార్ధాలు, ఉపరితల ఉష్ణోగ్రత {T} K. సూర్యునితో పోలిస్తే దాని దీప్తి కనుగొనండి. (T☉ = 5772 K)",
  "q1dist":"బోర్డుపై: ఒక నక్షత్రం దృక్‌విక్షేపం {p}″, దృశ్య ప్రకాశ పరిమాణం {m}. దాని దూరం, పరమ ప్రకాశ పరిమాణం కనుగొనండి.",
  "q1evo":"బోర్డుపై: {Ms} సౌర ద్రవ్యరాశుల నక్షత్రం ప్రధాన శ్రేణి జీవితకాలం అంచనా వేసి అది ఎలా ముగుస్తుందో చెప్పండి. (సూర్యుడు: 10¹⁰ సంవత్సరాలు)",
  "q1res":"బోర్డుపై: {D} m ద్వారం గల దూరదర్శిని {b} వద్ద విభేదించగల కనిష్ఠ కోణం ఎంత? అది 1″ దూరపు జంట నక్షత్రాన్ని వేరు చేయగలదా?",
  "q2":"ఒక నక్షత్రం దృక్‌విక్షేపం {p}″. అది పార్సెక్‌లలో, కాంతి సంవత్సరాల్లో ఎంత దూరం?",
  "q3":"{m} దృశ్య ప్రకాశ పరిమాణం గల నక్షత్రం {d} పార్సెక్ దూరంలో ఉంది. దాని పరమ ప్రకాశ పరిమాణం కనుగొనండి.",
  "q4":"ఒక నక్షత్రం సూర్యుని కంటే {L} రెట్లు దీప్తి గలది, ఉపరితల ఉష్ణోగ్రత {T} K. దాని వ్యాసార్ధం సూర్యునికి ఎన్ని రెట్లు? (T☉ = 5772 K)",
  "q5":"{l} nm కాంతికి {D} m ద్వారం విభేదించగల కనిష్ఠ కోణం ఆర్క్ సెకన్లలో కనుగొనండి.",
  "q6":"ఒక గెలాక్సీ వర్ణపట రేఖల అరుణ విస్థాపనం z = {z}. దాని దూరమయ్యే వేగం, దూరం కనుగొనండి. (H₀ = 70 km/s ప్రతి మెగాపార్సెక్)",
  "s.end":"{Ms} సౌర ద్రవ్యరాశులు → 8, 25 సౌర ద్రవ్యరాశుల హద్దులతో పోల్చండి",
  "c.temp":"ఉష్ణోగ్రత (వేడి ← → చల్లని)","c.sun":"సూర్యుడు","c.bright":"ఎక్కువ ప్రకాశం","c.faint":"తక్కువ ప్రకాశం","c.limits":"ముగింపుకు ద్రవ్యరాశి హద్దులు","c.sep":"1″ దూరపు జంట నక్షత్రం",
  "c.shr":"పెద్దది లేదా వేడిది → ఎక్కువ దీప్తి","c.sdist":"దృక్‌విక్షేపం దూరాన్ని ఇస్తుంది; దూరం m ను M గా మారుస్తుంది","c.sevo":"నక్షత్రం ఎంత కాలం జీవిస్తుందో, ఎలా మరణిస్తుందో ద్రవ్యరాశి నిర్ణయిస్తుంది","c.sres":"పెద్ద ద్వారం, చిన్న తరంగదైర్ఘ్యం → సూక్ష్మ వివరాలు"
 },
 ta:{
   "sw.tril":"{n} × 10¹²","sw.bil":"{n} × 10⁹","sw.mil":"{n} × 10⁶","sw.aStar":"ஒரு விண்மீன்","sw.betel":"திருவாதிரை (பீட்டல்ஜியூஸ்)","sw.sirius":"சிரியஸ்","sw.massive":"பெரும் நிறை கொண்ட ஒரு விண்மீன்","sw.sunRef":"சூரியனே நமது அளவுகோல்: அதன் ஆரம் 1 எனக் கொள்ளப்படுகிறது, அதன் புறப்பரப்பு 5,772 K (கெல்வின்: தனிச் சுழியிலிருந்து எண்ணப்படும் பாகைகள்).","sw.wide":"{who} சூரியனைவிட {R} மடங்கு அகலமானது, அதன் புறப்பரப்பு {T} K (கெல்வின்: தனிச் சுழியிலிருந்து பாகைகள்; சூரியன் 5,772 K).","sw.wide1":"{who} சூரியன் அளவே அகலமானது, அதன் புறப்பரப்பு {T} K (கெல்வின்: தனிச் சுழியிலிருந்து பாகைகள்; சூரியன் 5,772 K).","sw.lum":"ஒரு விண்மீன் வெளியிடும் திறன் (<b>ஒளிர்திறன்</b>) அதன் புறப்பரப்பின் பரப்பளவுடன் வளர்கிறது, வெப்பநிலையுடன் மிக வேகமாக வளர்கிறது: இரு மடங்கு வெப்பம் என்றால் 16 மடங்கு திறன்.","sw.comp":"சூரியனுடன் ஒப்பிட: {R} × {R} × ({T} ÷ 5,772)⁴ = சூரியனின் திறனைப் போல <b>{L}</b> மடங்கு (⁴ என்றால் அந்த எண்ணை அதனாலேயே 4 முறை பெருக்குதல்).","sw.cls":"எனவே அது {cl} வகை (O மிக வெப்பமானது, நீலம்; M மிகக் குளிர்ந்தது, சிவப்பு), எச்-ஆர் வரைபடத்தில் <b>{reg}</b> பகுதியில் உள்ளது; இந்த வரைபடம் விண்மீன் திறனை வெப்பநிலைக்கு எதிராகக் காட்டுகிறது.","sw.sunWarn":"சூரியனை ஒருபோதும் நேராகப் பார்க்காதீர்கள்: கண் பார்வை போய்விடும்.","sw.tryHr":"முயன்று பாருங்கள்: வெப்பநிலை T ஐ இரட்டிப்பாக்கி, விண்மீன் 16 மடங்கு திறனுடன் எச்-ஆர் வரைபடத்தில் மேலே தாவுவதைப் பாருங்கள்.","sw.dist":"{who} {d} பார்செக் தொலைவில் உள்ளது (1 பார்செக் = 3.26 ஒளியாண்டுகள்; ஒளி ஓர் ஆண்டில் செல்லும் தொலைவே ஒளியாண்டு): {ly} ஒளியாண்டுகள்.","sw.dist1":"{who} {d} பார்செக் தொலைவில் உள்ளது (1 பார்செக் = 3.26 ஒளியாண்டுகள்; ஒளி ஓர் ஆண்டில் செல்லும் தொலைவே ஒளியாண்டு): {ly} ஒளியாண்டுகள்.","sw.par":"பூமி சூரியனைச் சுற்றும்போது, அருகிலுள்ள விண்மீன் தொலைவிலுள்ளவற்றுக்கு எதிராகச் சற்று நகர்வது போலத் தெரிகிறது: <b>இடமாறு தோற்றம்</b>. அருகில் இருந்தால் நகர்வு பெரியது. ஒளிர்வு <b>ஒளிர்வெண்களில்</b> எண்ணப்படுகிறது: சிறிய எண் என்றால் அதிக ஒளிர்வு.","sw.parEq":"இடமாறு தோற்றம் = 1 ÷ {d} {eq} <b>{p}″</b> (வில் வினாடி: ஒரு பாகையின் 3,600 இல் ஒரு பங்கு).","sw.mag":"அதன் தோற்ற ஒளிர்வெண் {m}. நிலையான 10 பார்செக் தொலைவுக்குக் கொண்டுசென்றால் அது {m} − 5 × {b} {eq} <b>{M}</b> ஆகும். ({lg} என்பது அது 10 பார்செக்கைவிட எத்தனை “பத்து மடங்கு” தொலைவில் உள்ளது என்பதை எண்ணுகிறது; ஒவ்வொன்றும் 5 ஒளிர்வெண் சேர்க்கிறது.)","sw.magNeg":"அதன் தோற்ற ஒளிர்வெண் {m}. நிலையான 10 பார்செக் தொலைவுக்குக் கொண்டுசென்றால் அது {m} − 5 × {b} {eq} <b>{M}</b> ஆகும். ({lg} என்பது அது 10 பார்செக்கைவிட எத்தனை “பத்து மடங்கு” தொலைவில் உள்ளது என்பதை எண்ணுகிறது, அது அருகில் இருப்பதால் கழித்தல் குறி; ஒவ்வொன்றும் 5 ஒளிர்வெண் சேர்க்கிறது.)","sw.tryDist":"முயன்று பாருங்கள்: விண்மீனை இன்னும் தொலைவுக்கு நகர்த்தி, அதன் இடமாறு தோற்றம் சுருங்குவதைப் பாருங்கள்.","sw.born":"{who} சூரியனின் நிறையைப் போல {Ms} மடங்கு நிறையுடன் பிறக்கிறது.","sw.fuse":"விண்மீன்கள் ஹைட்ரஜனை ஹீலியமாக இணைத்து ஒளிர்கின்றன. கனமான விண்மீன்கள் அதை <b>மிக வேகமாக</b> எரிக்கின்றன, அதனால் குறைந்த காலமே வாழ்கின்றன; அவை எப்படி முடிகின்றன என்பதை அவற்றின் நிறையே தீர்மானிக்கிறது.","sw.life":"வாழ்நாள் ≈ 1,000 கோடி ஆண்டுகள் ÷ ({Ms} × {Ms} × √{Ms}) ≈ <b>{life} ஆண்டுகள்</b> (√ என்றால் வர்க்கமூலம்).","sw.then":"பிறகு: <b>{end}</b>. (0.5 சூரியனுக்குக் கீழ்: சிவப்புக் குறுமீன்; 8 க்குக் கீழ்: வெண் குறுமீன்; 25 க்குக் கீழ்: நியூட்ரான் விண்மீன்; அதற்கு மேல்: கருந்துளை.)","sw.tryMass":"முயன்று பாருங்கள்: நிறையை 8 க்குக் கீழே குறைத்து, முடிவு சூப்பர்நோவாவிலிருந்து வெண் குறுமீனாக மாறுவதைப் பாருங்கள்.","sw.whoDish":"ஒரு ரேடியோ தட்டு","sw.whoSchool":"ஒரு பள்ளித் தொலைநோக்கி","sw.whoScope":"ஒரு தொலைநோக்கி","sw.band0":"பச்சை ஒளி","sw.band1":"அகச்சிவப்பு ஒளி","sw.band2":"நுண்ணலைகள்","sw.band3":"ரேடியோ அலைகள்","sw.scope":"{D} m அகலமுள்ள {who}, {band} (அலைநீளம் {bw}) கொண்டு, 1″ இடைவெளியில் உள்ள இரு விண்மீன்கள் கொண்ட இரட்டை விண்மீனைப் பிரித்துப் பார்க்க முயல்கிறது (″, வில் வினாடி: ஒரு பாகையின் 3,600 இல் ஒரு பங்கு).","sw.waves":"அலைகள் எந்தத் துளை வழியாகச் சென்றாலும் சற்றுப் பரவுகின்றன, அதனால் ஒவ்வொரு விண்மீனும் ஒரு சிறிய மங்கலான புள்ளியாகத் தெரிகிறது. <b>அகலமான</b> தொலைநோக்கியும் <b>குட்டையான</b> அலைகளும் சிறிய புள்ளிகளையும் நுண்விவரத்தையும் தருகின்றன.","sw.ang":"மிகச் சிறிய கோணம் = 1.22 × அலைநீளம் ÷ அகலம் = 1.22 × {bw} ÷ {D} m, பிறகு வில் வினாடியாக மாற்ற × 206,265: <b>{th}″</b>.","sw.angSci":"மிகச் சிறிய கோணம் = 1.22 × அலைநீளம் ÷ அகலம் = 1.22 × {bw} ÷ {D} m, பிறகு வில் வினாடியாக மாற்ற × 206,265: <b>{th}″</b> (10 இன் மேல் உள்ள சிறிய எண் என்றால்: தசமப் புள்ளியை அத்தனை இடங்கள் நகர்த்துங்கள்).","sw.two":"அது 1″ ஐவிடச் சிறியது, எனவே உங்களுக்கு <b>இரண்டு விண்மீன்கள்</b> தெரிகின்றன.","sw.one":"அது 1″ ஐவிடப் பெரியது, எனவே இரு விண்மீன்களும் மங்கி <b>ஒன்றாக</b>த் தெரிகின்றன.","sw.scopeWarn":"தொலைநோக்கியை ஒருபோதும் சூரியனை நோக்கித் திருப்பாதீர்கள்: உடனே கண் பார்வை போய்விடும்.","sw.tryScope":"முயன்று பாருங்கள்: துளை விட்டம் D ஐப் பெரிதாக்கி, இரு விண்மீன்களும் பிரியும் வரை புள்ளி சுருங்குவதைப் பாருங்கள்.",
  "name":"விண்மீன் இயற்பியல்: ஒளிர்திறன், ஒளிர்வெண், இடமாறு தோற்றம், எச்-ஆர் வரைபடம், தொலைநோக்கிகள்",
  "fsub":"ஒளிர்திறன் L = 4πR²σT⁴ (L☉ = 3.83 × 10²⁶ W); தொலைவு d (பார்செக்) = 1 ÷ இடமாறு கோணம் p (″), 1 பார்செக் = 3.26 ஒளியாண்டு; ஒளிர்வெண் m − M = 5 log₁₀(d ÷ 10), 5 ஒளிர்வெண் = ஒளிர்வு ×100; முதன்மைத் தொடர் ஆயுள் ≈ 10¹⁰ × M⁻²·⁵ ஆண்டு; பிரிதிறன் θ ≈ 1.22λ ÷ D",
  "idea":"ஒரு விண்மீன் வெளியிடும் திறன் (ஒளிர்திறன்) அதன் அளவையும் புறப்பரப்பு வெப்பநிலையையும் பொறுத்தது: L = 4πR²σT⁴. ஒளிர்திறனை வெப்பநிலைக்கு எதிராக வரைந்தால் எச்-ஆர் வரைபடம் கிடைக்கிறது; பெரும்பாலான விண்மீன்கள் முதன்மைத் தொடரில் உள்ளன. வானியலாளர்கள் இடமாறு தோற்றத்தால் தொலைவைக் காண்கின்றனர், தனி ஒளிர்வெண்ணால் உண்மை ஒளிர்வை ஒப்பிடுகின்றனர், நிறையைக் கொண்டு எதிர்காலத்தைக் கணிக்கின்றனர்; நுண்விவரத்துக்குப் பெரிய தொலைநோக்கிகள் தேவை.",
  "u.rad":"ரேடியன்","u.mpc":"மெகாபார்செக்",
  "p.md":"எதைக் காட்ட","p.R":"ஆரம் R","p.T":"புறப்பரப்பு வெப்பநிலை T","p.d":"தொலைவு d","p.m":"தோற்ற ஒளிர்வெண் m","p.Ms":"விண்மீன் நிறை M","p.D":"துளை விட்டம் D","p.band":"அலைநீளம் λ",
  "ex.sun":"☀️ எச்-ஆர் வரைபடத்தில் சூரியன்","ex.betel":"🔴 திருவாதிரை (பீட்டல்ஜியூஸ்), சிவப்பு மீப்பெரு விண்மீன்","ex.sirius":"✨ சிரியஸ்: இடமாறு தோற்றமும் ஒளிர்வெண்ணும்","ex.massive":"💥 பெரும் நிறை விண்மீனின் வாழ்வும் முடிவும்","ex.scope":"🔭 பள்ளித் தொலைநோக்கி: இரட்டை விண்மீனைப் பிரித்தல்","ex.radio":"📡 ரேடியோ தட்டு: 21 cm இல் பிரிதிறன்",
  "mode.hr":"ஒளிர்திறனும் எச்-ஆர் வரைபடமும்","mode.dist":"இடமாறு தோற்றமும் ஒளிர்வெண்ணும்","mode.evo":"விண்மீன் பரிணாமம்","mode.res":"தொலைநோக்கிப் பிரிதிறன்",
  "v.L":"ஒளிர்திறன் (சூரியன் = 1)","v.Lw":"வாட்டில் ஒளிர்திறன்","v.cl":"நிறமாலை வகுப்பு","v.reg":"எச்-ஆர் வரைபடப் பகுதி","v.ly":"ஒளியாண்டில் தொலைவு","v.par":"இடமாறு கோணம் p","v.M":"தனி ஒளிர்வெண் M","v.life":"முதன்மைத் தொடர் ஆயுள் (ஆண்டு)","v.end":"வாழ்வின் முடிவு","v.th":"மிகச் சிறிய கோணம் θ","v.tha":"வில் வினாடியில் θ","v.ok":"1″ இடைவெளி இரட்டை விண்மீன்",
  "reg.ms":"முதன்மைத் தொடர்","reg.g":"பெரு விண்மீன்கள்","reg.sg":"மீப்பெரு விண்மீன்கள்","reg.wd":"வெண் குறுமீன்கள்",
  "end.rd":"டிரில்லியன் ஆண்டுகள் சிவப்புக் குறுமீன், பின் வெண் குறுமீன்","end.wd":"சிவப்புப் பெருமீன் → கோள் நெபுலா → வெண் குறுமீன்","end.ns":"சிவப்பு மீப்பெருமீன் → சூப்பர்நோவா → நியூட்ரான் விண்மீன்","end.bh":"சிவப்பு மீப்பெருமீன் → சூப்பர்நோவா → கருந்துளை",
  "st.neb":"நெபுலா","st.ms":"முதன்மைத் தொடர்","st.g":"சிவப்புப் பெருமீன்","st.sg":"சிவப்பு மீப்பெருமீன்","st.pn":"கோள் நெபுலா","st.wd":"வெண் குறுமீன்","st.sn":"சூப்பர்நோவா","st.ns":"நியூட்ரான் விண்மீன்","st.bh":"கருந்துளை",
  "res.yes":"பிரிகிறது: இரண்டு விண்மீன்கள்","res.no":"பிரியவில்லை: ஒரே மங்கல்",
  "hr1":"{R} சூரிய ஆரம், {T} K உள்ள விண்மீனுக்கு L = R² × (T ÷ 5772)⁴ = சூரியனின் {L} மடங்கு: வகுப்பு {cl}, பகுதி {reg}.",
  "hr2":"வெப்பநிலை இருமடங்கானால் L 2⁴ = 16 மடங்கு; ஆரம் இருமடங்கானால் 4 மடங்கு. பெரிய குளிர் விண்மீன்கள் (பெருமீன்கள்) சிறிய வெப்ப விண்மீன்களை விட அதிகம் ஒளிரலாம்.",
  "dist1":"{d} பார்செக் ({ly} ஒளியாண்டு) தொலைவிலுள்ள விண்மீனின் இடமாறு கோணம் {par}″. தோற்ற ஒளிர்வெண் m = {m} இலிருந்து தனி ஒளிர்வெண் M = {M}.",
  "dist2":"தனி ஒளிர்வெண் என்பது 10 பார்செக்கிலிருந்து விண்மீன் எவ்வளவு ஒளிர்வாகத் தெரியும் என்பது. சிறிய (அல்லது எதிர்) மதிப்பு அதிக ஒளிர்வு; 5 ஒளிர்வெண் = 100 மடங்கு.",
  "evo1":"{Ms} சூரிய நிறை விண்மீன் சுமார் {life} ஆண்டுகள் முதன்மைத் தொடரில் இருக்கும், பின்: {end}.",
  "evo2":"பெரிய விண்மீன்கள் ஹைட்ரஜனை மிக வேகமாக எரிக்கின்றன; எனவே மிகக் குறைந்த காலம் வாழ்கின்றன. சுமார் 8 சூரிய நிறைக்கு மேல் உட்கரு சூப்பர்நோவாவில் சரிகிறது.",
  "res1":"{D} m துளை λ = {b} இல் சுமார் {tha}″ இடைவெளி விண்மீன்களைப் பிரிக்கும்; 1″ இடைவெளி இரட்டை விண்மீனுக்கு: {ok}.",
  "res2":"பெரிய துளையும் குறுகிய அலைநீளமும் பிரிதிறனை மேம்படுத்தும். நுண்விவரத்துக்கு ரேடியோ தட்டுகள் மிகப் பெரியதாகவோ கண்டங்களுக்கிடையே இணைக்கப்பட்டதாகவோ இருக்க வேண்டும்.",
  "ask.hr":"கேளுங்கள்: இரண்டு விண்மீன்களின் வெப்பநிலை ஒன்றே, ஆனால் ஒன்று 100 மடங்கு ஒளிர்திறன் கொண்டது. அவற்றின் ஆரங்கள் எப்படி ஒப்பிடும்?",
  "ask.dist":"கேளுங்கள்: இடமாறு தோற்றம் ஏன் அருகிலுள்ள விண்மீன்களுக்கு மட்டுமே பயன்படும்? அளக்கக்கூடிய சிறிய கோணத்தை எது வரம்புபடுத்துகிறது?",
  "ask.evo":"கேளுங்கள்: சூரியன் ஏன் ஒருபோதும் சூப்பர்நோவா ஆகாது?",
  "ask.res":"கேளுங்கள்: தொழில்முறை வானாய்வகங்கள் தொலைநோக்கிகளை ஏன் மலைகளிலோ விண்வெளியிலோ வைக்கின்றன?",
  "x.sun":"சூரியன் முதன்மைத் தொடரிலுள்ள சாதாரண G விண்மீன்; 1000 கோடி ஆண்டு ஆயுளில் சுமார் 460 கோடி ஆண்டுகள் கடந்துவிட்டன.",
  "x.betel":"ஓரியனிலுள்ள திருவாதிரை குளிர்ந்தது (சுமார் 3600 K) ஆனால் சூரியனை விட நூற்றுக்கணக்கான மடங்கு அகலம்; எனவே சுமார் 1 லட்சம் மடங்கு ஒளிர்திறன்.",
  "x.sirius":"இரவு வானின் மிகப் பிரகாசமான சிரியஸ் ஓரளவு அருகில் இருப்பதால்தான் பிரகாசமாகத் தெரிகிறது: வெறும் 2.64 பார்செக் (8.6 ஒளியாண்டு).",
  "x.massive":"பெரும் நிறை விண்மீன்கள் கனமான தனிமங்களை உருவாக்கிச் சூப்பர்நோவாவில் சிதறடிக்கின்றன: உங்கள் இரத்தத்திலுள்ள இரும்பு அப்படிப்பட்ட விண்மீனில் உருவானது.",
  "x.scope":"0.2 m பள்ளித் தொலைநோக்கி, கண் (கண்மணி சுமார் 7 mm) ஒரே புள்ளியாகக் காணும் அருகருகே உள்ள இரட்டை விண்மீன்களைப் பிரிக்கிறது.",
  "x.radio":"சீனாவின் ஃபாஸ்ட், இந்தியாவின் ஜி-எம்-ஆர்-டி போன்ற ரேடியோ தொலைநோக்கிகள் ஹைட்ரஜனின் 21 cm கோட்டைக் காண்கின்றன; நீண்ட அலைநீளங்களுக்கு மிகப் பெரிய தட்டுகள் தேவை.",
  "hub":"இன்னும் தொலைவில், தொலைவுகள் செம்பெயர்ச்சியிலிருந்து: v = cz, ஹபிள் விதி d = v ÷ H₀ (H₀ ≈ 70 km/s ஒரு மெகாபார்செக்குக்கு).",
  "q1hr":"பலகையில்: ஒரு விண்மீனின் ஆரம் {R} சூரிய ஆரம், புறப்பரப்பு வெப்பநிலை {T} K. சூரியனுடன் ஒப்பிட்டு அதன் ஒளிர்திறனைக் காண்க. (T☉ = 5772 K)",
  "q1dist":"பலகையில்: ஒரு விண்மீனின் இடமாறு கோணம் {p}″, தோற்ற ஒளிர்வெண் {m}. அதன் தொலைவையும் தனி ஒளிர்வெண்ணையும் காண்க.",
  "q1evo":"பலகையில்: {Ms} சூரிய நிறை விண்மீனின் முதன்மைத் தொடர் ஆயுளை மதிப்பிட்டு, அது எப்படி முடியும் எனக் கூறுக. (சூரியன்: 10¹⁰ ஆண்டு)",
  "q1res":"பலகையில்: {D} m துளைத் தொலைநோக்கி {b} இல் பிரிக்கும் மிகச் சிறிய கோணம் என்ன? 1″ இடைவெளி இரட்டை விண்மீனைப் பிரிக்குமா?",
  "q2":"ஒரு விண்மீனின் இடமாறு கோணம் {p}″. அது பார்செக்கிலும் ஒளியாண்டிலும் எவ்வளவு தொலைவு?",
  "q3":"{m} தோற்ற ஒளிர்வெண் விண்மீன் {d} பார்செக் தொலைவில் உள்ளது. அதன் தனி ஒளிர்வெண்ணைக் காண்க.",
  "q4":"ஒரு விண்மீன் சூரியனை விட {L} மடங்கு ஒளிர்திறன் கொண்டது, புறப்பரப்பு வெப்பநிலை {T} K. அதன் ஆரம் சூரியனின் எத்தனை மடங்கு? (T☉ = 5772 K)",
  "q5":"{l} nm ஒளிக்கு {D} m துளை பிரிக்கும் மிகச் சிறிய கோணத்தை வில் வினாடியில் காண்க.",
  "q6":"ஒரு விண்மீன் திரளின் நிறமாலைக் கோடுகளின் செம்பெயர்ச்சி z = {z}. அதன் விலகும் வேகத்தையும் தொலைவையும் காண்க. (H₀ = 70 km/s ஒரு மெகாபார்செக்குக்கு)",
  "s.end":"{Ms} சூரிய நிறை → 8, 25 சூரிய நிறை வரம்புகளுடன் ஒப்பிடுக",
  "c.temp":"வெப்பநிலை (சூடு ← → குளிர்)","c.sun":"சூரியன்","c.bright":"அதிக ஒளிர்வு","c.faint":"குறைந்த ஒளிர்வு","c.limits":"முடிவுக்கான நிறை வரம்புகள்","c.sep":"1″ இடைவெளி இரட்டை விண்மீன்",
  "c.shr":"பெரியது அல்லது சூடானது → அதிக ஒளிர்திறன்","c.sdist":"இடமாறு தோற்றம் தொலைவைத் தரும்; தொலைவு m ஐ M ஆக்கும்","c.sevo":"விண்மீன் எவ்வளவு காலம் வாழும், எப்படி முடியும் என்பதை நிறை தீர்மானிக்கிறது","c.sres":"பெரிய துளை, குறுகிய அலைநீளம் → நுண்விவரம்"
 },
 kn:{
   "sw.tril":"{n} × 10¹²","sw.bil":"{n} × 10⁹","sw.mil":"{n} × 10⁶","sw.aStar":"ಒಂದು ನಕ್ಷತ್ರ","sw.betel":"ಆರಿದ್ರಾ (ಬೀಟಲ್‌ಜ್ಯೂಸ್)","sw.sirius":"ಸಿರಿಯಸ್","sw.massive":"ಒಂದು ಬೃಹತ್ ನಕ್ಷತ್ರ","sw.sunRef":"ಸೂರ್ಯನೇ ನಮ್ಮ ಅಳತೆಗೋಲು: ಅದರ ತ್ರಿಜ್ಯವನ್ನು 1 ಎಂದು ಎಣಿಸುತ್ತೇವೆ, ಅದರ ಮೇಲ್ಮೈ 5,772 K (ಕೆಲ್ವಿನ್: ಪರಮ ಶೂನ್ಯದಿಂದ ಎಣಿಸುವ ಡಿಗ್ರಿಗಳು).","sw.wide":"{who} ಸೂರ್ಯನಿಗಿಂತ {R} ಪಟ್ಟು ಅಗಲ, ಅದರ ಮೇಲ್ಮೈ {T} K (ಕೆಲ್ವಿನ್: ಪರಮ ಶೂನ್ಯದಿಂದ ಡಿಗ್ರಿಗಳು; ಸೂರ್ಯ 5,772 K).","sw.wide1":"{who} ಸೂರ್ಯನಷ್ಟೇ ಅಗಲ, ಅದರ ಮೇಲ್ಮೈ {T} K (ಕೆಲ್ವಿನ್: ಪರಮ ಶೂನ್ಯದಿಂದ ಡಿಗ್ರಿಗಳು; ಸೂರ್ಯ 5,772 K).","sw.lum":"ನಕ್ಷತ್ರ ಹೊರಸೂಸುವ ಶಕ್ತಿ (<b>ದೀಪ್ತಿ</b>) ಅದರ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣದೊಂದಿಗೆ ಹೆಚ್ಚುತ್ತದೆ, ತಾಪದೊಂದಿಗೆ ಬಹಳ ವೇಗವಾಗಿ ಹೆಚ್ಚುತ್ತದೆ: ಎರಡು ಪಟ್ಟು ಬಿಸಿ ಎಂದರೆ 16 ಪಟ್ಟು ಶಕ್ತಿ.","sw.comp":"ಸೂರ್ಯನೊಂದಿಗೆ ಹೋಲಿಸಿದರೆ: {R} × {R} × ({T} ÷ 5,772)⁴ = ಸೂರ್ಯನ ಶಕ್ತಿಯ <b>{L}</b> ಪಟ್ಟು (⁴ ಎಂದರೆ ಆ ಸಂಖ್ಯೆಯನ್ನು ಅದರಿಂದಲೇ 4 ಬಾರಿ ಗುಣಿಸುವುದು).","sw.cls":"ಆದ್ದರಿಂದ ಅದು ವರ್ಗ {cl} (O ಅತಿ ಬಿಸಿ ಮತ್ತು ನೀಲಿ, M ಅತಿ ತಂಪು ಮತ್ತು ಕೆಂಪು), ಎಚ್-ಆರ್ ರೇಖಾಚಿತ್ರದಲ್ಲಿ <b>{reg}</b> ವಿಭಾಗದಲ್ಲಿದೆ; ಈ ರೇಖಾಚಿತ್ರ ನಕ್ಷತ್ರದ ಶಕ್ತಿಯನ್ನು ತಾಪದ ವಿರುದ್ಧ ತೋರಿಸುತ್ತದೆ.","sw.sunWarn":"ಸೂರ್ಯನನ್ನು ಎಂದಿಗೂ ನೇರವಾಗಿ ನೋಡಬೇಡಿ: ಕಣ್ಣು ಕುರುಡಾಗಬಹುದು.","sw.tryHr":"ಪ್ರಯತ್ನಿಸಿ: ತಾಪ T ಯನ್ನು ಎರಡು ಪಟ್ಟು ಮಾಡಿ, ನಕ್ಷತ್ರ 16 ಪಟ್ಟು ಶಕ್ತಿಯೊಂದಿಗೆ ಎಚ್-ಆರ್ ರೇಖಾಚಿತ್ರದಲ್ಲಿ ಮೇಲೆ ಜಿಗಿಯುವುದನ್ನು ನೋಡಿ.","sw.dist":"{who} {d} ಪಾರ್ಸೆಕ್ ದೂರದಲ್ಲಿದೆ (1 ಪಾರ್ಸೆಕ್ = 3.26 ಬೆಳಕಿನ ವರ್ಷಗಳು; ಬೆಳಕು ಒಂದು ವರ್ಷದಲ್ಲಿ ಸಾಗುವ ದೂರವೇ ಬೆಳಕಿನ ವರ್ಷ): {ly} ಬೆಳಕಿನ ವರ್ಷಗಳು.","sw.dist1":"{who} {d} ಪಾರ್ಸೆಕ್ ದೂರದಲ್ಲಿದೆ (1 ಪಾರ್ಸೆಕ್ = 3.26 ಬೆಳಕಿನ ವರ್ಷಗಳು; ಬೆಳಕು ಒಂದು ವರ್ಷದಲ್ಲಿ ಸಾಗುವ ದೂರವೇ ಬೆಳಕಿನ ವರ್ಷ): {ly} ಬೆಳಕಿನ ವರ್ಷಗಳು.","sw.par":"ಭೂಮಿ ಸೂರ್ಯನನ್ನು ಸುತ್ತುವಾಗ, ಹತ್ತಿರದ ನಕ್ಷತ್ರ ದೂರದವುಗಳ ಎದುರು ಸ್ವಲ್ಪ ಸರಿದಂತೆ ಕಾಣುತ್ತದೆ: <b>ದೃಗ್ಭೇದ</b>. ಹತ್ತಿರವಾದಷ್ಟು ಸರಿತ ದೊಡ್ಡದು. ಹೊಳಪನ್ನು <b>ಕಾಂತಿಮಾನಗಳಲ್ಲಿ</b> ಎಣಿಸುತ್ತಾರೆ: ಚಿಕ್ಕ ಸಂಖ್ಯೆ ಎಂದರೆ ಹೆಚ್ಚು ಹೊಳಪು.","sw.parEq":"ದೃಗ್ಭೇದ = 1 ÷ {d} {eq} <b>{p}″</b> (ಕಂಸ ಸೆಕೆಂಡ್: ಒಂದು ಡಿಗ್ರಿಯ 3,600ನೇ ಭಾಗ).","sw.mag":"ಅದರ ತೋರಿಕೆಯ ಕಾಂತಿಮಾನ {m}. ಪ್ರಮಾಣಿತ 10 ಪಾರ್ಸೆಕ್ ದೂರಕ್ಕೆ ತಂದರೆ ಅದು {m} − 5 × {b} {eq} <b>{M}</b> ಆಗುತ್ತದೆ. ({lg} ಎಂಬುದು ಅದು 10 ಪಾರ್ಸೆಕ್‌ಗಿಂತ ಎಷ್ಟು “ಹತ್ತು ಪಟ್ಟು” ದೂರದಲ್ಲಿದೆ ಎಂದು ಎಣಿಸುತ್ತದೆ; ಪ್ರತಿಯೊಂದೂ 5 ಕಾಂತಿಮಾನ ಸೇರಿಸುತ್ತದೆ.)","sw.magNeg":"ಅದರ ತೋರಿಕೆಯ ಕಾಂತಿಮಾನ {m}. ಪ್ರಮಾಣಿತ 10 ಪಾರ್ಸೆಕ್ ದೂರಕ್ಕೆ ತಂದರೆ ಅದು {m} − 5 × {b} {eq} <b>{M}</b> ಆಗುತ್ತದೆ. ({lg} ಎಂಬುದು ಅದು 10 ಪಾರ್ಸೆಕ್‌ಗಿಂತ ಎಷ್ಟು “ಹತ್ತು ಪಟ್ಟು” ದೂರದಲ್ಲಿದೆ ಎಂದು ಎಣಿಸುತ್ತದೆ, ಅದು ಹತ್ತಿರವಿರುವುದರಿಂದ ಋಣ ಚಿಹ್ನೆ; ಪ್ರತಿಯೊಂದೂ 5 ಕಾಂತಿಮಾನ ಸೇರಿಸುತ್ತದೆ.)","sw.tryDist":"ಪ್ರಯತ್ನಿಸಿ: ನಕ್ಷತ್ರವನ್ನು ಇನ್ನೂ ದೂರಕ್ಕೆ ಸರಿಸಿ, ಅದರ ದೃಗ್ಭೇದ ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ.","sw.born":"{who} ಸೂರ್ಯನ ದ್ರವ್ಯರಾಶಿಯ {Ms} ಪಟ್ಟು ದ್ರವ್ಯರಾಶಿಯೊಂದಿಗೆ ಹುಟ್ಟುತ್ತದೆ.","sw.fuse":"ನಕ್ಷತ್ರಗಳು ಹೈಡ್ರೋಜನ್ ಅನ್ನು ಹೀಲಿಯಂ ಆಗಿ ಸಂಲಯಿಸಿ ಹೊಳೆಯುತ್ತವೆ. ಭಾರವಾದ ನಕ್ಷತ್ರಗಳು ಅದನ್ನು <b>ಬಹಳ ವೇಗವಾಗಿ</b> ಉರಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಕಡಿಮೆ ಕಾಲ ಬದುಕುತ್ತವೆ; ಅವು ಹೇಗೆ ಕೊನೆಗೊಳ್ಳುತ್ತವೆ ಎಂಬುದನ್ನು ಅವುಗಳ ದ್ರವ್ಯರಾಶಿಯೇ ನಿರ್ಧರಿಸುತ್ತದೆ.","sw.life":"ಜೀವಿತಾವಧಿ ≈ 1,000 ಕೋಟಿ ವರ್ಷಗಳು ÷ ({Ms} × {Ms} × √{Ms}) ≈ <b>{life} ವರ್ಷಗಳು</b> (√ ಎಂದರೆ ವರ್ಗಮೂಲ).","sw.then":"ನಂತರ: <b>{end}</b>. (0.5 ಸೂರ್ಯರಿಗಿಂತ ಕಡಿಮೆ: ಕೆಂಪು ಕುಬ್ಜ; 8 ಕ್ಕಿಂತ ಕಡಿಮೆ: ಬಿಳಿ ಕುಬ್ಜ; 25 ಕ್ಕಿಂತ ಕಡಿಮೆ: ನ್ಯೂಟ್ರಾನ್ ನಕ್ಷತ್ರ; ಅದಕ್ಕಿಂತ ಮೇಲೆ: ಕಪ್ಪು ರಂಧ್ರ.)","sw.tryMass":"ಪ್ರಯತ್ನಿಸಿ: ದ್ರವ್ಯರಾಶಿಯನ್ನು 8 ಕ್ಕಿಂತ ಕಡಿಮೆ ಮಾಡಿ, ಅಂತ್ಯ ಸೂಪರ್‌ನೋವಾದಿಂದ ಬಿಳಿ ಕುಬ್ಜವಾಗಿ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.whoDish":"ಒಂದು ರೇಡಿಯೊ ತಟ್ಟೆ","sw.whoSchool":"ಒಂದು ಶಾಲಾ ದೂರದರ್ಶಕ","sw.whoScope":"ಒಂದು ದೂರದರ್ಶಕ","sw.band0":"ಹಸಿರು ಬೆಳಕು","sw.band1":"ಅವಗೆಂಪು ಬೆಳಕು","sw.band2":"ಸೂಕ್ಷ್ಮ ತರಂಗಗಳು","sw.band3":"ರೇಡಿಯೊ ತರಂಗಗಳು","sw.scope":"{D} m ಅಗಲದ {who}, {band} (ತರಂಗಾಂತರ {bw}) ಬಳಸಿ, 1″ ಅಂತರದಲ್ಲಿರುವ ಎರಡು ನಕ್ಷತ್ರಗಳ ಜೋಡಿ ನಕ್ಷತ್ರವನ್ನು ಬೇರ್ಪಡಿಸಿ ನೋಡಲು ಪ್ರಯತ್ನಿಸುತ್ತದೆ (″, ಕಂಸ ಸೆಕೆಂಡ್: ಒಂದು ಡಿಗ್ರಿಯ 3,600ನೇ ಭಾಗ).","sw.waves":"ತರಂಗಗಳು ಯಾವುದೇ ರಂಧ್ರದ ಮೂಲಕ ಹಾದುಹೋಗುವಾಗ ಸ್ವಲ್ಪ ಹರಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ನಕ್ಷತ್ರವೂ ಒಂದು ಚಿಕ್ಕ ಮಸುಕು ಚುಕ್ಕೆಯಂತೆ ಕಾಣುತ್ತದೆ. <b>ಅಗಲವಾದ</b> ದೂರದರ್ಶಕ ಮತ್ತು <b>ಚಿಕ್ಕ</b> ತರಂಗಗಳು ಚಿಕ್ಕ ಚುಕ್ಕೆಗಳನ್ನು ಮತ್ತು ಸೂಕ್ಷ್ಮ ವಿವರವನ್ನು ನೀಡುತ್ತವೆ.","sw.ang":"ಕನಿಷ್ಠ ಕೋನ = 1.22 × ತರಂಗಾಂತರ ÷ ಅಗಲ = 1.22 × {bw} ÷ {D} m, ನಂತರ ಕಂಸ ಸೆಕೆಂಡ್‌ಗಳಿಗೆ ಬದಲಿಸಲು × 206,265: <b>{th}″</b>.","sw.angSci":"ಕನಿಷ್ಠ ಕೋನ = 1.22 × ತರಂಗಾಂತರ ÷ ಅಗಲ = 1.22 × {bw} ÷ {D} m, ನಂತರ ಕಂಸ ಸೆಕೆಂಡ್‌ಗಳಿಗೆ ಬದಲಿಸಲು × 206,265: <b>{th}″</b> (10 ರ ಮೇಲಿನ ಚಿಕ್ಕ ಸಂಖ್ಯೆ ಎಂದರೆ: ದಶಮಾಂಶ ಬಿಂದುವನ್ನು ಅಷ್ಟು ಸ್ಥಾನ ಸರಿಸಿ).","sw.two":"ಅದು 1″ ಗಿಂತ ಚಿಕ್ಕದು, ಆದ್ದರಿಂದ ನಿಮಗೆ <b>ಎರಡು ನಕ್ಷತ್ರಗಳು</b> ಕಾಣುತ್ತವೆ.","sw.one":"ಅದು 1″ ಗಿಂತ ದೊಡ್ಡದು, ಆದ್ದರಿಂದ ಎರಡೂ ನಕ್ಷತ್ರಗಳು ಮಸುಕಾಗಿ <b>ಒಂದಾಗಿ</b> ಕಾಣುತ್ತವೆ.","sw.scopeWarn":"ದೂರದರ್ಶಕವನ್ನು ಎಂದಿಗೂ ಸೂರ್ಯನತ್ತ ತಿರುಗಿಸಬೇಡಿ: ತಕ್ಷಣ ಕಣ್ಣು ಕುರುಡಾಗಬಹುದು.","sw.tryScope":"ಪ್ರಯತ್ನಿಸಿ: ದ್ವಾರ D ಯನ್ನು ದೊಡ್ಡದಾಗಿಸಿ, ಎರಡೂ ನಕ್ಷತ್ರಗಳು ಬೇರ್ಪಡುವವರೆಗೆ ಚುಕ್ಕೆ ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ನಕ್ಷತ್ರ ಭೌತಶಾಸ್ತ್ರ: ದೀಪ್ತಿ, ಕಾಂತಿಮಾನ, ದೃಗ್ಭೇದ, ಎಚ್-ಆರ್ ರೇಖಾಚಿತ್ರ ಮತ್ತು ದೂರದರ್ಶಕಗಳು",
  "fsub":"ದೀಪ್ತಿ L = 4πR²σT⁴ (L☉ = 3.83 × 10²⁶ W); ದೂರ d (ಪಾರ್ಸೆಕ್) = 1 ÷ ದೃಗ್ಭೇದ p (″), 1 ಪಾರ್ಸೆಕ್ = 3.26 ಬೆಳಕಿನ ವರ್ಷ; ಕಾಂತಿಮಾನ m − M = 5 log₁₀(d ÷ 10), 5 ಕಾಂತಿಮಾನ = ಹೊಳಪು ×100; ಮುಖ್ಯ ಸರಣಿ ಆಯುಷ್ಯ ≈ 10¹⁰ × M⁻²·⁵ ವರ್ಷ; ವಿಭೇದನ θ ≈ 1.22λ ÷ D",
  "idea":"ನಕ್ಷತ್ರ ಹೊರಸೂಸುವ ಶಕ್ತಿ (ದೀಪ್ತಿ) ಅದರ ಗಾತ್ರ ಮತ್ತು ಮೇಲ್ಮೈ ತಾಪವನ್ನು ಅವಲಂಬಿಸುತ್ತದೆ: L = 4πR²σT⁴. ದೀಪ್ತಿಯನ್ನು ತಾಪದ ವಿರುದ್ಧ ಚಿತ್ರಿಸಿದರೆ ಎಚ್-ಆರ್ ರೇಖಾಚಿತ್ರ; ಹೆಚ್ಚಿನ ನಕ್ಷತ್ರಗಳು ಮುಖ್ಯ ಸರಣಿಯಲ್ಲಿವೆ. ಖಗೋಳಜ್ಞರು ದೃಗ್ಭೇದದಿಂದ ದೂರ ಕಂಡುಹಿಡಿಯುತ್ತಾರೆ, ನಿರಪೇಕ್ಷ ಕಾಂತಿಮಾನದಿಂದ ನಿಜ ಹೊಳಪು ಹೋಲಿಸುತ್ತಾರೆ, ದ್ರವ್ಯರಾಶಿಯಿಂದ ಭವಿಷ್ಯ ಓದುತ್ತಾರೆ; ಸೂಕ್ಷ್ಮ ವಿವರಕ್ಕೆ ದೊಡ್ಡ ದೂರದರ್ಶಕಗಳು ಬೇಕು.",
  "u.rad":"ರೇಡಿಯನ್","u.mpc":"ಮೆಗಾಪಾರ್ಸೆಕ್",
  "p.md":"ಏನು ತೋರಿಸಬೇಕು","p.R":"ತ್ರಿಜ್ಯ R","p.T":"ಮೇಲ್ಮೈ ತಾಪ T","p.d":"ದೂರ d","p.m":"ತೋರಿಕೆಯ ಕಾಂತಿಮಾನ m","p.Ms":"ನಕ್ಷತ್ರದ ದ್ರವ್ಯರಾಶಿ M","p.D":"ದ್ವಾರ D","p.band":"ತರಂಗಾಂತರ λ",
  "ex.sun":"☀️ ಎಚ್-ಆರ್ ರೇಖಾಚಿತ್ರದಲ್ಲಿ ಸೂರ್ಯ","ex.betel":"🔴 ಆರಿದ್ರಾ (ಬೀಟಲ್‌ಜ್ಯೂಸ್), ಕೆಂಪು ಮಹಾದೈತ್ಯ","ex.sirius":"✨ ಸಿರಿಯಸ್: ದೃಗ್ಭೇದ ಮತ್ತು ಕಾಂತಿಮಾನ","ex.massive":"💥 ಬೃಹತ್ ನಕ್ಷತ್ರದ ಜೀವನ ಮತ್ತು ಸಾವು","ex.scope":"🔭 ಶಾಲಾ ದೂರದರ್ಶಕ: ಜೋಡಿ ನಕ್ಷತ್ರ ಬೇರ್ಪಡಿಸುವುದು","ex.radio":"📡 ರೇಡಿಯೊ ತಟ್ಟೆ: 21 cm ನಲ್ಲಿ ವಿಭೇದನ",
  "mode.hr":"ದೀಪ್ತಿ ಮತ್ತು ಎಚ್-ಆರ್ ರೇಖಾಚಿತ್ರ","mode.dist":"ದೃಗ್ಭೇದ ಮತ್ತು ಕಾಂತಿಮಾನ","mode.evo":"ನಕ್ಷತ್ರ ವಿಕಾಸ","mode.res":"ದೂರದರ್ಶಕ ವಿಭೇದನ",
  "v.L":"ದೀಪ್ತಿ (ಸೂರ್ಯ = 1)","v.Lw":"ವಾಟ್‌ಗಳಲ್ಲಿ ದೀಪ್ತಿ","v.cl":"ರೋಹಿತ ವರ್ಗ","v.reg":"ಎಚ್-ಆರ್ ರೇಖಾಚಿತ್ರದ ಭಾಗ","v.ly":"ಬೆಳಕಿನ ವರ್ಷಗಳಲ್ಲಿ ದೂರ","v.par":"ದೃಗ್ಭೇದ ಕೋನ p","v.M":"ನಿರಪೇಕ್ಷ ಕಾಂತಿಮಾನ M","v.life":"ಮುಖ್ಯ ಸರಣಿ ಆಯುಷ್ಯ (ವರ್ಷ)","v.end":"ಜೀವನದ ಅಂತ್ಯ","v.th":"ಕನಿಷ್ಠ ಕೋನ θ","v.tha":"ಕಂಸ ಸೆಕೆಂಡ್‌ಗಳಲ್ಲಿ θ","v.ok":"1″ ಅಂತರದ ಜೋಡಿ ನಕ್ಷತ್ರ",
  "reg.ms":"ಮುಖ್ಯ ಸರಣಿ","reg.g":"ದೈತ್ಯಗಳು","reg.sg":"ಮಹಾದೈತ್ಯಗಳು","reg.wd":"ಬಿಳಿ ಕುಬ್ಜಗಳು",
  "end.rd":"ಲಕ್ಷ ಕೋಟಿ ವರ್ಷ ಕೆಂಪು ಕುಬ್ಜ, ನಂತರ ಬಿಳಿ ಕುಬ್ಜ","end.wd":"ಕೆಂಪು ದೈತ್ಯ → ಗ್ರಹೀಯ ನೀಹಾರಿಕೆ → ಬಿಳಿ ಕುಬ್ಜ","end.ns":"ಕೆಂಪು ಮಹಾದೈತ್ಯ → ಸೂಪರ್‌ನೋವಾ → ನ್ಯೂಟ್ರಾನ್ ನಕ್ಷತ್ರ","end.bh":"ಕೆಂಪು ಮಹಾದೈತ್ಯ → ಸೂಪರ್‌ನೋವಾ → ಕಪ್ಪು ರಂಧ್ರ",
  "st.neb":"ನೀಹಾರಿಕೆ","st.ms":"ಮುಖ್ಯ ಸರಣಿ","st.g":"ಕೆಂಪು ದೈತ್ಯ","st.sg":"ಕೆಂಪು ಮಹಾದೈತ್ಯ","st.pn":"ಗ್ರಹೀಯ ನೀಹಾರಿಕೆ","st.wd":"ಬಿಳಿ ಕುಬ್ಜ","st.sn":"ಸೂಪರ್‌ನೋವಾ","st.ns":"ನ್ಯೂಟ್ರಾನ್ ನಕ್ಷತ್ರ","st.bh":"ಕಪ್ಪು ರಂಧ್ರ",
  "res.yes":"ವಿಭೇದಿತ: ಎರಡು ನಕ್ಷತ್ರಗಳು","res.no":"ವಿಭೇದಿತವಲ್ಲ: ಒಂದೇ ಮಸುಕು",
  "hr1":"{R} ಸೌರ ತ್ರಿಜ್ಯ ಮತ್ತು {T} K ನ ನಕ್ಷತ್ರಕ್ಕೆ L = R² × (T ÷ 5772)⁴ = ಸೂರ್ಯನ ದೀಪ್ತಿಯ {L} ಪಟ್ಟು: ವರ್ಗ {cl}, ಭಾಗ {reg}.",
  "hr2":"ತಾಪ ದ್ವಿಗುಣವಾದರೆ L 2⁴ = 16 ಪಟ್ಟು; ತ್ರಿಜ್ಯ ದ್ವಿಗುಣವಾದರೆ 4 ಪಟ್ಟು. ದೊಡ್ಡ ತಂಪು ನಕ್ಷತ್ರಗಳು (ದೈತ್ಯಗಳು) ಚಿಕ್ಕ ಬಿಸಿ ನಕ್ಷತ್ರಗಳಿಗಿಂತ ಹೆಚ್ಚು ಹೊಳೆಯಬಹುದು.",
  "dist1":"{d} ಪಾರ್ಸೆಕ್ ({ly} ಬೆಳಕಿನ ವರ್ಷ) ದೂರದ ನಕ್ಷತ್ರದ ದೃಗ್ಭೇದ {par}″. ತೋರಿಕೆಯ ಕಾಂತಿಮಾನ m = {m} ನಿಂದ ನಿರಪೇಕ್ಷ ಕಾಂತಿಮಾನ M = {M}.",
  "dist2":"ನಿರಪೇಕ್ಷ ಕಾಂತಿಮಾನ ಎಂದರೆ 10 ಪಾರ್ಸೆಕ್‌ನಿಂದ ನಕ್ಷತ್ರ ಎಷ್ಟು ಹೊಳೆಯುತ್ತದೆ ಎಂಬುದು. ಚಿಕ್ಕ (ಅಥವಾ ಋಣ) ಕಾಂತಿಮಾನ ಹೆಚ್ಚು ಹೊಳಪು; 5 ಕಾಂತಿಮಾನ = 100 ಪಟ್ಟು.",
  "evo1":"{Ms} ಸೌರ ದ್ರವ್ಯರಾಶಿಯ ನಕ್ಷತ್ರ ಸುಮಾರು {life} ವರ್ಷ ಮುಖ್ಯ ಸರಣಿಯಲ್ಲಿರುತ್ತದೆ, ನಂತರ: {end}.",
  "evo2":"ದೊಡ್ಡ ನಕ್ಷತ್ರಗಳು ಹೈಡ್ರೋಜನ್ ಅನ್ನು ಬಹಳ ವೇಗವಾಗಿ ಉರಿಸುತ್ತವೆ; ಆದ್ದರಿಂದ ಬಹಳ ಕಡಿಮೆ ಕಾಲ ಬದುಕುತ್ತವೆ. ಸುಮಾರು 8 ಸೌರ ದ್ರವ್ಯರಾಶಿ ಮೇಲೆ ಕೇಂದ್ರ ಸೂಪರ್‌ನೋವಾದಲ್ಲಿ ಕುಸಿಯುತ್ತದೆ.",
  "res1":"{D} m ದ್ವಾರ λ = {b} ನಲ್ಲಿ ಸುಮಾರು {tha}″ ಅಂತರದ ನಕ್ಷತ್ರಗಳನ್ನು ಬೇರ್ಪಡಿಸಬಲ್ಲದು; 1″ ಅಂತರದ ಜೋಡಿ ನಕ್ಷತ್ರಕ್ಕೆ: {ok}.",
  "res2":"ದೊಡ್ಡ ದ್ವಾರ ಮತ್ತು ಚಿಕ್ಕ ತರಂಗಾಂತರದಿಂದ ವಿಭೇದನ ಸುಧಾರಿಸುತ್ತದೆ. ಸೂಕ್ಷ್ಮ ವಿವರಕ್ಕೆ ರೇಡಿಯೊ ತಟ್ಟೆಗಳು ಬೃಹತ್ ಆಗಿರಬೇಕು ಅಥವಾ ಖಂಡಗಳ ನಡುವೆ ಜೋಡಣೆಯಾಗಬೇಕು.",
  "ask.hr":"ಕೇಳಿ: ಎರಡು ನಕ್ಷತ್ರಗಳ ತಾಪ ಒಂದೇ, ಆದರೆ ಒಂದು 100 ಪಟ್ಟು ಹೆಚ್ಚು ದೀಪ್ತಿ ಹೊಂದಿದೆ. ಅವುಗಳ ತ್ರಿಜ್ಯಗಳು ಹೇಗೆ ಹೋಲುತ್ತವೆ?",
  "ask.dist":"ಕೇಳಿ: ದೃಗ್ಭೇದ ಹತ್ತಿರದ ನಕ್ಷತ್ರಗಳಿಗೆ ಮಾತ್ರ ಏಕೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ? ಅಳೆಯಬಹುದಾದ ಕನಿಷ್ಠ ಕೋನವನ್ನು ಯಾವುದು ಸೀಮಿತಗೊಳಿಸುತ್ತದೆ?",
  "ask.evo":"ಕೇಳಿ: ಸೂರ್ಯ ಎಂದಿಗೂ ಸೂಪರ್‌ನೋವಾ ಏಕೆ ಆಗುವುದಿಲ್ಲ?",
  "ask.res":"ಕೇಳಿ: ವೃತ್ತಿಪರ ವೀಕ್ಷಣಾಲಯಗಳು ದೂರದರ್ಶಕಗಳನ್ನು ಬೆಟ್ಟಗಳ ಮೇಲೆ ಅಥವಾ ಅಂತರಿಕ್ಷದಲ್ಲಿ ಏಕೆ ಇಡುತ್ತವೆ?",
  "x.sun":"ಸೂರ್ಯ ಮುಖ್ಯ ಸರಣಿಯ ಸಾಮಾನ್ಯ G ನಕ್ಷತ್ರ; 1000 ಕೋಟಿ ವರ್ಷದ ಆಯುಷ್ಯದಲ್ಲಿ ಸುಮಾರು 460 ಕೋಟಿ ವರ್ಷ ಕಳೆದಿದೆ.",
  "x.betel":"ಓರಿಯನ್‌ನ ಆರಿದ್ರಾ ತಂಪು (ಸುಮಾರು 3600 K) ಆದರೆ ಸೂರ್ಯನಿಗಿಂತ ನೂರಾರು ಪಟ್ಟು ಅಗಲ; ಆದ್ದರಿಂದ ಸುಮಾರು 1 ಲಕ್ಷ ಪಟ್ಟು ದೀಪ್ತಿ.",
  "x.sirius":"ರಾತ್ರಿ ಆಕಾಶದ ಅತಿ ಹೊಳೆಯುವ ಸಿರಿಯಸ್ ಭಾಗಶಃ ಹತ್ತಿರವಿರುವುದರಿಂದ ಹೊಳೆಯುತ್ತದೆ: ಕೇವಲ 2.64 ಪಾರ್ಸೆಕ್ (8.6 ಬೆಳಕಿನ ವರ್ಷ).",
  "x.massive":"ಬೃಹತ್ ನಕ್ಷತ್ರಗಳು ಭಾರ ಧಾತುಗಳನ್ನು ತಯಾರಿಸಿ ಸೂಪರ್‌ನೋವಾದಲ್ಲಿ ಚೆಲ್ಲುತ್ತವೆ: ನಿಮ್ಮ ರಕ್ತದ ಕಬ್ಬಿಣ ಅಂತಹ ನಕ್ಷತ್ರದಲ್ಲೇ ಆಯಿತು.",
  "x.scope":"0.2 m ಶಾಲಾ ದೂರದರ್ಶಕ, ಕಣ್ಣು (ಪಾಪೆ ಸುಮಾರು 7 mm) ಒಂದೇ ಬಿಂದುವಾಗಿ ಕಾಣುವ ಹತ್ತಿರದ ಜೋಡಿ ನಕ್ಷತ್ರಗಳನ್ನು ಬೇರ್ಪಡಿಸುತ್ತದೆ.",
  "x.radio":"ಚೀನಾದ ಫಾಸ್ಟ್ ಮತ್ತು ಭಾರತದ ಜಿ-ಎಂ-ಆರ್-ಟಿ ನಂತಹ ರೇಡಿಯೊ ದೂರದರ್ಶಕಗಳು ಹೈಡ್ರೋಜನ್‌ನ 21 cm ರೇಖೆಯನ್ನು ನೋಡುತ್ತವೆ; ಉದ್ದ ತರಂಗಾಂತರಕ್ಕೆ ಬಹಳ ದೊಡ್ಡ ತಟ್ಟೆಗಳು ಬೇಕು.",
  "hub":"ಇನ್ನೂ ದೂರದಲ್ಲಿ, ದೂರಗಳು ಕೆಂಪು ಪಲ್ಲಟದಿಂದ: v = cz ಮತ್ತು ಹಬಲ್ ನಿಯಮ d = v ÷ H₀ (H₀ ≈ 70 km/s ಪ್ರತಿ ಮೆಗಾಪಾರ್ಸೆಕ್).",
  "q1hr":"ಫಲಕದಲ್ಲಿ: ಒಂದು ನಕ್ಷತ್ರದ ತ್ರಿಜ್ಯ {R} ಸೌರ ತ್ರಿಜ್ಯ, ಮೇಲ್ಮೈ ತಾಪ {T} K. ಸೂರ್ಯನೊಂದಿಗೆ ಹೋಲಿಸಿ ಅದರ ದೀಪ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ. (T☉ = 5772 K)",
  "q1dist":"ಫಲಕದಲ್ಲಿ: ಒಂದು ನಕ್ಷತ್ರದ ದೃಗ್ಭೇದ {p}″, ತೋರಿಕೆಯ ಕಾಂತಿಮಾನ {m}. ಅದರ ದೂರ ಮತ್ತು ನಿರಪೇಕ್ಷ ಕಾಂತಿಮಾನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1evo":"ಫಲಕದಲ್ಲಿ: {Ms} ಸೌರ ದ್ರವ್ಯರಾಶಿಯ ನಕ್ಷತ್ರದ ಮುಖ್ಯ ಸರಣಿ ಆಯುಷ್ಯ ಅಂದಾಜಿಸಿ ಅದು ಹೇಗೆ ಮುಗಿಯುತ್ತದೆ ಎಂದು ಹೇಳಿ. (ಸೂರ್ಯ: 10¹⁰ ವರ್ಷ)",
  "q1res":"ಫಲಕದಲ್ಲಿ: {D} m ದ್ವಾರದ ದೂರದರ್ಶಕ {b} ನಲ್ಲಿ ವಿಭೇದಿಸಬಲ್ಲ ಕನಿಷ್ಠ ಕೋನ ಎಷ್ಟು? 1″ ಅಂತರದ ಜೋಡಿ ನಕ್ಷತ್ರವನ್ನು ಬೇರ್ಪಡಿಸಬಹುದೇ?",
  "q2":"ಒಂದು ನಕ್ಷತ್ರದ ದೃಗ್ಭೇದ {p}″. ಅದು ಪಾರ್ಸೆಕ್ ಮತ್ತು ಬೆಳಕಿನ ವರ್ಷಗಳಲ್ಲಿ ಎಷ್ಟು ದೂರ?",
  "q3":"{m} ತೋರಿಕೆಯ ಕಾಂತಿಮಾನದ ನಕ್ಷತ್ರ {d} ಪಾರ್ಸೆಕ್ ದೂರದಲ್ಲಿದೆ. ಅದರ ನಿರಪೇಕ್ಷ ಕಾಂತಿಮಾನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ನಕ್ಷತ್ರ ಸೂರ್ಯನಿಗಿಂತ {L} ಪಟ್ಟು ದೀಪ್ತಿ ಹೊಂದಿದೆ, ಮೇಲ್ಮೈ ತಾಪ {T} K. ಅದರ ತ್ರಿಜ್ಯ ಸೂರ್ಯನ ಎಷ್ಟು ಪಟ್ಟು? (T☉ = 5772 K)",
  "q5":"{l} nm ಬೆಳಕಿಗೆ {D} m ದ್ವಾರ ವಿಭೇದಿಸಬಲ್ಲ ಕನಿಷ್ಠ ಕೋನವನ್ನು ಕಂಸ ಸೆಕೆಂಡ್‌ಗಳಲ್ಲಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6":"ಒಂದು ನಕ್ಷತ್ರಪುಂಜದ ರೋಹಿತ ರೇಖೆಗಳ ಕೆಂಪು ಪಲ್ಲಟ z = {z}. ಅದರ ದೂರ ಸರಿಯುವ ವೇಗ ಮತ್ತು ದೂರ ಕಂಡುಹಿಡಿಯಿರಿ. (H₀ = 70 km/s ಪ್ರತಿ ಮೆಗಾಪಾರ್ಸೆಕ್)",
  "s.end":"{Ms} ಸೌರ ದ್ರವ್ಯರಾಶಿ → 8 ಮತ್ತು 25 ಸೌರ ದ್ರವ್ಯರಾಶಿ ಮಿತಿಗಳೊಂದಿಗೆ ಹೋಲಿಸಿ",
  "c.temp":"ತಾಪ (ಬಿಸಿ ← → ತಂಪು)","c.sun":"ಸೂರ್ಯ","c.bright":"ಹೆಚ್ಚು ಹೊಳಪು","c.faint":"ಕಡಿಮೆ ಹೊಳಪು","c.limits":"ಅಂತ್ಯಕ್ಕೆ ದ್ರವ್ಯರಾಶಿ ಮಿತಿಗಳು","c.sep":"1″ ಅಂತರದ ಜೋಡಿ ನಕ್ಷತ್ರ",
  "c.shr":"ದೊಡ್ಡದು ಅಥವಾ ಬಿಸಿ → ಹೆಚ್ಚು ದೀಪ್ತಿ","c.sdist":"ದೃಗ್ಭೇದ ದೂರ ಕೊಡುತ್ತದೆ; ದೂರ m ಅನ್ನು M ಆಗಿಸುತ್ತದೆ","c.sevo":"ನಕ್ಷತ್ರ ಎಷ್ಟು ಕಾಲ ಬದುಕುತ್ತದೆ, ಹೇಗೆ ಸಾಯುತ್ತದೆ ಎಂದು ದ್ರವ್ಯರಾಶಿ ನಿರ್ಧರಿಸುತ್ತದೆ","c.sres":"ದೊಡ್ಡ ದ್ವಾರ, ಚಿಕ್ಕ ತರಂಗಾಂತರ → ಸೂಕ್ಷ್ಮ ವಿವರ"
 }
},
kw:{
  en:{law:["stellar physics","luminosity","absolute magnitude","apparent magnitude","parallax","parsec","spectral class","main-sequence lifetime","rayleigh criterion","resolving power","angular resolution","distance modulus"],
    ex:{sun:["sun's luminosity","the sun on the hr","solar radius"],betel:["betelgeuse","red supergiant"],sirius:["sirius"],massive:["massive star","fate of a","main-sequence lifetime"],scope:["school telescope","double star","0.2 m"],radio:["radio dish","radio telescope","21 cm"]},
    stx:["luminosity","absolute magnitude","apparent magnitude","parallax","parsec","main-sequence lifetime","rayleigh criterion","resolving power","angular resolution","spectral class"],
    mhr:["luminosity","stefan-boltzmann","hr diagram"],mdist:["parallax","magnitude","parsec"],mevo:["lifetime","fate","massive star"],mres:["resolution","resolving","rayleigh","aperture","radio dish","telescope"]},
  es:{law:["física estelar","luminosidad","magnitud absoluta","magnitud aparente","paralaje","pársec","clase espectral","criterio de rayleigh","poder de resolución","resolución angular"],
    ex:{sun:["luminosidad del sol","radio solar"],betel:["betelgeuse","supergigante roja"],sirius:["sirio"],massive:["estrella masiva","secuencia principal"],scope:["telescopio escolar","estrella doble"],radio:["radiotelescopio","antena de radio","21 cm"]},
    stx:["luminosidad","magnitud absoluta","magnitud aparente","paralaje","pársec","criterio de rayleigh","poder de resolución","resolución angular"],
    mhr:["luminosidad","diagrama hr"],mdist:["paralaje","magnitud"],mevo:["estrella masiva","secuencia principal"],mres:["resolución","rayleigh","apertura","radiotelescopio","telescopio"]},
  hi:{law:["तारकीय भौतिकी","ज्योति","स्टीफ़न-बोल्ट्ज़मान","निरपेक्ष कांतिमान","आभासी कांतिमान","लंबन","पारसेक","वर्णक्रमीय वर्ग","मुख्य अनुक्रम आयु","रेले कसौटी","विभेदन क्षमता"],
    ex:{sun:["सूर्य की ज्योति","सौर त्रिज्या"],betel:["आर्द्रा","बीटलजूज़","लाल महादानव"],sirius:["लुब्धक","सिरियस"],massive:["भारी तारे","मुख्य अनुक्रम आयु"],scope:["विद्यालय दूरबीन","युग्म तारा"],radio:["रेडियो डिश","रेडियो दूरबीन"]},
    stx:["तारकीय","ज्योति","निरपेक्ष कांतिमान","आभासी कांतिमान","लंबन","पारसेक","मुख्य अनुक्रम आयु","रेले कसौटी","विभेदन क्षमता"],
    mhr:["ज्योति","स्टीफ़न"],mdist:["लंबन","कांतिमान"],mevo:["मुख्य अनुक्रम आयु","भारी तारे"],mres:["विभेदन","रेले","द्वारक","रेडियो डिश"]},
  te:{law:["నక్షత్ర భౌతిక","దీప్తి","స్టెఫాన్-బోల్ట్జ్‌మన్","పరమ ప్రకాశ పరిమాణం","దృశ్య ప్రకాశ పరిమాణం","దృక్‌విక్షేప","పార్సెక్","వర్ణపట తరగతి","ప్రధాన శ్రేణి జీవితకాలం","రేలీ ప్రమాణం","విభేదన సామర్థ్యం"],
    ex:{sun:["సూర్యుని దీప్తి","సౌర వ్యాసార్ధం"],betel:["ఆరుద్ర","బీటల్‌జ్యూస్","ఎర్ర మహాదిగ్గజ"],sirius:["సిరియస్"],massive:["భారీ నక్షత్ర","ప్రధాన శ్రేణి జీవితకాలం"],scope:["పాఠశాల దూరదర్శిని","జంట నక్షత్ర"],radio:["రేడియో డిష్","రేడియో దూరదర్శిని"]},
    stx:["నక్షత్ర భౌతిక","దీప్తి","పరమ ప్రకాశ","దృక్‌విక్షేప","పార్సెక్","ప్రధాన శ్రేణి జీవితకాలం","రేలీ","విభేదన సామర్థ్యం"],
    mhr:["దీప్తి","స్టెఫాన్"],mdist:["దృక్‌విక్షేప","ప్రకాశ పరిమాణం"],mevo:["జీవితకాలం","భారీ నక్షత్ర"],mres:["విభేదన","రేలీ","ద్వారం","రేడియో డిష్"]},
  ta:{law:["விண்மீன் இயற்பியல்","ஒளிர்திறன்","ஸ்டீஃபன்-போல்ட்ஸ்மான்","தனி ஒளிர்வெண்","தோற்ற ஒளிர்வெண்","இடமாறு தோற்ற","பார்செக்","நிறமாலை வகுப்பு","முதன்மைத் தொடர் ஆயுள்","ரேலே நிபந்தனை","பிரிதிறன்"],
    ex:{sun:["சூரியனின் ஒளிர்திறன்","சூரிய ஆரம்"],betel:["திருவாதிரை","பீட்டல்ஜியூஸ்","சிவப்பு மீப்பெரு"],sirius:["சிரியஸ்"],massive:["பெரும் நிறை விண்மீன்","முதன்மைத் தொடர் ஆயுள்"],scope:["பள்ளித் தொலைநோக்கி","இரட்டை விண்மீன்"],radio:["ரேடியோ தட்டு","வானொலித் தொலைநோக்கி"]},
    stx:["ஒளிர்திறன்","தனி ஒளிர்வெண்","தோற்ற ஒளிர்வெண்","இடமாறு தோற்ற","பார்செக்","முதன்மைத் தொடர் ஆயுள்","ரேலே","பிரிதிறன்"],
    mhr:["ஒளிர்திறன்","ஸ்டீஃபன்"],mdist:["இடமாறு","ஒளிர்வெண்"],mevo:["ஆயுள்","பெரும் நிறை"],mres:["பிரிதிறன்","ரேலே","துளை","ரேடியோ தட்டு"]},
  kn:{law:["ನಕ್ಷತ್ರ ಭೌತಶಾಸ್ತ್ರ","ದೀಪ್ತಿ","ಸ್ಟೆಫಾನ್-ಬೋಲ್ಟ್ಜ್‌ಮನ್","ನಿರಪೇಕ್ಷ ಕಾಂತಿಮಾನ","ತೋರಿಕೆಯ ಕಾಂತಿಮಾನ","ದೃಗ್ಭೇದ","ಪಾರ್ಸೆಕ್","ರೋಹಿತ ವರ್ಗ","ಮುಖ್ಯ ಸರಣಿ ಜೀವಿತಾವಧಿ","ರೇಲೀ ಮಾನದಂಡ","ವಿಭೇದನ ಸಾಮರ್ಥ್ಯ"],
    ex:{sun:["ಸೂರ್ಯನ ದೀಪ್ತಿ","ಸೌರ ತ್ರಿಜ್ಯ"],betel:["ಆರಿದ್ರಾ","ಬೀಟಲ್‌ಜ್ಯೂಸ್","ಕೆಂಪು ಮಹಾದೈತ್ಯ"],sirius:["ಸಿರಿಯಸ್"],massive:["ಬೃಹತ್ ನಕ್ಷತ್ರ","ಮುಖ್ಯ ಸರಣಿ ಜೀವಿತಾವಧಿ"],scope:["ಶಾಲಾ ದೂರದರ್ಶಕ","ಜೋಡಿ ನಕ್ಷತ್ರ"],radio:["ರೇಡಿಯೊ ತಟ್ಟೆ","ರೇಡಿಯೊ ದೂರದರ್ಶಕ"]},
    stx:["ದೀಪ್ತಿ","ನಿರಪೇಕ್ಷ ಕಾಂತಿಮಾನ","ತೋರಿಕೆಯ ಕಾಂತಿಮಾನ","ದೃಗ್ಭೇದ","ಪಾರ್ಸೆಕ್","ಮುಖ್ಯ ಸರಣಿ ಜೀವಿತಾವಧಿ","ರೇಲೀ","ವಿಭೇದನ ಸಾಮರ್ಥ್ಯ"],
    mhr:["ದೀಪ್ತಿ","ಸ್ಟೆಫಾನ್"],mdist:["ದೃಗ್ಭೇದ","ಕಾಂತಿಮಾನ"],mevo:["ಜೀವಿತಾವಧಿ","ಬೃಹತ್ ನಕ್ಷತ್ರ"],mres:["ವಿಭೇದನ","ರೇಲೀ","ದ್ವಾರ","ರೇಡಿಯೊ ತಟ್ಟೆ"]}
}
});
})(window.TB);
