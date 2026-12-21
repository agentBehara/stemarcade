// Electromagnetic Spectrum (c = fλ) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='emspectrum', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const C=3e8, SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'}, UNSUP={'⁰':0,'¹':1,'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6,'⁷':7,'⁸':8,'⁹':9};
const sup=n=>String(n).split('').map(ch=>SUP[ch]||ch).join('');
const sci=x=>{ if(!isFinite(x)||x<=0) return '—'; let e=Math.floor(Math.log10(x)), m=+(x/Math.pow(10,e)).toFixed(2); if(m>=10){ m/=10; e++; } return fmt(m,2)+' × 10'+sup(e); };
const LU=[[1e3,'km'],[1,'m'],[1e-2,'cm'],[1e-3,'mm'],[1e-6,'µm'],[1e-9,'nm'],[1e-12,'pm'],[1e-15,'fm']];
const lam=x=>{ if(!isFinite(x)||x<=0) return '—'; const u=LU.find(([f])=>x>=f*0.9995)||LU[LU.length-1]; return fmt(x/u[0])+' '+u[1]; };
const BANDS=[['radio',1e3,1e9,'#8d6e63'],['micro',1e9,3e11,'#ff8a65'],['ir',3e11,4.3e14,'#e53935'],['vis',4.3e14,7.5e14,null],['uv',7.5e14,3e16,'#7e57c2'],['xray',3e16,3e19,'#42a5f5'],['gamma',3e19,1e22,'#26a69a']];
const bandOf=f=>(BANDS.find(b=>f<b[2])||BANDS[BANDS.length-1])[0];
const SIZE=[[100,'field'],[1,'house'],[0.01,'hand'],[1e-4,'ant'],[1e-6,'cell'],[1e-9,'virus'],[1e-11,'atom'],[0,'nucleus']];
const sizeOf=L=>SIZE.find(([m])=>L>=m)[1];
const HEV=4.136e-15, ev=x=>x>=0.01&&x<1e4?fmt(x,3):sci(x), fxOf=E=>E<0.01?'rot':E<1.65?'vib':E<3.1?'vis':E<12?'uv':'ion';
const visCol=nm=>{ const h=clamp((750-nm)/(750-400),0,1)*270; return `hsl(${h},90%,55%)`; };
const ICON={fm:'📻',micro:'🍲',remote:'📺',xray:'🦴'};
const PRE={k:1e3,m:1e6,g:1e9,t:1e12,p:1e15,e:1e18};
const FRE=/(\d+(?:\.\d+)?)\s*(?:x\s*10\s*\^?\s*(\d+|[⁰¹²³⁴⁵⁶⁷⁸⁹]+)\s*)?([kmgtpe])?\s?(hz|hertz|herz|हर्ट्ज़|हर्ट्ज|హెర్ట్జ్|ஹெர்ட்ஸ்|ಹರ್ಟ್ಜ್)/;
const LRE=/(\d+(?:\.\d+)?)\s*(nm|nanomet\w*|नैनोमीटर|నానోమీటర్|நானோமீட்டர்|ನ್ಯಾನೋಮೀಟರ್|µm|μm|um(?![a-z])|mm(?![a-z])|cm(?![a-z])|km(?![a-z/])|m(?![a-z/]))/;
const LF={nm:1e-9,'µm':1e-6,'μm':1e-6,um:1e-6,mm:1e-3,cm:1e-2,km:1e3,m:1};
TB.topic({
id:ID, subj:'phy', ord:11.2, short:"c = f λ",
hint:[],
route:[{re:"electromagnetic (spectrum|waves?|radiation)|\\bem (waves?|spectrum|radiation)|espectro electromagn|ondas? electromagn|radiaci[oó]n electromagn|microwave|microondas|x-?rays?|rayos? x\\b|c\\s*=\\s*f\\s*(λ|l\\b|lambda)", kw:'emb', s:12}],
formula:'c = f × λ · c = 3 × 10⁸ m/s',
params:{ m:{l:'p.m',u:'',min:1,max:9.99,step:0.01}, e:{l:'p.e',u:'',min:3,max:20,step:1} },
examples:[
  {id:'fm',set:{m:1,e:8}},
  {id:'micro',set:{m:2.45,e:9}},
  {id:'remote',set:{m:3.19,e:14}},
  {id:'xray',set:{m:3,e:18}}
],
calc(p){ const f=clamp(p.m,1,9.99)*Math.pow(10,Math.round(clamp(p.e,3,20))), L=C/f; return {f,L,band:bandOf(f),size:sizeOf(L)}; },
vals(p,r,ex){ return [[tx('v.f'),sci(r.f)+' Hz'],[tx('v.L'),lam(r.L)],[tx('v.band'),tx('b.'+r.band)],[tx('v.size'),tx('sz.'+r.size)],[tx('v.c'),'3 × 10⁸ m/s'],[tx('v.E'),ev(HEV*r.f)+' eV']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const e=Math.round(clamp(p.e,3,20)), m=clamp(p.m,1,9.99), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const fN=r.f<1e12?fmt(r.f):sci(r.f), big=r.f<1e12?fN:S('big',{fN,p:sup(e),e});
  const LN={km:'km',m:'m',cm:'cm',mm:'mm','µm':'um',nm:'nm',pm:'pm',fm:'fm'};
  const Lt=lam(r.L), Lu=Lt.split(' ')[1], own={fm:'radio',micro:'micro',remote:'ir',xray:'xray'}[ex.id];
  out.push(S('ex.'+ex.id,{big,fN}));
  out.push(S('same'));
  out.push(S('wl',{fd:r.f<1e12?fN:'('+fN+')',L:Lt.replace(Lu,LN[Lu]?S('u.'+LN[Lu]):Lu),sz:tx('sz.'+r.size)}));
  out.push(S(r.band!==own?'not.'+ex.id:'band',{b:tx('b.'+r.band)})+' '+tx('t2.'+r.band));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{f:sci(r.f),L:lam(r.L),s:tx('sz.'+r.size)}), tx('t2.'+r.band), tx('t3',{L2:lam(r.L/2)}), tx('t4.'+ex.id), tx('t5',{f:sci(r.f)}), tx('t6'), tx('t7',{E:ev(HEV*r.f),fx:tx('fx.'+fxOf(HEV*r.f))})]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, T=done?0:t, ink=THEME.ink;
  sky(c,W,H);
  // spectrum bar on a log scale of frequency, 10³ … 10²¹ Hz
  const bx=60, bw=840, by=350, bh=46, X=f=>bx+bw*(Math.log10(f)-3)/18;
  BANDS.forEach(([k,a,b,col])=>{ const x1=X(Math.max(a,1e3)), x2=X(Math.min(b,1e21));
    if(col){ c.fillStyle=col; c.fillRect(x1,by,x2-x1,bh); } else { const g=c.createLinearGradient(x1,0,x2,0); ['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa'].forEach((cc,i)=>g.addColorStop(i/5,cc)); c.fillStyle=g; c.fillRect(x1,by,x2-x1,bh); } });
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(bx,by,bw,bh);
  BANDS.forEach(([k,a,b],i)=>{ const xm=(X(Math.max(a,1e3))+X(Math.min(b,1e21)))/2; const on=k===r.band;
    label(c,tx('b.'+k),xm,k==='vis'?by-58:by+bh+(i%2?44:20),on?THEME.gold:THEME.muted,on?14:12); });
  c.strokeStyle=THEME.muted; c.lineWidth=1; c.beginPath(); const xv=X(6e14); c.moveTo(xv,by-46); c.lineTo(xv,by); c.stroke();
  // wavelength scale under the bar
  c.font='700 12px '+CF; c.textAlign='center'; c.textBaseline='top';
  [[1e3,'1 km'],[1,'1 m'],[1e-3,'1 mm'],[1e-6,'1 µm'],[1e-9,'1 nm'],[1e-12,'1 pm']].forEach(([L,s])=>{ const x=X(C/L); c.strokeStyle=THEME.muted; c.beginPath(); c.moveTo(x,by+bh); c.lineTo(x,by+bh+6); c.stroke(); c.fillStyle=THEME.muted; c.fillText(s,x,by+bh+62); });
  label(c,'λ',bx-26,by+bh+68,THEME.muted,13); label(c,'f',bx-26,by+bh/2,THEME.muted,13);
  c.font='700 12px '+CF; c.textBaseline='bottom'; c.fillStyle=THEME.muted; [3,6,9,12,15,18,21].forEach(e=>{ c.fillText('10'+sup(e),X(Math.pow(10,e)),by-2); });
  // the board's frequency: marker on the bar
  const mx=X(r.f), bob=done?0:3*Math.sin(T*4);
  c.fillStyle=THEME.gold; c.beginPath(); c.moveTo(mx,by-6+bob); c.lineTo(mx-11,by-24+bob); c.lineTo(mx+11,by-24+bob); c.closePath(); c.fill();
  c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(mx,by); c.lineTo(mx,by+bh); c.stroke();
  // a wave whose drawn wavelength follows λ (log scale), travelling at the same speed for every band
  const wx=170, ww=460, wy=200, A=46, lp=clamp(18+(Math.log10(r.L)+13)/19*300,18,320);
  const col=r.band==='vis'?visCol(r.L*1e9):(BANDS.find(b=>b[0]===r.band)[3]);
  c.strokeStyle=col; c.lineWidth=3.5; c.beginPath(); const ph=done?0:T*120;
  for(let i=0;i<=230;i++){ const x=wx+ww*i/230, y=wy-A*Math.sin(2*Math.PI*(x-wx-ph)/lp); if(i) c.lineTo(x,y); else c.moveTo(x,y); } c.stroke();
  // B oscillates at right angles to E (drawn in perspective as a slanted, flatter wave): the wave is transverse
  c.strokeStyle=THEME.vel; c.lineWidth=2; c.setLineDash([5,4]); c.beginPath();
  for(let i=0;i<=230;i++){ const x=wx+ww*i/230, s=Math.sin(2*Math.PI*(x-wx-ph)/lp); if(i) c.lineTo(x+0.45*A*s,wy+0.3*A*s); else c.moveTo(x+0.45*A*s,wy+0.3*A*s); } c.stroke(); c.setLineDash([]);
  label(c,'E',wx-14,wy-A,col||ink,15); label(c,'B',wx-14,wy+A*0.45,THEME.vel,15); label(c,'E ⟂ B ⟂ c',wx+ww/2,wy-A-22,THEME.muted,13);
  arrow(c,wx+ww+10,wy,wx+ww+60,wy,THEME.vel,null,3); label(c,'c',wx+ww+36,wy-22,THEME.vel,14);
  const lx=wx+20; c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(lx,wy+A+16); c.lineTo(lx+Math.min(lp,ww-40),wy+A+16); c.stroke();
  label(c,'λ = '+lam(r.L),lx+Math.min(lp,ww-40)/2,wy+A+36,ink,15);
  c.font='72px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(ICON[ex.id]||'📡',90,wy);
  label(c,tx('b.'+r.band),90,wy+66,THEME.gold,14);
  readout(c,['f = '+sci(r.f)+' Hz','λ = c ÷ f = '+lam(r.L),'E = h f = '+ev(HEV*r.f)+' eV'],W-300,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{f:sci(r.f)}),steps:['λ = c ÷ f',`λ = 3 × 10⁸ ÷ ${sci(r.f)} = ${lam(r.L)}`,tx('b.'+r.band)],ans:`λ = ${lam(r.L)} · ${tx('b.'+r.band)}`};
  const f2=pick([90,100,120,150,75]);
  const q2={q:tx('q2',{f:f2}),steps:['λ = c ÷ f',`λ = 3 × 10⁸ ÷ (${f2} × 10⁶)`],ans:`λ = ${fmt(300/f2)} m`};
  const f3=pick([2.5,3,2,1.5]), L3=30/f3;
  const q3={q:tx('q3',{f:f3}),steps:['λ = c ÷ f',`λ = 3 × 10⁸ ÷ (${f3} × 10⁹) = ${fmt(L3)} cm`,`λ ÷ 2 = ${fmt(L3/2)} cm`],ans:tx('a3',{L:fmt(L3),h:fmt(L3/2)})};
  const a4=pick([[600,'nm'],[0.5,'m'],[1,'cm'],[0.1,'nm'],[940,'nm'],[3,'m']]), L4=a4[0]*LF[a4[1]];
  const q4={q:tx('q4',{L:a4[0],u:a4[1]}),steps:['f = c ÷ λ',`f = 3 × 10⁸ ÷ ${sci(L4)}`],ans:`f = ${sci(C/L4)} Hz · ${tx('b.'+bandOf(C/L4))}`};
  const A5=pick([0.01,0.02,0.05,0.1]), k5=pick([1,2,4,5]), I5=8.85*A5*k5;
  const q5={q:tx('q5',{A:A5,k:k5}),steps:[tx('s5'),'I_d = ε₀ A (dE/dt)',`I_d = 8.85 × 10⁻¹² × ${A5} × ${k5} × 10¹² = ${fmt(I5,3)} A`],ans:`I_d ≈ ${fmt(I5,3)} A`};
  const b6=pick([1,2,3,5,10]);
  const q6={q:tx('q6',{b:b6}),steps:['E₀ = c B₀',`E₀ = 3 × 10⁸ × ${b6} × 10⁻⁸`,tx('s6')],ans:`E₀ = ${fmt(3*b6)} V/m`};
  const P7=pick([[2.45e9,1.5e15],[1e8,3e16],[3e13,1.2e15],[6e14,3e18]]), E1=HEV*P7[0], E2=HEV*P7[1], B7=pick([3,4,5]);
  const q7={q:tx('q7',{f1:sci(P7[0]),f2:sci(P7[1]),B:B7}),steps:['E = h f, h = 4.14 × 10⁻¹⁵ eV·s',`E₁ = 4.14 × 10⁻¹⁵ × ${sci(P7[0])} = ${ev(E1)} eV`,`E₂ = 4.14 × 10⁻¹⁵ × ${sci(P7[1])} = ${ev(E2)} eV`],ans:tx(E2>=B7?'a7':'a7n',{E:ev(E2),B:B7})};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  let f=null, m;
  if((m=FRE.exec(q))){ let v=+m[1]; if(m[2]) v*=Math.pow(10,/^\d+$/.test(m[2])?+m[2]:+m[2].split('').map(ch=>UNSUP[ch]).join('')); if(m[3]) v*=PRE[m[3]]; f=v; }
  else if((m=LRE.exec(q))){ const L=+m[1]*(LF[m[2]]||(/^n|न|న|ந|ನ/.test(m[2])?1e-9:1)); if(L>0) f=C/L; }
  if(f&&f>0){ let e=Math.floor(Math.log10(f)+1e-9), mm=Math.round(f/Math.pow(10,e)*100)/100; if(mm>=10){ mm/=10; e++; }
    e=clamp(e,3,20); setP('e',e,'f = '+sci(mm*Math.pow(10,e))+' Hz'); setP('m',mm,'λ = '+lam(C/(mm*Math.pow(10,e))));
    nums.forEach(n=>{ if(m&&(n.v===+m[1]||String(n.v)===m[2])) n.kind='used'; }); }
},
tests:[
  ["en","electromagnetic spectrum: FM radio station at 100 MHz","fm",{"m":1,"e":8}],
  ["en","microwave oven at 2.45 GHz: what is the wavelength?","micro",{"m":2.45,"e":9}],
  ["en","TV remote infrared at 940 nm, where is it on the electromagnetic spectrum?","remote",{"m":3.19,"e":14}],
  ["en","hospital X-ray of wavelength 0.1 nm","xray",{"m":3,"e":18}],
  ["en","EM waves: c = fλ for 3 x 10^18 Hz","xray",{"m":3,"e":18}],
  ["es","espectro electromagnético: emisora FM de radio a 100 MHz","fm",{"m":1,"e":8}],
  ["es","horno de microondas a 2.45 GHz","micro",{"m":2.45,"e":9}],
  ["hi","विद्युतचुंबकीय स्पेक्ट्रम: माइक्रोवेव ओवन 2.45 GHz","micro",{"m":2.45,"e":9}],
  ["hi","अस्पताल की एक्स-किरण, तरंगदैर्ध्य 0.1 nm","xray",{"m":3,"e":18}],
  ["te","విద్యుదయస్కాంత వర్ణపటం: టీవీ రిమోట్ పరారుణ 940 nm","remote",{"m":3.19,"e":14}],
  ["te","ఎఫ్ఎం రేడియో 100 MHz, విద్యుదయస్కాంత తరంగం","fm",{"m":1,"e":8}],
  ["ta","மின்காந்த நிறமாலை: நுண்ணலை அடுப்பு 2.45 GHz","micro",{"m":2.45,"e":9}],
  ["ta","மருத்துவமனை எக்ஸ்-கதிர் 0.1 nm","xray",{"m":3,"e":18}],
  ["kn","ವಿದ್ಯುತ್ಕಾಂತೀಯ ರೋಹಿತ: ಟಿವಿ ರಿಮೋಟ್ ಅವಗೆಂಪು 940 nm","remote",{"m":3.19,"e":14}],
  ["kn","ಎಫ್ಎಂ ರೇಡಿಯೋ 100 MHz, ವಿದ್ಯುತ್ಕಾಂತೀಯ ತರಂಗ","fm",{"m":1,"e":8}]
],
i18n:{
 en:{
  "sw.big":"{fN} (10{p} means 1 with {e} zeros after it)","sw.u.km":"km (kilometres)","sw.u.m":"m (metres)","sw.u.cm":"cm (centimetres)","sw.u.mm":"mm (millimetres)","sw.u.um":"µm (micrometres: millionths of a metre)","sw.u.nm":"nm (nanometres: billionths of a metre)","sw.u.pm":"pm (picometres: trillionths of a metre)","sw.u.fm":"fm (femtometres: tiny, the size of an atom's centre)","sw.ex.fm":"An FM radio station sends out waves. The waves shake {big} times each second: the <b>frequency</b> is {fN} Hz (hertz: waves per second).","sw.ex.micro":"A microwave oven heats food with invisible waves. The waves shake {big} times each second: the <b>frequency</b> is {fN} Hz (hertz: waves per second).","sw.ex.remote":"A TV remote flashes an invisible light to the TV. The waves shake {big} times each second: the <b>frequency</b> is {fN} Hz (hertz: waves per second).","sw.ex.xray":"A hospital X-ray machine takes a picture of bones. The waves shake {big} times each second: the <b>frequency</b> is {fN} Hz (hertz: waves per second).","sw.same":"Radio, light, X-rays and the rest are all the <b>same kind of wave</b>: they travel at the speed of light, 300,000,000 m/s, and differ only in how fast they shake.","sw.wl":"Wavelength (the length of one wave) = speed ÷ frequency = 300,000,000 ÷ {fd} = <b>{L}</b>, about the size of {sz}.","sw.band":"That puts it in the <b>{b}</b> part of the spectrum.","sw.not.fm":"That puts it in the <b>{b}</b> part of the spectrum (no longer what a real radio station uses).","sw.not.micro":"That puts it in the <b>{b}</b> part of the spectrum (no longer what a real microwave oven uses).","sw.not.remote":"That puts it in the <b>{b}</b> part of the spectrum (no longer what a real TV remote uses).","sw.not.xray":"That puts it in the <b>{b}</b> part of the spectrum (no longer what a real X-ray machine uses).","sw.try":"Try it: raise the \"power of 10\" slider by 1 and watch the wavelength get 10 times shorter.",
  "name":"Electromagnetic Spectrum (c = fλ)",
  "fsub":"all electromagnetic waves travel at c = 3 × 10⁸ m/s in vacuum; higher frequency means shorter wavelength",
  "idea":"Radio, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays are all the same kind of wave: electric and magnetic fields travelling at the speed of light. They differ only in frequency and wavelength, and c = f × λ links the two.",
  "p.m":"frequency: number","p.e":"frequency: power of 10",
  "ex.fm":"📻 FM radio station","ex.micro":"🍲 Microwave oven in the kitchen","ex.remote":"📺 TV remote (infrared)","ex.xray":"🦴 X-ray at the hospital",
  "v.f":"frequency f","v.L":"wavelength λ","v.band":"part of the spectrum","v.size":"λ is about the size of","v.c":"speed c",
  "b.radio":"radio waves","b.micro":"microwaves","b.ir":"infrared","b.vis":"visible light","b.uv":"ultraviolet","b.xray":"X-rays","b.gamma":"gamma rays",
  "sz.field":"a playground or more","sz.house":"a house or a person","sz.hand":"a hand or a coin","sz.ant":"an ant or a grain of sand","sz.cell":"a cell or a speck of dust","sz.virus":"a virus or a molecule","sz.atom":"an atom","sz.nucleus":"an atomic nucleus",
  "t1":"Frequency {f} Hz, so λ = c ÷ f = {L}: about the size of {s}.",
  "t2.radio":"Radio waves are the longest. They carry FM, TV and phone signals and pass easily around buildings.",
  "t2.micro":"Microwaves are used for mobile phones, Wi-Fi, satellite links and microwave ovens, which make water molecules in food jiggle.",
  "t2.ir":"Infrared is felt as heat. Remote controls, night cameras and the warmth from the Sun or a fire use it.",
  "t2.vis":"Visible light is the tiny band our eyes detect: red has the longest wavelength, violet the shortest.",
  "t2.uv":"Ultraviolet from the Sun tans and burns skin and helps the body make vitamin D. Sunscreen and shade protect us.",
  "t2.xray":"X-rays pass through soft tissue but are stopped by bone, so they show bones on a film. Doses are kept small and staff stand behind shields.",
  "t2.gamma":"Gamma rays have the highest frequency and energy. They come from radioactive nuclei and are used to sterilise medical tools.",
  "t3":"Ask: if the frequency doubles, what happens to the wavelength? (It halves, to {L2}, because the speed c stays the same.)",
  "t4.fm":"FM stations broadcast at about 88–108 × 10⁶ Hz, so their waves are about 3 m long. A car aerial is about a quarter of that.",
  "t4.micro":"A microwave oven works at about 2.45 × 10⁹ Hz (λ ≈ 12 cm). The metal mesh in the door has holes much smaller than 12 cm, so the waves stay inside.",
  "t4.remote":"A TV remote flashes infrared at about 940 nm, just too long for our eyes to see. Many phone cameras can show the flashing.",
  "t4.xray":"An X-ray at the hospital uses wavelengths around 0.01–1 nm. This is general information only: imaging is decided by doctors.",
  "q1":"On the board: an electromagnetic wave of frequency {f} Hz. Find its wavelength and name its part of the spectrum.",
  "q2":"An FM radio station broadcasts at {f} × 10⁶ Hz. What is the wavelength of its waves?",
  "q3":"A microwave oven works at {f} × 10⁹ Hz. Find the wavelength in cm. The hot spots inside are half a wavelength apart: how far apart are they?",
  "a3":"λ = {L} cm; hot spots {h} cm apart",
  "q4":"An electromagnetic wave has a wavelength of {L} {u}. Find its frequency and its part of the spectrum.",
  "t5":"EM waves are transverse: the electric field E and the magnetic field B oscillate {f} times a second, at right angles to each other and to the direction of travel. Their peak values are linked by E₀ = c B₀, and only transverse waves can be polarised.",
  "t6":"Maxwell's displacement current: between the plates of a charging capacitor no charge flows, yet a changing electric field there makes a magnetic field just like a current, I_d = ε₀ dΦ_E/dt. A changing E makes B and a changing B makes E, so the two keep each other going and travel as a light wave.",
  "v.E":"energy of one photon","t7":"Each photon carries E = hf = {E} eV. Breaking a chemical bond in skin or DNA needs about 3–5 eV, so the effect on matter depends on the photon, not just the brightness: {fx}","fx.rot":"radio and microwave photons are far too weak to break bonds; they only make molecules turn and jiggle, which warms the material (a microwave oven heats food this way).","fx.vib":"infrared photons make molecules vibrate faster: we feel them as heat, but they cannot break bonds.","fx.vis":"visible photons can lift electrons to higher levels: this drives vision and photosynthesis, but hardly breaks bonds.","fx.uv":"ultraviolet photons can break bonds in skin and DNA: sunburn, eye damage and a higher skin-cancer risk; sunscreen and sunglasses block them.","fx.ion":"X-ray and gamma photons knock electrons out of atoms (ionising radiation) and can damage cells deep inside the body, so doses are kept as low as possible and staff stand behind shielding.","q7":"Photon 1 has f = {f1} Hz and photon 2 has f = {f2} Hz. Using E = hf, find the energy of each in eV. Can either break a {B} eV chemical bond?","a7":"Only photon 2 ({E} eV) can break a {B} eV bond; photon 1 only warms the material.","a7n":"Neither: even photon 2 has only {E} eV, less than {B} eV.",
  "q5":"A parallel-plate capacitor with plates of area {A} m² is charging. The electric field between the plates grows at {k} × 10¹² V/(m·s). Find the displacement current between the plates.",
  "s5":"the electric flux is Φ_E = E A, so dΦ_E/dt = A dE/dt",
  "q6":"In an electromagnetic wave the peak magnetic field is B₀ = {b} × 10⁻⁸ T. Find the peak electric field E₀.",
  "s6":"E and B are in phase, at right angles to each other and to the direction of travel"
 },
 es:{
  "sw.big":"{fN} (10{p} significa un 1 seguido de {e} ceros)","sw.u.km":"km (kilómetros)","sw.u.m":"m (metros)","sw.u.cm":"cm (centímetros)","sw.u.mm":"mm (milímetros)","sw.u.um":"µm (micrómetros: millonésimas de metro)","sw.u.nm":"nm (nanómetros: milmillonésimas de metro)","sw.u.pm":"pm (picómetros: billonésimas de metro)","sw.u.fm":"fm (femtómetros: diminutos, del tamaño del centro de un átomo)","sw.ex.fm":"Una emisora de radio FM envía ondas. Las ondas vibran {big} veces cada segundo: la <b>frecuencia</b> es {fN} Hz (hercios: ondas por segundo).","sw.ex.micro":"Un horno de microondas calienta la comida con ondas invisibles. Las ondas vibran {big} veces cada segundo: la <b>frecuencia</b> es {fN} Hz (hercios: ondas por segundo).","sw.ex.remote":"El control remoto de la tele lanza una luz invisible hacia el televisor. Las ondas vibran {big} veces cada segundo: la <b>frecuencia</b> es {fN} Hz (hercios: ondas por segundo).","sw.ex.xray":"Una máquina de rayos X del hospital toma una foto de los huesos. Las ondas vibran {big} veces cada segundo: la <b>frecuencia</b> es {fN} Hz (hercios: ondas por segundo).","sw.same":"La radio, la luz, los rayos X y las demás son todas el <b>mismo tipo de onda</b>: viajan a la velocidad de la luz, 300,000,000 m/s, y solo se diferencian en lo rápido que vibran.","sw.wl":"Longitud de onda (lo que mide una onda) = velocidad ÷ frecuencia = 300,000,000 ÷ {fd} = <b>{L}</b>, más o menos como {sz}.","sw.band":"Eso la pone en la parte de <b>{b}</b> del espectro.","sw.not.fm":"Eso la pone en la parte de <b>{b}</b> del espectro (ya no es lo que usa una emisora de radio real).","sw.not.micro":"Eso la pone en la parte de <b>{b}</b> del espectro (ya no es lo que usa un horno de microondas real).","sw.not.remote":"Eso la pone en la parte de <b>{b}</b> del espectro (ya no es lo que usa un control remoto real).","sw.not.xray":"Eso la pone en la parte de <b>{b}</b> del espectro (ya no es lo que usa una máquina de rayos X real).","sw.try":"Pruébalo: sube 1 el control de \"potencia de 10\" y mira cómo la longitud de onda se hace 10 veces más corta.",
  "name":"Espectro electromagnético (c = fλ)",
  "fsub":"todas las ondas electromagnéticas viajan a c = 3 × 10⁸ m/s en el vacío; a mayor frecuencia, menor longitud de onda",
  "idea":"Las ondas de radio, las microondas, el infrarrojo, la luz visible, el ultravioleta, los rayos X y los rayos gamma son el mismo tipo de onda: campos eléctricos y magnéticos que viajan a la velocidad de la luz. Solo cambian la frecuencia y la longitud de onda, unidas por c = f × λ.",
  "p.m":"frecuencia: número","p.e":"frecuencia: potencia de 10",
  "ex.fm":"📻 Emisora de radio FM","ex.micro":"🍲 Horno de microondas en la cocina","ex.remote":"📺 Control remoto del televisor (infrarrojo)","ex.xray":"🦴 Radiografía en el hospital",
  "v.f":"frecuencia f","v.L":"longitud de onda λ","v.band":"parte del espectro","v.size":"λ mide más o menos como","v.c":"velocidad c",
  "b.radio":"ondas de radio","b.micro":"microondas","b.ir":"infrarrojo","b.vis":"luz visible","b.uv":"ultravioleta","b.xray":"rayos X","b.gamma":"rayos gamma",
  "sz.field":"un patio de recreo o más","sz.house":"una casa o una persona","sz.hand":"una mano o una moneda","sz.ant":"una hormiga o un grano de arena","sz.cell":"una célula o una mota de polvo","sz.virus":"un virus o una molécula","sz.atom":"un átomo","sz.nucleus":"un núcleo atómico",
  "t1":"Frecuencia {f} Hz, así que λ = c ÷ f = {L}: más o menos como {s}.",
  "t2.radio":"Las ondas de radio son las más largas. Llevan las señales de FM, televisión y teléfono y rodean fácilmente los edificios.",
  "t2.micro":"Las microondas se usan en teléfonos móviles, wifi, enlaces por satélite y hornos de microondas, que hacen vibrar las moléculas de agua de la comida.",
  "t2.ir":"El infrarrojo se siente como calor. Lo usan los controles remotos, las cámaras nocturnas y el calor del Sol o del fuego.",
  "t2.vis":"La luz visible es la banda diminuta que detectan nuestros ojos: el rojo tiene la mayor longitud de onda y el violeta la menor.",
  "t2.uv":"El ultravioleta del Sol broncea y quema la piel y ayuda al cuerpo a producir vitamina D. El protector solar y la sombra nos protegen.",
  "t2.xray":"Los rayos X atraviesan los tejidos blandos pero los huesos los frenan, por eso muestran los huesos en una placa. Las dosis son pequeñas y el personal se protege tras pantallas.",
  "t2.gamma":"Los rayos gamma tienen la mayor frecuencia y energía. Salen de núcleos radiactivos y se usan para esterilizar material médico.",
  "t3":"Pregunta: si la frecuencia se duplica, ¿qué le pasa a la longitud de onda? (Se reduce a la mitad, a {L2}, porque la velocidad c no cambia.)",
  "t4.fm":"Las emisoras FM emiten entre unos 88 y 108 × 10⁶ Hz, así que sus ondas miden unos 3 m. La antena de un coche mide más o menos un cuarto de eso.",
  "t4.micro":"Un horno de microondas funciona a unos 2,45 × 10⁹ Hz (λ ≈ 12 cm). La rejilla metálica de la puerta tiene agujeros mucho menores que 12 cm, así que las ondas se quedan dentro.",
  "t4.remote":"El control remoto del televisor emite destellos infrarrojos de unos 940 nm, demasiado largos para nuestros ojos. Muchas cámaras de teléfono sí muestran los destellos.",
  "t4.xray":"Una radiografía en el hospital usa longitudes de onda de unos 0,01–1 nm. Es solo información general: las pruebas de imagen las decide el personal médico.",
  "q1":"En la pizarra: una onda electromagnética de frecuencia {f} Hz. Halla su longitud de onda y di a qué parte del espectro pertenece.",
  "q2":"Una emisora de radio FM emite a {f} × 10⁶ Hz. ¿Cuál es la longitud de onda de sus ondas?",
  "q3":"Un horno de microondas funciona a {f} × 10⁹ Hz. Halla la longitud de onda en cm. Los puntos calientes están separados media longitud de onda: ¿a qué distancia están?",
  "a3":"λ = {L} cm; puntos calientes a {h} cm",
  "q4":"Una onda electromagnética tiene una longitud de onda de {L} {u}. Halla su frecuencia y su parte del espectro.",
  "t5":"Las ondas electromagnéticas son transversales: el campo eléctrico E y el campo magnético B oscilan {f} veces por segundo, perpendiculares entre sí y a la dirección de avance. Sus valores máximos cumplen E₀ = c B₀, y solo las ondas transversales se pueden polarizar.",
  "t6":"Corriente de desplazamiento de Maxwell: entre las placas de un condensador que se carga no pasa carga, pero el campo eléctrico que cambia allí crea un campo magnético igual que una corriente, I_d = ε₀ dΦ_E/dt. Un E variable crea B y un B variable crea E: se mantienen el uno al otro y viajan como onda de luz.",
  "v.E":"energía de un fotón","t7":"Cada fotón lleva E = hf = {E} eV. Romper un enlace químico de la piel o del ADN requiere unos 3–5 eV, así que el efecto sobre la materia depende del fotón, no solo del brillo: {fx}","fx.rot":"los fotones de radio y microondas son demasiado débiles para romper enlaces; solo hacen girar y agitarse a las moléculas, lo que calienta el material (así calienta la comida un microondas).","fx.vib":"los fotones infrarrojos hacen vibrar más rápido a las moléculas: los sentimos como calor, pero no rompen enlaces.","fx.vis":"los fotones visibles pueden subir electrones a niveles más altos: así funcionan la visión y la fotosíntesis, pero casi no rompen enlaces.","fx.uv":"los fotones ultravioleta pueden romper enlaces de la piel y del ADN: quemaduras solares, daño ocular y más riesgo de cáncer de piel; el protector solar y las gafas de sol los bloquean.","fx.ion":"los fotones de rayos X y gamma arrancan electrones de los átomos (radiación ionizante) y pueden dañar células dentro del cuerpo, por eso las dosis se mantienen lo más bajas posible y el personal se protege tras un blindaje.","q7":"El fotón 1 tiene f = {f1} Hz y el fotón 2 tiene f = {f2} Hz. Con E = hf, halla la energía de cada uno en eV. ¿Puede alguno romper un enlace químico de {B} eV?","a7":"Solo el fotón 2 ({E} eV) puede romper un enlace de {B} eV; el fotón 1 solo calienta el material.","a7n":"Ninguno: incluso el fotón 2 tiene solo {E} eV, menos de {B} eV.",
  "q5":"Un condensador de placas paralelas de área {A} m² se está cargando. El campo eléctrico entre las placas crece a razón de {k} × 10¹² V/(m·s). Halla la corriente de desplazamiento entre las placas.",
  "s5":"el flujo eléctrico es Φ_E = E A, así que dΦ_E/dt = A dE/dt",
  "q6":"En una onda electromagnética el campo magnético máximo es B₀ = {b} × 10⁻⁸ T. Halla el campo eléctrico máximo E₀.",
  "s6":"E y B van en fase, perpendiculares entre sí y a la dirección de avance"
 },
 hi:{
  "sw.big":"{fN} (10{p} का मतलब है 1 के बाद {e} शून्य)","sw.u.km":"km (किलोमीटर)","sw.u.m":"m (मीटर)","sw.u.cm":"cm (सेंटीमीटर)","sw.u.mm":"mm (मिलीमीटर)","sw.u.um":"µm (माइक्रोमीटर: मीटर का दस लाखवाँ भाग)","sw.u.nm":"nm (नैनोमीटर: मीटर का अरबवाँ भाग)","sw.u.pm":"pm (पिकोमीटर: मीटर का खरबवाँ भाग)","sw.u.fm":"fm (फेम्टोमीटर: बहुत छोटा, परमाणु के केंद्र जितना)","sw.ex.fm":"एक एफएम रेडियो स्टेशन तरंगें भेजता है। तरंगें हर सेकंड {big} बार काँपती हैं: <b>आवृत्ति</b> {fN} Hz है (हर्ट्ज़: हर सेकंड तरंगें)।","sw.ex.micro":"माइक्रोवेव ओवन अदृश्य तरंगों से खाना गरम करता है। तरंगें हर सेकंड {big} बार काँपती हैं: <b>आवृत्ति</b> {fN} Hz है (हर्ट्ज़: हर सेकंड तरंगें)।","sw.ex.remote":"टीवी रिमोट टीवी की ओर एक अदृश्य रोशनी चमकाता है। तरंगें हर सेकंड {big} बार काँपती हैं: <b>आवृत्ति</b> {fN} Hz है (हर्ट्ज़: हर सेकंड तरंगें)।","sw.ex.xray":"अस्पताल की एक्स-किरण मशीन हड्डियों का चित्र लेती है। तरंगें हर सेकंड {big} बार काँपती हैं: <b>आवृत्ति</b> {fN} Hz है (हर्ट्ज़: हर सेकंड तरंगें)।","sw.same":"रेडियो, प्रकाश, एक्स-किरणें और बाकी सब <b>एक ही तरह की तरंगें</b> हैं: वे प्रकाश की चाल, 300,000,000 m/s, से चलती हैं और बस इसमें अलग हैं कि कितनी तेज़ी से काँपती हैं।","sw.wl":"तरंगदैर्ध्य (एक तरंग की लंबाई) = चाल ÷ आवृत्ति = 300,000,000 ÷ {fd} = <b>{L}</b>, लगभग {sz} जितना।","sw.band":"इससे यह स्पेक्ट्रम के <b>{b}</b> भाग में आती है।","sw.not.fm":"इससे यह स्पेक्ट्रम के <b>{b}</b> भाग में आती है (असली रेडियो स्टेशन अब इसका उपयोग नहीं करता)।","sw.not.micro":"इससे यह स्पेक्ट्रम के <b>{b}</b> भाग में आती है (असली माइक्रोवेव ओवन अब इसका उपयोग नहीं करता)।","sw.not.remote":"इससे यह स्पेक्ट्रम के <b>{b}</b> भाग में आती है (असली टीवी रिमोट अब इसका उपयोग नहीं करता)।","sw.not.xray":"इससे यह स्पेक्ट्रम के <b>{b}</b> भाग में आती है (असली एक्स-किरण मशीन अब इसका उपयोग नहीं करती)।","sw.try":"करके देखिए: \"10 की घात\" वाला स्लाइडर 1 बढ़ाइए और तरंगदैर्ध्य को 10 गुना छोटा होते देखिए।",
  "name":"विद्युतचुंबकीय स्पेक्ट्रम (c = fλ)",
  "fsub":"सभी विद्युतचुंबकीय तरंगें निर्वात में c = 3 × 10⁸ m/s से चलती हैं; आवृत्ति जितनी अधिक, तरंगदैर्ध्य उतना छोटा",
  "idea":"रेडियो तरंगें, सूक्ष्म तरंगें, अवरक्त, दृश्य प्रकाश, पराबैंगनी, एक्स-किरणें और गामा किरणें एक ही प्रकार की तरंगें हैं: प्रकाश की चाल से चलते विद्युत और चुंबकीय क्षेत्र। इनमें केवल आवृत्ति और तरंगदैर्ध्य का अंतर है, जिन्हें c = f × λ जोड़ता है।",
  "p.m":"आवृत्ति: संख्या","p.e":"आवृत्ति: 10 की घात",
  "ex.fm":"📻 एफएम रेडियो स्टेशन","ex.micro":"🍲 रसोई में माइक्रोवेव ओवन","ex.remote":"📺 टीवी रिमोट (अवरक्त)","ex.xray":"🦴 अस्पताल में एक्स-किरण",
  "v.f":"आवृत्ति f","v.L":"तरंगदैर्ध्य λ","v.band":"स्पेक्ट्रम का भाग","v.size":"λ लगभग इतना बड़ा है","v.c":"चाल c",
  "b.radio":"रेडियो तरंगें","b.micro":"सूक्ष्म तरंगें","b.ir":"अवरक्त","b.vis":"दृश्य प्रकाश","b.uv":"पराबैंगनी","b.xray":"एक्स-किरणें","b.gamma":"गामा किरणें",
  "sz.field":"खेल का मैदान या उससे बड़ा","sz.house":"एक घर या एक व्यक्ति","sz.hand":"एक हथेली या सिक्का","sz.ant":"एक चींटी या रेत का कण","sz.cell":"एक कोशिका या धूल का कण","sz.virus":"एक विषाणु या अणु","sz.atom":"एक परमाणु","sz.nucleus":"एक परमाणु नाभिक",
  "t1":"आवृत्ति {f} Hz है, इसलिए λ = c ÷ f = {L}: लगभग {s} जितना।",
  "t2.radio":"रेडियो तरंगें सबसे लंबी होती हैं। ये एफएम, टीवी और फोन के संकेत ले जाती हैं और इमारतों के चारों ओर आसानी से मुड़ जाती हैं।",
  "t2.micro":"सूक्ष्म तरंगें मोबाइल फोन, वाई-फ़ाई, उपग्रह संपर्क और माइक्रोवेव ओवन में काम आती हैं, जो भोजन के जल-अणुओं को हिलाती हैं।",
  "t2.ir":"अवरक्त को हम ऊष्मा के रूप में महसूस करते हैं। रिमोट कंट्रोल, रात के कैमरे और सूर्य या आग की गर्मी इसी से हैं।",
  "t2.vis":"दृश्य प्रकाश वह छोटा-सा भाग है जिसे हमारी आँखें देखती हैं: लाल का तरंगदैर्ध्य सबसे लंबा, बैंगनी का सबसे छोटा।",
  "t2.uv":"सूर्य की पराबैंगनी किरणें त्वचा को साँवला करती और जलाती हैं, और शरीर में विटामिन D बनाने में मदद करती हैं। सनस्क्रीन और छाया हमें बचाते हैं।",
  "t2.xray":"एक्स-किरणें कोमल ऊतकों से निकल जाती हैं पर हड्डी उन्हें रोकती है, इसलिए फ़िल्म पर हड्डियाँ दिखती हैं। मात्रा कम रखी जाती है और कर्मचारी आड़ के पीछे खड़े होते हैं।",
  "t2.gamma":"गामा किरणों की आवृत्ति और ऊर्जा सबसे अधिक है। ये रेडियोधर्मी नाभिकों से निकलती हैं और चिकित्सा उपकरणों को रोगाणुरहित करने में काम आती हैं।",
  "t3":"पूछिए: आवृत्ति दोगुनी हो तो तरंगदैर्ध्य का क्या होगा? (आधा, यानी {L2}, क्योंकि चाल c वही रहती है।)",
  "t4.fm":"एफएम स्टेशन लगभग 88–108 × 10⁶ Hz पर प्रसारण करते हैं, इसलिए उनकी तरंगें लगभग 3 m लंबी होती हैं। कार का एंटेना उसका लगभग चौथाई होता है।",
  "t4.micro":"माइक्रोवेव ओवन लगभग 2.45 × 10⁹ Hz (λ ≈ 12 cm) पर काम करता है। दरवाज़े की धातु की जाली के छेद 12 cm से बहुत छोटे होते हैं, इसलिए तरंगें अंदर ही रहती हैं।",
  "t4.remote":"टीवी रिमोट लगभग 940 nm की अवरक्त चमक भेजता है, जो हमारी आँखों के लिए थोड़ी लंबी है। कई फोन कैमरे यह चमक दिखा देते हैं।",
  "t4.xray":"अस्पताल की एक्स-किरण जाँच में लगभग 0.01–1 nm तरंगदैर्ध्य होता है। यह केवल सामान्य जानकारी है: जाँच का निर्णय डॉक्टर करते हैं।",
  "q1":"बोर्ड पर: {f} Hz आवृत्ति की एक विद्युतचुंबकीय तरंग। उसका तरंगदैर्ध्य ज्ञात कीजिए और बताइए वह स्पेक्ट्रम के किस भाग में है।",
  "q2":"एक एफएम रेडियो स्टेशन {f} × 10⁶ Hz पर प्रसारण करता है। उसकी तरंगों का तरंगदैर्ध्य कितना है?",
  "q3":"एक माइक्रोवेव ओवन {f} × 10⁹ Hz पर काम करता है। तरंगदैर्ध्य cm में ज्ञात कीजिए। अंदर के गर्म बिंदु आधे तरंगदैर्ध्य की दूरी पर होते हैं: वे कितनी दूर हैं?",
  "a3":"λ = {L} cm; गर्म बिंदु {h} cm की दूरी पर",
  "q4":"एक विद्युतचुंबकीय तरंग का तरंगदैर्ध्य {L} {u} है। उसकी आवृत्ति और स्पेक्ट्रम का भाग ज्ञात कीजिए।",
  "t5":"विद्युतचुंबकीय तरंगें अनुप्रस्थ होती हैं: विद्युत क्षेत्र E और चुंबकीय क्षेत्र B एक सेकंड में {f} बार दोलन करते हैं, एक-दूसरे के और गति की दिशा के लंबवत। उनके शिखर मान E₀ = c B₀ से जुड़े हैं, और केवल अनुप्रस्थ तरंगें ही ध्रुवित हो सकती हैं।",
  "t6":"मैक्सवेल की विस्थापन धारा: आवेशित होते संधारित्र की प्लेटों के बीच कोई आवेश नहीं बहता, फिर भी वहाँ बदलता विद्युत क्षेत्र धारा की तरह ही चुंबकीय क्षेत्र बनाता है, I_d = ε₀ dΦ_E/dt। बदलता E, B बनाता है और बदलता B, E बनाता है; दोनों एक-दूसरे को चलाते हुए प्रकाश तरंग बनकर चलते हैं।",
  "v.E":"एक फ़ोटॉन की ऊर्जा","t7":"हर फ़ोटॉन की ऊर्जा E = hf = {E} eV है। त्वचा या डीएनए का रासायनिक आबंध तोड़ने के लिए लगभग 3–5 eV चाहिए, इसलिए पदार्थ पर असर फ़ोटॉन पर निर्भर करता है, केवल चमक पर नहीं: {fx}","fx.rot":"रेडियो और सूक्ष्म तरंग फ़ोटॉन आबंध तोड़ने के लिए बहुत कमज़ोर हैं; वे केवल अणुओं को घुमाते और हिलाते हैं, जिससे पदार्थ गरम होता है (माइक्रोवेव ओवन इसी तरह खाना गरम करता है)।","fx.vib":"अवरक्त फ़ोटॉन अणुओं को तेज़ी से कंपन कराते हैं: हमें ये ऊष्मा लगते हैं, पर आबंध नहीं तोड़ते।","fx.vis":"दृश्य फ़ोटॉन इलेक्ट्रॉनों को ऊँचे स्तर पर पहुँचा सकते हैं: इससे देखना और प्रकाश संश्लेषण होता है, पर आबंध लगभग नहीं टूटते।","fx.uv":"पराबैंगनी फ़ोटॉन त्वचा और डीएनए के आबंध तोड़ सकते हैं: धूप से जलन, आँखों को हानि और त्वचा कैंसर का अधिक ख़तरा; सनस्क्रीन और धूप का चश्मा इन्हें रोकते हैं।","fx.ion":"एक्स-किरण और गामा फ़ोटॉन परमाणुओं से इलेक्ट्रॉन निकाल देते हैं (आयनकारी विकिरण) और शरीर के अंदर कोशिकाओं को हानि पहुँचा सकते हैं, इसलिए मात्रा यथासंभव कम रखी जाती है और कर्मचारी परिरक्षण के पीछे रहते हैं।","q7":"फ़ोटॉन 1 की f = {f1} Hz और फ़ोटॉन 2 की f = {f2} Hz है। E = hf से दोनों की ऊर्जा eV में ज्ञात कीजिए। क्या कोई {B} eV का रासायनिक आबंध तोड़ सकता है?","a7":"केवल फ़ोटॉन 2 ({E} eV) {B} eV का आबंध तोड़ सकता है; फ़ोटॉन 1 केवल पदार्थ को गरम करता है।","a7n":"कोई नहीं: फ़ोटॉन 2 में भी केवल {E} eV है, जो {B} eV से कम है।",
  "q5":"{A} m² क्षेत्रफल की प्लेटों वाला समांतर-प्लेट संधारित्र आवेशित हो रहा है। प्लेटों के बीच विद्युत क्षेत्र {k} × 10¹² V/(m·s) की दर से बढ़ रहा है। प्लेटों के बीच विस्थापन धारा ज्ञात कीजिए।",
  "s5":"विद्युत फ्लक्स Φ_E = E A, इसलिए dΦ_E/dt = A dE/dt",
  "q6":"एक विद्युतचुंबकीय तरंग में शिखर चुंबकीय क्षेत्र B₀ = {b} × 10⁻⁸ T है। शिखर विद्युत क्षेत्र E₀ ज्ञात कीजिए।",
  "s6":"E और B एक ही कला में हैं, एक-दूसरे के और गति की दिशा के लंबवत"
 },
 te:{
  "sw.big":"{fN} (10{p} అంటే 1 తర్వాత {e} సున్నాలు)","sw.u.km":"km (కిలోమీటర్లు)","sw.u.m":"m (మీటర్లు)","sw.u.cm":"cm (సెంటీమీటర్లు)","sw.u.mm":"mm (మిల్లీమీటర్లు)","sw.u.um":"µm (మైక్రోమీటర్లు: మీటరులో పది లక్షల వంతు)","sw.u.nm":"nm (నానోమీటర్లు: మీటరులో వంద కోట్ల వంతు)","sw.u.pm":"pm (పికోమీటర్లు: మీటరులో లక్ష కోట్ల వంతు)","sw.u.fm":"fm (ఫెమ్టోమీటర్లు: చాలా చిన్నది, పరమాణువు కేంద్రం అంత)","sw.ex.fm":"ఒక ఎఫ్ఎం రేడియో కేంద్రం తరంగాలను పంపుతుంది. తరంగాలు ప్రతి సెకనుకు {big} సార్లు కంపిస్తాయి: <b>పౌనఃపున్యం</b> {fN} Hz (హెర్ట్జ్: ప్రతి సెకనుకు తరంగాలు).","sw.ex.micro":"మైక్రోవేవ్ ఓవెన్ కనిపించని తరంగాలతో ఆహారాన్ని వేడిచేస్తుంది. తరంగాలు ప్రతి సెకనుకు {big} సార్లు కంపిస్తాయి: <b>పౌనఃపున్యం</b> {fN} Hz (హెర్ట్జ్: ప్రతి సెకనుకు తరంగాలు).","sw.ex.remote":"టీవీ రిమోట్ టీవీ వైపు కనిపించని కాంతిని మెరిపిస్తుంది. తరంగాలు ప్రతి సెకనుకు {big} సార్లు కంపిస్తాయి: <b>పౌనఃపున్యం</b> {fN} Hz (హెర్ట్జ్: ప్రతి సెకనుకు తరంగాలు).","sw.ex.xray":"ఆసుపత్రిలోని ఎక్స్-కిరణ యంత్రం ఎముకల బొమ్మ తీస్తుంది. తరంగాలు ప్రతి సెకనుకు {big} సార్లు కంపిస్తాయి: <b>పౌనఃపున్యం</b> {fN} Hz (హెర్ట్జ్: ప్రతి సెకనుకు తరంగాలు).","sw.same":"రేడియో, కాంతి, ఎక్స్-కిరణాలు, మిగతావన్నీ <b>ఒకే రకమైన తరంగాలు</b>: అవి కాంతి వేగంతో, 300,000,000 m/s, ప్రయాణిస్తాయి, ఎంత వేగంగా కంపిస్తాయనే దాంట్లో మాత్రమే తేడా.","sw.wl":"తరంగదైర్ఘ్యం (ఒక తరంగం పొడవు) = వేగం ÷ పౌనఃపున్యం = 300,000,000 ÷ {fd} = <b>{L}</b>, దాదాపు {sz} అంత.","sw.band":"కాబట్టి ఇది వర్ణపటంలోని <b>{b}</b> భాగంలోకి వస్తుంది.","sw.not.fm":"కాబట్టి ఇది వర్ణపటంలోని <b>{b}</b> భాగంలోకి వస్తుంది (నిజమైన రేడియో కేంద్రం వాడేది ఇది కాదు).","sw.not.micro":"కాబట్టి ఇది వర్ణపటంలోని <b>{b}</b> భాగంలోకి వస్తుంది (నిజమైన మైక్రోవేవ్ ఓవెన్ వాడేది ఇది కాదు).","sw.not.remote":"కాబట్టి ఇది వర్ణపటంలోని <b>{b}</b> భాగంలోకి వస్తుంది (నిజమైన టీవీ రిమోట్ వాడేది ఇది కాదు).","sw.not.xray":"కాబట్టి ఇది వర్ణపటంలోని <b>{b}</b> భాగంలోకి వస్తుంది (నిజమైన ఎక్స్-కిరణ యంత్రం వాడేది ఇది కాదు).","sw.try":"ప్రయత్నించండి: \"10 యొక్క ఘాతం\" స్లైడర్‌ను 1 పెంచి తరంగదైర్ఘ్యం 10 రెట్లు తగ్గడం చూడండి.",
  "name":"విద్యుదయస్కాంత వర్ణపటం (c = fλ)",
  "fsub":"అన్ని విద్యుదయస్కాంత తరంగాలు శూన్యంలో c = 3 × 10⁸ m/s వేగంతో ప్రయాణిస్తాయి; పౌనఃపున్యం ఎక్కువైతే తరంగదైర్ఘ్యం తక్కువ",
  "idea":"రేడియో తరంగాలు, సూక్ష్మ తరంగాలు, పరారుణ, దృశ్య కాంతి, అతినీలలోహిత, ఎక్స్-కిరణాలు, గామా కిరణాలు అన్నీ ఒకే రకం తరంగాలు: కాంతి వేగంతో ప్రయాణించే విద్యుత్, అయస్కాంత క్షేత్రాలు. వాటి మధ్య తేడా పౌనఃపున్యం, తరంగదైర్ఘ్యం మాత్రమే; c = f × λ వాటిని కలుపుతుంది.",
  "p.m":"పౌనఃపున్యం: సంఖ్య","p.e":"పౌనఃపున్యం: 10 యొక్క ఘాతం",
  "ex.fm":"📻 ఎఫ్ఎం రేడియో కేంద్రం","ex.micro":"🍲 వంటగదిలో మైక్రోవేవ్ ఓవెన్","ex.remote":"📺 టీవీ రిమోట్ (పరారుణ)","ex.xray":"🦴 ఆసుపత్రిలో ఎక్స్-కిరణం",
  "v.f":"పౌనఃపున్యం f","v.L":"తరంగదైర్ఘ్యం λ","v.band":"వర్ణపటంలో భాగం","v.size":"λ దాదాపు దీనంత","v.c":"వేగం c",
  "b.radio":"రేడియో తరంగాలు","b.micro":"సూక్ష్మ తరంగాలు","b.ir":"పరారుణ","b.vis":"దృశ్య కాంతి","b.uv":"అతినీలలోహిత","b.xray":"ఎక్స్-కిరణాలు","b.gamma":"గామా కిరణాలు",
  "sz.field":"ఆట స్థలం లేదా అంతకంటే పెద్దది","sz.house":"ఒక ఇల్లు లేదా ఒక మనిషి","sz.hand":"ఒక అరచేయి లేదా నాణెం","sz.ant":"ఒక చీమ లేదా ఇసుక రేణువు","sz.cell":"ఒక కణం లేదా దుమ్ము రేణువు","sz.virus":"ఒక వైరస్ లేదా అణువు","sz.atom":"ఒక పరమాణువు","sz.nucleus":"ఒక పరమాణు కేంద్రకం",
  "t1":"పౌనఃపున్యం {f} Hz, కాబట్టి λ = c ÷ f = {L}: దాదాపు {s} అంత.",
  "t2.radio":"రేడియో తరంగాలు అన్నిటికంటే పొడవైనవి. ఇవి ఎఫ్ఎం, టీవీ, ఫోన్ సంకేతాలను మోసుకెళ్తాయి, భవనాల చుట్టూ సులభంగా వంగుతాయి.",
  "t2.micro":"సూక్ష్మ తరంగాలను మొబైల్ ఫోన్లు, వై-ఫై, ఉపగ్రహ అనుసంధానాలు, మైక్రోవేవ్ ఓవెన్లలో వాడతారు; ఓవెన్ ఆహారంలోని నీటి అణువులను కదిలిస్తుంది.",
  "t2.ir":"పరారుణాన్ని వేడిగా అనుభవిస్తాం. రిమోట్ కంట్రోళ్లు, రాత్రి కెమెరాలు, సూర్యుడు లేదా మంట వేడి దీన్నే వాడతాయి.",
  "t2.vis":"దృశ్య కాంతి మన కళ్లు చూడగలిగే చిన్న భాగం: ఎరుపుకు తరంగదైర్ఘ్యం ఎక్కువ, ఊదాకు తక్కువ.",
  "t2.uv":"సూర్యుని అతినీలలోహిత కిరణాలు చర్మాన్ని నల్లబరుస్తాయి, కాలుస్తాయి, శరీరం విటమిన్ D తయారుచేయడానికి సహాయపడతాయి. సన్‌స్క్రీన్, నీడ మనల్ని కాపాడతాయి.",
  "t2.xray":"ఎక్స్-కిరణాలు మెత్తని కణజాలం గుండా వెళ్తాయి కానీ ఎముక ఆపుతుంది, అందుకే ఫిల్మ్‌పై ఎముకలు కనిపిస్తాయి. మోతాదు తక్కువగా ఉంచుతారు, సిబ్బంది అడ్డు వెనుక నిలబడతారు.",
  "t2.gamma":"గామా కిరణాలకు పౌనఃపున్యం, శక్తి అత్యధికం. ఇవి రేడియోధార్మిక కేంద్రకాల నుంచి వస్తాయి, వైద్య పరికరాలను క్రిమిరహితం చేయడానికి వాడతారు.",
  "t3":"అడగండి: పౌనఃపున్యం రెట్టింపైతే తరంగదైర్ఘ్యం ఏమవుతుంది? (సగం, అంటే {L2}, ఎందుకంటే వేగం c మారదు.)",
  "t4.fm":"ఎఫ్ఎం కేంద్రాలు సుమారు 88–108 × 10⁶ Hz వద్ద ప్రసారం చేస్తాయి, కాబట్టి వాటి తరంగాలు సుమారు 3 m పొడవు. కారు యాంటెనా దానిలో దాదాపు నాలుగో వంతు.",
  "t4.micro":"మైక్రోవేవ్ ఓవెన్ సుమారు 2.45 × 10⁹ Hz (λ ≈ 12 cm) వద్ద పనిచేస్తుంది. తలుపుపై లోహపు జాలీ రంధ్రాలు 12 cm కంటే చాలా చిన్నవి, అందుకే తరంగాలు లోపలే ఉంటాయి.",
  "t4.remote":"టీవీ రిమోట్ సుమారు 940 nm పరారుణ మెరుపులు పంపుతుంది, అది మన కళ్లకు కొంచెం పొడవు. చాలా ఫోన్ కెమెరాలు ఆ మెరుపును చూపిస్తాయి.",
  "t4.xray":"ఆసుపత్రి ఎక్స్-కిరణ పరీక్షలో సుమారు 0.01–1 nm తరంగదైర్ఘ్యం వాడతారు. ఇది సాధారణ సమాచారం మాత్రమే: పరీక్షలను వైద్యులు నిర్ణయిస్తారు.",
  "q1":"బోర్డుపై: {f} Hz పౌనఃపున్యం గల విద్యుదయస్కాంత తరంగం. దాని తరంగదైర్ఘ్యం కనుగొని, అది వర్ణపటంలో ఏ భాగమో చెప్పండి.",
  "q2":"ఒక ఎఫ్ఎం రేడియో కేంద్రం {f} × 10⁶ Hz వద్ద ప్రసారం చేస్తుంది. దాని తరంగాల తరంగదైర్ఘ్యం ఎంత?",
  "q3":"ఒక మైక్రోవేవ్ ఓవెన్ {f} × 10⁹ Hz వద్ద పనిచేస్తుంది. తరంగదైర్ఘ్యాన్ని cm లో కనుగొనండి. లోపలి వేడి బిందువులు సగం తరంగదైర్ఘ్యం దూరంలో ఉంటాయి: అవి ఎంత దూరంలో ఉన్నాయి?",
  "a3":"λ = {L} cm; వేడి బిందువులు {h} cm దూరంలో",
  "q4":"ఒక విద్యుదయస్కాంత తరంగం తరంగదైర్ఘ్యం {L} {u}. దాని పౌనఃపున్యం, వర్ణపటంలో భాగం కనుగొనండి.",
  "t5":"విద్యుదయస్కాంత తరంగాలు తిర్యక్ తరంగాలు: విద్యుత్ క్షేత్రం E, అయస్కాంత క్షేత్రం B సెకనుకు {f} సార్లు కంపిస్తాయి, ఒకదానికొకటి, ప్రయాణ దిశకూ లంబంగా. వాటి గరిష్ఠ విలువలు E₀ = c B₀ తో ముడిపడి ఉంటాయి; తిర్యక్ తరంగాలను మాత్రమే ధ్రువణం చేయగలం.",
  "t6":"మాక్స్‌వెల్ స్థానభ్రంశ విద్యుత్ ప్రవాహం: ఆవేశితమవుతున్న కెపాసిటర్ పలకల మధ్య ఆవేశం ప్రవహించదు, అయినా అక్కడ మారుతున్న విద్యుత్ క్షేత్రం ప్రవాహంలాగే అయస్కాంత క్షేత్రాన్ని సృష్టిస్తుంది, I_d = ε₀ dΦ_E/dt. మారే E, B ని; మారే B, E ని సృష్టిస్తాయి; రెండూ ఒకదాన్నొకటి నడిపిస్తూ కాంతి తరంగంగా ప్రయాణిస్తాయి.",
  "v.E":"ఒక ఫోటాన్ శక్తి","t7":"ప్రతి ఫోటాన్ శక్తి E = hf = {E} eV. చర్మం లేదా డీఎన్ఏలోని రసాయన బంధాన్ని తెంచడానికి సుమారు 3–5 eV కావాలి, అందుకే పదార్థంపై ప్రభావం ఫోటాన్‌పై ఆధారపడుతుంది, ప్రకాశం మీద మాత్రమే కాదు: {fx}","fx.rot":"రేడియో, సూక్ష్మ తరంగ ఫోటాన్లు బంధాలను తెంచలేనంత బలహీనం; అవి అణువులను తిప్పి కదిలిస్తాయి, దాంతో పదార్థం వేడెక్కుతుంది (మైక్రోవేవ్ ఓవెన్ ఆహారాన్ని ఇలాగే వేడి చేస్తుంది).","fx.vib":"పరారుణ ఫోటాన్లు అణువులను వేగంగా కంపింపజేస్తాయి: మనకు వేడిగా అనిపిస్తాయి, కానీ బంధాలను తెంచవు.","fx.vis":"దృశ్య ఫోటాన్లు ఎలక్ట్రాన్లను పై స్థాయిలకు ఎత్తగలవు: చూపు, కిరణజన్య సంయోగక్రియ ఇలాగే జరుగుతాయి, కానీ బంధాలు దాదాపు తెగవు.","fx.uv":"అతినీలలోహిత ఫోటాన్లు చర్మం, డీఎన్ఏ బంధాలను తెంచగలవు: ఎండ దెబ్బ, కంటి హాని, చర్మ క్యాన్సర్ ప్రమాదం పెరుగుతుంది; సన్‌స్క్రీన్, చలువ కళ్లద్దాలు వాటిని అడ్డుకుంటాయి.","fx.ion":"ఎక్స్-కిరణ, గామా ఫోటాన్లు పరమాణువుల నుండి ఎలక్ట్రాన్లను తొలగిస్తాయి (అయనీకరణ వికిరణం), శరీరం లోపలి కణాలకు హాని చేయగలవు, అందుకే మోతాదును వీలైనంత తక్కువగా ఉంచి సిబ్బంది రక్షణ కవచం వెనుక ఉంటారు.","q7":"ఫోటాన్ 1 కు f = {f1} Hz, ఫోటాన్ 2 కు f = {f2} Hz. E = hf తో ప్రతిదాని శక్తిని eV లో కనుగొనండి. ఏదైనా {B} eV రసాయన బంధాన్ని తెంచగలదా?","a7":"ఫోటాన్ 2 ({E} eV) మాత్రమే {B} eV బంధాన్ని తెంచగలదు; ఫోటాన్ 1 పదార్థాన్ని వేడి చేస్తుంది అంతే.","a7n":"ఏదీ కాదు: ఫోటాన్ 2 కు కూడా {E} eV మాత్రమే, {B} eV కంటే తక్కువ.",
  "q5":"{A} m² వైశాల్యం గల పలకలున్న సమాంతర పలకల కెపాసిటర్ ఆవేశితమవుతోంది. పలకల మధ్య విద్యుత్ క్షేత్రం {k} × 10¹² V/(m·s) రేటుతో పెరుగుతోంది. పలకల మధ్య స్థానభ్రంశ ప్రవాహం కనుక్కోండి.",
  "s5":"విద్యుత్ అభివాహం Φ_E = E A, కాబట్టి dΦ_E/dt = A dE/dt",
  "q6":"ఒక విద్యుదయస్కాంత తరంగంలో గరిష్ఠ అయస్కాంత క్షేత్రం B₀ = {b} × 10⁻⁸ T. గరిష్ఠ విద్యుత్ క్షేత్రం E₀ కనుక్కోండి.",
  "s6":"E, B ఒకే దశలో ఉంటాయి, ఒకదానికొకటి, ప్రయాణ దిశకూ లంబంగా"
 },
 ta:{
  "sw.big":"{fN} (10{p} என்றால் 1 க்குப் பின் {e} பூஜ்யங்கள்)","sw.u.km":"km (கிலோமீட்டர்)","sw.u.m":"m (மீட்டர்)","sw.u.cm":"cm (சென்டிமீட்டர்)","sw.u.mm":"mm (மில்லிமீட்டர்)","sw.u.um":"µm (மைக்ரோமீட்டர்: மீட்டரில் பத்து லட்சத்தில் ஒரு பங்கு)","sw.u.nm":"nm (நானோமீட்டர்: மீட்டரில் நூறு கோடியில் ஒரு பங்கு)","sw.u.pm":"pm (பிக்கோமீட்டர்: மீட்டரில் லட்சம் கோடியில் ஒரு பங்கு)","sw.u.fm":"fm (ஃபெம்டோமீட்டர்: மிகச் சிறியது, அணுவின் மைய அளவு)","sw.ex.fm":"ஒரு பண்பலை வானொலி நிலையம் அலைகளை அனுப்புகிறது. அலைகள் ஒவ்வொரு விநாடியும் {big} முறை அதிர்கின்றன: <b>அதிர்வெண்</b> {fN} Hz (ஹெர்ட்ஸ்: ஒவ்வொரு விநாடிக்கும் அலைகள்).","sw.ex.micro":"நுண்ணலை அடுப்பு கண்ணுக்குத் தெரியாத அலைகளால் உணவைச் சூடாக்குகிறது. அலைகள் ஒவ்வொரு விநாடியும் {big} முறை அதிர்கின்றன: <b>அதிர்வெண்</b> {fN} Hz (ஹெர்ட்ஸ்: ஒவ்வொரு விநாடிக்கும் அலைகள்).","sw.ex.remote":"டிவி ரிமோட் டிவியை நோக்கிக் கண்ணுக்குத் தெரியாத ஒளியை மின்னுகிறது. அலைகள் ஒவ்வொரு விநாடியும் {big} முறை அதிர்கின்றன: <b>அதிர்வெண்</b> {fN} Hz (ஹெர்ட்ஸ்: ஒவ்வொரு விநாடிக்கும் அலைகள்).","sw.ex.xray":"மருத்துவமனையின் எக்ஸ்-கதிர் கருவி எலும்புகளைப் படம் எடுக்கிறது. அலைகள் ஒவ்வொரு விநாடியும் {big} முறை அதிர்கின்றன: <b>அதிர்வெண்</b> {fN} Hz (ஹெர்ட்ஸ்: ஒவ்வொரு விநாடிக்கும் அலைகள்).","sw.same":"ரேடியோ, ஒளி, எக்ஸ்-கதிர்கள் மற்றவை எல்லாம் <b>ஒரே வகை அலைகள்</b>: அவை ஒளியின் வேகத்தில், 300,000,000 m/s, செல்கின்றன; எவ்வளவு வேகமாக அதிர்கின்றன என்பதில் மட்டுமே வேறுபடுகின்றன.","sw.wl":"அலைநீளம் (ஓர் அலையின் நீளம்) = வேகம் ÷ அதிர்வெண் = 300,000,000 ÷ {fd} = <b>{L}</b>, ஏறக்குறைய {sz} அளவு.","sw.band":"எனவே இது நிறமாலையின் <b>{b}</b> பகுதியில் வருகிறது.","sw.not.fm":"எனவே இது நிறமாலையின் <b>{b}</b> பகுதியில் வருகிறது (உண்மையான வானொலி நிலையம் பயன்படுத்துவது இது அல்ல).","sw.not.micro":"எனவே இது நிறமாலையின் <b>{b}</b> பகுதியில் வருகிறது (உண்மையான நுண்ணலை அடுப்பு பயன்படுத்துவது இது அல்ல).","sw.not.remote":"எனவே இது நிறமாலையின் <b>{b}</b> பகுதியில் வருகிறது (உண்மையான டிவி ரிமோட் பயன்படுத்துவது இது அல்ல).","sw.not.xray":"எனவே இது நிறமாலையின் <b>{b}</b> பகுதியில் வருகிறது (உண்மையான எக்ஸ்-கதிர் கருவி பயன்படுத்துவது இது அல்ல).","sw.try":"முயன்று பாருங்கள்: \"10 இன் அடுக்கு\" நகர்த்தியை 1 உயர்த்தி, அலைநீளம் 10 மடங்கு குறைவதைப் பாருங்கள்.",
  "name":"மின்காந்த நிறமாலை (c = fλ)",
  "fsub":"எல்லா மின்காந்த அலைகளும் வெற்றிடத்தில் c = 3 × 10⁸ m/s வேகத்தில் செல்கின்றன; அதிர்வெண் அதிகமானால் அலைநீளம் குறைவு",
  "idea":"ரேடியோ அலைகள், நுண்ணலைகள், அகச்சிவப்பு, கட்புலன் ஒளி, புற ஊதா, எக்ஸ்-கதிர்கள், காமா கதிர்கள் அனைத்தும் ஒரே வகை அலைகள்: ஒளியின் வேகத்தில் செல்லும் மின், காந்தப் புலங்கள். அவற்றின் வேறுபாடு அதிர்வெண்ணும் அலைநீளமும் மட்டுமே; c = f × λ இரண்டையும் இணைக்கிறது.",
  "p.m":"அதிர்வெண்: எண்","p.e":"அதிர்வெண்: 10 இன் அடுக்கு",
  "ex.fm":"📻 பண்பலை வானொலி நிலையம்","ex.micro":"🍲 சமையலறையில் நுண்ணலை அடுப்பு","ex.remote":"📺 டிவி ரிமோட் (அகச்சிவப்பு)","ex.xray":"🦴 மருத்துவமனையில் எக்ஸ்-கதிர்",
  "v.f":"அதிர்வெண் f","v.L":"அலைநீளம் λ","v.band":"நிறமாலையின் பகுதி","v.size":"λ ஏறக்குறைய இந்த அளவு","v.c":"வேகம் c",
  "b.radio":"ரேடியோ அலைகள்","b.micro":"நுண்ணலைகள்","b.ir":"அகச்சிவப்பு","b.vis":"கட்புலன் ஒளி","b.uv":"புற ஊதா","b.xray":"எக்ஸ்-கதிர்கள்","b.gamma":"காமா கதிர்கள்",
  "sz.field":"ஒரு விளையாட்டுத் திடல் அல்லது அதற்கு மேல்","sz.house":"ஒரு வீடு அல்லது ஒரு மனிதர்","sz.hand":"ஒரு உள்ளங்கை அல்லது நாணயம்","sz.ant":"ஒரு எறும்பு அல்லது மணல் துகள்","sz.cell":"ஒரு செல் அல்லது தூசுத் துகள்","sz.virus":"ஒரு வைரஸ் அல்லது மூலக்கூறு","sz.atom":"ஓர் அணு","sz.nucleus":"ஓர் அணுக்கரு",
  "t1":"அதிர்வெண் {f} Hz, எனவே λ = c ÷ f = {L}: ஏறக்குறைய {s} அளவு.",
  "t2.radio":"ரேடியோ அலைகள் மிக நீளமானவை. பண்பலை, தொலைக்காட்சி, தொலைபேசிச் சைகைகளைச் சுமந்து, கட்டடங்களைச் சுற்றி எளிதாக வளைகின்றன.",
  "t2.micro":"நுண்ணலைகள் கைப்பேசி, வை-ஃபை, செயற்கைக்கோள் இணைப்பு, நுண்ணலை அடுப்பு ஆகியவற்றில் பயன்படுகின்றன; அடுப்பு உணவிலுள்ள நீர் மூலக்கூறுகளை அதிரச் செய்கிறது.",
  "t2.ir":"அகச்சிவப்பை வெப்பமாக உணர்கிறோம். ரிமோட் கட்டுப்பாடுகள், இரவுக் கேமராக்கள், சூரியன் அல்லது நெருப்பின் வெப்பம் இதையே பயன்படுத்துகின்றன.",
  "t2.vis":"கட்புலன் ஒளி நம் கண்கள் காணும் சிறிய பகுதி: சிவப்புக்கு அலைநீளம் அதிகம், ஊதாவுக்குக் குறைவு.",
  "t2.uv":"சூரியனின் புற ஊதாக் கதிர்கள் தோலைக் கருக்கச் செய்து எரிக்கின்றன, உடல் வைட்டமின் D தயாரிக்க உதவுகின்றன. சூரியத் திரைக் களிம்பும் நிழலும் நம்மைக் காக்கின்றன.",
  "t2.xray":"எக்ஸ்-கதிர்கள் மென்திசுக்கள் வழியே செல்கின்றன, ஆனால் எலும்பு தடுக்கிறது; அதனால் படலத்தில் எலும்புகள் தெரிகின்றன. அளவு குறைவாக வைக்கப்படுகிறது, பணியாளர்கள் தடுப்புக்குப் பின் நிற்கின்றனர்.",
  "t2.gamma":"காமா கதிர்களுக்கு அதிர்வெண்ணும் ஆற்றலும் மிக அதிகம். இவை கதிரியக்க அணுக்கருக்களிலிருந்து வருகின்றன; மருத்துவக் கருவிகளைக் கிருமி நீக்கப் பயன்படுகின்றன.",
  "t3":"கேளுங்கள்: அதிர்வெண் இரு மடங்கானால் அலைநீளத்துக்கு என்ன ஆகும்? (பாதியாக, {L2} ஆகும்; ஏனெனில் வேகம் c மாறாது.)",
  "t4.fm":"பண்பலை நிலையங்கள் சுமார் 88–108 × 10⁶ Hz இல் ஒலிபரப்புகின்றன; அதனால் அவற்றின் அலைகள் சுமார் 3 m நீளம். காரின் உணர்கொம்பு அதில் ஏறக்குறைய கால் பங்கு.",
  "t4.micro":"நுண்ணலை அடுப்பு சுமார் 2.45 × 10⁹ Hz (λ ≈ 12 cm) இல் இயங்குகிறது. கதவிலுள்ள உலோக வலையின் துளைகள் 12 cm ஐ விட மிகச் சிறியவை; எனவே அலைகள் உள்ளேயே இருக்கின்றன.",
  "t4.remote":"டிவி ரிமோட் சுமார் 940 nm அகச்சிவப்பு மின்னல்களை அனுப்புகிறது; அது நம் கண்களுக்குச் சற்று நீளம். பல கைப்பேசிக் கேமராக்கள் அந்த மின்னலைக் காட்டுகின்றன.",
  "t4.xray":"மருத்துவமனை எக்ஸ்-கதிர் படத்தில் சுமார் 0.01–1 nm அலைநீளம் பயன்படுகிறது. இது பொதுத் தகவல் மட்டுமே: சோதனைகளை மருத்துவர்கள் முடிவு செய்கின்றனர்.",
  "q1":"பலகையில்: {f} Hz அதிர்வெண் கொண்ட ஒரு மின்காந்த அலை. அதன் அலைநீளத்தைக் கண்டு, அது நிறமாலையின் எந்தப் பகுதி எனக் கூறுக.",
  "q2":"ஒரு பண்பலை வானொலி நிலையம் {f} × 10⁶ Hz இல் ஒலிபரப்புகிறது. அதன் அலைகளின் அலைநீளம் என்ன?",
  "q3":"ஒரு நுண்ணலை அடுப்பு {f} × 10⁹ Hz இல் இயங்குகிறது. அலைநீளத்தை cm இல் காண்க. உள்ளே உள்ள சூடான புள்ளிகள் அரை அலைநீள இடைவெளியில் உள்ளன: அவை எவ்வளவு தொலைவில் உள்ளன?",
  "a3":"λ = {L} cm; சூடான புள்ளிகள் {h} cm இடைவெளியில்",
  "q4":"ஒரு மின்காந்த அலையின் அலைநீளம் {L} {u}. அதன் அதிர்வெண்ணையும் நிறமாலைப் பகுதியையும் காண்க.",
  "t5":"மின்காந்த அலைகள் குறுக்கலைகள்: மின்புலம் E, காந்தப்புலம் B வினாடிக்கு {f} முறை அலைவுறுகின்றன, ஒன்றுக்கொன்றும் பயணத் திசைக்கும் செங்குத்தாக. அவற்றின் உச்ச மதிப்புகள் E₀ = c B₀ ஆல் இணைந்தவை; குறுக்கலைகளை மட்டுமே தளவிளைவு செய்ய முடியும்.",
  "t6":"மேக்ஸ்வெல்லின் இடப்பெயர்ச்சி மின்னோட்டம்: மின்னேற்றம் பெறும் மின்தேக்கியின் தட்டுகளுக்கு இடையே மின்னூட்டம் பாய்வதில்லை; ஆனாலும் அங்கு மாறும் மின்புலம் மின்னோட்டம் போலவே காந்தப்புலத்தை உருவாக்குகிறது, I_d = ε₀ dΦ_E/dt. மாறும் E, B ஐயும் மாறும் B, E ஐயும் உருவாக்குகின்றன; இரண்டும் ஒன்றையொன்று தாங்கி ஒளி அலையாகப் பயணிக்கின்றன.",
  "v.E":"ஒரு ஃபோட்டானின் ஆற்றல்","t7":"ஒவ்வொரு ஃபோட்டானும் E = hf = {E} eV ஆற்றல் கொண்டது. தோல் அல்லது டிஎன்ஏவில் ஒரு வேதிப் பிணைப்பை உடைக்கச் சுமார் 3–5 eV தேவை, எனவே பொருளின் மீதான விளைவு ஃபோட்டானைப் பொறுத்தது, ஒளிர்வை மட்டும் அல்ல: {fx}","fx.rot":"வானொலி, நுண்ணலை ஃபோட்டான்கள் பிணைப்புகளை உடைக்க மிக வலுவற்றவை; அவை மூலக்கூறுகளைச் சுழற்றி அசைக்கின்றன, இதனால் பொருள் சூடாகிறது (நுண்ணலை அடுப்பு உணவை இப்படித்தான் சூடாக்குகிறது).","fx.vib":"அகச்சிவப்பு ஃபோட்டான்கள் மூலக்கூறுகளை வேகமாக அதிரச் செய்கின்றன: நாம் அவற்றை வெப்பமாக உணர்கிறோம், ஆனால் அவை பிணைப்புகளை உடைப்பதில்லை.","fx.vis":"கட்புலன் ஃபோட்டான்கள் எலக்ட்ரான்களை உயர் நிலைகளுக்கு உயர்த்தலாம்: பார்வையும் ஒளிச்சேர்க்கையும் இப்படி நடக்கின்றன, ஆனால் பிணைப்புகள் அரிதாகவே உடைகின்றன.","fx.uv":"புற ஊதா ஃபோட்டான்கள் தோல், டிஎன்ஏ பிணைப்புகளை உடைக்கலாம்: வெயில் கொப்புளம், கண் பாதிப்பு, தோல் புற்றுநோய் அபாயம் அதிகம்; சூரியக் காப்புக் களிம்பும் குளிர் கண்ணாடியும் அவற்றைத் தடுக்கின்றன.","fx.ion":"எக்ஸ்-கதிர், காமா ஃபோட்டான்கள் அணுக்களிலிருந்து எலக்ட்ரான்களை வெளியேற்றுகின்றன (அயனியாக்கும் கதிர்வீச்சு), உடலுக்குள் உள்ள செல்களைப் பாதிக்கலாம், எனவே அளவு இயன்றவரை குறைவாக வைக்கப்பட்டு ஊழியர்கள் காப்புத் தடுப்பின் பின் நிற்கிறார்கள்.","q7":"ஃபோட்டான் 1 இன் f = {f1} Hz, ஃபோட்டான் 2 இன் f = {f2} Hz. E = hf மூலம் ஒவ்வொன்றின் ஆற்றலையும் eV இல் காண்க. ஏதேனும் ஒன்று {B} eV வேதிப் பிணைப்பை உடைக்குமா?","a7":"ஃபோட்டான் 2 ({E} eV) மட்டுமே {B} eV பிணைப்பை உடைக்கும்; ஃபோட்டான் 1 பொருளைச் சூடாக்கும் மட்டுமே.","a7n":"எதுவும் இல்லை: ஃபோட்டான் 2 க்கும் {E} eV மட்டுமே, இது {B} eV ஐவிடக் குறைவு.",
  "q5":"{A} m² பரப்புள்ள தட்டுகள் கொண்ட இணைத்தட்டு மின்தேக்கி மின்னேற்றம் பெறுகிறது. தட்டுகளுக்கு இடையே மின்புலம் {k} × 10¹² V/(m·s) வீதத்தில் கூடுகிறது. தட்டுகளுக்கு இடையே இடப்பெயர்ச்சி மின்னோட்டம் காண்க.",
  "s5":"மின் பாயம் Φ_E = E A, எனவே dΦ_E/dt = A dE/dt",
  "q6":"ஒரு மின்காந்த அலையில் உச்ச காந்தப்புலம் B₀ = {b} × 10⁻⁸ T. உச்ச மின்புலம் E₀ காண்க.",
  "s6":"E, B ஒரே கட்டத்தில், ஒன்றுக்கொன்றும் பயணத் திசைக்கும் செங்குத்தாக உள்ளன"
 },
 kn:{
  "sw.big":"{fN} (10{p} ಎಂದರೆ 1 ರ ನಂತರ {e} ಸೊನ್ನೆಗಳು)","sw.u.km":"km (ಕಿಲೋಮೀಟರ್)","sw.u.m":"m (ಮೀಟರ್)","sw.u.cm":"cm (ಸೆಂಟಿಮೀಟರ್)","sw.u.mm":"mm (ಮಿಲಿಮೀಟರ್)","sw.u.um":"µm (ಮೈಕ್ರೋಮೀಟರ್: ಮೀಟರಿನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ)","sw.u.nm":"nm (ನ್ಯಾನೋಮೀಟರ್: ಮೀಟರಿನ ನೂರು ಕೋಟಿಯ ಒಂದು ಭಾಗ)","sw.u.pm":"pm (ಪಿಕೋಮೀಟರ್: ಮೀಟರಿನ ಲಕ್ಷ ಕೋಟಿಯ ಒಂದು ಭಾಗ)","sw.u.fm":"fm (ಫೆಮ್ಟೋಮೀಟರ್: ತುಂಬಾ ಚಿಕ್ಕದು, ಪರಮಾಣುವಿನ ಕೇಂದ್ರದಷ್ಟು)","sw.ex.fm":"ಒಂದು ಎಫ್ಎಂ ರೇಡಿಯೋ ಕೇಂದ್ರ ತರಂಗಗಳನ್ನು ಕಳುಹಿಸುತ್ತದೆ. ತರಂಗಗಳು ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ {big} ಬಾರಿ ಕಂಪಿಸುತ್ತವೆ: <b>ಆವೃತ್ತಿ</b> {fN} Hz (ಹರ್ಟ್ಜ್: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ತರಂಗಗಳು).","sw.ex.micro":"ಮೈಕ್ರೋವೇವ್ ಓವನ್ ಕಾಣದ ತರಂಗಗಳಿಂದ ಆಹಾರವನ್ನು ಬಿಸಿಮಾಡುತ್ತದೆ. ತರಂಗಗಳು ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ {big} ಬಾರಿ ಕಂಪಿಸುತ್ತವೆ: <b>ಆವೃತ್ತಿ</b> {fN} Hz (ಹರ್ಟ್ಜ್: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ತರಂಗಗಳು).","sw.ex.remote":"ಟಿವಿ ರಿಮೋಟ್ ಟಿವಿಯ ಕಡೆಗೆ ಕಾಣದ ಬೆಳಕನ್ನು ಮಿನುಗಿಸುತ್ತದೆ. ತರಂಗಗಳು ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ {big} ಬಾರಿ ಕಂಪಿಸುತ್ತವೆ: <b>ಆವೃತ್ತಿ</b> {fN} Hz (ಹರ್ಟ್ಜ್: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ತರಂಗಗಳು).","sw.ex.xray":"ಆಸ್ಪತ್ರೆಯ ಎಕ್ಸ್-ಕಿರಣ ಯಂತ್ರ ಮೂಳೆಗಳ ಚಿತ್ರ ತೆಗೆಯುತ್ತದೆ. ತರಂಗಗಳು ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ {big} ಬಾರಿ ಕಂಪಿಸುತ್ತವೆ: <b>ಆವೃತ್ತಿ</b> {fN} Hz (ಹರ್ಟ್ಜ್: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ತರಂಗಗಳು).","sw.same":"ರೇಡಿಯೋ, ಬೆಳಕು, ಎಕ್ಸ್-ಕಿರಣಗಳು ಮತ್ತು ಉಳಿದವೆಲ್ಲ <b>ಒಂದೇ ರೀತಿಯ ತರಂಗಗಳು</b>: ಅವು ಬೆಳಕಿನ ವೇಗದಲ್ಲಿ, 300,000,000 m/s, ಚಲಿಸುತ್ತವೆ; ಎಷ್ಟು ವೇಗವಾಗಿ ಕಂಪಿಸುತ್ತವೆ ಎಂಬುದರಲ್ಲಿ ಮಾತ್ರ ಭಿನ್ನ.","sw.wl":"ತರಂಗದೂರ (ಒಂದು ತರಂಗದ ಉದ್ದ) = ವೇಗ ÷ ಆವೃತ್ತಿ = 300,000,000 ÷ {fd} = <b>{L}</b>, ಸುಮಾರು {sz} ಗಾತ್ರ.","sw.band":"ಆದ್ದರಿಂದ ಇದು ರೋಹಿತದ <b>{b}</b> ಭಾಗಕ್ಕೆ ಸೇರುತ್ತದೆ.","sw.not.fm":"ಆದ್ದರಿಂದ ಇದು ರೋಹಿತದ <b>{b}</b> ಭಾಗಕ್ಕೆ ಸೇರುತ್ತದೆ (ನಿಜವಾದ ರೇಡಿಯೋ ಕೇಂದ್ರ ಬಳಸುವುದು ಇದಲ್ಲ).","sw.not.micro":"ಆದ್ದರಿಂದ ಇದು ರೋಹಿತದ <b>{b}</b> ಭಾಗಕ್ಕೆ ಸೇರುತ್ತದೆ (ನಿಜವಾದ ಮೈಕ್ರೋವೇವ್ ಓವನ್ ಬಳಸುವುದು ಇದಲ್ಲ).","sw.not.remote":"ಆದ್ದರಿಂದ ಇದು ರೋಹಿತದ <b>{b}</b> ಭಾಗಕ್ಕೆ ಸೇರುತ್ತದೆ (ನಿಜವಾದ ಟಿವಿ ರಿಮೋಟ್ ಬಳಸುವುದು ಇದಲ್ಲ).","sw.not.xray":"ಆದ್ದರಿಂದ ಇದು ರೋಹಿತದ <b>{b}</b> ಭಾಗಕ್ಕೆ ಸೇರುತ್ತದೆ (ನಿಜವಾದ ಎಕ್ಸ್-ಕಿರಣ ಯಂತ್ರ ಬಳಸುವುದು ಇದಲ್ಲ).","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"10 ರ ಘಾತ\" ಸ್ಲೈಡರ್ ಅನ್ನು 1 ಏರಿಸಿ ತರಂಗದೂರ 10 ಪಟ್ಟು ಚಿಕ್ಕದಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ವಿದ್ಯುತ್ಕಾಂತೀಯ ರೋಹಿತ (c = fλ)",
  "fsub":"ಎಲ್ಲಾ ವಿದ್ಯುತ್ಕಾಂತೀಯ ತರಂಗಗಳು ನಿರ್ವಾತದಲ್ಲಿ c = 3 × 10⁸ m/s ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತವೆ; ಆವೃತ್ತಿ ಹೆಚ್ಚಾದರೆ ತರಂಗದೂರ ಕಡಿಮೆ",
  "idea":"ರೇಡಿಯೋ ತರಂಗಗಳು, ಸೂಕ್ಷ್ಮ ತರಂಗಗಳು, ಅವಗೆಂಪು, ದೃಶ್ಯ ಬೆಳಕು, ನೇರಳಾತೀತ, ಎಕ್ಸ್-ಕಿರಣಗಳು, ಗಾಮಾ ಕಿರಣಗಳು ಎಲ್ಲವೂ ಒಂದೇ ಬಗೆಯ ತರಂಗಗಳು: ಬೆಳಕಿನ ವೇಗದಲ್ಲಿ ಚಲಿಸುವ ವಿದ್ಯುತ್ ಮತ್ತು ಕಾಂತ ಕ್ಷೇತ್ರಗಳು. ಅವುಗಳ ವ್ಯತ್ಯಾಸ ಆವೃತ್ತಿ ಮತ್ತು ತರಂಗದೂರ ಮಾತ್ರ; c = f × λ ಎರಡನ್ನೂ ಜೋಡಿಸುತ್ತದೆ.",
  "p.m":"ಆವೃತ್ತಿ: ಸಂಖ್ಯೆ","p.e":"ಆವೃತ್ತಿ: 10 ರ ಘಾತ",
  "ex.fm":"📻 ಎಫ್ಎಂ ರೇಡಿಯೋ ಕೇಂದ್ರ","ex.micro":"🍲 ಅಡುಗೆಮನೆಯ ಮೈಕ್ರೋವೇವ್ ಓವನ್","ex.remote":"📺 ಟಿವಿ ರಿಮೋಟ್ (ಅವಗೆಂಪು)","ex.xray":"🦴 ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಎಕ್ಸ್-ಕಿರಣ",
  "v.f":"ಆವೃತ್ತಿ f","v.L":"ತರಂಗದೂರ λ","v.band":"ರೋಹಿತದ ಭಾಗ","v.size":"λ ಸುಮಾರು ಇದರಷ್ಟು","v.c":"ವೇಗ c",
  "b.radio":"ರೇಡಿಯೋ ತರಂಗಗಳು","b.micro":"ಸೂಕ್ಷ್ಮ ತರಂಗಗಳು","b.ir":"ಅವಗೆಂಪು","b.vis":"ದೃಶ್ಯ ಬೆಳಕು","b.uv":"ನೇರಳಾತೀತ","b.xray":"ಎಕ್ಸ್-ಕಿರಣಗಳು","b.gamma":"ಗಾಮಾ ಕಿರಣಗಳು",
  "sz.field":"ಆಟದ ಮೈದಾನ ಅಥವಾ ಅದಕ್ಕಿಂತ ದೊಡ್ಡದು","sz.house":"ಒಂದು ಮನೆ ಅಥವಾ ಒಬ್ಬ ವ್ಯಕ್ತಿ","sz.hand":"ಒಂದು ಅಂಗೈ ಅಥವಾ ನಾಣ್ಯ","sz.ant":"ಒಂದು ಇರುವೆ ಅಥವಾ ಮರಳಿನ ಕಣ","sz.cell":"ಒಂದು ಜೀವಕೋಶ ಅಥವಾ ಧೂಳಿನ ಕಣ","sz.virus":"ಒಂದು ವೈರಸ್ ಅಥವಾ ಅಣು","sz.atom":"ಒಂದು ಪರಮಾಣು","sz.nucleus":"ಒಂದು ಪರಮಾಣು ಬೀಜಕೇಂದ್ರ",
  "t1":"ಆವೃತ್ತಿ {f} Hz, ಆದ್ದರಿಂದ λ = c ÷ f = {L}: ಸುಮಾರು {s} ಅಷ್ಟು.",
  "t2.radio":"ರೇಡಿಯೋ ತರಂಗಗಳು ಅತ್ಯಂತ ಉದ್ದ. ಇವು ಎಫ್ಎಂ, ಟಿವಿ, ಫೋನ್ ಸಂಕೇತಗಳನ್ನು ಒಯ್ಯುತ್ತವೆ ಮತ್ತು ಕಟ್ಟಡಗಳ ಸುತ್ತ ಸುಲಭವಾಗಿ ಬಾಗುತ್ತವೆ.",
  "t2.micro":"ಸೂಕ್ಷ್ಮ ತರಂಗಗಳನ್ನು ಮೊಬೈಲ್ ಫೋನ್, ವೈ-ಫೈ, ಉಪಗ್ರಹ ಸಂಪರ್ಕ ಮತ್ತು ಮೈಕ್ರೋವೇವ್ ಓವನ್‌ಗಳಲ್ಲಿ ಬಳಸುತ್ತಾರೆ; ಓವನ್ ಆಹಾರದ ನೀರಿನ ಅಣುಗಳನ್ನು ಕಂಪಿಸುತ್ತದೆ.",
  "t2.ir":"ಅವಗೆಂಪನ್ನು ನಾವು ಶಾಖವಾಗಿ ಅನುಭವಿಸುತ್ತೇವೆ. ರಿಮೋಟ್ ಕಂಟ್ರೋಲ್, ರಾತ್ರಿ ಕ್ಯಾಮೆರಾ, ಸೂರ್ಯ ಅಥವಾ ಬೆಂಕಿಯ ಶಾಖ ಇದನ್ನೇ ಬಳಸುತ್ತವೆ.",
  "t2.vis":"ದೃಶ್ಯ ಬೆಳಕು ನಮ್ಮ ಕಣ್ಣುಗಳು ಕಾಣುವ ಸಣ್ಣ ಭಾಗ: ಕೆಂಪಿಗೆ ತರಂಗದೂರ ಹೆಚ್ಚು, ನೇರಳೆಗೆ ಕಡಿಮೆ.",
  "t2.uv":"ಸೂರ್ಯನ ನೇರಳಾತೀತ ಕಿರಣಗಳು ಚರ್ಮವನ್ನು ಕಪ್ಪಾಗಿಸಿ ಸುಡುತ್ತವೆ, ದೇಹ ವಿಟಮಿನ್ D ತಯಾರಿಸಲು ನೆರವಾಗುತ್ತವೆ. ಸನ್‌ಸ್ಕ್ರೀನ್ ಮತ್ತು ನೆರಳು ನಮ್ಮನ್ನು ಕಾಪಾಡುತ್ತವೆ.",
  "t2.xray":"ಎಕ್ಸ್-ಕಿರಣಗಳು ಮೃದು ಅಂಗಾಂಶದ ಮೂಲಕ ಹೋಗುತ್ತವೆ, ಆದರೆ ಮೂಳೆ ತಡೆಯುತ್ತದೆ; ಹಾಗಾಗಿ ಫಿಲ್ಮ್ ಮೇಲೆ ಮೂಳೆಗಳು ಕಾಣುತ್ತವೆ. ಪ್ರಮಾಣವನ್ನು ಕಡಿಮೆ ಇಡುತ್ತಾರೆ, ಸಿಬ್ಬಂದಿ ರಕ್ಷಾಕವಚದ ಹಿಂದೆ ನಿಲ್ಲುತ್ತಾರೆ.",
  "t2.gamma":"ಗಾಮಾ ಕಿರಣಗಳಿಗೆ ಆವೃತ್ತಿ ಮತ್ತು ಶಕ್ತಿ ಅತ್ಯಧಿಕ. ಇವು ವಿಕಿರಣಶೀಲ ಬೀಜಕೇಂದ್ರಗಳಿಂದ ಬರುತ್ತವೆ; ವೈದ್ಯಕೀಯ ಉಪಕರಣಗಳನ್ನು ಕ್ರಿಮಿರಹಿತಗೊಳಿಸಲು ಬಳಸುತ್ತಾರೆ.",
  "t3":"ಕೇಳಿ: ಆವೃತ್ತಿ ಎರಡರಷ್ಟಾದರೆ ತರಂಗದೂರಕ್ಕೆ ಏನಾಗುತ್ತದೆ? (ಅರ್ಧ, ಅಂದರೆ {L2}, ಏಕೆಂದರೆ ವೇಗ c ಬದಲಾಗುವುದಿಲ್ಲ.)",
  "t4.fm":"ಎಫ್ಎಂ ಕೇಂದ್ರಗಳು ಸುಮಾರು 88–108 × 10⁶ Hz ನಲ್ಲಿ ಪ್ರಸಾರ ಮಾಡುತ್ತವೆ; ಆದ್ದರಿಂದ ಅವುಗಳ ತರಂಗಗಳು ಸುಮಾರು 3 m ಉದ್ದ. ಕಾರಿನ ಆಂಟೆನಾ ಅದರ ಸುಮಾರು ಕಾಲು ಭಾಗ.",
  "t4.micro":"ಮೈಕ್ರೋವೇವ್ ಓವನ್ ಸುಮಾರು 2.45 × 10⁹ Hz (λ ≈ 12 cm) ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಬಾಗಿಲಿನ ಲೋಹದ ಜಾಲರಿಯ ರಂಧ್ರಗಳು 12 cm ಗಿಂತ ತುಂಬಾ ಚಿಕ್ಕವು; ಆದ್ದರಿಂದ ತರಂಗಗಳು ಒಳಗೇ ಉಳಿಯುತ್ತವೆ.",
  "t4.remote":"ಟಿವಿ ರಿಮೋಟ್ ಸುಮಾರು 940 nm ಅವಗೆಂಪು ಮಿಂಚುಗಳನ್ನು ಕಳುಹಿಸುತ್ತದೆ; ಅದು ನಮ್ಮ ಕಣ್ಣುಗಳಿಗೆ ಸ್ವಲ್ಪ ಉದ್ದ. ಅನೇಕ ಫೋನ್ ಕ್ಯಾಮೆರಾಗಳು ಆ ಮಿಂಚನ್ನು ತೋರಿಸುತ್ತವೆ.",
  "t4.xray":"ಆಸ್ಪತ್ರೆಯ ಎಕ್ಸ್-ಕಿರಣ ಚಿತ್ರದಲ್ಲಿ ಸುಮಾರು 0.01–1 nm ತರಂಗದೂರ ಬಳಸುತ್ತಾರೆ. ಇದು ಸಾಮಾನ್ಯ ಮಾಹಿತಿ ಮಾತ್ರ: ಪರೀಕ್ಷೆಗಳನ್ನು ವೈದ್ಯರು ನಿರ್ಧರಿಸುತ್ತಾರೆ.",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {f} Hz ಆವೃತ್ತಿಯ ಒಂದು ವಿದ್ಯುತ್ಕಾಂತೀಯ ತರಂಗ. ಅದರ ತರಂಗದೂರ ಕಂಡುಹಿಡಿದು, ಅದು ರೋಹಿತದ ಯಾವ ಭಾಗ ಎಂದು ಹೇಳಿ.",
  "q2":"ಒಂದು ಎಫ್ಎಂ ರೇಡಿಯೋ ಕೇಂದ್ರ {f} × 10⁶ Hz ನಲ್ಲಿ ಪ್ರಸಾರ ಮಾಡುತ್ತದೆ. ಅದರ ತರಂಗಗಳ ತರಂಗದೂರ ಎಷ್ಟು?",
  "q3":"ಒಂದು ಮೈಕ್ರೋವೇವ್ ಓವನ್ {f} × 10⁹ Hz ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ತರಂಗದೂರವನ್ನು cm ನಲ್ಲಿ ಕಂಡುಹಿಡಿಯಿರಿ. ಒಳಗಿನ ಬಿಸಿ ಬಿಂದುಗಳು ಅರ್ಧ ತರಂಗದೂರದ ಅಂತರದಲ್ಲಿರುತ್ತವೆ: ಅವು ಎಷ್ಟು ದೂರದಲ್ಲಿವೆ?",
  "a3":"λ = {L} cm; ಬಿಸಿ ಬಿಂದುಗಳು {h} cm ಅಂತರದಲ್ಲಿ",
  "q4":"ಒಂದು ವಿದ್ಯುತ್ಕಾಂತೀಯ ತರಂಗದ ತರಂಗದೂರ {L} {u}. ಅದರ ಆವೃತ್ತಿ ಮತ್ತು ರೋಹಿತದ ಭಾಗವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "t5":"ವಿದ್ಯುತ್ಕಾಂತೀಯ ತರಂಗಗಳು ಅಡ್ಡ ತರಂಗಗಳು: ವಿದ್ಯುತ್ ಕ್ಷೇತ್ರ E ಮತ್ತು ಕಾಂತ ಕ್ಷೇತ್ರ B ಸೆಕೆಂಡಿಗೆ {f} ಬಾರಿ ಕಂಪಿಸುತ್ತವೆ, ಪರಸ್ಪರ ಮತ್ತು ಚಲನೆಯ ದಿಕ್ಕಿಗೆ ಲಂಬವಾಗಿ. ಅವುಗಳ ಗರಿಷ್ಠ ಮೌಲ್ಯಗಳು E₀ = c B₀ ಮೂಲಕ ಸಂಬಂಧಿಸಿವೆ; ಅಡ್ಡ ತರಂಗಗಳನ್ನು ಮಾತ್ರ ಧ್ರುವೀಕರಿಸಬಹುದು.",
  "t6":"ಮ್ಯಾಕ್ಸ್‌ವೆಲ್‌ನ ಸ್ಥಳಾಂತರ ವಿದ್ಯುತ್ ಪ್ರವಾಹ: ಆವೇಶಗೊಳ್ಳುತ್ತಿರುವ ಧಾರಕದ ಫಲಕಗಳ ನಡುವೆ ಆವೇಶ ಹರಿಯುವುದಿಲ್ಲ, ಆದರೂ ಅಲ್ಲಿ ಬದಲಾಗುವ ವಿದ್ಯುತ್ ಕ್ಷೇತ್ರ ಪ್ರವಾಹದಂತೆಯೇ ಕಾಂತ ಕ್ಷೇತ್ರವನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ, I_d = ε₀ dΦ_E/dt. ಬದಲಾಗುವ E, B ಯನ್ನು; ಬದಲಾಗುವ B, E ಯನ್ನು ಉಂಟುಮಾಡುತ್ತವೆ; ಎರಡೂ ಪರಸ್ಪರ ಉಳಿಸಿಕೊಂಡು ಬೆಳಕಿನ ತರಂಗವಾಗಿ ಸಾಗುತ್ತವೆ.",
  "v.E":"ಒಂದು ಫೋಟಾನ್‌ನ ಶಕ್ತಿ","t7":"ಪ್ರತಿ ಫೋಟಾನ್ E = hf = {E} eV ಶಕ್ತಿ ಹೊಂದಿದೆ. ಚರ್ಮ ಅಥವಾ ಡಿಎನ್‌ಎಯ ರಾಸಾಯನಿಕ ಬಂಧವನ್ನು ಮುರಿಯಲು ಸುಮಾರು 3–5 eV ಬೇಕು, ಆದ್ದರಿಂದ ವಸ್ತುವಿನ ಮೇಲಿನ ಪರಿಣಾಮ ಫೋಟಾನ್ ಅನ್ನು ಅವಲಂಬಿಸಿದೆ, ಪ್ರಕಾಶವನ್ನು ಮಾತ್ರವಲ್ಲ: {fx}","fx.rot":"ರೇಡಿಯೋ ಮತ್ತು ಸೂಕ್ಷ್ಮ ತರಂಗ ಫೋಟಾನ್‌ಗಳು ಬಂಧ ಮುರಿಯಲು ತೀರಾ ದುರ್ಬಲ; ಅವು ಅಣುಗಳನ್ನು ತಿರುಗಿಸಿ ಅಲುಗಾಡಿಸುತ್ತವೆ, ಇದರಿಂದ ವಸ್ತು ಬಿಸಿಯಾಗುತ್ತದೆ (ಮೈಕ್ರೋವೇವ್ ಒಲೆ ಆಹಾರವನ್ನು ಹೀಗೆ ಬಿಸಿ ಮಾಡುತ್ತದೆ).","fx.vib":"ಅವಗೆಂಪು ಫೋಟಾನ್‌ಗಳು ಅಣುಗಳನ್ನು ವೇಗವಾಗಿ ಕಂಪಿಸುವಂತೆ ಮಾಡುತ್ತವೆ: ನಮಗೆ ಶಾಖವಾಗಿ ಅನಿಸುತ್ತವೆ, ಆದರೆ ಬಂಧ ಮುರಿಯುವುದಿಲ್ಲ.","fx.vis":"ಗೋಚರ ಫೋಟಾನ್‌ಗಳು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಮೇಲಿನ ಮಟ್ಟಗಳಿಗೆ ಏರಿಸಬಲ್ಲವು: ದೃಷ್ಟಿ ಮತ್ತು ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ ಹೀಗೆ ನಡೆಯುತ್ತವೆ, ಆದರೆ ಬಂಧಗಳು ಬಹುತೇಕ ಮುರಿಯುವುದಿಲ್ಲ.","fx.uv":"ನೇರಳಾತೀತ ಫೋಟಾನ್‌ಗಳು ಚರ್ಮ ಮತ್ತು ಡಿಎನ್‌ಎ ಬಂಧಗಳನ್ನು ಮುರಿಯಬಲ್ಲವು: ಬಿಸಿಲಿನ ಸುಡುವಿಕೆ, ಕಣ್ಣಿನ ಹಾನಿ, ಚರ್ಮದ ಕ್ಯಾನ್ಸರ್ ಅಪಾಯ ಹೆಚ್ಚು; ಸನ್‌ಸ್ಕ್ರೀನ್ ಮತ್ತು ತಂಪು ಕನ್ನಡಕ ಅವನ್ನು ತಡೆಯುತ್ತವೆ.","fx.ion":"ಎಕ್ಸ್-ಕಿರಣ ಮತ್ತು ಗಾಮಾ ಫೋಟಾನ್‌ಗಳು ಪರಮಾಣುಗಳಿಂದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಹೊರಹಾಕುತ್ತವೆ (ಅಯಾನೀಕರಿಸುವ ವಿಕಿರಣ), ದೇಹದೊಳಗಿನ ಕೋಶಗಳಿಗೆ ಹಾನಿ ಮಾಡಬಹುದು, ಆದ್ದರಿಂದ ಪ್ರಮಾಣವನ್ನು ಸಾಧ್ಯವಾದಷ್ಟು ಕಡಿಮೆ ಇಟ್ಟು ಸಿಬ್ಬಂದಿ ರಕ್ಷಾಕವಚದ ಹಿಂದೆ ನಿಲ್ಲುತ್ತಾರೆ.","q7":"ಫೋಟಾನ್ 1 ರ f = {f1} Hz, ಫೋಟಾನ್ 2 ರ f = {f2} Hz. E = hf ಬಳಸಿ ಪ್ರತಿಯೊಂದರ ಶಕ್ತಿಯನ್ನು eV ಯಲ್ಲಿ ಕಂಡುಹಿಡಿಯಿರಿ. ಯಾವುದಾದರೂ {B} eV ರಾಸಾಯನಿಕ ಬಂಧವನ್ನು ಮುರಿಯಬಲ್ಲದೇ?","a7":"ಫೋಟಾನ್ 2 ({E} eV) ಮಾತ್ರ {B} eV ಬಂಧವನ್ನು ಮುರಿಯಬಲ್ಲದು; ಫೋಟಾನ್ 1 ವಸ್ತುವನ್ನು ಬಿಸಿ ಮಾಡುತ್ತದೆ ಅಷ್ಟೇ.","a7n":"ಯಾವುದೂ ಇಲ್ಲ: ಫೋಟಾನ್ 2 ಕ್ಕೂ {E} eV ಮಾತ್ರ, ಇದು {B} eV ಗಿಂತ ಕಡಿಮೆ.",
  "q5":"{A} m² ವಿಸ್ತೀರ್ಣದ ಫಲಕಗಳಿರುವ ಸಮಾಂತರ ಫಲಕ ಧಾರಕ ಆವೇಶಗೊಳ್ಳುತ್ತಿದೆ. ಫಲಕಗಳ ನಡುವಿನ ವಿದ್ಯುತ್ ಕ್ಷೇತ್ರ {k} × 10¹² V/(m·s) ದರದಲ್ಲಿ ಹೆಚ್ಚುತ್ತಿದೆ. ಫಲಕಗಳ ನಡುವಿನ ಸ್ಥಳಾಂತರ ಪ್ರವಾಹ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5":"ವಿದ್ಯುತ್ ಅಭಿವಾಹ Φ_E = E A, ಆದ್ದರಿಂದ dΦ_E/dt = A dE/dt",
  "q6":"ಒಂದು ವಿದ್ಯುತ್ಕಾಂತೀಯ ತರಂಗದಲ್ಲಿ ಗರಿಷ್ಠ ಕಾಂತ ಕ್ಷೇತ್ರ B₀ = {b} × 10⁻⁸ T. ಗರಿಷ್ಠ ವಿದ್ಯುತ್ ಕ್ಷೇತ್ರ E₀ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s6":"E ಮತ್ತು B ಒಂದೇ ಹಂತದಲ್ಲಿವೆ, ಪರಸ್ಪರ ಮತ್ತು ಚಲನೆಯ ದಿಕ್ಕಿಗೆ ಲಂಬವಾಗಿ"
 }
},
kw:{
  en:{law:["displacement current","electromagnetic spectrum","electromagnetic wave","em spectrum","em wave","c = fλ","c=fλ","speed of light","microwave","x-ray","ultraviolet","gamma ray"],
    ex:{fm:["fm radio","fm station","radio wave"],micro:["microwave oven","microwave"],remote:["tv remote","remote control","infrared remote"],xray:["x-ray","xray","bone scan"]},
    emb:["electromagnetic spectrum","electromagnetic wave","em spectrum","em wave"]},
  es:{law:["corriente de desplazamiento","espectro electromagnético","onda electromagnética","ondas electromagnéticas","velocidad de la luz","microondas","rayos x","ultravioleta"],
    ex:{fm:["emisora fm","radio fm","fm de radio","ondas de radio"],micro:["horno de microondas","microondas"],remote:["control remoto","mando a distancia"],xray:["rayos x","radiografía"]},
    emb:["espectro electromagnético","onda electromagnética","ondas electromagnéticas"]},
  hi:{law:["विस्थापन धारा","विद्युतचुंबकीय स्पेक्ट्रम","विद्युत चुंबकीय स्पेक्ट्रम","विद्युतचुंबकीय तरंग","विद्युत चुंबकीय तरंग","सूक्ष्म तरंग","एक्स-किरण","पराबैंगनी"],
    ex:{fm:["एफएम","रेडियो स्टेशन"],micro:["माइक्रोवेव","माइक्रोवेव ओवन"],remote:["टीवी रिमोट","रिमोट"],xray:["एक्स-किरण","एक्स किरण"]},
    emb:["विद्युतचुंबकीय स्पेक्ट्रम","विद्युत चुंबकीय स्पेक्ट्रम","विद्युतचुंबकीय तरंग","विद्युत चुंबकीय तरंग","सूक्ष्म तरंग","एक्स-किरण","एक्स किरण","माइक्रोवेव"]},
  te:{law:["స్థానభ్రంశ ప్రవాహ","స్థానభ్రంశ విద్యుత్","విద్యుదయస్కాంత వర్ణపట","విద్యుదయస్కాంత తరంగ","సూక్ష్మ తరంగ","ఎక్స్-కిరణ","అతినీలలోహిత"],
    ex:{fm:["ఎఫ్ఎం","రేడియో కేంద్ర"],micro:["మైక్రోవేవ్","మైక్రోవేవ్ ఓవెన్"],remote:["టీవీ రిమోట్","రిమోట్"],xray:["ఎక్స్-కిరణ","ఎక్స్ కిరణ"]},
    emb:["విద్యుదయస్కాంత వర్ణపట","విద్యుదయస్కాంత తరంగ","సూక్ష్మ తరంగ","ఎక్స్-కిరణ","ఎక్స్ కిరణ","మైక్రోవేవ్"]},
  ta:{law:["இடப்பெயர்ச்சி மின்னோட்ட","மின்காந்த நிறமாலை","மின்காந்த அலை","நுண்ணலை","எக்ஸ்-கதிர்","புற ஊதா"],
    ex:{fm:["பண்பலை","எஃப்எம்","வானொலி நிலைய"],micro:["நுண்ணலை அடுப்பு","மைக்ரோவேவ்"],remote:["டிவி ரிமோட்","ரிமோட்"],xray:["எக்ஸ்-கதிர்","எக்ஸ் கதிர்"]},
    emb:["மின்காந்த நிறமாலை","மின்காந்த அலை","நுண்ணலை","எக்ஸ்-கதிர்","எக்ஸ் கதிர்","மைக்ரோவேவ்"]},
  kn:{law:["ಸ್ಥಳಾಂತರ ವಿದ್ಯುತ್ ಪ್ರವಾಹ","ಸ್ಥಳಾಂತರ ಪ್ರವಾಹ","ವಿದ್ಯುತ್ಕಾಂತೀಯ ರೋಹಿತ","ವಿದ್ಯುತ್ಕಾಂತೀಯ ತರಂಗ","ಸೂಕ್ಷ್ಮ ತರಂಗ","ಎಕ್ಸ್-ಕಿರಣ","ನೇರಳಾತೀತ"],
    ex:{fm:["ಎಫ್ಎಂ","ರೇಡಿಯೋ ಕೇಂದ್ರ"],micro:["ಮೈಕ್ರೋವೇವ್","ಮೈಕ್ರೋವೇವ್ ಓವನ್"],remote:["ಟಿವಿ ರಿಮೋಟ್","ರಿಮೋಟ್"],xray:["ಎಕ್ಸ್-ಕಿರಣ","ಎಕ್ಸ್ ಕಿರಣ"]},
    emb:["ವಿದ್ಯುತ್ಕಾಂತೀಯ ರೋಹಿತ","ವಿದ್ಯುತ್ಕಾಂತೀಯ ತರಂಗ","ಸೂಕ್ಷ್ಮ ತರಂಗ","ಎಕ್ಸ್-ಕಿರಣ","ಎಕ್ಸ್ ಕಿರಣ","ಮೈಕ್ರೋವೇವ್"]}
}
});
})(window.TB);
