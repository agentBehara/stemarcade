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
simple(p,r,ex){ const out=[], P=v=>fmt(v)+'%', pa=P(+p.pa), pb=P(+p.pba), pn=P(+p.pbn), id=ex.id;
  // [plural noun, singular noun, are-A (plural), is-A (singular), the clue, show-clue (plural), shows-clue (singular)]
  const N={medical:['people','person','have the condition','has the condition','a positive test','test positive','tests positive'],
    rain:['days','day','are rainy','is rainy','a rain forecast','get a rain forecast','gets a rain forecast'],
    spam:['emails','email','are spam','is spam','the word "winner"','contain "winner"','contains "winner"'],
    factory:['items','item','come from the old machine','comes from the old machine','a fault','are faulty','is faulty']}[id]||['cases','case','are A','is A','the clue B','show B','shows B'];
  const A=n=>n===1?N[3]:N[1+1], B=n=>n===1?N[6]:N[5], nn=n=>n===1?N[1]:N[0];
  out.push({medical:`A screening test checks people for a health condition. ${pa} of people have it (% means "out of 100"). The test is positive for ${pb} of people who have it, and by mistake for ${pn} of people who do not.`,
    rain:`It rains on ${pa} of days (% means "out of 100"). The forecast says rain on ${pb} of rainy days, but also on ${pn} of dry days.`,
    spam:`${pa} of emails are spam (% means "out of 100"). The word "winner" is in ${pb} of spam emails and in ${pn} of normal ones.`,
    factory:`An old machine makes ${pa} of a factory's items (% means "out of 100"). ${pb} of its items are faulty, but only ${pn} of the new machine's items.`}[id]);
  out.push(`When you know the clue happened, count <b>only</b> the cases with that clue. Then ask: how many of those really ${N[2]}?`);
  out.push(`Picture 1000 ${N[0]}: ${r.nA} ${A(r.nA)}, and ${r.TP} of ${r.nA===1?'them':'those'} ${B(r.TP)}. Of the other ${r.nN}, ${r.FP} ${B(r.FP)} too.`);
  if(!r.ok) out.push(`With these numbers no ${N[1]} ever shows ${N[4]}, so the question cannot be answered.`);
  else if(r.tB===0) out.push(`Out of 1000, not one shows ${N[4]}: it is that rare. Worked out exactly, the chance is about <b>${fmt(r.post*100,1)}%</b>.`);
  else { const c=r.TP/r.tB*100, cs=fmt(c,1), ex2=Math.abs(c*10-Math.round(c*10))<1e-9, diff=Math.abs(+fmt(r.post*100,1).replace(/,/g,'')-+cs.replace(/,/g,''))>0.05;
    out.push(`So ${r.tB} ${nn(r.tB)} ${r.tB===1?'shows':'show'} ${N[4]}, and ${r.TP} of them really ${A(r.TP)}: ${r.TP} ÷ ${r.tB} ${ex2?'=':'≈'} <b>${cs}%</b>.${diff?` (The exact rule gives ${fmt(r.post*100,1)}%; the picture rounds to whole ${N[0]}.)`:''}${id==='medical'?' A positive screening test is not a diagnosis: a doctor does more tests.':''}`); }
  out.push(id==='medical'?'Try it: make the condition more common. The chance after a positive test climbs fast.':`Try it: set the third slider to 0 (no false alarms). Then every ${N[1]} with ${N[4]} really ${N[3]}.`);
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
