// Data Science Pipeline (collect, clean, filter, group, visualise; metadata; patterns vs causation) — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='datasci', tx=TB.tr(ID);
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
const fr=x=>x-Math.floor(x), hu=(i,k)=>fr(Math.sin(i*12.9898+k*78.233+0.5)*43758.5453);
const GEN=[['g.story',0.34,'#ff8a65'],['g.sci',0.24,'#4fc3f7'],['g.comic',0.2,'#aed581'],['g.hist',0.13,'#ffd54f'],['g.poem',0.09,'#ba68c8']];
const STG=['c.s1','c.s2','c.s3','c.s4','c.s5'];
const stages=(r,id)=>{ if(id==='weather') return [r.n,r.good,r.day,r.days];
  if(id==='library') return [r.n,r.good,r.c9,5]; if(id==='icecream') return [r.n,r.good,r.good,r.good]; return [r.n,r.good,r.rain,2]; };
const rIce=r=>{ const m=clamp(r.good,3,200); let sx=0,sy=0,sxx=0,syy=0,sxy=0;
  for(let i=0;i<m;i++){ const T=18+20*hu(i,1), x=T*12+(hu(i,2)-0.5)*(60+3*r.e), y=T*0.5+(hu(i,3)-0.5)*(6+0.3*r.e); sx+=x; sy+=y; sxx+=x*x; syy+=y*y; sxy+=x*y; }
  const cv=sxy/m-sx*sy/m/m, vx=sxx/m-sx*sx/m/m, vy=syy/m-sy*sy/m/m; return vx>0&&vy>0?cv/Math.sqrt(vx*vy):0; };
TB.topic({
id:ID, subj:'math', ord:125, short:'📥 → 🧹 → 🔍 → 📊',
hint:[],
route:[{re:'data science|data pipeline|clean(ing)? (the )?data|data cleaning|filter(ing)? (the )?data|large data ?sets?|big data|metadata|lurking variable|data collection method|ciencia de datos|limpieza de datos|metadatos|variable oculta|डेटा विज्ञान|आँकड़ा विज्ञान|मेटाडेटा|దత్తాంశ శాస్త్రం|దత్తాంశ శుద్ధి|மெட்டாடேட்டா|தரவு அறிவியல்|தரவுத் தூய்மை|ದತ್ತಾಂಶ ವಿಜ್ಞಾನ|ಮೆಟಾಡೇಟಾ',s:16}],
formula:'rows kept = rows × (1 − bad %) → filter → group → chart',
params:{ n:{l:'p.n',u:'',min:10,max:100000,step:10}, e:{l:'p.e',u:'%',min:0,max:50,step:1} },
examples:[
  {id:'weather',set:{n:8760,e:2}},
  {id:'library',set:{n:1200,e:5}},
  {id:'icecream',set:{n:90,e:10}},
  {id:'bus',set:{n:5000,e:8}}
],
calc(p){ const n=Math.round(clamp(+p.n||10,10,100000)), e=clamp(Math.round(+p.e||0),0,50), bad=Math.round(n*e/100), good=n-bad;
  const rawMean=good>0?(good*28-bad*999)/n:-999;
  return {n,e,bad,good,rawMean,day:Math.round(good/2),days:Math.max(1,Math.round(n/24)),c9:Math.round(good/4),rain:Math.round(good*0.3),dry:good-Math.round(good*0.3)}; },
vals(p,r,ex){ const id=ex.id;
  if(id==='weather') return [[tx('v.raw'),fmt(r.n)],[tx('v.bad'),fmt(r.bad)],[tx('v.mraw'),fmt(r.rawMean,1)+' °C'],[tx('v.mclean'),'28 °C']];
  if(id==='library') return [[tx('v.raw'),fmt(r.n)],[tx('v.dup'),fmt(r.bad)],[tx('v.c9'),fmt(r.c9)],[tx('v.top'),tx('g.story')]];
  if(id==='icecream') return [[tx('v.days'),fmt(r.n)],[tx('v.miss'),fmt(r.bad)],['r',fmt(rIce(r),2)],[tx('v.lurk'),tx('c.temp')]];
  return [[tx('v.trips'),fmt(r.n)],[tx('v.nogps'),fmt(r.bad)],[tx('v.rain'),'40 %'],[tx('v.dry'),'15 %']]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), out=[], f=fmt, id=['weather','library','icecream','bus'].includes(ex.id)?ex.id:'weather', n=f(r.n), b=f(r.bad), e=f(r.e), g=f(r.good), Q=Math.abs(r.n*r.e/100-r.bad)<1e-9?'=':'≈';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('i_'+id,{n,e}));
  out.push(S('steps'));
  out.push(S(Q==='≈'?'badW':'bad',{n,e,Q,b,g}));
  out.push(id==='weather'?(r.bad?S('wx',{m:f(r.rawMean,1)}):S('wx0')):id==='library'?S('lib',{c:f(r.c9)}):id==='icecream'?S('ice',{r:f(rIce(r),2)}):S('bus',{k:f(r.rain)}));
  out.push(S(id==='weather'?'tryW':'tryN'));
  return out; },
talk(p,r,ex){ const id=ex.id, v={n:fmt(r.n),b:fmt(r.bad),e:fmt(r.e),g:fmt(r.good),m:fmt(r.rawMean,1),d:fmt(r.day),c:fmt(r.c9),r:fmt(rIce(r),2),k:fmt(r.rain)};
  return [tx('t1.'+id,v),tx('t2.'+id,v),tx('t3'),tx('t4'),tx('t5'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, ink=THEME.ink, st=stages(r,id);
  sky(c,W,H);
  label(c,tx('ex.'+id),300,24,THEME.gold,17);
  const act=done?4:Math.floor(t*0.7)%5;
  // pipeline
  for(let i=0;i<5;i++){ const x=20+i*116, on=i<=act;
    c.fillStyle=i===act?THEME.gold:THEME.panel; rr(c,x,52,100,60,10); c.fill(); c.strokeStyle=on?THEME.gold:THEME.muted; c.lineWidth=2; rr(c,x,52,100,60,10); c.stroke();
    txt(c,['📥','🧹','🔍','🗂️','📊'][i]+' '+tx(STG[i]),x+50,72,i===act?'#1e2240':ink,13,'center',94);
    txt(c,i<4?fmt(st[i]):'✔',x+50,96,i===act?'#1e2240':THEME.vel,13,'center',94);
    if(i<4) arrow(c,x+101,82,x+115,82,THEME.muted,'',3); }
  // moving dots through the pipeline
  if(!done) for(let j=0;j<10;j++){ const ph=fr(t*0.25+j/10), x=24+ph*560, drop=id!=='icecream'&&hu(j,4)<r.e/100*3&&ph>0.26; if(drop) continue; c.fillStyle=THEME.vel; c.beginPath(); c.arc(x,124,4,0,7); c.fill(); }
  // chart panel
  const x0=40, y0=160, w=540, h=330;
  c.fillStyle=THEME.panel; rr(c,x0-20,y0-10,w+40,h+30,12); c.fill();
  const show=act>=3?1:0.35;
  c.globalAlpha=show;
  if(id==='weather'){ const pts=7, base=y0+h-30, top=y0+30;
    c.strokeStyle=THEME.muted; c.lineWidth=1; c.beginPath(); c.moveTo(x0,base); c.lineTo(x0+w,base); c.stroke();
    const yT=v=>base-(v-20)/16*(base-top);
    c.strokeStyle=THEME.fric; c.lineWidth=3; c.beginPath(); for(let i=0;i<pts;i++){ const v=28+4*Math.sin(i*0.9)+(hu(i,5)-0.5)*2, x=x0+30+i*(w-60)/(pts-1); if(i) c.lineTo(x,yT(v)); else c.moveTo(x,yT(v)); c.fillStyle=THEME.fric; c.fillRect(x-3,yT(v)-3,6,6); } c.stroke();
    [20,28,36].forEach(v=>txt(c,v+' °C',x0+4,yT(v),THEME.muted,11,'left'));
    if(r.bad>0){ c.globalAlpha=1; label(c,tx('c.bad',{b:fmt(r.bad)})+' → '+fmt(r.rawMean,1)+' °C',x0+w/2,base+18,THEME.force,14); }
  } else if(id==='library'){ const base=y0+h-30, bw=(w-40)/5;
    GEN.forEach(([k,f,col],i)=>{ const v=Math.round(r.c9*f), hh=(base-y0-50)*f/0.34; c.fillStyle=col; c.fillRect(x0+20+i*bw+8,base-hh,bw-16,hh); txt(c,fmt(v),x0+20+(i+0.5)*bw,base-hh-12,ink,13); txt(c,tx(k),x0+20+(i+0.5)*bw,base+14,THEME.muted,12,'center',bw-4); });
  } else if(id==='icecream'){ const m=clamp(r.good,3,200), base=y0+h-30, left=x0+40;
    for(let i=0;i<m;i++){ const T=18+20*hu(i,1), xs=T*12+(hu(i,2)-0.5)*(60+3*r.e), ys=T*0.5+(hu(i,3)-0.5)*(6+0.3*r.e);
      const x=left+clamp((xs-180)/320,0,1)*(w-70), y=base-clamp((ys-6)/16,0,1)*(h-80); c.fillStyle=`hsl(${200-(T-18)*8},80%,55%)`; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }
    c.strokeStyle=THEME.muted; c.lineWidth=1; c.beginPath(); c.moveTo(left,y0+20); c.lineTo(left,base); c.lineTo(x0+w,base); c.stroke();
    txt(c,tx('c.ice'),x0+w/2,base+16,THEME.muted,12,'center',w); txt(c,tx('c.burn'),left+6,y0+14,THEME.muted,12,'left',300);
    c.globalAlpha=1; label(c,'r = '+fmt(rIce(r),2)+'  ·  '+tx('c.cause'),x0+w/2,y0+h-4,THEME.force,14);
  } else { const base=y0+h-30, bw=140;
    [[tx('c.rain'),0.4,THEME.vel],[tx('c.dry'),0.15,THEME.gold]].forEach(([l,f,col],i)=>{ const hh=(base-y0-60)*f/0.4, x=x0+120+i*200; c.fillStyle=col; c.fillRect(x,base-hh,bw,hh); txt(c,fmt(f*100)+' %',x+bw/2,base-hh-12,ink,14); txt(c,l,x+bw/2,base+14,THEME.muted,12,'center',bw+40); });
    txt(c,tx('c.late'),x0+10,y0+14,THEME.muted,12,'left',300);
  }
  c.globalAlpha=1;
  // pseudo-code panel
  c.fillStyle=THEME.panel; rr(c,612,150,334,340,12); c.fill();
  txt(c,tx('c.code'),626,168,THEME.muted,13,'left',300);
  for(let i=1;i<=5;i++){ const on=i-1===act; if(on){ c.fillStyle='rgba(255,201,77,0.25)'; c.fillRect(616,178+(i-1)*58,326,54); }
    txt(c,i+'',630,205+(i-1)*58,THEME.muted,13,'left');
    const s=tx('k.'+id+i); txt(c,s,650,205+(i-1)*58,on?THEME.gold:ink,14,'left',288); }
  txt(c,tx('c.note'),779,505,THEME.muted,12,'center',330);
},
problems(p,r,ex){
  const id=ex.id; let cur;
  if(id==='weather') cur={from:true,q:tx('q1.weather',{n:fmt(r.n),b:fmt(r.bad)}),steps:[`(${fmt(r.good)} × 28 + ${fmt(r.bad)} × (−999)) ÷ ${fmt(r.n)} = ${fmt(r.rawMean,1)} °C`,tx('s1w',{g:fmt(r.good)})],ans:tx('a1w',{m:fmt(r.rawMean,1)})};
  else if(id==='library') cur={from:true,q:tx('q1.library',{n:fmt(r.n),e:fmt(r.e)}),steps:[`${fmt(r.n)} − ${fmt(r.bad)} = ${fmt(r.good)}`,`${fmt(r.good)} ÷ 4 = ${fmt(r.c9)}`,`${fmt(r.c9)} × 0.34 = ${fmt(Math.round(r.c9*0.34))}`],ans:tx('a1l',{c:fmt(r.c9),s:fmt(Math.round(r.c9*0.34))})};
  else if(id==='icecream') cur={from:true,q:tx('q1.icecream',{n:fmt(r.n),r:fmt(rIce(r),2)}),steps:[tx('s1i'),tx('s1j')],ans:tx('a1i')};
  else cur={from:true,q:tx('q1.bus',{n:fmt(r.n),e:fmt(r.e)}),steps:[`${fmt(r.n)} − ${fmt(r.bad)} = ${fmt(r.good)}`,`${fmt(r.good)} × 0.3 = ${fmt(r.rain)}`,`${fmt(r.rain)} × 0.4 = ${fmt(Math.round(r.rain*0.4))}`],ans:tx('a1b',{k:fmt(r.rain),l:fmt(Math.round(r.rain*0.4))})};
  const n2=pick([100,200,500]), b2=pick([1,2,4,5]), m2=pick([20,25,30]), raw2=(m2*(n2-b2)-999*b2)/n2;
  const q2={q:tx('q2',{n:n2,b:b2,m:m2}),steps:[`(${n2-b2} × ${m2} + ${b2} × (−999)) ÷ ${n2} = ${fmt(raw2,2)}`,tx('s2')],ans:tx('a2',{x:fmt(raw2,2),m:m2})};
  const n3=pick([2000,5000,12000]), a3=pick([50,40,25]), b3=pick([20,30,10]), k3=n3*a3/100*b3/100;
  const q3={q:tx('q3',{n:n3,a:a3,b:b3}),steps:[`${n3} × ${a3} % = ${fmt(n3*a3/100)}`,`${fmt(n3*a3/100)} × ${b3} % = ${fmt(k3)}`],ans:tx('a3',{k:fmt(k3)})};
  const w4=pick([0,1,2]);
  const q4={q:tx('q4.'+w4),steps:[tx('s4a'),tx('s4b')],ans:tx('a4.'+w4)};
  const w5=pick([0,1,2]);
  const q5={q:tx('q5.'+w5),steps:[tx('s5a'),tx('s5b')],ans:tx('a5.'+w5)};
  const w6=pick([0,1,2]);
  const q6={q:tx('q6.'+w6),steps:[tx('s6a'),tx('s6b')],ans:tx('a6.'+w6)};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const low=x.raw.toLowerCase(); let gotN=false;
  nums.forEach(n=>{ if(n.kind) return; const aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').slice(0,4);
    if(/^\s*%/.test(aft)){ n.kind='used'; setP('e',n.v); return; }
    if(!gotN){ n.kind='used'; gotN=true; setP('n',n.v); } }); },
tests:[
  ["en","data science pipeline: clean 8760 weather station readings, 2% bad values","weather",{"n":8760,"e":2}],
  ["en","library loans data: metadata, group by genre, 1200 records","library",{"n":1200}],
  ["en","data science: lurking variable behind ice cream sales and sunburn data, 90 days","icecream",{"n":90}],
  ["en","data collection method to support a claim: bus GPS logs, 5000 trips","bus",{"n":5000}],
  ["es","ciencia de datos: limpieza de datos de una estación meteorológica","weather",{}],
  ["es","ciencia de datos: variable oculta entre helados y quemaduras de sol","icecream",{}],
  ["hi","डेटा विज्ञान: पुस्तकालय के आँकड़े, मेटाडेटा, विधा के अनुसार","library",{}],
  ["hi","आँकड़ा विज्ञान: मौसम केंद्र के 8760 माप, 2 % ग़लत","weather",{"n":8760,"e":2}],
  ["te","దత్తాంశ శాస్త్రం: ఐస్‌క్రీమ్ అమ్మకాలు, ఎండదెబ్బ, సహసంబంధం కారణం కాదు","icecream",{}],
  ["te","దత్తాంశ శాస్త్రం: బస్ జీపీఎస్ రికార్డులు, 5000 ప్రయాణాలు","bus",{"n":5000}],
  ["ta","தரவு அறிவியல்: வானிலை நிலையத் தரவைத் தூய்மைப்படுத்து","weather",{}],
  ["ta","தரவு அறிவியல்: நூலகக் கடன் பதிவுகள், மெட்டாடேட்டா","library",{}],
  ["kn","ದತ್ತಾಂಶ ವಿಜ್ಞಾನ: ಬಸ್ ಜಿಪಿಎಸ್ ದಾಖಲೆಗಳು","bus",{}],
  ["kn","ದತ್ತಾಂಶ ವಿಜ್ಞಾನ: ಐಸ್‌ಕ್ರೀಮ್ ಮಾರಾಟ ಮತ್ತು ಬಿಸಿಲಿನ ಸುಡು","icecream",{}]
],
i18n:{
 en:{
  "sw.i_weather":"A weather station saved {n} hourly temperature readings. {e}% of them are the error code −999 (a broken sensor, not a real temperature).","sw.i_library":"The school library log has {n} loan records, but {e}% are copies made when a book was scanned twice.","sw.i_icecream":"For {n} days, a town recorded ice creams sold and sunburn cases. {e}% of the days have missing values.","sw.i_bus":"A bus company logged {n} trips by GPS. {e}% of trips lost their GPS signal. Are buses late more often in rain?","sw.steps":"Big data is too large to read by eye, so a program does it in steps: <b>collect</b>, <b>clean</b> (remove bad rows), <b>filter</b> (keep what answers the question), <b>group</b>, then draw a <b>chart</b>.","sw.bad":"Bad rows: {n} × {e} ÷ 100 {Q} {b}. After cleaning, {n} − {b} = <b>{g}</b> rows are left.","sw.badW":"Bad rows: {n} × {e} ÷ 100 {Q} {b} (whole rows). After cleaning, {n} − {b} = <b>{g}</b> rows are left.","sw.wx":"Left in, the −999 values drag the average down to {m} °C. Cleaned, the true average is <b>28 °C</b>: one bad value can hide the real pattern.","sw.wx0":"With no bad rows, the average is the true 28 °C.","sw.lib":"Keeping only class 9 leaves {c} loans. Grouping them by type shows <b>stories</b> are borrowed most. The record of who borrowed what (metadata, data about data) must be kept private.","sw.ice":"Sales and sunburn rise together (correlation r = {r}, near 1 means a strong link). But ice cream does not cause sunburn: <b>hot sunny days</b> cause both. Going together is not cause.","sw.bus":"Of the clean trips, {k} were on rainy days: 40% of those were late, against 15% on dry days. So buses are <b>late more often in rain</b>.","sw.tryW":"Try it: raise the \"bad or missing rows\" slider and watch the average before cleaning fall further from 28 °C.","sw.tryN":"Try it: change the number of rows and see that the program does the same steps for 100 rows or 100,000.",
  "name":"Data Science: Collect, Clean, Filter and Visualise",
  "fsub":"a program turns a large raw data set into a picture: collect → clean bad rows → filter → group and sort → visualise; metadata tells where each row came from",
  "idea":"Large data sets are too big to read by eye, so we write programs that process them: remove impossible or missing values, keep the rows that answer our question, group and sort, then draw a chart. A pattern in data shows that things go together; it does not by itself show that one causes the other.",
  "p.n":"number of rows","p.e":"bad or missing rows",
  "ex.weather":"🌡️ Weather station readings","ex.library":"📚 School library loans","ex.icecream":"🍦 Ice cream and sunburn","ex.bus":"🚌 Bus GPS logs: late in rain?",
  "v.raw":"raw rows","v.bad":"impossible values (−999)","v.mraw":"mean before cleaning","v.mclean":"mean after cleaning","v.dup":"duplicate rows","v.c9":"class 9 loans","v.top":"top genre","v.days":"days","v.miss":"missing days","v.lurk":"lurking variable","v.trips":"trips","v.nogps":"trips without GPS","v.rain":"late on rainy days","v.dry":"late on dry days",
  "c.s1":"collect","c.s2":"clean","c.s3":"filter","c.s4":"group","c.s5":"chart","c.code":"step-through code","c.note":"each step is a rule a program repeats on every row",
  "c.bad":"{b} bad rows left in","c.ice":"ice creams sold per day →","c.burn":"↑ sunburn cases","c.cause":"together ≠ cause","c.temp":"temperature","c.rain":"rainy days","c.dry":"dry days","c.late":"share of late trips",
  "g.story":"stories","g.sci":"science","g.comic":"comics","g.hist":"history","g.poem":"poems",
  "k.weather1":"rows ← read station file","k.weather2":"remove rows with temp = −999","k.weather3":"keep rows from 6 am to 6 pm","k.weather4":"group rows by day, find the mean","k.weather5":"draw a line chart of 7 days",
  "k.library1":"loans ← read library log","k.library2":"remove duplicate loans","k.library3":"keep loans where class = 9","k.library4":"count loans per genre, sort","k.library5":"draw a bar chart",
  "k.icecream1":"days ← read shop sales and clinic data","k.icecream2":"remove days with missing values","k.icecream3":"keep summer days","k.icecream4":"pair sales with sunburn cases","k.icecream5":"draw a scatter plot, find r",
  "k.bus1":"trips ← read GPS logs","k.bus2":"remove trips with no GPS signal","k.bus3":"split trips: rainy or dry","k.bus4":"find % late in each group","k.bus5":"draw two bars and compare",
  "t1.weather":"{n} hourly readings; {b} are the error code −999. Left in, they drag the mean to {m} °C. Cleaning first gives the true 28 °C.",
  "t1.library":"{n} loan records; {b} are duplicates from a double scan. After cleaning and keeping class 9 only, {c} loans remain to group by genre.",
  "t1.icecream":"Over {n} days, ice cream sales and sunburn cases rise together: r = {r}. Ice cream does not cause sunburn: hot sunny days drive both.",
  "t1.bus":"{n} trips; {b} lost GPS and are removed. Of the rest, {k} were on rainy days, and 40 % of those were late against 15 % on dry days.",
  "t2.weather":"Clean before you calculate: one impossible value can hide a whole pattern. Programs check every row against a rule, such as −50 ≤ temp ≤ 60.",
  "t2.library":"Metadata is data about data: when the loan happened, which class, which book. It lets us filter and group, and it must be kept private.",
  "t2.icecream":"A third (lurking) variable, temperature, links the two. Only a randomised experiment can show cause; observational data shows association.",
  "t2.bus":"Choosing a collection method: GPS logs measure every trip and support a claim about lateness; a rider survey gives opinions and may be biased.",
  "t3":"Ask: which rows would you remove, and why? Who decides what counts as bad data? Write the rule down so that others can check it.",
  "t4":"Scale: a program treats 100 rows and 1 000 000 rows the same way. Patterns that are invisible in 10 rows appear in a million.",
  "t5":"Before collecting, ask what claim you want to test, then pick a method that measures it: sensors, logs, surveys or an experiment.",
  "t6":"Data about people needs care: collect only what you need, remove names, and keep it secure.",
  "q1.weather":"On the board: {n} readings, {b} of them −999 (error code), the true readings average 28 °C. What mean does a program report if it skips cleaning?",
  "s1w":"After cleaning: mean of the {g} good rows = 28 °C","a1w":"{m} °C before cleaning; 28 °C after",
  "q1.library":"On the board: {n} loans, {e} % duplicates. One quarter of the rest are class 9, and 34 % of those are stories. How many class 9 story loans?",
  "a1l":"{c} class 9 loans, {s} stories",
  "q1.icecream":"On the board: {n} days give r = {r} between ice cream sales and sunburn. Does eating ice cream cause sunburn?",
  "s1i":"Both rise on hot, sunny days: temperature is a lurking variable.","s1j":"The data is observational, not an experiment.","a1i":"No: association, not causation",
  "q1.bus":"On the board: {n} trips, {e} % without GPS. 30 % of the rest are on rainy days and 40 % of those are late. How many late rainy trips?",
  "a1b":"{k} rainy trips, {l} late",
  "q2":"{n} sensor readings: {b} of them are the error code −999, the rest average {m}. What mean do you get if you forget to clean?",
  "s2":"The bad rows pull the mean far down, so clean first.","a2":"{x} instead of {m}",
  "q3":"A data set has {n} rows. A filter keeps {a} %, then a second filter keeps {b} % of those. How many rows are left?","a3":"{k} rows",
  "q4.0":"A phone photo file stores the picture plus the time, the date and the camera model. Which part is metadata?",
  "q4.1":"A song file has the sound plus title, singer and length. Which part is metadata?",
  "q4.2":"A library loan row says: book, date, class. A program counts loans by month. Which column does it use?",
  "s4a":"Metadata describes the data: when, where, who, how.","s4b":"It helps us search, filter and group large data sets.",
  "a4.0":"time, date and camera model","a4.1":"title, singer and length","a4.2":"the date column (metadata)",
  "q5.0":"Towns with more fire engines have more fire damage. Do fire engines cause damage?","q5.1":"Students who sleep more get higher marks. Does the data prove sleep raises marks?","q5.2":"Cities with more trees have fewer hospital visits. Do trees cause health?",
  "s5a":"Look for a lurking variable that drives both.","s5b":"Only a randomised experiment can show cause.",
  "a5.0":"No: bigger fires bring more engines and more damage","a5.1":"No: association only; other habits may matter","a5.2":"No: richer, greener cities may differ in many ways",
  "q6.0":"Claim: the new crossing makes cars slower. Which collection method supports it best: survey, speed sensor, or opinion poll?",
  "q6.1":"Claim: students use the library more in exam weeks. Best data: loan logs, a survey of 10 friends, or a guess?",
  "q6.2":"Claim: a fertiliser increases yield. Best method: compare farms that chose it, or a randomised experiment?",
  "s6a":"Pick a method that measures the claim directly.","s6b":"Large, unbiased data beats a few opinions.",
  "a6.0":"speed sensor data","a6.1":"loan logs","a6.2":"a randomised experiment"
 },
 es:{
  "sw.i_weather":"Una estación meteorológica guardó {n} lecturas de temperatura, una por hora. El {e}% son el código de error −999 (un sensor roto, no una temperatura real).","sw.i_library":"El registro de la biblioteca escolar tiene {n} préstamos, pero el {e}% son copias hechas cuando un libro se escaneó dos veces.","sw.i_icecream":"Durante {n} días, un pueblo anotó los helados vendidos y los casos de quemaduras de sol. El {e}% de los días tienen datos que faltan.","sw.i_bus":"Una empresa de autobuses registró {n} viajes por GPS. El {e}% de los viajes perdió la señal de GPS. ¿Llegan tarde los autobuses más a menudo con lluvia?","sw.steps":"Los grandes datos son demasiados para leerlos a ojo, así que un programa lo hace por pasos: <b>recoger</b>, <b>limpiar</b> (quitar filas malas), <b>filtrar</b> (quedarse con lo que responde la pregunta), <b>agrupar</b> y luego dibujar un <b>gráfico</b>.","sw.bad":"Filas malas: {n} × {e} ÷ 100 {Q} {b}. Después de limpiar quedan {n} − {b} = <b>{g}</b> filas.","sw.badW":"Filas malas: {n} × {e} ÷ 100 {Q} {b} (filas enteras). Después de limpiar quedan {n} − {b} = <b>{g}</b> filas.","sw.wx":"Si se dejan, los valores −999 bajan el promedio a {m} °C. Con los datos limpios, el promedio real es <b>28 °C</b>: un solo valor malo puede esconder el patrón real.","sw.wx0":"Sin filas malas, el promedio es el verdadero, 28 °C.","sw.lib":"Si dejamos solo la clase 9, quedan {c} préstamos. Al agruparlos por tipo se ve que los <b>cuentos</b> son lo más prestado. El registro de quién pidió qué (metadatos, datos sobre los datos) debe mantenerse privado.","sw.ice":"Las ventas y las quemaduras suben juntas (correlación r = {r}; cerca de 1 significa una relación fuerte). Pero el helado no causa quemaduras: los <b>días calurosos y soleados</b> causan las dos cosas. Ir juntas no es ser la causa.","sw.bus":"De los viajes limpios, {k} fueron en días de lluvia: el 40% de esos llegó tarde, frente al 15% en días secos. Así que los autobuses <b>llegan tarde más a menudo con lluvia</b>.","sw.tryW":"Pruébalo: sube el control de \"filas malas o faltantes\" y mira cómo el promedio antes de limpiar se aleja más de 28 °C.","sw.tryN":"Pruébalo: cambia el número de filas y verás que el programa hace los mismos pasos para 100 filas o para 100,000.",
  "name":"Ciencia de datos: recoger, limpiar, filtrar y visualizar",
  "fsub":"un programa convierte un gran conjunto de datos en una imagen: recoger → limpiar filas malas → filtrar → agrupar y ordenar → visualizar; los metadatos dicen de dónde viene cada fila",
  "idea":"Los grandes conjuntos de datos no se pueden leer a ojo, así que escribimos programas que los procesan: quitan valores imposibles o faltantes, guardan las filas que responden a la pregunta, agrupan y ordenan, y dibujan un gráfico. Un patrón muestra que dos cosas van juntas; por sí solo no muestra que una cause la otra.",
  "p.n":"número de filas","p.e":"filas malas o faltantes",
  "ex.weather":"🌡️ Lecturas de una estación meteorológica","ex.library":"📚 Préstamos de la biblioteca","ex.icecream":"🍦 Helados y quemaduras de sol","ex.bus":"🚌 GPS de autobuses: ¿tarde con lluvia?",
  "v.raw":"filas en bruto","v.bad":"valores imposibles (−999)","v.mraw":"media antes de limpiar","v.mclean":"media tras limpiar","v.dup":"filas duplicadas","v.c9":"préstamos de 9.º","v.top":"género principal","v.days":"días","v.miss":"días sin datos","v.lurk":"variable oculta","v.trips":"viajes","v.nogps":"viajes sin GPS","v.rain":"tarde en días de lluvia","v.dry":"tarde en días secos",
  "c.s1":"recoger","c.s2":"limpiar","c.s3":"filtrar","c.s4":"agrupar","c.s5":"gráfico","c.code":"código paso a paso","c.note":"cada paso es una regla que el programa repite en cada fila",
  "c.bad":"quedan {b} filas malas","c.ice":"helados vendidos por día →","c.burn":"↑ casos de quemaduras","c.cause":"juntos ≠ causa","c.temp":"temperatura","c.rain":"días de lluvia","c.dry":"días secos","c.late":"proporción de viajes tarde",
  "g.story":"cuentos","g.sci":"ciencia","g.comic":"cómics","g.hist":"historia","g.poem":"poemas",
  "k.weather1":"filas ← leer archivo de la estación","k.weather2":"quitar filas con temp = −999","k.weather3":"guardar filas de 6 h a 18 h","k.weather4":"agrupar por día, hallar la media","k.weather5":"dibujar gráfico de líneas de 7 días",
  "k.library1":"préstamos ← leer registro","k.library2":"quitar préstamos duplicados","k.library3":"guardar préstamos de 9.º","k.library4":"contar por género, ordenar","k.library5":"dibujar gráfico de barras",
  "k.icecream1":"días ← leer ventas y datos de la clínica","k.icecream2":"quitar días con valores faltantes","k.icecream3":"guardar días de verano","k.icecream4":"emparejar ventas y quemaduras","k.icecream5":"dibujar dispersión, hallar r",
  "k.bus1":"viajes ← leer registros GPS","k.bus2":"quitar viajes sin señal GPS","k.bus3":"separar: lluvia o seco","k.bus4":"hallar % tarde en cada grupo","k.bus5":"dibujar dos barras y comparar",
  "t1.weather":"{n} lecturas por hora; {b} son el código de error −999. Si se dejan, bajan la media a {m} °C. Limpiar primero da los 28 °C reales.",
  "t1.library":"{n} préstamos; {b} son duplicados por escanear dos veces. Tras limpiar y guardar solo 9.º, quedan {c} préstamos para agrupar por género.",
  "t1.icecream":"En {n} días, las ventas de helados y las quemaduras suben juntas: r = {r}. El helado no causa quemaduras: los días calurosos y soleados causan ambas.",
  "t1.bus":"{n} viajes; {b} perdieron el GPS y se quitan. Del resto, {k} fueron en días de lluvia y el 40 % de ellos llegó tarde, frente al 15 % en días secos.",
  "t2.weather":"Limpia antes de calcular: un valor imposible puede ocultar todo un patrón. Los programas comprueban cada fila con una regla, como −50 ≤ temp ≤ 60.",
  "t2.library":"Los metadatos son datos sobre los datos: cuándo fue el préstamo, qué curso, qué libro. Permiten filtrar y agrupar, y deben mantenerse privados.",
  "t2.icecream":"Una tercera variable (oculta), la temperatura, une las dos. Solo un experimento aleatorio muestra causa; los datos observacionales muestran asociación.",
  "t2.bus":"Elegir el método: los registros GPS miden cada viaje y apoyan una afirmación sobre retrasos; una encuesta a pasajeros da opiniones y puede tener sesgo.",
  "t3":"Pregunta: ¿qué filas quitarías y por qué? ¿Quién decide qué son datos malos? Escribe la regla para que otros la comprueben.",
  "t4":"Escala: un programa trata igual 100 filas que 1 000 000. Patrones invisibles en 10 filas aparecen en un millón.",
  "t5":"Antes de recoger, pregúntate qué afirmación quieres comprobar y elige un método que la mida: sensores, registros, encuestas o un experimento.",
  "t6":"Los datos sobre personas requieren cuidado: recoge solo lo necesario, quita los nombres y guárdalos de forma segura.",
  "q1.weather":"En la pizarra: {n} lecturas, {b} de ellas −999 (código de error); las lecturas reales promedian 28 °C. ¿Qué media da un programa que no limpia?",
  "s1w":"Tras limpiar: media de las {g} filas buenas = 28 °C","a1w":"{m} °C antes de limpiar; 28 °C después",
  "q1.library":"En la pizarra: {n} préstamos, {e} % duplicados. Una cuarta parte del resto es de 9.º y el 34 % de esos son cuentos. ¿Cuántos préstamos de cuentos de 9.º?",
  "a1l":"{c} préstamos de 9.º, {s} cuentos",
  "q1.icecream":"En la pizarra: {n} días dan r = {r} entre ventas de helados y quemaduras. ¿Comer helado causa quemaduras?",
  "s1i":"Ambas suben en días calurosos y soleados: la temperatura es una variable oculta.","s1j":"Los datos son observacionales, no un experimento.","a1i":"No: asociación, no causalidad",
  "q1.bus":"En la pizarra: {n} viajes, {e} % sin GPS. El 30 % del resto es en días de lluvia y el 40 % de esos llega tarde. ¿Cuántos viajes tarde con lluvia?",
  "a1b":"{k} viajes con lluvia, {l} tarde",
  "q2":"{n} lecturas de un sensor: {b} son el código −999 y el resto promedia {m}. ¿Qué media obtienes si olvidas limpiar?",
  "s2":"Las filas malas bajan mucho la media; limpia primero.","a2":"{x} en vez de {m}",
  "q3":"Un conjunto tiene {n} filas. Un filtro guarda el {a} % y otro guarda el {b} % de esas. ¿Cuántas filas quedan?","a3":"{k} filas",
  "q4.0":"Una foto del teléfono guarda la imagen más la hora, la fecha y el modelo de cámara. ¿Qué parte son metadatos?",
  "q4.1":"Un archivo de canción tiene el sonido más título, cantante y duración. ¿Qué parte son metadatos?",
  "q4.2":"Una fila de préstamo dice: libro, fecha, curso. Un programa cuenta préstamos por mes. ¿Qué columna usa?",
  "s4a":"Los metadatos describen los datos: cuándo, dónde, quién, cómo.","s4b":"Ayudan a buscar, filtrar y agrupar grandes conjuntos de datos.",
  "a4.0":"la hora, la fecha y el modelo de cámara","a4.1":"título, cantante y duración","a4.2":"la columna de fecha (metadatos)",
  "q5.0":"Los pueblos con más camiones de bomberos tienen más daños por incendio. ¿Los camiones causan daños?","q5.1":"Los alumnos que duermen más sacan mejores notas. ¿Los datos prueban que dormir sube las notas?","q5.2":"Las ciudades con más árboles tienen menos visitas al hospital. ¿Los árboles causan salud?",
  "s5a":"Busca una variable oculta que mueva a las dos.","s5b":"Solo un experimento aleatorio puede mostrar causa.",
  "a5.0":"No: los incendios grandes traen más camiones y más daños","a5.1":"No: solo asociación; pueden influir otros hábitos","a5.2":"No: las ciudades más ricas y verdes difieren en muchas cosas",
  "q6.0":"Afirmación: el nuevo paso de peatones hace que los coches vayan más lentos. ¿Qué método la apoya mejor: encuesta, sensor de velocidad u opinión?",
  "q6.1":"Afirmación: los alumnos usan más la biblioteca en semanas de exámenes. Mejores datos: registros de préstamos, encuesta a 10 amigos o una suposición?",
  "q6.2":"Afirmación: un abono aumenta la cosecha. Mejor método: comparar granjas que lo eligieron o un experimento aleatorio?",
  "s6a":"Elige un método que mida la afirmación directamente.","s6b":"Muchos datos sin sesgo valen más que unas pocas opiniones.",
  "a6.0":"datos del sensor de velocidad","a6.1":"registros de préstamos","a6.2":"un experimento aleatorio"
 },
 hi:{
  "sw.i_weather":"एक मौसम केंद्र ने हर घंटे के {n} तापमान माप सहेजे। उनमें से {e}% त्रुटि कोड −999 हैं (खराब सेंसर, असली तापमान नहीं)।","sw.i_library":"स्कूल पुस्तकालय के रिकॉर्ड में {n} ऋण (उधार) दर्ज हैं, पर {e}% नकलें हैं जो किसी किताब के दो बार स्कैन होने से बनीं।","sw.i_icecream":"{n} दिनों तक एक कस्बे ने बिकी आइसक्रीम और धूप से जलन के मामले लिखे। {e}% दिनों के मान छूटे हुए हैं।","sw.i_bus":"एक बस कंपनी ने जीपीएस से {n} यात्राएँ दर्ज कीं। {e}% यात्राओं में जीपीएस सिग्नल खो गया। क्या बारिश में बसें ज़्यादा बार देर से आती हैं?","sw.steps":"बड़ा डेटा आँख से पढ़ने के लिए बहुत बड़ा होता है, इसलिए एक प्रोग्राम इसे चरणों में करता है: <b>इकट्ठा करना</b>, <b>साफ़ करना</b> (खराब पंक्तियाँ हटाना), <b>छाँटना</b> (जो प्रश्न का उत्तर दे वही रखना), <b>समूह बनाना</b>, फिर <b>चार्ट</b> बनाना।","sw.bad":"खराब पंक्तियाँ: {n} × {e} ÷ 100 {Q} {b}। सफ़ाई के बाद {n} − {b} = <b>{g}</b> पंक्तियाँ बचती हैं।","sw.badW":"खराब पंक्तियाँ: {n} × {e} ÷ 100 {Q} {b} (पूरी पंक्तियाँ)। सफ़ाई के बाद {n} − {b} = <b>{g}</b> पंक्तियाँ बचती हैं।","sw.wx":"अगर छोड़ दें, तो −999 वाले मान औसत को घटाकर {m} °C कर देते हैं। साफ़ करने पर असली औसत <b>28 °C</b> है: एक खराब मान असली पैटर्न छिपा सकता है।","sw.wx0":"कोई खराब पंक्ति न हो तो औसत असली 28 °C ही है।","sw.lib":"सिर्फ़ कक्षा 9 रखने पर {c} ऋण बचते हैं। प्रकार के अनुसार समूह बनाने पर दिखता है कि <b>कहानियाँ</b> सबसे ज़्यादा ली जाती हैं। किसने क्या लिया, इसका रिकॉर्ड (मेटाडेटा, डेटा के बारे में डेटा) निजी रखना ज़रूरी है।","sw.ice":"बिक्री और धूप से जलन साथ-साथ बढ़ते हैं (सहसंबंध r = {r}; 1 के पास का अर्थ है मज़बूत संबंध)। पर आइसक्रीम से धूप की जलन नहीं होती: <b>गर्म धूप वाले दिन</b> दोनों का कारण हैं। साथ-साथ होना कारण होना नहीं है।","sw.bus":"साफ़ यात्राओं में से {k} बारिश के दिन थीं: उनमें से 40% देर से आईं, जबकि सूखे दिनों में 15%। इसलिए बसें <b>बारिश में ज़्यादा बार देर से आती हैं</b>।","sw.tryW":"करके देखो: \"ग़लत या छूटी पंक्तियाँ\" वाला स्लाइडर बढ़ाओ और देखो कि सफ़ाई से पहले का औसत 28 °C से और दूर गिरता है।","sw.tryN":"करके देखो: पंक्तियों की संख्या बदलो और देखो कि प्रोग्राम 100 पंक्तियों या 100,000 के लिए वही चरण करता है।",
  "name":"डेटा विज्ञान: इकट्ठा करना, साफ़ करना, छाँटना, दिखाना",
  "fsub":"प्रोग्राम बड़े कच्चे आँकड़ों को चित्र में बदलता है: इकट्ठा → ग़लत पंक्तियाँ हटाना → छाँटना → समूह और क्रम → चित्र; मेटाडेटा बताता है हर पंक्ति कहाँ से आई",
  "idea":"बड़े आँकड़े आँख से नहीं पढ़े जा सकते, इसलिए हम प्रोग्राम लिखते हैं जो उन्हें संसाधित करें: असंभव या छूटे मान हटाएँ, हमारे प्रश्न वाली पंक्तियाँ रखें, समूह बनाएँ और क्रम दें, फिर आलेख बनाएँ। आँकड़ों में पैटर्न बताता है कि चीज़ें साथ चलती हैं; वह अकेले यह नहीं दिखाता कि एक दूसरे का कारण है।",
  "p.n":"पंक्तियों की संख्या","p.e":"ग़लत या छूटी पंक्तियाँ",
  "ex.weather":"🌡️ मौसम केंद्र के माप","ex.library":"📚 स्कूल पुस्तकालय के ऋण","ex.icecream":"🍦 आइसक्रीम और धूप से जलन","ex.bus":"🚌 बस जीपीएस: बारिश में देर?",
  "v.raw":"कच्ची पंक्तियाँ","v.bad":"असंभव मान (−999)","v.mraw":"सफ़ाई से पहले माध्य","v.mclean":"सफ़ाई के बाद माध्य","v.dup":"दोहरी पंक्तियाँ","v.c9":"कक्षा 9 के ऋण","v.top":"सबसे ऊपर विधा","v.days":"दिन","v.miss":"छूटे दिन","v.lurk":"छिपा चर","v.trips":"यात्राएँ","v.nogps":"बिना जीपीएस यात्राएँ","v.rain":"बारिश के दिन देर","v.dry":"सूखे दिन देर",
  "c.s1":"इकट्ठा","c.s2":"सफ़ाई","c.s3":"छँटाई","c.s4":"समूह","c.s5":"आलेख","c.code":"चरण-दर-चरण कोड","c.note":"हर चरण एक नियम है जो प्रोग्राम हर पंक्ति पर दोहराता है",
  "c.bad":"{b} ग़लत पंक्तियाँ बचीं","c.ice":"प्रतिदिन बिकी आइसक्रीम →","c.burn":"↑ धूप से जलन के मामले","c.cause":"साथ ≠ कारण","c.temp":"तापमान","c.rain":"बारिश के दिन","c.dry":"सूखे दिन","c.late":"देर वाली यात्राओं का भाग",
  "g.story":"कहानियाँ","g.sci":"विज्ञान","g.comic":"कॉमिक्स","g.hist":"इतिहास","g.poem":"कविताएँ",
  "k.weather1":"पंक्तियाँ ← केंद्र की फ़ाइल पढ़ो","k.weather2":"ताप = −999 वाली पंक्तियाँ हटाओ","k.weather3":"सुबह 6 से शाम 6 तक की पंक्तियाँ रखो","k.weather4":"दिन के अनुसार समूह, माध्य निकालो","k.weather5":"7 दिन का रेखा आलेख बनाओ",
  "k.library1":"ऋण ← पुस्तकालय रजिस्टर पढ़ो","k.library2":"दोहरे ऋण हटाओ","k.library3":"कक्षा = 9 वाले ऋण रखो","k.library4":"विधा के अनुसार गिनो, क्रम दो","k.library5":"दंड आलेख बनाओ",
  "k.icecream1":"दिन ← दुकान की बिक्री और क्लिनिक के आँकड़े पढ़ो","k.icecream2":"छूटे मान वाले दिन हटाओ","k.icecream3":"गर्मी के दिन रखो","k.icecream4":"बिक्री और जलन के मामले जोड़ो","k.icecream5":"प्रकीर्ण आलेख बनाओ, r निकालो",
  "k.bus1":"यात्राएँ ← जीपीएस रिकॉर्ड पढ़ो","k.bus2":"बिना जीपीएस संकेत वाली यात्राएँ हटाओ","k.bus3":"यात्राएँ बाँटो: बारिश या सूखा","k.bus4":"हर समूह में देर का % निकालो","k.bus5":"दो दंड बनाकर तुलना करो",
  "t1.weather":"{n} घंटेवार माप; {b} त्रुटि कोड −999 हैं। रहने दें तो माध्य {m} °C हो जाता है। पहले सफ़ाई करने पर सही 28 °C मिलता है।",
  "t1.library":"{n} ऋण रिकॉर्ड; {b} दो बार स्कैन से दोहरे हैं। सफ़ाई और केवल कक्षा 9 रखने के बाद {c} ऋण विधा के अनुसार समूह के लिए बचते हैं।",
  "t1.icecream":"{n} दिनों में आइसक्रीम बिक्री और जलन के मामले साथ बढ़ते हैं: r = {r}। आइसक्रीम जलन का कारण नहीं: गर्म धूप वाले दिन दोनों बढ़ाते हैं।",
  "t1.bus":"{n} यात्राएँ; {b} का जीपीएस छूटा, वे हटाई गईं। बाक़ी में {k} बारिश के दिन थीं, उनमें 40 % देर से, जबकि सूखे दिन 15 %।",
  "t2.weather":"गणना से पहले सफ़ाई करो: एक असंभव मान पूरा पैटर्न छिपा सकता है। प्रोग्राम हर पंक्ति को एक नियम से जाँचते हैं, जैसे −50 ≤ ताप ≤ 60।",
  "t2.library":"मेटाडेटा आँकड़ों के बारे में आँकड़े हैं: ऋण कब हुआ, कौन-सी कक्षा, कौन-सी किताब। इससे छाँटना और समूह बनाना होता है, और इसे निजी रखना ज़रूरी है।",
  "t2.icecream":"एक तीसरा (छिपा) चर, तापमान, दोनों को जोड़ता है। केवल यादृच्छिक प्रयोग कारण दिखा सकता है; प्रेक्षण आँकड़े केवल साहचर्य दिखाते हैं।",
  "t2.bus":"संग्रह विधि चुनना: जीपीएस रिकॉर्ड हर यात्रा मापते हैं और देर के दावे का समर्थन करते हैं; यात्रियों का सर्वे राय देता है और अभिनत हो सकता है।",
  "t3":"पूछो: तुम कौन-सी पंक्तियाँ हटाओगे, और क्यों? कौन तय करता है कि ग़लत आँकड़ा क्या है? नियम लिखो ताकि दूसरे जाँच सकें।",
  "t4":"पैमाना: प्रोग्राम 100 पंक्तियों और 10 लाख पंक्तियों को एक ही तरह संभालता है। जो पैटर्न 10 पंक्तियों में नहीं दिखते, वे 10 लाख में दिखते हैं।",
  "t5":"इकट्ठा करने से पहले पूछो कि कौन-सा दावा परखना है, फिर ऐसी विधि चुनो जो उसे मापे: संवेदक, रिकॉर्ड, सर्वे या प्रयोग।",
  "t6":"लोगों के आँकड़ों में सावधानी चाहिए: केवल ज़रूरी चीज़ें इकट्ठा करो, नाम हटाओ और सुरक्षित रखो।",
  "q1.weather":"बोर्ड पर: {n} माप, उनमें {b} त्रुटि कोड −999, सही मापों का औसत 28 °C। यदि प्रोग्राम सफ़ाई न करे तो कौन-सा माध्य बताएगा?",
  "s1w":"सफ़ाई के बाद: {g} सही पंक्तियों का माध्य = 28 °C","a1w":"सफ़ाई से पहले {m} °C; बाद में 28 °C",
  "q1.library":"बोर्ड पर: {n} ऋण, {e} % दोहरे। बाक़ी का एक चौथाई कक्षा 9 का है और उनमें 34 % कहानियाँ। कक्षा 9 के कितने कहानी ऋण?",
  "a1l":"कक्षा 9 के {c} ऋण, {s} कहानियाँ",
  "q1.icecream":"बोर्ड पर: {n} दिनों में आइसक्रीम बिक्री और जलन के बीच r = {r}। क्या आइसक्रीम खाने से धूप से जलन होती है?",
  "s1i":"दोनों गर्म धूप वाले दिनों में बढ़ते हैं: तापमान छिपा चर है।","s1j":"आँकड़े प्रेक्षण के हैं, प्रयोग के नहीं।","a1i":"नहीं: साहचर्य है, कारण नहीं",
  "q1.bus":"बोर्ड पर: {n} यात्राएँ, {e} % बिना जीपीएस। बाक़ी का 30 % बारिश के दिन और उनमें 40 % देर से। बारिश की कितनी यात्राएँ देर से?",
  "a1b":"बारिश की {k} यात्राएँ, {l} देर से",
  "q2":"{n} संवेदक माप: {b} त्रुटि कोड −999 हैं, बाक़ी का औसत {m}। सफ़ाई भूल जाओ तो माध्य कितना आएगा?",
  "s2":"ग़लत पंक्तियाँ माध्य बहुत नीचे खींचती हैं, इसलिए पहले सफ़ाई।","a2":"{m} की जगह {x}",
  "q3":"एक आँकड़ा समूह में {n} पंक्तियाँ हैं। एक छन्नी {a} % रखती है, फिर दूसरी उनमें से {b} % रखती है। कितनी पंक्तियाँ बचीं?","a3":"{k} पंक्तियाँ",
  "q4.0":"फ़ोन की फ़ोटो फ़ाइल चित्र के साथ समय, तारीख़ और कैमरे का मॉडल रखती है। कौन-सा भाग मेटाडेटा है?",
  "q4.1":"गीत की फ़ाइल में ध्वनि के साथ शीर्षक, गायक और अवधि है। कौन-सा भाग मेटाडेटा है?",
  "q4.2":"पुस्तकालय ऋण की पंक्ति: किताब, तारीख़, कक्षा। प्रोग्राम महीने के अनुसार ऋण गिनता है। वह कौन-सा स्तंभ लेता है?",
  "s4a":"मेटाडेटा आँकड़ों का वर्णन करता है: कब, कहाँ, किसने, कैसे।","s4b":"यह बड़े आँकड़ों को खोजने, छाँटने और समूह बनाने में मदद करता है।",
  "a4.0":"समय, तारीख़ और कैमरे का मॉडल","a4.1":"शीर्षक, गायक और अवधि","a4.2":"तारीख़ का स्तंभ (मेटाडेटा)",
  "q5.0":"जिन कस्बों में अधिक दमकल गाड़ियाँ हैं वहाँ आग से अधिक नुक़सान होता है। क्या दमकल नुक़सान का कारण है?","q5.1":"जो विद्यार्थी अधिक सोते हैं उनके अंक अधिक हैं। क्या आँकड़े सिद्ध करते हैं कि नींद अंक बढ़ाती है?","q5.2":"जिन शहरों में अधिक पेड़ हैं वहाँ अस्पताल कम जाना पड़ता है। क्या पेड़ स्वास्थ्य का कारण हैं?",
  "s5a":"ऐसा छिपा चर खोजो जो दोनों को चलाए।","s5b":"केवल यादृच्छिक प्रयोग कारण दिखा सकता है।",
  "a5.0":"नहीं: बड़ी आग अधिक गाड़ियाँ और अधिक नुक़सान लाती है","a5.1":"नहीं: केवल साहचर्य; दूसरी आदतें भी असर कर सकती हैं","a5.2":"नहीं: अमीर, हरे शहर कई बातों में अलग हो सकते हैं",
  "q6.0":"दावा: नया क्रॉसिंग कारों को धीमा करता है। कौन-सी विधि सबसे अच्छा समर्थन देगी: सर्वे, गति संवेदक या राय?",
  "q6.1":"दावा: परीक्षा के सप्ताह में विद्यार्थी पुस्तकालय अधिक इस्तेमाल करते हैं। सबसे अच्छे आँकड़े: ऋण रिकॉर्ड, 10 दोस्तों का सर्वे या अनुमान?",
  "q6.2":"दावा: एक उर्वरक उपज बढ़ाता है। सबसे अच्छी विधि: जिन खेतों ने उसे चुना उनकी तुलना, या यादृच्छिक प्रयोग?",
  "s6a":"ऐसी विधि चुनो जो दावे को सीधे मापे।","s6b":"बड़े, अनभिनत आँकड़े कुछ रायों से बेहतर हैं।",
  "a6.0":"गति संवेदक के आँकड़े","a6.1":"ऋण रिकॉर्ड","a6.2":"यादृच्छिक प्रयोग"
 },
 te:{
  "sw.i_weather":"ఒక వాతావరణ కేంద్రం గంటకోసారి {n} ఉష్ణోగ్రత కొలతలు నిల్వ చేసింది. వాటిలో {e}% దోష కోడ్ −999 (పాడైన సెన్సార్, నిజమైన ఉష్ణోగ్రత కాదు).","sw.i_library":"పాఠశాల గ్రంథాలయ రికార్డులో {n} రుణ నమోదులు ఉన్నాయి, కానీ {e}% ఒక పుస్తకం రెండుసార్లు స్కాన్ కావడం వల్ల వచ్చిన నకిలీలు.","sw.i_icecream":"{n} రోజుల పాటు ఒక పట్టణం అమ్మిన ఐస్‌క్రీమ్‌లు, ఎండదెబ్బ కేసులు నమోదు చేసింది. {e}% రోజుల విలువలు లేవు.","sw.i_bus":"ఒక బస్ కంపెనీ జీపీఎస్ ద్వారా {n} ప్రయాణాలు నమోదు చేసింది. {e}% ప్రయాణాల్లో జీపీఎస్ సిగ్నల్ పోయింది. వర్షంలో బస్సులు ఎక్కువసార్లు ఆలస్యమవుతాయా?","sw.steps":"పెద్ద దత్తాంశం కంటితో చదవడానికి చాలా పెద్దది, కాబట్టి ఒక ప్రోగ్రామ్ దాన్ని దశల్లో చేస్తుంది: <b>సేకరించడం</b>, <b>శుద్ధి చేయడం</b> (చెడ్డ వరుసలు తీసేయడం), <b>వడపోయడం</b> (ప్రశ్నకు జవాబిచ్చేవి ఉంచడం), <b>గుంపులు చేయడం</b>, తర్వాత <b>చిత్రం</b> గీయడం.","sw.bad":"చెడ్డ వరుసలు: {n} × {e} ÷ 100 {Q} {b}. శుద్ధి తర్వాత మిగిలేవి {n} − {b} = <b>{g}</b> వరుసలు.","sw.badW":"చెడ్డ వరుసలు: {n} × {e} ÷ 100 {Q} {b} (పూర్తి వరుసలు). శుద్ధి తర్వాత మిగిలేవి {n} − {b} = <b>{g}</b> వరుసలు.","sw.wx":"అలాగే ఉంచితే, −999 విలువలు సగటును {m} °C కి లాగుతాయి. శుద్ధి చేస్తే నిజమైన సగటు <b>28 °C</b>: ఒక్క చెడ్డ విలువ నిజమైన క్రమాన్ని దాచేయగలదు.","sw.wx0":"చెడ్డ వరుసలు లేకపోతే సగటు నిజమైన 28 °C.","sw.lib":"9వ తరగతిని మాత్రమే ఉంచితే {c} రుణాలు మిగులుతాయి. రకం ప్రకారం గుంపులు చేస్తే <b>కథలు</b> ఎక్కువగా తీసుకున్నారని తెలుస్తుంది. ఎవరు ఏది తీసుకున్నారో రికార్డు (మెటాడేటా, దత్తాంశం గురించి దత్తాంశం) గోప్యంగా ఉంచాలి.","sw.ice":"అమ్మకాలు, ఎండదెబ్బలు కలిసి పెరుగుతాయి (సహసంబంధం r = {r}; 1 కి దగ్గరగా అంటే బలమైన సంబంధం). కానీ ఐస్‌క్రీమ్ ఎండదెబ్బకు కారణం కాదు: <b>వేడి ఎండ రోజులు</b> రెండింటికీ కారణం. కలిసి జరగడం కారణం కావడం కాదు.","sw.bus":"శుద్ధి చేసిన ప్రయాణాల్లో {k} వర్షపు రోజుల్లో: వాటిలో 40% ఆలస్యం, పొడి రోజుల్లో 15%. కాబట్టి బస్సులు <b>వర్షంలో ఎక్కువసార్లు ఆలస్యమవుతాయి</b>.","sw.tryW":"ప్రయత్నించండి: \"చెడు లేదా తప్పిపోయిన వరుసలు\" స్లైడర్‌ను పెంచి, శుద్ధికి ముందు సగటు 28 °C నుంచి ఇంకా దూరం పడిపోవడం చూడండి.","sw.tryN":"ప్రయత్నించండి: వరుసల సంఖ్యను మార్చి, 100 వరుసలకైనా 100,000 కైనా ప్రోగ్రామ్ అవే దశలు చేస్తుందని చూడండి.",
  "name":"దత్తాంశ శాస్త్రం: సేకరణ, శుద్ధి, వడపోత, చిత్రీకరణ",
  "fsub":"ప్రోగ్రామ్ పెద్ద ముడి దత్తాంశాన్ని చిత్రంగా మారుస్తుంది: సేకరణ → చెడు వరుసలు తొలగింపు → వడపోత → సమూహం, క్రమం → చిత్రం; మెటాడేటా ప్రతి వరుస ఎక్కడి నుంచి వచ్చిందో చెబుతుంది",
  "idea":"పెద్ద దత్తాంశాన్ని కంటితో చదవలేం, కాబట్టి దాన్ని ప్రాసెస్ చేసే ప్రోగ్రామ్‌లు రాస్తాం: అసాధ్యమైన లేదా తప్పిపోయిన విలువలు తొలగిస్తాం, మన ప్రశ్నకు సరిపోయే వరుసలు ఉంచుతాం, సమూహాలు చేసి క్రమంలో పెడతాం, తర్వాత గ్రాఫ్ గీస్తాం. దత్తాంశంలో నమూనా విషయాలు కలిసి వెళ్తాయని చూపుతుంది; ఒకటి మరొకదానికి కారణమని అది మాత్రమే చూపదు.",
  "p.n":"వరుసల సంఖ్య","p.e":"చెడు లేదా తప్పిపోయిన వరుసలు",
  "ex.weather":"🌡️ వాతావరణ కేంద్రం కొలతలు","ex.library":"📚 పాఠశాల గ్రంథాలయ రుణాలు","ex.icecream":"🍦 ఐస్‌క్రీమ్, ఎండదెబ్బ","ex.bus":"🚌 బస్ జీపీఎస్: వర్షంలో ఆలస్యమా?",
  "v.raw":"ముడి వరుసలు","v.bad":"అసాధ్య విలువలు (−999)","v.mraw":"శుద్ధికి ముందు సగటు","v.mclean":"శుద్ధి తర్వాత సగటు","v.dup":"నకిలీ వరుసలు","v.c9":"9వ తరగతి రుణాలు","v.top":"అగ్ర శైలి","v.days":"రోజులు","v.miss":"తప్పిన రోజులు","v.lurk":"దాగిన చరరాశి","v.trips":"ప్రయాణాలు","v.nogps":"జీపీఎస్ లేని ప్రయాణాలు","v.rain":"వర్షం రోజుల్లో ఆలస్యం","v.dry":"పొడి రోజుల్లో ఆలస్యం",
  "c.s1":"సేకరణ","c.s2":"శుద్ధి","c.s3":"వడపోత","c.s4":"సమూహం","c.s5":"గ్రాఫ్","c.code":"దశలవారీ కోడ్","c.note":"ప్రతి దశ ప్రోగ్రామ్ ప్రతి వరుసపై మళ్లీ చేసే నియమం",
  "c.bad":"{b} చెడు వరుసలు మిగిలాయి","c.ice":"రోజుకు అమ్మిన ఐస్‌క్రీమ్‌లు →","c.burn":"↑ ఎండదెబ్బ కేసులు","c.cause":"కలిసి ≠ కారణం","c.temp":"ఉష్ణోగ్రత","c.rain":"వర్షం రోజులు","c.dry":"పొడి రోజులు","c.late":"ఆలస్య ప్రయాణాల వాటా",
  "g.story":"కథలు","g.sci":"విజ్ఞానం","g.comic":"కామిక్స్","g.hist":"చరిత్ర","g.poem":"కవితలు",
  "k.weather1":"వరుసలు ← కేంద్రం ఫైల్ చదువు","k.weather2":"ఉష్ణం = −999 వరుసలు తొలగించు","k.weather3":"ఉదయం 6 నుంచి సాయంత్రం 6 వరుసలు ఉంచు","k.weather4":"రోజువారీ సమూహం, సగటు కనుగొను","k.weather5":"7 రోజుల రేఖా గ్రాఫ్ గీయి",
  "k.library1":"రుణాలు ← గ్రంథాలయ రిజిస్టర్ చదువు","k.library2":"నకిలీ రుణాలు తొలగించు","k.library3":"తరగతి = 9 రుణాలు ఉంచు","k.library4":"శైలివారీగా లెక్కించు, క్రమం చెయ్యి","k.library5":"కమ్మీ గ్రాఫ్ గీయి",
  "k.icecream1":"రోజులు ← దుకాణ అమ్మకాలు, క్లినిక్ దత్తాంశం చదువు","k.icecream2":"తప్పిన విలువల రోజులు తొలగించు","k.icecream3":"వేసవి రోజులు ఉంచు","k.icecream4":"అమ్మకాలు, ఎండదెబ్బ కేసులు జత చెయ్యి","k.icecream5":"విక్షేపణ చిత్రం గీయి, r కనుగొను",
  "k.bus1":"ప్రయాణాలు ← జీపీఎస్ రికార్డులు చదువు","k.bus2":"జీపీఎస్ సంకేతం లేని ప్రయాణాలు తొలగించు","k.bus3":"విభజించు: వర్షం లేదా పొడి","k.bus4":"ప్రతి సమూహంలో ఆలస్య % కనుగొను","k.bus5":"రెండు కమ్మీలు గీసి పోల్చు",
  "t1.weather":"{n} గంటవారీ కొలతలు; {b} దోష సంకేతం −999. వాటిని ఉంచితే సగటు {m} °C కి పడిపోతుంది. ముందు శుద్ధి చేస్తే నిజ 28 °C వస్తుంది.",
  "t1.library":"{n} రుణ రికార్డులు; {b} రెండుసార్లు స్కాన్ వల్ల నకిలీలు. శుద్ధి చేసి 9వ తరగతి మాత్రమే ఉంచితే {c} రుణాలు శైలివారీ సమూహానికి మిగులుతాయి.",
  "t1.icecream":"{n} రోజుల్లో ఐస్‌క్రీమ్ అమ్మకాలు, ఎండదెబ్బ కేసులు కలిసి పెరుగుతాయి: r = {r}. ఐస్‌క్రీమ్ ఎండదెబ్బకు కారణం కాదు: వేడి ఎండ రోజులు రెండింటినీ పెంచుతాయి.",
  "t1.bus":"{n} ప్రయాణాలు; {b} జీపీఎస్ కోల్పోయి తొలగించబడ్డాయి. మిగతావాటిలో {k} వర్షం రోజుల్లో, వాటిలో 40 % ఆలస్యం; పొడి రోజుల్లో 15 %.",
  "t2.weather":"లెక్కించే ముందు శుద్ధి చెయ్యి: ఒక అసాధ్య విలువ మొత్తం నమూనాను దాచగలదు. ప్రోగ్రామ్‌లు ప్రతి వరుసను ఒక నియమంతో తనిఖీ చేస్తాయి, ఉదా. −50 ≤ ఉష్ణం ≤ 60.",
  "t2.library":"మెటాడేటా అంటే దత్తాంశం గురించిన దత్తాంశం: రుణం ఎప్పుడు, ఏ తరగతి, ఏ పుస్తకం. దీనితో వడపోత, సమూహం చేయవచ్చు; దీన్ని గోప్యంగా ఉంచాలి.",
  "t2.icecream":"మూడో (దాగిన) చరరాశి, ఉష్ణోగ్రత, రెండింటినీ కలుపుతుంది. యాదృచ్ఛిక ప్రయోగం మాత్రమే కారణాన్ని చూపగలదు; పరిశీలనా దత్తాంశం సహసంబంధం మాత్రమే చూపుతుంది.",
  "t2.bus":"సేకరణ పద్ధతి ఎంపిక: జీపీఎస్ రికార్డులు ప్రతి ప్రయాణాన్ని కొలుస్తాయి, ఆలస్యం వాదనకు మద్దతిస్తాయి; ప్రయాణికుల సర్వే అభిప్రాయాలిస్తుంది, పక్షపాతం ఉండొచ్చు.",
  "t3":"అడుగు: ఏ వరుసలు తొలగిస్తావు, ఎందుకు? చెడు దత్తాంశం ఏదో ఎవరు నిర్ణయిస్తారు? ఇతరులు తనిఖీ చేసేలా నియమం రాయి.",
  "t4":"పరిమాణం: ప్రోగ్రామ్ 100 వరుసలనూ 10 లక్షల వరుసలనూ ఒకేలా చూస్తుంది. 10 వరుసల్లో కనిపించని నమూనాలు 10 లక్షల్లో కనిపిస్తాయి.",
  "t5":"సేకరించే ముందు ఏ వాదనను పరీక్షించాలో అడుగు, తర్వాత దాన్ని కొలిచే పద్ధతి ఎంచుకో: సెన్సార్లు, రికార్డులు, సర్వేలు లేదా ప్రయోగం.",
  "t6":"ప్రజల దత్తాంశంతో జాగ్రత్త: అవసరమైనదే సేకరించు, పేర్లు తొలగించు, సురక్షితంగా ఉంచు.",
  "q1.weather":"బోర్డుపై: {n} కొలతలు, వాటిలో {b} దోష సంకేతం −999, నిజ కొలతల సగటు 28 °C. శుద్ధి చేయకపోతే ప్రోగ్రామ్ ఏ సగటు చెబుతుంది?",
  "s1w":"శుద్ధి తర్వాత: {g} మంచి వరుసల సగటు = 28 °C","a1w":"శుద్ధికి ముందు {m} °C; తర్వాత 28 °C",
  "q1.library":"బోర్డుపై: {n} రుణాలు, {e} % నకిలీ. మిగతావాటిలో నాలుగో వంతు 9వ తరగతివి, వాటిలో 34 % కథలు. 9వ తరగతి కథా రుణాలు ఎన్ని?",
  "a1l":"9వ తరగతి రుణాలు {c}, కథలు {s}",
  "q1.icecream":"బోర్డుపై: {n} రోజుల్లో ఐస్‌క్రీమ్ అమ్మకాలు, ఎండదెబ్బ మధ్య r = {r}. ఐస్‌క్రీమ్ తింటే ఎండదెబ్బ వస్తుందా?",
  "s1i":"రెండూ వేడి ఎండ రోజుల్లో పెరుగుతాయి: ఉష్ణోగ్రత దాగిన చరరాశి.","s1j":"దత్తాంశం పరిశీలనది, ప్రయోగం కాదు.","a1i":"కాదు: సహసంబంధం, కారణం కాదు",
  "q1.bus":"బోర్డుపై: {n} ప్రయాణాలు, {e} % జీపీఎస్ లేకుండా. మిగతావాటిలో 30 % వర్షం రోజుల్లో, వాటిలో 40 % ఆలస్యం. ఎన్ని వర్షపు ప్రయాణాలు ఆలస్యం?",
  "a1b":"వర్షపు ప్రయాణాలు {k}, ఆలస్యం {l}",
  "q2":"{n} సెన్సార్ కొలతలు: {b} దోష సంకేతం −999, మిగతావాటి సగటు {m}. శుద్ధి మరచిపోతే సగటు ఎంత?",
  "s2":"చెడు వరుసలు సగటును బాగా కిందకు లాగుతాయి; ముందు శుద్ధి చెయ్యి.","a2":"{m} బదులు {x}",
  "q3":"ఒక దత్తాంశంలో {n} వరుసలు. ఒక వడపోత {a} % ఉంచుతుంది, తర్వాత రెండోది వాటిలో {b} % ఉంచుతుంది. ఎన్ని వరుసలు మిగిలాయి?","a3":"{k} వరుసలు",
  "q4.0":"ఫోన్ ఫోటో ఫైల్ చిత్రంతో పాటు సమయం, తేదీ, కెమెరా మోడల్ నిల్వ చేస్తుంది. ఏ భాగం మెటాడేటా?",
  "q4.1":"పాట ఫైల్‌లో ధ్వనితో పాటు శీర్షిక, గాయకుడు, నిడివి ఉన్నాయి. ఏ భాగం మెటాడేటా?",
  "q4.2":"గ్రంథాలయ రుణ వరుస: పుస్తకం, తేదీ, తరగతి. ప్రోగ్రామ్ నెలవారీ రుణాలు లెక్కిస్తుంది. అది ఏ నిలువు వరుస వాడుతుంది?",
  "s4a":"మెటాడేటా దత్తాంశాన్ని వివరిస్తుంది: ఎప్పుడు, ఎక్కడ, ఎవరు, ఎలా.","s4b":"పెద్ద దత్తాంశంలో వెతకడానికి, వడపోతకు, సమూహాలకు సహాయపడుతుంది.",
  "a4.0":"సమయం, తేదీ, కెమెరా మోడల్","a4.1":"శీర్షిక, గాయకుడు, నిడివి","a4.2":"తేదీ నిలువు వరుస (మెటాడేటా)",
  "q5.0":"ఎక్కువ అగ్నిమాపక వాహనాలున్న పట్టణాల్లో అగ్ని నష్టం ఎక్కువ. వాహనాలు నష్టానికి కారణమా?","q5.1":"ఎక్కువ నిద్రపోయే విద్యార్థులకు ఎక్కువ మార్కులు. నిద్ర మార్కులు పెంచుతుందని దత్తాంశం రుజువు చేస్తుందా?","q5.2":"ఎక్కువ చెట్లున్న నగరాల్లో ఆసుపత్రి సందర్శనలు తక్కువ. చెట్లు ఆరోగ్యానికి కారణమా?",
  "s5a":"రెండింటినీ నడిపే దాగిన చరరాశి కోసం చూడు.","s5b":"యాదృచ్ఛిక ప్రయోగం మాత్రమే కారణాన్ని చూపగలదు.",
  "a5.0":"కాదు: పెద్ద మంటలు ఎక్కువ వాహనాలు, ఎక్కువ నష్టం తెస్తాయి","a5.1":"కాదు: సహసంబంధం మాత్రమే; ఇతర అలవాట్లు ప్రభావం చూపవచ్చు","a5.2":"కాదు: ధనిక, పచ్చని నగరాలు చాలా విధాలుగా వేరు",
  "q6.0":"వాదన: కొత్త క్రాసింగ్ కార్లను నెమ్మది చేస్తుంది. ఏ పద్ధతి బాగా మద్దతిస్తుంది: సర్వే, వేగ సెన్సార్, అభిప్రాయం?",
  "q6.1":"వాదన: పరీక్షల వారంలో విద్యార్థులు గ్రంథాలయాన్ని ఎక్కువ వాడతారు. మంచి దత్తాంశం: రుణ రికార్డులు, 10 స్నేహితుల సర్వే, ఊహ?",
  "q6.2":"వాదన: ఒక ఎరువు దిగుబడి పెంచుతుంది. మంచి పద్ధతి: దాన్ని ఎంచుకున్న పొలాల పోలిక, లేదా యాదృచ్ఛిక ప్రయోగం?",
  "s6a":"వాదనను నేరుగా కొలిచే పద్ధతి ఎంచుకో.","s6b":"కొన్ని అభిప్రాయాల కంటే పెద్ద, పక్షపాతం లేని దత్తాంశం మేలు.",
  "a6.0":"వేగ సెన్సార్ దత్తాంశం","a6.1":"రుణ రికార్డులు","a6.2":"యాదృచ్ఛిక ప్రయోగం"
 },
 ta:{
  "sw.i_weather":"ஒரு வானிலை நிலையம் ஒவ்வொரு மணிக்கும் {n} வெப்பநிலை அளவீடுகளைச் சேமித்தது. அவற்றில் {e}% பிழைக் குறியீடு −999 (பழுதான உணரி, உண்மையான வெப்பநிலை அல்ல).","sw.i_library":"பள்ளி நூலகப் பதிவில் {n} கடன் பதிவுகள் உள்ளன, ஆனால் {e}% ஒரு புத்தகம் இருமுறை வருடப்பட்டதால் வந்த நகல்கள்.","sw.i_icecream":"{n} நாட்கள் ஒரு நகரம் விற்ற பனிக்கூழ்களையும் வெயில் எரிச்சல் நிகழ்வுகளையும் பதிவு செய்தது. {e}% நாட்களுக்கு மதிப்புகள் இல்லை.","sw.i_bus":"ஒரு பேருந்து நிறுவனம் புவியிடங்காட்டி மூலம் {n} பயணங்களைப் பதிவு செய்தது. {e}% பயணங்களில் புவியிடச் சமிக்ஞை தொலைந்தது. மழையில் பேருந்துகள் அடிக்கடி தாமதமாகின்றனவா?","sw.steps":"பெருந்தரவு கண்ணால் படிக்க மிகப் பெரியது, எனவே ஒரு நிரல் அதைப் படிகளாகச் செய்கிறது: <b>சேகரித்தல்</b>, <b>தூய்மைப்படுத்தல்</b> (தவறான நிரைகளை நீக்குதல்), <b>வடிகட்டுதல்</b> (கேள்விக்கு விடை தருவதை வைத்தல்), <b>குழுவாக்குதல்</b>, பிறகு <b>வரைபடம்</b> வரைதல்.","sw.bad":"தவறான நிரைகள்: {n} × {e} ÷ 100 {Q} {b}. தூய்மைப்படுத்திய பின் மீதம் {n} − {b} = <b>{g}</b> நிரைகள்.","sw.badW":"தவறான நிரைகள்: {n} × {e} ÷ 100 {Q} {b} (முழு நிரைகள்). தூய்மைப்படுத்திய பின் மீதம் {n} − {b} = <b>{g}</b> நிரைகள்.","sw.wx":"அப்படியே விட்டால், −999 மதிப்புகள் சராசரியை {m} °C க்கு இழுக்கின்றன. தூய்மைப்படுத்தினால் உண்மையான சராசரி <b>28 °C</b>: ஒரு தவறான மதிப்பு உண்மையான அமைப்பை மறைக்கலாம்.","sw.wx0":"தவறான நிரைகள் இல்லையென்றால் சராசரி உண்மையான 28 °C.","sw.lib":"வகுப்பு 9 ஐ மட்டும் வைத்தால் {c} கடன்கள் மீதம். வகைப்படி குழுவாக்கினால் <b>கதைகள்</b> அதிகம் எடுக்கப்படுவது தெரிகிறது. யார் எதை எடுத்தார் என்ற பதிவு (மீத்தரவு, தரவு பற்றிய தரவு) தனிப்பட்டதாக வைக்கப்பட வேண்டும்.","sw.ice":"விற்பனையும் வெயில் எரிச்சலும் சேர்ந்து உயர்கின்றன (ஒட்டுறவு r = {r}; 1 க்கு அருகில் என்றால் வலுவான தொடர்பு). ஆனால் பனிக்கூழ் வெயில் எரிச்சலுக்குக் காரணம் அல்ல: <b>வெயில் அடிக்கும் சூடான நாட்கள்</b> இரண்டுக்கும் காரணம். சேர்ந்து நிகழ்வது காரணம் ஆகாது.","sw.bus":"தூய்மையான பயணங்களில் {k} மழை நாட்களில்: அவற்றில் 40% தாமதம், வறண்ட நாட்களில் 15%. எனவே பேருந்துகள் <b>மழையில் அடிக்கடி தாமதமாகின்றன</b>.","sw.tryW":"முயன்று பாருங்கள்: \"தவறான அல்லது விடுபட்ட வரிசைகள்\" நகர்த்தியை உயர்த்தி, தூய்மைப்படுத்தும் முன் சராசரி 28 °C இலிருந்து இன்னும் விலகுவதைப் பாருங்கள்.","sw.tryN":"முயன்று பாருங்கள்: நிரைகளின் எண்ணிக்கையை மாற்றி, 100 நிரைகளுக்கும் 100,000 க்கும் நிரல் அதே படிகளைச் செய்வதைப் பாருங்கள்.",
  "name":"தரவு அறிவியல்: சேகரி, தூய்மைப்படுத்து, வடிகட்டு, காட்சிப்படுத்து",
  "fsub":"நிரல் பெரிய மூலத் தரவைப் படமாக்குகிறது: சேகரி → தவறான வரிசைகளை நீக்கு → வடிகட்டு → குழுவாக்கி வரிசைப்படுத்து → காட்சிப்படுத்து; மெட்டாடேட்டா ஒவ்வொரு வரிசையும் எங்கிருந்து வந்தது என்று சொல்லும்",
  "idea":"பெரிய தரவுத் தொகுப்புகளைக் கண்ணால் படிக்க முடியாது; எனவே அவற்றைச் செயலாக்கும் நிரல்களை எழுதுகிறோம்: இயலாத அல்லது விடுபட்ட மதிப்புகளை நீக்கி, நம் கேள்விக்குப் பதில் தரும் வரிசைகளை வைத்து, குழுவாக்கி வரிசைப்படுத்தி, வரைபடம் வரைகிறோம். தரவில் தெரியும் அமைப்பு இரண்டும் சேர்ந்து நிகழ்வதைக் காட்டும்; ஒன்று மற்றொன்றின் காரணம் என்று அது மட்டும் காட்டாது.",
  "p.n":"வரிசைகளின் எண்ணிக்கை","p.e":"தவறான அல்லது விடுபட்ட வரிசைகள்",
  "ex.weather":"🌡️ வானிலை நிலைய அளவீடுகள்","ex.library":"📚 பள்ளி நூலகக் கடன்கள்","ex.icecream":"🍦 பனிக்கூழும் வெயில் எரிச்சலும்","ex.bus":"🚌 பேருந்து புவியிடத் தரவு: மழையில் தாமதமா?",
  "v.raw":"மூல வரிசைகள்","v.bad":"இயலாத மதிப்புகள் (−999)","v.mraw":"தூய்மைக்கு முன் சராசரி","v.mclean":"தூய்மைக்குப் பின் சராசரி","v.dup":"இரட்டை வரிசைகள்","v.c9":"9ஆம் வகுப்புக் கடன்கள்","v.top":"முதல் வகை","v.days":"நாட்கள்","v.miss":"விடுபட்ட நாட்கள்","v.lurk":"மறைந்த மாறி","v.trips":"பயணங்கள்","v.nogps":"புவியிடம் இல்லாத பயணங்கள்","v.rain":"மழை நாட்களில் தாமதம்","v.dry":"வறண்ட நாட்களில் தாமதம்",
  "c.s1":"சேகரி","c.s2":"தூய்மை","c.s3":"வடிகட்டு","c.s4":"குழு","c.s5":"வரைபடம்","c.code":"படிப்படியான குறிமுறை","c.note":"ஒவ்வொரு படியும் நிரல் ஒவ்வொரு வரிசையிலும் திரும்பச் செய்யும் விதி",
  "c.bad":"{b} தவறான வரிசைகள் உள்ளன","c.ice":"நாளொன்றுக்கு விற்ற பனிக்கூழ் →","c.burn":"↑ வெயில் எரிச்சல் நிகழ்வுகள்","c.cause":"சேர்ந்து ≠ காரணம்","c.temp":"வெப்பநிலை","c.rain":"மழை நாட்கள்","c.dry":"வறண்ட நாட்கள்","c.late":"தாமதப் பயணங்களின் பங்கு",
  "g.story":"கதைகள்","g.sci":"அறிவியல்","g.comic":"படக்கதைகள்","g.hist":"வரலாறு","g.poem":"கவிதைகள்",
  "k.weather1":"வரிசைகள் ← நிலையக் கோப்பைப் படி","k.weather2":"வெப்பம் = −999 வரிசைகளை நீக்கு","k.weather3":"காலை 6 முதல் மாலை 6 வரிசைகளை வை","k.weather4":"நாள்வாரியாகக் குழுவாக்கி சராசரி காண்","k.weather5":"7 நாள் கோட்டு வரைபடம் வரை",
  "k.library1":"கடன்கள் ← நூலகப் பதிவேட்டைப் படி","k.library2":"இரட்டைக் கடன்களை நீக்கு","k.library3":"வகுப்பு = 9 கடன்களை வை","k.library4":"வகைவாரியாக எண்ணி வரிசைப்படுத்து","k.library5":"பட்டை வரைபடம் வரை",
  "k.icecream1":"நாட்கள் ← கடை விற்பனை, மருத்துவமனைத் தரவைப் படி","k.icecream2":"விடுபட்ட மதிப்புள்ள நாட்களை நீக்கு","k.icecream3":"கோடை நாட்களை வை","k.icecream4":"விற்பனையையும் எரிச்சல் நிகழ்வுகளையும் இணை","k.icecream5":"சிதறல் படம் வரைந்து r காண்",
  "k.bus1":"பயணங்கள் ← புவியிடப் பதிவுகளைப் படி","k.bus2":"புவியிடச் சமிக்ஞை இல்லாத பயணங்களை நீக்கு","k.bus3":"பிரி: மழை அல்லது வறண்ட","k.bus4":"ஒவ்வொரு குழுவிலும் தாமத % காண்","k.bus5":"இரண்டு பட்டைகள் வரைந்து ஒப்பிடு",
  "t1.weather":"{n} மணிநேர அளவீடுகள்; {b} பிழைக் குறி −999. அவற்றை விட்டால் சராசரி {m} °C ஆகிவிடும். முதலில் தூய்மைப்படுத்தினால் உண்மையான 28 °C கிடைக்கும்.",
  "t1.library":"{n} கடன் பதிவுகள்; {b} இருமுறை வருடியதால் இரட்டை. தூய்மைப்படுத்தி 9ஆம் வகுப்பை மட்டும் வைத்தால் வகைவாரியாகக் குழுவாக்க {c} கடன்கள் மீதம்.",
  "t1.icecream":"{n} நாட்களில் பனிக்கூழ் விற்பனையும் வெயில் எரிச்சலும் சேர்ந்து உயர்கின்றன: r = {r}. பனிக்கூழ் எரிச்சலுக்குக் காரணம் அல்ல: வெப்பமான வெயில் நாட்கள் இரண்டையும் உயர்த்துகின்றன.",
  "t1.bus":"{n} பயணங்கள்; {b} புவியிடத்தை இழந்ததால் நீக்கப்பட்டன. மீதியில் {k} மழை நாட்களில்; அவற்றில் 40 % தாமதம், வறண்ட நாட்களில் 15 %.",
  "t2.weather":"கணக்கிடும் முன் தூய்மைப்படுத்து: ஓர் இயலாத மதிப்பு முழு அமைப்பையும் மறைக்கும். நிரல்கள் ஒவ்வொரு வரிசையையும் ஒரு விதியால் சோதிக்கும், எ.கா. −50 ≤ வெப்பம் ≤ 60.",
  "t2.library":"மெட்டாடேட்டா என்பது தரவைப் பற்றிய தரவு: கடன் எப்போது, எந்த வகுப்பு, எந்த நூல். இதனால் வடிகட்டவும் குழுவாக்கவும் முடியும்; இதை மறைவாக வைக்க வேண்டும்.",
  "t2.icecream":"மூன்றாவது (மறைந்த) மாறியான வெப்பநிலை இரண்டையும் இணைக்கிறது. சமவாய்ப்புச் சோதனை மட்டுமே காரணத்தைக் காட்டும்; கவனிப்புத் தரவு தொடர்பை மட்டும் காட்டும்.",
  "t2.bus":"சேகரிப்பு முறை தேர்வு: புவியிடப் பதிவுகள் ஒவ்வொரு பயணத்தையும் அளந்து தாமதக் கூற்றை ஆதரிக்கும்; பயணிகள் கணக்கெடுப்பு கருத்துகளைத் தரும், பக்கச்சார்பு இருக்கலாம்.",
  "t3":"கேள்: எந்த வரிசைகளை நீக்குவாய், ஏன்? தவறான தரவு எது என்று யார் முடிவு செய்வது? பிறர் சோதிக்கும்படி விதியை எழுது.",
  "t4":"அளவு: நிரல் 100 வரிசைகளையும் 10 இலட்சம் வரிசைகளையும் ஒரே மாதிரி கையாளும். 10 வரிசைகளில் தெரியாத அமைப்புகள் 10 இலட்சத்தில் தெரியும்.",
  "t5":"சேகரிக்கும் முன் எந்தக் கூற்றைச் சோதிக்க வேண்டும் எனக் கேள்; பின் அதை அளக்கும் முறையைத் தேர்: உணரிகள், பதிவுகள், கணக்கெடுப்பு அல்லது சோதனை.",
  "t6":"மக்கள் பற்றிய தரவில் கவனம் தேவை: தேவையானதை மட்டும் சேகரி, பெயர்களை நீக்கு, பாதுகாப்பாக வை.",
  "q1.weather":"பலகையில்: {n} அளவீடுகள், அவற்றில் {b} பிழைக் குறி −999, உண்மை அளவீடுகளின் சராசரி 28 °C. தூய்மைப்படுத்தாவிட்டால் நிரல் என்ன சராசரி சொல்லும்?",
  "s1w":"தூய்மைக்குப் பின்: {g} நல்ல வரிசைகளின் சராசரி = 28 °C","a1w":"தூய்மைக்கு முன் {m} °C; பின் 28 °C",
  "q1.library":"பலகையில்: {n} கடன்கள், {e} % இரட்டை. மீதியில் கால் பங்கு 9ஆம் வகுப்பு; அவற்றில் 34 % கதைகள். 9ஆம் வகுப்புக் கதைக் கடன்கள் எத்தனை?",
  "a1l":"9ஆம் வகுப்புக் கடன்கள் {c}, கதைகள் {s}",
  "q1.icecream":"பலகையில்: {n} நாட்களில் பனிக்கூழ் விற்பனைக்கும் எரிச்சலுக்கும் r = {r}. பனிக்கூழ் உண்பதால் வெயில் எரிச்சல் வருமா?",
  "s1i":"இரண்டும் வெப்பமான வெயில் நாட்களில் உயரும்: வெப்பநிலை மறைந்த மாறி.","s1j":"தரவு கவனிப்பு வகை, சோதனை அல்ல.","a1i":"இல்லை: தொடர்பு, காரணம் அல்ல",
  "q1.bus":"பலகையில்: {n} பயணங்கள், {e} % புவியிடம் இல்லை. மீதியில் 30 % மழை நாட்களில், அவற்றில் 40 % தாமதம். எத்தனை மழைப் பயணங்கள் தாமதம்?",
  "a1b":"மழைப் பயணங்கள் {k}, தாமதம் {l}",
  "q2":"{n} உணரி அளவீடுகள்: {b} பிழைக் குறி −999, மீதியின் சராசரி {m}. தூய்மைப்படுத்த மறந்தால் சராசரி என்ன?",
  "s2":"தவறான வரிசைகள் சராசரியை மிகவும் கீழே இழுக்கும்; முதலில் தூய்மைப்படுத்து.","a2":"{m} க்குப் பதில் {x}",
  "q3":"ஒரு தரவுத் தொகுப்பில் {n} வரிசைகள். ஒரு வடிகட்டி {a} % வைக்கிறது, பின் இன்னொன்று அவற்றில் {b} % வைக்கிறது. எத்தனை வரிசைகள் மீதம்?","a3":"{k} வரிசைகள்",
  "q4.0":"கைப்பேசிப் படக் கோப்பு படத்துடன் நேரம், தேதி, புகைப்படக்கருவி மாதிரியைச் சேமிக்கிறது. எந்தப் பகுதி மெட்டாடேட்டா?",
  "q4.1":"பாடல் கோப்பில் ஒலியுடன் தலைப்பு, பாடகர், நீளம் உள்ளன. எந்தப் பகுதி மெட்டாடேட்டா?",
  "q4.2":"நூலகக் கடன் வரிசை: நூல், தேதி, வகுப்பு. நிரல் மாதவாரியாகக் கடன்களை எண்ணுகிறது. எந்த நெடுவரிசையைப் பயன்படுத்தும்?",
  "s4a":"மெட்டாடேட்டா தரவை விவரிக்கும்: எப்போது, எங்கே, யார், எப்படி.","s4b":"பெரிய தரவில் தேட, வடிகட்ட, குழுவாக்க உதவும்.",
  "a4.0":"நேரம், தேதி, புகைப்படக்கருவி மாதிரி","a4.1":"தலைப்பு, பாடகர், நீளம்","a4.2":"தேதி நெடுவரிசை (மெட்டாடேட்டா)",
  "q5.0":"அதிக தீயணைப்பு வண்டிகள் உள்ள ஊர்களில் தீச் சேதம் அதிகம். வண்டிகள் சேதத்துக்குக் காரணமா?","q5.1":"அதிகம் தூங்கும் மாணவர்களுக்கு அதிக மதிப்பெண். தூக்கம் மதிப்பெண்ணை உயர்த்துகிறது எனத் தரவு நிரூபிக்கிறதா?","q5.2":"அதிக மரங்கள் உள்ள நகரங்களில் மருத்துவமனை வருகைகள் குறைவு. மரங்கள் உடல்நலத்துக்குக் காரணமா?",
  "s5a":"இரண்டையும் இயக்கும் மறைந்த மாறியைத் தேடு.","s5b":"சமவாய்ப்புச் சோதனை மட்டுமே காரணத்தைக் காட்டும்.",
  "a5.0":"இல்லை: பெரிய தீ அதிக வண்டிகளையும் அதிக சேதத்தையும் தரும்","a5.1":"இல்லை: தொடர்பு மட்டும்; பிற பழக்கங்களும் பாதிக்கலாம்","a5.2":"இல்லை: செல்வமும் பசுமையும் உள்ள நகரங்கள் பல வகையில் வேறுபடலாம்",
  "q6.0":"கூற்று: புதிய கடப்பு வண்டிகளை மெதுவாக்குகிறது. எந்த முறை நன்கு ஆதரிக்கும்: கணக்கெடுப்பு, வேக உணரி, கருத்து?",
  "q6.1":"கூற்று: தேர்வு வாரங்களில் மாணவர்கள் நூலகத்தை அதிகம் பயன்படுத்துகின்றனர். சிறந்த தரவு: கடன் பதிவுகள், 10 நண்பர்கள் கணக்கெடுப்பு, ஊகம்?",
  "q6.2":"கூற்று: ஓர் உரம் விளைச்சலைக் கூட்டுகிறது. சிறந்த முறை: அதைத் தேர்ந்த பண்ணைகளின் ஒப்பீடு, அல்லது சமவாய்ப்புச் சோதனை?",
  "s6a":"கூற்றை நேரடியாக அளக்கும் முறையைத் தேர்.","s6b":"சில கருத்துகளைவிடப் பெரிய, பக்கச்சார்பற்ற தரவு சிறந்தது.",
  "a6.0":"வேக உணரித் தரவு","a6.1":"கடன் பதிவுகள்","a6.2":"சமவாய்ப்புச் சோதனை"
 },
 kn:{
  "sw.i_weather":"ಒಂದು ಹವಾಮಾನ ಕೇಂದ್ರ ಪ್ರತಿ ಗಂಟೆಗೆ ಒಂದರಂತೆ {n} ತಾಪಮಾನ ಅಳತೆಗಳನ್ನು ಉಳಿಸಿತು. ಅವುಗಳಲ್ಲಿ {e}% ದೋಷ ಕೋಡ್ −999 (ಕೆಟ್ಟ ಸಂವೇದಕ, ನಿಜವಾದ ತಾಪಮಾನವಲ್ಲ).","sw.i_library":"ಶಾಲಾ ಗ್ರಂಥಾಲಯದ ದಾಖಲೆಯಲ್ಲಿ {n} ಸಾಲದ ನಮೂದುಗಳಿವೆ, ಆದರೆ {e}% ಒಂದು ಪುಸ್ತಕ ಎರಡು ಬಾರಿ ಸ್ಕ್ಯಾನ್ ಆದಾಗ ಬಂದ ನಕಲುಗಳು.","sw.i_icecream":"{n} ದಿನಗಳ ಕಾಲ ಒಂದು ಪಟ್ಟಣ ಮಾರಿದ ಐಸ್‌ಕ್ರೀಮ್ ಮತ್ತು ಬಿಸಿಲಿನ ಸುಟ್ಟಗಾಯದ ಪ್ರಕರಣಗಳನ್ನು ದಾಖಲಿಸಿತು. {e}% ದಿನಗಳ ಮೌಲ್ಯಗಳು ಕಾಣೆಯಾಗಿವೆ.","sw.i_bus":"ಒಂದು ಬಸ್ ಕಂಪನಿ ಜಿಪಿಎಸ್ ಮೂಲಕ {n} ಪ್ರಯಾಣಗಳನ್ನು ದಾಖಲಿಸಿತು. {e}% ಪ್ರಯಾಣಗಳಲ್ಲಿ ಜಿಪಿಎಸ್ ಸಿಗ್ನಲ್ ಕಳೆದುಹೋಯಿತು. ಮಳೆಯಲ್ಲಿ ಬಸ್‌ಗಳು ಹೆಚ್ಚು ಬಾರಿ ತಡವಾಗುತ್ತವೆಯೇ?","sw.steps":"ಬೃಹತ್ ದತ್ತಾಂಶ ಕಣ್ಣಿನಿಂದ ಓದಲು ತುಂಬಾ ದೊಡ್ಡದು, ಆದ್ದರಿಂದ ಒಂದು ಪ್ರೋಗ್ರಾಂ ಅದನ್ನು ಹಂತಗಳಲ್ಲಿ ಮಾಡುತ್ತದೆ: <b>ಸಂಗ್ರಹಿಸು</b>, <b>ಶುದ್ಧೀಕರಿಸು</b> (ಕೆಟ್ಟ ಸಾಲುಗಳನ್ನು ತೆಗೆ), <b>ಸೋಸು</b> (ಪ್ರಶ್ನೆಗೆ ಉತ್ತರಿಸುವುದನ್ನು ಇಡು), <b>ಗುಂಪು ಮಾಡು</b>, ನಂತರ <b>ನಕ್ಷೆ</b> ಬರೆ.","sw.bad":"ಕೆಟ್ಟ ಸಾಲುಗಳು: {n} × {e} ÷ 100 {Q} {b}. ಶುದ್ಧೀಕರಣದ ನಂತರ ಉಳಿಯುವುದು {n} − {b} = <b>{g}</b> ಸಾಲುಗಳು.","sw.badW":"ಕೆಟ್ಟ ಸಾಲುಗಳು: {n} × {e} ÷ 100 {Q} {b} (ಪೂರ್ಣ ಸಾಲುಗಳು). ಶುದ್ಧೀಕರಣದ ನಂತರ ಉಳಿಯುವುದು {n} − {b} = <b>{g}</b> ಸಾಲುಗಳು.","sw.wx":"ಹಾಗೆಯೇ ಬಿಟ್ಟರೆ, −999 ಮೌಲ್ಯಗಳು ಸರಾಸರಿಯನ್ನು {m} °C ಗೆ ಎಳೆಯುತ್ತವೆ. ಶುದ್ಧೀಕರಿಸಿದರೆ ನಿಜವಾದ ಸರಾಸರಿ <b>28 °C</b>: ಒಂದು ಕೆಟ್ಟ ಮೌಲ್ಯ ನಿಜವಾದ ಮಾದರಿಯನ್ನು ಮರೆಮಾಡಬಹುದು.","sw.wx0":"ಕೆಟ್ಟ ಸಾಲುಗಳಿಲ್ಲದಿದ್ದರೆ ಸರಾಸರಿ ನಿಜವಾದ 28 °C.","sw.lib":"ತರಗತಿ 9 ಅನ್ನು ಮಾತ್ರ ಇಟ್ಟರೆ {c} ಸಾಲಗಳು ಉಳಿಯುತ್ತವೆ. ಬಗೆಯ ಪ್ರಕಾರ ಗುಂಪು ಮಾಡಿದರೆ <b>ಕಥೆಗಳು</b> ಹೆಚ್ಚು ಎರವಲು ಪಡೆಯಲ್ಪಡುತ್ತವೆ ಎಂದು ಕಾಣುತ್ತದೆ. ಯಾರು ಏನನ್ನು ಪಡೆದರು ಎಂಬ ದಾಖಲೆಯನ್ನು (ಮೆಟಾಡೇಟಾ, ದತ್ತಾಂಶದ ಬಗೆಗಿನ ದತ್ತಾಂಶ) ಖಾಸಗಿಯಾಗಿಡಬೇಕು.","sw.ice":"ಮಾರಾಟ ಮತ್ತು ಬಿಸಿಲಿನ ಸುಟ್ಟಗಾಯ ಒಟ್ಟಿಗೆ ಏರುತ್ತವೆ (ಸಹಸಂಬಂಧ r = {r}; 1 ರ ಹತ್ತಿರ ಎಂದರೆ ಬಲವಾದ ಸಂಬಂಧ). ಆದರೆ ಐಸ್‌ಕ್ರೀಮ್ ಸುಟ್ಟಗಾಯಕ್ಕೆ ಕಾರಣವಲ್ಲ: <b>ಬಿಸಿಲಿನ ಬಿಸಿ ದಿನಗಳು</b> ಎರಡಕ್ಕೂ ಕಾರಣ. ಒಟ್ಟಿಗೆ ನಡೆಯುವುದು ಕಾರಣವಾಗುವುದಲ್ಲ.","sw.bus":"ಶುದ್ಧ ಪ್ರಯಾಣಗಳಲ್ಲಿ {k} ಮಳೆಯ ದಿನಗಳಲ್ಲಿ: ಅವುಗಳಲ್ಲಿ 40% ತಡ, ಒಣ ದಿನಗಳಲ್ಲಿ 15%. ಆದ್ದರಿಂದ ಬಸ್‌ಗಳು <b>ಮಳೆಯಲ್ಲಿ ಹೆಚ್ಚು ಬಾರಿ ತಡವಾಗುತ್ತವೆ</b>.","sw.tryW":"ಪ್ರಯತ್ನಿಸಿ: \"ಕೆಟ್ಟ ಅಥವಾ ಕಾಣೆಯಾದ ಸಾಲುಗಳು\" ಸ್ಲೈಡರ್ ಏರಿಸಿ, ಶುದ್ಧೀಕರಣದ ಮೊದಲಿನ ಸರಾಸರಿ 28 °C ಯಿಂದ ಇನ್ನಷ್ಟು ದೂರ ಬೀಳುವುದನ್ನು ನೋಡಿ.","sw.tryN":"ಪ್ರಯತ್ನಿಸಿ: ಸಾಲುಗಳ ಸಂಖ್ಯೆ ಬದಲಿಸಿ, 100 ಸಾಲುಗಳಿಗೂ 100,000 ಕ್ಕೂ ಪ್ರೋಗ್ರಾಂ ಅದೇ ಹಂತಗಳನ್ನು ಮಾಡುವುದನ್ನು ನೋಡಿ.",
  "name":"ದತ್ತಾಂಶ ವಿಜ್ಞಾನ: ಸಂಗ್ರಹ, ಶುದ್ಧೀಕರಣ, ಸೋಸುವಿಕೆ, ಚಿತ್ರಣ",
  "fsub":"ಪ್ರೋಗ್ರಾಂ ದೊಡ್ಡ ಕಚ್ಚಾ ದತ್ತಾಂಶವನ್ನು ಚಿತ್ರವಾಗಿಸುತ್ತದೆ: ಸಂಗ್ರಹ → ಕೆಟ್ಟ ಸಾಲುಗಳ ತೆಗೆಯುವಿಕೆ → ಸೋಸು → ಗುಂಪು, ಕ್ರಮ → ಚಿತ್ರ; ಮೆಟಾಡೇಟಾ ಪ್ರತಿ ಸಾಲು ಎಲ್ಲಿಂದ ಬಂತು ಎಂದು ಹೇಳುತ್ತದೆ",
  "idea":"ದೊಡ್ಡ ದತ್ತಾಂಶವನ್ನು ಕಣ್ಣಿನಿಂದ ಓದಲಾಗದು, ಆದ್ದರಿಂದ ಅದನ್ನು ಸಂಸ್ಕರಿಸುವ ಪ್ರೋಗ್ರಾಂ ಬರೆಯುತ್ತೇವೆ: ಅಸಾಧ್ಯ ಅಥವಾ ಕಾಣೆಯಾದ ಮೌಲ್ಯಗಳನ್ನು ತೆಗೆದು, ನಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರಿಸುವ ಸಾಲುಗಳನ್ನು ಇಟ್ಟು, ಗುಂಪು ಮಾಡಿ ಕ್ರಮಗೊಳಿಸಿ, ಆಲೇಖ ಬಿಡಿಸುತ್ತೇವೆ. ದತ್ತಾಂಶದ ಮಾದರಿ ವಿಷಯಗಳು ಜೊತೆಯಾಗಿ ಸಾಗುತ್ತವೆ ಎಂದು ತೋರಿಸುತ್ತದೆ; ಒಂದು ಇನ್ನೊಂದರ ಕಾರಣ ಎಂದು ಅದೊಂದೇ ತೋರಿಸುವುದಿಲ್ಲ.",
  "p.n":"ಸಾಲುಗಳ ಸಂಖ್ಯೆ","p.e":"ಕೆಟ್ಟ ಅಥವಾ ಕಾಣೆಯಾದ ಸಾಲುಗಳು",
  "ex.weather":"🌡️ ಹವಾಮಾನ ಕೇಂದ್ರದ ಅಳತೆಗಳು","ex.library":"📚 ಶಾಲಾ ಗ್ರಂಥಾಲಯ ಸಾಲಗಳು","ex.icecream":"🍦 ಐಸ್‌ಕ್ರೀಮ್ ಮತ್ತು ಬಿಸಿಲಿನ ಸುಡು","ex.bus":"🚌 ಬಸ್ ಜಿಪಿಎಸ್: ಮಳೆಯಲ್ಲಿ ತಡವೇ?",
  "v.raw":"ಕಚ್ಚಾ ಸಾಲುಗಳು","v.bad":"ಅಸಾಧ್ಯ ಮೌಲ್ಯಗಳು (−999)","v.mraw":"ಶುದ್ಧೀಕರಣಕ್ಕೆ ಮುನ್ನ ಸರಾಸರಿ","v.mclean":"ಶುದ್ಧೀಕರಣದ ನಂತರ ಸರಾಸರಿ","v.dup":"ನಕಲಿ ಸಾಲುಗಳು","v.c9":"9ನೇ ತರಗತಿ ಸಾಲಗಳು","v.top":"ಮೊದಲ ಪ್ರಕಾರ","v.days":"ದಿನಗಳು","v.miss":"ಕಾಣೆಯಾದ ದಿನಗಳು","v.lurk":"ಅಡಗಿದ ಚರ","v.trips":"ಪ್ರಯಾಣಗಳು","v.nogps":"ಜಿಪಿಎಸ್ ಇಲ್ಲದ ಪ್ರಯಾಣಗಳು","v.rain":"ಮಳೆ ದಿನಗಳಲ್ಲಿ ತಡ","v.dry":"ಒಣ ದಿನಗಳಲ್ಲಿ ತಡ",
  "c.s1":"ಸಂಗ್ರಹ","c.s2":"ಶುದ್ಧೀಕರಣ","c.s3":"ಸೋಸು","c.s4":"ಗುಂಪು","c.s5":"ಆಲೇಖ","c.code":"ಹಂತ ಹಂತದ ಕೋಡ್","c.note":"ಪ್ರತಿ ಹಂತ ಪ್ರೋಗ್ರಾಂ ಪ್ರತಿ ಸಾಲಿನ ಮೇಲೆ ಪುನರಾವರ್ತಿಸುವ ನಿಯಮ",
  "c.bad":"{b} ಕೆಟ್ಟ ಸಾಲುಗಳು ಉಳಿದಿವೆ","c.ice":"ದಿನಕ್ಕೆ ಮಾರಿದ ಐಸ್‌ಕ್ರೀಮ್ →","c.burn":"↑ ಬಿಸಿಲಿನ ಸುಡು ಪ್ರಕರಣಗಳು","c.cause":"ಜೊತೆಯಾಗಿ ≠ ಕಾರಣ","c.temp":"ತಾಪಮಾನ","c.rain":"ಮಳೆ ದಿನಗಳು","c.dry":"ಒಣ ದಿನಗಳು","c.late":"ತಡವಾದ ಪ್ರಯಾಣಗಳ ಪಾಲು",
  "g.story":"ಕಥೆಗಳು","g.sci":"ವಿಜ್ಞಾನ","g.comic":"ಚಿತ್ರಕಥೆ","g.hist":"ಇತಿಹಾಸ","g.poem":"ಕವಿತೆಗಳು",
  "k.weather1":"ಸಾಲುಗಳು ← ಕೇಂದ್ರದ ಕಡತ ಓದು","k.weather2":"ತಾಪ = −999 ಸಾಲುಗಳನ್ನು ತೆಗೆ","k.weather3":"ಬೆಳಗ್ಗೆ 6 ರಿಂದ ಸಂಜೆ 6 ಸಾಲುಗಳನ್ನು ಇಡು","k.weather4":"ದಿನವಾರು ಗುಂಪು, ಸರಾಸರಿ ಕಂಡುಹಿಡಿ","k.weather5":"7 ದಿನಗಳ ರೇಖಾ ಆಲೇಖ ಬಿಡಿಸು",
  "k.library1":"ಸಾಲಗಳು ← ಗ್ರಂಥಾಲಯ ದಾಖಲೆ ಓದು","k.library2":"ನಕಲಿ ಸಾಲಗಳನ್ನು ತೆಗೆ","k.library3":"ತರಗತಿ = 9 ಸಾಲಗಳನ್ನು ಇಡು","k.library4":"ಪ್ರಕಾರವಾರು ಎಣಿಸು, ಕ್ರಮಗೊಳಿಸು","k.library5":"ಪಟ್ಟಿ ಆಲೇಖ ಬಿಡಿಸು",
  "k.icecream1":"ದಿನಗಳು ← ಅಂಗಡಿ ಮಾರಾಟ, ಕ್ಲಿನಿಕ್ ದತ್ತಾಂಶ ಓದು","k.icecream2":"ಕಾಣೆಯಾದ ಮೌಲ್ಯದ ದಿನಗಳನ್ನು ತೆಗೆ","k.icecream3":"ಬೇಸಿಗೆ ದಿನಗಳನ್ನು ಇಡು","k.icecream4":"ಮಾರಾಟ, ಸುಡು ಪ್ರಕರಣ ಜೋಡಿಸು","k.icecream5":"ಚದುರಿಕೆ ಚಿತ್ರ ಬಿಡಿಸಿ r ಕಂಡುಹಿಡಿ",
  "k.bus1":"ಪ್ರಯಾಣಗಳು ← ಜಿಪಿಎಸ್ ದಾಖಲೆ ಓದು","k.bus2":"ಜಿಪಿಎಸ್ ಸಂಕೇತ ಇಲ್ಲದ ಪ್ರಯಾಣ ತೆಗೆ","k.bus3":"ವಿಭಜಿಸು: ಮಳೆ ಅಥವಾ ಒಣ","k.bus4":"ಪ್ರತಿ ಗುಂಪಿನಲ್ಲಿ ತಡದ % ಕಂಡುಹಿಡಿ","k.bus5":"ಎರಡು ಪಟ್ಟಿ ಬಿಡಿಸಿ ಹೋಲಿಸು",
  "t1.weather":"{n} ಗಂಟೆವಾರು ಅಳತೆಗಳು; {b} ದೋಷ ಸಂಕೇತ −999. ಅವನ್ನು ಬಿಟ್ಟರೆ ಸರಾಸರಿ {m} °C ಆಗುತ್ತದೆ. ಮೊದಲು ಶುದ್ಧೀಕರಿಸಿದರೆ ನಿಜವಾದ 28 °C ಸಿಗುತ್ತದೆ.",
  "t1.library":"{n} ಸಾಲ ದಾಖಲೆಗಳು; {b} ಎರಡು ಬಾರಿ ಸ್ಕ್ಯಾನ್‌ನಿಂದ ನಕಲಿ. ಶುದ್ಧೀಕರಿಸಿ 9ನೇ ತರಗತಿ ಮಾತ್ರ ಇಟ್ಟರೆ ಪ್ರಕಾರವಾರು ಗುಂಪಿಗೆ {c} ಸಾಲಗಳು ಉಳಿಯುತ್ತವೆ.",
  "t1.icecream":"{n} ದಿನಗಳಲ್ಲಿ ಐಸ್‌ಕ್ರೀಮ್ ಮಾರಾಟ ಮತ್ತು ಸುಡು ಪ್ರಕರಣಗಳು ಜೊತೆಯಾಗಿ ಏರುತ್ತವೆ: r = {r}. ಐಸ್‌ಕ್ರೀಮ್ ಸುಡುವಿಗೆ ಕಾರಣವಲ್ಲ: ಬಿಸಿ ಬಿಸಿಲಿನ ದಿನಗಳು ಎರಡನ್ನೂ ಏರಿಸುತ್ತವೆ.",
  "t1.bus":"{n} ಪ್ರಯಾಣಗಳು; {b} ಜಿಪಿಎಸ್ ಕಳೆದುಕೊಂಡು ತೆಗೆಯಲ್ಪಟ್ಟವು. ಉಳಿದವುಗಳಲ್ಲಿ {k} ಮಳೆ ದಿನಗಳಲ್ಲಿ; ಅವುಗಳಲ್ಲಿ 40 % ತಡ, ಒಣ ದಿನಗಳಲ್ಲಿ 15 %.",
  "t2.weather":"ಲೆಕ್ಕಿಸುವ ಮುನ್ನ ಶುದ್ಧೀಕರಿಸು: ಒಂದು ಅಸಾಧ್ಯ ಮೌಲ್ಯ ಇಡೀ ಮಾದರಿಯನ್ನು ಮರೆಮಾಡಬಹುದು. ಪ್ರೋಗ್ರಾಂಗಳು ಪ್ರತಿ ಸಾಲನ್ನು ಒಂದು ನಿಯಮದಿಂದ ಪರೀಕ್ಷಿಸುತ್ತವೆ, ಉದಾ. −50 ≤ ತಾಪ ≤ 60.",
  "t2.library":"ಮೆಟಾಡೇಟಾ ಎಂದರೆ ದತ್ತಾಂಶದ ಬಗೆಗಿನ ದತ್ತಾಂಶ: ಸಾಲ ಯಾವಾಗ, ಯಾವ ತರಗತಿ, ಯಾವ ಪುಸ್ತಕ. ಇದರಿಂದ ಸೋಸಲು, ಗುಂಪು ಮಾಡಲು ಸಾಧ್ಯ; ಇದನ್ನು ಖಾಸಗಿಯಾಗಿಡಬೇಕು.",
  "t2.icecream":"ಮೂರನೇ (ಅಡಗಿದ) ಚರ, ತಾಪಮಾನ, ಎರಡನ್ನೂ ಜೋಡಿಸುತ್ತದೆ. ಯಾದೃಚ್ಛಿಕ ಪ್ರಯೋಗ ಮಾತ್ರ ಕಾರಣ ತೋರಿಸಬಲ್ಲದು; ವೀಕ್ಷಣಾ ದತ್ತಾಂಶ ಸಹಸಂಬಂಧ ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ.",
  "t2.bus":"ಸಂಗ್ರಹ ವಿಧಾನದ ಆಯ್ಕೆ: ಜಿಪಿಎಸ್ ದಾಖಲೆಗಳು ಪ್ರತಿ ಪ್ರಯಾಣವನ್ನು ಅಳೆದು ತಡದ ಹೇಳಿಕೆಗೆ ಬೆಂಬಲ ಕೊಡುತ್ತವೆ; ಪ್ರಯಾಣಿಕರ ಸಮೀಕ್ಷೆ ಅಭಿಪ್ರಾಯ ಕೊಡುತ್ತದೆ, ಪಕ್ಷಪಾತ ಇರಬಹುದು.",
  "t3":"ಕೇಳು: ಯಾವ ಸಾಲುಗಳನ್ನು ತೆಗೆಯುವೆ, ಏಕೆ? ಕೆಟ್ಟ ದತ್ತಾಂಶ ಯಾವುದು ಎಂದು ಯಾರು ನಿರ್ಧರಿಸುತ್ತಾರೆ? ಇತರರು ಪರೀಕ್ಷಿಸುವಂತೆ ನಿಯಮ ಬರೆ.",
  "t4":"ಪ್ರಮಾಣ: ಪ್ರೋಗ್ರಾಂ 100 ಸಾಲುಗಳನ್ನೂ 10 ಲಕ್ಷ ಸಾಲುಗಳನ್ನೂ ಒಂದೇ ರೀತಿ ನಿಭಾಯಿಸುತ್ತದೆ. 10 ಸಾಲುಗಳಲ್ಲಿ ಕಾಣದ ಮಾದರಿಗಳು 10 ಲಕ್ಷದಲ್ಲಿ ಕಾಣುತ್ತವೆ.",
  "t5":"ಸಂಗ್ರಹಿಸುವ ಮುನ್ನ ಯಾವ ಹೇಳಿಕೆಯನ್ನು ಪರೀಕ್ಷಿಸಬೇಕು ಎಂದು ಕೇಳು, ನಂತರ ಅದನ್ನು ಅಳೆಯುವ ವಿಧಾನ ಆರಿಸು: ಸಂವೇದಕ, ದಾಖಲೆ, ಸಮೀಕ್ಷೆ ಅಥವಾ ಪ್ರಯೋಗ.",
  "t6":"ಜನರ ದತ್ತಾಂಶಕ್ಕೆ ಎಚ್ಚರ ಬೇಕು: ಬೇಕಾದುದನ್ನು ಮಾತ್ರ ಸಂಗ್ರಹಿಸು, ಹೆಸರು ತೆಗೆ, ಸುರಕ್ಷಿತವಾಗಿಡು.",
  "q1.weather":"ಫಲಕದಲ್ಲಿ: {n} ಅಳತೆಗಳು, ಅವುಗಳಲ್ಲಿ {b} ದೋಷ ಸಂಕೇತ −999, ನಿಜ ಅಳತೆಗಳ ಸರಾಸರಿ 28 °C. ಶುದ್ಧೀಕರಿಸದಿದ್ದರೆ ಪ್ರೋಗ್ರಾಂ ಯಾವ ಸರಾಸರಿ ಹೇಳುತ್ತದೆ?",
  "s1w":"ಶುದ್ಧೀಕರಣದ ನಂತರ: {g} ಒಳ್ಳೆಯ ಸಾಲುಗಳ ಸರಾಸರಿ = 28 °C","a1w":"ಶುದ್ಧೀಕರಣಕ್ಕೆ ಮುನ್ನ {m} °C; ನಂತರ 28 °C",
  "q1.library":"ಫಲಕದಲ್ಲಿ: {n} ಸಾಲಗಳು, {e} % ನಕಲಿ. ಉಳಿದವುಗಳಲ್ಲಿ ಕಾಲು ಭಾಗ 9ನೇ ತರಗತಿಯವು; ಅವುಗಳಲ್ಲಿ 34 % ಕಥೆಗಳು. 9ನೇ ತರಗತಿಯ ಕಥಾ ಸಾಲಗಳು ಎಷ್ಟು?",
  "a1l":"9ನೇ ತರಗತಿ ಸಾಲಗಳು {c}, ಕಥೆಗಳು {s}",
  "q1.icecream":"ಫಲಕದಲ್ಲಿ: {n} ದಿನಗಳಲ್ಲಿ ಐಸ್‌ಕ್ರೀಮ್ ಮಾರಾಟ ಮತ್ತು ಸುಡುವಿನ ನಡುವೆ r = {r}. ಐಸ್‌ಕ್ರೀಮ್ ತಿಂದರೆ ಬಿಸಿಲಿನ ಸುಡು ಬರುತ್ತದೆಯೇ?",
  "s1i":"ಎರಡೂ ಬಿಸಿ ಬಿಸಿಲಿನ ದಿನಗಳಲ್ಲಿ ಏರುತ್ತವೆ: ತಾಪಮಾನ ಅಡಗಿದ ಚರ.","s1j":"ದತ್ತಾಂಶ ವೀಕ್ಷಣೆಯದು, ಪ್ರಯೋಗವಲ್ಲ.","a1i":"ಇಲ್ಲ: ಸಹಸಂಬಂಧ, ಕಾರಣವಲ್ಲ",
  "q1.bus":"ಫಲಕದಲ್ಲಿ: {n} ಪ್ರಯಾಣಗಳು, {e} % ಜಿಪಿಎಸ್ ಇಲ್ಲ. ಉಳಿದವುಗಳಲ್ಲಿ 30 % ಮಳೆ ದಿನಗಳಲ್ಲಿ, ಅವುಗಳಲ್ಲಿ 40 % ತಡ. ಎಷ್ಟು ಮಳೆ ಪ್ರಯಾಣಗಳು ತಡ?",
  "a1b":"ಮಳೆ ಪ್ರಯಾಣಗಳು {k}, ತಡ {l}",
  "q2":"{n} ಸಂವೇದಕ ಅಳತೆಗಳು: {b} ದೋಷ ಸಂಕೇತ −999, ಉಳಿದವುಗಳ ಸರಾಸರಿ {m}. ಶುದ್ಧೀಕರಣ ಮರೆತರೆ ಸರಾಸರಿ ಎಷ್ಟು?",
  "s2":"ಕೆಟ್ಟ ಸಾಲುಗಳು ಸರಾಸರಿಯನ್ನು ತುಂಬಾ ಕೆಳಗೆ ಎಳೆಯುತ್ತವೆ; ಮೊದಲು ಶುದ್ಧೀಕರಿಸು.","a2":"{m} ಬದಲು {x}",
  "q3":"ಒಂದು ದತ್ತಾಂಶದಲ್ಲಿ {n} ಸಾಲುಗಳು. ಒಂದು ಸೋಸು {a} % ಇಡುತ್ತದೆ, ನಂತರ ಇನ್ನೊಂದು ಅವುಗಳಲ್ಲಿ {b} % ಇಡುತ್ತದೆ. ಎಷ್ಟು ಸಾಲುಗಳು ಉಳಿದವು?","a3":"{k} ಸಾಲುಗಳು",
  "q4.0":"ಫೋನ್ ಫೋಟೋ ಕಡತ ಚಿತ್ರದ ಜೊತೆ ಸಮಯ, ದಿನಾಂಕ, ಕ್ಯಾಮೆರಾ ಮಾದರಿ ಉಳಿಸುತ್ತದೆ. ಯಾವ ಭಾಗ ಮೆಟಾಡೇಟಾ?",
  "q4.1":"ಹಾಡಿನ ಕಡತದಲ್ಲಿ ಧ್ವನಿಯ ಜೊತೆ ಶೀರ್ಷಿಕೆ, ಗಾಯಕ, ಅವಧಿ ಇವೆ. ಯಾವ ಭಾಗ ಮೆಟಾಡೇಟಾ?",
  "q4.2":"ಗ್ರಂಥಾಲಯ ಸಾಲದ ಸಾಲು: ಪುಸ್ತಕ, ದಿನಾಂಕ, ತರಗತಿ. ಪ್ರೋಗ್ರಾಂ ತಿಂಗಳವಾರು ಸಾಲ ಎಣಿಸುತ್ತದೆ. ಯಾವ ಕಾಲಮ್ ಬಳಸುತ್ತದೆ?",
  "s4a":"ಮೆಟಾಡೇಟಾ ದತ್ತಾಂಶವನ್ನು ವಿವರಿಸುತ್ತದೆ: ಯಾವಾಗ, ಎಲ್ಲಿ, ಯಾರು, ಹೇಗೆ.","s4b":"ದೊಡ್ಡ ದತ್ತಾಂಶದಲ್ಲಿ ಹುಡುಕಲು, ಸೋಸಲು, ಗುಂಪು ಮಾಡಲು ಸಹಾಯ.",
  "a4.0":"ಸಮಯ, ದಿನಾಂಕ, ಕ್ಯಾಮೆರಾ ಮಾದರಿ","a4.1":"ಶೀರ್ಷಿಕೆ, ಗಾಯಕ, ಅವಧಿ","a4.2":"ದಿನಾಂಕದ ಕಾಲಮ್ (ಮೆಟಾಡೇಟಾ)",
  "q5.0":"ಹೆಚ್ಚು ಅಗ್ನಿಶಾಮಕ ವಾಹನಗಳಿರುವ ಊರುಗಳಲ್ಲಿ ಬೆಂಕಿ ಹಾನಿ ಹೆಚ್ಚು. ವಾಹನಗಳು ಹಾನಿಗೆ ಕಾರಣವೇ?","q5.1":"ಹೆಚ್ಚು ನಿದ್ರಿಸುವ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಹೆಚ್ಚು ಅಂಕ. ನಿದ್ರೆ ಅಂಕ ಏರಿಸುತ್ತದೆ ಎಂದು ದತ್ತಾಂಶ ಸಾಬೀತುಪಡಿಸುತ್ತದೆಯೇ?","q5.2":"ಹೆಚ್ಚು ಮರಗಳಿರುವ ನಗರಗಳಲ್ಲಿ ಆಸ್ಪತ್ರೆ ಭೇಟಿ ಕಡಿಮೆ. ಮರಗಳು ಆರೋಗ್ಯಕ್ಕೆ ಕಾರಣವೇ?",
  "s5a":"ಎರಡನ್ನೂ ನಡೆಸುವ ಅಡಗಿದ ಚರವನ್ನು ಹುಡುಕು.","s5b":"ಯಾದೃಚ್ಛಿಕ ಪ್ರಯೋಗ ಮಾತ್ರ ಕಾರಣ ತೋರಿಸಬಲ್ಲದು.",
  "a5.0":"ಇಲ್ಲ: ದೊಡ್ಡ ಬೆಂಕಿ ಹೆಚ್ಚು ವಾಹನ ಮತ್ತು ಹೆಚ್ಚು ಹಾನಿ ತರುತ್ತದೆ","a5.1":"ಇಲ್ಲ: ಸಹಸಂಬಂಧ ಮಾತ್ರ; ಇತರ ಅಭ್ಯಾಸಗಳೂ ಪ್ರಭಾವಿಸಬಹುದು","a5.2":"ಇಲ್ಲ: ಶ್ರೀಮಂತ, ಹಸಿರು ನಗರಗಳು ಅನೇಕ ರೀತಿಯಲ್ಲಿ ಬೇರೆ",
  "q6.0":"ಹೇಳಿಕೆ: ಹೊಸ ದಾಟುದಾರಿ ಕಾರುಗಳನ್ನು ನಿಧಾನಗೊಳಿಸುತ್ತದೆ. ಯಾವ ವಿಧಾನ ಉತ್ತಮ ಬೆಂಬಲ: ಸಮೀಕ್ಷೆ, ವೇಗ ಸಂವೇದಕ, ಅಭಿಪ್ರಾಯ?",
  "q6.1":"ಹೇಳಿಕೆ: ಪರೀಕ್ಷಾ ವಾರಗಳಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಗಳು ಗ್ರಂಥಾಲಯವನ್ನು ಹೆಚ್ಚು ಬಳಸುತ್ತಾರೆ. ಉತ್ತಮ ದತ್ತಾಂಶ: ಸಾಲ ದಾಖಲೆ, 10 ಗೆಳೆಯರ ಸಮೀಕ್ಷೆ, ಊಹೆ?",
  "q6.2":"ಹೇಳಿಕೆ: ಒಂದು ಗೊಬ್ಬರ ಇಳುವರಿ ಹೆಚ್ಚಿಸುತ್ತದೆ. ಉತ್ತಮ ವಿಧಾನ: ಅದನ್ನು ಆರಿಸಿದ ಹೊಲಗಳ ಹೋಲಿಕೆ, ಅಥವಾ ಯಾದೃಚ್ಛಿಕ ಪ್ರಯೋಗ?",
  "s6a":"ಹೇಳಿಕೆಯನ್ನು ನೇರವಾಗಿ ಅಳೆಯುವ ವಿಧಾನ ಆರಿಸು.","s6b":"ಕೆಲವು ಅಭಿಪ್ರಾಯಗಳಿಗಿಂತ ದೊಡ್ಡ, ಪಕ್ಷಪಾತರಹಿತ ದತ್ತಾಂಶ ಉತ್ತಮ.",
  "a6.0":"ವೇಗ ಸಂವೇದಕ ದತ್ತಾಂಶ","a6.1":"ಸಾಲ ದಾಖಲೆಗಳು","a6.2":"ಯಾದೃಚ್ಛಿಕ ಪ್ರಯೋಗ"
 }
},
kw:{
  en:{law:["data science","data pipeline","clean the data","cleaning data","data cleaning","filter the data","large data set","big data","metadata","lurking variable","data collection method"],
    ex:{weather:["weather station","sensor readings","readings, 2%","bad values"],library:["library loans","library","by genre","loan records"],icecream:["ice cream","sunburn","lurking"],bus:["bus gps","gps logs","late in rain","support a claim"]},
    param:{n:["rows"],e:["errors"]}},
  es:{law:["ciencia de datos","limpieza de datos","limpiar datos","metadatos","no es causalidad","variable oculta"],
    ex:{weather:["estación meteorológica","lecturas"],library:["biblioteca","préstamos"],icecream:["helados","quemaduras de sol","variable oculta"],bus:["gps de autobuses","registros gps"]},
    param:{n:["filas"]}},
  hi:{law:["डेटा विज्ञान","आँकड़ा विज्ञान","आँकड़ों की सफ़ाई","मेटाडेटा","छिपा चर"],
    ex:{weather:["मौसम केंद्र"],library:["पुस्तकालय"],icecream:["आइसक्रीम","धूप से जलन"],bus:["बस जीपीएस","जीपीएस"]},
    param:{n:["पंक्तियाँ"]}},
  te:{law:["దత్తాంశ శాస్త్రం","దత్తాంశ శుద్ధి","మెటాడేటా","దాగిన చరరాశి"],
    ex:{weather:["వాతావరణ కేంద్రం"],library:["గ్రంథాలయ"],icecream:["ఐస్‌క్రీమ్","ఎండదెబ్బ"],bus:["బస్ జీపీఎస్","జీపీఎస్"]},
    param:{n:["వరుసలు"]}},
  ta:{law:["தரவு அறிவியல்","தரவுத் தூய்மை","மெட்டாடேட்டா","மறைந்த மாறி"],
    ex:{weather:["வானிலை நிலைய"],library:["நூலகக் கடன்","நூலக"],icecream:["பனிக்கூழ்","வெயில் எரிச்சல்"],bus:["பேருந்து புவியிட","புவியிடப் பதிவு"]},
    param:{n:["வரிசைகள்"]}},
  kn:{law:["ದತ್ತಾಂಶ ವಿಜ್ಞಾನ","ದತ್ತಾಂಶ ಶುದ್ಧೀಕರಣ","ಮೆಟಾಡೇಟಾ","ಅಡಗಿದ ಚರ"],
    ex:{weather:["ಹವಾಮಾನ ಕೇಂದ್ರ"],library:["ಗ್ರಂಥಾಲಯ"],icecream:["ಐಸ್‌ಕ್ರೀಮ್","ಬಿಸಿಲಿನ ಸುಡು"],bus:["ಬಸ್ ಜಿಪಿಎಸ್","ಜಿಪಿಎಸ್"]},
    param:{n:["ಸಾಲುಗಳು"]}}
}
});
})(window.TB);
