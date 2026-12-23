// Conditional Probability & Bayes' Theorem — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='bayes', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const pc=v=>isFinite(v)?fmt(v*100,v*100>=10?1:2)+' %':'—';
const ICON={medical:'🩺',rain:'🌧️',spam:'📧',factory:'🏭'};
const COLS=40, ROWS=25, CELL=11;   // 1000 cases in a frequency grid
TB.topic({
id:ID, subj:'math', ord:74, short:"P(A|B) = P(B|A)P(A) ÷ P(B)",
hint:[],
// "bayes / conditional probability / given that / false positive / spam …": the cause given the clue (beats plain probability)
route:[{re:'p\\s*\\(\\s*[a-z]+\\s*\\|',kw:'bw',s:12}],
formula:'P(A | B) = P(B | A) × P(A) ÷ P(B)',
params:{ pa:{l:'p.pa',u:'%',min:0.1,max:99.9,step:0.1}, pba:{l:'p.pba',u:'%',min:0,max:100,step:0.5}, pbn:{l:'p.pbn',u:'%',min:0,max:100,step:0.5} },
examples:[
  {id:'medical',set:{pa:1,pba:90,pbn:9}},
  {id:'rain',set:{pa:20,pba:80,pbn:10}},
  {id:'spam',set:{pa:40,pba:50,pbn:5}},
  {id:'factory',set:{pa:40,pba:5,pbn:2}}
],
calc(p){ const a=clamp(+p.pa||0,0,100)/100, ba=clamp(+p.pba||0,0,100)/100, bn=clamp(+p.pbn||0,0,100)/100;
  const AB=a*ba, NB=(1-a)*bn, PB=AB+NB, post=PB>0?AB/PB:NaN;
  const nA=Math.round(1000*a), TP=Math.round(nA*ba), nN=1000-nA, FP=Math.round(nN*bn);
  return {a,ba,bn,AB,NB,PB,post,ok:PB>0,nA,TP,FN:nA-TP,nN,FP,TN:nN-FP,tB:TP+FP}; },
vals(p,r,ex){ return [[tx('v.A'),'A: '+exT(this,ex,'A')],[tx('v.B'),'B: '+exT(this,ex,'B')],['P(A)',pc(r.a)],['P(B | A)',pc(r.ba)],['P(B | A′)',pc(r.bn)],
  [tx('v.pb')+' P(B)',pc(r.PB)],[tx('v.post')+' P(A | B)',r.ok?pc(r.post):tx('v.never')],[tx('v.count'),'A∩B = '+r.TP+' · A′∩B = '+r.FP]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], P=v=>fmt(v)+'%', pa=P(+p.pa), pb=P(+p.pba), pn=P(+p.pbn), id=['medical','rain','spam','factory'].includes(ex.id)?ex.id:'medical', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  // Phrase keys per example: a1/aN (is-A / are-A), b1/bN (shows-clue / show-clue), c1/cN (noun + shows the clue).
  const A=n=>S(id+'_'+(n===1?'a1':'aN')), B=n=>S(id+'_'+(n===1?'b1':'bN')), C=n=>S(id+'_'+(n===1?'c1':'cN'));
  out.push(S('intro_'+id,{pa,pb,pn}));
  out.push(S('only_'+id));
  out.push(S('pic_'+id,{nA:r.nA,a:A(r.nA),TP:r.TP,them:S(id+(r.nA===1?'_them':'_those')),b1:B(r.TP),nN:r.nN,FP:r.FP,b2:B(r.FP)}));
  if(!r.ok) out.push(S('none_'+id));
  else if(r.tB===0) out.push(S('rare_'+id,{p:fmt(r.post*100,1)}));
  else { const c=r.TP/r.tB*100, cs=fmt(c,1), ex2=Math.abs(c*10-Math.round(c*10))<1e-9, diff=Math.abs(+fmt(r.post*100,1).replace(/,/g,'')-+cs.replace(/,/g,''))>0.05;
    out.push(S('res',{of:S(id+'_them'),tB:r.tB,c:C(r.tB),TP:r.TP,a:A(r.TP),eq:ex2?'=':'≈',cs})+(diff?' '+S('exact_'+id,{e:fmt(r.post*100,1)}):'')+(id==='medical'?' '+S('safe'):'')); }
  out.push(S('try_'+id));
  return out; },
talk(p,r,ex){ const o={nA:r.nA,TP:r.TP,nN:r.nN,FP:r.FP,tB:r.tB,post:pc(r.post),pa:pc(r.a),pba:pc(r.ba),rest:pc(1-r.post)};
  return [tx('t1',o),tx(r.ok?'t2':'t2z',o),tx('t3.'+ex.id,o),tx('t4')]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, ph=fin?1:(t%7)/7, k=fin?1:clamp(ph*1.6,0,1), pulse=fin?1:0.55+0.45*Math.sin(t*5);
  sky(c,W,H);
  // ---- legend (top right) ----
  c.font='34px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=THEME.ink; c.fillText(ICON[ex.id],W-40,40);
  label(c,'A = '+exT(this,ex,'A'),W-70,32,THEME.force,15,'right'); label(c,'B = '+exT(this,ex,'B'),W-70,64,THEME.gold,15,'right');
  // ---- tree diagram (left) ----
  const R=[46,340], NA=[190,240], NN=[190,440], L=[[372,196],[372,282],[372,398],[372,484]];
  const br=(u,v,txt,col,w)=>{ c.strokeStyle=col; c.lineWidth=w; c.beginPath(); c.moveTo(u[0],u[1]); c.lineTo(v[0],v[1]); c.stroke(); if(txt) label(c,txt,(u[0]+v[0])/2,(u[1]+v[1])/2-12,col,13); };
  const grow=clamp(k*1.5,0,1);
  br(R,NA,pc(r.a),THEME.force,3); br(R,NN,pc(1-r.a),THEME.muted,3);
  if(grow>0.3){ br(NA,L[0],pc(r.ba),THEME.gold,4); br(NA,L[1],'',THEME.muted,2); br(NN,L[2],pc(r.bn),THEME.gold,4); br(NN,L[3],'',THEME.muted,2); }
  label(c,'1000',R[0],R[1],THEME.ink,16); label(c,'A: '+r.nA,NA[0],NA[1],THEME.force,15); label(c,'A′: '+r.nN,NN[0],NN[1],THEME.ink,15);
  c.globalAlpha=grow>0.3?1:0.25;
  label(c,'A∩B: '+r.TP,L[0][0],L[0][1],THEME.force,15); label(c,'A∩B′: '+r.FN,L[1][0],L[1][1],THEME.muted,14);
  label(c,'A′∩B: '+r.FP,L[2][0],L[2][1],THEME.gold,15); label(c,'A′∩B′: '+r.TN,L[3][0],L[3][1],THEME.muted,14); c.globalAlpha=1;
  // ---- frequency grid of 1000 (right): A cases first, then not-A; B cases glow ----
  const gx=470, gy=150, shown=Math.round(1000*k), shape=ex.id;
  const groups=[[r.TP,THEME.force,pulse],[r.FN,THEME.force,0.3],[r.FP,THEME.gold,pulse],[r.TN,THEME.muted,0.3]];
  let idx=0;
  groups.forEach(([n,col,al])=>{ c.fillStyle=col; c.globalAlpha=al; c.beginPath();
    for(let j=0;j<n;j++,idx++){ if(idx>=shown) break; const cx=gx+(idx%COLS)*CELL, cy=gy+Math.floor(idx/COLS)*CELL;
      if(shape==='medical'){ c.moveTo(cx+8.5,cy+5.5); c.arc(cx+5.5,cy+5.5,3.6,0,6.3); }
      else if(shape==='rain'){ c.moveTo(cx+5.5,cy+1); c.lineTo(cx+8.5,cy+6); c.arc(cx+5.5,cy+6.5,3,0,Math.PI); c.lineTo(cx+5.5,cy+1); }
      else if(shape==='spam'){ c.rect(cx+1,cy+2.5,9,6.5); }
      else { c.rect(cx+1.5,cy+1.5,8,8); } }
    c.fill(); }); c.globalAlpha=1;
  c.strokeStyle=THEME.force; c.lineWidth=2; c.globalAlpha=pulse; c.strokeRect(gx-3,gy-3,COLS*CELL+6,ROWS*CELL+6); c.globalAlpha=1;
  // ---- answer ----
  const res=r.ok?'P(A | B) = '+r.TP+' ÷ ('+r.TP+' + '+r.FP+') ≈ '+pc(r.post):'P(B) = 0  →  P(A | B) —';
  label(c,res,gx+COLS*CELL/2,gy+ROWS*CELL+34,THEME.good,17);
  label(c,'■ A∩B',gx+COLS*CELL/2-50,gy+ROWS*CELL+66,THEME.force,14); label(c,'■ A′∩B',gx+COLS*CELL/2+50,gy+ROWS*CELL+66,THEME.gold,14);
  readout(c,[`P(B) = ${fmt(r.a,4)} × ${fmt(r.ba,4)} + ${fmt(1-r.a,4)} × ${fmt(r.bn,4)} = ${fmt(r.PB,4)}`,
    r.ok?`P(A | B) = ${fmt(r.AB,4)} ÷ ${fmt(r.PB,4)} = ${pc(r.post)}`:'P(A | B) = 0 ÷ 0  ✗',`P(B | A) = ${pc(r.ba)}  ≠  P(A | B)`],12,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{A:exT(this,ex,'A'),B:exT(this,ex,'B'),pa:pc(r.a),pba:pc(r.ba),pbn:pc(r.bn)}),
    steps:[`P(B) = ${fmt(r.a,4)} × ${fmt(r.ba,4)} + ${fmt(1-r.a,4)} × ${fmt(r.bn,4)} = ${fmt(r.PB,4)}`,r.ok?`P(A | B) = ${fmt(r.AB,4)} ÷ ${fmt(r.PB,4)}`:tx('a1z')],ans:r.ok?`P(A | B) ≈ ${pc(r.post)}`:tx('a1z')};
  const P2=pick([[20,5],[25,10],[12,3],[15,6],[24,6],[20,8]]), t2=P2[0]+pick([10,15,20]);
  const q2={q:tx('q2',{t:t2,a:P2[0],b:P2[1]}),steps:[tx('s2a',{a:P2[0]}),`P = ${P2[1]} ÷ ${P2[0]} = ${fmt(P2[1]/P2[0],3)}`],ans:`${P2[1]}/${P2[0]} = ${fmt(P2[1]/P2[0]*100,1)} %`};
  const r3=pick([3,4,5,6]), g3=pick([2,3,4]);
  const q3={q:tx('q3',{r:r3,g:g3}),steps:[tx('s3a',{r1:r3-1,n1:r3+g3-1}),`P = ${r3-1} ÷ ${r3+g3-1} = ${fmt((r3-1)/(r3+g3-1),3)}`],ans:`${r3-1}/${r3+g3-1} ≈ ${fmt((r3-1)/(r3+g3-1)*100,1)} %`};
  const px=pick([30,40,60,70]), dx=pick([2,3,4,5]), dy=pick([1,2,3]), XF=px*dx/1e4, PF=XF+(100-px)*dy/1e4;
  const q4={q:tx('q4',{px,dx,dy}),steps:[`P(F) = ${px/100} × ${dx/100} + ${(100-px)/100} × ${dy/100} = ${fmt(PF,4)}`,`P(X | F) = ${fmt(XF,4)} ÷ ${fmt(PF,4)}`],ans:`P(X | F) ≈ ${pc(XF/PF)}`};
  return [cur,q2,q3,q4]; },
parse(q,nums,setP,x){ const low=x.raw.toLowerCase(), K=x.KW;
  const pcs=nums.filter(n=>{ if(n.kind==='used') return false; const aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trimStart(); return /^%/.test(aft)||x.has(aft.slice(0,12),K.pct)||(n.v>0&&n.v<1&&!n.kind); });
  const keys=['pa','pba','pbn'], got={};
  pcs.forEach(n=>{ const v=n.v<1&&!/%/.test(low.slice(n.at,n.at+8))&&!x.has(low.slice(n.at,n.at+16),K.pct)?n.v*100:n.v, bef=low.slice(Math.max(0,n.at-30),n.at);
    let k=x.has(bef,K.fpw)&&!got.pbn?'pbn':keys.find(k=>!got[k]); if(!k) return; got[k]=1; n.kind='used'; setP(k,v); }); },
tests:[
  ["en","bayes: a condition affects 1% of people, the screening test detects 90%, false positive 9%","medical",{"pa":1,"pba":90,"pbn":9}],
  ["en","bayes: it rains on 20% of days; the forecast says rain on 80% of rainy days and 10% of dry days","rain",{"pa":20,"pba":80,"pbn":10}],
  ["en","spam filter: 40% of emails are spam, 50% of spam has the word winner, 5% of normal mail does","spam",{"pa":40,"pba":50,"pbn":5}],
  ["en","factory: old machine makes 40% of items, 5% of them faulty, 2% faulty from the new machine. P(old | faulty)?","factory",{"pa":40,"pba":5,"pbn":2}],
  ["es","teorema de Bayes: prueba de detección, 1% tiene la condición, detecta el 90%, falso positivo 9%","medical",{"pa":1,"pba":90,"pbn":9}],
  ["es","filtro de correo basura: 40% es spam, 50% del spam tiene la palabra ganador, 5% del correo normal","spam",{"pa":40,"pba":50,"pbn":5}],
  ["hi","बेज़ प्रमेय: 1% लोगों में स्थिति, जाँच 90% पकड़ती है, गलत धनात्मक 9%","medical",{"pa":1,"pba":90,"pbn":9}],
  ["hi","सप्रतिबंध प्रायिकता: 20% दिन बारिश, पूर्वानुमान 80% बारिश वाले दिनों में और 10% सूखे दिनों में","rain",{"pa":20,"pba":80,"pbn":10}],
  ["te","బేయెస్ సిద్ధాంతం: 1% మందికి పరిస్థితి, పరీక్ష 90% గుర్తిస్తుంది, తప్పుడు పాజిటివ్ 9%","medical",{"pa":1,"pba":90,"pbn":9}],
  ["te","నియత సంభావ్యత: కర్మాగారంలో పాత యంత్రం 40%, దానిలో 5% లోపభూయిష్టం, కొత్త యంత్రంలో 2%","factory",{"pa":40,"pba":5,"pbn":2}],
  ["ta","பேய்ஸ் தேற்றம்: 1% பேருக்கு நிலை, சோதனை 90% கண்டறியும், தவறான நேர்மறை 9%","medical",{"pa":1,"pba":90,"pbn":9}],
  ["ta","நிபந்தனை நிகழ்தகவு: குப்பை மின்னஞ்சல் 40%, அதில் 50% பரிசு என்ற சொல், சாதாரண அஞ்சலில் 5%","spam",{"pa":40,"pba":50,"pbn":5}],
  ["kn","ಬೇಯ್ಸ್ ಪ್ರಮೇಯ: 1% ಜನರಿಗೆ ಸ್ಥಿತಿ, ಪರೀಕ್ಷೆ 90% ಪತ್ತೆ ಮಾಡುತ್ತದೆ, ತಪ್ಪು ಧನಾತ್ಮಕ 9%","medical",{"pa":1,"pba":90,"pbn":9}],
  ["kn","ಷರತ್ತುಬದ್ಧ ಸಂಭವನೀಯತೆ: 20% ದಿನ ಮಳೆ, ಮುನ್ಸೂಚನೆ 80% ಮಳೆ ದಿನಗಳಲ್ಲಿ, 10% ಒಣ ದಿನಗಳಲ್ಲಿ","rain",{"pa":20,"pba":80,"pbn":10}]
],
i18n:{
 en:{
   "sw.intro_medical":"A screening test checks people for a health condition. {pa} of people have it (% means \"out of 100\"). The test is positive for {pb} of people who have it, and by mistake for {pn} of people who do not.","sw.intro_rain":"It rains on {pa} of days (% means \"out of 100\"). The forecast says rain on {pb} of rainy days, but also on {pn} of dry days.","sw.intro_spam":"{pa} of emails are spam (% means \"out of 100\"). The word \"winner\" is in {pb} of spam emails and in {pn} of normal ones.","sw.intro_factory":"An old machine makes {pa} of a factory's items (% means \"out of 100\"). {pb} of its items are faulty, but only {pn} of the new machine's items.","sw.only_medical":"When you know the clue happened, count <b>only</b> the cases with that clue. Then ask: how many of those really have the condition?","sw.only_rain":"When you know the clue happened, count <b>only</b> the cases with that clue. Then ask: how many of those really are rainy?","sw.only_spam":"When you know the clue happened, count <b>only</b> the cases with that clue. Then ask: how many of those really are spam?","sw.only_factory":"When you know the clue happened, count <b>only</b> the cases with that clue. Then ask: how many of those really come from the old machine?","sw.pic_medical":"Picture 1000 people: {nA} {a}, and {TP} of {them} {b1}. Of the other {nN}, {FP} {b2} too.","sw.pic_rain":"Picture 1000 days: {nA} {a}, and {TP} of {them} {b1}. Of the other {nN}, {FP} {b2} too.","sw.pic_spam":"Picture 1000 emails: {nA} {a}, and {TP} of {them} {b1}. Of the other {nN}, {FP} {b2} too.","sw.pic_factory":"Picture 1000 items: {nA} {a}, and {TP} of {them} {b1}. Of the other {nN}, {FP} {b2} too.","sw.medical_a1":"has the condition","sw.medical_aN":"have the condition","sw.medical_b1":"tests positive","sw.medical_bN":"test positive","sw.medical_c1":"person shows a positive test","sw.medical_cN":"people show a positive test","sw.rain_a1":"is rainy","sw.rain_aN":"are rainy","sw.rain_b1":"gets a rain forecast","sw.rain_bN":"get a rain forecast","sw.rain_c1":"day shows a rain forecast","sw.rain_cN":"days show a rain forecast","sw.spam_a1":"is spam","sw.spam_aN":"are spam","sw.spam_b1":"contains \"winner\"","sw.spam_bN":"contain \"winner\"","sw.spam_c1":"email shows the word \"winner\"","sw.spam_cN":"emails show the word \"winner\"","sw.factory_a1":"comes from the old machine","sw.factory_aN":"come from the old machine","sw.factory_b1":"is faulty","sw.factory_bN":"are faulty","sw.factory_c1":"item shows a fault","sw.factory_cN":"items show a fault","sw.none_medical":"With these numbers no person ever shows a positive test, so the question cannot be answered.","sw.none_rain":"With these numbers no day ever shows a rain forecast, so the question cannot be answered.","sw.none_spam":"With these numbers no email ever shows the word \"winner\", so the question cannot be answered.","sw.none_factory":"With these numbers no item ever shows a fault, so the question cannot be answered.","sw.rare_medical":"Out of 1000, not one shows a positive test: it is that rare. Worked out exactly, the chance is about <b>{p}%</b>.","sw.rare_rain":"Out of 1000, not one shows a rain forecast: it is that rare. Worked out exactly, the chance is about <b>{p}%</b>.","sw.rare_spam":"Out of 1000, not one shows the word \"winner\": it is that rare. Worked out exactly, the chance is about <b>{p}%</b>.","sw.rare_factory":"Out of 1000, not one shows a fault: it is that rare. Worked out exactly, the chance is about <b>{p}%</b>.","sw.res":"So {tB} {c}, and {TP} of {of} really {a}: {TP} ÷ {tB} {eq} <b>{cs}%</b>.","sw.exact_medical":"(The exact rule gives {e}%; the picture rounds to whole people.)","sw.exact_rain":"(The exact rule gives {e}%; the picture rounds to whole days.)","sw.exact_spam":"(The exact rule gives {e}%; the picture rounds to whole emails.)","sw.exact_factory":"(The exact rule gives {e}%; the picture rounds to whole items.)","sw.safe":"A positive screening test is not a diagnosis: a doctor does more tests.","sw.try_medical":"Try it: make the condition more common. The chance after a positive test climbs fast.","sw.try_rain":"Try it: set the third slider to 0 (no false alarms). Then every day with a rain forecast really is rainy.","sw.try_spam":"Try it: set the third slider to 0 (no false alarms). Then every email with the word \"winner\" really is spam.","sw.try_factory":"Try it: set the third slider to 0 (no false alarms). Then every item with a fault really comes from the old machine.","sw.medical_them":"them","sw.medical_those":"those","sw.rain_them":"them","sw.rain_those":"those","sw.spam_them":"them","sw.spam_those":"those","sw.factory_them":"them","sw.factory_those":"those",
  "name":"Conditional Probability & Bayes' Theorem",
  "fsub":"P(A | B) means: the chance of A, given that B has happened",
  "idea":"Knowing that B happened changes the chances. Count only the cases where B happened, then ask how many of those are A.",
  "p.pa":"P(A): how common A is","p.pba":"P(B | A): B when A is true","p.pbn":"P(B | A′): B when A is false",
  "ex.medical":"🩺 Screening test","ex.rain":"🌧️ Rain forecast","ex.spam":"📧 Spam filter","ex.factory":"🏭 Faulty items in a factory",
  "medical.A":"has the condition","medical.B":"test is positive","rain.A":"it rains","rain.B":"forecast says rain",
  "spam.A":"email is spam","spam.B":"has the word “winner”","factory.A":"made by the old machine","factory.B":"item is faulty",
  "v.A":"A means","v.B":"B means","v.pb":"B overall","v.post":"A given B","v.never":"B never happens","v.count":"out of 1000",
  "t1":"Out of 1000 cases: {nA} are A, and {TP} of those show B. Of the {nN} that are not A, {FP} still show B.",
  "t2":"So of all {tB} cases that show B, only {TP} are really A: P(A | B) = {TP} ÷ {tB} ≈ {post}.",
  "t2z":"With these numbers B never happens, so P(A | B) cannot be worked out.",
  "t3.medical":"Ask: why is P(A | B) ({post}) so different from P(B | A) ({pba})? The base rate {pa} matters: false alarms from the many people without the condition add up.",
  "t3.rain":"A forecast is useful when P(rain | forecast says rain) is much bigger than the {pa} chance of rain on an ordinary day. Here it is {post}.",
  "t3.spam":"Spam filters combine many clues like this, one word at a time: this one word alone moves the chance from {pa} to {post}.",
  "t3.factory":"Ask: a faulty item is found. Which machine should be checked first? Compare {post} (old) with {rest} (new).",
  "t4":"Bayes' theorem turns “how likely is the clue, given the cause” into “how likely is the cause, given the clue”.",
  "q1":"On the board: A = {A}, B = {B}. P(A) = {pa}, P(B | A) = {pba}, P(B | A′) = {pbn}. Find P(A | B).",
  "a1z":"B never happens (P(B) = 0), so P(A | B) is not defined",
  "q2":"In a class of {t} students, {a} like maths and {b} of them also like music. A maths lover is picked at random. Find P(likes music | likes maths).",
  "s2a":"Given “likes maths”, only the {a} maths lovers count now",
  "q3":"A bag has {r} red and {g} green balls. Two are taken out one after the other, without putting back. The first is red. Find P(second is red).",
  "s3a":"After one red ball is out: {r1} red left out of {n1} balls",
  "q4":"Machine X makes {px} % of the bolts and machine Y makes the rest. {dx} % of X's bolts and {dy} % of Y's bolts are faulty. A faulty bolt (F) is found. Find P(it came from X)."
 },
 es:{
   "sw.intro_medical":"Una prueba de detección revisa a las personas para ver si tienen una condición de salud. El {pa} de las personas la tiene (% significa \"de cada 100\"). La prueba da positivo en el {pb} de quienes la tienen, y por error en el {pn} de quienes no la tienen.","sw.intro_rain":"Llueve el {pa} de los días (% significa \"de cada 100\"). El pronóstico anuncia lluvia el {pb} de los días lluviosos, pero también el {pn} de los días secos.","sw.intro_spam":"El {pa} de los correos son basura (% significa \"de cada 100\"). La palabra «ganador» aparece en el {pb} de los correos basura y en el {pn} de los normales.","sw.intro_factory":"Una máquina vieja fabrica el {pa} de las piezas de una fábrica (% significa \"de cada 100\"). El {pb} de sus piezas son defectuosas, pero solo el {pn} de las piezas de la máquina nueva.","sw.only_medical":"Cuando sabes que la pista ocurrió, cuenta <b>solo</b> los casos con esa pista. Luego pregunta: ¿cuántos de ellos de verdad tienen la condición?","sw.only_rain":"Cuando sabes que la pista ocurrió, cuenta <b>solo</b> los casos con esa pista. Luego pregunta: ¿cuántos de ellos de verdad son lluviosos?","sw.only_spam":"Cuando sabes que la pista ocurrió, cuenta <b>solo</b> los casos con esa pista. Luego pregunta: ¿cuántos de ellos de verdad son basura?","sw.only_factory":"Cuando sabes que la pista ocurrió, cuenta <b>solo</b> los casos con esa pista. Luego pregunta: ¿cuántas de ellas de verdad vienen de la máquina vieja?","sw.pic_medical":"Imagina 1000 personas: {nA} {a}, y {TP} de {them} {b1}. De las otras {nN}, {FP} {b2} también.","sw.pic_rain":"Imagina 1000 días: {nA} {a}, y {TP} de {them} {b1}. De los otros {nN}, {FP} {b2} también.","sw.pic_spam":"Imagina 1000 correos: {nA} {a}, y {TP} de {them} {b1}. De los otros {nN}, {FP} {b2} también.","sw.pic_factory":"Imagina 1000 piezas: {nA} {a}, y {TP} de {them} {b1}. De las otras {nN}, {FP} {b2} también.","sw.medical_a1":"tiene la condición","sw.medical_aN":"tienen la condición","sw.medical_b1":"da positivo","sw.medical_bN":"dan positivo","sw.medical_c1":"persona da positivo","sw.medical_cN":"personas dan positivo","sw.rain_a1":"es lluvioso","sw.rain_aN":"son lluviosos","sw.rain_b1":"tiene pronóstico de lluvia","sw.rain_bN":"tienen pronóstico de lluvia","sw.rain_c1":"día tiene pronóstico de lluvia","sw.rain_cN":"días tienen pronóstico de lluvia","sw.spam_a1":"es basura","sw.spam_aN":"son basura","sw.spam_b1":"contiene «ganador»","sw.spam_bN":"contienen «ganador»","sw.spam_c1":"correo tiene la palabra «ganador»","sw.spam_cN":"correos tienen la palabra «ganador»","sw.factory_a1":"viene de la máquina vieja","sw.factory_aN":"vienen de la máquina vieja","sw.factory_b1":"es defectuosa","sw.factory_bN":"son defectuosas","sw.factory_c1":"pieza tiene un defecto","sw.factory_cN":"piezas tienen un defecto","sw.none_medical":"Con estos números ninguna persona da positivo nunca, así que la pregunta no se puede responder.","sw.none_rain":"Con estos números ningún día tiene pronóstico de lluvia, así que la pregunta no se puede responder.","sw.none_spam":"Con estos números ningún correo tiene la palabra «ganador», así que la pregunta no se puede responder.","sw.none_factory":"Con estos números ninguna pieza tiene un defecto, así que la pregunta no se puede responder.","sw.rare_medical":"De 1000, ni uno da positivo: así de raro es. Calculada con exactitud, la probabilidad es de unos <b>{p}%</b>.","sw.rare_rain":"De 1000, ni uno tiene pronóstico de lluvia: así de raro es. Calculada con exactitud, la probabilidad es de unos <b>{p}%</b>.","sw.rare_spam":"De 1000, ni uno tiene la palabra «ganador»: así de raro es. Calculada con exactitud, la probabilidad es de unos <b>{p}%</b>.","sw.rare_factory":"De 1000, ni una tiene un defecto: así de raro es. Calculada con exactitud, la probabilidad es de unos <b>{p}%</b>.","sw.res":"Así que {tB} {c}, y {TP} de {of} de verdad {a}: {TP} ÷ {tB} {eq} <b>{cs}%</b>.","sw.exact_medical":"(La regla exacta da {e}%; el dibujo redondea a personas enteras.)","sw.exact_rain":"(La regla exacta da {e}%; el dibujo redondea a días enteros.)","sw.exact_spam":"(La regla exacta da {e}%; el dibujo redondea a correos enteros.)","sw.exact_factory":"(La regla exacta da {e}%; el dibujo redondea a piezas enteras.)","sw.safe":"Una prueba de detección positiva no es un diagnóstico: un médico hace más pruebas.","sw.try_medical":"Pruébalo: haz la condición más común. La probabilidad después de un positivo sube rápido.","sw.try_rain":"Pruébalo: pon el tercer control en 0 (sin falsas alarmas). Entonces todo día con pronóstico de lluvia es de verdad lluvioso.","sw.try_spam":"Pruébalo: pon el tercer control en 0 (sin falsas alarmas). Entonces todo correo con la palabra «ganador» es de verdad basura.","sw.try_factory":"Pruébalo: pon el tercer control en 0 (sin falsas alarmas). Entonces toda pieza con un defecto viene de verdad de la máquina vieja.","sw.medical_them":"ellas","sw.medical_those":"esas","sw.rain_them":"ellos","sw.rain_those":"esos","sw.spam_them":"ellos","sw.spam_those":"esos","sw.factory_them":"ellas","sw.factory_those":"esas",
  "name":"Probabilidad condicional y teorema de Bayes",
  "fsub":"P(A | B) significa: la probabilidad de A, sabiendo que B ya ocurrió",
  "idea":"Saber que B ocurrió cambia las probabilidades. Cuenta solo los casos en que ocurrió B y pregunta cuántos de ellos son A.",
  "p.pa":"P(A): qué tan común es A","p.pba":"P(B | A): B cuando A es cierto","p.pbn":"P(B | A′): B cuando A es falso",
  "ex.medical":"🩺 Prueba de detección","ex.rain":"🌧️ Pronóstico de lluvia","ex.spam":"📧 Filtro de correo basura","ex.factory":"🏭 Piezas defectuosas en una fábrica",
  "medical.A":"tiene la condición","medical.B":"la prueba da positivo","rain.A":"llueve","rain.B":"el pronóstico dice lluvia",
  "spam.A":"el correo es basura","spam.B":"tiene la palabra «ganador»","factory.A":"hecha por la máquina vieja","factory.B":"la pieza es defectuosa",
  "v.A":"A significa","v.B":"B significa","v.pb":"B en total","v.post":"A sabiendo B","v.never":"B nunca ocurre","v.count":"de cada 1000",
  "t1":"De 1000 casos: {nA} son A, y {TP} de ellos muestran B. De los {nN} que no son A, {FP} también muestran B.",
  "t2":"Así que de los {tB} casos con B, solo {TP} son realmente A: P(A | B) = {TP} ÷ {tB} ≈ {post}.",
  "t2z":"Con estos números B nunca ocurre, así que P(A | B) no se puede calcular.",
  "t3.medical":"Pregunta: ¿por qué P(A | B) ({post}) es tan distinta de P(B | A) ({pba})? Importa la tasa base {pa}: las falsas alarmas de las muchas personas sin la condición se acumulan.",
  "t3.rain":"Un pronóstico es útil cuando P(lluvia | pronóstico de lluvia) es mucho mayor que el {pa} de lluvia de un día cualquiera. Aquí es {post}.",
  "t3.spam":"Los filtros combinan muchas pistas así, palabra por palabra: esta sola palabra cambia la probabilidad de {pa} a {post}.",
  "t3.factory":"Pregunta: aparece una pieza defectuosa. ¿Qué máquina se revisa primero? Compara {post} (vieja) con {rest} (nueva).",
  "t4":"El teorema de Bayes convierte «qué tan probable es la pista, dada la causa» en «qué tan probable es la causa, dada la pista».",
  "q1":"En la pizarra: A = {A}, B = {B}. P(A) = {pa}, P(B | A) = {pba}, P(B | A′) = {pbn}. Halla P(A | B).",
  "a1z":"B nunca ocurre (P(B) = 0), así que P(A | B) no está definida",
  "q2":"En una clase de {t} estudiantes, a {a} les gustan las matemáticas y a {b} de ellos también la música. Se elige al azar a uno que gusta de matemáticas. Halla P(música | matemáticas).",
  "s2a":"Sabiendo «le gustan las matemáticas», ahora solo cuentan esos {a} estudiantes",
  "q3":"Una bolsa tiene {r} bolas rojas y {g} verdes. Se sacan dos, una tras otra, sin devolverlas. La primera es roja. Halla P(la segunda es roja).",
  "s3a":"Tras sacar una roja: quedan {r1} rojas de {n1} bolas",
  "q4":"La máquina X hace el {px} % de los tornillos y la máquina Y el resto. El {dx} % de los de X y el {dy} % de los de Y son defectuosos. Se encuentra un tornillo defectuoso (F). Halla P(viene de X)."
 },
 hi:{
   "sw.intro_medical":"एक जाँच (स्क्रीनिंग) लोगों में किसी स्वास्थ्य स्थिति को खोजती है। {pa} लोगों में यह स्थिति है (% का अर्थ है \"100 में से\")। जिनमें यह है उनमें से {pb} की जाँच धनात्मक आती है, और जिनमें नहीं है उनमें से {pn} की भी गलती से।","sw.intro_rain":"{pa} दिनों में बारिश होती है (% का अर्थ है \"100 में से\")। पूर्वानुमान {pb} बारिश वाले दिनों में बारिश बताता है, पर {pn} सूखे दिनों में भी।","sw.intro_spam":"{pa} ईमेल अवांछित होते हैं (% का अर्थ है \"100 में से\")। “विजेता” शब्द {pb} अवांछित ईमेल में होता है और {pn} सामान्य ईमेल में।","sw.intro_factory":"एक कारखाने की {pa} वस्तुएँ पुरानी मशीन बनाती है (% का अर्थ है \"100 में से\")। उसकी {pb} वस्तुएँ खराब होती हैं, पर नई मशीन की केवल {pn}।","sw.only_medical":"जब पता हो कि संकेत मिला है, तो <b>केवल</b> उन्हीं मामलों को गिनो जिनमें वह संकेत है। फिर पूछो: उनमें से कितनों में सचमुच यह स्थिति है?","sw.only_rain":"जब पता हो कि संकेत मिला है, तो <b>केवल</b> उन्हीं मामलों को गिनो जिनमें वह संकेत है। फिर पूछो: उनमें से कितने दिन सचमुच बारिश वाले हैं?","sw.only_spam":"जब पता हो कि संकेत मिला है, तो <b>केवल</b> उन्हीं मामलों को गिनो जिनमें वह संकेत है। फिर पूछो: उनमें से कितने सचमुच अवांछित हैं?","sw.only_factory":"जब पता हो कि संकेत मिला है, तो <b>केवल</b> उन्हीं मामलों को गिनो जिनमें वह संकेत है। फिर पूछो: उनमें से कितनी सचमुच पुरानी मशीन से बनी हैं?","sw.pic_medical":"1000 लोगों की कल्पना करो: {nA} {a}, और {them} {TP} {b1}। बाकी {nN} में से {FP} {b2}।","sw.pic_rain":"1000 दिनों की कल्पना करो: {nA} {a}, और {them} {TP} {b1}। बाकी {nN} में से {FP} {b2}।","sw.pic_spam":"1000 ईमेल की कल्पना करो: {nA} {a}, और {them} {TP} {b1}। बाकी {nN} में से {FP} {b2}।","sw.pic_factory":"1000 वस्तुओं की कल्पना करो: {nA} {a}, और {them} {TP} {b1}। बाकी {nN} में से {FP} {b2}।","sw.medical_a1":"व्यक्ति में यह स्थिति है","sw.medical_aN":"लोगों में यह स्थिति है","sw.medical_b1":"की जाँच धनात्मक आती है","sw.medical_bN":"की जाँच धनात्मक आती है","sw.medical_c1":"व्यक्ति की जाँच धनात्मक आती है","sw.medical_cN":"लोगों की जाँच धनात्मक आती है","sw.rain_a1":"दिन बारिश वाला है","sw.rain_aN":"दिन बारिश वाले हैं","sw.rain_b1":"दिन बारिश का पूर्वानुमान आता है","sw.rain_bN":"दिन बारिश का पूर्वानुमान आता है","sw.rain_c1":"दिन बारिश का पूर्वानुमान आता है","sw.rain_cN":"दिन बारिश का पूर्वानुमान आता है","sw.spam_a1":"ईमेल अवांछित है","sw.spam_aN":"ईमेल अवांछित हैं","sw.spam_b1":"में “विजेता” शब्द है","sw.spam_bN":"में “विजेता” शब्द है","sw.spam_c1":"ईमेल में “विजेता” शब्द है","sw.spam_cN":"ईमेल में “विजेता” शब्द है","sw.factory_a1":"वस्तु पुरानी मशीन से बनी है","sw.factory_aN":"वस्तुएँ पुरानी मशीन से बनी हैं","sw.factory_b1":"खराब है","sw.factory_bN":"खराब हैं","sw.factory_c1":"वस्तु खराब है","sw.factory_cN":"वस्तुएँ खराब हैं","sw.none_medical":"इन संख्याओं में किसी की भी जाँच कभी धनात्मक नहीं आती, इसलिए इस प्रश्न का उत्तर नहीं दिया जा सकता।","sw.none_rain":"इन संख्याओं में किसी भी दिन बारिश का पूर्वानुमान नहीं आता, इसलिए इस प्रश्न का उत्तर नहीं दिया जा सकता।","sw.none_spam":"इन संख्याओं में किसी भी ईमेल में “विजेता” शब्द नहीं आता, इसलिए इस प्रश्न का उत्तर नहीं दिया जा सकता।","sw.none_factory":"इन संख्याओं में कोई भी वस्तु खराब नहीं निकलती, इसलिए इस प्रश्न का उत्तर नहीं दिया जा सकता।","sw.rare_medical":"1000 में से एक की भी जाँच धनात्मक नहीं आती: यह इतना दुर्लभ है। ठीक-ठीक हिसाब से संभावना लगभग <b>{p}%</b> है।","sw.rare_rain":"1000 में से एक भी दिन बारिश का पूर्वानुमान नहीं आता: यह इतना दुर्लभ है। ठीक-ठीक हिसाब से संभावना लगभग <b>{p}%</b> है।","sw.rare_spam":"1000 में से एक भी ईमेल में “विजेता” शब्द नहीं है: यह इतना दुर्लभ है। ठीक-ठीक हिसाब से संभावना लगभग <b>{p}%</b> है।","sw.rare_factory":"1000 में से एक भी वस्तु खराब नहीं है: यह इतना दुर्लभ है। ठीक-ठीक हिसाब से संभावना लगभग <b>{p}%</b> है।","sw.res":"तो {tB} {c}, और {of} सचमुच {TP} {a}: {TP} ÷ {tB} {eq} <b>{cs}%</b>।","sw.exact_medical":"(सटीक नियम {e}% देता है; चित्र पूरे लोगों में गोल करता है।)","sw.exact_rain":"(सटीक नियम {e}% देता है; चित्र पूरे दिनों में गोल करता है।)","sw.exact_spam":"(सटीक नियम {e}% देता है; चित्र पूरे ईमेल में गोल करता है।)","sw.exact_factory":"(सटीक नियम {e}% देता है; चित्र पूरी वस्तुओं में गोल करता है।)","sw.safe":"धनात्मक स्क्रीनिंग जाँच निदान नहीं है: डॉक्टर और जाँचें करते हैं।","sw.try_medical":"करके देखो: स्थिति को और आम बनाओ। धनात्मक जाँच के बाद संभावना तेज़ी से बढ़ती है।","sw.try_rain":"करके देखो: तीसरे स्लाइडर को 0 पर रखो (कोई झूठी चेतावनी नहीं)। तब बारिश के पूर्वानुमान वाला हर दिन सचमुच बारिश वाला होता है।","sw.try_spam":"करके देखो: तीसरे स्लाइडर को 0 पर रखो (कोई झूठी चेतावनी नहीं)। तब “विजेता” शब्द वाला हर ईमेल सचमुच अवांछित होता है।","sw.try_factory":"करके देखो: तीसरे स्लाइडर को 0 पर रखो (कोई झूठी चेतावनी नहीं)। तब हर खराब वस्तु सचमुच पुरानी मशीन से बनी होती है।","sw.medical_them":"उनमें से","sw.medical_those":"उनमें से","sw.rain_them":"उनमें से","sw.rain_those":"उनमें से","sw.spam_them":"उनमें से","sw.spam_those":"उनमें से","sw.factory_them":"उनमें से","sw.factory_those":"उनमें से",
  "name":"सप्रतिबंध प्रायिकता और बेज़ प्रमेय",
  "fsub":"P(A | B) का अर्थ: B हो चुका है, तब A की प्रायिकता",
  "idea":"B हो चुका है, यह जानकर प्रायिकता बदल जाती है। केवल वे स्थितियाँ गिनिए जिनमें B हुआ, फिर देखिए उनमें से कितनी A हैं।",
  "p.pa":"P(A): A कितना आम है","p.pba":"P(B | A): A सही हो तो B","p.pbn":"P(B | A′): A गलत हो तो B",
  "ex.medical":"🩺 जाँच परीक्षण","ex.rain":"🌧️ बारिश का पूर्वानुमान","ex.spam":"📧 अवांछित ईमेल छन्नी","ex.factory":"🏭 कारखाने में खराब वस्तुएँ",
  "medical.A":"स्थिति मौजूद है","medical.B":"जाँच धनात्मक है","rain.A":"बारिश होती है","rain.B":"पूर्वानुमान बारिश बताता है",
  "spam.A":"ईमेल अवांछित है","spam.B":"उसमें “विजेता” शब्द है","factory.A":"पुरानी मशीन से बनी","factory.B":"वस्तु खराब है",
  "v.A":"A का अर्थ","v.B":"B का अर्थ","v.pb":"कुल मिलाकर B","v.post":"B होने पर A","v.never":"B कभी नहीं होता","v.count":"1000 में से",
  "t1":"1000 स्थितियों में: {nA} A हैं, और उनमें से {TP} में B दिखता है। जो {nN} A नहीं हैं, उनमें से भी {FP} में B दिखता है।",
  "t2":"तो B वाली कुल {tB} स्थितियों में केवल {TP} सचमुच A हैं: P(A | B) = {TP} ÷ {tB} ≈ {post}।",
  "t2z":"इन संख्याओं से B कभी नहीं होता, इसलिए P(A | B) निकाला नहीं जा सकता।",
  "t3.medical":"पूछिए: P(A | B) ({post}) और P(B | A) ({pba}) इतने अलग क्यों हैं? आधार दर {pa} मायने रखती है: स्थिति रहित बहुत सारे लोगों के गलत संकेत जुड़ते जाते हैं।",
  "t3.rain":"पूर्वानुमान तब उपयोगी है जब P(बारिश | पूर्वानुमान बारिश) किसी आम दिन की {pa} बारिश प्रायिकता से बहुत अधिक हो। यहाँ यह {post} है।",
  "t3.spam":"छन्नियाँ ऐसे कई सुराग एक-एक शब्द करके जोड़ती हैं: यह अकेला शब्द प्रायिकता को {pa} से {post} कर देता है।",
  "t3.factory":"पूछिए: एक खराब वस्तु मिली। पहले कौन-सी मशीन जाँचें? {post} (पुरानी) की तुलना {rest} (नई) से कीजिए।",
  "t4":"बेज़ प्रमेय “कारण दिया हो तो सुराग कितना संभव है” को “सुराग दिया हो तो कारण कितना संभव है” में बदल देता है।",
  "q1":"बोर्ड पर: A = {A}, B = {B}। P(A) = {pa}, P(B | A) = {pba}, P(B | A′) = {pbn}। P(A | B) ज्ञात कीजिए।",
  "a1z":"B कभी नहीं होता (P(B) = 0), इसलिए P(A | B) परिभाषित नहीं है",
  "q2":"{t} विद्यार्थियों की कक्षा में {a} को गणित पसंद है और उनमें से {b} को संगीत भी। गणित पसंद करने वाला एक विद्यार्थी यादृच्छया चुना गया। P(संगीत | गणित) ज्ञात कीजिए।",
  "s2a":"“गणित पसंद है” दिया है, इसलिए अब केवल वे {a} विद्यार्थी गिने जाएँगे",
  "q3":"एक थैले में {r} लाल और {g} हरी गेंदें हैं। बिना वापस रखे एक के बाद एक दो गेंदें निकाली गईं। पहली लाल है। P(दूसरी लाल) ज्ञात कीजिए।",
  "s3a":"एक लाल गेंद निकलने के बाद: {n1} गेंदों में {r1} लाल बचीं",
  "q4":"मशीन X {px} % बोल्ट बनाती है और मशीन Y बाकी। X के {dx} % और Y के {dy} % बोल्ट खराब हैं। एक खराब बोल्ट (F) मिला। P(वह X का है) ज्ञात कीजिए।"
 },
 te:{
   "sw.intro_medical":"ఒక పరీక్ష (స్క్రీనింగ్) ప్రజల్లో ఒక ఆరోగ్య పరిస్థితి కోసం చూస్తుంది. {pa} మందికి ఆ పరిస్థితి ఉంది (% అంటే \"100 లో\"). అది ఉన్నవారిలో {pb} మందికి పరీక్ష పాజిటివ్ వస్తుంది, లేనివారిలో {pn} మందికి కూడా పొరపాటున వస్తుంది.","sw.intro_rain":"{pa} రోజుల్లో వర్షం పడుతుంది (% అంటే \"100 లో\"). వర్షం పడే రోజుల్లో {pb} రోజులకు సూచన వర్షం అంటుంది, కానీ పొడి రోజుల్లో {pn} రోజులకు కూడా.","sw.intro_spam":"{pa} ఈమెయిల్స్ అనవసరమైనవి (% అంటే \"100 లో\"). “విజేత” అనే పదం అనవసర ఈమెయిల్స్‌లో {pb} వాటిలో, సాధారణ వాటిలో {pn} వాటిలో ఉంటుంది.","sw.intro_factory":"ఒక కర్మాగారం వస్తువుల్లో {pa} పాత యంత్రం తయారు చేస్తుంది (% అంటే \"100 లో\"). దాని వస్తువుల్లో {pb} లోపభూయిష్టం, కానీ కొత్త యంత్రం వస్తువుల్లో {pn} మాత్రమే.","sw.only_medical":"సూచన కనిపించిందని తెలిసినప్పుడు, ఆ సూచన ఉన్న సందర్భాలను <b>మాత్రమే</b> లెక్కించు. తర్వాత అడుగు: వారిలో నిజంగా ఎంత మందికి ఆ పరిస్థితి ఉంది?","sw.only_rain":"సూచన కనిపించిందని తెలిసినప్పుడు, ఆ సూచన ఉన్న సందర్భాలను <b>మాత్రమే</b> లెక్కించు. తర్వాత అడుగు: వాటిలో నిజంగా ఎన్ని రోజులు వర్షం పడింది?","sw.only_spam":"సూచన కనిపించిందని తెలిసినప్పుడు, ఆ సూచన ఉన్న సందర్భాలను <b>మాత్రమే</b> లెక్కించు. తర్వాత అడుగు: వాటిలో నిజంగా ఎన్ని అనవసరమైనవి?","sw.only_factory":"సూచన కనిపించిందని తెలిసినప్పుడు, ఆ సూచన ఉన్న సందర్భాలను <b>మాత్రమే</b> లెక్కించు. తర్వాత అడుగు: వాటిలో నిజంగా ఎన్ని పాత యంత్రం తయారు చేసినవి?","sw.pic_medical":"1000 మందిని ఊహించు: {nA} {a}, {them} {TP} {b1}. మిగతా {nN} మందిలో {FP} {b2}.","sw.pic_rain":"1000 రోజులను ఊహించు: {nA} {a}, {them} {TP} {b1}. మిగతా {nN} రోజుల్లో {FP} {b2}.","sw.pic_spam":"1000 ఈమెయిల్స్‌ను ఊహించు: {nA} {a}, {them} {TP} {b1}. మిగతా {nN} వాటిలో {FP} {b2}.","sw.pic_factory":"1000 వస్తువులను ఊహించు: {nA} {a}, {them} {TP} {b1}. మిగతా {nN} వాటిలో {FP} {b2}.","sw.medical_a1":"వ్యక్తికి ఆ పరిస్థితి ఉంది","sw.medical_aN":"మందికి ఆ పరిస్థితి ఉంది","sw.medical_b1":"వ్యక్తికి పరీక్ష పాజిటివ్","sw.medical_bN":"మందికి పరీక్ష పాజిటివ్","sw.medical_c1":"వ్యక్తికి పరీక్ష పాజిటివ్ వచ్చింది","sw.medical_cN":"మందికి పరీక్ష పాజిటివ్ వచ్చింది","sw.rain_a1":"రోజు వర్షం పడుతుంది","sw.rain_aN":"రోజులు వర్షం పడుతుంది","sw.rain_b1":"రోజు వర్ష సూచన వస్తుంది","sw.rain_bN":"రోజులు వర్ష సూచన వస్తుంది","sw.rain_c1":"రోజు వర్ష సూచన వచ్చింది","sw.rain_cN":"రోజులు వర్ష సూచన వచ్చింది","sw.spam_a1":"ఈమెయిల్ అనవసరమైనది","sw.spam_aN":"ఈమెయిల్స్ అనవసరమైనవి","sw.spam_b1":"ఈమెయిల్‌లో “విజేత” ఉంది","sw.spam_bN":"ఈమెయిల్స్‌లో “విజేత” ఉంది","sw.spam_c1":"ఈమెయిల్‌లో “విజేత” అనే పదం ఉంది","sw.spam_cN":"ఈమెయిల్స్‌లో “విజేత” అనే పదం ఉంది","sw.factory_a1":"వస్తువు పాత యంత్రం తయారు చేసింది","sw.factory_aN":"వస్తువులు పాత యంత్రం తయారు చేసినవి","sw.factory_b1":"లోపభూయిష్టం","sw.factory_bN":"లోపభూయిష్టం","sw.factory_c1":"వస్తువులో లోపం ఉంది","sw.factory_cN":"వస్తువుల్లో లోపం ఉంది","sw.none_medical":"ఈ సంఖ్యలతో ఎవరికీ ఎప్పుడూ పరీక్ష పాజిటివ్ రాదు, కాబట్టి ఈ ప్రశ్నకు జవాబు చెప్పలేం.","sw.none_rain":"ఈ సంఖ్యలతో ఏ రోజూ వర్ష సూచన రాదు, కాబట్టి ఈ ప్రశ్నకు జవాబు చెప్పలేం.","sw.none_spam":"ఈ సంఖ్యలతో ఏ ఈమెయిల్‌లోనూ “విజేత” అనే పదం రాదు, కాబట్టి ఈ ప్రశ్నకు జవాబు చెప్పలేం.","sw.none_factory":"ఈ సంఖ్యలతో ఏ వస్తువులోనూ లోపం కనిపించదు, కాబట్టి ఈ ప్రశ్నకు జవాబు చెప్పలేం.","sw.rare_medical":"1000 లో ఒక్కరికి కూడా పరీక్ష పాజిటివ్ రాదు: అంత అరుదు. ఖచ్చితంగా లెక్కిస్తే అవకాశం సుమారు <b>{p}%</b>.","sw.rare_rain":"1000 లో ఒక్క రోజు కూడా వర్ష సూచన రాదు: అంత అరుదు. ఖచ్చితంగా లెక్కిస్తే అవకాశం సుమారు <b>{p}%</b>.","sw.rare_spam":"1000 లో ఒక్క ఈమెయిల్‌లో కూడా “విజేత” అనే పదం లేదు: అంత అరుదు. ఖచ్చితంగా లెక్కిస్తే అవకాశం సుమారు <b>{p}%</b>.","sw.rare_factory":"1000 లో ఒక్క వస్తువులో కూడా లోపం లేదు: అంత అరుదు. ఖచ్చితంగా లెక్కిస్తే అవకాశం సుమారు <b>{p}%</b>.","sw.res":"కాబట్టి {tB} {c}, {of} నిజంగా {TP} {a}: {TP} ÷ {tB} {eq} <b>{cs}%</b>.","sw.exact_medical":"(ఖచ్చితమైన నియమం {e}% ఇస్తుంది; చిత్రం పూర్తి మనుషులకు సరిచేస్తుంది.)","sw.exact_rain":"(ఖచ్చితమైన నియమం {e}% ఇస్తుంది; చిత్రం పూర్తి రోజులకు సరిచేస్తుంది.)","sw.exact_spam":"(ఖచ్చితమైన నియమం {e}% ఇస్తుంది; చిత్రం పూర్తి ఈమెయిల్స్‌కు సరిచేస్తుంది.)","sw.exact_factory":"(ఖచ్చితమైన నియమం {e}% ఇస్తుంది; చిత్రం పూర్తి వస్తువులకు సరిచేస్తుంది.)","sw.safe":"స్క్రీనింగ్ పరీక్ష పాజిటివ్ రావడం వ్యాధి నిర్ధారణ కాదు: వైద్యుడు మరిన్ని పరీక్షలు చేస్తారు.","sw.try_medical":"ప్రయత్నించు: ఆ పరిస్థితిని మరింత సాధారణం చేయి. పాజిటివ్ పరీక్ష తర్వాత అవకాశం వేగంగా పెరుగుతుంది.","sw.try_rain":"ప్రయత్నించు: మూడో స్లైడర్‌ను 0 కి పెట్టు (తప్పుడు హెచ్చరికలు లేవు). అప్పుడు వర్ష సూచన వచ్చిన ప్రతి రోజూ నిజంగా వర్షం పడుతుంది.","sw.try_spam":"ప్రయత్నించు: మూడో స్లైడర్‌ను 0 కి పెట్టు (తప్పుడు హెచ్చరికలు లేవు). అప్పుడు “విజేత” అనే పదం ఉన్న ప్రతి ఈమెయిల్ నిజంగా అనవసరమైనదే.","sw.try_factory":"ప్రయత్నించు: మూడో స్లైడర్‌ను 0 కి పెట్టు (తప్పుడు హెచ్చరికలు లేవు). అప్పుడు లోపం ఉన్న ప్రతి వస్తువూ నిజంగా పాత యంత్రం తయారు చేసినదే.","sw.medical_them":"వారిలో","sw.medical_those":"వారిలో","sw.rain_them":"వాటిలో","sw.rain_those":"వాటిలో","sw.spam_them":"వాటిలో","sw.spam_those":"వాటిలో","sw.factory_them":"వాటిలో","sw.factory_those":"వాటిలో",
  "name":"నియత సంభావ్యత, బేయెస్ సిద్ధాంతం",
  "fsub":"P(A | B) అంటే: B జరిగిందని తెలిస్తే A సంభావ్యత",
  "idea":"B జరిగిందని తెలియడం సంభావ్యతను మారుస్తుంది. B జరిగిన సందర్భాలనే లెక్కించి, వాటిలో ఎన్ని A అని చూడండి.",
  "p.pa":"P(A): A ఎంత సాధారణం","p.pba":"P(B | A): A నిజమైతే B","p.pbn":"P(B | A′): A అబద్ధమైతే B",
  "ex.medical":"🩺 స్క్రీనింగ్ పరీక్ష","ex.rain":"🌧️ వర్ష సూచన","ex.spam":"📧 అనవసర ఈమెయిల్ వడపోత","ex.factory":"🏭 కర్మాగారంలో లోపభూయిష్ట వస్తువులు",
  "medical.A":"పరిస్థితి ఉంది","medical.B":"పరీక్ష పాజిటివ్","rain.A":"వర్షం పడుతుంది","rain.B":"సూచన వర్షం అంటుంది",
  "spam.A":"ఈమెయిల్ అనవసరమైనది","spam.B":"అందులో “విజేత” అనే పదం ఉంది","factory.A":"పాత యంత్రం తయారు చేసింది","factory.B":"వస్తువు లోపభూయిష్టం",
  "v.A":"A అర్థం","v.B":"B అర్థం","v.pb":"మొత్తం మీద B","v.post":"B అయితే A","v.never":"B ఎప్పుడూ జరగదు","v.count":"1000 లో",
  "t1":"1000 సందర్భాలలో: {nA} A, వాటిలో {TP} B చూపుతాయి. A కాని {nN} లో కూడా {FP} B చూపుతాయి.",
  "t2":"కాబట్టి B చూపిన మొత్తం {tB} లో {TP} మాత్రమే నిజంగా A: P(A | B) = {TP} ÷ {tB} ≈ {post}.",
  "t2z":"ఈ సంఖ్యలతో B ఎప్పుడూ జరగదు, కాబట్టి P(A | B) కనుగొనలేము.",
  "t3.medical":"అడగండి: P(A | B) ({post}), P(B | A) ({pba}) ఎందుకు ఇంత వేరు? ఆధార రేటు {pa} ముఖ్యం: పరిస్థితి లేని చాలా మంది నుండి వచ్చే తప్పుడు హెచ్చరికలు పోగవుతాయి.",
  "t3.rain":"సాధారణ రోజు వర్ష సంభావ్యత {pa} కంటే P(వర్షం | సూచన వర్షం) చాలా ఎక్కువైతేనే సూచన ఉపయోగపడుతుంది. ఇక్కడ అది {post}.",
  "t3.spam":"వడపోతలు ఇలాంటి ఎన్నో ఆధారాలను ఒక్కో పదంగా కలుపుతాయి: ఈ ఒక్క పదమే సంభావ్యతను {pa} నుండి {post} కి మారుస్తుంది.",
  "t3.factory":"అడగండి: ఒక లోపభూయిష్ట వస్తువు దొరికింది. ముందు ఏ యంత్రాన్ని తనిఖీ చేయాలి? {post} (పాతది) ను {rest} (కొత్తది) తో పోల్చండి.",
  "t4":"బేయెస్ సిద్ధాంతం “కారణం తెలిస్తే ఆధారం ఎంత సంభవం” ను “ఆధారం తెలిస్తే కారణం ఎంత సంభవం” గా మారుస్తుంది.",
  "q1":"బోర్డుపై: A = {A}, B = {B}. P(A) = {pa}, P(B | A) = {pba}, P(B | A′) = {pbn}. P(A | B) కనుగొనండి.",
  "a1z":"B ఎప్పుడూ జరగదు (P(B) = 0), కాబట్టి P(A | B) నిర్వచించబడలేదు",
  "q2":"{t} మంది విద్యార్థుల తరగతిలో {a} మందికి గణితం ఇష్టం, వారిలో {b} మందికి సంగీతం కూడా ఇష్టం. గణితం ఇష్టమైన ఒకరిని యాదృచ్ఛికంగా ఎంచుకున్నారు. P(సంగీతం | గణితం) కనుగొనండి.",
  "s2a":"“గణితం ఇష్టం” అని తెలుసు, కాబట్టి ఇప్పుడు ఆ {a} మందినే లెక్కిస్తాం",
  "q3":"ఒక సంచిలో {r} ఎరుపు, {g} ఆకుపచ్చ బంతులు ఉన్నాయి. తిరిగి వేయకుండా ఒకదాని తర్వాత ఒకటి రెండు తీశారు. మొదటిది ఎరుపు. P(రెండోది ఎరుపు) కనుగొనండి.",
  "s3a":"ఒక ఎరుపు బంతి తీసిన తర్వాత: {n1} బంతుల్లో {r1} ఎరుపు మిగిలాయి",
  "q4":"యంత్రం X {px} % బోల్టులు చేస్తుంది, మిగతావి యంత్రం Y. X బోల్టుల్లో {dx} %, Y బోల్టుల్లో {dy} % లోపభూయిష్టం. ఒక లోపభూయిష్ట బోల్టు (F) దొరికింది. P(అది X ది) కనుగొనండి."
 },
 ta:{
   "sw.intro_medical":"ஒரு சோதனை (திரையிடல்) மக்களிடம் ஒரு உடல்நல நிலையைத் தேடுகிறது. {pa} மக்களுக்கு அந்த நிலை உள்ளது (% என்றால் \"100 இல்\"). அது உள்ளவர்களில் {pb} பேருக்குச் சோதனை நேர்மறை, இல்லாதவர்களில் {pn} பேருக்கும் தவறாக நேர்மறை.","sw.intro_rain":"{pa} நாட்களில் மழை பெய்கிறது (% என்றால் \"100 இல்\"). மழை நாட்களில் {pb} நாட்களுக்கு முன்னறிவிப்பு மழை என்கிறது, ஆனால் வறண்ட நாட்களில் {pn} நாட்களுக்கும்.","sw.intro_spam":"{pa} மின்னஞ்சல்கள் குப்பை (% என்றால் \"100 இல்\"). “வெற்றியாளர்” என்ற சொல் குப்பை மின்னஞ்சல்களில் {pb} இலும், சாதாரணவற்றில் {pn} இலும் உள்ளது.","sw.intro_factory":"ஒரு தொழிற்சாலையின் பொருட்களில் {pa} பழைய இயந்திரம் செய்கிறது (% என்றால் \"100 இல்\"). அதன் பொருட்களில் {pb} குறைபாடுள்ளவை, ஆனால் புதிய இயந்திரத்தின் பொருட்களில் {pn} மட்டுமே.","sw.only_medical":"அடையாளம் நிகழ்ந்தது என்று தெரிந்தால், அந்த அடையாளம் உள்ளவற்றை <b>மட்டும்</b> எண்ணு. பிறகு கேள்: அவர்களில் உண்மையில் எத்தனை பேருக்கு அந்த நிலை உள்ளது?","sw.only_rain":"அடையாளம் நிகழ்ந்தது என்று தெரிந்தால், அந்த அடையாளம் உள்ளவற்றை <b>மட்டும்</b> எண்ணு. பிறகு கேள்: அவற்றில் உண்மையில் எத்தனை நாட்கள் மழை பெய்தது?","sw.only_spam":"அடையாளம் நிகழ்ந்தது என்று தெரிந்தால், அந்த அடையாளம் உள்ளவற்றை <b>மட்டும்</b> எண்ணு. பிறகு கேள்: அவற்றில் உண்மையில் எத்தனை குப்பை?","sw.only_factory":"அடையாளம் நிகழ்ந்தது என்று தெரிந்தால், அந்த அடையாளம் உள்ளவற்றை <b>மட்டும்</b> எண்ணு. பிறகு கேள்: அவற்றில் உண்மையில் எத்தனை பழைய இயந்திரம் செய்தவை?","sw.pic_medical":"1000 பேரைக் கற்பனை செய்: {nA} {a}, {them} {TP} {b1}. மற்ற {nN} பேரில் {FP} {b2}.","sw.pic_rain":"1000 நாட்களைக் கற்பனை செய்: {nA} {a}, {them} {TP} {b1}. மற்ற {nN} நாட்களில் {FP} {b2}.","sw.pic_spam":"1000 மின்னஞ்சல்களைக் கற்பனை செய்: {nA} {a}, {them} {TP} {b1}. மற்ற {nN} இல் {FP} {b2}.","sw.pic_factory":"1000 பொருட்களைக் கற்பனை செய்: {nA} {a}, {them} {TP} {b1}. மற்ற {nN} இல் {FP} {b2}.","sw.medical_a1":"பேருக்கு அந்த நிலை உள்ளது","sw.medical_aN":"பேருக்கு அந்த நிலை உள்ளது","sw.medical_b1":"பேருக்குச் சோதனை நேர்மறை","sw.medical_bN":"பேருக்குச் சோதனை நேர்மறை","sw.medical_c1":"பேருக்குச் சோதனை நேர்மறை வந்தது","sw.medical_cN":"பேருக்குச் சோதனை நேர்மறை வந்தது","sw.rain_a1":"நாள் மழை நாள்","sw.rain_aN":"நாட்கள் மழை நாட்கள்","sw.rain_b1":"நாள் மழை முன்னறிவிப்பு வருகிறது","sw.rain_bN":"நாட்கள் மழை முன்னறிவிப்பு வருகிறது","sw.rain_c1":"நாள் மழை முன்னறிவிப்பு வந்தது","sw.rain_cN":"நாட்கள் மழை முன்னறிவிப்பு வந்தது","sw.spam_a1":"மின்னஞ்சல் குப்பை","sw.spam_aN":"மின்னஞ்சல்கள் குப்பை","sw.spam_b1":"மின்னஞ்சலில் “வெற்றியாளர்” உள்ளது","sw.spam_bN":"மின்னஞ்சல்களில் “வெற்றியாளர்” உள்ளது","sw.spam_c1":"மின்னஞ்சலில் “வெற்றியாளர்” என்ற சொல் உள்ளது","sw.spam_cN":"மின்னஞ்சல்களில் “வெற்றியாளர்” என்ற சொல் உள்ளது","sw.factory_a1":"பொருள் பழைய இயந்திரம் செய்தது","sw.factory_aN":"பொருட்கள் பழைய இயந்திரம் செய்தவை","sw.factory_b1":"குறைபாடுள்ளது","sw.factory_bN":"குறைபாடுள்ளவை","sw.factory_c1":"பொருளில் குறைபாடு உள்ளது","sw.factory_cN":"பொருட்களில் குறைபாடு உள்ளது","sw.none_medical":"இந்த எண்களுடன் யாருக்கும் சோதனை நேர்மறை வராது, எனவே இந்தக் கேள்விக்குப் பதில் சொல்ல முடியாது.","sw.none_rain":"இந்த எண்களுடன் எந்த நாளுக்கும் மழை முன்னறிவிப்பு வராது, எனவே இந்தக் கேள்விக்குப் பதில் சொல்ல முடியாது.","sw.none_spam":"இந்த எண்களுடன் எந்த மின்னஞ்சலிலும் “வெற்றியாளர்” என்ற சொல் வராது, எனவே இந்தக் கேள்விக்குப் பதில் சொல்ல முடியாது.","sw.none_factory":"இந்த எண்களுடன் எந்தப் பொருளிலும் குறைபாடு தெரியாது, எனவே இந்தக் கேள்விக்குப் பதில் சொல்ல முடியாது.","sw.rare_medical":"1000 இல் ஒருவருக்குக் கூடச் சோதனை நேர்மறை இல்லை: அவ்வளவு அரிது. சரியாகக் கணக்கிட்டால் வாய்ப்பு சுமார் <b>{p}%</b>.","sw.rare_rain":"1000 இல் ஒரு நாளுக்குக் கூட மழை முன்னறிவிப்பு இல்லை: அவ்வளவு அரிது. சரியாகக் கணக்கிட்டால் வாய்ப்பு சுமார் <b>{p}%</b>.","sw.rare_spam":"1000 இல் ஒரு மின்னஞ்சலிலும் “வெற்றியாளர்” என்ற சொல் இல்லை: அவ்வளவு அரிது. சரியாகக் கணக்கிட்டால் வாய்ப்பு சுமார் <b>{p}%</b>.","sw.rare_factory":"1000 இல் ஒரு பொருளிலும் குறைபாடு இல்லை: அவ்வளவு அரிது. சரியாகக் கணக்கிட்டால் வாய்ப்பு சுமார் <b>{p}%</b>.","sw.res":"எனவே {tB} {c}, {of} உண்மையில் {TP} {a}: {TP} ÷ {tB} {eq} <b>{cs}%</b>.","sw.exact_medical":"(சரியான விதி {e}% தருகிறது; படம் முழு மனிதர்களாக முழுமையாக்குகிறது.)","sw.exact_rain":"(சரியான விதி {e}% தருகிறது; படம் முழு நாட்களாக முழுமையாக்குகிறது.)","sw.exact_spam":"(சரியான விதி {e}% தருகிறது; படம் முழு மின்னஞ்சல்களாக முழுமையாக்குகிறது.)","sw.exact_factory":"(சரியான விதி {e}% தருகிறது; படம் முழுப் பொருட்களாக முழுமையாக்குகிறது.)","sw.safe":"திரையிடல் சோதனை நேர்மறை என்பது நோய் உறுதிப்படுத்தல் அல்ல: மருத்துவர் மேலும் சோதனைகள் செய்வார்.","sw.try_medical":"செய்து பார்: அந்த நிலையை இன்னும் பொதுவானதாக்கு. நேர்மறை சோதனைக்குப் பிறகு வாய்ப்பு வேகமாக ஏறுகிறது.","sw.try_rain":"செய்து பார்: மூன்றாவது நகர்த்தியை 0 ஆக வை (தவறான எச்சரிக்கை இல்லை). அப்போது மழை முன்னறிவிப்பு உள்ள ஒவ்வொரு நாளும் உண்மையில் மழை நாள்.","sw.try_spam":"செய்து பார்: மூன்றாவது நகர்த்தியை 0 ஆக வை (தவறான எச்சரிக்கை இல்லை). அப்போது “வெற்றியாளர்” என்ற சொல் உள்ள ஒவ்வொரு மின்னஞ்சலும் உண்மையில் குப்பை.","sw.try_factory":"செய்து பார்: மூன்றாவது நகர்த்தியை 0 ஆக வை (தவறான எச்சரிக்கை இல்லை). அப்போது குறைபாடுள்ள ஒவ்வொரு பொருளும் உண்மையில் பழைய இயந்திரம் செய்தது.","sw.medical_them":"அவர்களில்","sw.medical_those":"அவர்களில்","sw.rain_them":"அவற்றில்","sw.rain_those":"அவற்றில்","sw.spam_them":"அவற்றில்","sw.spam_those":"அவற்றில்","sw.factory_them":"அவற்றில்","sw.factory_those":"அவற்றில்",
  "name":"நிபந்தனை நிகழ்தகவும் பேய்ஸ் தேற்றமும்",
  "fsub":"P(A | B) என்றால்: B நடந்துவிட்டது எனத் தெரிந்தால் A-இன் நிகழ்தகவு",
  "idea":"B நடந்தது எனத் தெரிவது நிகழ்தகவை மாற்றுகிறது. B நடந்த நிகழ்வுகளை மட்டும் எண்ணி, அவற்றில் எத்தனை A எனப் பாருங்கள்.",
  "p.pa":"P(A): A எவ்வளவு பொதுவானது","p.pba":"P(B | A): A உண்மையானால் B","p.pbn":"P(B | A′): A பொய்யானால் B",
  "ex.medical":"🩺 பரிசோதனைச் சோதனை","ex.rain":"🌧️ மழை முன்னறிவிப்பு","ex.spam":"📧 குப்பை மின்னஞ்சல் வடிகட்டி","ex.factory":"🏭 தொழிற்சாலையில் குறைபாடுள்ள பொருள்கள்",
  "medical.A":"நிலை உள்ளது","medical.B":"சோதனை நேர்மறை","rain.A":"மழை பெய்கிறது","rain.B":"முன்னறிவிப்பு மழை என்கிறது",
  "spam.A":"மின்னஞ்சல் குப்பை","spam.B":"அதில் “வெற்றியாளர்” என்ற சொல் உள்ளது","factory.A":"பழைய இயந்திரம் செய்தது","factory.B":"பொருள் குறைபாடுள்ளது",
  "v.A":"A என்பது","v.B":"B என்பது","v.pb":"மொத்தத்தில் B","v.post":"B எனில் A","v.never":"B ஒருபோதும் நடக்காது","v.count":"1000-இல்",
  "t1":"1000 நிகழ்வுகளில்: {nA} A, அவற்றில் {TP} B-ஐக் காட்டுகின்றன. A அல்லாத {nN}-இலும் {FP} B-ஐக் காட்டுகின்றன.",
  "t2":"எனவே B காட்டிய மொத்தம் {tB}-இல் {TP} மட்டுமே உண்மையில் A: P(A | B) = {TP} ÷ {tB} ≈ {post}.",
  "t2z":"இந்த எண்களுடன் B ஒருபோதும் நடக்காது, எனவே P(A | B) கணக்கிட முடியாது.",
  "t3.medical":"கேளுங்கள்: P(A | B) ({post}) ஏன் P(B | A) ({pba})-இலிருந்து இவ்வளவு வேறுபடுகிறது? அடிப்படை விகிதம் {pa} முக்கியம்: நிலை இல்லாத பலரிடமிருந்து வரும் தவறான எச்சரிக்கைகள் கூடுகின்றன.",
  "t3.rain":"சாதாரண நாளின் மழை வாய்ப்பு {pa}-ஐ விட P(மழை | முன்னறிவிப்பு மழை) மிக அதிகமாக இருந்தால்தான் முன்னறிவிப்பு பயனுள்ளது. இங்கு அது {post}.",
  "t3.spam":"வடிகட்டிகள் இப்படிப் பல தடயங்களை ஒவ்வொரு சொல்லாக இணைக்கின்றன: இந்த ஒரு சொல்லே வாய்ப்பை {pa}-இலிருந்து {post} ஆக மாற்றுகிறது.",
  "t3.factory":"கேளுங்கள்: ஒரு குறைபாடுள்ள பொருள் கிடைத்தது. முதலில் எந்த இயந்திரத்தைச் சோதிக்க வேண்டும்? {post} (பழையது) ஐ {rest} (புதியது) உடன் ஒப்பிடுக.",
  "t4":"பேய்ஸ் தேற்றம் “காரணம் தெரிந்தால் தடயம் எவ்வளவு வாய்ப்பு” என்பதை “தடயம் தெரிந்தால் காரணம் எவ்வளவு வாய்ப்பு” என மாற்றுகிறது.",
  "q1":"பலகையில்: A = {A}, B = {B}. P(A) = {pa}, P(B | A) = {pba}, P(B | A′) = {pbn}. P(A | B) காண்க.",
  "a1z":"B ஒருபோதும் நடக்காது (P(B) = 0), எனவே P(A | B) வரையறுக்கப்படவில்லை",
  "q2":"{t} மாணவர்கள் உள்ள வகுப்பில் {a} பேருக்குக் கணிதம் பிடிக்கும், அவர்களில் {b} பேருக்கு இசையும் பிடிக்கும். கணிதம் பிடித்த ஒருவர் சமவாய்ப்பில் தேர்ந்தெடுக்கப்படுகிறார். P(இசை | கணிதம்) காண்க.",
  "s2a":"“கணிதம் பிடிக்கும்” எனத் தெரியும், எனவே இப்போது அந்த {a} பேர் மட்டுமே கணக்கில்",
  "q3":"ஒரு பையில் {r} சிவப்பு, {g} பச்சைப் பந்துகள் உள்ளன. திரும்ப வைக்காமல் ஒன்றன்பின் ஒன்றாக இரண்டு எடுக்கப்படுகின்றன. முதலாவது சிவப்பு. P(இரண்டாவது சிவப்பு) காண்க.",
  "s3a":"ஒரு சிவப்புப் பந்து எடுத்த பின்: {n1} பந்துகளில் {r1} சிவப்பு மீதம்",
  "q4":"இயந்திரம் X {px} % திருகாணிகளையும், இயந்திரம் Y மீதியையும் செய்கின்றன. X-இன் {dx} %, Y-இன் {dy} % திருகாணிகள் குறைபாடுள்ளவை. ஒரு குறைபாடுள்ள திருகாணி (F) கிடைத்தது. P(அது X-இலிருந்து) காண்க."
 },
 kn:{
   "sw.intro_medical":"ಒಂದು ಪರೀಕ್ಷೆ (ತಪಾಸಣೆ) ಜನರಲ್ಲಿ ಒಂದು ಆರೋಗ್ಯ ಸ್ಥಿತಿಯನ್ನು ಹುಡುಕುತ್ತದೆ. {pa} ಜನರಿಗೆ ಆ ಸ್ಥಿತಿ ಇದೆ (% ಎಂದರೆ \"100 ರಲ್ಲಿ\"). ಅದು ಇರುವವರಲ್ಲಿ {pb} ಜನರಿಗೆ ಪರೀಕ್ಷೆ ಧನಾತ್ಮಕ, ಇಲ್ಲದವರಲ್ಲಿ {pn} ಜನರಿಗೂ ತಪ್ಪಾಗಿ ಧನಾತ್ಮಕ.","sw.intro_rain":"{pa} ದಿನಗಳಲ್ಲಿ ಮಳೆ ಬರುತ್ತದೆ (% ಎಂದರೆ \"100 ರಲ್ಲಿ\"). ಮಳೆಯ ದಿನಗಳಲ್ಲಿ {pb} ದಿನಗಳಿಗೆ ಮುನ್ಸೂಚನೆ ಮಳೆ ಎನ್ನುತ್ತದೆ, ಆದರೆ ಒಣ ದಿನಗಳಲ್ಲಿ {pn} ದಿನಗಳಿಗೂ.","sw.intro_spam":"{pa} ಇಮೇಲ್‌ಗಳು ಅನಗತ್ಯ (% ಎಂದರೆ \"100 ರಲ್ಲಿ\"). “ವಿಜೇತ” ಎಂಬ ಪದ ಅನಗತ್ಯ ಇಮೇಲ್‌ಗಳಲ್ಲಿ {pb} ರಲ್ಲಿ, ಸಾಮಾನ್ಯವುಗಳಲ್ಲಿ {pn} ರಲ್ಲಿ ಇರುತ್ತದೆ.","sw.intro_factory":"ಒಂದು ಕಾರ್ಖಾನೆಯ ವಸ್ತುಗಳಲ್ಲಿ {pa} ಹಳೆಯ ಯಂತ್ರ ಮಾಡುತ್ತದೆ (% ಎಂದರೆ \"100 ರಲ್ಲಿ\"). ಅದರ ವಸ್ತುಗಳಲ್ಲಿ {pb} ದೋಷಯುಕ್ತ, ಆದರೆ ಹೊಸ ಯಂತ್ರದ ವಸ್ತುಗಳಲ್ಲಿ {pn} ಮಾತ್ರ.","sw.only_medical":"ಸುಳಿವು ಕಂಡಿದೆ ಎಂದು ತಿಳಿದಾಗ, ಆ ಸುಳಿವು ಇರುವ ಪ್ರಕರಣಗಳನ್ನು <b>ಮಾತ್ರ</b> ಎಣಿಸು. ನಂತರ ಕೇಳು: ಅವರಲ್ಲಿ ನಿಜವಾಗಿ ಎಷ್ಟು ಜನರಿಗೆ ಆ ಸ್ಥಿತಿ ಇದೆ?","sw.only_rain":"ಸುಳಿವು ಕಂಡಿದೆ ಎಂದು ತಿಳಿದಾಗ, ಆ ಸುಳಿವು ಇರುವ ಪ್ರಕರಣಗಳನ್ನು <b>ಮಾತ್ರ</b> ಎಣಿಸು. ನಂತರ ಕೇಳು: ಅವುಗಳಲ್ಲಿ ನಿಜವಾಗಿ ಎಷ್ಟು ದಿನ ಮಳೆ ಬಂತು?","sw.only_spam":"ಸುಳಿವು ಕಂಡಿದೆ ಎಂದು ತಿಳಿದಾಗ, ಆ ಸುಳಿವು ಇರುವ ಪ್ರಕರಣಗಳನ್ನು <b>ಮಾತ್ರ</b> ಎಣಿಸು. ನಂತರ ಕೇಳು: ಅವುಗಳಲ್ಲಿ ನಿಜವಾಗಿ ಎಷ್ಟು ಅನಗತ್ಯ?","sw.only_factory":"ಸುಳಿವು ಕಂಡಿದೆ ಎಂದು ತಿಳಿದಾಗ, ಆ ಸುಳಿವು ಇರುವ ಪ್ರಕರಣಗಳನ್ನು <b>ಮಾತ್ರ</b> ಎಣಿಸು. ನಂತರ ಕೇಳು: ಅವುಗಳಲ್ಲಿ ನಿಜವಾಗಿ ಎಷ್ಟು ಹಳೆಯ ಯಂತ್ರ ಮಾಡಿದ್ದು?","sw.pic_medical":"1000 ಜನರನ್ನು ಊಹಿಸು: {nA} {a}, {them} {TP} {b1}. ಉಳಿದ {nN} ಜನರಲ್ಲಿ {FP} {b2}.","sw.pic_rain":"1000 ದಿನಗಳನ್ನು ಊಹಿಸು: {nA} {a}, {them} {TP} {b1}. ಉಳಿದ {nN} ದಿನಗಳಲ್ಲಿ {FP} {b2}.","sw.pic_spam":"1000 ಇಮೇಲ್‌ಗಳನ್ನು ಊಹಿಸು: {nA} {a}, {them} {TP} {b1}. ಉಳಿದ {nN} ರಲ್ಲಿ {FP} {b2}.","sw.pic_factory":"1000 ವಸ್ತುಗಳನ್ನು ಊಹಿಸು: {nA} {a}, {them} {TP} {b1}. ಉಳಿದ {nN} ರಲ್ಲಿ {FP} {b2}.","sw.medical_a1":"ವ್ಯಕ್ತಿಗೆ ಆ ಸ್ಥಿತಿ ಇದೆ","sw.medical_aN":"ಜನರಿಗೆ ಆ ಸ್ಥಿತಿ ಇದೆ","sw.medical_b1":"ವ್ಯಕ್ತಿಗೆ ಪರೀಕ್ಷೆ ಧನಾತ್ಮಕ","sw.medical_bN":"ಜನರಿಗೆ ಪರೀಕ್ಷೆ ಧನಾತ್ಮಕ","sw.medical_c1":"ವ್ಯಕ್ತಿಗೆ ಪರೀಕ್ಷೆ ಧನಾತ್ಮಕ ಬಂತು","sw.medical_cN":"ಜನರಿಗೆ ಪರೀಕ್ಷೆ ಧನಾತ್ಮಕ ಬಂತು","sw.rain_a1":"ದಿನ ಮಳೆಯ ದಿನ","sw.rain_aN":"ದಿನಗಳು ಮಳೆಯ ದಿನಗಳು","sw.rain_b1":"ದಿನ ಮಳೆ ಮುನ್ಸೂಚನೆ ಬರುತ್ತದೆ","sw.rain_bN":"ದಿನಗಳು ಮಳೆ ಮುನ್ಸೂಚನೆ ಬರುತ್ತದೆ","sw.rain_c1":"ದಿನ ಮಳೆ ಮುನ್ಸೂಚನೆ ಬಂತು","sw.rain_cN":"ದಿನಗಳು ಮಳೆ ಮುನ್ಸೂಚನೆ ಬಂತು","sw.spam_a1":"ಇಮೇಲ್ ಅನಗತ್ಯ","sw.spam_aN":"ಇಮೇಲ್‌ಗಳು ಅನಗತ್ಯ","sw.spam_b1":"ಇಮೇಲ್‌ನಲ್ಲಿ “ವಿಜೇತ” ಇದೆ","sw.spam_bN":"ಇಮೇಲ್‌ಗಳಲ್ಲಿ “ವಿಜೇತ” ಇದೆ","sw.spam_c1":"ಇಮೇಲ್‌ನಲ್ಲಿ “ವಿಜೇತ” ಎಂಬ ಪದವಿದೆ","sw.spam_cN":"ಇಮೇಲ್‌ಗಳಲ್ಲಿ “ವಿಜೇತ” ಎಂಬ ಪದವಿದೆ","sw.factory_a1":"ವಸ್ತು ಹಳೆಯ ಯಂತ್ರ ಮಾಡಿದ್ದು","sw.factory_aN":"ವಸ್ತುಗಳು ಹಳೆಯ ಯಂತ್ರ ಮಾಡಿದವು","sw.factory_b1":"ದೋಷಯುಕ್ತ","sw.factory_bN":"ದೋಷಯುಕ್ತ","sw.factory_c1":"ವಸ್ತುವಿನಲ್ಲಿ ದೋಷವಿದೆ","sw.factory_cN":"ವಸ್ತುಗಳಲ್ಲಿ ದೋಷವಿದೆ","sw.none_medical":"ಈ ಸಂಖ್ಯೆಗಳಲ್ಲಿ ಯಾರಿಗೂ ಎಂದೂ ಪರೀಕ್ಷೆ ಧನಾತ್ಮಕ ಬರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಈ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರ ಹೇಳಲಾಗದು.","sw.none_rain":"ಈ ಸಂಖ್ಯೆಗಳಲ್ಲಿ ಯಾವ ದಿನಕ್ಕೂ ಮಳೆ ಮುನ್ಸೂಚನೆ ಬರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಈ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರ ಹೇಳಲಾಗದು.","sw.none_spam":"ಈ ಸಂಖ್ಯೆಗಳಲ್ಲಿ ಯಾವ ಇಮೇಲ್‌ನಲ್ಲೂ “ವಿಜೇತ” ಎಂಬ ಪದ ಬರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಈ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರ ಹೇಳಲಾಗದು.","sw.none_factory":"ಈ ಸಂಖ್ಯೆಗಳಲ್ಲಿ ಯಾವ ವಸ್ತುವಿನಲ್ಲೂ ದೋಷ ಕಾಣುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಈ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರ ಹೇಳಲಾಗದು.","sw.rare_medical":"1000 ರಲ್ಲಿ ಒಬ್ಬರಿಗೂ ಪರೀಕ್ಷೆ ಧನಾತ್ಮಕ ಇಲ್ಲ: ಅಷ್ಟು ಅಪರೂಪ. ನಿಖರವಾಗಿ ಲೆಕ್ಕ ಹಾಕಿದರೆ ಸಾಧ್ಯತೆ ಸುಮಾರು <b>{p}%</b>.","sw.rare_rain":"1000 ರಲ್ಲಿ ಒಂದು ದಿನಕ್ಕೂ ಮಳೆ ಮುನ್ಸೂಚನೆ ಇಲ್ಲ: ಅಷ್ಟು ಅಪರೂಪ. ನಿಖರವಾಗಿ ಲೆಕ್ಕ ಹಾಕಿದರೆ ಸಾಧ್ಯತೆ ಸುಮಾರು <b>{p}%</b>.","sw.rare_spam":"1000 ರಲ್ಲಿ ಒಂದು ಇಮೇಲ್‌ನಲ್ಲೂ “ವಿಜೇತ” ಎಂಬ ಪದ ಇಲ್ಲ: ಅಷ್ಟು ಅಪರೂಪ. ನಿಖರವಾಗಿ ಲೆಕ್ಕ ಹಾಕಿದರೆ ಸಾಧ್ಯತೆ ಸುಮಾರು <b>{p}%</b>.","sw.rare_factory":"1000 ರಲ್ಲಿ ಒಂದು ವಸ್ತುವಿನಲ್ಲೂ ದೋಷ ಇಲ್ಲ: ಅಷ್ಟು ಅಪರೂಪ. ನಿಖರವಾಗಿ ಲೆಕ್ಕ ಹಾಕಿದರೆ ಸಾಧ್ಯತೆ ಸುಮಾರು <b>{p}%</b>.","sw.res":"ಆದ್ದರಿಂದ {tB} {c}, {of} ನಿಜವಾಗಿ {TP} {a}: {TP} ÷ {tB} {eq} <b>{cs}%</b>.","sw.exact_medical":"(ನಿಖರ ನಿಯಮ {e}% ಕೊಡುತ್ತದೆ; ಚಿತ್ರ ಪೂರ್ಣ ಜನರಿಗೆ ಸರಿಹೊಂದಿಸುತ್ತದೆ.)","sw.exact_rain":"(ನಿಖರ ನಿಯಮ {e}% ಕೊಡುತ್ತದೆ; ಚಿತ್ರ ಪೂರ್ಣ ದಿನಗಳಿಗೆ ಸರಿಹೊಂದಿಸುತ್ತದೆ.)","sw.exact_spam":"(ನಿಖರ ನಿಯಮ {e}% ಕೊಡುತ್ತದೆ; ಚಿತ್ರ ಪೂರ್ಣ ಇಮೇಲ್‌ಗಳಿಗೆ ಸರಿಹೊಂದಿಸುತ್ತದೆ.)","sw.exact_factory":"(ನಿಖರ ನಿಯಮ {e}% ಕೊಡುತ್ತದೆ; ಚಿತ್ರ ಪೂರ್ಣ ವಸ್ತುಗಳಿಗೆ ಸರಿಹೊಂದಿಸುತ್ತದೆ.)","sw.safe":"ತಪಾಸಣಾ ಪರೀಕ್ಷೆ ಧನಾತ್ಮಕ ಬಂದರೆ ಅದು ರೋಗನಿರ್ಣಯವಲ್ಲ: ವೈದ್ಯರು ಇನ್ನಷ್ಟು ಪರೀಕ್ಷೆಗಳನ್ನು ಮಾಡುತ್ತಾರೆ.","sw.try_medical":"ಮಾಡಿ ನೋಡು: ಆ ಸ್ಥಿತಿಯನ್ನು ಇನ್ನಷ್ಟು ಸಾಮಾನ್ಯವಾಗಿಸು. ಧನಾತ್ಮಕ ಪರೀಕ್ಷೆಯ ನಂತರದ ಸಾಧ್ಯತೆ ವೇಗವಾಗಿ ಏರುತ್ತದೆ.","sw.try_rain":"ಮಾಡಿ ನೋಡು: ಮೂರನೇ ಸ್ಲೈಡರ್ ಅನ್ನು 0 ಗೆ ಇಡು (ಸುಳ್ಳು ಎಚ್ಚರಿಕೆಗಳಿಲ್ಲ). ಆಗ ಮಳೆ ಮುನ್ಸೂಚನೆ ಇರುವ ಪ್ರತಿ ದಿನವೂ ನಿಜವಾಗಿ ಮಳೆಯ ದಿನ.","sw.try_spam":"ಮಾಡಿ ನೋಡು: ಮೂರನೇ ಸ್ಲೈಡರ್ ಅನ್ನು 0 ಗೆ ಇಡು (ಸುಳ್ಳು ಎಚ್ಚರಿಕೆಗಳಿಲ್ಲ). ಆಗ “ವಿಜೇತ” ಎಂಬ ಪದವಿರುವ ಪ್ರತಿ ಇಮೇಲ್ ನಿಜವಾಗಿ ಅನಗತ್ಯ.","sw.try_factory":"ಮಾಡಿ ನೋಡು: ಮೂರನೇ ಸ್ಲೈಡರ್ ಅನ್ನು 0 ಗೆ ಇಡು (ಸುಳ್ಳು ಎಚ್ಚರಿಕೆಗಳಿಲ್ಲ). ಆಗ ದೋಷವಿರುವ ಪ್ರತಿ ವಸ್ತುವೂ ನಿಜವಾಗಿ ಹಳೆಯ ಯಂತ್ರ ಮಾಡಿದ್ದು.","sw.medical_them":"ಅವರಲ್ಲಿ","sw.medical_those":"ಅವರಲ್ಲಿ","sw.rain_them":"ಅವುಗಳಲ್ಲಿ","sw.rain_those":"ಅವುಗಳಲ್ಲಿ","sw.spam_them":"ಅವುಗಳಲ್ಲಿ","sw.spam_those":"ಅವುಗಳಲ್ಲಿ","sw.factory_them":"ಅವುಗಳಲ್ಲಿ","sw.factory_those":"ಅವುಗಳಲ್ಲಿ",
  "name":"ಷರತ್ತುಬದ್ಧ ಸಂಭವನೀಯತೆ ಮತ್ತು ಬೇಯ್ಸ್ ಪ್ರಮೇಯ",
  "fsub":"P(A | B) ಎಂದರೆ: B ಆಗಿದೆ ಎಂದು ತಿಳಿದಾಗ A ಯ ಸಂಭವನೀಯತೆ",
  "idea":"B ಆಗಿದೆ ಎಂದು ತಿಳಿಯುವುದು ಸಂಭವನೀಯತೆಯನ್ನು ಬದಲಿಸುತ್ತದೆ. B ಆದ ಸಂದರ್ಭಗಳನ್ನಷ್ಟೇ ಎಣಿಸಿ, ಅವುಗಳಲ್ಲಿ ಎಷ್ಟು A ಎಂದು ನೋಡಿ.",
  "p.pa":"P(A): A ಎಷ್ಟು ಸಾಮಾನ್ಯ","p.pba":"P(B | A): A ನಿಜವಾದರೆ B","p.pbn":"P(B | A′): A ಸುಳ್ಳಾದರೆ B",
  "ex.medical":"🩺 ತಪಾಸಣಾ ಪರೀಕ್ಷೆ","ex.rain":"🌧️ ಮಳೆ ಮುನ್ಸೂಚನೆ","ex.spam":"📧 ಅನಗತ್ಯ ಇಮೇಲ್ ಸೋಸುಕ","ex.factory":"🏭 ಕಾರ್ಖಾನೆಯಲ್ಲಿ ದೋಷಯುಕ್ತ ವಸ್ತುಗಳು",
  "medical.A":"ಸ್ಥಿತಿ ಇದೆ","medical.B":"ಪರೀಕ್ಷೆ ಧನಾತ್ಮಕ","rain.A":"ಮಳೆ ಬರುತ್ತದೆ","rain.B":"ಮುನ್ಸೂಚನೆ ಮಳೆ ಎನ್ನುತ್ತದೆ",
  "spam.A":"ಇಮೇಲ್ ಅನಗತ್ಯ","spam.B":"ಅದರಲ್ಲಿ “ವಿಜೇತ” ಎಂಬ ಪದವಿದೆ","factory.A":"ಹಳೆಯ ಯಂತ್ರ ಮಾಡಿದ್ದು","factory.B":"ವಸ್ತು ದೋಷಯುಕ್ತ",
  "v.A":"A ಎಂದರೆ","v.B":"B ಎಂದರೆ","v.pb":"ಒಟ್ಟಾರೆ B","v.post":"B ಆದಾಗ A","v.never":"B ಎಂದಿಗೂ ಆಗದು","v.count":"1000 ರಲ್ಲಿ",
  "t1":"1000 ಸಂದರ್ಭಗಳಲ್ಲಿ: {nA} A, ಅವುಗಳಲ್ಲಿ {TP} B ತೋರಿಸುತ್ತವೆ. A ಅಲ್ಲದ {nN} ರಲ್ಲೂ {FP} B ತೋರಿಸುತ್ತವೆ.",
  "t2":"ಆದ್ದರಿಂದ B ತೋರಿಸಿದ ಒಟ್ಟು {tB} ರಲ್ಲಿ {TP} ಮಾತ್ರ ನಿಜವಾಗಿ A: P(A | B) = {TP} ÷ {tB} ≈ {post}.",
  "t2z":"ಈ ಸಂಖ್ಯೆಗಳಿಂದ B ಎಂದಿಗೂ ಆಗದು, ಆದ್ದರಿಂದ P(A | B) ಲೆಕ್ಕಿಸಲಾಗದು.",
  "t3.medical":"ಕೇಳಿ: P(A | B) ({post}) ಮತ್ತು P(B | A) ({pba}) ಏಕೆ ಇಷ್ಟು ಬೇರೆ? ಮೂಲ ದರ {pa} ಮುಖ್ಯ: ಸ್ಥಿತಿ ಇಲ್ಲದ ಅನೇಕರಿಂದ ಬರುವ ತಪ್ಪು ಎಚ್ಚರಿಕೆಗಳು ಸೇರುತ್ತವೆ.",
  "t3.rain":"ಸಾಮಾನ್ಯ ದಿನದ ಮಳೆ ಸಂಭವನೀಯತೆ {pa} ಗಿಂತ P(ಮಳೆ | ಮುನ್ಸೂಚನೆ ಮಳೆ) ತುಂಬಾ ಹೆಚ್ಚಿದ್ದರೆ ಮಾತ್ರ ಮುನ್ಸೂಚನೆ ಉಪಯುಕ್ತ. ಇಲ್ಲಿ ಅದು {post}.",
  "t3.spam":"ಸೋಸುಕಗಳು ಇಂತಹ ಅನೇಕ ಸುಳಿವುಗಳನ್ನು ಒಂದೊಂದೇ ಪದವಾಗಿ ಸೇರಿಸುತ್ತವೆ: ಈ ಒಂದು ಪದವೇ ಸಂಭವನೀಯತೆಯನ್ನು {pa} ಯಿಂದ {post} ಗೆ ಬದಲಿಸುತ್ತದೆ.",
  "t3.factory":"ಕೇಳಿ: ಒಂದು ದೋಷಯುಕ್ತ ವಸ್ತು ಸಿಕ್ಕಿತು. ಮೊದಲು ಯಾವ ಯಂತ್ರವನ್ನು ಪರಿಶೀಲಿಸಬೇಕು? {post} (ಹಳೆಯದು) ಅನ್ನು {rest} (ಹೊಸದು) ಜೊತೆ ಹೋಲಿಸಿ.",
  "t4":"ಬೇಯ್ಸ್ ಪ್ರಮೇಯ “ಕಾರಣ ತಿಳಿದಾಗ ಸುಳಿವು ಎಷ್ಟು ಸಂಭವ” ಎಂಬುದನ್ನು “ಸುಳಿವು ತಿಳಿದಾಗ ಕಾರಣ ಎಷ್ಟು ಸಂಭವ” ಎಂದಾಗಿ ಬದಲಿಸುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: A = {A}, B = {B}. P(A) = {pa}, P(B | A) = {pba}, P(B | A′) = {pbn}. P(A | B) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1z":"B ಎಂದಿಗೂ ಆಗದು (P(B) = 0), ಆದ್ದರಿಂದ P(A | B) ವ್ಯಾಖ್ಯಾನವಾಗಿಲ್ಲ",
  "q2":"{t} ವಿದ್ಯಾರ್ಥಿಗಳ ತರಗತಿಯಲ್ಲಿ {a} ಜನರಿಗೆ ಗಣಿತ ಇಷ್ಟ, ಅವರಲ್ಲಿ {b} ಜನರಿಗೆ ಸಂಗೀತವೂ ಇಷ್ಟ. ಗಣಿತ ಇಷ್ಟಪಡುವ ಒಬ್ಬರನ್ನು ಯಾದೃಚ್ಛಿಕವಾಗಿ ಆರಿಸಲಾಗಿದೆ. P(ಸಂಗೀತ | ಗಣಿತ) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s2a":"“ಗಣಿತ ಇಷ್ಟ” ಎಂದು ತಿಳಿದಿದೆ, ಆದ್ದರಿಂದ ಈಗ ಆ {a} ಜನರನ್ನಷ್ಟೇ ಎಣಿಸುತ್ತೇವೆ",
  "q3":"ಒಂದು ಚೀಲದಲ್ಲಿ {r} ಕೆಂಪು ಮತ್ತು {g} ಹಸಿರು ಚೆಂಡುಗಳಿವೆ. ಹಿಂತಿರುಗಿಸದೆ ಒಂದರ ನಂತರ ಒಂದು ಎರಡನ್ನು ತೆಗೆಯಲಾಯಿತು. ಮೊದಲನೆಯದು ಕೆಂಪು. P(ಎರಡನೆಯದು ಕೆಂಪು) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3a":"ಒಂದು ಕೆಂಪು ಚೆಂಡು ತೆಗೆದ ನಂತರ: {n1} ಚೆಂಡುಗಳಲ್ಲಿ {r1} ಕೆಂಪು ಉಳಿದಿವೆ",
  "q4":"ಯಂತ್ರ X {px} % ಬೋಲ್ಟ್‌ಗಳನ್ನು, ಯಂತ್ರ Y ಉಳಿದವನ್ನು ಮಾಡುತ್ತವೆ. X ನ {dx} % ಮತ್ತು Y ನ {dy} % ಬೋಲ್ಟ್‌ಗಳು ದೋಷಯುಕ್ತ. ಒಂದು ದೋಷಯುಕ್ತ ಬೋಲ್ಟ್ (F) ಸಿಕ್ಕಿತು. P(ಅದು X ನದು) ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
kw:{
  en:{law:["bayes","conditional probability","given that","false positive","false alarm"],
    ex:{medical:["screening","test","condition","positive"],rain:["rain","forecast","dry days"],spam:["spam","email","filter"],factory:["factory","machine","faulty","defective"]},
    param:{pa:["prior"]},
    bw:["bayes","conditional probability","given that","false positive","false alarm","spam filter","spam"],fpw:["false positive","false alarm","of dry","of normal","does","otherwise","new machine","from the new","healthy"],pct:["percent","per cent"]},
  es:{law:["bayes","probabilidad condicional","falso positivo"],
    ex:{medical:["detección","prueba","condición","positivo"],rain:["lluvia","pronóstico","días secos"],spam:["correo basura","spam","filtro"],factory:["fábrica","máquina","defectuos"]},
    param:{pa:["previa"]},
    bw:["bayes","probabilidad condicional","falso positivo","correo basura"],fpw:["falso positivo","correo normal","días secos","máquina nueva"],pct:["por ciento"]},
  hi:{law:["बेज़","बेयस","सप्रतिबंध प्रायिकता","गलत धनात्मक"],
    ex:{medical:["जाँच","परीक्षण","स्थिति"],rain:["बारिश","पूर्वानुमान","सूखे"],spam:["ईमेल","अवांछित"],factory:["कारखान","मशीन","खराब"]},
    param:{pa:["आधार दर"]},
    bw:["बेज़","बेयस","सप्रतिबंध प्रायिकता","गलत धनात्मक"],fpw:["गलत धनात्मक","सूखे","सामान्य","नई मशीन"],pct:["प्रतिशत"]},
  te:{law:["బేయెస్","నియత సంభావ్యత","తప్పుడు పాజిటివ్"],
    ex:{medical:["స్క్రీనింగ్","పరీక్ష","పరిస్థితి"],rain:["వర్ష","సూచన"],spam:["ఈమెయిల్","అనవసర"],factory:["కర్మాగార","యంత్ర","లోపభూయిష్ట"]},
    param:{pa:["ఆధార రేటు"]},
    bw:["బేయెస్","నియత సంభావ్యత","తప్పుడు పాజిటివ్"],fpw:["తప్పుడు పాజిటివ్","పొడి","సాధారణ","కొత్త యంత్ర"],pct:["శాతం"]},
  ta:{law:["பேய்ஸ்","நிபந்தனை நிகழ்தகவு","தவறான நேர்மறை"],
    ex:{medical:["பரிசோதனை","சோதனை","நிலை"],rain:["மழை","முன்னறிவிப்பு"],spam:["மின்னஞ்சல்","குப்பை"],factory:["தொழிற்சாலை","இயந்திர","குறைபாடு"]},
    param:{pa:["அடிப்படை விகிதம்"]},
    bw:["பேய்ஸ்","நிபந்தனை நிகழ்தகவு","தவறான நேர்மறை"],fpw:["தவறான நேர்மறை","வறண்ட","சாதாரண","புதிய இயந்திர"],pct:["சதவீத"]},
  kn:{law:["ಬೇಯ್ಸ್","ಷರತ್ತುಬದ್ಧ ಸಂಭವನೀಯತೆ","ತಪ್ಪು ಧನಾತ್ಮಕ"],
    ex:{medical:["ತಪಾಸಣೆ","ಪರೀಕ್ಷೆ","ಸ್ಥಿತಿ"],rain:["ಮಳೆ","ಮುನ್ಸೂಚನೆ"],spam:["ಇಮೇಲ್","ಅನಗತ್ಯ"],factory:["ಕಾರ್ಖಾನೆ","ಯಂತ್ರ","ದೋಷಯುಕ್ತ"]},
    param:{pa:["ಮೂಲ ದರ"]},
    bw:["ಬೇಯ್ಸ್","ಷರತ್ತುಬದ್ಧ ಸಂಭವನೀಯತೆ","ತಪ್ಪು ಧನಾತ್ಮಕ"],fpw:["ತಪ್ಪು ಧನಾತ್ಮಕ","ಒಣ","ಸಾಮಾನ್ಯ","ಹೊಸ ಯಂತ್ರ"],pct:["ಶೇಕಡ","ಶೇ"]}
}
});
})(window.TB);
