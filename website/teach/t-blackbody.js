// Blackbody Radiation, Wien's and Stefan's Laws, Photons and Compton Scattering — STEM Arcade Teacher Board topic. One file = one topic:
// scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick}=TB;
const ID='blackbody', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const BB='I(λ, T)', CO='γ + e⁻ → γ′ + e⁻', B=2.898e-3, SIG=5.67e-8, HCK=0.014388, LC=2.426;   // Wien b (m K), σ, hc/k (m K), h/mₑc (pm)
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sci=x=>{ if(!isFinite(x)) return '—'; if(x===0) return '0'; const a=Math.abs(x); if(a>=0.01&&a<1e5) return fmt(x); const e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e); return fmt(m,2)+' × 10'+String(e).split('').map(ch=>SUP[ch]||ch).join(''); };
const flm=m=>m<1e-6?fmt(m*1e9)+' nm':fmt(m*1e6,2)+' µm';
const planck=(l,T)=>1/(Math.pow(l,5)*(Math.exp(Math.min(HCK/(l*T),700))-1));
// approximate colour of a glowing body at temperature T (K)
function glow(T){ const t=T/100; let r,g,b;
  if(t<=66){ r=255; g=clamp(99.47*Math.log(t)-161.1,0,255); b=t<=19?0:clamp(138.5*Math.log(t-10)-305,0,255); }
  else { r=clamp(329.7*Math.pow(t-60,-0.1332),0,255); g=clamp(288.1*Math.pow(t-60,-0.0755),0,255); b=255; }
  const k=T<700?0:T<1000?(T-700)/300:1; return `rgb(${Math.round(r*k+40*(1-k))},${Math.round(g*k+20*(1-k))},${Math.round(b*k+20*(1-k))})`; }
const TK=/([-−]?\d+(?:\.\d+)?)\s*(k(?![a-zω])|kelvin|केल्विन|కెల్విన్|கெல்வின்|ಕೆಲ್ವಿನ್)/, TC=/([-−]?\d+(?:\.\d+)?)\s*(°\s*c\b|℃|celsius|grados c)/;
const NM=/(\d+(?:\.\d+)?)\s*(nm|nanomet\w*)(?![a-z])/, PM=/(\d+(?:\.\d+)?)\s*(pm|picomet\w*)(?![a-z])/, UM=/(\d+(?:\.\d+)?)\s*(µm|μm|um|micromet\w*)(?![a-z])/;
const AR=/(\d+(?:\.\d+)?)\s*(m²|m2|sq\.? ?m|square met\w*|metros? cuadrados?)/;
TB.topic({
id:ID, subj:'phy', ord:17.5, short:"λₘₐₓ = b ÷ T",
hint:[],
route:[{re:'black ?body|wien|stefan|compton|cuerpo negro|ley de wien|कृष्णिका|कृष्ण पिंड|कॉम्पटन|वीन का|वीन नियम|वीन विस्थापन|కృష్ణ వస్తువ|కాంప్టన్|వీన్ నియమ|వీన్ స్థానభ్రంశ|கரும்பொருள்|காம்ப்டன்|வீன் விதி|வீன் இடப்பெயர்ச்சி|ಕಪ್ಪು ಕಾಯ|ಕಾಂಪ್ಟನ್|ವೀನ್ ನಿಯಮ|ವೀನ್ ಸ್ಥಾನಪಲ್ಲಟ', s:20},{kw:'bbb', s:8}],
formula:'λₘₐₓ = b ÷ T · P = σ A T⁴ · E = hc ÷ λ',
params:{ T:{l:'p.T',u:'K',min:300,max:30000,step:10}, A:{l:'p.A',u:'m²',min:0.00001,max:10,step:0.00001}, md:{l:'p.md',choice:[BB,CO]},
  lam:{l:'p.lam',u:'pm',min:1,max:200,step:0.1}, th:{l:'p.th',u:'°',min:0,max:180,step:1,kind:'angle'} },
examples:[
  {id:'stove',set:{T:1000,A:0.02,md:BB,lam:71,th:90}},
  {id:'sun',set:{T:5800,A:1,md:BB,lam:71,th:90}},
  {id:'body',set:{T:310,A:1.8,md:BB,lam:71,th:90}},
  {id:'bulb',set:{T:2800,A:0.00002,md:BB,lam:71,th:90}},
  {id:'scan',set:{T:5800,A:1,md:CO,lam:71,th:90}}
],
calc(p){ const T=Math.max(+p.T||300,1), lm=B/T, M=SIG*Math.pow(T,4), P=M*p.A, E=1240/(lm*1e9), co=p.md===CO;
  const lam=Math.max(+p.lam||1,0.1), th=clamp(+p.th||0,0,180), dl=LC*(1-Math.cos(th*RAD)), l2=lam+dl, E1=1.24e6/lam, E2=1.24e6/l2;   // eV (λ in pm)
  const ph=th<=0?90:Math.atan(1/((1+E1/511000)*Math.tan(th*RAD/2)))/RAD;
  return {co,T,lm,M,P,E,tc:T-273.15,lam,th,dl,l2,E1,E2,K:E1-E2,mom:6.626e-34/(lam*1e-12),ph,reg:lm<380e-9?'r.uv':lm<=750e-9?'r.vis':'r.ir'}; },
vals(p,r,ex){
  if(r.co) return [[tx('p.lam'),fmt(r.lam)+' pm'],[tx('p.th'),fmt(r.th)+'°'],[tx('v.dl'),fmt(r.dl,3)+' pm'],[tx('v.l2'),fmt(r.l2,3)+' pm'],[tx('v.p'),sci(r.mom)+' kg m/s'],[tx('v.K'),fmt(r.K)+' eV']];
  return [[tx('p.T'),fmt(p.T)+' K ('+fmt(r.tc)+' °C)'],[tx('v.lm'),flm(r.lm)+' · '+tx(r.reg)],[tx('v.M'),sci(r.M)+' W/m²'],[tx('v.P'),sci(r.P)+' W'],[tx('v.E'),fmt(r.E,3)+' eV']]; },
simple(p,r,ex){ const out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<1e-9*Math.max(1,Math.abs(x))?'=':'≈';
  const wd=x=>{ const a=Math.abs(x); return a>=1e12?fmt(x/1e12)+' trillion':a>=1e9?fmt(x/1e9)+' billion':a>=1e6?fmt(x/1e6)+' million':a>=0.01||a===0?fmt(x):fmt(x,1-Math.floor(Math.log10(a))); };
  if(r.co){ const l=fmt(r.lam,1), dl=fmt(r.dl,3), l2=fmt(r.l2,3), E1=fmt(r.E1), E2=fmt(r.E2), K=fmt(r.K);
    out.push((ex.id==='scan'?`An airport scanner shines X-rays into a bag.`:`X-rays shine onto a block of matter.`)+` Their wave is ${l} pm long (picometres: a million-millionth of a metre). Some bounce off electrons at an angle of ${fmt(r.th)}°.`);
    out.push(`X-rays come in tiny packets of energy called <b>photons</b>. A photon hits an electron like one snooker ball hitting another: it gives the electron some energy and comes away with a <b>longer</b> wave (less energy).`);
    if(r.th<=0) out.push(`At 0° the X-ray goes straight on without hitting anything: the wave stays ${l} pm and the electron gets nothing.`);
    else { out.push(`The stretch depends only on the angle: 0 at 0°, 2.426 pm at 90°, and the most, 4.852 pm, bouncing straight back at 180°. Here it is ${dl} pm, so the new wave = ${l} + ${dl} = <b>${l2} pm</b>.`);
      out.push(`Energy (in eV, electron-volts: a tiny energy unit): ${E1} before − ${E2} after ${eq(pr(E1)-pr(E2),K)} <b>${K} eV</b> given to the electron.${r.lam>100?' Long waves lose only a small share, so the change is hard to notice.':''}`); }
    out.push(`Try it: slide the angle to 180° and watch the pink "out" wave (λ′) stretch the most.`);
    return out; }
  const T=fmt(p.T), A=fmt(p.A,p.A<0.01?5:undefined), nm=r.lm<1e-6;
  out.push(({stove:`An electric stove coil`,sun:`The Sun's surface`,body:`A person's skin, seen by a thermal camera,`,bulb:`The thin wire in an old filament lamp`}[ex.id]||`A hot surface`)
    +` is at ${T} K (kelvin: degrees counted from absolute zero, the coldest possible; that is ${fmt(r.tc)} °C). Its surface area is ${A} m² (square metres).`);
  out.push(`Everything warm <b>glows</b>: it gives off light and heat rays. The hotter it is, the more it gives off, and the <b>shorter</b> the waves of its brightest colour: red-hot, then white-hot, then bluish.`);
  const reg=r.reg==='r.vis'?'visible light, so it shines brightly':r.reg==='r.uv'?'ultraviolet, shorter than violet, which our eyes cannot see; it looks blue-white':r.lm<1.5e-6?'infrared (heat rays our eyes cannot see), just past red: most of it is invisible heat, but enough visible light comes out to shine yellow-white':p.T>=800?'infrared (heat rays our eyes cannot see); only a little is red light we can see, so it glows dull red':'infrared (heat rays our eyes cannot see), so it gives off no light we can see; only a thermal camera sees it';
  out.push(`Brightest wave = `+(nm?`2,898,000 ÷ ${T} = <b>${fmt(r.lm*1e9)} nm</b> (nanometres: billionths of a metre)`:`2,898 ÷ ${T} = <b>${fmt(r.lm*1e6,2)} µm</b> (micrometres: millionths of a metre)`)+`. That is ${reg}.`);
  out.push(`Each m² gives off 5.67 × (${T} ÷ 100)⁴ = ${wd(r.M)} W (watts; ⁴ means multiply by itself 4 times). Times ${A} m² = <b>${wd(r.P)} W</b>. Double the temperature and the power grows 16 times.`);
  if(ex.id==='sun'&&Math.abs(p.T-5800)>1500) out.push(`The real Sun's surface is about 5,800 K, so this is just a what-if.`);
  if(ex.id==='body'&&p.T>330) out.push(`A living body can never be this hot: just a what-if.`);
  if(ex.id==='bulb'&&p.T>3600) out.push(`The lamp's tungsten wire would melt above about 3,700 K: just a what-if.`);
  if(ex.id==='stove'&&p.T>1700) out.push(`The metal coil would melt long before this: just a what-if.`);
  if(ex.id==='sun') out.push(`Never look straight at the Sun, even for a moment: it can harm your eyes.`);
  out.push(`Try it: raise the temperature and watch the λₘₐₓ mark on the curve move left (shorter waves) and the glow turn whiter.`);
  return out; },
talk(p,r,ex){
  if(r.co){ const o={th:fmt(r.th),dl:fmt(r.dl,3),l2:fmt(r.l2,3),l:fmt(r.lam),E1:fmt(r.E1),E2:fmt(r.E2),K:fmt(r.K),p:sci(r.mom)};
    return [tx('c1',o),tx('c2',o),tx('c3'),tx('t4.'+ex.id),tx('c5',o)]; }
  const o={T:fmt(p.T),lm:flm(r.lm),reg:tx(r.reg),M:sci(r.M),A:fmt(p.A,5),P:sci(r.P),E:fmt(r.E,3)};
  return [tx('t1',o),tx('t2',o),tx('t3'),tx('t4.'+ex.id),tx('t5',o),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, ink=THEME.ink, id=ex.id, u=done?1:(t%5)/5;
  sky(c,W,H);
  if(r.co){
    // Compton scattering: X-ray photon in, scattered photon out at θ (longer λ), electron recoils
    if(id==='scan'){ c.fillStyle='#546e7a'; c.fillRect(0,470,W,70); c.fillStyle='#37474f'; rr(c,30,420,200,52,8); c.fill(); c.fillStyle='#8d6e63'; rr(c,70,392,90,32,6); c.fill(); }
    const ex0=300, ey=300, w1=26, w2=clamp(26*r.l2/r.lam,26,90), a=-r.th*RAD, ph=r.ph*RAD;
    const wave=(x0,y0,ang,len,wl,col,ph0)=>{ c.save(); c.translate(x0,y0); c.rotate(ang); c.strokeStyle=col; c.lineWidth=3; c.beginPath(); for(let s=0;s<=len;s+=2){ const y=10*Math.sin(2*Math.PI*(s/wl)-ph0); if(s) c.lineTo(s,y); else c.moveTo(s,y); } c.stroke(); c.restore(); };
    const ph0=done?0:t*6, inLen=done?220:clamp(u*2,0,1)*220, outLen=done?230:clamp(u*2-1,0,1)*230;
    wave(ex0-220,ey,0,inLen,w1,THEME.vel,ph0); label(c,tx('c.in')+' λ = '+fmt(r.lam)+' pm',ex0-120,ey-40,THEME.vel,14);
    if(outLen>2){ wave(ex0,ey,a,outLen,w2,THEME.force,ph0); }
    const ox=ex0+Math.cos(a)*240, oy=ey+Math.sin(a)*240;
    label(c,tx('c.out')+" λ′ = "+fmt(r.l2,3)+' pm',clamp(ox,90,560),clamp(oy-24,30,500),THEME.force,14);
    c.save(); c.setLineDash([6,6]); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(ex0,ey); c.lineTo(ex0+220,ey); c.stroke(); c.restore();
    if(r.th>2){ c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.arc(ex0,ey,46,a,0); c.stroke(); label(c,'θ = '+fmt(r.th)+'°',ex0+70,ey-24,ink,14); }
    const er=done||u>0.5?clamp((done?1:u*2-1),0,1)*120:0, exx=ex0+Math.cos(ph)*er, eyy=ey+Math.sin(ph)*er;
    if(r.K>0.5&&er>4) arrow(c,ex0,ey,exx+Math.cos(ph)*20,eyy+Math.sin(ph)*20,THEME.gold,null,4);
    c.fillStyle='#42a5f5'; c.beginPath(); c.arc(exx,eyy,13,0,7); c.fill(); c.fillStyle='#fff'; c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('e⁻',exx,eyy);
    label(c,tx('c.e')+' K = '+fmt(r.K)+' eV',clamp(ex0+60,90,560),clamp(ey+150,40,505),THEME.gold,14);
    // Δλ against θ
    const gx=640, gy=470, gw=270, gh=200, X=d=>gx+gw*d/180, Y=v=>gy-gh*v/(2*LC);
    c.fillStyle=THEME.panel; rr(c,gx-40,gy-gh-40,gw+66,gh+84,12); c.fill();
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh-8); c.lineTo(gx,gy); c.lineTo(gx+gw+8,gy); c.stroke();
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); for(let d=0;d<=180;d+=5){ const v=LC*(1-Math.cos(d*RAD)); if(d) c.lineTo(X(d),Y(v)); else c.moveTo(X(d),Y(v)); } c.stroke();
    c.fillStyle=THEME.force; c.beginPath(); c.arc(X(r.th),Y(r.dl),7,0,7); c.fill();
    label(c,'Δλ = '+fmt(r.dl,3)+' pm',gx+gw/2,gy-gh-20,THEME.force,14); label(c,'0°',gx,gy+16,THEME.muted,12); label(c,'180°',gx+gw,gy+16,THEME.muted,12); label(c,'θ',gx+gw/2,gy+18,ink,14);
    readout(c,['Δλ = (h ÷ mₑc)(1 − cos θ)','= 2.43 × (1 − cos '+fmt(r.th)+'°) = '+fmt(r.dl,3)+' pm','p = h ÷ λ = '+sci(r.mom)+' kg m/s'],W-380,12);
    return;
  }
  // the glowing object, coloured by its temperature
  const col=glow(p.T), pulse=done?1:0.85+0.15*Math.sin(t*3), gx0=200, gy0=320;
  if(id==='stove'){ c.fillStyle='#455a64'; c.fillRect(0,440,420,100); c.fillStyle='#263238'; rr(c,40,400,320,50,8); c.fill();
    c.strokeStyle=col; c.lineWidth=9; c.globalAlpha=pulse; c.beginPath(); for(let a=0;a<6*Math.PI;a+=0.15){ const rr2=10+a*5.3; const x=gx0+rr2*Math.cos(a), y=410+rr2*Math.sin(a)*0.22; if(a) c.lineTo(x,y); else c.moveTo(x,y); } c.stroke(); c.globalAlpha=1; }
  else if(id==='sun'){ c.fillStyle='#1b5e20'; c.fillRect(0,470,420,70); const g=c.createRadialGradient(gx0,gy0,20,gx0,gy0,150); g.addColorStop(0,col); g.addColorStop(0.6,col); g.addColorStop(1,'rgba(0,0,0,0)'); c.fillStyle=g; c.globalAlpha=pulse; c.beginPath(); c.arc(gx0,gy0,150,0,7); c.fill(); c.globalAlpha=1; }
  else if(id==='body'){ c.fillStyle='#80cbc4'; c.fillRect(0,470,420,70); c.fillStyle='#263238'; rr(c,60,170,280,300,14); c.fill();
    const g=c.createLinearGradient(0,200,0,450); g.addColorStop(0,'#ffeb3b'); g.addColorStop(0.5,'#ff5722'); g.addColorStop(1,'#7b1fa2'); c.save(); c.globalAlpha=0.5+0.5*clamp((p.T-280)/60,0,1); person(c,200,440,2.6,'#ff7043'); c.restore();
    c.fillStyle=g; c.globalAlpha=0.25; c.fillRect(70,180,260,280); c.globalAlpha=1; }
  else { c.fillStyle='#8d6e63'; c.fillRect(0,470,420,70); c.fillStyle='rgba(255,255,255,0.25)'; c.beginPath(); c.arc(gx0,280,90,0,7); c.fill(); c.fillStyle='#9e9e9e'; c.fillRect(gx0-34,360,68,60);
    c.strokeStyle=col; c.lineWidth=5; c.globalAlpha=pulse; c.beginPath(); for(let i=0;i<=40;i++){ const x=gx0-50+i*2.5, y=280+12*Math.sin(i*1.2); if(i) c.lineTo(x,y); else c.moveTo(x,y); } c.stroke(); c.globalAlpha=1; }
  // photons leaving: shorter wiggles for a hotter body
  if(!done){ const wl=clamp(Math.log10(r.lm*1e9)*14-20,8,60); for(let k=0;k<6;k++){ const s=((t*0.5+k/6)%1), ang=-0.9+k*0.36, x=gx0+Math.cos(ang)*(60+s*150), y=gy0-30+Math.sin(ang)*(60+s*150);
      c.save(); c.translate(x,y); c.rotate(ang); c.strokeStyle=col; c.globalAlpha=1-s; c.lineWidth=2.5; c.beginPath(); for(let q=0;q<=30;q+=2){ const yy=4*Math.sin(2*Math.PI*q/wl); if(q) c.lineTo(q,yy); else c.moveTo(q,yy); } c.stroke(); c.restore(); } c.globalAlpha=1; }
  label(c,'T = '+fmt(p.T)+' K',gx0,140,ink,16);
  // spectrum on a log-wavelength axis, 50 nm … 100 µm
  const gx=470, gy=470, gw=450, gh=250, L0=Math.log10(5e-8), L1=-4, X=l=>gx+gw*(Math.log10(l)-L0)/(L1-L0), pk=planck(r.lm,p.T), Y=v=>gy-gh*clamp(v,0,1.05);
  c.fillStyle=THEME.panel; rr(c,gx-24,gy-gh-44,gw+44,gh+90,12); c.fill();
  const vg=c.createLinearGradient(X(380e-9),0,X(750e-9),0); ['#8e24aa','#3949ab','#00acc1','#43a047','#fdd835','#fb8c00','#e53935'].forEach((cc,i)=>vg.addColorStop(i/6,cc));
  c.fillStyle=vg; c.globalAlpha=0.35; c.fillRect(X(380e-9),gy-gh,X(750e-9)-X(380e-9),gh); c.globalAlpha=1;
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh-8); c.lineTo(gx,gy); c.lineTo(gx+gw+8,gy); c.stroke();
  [1e-7,1e-6,1e-5,1e-4].forEach((l,i)=>{ label(c,['100 nm','1 µm','10 µm','100 µm'][i],clamp(X(l),gx+20,gx+gw-10),gy+16,THEME.muted,11); });
  const curve=(T2,sc,colr,lw,frac)=>{ const pk2=planck(B/T2,T2), n=120; c.strokeStyle=colr; c.lineWidth=lw; c.beginPath(); for(let i=0;i<=n*frac;i++){ const lg=L0+(L1-L0)*i/n, l=Math.pow(10,lg), v=planck(l,T2)/pk2*sc; if(i) c.lineTo(X(l),Y(v)); else c.moveTo(X(l),Y(v)); } c.stroke(); };
  curve(p.T*0.75,Math.pow(0.75,5),THEME.muted,1.5,1);
  curve(p.T,1,THEME.gold,3.5,done?1:clamp(u*1.6,0.05,1));
  c.save(); c.setLineDash([5,5]); c.strokeStyle=THEME.force; c.lineWidth=2; c.beginPath(); c.moveTo(X(r.lm),gy); c.lineTo(X(r.lm),gy-gh); c.stroke(); c.restore();
  label(c,'λₘₐₓ = '+flm(r.lm),clamp(X(r.lm),gx+60,gx+gw-60),gy-gh-22,THEME.force,15);
  label(c,'0.75 T',clamp(X(B/(0.75*p.T)),gx+30,gx+gw-30),Y(Math.pow(0.75,5))-14,THEME.muted,11);
  c.save(); c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; c.textBaseline='top'; c.fillText(tx('c.wl'),gx+gw/2,gy+28,gw); c.restore();
  readout(c,['λₘₐₓ = b ÷ T = '+flm(r.lm),'σT⁴ = '+sci(r.M)+' W/m²','P = σAT⁴ = '+sci(r.P)+' W'],W-330,12);
},
problems(p,r,ex){
  let cur;
  if(r.co) cur={from:true,q:tx('q1c',{l:fmt(r.lam),th:fmt(r.th)}),steps:['Δλ = (h ÷ mₑc)(1 − cos θ) = 2.43 pm × (1 − cos θ)',`Δλ = 2.43 × (1 − ${fmt(Math.cos(r.th*RAD),3)}) = ${fmt(r.dl,3)} pm`,`λ′ = λ + Δλ = ${fmt(r.lam)} + ${fmt(r.dl,3)}`],ans:`λ′ = ${fmt(r.l2,3)} pm`};
  else cur={from:true,q:tx('q1',{T:fmt(p.T),A:fmt(p.A,5)}),steps:[`λₘₐₓ = b ÷ T = 2.898 × 10⁻³ ÷ ${fmt(p.T)} = ${flm(r.lm)}`,`P = σAT⁴ = 5.67 × 10⁻⁸ × ${fmt(p.A,5)} × ${fmt(p.T)}⁴`],ans:`λₘₐₓ = ${flm(r.lm)}, P = ${sci(r.P)} W`};
  const l2=pick([290,414,500,580,725,966]);
  const q2={q:tx('q2',{l:l2}),steps:['T = b ÷ λₘₐₓ',`T = 2.898 × 10⁻³ ÷ (${l2} × 10⁻⁹)`],ans:`T ≈ ${fmt(Math.round(B/(l2*1e-9)/10)*10)} K`};
  const [a3,b3]=pick([[300,600],[400,800],[500,1000],[300,900],[1000,1500]]);
  const q3={q:tx('q3',{a:a3,b:b3}),steps:[tx('s3a'),`(${b3} ÷ ${a3})⁴ = ${fmt(b3/a3,3)}⁴`],ans:`× ${fmt(Math.pow(b3/a3,4),3)}`};
  const l4=pick([400,500,620,700]);
  const q4={q:tx('q4',{l:l4}),steps:['E = hc ÷ λ',`E = 1240 eV nm ÷ ${l4} nm`],ans:`E = ${fmt(1240/l4,3)} eV`};
  const l5=pick([10,20,50,71]), t5=pick([60,90,180]), d5=LC*(1-Math.cos(t5*RAD));
  const q5={q:tx('q5',{l:l5,th:t5}),steps:[`Δλ = 2.43 × (1 − cos ${t5}°) = ${fmt(d5,3)} pm`,`λ′ = ${l5} + ${fmt(d5,3)}`],ans:`λ′ = ${fmt(l5+d5,3)} pm`};
  const l6=pick([400,500,600,700]);
  const q6={q:tx('q6',{l:l6}),steps:['p = h ÷ λ',`p = 6.63 × 10⁻³⁴ ÷ (${l6} × 10⁻⁹)`],ans:`p = ${sci(6.63e-34/(l6*1e-9))} kg m/s`};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const take=v=>{ const n=nums.find(n=>n.kind!=='used'&&n.v===v); if(n) n.kind='used'; };
  const KW=x.KW||{}; let m;
  if(x.has(q,KW.co||[])) setP('md',CO,tx('und.co')); else if(x.has(q,KW.bbw||[])) setP('md',BB,tx('und.bb'));
  if((m=TK.exec(q))){ setP('T',+m[1].replace('−','-')); take(+m[1]); }
  else if((m=TC.exec(q))){ const v=+m[1].replace('−','-'); setP('T',v+273.15,'T = '+fmt(v)+' °C = '+fmt(v+273.15)+' K'); take(+m[1]); }
  if((m=PM.exec(q))){ setP('lam',+m[1]); take(+m[1]); }
  else if((m=NM.exec(q))){ const l=+m[1]; take(l); if(l<=0.2) setP('lam',l*1000,'λ = '+fmt(l*1000)+' pm'); else setP('T',B/(l*1e-9),tx('und.wien',{l:fmt(l)+' nm',T:fmt(B/(l*1e-9))})); }
  else if((m=UM.exec(q))){ const l=+m[1]; take(l); setP('T',B/(l*1e-6),tx('und.wien',{l:fmt(l)+' µm',T:fmt(B/(l*1e-6))})); }
  if((m=AR.exec(q))){ setP('A',+m[1]); take(+m[1]); }
  const as=x.byKind('angle'); if(as[0]) setP('th',as[0].v);
},
tests:[
  ["en","electric stove coil glowing red at 1000 K, black body with 0.02 m² area","stove",{"T":1000,"A":0.02}],
  ["en","Wien's law for the sun's surface at 5800 K: where is the peak?","sun",{"T":5800}],
  ["en","thermal camera in a hospital: skin at 310 K, 1.8 m², blackbody radiation","body",{"T":310,"A":1.8}],
  ["en","filament lamp at 2800 K, Stefan's law","bulb",{"T":2800}],
  ["en","airport baggage scanner: Compton scattering of 71 pm X-rays at 90°","scan",{"lam":71,"th":90,"md":"γ + e⁻ → γ′ + e⁻"}],
  ["en","black body spectrum peaking at 500 nm on the sun's surface","sun",{"T":5796}],
  ["es","ley de Wien: superficie del sol a 5800 K, cuerpo negro","sun",{"T":5800}],
  ["es","escáner de equipaje del aeropuerto: efecto Compton con rayos X de 50 pm a 120°","scan",{"lam":50,"th":120}],
  ["hi","कृष्णिका विकिरण: बिजली के चूल्हे की कुंडली 1000 K पर","stove",{"T":1000}],
  ["te","కృష్ణ వస్తువు వికిరణం: ఆసుపత్రి థర్మల్ కెమెరా, చర్మం 310 K","body",{"T":310}],
  ["ta","கரும்பொருள் கதிர்வீச்சு: மின் விளக்கு இழை 2800 K, ஸ்டீஃபன் விதி","bulb",{"T":2800}],
  ["kn","ಕಾಂಪ್ಟನ್ ಪರಿಣಾಮ: ವಿಮಾನ ನಿಲ್ದಾಣದ ಸಾಮಾನು ಸ್ಕ್ಯಾನರ್, 71 pm ಕ್ಷ-ಕಿರಣ 90°","scan",{"lam":71,"th":90}]
],
i18n:{
 en:{
  "name":"Blackbody Radiation: Wien's & Stefan's Laws, Photons, Compton Effect",
  "fsub":"peak wavelength λₘₐₓ = b ÷ T (b = 2.898 × 10⁻³ m K); power P = σAT⁴ (σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴); photon energy E = hc ÷ λ; Compton Δλ = (h ÷ mₑc)(1 − cos θ)",
  "idea":"Every hot object glows. A perfect absorber (a black body) gives a spectrum that depends only on its temperature: hotter means a peak at shorter wavelength (red → white → blue) and far more power, as T⁴. Planck explained the curve by light coming in packets, photons, each with energy hf.",
  "p.T":"temperature T","p.A":"surface area A","p.md":"view","p.lam":"X-ray wavelength λ","p.th":"scattering angle θ",
  "ex.stove":"🍳 Electric stove coil glowing red","ex.sun":"☀️ The Sun's surface","ex.body":"🏥 Thermal camera: a body at 37 °C","ex.bulb":"💡 Old filament lamp at home","ex.scan":"🧳 Airport X-ray scanner: Compton scattering",
  "v.lm":"peak wavelength λₘₐₓ","v.M":"power per m² σT⁴","v.P":"power radiated P","v.E":"photon energy at the peak","v.dl":"wavelength shift Δλ","v.l2":"scattered wavelength λ′","v.p":"photon momentum p = h ÷ λ","v.K":"electron recoil energy",
  "r.ir":"infrared","r.vis":"visible light","r.uv":"ultraviolet",
  "t1":"Wien's law: λₘₐₓ = b ÷ T = 2.898 × 10⁻³ ÷ {T} = {lm}, in the {reg}.",
  "t2":"Stefan's law: each square metre gives σT⁴ = {M} W, so {A} m² radiates P = {P} W (a real surface with emissivity e gives e times this).",
  "t3":"Ask: if the temperature doubles, what happens to the peak wavelength and the power? (λₘₐₓ halves; the power grows 2⁴ = 16 times.)",
  "t4.stove":"A stove coil at about 1000 K glows dull red, yet most of its radiation is invisible infrared that warms your hands. Hotter coils look orange, then yellow.",
  "t4.sun":"The Sun's surface (about 5800 K) peaks near 500 nm, in the middle of the visible band: our eyes evolved for sunlight. Stars cooler than the Sun look red, hotter ones blue-white.",
  "t4.body":"At 310 K your body peaks near 9 µm, far infrared. Thermal cameras see this glow, which is how fever screening and night search work.",
  "t4.bulb":"A filament lamp at 2800 K peaks in the infrared, so most of its power becomes heat, not light: that is why LEDs replaced it.",
  "t4.scan":"In an X-ray scanner some X-rays bounce off electrons in the bag and lose energy: Compton scattering. Back-scatter scanners and radiation shielding are designed using it.",
  "t5":"Photon idea: Planck said light energy comes in packets E = hf = hc ÷ λ. At this peak each photon carries {E} eV. Without photons, theory predicted endless ultraviolet power (the ultraviolet catastrophe).",
  "t6":"Photons also carry momentum p = h ÷ λ. X-rays that bounce off electrons come out with a longer wavelength (Compton scattering): choose the second view to see it.",
  "c1":"Compton shift: Δλ = (h ÷ mₑc)(1 − cos θ) = 2.43 pm × (1 − cos {th}°) = {dl} pm, so the X-rays come out at λ′ = {l} + {dl} = {l2} pm.",
  "c2":"Like a ball hitting a ball: the photon gives some energy and momentum to the electron. Its energy falls from {E1} eV to {E2} eV and the electron recoils with {K} eV.",
  "c3":"Ask: at which angle is the shift biggest, and why do we never notice it with visible light? (At 180°, Δλ = 4.85 pm, tiny next to 500 000 pm of visible light.)",
  "c5":"Momentum without mass: this photon has p = h ÷ λ = {p} kg m/s. Compton's 1923 experiment convinced physicists that light really behaves as particles.",
  "q1":"On the board: a black body at {T} K has a surface area of {A} m². Find its peak wavelength and the power it radiates.",
  "q1c":"On the board: an X-ray photon of wavelength {l} pm scatters off a free electron at {th}°. What is its new wavelength?",
  "q2":"A star's spectrum peaks at {l} nm. Estimate its surface temperature.",
  "q3":"A black plate is heated from {a} K to {b} K. By what factor does the power it radiates increase?",
  "q4":"What is the energy of one photon of light of wavelength {l} nm? (hc = 1240 eV nm)",
  "q5":"X-rays of wavelength {l} pm scatter off electrons at {th}°. What is the wavelength of the scattered X-rays? (h ÷ mₑc = 2.43 pm)",
  "q6":"What is the momentum of a photon of wavelength {l} nm? (h = 6.63 × 10⁻³⁴ J s)",
  "s3a":"Stefan's law: P = σAT⁴, so the power grows as T⁴",
  "und.co":"Compton scattering view","und.bb":"blackbody spectrum view","und.wien":"peak at {l} → T = {T} K",
  "c.wl":"wavelength λ (log scale)","c.in":"in","c.out":"out","c.e":"electron"
 },
 es:{
  "name":"Radiación de cuerpo negro: leyes de Wien y Stefan, fotones y efecto Compton",
  "fsub":"longitud de onda del pico λₘₐₓ = b ÷ T (b = 2.898 × 10⁻³ m K); potencia P = σAT⁴ (σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴); energía del fotón E = hc ÷ λ; Compton Δλ = (h ÷ mₑc)(1 − cos θ)",
  "idea":"Todo objeto caliente brilla. Un absorbente perfecto (cuerpo negro) da un espectro que solo depende de su temperatura: más caliente significa un pico a menor longitud de onda (rojo → blanco → azul) y mucha más potencia, como T⁴. Planck explicó la curva suponiendo que la luz llega en paquetes, los fotones, cada uno con energía hf.",
  "p.T":"temperatura T","p.A":"área de la superficie A","p.md":"vista","p.lam":"longitud de onda de los rayos X λ","p.th":"ángulo de dispersión θ",
  "ex.stove":"🍳 Resistencia de cocina al rojo","ex.sun":"☀️ La superficie del Sol","ex.body":"🏥 Cámara térmica: un cuerpo a 37 °C","ex.bulb":"💡 Bombilla de filamento en casa","ex.scan":"🧳 Escáner de rayos X del aeropuerto: efecto Compton",
  "v.lm":"longitud de onda del pico λₘₐₓ","v.M":"potencia por m² σT⁴","v.P":"potencia radiada P","v.E":"energía del fotón en el pico","v.dl":"desplazamiento Δλ","v.l2":"longitud de onda dispersada λ′","v.p":"momento del fotón p = h ÷ λ","v.K":"energía de retroceso del electrón",
  "r.ir":"infrarrojo","r.vis":"luz visible","r.uv":"ultravioleta",
  "t1":"Ley de Wien: λₘₐₓ = b ÷ T = 2.898 × 10⁻³ ÷ {T} = {lm}, en el {reg}.",
  "t2":"Ley de Stefan: cada metro cuadrado emite σT⁴ = {M} W, así que {A} m² radian P = {P} W (una superficie real con emisividad e da e veces esto).",
  "t3":"Pregunta: si la temperatura se duplica, ¿qué pasa con el pico y con la potencia? (λₘₐₓ se reduce a la mitad; la potencia crece 2⁴ = 16 veces.)",
  "t4.stove":"Una resistencia de cocina a unos 1000 K brilla rojo apagado, pero casi toda su radiación es infrarrojo invisible que te calienta las manos. Más caliente se ve naranja y luego amarilla.",
  "t4.sun":"La superficie del Sol (unos 5800 K) tiene su pico cerca de 500 nm, en medio de lo visible: nuestros ojos evolucionaron con la luz solar. Las estrellas más frías se ven rojas y las más calientes blanco-azuladas.",
  "t4.body":"A 310 K tu cuerpo tiene el pico cerca de 9 µm, infrarrojo lejano. Las cámaras térmicas ven ese brillo: así funcionan la detección de fiebre y la búsqueda nocturna.",
  "t4.bulb":"Una bombilla de filamento a 2800 K tiene el pico en el infrarrojo, así que casi toda su potencia se vuelve calor y no luz: por eso los LED la reemplazaron.",
  "t4.scan":"En un escáner de rayos X algunos rayos rebotan en electrones de la maleta y pierden energía: es el efecto Compton. Los escáneres de retrodispersión y los blindajes se diseñan con él.",
  "t5":"Idea de fotón: Planck propuso que la energía de la luz llega en paquetes E = hf = hc ÷ λ. En este pico cada fotón lleva {E} eV. Sin fotones, la teoría predecía una potencia ultravioleta infinita (la catástrofe ultravioleta).",
  "t6":"Los fotones también tienen momento p = h ÷ λ. Los rayos X que rebotan en electrones salen con mayor longitud de onda (efecto Compton): elige la segunda vista para verlo.",
  "c1":"Desplazamiento Compton: Δλ = (h ÷ mₑc)(1 − cos θ) = 2.43 pm × (1 − cos {th}°) = {dl} pm, así que los rayos X salen con λ′ = {l} + {dl} = {l2} pm.",
  "c2":"Como una bola que choca con otra: el fotón cede energía y momento al electrón. Su energía baja de {E1} eV a {E2} eV y el electrón retrocede con {K} eV.",
  "c3":"Pregunta: ¿con qué ángulo es mayor el desplazamiento y por qué no lo notamos con luz visible? (A 180°, Δλ = 4.85 pm, diminuto frente a los 500 000 pm de la luz visible.)",
  "c5":"Momento sin masa: este fotón tiene p = h ÷ λ = {p} kg m/s. El experimento de Compton de 1923 convenció a los físicos de que la luz se comporta de verdad como partículas.",
  "q1":"En la pizarra: un cuerpo negro a {T} K tiene un área de {A} m². Halla la longitud de onda del pico y la potencia que radia.",
  "q1c":"En la pizarra: un fotón de rayos X de {l} pm se dispersa en un electrón libre a {th}°. ¿Cuál es su nueva longitud de onda?",
  "q2":"El espectro de una estrella tiene su pico en {l} nm. Estima la temperatura de su superficie.",
  "q3":"Una placa negra se calienta de {a} K a {b} K. ¿Por qué factor aumenta la potencia que radia?",
  "q4":"¿Cuál es la energía de un fotón de luz de {l} nm? (hc = 1240 eV nm)",
  "q5":"Rayos X de {l} pm se dispersan en electrones a {th}°. ¿Cuál es la longitud de onda de los rayos dispersados? (h ÷ mₑc = 2.43 pm)",
  "q6":"¿Cuál es el momento de un fotón de {l} nm? (h = 6.63 × 10⁻³⁴ J s)",
  "s3a":"Ley de Stefan: P = σAT⁴, así que la potencia crece como T⁴",
  "und.co":"vista del efecto Compton","und.bb":"vista del espectro de cuerpo negro","und.wien":"pico en {l} → T = {T} K",
  "c.wl":"longitud de onda λ (escala log)","c.in":"entra","c.out":"sale","c.e":"electrón"
 },
 hi:{
  "name":"कृष्णिका विकिरण: वीन और स्टेफ़ान के नियम, फोटॉन, कॉम्पटन प्रभाव",
  "fsub":"शिखर तरंगदैर्घ्य λₘₐₓ = b ÷ T (b = 2.898 × 10⁻³ m K); शक्ति P = σAT⁴ (σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴); फोटॉन ऊर्जा E = hc ÷ λ; कॉम्पटन Δλ = (h ÷ mₑc)(1 − cos θ)",
  "idea":"हर गर्म वस्तु चमकती है। आदर्श अवशोषक (कृष्णिका) का स्पेक्ट्रम केवल उसके ताप पर निर्भर करता है: अधिक गर्म होने पर शिखर छोटी तरंगदैर्घ्य पर (लाल → सफ़ेद → नीला) और शक्ति बहुत अधिक, T⁴ के अनुसार। प्लांक ने वक्र समझाया: प्रकाश पैकेटों (फोटॉनों) में आता है, हर एक की ऊर्जा hf।",
  "p.T":"ताप T","p.A":"पृष्ठ क्षेत्रफल A","p.md":"दृश्य","p.lam":"एक्स-किरण तरंगदैर्घ्य λ","p.th":"प्रकीर्णन कोण θ",
  "ex.stove":"🍳 लाल चमकती बिजली के चूल्हे की कुंडली","ex.sun":"☀️ सूर्य की सतह","ex.body":"🏥 थर्मल कैमरा: 37 °C पर शरीर","ex.bulb":"💡 घर का पुराना तंतु बल्ब","ex.scan":"🧳 हवाई अड्डे का एक्स-किरण स्कैनर: कॉम्पटन प्रकीर्णन",
  "v.lm":"शिखर तरंगदैर्घ्य λₘₐₓ","v.M":"प्रति m² शक्ति σT⁴","v.P":"विकिरित शक्ति P","v.E":"शिखर पर फोटॉन ऊर्जा","v.dl":"तरंगदैर्घ्य विस्थापन Δλ","v.l2":"प्रकीर्णित तरंगदैर्घ्य λ′","v.p":"फोटॉन संवेग p = h ÷ λ","v.K":"इलेक्ट्रॉन की प्रतिक्षेप ऊर्जा",
  "r.ir":"अवरक्त","r.vis":"दृश्य प्रकाश","r.uv":"पराबैंगनी",
  "t1":"वीन का नियम: λₘₐₓ = b ÷ T = 2.898 × 10⁻³ ÷ {T} = {lm}, यानी {reg} में।",
  "t2":"स्टेफ़ान का नियम: हर वर्ग मीटर σT⁴ = {M} W देता है, अतः {A} m² से P = {P} W विकिरित होता है (उत्सर्जकता e वाली वास्तविक सतह इसका e गुना देती है)।",
  "t3":"पूछिए: ताप दोगुना होने पर शिखर तरंगदैर्घ्य और शक्ति का क्या होगा? (λₘₐₓ आधी; शक्ति 2⁴ = 16 गुना।)",
  "t4.stove":"लगभग 1000 K पर चूल्हे की कुंडली हल्की लाल चमकती है, पर उसका अधिकतर विकिरण अदृश्य अवरक्त है जो हाथों को गर्म करता है। और गर्म होने पर वह नारंगी, फिर पीली दिखती है।",
  "t4.sun":"सूर्य की सतह (लगभग 5800 K) का शिखर 500 nm के पास, दृश्य पट्टी के बीच में है: हमारी आँखें धूप के अनुसार विकसित हुईं। सूर्य से ठंडे तारे लाल और गर्म तारे नीले-सफ़ेद दिखते हैं।",
  "t4.body":"310 K पर शरीर का शिखर लगभग 9 µm पर, सुदूर अवरक्त में है। थर्मल कैमरे यही चमक देखते हैं: बुखार की जाँच और रात में खोज ऐसे ही होती है।",
  "t4.bulb":"2800 K का तंतु बल्ब अवरक्त में शिखर देता है, इसलिए उसकी अधिकतर शक्ति प्रकाश नहीं, ऊष्मा बनती है: इसी कारण LED ने उसकी जगह ली।",
  "t4.scan":"एक्स-किरण स्कैनर में कुछ किरणें सामान के इलेक्ट्रॉनों से टकराकर ऊर्जा खोती हैं: यही कॉम्पटन प्रकीर्णन है। पश्च-प्रकीर्णन स्कैनर और विकिरण-रक्षक इसी से बनाए जाते हैं।",
  "t5":"फोटॉन का विचार: प्लांक ने कहा कि प्रकाश ऊर्जा पैकेटों में आती है, E = hf = hc ÷ λ। इस शिखर पर हर फोटॉन {E} eV ले जाता है। फोटॉन के बिना सिद्धांत अनंत पराबैंगनी शक्ति बताता था (पराबैंगनी विपदा)।",
  "t6":"फोटॉन संवेग भी रखते हैं, p = h ÷ λ। इलेक्ट्रॉनों से टकराकर लौटी एक्स-किरणों की तरंगदैर्घ्य बढ़ जाती है (कॉम्पटन प्रकीर्णन): देखने के लिए दूसरा दृश्य चुनें।",
  "c1":"कॉम्पटन विस्थापन: Δλ = (h ÷ mₑc)(1 − cos θ) = 2.43 pm × (1 − cos {th}°) = {dl} pm, अतः किरणें λ′ = {l} + {dl} = {l2} pm के साथ निकलती हैं।",
  "c2":"जैसे एक गेंद दूसरी से टकराए: फोटॉन कुछ ऊर्जा और संवेग इलेक्ट्रॉन को देता है। उसकी ऊर्जा {E1} eV से घटकर {E2} eV होती है और इलेक्ट्रॉन {K} eV से पीछे हटता है।",
  "c3":"पूछिए: किस कोण पर विस्थापन सबसे अधिक है, और दृश्य प्रकाश में यह क्यों नहीं दिखता? (180° पर Δλ = 4.85 pm, जो दृश्य प्रकाश के 500 000 pm के आगे नगण्य है।)",
  "c5":"द्रव्यमान बिना संवेग: इस फोटॉन का p = h ÷ λ = {p} kg m/s है। 1923 के कॉम्पटन प्रयोग ने वैज्ञानिकों को मनाया कि प्रकाश सचमुच कणों जैसा व्यवहार करता है।",
  "q1":"बोर्ड पर: {T} K पर एक कृष्णिका का पृष्ठ क्षेत्रफल {A} m² है। उसकी शिखर तरंगदैर्घ्य और विकिरित शक्ति ज्ञात कीजिए।",
  "q1c":"बोर्ड पर: {l} pm तरंगदैर्घ्य का एक्स-किरण फोटॉन एक मुक्त इलेक्ट्रॉन से {th}° पर प्रकीर्णित होता है। उसकी नई तरंगदैर्घ्य क्या है?",
  "q2":"एक तारे का स्पेक्ट्रम {l} nm पर शिखर देता है। उसकी सतह का ताप आँकिए।",
  "q3":"एक काली प्लेट को {a} K से {b} K तक गर्म किया जाता है। उसकी विकिरित शक्ति कितने गुना बढ़ती है?",
  "q4":"{l} nm तरंगदैर्घ्य वाले प्रकाश के एक फोटॉन की ऊर्जा कितनी है? (hc = 1240 eV nm)",
  "q5":"{l} pm की एक्स-किरणें इलेक्ट्रॉनों से {th}° पर प्रकीर्णित होती हैं। प्रकीर्णित किरणों की तरंगदैर्घ्य क्या है? (h ÷ mₑc = 2.43 pm)",
  "q6":"{l} nm तरंगदैर्घ्य वाले फोटॉन का संवेग कितना है? (h = 6.63 × 10⁻³⁴ J s)",
  "s3a":"स्टेफ़ान का नियम: P = σAT⁴, अतः शक्ति T⁴ के अनुसार बढ़ती है",
  "und.co":"कॉम्पटन प्रकीर्णन दृश्य","und.bb":"कृष्णिका स्पेक्ट्रम दृश्य","und.wien":"शिखर {l} पर → T = {T} K",
  "c.wl":"तरंगदैर्घ्य λ (लघुगणकीय पैमाना)","c.in":"आपतित","c.out":"प्रकीर्णित","c.e":"इलेक्ट्रॉन"
 },
 te:{
  "name":"కృష్ణ వస్తువు వికిరణం: వీన్, స్టెఫాన్ నియమాలు, ఫోటాన్లు, కాంప్టన్ ప్రభావం",
  "fsub":"శిఖర తరంగదైర్ఘ్యం λₘₐₓ = b ÷ T (b = 2.898 × 10⁻³ m K); సామర్థ్యం P = σAT⁴ (σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴); ఫోటాన్ శక్తి E = hc ÷ λ; కాంప్టన్ Δλ = (h ÷ mₑc)(1 − cos θ)",
  "idea":"ప్రతి వేడి వస్తువు ప్రకాశిస్తుంది. పరిపూర్ణ శోషకం (కృష్ణ వస్తువు) ఇచ్చే వర్ణపటం దాని ఉష్ణోగ్రతపైనే ఆధారపడుతుంది: ఎక్కువ వేడి అంటే తక్కువ తరంగదైర్ఘ్యం వద్ద శిఖరం (ఎరుపు → తెలుపు → నీలం), T⁴ ప్రకారం చాలా ఎక్కువ సామర్థ్యం. కాంతి ఫోటాన్లనే ప్యాకెట్లలో వస్తుందని, ఒక్కోదాని శక్తి hf అని ప్లాంక్ వక్రాన్ని వివరించాడు.",
  "p.T":"ఉష్ణోగ్రత T","p.A":"ఉపరితల వైశాల్యం A","p.md":"దృశ్యం","p.lam":"X-కిరణ తరంగదైర్ఘ్యం λ","p.th":"పరిక్షేపణ కోణం θ",
  "ex.stove":"🍳 ఎర్రగా మెరిసే విద్యుత్ పొయ్యి చుట్ట","ex.sun":"☀️ సూర్యుని ఉపరితలం","ex.body":"🏥 థర్మల్ కెమెరా: 37 °C వద్ద శరీరం","ex.bulb":"💡 ఇంట్లో పాత ఫిలమెంట్ బల్బు","ex.scan":"🧳 విమానాశ్రయ X-కిరణ స్కానర్: కాంప్టన్ పరిక్షేపణ",
  "v.lm":"శిఖర తరంగదైర్ఘ్యం λₘₐₓ","v.M":"ప్రతి m² కి సామర్థ్యం σT⁴","v.P":"వికిరణ సామర్థ్యం P","v.E":"శిఖరం వద్ద ఫోటాన్ శక్తి","v.dl":"తరంగదైర్ఘ్య మార్పు Δλ","v.l2":"పరిక్షేపిత తరంగదైర్ఘ్యం λ′","v.p":"ఫోటాన్ ద్రవ్యవేగం p = h ÷ λ","v.K":"ఎలక్ట్రాన్ వెనుకకు తగ్గే శక్తి",
  "r.ir":"పరారుణ","r.vis":"దృశ్య కాంతి","r.uv":"అతినీలలోహిత",
  "t1":"వీన్ నియమం: λₘₐₓ = b ÷ T = 2.898 × 10⁻³ ÷ {T} = {lm}, అంటే {reg} ప్రాంతంలో.",
  "t2":"స్టెఫాన్ నియమం: ప్రతి చదరపు మీటరు σT⁴ = {M} W ఇస్తుంది, కాబట్టి {A} m² నుంచి P = {P} W వికిరణం (ఉద్గారత e ఉన్న నిజ ఉపరితలం దీనికి e రెట్లు ఇస్తుంది).",
  "t3":"అడగండి: ఉష్ణోగ్రత రెట్టింపైతే శిఖర తరంగదైర్ఘ్యానికి, సామర్థ్యానికి ఏమవుతుంది? (λₘₐₓ సగం; సామర్థ్యం 2⁴ = 16 రెట్లు.)",
  "t4.stove":"సుమారు 1000 K వద్ద పొయ్యి చుట్ట మసక ఎరుపుగా మెరుస్తుంది, కానీ దాని వికిరణంలో ఎక్కువ భాగం చేతులను వేడి చేసే కనిపించని పరారుణం. ఇంకా వేడెక్కితే నారింజ, తర్వాత పసుపు రంగులో కనిపిస్తుంది.",
  "t4.sun":"సూర్యుని ఉపరితలం (సుమారు 5800 K) శిఖరం 500 nm దగ్గర, దృశ్య పట్టీ మధ్యలో ఉంది: మన కళ్లు సూర్యకాంతికి తగ్గట్టు పరిణామం చెందాయి. సూర్యుడికంటే చల్లని నక్షత్రాలు ఎర్రగా, వేడివి నీలి-తెలుపుగా కనిపిస్తాయి.",
  "t4.body":"310 K వద్ద శరీర శిఖరం సుమారు 9 µm, దూర పరారుణంలో ఉంటుంది. థర్మల్ కెమెరాలు ఈ కాంతినే చూస్తాయి: జ్వర పరీక్ష, రాత్రి వెతుకులాట ఇలాగే జరుగుతాయి.",
  "t4.bulb":"2800 K ఫిలమెంట్ బల్బు శిఖరం పరారుణంలో ఉంటుంది, కాబట్టి దాని సామర్థ్యంలో ఎక్కువ భాగం కాంతి కాక వేడిగా మారుతుంది: అందుకే LED లు దాని స్థానంలోకి వచ్చాయి.",
  "t4.scan":"X-కిరణ స్కానర్‌లో కొన్ని కిరణాలు సంచిలోని ఎలక్ట్రాన్లను ఢీకొని శక్తి కోల్పోతాయి: ఇదే కాంప్టన్ పరిక్షేపణ. వెనుక-పరిక్షేపణ స్కానర్లు, వికిరణ రక్షణ కవచాలు దీని ఆధారంగా రూపొందుతాయి.",
  "t5":"ఫోటాన్ భావన: కాంతి శక్తి E = hf = hc ÷ λ ప్యాకెట్లుగా వస్తుందని ప్లాంక్ చెప్పాడు. ఈ శిఖరం వద్ద ప్రతి ఫోటాన్ {E} eV మోస్తుంది. ఫోటాన్లు లేకుంటే సిద్ధాంతం అనంత అతినీలలోహిత సామర్థ్యాన్ని చెప్పేది (అతినీలలోహిత విపత్తు).",
  "t6":"ఫోటాన్లకు ద్రవ్యవేగం కూడా ఉంటుంది, p = h ÷ λ. ఎలక్ట్రాన్లను ఢీకొన్న X-కిరణాలు ఎక్కువ తరంగదైర్ఘ్యంతో బయటకు వస్తాయి (కాంప్టన్ పరిక్షేపణ): చూడటానికి రెండవ దృశ్యం ఎంచుకోండి.",
  "c1":"కాంప్టన్ మార్పు: Δλ = (h ÷ mₑc)(1 − cos θ) = 2.43 pm × (1 − cos {th}°) = {dl} pm, కాబట్టి కిరణాలు λ′ = {l} + {dl} = {l2} pm తో బయటకు వస్తాయి.",
  "c2":"ఒక బంతి మరో బంతిని ఢీకొన్నట్లు: ఫోటాన్ కొంత శక్తిని, ద్రవ్యవేగాన్ని ఎలక్ట్రాన్‌కు ఇస్తుంది. దాని శక్తి {E1} eV నుంచి {E2} eV కి తగ్గుతుంది, ఎలక్ట్రాన్ {K} eV తో వెనక్కి కదులుతుంది.",
  "c3":"అడగండి: ఏ కోణం వద్ద మార్పు అత్యధికం, దృశ్య కాంతిలో ఇది ఎందుకు కనిపించదు? (180° వద్ద Δλ = 4.85 pm, దృశ్య కాంతి 500 000 pm ముందు చాలా చిన్నది.)",
  "c5":"ద్రవ్యరాశి లేని ద్రవ్యవేగం: ఈ ఫోటాన్ p = h ÷ λ = {p} kg m/s. 1923 కాంప్టన్ ప్రయోగం కాంతి నిజంగా కణాలలా ప్రవర్తిస్తుందని శాస్త్రవేత్తలను ఒప్పించింది.",
  "q1":"బోర్డుపై: {T} K వద్ద ఉన్న కృష్ణ వస్తువు ఉపరితల వైశాల్యం {A} m². దాని శిఖర తరంగదైర్ఘ్యాన్ని, వికిరణ సామర్థ్యాన్ని కనుగొనండి.",
  "q1c":"బోర్డుపై: {l} pm తరంగదైర్ఘ్యం గల X-కిరణ ఫోటాన్ స్వేచ్ఛా ఎలక్ట్రాన్ నుంచి {th}° వద్ద పరిక్షేపణ చెందుతుంది. దాని కొత్త తరంగదైర్ఘ్యం ఎంత?",
  "q2":"ఒక నక్షత్ర వర్ణపటం {l} nm వద్ద శిఖరం చూపుతుంది. దాని ఉపరితల ఉష్ణోగ్రతను అంచనా వేయండి.",
  "q3":"ఒక నల్లని పలకను {a} K నుంచి {b} K కి వేడి చేశారు. దాని వికిరణ సామర్థ్యం ఎన్ని రెట్లు పెరుగుతుంది?",
  "q4":"{l} nm తరంగదైర్ఘ్యం గల కాంతి ఒక ఫోటాన్ శక్తి ఎంత? (hc = 1240 eV nm)",
  "q5":"{l} pm X-కిరణాలు ఎలక్ట్రాన్ల నుంచి {th}° వద్ద పరిక్షేపణ చెందుతాయి. పరిక్షేపిత కిరణాల తరంగదైర్ఘ్యం ఎంత? (h ÷ mₑc = 2.43 pm)",
  "q6":"{l} nm తరంగదైర్ఘ్యం గల ఫోటాన్ ద్రవ్యవేగం ఎంత? (h = 6.63 × 10⁻³⁴ J s)",
  "s3a":"స్టెఫాన్ నియమం: P = σAT⁴, కాబట్టి సామర్థ్యం T⁴ ప్రకారం పెరుగుతుంది",
  "und.co":"కాంప్టన్ పరిక్షేపణ దృశ్యం","und.bb":"కృష్ణ వస్తువు వర్ణపట దృశ్యం","und.wien":"శిఖరం {l} వద్ద → T = {T} K",
  "c.wl":"తరంగదైర్ఘ్యం λ (సంవర్గమాన స్కేలు)","c.in":"పతన","c.out":"పరిక్షేపిత","c.e":"ఎలక్ట్రాన్"
 },
 ta:{
  "name":"கரும்பொருள் கதிர்வீச்சு: வீன், ஸ்டீஃபன் விதிகள், ஃபோட்டான்கள், காம்ப்டன் விளைவு",
  "fsub":"உச்ச அலைநீளம் λₘₐₓ = b ÷ T (b = 2.898 × 10⁻³ m K); திறன் P = σAT⁴ (σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴); ஃபோட்டான் ஆற்றல் E = hc ÷ λ; காம்ப்டன் Δλ = (h ÷ mₑc)(1 − cos θ)",
  "idea":"ஒவ்வொரு சூடான பொருளும் ஒளிர்கிறது. முழுமையான உட்கவரி (கரும்பொருள்) தரும் நிறமாலை அதன் வெப்பநிலையை மட்டுமே சார்ந்தது: அதிக வெப்பம் என்றால் குறைந்த அலைநீளத்தில் உச்சம் (சிவப்பு → வெள்ளை → நீலம்), T⁴ படி மிக அதிகத் திறன். ஒளி ஃபோட்டான்கள் எனும் பொதிகளாக, ஒவ்வொன்றும் hf ஆற்றலுடன் வருகிறது என பிளாங்க் வளைவை விளக்கினார்.",
  "p.T":"வெப்பநிலை T","p.A":"புறப்பரப்பு A","p.md":"காட்சி","p.lam":"X-கதிர் அலைநீளம் λ","p.th":"சிதறல் கோணம் θ",
  "ex.stove":"🍳 சிவப்பாக ஒளிரும் மின் அடுப்புச் சுருள்","ex.sun":"☀️ சூரியனின் மேற்பரப்பு","ex.body":"🏥 வெப்பக் கேமரா: 37 °C இல் உடல்","ex.bulb":"💡 வீட்டின் பழைய இழை விளக்கு","ex.scan":"🧳 விமான நிலைய X-கதிர் வருடி: காம்ப்டன் சிதறல்",
  "v.lm":"உச்ச அலைநீளம் λₘₐₓ","v.M":"ஒரு m² க்குத் திறன் σT⁴","v.P":"கதிர்வீசும் திறன் P","v.E":"உச்சத்தில் ஃபோட்டான் ஆற்றல்","v.dl":"அலைநீள மாற்றம் Δλ","v.l2":"சிதறிய அலைநீளம் λ′","v.p":"ஃபோட்டான் உந்தம் p = h ÷ λ","v.K":"எலக்ட்ரான் பின்னதிர்வு ஆற்றல்",
  "r.ir":"அகச்சிவப்பு","r.vis":"கண்ணுறு ஒளி","r.uv":"புற ஊதா",
  "t1":"வீன் விதி: λₘₐₓ = b ÷ T = 2.898 × 10⁻³ ÷ {T} = {lm}, அதாவது {reg} பகுதியில்.",
  "t2":"ஸ்டீஃபன் விதி: ஒவ்வொரு சதுர மீட்டரும் σT⁴ = {M} W தருகிறது; எனவே {A} m² இலிருந்து P = {P} W கதிர்வீசப்படுகிறது (உமிழ்திறன் e உள்ள உண்மைப் பரப்பு இதன் e மடங்கு தரும்).",
  "t3":"கேளுங்கள்: வெப்பநிலை இரட்டிப்பானால் உச்ச அலைநீளத்துக்கும் திறனுக்கும் என்ன ஆகும்? (λₘₐₓ பாதி; திறன் 2⁴ = 16 மடங்கு.)",
  "t4.stove":"ஏறக்குறைய 1000 K இல் அடுப்புச் சுருள் மங்கிய சிவப்பாக ஒளிர்கிறது; ஆனால் அதன் கதிர்வீச்சில் பெரும்பகுதி கைகளைச் சூடாக்கும் கண்ணுக்குத் தெரியாத அகச்சிவப்பு. மேலும் சூடானால் ஆரஞ்சு, பின் மஞ்சளாகத் தெரியும்.",
  "t4.sun":"சூரியனின் மேற்பரப்பு (ஏறக்குறைய 5800 K) உச்சம் 500 nm அருகே, கண்ணுறு பட்டையின் நடுவில்: நம் கண்கள் சூரிய ஒளிக்கேற்ப வளர்ந்தன. சூரியனைவிடக் குளிர்ந்த விண்மீன்கள் சிவப்பாகவும், சூடானவை நீல-வெள்ளையாகவும் தெரியும்.",
  "t4.body":"310 K இல் உடலின் உச்சம் ஏறக்குறைய 9 µm, தொலை அகச்சிவப்பில். வெப்பக் கேமராக்கள் இந்த ஒளியைப் பார்க்கின்றன: காய்ச்சல் சோதனையும் இரவுத் தேடலும் இப்படித்தான் நடக்கின்றன.",
  "t4.bulb":"2800 K இழை விளக்கின் உச்சம் அகச்சிவப்பில்; எனவே அதன் திறனில் பெரும்பகுதி ஒளியாக அல்ல, வெப்பமாக மாறுகிறது: அதனால்தான் LED அதன் இடத்தைப் பிடித்தது.",
  "t4.scan":"X-கதிர் வருடியில் சில கதிர்கள் பையிலுள்ள எலக்ட்ரான்களில் மோதி ஆற்றலை இழக்கின்றன: இதுவே காம்ப்டன் சிதறல். பின்சிதறல் வருடிகளும் கதிர்வீச்சுக் கவசங்களும் இதை வைத்து வடிவமைக்கப்படுகின்றன.",
  "t5":"ஃபோட்டான் கருத்து: ஒளி ஆற்றல் E = hf = hc ÷ λ பொதிகளாக வருகிறது என பிளாங்க் கூறினார். இந்த உச்சத்தில் ஒவ்வொரு ஃபோட்டானும் {E} eV கொண்டுள்ளது. ஃபோட்டான் இல்லையெனில் கோட்பாடு முடிவற்ற புற ஊதாத் திறனைக் கணித்தது (புற ஊதாப் பேரழிவு).",
  "t6":"ஃபோட்டான்களுக்கு உந்தமும் உண்டு, p = h ÷ λ. எலக்ட்ரான்களில் மோதிய X-கதிர்கள் அதிக அலைநீளத்துடன் வெளிவருகின்றன (காம்ப்டன் சிதறல்): காண இரண்டாம் காட்சியைத் தேர்ந்தெடுக்கவும்.",
  "c1":"காம்ப்டன் மாற்றம்: Δλ = (h ÷ mₑc)(1 − cos θ) = 2.43 pm × (1 − cos {th}°) = {dl} pm; எனவே கதிர்கள் λ′ = {l} + {dl} = {l2} pm உடன் வெளிவருகின்றன.",
  "c2":"ஒரு பந்து மற்றொன்றில் மோதுவது போல: ஃபோட்டான் சிறிது ஆற்றலையும் உந்தத்தையும் எலக்ட்ரானுக்குத் தருகிறது. அதன் ஆற்றல் {E1} eV இலிருந்து {E2} eV ஆகக் குறைகிறது; எலக்ட்ரான் {K} eV உடன் பின்னதிர்கிறது.",
  "c3":"கேளுங்கள்: எந்தக் கோணத்தில் மாற்றம் மிக அதிகம், கண்ணுறு ஒளியில் இதை ஏன் உணர்வதில்லை? (180° இல் Δλ = 4.85 pm; கண்ணுறு ஒளியின் 500 000 pm உடன் ஒப்பிட மிகச் சிறியது.)",
  "c5":"நிறையில்லா உந்தம்: இந்த ஃபோட்டானுக்கு p = h ÷ λ = {p} kg m/s. 1923 காம்ப்டன் சோதனை ஒளி உண்மையில் துகள்களாகச் செயல்படுகிறது என இயற்பியலாளர்களை நம்ப வைத்தது.",
  "q1":"பலகையில்: {T} K இல் உள்ள கரும்பொருளின் புறப்பரப்பு {A} m². அதன் உச்ச அலைநீளத்தையும் கதிர்வீசும் திறனையும் காண்க.",
  "q1c":"பலகையில்: {l} pm அலைநீள X-கதிர் ஃபோட்டான் ஒரு கட்டற்ற எலக்ட்ரானில் {th}° இல் சிதறுகிறது. அதன் புதிய அலைநீளம் என்ன?",
  "q2":"ஒரு விண்மீனின் நிறமாலை {l} nm இல் உச்சம் காட்டுகிறது. அதன் மேற்பரப்பு வெப்பநிலையை மதிப்பிடுக.",
  "q3":"ஒரு கருந்தட்டு {a} K இலிருந்து {b} K வரை சூடாக்கப்படுகிறது. அது கதிர்வீசும் திறன் எத்தனை மடங்கு கூடும்?",
  "q4":"{l} nm அலைநீள ஒளியின் ஒரு ஃபோட்டானின் ஆற்றல் என்ன? (hc = 1240 eV nm)",
  "q5":"{l} pm X-கதிர்கள் எலக்ட்ரான்களில் {th}° இல் சிதறுகின்றன. சிதறிய கதிர்களின் அலைநீளம் என்ன? (h ÷ mₑc = 2.43 pm)",
  "q6":"{l} nm அலைநீள ஃபோட்டானின் உந்தம் என்ன? (h = 6.63 × 10⁻³⁴ J s)",
  "s3a":"ஸ்டீஃபன் விதி: P = σAT⁴; எனவே திறன் T⁴ படி கூடுகிறது",
  "und.co":"காம்ப்டன் சிதறல் காட்சி","und.bb":"கரும்பொருள் நிறமாலைக் காட்சி","und.wien":"உச்சம் {l} இல் → T = {T} K",
  "c.wl":"அலைநீளம் λ (மடக்கை அளவு)","c.in":"படுகதிர்","c.out":"சிதறியது","c.e":"எலக்ட்ரான்"
 },
 kn:{
  "name":"ಕಪ್ಪು ಕಾಯ ವಿಕಿರಣ: ವೀನ್ ಮತ್ತು ಸ್ಟೆಫಾನ್ ನಿಯಮಗಳು, ಫೋಟಾನ್‌ಗಳು, ಕಾಂಪ್ಟನ್ ಪರಿಣಾಮ",
  "fsub":"ಗರಿಷ್ಠ ತರಂಗಾಂತರ λₘₐₓ = b ÷ T (b = 2.898 × 10⁻³ m K); ಸಾಮರ್ಥ್ಯ P = σAT⁴ (σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴); ಫೋಟಾನ್ ಶಕ್ತಿ E = hc ÷ λ; ಕಾಂಪ್ಟನ್ Δλ = (h ÷ mₑc)(1 − cos θ)",
  "idea":"ಪ್ರತಿಯೊಂದು ಬಿಸಿ ವಸ್ತುವೂ ಹೊಳೆಯುತ್ತದೆ. ಪರಿಪೂರ್ಣ ಹೀರಿಕೆಕಾರಕ (ಕಪ್ಪು ಕಾಯ) ನೀಡುವ ರೋಹಿತ ಅದರ ತಾಪವನ್ನು ಮಾತ್ರ ಅವಲಂಬಿಸುತ್ತದೆ: ಹೆಚ್ಚು ಬಿಸಿ ಎಂದರೆ ಚಿಕ್ಕ ತರಂಗಾಂತರದಲ್ಲಿ ಗರಿಷ್ಠ (ಕೆಂಪು → ಬಿಳಿ → ನೀಲಿ) ಮತ್ತು T⁴ ಪ್ರಕಾರ ಬಹಳ ಹೆಚ್ಚು ಸಾಮರ್ಥ್ಯ. ಬೆಳಕು ಫೋಟಾನ್‌ಗಳೆಂಬ ಪೊಟ್ಟಣಗಳಲ್ಲಿ, ಪ್ರತಿಯೊಂದೂ hf ಶಕ್ತಿಯೊಂದಿಗೆ ಬರುತ್ತದೆ ಎಂದು ಪ್ಲಾಂಕ್ ವಕ್ರವನ್ನು ವಿವರಿಸಿದರು.",
  "p.T":"ತಾಪ T","p.A":"ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ A","p.md":"ನೋಟ","p.lam":"X-ಕಿರಣ ತರಂಗಾಂತರ λ","p.th":"ಚದುರುವಿಕೆ ಕೋನ θ",
  "ex.stove":"🍳 ಕೆಂಪಾಗಿ ಹೊಳೆಯುವ ವಿದ್ಯುತ್ ಒಲೆ ಸುರುಳಿ","ex.sun":"☀️ ಸೂರ್ಯನ ಮೇಲ್ಮೈ","ex.body":"🏥 ಉಷ್ಣ ಕ್ಯಾಮೆರಾ: 37 °C ನಲ್ಲಿ ದೇಹ","ex.bulb":"💡 ಮನೆಯ ಹಳೆಯ ತಂತು ಬಲ್ಬ್","ex.scan":"🧳 ವಿಮಾನ ನಿಲ್ದಾಣದ X-ಕಿರಣ ಸ್ಕ್ಯಾನರ್: ಕಾಂಪ್ಟನ್ ಚದುರುವಿಕೆ",
  "v.lm":"ಗರಿಷ್ಠ ತರಂಗಾಂತರ λₘₐₓ","v.M":"ಪ್ರತಿ m² ಸಾಮರ್ಥ್ಯ σT⁴","v.P":"ವಿಕಿರಣ ಸಾಮರ್ಥ್ಯ P","v.E":"ಗರಿಷ್ಠದಲ್ಲಿ ಫೋಟಾನ್ ಶಕ್ತಿ","v.dl":"ತರಂಗಾಂತರ ಬದಲಾವಣೆ Δλ","v.l2":"ಚದುರಿದ ತರಂಗಾಂತರ λ′","v.p":"ಫೋಟಾನ್ ಸಂವೇಗ p = h ÷ λ","v.K":"ಎಲೆಕ್ಟ್ರಾನ್ ಹಿಮ್ಮುಖ ಶಕ್ತಿ",
  "r.ir":"ಅವಗೆಂಪು","r.vis":"ಗೋಚರ ಬೆಳಕು","r.uv":"ನೇರಳಾತೀತ",
  "t1":"ವೀನ್ ನಿಯಮ: λₘₐₓ = b ÷ T = 2.898 × 10⁻³ ÷ {T} = {lm}, ಅಂದರೆ {reg} ಭಾಗದಲ್ಲಿ.",
  "t2":"ಸ್ಟೆಫಾನ್ ನಿಯಮ: ಪ್ರತಿ ಚದರ ಮೀಟರ್ σT⁴ = {M} W ಕೊಡುತ್ತದೆ; ಆದ್ದರಿಂದ {A} m² ನಿಂದ P = {P} W ವಿಕಿರಣ (ಉತ್ಸರ್ಜಕತೆ e ಇರುವ ನಿಜ ಮೇಲ್ಮೈ ಇದರ e ಪಟ್ಟು ಕೊಡುತ್ತದೆ).",
  "t3":"ಕೇಳಿ: ತಾಪ ದ್ವಿಗುಣಗೊಂಡರೆ ಗರಿಷ್ಠ ತರಂಗಾಂತರ ಮತ್ತು ಸಾಮರ್ಥ್ಯಕ್ಕೆ ಏನಾಗುತ್ತದೆ? (λₘₐₓ ಅರ್ಧ; ಸಾಮರ್ಥ್ಯ 2⁴ = 16 ಪಟ್ಟು.)",
  "t4.stove":"ಸುಮಾರು 1000 K ನಲ್ಲಿ ಒಲೆ ಸುರುಳಿ ಮಂದ ಕೆಂಪಾಗಿ ಹೊಳೆಯುತ್ತದೆ; ಆದರೆ ಅದರ ವಿಕಿರಣದ ಬಹುಭಾಗ ಕೈಗಳನ್ನು ಬಿಸಿ ಮಾಡುವ ಕಾಣದ ಅವಗೆಂಪು. ಇನ್ನಷ್ಟು ಬಿಸಿಯಾದರೆ ಕಿತ್ತಳೆ, ನಂತರ ಹಳದಿಯಾಗಿ ಕಾಣುತ್ತದೆ.",
  "t4.sun":"ಸೂರ್ಯನ ಮೇಲ್ಮೈ (ಸುಮಾರು 5800 K) ಗರಿಷ್ಠ 500 nm ಬಳಿ, ಗೋಚರ ಪಟ್ಟಿಯ ಮಧ್ಯದಲ್ಲಿದೆ: ನಮ್ಮ ಕಣ್ಣುಗಳು ಸೂರ್ಯನ ಬೆಳಕಿಗೆ ತಕ್ಕಂತೆ ವಿಕಾಸಗೊಂಡಿವೆ. ಸೂರ್ಯನಿಗಿಂತ ತಂಪಾದ ನಕ್ಷತ್ರಗಳು ಕೆಂಪಾಗಿ, ಬಿಸಿಯಾದವು ನೀಲಿ-ಬಿಳಿಯಾಗಿ ಕಾಣುತ್ತವೆ.",
  "t4.body":"310 K ನಲ್ಲಿ ದೇಹದ ಗರಿಷ್ಠ ಸುಮಾರು 9 µm, ದೂರ ಅವಗೆಂಪಿನಲ್ಲಿದೆ. ಉಷ್ಣ ಕ್ಯಾಮೆರಾಗಳು ಈ ಹೊಳಪನ್ನೇ ನೋಡುತ್ತವೆ: ಜ್ವರ ತಪಾಸಣೆ ಮತ್ತು ರಾತ್ರಿ ಹುಡುಕಾಟ ಹೀಗೆಯೇ ನಡೆಯುತ್ತವೆ.",
  "t4.bulb":"2800 K ತಂತು ಬಲ್ಬ್‌ನ ಗರಿಷ್ಠ ಅವಗೆಂಪಿನಲ್ಲಿದೆ; ಆದ್ದರಿಂದ ಅದರ ಸಾಮರ್ಥ್ಯದ ಬಹುಭಾಗ ಬೆಳಕಲ್ಲ, ಉಷ್ಣವಾಗುತ್ತದೆ: ಅದಕ್ಕೇ LED ಅದರ ಸ್ಥಾನ ಪಡೆಯಿತು.",
  "t4.scan":"X-ಕಿರಣ ಸ್ಕ್ಯಾನರ್‌ನಲ್ಲಿ ಕೆಲವು ಕಿರಣಗಳು ಚೀಲದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಗೆ ಬಡಿದು ಶಕ್ತಿ ಕಳೆದುಕೊಳ್ಳುತ್ತವೆ: ಇದೇ ಕಾಂಪ್ಟನ್ ಚದುರುವಿಕೆ. ಹಿಮ್ಮುಖ-ಚದುರುವಿಕೆ ಸ್ಕ್ಯಾನರ್‌ಗಳು ಮತ್ತು ವಿಕಿರಣ ರಕ್ಷಾಕವಚಗಳನ್ನು ಇದನ್ನು ಬಳಸಿ ರೂಪಿಸಲಾಗುತ್ತದೆ.",
  "t5":"ಫೋಟಾನ್ ಕಲ್ಪನೆ: ಬೆಳಕಿನ ಶಕ್ತಿ E = hf = hc ÷ λ ಪೊಟ್ಟಣಗಳಾಗಿ ಬರುತ್ತದೆ ಎಂದು ಪ್ಲಾಂಕ್ ಹೇಳಿದರು. ಈ ಗರಿಷ್ಠದಲ್ಲಿ ಪ್ರತಿ ಫೋಟಾನ್ {E} eV ಹೊತ್ತಿದೆ. ಫೋಟಾನ್ ಇಲ್ಲದಿದ್ದರೆ ಸಿದ್ಧಾಂತ ಅನಂತ ನೇರಳಾತೀತ ಸಾಮರ್ಥ್ಯವನ್ನು ಊಹಿಸುತ್ತಿತ್ತು (ನೇರಳಾತೀತ ದುರಂತ).",
  "t6":"ಫೋಟಾನ್‌ಗಳಿಗೆ ಸಂವೇಗವೂ ಇದೆ, p = h ÷ λ. ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಗೆ ಬಡಿದ X-ಕಿರಣಗಳು ಹೆಚ್ಚು ತರಂಗಾಂತರದೊಂದಿಗೆ ಹೊರಬರುತ್ತವೆ (ಕಾಂಪ್ಟನ್ ಚದುರುವಿಕೆ): ನೋಡಲು ಎರಡನೇ ನೋಟವನ್ನು ಆರಿಸಿ.",
  "c1":"ಕಾಂಪ್ಟನ್ ಬದಲಾವಣೆ: Δλ = (h ÷ mₑc)(1 − cos θ) = 2.43 pm × (1 − cos {th}°) = {dl} pm; ಆದ್ದರಿಂದ ಕಿರಣಗಳು λ′ = {l} + {dl} = {l2} pm ನೊಂದಿಗೆ ಹೊರಬರುತ್ತವೆ.",
  "c2":"ಒಂದು ಚೆಂಡು ಇನ್ನೊಂದಕ್ಕೆ ಬಡಿದಂತೆ: ಫೋಟಾನ್ ಸ್ವಲ್ಪ ಶಕ್ತಿ ಮತ್ತು ಸಂವೇಗವನ್ನು ಎಲೆಕ್ಟ್ರಾನ್‌ಗೆ ಕೊಡುತ್ತದೆ. ಅದರ ಶಕ್ತಿ {E1} eV ನಿಂದ {E2} eV ಗೆ ಇಳಿಯುತ್ತದೆ; ಎಲೆಕ್ಟ್ರಾನ್ {K} eV ನೊಂದಿಗೆ ಹಿಮ್ಮೆಟ್ಟುತ್ತದೆ.",
  "c3":"ಕೇಳಿ: ಯಾವ ಕೋನದಲ್ಲಿ ಬದಲಾವಣೆ ಗರಿಷ್ಠ, ಮತ್ತು ಗೋಚರ ಬೆಳಕಿನಲ್ಲಿ ಇದು ಏಕೆ ಗಮನಕ್ಕೆ ಬರುವುದಿಲ್ಲ? (180° ನಲ್ಲಿ Δλ = 4.85 pm; ಗೋಚರ ಬೆಳಕಿನ 500 000 pm ಮುಂದೆ ಅತಿ ಚಿಕ್ಕದು.)",
  "c5":"ದ್ರವ್ಯರಾಶಿ ಇಲ್ಲದ ಸಂವೇಗ: ಈ ಫೋಟಾನ್‌ಗೆ p = h ÷ λ = {p} kg m/s. 1923 ರ ಕಾಂಪ್ಟನ್ ಪ್ರಯೋಗ ಬೆಳಕು ನಿಜಕ್ಕೂ ಕಣಗಳಂತೆ ವರ್ತಿಸುತ್ತದೆ ಎಂದು ಭೌತವಿಜ್ಞಾನಿಗಳಿಗೆ ಮನವರಿಕೆ ಮಾಡಿತು.",
  "q1":"ಫಲಕದಲ್ಲಿ: {T} K ನಲ್ಲಿರುವ ಕಪ್ಪು ಕಾಯದ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ {A} m². ಅದರ ಗರಿಷ್ಠ ತರಂಗಾಂತರ ಮತ್ತು ವಿಕಿರಣ ಸಾಮರ್ಥ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1c":"ಫಲಕದಲ್ಲಿ: {l} pm ತರಂಗಾಂತರದ X-ಕಿರಣ ಫೋಟಾನ್ ಮುಕ್ತ ಎಲೆಕ್ಟ್ರಾನ್‌ನಿಂದ {th}° ನಲ್ಲಿ ಚದುರುತ್ತದೆ. ಅದರ ಹೊಸ ತರಂಗಾಂತರ ಎಷ್ಟು?",
  "q2":"ಒಂದು ನಕ್ಷತ್ರದ ರೋಹಿತ {l} nm ನಲ್ಲಿ ಗರಿಷ್ಠ ತೋರುತ್ತದೆ. ಅದರ ಮೇಲ್ಮೈ ತಾಪವನ್ನು ಅಂದಾಜಿಸಿ.",
  "q3":"ಒಂದು ಕಪ್ಪು ಫಲಕವನ್ನು {a} K ಯಿಂದ {b} K ಗೆ ಬಿಸಿ ಮಾಡಲಾಗಿದೆ. ಅದರ ವಿಕಿರಣ ಸಾಮರ್ಥ್ಯ ಎಷ್ಟು ಪಟ್ಟು ಹೆಚ್ಚುತ್ತದೆ?",
  "q4":"{l} nm ತರಂಗಾಂತರದ ಬೆಳಕಿನ ಒಂದು ಫೋಟಾನ್‌ನ ಶಕ್ತಿ ಎಷ್ಟು? (hc = 1240 eV nm)",
  "q5":"{l} pm X-ಕಿರಣಗಳು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಂದ {th}° ನಲ್ಲಿ ಚದುರುತ್ತವೆ. ಚದುರಿದ ಕಿರಣಗಳ ತರಂಗಾಂತರ ಎಷ್ಟು? (h ÷ mₑc = 2.43 pm)",
  "q6":"{l} nm ತರಂಗಾಂತರದ ಫೋಟಾನ್‌ನ ಸಂವೇಗ ಎಷ್ಟು? (h = 6.63 × 10⁻³⁴ J s)",
  "s3a":"ಸ್ಟೆಫಾನ್ ನಿಯಮ: P = σAT⁴; ಆದ್ದರಿಂದ ಸಾಮರ್ಥ್ಯ T⁴ ಪ್ರಕಾರ ಹೆಚ್ಚುತ್ತದೆ",
  "und.co":"ಕಾಂಪ್ಟನ್ ಚದುರುವಿಕೆ ನೋಟ","und.bb":"ಕಪ್ಪು ಕಾಯ ರೋಹಿತ ನೋಟ","und.wien":"ಗರಿಷ್ಠ {l} ನಲ್ಲಿ → T = {T} K",
  "c.wl":"ತರಂಗಾಂತರ λ (ಲಾಗ್ ಮಾಪಕ)","c.in":"ಆಪಾತ","c.out":"ಚದುರಿದ","c.e":"ಎಲೆಕ್ಟ್ರಾನ್"
 }
},
kw:{
  en:{law:["black body","blackbody","wien's law","wien's displacement","stefan's law","stefan-boltzmann","peak wavelength","compton","photon momentum","ultraviolet catastrophe","planck's radiation"],
    ex:{stove:["stove","hot plate","glowing red","electric coil"],sun:["sun's surface","surface of the sun","sunlight peak"],body:["thermal camera","thermal imaging","body heat"],bulb:["filament","incandescent","light bulb"],scan:["scanner","airport","baggage","x-ray scatter"]},
    param:{T:["temperature"],A:["area"]},co:["compton","scatter","x-ray"],bbw:["wien","stefan","black body","blackbody"],bbb:["black body","blackbody","peak wavelength","compton"]},
  es:{law:["cuerpo negro","ley de wien","ley de stefan","longitud de onda del pico","efecto compton","momento del fotón","catástrofe ultravioleta"],
    ex:{stove:["cocina","resistencia de cocina","al rojo"],sun:["superficie del sol"],body:["cámara térmica","calor corporal"],bulb:["filamento","bombilla incandescente","bombilla"],scan:["escáner","aeropuerto","equipaje"]},
    param:{T:["temperatura"],A:["área"]},co:["compton","dispersi","rayos x"],bbw:["wien","stefan","cuerpo negro"],bbb:["cuerpo negro","efecto compton"]},
  hi:{law:["कृष्णिका","कृष्ण पिंड","वीन का नियम","वीन विस्थापन","स्टेफ़ान","स्टीफन","शिखर तरंगदैर्घ्य","कॉम्पटन","फोटॉन संवेग","पराबैंगनी विपदा"],
    ex:{stove:["चूल्हे","चूल्हा","कुंडली"],sun:["सूर्य की सतह"],body:["थर्मल कैमरा","शरीर का ताप"],bulb:["तंतु","बल्ब"],scan:["स्कैनर","हवाई अड्डे","सामान"]},
    param:{T:["ताप"],A:["क्षेत्रफल"]},co:["कॉम्पटन","प्रकीर्णन","एक्स-किरण"],bbw:["वीन का नियम","स्टेफ़ान","कृष्णिका"],bbb:["कृष्णिका","कॉम्पटन"]},
  te:{law:["కృష్ణ వస్తువు","వీన్ నియమం","స్టెఫాన్","శిఖర తరంగదైర్ఘ్యం","కాంప్టన్","ఫోటాన్ ద్రవ్యవేగం","అతినీలలోహిత విపత్తు"],
    ex:{stove:["పొయ్యి","చుట్ట"],sun:["సూర్యుని ఉపరితల"],body:["థర్మల్ కెమెరా","శరీర ఉష్ణ"],bulb:["ఫిలమెంట్","బల్బు"],scan:["స్కానర్","విమానాశ్రయ","సామాను"]},
    param:{T:["ఉష్ణోగ్రత"],A:["వైశాల్యం"]},co:["కాంప్టన్","పరిక్షేపణ","x-కిరణ"],bbw:["వీన్ నియమ","స్టెఫాన్","కృష్ణ వస్తువు"],bbb:["కృష్ణ వస్తువు","కాంప్టన్"]},
  ta:{law:["கரும்பொருள்","வீன் விதி","வீன் இடப்பெயர்ச்சி","ஸ்டீஃபன்","உச்ச அலைநீளம்","காம்ப்டன்","ஃபோட்டான் உந்தம்","புற ஊதாப் பேரழிவு"],
    ex:{stove:["அடுப்பு","சுருள்"],sun:["சூரியனின் மேற்பரப்பு"],body:["வெப்பக் கேமரா","உடல் வெப்ப"],bulb:["இழை விளக்கு","விளக்கு இழை","பல்பு"],scan:["வருடி","விமான நிலைய","பயணப்பை"]},
    param:{T:["வெப்பநிலை"],A:["பரப்பு"]},co:["காம்ப்டன்","சிதறல்","x-கதிர்"],bbw:["வீன் விதி","ஸ்டீஃபன்","கரும்பொருள்"],bbb:["கரும்பொருள்","காம்ப்டன்"]},
  kn:{law:["ಕಪ್ಪು ಕಾಯ","ವೀನ್ ನಿಯಮ","ಸ್ಟೆಫಾನ್","ಗರಿಷ್ಠ ತರಂಗಾಂತರ","ಕಾಂಪ್ಟನ್","ಫೋಟಾನ್ ಸಂವೇಗ","ನೇರಳಾತೀತ ದುರಂತ"],
    ex:{stove:["ಒಲೆ","ಸುರುಳಿ"],sun:["ಸೂರ್ಯನ ಮೇಲ್ಮೈ"],body:["ಉಷ್ಣ ಕ್ಯಾಮೆರಾ","ದೇಹದ ಉಷ್ಣ"],bulb:["ತಂತು","ಬಲ್ಬ್"],scan:["ಸ್ಕ್ಯಾನರ್","ವಿಮಾನ ನಿಲ್ದಾಣ","ಸಾಮಾನು"]},
    param:{T:["ತಾಪ"],A:["ವಿಸ್ತೀರ್ಣ"]},co:["ಕಾಂಪ್ಟನ್","ಚದುರು","ಕ್ಷ-ಕಿರಣ","x-ಕಿರಣ"],bbw:["ವೀನ್ ನಿಯಮ","ಸ್ಟೆಫಾನ್","ಕಪ್ಪು ಕಾಯ"],bbb:["ಕಪ್ಪು ಕಾಯ","ಕಾಂಪ್ಟನ್"]}
}
});
})(window.TB);
