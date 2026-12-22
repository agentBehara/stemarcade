// Probability Simulations: Experimental vs Theoretical — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk
// points, problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='simulation', tx=TB.tr(ID);
const V=['▦','📈','🔢'];        // trials, convergence graph, random-digit design
const Q=['k/k','≥1','=1'];      // a trial counts when: every event succeeds, at least one does, exactly one does
const vi=v=>Math.max(0,V.indexOf(v)), qi=v=>Math.max(0,Q.indexOf(v));
const fr=x=>x-Math.floor(x), hu=(i,k)=>fr(Math.sin(i*12.9898+k*78.233+1.7)*43758.5453);
const dig=(i,j)=>Math.floor(hu(i*17+j*5+3,4)*100);   // the random two-digit number for event j of trial i (00–99)
const pc=v=>isFinite(v)?fmt(v*100,1)+' %':'—';
const d2=v=>(v<10?'0':'')+v;
TB.topic({
id:ID, subj:'math', ord:4.5, short:"P ≈ x ÷ n",
hint:[],
route:[{re:'simulat|monte carlo|random digits|random number table|experimental (vs|and|or) theoretical|theoretical (vs|and|or) experimental|simulaci|अनुकरण|అనుకరణ|உருவகப்படுத்|ಅನುಕರಣೆ',s:16}],
formula:'P(exp) = x ÷ n → P(theory)',
params:{ v:{l:'p.v',choice:V}, q:{l:'p.q',choice:Q}, p:{l:'p.p',u:'%',min:1,max:99,step:1}, k:{l:'p.k',u:'',min:1,max:6,step:1}, n:{l:'p.n',u:'',min:10,max:500,step:10} },
examples:[
  {id:'freethrow',set:{v:V[0],q:Q[0],p:70,k:2,n:100},col:'#ff7043'},
  {id:'quiz',set:{v:V[1],q:Q[1],p:25,k:5,n:300},col:'#5c6bc0'},
  {id:'lights',set:{v:V[2],q:Q[0],p:40,k:3,n:100},col:'#43a047'},
  {id:'donor',set:{v:V[0],q:Q[2],p:45,k:3,n:200},col:'#e53935'}
],
calc(p){ const P=clamp(Math.round(+p.p||50),1,99), k=clamp(Math.round(+p.k||1),1,6), n=clamp(Math.round(+p.n||10),10,500), q=qi(p.q), view=vi(p.v), pr=P/100;
  const th=q===0?Math.pow(pr,k):q===1?1-Math.pow(1-pr,k):k*pr*Math.pow(1-pr,k-1);
  const hit=[], cum=[]; let x=0; for(let i=0;i<n;i++){ let s=0; for(let j=0;j<k;j++) if(dig(i,j)<P) s++; const h=q===0?s===k:q===1?s>=1:s===1; hit.push(h); if(h) x++; cum.push(x/(i+1)); }
  return {P,k,n,q,view,pr,th,hit,cum,x,ex:x/n}; },
vals(p,r,ex){ return [[tx('v.p'),r.P+' %'],[tx('v.k'),String(r.k)],[tx('v.rule'),tx('q.'+r.q)],[tx('v.n'),String(r.n)],[tx('v.x'),String(r.x)],[tx('v.exp'),r.x+' ÷ '+r.n+' = '+pc(r.ex)],[tx('v.th'),pc(r.th)],[tx('v.gap'),pc(Math.abs(r.ex-r.th))]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], P=r.P, k=r.k, n=r.n, id=ex.id, pr=fmt(r.pr,2), q=r.q, S=(key,v)=>tx('sw.'+key,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const al=(r.th>0&&r.th<0.0005)||(r.th<1&&r.th>0.9995), PT=r.th>0&&r.th<0.0005?S('almost0'):r.th<1&&r.th>0.9995?S('almost100'):pc(r.th), qf=fmt(1-r.pr,2), ch=(a,c)=>c<=0?'':Array(c).fill(a).join(' × '), ap=(v)=>Math.abs(v*100-+fmt(v*100,1))<1e-9?'=':'≈';
  const e=al?S('is'):ap(r.th), rule=k===1&&q!==1?'it':q===0?(k===2?'both':'all'):q===1?'least':'exactly';
  out.push(S('each.'+id,{P})+' '+S((k===1?'trial1.':'trialN.')+id,{k})+' '+S('count.'+rule,{k}));
  out.push(S('idea'));
  out.push(q===0?S('th0',{ch:ch(pr,k),e,PT}):q===1?S('th1',{qq:k>1?'('+ch(qf,k)+')':qf,e,PT}):k===1?S('thOne.'+id,{pr,PT}):S('th2',{k,pr,ch:ch(qf,k-1),e,PT}));
  out.push(S('sim',{x:r.x,n,e:ap(r.ex),pe:pc(r.ex),gap:pc(Math.abs(r.ex-r.th))}));
  out.push(r.view===2?S('board.'+id,{d:d2(P-1),P}):r.view===1?S('view1',{a:pc(r.cum[9]),n,b:pc(r.ex)}):S('view0'));
  out.push(S('try')); return out; },
talk(p,r,ex){ const o={p:r.P,p1:d2(r.P-1),k:r.k,rule:tx('q.'+r.q),n:r.n,x:r.x,pe:pc(r.ex),pt:pc(r.th),c10:pc(r.cum[9]),gap:pc(Math.abs(r.ex-r.th))};
  return [tx('t1.'+ex.id,o),tx('t2',o),tx('t3',o),tx('t4.'+r.view,o),tx('t5',o),tx('t6',o),tx('t7s'),tx('t8s')]; },
draw(c,W,H,p,r,t,ex){ const ph=t>=999?1:(t%9)/9, view=r.view;
  sky(c,W,H); c.save();
  label(c,exT(this,ex,'what'),30,28,THEME.ink,16,'left'); label(c,tx('c.v'+view)+' · '+tx('q.'+r.q),30,60,THEME.gold,15,'left');
  const shown=t>=999?r.n:Math.max(1,Math.min(r.n,Math.ceil(ph*1.3*r.n)));
  if(view===0){ // the first trials as rows of events
    const cols=Math.min(10,Math.max(1,Math.floor(560/((r.k*16)+22)))), rows=Math.min(12,Math.ceil(Math.min(shown,120)/cols)), cw=r.k*16+22;
    for(let i=0;i<Math.min(shown,cols*12);i++){ const cx=30+(i%cols)*cw, cy=104+Math.floor(i/cols)*30;
      for(let j=0;j<r.k;j++){ const ok=dig(i,j)<r.P; c.fillStyle=ok?ex.col:'rgba(150,160,200,0.45)'; rr(c,cx+j*16,cy,13,20,3); c.fill(); }
      if(r.hit[i]){ c.strokeStyle=THEME.gold; c.lineWidth=2.5; rr(c,cx-3,cy-3,r.k*16+3,26,5); c.stroke(); } }
    label(c,tx('c.first',{m:Math.min(shown,cols*12)}),30,104+12*30+16,THEME.muted,13,'left'); }
  { // running experimental probability (full size in the graph view, small on the right otherwise)
    const X0=view===1?90:640, X1=930, Y0=view===1?470:460, Y1=view===1?120:260, X=i=>X0+(i/(r.n-1||1))*(X1-X0), Y=v=>Y0-v*(Y0-Y1);
    c.strokeStyle=THEME.grid; c.lineWidth=1; c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='right';
    for(let v=0;v<=1.0001;v+=0.25){ c.beginPath(); c.moveTo(X0,Y(v)); c.lineTo(X1,Y(v)); c.stroke(); c.fillText(fmt(v*100,0)+'%',X0-6,Y(v)+4); }
    c.textAlign='center'; [0,Math.round(r.n/2),r.n].forEach(i=>c.fillText(String(i),X(Math.max(0,i-1)),Y0+18));
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(X0,Y1); c.lineTo(X0,Y0); c.lineTo(X1,Y0); c.stroke();
    c.strokeStyle=THEME.force; c.lineWidth=2.5; c.setLineDash([8,6]); c.beginPath(); c.moveTo(X0,Y(r.th)); c.lineTo(X1,Y(r.th)); c.stroke(); c.setLineDash([]);
    c.strokeStyle=ex.col; c.lineWidth=3; c.beginPath(); for(let i=0;i<shown;i++){ const x=X(i), y=Y(r.cum[i]); i?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
    c.fillStyle=ex.col; c.beginPath(); c.arc(X(shown-1),Y(r.cum[shown-1]),6,0,7); c.fill();
    label(c,tx('c.theory')+' '+pc(r.th),X1,Y(r.th)+(r.th>0.85?18:-16),THEME.force,13,'right');
    c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(tx('c.trials'),(X0+X1)/2,Y0+38,X1-X0); }
  if(view===2){ // random-digit design: each event = a two-digit number
    label(c,tx('c.rule',{a:'00',b:d2(r.P-1),c:d2(r.P),d:'99'}),30,96,THEME.ink,15,'left');
    const rows=Math.min(10,shown), x0=40, y0=130;
    for(let i=0;i<rows;i++){ const y=y0+i*34; c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='right'; c.fillText(tx('c.trial',{i:i+1}),x0+90,y+17,90);
      for(let j=0;j<r.k;j++){ const v=dig(i,j), ok=v<r.P, x=x0+104+j*62; c.fillStyle=ok?ex.col:'rgba(150,160,200,0.35)'; rr(c,x,y,54,26,6); c.fill();
        c.fillStyle=ok?'#ffffff':THEME.ink; c.font='800 16px '+CF; c.textAlign='center'; c.fillText(d2(v),x+27,y+18); }
      const xm=x0+104+r.k*62+8; c.fillStyle=r.hit[i]?THEME.good:THEME.muted; c.font='900 18px '+CF; c.textAlign='left'; c.fillText(r.hit[i]?'✔':'✘',xm,y+19); }
    let xr=0; for(let i=0;i<rows;i++) if(r.hit[i]) xr++;
    label(c,tx('c.count',{x:xr,n:rows}),x0,y0+10*34+20,THEME.gold,15,'left'); }
  readout(c,[tx('c.exp')+' = '+r.x+' ÷ '+r.n+' = '+pc(r.ex),tx('c.theory')+' = '+pc(r.th),tx('c.gap')+' = '+pc(Math.abs(r.ex-r.th))],W-340,14);
  c.restore();
},
problems(p,r,ex){
  const pr=fmt(r.pr,2), steps=r.q===0?[`P = ${pr}^${r.k} = ${pc(r.th)}`]:r.q===1?[`P(${tx('c.none')}) = (1 − ${pr})^${r.k} = ${pc(Math.pow(1-r.pr,r.k))}`,`P = 1 − ${pc(Math.pow(1-r.pr,r.k))} = ${pc(r.th)}`]:[`P = ${r.k} × ${pr} × (1 − ${pr})^${r.k-1} = ${pc(r.th)}`];
  const cur={from:true,q:tx('q1.'+ex.id,{p:r.P,k:r.k,n:r.n,x:r.x}),steps:steps.concat([`${r.x} ÷ ${r.n} = ${pc(r.ex)}`,tx('s1',{gap:pc(Math.abs(r.ex-r.th))})]),ans:tx('a1',{pt:pc(r.th),pe:pc(r.ex)})};
  if(cur.steps.length<2) cur.steps.push(tx('s1',{gap:pc(Math.abs(r.ex-r.th))}));
  const p2=pick([30,40,60,75,85]), row=[]; for(let j=0;j<6;j++) row.push(rint(0,99)); const hits=row.filter(v=>v<p2).length;
  const q2={q:tx('q2',{p:p2,row:row.map(d2).join(' ')}),steps:[tx('s2a',{b:d2(p2-1),c:d2(p2)}),tx('s2b',{x:hits})],ans:tx('a2',{x:hits})};
  const n3=pick([40,50,80]), x3=rint(Math.round(n3*0.2),Math.round(n3*0.6)), N3=pick([200,400,1000]);
  const q3={q:tx('q3',{n:n3,x:x3,N:N3}),steps:[`${x3} ÷ ${n3} = ${pc(x3/n3)}`,`${pc(x3/n3)} × ${N3} = ${fmt(x3/n3*N3)}`],ans:tx('a3',{e:fmt(x3/n3*N3)})};
  const k4=pick([2,3,4]), p4=pick([0.5,0.2,0.6]);
  const q4={q:tx('q4',{k:k4,p:fmt(p4*100)}),steps:[`P(${tx('c.none')}) = ${fmt(1-p4)}^${k4} = ${fmt(Math.pow(1-p4,k4),4)}`,`1 − ${fmt(Math.pow(1-p4,k4),4)} = ${fmt(1-Math.pow(1-p4,k4),4)}`],ans:pc(1-Math.pow(1-p4,k4))};
  const m5=pick([60,70,80]), lo5=m5-9, hi5=m5+9, real=pick([m5-15,m5-12,m5+3,m5-4,m5+12]), fits=real>=lo5&&real<=hi5;
  const q5={q:tx('q5',{m:m5,lo:lo5,hi:hi5,x:real}),steps:[tx(fits?'s5y':'s5n',{x:real,lo:lo5,hi:hi5}),tx('s5b',{x:real})],ans:tx(fits?'a5y':'a5n',{x:real})};
  const w6=pick([0,1,2]);
  const q6={q:tx('q6s.'+w6),steps:[tx('s6s'),tx('s6sb')],ans:tx('a6s.'+w6)};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase();
  if(x.has(q,K.vdig)) setP('v',V[2],tx('c.v2')); else if(x.has(q,K.vgr)) setP('v',V[1],tx('c.v1')); else if(x.has(q,K.vtr)) setP('v',V[0],tx('c.v0'));
  if(x.has(q,K.qone)) setP('q',Q[2],tx('q.2')); else if(x.has(q,K.qany)) setP('q',Q[1],tx('q.1')); else if(x.has(q,K.qall)) setP('q',Q[0],tx('q.0'));
  nums.forEach(n=>{ const aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').slice(0,18);
    if(/^\s*%/.test(aft)){ n.kind='used'; setP('p',n.v); return; }
    if(x.has(aft,K.trialw)){ n.kind='used'; setP('n',n.v); return; }
    if(x.has(aft,K.evw)){ n.kind='used'; setP('k',n.v); } }); },
tests:[
  ["en","simulate a basketball player who makes 70% of free throws: chance of making 2 in a row, 100 trials","freethrow",{"v":"▦","q":"k/k","p":70,"k":2,"n":100}],
  ["en","simulation: guessing a 4-option quiz, 25% each, 5 questions, chance of at least one right, 300 trials, experimental vs theoretical graph","quiz",{"v":"📈","q":"≥1","p":25,"k":5,"n":300}],
  ["en","simulate 3 traffic lights with random digits, 40% green at each light","lights",{"v":"🔢","p":40,"k":3}],
  ["en","simulation of blood donors: 45% have type O, exactly one of 3 donors, 200 trials","donor",{"q":"=1","p":45,"k":3,"n":200}],
  ["es","simulación de tiros libres: encesta el 70%, 2 tiros seguidos","freethrow",{"p":70,"k":2}],
  ["es","simulación de un examen tipo test adivinando, al menos una correcta","quiz",{"q":"≥1"}],
  ["hi","फ्री थ्रो का अनुकरण, 70% सफलता","freethrow",{"p":70}],
  ["hi","ट्रैफ़िक लाइट का अनुकरण यादृच्छिक अंकों से","lights",{"v":"🔢"}],
  ["te","ట్రాఫిక్ లైట్ల అనుకరణ, 40% పచ్చ","lights",{"p":40}],
  ["te","క్విజ్ అంచనా అనుకరణ, కనీసం ఒకటి సరైనది","quiz",{"q":"≥1"}],
  ["ta","இரத்த தானம் செய்பவர்கள் உருவகப்படுத்தல், சரியாக ஒருவர்","donor",{"q":"=1"}],
  ["ta","கூடைப்பந்து தண்டனை எறிதல் உருவகப்படுத்தல்","freethrow",{}],
  ["kn","ರಕ್ತದಾನಿಗಳ ಅನುಕರಣೆ, 45% ಗುಂಪು O","donor",{"p":45}],
  ["kn","ರಸಪ್ರಶ್ನೆ ಊಹೆ ಅನುಕರಣೆ","quiz",{}]
],
i18n:{
 en:{
   "sw.almost0":"almost 0 %","sw.almost100":"almost 100 %","sw.is":"is","sw.each.freethrow":"Each shot goes in with chance {P}% ({P} in 100).","sw.each.quiz":"Each guess is right with chance {P}% ({P} in 100).","sw.each.lights":"Each light is green with chance {P}% ({P} in 100).","sw.each.donor":"Each donor is type O with chance {P}% ({P} in 100).","sw.trial1.freethrow":"One trial = 1 shot.","sw.trialN.freethrow":"One trial = {k} shots.","sw.trial1.quiz":"One trial = 1 guess.","sw.trialN.quiz":"One trial = {k} guesses.","sw.trial1.lights":"One trial = 1 light.","sw.trialN.lights":"One trial = {k} lights.","sw.trial1.donor":"One trial = 1 donor.","sw.trialN.donor":"One trial = {k} donors.","sw.count.it":"A trial counts when it succeeds.","sw.count.both":"A trial counts when both succeed.","sw.count.all":"A trial counts when all {k} succeed.","sw.count.least":"A trial counts when at least one succeeds.","sw.count.exactly":"A trial counts when exactly one succeeds.","sw.idea":"A <b>simulation</b> pretends with random numbers instead of doing it for real. Run many trials and count: that share is the <b>experimental</b> probability.","sw.th0":"Theory: multiply the chances, {ch} {e} <b>{PT}</b>.","sw.th1":"Theory: 1 minus the chance that every one fails: 1 − {qq} {e} <b>{PT}</b>.","sw.thOne.freethrow":"Theory: with one shot, it is just {pr} = <b>{PT}</b>.","sw.thOne.quiz":"Theory: with one guess, it is just {pr} = <b>{PT}</b>.","sw.thOne.lights":"Theory: with one light, it is just {pr} = <b>{PT}</b>.","sw.thOne.donor":"Theory: with one donor, it is just {pr} = <b>{PT}</b>.","sw.th2":"Theory: the one success can be in any of {k} places; each way has chance {pr} × {ch}. {k} × that {e} <b>{PT}</b>.","sw.sim":"Simulation: {x} of {n} trials counted, so {x} ÷ {n} {e} <b>{pe}</b>. The gap to theory is {gap}.","sw.board.freethrow":"How the board does it: it picks a random two-digit number 00 to 99 for each shot; 00 to {d} means success ({P} of the 100 numbers).","sw.board.quiz":"How the board does it: it picks a random two-digit number 00 to 99 for each guess; 00 to {d} means success ({P} of the 100 numbers).","sw.board.lights":"How the board does it: it picks a random two-digit number 00 to 99 for each light; 00 to {d} means success ({P} of the 100 numbers).","sw.board.donor":"How the board does it: it picks a random two-digit number 00 to 99 for each donor; 00 to {d} means success ({P} of the 100 numbers).","sw.view1":"After 10 trials the guess was {a}; after {n} it is {b}. More trials wobble less and settle near the theory.","sw.view0":"Each row of boxes is one trial; a gold frame marks a trial that counts.","sw.try":"Try it: raise the number of trials. The experimental value usually moves closer to the theory.",
  "name":"Probability Simulations: Experimental vs Theoretical",
  "fsub":"experimental probability = trials that count ÷ all trials;  it settles near the theoretical probability as the number of trials grows",
  "idea":"When a probability is hard to work out, simulate it: build a model with random numbers, run many trials and count. More trials give an answer closer to the theoretical probability.",
  "p.v":"view","p.q":"a trial counts when","p.p":"chance of success each time","p.k":"events in one trial","p.n":"number of trials",
  "q.0":"every event succeeds","q.1":"at least one succeeds","q.2":"exactly one succeeds",
  "ex.freethrow":"🏀 Two free throws in a row","ex.quiz":"📝 Guessing on a quiz","ex.lights":"🚦 Green at every traffic light","ex.donor":"🩸 Blood donors with type O",
  "freethrow.what":"🏀 a player makes free throws: both shots in?","quiz.what":"📝 guessing a 4-option quiz: at least one right?","lights.what":"🚦 3 traffic lights: green at every one?","donor.what":"🩸 3 blood donors: how many are type O?",
  "v.p":"chance each time","v.k":"events per trial","v.rule":"a trial counts when","v.n":"trials","v.x":"trials that count","v.exp":"experimental probability","v.th":"theoretical probability","v.gap":"difference",
  "t1.freethrow":"Model: each free throw goes in with chance {p} %; one trial = {k} shots; a trial counts when {rule}.",
  "t1.quiz":"Model: each guess is right with chance {p} %; one trial = {k} questions; a trial counts when {rule}.",
  "t1.lights":"Model: each light is green with chance {p} %; one trial = a trip past {k} lights; a trial counts when {rule}.",
  "t1.donor":"Model: each donor is type O with chance {p} %; one trial = {k} donors; a trial counts when {rule}.",
  "t2":"{x} of {n} trials counted: experimental probability {pe}, theoretical {pt} (difference {gap}).",
  "t3":"After 10 trials the estimate was {c10}; after {n} it is {pe}. More trials bring the experimental value closer to the theoretical one.",
  "t4.0":"Each row of small boxes is one trial; a gold frame marks a trial that counts. Count the frames and divide by the number of trials.",
  "t4.1":"The graph wobbles a lot at first and then settles near the dashed line: this is the law of large numbers.",
  "t4.2":"Design with random digits: a two-digit number 00–{p1} means success ({p} of the 100 numbers), the rest means failure. Read {k} numbers per trial.",
  "t5":"Refine the model with data: if a real player makes 34 of 50 shots (68 %), set the chance to 68 % and run the simulation again.",
  "t6":"The same method — repeat random trials and count — is used across subjects: inheritance in biology, radioactive decay in physics, queues at a hospital, traffic planning.",
  "q1.freethrow":"On the board: a player makes {p} % of free throws. Find the theoretical chance for the board's rule with {k} shots, and compare with the simulation ({x} of {n} trials).",
  "q1.quiz":"On the board: each guess is right with chance {p} %. Find the theoretical chance for the board's rule with {k} questions, and compare with the simulation ({x} of {n} trials).",
  "q1.lights":"On the board: each light is green with chance {p} %. Find the theoretical chance for the board's rule with {k} lights, and compare with the simulation ({x} of {n} trials).",
  "q1.donor":"On the board: {p} % of donors are type O. Find the theoretical chance for the board's rule with {k} donors, and compare with the simulation ({x} of {n} trials).",
  "s1":"Difference between simulation and theory: {gap}","a1":"theory {pt}, simulation {pe}",
  "q2":"An event has chance {p} %. Design a simulation with two-digit random numbers, then use the row {row}. How many successes?",
  "s2a":"00–{b} = success, {c}–99 = failure","s2b":"Numbers in the success range: {x}","a2":"{x} successes",
  "q3":"In {n} simulated trials, {x} counted. Estimate the experimental probability and predict the count in {N} trials.","a3":"about {e} trials",
  "q4":"A spinner lands on red with chance {p} %. It is spun {k} times. Find the chance of at least one red.",
  "q5":"A simulation of a {m} % shooter shows that in 100 shots the number made is usually between {lo} and {hi}. A real player made {x} of 100. Does the {m} % model fit?",
  "s5y":"{x} is between {lo} and {hi}","s5n":"{x} is outside {lo}–{hi}","s5b":"Refine: a better model uses the player's own rate, {x} %","a5y":"yes, {x} fits the model","a5n":"no: change the model to about {x} %",
  "c.v0":"trials","c.v1":"experimental vs theoretical","c.v2":"random-digit model","c.first":"first {m} trials (gold = counts)","c.theory":"theory","c.trials":"number of trials","c.exp":"experimental","c.gap":"difference",
  "c.rule":"{a}–{b} = success · {c}–{d} = failure","c.trial":"trial {i}","c.count":"{x} of {n} trials count","c.none":"none",
  "t7s":"Programs make random values with a generator (like RANDOM(1, 6)); a simulation is an abstraction that keeps only the parts of reality we need. Drawing lots or using a random generator is also how fair choices are made.",
  "t8s":"Is the model valid? Compare its results with real data, test with known cases, and list what it leaves out. A model only tests a hypothesis as well as its assumptions match reality.",
  "q6s.0":"A simulated free-throw shooter makes 52 % but the real player makes 70 %. What should you check?",
  "q6s.1":"Why can a class use a random number generator to pick a fair team captain?",
  "q6s.2":"A traffic simulation ignores weather. When might its predictions fail?",
  "s6sb":"A model is useful only when its assumptions fit the situation.",
  "s6s":"Compare the model with reality and look at its assumptions.",
  "a6s.0":"the probability used in the model (it should be 0.70)",
  "a6s.1":"every student has the same chance, so nobody can be favoured",
  "a6s.2":"on rainy or foggy days, which the model leaves out"
 },
 es:{
   "sw.almost0":"casi 0 %","sw.almost100":"casi 100 %","sw.is":"es","sw.each.freethrow":"Cada tiro entra con probabilidad {P}% ({P} de cada 100).","sw.each.quiz":"Cada respuesta adivinada es correcta con probabilidad {P}% ({P} de cada 100).","sw.each.lights":"Cada semáforo está en verde con probabilidad {P}% ({P} de cada 100).","sw.each.donor":"Cada donante es del tipo O con probabilidad {P}% ({P} de cada 100).","sw.trial1.freethrow":"Un ensayo = 1 tiro.","sw.trialN.freethrow":"Un ensayo = {k} tiros.","sw.trial1.quiz":"Un ensayo = 1 respuesta.","sw.trialN.quiz":"Un ensayo = {k} respuestas.","sw.trial1.lights":"Un ensayo = 1 semáforo.","sw.trialN.lights":"Un ensayo = {k} semáforos.","sw.trial1.donor":"Un ensayo = 1 donante.","sw.trialN.donor":"Un ensayo = {k} donantes.","sw.count.it":"Un ensayo cuenta si sale bien.","sw.count.both":"Un ensayo cuenta si los dos salen bien.","sw.count.all":"Un ensayo cuenta si los {k} salen bien.","sw.count.least":"Un ensayo cuenta si al menos uno sale bien.","sw.count.exactly":"Un ensayo cuenta si exactamente uno sale bien.","sw.idea":"Una <b>simulación</b> hace como si pasara usando números aleatorios en vez de hacerlo de verdad. Haz muchos ensayos y cuenta: esa fracción es la probabilidad <b>experimental</b>.","sw.th0":"Teoría: multiplica las probabilidades, {ch} {e} <b>{PT}</b>.","sw.th1":"Teoría: 1 menos la probabilidad de que todos fallen: 1 − {qq} {e} <b>{PT}</b>.","sw.thOne.freethrow":"Teoría: con un solo tiro, es simplemente {pr} = <b>{PT}</b>.","sw.thOne.quiz":"Teoría: con una sola respuesta, es simplemente {pr} = <b>{PT}</b>.","sw.thOne.lights":"Teoría: con un solo semáforo, es simplemente {pr} = <b>{PT}</b>.","sw.thOne.donor":"Teoría: con un solo donante, es simplemente {pr} = <b>{PT}</b>.","sw.th2":"Teoría: el único éxito puede estar en cualquiera de {k} lugares; cada forma tiene probabilidad {pr} × {ch}. {k} × eso {e} <b>{PT}</b>.","sw.sim":"Simulación: contaron {x} de {n} ensayos, así que {x} ÷ {n} {e} <b>{pe}</b>. La diferencia con la teoría es {gap}.","sw.board.freethrow":"Cómo lo hace la pizarra: elige un número aleatorio de dos cifras, de 00 a 99, para cada tiro; de 00 a {d} significa éxito ({P} de los 100 números).","sw.board.quiz":"Cómo lo hace la pizarra: elige un número aleatorio de dos cifras, de 00 a 99, para cada respuesta; de 00 a {d} significa éxito ({P} de los 100 números).","sw.board.lights":"Cómo lo hace la pizarra: elige un número aleatorio de dos cifras, de 00 a 99, para cada semáforo; de 00 a {d} significa éxito ({P} de los 100 números).","sw.board.donor":"Cómo lo hace la pizarra: elige un número aleatorio de dos cifras, de 00 a 99, para cada donante; de 00 a {d} significa éxito ({P} de los 100 números).","sw.view1":"Tras 10 ensayos la estimación era {a}; tras {n} es {b}. Con más ensayos el valor oscila menos y se acerca a la teoría.","sw.view0":"Cada fila de casillas es un ensayo; un marco dorado señala un ensayo que cuenta.","sw.try":"Pruébalo: aumenta el número de ensayos. El valor experimental suele acercarse a la teoría.",
  "name":"Simulaciones de probabilidad: experimental frente a teórica",
  "fsub":"probabilidad experimental = ensayos que cuentan ÷ todos los ensayos;  se acerca a la probabilidad teórica cuando crece el número de ensayos",
  "idea":"Cuando una probabilidad es difícil de calcular, simúlala: crea un modelo con números aleatorios, haz muchos ensayos y cuenta. Más ensayos dan un valor más cercano a la probabilidad teórica.",
  "p.v":"vista","p.q":"un ensayo cuenta si","p.p":"probabilidad de éxito cada vez","p.k":"sucesos en un ensayo","p.n":"número de ensayos",
  "q.0":"todos los sucesos salen bien","q.1":"al menos uno sale bien","q.2":"exactamente uno sale bien",
  "ex.freethrow":"🏀 Dos tiros libres seguidos","ex.quiz":"📝 Adivinar en un examen","ex.lights":"🚦 Verde en todos los semáforos","ex.donor":"🩸 Donantes de sangre tipo O",
  "freethrow.what":"🏀 un jugador lanza tiros libres: ¿entran los dos?","quiz.what":"📝 adivinar un examen de 4 opciones: ¿al menos una bien?","lights.what":"🚦 3 semáforos: ¿verde en todos?","donor.what":"🩸 3 donantes: ¿cuántos son tipo O?",
  "v.p":"probabilidad cada vez","v.k":"sucesos por ensayo","v.rule":"un ensayo cuenta si","v.n":"ensayos","v.x":"ensayos que cuentan","v.exp":"probabilidad experimental","v.th":"probabilidad teórica","v.gap":"diferencia",
  "t1.freethrow":"Modelo: cada tiro libre entra con probabilidad {p} %; un ensayo = {k} tiros; un ensayo cuenta si {rule}.",
  "t1.quiz":"Modelo: cada respuesta adivinada es correcta con probabilidad {p} %; un ensayo = {k} preguntas; un ensayo cuenta si {rule}.",
  "t1.lights":"Modelo: cada semáforo está en verde con probabilidad {p} %; un ensayo = pasar {k} semáforos; un ensayo cuenta si {rule}.",
  "t1.donor":"Modelo: cada donante es tipo O con probabilidad {p} %; un ensayo = {k} donantes; un ensayo cuenta si {rule}.",
  "t2":"Contaron {x} de {n} ensayos: probabilidad experimental {pe}, teórica {pt} (diferencia {gap}).",
  "t3":"Tras 10 ensayos la estimación era {c10}; tras {n} es {pe}. Más ensayos acercan el valor experimental al teórico.",
  "t4.0":"Cada fila de casillas es un ensayo; un marco dorado señala un ensayo que cuenta. Cuenta los marcos y divide entre el número de ensayos.",
  "t4.1":"La gráfica oscila mucho al principio y luego se asienta cerca de la línea discontinua: es la ley de los grandes números.",
  "t4.2":"Diseño con dígitos aleatorios: un número de dos cifras 00–{p1} es éxito ({p} de los 100 números) y el resto es fracaso. Lee {k} números por ensayo.",
  "t5":"Mejora el modelo con datos: si un jugador real encesta 34 de 50 tiros (68 %), pon la probabilidad en 68 % y repite la simulación.",
  "t6":"El mismo método —repetir ensayos al azar y contar— se usa en muchas materias: herencia en biología, desintegración radiactiva en física, colas en un hospital, planificación del tráfico.",
  "q1.freethrow":"En la pizarra: un jugador encesta el {p} % de los tiros libres. Halla la probabilidad teórica de la regla de la pizarra con {k} tiros y compárala con la simulación ({x} de {n} ensayos).",
  "q1.quiz":"En la pizarra: cada respuesta adivinada acierta con probabilidad {p} %. Halla la probabilidad teórica de la regla con {k} preguntas y compárala con la simulación ({x} de {n} ensayos).",
  "q1.lights":"En la pizarra: cada semáforo está en verde con probabilidad {p} %. Halla la probabilidad teórica de la regla con {k} semáforos y compárala con la simulación ({x} de {n} ensayos).",
  "q1.donor":"En la pizarra: el {p} % de los donantes es tipo O. Halla la probabilidad teórica de la regla con {k} donantes y compárala con la simulación ({x} de {n} ensayos).",
  "s1":"Diferencia entre simulación y teoría: {gap}","a1":"teoría {pt}, simulación {pe}",
  "q2":"Un suceso tiene probabilidad {p} %. Diseña una simulación con números aleatorios de dos cifras y usa la fila {row}. ¿Cuántos éxitos hay?",
  "s2a":"00–{b} = éxito, {c}–99 = fracaso","s2b":"Números en la zona de éxito: {x}","a2":"{x} éxitos",
  "q3":"En {n} ensayos simulados contaron {x}. Estima la probabilidad experimental y predice cuántos contarán en {N} ensayos.","a3":"unos {e} ensayos",
  "q4":"Una ruleta cae en rojo con probabilidad {p} %. Se gira {k} veces. Halla la probabilidad de al menos un rojo.",
  "q5":"Una simulación de un tirador del {m} % muestra que en 100 tiros suele encestar entre {lo} y {hi}. Un jugador real encestó {x} de 100. ¿Encaja el modelo del {m} %?",
  "s5y":"{x} está entre {lo} y {hi}","s5n":"{x} está fuera de {lo}–{hi}","s5b":"Mejora: un modelo mejor usa la tasa del propio jugador, {x} %","a5y":"sí, {x} encaja con el modelo","a5n":"no: cambia el modelo a cerca del {x} %",
  "c.v0":"ensayos","c.v1":"experimental frente a teórica","c.v2":"modelo con dígitos aleatorios","c.first":"primeros {m} ensayos (dorado = cuenta)","c.theory":"teoría","c.trials":"número de ensayos","c.exp":"experimental","c.gap":"diferencia",
  "c.rule":"{a}–{b} = éxito · {c}–{d} = fracaso","c.trial":"ensayo {i}","c.count":"cuentan {x} de {n} ensayos","c.none":"ninguno",
  "t7s":"Los programas generan valores aleatorios con un generador (como ALEATORIO(1, 6)); una simulación es una abstracción que conserva solo lo que necesitamos de la realidad. Sortear o usar un generador aleatorio es también cómo se eligen cosas con justicia.",
  "t8s":"¿El modelo es válido? Compara sus resultados con datos reales, pruébalo con casos conocidos y anota lo que deja fuera. Un modelo comprueba una hipótesis solo tan bien como sus supuestos se ajustan a la realidad.",
  "q6s.0":"Un tirador simulado encesta el 52 % pero el jugador real encesta el 70 %. ¿Qué debes revisar?",
  "q6s.1":"¿Por qué una clase puede usar un generador aleatorio para elegir un capitán con justicia?",
  "q6s.2":"Una simulación del tráfico ignora el tiempo. ¿Cuándo pueden fallar sus predicciones?",
  "s6sb":"Un modelo solo sirve cuando sus supuestos encajan con la situación.",
  "s6s":"Compara el modelo con la realidad y mira sus supuestos.",
  "a6s.0":"la probabilidad usada en el modelo (debería ser 0.70)",
  "a6s.1":"todos tienen la misma probabilidad, así nadie es favorecido",
  "a6s.2":"en días de lluvia o niebla, que el modelo deja fuera"
 },
 hi:{
   "sw.almost0":"लगभग 0 %","sw.almost100":"लगभग 100 %","sw.is":"=","sw.each.freethrow":"हर थ्रो के अंदर जाने की संभावना {P}% है (100 में से {P})।","sw.each.quiz":"हर अनुमान के सही होने की संभावना {P}% है (100 में से {P})।","sw.each.lights":"हर लाइट के हरी होने की संभावना {P}% है (100 में से {P})।","sw.each.donor":"हर रक्तदाता के O समूह का होने की संभावना {P}% है (100 में से {P})।","sw.trial1.freethrow":"एक परीक्षण = 1 थ्रो।","sw.trialN.freethrow":"एक परीक्षण = {k} थ्रो।","sw.trial1.quiz":"एक परीक्षण = 1 अनुमान।","sw.trialN.quiz":"एक परीक्षण = {k} अनुमान।","sw.trial1.lights":"एक परीक्षण = 1 लाइट।","sw.trialN.lights":"एक परीक्षण = {k} लाइटें।","sw.trial1.donor":"एक परीक्षण = 1 रक्तदाता।","sw.trialN.donor":"एक परीक्षण = {k} रक्तदाता।","sw.count.it":"परीक्षण तब गिना जाता है जब वह सफल हो।","sw.count.both":"परीक्षण तब गिना जाता है जब दोनों सफल हों।","sw.count.all":"परीक्षण तब गिना जाता है जब सभी {k} सफल हों।","sw.count.least":"परीक्षण तब गिना जाता है जब कम से कम एक सफल हो।","sw.count.exactly":"परीक्षण तब गिना जाता है जब ठीक एक सफल हो।","sw.idea":"<b>अनुकरण</b> में असल में करने के बजाय यादृच्छिक संख्याओं से नाटक किया जाता है। बहुत से परीक्षण चलाइए और गिनिए: वह हिस्सा <b>प्रायोगिक</b> प्रायिकता है।","sw.th0":"सिद्धांत: संभावनाओं को गुणा कीजिए, {ch} {e} <b>{PT}</b>।","sw.th1":"सिद्धांत: 1 में से वह संभावना घटाइए कि हर एक असफल हो: 1 − {qq} {e} <b>{PT}</b>।","sw.thOne.freethrow":"सिद्धांत: एक ही थ्रो हो तो यह बस {pr} = <b>{PT}</b> है।","sw.thOne.quiz":"सिद्धांत: एक ही अनुमान हो तो यह बस {pr} = <b>{PT}</b> है।","sw.thOne.lights":"सिद्धांत: एक ही लाइट हो तो यह बस {pr} = <b>{PT}</b> है।","sw.thOne.donor":"सिद्धांत: एक ही रक्तदाता हो तो यह बस {pr} = <b>{PT}</b> है।","sw.th2":"सिद्धांत: वह एक सफलता {k} जगहों में से किसी पर भी हो सकती है; हर तरीके की संभावना {pr} × {ch} है। {k} × उतना {e} <b>{PT}</b>।","sw.sim":"अनुकरण: {n} में से {x} परीक्षण गिने गए, इसलिए {x} ÷ {n} {e} <b>{pe}</b>। सिद्धांत से अंतर {gap} है।","sw.board.freethrow":"बोर्ड ऐसे करता है: हर थ्रो के लिए वह 00 से 99 तक की कोई यादृच्छिक दो अंकों की संख्या चुनता है; 00 से {d} तक का मतलब सफलता (100 संख्याओं में से {P})।","sw.board.quiz":"बोर्ड ऐसे करता है: हर अनुमान के लिए वह 00 से 99 तक की कोई यादृच्छिक दो अंकों की संख्या चुनता है; 00 से {d} तक का मतलब सफलता (100 संख्याओं में से {P})।","sw.board.lights":"बोर्ड ऐसे करता है: हर लाइट के लिए वह 00 से 99 तक की कोई यादृच्छिक दो अंकों की संख्या चुनता है; 00 से {d} तक का मतलब सफलता (100 संख्याओं में से {P})।","sw.board.donor":"बोर्ड ऐसे करता है: हर रक्तदाता के लिए वह 00 से 99 तक की कोई यादृच्छिक दो अंकों की संख्या चुनता है; 00 से {d} तक का मतलब सफलता (100 संख्याओं में से {P})।","sw.view1":"10 परीक्षणों के बाद अनुमान {a} था; {n} के बाद यह {b} है। ज़्यादा परीक्षणों में उतार-चढ़ाव कम होता है और मान सिद्धांत के पास टिक जाता है।","sw.view0":"डिब्बों की हर पंक्ति एक परीक्षण है; सुनहरा फ़्रेम उस परीक्षण को दिखाता है जो गिना गया।","sw.try":"करके देखिए: परीक्षणों की संख्या बढ़ाइए। प्रायोगिक मान अक्सर सिद्धांत के और पास आ जाता है।",
  "name":"प्रायिकता का अनुकरण: प्रायोगिक और सैद्धांतिक",
  "fsub":"प्रायोगिक प्रायिकता = गिने गए परीक्षण ÷ कुल परीक्षण;  परीक्षण बढ़ने पर यह सैद्धांतिक प्रायिकता के पास आ जाती है",
  "idea":"जब प्रायिकता निकालना कठिन हो, तो अनुकरण कीजिए: यादृच्छिक संख्याओं से मॉडल बनाइए, बहुत से परीक्षण चलाइए और गिनिए। जितने अधिक परीक्षण, उत्तर सैद्धांतिक प्रायिकता के उतना पास।",
  "p.v":"दृश्य","p.q":"परीक्षण कब गिना जाए","p.p":"हर बार सफलता की संभावना","p.k":"एक परीक्षण में घटनाएँ","p.n":"परीक्षणों की संख्या",
  "q.0":"हर घटना सफल हो","q.1":"कम से कम एक सफल हो","q.2":"ठीक एक सफल हो",
  "ex.freethrow":"🏀 लगातार दो फ्री थ्रो","ex.quiz":"📝 प्रश्नोत्तरी में अनुमान","ex.lights":"🚦 हर ट्रैफ़िक लाइट हरी","ex.donor":"🩸 O समूह वाले रक्तदाता",
  "freethrow.what":"🏀 खिलाड़ी के फ्री थ्रो: दोनों अंदर?","quiz.what":"📝 4 विकल्प वाली प्रश्नोत्तरी में अनुमान: कम से कम एक सही?","lights.what":"🚦 3 ट्रैफ़िक लाइटें: हर एक हरी?","donor.what":"🩸 3 रक्तदाता: कितने O समूह के?",
  "v.p":"हर बार संभावना","v.k":"प्रति परीक्षण घटनाएँ","v.rule":"परीक्षण कब गिना जाए","v.n":"परीक्षण","v.x":"गिने गए परीक्षण","v.exp":"प्रायोगिक प्रायिकता","v.th":"सैद्धांतिक प्रायिकता","v.gap":"अंतर",
  "t1.freethrow":"मॉडल: हर फ्री थ्रो {p} % संभावना से अंदर जाता है; एक परीक्षण = {k} थ्रो; परीक्षण तब गिना जाता है जब {rule}।",
  "t1.quiz":"मॉडल: हर अनुमान {p} % संभावना से सही है; एक परीक्षण = {k} प्रश्न; परीक्षण तब गिना जाता है जब {rule}।",
  "t1.lights":"मॉडल: हर लाइट {p} % संभावना से हरी है; एक परीक्षण = {k} लाइटों से गुज़रना; परीक्षण तब गिना जाता है जब {rule}।",
  "t1.donor":"मॉडल: हर रक्तदाता {p} % संभावना से O समूह का है; एक परीक्षण = {k} रक्तदाता; परीक्षण तब गिना जाता है जब {rule}।",
  "t2":"{n} में से {x} परीक्षण गिने गए: प्रायोगिक प्रायिकता {pe}, सैद्धांतिक {pt} (अंतर {gap})।",
  "t3":"10 परीक्षणों के बाद अनुमान {c10} था; {n} के बाद {pe} है। अधिक परीक्षण प्रायोगिक मान को सैद्धांतिक के पास लाते हैं।",
  "t4.0":"छोटे खानों की हर पंक्ति एक परीक्षण है; सुनहरा फ्रेम गिने गए परीक्षण को दिखाता है। फ्रेम गिनिए और परीक्षणों की संख्या से भाग दीजिए।",
  "t4.1":"आलेख शुरू में बहुत डगमगाता है, फिर बिंदुदार रेखा के पास ठहर जाता है: यह बड़ी संख्याओं का नियम है।",
  "t4.2":"यादृच्छिक अंकों से रचना: दो अंकों की संख्या 00–{p1} = सफलता (100 में से {p} संख्याएँ), बाकी = असफलता। हर परीक्षण में {k} संख्याएँ पढ़िए।",
  "t5":"आँकड़ों से मॉडल सुधारिए: यदि असली खिलाड़ी 50 में से 34 थ्रो (68 %) डालता है, तो संभावना 68 % रखकर अनुकरण फिर चलाइए।",
  "t6":"यही विधि — यादृच्छिक परीक्षण दोहराना और गिनना — कई विषयों में काम आती है: जीव विज्ञान में वंशागति, भौतिकी में रेडियोधर्मी क्षय, अस्पताल की कतारें, यातायात योजना।",
  "q1.freethrow":"बोर्ड पर: खिलाड़ी {p} % फ्री थ्रो डालता है। {k} थ्रो के साथ बोर्ड के नियम की सैद्धांतिक संभावना ज्ञात कीजिए और अनुकरण ({n} में से {x} परीक्षण) से तुलना कीजिए।",
  "q1.quiz":"बोर्ड पर: हर अनुमान {p} % संभावना से सही है। {k} प्रश्नों के साथ बोर्ड के नियम की सैद्धांतिक संभावना ज्ञात कीजिए और अनुकरण ({n} में से {x} परीक्षण) से तुलना कीजिए।",
  "q1.lights":"बोर्ड पर: हर लाइट {p} % संभावना से हरी है। {k} लाइटों के साथ बोर्ड के नियम की सैद्धांतिक संभावना ज्ञात कीजिए और अनुकरण ({n} में से {x} परीक्षण) से तुलना कीजिए।",
  "q1.donor":"बोर्ड पर: {p} % रक्तदाता O समूह के हैं। {k} रक्तदाताओं के साथ बोर्ड के नियम की सैद्धांतिक संभावना ज्ञात कीजिए और अनुकरण ({n} में से {x} परीक्षण) से तुलना कीजिए।",
  "s1":"अनुकरण और सिद्धांत में अंतर: {gap}","a1":"सिद्धांत {pt}, अनुकरण {pe}",
  "q2":"एक घटना की संभावना {p} % है। दो अंकों की यादृच्छिक संख्याओं से अनुकरण की रचना कीजिए, फिर पंक्ति {row} का प्रयोग कीजिए। कितनी सफलताएँ?",
  "s2a":"00–{b} = सफलता, {c}–99 = असफलता","s2b":"सफलता वाली सीमा में संख्याएँ: {x}","a2":"{x} सफलताएँ",
  "q3":"{n} अनुकरित परीक्षणों में {x} गिने गए। प्रायोगिक प्रायिकता निकालिए और {N} परीक्षणों में गिनती का अनुमान लगाइए।","a3":"लगभग {e} परीक्षण",
  "q4":"एक चकरी {p} % संभावना से लाल पर रुकती है। उसे {k} बार घुमाया जाता है। कम से कम एक बार लाल की संभावना ज्ञात कीजिए।",
  "q5":"{m} % वाले खिलाड़ी के अनुकरण में 100 थ्रो में सफल थ्रो आमतौर पर {lo} से {hi} के बीच आते हैं। असली खिलाड़ी ने 100 में से {x} डाले। क्या {m} % वाला मॉडल ठीक है?",
  "s5y":"{x}, {lo} और {hi} के बीच है","s5n":"{x}, {lo}–{hi} के बाहर है","s5b":"सुधार: बेहतर मॉडल खिलाड़ी की अपनी दर {x} % लेता है","a5y":"हाँ, {x} मॉडल से मेल खाता है","a5n":"नहीं: मॉडल को लगभग {x} % कीजिए",
  "c.v0":"परीक्षण","c.v1":"प्रायोगिक और सैद्धांतिक","c.v2":"यादृच्छिक अंक मॉडल","c.first":"पहले {m} परीक्षण (सुनहरा = गिना गया)","c.theory":"सिद्धांत","c.trials":"परीक्षणों की संख्या","c.exp":"प्रायोगिक","c.gap":"अंतर",
  "c.rule":"{a}–{b} = सफलता · {c}–{d} = असफलता","c.trial":"परीक्षण {i}","c.count":"{n} में से {x} परीक्षण गिने गए","c.none":"कोई नहीं",
  "t7s":"प्रोग्राम जनित्र से यादृच्छिक मान बनाते हैं (जैसे यादृच्छिक(1, 6)); अनुकरण एक अमूर्तन है जो वास्तविकता के केवल ज़रूरी भाग रखता है। पर्ची निकालना या यादृच्छिक जनित्र भी निष्पक्ष चुनाव का तरीका है।",
  "t8s":"क्या मॉडल मान्य है? उसके परिणाम असली आँकड़ों से मिलाओ, ज्ञात स्थितियों पर परखो, और लिखो कि वह क्या छोड़ता है। मॉडल किसी परिकल्पना को उतना ही परखता है जितनी उसकी मान्यताएँ वास्तविकता से मेल खाती हैं।",
  "q6s.0":"अनुकृत खिलाड़ी 52 % थ्रो डालता है पर असली खिलाड़ी 70 %। तुम्हें क्या जाँचना चाहिए?",
  "q6s.1":"कक्षा निष्पक्ष कप्तान चुनने के लिए यादृच्छिक संख्या जनित्र क्यों उपयोग कर सकती है?",
  "q6s.2":"यातायात अनुकरण मौसम को अनदेखा करता है। उसके अनुमान कब विफल हो सकते हैं?",
  "s6sb":"मॉडल तभी उपयोगी है जब उसकी मान्यताएँ स्थिति से मेल खाएँ।",
  "s6s":"मॉडल की तुलना वास्तविकता से करो और उसकी मान्यताएँ देखो।",
  "a6s.0":"मॉडल में ली गई प्रायिकता (0.70 होनी चाहिए)",
  "a6s.1":"हर विद्यार्थी का मौक़ा बराबर है, किसी का पक्ष नहीं",
  "a6s.2":"बारिश या कोहरे के दिन, जिन्हें मॉडल छोड़ देता है"
 },
 te:{
   "sw.almost0":"దాదాపు 0 %","sw.almost100":"దాదాపు 100 %","sw.is":"=","sw.each.freethrow":"ప్రతి త్రో లోపలికి పడే అవకాశం {P}% (100 లో {P}).","sw.each.quiz":"ప్రతి అంచనా సరైనదయ్యే అవకాశం {P}% (100 లో {P}).","sw.each.lights":"ప్రతి లైటూ పచ్చగా ఉండే అవకాశం {P}% (100 లో {P}).","sw.each.donor":"ప్రతి రక్తదాత O గ్రూపు అయ్యే అవకాశం {P}% (100 లో {P}).","sw.trial1.freethrow":"ఒక ప్రయత్నం = 1 త్రో.","sw.trialN.freethrow":"ఒక ప్రయత్నం = {k} త్రోలు.","sw.trial1.quiz":"ఒక ప్రయత్నం = 1 అంచనా.","sw.trialN.quiz":"ఒక ప్రయత్నం = {k} అంచనాలు.","sw.trial1.lights":"ఒక ప్రయత్నం = 1 లైటు.","sw.trialN.lights":"ఒక ప్రయత్నం = {k} లైట్లు.","sw.trial1.donor":"ఒక ప్రయత్నం = 1 రక్తదాత.","sw.trialN.donor":"ఒక ప్రయత్నం = {k} రక్తదాతలు.","sw.count.it":"అది విజయవంతమైతే ప్రయత్నాన్ని లెక్కిస్తాం.","sw.count.both":"రెండూ విజయవంతమైతే ప్రయత్నాన్ని లెక్కిస్తాం.","sw.count.all":"మొత్తం {k} ఘటనలూ విజయవంతమైతే ప్రయత్నాన్ని లెక్కిస్తాం.","sw.count.least":"కనీసం ఒకటి విజయవంతమైతే ప్రయత్నాన్ని లెక్కిస్తాం.","sw.count.exactly":"సరిగ్గా ఒకటి విజయవంతమైతే ప్రయత్నాన్ని లెక్కిస్తాం.","sw.idea":"<b>అనుకరణ</b> అంటే నిజంగా చేయకుండా యాదృచ్ఛిక సంఖ్యలతో చేసినట్టు నటించడం. చాలా ప్రయత్నాలు చేసి లెక్కించండి: ఆ భాగమే <b>ప్రయోగాత్మక</b> సంభావ్యత.","sw.th0":"సిద్ధాంతం: అవకాశాలను గుణించండి, {ch} {e} <b>{PT}</b>.","sw.th1":"సిద్ధాంతం: 1 నుంచి అన్నీ విఫలమయ్యే అవకాశాన్ని తీసివేయండి: 1 − {qq} {e} <b>{PT}</b>.","sw.thOne.freethrow":"సిద్ధాంతం: ఒకే త్రో అయితే అది కేవలం {pr} = <b>{PT}</b>.","sw.thOne.quiz":"సిద్ధాంతం: ఒకే అంచనా అయితే అది కేవలం {pr} = <b>{PT}</b>.","sw.thOne.lights":"సిద్ధాంతం: ఒకే లైటు అయితే అది కేవలం {pr} = <b>{PT}</b>.","sw.thOne.donor":"సిద్ధాంతం: ఒకే రక్తదాత అయితే అది కేవలం {pr} = <b>{PT}</b>.","sw.th2":"సిద్ధాంతం: ఆ ఒక్క విజయం {k} స్థానాల్లో దేనిలోనైనా ఉండవచ్చు; ప్రతి విధానానికి అవకాశం {pr} × {ch}. {k} × అది {e} <b>{PT}</b>.","sw.sim":"అనుకరణ: {n} ప్రయత్నాల్లో {x} లెక్కలోకి వచ్చాయి, కాబట్టి {x} ÷ {n} {e} <b>{pe}</b>. సిద్ధాంతంతో తేడా {gap}.","sw.board.freethrow":"బోర్డు ఇలా చేస్తుంది: ప్రతి త్రోకు 00 నుంచి 99 వరకు ఒక యాదృచ్ఛిక రెండంకెల సంఖ్యను ఎంచుకుంటుంది; 00 నుంచి {d} వరకు వస్తే విజయం (100 సంఖ్యల్లో {P}).","sw.board.quiz":"బోర్డు ఇలా చేస్తుంది: ప్రతి అంచనాకు 00 నుంచి 99 వరకు ఒక యాదృచ్ఛిక రెండంకెల సంఖ్యను ఎంచుకుంటుంది; 00 నుంచి {d} వరకు వస్తే విజయం (100 సంఖ్యల్లో {P}).","sw.board.lights":"బోర్డు ఇలా చేస్తుంది: ప్రతి లైటుకు 00 నుంచి 99 వరకు ఒక యాదృచ్ఛిక రెండంకెల సంఖ్యను ఎంచుకుంటుంది; 00 నుంచి {d} వరకు వస్తే విజయం (100 సంఖ్యల్లో {P}).","sw.board.donor":"బోర్డు ఇలా చేస్తుంది: ప్రతి రక్తదాతకు 00 నుంచి 99 వరకు ఒక యాదృచ్ఛిక రెండంకెల సంఖ్యను ఎంచుకుంటుంది; 00 నుంచి {d} వరకు వస్తే విజయం (100 సంఖ్యల్లో {P}).","sw.view1":"10 ప్రయత్నాల తర్వాత అంచనా {a}; {n} తర్వాత అది {b}. ఎక్కువ ప్రయత్నాలతో ఊగిసలాట తగ్గి, విలువ సిద్ధాంతానికి దగ్గరగా స్థిరపడుతుంది.","sw.view0":"ప్రతి పెట్టెల వరుస ఒక ప్రయత్నం; బంగారు చట్రం లెక్కలోకి వచ్చిన ప్రయత్నాన్ని చూపుతుంది.","sw.try":"ప్రయత్నించండి: ప్రయత్నాల సంఖ్య పెంచండి. ప్రయోగాత్మక విలువ సాధారణంగా సిద్ధాంతానికి దగ్గరవుతుంది.",
  "name":"సంభావ్యత అనుకరణలు: ప్రయోగాత్మక, సైద్ధాంతిక",
  "fsub":"ప్రయోగాత్మక సంభావ్యత = లెక్కించిన ప్రయత్నాలు ÷ మొత్తం ప్రయత్నాలు;  ప్రయత్నాలు పెరిగేకొద్దీ ఇది సైద్ధాంతిక సంభావ్యతకు దగ్గరవుతుంది",
  "idea":"సంభావ్యత లెక్కించడం కష్టమైతే అనుకరించండి: యాదృచ్ఛిక సంఖ్యలతో నమూనా తయారుచేసి, అనేక ప్రయత్నాలు చేసి లెక్కించండి. ఎక్కువ ప్రయత్నాలు సైద్ధాంతిక సంభావ్యతకు దగ్గరి జవాబు ఇస్తాయి.",
  "p.v":"దృశ్యం","p.q":"ప్రయత్నం ఎప్పుడు లెక్కించాలి","p.p":"ప్రతిసారీ విజయ అవకాశం","p.k":"ఒక ప్రయత్నంలో ఘటనలు","p.n":"ప్రయత్నాల సంఖ్య",
  "q.0":"ప్రతి ఘటనా విజయవంతం","q.1":"కనీసం ఒకటి విజయవంతం","q.2":"సరిగ్గా ఒకటి విజయవంతం",
  "ex.freethrow":"🏀 వరుసగా రెండు ఫ్రీ త్రోలు","ex.quiz":"📝 క్విజ్‌లో అంచనా","ex.lights":"🚦 ప్రతి ట్రాఫిక్ లైటూ పచ్చ","ex.donor":"🩸 O గ్రూపు రక్తదాతలు",
  "freethrow.what":"🏀 ఆటగాడి ఫ్రీ త్రోలు: రెండూ పడతాయా?","quiz.what":"📝 4 ఐచ్ఛికాల క్విజ్‌లో అంచనా: కనీసం ఒకటి సరైనదా?","lights.what":"🚦 3 ట్రాఫిక్ లైట్లు: అన్నీ పచ్చా?","donor.what":"🩸 3 రక్తదాతలు: ఎంతమంది O గ్రూపు?",
  "v.p":"ప్రతిసారీ అవకాశం","v.k":"ప్రతి ప్రయత్నంలో ఘటనలు","v.rule":"ప్రయత్నం ఎప్పుడు లెక్కించాలి","v.n":"ప్రయత్నాలు","v.x":"లెక్కించిన ప్రయత్నాలు","v.exp":"ప్రయోగాత్మక సంభావ్యత","v.th":"సైద్ధాంతిక సంభావ్యత","v.gap":"తేడా",
  "t1.freethrow":"నమూనా: ప్రతి ఫ్రీ త్రో {p} % అవకాశంతో పడుతుంది; ఒక ప్రయత్నం = {k} త్రోలు; {rule} అయితే ప్రయత్నాన్ని లెక్కిస్తాం.",
  "t1.quiz":"నమూనా: ప్రతి అంచనా {p} % అవకాశంతో సరైనది; ఒక ప్రయత్నం = {k} ప్రశ్నలు; {rule} అయితే ప్రయత్నాన్ని లెక్కిస్తాం.",
  "t1.lights":"నమూనా: ప్రతి లైటూ {p} % అవకాశంతో పచ్చ; ఒక ప్రయత్నం = {k} లైట్లు దాటడం; {rule} అయితే ప్రయత్నాన్ని లెక్కిస్తాం.",
  "t1.donor":"నమూనా: ప్రతి రక్తదాత {p} % అవకాశంతో O గ్రూపు; ఒక ప్రయత్నం = {k} రక్తదాతలు; {rule} అయితే ప్రయత్నాన్ని లెక్కిస్తాం.",
  "t2":"{n} లో {x} ప్రయత్నాలు లెక్కలోకి వచ్చాయి: ప్రయోగాత్మక సంభావ్యత {pe}, సైద్ధాంతిక {pt} (తేడా {gap}).",
  "t3":"10 ప్రయత్నాల తర్వాత అంచనా {c10}; {n} తర్వాత {pe}. ఎక్కువ ప్రయత్నాలు ప్రయోగాత్మక విలువను సైద్ధాంతిక విలువకు దగ్గర చేస్తాయి.",
  "t4.0":"చిన్న పెట్టెల ప్రతి వరుస ఒక ప్రయత్నం; బంగారు చట్రం లెక్కించిన ప్రయత్నాన్ని చూపుతుంది. చట్రాలను లెక్కించి ప్రయత్నాల సంఖ్యతో భాగించండి.",
  "t4.1":"గ్రాఫ్ మొదట బాగా ఊగుతుంది, తర్వాత చుక్కల రేఖ దగ్గర స్థిరపడుతుంది: ఇదే పెద్ద సంఖ్యల నియమం.",
  "t4.2":"యాదృచ్ఛిక అంకెలతో రూపకల్పన: రెండంకెల సంఖ్య 00–{p1} = విజయం (100 లో {p} సంఖ్యలు), మిగతావి = వైఫల్యం. ప్రతి ప్రయత్నానికి {k} సంఖ్యలు చదవండి.",
  "t5":"దత్తాంశంతో నమూనాను మెరుగుపరచండి: నిజమైన ఆటగాడు 50 లో 34 త్రోలు (68 %) వేస్తే, అవకాశాన్ని 68 % చేసి అనుకరణ మళ్ళీ నడపండి.",
  "t6":"ఇదే పద్ధతి — యాదృచ్ఛిక ప్రయత్నాలు పునరావృతం చేసి లెక్కించడం — అనేక విషయాల్లో వాడతారు: జీవశాస్త్రంలో అనువంశికత, భౌతికశాస్త్రంలో రేడియోధార్మిక క్షయం, ఆసుపత్రి వరుసలు, ట్రాఫిక్ ప్రణాళిక.",
  "q1.freethrow":"బోర్డుపై: ఆటగాడు {p} % ఫ్రీ త్రోలు వేస్తాడు. {k} త్రోలతో బోర్డు నియమానికి సైద్ధాంతిక అవకాశం కనుగొని, అనుకరణతో ({n} లో {x} ప్రయత్నాలు) పోల్చండి.",
  "q1.quiz":"బోర్డుపై: ప్రతి అంచనా {p} % అవకాశంతో సరైనది. {k} ప్రశ్నలతో బోర్డు నియమానికి సైద్ధాంతిక అవకాశం కనుగొని, అనుకరణతో ({n} లో {x} ప్రయత్నాలు) పోల్చండి.",
  "q1.lights":"బోర్డుపై: ప్రతి లైటూ {p} % అవకాశంతో పచ్చ. {k} లైట్లతో బోర్డు నియమానికి సైద్ధాంతిక అవకాశం కనుగొని, అనుకరణతో ({n} లో {x} ప్రయత్నాలు) పోల్చండి.",
  "q1.donor":"బోర్డుపై: {p} % రక్తదాతలు O గ్రూపు. {k} రక్తదాతలతో బోర్డు నియమానికి సైద్ధాంతిక అవకాశం కనుగొని, అనుకరణతో ({n} లో {x} ప్రయత్నాలు) పోల్చండి.",
  "s1":"అనుకరణకు, సిద్ధాంతానికి తేడా: {gap}","a1":"సిద్ధాంతం {pt}, అనుకరణ {pe}",
  "q2":"ఒక ఘటన అవకాశం {p} %. రెండంకెల యాదృచ్ఛిక సంఖ్యలతో అనుకరణ రూపొందించి, వరుస {row} వాడండి. ఎన్ని విజయాలు?",
  "s2a":"00–{b} = విజయం, {c}–99 = వైఫల్యం","s2b":"విజయ పరిధిలోని సంఖ్యలు: {x}","a2":"{x} విజయాలు",
  "q3":"{n} అనుకరణ ప్రయత్నాల్లో {x} లెక్కలోకి వచ్చాయి. ప్రయోగాత్మక సంభావ్యత కనుగొని, {N} ప్రయత్నాల్లో లెక్కను అంచనా వేయండి.","a3":"దాదాపు {e} ప్రయత్నాలు",
  "q4":"ఒక చక్రం {p} % అవకాశంతో ఎరుపుపై ఆగుతుంది. దాన్ని {k} సార్లు తిప్పుతారు. కనీసం ఒక్కసారి ఎరుపు వచ్చే అవకాశం కనుగొనండి.",
  "q5":"{m} % ఆటగాడి అనుకరణలో 100 త్రోలలో పడేవి సాధారణంగా {lo} నుండి {hi} మధ్య ఉంటాయి. నిజమైన ఆటగాడు 100 లో {x} వేశాడు. {m} % నమూనా సరిపోతుందా?",
  "s5y":"{x} అనేది {lo}, {hi} మధ్య ఉంది","s5n":"{x} అనేది {lo}–{hi} బయట ఉంది","s5b":"మెరుగుదల: ఆటగాడి సొంత రేటు {x} % తో మెరుగైన నమూనా","a5y":"అవును, {x} నమూనాకు సరిపోతుంది","a5n":"లేదు: నమూనాను దాదాపు {x} % కి మార్చండి",
  "c.v0":"ప్రయత్నాలు","c.v1":"ప్రయోగాత్మక, సైద్ధాంతిక","c.v2":"యాదృచ్ఛిక అంకెల నమూనా","c.first":"మొదటి {m} ప్రయత్నాలు (బంగారు = లెక్కించినవి)","c.theory":"సిద్ధాంతం","c.trials":"ప్రయత్నాల సంఖ్య","c.exp":"ప్రయోగాత్మక","c.gap":"తేడా",
  "c.rule":"{a}–{b} = విజయం · {c}–{d} = వైఫల్యం","c.trial":"ప్రయత్నం {i}","c.count":"{n} లో {x} ప్రయత్నాలు లెక్కలోకి","c.none":"ఏదీ లేదు",
  "t7s":"ప్రోగ్రామ్‌లు జనకంతో యాదృచ్ఛిక విలువలు చేస్తాయి (యాదృచ్ఛికం(1, 6) లాగా); అనుకరణ అంటే వాస్తవంలో మనకు కావలసిన భాగాలనే ఉంచే అమూర్తం. చీటీలు తీయడం లేదా యాదృచ్ఛిక జనకం కూడా న్యాయమైన ఎంపిక విధానం.",
  "t8s":"నమూనా చెల్లుతుందా? దాని ఫలితాలను నిజ దత్తాంశంతో పోల్చు, తెలిసిన సందర్భాలతో పరీక్షించు, అది ఏం వదిలేస్తుందో రాయి. నమూనా పరికల్పనను దాని ఊహలు వాస్తవానికి సరిపోయినంతే పరీక్షిస్తుంది.",
  "q6s.0":"అనుకరణ ఆటగాడు 52 % వేస్తాడు కానీ నిజ ఆటగాడు 70 %. నువ్వు ఏం తనిఖీ చేయాలి?",
  "q6s.1":"న్యాయంగా కెప్టెన్‌ను ఎంచడానికి తరగతి యాదృచ్ఛిక సంఖ్యా జనకం ఎందుకు వాడవచ్చు?",
  "q6s.2":"ట్రాఫిక్ అనుకరణ వాతావరణాన్ని పట్టించుకోదు. దాని అంచనాలు ఎప్పుడు తప్పవచ్చు?",
  "s6sb":"నమూనా ఊహలు సందర్భానికి సరిపోతేనే అది ఉపయోగకరం.",
  "s6s":"నమూనాను వాస్తవంతో పోల్చి దాని ఊహలు చూడు.",
  "a6s.0":"నమూనాలో వాడిన సంభావ్యత (0.70 కావాలి)",
  "a6s.1":"ప్రతి విద్యార్థికి సమాన అవకాశం, ఎవరికీ పక్షపాతం లేదు",
  "a6s.2":"వర్షం లేదా పొగమంచు రోజుల్లో, వాటిని నమూనా వదిలేస్తుంది"
 },
 ta:{
   "sw.almost0":"கிட்டத்தட்ட 0 %","sw.almost100":"கிட்டத்தட்ட 100 %","sw.is":"=","sw.each.freethrow":"ஒவ்வோர் எறிதலும் உள்ளே விழும் வாய்ப்பு {P}% (100 இல் {P}).","sw.each.quiz":"ஒவ்வோர் ஊகமும் சரியாக இருக்கும் வாய்ப்பு {P}% (100 இல் {P}).","sw.each.lights":"ஒவ்வொரு விளக்கும் பச்சையாக இருக்கும் வாய்ப்பு {P}% (100 இல் {P}).","sw.each.donor":"ஒவ்வொரு தானம் செய்பவரும் O வகையாக இருக்கும் வாய்ப்பு {P}% (100 இல் {P}).","sw.trial1.freethrow":"ஒரு முயற்சி = 1 எறிதல்.","sw.trialN.freethrow":"ஒரு முயற்சி = {k} எறிதல்கள்.","sw.trial1.quiz":"ஒரு முயற்சி = 1 ஊகம்.","sw.trialN.quiz":"ஒரு முயற்சி = {k} ஊகங்கள்.","sw.trial1.lights":"ஒரு முயற்சி = 1 விளக்கு.","sw.trialN.lights":"ஒரு முயற்சி = {k} விளக்குகள்.","sw.trial1.donor":"ஒரு முயற்சி = 1 தானம் செய்பவர்.","sw.trialN.donor":"ஒரு முயற்சி = {k} தானம் செய்பவர்கள்.","sw.count.it":"அது வெற்றியானால் முயற்சி கணக்கில் வரும்.","sw.count.both":"இரண்டும் வெற்றியானால் முயற்சி கணக்கில் வரும்.","sw.count.all":"எல்லா {k} நிகழ்வுகளும் வெற்றியானால் முயற்சி கணக்கில் வரும்.","sw.count.least":"குறைந்தது ஒன்று வெற்றியானால் முயற்சி கணக்கில் வரும்.","sw.count.exactly":"சரியாக ஒன்று மட்டும் வெற்றியானால் முயற்சி கணக்கில் வரும்.","sw.idea":"<b>உருவகப்படுத்தல்</b> என்பது உண்மையில் செய்யாமல் சமவாய்ப்பு எண்களால் செய்வதுபோல் பாவனை செய்வது. பல முயற்சிகள் செய்து எண்ணுங்கள்: அந்தப் பங்கே <b>சோதனை</b> நிகழ்தகவு.","sw.th0":"கோட்பாடு: வாய்ப்புகளைப் பெருக்குங்கள், {ch} {e} <b>{PT}</b>.","sw.th1":"கோட்பாடு: 1 இலிருந்து எல்லாம் தோல்வியடையும் வாய்ப்பைக் கழியுங்கள்: 1 − {qq} {e} <b>{PT}</b>.","sw.thOne.freethrow":"கோட்பாடு: ஒரே எறிதல் என்றால் அது வெறும் {pr} = <b>{PT}</b>.","sw.thOne.quiz":"கோட்பாடு: ஒரே ஊகம் என்றால் அது வெறும் {pr} = <b>{PT}</b>.","sw.thOne.lights":"கோட்பாடு: ஒரே விளக்கு என்றால் அது வெறும் {pr} = <b>{PT}</b>.","sw.thOne.donor":"கோட்பாடு: ஒரே தானம் செய்பவர் என்றால் அது வெறும் {pr} = <b>{PT}</b>.","sw.th2":"கோட்பாடு: அந்த ஒரு வெற்றி {k} இடங்களில் எதிலும் இருக்கலாம்; ஒவ்வொரு வழிக்கும் வாய்ப்பு {pr} × {ch}. {k} × அது {e} <b>{PT}</b>.","sw.sim":"உருவகப்படுத்தல்: {n} முயற்சிகளில் {x} கணக்கில் வந்தன, எனவே {x} ÷ {n} {e} <b>{pe}</b>. கோட்பாட்டிலிருந்து வேறுபாடு {gap}.","sw.board.freethrow":"பலகை இப்படிச் செய்கிறது: ஒவ்வோர் எறிதலுக்கும் 00 முதல் 99 வரை ஒரு சமவாய்ப்பு இரண்டு இலக்க எண்ணைத் தேர்கிறது; 00 முதல் {d} வரை என்றால் வெற்றி (100 எண்களில் {P}).","sw.board.quiz":"பலகை இப்படிச் செய்கிறது: ஒவ்வோர் ஊகத்துக்கும் 00 முதல் 99 வரை ஒரு சமவாய்ப்பு இரண்டு இலக்க எண்ணைத் தேர்கிறது; 00 முதல் {d} வரை என்றால் வெற்றி (100 எண்களில் {P}).","sw.board.lights":"பலகை இப்படிச் செய்கிறது: ஒவ்வொரு விளக்குக்கும் 00 முதல் 99 வரை ஒரு சமவாய்ப்பு இரண்டு இலக்க எண்ணைத் தேர்கிறது; 00 முதல் {d} வரை என்றால் வெற்றி (100 எண்களில் {P}).","sw.board.donor":"பலகை இப்படிச் செய்கிறது: ஒவ்வொரு தானம் செய்பவருக்கும் 00 முதல் 99 வரை ஒரு சமவாய்ப்பு இரண்டு இலக்க எண்ணைத் தேர்கிறது; 00 முதல் {d} வரை என்றால் வெற்றி (100 எண்களில் {P}).","sw.view1":"10 முயற்சிகளுக்குப் பிறகு மதிப்பீடு {a}; {n} முயற்சிகளுக்குப் பிறகு அது {b}. அதிக முயற்சிகளில் ஏற்ற இறக்கம் குறைந்து, மதிப்பு கோட்பாட்டுக்கு அருகில் நிலைக்கிறது.","sw.view0":"பெட்டிகளின் ஒவ்வொரு வரிசையும் ஒரு முயற்சி; தங்கச் சட்டம் கணக்கில் வந்த முயற்சியைக் காட்டுகிறது.","sw.try":"முயன்று பாருங்கள்: முயற்சிகளின் எண்ணிக்கையை அதிகரியுங்கள். சோதனை மதிப்பு பொதுவாகக் கோட்பாட்டுக்கு அருகில் வரும்.",
  "name":"நிகழ்தகவு உருவகப்படுத்தல்: சோதனை, கோட்பாட்டு நிகழ்தகவு",
  "fsub":"சோதனை நிகழ்தகவு = கணக்கில் வந்த முயற்சிகள் ÷ எல்லா முயற்சிகளும்;  முயற்சிகள் கூடும்போது இது கோட்பாட்டு நிகழ்தகவுக்கு அருகில் வரும்",
  "idea":"நிகழ்தகவைக் கணக்கிடுவது கடினமானால் உருவகப்படுத்துங்கள்: சமவாய்ப்பு எண்களால் மாதிரி அமைத்து, பல முயற்சிகள் செய்து எண்ணுங்கள். அதிக முயற்சிகள் கோட்பாட்டு நிகழ்தகவுக்கு அருகிலான விடையைத் தரும்.",
  "p.v":"காட்சி","p.q":"முயற்சி எப்போது கணக்கில் வரும்","p.p":"ஒவ்வொரு முறையும் வெற்றி வாய்ப்பு","p.k":"ஒரு முயற்சியில் நிகழ்வுகள்","p.n":"முயற்சிகளின் எண்ணிக்கை",
  "q.0":"எல்லா நிகழ்வுகளும் வெற்றி","q.1":"குறைந்தது ஒன்று வெற்றி","q.2":"சரியாக ஒன்று வெற்றி",
  "ex.freethrow":"🏀 தொடர்ந்து இரண்டு தண்டனை எறிதல்கள்","ex.quiz":"📝 வினாடிவினாவில் ஊகித்தல்","ex.lights":"🚦 ஒவ்வொரு போக்குவரத்து விளக்கிலும் பச்சை","ex.donor":"🩸 O வகை இரத்த தானம் செய்பவர்கள்",
  "freethrow.what":"🏀 வீரரின் தண்டனை எறிதல்கள்: இரண்டும் உள்ளே?","quiz.what":"📝 4 விருப்ப வினாடிவினாவில் ஊகித்தல்: குறைந்தது ஒன்று சரியா?","lights.what":"🚦 3 போக்குவரத்து விளக்குகள்: எல்லாம் பச்சையா?","donor.what":"🩸 3 தானம் செய்பவர்கள்: எத்தனை பேர் O வகை?",
  "v.p":"ஒவ்வொரு முறையும் வாய்ப்பு","v.k":"ஒரு முயற்சியில் நிகழ்வுகள்","v.rule":"முயற்சி எப்போது கணக்கில்","v.n":"முயற்சிகள்","v.x":"கணக்கில் வந்த முயற்சிகள்","v.exp":"சோதனை நிகழ்தகவு","v.th":"கோட்பாட்டு நிகழ்தகவு","v.gap":"வேறுபாடு",
  "t1.freethrow":"மாதிரி: ஒவ்வொரு தண்டனை எறிதலும் {p} % வாய்ப்புடன் உள்ளே விழும்; ஒரு முயற்சி = {k} எறிதல்கள்; {rule} எனில் முயற்சி கணக்கில் வரும்.",
  "t1.quiz":"மாதிரி: ஒவ்வொரு ஊகமும் {p} % வாய்ப்புடன் சரி; ஒரு முயற்சி = {k} கேள்விகள்; {rule} எனில் முயற்சி கணக்கில் வரும்.",
  "t1.lights":"மாதிரி: ஒவ்வொரு விளக்கும் {p} % வாய்ப்புடன் பச்சை; ஒரு முயற்சி = {k} விளக்குகளைக் கடப்பது; {rule} எனில் முயற்சி கணக்கில் வரும்.",
  "t1.donor":"மாதிரி: ஒவ்வொரு தானம் செய்பவரும் {p} % வாய்ப்புடன் O வகை; ஒரு முயற்சி = {k} பேர்; {rule} எனில் முயற்சி கணக்கில் வரும்.",
  "t2":"{n} இல் {x} முயற்சிகள் கணக்கில் வந்தன: சோதனை நிகழ்தகவு {pe}, கோட்பாட்டு {pt} (வேறுபாடு {gap}).",
  "t3":"10 முயற்சிகளுக்குப் பின் மதிப்பீடு {c10}; {n} க்குப் பின் {pe}. அதிக முயற்சிகள் சோதனை மதிப்பைக் கோட்பாட்டு மதிப்புக்கு அருகில் கொண்டுவரும்.",
  "t4.0":"சிறு பெட்டிகளின் ஒவ்வொரு வரிசையும் ஒரு முயற்சி; தங்கச் சட்டம் கணக்கில் வந்த முயற்சியைக் குறிக்கும். சட்டங்களை எண்ணி முயற்சிகளின் எண்ணிக்கையால் வகுங்கள்.",
  "t4.1":"வரைபடம் தொடக்கத்தில் அதிகம் அலைகிறது, பின் புள்ளிக்கோட்டருகே நிலைபெறுகிறது: இதுவே பெரிய எண்களின் விதி.",
  "t4.2":"சமவாய்ப்பு இலக்கங்களால் வடிவமைப்பு: இரண்டு இலக்க எண் 00–{p1} = வெற்றி (100 இல் {p} எண்கள்), மற்றவை = தோல்வி. ஒவ்வொரு முயற்சிக்கும் {k} எண்களைப் படியுங்கள்.",
  "t5":"தரவால் மாதிரியைச் செம்மைப்படுத்துங்கள்: உண்மையான வீரர் 50 இல் 34 எறிதல்களை (68 %) போட்டால், வாய்ப்பை 68 % ஆக்கி மீண்டும் உருவகப்படுத்துங்கள்.",
  "t6":"இதே முறை — சமவாய்ப்பு முயற்சிகளை மீண்டும் செய்து எண்ணுதல் — பல பாடங்களில் பயன்படுகிறது: உயிரியலில் மரபுவழி, இயற்பியலில் கதிரியக்கச் சிதைவு, மருத்துவமனை வரிசைகள், போக்குவரத்துத் திட்டமிடல்.",
  "q1.freethrow":"பலகையில்: வீரர் {p} % தண்டனை எறிதல்களைப் போடுகிறார். {k} எறிதல்களுடன் பலகையின் விதிக்குக் கோட்பாட்டு வாய்ப்பைக் கண்டு, உருவகப்படுத்தலுடன் ({n} இல் {x} முயற்சிகள்) ஒப்பிடுக.",
  "q1.quiz":"பலகையில்: ஒவ்வொரு ஊகமும் {p} % வாய்ப்புடன் சரி. {k} கேள்விகளுடன் பலகையின் விதிக்குக் கோட்பாட்டு வாய்ப்பைக் கண்டு, உருவகப்படுத்தலுடன் ({n} இல் {x} முயற்சிகள்) ஒப்பிடுக.",
  "q1.lights":"பலகையில்: ஒவ்வொரு விளக்கும் {p} % வாய்ப்புடன் பச்சை. {k} விளக்குகளுடன் பலகையின் விதிக்குக் கோட்பாட்டு வாய்ப்பைக் கண்டு, உருவகப்படுத்தலுடன் ({n} இல் {x} முயற்சிகள்) ஒப்பிடுக.",
  "q1.donor":"பலகையில்: {p} % தானம் செய்பவர்கள் O வகை. {k} பேருடன் பலகையின் விதிக்குக் கோட்பாட்டு வாய்ப்பைக் கண்டு, உருவகப்படுத்தலுடன் ({n} இல் {x} முயற்சிகள்) ஒப்பிடுக.",
  "s1":"உருவகப்படுத்தலுக்கும் கோட்பாட்டுக்கும் வேறுபாடு: {gap}","a1":"கோட்பாடு {pt}, உருவகப்படுத்தல் {pe}",
  "q2":"ஒரு நிகழ்வின் வாய்ப்பு {p} %. இரண்டு இலக்கச் சமவாய்ப்பு எண்களால் உருவகப்படுத்தலை வடிவமைத்து, வரிசை {row} ஐப் பயன்படுத்துக. எத்தனை வெற்றிகள்?",
  "s2a":"00–{b} = வெற்றி, {c}–99 = தோல்வி","s2b":"வெற்றி வரம்பிலுள்ள எண்கள்: {x}","a2":"{x} வெற்றிகள்",
  "q3":"{n} உருவகப்படுத்திய முயற்சிகளில் {x} கணக்கில் வந்தன. சோதனை நிகழ்தகவைக் கண்டு, {N} முயற்சிகளில் எண்ணிக்கையைக் கணிக்க.","a3":"சுமார் {e} முயற்சிகள்",
  "q4":"ஒரு சுழல் அட்டை {p} % வாய்ப்புடன் சிவப்பில் நிற்கும். அது {k} முறை சுழற்றப்படுகிறது. குறைந்தது ஒருமுறை சிவப்பு வரும் வாய்ப்பைக் காண்க.",
  "q5":"{m} % வீரரின் உருவகப்படுத்தலில் 100 எறிதல்களில் உள்ளே விழுபவை பொதுவாக {lo} முதல் {hi} வரை. உண்மையான வீரர் 100 இல் {x} போட்டார். {m} % மாதிரி பொருந்துகிறதா?",
  "s5y":"{x}, {lo} க்கும் {hi} க்கும் இடையில்","s5n":"{x}, {lo}–{hi} க்கு வெளியே","s5b":"செம்மை: சிறந்த மாதிரி வீரரின் சொந்த விகிதமான {x} % ஐப் பயன்படுத்தும்","a5y":"ஆம், {x} மாதிரிக்குப் பொருந்துகிறது","a5n":"இல்லை: மாதிரியைச் சுமார் {x} % ஆக மாற்றுக",
  "c.v0":"முயற்சிகள்","c.v1":"சோதனை, கோட்பாட்டு","c.v2":"சமவாய்ப்பு இலக்க மாதிரி","c.first":"முதல் {m} முயற்சிகள் (தங்கம் = கணக்கில்)","c.theory":"கோட்பாடு","c.trials":"முயற்சிகளின் எண்ணிக்கை","c.exp":"சோதனை","c.gap":"வேறுபாடு",
  "c.rule":"{a}–{b} = வெற்றி · {c}–{d} = தோல்வி","c.trial":"முயற்சி {i}","c.count":"{n} இல் {x} முயற்சிகள் கணக்கில்","c.none":"எதுவும் இல்லை",
  "t7s":"நிரல்கள் உருவாக்கி கொண்டு சமவாய்ப்பு மதிப்புகளைத் தருகின்றன (சமவாய்ப்பு(1, 6) போல); உருவகப்படுத்தல் என்பது உண்மையில் நமக்குத் தேவையான பகுதிகளை மட்டும் வைக்கும் சுருக்கம். சீட்டுக் குலுக்கல் அல்லது சமவாய்ப்பு உருவாக்கி நியாயமான தேர்வு முறையும் கூட.",
  "t8s":"மாதிரியுரு செல்லுமா? அதன் விளைவுகளை உண்மைத் தரவுடன் ஒப்பிடு, தெரிந்த நிலைகளில் சோதி, அது எதை விடுகிறது எனப் பட்டியலிடு. அனுமானங்கள் உண்மையுடன் பொருந்தும் அளவுக்கே மாதிரியுரு கருதுகோளைச் சோதிக்கும்.",
  "q6s.0":"உருவக வீரர் 52 % போடுகிறார், உண்மை வீரர் 70 %. நீ எதைச் சோதிக்க வேண்டும்?",
  "q6s.1":"நியாயமாக அணித்தலைவரைத் தேர வகுப்பு ஏன் சமவாய்ப்பு எண் உருவாக்கியைப் பயன்படுத்தலாம்?",
  "q6s.2":"போக்குவரத்து உருவகப்படுத்தல் வானிலையைப் புறக்கணிக்கிறது. அதன் கணிப்புகள் எப்போது தவறலாம்?",
  "s6sb":"அனுமானங்கள் சூழலுக்குப் பொருந்தினால் மட்டுமே மாதிரியுரு பயனுள்ளது.",
  "s6s":"மாதிரியுருவை உண்மையுடன் ஒப்பிட்டு அதன் அனுமானங்களைப் பார்.",
  "a6s.0":"மாதிரியுருவில் பயன்படுத்திய நிகழ்தகவு (0.70 ஆக வேண்டும்)",
  "a6s.1":"ஒவ்வொருவருக்கும் சம வாய்ப்பு, யாருக்கும் சாதகம் இல்லை",
  "a6s.2":"மாதிரியுரு விடும் மழை அல்லது பனிமூட்ட நாட்களில்"
 },
 kn:{
   "sw.almost0":"ಸುಮಾರು 0 %","sw.almost100":"ಸುಮಾರು 100 %","sw.is":"=","sw.each.freethrow":"ಪ್ರತಿ ಥ್ರೋ ಒಳಗೆ ಬೀಳುವ ಅವಕಾಶ {P}% (100 ರಲ್ಲಿ {P}).","sw.each.quiz":"ಪ್ರತಿ ಊಹೆ ಸರಿಯಾಗುವ ಅವಕಾಶ {P}% (100 ರಲ್ಲಿ {P}).","sw.each.lights":"ಪ್ರತಿ ದೀಪ ಹಸಿರಾಗಿರುವ ಅವಕಾಶ {P}% (100 ರಲ್ಲಿ {P}).","sw.each.donor":"ಪ್ರತಿ ರಕ್ತದಾನಿ O ಗುಂಪಿನವರಾಗಿರುವ ಅವಕಾಶ {P}% (100 ರಲ್ಲಿ {P}).","sw.trial1.freethrow":"ಒಂದು ಪ್ರಯತ್ನ = 1 ಥ್ರೋ.","sw.trialN.freethrow":"ಒಂದು ಪ್ರಯತ್ನ = {k} ಥ್ರೋಗಳು.","sw.trial1.quiz":"ಒಂದು ಪ್ರಯತ್ನ = 1 ಊಹೆ.","sw.trialN.quiz":"ಒಂದು ಪ್ರಯತ್ನ = {k} ಊಹೆಗಳು.","sw.trial1.lights":"ಒಂದು ಪ್ರಯತ್ನ = 1 ದೀಪ.","sw.trialN.lights":"ಒಂದು ಪ್ರಯತ್ನ = {k} ದೀಪಗಳು.","sw.trial1.donor":"ಒಂದು ಪ್ರಯತ್ನ = 1 ರಕ್ತದಾನಿ.","sw.trialN.donor":"ಒಂದು ಪ್ರಯತ್ನ = {k} ರಕ್ತದಾನಿಗಳು.","sw.count.it":"ಅದು ಯಶಸ್ವಿಯಾದರೆ ಪ್ರಯತ್ನವನ್ನು ಎಣಿಸುತ್ತೇವೆ.","sw.count.both":"ಎರಡೂ ಯಶಸ್ವಿಯಾದರೆ ಪ್ರಯತ್ನವನ್ನು ಎಣಿಸುತ್ತೇವೆ.","sw.count.all":"ಎಲ್ಲಾ {k} ಘಟನೆಗಳೂ ಯಶಸ್ವಿಯಾದರೆ ಪ್ರಯತ್ನವನ್ನು ಎಣಿಸುತ್ತೇವೆ.","sw.count.least":"ಕನಿಷ್ಠ ಒಂದು ಯಶಸ್ವಿಯಾದರೆ ಪ್ರಯತ್ನವನ್ನು ಎಣಿಸುತ್ತೇವೆ.","sw.count.exactly":"ನಿಖರವಾಗಿ ಒಂದು ಮಾತ್ರ ಯಶಸ್ವಿಯಾದರೆ ಪ್ರಯತ್ನವನ್ನು ಎಣಿಸುತ್ತೇವೆ.","sw.idea":"<b>ಅನುಕರಣೆ</b> ಎಂದರೆ ನಿಜವಾಗಿ ಮಾಡದೆ ಯಾದೃಚ್ಛಿಕ ಸಂಖ್ಯೆಗಳಿಂದ ಮಾಡಿದಂತೆ ನಟಿಸುವುದು. ಅನೇಕ ಪ್ರಯತ್ನಗಳನ್ನು ನಡೆಸಿ ಎಣಿಸಿ: ಆ ಪಾಲೇ <b>ಪ್ರಾಯೋಗಿಕ</b> ಸಂಭವನೀಯತೆ.","sw.th0":"ಸಿದ್ಧಾಂತ: ಅವಕಾಶಗಳನ್ನು ಗುಣಿಸಿ, {ch} {e} <b>{PT}</b>.","sw.th1":"ಸಿದ್ಧಾಂತ: 1 ರಿಂದ ಎಲ್ಲವೂ ವಿಫಲವಾಗುವ ಅವಕಾಶವನ್ನು ಕಳೆಯಿರಿ: 1 − {qq} {e} <b>{PT}</b>.","sw.thOne.freethrow":"ಸಿದ್ಧಾಂತ: ಒಂದೇ ಥ್ರೋ ಆದರೆ ಅದು ಕೇವಲ {pr} = <b>{PT}</b>.","sw.thOne.quiz":"ಸಿದ್ಧಾಂತ: ಒಂದೇ ಊಹೆ ಆದರೆ ಅದು ಕೇವಲ {pr} = <b>{PT}</b>.","sw.thOne.lights":"ಸಿದ್ಧಾಂತ: ಒಂದೇ ದೀಪ ಆದರೆ ಅದು ಕೇವಲ {pr} = <b>{PT}</b>.","sw.thOne.donor":"ಸಿದ್ಧಾಂತ: ಒಬ್ಬನೇ ರಕ್ತದಾನಿ ಆದರೆ ಅದು ಕೇವಲ {pr} = <b>{PT}</b>.","sw.th2":"ಸಿದ್ಧಾಂತ: ಆ ಒಂದು ಯಶಸ್ಸು {k} ಸ್ಥಾನಗಳಲ್ಲಿ ಯಾವುದರಲ್ಲಾದರೂ ಇರಬಹುದು; ಪ್ರತಿ ರೀತಿಗೆ ಅವಕಾಶ {pr} × {ch}. {k} × ಅದು {e} <b>{PT}</b>.","sw.sim":"ಅನುಕರಣೆ: {n} ಪ್ರಯತ್ನಗಳಲ್ಲಿ {x} ಎಣಿಕೆಗೆ ಬಂದವು, ಆದ್ದರಿಂದ {x} ÷ {n} {e} <b>{pe}</b>. ಸಿದ್ಧಾಂತದಿಂದ ವ್ಯತ್ಯಾಸ {gap}.","sw.board.freethrow":"ಬೋರ್ಡ್ ಹೀಗೆ ಮಾಡುತ್ತದೆ: ಪ್ರತಿ ಥ್ರೋಗೆ 00 ರಿಂದ 99 ರವರೆಗಿನ ಒಂದು ಯಾದೃಚ್ಛಿಕ ಎರಡಂಕಿ ಸಂಖ್ಯೆಯನ್ನು ಆರಿಸುತ್ತದೆ; 00 ರಿಂದ {d} ರವರೆಗೆ ಬಂದರೆ ಯಶಸ್ಸು (100 ಸಂಖ್ಯೆಗಳಲ್ಲಿ {P}).","sw.board.quiz":"ಬೋರ್ಡ್ ಹೀಗೆ ಮಾಡುತ್ತದೆ: ಪ್ರತಿ ಊಹೆಗೆ 00 ರಿಂದ 99 ರವರೆಗಿನ ಒಂದು ಯಾದೃಚ್ಛಿಕ ಎರಡಂಕಿ ಸಂಖ್ಯೆಯನ್ನು ಆರಿಸುತ್ತದೆ; 00 ರಿಂದ {d} ರವರೆಗೆ ಬಂದರೆ ಯಶಸ್ಸು (100 ಸಂಖ್ಯೆಗಳಲ್ಲಿ {P}).","sw.board.lights":"ಬೋರ್ಡ್ ಹೀಗೆ ಮಾಡುತ್ತದೆ: ಪ್ರತಿ ದೀಪಕ್ಕೆ 00 ರಿಂದ 99 ರವರೆಗಿನ ಒಂದು ಯಾದೃಚ್ಛಿಕ ಎರಡಂಕಿ ಸಂಖ್ಯೆಯನ್ನು ಆರಿಸುತ್ತದೆ; 00 ರಿಂದ {d} ರವರೆಗೆ ಬಂದರೆ ಯಶಸ್ಸು (100 ಸಂಖ್ಯೆಗಳಲ್ಲಿ {P}).","sw.board.donor":"ಬೋರ್ಡ್ ಹೀಗೆ ಮಾಡುತ್ತದೆ: ಪ್ರತಿ ರಕ್ತದಾನಿಗೆ 00 ರಿಂದ 99 ರವರೆಗಿನ ಒಂದು ಯಾದೃಚ್ಛಿಕ ಎರಡಂಕಿ ಸಂಖ್ಯೆಯನ್ನು ಆರಿಸುತ್ತದೆ; 00 ರಿಂದ {d} ರವರೆಗೆ ಬಂದರೆ ಯಶಸ್ಸು (100 ಸಂಖ್ಯೆಗಳಲ್ಲಿ {P}).","sw.view1":"10 ಪ್ರಯತ್ನಗಳ ನಂತರ ಅಂದಾಜು {a}; {n} ಪ್ರಯತ್ನಗಳ ನಂತರ ಅದು {b}. ಹೆಚ್ಚು ಪ್ರಯತ್ನಗಳಲ್ಲಿ ಏರಿಳಿತ ಕಡಿಮೆಯಾಗಿ, ಬೆಲೆ ಸಿದ್ಧಾಂತದ ಹತ್ತಿರ ನೆಲೆಸುತ್ತದೆ.","sw.view0":"ಪೆಟ್ಟಿಗೆಗಳ ಪ್ರತಿ ಸಾಲು ಒಂದು ಪ್ರಯತ್ನ; ಚಿನ್ನದ ಚೌಕಟ್ಟು ಎಣಿಕೆಗೆ ಬಂದ ಪ್ರಯತ್ನವನ್ನು ತೋರಿಸುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಪ್ರಯತ್ನಗಳ ಸಂಖ್ಯೆ ಹೆಚ್ಚಿಸಿ. ಪ್ರಾಯೋಗಿಕ ಬೆಲೆ ಸಾಮಾನ್ಯವಾಗಿ ಸಿದ್ಧಾಂತಕ್ಕೆ ಹತ್ತಿರವಾಗುತ್ತದೆ.",
  "name":"ಸಂಭವನೀಯತೆ ಅನುಕರಣೆ: ಪ್ರಾಯೋಗಿಕ ಮತ್ತು ಸೈದ್ಧಾಂತಿಕ",
  "fsub":"ಪ್ರಾಯೋಗಿಕ ಸಂಭವನೀಯತೆ = ಎಣಿಸಿದ ಪ್ರಯತ್ನಗಳು ÷ ಎಲ್ಲ ಪ್ರಯತ್ನಗಳು;  ಪ್ರಯತ್ನಗಳು ಹೆಚ್ಚಾದಂತೆ ಇದು ಸೈದ್ಧಾಂತಿಕ ಸಂಭವನೀಯತೆಗೆ ಹತ್ತಿರವಾಗುತ್ತದೆ",
  "idea":"ಸಂಭವನೀಯತೆ ಲೆಕ್ಕಿಸುವುದು ಕಷ್ಟವಾದರೆ ಅನುಕರಿಸಿ: ಯಾದೃಚ್ಛಿಕ ಸಂಖ್ಯೆಗಳಿಂದ ಮಾದರಿ ಮಾಡಿ, ಅನೇಕ ಪ್ರಯತ್ನಗಳನ್ನು ನಡೆಸಿ ಎಣಿಸಿ. ಹೆಚ್ಚು ಪ್ರಯತ್ನಗಳು ಸೈದ್ಧಾಂತಿಕ ಸಂಭವನೀಯತೆಗೆ ಹತ್ತಿರದ ಉತ್ತರ ಕೊಡುತ್ತವೆ.",
  "p.v":"ನೋಟ","p.q":"ಪ್ರಯತ್ನವನ್ನು ಯಾವಾಗ ಎಣಿಸಬೇಕು","p.p":"ಪ್ರತಿ ಬಾರಿ ಯಶಸ್ಸಿನ ಅವಕಾಶ","p.k":"ಒಂದು ಪ್ರಯತ್ನದಲ್ಲಿ ಘಟನೆಗಳು","p.n":"ಪ್ರಯತ್ನಗಳ ಸಂಖ್ಯೆ",
  "q.0":"ಪ್ರತಿ ಘಟನೆಯೂ ಯಶಸ್ವಿ","q.1":"ಕನಿಷ್ಠ ಒಂದು ಯಶಸ್ವಿ","q.2":"ನಿಖರವಾಗಿ ಒಂದು ಯಶಸ್ವಿ",
  "ex.freethrow":"🏀 ಸತತ ಎರಡು ಫ್ರೀ ಥ್ರೋಗಳು","ex.quiz":"📝 ರಸಪ್ರಶ್ನೆಯಲ್ಲಿ ಊಹೆ","ex.lights":"🚦 ಪ್ರತಿ ಸಂಚಾರ ದೀಪದಲ್ಲೂ ಹಸಿರು","ex.donor":"🩸 O ಗುಂಪಿನ ರಕ್ತದಾನಿಗಳು",
  "freethrow.what":"🏀 ಆಟಗಾರನ ಫ್ರೀ ಥ್ರೋಗಳು: ಎರಡೂ ಒಳಗೆ?","quiz.what":"📝 4 ಆಯ್ಕೆಯ ರಸಪ್ರಶ್ನೆಯಲ್ಲಿ ಊಹೆ: ಕನಿಷ್ಠ ಒಂದು ಸರಿಯೇ?","lights.what":"🚦 3 ಸಂಚಾರ ದೀಪಗಳು: ಎಲ್ಲವೂ ಹಸಿರೇ?","donor.what":"🩸 3 ರಕ್ತದಾನಿಗಳು: ಎಷ್ಟು ಜನ O ಗುಂಪು?",
  "v.p":"ಪ್ರತಿ ಬಾರಿ ಅವಕಾಶ","v.k":"ಪ್ರತಿ ಪ್ರಯತ್ನದ ಘಟನೆಗಳು","v.rule":"ಪ್ರಯತ್ನವನ್ನು ಯಾವಾಗ ಎಣಿಸಬೇಕು","v.n":"ಪ್ರಯತ್ನಗಳು","v.x":"ಎಣಿಸಿದ ಪ್ರಯತ್ನಗಳು","v.exp":"ಪ್ರಾಯೋಗಿಕ ಸಂಭವನೀಯತೆ","v.th":"ಸೈದ್ಧಾಂತಿಕ ಸಂಭವನೀಯತೆ","v.gap":"ವ್ಯತ್ಯಾಸ",
  "t1.freethrow":"ಮಾದರಿ: ಪ್ರತಿ ಫ್ರೀ ಥ್ರೋ {p} % ಅವಕಾಶದೊಂದಿಗೆ ಒಳಗೆ ಹೋಗುತ್ತದೆ; ಒಂದು ಪ್ರಯತ್ನ = {k} ಥ್ರೋಗಳು; {rule} ಆದಾಗ ಪ್ರಯತ್ನವನ್ನು ಎಣಿಸುತ್ತೇವೆ.",
  "t1.quiz":"ಮಾದರಿ: ಪ್ರತಿ ಊಹೆ {p} % ಅವಕಾಶದೊಂದಿಗೆ ಸರಿ; ಒಂದು ಪ್ರಯತ್ನ = {k} ಪ್ರಶ್ನೆಗಳು; {rule} ಆದಾಗ ಪ್ರಯತ್ನವನ್ನು ಎಣಿಸುತ್ತೇವೆ.",
  "t1.lights":"ಮಾದರಿ: ಪ್ರತಿ ದೀಪ {p} % ಅವಕಾಶದೊಂದಿಗೆ ಹಸಿರು; ಒಂದು ಪ್ರಯತ್ನ = {k} ದೀಪಗಳನ್ನು ದಾಟುವುದು; {rule} ಆದಾಗ ಪ್ರಯತ್ನವನ್ನು ಎಣಿಸುತ್ತೇವೆ.",
  "t1.donor":"ಮಾದರಿ: ಪ್ರತಿ ರಕ್ತದಾನಿ {p} % ಅವಕಾಶದೊಂದಿಗೆ O ಗುಂಪು; ಒಂದು ಪ್ರಯತ್ನ = {k} ದಾನಿಗಳು; {rule} ಆದಾಗ ಪ್ರಯತ್ನವನ್ನು ಎಣಿಸುತ್ತೇವೆ.",
  "t2":"{n} ರಲ್ಲಿ {x} ಪ್ರಯತ್ನಗಳು ಎಣಿಕೆಗೆ ಬಂದವು: ಪ್ರಾಯೋಗಿಕ ಸಂಭವನೀಯತೆ {pe}, ಸೈದ್ಧಾಂತಿಕ {pt} (ವ್ಯತ್ಯಾಸ {gap}).",
  "t3":"10 ಪ್ರಯತ್ನಗಳ ನಂತರ ಅಂದಾಜು {c10}; {n} ನಂತರ {pe}. ಹೆಚ್ಚು ಪ್ರಯತ್ನಗಳು ಪ್ರಾಯೋಗಿಕ ಮೌಲ್ಯವನ್ನು ಸೈದ್ಧಾಂತಿಕಕ್ಕೆ ಹತ್ತಿರ ತರುತ್ತವೆ.",
  "t4.0":"ಸಣ್ಣ ಪೆಟ್ಟಿಗೆಗಳ ಪ್ರತಿ ಸಾಲು ಒಂದು ಪ್ರಯತ್ನ; ಚಿನ್ನದ ಚೌಕಟ್ಟು ಎಣಿಸಿದ ಪ್ರಯತ್ನವನ್ನು ಗುರುತಿಸುತ್ತದೆ. ಚೌಕಟ್ಟುಗಳನ್ನು ಎಣಿಸಿ ಪ್ರಯತ್ನಗಳ ಸಂಖ್ಯೆಯಿಂದ ಭಾಗಿಸಿ.",
  "t4.1":"ನಕ್ಷೆ ಮೊದಲು ತುಂಬಾ ಅಲುಗಾಡುತ್ತದೆ, ನಂತರ ಚುಕ್ಕೆ ರೇಖೆಯ ಬಳಿ ನೆಲೆಸುತ್ತದೆ: ಇದೇ ದೊಡ್ಡ ಸಂಖ್ಯೆಗಳ ನಿಯಮ.",
  "t4.2":"ಯಾದೃಚ್ಛಿಕ ಅಂಕಿಗಳಿಂದ ವಿನ್ಯಾಸ: ಎರಡಂಕಿ ಸಂಖ್ಯೆ 00–{p1} = ಯಶಸ್ಸು (100 ರಲ್ಲಿ {p} ಸಂಖ್ಯೆಗಳು), ಉಳಿದವು = ವೈಫಲ್ಯ. ಪ್ರತಿ ಪ್ರಯತ್ನಕ್ಕೆ {k} ಸಂಖ್ಯೆಗಳನ್ನು ಓದಿ.",
  "t5":"ದತ್ತಾಂಶದಿಂದ ಮಾದರಿ ಸುಧಾರಿಸಿ: ನಿಜವಾದ ಆಟಗಾರ 50 ರಲ್ಲಿ 34 ಥ್ರೋ (68 %) ಹಾಕಿದರೆ, ಅವಕಾಶವನ್ನು 68 % ಮಾಡಿ ಅನುಕರಣೆ ಮತ್ತೆ ನಡೆಸಿ.",
  "t6":"ಇದೇ ವಿಧಾನ — ಯಾದೃಚ್ಛಿಕ ಪ್ರಯತ್ನಗಳನ್ನು ಪುನರಾವರ್ತಿಸಿ ಎಣಿಸುವುದು — ಹಲವು ವಿಷಯಗಳಲ್ಲಿ ಬಳಕೆಯಾಗುತ್ತದೆ: ಜೀವಶಾಸ್ತ್ರದಲ್ಲಿ ಅನುವಂಶೀಯತೆ, ಭೌತಶಾಸ್ತ್ರದಲ್ಲಿ ವಿಕಿರಣಶೀಲ ಕ್ಷಯ, ಆಸ್ಪತ್ರೆಯ ಸಾಲುಗಳು, ಸಂಚಾರ ಯೋಜನೆ.",
  "q1.freethrow":"ಫಲಕದಲ್ಲಿ: ಆಟಗಾರ {p} % ಫ್ರೀ ಥ್ರೋ ಹಾಕುತ್ತಾನೆ. {k} ಥ್ರೋಗಳೊಂದಿಗೆ ಫಲಕದ ನಿಯಮದ ಸೈದ್ಧಾಂತಿಕ ಅವಕಾಶ ಕಂಡುಹಿಡಿದು ಅನುಕರಣೆಯೊಂದಿಗೆ ({n} ರಲ್ಲಿ {x} ಪ್ರಯತ್ನಗಳು) ಹೋಲಿಸಿ.",
  "q1.quiz":"ಫಲಕದಲ್ಲಿ: ಪ್ರತಿ ಊಹೆ {p} % ಅವಕಾಶದೊಂದಿಗೆ ಸರಿ. {k} ಪ್ರಶ್ನೆಗಳೊಂದಿಗೆ ಫಲಕದ ನಿಯಮದ ಸೈದ್ಧಾಂತಿಕ ಅವಕಾಶ ಕಂಡುಹಿಡಿದು ಅನುಕರಣೆಯೊಂದಿಗೆ ({n} ರಲ್ಲಿ {x} ಪ್ರಯತ್ನಗಳು) ಹೋಲಿಸಿ.",
  "q1.lights":"ಫಲಕದಲ್ಲಿ: ಪ್ರತಿ ದೀಪ {p} % ಅವಕಾಶದೊಂದಿಗೆ ಹಸಿರು. {k} ದೀಪಗಳೊಂದಿಗೆ ಫಲಕದ ನಿಯಮದ ಸೈದ್ಧಾಂತಿಕ ಅವಕಾಶ ಕಂಡುಹಿಡಿದು ಅನುಕರಣೆಯೊಂದಿಗೆ ({n} ರಲ್ಲಿ {x} ಪ್ರಯತ್ನಗಳು) ಹೋಲಿಸಿ.",
  "q1.donor":"ಫಲಕದಲ್ಲಿ: {p} % ರಕ್ತದಾನಿಗಳು O ಗುಂಪು. {k} ದಾನಿಗಳೊಂದಿಗೆ ಫಲಕದ ನಿಯಮದ ಸೈದ್ಧಾಂತಿಕ ಅವಕಾಶ ಕಂಡುಹಿಡಿದು ಅನುಕರಣೆಯೊಂದಿಗೆ ({n} ರಲ್ಲಿ {x} ಪ್ರಯತ್ನಗಳು) ಹೋಲಿಸಿ.",
  "s1":"ಅನುಕರಣೆ ಮತ್ತು ಸಿದ್ಧಾಂತದ ವ್ಯತ್ಯಾಸ: {gap}","a1":"ಸಿದ್ಧಾಂತ {pt}, ಅನುಕರಣೆ {pe}",
  "q2":"ಒಂದು ಘಟನೆಯ ಅವಕಾಶ {p} %. ಎರಡಂಕಿ ಯಾದೃಚ್ಛಿಕ ಸಂಖ್ಯೆಗಳಿಂದ ಅನುಕರಣೆ ವಿನ್ಯಾಸಗೊಳಿಸಿ, ನಂತರ ಸಾಲು {row} ಬಳಸಿ. ಎಷ್ಟು ಯಶಸ್ಸುಗಳು?",
  "s2a":"00–{b} = ಯಶಸ್ಸು, {c}–99 = ವೈಫಲ್ಯ","s2b":"ಯಶಸ್ಸಿನ ವ್ಯಾಪ್ತಿಯ ಸಂಖ್ಯೆಗಳು: {x}","a2":"{x} ಯಶಸ್ಸುಗಳು",
  "q3":"{n} ಅನುಕರಿಸಿದ ಪ್ರಯತ್ನಗಳಲ್ಲಿ {x} ಎಣಿಕೆಗೆ ಬಂದವು. ಪ್ರಾಯೋಗಿಕ ಸಂಭವನೀಯತೆ ಕಂಡುಹಿಡಿದು {N} ಪ್ರಯತ್ನಗಳಲ್ಲಿ ಎಣಿಕೆ ಅಂದಾಜಿಸಿ.","a3":"ಸುಮಾರು {e} ಪ್ರಯತ್ನಗಳು",
  "q4":"ಒಂದು ತಿರುಗುಚಕ್ರ {p} % ಅವಕಾಶದೊಂದಿಗೆ ಕೆಂಪಿನಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ. ಅದನ್ನು {k} ಬಾರಿ ತಿರುಗಿಸಲಾಗುತ್ತದೆ. ಕನಿಷ್ಠ ಒಮ್ಮೆ ಕೆಂಪು ಬರುವ ಅವಕಾಶ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"{m} % ಆಟಗಾರನ ಅನುಕರಣೆಯಲ್ಲಿ 100 ಥ್ರೋಗಳಲ್ಲಿ ಒಳಗೆ ಹೋಗುವವು ಸಾಮಾನ್ಯವಾಗಿ {lo} ರಿಂದ {hi} ನಡುವೆ. ನಿಜವಾದ ಆಟಗಾರ 100 ರಲ್ಲಿ {x} ಹಾಕಿದ. {m} % ಮಾದರಿ ಹೊಂದುತ್ತದೆಯೇ?",
  "s5y":"{x}, {lo} ಮತ್ತು {hi} ನಡುವೆ ಇದೆ","s5n":"{x}, {lo}–{hi} ಹೊರಗೆ ಇದೆ","s5b":"ಸುಧಾರಣೆ: ಉತ್ತಮ ಮಾದರಿ ಆಟಗಾರನ ಸ್ವಂತ ದರ {x} % ಬಳಸುತ್ತದೆ","a5y":"ಹೌದು, {x} ಮಾದರಿಗೆ ಹೊಂದುತ್ತದೆ","a5n":"ಇಲ್ಲ: ಮಾದರಿಯನ್ನು ಸುಮಾರು {x} % ಗೆ ಬದಲಿಸಿ",
  "c.v0":"ಪ್ರಯತ್ನಗಳು","c.v1":"ಪ್ರಾಯೋಗಿಕ ಮತ್ತು ಸೈದ್ಧಾಂತಿಕ","c.v2":"ಯಾದೃಚ್ಛಿಕ ಅಂಕಿ ಮಾದರಿ","c.first":"ಮೊದಲ {m} ಪ್ರಯತ್ನಗಳು (ಚಿನ್ನ = ಎಣಿಸಿದ್ದು)","c.theory":"ಸಿದ್ಧಾಂತ","c.trials":"ಪ್ರಯತ್ನಗಳ ಸಂಖ್ಯೆ","c.exp":"ಪ್ರಾಯೋಗಿಕ","c.gap":"ವ್ಯತ್ಯಾಸ",
  "c.rule":"{a}–{b} = ಯಶಸ್ಸು · {c}–{d} = ವೈಫಲ್ಯ","c.trial":"ಪ್ರಯತ್ನ {i}","c.count":"{n} ರಲ್ಲಿ {x} ಪ್ರಯತ್ನಗಳು ಎಣಿಕೆಗೆ","c.none":"ಯಾವುದೂ ಇಲ್ಲ",
  "t7s":"ಪ್ರೋಗ್ರಾಂಗಳು ಜನಕದಿಂದ ಯಾದೃಚ್ಛಿಕ ಮೌಲ್ಯ ಮಾಡುತ್ತವೆ (ಯಾದೃಚ್ಛಿಕ(1, 6) ಹಾಗೆ); ಅನುಕರಣೆ ಎಂದರೆ ವಾಸ್ತವದ ಬೇಕಾದ ಭಾಗ ಮಾತ್ರ ಉಳಿಸುವ ಅಮೂರ್ತತೆ. ಚೀಟಿ ಎತ್ತುವುದು ಅಥವಾ ಯಾದೃಚ್ಛಿಕ ಜನಕವೂ ನ್ಯಾಯಯುತ ಆಯ್ಕೆಯ ವಿಧಾನ.",
  "t8s":"ಮಾದರಿ ಮಾನ್ಯವೇ? ಅದರ ಫಲಿತಾಂಶವನ್ನು ನಿಜ ದತ್ತಾಂಶದೊಂದಿಗೆ ಹೋಲಿಸು, ತಿಳಿದ ಸಂದರ್ಭಗಳಲ್ಲಿ ಪರೀಕ್ಷಿಸು, ಅದು ಏನನ್ನು ಬಿಡುತ್ತದೆ ಎಂದು ಬರೆ. ಊಹೆಗಳು ವಾಸ್ತವಕ್ಕೆ ಹೊಂದುವಷ್ಟೇ ಮಾದರಿ ಪರಿಕಲ್ಪನೆಯನ್ನು ಪರೀಕ್ಷಿಸುತ್ತದೆ.",
  "q6s.0":"ಅನುಕರಿಸಿದ ಆಟಗಾರ 52 % ಹಾಕುತ್ತಾನೆ ಆದರೆ ನಿಜ ಆಟಗಾರ 70 %. ನೀನು ಏನು ಪರಿಶೀಲಿಸಬೇಕು?",
  "q6s.1":"ನ್ಯಾಯಯುತ ನಾಯಕ ಆಯ್ಕೆಗೆ ತರಗತಿ ಯಾದೃಚ್ಛಿಕ ಸಂಖ್ಯಾ ಜನಕ ಏಕೆ ಬಳಸಬಹುದು?",
  "q6s.2":"ಸಂಚಾರ ಅನುಕರಣೆ ಹವಾಮಾನ ಕಡೆಗಣಿಸುತ್ತದೆ. ಅದರ ಊಹೆ ಯಾವಾಗ ತಪ್ಪಬಹುದು?",
  "s6sb":"ಊಹೆಗಳು ಸಂದರ್ಭಕ್ಕೆ ಹೊಂದಿದಾಗ ಮಾತ್ರ ಮಾದರಿ ಉಪಯುಕ್ತ.",
  "s6s":"ಮಾದರಿಯನ್ನು ವಾಸ್ತವದೊಂದಿಗೆ ಹೋಲಿಸಿ ಅದರ ಊಹೆ ನೋಡು.",
  "a6s.0":"ಮಾದರಿಯಲ್ಲಿ ಬಳಸಿದ ಸಂಭವನೀಯತೆ (0.70 ಆಗಬೇಕು)",
  "a6s.1":"ಪ್ರತಿ ವಿದ್ಯಾರ್ಥಿಗೆ ಸಮ ಅವಕಾಶ, ಯಾರಿಗೂ ಪಕ್ಷಪಾತವಿಲ್ಲ",
  "a6s.2":"ಮಾದರಿ ಬಿಡುವ ಮಳೆ ಅಥವಾ ಮಂಜಿನ ದಿನಗಳಲ್ಲಿ"
 }
},
kw:{
  en:{law:["simulation","simulate","monte carlo","experimental probability","theoretical probability","random digits","random numbers","trials"],
    ex:{freethrow:["free throws","basketball"],quiz:["quiz","guessing"],lights:["traffic light","green light"],donor:["blood donor","donors","type o"]},
    vtr:["trials view"],vgr:["graph","experimental vs theoretical"],vdig:["random digits","digit table","random number table"],
    qall:["in a row","both","all green","every"],qany:["at least one"],qone:["exactly one"],trialw:["trials","times"],evw:["shots","questions","lights","donors","events","in a row"],param:{n:["trials"]}},
  es:{law:["simulación","simular","probabilidad experimental","probabilidad teórica","dígitos aleatorios","números aleatorios","ensayos"],
    ex:{freethrow:["tiros libres","baloncesto"],quiz:["examen tipo test","adivinando"],lights:["semáforo","semáforos"],donor:["donantes","donante de sangre"]},
    vtr:["ensayos"],vgr:["gráfica"],vdig:["dígitos aleatorios"],qall:["seguidos","todos"],qany:["al menos una","al menos uno"],qone:["exactamente uno"],trialw:["ensayos","veces"],evw:["tiros","preguntas","semáforos","donantes"],param:{n:["ensayos"]}},
  hi:{law:["अनुकरण","प्रायोगिक प्रायिकता","सैद्धांतिक प्रायिकता","यादृच्छिक अंक"],
    ex:{freethrow:["फ्री थ्रो","बास्केटबॉल"],quiz:["प्रश्नोत्तरी"],lights:["ट्रैफ़िक लाइट"],donor:["रक्तदाता"]},
    vtr:[],vgr:["आलेख"],vdig:["यादृच्छिक अंकों"],qall:["दोनों","हर एक"],qany:["कम से कम एक"],qone:["ठीक एक"],trialw:["परीक्षण"],evw:["थ्रो","प्रश्न","लाइटें","रक्तदाता"],param:{n:["परीक्षण"]}},
  te:{law:["అనుకరణ","ప్రయోగాత్మక సంభావ్యత","సైద్ధాంతిక సంభావ్యత","యాదృచ్ఛిక అంకె"],
    ex:{freethrow:["ఫ్రీ త్రో","బాస్కెట్‌బాల్"],quiz:["క్విజ్"],lights:["ట్రాఫిక్ లైట్"],donor:["రక్తదాత"]},
    vtr:[],vgr:["గ్రాఫ్"],vdig:["యాదృచ్ఛిక అంకెల"],qall:["రెండూ","అన్నీ"],qany:["కనీసం ఒకటి"],qone:["సరిగ్గా ఒకటి"],trialw:["ప్రయత్నాలు"],evw:["త్రోలు","ప్రశ్నలు","లైట్లు","రక్తదాతలు"],param:{n:["ప్రయత్నాలు"]}},
  ta:{law:["உருவகப்படுத்த","சோதனை நிகழ்தகவு","கோட்பாட்டு நிகழ்தகவு","சமவாய்ப்பு இலக்க"],
    ex:{freethrow:["தண்டனை எறிதல்","கூடைப்பந்து"],quiz:["வினாடிவினா"],lights:["போக்குவரத்து விளக்கு"],donor:["இரத்த தானம்"]},
    vtr:[],vgr:["வரைபடம்"],vdig:["சமவாய்ப்பு இலக்க"],qall:["இரண்டும்","எல்லாம்"],qany:["குறைந்தது ஒன்று"],qone:["சரியாக ஒருவர்","சரியாக ஒன்று"],trialw:["முயற்சிகள்"],evw:["எறிதல்கள்","கேள்விகள்","விளக்குகள்"],param:{n:["முயற்சி"]}},
  kn:{law:["ಅನುಕರಣೆ","ಪ್ರಾಯೋಗಿಕ ಸಂಭವನೀಯತೆ","ಸೈದ್ಧಾಂತಿಕ ಸಂಭವನೀಯತೆ","ಯಾದೃಚ್ಛಿಕ ಅಂಕಿ"],
    ex:{freethrow:["ಫ್ರೀ ಥ್ರೋ","ಬ್ಯಾಸ್ಕೆಟ್‌ಬಾಲ್"],quiz:["ರಸಪ್ರಶ್ನೆ"],lights:["ಸಂಚಾರ ದೀಪ","ಟ್ರಾಫಿಕ್ ಲೈಟ್"],donor:["ರಕ್ತದಾನಿ"]},
    vtr:[],vgr:["ನಕ್ಷೆ"],vdig:["ಯಾದೃಚ್ಛಿಕ ಅಂಕಿ"],qall:["ಎರಡೂ","ಎಲ್ಲವೂ"],qany:["ಕನಿಷ್ಠ ಒಂದು"],qone:["ನಿಖರವಾಗಿ ಒಂದು"],trialw:["ಪ್ರಯತ್ನಗಳು"],evw:["ಥ್ರೋ","ಪ್ರಶ್ನೆಗಳು","ದೀಪಗಳು","ದಾನಿಗಳು"],param:{n:["ಪ್ರಯತ್ನ"]}}
}
});
})(window.TB);
