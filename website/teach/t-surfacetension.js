// Surface Tension (F = γL) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='surfacetension', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const G=9.8, IDS=['strider','leaf','soap','needle','wick','soda'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'needle';
// views: pull along an edge (F = γL) · capillary rise with the angle of contact · excess pressure inside a curved surface
const MO=['F = γL','h = 2γcosθ/ρgr','ΔP = 2γ/r'], moi=v=>Math.max(0,MO.indexOf(v)), D0={mo:MO[0],r:0.5,th:0,rho:1000};
const RHO_RE=/(\d+(?:\.\d+)?)\s*kg\s*\/\s*m/;
const fm=x=>fmt(x,Math.abs(x)<0.1?4:undefined);   // small forces in mN keep their digits
const GAM_RE=/(\d+(?:\.\d+)?)\s*(m?n\s*\/\s*m\b(?!\s*[²2])|dynes?\s*\/\s*cm)/;
const LEN_RE=/(\d+(?:\.\d+)?)\s*(mm|cm|सेमी|सें\.मी|సెం\.మీ|సెం|செ\.மீ|சென்டிமீ|ಸೆಂ\.ಮೀ|ಸೆಂ|मिमी|మి\.మీ|மி\.மீ|ಮಿ\.ಮೀ)/;
const MG_RE=/(\d+(?:\.\d+)?)\s*(mg\b|milligram|मिलीग्राम|మి\.గ్రా|మిల్లీగ్రాము|மி\.கி|மில்லிகிராம்|ಮಿ\.ಗ್ರಾಂ|ಮಿಲಿಗ್ರಾಂ)/;
TB.topic({
id:ID, subj:'phy', ord:5.8, short:"F = γL",
hint:[],
route:[{kw:'sb', s:30}],   // surface-tension words beat Archimedes' "float/sink", Soaps' "soap" and Interference's "soap film"
formula:'F = γ × L',
params:{ gam:{l:'p.gam',u:'N/m',min:0.01,max:0.6,step:0.001}, L:{l:'p.L',u:'cm',min:0.1,max:100,step:0.1}, m:{l:'p.m',u:'g',min:0.001,max:50,step:0.001},
  mo:{l:'p.mo',choice:MO}, r:{l:'p.r',u:'mm',min:0.05,max:10,step:0.01}, th:{l:'p.th',u:'°',min:0,max:180,step:1}, rho:{l:'p.rho',u:'kg/m³',min:500,max:14000,step:10} },
examples:[
  {id:'strider',set:Object.assign({gam:0.072,L:4,m:0.01},D0)},
  {id:'leaf',set:Object.assign({gam:0.072,L:0.9,m:0.05},D0)},
  {id:'soap',set:Object.assign({gam:0.025,L:10,m:0.2},D0)},
  {id:'needle',set:Object.assign({gam:0.072,L:7,m:0.25},D0)},
  {id:'wick',set:{gam:0.032,L:1,m:0.01,mo:MO[1],r:0.1,th:0,rho:900}},
  {id:'soda',set:{gam:0.072,L:1,m:0.01,mo:MO[2],r:0.5,th:0,rho:1000}}
],
calc(p){ const F=p.gam*p.L/100*1000, W=p.m/1000*G*1000, k=W>0?F/W:Infinity, mmax=F/G;
  const rm=Math.max(+p.r||0.5,0.01)/1000, th=clamp(+p.th||0,0,180), rho=Math.max(+p.rho||1000,1), cs=Math.cos(th*RAD), h=2*p.gam*cs/(rho*G*rm)*100;   // h in cm (negative = pushed down)
  const P=2*p.gam/rm, A=4*Math.PI*rm*rm;
  return {F,W,k,ok:F>=W,mmax,mo:moi(p.mo),th,cs,h,h2:h/2,P,Pb:2*P,A,E:p.gam*A*1e6,Ef:p.gam*2*(p.L/100)*0.01*1000}; },   // forces in mN, mmax in g
vals(p,r,ex){
  if(r.mo===1) return [[tx('v.h'),fmt(r.h,3)+' cm'],['cos θ',fmt(r.cs,3)],[tx('v.men'),tx(r.th<90?'c.concave':r.th>90?'c.convex':'c.flat')],[tx('v.h2'),fmt(r.h2,3)+' cm'],[tx('v.Pc'),fmt(r.P)+' Pa']];
  if(r.mo===2) return [[tx('v.P'),fmt(r.P)+' Pa'],[tx('v.Pb'),fmt(r.Pb)+' Pa'],[tx('v.P2'),fmt(2*r.P)+' Pa'],[tx('v.A'),fmt(r.A*1e6,3)+' mm²'],[tx('v.E'),fmt(r.E,3)+' µJ']];
  return [[tx('v.F'),fm(r.F)+' mN'],[tx('v.W'),fm(r.W)+' mN'],[tx('v.k'),fmt(r.k)],[tx('v.ok'),tx(r.ok?'c.yes':'c.no')],[tx('v.mmax'),fm(r.mmax)+' g'],[tx('v.soapF'),fm(0.025*p.L/100*1000)+' mN']]; },
simple(p,r,ex){ const id=idOf(ex), out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈';
  const g=fmt(p.gam,3), sk=`(how hard the surface "skin" pulls on each metre of edge)`, mn=v=>String(v).replace('-','−');
  if(r.mo===1){ const rm=p.r/1000, h=fmt(r.h,3);
    out.push((id==='wick'?`Lamp oil climbs the thin gaps in a wick, each like a tube ${fmt(p.r)} mm across from middle to side (its radius).`:`A thin glass tube of radius ${fmt(p.r)} mm (middle to side) stands in a liquid.`)+` The liquid's surface tension is ${g} N/m ${sk} and its density is ${fmt(p.rho)} kg per m³.`);
    out.push(`A liquid's surface acts like a stretched skin. In a thin tube it grabs the wall and pulls the liquid <b>up</b> if the liquid wets the wall. The thinner the tube, the higher it climbs.`);
    out.push(`The contact angle is ${fmt(r.th)}° (0° = it wets the wall fully, above 90° = it avoids the wall). Its "cos" factor is ${mn(fmt(r.cs,3))}: 1 at 0°, 0 at 90°, below zero past 90°.`);
    out.push(`Rise = 2 × ${g} × ${mn(fmt(r.cs,3))} ÷ (${fmt(p.rho)} × 9.8 × ${fmt(rm,5)} m) ${eq(100*2*p.gam*pr(fmt(r.cs,3))/(p.rho*9.8*rm),h)} <b>${mn(h)} cm</b>`
      +(Math.abs(r.h)<1e-6?`: flat, no rise at all.`:r.h<0?`: the minus means it is pushed <b>down</b>, as mercury is in glass.`:`. In a tube twice as wide it would rise only ${fmt(r.h2,3)} cm.`));
    out.push(`Try it: halve the radius slider and watch the liquid column climb twice as high.`);
    return out; }
  if(r.mo===2){ const rm=p.r/1000;
    out.push((id==='soda'?`A gas bubble in a fizzy drink`:`A tiny bubble in a liquid`)+` has a radius of ${fmt(p.r)} mm (middle to edge). The liquid's surface tension is ${g} N/m ${sk}.`);
    out.push(`A curved surface skin <b>squeezes</b> what is inside, so the pressure in a bubble is higher than outside. The smaller the bubble, the harder it is squeezed.`);
    out.push(`Extra pressure = 2 × ${g} ÷ ${fmt(rm,5)} m ${eq(2*p.gam/rm,fmt(r.P))} <b>${fmt(r.P)} Pa</b> (pascals: newtons on each square metre).`);
    out.push(`A soap bubble in air has two surfaces (inside and outside), so it gets double: ${fmt(r.Pb)} Pa.`);
    out.push(`Try it: make the radius smaller and watch the extra pressure grow.`);
    return out; }
  const L=fmt(p.L), m=fmt(p.m,p.m<0.01?3:undefined), F=fm(r.F), W=fm(r.W);
  out.push(({strider:`A water strider (a pond insect) of ${m} g stands on a pond; its legs touch the water along ${L} cm in total.`,leaf:`A water drop of ${m} g hangs from a leaf tip, held along an edge of ${L} cm.`,
    soap:`A soap film on a wire frame holds a ${m} g wire, along an edge of ${L} cm (both faces of the film counted).`,needle:`A ${m} g steel needle lies on water, touching it along ${L} cm.`}[id]||`An object of ${m} g touches a liquid along ${L} cm.`)
    +` (g: grams; cm: centimetres.) The surface tension is ${g} N/m ${sk}.`);
  out.push(`A liquid's surface acts like a stretched <b>skin</b>: the molecules at the top are pulled inward by their neighbours. Along every edge it touches, the skin pulls with <b>surface tension × length</b>.`);
  out.push(`Skin pull = ${g} × ${fmt(p.L/100,4)} m = <b>${F} mN</b> (millinewtons: thousandths of a newton). Weight = ${m} g × 9.8 ${eq(pr(m)*9.8,W)} <b>${W} mN</b>.`);
  out.push(r.ok?`The pull is bigger, ${fmt(r.k)} times the weight, so <b>the surface holds it</b>.`+(id==='leaf'?` A drop heavier than ${fm(r.mmax)} g would fall.`:'')
    :`The pull is smaller than the weight, so <b>the surface gives way</b>`+(id==='leaf'?` and the drop falls.`:` and it sinks.`));
  out.push(`Try it: lower the surface tension to 0.025 (soapy water) and watch "the surface holds it" change.`);
  return out; },
talk(p,r,ex){ const id=idOf(ex), Fs=0.025*p.L/100*1000, k={h:fmt(r.h,3),r:fmt(p.r),th:fmt(r.th),h2:fmt(r.h2,3),P:fmt(r.P),Pb:fmt(r.Pb),A:fmt(r.A*1e6,3),E:fmt(r.E,3)};
  if(r.mo===1) return [tx(r.h>=0?'c1':'c1d',k),tx('c2',k),tx('c3',k),tx('c4'),tx('t4.wick')];
  if(r.mo===2) return [tx('p1',k),tx('p2',k),tx('p3'),tx('p4',k),tx('t4.soda',k)];
  return [tx(r.ok?'t1':'t1b',{L:fmt(p.L),F:fm(r.F),W:fm(r.W),k:fmt(r.k)}), tx('t2'), tx('t3',{Fs:fm(Fs),ok:tx(Fs>=r.W?'c.still':'c.fails')}),
    tx('t4.'+(id==='wick'||id==='soda'?'needle':id),{F:fm(r.F),mmax:fm(r.mmax),w:fmt(p.L/2),L:fmt(p.L)}),tx('t5',{L:fmt(2*p.L),E:fmt(r.Ef,4)})]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink, T=done?3:t%5, sinkF=r.ok?0:clamp((T-1)/2,0,1);
  sky(c,W,H);
  const mF=Math.max(r.F,r.W,1e-12), aL=f=>clamp(110*f/mF,8,110);
  let ox=300, oy=300;
  if(r.mo===1){ // capillary tubes of radius r and 2r dipped in the liquid: rise (θ < 90°) or fall (θ > 90°)
    const yL=380, grow=done?1:clamp(T/2.5,0,1), kpx=Math.min(14,260/Math.max(Math.abs(r.h),1e-9)), col=p.rho>5000?'#b0bec5':id==='wick'?'#ffca28':'rgba(41,121,255,0.55)';
    c.fillStyle=col; c.fillRect(70,yL,460,130); c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(70,250); c.lineTo(70,510); c.lineTo(530,510); c.lineTo(530,250); c.stroke();
    [[200,1,r.h],[400,2,r.h2]].forEach(([x,f,hh])=>{ const tw=clamp(6+p.r*f*5,6,70), hp=clamp(hh*kpx,-110,280)*grow, yt=yL-hp;
      c.fillStyle=THEME.panel; c.fillRect(x-tw/2,90,tw,400); c.fillStyle=col; c.fillRect(x-tw/2,Math.min(yt,yL),tw,yL+120-Math.min(yt,yL)); if(hp<0){ c.fillStyle=THEME.panel; c.fillRect(x-tw/2,yL,tw,-hp); }
      // meniscus: concave (wets the glass) or convex
      c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(x-tw/2,yt); c.quadraticCurveTo(x,yt+tw*0.9*r.cs,x+tw/2,yt); c.stroke();
      c.strokeStyle='rgba(144,164,174,0.9)'; c.lineWidth=2; c.strokeRect(x-tw/2,90,tw,400);
      c.strokeStyle=THEME.gold; c.setLineDash([4,4]); c.beginPath(); c.moveTo(x+tw/2+6,yL); c.lineTo(x+tw/2+40,yL); c.moveTo(x+tw/2+6,yt); c.lineTo(x+tw/2+40,yt); c.stroke(); c.setLineDash([]);
      label(c,'h = '+fmt(hh*grow,3)+' cm',x+tw/2+54,(yL+yt)/2-(Math.abs(hp)<30?24:0),THEME.gold,14,'left'); label(c,f===1?'r':'2r',x,74,ink,14); });
    label(c,'θ = '+fmt(r.th)+'°',300,530,THEME.vel,14);
  } else if(r.mo===2){ // a drop (one surface) or bubble: the curved surface squeezes, so the pressure inside is higher
    const R1=clamp(40+p.r*12,40,150), pul=done?0:Math.sin(t*2.4)*3, cx=260, cy=300, R2=R1/2, cx2=clamp(cx+R1+R2+40,0,520), cy2=150;
    [[cx,cy,R1+pul,'ΔP'],[cx2,cy2,R2+pul/2,'2ΔP']].forEach(([x,y,R,s2])=>{ c.fillStyle=id==='soda'?'rgba(255,255,255,0.35)':'rgba(129,212,250,0.75)'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#1e88e5'; c.lineWidth=3; c.stroke();
      for(let i=0;i<8;i++){ const a=i*Math.PI/4+(done?0:t*0.3); arrow(c,x+Math.cos(a)*(R+26),y+Math.sin(a)*(R+26),x+Math.cos(a)*(R+4),y+Math.sin(a)*(R+4),THEME.fric,null,3); }
      label(c,s2,x,y,THEME.force,s2==='ΔP'?18:14); });
    label(c,'r = '+fmt(p.r)+' mm',cx,cy+R1+44,THEME.gold,14); label(c,'r/2',cx2,cy2+R2+40,THEME.gold,13);
  } else if(id==='strider'||id==='needle'){
    const sy=300, dip=r.ok?clamp(28*r.W/Math.max(r.F,1e-12)+4,4,30):30;
    c.fillStyle='rgba(41,121,255,0.35)'; c.fillRect(40,sy,520,220);
    c.strokeStyle='#1e88e5'; c.lineWidth=3; c.beginPath(); c.moveTo(40,sy);
    const feet=id==='strider'?[170,240,360,430]:[300];
    const wd=id==='strider'?30:150;
    for(let x=40;x<=560;x+=4){ let d=0; feet.forEach(fx=>{ const u=(x-fx)/wd; d+=dip*Math.exp(-u*u*(id==='needle'?0.25:2.5)); }); c.lineTo(x,sy+d*(1-sinkF)); } c.stroke();
    if(id==='needle'){ oy=sy+dip-4+sinkF*150; c.fillStyle='#90a4ae'; rr(c,300-clamp(p.L*14,40,240)/2,oy-5,clamp(p.L*14,40,240),10,5); c.fill(); c.fillStyle='#455a64'; c.beginPath(); c.arc(300+clamp(p.L*14,40,240)/2-8,oy,3,0,7); c.fill(); ox=300; }
    else { const by=sy-60+sinkF*170+(done?0:Math.sin(t*3)*2); oy=by; c.strokeStyle='#4e342e'; c.lineWidth=3; feet.forEach((fx,i)=>{ c.beginPath(); c.moveTo(300+(i<2?-20:20),by+6); c.lineTo((300+fx)/2,by-26); c.lineTo(fx,sy+dip*(1-sinkF)-2+sinkF*170); c.stroke(); });
      c.fillStyle='#5d4037'; c.beginPath(); c.ellipse(300,by,46,12,0,0,7); c.fill(); c.beginPath(); c.arc(352,by-2,9,0,7); c.fill(); ox=300; }
  } else if(id==='leaf'){
    c.fillStyle='#43a047'; c.beginPath(); c.moveTo(60,120); c.quadraticCurveTo(250,40,330,170); c.quadraticCurveTo(200,190,60,120); c.fill(); c.strokeStyle='#2e7d32'; c.lineWidth=2; c.beginPath(); c.moveTo(60,120); c.lineTo(330,170); c.stroke();
    const grow=done?1:clamp(T/2.2,0.25,1), rd=clamp(8+14*Math.cbrt(p.m/0.05),6,60)*Math.cbrt(grow), fall=!r.ok&&T>2.2&&!done?(T-2.2)*(T-2.2)*120:0;
    oy=178+rd+fall; ox=330; c.fillStyle='rgba(129,212,250,0.9)'; c.beginPath(); c.moveTo(ox-rd*0.35,172+fall); c.quadraticCurveTo(ox-rd*1.1,oy,ox,oy+rd); c.quadraticCurveTo(ox+rd*1.1,oy,ox+rd*0.35,172+fall); c.closePath(); c.fill();
    c.fillStyle='#e1f5fe'; c.beginPath(); c.arc(ox-rd*0.3,oy,rd*0.18,0,7); c.fill();
  } else {
    // U-shaped wire frame, soap film, sliding wire with a hanging weight
    const fx0=120, fx1=480, top=110, wl=clamp(p.L*14,60,360), hx0=300-wl/2, hx1=300+wl/2;
    const yb=r.ok?330-clamp(80*(1-r.W/Math.max(r.F,1e-12)),0,80)*(done?1:clamp(T/2.5,0,1)):330+sinkF*120;
    c.fillStyle='rgba(206,147,216,0.35)'; c.fillRect(hx0,top,wl,yb-top); const gr=c.createLinearGradient(hx0,top,hx1,yb); gr.addColorStop(0,'rgba(129,212,250,0.35)'); gr.addColorStop(0.5,'rgba(255,241,118,0.3)'); gr.addColorStop(1,'rgba(240,98,146,0.3)'); c.fillStyle=gr; c.fillRect(hx0,top,wl,yb-top);
    c.strokeStyle='#8d6e63'; c.lineWidth=5; c.beginPath(); c.moveTo(hx0,top+260); c.lineTo(hx0,top); c.lineTo(hx1,top); c.lineTo(hx1,top+260); c.stroke();
    c.strokeStyle='#546e7a'; c.lineWidth=5; c.beginPath(); c.moveTo(hx0-6,yb); c.lineTo(hx1+6,yb); c.stroke();
    c.strokeStyle=ink; c.lineWidth=1.5; c.beginPath(); c.moveTo(300,yb); c.lineTo(300,yb+40); c.stroke(); c.fillStyle='#ffb300'; rr(c,285,yb+40,30,24,4); c.fill();
    ox=300; oy=yb; label(c,tx('c.film'),300,top+30,ink,13); void fx0; void fx1;
  }
  if(!r.mo){ // forces on the object: surface pull up (green), weight down (pink)
  arrow(c,ox-40,oy,ox-40,oy-aL(r.F),THEME.good); label(c,'F = γL = '+fm(r.F)+' mN',ox-50,oy-aL(r.F)-14,THEME.good,14,'right');
  const wl=Math.max(8,Math.min(aL(r.W),505-oy)); arrow(c,ox+40,oy,ox+40,oy+wl,THEME.force); label(c,'W = '+fm(r.W)+' mN',ox+50,Math.min(oy+wl+12,480),THEME.force,14,'left');
  label(c,tx(r.ok?'c.holds':'c.breaks'),id==='soap'?440:300,id==='soap'?60:515,r.ok?THEME.good:THEME.force,16); }
  // inset: molecules inside are pulled every way; at the surface the pull is sideways and inward
  const ix=600, iy=250, iw=330, ih=250, sy2=iy+70;
  c.fillStyle=THEME.panel; rr(c,ix-10,iy-10,iw+20,ih+20,12); c.fill();
  label(c,tx('c.inset'),ix,iy+12,THEME.muted,12,'left');
  c.fillStyle='rgba(41,121,255,0.3)'; c.fillRect(ix,sy2,iw,ih-(sy2-iy)); c.strokeStyle='#1e88e5'; c.lineWidth=2; c.beginPath(); c.moveTo(ix,sy2); c.lineTo(ix+iw,sy2); c.stroke();
  for(let i=0;i<7;i++) for(let j=0;j<4;j++){ const jx=done?0:Math.sin(t*4+i*1.7+j)*2, jy=done?0:Math.cos(t*3.3+i+j*2.1)*2;
    c.fillStyle=(i===1&&j===0)||(i===5&&j===2)?THEME.gold:'#64b5f6'; c.beginPath(); c.arc(ix+25+i*47+jx,sy2+12+j*42+jy,10,0,7); c.fill(); }
  const sx=ix+25+47, sY=sy2+12;   // surface molecule: left, right, down → net pull inward
  arrow(c,sx,sY,sx-36,sY,THEME.fric,null,3); arrow(c,sx,sY,sx+36,sY,THEME.fric,null,3); arrow(c,sx,sY,sx,sY+40,THEME.fric,null,3);
  arrow(c,sx+14,sY+4,sx+14,sY+34,THEME.force,null,4); label(c,tx('c.net'),sx+40,sY+52,THEME.force,12,'left');
  const bx=ix+25+5*47, bY=sy2+12+2*42; [[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>arrow(c,bx,bY,bx+a*34,bY+b*34,THEME.fric,null,3));
  label(c,tx('c.bal'),bx,Math.min(bY+58,iy+ih-4),THEME.good,12);
  readout(c,r.mo===1?['h = 2γ cos θ ÷ (ρ g r)','= '+fmt(r.h,3)+' cm']:r.mo===2?['ΔP = 2γ ÷ r = '+fmt(r.P)+' Pa',tx('c.bub')+': 4γ ÷ r = '+fmt(r.Pb)+' Pa']:['F = γ × L = '+fmt(p.gam,3)+' × '+fmt(p.L/100,4)+' m','= '+fm(r.F)+' mN','W = mg = '+fm(r.W)+' mN'],W-340,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{gam:fmt(p.gam,3),L:fmt(p.L),m:fm(p.m)}),steps:[`F = γL = ${fmt(p.gam,3)} × ${fmt(p.L/100,4)} = ${fm(r.F)} mN`,`W = mg = ${fm(p.m/1000,6)} × 9.8 = ${fm(r.W)} mN`,tx(r.ok?'s1a':'s1b')],ans:tx(r.ok?'a1a':'a1b',{F:fm(r.F),W:fm(r.W)})};
  const g2=pick([0.072,0.05,0.03]), L2=pick([4,5,8,10]);
  const q2={q:tx('q2',{g:g2,L:L2}),steps:['F = γ × L',`F = ${g2} × ${L2/100} = ${fmt(g2*L2/100,5)} N`],ans:`F = ${fmt(g2*L2*10,3)} mN`};
  const w3=pick([4,5,6,8]), F3=pick([2,3,4,5]);
  const q3={q:tx('q3',{w:w3,F:F3}),steps:[tx('s3',{L:2*w3}),`γ = F ÷ L = ${F3/1000} ÷ ${2*w3/100}`],ans:`γ = ${fmt(F3/1000/(2*w3/100),4)} N/m`};
  const L4=pick([2,3,4]), g4=pick([0.072,0.06]);
  const q4={q:tx('q4',{L:L4,g:g4}),steps:[tx('s4',{L2:2*L4}),`m = γL ÷ g = ${g4} × ${2*L4/100} ÷ 9.8`],ans:`m = ${fmt(g4*2*L4/100/G*1000,3)} g`};
  if(r.mo===1){ cur.q=tx('q1c',{gam:fmt(p.gam,3),r:fmt(p.r),th:fmt(r.th),rho:fmt(p.rho)}); cur.steps=['h = 2γ cos θ ÷ (ρ g r)',`h = 2 × ${fmt(p.gam,3)} × ${fmt(r.cs,3)} ÷ (${fmt(p.rho)} × 9.8 × ${fmt(p.r/1000,5)})`]; cur.ans=`h = ${fmt(r.h,3)} cm`; }
  if(r.mo===2){ cur.q=tx('q1p',{gam:fmt(p.gam,3),r:fmt(p.r)}); cur.steps=['ΔP = 2γ ÷ r',`ΔP = 2 × ${fmt(p.gam,3)} ÷ ${fmt(p.r/1000,5)}`,tx('s1p',{Pb:fmt(r.Pb)})]; cur.ans=`ΔP = ${fmt(r.P)} Pa`; }
  const [l5,g5,t5,d5]=pick([['w',0.072,0,1000],['w',0.072,0,1000],['hg',0.465,140,13600]]), r5=pick([0.1,0.2,0.5]), h5=2*g5*Math.cos(t5*RAD)/(d5*G*r5/1000)*100;
  const q5={q:tx(l5==='w'?'q5w':'q5m',{r:r5}),steps:['h = 2γ cos θ ÷ (ρ g r)',`h = 2 × ${g5} × cos ${t5}° ÷ (${d5} × 9.8 × ${r5} × 10⁻³)`],ans:`h = ${fmt(h5,3)} cm`};
  const r6=pick([0.5,1,2]), R6=pick([1,2,5]), b6=pick([0,1]);
  const q6=b6?{q:tx('q6b',{r:R6}),steps:[tx('s6b'),`ΔP = 4 × 0.025 ÷ ${R6/100}`],ans:`ΔP = ${fmt(0.1/(R6/100))} Pa`}:{q:tx('q6d',{r:r6}),steps:['ΔP = 2γ ÷ r',`ΔP = 2 × 0.072 ÷ (${r6} × 10⁻³)`],ans:`ΔP = ${fmt(0.144/(r6/1000))} Pa`};
  const r7=pick([1,2,5]), W7=0.025*2*4*Math.PI*Math.pow(r7/100,2);
  const q7={q:tx('q7',{r:r7}),steps:[tx('s7'),`ΔA = 2 × 4π × (${r7/100})² = ${fmt(2*4*Math.PI*Math.pow(r7/100,2),5)} m²`,`W = γ × ΔA = 0.025 × ${fmt(2*4*Math.PI*Math.pow(r7/100,2),5)}`],ans:`W = ${fmt(W7*1000,4)} mJ`};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  const use=v=>nums.filter(n=>n.v===v&&n.kind!=='used').forEach(n=>n.kind='used'), id=idOf(x.ex);
  const gm=GAM_RE.exec(q); if(gm){ let v=+gm[1]; if(/^m|dyne/.test(gm[2])) v/=1000; use(+gm[1]); setP('gam',v); }
  else if(x.has(q,x.KW.soapy||[])&&id!=='soap') setP('gam',0.025,tx('und.soap'));
  const K=x.KW, p=x.p; if(x.has(q,K.mcap||[])) setP('mo',MO[1],tx('und.cap')); else if(x.has(q,K.mpre||[])) setP('mo',MO[2],tx('und.pre'));
  const an=x.byKind('angle'); if(an[0]) setP('th',an[0].v);
  const dm=RHO_RE.exec(q); if(dm){ use(+dm[1]); setP('rho',+dm[1]); }
  const ms=x.byKind('mass').filter(n=>n.kind!=='used'); const mg=MG_RE.exec(q);
  if(mg){ use(+mg[1]); setP('m',+mg[1]/1000); } else if(ms[0]) setP('m',ms[0].v*ms[0].f*1000);
  const lm=LEN_RE.exec(q); if(lm&&moi(p.mo)>0){ let v=+lm[1]; if(!/mm|मिमी|మి\.మీ|மி\.மீ|ಮಿ\.ಮೀ/.test(lm[2])) v*=10; use(+lm[1]); setP('r',v); }
  else if(lm){ let v=+lm[1]; if(/mm|मिमी|మి\.మీ|மி\.மீ|ಮಿ\.ಮೀ/.test(lm[2])) v/=10; use(+lm[1]);
    const rad=x.has(q,x.KW.radiusw||[]);
    if(id==='leaf'&&rad) setP('L',2*Math.PI*v,tx('und.circ',{r:fmt(v),L:fmt(2*Math.PI*v)}));
    else if((id==='needle'||id==='soap')&&!x.has(q,x.KW.edgew||[])) setP('L',2*v,tx('und.two',{v:fmt(v),L:fmt(2*v)}));
    else setP('L',v); }
},
tests:[
  ["en","water strider of 0.01 g standing on water, legs touch along an edge of 4 cm, surface tension 0.072 N/m","strider",{"gam":0.072,"L":4,"m":0.01}],
  ["en","surface tension: a drop of 0.05 g hanging from a leaf tip, contact edge 0.9 cm","leaf",{"m":0.05,"L":0.9}],
  ["en","soap film on a wire frame 5 cm wide, surface tension 0.025 N/m, holding 0.2 g","soap",{"L":10,"gam":0.025,"m":0.2}],
  ["en","can a 0.25 g needle float on water? needle 3.5 cm long","needle",{"m":0.25,"L":7}],
  ["en","floating needle on water with detergent added","needle",{"gam":0.025}],
  ["es","tensión superficial: una aguja de 0.25 g flota en el agua","needle",{"m":0.25}],
  ["es","un zapatero de agua (insecto) de 10 mg camina sobre el agua","strider",{"m":0.01}],
  ["hi","पृष्ठ तनाव: पत्ती की नोक पर लटकी पानी की बूँद 0.05 g","leaf",{"m":0.05}],
  ["te","తలతన్యత: నీటిపై తేలే సూది","needle",{}],
  ["ta","பரப்பு இழுவிசை: கம்பிச் சட்டத்தில் சோப்புப் படலம்","soap",{}],
  ["kn","ಮೇಲ್ಮೈ ಸೆಳೆತ: ನೀರಿನ ಮೇಲೆ ನಡೆಯುವ ಕೀಟ 10 mg","strider",{"m":0.01}],
  ["en","capillary rise of oil (surface tension 0.032 N/m, 900 kg/m³) in a lamp wick, pores 0.1 mm radius","wick",{"mo":"h = 2γcosθ/ρgr","gam":0.032,"rho":900,"r":0.1}],
  ["en","excess pressure inside a 0.5 mm bubble in a fizzy drink","soda",{"mo":"ΔP = 2γ/r","r":0.5}],
  ["es","ascenso capilar del aceite en la mecha de una lámpara, poros de 0.1 mm de radio","wick",{"mo":"h = 2γcosθ/ρgr","r":0.1}],
  ["es","exceso de presión dentro de una burbuja de 0.5 mm en un refresco","soda",{"mo":"ΔP = 2γ/r","r":0.5}],
  ["hi","दीये की बत्ती में तेल का केशिका उन्नयन, 0.1 मिमी त्रिज्या","wick",{"mo":"h = 2γcosθ/ρgr","r":0.1}],
  ["hi","सोडा पेय में 0.5 मिमी बुलबुले के भीतर दाब आधिक्य","soda",{"mo":"ΔP = 2γ/r","r":0.5}],
  ["te","దీపం వత్తిలో నూనె కేశనాళిక ఆరోహణ, 0.1 మి.మీ వ్యాసార్ధం","wick",{"mo":"h = 2γcosθ/ρgr","r":0.1}],
  ["te","సోడా పానీయంలో 0.5 మి.మీ బుడగ లోపల అదనపు పీడనం","soda",{"mo":"ΔP = 2γ/r","r":0.5}],
  ["ta","விளக்குத் திரியில் எண்ணெயின் நுண்புழை ஏற்றம், 0.1 மி.மீ ஆரம்","wick",{"mo":"h = 2γcosθ/ρgr","r":0.1}],
  ["ta","சோடா பானத்தில் 0.5 மி.மீ குமிழின் உள்ளே மிகை அழுத்தம்","soda",{"mo":"ΔP = 2γ/r","r":0.5}],
  ["kn","ದೀಪದ ಬತ್ತಿಯಲ್ಲಿ ಎಣ್ಣೆಯ ಲೋಮನಾಳ ಏರಿಕೆ, 0.1 ಮಿ.ಮೀ ತ್ರಿಜ್ಯ","wick",{"mo":"h = 2γcosθ/ρgr","r":0.1}],
  ["kn","ಸೋಡಾ ಪಾನೀಯದಲ್ಲಿ 0.5 ಮಿ.ಮೀ ಗುಳ್ಳೆಯೊಳಗಿನ ಹೆಚ್ಚುವರಿ ಒತ್ತಡ","soda",{"mo":"ΔP = 2γ/r","r":0.5}]
],
i18n:{
 en:{
  "name":"Surface Tension",
  "fsub":"a liquid surface pulls along any edge with force F = γL (γ = surface tension, L = length of the edge); it can hold up a weight up to that force",
  "idea":"Water molecules attract each other. Inside the liquid the pulls cancel, but at the surface they pull sideways and inward, so the surface acts like a stretched elastic skin that can hold up light objects.",
  "p.gam":"surface tension γ","p.L":"length of edge L (all sides)","p.m":"mass m",
  "ex.strider":"🦟 Water strider on a pond","ex.leaf":"🍃 Drop hanging from a leaf","ex.soap":"🫧 Soap film on a wire frame","ex.needle":"🪡 Needle floating on water",
  "v.F":"surface pull F = γL","v.W":"weight W = mg","v.k":"pull ÷ weight","v.ok":"does the surface hold it?","v.mmax":"largest mass it can hold","v.soapF":"pull with soapy water (γ = 0.025)",
  "c.yes":"yes","c.no":"no","c.still":"still enough","c.fails":"not enough",
  "t1":"The surface pulls along the {L} cm edge with up to F = γL = {F} mN. The weight is only {W} mN, so the surface holds it ({k} times the weight).",
  "t1b":"The surface can pull with only F = γL = {F} mN, but the weight is {W} mN, so the surface gives way.",
  "t2":"Why? A molecule inside the water is pulled equally in every direction, but a molecule at the surface has no water above it: its pull is sideways and inward, so the surface is tight like a skin.",
  "t3":"Ask: what does soap do? It lowers γ to about 0.025 N/m, so the same edge pulls with only {Fs} mN: {ok}.",
  "t4.strider":"Water striders spread their light weight over long, waxy, water-repelling legs. The long edge gives a big upward pull, so they skate without breaking the surface.",
  "t4.leaf":"A drop hangs from the leaf tip until its weight passes {F} mN, about {mmax} g of water. Then the surface can no longer hold it and the drop falls.",
  "t4.soap":"A soap film has two surfaces, so a {w} cm wire has an edge of {L} cm. Soap lowers γ but makes the film stretchy and stable, which is why soapy water blows big bubbles.",
  "t4.needle":"Lay the needle gently on a small piece of tissue on the water; the tissue sinks, the needle stays. Add a drop of washing liquid and the needle sinks.",
  "q1":"On the board: γ = {gam} N/m, edge L = {L} cm, mass {m} g. Can the surface hold the object? (g = 9.8 m/s²)",
  "s1a":"F ≥ W, so the surface holds it","s1b":"F < W, so the surface gives way","a1a":"yes: {F} mN ≥ {W} mN","a1b":"no: {F} mN < {W} mN",
  "q2":"A liquid with γ = {g} N/m pulls along an edge {L} cm long. Find the force.",
  "q3":"A soap film on a wire frame pulls a sliding wire {w} cm long with a force of {F} mN. Find the surface tension.",
  "s3":"The film has two surfaces: L = 2 × wire length = {L} cm",
  "q4":"A needle {L} cm long rests on water (γ = {g} N/m), held along both sides. What is the largest mass the surface can hold?",
  "s4":"Both sides: L = {L2} cm; at the limit mg = γL",
  "und.soap":"soap added: γ ≈ 0.025 N/m","und.two":"both sides: L = 2 × {v} = {L} cm","und.circ":"edge = 2π × {r} = {L} cm",
  "c.holds":"the surface holds it","c.breaks":"the surface gives way","c.film":"soap film","c.inset":"water molecules up close","c.net":"net pull inward","c.bal":"balanced",
  "p.mo":"view","p.r":"tube or drop radius r","p.th":"angle of contact θ","p.rho":"liquid density ρ","ex.wick":"🪔 Oil climbing a lamp wick","ex.soda":"🥤 Bubbles in a fizzy drink","v.h":"capillary rise h","v.men":"meniscus","v.h2":"h in a tube of radius 2r","v.Pc":"excess pressure 2γ ÷ r","v.P":"drop: ΔP = 2γ ÷ r","v.Pb":"soap bubble: ΔP = 4γ ÷ r","v.P2":"drop of radius r/2","v.A":"drop surface 4πr²","v.E":"surface energy γ × area","c.concave":"concave","c.convex":"convex","c.flat":"flat","c.bub":"bubble","c1":"Capillary rise: h = 2γ cos θ ÷ (ρ g r) = {h} cm in a tube of radius {r} mm.","c1d":"Capillary fall: cos θ < 0, so h = {h} cm: the liquid stands lower inside the tube of radius {r} mm, like mercury in glass.","c2":"Angle of contact θ = {th}°: below 90° the liquid wets the glass, its meniscus is concave and it rises; above 90° (mercury on glass, about 140°) the meniscus is convex and it is pushed down.","c3":"Ask: what happens in a tube twice as wide? (h halves to {h2} cm, since h ∝ 1/r. Wicks, blotting paper, towels and soil lift water this way.)","c4":"Why it rises: the surface pulls up all round the rim with 2πr γ cos θ until the weight of the column, ρ g h πr², balances it.","t4.wick":"A lamp or candle wick is a bundle of very thin channels: oil climbs it by capillary action to reach the flame.","p1":"Excess pressure inside a drop: ΔP = 2γ ÷ r = {P} Pa for r = {r} mm. The curved surface squeezes the liquid inside.","p2":"A soap bubble has two surfaces, inside and outside, so ΔP = 4γ ÷ r = {Pb} Pa. Halve the radius and the excess pressure doubles.","p3":"Ask: two soap bubbles of different sizes are joined by a tube. Which one grows? (The big one: the small bubble has the higher pressure, so its air flows into the big one.)","p4":"Surface energy: this drop's surface 4πr² = {A} mm² stores γ × area = {E} µJ. A liquid takes the shape with the least surface, so small drops are round.","t4.soda":"Gas in the tiny bubbles of a fizzy drink is {P} Pa above the liquid's pressure, so the smallest bubbles dissolve back while bigger ones grow as they rise.","t5":"Surface energy: γ is also the work for each square metre of new surface (N/m = J/m²). Making new film {L} cm long and 1 cm wide needs W = γ × ΔA = {E} mJ.","q1c":"On the board: a liquid with γ = {gam} N/m, density {rho} kg/m³ and angle of contact {th}° stands in a capillary tube of radius {r} mm. Find the capillary rise h.","q1p":"On the board: a drop with γ = {gam} N/m has radius {r} mm. Find the excess pressure inside it, and inside a soap bubble of the same size and γ.","s1p":"Soap bubble (two surfaces): ΔP = 4γ ÷ r = {Pb} Pa.","q5w":"A glass capillary tube of radius {r} mm is dipped in water (γ = 0.072 N/m, θ = 0°). How high does the water rise?","q5m":"A glass capillary tube of radius {r} mm is dipped in mercury (γ = 0.465 N/m, θ = 140°, ρ = 13600 kg/m³). Find the change in level.","q6b":"A soap bubble (γ = 0.025 N/m) has radius {r} cm. Find the excess pressure inside it.","s6b":"A soap bubble has two surfaces: ΔP = 4γ ÷ r.","q6d":"A raindrop has radius {r} mm (γ = 0.072 N/m). Find the excess pressure inside it.","q7":"How much work is needed to blow a soap bubble of radius {r} cm (γ = 0.025 N/m)?","s7":"Surface energy: W = γ × ΔA, and the bubble has two surfaces.","und.cap":"view: capillary rise","und.pre":"view: excess pressure"
 },
 es:{
  "name":"Tensión superficial",
  "fsub":"la superficie de un líquido tira a lo largo de cualquier borde con una fuerza F = γL (γ = tensión superficial, L = longitud del borde); puede sostener un peso hasta esa fuerza",
  "idea":"Las moléculas de agua se atraen entre sí. Dentro del líquido los tirones se anulan, pero en la superficie tiran hacia los lados y hacia dentro, así que la superficie actúa como una piel elástica tensa que sostiene objetos ligeros.",
  "p.gam":"tensión superficial γ","p.L":"longitud del borde L (todos los lados)","p.m":"masa m",
  "ex.strider":"🦟 Zapatero de agua en un estanque","ex.leaf":"🍃 Gota colgando de una hoja","ex.soap":"🫧 Película de jabón en un marco de alambre","ex.needle":"🪡 Aguja que flota en el agua",
  "v.F":"tirón de la superficie F = γL","v.W":"peso W = mg","v.k":"tirón ÷ peso","v.ok":"¿la superficie lo sostiene?","v.mmax":"masa máxima que sostiene","v.soapF":"tirón con agua jabonosa (γ = 0,025)",
  "c.yes":"sí","c.no":"no","c.still":"aún basta","c.fails":"no basta",
  "t1":"La superficie tira a lo largo del borde de {L} cm con hasta F = γL = {F} mN. El peso es solo {W} mN, así que la superficie lo sostiene ({k} veces el peso).",
  "t1b":"La superficie solo puede tirar con F = γL = {F} mN, pero el peso es {W} mN, así que la superficie cede.",
  "t2":"¿Por qué? Una molécula dentro del agua recibe tirones iguales en todas direcciones, pero una de la superficie no tiene agua encima: su tirón es hacia los lados y hacia dentro, y la superficie queda tensa como una piel.",
  "t3":"Pregunta: ¿qué hace el jabón? Baja γ a unos 0,025 N/m, así que el mismo borde tira con solo {Fs} mN: {ok}.",
  "t4.strider":"Los zapateros de agua reparten su poco peso en patas largas, cerosas y que repelen el agua. El borde largo da un gran tirón hacia arriba, así que patinan sin romper la superficie.",
  "t4.leaf":"Una gota cuelga de la punta de la hoja hasta que su peso supera {F} mN, unos {mmax} g de agua. Entonces la superficie ya no la sostiene y la gota cae.",
  "t4.soap":"Una película de jabón tiene dos superficies, así que un alambre de {w} cm forma un borde de {L} cm. El jabón baja γ pero hace la película elástica y estable: por eso el agua jabonosa forma pompas grandes.",
  "t4.needle":"Deja la aguja con cuidado sobre un trocito de pañuelo de papel en el agua; el papel se hunde y la aguja queda. Añade una gota de lavavajillas y la aguja se hunde.",
  "q1":"En la pizarra: γ = {gam} N/m, borde L = {L} cm, masa {m} g. ¿Puede la superficie sostener el objeto? (g = 9,8 m/s²)",
  "s1a":"F ≥ W: la superficie lo sostiene","s1b":"F < W: la superficie cede","a1a":"sí: {F} mN ≥ {W} mN","a1b":"no: {F} mN < {W} mN",
  "q2":"Un líquido con γ = {g} N/m tira a lo largo de un borde de {L} cm. Halla la fuerza.",
  "q3":"Una película de jabón en un marco tira de un alambre móvil de {w} cm con una fuerza de {F} mN. Halla la tensión superficial.",
  "s3":"La película tiene dos superficies: L = 2 × largo del alambre = {L} cm",
  "q4":"Una aguja de {L} cm descansa en el agua (γ = {g} N/m), sostenida por ambos lados. ¿Cuál es la masa máxima que la superficie puede sostener?",
  "s4":"Ambos lados: L = {L2} cm; en el límite mg = γL",
  "und.soap":"con jabón: γ ≈ 0,025 N/m","und.two":"ambos lados: L = 2 × {v} = {L} cm","und.circ":"borde = 2π × {r} = {L} cm",
  "c.holds":"la superficie lo sostiene","c.breaks":"la superficie cede","c.film":"película de jabón","c.inset":"moléculas de agua de cerca","c.net":"tirón neto hacia dentro","c.bal":"equilibrada",
  "p.mo":"vista","p.r":"radio r del tubo o la gota","p.th":"ángulo de contacto θ","p.rho":"densidad del líquido ρ","ex.wick":"🪔 Aceite que sube por la mecha de una lámpara","ex.soda":"🥤 Burbujas en un refresco","v.h":"ascenso capilar h","v.men":"menisco","v.h2":"h en un tubo de radio 2r","v.Pc":"exceso de presión 2γ ÷ r","v.P":"gota: ΔP = 2γ ÷ r","v.Pb":"pompa de jabón: ΔP = 4γ ÷ r","v.P2":"gota de radio r/2","v.A":"superficie de la gota 4πr²","v.E":"energía superficial γ × área","c.concave":"cóncavo","c.convex":"convexo","c.flat":"plano","c.bub":"pompa","c1":"Ascenso capilar: h = 2γ cos θ ÷ (ρ g r) = {h} cm en un tubo de radio {r} mm.","c1d":"Descenso capilar: cos θ < 0, así que h = {h} cm: el líquido queda más bajo dentro del tubo de radio {r} mm, como el mercurio en el vidrio.","c2":"Ángulo de contacto θ = {th}°: por debajo de 90° el líquido moja el vidrio, su menisco es cóncavo y sube; por encima de 90° (mercurio sobre vidrio, unos 140°) el menisco es convexo y baja.","c3":"Pregunta: ¿qué pasa en un tubo el doble de ancho? (h baja a la mitad, {h2} cm, porque h ∝ 1/r. Las mechas, el papel secante, las toallas y el suelo suben el agua así.)","c4":"Por qué sube: la superficie tira hacia arriba alrededor del borde con 2πr γ cos θ hasta que el peso de la columna, ρ g h πr², la equilibra.","t4.wick":"La mecha de una lámpara o vela es un haz de canales muy finos: el aceite sube por capilaridad hasta la llama.","p1":"Exceso de presión dentro de una gota: ΔP = 2γ ÷ r = {P} Pa para r = {r} mm. La superficie curva aprieta el líquido de dentro.","p2":"Una pompa de jabón tiene dos superficies, interior y exterior, así que ΔP = 4γ ÷ r = {Pb} Pa. Si el radio se reduce a la mitad, el exceso de presión se duplica.","p3":"Pregunta: dos pompas de distinto tamaño se unen con un tubo. ¿Cuál crece? (La grande: la pequeña tiene más presión y su aire pasa a la grande.)","p4":"Energía superficial: la superficie de esta gota 4πr² = {A} mm² guarda γ × área = {E} µJ. Un líquido toma la forma de menor superficie, por eso las gotas pequeñas son redondas.","t4.soda":"El gas de las burbujitas de un refresco está {P} Pa por encima de la presión del líquido, así que las más pequeñas se disuelven y las grandes crecen al subir.","t5":"Energía superficial: γ es también el trabajo por cada metro cuadrado de superficie nueva (N/m = J/m²). Crear película nueva de {L} cm de largo y 1 cm de ancho exige W = γ × ΔA = {E} mJ.","q1c":"En la pizarra: un líquido con γ = {gam} N/m, densidad {rho} kg/m³ y ángulo de contacto {th}° está en un tubo capilar de radio {r} mm. Halla el ascenso capilar h.","q1p":"En la pizarra: una gota con γ = {gam} N/m tiene radio {r} mm. Halla el exceso de presión dentro de ella y dentro de una pompa de jabón del mismo tamaño y γ.","s1p":"Pompa de jabón (dos superficies): ΔP = 4γ ÷ r = {Pb} Pa.","q5w":"Un tubo capilar de vidrio de radio {r} mm se mete en agua (γ = 0.072 N/m, θ = 0°). ¿Cuánto sube el agua?","q5m":"Un tubo capilar de vidrio de radio {r} mm se mete en mercurio (γ = 0.465 N/m, θ = 140°, ρ = 13600 kg/m³). Halla el cambio de nivel.","q6b":"Una pompa de jabón (γ = 0.025 N/m) tiene radio {r} cm. Halla el exceso de presión en su interior.","s6b":"Una pompa de jabón tiene dos superficies: ΔP = 4γ ÷ r.","q6d":"Una gota de lluvia tiene radio {r} mm (γ = 0.072 N/m). Halla el exceso de presión en su interior.","q7":"¿Cuánto trabajo hace falta para soplar una pompa de jabón de radio {r} cm (γ = 0.025 N/m)?","s7":"Energía superficial: W = γ × ΔA, y la pompa tiene dos superficies.","und.cap":"vista: ascenso capilar","und.pre":"vista: exceso de presión"
 },
 hi:{
  "name":"पृष्ठ तनाव",
  "fsub":"द्रव की सतह किसी भी किनारे के साथ बल F = γL से खींचती है (γ = पृष्ठ तनाव, L = किनारे की लंबाई); वह इस बल तक का भार थाम सकती है",
  "idea":"पानी के अणु एक-दूसरे को आकर्षित करते हैं। द्रव के अंदर ये खिंचाव निरस्त हो जाते हैं, पर सतह पर वे बगल और अंदर की ओर खींचते हैं, इसलिए सतह तनी हुई लचीली झिल्ली जैसी बनकर हल्की चीज़ें थाम लेती है।",
  "p.gam":"पृष्ठ तनाव γ","p.L":"किनारे की लंबाई L (सभी ओर)","p.m":"द्रव्यमान m",
  "ex.strider":"🦟 तालाब पर जल-कीट","ex.leaf":"🍃 पत्ती से लटकी बूँद","ex.soap":"🫧 तार के ढाँचे पर साबुन की परत","ex.needle":"🪡 पानी पर तैरती सुई",
  "v.F":"सतह का खिंचाव F = γL","v.W":"भार W = mg","v.k":"खिंचाव ÷ भार","v.ok":"क्या सतह थाम लेती है?","v.mmax":"अधिकतम द्रव्यमान जो थाम सके","v.soapF":"साबुन वाले पानी से खिंचाव (γ = 0.025)",
  "c.yes":"हाँ","c.no":"नहीं","c.still":"फिर भी पर्याप्त","c.fails":"पर्याप्त नहीं",
  "t1":"सतह {L} cm किनारे के साथ अधिकतम F = γL = {F} mN से खींचती है। भार केवल {W} mN है, इसलिए सतह उसे थाम लेती है (भार का {k} गुना)।",
  "t1b":"सतह केवल F = γL = {F} mN से खींच सकती है, पर भार {W} mN है, इसलिए सतह टूट जाती है।",
  "t2":"क्यों? पानी के अंदर का अणु हर दिशा में बराबर खिंचता है, पर सतह के अणु के ऊपर पानी नहीं है: उसका खिंचाव बगल और अंदर की ओर है, इसलिए सतह झिल्ली जैसी तनी रहती है।",
  "t3":"पूछिए: साबुन क्या करता है? वह γ को लगभग 0.025 N/m कर देता है, इसलिए वही किनारा केवल {Fs} mN से खींचता है: {ok}।",
  "t4.strider":"जल-कीट अपना हल्का भार लंबी, मोमी, पानी को दूर रखने वाली टाँगों पर फैलाते हैं। लंबा किनारा ऊपर की ओर बड़ा खिंचाव देता है, इसलिए वे सतह तोड़े बिना फिसलते हैं।",
  "t4.leaf":"बूँद पत्ती की नोक से तब तक लटकी रहती है जब तक उसका भार {F} mN, यानी लगभग {mmax} g पानी, से अधिक न हो जाए। फिर सतह उसे नहीं थाम पाती और बूँद गिर जाती है।",
  "t4.soap":"साबुन की परत की दो सतहें होती हैं, इसलिए {w} cm के तार का किनारा {L} cm बनता है। साबुन γ घटाता है पर परत को लचीला और स्थिर बनाता है, इसीलिए साबुन के पानी से बड़े बुलबुले बनते हैं।",
  "t4.needle":"सुई को पानी पर रखे टिशू पेपर के छोटे टुकड़े पर धीरे से रखें; टिशू डूब जाता है, सुई तैरती रहती है। बर्तन धोने के तरल की एक बूँद डालें तो सुई डूब जाती है।",
  "q1":"बोर्ड पर: γ = {gam} N/m, किनारा L = {L} cm, द्रव्यमान {m} g। क्या सतह वस्तु को थाम सकती है? (g = 9.8 m/s²)",
  "s1a":"F ≥ W, इसलिए सतह थाम लेती है","s1b":"F < W, इसलिए सतह टूट जाती है","a1a":"हाँ: {F} mN ≥ {W} mN","a1b":"नहीं: {F} mN < {W} mN",
  "q2":"γ = {g} N/m वाला द्रव {L} cm लंबे किनारे के साथ खींचता है। बल ज्ञात करें।",
  "q3":"तार के ढाँचे पर साबुन की परत {w} cm लंबे खिसकने वाले तार को {F} mN बल से खींचती है। पृष्ठ तनाव ज्ञात करें।",
  "s3":"परत की दो सतहें हैं: L = 2 × तार की लंबाई = {L} cm",
  "q4":"{L} cm लंबी सुई पानी पर (γ = {g} N/m) दोनों ओर से टिकी है। सतह अधिकतम कितना द्रव्यमान थाम सकती है?",
  "s4":"दोनों ओर: L = {L2} cm; सीमा पर mg = γL",
  "und.soap":"साबुन मिलाया: γ ≈ 0.025 N/m","und.two":"दोनों ओर: L = 2 × {v} = {L} cm","und.circ":"किनारा = 2π × {r} = {L} cm",
  "c.holds":"सतह थाम लेती है","c.breaks":"सतह टूट जाती है","c.film":"साबुन की परत","c.inset":"पास से पानी के अणु","c.net":"कुल खिंचाव अंदर की ओर","c.bal":"संतुलित",
  "p.mo":"दृश्य","p.r":"नली या बूँद की त्रिज्या r","p.th":"स्पर्श कोण θ","p.rho":"द्रव का घनत्व ρ","ex.wick":"🪔 दीये की बत्ती में चढ़ता तेल","ex.soda":"🥤 सोडा पेय के बुलबुले","v.h":"केशिका उन्नयन h","v.men":"नवचंद्रक","v.h2":"त्रिज्या 2r की नली में h","v.Pc":"दाब आधिक्य 2γ ÷ r","v.P":"बूँद: ΔP = 2γ ÷ r","v.Pb":"साबुन का बुलबुला: ΔP = 4γ ÷ r","v.P2":"त्रिज्या r/2 की बूँद","v.A":"बूँद का पृष्ठ 4πr²","v.E":"पृष्ठ ऊर्जा γ × क्षेत्रफल","c.concave":"अवतल","c.convex":"उत्तल","c.flat":"समतल","c.bub":"बुलबुला","c1":"केशिका उन्नयन: त्रिज्या {r} mm की नली में h = 2γ cos θ ÷ (ρ g r) = {h} cm।","c1d":"केशिका अवनमन: cos θ < 0, तो h = {h} cm: त्रिज्या {r} mm की नली के भीतर द्रव नीचे रहता है, जैसे काँच में पारा।","c2":"स्पर्श कोण θ = {th}°: 90° से कम पर द्रव काँच को भिगोता है, नवचंद्रक अवतल होता है और द्रव चढ़ता है; 90° से अधिक पर (काँच पर पारा, लगभग 140°) नवचंद्रक उत्तल होता है और द्रव नीचे दबता है।","c3":"पूछिए: दोगुनी चौड़ी नली में क्या होगा? (h आधा, {h2} cm रह जाता है, क्योंकि h ∝ 1/r। बत्ती, स्याही सोख, तौलिया और मिट्टी इसी तरह पानी ऊपर उठाते हैं।)","c4":"क्यों चढ़ता है: पृष्ठ किनारे के चारों ओर 2πr γ cos θ से ऊपर खींचता है, जब तक स्तंभ का भार ρ g h πr² इसे संतुलित न कर दे।","t4.wick":"दीये या मोमबत्ती की बत्ती बहुत पतली नलियों का गुच्छा है: तेल केशिका क्रिया से चढ़कर लौ तक पहुँचता है।","p1":"बूँद के भीतर दाब आधिक्य: r = {r} mm के लिए ΔP = 2γ ÷ r = {P} Pa। वक्र पृष्ठ भीतर के द्रव को दबाता है।","p2":"साबुन के बुलबुले के दो पृष्ठ होते हैं, भीतरी और बाहरी, इसलिए ΔP = 4γ ÷ r = {Pb} Pa। त्रिज्या आधी करें तो दाब आधिक्य दोगुना।","p3":"पूछिए: अलग आकार के दो साबुन के बुलबुले एक नली से जोड़े जाते हैं। कौन बढ़ेगा? (बड़ा: छोटे बुलबुले में दाब अधिक है, इसलिए उसकी हवा बड़े में चली जाती है।)","p4":"पृष्ठ ऊर्जा: इस बूँद का पृष्ठ 4πr² = {A} mm² में γ × क्षेत्रफल = {E} µJ ऊर्जा है। द्रव न्यूनतम पृष्ठ वाला आकार लेता है, इसलिए छोटी बूँदें गोल होती हैं।","t4.soda":"सोडा के छोटे बुलबुलों की गैस द्रव के दाब से {P} Pa अधिक दाब पर है, इसलिए सबसे छोटे बुलबुले वापस घुल जाते हैं और बड़े ऊपर उठते हुए बढ़ते हैं।","t5":"पृष्ठ ऊर्जा: γ नए पृष्ठ के प्रति वर्ग मीटर का कार्य भी है (N/m = J/m²)। {L} cm लंबी और 1 cm चौड़ी नई फिल्म बनाने में W = γ × ΔA = {E} mJ लगता है।","q1c":"बोर्ड पर: γ = {gam} N/m, घनत्व {rho} kg/m³ और स्पर्श कोण {th}° वाला द्रव त्रिज्या {r} mm की केशिका नली में है। केशिका उन्नयन h ज्ञात कीजिए।","q1p":"बोर्ड पर: γ = {gam} N/m वाली बूँद की त्रिज्या {r} mm है। इसके भीतर, और समान आकार व γ वाले साबुन के बुलबुले के भीतर, दाब आधिक्य ज्ञात कीजिए।","s1p":"साबुन का बुलबुला (दो पृष्ठ): ΔP = 4γ ÷ r = {Pb} Pa।","q5w":"त्रिज्या {r} mm की काँच की केशिका नली पानी में डुबोई जाती है (γ = 0.072 N/m, θ = 0°)। पानी कितना ऊपर चढ़ेगा?","q5m":"त्रिज्या {r} mm की काँच की केशिका नली पारे में डुबोई जाती है (γ = 0.465 N/m, θ = 140°, ρ = 13600 kg/m³)। स्तर में परिवर्तन ज्ञात कीजिए।","q6b":"साबुन के बुलबुले (γ = 0.025 N/m) की त्रिज्या {r} cm है। इसके भीतर दाब आधिक्य ज्ञात कीजिए।","s6b":"साबुन के बुलबुले के दो पृष्ठ होते हैं: ΔP = 4γ ÷ r।","q6d":"वर्षा की बूँद की त्रिज्या {r} mm है (γ = 0.072 N/m)। इसके भीतर दाब आधिक्य ज्ञात कीजिए।","q7":"त्रिज्या {r} cm का साबुन का बुलबुला फुलाने में कितना कार्य लगेगा (γ = 0.025 N/m)?","s7":"पृष्ठ ऊर्जा: W = γ × ΔA, और बुलबुले के दो पृष्ठ हैं।","und.cap":"दृश्य: केशिका उन्नयन","und.pre":"दृश्य: दाब आधिक्य"
 },
 te:{
  "name":"తలతన్యత",
  "fsub":"ద్రవ ఉపరితలం ఏ అంచు వెంబడైనా బలం F = γL తో లాగుతుంది (γ = తలతన్యత, L = అంచు పొడవు); ఆ బలం వరకు బరువును మోయగలదు",
  "idea":"నీటి అణువులు ఒకదాన్నొకటి ఆకర్షిస్తాయి. ద్రవం లోపల ఈ లాగుడులు రద్దవుతాయి, కానీ ఉపరితలం వద్ద పక్కలకు, లోపలికి లాగుతాయి, కాబట్టి ఉపరితలం బిగుతైన సాగే పొరలా పనిచేసి తేలికపాటి వస్తువులను మోస్తుంది.",
  "p.gam":"తలతన్యత γ","p.L":"అంచు పొడవు L (అన్ని వైపులా)","p.m":"ద్రవ్యరాశి m",
  "ex.strider":"🦟 చెరువుపై నీటి కీటకం","ex.leaf":"🍃 ఆకు నుండి వేలాడే చుక్క","ex.soap":"🫧 తీగ చట్రంపై సబ్బు పొర","ex.needle":"🪡 నీటిపై తేలే సూది",
  "v.F":"ఉపరితల లాగుడు F = γL","v.W":"బరువు W = mg","v.k":"లాగుడు ÷ బరువు","v.ok":"ఉపరితలం మోస్తుందా?","v.mmax":"మోయగల గరిష్ఠ ద్రవ్యరాశి","v.soapF":"సబ్బు నీటితో లాగుడు (γ = 0.025)",
  "c.yes":"అవును","c.no":"లేదు","c.still":"ఇంకా సరిపోతుంది","c.fails":"సరిపోదు",
  "t1":"ఉపరితలం {L} cm అంచు వెంబడి గరిష్ఠంగా F = γL = {F} mN తో లాగుతుంది. బరువు కేవలం {W} mN, కాబట్టి ఉపరితలం దాన్ని మోస్తుంది (బరువుకు {k} రెట్లు).",
  "t1b":"ఉపరితలం కేవలం F = γL = {F} mN తో లాగగలదు, కానీ బరువు {W} mN, కాబట్టి ఉపరితలం విరిగిపోతుంది.",
  "t2":"ఎందుకు? నీటి లోపలి అణువు అన్ని దిశల్లో సమానంగా లాగబడుతుంది, కానీ ఉపరితల అణువుపై నీరు లేదు: దాని లాగుడు పక్కలకు, లోపలికి ఉంటుంది, కాబట్టి ఉపరితలం పొరలా బిగుతుగా ఉంటుంది.",
  "t3":"అడగండి: సబ్బు ఏం చేస్తుంది? అది γ ను సుమారు 0.025 N/m కు తగ్గిస్తుంది, కాబట్టి అదే అంచు కేవలం {Fs} mN తో లాగుతుంది: {ok}.",
  "t4.strider":"నీటి కీటకాలు తమ తేలికపాటి బరువును పొడవైన, మైనపు, నీటిని దూరంగా ఉంచే కాళ్ళపై పంచుతాయి. పొడవైన అంచు పైకి పెద్ద లాగుడు ఇస్తుంది, కాబట్టి అవి ఉపరితలాన్ని చీల్చకుండా జారుతాయి.",
  "t4.leaf":"చుక్క బరువు {F} mN, అంటే సుమారు {mmax} g నీరు దాటే వరకు ఆకు కొన నుండి వేలాడుతుంది. తర్వాత ఉపరితలం దాన్ని మోయలేక చుక్క రాలిపోతుంది.",
  "t4.soap":"సబ్బు పొరకు రెండు ఉపరితలాలు, కాబట్టి {w} cm తీగకు అంచు {L} cm. సబ్బు γ ను తగ్గిస్తుంది కానీ పొరను సాగేలా, స్థిరంగా చేస్తుంది, అందుకే సబ్బు నీటితో పెద్ద బుడగలు వస్తాయి.",
  "t4.needle":"సూదిని నీటిపై ఉంచిన చిన్న టిష్యూ కాగితం ముక్కపై మెల్లగా పెట్టండి; కాగితం మునుగుతుంది, సూది తేలుతుంది. గిన్నెలు కడిగే ద్రవం ఒక చుక్క వేస్తే సూది మునుగుతుంది.",
  "q1":"బోర్డుపై: γ = {gam} N/m, అంచు L = {L} cm, ద్రవ్యరాశి {m} g. ఉపరితలం వస్తువును మోయగలదా? (g = 9.8 m/s²)",
  "s1a":"F ≥ W, కాబట్టి ఉపరితలం మోస్తుంది","s1b":"F < W, కాబట్టి ఉపరితలం విరిగిపోతుంది","a1a":"అవును: {F} mN ≥ {W} mN","a1b":"లేదు: {F} mN < {W} mN",
  "q2":"γ = {g} N/m గల ద్రవం {L} cm పొడవైన అంచు వెంబడి లాగుతుంది. బలం కనుగొనండి.",
  "q3":"తీగ చట్రంపై సబ్బు పొర {w} cm పొడవైన జారే తీగను {F} mN బలంతో లాగుతుంది. తలతన్యత కనుగొనండి.",
  "s3":"పొరకు రెండు ఉపరితలాలు: L = 2 × తీగ పొడవు = {L} cm",
  "q4":"{L} cm పొడవైన సూది నీటిపై (γ = {g} N/m) రెండు వైపులా ఆనుకుని ఉంది. ఉపరితలం మోయగల గరిష్ఠ ద్రవ్యరాశి ఎంత?",
  "s4":"రెండు వైపులా: L = {L2} cm; హద్దు వద్ద mg = γL",
  "und.soap":"సబ్బు కలిపారు: γ ≈ 0.025 N/m","und.two":"రెండు వైపులా: L = 2 × {v} = {L} cm","und.circ":"అంచు = 2π × {r} = {L} cm",
  "c.holds":"ఉపరితలం మోస్తుంది","c.breaks":"ఉపరితలం విరిగిపోతుంది","c.film":"సబ్బు పొర","c.inset":"దగ్గరగా నీటి అణువులు","c.net":"నికర లాగుడు లోపలికి","c.bal":"సంతులనం",
  "p.mo":"దృశ్యం","p.r":"గొట్టం లేదా బిందువు వ్యాసార్ధం r","p.th":"స్పర్శ కోణం θ","p.rho":"ద్రవ సాంద్రత ρ","ex.wick":"🪔 దీపం వత్తిలో ఎక్కే నూనె","ex.soda":"🥤 సోడా పానీయంలో బుడగలు","v.h":"కేశనాళిక ఆరోహణ h","v.men":"నెలవంక తలం","v.h2":"వ్యాసార్ధం 2r గొట్టంలో h","v.Pc":"అదనపు పీడనం 2γ ÷ r","v.P":"బిందువు: ΔP = 2γ ÷ r","v.Pb":"సబ్బు బుడగ: ΔP = 4γ ÷ r","v.P2":"వ్యాసార్ధం r/2 బిందువు","v.A":"బిందువు ఉపరితలం 4πr²","v.E":"తల శక్తి γ × వైశాల్యం","c.concave":"పుటాకారం","c.convex":"కుంభాకారం","c.flat":"సమతలం","c.bub":"బుడగ","c1":"కేశనాళిక ఆరోహణ: వ్యాసార్ధం {r} mm గొట్టంలో h = 2γ cos θ ÷ (ρ g r) = {h} cm.","c1d":"కేశనాళిక అవరోహణ: cos θ < 0, కాబట్టి h = {h} cm: వ్యాసార్ధం {r} mm గొట్టం లోపల ద్రవం కిందే ఉంటుంది, గాజులో పాదరసంలా.","c2":"స్పర్శ కోణం θ = {th}°: 90° కంటే తక్కువైతే ద్రవం గాజును తడుపుతుంది, నెలవంక పుటాకారం, ద్రవం ఎక్కుతుంది; 90° కంటే ఎక్కువైతే (గాజుపై పాదరసం, దాదాపు 140°) నెలవంక కుంభాకారం, ద్రవం కిందికి నెట్టబడుతుంది.","c3":"అడగండి: రెట్టింపు వెడల్పు గొట్టంలో ఏమవుతుంది? (h సగమై {h2} cm అవుతుంది, ఎందుకంటే h ∝ 1/r. వత్తులు, అద్దుడు కాగితం, తువ్వాళ్ళు, మట్టి ఇలాగే నీటిని పైకి లాగుతాయి.)","c4":"ఎందుకు ఎక్కుతుంది: తలం అంచు చుట్టూ 2πr γ cos θ తో పైకి లాగుతుంది, స్తంభం బరువు ρ g h πr² దాన్ని సంతులనం చేసే వరకు.","t4.wick":"దీపం లేదా కొవ్వొత్తి వత్తి చాలా సన్నని నాళాల కట్ట: నూనె కేశనాళికా చర్య వల్ల ఎక్కి మంటను చేరుతుంది.","p1":"బిందువు లోపల అదనపు పీడనం: r = {r} mm కి ΔP = 2γ ÷ r = {P} Pa. వంపు తలం లోపలి ద్రవాన్ని నొక్కుతుంది.","p2":"సబ్బు బుడగకు లోపలి, బయటి అని రెండు తలాలు, కాబట్టి ΔP = 4γ ÷ r = {Pb} Pa. వ్యాసార్ధం సగమైతే అదనపు పీడనం రెట్టింపు.","p3":"అడగండి: వేర్వేరు పరిమాణాల రెండు సబ్బు బుడగలను ఒక గొట్టంతో కలిపారు. ఏది పెరుగుతుంది? (పెద్దది: చిన్న బుడగలో పీడనం ఎక్కువ, కాబట్టి దాని గాలి పెద్దదానిలోకి వెళ్తుంది.)","p4":"తల శక్తి: ఈ బిందువు ఉపరితలం 4πr² = {A} mm² లో γ × వైశాల్యం = {E} µJ శక్తి ఉంది. ద్రవం అతి తక్కువ తలం ఉండే ఆకారం తీసుకుంటుంది, అందుకే చిన్న బిందువులు గుండ్రంగా ఉంటాయి.","t4.soda":"సోడాలోని చిన్న బుడగల వాయువు ద్రవ పీడనం కంటే {P} Pa ఎక్కువ పీడనంలో ఉంటుంది, కాబట్టి అతి చిన్న బుడగలు తిరిగి కరిగిపోతాయి, పెద్దవి పైకి ఎగుస్తూ పెరుగుతాయి.","t5":"తల శక్తి: γ కొత్త తలం ప్రతి చదరపు మీటరుకు చేయాల్సిన పని కూడా (N/m = J/m²). {L} cm పొడవు, 1 cm వెడల్పు కొత్త పొర చేయడానికి W = γ × ΔA = {E} mJ కావాలి.","q1c":"బోర్డుపై: γ = {gam} N/m, సాంద్రత {rho} kg/m³, స్పర్శ కోణం {th}° ఉన్న ద్రవం వ్యాసార్ధం {r} mm కేశనాళికలో ఉంది. కేశనాళిక ఆరోహణ h కనుగొనండి.","q1p":"బోర్డుపై: γ = {gam} N/m ఉన్న బిందువు వ్యాసార్ధం {r} mm. దాని లోపల, అదే పరిమాణం, γ ఉన్న సబ్బు బుడగ లోపల అదనపు పీడనం కనుగొనండి.","s1p":"సబ్బు బుడగ (రెండు తలాలు): ΔP = 4γ ÷ r = {Pb} Pa.","q5w":"వ్యాసార్ధం {r} mm గాజు కేశనాళికను నీటిలో ముంచారు (γ = 0.072 N/m, θ = 0°). నీరు ఎంత ఎత్తు ఎక్కుతుంది?","q5m":"వ్యాసార్ధం {r} mm గాజు కేశనాళికను పాదరసంలో ముంచారు (γ = 0.465 N/m, θ = 140°, ρ = 13600 kg/m³). మట్టంలో మార్పు కనుగొనండి.","q6b":"సబ్బు బుడగ (γ = 0.025 N/m) వ్యాసార్ధం {r} cm. దాని లోపల అదనపు పీడనం కనుగొనండి.","s6b":"సబ్బు బుడగకు రెండు తలాలు: ΔP = 4γ ÷ r.","q6d":"వాన చినుకు వ్యాసార్ధం {r} mm (γ = 0.072 N/m). దాని లోపల అదనపు పీడనం కనుగొనండి.","q7":"వ్యాసార్ధం {r} cm సబ్బు బుడగను ఊదడానికి ఎంత పని కావాలి (γ = 0.025 N/m)?","s7":"తల శక్తి: W = γ × ΔA, బుడగకు రెండు తలాలు.","und.cap":"దృశ్యం: కేశనాళిక ఆరోహణ","und.pre":"దృశ్యం: అదనపు పీడనం"
 },
 ta:{
  "name":"பரப்பு இழுவிசை",
  "fsub":"திரவப் பரப்பு எந்த விளிம்பின் வழியாகவும் F = γL விசையால் இழுக்கிறது (γ = பரப்பு இழுவிசை, L = விளிம்பின் நீளம்); அந்த விசை வரையிலான எடையைத் தாங்கும்",
  "idea":"நீர் மூலக்கூறுகள் ஒன்றையொன்று ஈர்க்கின்றன. திரவத்தின் உள்ளே இந்த இழுப்புகள் சமன்படுகின்றன, ஆனால் பரப்பில் அவை பக்கவாட்டிலும் உள்நோக்கியும் இழுக்கின்றன, எனவே பரப்பு இழுத்துக் கட்டிய மீள்தோல் போலச் செயல்பட்டு இலேசான பொருள்களைத் தாங்குகிறது.",
  "p.gam":"பரப்பு இழுவிசை γ","p.L":"விளிம்பின் நீளம் L (எல்லாப் பக்கமும்)","p.m":"நிறை m",
  "ex.strider":"🦟 குளத்தின் மேல் நீர்ப் பூச்சி","ex.leaf":"🍃 இலையிலிருந்து தொங்கும் துளி","ex.soap":"🫧 கம்பிச் சட்டத்தில் சோப்புப் படலம்","ex.needle":"🪡 நீரில் மிதக்கும் ஊசி",
  "v.F":"பரப்பு இழுப்பு F = γL","v.W":"எடை W = mg","v.k":"இழுப்பு ÷ எடை","v.ok":"பரப்பு தாங்குமா?","v.mmax":"தாங்கக்கூடிய பெரும நிறை","v.soapF":"சோப்பு நீருடன் இழுப்பு (γ = 0.025)",
  "c.yes":"ஆம்","c.no":"இல்லை","c.still":"இன்னும் போதும்","c.fails":"போதாது",
  "t1":"பரப்பு {L} cm விளிம்பின் வழியாக அதிகபட்சம் F = γL = {F} mN இழுக்கிறது. எடை {W} mN மட்டுமே, எனவே பரப்பு அதைத் தாங்குகிறது (எடையின் {k} மடங்கு).",
  "t1b":"பரப்பு F = γL = {F} mN மட்டுமே இழுக்க முடியும், ஆனால் எடை {W} mN, எனவே பரப்பு உடைகிறது.",
  "t2":"ஏன்? நீரின் உள்ளே உள்ள மூலக்கூறு எல்லாத் திசைகளிலும் சமமாக இழுக்கப்படுகிறது, ஆனால் பரப்பு மூலக்கூறுக்கு மேலே நீர் இல்லை: அதன் இழுப்பு பக்கவாட்டிலும் உள்நோக்கியும், எனவே பரப்பு தோல் போல இறுக்கமாக உள்ளது.",
  "t3":"கேளுங்கள்: சோப்பு என்ன செய்கிறது? அது γ ஐ சுமார் 0.025 N/m ஆகக் குறைக்கிறது, எனவே அதே விளிம்பு {Fs} mN மட்டுமே இழுக்கிறது: {ok}.",
  "t4.strider":"நீர்ப் பூச்சிகள் தம் இலேசான எடையை நீண்ட, மெழுகு பூசிய, நீரை விலக்கும் கால்களில் பரப்புகின்றன. நீண்ட விளிம்பு மேல்நோக்கிப் பெரிய இழுப்பைத் தருவதால் அவை பரப்பை உடைக்காமல் சறுக்குகின்றன.",
  "t4.leaf":"துளியின் எடை {F} mN, அதாவது சுமார் {mmax} g நீரைத் தாண்டும் வரை அது இலை நுனியில் தொங்குகிறது. பிறகு பரப்பு அதைத் தாங்க முடியாமல் துளி விழுகிறது.",
  "t4.soap":"சோப்புப் படலத்துக்கு இரண்டு பரப்புகள், எனவே {w} cm கம்பிக்கு விளிம்பு {L} cm. சோப்பு γ ஐக் குறைத்தாலும் படலத்தை மீள்தன்மையுடனும் நிலையாகவும் ஆக்குகிறது, அதனால்தான் சோப்பு நீரில் பெரிய குமிழிகள் வருகின்றன.",
  "t4.needle":"நீரின் மேல் வைத்த சிறிய திசுத்தாள் துண்டின் மீது ஊசியை மெதுவாக வையுங்கள்; தாள் மூழ்கும், ஊசி மிதக்கும். பாத்திரம் கழுவும் திரவத்தில் ஒரு துளி சேர்த்தால் ஊசி மூழ்கும்.",
  "q1":"பலகையில்: γ = {gam} N/m, விளிம்பு L = {L} cm, நிறை {m} g. பரப்பு பொருளைத் தாங்குமா? (g = 9.8 m/s²)",
  "s1a":"F ≥ W, எனவே பரப்பு தாங்கும்","s1b":"F < W, எனவே பரப்பு உடையும்","a1a":"ஆம்: {F} mN ≥ {W} mN","a1b":"இல்லை: {F} mN < {W} mN",
  "q2":"γ = {g} N/m உள்ள திரவம் {L} cm நீள விளிம்பின் வழியாக இழுக்கிறது. விசையைக் காண்க.",
  "q3":"கம்பிச் சட்டத்தில் உள்ள சோப்புப் படலம் {w} cm நீள நகரும் கம்பியை {F} mN விசையால் இழுக்கிறது. பரப்பு இழுவிசையைக் காண்க.",
  "s3":"படலத்துக்கு இரண்டு பரப்புகள்: L = 2 × கம்பி நீளம் = {L} cm",
  "q4":"{L} cm நீள ஊசி நீரின் மேல் (γ = {g} N/m) இரு பக்கமும் தாங்கப்படுகிறது. பரப்பு தாங்கக்கூடிய பெரும நிறை என்ன?",
  "s4":"இரு பக்கமும்: L = {L2} cm; எல்லையில் mg = γL",
  "und.soap":"சோப்பு சேர்த்தது: γ ≈ 0.025 N/m","und.two":"இரு பக்கமும்: L = 2 × {v} = {L} cm","und.circ":"விளிம்பு = 2π × {r} = {L} cm",
  "c.holds":"பரப்பு தாங்குகிறது","c.breaks":"பரப்பு உடைகிறது","c.film":"சோப்புப் படலம்","c.inset":"அருகில் நீர் மூலக்கூறுகள்","c.net":"நிகர இழுப்பு உள்நோக்கி","c.bal":"சமநிலை",
  "p.mo":"காட்சி","p.r":"குழாய் அல்லது துளி ஆரம் r","p.th":"தொடு கோணம் θ","p.rho":"திரவ அடர்த்தி ρ","ex.wick":"🪔 விளக்குத் திரியில் ஏறும் எண்ணெய்","ex.soda":"🥤 சோடா பானத்தில் குமிழ்கள்","v.h":"நுண்புழை ஏற்றம் h","v.men":"பிறைத் தளம்","v.h2":"ஆரம் 2r குழாயில் h","v.Pc":"மிகை அழுத்தம் 2γ ÷ r","v.P":"துளி: ΔP = 2γ ÷ r","v.Pb":"சோப்புக் குமிழ்: ΔP = 4γ ÷ r","v.P2":"ஆரம் r/2 துளி","v.A":"துளியின் பரப்பு 4πr²","v.E":"பரப்பு ஆற்றல் γ × பரப்பு","c.concave":"குழிவு","c.convex":"குவிவு","c.flat":"தட்டை","c.bub":"குமிழ்","c1":"நுண்புழை ஏற்றம்: ஆரம் {r} mm குழாயில் h = 2γ cos θ ÷ (ρ g r) = {h} cm.","c1d":"நுண்புழை இறக்கம்: cos θ < 0, எனவே h = {h} cm: ஆரம் {r} mm குழாயின் உள்ளே திரவம் தாழ்வாக நிற்கிறது, கண்ணாடியில் பாதரசம் போல.","c2":"தொடு கோணம் θ = {th}°: 90° க்குக் குறைவெனில் திரவம் கண்ணாடியை நனைக்கிறது, பிறைத் தளம் குழிவு, திரவம் ஏறுகிறது; 90° க்கு மேல் (கண்ணாடியில் பாதரசம், சுமார் 140°) பிறைத் தளம் குவிவு, திரவம் கீழே தள்ளப்படுகிறது.","c3":"கேளுங்கள்: இரு மடங்கு அகலக் குழாயில் என்ன ஆகும்? (h பாதியாகி {h2} cm ஆகிறது, ஏனெனில் h ∝ 1/r. திரிகள், ஒற்றுத்தாள், துண்டுகள், மண் இப்படித்தான் நீரை மேலே இழுக்கின்றன.)","c4":"ஏன் ஏறுகிறது: பரப்பு விளிம்பைச் சுற்றி 2πr γ cos θ விசையுடன் மேலே இழுக்கிறது, தம்பத்தின் எடை ρ g h πr² அதைச் சமன் செய்யும் வரை.","t4.wick":"விளக்கு அல்லது மெழுகுவர்த்தித் திரி மிக மெல்லிய குழாய்களின் கட்டு: எண்ணெய் நுண்புழைச் செயலால் ஏறிச் சுடரை அடைகிறது.","p1":"துளியின் உள்ளே மிகை அழுத்தம்: r = {r} mm க்கு ΔP = 2γ ÷ r = {P} Pa. வளைந்த பரப்பு உள்ளிருக்கும் திரவத்தை அழுத்துகிறது.","p2":"சோப்புக் குமிழுக்கு உள், வெளி என இரு பரப்புகள், எனவே ΔP = 4γ ÷ r = {Pb} Pa. ஆரம் பாதியானால் மிகை அழுத்தம் இரு மடங்கு.","p3":"கேளுங்கள்: வெவ்வேறு அளவுள்ள இரு சோப்புக் குமிழ்கள் ஒரு குழாயால் இணைக்கப்படுகின்றன. எது வளரும்? (பெரியது: சிறிய குமிழில் அழுத்தம் அதிகம், எனவே அதன் காற்று பெரியதுக்குள் பாய்கிறது.)","p4":"பரப்பு ஆற்றல்: இந்தத் துளியின் பரப்பு 4πr² = {A} mm² இல் γ × பரப்பு = {E} µJ ஆற்றல் உள்ளது. திரவம் குறைந்த பரப்புள்ள வடிவத்தை எடுப்பதால் சிறு துளிகள் உருண்டையாக உள்ளன.","t4.soda":"சோடாவின் சிறு குமிழ்களில் உள்ள வாயு திரவ அழுத்தத்தைவிட {P} Pa அதிக அழுத்தத்தில் உள்ளது, எனவே மிகச் சிறிய குமிழ்கள் மீண்டும் கரைகின்றன, பெரியவை மேலே எழும்போது வளர்கின்றன.","t5":"பரப்பு ஆற்றல்: γ என்பது புதிய பரப்பின் ஒவ்வொரு சதுர மீட்டருக்குமான வேலையும் ஆகும் (N/m = J/m²). {L} cm நீளம், 1 cm அகலப் புதிய படலம் உருவாக்க W = γ × ΔA = {E} mJ தேவை.","q1c":"பலகையில்: γ = {gam} N/m, அடர்த்தி {rho} kg/m³, தொடு கோணம் {th}° உள்ள திரவம் ஆரம் {r} mm நுண்புழைக் குழாயில் உள்ளது. நுண்புழை ஏற்றம் h ஐக் காண்க.","q1p":"பலகையில்: γ = {gam} N/m உள்ள துளியின் ஆரம் {r} mm. அதன் உள்ளேயும், அதே அளவு, γ உள்ள சோப்புக் குமிழின் உள்ளேயும் மிகை அழுத்தத்தைக் காண்க.","s1p":"சோப்புக் குமிழ் (இரு பரப்புகள்): ΔP = 4γ ÷ r = {Pb} Pa.","q5w":"ஆரம் {r} mm கண்ணாடி நுண்புழைக் குழாய் நீரில் அமிழ்த்தப்படுகிறது (γ = 0.072 N/m, θ = 0°). நீர் எவ்வளவு உயரம் ஏறும்?","q5m":"ஆரம் {r} mm கண்ணாடி நுண்புழைக் குழாய் பாதரசத்தில் அமிழ்த்தப்படுகிறது (γ = 0.465 N/m, θ = 140°, ρ = 13600 kg/m³). மட்ட மாற்றத்தைக் காண்க.","q6b":"சோப்புக் குமிழின் (γ = 0.025 N/m) ஆரம் {r} cm. அதன் உள்ளே மிகை அழுத்தத்தைக் காண்க.","s6b":"சோப்புக் குமிழுக்கு இரு பரப்புகள்: ΔP = 4γ ÷ r.","q6d":"மழைத்துளியின் ஆரம் {r} mm (γ = 0.072 N/m). அதன் உள்ளே மிகை அழுத்தத்தைக் காண்க.","q7":"ஆரம் {r} cm சோப்புக் குமிழை ஊத எவ்வளவு வேலை தேவை (γ = 0.025 N/m)?","s7":"பரப்பு ஆற்றல்: W = γ × ΔA, குமிழுக்கு இரு பரப்புகள்.","und.cap":"காட்சி: நுண்புழை ஏற்றம்","und.pre":"காட்சி: மிகை அழுத்தம்"
 },
 kn:{
  "name":"ಮೇಲ್ಮೈ ಸೆಳೆತ",
  "fsub":"ದ್ರವದ ಮೇಲ್ಮೈ ಯಾವುದೇ ಅಂಚಿನ ಉದ್ದಕ್ಕೂ ಬಲ F = γL ನಿಂದ ಎಳೆಯುತ್ತದೆ (γ = ಮೇಲ್ಮೈ ಸೆಳೆತ, L = ಅಂಚಿನ ಉದ್ದ); ಆ ಬಲದವರೆಗಿನ ತೂಕವನ್ನು ಹೊರಬಲ್ಲದು",
  "idea":"ನೀರಿನ ಅಣುಗಳು ಒಂದನ್ನೊಂದು ಆಕರ್ಷಿಸುತ್ತವೆ. ದ್ರವದ ಒಳಗೆ ಈ ಎಳೆತಗಳು ರದ್ದಾಗುತ್ತವೆ, ಆದರೆ ಮೇಲ್ಮೈಯಲ್ಲಿ ಅವು ಪಕ್ಕಕ್ಕೆ ಮತ್ತು ಒಳಕ್ಕೆ ಎಳೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಮೇಲ್ಮೈ ಬಿಗಿದ ಸ್ಥಿತಿಸ್ಥಾಪಕ ಚರ್ಮದಂತೆ ವರ್ತಿಸಿ ಹಗುರ ವಸ್ತುಗಳನ್ನು ಹೊರುತ್ತದೆ.",
  "p.gam":"ಮೇಲ್ಮೈ ಸೆಳೆತ γ","p.L":"ಅಂಚಿನ ಉದ್ದ L (ಎಲ್ಲಾ ಬದಿ)","p.m":"ದ್ರವ್ಯರಾಶಿ m",
  "ex.strider":"🦟 ಕೊಳದ ಮೇಲೆ ನೀರಿನ ಕೀಟ","ex.leaf":"🍃 ಎಲೆಯಿಂದ ತೂಗುವ ಹನಿ","ex.soap":"🫧 ತಂತಿ ಚೌಕಟ್ಟಿನ ಮೇಲೆ ಸಾಬೂನು ಪದರ","ex.needle":"🪡 ನೀರಿನ ಮೇಲೆ ತೇಲುವ ಸೂಜಿ",
  "v.F":"ಮೇಲ್ಮೈ ಎಳೆತ F = γL","v.W":"ತೂಕ W = mg","v.k":"ಎಳೆತ ÷ ತೂಕ","v.ok":"ಮೇಲ್ಮೈ ಹೊರುತ್ತದೆಯೇ?","v.mmax":"ಹೊರಬಲ್ಲ ಗರಿಷ್ಠ ದ್ರವ್ಯರಾಶಿ","v.soapF":"ಸಾಬೂನು ನೀರಿನೊಂದಿಗೆ ಎಳೆತ (γ = 0.025)",
  "c.yes":"ಹೌದು","c.no":"ಇಲ್ಲ","c.still":"ಇನ್ನೂ ಸಾಕು","c.fails":"ಸಾಲದು",
  "t1":"ಮೇಲ್ಮೈ {L} cm ಅಂಚಿನ ಉದ್ದಕ್ಕೂ ಗರಿಷ್ಠ F = γL = {F} mN ಎಳೆಯುತ್ತದೆ. ತೂಕ ಕೇವಲ {W} mN, ಆದ್ದರಿಂದ ಮೇಲ್ಮೈ ಅದನ್ನು ಹೊರುತ್ತದೆ (ತೂಕದ {k} ಪಟ್ಟು).",
  "t1b":"ಮೇಲ್ಮೈ ಕೇವಲ F = γL = {F} mN ಎಳೆಯಬಲ್ಲದು, ಆದರೆ ತೂಕ {W} mN, ಆದ್ದರಿಂದ ಮೇಲ್ಮೈ ಒಡೆಯುತ್ತದೆ.",
  "t2":"ಏಕೆ? ನೀರಿನ ಒಳಗಿನ ಅಣು ಎಲ್ಲಾ ದಿಕ್ಕುಗಳಲ್ಲಿ ಸಮವಾಗಿ ಎಳೆಯಲ್ಪಡುತ್ತದೆ, ಆದರೆ ಮೇಲ್ಮೈ ಅಣುವಿನ ಮೇಲೆ ನೀರಿಲ್ಲ: ಅದರ ಎಳೆತ ಪಕ್ಕಕ್ಕೆ ಮತ್ತು ಒಳಕ್ಕೆ, ಆದ್ದರಿಂದ ಮೇಲ್ಮೈ ಚರ್ಮದಂತೆ ಬಿಗಿಯಾಗಿರುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಸಾಬೂನು ಏನು ಮಾಡುತ್ತದೆ? ಅದು γ ಅನ್ನು ಸುಮಾರು 0.025 N/m ಗೆ ಇಳಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದೇ ಅಂಚು ಕೇವಲ {Fs} mN ಎಳೆಯುತ್ತದೆ: {ok}.",
  "t4.strider":"ನೀರಿನ ಕೀಟಗಳು ತಮ್ಮ ಹಗುರ ತೂಕವನ್ನು ಉದ್ದ, ಮೇಣದಂತಹ, ನೀರನ್ನು ದೂರ ತಳ್ಳುವ ಕಾಲುಗಳ ಮೇಲೆ ಹಂಚುತ್ತವೆ. ಉದ್ದ ಅಂಚು ಮೇಲಕ್ಕೆ ದೊಡ್ಡ ಎಳೆತ ನೀಡುವುದರಿಂದ ಅವು ಮೇಲ್ಮೈ ಒಡೆಯದೆ ಜಾರುತ್ತವೆ.",
  "t4.leaf":"ಹನಿಯ ತೂಕ {F} mN, ಅಂದರೆ ಸುಮಾರು {mmax} g ನೀರು ದಾಟುವವರೆಗೆ ಅದು ಎಲೆಯ ತುದಿಯಿಂದ ತೂಗುತ್ತದೆ. ನಂತರ ಮೇಲ್ಮೈ ಅದನ್ನು ಹೊರಲಾರದೆ ಹನಿ ಬೀಳುತ್ತದೆ.",
  "t4.soap":"ಸಾಬೂನು ಪದರಕ್ಕೆ ಎರಡು ಮೇಲ್ಮೈಗಳು, ಆದ್ದರಿಂದ {w} cm ತಂತಿಗೆ ಅಂಚು {L} cm. ಸಾಬೂನು γ ಇಳಿಸಿದರೂ ಪದರವನ್ನು ಹಿಗ್ಗುವ, ಸ್ಥಿರವಾಗಿಸುತ್ತದೆ, ಅದಕ್ಕೇ ಸಾಬೂನು ನೀರಿನಿಂದ ದೊಡ್ಡ ಗುಳ್ಳೆಗಳು ಬರುತ್ತವೆ.",
  "t4.needle":"ನೀರಿನ ಮೇಲಿಟ್ಟ ಸಣ್ಣ ಟಿಶ್ಯೂ ಕಾಗದದ ತುಂಡಿನ ಮೇಲೆ ಸೂಜಿಯನ್ನು ನಿಧಾನವಾಗಿ ಇಡಿ; ಕಾಗದ ಮುಳುಗುತ್ತದೆ, ಸೂಜಿ ತೇಲುತ್ತದೆ. ಪಾತ್ರೆ ತೊಳೆಯುವ ದ್ರವದ ಒಂದು ಹನಿ ಹಾಕಿದರೆ ಸೂಜಿ ಮುಳುಗುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: γ = {gam} N/m, ಅಂಚು L = {L} cm, ದ್ರವ್ಯರಾಶಿ {m} g. ಮೇಲ್ಮೈ ವಸ್ತುವನ್ನು ಹೊರಬಲ್ಲದೇ? (g = 9.8 m/s²)",
  "s1a":"F ≥ W, ಆದ್ದರಿಂದ ಮೇಲ್ಮೈ ಹೊರುತ್ತದೆ","s1b":"F < W, ಆದ್ದರಿಂದ ಮೇಲ್ಮೈ ಒಡೆಯುತ್ತದೆ","a1a":"ಹೌದು: {F} mN ≥ {W} mN","a1b":"ಇಲ್ಲ: {F} mN < {W} mN",
  "q2":"γ = {g} N/m ಇರುವ ದ್ರವ {L} cm ಉದ್ದದ ಅಂಚಿನ ಉದ್ದಕ್ಕೂ ಎಳೆಯುತ್ತದೆ. ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ತಂತಿ ಚೌಕಟ್ಟಿನ ಮೇಲಿನ ಸಾಬೂನು ಪದರ {w} cm ಉದ್ದದ ಜಾರುವ ತಂತಿಯನ್ನು {F} mN ಬಲದಿಂದ ಎಳೆಯುತ್ತದೆ. ಮೇಲ್ಮೈ ಸೆಳೆತ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3":"ಪದರಕ್ಕೆ ಎರಡು ಮೇಲ್ಮೈಗಳು: L = 2 × ತಂತಿಯ ಉದ್ದ = {L} cm",
  "q4":"{L} cm ಉದ್ದದ ಸೂಜಿ ನೀರಿನ ಮೇಲೆ (γ = {g} N/m) ಎರಡೂ ಬದಿಯಿಂದ ಆಧಾರ ಪಡೆದಿದೆ. ಮೇಲ್ಮೈ ಹೊರಬಲ್ಲ ಗರಿಷ್ಠ ದ್ರವ್ಯರಾಶಿ ಎಷ್ಟು?",
  "s4":"ಎರಡೂ ಬದಿ: L = {L2} cm; ಮಿತಿಯಲ್ಲಿ mg = γL",
  "und.soap":"ಸಾಬೂನು ಸೇರಿಸಿದೆ: γ ≈ 0.025 N/m","und.two":"ಎರಡೂ ಬದಿ: L = 2 × {v} = {L} cm","und.circ":"ಅಂಚು = 2π × {r} = {L} cm",
  "c.holds":"ಮೇಲ್ಮೈ ಹೊರುತ್ತದೆ","c.breaks":"ಮೇಲ್ಮೈ ಒಡೆಯುತ್ತದೆ","c.film":"ಸಾಬೂನು ಪದರ","c.inset":"ಹತ್ತಿರದಿಂದ ನೀರಿನ ಅಣುಗಳು","c.net":"ನಿವ್ವಳ ಎಳೆತ ಒಳಕ್ಕೆ","c.bal":"ಸಮತೋಲನ",
  "p.mo":"ನೋಟ","p.r":"ಕೊಳವೆ ಅಥವಾ ಹನಿಯ ತ್ರಿಜ್ಯ r","p.th":"ಸ್ಪರ್ಶ ಕೋನ θ","p.rho":"ದ್ರವದ ಸಾಂದ್ರತೆ ρ","ex.wick":"🪔 ದೀಪದ ಬತ್ತಿಯಲ್ಲಿ ಏರುವ ಎಣ್ಣೆ","ex.soda":"🥤 ಸೋಡಾ ಪಾನೀಯದ ಗುಳ್ಳೆಗಳು","v.h":"ಲೋಮನಾಳ ಏರಿಕೆ h","v.men":"ಚಂದ್ರಾಕಾರ ಮೇಲ್ಮೈ","v.h2":"ತ್ರಿಜ್ಯ 2r ಕೊಳವೆಯಲ್ಲಿ h","v.Pc":"ಹೆಚ್ಚುವರಿ ಒತ್ತಡ 2γ ÷ r","v.P":"ಹನಿ: ΔP = 2γ ÷ r","v.Pb":"ಸಾಬೂನು ಗುಳ್ಳೆ: ΔP = 4γ ÷ r","v.P2":"ತ್ರಿಜ್ಯ r/2 ಹನಿ","v.A":"ಹನಿಯ ಮೇಲ್ಮೈ 4πr²","v.E":"ಮೇಲ್ಮೈ ಶಕ್ತಿ γ × ವಿಸ್ತೀರ್ಣ","c.concave":"ನಿಮ್ನ","c.convex":"ಪೀನ","c.flat":"ಸಮತಟ್ಟು","c.bub":"ಗುಳ್ಳೆ","c1":"ಲೋಮನಾಳ ಏರಿಕೆ: ತ್ರಿಜ್ಯ {r} mm ಕೊಳವೆಯಲ್ಲಿ h = 2γ cos θ ÷ (ρ g r) = {h} cm.","c1d":"ಲೋಮನಾಳ ಇಳಿಕೆ: cos θ < 0, ಆದ್ದರಿಂದ h = {h} cm: ತ್ರಿಜ್ಯ {r} mm ಕೊಳವೆಯೊಳಗೆ ದ್ರವ ಕೆಳಗೇ ನಿಲ್ಲುತ್ತದೆ, ಗಾಜಿನಲ್ಲಿ ಪಾದರಸದಂತೆ.","c2":"ಸ್ಪರ್ಶ ಕೋನ θ = {th}°: 90° ಗಿಂತ ಕಡಿಮೆಯಾದರೆ ದ್ರವ ಗಾಜನ್ನು ಒದ್ದೆ ಮಾಡುತ್ತದೆ, ಮೇಲ್ಮೈ ನಿಮ್ನ, ದ್ರವ ಏರುತ್ತದೆ; 90° ಗಿಂತ ಹೆಚ್ಚಾದರೆ (ಗಾಜಿನ ಮೇಲೆ ಪಾದರಸ, ಸುಮಾರು 140°) ಮೇಲ್ಮೈ ಪೀನ, ದ್ರವ ಕೆಳಗೆ ತಳ್ಳಲ್ಪಡುತ್ತದೆ.","c3":"ಕೇಳಿ: ಎರಡರಷ್ಟು ಅಗಲದ ಕೊಳವೆಯಲ್ಲಿ ಏನಾಗುತ್ತದೆ? (h ಅರ್ಧವಾಗಿ {h2} cm ಆಗುತ್ತದೆ, ಏಕೆಂದರೆ h ∝ 1/r. ಬತ್ತಿ, ಒತ್ತು ಕಾಗದ, ಟವಲ್, ಮಣ್ಣು ಹೀಗೆಯೇ ನೀರನ್ನು ಮೇಲೆತ್ತುತ್ತವೆ.)","c4":"ಏಕೆ ಏರುತ್ತದೆ: ಮೇಲ್ಮೈ ಅಂಚಿನ ಸುತ್ತ 2πr γ cos θ ದಿಂದ ಮೇಲೆಳೆಯುತ್ತದೆ, ಸ್ತಂಭದ ತೂಕ ρ g h πr² ಅದನ್ನು ಸಮತೋಲನಗೊಳಿಸುವವರೆಗೆ.","t4.wick":"ದೀಪ ಅಥವಾ ಮೇಣದಬತ್ತಿಯ ಬತ್ತಿ ಅತಿ ತೆಳು ನಾಳಗಳ ಕಟ್ಟು: ಎಣ್ಣೆ ಲೋಮನಾಳ ಕ್ರಿಯೆಯಿಂದ ಏರಿ ಜ್ವಾಲೆಯನ್ನು ತಲುಪುತ್ತದೆ.","p1":"ಹನಿಯೊಳಗಿನ ಹೆಚ್ಚುವರಿ ಒತ್ತಡ: r = {r} mm ಗೆ ΔP = 2γ ÷ r = {P} Pa. ಬಾಗಿದ ಮೇಲ್ಮೈ ಒಳಗಿನ ದ್ರವವನ್ನು ಒತ್ತುತ್ತದೆ.","p2":"ಸಾಬೂನು ಗುಳ್ಳೆಗೆ ಒಳ ಮತ್ತು ಹೊರ ಎಂದು ಎರಡು ಮೇಲ್ಮೈಗಳು, ಆದ್ದರಿಂದ ΔP = 4γ ÷ r = {Pb} Pa. ತ್ರಿಜ್ಯ ಅರ್ಧವಾದರೆ ಹೆಚ್ಚುವರಿ ಒತ್ತಡ ಎರಡರಷ್ಟು.","p3":"ಕೇಳಿ: ಬೇರೆ ಗಾತ್ರದ ಎರಡು ಸಾಬೂನು ಗುಳ್ಳೆಗಳನ್ನು ಒಂದು ಕೊಳವೆಯಿಂದ ಜೋಡಿಸಲಾಗಿದೆ. ಯಾವುದು ಬೆಳೆಯುತ್ತದೆ? (ದೊಡ್ಡದು: ಚಿಕ್ಕ ಗುಳ್ಳೆಯಲ್ಲಿ ಒತ್ತಡ ಹೆಚ್ಚು, ಅದರ ಗಾಳಿ ದೊಡ್ಡದರೊಳಗೆ ಹರಿಯುತ್ತದೆ.)","p4":"ಮೇಲ್ಮೈ ಶಕ್ತಿ: ಈ ಹನಿಯ ಮೇಲ್ಮೈ 4πr² = {A} mm² ನಲ್ಲಿ γ × ವಿಸ್ತೀರ್ಣ = {E} µJ ಶಕ್ತಿ ಇದೆ. ದ್ರವ ಕನಿಷ್ಠ ಮೇಲ್ಮೈಯ ಆಕಾರ ಪಡೆಯುವುದರಿಂದ ಚಿಕ್ಕ ಹನಿಗಳು ದುಂಡಗಿರುತ್ತವೆ.","t4.soda":"ಸೋಡಾದ ಚಿಕ್ಕ ಗುಳ್ಳೆಗಳ ಅನಿಲ ದ್ರವದ ಒತ್ತಡಕ್ಕಿಂತ {P} Pa ಹೆಚ್ಚಿನ ಒತ್ತಡದಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಅತಿ ಚಿಕ್ಕ ಗುಳ್ಳೆಗಳು ಮತ್ತೆ ಕರಗುತ್ತವೆ, ದೊಡ್ಡವು ಮೇಲೇರುತ್ತಾ ಬೆಳೆಯುತ್ತವೆ.","t5":"ಮೇಲ್ಮೈ ಶಕ್ತಿ: γ ಹೊಸ ಮೇಲ್ಮೈಯ ಪ್ರತಿ ಚದರ ಮೀಟರ್‌ಗೆ ಬೇಕಾದ ಕೆಲಸವೂ ಹೌದು (N/m = J/m²). {L} cm ಉದ್ದ, 1 cm ಅಗಲದ ಹೊಸ ಪದರ ಮಾಡಲು W = γ × ΔA = {E} mJ ಬೇಕು.","q1c":"ಫಲಕದಲ್ಲಿ: γ = {gam} N/m, ಸಾಂದ್ರತೆ {rho} kg/m³, ಸ್ಪರ್ಶ ಕೋನ {th}° ಇರುವ ದ್ರವ ತ್ರಿಜ್ಯ {r} mm ಲೋಮನಾಳದಲ್ಲಿದೆ. ಲೋಮನಾಳ ಏರಿಕೆ h ಕಂಡುಹಿಡಿಯಿರಿ.","q1p":"ಫಲಕದಲ್ಲಿ: γ = {gam} N/m ಇರುವ ಹನಿಯ ತ್ರಿಜ್ಯ {r} mm. ಅದರೊಳಗೆ, ಮತ್ತು ಅದೇ ಗಾತ್ರ, γ ಇರುವ ಸಾಬೂನು ಗುಳ್ಳೆಯೊಳಗೆ ಹೆಚ್ಚುವರಿ ಒತ್ತಡ ಕಂಡುಹಿಡಿಯಿರಿ.","s1p":"ಸಾಬೂನು ಗುಳ್ಳೆ (ಎರಡು ಮೇಲ್ಮೈಗಳು): ΔP = 4γ ÷ r = {Pb} Pa.","q5w":"ತ್ರಿಜ್ಯ {r} mm ಗಾಜಿನ ಲೋಮನಾಳವನ್ನು ನೀರಿನಲ್ಲಿ ಮುಳುಗಿಸಲಾಗಿದೆ (γ = 0.072 N/m, θ = 0°). ನೀರು ಎಷ್ಟು ಎತ್ತರ ಏರುತ್ತದೆ?","q5m":"ತ್ರಿಜ್ಯ {r} mm ಗಾಜಿನ ಲೋಮನಾಳವನ್ನು ಪಾದರಸದಲ್ಲಿ ಮುಳುಗಿಸಲಾಗಿದೆ (γ = 0.465 N/m, θ = 140°, ρ = 13600 kg/m³). ಮಟ್ಟದ ಬದಲಾವಣೆ ಕಂಡುಹಿಡಿಯಿರಿ.","q6b":"ಸಾಬೂನು ಗುಳ್ಳೆಯ (γ = 0.025 N/m) ತ್ರಿಜ್ಯ {r} cm. ಅದರೊಳಗಿನ ಹೆಚ್ಚುವರಿ ಒತ್ತಡ ಕಂಡುಹಿಡಿಯಿರಿ.","s6b":"ಸಾಬೂನು ಗುಳ್ಳೆಗೆ ಎರಡು ಮೇಲ್ಮೈಗಳು: ΔP = 4γ ÷ r.","q6d":"ಮಳೆಹನಿಯ ತ್ರಿಜ್ಯ {r} mm (γ = 0.072 N/m). ಅದರೊಳಗಿನ ಹೆಚ್ಚುವರಿ ಒತ್ತಡ ಕಂಡುಹಿಡಿಯಿರಿ.","q7":"ತ್ರಿಜ್ಯ {r} cm ಸಾಬೂನು ಗುಳ್ಳೆ ಊದಲು ಎಷ್ಟು ಕೆಲಸ ಬೇಕು (γ = 0.025 N/m)?","s7":"ಮೇಲ್ಮೈ ಶಕ್ತಿ: W = γ × ΔA, ಗುಳ್ಳೆಗೆ ಎರಡು ಮೇಲ್ಮೈಗಳು.","und.cap":"ನೋಟ: ಲೋಮನಾಳ ಏರಿಕೆ","und.pre":"ನೋಟ: ಹೆಚ್ಚುವರಿ ಒತ್ತಡ"
 }
},
// sb = words that win this topic over Archimedes (float/sink), Soaps (soap) and Interference (soap film);
// soapy = "soap added" words (lower γ); radiusw = radius words (a drop's edge is 2πr); edgew = "edge/contact" words (the length is already the whole edge)
kw:{
  en:{law:["surface tension","surface film","capillar","meniscus","skin of water","water skin","excess pressure","angle of contact","capillary rise"],
    ex:{strider:["water strider","pond skater","strider"],leaf:["leaf tip","drop on a leaf","drop hanging","hanging drop","dew drop"],soap:["wire frame","bubble wand","soap bubble","film on a wire"],needle:["needle","paper clip","pin "],wick:["wick","lamp","candle"],soda:["fizzy","soda","soft drink"]},
    param:{gam:["tension"],L:["length"],m:["mass"]},
    sb:["surface tension","water strider","pond skater","floating needle","needle float","float a needle","needle on water","wire frame","bubble wand","hanging drop","drop hanging","paper clip float","excess pressure","angle of contact","capillary rise"],
    soapy:["soap","detergent","washing liquid","dish soap"],radiusw:["radius"],edgew:["edge","contact"],mcap:["capillar","wick","blotting","angle of contact","contact angle"],mpre:["excess pressure","pressure inside","inside a drop","inside a bubble"]},
  es:{law:["tensión superficial","película superficial","menisco","capilar","exceso de presión","ascenso capilar","ángulo de contacto"],
    ex:{strider:["zapatero de agua","patinador de agua"],leaf:["punta de la hoja","gota colgando","rocío"],soap:["marco de alambre","pompa de jabón","burbuja de jabón"],needle:["aguja","clip"],wick:["mecha","lámpara","vela"],soda:["refresco","gaseosa"]},
    param:{gam:["tensión"],L:["longitud"],m:["masa"]},
    sb:["tensión superficial","zapatero de agua","aguja flota","aguja que flota","marco de alambre","gota colgando","exceso de presión","ascenso capilar","ángulo de contacto"],
    soapy:["jabón","detergente","lavavajillas"],radiusw:["radio"],edgew:["borde","contacto"],mcap:["capilar","mecha","ángulo de contacto"],mpre:["exceso de presión","presión dentro","presión interior"]},
  hi:{law:["पृष्ठ तनाव","पृष्ठीय तनाव","केशिका","नवचंद्रक","केशिका उन्नयन","दाब आधिक्य","स्पर्श कोण"],
    ex:{strider:["जल-कीट","जल कीट"],leaf:["पत्ती की नोक","लटकी बूँद","ओस"],soap:["तार के ढाँचे","साबुन की परत","साबुन के बुलबुले"],needle:["सुई","पिन"],wick:["बत्ती","दीये"],soda:["सोडा"]},
    param:{gam:["तनाव"],L:["लंबाई"],m:["द्रव्यमान"]},
    sb:["पृष्ठ तनाव","पृष्ठीय तनाव","जल-कीट","तैरती सुई","तार के ढाँचे","केशिका उन्नयन","दाब आधिक्य","स्पर्श कोण"],
    soapy:["साबुन","डिटर्जेंट"],radiusw:["त्रिज्या"],edgew:["किनारा","किनारे"],mcap:["केशिका","बत्ती","स्पर्श कोण"],mpre:["दाब आधिक्य","भीतर दाब","अतिरिक्त दाब"]},
  te:{law:["తలతన్యత","ఉపరితల తన్యత","కేశనాళిక","నెలవంక","కేశనాళిక","అదనపు పీడన","స్పర్శ కోణ"],
    ex:{strider:["నీటి కీటక","నీటిపై నడిచే"],leaf:["ఆకు కొన","వేలాడే చుక్క","మంచు బిందు"],soap:["తీగ చట్ర","సబ్బు పొర","సబ్బు బుడగ"],needle:["సూది","పిన్"],wick:["వత్తి","దీపం"],soda:["సోడా"]},
    param:{gam:["తన్యత"],L:["పొడవు"],m:["ద్రవ్యరాశి"]},
    sb:["తలతన్యత","ఉపరితల తన్యత","నీటి కీటక","తేలే సూది","తీగ చట్ర","కేశనాళిక","అదనపు పీడన","స్పర్శ కోణ"],
    soapy:["సబ్బు","డిటర్జెంట్"],radiusw:["వ్యాసార్థం"],edgew:["అంచు"],mcap:["కేశనాళిక","వత్తి","స్పర్శ కోణ"],mpre:["అదనపు పీడన","లోపల పీడన"]},
  ta:{law:["பரப்பு இழுவிசை","மேற்பரப்பு இழுவிசை","நுண்புழை","பிறை வடிவ","நுண்புழை","மிகை அழுத்த","தொடு கோண"],
    ex:{strider:["நீர்ப் பூச்சி","நீர் மேல் நடக்கும்"],leaf:["இலை நுனி","தொங்கும் துளி","பனித்துளி"],soap:["கம்பிச் சட்ட","சோப்புப் படல","சோப்புக் குமிழி"],needle:["ஊசி","குண்டூசி"],wick:["திரி","விளக்கு"],soda:["சோடா"]},
    param:{gam:["இழுவிசை"],L:["நீளம்"],m:["நிறை"]},
    sb:["பரப்பு இழுவிசை","மேற்பரப்பு இழுவிசை","நீர்ப் பூச்சி","மிதக்கும் ஊசி","கம்பிச் சட்ட","நுண்புழை","மிகை அழுத்த","தொடு கோண"],
    soapy:["சோப்பு","சலவைத் தூள்"],radiusw:["ஆரம்"],edgew:["விளிம்பு"],mcap:["நுண்புழை","திரி","தொடு கோண"],mpre:["மிகை அழுத்த","உள்ளே அழுத்த"]},
  kn:{law:["ಮೇಲ್ಮೈ ಸೆಳೆತ","ಮೇಲ್ಮೈ ಒತ್ತಡ","ಲೋಮನಾಳ","ಚಂದ್ರಾಕೃತಿ","ಲೋಮನಾಳ","ಹೆಚ್ಚುವರಿ ಒತ್ತಡ","ಸ್ಪರ್ಶ ಕೋನ"],
    ex:{strider:["ನೀರಿನ ಕೀಟ","ನೀರಿನ ಮೇಲೆ ನಡೆಯುವ"],leaf:["ಎಲೆಯ ತುದಿ","ತೂಗುವ ಹನಿ","ಇಬ್ಬನಿ"],soap:["ತಂತಿ ಚೌಕಟ್ಟ","ಸಾಬೂನು ಪದರ","ಸಾಬೂನು ಗುಳ್ಳೆ"],needle:["ಸೂಜಿ","ಪಿನ್"],wick:["ಬತ್ತಿ","ದೀಪ"],soda:["ಸೋಡಾ"]},
    param:{gam:["ಸೆಳೆತ"],L:["ಉದ್ದ"],m:["ದ್ರವ್ಯರಾಶಿ"]},
    sb:["ಮೇಲ್ಮೈ ಸೆಳೆತ","ನೀರಿನ ಕೀಟ","ನೀರಿನ ಮೇಲೆ ನಡೆಯುವ","ತೇಲುವ ಸೂಜಿ","ತಂತಿ ಚೌಕಟ್ಟ","ಲೋಮನಾಳ","ಹೆಚ್ಚುವರಿ ಒತ್ತಡ","ಸ್ಪರ್ಶ ಕೋನ"],
    soapy:["ಸಾಬೂನು","ಡಿಟರ್ಜೆಂಟ್"],radiusw:["ತ್ರಿಜ್ಯ"],edgew:["ಅಂಚು"],mcap:["ಲೋಮನಾಳ","ಬತ್ತಿ","ಸ್ಪರ್ಶ ಕೋನ"],mpre:["ಹೆಚ್ಚುವರಿ ಒತ್ತಡ","ಒಳಗಿನ ಒತ್ತಡ"]}
}
});
})(window.TB);
