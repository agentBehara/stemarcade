// The Ear & Hearing (decibels) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,pick}=TB;
const ID='ear', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
// Sound level L = 10 log₁₀(I ÷ I₀) dB, I₀ = 10⁻¹² W/m² (the faintest sound a young ear hears).
// Safe listening each day (NIOSH): 85 dB for 8 h, half the time for every +3 dB: T = 8 ÷ 2^((L − 85) ÷ 3) h; below 80 dB no limit.
// Place on the cochlea (Greenwood): f = 165.4 × (10^(2.1x) − 0.88), x = fraction of the way from the tip (apex); high pitches near the base.
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sci=x=>{ if(!(x>0)||!isFinite(x)) return '—'; const e=Math.floor(Math.log10(x)+1e-9), m=x/Math.pow(10,e); return (Math.abs(m-1)<0.005?'':fmt(m,2)+' × ')+'10'+String(e).split('').map(d=>SUP[d]).join(''); };
const safeH=L=>8/Math.pow(2,(L-85)/3);
const tm=h=>h>=1?tx('tm.h',{v:fmt(h)}):h>=1/60?tx('tm.m',{v:fmt(h*60)}):tx('tm.s',{v:fmt(h*3600)});
TB.topic({
id:ID, subj:'bio', ord:35,
hint:[],
route:[{re:'\\d\\s*(db\\b|decib|डेसिबल|డెసిబెల్|டெசிபல்|ಡೆಸಿಬ)',s:8},{kw:'eb',s:6},{re:'(^|[\\s,.:;])(कान|कानों)([\\s,.:;?]|$)',s:6}],   // a level in dB, or ear / hearing words
formula:'L = 10 log₁₀(I ÷ I₀) dB',
params:{ L:{l:'p.L',u:'dB',min:0,max:140,step:1}, f:{l:'p.f',u:'Hz',min:20,max:20000,step:10}, t:{l:'p.t',u:'h',min:0.1,max:12,step:0.1} },
examples:[
  {id:'headphones',set:{L:95,f:1000,t:2}},
  {id:'classroom',set:{L:65,f:500,t:6}},
  {id:'firecrackers',set:{L:140,f:2000,t:0.1}},
  {id:'hearingtest',set:{L:25,f:4000,t:0.1}}
],
calc(p){ const I=1e-12*Math.pow(10,p.L/10), x=Math.pow(10,p.L/10), T=safeH(p.L), risk=p.L>80, d=risk?p.t/T*100:0, lam=343/p.f,
  xa=clamp(Math.log10(p.f/165.4+0.88)/2.1,0,1); return {I,x,T,risk,d,lam,base:1-xa}; },
vals(p,r,ex){ return [[tx('p.L'),fmt(p.L)+' dB'],[tx('v.I'),sci(r.I)+' W/m²'],[tx('v.x'),'× '+sci(r.x)],[tx('v.T'),r.risk?tm(r.T):tx('nolimit')],[tx('v.d'),r.risk?fmt(r.d,0)+' %':'0 %'],
  [tx('p.f'),fmt(p.f)+' Hz'],[tx('v.lam'),fmt(r.lam,3)+' m'],[tx('v.place'),fmt(r.base*100,0)+' %']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], L=fmt(p.L), S=(k,v)=>tx('sw.'+k,v), id=['headphones','classroom','firecrackers','hearingtest'].includes(ex.id)?ex.id:'headphones';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and times are filled in with {placeholders}.
  out.push(S('ex_'+id)+' '+S('snd',{L,f:fmt(p.f),t:tm(p.t)}));
  out.push(S('idea'));
  out.push(p.L<1?S('db0'):S('dbX',{L,x:sci(r.x)}));
  out.push(r.risk?S(r.d>1000?'riskFar':r.d>100?'riskOver':'riskPct',{L,T:tm(r.T),t:tm(p.t),d:fmt(r.d,0)}):S('noRisk',{L}));
  out.push(S('x_'+id));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{L:fmt(p.L),x:sci(r.x)}),r.risk?tx('t2',{L:fmt(p.L),T:tm(r.T),t:fmt(p.t),d:fmt(r.d,0)}):tx('t2safe',{L:fmt(p.L)}),tx('t3.'+ex.id),
  tx('t4',{f:fmt(p.f),lam:fmt(r.lam,3),b:fmt(r.base*100,0)}),tx('dt1')]; },
draw(c,W,H0,p,r,t,ex){
  const id=ex.id, fin=t>=999, tt=fin?0:t, ph=fin?1:clamp((t%8)/5,0,1);
  sky(c,W,H0);
  c.fillStyle=THEME.panel; rr(c,10,60,500,470,14); c.fill();
  // sound waves arriving: spacing follows the wavelength (scaled), thickness follows the level
  const sp=clamp(r.lam*45,10,70), lw=1+4*p.L/140; c.strokeStyle=THEME.vel; c.lineWidth=lw;
  for(let i=0;i<8;i++){ const R=((tt*60)+i*sp)%(8*sp); if(R<8||R>110) continue; c.globalAlpha=clamp(1-R/120,0,1); c.beginPath(); c.arc(-40+R+20,300,40,-0.6,0.6); c.stroke(); }
  c.globalAlpha=1;
  // outer ear, ear canal, eardrum, ear bones, cochlea, nerve
  c.fillStyle='#f2c6a0'; c.beginPath(); c.ellipse(110,290,48,84,0,0,7); c.fill(); c.fillStyle='#e0a882'; c.beginPath(); c.ellipse(118,290,26,52,0,0,7); c.fill();
  c.fillStyle='#d39b77'; c.fillRect(130,272,160,36);
  const A=fin?0:clamp(p.L/140*7,0,8)*Math.sin(tt*2*Math.PI*clamp(p.f/400,0.5,6));
  c.fillStyle='#ffab91'; c.beginPath(); c.ellipse(292+A,290,6,34,0,0,7); c.fill(); c.strokeStyle='#bf360c'; c.lineWidth=2; c.stroke();
  c.strokeStyle='#efebe9'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(298+A,282); c.lineTo(318+A*0.7,268); c.lineTo(336+A*0.5,290); c.lineTo(354+A*0.3,296); c.stroke(); c.lineCap='butt';
  const cx=415, cy=290, turns=2.5, TH=turns*2*Math.PI, R0=56, pt=s=>{ const th=s*TH, rad=R0*(1-0.82*s); return [cx-rad*Math.cos(th),cy+rad*Math.sin(th)]; };
  c.strokeStyle='#ce93d8'; c.lineWidth=12; c.beginPath(); for(let i=0;i<=80;i++){ const [x,y]=pt(i/80); i?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
  // hair cells along the cochlea: bent and red when today's dose is over 100 %
  const dmg=r.d>100; for(let i=0;i<=24;i++){ const [x,y]=pt(i/24); c.fillStyle=dmg&&i%3===0?'#e53935':'#6a1b9a'; c.beginPath(); c.arc(x,y,2.5,0,7); c.fill(); }
  const [px,py]=pt(r.base), pulse=fin?1:0.6+0.4*Math.abs(Math.sin(tt*6)); c.fillStyle=THEME.gold; c.beginPath(); c.arc(px,py,9*pulse+3,0,7); c.fill();
  c.strokeStyle='#ffd54f'; c.lineWidth=4; c.beginPath(); c.moveTo(cx,cy); c.quadraticCurveTo(450,220,480,170); c.stroke();
  c.fillStyle='#f8bbd0'; c.beginPath(); c.ellipse(480,150,26,20,0,0,7); c.fill();
  // the example: headphones / classroom / firecracker / audiometer
  if(id==='headphones'){ c.strokeStyle='#37474f'; c.lineWidth=8; c.beginPath(); c.arc(110,250,80,Math.PI*1.1,Math.PI*1.9); c.stroke(); c.fillStyle='rgba(38,50,56,0.55)'; rr(c,60,240,40,100,12); c.fill();
    const nb=Math.round(p.L/20); c.fillStyle=THEME.force; for(let i=0;i<nb;i++) c.fillRect(30+i*14,120,10,-(8+i*6)); }
  else if(id==='classroom'){ c.fillStyle='#2e7d32'; c.fillRect(180,90,150,60); c.strokeStyle='#8d6e63'; c.lineWidth=4; c.strokeRect(180,90,150,60);
    for(let i=0;i<3;i++) person(c,40+i*40,200+Math.sin(tt*3+i)*2,0.6,'#5c6bc0'); }
  else if(id==='firecrackers'){ const k=fin?1:(tt*1.2)%1, R=10+60*k; c.strokeStyle='#ff6f00'; c.lineWidth=3;
    for(let i=0;i<12;i++){ const a=i*Math.PI/6; c.beginPath(); c.moveTo(80+Math.cos(a)*R*0.4,130+Math.sin(a)*R*0.4); c.lineTo(80+Math.cos(a)*R,130+Math.sin(a)*R*0.8); c.stroke(); }
    c.fillStyle='#ffd54f'; c.beginPath(); c.arc(80,130,8,0,7); c.fill(); }
  else { c.fillStyle='#eceff1'; rr(c,180,88,140,64,8); c.fill(); c.strokeStyle='#607d8b'; c.lineWidth=2; c.stroke();
    c.fillStyle='#455a64'; c.beginPath(); c.arc(214,120,14,0,7); c.fill(); c.strokeStyle='#ffca28'; c.lineWidth=3; c.beginPath(); c.moveTo(214,120); c.lineTo(214+12*Math.cos(tt),120+12*Math.sin(tt)); c.stroke();
    c.fillStyle=Math.floor(tt*2)%2?'#43a047':'#c8e6c9'; c.beginPath(); c.arc(292,108,7,0,7); c.fill();
    c.strokeStyle='#37474f'; c.lineWidth=6; c.beginPath(); c.arc(110,250,80,Math.PI*1.1,Math.PI*1.9); c.stroke(); }
  label(c,tx('c.ex.'+id),300,40,THEME.ink,15);
  label(c,tx('c.outer'),110,395,THEME.ink,12); label(c,tx('c.drum'),262,345,THEME.ink,12); label(c,tx('c.bones'),330,236,THEME.ink,12);
  label(c,tx('c.coch'),430,370,THEME.ink,12); label(c,tx('c.nerve'),440,110,THEME.ink,12);
  label(c,tx('c.place',{f:fmt(p.f)}),300,440,THEME.gold,13);
  if(dmg) label(c,tx('c.dmg'),300,480,THEME.force,13);
  // right: readout, dB ladder with everyday sounds, today's dose
  readout(c,[tx('c.L',{L:fmt(p.L)}),tx('c.x',{x:sci(r.x)}),r.risk?tx('c.T',{T:tm(r.T)}):tx('c.safe'),tx('c.f',{f:fmt(p.f),lam:fmt(r.lam,3)})],530,12);
  const bx=560, Y=L=>470-L*2.1;
  for(let L=0;L<140;L+=10){ c.fillStyle=L<70?'#43a047':L<85?'#c0ca33':L<100?'#fb8c00':L<120?'#e53935':'#8e24aa'; c.fillRect(bx,Y(L+10),26,21); }
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='right'; for(const L of [0,40,80,120,140]) c.fillText(String(L),bx-6,Y(L)+4);
  [[0,'r0'],[30,'r30'],[60,'r60'],[85,'r85'],[100,'r100'],[120,'r120'],[140,'r140']].forEach(([L,k])=>label(c,L+' dB · '+tx('c.'+k),bx+40,Y(L),L>=85?THEME.force:THEME.ink,12,'left'));
  const Lm=p.L*ph; c.fillStyle=THEME.ink; c.beginPath(); c.moveTo(bx-2,Y(Lm)); c.lineTo(bx-16,Y(Lm)-8); c.lineTo(bx-16,Y(Lm)+8); c.fill();
  const gx=540, gw=400, fr=clamp(r.d/200,0,1)*ph; c.fillStyle=THEME.grid; rr(c,gx,505,gw,18,8); c.fill();
  c.fillStyle=r.d>100?THEME.force:THEME.good; rr(c,gx,505,Math.max(8,gw*fr),18,8); c.fill();
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx+gw/2,500); c.lineTo(gx+gw/2,528); c.stroke();
  label(c,tx('c.dose',{d:fmt(r.d,0)}),gx+gw/2,490,THEME.ink,13);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{L:fmt(p.L),t:fmt(p.t)}),
    steps:[`I ÷ I₀ = 10^(${fmt(p.L)} ÷ 10) = ${sci(r.x)}`,r.risk?tx('s1b',{L:fmt(p.L),T:tm(r.T)}):tx('s1safe'),r.risk?tx('s1c',{t:fmt(p.t),T:fmt(r.T,3),d:fmt(r.d,0)}):tx('s1c0')],
    ans:r.risk?tx('a1',{x:sci(r.x),T:tm(r.T),d:fmt(r.d,0)}):tx('a1safe',{x:sci(r.x)})};
  const L2=pick([50,60,70]), D2=pick([10,20,30]);
  const q2={q:tx('q2',{a:L2,b:L2+D2}),steps:[`ΔL = ${L2+D2} − ${L2} = ${D2} dB`,`10^(${D2} ÷ 10) = ${fmt(Math.pow(10,D2/10))}`],ans:tx('a2',{k:fmt(Math.pow(10,D2/10))})};
  const n3=pick([1,2,3,4,5]), L3=85+3*n3, T3=8/Math.pow(2,n3);
  const q3={q:tx('q3',{L:L3}),steps:[`(${L3} − 85) ÷ 3 = ${n3}`,`T = 8 ÷ 2^${n3} = ${fmt(T3)} h`],ans:tx('a3',{T:tm(T3)})};
  const L4=pick([130,140,150]), r4=pick([2,4,10,20]), Lr=L4-20*Math.log10(r4);
  const q4={q:tx('q4',{L:L4,r:r4}),steps:[tx('s4a'),`L = ${L4} − 20 × log₁₀(${r4}) = ${fmt(Lr,0)} dB`],ans:tx('a4',{L:fmt(Lr,0)})};
  const QZ=(n,c)=>{ const i=pick(Array.from({length:c},(_,j)=>j)); return {q:tx('qz'+n,{x:tx('qz'+n+'.k'+i)}),steps:[tx('sz'+n),tx('qz'+n+'.a'+i)],ans:tx('qz'+n+'.a'+i)}; };
  return [cur,q2,q3,q4,QZ(1,6)];
},
parse(q,nums,setP,x){
  const low=x.raw.toLowerCase(), K=x.KW, aft=n=>low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().slice(0,14), st=(a,l)=>(l||[]).some(w=>a.startsWith(w));
  nums.forEach(n=>{ if(n.kind) return; const a=aft(n);
    if(st(a,K.dbw)){ setP('L',n.v); n.kind='used'; return; }
    if(st(a,K.khzw)){ setP('f',n.v*1000); n.kind='used'; return; }
    if(st(a,K.hzw)){ setP('f',n.v); n.kind='used'; return; }
    if(st(a,K.minw)){ setP('t',n.v/60); n.kind='used'; return; }
    if(st(a,K.hourw)||/^h\b/.test(a)){ setP('t',n.v); n.kind='used'; } }); },
tests:[
  ["en","headphones at 95 dB for 2 hours a day","headphones",{"L":95,"t":2}],
  ["en","noisy classroom: 65 dB for 6 hours","classroom",{"L":65,"t":6}],
  ["en","firecrackers bursting at 140 dB on Diwali","firecrackers",{"L":140}],
  ["en","hearing test: a 4000 Hz beep at 25 dB","hearingtest",{"L":25,"f":4000}],
  ["en","earphones playing a 2 kHz tone at 100 dB for 30 minutes","headphones",{"L":100,"f":2000,"t":0.5}],
  ["es","auriculares a 95 dB durante 2 horas al día","headphones",{"L":95,"t":2}],
  ["hi","दिवाली के पटाखे 140 डेसिबल","firecrackers",{"L":140}],
  ["te","తరగతి గది శబ్దం 65 డెసిబెల్, 6 గంటలు","classroom",{"L":65,"t":6}],
  ["ta","செவித்திறன் சோதனை: 4000 ஹெர்ட்ஸ் ஒலி 25 டெசிபல்","hearingtest",{"L":25,"f":4000}],
  ["kn","ಹೆಡ್‌ಫೋನ್ 95 ಡೆಸಿಬಲ್, 2 ಗಂಟೆ","headphones",{"L":95,"t":2}]
],
i18n:{
 en:{
   "sw.ex_headphones":"You listen to music in headphones.","sw.ex_classroom":"Your classroom is noisy.","sw.ex_firecrackers":"A firecracker bursts nearby.","sw.ex_hearingtest":"At a hearing test, you hear soft beeps.","sw.snd":"The sound is {L} dB (decibels: how loud), with a pitch of {f} Hz (hertz: shakes per second), for {t}.","sw.idea":"Sound shakes the <b>eardrum</b>. Three tiny ear bones pass the shaking to the <b>cochlea</b>, a snail-shaped tube where hair cells send signals to the brain. Very loud sound damages hair cells, and they <b>do not grow back</b>.","sw.db0":"Every +10 dB is 10 times stronger sound. 0 dB is the faintest sound a young ear can hear.","sw.dbX":"Every +10 dB is 10 times stronger sound. So {L} dB is <b>{x}</b> times stronger than the faintest sound we can hear (0 dB).","sw.riskFar":"Above about 80 dB there is a daily limit. At {L} dB it is safe for about <b>{T}</b> a day, so {t} uses <b>far more than</b> today's safe amount (over 10 times): hearing can be harmed.","sw.riskOver":"Above about 80 dB there is a daily limit. At {L} dB it is safe for about <b>{T}</b> a day, so {t} uses <b>{d} %</b> of today's safe amount: too much, hearing can be harmed.","sw.riskPct":"Above about 80 dB there is a daily limit. At {L} dB it is safe for about <b>{T}</b> a day, so {t} uses <b>{d} %</b> of today's safe amount.","sw.noRisk":"At {L} dB there is no risk to hearing, however long you listen. The limit starts at about 80 to 85 dB.","sw.x_headphones":"Keep the volume below 60 % and take a break every hour.","sw.x_classroom":"Curtains, soft boards and talking in turn make a room quieter.","sw.x_firecrackers":"Sound above about 120 dB hurts: stand far away and cover your ears.","sw.x_hearingtest":"Most young people hear beeps of 0 to 20 dB. If you often ask people to repeat, or your ears ring or hurt, see a doctor.","sw.try":"Try it: move the \"sound level\" slider and watch the safe time and \"today's dose\" change.",
  "dt1":"Structure of the ear: outer ear (pinna, ear canal, eardrum); middle ear with three ossicles — malleus, incus, stapes — that pass vibrations to the oval window, and the Eustachian tube that balances air pressure; inner ear with the cochlea, whose organ of Corti has hair cells that turn vibrations into nerve impulses, and the vestibular apparatus (semicircular canals, utricle, saccule) for balance.","qz1":"Which part of the ear {x}?","sz1":"Follow the sound: pinna → ear canal → eardrum → malleus → incus → stapes → oval window → cochlea → auditory nerve.","qz1.k0":"vibrates first when sound arrives","qz1.a0":"the eardrum (tympanic membrane)","qz1.k1":"is the smallest bone of the body","qz1.a1":"the stapes, the last ossicle","qz1.k2":"balances air pressure on both sides of the eardrum","qz1.a2":"the Eustachian tube","qz1.k3":"has hair cells that make nerve impulses","qz1.a3":"the organ of Corti in the cochlea","qz1.k4":"senses turning of the head for balance","qz1.a4":"the semicircular canals","qz1.k5":"collects sound and guides it inwards","qz1.a5":"the pinna and the ear canal",
  "name":"The Ear & Hearing (decibels)","short":"L = 10 log₁₀(I ÷ I₀)",
  "fsub":"L = sound level in decibels, I = sound intensity (W/m²), I₀ = 10⁻¹² W/m², the faintest sound a young ear can hear. +10 dB = 10 times the intensity; +3 dB = double. Safe each day: 85 dB for 8 h, half the time for every +3 dB.",
  "idea":"Sound waves enter the ear canal and shake the eardrum. Three tiny ear bones pass the shaking to the cochlea, a fluid-filled spiral where hair cells turn it into nerve signals for the brain. High pitches are sensed near the cochlea's base, low pitches near its tip. Very loud sound damages hair cells, and they do not grow back.",
  "p.L":"sound level","p.f":"pitch (frequency)","p.t":"listening time per day",
  "ex.headphones":"🎧 Headphone volume","ex.classroom":"🏫 Classroom noise","ex.firecrackers":"🎆 Firecrackers","ex.hearingtest":"🩺 Hearing test",
  "v.I":"intensity I","v.x":"times the faintest sound","v.T":"safe time per day","v.d":"today's noise dose","v.lam":"wavelength in air","v.place":"place on cochlea (from base)",
  "nolimit":"no limit","tm.h":"{v} h","tm.m":"{v} min","tm.s":"{v} s",
  "c.ex.headphones":"music in headphones","c.ex.classroom":"a noisy classroom","c.ex.firecrackers":"firecracker bursting","c.ex.hearingtest":"audiometer beeps",
  "c.outer":"outer ear","c.drum":"eardrum","c.bones":"ear bones","c.coch":"cochlea","c.nerve":"to the brain",
  "c.place":"{f} Hz is sensed here","c.dmg":"hair cells damaged","c.L":"level: {L} dB","c.x":"intensity: {x} × faintest","c.T":"safe for {T} a day","c.safe":"safe for any time","c.f":"{f} Hz, λ = {lam} m",
  "c.r0":"faintest","c.r30":"whisper","c.r60":"talking","c.r85":"risk starts","c.r100":"loud headphones","c.r120":"pain","c.r140":"firecracker nearby",
  "c.dose":"today's dose: {d} %",
  "t1":"{L} dB means the sound carries {x} times the intensity of the faintest sound we can hear (0 dB). Each +10 dB is 10 times the intensity; each +3 dB doubles it.",
  "t2":"At {L} dB the ear is safe for only about {T} a day. Listening {t} h uses {d} % of today's safe dose.",
  "t2safe":"At {L} dB there is no risk to hearing, however long you listen (the limit starts at about 80–85 dB).",
  "t3.headphones":"Ask: why is music in earbuds riskier than the same song from a speaker across the room? A simple habit: keep the volume below 60 % and take a break every hour.",
  "t3.classroom":"Ask: what makes a classroom noisy, and how could the room be made quieter? Curtains, soft boards and talking in turn all help everyone hear the teacher.",
  "t3.firecrackers":"Ask: why do people's ears ring after firecrackers? Sound above about 120 dB can hurt, and a blast near the ear can damage hearing at once: stand far away and cover the ears.",
  "t3.hearingtest":"In a hearing test, beeps of different pitches get quieter until you can no longer hear them; most young people hear tones of 0–20 dB. Anyone who often asks people to repeat, has ringing in the ears or ear pain should see a doctor.",
  "t4":"A {f} Hz tone (wavelength {lam} m in air) makes the cochlea vibrate most about {b} % of the way from its base: high pitches near the base, low pitches near the tip.",
  "q1":"On the board: sound at {L} dB, heard for {t} h a day. How many times more intense than the faintest sound is it? How long is it safe each day, and what % of the safe dose is used?",
  "s1b":"safe time = 8 h ÷ 2^(({L} − 85) ÷ 3) = {T}","s1safe":"below about 80 dB there is no daily limit",
  "s1c":"dose = {t} ÷ {T} × 100 = {d} %","s1c0":"dose = 0 %",
  "a1":"{x} times; safe for {T}; {d} % of the daily dose","a1safe":"{x} times; safe for any listening time",
  "q2":"A library is {a} dB and a busy canteen is {b} dB. How many times more intense is the canteen's sound?",
  "a2":"{k} times more intense",
  "q3":"A machine in a school workshop makes {L} dB. Using 85 dB for 8 h and half the time for each +3 dB, how long is it safe to work near it each day?",
  "a3":"about {T}",
  "q4":"A firecracker is {L} dB at 1 m. The level falls by 6 dB each time the distance doubles. What is the level {r} m away?",
  "s4a":"level falls by 20 × log₁₀(distance ratio)",
  "a4":"about {L} dB"
 },
 es:{
   "sw.ex_headphones":"Escuchas música con auriculares.","sw.ex_classroom":"Tu clase es ruidosa.","sw.ex_firecrackers":"Un petardo explota cerca.","sw.ex_hearingtest":"En una prueba de audición, oyes pitidos suaves.","sw.snd":"El sonido es de {L} dB (decibelios: qué tan fuerte), con un tono de {f} Hz (hercios: vibraciones por segundo), durante {t}.","sw.idea":"El sonido hace vibrar el <b>tímpano</b>. Tres huesecillos del oído pasan la vibración a la <b>cóclea</b>, un tubo con forma de caracol donde las células ciliadas envían señales al cerebro. Un sonido muy fuerte daña las células ciliadas, y <b>no vuelven a crecer</b>.","sw.db0":"Cada +10 dB es un sonido 10 veces más intenso. 0 dB es el sonido más débil que puede oír un oído joven.","sw.dbX":"Cada +10 dB es un sonido 10 veces más intenso. Así que {L} dB es <b>{x}</b> veces más intenso que el sonido más débil que podemos oír (0 dB).","sw.riskFar":"Por encima de unos 80 dB hay un límite diario. A {L} dB es seguro durante unas <b>{T}</b> al día, así que {t} usan <b>mucho más</b> de la cantidad segura de hoy (más de 10 veces): el oído puede dañarse.","sw.riskOver":"Por encima de unos 80 dB hay un límite diario. A {L} dB es seguro durante unas <b>{T}</b> al día, así que {t} usan el <b>{d} %</b> de la cantidad segura de hoy: demasiado, el oído puede dañarse.","sw.riskPct":"Por encima de unos 80 dB hay un límite diario. A {L} dB es seguro durante unas <b>{T}</b> al día, así que {t} usan el <b>{d} %</b> de la cantidad segura de hoy.","sw.noRisk":"A {L} dB no hay riesgo para el oído, por mucho que escuches. El límite empieza en unos 80 a 85 dB.","sw.x_headphones":"Mantén el volumen por debajo del 60 % y descansa cada hora.","sw.x_classroom":"Las cortinas, los paneles blandos y hablar por turnos hacen que una sala sea más silenciosa.","sw.x_firecrackers":"El sonido por encima de unos 120 dB duele: ponte lejos y tápate los oídos.","sw.x_hearingtest":"La mayoría de los jóvenes oyen pitidos de 0 a 20 dB. Si a menudo pides que te repitan, o te zumban o duelen los oídos, ve al médico.","sw.try":"Pruébalo: mueve el control \"nivel sonoro\" y mira cómo cambian el tiempo seguro y la \"dosis de ruido de hoy\".",
  "dt1":"Estructura del oído: oído externo (pabellón, conducto auditivo, tímpano); oído medio con tres huesecillos — martillo, yunque, estribo — que pasan las vibraciones a la ventana oval, y la trompa de Eustaquio que iguala la presión del aire; oído interno con la cóclea, cuyo órgano de Corti tiene células ciliadas que convierten las vibraciones en impulsos nerviosos, y el aparato vestibular (conductos semicirculares, utrículo, sáculo) para el equilibrio.","qz1":"¿Qué parte del oído {x}?","sz1":"Sigue el sonido: pabellón → conducto → tímpano → martillo → yunque → estribo → ventana oval → cóclea → nervio auditivo.","qz1.k0":"vibra primero cuando llega el sonido","qz1.a0":"el tímpano (membrana timpánica)","qz1.k1":"es el hueso más pequeño del cuerpo","qz1.a1":"el estribo, el último huesecillo","qz1.k2":"iguala la presión del aire a ambos lados del tímpano","qz1.a2":"la trompa de Eustaquio","qz1.k3":"tiene células ciliadas que generan impulsos nerviosos","qz1.a3":"el órgano de Corti en la cóclea","qz1.k4":"detecta los giros de la cabeza para el equilibrio","qz1.a4":"los conductos semicirculares","qz1.k5":"recoge el sonido y lo guía hacia dentro","qz1.a5":"el pabellón y el conducto auditivo",
  "name":"El oído y la audición (decibelios)","short":"L = 10 log₁₀(I ÷ I₀)",
  "fsub":"L = nivel sonoro en decibelios, I = intensidad del sonido (W/m²), I₀ = 10⁻¹² W/m², el sonido más débil que oye un oído joven. +10 dB = 10 veces la intensidad; +3 dB = el doble. Seguro cada día: 85 dB durante 8 h, la mitad del tiempo por cada +3 dB.",
  "idea":"Las ondas sonoras entran por el conducto auditivo y hacen vibrar el tímpano. Tres huesecillos pasan la vibración a la cóclea, una espiral llena de líquido donde las células ciliadas la convierten en señales nerviosas para el cerebro. Los sonidos agudos se captan cerca de la base de la cóclea y los graves cerca de la punta. Un sonido muy fuerte daña las células ciliadas, y no vuelven a crecer.",
  "p.L":"nivel sonoro","p.f":"tono (frecuencia)","p.t":"tiempo de escucha al día",
  "ex.headphones":"🎧 Volumen de los auriculares","ex.classroom":"🏫 Ruido en el aula","ex.firecrackers":"🎆 Petardos","ex.hearingtest":"🩺 Prueba de audición",
  "v.I":"intensidad I","v.x":"veces el sonido más débil","v.T":"tiempo seguro al día","v.d":"dosis de ruido de hoy","v.lam":"longitud de onda en el aire","v.place":"lugar en la cóclea (desde la base)",
  "nolimit":"sin límite","tm.h":"{v} h","tm.m":"{v} min","tm.s":"{v} s",
  "c.ex.headphones":"música con auriculares","c.ex.classroom":"un aula ruidosa","c.ex.firecrackers":"petardo que estalla","c.ex.hearingtest":"pitidos del audiómetro",
  "c.outer":"oído externo","c.drum":"tímpano","c.bones":"huesecillos","c.coch":"cóclea","c.nerve":"al cerebro",
  "c.place":"{f} Hz se capta aquí","c.dmg":"células ciliadas dañadas","c.L":"nivel: {L} dB","c.x":"intensidad: {x} × la más débil","c.T":"seguro {T} al día","c.safe":"seguro sin límite de tiempo","c.f":"{f} Hz, λ = {lam} m",
  "c.r0":"lo más débil","c.r30":"susurro","c.r60":"conversación","c.r85":"empieza el riesgo","c.r100":"auriculares altos","c.r120":"dolor","c.r140":"petardo cerca",
  "c.dose":"dosis de hoy: {d} %",
  "t1":"{L} dB significa que el sonido lleva {x} veces la intensidad del sonido más débil que oímos (0 dB). Cada +10 dB es 10 veces la intensidad; cada +3 dB la duplica.",
  "t2":"A {L} dB el oído solo está seguro unos {T} al día. Escuchar {t} h usa el {d} % de la dosis segura de hoy.",
  "t2safe":"A {L} dB no hay riesgo para la audición, por mucho tiempo que se escuche (el límite empieza hacia 80–85 dB).",
  "t3.headphones":"Pregunta: ¿por qué la música con auriculares es más arriesgada que la misma canción en un altavoz al otro lado de la sala? Un hábito sencillo: volumen por debajo del 60 % y un descanso cada hora.",
  "t3.classroom":"Pregunta: ¿qué hace ruidosa un aula y cómo se podría hacer más tranquila? Cortinas, paneles blandos y hablar por turnos ayudan a que todos oigan al profesor.",
  "t3.firecrackers":"Pregunta: ¿por qué zumban los oídos después de los petardos? Un sonido por encima de unos 120 dB duele, y una explosión cerca del oído puede dañarlo al instante: hay que alejarse y taparse los oídos.",
  "t3.hearingtest":"En una prueba de audición, pitidos de distintos tonos se hacen más suaves hasta que ya no se oyen; casi todos los jóvenes oyen tonos de 0–20 dB. Quien a menudo pide que le repitan, nota zumbidos o dolor de oído debe ir al médico.",
  "t4":"Un tono de {f} Hz (longitud de onda {lam} m en el aire) hace vibrar la cóclea sobre todo a un {b} % del camino desde su base: agudos cerca de la base, graves cerca de la punta.",
  "q1":"En la pizarra: sonido de {L} dB, escuchado {t} h al día. ¿Cuántas veces más intenso que el sonido más débil es? ¿Cuánto tiempo es seguro al día y qué % de la dosis segura se usa?",
  "s1b":"tiempo seguro = 8 h ÷ 2^(({L} − 85) ÷ 3) = {T}","s1safe":"por debajo de unos 80 dB no hay límite diario",
  "s1c":"dosis = {t} ÷ {T} × 100 = {d} %","s1c0":"dosis = 0 %",
  "a1":"{x} veces; seguro {T}; {d} % de la dosis diaria","a1safe":"{x} veces; seguro sin límite de tiempo",
  "q2":"Una biblioteca tiene {a} dB y un comedor lleno tiene {b} dB. ¿Cuántas veces más intenso es el sonido del comedor?",
  "a2":"{k} veces más intenso",
  "q3":"Una máquina del taller escolar produce {L} dB. Con 85 dB durante 8 h y la mitad del tiempo por cada +3 dB, ¿cuánto tiempo al día es seguro trabajar cerca?",
  "a3":"unos {T}",
  "q4":"Un petardo produce {L} dB a 1 m. El nivel baja 6 dB cada vez que se duplica la distancia. ¿Qué nivel hay a {r} m?",
  "s4a":"el nivel baja 20 × log₁₀(razón de distancias)",
  "a4":"unos {L} dB"
 },
 hi:{
   "sw.ex_headphones":"तुम हेडफ़ोन में संगीत सुनते हो।","sw.ex_classroom":"तुम्हारी कक्षा में शोर है।","sw.ex_firecrackers":"पास में एक पटाखा फूटता है।","sw.ex_hearingtest":"सुनने की जाँच में तुम्हें धीमी बीप सुनाई देती हैं।","sw.snd":"ध्वनि {L} dB (डेसिबल: कितनी तेज़) की है, {f} Hz (हर्ट्ज़: हर सेकंड कंपन) के सुर के साथ, {t} तक।","sw.idea":"ध्वनि <b>कान के पर्दे</b> को कँपाती है। कान की तीन छोटी हड्डियाँ यह कंपन <b>कर्णावर्त</b> तक पहुँचाती हैं, जो घोंघे जैसी नली है जहाँ रोम कोशिकाएँ मस्तिष्क को संकेत भेजती हैं। बहुत तेज़ ध्वनि रोम कोशिकाओं को नुकसान पहुँचाती है, और वे <b>दोबारा नहीं उगतीं</b>।","sw.db0":"हर +10 dB का अर्थ है 10 गुना ज़्यादा प्रबल ध्वनि। 0 dB वह सबसे धीमी ध्वनि है जो एक युवा कान सुन सकता है।","sw.dbX":"हर +10 dB का अर्थ है 10 गुना ज़्यादा प्रबल ध्वनि। इसलिए {L} dB हमारी सुनी जा सकने वाली सबसे धीमी ध्वनि (0 dB) से <b>{x}</b> गुना प्रबल है।","sw.riskFar":"लगभग 80 dB से ऊपर रोज़ की एक सीमा है। {L} dB पर यह दिन में लगभग <b>{T}</b> तक सुरक्षित है, इसलिए {t} में आज की सुरक्षित मात्रा से <b>बहुत ज़्यादा</b> (10 गुना से अधिक) खर्च होता है: सुनने की क्षमता को नुकसान हो सकता है।","sw.riskOver":"लगभग 80 dB से ऊपर रोज़ की एक सीमा है। {L} dB पर यह दिन में लगभग <b>{T}</b> तक सुरक्षित है, इसलिए {t} में आज की सुरक्षित मात्रा का <b>{d} %</b> खर्च होता है: बहुत ज़्यादा, सुनने की क्षमता को नुकसान हो सकता है।","sw.riskPct":"लगभग 80 dB से ऊपर रोज़ की एक सीमा है। {L} dB पर यह दिन में लगभग <b>{T}</b> तक सुरक्षित है, इसलिए {t} में आज की सुरक्षित मात्रा का <b>{d} %</b> खर्च होता है।","sw.noRisk":"{L} dB पर सुनने को कोई ख़तरा नहीं, चाहे जितनी देर सुनो। सीमा लगभग 80 से 85 dB पर शुरू होती है।","sw.x_headphones":"आवाज़ 60 % से नीचे रखो और हर घंटे विराम लो।","sw.x_classroom":"पर्दे, नरम बोर्ड और बारी-बारी से बोलना कमरे को शांत बनाते हैं।","sw.x_firecrackers":"लगभग 120 dB से ऊपर की ध्वनि दर्द देती है: दूर खड़े रहो और कान ढको।","sw.x_hearingtest":"ज़्यादातर युवा 0 से 20 dB की बीप सुन लेते हैं। अगर तुम अक्सर लोगों से दोहराने को कहते हो, या कान बजते या दुखते हैं, तो डॉक्टर को दिखाओ।","sw.try":"करके देखो: \"ध्वनि स्तर\" स्लाइडर खिसकाओ और सुरक्षित समय और \"आज की शोर मात्रा\" बदलते देखो।",
  "dt1":"कान की संरचना: बाह्य कर्ण (कर्ण पल्लव, कर्ण नलिका, कर्णपटह); मध्य कर्ण में तीन अस्थिकाएँ — मैलियस, इन्कस, स्टेपीज़ — जो कंपन अंडाकार खिड़की तक पहुँचाती हैं, और यूस्टेकी नलिका जो वायुदाब संतुलित करती है; अंतःकर्ण में कर्णावर्त (कॉक्लिया), जिसके कॉर्टी अंग की रोम कोशिकाएँ कंपन को तंत्रिका आवेग में बदलती हैं, और संतुलन के लिए प्रघाण तंत्र (अर्धवृत्ताकार नलिकाएँ, यूट्रिकल, सैक्यूल)।","qz1":"कान का कौन-सा भाग {x}?","sz1":"ध्वनि के पीछे चलिए: कर्ण पल्लव → कर्ण नलिका → कर्णपटह → मैलियस → इन्कस → स्टेपीज़ → अंडाकार खिड़की → कर्णावर्त → श्रवण तंत्रिका।","qz1.k0":"ध्वनि आने पर सबसे पहले कंपन करता है","qz1.a0":"कर्णपटह","qz1.k1":"शरीर की सबसे छोटी हड्डी है","qz1.a1":"स्टेपीज़, अंतिम अस्थिका","qz1.k2":"कर्णपटह के दोनों ओर वायुदाब बराबर रखता है","qz1.a2":"यूस्टेकी नलिका","qz1.k3":"जिसकी रोम कोशिकाएँ तंत्रिका आवेग बनाती हैं","qz1.a3":"कर्णावर्त का कॉर्टी अंग","qz1.k4":"संतुलन के लिए सिर का घूमना पहचानता है","qz1.a4":"अर्धवृत्ताकार नलिकाएँ","qz1.k5":"ध्वनि इकट्ठी करके भीतर भेजता है","qz1.a5":"कर्ण पल्लव और कर्ण नलिका",
  "name":"कान और सुनना (डेसिबल)","short":"L = 10 log₁₀(I ÷ I₀)",
  "fsub":"L = डेसिबल में ध्वनि स्तर, I = ध्वनि की तीव्रता (W/m²), I₀ = 10⁻¹² W/m², सबसे धीमी ध्वनि जो युवा कान सुन सकता है। +10 dB = 10 गुना तीव्रता; +3 dB = दोगुनी। प्रतिदिन सुरक्षित: 85 dB पर 8 घंटे, हर +3 dB पर आधा समय।",
  "idea":"ध्वनि तरंगें कर्ण नलिका में जाकर कान के पर्दे को कंपाती हैं। तीन छोटी कर्ण अस्थियाँ यह कंपन कर्णावर्त तक पहुँचाती हैं, जो द्रव से भरी सर्पिल नली है; वहाँ रोम कोशिकाएँ इसे मस्तिष्क के लिए तंत्रिका संकेतों में बदलती हैं। ऊँचे स्वर कर्णावर्त के आधार के पास, नीचे स्वर उसके सिरे के पास पहचाने जाते हैं। बहुत तेज़ ध्वनि रोम कोशिकाओं को नुकसान पहुँचाती है, और वे दोबारा नहीं उगतीं।",
  "p.L":"ध्वनि स्तर","p.f":"स्वर (आवृत्ति)","p.t":"प्रतिदिन सुनने का समय",
  "ex.headphones":"🎧 हेडफ़ोन की आवाज़","ex.classroom":"🏫 कक्षा का शोर","ex.firecrackers":"🎆 पटाखे","ex.hearingtest":"🩺 श्रवण जाँच",
  "v.I":"तीव्रता I","v.x":"सबसे धीमी ध्वनि का गुना","v.T":"प्रतिदिन सुरक्षित समय","v.d":"आज की शोर मात्रा","v.lam":"हवा में तरंगदैर्घ्य","v.place":"कर्णावर्त पर स्थान (आधार से)",
  "nolimit":"कोई सीमा नहीं","tm.h":"{v} घंटे","tm.m":"{v} मिनट","tm.s":"{v} सेकंड",
  "c.ex.headphones":"हेडफ़ोन में संगीत","c.ex.classroom":"शोर भरी कक्षा","c.ex.firecrackers":"फूटता पटाखा","c.ex.hearingtest":"ऑडियोमीटर की बीप",
  "c.outer":"बाहरी कान","c.drum":"कान का पर्दा","c.bones":"कर्ण अस्थियाँ","c.coch":"कर्णावर्त","c.nerve":"मस्तिष्क की ओर",
  "c.place":"{f} Hz यहाँ पहचानी जाती है","c.dmg":"रोम कोशिकाओं को नुकसान","c.L":"स्तर: {L} dB","c.x":"तीव्रता: सबसे धीमी का {x} गुना","c.T":"प्रतिदिन {T} सुरक्षित","c.safe":"किसी भी समय तक सुरक्षित","c.f":"{f} Hz, λ = {lam} m",
  "c.r0":"सबसे धीमी","c.r30":"फुसफुसाहट","c.r60":"बातचीत","c.r85":"ख़तरा शुरू","c.r100":"तेज़ हेडफ़ोन","c.r120":"दर्द","c.r140":"पास में पटाखा",
  "c.dose":"आज की मात्रा: {d} %",
  "t1":"{L} dB का अर्थ है कि ध्वनि सबसे धीमी सुनाई देने वाली ध्वनि (0 dB) से {x} गुना तीव्र है। हर +10 dB पर तीव्रता 10 गुना; हर +3 dB पर दोगुनी होती है।",
  "t2":"{L} dB पर कान प्रतिदिन केवल लगभग {T} सुरक्षित है। {t} घंटे सुनने से आज की सुरक्षित मात्रा का {d} % उपयोग होता है।",
  "t2safe":"{L} dB पर सुनने को कोई ख़तरा नहीं, चाहे कितनी भी देर सुनें (सीमा लगभग 80–85 dB से शुरू होती है)।",
  "t3.headphones":"पूछिए: ईयरबड में संगीत, कमरे के दूसरी ओर रखे स्पीकर के उसी गाने से ज़्यादा जोखिम भरा क्यों है? आसान आदत: आवाज़ 60 % से कम रखें और हर घंटे विराम लें।",
  "t3.classroom":"पूछिए: कक्षा में शोर क्यों होता है, और कमरे को शांत कैसे बना सकते हैं? पर्दे, नरम बोर्ड और बारी-बारी से बोलना सबको शिक्षक की बात सुनने में मदद करते हैं।",
  "t3.firecrackers":"पूछिए: पटाखों के बाद कानों में सनसनाहट क्यों होती है? लगभग 120 dB से ऊपर की ध्वनि दर्द देती है, और कान के पास धमाका तुरंत नुकसान कर सकता है: दूर खड़े रहें और कान ढकें।",
  "t3.hearingtest":"श्रवण जाँच में अलग-अलग स्वरों की बीप धीमी होती जाती है जब तक सुनाई देना बंद न हो; ज़्यादातर युवा 0–20 dB के स्वर सुनते हैं। जो अक्सर बात दोहराने को कहे, कानों में आवाज़ गूँजे या कान में दर्द हो, उसे डॉक्टर को दिखाना चाहिए।",
  "t4":"{f} Hz का स्वर (हवा में तरंगदैर्घ्य {lam} m) कर्णावर्त को उसके आधार से लगभग {b} % दूरी पर सबसे ज़्यादा कंपाता है: ऊँचे स्वर आधार के पास, नीचे स्वर सिरे के पास।",
  "q1":"बोर्ड पर: {L} dB की ध्वनि, प्रतिदिन {t} घंटे सुनी गई। यह सबसे धीमी ध्वनि से कितने गुना तीव्र है? प्रतिदिन कितना समय सुरक्षित है, और सुरक्षित मात्रा का कितना % उपयोग हुआ?",
  "s1b":"सुरक्षित समय = 8 घंटे ÷ 2^(({L} − 85) ÷ 3) = {T}","s1safe":"लगभग 80 dB से कम पर कोई दैनिक सीमा नहीं",
  "s1c":"मात्रा = {t} ÷ {T} × 100 = {d} %","s1c0":"मात्रा = 0 %",
  "a1":"{x} गुना; {T} सुरक्षित; दैनिक मात्रा का {d} %","a1safe":"{x} गुना; किसी भी समय तक सुरक्षित",
  "q2":"पुस्तकालय में {a} dB और भीड़ वाली कैंटीन में {b} dB है। कैंटीन की ध्वनि कितने गुना अधिक तीव्र है?",
  "a2":"{k} गुना अधिक तीव्र",
  "q3":"स्कूल की कार्यशाला की एक मशीन {L} dB की ध्वनि करती है। 85 dB पर 8 घंटे और हर +3 dB पर आधा समय मानें, तो उसके पास प्रतिदिन कितनी देर काम करना सुरक्षित है?",
  "a3":"लगभग {T}",
  "q4":"एक पटाखा 1 m पर {L} dB है। दूरी दोगुनी होने पर स्तर 6 dB घटता है। {r} m दूर स्तर क्या होगा?",
  "s4a":"स्तर 20 × log₁₀(दूरियों का अनुपात) घटता है",
  "a4":"लगभग {L} dB"
 },
 te:{
   "sw.ex_headphones":"నువ్వు హెడ్‌ఫోన్‌లలో సంగీతం వింటావు.","sw.ex_classroom":"నీ తరగతి గది గోలగా ఉంది.","sw.ex_firecrackers":"దగ్గర్లో ఒక టపాకాయ పేలుతుంది.","sw.ex_hearingtest":"వినికిడి పరీక్షలో నీకు మెల్లని బీప్‌లు వినిపిస్తాయి.","sw.snd":"ధ్వని {L} dB (డెసిబెల్‌లు: ఎంత బిగ్గరగా), {f} Hz (హెర్ట్జ్: సెకనుకు కంపనాలు) స్వరంతో, {t} పాటు.","sw.idea":"ధ్వని <b>కర్ణభేరిని</b> కంపింపజేస్తుంది. మూడు చిన్న చెవి ఎముకలు ఆ కంపనాన్ని <b>కోక్లియాకు</b> అందిస్తాయి; అది నత్త ఆకారపు గొట్టం, అక్కడ రోమ కణాలు మెదడుకు సంకేతాలు పంపుతాయి. చాలా పెద్ద ధ్వని రోమ కణాలను దెబ్బతీస్తుంది, అవి <b>మళ్లీ పెరగవు</b>.","sw.db0":"ప్రతి +10 dB అంటే 10 రెట్లు బలమైన ధ్వని. 0 dB అనేది యువ చెవి వినగలిగే అతి మెల్లని ధ్వని.","sw.dbX":"ప్రతి +10 dB అంటే 10 రెట్లు బలమైన ధ్వని. కాబట్టి {L} dB మనం వినగలిగే అతి మెల్లని ధ్వని (0 dB) కంటే <b>{x}</b> రెట్లు బలమైనది.","sw.riskFar":"సుమారు 80 dB పైన రోజువారీ పరిమితి ఉంటుంది. {L} dB వద్ద రోజుకు సుమారు <b>{T}</b> వరకు సురక్షితం, కాబట్టి {t} లో నేటి సురక్షిత మోతాదు కంటే <b>చాలా ఎక్కువ</b> (10 రెట్లకు పైగా) వాడుతావు: వినికిడి దెబ్బతినవచ్చు.","sw.riskOver":"సుమారు 80 dB పైన రోజువారీ పరిమితి ఉంటుంది. {L} dB వద్ద రోజుకు సుమారు <b>{T}</b> వరకు సురక్షితం, కాబట్టి {t} లో నేటి సురక్షిత మోతాదులో <b>{d} %</b> వాడుతావు: చాలా ఎక్కువ, వినికిడి దెబ్బతినవచ్చు.","sw.riskPct":"సుమారు 80 dB పైన రోజువారీ పరిమితి ఉంటుంది. {L} dB వద్ద రోజుకు సుమారు <b>{T}</b> వరకు సురక్షితం, కాబట్టి {t} లో నేటి సురక్షిత మోతాదులో <b>{d} %</b> వాడుతావు.","sw.noRisk":"{L} dB వద్ద ఎంత సేపు విన్నా వినికిడికి ప్రమాదం లేదు. పరిమితి సుమారు 80 నుంచి 85 dB వద్ద మొదలవుతుంది.","sw.x_headphones":"వాల్యూమ్‌ను 60 % కంటే తక్కువ ఉంచు, ప్రతి గంటకు విరామం తీసుకో.","sw.x_classroom":"తెరలు, మెత్తని బోర్డులు, వంతులవారీగా మాట్లాడటం గదిని నిశ్శబ్దంగా చేస్తాయి.","sw.x_firecrackers":"సుమారు 120 dB పైన ధ్వని నొప్పి కలిగిస్తుంది: దూరంగా నిలబడి చెవులు మూసుకో.","sw.x_hearingtest":"చాలా మంది యువకులు 0 నుంచి 20 dB బీప్‌లు వింటారు. నువ్వు తరచూ మళ్లీ చెప్పమని అడుగుతుంటే, లేదా చెవులు గింగుర్లెత్తుతుంటే లేదా నొప్పిగా ఉంటే వైద్యుడిని కలువు.","sw.try":"ప్రయత్నించు: \"ధ్వని స్థాయి\" స్లైడర్‌ను జరిపి, సురక్షిత సమయం, \"నేటి శబ్ద మోతాదు\" మారడం చూడు.",
  "dt1":"చెవి నిర్మాణం: బాహ్య చెవి (చెవి డొప్ప, శ్రవణ నాళం, కర్ణభేరి); మధ్య చెవిలో మూడు చిన్న ఎముకలు — మాలియస్, ఇంకస్, స్టేపిస్ — కంపనాలను అండాకార కిటికీకి చేరుస్తాయి, యూస్టేషియన్ నాళం గాలి పీడనాన్ని సమం చేస్తుంది; లోపలి చెవిలో కర్ణావర్తం (కోక్లియా), దానిలోని కార్టి అవయవం రోమ కణాలు కంపనాలను నాడీ ప్రచోదనాలుగా మారుస్తాయి, సమతుల్యత కోసం వెస్టిబ్యులార్ ఉపకరణం (అర్ధవృత్తాకార నాళాలు, యుట్రికిల్, సాక్యూల్).","qz1":"చెవిలోని ఏ భాగం {x}?","sz1":"శబ్దాన్ని అనుసరించండి: చెవి డొప్ప → శ్రవణ నాళం → కర్ణభేరి → మాలియస్ → ఇంకస్ → స్టేపిస్ → అండాకార కిటికీ → కర్ణావర్తం → శ్రవణ నాడి.","qz1.k0":"శబ్దం రాగానే మొదట కంపిస్తుంది","qz1.a0":"కర్ణభేరి","qz1.k1":"శరీరంలో అతి చిన్న ఎముక","qz1.a1":"స్టేపిస్, చివరి చిన్న ఎముక","qz1.k2":"కర్ణభేరికి రెండు వైపులా గాలి పీడనాన్ని సమం చేస్తుంది","qz1.a2":"యూస్టేషియన్ నాళం","qz1.k3":"దానిలోని రోమ కణాలు నాడీ ప్రచోదనాలు చేస్తాయి","qz1.a3":"కర్ణావర్తంలోని కార్టి అవయవం","qz1.k4":"సమతుల్యత కోసం తల తిరగడాన్ని గ్రహిస్తుంది","qz1.a4":"అర్ధవృత్తాకార నాళాలు","qz1.k5":"శబ్దాన్ని సేకరించి లోపలికి నడిపిస్తుంది","qz1.a5":"చెవి డొప్ప, శ్రవణ నాళం",
  "name":"చెవి, వినికిడి (డెసిబెల్‌లు)","short":"L = 10 log₁₀(I ÷ I₀)",
  "fsub":"L = డెసిబెల్‌లలో ధ్వని స్థాయి, I = ధ్వని తీవ్రత (W/m²), I₀ = 10⁻¹² W/m², యువ చెవి వినగల అతి మెల్లని ధ్వని. +10 dB = 10 రెట్లు తీవ్రత; +3 dB = రెట్టింపు. రోజుకు సురక్షితం: 85 dB కి 8 గంటలు, ప్రతి +3 dB కి సగం సమయం.",
  "idea":"ధ్వని తరంగాలు చెవి కాలువలోకి వెళ్ళి కర్ణభేరిని కంపింపజేస్తాయి. మూడు చిన్న చెవి ఎముకలు ఆ కంపనాన్ని కర్ణావర్తానికి చేరుస్తాయి; ద్రవంతో నిండిన ఈ సర్పిలంలో రోమ కణాలు దాన్ని మెదడుకు నాడీ సంకేతాలుగా మారుస్తాయి. హెచ్చు స్వరాలు కర్ణావర్తం అడుగు దగ్గర, తగ్గు స్వరాలు దాని కొన దగ్గర గుర్తించబడతాయి. చాలా పెద్ద శబ్దం రోమ కణాలను దెబ్బతీస్తుంది, అవి మళ్ళీ పెరగవు.",
  "p.L":"ధ్వని స్థాయి","p.f":"స్వరం (పౌనఃపున్యం)","p.t":"రోజుకు వినే సమయం",
  "ex.headphones":"🎧 హెడ్‌ఫోన్ శబ్దం","ex.classroom":"🏫 తరగతి గది శబ్దం","ex.firecrackers":"🎆 టపాసులు","ex.hearingtest":"🩺 వినికిడి పరీక్ష",
  "v.I":"తీవ్రత I","v.x":"అతి మెల్లని ధ్వనికి రెట్లు","v.T":"రోజుకు సురక్షిత సమయం","v.d":"నేటి శబ్ద మోతాదు","v.lam":"గాలిలో తరంగదైర్ఘ్యం","v.place":"కర్ణావర్తంపై స్థానం (అడుగు నుండి)",
  "nolimit":"పరిమితి లేదు","tm.h":"{v} గంటలు","tm.m":"{v} నిమిషాలు","tm.s":"{v} సెకన్లు",
  "c.ex.headphones":"హెడ్‌ఫోన్‌లో సంగీతం","c.ex.classroom":"గోలగా ఉన్న తరగతి","c.ex.firecrackers":"పేలుతున్న టపాసు","c.ex.hearingtest":"ఆడియోమీటర్ బీప్‌లు",
  "c.outer":"బాహ్య చెవి","c.drum":"కర్ణభేరి","c.bones":"చెవి ఎముకలు","c.coch":"కర్ణావర్తం","c.nerve":"మెదడుకు",
  "c.place":"{f} Hz ఇక్కడ గుర్తింపు","c.dmg":"రోమ కణాలకు నష్టం","c.L":"స్థాయి: {L} dB","c.x":"తీవ్రత: మెల్లనిదానికి {x} రెట్లు","c.T":"రోజుకు {T} సురక్షితం","c.safe":"ఎంతసేపైనా సురక్షితం","c.f":"{f} Hz, λ = {lam} m",
  "c.r0":"అతి మెల్లని","c.r30":"గుసగుస","c.r60":"మాటలు","c.r85":"ప్రమాదం మొదలు","c.r100":"పెద్ద హెడ్‌ఫోన్","c.r120":"నొప్పి","c.r140":"దగ్గర టపాసు",
  "c.dose":"నేటి మోతాదు: {d} %",
  "t1":"{L} dB అంటే ఆ ధ్వని మనం వినగల అతి మెల్లని ధ్వని (0 dB) కంటే {x} రెట్లు తీవ్రమైనది. ప్రతి +10 dB కి తీవ్రత 10 రెట్లు; ప్రతి +3 dB కి రెట్టింపు.",
  "t2":"{L} dB వద్ద చెవి రోజుకు సుమారు {T} మాత్రమే సురక్షితం. {t} గంటలు వింటే నేటి సురక్షిత మోతాదులో {d} % వాడినట్లు.",
  "t2safe":"{L} dB వద్ద ఎంతసేపు విన్నా వినికిడికి ప్రమాదం లేదు (పరిమితి సుమారు 80–85 dB నుండి మొదలవుతుంది).",
  "t3.headphones":"అడగండి: గదికి అవతల ఉన్న స్పీకర్ నుండి అదే పాట కంటే ఇయర్‌బడ్స్‌లో సంగీతం ఎందుకు ఎక్కువ ప్రమాదం? సులభమైన అలవాటు: శబ్దం 60 % కంటే తక్కువ, ప్రతి గంటకు విరామం.",
  "t3.classroom":"అడగండి: తరగతి గది ఎందుకు గోలగా ఉంటుంది, దాన్ని నిశ్శబ్దంగా ఎలా చేయవచ్చు? కర్టెన్లు, మెత్తని బోర్డులు, వంతుల వారీగా మాట్లాడడం అందరూ ఉపాధ్యాయుడి మాట వినడానికి సహాయపడతాయి.",
  "t3.firecrackers":"అడగండి: టపాసుల తర్వాత చెవుల్లో గుయ్యిమని ఎందుకు ఉంటుంది? సుమారు 120 dB కంటే ఎక్కువ శబ్దం నొప్పి కలిగిస్తుంది, చెవి దగ్గర పేలుడు వెంటనే నష్టం చేయవచ్చు: దూరంగా నిలబడి చెవులు మూసుకోండి.",
  "t3.hearingtest":"వినికిడి పరీక్షలో వేర్వేరు స్వరాల బీప్‌లు వినిపించనంత వరకు మెల్లగా అవుతాయి; చాలామంది యువకులు 0–20 dB స్వరాలు వింటారు. తరచూ మళ్ళీ చెప్పమని అడిగేవారు, చెవుల్లో మోత లేదా చెవి నొప్పి ఉన్నవారు వైద్యుడిని కలవాలి.",
  "t4":"{f} Hz స్వరం (గాలిలో తరంగదైర్ఘ్యం {lam} m) కర్ణావర్తాన్ని దాని అడుగు నుండి సుమారు {b} % దూరంలో ఎక్కువగా కంపింపజేస్తుంది: హెచ్చు స్వరాలు అడుగు దగ్గర, తగ్గు స్వరాలు కొన దగ్గర.",
  "q1":"బోర్డుపై: {L} dB ధ్వని, రోజుకు {t} గంటలు వినడం. ఇది అతి మెల్లని ధ్వని కంటే ఎన్ని రెట్లు తీవ్రం? రోజుకు ఎంతసేపు సురక్షితం, సురక్షిత మోతాదులో ఎంత % వాడారు?",
  "s1b":"సురక్షిత సమయం = 8 గంటలు ÷ 2^(({L} − 85) ÷ 3) = {T}","s1safe":"సుమారు 80 dB కంటే తక్కువకు రోజువారీ పరిమితి లేదు",
  "s1c":"మోతాదు = {t} ÷ {T} × 100 = {d} %","s1c0":"మోతాదు = 0 %",
  "a1":"{x} రెట్లు; {T} సురక్షితం; రోజువారీ మోతాదులో {d} %","a1safe":"{x} రెట్లు; ఎంతసేపైనా సురక్షితం",
  "q2":"గ్రంథాలయంలో {a} dB, రద్దీ క్యాంటీన్‌లో {b} dB ఉంది. క్యాంటీన్ ధ్వని ఎన్ని రెట్లు ఎక్కువ తీవ్రం?",
  "a2":"{k} రెట్లు ఎక్కువ తీవ్రం",
  "q3":"పాఠశాల వర్క్‌షాప్‌లో ఒక యంత్రం {L} dB శబ్దం చేస్తుంది. 85 dB కి 8 గంటలు, ప్రతి +3 dB కి సగం సమయం అనుకుంటే, దాని దగ్గర రోజుకు ఎంతసేపు పనిచేయడం సురక్షితం?",
  "a3":"సుమారు {T}",
  "q4":"ఒక టపాసు 1 m వద్ద {L} dB. దూరం రెట్టింపైన ప్రతిసారీ స్థాయి 6 dB తగ్గుతుంది. {r} m దూరంలో స్థాయి ఎంత?",
  "s4a":"స్థాయి 20 × log₁₀(దూరాల నిష్పత్తి) తగ్గుతుంది",
  "a4":"సుమారు {L} dB"
 },
 ta:{
   "sw.ex_headphones":"நீ தலையணி ஒலிப்பானில் இசை கேட்கிறாய்.","sw.ex_classroom":"உன் வகுப்பறை இரைச்சலாக உள்ளது.","sw.ex_firecrackers":"அருகில் ஒரு பட்டாசு வெடிக்கிறது.","sw.ex_hearingtest":"கேட்கும் திறன் சோதனையில் உனக்கு மெல்லிய பீப் ஒலிகள் கேட்கின்றன.","sw.snd":"ஒலி {L} dB (டெசிபல்: எவ்வளவு உரத்து), {f} Hz (ஹெர்ட்ஸ்: வினாடிக்கு அதிர்வுகள்) சுரத்துடன், {t} நேரம்.","sw.idea":"ஒலி <b>செவிப்பறையை</b> அதிரச் செய்கிறது. மூன்று சிறு காது எலும்புகள் அந்த அதிர்வை <b>நத்தைச் சுருளுக்கு</b> கடத்துகின்றன; அது நத்தை வடிவக் குழாய், அங்கே மயிர் செல்கள் மூளைக்குச் சமிக்ஞைகளை அனுப்புகின்றன. மிக உரத்த ஒலி மயிர் செல்களைச் சேதப்படுத்துகிறது, அவை <b>மீண்டும் வளர்வதில்லை</b>.","sw.db0":"ஒவ்வொரு +10 dB உம் 10 மடங்கு வலுவான ஒலி. 0 dB என்பது இளம் காது கேட்கக்கூடிய மிக மெல்லிய ஒலி.","sw.dbX":"ஒவ்வொரு +10 dB உம் 10 மடங்கு வலுவான ஒலி. எனவே {L} dB நாம் கேட்கக்கூடிய மிக மெல்லிய ஒலியை (0 dB) விட <b>{x}</b> மடங்கு வலுவானது.","sw.riskFar":"சுமார் 80 dB க்கு மேல் தினசரி வரம்பு உண்டு. {L} dB இல் நாளுக்குச் சுமார் <b>{T}</b> வரை பாதுகாப்பானது, எனவே {t} இல் இன்றைய பாதுகாப்பான அளவை விட <b>மிக அதிகம்</b> (10 மடங்குக்கு மேல்) செலவாகிறது: கேட்கும் திறன் பாதிக்கப்படலாம்.","sw.riskOver":"சுமார் 80 dB க்கு மேல் தினசரி வரம்பு உண்டு. {L} dB இல் நாளுக்குச் சுமார் <b>{T}</b> வரை பாதுகாப்பானது, எனவே {t} இல் இன்றைய பாதுகாப்பான அளவில் <b>{d} %</b> செலவாகிறது: மிக அதிகம், கேட்கும் திறன் பாதிக்கப்படலாம்.","sw.riskPct":"சுமார் 80 dB க்கு மேல் தினசரி வரம்பு உண்டு. {L} dB இல் நாளுக்குச் சுமார் <b>{T}</b> வரை பாதுகாப்பானது, எனவே {t} இல் இன்றைய பாதுகாப்பான அளவில் <b>{d} %</b> செலவாகிறது.","sw.noRisk":"{L} dB இல் எவ்வளவு நேரம் கேட்டாலும் கேட்கும் திறனுக்கு ஆபத்தில்லை. வரம்பு சுமார் 80 முதல் 85 dB இல் தொடங்குகிறது.","sw.x_headphones":"ஒலியளவை 60 % க்குக் கீழே வை, ஒவ்வொரு மணி நேரமும் ஓய்வு எடு.","sw.x_classroom":"திரைச்சீலைகள், மென்மையான பலகைகள், முறை வைத்துப் பேசுதல் அறையை அமைதியாக்குகின்றன.","sw.x_firecrackers":"சுமார் 120 dB க்கு மேலான ஒலி வலிக்கும்: தொலைவில் நின்று காதுகளை மூடிக்கொள்.","sw.x_hearingtest":"பெரும்பாலான இளைஞர்கள் 0 முதல் 20 dB பீப் ஒலிகளைக் கேட்கிறார்கள். நீ அடிக்கடி மீண்டும் சொல்லச் சொன்னால், அல்லது காது இரைந்தால் அல்லது வலித்தால் மருத்துவரைப் பார்.","sw.try":"செய்து பார்: \"ஒலி அளவு\" நகர்த்தியை நகர்த்தி, பாதுகாப்பான நேரமும் \"இன்றைய இரைச்சல் அளவு\" உம் மாறுவதைப் பார்.",
  "dt1":"காதின் அமைப்பு: வெளிக்காது (செவிமடல், செவிக்குழல், செவிப்பறை); நடுக்காதில் மூன்று சிற்றெலும்புகள் — சுத்தி, பட்டடை, அங்கவடி — அதிர்வுகளை நீள்வட்டச் சாளரத்துக்குக் கடத்துகின்றன, யூஸ்டேஷியன் குழல் காற்றழுத்தத்தைச் சமன் செய்கிறது; உட்காதில் காக்ளியா, அதன் கார்ட்டி உறுப்பின் உரோமச் செல்கள் அதிர்வுகளை நரம்புத் தூண்டல்களாக மாற்றுகின்றன, சமநிலைக்கு வெஸ்டிபுலார் அமைப்பு (அரைவட்டக் குழல்கள், யூட்ரிக்கிள், சாக்யூல்).","qz1":"காதின் எந்தப் பகுதி {x}?","sz1":"ஒலியைப் பின்தொடருங்கள்: செவிமடல் → செவிக்குழல் → செவிப்பறை → சுத்தி → பட்டடை → அங்கவடி → நீள்வட்டச் சாளரம் → காக்ளியா → செவி நரம்பு.","qz1.k0":"ஒலி வந்ததும் முதலில் அதிர்கிறது","qz1.a0":"செவிப்பறை","qz1.k1":"உடலின் மிகச் சிறிய எலும்பு","qz1.a1":"அங்கவடி, கடைசிச் சிற்றெலும்பு","qz1.k2":"செவிப்பறையின் இருபுறமும் காற்றழுத்தத்தைச் சமன் செய்கிறது","qz1.a2":"யூஸ்டேஷியன் குழல்","qz1.k3":"அதன் உரோமச் செல்கள் நரம்புத் தூண்டல்களை உருவாக்குகின்றன","qz1.a3":"காக்ளியாவின் கார்ட்டி உறுப்பு","qz1.k4":"சமநிலைக்காகத் தலை திரும்புவதை உணர்கிறது","qz1.a4":"அரைவட்டக் குழல்கள்","qz1.k5":"ஒலியைச் சேகரித்து உள்ளே செலுத்துகிறது","qz1.a5":"செவிமடலும் செவிக்குழலும்",
  "name":"காதும் கேட்டலும் (டெசிபல்)","short":"L = 10 log₁₀(I ÷ I₀)",
  "fsub":"L = டெசிபலில் ஒலி அளவு, I = ஒலிச் செறிவு (W/m²), I₀ = 10⁻¹² W/m², இளம் காது கேட்கும் மிக மெல்லிய ஒலி. +10 dB = 10 மடங்கு செறிவு; +3 dB = இருமடங்கு. நாளுக்குப் பாதுகாப்பானது: 85 dB க்கு 8 மணி, ஒவ்வொரு +3 dB க்கும் பாதி நேரம்.",
  "idea":"ஒலி அலைகள் காது வழியாக உள்ளே சென்று செவிப்பறையை அதிரச் செய்கின்றன. மூன்று சிறிய காது எலும்புகள் அந்த அதிர்வை நத்தைச் சுருளுக்குக் கடத்துகின்றன; திரவம் நிறைந்த இந்தச் சுருளில் உள்ள மயிர்க் கலங்கள் அதை மூளைக்கான நரம்புச் சைகைகளாக மாற்றுகின்றன. உயர் சுருதிகள் சுருளின் அடிப்பகுதியிலும், தாழ் சுருதிகள் அதன் நுனியிலும் உணரப்படுகின்றன. மிகப் பலத்த ஒலி மயிர்க் கலங்களைச் சேதப்படுத்தும், அவை மீண்டும் வளராது.",
  "p.L":"ஒலி அளவு","p.f":"சுருதி (அதிர்வெண்)","p.t":"நாளுக்குக் கேட்கும் நேரம்",
  "ex.headphones":"🎧 ஹெட்போன் ஒலி அளவு","ex.classroom":"🏫 வகுப்பறை இரைச்சல்","ex.firecrackers":"🎆 பட்டாசுகள்","ex.hearingtest":"🩺 செவித்திறன் சோதனை",
  "v.I":"செறிவு I","v.x":"மிக மெல்லிய ஒலியின் மடங்கு","v.T":"நாளுக்குப் பாதுகாப்பான நேரம்","v.d":"இன்றைய இரைச்சல் அளவு","v.lam":"காற்றில் அலைநீளம்","v.place":"நத்தைச் சுருளில் இடம் (அடியிலிருந்து)",
  "nolimit":"வரம்பு இல்லை","tm.h":"{v} மணி","tm.m":"{v} நிமிடம்","tm.s":"{v} வினாடி",
  "c.ex.headphones":"ஹெட்போனில் இசை","c.ex.classroom":"இரைச்சலான வகுப்பறை","c.ex.firecrackers":"வெடிக்கும் பட்டாசு","c.ex.hearingtest":"ஆடியோமீட்டர் பீப் ஒலிகள்",
  "c.outer":"வெளிக்காது","c.drum":"செவிப்பறை","c.bones":"காது எலும்புகள்","c.coch":"நத்தைச் சுருள்","c.nerve":"மூளைக்கு",
  "c.place":"{f} Hz இங்கே உணரப்படும்","c.dmg":"மயிர்க் கலங்கள் சேதம்","c.L":"அளவு: {L} dB","c.x":"செறிவு: மெல்லியதின் {x} மடங்கு","c.T":"நாளுக்கு {T} பாதுகாப்பு","c.safe":"எவ்வளவு நேரமும் பாதுகாப்பு","c.f":"{f} Hz, λ = {lam} m",
  "c.r0":"மிக மெல்லிய","c.r30":"கிசுகிசுப்பு","c.r60":"பேச்சு","c.r85":"ஆபத்து தொடக்கம்","c.r100":"உரத்த ஹெட்போன்","c.r120":"வலி","c.r140":"அருகில் பட்டாசு",
  "c.dose":"இன்றைய அளவு: {d} %",
  "t1":"{L} dB என்றால் அந்த ஒலி நாம் கேட்கும் மிக மெல்லிய ஒலியை (0 dB) விட {x} மடங்கு செறிவு கொண்டது. ஒவ்வொரு +10 dB க்கும் செறிவு 10 மடங்கு; ஒவ்வொரு +3 dB க்கும் இருமடங்கு.",
  "t2":"{L} dB இல் காது நாளுக்குச் சுமார் {T} மட்டுமே பாதுகாப்பாக இருக்கும். {t} மணி நேரம் கேட்பது இன்றைய பாதுகாப்பான அளவில் {d} % ஆகும்.",
  "t2safe":"{L} dB இல் எவ்வளவு நேரம் கேட்டாலும் செவித்திறனுக்கு ஆபத்து இல்லை (வரம்பு சுமார் 80–85 dB இல் தொடங்குகிறது).",
  "t3.headphones":"கேளுங்கள்: அறையின் மறுபுறம் உள்ள ஸ்பீக்கரில் அதே பாடலைவிட இயர்பட்டில் இசை ஏன் அதிக ஆபத்து? எளிய பழக்கம்: ஒலி அளவை 60 % க்குக் கீழ் வையுங்கள், ஒவ்வொரு மணி நேரமும் இடைவேளை எடுங்கள்.",
  "t3.classroom":"கேளுங்கள்: வகுப்பறை ஏன் இரைச்சலாக இருக்கிறது, அதை எப்படி அமைதியாக்கலாம்? திரைச்சீலைகள், மென்மையான பலகைகள், முறை வைத்துப் பேசுதல் அனைவரும் ஆசிரியரைக் கேட்க உதவுகின்றன.",
  "t3.firecrackers":"கேளுங்கள்: பட்டாசுக்குப் பின் காதில் ஏன் ரீங்காரம்? சுமார் 120 dB க்கு மேல் ஒலி வலி தரும், காதருகே வெடிப்பு உடனே சேதம் செய்யலாம்: தள்ளி நின்று காதுகளை மூடுங்கள்.",
  "t3.hearingtest":"செவித்திறன் சோதனையில் வெவ்வேறு சுருதிகளின் பீப் ஒலிகள் கேட்காமல் போகும் வரை மெல்லியதாகின்றன; பெரும்பாலான இளைஞர்கள் 0–20 dB ஒலிகளைக் கேட்பார்கள். அடிக்கடி மீண்டும் சொல்லச் சொல்பவர்கள், காதில் இரைச்சல் அல்லது காது வலி உள்ளவர்கள் மருத்துவரைப் பார்க்க வேண்டும்.",
  "t4":"{f} Hz ஒலி (காற்றில் அலைநீளம் {lam} m) நத்தைச் சுருளை அதன் அடியிலிருந்து சுமார் {b} % தொலைவில் அதிகமாக அதிரச் செய்கிறது: உயர் சுருதிகள் அடியருகே, தாழ் சுருதிகள் நுனியருகே.",
  "q1":"பலகையில்: {L} dB ஒலி, நாளுக்கு {t} மணி நேரம் கேட்கப்படுகிறது. மிக மெல்லிய ஒலியைவிட இது எத்தனை மடங்கு செறிவு? நாளுக்கு எவ்வளவு நேரம் பாதுகாப்பு, பாதுகாப்பான அளவில் எத்தனை % பயன்பட்டது?",
  "s1b":"பாதுகாப்பான நேரம் = 8 மணி ÷ 2^(({L} − 85) ÷ 3) = {T}","s1safe":"சுமார் 80 dB க்குக் கீழ் தினசரி வரம்பு இல்லை",
  "s1c":"அளவு = {t} ÷ {T} × 100 = {d} %","s1c0":"அளவு = 0 %",
  "a1":"{x} மடங்கு; {T} பாதுகாப்பு; தினசரி அளவில் {d} %","a1safe":"{x} மடங்கு; எவ்வளவு நேரமும் பாதுகாப்பு",
  "q2":"நூலகத்தில் {a} dB, கூட்டமான உணவகத்தில் {b} dB. உணவக ஒலி எத்தனை மடங்கு அதிக செறிவு?",
  "a2":"{k} மடங்கு அதிக செறிவு",
  "q3":"பள்ளிப் பணிமனையில் ஒரு இயந்திரம் {L} dB ஒலி எழுப்புகிறது. 85 dB க்கு 8 மணி, ஒவ்வொரு +3 dB க்கும் பாதி நேரம் எனக் கொண்டால், அதன் அருகே நாளுக்கு எவ்வளவு நேரம் வேலை செய்வது பாதுகாப்பு?",
  "a3":"சுமார் {T}",
  "q4":"ஒரு பட்டாசு 1 m இல் {L} dB. தூரம் இருமடங்காகும் ஒவ்வொரு முறையும் அளவு 6 dB குறைகிறது. {r} m தொலைவில் அளவு என்ன?",
  "s4a":"அளவு 20 × log₁₀(தூர விகிதம்) குறைகிறது",
  "a4":"சுமார் {L} dB"
 },
 kn:{
   "sw.ex_headphones":"ನೀನು ಹೆಡ್‌ಫೋನ್‌ನಲ್ಲಿ ಸಂಗೀತ ಕೇಳುತ್ತೀಯ.","sw.ex_classroom":"ನಿನ್ನ ತರಗತಿ ಗದ್ದಲದಿಂದ ಕೂಡಿದೆ.","sw.ex_firecrackers":"ಹತ್ತಿರದಲ್ಲಿ ಒಂದು ಪಟಾಕಿ ಸಿಡಿಯುತ್ತದೆ.","sw.ex_hearingtest":"ಶ್ರವಣ ಪರೀಕ್ಷೆಯಲ್ಲಿ ನಿನಗೆ ಮೃದುವಾದ ಬೀಪ್‌ಗಳು ಕೇಳಿಸುತ್ತವೆ.","sw.snd":"ಧ್ವನಿ {L} dB (ಡೆಸಿಬೆಲ್: ಎಷ್ಟು ಜೋರು), {f} Hz (ಹರ್ಟ್ಜ್: ಸೆಕೆಂಡಿಗೆ ಕಂಪನಗಳು) ಸ್ವರದೊಂದಿಗೆ, {t} ಕಾಲ.","sw.idea":"ಧ್ವನಿ <b>ಕಿವಿತಮಟೆಯನ್ನು</b> ಕಂಪಿಸುತ್ತದೆ. ಮೂರು ಸಣ್ಣ ಕಿವಿ ಮೂಳೆಗಳು ಆ ಕಂಪನವನ್ನು <b>ಕಾಕ್ಲಿಯಾಗೆ</b> ಸಾಗಿಸುತ್ತವೆ; ಅದು ಬಸವನ ಆಕಾರದ ನಳಿಕೆ, ಅಲ್ಲಿ ರೋಮ ಕೋಶಗಳು ಮಿದುಳಿಗೆ ಸಂಕೇತ ಕಳುಹಿಸುತ್ತವೆ. ತುಂಬಾ ಜೋರಾದ ಧ್ವನಿ ರೋಮ ಕೋಶಗಳನ್ನು ಹಾಳುಮಾಡುತ್ತದೆ, ಅವು <b>ಮತ್ತೆ ಬೆಳೆಯುವುದಿಲ್ಲ</b>.","sw.db0":"ಪ್ರತಿ +10 dB ಎಂದರೆ 10 ಪಟ್ಟು ಬಲವಾದ ಧ್ವನಿ. 0 dB ಎಂದರೆ ಯುವ ಕಿವಿ ಕೇಳಬಲ್ಲ ಅತಿ ಮಂದ ಧ್ವನಿ.","sw.dbX":"ಪ್ರತಿ +10 dB ಎಂದರೆ 10 ಪಟ್ಟು ಬಲವಾದ ಧ್ವನಿ. ಆದ್ದರಿಂದ {L} dB ನಾವು ಕೇಳಬಲ್ಲ ಅತಿ ಮಂದ ಧ್ವನಿಗಿಂತ (0 dB) <b>{x}</b> ಪಟ್ಟು ಬಲವಾದದ್ದು.","sw.riskFar":"ಸುಮಾರು 80 dB ಮೇಲೆ ದಿನದ ಮಿತಿ ಇದೆ. {L} dB ನಲ್ಲಿ ದಿನಕ್ಕೆ ಸುಮಾರು <b>{T}</b> ವರೆಗೆ ಸುರಕ್ಷಿತ, ಆದ್ದರಿಂದ {t} ನಲ್ಲಿ ಇಂದಿನ ಸುರಕ್ಷಿತ ಪ್ರಮಾಣಕ್ಕಿಂತ <b>ತುಂಬಾ ಹೆಚ್ಚು</b> (10 ಪಟ್ಟಿಗಿಂತ ಹೆಚ್ಚು) ಬಳಸುತ್ತೀಯ: ಶ್ರವಣಕ್ಕೆ ಹಾನಿಯಾಗಬಹುದು.","sw.riskOver":"ಸುಮಾರು 80 dB ಮೇಲೆ ದಿನದ ಮಿತಿ ಇದೆ. {L} dB ನಲ್ಲಿ ದಿನಕ್ಕೆ ಸುಮಾರು <b>{T}</b> ವರೆಗೆ ಸುರಕ್ಷಿತ, ಆದ್ದರಿಂದ {t} ನಲ್ಲಿ ಇಂದಿನ ಸುರಕ್ಷಿತ ಪ್ರಮಾಣದ <b>{d} %</b> ಬಳಸುತ್ತೀಯ: ತುಂಬಾ ಹೆಚ್ಚು, ಶ್ರವಣಕ್ಕೆ ಹಾನಿಯಾಗಬಹುದು.","sw.riskPct":"ಸುಮಾರು 80 dB ಮೇಲೆ ದಿನದ ಮಿತಿ ಇದೆ. {L} dB ನಲ್ಲಿ ದಿನಕ್ಕೆ ಸುಮಾರು <b>{T}</b> ವರೆಗೆ ಸುರಕ್ಷಿತ, ಆದ್ದರಿಂದ {t} ನಲ್ಲಿ ಇಂದಿನ ಸುರಕ್ಷಿತ ಪ್ರಮಾಣದ <b>{d} %</b> ಬಳಸುತ್ತೀಯ.","sw.noRisk":"{L} dB ನಲ್ಲಿ ಎಷ್ಟು ಹೊತ್ತು ಕೇಳಿದರೂ ಶ್ರವಣಕ್ಕೆ ಅಪಾಯವಿಲ್ಲ. ಮಿತಿ ಸುಮಾರು 80 ರಿಂದ 85 dB ನಲ್ಲಿ ಆರಂಭವಾಗುತ್ತದೆ.","sw.x_headphones":"ಧ್ವನಿಯನ್ನು 60 % ಕ್ಕಿಂತ ಕಡಿಮೆ ಇಡು, ಪ್ರತಿ ಗಂಟೆಗೆ ವಿರಾಮ ತೆಗೆದುಕೋ.","sw.x_classroom":"ಪರದೆಗಳು, ಮೃದು ಫಲಕಗಳು ಮತ್ತು ಸರದಿಯಲ್ಲಿ ಮಾತನಾಡುವುದು ಕೋಣೆಯನ್ನು ಶಾಂತಗೊಳಿಸುತ್ತವೆ.","sw.x_firecrackers":"ಸುಮಾರು 120 dB ಮೇಲಿನ ಧ್ವನಿ ನೋವುಂಟುಮಾಡುತ್ತದೆ: ದೂರ ನಿಂತು ಕಿವಿಗಳನ್ನು ಮುಚ್ಚಿಕೋ.","sw.x_hearingtest":"ಹೆಚ್ಚಿನ ಯುವಕರು 0 ರಿಂದ 20 dB ಬೀಪ್‌ಗಳನ್ನು ಕೇಳುತ್ತಾರೆ. ನೀನು ಆಗಾಗ ಮತ್ತೆ ಹೇಳಲು ಕೇಳುತ್ತಿದ್ದರೆ, ಅಥವಾ ಕಿವಿ ಗುಂಯ್‌ಗುಡುತ್ತಿದ್ದರೆ ಅಥವಾ ನೋಯುತ್ತಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಕಾಣು.","sw.try":"ಮಾಡಿ ನೋಡು: \"ಶಬ್ದದ ಮಟ್ಟ\" ಸ್ಲೈಡರ್ ಅನ್ನು ಸರಿಸಿ, ಸುರಕ್ಷಿತ ಸಮಯ ಮತ್ತು \"ಇಂದಿನ ಶಬ್ದ ಪ್ರಮಾಣ\" ಬದಲಾಗುವುದನ್ನು ನೋಡು.",
  "dt1":"ಕಿವಿಯ ರಚನೆ: ಹೊರಕಿವಿ (ಕಿವಿಹಾಲೆ, ಕಿವಿ ನಾಳ, ಕಿವಿತಮಟೆ); ಮಧ್ಯಕಿವಿಯಲ್ಲಿ ಮೂರು ಸಣ್ಣ ಮೂಳೆಗಳು — ಮ್ಯಾಲಿಯಸ್, ಇಂಕಸ್, ಸ್ಟೇಪಿಸ್ — ಕಂಪನಗಳನ್ನು ಅಂಡಾಕಾರ ಕಿಟಕಿಗೆ ತಲುಪಿಸುತ್ತವೆ, ಯೂಸ್ಟೇಕಿಯನ್ ನಾಳ ವಾಯು ಒತ್ತಡ ಸಮತೋಲನ ಮಾಡುತ್ತದೆ; ಒಳಕಿವಿಯಲ್ಲಿ ಕಾಕ್ಲಿಯಾ, ಅದರ ಕಾರ್ಟಿ ಅಂಗದ ರೋಮಕೋಶಗಳು ಕಂಪನಗಳನ್ನು ನರ ಪ್ರಚೋದನೆಗಳಾಗಿ ಬದಲಿಸುತ್ತವೆ, ಸಮತೋಲನಕ್ಕೆ ವೆಸ್ಟಿಬ್ಯುಲಾರ್ ಉಪಕರಣ (ಅರ್ಧವೃತ್ತಾಕಾರ ನಾಳಗಳು, ಯುಟ್ರಿಕಲ್, ಸ್ಯಾಕ್ಯೂಲ್).","qz1":"ಕಿವಿಯ ಯಾವ ಭಾಗ {x}?","sz1":"ಶಬ್ದವನ್ನು ಹಿಂಬಾಲಿಸಿ: ಕಿವಿಹಾಲೆ → ಕಿವಿ ನಾಳ → ಕಿವಿತಮಟೆ → ಮ್ಯಾಲಿಯಸ್ → ಇಂಕಸ್ → ಸ್ಟೇಪಿಸ್ → ಅಂಡಾಕಾರ ಕಿಟಕಿ → ಕಾಕ್ಲಿಯಾ → ಶ್ರವಣ ನರ.","qz1.k0":"ಶಬ್ದ ಬಂದಾಗ ಮೊದಲು ಕಂಪಿಸುತ್ತದೆ","qz1.a0":"ಕಿವಿತಮಟೆ","qz1.k1":"ದೇಹದ ಅತ್ಯಂತ ಸಣ್ಣ ಮೂಳೆ","qz1.a1":"ಸ್ಟೇಪಿಸ್, ಕೊನೆಯ ಸಣ್ಣ ಮೂಳೆ","qz1.k2":"ಕಿವಿತಮಟೆಯ ಎರಡೂ ಕಡೆ ವಾಯು ಒತ್ತಡ ಸಮಗೊಳಿಸುತ್ತದೆ","qz1.a2":"ಯೂಸ್ಟೇಕಿಯನ್ ನಾಳ","qz1.k3":"ಅದರ ರೋಮಕೋಶಗಳು ನರ ಪ್ರಚೋದನೆಗಳನ್ನು ಉಂಟುಮಾಡುತ್ತವೆ","qz1.a3":"ಕಾಕ್ಲಿಯಾದ ಕಾರ್ಟಿ ಅಂಗ","qz1.k4":"ಸಮತೋಲನಕ್ಕಾಗಿ ತಲೆ ತಿರುಗುವುದನ್ನು ಗ್ರಹಿಸುತ್ತದೆ","qz1.a4":"ಅರ್ಧವೃತ್ತಾಕಾರ ನಾಳಗಳು","qz1.k5":"ಶಬ್ದ ಸಂಗ್ರಹಿಸಿ ಒಳಗೆ ಕಳುಹಿಸುತ್ತದೆ","qz1.a5":"ಕಿವಿಹಾಲೆ ಮತ್ತು ಕಿವಿ ನಾಳ",
  "name":"ಕಿವಿ ಮತ್ತು ಶ್ರವಣ (ಡೆಸಿಬಲ್)","short":"L = 10 log₁₀(I ÷ I₀)",
  "fsub":"L = ಡೆಸಿಬಲ್‌ನಲ್ಲಿ ಶಬ್ದದ ಮಟ್ಟ, I = ಶಬ್ದದ ತೀವ್ರತೆ (W/m²), I₀ = 10⁻¹² W/m², ಯುವ ಕಿವಿ ಕೇಳಬಲ್ಲ ಅತಿ ಮೆಲ್ಲನೆಯ ಶಬ್ದ. +10 dB = 10 ಪಟ್ಟು ತೀವ್ರತೆ; +3 dB = ದ್ವಿಗುಣ. ದಿನಕ್ಕೆ ಸುರಕ್ಷಿತ: 85 dB ಗೆ 8 ಗಂಟೆ, ಪ್ರತಿ +3 dB ಗೆ ಅರ್ಧ ಸಮಯ.",
  "idea":"ಶಬ್ದ ತರಂಗಗಳು ಕಿವಿ ಕಾಲುವೆಯೊಳಗೆ ಹೋಗಿ ಕಿವಿಯ ತಮಟೆಯನ್ನು ಕಂಪಿಸುತ್ತವೆ. ಮೂರು ಸಣ್ಣ ಕಿವಿ ಮೂಳೆಗಳು ಆ ಕಂಪನವನ್ನು ಕಾಕ್ಲಿಯಾಕ್ಕೆ ತಲುಪಿಸುತ್ತವೆ; ದ್ರವ ತುಂಬಿದ ಈ ಸುರುಳಿಯಲ್ಲಿ ರೋಮ ಕೋಶಗಳು ಅದನ್ನು ಮಿದುಳಿಗೆ ನರ ಸಂಕೇತಗಳಾಗಿ ಬದಲಿಸುತ್ತವೆ. ಏರು ಸ್ವರಗಳು ಕಾಕ್ಲಿಯಾದ ಬುಡದ ಬಳಿ, ತಗ್ಗು ಸ್ವರಗಳು ಅದರ ತುದಿಯ ಬಳಿ ಗ್ರಹಿಸಲ್ಪಡುತ್ತವೆ. ತುಂಬಾ ಜೋರಾದ ಶಬ್ದ ರೋಮ ಕೋಶಗಳನ್ನು ಹಾಳುಮಾಡುತ್ತದೆ, ಅವು ಮತ್ತೆ ಬೆಳೆಯುವುದಿಲ್ಲ.",
  "p.L":"ಶಬ್ದದ ಮಟ್ಟ","p.f":"ಸ್ವರ (ಆವರ್ತನ)","p.t":"ದಿನಕ್ಕೆ ಕೇಳುವ ಸಮಯ",
  "ex.headphones":"🎧 ಹೆಡ್‌ಫೋನ್ ಧ್ವನಿ ಮಟ್ಟ","ex.classroom":"🏫 ತರಗತಿಯ ಗದ್ದಲ","ex.firecrackers":"🎆 ಪಟಾಕಿಗಳು","ex.hearingtest":"🩺 ಶ್ರವಣ ಪರೀಕ್ಷೆ",
  "v.I":"ತೀವ್ರತೆ I","v.x":"ಅತಿ ಮೆಲ್ಲನೆಯ ಶಬ್ದದ ಪಟ್ಟು","v.T":"ದಿನಕ್ಕೆ ಸುರಕ್ಷಿತ ಸಮಯ","v.d":"ಇಂದಿನ ಶಬ್ದ ಪ್ರಮಾಣ","v.lam":"ಗಾಳಿಯಲ್ಲಿ ತರಂಗದೂರ","v.place":"ಕಾಕ್ಲಿಯಾದಲ್ಲಿ ಸ್ಥಾನ (ಬುಡದಿಂದ)",
  "nolimit":"ಮಿತಿ ಇಲ್ಲ","tm.h":"{v} ಗಂಟೆ","tm.m":"{v} ನಿಮಿಷ","tm.s":"{v} ಸೆಕೆಂಡ್",
  "c.ex.headphones":"ಹೆಡ್‌ಫೋನ್‌ನಲ್ಲಿ ಸಂಗೀತ","c.ex.classroom":"ಗದ್ದಲದ ತರಗತಿ","c.ex.firecrackers":"ಸಿಡಿಯುವ ಪಟಾಕಿ","c.ex.hearingtest":"ಆಡಿಯೋಮೀಟರ್ ಬೀಪ್",
  "c.outer":"ಹೊರ ಕಿವಿ","c.drum":"ಕಿವಿಯ ತಮಟೆ","c.bones":"ಕಿವಿ ಮೂಳೆಗಳು","c.coch":"ಕಾಕ್ಲಿಯಾ","c.nerve":"ಮಿದುಳಿಗೆ",
  "c.place":"{f} Hz ಇಲ್ಲಿ ಗ್ರಹಿಕೆ","c.dmg":"ರೋಮ ಕೋಶಗಳಿಗೆ ಹಾನಿ","c.L":"ಮಟ್ಟ: {L} dB","c.x":"ತೀವ್ರತೆ: ಮೆಲ್ಲನೆಯದರ {x} ಪಟ್ಟು","c.T":"ದಿನಕ್ಕೆ {T} ಸುರಕ್ಷಿತ","c.safe":"ಎಷ್ಟು ಹೊತ್ತಾದರೂ ಸುರಕ್ಷಿತ","c.f":"{f} Hz, λ = {lam} m",
  "c.r0":"ಅತಿ ಮೆಲ್ಲನೆ","c.r30":"ಪಿಸುಮಾತು","c.r60":"ಮಾತುಕತೆ","c.r85":"ಅಪಾಯ ಆರಂಭ","c.r100":"ಜೋರು ಹೆಡ್‌ಫೋನ್","c.r120":"ನೋವು","c.r140":"ಹತ್ತಿರದ ಪಟಾಕಿ",
  "c.dose":"ಇಂದಿನ ಪ್ರಮಾಣ: {d} %",
  "t1":"{L} dB ಎಂದರೆ ಆ ಶಬ್ದ ನಾವು ಕೇಳಬಲ್ಲ ಅತಿ ಮೆಲ್ಲನೆಯ ಶಬ್ದಕ್ಕಿಂತ (0 dB) {x} ಪಟ್ಟು ತೀವ್ರ. ಪ್ರತಿ +10 dB ಗೆ ತೀವ್ರತೆ 10 ಪಟ್ಟು; ಪ್ರತಿ +3 dB ಗೆ ದ್ವಿಗುಣ.",
  "t2":"{L} dB ನಲ್ಲಿ ಕಿವಿ ದಿನಕ್ಕೆ ಸುಮಾರು {T} ಮಾತ್ರ ಸುರಕ್ಷಿತ. {t} ಗಂಟೆ ಕೇಳಿದರೆ ಇಂದಿನ ಸುರಕ್ಷಿತ ಪ್ರಮಾಣದ {d} % ಬಳಕೆಯಾಗುತ್ತದೆ.",
  "t2safe":"{L} dB ನಲ್ಲಿ ಎಷ್ಟು ಹೊತ್ತು ಕೇಳಿದರೂ ಶ್ರವಣಕ್ಕೆ ಅಪಾಯವಿಲ್ಲ (ಮಿತಿ ಸುಮಾರು 80–85 dB ಇಂದ ಆರಂಭ).",
  "t3.headphones":"ಕೇಳಿ: ಕೋಣೆಯ ಆಚೆಯ ಸ್ಪೀಕರ್‌ನ ಅದೇ ಹಾಡಿಗಿಂತ ಇಯರ್‌ಬಡ್‌ನಲ್ಲಿ ಸಂಗೀತ ಏಕೆ ಹೆಚ್ಚು ಅಪಾಯ? ಸರಳ ಅಭ್ಯಾಸ: ಧ್ವನಿ 60 % ಕ್ಕಿಂತ ಕಡಿಮೆ, ಪ್ರತಿ ಗಂಟೆಗೆ ವಿರಾಮ.",
  "t3.classroom":"ಕೇಳಿ: ತರಗತಿ ಏಕೆ ಗದ್ದಲವಾಗುತ್ತದೆ, ಅದನ್ನು ಹೇಗೆ ಶಾಂತಗೊಳಿಸಬಹುದು? ಪರದೆಗಳು, ಮೃದು ಫಲಕಗಳು, ಸರದಿಯಲ್ಲಿ ಮಾತನಾಡುವುದು ಎಲ್ಲರೂ ಶಿಕ್ಷಕರನ್ನು ಕೇಳಲು ನೆರವಾಗುತ್ತವೆ.",
  "t3.firecrackers":"ಕೇಳಿ: ಪಟಾಕಿಗಳ ನಂತರ ಕಿವಿಯಲ್ಲಿ ಏಕೆ ಗುಂಯ್ ಎನ್ನುತ್ತದೆ? ಸುಮಾರು 120 dB ಮೇಲಿನ ಶಬ್ದ ನೋವು ಕೊಡುತ್ತದೆ, ಕಿವಿಯ ಬಳಿ ಸ್ಫೋಟ ತಕ್ಷಣ ಹಾನಿ ಮಾಡಬಹುದು: ದೂರ ನಿಲ್ಲಿ, ಕಿವಿ ಮುಚ್ಚಿ.",
  "t3.hearingtest":"ಶ್ರವಣ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಬೇರೆ ಬೇರೆ ಸ್ವರಗಳ ಬೀಪ್‌ಗಳು ಕೇಳದಾಗುವವರೆಗೆ ಮೆಲ್ಲಗಾಗುತ್ತವೆ; ಹೆಚ್ಚಿನ ಯುವಜನರು 0–20 dB ಸ್ವರಗಳನ್ನು ಕೇಳುತ್ತಾರೆ. ಆಗಾಗ ಮತ್ತೆ ಹೇಳಿ ಎನ್ನುವವರು, ಕಿವಿಯಲ್ಲಿ ಗುಂಯ್ ಶಬ್ದ ಅಥವಾ ಕಿವಿ ನೋವು ಇರುವವರು ವೈದ್ಯರನ್ನು ಕಾಣಬೇಕು.",
  "t4":"{f} Hz ಸ್ವರ (ಗಾಳಿಯಲ್ಲಿ ತರಂಗದೂರ {lam} m) ಕಾಕ್ಲಿಯಾವನ್ನು ಅದರ ಬುಡದಿಂದ ಸುಮಾರು {b} % ದೂರದಲ್ಲಿ ಹೆಚ್ಚು ಕಂಪಿಸುತ್ತದೆ: ಏರು ಸ್ವರಗಳು ಬುಡದ ಬಳಿ, ತಗ್ಗು ಸ್ವರಗಳು ತುದಿಯ ಬಳಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {L} dB ಶಬ್ದ, ದಿನಕ್ಕೆ {t} ಗಂಟೆ ಕೇಳಲಾಗಿದೆ. ಇದು ಅತಿ ಮೆಲ್ಲನೆಯ ಶಬ್ದಕ್ಕಿಂತ ಎಷ್ಟು ಪಟ್ಟು ತೀವ್ರ? ದಿನಕ್ಕೆ ಎಷ್ಟು ಹೊತ್ತು ಸುರಕ್ಷಿತ, ಸುರಕ್ಷಿತ ಪ್ರಮಾಣದ ಎಷ್ಟು % ಬಳಕೆಯಾಯಿತು?",
  "s1b":"ಸುರಕ್ಷಿತ ಸಮಯ = 8 ಗಂಟೆ ÷ 2^(({L} − 85) ÷ 3) = {T}","s1safe":"ಸುಮಾರು 80 dB ಕ್ಕಿಂತ ಕಡಿಮೆಗೆ ದೈನಂದಿನ ಮಿತಿ ಇಲ್ಲ",
  "s1c":"ಪ್ರಮಾಣ = {t} ÷ {T} × 100 = {d} %","s1c0":"ಪ್ರಮಾಣ = 0 %",
  "a1":"{x} ಪಟ್ಟು; {T} ಸುರಕ್ಷಿತ; ದೈನಂದಿನ ಪ್ರಮಾಣದ {d} %","a1safe":"{x} ಪಟ್ಟು; ಎಷ್ಟು ಹೊತ್ತಾದರೂ ಸುರಕ್ಷಿತ",
  "q2":"ಗ್ರಂಥಾಲಯದಲ್ಲಿ {a} dB, ಜನದಟ್ಟಣೆಯ ಕ್ಯಾಂಟೀನ್‌ನಲ್ಲಿ {b} dB ಇದೆ. ಕ್ಯಾಂಟೀನ್ ಶಬ್ದ ಎಷ್ಟು ಪಟ್ಟು ಹೆಚ್ಚು ತೀವ್ರ?",
  "a2":"{k} ಪಟ್ಟು ಹೆಚ್ಚು ತೀವ್ರ",
  "q3":"ಶಾಲೆಯ ಕಾರ್ಯಾಗಾರದ ಒಂದು ಯಂತ್ರ {L} dB ಶಬ್ದ ಮಾಡುತ್ತದೆ. 85 dB ಗೆ 8 ಗಂಟೆ, ಪ್ರತಿ +3 dB ಗೆ ಅರ್ಧ ಸಮಯ ಎಂದುಕೊಂಡರೆ, ಅದರ ಬಳಿ ದಿನಕ್ಕೆ ಎಷ್ಟು ಹೊತ್ತು ಕೆಲಸ ಮಾಡುವುದು ಸುರಕ್ಷಿತ?",
  "a3":"ಸುಮಾರು {T}",
  "q4":"ಒಂದು ಪಟಾಕಿ 1 m ನಲ್ಲಿ {L} dB. ದೂರ ದ್ವಿಗುಣವಾದ ಪ್ರತಿ ಬಾರಿ ಮಟ್ಟ 6 dB ಕಡಿಮೆಯಾಗುತ್ತದೆ. {r} m ದೂರದಲ್ಲಿ ಮಟ್ಟ ಎಷ್ಟು?",
  "s4a":"ಮಟ್ಟ 20 × log₁₀(ದೂರಗಳ ಅನುಪಾತ) ಕಡಿಮೆಯಾಗುತ್ತದೆ",
  "a4":"ಸುಮಾರು {L} dB"
 }
},
kw:{
  en:{law:["hearing","decibel","cochlea","eardrum","ear drum","loudness","noise level","human ear","inner ear","hearing loss"],
    ex:{headphones:["headphone","earphone","earbud","music volume"],classroom:["classroom","class noise","noisy class","students talking"],firecrackers:["firecracker","cracker","diwali","fireworks"],hearingtest:["hearing test","audiometer","audiogram","beep"]},
    param:{L:["loudness"],f:["frequency"],t:["time"]},
    eb:["hearing","cochlea","eardrum","ear drum","headphone","earphone","earbud","audiometer","firecracker","noise level","decibel","noise pollution"],
    dbw:["db","decibel"],hzw:["hz","hertz"],khzw:["khz","kilohertz"],hourw:["hour","hr"],minw:["min"]},
  es:{law:["audición","oído","decibelio","cóclea","tímpano","sonoridad","ruido"],
    ex:{headphones:["auriculares","cascos","volumen de la música"],classroom:["aula","clase ruidosa","ruido en clase"],firecrackers:["petardo","fuegos artificiales","cohetes"],hearingtest:["prueba de audición","audiometría","audiómetro","pitido"]},
    param:{L:["nivel"],f:["frecuencia"],t:["tiempo"]},
    eb:["audición","oído","cóclea","tímpano","auriculares","petardo","audiometría","decibelio","contaminación acústica"],
    dbw:["db","decibelio"],hzw:["hz","hercio"],khzw:["khz","kilohercio"],hourw:["hora"],minw:["minuto"]},
  hi:{law:["श्रवण","सुनने की क्षमता","डेसिबल","कर्णावर्त","कान का पर्दा","कान के पर्दे","शोर"],
    ex:{headphones:["हेडफ़ोन","हेडफोन","ईयरफ़ोन","ईयरफोन","इयरफोन"],classroom:["कक्षा","क्लास"],firecrackers:["पटाखे","पटाख","दिवाली","आतिशबाज़ी"],hearingtest:["श्रवण जाँच","सुनने की जाँच","ऑडियोमीटर","बीप"]},
    param:{L:["स्तर"],f:["आवृत्ति"],t:["समय"]},
    eb:["श्रवण","ध्वनि प्रदूषण","कर्णावर्त","कान का पर्दा","हेडफ़ोन","हेडफोन","ईयरफोन","पटाखे","ऑडियोमीटर"],
    dbw:["डेसिबल","db"],hzw:["हर्ट्ज़","हर्ट्ज","hz"],khzw:["किलोहर्ट्ज","khz"],hourw:["घंट"],minw:["मिनट"]},
  te:{law:["వినికిడి","డెసిబెల్","కర్ణావర్త","కర్ణభేరి","చెవి","శబ్ద స్థాయి"],
    ex:{headphones:["హెడ్‌ఫోన్","హెడ్ఫోన్","ఇయర్‌ఫోన్","ఇయర్ఫోన్"],classroom:["తరగతి గది","తరగతిలో"],firecrackers:["టపాసు","బాణసంచా","దీపావళి"],hearingtest:["వినికిడి పరీక్ష","ఆడియోమీటర్","బీప్"]},
    param:{L:["స్థాయి"],f:["పౌనఃపున్య"],t:["సమయం"]},
    eb:["వినికిడి","శబ్ద కాలుష్య","కర్ణావర్త","కర్ణభేరి","చెవి","హెడ్‌ఫోన్","హెడ్ఫోన్","టపాసు","ఆడియోమీటర్"],
    dbw:["డెసిబెల్","db"],hzw:["హెర్ట్జ్","hz"],khzw:["కిలోహెర్ట్జ్","khz"],hourw:["గంట"],minw:["నిమిష"]},
  ta:{law:["கேட்கும் திறன்","செவித்திறன்","டெசிபல்","நத்தைச் சுருள்","செவிப்பறை","காது","இரைச்சல்"],
    ex:{headphones:["ஹெட்போன்","இயர்போன்","ஹெட்ஃபோன்"],classroom:["வகுப்பறை","வகுப்பில்"],firecrackers:["பட்டாசு","தீபாவளி","வாணவேடிக்கை"],hearingtest:["செவித்திறன் சோதனை","கேட்கும் திறன் சோதனை","ஆடியோமீட்டர்","பீப்"]},
    param:{L:["அளவு"],f:["அதிர்வெண்"],t:["நேரம்"]},
    eb:["செவித்திறன்","ஒலி மாசு","கேட்கும் திறன்","நத்தைச் சுருள்","செவிப்பறை","காது","ஹெட்போன்","பட்டாசு","ஆடியோமீட்டர்"],
    dbw:["டெசிபல்","db"],hzw:["ஹெர்ட்ஸ்","hz"],khzw:["கிலோஹெர்ட்ஸ்","khz"],hourw:["மணி"],minw:["நிமிட"]},
  kn:{law:["ಶ್ರವಣ","ಕೇಳುವಿಕೆ","ಡೆಸಿಬಲ್","ಡೆಸಿಬೆಲ್","ಕಾಕ್ಲಿಯಾ","ಕಿವಿಯ ತಮಟೆ","ಕಿವಿ","ಗದ್ದಲ"],
    ex:{headphones:["ಹೆಡ್‌ಫೋನ್","ಹೆಡ್ಫೋನ್","ಇಯರ್‌ಫೋನ್","ಇಯರ್ಫೋನ್"],classroom:["ತರಗತಿ","ಕ್ಲಾಸ್"],firecrackers:["ಪಟಾಕಿ","ದೀಪಾವಳಿ"],hearingtest:["ಶ್ರವಣ ಪರೀಕ್ಷೆ","ಕಿವಿ ಪರೀಕ್ಷೆ","ಆಡಿಯೋಮೀಟರ್","ಬೀಪ್"]},
    param:{L:["ಮಟ್ಟ"],f:["ಆವರ್ತನ"],t:["ಸಮಯ"]},
    eb:["ಶ್ರವಣ","ಶಬ್ದ ಮಾಲಿನ್ಯ","ಕಾಕ್ಲಿಯಾ","ಕಿವಿಯ ತಮಟೆ","ಕಿವಿ","ಹೆಡ್‌ಫೋನ್","ಹೆಡ್ಫೋನ್","ಪಟಾಕಿ","ಆಡಿಯೋಮೀಟರ್"],
    dbw:["ಡೆಸಿಬಲ್","ಡೆಸಿಬೆಲ್","db"],hzw:["ಹರ್ಟ್ಜ್","hz"],khzw:["ಕಿಲೋಹರ್ಟ್ಜ್","khz"],hourw:["ಗಂಟೆ"],minw:["ನಿಮಿಷ"]}
}
});
})(window.TB);
