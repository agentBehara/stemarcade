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
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const wd=x=>{ const a=Math.abs(x); return a>=1e12?S('trillion',{n:fmt(x/1e12)}):a>=1e9?S('billion',{n:fmt(x/1e9)}):a>=1e6?S('million',{n:fmt(x/1e6)}):a>=0.01||a===0?fmt(x):fmt(x,1-Math.floor(Math.log10(a))); };
  if(r.co){ const l=fmt(r.lam,1), dl=fmt(r.dl,3), l2=fmt(r.l2,3), E1=fmt(r.E1), E2=fmt(r.E2), K=fmt(r.K);
    out.push(S(ex.id==='scan'?'coScan':'coBlock',{l,th:fmt(r.th)}));
    out.push(S('coIdea'));
    if(r.th<=0) out.push(S('co0',{l}));
    else { out.push(S('coStretch',{dl,l,l2}));
      out.push(S('coE',{E1,E2,eq:eq(pr(E1)-pr(E2),K),K})+(r.lam>100?' '+S('coLong'):'')); }
    out.push(S('coTry'));
    return out; }
  const T=fmt(p.T), A=fmt(p.A,p.A<0.01?5:undefined), nm=r.lm<1e-6;
  out.push(S('in_'+(['stove','sun','body','bulb'].includes(ex.id)?ex.id:'hot'),{T,tc:fmt(r.tc),A}));
  out.push(S('idea'));
  const reg=S(r.reg==='r.vis'?'regVis':r.reg==='r.uv'?'regUv':r.lm<1.5e-6?'regIr1':p.T>=800?'regIr2':'regIr3');
  out.push(nm?S('brightNm',{T,w:fmt(r.lm*1e9),reg}):S('brightUm',{T,w:fmt(r.lm*1e6,2),reg}));
  out.push(S('power',{T,M:wd(r.M),A,P:wd(r.P)}));
  if(ex.id==='sun'&&Math.abs(p.T-5800)>1500) out.push(S('ifSun'));
  if(ex.id==='body'&&p.T>330) out.push(S('ifBody'));
  if(ex.id==='bulb'&&p.T>3600) out.push(S('ifBulb'));
  if(ex.id==='stove'&&p.T>1700) out.push(S('ifStove'));
  if(ex.id==='sun') out.push(S('safeSun'));
  out.push(S('try'));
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
   "sw.trillion":"{n} trillion","sw.billion":"{n} billion","sw.million":"{n} million","sw.coScan":"An airport scanner shines X-rays into a bag. Their wave is {l} pm long (picometres: a million-millionth of a metre). Some bounce off electrons at an angle of {th}°.","sw.coBlock":"X-rays shine onto a block of matter. Their wave is {l} pm long (picometres: a million-millionth of a metre). Some bounce off electrons at an angle of {th}°.","sw.coIdea":"X-rays come in tiny packets of energy called <b>photons</b>. A photon hits an electron like one snooker ball hitting another: it gives the electron some energy and comes away with a <b>longer</b> wave (less energy).","sw.co0":"At 0° the X-ray goes straight on without hitting anything: the wave stays {l} pm and the electron gets nothing.","sw.coStretch":"The stretch depends only on the angle: 0 at 0°, 2.426 pm at 90°, and the most, 4.852 pm, bouncing straight back at 180°. Here it is {dl} pm, so the new wave = {l} + {dl} = <b>{l2} pm</b>.","sw.coE":"Energy (in eV, electron-volts: a tiny energy unit): {E1} before − {E2} after {eq} <b>{K} eV</b> given to the electron.","sw.coLong":"Long waves lose only a small share, so the change is hard to notice.","sw.coTry":"Try it: slide the angle to 180° and watch the pink \"out\" wave (λ′) stretch the most.","sw.in_stove":"An electric stove coil is at {T} K (kelvin: degrees counted from absolute zero, the coldest possible; that is {tc} °C). Its surface area is {A} m² (square metres).","sw.in_sun":"The Sun's surface is at {T} K (kelvin: degrees counted from absolute zero, the coldest possible; that is {tc} °C). Its surface area is {A} m² (square metres).","sw.in_body":"A person's skin, seen by a thermal camera, is at {T} K (kelvin: degrees counted from absolute zero, the coldest possible; that is {tc} °C). Its surface area is {A} m² (square metres).","sw.in_bulb":"The thin wire in an old filament lamp is at {T} K (kelvin: degrees counted from absolute zero, the coldest possible; that is {tc} °C). Its surface area is {A} m² (square metres).","sw.in_hot":"A hot surface is at {T} K (kelvin: degrees counted from absolute zero, the coldest possible; that is {tc} °C). Its surface area is {A} m² (square metres).","sw.idea":"Everything warm <b>glows</b>: it gives off light and heat rays. The hotter it is, the more it gives off, and the <b>shorter</b> the waves of its brightest colour: red-hot, then white-hot, then bluish.","sw.regVis":"visible light, so it shines brightly","sw.regUv":"ultraviolet, shorter than violet, which our eyes cannot see; it looks blue-white","sw.regIr1":"infrared (heat rays our eyes cannot see), just past red: most of it is invisible heat, but enough visible light comes out to shine yellow-white","sw.regIr2":"infrared (heat rays our eyes cannot see); only a little is red light we can see, so it glows dull red","sw.regIr3":"infrared (heat rays our eyes cannot see), so it gives off no light we can see; only a thermal camera sees it","sw.brightNm":"Brightest wave = 2,898,000 ÷ {T} = <b>{w} nm</b> (nanometres: billionths of a metre). That is {reg}.","sw.brightUm":"Brightest wave = 2,898 ÷ {T} = <b>{w} µm</b> (micrometres: millionths of a metre). That is {reg}.","sw.power":"Each m² gives off 5.67 × ({T} ÷ 100)⁴ = {M} W (watts; ⁴ means multiply by itself 4 times). Times {A} m² = <b>{P} W</b>. Double the temperature and the power grows 16 times.","sw.ifSun":"The real Sun's surface is about 5,800 K, so this is just a what-if.","sw.ifBody":"A living body can never be this hot: just a what-if.","sw.ifBulb":"The lamp's tungsten wire would melt above about 3,700 K: just a what-if.","sw.ifStove":"The metal coil would melt long before this: just a what-if.","sw.safeSun":"Never look straight at the Sun, even for a moment: it can harm your eyes.","sw.try":"Try it: raise the temperature and watch the λₘₐₓ mark on the curve move left (shorter waves) and the glow turn whiter.",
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
   "sw.trillion":"{n} billones","sw.billion":"{n} mil millones","sw.million":"{n} millones","sw.coScan":"Un escáner del aeropuerto lanza rayos X dentro de una maleta. Su onda mide {l} pm (picómetros: una billonésima de metro). Algunos rebotan en electrones con un ángulo de {th}°.","sw.coBlock":"Unos rayos X iluminan un bloque de materia. Su onda mide {l} pm (picómetros: una billonésima de metro). Algunos rebotan en electrones con un ángulo de {th}°.","sw.coIdea":"Los rayos X llegan en paquetitos de energía llamados <b>fotones</b>. Un fotón choca con un electrón como una bola de billar con otra: le da algo de energía y sale con una onda más <b>larga</b> (menos energía).","sw.co0":"A 0° el rayo X sigue recto sin chocar con nada: la onda se queda en {l} pm y el electrón no recibe nada.","sw.coStretch":"El estiramiento depende solo del ángulo: 0 a 0°, 2.426 pm a 90°, y el máximo, 4.852 pm, al rebotar hacia atrás a 180°. Aquí es {dl} pm, así que la nueva onda = {l} + {dl} = <b>{l2} pm</b>.","sw.coE":"Energía (en eV, electronvoltios: una unidad de energía diminuta): {E1} antes − {E2} después {eq} <b>{K} eV</b> que recibe el electrón.","sw.coLong":"Las ondas largas pierden solo una pequeña parte, así que el cambio cuesta notarlo.","sw.coTry":"Pruébalo: lleva el ángulo a 180° y mira cómo la onda rosa \"de salida\" (λ′) se estira al máximo.","sw.in_stove":"La resistencia de una cocina eléctrica está a {T} K (kelvin: grados contados desde el cero absoluto, lo más frío posible; eso es {tc} °C). Su área es {A} m² (metros cuadrados).","sw.in_sun":"La superficie del Sol está a {T} K (kelvin: grados contados desde el cero absoluto, lo más frío posible; eso es {tc} °C). Su área es {A} m² (metros cuadrados).","sw.in_body":"La piel de una persona, vista con una cámara térmica, está a {T} K (kelvin: grados contados desde el cero absoluto, lo más frío posible; eso es {tc} °C). Su área es {A} m² (metros cuadrados).","sw.in_bulb":"El hilo fino de una bombilla antigua de filamento está a {T} K (kelvin: grados contados desde el cero absoluto, lo más frío posible; eso es {tc} °C). Su área es {A} m² (metros cuadrados).","sw.in_hot":"Una superficie caliente está a {T} K (kelvin: grados contados desde el cero absoluto, lo más frío posible; eso es {tc} °C). Su área es {A} m² (metros cuadrados).","sw.idea":"Todo lo que está tibio <b>brilla</b>: emite luz y rayos de calor. Cuanto más caliente, más emite, y más <b>cortas</b> son las ondas de su color más brillante: al rojo, luego al blanco, luego azulado.","sw.regVis":"luz visible, así que brilla mucho","sw.regUv":"ultravioleta, más corta que el violeta, que nuestros ojos no ven; se ve blanco azulado","sw.regIr1":"infrarrojo (rayos de calor que nuestros ojos no ven), justo después del rojo: casi todo es calor invisible, pero sale bastante luz visible para brillar blanco amarillento","sw.regIr2":"infrarrojo (rayos de calor que nuestros ojos no ven); solo un poco es luz roja visible, así que brilla con un rojo apagado","sw.regIr3":"infrarrojo (rayos de calor que nuestros ojos no ven), así que no emite luz que podamos ver; solo una cámara térmica lo ve","sw.brightNm":"Onda más brillante = 2,898,000 ÷ {T} = <b>{w} nm</b> (nanómetros: milmillonésimas de metro). Eso es {reg}.","sw.brightUm":"Onda más brillante = 2,898 ÷ {T} = <b>{w} µm</b> (micrómetros: millonésimas de metro). Eso es {reg}.","sw.power":"Cada m² emite 5.67 × ({T} ÷ 100)⁴ = {M} W (vatios; ⁴ significa multiplicar por sí mismo 4 veces). Por {A} m² = <b>{P} W</b>. Si duplicas la temperatura, la potencia crece 16 veces.","sw.ifSun":"La superficie real del Sol está a unos 5,800 K, así que esto es solo un \"¿y si...?\".","sw.ifBody":"Un cuerpo vivo nunca puede estar tan caliente: solo es un \"¿y si...?\".","sw.ifBulb":"El hilo de tungsteno de la bombilla se fundiría por encima de unos 3,700 K: solo es un \"¿y si...?\".","sw.ifStove":"La resistencia de metal se fundiría mucho antes: solo es un \"¿y si...?\".","sw.safeSun":"Nunca mires directamente al Sol, ni un momento: puede dañar tus ojos.","sw.try":"Pruébalo: sube la temperatura y mira cómo la marca λₘₐₓ de la curva se mueve a la izquierda (ondas más cortas) y el brillo se vuelve más blanco.",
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
   "sw.trillion":"{n} ट्रिलियन","sw.billion":"{n} बिलियन","sw.million":"{n} मिलियन","sw.coScan":"हवाई अड्डे का स्कैनर एक बैग में एक्स-किरणें डालता है। उनकी तरंग {l} pm लंबी है (पिकोमीटर: मीटर का दस लाख-लाखवाँ भाग)। कुछ इलेक्ट्रॉनों से {th}° के कोण पर टकराकर मुड़ती हैं।","sw.coBlock":"एक्स-किरणें पदार्थ के एक टुकड़े पर पड़ती हैं। उनकी तरंग {l} pm लंबी है (पिकोमीटर: मीटर का दस लाख-लाखवाँ भाग)। कुछ इलेक्ट्रॉनों से {th}° के कोण पर टकराकर मुड़ती हैं।","sw.coIdea":"एक्स-किरणें ऊर्जा के छोटे-छोटे पैकेटों में आती हैं, जिन्हें <b>फोटॉन</b> कहते हैं। फोटॉन इलेक्ट्रॉन से वैसे टकराता है जैसे स्नूकर की एक गेंद दूसरी से: वह इलेक्ट्रॉन को कुछ ऊर्जा देता है और <b>लंबी</b> तरंग (कम ऊर्जा) के साथ निकलता है।","sw.co0":"0° पर एक्स-किरण बिना किसी से टकराए सीधी चली जाती है: तरंग {l} pm ही रहती है और इलेक्ट्रॉन को कुछ नहीं मिलता।","sw.coStretch":"खिंचाव केवल कोण पर निर्भर है: 0° पर 0, 90° पर 2.426 pm, और सबसे ज़्यादा 4.852 pm, जब 180° पर सीधे वापस लौटे। यहाँ यह {dl} pm है, इसलिए नई तरंग = {l} + {dl} = <b>{l2} pm</b>।","sw.coE":"ऊर्जा (eV में, इलेक्ट्रॉन-वोल्ट: ऊर्जा की बहुत छोटी इकाई): पहले {E1} − बाद में {E2} {eq} <b>{K} eV</b>, जो इलेक्ट्रॉन को मिली।","sw.coLong":"लंबी तरंगें केवल छोटा हिस्सा खोती हैं, इसलिए बदलाव मुश्किल से दिखता है।","sw.coTry":"करके देखो: कोण को 180° तक खिसकाओ और देखो कि गुलाबी \"बाहर\" वाली तरंग (λ′) सबसे ज़्यादा खिंचती है।","sw.in_stove":"बिजली के चूल्हे की कुंडली {T} K पर है (केल्विन: परम शून्य से गिनी गई डिग्री, जो सबसे ठंडा संभव है; यानी {tc} °C)। इसका सतही क्षेत्रफल {A} m² (वर्ग मीटर) है।","sw.in_sun":"सूर्य की सतह {T} K पर है (केल्विन: परम शून्य से गिनी गई डिग्री, जो सबसे ठंडा संभव है; यानी {tc} °C)। इसका सतही क्षेत्रफल {A} m² (वर्ग मीटर) है।","sw.in_body":"थर्मल कैमरे से दिखी किसी व्यक्ति की त्वचा {T} K पर है (केल्विन: परम शून्य से गिनी गई डिग्री, जो सबसे ठंडा संभव है; यानी {tc} °C)। इसका सतही क्षेत्रफल {A} m² (वर्ग मीटर) है।","sw.in_bulb":"पुराने तंतु वाले बल्ब का पतला तार {T} K पर है (केल्विन: परम शून्य से गिनी गई डिग्री, जो सबसे ठंडा संभव है; यानी {tc} °C)। इसका सतही क्षेत्रफल {A} m² (वर्ग मीटर) है।","sw.in_hot":"एक गरम सतह {T} K पर है (केल्विन: परम शून्य से गिनी गई डिग्री, जो सबसे ठंडा संभव है; यानी {tc} °C)। इसका सतही क्षेत्रफल {A} m² (वर्ग मीटर) है।","sw.idea":"हर गरम चीज़ <b>चमकती</b> है: वह प्रकाश और ऊष्मा किरणें छोड़ती है। जितनी गरम, उतना ज़्यादा छोड़ती है, और उसके सबसे चमकीले रंग की तरंगें उतनी <b>छोटी</b>: पहले लाल-गरम, फिर सफ़ेद-गरम, फिर नीलापन।","sw.regVis":"दृश्य प्रकाश, इसलिए यह तेज़ चमकता है","sw.regUv":"पराबैंगनी, बैंगनी से भी छोटी, जिसे हमारी आँखें नहीं देख सकतीं; यह नीला-सफ़ेद दिखता है","sw.regIr1":"अवरक्त (ऊष्मा किरणें जिन्हें हमारी आँखें नहीं देख सकतीं), लाल के ठीक बाद: इसका ज़्यादातर भाग अदृश्य ऊष्मा है, पर इतना दृश्य प्रकाश निकलता है कि यह पीला-सफ़ेद चमकता है","sw.regIr2":"अवरक्त (ऊष्मा किरणें जिन्हें हमारी आँखें नहीं देख सकतीं); केवल थोड़ा सा भाग दिखने वाला लाल प्रकाश है, इसलिए यह हल्का लाल चमकता है","sw.regIr3":"अवरक्त (ऊष्मा किरणें जिन्हें हमारी आँखें नहीं देख सकतीं), इसलिए यह कोई दिखने वाला प्रकाश नहीं छोड़ता; केवल थर्मल कैमरा इसे देखता है","sw.brightNm":"सबसे चमकीली तरंग = 2,898,000 ÷ {T} = <b>{w} nm</b> (नैनोमीटर: मीटर का अरबवाँ भाग)। यह {reg}।","sw.brightUm":"सबसे चमकीली तरंग = 2,898 ÷ {T} = <b>{w} µm</b> (माइक्रोमीटर: मीटर का दस लाखवाँ भाग)। यह {reg}।","sw.power":"हर m² से 5.67 × ({T} ÷ 100)⁴ = {M} W (वाट; ⁴ का अर्थ है उसी से 4 बार गुणा) निकलता है। {A} m² से गुणा = <b>{P} W</b>। तापमान दुगुना करो तो शक्ति 16 गुना बढ़ती है।","sw.ifSun":"असली सूर्य की सतह लगभग 5,800 K है, इसलिए यह केवल एक \"अगर ऐसा हो तो\" है।","sw.ifBody":"जीवित शरीर कभी इतना गरम नहीं हो सकता: यह केवल एक \"अगर ऐसा हो तो\" है।","sw.ifBulb":"बल्ब का टंगस्टन तार लगभग 3,700 K से ऊपर पिघल जाएगा: यह केवल एक \"अगर ऐसा हो तो\" है।","sw.ifStove":"धातु की कुंडली इससे बहुत पहले पिघल जाएगी: यह केवल एक \"अगर ऐसा हो तो\" है।","sw.safeSun":"सूर्य को कभी सीधे मत देखो, एक पल के लिए भी नहीं: इससे आँखों को नुकसान हो सकता है।","sw.try":"करके देखो: तापमान बढ़ाओ और देखो कि वक्र पर λₘₐₓ का निशान बाईं ओर (छोटी तरंगें) खिसकता है और चमक ज़्यादा सफ़ेद होती है।",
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
   "sw.trillion":"{n} ట్రిలియన్","sw.billion":"{n} బిలియన్","sw.million":"{n} మిలియన్","sw.coScan":"విమానాశ్రయ స్కానర్ ఒక బ్యాగ్‌లోకి ఎక్స్-కిరణాలను పంపుతుంది. వాటి తరంగం పొడవు {l} pm (పికోమీటర్లు: మీటరులో పది లక్షల-లక్షల వంతు). కొన్ని ఎలక్ట్రాన్‌లను తాకి {th}° కోణంలో పరావర్తనం చెందుతాయి.","sw.coBlock":"ఎక్స్-కిరణాలు ఒక పదార్థపు దిమ్మపై పడతాయి. వాటి తరంగం పొడవు {l} pm (పికోమీటర్లు: మీటరులో పది లక్షల-లక్షల వంతు). కొన్ని ఎలక్ట్రాన్‌లను తాకి {th}° కోణంలో పరావర్తనం చెందుతాయి.","sw.coIdea":"ఎక్స్-కిరణాలు <b>ఫోటాన్‌లు</b> అనే చిన్న శక్తి పొట్లాలుగా వస్తాయి. ఒక స్నూకర్ బంతి ఇంకో బంతిని కొట్టినట్టు ఫోటాన్ ఎలక్ట్రాన్‌ను ఢీకొంటుంది: ఎలక్ట్రాన్‌కు కొంత శక్తి ఇచ్చి, <b>పొడవైన</b> తరంగంతో (తక్కువ శక్తి) బయటికి వస్తుంది.","sw.co0":"0° వద్ద ఎక్స్-కిరణం దేన్నీ తాకకుండా నేరుగా వెళ్తుంది: తరంగం {l} pm గానే ఉంటుంది, ఎలక్ట్రాన్‌కు ఏమీ రాదు.","sw.coStretch":"సాగడం కోణం మీద మాత్రమే ఆధారపడుతుంది: 0° వద్ద 0, 90° వద్ద 2.426 pm, 180° వద్ద నేరుగా వెనక్కి వచ్చినప్పుడు అత్యధికంగా 4.852 pm. ఇక్కడ అది {dl} pm, కాబట్టి కొత్త తరంగం = {l} + {dl} = <b>{l2} pm</b>.","sw.coE":"శక్తి (eV లో, ఎలక్ట్రాన్-వోల్ట్‌లు: చాలా చిన్న శక్తి ప్రమాణం): ముందు {E1} − తర్వాత {E2} {eq} <b>{K} eV</b>, ఇది ఎలక్ట్రాన్‌కు అందింది.","sw.coLong":"పొడవైన తరంగాలు కొద్ది భాగమే కోల్పోతాయి, కాబట్టి మార్పు గమనించడం కష్టం.","sw.coTry":"ప్రయత్నించు: కోణాన్ని 180° కి జరిపి, గులాబీ రంగు \"బయటికి\" తరంగం (λ′) అత్యధికంగా సాగడం చూడు.","sw.in_stove":"విద్యుత్ పొయ్యి చుట్ట {T} K వద్ద ఉంది (కెల్విన్: సాధ్యమైనంత అతి చల్లని పరమ శూన్యం నుంచి లెక్కించే డిగ్రీలు; అంటే {tc} °C). దాని ఉపరితల వైశాల్యం {A} m² (చదరపు మీటర్లు).","sw.in_sun":"సూర్యుని ఉపరితలం {T} K వద్ద ఉంది (కెల్విన్: సాధ్యమైనంత అతి చల్లని పరమ శూన్యం నుంచి లెక్కించే డిగ్రీలు; అంటే {tc} °C). దాని ఉపరితల వైశాల్యం {A} m² (చదరపు మీటర్లు).","sw.in_body":"థర్మల్ కెమెరాలో కనిపించే ఒక వ్యక్తి చర్మం {T} K వద్ద ఉంది (కెల్విన్: సాధ్యమైనంత అతి చల్లని పరమ శూన్యం నుంచి లెక్కించే డిగ్రీలు; అంటే {tc} °C). దాని ఉపరితల వైశాల్యం {A} m² (చదరపు మీటర్లు).","sw.in_bulb":"పాత ఫిలమెంట్ బల్బులోని సన్నని తీగ {T} K వద్ద ఉంది (కెల్విన్: సాధ్యమైనంత అతి చల్లని పరమ శూన్యం నుంచి లెక్కించే డిగ్రీలు; అంటే {tc} °C). దాని ఉపరితల వైశాల్యం {A} m² (చదరపు మీటర్లు).","sw.in_hot":"ఒక వేడి ఉపరితలం {T} K వద్ద ఉంది (కెల్విన్: సాధ్యమైనంత అతి చల్లని పరమ శూన్యం నుంచి లెక్కించే డిగ్రీలు; అంటే {tc} °C). దాని ఉపరితల వైశాల్యం {A} m² (చదరపు మీటర్లు).","sw.idea":"వెచ్చగా ఉన్న ప్రతిదీ <b>మెరుస్తుంది</b>: కాంతిని, ఉష్ణ కిరణాలను విడుదల చేస్తుంది. ఎంత వేడిగా ఉంటే అంత ఎక్కువ విడుదల చేస్తుంది, దాని అతి ప్రకాశవంతమైన రంగు తరంగాలు అంత <b>పొట్టిగా</b> ఉంటాయి: ఎర్రగా కాలడం, తర్వాత తెల్లగా, తర్వాత నీలంగా.","sw.regVis":"కనిపించే కాంతి, కాబట్టి ఇది బాగా ప్రకాశిస్తుంది","sw.regUv":"అతినీలలోహిత, ఊదా కంటే పొట్టిది, మన కళ్లు దీన్ని చూడలేవు; ఇది నీలి-తెలుపుగా కనిపిస్తుంది","sw.regIr1":"పరారుణ (మన కళ్లు చూడలేని ఉష్ణ కిరణాలు), ఎరుపుకు కొంచెం అవతల: ఇందులో ఎక్కువ భాగం కనిపించని వేడి, కానీ పసుపు-తెలుపుగా మెరిసేంత కనిపించే కాంతి కూడా వస్తుంది","sw.regIr2":"పరారుణ (మన కళ్లు చూడలేని ఉష్ణ కిరణాలు); కొద్ది భాగమే మనకు కనిపించే ఎర్ర కాంతి, కాబట్టి ఇది మసక ఎరుపుగా మెరుస్తుంది","sw.regIr3":"పరారుణ (మన కళ్లు చూడలేని ఉష్ణ కిరణాలు), కాబట్టి ఇది మనకు కనిపించే కాంతిని విడుదల చేయదు; థర్మల్ కెమెరా మాత్రమే దీన్ని చూస్తుంది","sw.brightNm":"అతి ప్రకాశవంతమైన తరంగం = 2,898,000 ÷ {T} = <b>{w} nm</b> (నానోమీటర్లు: మీటరులో వంద కోట్ల వంతు). అది {reg}.","sw.brightUm":"అతి ప్రకాశవంతమైన తరంగం = 2,898 ÷ {T} = <b>{w} µm</b> (మైక్రోమీటర్లు: మీటరులో పది లక్షల వంతు). అది {reg}.","sw.power":"ప్రతి m² నుంచి 5.67 × ({T} ÷ 100)⁴ = {M} W (వాట్‌లు; ⁴ అంటే దాన్ని దానితోనే 4 సార్లు గుణించడం) వెలువడుతుంది. {A} m² తో గుణిస్తే = <b>{P} W</b>. ఉష్ణోగ్రతను రెట్టింపు చేస్తే సామర్థ్యం 16 రెట్లు పెరుగుతుంది.","sw.ifSun":"నిజమైన సూర్యుని ఉపరితలం సుమారు 5,800 K, కాబట్టి ఇది కేవలం ఒక \"ఒకవేళ\" ఊహ.","sw.ifBody":"బతికి ఉన్న శరీరం ఎప్పుడూ ఇంత వేడిగా ఉండదు: ఇది కేవలం ఒక \"ఒకవేళ\" ఊహ.","sw.ifBulb":"బల్బులోని టంగ్‌స్టన్ తీగ సుమారు 3,700 K పైన కరిగిపోతుంది: ఇది కేవలం ఒక \"ఒకవేళ\" ఊహ.","sw.ifStove":"లోహపు చుట్ట దీనికంటే చాలా ముందే కరిగిపోతుంది: ఇది కేవలం ఒక \"ఒకవేళ\" ఊహ.","sw.safeSun":"సూర్యుని వైపు ఎప్పుడూ నేరుగా చూడకు, ఒక్క క్షణం కూడా: అది నీ కళ్లకు హాని చేయవచ్చు.","sw.try":"ప్రయత్నించు: ఉష్ణోగ్రతను పెంచి, వక్రంపై λₘₐₓ గుర్తు ఎడమకు (పొట్టి తరంగాలు) జరగడం, మెరుపు మరింత తెల్లగా మారడం చూడు.",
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
   "sw.trillion":"{n} டிரில்லியன்","sw.billion":"{n} பில்லியன்","sw.million":"{n} மில்லியன்","sw.coScan":"விமான நிலைய ஸ்கேனர் ஒரு பையில் எக்ஸ்-கதிர்களைச் செலுத்துகிறது. அவற்றின் அலை நீளம் {l} pm (பிகோமீட்டர்: மீட்டரில் பத்து லட்சம்-லட்சத்தில் ஒரு பங்கு). சில எலக்ட்ரான்களில் மோதி {th}° கோணத்தில் திரும்புகின்றன.","sw.coBlock":"எக்ஸ்-கதிர்கள் ஒரு பொருள் கட்டியின் மீது விழுகின்றன. அவற்றின் அலை நீளம் {l} pm (பிகோமீட்டர்: மீட்டரில் பத்து லட்சம்-லட்சத்தில் ஒரு பங்கு). சில எலக்ட்ரான்களில் மோதி {th}° கோணத்தில் திரும்புகின்றன.","sw.coIdea":"எக்ஸ்-கதிர்கள் <b>ஃபோட்டான்கள்</b> எனப்படும் சிறு ஆற்றல் பொட்டலங்களாக வருகின்றன. ஒரு ஸ்னூக்கர் பந்து இன்னொன்றை அடிப்பது போல ஃபோட்டான் எலக்ட்ரானை மோதுகிறது: எலக்ட்ரானுக்குச் சிறிது ஆற்றல் தந்து, <b>நீளமான</b> அலையுடன் (குறைந்த ஆற்றல்) வெளியேறுகிறது.","sw.co0":"0° இல் எக்ஸ்-கதிர் எதிலும் மோதாமல் நேராகச் செல்கிறது: அலை {l} pm ஆகவே இருக்கிறது, எலக்ட்ரானுக்கு எதுவும் கிடைக்காது.","sw.coStretch":"நீட்சி கோணத்தை மட்டுமே சார்ந்தது: 0° இல் 0, 90° இல் 2.426 pm, 180° இல் நேராகத் திரும்பும்போது அதிகபட்சம் 4.852 pm. இங்கே அது {dl} pm, எனவே புதிய அலை = {l} + {dl} = <b>{l2} pm</b>.","sw.coE":"ஆற்றல் (eV இல், எலக்ட்ரான்-வோல்ட்: மிகச் சிறிய ஆற்றல் அலகு): முன்பு {E1} − பின்பு {E2} {eq} <b>{K} eV</b>, இது எலக்ட்ரானுக்குக் கிடைத்தது.","sw.coLong":"நீளமான அலைகள் சிறு பங்கையே இழக்கின்றன, எனவே மாற்றத்தைக் கவனிப்பது கடினம்.","sw.coTry":"செய்து பார்: கோணத்தை 180° க்கு நகர்த்தி, இளஞ்சிவப்பு \"வெளியே\" அலை (λ′) மிக அதிகமாக நீள்வதைப் பார்.","sw.in_stove":"மின் அடுப்புச் சுருள் {T} K இல் உள்ளது (கெல்வின்: சாத்தியமான மிகக் குளிரான தனிச்சுழியிலிருந்து எண்ணப்படும் டிகிரி; அதாவது {tc} °C). அதன் பரப்பளவு {A} m² (சதுர மீட்டர்).","sw.in_sun":"சூரியனின் மேற்பரப்பு {T} K இல் உள்ளது (கெல்வின்: சாத்தியமான மிகக் குளிரான தனிச்சுழியிலிருந்து எண்ணப்படும் டிகிரி; அதாவது {tc} °C). அதன் பரப்பளவு {A} m² (சதுர மீட்டர்).","sw.in_body":"வெப்பக் கேமராவில் தெரியும் ஒருவரின் தோல் {T} K இல் உள்ளது (கெல்வின்: சாத்தியமான மிகக் குளிரான தனிச்சுழியிலிருந்து எண்ணப்படும் டிகிரி; அதாவது {tc} °C). அதன் பரப்பளவு {A} m² (சதுர மீட்டர்).","sw.in_bulb":"பழைய இழை விளக்கின் மெல்லிய கம்பி {T} K இல் உள்ளது (கெல்வின்: சாத்தியமான மிகக் குளிரான தனிச்சுழியிலிருந்து எண்ணப்படும் டிகிரி; அதாவது {tc} °C). அதன் பரப்பளவு {A} m² (சதுர மீட்டர்).","sw.in_hot":"ஒரு சூடான மேற்பரப்பு {T} K இல் உள்ளது (கெல்வின்: சாத்தியமான மிகக் குளிரான தனிச்சுழியிலிருந்து எண்ணப்படும் டிகிரி; அதாவது {tc} °C). அதன் பரப்பளவு {A} m² (சதுர மீட்டர்).","sw.idea":"சூடான எல்லாப் பொருளும் <b>ஒளிர்கிறது</b>: ஒளியையும் வெப்பக் கதிர்களையும் வெளியிடுகிறது. எவ்வளவு சூடோ அவ்வளவு அதிகம் வெளியிடும், அதன் மிகப் பிரகாசமான நிறத்தின் அலைகள் அவ்வளவு <b>குட்டையாக</b> இருக்கும்: சிவப்பாகக் காய்வது, பிறகு வெள்ளையாக, பிறகு நீலமாக.","sw.regVis":"கண்ணுக்குத் தெரியும் ஒளி, எனவே இது பிரகாசமாக ஒளிர்கிறது","sw.regUv":"புற ஊதா, ஊதாவை விடக் குட்டையானது, நம் கண்களால் பார்க்க முடியாது; இது நீலம் கலந்த வெள்ளையாகத் தெரிகிறது","sw.regIr1":"அகச்சிவப்பு (நம் கண்கள் பார்க்க முடியாத வெப்பக் கதிர்கள்), சிவப்புக்குச் சற்று அப்பால்: பெரும்பகுதி கண்ணுக்குத் தெரியாத வெப்பம், ஆனால் மஞ்சள் கலந்த வெள்ளையாக ஒளிரும் அளவு தெரியும் ஒளியும் வருகிறது","sw.regIr2":"அகச்சிவப்பு (நம் கண்கள் பார்க்க முடியாத வெப்பக் கதிர்கள்); சிறிது மட்டுமே நமக்குத் தெரியும் சிவப்பு ஒளி, எனவே இது மங்கலான சிவப்பாக ஒளிர்கிறது","sw.regIr3":"அகச்சிவப்பு (நம் கண்கள் பார்க்க முடியாத வெப்பக் கதிர்கள்), எனவே இது நமக்குத் தெரியும் ஒளியை வெளியிடாது; வெப்பக் கேமரா மட்டுமே இதைப் பார்க்கும்","sw.brightNm":"மிகப் பிரகாசமான அலை = 2,898,000 ÷ {T} = <b>{w} nm</b> (நானோமீட்டர்: மீட்டரில் நூறு கோடியில் ஒரு பங்கு). அது {reg}.","sw.brightUm":"மிகப் பிரகாசமான அலை = 2,898 ÷ {T} = <b>{w} µm</b> (மைக்ரோமீட்டர்: மீட்டரில் பத்து லட்சத்தில் ஒரு பங்கு). அது {reg}.","sw.power":"ஒவ்வொரு m² இலிருந்தும் 5.67 × ({T} ÷ 100)⁴ = {M} W (வாட்; ⁴ என்றால் அதையே 4 முறை பெருக்குவது) வெளிவருகிறது. {A} m² ஆல் பெருக்கினால் = <b>{P} W</b>. வெப்பநிலையை இரட்டிப்பாக்கினால் திறன் 16 மடங்கு வளர்கிறது.","sw.ifSun":"உண்மையான சூரிய மேற்பரப்பு சுமார் 5,800 K, எனவே இது ஒரு \"ஒருவேளை\" கற்பனை மட்டுமே.","sw.ifBody":"உயிருள்ள உடல் ஒருபோதும் இவ்வளவு சூடாக இருக்க முடியாது: இது ஒரு \"ஒருவேளை\" கற்பனை மட்டுமே.","sw.ifBulb":"விளக்கின் டங்ஸ்டன் கம்பி சுமார் 3,700 K க்கு மேல் உருகிவிடும்: இது ஒரு \"ஒருவேளை\" கற்பனை மட்டுமே.","sw.ifStove":"உலோகச் சுருள் இதற்கு வெகு முன்பே உருகிவிடும்: இது ஒரு \"ஒருவேளை\" கற்பனை மட்டுமே.","sw.safeSun":"சூரியனை ஒருபோதும் நேராகப் பார்க்காதே, ஒரு கணம் கூட: அது உன் கண்களுக்குத் தீங்கு செய்யலாம்.","sw.try":"செய்து பார்: வெப்பநிலையை உயர்த்தி, வளைவில் λₘₐₓ குறி இடப்பக்கம் (குட்டை அலைகள்) நகர்வதையும் ஒளிர்வு வெண்மையாவதையும் பார்.",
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
   "sw.trillion":"{n} ಟ್ರಿಲಿಯನ್","sw.billion":"{n} ಬಿಲಿಯನ್","sw.million":"{n} ಮಿಲಿಯನ್","sw.coScan":"ವಿಮಾನ ನಿಲ್ದಾಣದ ಸ್ಕ್ಯಾನರ್ ಒಂದು ಚೀಲದೊಳಗೆ ಎಕ್ಸ್-ಕಿರಣಗಳನ್ನು ಹಾಯಿಸುತ್ತದೆ. ಅವುಗಳ ಅಲೆಯ ಉದ್ದ {l} pm (ಪಿಕೋಮೀಟರ್: ಮೀಟರ್‌ನ ಹತ್ತು ಲಕ್ಷ-ಲಕ್ಷದ ಒಂದು ಭಾಗ). ಕೆಲವು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಗೆ ತಾಗಿ {th}° ಕೋನದಲ್ಲಿ ಪುಟಿಯುತ್ತವೆ.","sw.coBlock":"ಎಕ್ಸ್-ಕಿರಣಗಳು ಒಂದು ವಸ್ತುವಿನ ತುಂಡಿನ ಮೇಲೆ ಬೀಳುತ್ತವೆ. ಅವುಗಳ ಅಲೆಯ ಉದ್ದ {l} pm (ಪಿಕೋಮೀಟರ್: ಮೀಟರ್‌ನ ಹತ್ತು ಲಕ್ಷ-ಲಕ್ಷದ ಒಂದು ಭಾಗ). ಕೆಲವು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಗೆ ತಾಗಿ {th}° ಕೋನದಲ್ಲಿ ಪುಟಿಯುತ್ತವೆ.","sw.coIdea":"ಎಕ್ಸ್-ಕಿರಣಗಳು <b>ಫೋಟಾನ್‌ಗಳು</b> ಎಂಬ ಸಣ್ಣ ಶಕ್ತಿಯ ಪೊಟ್ಟಣಗಳಾಗಿ ಬರುತ್ತವೆ. ಒಂದು ಸ್ನೂಕರ್ ಚೆಂಡು ಇನ್ನೊಂದಕ್ಕೆ ಬಡಿಯುವಂತೆ ಫೋಟಾನ್ ಎಲೆಕ್ಟ್ರಾನ್‌ಗೆ ಬಡಿಯುತ್ತದೆ: ಎಲೆಕ್ಟ್ರಾನ್‌ಗೆ ಸ್ವಲ್ಪ ಶಕ್ತಿ ಕೊಟ್ಟು <b>ಉದ್ದವಾದ</b> ಅಲೆಯೊಂದಿಗೆ (ಕಡಿಮೆ ಶಕ್ತಿ) ಹೊರಬರುತ್ತದೆ.","sw.co0":"0° ನಲ್ಲಿ ಎಕ್ಸ್-ಕಿರಣ ಯಾವುದಕ್ಕೂ ತಾಗದೆ ನೇರವಾಗಿ ಹೋಗುತ್ತದೆ: ಅಲೆ {l} pm ಆಗಿಯೇ ಇರುತ್ತದೆ, ಎಲೆಕ್ಟ್ರಾನ್‌ಗೆ ಏನೂ ಸಿಗುವುದಿಲ್ಲ.","sw.coStretch":"ಹಿಗ್ಗುವಿಕೆ ಕೋನವನ್ನು ಮಾತ್ರ ಅವಲಂಬಿಸಿದೆ: 0° ನಲ್ಲಿ 0, 90° ನಲ್ಲಿ 2.426 pm, 180° ನಲ್ಲಿ ನೇರವಾಗಿ ಹಿಂದಕ್ಕೆ ಪುಟಿದಾಗ ಅತಿ ಹೆಚ್ಚು 4.852 pm. ಇಲ್ಲಿ ಅದು {dl} pm, ಆದ್ದರಿಂದ ಹೊಸ ಅಲೆ = {l} + {dl} = <b>{l2} pm</b>.","sw.coE":"ಶಕ್ತಿ (eV ಯಲ್ಲಿ, ಎಲೆಕ್ಟ್ರಾನ್-ವೋಲ್ಟ್: ತುಂಬಾ ಚಿಕ್ಕ ಶಕ್ತಿಯ ಮಾನ): ಮೊದಲು {E1} − ನಂತರ {E2} {eq} <b>{K} eV</b>, ಇದು ಎಲೆಕ್ಟ್ರಾನ್‌ಗೆ ಸಿಕ್ಕಿತು.","sw.coLong":"ಉದ್ದದ ಅಲೆಗಳು ಸ್ವಲ್ಪ ಭಾಗವನ್ನು ಮಾತ್ರ ಕಳೆದುಕೊಳ್ಳುತ್ತವೆ, ಆದ್ದರಿಂದ ಬದಲಾವಣೆ ಗಮನಿಸುವುದು ಕಷ್ಟ.","sw.coTry":"ಮಾಡಿ ನೋಡು: ಕೋನವನ್ನು 180° ಗೆ ಸರಿಸಿ, ಗುಲಾಬಿ \"ಹೊರಗಿನ\" ಅಲೆ (λ′) ಅತಿ ಹೆಚ್ಚು ಹಿಗ್ಗುವುದನ್ನು ನೋಡು.","sw.in_stove":"ವಿದ್ಯುತ್ ಒಲೆಯ ಸುರುಳಿ {T} K ನಲ್ಲಿದೆ (ಕೆಲ್ವಿನ್: ಸಾಧ್ಯವಿರುವ ಅತಿ ತಣ್ಣನೆಯ ಪರಮ ಶೂನ್ಯದಿಂದ ಎಣಿಸುವ ಡಿಗ್ರಿಗಳು; ಅಂದರೆ {tc} °C). ಅದರ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ {A} m² (ಚದರ ಮೀಟರ್).","sw.in_sun":"ಸೂರ್ಯನ ಮೇಲ್ಮೈ {T} K ನಲ್ಲಿದೆ (ಕೆಲ್ವಿನ್: ಸಾಧ್ಯವಿರುವ ಅತಿ ತಣ್ಣನೆಯ ಪರಮ ಶೂನ್ಯದಿಂದ ಎಣಿಸುವ ಡಿಗ್ರಿಗಳು; ಅಂದರೆ {tc} °C). ಅದರ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ {A} m² (ಚದರ ಮೀಟರ್).","sw.in_body":"ಉಷ್ಣ ಕ್ಯಾಮೆರಾದಲ್ಲಿ ಕಾಣುವ ಒಬ್ಬರ ಚರ್ಮ {T} K ನಲ್ಲಿದೆ (ಕೆಲ್ವಿನ್: ಸಾಧ್ಯವಿರುವ ಅತಿ ತಣ್ಣನೆಯ ಪರಮ ಶೂನ್ಯದಿಂದ ಎಣಿಸುವ ಡಿಗ್ರಿಗಳು; ಅಂದರೆ {tc} °C). ಅದರ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ {A} m² (ಚದರ ಮೀಟರ್).","sw.in_bulb":"ಹಳೆಯ ತಂತು ಬಲ್ಬಿನ ತೆಳು ತಂತಿ {T} K ನಲ್ಲಿದೆ (ಕೆಲ್ವಿನ್: ಸಾಧ್ಯವಿರುವ ಅತಿ ತಣ್ಣನೆಯ ಪರಮ ಶೂನ್ಯದಿಂದ ಎಣಿಸುವ ಡಿಗ್ರಿಗಳು; ಅಂದರೆ {tc} °C). ಅದರ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ {A} m² (ಚದರ ಮೀಟರ್).","sw.in_hot":"ಒಂದು ಬಿಸಿ ಮೇಲ್ಮೈ {T} K ನಲ್ಲಿದೆ (ಕೆಲ್ವಿನ್: ಸಾಧ್ಯವಿರುವ ಅತಿ ತಣ್ಣನೆಯ ಪರಮ ಶೂನ್ಯದಿಂದ ಎಣಿಸುವ ಡಿಗ್ರಿಗಳು; ಅಂದರೆ {tc} °C). ಅದರ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ {A} m² (ಚದರ ಮೀಟರ್).","sw.idea":"ಬೆಚ್ಚಗಿರುವ ಎಲ್ಲವೂ <b>ಹೊಳೆಯುತ್ತದೆ</b>: ಬೆಳಕು ಮತ್ತು ಶಾಖದ ಕಿರಣಗಳನ್ನು ಹೊರಸೂಸುತ್ತದೆ. ಎಷ್ಟು ಬಿಸಿಯೋ ಅಷ್ಟು ಹೆಚ್ಚು ಹೊರಸೂಸುತ್ತದೆ, ಅದರ ಅತಿ ಪ್ರಕಾಶಮಾನ ಬಣ್ಣದ ಅಲೆಗಳು ಅಷ್ಟು <b>ಚಿಕ್ಕದಾಗಿ</b> ಇರುತ್ತವೆ: ಕೆಂಪಗೆ ಕಾದು, ನಂತರ ಬಿಳಿಯಾಗಿ, ನಂತರ ನೀಲಿಯಾಗಿ.","sw.regVis":"ಕಾಣುವ ಬೆಳಕು, ಆದ್ದರಿಂದ ಇದು ಚೆನ್ನಾಗಿ ಹೊಳೆಯುತ್ತದೆ","sw.regUv":"ನೇರಳಾತೀತ, ನೇರಳೆಗಿಂತ ಚಿಕ್ಕದು, ನಮ್ಮ ಕಣ್ಣುಗಳು ನೋಡಲಾರವು; ಇದು ನೀಲಿ-ಬಿಳಿಯಾಗಿ ಕಾಣುತ್ತದೆ","sw.regIr1":"ಅವಗೆಂಪು (ನಮ್ಮ ಕಣ್ಣುಗಳು ನೋಡಲಾರದ ಶಾಖದ ಕಿರಣಗಳು), ಕೆಂಪಿನ ಸ್ವಲ್ಪ ಆಚೆ: ಹೆಚ್ಚಿನ ಭಾಗ ಕಾಣದ ಶಾಖ, ಆದರೆ ಹಳದಿ-ಬಿಳಿಯಾಗಿ ಹೊಳೆಯುವಷ್ಟು ಕಾಣುವ ಬೆಳಕೂ ಬರುತ್ತದೆ","sw.regIr2":"ಅವಗೆಂಪು (ನಮ್ಮ ಕಣ್ಣುಗಳು ನೋಡಲಾರದ ಶಾಖದ ಕಿರಣಗಳು); ಸ್ವಲ್ಪ ಭಾಗ ಮಾತ್ರ ಕಾಣುವ ಕೆಂಪು ಬೆಳಕು, ಆದ್ದರಿಂದ ಇದು ಮಂದ ಕೆಂಪಾಗಿ ಹೊಳೆಯುತ್ತದೆ","sw.regIr3":"ಅವಗೆಂಪು (ನಮ್ಮ ಕಣ್ಣುಗಳು ನೋಡಲಾರದ ಶಾಖದ ಕಿರಣಗಳು), ಆದ್ದರಿಂದ ಇದು ನಮಗೆ ಕಾಣುವ ಬೆಳಕನ್ನು ಹೊರಸೂಸುವುದಿಲ್ಲ; ಉಷ್ಣ ಕ್ಯಾಮೆರಾ ಮಾತ್ರ ಇದನ್ನು ನೋಡುತ್ತದೆ","sw.brightNm":"ಅತಿ ಪ್ರಕಾಶಮಾನ ಅಲೆ = 2,898,000 ÷ {T} = <b>{w} nm</b> (ನ್ಯಾನೋಮೀಟರ್: ಮೀಟರ್‌ನ ನೂರು ಕೋಟಿಯ ಒಂದು ಭಾಗ). ಅದು {reg}.","sw.brightUm":"ಅತಿ ಪ್ರಕಾಶಮಾನ ಅಲೆ = 2,898 ÷ {T} = <b>{w} µm</b> (ಮೈಕ್ರೋಮೀಟರ್: ಮೀಟರ್‌ನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ). ಅದು {reg}.","sw.power":"ಪ್ರತಿ m² ನಿಂದ 5.67 × ({T} ÷ 100)⁴ = {M} W (ವ್ಯಾಟ್; ⁴ ಎಂದರೆ ಅದನ್ನು ಅದರಿಂದಲೇ 4 ಬಾರಿ ಗುಣಿಸುವುದು) ಹೊರಬರುತ್ತದೆ. {A} m² ನಿಂದ ಗುಣಿಸಿದರೆ = <b>{P} W</b>. ತಾಪಮಾನವನ್ನು ದ್ವಿಗುಣಗೊಳಿಸಿದರೆ ಶಕ್ತಿ 16 ಪಟ್ಟು ಬೆಳೆಯುತ್ತದೆ.","sw.ifSun":"ನಿಜವಾದ ಸೂರ್ಯನ ಮೇಲ್ಮೈ ಸುಮಾರು 5,800 K, ಆದ್ದರಿಂದ ಇದು ಕೇವಲ ಒಂದು \"ಒಂದು ವೇಳೆ\" ಕಲ್ಪನೆ.","sw.ifBody":"ಜೀವಂತ ದೇಹ ಎಂದಿಗೂ ಇಷ್ಟು ಬಿಸಿಯಾಗಿರಲು ಸಾಧ್ಯವಿಲ್ಲ: ಇದು ಕೇವಲ ಒಂದು \"ಒಂದು ವೇಳೆ\" ಕಲ್ಪನೆ.","sw.ifBulb":"ಬಲ್ಬಿನ ಟಂಗ್‌ಸ್ಟನ್ ತಂತಿ ಸುಮಾರು 3,700 K ಮೇಲೆ ಕರಗುತ್ತದೆ: ಇದು ಕೇವಲ ಒಂದು \"ಒಂದು ವೇಳೆ\" ಕಲ್ಪನೆ.","sw.ifStove":"ಲೋಹದ ಸುರುಳಿ ಇದಕ್ಕಿಂತ ಬಹಳ ಮೊದಲೇ ಕರಗುತ್ತದೆ: ಇದು ಕೇವಲ ಒಂದು \"ಒಂದು ವೇಳೆ\" ಕಲ್ಪನೆ.","sw.safeSun":"ಸೂರ್ಯನನ್ನು ಎಂದಿಗೂ ನೇರವಾಗಿ ನೋಡಬೇಡ, ಒಂದು ಕ್ಷಣವೂ: ಅದು ನಿನ್ನ ಕಣ್ಣುಗಳಿಗೆ ಹಾನಿ ಮಾಡಬಹುದು.","sw.try":"ಮಾಡಿ ನೋಡು: ತಾಪಮಾನವನ್ನು ಏರಿಸಿ, ವಕ್ರರೇಖೆಯ ಮೇಲಿನ λₘₐₓ ಗುರುತು ಎಡಕ್ಕೆ (ಚಿಕ್ಕ ಅಲೆಗಳು) ಸರಿಯುವುದನ್ನು ಮತ್ತು ಹೊಳಪು ಬಿಳಿಯಾಗುವುದನ್ನು ನೋಡು.",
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
