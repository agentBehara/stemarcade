// Confidence Intervals (proportions and means, z* and t*) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='confint', tx=TB.tr(ID);
const CL=['90 %','95 %','99 %'], ZS=[1.645,1.96,2.576];
const TT=[[6.314,12.706,63.657],[2.92,4.303,9.925],[2.353,3.182,5.841],[2.132,2.776,4.604],[2.015,2.571,4.032],[1.943,2.447,3.707],[1.895,2.365,3.499],[1.86,2.306,3.355],[1.833,2.262,3.25],[1.812,2.228,3.169],
  [1.796,2.201,3.106],[1.782,2.179,3.055],[1.771,2.16,3.012],[1.761,2.145,2.977],[1.753,2.131,2.947],[1.746,2.12,2.921],[1.74,2.11,2.898],[1.734,2.101,2.878],[1.729,2.093,2.861],[1.725,2.086,2.845],
  [1.721,2.08,2.831],[1.717,2.074,2.819],[1.714,2.069,2.807],[1.711,2.064,2.797],[1.708,2.06,2.787],[1.706,2.056,2.779],[1.703,2.052,2.771],[1.701,2.048,2.763],[1.699,2.045,2.756],[1.697,2.042,2.75]];
const tstar=(ci,df)=>{ if(df<=30) return TT[Math.max(1,df)-1][ci]; const z=ZS[ci], d=df; return z+(z*z*z+z)/(4*d)+(5*Math.pow(z,5)+16*z*z*z+3*z)/(96*d*d); };
const fr=x=>x-Math.floor(x), hu=(i,k)=>fr(Math.sin(i*12.9898+k*78.233+0.5)*43758.5453);
const gz=i=>Math.sqrt(-2*Math.log(1-hu(i,3)*0.999999))*Math.cos(6.2832*hu(i,9));
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
const PROP={poll:1,bus:1}, UNIT={poll:'%',bus:'%',phone:'h',react:'ms',plants:'cm'}, CLAIM={poll:50,bus:0,phone:20,react:0,plants:0};
const pack=(r,id)=>{ // estimate, SE, critical value, unit scale (×100 for %)
  if(id==='poll') return {est:r.p1*100,se:r.seP*100,cv:r.z,z:true};
  if(id==='bus') return {est:(r.p1-r.p2)*100,se:r.seD*100,cv:r.z,z:true};
  if(id==='plants') return {est:r.m,se:r.se2,cv:r.t,z:false};
  return {est:r.m,se:r.seM,cv:r.t,z:false}; };
const capture=(r,id)=>{ const k=pack(r,id); let c=0; for(let j=0;j<100;j++){ if(Math.abs(gz(j+201))<=k.cv) c++; } return c; };
TB.topic({
id:ID, subj:'math', ord:10.86, short:"x̄ ± t*·s ÷ √n",
hint:[],
route:[{re:'confidence interval|confidence level|\\d+ ?% confiden|confident that|margin of error (with|for) (z|t)\\*|t-interval|t interval|z\\*|t\\*|intervalo de confianza|nivel de confianza|विश्वास अंतराल|विश्वास स्तर|విశ్వాస్య అంతరం|విశ్వాస అంతరం|நம்பக இடைவெளி|ವಿಶ್ವಾಸಾರ್ಹ ಅಂತರ|ವಿಶ್ವಾಸ ಅಂತರ',s:16}],
formula:'p̂ ± z*√(p̂(1 − p̂) ÷ n)  ·  x̄ ± t*·s ÷ √n',
params:{ C:{l:'p.C',choice:CL}, n:{l:'p.n',u:'',min:3,max:2000,step:1}, p:{l:'p.p',u:'%',min:1,max:99,step:0.5}, q:{l:'p.q',u:'%',min:1,max:99,step:0.5},
  m:{l:'p.m',u:'',min:-100,max:500,step:0.1}, s:{l:'p.s',u:'',min:0.1,max:100,step:0.1} },
examples:[
  {id:'poll',set:{C:CL[1],n:400,p:54,q:50,m:18.4,s:2.5}},
  {id:'phone',set:{C:CL[1],n:25,p:54,q:50,m:18.4,s:2.5}},
  {id:'bus',set:{C:CL[1],n:200,p:82,q:71,m:0,s:1}},
  {id:'react',set:{C:CL[1],n:12,p:50,q:50,m:24,s:30}},
  {id:'plants',set:{C:CL[1],n:20,p:50,q:50,m:3.2,s:4}}
],
calc(p){ const ci=Math.max(0,CL.indexOf(p.C)), n=clamp(Math.round(+p.n||3),3,2000), p1=clamp(+p.p||50,1,99)/100, p2=clamp(+p.q||50,1,99)/100, m=clamp(+p.m||0,-100,500), s=clamp(+p.s||1,0.1,100);
  const z=ZS[ci], df=n-1, t=tstar(ci,df);
  const seP=Math.sqrt(p1*(1-p1)/n), seD=Math.sqrt(p1*(1-p1)/n+p2*(1-p2)/n), seM=s/Math.sqrt(n), se2=Math.sqrt(2*s*s/n);
  return {ci,C:[90,95,99][ci],n,p1,p2,m,s,z,df,t,seP,seD,seM,se2}; },
vals(p,r,ex){ const k=pack(r,ex.id), u=' '+UNIT[ex.id], me=k.cv*k.se;
  return [[k.z?'z*':'t* (df = '+fmt(r.df)+')',fmt(k.cv,3)],['SE',fmt(k.se,3)+u],[tx('v.me'),fmt(me,2)+u],[tx('v.ci'),fmt(k.est-me,2)+' … '+fmt(k.est+me,2)+u]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=ex.id, k=pack(r,id), u=' '+UNIT[id], me=k.cv*k.se, lo=k.est-me, hi=k.est+me, cl=CLAIM[id], inside=cl>=lo&&cl<=hi, n=fmt(r.n), f=v=>fmt(v,2).replace(/^-/,'−'), out=[], S=(q,v)=>tx('sw.'+q,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={n,e:f(k.est),p1:fmt(r.p1*100,1),p2:fmt(r.p2*100,1),a:fmt(Math.abs(k.est),2)};
  out.push(S(id==='react'?(k.est<0?'reactSlow':'reactFast'):id==='plants'?(k.est<0?'plantsShort':'plantsTall'):id,v));
  out.push(S('idea'));
  out.push(S('margin',{cv:fmt(k.cv,3),C:r.C,se:fmt(k.se,3),me:f(me),u}));
  out.push(S('range',{e:f(k.est),me:f(me),lo:f(lo),hi:f(hi),u,C:r.C})+((id==='poll'&&(lo<0||hi>100))||(id==='bus'&&(lo<-100||hi>100))?' '+S('small'):''));
  out.push(S((inside?'in_':'out_')+id,{c:fmt(cl),u}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const id=ex.id, k=pack(r,id), u=' '+UNIT[id], me=k.cv*k.se, lo=k.est-me, hi=k.est+me, cl=CLAIM[id];
  const v={c:fmt(r.C),lo:fmt(lo,1)+u,hi:fmt(hi,1)+u,me:fmt(me,2)+u,n:fmt(r.n),cap:fmt(capture(r,id)),cl:fmt(cl)+u};
  const inside=cl>=lo&&cl<=hi;
  return [tx('t1.'+id,v),tx('t2',v),tx((inside?'t3in.':'t3out.')+id,v),tx('t5.'+(k.z?'z':'t')),tx('t4'),tx('t6.'+id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, ink=THEME.ink, k=pack(r,id), u=UNIT[id], me=k.cv*k.se, lo=k.est-me, hi=k.est+me, cl=CLAIM[id];
  sky(c,W,H);
  label(c,tx('ex.'+id),300,26,THEME.gold,17);
  // number line
  const a=Math.min(lo,cl), b=Math.max(hi,cl), pad=Math.max((b-a)*0.18,me*0.4,0.5), L=a-pad, R=b+pad, x0=40, w=540, X=v=>x0+(v-L)/(R-L)*w, y=150;
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(x0,y); c.lineTo(x0+w,y); c.stroke();
  for(let i=0;i<=4;i++){ const v=L+(R-L)*i/4; c.beginPath(); c.moveTo(X(v),y-5); c.lineTo(X(v),y+5); c.stroke(); txt(c,fmt(v,1),X(v),y+18,THEME.muted,12); }
  const g=done?1:Math.min(1,(t%8)/2);
  c.strokeStyle=THEME.vel; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(X(k.est-me*g),y); c.lineTo(X(k.est+me*g),y); c.stroke(); c.lineCap='butt';
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(k.est),y,8,0,7); c.fill();
  c.strokeStyle=THEME.force; c.lineWidth=3; c.setLineDash([6,5]); c.beginPath(); c.moveTo(X(cl),y-60); c.lineTo(X(cl),y+40); c.stroke(); c.setLineDash([]);
  label(c,tx('c.claim')+' '+fmt(cl)+' '+u,X(cl),y-72,THEME.force,14);
  label(c,(PROP[id]?'p̂':'x̄')+(id==='bus'?'₁ − p̂₂':id==='plants'?'₁ − x̄₂':id==='react'?'_d':'')+' = '+fmt(k.est,2)+' '+u,X(k.est),y-36,THEME.gold,15);
  if(g>=1){ label(c,fmt(lo,2),X(lo),y+44,THEME.vel,14,'right'); label(c,fmt(hi,2),X(hi),y+44,THEME.vel,14,'left'); }
  // repeated-sampling picture: 25 intervals, true value = estimate
  const top=245, rows=25, rh=10, cap=capture(r,id), shown=done?rows:Math.max(1,Math.min(rows,Math.floor((t%8)*4)));
  c.fillStyle=THEME.panel; rr(c,x0-14,top-30,w+28,rows*rh+52,12); c.fill();
  txt(c,tx('c.rep',{c:fmt(r.C)}),x0,top-14,THEME.muted,13,'left',w);
  const half=Math.max(me*2.2,0.0001), X2=v=>x0+w/2+(v-k.est)/half*(w/2-10);
  for(let j=0;j<shown;j++){ const zz=gz(j+201), cen=k.est+zz*k.se, hit=Math.abs(zz)<=k.cv, yy=top+6+j*rh;
    c.strokeStyle=hit?THEME.good:THEME.force; c.lineWidth=hit?3:4; c.beginPath(); c.moveTo(clamp(X2(cen-me),x0,x0+w),yy); c.lineTo(clamp(X2(cen+me),x0,x0+w),yy); c.stroke(); }
  c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(X2(k.est),top); c.lineTo(X2(k.est),top+rows*rh+6); c.stroke();
  txt(c,tx('c.truth'),X2(k.est),top+rows*rh+14,THEME.gold,12,'center',200);
  const ls=[(k.z?'z* = ':'t* = ')+fmt(k.cv,3)+(k.z?'':'  (df = '+fmt(r.df)+')'),'SE = '+fmt(k.se,3)+' '+u,'ME = '+fmt(k.cv,3)+' × '+fmt(k.se,3)+' = '+fmt(me,2),tx('c.int')+' '+fmt(lo,2)+' … '+fmt(hi,2)+' '+u];
  readout(c,ls,600,60);
  label(c,tx('c.cap',{n:fmt(cap)}),770,215,THEME.good,15);
  const inside=cl>=lo&&cl<=hi;
  label(c,inside?tx('c.in'):tx('c.out'),770,260,inside?THEME.fric:THEME.good,15);
  txt(c,id==='poll'?'p̂ ± z*√(p̂(1 − p̂) ÷ n)':id==='bus'?'(p̂₁ − p̂₂) ± z*·SE':id==='plants'?'(x̄₁ − x̄₂) ± t*·SE':'x̄ ± t*·s ÷ √n',770,320,THEME.gold,16,'center',330);
  txt(c,'n = '+fmt(r.n)+(id==='bus'||id==='plants'?' '+tx('c.each'):''),770,355,ink,15,'center',330);
},
problems(p,r,ex){
  const id=ex.id, k=pack(r,id), u=UNIT[id], me=k.cv*k.se, lo=k.est-me, hi=k.est+me;
  const se=id==='poll'?`SE = √(${fmt(r.p1,3)} × ${fmt(1-r.p1,3)} ÷ ${fmt(r.n)}) = ${fmt(r.seP,4)}`:id==='bus'?`SE = √(${fmt(r.p1,3)}·${fmt(1-r.p1,3)} ÷ ${fmt(r.n)} + ${fmt(r.p2,3)}·${fmt(1-r.p2,3)} ÷ ${fmt(r.n)}) = ${fmt(r.seD,4)}`
    :id==='plants'?`SE = √(${fmt(r.s)}² ÷ ${fmt(r.n)} + ${fmt(r.s)}² ÷ ${fmt(r.n)}) = ${fmt(r.se2,3)}`:`SE = ${fmt(r.s)} ÷ √${fmt(r.n)} = ${fmt(r.seM,3)}`;
  const cur={from:true,q:tx('q1.'+id,{c:fmt(r.C),n:fmt(r.n),p:fmt(r.p1*100,1),q:fmt(r.p2*100,1),m:fmt(r.m,1),s:fmt(r.s,1)}),
    steps:[se,(k.z?'z* = ':'t* = ')+fmt(k.cv,3)+(k.z?'':' (df = '+fmt(r.df)+')')+';  ME = '+fmt(k.cv,3)+' × '+fmt(k.se*(PROP[id]?0.01:1),4)+' = '+fmt(me*(PROP[id]?0.01:1),4),tx('s.int',{e:fmt(k.est,2),me:fmt(me,2)})],
    ans:tx('a.int',{c:fmt(r.C),lo:fmt(lo,2)+' '+u,hi:fmt(hi,2)+' '+u})};
  const ph=pick([0.32,0.45,0.58,0.64,0.7]), n2=pick([100,200,400,500]), ci2=pick([0,1,2]), se2=Math.sqrt(ph*(1-ph)/n2), me2=ZS[ci2]*se2;
  const q2={q:tx('q2',{x:fmt(ph*n2),n:n2,c:[90,95,99][ci2]}),steps:[`p̂ = ${fmt(ph*n2)} ÷ ${n2} = ${ph}`,`SE = √(${ph} × ${fmt(1-ph,2)} ÷ ${n2}) = ${fmt(se2,4)}`,`ME = ${ZS[ci2]} × ${fmt(se2,4)} = ${fmt(me2,4)}`],ans:fmt((ph-me2)*100,1)+' % … '+fmt((ph+me2)*100,1)+' %'};
  const n3=pick([10,16,25]), x3=pick([7.2,12.5,48,6.8]), s3=pick([1.2,2,4]), t3=TT[n3-2][1], me3=t3*s3/Math.sqrt(n3);
  const q3={q:tx('q3',{n:n3,x:x3,s:s3}),steps:[`df = ${n3 - 1},  t* = ${t3}`,`ME = ${t3} × ${s3} ÷ √${n3} = ${fmt(me3,3)}`],ans:fmt(x3-me3,2)+' … '+fmt(x3+me3,2)};
  const e4=pick([0.02,0.03,0.04,0.05]), n4=Math.ceil(Math.pow(1.96/e4,2)*0.25);
  const q4={q:tx('q4',{e:fmt(e4*100)}),steps:['ME = z*√(p(1 − p) ÷ n),  p = 0.5',`n = (1.96 ÷ ${e4})² × 0.25 = ${fmt(Math.pow(1.96/e4,2)*0.25,1)}`],ans:tx('a4',{n:n4})};
  const c5=pick([6.8,7.1,15.2,42]), m5=pick([0.3,0.4,1.5,2]);
  const q5={q:tx('q5',{lo:fmt(c5-m5,1),hi:fmt(c5+m5,1)}),steps:[`x̄ = (${fmt(c5-m5,1)} + ${fmt(c5+m5,1)}) ÷ 2 = ${fmt(c5,1)}`,`ME = (${fmt(c5+m5,1)} − ${fmt(c5-m5,1)}) ÷ 2 = ${fmt(m5,1)}`],ans:'x̄ = '+fmt(c5,1)+',  ME = '+fmt(m5,1)};
  const q6={q:tx('q6'),steps:[tx('s6a'),tx('s6b')],ans:tx('a6',{c:pick(['90','95','99'])})};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase(), has=(s,l)=>(l||[]).some(w=>s.includes(w)); let pc=0, gotN=false;
  nums.forEach(n=>{ if(n.kind) return; const bef=low.slice(Math.max(0,n.at-16),n.at), aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').slice(0,18);
    if(/^\s*%/.test(aft)){ n.kind='used'; if(has(aft,K.conf)||has(bef,K.conf)){ const i=[90,95,99].indexOf(Math.round(n.v)); if(i>=0) setP('C',CL[i]); return; } setP(pc++?'q':'p',n.v); return; }
    if(has(bef,K.sw)){ n.kind='used'; setP('s',n.v); return; }
    if(has(bef,K.mw)){ n.kind='used'; setP('m',n.v); return; }
    if(!gotN){ n.kind='used'; gotN=true; setP('n',n.v); return; }
    n.kind='used'; setP('m',n.v); }); },
tests:[
  ["en","95% confidence interval for a proportion: school election poll, 54% of n = 400 students","poll",{"C":"95 %","p":54,"n":400}],
  ["en","confidence interval for a mean: phone battery life, n = 25, mean 18.4 h, sd 2.5","phone",{"n":25,"m":18.4,"s":2.5}],
  ["en","confidence interval for the difference of two proportions: two bus routes on time 82% and 71%","bus",{"p":82,"q":71}],
  ["en","paired t interval: reaction time before and after training, 12 players","react",{"n":12}],
  ["en","two-sample t interval: plant height with two fertilisers, 20 plants each","plants",{"n":20}],
  ["es","intervalo de confianza del 99 % para una proporción: encuesta electoral escolar, 300 alumnos","poll",{"C":"99 %","n":300}],
  ["es","intervalo de confianza para la media: batería de teléfono, n = 30","phone",{"n":30}],
  ["hi","विश्वास अंतराल: फ़ोन बैटरी की आयु, 25 फ़ोन","phone",{"n":25}],
  ["hi","दो बस मार्गों के समय पर पहुँचने का विश्वास अंतराल","bus",{}],
  ["te","విశ్వాస అంతరం: పాఠశాల ఎన్నికల సర్వే, 400 విద్యార్థులు","poll",{"n":400}],
  ["te","జత t అంతరం: శిక్షణ ముందు, తర్వాత ప్రతిచర్య సమయం","react",{}],
  ["ta","நம்பக இடைவெளி: இரண்டு உரங்கள், செடி உயரம்","plants",{}],
  ["ta","நம்பக இடைவெளி: பள்ளித் தேர்தல் கணக்கெடுப்பு 54 %","poll",{"p":54}],
  ["kn","ವಿಶ್ವಾಸ ಅಂತರ: ಫೋನ್ ಬ್ಯಾಟರಿ ಬಾಳಿಕೆ","phone",{}],
  ["kn","ವಿಶ್ವಾಸ ಅಂತರ: ಎರಡು ಬಸ್ ಮಾರ್ಗಗಳು ಸಮಯಕ್ಕೆ","bus",{}]
],
i18n:{
 en:{
  "sw.poll":"We ask {n} random students who they will vote for: {e} % say our candidate.","sw.phone":"We test {n} phones; their battery lasts {e} h on average (the maker claims 20 h).","sw.bus":"We check {n} trips on each of two bus routes. Route A is on time {p1} % of the time, route B {p2} %. A minus B = {e} %.","sw.reactSlow":"{n} players train. Their reaction time gets {a} ms slower on average (ms: thousandths of a second).","sw.reactFast":"{n} players train. Their reaction time gets {a} ms faster on average (ms: thousandths of a second).","sw.plantsShort":"{n} plants get fertiliser A and {n} get B. A's plants are {a} cm shorter on average (A minus B = {e} cm).","sw.plantsTall":"{n} plants get fertiliser A and {n} get B. A's plants are {a} cm taller on average (A minus B = {e} cm).","sw.idea":"One sample can't give the exact true answer, so we give a <b>range</b>: our number ± a <b>margin of error</b> (how far off we might be).","sw.margin":"Margin = {cv} (for {C} % sure) × {se} (the usual wobble between samples) = <b>{me}{u}</b>.","sw.range":"Range: {e} − {me} to {e} + {me}, so <b>{lo} to {hi}{u}</b>. We are {C} % confident the true value is in there.","sw.small":"(A share cannot go below 0 % or above 100 %: this sample is too small for the method.)","sw.in_poll":"{c}{u} is <b>inside</b> the range, so we cannot say the candidate will win.","sw.in_phone":"{c}{u} is <b>inside</b> the range, so the 20 h claim could be true.","sw.in_bus":"{c}{u} is <b>inside</b> the range, so the two routes might be the same.","sw.in_react":"{c}{u} is <b>inside</b> the range, so training might do nothing.","sw.in_plants":"{c}{u} is <b>inside</b> the range, so the fertilisers might be the same.","sw.out_poll":"{c}{u} is <b>outside</b> the range, so the candidate really looks ahead.","sw.out_phone":"{c}{u} is <b>outside</b> the range, so the 20 h claim looks wrong.","sw.out_bus":"{c}{u} is <b>outside</b> the range, so the routes really differ.","sw.out_react":"{c}{u} is <b>outside</b> the range, so training really changed the time.","sw.out_plants":"{c}{u} is <b>outside</b> the range, so one fertiliser really works better.","sw.try":"Try it: make the sample size n bigger and watch the blue range on the line get narrower.",
  "name":"Confidence Intervals: Proportions and Means",
  "fsub":"estimate ± margin of error, where ME = critical value × standard error; z* for proportions, t* with df = n − 1 for means",
  "idea":"One sample cannot give the exact population value, so we give a range: estimate ± margin of error. The confidence level says how often this method captures the true value over many samples. A higher level or a smaller sample makes the interval wider.",
  "p.C":"confidence level","p.n":"sample size n (each group)","p.p":"sample proportion p̂ (or p̂₁)","p.q":"second proportion p̂₂","p.m":"sample mean x̄ (or difference)","p.s":"sample SD s",
  "ex.poll":"🗳️ School election poll","ex.phone":"🔋 Phone battery life","ex.bus":"🚌 Two bus routes on time","ex.react":"🏃 Reaction time after training","ex.plants":"🌱 Two fertilisers",
  "v.me":"margin of error","v.ci":"interval",
  "c.claim":"claim","c.rep":"25 samples, {c} % intervals: green = caught the true value","c.truth":"true value","c.int":"interval:","c.cap":"{n} of 100 intervals caught it","c.in":"claim inside: still plausible","c.out":"claim outside: not plausible","c.each":"in each group",
  "t1.poll":"We are {c} % confident that the true share of students voting for the candidate is between {lo} and {hi}.",
  "t1.phone":"We are {c} % confident that the mean battery life of all phones of this model is between {lo} and {hi}.",
  "t1.bus":"We are {c} % confident that route A's on-time rate minus route B's is between {lo} and {hi}.",
  "t1.react":"We are {c} % confident that training lowers mean reaction time by between {lo} and {hi} (paired: the same {n} players before and after).",
  "t1.plants":"We are {c} % confident that the mean height with fertiliser A minus fertiliser B is between {lo} and {hi}.",
  "t2":"Confidence level: if we repeated the sampling many times, about {c} % of intervals made this way would contain the true value. In the simulation {cap} of 100 did. It is not the chance that this one interval is right.",
  "t3in.poll":"50 % is inside the interval, so the poll does not show the candidate is winning: more than half is plausible, but so is less.",
  "t3out.poll":"The whole interval is above 50 %, so the poll gives convincing evidence that the candidate has majority support.",
  "t3in.phone":"The advertised 20 h is inside the interval, so the claim is plausible.","t3out.phone":"The advertised 20 h is outside the interval: the data contradict the claim.",
  "t3in.bus":"0 is inside the interval, so the two routes may have the same on-time rate.","t3out.bus":"0 is outside the interval, so the routes really differ.",
  "t3in.react":"0 is inside the interval, so the training effect could be zero.","t3out.react":"0 is outside the interval, so training really changed reaction time.",
  "t3in.plants":"0 is inside the interval, so the fertilisers may give the same mean height.","t3out.plants":"0 is outside the interval, so one fertiliser really gives taller plants.",
  "t5.z":"Conditions: a random sample, n at most 10 % of the population, and at least 10 successes and 10 failures in each group.",
  "t5.t":"Conditions: random sample(s); the data look roughly normal or n ≥ 30. Use t* because s estimates σ; t* shrinks towards z* as df grows.",
  "t4":"Ask: what happens to the margin of error if the level goes from 95 % to 99 %? If n becomes 4 times bigger? (Wider; half as wide.)",
  "t6.poll":"News polls say \"± 3 points\": that is the margin of error of a 95 % interval with about 1000 people.",
  "t6.phone":"Factories test a sample of batteries, not every one, and print a range they can stand behind.",
  "t6.bus":"Two independent samples of trips: the standard errors add as squares, so a difference has a bigger SE than each rate.",
  "t6.react":"Paired data: work with the differences (before − after) as one sample. This removes player-to-player variation.",
  "t6.plants":"Two independent groups of plants: SE = √(s₁² ÷ n₁ + s₂² ÷ n₂), with conservative df = smaller n − 1.",
  "q1.poll":"On the board: in a poll of {n} students, p̂ = {p} %. Build a {c} % confidence interval for the true proportion.",
  "q1.phone":"On the board: {n} phones, x̄ = {m} h, s = {s} h. Build a {c} % confidence interval for the mean battery life.",
  "q1.bus":"On the board: {n} trips on each route, p̂₁ = {p} %, p̂₂ = {q} %. Build a {c} % interval for p₁ − p₂.",
  "q1.react":"On the board: {n} players, mean drop in reaction time x̄_d = {m} ms, s_d = {s} ms. Build a {c} % paired t interval.",
  "q1.plants":"On the board: {n} plants per fertiliser, x̄₁ − x̄₂ = {m} cm, both s = {s} cm. Build a {c} % two-sample t interval.",
  "s.int":"interval = {e} ± {me}","a.int":"{c} % interval: {lo} to {hi}",
  "q2":"In a random sample of {n} students, {x} have a part-time job. Build a {c} % confidence interval for the proportion.",
  "q3":"A random sample of {n} values has x̄ = {x} and s = {s}. Build a 95 % t interval for the mean.",
  "q4":"How large a sample is needed for a 95 % margin of error of at most {e} % for a proportion (use p = 0.5)?","a4":"n = {n}",
  "q5":"A 95 % confidence interval for the mean is ({lo}, {hi}). Find the sample mean and the margin of error.",
  "q6":"A student says: \"There is a 95 % chance the true mean is in our interval.\" Correct the sentence.",
  "s6a":"The true mean is fixed; it is either in this interval or not.","s6b":"The 95 % describes the method over many samples.","a6":"\"We are {c} % confident: about {c} % of intervals made this way capture the true mean.\""
 },
 es:{
  "sw.poll":"Preguntamos a {n} alumnos al azar a quién van a votar: el {e} % dice que a nuestra candidata.","sw.phone":"Probamos {n} teléfonos; su batería dura de media {e} h (el fabricante dice 20 h).","sw.bus":"Revisamos {n} viajes en cada una de dos líneas de autobús. La línea A llega a tiempo el {p1} % de las veces y la B el {p2} %. A menos B = {e} %.","sw.reactSlow":"{n} jugadores entrenan. Su tiempo de reacción se hace de media {a} ms más lento (ms: milésimas de segundo).","sw.reactFast":"{n} jugadores entrenan. Su tiempo de reacción se hace de media {a} ms más rápido (ms: milésimas de segundo).","sw.plantsShort":"{n} plantas reciben el fertilizante A y {n} el B. Las plantas de A son de media {a} cm más bajas (A menos B = {e} cm).","sw.plantsTall":"{n} plantas reciben el fertilizante A y {n} el B. Las plantas de A son de media {a} cm más altas (A menos B = {e} cm).","sw.idea":"Una sola muestra no puede dar la respuesta verdadera exacta, así que damos un <b>intervalo</b>: nuestro número ± un <b>margen de error</b> (cuánto podríamos equivocarnos).","sw.margin":"Margen = {cv} (para estar seguros al {C} %) × {se} (la variación habitual entre muestras) = <b>{me}{u}</b>.","sw.range":"Intervalo: de {e} − {me} a {e} + {me}, o sea <b>de {lo} a {hi}{u}</b>. Tenemos una confianza del {C} % en que el valor verdadero está ahí.","sw.small":"(Una proporción no puede bajar de 0 % ni pasar de 100 %: esta muestra es demasiado pequeña para el método.)","sw.in_poll":"{c}{u} está <b>dentro</b> del intervalo, así que no podemos decir que la candidata vaya a ganar.","sw.in_phone":"{c}{u} está <b>dentro</b> del intervalo, así que lo de las 20 h podría ser cierto.","sw.in_bus":"{c}{u} está <b>dentro</b> del intervalo, así que las dos líneas podrían ser iguales.","sw.in_react":"{c}{u} está <b>dentro</b> del intervalo, así que el entrenamiento podría no servir de nada.","sw.in_plants":"{c}{u} está <b>dentro</b> del intervalo, así que los fertilizantes podrían ser iguales.","sw.out_poll":"{c}{u} está <b>fuera</b> del intervalo, así que la candidata parece ir de verdad por delante.","sw.out_phone":"{c}{u} está <b>fuera</b> del intervalo, así que lo de las 20 h parece falso.","sw.out_bus":"{c}{u} está <b>fuera</b> del intervalo, así que las líneas son de verdad distintas.","sw.out_react":"{c}{u} está <b>fuera</b> del intervalo, así que el entrenamiento sí cambió el tiempo.","sw.out_plants":"{c}{u} está <b>fuera</b> del intervalo, así que un fertilizante funciona de verdad mejor.","sw.try":"Pruébalo: haz más grande el tamaño de muestra n y mira cómo el intervalo azul de la recta se estrecha.",
  "name":"Intervalos de confianza: proporciones y medias",
  "fsub":"estimación ± margen de error, con ME = valor crítico × error estándar; z* para proporciones, t* con gl = n − 1 para medias",
  "idea":"Una muestra no da el valor exacto de la población, así que damos un rango: estimación ± margen de error. El nivel de confianza dice con qué frecuencia este método atrapa el valor verdadero en muchas muestras. Un nivel mayor o una muestra menor hacen el intervalo más ancho.",
  "p.C":"nivel de confianza","p.n":"tamaño de muestra n (cada grupo)","p.p":"proporción muestral p̂ (o p̂₁)","p.q":"segunda proporción p̂₂","p.m":"media muestral x̄ (o diferencia)","p.s":"desviación típica s",
  "ex.poll":"🗳️ Encuesta electoral escolar","ex.phone":"🔋 Duración de la batería","ex.bus":"🚌 Dos rutas de autobús puntuales","ex.react":"🏃 Tiempo de reacción tras entrenar","ex.plants":"🌱 Dos abonos",
  "v.me":"margen de error","v.ci":"intervalo",
  "c.claim":"afirmación","c.rep":"25 muestras, intervalos del {c} %: verde = atrapó el valor verdadero","c.truth":"valor verdadero","c.int":"intervalo:","c.cap":"{n} de 100 intervalos lo atraparon","c.in":"afirmación dentro: aún plausible","c.out":"afirmación fuera: no plausible","c.each":"en cada grupo",
  "t1.poll":"Tenemos un {c} % de confianza en que la proporción real de alumnos que votan por la candidata está entre {lo} y {hi}.",
  "t1.phone":"Tenemos un {c} % de confianza en que la duración media de la batería de este modelo está entre {lo} y {hi}.",
  "t1.bus":"Tenemos un {c} % de confianza en que la puntualidad de la ruta A menos la de la ruta B está entre {lo} y {hi}.",
  "t1.react":"Tenemos un {c} % de confianza en que entrenar baja el tiempo medio de reacción entre {lo} y {hi} (pareado: los mismos {n} jugadores antes y después).",
  "t1.plants":"Tenemos un {c} % de confianza en que la altura media con el abono A menos el abono B está entre {lo} y {hi}.",
  "t2":"Nivel de confianza: si repitiéramos el muestreo muchas veces, cerca del {c} % de los intervalos hechos así contendría el valor verdadero. En la simulación lo hicieron {cap} de 100. No es la probabilidad de que este intervalo concreto acierte.",
  "t3in.poll":"El 50 % está dentro del intervalo, así que la encuesta no demuestra que la candidata gane: más de la mitad es plausible, pero menos también.",
  "t3out.poll":"Todo el intervalo está por encima del 50 %: la encuesta da pruebas convincentes de apoyo mayoritario.",
  "t3in.phone":"Las 20 h anunciadas están dentro del intervalo: la afirmación es plausible.","t3out.phone":"Las 20 h anunciadas están fuera del intervalo: los datos contradicen la afirmación.",
  "t3in.bus":"El 0 está dentro del intervalo: las dos rutas pueden tener la misma puntualidad.","t3out.bus":"El 0 está fuera del intervalo: las rutas sí difieren.",
  "t3in.react":"El 0 está dentro del intervalo: el efecto del entrenamiento podría ser nulo.","t3out.react":"El 0 está fuera del intervalo: el entrenamiento sí cambió el tiempo de reacción.",
  "t3in.plants":"El 0 está dentro del intervalo: los abonos pueden dar la misma altura media.","t3out.plants":"El 0 está fuera del intervalo: un abono sí da plantas más altas.",
  "t5.z":"Condiciones: muestra aleatoria, n como mucho el 10 % de la población y al menos 10 éxitos y 10 fracasos en cada grupo.",
  "t5.t":"Condiciones: muestra(s) aleatoria(s); datos más o menos normales o n ≥ 30. Se usa t* porque s estima σ; t* se acerca a z* al crecer gl.",
  "t4":"Pregunta: ¿qué pasa con el margen de error si el nivel sube del 95 % al 99 %? ¿Y si n se hace 4 veces mayor? (Más ancho; la mitad de ancho.)",
  "t6.poll":"Las encuestas de prensa dicen \"± 3 puntos\": es el margen de error de un intervalo del 95 % con unas 1000 personas.",
  "t6.phone":"Las fábricas prueban una muestra de baterías, no todas, y publican un rango que pueden respaldar.",
  "t6.bus":"Dos muestras independientes de viajes: los errores estándar se suman al cuadrado, así que una diferencia tiene más SE que cada tasa.",
  "t6.react":"Datos pareados: se trabaja con las diferencias (antes − después) como una sola muestra. Así se quita la variación entre jugadores.",
  "t6.plants":"Dos grupos independientes de plantas: SE = √(s₁² ÷ n₁ + s₂² ÷ n₂), con gl prudentes = n menor − 1.",
  "q1.poll":"En la pizarra: en una encuesta a {n} alumnos, p̂ = {p} %. Construye un intervalo de confianza del {c} % para la proporción real.",
  "q1.phone":"En la pizarra: {n} teléfonos, x̄ = {m} h, s = {s} h. Construye un intervalo del {c} % para la duración media.",
  "q1.bus":"En la pizarra: {n} viajes en cada ruta, p̂₁ = {p} %, p̂₂ = {q} %. Construye un intervalo del {c} % para p₁ − p₂.",
  "q1.react":"En la pizarra: {n} jugadores, bajada media del tiempo de reacción x̄_d = {m} ms, s_d = {s} ms. Construye un intervalo t pareado del {c} %.",
  "q1.plants":"En la pizarra: {n} plantas por abono, x̄₁ − x̄₂ = {m} cm, ambas s = {s} cm. Construye un intervalo t de dos muestras del {c} %.",
  "s.int":"intervalo = {e} ± {me}","a.int":"intervalo del {c} %: de {lo} a {hi}",
  "q2":"En una muestra aleatoria de {n} alumnos, {x} tienen trabajo a tiempo parcial. Construye un intervalo de confianza del {c} % para la proporción.",
  "q3":"Una muestra aleatoria de {n} valores tiene x̄ = {x} y s = {s}. Construye un intervalo t del 95 % para la media.",
  "q4":"¿Qué tamaño de muestra hace falta para un margen de error del 95 % de como mucho {e} % en una proporción (usa p = 0.5)?","a4":"n = {n}",
  "q5":"Un intervalo de confianza del 95 % para la media es ({lo}, {hi}). Halla la media muestral y el margen de error.",
  "q6":"Un alumno dice: \"Hay un 95 % de probabilidad de que la media real esté en nuestro intervalo.\" Corrige la frase.",
  "s6a":"La media real es fija: está o no está en este intervalo.","s6b":"El 95 % describe el método en muchas muestras.","a6":"\"Tenemos un {c} % de confianza: cerca del {c} % de los intervalos hechos así atrapan la media real.\""
 },
 hi:{
  "sw.poll":"हम {n} यादृच्छिक विद्यार्थियों से पूछते हैं कि वे किसे वोट देंगे: {e} % हमारे उम्मीदवार का नाम लेते हैं।","sw.phone":"हम {n} फ़ोन जाँचते हैं; उनकी बैटरी औसतन {e} h चलती है (निर्माता 20 h का दावा करता है)।","sw.bus":"हम दो बस मार्गों में से हर एक की {n} यात्राएँ जाँचते हैं। मार्ग A {p1} % बार समय पर है, मार्ग B {p2} %। A घटा B = {e} %।","sw.reactSlow":"{n} खिलाड़ी अभ्यास करते हैं। उनकी प्रतिक्रिया का समय औसतन {a} ms धीमा हो जाता है (ms: सेकंड का हज़ारवाँ भाग)।","sw.reactFast":"{n} खिलाड़ी अभ्यास करते हैं। उनकी प्रतिक्रिया का समय औसतन {a} ms तेज़ हो जाता है (ms: सेकंड का हज़ारवाँ भाग)।","sw.plantsShort":"{n} पौधों को उर्वरक A और {n} को उर्वरक B मिलता है। A वाले पौधे औसतन {a} cm छोटे हैं (A घटा B = {e} cm)।","sw.plantsTall":"{n} पौधों को उर्वरक A और {n} को उर्वरक B मिलता है। A वाले पौधे औसतन {a} cm लंबे हैं (A घटा B = {e} cm)।","sw.idea":"एक प्रतिदर्श सटीक असली उत्तर नहीं दे सकता, इसलिए हम एक <b>परिसर</b> देते हैं: हमारी संख्या ± <b>त्रुटि सीमा</b> (हम कितना चूक सकते हैं)।","sw.margin":"त्रुटि सीमा = {cv} ({C} % भरोसे के लिए) × {se} (प्रतिदर्शों के बीच आम उतार-चढ़ाव) = <b>{me}{u}</b>।","sw.range":"परिसर: {e} − {me} से {e} + {me} तक, यानी <b>{lo} से {hi}{u} तक</b>। हमें {C} % भरोसा है कि असली मान इसी में है।","sw.small":"(कोई हिस्सा 0 % से कम या 100 % से ज़्यादा नहीं हो सकता: यह प्रतिदर्श इस विधि के लिए बहुत छोटा है।)","sw.in_poll":"{c}{u} परिसर के <b>अंदर</b> है, इसलिए हम नहीं कह सकते कि उम्मीदवार जीतेगा।","sw.in_phone":"{c}{u} परिसर के <b>अंदर</b> है, इसलिए 20 h का दावा सच हो सकता है।","sw.in_bus":"{c}{u} परिसर के <b>अंदर</b> है, इसलिए दोनों मार्ग एक जैसे हो सकते हैं।","sw.in_react":"{c}{u} परिसर के <b>अंदर</b> है, इसलिए हो सकता है अभ्यास से कोई फ़र्क न पड़े।","sw.in_plants":"{c}{u} परिसर के <b>अंदर</b> है, इसलिए दोनों उर्वरक एक जैसे हो सकते हैं।","sw.out_poll":"{c}{u} परिसर के <b>बाहर</b> है, इसलिए उम्मीदवार सच में आगे लगता है।","sw.out_phone":"{c}{u} परिसर के <b>बाहर</b> है, इसलिए 20 h का दावा गलत लगता है।","sw.out_bus":"{c}{u} परिसर के <b>बाहर</b> है, इसलिए मार्ग सच में अलग हैं।","sw.out_react":"{c}{u} परिसर के <b>बाहर</b> है, इसलिए अभ्यास ने सच में समय बदला।","sw.out_plants":"{c}{u} परिसर के <b>बाहर</b> है, इसलिए एक उर्वरक सच में बेहतर काम करता है।","sw.try":"करके देखिए: प्रतिदर्श आकार n बढ़ाइए और रेखा पर नीले परिसर को पतला होते देखिए।",
  "name":"विश्वास अंतराल: अनुपात और माध्य",
  "fsub":"आकलन ± त्रुटि सीमा, जहाँ ME = क्रांतिक मान × मानक त्रुटि; अनुपात के लिए z*, माध्य के लिए स्वातंत्र्य कोटि n − 1 के साथ t*",
  "idea":"एक प्रतिदर्श समष्टि का सटीक मान नहीं दे सकता, इसलिए हम एक परास देते हैं: आकलन ± त्रुटि सीमा। विश्वास स्तर बताता है कि कई प्रतिदर्शों में यह विधि कितनी बार सही मान को पकड़ती है। ऊँचा स्तर या छोटा प्रतिदर्श अंतराल को चौड़ा करता है।",
  "p.C":"विश्वास स्तर","p.n":"प्रतिदर्श आकार n (हर समूह)","p.p":"प्रतिदर्श अनुपात p̂ (या p̂₁)","p.q":"दूसरा अनुपात p̂₂","p.m":"प्रतिदर्श माध्य x̄ (या अंतर)","p.s":"प्रतिदर्श मानक विचलन s",
  "ex.poll":"🗳️ स्कूल चुनाव सर्वे","ex.phone":"🔋 फ़ोन बैटरी की आयु","ex.bus":"🚌 दो बस मार्ग समय पर","ex.react":"🏃 प्रशिक्षण के बाद प्रतिक्रिया समय","ex.plants":"🌱 दो उर्वरक",
  "v.me":"त्रुटि सीमा","v.ci":"अंतराल",
  "c.claim":"दावा","c.rep":"25 प्रतिदर्श, {c} % अंतराल: हरा = सही मान पकड़ा","c.truth":"सही मान","c.int":"अंतराल:","c.cap":"100 में से {n} अंतरालों ने पकड़ा","c.in":"दावा भीतर: संभव है","c.out":"दावा बाहर: संभव नहीं","c.each":"हर समूह में",
  "t1.poll":"हमें {c} % विश्वास है कि उम्मीदवार को वोट देने वाले विद्यार्थियों का सही अनुपात {lo} और {hi} के बीच है।",
  "t1.phone":"हमें {c} % विश्वास है कि इस मॉडल के सभी फ़ोनों की माध्य बैटरी आयु {lo} और {hi} के बीच है।",
  "t1.bus":"हमें {c} % विश्वास है कि मार्ग क की समयनिष्ठा दर घटा मार्ग ख की दर {lo} और {hi} के बीच है।",
  "t1.react":"हमें {c} % विश्वास है कि प्रशिक्षण माध्य प्रतिक्रिया समय को {lo} से {hi} तक घटाता है (युग्मित: वही {n} खिलाड़ी पहले और बाद में)।",
  "t1.plants":"हमें {c} % विश्वास है कि उर्वरक क से माध्य ऊँचाई घटा उर्वरक ख से माध्य ऊँचाई {lo} और {hi} के बीच है।",
  "t2":"विश्वास स्तर: यदि प्रतिदर्श कई बार दोहराएँ, तो इस तरह बने लगभग {c} % अंतरालों में सही मान होगा। अनुकरण में 100 में से {cap} में था। यह इस एक अंतराल के सही होने की प्रायिकता नहीं है।",
  "t3in.poll":"50 % अंतराल के भीतर है, इसलिए सर्वे यह नहीं दिखाता कि उम्मीदवार जीत रही है: आधे से अधिक संभव है, पर कम भी।",
  "t3out.poll":"पूरा अंतराल 50 % से ऊपर है, इसलिए सर्वे बहुमत समर्थन का ठोस प्रमाण देता है।",
  "t3in.phone":"विज्ञापित 20 घंटे अंतराल के भीतर हैं, इसलिए दावा संभव है।","t3out.phone":"विज्ञापित 20 घंटे अंतराल के बाहर हैं: आँकड़े दावे का खंडन करते हैं।",
  "t3in.bus":"0 अंतराल के भीतर है, इसलिए दोनों मार्गों की दर समान हो सकती है।","t3out.bus":"0 अंतराल के बाहर है, इसलिए मार्ग सचमुच अलग हैं।",
  "t3in.react":"0 अंतराल के भीतर है, इसलिए प्रशिक्षण का प्रभाव शून्य भी हो सकता है।","t3out.react":"0 अंतराल के बाहर है, इसलिए प्रशिक्षण ने सचमुच प्रतिक्रिया समय बदला।",
  "t3in.plants":"0 अंतराल के भीतर है, इसलिए दोनों उर्वरक समान माध्य ऊँचाई दे सकते हैं।","t3out.plants":"0 अंतराल के बाहर है, इसलिए एक उर्वरक सचमुच ऊँचे पौधे देता है।",
  "t5.z":"शर्तें: यादृच्छिक प्रतिदर्श, n समष्टि का अधिकतम 10 %, और हर समूह में कम से कम 10 सफलताएँ और 10 असफलताएँ।",
  "t5.t":"शर्तें: यादृच्छिक प्रतिदर्श; आँकड़े लगभग प्रसामान्य या n ≥ 30। t* इसलिए क्योंकि s, σ का आकलन है; स्वातंत्र्य कोटि बढ़ने पर t*, z* के पास आता है।",
  "t4":"पूछो: स्तर 95 % से 99 % हो तो त्रुटि सीमा का क्या होगा? n 4 गुना हो तो? (चौड़ा; आधा चौड़ा।)",
  "t6.poll":"समाचार सर्वे \"± 3 अंक\" कहते हैं: यह लगभग 1000 लोगों वाले 95 % अंतराल की त्रुटि सीमा है।",
  "t6.phone":"कारख़ाने हर बैटरी नहीं, एक प्रतिदर्श जाँचते हैं और ऐसा परास छापते हैं जिस पर टिक सकें।",
  "t6.bus":"यात्राओं के दो स्वतंत्र प्रतिदर्श: मानक त्रुटियाँ वर्गों में जुड़ती हैं, इसलिए अंतर की SE हर दर से बड़ी होती है।",
  "t6.react":"युग्मित आँकड़े: अंतरों (पहले − बाद) को एक प्रतिदर्श मानो। इससे खिलाड़ियों के बीच का अंतर हट जाता है।",
  "t6.plants":"पौधों के दो स्वतंत्र समूह: SE = √(s₁² ÷ n₁ + s₂² ÷ n₂), सावधानी से स्वातंत्र्य कोटि = छोटा n − 1।",
  "q1.poll":"बोर्ड पर: {n} विद्यार्थियों के सर्वे में p̂ = {p} %। सही अनुपात के लिए {c} % विश्वास अंतराल बनाओ।",
  "q1.phone":"बोर्ड पर: {n} फ़ोन, x̄ = {m} घंटे, s = {s} घंटे। माध्य बैटरी आयु के लिए {c} % विश्वास अंतराल बनाओ।",
  "q1.bus":"बोर्ड पर: हर मार्ग पर {n} यात्राएँ, p̂₁ = {p} %, p̂₂ = {q} %। p₁ − p₂ के लिए {c} % अंतराल बनाओ।",
  "q1.react":"बोर्ड पर: {n} खिलाड़ी, प्रतिक्रिया समय में माध्य कमी x̄_d = {m} ms, s_d = {s} ms। {c} % युग्मित t अंतराल बनाओ।",
  "q1.plants":"बोर्ड पर: हर उर्वरक के {n} पौधे, x̄₁ − x̄₂ = {m} cm, दोनों s = {s} cm। {c} % दो-प्रतिदर्श t अंतराल बनाओ।",
  "s.int":"अंतराल = {e} ± {me}","a.int":"{c} % अंतराल: {lo} से {hi}",
  "q2":"{n} विद्यार्थियों के यादृच्छिक प्रतिदर्श में {x} अंशकालिक काम करते हैं। अनुपात के लिए {c} % विश्वास अंतराल बनाओ।",
  "q3":"{n} मानों के यादृच्छिक प्रतिदर्श में x̄ = {x} और s = {s}। माध्य के लिए 95 % t अंतराल बनाओ।",
  "q4":"किसी अनुपात के लिए 95 % त्रुटि सीमा अधिकतम {e} % रखने को कितना बड़ा प्रतिदर्श चाहिए (p = 0.5 लो)?","a4":"n = {n}",
  "q5":"माध्य का 95 % विश्वास अंतराल ({lo}, {hi}) है। प्रतिदर्श माध्य और त्रुटि सीमा ज्ञात करो।",
  "q6":"एक विद्यार्थी कहता है: \"95 % प्रायिकता है कि सही माध्य हमारे अंतराल में है।\" वाक्य सुधारो।",
  "s6a":"सही माध्य स्थिर है; वह इस अंतराल में है या नहीं है।","s6b":"95 % कई प्रतिदर्शों पर विधि के बारे में है।","a6":"\"हमें {c} % विश्वास है: इस तरह बने लगभग {c} % अंतराल सही माध्य को पकड़ते हैं।\""
 },
 te:{
  "sw.poll":"యాదృచ్ఛికంగా ఎంచుకున్న {n} మంది విద్యార్థులను ఎవరికి ఓటు వేస్తారని అడుగుతాం: {e} % మంది మన అభ్యర్థి పేరు చెబుతారు.","sw.phone":"{n} ఫోన్లను పరీక్షిస్తాం; వాటి బ్యాటరీ సగటున {e} h పనిచేస్తుంది (తయారీదారు 20 h అని చెబుతారు).","sw.bus":"రెండు బస్సు మార్గాల్లో ఒక్కోదానిలో {n} ప్రయాణాలను పరిశీలిస్తాం. మార్గం A {p1} % సార్లు సమయానికి వస్తుంది, మార్గం B {p2} %. A తీసివేత B = {e} %.","sw.reactSlow":"{n} మంది ఆటగాళ్లు శిక్షణ పొందుతారు. వారి ప్రతిస్పందన సమయం సగటున {a} ms నెమ్మదవుతుంది (ms: సెకనులో వెయ్యోవంతు).","sw.reactFast":"{n} మంది ఆటగాళ్లు శిక్షణ పొందుతారు. వారి ప్రతిస్పందన సమయం సగటున {a} ms వేగవంతమవుతుంది (ms: సెకనులో వెయ్యోవంతు).","sw.plantsShort":"{n} మొక్కలకు ఎరువు A, {n} మొక్కలకు ఎరువు B వేస్తారు. A మొక్కలు సగటున {a} cm పొట్టిగా ఉన్నాయి (A తీసివేత B = {e} cm).","sw.plantsTall":"{n} మొక్కలకు ఎరువు A, {n} మొక్కలకు ఎరువు B వేస్తారు. A మొక్కలు సగటున {a} cm పొడవుగా ఉన్నాయి (A తీసివేత B = {e} cm).","sw.idea":"ఒక్క నమూనా ఖచ్చితమైన నిజమైన జవాబు ఇవ్వలేదు, కాబట్టి ఒక <b>వ్యాప్తి</b> ఇస్తాం: మన సంఖ్య ± <b>దోష పరిమితి</b> (మనం ఎంత తప్పవచ్చు).","sw.margin":"దోష పరిమితి = {cv} ({C} % నమ్మకం కోసం) × {se} (నమూనాల మధ్య సాధారణ ఊగిసలాట) = <b>{me}{u}</b>.","sw.range":"వ్యాప్తి: కింది అంచు {e} − {me}, పై అంచు {e} + {me}; అంటే <b>కింది అంచు {lo}, పై అంచు {hi}{u}</b>. నిజమైన విలువ ఇందులో ఉందని మనకు {C} % నమ్మకం.","sw.small":"(ఒక వాటా 0 % కంటే తక్కువ, 100 % కంటే ఎక్కువ కాదు: ఈ పద్ధతికి ఈ నమూనా చాలా చిన్నది.)","sw.in_poll":"{c}{u} వ్యాప్తి <b>లోపల</b> ఉంది, కాబట్టి అభ్యర్థి గెలుస్తారని చెప్పలేం.","sw.in_phone":"{c}{u} వ్యాప్తి <b>లోపల</b> ఉంది, కాబట్టి 20 h అనే వాదన నిజం కావచ్చు.","sw.in_bus":"{c}{u} వ్యాప్తి <b>లోపల</b> ఉంది, కాబట్టి రెండు మార్గాలూ ఒకేలా ఉండవచ్చు.","sw.in_react":"{c}{u} వ్యాప్తి <b>లోపల</b> ఉంది, కాబట్టి శిక్షణ వల్ల ఏ మార్పూ లేకపోవచ్చు.","sw.in_plants":"{c}{u} వ్యాప్తి <b>లోపల</b> ఉంది, కాబట్టి రెండు ఎరువులూ ఒకేలా ఉండవచ్చు.","sw.out_poll":"{c}{u} వ్యాప్తి <b>బయట</b> ఉంది, కాబట్టి అభ్యర్థి నిజంగా ముందున్నట్లు కనిపిస్తోంది.","sw.out_phone":"{c}{u} వ్యాప్తి <b>బయట</b> ఉంది, కాబట్టి 20 h అనే వాదన తప్పుగా కనిపిస్తోంది.","sw.out_bus":"{c}{u} వ్యాప్తి <b>బయట</b> ఉంది, కాబట్టి మార్గాలు నిజంగా వేరు.","sw.out_react":"{c}{u} వ్యాప్తి <b>బయట</b> ఉంది, కాబట్టి శిక్షణ నిజంగా సమయాన్ని మార్చింది.","sw.out_plants":"{c}{u} వ్యాప్తి <b>బయట</b> ఉంది, కాబట్టి ఒక ఎరువు నిజంగా బాగా పనిచేస్తుంది.","sw.try":"ప్రయత్నించండి: నమూనా పరిమాణం n ను పెంచి, రేఖపై నీలి వ్యాప్తి సన్నబడడం చూడండి.",
  "name":"విశ్వాస అంతరాలు: అనుపాతాలు, సగటులు",
  "fsub":"అంచనా ± దోష పరిమితి, ME = క్రాంతిక విలువ × ప్రామాణిక దోషం; అనుపాతాలకు z*, సగటులకు స్వేచ్ఛా పరిమాణం n − 1 తో t*",
  "idea":"ఒక నమూనా జనాభా ఖచ్చిత విలువ ఇవ్వలేదు, కాబట్టి ఒక వ్యాప్తి ఇస్తాం: అంచనా ± దోష పరిమితి. చాలా నమూనాల్లో ఈ పద్ధతి నిజ విలువను ఎంత తరచుగా పట్టుకుంటుందో విశ్వాస స్థాయి చెబుతుంది. ఎక్కువ స్థాయి లేదా చిన్న నమూనా అంతరాన్ని వెడల్పు చేస్తుంది.",
  "p.C":"విశ్వాస స్థాయి","p.n":"నమూనా పరిమాణం n (ప్రతి సమూహం)","p.p":"నమూనా అనుపాతం p̂ (లేదా p̂₁)","p.q":"రెండో అనుపాతం p̂₂","p.m":"నమూనా సగటు x̄ (లేదా తేడా)","p.s":"నమూనా ప్రామాణిక విచలనం s",
  "ex.poll":"🗳️ పాఠశాల ఎన్నికల సర్వే","ex.phone":"🔋 ఫోన్ బ్యాటరీ జీవితం","ex.bus":"🚌 రెండు బస్ మార్గాలు సమయానికి","ex.react":"🏃 శిక్షణ తర్వాత ప్రతిచర్య సమయం","ex.plants":"🌱 రెండు ఎరువులు",
  "v.me":"దోష పరిమితి","v.ci":"అంతరం",
  "c.claim":"వాదన","c.rep":"25 నమూనాలు, {c} % అంతరాలు: ఆకుపచ్చ = నిజ విలువ పట్టింది","c.truth":"నిజ విలువ","c.int":"అంతరం:","c.cap":"100 లో {n} అంతరాలు పట్టాయి","c.in":"వాదన లోపల: సాధ్యమే","c.out":"వాదన బయట: సాధ్యం కాదు","c.each":"ప్రతి సమూహంలో",
  "t1.poll":"అభ్యర్థికి ఓటు వేసే విద్యార్థుల నిజ అనుపాతం {lo}, {hi} మధ్య ఉందని మాకు {c} % విశ్వాసం.",
  "t1.phone":"ఈ మోడల్ ఫోన్లన్నింటి సగటు బ్యాటరీ జీవితం {lo}, {hi} మధ్య ఉందని మాకు {c} % విశ్వాసం.",
  "t1.bus":"మార్గం అ సమయపాలన రేటు నుంచి మార్గం ఆ రేటు తీసివేస్తే {lo}, {hi} మధ్య ఉందని మాకు {c} % విశ్వాసం.",
  "t1.react":"శిక్షణ సగటు ప్రతిచర్య సమయాన్ని {lo} నుంచి {hi} వరకు తగ్గిస్తుందని మాకు {c} % విశ్వాసం (జత: అవే {n} మంది ఆటగాళ్లు ముందు, తర్వాత).",
  "t1.plants":"ఎరువు అ తో సగటు ఎత్తు నుంచి ఎరువు ఆ సగటు ఎత్తు తీసివేస్తే {lo}, {hi} మధ్య ఉందని మాకు {c} % విశ్వాసం.",
  "t2":"విశ్వాస స్థాయి: నమూనాలను చాలాసార్లు తీస్తే, ఇలా కట్టిన సుమారు {c} % అంతరాల్లో నిజ విలువ ఉంటుంది. అనుకరణలో 100 లో {cap} ఉన్నాయి. ఇది ఈ ఒక్క అంతరం సరైనదనే సంభావ్యత కాదు.",
  "t3in.poll":"50 % అంతరం లోపల ఉంది, కాబట్టి అభ్యర్థి గెలుస్తోందని సర్వే చూపదు: సగం కంటే ఎక్కువ సాధ్యమే, తక్కువ కూడా.",
  "t3out.poll":"మొత్తం అంతరం 50 % పైన ఉంది, కాబట్టి మెజారిటీ మద్దతుకు సర్వే బలమైన సాక్ష్యం ఇస్తుంది.",
  "t3in.phone":"ప్రకటించిన 20 గం అంతరం లోపల ఉంది, కాబట్టి వాదన సాధ్యమే.","t3out.phone":"ప్రకటించిన 20 గం అంతరం బయట ఉంది: దత్తాంశం వాదనను ఖండిస్తుంది.",
  "t3in.bus":"0 అంతరం లోపల ఉంది, కాబట్టి రెండు మార్గాల రేటు ఒకటే కావచ్చు.","t3out.bus":"0 అంతరం బయట ఉంది, కాబట్టి మార్గాలు నిజంగా వేరు.",
  "t3in.react":"0 అంతరం లోపల ఉంది, కాబట్టి శిక్షణ ప్రభావం సున్నా కావచ్చు.","t3out.react":"0 అంతరం బయట ఉంది, కాబట్టి శిక్షణ నిజంగా ప్రతిచర్య సమయాన్ని మార్చింది.",
  "t3in.plants":"0 అంతరం లోపల ఉంది, కాబట్టి రెండు ఎరువులు ఒకే సగటు ఎత్తు ఇవ్వొచ్చు.","t3out.plants":"0 అంతరం బయట ఉంది, కాబట్టి ఒక ఎరువు నిజంగా ఎత్తైన మొక్కలు ఇస్తుంది.",
  "t5.z":"షరతులు: యాదృచ్ఛిక నమూనా, n జనాభాలో గరిష్ఠం 10 %, ప్రతి సమూహంలో కనీసం 10 విజయాలు, 10 వైఫల్యాలు.",
  "t5.t":"షరతులు: యాదృచ్ఛిక నమూనా(లు); దత్తాంశం దాదాపు సాధారణం లేదా n ≥ 30. s అనేది σ అంచనా కాబట్టి t*; స్వేచ్ఛా పరిమాణం పెరిగితే t*, z* కి దగ్గరవుతుంది.",
  "t4":"అడుగు: స్థాయి 95 % నుంచి 99 % అయితే దోష పరిమితి ఏమవుతుంది? n 4 రెట్లు అయితే? (వెడల్పు; సగం వెడల్పు.)",
  "t6.poll":"వార్తా సర్వేలు \"± 3 పాయింట్లు\" అంటాయి: సుమారు 1000 మందితో 95 % అంతరం దోష పరిమితి అది.",
  "t6.phone":"కర్మాగారాలు ప్రతి బ్యాటరీని కాదు, ఒక నమూనాను పరీక్షించి తాము నిలబడగల వ్యాప్తిని ముద్రిస్తాయి.",
  "t6.bus":"ప్రయాణాల రెండు స్వతంత్ర నమూనాలు: ప్రామాణిక దోషాలు వర్గాలుగా కలుస్తాయి, కాబట్టి తేడా SE ప్రతి రేటు కంటే పెద్దది.",
  "t6.react":"జత దత్తాంశం: తేడాలను (ముందు − తర్వాత) ఒకే నమూనాగా తీసుకో. ఇది ఆటగాళ్ల మధ్య తేడాను తొలగిస్తుంది.",
  "t6.plants":"మొక్కల రెండు స్వతంత్ర సమూహాలు: SE = √(s₁² ÷ n₁ + s₂² ÷ n₂), జాగ్రత్తగా స్వేచ్ఛా పరిమాణం = చిన్న n − 1.",
  "q1.poll":"బోర్డుపై: {n} విద్యార్థుల సర్వేలో p̂ = {p} %. నిజ అనుపాతానికి {c} % విశ్వాస అంతరం కట్టు.",
  "q1.phone":"బోర్డుపై: {n} ఫోన్లు, x̄ = {m} గం, s = {s} గం. సగటు బ్యాటరీ జీవితానికి {c} % విశ్వాస అంతరం కట్టు.",
  "q1.bus":"బోర్డుపై: ప్రతి మార్గంలో {n} ప్రయాణాలు, p̂₁ = {p} %, p̂₂ = {q} %. p₁ − p₂ కి {c} % అంతరం కట్టు.",
  "q1.react":"బోర్డుపై: {n} ఆటగాళ్లు, ప్రతిచర్య సమయంలో సగటు తగ్గుదల x̄_d = {m} ms, s_d = {s} ms. {c} % జత t అంతరం కట్టు.",
  "q1.plants":"బోర్డుపై: ప్రతి ఎరువుకు {n} మొక్కలు, x̄₁ − x̄₂ = {m} cm, రెండూ s = {s} cm. {c} % రెండు నమూనాల t అంతరం కట్టు.",
  "s.int":"అంతరం = {e} ± {me}","a.int":"{c} % అంతరం: {lo} నుంచి {hi}",
  "q2":"{n} విద్యార్థుల యాదృచ్ఛిక నమూనాలో {x} మంది పార్ట్‌టైమ్ పని చేస్తారు. అనుపాతానికి {c} % విశ్వాస అంతరం కట్టు.",
  "q3":"{n} విలువల యాదృచ్ఛిక నమూనాలో x̄ = {x}, s = {s}. సగటుకు 95 % t అంతరం కట్టు.",
  "q4":"ఒక అనుపాతానికి 95 % దోష పరిమితి గరిష్ఠం {e} % కావాలంటే ఎంత పెద్ద నమూనా కావాలి (p = 0.5 తీసుకో)?","a4":"n = {n}",
  "q5":"సగటుకు 95 % విశ్వాస అంతరం ({lo}, {hi}). నమూనా సగటు, దోష పరిమితి కనుగొను.",
  "q6":"ఒక విద్యార్థి అంటాడు: \"నిజ సగటు మా అంతరంలో ఉండే సంభావ్యత 95 %.\" వాక్యాన్ని సరిదిద్దు.",
  "s6a":"నిజ సగటు స్థిరం; అది ఈ అంతరంలో ఉంది లేదా లేదు.","s6b":"95 % అనేది చాలా నమూనాల్లో పద్ధతి గురించి.","a6":"\"మాకు {c} % విశ్వాసం: ఇలా కట్టిన సుమారు {c} % అంతరాలు నిజ సగటును పట్టుకుంటాయి.\""
 },
 ta:{
  "sw.poll":"சமவாய்ப்பாகத் தேர்ந்த {n} மாணவர்களிடம் யாருக்கு வாக்களிப்பார்கள் என்று கேட்கிறோம்: {e} % பேர் நம் வேட்பாளரைச் சொல்கிறார்கள்.","sw.phone":"{n} தொலைபேசிகளைச் சோதிக்கிறோம்; அவற்றின் மின்கலம் சராசரியாக {e} h நீடிக்கிறது (உற்பத்தியாளர் 20 h என்கிறார்).","sw.bus":"இரண்டு பேருந்து வழித்தடங்களில் ஒவ்வொன்றிலும் {n} பயணங்களைச் சரிபார்க்கிறோம். வழி A {p1} % நேரம் சரியான நேரத்தில் வருகிறது, வழி B {p2} %. A கழித்தல் B = {e} %.","sw.reactSlow":"{n} வீரர்கள் பயிற்சி பெறுகிறார்கள். அவர்களின் எதிர்வினை நேரம் சராசரியாக {a} ms மெதுவாகிறது (ms: விநாடியின் ஆயிரத்தில் ஒரு பங்கு).","sw.reactFast":"{n} வீரர்கள் பயிற்சி பெறுகிறார்கள். அவர்களின் எதிர்வினை நேரம் சராசரியாக {a} ms வேகமாகிறது (ms: விநாடியின் ஆயிரத்தில் ஒரு பங்கு).","sw.plantsShort":"{n} செடிகளுக்கு உரம் A, {n} செடிகளுக்கு உரம் B. A செடிகள் சராசரியாக {a} cm குட்டையாக உள்ளன (A கழித்தல் B = {e} cm).","sw.plantsTall":"{n} செடிகளுக்கு உரம் A, {n} செடிகளுக்கு உரம் B. A செடிகள் சராசரியாக {a} cm உயரமாக உள்ளன (A கழித்தல் B = {e} cm).","sw.idea":"ஒரு மாதிரி சரியான உண்மை விடையைத் தர முடியாது, எனவே ஒரு <b>வீச்சைத்</b> தருகிறோம்: நம் எண் ± <b>பிழை வரம்பு</b> (நாம் எவ்வளவு தவறலாம்).","sw.margin":"பிழை வரம்பு = {cv} ({C} % உறுதிக்கு) × {se} (மாதிரிகளுக்கு இடையிலான வழக்கமான ஏற்ற இறக்கம்) = <b>{me}{u}</b>.","sw.range":"வீச்சு: {e} − {me} முதல் {e} + {me} வரை, அதாவது <b>{lo} முதல் {hi}{u} வரை</b>. உண்மை மதிப்பு இதற்குள் இருப்பதாக நமக்கு {C} % நம்பிக்கை.","sw.small":"(ஒரு பங்கு 0 % க்குக் கீழோ 100 % க்கு மேலோ போக முடியாது: இந்த முறைக்கு இந்த மாதிரி மிகச் சிறியது.)","sw.in_poll":"{c}{u} வீச்சுக்கு <b>உள்ளே</b> உள்ளது, எனவே வேட்பாளர் வெல்வார் என்று சொல்ல முடியாது.","sw.in_phone":"{c}{u} வீச்சுக்கு <b>உள்ளே</b> உள்ளது, எனவே 20 h என்ற கூற்று உண்மையாக இருக்கலாம்.","sw.in_bus":"{c}{u} வீச்சுக்கு <b>உள்ளே</b> உள்ளது, எனவே இரண்டு வழிகளும் ஒன்றாக இருக்கலாம்.","sw.in_react":"{c}{u} வீச்சுக்கு <b>உள்ளே</b> உள்ளது, எனவே பயிற்சியால் எந்த மாற்றமும் இல்லாமல் இருக்கலாம்.","sw.in_plants":"{c}{u} வீச்சுக்கு <b>உள்ளே</b> உள்ளது, எனவே இரண்டு உரங்களும் ஒன்றாக இருக்கலாம்.","sw.out_poll":"{c}{u} வீச்சுக்கு <b>வெளியே</b> உள்ளது, எனவே வேட்பாளர் உண்மையில் முன்னிலையில் இருப்பதாகத் தெரிகிறது.","sw.out_phone":"{c}{u} வீச்சுக்கு <b>வெளியே</b> உள்ளது, எனவே 20 h என்ற கூற்று தவறாகத் தெரிகிறது.","sw.out_bus":"{c}{u} வீச்சுக்கு <b>வெளியே</b> உள்ளது, எனவே வழிகள் உண்மையில் வேறுபடுகின்றன.","sw.out_react":"{c}{u} வீச்சுக்கு <b>வெளியே</b> உள்ளது, எனவே பயிற்சி உண்மையில் நேரத்தை மாற்றியது.","sw.out_plants":"{c}{u} வீச்சுக்கு <b>வெளியே</b> உள்ளது, எனவே ஓர் உரம் உண்மையில் சிறப்பாகச் செயல்படுகிறது.","sw.try":"முயன்று பாருங்கள்: மாதிரி அளவு n ஐப் பெரிதாக்கி, கோட்டின் மேல் நீல வீச்சு குறுகுவதைப் பாருங்கள்.",
  "name":"நம்பக இடைவெளிகள்: விகிதங்களும் சராசரிகளும்",
  "fsub":"மதிப்பீடு ± பிழை வரம்பு, ME = மாறுநிலை மதிப்பு × திட்டப் பிழை; விகிதங்களுக்கு z*, சராசரிகளுக்கு கட்டின்மை அளவு n − 1 உடன் t*",
  "idea":"ஒரு மாதிரி முழுமைத்தொகுதியின் சரியான மதிப்பைத் தர முடியாது; எனவே ஒரு வீச்சைத் தருகிறோம்: மதிப்பீடு ± பிழை வரம்பு. பல மாதிரிகளில் இந்த முறை உண்மை மதிப்பை எத்தனை முறை பிடிக்கிறது என்பதை நம்பக நிலை கூறும். உயர்ந்த நிலை அல்லது சிறிய மாதிரி இடைவெளியை அகலமாக்கும்.",
  "p.C":"நம்பக நிலை","p.n":"மாதிரி அளவு n (ஒவ்வொரு குழுவும்)","p.p":"மாதிரி விகிதம் p̂ (அல்லது p̂₁)","p.q":"இரண்டாம் விகிதம் p̂₂","p.m":"மாதிரிச் சராசரி x̄ (அல்லது வேறுபாடு)","p.s":"மாதிரி திட்ட விலக்கம் s",
  "ex.poll":"🗳️ பள்ளித் தேர்தல் கணக்கெடுப்பு","ex.phone":"🔋 கைப்பேசி மின்கல ஆயுள்","ex.bus":"🚌 இரண்டு பேருந்து வழிகள் நேரத்தில்","ex.react":"🏃 பயிற்சிக்குப் பின் எதிர்வினை நேரம்","ex.plants":"🌱 இரண்டு உரங்கள்",
  "v.me":"பிழை வரம்பு","v.ci":"இடைவெளி",
  "c.claim":"கூற்று","c.rep":"25 மாதிரிகள், {c} % இடைவெளிகள்: பச்சை = உண்மை மதிப்பைப் பிடித்தது","c.truth":"உண்மை மதிப்பு","c.int":"இடைவெளி:","c.cap":"100 இல் {n} இடைவெளிகள் பிடித்தன","c.in":"கூற்று உள்ளே: இயலும்","c.out":"கூற்று வெளியே: இயலாது","c.each":"ஒவ்வொரு குழுவிலும்",
  "t1.poll":"வேட்பாளருக்கு வாக்களிக்கும் மாணவர்களின் உண்மை விகிதம் {lo} க்கும் {hi} க்கும் இடையில் உள்ளது என்று {c} % நம்புகிறோம்.",
  "t1.phone":"இந்த மாதிரிக் கைப்பேசிகள் அனைத்தின் சராசரி மின்கல ஆயுள் {lo} க்கும் {hi} க்கும் இடையில் என்று {c} % நம்புகிறோம்.",
  "t1.bus":"வழி அ வின் நேரந்தவறாமை வீதம் கழித்தல் வழி ஆ வின் வீதம் {lo} க்கும் {hi} க்கும் இடையில் என்று {c} % நம்புகிறோம்.",
  "t1.react":"பயிற்சி சராசரி எதிர்வினை நேரத்தை {lo} முதல் {hi} வரை குறைக்கிறது என்று {c} % நம்புகிறோம் (இணை: அதே {n} வீரர்கள் முன்னும் பின்னும்).",
  "t1.plants":"உரம் அ வின் சராசரி உயரம் கழித்தல் உரம் ஆ வின் சராசரி உயரம் {lo} க்கும் {hi} க்கும் இடையில் என்று {c} % நம்புகிறோம்.",
  "t2":"நம்பக நிலை: மாதிரி எடுப்பதைப் பலமுறை மீண்டும் செய்தால், இப்படி அமைத்த சுமார் {c} % இடைவெளிகளில் உண்மை மதிப்பு இருக்கும். உருவகப்படுத்தலில் 100 இல் {cap} இருந்தன. இது இந்த ஒரு இடைவெளி சரியானது என்பதன் நிகழ்தகவு அல்ல.",
  "t3in.poll":"50 % இடைவெளிக்குள் உள்ளது; எனவே வேட்பாளர் வெல்கிறார் எனக் கணக்கெடுப்பு காட்டவில்லை: பாதிக்கு மேல் இயலும், குறைவும் இயலும்.",
  "t3out.poll":"முழு இடைவெளியும் 50 % க்கு மேல்; எனவே பெரும்பான்மை ஆதரவுக்கு வலுவான சான்று உள்ளது.",
  "t3in.phone":"விளம்பரத்தின் 20 மணி இடைவெளிக்குள் உள்ளது; கூற்று இயலும்.","t3out.phone":"விளம்பரத்தின் 20 மணி இடைவெளிக்கு வெளியே: தரவு கூற்றை மறுக்கிறது.",
  "t3in.bus":"0 இடைவெளிக்குள் உள்ளது; இரு வழிகளின் வீதமும் ஒன்றாக இருக்கலாம்.","t3out.bus":"0 இடைவெளிக்கு வெளியே; வழிகள் உண்மையில் வேறுபடுகின்றன.",
  "t3in.react":"0 இடைவெளிக்குள் உள்ளது; பயிற்சியின் விளைவு பூஜ்யமாக இருக்கலாம்.","t3out.react":"0 இடைவெளிக்கு வெளியே; பயிற்சி உண்மையில் எதிர்வினை நேரத்தை மாற்றியது.",
  "t3in.plants":"0 இடைவெளிக்குள் உள்ளது; இரு உரங்களும் ஒரே சராசரி உயரம் தரலாம்.","t3out.plants":"0 இடைவெளிக்கு வெளியே; ஓர் உரம் உண்மையில் உயரமான செடிகளைத் தருகிறது.",
  "t5.z":"நிபந்தனைகள்: சமவாய்ப்பு மாதிரி, n தொகுதியின் 10 % க்குள், ஒவ்வொரு குழுவிலும் குறைந்தது 10 வெற்றிகளும் 10 தோல்விகளும்.",
  "t5.t":"நிபந்தனைகள்: சமவாய்ப்பு மாதிரி(கள்); தரவு ஏறக்குறைய இயல்நிலை அல்லது n ≥ 30. s என்பது σ வின் மதிப்பீடு என்பதால் t*; கட்டின்மை அளவு கூடினால் t*, z* ஐ நெருங்கும்.",
  "t4":"கேள்: நிலை 95 % இலிருந்து 99 % ஆனால் பிழை வரம்புக்கு என்ன ஆகும்? n 4 மடங்கானால்? (அகலமாகும்; பாதி அகலம்.)",
  "t6.poll":"செய்திக் கணக்கெடுப்புகள் \"± 3 புள்ளிகள்\" என்கின்றன: சுமார் 1000 பேருடன் 95 % இடைவெளியின் பிழை வரம்பு அது.",
  "t6.phone":"தொழிற்சாலைகள் ஒவ்வொரு மின்கலத்தையும் அல்ல, ஒரு மாதிரியைச் சோதித்து, தாங்கள் உறுதியளிக்கும் வீச்சை அச்சிடுகின்றன.",
  "t6.bus":"பயணங்களின் இரு சார்பற்ற மாதிரிகள்: திட்டப் பிழைகள் வர்க்கங்களாகக் கூடும்; எனவே வேறுபாட்டின் SE ஒவ்வொரு வீதத்தையும் விடப் பெரியது.",
  "t6.react":"இணைத் தரவு: வேறுபாடுகளை (முன் − பின்) ஒரே மாதிரியாகக் கொள். இது வீரர்களுக்கிடையிலான வேறுபாட்டை நீக்கும்.",
  "t6.plants":"செடிகளின் இரு சார்பற்ற குழுக்கள்: SE = √(s₁² ÷ n₁ + s₂² ÷ n₂), எச்சரிக்கையான கட்டின்மை அளவு = சிறிய n − 1.",
  "q1.poll":"பலகையில்: {n} மாணவர் கணக்கெடுப்பில் p̂ = {p} %. உண்மை விகிதத்துக்கு {c} % நம்பக இடைவெளி அமை.",
  "q1.phone":"பலகையில்: {n} கைப்பேசிகள், x̄ = {m} மணி, s = {s} மணி. சராசரி மின்கல ஆயுளுக்கு {c} % நம்பக இடைவெளி அமை.",
  "q1.bus":"பலகையில்: ஒவ்வொரு வழியிலும் {n} பயணங்கள், p̂₁ = {p} %, p̂₂ = {q} %. p₁ − p₂ க்கு {c} % இடைவெளி அமை.",
  "q1.react":"பலகையில்: {n} வீரர்கள், எதிர்வினை நேரத்தில் சராசரிக் குறைவு x̄_d = {m} ms, s_d = {s} ms. {c} % இணை t இடைவெளி அமை.",
  "q1.plants":"பலகையில்: ஒவ்வோர் உரத்துக்கும் {n} செடிகள், x̄₁ − x̄₂ = {m} cm, இரண்டிலும் s = {s} cm. {c} % இரு-மாதிரி t இடைவெளி அமை.",
  "s.int":"இடைவெளி = {e} ± {me}","a.int":"{c} % இடைவெளி: {lo} முதல் {hi}",
  "q2":"{n} மாணவர்களின் சமவாய்ப்பு மாதிரியில் {x} பேர் பகுதிநேர வேலை செய்கின்றனர். விகிதத்துக்கு {c} % நம்பக இடைவெளி அமை.",
  "q3":"{n} மதிப்புகளின் சமவாய்ப்பு மாதிரியில் x̄ = {x}, s = {s}. சராசரிக்கு 95 % t இடைவெளி அமை.",
  "q4":"ஒரு விகிதத்துக்கு 95 % பிழை வரம்பு அதிகபட்சம் {e} % ஆக இருக்க எவ்வளவு பெரிய மாதிரி வேண்டும் (p = 0.5 கொள்)?","a4":"n = {n}",
  "q5":"சராசரிக்கான 95 % நம்பக இடைவெளி ({lo}, {hi}). மாதிரிச் சராசரியையும் பிழை வரம்பையும் காண்க.",
  "q6":"ஒரு மாணவர் சொல்கிறார்: \"உண்மைச் சராசரி எங்கள் இடைவெளியில் இருக்க 95 % நிகழ்தகவு உண்டு.\" வாக்கியத்தைத் திருத்து.",
  "s6a":"உண்மைச் சராசரி நிலையானது; அது இந்த இடைவெளியில் இருக்கிறது அல்லது இல்லை.","s6b":"95 % என்பது பல மாதிரிகளில் முறையைப் பற்றியது.","a6":"\"நாம் {c} % நம்புகிறோம்: இப்படி அமைத்த சுமார் {c} % இடைவெளிகள் உண்மைச் சராசரியைப் பிடிக்கும்.\""
 },
 kn:{
  "sw.poll":"ಯಾದೃಚ್ಛಿಕವಾಗಿ ಆರಿಸಿದ {n} ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಯಾರಿಗೆ ಮತ ಹಾಕುತ್ತೀರಿ ಎಂದು ಕೇಳುತ್ತೇವೆ: {e} % ಜನ ನಮ್ಮ ಅಭ್ಯರ್ಥಿಯ ಹೆಸರು ಹೇಳುತ್ತಾರೆ.","sw.phone":"{n} ಫೋನ್‌ಗಳನ್ನು ಪರೀಕ್ಷಿಸುತ್ತೇವೆ; ಅವುಗಳ ಬ್ಯಾಟರಿ ಸರಾಸರಿ {e} h ಬಾಳುತ್ತದೆ (ತಯಾರಕರು 20 h ಎನ್ನುತ್ತಾರೆ).","sw.bus":"ಎರಡು ಬಸ್ ಮಾರ್ಗಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದರಲ್ಲೂ {n} ಪ್ರಯಾಣಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತೇವೆ. ಮಾರ್ಗ A {p1} % ಬಾರಿ ಸಮಯಕ್ಕೆ ಬರುತ್ತದೆ, ಮಾರ್ಗ B {p2} %. A ಕಳೆ B = {e} %.","sw.reactSlow":"{n} ಆಟಗಾರರು ತರಬೇತಿ ಪಡೆಯುತ್ತಾರೆ. ಅವರ ಪ್ರತಿಕ್ರಿಯೆ ಸಮಯ ಸರಾಸರಿ {a} ms ನಿಧಾನವಾಗುತ್ತದೆ (ms: ಸೆಕೆಂಡಿನ ಸಾವಿರದಲ್ಲೊಂದು ಭಾಗ).","sw.reactFast":"{n} ಆಟಗಾರರು ತರಬೇತಿ ಪಡೆಯುತ್ತಾರೆ. ಅವರ ಪ್ರತಿಕ್ರಿಯೆ ಸಮಯ ಸರಾಸರಿ {a} ms ವೇಗವಾಗುತ್ತದೆ (ms: ಸೆಕೆಂಡಿನ ಸಾವಿರದಲ್ಲೊಂದು ಭಾಗ).","sw.plantsShort":"{n} ಸಸ್ಯಗಳಿಗೆ ಗೊಬ್ಬರ A, {n} ಸಸ್ಯಗಳಿಗೆ ಗೊಬ್ಬರ B. A ಸಸ್ಯಗಳು ಸರಾಸರಿ {a} cm ಗಿಡ್ಡವಾಗಿವೆ (A ಕಳೆ B = {e} cm).","sw.plantsTall":"{n} ಸಸ್ಯಗಳಿಗೆ ಗೊಬ್ಬರ A, {n} ಸಸ್ಯಗಳಿಗೆ ಗೊಬ್ಬರ B. A ಸಸ್ಯಗಳು ಸರಾಸರಿ {a} cm ಎತ್ತರವಾಗಿವೆ (A ಕಳೆ B = {e} cm).","sw.idea":"ಒಂದು ಮಾದರಿ ನಿಖರವಾದ ನಿಜ ಉತ್ತರ ಕೊಡಲಾರದು, ಆದ್ದರಿಂದ ಒಂದು <b>ವ್ಯಾಪ್ತಿ</b> ಕೊಡುತ್ತೇವೆ: ನಮ್ಮ ಸಂಖ್ಯೆ ± <b>ದೋಷದ ಅಂಚು</b> (ನಾವು ಎಷ್ಟು ತಪ್ಪಬಹುದು).","sw.margin":"ದೋಷದ ಅಂಚು = {cv} ({C} % ಖಚಿತತೆಗಾಗಿ) × {se} (ಮಾದರಿಗಳ ನಡುವಿನ ಸಾಮಾನ್ಯ ಏರಿಳಿತ) = <b>{me}{u}</b>.","sw.range":"ವ್ಯಾಪ್ತಿ: ಕೆಳ ತುದಿ {e} − {me}, ಮೇಲಿನ ತುದಿ {e} + {me}; ಅಂದರೆ <b>ಕೆಳ ತುದಿ {lo}, ಮೇಲಿನ ತುದಿ {hi}{u}</b>. ನಿಜ ಮೌಲ್ಯ ಇದರೊಳಗೆ ಇದೆ ಎಂದು ನಮಗೆ {C} % ವಿಶ್ವಾಸ.","sw.small":"(ಒಂದು ಪಾಲು 0 % ಗಿಂತ ಕಡಿಮೆ ಅಥವಾ 100 % ಗಿಂತ ಹೆಚ್ಚು ಆಗಲಾರದು: ಈ ವಿಧಾನಕ್ಕೆ ಈ ಮಾದರಿ ತುಂಬಾ ಚಿಕ್ಕದು.)","sw.in_poll":"{c}{u} ವ್ಯಾಪ್ತಿಯ <b>ಒಳಗೆ</b> ಇದೆ, ಆದ್ದರಿಂದ ಅಭ್ಯರ್ಥಿ ಗೆಲ್ಲುತ್ತಾರೆ ಎಂದು ಹೇಳಲಾಗದು.","sw.in_phone":"{c}{u} ವ್ಯಾಪ್ತಿಯ <b>ಒಳಗೆ</b> ಇದೆ, ಆದ್ದರಿಂದ 20 h ಎಂಬ ಹೇಳಿಕೆ ನಿಜವಿರಬಹುದು.","sw.in_bus":"{c}{u} ವ್ಯಾಪ್ತಿಯ <b>ಒಳಗೆ</b> ಇದೆ, ಆದ್ದರಿಂದ ಎರಡೂ ಮಾರ್ಗಗಳು ಒಂದೇ ಇರಬಹುದು.","sw.in_react":"{c}{u} ವ್ಯಾಪ್ತಿಯ <b>ಒಳಗೆ</b> ಇದೆ, ಆದ್ದರಿಂದ ತರಬೇತಿಯಿಂದ ಯಾವ ಬದಲಾವಣೆಯೂ ಇಲ್ಲದಿರಬಹುದು.","sw.in_plants":"{c}{u} ವ್ಯಾಪ್ತಿಯ <b>ಒಳಗೆ</b> ಇದೆ, ಆದ್ದರಿಂದ ಎರಡೂ ಗೊಬ್ಬರಗಳು ಒಂದೇ ಇರಬಹುದು.","sw.out_poll":"{c}{u} ವ್ಯಾಪ್ತಿಯ <b>ಹೊರಗೆ</b> ಇದೆ, ಆದ್ದರಿಂದ ಅಭ್ಯರ್ಥಿ ನಿಜವಾಗಿಯೂ ಮುಂದಿದ್ದಾರೆ ಎಂದು ತೋರುತ್ತದೆ.","sw.out_phone":"{c}{u} ವ್ಯಾಪ್ತಿಯ <b>ಹೊರಗೆ</b> ಇದೆ, ಆದ್ದರಿಂದ 20 h ಎಂಬ ಹೇಳಿಕೆ ತಪ್ಪು ಎಂದು ತೋರುತ್ತದೆ.","sw.out_bus":"{c}{u} ವ್ಯಾಪ್ತಿಯ <b>ಹೊರಗೆ</b> ಇದೆ, ಆದ್ದರಿಂದ ಮಾರ್ಗಗಳು ನಿಜವಾಗಿಯೂ ಬೇರೆ.","sw.out_react":"{c}{u} ವ್ಯಾಪ್ತಿಯ <b>ಹೊರಗೆ</b> ಇದೆ, ಆದ್ದರಿಂದ ತರಬೇತಿ ನಿಜವಾಗಿಯೂ ಸಮಯವನ್ನು ಬದಲಿಸಿತು.","sw.out_plants":"{c}{u} ವ್ಯಾಪ್ತಿಯ <b>ಹೊರಗೆ</b> ಇದೆ, ಆದ್ದರಿಂದ ಒಂದು ಗೊಬ್ಬರ ನಿಜವಾಗಿಯೂ ಉತ್ತಮವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಮಾದರಿ ಗಾತ್ರ n ಅನ್ನು ದೊಡ್ಡದಾಗಿಸಿ, ರೇಖೆಯ ಮೇಲಿನ ನೀಲಿ ವ್ಯಾಪ್ತಿ ಕಿರಿದಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ವಿಶ್ವಾಸ ಅಂತರಗಳು: ಅನುಪಾತ ಮತ್ತು ಸರಾಸರಿ",
  "fsub":"ಅಂದಾಜು ± ದೋಷದ ಅಂಚು, ME = ನಿರ್ಣಾಯಕ ಮೌಲ್ಯ × ಪ್ರಮಾಣಿತ ದೋಷ; ಅನುಪಾತಕ್ಕೆ z*, ಸರಾಸರಿಗೆ ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟ n − 1 ಜೊತೆ t*",
  "idea":"ಒಂದು ಮಾದರಿ ಸಮಷ್ಟಿಯ ನಿಖರ ಮೌಲ್ಯ ಕೊಡಲಾರದು, ಆದ್ದರಿಂದ ಒಂದು ವ್ಯಾಪ್ತಿ ಕೊಡುತ್ತೇವೆ: ಅಂದಾಜು ± ದೋಷದ ಅಂಚು. ಅನೇಕ ಮಾದರಿಗಳಲ್ಲಿ ಈ ವಿಧಾನ ನಿಜ ಮೌಲ್ಯವನ್ನು ಎಷ್ಟು ಬಾರಿ ಹಿಡಿಯುತ್ತದೆ ಎಂದು ವಿಶ್ವಾಸ ಮಟ್ಟ ಹೇಳುತ್ತದೆ. ಹೆಚ್ಚಿನ ಮಟ್ಟ ಅಥವಾ ಚಿಕ್ಕ ಮಾದರಿ ಅಂತರವನ್ನು ಅಗಲ ಮಾಡುತ್ತದೆ.",
  "p.C":"ವಿಶ್ವಾಸ ಮಟ್ಟ","p.n":"ಮಾದರಿ ಗಾತ್ರ n (ಪ್ರತಿ ಗುಂಪು)","p.p":"ಮಾದರಿ ಅನುಪಾತ p̂ (ಅಥವಾ p̂₁)","p.q":"ಎರಡನೇ ಅನುಪಾತ p̂₂","p.m":"ಮಾದರಿ ಸರಾಸರಿ x̄ (ಅಥವಾ ವ್ಯತ್ಯಾಸ)","p.s":"ಮಾದರಿ ಪ್ರಮಾಣಿತ ವಿಚಲನ s",
  "ex.poll":"🗳️ ಶಾಲಾ ಚುನಾವಣಾ ಸಮೀಕ್ಷೆ","ex.phone":"🔋 ಫೋನ್ ಬ್ಯಾಟರಿ ಬಾಳಿಕೆ","ex.bus":"🚌 ಎರಡು ಬಸ್ ಮಾರ್ಗಗಳು ಸಮಯಕ್ಕೆ","ex.react":"🏃 ತರಬೇತಿಯ ನಂತರ ಪ್ರತಿಕ್ರಿಯಾ ಸಮಯ","ex.plants":"🌱 ಎರಡು ಗೊಬ್ಬರಗಳು",
  "v.me":"ದೋಷದ ಅಂಚು","v.ci":"ಅಂತರ",
  "c.claim":"ಹೇಳಿಕೆ","c.rep":"25 ಮಾದರಿಗಳು, {c} % ಅಂತರಗಳು: ಹಸಿರು = ನಿಜ ಮೌಲ್ಯ ಹಿಡಿಯಿತು","c.truth":"ನಿಜ ಮೌಲ್ಯ","c.int":"ಅಂತರ:","c.cap":"100 ರಲ್ಲಿ {n} ಅಂತರಗಳು ಹಿಡಿದವು","c.in":"ಹೇಳಿಕೆ ಒಳಗೆ: ಸಾಧ್ಯ","c.out":"ಹೇಳಿಕೆ ಹೊರಗೆ: ಸಾಧ್ಯವಿಲ್ಲ","c.each":"ಪ್ರತಿ ಗುಂಪಿನಲ್ಲಿ",
  "t1.poll":"ಅಭ್ಯರ್ಥಿಗೆ ಮತ ಹಾಕುವ ವಿದ್ಯಾರ್ಥಿಗಳ ನಿಜ ಅನುಪಾತ {lo} ಮತ್ತು {hi} ನಡುವೆ ಇದೆ ಎಂದು ನಮಗೆ {c} % ವಿಶ್ವಾಸವಿದೆ.",
  "t1.phone":"ಈ ಮಾದರಿಯ ಎಲ್ಲ ಫೋನ್‌ಗಳ ಸರಾಸರಿ ಬ್ಯಾಟರಿ ಬಾಳಿಕೆ {lo} ಮತ್ತು {hi} ನಡುವೆ ಇದೆ ಎಂದು ನಮಗೆ {c} % ವಿಶ್ವಾಸವಿದೆ.",
  "t1.bus":"ಮಾರ್ಗ ಅ ಸಮಯಪಾಲನೆ ದರದಿಂದ ಮಾರ್ಗ ಆ ದರ ಕಳೆದರೆ {lo} ಮತ್ತು {hi} ನಡುವೆ ಇದೆ ಎಂದು ನಮಗೆ {c} % ವಿಶ್ವಾಸವಿದೆ.",
  "t1.react":"ತರಬೇತಿ ಸರಾಸರಿ ಪ್ರತಿಕ್ರಿಯಾ ಸಮಯವನ್ನು {lo} ರಿಂದ {hi} ವರೆಗೆ ಇಳಿಸುತ್ತದೆ ಎಂದು ನಮಗೆ {c} % ವಿಶ್ವಾಸವಿದೆ (ಜೋಡಿ: ಅದೇ {n} ಆಟಗಾರರು ಮೊದಲು ಮತ್ತು ನಂತರ).",
  "t1.plants":"ಗೊಬ್ಬರ ಅ ದ ಸರಾಸರಿ ಎತ್ತರದಿಂದ ಗೊಬ್ಬರ ಆ ದ ಸರಾಸರಿ ಎತ್ತರ ಕಳೆದರೆ {lo} ಮತ್ತು {hi} ನಡುವೆ ಇದೆ ಎಂದು ನಮಗೆ {c} % ವಿಶ್ವಾಸವಿದೆ.",
  "t2":"ವಿಶ್ವಾಸ ಮಟ್ಟ: ಮಾದರಿ ತೆಗೆಯುವುದನ್ನು ಅನೇಕ ಬಾರಿ ಪುನರಾವರ್ತಿಸಿದರೆ, ಹೀಗೆ ಕಟ್ಟಿದ ಸುಮಾರು {c} % ಅಂತರಗಳಲ್ಲಿ ನಿಜ ಮೌಲ್ಯ ಇರುತ್ತದೆ. ಅನುಕರಣೆಯಲ್ಲಿ 100 ರಲ್ಲಿ {cap} ಇದ್ದವು. ಇದು ಈ ಒಂದು ಅಂತರ ಸರಿ ಎಂಬ ಸಂಭವನೀಯತೆ ಅಲ್ಲ.",
  "t3in.poll":"50 % ಅಂತರದೊಳಗಿದೆ, ಆದ್ದರಿಂದ ಅಭ್ಯರ್ಥಿ ಗೆಲ್ಲುತ್ತಿದ್ದಾರೆ ಎಂದು ಸಮೀಕ್ಷೆ ತೋರಿಸುವುದಿಲ್ಲ: ಅರ್ಧಕ್ಕಿಂತ ಹೆಚ್ಚು ಸಾಧ್ಯ, ಕಡಿಮೆಯೂ ಸಾಧ್ಯ.",
  "t3out.poll":"ಇಡೀ ಅಂತರ 50 % ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ಬಹುಮತ ಬೆಂಬಲಕ್ಕೆ ಸಮೀಕ್ಷೆ ಬಲವಾದ ಸಾಕ್ಷ್ಯ ಕೊಡುತ್ತದೆ.",
  "t3in.phone":"ಜಾಹೀರಾತಿನ 20 ಗಂ ಅಂತರದೊಳಗಿದೆ, ಆದ್ದರಿಂದ ಹೇಳಿಕೆ ಸಾಧ್ಯ.","t3out.phone":"ಜಾಹೀರಾತಿನ 20 ಗಂ ಅಂತರದ ಹೊರಗಿದೆ: ದತ್ತಾಂಶ ಹೇಳಿಕೆಯನ್ನು ವಿರೋಧಿಸುತ್ತದೆ.",
  "t3in.bus":"0 ಅಂತರದೊಳಗಿದೆ, ಆದ್ದರಿಂದ ಎರಡೂ ಮಾರ್ಗಗಳ ದರ ಒಂದೇ ಇರಬಹುದು.","t3out.bus":"0 ಅಂತರದ ಹೊರಗಿದೆ, ಆದ್ದರಿಂದ ಮಾರ್ಗಗಳು ನಿಜವಾಗಿ ಬೇರೆ.",
  "t3in.react":"0 ಅಂತರದೊಳಗಿದೆ, ಆದ್ದರಿಂದ ತರಬೇತಿಯ ಪರಿಣಾಮ ಶೂನ್ಯವಿರಬಹುದು.","t3out.react":"0 ಅಂತರದ ಹೊರಗಿದೆ, ಆದ್ದರಿಂದ ತರಬೇತಿ ನಿಜವಾಗಿ ಪ್ರತಿಕ್ರಿಯಾ ಸಮಯ ಬದಲಿಸಿತು.",
  "t3in.plants":"0 ಅಂತರದೊಳಗಿದೆ, ಆದ್ದರಿಂದ ಎರಡೂ ಗೊಬ್ಬರ ಒಂದೇ ಸರಾಸರಿ ಎತ್ತರ ಕೊಡಬಹುದು.","t3out.plants":"0 ಅಂತರದ ಹೊರಗಿದೆ, ಆದ್ದರಿಂದ ಒಂದು ಗೊಬ್ಬರ ನಿಜವಾಗಿ ಎತ್ತರದ ಸಸಿಗಳನ್ನು ಕೊಡುತ್ತದೆ.",
  "t5.z":"ಷರತ್ತುಗಳು: ಯಾದೃಚ್ಛಿಕ ಮಾದರಿ, n ಸಮಷ್ಟಿಯ ಗರಿಷ್ಠ 10 %, ಪ್ರತಿ ಗುಂಪಿನಲ್ಲಿ ಕನಿಷ್ಠ 10 ಯಶಸ್ಸು ಮತ್ತು 10 ವೈಫಲ್ಯ.",
  "t5.t":"ಷರತ್ತುಗಳು: ಯಾದೃಚ್ಛಿಕ ಮಾದರಿ(ಗಳು); ದತ್ತಾಂಶ ಬಹುತೇಕ ಸಾಮಾನ್ಯ ಅಥವಾ n ≥ 30. s ಎಂಬುದು σ ದ ಅಂದಾಜು ಆದ್ದರಿಂದ t*; ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟ ಹೆಚ್ಚಿದಂತೆ t*, z* ಹತ್ತಿರ ಬರುತ್ತದೆ.",
  "t4":"ಕೇಳು: ಮಟ್ಟ 95 % ರಿಂದ 99 % ಆದರೆ ದೋಷದ ಅಂಚಿಗೆ ಏನಾಗುತ್ತದೆ? n 4 ಪಟ್ಟಾದರೆ? (ಅಗಲ; ಅರ್ಧ ಅಗಲ.)",
  "t6.poll":"ಸುದ್ದಿ ಸಮೀಕ್ಷೆಗಳು \"± 3 ಅಂಕಗಳು\" ಎನ್ನುತ್ತವೆ: ಸುಮಾರು 1000 ಜನರ 95 % ಅಂತರದ ದೋಷದ ಅಂಚು ಅದು.",
  "t6.phone":"ಕಾರ್ಖಾನೆಗಳು ಪ್ರತಿ ಬ್ಯಾಟರಿಯನ್ನಲ್ಲ, ಒಂದು ಮಾದರಿಯನ್ನು ಪರೀಕ್ಷಿಸಿ ತಾವು ಭರವಸೆ ನೀಡುವ ವ್ಯಾಪ್ತಿಯನ್ನು ಮುದ್ರಿಸುತ್ತವೆ.",
  "t6.bus":"ಪ್ರಯಾಣಗಳ ಎರಡು ಸ್ವತಂತ್ರ ಮಾದರಿಗಳು: ಪ್ರಮಾಣಿತ ದೋಷಗಳು ವರ್ಗಗಳಾಗಿ ಕೂಡುತ್ತವೆ, ಆದ್ದರಿಂದ ವ್ಯತ್ಯಾಸದ SE ಪ್ರತಿ ದರಕ್ಕಿಂತ ದೊಡ್ಡದು.",
  "t6.react":"ಜೋಡಿ ದತ್ತಾಂಶ: ವ್ಯತ್ಯಾಸಗಳನ್ನು (ಮೊದಲು − ನಂತರ) ಒಂದೇ ಮಾದರಿಯಾಗಿ ತೆಗೆದುಕೊ. ಇದು ಆಟಗಾರರ ನಡುವಿನ ವ್ಯತ್ಯಾಸವನ್ನು ತೆಗೆಯುತ್ತದೆ.",
  "t6.plants":"ಸಸಿಗಳ ಎರಡು ಸ್ವತಂತ್ರ ಗುಂಪುಗಳು: SE = √(s₁² ÷ n₁ + s₂² ÷ n₂), ಎಚ್ಚರಿಕೆಯ ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟ = ಚಿಕ್ಕ n − 1.",
  "q1.poll":"ಫಲಕದಲ್ಲಿ: {n} ವಿದ್ಯಾರ್ಥಿಗಳ ಸಮೀಕ್ಷೆಯಲ್ಲಿ p̂ = {p} %. ನಿಜ ಅನುಪಾತಕ್ಕೆ {c} % ವಿಶ್ವಾಸ ಅಂತರ ಕಟ್ಟು.",
  "q1.phone":"ಫಲಕದಲ್ಲಿ: {n} ಫೋನ್‌ಗಳು, x̄ = {m} ಗಂ, s = {s} ಗಂ. ಸರಾಸರಿ ಬ್ಯಾಟರಿ ಬಾಳಿಕೆಗೆ {c} % ವಿಶ್ವಾಸ ಅಂತರ ಕಟ್ಟು.",
  "q1.bus":"ಫಲಕದಲ್ಲಿ: ಪ್ರತಿ ಮಾರ್ಗದಲ್ಲಿ {n} ಪ್ರಯಾಣಗಳು, p̂₁ = {p} %, p̂₂ = {q} %. p₁ − p₂ ಗೆ {c} % ಅಂತರ ಕಟ್ಟು.",
  "q1.react":"ಫಲಕದಲ್ಲಿ: {n} ಆಟಗಾರರು, ಪ್ರತಿಕ್ರಿಯಾ ಸಮಯದಲ್ಲಿ ಸರಾಸರಿ ಇಳಿಕೆ x̄_d = {m} ms, s_d = {s} ms. {c} % ಜೋಡಿ t ಅಂತರ ಕಟ್ಟು.",
  "q1.plants":"ಫಲಕದಲ್ಲಿ: ಪ್ರತಿ ಗೊಬ್ಬರಕ್ಕೆ {n} ಸಸಿಗಳು, x̄₁ − x̄₂ = {m} cm, ಎರಡೂ s = {s} cm. {c} % ಎರಡು-ಮಾದರಿ t ಅಂತರ ಕಟ್ಟು.",
  "s.int":"ಅಂತರ = {e} ± {me}","a.int":"{c} % ಅಂತರ: {lo} ರಿಂದ {hi}",
  "q2":"{n} ವಿದ್ಯಾರ್ಥಿಗಳ ಯಾದೃಚ್ಛಿಕ ಮಾದರಿಯಲ್ಲಿ {x} ಜನ ಅರೆಕಾಲಿಕ ಕೆಲಸ ಮಾಡುತ್ತಾರೆ. ಅನುಪಾತಕ್ಕೆ {c} % ವಿಶ್ವಾಸ ಅಂತರ ಕಟ್ಟು.",
  "q3":"{n} ಮೌಲ್ಯಗಳ ಯಾದೃಚ್ಛಿಕ ಮಾದರಿಯಲ್ಲಿ x̄ = {x}, s = {s}. ಸರಾಸರಿಗೆ 95 % t ಅಂತರ ಕಟ್ಟು.",
  "q4":"ಒಂದು ಅನುಪಾತಕ್ಕೆ 95 % ದೋಷದ ಅಂಚು ಗರಿಷ್ಠ {e} % ಇರಲು ಎಷ್ಟು ದೊಡ್ಡ ಮಾದರಿ ಬೇಕು (p = 0.5 ತೆಗೆದುಕೊ)?","a4":"n = {n}",
  "q5":"ಸರಾಸರಿಯ 95 % ವಿಶ್ವಾಸ ಅಂತರ ({lo}, {hi}). ಮಾದರಿ ಸರಾಸರಿ ಮತ್ತು ದೋಷದ ಅಂಚು ಕಂಡುಹಿಡಿ.",
  "q6":"ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ ಹೇಳುತ್ತಾನೆ: \"ನಿಜ ಸರಾಸರಿ ನಮ್ಮ ಅಂತರದಲ್ಲಿರುವ ಸಂಭವನೀಯತೆ 95 %.\" ವಾಕ್ಯ ಸರಿಪಡಿಸು.",
  "s6a":"ನಿಜ ಸರಾಸರಿ ಸ್ಥಿರ; ಅದು ಈ ಅಂತರದಲ್ಲಿ ಇದೆ ಅಥವಾ ಇಲ್ಲ.","s6b":"95 % ಎಂಬುದು ಅನೇಕ ಮಾದರಿಗಳಲ್ಲಿ ವಿಧಾನದ ಬಗ್ಗೆ.","a6":"\"ನಮಗೆ {c} % ವಿಶ್ವಾಸ: ಹೀಗೆ ಕಟ್ಟಿದ ಸುಮಾರು {c} % ಅಂತರಗಳು ನಿಜ ಸರಾಸರಿಯನ್ನು ಹಿಡಿಯುತ್ತವೆ.\""
 }
},
kw:{
  en:{law:["confidence interval","confidence level","% confident","margin of error with","t interval","t-interval","z*","t*"],
    ex:{poll:["election poll","school election","for a proportion","votes"],phone:["battery life","phone battery","for a mean","battery"],bus:["two bus routes","two proportions","bus routes","on time"],react:["paired","reaction time","before and after"],plants:["two-sample t","two fertilisers","two fertilizers","plant height"]},
    param:{n:["sample"],s:["sd"]},conf:["confiden"],sw:["sd ","s = ","standard deviation"],mw:["mean","x̄","average"]},
  es:{law:["intervalo de confianza","nivel de confianza","intervalo t"],
    ex:{poll:["encuesta electoral","elección escolar","una proporción"],phone:["batería","para la media"],bus:["rutas de autobús","dos proporciones","puntual"],react:["pareado","tiempo de reacción","antes y después"],plants:["dos abonos","dos muestras","altura de plantas"]},
    param:{n:["tamaño de muestra"]},conf:["confianza"],sw:["desviación"],mw:["media","promedio"]},
  hi:{law:["विश्वास अंतराल","विश्वास स्तर"],
    ex:{poll:["चुनाव सर्वे","स्कूल चुनाव"],phone:["बैटरी","फ़ोन"],bus:["बस मार्ग","समय पर"],react:["युग्मित","प्रतिक्रिया समय"],plants:["दो उर्वरक","पौधे की ऊँचाई"]},
    param:{n:["प्रतिदर्श आकार"]},conf:["विश्वास"],sw:["मानक विचलन"],mw:["माध्य"]},
  te:{law:["విశ్వాస అంతరం","విశ్వాస అంతరాలు","విశ్వాస స్థాయి"],
    ex:{poll:["ఎన్నికల సర్వే","పాఠశాల ఎన్నిక"],phone:["బ్యాటరీ","ఫోన్"],bus:["బస్ మార్గ","సమయానికి"],react:["జత t","ప్రతిచర్య సమయం"],plants:["రెండు ఎరువులు","మొక్క ఎత్తు"]},
    param:{n:["నమూనా పరిమాణం"]},conf:["విశ్వాస"],sw:["ప్రామాణిక విచలనం"],mw:["సగటు"]},
  ta:{law:["நம்பக இடைவெளி","நம்பக நிலை"],
    ex:{poll:["தேர்தல் கணக்கெடுப்பு","பள்ளித் தேர்தல்"],phone:["மின்கல","கைப்பேசி"],bus:["பேருந்து வழி","நேரத்தில்"],react:["இணை t","எதிர்வினை நேரம்"],plants:["இரண்டு உரங்கள்","செடி உயரம்"]},
    param:{n:["மாதிரி அளவு"]},conf:["நம்பக"],sw:["திட்ட விலக்கம்"],mw:["சராசரி"]},
  kn:{law:["ವಿಶ್ವಾಸ ಅಂತರ","ವಿಶ್ವಾಸ ಮಟ್ಟ"],
    ex:{poll:["ಚುನಾವಣಾ ಸಮೀಕ್ಷೆ","ಶಾಲಾ ಚುನಾವಣೆ"],phone:["ಬ್ಯಾಟರಿ","ಫೋನ್"],bus:["ಬಸ್ ಮಾರ್ಗ","ಸಮಯಕ್ಕೆ"],react:["ಜೋಡಿ t","ಪ್ರತಿಕ್ರಿಯಾ ಸಮಯ"],plants:["ಎರಡು ಗೊಬ್ಬರ","ಸಸಿಯ ಎತ್ತರ"]},
    param:{n:["ಮಾದರಿ ಗಾತ್ರ"]},conf:["ವಿಶ್ವಾಸ"],sw:["ಪ್ರಮಾಣಿತ ವಿಚಲನ"],mw:["ಸರಾಸರಿ"]}
}
});
})(window.TB);
