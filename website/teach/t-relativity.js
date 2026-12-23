// Special & General Relativity: Galilean frames, Einstein's postulates, the Lorentz factor, time dilation, length contraction, muon
// evidence, spacetime diagrams and Lorentz transformations, the equivalence principle and the Schwarzschild radius — STEM Arcade Teacher
// Board topic. One file = one topic. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='relativity', tx=TB.tr(ID);
const MODES=['x′ = x − vt','Δt = γΔt₀','L = L₀ ÷ γ','μ ↓ ⛰️','ct · x','r = 2GM ÷ c²'], MK=['gal','td','lc','mu','st','gr'];
const TH=1.56, RS=2.953, EX=4, ECT=5;   // muon half-life at rest (µs), Schwarzschild radius per solar mass (km), event for the spacetime diagram (light-years)
const gam=v=>1/Math.sqrt(1-v*v);
const pct=x=>x<1e-4?'< 0.01 %':fmt(x*100,2)+' %';
function calc(p){ const m=Math.max(0,MODES.indexOf(p.md)), md=MK[m], v=clamp(+p.v||0.01,0.01,0.999), w=clamp(+p.w||0,0,1), g=gam(v);
  const t0=clamp(+p.t0||1,0.1,100), L0=clamp(+p.L0||1,1,500), h=clamp(+p.h||1,1,20), M=clamp(+p.M||1,0.1,100);
  const ug=w+v, ur=(w+v)/(1+w*v);
  const tl=h/(v*0.3), fc=Math.pow(0.5,tl/TH), fr=Math.pow(0.5,tl/(g*TH)), hm=h/g;   // lab time (µs), fraction surviving without / with relativity, height in the muon frame (km)
  const xp=g*(EX-v*ECT), ctp=g*(ECT-v*EX), ang=Math.atan(v)*180/Math.PI;
  return {m,md,v,w,g,t0,t:g*t0,L0,L:L0/g,h,tl,fc,fr,hm,M,rs:RS*M,ug,ur,xp,ctp,ang}; }
TB.topic({
id:ID, subj:'phy', ord:47.8, short:"γ = 1 ÷ √(1 − v²/c²)",
hint:[],
route:[{re:'relativit|time dilation|length contraction|lorentz|muon|spacetime|space-time|schwarzschild|event horizon|equivalence principle|einstein.s postulate|galilean (transform|relativit)|inertial frame|twin paradox|proper time|proper length|dilataci[oó]n del tiempo|contracci[oó]n de la longitud|relatividad|espacio-?tiempo|mu[oó]n|horizonte de sucesos|principio de equivalencia|paradoja de los gemelos|tiempo propio', s:16},{kw:'rlx', s:16}],
formula:'γ = 1 ÷ √(1 − v²/c²) · Δt = γΔt₀ · L = L₀ ÷ γ · r<sub>s</sub> = 2GM ÷ c²',
params:{ md:{l:'p.md',choice:MODES}, v:{l:'p.v',u:'c',min:0.01,max:0.999,step:0.001}, w:{l:'p.w',u:'c',min:0,max:1,step:0.01},
  t0:{l:'p.t0',u:'',min:0.1,max:100,step:0.1}, L0:{l:'p.L0',u:'m',min:1,max:500,step:1,kind:'length'}, h:{l:'p.h',u:'km',min:1,max:20,step:0.1}, M:{l:'p.M',u:'M☉',min:0.1,max:100,step:0.1} },
examples:[
  {id:'ship',set:{md:MODES[0],v:0.5,w:1,t0:10,L0:100,h:10,M:10}},
  {id:'twin',set:{md:MODES[1],v:0.8,w:0.5,t0:10,L0:100,h:10,M:10}},
  {id:'rocket',set:{md:MODES[2],v:0.9,w:0.5,t0:10,L0:100,h:10,M:10}},
  {id:'muon',set:{md:MODES[3],v:0.995,w:0.5,t0:10,L0:100,h:10,M:10}},
  {id:'st',set:{md:MODES[4],v:0.6,w:0.5,t0:10,L0:100,h:10,M:10}},
  {id:'bh',set:{md:MODES[5],v:0.6,w:0.5,t0:10,L0:100,h:10,M:10}}
],
calc,
vals(p,r,ex){ const v=[[tx('p.md'),tx('mode.'+r.md)]], G=['γ',fmt(r.g,3)];
  if(r.md==='gal') v.push([tx('p.v'),fmt(r.v,3)+' c'],[tx('p.w'),fmt(r.w)+' c'],[tx('v.ug'),fmt(r.ug,3)+' c'],[tx('v.ur'),fmt(r.ur,3)+' c']);
  else if(r.md==='td') v.push([tx('p.v'),fmt(r.v,3)+' c'],G,[tx('p.t0'),fmt(r.t0)],[tx('v.t'),fmt(r.t,3)]);
  else if(r.md==='lc') v.push([tx('p.v'),fmt(r.v,3)+' c'],G,[tx('p.L0'),fmt(r.L0)+' m'],[tx('v.L'),fmt(r.L,3)+' m']);
  else if(r.md==='mu') v.push([tx('p.v'),fmt(r.v,3)+' c'],G,[tx('v.tl'),fmt(r.tl,3)+' µs'],[tx('v.fc'),pct(r.fc)],[tx('v.fr'),pct(r.fr)],[tx('v.hm'),fmt(r.hm,3)+' km']);
  else if(r.md==='st') v.push([tx('p.v'),fmt(r.v,3)+' c'],G,[tx('v.ang'),fmt(r.ang,1)+'°'],["x′",fmt(r.xp,3)],["ct′",fmt(r.ctp,3)]);
  else v.push([tx('p.M'),fmt(r.M)+' M☉'],[tx('v.rs'),fmt(r.rs,3)+' km']);
  return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v=fmt(r.v,3), g=fmt(r.g,3), cdef=S('cdef',{v,pc:fmt(r.v*100,1)});
  const gline=S('gline',{v,g});
  if(r.md==='gal'){ const w={cdef,v,w:fmt(r.w),ug:fmt(r.ug,3),ur:fmt(r.ur,3),eq:eq((r.w+r.v)/(1+r.w*r.v),fmt(r.ur,3))};
    out.push(S(r.w>=1?'galBeam':'galProbe',w));
    out.push(S('gal2'));
    out.push(S(r.ug>1?'gal3f':'gal3',w));
    out.push(S(r.w>=1?'gal4L':'gal4N',w));
    out.push(S('galTry')); return out; }
  if(r.md==='gr'){ const M=fmt(r.M), w={M,eq:eq(2.953*r.M,fmt(r.rs,3)),rs:fmt(r.rs,3)};
    out.push(S('gr1',w));
    out.push(S('gr2'));
    out.push(S('gr3',w));
    out.push(S(r.M<3?'gr4a':'gr4b'));
    out.push(S('grTry')); return out; }
  if(r.md==='td'){ const w={cdef,t0:fmt(r.t0),g,eq:eq(pr(g)*r.t0,fmt(r.t,3)),t:fmt(r.t,3),dt:fmt(r.t-r.t0,3)};
    out.push(S('td1',w));
    out.push(S('td2'));
    out.push(gline);
    out.push(S('td4',w));
    out.push(S('tdTry')); return out; }
  if(r.md==='lc'){ const w={cdef,L0:fmt(r.L0),g,eq:eq(r.L0/pr(g),fmt(r.L,3)),L:fmt(r.L,3)};
    out.push(S('lc1',w));
    out.push(S('lc2'));
    out.push(gline);
    out.push(S('lc4',w));
    out.push(S('lcTry')); return out; }
  if(r.md==='mu'){ const arr=r.fr<1e-4?S('almostNone'):pct(r.fr), w={cdef,h:fmt(r.h),v,tl:fmt(r.tl,3),few:r.fc<1e-4?S('fewNone'):S('fewOnly',{p:pct(r.fc)}),g,arr,hm:fmt(r.hm,3)};
    out.push(S('mu1',w));
    out.push(S('mu2'));
    out.push(S('mu3',w));
    out.push(S(r.g<1.01?'mu4a':'mu4b',w)+' '+S('mu4c',w));
    out.push(S('muTry')); return out; }
  const w={cdef,ang:fmt(r.ang,1),g,v,eqx:eq(pr(g)*(4-r.v*5),fmt(r.xp,3)),xp:fmt(r.xp,3).replace('-','−'),nx:r.xp<0?' '+S('negX'):'',eqt:eq(pr(g)*(5-r.v*4),fmt(r.ctp,3)),ct:fmt(r.ctp,3).replace('-','−'),nt:r.ctp<0?' '+S('negT'):''};
  out.push(S('st1',w));
  out.push(S('st2',w));
  out.push(gline);
  out.push(S('st4',w));
  out.push(S('stTry'));
  return out; },
talk(p,r,ex){ const o={v:fmt(r.v,3),w:fmt(r.w),ug:fmt(r.ug,3),ur:fmt(r.ur,3),g:fmt(r.g,3),t0:fmt(r.t0),t:fmt(r.t,3),L0:fmt(r.L0),L:fmt(r.L,3),h:fmt(r.h),tl:fmt(r.tl,3),fc:pct(r.fc),fr:pct(r.fr),hm:fmt(r.hm,3),
    ang:fmt(r.ang,1),xp:fmt(r.xp,3),ctp:fmt(r.ctp,3),M:fmt(r.M),rs:fmt(r.rs,3)};
  const m=r.md; return [tx(m+'1',o),tx(m+'2',o),tx('ask.'+m),tx('x.'+ex.id),tx('post')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const m=r.md, done=t>=999, u=done?0.6:(t%5)/5, ink=THEME.ink;
  c.fillStyle=THEME.panel; rr(c,16,16,600,420,14); c.fill(); rr(c,632,16,312,420,14); c.fill();
  label(c,tx('mode.'+m),788,40,THEME.gold,15);
  const ship=(x,y,len,col)=>{ c.fillStyle=col; c.beginPath(); c.moveTo(x,y-14); c.lineTo(x+len-20,y-14); c.lineTo(x+len,y); c.lineTo(x+len-20,y+14); c.lineTo(x,y+14); c.closePath(); c.fill();
    c.fillStyle='#ffb74d'; c.beginPath(); c.moveTo(x,y-8); c.lineTo(x-14-6*Math.sin(t*20),y); c.lineTo(x,y+8); c.fill(); };
  // γ against v graph (right panel) for gal, td, lc, mu
  const ggraph=()=>{ const gx=670, gy=400, gw=250, gh=290, X=v=>gx+gw*v, Y=g=>gy-gh*clamp((g-1)/9,0,1);
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); for(let v=0;v<=0.995;v+=0.005){ if(v) c.lineTo(X(v),Y(gam(v))); else c.moveTo(X(v),Y(1)); } c.stroke();
    c.fillStyle=THEME.force; c.beginPath(); c.arc(X(r.v),Y(r.g),7,0,7); c.fill();
    label(c,'γ = '+fmt(r.g,3),clamp(X(r.v)-40,700,880),clamp(Y(r.g)-20,80,380),THEME.force,14); label(c,'0',gx,gy+16,THEME.muted,12); label(c,'c',gx+gw,gy+16,THEME.muted,12); label(c,'v',gx+gw/2,gy+16,ink,13); label(c,'γ = 10',gx+28,gy-gh,THEME.muted,11); };
  if(m==='gal'){
    // spaceship at v shines light (or throws a ball at w) forward: Galilean adds speeds, Einstein's postulate keeps light at c
    c.fillStyle='#455a64'; c.fillRect(24,380,584,50); label(c,tx('c.ground'),80,404,ink,12);
    const sx=60+((done?0.3:u)*200), sy=220; ship(sx,sy,150,'#90a4ae'); arrow(c,sx+40,sy+40,sx+40+r.v*160,sy+40,THEME.vel,null,4); label(c,'v = '+fmt(r.v,3)+' c',sx+80,sy+66,THEME.vel,13);
    const bx=sx+150+(done?0.6:u)*220*r.w; c.fillStyle=r.w>=0.99?THEME.gold:'#ef5350'; c.beginPath(); c.arc(clamp(bx,30,600),sy,9,0,7); c.fill();
    label(c,(r.w>=0.99?tx('c.light'):tx('c.ball'))+' w = '+fmt(r.w)+' c',clamp(bx,100,520),sy-40,ink,13);
    const bar=(y,val,col,txt)=>{ const L=clamp(val/2,0,1)*480; c.fillStyle=col; c.fillRect(70,y,L,20); label(c,txt,clamp(70+L+70,140,540),y+10,col,13); };
    c.strokeStyle=THEME.good; c.setLineDash([6,5]); c.lineWidth=2; c.beginPath(); c.moveTo(310,300); c.lineTo(310,376); c.stroke(); c.setLineDash([]); label(c,'c',310,290,THEME.good,13);
    bar(316,r.ug,THEME.force,tx('c.galilean')+' '+fmt(r.ug,3)+' c'); bar(346,r.ur,THEME.good,tx('c.einstein')+' '+fmt(r.ur,3)+' c');
    ggraph(); readout(c,['u = w + v = '+fmt(r.ug,3)+' c','u = (w + v) ÷ (1 + wv/c²) = '+fmt(r.ur,3)+' c'],24,24);
  } else if(m==='td'){
    // light clock: at rest the light goes straight up and down; moving, it zig-zags and each tick takes longer
    const T=done?0.5:(t%2)/2, y0=110, y1=330, wv=r.v*240;
    // clock at rest
    c.fillStyle='#b0bec5'; c.fillRect(70,y0-8,60,8); c.fillRect(70,y1,60,8); c.fillStyle=THEME.gold; c.beginPath(); c.arc(100,T<0.5?y1-(y1-y0)*T*2:y0+(y1-y0)*(T-0.5)*2,8,0,7); c.fill();
    label(c,tx('c.rest')+': Δt₀ = '+fmt(r.t0),110,370,ink,13);
    // moving clock seen from the ground
    const x0=230, xs=x0+wv*T; c.fillStyle='#b0bec5'; c.fillRect(xs-30,y0-8,60,8); c.fillRect(xs-30,y1,60,8);
    c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(x0,y1); c.lineTo(x0+wv/2,y0); c.lineTo(x0+wv,y1); c.stroke();
    const px=x0+wv*T, py=T<0.5?y1-(y1-y0)*T*2:y0+(y1-y0)*(T-0.5)*2; c.fillStyle=THEME.gold; c.beginPath(); c.arc(px,py,8,0,7); c.fill();
    arrow(c,x0,y1+40,x0+80+r.v*100,y1+40,THEME.vel,null,4); label(c,'v = '+fmt(r.v,3)+' c',x0+180,y1+40,THEME.vel,13);
    label(c,tx('c.moving')+': Δt = '+fmt(r.t,3),clamp(x0+wv/2,200,520),y0-34,THEME.force,14);
    ggraph(); readout(c,['Δt = γΔt₀ = '+fmt(r.g,3)+' × '+fmt(r.t0)+' = '+fmt(r.t,3)],24,24);
  } else if(m==='lc'){
    const sc=440/500, Lr=clamp(r.L0*sc,30,440), Lm=clamp(r.L*sc,4,440);
    label(c,tx('c.rest')+': L₀ = '+fmt(r.L0)+' m',300,90,ink,14); ship(90,140,Lr,'#90a4ae');
    const mx=90+(done?0.4:u)*(440-Lm); label(c,tx('c.moving')+': L = '+fmt(r.L,3)+' m',300,250,THEME.force,14); ship(mx,300,Lm,'#ef9a9a');
    arrow(c,90,360,190+r.v*120,360,THEME.vel,null,4); label(c,'v = '+fmt(r.v,3)+' c',330,360,THEME.vel,13); label(c,tx('c.only'),300,410,THEME.muted,12);
    ggraph(); readout(c,['L = L₀ ÷ γ = '+fmt(r.L0)+' ÷ '+fmt(r.g,3)+' = '+fmt(r.L,3)+' m'],24,24);
  } else if(m==='mu'){
    // muons made 10 km up fall at v: without time dilation almost none would reach the ground
    c.fillStyle='rgba(79,195,247,0.12)'; c.fillRect(24,24,584,360); c.fillStyle='#6d4c41'; c.beginPath(); c.moveTo(24,384); c.lineTo(200,300); c.lineTo(320,384); c.fill(); c.fillStyle='#455a64'; c.fillRect(24,384,584,46);
    label(c,'h = '+fmt(r.h)+' km',120,110,ink,13); c.strokeStyle=THEME.muted; c.setLineDash([5,5]); c.beginPath(); c.moveTo(60,130); c.lineTo(60,380); c.stroke(); c.setLineDash([]);
    const N=20, alive=Math.round(N*r.fr); for(let i=0;i<N;i++){ const x=360+i*11, f=done?1:((t*0.4+i*0.05)%1), y=60+f*320, on=i<alive||f<0.3; c.fillStyle=on?THEME.vel:'rgba(150,150,150,0.25)'; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); }
    c.fillStyle='#ffd54f'; c.fillRect(350,392,230,16); label(c,tx('c.det'),465,416,ink,12);
    const bar=(y,f,col,txt)=>{ c.fillStyle='rgba(128,128,128,0.25)'; c.fillRect(668,y,240,24); c.fillStyle=col; c.fillRect(668,y,240*f,24); label(c,txt,788,y-14,ink,12); label(c,pct(f),788,y+40,col,13); };
    bar(110,r.fc,THEME.force,tx('c.nodil')); bar(210,r.fr,THEME.good,tx('c.dil')); label(c,'γ = '+fmt(r.g,3),788,320,THEME.gold,14); label(c,tx('c.muframe')+' '+fmt(r.hm,3)+' km',788,370,ink,12);
    readout(c,['t = h ÷ v = '+fmt(r.tl,3)+' µs','N ÷ N₀ = 0.5^(t ÷ γT½) = '+pct(r.fr)],24,24);
  } else if(m==='st'){
    // spacetime diagram: x across, ct up; light at 45°, the rocket's worldline is its ct′ axis, x′ tilts up by the same angle
    const ox=90, oy=400, s=48, X=x=>ox+x*s, Y=ct=>oy-ct*s;
    c.strokeStyle=THEME.grid; c.lineWidth=1; for(let i=0;i<=10;i++){ c.beginPath(); c.moveTo(X(i),Y(0)); c.lineTo(X(i),Y(7.5)); c.stroke(); } for(let j=0;j<=7;j++){ c.beginPath(); c.moveTo(X(0),Y(j)); c.lineTo(X(10.5),Y(j)); c.stroke(); }
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(X(0),Y(7.6)); c.lineTo(X(0),Y(0)); c.lineTo(X(10.6),Y(0)); c.stroke(); label(c,'ct',X(0),Y(7.6)-6,ink,13); label(c,'x',X(10.6),Y(0)+16,ink,13);
    c.strokeStyle=THEME.gold; c.setLineDash([6,5]); c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(7.5),Y(7.5)); c.stroke(); c.setLineDash([]); label(c,tx('c.light'),X(6.6),Y(7.2),THEME.gold,12);
    const cte=7.5, xe=Math.min(r.v*cte,10.5); c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(xe),Y(xe/r.v)); c.stroke(); label(c,"ct′",X(xe),Y(xe/r.v)-14,THEME.force,13);
    const xe2=10.5, ce2=Math.min(r.v*xe2,7.5); c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(ce2/r.v>xe2?xe2:ce2/r.v),Y(ce2)); c.stroke(); label(c,"x′",X(Math.min(xe2,ce2/r.v))-10,Y(ce2)-14,THEME.vel,13);
    const k=done?0.7:u, rx=r.v*7*k; c.fillStyle=THEME.force; c.beginPath(); c.arc(X(rx),Y(7*k),8,0,7); c.fill();
    c.fillStyle=THEME.good; c.beginPath(); c.arc(X(EX),Y(ECT),8,0,7); c.fill(); label(c,tx('c.event')+' (4, 5)',X(EX)+60,Y(ECT)-16,THEME.good,13);
    label(c,'θ = '+fmt(r.ang,1)+'°',788,110,THEME.gold,15); label(c,'tan θ = v ÷ c',788,150,ink,13);
    label(c,"x′ = γ(x − vt) = "+fmt(r.xp,3),788,230,THEME.vel,13); label(c,"ct′ = γ(ct − vx/c) = "+fmt(r.ctp,3),788,280,THEME.force,13); label(c,'γ = '+fmt(r.g,3),788,330,ink,13); label(c,tx('c.ly'),788,380,THEME.muted,11);
  } else {
    // black hole: event horizon radius r = 2GM/c²; equivalence principle: an accelerating rocket feels like gravity
    const cx=230, cy=200, R=clamp(20+Math.log10(r.M*10)*35,24,100);
    const glow=c.createRadialGradient(cx,cy,R,cx,cy,R*1.9); glow.addColorStop(0,'rgba(255,152,0,0.55)'); glow.addColorStop(1,'rgba(255,152,0,0)'); c.fillStyle=glow; c.beginPath(); c.arc(cx,cy,R*1.9,0,7); c.fill();
    c.fillStyle='#000'; c.beginPath(); c.arc(cx,cy,R,0,7); c.fill(); c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([5,4]); c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); c.setLineDash([]);
    label(c,'r = '+fmt(r.rs,3)+' km',cx,cy,THEME.gold,14); label(c,tx('c.horizon'),cx,cy-R-24,ink,12);
    // light ray bending past it
    c.strokeStyle=THEME.vel; c.lineWidth=2.5; c.beginPath(); for(let x=30;x<=400;x+=4){ const d=(x-cx)/100, y=cy+R+70-40*Math.exp(-d*d)*(R/80); if(x===30) c.moveTo(x,y); else c.lineTo(x,y); } c.stroke();
    // equivalence: rocket accelerating at g, beam bends like on Earth
    const lx=430, ly=130; c.strokeStyle=ink; c.lineWidth=3; c.strokeRect(lx,ly,140,200); arrow(c,lx+70,ly+260,lx+70,ly+220,THEME.force,null,4); label(c,'a = g',lx+70,ly+280,THEME.force,12);
    const k=done?1:u; c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(lx,ly+60); c.quadraticCurveTo(lx+70,ly+60+20*k,lx+140*k,ly+60+40*k*k); c.stroke(); label(c,tx('c.equiv'),lx+70,ly-20,ink,12);
    label(c,tx('c.sun')+': 2.95 km',788,120,ink,13); label(c,tx('c.earth')+': 8.9 mm',788,170,ink,13); label(c,'M = '+fmt(r.M)+' M☉',788,240,THEME.gold,15); label(c,'r = 2GM ÷ c² = '+fmt(r.rs,3)+' km',788,290,THEME.gold,13);
    readout(c,['r = 2GM ÷ c² = 2.95 km × '+fmt(r.M)],24,24);
  }
  c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=ink; c.font='900 19px '+CF; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(tx('c.s'+m),480,486,900);
},
problems(p,r,ex){ const m=r.md, cur={from:true};
  if(m==='gal'){ cur.q=tx('q1gal',{v:fmt(r.v,3),w:fmt(r.w)}); cur.steps=['u = w + v = '+fmt(r.w)+' + '+fmt(r.v,3)+' = '+fmt(r.ug,3)+' c','u = (w + v) ÷ (1 + wv/c²) = '+fmt(r.ug,3)+' ÷ '+fmt(1+r.w*r.v,3)]; cur.ans=fmt(r.ug,3)+' c → '+fmt(r.ur,3)+' c'; }
  else if(m==='td'){ cur.q=tx('q1td',{v:fmt(r.v,3),t0:fmt(r.t0)}); cur.steps=['γ = 1 ÷ √(1 − '+fmt(r.v,3)+'²) = '+fmt(r.g,3),'Δt = γΔt₀ = '+fmt(r.g,3)+' × '+fmt(r.t0)]; cur.ans='Δt = '+fmt(r.t,3)+' '+tx('u.y'); }
  else if(m==='lc'){ cur.q=tx('q1lc',{v:fmt(r.v,3),L0:fmt(r.L0)}); cur.steps=['γ = 1 ÷ √(1 − '+fmt(r.v,3)+'²) = '+fmt(r.g,3),'L = L₀ ÷ γ = '+fmt(r.L0)+' ÷ '+fmt(r.g,3)]; cur.ans='L = '+fmt(r.L,3)+' m'; }
  else if(m==='mu'){ cur.q=tx('q1mu',{v:fmt(r.v,3),h:fmt(r.h)}); cur.steps=['t = h ÷ v = '+fmt(r.h)+' km ÷ ('+fmt(r.v,3)+' × 3 × 10⁵ km/s) = '+fmt(r.tl,3)+' µs','γ = '+fmt(r.g,3)+', γT½ = '+fmt(r.g*TH,3)+' µs','N ÷ N₀ = 0.5^('+fmt(r.tl,3)+' ÷ '+fmt(r.g*TH,3)+')']; cur.ans=pct(r.fr); }
  else if(m==='st'){ cur.q=tx('q1st',{v:fmt(r.v,3)}); cur.steps=['γ = '+fmt(r.g,3),"x′ = γ(x − vt) = "+fmt(r.g,3)+' × (4 − '+fmt(r.v,3)+' × 5)',"ct′ = γ(ct − vx/c) = "+fmt(r.g,3)+' × (5 − '+fmt(r.v,3)+' × 4)']; cur.ans="x′ = "+fmt(r.xp,3)+", ct′ = "+fmt(r.ctp,3); }
  else { cur.q=tx('q1gr',{M:fmt(r.M)}); cur.steps=['r = 2GM ÷ c² = 2 × 6.67 × 10⁻¹¹ × '+fmt(r.M)+' × 2 × 10³⁰ ÷ (3 × 10⁸)²','= 2.95 km × '+fmt(r.M)]; cur.ans='r = '+fmt(r.rs,3)+' km'; }
  const [v2,t2]=pick([[0.6,8],[0.8,6],[0.6,20],[0.8,12],[0.98,5]]), g2=gam(v2);
  const q2={q:tx('q2',{v:v2,t:t2}),steps:['γ = 1 ÷ √(1 − '+v2+'²) = '+fmt(g2,3),'Δt = '+fmt(g2,3)+' × '+t2],ans:'Δt = '+fmt(g2*t2,3)+' '+tx('u.y')};
  const [v3,L3]=pick([[0.6,50],[0.8,120],[0.6,200],[0.8,40],[0.99,100]]), g3=gam(v3);
  const q3={q:tx('q3',{v:v3,L:L3}),steps:['γ = '+fmt(g3,3),'L = '+L3+' ÷ '+fmt(g3,3)],ans:'L = '+fmt(L3/g3,3)+' m'};
  const [v4,h4]=pick([[0.98,10],[0.99,15],[0.995,12],[0.998,8]]), g4=gam(v4);
  const q4={q:tx('q4',{v:v4,h:h4}),steps:['γ = 1 ÷ √(1 − '+v4+'²) = '+fmt(g4,3),'h′ = h ÷ γ = '+h4+' ÷ '+fmt(g4,3)],ans:"h′ = "+fmt(h4/g4,3)+' km'};
  const [k5,M5]=pick([['sun',1],['earth',3e-6],['sirius',2],['sgr',4e6]]);
  const q5={q:tx('q5.'+k5),steps:['r = 2GM ÷ c²','= 2.95 km × '+(M5<1e-3?'3 × 10⁻⁶':M5>1e5?'4 × 10⁶':M5)],ans:k5==='earth'?'r ≈ 8.9 mm':k5==='sgr'?'r ≈ 1.2 × 10⁷ km':'r = '+fmt(RS*M5,3)+' km'};
  const [v6,w6]=pick([[0.5,0.5],[0.6,0.6],[0.8,0.5],[0.9,0.9],[0.7,1]]);
  const q6={q:tx('q6',{v:v6,w:w6}),steps:['u = w + v = '+fmt(w6+v6)+' c ('+tx('c.galilean')+')','u = (w + v) ÷ (1 + wv/c²) = '+fmt(w6+v6)+' ÷ '+fmt(1+w6*v6,3)],ans:'u = '+fmt((w6+v6)/(1+w6*v6),3)+' c'};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const KW=x.KW||{}, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  const mk=['mu','st','gr','lc','gal','td'].find(k=>has(q,KW['m'+k])), md=mk?MK.indexOf(mk):-1; if(md>=0&&MODES[md]!==x.p.md) setP('md',MODES[md],tx('p.md')+' = '+tx('mode.'+MK[md]));
  const used=m=>{ const i=m.index-1, L=m[0].length; nums.forEach(n=>{ if(n.at>=i-1&&n.at<=i+L) n.kind='used'; }); };
  let mm;
  if((mm=/(0?\.\d+|1(?:\.0+)?)\s*c(?![a-z\u0900-\u0cff])/.exec(q))){ const v=+mm[1]; setP('v',v,'v = '+fmt(v,3)+' c'); used(mm); }
  else if((mm=/(\d+(?:\.\d+)?)\s*%\s*(of the speed of light|de la velocidad de la luz|प्रकाश|కాంతి|ஒளி|ಬೆಳಕಿನ)/.exec(q))){ const v=+mm[1]/100; setP('v',v,'v = '+fmt(v,3)+' c'); used(mm); }
  if((mm=/(\d+(?:\.\d+)?)\s*(solar mass|sun mass|masas? solar|सौर द्रव्यमान|సౌర ద్రవ్యరాశి|சூரிய நிறை|ಸೌರ ದ್ರವ್ಯರಾಶಿ|m☉)/.exec(q))){ setP('M',+mm[1]); used(mm); }
  if((mm=/(\d+(?:\.\d+)?)\s*(years?|yr|años?|वर्ष|साल|సంవత్సర|ஆண்டு|ವರ್ಷ)/.exec(q))){ setP('t0',+mm[1],tx('p.t0')+' = '+fmt(+mm[1])); used(mm); }
  if((mm=/(\d+(?:\.\d+)?)\s*(km|kilomet|किमी|కి\.మీ|கி\.மீ|ಕಿ\.ಮೀ)/.exec(q))){ setP('h',+mm[1]); used(mm); }
  const ms=nums.filter(n=>n.kind==='length'); if(ms[0]){ setP('L0',ms[0].v*ms[0].f); ms[0].kind='used'; } },
tests:[
  ["en","Einstein's postulates: a spaceship at 0.5c shines a torch forward, Galilean addition vs relativity","ship",{"md":"x′ = x − vt","v":0.5}],
  ["en","twin paradox: astronaut twin travels at 0.8c for 10 years of proper time, time dilation","twin",{"md":"Δt = γΔt₀","v":0.8,"t0":10}],
  ["en","length contraction of a 100 m rocket flying past at 0.9c","rocket",{"md":"L = L₀ ÷ γ","v":0.9,"L0":100}],
  ["en","cosmic-ray muons made 10 km up at 0.995c reach the ground: evidence for time dilation","muon",{"md":"μ ↓ ⛰️","v":0.995,"h":10}],
  ["en","spacetime diagram for a rocket at 0.6c, lorentz transformation of an event","st",{"md":"ct · x","v":0.6}],
  ["en","schwarzschild radius of a black hole of 10 solar masses","bh",{"md":"r = 2GM ÷ c²","M":10}],
  ["es","paradoja de los gemelos: el astronauta viaja a 0.8c, dilatación del tiempo","twin",{"md":"Δt = γΔt₀","v":0.8}],
  ["es","radio de Schwarzschild de un agujero negro de 20 masas solares","bh",{"M":20}],
  ["hi","म्यूऑन 10 km ऊँचाई से 0.995c पर: काल वृद्धि का प्रमाण","muon",{"v":0.995,"h":10}],
  ["hi","लंबाई संकुचन: 0.9c पर गुज़रता 100 m का रॉकेट","rocket",{"v":0.9,"L0":100}],
  ["te","జంట విరోధాభాసం: వ్యోమగామి 0.8c వద్ద, కాల విస్తరణ","twin",{"v":0.8}],
  ["te","ష్వార్జ్‌షీల్డ్ వ్యాసార్ధం: 10 సౌర ద్రవ్యరాశి కృష్ణ బిలం","bh",{"M":10}],
  ["ta","வெளிநேர வரைபடம், உலகக் கோடு 0.6c, லாரன்ஸ் உருமாற்றம்","st",{"v":0.6}],
  ["ta","மியூவான்கள் 0.995c இல் 10 km உயரத்திலிருந்து தரையை அடைகின்றன","muon",{"v":0.995,"h":10}],
  ["kn","ಐನ್‌ಸ್ಟೈನ್ ಆಧಾರ ತತ್ವಗಳು: 0.5c ನಲ್ಲಿ ಅಂತರಿಕ್ಷ ನೌಕೆ ಬೆಳಕು ಹಾಯಿಸುತ್ತದೆ","ship",{"v":0.5}],
  ["kn","ಉದ್ದ ಸಂಕೋಚನ: 0.9c ನಲ್ಲಿ 100 m ರಾಕೆಟ್","rocket",{"v":0.9,"L0":100}]
],
i18n:{
 en:{
   "sw.cdef":"{v} c (c is the speed of light, 300,000 km every second; so {pc}% of it)","sw.gline":"The stretch factor γ (gamma) = 1 ÷ √(1 − {v} × {v}) = <b>{g}</b> (√ means square root). At everyday speeds it is almost exactly 1.","sw.galBeam":"A spaceship flies at {cdef}. Inside, it sends out a beam of light forward at {w} c.","sw.galProbe":"A spaceship flies at {cdef}. Inside, it sends out a probe forward at {w} c.","sw.gal2":"Einstein's rule: light always moves at the same speed c, for everyone, however fast they move. So speeds cannot simply be added when they are close to c.","sw.gal3":"Old (Galileo) way: {w} + {v} = {ug} c.","sw.gal3f":"Old (Galileo) way: {w} + {v} = {ug} c, faster than light: impossible.","sw.gal4L":"Einstein's way: ({w} + {v}) ÷ (1 + {w} × {v}) {eq} <b>{ur} c</b>: light is still exactly c.","sw.gal4N":"Einstein's way: ({w} + {v}) ÷ (1 + {w} × {v}) {eq} <b>{ur} c</b>: never more than c.","sw.galTry":"Try it: raise the ship speed v and watch the Galileo answer pass 1 c while Einstein's never does.","sw.gr1":"A dead star of {M} solar masses ({M} times the Sun's mass) collapses into a <b>black hole</b>.","sw.gr2":"Mass bends space and time; that bending is gravity. Squeeze enough mass into a small enough ball and not even light can climb out.","sw.gr3":"That size (the Schwarzschild radius) is 2.953 km for each Sun's mass: 2.953 × {M} {eq} <b>{rs} km</b>. Its edge is the event horizon.","sw.gr4a":"Stars lighter than about 3 Suns never collapse into black holes, so this one is just a what-if.","sw.gr4b":"The real Sun is far bigger than 2.953 km, so it is not a black hole.","sw.grTry":"Try it: double the mass M and watch the event horizon grow twice as big.","sw.td1":"One twin flies away and back at {cdef}. Her own clock shows {t0} years for the trip.","sw.td2":"<b>Moving clocks run slow</b>: everything aboard (clocks, hearts, ageing) ticks slower as seen from Earth.","sw.td4":"Time on Earth = {g} × {t0} {eq} <b>{t} years</b>, so she comes home {dt} years younger than her twin.","sw.tdTry":"Try it: push the speed v close to 0.999 and watch the gap between the two clocks grow.","sw.lc1":"A rocket {L0} m long (measured at rest) flies past at {cdef}.","sw.lc2":"<b>Moving things look shorter</b> along the way they move, as seen by someone they pass. Their height and width do not change.","sw.lc4":"Length seen from outside = {L0} ÷ {g} {eq} <b>{L} m</b>.","sw.lcTry":"Try it: raise the speed v and watch the rocket squash along its motion.","sw.almostNone":"almost none","sw.fewNone":"almost none (under 0.01%)","sw.fewOnly":"only {p}","sw.mu1":"Cosmic rays make muons (tiny short-lived particles) {h} km up. They rush down at {cdef}.","sw.mu2":"Half of any group of muons decays every 1.56 µs (microseconds: millionths of a second) of <b>their own</b> time. But moving clocks run slow, so they last longer as seen from the ground.","sw.mu3":"The trip takes {h} ÷ ({v} × 0.3) = {tl} µs (light goes 0.3 km each µs). Without slow clocks {few} would reach the ground.","sw.mu4a":"With γ about 1 their clocks barely slow down, so <b>{arr}</b> arrive.","sw.mu4b":"With γ = {g}, their clocks tick {g} times slower, so <b>{arr}</b> arrive.","sw.mu4c":"To the muon, the air is only {hm} km thick.","sw.muTry":"Try it: lower the speed v and watch fewer muons reach the detector.","sw.st1":"A rocket passes Earth at {cdef}. A flash happens 4 light-years away, 5 years after they pass (a light-year: how far light goes in a year).","sw.st2":"On a spacetime diagram, time goes up and distance across; light always runs at 45°. A moving rocket's own time and distance lines lean in by {ang}°.","sw.negX":"(minus = on the other side)","sw.negT":"(minus = before they passed)","sw.st4":"For the rocket: distance = {g} × (4 − {v} × 5) {eqx} {xp} light-years{nx}, time = {g} × (5 − {v} × 4) {eqt} <b>{ct} years</b>{nt}. The rocket and Earth disagree about where and when.","sw.stTry":"Try it: raise the speed v and watch the rocket's axes fold in towards the 45° light line.",
  "name":"Relativity: Time Dilation, Length Contraction, Spacetime & Black Holes",
  "fsub":"Lorentz factor γ = 1 ÷ √(1 − v²/c²); time dilation Δt = γΔt₀ (Δt₀ = proper time); length contraction L = L₀ ÷ γ (L₀ = proper length); x′ = γ(x − vt), t′ = γ(t − vx/c²); Schwarzschild radius r = 2GM ÷ c² (2.95 km per solar mass)",
  "idea":"Newton and Galileo add speeds simply, but Einstein's two postulates say the laws of physics are the same in every inertial frame and light always travels at c. Then moving clocks run slow and moving objects are shorter along their motion, by the factor γ. General relativity adds that gravity and acceleration are equivalent and mass curves spacetime; squeeze a mass inside r = 2GM ÷ c² and not even light escapes.",
  "p.md":"what to show","p.v":"speed v","p.w":"speed inside the ship w","p.t0":"proper time Δt₀ (years)","p.L0":"proper length L₀","p.h":"height h","p.M":"mass M",
  "ex.ship":"🚀 Spaceship shines a torch: Galilean vs Einstein","ex.twin":"👩‍🚀 Twin paradox: the travelling twin","ex.rocket":"🛸 A fast rocket looks shorter","ex.muon":"⛰️ Cosmic-ray muons reach the ground","ex.st":"📈 Spacetime diagram of a rocket","ex.bh":"🕳️ Black hole: Schwarzschild radius",
  "mode.gal":"Galilean frames and postulates","mode.td":"time dilation","mode.lc":"length contraction","mode.mu":"muon evidence","mode.st":"spacetime diagram","mode.gr":"general relativity",
  "u.y":"years",
  "v.ug":"Galilean speed w + v","v.ur":"Einstein's speed","v.t":"time on Earth's clocks Δt (years)","v.L":"measured length L","v.tl":"flight time (ground frame)","v.fc":"left without time dilation","v.fr":"left with time dilation","v.hm":"height in the muon's frame","v.ang":"tilt of the axes θ","v.rs":"Schwarzschild radius",
  "gal1":"Galileo: speeds add, so {w} c inside a ship at {v} c gives {ug} c. Einstein: the result is {ur} c; light (w = 1) is always exactly c.",
  "gal2":"Postulate 1: the laws of physics are the same in every inertial (non-accelerating) frame. Postulate 2: light in a vacuum travels at c for every observer.",
  "td1":"At v = {v} c, γ = {g}. The twin's {t0} years of proper time are {t} years on Earth's clocks: moving clocks run slow.",
  "td2":"In the light clock the light must zig-zag a longer path at the same speed c, so each tick takes γ times longer.",
  "lc1":"At v = {v} c, γ = {g}: a {L0} m rocket is measured as {L} m long. Only the length along the motion shrinks.",
  "lc2":"Proper length L₀ is measured in the rocket's own frame, where it is at rest; every other observer measures it shorter.",
  "mu1":"Muons at {v} c take {tl} µs to fall {h} km. With a 1.56 µs half-life only {fc} would survive; with γ = {g}, {fr} reach the ground, as measured.",
  "mu2":"In the muon's own frame its clock is normal, but the atmosphere is contracted to {hm} km: both views agree on how many arrive.",
  "st1":"The rocket's worldline (its ct′ axis) and its x′ axis tilt towards the light line by θ = {ang}°. The event at x = 4, ct = 5 has x′ = {xp}, ct′ = {ctp}.",
  "st2":"Events on one horizontal line are simultaneous for Earth but not for the rocket: simultaneity is relative.",
  "gr1":"A mass of {M} solar masses becomes a black hole if squeezed inside r = 2GM ÷ c² = {rs} km: the event horizon.",
  "gr2":"Equivalence principle: you cannot tell gravity from acceleration. Light curves in an accelerating rocket, so it must curve near a mass too.",
  "ask.gal":"Ask: a train at 30 m/s switches on its headlight. How fast does the light reach someone ahead on the track?",
  "ask.td":"Ask: which twin is younger when they meet again, and why is the situation not symmetric?",
  "ask.lc":"Ask: does the rocket also get thinner? Do the people inside notice anything?",
  "ask.mu":"Ask: how could you test time dilation with clocks on aeroplanes?",
  "ask.st":"Ask: why can no worldline be tilted more than 45° from the ct axis?",
  "ask.gr":"Ask: what would the Earth's Schwarzschild radius be? Could it ever become a black hole on its own?",
  "x.ship":"A spaceship's headlight still shines at c for everyone. Michelson and Morley looked for a change in light's speed with the Earth's motion and found none.",
  "x.twin":"A twin who travels to a star at 0.8c and back returns younger. GPS satellites must correct their clocks for both special and general relativity every day.",
  "x.rocket":"Particles in accelerators such as CERN's are contracted and their lifetimes stretched by γ in the thousands; engineers design for it.",
  "x.muon":"Muons are made about 10–15 km up when cosmic rays hit air. Detectors on mountains and at sea level counted them and confirmed time dilation.",
  "x.st":"Spacetime diagrams show motion as worldlines. A tilted pair of axes gives the coordinates that the moving observer measures.",
  "x.bh":"Black holes of a few to tens of solar masses form when large stars collapse. In 2019 astronomers imaged the shadow of a black hole in galaxy M87.",
  "post":"Special relativity: the same laws for all inertial observers and the same speed of light. General relativity: gravity is curved spacetime.",
  "q1gal":"On the board: a spaceship moves at {v} c and throws a probe forward at {w} c relative to itself. Find its speed for a watcher on Earth, the Galilean way and Einstein's way.",
  "q1td":"On the board: a twin travels at {v} c for {t0} years of proper time. How much time passes on Earth?",
  "q1lc":"On the board: a rocket of proper length {L0} m flies past at {v} c. What length is measured from Earth?",
  "q1mu":"On the board: muons are made {h} km up and fall at {v} c. Their half-life at rest is 1.56 µs. What fraction reach the ground?",
  "q1st":"On the board: a rocket moves at {v} c. An event happens at x = 4 light-years, ct = 5 light-years in Earth's frame. Find x′ and ct′ in the rocket's frame.",
  "q1gr":"On the board: find the Schwarzschild radius of a black hole of {M} solar masses. (G = 6.67 × 10⁻¹¹ N m² kg⁻², M☉ = 2 × 10³⁰ kg)",
  "q2":"A twin travels at {v} c for {t} years by her own clock. How many years pass on Earth?",
  "q3":"A rod of proper length {L} m moves along its length at {v} c. What length does a stationary observer measure?",
  "q4":"A muon travels at {v} c. The atmosphere it falls through is {h} km thick in Earth's frame. How thick is it in the muon's frame?",
  "q5.sun":"What would the Sun's Schwarzschild radius be? (1 solar mass)",
  "q5.earth":"What would the Earth's Schwarzschild radius be? (3 × 10⁻⁶ solar masses)",
  "q5.sirius":"Find the Schwarzschild radius of a star of 2 solar masses.",
  "q5.sgr":"The black hole at the centre of our galaxy has about 4 × 10⁶ solar masses. Find its Schwarzschild radius.",
  "q6":"A rocket at {v} c fires a probe forward at {w} c relative to the rocket. Compare the Galilean answer with the relativistic one.",
  "c.ground":"Earth","c.light":"light","c.ball":"probe","c.galilean":"Galileo:","c.einstein":"Einstein:","c.rest":"at rest","c.moving":"moving","c.only":"only the length along v shrinks",
  "c.det":"detector","c.nodil":"no time dilation","c.dil":"with time dilation","c.muframe":"atmosphere for the muon:","c.event":"event","c.ly":"units: light-years","c.horizon":"event horizon","c.equiv":"accelerating = gravity","c.sun":"Sun","c.earth":"Earth",
  "c.sgal":"light travels at c for every observer, however fast they move","c.std":"moving clocks run slow: Δt = γΔt₀","c.slc":"moving objects are shorter along their motion: L = L₀ ÷ γ","c.smu":"more muons reach the ground than Newton allows: time dilation is real","c.sst":"each observer's axes tilt; light stays at 45°","c.sgr":"mass curves spacetime; inside r = 2GM ÷ c² light cannot escape"
 },
 es:{
   "sw.cdef":"{v} c (c es la velocidad de la luz, 300,000 km cada segundo; o sea, el {pc}% de ella)","sw.gline":"El factor de estiramiento γ (gamma) = 1 ÷ √(1 − {v} × {v}) = <b>{g}</b> (√ significa raíz cuadrada). A velocidades cotidianas es casi exactamente 1.","sw.galBeam":"Una nave espacial vuela a {cdef}. Dentro, lanza un rayo de luz hacia delante a {w} c.","sw.galProbe":"Una nave espacial vuela a {cdef}. Dentro, lanza una sonda hacia delante a {w} c.","sw.gal2":"Regla de Einstein: la luz siempre va a la misma velocidad c, para todos, por rápido que se muevan. Así que las velocidades no se pueden sumar sin más cuando se acercan a c.","sw.gal3":"Forma antigua (Galileo): {w} + {v} = {ug} c.","sw.gal3f":"Forma antigua (Galileo): {w} + {v} = {ug} c, más rápido que la luz: imposible.","sw.gal4L":"Forma de Einstein: ({w} + {v}) ÷ (1 + {w} × {v}) {eq} <b>{ur} c</b>: la luz sigue yendo exactamente a c.","sw.gal4N":"Forma de Einstein: ({w} + {v}) ÷ (1 + {w} × {v}) {eq} <b>{ur} c</b>: nunca más que c.","sw.galTry":"Pruébalo: sube la velocidad de la nave v y mira cómo la respuesta de Galileo pasa de 1 c mientras la de Einstein nunca lo hace.","sw.gr1":"Una estrella muerta de {M} masas solares ({M} veces la masa del Sol) colapsa en un <b>agujero negro</b>.","sw.gr2":"La masa curva el espacio y el tiempo; esa curvatura es la gravedad. Si aprietas suficiente masa en una bola lo bastante pequeña, ni siquiera la luz puede salir.","sw.gr3":"Ese tamaño (el radio de Schwarzschild) es 2.953 km por cada masa del Sol: 2.953 × {M} {eq} <b>{rs} km</b>. Su borde es el horizonte de sucesos.","sw.gr4a":"Las estrellas de menos de unos 3 soles nunca colapsan en agujeros negros, así que esto es solo un «¿y si...?».","sw.gr4b":"El Sol real es mucho más grande que 2.953 km, así que no es un agujero negro.","sw.grTry":"Pruébalo: duplica la masa M y mira cómo el horizonte de sucesos crece al doble.","sw.td1":"Una gemela viaja lejos y vuelve a {cdef}. Su propio reloj marca {t0} años de viaje.","sw.td2":"<b>Los relojes en movimiento van más lentos</b>: todo a bordo (relojes, corazones, envejecimiento) late más despacio visto desde la Tierra.","sw.td4":"Tiempo en la Tierra = {g} × {t0} {eq} <b>{t} años</b>, así que vuelve a casa {dt} años más joven que su gemela.","sw.tdTry":"Pruébalo: lleva la velocidad v cerca de 0.999 y mira cómo crece la diferencia entre los dos relojes.","sw.lc1":"Un cohete de {L0} m de largo (medido en reposo) pasa a {cdef}.","sw.lc2":"<b>Las cosas en movimiento se ven más cortas</b> en la dirección en que se mueven, vistas por alguien junto a quien pasan. Su altura y anchura no cambian.","sw.lc4":"Longitud vista desde fuera = {L0} ÷ {g} {eq} <b>{L} m</b>.","sw.lcTry":"Pruébalo: sube la velocidad v y mira cómo el cohete se aplasta en la dirección de su movimiento.","sw.almostNone":"casi ninguno","sw.fewNone":"casi ninguno (menos del 0.01%)","sw.fewOnly":"solo el {p}","sw.mu1":"Los rayos cósmicos crean muones (partículas diminutas de vida corta) a {h} km de altura. Bajan rapidísimo a {cdef}.","sw.mu2":"La mitad de cualquier grupo de muones se desintegra cada 1.56 µs (microsegundos: millonésimas de segundo) de <b>su propio</b> tiempo. Pero los relojes en movimiento van lentos, así que duran más vistos desde el suelo.","sw.mu3":"El viaje dura {h} ÷ ({v} × 0.3) = {tl} µs (la luz recorre 0.3 km cada µs). Sin relojes lentos llegaría al suelo {few}.","sw.mu4a":"Con γ cerca de 1 sus relojes apenas se frenan, así que llega <b>{arr}</b>.","sw.mu4b":"Con γ = {g}, sus relojes van {g} veces más lentos, así que llega <b>{arr}</b>.","sw.mu4c":"Para el muon, el aire solo tiene {hm} km de espesor.","sw.muTry":"Pruébalo: baja la velocidad v y mira cómo menos muones llegan al detector.","sw.st1":"Un cohete pasa junto a la Tierra a {cdef}. Ocurre un destello a 4 años luz, 5 años después de que se cruzan (un año luz: lo que recorre la luz en un año).","sw.st2":"En un diagrama espacio-tiempo, el tiempo va hacia arriba y la distancia hacia el lado; la luz siempre va a 45°. Las líneas de tiempo y distancia propias del cohete se inclinan {ang}° hacia dentro.","sw.negX":"(menos = al otro lado)","sw.negT":"(menos = antes de cruzarse)","sw.st4":"Para el cohete: distancia = {g} × (4 − {v} × 5) {eqx} {xp} años luz{nx}, tiempo = {g} × (5 − {v} × 4) {eqt} <b>{ct} años</b>{nt}. El cohete y la Tierra no se ponen de acuerdo en dónde ni cuándo.","sw.stTry":"Pruébalo: sube la velocidad v y mira cómo los ejes del cohete se pliegan hacia la línea de luz de 45°.",
  "name":"Relatividad: dilatación del tiempo, contracción de la longitud, espacio-tiempo y agujeros negros",
  "fsub":"factor de Lorentz γ = 1 ÷ √(1 − v²/c²); dilatación del tiempo Δt = γΔt₀ (Δt₀ = tiempo propio); contracción L = L₀ ÷ γ (L₀ = longitud propia); x′ = γ(x − vt), t′ = γ(t − vx/c²); radio de Schwarzschild r = 2GM ÷ c² (2.95 km por masa solar)",
  "idea":"Newton y Galileo suman las velocidades sin más, pero los dos postulados de Einstein dicen que las leyes de la física son iguales en todo sistema inercial y que la luz siempre viaja a c. Entonces los relojes en movimiento atrasan y los objetos en movimiento se acortan en la dirección del movimiento, por el factor γ. La relatividad general añade que la gravedad y la aceleración son equivalentes y que la masa curva el espacio-tiempo; comprime una masa dentro de r = 2GM ÷ c² y ni la luz escapa.",
  "p.md":"qué mostrar","p.v":"velocidad v","p.w":"velocidad dentro de la nave w","p.t0":"tiempo propio Δt₀ (años)","p.L0":"longitud propia L₀","p.h":"altura h","p.M":"masa M",
  "ex.ship":"🚀 Nave que enciende una linterna: Galileo frente a Einstein","ex.twin":"👩‍🚀 Paradoja de los gemelos: la gemela viajera","ex.rocket":"🛸 Un cohete rápido parece más corto","ex.muon":"⛰️ Muones de rayos cósmicos llegan al suelo","ex.st":"📈 Diagrama espacio-tiempo de un cohete","ex.bh":"🕳️ Agujero negro: radio de Schwarzschild",
  "mode.gal":"sistemas de Galileo y postulados","mode.td":"dilatación del tiempo","mode.lc":"contracción de la longitud","mode.mu":"prueba de los muones","mode.st":"diagrama espacio-tiempo","mode.gr":"relatividad general",
  "u.y":"años",
  "v.ug":"velocidad de Galileo w + v","v.ur":"velocidad de Einstein","v.t":"tiempo en relojes de la Tierra Δt (años)","v.L":"longitud medida L","v.tl":"tiempo de vuelo (sistema del suelo)","v.fc":"quedan sin dilatación","v.fr":"quedan con dilatación","v.hm":"altura en el sistema del muon","v.ang":"inclinación de los ejes θ","v.rs":"radio de Schwarzschild",
  "gal1":"Galileo: las velocidades se suman, así que {w} c dentro de una nave a {v} c da {ug} c. Einstein: el resultado es {ur} c; la luz (w = 1) va siempre exactamente a c.",
  "gal2":"Postulado 1: las leyes de la física son iguales en todo sistema inercial (sin aceleración). Postulado 2: la luz en el vacío viaja a c para todo observador.",
  "td1":"A v = {v} c, γ = {g}. Los {t0} años de tiempo propio de la gemela son {t} años en los relojes de la Tierra: los relojes en movimiento atrasan.",
  "td2":"En el reloj de luz, la luz recorre en zigzag un camino más largo a la misma velocidad c, así que cada tic tarda γ veces más.",
  "lc1":"A v = {v} c, γ = {g}: un cohete de {L0} m se mide de {L} m. Solo se acorta la longitud en la dirección del movimiento.",
  "lc2":"La longitud propia L₀ se mide en el sistema del propio cohete, donde está en reposo; cualquier otro observador la mide más corta.",
  "mu1":"Muones a {v} c tardan {tl} µs en caer {h} km. Con semivida de 1.56 µs solo sobreviviría el {fc}; con γ = {g} llega el {fr}, como se mide.",
  "mu2":"En el sistema del muon su reloj va normal, pero la atmósfera se contrae a {hm} km: ambas visiones coinciden en cuántos llegan.",
  "st1":"La línea de universo del cohete (su eje ct′) y su eje x′ se inclinan hacia la línea de la luz θ = {ang}°. El suceso en x = 4, ct = 5 tiene x′ = {xp}, ct′ = {ctp}.",
  "st2":"Los sucesos de una misma línea horizontal son simultáneos para la Tierra pero no para el cohete: la simultaneidad es relativa.",
  "gr1":"Una masa de {M} masas solares se convierte en agujero negro si se comprime dentro de r = 2GM ÷ c² = {rs} km: el horizonte de sucesos.",
  "gr2":"Principio de equivalencia: no se puede distinguir la gravedad de la aceleración. La luz se curva en un cohete que acelera, así que también se curva cerca de una masa.",
  "ask.gal":"Pregunta: un tren a 30 m/s enciende su faro. ¿A qué velocidad llega la luz a alguien que está delante en la vía?",
  "ask.td":"Pregunta: ¿qué gemelo es más joven al reencontrarse y por qué la situación no es simétrica?",
  "ask.lc":"Pregunta: ¿el cohete también se vuelve más delgado? ¿Notan algo las personas de dentro?",
  "ask.mu":"Pregunta: ¿cómo podrías comprobar la dilatación del tiempo con relojes en aviones?",
  "ask.st":"Pregunta: ¿por qué ninguna línea de universo puede inclinarse más de 45° respecto al eje ct?",
  "ask.gr":"Pregunta: ¿cuál sería el radio de Schwarzschild de la Tierra? ¿Podría convertirse sola en agujero negro?",
  "x.ship":"El faro de una nave sigue alumbrando a c para todos. Michelson y Morley buscaron un cambio de la velocidad de la luz con el movimiento de la Tierra y no hallaron ninguno.",
  "x.twin":"Una gemela que viaja a una estrella a 0.8c y vuelve regresa más joven. Los satélites GPS corrigen sus relojes cada día por la relatividad especial y la general.",
  "x.rocket":"En aceleradores como el del CERN las partículas se contraen y sus vidas se alargan con γ de miles; los ingenieros lo tienen en cuenta.",
  "x.muon":"Los muones se crean a unos 10–15 km de altura cuando los rayos cósmicos chocan con el aire. Detectores en montañas y al nivel del mar los contaron y confirmaron la dilatación del tiempo.",
  "x.st":"Los diagramas espacio-tiempo muestran el movimiento como líneas de universo. Un par de ejes inclinados da las coordenadas que mide el observador en movimiento.",
  "x.bh":"Los agujeros negros de unas pocas a decenas de masas solares se forman al colapsar estrellas grandes. En 2019 se fotografió la sombra de un agujero negro en la galaxia M87.",
  "post":"Relatividad especial: mismas leyes para todos los observadores inerciales y misma velocidad de la luz. Relatividad general: la gravedad es espacio-tiempo curvado.",
  "q1gal":"En la pizarra: una nave va a {v} c y lanza una sonda hacia delante a {w} c respecto a ella. Halla su velocidad para un observador en la Tierra, a la manera de Galileo y a la de Einstein.",
  "q1td":"En la pizarra: una gemela viaja a {v} c durante {t0} años de tiempo propio. ¿Cuánto tiempo pasa en la Tierra?",
  "q1lc":"En la pizarra: un cohete de longitud propia {L0} m pasa a {v} c. ¿Qué longitud se mide desde la Tierra?",
  "q1mu":"En la pizarra: se crean muones a {h} km de altura que caen a {v} c. Su semivida en reposo es 1.56 µs. ¿Qué fracción llega al suelo?",
  "q1st":"En la pizarra: un cohete va a {v} c. Un suceso ocurre en x = 4 años luz, ct = 5 años luz en el sistema de la Tierra. Halla x′ y ct′ en el sistema del cohete.",
  "q1gr":"En la pizarra: halla el radio de Schwarzschild de un agujero negro de {M} masas solares. (G = 6.67 × 10⁻¹¹ N m² kg⁻², M☉ = 2 × 10³⁰ kg)",
  "q2":"Una gemela viaja a {v} c durante {t} años según su reloj. ¿Cuántos años pasan en la Tierra?",
  "q3":"Una barra de longitud propia {L} m se mueve a lo largo a {v} c. ¿Qué longitud mide un observador en reposo?",
  "q4":"Un muon viaja a {v} c. La atmósfera que atraviesa mide {h} km en el sistema de la Tierra. ¿Cuánto mide en el sistema del muon?",
  "q5.sun":"¿Cuál sería el radio de Schwarzschild del Sol? (1 masa solar)",
  "q5.earth":"¿Cuál sería el radio de Schwarzschild de la Tierra? (3 × 10⁻⁶ masas solares)",
  "q5.sirius":"Halla el radio de Schwarzschild de una estrella de 2 masas solares.",
  "q5.sgr":"El agujero negro del centro de nuestra galaxia tiene unos 4 × 10⁶ masas solares. Halla su radio de Schwarzschild.",
  "q6":"Un cohete a {v} c dispara una sonda hacia delante a {w} c respecto al cohete. Compara la respuesta de Galileo con la relativista.",
  "c.ground":"Tierra","c.light":"luz","c.ball":"sonda","c.galilean":"según Galileo:","c.einstein":"según Einstein:","c.rest":"en reposo","c.moving":"en movimiento","c.only":"solo se acorta la longitud a lo largo de v",
  "c.det":"detector","c.nodil":"sin dilatación","c.dil":"con dilatación","c.muframe":"atmósfera para el muon:","c.event":"suceso","c.ly":"unidades: años luz","c.horizon":"horizonte de sucesos","c.equiv":"acelerar = gravedad","c.sun":"Sol","c.earth":"Tierra",
  "c.sgal":"la luz viaja a c para todo observador, por rápido que vaya","c.std":"los relojes en movimiento atrasan: Δt = γΔt₀","c.slc":"los objetos en movimiento se acortan: L = L₀ ÷ γ","c.smu":"llegan al suelo más muones de los que Newton permite: la dilatación es real","c.sst":"los ejes de cada observador se inclinan; la luz sigue a 45°","c.sgr":"la masa curva el espacio-tiempo; dentro de r = 2GM ÷ c² la luz no escapa"
 },
 hi:{
   "sw.cdef":"{v} c (c प्रकाश की चाल है, हर सेकंड 300,000 km; यानी उसका {pc}%)","sw.gline":"खिंचाव गुणांक γ (गामा) = 1 ÷ √(1 − {v} × {v}) = <b>{g}</b> (√ का मतलब वर्गमूल)। रोज़ की चालों पर यह लगभग ठीक 1 होता है।","sw.galBeam":"एक अंतरिक्ष यान {cdef} से उड़ता है। अंदर से वह आगे की ओर {w} c पर प्रकाश की किरण भेजता है।","sw.galProbe":"एक अंतरिक्ष यान {cdef} से उड़ता है। अंदर से वह आगे की ओर {w} c पर एक यान-जाँचक भेजता है।","sw.gal2":"आइंस्टीन का नियम: प्रकाश हमेशा एक ही चाल c से चलता है, सबके लिए, चाहे वे कितनी भी तेज़ चलें। इसलिए c के पास की चालें सीधे नहीं जोड़ी जा सकतीं।","sw.gal3":"पुराना (गैलीलियो) तरीका: {w} + {v} = {ug} c।","sw.gal3f":"पुराना (गैलीलियो) तरीका: {w} + {v} = {ug} c, प्रकाश से तेज़: असंभव।","sw.gal4L":"आइंस्टीन का तरीका: ({w} + {v}) ÷ (1 + {w} × {v}) {eq} <b>{ur} c</b>: प्रकाश अब भी ठीक c है।","sw.gal4N":"आइंस्टीन का तरीका: ({w} + {v}) ÷ (1 + {w} × {v}) {eq} <b>{ur} c</b>: कभी c से ज़्यादा नहीं।","sw.galTry":"करके देखो: यान की चाल v बढ़ाओ और देखो कि गैलीलियो का उत्तर 1 c पार कर जाता है जबकि आइंस्टीन का कभी नहीं।","sw.gr1":"{M} सौर द्रव्यमान (सूर्य के द्रव्यमान का {M} गुना) का एक मृत तारा सिकुड़कर <b>कृष्ण विवर</b> बन जाता है।","sw.gr2":"द्रव्यमान दिक् और काल को मोड़ता है; यही मोड़ गुरुत्व है। काफ़ी द्रव्यमान को काफ़ी छोटी गेंद में दबा दो तो प्रकाश भी बाहर नहीं निकल सकता।","sw.gr3":"वह आकार (श्वार्ज़शिल्ड त्रिज्या) हर सूर्य-द्रव्यमान के लिए 2.953 km है: 2.953 × {M} {eq} <b>{rs} km</b>। इसका किनारा घटना क्षितिज है।","sw.gr4a":"लगभग 3 सूर्यों से हल्के तारे कभी कृष्ण विवर नहीं बनते, इसलिए यह बस एक कल्पना है।","sw.gr4b":"असली सूर्य 2.953 km से कहीं बड़ा है, इसलिए वह कृष्ण विवर नहीं है।","sw.grTry":"करके देखो: द्रव्यमान M दोगुना करो और घटना क्षितिज को दोगुना बड़ा होता देखो।","sw.td1":"एक जुड़वाँ बहन {cdef} से दूर जाकर लौटती है। उसकी अपनी घड़ी यात्रा के {t0} वर्ष दिखाती है।","sw.td2":"<b>चलती घड़ियाँ धीमी चलती हैं</b>: यान पर सब कुछ (घड़ियाँ, दिल, उम्र बढ़ना) पृथ्वी से देखने पर धीमा चलता है।","sw.td4":"पृथ्वी पर समय = {g} × {t0} {eq} <b>{t} वर्ष</b>, इसलिए वह घर लौटकर अपनी जुड़वाँ से {dt} वर्ष छोटी होती है।","sw.tdTry":"करके देखो: चाल v को 0.999 के पास ले जाओ और दोनों घड़ियों का अंतर बढ़ता देखो।","sw.lc1":"{L0} m लंबा (स्थिर अवस्था में मापा) एक रॉकेट {cdef} से पास से गुज़रता है।","sw.lc2":"<b>चलती चीज़ें छोटी दिखती हैं</b> अपनी चाल की दिशा में, उसे देखने वाले के लिए जिसके पास से वे गुज़रती हैं। उनकी ऊँचाई और चौड़ाई नहीं बदलती।","sw.lc4":"बाहर से दिखने वाली लंबाई = {L0} ÷ {g} {eq} <b>{L} m</b>।","sw.lcTry":"करके देखो: चाल v बढ़ाओ और रॉकेट को अपनी चाल की दिशा में पिचकता देखो।","sw.almostNone":"लगभग कोई नहीं","sw.fewNone":"लगभग कोई नहीं (0.01% से कम)","sw.fewOnly":"केवल {p}","sw.mu1":"ब्रह्मांडीय किरणें {h} km ऊपर म्यूऑन (नन्हे, कम जीने वाले कण) बनाती हैं। वे {cdef} से नीचे दौड़ते हैं।","sw.mu2":"म्यूऑनों के किसी भी समूह का आधा भाग <b>उनके अपने</b> समय के हर 1.56 µs (माइक्रोसेकंड: सेकंड का दस-लाखवाँ भाग) में क्षय हो जाता है। पर चलती घड़ियाँ धीमी चलती हैं, इसलिए ज़मीन से देखने पर वे ज़्यादा देर टिकते हैं।","sw.mu3":"यात्रा में {h} ÷ ({v} × 0.3) = {tl} µs लगते हैं (प्रकाश हर µs में 0.3 km जाता है)। धीमी घड़ियों के बिना {few} ज़मीन तक पहुँचते।","sw.mu4a":"γ लगभग 1 होने से उनकी घड़ियाँ मुश्किल से धीमी होती हैं, इसलिए <b>{arr}</b> पहुँचते हैं।","sw.mu4b":"γ = {g} होने से उनकी घड़ियाँ {g} गुना धीमी चलती हैं, इसलिए <b>{arr}</b> पहुँचते हैं।","sw.mu4c":"म्यूऑन के लिए हवा केवल {hm} km मोटी है।","sw.muTry":"करके देखो: चाल v घटाओ और देखो कि कम म्यूऑन संसूचक तक पहुँचते हैं।","sw.st1":"एक रॉकेट {cdef} से पृथ्वी के पास से गुज़रता है। उनके मिलने के 5 वर्ष बाद, 4 प्रकाश-वर्ष दूर एक चमक होती है (प्रकाश-वर्ष: प्रकाश एक वर्ष में जितनी दूर जाता है)।","sw.st2":"दिक्काल आरेख पर समय ऊपर और दूरी आड़ी जाती है; प्रकाश हमेशा 45° पर चलता है। चलते रॉकेट की अपनी समय और दूरी रेखाएँ {ang}° अंदर झुकती हैं।","sw.negX":"(ऋण = दूसरी ओर)","sw.negT":"(ऋण = मिलने से पहले)","sw.st4":"रॉकेट के लिए: दूरी = {g} × (4 − {v} × 5) {eqx} {xp} प्रकाश-वर्ष{nx}, समय = {g} × (5 − {v} × 4) {eqt} <b>{ct} वर्ष</b>{nt}। रॉकेट और पृथ्वी कहाँ और कब पर असहमत हैं।","sw.stTry":"करके देखो: चाल v बढ़ाओ और रॉकेट के अक्षों को 45° प्रकाश रेखा की ओर मुड़ता देखो।",
  "name":"आपेक्षिकता: काल वृद्धि, लंबाई संकुचन, दिक्काल और कृष्ण विवर",
  "fsub":"लॉरेंट्ज़ गुणक γ = 1 ÷ √(1 − v²/c²); काल वृद्धि Δt = γΔt₀ (Δt₀ = उचित काल); लंबाई संकुचन L = L₀ ÷ γ (L₀ = उचित लंबाई); x′ = γ(x − vt), t′ = γ(t − vx/c²); श्वार्ज़शील्ड त्रिज्या r = 2GM ÷ c² (प्रति सौर द्रव्यमान 2.95 km)",
  "idea":"न्यूटन और गैलीलियो वेग सीधे जोड़ते हैं, पर आइंस्टाइन के दो अभिगृहीत कहते हैं कि हर जड़त्वीय निर्देश तंत्र में भौतिकी के नियम समान हैं और प्रकाश सदा c से चलता है। तब गतिमान घड़ियाँ धीमी चलती हैं और गतिमान वस्तुएँ गति की दिशा में γ गुना छोटी दिखती हैं। व्यापक आपेक्षिकता जोड़ती है कि गुरुत्व और त्वरण तुल्य हैं और द्रव्यमान दिक्काल को वक्र करता है; द्रव्यमान को r = 2GM ÷ c² के भीतर दबाएँ तो प्रकाश भी नहीं निकलता।",
  "p.md":"क्या दिखाएँ","p.v":"वेग v","p.w":"यान के भीतर वेग w","p.t0":"उचित काल Δt₀ (वर्ष)","p.L0":"उचित लंबाई L₀","p.h":"ऊँचाई h","p.M":"द्रव्यमान M",
  "ex.ship":"🚀 अंतरिक्ष यान की टॉर्च: गैलीलियो बनाम आइंस्टाइन","ex.twin":"👩‍🚀 जुड़वाँ विरोधाभास: यात्री जुड़वाँ","ex.rocket":"🛸 तेज़ रॉकेट छोटा दिखता है","ex.muon":"⛰️ अंतरिक्ष किरणों के म्यूऑन भूमि तक","ex.st":"📈 रॉकेट का दिक्काल आरेख","ex.bh":"🕳️ कृष्ण विवर: श्वार्ज़शील्ड त्रिज्या",
  "mode.gal":"गैलीलियो के निर्देश तंत्र और अभिगृहीत","mode.td":"काल वृद्धि","mode.lc":"लंबाई संकुचन","mode.mu":"म्यूऑन प्रमाण","mode.st":"दिक्काल आरेख","mode.gr":"व्यापक आपेक्षिकता",
  "u.y":"वर्ष",
  "v.ug":"गैलीलियो वेग w + v","v.ur":"आइंस्टाइन वेग","v.t":"पृथ्वी की घड़ियों पर समय Δt (वर्ष)","v.L":"मापी गई लंबाई L","v.tl":"उड़ान समय (भूमि तंत्र)","v.fc":"काल वृद्धि बिना बचे","v.fr":"काल वृद्धि सहित बचे","v.hm":"म्यूऑन के तंत्र में ऊँचाई","v.ang":"अक्षों का झुकाव θ","v.rs":"श्वार्ज़शील्ड त्रिज्या",
  "gal1":"गैलीलियो: वेग जुड़ते हैं, इसलिए {v} c वाले यान में {w} c देता है {ug} c। आइंस्टाइन: परिणाम {ur} c; प्रकाश (w = 1) सदा ठीक c।",
  "gal2":"अभिगृहीत 1: हर जड़त्वीय (त्वरणहीन) निर्देश तंत्र में भौतिकी के नियम समान। अभिगृहीत 2: निर्वात में प्रकाश हर प्रेक्षक के लिए c से चलता है।",
  "td1":"v = {v} c पर γ = {g}। जुड़वाँ के {t0} वर्ष उचित काल पृथ्वी की घड़ियों पर {t} वर्ष हैं: गतिमान घड़ियाँ धीमी चलती हैं।",
  "td2":"प्रकाश घड़ी में प्रकाश उसी वेग c से टेढ़ा-मेढ़ा लंबा पथ चलता है, इसलिए हर टिक γ गुना अधिक समय लेती है।",
  "lc1":"v = {v} c पर γ = {g}: {L0} m का रॉकेट {L} m मापा जाता है। केवल गति की दिशा वाली लंबाई घटती है।",
  "lc2":"उचित लंबाई L₀ रॉकेट के अपने तंत्र में मापी जाती है, जहाँ वह विराम में है; बाकी हर प्रेक्षक उसे छोटा मापता है।",
  "mu1":"{v} c पर म्यूऑन {h} km गिरने में {tl} µs लेते हैं। 1.56 µs अर्ध-आयु से केवल {fc} बचते; γ = {g} के साथ {fr} भूमि तक पहुँचते हैं, जैसा मापा गया।",
  "mu2":"म्यूऑन के अपने तंत्र में उसकी घड़ी सामान्य है, पर वायुमंडल {hm} km तक संकुचित है: दोनों दृष्टियाँ पहुँचने वालों की संख्या पर सहमत हैं।",
  "st1":"रॉकेट की विश्व रेखा (उसका ct′ अक्ष) और x′ अक्ष प्रकाश रेखा की ओर θ = {ang}° झुकते हैं। x = 4, ct = 5 वाली घटना के लिए x′ = {xp}, ct′ = {ctp}।",
  "st2":"एक क्षैतिज रेखा की घटनाएँ पृथ्वी के लिए युगपत हैं पर रॉकेट के लिए नहीं: युगपतता सापेक्ष है।",
  "gr1":"{M} सौर द्रव्यमान को r = 2GM ÷ c² = {rs} km के भीतर दबाया जाए तो वह कृष्ण विवर बन जाता है: घटना क्षितिज।",
  "gr2":"तुल्यता सिद्धांत: गुरुत्व और त्वरण में भेद नहीं किया जा सकता। त्वरित रॉकेट में प्रकाश मुड़ता है, इसलिए द्रव्यमान के पास भी मुड़ना चाहिए।",
  "ask.gal":"पूछिए: 30 m/s की रेल अपनी हेडलाइट जलाती है। आगे पटरी पर खड़े व्यक्ति तक प्रकाश किस वेग से पहुँचता है?",
  "ask.td":"पूछिए: फिर मिलने पर कौन-सा जुड़वाँ छोटा है, और स्थिति सममित क्यों नहीं है?",
  "ask.lc":"पूछिए: क्या रॉकेट पतला भी होता है? क्या भीतर के लोग कुछ अनुभव करते हैं?",
  "ask.mu":"पूछिए: हवाई जहाज़ों पर घड़ियों से काल वृद्धि की जाँच कैसे करेंगे?",
  "ask.st":"पूछिए: कोई विश्व रेखा ct अक्ष से 45° से अधिक क्यों नहीं झुक सकती?",
  "ask.gr":"पूछिए: पृथ्वी की श्वार्ज़शील्ड त्रिज्या कितनी होगी? क्या वह अपने आप कृष्ण विवर बन सकती है?",
  "x.ship":"यान की हेडलाइट सबके लिए c से ही चमकती है। माइकलसन और मॉर्ले ने पृथ्वी की गति से प्रकाश के वेग में बदलाव खोजा और कोई नहीं मिला।",
  "x.twin":"0.8c पर किसी तारे तक जाकर लौटने वाला जुड़वाँ छोटा लौटता है। जीपीएस उपग्रह रोज़ विशिष्ट और व्यापक दोनों आपेक्षिकता के लिए घड़ियाँ सुधारते हैं।",
  "x.rocket":"सर्न जैसे त्वरकों में कण हज़ारों के γ से संकुचित होते हैं और उनकी आयु बढ़ती है; अभियंता इसे ध्यान में रखते हैं।",
  "x.muon":"अंतरिक्ष किरणें हवा से टकराकर लगभग 10–15 km ऊँचाई पर म्यूऑन बनाती हैं। पहाड़ों और समुद्र तल पर संसूचकों ने उन्हें गिनकर काल वृद्धि की पुष्टि की।",
  "x.st":"दिक्काल आरेख गति को विश्व रेखाओं के रूप में दिखाते हैं। झुके अक्षों का युग्म गतिमान प्रेक्षक के निर्देशांक देता है।",
  "x.bh":"कुछ से दसियों सौर द्रव्यमान के कृष्ण विवर बड़े तारों के ढहने से बनते हैं। 2019 में खगोलविदों ने आकाशगंगा M87 के कृष्ण विवर की छाया का चित्र लिया।",
  "post":"विशिष्ट आपेक्षिकता: सब जड़त्वीय प्रेक्षकों के लिए समान नियम और प्रकाश का समान वेग। व्यापक आपेक्षिकता: गुरुत्व वक्रित दिक्काल है।",
  "q1gal":"बोर्ड पर: एक यान {v} c से चलता है और अपने सापेक्ष {w} c से एक प्रोब आगे फेंकता है। पृथ्वी के प्रेक्षक के लिए उसका वेग गैलीलियो और आइंस्टाइन दोनों तरह से ज्ञात कीजिए।",
  "q1td":"बोर्ड पर: एक जुड़वाँ {v} c से {t0} वर्ष उचित काल तक यात्रा करता है। पृथ्वी पर कितना समय बीतता है?",
  "q1lc":"बोर्ड पर: {L0} m उचित लंबाई का रॉकेट {v} c से गुज़रता है। पृथ्वी से कितनी लंबाई मापी जाती है?",
  "q1mu":"बोर्ड पर: म्यूऑन {h} km ऊँचाई पर बनते हैं और {v} c से गिरते हैं। विराम में अर्ध-आयु 1.56 µs है। कितना भाग भूमि तक पहुँचता है?",
  "q1st":"बोर्ड पर: रॉकेट {v} c से चलता है। पृथ्वी के तंत्र में घटना x = 4 प्रकाश वर्ष, ct = 5 प्रकाश वर्ष पर होती है। रॉकेट के तंत्र में x′ और ct′ ज्ञात कीजिए।",
  "q1gr":"बोर्ड पर: {M} सौर द्रव्यमान वाले कृष्ण विवर की श्वार्ज़शील्ड त्रिज्या ज्ञात कीजिए। (G = 6.67 × 10⁻¹¹ N m² kg⁻², M☉ = 2 × 10³⁰ kg)",
  "q2":"एक जुड़वाँ अपनी घड़ी से {t} वर्ष तक {v} c से यात्रा करती है। पृथ्वी पर कितने वर्ष बीतते हैं?",
  "q3":"{L} m उचित लंबाई की छड़ अपनी लंबाई की दिशा में {v} c से चलती है। स्थिर प्रेक्षक कितनी लंबाई मापता है?",
  "q4":"एक म्यूऑन {v} c से चलता है। पृथ्वी के तंत्र में वायुमंडल {h} km मोटा है। म्यूऑन के तंत्र में वह कितना मोटा है?",
  "q5.sun":"सूर्य की श्वार्ज़शील्ड त्रिज्या कितनी होगी? (1 सौर द्रव्यमान)",
  "q5.earth":"पृथ्वी की श्वार्ज़शील्ड त्रिज्या कितनी होगी? (3 × 10⁻⁶ सौर द्रव्यमान)",
  "q5.sirius":"2 सौर द्रव्यमान वाले तारे की श्वार्ज़शील्ड त्रिज्या ज्ञात कीजिए।",
  "q5.sgr":"हमारी आकाशगंगा के केंद्र के कृष्ण विवर का द्रव्यमान लगभग 4 × 10⁶ सौर द्रव्यमान है। उसकी श्वार्ज़शील्ड त्रिज्या ज्ञात कीजिए।",
  "q6":"{v} c वाला रॉकेट अपने सापेक्ष {w} c से प्रोब आगे छोड़ता है। गैलीलियो के उत्तर की आपेक्षिकीय उत्तर से तुलना कीजिए।",
  "c.ground":"पृथ्वी","c.light":"प्रकाश","c.ball":"प्रोब","c.galilean":"गैलीलियो:","c.einstein":"आइंस्टाइन:","c.rest":"विराम में","c.moving":"गतिमान","c.only":"केवल v की दिशा में लंबाई घटती है",
  "c.det":"संसूचक","c.nodil":"काल वृद्धि बिना","c.dil":"काल वृद्धि सहित","c.muframe":"म्यूऑन के लिए वायुमंडल:","c.event":"घटना","c.ly":"इकाई: प्रकाश वर्ष","c.horizon":"घटना क्षितिज","c.equiv":"त्वरण = गुरुत्व","c.sun":"सूर्य","c.earth":"पृथ्वी",
  "c.sgal":"प्रकाश हर प्रेक्षक के लिए c से चलता है, चाहे वह कितना भी तेज़ हो","c.std":"गतिमान घड़ियाँ धीमी: Δt = γΔt₀","c.slc":"गतिमान वस्तुएँ गति की दिशा में छोटी: L = L₀ ÷ γ","c.smu":"न्यूटन की अपेक्षा अधिक म्यूऑन भूमि तक: काल वृद्धि वास्तविक है","c.sst":"हर प्रेक्षक के अक्ष झुकते हैं; प्रकाश 45° पर रहता है","c.sgr":"द्रव्यमान दिक्काल को वक्र करता है; r = 2GM ÷ c² के भीतर प्रकाश नहीं निकलता"
 },
 te:{
   "sw.cdef":"{v} c (c అంటే కాంతి వేగం, సెకనుకు 300,000 km; అంటే దానిలో {pc}%)","sw.gline":"సాగుదల కారకం γ (గామా) = 1 ÷ √(1 − {v} × {v}) = <b>{g}</b> (√ అంటే వర్గమూలం). రోజువారీ వేగాల వద్ద ఇది దాదాపు సరిగ్గా 1.","sw.galBeam":"ఒక అంతరిక్ష నౌక {cdef} వేగంతో ఎగురుతుంది. లోపల నుంచి అది ముందుకు {w} c వేగంతో కాంతి కిరణాన్ని పంపుతుంది.","sw.galProbe":"ఒక అంతరిక్ష నౌక {cdef} వేగంతో ఎగురుతుంది. లోపల నుంచి అది ముందుకు {w} c వేగంతో ఒక పరిశోధక నౌకను పంపుతుంది.","sw.gal2":"ఐన్‌స్టీన్ నియమం: కాంతి ఎప్పుడూ ఒకే వేగం c తో కదులుతుంది, అందరికీ, వాళ్లు ఎంత వేగంగా కదిలినా. కాబట్టి c కి దగ్గరి వేగాలను నేరుగా కలపలేం.","sw.gal3":"పాత (గెలీలియో) పద్ధతి: {w} + {v} = {ug} c.","sw.gal3f":"పాత (గెలీలియో) పద్ధతి: {w} + {v} = {ug} c, కాంతి కంటే వేగం: అసాధ్యం.","sw.gal4L":"ఐన్‌స్టీన్ పద్ధతి: ({w} + {v}) ÷ (1 + {w} × {v}) {eq} <b>{ur} c</b>: కాంతి ఇంకా సరిగ్గా c.","sw.gal4N":"ఐన్‌స్టీన్ పద్ధతి: ({w} + {v}) ÷ (1 + {w} × {v}) {eq} <b>{ur} c</b>: ఎప్పుడూ c కంటే ఎక్కువ కాదు.","sw.galTry":"ప్రయత్నించు: నౌక వేగం v పెంచు, గెలీలియో జవాబు 1 c దాటడం, ఐన్‌స్టీన్ జవాబు ఎప్పుడూ దాటకపోవడం చూడు.","sw.gr1":"{M} సౌర ద్రవ్యరాశుల (సూర్యుడి ద్రవ్యరాశికి {M} రెట్లు) మృత నక్షత్రం కుప్పకూలి <b>కృష్ణ బిలం</b> అవుతుంది.","sw.gr2":"ద్రవ్యరాశి స్థలాన్ని, కాలాన్ని వంచుతుంది; ఆ వంపే గురుత్వం. తగినంత ద్రవ్యరాశిని తగినంత చిన్న బంతిలోకి నొక్కితే కాంతి కూడా బయటికి రాలేదు.","sw.gr3":"ఆ పరిమాణం (ష్వార్జ్‌షిల్డ్ వ్యాసార్ధం) ప్రతి సూర్య ద్రవ్యరాశికి 2.953 km: 2.953 × {M} {eq} <b>{rs} km</b>. దాని అంచు సంఘటన క్షితిజం.","sw.gr4a":"సుమారు 3 సూర్యుల కంటే తేలికైన నక్షత్రాలు ఎప్పుడూ కృష్ణ బిలాలు కావు, కాబట్టి ఇది కేవలం ఊహ.","sw.gr4b":"నిజమైన సూర్యుడు 2.953 km కంటే చాలా పెద్దవాడు, కాబట్టి అది కృష్ణ బిలం కాదు.","sw.grTry":"ప్రయత్నించు: ద్రవ్యరాశి M రెట్టింపు చేయి, సంఘటన క్షితిజం రెట్టింపు పెద్దదవడం చూడు.","sw.td1":"కవలల్లో ఒకామె {cdef} వేగంతో దూరం వెళ్లి తిరిగి వస్తుంది. ఆమె సొంత గడియారం ప్రయాణానికి {t0} సంవత్సరాలు చూపిస్తుంది.","sw.td2":"<b>కదిలే గడియారాలు నెమ్మదిగా నడుస్తాయి</b>: నౌకలో అన్నీ (గడియారాలు, గుండెలు, వయసు పెరగడం) భూమి నుంచి చూస్తే నెమ్మదిగా సాగుతాయి.","sw.td4":"భూమిపై సమయం = {g} × {t0} {eq} <b>{t} సంవత్సరాలు</b>, కాబట్టి ఆమె తన కవల కంటే {dt} సంవత్సరాలు చిన్నదిగా ఇంటికి వస్తుంది.","sw.tdTry":"ప్రయత్నించు: వేగం v ని 0.999 కి దగ్గరగా తీసుకెళ్లు, రెండు గడియారాల మధ్య తేడా పెరగడం చూడు.","sw.lc1":"{L0} m పొడవున్న (నిశ్చల స్థితిలో కొలిచిన) రాకెట్ {cdef} వేగంతో పక్కనుంచి దూసుకెళ్తుంది.","sw.lc2":"<b>కదిలే వస్తువులు పొట్టిగా కనిపిస్తాయి</b> అవి కదిలే దిశలో, అవి దాటి వెళ్లే వ్యక్తికి. వాటి ఎత్తు, వెడల్పు మారవు.","sw.lc4":"బయటి నుంచి కనిపించే పొడవు = {L0} ÷ {g} {eq} <b>{L} m</b>.","sw.lcTry":"ప్రయత్నించు: వేగం v పెంచు, రాకెట్ తన కదలిక దిశలో నొక్కుకుపోవడం చూడు.","sw.almostNone":"దాదాపు ఏవీ కావు","sw.fewNone":"దాదాపు ఏవీ కావు (0.01% కంటే తక్కువ)","sw.fewOnly":"కేవలం {p}","sw.mu1":"విశ్వ కిరణాలు {h} km ఎత్తులో మ్యూయాన్‌లను (చిన్న, తక్కువ కాలం బతికే కణాలు) తయారు చేస్తాయి. అవి {cdef} వేగంతో కిందికి దూసుకొస్తాయి.","sw.mu2":"ఏ మ్యూయాన్ గుంపులోనైనా సగం <b>వాటి సొంత</b> కాలంలో ప్రతి 1.56 µs (మైక్రోసెకన్లు: సెకనులో పది లక్షల వంతు) కి క్షీణిస్తుంది. కానీ కదిలే గడియారాలు నెమ్మదిగా నడుస్తాయి, కాబట్టి నేల నుంచి చూస్తే అవి ఎక్కువ కాలం ఉంటాయి.","sw.mu3":"ప్రయాణానికి {h} ÷ ({v} × 0.3) = {tl} µs పడుతుంది (కాంతి ప్రతి µs కి 0.3 km వెళ్తుంది). నెమ్మది గడియారాలు లేకపోతే నేలను చేరేవి: {few}.","sw.mu4a":"γ దాదాపు 1 కాబట్టి వాటి గడియారాలు అంతగా నెమ్మదించవు, కాబట్టి చేరేవి: <b>{arr}</b>.","sw.mu4b":"γ = {g} కాబట్టి వాటి గడియారాలు {g} రెట్లు నెమ్మదిగా నడుస్తాయి, కాబట్టి చేరేవి: <b>{arr}</b>.","sw.mu4c":"మ్యూయాన్‌కు గాలి కేవలం {hm} km మందం.","sw.muTry":"ప్రయత్నించు: వేగం v తగ్గించు, తక్కువ మ్యూయాన్‌లు డిటెక్టర్‌ను చేరడం చూడు.","sw.st1":"ఒక రాకెట్ {cdef} వేగంతో భూమిని దాటుతుంది. అవి దాటిన 5 సంవత్సరాల తర్వాత, 4 కాంతి సంవత్సరాల దూరంలో ఒక మెరుపు జరుగుతుంది (కాంతి సంవత్సరం: కాంతి ఒక సంవత్సరంలో వెళ్లే దూరం).","sw.st2":"స్థలకాల చిత్రంలో కాలం పైకి, దూరం అడ్డంగా ఉంటాయి; కాంతి ఎప్పుడూ 45° వద్ద వెళ్తుంది. కదిలే రాకెట్ సొంత కాల, దూర గీతలు {ang}° లోపలికి వాలుతాయి.","sw.negX":"(రుణం = అవతలి వైపు)","sw.negT":"(రుణం = దాటక ముందు)","sw.st4":"రాకెట్‌కు: దూరం = {g} × (4 − {v} × 5) {eqx} {xp} కాంతి సంవత్సరాలు{nx}, కాలం = {g} × (5 − {v} × 4) {eqt} <b>{ct} సంవత్సరాలు</b>{nt}. ఎక్కడ, ఎప్పుడు అనే విషయంలో రాకెట్, భూమి ఏకీభవించవు.","sw.stTry":"ప్రయత్నించు: వేగం v పెంచు, రాకెట్ అక్షాలు 45° కాంతి గీత వైపు ముడుచుకోవడం చూడు.",
  "name":"సాపేక్షత: కాల విస్తరణ, పొడవు సంకోచం, స్థలకాలం, కృష్ణ బిలాలు",
  "fsub":"లోరెంజ్ కారకం γ = 1 ÷ √(1 − v²/c²); కాల విస్తరణ Δt = γΔt₀ (Δt₀ = నిజ కాలం); పొడవు సంకోచం L = L₀ ÷ γ (L₀ = నిజ పొడవు); x′ = γ(x − vt), t′ = γ(t − vx/c²); ష్వార్జ్‌షీల్డ్ వ్యాసార్ధం r = 2GM ÷ c² (ఒక సౌర ద్రవ్యరాశికి 2.95 km)",
  "idea":"న్యూటన్, గెలీలియో వేగాలను నేరుగా కలుపుతారు, కానీ ఐన్‌స్టీన్ రెండు ప్రతిపాదనలు చెబుతాయి: ప్రతి జడత్వ నిర్దేశ చట్రంలో భౌతిక నియమాలు ఒకటే, కాంతి ఎప్పుడూ c వేగంతో ప్రయాణిస్తుంది. అప్పుడు కదిలే గడియారాలు నెమ్మదిగా నడుస్తాయి, కదిలే వస్తువులు కదలిక దిశలో γ రెట్లు చిన్నవిగా ఉంటాయి. సాధారణ సాపేక్షత గురుత్వం, త్వరణం తుల్యమని, ద్రవ్యరాశి స్థలకాలాన్ని వంచుతుందని చెబుతుంది; ద్రవ్యరాశిని r = 2GM ÷ c² లోపలకు కుదిస్తే కాంతి కూడా బయటపడదు.",
  "p.md":"ఏమి చూపాలి","p.v":"వేగం v","p.w":"నౌక లోపల వేగం w","p.t0":"నిజ కాలం Δt₀ (సంవత్సరాలు)","p.L0":"నిజ పొడవు L₀","p.h":"ఎత్తు h","p.M":"ద్రవ్యరాశి M",
  "ex.ship":"🚀 అంతరిక్ష నౌక టార్చ్: గెలీలియో వర్సెస్ ఐన్‌స్టీన్","ex.twin":"👩‍🚀 జంట విరోధాభాసం: ప్రయాణించే జంట","ex.rocket":"🛸 వేగవంతమైన రాకెట్ చిన్నదిగా","ex.muon":"⛰️ కాస్మిక్ కిరణ మ్యూయాన్‌లు నేలకు","ex.st":"📈 రాకెట్ స్థలకాల పటం","ex.bh":"🕳️ కృష్ణ బిలం: ష్వార్జ్‌షీల్డ్ వ్యాసార్ధం",
  "mode.gal":"గెలీలియన్ చట్రాలు, ప్రతిపాదనలు","mode.td":"కాల విస్తరణ","mode.lc":"పొడవు సంకోచం","mode.mu":"మ్యూయాన్ సాక్ష్యం","mode.st":"స్థలకాల పటం","mode.gr":"సాధారణ సాపేక్షత",
  "u.y":"సంవత్సరాలు",
  "v.ug":"గెలీలియన్ వేగం w + v","v.ur":"ఐన్‌స్టీన్ వేగం","v.t":"భూమి గడియారాల కాలం Δt (సంవత్సరాలు)","v.L":"కొలిచిన పొడవు L","v.tl":"ప్రయాణ కాలం (నేల చట్రం)","v.fc":"కాల విస్తరణ లేకుండా మిగిలేవి","v.fr":"కాల విస్తరణతో మిగిలేవి","v.hm":"మ్యూయాన్ చట్రంలో ఎత్తు","v.ang":"అక్షాల వాలు θ","v.rs":"ష్వార్జ్‌షీల్డ్ వ్యాసార్ధం",
  "gal1":"గెలీలియో: వేగాలు కలుస్తాయి, కాబట్టి {v} c నౌకలో {w} c అంటే {ug} c. ఐన్‌స్టీన్: ఫలితం {ur} c; కాంతి (w = 1) ఎప్పుడూ సరిగ్గా c.",
  "gal2":"ప్రతిపాదన 1: ప్రతి జడత్వ (త్వరణం లేని) చట్రంలో భౌతిక నియమాలు ఒకటే. ప్రతిపాదన 2: శూన్యంలో కాంతి ప్రతి పరిశీలకుడికి c వేగంతో వెళుతుంది.",
  "td1":"v = {v} c వద్ద γ = {g}. జంట యొక్క {t0} సంవత్సరాల నిజ కాలం భూమి గడియారాల్లో {t} సంవత్సరాలు: కదిలే గడియారాలు నెమ్మదిస్తాయి.",
  "td2":"కాంతి గడియారంలో కాంతి అదే వేగం c తో వంకర టింకర పొడవైన మార్గంలో వెళ్లాలి, కాబట్టి ప్రతి టిక్ γ రెట్లు ఎక్కువ సమయం పడుతుంది.",
  "lc1":"v = {v} c వద్ద γ = {g}: {L0} m రాకెట్ {L} m గా కొలవబడుతుంది. కదలిక దిశలోని పొడవు మాత్రమే తగ్గుతుంది.",
  "lc2":"నిజ పొడవు L₀ రాకెట్ సొంత చట్రంలో, అది నిశ్చలంగా ఉన్నచోట కొలుస్తారు; మిగతా ప్రతి పరిశీలకుడు దాన్ని చిన్నదిగా కొలుస్తాడు.",
  "mu1":"{v} c వద్ద మ్యూయాన్‌లు {h} km పడటానికి {tl} µs పడుతుంది. 1.56 µs అర్ధ జీవిత కాలంతో {fc} మాత్రమే మిగులుతాయి; γ = {g} తో {fr} నేలను చేరుతాయి, కొలిచినట్లే.",
  "mu2":"మ్యూయాన్ సొంత చట్రంలో దాని గడియారం మామూలే, కానీ వాతావరణం {hm} km కు సంకోచిస్తుంది: ఎన్ని చేరతాయో రెండు దృష్టులూ అంగీకరిస్తాయి.",
  "st1":"రాకెట్ ప్రపంచ రేఖ (దాని ct′ అక్షం), x′ అక్షం కాంతి రేఖ వైపు θ = {ang}° వాలుతాయి. x = 4, ct = 5 వద్ద సంఘటనకు x′ = {xp}, ct′ = {ctp}.",
  "st2":"ఒకే అడ్డ రేఖపై సంఘటనలు భూమికి ఏకకాలికం కానీ రాకెట్‌కు కాదు: ఏకకాలికత సాపేక్షం.",
  "gr1":"{M} సౌర ద్రవ్యరాశిని r = 2GM ÷ c² = {rs} km లోపలకు కుదిస్తే అది కృష్ణ బిలం అవుతుంది: సంఘటన క్షితిజం.",
  "gr2":"తుల్యతా సూత్రం: గురుత్వాన్ని త్వరణం నుండి వేరు చేయలేం. త్వరణంలో ఉన్న రాకెట్‌లో కాంతి వంగుతుంది, కాబట్టి ద్రవ్యరాశి దగ్గర కూడా వంగాలి.",
  "ask.gal":"అడగండి: 30 m/s రైలు హెడ్‌లైట్ వేస్తుంది. ముందు పట్టాలపై ఉన్న వ్యక్తిని కాంతి ఏ వేగంతో చేరుతుంది?",
  "ask.td":"అడగండి: మళ్లీ కలిసినప్పుడు ఏ జంట చిన్నది, పరిస్థితి ఎందుకు సౌష్టవం కాదు?",
  "ask.lc":"అడగండి: రాకెట్ సన్నగా కూడా అవుతుందా? లోపలి వ్యక్తులు ఏదైనా గమనిస్తారా?",
  "ask.mu":"అడగండి: విమానాలపై గడియారాలతో కాల విస్తరణను ఎలా పరీక్షిస్తారు?",
  "ask.st":"అడగండి: ఏ ప్రపంచ రేఖ కూడా ct అక్షం నుండి 45° కంటే ఎక్కువ ఎందుకు వాలలేదు?",
  "ask.gr":"అడగండి: భూమి ష్వార్జ్‌షీల్డ్ వ్యాసార్ధం ఎంత? అది తనంతట తానుగా కృష్ణ బిలం కాగలదా?",
  "x.ship":"నౌక హెడ్‌లైట్ అందరికీ c వేగంతోనే వెలుగుతుంది. మైకెల్సన్, మోర్లీ భూమి కదలికతో కాంతి వేగంలో మార్పు వెతికారు, ఏదీ కనిపించలేదు.",
  "x.twin":"0.8c తో ఒక నక్షత్రానికి వెళ్లి వచ్చిన జంట చిన్న వయసుతో తిరిగి వస్తుంది. జీపీఎస్ ఉపగ్రహాలు ప్రతి రోజూ ప్రత్యేక, సాధారణ సాపేక్షతల కోసం గడియారాలను సరిచేస్తాయి.",
  "x.rocket":"సెర్న్ వంటి త్వరణ యంత్రాల్లో కణాలు వేల γ తో సంకోచిస్తాయి, వాటి జీవిత కాలం పెరుగుతుంది; ఇంజనీర్లు దీన్ని లెక్కిస్తారు.",
  "x.muon":"కాస్మిక్ కిరణాలు గాలిని ఢీకొన్నప్పుడు సుమారు 10–15 km ఎత్తులో మ్యూయాన్‌లు పుడతాయి. పర్వతాలపై, సముద్ర మట్టంలో సంసూచకాలు వాటిని లెక్కించి కాల విస్తరణను నిర్ధారించాయి.",
  "x.st":"స్థలకాల పటాలు కదలికను ప్రపంచ రేఖలుగా చూపుతాయి. వాలిన అక్షాల జంట కదిలే పరిశీలకుడు కొలిచే నిరూపకాలను ఇస్తుంది.",
  "x.bh":"కొన్ని నుండి పదుల సౌర ద్రవ్యరాశుల కృష్ణ బిలాలు పెద్ద నక్షత్రాలు కూలినప్పుడు ఏర్పడతాయి. 2019లో M87 గెలాక్సీలోని కృష్ణ బిలం నీడను చిత్రీకరించారు.",
  "post":"ప్రత్యేక సాపేక్షత: జడత్వ పరిశీలకులందరికీ ఒకే నియమాలు, ఒకే కాంతి వేగం. సాధారణ సాపేక్షత: గురుత్వం అంటే వంగిన స్థలకాలం.",
  "q1gal":"బోర్డుపై: ఒక నౌక {v} c తో కదులుతూ తనకు సాపేక్షంగా {w} c తో ప్రోబ్‌ను ముందుకు విసురుతుంది. భూమి పరిశీలకుడికి దాని వేగాన్ని గెలీలియో పద్ధతిలో, ఐన్‌స్టీన్ పద్ధతిలో కనుగొనండి.",
  "q1td":"బోర్డుపై: ఒక జంట {v} c తో {t0} సంవత్సరాల నిజ కాలం ప్రయాణిస్తుంది. భూమిపై ఎంత కాలం గడుస్తుంది?",
  "q1lc":"బోర్డుపై: {L0} m నిజ పొడవు గల రాకెట్ {v} c తో దాటుతుంది. భూమి నుండి ఎంత పొడవు కొలుస్తారు?",
  "q1mu":"బోర్డుపై: మ్యూయాన్‌లు {h} km ఎత్తులో పుట్టి {v} c తో పడతాయి. నిశ్చలంలో అర్ధ జీవిత కాలం 1.56 µs. ఎంత భాగం నేలను చేరుతుంది?",
  "q1st":"బోర్డుపై: రాకెట్ {v} c తో కదులుతుంది. భూమి చట్రంలో x = 4 కాంతి సంవత్సరాలు, ct = 5 కాంతి సంవత్సరాల వద్ద సంఘటన జరుగుతుంది. రాకెట్ చట్రంలో x′, ct′ కనుగొనండి.",
  "q1gr":"బోర్డుపై: {M} సౌర ద్రవ్యరాశి కృష్ణ బిలం ష్వార్జ్‌షీల్డ్ వ్యాసార్ధం కనుగొనండి. (G = 6.67 × 10⁻¹¹ N m² kg⁻², M☉ = 2 × 10³⁰ kg)",
  "q2":"ఒక జంట తన గడియారం ప్రకారం {t} సంవత్సరాలు {v} c తో ప్రయాణిస్తుంది. భూమిపై ఎన్ని సంవత్సరాలు గడుస్తాయి?",
  "q3":"{L} m నిజ పొడవు గల కడ్డీ తన పొడవు దిశలో {v} c తో కదులుతుంది. నిశ్చల పరిశీలకుడు ఎంత పొడవు కొలుస్తాడు?",
  "q4":"మ్యూయాన్ {v} c తో వెళుతుంది. భూమి చట్రంలో వాతావరణం {h} km మందం. మ్యూయాన్ చట్రంలో అది ఎంత మందం?",
  "q5.sun":"సూర్యుని ష్వార్జ్‌షీల్డ్ వ్యాసార్ధం ఎంత? (1 సౌర ద్రవ్యరాశి)",
  "q5.earth":"భూమి ష్వార్జ్‌షీల్డ్ వ్యాసార్ధం ఎంత? (3 × 10⁻⁶ సౌర ద్రవ్యరాశి)",
  "q5.sirius":"2 సౌర ద్రవ్యరాశుల నక్షత్రం ష్వార్జ్‌షీల్డ్ వ్యాసార్ధం కనుగొనండి.",
  "q5.sgr":"మన గెలాక్సీ కేంద్రంలోని కృష్ణ బిలం ద్రవ్యరాశి సుమారు 4 × 10⁶ సౌర ద్రవ్యరాశులు. దాని ష్వార్జ్‌షీల్డ్ వ్యాసార్ధం కనుగొనండి.",
  "q6":"{v} c రాకెట్ తనకు సాపేక్షంగా {w} c తో ప్రోబ్‌ను ముందుకు పంపుతుంది. గెలీలియో సమాధానాన్ని సాపేక్ష సమాధానంతో పోల్చండి.",
  "c.ground":"భూమి","c.light":"కాంతి","c.ball":"ప్రోబ్","c.galilean":"గెలీలియో:","c.einstein":"ఐన్‌స్టీన్:","c.rest":"నిశ్చలం","c.moving":"కదులుతూ","c.only":"v దిశలో పొడవు మాత్రమే తగ్గుతుంది",
  "c.det":"సంసూచకం","c.nodil":"కాల విస్తరణ లేకుండా","c.dil":"కాల విస్తరణతో","c.muframe":"మ్యూయాన్‌కు వాతావరణం:","c.event":"సంఘటన","c.ly":"ప్రమాణాలు: కాంతి సంవత్సరాలు","c.horizon":"సంఘటన క్షితిజం","c.equiv":"త్వరణం = గురుత్వం","c.sun":"సూర్యుడు","c.earth":"భూమి",
  "c.sgal":"ఎంత వేగంగా కదిలినా ప్రతి పరిశీలకుడికి కాంతి c వేగంతోనే","c.std":"కదిలే గడియారాలు నెమ్మది: Δt = γΔt₀","c.slc":"కదిలే వస్తువులు కదలిక దిశలో చిన్నవి: L = L₀ ÷ γ","c.smu":"న్యూటన్ అనుమతించిన దానికంటే ఎక్కువ మ్యూయాన్‌లు నేలకు: కాల విస్తరణ నిజం","c.sst":"ప్రతి పరిశీలకుడి అక్షాలు వాలుతాయి; కాంతి 45° వద్దే","c.sgr":"ద్రవ్యరాశి స్థలకాలాన్ని వంచుతుంది; r = 2GM ÷ c² లోపల కాంతి తప్పించుకోదు"
 },
 ta:{
   "sw.cdef":"{v} c (c என்பது ஒளியின் வேகம், வினாடிக்கு 300,000 km; அதாவது அதில் {pc}%)","sw.gline":"நீட்சிக் காரணி γ (காமா) = 1 ÷ √(1 − {v} × {v}) = <b>{g}</b> (√ என்றால் வர்க்கமூலம்). அன்றாட வேகங்களில் இது ஏறக்குறையச் சரியாக 1.","sw.galBeam":"ஒரு விண்கலம் {cdef} வேகத்தில் பறக்கிறது. உள்ளிருந்து அது முன்னோக்கி {w} c வேகத்தில் ஒளிக்கற்றையை அனுப்புகிறது.","sw.galProbe":"ஒரு விண்கலம் {cdef} வேகத்தில் பறக்கிறது. உள்ளிருந்து அது முன்னோக்கி {w} c வேகத்தில் ஓர் ஆய்வுக்கலத்தை அனுப்புகிறது.","sw.gal2":"ஐன்ஸ்டீனின் விதி: ஒளி எப்போதும் ஒரே வேகம் c இல் செல்கிறது, எல்லோருக்கும், அவர்கள் எவ்வளவு வேகமாகச் சென்றாலும். எனவே c க்கு அருகிலுள்ள வேகங்களை நேரடியாகக் கூட்ட முடியாது.","sw.gal3":"பழைய (கலிலியோ) முறை: {w} + {v} = {ug} c.","sw.gal3f":"பழைய (கலிலியோ) முறை: {w} + {v} = {ug} c, ஒளியை விட வேகம்: இயலாது.","sw.gal4L":"ஐன்ஸ்டீன் முறை: ({w} + {v}) ÷ (1 + {w} × {v}) {eq} <b>{ur} c</b>: ஒளி இன்னும் சரியாக c.","sw.gal4N":"ஐன்ஸ்டீன் முறை: ({w} + {v}) ÷ (1 + {w} × {v}) {eq} <b>{ur} c</b>: ஒருபோதும் c ஐ விட அதிகம் இல்லை.","sw.galTry":"செய்து பார்: கலத்தின் வேகம் v ஐ உயர்த்தி, கலிலியோவின் பதில் 1 c ஐத் தாண்டுவதையும், ஐன்ஸ்டீனின் பதில் ஒருபோதும் தாண்டாததையும் பார்.","sw.gr1":"{M} சூரிய நிறைகள் (சூரியனின் நிறையைப் போல் {M} மடங்கு) கொண்ட இறந்த விண்மீன் சுருங்கி <b>கருந்துளை</b> ஆகிறது.","sw.gr2":"நிறை வெளியையும் நேரத்தையும் வளைக்கிறது; அந்த வளைவே ஈர்ப்பு. போதுமான நிறையைப் போதுமான சிறிய பந்தில் அழுத்தினால் ஒளி கூட வெளியே வர முடியாது.","sw.gr3":"அந்த அளவு (ஷ்வார்ஸ்சைல்ட் ஆரம்) ஒவ்வொரு சூரிய நிறைக்கும் 2.953 km: 2.953 × {M} {eq} <b>{rs} km</b>. அதன் விளிம்பு நிகழ்வு எல்லை.","sw.gr4a":"சுமார் 3 சூரியன்களை விட இலேசான விண்மீன்கள் ஒருபோதும் கருந்துளையாகச் சுருங்குவதில்லை, எனவே இது வெறும் கற்பனை.","sw.gr4b":"உண்மையான சூரியன் 2.953 km ஐ விட மிகப் பெரியது, எனவே அது கருந்துளை அல்ல.","sw.grTry":"செய்து பார்: நிறை M ஐ இரு மடங்காக்கி, நிகழ்வு எல்லை இரு மடங்கு பெரிதாவதைப் பார்.","sw.td1":"இரட்டையரில் ஒருத்தி {cdef} வேகத்தில் தொலைவு சென்று திரும்புகிறாள். அவளின் சொந்தக் கடிகாரம் பயணத்துக்கு {t0} ஆண்டுகள் காட்டுகிறது.","sw.td2":"<b>நகரும் கடிகாரங்கள் மெதுவாக ஓடுகின்றன</b>: கலத்தில் உள்ள எல்லாமும் (கடிகாரங்கள், இதயங்கள், வயதாதல்) பூமியிலிருந்து பார்க்கும்போது மெதுவாக நடக்கின்றன.","sw.td4":"பூமியில் நேரம் = {g} × {t0} {eq} <b>{t} ஆண்டுகள்</b>, எனவே அவள் தன் இரட்டையை விட {dt} ஆண்டுகள் இளமையாக வீடு திரும்புகிறாள்.","sw.tdTry":"செய்து பார்: வேகம் v ஐ 0.999 க்கு அருகே கொண்டு சென்று, இரண்டு கடிகாரங்களுக்கும் இடையிலான இடைவெளி வளர்வதைப் பார்.","sw.lc1":"{L0} m நீளமுள்ள (ஓய்வில் அளந்த) ஒரு ராக்கெட் {cdef} வேகத்தில் கடந்து செல்கிறது.","sw.lc2":"<b>நகரும் பொருள்கள் குட்டையாகத் தெரிகின்றன</b> அவை நகரும் திசையில், அவை கடந்து செல்லும் ஒருவருக்கு. அவற்றின் உயரமும் அகலமும் மாறுவதில்லை.","sw.lc4":"வெளியிலிருந்து தெரியும் நீளம் = {L0} ÷ {g} {eq} <b>{L} m</b>.","sw.lcTry":"செய்து பார்: வேகம் v ஐ உயர்த்தி, ராக்கெட் தன் இயக்கத் திசையில் நசுங்குவதைப் பார்.","sw.almostNone":"ஏறக்குறைய எதுவும் இல்லை","sw.fewNone":"ஏறக்குறைய எதுவும் இல்லை (0.01% க்குக் கீழ்)","sw.fewOnly":"வெறும் {p}","sw.mu1":"அண்டக் கதிர்கள் {h} km உயரத்தில் மியூயான்களை (சிறிய, குறுகிய ஆயுள் கொண்ட துகள்கள்) உருவாக்குகின்றன. அவை {cdef} வேகத்தில் கீழே பாய்கின்றன.","sw.mu2":"எந்த மியூயான் குழுவிலும் பாதி <b>அவற்றின் சொந்த</b> நேரத்தின் ஒவ்வொரு 1.56 µs (மைக்ரோவினாடிகள்: வினாடியின் பத்து லட்சத்தில் ஒரு பங்கு) இலும் சிதைகிறது. ஆனால் நகரும் கடிகாரங்கள் மெதுவாக ஓடுவதால், தரையிலிருந்து பார்க்கும்போது அவை நீண்ட நேரம் நிலைக்கின்றன.","sw.mu3":"பயணத்துக்கு {h} ÷ ({v} × 0.3) = {tl} µs ஆகிறது (ஒளி ஒவ்வொரு µs இலும் 0.3 km செல்கிறது). மெதுவான கடிகாரங்கள் இல்லாவிட்டால் தரையை அடைவது: {few}.","sw.mu4a":"γ ஏறக்குறைய 1 என்பதால் அவற்றின் கடிகாரங்கள் அரிதாகவே மெதுவாகின்றன, எனவே வந்தடைவது: <b>{arr}</b>.","sw.mu4b":"γ = {g} என்பதால் அவற்றின் கடிகாரங்கள் {g} மடங்கு மெதுவாக ஓடுகின்றன, எனவே வந்தடைவது: <b>{arr}</b>.","sw.mu4c":"மியூயானுக்குக் காற்று வெறும் {hm} km தடிமன்.","sw.muTry":"செய்து பார்: வேகம் v ஐக் குறைத்து, குறைவான மியூயான்கள் உணரியை அடைவதைப் பார்.","sw.st1":"ஒரு ராக்கெட் {cdef} வேகத்தில் பூமியைக் கடக்கிறது. அவை கடந்த 5 ஆண்டுகளுக்குப் பிறகு, 4 ஒளியாண்டுகள் தொலைவில் ஒரு மின்னல் நிகழ்கிறது (ஒளியாண்டு: ஒளி ஓர் ஆண்டில் செல்லும் தொலைவு).","sw.st2":"வெளிநேர வரைபடத்தில் நேரம் மேலேயும் தொலைவு குறுக்காகவும் செல்கின்றன; ஒளி எப்போதும் 45° இல் செல்கிறது. நகரும் ராக்கெட்டின் சொந்த நேர, தொலைவுக் கோடுகள் {ang}° உள்ளே சாய்கின்றன.","sw.negX":"(கழித்தல் = மறுபக்கம்)","sw.negT":"(கழித்தல் = கடப்பதற்கு முன்)","sw.st4":"ராக்கெட்டுக்கு: தொலைவு = {g} × (4 − {v} × 5) {eqx} {xp} ஒளியாண்டுகள்{nx}, நேரம் = {g} × (5 − {v} × 4) {eqt} <b>{ct} ஆண்டுகள்</b>{nt}. எங்கே, எப்போது என்பதில் ராக்கெட்டும் பூமியும் உடன்படவில்லை.","sw.stTry":"செய்து பார்: வேகம் v ஐ உயர்த்தி, ராக்கெட்டின் அச்சுகள் 45° ஒளிக்கோட்டை நோக்கி மடிவதைப் பார்.",
  "name":"சார்பியல்: கால நீட்சி, நீளச் சுருக்கம், வெளிநேரம், கருந்துளைகள்",
  "fsub":"லாரன்ஸ் காரணி γ = 1 ÷ √(1 − v²/c²); கால நீட்சி Δt = γΔt₀ (Δt₀ = சொந்த நேரம்); நீளச் சுருக்கம் L = L₀ ÷ γ (L₀ = சொந்த நீளம்); x′ = γ(x − vt), t′ = γ(t − vx/c²); ஷ்வார்ஸ்சைல்ட் ஆரம் r = 2GM ÷ c² (ஒரு சூரிய நிறைக்கு 2.95 km)",
  "idea":"நியூட்டனும் கலிலியோவும் வேகங்களை நேரடியாகக் கூட்டுகின்றனர்; ஆனால் ஐன்ஸ்டைனின் இரண்டு எடுகோள்கள்: ஒவ்வொரு நிலைம ஆய அமைப்பிலும் இயற்பியல் விதிகள் ஒன்றே, ஒளி எப்போதும் c வேகத்தில் செல்கிறது. அப்போது இயங்கும் கடிகாரங்கள் மெதுவாக ஓடுகின்றன, இயங்கும் பொருள்கள் இயக்கத் திசையில் γ மடங்கு குறுகுகின்றன. பொதுச் சார்பியல் ஈர்ப்பும் முடுக்கமும் சமானம் என்றும் நிறை வெளிநேரத்தை வளைக்கிறது என்றும் கூறுகிறது; நிறையை r = 2GM ÷ c² க்குள் அழுத்தினால் ஒளியும் தப்பாது.",
  "p.md":"எதைக் காட்ட","p.v":"வேகம் v","p.w":"கலத்தினுள் வேகம் w","p.t0":"சொந்த நேரம் Δt₀ (ஆண்டுகள்)","p.L0":"சொந்த நீளம் L₀","p.h":"உயரம் h","p.M":"நிறை M",
  "ex.ship":"🚀 விண்கலத்தின் டார்ச்: கலிலியோ எதிர் ஐன்ஸ்டைன்","ex.twin":"👩‍🚀 இரட்டையர் முரண்: பயணிக்கும் இரட்டை","ex.rocket":"🛸 வேகமான ராக்கெட் குறுகத் தெரிகிறது","ex.muon":"⛰️ அண்டக்கதிர் மியூவான்கள் தரையை அடைகின்றன","ex.st":"📈 ராக்கெட்டின் வெளிநேர வரைபடம்","ex.bh":"🕳️ கருந்துளை: ஷ்வார்ஸ்சைல்ட் ஆரம்",
  "mode.gal":"கலிலியோ ஆய அமைப்புகளும் எடுகோள்களும்","mode.td":"கால நீட்சி","mode.lc":"நீளச் சுருக்கம்","mode.mu":"மியூவான் சான்று","mode.st":"வெளிநேர வரைபடம்","mode.gr":"பொதுச் சார்பியல்",
  "u.y":"ஆண்டுகள்",
  "v.ug":"கலிலியோ வேகம் w + v","v.ur":"ஐன்ஸ்டைன் வேகம்","v.t":"பூமிக் கடிகார நேரம் Δt (ஆண்டுகள்)","v.L":"அளந்த நீளம் L","v.tl":"பயண நேரம் (தரை ஆய அமைப்பு)","v.fc":"கால நீட்சி இன்றி எஞ்சுவது","v.fr":"கால நீட்சியுடன் எஞ்சுவது","v.hm":"மியூவான் அமைப்பில் உயரம்","v.ang":"அச்சுகளின் சாய்வு θ","v.rs":"ஷ்வார்ஸ்சைல்ட் ஆரம்",
  "gal1":"கலிலியோ: வேகங்கள் கூடும்; எனவே {v} c கலத்தினுள் {w} c என்றால் {ug} c. ஐன்ஸ்டைன்: விடை {ur} c; ஒளி (w = 1) எப்போதும் சரியாக c.",
  "gal2":"எடுகோள் 1: ஒவ்வொரு நிலைம (முடுக்கமற்ற) அமைப்பிலும் இயற்பியல் விதிகள் ஒன்றே. எடுகோள் 2: வெற்றிடத்தில் ஒளி ஒவ்வொரு நோக்குநருக்கும் c வேகத்தில் செல்கிறது.",
  "td1":"v = {v} c இல் γ = {g}. இரட்டையின் {t0} ஆண்டுச் சொந்த நேரம் பூமிக் கடிகாரங்களில் {t} ஆண்டுகள்: இயங்கும் கடிகாரங்கள் மெதுவாக ஓடும்.",
  "td2":"ஒளிக் கடிகாரத்தில் ஒளி அதே c வேகத்தில் கோணல் நீண்ட பாதையில் செல்ல வேண்டும்; எனவே ஒவ்வொரு துடிப்பும் γ மடங்கு நேரம் எடுக்கிறது.",
  "lc1":"v = {v} c இல் γ = {g}: {L0} m ராக்கெட் {L} m ஆக அளக்கப்படுகிறது. இயக்கத் திசையிலான நீளம் மட்டுமே குறைகிறது.",
  "lc2":"சொந்த நீளம் L₀ ராக்கெட்டின் சொந்த அமைப்பில், அது ஓய்விலிருக்கும் இடத்தில் அளக்கப்படுகிறது; மற்ற ஒவ்வொரு நோக்குநரும் அதைக் குறைவாக அளக்கிறார்.",
  "mu1":"{v} c இல் மியூவான்கள் {h} km விழ {tl} µs ஆகிறது. 1.56 µs அரை ஆயுளுடன் {fc} மட்டுமே எஞ்சும்; γ = {g} உடன் {fr} தரையை அடைகின்றன, அளந்தபடியே.",
  "mu2":"மியூவானின் சொந்த அமைப்பில் அதன் கடிகாரம் சாதாரணம், ஆனால் வளிமண்டலம் {hm} km ஆகச் சுருங்குகிறது: எத்தனை அடைகின்றன என்பதில் இரு பார்வைகளும் ஒத்துப்போகின்றன.",
  "st1":"ராக்கெட்டின் உலகக் கோடு (அதன் ct′ அச்சு), x′ அச்சு ஒளிக் கோட்டை நோக்கி θ = {ang}° சாய்கின்றன. x = 4, ct = 5 நிகழ்வுக்கு x′ = {xp}, ct′ = {ctp}.",
  "st2":"ஒரே கிடைக்கோட்டிலுள்ள நிகழ்வுகள் பூமிக்கு ஒரே நேரத்தவை, ராக்கெட்டுக்கு அல்ல: ஒருங்கமைவு சார்பானது.",
  "gr1":"{M} சூரிய நிறையை r = 2GM ÷ c² = {rs} km க்குள் அழுத்தினால் அது கருந்துளையாகிறது: நிகழ்வு எல்லை.",
  "gr2":"சமான கோட்பாடு: ஈர்ப்பையும் முடுக்கத்தையும் பிரித்தறிய முடியாது. முடுக்கும் ராக்கெட்டில் ஒளி வளைகிறது; எனவே நிறையின் அருகிலும் வளைய வேண்டும்.",
  "ask.gal":"கேளுங்கள்: 30 m/s தொடர்வண்டி முகப்பு விளக்கை எரிக்கிறது. முன்னே தண்டவாளத்தில் நிற்பவரை ஒளி எந்த வேகத்தில் அடையும்?",
  "ask.td":"கேளுங்கள்: மீண்டும் சந்திக்கும்போது எந்த இரட்டை இளையவர், நிலைமை ஏன் சமச்சீரற்றது?",
  "ask.lc":"கேளுங்கள்: ராக்கெட் மெலியவும் செய்யுமா? உள்ளே இருப்பவர்கள் ஏதாவது உணர்வார்களா?",
  "ask.mu":"கேளுங்கள்: விமானங்களில் கடிகாரங்களைக் கொண்டு கால நீட்சியை எப்படிச் சோதிப்பீர்கள்?",
  "ask.st":"கேளுங்கள்: எந்த உலகக் கோடும் ct அச்சிலிருந்து 45° க்கு மேல் ஏன் சாய முடியாது?",
  "ask.gr":"கேளுங்கள்: பூமியின் ஷ்வார்ஸ்சைல்ட் ஆரம் என்ன? அது தானாகக் கருந்துளையாக முடியுமா?",
  "x.ship":"கலத்தின் முகப்பு விளக்கு அனைவருக்கும் c வேகத்திலேயே ஒளிர்கிறது. மைக்கல்சனும் மோர்லியும் பூமியின் இயக்கத்தால் ஒளி வேகத்தில் மாற்றத்தைத் தேடினர்; எதுவும் இல்லை.",
  "x.twin":"0.8c இல் ஒரு விண்மீனுக்குச் சென்று திரும்பும் இரட்டை இளமையாகத் திரும்புகிறார். ஜிபிஎஸ் செயற்கைக்கோள்கள் ஒவ்வொரு நாளும் சிறப்பு, பொதுச் சார்பியலுக்காகக் கடிகாரங்களைத் திருத்துகின்றன.",
  "x.rocket":"செர்ன் போன்ற முடுக்கிகளில் துகள்கள் ஆயிரக்கணக்கான γ ஆல் சுருங்கி அவற்றின் ஆயுள் நீள்கிறது; பொறியாளர்கள் அதற்கேற்ப வடிவமைக்கின்றனர்.",
  "x.muon":"அண்டக்கதிர்கள் காற்றில் மோதும்போது சுமார் 10–15 km உயரத்தில் மியூவான்கள் உருவாகின்றன. மலைகளிலும் கடல் மட்டத்திலும் உணரிகள் அவற்றை எண்ணிக் கால நீட்சியை உறுதிசெய்தன.",
  "x.st":"வெளிநேர வரைபடங்கள் இயக்கத்தை உலகக் கோடுகளாகக் காட்டுகின்றன. சாய்ந்த அச்சு இணை இயங்கும் நோக்குநர் அளக்கும் ஆயங்களைத் தருகிறது.",
  "x.bh":"சில முதல் பத்துக்கணக்கான சூரிய நிறைக் கருந்துளைகள் பெரிய விண்மீன்கள் சரியும்போது உருவாகின்றன. 2019 இல் M87 விண்மீன் திரளின் கருந்துளை நிழல் படம் எடுக்கப்பட்டது.",
  "post":"சிறப்புச் சார்பியல்: எல்லா நிலைம நோக்குநருக்கும் ஒரே விதிகள், ஒரே ஒளி வேகம். பொதுச் சார்பியல்: ஈர்ப்பு என்பது வளைந்த வெளிநேரம்.",
  "q1gal":"பலகையில்: ஒரு விண்கலம் {v} c இல் சென்று தன்னைப் பொறுத்து {w} c இல் ஒரு ஆய்வுக்கருவியை முன்னே வீசுகிறது. பூமி நோக்குநருக்கு அதன் வேகத்தைக் கலிலியோ முறையிலும் ஐன்ஸ்டைன் முறையிலும் காண்க.",
  "q1td":"பலகையில்: ஓர் இரட்டை {v} c இல் {t0} ஆண்டுச் சொந்த நேரம் பயணிக்கிறார். பூமியில் எவ்வளவு நேரம் கடக்கும்?",
  "q1lc":"பலகையில்: {L0} m சொந்த நீள ராக்கெட் {v} c இல் கடக்கிறது. பூமியிலிருந்து அளக்கும் நீளம் என்ன?",
  "q1mu":"பலகையில்: மியூவான்கள் {h} km உயரத்தில் உருவாகி {v} c இல் விழுகின்றன. ஓய்வில் அரை ஆயுள் 1.56 µs. எவ்வளவு பகுதி தரையை அடையும்?",
  "q1st":"பலகையில்: ராக்கெட் {v} c இல் செல்கிறது. பூமி அமைப்பில் x = 4 ஒளியாண்டு, ct = 5 ஒளியாண்டில் ஒரு நிகழ்வு. ராக்கெட் அமைப்பில் x′, ct′ காண்க.",
  "q1gr":"பலகையில்: {M} சூரிய நிறைக் கருந்துளையின் ஷ்வார்ஸ்சைல்ட் ஆரத்தைக் காண்க. (G = 6.67 × 10⁻¹¹ N m² kg⁻², M☉ = 2 × 10³⁰ kg)",
  "q2":"ஓர் இரட்டை தன் கடிகாரப்படி {t} ஆண்டுகள் {v} c இல் பயணிக்கிறார். பூமியில் எத்தனை ஆண்டுகள் கடக்கும்?",
  "q3":"{L} m சொந்த நீளக் கோல் தன் நீளத் திசையில் {v} c இல் செல்கிறது. நிலையான நோக்குநர் அளக்கும் நீளம் என்ன?",
  "q4":"ஒரு மியூவான் {v} c இல் செல்கிறது. பூமி அமைப்பில் வளிமண்டலம் {h} km தடிமன். மியூவான் அமைப்பில் அது எவ்வளவு தடிமன்?",
  "q5.sun":"சூரியனின் ஷ்வார்ஸ்சைல்ட் ஆரம் என்னவாக இருக்கும்? (1 சூரிய நிறை)",
  "q5.earth":"பூமியின் ஷ்வார்ஸ்சைல்ட் ஆரம் என்னவாக இருக்கும்? (3 × 10⁻⁶ சூரிய நிறை)",
  "q5.sirius":"2 சூரிய நிறை விண்மீனின் ஷ்வார்ஸ்சைல்ட் ஆரத்தைக் காண்க.",
  "q5.sgr":"நம் விண்மீன் திரள் மையக் கருந்துளையின் நிறை சுமார் 4 × 10⁶ சூரிய நிறை. அதன் ஷ்வார்ஸ்சைல்ட் ஆரத்தைக் காண்க.",
  "q6":"{v} c ராக்கெட் தன்னைப் பொறுத்து {w} c இல் ஆய்வுக்கருவியை முன்னே அனுப்புகிறது. கலிலியோ விடையைச் சார்பியல் விடையுடன் ஒப்பிடுக.",
  "c.ground":"பூமி","c.light":"ஒளி","c.ball":"ஆய்வுக்கருவி","c.galilean":"கலிலியோ:","c.einstein":"ஐன்ஸ்டைன்:","c.rest":"ஓய்வில்","c.moving":"இயக்கத்தில்","c.only":"v திசை நீளம் மட்டுமே குறைகிறது",
  "c.det":"உணரி","c.nodil":"கால நீட்சி இன்றி","c.dil":"கால நீட்சியுடன்","c.muframe":"மியூவானுக்கு வளிமண்டலம்:","c.event":"நிகழ்வு","c.ly":"அலகு: ஒளியாண்டு","c.horizon":"நிகழ்வு எல்லை","c.equiv":"முடுக்கம் = ஈர்ப்பு","c.sun":"சூரியன்","c.earth":"பூமி",
  "c.sgal":"எவ்வளவு வேகமாகச் சென்றாலும் ஒவ்வொரு நோக்குநருக்கும் ஒளி c வேகத்திலேயே","c.std":"இயங்கும் கடிகாரங்கள் மெதுவாக: Δt = γΔt₀","c.slc":"இயங்கும் பொருள்கள் இயக்கத் திசையில் குறுகும்: L = L₀ ÷ γ","c.smu":"நியூட்டன் அனுமதிப்பதை விட அதிக மியூவான்கள் தரையில்: கால நீட்சி உண்மை","c.sst":"ஒவ்வொரு நோக்குநரின் அச்சுகளும் சாய்கின்றன; ஒளி 45° இலேயே","c.sgr":"நிறை வெளிநேரத்தை வளைக்கிறது; r = 2GM ÷ c² க்குள் ஒளி தப்பாது"
 },
 kn:{
   "sw.cdef":"{v} c (c ಎಂದರೆ ಬೆಳಕಿನ ವೇಗ, ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ 300,000 km; ಅಂದರೆ ಅದರ {pc}%)","sw.gline":"ಹಿಗ್ಗುವಿಕೆಯ ಅಂಶ γ (ಗಾಮಾ) = 1 ÷ √(1 − {v} × {v}) = <b>{g}</b> (√ ಎಂದರೆ ವರ್ಗಮೂಲ). ದಿನನಿತ್ಯದ ವೇಗಗಳಲ್ಲಿ ಇದು ಬಹುತೇಕ ನಿಖರವಾಗಿ 1.","sw.galBeam":"ಒಂದು ಅಂತರಿಕ್ಷ ನೌಕೆ {cdef} ವೇಗದಲ್ಲಿ ಹಾರುತ್ತದೆ. ಒಳಗಿನಿಂದ ಅದು ಮುಂದಕ್ಕೆ {w} c ವೇಗದಲ್ಲಿ ಬೆಳಕಿನ ಕಿರಣ ಕಳುಹಿಸುತ್ತದೆ.","sw.galProbe":"ಒಂದು ಅಂತರಿಕ್ಷ ನೌಕೆ {cdef} ವೇಗದಲ್ಲಿ ಹಾರುತ್ತದೆ. ಒಳಗಿನಿಂದ ಅದು ಮುಂದಕ್ಕೆ {w} c ವೇಗದಲ್ಲಿ ಒಂದು ಶೋಧಕ ನೌಕೆ ಕಳುಹಿಸುತ್ತದೆ.","sw.gal2":"ಐನ್‌ಸ್ಟೈನ್ ನಿಯಮ: ಬೆಳಕು ಯಾವಾಗಲೂ ಒಂದೇ ವೇಗ c ಯಲ್ಲಿ ಚಲಿಸುತ್ತದೆ, ಎಲ್ಲರಿಗೂ, ಅವರು ಎಷ್ಟೇ ವೇಗವಾಗಿ ಚಲಿಸಿದರೂ. ಆದ್ದರಿಂದ c ಗೆ ಹತ್ತಿರದ ವೇಗಗಳನ್ನು ನೇರವಾಗಿ ಕೂಡಿಸಲಾಗದು.","sw.gal3":"ಹಳೆಯ (ಗೆಲಿಲಿಯೋ) ವಿಧಾನ: {w} + {v} = {ug} c.","sw.gal3f":"ಹಳೆಯ (ಗೆಲಿಲಿಯೋ) ವಿಧಾನ: {w} + {v} = {ug} c, ಬೆಳಕಿಗಿಂತ ವೇಗ: ಅಸಾಧ್ಯ.","sw.gal4L":"ಐನ್‌ಸ್ಟೈನ್ ವಿಧಾನ: ({w} + {v}) ÷ (1 + {w} × {v}) {eq} <b>{ur} c</b>: ಬೆಳಕು ಈಗಲೂ ನಿಖರವಾಗಿ c.","sw.gal4N":"ಐನ್‌ಸ್ಟೈನ್ ವಿಧಾನ: ({w} + {v}) ÷ (1 + {w} × {v}) {eq} <b>{ur} c</b>: ಎಂದಿಗೂ c ಗಿಂತ ಹೆಚ್ಚಲ್ಲ.","sw.galTry":"ಮಾಡಿ ನೋಡು: ನೌಕೆಯ ವೇಗ v ಹೆಚ್ಚಿಸು, ಗೆಲಿಲಿಯೋ ಉತ್ತರ 1 c ದಾಟುವುದನ್ನು, ಐನ್‌ಸ್ಟೈನ್ ಉತ್ತರ ಎಂದಿಗೂ ದಾಟದಿರುವುದನ್ನು ನೋಡು.","sw.gr1":"{M} ಸೌರ ದ್ರವ್ಯರಾಶಿಗಳ (ಸೂರ್ಯನ ದ್ರವ್ಯರಾಶಿಯ {M} ಪಟ್ಟು) ಸತ್ತ ನಕ್ಷತ್ರ ಕುಸಿದು <b>ಕಪ್ಪು ರಂಧ್ರ</b> ಆಗುತ್ತದೆ.","sw.gr2":"ದ್ರವ್ಯರಾಶಿ ದೇಶ ಮತ್ತು ಕಾಲವನ್ನು ಬಾಗಿಸುತ್ತದೆ; ಆ ಬಾಗುವಿಕೆಯೇ ಗುರುತ್ವ. ಸಾಕಷ್ಟು ದ್ರವ್ಯರಾಶಿಯನ್ನು ಸಾಕಷ್ಟು ಚಿಕ್ಕ ಚೆಂಡಿಗೆ ಒತ್ತಿದರೆ ಬೆಳಕೂ ಹೊರಬರಲಾರದು.","sw.gr3":"ಆ ಗಾತ್ರ (ಶ್ವಾರ್ಜ್‌ಶೀಲ್ಡ್ ತ್ರಿಜ್ಯ) ಪ್ರತಿ ಸೂರ್ಯ ದ್ರವ್ಯರಾಶಿಗೆ 2.953 km: 2.953 × {M} {eq} <b>{rs} km</b>. ಅದರ ಅಂಚು ಘಟನಾ ದಿಗಂತ.","sw.gr4a":"ಸುಮಾರು 3 ಸೂರ್ಯರಿಗಿಂತ ಹಗುರವಾದ ನಕ್ಷತ್ರಗಳು ಎಂದಿಗೂ ಕಪ್ಪು ರಂಧ್ರಗಳಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಇದು ಕೇವಲ ಕಲ್ಪನೆ.","sw.gr4b":"ನಿಜವಾದ ಸೂರ್ಯ 2.953 km ಗಿಂತ ಬಹಳ ದೊಡ್ಡದು, ಆದ್ದರಿಂದ ಅದು ಕಪ್ಪು ರಂಧ್ರ ಅಲ್ಲ.","sw.grTry":"ಮಾಡಿ ನೋಡು: ದ್ರವ್ಯರಾಶಿ M ಎರಡು ಪಟ್ಟು ಮಾಡು, ಘಟನಾ ದಿಗಂತ ಎರಡು ಪಟ್ಟು ದೊಡ್ಡದಾಗುವುದನ್ನು ನೋಡು.","sw.td1":"ಅವಳಿಗಳಲ್ಲಿ ಒಬ್ಬಳು {cdef} ವೇಗದಲ್ಲಿ ದೂರ ಹೋಗಿ ಹಿಂದಿರುಗುತ್ತಾಳೆ. ಅವಳ ಸ್ವಂತ ಗಡಿಯಾರ ಪ್ರಯಾಣಕ್ಕೆ {t0} ವರ್ಷಗಳನ್ನು ತೋರಿಸುತ್ತದೆ.","sw.td2":"<b>ಚಲಿಸುವ ಗಡಿಯಾರಗಳು ನಿಧಾನವಾಗಿ ನಡೆಯುತ್ತವೆ</b>: ನೌಕೆಯಲ್ಲಿನ ಎಲ್ಲವೂ (ಗಡಿಯಾರಗಳು, ಹೃದಯಗಳು, ವಯಸ್ಸಾಗುವುದು) ಭೂಮಿಯಿಂದ ನೋಡಿದಾಗ ನಿಧಾನವಾಗಿ ಸಾಗುತ್ತದೆ.","sw.td4":"ಭೂಮಿಯ ಮೇಲಿನ ಸಮಯ = {g} × {t0} {eq} <b>{t} ವರ್ಷಗಳು</b>, ಆದ್ದರಿಂದ ಅವಳು ತನ್ನ ಅವಳಿಗಿಂತ {dt} ವರ್ಷ ಚಿಕ್ಕವಳಾಗಿ ಮನೆಗೆ ಬರುತ್ತಾಳೆ.","sw.tdTry":"ಮಾಡಿ ನೋಡು: ವೇಗ v ಅನ್ನು 0.999 ಹತ್ತಿರ ತೆಗೆದುಕೊಂಡು ಹೋಗು, ಎರಡು ಗಡಿಯಾರಗಳ ನಡುವಿನ ಅಂತರ ಬೆಳೆಯುವುದನ್ನು ನೋಡು.","sw.lc1":"{L0} m ಉದ್ದದ (ನಿಶ್ಚಲ ಸ್ಥಿತಿಯಲ್ಲಿ ಅಳೆದ) ರಾಕೆಟ್ {cdef} ವೇಗದಲ್ಲಿ ಹಾದುಹೋಗುತ್ತದೆ.","sw.lc2":"<b>ಚಲಿಸುವ ವಸ್ತುಗಳು ಗಿಡ್ಡವಾಗಿ ಕಾಣುತ್ತವೆ</b> ಅವು ಚಲಿಸುವ ದಿಕ್ಕಿನಲ್ಲಿ, ಅವು ಹಾದುಹೋಗುವ ವ್ಯಕ್ತಿಗೆ. ಅವುಗಳ ಎತ್ತರ ಮತ್ತು ಅಗಲ ಬದಲಾಗುವುದಿಲ್ಲ.","sw.lc4":"ಹೊರಗಿನಿಂದ ಕಾಣುವ ಉದ್ದ = {L0} ÷ {g} {eq} <b>{L} m</b>.","sw.lcTry":"ಮಾಡಿ ನೋಡು: ವೇಗ v ಹೆಚ್ಚಿಸು, ರಾಕೆಟ್ ತನ್ನ ಚಲನೆಯ ದಿಕ್ಕಿನಲ್ಲಿ ಚಪ್ಪಟೆಯಾಗುವುದನ್ನು ನೋಡು.","sw.almostNone":"ಬಹುತೇಕ ಯಾವುದೂ ಇಲ್ಲ","sw.fewNone":"ಬಹುತೇಕ ಯಾವುದೂ ಇಲ್ಲ (0.01% ಕ್ಕಿಂತ ಕಡಿಮೆ)","sw.fewOnly":"ಕೇವಲ {p}","sw.mu1":"ವಿಶ್ವ ಕಿರಣಗಳು {h} km ಎತ್ತರದಲ್ಲಿ ಮ್ಯೂಯಾನ್‌ಗಳನ್ನು (ಚಿಕ್ಕ, ಅಲ್ಪಾಯು ಕಣಗಳು) ಸೃಷ್ಟಿಸುತ್ತವೆ. ಅವು {cdef} ವೇಗದಲ್ಲಿ ಕೆಳಗೆ ನುಗ್ಗುತ್ತವೆ.","sw.mu2":"ಯಾವುದೇ ಮ್ಯೂಯಾನ್ ಗುಂಪಿನ ಅರ್ಧ <b>ಅವುಗಳ ಸ್ವಂತ</b> ಸಮಯದ ಪ್ರತಿ 1.56 µs (ಮೈಕ್ರೋಸೆಕೆಂಡ್: ಸೆಕೆಂಡಿನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ) ಗೆ ಕ್ಷಯಿಸುತ್ತದೆ. ಆದರೆ ಚಲಿಸುವ ಗಡಿಯಾರಗಳು ನಿಧಾನ, ಆದ್ದರಿಂದ ನೆಲದಿಂದ ನೋಡಿದಾಗ ಅವು ಹೆಚ್ಚು ಕಾಲ ಉಳಿಯುತ್ತವೆ.","sw.mu3":"ಪ್ರಯಾಣಕ್ಕೆ {h} ÷ ({v} × 0.3) = {tl} µs ಬೇಕು (ಬೆಳಕು ಪ್ರತಿ µs ಗೆ 0.3 km ಹೋಗುತ್ತದೆ). ನಿಧಾನ ಗಡಿಯಾರಗಳಿಲ್ಲದಿದ್ದರೆ ನೆಲ ತಲುಪುವುದು: {few}.","sw.mu4a":"γ ಸುಮಾರು 1 ಆದ್ದರಿಂದ ಅವುಗಳ ಗಡಿಯಾರಗಳು ಅಷ್ಟೇನೂ ನಿಧಾನವಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ತಲುಪುವುದು: <b>{arr}</b>.","sw.mu4b":"γ = {g} ಆದ್ದರಿಂದ ಅವುಗಳ ಗಡಿಯಾರಗಳು {g} ಪಟ್ಟು ನಿಧಾನವಾಗಿ ನಡೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ತಲುಪುವುದು: <b>{arr}</b>.","sw.mu4c":"ಮ್ಯೂಯಾನ್‌ಗೆ ಗಾಳಿ ಕೇವಲ {hm} km ದಪ್ಪ.","sw.muTry":"ಮಾಡಿ ನೋಡು: ವೇಗ v ಕಡಿಮೆ ಮಾಡು, ಕಡಿಮೆ ಮ್ಯೂಯಾನ್‌ಗಳು ಶೋಧಕವನ್ನು ತಲುಪುವುದನ್ನು ನೋಡು.","sw.st1":"ಒಂದು ರಾಕೆಟ್ {cdef} ವೇಗದಲ್ಲಿ ಭೂಮಿಯನ್ನು ಹಾದುಹೋಗುತ್ತದೆ. ಅವು ಹಾದುಹೋದ 5 ವರ್ಷಗಳ ನಂತರ, 4 ಬೆಳಕಿನ ವರ್ಷ ದೂರದಲ್ಲಿ ಒಂದು ಮಿಂಚು ಆಗುತ್ತದೆ (ಬೆಳಕಿನ ವರ್ಷ: ಬೆಳಕು ಒಂದು ವರ್ಷದಲ್ಲಿ ಹೋಗುವ ದೂರ).","sw.st2":"ದೇಶಕಾಲ ಚಿತ್ರದಲ್ಲಿ ಸಮಯ ಮೇಲಕ್ಕೆ, ದೂರ ಅಡ್ಡಕ್ಕೆ; ಬೆಳಕು ಯಾವಾಗಲೂ 45° ನಲ್ಲಿ ಹೋಗುತ್ತದೆ. ಚಲಿಸುವ ರಾಕೆಟ್‌ನ ಸ್ವಂತ ಸಮಯ ಮತ್ತು ದೂರದ ಗೆರೆಗಳು {ang}° ಒಳಕ್ಕೆ ವಾಲುತ್ತವೆ.","sw.negX":"(ಋಣ = ಆಚೆಯ ಬದಿ)","sw.negT":"(ಋಣ = ಹಾದುಹೋಗುವ ಮೊದಲು)","sw.st4":"ರಾಕೆಟ್‌ಗೆ: ದೂರ = {g} × (4 − {v} × 5) {eqx} {xp} ಬೆಳಕಿನ ವರ್ಷಗಳು{nx}, ಸಮಯ = {g} × (5 − {v} × 4) {eqt} <b>{ct} ವರ್ಷಗಳು</b>{nt}. ಎಲ್ಲಿ ಮತ್ತು ಯಾವಾಗ ಎಂಬುದರಲ್ಲಿ ರಾಕೆಟ್ ಮತ್ತು ಭೂಮಿ ಒಪ್ಪುವುದಿಲ್ಲ.","sw.stTry":"ಮಾಡಿ ನೋಡು: ವೇಗ v ಹೆಚ್ಚಿಸು, ರಾಕೆಟ್‌ನ ಅಕ್ಷಗಳು 45° ಬೆಳಕಿನ ಗೆರೆಯ ಕಡೆಗೆ ಮಡಚಿಕೊಳ್ಳುವುದನ್ನು ನೋಡು.",
  "name":"ಸಾಪೇಕ್ಷತೆ: ಕಾಲ ಹಿಗ್ಗುವಿಕೆ, ಉದ್ದ ಸಂಕೋಚನ, ದೇಶಕಾಲ ಮತ್ತು ಕಪ್ಪು ರಂಧ್ರಗಳು",
  "fsub":"ಲೊರೆಂಟ್ಸ್ ಅಂಶ γ = 1 ÷ √(1 − v²/c²); ಕಾಲ ಹಿಗ್ಗುವಿಕೆ Δt = γΔt₀ (Δt₀ = ಸ್ವಂತ ಕಾಲ); ಉದ್ದ ಸಂಕೋಚನ L = L₀ ÷ γ (L₀ = ಸ್ವಂತ ಉದ್ದ); x′ = γ(x − vt), t′ = γ(t − vx/c²); ಶ್ವಾರ್ಟ್ಸ್‌ಶೀಲ್ಡ್ ತ್ರಿಜ್ಯ r = 2GM ÷ c² (ಪ್ರತಿ ಸೌರ ದ್ರವ್ಯರಾಶಿಗೆ 2.95 km)",
  "idea":"ನ್ಯೂಟನ್ ಮತ್ತು ಗೆಲಿಲಿಯೋ ವೇಗಗಳನ್ನು ನೇರವಾಗಿ ಕೂಡಿಸುತ್ತಾರೆ; ಆದರೆ ಐನ್‌ಸ್ಟೈನ್‌ನ ಎರಡು ಆಧಾರ ತತ್ವಗಳು ಹೇಳುತ್ತವೆ: ಪ್ರತಿ ಜಡತ್ವ ಚೌಕಟ್ಟಿನಲ್ಲೂ ಭೌತ ನಿಯಮಗಳು ಒಂದೇ, ಬೆಳಕು ಯಾವಾಗಲೂ c ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಆಗ ಚಲಿಸುವ ಗಡಿಯಾರಗಳು ನಿಧಾನವಾಗುತ್ತವೆ, ಚಲಿಸುವ ವಸ್ತುಗಳು ಚಲನೆಯ ದಿಕ್ಕಿನಲ್ಲಿ γ ಪಟ್ಟು ಚಿಕ್ಕದಾಗುತ್ತವೆ. ಸಾಮಾನ್ಯ ಸಾಪೇಕ್ಷತೆ ಗುರುತ್ವ ಮತ್ತು ವೇಗೋತ್ಕರ್ಷ ಸಮಾನ, ದ್ರವ್ಯರಾಶಿ ದೇಶಕಾಲವನ್ನು ಬಾಗಿಸುತ್ತದೆ ಎನ್ನುತ್ತದೆ; ದ್ರವ್ಯರಾಶಿಯನ್ನು r = 2GM ÷ c² ಒಳಗೆ ಹಿಸುಕಿದರೆ ಬೆಳಕೂ ಹೊರಬರದು.",
  "p.md":"ಏನು ತೋರಿಸಬೇಕು","p.v":"ವೇಗ v","p.w":"ನೌಕೆಯೊಳಗಿನ ವೇಗ w","p.t0":"ಸ್ವಂತ ಕಾಲ Δt₀ (ವರ್ಷ)","p.L0":"ಸ್ವಂತ ಉದ್ದ L₀","p.h":"ಎತ್ತರ h","p.M":"ದ್ರವ್ಯರಾಶಿ M",
  "ex.ship":"🚀 ಅಂತರಿಕ್ಷ ನೌಕೆಯ ಟಾರ್ಚ್: ಗೆಲಿಲಿಯೋ ಮತ್ತು ಐನ್‌ಸ್ಟೈನ್","ex.twin":"👩‍🚀 ಅವಳಿ ವಿರೋಧಾಭಾಸ: ಪ್ರಯಾಣಿಸುವ ಅವಳಿ","ex.rocket":"🛸 ವೇಗದ ರಾಕೆಟ್ ಚಿಕ್ಕದಾಗಿ ಕಾಣುತ್ತದೆ","ex.muon":"⛰️ ಕಾಸ್ಮಿಕ್ ಕಿರಣ ಮ್ಯೂಯಾನ್‌ಗಳು ನೆಲ ತಲುಪುತ್ತವೆ","ex.st":"📈 ರಾಕೆಟ್‌ನ ದೇಶಕಾಲ ರೇಖಾಚಿತ್ರ","ex.bh":"🕳️ ಕಪ್ಪು ರಂಧ್ರ: ಶ್ವಾರ್ಟ್ಸ್‌ಶೀಲ್ಡ್ ತ್ರಿಜ್ಯ",
  "mode.gal":"ಗೆಲಿಲಿಯೋ ಚೌಕಟ್ಟುಗಳು ಮತ್ತು ಆಧಾರ ತತ್ವಗಳು","mode.td":"ಕಾಲ ಹಿಗ್ಗುವಿಕೆ","mode.lc":"ಉದ್ದ ಸಂಕೋಚನ","mode.mu":"ಮ್ಯೂಯಾನ್ ಸಾಕ್ಷ್ಯ","mode.st":"ದೇಶಕಾಲ ರೇಖಾಚಿತ್ರ","mode.gr":"ಸಾಮಾನ್ಯ ಸಾಪೇಕ್ಷತೆ",
  "u.y":"ವರ್ಷ",
  "v.ug":"ಗೆಲಿಲಿಯೋ ವೇಗ w + v","v.ur":"ಐನ್‌ಸ್ಟೈನ್ ವೇಗ","v.t":"ಭೂಮಿಯ ಗಡಿಯಾರ ಕಾಲ Δt (ವರ್ಷ)","v.L":"ಅಳೆದ ಉದ್ದ L","v.tl":"ಹಾರಾಟ ಕಾಲ (ನೆಲದ ಚೌಕಟ್ಟು)","v.fc":"ಕಾಲ ಹಿಗ್ಗುವಿಕೆ ಇಲ್ಲದೆ ಉಳಿಯುವುದು","v.fr":"ಕಾಲ ಹಿಗ್ಗುವಿಕೆಯೊಂದಿಗೆ ಉಳಿಯುವುದು","v.hm":"ಮ್ಯೂಯಾನ್ ಚೌಕಟ್ಟಿನಲ್ಲಿ ಎತ್ತರ","v.ang":"ಅಕ್ಷಗಳ ಓರೆ θ","v.rs":"ಶ್ವಾರ್ಟ್ಸ್‌ಶೀಲ್ಡ್ ತ್ರಿಜ್ಯ",
  "gal1":"ಗೆಲಿಲಿಯೋ: ವೇಗಗಳು ಕೂಡುತ್ತವೆ; ಆದ್ದರಿಂದ {v} c ನೌಕೆಯೊಳಗೆ {w} c ಎಂದರೆ {ug} c. ಐನ್‌ಸ್ಟೈನ್: ಫಲಿತಾಂಶ {ur} c; ಬೆಳಕು (w = 1) ಯಾವಾಗಲೂ ನಿಖರ c.",
  "gal2":"ಆಧಾರ ತತ್ವ 1: ಪ್ರತಿ ಜಡತ್ವ (ವೇಗೋತ್ಕರ್ಷವಿಲ್ಲದ) ಚೌಕಟ್ಟಿನಲ್ಲಿ ಭೌತ ನಿಯಮಗಳು ಒಂದೇ. ಆಧಾರ ತತ್ವ 2: ನಿರ್ವಾತದಲ್ಲಿ ಬೆಳಕು ಪ್ರತಿ ವೀಕ್ಷಕನಿಗೂ c ವೇಗದಲ್ಲಿ.",
  "td1":"v = {v} c ನಲ್ಲಿ γ = {g}. ಅವಳಿಯ {t0} ವರ್ಷಗಳ ಸ್ವಂತ ಕಾಲ ಭೂಮಿಯ ಗಡಿಯಾರಗಳಲ್ಲಿ {t} ವರ್ಷ: ಚಲಿಸುವ ಗಡಿಯಾರಗಳು ನಿಧಾನ.",
  "td2":"ಬೆಳಕಿನ ಗಡಿಯಾರದಲ್ಲಿ ಬೆಳಕು ಅದೇ ವೇಗ c ಯಲ್ಲಿ ಅಂಕುಡೊಂಕಿನ ಉದ್ದ ದಾರಿ ಸಾಗಬೇಕು; ಆದ್ದರಿಂದ ಪ್ರತಿ ಟಿಕ್ γ ಪಟ್ಟು ಹೆಚ್ಚು ಕಾಲ.",
  "lc1":"v = {v} c ನಲ್ಲಿ γ = {g}: {L0} m ರಾಕೆಟ್ {L} m ಎಂದು ಅಳೆಯಲಾಗುತ್ತದೆ. ಚಲನೆಯ ದಿಕ್ಕಿನ ಉದ್ದ ಮಾತ್ರ ಕಡಿಮೆಯಾಗುತ್ತದೆ.",
  "lc2":"ಸ್ವಂತ ಉದ್ದ L₀ ಅನ್ನು ರಾಕೆಟ್‌ನ ಸ್ವಂತ ಚೌಕಟ್ಟಿನಲ್ಲಿ, ಅದು ವಿರಾಮದಲ್ಲಿರುವಲ್ಲಿ ಅಳೆಯುತ್ತಾರೆ; ಬೇರೆ ಪ್ರತಿ ವೀಕ್ಷಕನೂ ಅದನ್ನು ಚಿಕ್ಕದಾಗಿ ಅಳೆಯುತ್ತಾನೆ.",
  "mu1":"{v} c ಯಲ್ಲಿ ಮ್ಯೂಯಾನ್‌ಗಳು {h} km ಬೀಳಲು {tl} µs. 1.56 µs ಅರ್ಧಾಯುವಿನಿಂದ {fc} ಮಾತ್ರ ಉಳಿಯುತ್ತಿದ್ದವು; γ = {g} ಯೊಂದಿಗೆ {fr} ನೆಲ ತಲುಪುತ್ತವೆ, ಅಳೆದಂತೆಯೇ.",
  "mu2":"ಮ್ಯೂಯಾನ್‌ನ ಸ್ವಂತ ಚೌಕಟ್ಟಿನಲ್ಲಿ ಅದರ ಗಡಿಯಾರ ಸಾಮಾನ್ಯ, ಆದರೆ ವಾತಾವರಣ {hm} km ಗೆ ಸಂಕುಚಿತ: ಎಷ್ಟು ತಲುಪುತ್ತವೆ ಎಂಬುದರಲ್ಲಿ ಎರಡೂ ನೋಟಗಳು ಒಪ್ಪುತ್ತವೆ.",
  "st1":"ರಾಕೆಟ್‌ನ ವಿಶ್ವ ರೇಖೆ (ಅದರ ct′ ಅಕ್ಷ) ಮತ್ತು x′ ಅಕ್ಷ ಬೆಳಕಿನ ರೇಖೆಯ ಕಡೆಗೆ θ = {ang}° ಓರೆಯಾಗುತ್ತವೆ. x = 4, ct = 5 ಘಟನೆಗೆ x′ = {xp}, ct′ = {ctp}.",
  "st2":"ಒಂದೇ ಅಡ್ಡ ರೇಖೆಯ ಘಟನೆಗಳು ಭೂಮಿಗೆ ಏಕಕಾಲಿಕ, ರಾಕೆಟ್‌ಗೆ ಅಲ್ಲ: ಏಕಕಾಲಿಕತೆ ಸಾಪೇಕ್ಷ.",
  "gr1":"{M} ಸೌರ ದ್ರವ್ಯರಾಶಿಯನ್ನು r = 2GM ÷ c² = {rs} km ಒಳಗೆ ಹಿಸುಕಿದರೆ ಅದು ಕಪ್ಪು ರಂಧ್ರವಾಗುತ್ತದೆ: ಘಟನಾ ದಿಗಂತ.",
  "gr2":"ಸಮಾನತಾ ತತ್ವ: ಗುರುತ್ವವನ್ನು ವೇಗೋತ್ಕರ್ಷದಿಂದ ಬೇರ್ಪಡಿಸಲಾಗದು. ವೇಗೋತ್ಕರ್ಷದ ರಾಕೆಟ್‌ನಲ್ಲಿ ಬೆಳಕು ಬಾಗುತ್ತದೆ; ಆದ್ದರಿಂದ ದ್ರವ್ಯರಾಶಿಯ ಬಳಿಯೂ ಬಾಗಬೇಕು.",
  "ask.gal":"ಕೇಳಿ: 30 m/s ರೈಲು ಮುಂದಿನ ದೀಪ ಹಚ್ಚುತ್ತದೆ. ಮುಂದೆ ಹಳಿಯ ಮೇಲಿರುವವರನ್ನು ಬೆಳಕು ಯಾವ ವೇಗದಲ್ಲಿ ತಲುಪುತ್ತದೆ?",
  "ask.td":"ಕೇಳಿ: ಮತ್ತೆ ಭೇಟಿಯಾದಾಗ ಯಾವ ಅವಳಿ ಕಿರಿಯ, ಮತ್ತು ಸ್ಥಿತಿ ಏಕೆ ಸಮಮಿತಿಯಲ್ಲ?",
  "ask.lc":"ಕೇಳಿ: ರಾಕೆಟ್ ತೆಳುವೂ ಆಗುತ್ತದೆಯೇ? ಒಳಗಿನವರು ಏನಾದರೂ ಗಮನಿಸುತ್ತಾರೆಯೇ?",
  "ask.mu":"ಕೇಳಿ: ವಿಮಾನಗಳಲ್ಲಿ ಗಡಿಯಾರಗಳಿಂದ ಕಾಲ ಹಿಗ್ಗುವಿಕೆಯನ್ನು ಹೇಗೆ ಪರೀಕ್ಷಿಸುತ್ತೀರಿ?",
  "ask.st":"ಕೇಳಿ: ಯಾವ ವಿಶ್ವ ರೇಖೆಯೂ ct ಅಕ್ಷದಿಂದ 45° ಗಿಂತ ಹೆಚ್ಚು ಏಕೆ ಓರೆಯಾಗಲಾರದು?",
  "ask.gr":"ಕೇಳಿ: ಭೂಮಿಯ ಶ್ವಾರ್ಟ್ಸ್‌ಶೀಲ್ಡ್ ತ್ರಿಜ್ಯ ಎಷ್ಟು? ಅದು ತಾನಾಗಿ ಕಪ್ಪು ರಂಧ್ರವಾಗಬಹುದೇ?",
  "x.ship":"ನೌಕೆಯ ಮುಂದಿನ ದೀಪ ಎಲ್ಲರಿಗೂ c ವೇಗದಲ್ಲೇ ಬೆಳಗುತ್ತದೆ. ಮೈಕೆಲ್ಸನ್ ಮತ್ತು ಮೋರ್ಲಿ ಭೂಮಿಯ ಚಲನೆಯಿಂದ ಬೆಳಕಿನ ವೇಗದಲ್ಲಿ ಬದಲಾವಣೆ ಹುಡುಕಿದರು; ಏನೂ ಸಿಗಲಿಲ್ಲ.",
  "x.twin":"0.8c ಯಲ್ಲಿ ಒಂದು ನಕ್ಷತ್ರಕ್ಕೆ ಹೋಗಿ ಬರುವ ಅವಳಿ ಕಿರಿಯವಳಾಗಿ ಮರಳುತ್ತಾಳೆ. ಜಿಪಿಎಸ್ ಉಪಗ್ರಹಗಳು ಪ್ರತಿದಿನ ವಿಶೇಷ ಮತ್ತು ಸಾಮಾನ್ಯ ಸಾಪೇಕ್ಷತೆಗಾಗಿ ಗಡಿಯಾರ ತಿದ್ದುತ್ತವೆ.",
  "x.rocket":"ಸರ್ನ್‌ನಂತಹ ವೇಗವರ್ಧಕಗಳಲ್ಲಿ ಕಣಗಳು ಸಾವಿರಾರು γ ಯಿಂದ ಸಂಕುಚಿಸಿ ಅವುಗಳ ಆಯುಷ್ಯ ಹಿಗ್ಗುತ್ತದೆ; ಎಂಜಿನಿಯರ್‌ಗಳು ಅದಕ್ಕೆ ತಕ್ಕಂತೆ ವಿನ್ಯಾಸ ಮಾಡುತ್ತಾರೆ.",
  "x.muon":"ಕಾಸ್ಮಿಕ್ ಕಿರಣಗಳು ಗಾಳಿಗೆ ಬಡಿದಾಗ ಸುಮಾರು 10–15 km ಎತ್ತರದಲ್ಲಿ ಮ್ಯೂಯಾನ್‌ಗಳು ಹುಟ್ಟುತ್ತವೆ. ಬೆಟ್ಟಗಳ ಮೇಲೆ ಮತ್ತು ಸಮುದ್ರ ಮಟ್ಟದಲ್ಲಿ ಶೋಧಕಗಳು ಎಣಿಸಿ ಕಾಲ ಹಿಗ್ಗುವಿಕೆಯನ್ನು ದೃಢಪಡಿಸಿದವು.",
  "x.st":"ದೇಶಕಾಲ ರೇಖಾಚಿತ್ರಗಳು ಚಲನೆಯನ್ನು ವಿಶ್ವ ರೇಖೆಗಳಾಗಿ ತೋರಿಸುತ್ತವೆ. ಓರೆಯಾದ ಅಕ್ಷಗಳ ಜೋಡಿ ಚಲಿಸುವ ವೀಕ್ಷಕ ಅಳೆಯುವ ನಿರ್ದೇಶಾಂಕಗಳನ್ನು ಕೊಡುತ್ತದೆ.",
  "x.bh":"ಕೆಲವರಿಂದ ಹತ್ತಾರು ಸೌರ ದ್ರವ್ಯರಾಶಿಯ ಕಪ್ಪು ರಂಧ್ರಗಳು ದೊಡ್ಡ ನಕ್ಷತ್ರಗಳು ಕುಸಿದಾಗ ಆಗುತ್ತವೆ. 2019 ರಲ್ಲಿ M87 ನಕ್ಷತ್ರಪುಂಜದ ಕಪ್ಪು ರಂಧ್ರದ ನೆರಳನ್ನು ಚಿತ್ರಿಸಲಾಯಿತು.",
  "post":"ವಿಶೇಷ ಸಾಪೇಕ್ಷತೆ: ಎಲ್ಲ ಜಡತ್ವ ವೀಕ್ಷಕರಿಗೆ ಒಂದೇ ನಿಯಮಗಳು, ಒಂದೇ ಬೆಳಕಿನ ವೇಗ. ಸಾಮಾನ್ಯ ಸಾಪೇಕ್ಷತೆ: ಗುರುತ್ವ ಎಂದರೆ ಬಾಗಿದ ದೇಶಕಾಲ.",
  "q1gal":"ಫಲಕದಲ್ಲಿ: ಒಂದು ನೌಕೆ {v} c ಯಲ್ಲಿ ಚಲಿಸಿ ತನಗೆ ಸಾಪೇಕ್ಷವಾಗಿ {w} c ಯಲ್ಲಿ ಶೋಧ ಸಾಧನವನ್ನು ಮುಂದಕ್ಕೆ ಎಸೆಯುತ್ತದೆ. ಭೂಮಿಯ ವೀಕ್ಷಕನಿಗೆ ಅದರ ವೇಗವನ್ನು ಗೆಲಿಲಿಯೋ ಮತ್ತು ಐನ್‌ಸ್ಟೈನ್ ರೀತಿಯಲ್ಲಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1td":"ಫಲಕದಲ್ಲಿ: ಒಬ್ಬ ಅವಳಿ {v} c ಯಲ್ಲಿ {t0} ವರ್ಷ ಸ್ವಂತ ಕಾಲ ಪ್ರಯಾಣಿಸುತ್ತಾಳೆ. ಭೂಮಿಯಲ್ಲಿ ಎಷ್ಟು ಕಾಲ ಕಳೆಯುತ್ತದೆ?",
  "q1lc":"ಫಲಕದಲ್ಲಿ: {L0} m ಸ್ವಂತ ಉದ್ದದ ರಾಕೆಟ್ {v} c ಯಲ್ಲಿ ಹಾದುಹೋಗುತ್ತದೆ. ಭೂಮಿಯಿಂದ ಅಳೆದ ಉದ್ದ ಎಷ್ಟು?",
  "q1mu":"ಫಲಕದಲ್ಲಿ: ಮ್ಯೂಯಾನ್‌ಗಳು {h} km ಎತ್ತರದಲ್ಲಿ ಹುಟ್ಟಿ {v} c ಯಲ್ಲಿ ಬೀಳುತ್ತವೆ. ವಿರಾಮದಲ್ಲಿ ಅರ್ಧಾಯು 1.56 µs. ಎಷ್ಟು ಭಾಗ ನೆಲ ತಲುಪುತ್ತದೆ?",
  "q1st":"ಫಲಕದಲ್ಲಿ: ರಾಕೆಟ್ {v} c ಯಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಭೂಮಿಯ ಚೌಕಟ್ಟಿನಲ್ಲಿ x = 4 ಬೆಳಕಿನ ವರ್ಷ, ct = 5 ಬೆಳಕಿನ ವರ್ಷದಲ್ಲಿ ಘಟನೆ. ರಾಕೆಟ್ ಚೌಕಟ್ಟಿನಲ್ಲಿ x′, ct′ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1gr":"ಫಲಕದಲ್ಲಿ: {M} ಸೌರ ದ್ರವ್ಯರಾಶಿಯ ಕಪ್ಪು ರಂಧ್ರದ ಶ್ವಾರ್ಟ್ಸ್‌ಶೀಲ್ಡ್ ತ್ರಿಜ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ. (G = 6.67 × 10⁻¹¹ N m² kg⁻², M☉ = 2 × 10³⁰ kg)",
  "q2":"ಒಬ್ಬ ಅವಳಿ ತನ್ನ ಗಡಿಯಾರದ ಪ್ರಕಾರ {t} ವರ್ಷ {v} c ಯಲ್ಲಿ ಪ್ರಯಾಣಿಸುತ್ತಾಳೆ. ಭೂಮಿಯಲ್ಲಿ ಎಷ್ಟು ವರ್ಷ ಕಳೆಯುತ್ತವೆ?",
  "q3":"{L} m ಸ್ವಂತ ಉದ್ದದ ಸರಳು ತನ್ನ ಉದ್ದದ ದಿಕ್ಕಿನಲ್ಲಿ {v} c ಯಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಸ್ಥಿರ ವೀಕ್ಷಕ ಎಷ್ಟು ಉದ್ದ ಅಳೆಯುತ್ತಾನೆ?",
  "q4":"ಒಂದು ಮ್ಯೂಯಾನ್ {v} c ಯಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಭೂಮಿಯ ಚೌಕಟ್ಟಿನಲ್ಲಿ ವಾತಾವರಣ {h} km ದಪ್ಪ. ಮ್ಯೂಯಾನ್ ಚೌಕಟ್ಟಿನಲ್ಲಿ ಎಷ್ಟು ದಪ್ಪ?",
  "q5.sun":"ಸೂರ್ಯನ ಶ್ವಾರ್ಟ್ಸ್‌ಶೀಲ್ಡ್ ತ್ರಿಜ್ಯ ಎಷ್ಟು? (1 ಸೌರ ದ್ರವ್ಯರಾಶಿ)",
  "q5.earth":"ಭೂಮಿಯ ಶ್ವಾರ್ಟ್ಸ್‌ಶೀಲ್ಡ್ ತ್ರಿಜ್ಯ ಎಷ್ಟು? (3 × 10⁻⁶ ಸೌರ ದ್ರವ್ಯರಾಶಿ)",
  "q5.sirius":"2 ಸೌರ ದ್ರವ್ಯರಾಶಿಯ ನಕ್ಷತ್ರದ ಶ್ವಾರ್ಟ್ಸ್‌ಶೀಲ್ಡ್ ತ್ರಿಜ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5.sgr":"ನಮ್ಮ ನಕ್ಷತ್ರಪುಂಜದ ಕೇಂದ್ರದ ಕಪ್ಪು ರಂಧ್ರ ಸುಮಾರು 4 × 10⁶ ಸೌರ ದ್ರವ್ಯರಾಶಿ. ಅದರ ಶ್ವಾರ್ಟ್ಸ್‌ಶೀಲ್ಡ್ ತ್ರಿಜ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6":"{v} c ರಾಕೆಟ್ ತನಗೆ ಸಾಪೇಕ್ಷವಾಗಿ {w} c ಯಲ್ಲಿ ಶೋಧ ಸಾಧನವನ್ನು ಮುಂದಕ್ಕೆ ಹಾರಿಸುತ್ತದೆ. ಗೆಲಿಲಿಯೋ ಉತ್ತರವನ್ನು ಸಾಪೇಕ್ಷ ಉತ್ತರದೊಂದಿಗೆ ಹೋಲಿಸಿ.",
  "c.ground":"ಭೂಮಿ","c.light":"ಬೆಳಕು","c.ball":"ಶೋಧ ಸಾಧನ","c.galilean":"ಗೆಲಿಲಿಯೋ:","c.einstein":"ಐನ್‌ಸ್ಟೈನ್:","c.rest":"ವಿರಾಮದಲ್ಲಿ","c.moving":"ಚಲಿಸುತ್ತಾ","c.only":"v ದಿಕ್ಕಿನ ಉದ್ದ ಮಾತ್ರ ಕಡಿಮೆ",
  "c.det":"ಶೋಧಕ","c.nodil":"ಕಾಲ ಹಿಗ್ಗುವಿಕೆ ಇಲ್ಲದೆ","c.dil":"ಕಾಲ ಹಿಗ್ಗುವಿಕೆಯೊಂದಿಗೆ","c.muframe":"ಮ್ಯೂಯಾನ್‌ಗೆ ವಾತಾವರಣ:","c.event":"ಘಟನೆ","c.ly":"ಘಟಕ: ಬೆಳಕಿನ ವರ್ಷ","c.horizon":"ಘಟನಾ ದಿಗಂತ","c.equiv":"ವೇಗೋತ್ಕರ್ಷ = ಗುರುತ್ವ","c.sun":"ಸೂರ್ಯ","c.earth":"ಭೂಮಿ",
  "c.sgal":"ಎಷ್ಟು ವೇಗವಾಗಿ ಚಲಿಸಿದರೂ ಪ್ರತಿ ವೀಕ್ಷಕನಿಗೂ ಬೆಳಕು c ವೇಗದಲ್ಲೇ","c.std":"ಚಲಿಸುವ ಗಡಿಯಾರಗಳು ನಿಧಾನ: Δt = γΔt₀","c.slc":"ಚಲಿಸುವ ವಸ್ತುಗಳು ಚಲನೆಯ ದಿಕ್ಕಿನಲ್ಲಿ ಚಿಕ್ಕವು: L = L₀ ÷ γ","c.smu":"ನ್ಯೂಟನ್ ಅನುಮತಿಸುವುದಕ್ಕಿಂತ ಹೆಚ್ಚು ಮ್ಯೂಯಾನ್ ನೆಲಕ್ಕೆ: ಕಾಲ ಹಿಗ್ಗುವಿಕೆ ನಿಜ","c.sst":"ಪ್ರತಿ ವೀಕ್ಷಕನ ಅಕ್ಷಗಳು ಓರೆ; ಬೆಳಕು 45° ಯಲ್ಲೇ","c.sgr":"ದ್ರವ್ಯರಾಶಿ ದೇಶಕಾಲ ಬಾಗಿಸುತ್ತದೆ; r = 2GM ÷ c² ಒಳಗೆ ಬೆಳಕು ಹೊರಬರದು"
 }
},
kw:{
  en:{law:["relativity","time dilation","length contraction","lorentz factor","lorentz transformation","muon","spacetime diagram","space-time","schwarzschild radius","event horizon","equivalence principle","einstein's postulates","galilean transformation","inertial frame","proper time","proper length","twin paradox"],
    ex:{ship:["shines a torch","torch forward","headlight","galilean addition","postulates"],twin:["twin paradox","astronaut twin","travelling twin","twin"],rocket:["rocket flying past","m rocket","contraction of a"],muon:["muon","cosmic-ray muon","reach the ground"],st:["spacetime diagram","space-time diagram","worldline","lorentz transformation of an event"],bh:["black hole","schwarzschild","event horizon"]},
    rlx:["relativity","time dilation","length contraction","lorentz","muon","spacetime","schwarzschild","event horizon","equivalence principle","twin paradox","proper time","inertial frame","galilean transformation"],
    mgal:["galilean","postulate","torch","headlight"],mtd:["time dilation","twin"],mlc:["length contraction","contraction"],mmu:["muon"],mst:["spacetime","space-time","worldline","lorentz transformation"],mgr:["black hole","schwarzschild","equivalence principle","event horizon"]},
  es:{law:["relatividad","dilatación del tiempo","contracción de la longitud","factor de lorentz","transformación de lorentz","muon","muón","diagrama espacio-tiempo","radio de schwarzschild","horizonte de sucesos","principio de equivalencia","postulados de einstein","sistema inercial","tiempo propio","paradoja de los gemelos"],
    ex:{ship:["linterna","faro","postulados","galileo"],twin:["gemelo","gemela","astronauta"],rocket:["cohete de","pasa a"],muon:["muon","muón","rayos cósmicos"],st:["diagrama espacio","línea de universo","transformación de lorentz"],bh:["agujero negro","schwarzschild"]},
    rlx:["relatividad","dilatación del tiempo","contracción de la longitud","lorentz","muon","muón","espacio-tiempo","schwarzschild","agujero negro","principio de equivalencia","gemelos"],
    mgal:["galileo","postulado","linterna"],mtd:["dilatación","gemel"],mlc:["contracción"],mmu:["muon","muón"],mst:["espacio-tiempo","espacio tiempo","línea de universo"],mgr:["agujero negro","schwarzschild","equivalencia"]},
  hi:{law:["आपेक्षिकता","काल वृद्धि","लंबाई संकुचन","लॉरेंट्ज़","म्यूऑन","दिक्काल","श्वार्ज़शील्ड","घटना क्षितिज","तुल्यता सिद्धांत","आइंस्टाइन के अभिगृहीत","जड़त्वीय निर्देश तंत्र","उचित काल","जुड़वाँ विरोधाभास"],
    ex:{ship:["टॉर्च","अंतरिक्ष यान","अभिगृहीत"],twin:["जुड़वाँ","अंतरिक्ष यात्री"],rocket:["रॉकेट"],muon:["म्यूऑन"],st:["दिक्काल आरेख","विश्व रेखा"],bh:["कृष्ण विवर","श्वार्ज़शील्ड"]},
    rlx:["आपेक्षिकता","काल वृद्धि","लंबाई संकुचन","लॉरेंट्ज़","म्यूऑन","दिक्काल","श्वार्ज़शील्ड","तुल्यता सिद्धांत","जुड़वाँ विरोधाभास"],
    mgal:["गैलीलियो","अभिगृहीत","टॉर्च"],mtd:["काल वृद्धि","जुड़वाँ"],mlc:["लंबाई संकुचन"],mmu:["म्यूऑन"],mst:["दिक्काल आरेख","विश्व रेखा"],mgr:["कृष्ण विवर","श्वार्ज़शील्ड","तुल्यता"]},
  te:{law:["సాపేక్షత","కాల విస్తరణ","పొడవు సంకోచం","లోరెంజ్","మ్యూయాన్","స్థలకాల","ష్వార్జ్‌షీల్డ్","సంఘటన క్షితిజ","తుల్యతా సూత్ర","ఐన్‌స్టీన్ ప్రతిపాదన","జడత్వ చట్ర","నిజ కాలం","జంట విరోధాభాస"],
    ex:{ship:["టార్చ్","అంతరిక్ష నౌక","ప్రతిపాదన"],twin:["జంట","వ్యోమగామి"],rocket:["రాకెట్"],muon:["మ్యూయాన్"],st:["స్థలకాల పటం","ప్రపంచ రేఖ"],bh:["కృష్ణ బిలం","ష్వార్జ్‌షీల్డ్"]},
    rlx:["సాపేక్షత","కాల విస్తరణ","పొడవు సంకోచం","లోరెంజ్","మ్యూయాన్","స్థలకాల","ష్వార్జ్‌షీల్డ్","తుల్యతా","జంట విరోధాభాస"],
    mgal:["గెలీలియో","ప్రతిపాదన","టార్చ్"],mtd:["కాల విస్తరణ","జంట"],mlc:["పొడవు సంకోచం"],mmu:["మ్యూయాన్"],mst:["స్థలకాల","ప్రపంచ రేఖ"],mgr:["కృష్ణ బిలం","ష్వార్జ్‌షీల్డ్","తుల్యతా"]},
  ta:{law:["சார்பியல்","கால நீட்சி","நீளச் சுருக்கம்","லாரன்ஸ்","மியூவான்","வெளிநேர","ஷ்வார்ஸ்சைல்ட்","நிகழ்வு எல்லை","சமான கோட்பாடு","ஐன்ஸ்டைன் எடுகோள்","நிலைம ஆய","சொந்த நேரம்","இரட்டையர் முரண்"],
    ex:{ship:["டார்ச்","விண்கலம்","எடுகோள்"],twin:["இரட்டை","விண்வெளி வீர"],rocket:["ராக்கெட்"],muon:["மியூவான்"],st:["வெளிநேர வரைபடம்","உலகக் கோடு"],bh:["கருந்துளை","ஷ்வார்ஸ்சைல்ட்"]},
    rlx:["சார்பியல்","கால நீட்சி","நீளச் சுருக்கம்","லாரன்ஸ்","மியூவான்","வெளிநேர","ஷ்வார்ஸ்சைல்ட்","சமான கோட்பாடு","இரட்டையர் முரண்"],
    mgal:["கலிலியோ","எடுகோள்","டார்ச்"],mtd:["கால நீட்சி","இரட்டை"],mlc:["நீளச் சுருக்கம்"],mmu:["மியூவான்"],mst:["வெளிநேர","உலகக் கோடு"],mgr:["கருந்துளை","ஷ்வார்ஸ்சைல்ட்","சமான"]},
  kn:{law:["ಸಾಪೇಕ್ಷತೆ","ಕಾಲ ಹಿಗ್ಗುವಿಕೆ","ಉದ್ದ ಸಂಕೋಚನ","ಲೊರೆಂಟ್ಸ್","ಮ್ಯೂಯಾನ್","ದೇಶಕಾಲ","ಶ್ವಾರ್ಟ್ಸ್‌ಶೀಲ್ಡ್","ಘಟನಾ ದಿಗಂತ","ಸಮಾನತಾ ತತ್ವ","ಐನ್‌ಸ್ಟೈನ್ ಆಧಾರ ತತ್ವ","ಜಡತ್ವ ಚೌಕಟ್ಟು","ಸ್ವಂತ ಕಾಲ","ಅವಳಿ ವಿರೋಧಾಭಾಸ"],
    ex:{ship:["ಟಾರ್ಚ್","ಅಂತರಿಕ್ಷ ನೌಕೆ","ಆಧಾರ ತತ್ವ"],twin:["ಅವಳಿ","ಗಗನಯಾತ್ರಿ"],rocket:["ರಾಕೆಟ್"],muon:["ಮ್ಯೂಯಾನ್"],st:["ದೇಶಕಾಲ ರೇಖಾಚಿತ್ರ","ವಿಶ್ವ ರೇಖೆ"],bh:["ಕಪ್ಪು ರಂಧ್ರ","ಶ್ವಾರ್ಟ್ಸ್‌ಶೀಲ್ಡ್"]},
    rlx:["ಸಾಪೇಕ್ಷತೆ","ಕಾಲ ಹಿಗ್ಗುವಿಕೆ","ಉದ್ದ ಸಂಕೋಚನ","ಲೊರೆಂಟ್ಸ್","ಮ್ಯೂಯಾನ್","ದೇಶಕಾಲ","ಶ್ವಾರ್ಟ್ಸ್‌ಶೀಲ್ಡ್","ಸಮಾನತಾ ತತ್ವ","ಅವಳಿ ವಿರೋಧಾಭಾಸ"],
    mgal:["ಗೆಲಿಲಿಯೋ","ಆಧಾರ ತತ್ವ","ಟಾರ್ಚ್"],mtd:["ಕಾಲ ಹಿಗ್ಗುವಿಕೆ","ಅವಳಿ"],mlc:["ಉದ್ದ ಸಂಕೋಚನ"],mmu:["ಮ್ಯೂಯಾನ್"],mst:["ದೇಶಕಾಲ","ವಿಶ್ವ ರೇಖೆ"],mgr:["ಕಪ್ಪು ರಂಧ್ರ","ಶ್ವಾರ್ಟ್ಸ್‌ಶೀಲ್ಡ್","ಸಮಾನತಾ"]}
}
});
})(window.TB);
