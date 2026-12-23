// Medicines & Drug Trials (medicines from plants and microbes, antibiotics vs painkillers, resistance, trial phases, placebo and
// double-blind trials, reading results) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run
// teach-manifest.js. Safety: general education about medicines and trials only; no doses; "see a doctor or pharmacist".
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='drugs', tx=TB.tr(ID);
const MODES=['🌿 → 💊','💊 ≠ 🦠','🧫 ↑','🧪 1 · 2 · 3','🎭 ⚖️'], MK=['source','abx','resist','phases','trial'];
function calc(p){ const m=Math.max(0,MODES.indexOf(p.m)), n=clamp(Math.round(+p.n||10),10,1000), d=clamp(+p.d||0,0,100), pl=clamp(+p.pl||0,0,100);
  const hd=Math.round(n*d/100), hp=Math.round(n*pl/100), diff=d-pl;
  const verdict=diff<=0?'none':n<50?'small':diff<5?'tiny':'good';
  return {m,mode:MK[m],n,d,pl,hd,hp,diff,verdict}; }
function pill(c,x,y,col,s){ s=s||1; c.save(); c.translate(x,y); c.rotate(-0.5); c.fillStyle=col; rr(c,-16*s,-8*s,32*s,16*s,8*s); c.fill(); c.fillStyle='rgba(255,255,255,0.75)'; rr(c,0,-8*s,16*s,16*s,8*s); c.fill(); c.restore(); }
function bug(c,x,y,col,r){ c.fillStyle=col; c.beginPath(); c.ellipse(x,y,r||9,(r||9)*0.6,0.4,0,7); c.fill(); }
TB.topic({
id:ID, subj:'bio', ord:84, short:'💊 − 🎭 = Δ',
hint:[],
route:[{re:'placebo|double[- ]blind|clinical trials?|drug trials?|trials? of (a )?(new )?(drug|medicine)|testing (new )?(drugs|medicines)|drug (testing|discovery|development)|pre-?clinical|painkillers?|willow bark|medicines? from (plants|microbes|moulds?)|mrsa|placebo|doble ciego|ensayos? clínicos?|analgésicos?|corteza de sauce|प्लेसिबो|दोहरा अंध|नैदानिक परीक्षण|दर्द ?निवारक|ప్లాసిబో|ద్వంద్వ అంధ|క్లినికల్ పరీక్ష|నొప్పి నివారిణి|போலி மருந்து|இரட்டைக் குருட்டு|மருத்துவ சோதனை|வலி நிவாரணி|ಪ್ಲಸೀಬೊ|ದ್ವಿ ಅಂಧ|ಕ್ಲಿನಿಕಲ್ ಪರೀಕ್ಷೆ|ನೋವು ನಿವಾರಕ',kw:'dg',s:12}],
formula:'effect = % better (medicine) − % better (placebo)',
params:{ m:{l:'p.m',choice:MODES}, n:{l:'p.n',u:'',min:10,max:1000,step:10}, d:{l:'p.d',u:'%',min:0,max:100,step:1}, pl:{l:'p.pl',u:'%',min:0,max:100,step:1} },
examples:[
  {id:'willow',set:{m:MODES[0],n:100,d:60,pl:30}},
  {id:'mould',set:{m:MODES[0],n:200,d:80,pl:20}},
  {id:'throat',set:{m:MODES[1],n:100,d:70,pl:40}},
  {id:'superbug',set:{m:MODES[2],n:200,d:30,pl:25}},
  {id:'phases',set:{m:MODES[3],n:1000,d:55,pl:35}},
  {id:'bp',set:{m:MODES[4],n:500,d:45,pl:30}}
],
calc,
vals(p,r,ex){ return [[tx('p.m'),tx('mode.'+r.mode)],[tx('v.grp'),r.n+' + '+r.n],[tx('v.hd'),r.hd+' ('+fmt(r.d)+' %)'],[tx('v.hp'),r.hp+' ('+fmt(r.pl)+' %)'],
  [tx('v.eff'),fmt(r.d)+' − '+fmt(r.pl)+' = '+fmt(r.diff)+' '+tx('u.pts')],[tx('v.ver'),tx('ver.'+r.verdict)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], n=r.n, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('ex_'+(['willow','mould','throat','superbug','phases','bp'].includes(ex.id)?ex.id:'bp')));
  out.push(S('m_'+r.mode)+' '+S('placebo'));
  out.push(S('groups',{n,d:fmt(r.d),hd:r.hd,pl:fmt(r.pl),hp:r.hp}));
  out.push(S('eff',{d:fmt(r.d),pl:fmt(r.pl),x:r.diff<0?'−'+fmt(-r.diff):fmt(r.diff)})+' '+S('v_'+r.verdict));
  out.push(S('safe'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const a={n:r.n,hd:r.hd,hp:r.hp,d:fmt(r.d),pl:fmt(r.pl),diff:fmt(r.diff)};
  return [tx('k.'+r.mode),tx('trial',a),tx('vt.'+r.verdict,a),tx('q.'+r.mode),tx('x.'+ex.id),tx('safe')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const md=r.mode, u=t>=999?1:(t%5)/5, done=t>=999;
  c.fillStyle=THEME.panel; rr(c,16,16,600,420,14); c.fill(); rr(c,632,16,312,420,14); c.fill();
  label(c,tx('mode.'+md),316,38,THEME.gold,15);
  // right: the trial result, medicine vs placebo
  label(c,tx('c.result'),788,38,THEME.gold,15); const base=330, bh=v=>clamp(v,0,100)*2.2*(done?1:clamp(u*2,0.15,1));
  [[690,r.d,'#66bb6a',tx('c.med'),r.hd],[830,r.pl,'#90a4ae',tx('c.plac'),r.hp]].forEach(([x,v,col,lab,k])=>{ c.fillStyle=col; c.fillRect(x-36,base-bh(v),72,bh(v));
    label(c,fmt(v)+' %',x,Math.max(70,base-bh(v)-16),THEME.ink,14); label(c,lab,x,base+18,THEME.ink,13); label(c,String(k)+' / '+r.n,x,base+44,THEME.muted,12); });
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(650,base); c.lineTo(926,base); c.stroke();
  label(c,'Δ = '+fmt(r.diff)+' '+tx('u.pts'),788,402,r.verdict==='good'?THEME.good:THEME.force,15);
  if(md==='source'){
    const steps=['c.find','c.extract','c.test','c.make'], xs=[90,236,382,528];
    if(ex.id==='mould'){ c.fillStyle='rgba(255,255,255,0.15)'; c.beginPath(); c.arc(130,190,74,0,7); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=3; c.stroke();
      c.fillStyle='rgba(239,154,154,0.8)'; for(let i=0;i<22;i++){ const a=i*2.4, rr2=46+(i%3)*9; bug(c,130+Math.cos(a)*rr2,190+Math.sin(a)*rr2*0.9,'#e57373',5); }
      c.fillStyle='#7cb342'; c.beginPath(); c.arc(130,190,20+6*Math.sin(t*2),0,7); c.fill(); label(c,tx('c.mould'),130,284,THEME.ink,13); label(c,tx('c.zone'),300,190,THEME.muted,13); }
    else { c.fillStyle='#6d4c41'; c.fillRect(120,150,20,130); c.fillStyle='#7cb342'; for(let i=0;i<9;i++){ const a=-2.6+i*0.3; c.beginPath(); c.ellipse(130+Math.cos(a)*70,150+Math.sin(a)*50+Math.sin(t*2+i)*3,22,8,a,0,7); c.fill(); }
      label(c,tx('c.willow'),130,300,THEME.ink,13); label(c,tx('c.salicin'),300,190,THEME.muted,13); }
    xs.forEach((x,i)=>{ const on=done||u*4>=i; c.fillStyle=on?'rgba(102,187,106,0.35)':'rgba(128,128,128,0.15)'; rr(c,x-64,330,128,56,10); c.fill(); label(c,(i+1)+'. '+tx(steps[i]),x,358,on?THEME.ink:THEME.muted,13);
      if(i<3) TB.arrow(c,x+62,358,x+84,358,THEME.muted,null,3); });
    pill(c,540,200,'#42a5f5',1.6); label(c,tx(ex.id==='mould'?'c.pen':'c.asp'),540,250,THEME.good,14);
  } else if(md==='abx'){
    [[166,'c.abx','#42a5f5',true],[466,'c.pain','#ffb74d',false]].forEach(([x,k,col,kills])=>{ c.fillStyle='rgba(255,255,255,0.08)'; rr(c,x-136,70,272,250,14); c.fill(); label(c,tx(k),x,90,col,15); pill(c,x,130,col,1.3);
      const alive=kills?Math.round(18*(1-(done?1:u))):18; for(let i=0;i<18;i++){ const bx=x-100+(i%6)*40, by=180+Math.floor(i/6)*40; if(i<alive) bug(c,bx,by+Math.sin(t*3+i)*3,'#e57373',10); else { c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(bx-6,by-6); c.lineTo(bx+6,by+6); c.moveTo(bx+6,by-6); c.lineTo(bx-6,by+6); c.stroke(); } }
      label(c,tx(kills?'c.kills':'c.eases'),x,300,THEME.ink,13); });
    label(c,'🦠 '+tx('c.virus'),316,360,THEME.force,14); label(c,tx('c.course'),316,400,THEME.muted,13);
  } else if(md==='resist'){
    const g=done?3:Math.floor(u*4), tot=40; label(c,tx('c.gen',{g}),316,74,THEME.ink,14);
    for(let i=0;i<tot;i++){ const x=60+(i%10)*54, y=120+Math.floor(i/10)*56, res=g===0?i%13===0:g===1?i%13===0:i<(g===2?12:tot);
      const show=g===0||res; if(show) bug(c,x+Math.sin(t*2+i)*3,y,res?'#ef5350':'#64b5f6',12); else { c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(x-7,y-7); c.lineTo(x+7,y+7); c.moveTo(x+7,y-7); c.lineTo(x-7,y+7); c.stroke(); } }
    label(c,'● '+tx('c.res'),180,364,'#ef5350',14); label(c,'● '+tx('c.nonres'),440,364,'#64b5f6',14); label(c,tx('c.mrsa'),316,404,THEME.muted,13);
  } else if(md==='phases'){
    const P=[['c.pre','c.pre2'],['c.ph1','c.ph1b'],['c.ph2','c.ph2b'],['c.ph3','c.ph3b'],['c.ok','c.okb']], k=done?4:Math.floor(u*5);
    P.forEach(([a,b],i)=>{ const x=30+i*114, y=330-i*52, on=i<=k; c.fillStyle=on?'rgba(102,187,106,0.35)':'rgba(128,128,128,0.15)'; rr(c,x,y,108,90+i*52,10); c.fill();
      label(c,tx(a),x+54,y+20,on?THEME.ink:THEME.muted,13); label(c,tx(b),x+54,y+48,THEME.muted,11); });
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(84+k*114,318-k*52,10,0,7); c.fill();
    label(c,tx('c.funnel'),316,74,THEME.ink,13);
  } else { // randomised double-blind trial
    label(c,'🙈 '+tx('c.blind'),316,74,THEME.ink,14);
    const N=30; for(let i=0;i<N;i++){ const grp=(i*7)%2, s=done?1:clamp(u*1.6,0,1), x0=120+(i%10)*40, y0=110+Math.floor(i/10)*24;
      const x1=grp?400+(i%5)*36:60+(i%5)*36, y1=200+Math.floor(i/2%3)*44+(i>=15?0:0); const x=x0+(x1-x0)*s, y=y0+(y1-y0)*s;
      c.fillStyle=grp?'#90a4ae':'#66bb6a'; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); }
    label(c,tx('c.med'),130,350,'#66bb6a',14); label(c,tx('c.plac'),470,350,'#90a4ae',14); label(c,tx('c.rand'),316,396,THEME.muted,13);
    pill(c,290,320,'#ffffff',1.2); pill(c,340,320,'#ffffff',1.2); label(c,tx('c.same'),316,270,THEME.muted,12);
  }
  c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=THEME.ink; c.font='900 20px '+CF; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(tx('c.sum',{hd:r.hd,hp:r.hp,n:r.n,diff:fmt(r.diff)}),480,486,900);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{n:r.n,d:fmt(r.d),pl:fmt(r.pl)}),steps:[r.n+' × '+fmt(r.d)+' ÷ 100 = '+r.hd,r.n+' × '+fmt(r.pl)+' ÷ 100 = '+r.hp,fmt(r.d)+' − '+fmt(r.pl)+' = '+fmt(r.diff)],ans:tx('a1',{hd:r.hd,hp:r.hp,diff:fmt(r.diff)})};
  const N=pick([50,100,200,400,500]), pa=pick([40,50,60,70,80]), pb=pick([20,25,30,35]), A=N*pa/100, B=N*pb/100;
  const q2={q:tx('q2',{a:A,b:B,N}),steps:[A+' ÷ '+N+' × 100 = '+pa+' %',B+' ÷ '+N+' × 100 = '+pb+' %',pa+' − '+pb+' = '+(pa-pb)],ans:tx('a2',{pa,pb,df:pa-pb})};
  const k3=pick(['pre','ph1','ph2','ph3']);
  const q3={q:tx('q3',{s:tx('d.'+k3)}),steps:[tx('s3a'),tx('s3b')],ans:tx('c.'+k3)};
  const k4=pick(['strep','flu','head','pneu']);
  const q4={q:tx('q4',{s:tx('i.'+k4)}),steps:[tx('s4a'),tx('s4b')],ans:tx('a4.'+k4)};
  const mm=pick([20,30]), hh=pick([1,2,3]), kk=60*hh/mm;
  const q5={q:tx('q5',{m:mm,h:hh}),steps:['60 × '+hh+' ÷ '+mm+' = '+kk,'2^'+kk+' = '+Math.pow(2,kk)],ans:tx('a5',{b:Math.pow(2,kk)})};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const KW=x.KW, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  const md=MK.findIndex(k=>has(q,KW['m'+k])); if(md>=0&&MODES[md]!==x.p.m) setP('m',MODES[md],tx('p.m')+' = '+tx('mode.'+MK[md]));
  const after=n=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
  const pct=nums.filter(n=>!n.kind&&/^(%|percent|por ?ciento|प्रतिशत|శాతం|சதவீ|ಶೇ)/.test(after(n)));
  let gotD=false; pct.forEach(n=>{ n.kind='used'; const w=after(n).split(/\d/)[0].slice(0,40); if(has(w,KW.plac)) setP('pl',n.v); else if(!gotD){ setP('d',n.v); gotD=true; } else setP('pl',n.v); });
  const ppl=nums.find(n=>!n.kind&&has(after(n).slice(0,30),KW.ppl)); if(ppl){ ppl.kind='used'; setP('n',ppl.v); } },
tests:[
  ["en","medicines from plants: willow bark gave us aspirin, trial of 100 people","willow",{"m":"🌿 → 💊","n":100}],
  ["en","Fleming's mould and penicillin: medicines from microbes","mould",{"m":"🌿 → 💊"}],
  ["en","sore throat: antibiotics vs painkillers","throat",{"m":"💊 ≠ 🦠"}],
  ["en","MRSA superbug in a hospital: resistant bacteria and new medicines","superbug",{"m":"🧫 ↑"}],
  ["en","drug testing: preclinical tests then clinical trial phases 1, 2 and 3","phases",{"m":"🧪 1 · 2 · 3"}],
  ["en","double-blind trial for blood pressure: 500 patients per group, 45% better on the drug and 30% on placebo","bp",{"m":"🎭 ⚖️","n":500,"d":45,"pl":30}],
  ["es","ensayo doble ciego para la tensión arterial: 200 pacientes, 60% mejoran con el fármaco y 25% con placebo","bp",{"m":"🎭 ⚖️","n":200,"d":60,"pl":25}],
  ["es","dolor de garganta: antibióticos frente a analgésicos","throat",{"m":"💊 ≠ 🦠"}],
  ["hi","दोहरा अंध परीक्षण: रक्तचाप की दवा और प्लेसिबो","bp",{"m":"🎭 ⚖️"}],
  ["hi","गले में खराश: प्रतिजैविक या दर्द निवारक","throat",{"m":"💊 ≠ 🦠"}],
  ["te","కొత్త ఔషధ పరీక్ష: క్లినికల్ పరీక్ష దశలు 1, 2, 3","phases",{"m":"🧪 1 · 2 · 3"}],
  ["te","విల్లో చెట్టు బెరడు నుంచి ఆస్పిరిన్: మొక్కల నుంచి ఔషధాలు","willow",{"m":"🌿 → 💊"}],
  ["ta","பூஞ்சையிலிருந்து பெனிசிலின்: நுண்ணுயிரிகளிலிருந்து மருந்துகள்","mould",{"m":"🌿 → 💊"}],
  ["ta","இரட்டைக் குருட்டுச் சோதனை: இரத்த அழுத்த மருந்தும் போலி மருந்தும்","bp",{"m":"🎭 ⚖️"}],
  ["kn","ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಎಂಆರ್‌ಎಸ್‌ಎ ಸೂಪರ್‌ಬಗ್: ನಿರೋಧಕ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮತ್ತು ಔಷಧಿಗಳು","superbug",{"m":"🧫 ↑"}],
  ["kn","ದ್ವಿ ಅಂಧ ಪರೀಕ್ಷೆ: ರಕ್ತದೊತ್ತಡದ ಔಷಧಿ ಮತ್ತು ಪ್ಲಸೀಬೊ","bp",{"m":"🎭 ⚖️"}]
],
i18n:{
 en:{
   "sw.ex_willow":"Long ago, people chewed willow bark to ease pain. Its chemical led to aspirin.","sw.ex_mould":"In 1928, a mould in a lab dish killed bacteria. It led to penicillin, the first antibiotic.","sw.ex_throat":"At a clinic, someone with a sore throat asks: antibiotic or painkiller?","sw.ex_superbug":"In a hospital, some bacteria are no longer killed by antibiotics (a \"superbug\").","sw.ex_phases":"A new medicine goes from the lab to the pharmacy in stages.","sw.ex_bp":"Scientists test a new blood-pressure medicine fairly.","sw.m_source":"Many medicines first came from plants and moulds.","sw.m_abx":"<b>Antibiotics</b> kill bacteria; <b>painkillers</b> only ease how you feel. Neither kills viruses.","sw.m_resist":"Bacteria that survive an antibiotic multiply, so the medicine stops working (<b>resistance</b>).","sw.m_phases":"A new medicine is tested on cells and animals first, then on more and more people.","sw.m_trial":"In a <b>double-blind</b> test, neither patients nor doctors know who got the real pill, so nobody's hopes change the result.","sw.placebo":"To test a medicine fairly, one group gets it and another gets a <b>placebo</b> (a dummy pill).","sw.groups":"Each group has {n} people. Medicine: {n} × {d} % = <b>{hd}</b> feel better. Placebo: {n} × {pl} % = <b>{hp}</b> feel better (people often feel better just from taking a pill).","sw.eff":"Real effect: {d} − {pl} = <b>{x} points</b>.","sw.v_none":"The medicine does no better than the dummy pill: it does not work.","sw.v_small":"With fewer than 50 people in each group, we cannot be sure.","sw.v_tiny":"That difference is too small to matter.","sw.v_good":"That is a real effect.","sw.safe":"Only take medicines a doctor or pharmacist gives you, and finish an antibiotic course as told.","sw.try":"Try it: set \"better on the placebo\" equal to \"better on the medicine\" and watch the Δ label turn red.",
  "name":"Medicines & Drug Trials",
  "fsub":"many medicines started in plants and microbes; antibiotics kill bacteria, painkillers only ease symptoms; every new medicine is tested in stages, ending in a double-blind trial against a placebo",
  "idea":"Aspirin comes from a chemical in willow bark, and penicillin from a mould. Antibiotics kill bacteria inside the body, but painkillers only ease the symptoms, and neither kills viruses. Bacteria can become resistant, so new medicines are always needed. A new medicine is tested first on cells, tissues and animals (preclinical), then on people in phases. In a double-blind trial, neither the patients nor the doctors know who gets the medicine and who gets a placebo, so the result is fair. The effect is the difference between the two groups.",
  "p.m":"what to show","p.n":"people in each group","p.d":"better on the medicine","p.pl":"better on the placebo",
  "mode.source":"medicines from plants and microbes","mode.abx":"antibiotics vs painkillers","mode.resist":"antibiotic resistance","mode.phases":"testing a new medicine","mode.trial":"placebo and double-blind trial",
  "ex.willow":"🌳 Willow bark to aspirin (nature)","ex.mould":"🍞 Mould to penicillin (lab, 1928)","ex.throat":"🤒 Sore throat: antibiotic or painkiller? (clinic)","ex.superbug":"🏥 Superbug in a hospital","ex.phases":"🧪 New medicine: from lab to pharmacy","ex.bp":"🎭 Double-blind trial for blood pressure",
  "v.grp":"medicine group + placebo group","v.hd":"better on the medicine","v.hp":"better on the placebo","v.eff":"effect","v.ver":"what it shows","u.pts":"per 100",
  "ver.none":"no better than the placebo","ver.small":"too few people to be sure","ver.tiny":"only a tiny effect","ver.good":"good evidence (if repeated)",
  "trial":"In this trial {n} people took the medicine and {n} took a placebo. {hd} ({d} %) and {hp} ({pl} %) got better, so the medicine helped {diff} more people in every 100.",
  "vt.none":"The medicine did no better than the placebo, so it should not be approved.","vt.small":"With so few people the result could be luck: a bigger trial is needed.","vt.tiny":"The difference is very small: is the benefit worth the side effects?","vt.good":"A clear difference in a large group is good evidence, especially if other scientists repeat it and check it (peer review).",
  "k.source":"Many medicines were first found in nature: aspirin comes from a chemical in willow bark, digitalis (a heart medicine) from foxgloves, and penicillin from a mould. Today chemists make them in factories.",
  "k.abx":"Antibiotics, such as penicillin, kill bacteria or stop them growing inside the body. Painkillers, such as aspirin and paracetamol, only ease symptoms such as pain and fever. Antibiotics do not work on viruses.",
  "k.resist":"When an antibiotic is used, a few bacteria may survive because of a mutation. They multiply into a resistant strain, such as MRSA. Using antibiotics only when needed slows this down.",
  "k.phases":"Preclinical tests use cells, tissues and live animals to check toxicity. Then phase 1: a few healthy volunteers, very low doses, for safety. Phase 2: a small group of patients, to find the best dose. Phase 3: a large double-blind trial.",
  "k.trial":"People are put into groups at random. One group gets the medicine, the other a placebo that looks the same. In a double-blind trial neither the patients nor the doctors know who got which.",
  "q.source":"Ask: why do scientists still search rainforests and soil microbes for new medicines?",
  "q.abx":"Ask: why will a doctor not give antibiotics for a cold or flu?",
  "q.resist":"Ask: how does finishing a course of antibiotics, as prescribed, help?",
  "q.phases":"Ask: why do phase 1 trials start with very low doses in healthy volunteers?",
  "q.trial":"Ask: why would knowing who got the placebo change the results?",
  "x.willow":"People chewed willow bark for pain for thousands of years. In 1897 chemists made a gentler version of its chemical: aspirin.",
  "x.mould":"In 1928 Alexander Fleming saw that bacteria would not grow near a mould on his plate. The mould made penicillin.",
  "x.throat":"Most sore throats are caused by viruses and get better by themselves. A doctor decides if an antibiotic is needed.",
  "x.superbug":"MRSA is a bacterium that many antibiotics no longer kill. Hospitals control it with hand washing and careful antibiotic use.",
  "x.phases":"Out of thousands of chemicals tested, only a few become medicines, and testing takes about 10 years.",
  "x.bp":"Blood pressure medicines are tested on thousands of people before a doctor can prescribe them.",
  "safe":"This is general science, not medical advice. Take medicines only as a doctor or pharmacist tells you.",
  "c.result":"trial result","c.med":"medicine","c.plac":"placebo","c.find":"find","c.extract":"extract","c.test":"test","c.make":"make",
  "c.mould":"mould","c.zone":"no bacteria here","c.willow":"willow bark","c.salicin":"pain-relieving chemical","c.pen":"penicillin","c.asp":"aspirin",
  "c.abx":"antibiotic","c.pain":"painkiller","c.kills":"kills the bacteria","c.eases":"eases the pain only","c.virus":"neither kills viruses","c.course":"use as the doctor says",
  "c.gen":"generation {g}","c.res":"resistant","c.nonres":"not resistant","c.mrsa":"antibiotic kills only the blue ones",
  "c.pre":"preclinical","c.pre2":"cells, tissues, animals","c.ph1":"phase 1","c.ph1b":"healthy volunteers","c.ph2":"phase 2","c.ph2b":"few patients, dose","c.ph3":"phase 3","c.ph3b":"many patients, blind","c.ok":"approved","c.okb":"doctors prescribe","c.funnel":"thousands of chemicals → one medicine",
  "c.blind":"patients and doctors do not know who gets which","c.rand":"groups chosen at random","c.same":"they look the same",
  "c.sum":"{hd} of {n} vs {hp} of {n} better: effect {diff} per 100",
  "q1":"In a double-blind trial, {n} people got the new medicine and {n} got a placebo. {d} % and {pl} % got better. How many in each group got better, and how many more per 100 did the medicine help?",
  "a1":"{hd} and {hp}; {diff} more per 100",
  "q2":"{a} of {N} patients on a medicine got better, and {b} of {N} on a placebo. Find both percentages and the effect.","a2":"{pa} % and {pb} %; effect {df} per 100",
  "q3":"Which stage of testing is this? “{s}”","s3a":"Order: preclinical (cells, tissues, animals) → phase 1 → phase 2 → phase 3.","s3b":"Match who is tested and why.",
  "d.pre":"The chemical is tried on cells, tissues and animals to check that it is not toxic.","d.ph1":"A few healthy volunteers take very low doses to check safety.","d.ph2":"A small group of patients is used to find the best dose.","d.ph3":"Thousands of patients join a double-blind trial against a placebo.",
  "q4":"Antibiotic, painkiller or both? “{s}”","s4a":"Antibiotics kill bacteria; they do not work on viruses.","s4b":"Painkillers ease pain and fever but cure nothing.",
  "i.strep":"a throat infection caused by bacteria, with pain","i.flu":"flu, caused by a virus","i.head":"a headache after a long day","i.pneu":"pneumonia caused by bacteria",
  "a4.strep":"both: an antibiotic for the bacteria, a painkiller for the pain","a4.flu":"no antibiotic (virus); a painkiller can ease the symptoms","a4.head":"a painkiller only","a4.pneu":"an antibiotic (a doctor decides)",
  "q5":"One resistant bacterium divides every {m} minutes. How many are there after {h} hours if nothing stops them?","a5":"{b} bacteria"
 },
 es:{
   "sw.ex_willow":"Hace mucho tiempo, la gente masticaba corteza de sauce para calmar el dolor. Su sustancia llevó a la aspirina.","sw.ex_mould":"En 1928, un moho en una placa de laboratorio mató bacterias. Llevó a la penicilina, el primer antibiótico.","sw.ex_throat":"En una consulta, alguien con dolor de garganta pregunta: ¿antibiótico o analgésico?","sw.ex_superbug":"En un hospital, algunas bacterias ya no mueren con antibióticos (una \"superbacteria\").","sw.ex_phases":"Un medicamento nuevo va del laboratorio a la farmacia por etapas.","sw.ex_bp":"Los científicos prueban de forma justa un medicamento nuevo para la tensión arterial.","sw.m_source":"Muchos medicamentos salieron primero de plantas y mohos.","sw.m_abx":"Los <b>antibióticos</b> matan bacterias; los <b>analgésicos</b> solo alivian cómo te sientes. Ninguno mata virus.","sw.m_resist":"Las bacterias que sobreviven a un antibiótico se multiplican, y el medicamento deja de funcionar (<b>resistencia</b>).","sw.m_phases":"Un medicamento nuevo se prueba primero en células y animales, y luego en cada vez más personas.","sw.m_trial":"En una prueba de <b>doble ciego</b>, ni los pacientes ni los médicos saben quién tomó la pastilla real, así que las esperanzas de nadie cambian el resultado.","sw.placebo":"Para probar un medicamento de forma justa, un grupo lo toma y otro toma un <b>placebo</b> (una pastilla falsa).","sw.groups":"Cada grupo tiene {n} personas. Medicamento: {n} × {d} % = <b>{hd}</b> mejoran. Placebo: {n} × {pl} % = <b>{hp}</b> mejoran (la gente a menudo mejora solo por tomar una pastilla).","sw.eff":"Efecto real: {d} − {pl} = <b>{x} puntos</b>.","sw.v_none":"El medicamento no funciona mejor que la pastilla falsa: no sirve.","sw.v_small":"Con menos de 50 personas en cada grupo, no podemos estar seguros.","sw.v_tiny":"Esa diferencia es demasiado pequeña para importar.","sw.v_good":"Es un efecto real.","sw.safe":"Toma solo los medicamentos que te dé un médico o un farmacéutico, y termina el tratamiento antibiótico como te digan.","sw.try":"Pruébalo: iguala \"mejoran con el placebo\" a \"mejoran con el medicamento\" y mira cómo la etiqueta Δ se pone roja.",
  "name":"Medicamentos y ensayos clínicos",
  "fsub":"muchos medicamentos nacieron en plantas y microbios; los antibióticos matan bacterias y los analgésicos solo alivian síntomas; cada medicamento nuevo se prueba por etapas y termina en un ensayo doble ciego frente a un placebo",
  "idea":"La aspirina viene de una sustancia de la corteza del sauce y la penicilina de un moho. Los antibióticos matan bacterias dentro del cuerpo; los analgésicos solo alivian los síntomas, y ninguno mata virus. Las bacterias pueden volverse resistentes, así que siempre hacen falta medicamentos nuevos. Un medicamento nuevo se prueba primero en células, tejidos y animales (fase preclínica) y luego en personas por fases. En un ensayo doble ciego ni los pacientes ni los médicos saben quién recibe el medicamento y quién el placebo, así el resultado es justo. El efecto es la diferencia entre los dos grupos.",
  "p.m":"qué mostrar","p.n":"personas en cada grupo","p.d":"mejoran con el medicamento","p.pl":"mejoran con el placebo",
  "mode.source":"medicamentos de plantas y microbios","mode.abx":"antibióticos frente a analgésicos","mode.resist":"resistencia a los antibióticos","mode.phases":"cómo se prueba un medicamento","mode.trial":"placebo y ensayo doble ciego",
  "ex.willow":"🌳 Del sauce a la aspirina (naturaleza)","ex.mould":"🍞 Del moho a la penicilina (laboratorio, 1928)","ex.throat":"🤒 Dolor de garganta: ¿antibiótico o analgésico? (consulta)","ex.superbug":"🏥 Superbacteria en un hospital","ex.phases":"🧪 Medicamento nuevo: del laboratorio a la farmacia","ex.bp":"🎭 Ensayo doble ciego para la tensión arterial",
  "v.grp":"grupo medicamento + grupo placebo","v.hd":"mejoran con el medicamento","v.hp":"mejoran con el placebo","v.eff":"efecto","v.ver":"qué muestra","u.pts":"de cada 100",
  "ver.none":"no es mejor que el placebo","ver.small":"muy pocas personas para estar seguros","ver.tiny":"un efecto muy pequeño","ver.good":"buena evidencia (si se repite)",
  "trial":"En este ensayo {n} personas tomaron el medicamento y {n} un placebo. Mejoraron {hd} ({d} %) y {hp} ({pl} %): el medicamento ayudó a {diff} personas más de cada 100.",
  "vt.none":"El medicamento no fue mejor que el placebo, así que no debe aprobarse.","vt.small":"Con tan pocas personas el resultado puede ser suerte: hace falta un ensayo más grande.","vt.tiny":"La diferencia es muy pequeña: ¿compensa frente a los efectos secundarios?","vt.good":"Una diferencia clara en un grupo grande es buena evidencia, sobre todo si otros científicos la repiten y la revisan (revisión por pares).",
  "k.source":"Muchos medicamentos se encontraron en la naturaleza: la aspirina viene de una sustancia del sauce, la digitalina (para el corazón) de la dedalera y la penicilina de un moho. Hoy se fabrican en industrias.",
  "k.abx":"Los antibióticos, como la penicilina, matan las bacterias o frenan su crecimiento dentro del cuerpo. Los analgésicos, como la aspirina y el paracetamol, solo alivian síntomas como el dolor y la fiebre. Los antibióticos no sirven contra los virus.",
  "k.resist":"Al usar un antibiótico, algunas bacterias pueden sobrevivir por una mutación. Se multiplican y forman una cepa resistente, como el SARM. Usar antibióticos solo cuando hacen falta lo frena.",
  "k.phases":"Las pruebas preclínicas usan células, tejidos y animales para ver la toxicidad. Luego la fase 1: pocos voluntarios sanos, dosis muy bajas, para la seguridad. Fase 2: un grupo pequeño de pacientes, para hallar la mejor dosis. Fase 3: un gran ensayo doble ciego.",
  "k.trial":"Las personas se reparten en grupos al azar. Un grupo recibe el medicamento y el otro un placebo idéntico. En un ensayo doble ciego ni los pacientes ni los médicos saben quién recibe qué.",
  "q.source":"Pregunta: ¿por qué los científicos siguen buscando medicamentos en las selvas y en los microbios del suelo?",
  "q.abx":"Pregunta: ¿por qué un médico no receta antibióticos para un resfriado o la gripe?",
  "q.resist":"Pregunta: ¿cómo ayuda terminar el tratamiento de antibióticos tal como se recetó?",
  "q.phases":"Pregunta: ¿por qué la fase 1 empieza con dosis muy bajas en voluntarios sanos?",
  "q.trial":"Pregunta: ¿por qué cambiarían los resultados si se supiera quién toma el placebo?",
  "x.willow":"Durante miles de años se masticaba corteza de sauce para el dolor. En 1897 unos químicos hicieron una versión más suave de su sustancia: la aspirina.",
  "x.mould":"En 1928 Alexander Fleming vio que las bacterias no crecían cerca de un moho de su placa. El moho producía penicilina.",
  "x.throat":"La mayoría de los dolores de garganta se deben a virus y se curan solos. Un médico decide si hace falta un antibiótico.",
  "x.superbug":"El SARM es una bacteria a la que muchos antibióticos ya no matan. Los hospitales la controlan con lavado de manos y un uso cuidadoso de antibióticos.",
  "x.phases":"De miles de sustancias probadas, solo unas pocas llegan a ser medicamentos, y las pruebas duran unos 10 años.",
  "x.bp":"Los medicamentos para la tensión arterial se prueban en miles de personas antes de que un médico pueda recetarlos.",
  "safe":"Esto es ciencia general, no un consejo médico. Toma medicamentos solo como te indique un médico o un farmacéutico.",
  "c.result":"resultado del ensayo","c.med":"medicamento","c.plac":"con placebo","c.find":"hallar","c.extract":"extraer","c.test":"probar","c.make":"fabricar",
  "c.mould":"moho","c.zone":"aquí no hay bacterias","c.willow":"corteza de sauce","c.salicin":"sustancia que alivia el dolor","c.pen":"penicilina","c.asp":"aspirina",
  "c.abx":"antibiótico","c.pain":"analgésico","c.kills":"mata las bacterias","c.eases":"solo alivia el dolor","c.virus":"ninguno mata virus","c.course":"úsalo como diga el médico",
  "c.gen":"generación {g}","c.res":"resistente","c.nonres":"no resistente","c.mrsa":"el antibiótico solo mata las azules",
  "c.pre":"preclínica","c.pre2":"células, tejidos, animales","c.ph1":"fase 1","c.ph1b":"voluntarios sanos","c.ph2":"fase 2","c.ph2b":"pocos pacientes, dosis","c.ph3":"fase 3","c.ph3b":"muchos pacientes, ciego","c.ok":"aprobado","c.okb":"los médicos lo recetan","c.funnel":"miles de sustancias → un medicamento",
  "c.blind":"ni pacientes ni médicos saben quién recibe qué","c.rand":"grupos elegidos al azar","c.same":"se ven iguales",
  "c.sum":"mejoran {hd} de {n} frente a {hp} de {n}: efecto {diff} de cada 100",
  "q1":"En un ensayo doble ciego, {n} personas recibieron el medicamento nuevo y {n} un placebo. Mejoraron el {d} % y el {pl} %. ¿Cuántas mejoraron en cada grupo y a cuántas más de cada 100 ayudó el medicamento?",
  "a1":"{hd} y {hp}; {diff} más de cada 100",
  "q2":"Mejoraron {a} de {N} pacientes con un medicamento y {b} de {N} con placebo. Halla los dos porcentajes y el efecto.","a2":"{pa} % y {pb} %; efecto {df} de cada 100",
  "q3":"¿Qué etapa de las pruebas es esta? «{s}»","s3a":"Orden: preclínica (células, tejidos, animales) → fase 1 → fase 2 → fase 3.","s3b":"Relaciona a quién se prueba y para qué.",
  "d.pre":"La sustancia se prueba en células, tejidos y animales para comprobar que no es tóxica.","d.ph1":"Pocos voluntarios sanos toman dosis muy bajas para comprobar la seguridad.","d.ph2":"Un grupo pequeño de pacientes sirve para hallar la mejor dosis.","d.ph3":"Miles de pacientes participan en un ensayo doble ciego frente a un placebo.",
  "q4":"¿Antibiótico, analgésico o ambos? «{s}»","s4a":"Los antibióticos matan bacterias; no sirven contra los virus.","s4b":"Los analgésicos alivian el dolor y la fiebre, pero no curan.",
  "i.strep":"una infección de garganta por bacterias, con dolor","i.flu":"la gripe, causada por un virus","i.head":"un dolor de cabeza tras un día largo","i.pneu":"una neumonía causada por bacterias",
  "a4.strep":"ambos: un antibiótico para las bacterias y un analgésico para el dolor","a4.flu":"ningún antibiótico (virus); un analgésico puede aliviar los síntomas","a4.head":"solo un analgésico","a4.pneu":"un antibiótico (lo decide un médico)",
  "q5":"Una bacteria resistente se divide cada {m} minutos. ¿Cuántas hay al cabo de {h} horas si nada las frena?","a5":"{b} bacterias"
 },
 hi:{
   "sw.ex_willow":"बहुत पहले लोग दर्द कम करने के लिए विलो पेड़ की छाल चबाते थे। उसके रसायन से एस्पिरिन बनी।","sw.ex_mould":"1928 में प्रयोगशाला की एक तश्तरी में फफूँद ने जीवाणुओं को मार दिया। इससे पेनिसिलिन बनी, पहली एंटीबायोटिक।","sw.ex_throat":"क्लिनिक में गले में दर्द वाला कोई पूछता है: एंटीबायोटिक या दर्दनिवारक?","sw.ex_superbug":"एक अस्पताल में कुछ जीवाणु अब एंटीबायोटिक से नहीं मरते (एक \"सुपरबग\")।","sw.ex_phases":"एक नई दवा प्रयोगशाला से दवा की दुकान तक चरणों में पहुँचती है।","sw.ex_bp":"वैज्ञानिक रक्तचाप की एक नई दवा की निष्पक्ष जाँच करते हैं।","sw.m_source":"कई दवाएँ पहले पौधों और फफूँदों से मिलीं।","sw.m_abx":"<b>एंटीबायोटिक</b> जीवाणुओं को मारती हैं; <b>दर्दनिवारक</b> केवल तकलीफ़ कम करते हैं। कोई भी विषाणु को नहीं मारता।","sw.m_resist":"एंटीबायोटिक से बचे जीवाणु बढ़ते जाते हैं, इसलिए दवा काम करना बंद कर देती है (<b>प्रतिरोध</b>)।","sw.m_phases":"नई दवा पहले कोशिकाओं और जानवरों पर, फिर ज़्यादा से ज़्यादा लोगों पर परखी जाती है।","sw.m_trial":"<b>डबल-ब्लाइंड</b> परीक्षण में न मरीज़ जानते हैं न डॉक्टर कि असली गोली किसे मिली, इसलिए किसी की उम्मीदें परिणाम नहीं बदलतीं।","sw.placebo":"किसी दवा को निष्पक्ष परखने के लिए एक समूह को दवा मिलती है और दूसरे को <b>प्लेसिबो</b> (नकली गोली)।","sw.groups":"हर समूह में {n} लोग हैं। दवा: {n} × {d} % = <b>{hd}</b> बेहतर महसूस करते हैं। प्लेसिबो: {n} × {pl} % = <b>{hp}</b> बेहतर महसूस करते हैं (लोग अक्सर केवल गोली लेने से बेहतर महसूस करते हैं)।","sw.eff":"असली असर: {d} − {pl} = <b>{x} अंक</b>।","sw.v_none":"दवा नकली गोली से बेहतर नहीं: यह काम नहीं करती।","sw.v_small":"हर समूह में 50 से कम लोग हों तो हम पक्का नहीं कह सकते।","sw.v_tiny":"यह अंतर इतना छोटा है कि मायने नहीं रखता।","sw.v_good":"यह असली असर है।","sw.safe":"केवल वही दवाएँ लो जो डॉक्टर या फार्मासिस्ट दें, और एंटीबायोटिक का कोर्स बताए अनुसार पूरा करो।","sw.try":"करके देखो: \"प्लेसिबो से ठीक हुए\" को \"दवा से ठीक हुए\" के बराबर करो और Δ का लेबल लाल होते देखो।",
  "name":"दवाएँ और औषधि परीक्षण",
  "fsub":"कई दवाएँ पौधों और सूक्ष्मजीवों से मिलीं; प्रतिजैविक जीवाणुओं को मारते हैं, दर्द निवारक केवल लक्षण कम करते हैं; हर नई दवा चरणों में परखी जाती है, अंत में प्लेसिबो के साथ दोहरा अंध परीक्षण",
  "idea":"ऐस्पिरिन विलो की छाल के एक रसायन से और पेनिसिलिन एक फफूँद से मिली। प्रतिजैविक शरीर के अंदर जीवाणुओं को मारते हैं, दर्द निवारक केवल लक्षण कम करते हैं, और कोई भी विषाणु को नहीं मारता। जीवाणु प्रतिरोधी बन सकते हैं, इसलिए नई दवाओं की ज़रूरत बनी रहती है। नई दवा पहले कोशिकाओं, ऊतकों और जंतुओं पर (पूर्व-नैदानिक), फिर चरणों में मनुष्यों पर परखी जाती है। दोहरे अंध परीक्षण में न रोगी जानते हैं न डॉक्टर कि किसे दवा मिली और किसे प्लेसिबो, इसलिए परिणाम निष्पक्ष रहता है। प्रभाव दोनों समूहों का अंतर है।",
  "p.m":"क्या दिखाएँ","p.n":"हर समूह में लोग","p.d":"दवा से ठीक हुए","p.pl":"प्लेसिबो से ठीक हुए",
  "mode.source":"पौधों और सूक्ष्मजीवों से दवाएँ","mode.abx":"प्रतिजैविक और दर्द निवारक","mode.resist":"प्रतिजैविक प्रतिरोध","mode.phases":"नई दवा का परीक्षण","mode.trial":"प्लेसिबो और दोहरा अंध परीक्षण",
  "ex.willow":"🌳 विलो की छाल से ऐस्पिरिन (प्रकृति)","ex.mould":"🍞 फफूँद से पेनिसिलिन (प्रयोगशाला, 1928)","ex.throat":"🤒 गले में खराश: प्रतिजैविक या दर्द निवारक? (दवाखाना)","ex.superbug":"🏥 अस्पताल में सुपरबग","ex.phases":"🧪 नई दवा: प्रयोगशाला से दवा की दुकान तक","ex.bp":"🎭 रक्तचाप की दवा का दोहरा अंध परीक्षण",
  "v.grp":"दवा समूह + प्लेसिबो समूह","v.hd":"दवा से ठीक हुए","v.hp":"प्लेसिबो से ठीक हुए","v.eff":"प्रभाव","v.ver":"इससे क्या पता चलता है","u.pts":"प्रति 100",
  "ver.none":"प्लेसिबो से बेहतर नहीं","ver.small":"निश्चित होने के लिए बहुत कम लोग","ver.tiny":"बहुत छोटा प्रभाव","ver.good":"अच्छा प्रमाण (दोहराने पर)",
  "trial":"इस परीक्षण में {n} लोगों ने दवा ली और {n} ने प्लेसिबो। {hd} ({d} %) और {hp} ({pl} %) ठीक हुए, यानी दवा ने हर 100 में {diff} अधिक लोगों की मदद की।",
  "vt.none":"दवा प्लेसिबो से बेहतर नहीं रही, इसलिए इसे स्वीकृति नहीं मिलनी चाहिए।","vt.small":"इतने कम लोगों में परिणाम संयोग हो सकता है: बड़ा परीक्षण चाहिए।","vt.tiny":"अंतर बहुत छोटा है: क्या लाभ दुष्प्रभावों के लायक है?","vt.good":"बड़े समूह में स्पष्ट अंतर अच्छा प्रमाण है, खासकर जब दूसरे वैज्ञानिक इसे दोहराएँ और जाँचें (सहकर्मी समीक्षा)।",
  "k.source":"कई दवाएँ पहले प्रकृति में मिलीं: ऐस्पिरिन विलो की छाल के रसायन से, डिजिटैलिस (हृदय की दवा) फॉक्सग्लव पौधे से, और पेनिसिलिन एक फफूँद से। आज इन्हें कारखानों में बनाया जाता है।",
  "k.abx":"पेनिसिलिन जैसे प्रतिजैविक शरीर के अंदर जीवाणुओं को मारते हैं या उनकी वृद्धि रोकते हैं। ऐस्पिरिन और पैरासिटामोल जैसे दर्द निवारक केवल दर्द और बुखार जैसे लक्षण कम करते हैं। प्रतिजैविक विषाणुओं पर काम नहीं करते।",
  "k.resist":"प्रतिजैविक देने पर कुछ जीवाणु उत्परिवर्तन के कारण बच सकते हैं। वे बढ़कर एक प्रतिरोधी प्रकार बनाते हैं, जैसे एम⁠आर⁠एस⁠ए। प्रतिजैविक केवल ज़रूरत पर लेने से यह धीमा होता है।",
  "k.phases":"पूर्व-नैदानिक परीक्षण में कोशिकाओं, ऊतकों और जीवित जंतुओं पर विषाक्तता जाँची जाती है। फिर चरण 1: कुछ स्वस्थ स्वयंसेवक, बहुत कम मात्रा, सुरक्षा के लिए। चरण 2: रोगियों का छोटा समूह, सबसे अच्छी मात्रा खोजने के लिए। चरण 3: बड़ा दोहरा अंध परीक्षण।",
  "k.trial":"लोगों को यादृच्छिक रूप से समूहों में बाँटा जाता है। एक समूह को दवा, दूसरे को वैसी ही दिखने वाली प्लेसिबो मिलती है। दोहरे अंध परीक्षण में न रोगी जानते हैं न डॉक्टर कि किसे क्या मिला।",
  "q.source":"पूछें: वैज्ञानिक आज भी वर्षावनों और मिट्टी के सूक्ष्मजीवों में नई दवाएँ क्यों खोजते हैं?",
  "q.abx":"पूछें: डॉक्टर सर्दी-ज़ुकाम या फ्लू में प्रतिजैविक क्यों नहीं देते?",
  "q.resist":"पूछें: डॉक्टर के बताए अनुसार प्रतिजैविक का पूरा कोर्स करने से कैसे मदद मिलती है?",
  "q.phases":"पूछें: चरण 1 स्वस्थ स्वयंसेवकों और बहुत कम मात्रा से क्यों शुरू होता है?",
  "q.trial":"पूछें: अगर पता हो कि किसे प्लेसिबो मिली, तो परिणाम क्यों बदल सकते हैं?",
  "x.willow":"हज़ारों वर्षों तक लोग दर्द में विलो की छाल चबाते थे। 1897 में रसायनज्ञों ने उसके रसायन का कोमल रूप बनाया: ऐस्पिरिन।",
  "x.mould":"1928 में अलेक्ज़ेंडर फ्लेमिंग ने देखा कि उनकी प्लेट पर एक फफूँद के पास जीवाणु नहीं उगे। वह फफूँद पेनिसिलिन बनाती थी।",
  "x.throat":"ज़्यादातर गले की खराश विषाणुओं से होती है और अपने-आप ठीक हो जाती है। प्रतिजैविक चाहिए या नहीं, यह डॉक्टर तय करते हैं।",
  "x.superbug":"एम⁠आर⁠एस⁠ए ऐसा जीवाणु है जिसे कई प्रतिजैविक अब नहीं मार पाते। अस्पताल हाथ धोने और प्रतिजैविकों के सावधान उपयोग से इसे रोकते हैं।",
  "x.phases":"परखे गए हज़ारों रसायनों में से कुछ ही दवा बनते हैं, और परीक्षण में लगभग 10 वर्ष लगते हैं।",
  "x.bp":"रक्तचाप की दवाएँ हज़ारों लोगों पर परखी जाती हैं, तभी डॉक्टर उन्हें लिख सकते हैं।",
  "safe":"यह सामान्य विज्ञान है, चिकित्सा सलाह नहीं। दवाएँ केवल डॉक्टर या फार्मासिस्ट के बताए अनुसार लें।",
  "c.result":"परीक्षण का परिणाम","c.med":"दवा","c.plac":"प्लेसिबो","c.find":"खोज","c.extract":"निष्कर्षण","c.test":"परीक्षण","c.make":"निर्माण",
  "c.mould":"फफूँद","c.zone":"यहाँ जीवाणु नहीं","c.willow":"विलो की छाल","c.salicin":"दर्द कम करने वाला रसायन","c.pen":"पेनिसिलिन","c.asp":"ऐस्पिरिन",
  "c.abx":"प्रतिजैविक","c.pain":"दर्द निवारक","c.kills":"जीवाणुओं को मारता है","c.eases":"केवल दर्द कम करता है","c.virus":"कोई भी विषाणु को नहीं मारता","c.course":"डॉक्टर के अनुसार लें",
  "c.gen":"पीढ़ी {g}","c.res":"प्रतिरोधी","c.nonres":"प्रतिरोधी नहीं","c.mrsa":"प्रतिजैविक केवल नीले जीवाणु मारता है",
  "c.pre":"पूर्व-नैदानिक","c.pre2":"कोशिका, ऊतक, जंतु","c.ph1":"चरण 1","c.ph1b":"स्वस्थ स्वयंसेवक","c.ph2":"चरण 2","c.ph2b":"कुछ रोगी, मात्रा","c.ph3":"चरण 3","c.ph3b":"बहुत रोगी, अंध","c.ok":"स्वीकृत","c.okb":"डॉक्टर लिखते हैं","c.funnel":"हज़ारों रसायन → एक दवा",
  "c.blind":"रोगी और डॉक्टर नहीं जानते किसे क्या मिला","c.rand":"समूह यादृच्छिक रूप से चुने","c.same":"दोनों एक जैसी दिखती हैं",
  "c.sum":"{n} में {hd} बनाम {n} में {hp} ठीक: प्रभाव प्रति 100 पर {diff}",
  "q1":"एक दोहरे अंध परीक्षण में {n} लोगों को नई दवा और {n} को प्लेसिबो मिली। {d} % और {pl} % ठीक हुए। हर समूह में कितने ठीक हुए, और दवा ने प्रति 100 कितने अधिक लोगों की मदद की?",
  "a1":"{hd} और {hp}; प्रति 100 पर {diff} अधिक",
  "q2":"दवा लेने वाले {N} रोगियों में से {a} और प्लेसिबो वाले {N} में से {b} ठीक हुए। दोनों प्रतिशत और प्रभाव ज्ञात करें।","a2":"{pa} % और {pb} %; प्रभाव प्रति 100 पर {df}",
  "q3":"यह परीक्षण का कौन-सा चरण है? “{s}”","s3a":"क्रम: पूर्व-नैदानिक (कोशिका, ऊतक, जंतु) → चरण 1 → चरण 2 → चरण 3।","s3b":"देखें कि किस पर और क्यों परीक्षण हो रहा है।",
  "d.pre":"रसायन को कोशिकाओं, ऊतकों और जंतुओं पर आज़माकर देखा जाता है कि वह विषैला तो नहीं।","d.ph1":"कुछ स्वस्थ स्वयंसेवक सुरक्षा जाँचने के लिए बहुत कम मात्रा लेते हैं।","d.ph2":"सबसे अच्छी मात्रा खोजने के लिए रोगियों का छोटा समूह लिया जाता है।","d.ph3":"हज़ारों रोगी प्लेसिबो के साथ दोहरे अंध परीक्षण में भाग लेते हैं।",
  "q4":"प्रतिजैविक, दर्द निवारक या दोनों? “{s}”","s4a":"प्रतिजैविक जीवाणुओं को मारते हैं; विषाणुओं पर काम नहीं करते।","s4b":"दर्द निवारक दर्द और बुखार कम करते हैं, पर रोग ठीक नहीं करते।",
  "i.strep":"जीवाणु से गले का संक्रमण, दर्द के साथ","i.flu":"फ्लू, जो विषाणु से होता है","i.head":"लंबे दिन के बाद सिरदर्द","i.pneu":"जीवाणु से निमोनिया",
  "a4.strep":"दोनों: जीवाणुओं के लिए प्रतिजैविक, दर्द के लिए दर्द निवारक","a4.flu":"प्रतिजैविक नहीं (विषाणु); दर्द निवारक लक्षण कम कर सकता है","a4.head":"केवल दर्द निवारक","a4.pneu":"प्रतिजैविक (डॉक्टर तय करते हैं)",
  "q5":"एक प्रतिरोधी जीवाणु हर {m} मिनट में विभाजित होता है। कोई न रोके तो {h} घंटे बाद कितने होंगे?","a5":"{b} जीवाणु"
 },
 te:{
   "sw.ex_willow":"చాలా కాలం క్రితం, నొప్పి తగ్గడానికి ప్రజలు విల్లో చెట్టు బెరడు నమిలేవారు. దానిలోని రసాయనం ఆస్పిరిన్‌కు దారితీసింది.","sw.ex_mould":"1928 లో ప్రయోగశాల పళ్లెంలోని ఒక బూజు బ్యాక్టీరియాను చంపింది. అది మొదటి యాంటీబయాటిక్ అయిన పెన్సిలిన్‌కు దారితీసింది.","sw.ex_throat":"క్లినిక్‌లో గొంతు నొప్పి ఉన్న ఒకరు అడుగుతారు: యాంటీబయాటిక్ లేక నొప్పి మందు?","sw.ex_superbug":"ఒక ఆసుపత్రిలో కొన్ని బ్యాక్టీరియా ఇక యాంటీబయాటిక్‌లతో చావవు (ఒక \"సూపర్‌బగ్\").","sw.ex_phases":"ఒక కొత్త ఔషధం ప్రయోగశాల నుంచి మందుల దుకాణానికి దశలవారీగా చేరుతుంది.","sw.ex_bp":"శాస్త్రవేత్తలు రక్తపోటుకు ఒక కొత్త ఔషధాన్ని న్యాయంగా పరీక్షిస్తారు.","sw.m_source":"చాలా ఔషధాలు మొదట మొక్కలు, బూజుల నుంచి వచ్చాయి.","sw.m_abx":"<b>యాంటీబయాటిక్‌లు</b> బ్యాక్టీరియాను చంపుతాయి; <b>నొప్పి మందులు</b> బాధను మాత్రమే తగ్గిస్తాయి. ఏదీ వైరస్‌లను చంపదు.","sw.m_resist":"యాంటీబయాటిక్ నుంచి బతికిన బ్యాక్టీరియా పెరుగుతాయి, కాబట్టి ఔషధం పనిచేయడం మానేస్తుంది (<b>నిరోధకత</b>).","sw.m_phases":"కొత్త ఔషధాన్ని మొదట కణాలు, జంతువులపై, తర్వాత మరింత ఎక్కువ మందిపై పరీక్షిస్తారు.","sw.m_trial":"<b>డబుల్-బ్లైండ్</b> పరీక్షలో అసలు మాత్ర ఎవరికి వచ్చిందో రోగులకూ వైద్యులకూ తెలియదు, కాబట్టి ఎవరి ఆశలూ ఫలితాన్ని మార్చవు.","sw.placebo":"ఒక ఔషధాన్ని న్యాయంగా పరీక్షించడానికి ఒక సమూహానికి అది ఇస్తారు, మరో సమూహానికి <b>ప్లాసిబో</b> (నకిలీ మాత్ర).","sw.groups":"ప్రతి సమూహంలో {n} మంది ఉన్నారు. ఔషధం: {n} × {d} % = <b>{hd}</b> మంది మెరుగుపడ్డారు. ప్లాసిబో: {n} × {pl} % = <b>{hp}</b> మంది మెరుగుపడ్డారు (మాత్ర వేసుకోవడం వల్లనే చాలాసార్లు మనుషులు మెరుగ్గా భావిస్తారు).","sw.eff":"నిజమైన ప్రభావం: {d} − {pl} = <b>{x} పాయింట్లు</b>.","sw.v_none":"ఔషధం నకిలీ మాత్ర కంటే మెరుగ్గా లేదు: ఇది పనిచేయదు.","sw.v_small":"ప్రతి సమూహంలో 50 కంటే తక్కువ మంది ఉంటే మనం ఖచ్చితంగా చెప్పలేం.","sw.v_tiny":"ఆ తేడా లెక్కలోకి రానంత చిన్నది.","sw.v_good":"ఇది నిజమైన ప్రభావం.","sw.safe":"వైద్యుడు లేదా ఫార్మసిస్ట్ ఇచ్చిన మందులనే వేసుకో, యాంటీబయాటిక్ కోర్సును చెప్పినట్టే పూర్తి చేయి.","sw.try":"ప్రయత్నించు: \"ప్లాసిబోతో మెరుగుపడినవారు\" ను \"ఔషధంతో మెరుగుపడినవారు\" కు సమానం చేసి, Δ గుర్తు ఎరుపుగా మారడం చూడు.",
  "name":"ఔషధాలు, ఔషధ పరీక్షలు",
  "fsub":"చాలా ఔషధాలు మొక్కలు, సూక్ష్మజీవుల నుంచి వచ్చాయి; యాంటీబయాటిక్‌లు బ్యాక్టీరియాను చంపుతాయి, నొప్పి నివారిణులు లక్షణాలను మాత్రమే తగ్గిస్తాయి; ప్రతి కొత్త ఔషధాన్ని దశలవారీగా పరీక్షిస్తారు, చివరికి ప్లాసిబోతో ద్వంద్వ అంధ పరీక్ష",
  "idea":"ఆస్పిరిన్ విల్లో చెట్టు బెరడులోని ఒక రసాయనం నుంచి, పెనిసిలిన్ ఒక బూజు నుంచి వచ్చాయి. యాంటీబయాటిక్‌లు శరీరంలోని బ్యాక్టీరియాను చంపుతాయి; నొప్పి నివారిణులు లక్షణాలను మాత్రమే తగ్గిస్తాయి; ఏదీ వైరస్‌ను చంపదు. బ్యాక్టీరియా నిరోధకత పొందగలదు, అందుకే కొత్త ఔషధాలు ఎప్పుడూ అవసరం. కొత్త ఔషధాన్ని మొదట కణాలు, కణజాలాలు, జంతువులపై (క్లినికల్ పూర్వ దశ), తర్వాత మనుషులపై దశలుగా పరీక్షిస్తారు. ద్వంద్వ అంధ పరీక్షలో ఎవరికి ఔషధం, ఎవరికి ప్లాసిబో అందిందో రోగులకూ వైద్యులకూ తెలియదు, అందుకే ఫలితం నిష్పాక్షికం. ప్రభావం అంటే రెండు సమూహాల మధ్య తేడా.",
  "p.m":"ఏమి చూపాలి","p.n":"ఒక్కో సమూహంలో వ్యక్తులు","p.d":"ఔషధంతో మెరుగుపడినవారు","p.pl":"ప్లాసిబోతో మెరుగుపడినవారు",
  "mode.source":"మొక్కలు, సూక్ష్మజీవుల నుంచి ఔషధాలు","mode.abx":"యాంటీబయాటిక్‌లు, నొప్పి నివారిణులు","mode.resist":"యాంటీబయాటిక్ నిరోధకత","mode.phases":"కొత్త ఔషధ పరీక్ష","mode.trial":"ప్లాసిబో, ద్వంద్వ అంధ పరీక్ష",
  "ex.willow":"🌳 విల్లో బెరడు నుంచి ఆస్పిరిన్ (ప్రకృతి)","ex.mould":"🍞 బూజు నుంచి పెనిసిలిన్ (ప్రయోగశాల, 1928)","ex.throat":"🤒 గొంతు నొప్పి: యాంటీబయాటిక్ లేదా నొప్పి నివారిణి? (క్లినిక్)","ex.superbug":"🏥 ఆసుపత్రిలో సూపర్‌బగ్","ex.phases":"🧪 కొత్త ఔషధం: ప్రయోగశాల నుంచి మందుల దుకాణం వరకు","ex.bp":"🎭 రక్తపోటు ఔషధానికి ద్వంద్వ అంధ పరీక్ష",
  "v.grp":"ఔషధ సమూహం + ప్లాసిబో సమూహం","v.hd":"ఔషధంతో మెరుగుపడినవారు","v.hp":"ప్లాసిబోతో మెరుగుపడినవారు","v.eff":"ప్రభావం","v.ver":"ఇది ఏమి చూపుతుంది","u.pts":"ప్రతి 100 కి",
  "ver.none":"ప్లాసిబో కంటే మెరుగు కాదు","ver.small":"నిశ్చయంగా చెప్పడానికి చాలా తక్కువ మంది","ver.tiny":"చాలా చిన్న ప్రభావం","ver.good":"మంచి ఆధారం (మళ్లీ చేస్తే)",
  "trial":"ఈ పరీక్షలో {n} మంది ఔషధం, {n} మంది ప్లాసిబో తీసుకున్నారు. {hd} ({d} %), {hp} ({pl} %) మెరుగుపడ్డారు; అంటే ఔషధం ప్రతి 100 మందిలో {diff} మందికి అదనంగా సహాయపడింది.",
  "vt.none":"ఔషధం ప్లాసిబో కంటే మెరుగ్గా లేదు, కాబట్టి ఆమోదించకూడదు.","vt.small":"ఇంత తక్కువ మందిలో ఫలితం యాదృచ్ఛికం కావచ్చు: పెద్ద పరీక్ష కావాలి.","vt.tiny":"తేడా చాలా చిన్నది: దుష్ప్రభావాలతో పోలిస్తే లాభం విలువైనదా?","vt.good":"పెద్ద సమూహంలో స్పష్టమైన తేడా మంచి ఆధారం, ముఖ్యంగా ఇతర శాస్త్రవేత్తలు మళ్లీ చేసి తనిఖీ చేస్తే (సహచర సమీక్ష).",
  "k.source":"చాలా ఔషధాలు మొదట ప్రకృతిలో దొరికాయి: ఆస్పిరిన్ విల్లో బెరడు రసాయనం నుంచి, డిజిటాలిస్ (గుండె ఔషధం) ఫాక్స్‌గ్లోవ్ మొక్క నుంచి, పెనిసిలిన్ బూజు నుంచి. నేడు వీటిని కర్మాగారాల్లో తయారు చేస్తారు.",
  "k.abx":"పెనిసిలిన్ వంటి యాంటీబయాటిక్‌లు శరీరంలోని బ్యాక్టీరియాను చంపుతాయి లేదా పెరగకుండా ఆపుతాయి. ఆస్పిరిన్, పారాసిటమాల్ వంటి నొప్పి నివారిణులు నొప్పి, జ్వరం వంటి లక్షణాలను మాత్రమే తగ్గిస్తాయి. యాంటీబయాటిక్‌లు వైరస్‌లపై పనిచేయవు.",
  "k.resist":"యాంటీబయాటిక్ వాడినప్పుడు ఉత్పరివర్తనం వల్ల కొన్ని బ్యాక్టీరియా బతకవచ్చు. అవి పెరిగి ఎం⁠ఆర్⁠ఎస్⁠ఏ వంటి నిరోధక రకంగా మారతాయి. అవసరమైనప్పుడే యాంటీబయాటిక్‌లు వాడితే ఇది నెమ్మదిస్తుంది.",
  "k.phases":"క్లినికల్ పూర్వ పరీక్షల్లో కణాలు, కణజాలాలు, జీవ జంతువులపై విషప్రభావం చూస్తారు. తర్వాత దశ 1: కొద్దిమంది ఆరోగ్యవంతమైన స్వచ్ఛంద సేవకులు, చాలా తక్కువ మోతాదు, భద్రత కోసం. దశ 2: చిన్న రోగుల సమూహం, ఉత్తమ మోతాదు కోసం. దశ 3: పెద్ద ద్వంద్వ అంధ పరీక్ష.",
  "k.trial":"వ్యక్తులను యాదృచ్ఛికంగా సమూహాలుగా విభజిస్తారు. ఒక సమూహానికి ఔషధం, మరొకదానికి అలాగే కనిపించే ప్లాసిబో ఇస్తారు. ద్వంద్వ అంధ పరీక్షలో ఎవరికి ఏది అందిందో రోగులకూ వైద్యులకూ తెలియదు.",
  "q.source":"అడగండి: శాస్త్రవేత్తలు ఇప్పటికీ వర్షారణ్యాల్లో, మట్టి సూక్ష్మజీవుల్లో కొత్త ఔషధాల కోసం ఎందుకు వెతుకుతారు?",
  "q.abx":"అడగండి: జలుబు లేదా ఫ్లూకి వైద్యుడు యాంటీబయాటిక్ ఎందుకు ఇవ్వరు?",
  "q.resist":"అడగండి: వైద్యుడు చెప్పినట్లు యాంటీబయాటిక్ కోర్సు పూర్తి చేయడం ఎలా సహాయపడుతుంది?",
  "q.phases":"అడగండి: దశ 1 ఆరోగ్యవంతులపై చాలా తక్కువ మోతాదుతో ఎందుకు మొదలవుతుంది?",
  "q.trial":"అడగండి: ఎవరికి ప్లాసిబో అందిందో తెలిస్తే ఫలితాలు ఎందుకు మారవచ్చు?",
  "x.willow":"వేల ఏళ్లుగా ప్రజలు నొప్పికి విల్లో బెరడు నమిలేవారు. 1897లో రసాయన శాస్త్రవేత్తలు దాని రసాయనం యొక్క మృదువైన రూపం తయారు చేశారు: ఆస్పిరిన్.",
  "x.mould":"1928లో అలెగ్జాండర్ ఫ్లెమింగ్ తన పళ్లెంలో ఒక బూజు దగ్గర బ్యాక్టీరియా పెరగకపోవడం చూశారు. ఆ బూజు పెనిసిలిన్ తయారు చేసింది.",
  "x.throat":"చాలా గొంతు నొప్పులు వైరస్‌ల వల్ల వచ్చి వాటంతట అవే తగ్గుతాయి. యాంటీబయాటిక్ అవసరమా అని వైద్యుడే నిర్ణయిస్తారు.",
  "x.superbug":"ఎం⁠ఆర్⁠ఎస్⁠ఏ అనేది చాలా యాంటీబయాటిక్‌లు ఇక చంపలేని బ్యాక్టీరియం. ఆసుపత్రులు చేతులు కడగడం, జాగ్రత్తగా యాంటీబయాటిక్ వాడకంతో దాన్ని అదుపు చేస్తాయి.",
  "x.phases":"పరీక్షించిన వేల రసాయనాల్లో కొన్ని మాత్రమే ఔషధాలు అవుతాయి; పరీక్షలకు సుమారు 10 ఏళ్లు పడుతుంది.",
  "x.bp":"రక్తపోటు ఔషధాలను వైద్యులు రాయడానికి ముందు వేల మందిపై పరీక్షిస్తారు.",
  "safe":"ఇది సాధారణ విజ్ఞానం, వైద్య సలహా కాదు. వైద్యుడు లేదా ఫార్మసిస్ట్ చెప్పినట్లే ఔషధాలు వాడండి.",
  "c.result":"పరీక్ష ఫలితం","c.med":"ఔషధం","c.plac":"ప్లాసిబో","c.find":"కనుగొను","c.extract":"సంగ్రహించు","c.test":"పరీక్షించు","c.make":"తయారీ",
  "c.mould":"బూజు","c.zone":"ఇక్కడ బ్యాక్టీరియా లేదు","c.willow":"విల్లో బెరడు","c.salicin":"నొప్పి తగ్గించే రసాయనం","c.pen":"పెనిసిలిన్","c.asp":"ఆస్పిరిన్",
  "c.abx":"యాంటీబయాటిక్","c.pain":"నొప్పి నివారిణి","c.kills":"బ్యాక్టీరియాను చంపుతుంది","c.eases":"నొప్పిని మాత్రమే తగ్గిస్తుంది","c.virus":"ఏదీ వైరస్‌ను చంపదు","c.course":"వైద్యుడు చెప్పినట్లు వాడండి",
  "c.gen":"తరం {g}","c.res":"నిరోధక","c.nonres":"నిరోధకం కానివి","c.mrsa":"యాంటీబయాటిక్ నీలి వాటినే చంపుతుంది",
  "c.pre":"క్లినికల్ పూర్వ","c.pre2":"కణాలు, కణజాలాలు, జంతువులు","c.ph1":"దశ 1","c.ph1b":"ఆరోగ్యవంతులు","c.ph2":"దశ 2","c.ph2b":"కొద్ది రోగులు, మోతాదు","c.ph3":"దశ 3","c.ph3b":"చాలా మంది రోగులు, అంధ","c.ok":"ఆమోదం","c.okb":"వైద్యులు రాస్తారు","c.funnel":"వేల రసాయనాలు → ఒక ఔషధం",
  "c.blind":"ఎవరికి ఏది అందిందో రోగులకూ వైద్యులకూ తెలియదు","c.rand":"సమూహాలు యాదృచ్ఛికంగా","c.same":"రెండూ ఒకేలా కనిపిస్తాయి",
  "c.sum":"{n} లో {hd} vs {n} లో {hp} మెరుగు: ప్రభావం 100 కి {diff}",
  "q1":"ఒక ద్వంద్వ అంధ పరీక్షలో {n} మందికి కొత్త ఔషధం, {n} మందికి ప్లాసిబో ఇచ్చారు. {d} %, {pl} % మెరుగుపడ్డారు. ఒక్కో సమూహంలో ఎంతమంది మెరుగుపడ్డారు? ఔషధం 100 కి ఎంతమందికి అదనంగా సహాయపడింది?",
  "a1":"{hd}, {hp}; 100 కి {diff} మంది అదనం",
  "q2":"ఔషధం తీసుకున్న {N} మంది రోగుల్లో {a}, ప్లాసిబో తీసుకున్న {N} మందిలో {b} మెరుగుపడ్డారు. రెండు శాతాలు, ప్రభావం కనుగొనండి.","a2":"{pa} %, {pb} %; ప్రభావం 100 కి {df}",
  "q3":"ఇది పరీక్షలో ఏ దశ? “{s}”","s3a":"క్రమం: క్లినికల్ పూర్వ (కణాలు, కణజాలాలు, జంతువులు) → దశ 1 → దశ 2 → దశ 3.","s3b":"ఎవరిపై, ఎందుకు పరీక్షిస్తున్నారో సరిపోల్చండి.",
  "d.pre":"రసాయనం విషపూరితం కాదని చూడటానికి కణాలు, కణజాలాలు, జంతువులపై ప్రయత్నిస్తారు.","d.ph1":"భద్రత చూడటానికి కొద్దిమంది ఆరోగ్యవంతమైన స్వచ్ఛంద సేవకులు చాలా తక్కువ మోతాదు తీసుకుంటారు.","d.ph2":"ఉత్తమ మోతాదు కనుగొనడానికి చిన్న రోగుల సమూహాన్ని వాడతారు.","d.ph3":"వేల మంది రోగులు ప్లాసిబోతో ద్వంద్వ అంధ పరీక్షలో పాల్గొంటారు.",
  "q4":"యాంటీబయాటిక్, నొప్పి నివారిణి లేదా రెండూ? “{s}”","s4a":"యాంటీబయాటిక్‌లు బ్యాక్టీరియాను చంపుతాయి; వైరస్‌లపై పనిచేయవు.","s4b":"నొప్పి నివారిణులు నొప్పి, జ్వరం తగ్గిస్తాయి కానీ వ్యాధిని నయం చేయవు.",
  "i.strep":"బ్యాక్టీరియా వల్ల గొంతు సంక్రమణ, నొప్పితో","i.flu":"వైరస్ వల్ల వచ్చే ఫ్లూ","i.head":"పొడవైన రోజు తర్వాత తలనొప్పి","i.pneu":"బ్యాక్టీరియా వల్ల న్యుమోనియా",
  "a4.strep":"రెండూ: బ్యాక్టీరియాకు యాంటీబయాటిక్, నొప్పికి నొప్పి నివారిణి","a4.flu":"యాంటీబయాటిక్ వద్దు (వైరస్); నొప్పి నివారిణి లక్షణాలను తగ్గించగలదు","a4.head":"నొప్పి నివారిణి మాత్రమే","a4.pneu":"యాంటీబయాటిక్ (వైద్యుడు నిర్ణయిస్తారు)",
  "q5":"ఒక నిరోధక బ్యాక్టీరియం ప్రతి {m} నిమిషాలకు విభజన చెందుతుంది. ఏదీ ఆపకపోతే {h} గంటల తర్వాత ఎన్ని ఉంటాయి?","a5":"{b} బ్యాక్టీరియా"
 },
 ta:{
   "sw.ex_willow":"நெடுங்காலத்துக்கு முன், வலி குறைய மக்கள் வில்லோ மரப்பட்டையை மென்றனர். அதன் வேதிப்பொருள் ஆஸ்பிரினுக்கு வழிவகுத்தது.","sw.ex_mould":"1928 இல் ஆய்வகத் தட்டில் இருந்த ஒரு பூஞ்சை பாக்டீரியாவைக் கொன்றது. அது முதல் நுண்ணுயிர்க்கொல்லியான பெனிசிலினுக்கு வழிவகுத்தது.","sw.ex_throat":"மருத்துவமனையில் தொண்டை வலி உள்ள ஒருவர் கேட்கிறார்: நுண்ணுயிர்க்கொல்லியா வலி நிவாரணியா?","sw.ex_superbug":"ஒரு மருத்துவமனையில் சில பாக்டீரியாக்கள் இனி நுண்ணுயிர்க்கொல்லிகளால் சாவதில்லை (ஒரு \"சூப்பர்பக்\").","sw.ex_phases":"ஒரு புதிய மருந்து ஆய்வகத்திலிருந்து மருந்தகத்துக்குப் படிப்படியாகச் செல்கிறது.","sw.ex_bp":"அறிவியலாளர்கள் இரத்த அழுத்தத்துக்கான புதிய மருந்தை நியாயமாகச் சோதிக்கிறார்கள்.","sw.m_source":"பல மருந்துகள் முதலில் தாவரங்களிலிருந்தும் பூஞ்சைகளிலிருந்தும் வந்தன.","sw.m_abx":"<b>நுண்ணுயிர்க்கொல்லிகள்</b> பாக்டீரியாவைக் கொல்கின்றன; <b>வலி நிவாரணிகள்</b> உணர்வை மட்டுமே தணிக்கின்றன. இரண்டும் வைரஸ்களைக் கொல்வதில்லை.","sw.m_resist":"நுண்ணுயிர்க்கொல்லியிலிருந்து தப்பிய பாக்டீரியாக்கள் பெருகுகின்றன, எனவே மருந்து வேலை செய்வது நின்றுவிடுகிறது (<b>எதிர்ப்புத்திறன்</b>).","sw.m_phases":"புதிய மருந்து முதலில் செல்களிலும் விலங்குகளிலும், பிறகு மேலும் மேலும் மக்களிடமும் சோதிக்கப்படுகிறது.","sw.m_trial":"<b>இருமுனை மறைவு</b> சோதனையில் உண்மையான மாத்திரை யாருக்குக் கிடைத்தது என்று நோயாளிகளுக்கும் மருத்துவர்களுக்கும் தெரியாது, எனவே யாருடைய நம்பிக்கையும் முடிவை மாற்றாது.","sw.placebo":"ஒரு மருந்தை நியாயமாகச் சோதிக்க, ஒரு குழுவுக்கு அது கொடுக்கப்படுகிறது, மற்றொரு குழுவுக்கு <b>போலி மருந்து</b> (போலி மாத்திரை).","sw.groups":"ஒவ்வொரு குழுவிலும் {n} பேர் உள்ளனர். மருந்து: {n} × {d} % = <b>{hd}</b> பேர் குணமடைகிறார்கள். போலி மருந்து: {n} × {pl} % = <b>{hp}</b> பேர் குணமடைகிறார்கள் (மாத்திரை எடுத்ததாலேயே மக்கள் அடிக்கடி நலமாக உணர்கிறார்கள்).","sw.eff":"உண்மையான விளைவு: {d} − {pl} = <b>{x} புள்ளிகள்</b>.","sw.v_none":"மருந்து போலி மாத்திரையை விடச் சிறப்பாக இல்லை: அது வேலை செய்யாது.","sw.v_small":"ஒவ்வொரு குழுவிலும் 50 பேருக்குக் குறைவாக இருந்தால் நாம் உறுதியாகச் சொல்ல முடியாது.","sw.v_tiny":"அந்த வேறுபாடு பொருட்படுத்த முடியாத அளவு சிறியது.","sw.v_good":"இது உண்மையான விளைவு.","sw.safe":"மருத்துவர் அல்லது மருந்தாளுநர் தரும் மருந்துகளை மட்டுமே எடு, நுண்ணுயிர்க்கொல்லிப் படிப்பைச் சொன்னபடி முடி.","sw.try":"செய்து பார்: \"போலி மருந்தால் குணமானோர்\" ஐ \"மருந்தால் குணமானோர்\" க்குச் சமமாக்கி, Δ குறி சிவப்பாவதைப் பார்.",
  "name":"மருந்துகளும் மருந்துச் சோதனைகளும்",
  "fsub":"பல மருந்துகள் தாவரங்களிலும் நுண்ணுயிரிகளிலும் தொடங்கின; நுண்ணுயிர் எதிர்ப்பிகள் பாக்டீரியாவைக் கொல்கின்றன, வலி நிவாரணிகள் அறிகுறிகளை மட்டும் குறைக்கின்றன; ஒவ்வொரு புதிய மருந்தும் படிப்படியாகச் சோதிக்கப்பட்டு, இறுதியில் போலி மருந்துடன் இரட்டைக் குருட்டுச் சோதனை",
  "idea":"ஆஸ்பிரின் வில்லோ மரப்பட்டையிலுள்ள ஒரு வேதிப்பொருளிலிருந்தும், பெனிசிலின் ஒரு பூஞ்சையிலிருந்தும் வந்தன. நுண்ணுயிர் எதிர்ப்பிகள் உடலுக்குள் பாக்டீரியாவைக் கொல்கின்றன; வலி நிவாரணிகள் அறிகுறிகளை மட்டும் குறைக்கின்றன; இரண்டுமே வைரஸைக் கொல்லாது. பாக்டீரியா எதிர்ப்புத் திறன் பெறலாம், எனவே புதிய மருந்துகள் எப்போதும் தேவை. புதிய மருந்து முதலில் செல்கள், திசுக்கள், விலங்குகளில் (மருத்துவத்துக்கு முந்தைய நிலை), பிறகு மனிதர்களில் கட்டங்களாகச் சோதிக்கப்படுகிறது. இரட்டைக் குருட்டுச் சோதனையில் யாருக்கு மருந்து, யாருக்குப் போலி மருந்து என்பது நோயாளிகளுக்கும் மருத்துவர்களுக்கும் தெரியாது; எனவே முடிவு நியாயமானது. விளைவு என்பது இரு குழுக்களுக்கு இடையிலான வேறுபாடு.",
  "p.m":"எதைக் காட்ட","p.n":"ஒவ்வொரு குழுவிலும் நபர்கள்","p.d":"மருந்தால் குணமானோர்","p.pl":"போலி மருந்தால் குணமானோர்",
  "mode.source":"தாவரங்கள், நுண்ணுயிரிகளிலிருந்து மருந்துகள்","mode.abx":"நுண்ணுயிர் எதிர்ப்பிகளும் வலி நிவாரணிகளும்","mode.resist":"நுண்ணுயிர் எதிர்ப்பி எதிர்ப்புத் திறன்","mode.phases":"புதிய மருந்தைச் சோதித்தல்","mode.trial":"போலி மருந்தும் இரட்டைக் குருட்டுச் சோதனையும்",
  "ex.willow":"🌳 வில்லோ பட்டையிலிருந்து ஆஸ்பிரின் (இயற்கை)","ex.mould":"🍞 பூஞ்சையிலிருந்து பெனிசிலின் (ஆய்வகம், 1928)","ex.throat":"🤒 தொண்டை வலி: நுண்ணுயிர் எதிர்ப்பியா, வலி நிவாரணியா? (மருத்துவமனை)","ex.superbug":"🏥 மருத்துவமனையில் மீநுண்ணுயிரி","ex.phases":"🧪 புதிய மருந்து: ஆய்வகத்திலிருந்து மருந்தகம் வரை","ex.bp":"🎭 இரத்த அழுத்த மருந்துக்கு இரட்டைக் குருட்டுச் சோதனை",
  "v.grp":"மருந்துக் குழு + போலி மருந்துக் குழு","v.hd":"மருந்தால் குணமானோர்","v.hp":"போலி மருந்தால் குணமானோர்","v.eff":"விளைவு","v.ver":"இது காட்டுவது","u.pts":"100 க்கு",
  "ver.none":"போலி மருந்தை விடச் சிறந்தது அல்ல","ver.small":"உறுதியாகச் சொல்ல மிகக் குறைந்த நபர்கள்","ver.tiny":"மிகச் சிறிய விளைவு","ver.good":"நல்ல சான்று (மீண்டும் செய்தால்)",
  "trial":"இந்தச் சோதனையில் {n} பேர் மருந்தும் {n} பேர் போலி மருந்தும் எடுத்தனர். {hd} ({d} %), {hp} ({pl} %) குணமடைந்தனர்; அதாவது மருந்து ஒவ்வொரு 100 பேரில் {diff} பேருக்குக் கூடுதலாக உதவியது.",
  "vt.none":"மருந்து போலி மருந்தை விடச் சிறப்பாக இல்லை; எனவே அனுமதிக்கக் கூடாது.","vt.small":"இவ்வளவு குறைந்த நபர்களில் முடிவு தற்செயலாக இருக்கலாம்: பெரிய சோதனை தேவை.","vt.tiny":"வேறுபாடு மிகச் சிறியது: பக்க விளைவுகளோடு ஒப்பிட்டால் பயன் மதிப்புள்ளதா?","vt.good":"பெரிய குழுவில் தெளிவான வேறுபாடு நல்ல சான்று; குறிப்பாக மற்ற அறிவியலாளர்கள் மீண்டும் செய்து சரிபார்த்தால் (சக மதிப்பாய்வு).",
  "k.source":"பல மருந்துகள் முதலில் இயற்கையில் கிடைத்தன: ஆஸ்பிரின் வில்லோ பட்டையின் வேதிப்பொருளிலிருந்து, டிஜிட்டாலிஸ் (இதய மருந்து) ஃபாக்ஸ்க்ளோவ் செடியிலிருந்து, பெனிசிலின் பூஞ்சையிலிருந்து. இன்று இவை தொழிற்சாலைகளில் தயாரிக்கப்படுகின்றன.",
  "k.abx":"பெனிசிலின் போன்ற நுண்ணுயிர் எதிர்ப்பிகள் உடலுக்குள் பாக்டீரியாவைக் கொல்கின்றன அல்லது வளர்ச்சியைத் தடுக்கின்றன. ஆஸ்பிரின், பாராசிட்டமால் போன்ற வலி நிவாரணிகள் வலி, காய்ச்சல் போன்ற அறிகுறிகளை மட்டும் குறைக்கின்றன. நுண்ணுயிர் எதிர்ப்பிகள் வைரஸ்களில் வேலை செய்யாது.",
  "k.resist":"நுண்ணுயிர் எதிர்ப்பி கொடுக்கும்போது சடுதிமாற்றத்தால் சில பாக்டீரியா பிழைக்கலாம். அவை பெருகி எம்⁠ஆர்⁠எஸ்⁠ஏ போன்ற எதிர்ப்புத் திறன் வகையாகின்றன. தேவையான போது மட்டும் பயன்படுத்தினால் இது மெதுவாகும்.",
  "k.phases":"மருத்துவத்துக்கு முந்தைய சோதனைகளில் செல்கள், திசுக்கள், உயிருள்ள விலங்குகளில் நச்சுத்தன்மை பார்க்கப்படுகிறது. பிறகு கட்டம் 1: சில ஆரோக்கியமான தன்னார்வலர்கள், மிகக் குறைந்த அளவு, பாதுகாப்புக்காக. கட்டம் 2: சிறிய நோயாளர் குழு, சிறந்த அளவைக் கண்டறிய. கட்டம் 3: பெரிய இரட்டைக் குருட்டுச் சோதனை.",
  "k.trial":"நபர்கள் சீரற்ற முறையில் குழுக்களாகப் பிரிக்கப்படுகிறார்கள். ஒரு குழுவுக்கு மருந்து, மற்றொன்றுக்கு அதே போலத் தோன்றும் போலி மருந்து. இரட்டைக் குருட்டுச் சோதனையில் யாருக்கு எது கிடைத்தது என்பது நோயாளிகளுக்கும் மருத்துவர்களுக்கும் தெரியாது.",
  "q.source":"கேளுங்கள்: அறிவியலாளர்கள் இன்றும் மழைக்காடுகளிலும் மண் நுண்ணுயிரிகளிலும் புதிய மருந்துகளை ஏன் தேடுகிறார்கள்?",
  "q.abx":"கேளுங்கள்: சளி அல்லது ஃப்ளூவுக்கு மருத்துவர் ஏன் நுண்ணுயிர் எதிர்ப்பி தருவதில்லை?",
  "q.resist":"கேளுங்கள்: மருத்துவர் சொன்னபடி நுண்ணுயிர் எதிர்ப்பியை முழுமையாக எடுப்பது எப்படி உதவுகிறது?",
  "q.phases":"கேளுங்கள்: கட்டம் 1 ஏன் ஆரோக்கியமான தன்னார்வலர்களில் மிகக் குறைந்த அளவுடன் தொடங்குகிறது?",
  "q.trial":"கேளுங்கள்: யாருக்குப் போலி மருந்து கிடைத்தது என்று தெரிந்தால் முடிவுகள் ஏன் மாறக்கூடும்?",
  "x.willow":"ஆயிரக்கணக்கான ஆண்டுகள் மக்கள் வலிக்கு வில்லோ பட்டையை மென்றனர். 1897 இல் வேதியியலாளர்கள் அதன் வேதிப்பொருளின் மென்மையான வடிவத்தை உருவாக்கினர்: ஆஸ்பிரின்.",
  "x.mould":"1928 இல் அலெக்சாண்டர் ஃபிளெமிங் தன் தட்டில் ஒரு பூஞ்சை அருகே பாக்டீரியா வளரவில்லை என்பதைக் கண்டார். அந்தப் பூஞ்சை பெனிசிலினை உருவாக்கியது.",
  "x.throat":"பெரும்பாலான தொண்டை வலிகள் வைரஸால் வந்து தாமாகவே குணமாகின்றன. நுண்ணுயிர் எதிர்ப்பி தேவையா என்பதை மருத்துவரே முடிவு செய்வார்.",
  "x.superbug":"எம்⁠ஆர்⁠எஸ்⁠ஏ என்பது பல நுண்ணுயிர் எதிர்ப்பிகளால் இனி கொல்ல முடியாத பாக்டீரியம். மருத்துவமனைகள் கை கழுவுதல், கவனமான நுண்ணுயிர் எதிர்ப்பிப் பயன்பாட்டால் இதைக் கட்டுப்படுத்துகின்றன.",
  "x.phases":"சோதிக்கப்படும் ஆயிரக்கணக்கான வேதிப்பொருள்களில் சிலவே மருந்துகளாகின்றன; சோதனைக்குச் சுமார் 10 ஆண்டுகள் ஆகின்றன.",
  "x.bp":"இரத்த அழுத்த மருந்துகளை மருத்துவர் எழுதும் முன் ஆயிரக்கணக்கான நபர்களில் சோதிக்கிறார்கள்.",
  "safe":"இது பொது அறிவியல், மருத்துவ ஆலோசனை அல்ல. மருத்துவர் அல்லது மருந்தாளுநர் சொன்னபடி மட்டுமே மருந்துகளை எடுங்கள்.",
  "c.result":"சோதனை முடிவு","c.med":"மருந்து","c.plac":"போலி மருந்து","c.find":"கண்டறி","c.extract":"பிரித்தெடு","c.test":"சோதி","c.make":"தயாரி",
  "c.mould":"பூஞ்சை","c.zone":"இங்கே பாக்டீரியா இல்லை","c.willow":"வில்லோ பட்டை","c.salicin":"வலி குறைக்கும் வேதிப்பொருள்","c.pen":"பெனிசிலின்","c.asp":"ஆஸ்பிரின்",
  "c.abx":"நுண்ணுயிர் எதிர்ப்பி","c.pain":"வலி நிவாரணி","c.kills":"பாக்டீரியாவைக் கொல்கிறது","c.eases":"வலியை மட்டும் குறைக்கிறது","c.virus":"இரண்டும் வைரஸைக் கொல்லாது","c.course":"மருத்துவர் சொன்னபடி பயன்படுத்துக",
  "c.gen":"தலைமுறை {g}","c.res":"எதிர்ப்புத் திறன் உள்ளவை","c.nonres":"எதிர்ப்புத் திறன் இல்லாதவை","c.mrsa":"மருந்து நீலங்களை மட்டும் கொல்கிறது",
  "c.pre":"மருத்துவத்துக்கு முந்தைய","c.pre2":"செல், திசு, விலங்கு","c.ph1":"கட்டம் 1","c.ph1b":"ஆரோக்கியமானோர்","c.ph2":"கட்டம் 2","c.ph2b":"சில நோயாளிகள், அளவு","c.ph3":"கட்டம் 3","c.ph3b":"பல நோயாளிகள், குருட்டு","c.ok":"அனுமதி","c.okb":"மருத்துவர் எழுதுவார்","c.funnel":"ஆயிரக்கணக்கான வேதிப்பொருள்கள் → ஒரு மருந்து",
  "c.blind":"யாருக்கு எது என்று நோயாளிக்கும் மருத்துவருக்கும் தெரியாது","c.rand":"குழுக்கள் சீரற்ற முறையில்","c.same":"இரண்டும் ஒன்றுபோலத் தோன்றும்",
  "c.sum":"{n} இல் {hd} vs {n} இல் {hp} குணம்: விளைவு 100 க்கு {diff}",
  "q1":"ஒரு இரட்டைக் குருட்டுச் சோதனையில் {n} பேருக்குப் புதிய மருந்தும் {n} பேருக்குப் போலி மருந்தும் தரப்பட்டன. {d} %, {pl} % குணமடைந்தனர். ஒவ்வொரு குழுவிலும் எத்தனை பேர் குணமடைந்தனர்? மருந்து 100 க்கு எத்தனை பேருக்குக் கூடுதலாக உதவியது?",
  "a1":"{hd}, {hp}; 100 க்கு {diff} பேர் கூடுதல்",
  "q2":"மருந்து எடுத்த {N} நோயாளிகளில் {a} பேரும், போலி மருந்து எடுத்த {N} பேரில் {b} பேரும் குணமடைந்தனர். இரு சதவீதங்களையும் விளைவையும் கண்டறிக.","a2":"{pa} %, {pb} %; விளைவு 100 க்கு {df}",
  "q3":"இது சோதனையின் எந்தக் கட்டம்? “{s}”","s3a":"வரிசை: மருத்துவத்துக்கு முந்தைய (செல், திசு, விலங்கு) → கட்டம் 1 → கட்டம் 2 → கட்டம் 3.","s3b":"யாரிடம், ஏன் சோதிக்கிறார்கள் என்பதைப் பொருத்துக.",
  "d.pre":"நச்சுத்தன்மை இல்லை என்பதைப் பார்க்க வேதிப்பொருள் செல்கள், திசுக்கள், விலங்குகளில் சோதிக்கப்படுகிறது.","d.ph1":"பாதுகாப்பைச் சரிபார்க்க சில ஆரோக்கியமான தன்னார்வலர்கள் மிகக் குறைந்த அளவு எடுக்கிறார்கள்.","d.ph2":"சிறந்த அளவைக் கண்டறிய சிறிய நோயாளர் குழு பயன்படுகிறது.","d.ph3":"ஆயிரக்கணக்கான நோயாளிகள் போலி மருந்துடன் இரட்டைக் குருட்டுச் சோதனையில் பங்கேற்கிறார்கள்.",
  "q4":"நுண்ணுயிர் எதிர்ப்பியா, வலி நிவாரணியா, இரண்டுமா? “{s}”","s4a":"நுண்ணுயிர் எதிர்ப்பிகள் பாக்டீரியாவைக் கொல்கின்றன; வைரஸ்களில் வேலை செய்யாது.","s4b":"வலி நிவாரணிகள் வலியையும் காய்ச்சலையும் குறைக்கின்றன, ஆனால் நோயைக் குணப்படுத்தாது.",
  "i.strep":"பாக்டீரியாவால் தொண்டைத் தொற்று, வலியுடன்","i.flu":"வைரஸால் வரும் ஃப்ளூ","i.head":"நீண்ட நாளுக்குப் பின் தலைவலி","i.pneu":"பாக்டீரியாவால் நிமோனியா",
  "a4.strep":"இரண்டும்: பாக்டீரியாவுக்கு நுண்ணுயிர் எதிர்ப்பி, வலிக்கு வலி நிவாரணி","a4.flu":"நுண்ணுயிர் எதிர்ப்பி வேண்டாம் (வைரஸ்); வலி நிவாரணி அறிகுறிகளைக் குறைக்கலாம்","a4.head":"வலி நிவாரணி மட்டும்","a4.pneu":"நுண்ணுயிர் எதிர்ப்பி (மருத்துவர் முடிவு செய்வார்)",
  "q5":"ஒரு எதிர்ப்புத் திறன் பாக்டீரியம் ஒவ்வொரு {m} நிமிடத்துக்கும் பிரிகிறது. எதுவும் தடுக்காவிட்டால் {h} மணி நேரத்துக்குப் பின் எத்தனை இருக்கும்?","a5":"{b} பாக்டீரியா"
 },
 kn:{
   "sw.ex_willow":"ಬಹಳ ಹಿಂದೆ, ನೋವು ಕಡಿಮೆ ಮಾಡಲು ಜನರು ವಿಲೋ ಮರದ ತೊಗಟೆ ಅಗಿಯುತ್ತಿದ್ದರು. ಅದರ ರಾಸಾಯನಿಕ ಆಸ್ಪಿರಿನ್‌ಗೆ ದಾರಿಯಾಯಿತು.","sw.ex_mould":"1928 ರಲ್ಲಿ ಪ್ರಯೋಗಾಲಯದ ತಟ್ಟೆಯಲ್ಲಿನ ಒಂದು ಬೂಸ್ಟು ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಕೊಂದಿತು. ಅದು ಮೊದಲ ಪ್ರತಿಜೀವಕ ಪೆನ್ಸಿಲಿನ್‌ಗೆ ದಾರಿಯಾಯಿತು.","sw.ex_throat":"ಚಿಕಿತ್ಸಾಲಯದಲ್ಲಿ ಗಂಟಲು ನೋವಿರುವ ಒಬ್ಬರು ಕೇಳುತ್ತಾರೆ: ಪ್ರತಿಜೀವಕವೋ ನೋವು ನಿವಾರಕವೋ?","sw.ex_superbug":"ಒಂದು ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಕೆಲವು ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳು ಇನ್ನು ಪ್ರತಿಜೀವಕಗಳಿಂದ ಸಾಯುವುದಿಲ್ಲ (ಒಂದು \"ಸೂಪರ್‌ಬಗ್\").","sw.ex_phases":"ಹೊಸ ಔಷಧಿ ಪ್ರಯೋಗಾಲಯದಿಂದ ಔಷಧಾಲಯಕ್ಕೆ ಹಂತ ಹಂತವಾಗಿ ಹೋಗುತ್ತದೆ.","sw.ex_bp":"ವಿಜ್ಞಾನಿಗಳು ರಕ್ತದೊತ್ತಡದ ಹೊಸ ಔಷಧಿಯನ್ನು ನ್ಯಾಯಯುತವಾಗಿ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.","sw.m_source":"ಹಲವು ಔಷಧಿಗಳು ಮೊದಲು ಸಸ್ಯಗಳು ಮತ್ತು ಬೂಸ್ಟುಗಳಿಂದ ಬಂದವು.","sw.m_abx":"<b>ಪ್ರತಿಜೀವಕಗಳು</b> ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಕೊಲ್ಲುತ್ತವೆ; <b>ನೋವು ನಿವಾರಕಗಳು</b> ನೋವನ್ನು ಮಾತ್ರ ಕಡಿಮೆ ಮಾಡುತ್ತವೆ. ಯಾವುದೂ ವೈರಸ್‌ಗಳನ್ನು ಕೊಲ್ಲುವುದಿಲ್ಲ.","sw.m_resist":"ಪ್ರತಿಜೀವಕದಿಂದ ಬದುಕುಳಿದ ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳು ಹೆಚ್ಚುತ್ತವೆ, ಆದ್ದರಿಂದ ಔಷಧಿ ಕೆಲಸ ಮಾಡುವುದನ್ನು ನಿಲ್ಲಿಸುತ್ತದೆ (<b>ನಿರೋಧಕತೆ</b>).","sw.m_phases":"ಹೊಸ ಔಷಧಿಯನ್ನು ಮೊದಲು ಕೋಶಗಳು ಮತ್ತು ಪ್ರಾಣಿಗಳ ಮೇಲೆ, ನಂತರ ಹೆಚ್ಚು ಹೆಚ್ಚು ಜನರ ಮೇಲೆ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.","sw.m_trial":"<b>ಡಬಲ್-ಬ್ಲೈಂಡ್</b> ಪರೀಕ್ಷೆಯಲ್ಲಿ ನಿಜವಾದ ಮಾತ್ರೆ ಯಾರಿಗೆ ಸಿಕ್ಕಿತು ಎಂದು ರೋಗಿಗಳಿಗೂ ವೈದ್ಯರಿಗೂ ತಿಳಿದಿರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಯಾರ ನಿರೀಕ್ಷೆಯೂ ಫಲಿತಾಂಶವನ್ನು ಬದಲಿಸುವುದಿಲ್ಲ.","sw.placebo":"ಒಂದು ಔಷಧಿಯನ್ನು ನ್ಯಾಯಯುತವಾಗಿ ಪರೀಕ್ಷಿಸಲು ಒಂದು ಗುಂಪಿಗೆ ಅದನ್ನು, ಇನ್ನೊಂದು ಗುಂಪಿಗೆ <b>ಪ್ಲಸೀಬೊ</b> (ನಕಲಿ ಮಾತ್ರೆ) ಕೊಡುತ್ತಾರೆ.","sw.groups":"ಪ್ರತಿ ಗುಂಪಿನಲ್ಲಿ {n} ಜನರಿದ್ದಾರೆ. ಔಷಧಿ: {n} × {d} % = <b>{hd}</b> ಜನರು ಗುಣಮುಖರಾಗುತ್ತಾರೆ. ಪ್ಲಸೀಬೊ: {n} × {pl} % = <b>{hp}</b> ಜನರು ಗುಣಮುಖರಾಗುತ್ತಾರೆ (ಮಾತ್ರೆ ತೆಗೆದುಕೊಂಡದ್ದರಿಂದಲೇ ಜನರು ಹಲವು ಬಾರಿ ಉತ್ತಮವಾಗಿ ಭಾವಿಸುತ್ತಾರೆ).","sw.eff":"ನಿಜವಾದ ಪರಿಣಾಮ: {d} − {pl} = <b>{x} ಅಂಕಗಳು</b>.","sw.v_none":"ಔಷಧಿ ನಕಲಿ ಮಾತ್ರೆಗಿಂತ ಉತ್ತಮವಾಗಿಲ್ಲ: ಅದು ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ.","sw.v_small":"ಪ್ರತಿ ಗುಂಪಿನಲ್ಲಿ 50 ಕ್ಕಿಂತ ಕಡಿಮೆ ಜನರಿದ್ದರೆ ನಾವು ಖಚಿತವಾಗಿ ಹೇಳಲಾಗದು.","sw.v_tiny":"ಆ ವ್ಯತ್ಯಾಸ ಲೆಕ್ಕಕ್ಕೆ ಬಾರದಷ್ಟು ಚಿಕ್ಕದು.","sw.v_good":"ಇದು ನಿಜವಾದ ಪರಿಣಾಮ.","sw.safe":"ವೈದ್ಯರು ಅಥವಾ ಔಷಧಿಕಾರರು ಕೊಡುವ ಔಷಧಿಗಳನ್ನು ಮಾತ್ರ ತೆಗೆದುಕೋ, ಪ್ರತಿಜೀವಕದ ಕೋರ್ಸನ್ನು ಹೇಳಿದಂತೆ ಮುಗಿಸು.","sw.try":"ಮಾಡಿ ನೋಡು: \"ಪ್ಲಸೀಬೊದಿಂದ ಗುಣಮುಖರಾದವರು\" ಅನ್ನು \"ಔಷಧಿಯಿಂದ ಗುಣಮುಖರಾದವರು\" ಗೆ ಸಮ ಮಾಡಿ, Δ ಗುರುತು ಕೆಂಪಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಔಷಧಿಗಳು ಮತ್ತು ಔಷಧ ಪರೀಕ್ಷೆಗಳು",
  "fsub":"ಹಲವು ಔಷಧಿಗಳು ಸಸ್ಯಗಳು ಮತ್ತು ಸೂಕ್ಷ್ಮಜೀವಿಗಳಿಂದ ಬಂದವು; ಪ್ರತಿಜೀವಕಗಳು ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಕೊಲ್ಲುತ್ತವೆ, ನೋವು ನಿವಾರಕಗಳು ಲಕ್ಷಣಗಳನ್ನು ಮಾತ್ರ ತಗ್ಗಿಸುತ್ತವೆ; ಪ್ರತಿ ಹೊಸ ಔಷಧಿಯನ್ನು ಹಂತಗಳಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ, ಕೊನೆಗೆ ಪ್ಲಸೀಬೊ ಜೊತೆ ದ್ವಿ ಅಂಧ ಪರೀಕ್ಷೆ",
  "idea":"ಆಸ್ಪಿರಿನ್ ವಿಲೋ ಮರದ ತೊಗಟೆಯ ಒಂದು ರಾಸಾಯನಿಕದಿಂದ, ಪೆನಿಸಿಲಿನ್ ಒಂದು ಬೂಸ್ಟಿನಿಂದ ಬಂದವು. ಪ್ರತಿಜೀವಕಗಳು ದೇಹದೊಳಗಿನ ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಕೊಲ್ಲುತ್ತವೆ; ನೋವು ನಿವಾರಕಗಳು ಲಕ್ಷಣಗಳನ್ನು ಮಾತ್ರ ತಗ್ಗಿಸುತ್ತವೆ; ಯಾವುದೂ ವೈರಸ್ ಕೊಲ್ಲುವುದಿಲ್ಲ. ಬ್ಯಾಕ್ಟೀರಿಯಾ ನಿರೋಧಕವಾಗಬಹುದು, ಆದ್ದರಿಂದ ಹೊಸ ಔಷಧಿಗಳು ಸದಾ ಬೇಕು. ಹೊಸ ಔಷಧಿಯನ್ನು ಮೊದಲು ಕೋಶಗಳು, ಅಂಗಾಂಶಗಳು, ಪ್ರಾಣಿಗಳ ಮೇಲೆ (ಕ್ಲಿನಿಕಲ್ ಪೂರ್ವ), ನಂತರ ಮನುಷ್ಯರ ಮೇಲೆ ಹಂತಗಳಲ್ಲಿ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ. ದ್ವಿ ಅಂಧ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಯಾರಿಗೆ ಔಷಧಿ, ಯಾರಿಗೆ ಪ್ಲಸೀಬೊ ಎಂದು ರೋಗಿಗಳಿಗೂ ವೈದ್ಯರಿಗೂ ತಿಳಿಯುವುದಿಲ್ಲ; ಆದ್ದರಿಂದ ಫಲಿತಾಂಶ ನ್ಯಾಯಯುತ. ಪರಿಣಾಮ ಎಂದರೆ ಎರಡು ಗುಂಪುಗಳ ನಡುವಿನ ವ್ಯತ್ಯಾಸ.",
  "p.m":"ಏನು ತೋರಿಸಬೇಕು","p.n":"ಪ್ರತಿ ಗುಂಪಿನಲ್ಲಿ ಜನರು","p.d":"ಔಷಧಿಯಿಂದ ಗುಣಮುಖರಾದವರು","p.pl":"ಪ್ಲಸೀಬೊದಿಂದ ಗುಣಮುಖರಾದವರು",
  "mode.source":"ಸಸ್ಯ ಮತ್ತು ಸೂಕ್ಷ್ಮಜೀವಿಗಳಿಂದ ಔಷಧಿಗಳು","mode.abx":"ಪ್ರತಿಜೀವಕ ಮತ್ತು ನೋವು ನಿವಾರಕ","mode.resist":"ಪ್ರತಿಜೀವಕ ನಿರೋಧಕತೆ","mode.phases":"ಹೊಸ ಔಷಧಿಯ ಪರೀಕ್ಷೆ","mode.trial":"ಪ್ಲಸೀಬೊ ಮತ್ತು ದ್ವಿ ಅಂಧ ಪರೀಕ್ಷೆ",
  "ex.willow":"🌳 ವಿಲೋ ತೊಗಟೆಯಿಂದ ಆಸ್ಪಿರಿನ್ (ಪ್ರಕೃತಿ)","ex.mould":"🍞 ಬೂಸ್ಟಿನಿಂದ ಪೆನಿಸಿಲಿನ್ (ಪ್ರಯೋಗಾಲಯ, 1928)","ex.throat":"🤒 ಗಂಟಲು ನೋವು: ಪ್ರತಿಜೀವಕವೇ ನೋವು ನಿವಾರಕವೇ? (ಚಿಕಿತ್ಸಾಲಯ)","ex.superbug":"🏥 ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಸೂಪರ್‌ಬಗ್","ex.phases":"🧪 ಹೊಸ ಔಷಧಿ: ಪ್ರಯೋಗಾಲಯದಿಂದ ಔಷಧಾಲಯಕ್ಕೆ","ex.bp":"🎭 ರಕ್ತದೊತ್ತಡದ ಔಷಧಿಗೆ ದ್ವಿ ಅಂಧ ಪರೀಕ್ಷೆ",
  "v.grp":"ಔಷಧಿ ಗುಂಪು + ಪ್ಲಸೀಬೊ ಗುಂಪು","v.hd":"ಔಷಧಿಯಿಂದ ಗುಣಮುಖರು","v.hp":"ಪ್ಲಸೀಬೊದಿಂದ ಗುಣಮುಖರು","v.eff":"ಪರಿಣಾಮ","v.ver":"ಇದು ತೋರಿಸುವುದು","u.pts":"ಪ್ರತಿ 100 ಕ್ಕೆ",
  "ver.none":"ಪ್ಲಸೀಬೊಗಿಂತ ಉತ್ತಮವಲ್ಲ","ver.small":"ಖಚಿತವಾಗಲು ತುಂಬಾ ಕಡಿಮೆ ಜನ","ver.tiny":"ತುಂಬಾ ಸಣ್ಣ ಪರಿಣಾಮ","ver.good":"ಉತ್ತಮ ಸಾಕ್ಷ್ಯ (ಪುನರಾವರ್ತಿಸಿದರೆ)",
  "trial":"ಈ ಪರೀಕ್ಷೆಯಲ್ಲಿ {n} ಜನ ಔಷಧಿ, {n} ಜನ ಪ್ಲಸೀಬೊ ತೆಗೆದುಕೊಂಡರು. {hd} ({d} %), {hp} ({pl} %) ಗುಣಮುಖರಾದರು; ಅಂದರೆ ಔಷಧಿ ಪ್ರತಿ 100 ಜನರಲ್ಲಿ {diff} ಜನರಿಗೆ ಹೆಚ್ಚುವರಿಯಾಗಿ ನೆರವಾಯಿತು.",
  "vt.none":"ಔಷಧಿ ಪ್ಲಸೀಬೊಗಿಂತ ಉತ್ತಮವಾಗಿರಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಅನುಮೋದಿಸಬಾರದು.","vt.small":"ಇಷ್ಟು ಕಡಿಮೆ ಜನರಲ್ಲಿ ಫಲಿತಾಂಶ ಆಕಸ್ಮಿಕವಾಗಿರಬಹುದು: ದೊಡ್ಡ ಪರೀಕ್ಷೆ ಬೇಕು.","vt.tiny":"ವ್ಯತ್ಯಾಸ ತುಂಬಾ ಸಣ್ಣದು: ಅಡ್ಡ ಪರಿಣಾಮಗಳಿಗೆ ಹೋಲಿಸಿದರೆ ಲಾಭ ಯೋಗ್ಯವೇ?","vt.good":"ದೊಡ್ಡ ಗುಂಪಿನಲ್ಲಿ ಸ್ಪಷ್ಟ ವ್ಯತ್ಯಾಸ ಉತ್ತಮ ಸಾಕ್ಷ್ಯ, ವಿಶೇಷವಾಗಿ ಇತರ ವಿಜ್ಞಾನಿಗಳು ಪುನರಾವರ್ತಿಸಿ ಪರಿಶೀಲಿಸಿದರೆ (ಸಹವರ್ತಿ ವಿಮರ್ಶೆ).",
  "k.source":"ಹಲವು ಔಷಧಿಗಳು ಮೊದಲು ಪ್ರಕೃತಿಯಲ್ಲಿ ಸಿಕ್ಕವು: ಆಸ್ಪಿರಿನ್ ವಿಲೋ ತೊಗಟೆಯ ರಾಸಾಯನಿಕದಿಂದ, ಡಿಜಿಟಾಲಿಸ್ (ಹೃದಯದ ಔಷಧಿ) ಫಾಕ್ಸ್‌ಗ್ಲೋವ್ ಸಸ್ಯದಿಂದ, ಪೆನಿಸಿಲಿನ್ ಬೂಸ್ಟಿನಿಂದ. ಇಂದು ಇವನ್ನು ಕಾರ್ಖಾನೆಗಳಲ್ಲಿ ತಯಾರಿಸುತ್ತಾರೆ.",
  "k.abx":"ಪೆನಿಸಿಲಿನ್‌ನಂತಹ ಪ್ರತಿಜೀವಕಗಳು ದೇಹದೊಳಗಿನ ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಕೊಲ್ಲುತ್ತವೆ ಅಥವಾ ಬೆಳವಣಿಗೆ ತಡೆಯುತ್ತವೆ. ಆಸ್ಪಿರಿನ್, ಪ್ಯಾರಸಿಟಮಾಲ್‌ನಂತಹ ನೋವು ನಿವಾರಕಗಳು ನೋವು, ಜ್ವರದಂತಹ ಲಕ್ಷಣಗಳನ್ನು ಮಾತ್ರ ತಗ್ಗಿಸುತ್ತವೆ. ಪ್ರತಿಜೀವಕಗಳು ವೈರಸ್‌ಗಳ ಮೇಲೆ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ.",
  "k.resist":"ಪ್ರತಿಜೀವಕ ಬಳಸಿದಾಗ ಉತ್ಪರಿವರ್ತನೆಯಿಂದ ಕೆಲವು ಬ್ಯಾಕ್ಟೀರಿಯಾ ಉಳಿಯಬಹುದು. ಅವು ಹೆಚ್ಚಾಗಿ ಎಂ⁠ಆರ್⁠ಎಸ್⁠ಎ ನಂತಹ ನಿರೋಧಕ ತಳಿಯಾಗುತ್ತವೆ. ಅಗತ್ಯವಿದ್ದಾಗ ಮಾತ್ರ ಪ್ರತಿಜೀವಕ ಬಳಸಿದರೆ ಇದು ನಿಧಾನವಾಗುತ್ತದೆ.",
  "k.phases":"ಕ್ಲಿನಿಕಲ್ ಪೂರ್ವ ಪರೀಕ್ಷೆಗಳಲ್ಲಿ ಕೋಶಗಳು, ಅಂಗಾಂಶಗಳು, ಜೀವಂತ ಪ್ರಾಣಿಗಳ ಮೇಲೆ ವಿಷತ್ವ ನೋಡುತ್ತಾರೆ. ನಂತರ ಹಂತ 1: ಕೆಲವು ಆರೋಗ್ಯವಂತ ಸ್ವಯಂಸೇವಕರು, ತುಂಬಾ ಕಡಿಮೆ ಪ್ರಮಾಣ, ಸುರಕ್ಷತೆಗಾಗಿ. ಹಂತ 2: ರೋಗಿಗಳ ಸಣ್ಣ ಗುಂಪು, ಉತ್ತಮ ಪ್ರಮಾಣ ಕಂಡುಹಿಡಿಯಲು. ಹಂತ 3: ದೊಡ್ಡ ದ್ವಿ ಅಂಧ ಪರೀಕ್ಷೆ.",
  "k.trial":"ಜನರನ್ನು ಯಾದೃಚ್ಛಿಕವಾಗಿ ಗುಂಪುಗಳಾಗಿ ವಿಂಗಡಿಸುತ್ತಾರೆ. ಒಂದು ಗುಂಪಿಗೆ ಔಷಧಿ, ಇನ್ನೊಂದಕ್ಕೆ ಅದೇ ರೀತಿ ಕಾಣುವ ಪ್ಲಸೀಬೊ. ದ್ವಿ ಅಂಧ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಯಾರಿಗೆ ಯಾವುದು ಸಿಕ್ಕಿತು ಎಂದು ರೋಗಿಗಳಿಗೂ ವೈದ್ಯರಿಗೂ ತಿಳಿಯುವುದಿಲ್ಲ.",
  "q.source":"ಕೇಳಿ: ವಿಜ್ಞಾನಿಗಳು ಇಂದಿಗೂ ಮಳೆಕಾಡುಗಳಲ್ಲಿ ಮತ್ತು ಮಣ್ಣಿನ ಸೂಕ್ಷ್ಮಜೀವಿಗಳಲ್ಲಿ ಹೊಸ ಔಷಧಿಗಳನ್ನು ಏಕೆ ಹುಡುಕುತ್ತಾರೆ?",
  "q.abx":"ಕೇಳಿ: ನೆಗಡಿ ಅಥವಾ ಫ್ಲೂಗೆ ವೈದ್ಯರು ಪ್ರತಿಜೀವಕ ಏಕೆ ಕೊಡುವುದಿಲ್ಲ?",
  "q.resist":"ಕೇಳಿ: ವೈದ್ಯರು ಹೇಳಿದಂತೆ ಪ್ರತಿಜೀವಕದ ಪೂರ್ಣ ಅವಧಿ ಮುಗಿಸುವುದು ಹೇಗೆ ನೆರವಾಗುತ್ತದೆ?",
  "q.phases":"ಕೇಳಿ: ಹಂತ 1 ಆರೋಗ್ಯವಂತರ ಮೇಲೆ ತುಂಬಾ ಕಡಿಮೆ ಪ್ರಮಾಣದಿಂದ ಏಕೆ ಆರಂಭವಾಗುತ್ತದೆ?",
  "q.trial":"ಕೇಳಿ: ಯಾರಿಗೆ ಪ್ಲಸೀಬೊ ಸಿಕ್ಕಿತು ಎಂದು ತಿಳಿದರೆ ಫಲಿತಾಂಶ ಏಕೆ ಬದಲಾಗಬಹುದು?",
  "x.willow":"ಸಾವಿರಾರು ವರ್ಷ ಜನರು ನೋವಿಗೆ ವಿಲೋ ತೊಗಟೆ ಅಗಿಯುತ್ತಿದ್ದರು. 1897 ರಲ್ಲಿ ರಸಾಯನಶಾಸ್ತ್ರಜ್ಞರು ಅದರ ರಾಸಾಯನಿಕದ ಮೃದು ರೂಪ ತಯಾರಿಸಿದರು: ಆಸ್ಪಿರಿನ್.",
  "x.mould":"1928 ರಲ್ಲಿ ಅಲೆಕ್ಸಾಂಡರ್ ಫ್ಲೆಮಿಂಗ್ ತಮ್ಮ ತಟ್ಟೆಯಲ್ಲಿ ಒಂದು ಬೂಸ್ಟಿನ ಬಳಿ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಬೆಳೆಯದಿರುವುದನ್ನು ಕಂಡರು. ಆ ಬೂಸ್ಟು ಪೆನಿಸಿಲಿನ್ ತಯಾರಿಸುತ್ತಿತ್ತು.",
  "x.throat":"ಹೆಚ್ಚಿನ ಗಂಟಲು ನೋವುಗಳು ವೈರಸ್‌ನಿಂದ ಬಂದು ತಾವಾಗಿಯೇ ವಾಸಿಯಾಗುತ್ತವೆ. ಪ್ರತಿಜೀವಕ ಬೇಕೇ ಎಂದು ವೈದ್ಯರೇ ನಿರ್ಧರಿಸುತ್ತಾರೆ.",
  "x.superbug":"ಎಂ⁠ಆರ್⁠ಎಸ್⁠ಎ ಎಂಬುದು ಹಲವು ಪ್ರತಿಜೀವಕಗಳು ಇನ್ನು ಕೊಲ್ಲಲಾಗದ ಬ್ಯಾಕ್ಟೀರಿಯಾ. ಆಸ್ಪತ್ರೆಗಳು ಕೈ ತೊಳೆಯುವುದು ಮತ್ತು ಎಚ್ಚರಿಕೆಯ ಪ್ರತಿಜೀವಕ ಬಳಕೆಯಿಂದ ಅದನ್ನು ನಿಯಂತ್ರಿಸುತ್ತವೆ.",
  "x.phases":"ಪರೀಕ್ಷಿಸಿದ ಸಾವಿರಾರು ರಾಸಾಯನಿಕಗಳಲ್ಲಿ ಕೆಲವೇ ಔಷಧಿಗಳಾಗುತ್ತವೆ; ಪರೀಕ್ಷೆಗೆ ಸುಮಾರು 10 ವರ್ಷ ಬೇಕು.",
  "x.bp":"ರಕ್ತದೊತ್ತಡದ ಔಷಧಿಗಳನ್ನು ವೈದ್ಯರು ಬರೆಯುವ ಮೊದಲು ಸಾವಿರಾರು ಜನರ ಮೇಲೆ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.",
  "safe":"ಇದು ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ, ವೈದ್ಯಕೀಯ ಸಲಹೆಯಲ್ಲ. ವೈದ್ಯರು ಅಥವಾ ಔಷಧಿಕಾರರು ಹೇಳಿದಂತೆ ಮಾತ್ರ ಔಷಧಿ ತೆಗೆದುಕೊಳ್ಳಿ.",
  "c.result":"ಪರೀಕ್ಷೆಯ ಫಲಿತಾಂಶ","c.med":"ಔಷಧಿ","c.plac":"ಪ್ಲಸೀಬೊ","c.find":"ಹುಡುಕು","c.extract":"ಹೊರತೆಗೆ","c.test":"ಪರೀಕ್ಷಿಸು","c.make":"ತಯಾರಿಸು",
  "c.mould":"ಬೂಸ್ಟು","c.zone":"ಇಲ್ಲಿ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಇಲ್ಲ","c.willow":"ವಿಲೋ ತೊಗಟೆ","c.salicin":"ನೋವು ತಗ್ಗಿಸುವ ರಾಸಾಯನಿಕ","c.pen":"ಪೆನಿಸಿಲಿನ್","c.asp":"ಆಸ್ಪಿರಿನ್",
  "c.abx":"ಪ್ರತಿಜೀವಕ","c.pain":"ನೋವು ನಿವಾರಕ","c.kills":"ಬ್ಯಾಕ್ಟೀರಿಯಾ ಕೊಲ್ಲುತ್ತದೆ","c.eases":"ನೋವನ್ನು ಮಾತ್ರ ತಗ್ಗಿಸುತ್ತದೆ","c.virus":"ಯಾವುದೂ ವೈರಸ್ ಕೊಲ್ಲುವುದಿಲ್ಲ","c.course":"ವೈದ್ಯರು ಹೇಳಿದಂತೆ ಬಳಸಿ",
  "c.gen":"ಪೀಳಿಗೆ {g}","c.res":"ನಿರೋಧಕ","c.nonres":"ನಿರೋಧಕವಲ್ಲದ","c.mrsa":"ಔಷಧಿ ನೀಲಿ ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಮಾತ್ರ ಕೊಲ್ಲುತ್ತದೆ",
  "c.pre":"ಕ್ಲಿನಿಕಲ್ ಪೂರ್ವ","c.pre2":"ಕೋಶ, ಅಂಗಾಂಶ, ಪ್ರಾಣಿ","c.ph1":"ಹಂತ 1","c.ph1b":"ಆರೋಗ್ಯವಂತರು","c.ph2":"ಹಂತ 2","c.ph2b":"ಕೆಲವು ರೋಗಿಗಳು, ಪ್ರಮಾಣ","c.ph3":"ಹಂತ 3","c.ph3b":"ಹಲವು ರೋಗಿಗಳು, ಅಂಧ","c.ok":"ಅನುಮೋದನೆ","c.okb":"ವೈದ್ಯರು ಬರೆಯುತ್ತಾರೆ","c.funnel":"ಸಾವಿರಾರು ರಾಸಾಯನಿಕಗಳು → ಒಂದು ಔಷಧಿ",
  "c.blind":"ಯಾರಿಗೆ ಯಾವುದು ಎಂದು ರೋಗಿಗೂ ವೈದ್ಯರಿಗೂ ತಿಳಿಯದು","c.rand":"ಗುಂಪುಗಳು ಯಾದೃಚ್ಛಿಕವಾಗಿ","c.same":"ಎರಡೂ ಒಂದೇ ರೀತಿ ಕಾಣುತ್ತವೆ",
  "c.sum":"{n} ರಲ್ಲಿ {hd} vs {n} ರಲ್ಲಿ {hp} ಗುಣ: ಪರಿಣಾಮ 100 ಕ್ಕೆ {diff}",
  "q1":"ಒಂದು ದ್ವಿ ಅಂಧ ಪರೀಕ್ಷೆಯಲ್ಲಿ {n} ಜನರಿಗೆ ಹೊಸ ಔಷಧಿ, {n} ಜನರಿಗೆ ಪ್ಲಸೀಬೊ ಕೊಡಲಾಯಿತು. {d} %, {pl} % ಗುಣಮುಖರಾದರು. ಪ್ರತಿ ಗುಂಪಿನಲ್ಲಿ ಎಷ್ಟು ಜನ ಗುಣಮುಖರಾದರು? ಔಷಧಿ 100 ಕ್ಕೆ ಎಷ್ಟು ಜನರಿಗೆ ಹೆಚ್ಚುವರಿ ನೆರವಾಯಿತು?",
  "a1":"{hd} ಮತ್ತು {hp}; 100 ಕ್ಕೆ {diff} ಜನ ಹೆಚ್ಚು",
  "q2":"ಔಷಧಿ ತೆಗೆದುಕೊಂಡ {N} ರೋಗಿಗಳಲ್ಲಿ {a}, ಪ್ಲಸೀಬೊ ತೆಗೆದುಕೊಂಡ {N} ರಲ್ಲಿ {b} ಗುಣಮುಖರಾದರು. ಎರಡು ಶೇಕಡಾ ಮತ್ತು ಪರಿಣಾಮ ಕಂಡುಹಿಡಿಯಿರಿ.","a2":"{pa} % ಮತ್ತು {pb} %; ಪರಿಣಾಮ 100 ಕ್ಕೆ {df}",
  "q3":"ಇದು ಪರೀಕ್ಷೆಯ ಯಾವ ಹಂತ? “{s}”","s3a":"ಕ್ರಮ: ಕ್ಲಿನಿಕಲ್ ಪೂರ್ವ (ಕೋಶ, ಅಂಗಾಂಶ, ಪ್ರಾಣಿ) → ಹಂತ 1 → ಹಂತ 2 → ಹಂತ 3.","s3b":"ಯಾರ ಮೇಲೆ, ಏಕೆ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ ಎಂದು ಹೊಂದಿಸಿ.",
  "d.pre":"ವಿಷಕಾರಿಯಲ್ಲ ಎಂದು ನೋಡಲು ರಾಸಾಯನಿಕವನ್ನು ಕೋಶಗಳು, ಅಂಗಾಂಶಗಳು, ಪ್ರಾಣಿಗಳ ಮೇಲೆ ಪ್ರಯತ್ನಿಸುತ್ತಾರೆ.","d.ph1":"ಸುರಕ್ಷತೆ ಪರಿಶೀಲಿಸಲು ಕೆಲವು ಆರೋಗ್ಯವಂತ ಸ್ವಯಂಸೇವಕರು ತುಂಬಾ ಕಡಿಮೆ ಪ್ರಮಾಣ ತೆಗೆದುಕೊಳ್ಳುತ್ತಾರೆ.","d.ph2":"ಉತ್ತಮ ಪ್ರಮಾಣ ಕಂಡುಹಿಡಿಯಲು ರೋಗಿಗಳ ಸಣ್ಣ ಗುಂಪನ್ನು ಬಳಸುತ್ತಾರೆ.","d.ph3":"ಸಾವಿರಾರು ರೋಗಿಗಳು ಪ್ಲಸೀಬೊ ಜೊತೆ ದ್ವಿ ಅಂಧ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಭಾಗವಹಿಸುತ್ತಾರೆ.",
  "q4":"ಪ್ರತಿಜೀವಕವೇ, ನೋವು ನಿವಾರಕವೇ, ಎರಡೂ? “{s}”","s4a":"ಪ್ರತಿಜೀವಕಗಳು ಬ್ಯಾಕ್ಟೀರಿಯಾ ಕೊಲ್ಲುತ್ತವೆ; ವೈರಸ್ ಮೇಲೆ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ.","s4b":"ನೋವು ನಿವಾರಕಗಳು ನೋವು, ಜ್ವರ ತಗ್ಗಿಸುತ್ತವೆ, ಆದರೆ ರೋಗ ವಾಸಿ ಮಾಡುವುದಿಲ್ಲ.",
  "i.strep":"ಬ್ಯಾಕ್ಟೀರಿಯಾದಿಂದ ಗಂಟಲು ಸೋಂಕು, ನೋವಿನೊಂದಿಗೆ","i.flu":"ವೈರಸ್‌ನಿಂದ ಬರುವ ಫ್ಲೂ","i.head":"ದೀರ್ಘ ದಿನದ ನಂತರ ತಲೆನೋವು","i.pneu":"ಬ್ಯಾಕ್ಟೀರಿಯಾದಿಂದ ನ್ಯುಮೋನಿಯಾ",
  "a4.strep":"ಎರಡೂ: ಬ್ಯಾಕ್ಟೀರಿಯಾಕ್ಕೆ ಪ್ರತಿಜೀವಕ, ನೋವಿಗೆ ನೋವು ನಿವಾರಕ","a4.flu":"ಪ್ರತಿಜೀವಕ ಬೇಡ (ವೈರಸ್); ನೋವು ನಿವಾರಕ ಲಕ್ಷಣಗಳನ್ನು ತಗ್ಗಿಸಬಹುದು","a4.head":"ನೋವು ನಿವಾರಕ ಮಾತ್ರ","a4.pneu":"ಪ್ರತಿಜೀವಕ (ವೈದ್ಯರು ನಿರ್ಧರಿಸುತ್ತಾರೆ)",
  "q5":"ಒಂದು ನಿರೋಧಕ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಪ್ರತಿ {m} ನಿಮಿಷಕ್ಕೆ ವಿಭಜನೆಯಾಗುತ್ತದೆ. ಏನೂ ತಡೆಯದಿದ್ದರೆ {h} ಗಂಟೆಗಳ ನಂತರ ಎಷ್ಟಿರುತ್ತವೆ?","a5":"{b} ಬ್ಯಾಕ್ಟೀರಿಯಾ"
 }
},
kw:{
  en:{law:["drug trial","clinical trial","placebo","double-blind","double blind","painkiller","antibiotics vs","preclinical","drug testing","new medicine"],
    ex:{willow:["willow","medicines from plants","foxglove"],mould:["penicillin","fleming","mould","medicines from microbes"],throat:["sore throat","antibiotics vs painkillers","antibiotic or painkiller"],superbug:["mrsa","superbug","resistant bacteria"],phases:["phases","preclinical","phase 1","from lab to pharmacy"],bp:["blood pressure","double-blind","double blind","placebo"]},
    param:{},
    dg:["placebo","double-blind","double blind","clinical trial","drug trial","painkiller","mrsa","medicines from plants","medicines from microbes"],
    msource:["medicines from","willow","penicillin","fleming","foxglove"],mabx:["painkiller","sore throat"],mresist:["mrsa","superbug","resistan"],mphases:["phases","preclinical","phase 1","phase 2","phase 3"],mtrial:["double-blind","double blind","placebo"],
    plac:["placebo"],ppl:["people","patients","volunteers","per group"]},
  es:{law:["ensayo clínico","placebo","doble ciego","analgésico","antibióticos frente","preclínic","prueba de medicamentos","medicamento nuevo"],
    ex:{willow:["sauce","medicamentos de plantas","dedalera"],mould:["penicilina","fleming","moho"],throat:["dolor de garganta","antibióticos frente a analgésicos"],superbug:["sarm","superbacteria","bacterias resistentes"],phases:["fases","preclínic","fase 1"],bp:["tensión arterial","presión arterial","doble ciego"]},
    param:{},
    dg:["placebo","doble ciego","ensayo clínico","analgésico","sarm","medicamentos de plantas"],
    msource:["medicamentos de","sauce","penicilina","fleming"],mabx:["analgésico","dolor de garganta"],mresist:["sarm","superbacteria","resistent"],mphases:["fases","preclínic","fase 1"],mtrial:["doble ciego","placebo"],
    plac:["placebo"],ppl:["personas","pacientes","voluntarios"]},
  hi:{law:["औषधि परीक्षण","नैदानिक परीक्षण","प्लेसिबो","दोहरा अंध","दर्द निवारक","पूर्व-नैदानिक","नई दवा"],
    ex:{willow:["विलो","पौधों से दवा"],mould:["पेनिसिलिन","फ्लेमिंग","फफूँद"],throat:["गले में खराश","प्रतिजैविक या दर्द निवारक"],superbug:["सुपरबग","प्रतिरोधी जीवाणु"],phases:["चरण 1","पूर्व-नैदानिक","नई दवा का परीक्षण"],bp:["रक्तचाप","दोहरा अंध","प्लेसिबो"]},
    param:{},
    dg:["प्लेसिबो","दोहरा अंध","नैदानिक परीक्षण","दर्द निवारक","सुपरबग","पौधों से दवा"],
    msource:["पौधों से","विलो","पेनिसिलिन","फफूँद"],mabx:["दर्द निवारक","गले में खराश"],mresist:["सुपरबग","प्रतिरोधी"],mphases:["चरण 1","चरण 2","पूर्व-नैदानिक"],mtrial:["दोहरा अंध","प्लेसिबो"],
    plac:["प्लेसिबो"],ppl:["लोग","रोगी","मरीज़"]},
  te:{law:["ఔషధ పరీక్ష","క్లినికల్ పరీక్ష","ప్లాసిబో","ద్వంద్వ అంధ","నొప్పి నివారిణి","కొత్త ఔషధ"],
    ex:{willow:["విల్లో","మొక్కల నుంచి ఔషధ"],mould:["పెనిసిలిన్","ఫ్లెమింగ్","బూజు"],throat:["గొంతు నొప్పి","యాంటీబయాటిక్ లేదా నొప్పి"],superbug:["సూపర్‌బగ్","నిరోధక బ్యాక్టీరియా"],phases:["పరీక్ష దశలు","దశ 1","క్లినికల్ పూర్వ"],bp:["రక్తపోటు","ద్వంద్వ అంధ","ప్లాసిబో"]},
    param:{},
    dg:["ప్లాసిబో","ద్వంద్వ అంధ","క్లినికల్ పరీక్ష","నొప్పి నివారిణి","సూపర్‌బగ్","మొక్కల నుంచి ఔషధ"],
    msource:["మొక్కల నుంచి","విల్లో","పెనిసిలిన్","బూజు"],mabx:["నొప్పి నివారిణి","గొంతు నొప్పి"],mresist:["సూపర్‌బగ్","నిరోధక"],mphases:["పరీక్ష దశలు","దశ 1","క్లినికల్ పూర్వ"],mtrial:["ద్వంద్వ అంధ","ప్లాసిబో"],
    plac:["ప్లాసిబో"],ppl:["మంది","రోగులు"]},
  ta:{law:["மருந்துச் சோதனை","மருத்துவ சோதனை","போலி மருந்து","இரட்டைக் குருட்டு","வலி நிவாரணி","புதிய மருந்து"],
    ex:{willow:["வில்லோ","தாவரங்களிலிருந்து மருந்து"],mould:["பெனிசிலின்","ஃபிளெமிங்","பூஞ்சை"],throat:["தொண்டை வலி","நுண்ணுயிர் எதிர்ப்பியா"],superbug:["மீநுண்ணுயிரி","எதிர்ப்புத் திறன் பாக்டீரியா"],phases:["சோதனைக் கட்ட","கட்டம் 1","மருத்துவத்துக்கு முந்தைய"],bp:["இரத்த அழுத்த","இரட்டைக் குருட்டு","போலி மருந்து"]},
    param:{},
    dg:["போலி மருந்து","இரட்டைக் குருட்டு","மருத்துவ சோதனை","வலி நிவாரணி","மீநுண்ணுயிரி","நுண்ணுயிரிகளிலிருந்து மருந்து","தாவரங்களிலிருந்து மருந்து"],
    msource:["தாவரங்களிலிருந்து","வில்லோ","பெனிசிலின்","பூஞ்சை"],mabx:["வலி நிவாரணி","தொண்டை வலி"],mresist:["மீநுண்ணுயிரி","எதிர்ப்புத் திறன்"],mphases:["சோதனைக் கட்ட","கட்டம் 1","மருத்துவத்துக்கு முந்தைய"],mtrial:["இரட்டைக் குருட்டு","போலி மருந்து"],
    plac:["போலி மருந்து"],ppl:["பேர்","நோயாளி"]},
  kn:{law:["ಔಷಧ ಪರೀಕ್ಷೆ","ಕ್ಲಿನಿಕಲ್ ಪರೀಕ್ಷೆ","ಪ್ಲಸೀಬೊ","ದ್ವಿ ಅಂಧ","ನೋವು ನಿವಾರಕ","ಹೊಸ ಔಷಧಿ"],
    ex:{willow:["ವಿಲೋ","ಸಸ್ಯಗಳಿಂದ ಔಷಧಿ"],mould:["ಪೆನಿಸಿಲಿನ್","ಫ್ಲೆಮಿಂಗ್","ಬೂಸ್ಟು"],throat:["ಗಂಟಲು ನೋವು","ಪ್ರತಿಜೀವಕವೇ"],superbug:["ಸೂಪರ್‌ಬಗ್","ಎಂಆರ್‌ಎಸ್‌ಎ","ನಿರೋಧಕ ಬ್ಯಾಕ್ಟೀರಿಯಾ"],phases:["ಪರೀಕ್ಷೆಯ ಹಂತ","ಹಂತ 1","ಕ್ಲಿನಿಕಲ್ ಪೂರ್ವ"],bp:["ರಕ್ತದೊತ್ತಡ","ದ್ವಿ ಅಂಧ","ಪ್ಲಸೀಬೊ"]},
    param:{},
    dg:["ಪ್ಲಸೀಬೊ","ದ್ವಿ ಅಂಧ","ಕ್ಲಿನಿಕಲ್ ಪರೀಕ್ಷೆ","ನೋವು ನಿವಾರಕ","ಸೂಪರ್‌ಬಗ್","ಎಂಆರ್‌ಎಸ್‌ಎ","ಸಸ್ಯಗಳಿಂದ ಔಷಧಿ"],
    msource:["ಸಸ್ಯಗಳಿಂದ","ವಿಲೋ","ಪೆನಿಸಿಲಿನ್","ಬೂಸ್ಟು"],mabx:["ನೋವು ನಿವಾರಕ","ಗಂಟಲು ನೋವು"],mresist:["ಸೂಪರ್‌ಬಗ್","ಎಂಆರ್‌ಎಸ್‌ಎ","ನಿರೋಧಕ"],mphases:["ಪರೀಕ್ಷೆಯ ಹಂತ","ಹಂತ 1","ಕ್ಲಿನಿಕಲ್ ಪೂರ್ವ"],mtrial:["ದ್ವಿ ಅಂಧ","ಪ್ಲಸೀಬೊ"],
    plac:["ಪ್ಲಸೀಬೊ"],ppl:["ಜನ","ರೋಗಿ"]}
}
});
})(window.TB);
