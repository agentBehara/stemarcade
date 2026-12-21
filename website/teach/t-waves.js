// Waves (v = f·λ) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='waves', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const FU={'Hz':1,'× 10³ Hz':1e3,'× 10⁶ Hz':1e6}, LU={'m':1,'cm':0.01,'mm':0.001};
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=n=>(n<0?'⁻':'')+String(Math.abs(n)).split('').map(d=>SUP[+d]).join('');
// big or tiny numbers as a × 10ⁿ
const sci=x=>{ if(!isFinite(x)||x===0) return fmt(x); const a=Math.abs(x); if(a>=0.01&&a<1e5) return fmt(x); let e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e); if(Math.abs(+m.toFixed(2))>=10){ m/=10; e++; } return fmt(m,2)+' × 10'+sup(e); };
const Hz=F=>F>=1e6?fmt(F/1e6)+' × 10⁶ Hz':F>=1e3?fmt(F/1e3)+' × 10³ Hz':fmt(F)+' Hz';
const Ls=L=>L>=1?fmt(L)+' m':L>=0.01?fmt(L*100)+' cm':fmt(L*1000)+' mm';
const Ts=T=>T>=1?fmt(T)+' s':T>=1e-3?fmt(T*1000)+' ms':T>=1e-6?fmt(T*1e6)+' µs':sci(T)+' s';
const Vs=v=>sci(v)+' m/s';
// view: transverse (v = fλ) · the progressive-wave equation y = A sin(kx − ωt) · longitudinal (compressions and rarefactions)
const WV=['↕ v = fλ','y = A sin(kx − ωt)','↔ v = fλ','⌒ → ▌ ⇒ ⌣','⌒ → ┆ ⇒ ⌒'], wvi=v=>Math.max(0,WV.indexOf(v));
TB.topic({
id:ID, subj:'phy', ord:11, short:"v = f λ",
hint:["length","speed"],
route:[{kw:'wbnd', s:14}],
formula:'v = f × λ',
params:{ f:{l:'p.f',u:'',min:0.1,max:999,step:0.1}, fu:{l:'p.fu',choice:Object.keys(FU)}, L:{l:'p.L',u:'',min:0.1,max:999,step:0.1}, Lu:{l:'p.Lu',choice:Object.keys(LU)}, wv:{l:'p.wv',choice:WV}, amp:{l:'p.amp',u:'×',min:0.2,max:3,step:0.1} },
examples:[   // y0 = rest line of the wave, A = amplitude drawn (px)
  {id:'sea',set:{f:0.2,fu:'Hz',L:40,Lu:'m',wv:WV[0],amp:1},y0:300,A:40},
  {id:'guitar',set:{f:110,fu:'Hz',L:1.3,Lu:'m',wv:WV[0],amp:1},y0:300,A:24},
  {id:'radio',set:{f:100,fu:'× 10⁶ Hz',L:3,Lu:'m',wv:WV[0],amp:1},y0:290,A:46},
  {id:'scan',set:{f:3,fu:'× 10⁶ Hz',L:0.5,Lu:'mm',wv:WV[0],amp:1},y0:300,A:34},
  {id:'speaker',set:{f:340,fu:'Hz',L:1,Lu:'m',wv:WV[2],amp:1},y0:300,A:34}
],
calc(p){ const F=p.f*(FU[p.fu]||1), Lm=p.L*(LU[p.Lu]||1); return {E:(+p.amp||1)*(+p.amp||1),F,Lm,v:F*Lm,T:1/F,wv:wvi(p.wv),k:2*Math.PI/Lm,w:2*Math.PI*F}; },
vals(p,r,ex){ const v=[[tx('v.f'),Hz(r.F)],[tx('v.L'),Ls(r.Lm)],[tx('v.v'),Vs(r.v)],[tx('v.T'),Ts(r.T)],[tx('v.med'),tx('med.'+ex.id)]];
  if(r.wv===1) v.push(['k = 2π ÷ λ',sci(r.k)+' m⁻¹'],['ω = 2π f',sci(r.w)+' s⁻¹']); v.push([tx('v.E'),'× '+fmt(r.E,2)]); return v; },
simple(p,r,ex){ const pl=x=>!isFinite(x)||x===0?fmt(x):(x>=1e12||x<1e-6)?sci(x):x>=0.01?fmt(x):String(+x.toPrecision(3)), out=[];
  const F=pl(r.F)+' Hz', L=pl(r.Lm)+' m', v=pl(r.v)+' m/s', un=[p.fu!=='Hz'?`${fmt(p.f)} ${p.fu} = ${F}`:'',p.Lu!=='m'?`${fmt(p.L)} ${p.Lu} = ${L}`:''].filter(Boolean), unitNote=un.length?` (${un.join('; ')})`:'';
  out.push({sea:`Sea waves roll onto a beach. The frequency is ${F} (hertz: waves passing each second) and the crests are ${L} apart (the <b>wavelength</b>).`,
    guitar:`A plucked guitar string shakes back and forth. Its frequency is ${F} (hertz: shakes each second) and the wave on it is ${L} long (the <b>wavelength</b>).`,
    radio:`An FM radio station sends out radio waves. The frequency is ${F} (hertz: waves each second) and each wave is ${L} long (the <b>wavelength</b>).`,
    scan:`An ultrasound scanner sends very high sound into the body to make a picture. The frequency is ${F} (hertz: waves each second), the wavelength ${L}.`,
    speaker:`A loudspeaker cone pushes the air back and forth. The frequency is ${F} (hertz: pushes each second) and each wave is ${L} long (the <b>wavelength</b>).`}[ex.id]+unitNote);
  if(r.wv===3||r.wv===4){
    out.push(`A wave carries energy along a string. When a short wave (a <b>pulse</b>) reaches the end of the string, it bounces back: <b>reflection</b>.`);
    out.push(r.wv===3?`Here the end is <b>clamped</b> (fixed): the wall pulls back, so the pulse comes back <b>upside down</b>.`:`Here the end is <b>free</b> (a ring that can slide): the end swings up, so the pulse comes back the <b>same way up</b>.`);
    out.push(`Its speed, ${v}, and its shape stay the same after the bounce.`);
  } else {
    out.push(r.wv===2?`In this wave the particles move back and forth along the way the wave goes: crowded parts (compressions) and spread-out parts (rarefactions). The wave moves on; the particles stay near home.`
      :`A wave carries energy, not the water or string itself: each point only moves up and down while the pattern moves on.`+(r.wv===1?` The formula on the board just says where each point is at each moment.`:''));
    out.push(`In 1 second, ${pl(r.F)} waves pass, each ${L} long. So <b>wave speed = frequency × wavelength</b> = ${pl(r.F)} × ${pl(r.Lm)} = <b>${v}</b>.`);
    const real={radio:[3e8,'300,000,000 m/s, the speed of light'],speaker:[340,'about 340 m/s in air'],scan:[1500,'about 1,500 m/s in the body']}[ex.id];
    if(real&&Math.abs(r.v/real[0]-1)>0.1) out.push(`Careful: real ${ex.id==='radio'?'radio waves':'sound'} travels at ${real[1]}. `+(ex.id==='radio'&&r.v>3e8?`Nothing can go faster than light, so these two numbers cannot both be true.`:`So with this frequency the real wavelength would be different.`));
    else if(r.T>=1) out.push(`One full wave passes every 1 ÷ ${pl(r.F)} = ${fmt(r.T)} seconds (the <b>period</b>).`);
    else if(r.T>=0.001) out.push(`One full wave passes every 1,000 ÷ ${pl(r.F)} = ${fmt(r.T*1000)} ms (milliseconds: thousandths of a second). That is the <b>period</b>.`);
  }
  if(Math.abs((+p.amp||1)-1)>1e-9) out.push(`The wave is ${fmt(+p.amp)} times as tall (<b>amplitude</b>), so it carries ${fmt(+p.amp)} × ${fmt(+p.amp)} = ${fmt(r.E,2)} times the energy.`);
  out.push(r.wv>=3?`Try it: switch between the fixed end and the free end and watch which way up the pulse comes back.`:`Try it: raise the frequency slider and watch the "wave travels" speed grow.`);
  return out; },
talk(p,r,ex){ const o={k:sci(r.k),w:sci(r.w),v:Vs(r.v),T:Ts(r.T),L:Ls(r.Lm)}, t6=tx('t6',{a:fmt(+p.amp||1),E:fmt(r.E,2)});
  if(r.wv>=3) return [tx(r.wv===3?'b1':'b2',o),tx('b3'),tx('b4'),tx('t4.'+ex.id),t6];
  if(r.wv===1) return [tx('y1',o),tx('y2',o),tx('y3'),tx('t4.'+ex.id),t6];
  if(r.wv===2) return [tx('l1',o),tx('l2'),tx('l3'),tx('t4.'+ex.id),t6];
  return [tx('t1',{f:Hz(r.F),L:Ls(r.Lm),v:Vs(r.v)}),tx('t2',{T:Ts(r.T)}),tx('t3'),tx('t4.'+ex.id),tx('t5'),t6]; },
draw(c,W,H,p,r,t,ex){
  if(r.wv>=3){ sky(c,W,H); const done=t>=999, fx=r.wv===3, X0=60, X1=820, y0=300, A=clamp(60*(+p.amp||1),15,110), wdt=60, Lp=X1-X0, s=done?0.75:((t%6)/6), pos=s*2*Lp;
    const inc=pos<=Lp, xc=inc?X0+pos:X1-(pos-Lp), sg=inc?1:(fx?-1:1), Yp=x=>y0-sg*A*Math.exp(-Math.pow((x-xc)/wdt,2));
    c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); for(let x=X0;x<=X1;x+=4){ x>X0?c.lineTo(x,Yp(x)):c.moveTo(x,Yp(x)); } c.stroke();
    c.fillStyle='#e53935'; c.beginPath(); c.arc(X0,y0,9,0,7); c.fill();
    if(fx){ c.fillStyle='#795548'; c.fillRect(X1,y0-140,40,280); for(let k=0;k<8;k++){ c.strokeStyle='#5d4037'; c.beginPath(); c.moveTo(X1+40,y0-140+k*35); c.lineTo(X1+60,y0-120+k*35); c.stroke(); } }
    else { c.fillStyle='#9e9e9e'; c.fillRect(X1+8,y0-150,8,300); c.strokeStyle='#ffb300'; c.lineWidth=4; c.beginPath(); c.ellipse(X1+12,Yp(X1),14,6,0,0,7); c.stroke(); }
    arrow(c,xc-40,y0+150,xc+(inc?40:-40)-0,y0+150,THEME.vel,null,4);
    label(c,tx(inc?'c.inc':'c.refl2'),xc,y0+180,THEME.vel,14); label(c,tx(fx?'c.fixed':'c.free'),X1-20,y0-170,THEME.fric,15);
    label(c,'v = '+Vs(r.v),200,60,THEME.ink,15);
    readout(c,[fx?tx('c.fixed')+': y → −y':tx('c.free')+': y → +y','v = f λ = '+Vs(r.v)],W-330,12); return; }
  sky(c,W,H); const y0=ex.y0, A=clamp(ex.A*(+p.amp||1),8,75), X0=40, X1=920;
  const Lpx=clamp(80+300*(Math.log10(r.Lm)+4)/7,70,380), fv=clamp(0.2+0.25*Math.log10(1+r.F),0.2,2.6), ph=2*Math.PI*fv*(t>=999?0.3:t);
  const Y=x=>y0-A*Math.sin(2*Math.PI*(x-X0)/Lpx-ph);
  // the setting
  if(ex.id==='sea'){ c.fillStyle='rgba(30,110,190,0.55)'; c.beginPath(); c.moveTo(X0,540); for(let x=X0;x<=X1;x+=6) c.lineTo(x,Y(x)); c.lineTo(X1,540); c.closePath(); c.fill();
    c.fillStyle='#e6c88a'; c.beginPath(); c.moveTo(720,540); c.lineTo(960,420); c.lineTo(960,540); c.fill(); }
  else if(ex.id==='guitar'){ c.fillStyle='#8d5a2b'; rr(c,X0-20,y0-50,X1-X0+40,100,12); c.fill(); c.fillStyle='#d7ccc8'; for(let x=X0+60;x<X1;x+=90) c.fillRect(x,y0-50,4,100);
    c.fillStyle='#3e2723'; c.fillRect(X0-24,y0-54,14,108); c.fillRect(X1+10,y0-54,14,108); }
  else if(ex.id==='radio'){ c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(10,500); c.lineTo(36,120); c.lineTo(62,500); for(let y=160;y<500;y+=50){ c.moveTo(36-(y-120)*0.068,y); c.lineTo(36+(y-120)*0.068,y+50); } c.stroke();
    c.fillStyle='#ff5252'; c.beginPath(); c.arc(36,116,7,0,7); c.fill(); c.fillStyle='#795548'; rr(c,880,470,64,44,8); c.fill(); c.fillStyle='#ffd54f'; c.beginPath(); c.arc(898,492,10,0,7); c.fill(); }
  else if(ex.id==='speaker'){ c.fillStyle='#37474f'; rr(c,X0-30,y0-90,60,180,10); c.fill(); c.fillStyle='#90a4ae'; c.beginPath(); c.ellipse(X0+8,y0,22,60+(t>=999?0:6*Math.sin(ph)),0,0,7); c.fill(); c.fillStyle='#263238'; c.beginPath(); c.arc(X0+8,y0,12,0,7); c.fill(); }
  else { c.fillStyle='rgba(240,150,150,0.35)'; rr(c,110,150,830,300,60); c.fill(); c.strokeStyle='rgba(255,190,190,0.6)'; c.lineWidth=3; c.beginPath(); c.ellipse(720,y0+20,110,70,0.2,0,7); c.stroke();
    c.fillStyle='#b0bec5'; rr(c,10,y0-70,70,140,14); c.fill(); c.fillStyle='#455a64'; c.fillRect(70,y0-60,30,120); }
  if(r.wv===2){ // longitudinal: columns of particles pushed back and forth along x; crowded = compression, spread = rarefaction
    const sh=Lpx/12; c.fillStyle=THEME.vel;
    for(let x=X0+40;x<=X1;x+=12){ const dx=-sh*Math.sin(2*Math.PI*(x-X0)/Lpx-ph); for(let j=-3;j<=3;j++){ c.beginPath(); c.arc(x+dx,y0+j*18,3.2,0,7); c.fill(); } }
    for(let x=X0+Lpx*((ph/(2*Math.PI))%1), n=0;n<8&&x<X1;n++,x+=Lpx){ if(x>X0+30){ label(c,tx('c.comp'),x,y0-90,THEME.force,13); label(c,tx('c.rare'),x+Lpx/2,y0+92,THEME.good,13); } }
    const xm=X0+40+12*12, dm=-sh*Math.sin(2*Math.PI*(xm-X0)/Lpx-ph); c.fillStyle=THEME.force; c.beginPath(); c.arc(xm+dm,y0,7,0,7); c.fill(); arrow(c,xm-sh,y0+40,xm+sh,y0+40,THEME.force,null,2); arrow(c,xm+sh,y0+40,xm-sh,y0+40,THEME.force,null,2);
    const yb=y0-130; let xb=X0+Lpx*((ph/(2*Math.PI))%1); while(xb<X0+60) xb+=Lpx; if(xb+Lpx>X1) xb=Math.max(X0+40,xb-Lpx); c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(xb,yb); c.lineTo(xb+Lpx,yb); c.moveTo(xb,yb-8); c.lineTo(xb,yb+8); c.moveTo(xb+Lpx,yb-8); c.lineTo(xb+Lpx,yb+8); c.stroke(); label(c,'λ = '+Ls(r.Lm),xb+Lpx/2,yb-18,THEME.gold,17);
    arrow(c,560,y0+A+110,760,y0+A+110,THEME.good,tx('c.v',{v:Vs(r.v)}),4);
    readout(c,['v = f × λ','f = '+Hz(r.F),'λ = '+Ls(r.Lm),'v = '+Vs(r.v)],W,16); return; }
  // the wave
  c.strokeStyle=ex.id==='guitar'?'#eceff1':THEME.vel; c.lineWidth=ex.id==='guitar'?3:4; c.beginPath(); for(let x=X0;x<=X1;x+=4){ x===X0?c.moveTo(x,Y(x)):c.lineTo(x,Y(x)); } c.stroke();
  c.strokeStyle=THEME.grid; c.lineWidth=1; c.setLineDash([6,6]); c.beginPath(); c.moveTo(X0,y0); c.lineTo(X1,y0); c.stroke(); c.setLineDash([]);
  // λ between two crests (they travel with the wave)
  const xc=120+(((X0+Lpx*(0.25+ph/(2*Math.PI))-120)%Lpx)+Lpx)%Lpx, yb=y0-A-34;
  c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([4,4]); c.beginPath(); c.moveTo(xc,y0-A); c.lineTo(xc,yb); c.moveTo(xc+Lpx,y0-A); c.lineTo(xc+Lpx,yb); c.stroke(); c.setLineDash([]);
  c.beginPath(); c.moveTo(xc,yb); c.lineTo(xc+Lpx,yb); c.stroke(); c.fillStyle=THEME.gold; [[xc,1],[xc+Lpx,-1]].forEach(([x,s])=>{ c.beginPath(); c.moveTo(x,yb); c.lineTo(x+9*s,yb-5); c.lineTo(x+9*s,yb+5); c.fill(); });
  label(c,'λ = '+Ls(r.Lm),xc+Lpx/2,yb-18,THEME.gold,17);
  // one point of the medium only moves up and down: f oscillations per second
  const xm=ex.id==='scan'?160:ex.id==='radio'?120:200, ym=Y(xm); c.fillStyle=THEME.force; c.beginPath(); c.arc(xm,ym,9,0,7); c.fill();
  if(ex.id==='sea'){ c.fillStyle='#ffca28'; c.beginPath(); c.moveTo(xm-22,ym-8); c.lineTo(xm+22,ym-8); c.lineTo(xm+14,ym+4); c.lineTo(xm-14,ym+4); c.fill(); }
  label(c,'f = '+Hz(r.F)+' · T = '+Ts(r.T),xm+10,y0+A+44,THEME.force,16,'left');
  arrow(c,560,y0+A+90,760,y0+A+90,THEME.good,tx('c.v',{v:Vs(r.v)}),4);
  if(r.wv===1){ // the same wave a quarter period later (dashed): the pattern moves to +x
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([5,6]); c.beginPath(); for(let x=X0;x<=X1;x+=6){ const yy=y0-A*Math.sin(2*Math.PI*(x-X0)/Lpx-ph-Math.PI/2); x===X0?c.moveTo(x,yy):c.lineTo(x,yy); } c.stroke(); c.setLineDash([]);
    readout(c,['y = A sin(kx − ωt)','k = 2π ÷ λ = '+sci(r.k)+' m⁻¹','ω = 2πf = '+sci(r.w)+' s⁻¹','v = ω ÷ k = '+Vs(r.v)],W,16); return; }
  readout(c,['v = f × λ','f = '+Hz(r.F),'λ = '+Ls(r.Lm),'v = '+Vs(r.v)],W,16);
},
problems(p,r){
  let cur={from:true,q:tx('q1',{f:Hz(r.F),L:Ls(r.Lm)}),steps:['v = f × λ',`v = ${sci(r.F)} Hz × ${sci(r.Lm)} m`],ans:`v = ${Vs(r.v)}`};
  const f2=pick([170,340,680,1360]);
  const q2={q:tx('q2',{f:f2}),steps:['λ = v ÷ f',`λ = 340 ÷ ${f2}`],ans:`λ = ${fmt(340/f2)} m`};
  const f3=pick([75,100,120,150]);
  const q3={q:tx('q3',{f:f3}),steps:['λ = v ÷ f',`λ = 3 × 10⁸ ÷ (${f3} × 10⁶)`,`λ = 300 ÷ ${f3}`],ans:`λ = ${fmt(300/f3)} m`};
  const T4=pick([2,4,5]), L4=pick([10,20,40]);
  const q4={q:tx('q4',{T:T4,L:L4}),steps:[`f = 1 ÷ T = 1 ÷ ${T4} = ${fmt(1/T4)} Hz`,`v = f × λ = ${fmt(1/T4)} × ${L4}`],ans:`v = ${fmt(L4/T4)} m/s`};
  if(r.wv===1) cur={from:true,q:tx('q1y',{f:Hz(r.F),L:Ls(r.Lm)}),steps:[`k = 2π ÷ λ = 2π ÷ ${sci(r.Lm)} = ${sci(r.k)} m⁻¹`,`ω = 2π f = 2π × ${sci(r.F)} = ${sci(r.w)} s⁻¹`],ans:`y = A sin(${sci(r.k)} x − ${sci(r.w)} t)`};
  const k5=pick([0.5,1,2,4]), w5=pick([10,20,40]);
  const q5={q:tx('q5',{k:k5,w:w5}),steps:[`λ = 2π ÷ k = 2π ÷ ${k5} = ${fmt(2*Math.PI/k5,3)} m`,`f = ω ÷ 2π = ${w5} ÷ 2π = ${fmt(w5/(2*Math.PI),3)} Hz`,`v = ω ÷ k = ${w5} ÷ ${k5}`],ans:`v = ${fmt(w5/k5)} m/s`};
  const d6=pick([17,34,85]);
  const q6={q:tx('q6',{d:d6}),steps:[tx('s6',{L:fmt(2*d6/100)}),`f = v ÷ λ = 340 ÷ ${fmt(2*d6/100)}`],ans:`f = ${fmt(340/(2*d6/100))} Hz`};
  const [v7a,v7b]=pick([[40,20],[60,30],[80,40],[30,10]]), f7=pick([5,10,20]);
  const q7={q:tx('q7',{v1:v7a,v2:v7b,f:f7}),steps:[tx('s7a'),`λ₁ = ${v7a} ÷ ${f7} = ${fmt(v7a/f7)} m · λ₂ = ${v7b} ÷ ${f7} = ${fmt(v7b/f7)} m`],ans:`λ₂ = ${fmt(v7b/f7)} m (${tx('s7b')})`};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  if(x.has(q,x.KW.wfix||[])) setP('wv',WV[3],tx('und.fix')); else if(x.has(q,x.KW.wfree||[])) setP('wv',WV[4],tx('und.free')); else if(x.has(q,x.KW.wlong||[])) setP('wv',WV[2],tx('und.long')); else if(x.has(q,x.KW.weq||[])) setP('wv',WV[1],tx('und.eq'));
  const p=x.p, v0=p.f*(FU[p.fu]||1)*p.L*(LU[p.Lu]||1); let F=null, L=null, m;
  const use=v=>{ const n=nums.find(n=>!n.kind&&n.v===v); if(n) n.kind='used'; };
  const fre=/(\d+(?:\.\d+)?)\s*(khz|mhz|ghz|hz|hertz|kilohertz|megahertz|hercios?|किलोहर्ट्ज|मेगाहर्ट्ज|हर्ट्ज|కిలోహెర్ట్జ్|మెగాహెర్ట్జ్|హెర్ట్జ్|கிலோஹெர்ட்ஸ்|மெகாஹெர்ட்ஸ்|ஹெர்ட்ஸ்|ಕಿಲೋಹರ್ಟ್ಜ್|ಮೆಗಾಹರ್ಟ್ಜ್|ಹರ್ಟ್ಜ್)/;
  if((m=fre.exec(q))){ const u=m[2]; F=+m[1]*(/^(k|कि|కి|கி|ಕಿ)/.test(u)?1e3:/^(m|मे|మె|மெ|ಮೆ)/.test(u)?1e6:/^g/.test(u)?1e9:1); use(+m[1]); }
  else if((m=/(\d+(?:\.\d+)?)\s*(s|sec|secs|seconds?|segundos?|सेकंड|सेकेंड|సెకన్|సెకను|வினாடி|ಸೆಕೆಂಡ್)(?![a-z])/.exec(q))&&+m[1]>0){ F=1/+m[1]; use(+m[1]); }
  if((m=/(\d+(?:\.\d+)?)\s*(mm|cm|मिमी|मि\.मी|सेमी|మి\.?మీ|సెం\.?మీ|மி\.?மீ|செ\.?மீ|ಮಿ\.?ಮೀ|ಸೆಂ\.?ಮೀ)/.exec(q))){ L=+m[1]*(/^(mm|मि|మి|மி|ಮಿ)/.test(m[2])?0.001:0.01); use(+m[1]); }
  else { const ls=x.byKind('length'); if(ls[0]) L=ls[0].v*ls[0].f; }
  const sp=x.byKind('speed'), v=sp[0]?sp[0].v*sp[0].f:null;
  const setF=F=>{ F=clamp(F,0.1,999e6); p.fu=F>=1e6?'× 10⁶ Hz':F>=1e3?'× 10³ Hz':'Hz'; setP('f',F/FU[p.fu],tx('und.f',{f:Hz(F)})); };
  const setL=(L,txt)=>{ L=clamp(L,1e-4,999); p.Lu=L>=1?'m':L>=0.01?'cm':'mm'; setP('L',L/LU[p.Lu],txt||tx('und.L',{L:Ls(L)})); };
  if(F!=null) setF(F);
  if(L!=null) setL(L);
  if(F!=null&&L==null) setL((v||v0)/F,tx('und.Lv',{L:Ls((v||v0)/F)}));
  else if(L!=null&&F==null&&v) setF(v/L);
  else if(F==null&&L==null&&v) setL(v/(p.f*(FU[p.fu]||1)),tx('und.Lv',{L:Ls(v/(p.f*(FU[p.fu]||1)))}));
},
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en", "guitar string: a pulse reflects at the fixed end, 110 Hz, wavelength 1.3 m", "guitar", {"wv": "⌒ → ▌ ⇒ ⌣"}],
  ["en", "guitar string pulse reaching a free end (ring on a pole)", "guitar", {"wv": "⌒ → ┆ ⇒ ⌒"}],
  ["es", "cuerda de guitarra: pulso que se refleja en un extremo fijo", "guitar", {"wv": "⌒ → ▌ ⇒ ⌣"}],
  ["hi", "गिटार की डोरी: स्थिर सिरे पर स्पंद का परावर्तन", "guitar", {"wv": "⌒ → ▌ ⇒ ⌣"}],
  ["te", "గిటార్ తీగ: స్థిర కొన వద్ద స్పందనం పరావర్తనం", "guitar", {"wv": "⌒ → ▌ ⇒ ⌣"}],
  ["ta", "கிட்டார் கம்பி: நிலைத்த முனையில் துடிப்பு எதிரொளிப்பு", "guitar", {"wv": "⌒ → ▌ ⇒ ⌣"}],
  ["kn", "ಗಿಟಾರ್ ತಂತಿ: ಸ್ಥಿರ ತುದಿಯಲ್ಲಿ ಸ್ಪಂದನದ ಪ್ರತಿಫಲನ", "guitar", {"wv": "⌒ → ▌ ⇒ ⌣"}],
  ["en","sea waves with crests 40 m apart, one arrives every 5 s","sea",{"f":0.2,"fu":"Hz","L":40,"Lu":"m"}],
  ["en","now double the frequency","sea",{"f":0.4,"L":40}],
  ["en","guitar string vibrating at 110 Hz with a wavelength of 1.3 m","guitar",{"f":110,"fu":"Hz","L":1.3,"Lu":"m"}],
  ["en","FM radio station at 98.3 MHz","radio",{"f":98.3,"fu":"× 10⁶ Hz","L":3.0519,"Lu":"m"}],
  ["en","ultrasound scan at 3 MHz in body tissue, speed 1500 m/s","scan",{"f":3,"fu":"× 10⁶ Hz","L":0.5,"Lu":"mm"}],
  ["es","olas del mar separadas 40 m, llega una cada 5 s","sea",{"f":0.2,"fu":"Hz","L":40,"Lu":"m"}],
  ["es","emisora de radio FM en 100 MHz","radio",{"f":100,"fu":"× 10⁶ Hz","L":3,"Lu":"m"}],
  ["hi","समुद्र की लहरें 40 मीटर दूर, हर 5 सेकंड में एक लहर","sea",{"f":0.2,"fu":"Hz","L":40,"Lu":"m"}],
  ["hi","अल्ट्रासाउंड जाँच 3 MHz पर, चाल 1500 m/s","scan",{"f":3,"fu":"× 10⁶ Hz","L":0.5,"Lu":"mm"}],
  ["te","FM రేడియో కేంద్రం 100 MHz","radio",{"f":100,"fu":"× 10⁶ Hz","L":3,"Lu":"m"}],
  ["te","గిటార్ 110 Hz వద్ద కంపిస్తోంది, తరంగదైర్ఘ్యం 1.3 మీటర్","guitar",{"f":110,"fu":"Hz","L":1.3,"Lu":"m"}],
  ["ta","அல்ட்ராசவுண்ட் ஸ்கேன் 3 MHz, வேகம் 1500 m/s","scan",{"f":3,"fu":"× 10⁶ Hz","L":0.5,"Lu":"mm"}],
  ["ta","கடல் அலைகள் 40 மீட்டர் இடைவெளி, 5 வினாடிக்கு ஒரு அலை","sea",{"f":0.2,"fu":"Hz","L":40,"Lu":"m"}],
  ["kn","ಗಿಟಾರ್ ತಂತಿ 110 Hz ನಲ್ಲಿ ಕಂಪಿಸುತ್ತದೆ, ತರಂಗದೂರ 1.3 ಮೀಟರ್","guitar",{"f":110,"fu":"Hz","L":1.3,"Lu":"m"}],
  ["kn","ಎಫ್ಎಂ ರೇಡಿಯೋ 100 MHz","radio",{"f":100,"fu":"× 10⁶ Hz","L":3,"Lu":"m"}],
  ["en","longitudinal sound wave from a loudspeaker: 340 Hz, wavelength 1 m","speaker",{"f":340,"fu":"Hz","L":1,"Lu":"m","wv":"↔ v = fλ"}],
  ["es","onda sonora longitudinal de un altavoz: 340 Hz, longitud de onda 1 m","speaker",{"f":340,"fu":"Hz","L":1,"Lu":"m","wv":"↔ v = fλ"}],
  ["hi","लाउडस्पीकर से अनुदैर्ध्य ध्वनि तरंग: 340 Hz, तरंगदैर्ध्य 1 मीटर","speaker",{"f":340,"fu":"Hz","L":1,"Lu":"m","wv":"↔ v = fλ"}],
  ["te","లౌడ్‌స్పీకర్ నుండి అనుదైర్ఘ్య ధ్వని తరంగం: 340 Hz, తరంగదైర్ఘ్యం 1 మీటర్","speaker",{"f":340,"fu":"Hz","L":1,"Lu":"m","wv":"↔ v = fλ"}],
  ["ta","ஒலிபெருக்கியிலிருந்து நெட்டலை ஒலி: 340 Hz, அலைநீளம் 1 மீட்டர்","speaker",{"f":340,"fu":"Hz","L":1,"Lu":"m","wv":"↔ v = fλ"}],
  ["kn","ಧ್ವನಿವರ್ಧಕದಿಂದ ನೀಳ ತರಂಗ ಶಬ್ದ: 340 Hz, ತರಂಗದೂರ 1 ಮೀಟರ್","speaker",{"f":340,"fu":"Hz","L":1,"Lu":"m","wv":"↔ v = fλ"}],
  ["en","progressive wave equation for sea waves: crests 40 m apart, one every 5 s","sea",{"f":0.2,"L":40,"wv":"y = A sin(kx − ωt)"}],
  ["es","ecuación de onda viajera para las olas del mar: crestas a 40 m, una cada 5 s","sea",{"f":0.2,"L":40,"wv":"y = A sin(kx − ωt)"}],
  ["hi","समुद्र की लहरों का प्रगामी तरंग समीकरण: 40 मीटर दूर, हर 5 सेकंड में एक","sea",{"f":0.2,"L":40,"wv":"y = A sin(kx − ωt)"}],
  ["te","సముద్ర అలల ప్రగామి తరంగ సమీకరణం: 40 మీటర్ల దూరం, ప్రతి 5 సెకన్లకు ఒకటి","sea",{"f":0.2,"L":40,"wv":"y = A sin(kx − ωt)"}],
  ["ta","கடல் அலைகளின் முன்னேறும் அலைச் சமன்பாடு: 40 மீட்டர் இடைவெளி, 5 வினாடிக்கு ஒன்று","sea",{"f":0.2,"L":40,"wv":"y = A sin(kx − ωt)"}],
  ["kn","ಸಮುದ್ರದ ಅಲೆಗಳ ಪ್ರಗಾಮಿ ತರಂಗ ಸಮೀಕರಣ: 40 ಮೀಟರ್ ಅಂತರ, ಪ್ರತಿ 5 ಸೆಕೆಂಡ್‌ಗೆ ಒಂದು","sea",{"f":0.2,"L":40,"wv":"y = A sin(kx − ωt)"}]
],
// every string, by language; keys are written without the "waves." prefix
i18n:{
 en:{
  "b1":"Fixed end: when a pulse reaches a clamped end, the wall pulls back on the string and the pulse comes back upside down (inverted, a half-wave phase change). Its speed {v} and shape stay the same.","b2":"Free end: a ring sliding on a pole lets the end swing, so the pulse comes back the same way up (no inversion).","b3":"At a join between two strings, part of the pulse goes on and part reflects. Light → heavy string: the reflected part is inverted. Heavy → light: it stays upright. The transmitted part is never inverted; the frequency stays the same but the speed and wavelength change.","b4":"Ask: why does a guitar string fixed at both ends make a standing wave? (Waves reflect, inverted, from both ends and overlap with the incoming ones.) Light behaves the same way: reflecting off glass from air flips the wave.","q7":"A wave of {f} Hz travels at {v1} m/s along a light string tied to a heavier string where its speed is {v2} m/s. Find the wavelength on each string.","s7a":"At a boundary the frequency does not change: λ = v ÷ f on each string","s7b":"the reflected pulse is inverted","und.fix":"pulse at a fixed end","und.free":"pulse at a free end","c.inc":"incoming","c.refl2":"reflected","c.fixed":"fixed end","c.free":"free end",
  "name":"Waves",
  "p.amp":"amplitude (× the example's)","v.E":"energy carried ∝ A²","t6":"The energy a wave carries grows with the square of its amplitude: amplitude × {a} → energy × {E}. A bigger amplitude means a louder sound, brighter light or a stronger sea wave; the frequency and speed do not change.",
  "fsub":"wave speed = frequency × wavelength; period T = 1 ÷ f",
  "idea":"A wave carries energy, not the medium: each point only moves up and down. In one period the wave moves on by exactly one wavelength, so v = f × λ.",
  "p.f":"frequency f (number)","p.fu":"frequency unit","p.L":"wavelength λ (number)","p.Lu":"wavelength unit",
  "ex.sea":"🌊 Sea waves at a beach","ex.guitar":"🎸 Guitar string","ex.radio":"📻 FM radio station","ex.scan":"🩺 Ultrasound scan",
  "med.sea":"sea water","med.guitar":"steel string","med.radio":"air and space (light speed)","med.scan":"body tissue",
  "v.f":"frequency f","v.L":"wavelength λ","v.v":"wave speed v = f × λ","v.T":"period T = 1 ÷ f","v.med":"medium",
  "t1":"v = f × λ = {f} × {L} = {v}.",
  "t2":"Period T = 1 ÷ f = {T}: the time for one full wave to pass a point (the red dot goes up and down once).",
  "t3":"Ask: if the speed stays the same and the frequency doubles, what happens to the wavelength? (It halves.)",
  "t4.sea":"Near the beach the water gets shallow and the waves slow down, so the wavelength gets shorter and the waves pile up.",
  "t4.guitar":"A guitar string holds half a wave: λ = 2 × string length. Tighten the string and v rises, so the note (f) goes up.",
  "t4.radio":"All radio waves travel at the speed of light, 3 × 10⁸ m/s: a higher station frequency means a shorter wavelength.",
  "t4.scan":"Ultrasound moves at about 1500 m/s in the body. A higher frequency gives a shorter λ and a sharper picture, but it does not go as deep.",
  "c.v":"wave travels: {v}",
  "q1":"On the board: f = {f} and λ = {L}. Find the wave speed.",
  "q2":"A sound of {f} Hz travels through air at 340 m/s. Find its wavelength.",
  "q3":"An FM radio station broadcasts at {f} × 10⁶ Hz. Radio waves travel at 3 × 10⁸ m/s. Find the wavelength.",
  "q4":"At a beach a wave arrives every {T} s and the crests are {L} m apart. Find the frequency and the wave speed.",
  "und.f":"frequency f = {f}","und.L":"wavelength λ = {L}","und.Lv":"λ = v ÷ f = {L}",
  "p.wv":"kind of wave","ex.speaker":"🔊 Sound from a loudspeaker","med.speaker":"air","t4.speaker":"The speaker cone pushes and pulls the air; each push sends out a compression, and the pattern reaches your ear at the speed of sound.","c.comp":"compression","c.rare":"rarefaction","t5":"Transverse: here the medium moves up and down, across the direction the wave travels (a string, the water surface, light). In a longitudinal wave (sound in air, a pushed slinky) the particles move back and forth along it, making compressions and rarefactions.","y1":"Displacement of a progressive wave: y(x, t) = A sin(kx − ωt), with wave number k = 2π/λ = {k} m⁻¹ and angular frequency ω = 2πf = {w} s⁻¹.","y2":"The minus sign means the pattern moves towards +x at v = ω/k = {v}. A point at a fixed x only goes up and down, repeating every T = {T}.","y3":"Ask: what changes if the wave is y = A sin(kx + ωt)? (It is the same wave moving the other way, towards −x.)","l1":"Longitudinal: each particle moves back and forth along the direction of travel. Where they crowd together is a compression, where they spread out a rarefaction; one compression to the next is one wavelength, {L}.","l2":"Sound in air, a pushed slinky and the first waves of an earthquake are longitudinal; they travel through solids, liquids and gases. Transverse waves need a medium that resists shear, so they cannot cross a liquid.","l3":"Ask: can sound travel through empty space? (No: there are no particles to push along.)","q1y":"On the board: a wave of frequency {f} and wavelength {L}. Find k and ω and write its equation y = A sin(kx − ωt).","q5":"A wave is y = 0.05 sin({k}x − {w}t) (x in m, t in s). Find its wavelength, frequency and speed.","q6":"In a sound wave in air (v = 340 m/s) a compression and the next rarefaction are {d} cm apart. Find the frequency.","s6":"Compression to rarefaction is half a wavelength: λ = {L} m.","und.long":"longitudinal wave","und.eq":"wave equation y = A sin(kx − ωt)"
 },
 es:{
  "b1":"Extremo fijo: cuando un pulso llega a un extremo sujeto, la pared tira de la cuerda y el pulso vuelve invertido (cambio de fase de media onda). Su rapidez {v} y su forma no cambian.","b2":"Extremo libre: un anillo que se desliza en un poste deja que el extremo se mueva, así que el pulso vuelve sin invertirse.","b3":"En la unión de dos cuerdas, parte del pulso sigue y parte se refleja. De cuerda ligera a pesada: la parte reflejada se invierte. De pesada a ligera: no se invierte. La parte transmitida nunca se invierte; la frecuencia se mantiene pero cambian la rapidez y la longitud de onda.","b4":"Pregunta: ¿por qué una cuerda de guitarra fija en ambos extremos forma una onda estacionaria? (Las ondas se reflejan invertidas en los dos extremos y se superponen con las que llegan.) La luz hace lo mismo: al reflejarse en vidrio desde el aire, la onda se invierte.","q7":"Una onda de {f} Hz viaja a {v1} m/s por una cuerda ligera unida a otra más pesada donde su rapidez es {v2} m/s. Halla la longitud de onda en cada cuerda.","s7a":"En una frontera la frecuencia no cambia: λ = v ÷ f en cada cuerda","s7b":"el pulso reflejado se invierte","und.fix":"pulso en un extremo fijo","und.free":"pulso en un extremo libre","c.inc":"incidente","c.refl2":"reflejado","c.fixed":"extremo fijo","c.free":"extremo libre",
  "name":"Ondas",
  "p.amp":"amplitud (× la del ejemplo)","v.E":"energía transportada ∝ A²","t6":"La energía que lleva una onda crece con el cuadrado de su amplitud: amplitud × {a} → energía × {E}. Más amplitud es un sonido más fuerte, una luz más brillante o una ola más potente; la frecuencia y la rapidez no cambian.",
  "fsub":"rapidez de la onda = frecuencia × longitud de onda; periodo T = 1 ÷ f",
  "idea":"Una onda transporta energía, no el medio: cada punto solo sube y baja. En un periodo la onda avanza exactamente una longitud de onda, así que v = f × λ.",
  "p.f":"frecuencia f (número)","p.fu":"unidad de frecuencia","p.L":"longitud de onda λ (número)","p.Lu":"unidad de longitud de onda",
  "ex.sea":"🌊 Olas del mar en la playa","ex.guitar":"🎸 Cuerda de guitarra","ex.radio":"📻 Emisora de radio FM","ex.scan":"🩺 Ecografía",
  "med.sea":"agua de mar","med.guitar":"cuerda de acero","med.radio":"aire y espacio (rapidez de la luz)","med.scan":"tejido del cuerpo",
  "v.f":"frecuencia f","v.L":"longitud de onda λ","v.v":"rapidez de la onda v = f × λ","v.T":"periodo T = 1 ÷ f","v.med":"medio",
  "t1":"v = f × λ = {f} × {L} = {v}.",
  "t2":"Periodo T = 1 ÷ f = {T}: el tiempo que tarda una onda completa en pasar por un punto (el punto rojo sube y baja una vez).",
  "t3":"Pregunta: si la rapidez no cambia y la frecuencia se duplica, ¿qué le pasa a la longitud de onda? (Se reduce a la mitad.)",
  "t4.sea":"Cerca de la playa el agua es poco profunda y las olas se frenan, así que la longitud de onda se acorta y las olas se amontonan.",
  "t4.guitar":"Una cuerda de guitarra contiene media onda: λ = 2 × longitud de la cuerda. Si tensas la cuerda, v aumenta y la nota (f) sube.",
  "t4.radio":"Todas las ondas de radio viajan a la rapidez de la luz, 3 × 10⁸ m/s: una emisora de mayor frecuencia tiene menor longitud de onda.",
  "t4.scan":"El ultrasonido viaja a unos 1500 m/s en el cuerpo. Una frecuencia mayor da una λ más corta y una imagen más nítida, pero llega menos hondo.",
  "c.v":"la onda avanza: {v}",
  "q1":"En la pizarra: f = {f} y λ = {L}. Halla la rapidez de la onda.",
  "q2":"Un sonido de {f} Hz viaja por el aire a 340 m/s. Halla su longitud de onda.",
  "q3":"Una emisora FM transmite en {f} × 10⁶ Hz. Las ondas de radio viajan a 3 × 10⁸ m/s. Halla la longitud de onda.",
  "q4":"En una playa llega una ola cada {T} s y las crestas están a {L} m. Halla la frecuencia y la rapidez de la onda.",
  "und.f":"frecuencia f = {f}","und.L":"longitud de onda λ = {L}","und.Lv":"λ = v ÷ f = {L}",
  "p.wv":"tipo de onda","ex.speaker":"🔊 Sonido de un altavoz","med.speaker":"aire","t4.speaker":"El cono del altavoz empuja y tira del aire; cada empuje envía una compresión, y el patrón llega a tu oído a la velocidad del sonido.","c.comp":"compresión","c.rare":"enrarecimiento","t5":"Transversal: aquí el medio sube y baja, de través a la dirección de la onda (una cuerda, la superficie del agua, la luz). En una onda longitudinal (el sonido en el aire, un resorte empujado) las partículas van y vienen a lo largo de ella, formando compresiones y enrarecimientos.","y1":"Desplazamiento de una onda viajera: y(x, t) = A sen(kx − ωt), con número de onda k = 2π/λ = {k} m⁻¹ y frecuencia angular ω = 2πf = {w} s⁻¹.","y2":"El signo menos indica que el patrón avanza hacia +x a v = ω/k = {v}. Un punto en x fijo solo sube y baja, y se repite cada T = {T}.","y3":"Pregunta: ¿qué cambia si la onda es y = A sen(kx + ωt)? (Es la misma onda moviéndose al revés, hacia −x.)","l1":"Longitudinal: cada partícula va y viene en la dirección de avance. Donde se apiñan hay una compresión, donde se separan un enrarecimiento; de una compresión a la siguiente hay una longitud de onda, {L}.","l2":"El sonido en el aire, un resorte empujado y las primeras ondas de un terremoto son longitudinales; viajan por sólidos, líquidos y gases. Las transversales necesitan un medio que resista la cizalla, así que no cruzan un líquido.","l3":"Pregunta: ¿puede el sonido viajar por el vacío? (No: no hay partículas que empujar.)","q1y":"En la pizarra: una onda de frecuencia {f} y longitud de onda {L}. Halla k y ω y escribe su ecuación y = A sen(kx − ωt).","q5":"Una onda es y = 0.05 sen({k}x − {w}t) (x en m, t en s). Halla su longitud de onda, frecuencia y rapidez.","q6":"En una onda sonora en el aire (v = 340 m/s) una compresión y el enrarecimiento siguiente están a {d} cm. Halla la frecuencia.","s6":"De compresión a enrarecimiento hay media longitud de onda: λ = {L} m.","und.long":"onda longitudinal","und.eq":"ecuación de onda y = A sen(kx − ωt)"
 },
 hi:{
  "b1":"स्थिर सिरा: जब स्पंद बँधे सिरे पर पहुँचता है, दीवार डोरी को वापस खींचती है और स्पंद उल्टा लौटता है (आधी तरंग का कला परिवर्तन)। उसकी चाल {v} और आकृति वही रहती है।","b2":"मुक्त सिरा: खंभे पर फिसलता छल्ला सिरे को हिलने देता है, इसलिए स्पंद सीधा ही लौटता है (उलटता नहीं)।","b3":"दो डोरियों के जोड़ पर स्पंद का कुछ भाग आगे जाता है और कुछ परावर्तित होता है। हल्की से भारी डोरी: परावर्तित भाग उल्टा। भारी से हल्की: सीधा। पारगमित भाग कभी उल्टा नहीं होता; आवृत्ति वही रहती है पर चाल और तरंगदैर्घ्य बदलते हैं।","b4":"पूछिए: दोनों सिरों पर बँधी गिटार की डोरी अप्रगामी तरंग क्यों बनाती है? (तरंगें दोनों सिरों से उल्टी होकर लौटती हैं और आने वाली तरंगों पर अध्यारोपित होती हैं।) प्रकाश भी ऐसा ही करता है: वायु से काँच पर परावर्तन में तरंग पलटती है।","q7":"{f} Hz की तरंग हल्की डोरी पर {v1} m/s से चलती है, जो भारी डोरी से बँधी है जहाँ उसकी चाल {v2} m/s है। दोनों डोरियों पर तरंगदैर्घ्य ज्ञात कीजिए।","s7a":"सीमा पर आवृत्ति नहीं बदलती: हर डोरी पर λ = v ÷ f","s7b":"परावर्तित स्पंद उल्टा होता है","und.fix":"स्थिर सिरे पर स्पंद","und.free":"मुक्त सिरे पर स्पंद","c.inc":"आपतित","c.refl2":"परावर्तित","c.fixed":"स्थिर सिरा","c.free":"मुक्त सिरा",
  "name":"तरंगें",
  "p.amp":"आयाम (उदाहरण का × गुना)","v.E":"ले जाई गई ऊर्जा ∝ A²","t6":"तरंग द्वारा ले जाई गई ऊर्जा आयाम के वर्ग के साथ बढ़ती है: आयाम × {a} → ऊर्जा × {E}। बड़ा आयाम यानी अधिक तेज़ ध्वनि, अधिक चमकीला प्रकाश या अधिक शक्तिशाली समुद्री लहर; आवृत्ति और चाल नहीं बदलती।",
  "fsub":"तरंग की चाल = आवृत्ति × तरंगदैर्ध्य; आवर्तकाल T = 1 ÷ f",
  "idea":"तरंग ऊर्जा ले जाती है, माध्यम नहीं: माध्यम का हर बिंदु केवल ऊपर-नीचे होता है। एक आवर्तकाल में तरंग ठीक एक तरंगदैर्ध्य आगे बढ़ती है, इसलिए v = f × λ।",
  "p.f":"आवृत्ति f (संख्या)","p.fu":"आवृत्ति का मात्रक","p.L":"तरंगदैर्ध्य λ (संख्या)","p.Lu":"तरंगदैर्ध्य का मात्रक",
  "ex.sea":"🌊 समुद्र तट की लहरें","ex.guitar":"🎸 गिटार का तार","ex.radio":"📻 एफएम रेडियो स्टेशन","ex.scan":"🩺 अल्ट्रासाउंड जाँच",
  "med.sea":"समुद्र का पानी","med.guitar":"स्टील का तार","med.radio":"वायु और अंतरिक्ष (प्रकाश की चाल)","med.scan":"शरीर के ऊतक",
  "v.f":"आवृत्ति f","v.L":"तरंगदैर्ध्य λ","v.v":"तरंग की चाल v = f × λ","v.T":"आवर्तकाल T = 1 ÷ f","v.med":"माध्यम",
  "t1":"v = f × λ = {f} × {L} = {v}।",
  "t2":"आवर्तकाल T = 1 ÷ f = {T}: किसी बिंदु से एक पूरी तरंग गुजरने का समय (लाल बिंदु एक बार ऊपर-नीचे होता है)।",
  "t3":"पूछिए: चाल वही रहे और आवृत्ति दोगुनी हो जाए तो तरंगदैर्ध्य का क्या होगा? (आधी हो जाएगी।)",
  "t4.sea":"तट के पास पानी उथला होता है और लहरें धीमी हो जाती हैं, इसलिए तरंगदैर्ध्य छोटी होती है और लहरें एक-दूसरे पर चढ़ती हैं।",
  "t4.guitar":"गिटार के तार पर आधी तरंग बनती है: λ = 2 × तार की लंबाई। तार कसने पर v बढ़ती है, इसलिए सुर (f) ऊँचा होता है।",
  "t4.radio":"सभी रेडियो तरंगें प्रकाश की चाल 3 × 10⁸ m/s से चलती हैं: स्टेशन की आवृत्ति जितनी अधिक, तरंगदैर्ध्य उतनी कम।",
  "t4.scan":"शरीर में अल्ट्रासाउंड लगभग 1500 m/s से चलता है। अधिक आवृत्ति से λ छोटी और चित्र साफ़ होता है, पर वह कम गहराई तक जाता है।",
  "c.v":"तरंग आगे बढ़ती है: {v}",
  "q1":"बोर्ड पर: f = {f} और λ = {L}। तरंग की चाल ज्ञात कीजिए।",
  "q2":"{f} Hz की ध्वनि वायु में 340 m/s से चलती है। उसकी तरंगदैर्ध्य ज्ञात कीजिए।",
  "q3":"एक एफएम रेडियो स्टेशन {f} × 10⁶ Hz पर प्रसारण करता है। रेडियो तरंगें 3 × 10⁸ m/s से चलती हैं। तरंगदैर्ध्य ज्ञात कीजिए।",
  "q4":"समुद्र तट पर हर {T} s में एक लहर आती है और शृंगों के बीच {L} m की दूरी है। आवृत्ति और तरंग की चाल ज्ञात कीजिए।",
  "und.f":"आवृत्ति f = {f}","und.L":"तरंगदैर्ध्य λ = {L}","und.Lv":"λ = v ÷ f = {L}",
  "p.wv":"तरंग का प्रकार","ex.speaker":"🔊 लाउडस्पीकर से ध्वनि","med.speaker":"वायु","t4.speaker":"स्पीकर का शंकु वायु को आगे-पीछे धकेलता है; हर धक्का एक संपीडन भेजता है, और यह प्रतिरूप ध्वनि की चाल से आपके कान तक पहुँचता है।","c.comp":"संपीडन","c.rare":"विरलन","t5":"अनुप्रस्थ: यहाँ माध्यम ऊपर-नीचे चलता है, तरंग की दिशा के लंबवत (डोरी, पानी की सतह, प्रकाश)। अनुदैर्ध्य तरंग (वायु में ध्वनि, धकेली गई स्प्रिंग) में कण उसी दिशा में आगे-पीछे चलते हैं और संपीडन व विरलन बनाते हैं।","y1":"प्रगामी तरंग का विस्थापन: y(x, t) = A sin(kx − ωt), जहाँ तरंग संख्या k = 2π/λ = {k} m⁻¹ और कोणीय आवृत्ति ω = 2πf = {w} s⁻¹।","y2":"ऋण चिह्न का अर्थ है प्रतिरूप +x की ओर v = ω/k = {v} से चलता है। स्थिर x पर बिंदु केवल ऊपर-नीचे होता है, हर T = {T} में दोहराता है।","y3":"पूछिए: यदि तरंग y = A sin(kx + ωt) हो तो क्या बदलेगा? (वही तरंग उल्टी दिशा में, −x की ओर चलेगी।)","l1":"अनुदैर्ध्य: हर कण गति की दिशा में आगे-पीछे चलता है। जहाँ कण पास-पास हैं वहाँ संपीडन, जहाँ दूर-दूर वहाँ विरलन; एक संपीडन से अगले तक एक तरंगदैर्ध्य, {L}।","l2":"वायु में ध्वनि, धकेली गई स्प्रिंग और भूकंप की पहली तरंगें अनुदैर्ध्य हैं; वे ठोस, द्रव और गैस में चलती हैं। अनुप्रस्थ तरंगों को अपरूपण सहने वाला माध्यम चाहिए, इसलिए वे द्रव पार नहीं करतीं।","l3":"पूछिए: क्या ध्वनि निर्वात में चल सकती है? (नहीं: धकेलने के लिए कण नहीं हैं।)","q1y":"बोर्ड पर: आवृत्ति {f} और तरंगदैर्ध्य {L} की तरंग। k और ω ज्ञात कीजिए और उसका समीकरण y = A sin(kx − ωt) लिखिए।","q5":"एक तरंग y = 0.05 sin({k}x − {w}t) है (x मीटर में, t सेकंड में)। उसकी तरंगदैर्ध्य, आवृत्ति और चाल ज्ञात कीजिए।","q6":"वायु में ध्वनि तरंग (v = 340 m/s) में एक संपीडन और अगला विरलन {d} cm दूर हैं। आवृत्ति ज्ञात कीजिए।","s6":"संपीडन से विरलन तक आधी तरंगदैर्ध्य: λ = {L} m।","und.long":"अनुदैर्ध्य तरंग","und.eq":"तरंग समीकरण"
 },
 te:{
  "b1":"స్థిర కొన: స్పందనం బిగించిన కొనను చేరినప్పుడు గోడ తాడును వెనక్కి లాగుతుంది, స్పందనం తలకిందులుగా తిరిగి వస్తుంది (అర్ధ తరంగ దశ మార్పు). దాని వేగం {v}, ఆకారం మారవు.","b2":"స్వేచ్ఛా కొన: స్తంభంపై జారే ఉంగరం కొనను కదలనిస్తుంది, కాబట్టి స్పందనం అలాగే తిరిగి వస్తుంది (తిరగబడదు).","b3":"రెండు తాళ్ల కలయిక వద్ద స్పందనంలో కొంత ముందుకు వెళ్తుంది, కొంత పరావర్తనం చెందుతుంది. తేలిక నుంచి బరువైన తాడు: పరావర్తిత భాగం తలకిందులు. బరువు నుంచి తేలిక: నిటారుగా. ప్రసారమైన భాగం ఎప్పుడూ తిరగబడదు; పౌనఃపున్యం అదే, కానీ వేగం, తరంగదైర్ఘ్యం మారతాయి.","b4":"అడగండి: రెండు కొనలూ బిగించిన గిటార్ తీగ స్థిర తరంగాన్ని ఎందుకు ఏర్పరుస్తుంది? (తరంగాలు రెండు కొనల నుంచి తిరగబడి వచ్చి వచ్చే తరంగాలతో అధ్యారోపణం చెందుతాయి.) కాంతి కూడా అంతే: గాలి నుంచి గాజుపై పరావర్తనంలో తరంగం తిరగబడుతుంది.","q7":"{f} Hz తరంగం తేలిక తాడుపై {v1} m/s తో ప్రయాణిస్తుంది, అది బరువైన తాడుకు కట్టబడింది, అక్కడ వేగం {v2} m/s. ప్రతి తాడుపై తరంగదైర్ఘ్యం కనుగొనండి.","s7a":"సరిహద్దు వద్ద పౌనఃపున్యం మారదు: ప్రతి తాడుపై λ = v ÷ f","s7b":"పరావర్తిత స్పందనం తలకిందులు","und.fix":"స్థిర కొన వద్ద స్పందనం","und.free":"స్వేచ్ఛా కొన వద్ద స్పందనం","c.inc":"పతనం","c.refl2":"పరావర్తితం","c.fixed":"స్థిర కొన","c.free":"స్వేచ్ఛా కొన",
  "name":"తరంగాలు",
  "p.amp":"కంపన పరిమితి (ఉదాహరణకు × రెట్లు)","v.E":"మోసుకెళ్ళే శక్తి ∝ A²","t6":"తరంగం మోసుకెళ్ళే శక్తి కంపన పరిమితి వర్గంతో పెరుగుతుంది: కంపన పరిమితి × {a} → శక్తి × {E}. పెద్ద కంపన పరిమితి అంటే ఎక్కువ శబ్దం, ఎక్కువ ప్రకాశవంతమైన కాంతి లేదా బలమైన సముద్ర అల; పౌనఃపున్యం, వడి మారవు.",
  "fsub":"తరంగ వేగం = పౌనఃపున్యం × తరంగదైర్ఘ్యం; ఆవర్తన కాలం T = 1 ÷ f",
  "idea":"తరంగం శక్తిని మోసుకెళ్తుంది, యానకాన్ని కాదు: యానకంలోని ప్రతి బిందువు పైకి కిందికి మాత్రమే కదులుతుంది. ఒక ఆవర్తన కాలంలో తరంగం సరిగ్గా ఒక తరంగదైర్ఘ్యం ముందుకు వెళ్తుంది, కాబట్టి v = f × λ.",
  "p.f":"పౌనఃపున్యం f (సంఖ్య)","p.fu":"పౌనఃపున్యం ప్రమాణం","p.L":"తరంగదైర్ఘ్యం λ (సంఖ్య)","p.Lu":"తరంగదైర్ఘ్యం ప్రమాణం",
  "ex.sea":"🌊 సముద్ర తీరంలో అలలు","ex.guitar":"🎸 గిటార్ తీగ","ex.radio":"📻 ఎఫ్ఎం రేడియో కేంద్రం","ex.scan":"🩺 అల్ట్రాసౌండ్ స్కాన్",
  "med.sea":"సముద్రపు నీరు","med.guitar":"ఉక్కు తీగ","med.radio":"గాలి, అంతరిక్షం (కాంతి వేగం)","med.scan":"శరీర కణజాలం",
  "v.f":"పౌనఃపున్యం f","v.L":"తరంగదైర్ఘ్యం λ","v.v":"తరంగ వేగం v = f × λ","v.T":"ఆవర్తన కాలం T = 1 ÷ f","v.med":"యానకం",
  "t1":"v = f × λ = {f} × {L} = {v}.",
  "t2":"ఆవర్తన కాలం T = 1 ÷ f = {T}: ఒక బిందువు దగ్గర నుండి ఒక పూర్తి తరంగం దాటడానికి పట్టే కాలం (ఎర్ర చుక్క ఒకసారి పైకి కిందికి కదులుతుంది).",
  "t3":"అడగండి: వేగం మారకుండా పౌనఃపున్యం రెట్టింపైతే తరంగదైర్ఘ్యానికి ఏమవుతుంది? (సగమవుతుంది.)",
  "t4.sea":"తీరం దగ్గర నీరు లోతు తక్కువగా ఉండి అలలు నెమ్మదిస్తాయి, కాబట్టి తరంగదైర్ఘ్యం తగ్గి అలలు ఒకదానిపై ఒకటి పేరుకుంటాయి.",
  "t4.guitar":"గిటార్ తీగపై సగం తరంగం ఉంటుంది: λ = 2 × తీగ పొడవు. తీగను బిగిస్తే v పెరుగుతుంది, కాబట్టి స్వరం (f) పెరుగుతుంది.",
  "t4.radio":"అన్ని రేడియో తరంగాలు కాంతి వేగం 3 × 10⁸ m/s తో ప్రయాణిస్తాయి: కేంద్రం పౌనఃపున్యం ఎక్కువైతే తరంగదైర్ఘ్యం తక్కువ.",
  "t4.scan":"శరీరంలో అల్ట్రాసౌండ్ దాదాపు 1500 m/s వేగంతో వెళ్తుంది. ఎక్కువ పౌనఃపున్యం వల్ల λ తగ్గి చిత్రం స్పష్టంగా వస్తుంది, కానీ అంత లోతుకు వెళ్లదు.",
  "c.v":"తరంగం ముందుకు: {v}",
  "q1":"బోర్డుపై: f = {f}, λ = {L}. తరంగ వేగం కనుగొనండి.",
  "q2":"{f} Hz ధ్వని గాలిలో 340 m/s వేగంతో ప్రయాణిస్తుంది. దాని తరంగదైర్ఘ్యం కనుగొనండి.",
  "q3":"ఒక ఎఫ్ఎం రేడియో కేంద్రం {f} × 10⁶ Hz వద్ద ప్రసారం చేస్తుంది. రేడియో తరంగాలు 3 × 10⁸ m/s తో ప్రయాణిస్తాయి. తరంగదైర్ఘ్యం కనుగొనండి.",
  "q4":"సముద్ర తీరంలో ప్రతి {T} s కు ఒక అల వస్తుంది, శృంగాల మధ్య దూరం {L} m. పౌనఃపున్యం, తరంగ వేగం కనుగొనండి.",
  "und.f":"పౌనఃపున్యం f = {f}","und.L":"తరంగదైర్ఘ్యం λ = {L}","und.Lv":"λ = v ÷ f = {L}",
  "p.wv":"తరంగ రకం","ex.speaker":"🔊 లౌడ్‌స్పీకర్ నుండి ధ్వని","med.speaker":"గాలి","t4.speaker":"స్పీకర్ శంకువు గాలిని ముందుకూ వెనక్కూ నెడుతుంది; ప్రతి నెట్టుడు ఒక సంపీడనాన్ని పంపుతుంది, ఆ నమూనా ధ్వని వేగంతో మీ చెవిని చేరుతుంది.","c.comp":"సంపీడనం","c.rare":"విరళీకరణం","t5":"తిర్యక్: ఇక్కడ యానకం తరంగ దిశకు లంబంగా పైకీ కిందికీ కదులుతుంది (తీగ, నీటి ఉపరితలం, కాంతి). అనుదైర్ఘ్య తరంగంలో (గాలిలో ధ్వని, నెట్టిన స్ప్రింగ్) కణాలు అదే దిశలో ముందుకూ వెనక్కూ కదిలి సంపీడనాలు, విరళీకరణాలు ఏర్పరుస్తాయి.","y1":"ప్రగామి తరంగ స్థానభ్రంశం: y(x, t) = A sin(kx − ωt), తరంగ సంఖ్య k = 2π/λ = {k} m⁻¹, కోణీయ పౌనఃపున్యం ω = 2πf = {w} s⁻¹.","y2":"రుణ గుర్తు అంటే నమూనా +x వైపు v = ω/k = {v} తో కదులుతుంది. స్థిర x వద్ద బిందువు పైకీ కిందికీ మాత్రమే, ప్రతి T = {T} కి పునరావృతం.","y3":"అడగండి: తరంగం y = A sin(kx + ωt) అయితే ఏమి మారుతుంది? (అదే తరంగం వ్యతిరేక దిశలో, −x వైపు కదులుతుంది.)","l1":"అనుదైర్ఘ్య: ప్రతి కణం ప్రయాణ దిశలోనే ముందుకూ వెనక్కూ కదులుతుంది. కణాలు దగ్గరగా ఉన్నచోట సంపీడనం, దూరంగా ఉన్నచోట విరళీకరణం; ఒక సంపీడనం నుండి తర్వాతి దానికి ఒక తరంగదైర్ఘ్యం, {L}.","l2":"గాలిలో ధ్వని, నెట్టిన స్ప్రింగ్, భూకంప మొదటి తరంగాలు అనుదైర్ఘ్యం; ఘన, ద్రవ, వాయువుల్లో ప్రయాణిస్తాయి. తిర్యక్ తరంగాలకు విమోటనాన్ని ఎదిరించే యానకం కావాలి, కాబట్టి అవి ద్రవాన్ని దాటలేవు.","l3":"అడగండి: ధ్వని శూన్యంలో ప్రయాణించగలదా? (లేదు: నెట్టడానికి కణాలు లేవు.)","q1y":"బోర్డుపై: పౌనఃపున్యం {f}, తరంగదైర్ఘ్యం {L} గల తరంగం. k, ω కనుగొని దాని సమీకరణం y = A sin(kx − ωt) రాయండి.","q5":"ఒక తరంగం y = 0.05 sin({k}x − {w}t) (x మీటర్లలో, t సెకన్లలో). దాని తరంగదైర్ఘ్యం, పౌనఃపున్యం, వడి కనుగొనండి.","q6":"గాలిలో ధ్వని తరంగంలో (v = 340 m/s) ఒక సంపీడనం, తర్వాతి విరళీకరణం మధ్య దూరం {d} cm. పౌనఃపున్యం కనుగొనండి.","s6":"సంపీడనం నుండి విరళీకరణం వరకు సగం తరంగదైర్ఘ్యం: λ = {L} m.","und.long":"అనుదైర్ఘ్య తరంగం","und.eq":"తరంగ సమీకరణం"
 },
 ta:{
  "b1":"நிலைத்த முனை: துடிப்பு கட்டிய முனையை அடையும்போது சுவர் கயிற்றைத் திரும்ப இழுக்கிறது; துடிப்பு தலைகீழாகத் திரும்புகிறது (அரை அலைக் கட்ட மாற்றம்). அதன் வேகம் {v}, வடிவம் மாறாது.","b2":"கட்டற்ற முனை: கம்பத்தில் சறுக்கும் வளையம் முனையை அசைய விடுகிறது; எனவே துடிப்பு அப்படியே திரும்புகிறது (தலைகீழாவதில்லை).","b3":"இரண்டு கயிறுகளின் இணைப்பில் துடிப்பின் ஒரு பகுதி தொடர்கிறது, ஒரு பகுதி எதிரொளிக்கிறது. இலேசு → கனமான கயிறு: எதிரொளித்த பகுதி தலைகீழ். கனம் → இலேசு: நேராக. கடந்த பகுதி ஒருபோதும் தலைகீழாவதில்லை; அதிர்வெண் மாறாது, ஆனால் வேகமும் அலைநீளமும் மாறும்.","b4":"கேளுங்கள்: இரு முனைகளிலும் கட்டிய கிட்டார் கம்பி ஏன் நிலை அலையை உருவாக்குகிறது? (அலைகள் இரு முனைகளிலிருந்தும் தலைகீழாகத் திரும்பி வரும் அலைகளுடன் மேற்பொருந்துகின்றன.) ஒளியும் அப்படியே: காற்றிலிருந்து கண்ணாடியில் எதிரொளிக்கும்போது அலை திரும்புகிறது.","q7":"{f} Hz அலை இலேசான கயிற்றில் {v1} m/s இல் செல்கிறது; அது கனமான கயிற்றுடன் இணைக்கப்பட்டுள்ளது, அங்கு வேகம் {v2} m/s. ஒவ்வொரு கயிற்றிலும் அலைநீளத்தைக் காண்க.","s7a":"எல்லையில் அதிர்வெண் மாறாது: ஒவ்வொரு கயிற்றிலும் λ = v ÷ f","s7b":"எதிரொளித்த துடிப்பு தலைகீழ்","und.fix":"நிலைத்த முனையில் துடிப்பு","und.free":"கட்டற்ற முனையில் துடிப்பு","c.inc":"படுவது","c.refl2":"எதிரொளித்தது","c.fixed":"நிலைத்த முனை","c.free":"கட்டற்ற முனை",
  "name":"அலைகள்",
  "p.amp":"வீச்சு (எடுத்துக்காட்டின் × மடங்கு)","v.E":"கடத்தும் ஆற்றல் ∝ A²","t6":"அலை கடத்தும் ஆற்றல் வீச்சின் வர்க்கத்துடன் அதிகரிக்கிறது: வீச்சு × {a} → ஆற்றல் × {E}. பெரிய வீச்சு என்றால் உரத்த ஒலி, அதிக ஒளிர்வான ஒளி அல்லது வலுவான கடல் அலை; அதிர்வெண்ணும் வேகமும் மாறாது.",
  "fsub":"அலையின் வேகம் = அதிர்வெண் × அலைநீளம்; அலைவுநேரம் T = 1 ÷ f",
  "idea":"அலை ஆற்றலைக் கடத்துகிறது, ஊடகத்தை அல்ல: ஊடகத்தின் ஒவ்வொரு புள்ளியும் மேலும் கீழும் மட்டுமே அசைகிறது. ஓர் அலைவுநேரத்தில் அலை சரியாக ஓர் அலைநீளம் முன்னேறுகிறது, எனவே v = f × λ.",
  "p.f":"அதிர்வெண் f (எண்)","p.fu":"அதிர்வெண் அலகு","p.L":"அலைநீளம் λ (எண்)","p.Lu":"அலைநீள அலகு",
  "ex.sea":"🌊 கடற்கரை அலைகள்","ex.guitar":"🎸 கிட்டார் கம்பி","ex.radio":"📻 எஃப்எம் வானொலி நிலையம்","ex.scan":"🩺 அல்ட்ராசவுண்ட் ஸ்கேன்",
  "med.sea":"கடல் நீர்","med.guitar":"எஃகுக் கம்பி","med.radio":"காற்று, விண்வெளி (ஒளியின் வேகம்)","med.scan":"உடல் திசுக்கள்",
  "v.f":"அதிர்வெண் f","v.L":"அலைநீளம் λ","v.v":"அலையின் வேகம் v = f × λ","v.T":"அலைவுநேரம் T = 1 ÷ f","v.med":"ஊடகம்",
  "t1":"v = f × λ = {f} × {L} = {v}.",
  "t2":"அலைவுநேரம் T = 1 ÷ f = {T}: ஒரு புள்ளியை ஒரு முழு அலை கடக்க ஆகும் நேரம் (சிவப்புப் புள்ளி ஒருமுறை மேலும் கீழும் அசைகிறது).",
  "t3":"கேளுங்கள்: வேகம் மாறாமல் அதிர்வெண் இரு மடங்கானால் அலைநீளத்துக்கு என்ன ஆகும்? (பாதியாகும்.)",
  "t4.sea":"கடற்கரை அருகே நீர் ஆழம் குறைவதால் அலைகள் மெதுவாகின்றன, எனவே அலைநீளம் குறைந்து அலைகள் ஒன்றன் மேல் ஒன்று குவிகின்றன.",
  "t4.guitar":"கிட்டார் கம்பியில் அரை அலை உள்ளது: λ = 2 × கம்பியின் நீளம். கம்பியை இறுக்கினால் v கூடுகிறது, எனவே சுரம் (f) உயர்கிறது.",
  "t4.radio":"எல்லா வானொலி அலைகளும் ஒளியின் வேகமான 3 × 10⁸ m/s இல் செல்கின்றன: நிலையத்தின் அதிர்வெண் கூடினால் அலைநீளம் குறையும்.",
  "t4.scan":"உடலில் அல்ட்ராசவுண்ட் சுமார் 1500 m/s வேகத்தில் செல்கிறது. அதிக அதிர்வெண் குறைந்த λ யையும் தெளிவான படத்தையும் தரும், ஆனால் அவ்வளவு ஆழம் செல்லாது.",
  "c.v":"அலை முன்னேறுகிறது: {v}",
  "q1":"பலகையில்: f = {f}, λ = {L}. அலையின் வேகத்தைக் காண்க.",
  "q2":"{f} Hz ஒலி காற்றில் 340 m/s வேகத்தில் செல்கிறது. அதன் அலைநீளத்தைக் காண்க.",
  "q3":"ஓர் எஃப்எம் வானொலி நிலையம் {f} × 10⁶ Hz இல் ஒலிபரப்புகிறது. வானொலி அலைகள் 3 × 10⁸ m/s இல் செல்கின்றன. அலைநீளத்தைக் காண்க.",
  "q4":"கடற்கரையில் ஒவ்வொரு {T} s க்கும் ஓர் அலை வருகிறது, முகடுகளுக்கு இடையே {L} m. அதிர்வெண்ணையும் அலையின் வேகத்தையும் காண்க.",
  "und.f":"அதிர்வெண் f = {f}","und.L":"அலைநீளம் λ = {L}","und.Lv":"λ = v ÷ f = {L}",
  "p.wv":"அலையின் வகை","ex.speaker":"🔊 ஒலிபெருக்கியிலிருந்து ஒலி","med.speaker":"காற்று","t4.speaker":"ஒலிபெருக்கியின் கூம்பு காற்றை முன்னும் பின்னும் தள்ளுகிறது; ஒவ்வொரு தள்ளலும் ஓர் இறுக்கத்தை அனுப்புகிறது, அந்த அமைப்பு ஒலியின் வேகத்தில் உங்கள் காதை அடைகிறது.","c.comp":"இறுக்கம்","c.rare":"தளர்ச்சி","t5":"குறுக்கலை: இங்கே ஊடகம் அலையின் திசைக்குக் குறுக்காக மேலும் கீழும் நகர்கிறது (கம்பி, நீர்ப் பரப்பு, ஒளி). நெட்டலையில் (காற்றில் ஒலி, தள்ளிய சுருள்வில்) துகள்கள் அதே திசையில் முன்னும் பின்னும் நகர்ந்து இறுக்கங்களையும் தளர்ச்சிகளையும் உருவாக்குகின்றன.","y1":"முன்னேறும் அலையின் இடப்பெயர்ச்சி: y(x, t) = A sin(kx − ωt), அலை எண் k = 2π/λ = {k} m⁻¹, கோண அதிர்வெண் ω = 2πf = {w} s⁻¹.","y2":"கழித்தல் குறி என்றால் அமைப்பு +x நோக்கி v = ω/k = {v} வேகத்தில் நகர்கிறது. நிலையான x இல் ஒரு புள்ளி மேலும் கீழும் மட்டுமே, ஒவ்வொரு T = {T} க்கும் மீண்டும்.","y3":"கேளுங்கள்: அலை y = A sin(kx + ωt) எனில் என்ன மாறும்? (அதே அலை எதிர்த் திசையில், −x நோக்கி நகரும்.)","l1":"நெட்டலை: ஒவ்வொரு துகளும் பயணத் திசையிலேயே முன்னும் பின்னும் நகர்கிறது. துகள்கள் நெருங்கும் இடம் இறுக்கம், விலகும் இடம் தளர்ச்சி; ஓர் இறுக்கத்திலிருந்து அடுத்ததுவரை ஓர் அலைநீளம், {L}.","l2":"காற்றில் ஒலி, தள்ளிய சுருள்வில், நிலநடுக்கத்தின் முதல் அலைகள் நெட்டலைகள்; அவை திண்ம, திரவ, வாயுக்களில் பயணிக்கின்றன. குறுக்கலைகளுக்குச் சறுக்கை எதிர்க்கும் ஊடகம் தேவை, எனவே அவை திரவத்தைக் கடக்க முடியாது.","l3":"கேளுங்கள்: ஒலி வெற்றிடத்தில் பயணிக்க முடியுமா? (முடியாது: தள்ளுவதற்குத் துகள்கள் இல்லை.)","q1y":"பலகையில்: அதிர்வெண் {f}, அலைநீளம் {L} உள்ள அலை. k, ω ஐக் கண்டு அதன் சமன்பாடு y = A sin(kx − ωt) ஐ எழுதுக.","q5":"ஓர் அலை y = 0.05 sin({k}x − {w}t) (x மீட்டரில், t வினாடியில்). அதன் அலைநீளம், அதிர்வெண், வேகம் ஆகியவற்றைக் காண்க.","q6":"காற்றில் ஒலி அலையில் (v = 340 m/s) ஓர் இறுக்கமும் அடுத்த தளர்ச்சியும் {d} cm இடைவெளியில் உள்ளன. அதிர்வெண்ணைக் காண்க.","s6":"இறுக்கத்திலிருந்து தளர்ச்சிவரை அரை அலைநீளம்: λ = {L} m.","und.long":"நெட்டலை","und.eq":"அலைச் சமன்பாடு"
 },
 kn:{
  "b1":"ಸ್ಥಿರ ತುದಿ: ಸ್ಪಂದನ ಕಟ್ಟಿದ ತುದಿಯನ್ನು ತಲುಪಿದಾಗ ಗೋಡೆ ದಾರವನ್ನು ಹಿಂದಕ್ಕೆ ಎಳೆಯುತ್ತದೆ, ಸ್ಪಂದನ ತಲೆಕೆಳಗಾಗಿ ಹಿಂತಿರುಗುತ್ತದೆ (ಅರ್ಧ ತರಂಗದ ಹಂತ ಬದಲಾವಣೆ). ಅದರ ವೇಗ {v} ಮತ್ತು ಆಕಾರ ಬದಲಾಗದು.","b2":"ಮುಕ್ತ ತುದಿ: ಕಂಬದ ಮೇಲೆ ಜಾರುವ ಉಂಗುರ ತುದಿಯನ್ನು ಚಲಿಸಲು ಬಿಡುತ್ತದೆ, ಹಾಗಾಗಿ ಸ್ಪಂದನ ನೇರವಾಗಿಯೇ ಹಿಂತಿರುಗುತ್ತದೆ (ತಿರುಗದು).","b3":"ಎರಡು ದಾರಗಳ ಜೋಡಣೆಯಲ್ಲಿ ಸ್ಪಂದನದ ಒಂದು ಭಾಗ ಮುಂದೆ ಹೋಗುತ್ತದೆ, ಒಂದು ಭಾಗ ಪ್ರತಿಫಲಿಸುತ್ತದೆ. ಹಗುರದಿಂದ ಭಾರದ ದಾರ: ಪ್ರತಿಫಲಿತ ಭಾಗ ತಲೆಕೆಳಗು. ಭಾರದಿಂದ ಹಗುರ: ನೇರ. ಪ್ರಸಾರವಾದ ಭಾಗ ಎಂದಿಗೂ ತಿರುಗದು; ಆವರ್ತನ ಅದೇ, ಆದರೆ ವೇಗ ಮತ್ತು ತರಂಗಾಂತರ ಬದಲಾಗುತ್ತವೆ.","b4":"ಕೇಳಿ: ಎರಡೂ ತುದಿಗಳಲ್ಲಿ ಕಟ್ಟಿದ ಗಿಟಾರ್ ತಂತಿ ನಿಶ್ಚಲ ತರಂಗ ಏಕೆ ಮಾಡುತ್ತದೆ? (ತರಂಗಗಳು ಎರಡೂ ತುದಿಗಳಿಂದ ತಲೆಕೆಳಗಾಗಿ ಹಿಂತಿರುಗಿ ಬರುವ ತರಂಗಗಳೊಂದಿಗೆ ಅಧ್ಯಾರೋಪಿಸುತ್ತವೆ.) ಬೆಳಕೂ ಹೀಗೆಯೇ: ಗಾಳಿಯಿಂದ ಗಾಜಿನ ಮೇಲೆ ಪ್ರತಿಫಲನದಲ್ಲಿ ತರಂಗ ತಿರುಗುತ್ತದೆ.","q7":"{f} Hz ತರಂಗ ಹಗುರ ದಾರದ ಮೇಲೆ {v1} m/s ನಲ್ಲಿ ಚಲಿಸುತ್ತದೆ; ಅದು ಭಾರದ ದಾರಕ್ಕೆ ಕಟ್ಟಲಾಗಿದೆ, ಅಲ್ಲಿ ವೇಗ {v2} m/s. ಪ್ರತಿ ದಾರದ ಮೇಲಿನ ತರಂಗಾಂತರ ಕಂಡುಹಿಡಿಯಿರಿ.","s7a":"ಗಡಿಯಲ್ಲಿ ಆವರ್ತನ ಬದಲಾಗದು: ಪ್ರತಿ ದಾರದಲ್ಲಿ λ = v ÷ f","s7b":"ಪ್ರತಿಫಲಿತ ಸ್ಪಂದನ ತಲೆಕೆಳಗು","und.fix":"ಸ್ಥಿರ ತುದಿಯಲ್ಲಿ ಸ್ಪಂದನ","und.free":"ಮುಕ್ತ ತುದಿಯಲ್ಲಿ ಸ್ಪಂದನ","c.inc":"ಆಪಾತ","c.refl2":"ಪ್ರತಿಫಲಿತ","c.fixed":"ಸ್ಥಿರ ತುದಿ","c.free":"ಮುಕ್ತ ತುದಿ",
  "name":"ತರಂಗಗಳು",
  "p.amp":"ಕಂಪನ ಪರಿಮಿತಿ (ಉದಾಹರಣೆಯ × ಪಟ್ಟು)","v.E":"ಸಾಗಿಸುವ ಶಕ್ತಿ ∝ A²","t6":"ತರಂಗ ಸಾಗಿಸುವ ಶಕ್ತಿ ಕಂಪನ ಪರಿಮಿತಿಯ ವರ್ಗದೊಂದಿಗೆ ಹೆಚ್ಚುತ್ತದೆ: ಕಂಪನ ಪರಿಮಿತಿ × {a} → ಶಕ್ತಿ × {E}. ದೊಡ್ಡ ಕಂಪನ ಪರಿಮಿತಿ ಎಂದರೆ ಜೋರಾದ ಶಬ್ದ, ಹೆಚ್ಚು ಪ್ರಕಾಶಮಾನ ಬೆಳಕು ಅಥವಾ ಬಲವಾದ ಸಮುದ್ರ ಅಲೆ; ಆವೃತ್ತಿ ಮತ್ತು ಜವ ಬದಲಾಗುವುದಿಲ್ಲ.",
  "fsub":"ತರಂಗದ ವೇಗ = ಆವೃತ್ತಿ × ತರಂಗದೂರ; ಆವರ್ತ ಕಾಲ T = 1 ÷ f",
  "idea":"ತರಂಗವು ಶಕ್ತಿಯನ್ನು ಒಯ್ಯುತ್ತದೆ, ಮಾಧ್ಯಮವನ್ನಲ್ಲ: ಮಾಧ್ಯಮದ ಪ್ರತಿ ಬಿಂದು ಮೇಲೆ ಕೆಳಗೆ ಮಾತ್ರ ಚಲಿಸುತ್ತದೆ. ಒಂದು ಆವರ್ತ ಕಾಲದಲ್ಲಿ ತರಂಗ ನಿಖರವಾಗಿ ಒಂದು ತರಂಗದೂರ ಮುಂದೆ ಸಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ v = f × λ.",
  "p.f":"ಆವೃತ್ತಿ f (ಸಂಖ್ಯೆ)","p.fu":"ಆವೃತ್ತಿಯ ಏಕಮಾನ","p.L":"ತರಂಗದೂರ λ (ಸಂಖ್ಯೆ)","p.Lu":"ತರಂಗದೂರದ ಏಕಮಾನ",
  "ex.sea":"🌊 ಕಡಲತೀರದ ಅಲೆಗಳು","ex.guitar":"🎸 ಗಿಟಾರ್ ತಂತಿ","ex.radio":"📻 ಎಫ್ಎಂ ರೇಡಿಯೋ ಕೇಂದ್ರ","ex.scan":"🩺 ಅಲ್ಟ್ರಾಸೌಂಡ್ ಸ್ಕ್ಯಾನ್",
  "med.sea":"ಸಮುದ್ರದ ನೀರು","med.guitar":"ಉಕ್ಕಿನ ತಂತಿ","med.radio":"ಗಾಳಿ ಮತ್ತು ಅಂತರಿಕ್ಷ (ಬೆಳಕಿನ ವೇಗ)","med.scan":"ದೇಹದ ಅಂಗಾಂಶ",
  "v.f":"ಆವೃತ್ತಿ f","v.L":"ತರಂಗದೂರ λ","v.v":"ತರಂಗದ ವೇಗ v = f × λ","v.T":"ಆವರ್ತ ಕಾಲ T = 1 ÷ f","v.med":"ಮಾಧ್ಯಮ",
  "t1":"v = f × λ = {f} × {L} = {v}.",
  "t2":"ಆವರ್ತ ಕಾಲ T = 1 ÷ f = {T}: ಒಂದು ಬಿಂದುವನ್ನು ಒಂದು ಪೂರ್ಣ ತರಂಗ ದಾಟಲು ಬೇಕಾದ ಸಮಯ (ಕೆಂಪು ಚುಕ್ಕೆ ಒಮ್ಮೆ ಮೇಲೆ ಕೆಳಗೆ ಚಲಿಸುತ್ತದೆ).",
  "t3":"ಕೇಳಿ: ವೇಗ ಬದಲಾಗದೆ ಆವೃತ್ತಿ ಎರಡರಷ್ಟಾದರೆ ತರಂಗದೂರಕ್ಕೆ ಏನಾಗುತ್ತದೆ? (ಅರ್ಧವಾಗುತ್ತದೆ.)",
  "t4.sea":"ತೀರದ ಬಳಿ ನೀರು ಆಳವಿಲ್ಲದ ಕಾರಣ ಅಲೆಗಳು ನಿಧಾನವಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ ತರಂಗದೂರ ಕಡಿಮೆಯಾಗಿ ಅಲೆಗಳು ಒಂದರ ಮೇಲೊಂದು ರಾಶಿಯಾಗುತ್ತವೆ.",
  "t4.guitar":"ಗಿಟಾರ್ ತಂತಿಯಲ್ಲಿ ಅರ್ಧ ತರಂಗ ಇರುತ್ತದೆ: λ = 2 × ತಂತಿಯ ಉದ್ದ. ತಂತಿಯನ್ನು ಬಿಗಿಗೊಳಿಸಿದರೆ v ಹೆಚ್ಚುತ್ತದೆ, ಆದ್ದರಿಂದ ಸ್ವರ (f) ಏರುತ್ತದೆ.",
  "t4.radio":"ಎಲ್ಲಾ ರೇಡಿಯೋ ತರಂಗಗಳು ಬೆಳಕಿನ ವೇಗ 3 × 10⁸ m/s ನಲ್ಲಿ ಸಾಗುತ್ತವೆ: ಕೇಂದ್ರದ ಆವೃತ್ತಿ ಹೆಚ್ಚಾದಷ್ಟೂ ತರಂಗದೂರ ಕಡಿಮೆ.",
  "t4.scan":"ದೇಹದಲ್ಲಿ ಅಲ್ಟ್ರಾಸೌಂಡ್ ಸುಮಾರು 1500 m/s ವೇಗದಲ್ಲಿ ಸಾಗುತ್ತದೆ. ಹೆಚ್ಚು ಆವೃತ್ತಿಯಿಂದ λ ಕಡಿಮೆಯಾಗಿ ಚಿತ್ರ ಸ್ಪಷ್ಟವಾಗುತ್ತದೆ, ಆದರೆ ಅಷ್ಟು ಆಳಕ್ಕೆ ಹೋಗುವುದಿಲ್ಲ.",
  "c.v":"ತರಂಗ ಮುಂದೆ ಸಾಗುತ್ತದೆ: {v}",
  "q1":"ಫಲಕದಲ್ಲಿ: f = {f} ಮತ್ತು λ = {L}. ತರಂಗದ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"{f} Hz ಶಬ್ದವು ಗಾಳಿಯಲ್ಲಿ 340 m/s ವೇಗದಲ್ಲಿ ಸಾಗುತ್ತದೆ. ಅದರ ತರಂಗದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ಎಫ್ಎಂ ರೇಡಿಯೋ ಕೇಂದ್ರ {f} × 10⁶ Hz ನಲ್ಲಿ ಪ್ರಸಾರ ಮಾಡುತ್ತದೆ. ರೇಡಿಯೋ ತರಂಗಗಳು 3 × 10⁸ m/s ನಲ್ಲಿ ಸಾಗುತ್ತವೆ. ತರಂಗದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಕಡಲತೀರದಲ್ಲಿ ಪ್ರತಿ {T} s ಗೆ ಒಂದು ಅಲೆ ಬರುತ್ತದೆ, ಶೃಂಗಗಳ ನಡುವೆ {L} m. ಆವೃತ್ತಿ ಮತ್ತು ತರಂಗದ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "und.f":"ಆವೃತ್ತಿ f = {f}","und.L":"ತರಂಗದೂರ λ = {L}","und.Lv":"λ = v ÷ f = {L}",
  "p.wv":"ತರಂಗದ ಬಗೆ","ex.speaker":"🔊 ಧ್ವನಿವರ್ಧಕದಿಂದ ಶಬ್ದ","med.speaker":"ಗಾಳಿ","t4.speaker":"ಸ್ಪೀಕರ್‌ನ ಶಂಕು ಗಾಳಿಯನ್ನು ಮುಂದಕ್ಕೂ ಹಿಂದಕ್ಕೂ ತಳ್ಳುತ್ತದೆ; ಪ್ರತಿ ತಳ್ಳುವಿಕೆ ಒಂದು ಸಂಪೀಡನವನ್ನು ಕಳುಹಿಸುತ್ತದೆ, ಆ ವಿನ್ಯಾಸ ಶಬ್ದದ ಜವದಲ್ಲಿ ನಿಮ್ಮ ಕಿವಿ ತಲುಪುತ್ತದೆ.","c.comp":"ಸಂಪೀಡನ","c.rare":"ವಿರಳನ","t5":"ಅಡ್ಡ ತರಂಗ: ಇಲ್ಲಿ ಮಾಧ್ಯಮ ತರಂಗದ ದಿಕ್ಕಿಗೆ ಲಂಬವಾಗಿ ಮೇಲೆ ಕೆಳಗೆ ಚಲಿಸುತ್ತದೆ (ತಂತಿ, ನೀರಿನ ಮೇಲ್ಮೈ, ಬೆಳಕು). ನೀಳ ತರಂಗದಲ್ಲಿ (ಗಾಳಿಯಲ್ಲಿ ಶಬ್ದ, ತಳ್ಳಿದ ಸ್ಪ್ರಿಂಗ್) ಕಣಗಳು ಅದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಮುಂದೆ ಹಿಂದೆ ಚಲಿಸಿ ಸಂಪೀಡನ ಮತ್ತು ವಿರಳನಗಳನ್ನು ಮಾಡುತ್ತವೆ.","y1":"ಪ್ರಗಾಮಿ ತರಂಗದ ಸ್ಥಾನಪಲ್ಲಟ: y(x, t) = A sin(kx − ωt), ತರಂಗ ಸಂಖ್ಯೆ k = 2π/λ = {k} m⁻¹, ಕೋನೀಯ ಆವೃತ್ತಿ ω = 2πf = {w} s⁻¹.","y2":"ಋಣ ಚಿಹ್ನೆ ಎಂದರೆ ವಿನ್ಯಾಸ +x ಕಡೆಗೆ v = ω/k = {v} ಜವದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಸ್ಥಿರ x ನಲ್ಲಿ ಬಿಂದು ಮೇಲೆ ಕೆಳಗೆ ಮಾತ್ರ, ಪ್ರತಿ T = {T} ಗೆ ಪುನರಾವರ್ತನೆ.","y3":"ಕೇಳಿ: ತರಂಗ y = A sin(kx + ωt) ಆದರೆ ಏನು ಬದಲಾಗುತ್ತದೆ? (ಅದೇ ತರಂಗ ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ, −x ಕಡೆಗೆ ಚಲಿಸುತ್ತದೆ.)","l1":"ನೀಳ ತರಂಗ: ಪ್ರತಿ ಕಣ ಪ್ರಯಾಣದ ದಿಕ್ಕಿನಲ್ಲೇ ಮುಂದೆ ಹಿಂದೆ ಚಲಿಸುತ್ತದೆ. ಕಣಗಳು ಒತ್ತಾಗುವಲ್ಲಿ ಸಂಪೀಡನ, ದೂರವಾಗುವಲ್ಲಿ ವಿರಳನ; ಒಂದು ಸಂಪೀಡನದಿಂದ ಮುಂದಿನದಕ್ಕೆ ಒಂದು ತರಂಗದೂರ, {L}.","l2":"ಗಾಳಿಯಲ್ಲಿ ಶಬ್ದ, ತಳ್ಳಿದ ಸ್ಪ್ರಿಂಗ್ ಮತ್ತು ಭೂಕಂಪದ ಮೊದಲ ತರಂಗಗಳು ನೀಳ ತರಂಗಗಳು; ಘನ, ದ್ರವ, ಅನಿಲಗಳಲ್ಲಿ ಚಲಿಸುತ್ತವೆ. ಅಡ್ಡ ತರಂಗಗಳಿಗೆ ಆಕಾರ ಬಲವನ್ನು ತಡೆಯುವ ಮಾಧ್ಯಮ ಬೇಕು, ಆದ್ದರಿಂದ ಅವು ದ್ರವವನ್ನು ದಾಟಲಾರವು.","l3":"ಕೇಳಿ: ಶಬ್ದ ನಿರ್ವಾತದಲ್ಲಿ ಚಲಿಸಬಲ್ಲದೇ? (ಇಲ್ಲ: ತಳ್ಳಲು ಕಣಗಳಿಲ್ಲ.)","q1y":"ಫಲಕದಲ್ಲಿ: ಆವೃತ್ತಿ {f} ಮತ್ತು ತರಂಗದೂರ {L} ಇರುವ ತರಂಗ. k ಮತ್ತು ω ಕಂಡುಹಿಡಿದು ಅದರ ಸಮೀಕರಣ y = A sin(kx − ωt) ಬರೆಯಿರಿ.","q5":"ಒಂದು ತರಂಗ y = 0.05 sin({k}x − {w}t) (x ಮೀಟರ್‌ನಲ್ಲಿ, t ಸೆಕೆಂಡ್‌ನಲ್ಲಿ). ಅದರ ತರಂಗದೂರ, ಆವೃತ್ತಿ ಮತ್ತು ಜವ ಕಂಡುಹಿಡಿಯಿರಿ.","q6":"ಗಾಳಿಯಲ್ಲಿ ಶಬ್ದ ತರಂಗದಲ್ಲಿ (v = 340 m/s) ಒಂದು ಸಂಪೀಡನ ಮತ್ತು ಮುಂದಿನ ವಿರಳನ {d} cm ಅಂತರದಲ್ಲಿವೆ. ಆವೃತ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","s6":"ಸಂಪೀಡನದಿಂದ ವಿರಳನದವರೆಗೆ ಅರ್ಧ ತರಂಗದೂರ: λ = {L} m.","und.long":"ನೀಳ ತರಂಗ","und.eq":"ತರಂಗ ಸಮೀಕರಣ"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words
kw:{
  en:{law:["wave","wavelength","frequency","hertz"," hz","crest","trough","vibrat","oscillat","longitudinal","transverse","progressive wave","wave equation"],
    ex:{sea:["sea wave","sea","ocean wave","beach","surf"],guitar:["guitar","sitar","violin","veena"],radio:["radio","fm ","broadcast","antenna"],scan:["ultrasound","sonograph","scan","pregnan"],speaker:["loudspeaker","speaker","slinky"]},
    param:{amp:["amplitude"],f:["frequency"],L:["wavelength"]},wlong:["longitudinal","compression","rarefaction","slinky"],weq:["a sin(kx","progressive wave","wave equation","displacement relation","wave number"],wfix:["fixed end", "clamped end"],wfree:["free end"],wbnd:["fixed end", "free end", "pulse reflect"]},
  es:{law:["onda","longitud de onda","frecuencia","hercio","cresta","vibra","longitudinal","onda viajera","ecuación de onda"],
    ex:{sea:["olas del mar","olas","playa"],guitar:["guitarra","cuerda"],radio:["radio","emisora"],scan:["ecografía","ultrasonido"],speaker:["altavoz","parlante"]},
    param:{amp:["amplitud"],f:["frecuencia"],L:["longitud de onda"]},wlong:["longitudinal","enrarecimiento"],weq:["onda viajera","ecuación de onda","número de onda","a sen(kx"],wfix:["extremo fijo"],wfree:["extremo libre"],wbnd:["extremo fijo", "extremo libre"]},
  hi:{law:["तरंग","तरंगदैर्ध्य","आवृत्ति","हर्ट्ज","शृंग","कंपन","अनुदैर्ध्य","अनुप्रस्थ","प्रगामी तरंग","तरंग समीकरण"],
    ex:{sea:["समुद्र","लहरें","लहर"],guitar:["गिटार","सितार"],radio:["रेडियो","एफएम"],scan:["अल्ट्रासाउंड","सोनोग्राफी"],speaker:["लाउडस्पीकर","स्पीकर"]},
    param:{amp:["आयाम"],f:["आवृत्ति"],L:["तरंगदैर्ध्य"]},wlong:["अनुदैर्ध्य","संपीडन","विरलन"],weq:["प्रगामी तरंग","तरंग समीकरण"],wfix:["स्थिर सिरे"],wfree:["मुक्त सिरे"],wbnd:["स्थिर सिरे", "मुक्त सिरे", "स्पंद का परावर्तन"]},
  te:{law:["తరంగ","తరంగదైర్ఘ్య","పౌనఃపున్య","హెర్ట్జ్","శృంగ","కంపిస్త","కంపన","అనుదైర్ఘ్య","తిర్యక్","ప్రగామి తరంగ","తరంగ సమీకరణ"],
    ex:{sea:["సముద్ర","అలలు"],guitar:["గిటార్","వీణ"],radio:["రేడియో","ఎఫ్ఎం"],scan:["అల్ట్రాసౌండ్","స్కాన్"],speaker:["లౌడ్‌స్పీకర్","స్పీకర్"]},
    param:{amp:["కంపన పరిమితి"],f:["పౌనఃపున్య"],L:["తరంగదైర్ఘ్య"]},wlong:["అనుదైర్ఘ్య","విరళీకరణ"],weq:["ప్రగామి తరంగ","తరంగ సమీకరణ"],wfix:["స్థిర కొన"],wfree:["స్వేచ్ఛా కొన"],wbnd:["స్థిర కొన", "స్వేచ్ఛా కొన", "స్పందనం పరావర్తన"]},
  ta:{law:["அலை","அலைநீள","அதிர்வெண்","ஹெர்ட்ஸ்","முகடு","அதிர்வு","நெட்டலை","குறுக்கலை","முன்னேறும் அலை","அலைச் சமன்பாடு"],
    ex:{sea:["கடல்","கடற்கரை"],guitar:["கிட்டார்","கிடார்","வீணை"],radio:["வானொலி","ரேடியோ","எஃப்எம்"],scan:["அல்ட்ராசவுண்ட்","ஸ்கேன்"],speaker:["ஒலிபெருக்கி","ஸ்பீக்கர்"]},
    param:{amp:["வீச்சு"],f:["அதிர்வெண்"],L:["அலைநீள"]},wlong:["நெட்டலை","இறுக்கம்","தளர்ச்சி"],weq:["முன்னேறும் அலை","அலைச் சமன்பாடு"],wfix:["நிலைத்த முனை"],wfree:["கட்டற்ற முனை"],wbnd:["நிலைத்த முனை", "கட்டற்ற முனை", "துடிப்பு எதிரொளி"]},
  kn:{law:["ತರಂಗ","ತರಂಗದೂರ","ಆವೃತ್ತಿ","ಹರ್ಟ್ಜ್","ಕಂಪಿಸ","ಕಂಪನ","ನೀಳ ತರಂಗ","ಅಡ್ಡ ತರಂಗ","ಪ್ರಗಾಮಿ ತರಂಗ","ತರಂಗ ಸಮೀಕರಣ"],
    ex:{sea:["ಸಮುದ್ರ","ಅಲೆಗಳು","ಕಡಲ"],guitar:["ಗಿಟಾರ್","ವೀಣೆ"],radio:["ರೇಡಿಯೋ","ಎಫ್ಎಂ"],scan:["ಅಲ್ಟ್ರಾಸೌಂಡ್","ಸ್ಕ್ಯಾನ್"],speaker:["ಧ್ವನಿವರ್ಧಕ","ಸ್ಪೀಕರ್"]},
    param:{amp:["ಕಂಪನ ಪರಿಮಿತಿ"],f:["ಆವೃತ್ತಿ"],L:["ತರಂಗದೂರ"]},wlong:["ನೀಳ ತರಂಗ","ವಿರಳನ"],weq:["ಪ್ರಗಾಮಿ ತರಂಗ","ತರಂಗ ಸಮೀಕರಣ"],wfix:["ಸ್ಥಿರ ತುದಿ"],wfree:["ಮುಕ್ತ ತುದಿ"],wbnd:["ಸ್ಥಿರ ತುದಿ", "ಮುಕ್ತ ತುದಿ", "ಸ್ಪಂದನದ ಪ್ರತಿಫಲನ"]}
}
});
})(window.TB);
