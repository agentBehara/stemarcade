// Random Variables & Expected Value — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='randomvar', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// the distribution: the special outcome (value v, probability p %) plus the example's other outcomes sharing the rest in fixed proportions
function dist(p,ex){ const P=clamp(p.p,0,100)/100, W=ex.o.reduce((s,o)=>s+o[1],0)||1, m=new Map();
  const add=(x,q)=>m.set(x,(m.get(x)||0)+q); ex.o.forEach(([x,w])=>add(x,(1-P)*w/W)); add(p.v,P);
  const D=[...m.entries()].sort((a,b)=>a[0]-b[0]), E=D.reduce((s,[x,q])=>s+x*q,0), V=D.reduce((s,[x,q])=>s+q*(x-E)*(x-E),0);
  return {D,E,sd:Math.sqrt(Math.max(0,V)),tot:p.n*E}; }
const hash=i=>{ const s=Math.sin(i*12.9898+78.233)*43758.5453; return s-Math.floor(s); };   // fixed "random" trials for the running average (no Math.random)
const TRIALW=/^\s*(rolls?|throws?|times|tickets?|policies|phones?|balls?|people|tiradas?|veces|boletos?|pólizas?|teléfonos?|bolas?|बार|टिकट|फ़ोन|फोन|गेंद|సార్లు|టికెట్|ఫోన్|బంతు|బంతి|முறை|டிக்கெட்|போன்|பந்து|ಬಾರಿ|ಟಿಕೆಟ್|ಫೋನ್|ಚೆಂಡು)/;
const PROBW=/(probabilit|chance|probabilidad|संभावना|प्रायिकता|సంభావ్యత|நிகழ்தகவு|ಸಂಭವನೀಯತೆ)\s*(of\s*|de\s*|is\s*|=\s*)?$/;
const OVERW=/\bover\b|ओवर|ఓవర్|ஓவர்|ಓವರ್/;
TB.topic({
id:ID, subj:'math', ord:85, short:"E(X) = Σ x·P(x)",
hint:[],
route:[{re:'\\be\\s*\\(\\s*x\\s*\\)',kw:'rvw',s:16}],   // expected value / random variable words (any language) beat Probability, Statistics and Bayes
formula:'E(X) = Σ x · P(x)',
params:{ v:{l:'p.v',u:'',min:0,max:1000,step:1}, p:{l:'p.p',u:'%',min:0,max:100,step:0.01}, n:{l:'p.n',u:'',min:1,max:1000,step:1} },
examples:[
  {id:'dice',set:{v:10,p:16.67,n:60},o:[[1,1],[2,1],[3,1],[4,1],[5,1]]},
  {id:'raffle',set:{v:500,p:1,n:200},o:[[100,5],[0,94]]},
  {id:'insurance',set:{v:800,p:5,n:100},o:[[0,1]]},
  {id:'cricket',set:{v:6,p:5,n:6},o:[[0,40],[1,35],[2,10],[3,2],[4,8]]},
  {id:'survey',set:{v:4,p:6,n:30},o:[[0,12],[1,20],[2,10],[3,5]]}
],
calc(p){ return {}; },
vals(p,r,ex){ const d=dist(p,ex);
  return [[exT(this,ex,'lv'),fmt(p.v)],[tx('p.p'),fmt(p.p)+'%'],['x : P(x)',d.D.map(([x,q])=>fmt(x)+' : '+fmt(q,3)).join(' · ')],['E(X)',fmt(d.E)],['σ',fmt(d.sd)],
    [exT(this,ex,'ln')+' n',fmt(p.n)],['n × E(X)',fmt(d.tot)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const d=dist(p,ex), E=fmt(d.E), ln=exT(this,ex,'ln'), out=[], S=(k,v)=>tx('sw.'+k,v), sh=d.D.filter(([x,q])=>q>0), sum=(sh.length>4?sh.slice(0,3).map(([x,q])=>fmt(x)+' × '+fmt(q,3)).join(' + ')+' + …':sh.map(([x,q])=>fmt(x)+' × '+fmt(q,3)).join(' + '));
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={v:fmt(p.v),p:fmt(p.p),lx:exT(this,ex,'lx'),sum,E,n:fmt(p.n),ln:p.n===1?ln.replace(/s$/,''):ln,e2:fmt(d.E,2),tot:fmt(d.tot)};
  out.push(S(ex.id,v)+' '+S('rv',v));
  out.push(S('ev'));
  out.push(S('calc',v));
  out.push(S('over',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const d=dist(p,ex), v={E:fmt(d.E),sd:fmt(d.sd),tot:fmt(d.tot),n:fmt(p.n),ln:exT(this,ex,'ln'),v:fmt(p.v),sum:d.D.map(([x,q])=>fmt(x)+' × '+fmt(q,3)).join(' + ')};
  return [tx('t1',v),tx('t2',v),tx('t3.'+ex.id,v),tx('t4'),tx('t5'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  const d=dist(p,ex), ph=t>=999?1:(t%8)/8, k=clamp((ph-0.05)/0.5,0,1), id=ex.id;
  sky(c,W,H,THEME.sky,THEME.sky); c.save();
  const xs=d.D.map(o=>o[0]), x0=Math.min(0,...xs), x1=Math.max(...xs), span=(x1-x0)||1, ax=100, aw=460, ay=420, ah=270;
  const X=v=>ax+aw*(v-x0)/span, pm=Math.max(...d.D.map(o=>o[1]),1e-9);
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(ax-20,ay); c.lineTo(ax+aw+20,ay); c.stroke();
  // probability bars (they grow in), value under each, probability above
  c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='middle'; let lastV=-99, lastP=-99;
  d.D.forEach(([x,q])=>{ const bx=X(x), h=ah*q/pm*k; c.fillStyle=x===p.v?THEME.force:THEME.vel; c.fillRect(bx-13,ay-h,26,h);
    if(bx-lastV>30){ c.fillStyle=THEME.ink; c.fillText(fmt(x),bx,ay+16); lastV=bx; }
    if(bx-lastP>44&&q>0){ c.fillStyle=THEME.muted; c.fillText(fmt(q,3),bx,ay-h-12); lastP=bx; } });
  // E(X): the balance point under the axis, with ±σ
  const ex0=X(d.E); c.fillStyle=THEME.gold; c.beginPath(); c.moveTo(ex0,ay+30); c.lineTo(ex0-14,ay+56); c.lineTo(ex0+14,ay+56); c.closePath(); c.fill();
  c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(clamp(X(d.E-d.sd),ax-20,ax+aw+20),ay+64); c.lineTo(clamp(X(d.E+d.sd),ax-20,ax+aw+20),ay+64); c.stroke();
  label(c,'E(X) = '+fmt(d.E)+'   σ = '+fmt(d.sd),clamp(ex0,180,520),ay+88,THEME.gold,16);
  label(c,'P(x)',ax-40,ay-ah-10,THEME.muted,14); label(c,'x: '+exT(this,ex,'lx'),ax+aw/2,ay-ah-30,THEME.muted,14);
  readout(c,['E(X) = Σ x · P(x)',`E(X) = ${fmt(d.E)}`,`n × E(X) = ${fmt(p.n)} × ${fmt(d.E)} = ${fmt(d.tot)}`],W-330,20);
  // the running average of fixed "random" trials settles near E(X)
  const gx=640, gw=290, gy=470, gh=150, M=1+Math.floor(k*79), Y=v=>gy-gh*(v-x0)/span; let sum=0;
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.strokeRect(gx,gy-gh,gw,gh);
  c.strokeStyle=THEME.gold; c.setLineDash([6,5]); c.beginPath(); c.moveTo(gx,Y(d.E)); c.lineTo(gx+gw,Y(d.E)); c.stroke(); c.setLineDash([]);
  c.strokeStyle=THEME.force; c.lineWidth=2.5; c.beginPath();
  for(let i=0;i<M;i++){ const u=hash(i+id.length*101); let acc=0, xv=d.D[d.D.length-1][0]; for(const [x,q] of d.D){ acc+=q; if(u<acc){ xv=x; break; } } sum+=xv;
    const px=gx+gw*i/79, py=clamp(Y(sum/(i+1)),gy-gh,gy); i?c.lineTo(px,py):c.moveTo(px,py); } c.stroke();
  label(c,tx('c.avg'),gx+gw/2,gy-gh-16,THEME.muted,14);
  // the example's picture
  const cx=790, cy=230;
  if(id==='dice'){ const f=1+Math.floor((t*2)%6), pips={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[t>=999?6:f];
    c.fillStyle='#fafafa'; rr(c,cx-40,cy-40,80,80,14); c.fill(); c.fillStyle=f===6||t>=999?'#e53935':'#212121'; pips.forEach(([a,b])=>{ c.beginPath(); c.arc(cx+a*22,cy+b*22,8,0,7); c.fill(); }); }
  else if(id==='raffle'){ c.save(); c.translate(cx,cy); c.rotate(-0.12+0.05*Math.sin(t*2)); c.fillStyle='#ffca28'; rr(c,-80,-34,160,68,8); c.fill(); c.strokeStyle='#e65100'; c.setLineDash([5,4]); c.lineWidth=2; c.beginPath(); c.moveTo(30,-34); c.lineTo(30,34); c.stroke(); c.setLineDash([]);
    c.fillStyle='#e65100'; c.font='800 22px '+CF; c.textAlign='center'; c.fillText('🎟️ '+fmt(p.n),-22,0); c.restore(); }
  else if(id==='insurance'){ c.fillStyle='#37474f'; rr(c,cx-30,cy-56,60,112,10); c.fill(); c.fillStyle='#4fc3f7'; c.fillRect(cx-24,cy-46,48,88);
    c.fillStyle=THEME.good; c.globalAlpha=0.5+0.3*Math.sin(t*3); c.beginPath(); c.moveTo(cx+40,cy-30); c.lineTo(cx+80,cy-18); c.lineTo(cx+76,cy+20); c.lineTo(cx+60,cy+36); c.lineTo(cx+44,cy+20); c.lineTo(cx+40,cy-18); c.closePath(); c.fill(); c.globalAlpha=1; }
  else { const a=t*3; c.fillStyle='#c62828'; c.beginPath(); c.arc(cx,cy,34,0,7); c.fill(); c.strokeStyle='#fff'; c.lineWidth=2; c.beginPath(); c.arc(cx,cy,34,a,a+1.4); c.stroke(); c.beginPath(); c.arc(cx,cy,26,a,a+1.4); c.stroke(); }
  c.restore();
},
problems(p,r,ex){ const d=dist(p,ex);
  const cur={from:true,q:tx('q1.'+ex.id,{v:fmt(p.v),p:fmt(p.p),n:fmt(p.n)}),
    steps:['E(X) = Σ x · P(x)',`E(X) = ${d.D.map(([x,q])=>fmt(x)+' × '+fmt(q,4)).join(' + ')} = ${fmt(d.E)}`,`n × E(X) = ${fmt(p.n)} × ${fmt(d.E)} = ${fmt(d.tot)}`],ans:`E(X) = ${fmt(d.E)}; n × E(X) = ${fmt(d.tot)}`};
  const S2=pick([[1,2,3,10],[0,5,5,10],[2,4,6,8],[1,1,4,10],[0,0,6,10]]), E2=S2.reduce((a,b)=>a+b,0)/4;
  const q2={q:tx('q2',{a:S2[0],b:S2[1],c:S2[2],d:S2[3]}),steps:['P(x) = 1/4',`E(X) = (${S2.join(' + ')}) × 1/4 = ${S2.reduce((a,b)=>a+b,0)} ÷ 4`],ans:`E(X) = ${fmt(E2)}`};
  const N3=pick([100,200,500]), V3=pick([200,500,1000]), E3=(V3+100)/N3;
  const q3={q:tx('q3',{N:N3,V:V3}),steps:[`E(X) = ${V3} × 1/${N3} + 50 × 2/${N3} + 0 × ${N3-3}/${N3}`,`E(X) = ${V3+100} ÷ ${N3}`],ans:`E(X) = ${fmt(E3)}`};
  const C4=pick([[0.4,0.3,0.1,0.15,0.05],[0.5,0.25,0.1,0.1,0.05],[0.35,0.35,0.1,0.12,0.08],[0.45,0.3,0.1,0.1,0.05]]), R=[0,1,2,4,6], E4=R.reduce((s,x,i)=>s+x*C4[i],0);
  const q4={q:tx('q4',{p0:C4[0],p1:C4[1],p2:C4[2],p4:C4[3],p6:C4[4]}),steps:[`E(X) = ${R.map((x,i)=>x+' × '+C4[i]).join(' + ')} = ${fmt(E4)}`,`6 × ${fmt(E4)} = ${fmt(6*E4)}`],ans:`${fmt(E4)}; 6 × E(X) = ${fmt(6*E4)}`};
  const a5=pick([2,3,10]), b5=pick([5,20,50]), m5=pick([4,6,8]), s5=pick([1,2,3]), m6=pick([3,5]), s6=pick([1,2]);
  const q5={q:tx('q5',{a:a5,b:b5,m:m5,s:s5,m2:m6,s2:s6}),steps:[`E(aX + b) = ${a5} × ${m5} + ${b5} = ${a5*m5+b5};  σ(aX + b) = ${a5} × ${s5} = ${a5*s5}`,`E(X + Y) = ${m5} + ${m6} = ${m5+m6};  σ(X + Y) = √(${s5}² + ${s6}²) = ${fmt(Math.sqrt(s5*s5+s6*s6),3)}`],ans:`${a5*m5+b5}, ${a5*s5}; ${m5+m6}, ${fmt(Math.sqrt(s5*s5+s6*s6),3)}`};
  const c6=pick([10,20,30]), w6=pick([6,5]);
  const q6={q:tx('q6',{c:c6,w:w6*c6}),steps:[`E = ${w6*c6} × 1/6 − ${c6} = ${fmt(w6*c6/6-c6,2)}`,tx(w6===6?'s6f':'s6u')],ans:tx(w6===6?'a6f':'a6u',{e:fmt(w6*c6/6-c6,2)})};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase(), after=n=>raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,''), before=n=>raw.slice(0,n.at);
  // probability: "1/6", "5%", "probability 0.05"
  const fr=raw.match(/(\d+)\s*\/\s*(\d+)/); let done=false;
  if(fr&&+fr[2]>0&&+fr[1]<=+fr[2]){ const v=100*fr[1]/fr[2]; setP('p',Math.round(v*100)/100,'P = '+fr[1]+'/'+fr[2]+' = '+fmt(v,2)+'%'); done=true; nums.forEach(n=>{ if(n.at>=fr.index&&n.at<fr.index+fr[0].length) n.kind='used'; }); }
  if(!done){ const pc=nums.find(n=>n.kind!=='used'&&/^\s*%/.test(after(n))); if(pc){ setP('p',pc.v); pc.kind='used'; done=true; } }
  if(!done){ const pr=nums.find(n=>n.kind!=='used'&&n.v<=1&&PROBW.test(before(n))); if(pr){ setP('p',pr.v*100,'P = '+fmt(pr.v,3)+' = '+fmt(pr.v*100,2)+'%'); pr.kind='used'; } }
  // number of trials: "60 rolls", "200 tickets"; "per over" = 6 balls
  const tn=nums.find(n=>n.kind!=='used'&&TRIALW.test(after(n))); if(tn){ setP('n',tn.v,exT(this,x.ex,'ln')+' n = '+fmt(tn.v)); tn.kind='used'; }
  else if(OVERW.test(q)) setP('n',6,exT(this,x.ex,'ln')+' n = 6');
  const vv=nums.find(n=>n.kind!=='used'&&!/^\s*%/.test(after(n))); if(vv){ setP('v',vv.v,exT(this,x.ex,'lv')+' = '+fmt(vv.v)); vv.kind='used'; } },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","dice game: a six scores 10 points, any other face scores its number; expected value over 60 rolls","dice",{"v":10,"p":16.67,"n":60}],
  ["en","school raffle: top prize worth 500 with a 1% chance, 200 tickets sold, expected value of a ticket","raffle",{"v":500,"p":1,"n":200}],
  ["en","phone insurance: repair costs 800 with probability 0.05, 100 phones insured, expected value","insurance",{"v":800,"p":5,"n":100}],
  ["en","cricket: expected runs per over if a six has a 5% chance per ball, random variable","cricket",{"v":6,"p":5,"n":6}],
  ["es","rifa escolar: premio mayor de 1000, probabilidad 2%, 100 boletos, valor esperado","raffle",{"v":1000,"p":2,"n":100}],
  ["hi","पासे का खेल: छक्का आने पर 12 अंक, 30 बार फेंकें, प्रत्याशित मान","dice",{"v":12,"p":16.67,"n":30}],
  ["te","ఫోన్ బీమా: మరమ్మతు ఖర్చు 600, సంభావ్యత 10%, 50 ఫోన్లు, అంచనా విలువ","insurance",{"v":600,"p":10,"n":50}],
  ["ta","கிரிக்கெட்: ஓவருக்கு எதிர்பார்ப்பு மதிப்பு, சிக்சர் நிகழ்தகவு 8%, சமவாய்ப்பு மாறி","cricket",{"v":6,"p":8,"n":6}],
  ["kn","ಶಾಲಾ ರಾಫಲ್: ಬಹುಮಾನ 300, ಸಂಭವನೀಯತೆ 1%, 150 ಟಿಕೆಟ್‌ಗಳು, ನಿರೀಕ್ಷಿತ ಮೌಲ್ಯ","raffle",{"v":300,"p":1,"n":150}],
  ["en", "expected value from survey data: number of siblings per student, 30 students", "survey", {"n": 30}],
  ["es", "valor esperado con datos de encuesta: hermanos por alumno", "survey", {}],
  ["hi", "सर्वे आँकड़ों से अपेक्षित मान E(X): प्रति विद्यार्थी भाई-बहन", "survey", {}],
  ["te", "సర్వే దత్తాంశం నుంచి ఆశించిన విలువ: తోబుట్టువులు", "survey", {}],
  ["ta", "கணக்கெடுப்புத் தரவிலிருந்து எதிர்பார்ப்பு மதிப்பு: உடன்பிறந்தோர்", "survey", {}],
  ["kn", "ಸಮೀಕ್ಷಾ ದತ್ತಾಂಶದಿಂದ ನಿರೀಕ್ಷಿತ ಮೌಲ್ಯ: ಒಡಹುಟ್ಟಿದವರು", "survey", {}]
],
i18n:{
 en:{
   "sw.dice":"In a dice game, a six is worth {v} points and other faces score their number.","sw.raffle":"At a school fair raffle, the top prize is worth {v} and the chance of winning it is {p} %.","sw.insurance":"A phone repair costs {v}, and there is a {p} % chance a phone needs one in a year.","sw.cricket":"In cricket, a ball can give 0, 1, 2, 3, 4 or 6 runs; a six ({v} runs) happens {p} % of the time.","sw.survey":"A class survey counts brothers and sisters; {p} % of students have {v}.","sw.rv":"A <b>random variable</b> is a number decided by chance, like {lx}.","sw.ev":"The <b>expected value</b> is the long-run average: multiply each possible value by its chance, then add.","sw.calc":"{sum} = {E}. So, on average, the {lx} is <b>{E}</b>.","sw.over":"Over {n} {ln}, expect about {n} × {e2} = <b>{tot}</b> in total. Single results still jump around.","sw.try":"Try it: change the chance of the special outcome and watch its bar and the gold E(X) line move.",
  "name":"Random Variables & Expected Value","fsub":"X = a number decided by chance; each value x has a probability P(x), and the probabilities add up to 1",
  "idea":"The expected value is the long-run average: multiply each value by its probability and add. One trial can be anything, but the average of many trials settles near E(X).",
  "p.v":"value of the special outcome","p.p":"probability of the special outcome","p.n":"number of trials n",
  "ex.dice":"🎲 Dice game points","ex.raffle":"🎟️ School fair raffle","ex.insurance":"📱 Phone insurance","ex.cricket":"🏏 Runs per ball in cricket",
  "dice.lv":"points for a six","dice.ln":"rolls","dice.lx":"points per roll",
  "raffle.lv":"top prize value","raffle.ln":"tickets","raffle.lx":"prize value of one ticket",
  "insurance.lv":"repair cost","insurance.ln":"phones insured","insurance.lx":"repair cost per phone in a year",
  "cricket.lv":"runs for a six","cricket.ln":"balls","cricket.lx":"runs off one ball",
  "c.avg":"running average of trials",
  "t1":"E(X) = Σ x · P(x) = {sum} = {E}. Each value counts in proportion to how likely it is.",
  "t2":"Over {n} {ln}, expect about n × E(X) = {tot} in total. Single results still vary a lot: σ = {sd}.",
  "t3.dice":"Ask: with a six worth {v} points, E(X) = {E}. Compare a plain die, where E(X) = 3.5. Is the new rule fair to everyone who plays it?",
  "t3.raffle":"Ask: one ticket's expected prize value is {E}. If a ticket costs more than that, where does the rest go? (To the school fund: that is the point of the raffle.)",
  "t3.insurance":"Ask: the expected repair cost per phone is {E} a year. Why must the yearly fee be a little more than {E}? (Running costs: the insurer pools many phones.)",
  "t3.cricket":"Ask: expected runs per ball are {E}, so about {tot} runs from {n} balls. Which outcome adds the most to E(X)?",
  "t4":"The line on the right is the running average of trial after trial: it wobbles at first and then settles close to E(X). This is the law of large numbers.",
  "q1.dice":"On the board: a six scores {v} points (probability {p}%), faces 1 to 5 score their number and share the rest. Find E(X), and the expected total for {n} rolls.",
  "q1.raffle":"On the board: the top prize is worth {v} (probability {p}%), a small prize of 100 or nothing share the rest. Find the expected prize value of a ticket, and for {n} tickets.",
  "q1.insurance":"On the board: a phone needs a repair costing {v} with probability {p}% in a year, otherwise nothing. Find the expected cost per phone, and for {n} phones.",
  "q1.cricket":"On the board: a six ({v} runs) has probability {p}%; 0, 1, 2, 3 and 4 runs share the rest. Find the expected runs per ball, and for {n} balls.",
  "q2":"A spinner has 4 equal parts marked {a}, {b}, {c} and {d}. Find the expected value of one spin.",
  "q3":"A school fair sells {N} raffle tickets. One ticket gets a prize worth {V}, two tickets get prizes worth 50, the rest get nothing. Find the expected prize value of one ticket.",
  "q4":"A batter scores 0, 1, 2, 4 or 6 runs off a ball with probabilities {p0}, {p1}, {p2}, {p4} and {p6}. Find the expected runs per ball and per over (6 balls).",
  "ex.survey":"📋 Survey data: siblings per student",
  "survey.lv":"siblings in the top group",
  "survey.ln":"students",
  "survey.lx":"siblings per student",
  "t3.survey":"These probabilities come from data, not a model: each is a relative frequency (count ÷ total) from a class survey. E(X) = {E} is the mean number of siblings; for {n} students expect about {tot}.",
  "q1.survey":"On the board: a survey gives the empirical distribution of siblings (top group {v} siblings, {p} %). Find E(X) and the expected total for {n} students.",
  "t5":"Combining random variables: E(aX + b) = aE(X) + b and σ(aX + b) = |a|σ. For independent X and Y, E(X + Y) = E(X) + E(Y) and variances add: σ² = σ²(X) + σ²(Y).",
  "t6":"Fair decisions: a game is fair when the expected gain is 0. Drawing lots, spinners or random number generators give everyone the same chance, which is why they settle ties fairly.",
  "q5":"X has mean {m} and SD {s}; Y has mean {m2} and SD {s2}, independent. Find the mean and SD of {a}X + {b} and of X + Y.",
  "q6":"It costs {c} to play; rolling a six wins {w}, anything else wins nothing. What is the expected gain? Is the game fair?",
  "s6f":"expected gain 0 → fair",
  "s6u":"negative expected gain → unfair to the player",
  "a6f":"E = {e}: fair",
  "a6u":"E = {e}: not fair"
 },
 es:{
   "sw.dice":"En un juego de dados, un seis vale {v} puntos y las otras caras valen su número.","sw.raffle":"En la rifa de una feria escolar, el premio mayor vale {v} y la probabilidad de ganarlo es {p} %.","sw.insurance":"Reparar un teléfono cuesta {v}, y hay un {p} % de probabilidad de que un teléfono necesite una reparación en un año.","sw.cricket":"En el críquet, una bola puede dar 0, 1, 2, 3, 4 o 6 carreras; un seis ({v} carreras) ocurre el {p} % de las veces.","sw.survey":"Una encuesta de clase cuenta hermanos y hermanas; el {p} % de los alumnos tiene {v}.","sw.rv":"Una <b>variable aleatoria</b> es un número que decide el azar, como {lx}.","sw.ev":"El <b>valor esperado</b> es el promedio a la larga: multiplica cada valor posible por su probabilidad y luego suma.","sw.calc":"{sum} = {E}. Así que, en promedio, {lx}: <b>{E}</b>.","sw.over":"En {n} {ln}, espera unos {n} × {e2} = <b>{tot}</b> en total. Cada resultado suelto sigue saltando.","sw.try":"Pruébalo: cambia la probabilidad del resultado especial y mira cómo se mueven su barra y la línea dorada E(X).",
  "name":"Variables aleatorias y valor esperado","fsub":"X = un número decidido por el azar; cada valor x tiene una probabilidad P(x), y las probabilidades suman 1",
  "idea":"El valor esperado es el promedio a la larga: multiplica cada valor por su probabilidad y suma. Un intento puede dar cualquier cosa, pero el promedio de muchos intentos se acerca a E(X).",
  "p.v":"valor del resultado especial","p.p":"probabilidad del resultado especial","p.n":"número de intentos n",
  "ex.dice":"🎲 Puntos en un juego de dados","ex.raffle":"🎟️ Rifa de la feria escolar","ex.insurance":"📱 Seguro de teléfono","ex.cricket":"🏏 Carreras por bola en críquet",
  "dice.lv":"puntos por un seis","dice.ln":"tiradas","dice.lx":"puntos por tirada",
  "raffle.lv":"valor del premio mayor","raffle.ln":"boletos","raffle.lx":"valor del premio de un boleto",
  "insurance.lv":"costo de reparación","insurance.ln":"teléfonos asegurados","insurance.lx":"costo de reparación por teléfono en un año",
  "cricket.lv":"carreras por un seis","cricket.ln":"bolas","cricket.lx":"carreras por bola",
  "c.avg":"promedio acumulado de intentos",
  "t1":"E(X) = Σ x · P(x) = {sum} = {E}. Cada valor cuenta en proporción a lo probable que es.",
  "t2":"En {n} {ln}, espera en total unos n × E(X) = {tot}. Cada resultado suelto varía mucho: σ = {sd}.",
  "t3.dice":"Pregunta: con un seis que vale {v} puntos, E(X) = {E}. Compara con un dado normal, donde E(X) = 3.5. ¿Es justa la nueva regla para quien juega?",
  "t3.raffle":"Pregunta: el valor esperado del premio de un boleto es {E}. Si el boleto cuesta más, ¿adónde va el resto? (Al fondo de la escuela: ese es el sentido de la rifa.)",
  "t3.insurance":"Pregunta: el costo esperado de reparación por teléfono es {E} al año. ¿Por qué la cuota anual debe ser algo mayor que {E}? (Gastos: la aseguradora reúne muchos teléfonos.)",
  "t3.cricket":"Pregunta: las carreras esperadas por bola son {E}, así que unas {tot} carreras en {n} bolas. ¿Qué resultado aporta más a E(X)?",
  "t4":"La línea de la derecha es el promedio acumulado intento tras intento: al principio oscila y luego se asienta cerca de E(X). Es la ley de los grandes números.",
  "q1.dice":"En la pizarra: un seis da {v} puntos (probabilidad {p}%), las caras 1 a 5 dan su número y se reparten el resto. Halla E(X) y el total esperado en {n} tiradas.",
  "q1.raffle":"En la pizarra: el premio mayor vale {v} (probabilidad {p}%), un premio pequeño de 100 o nada se reparten el resto. Halla el valor esperado del premio de un boleto, y para {n} boletos.",
  "q1.insurance":"En la pizarra: un teléfono necesita una reparación de {v} con probabilidad {p}% en un año; si no, nada. Halla el costo esperado por teléfono, y para {n} teléfonos.",
  "q1.cricket":"En la pizarra: un seis ({v} carreras) tiene probabilidad {p}%; 0, 1, 2, 3 y 4 carreras se reparten el resto. Halla las carreras esperadas por bola, y en {n} bolas.",
  "q2":"Una ruleta tiene 4 partes iguales marcadas {a}, {b}, {c} y {d}. Halla el valor esperado de un giro.",
  "q3":"Una feria escolar vende {N} boletos de rifa. Un boleto recibe un premio de {V}, dos boletos reciben premios de 50 y el resto nada. Halla el valor esperado del premio de un boleto.",
  "q4":"Un bateador anota 0, 1, 2, 4 o 6 carreras por bola con probabilidades {p0}, {p1}, {p2}, {p4} y {p6}. Halla las carreras esperadas por bola y por over (6 bolas).",
  "ex.survey":"📋 Datos de encuesta: hermanos por alumno",
  "survey.lv":"hermanos del grupo mayor",
  "survey.ln":"alumnos",
  "survey.lx":"hermanos por alumno",
  "t3.survey":"Estas probabilidades salen de datos, no de un modelo: cada una es una frecuencia relativa (cuenta ÷ total) de una encuesta de clase. E(X) = {E} es el número medio de hermanos; para {n} alumnos espera unos {tot}.",
  "q1.survey":"En la pizarra: una encuesta da la distribución empírica de hermanos (grupo mayor {v} hermanos, {p} %). Halla E(X) y el total esperado para {n} alumnos.",
  "t5":"Combinar variables aleatorias: E(aX + b) = aE(X) + b y σ(aX + b) = |a|σ. Para X e Y independientes, E(X + Y) = E(X) + E(Y) y las varianzas se suman: σ² = σ²(X) + σ²(Y).",
  "t6":"Decisiones justas: un juego es justo si la ganancia esperada es 0. Los sorteos, ruletas o generadores aleatorios dan a todos la misma probabilidad; por eso deshacen empates con justicia.",
  "q5":"X tiene media {m} y desviación {s}; Y tiene media {m2} y desviación {s2}, independientes. Halla la media y la desviación de {a}X + {b} y de X + Y.",
  "q6":"Jugar cuesta {c}; sacar un seis gana {w} y lo demás nada. ¿Cuál es la ganancia esperada? ¿Es justo?",
  "s6f":"ganancia esperada 0 → justo",
  "s6u":"ganancia esperada negativa → injusto para el jugador",
  "a6f":"E = {e}: justo",
  "a6u":"E = {e}: no es justo"
 },
 hi:{
   "sw.dice":"पासे के खेल में छक्के के {v} अंक मिलते हैं और बाकी फलक अपनी संख्या जितने अंक देते हैं।","sw.raffle":"स्कूल मेले की लॉटरी में सबसे बड़े इनाम का मूल्य {v} है और उसे जीतने की संभावना {p} % है।","sw.insurance":"फ़ोन की मरम्मत में {v} लगते हैं, और साल में किसी फ़ोन को मरम्मत की ज़रूरत पड़ने की संभावना {p} % है।","sw.cricket":"क्रिकेट में एक गेंद पर 0, 1, 2, 3, 4 या 6 रन मिल सकते हैं; छक्का ({v} रन) {p} % बार लगता है।","sw.survey":"कक्षा का एक सर्वे भाई-बहनों को गिनता है; {p} % विद्यार्थियों के {v} हैं।","sw.rv":"<b>यादृच्छिक चर</b> एक संख्या है जो संयोग से तय होती है, जैसे {lx}।","sw.ev":"<b>प्रत्याशित मान</b> लंबे समय का औसत है: हर संभव मान को उसकी संभावना से गुणा करो, फिर जोड़ो।","sw.calc":"{sum} = {E}। तो औसतन {lx} <b>{E}</b> है।","sw.over":"{n} बार ({ln}) में कुल लगभग {n} × {e2} = <b>{tot}</b> की उम्मीद करो। अलग-अलग नतीजे फिर भी ऊपर-नीचे होते हैं।","sw.try":"करके देखो: खास नतीजे की संभावना बदलो और उसकी पट्टी और सुनहरी E(X) रेखा को हिलते देखो।",
  "name":"यादृच्छिक चर और प्रत्याशित मान","fsub":"X = संयोग से तय होने वाली संख्या; हर मान x की एक प्रायिकता P(x) होती है, और प्रायिकताओं का योग 1 है",
  "idea":"प्रत्याशित मान लंबे समय का औसत है: हर मान को उसकी प्रायिकता से गुणा करके जोड़िए। एक प्रयास में कुछ भी आ सकता है, पर बहुत से प्रयासों का औसत E(X) के पास आ जाता है।",
  "p.v":"विशेष परिणाम का मान","p.p":"विशेष परिणाम की प्रायिकता","p.n":"प्रयासों की संख्या n",
  "ex.dice":"🎲 पासे के खेल के अंक","ex.raffle":"🎟️ स्कूल मेले का लकी ड्रॉ","ex.insurance":"📱 फ़ोन बीमा","ex.cricket":"🏏 क्रिकेट में प्रति गेंद रन",
  "dice.lv":"छक्के के अंक","dice.ln":"फेंक","dice.lx":"प्रति फेंक अंक",
  "raffle.lv":"सबसे बड़े इनाम का मूल्य","raffle.ln":"टिकट","raffle.lx":"एक टिकट के इनाम का मूल्य",
  "insurance.lv":"मरम्मत का खर्च","insurance.ln":"बीमित फ़ोन","insurance.lx":"एक वर्ष में प्रति फ़ोन मरम्मत खर्च",
  "cricket.lv":"छक्के के रन","cricket.ln":"गेंदें","cricket.lx":"एक गेंद पर रन",
  "c.avg":"प्रयासों का चलता औसत",
  "t1":"E(X) = Σ x · P(x) = {sum} = {E}। हर मान उतना गिना जाता है जितनी उसकी संभावना है।",
  "t2":"{n} {ln} में कुल लगभग n × E(X) = {tot} की अपेक्षा कीजिए। अकेले परिणाम फिर भी बहुत बदलते हैं: σ = {sd}।",
  "t3.dice":"पूछिए: छक्के के {v} अंक हों तो E(X) = {E}। साधारण पासे से तुलना कीजिए, जहाँ E(X) = 3.5। क्या नया नियम हर खेलने वाले के लिए उचित है?",
  "t3.raffle":"पूछिए: एक टिकट के इनाम का प्रत्याशित मूल्य {E} है। टिकट इससे महँगा हो तो बाकी कहाँ जाता है? (स्कूल कोष में: लकी ड्रॉ का उद्देश्य यही है।)",
  "t3.insurance":"पूछिए: प्रति फ़ोन वर्ष का प्रत्याशित मरम्मत खर्च {E} है। वार्षिक शुल्क {E} से थोड़ा अधिक क्यों होना चाहिए? (चलाने का खर्च: बीमा कंपनी बहुत से फ़ोन एक साथ रखती है।)",
  "t3.cricket":"पूछिए: प्रति गेंद प्रत्याशित रन {E} हैं, तो {n} गेंदों में लगभग {tot} रन। कौन-सा परिणाम E(X) में सबसे अधिक जोड़ता है?",
  "t4":"दाईं ओर की रेखा एक के बाद एक प्रयासों का चलता औसत है: शुरू में डोलती है, फिर E(X) के पास टिक जाती है। यही बड़ी संख्याओं का नियम है।",
  "q1.dice":"बोर्ड पर: छक्के पर {v} अंक (प्रायिकता {p}%), फलक 1 से 5 पर उतने ही अंक और वे बाकी प्रायिकता बाँटते हैं। E(X) और {n} फेंक में प्रत्याशित कुल ज्ञात कीजिए।",
  "q1.raffle":"बोर्ड पर: सबसे बड़ा इनाम {v} का (प्रायिकता {p}%), 100 का छोटा इनाम या कुछ नहीं बाकी प्रायिकता बाँटते हैं। एक टिकट और {n} टिकटों के इनाम का प्रत्याशित मूल्य ज्ञात कीजिए।",
  "q1.insurance":"बोर्ड पर: एक वर्ष में फ़ोन की मरम्मत का खर्च {v}, प्रायिकता {p}%, अन्यथा कुछ नहीं। प्रति फ़ोन और {n} फ़ोनों का प्रत्याशित खर्च ज्ञात कीजिए।",
  "q1.cricket":"बोर्ड पर: छक्के ({v} रन) की प्रायिकता {p}%; 0, 1, 2, 3 और 4 रन बाकी बाँटते हैं। प्रति गेंद और {n} गेंदों में प्रत्याशित रन ज्ञात कीजिए।",
  "q2":"एक चकरी के 4 बराबर भागों पर {a}, {b}, {c} और {d} लिखे हैं। एक बार घुमाने का प्रत्याशित मान ज्ञात कीजिए।",
  "q3":"स्कूल मेले में {N} लकी ड्रॉ टिकट बिकते हैं। एक टिकट को {V} का इनाम, दो टिकटों को 50 के इनाम, बाकी को कुछ नहीं। एक टिकट के इनाम का प्रत्याशित मूल्य ज्ञात कीजिए।",
  "q4":"एक बल्लेबाज़ एक गेंद पर 0, 1, 2, 4 या 6 रन क्रमशः {p0}, {p1}, {p2}, {p4} और {p6} प्रायिकता से बनाता है। प्रति गेंद और प्रति ओवर (6 गेंद) प्रत्याशित रन ज्ञात कीजिए।",
  "ex.survey":"📋 सर्वे आँकड़े: प्रति विद्यार्थी भाई-बहन",
  "survey.lv":"सबसे ऊपर समूह के भाई-बहन",
  "survey.ln":"विद्यार्थी",
  "survey.lx":"प्रति विद्यार्थी भाई-बहन",
  "t3.survey":"ये प्रायिकताएँ आँकड़ों से हैं, किसी मॉडल से नहीं: हर एक कक्षा सर्वे की आपेक्षिक बारंबारता (गिनती ÷ कुल) है। E(X) = {E} भाई-बहनों की माध्य संख्या है; {n} विद्यार्थियों के लिए लगभग {tot} अपेक्षित।",
  "q1.survey":"बोर्ड पर: सर्वे भाई-बहनों का आनुभविक बंटन देता है (ऊपरी समूह {v} भाई-बहन, {p} %)। E(X) और {n} विद्यार्थियों का अपेक्षित कुल ज्ञात करो।",
  "t5":"यादृच्छिक चरों का संयोजन: E(aX + b) = aE(X) + b और σ(aX + b) = |a|σ। स्वतंत्र X और Y के लिए E(X + Y) = E(X) + E(Y) और प्रसरण जुड़ते हैं: σ² = σ²(X) + σ²(Y)।",
  "t6":"निष्पक्ष निर्णय: खेल तब निष्पक्ष है जब अपेक्षित लाभ 0 हो। पर्ची, घूमती सुई या यादृच्छिक संख्या जनित्र सबको बराबर मौक़ा देते हैं, इसलिए बराबरी निष्पक्ष ढंग से तोड़ते हैं।",
  "q5":"X का माध्य {m}, मानक विचलन {s}; Y का माध्य {m2}, मानक विचलन {s2}, स्वतंत्र। {a}X + {b} और X + Y का माध्य और मानक विचलन ज्ञात करो।",
  "q6":"खेलने का शुल्क {c}; छक्का आए तो {w} जीत, बाक़ी पर कुछ नहीं। अपेक्षित लाभ क्या है? क्या खेल निष्पक्ष है?",
  "s6f":"अपेक्षित लाभ 0 → निष्पक्ष",
  "s6u":"ऋणात्मक अपेक्षित लाभ → खिलाड़ी के लिए अन्यायपूर्ण",
  "a6f":"E = {e}: निष्पक्ष",
  "a6u":"E = {e}: निष्पक्ष नहीं"
 },
 te:{
   "sw.dice":"పాచికల ఆటలో ఆరుకు {v} పాయింట్లు, మిగతా ముఖాలకు వాటి సంఖ్యంత పాయింట్లు.","sw.raffle":"పాఠశాల జాతర లాటరీలో పెద్ద బహుమతి విలువ {v}, దాన్ని గెలిచే అవకాశం {p} %.","sw.insurance":"ఫోన్ మరమ్మతుకు {v} ఖర్చవుతుంది, ఏడాదిలో ఒక ఫోన్‌కు మరమ్మతు అవసరమయ్యే అవకాశం {p} %.","sw.cricket":"క్రికెట్‌లో ఒక బంతికి 0, 1, 2, 3, 4 లేదా 6 పరుగులు రావచ్చు; సిక్సర్ ({v} పరుగులు) {p} % సార్లు వస్తుంది.","sw.survey":"తరగతి సర్వే అన్నదమ్ములు, అక్కచెల్లెళ్లను లెక్కిస్తుంది; {p} % విద్యార్థులకు {v} మంది ఉన్నారు.","sw.rv":"<b>యాదృచ్ఛిక చలరాశి</b> అంటే అదృష్టం నిర్ణయించే సంఖ్య, {lx} లాంటిది.","sw.ev":"<b>అంచనా విలువ</b> దీర్ఘకాల సగటు: సాధ్యమైన ప్రతి విలువను దాని అవకాశంతో గుణించి, తర్వాత కలుపు.","sw.calc":"{sum} = {E}. కాబట్టి సగటున {lx} <b>{E}</b>.","sw.over":"{n} సార్లు ({ln}) మొత్తం సుమారు {n} × {e2} = <b>{tot}</b> ఆశించు. విడి ఫలితాలు మాత్రం ఎగుడుదిగుడుగా ఉంటాయి.","sw.try":"ప్రయత్నించు: ప్రత్యేక ఫలితం అవకాశాన్ని మార్చు, దాని పట్టీ, బంగారు E(X) గీత కదలడం చూడు.",
  "name":"యాదృచ్ఛిక చలరాశులు, అంచనా విలువ","fsub":"X = యాదృచ్ఛికంగా నిర్ణయమయ్యే సంఖ్య; ప్రతి విలువ x కి సంభావ్యత P(x) ఉంటుంది, సంభావ్యతల మొత్తం 1",
  "idea":"అంచనా విలువ దీర్ఘకాల సగటు: ప్రతి విలువను దాని సంభావ్యతతో గుణించి కలపండి. ఒక ప్రయత్నంలో ఏదైనా రావచ్చు, కానీ చాలా ప్రయత్నాల సగటు E(X) దగ్గర స్థిరపడుతుంది.",
  "p.v":"ప్రత్యేక ఫలితం విలువ","p.p":"ప్రత్యేక ఫలితం సంభావ్యత","p.n":"ప్రయత్నాల సంఖ్య n",
  "ex.dice":"🎲 పాచికల ఆట పాయింట్లు","ex.raffle":"🎟️ పాఠశాల మేళా లక్కీ డ్రా","ex.insurance":"📱 ఫోన్ బీమా","ex.cricket":"🏏 క్రికెట్‌లో బంతికి పరుగులు",
  "dice.lv":"ఆరుకు పాయింట్లు","dice.ln":"విసురులు","dice.lx":"ఒక విసురుకు పాయింట్లు",
  "raffle.lv":"పెద్ద బహుమతి విలువ","raffle.ln":"టికెట్లు","raffle.lx":"ఒక టికెట్ బహుమతి విలువ",
  "insurance.lv":"మరమ్మతు ఖర్చు","insurance.ln":"బీమా చేసిన ఫోన్లు","insurance.lx":"ఏడాదిలో ఒక ఫోన్ మరమ్మతు ఖర్చు",
  "cricket.lv":"సిక్సర్‌కు పరుగులు","cricket.ln":"బంతులు","cricket.lx":"ఒక బంతికి పరుగులు",
  "c.avg":"ప్రయత్నాల నడుస్తున్న సగటు",
  "t1":"E(X) = Σ x · P(x) = {sum} = {E}. ప్రతి విలువ దాని సంభావ్యతకు అనుగుణంగా లెక్కలోకి వస్తుంది.",
  "t2":"{n} {ln}లో మొత్తం సుమారు n × E(X) = {tot} ఆశించవచ్చు. ఒక్కో ఫలితం మాత్రం చాలా మారుతుంది: σ = {sd}.",
  "t3.dice":"అడగండి: ఆరుకు {v} పాయింట్లు అయితే E(X) = {E}. సాధారణ పాచికతో పోల్చండి, అక్కడ E(X) = 3.5. కొత్త నియమం ఆడే అందరికీ న్యాయమేనా?",
  "t3.raffle":"అడగండి: ఒక టికెట్ బహుమతి అంచనా విలువ {E}. టికెట్ ధర దానికంటే ఎక్కువైతే మిగతాది ఎక్కడికి వెళ్తుంది? (పాఠశాల నిధికి: లక్కీ డ్రా ఉద్దేశం అదే.)",
  "t3.insurance":"అడగండి: ఒక ఫోన్‌కు ఏడాది మరమ్మతు ఖర్చు అంచనా విలువ {E}. వార్షిక రుసుము {E} కంటే కొంచెం ఎక్కువ ఎందుకు ఉండాలి? (నిర్వహణ ఖర్చులు: బీమా సంస్థ చాలా ఫోన్లను కలిపి చూస్తుంది.)",
  "t3.cricket":"అడగండి: బంతికి అంచనా పరుగులు {E}, కాబట్టి {n} బంతుల్లో సుమారు {tot} పరుగులు. E(X) కి ఏ ఫలితం ఎక్కువగా కలుపుతుంది?",
  "t4":"కుడివైపు గీత ఒకదాని తర్వాత ఒక ప్రయత్నం నడుస్తున్న సగటు: మొదట ఊగుతుంది, తర్వాత E(X) దగ్గర స్థిరపడుతుంది. ఇదే పెద్ద సంఖ్యల నియమం.",
  "q1.dice":"బోర్డుపై: ఆరు పడితే {v} పాయింట్లు (సంభావ్యత {p}%), 1 నుండి 5 ముఖాలకు అదే సంఖ్య, అవి మిగతా సంభావ్యతను పంచుకుంటాయి. E(X), {n} విసురుల అంచనా మొత్తం కనుగొనండి.",
  "q1.raffle":"బోర్డుపై: పెద్ద బహుమతి విలువ {v} (సంభావ్యత {p}%), 100 చిన్న బహుమతి లేదా ఏమీ లేకపోవడం మిగతాది పంచుకుంటాయి. ఒక టికెట్, {n} టికెట్ల బహుమతి అంచనా విలువ కనుగొనండి.",
  "q1.insurance":"బోర్డుపై: ఏడాదిలో ఫోన్ మరమ్మతు ఖర్చు {v}, సంభావ్యత {p}%, లేకపోతే ఏమీ లేదు. ఒక ఫోన్‌కు, {n} ఫోన్లకు అంచనా ఖర్చు కనుగొనండి.",
  "q1.cricket":"బోర్డుపై: సిక్సర్ ({v} పరుగులు) సంభావ్యత {p}%; 0, 1, 2, 3, 4 పరుగులు మిగతాది పంచుకుంటాయి. బంతికి, {n} బంతులకు అంచనా పరుగులు కనుగొనండి.",
  "q2":"ఒక స్పిన్నర్‌కు 4 సమాన భాగాలు, వాటిపై {a}, {b}, {c}, {d}. ఒక తిప్పుకు అంచనా విలువ కనుగొనండి.",
  "q3":"పాఠశాల మేళాలో {N} లక్కీ డ్రా టికెట్లు అమ్మారు. ఒక టికెట్‌కు {V} విలువైన బహుమతి, రెండు టికెట్లకు 50 విలువైన బహుమతులు, మిగతావాటికి ఏమీ లేదు. ఒక టికెట్ బహుమతి అంచనా విలువ కనుగొనండి.",
  "q4":"ఒక బ్యాటర్ ఒక బంతికి 0, 1, 2, 4, 6 పరుగులను వరుసగా {p0}, {p1}, {p2}, {p4}, {p6} సంభావ్యతలతో చేస్తాడు. బంతికి, ఓవర్‌కు (6 బంతులు) అంచనా పరుగులు కనుగొనండి.",
  "ex.survey":"📋 సర్వే దత్తాంశం: ఒక్కో విద్యార్థికి తోబుట్టువులు",
  "survey.lv":"పై సమూహం తోబుట్టువులు",
  "survey.ln":"విద్యార్థులు",
  "survey.lx":"ఒక్కో విద్యార్థికి తోబుట్టువులు",
  "t3.survey":"ఈ సంభావ్యతలు నమూనా నుంచి కాదు, దత్తాంశం నుంచి: ప్రతిదీ తరగతి సర్వేలో సాపేక్ష పౌనఃపున్యం (లెక్క ÷ మొత్తం). E(X) = {E} తోబుట్టువుల సగటు సంఖ్య; {n} మంది విద్యార్థులకు సుమారు {tot} ఆశించవచ్చు.",
  "q1.survey":"బోర్డుపై: సర్వే తోబుట్టువుల అనుభవ విభాజనం ఇస్తుంది (పై సమూహం {v} తోబుట్టువులు, {p} %). E(X), {n} విద్యార్థులకు ఆశించిన మొత్తం కనుగొను.",
  "t5":"యాదృచ్ఛిక చరరాశుల కలయిక: E(aX + b) = aE(X) + b, σ(aX + b) = |a|σ. స్వతంత్ర X, Y లకు E(X + Y) = E(X) + E(Y), విస్తృతులు కూడుతాయి: σ² = σ²(X) + σ²(Y).",
  "t6":"న్యాయమైన నిర్ణయాలు: ఆశించిన లాభం 0 అయితే ఆట న్యాయం. చీటీలు, తిరిగే ముల్లు, యాదృచ్ఛిక సంఖ్యా జనకాలు అందరికీ సమాన అవకాశం ఇస్తాయి, అందుకే సమాన స్థితిని న్యాయంగా తేలుస్తాయి.",
  "q5":"X సగటు {m}, ప్రామాణిక విచలనం {s}; Y సగటు {m2}, ప్రామాణిక విచలనం {s2}, స్వతంత్రం. {a}X + {b}, X + Y ల సగటు, ప్రామాణిక విచలనం కనుగొను.",
  "q6":"ఆడటానికి {c}; ఆరు వస్తే {w} గెలుపు, ఇంకేది వచ్చినా ఏమీ లేదు. ఆశించిన లాభం ఎంత? ఆట న్యాయమా?",
  "s6f":"ఆశించిన లాభం 0 → న్యాయం",
  "s6u":"రుణ ఆశించిన లాభం → ఆటగాడికి అన్యాయం",
  "a6f":"E = {e}: న్యాయం",
  "a6u":"E = {e}: న్యాయం కాదు"
 },
 ta:{
   "sw.dice":"பகடை விளையாட்டில் ஆறுக்கு {v} புள்ளிகள், மற்ற முகங்களுக்கு அவற்றின் எண் அளவு புள்ளிகள்.","sw.raffle":"பள்ளிக் கண்காட்சிக் குலுக்கலில் பெரிய பரிசின் மதிப்பு {v}, அதை வெல்லும் வாய்ப்பு {p} %.","sw.insurance":"கைபேசி பழுதுபார்க்க {v} ஆகிறது, ஓர் ஆண்டில் ஒரு கைபேசிக்குப் பழுதுபார்ப்பு தேவைப்படும் வாய்ப்பு {p} %.","sw.cricket":"கிரிக்கெட்டில் ஒரு பந்தில் 0, 1, 2, 3, 4 அல்லது 6 ஓட்டங்கள் வரலாம்; ஆறு ({v} ஓட்டங்கள்) {p} % முறை நிகழ்கிறது.","sw.survey":"ஒரு வகுப்புக் கணக்கெடுப்பு உடன்பிறந்தோரை எண்ணுகிறது; {p} % மாணவர்களுக்கு {v} பேர் உள்ளனர்.","sw.rv":"<b>சமவாய்ப்பு மாறி</b> என்பது வாய்ப்பால் முடிவாகும் ஓர் எண், {lx} போல.","sw.ev":"<b>எதிர்பார்ப்பு மதிப்பு</b> நீண்டகாலச் சராசரி: இயலும் ஒவ்வொரு மதிப்பையும் அதன் வாய்ப்பால் பெருக்கி, பிறகு கூட்டு.","sw.calc":"{sum} = {E}. எனவே சராசரியாக {lx} <b>{E}</b>.","sw.over":"{n} முறை ({ln}) மொத்தம் சுமார் {n} × {e2} = <b>{tot}</b> எதிர்பார். தனித்தனி முடிவுகள் இன்னும் ஏறி இறங்கும்.","sw.try":"செய்து பார்: சிறப்பு முடிவின் வாய்ப்பை மாற்றி, அதன் பட்டையும் தங்க நிற E(X) கோடும் நகர்வதைப் பார்.",
  "name":"சமவாய்ப்பு மாறிகளும் எதிர்பார்ப்பு மதிப்பும்","fsub":"X = வாய்ப்பால் தீர்மானிக்கப்படும் எண்; ஒவ்வொரு மதிப்பு x-க்கும் நிகழ்தகவு P(x) உண்டு, நிகழ்தகவுகளின் கூடுதல் 1",
  "idea":"எதிர்பார்ப்பு மதிப்பு நீண்டகாலச் சராசரி: ஒவ்வொரு மதிப்பையும் அதன் நிகழ்தகவால் பெருக்கிக் கூட்டுங்கள். ஒரு முயற்சியில் எதுவும் வரலாம், ஆனால் பல முயற்சிகளின் சராசரி E(X) அருகே நிலைபெறும்.",
  "p.v":"சிறப்பு விளைவின் மதிப்பு","p.p":"சிறப்பு விளைவின் நிகழ்தகவு","p.n":"முயற்சிகளின் எண்ணிக்கை n",
  "ex.dice":"🎲 பகடை விளையாட்டுப் புள்ளிகள்","ex.raffle":"🎟️ பள்ளிச் சந்தைக் குலுக்கல்","ex.insurance":"📱 கைபேசிக் காப்பீடு","ex.cricket":"🏏 கிரிக்கெட்டில் பந்துக்கு ரன்கள்",
  "dice.lv":"ஆறுக்குப் புள்ளிகள்","dice.ln":"உருட்டல்கள்","dice.lx":"ஓர் உருட்டலுக்குப் புள்ளிகள்",
  "raffle.lv":"பெரிய பரிசின் மதிப்பு","raffle.ln":"சீட்டுகள்","raffle.lx":"ஒரு சீட்டின் பரிசு மதிப்பு",
  "insurance.lv":"பழுது பார்க்கும் செலவு","insurance.ln":"காப்பீடு செய்த கைபேசிகள்","insurance.lx":"ஆண்டில் ஒரு கைபேசிக்குப் பழுது செலவு",
  "cricket.lv":"சிக்சருக்கு ரன்கள்","cricket.ln":"பந்துகள்","cricket.lx":"ஒரு பந்துக்கு ரன்கள்",
  "c.avg":"முயற்சிகளின் ஓடும் சராசரி",
  "t1":"E(X) = Σ x · P(x) = {sum} = {E}. ஒவ்வொரு மதிப்பும் அதன் நிகழ்தகவுக்கு ஏற்பக் கணக்கில் வருகிறது.",
  "t2":"{n} {ln}-இல் மொத்தம் சுமார் n × E(X) = {tot} எதிர்பார்க்கலாம். தனி முடிவுகள் இன்னும் நிறைய மாறும்: σ = {sd}.",
  "t3.dice":"கேளுங்கள்: ஆறுக்கு {v} புள்ளிகள் என்றால் E(X) = {E}. சாதாரணப் பகடையுடன் ஒப்பிடுங்கள், அங்கே E(X) = 3.5. புதிய விதி விளையாடும் அனைவருக்கும் நியாயமா?",
  "t3.raffle":"கேளுங்கள்: ஒரு சீட்டின் பரிசின் எதிர்பார்ப்பு மதிப்பு {E}. சீட்டின் விலை அதைவிட அதிகமென்றால் மீதி எங்கே போகிறது? (பள்ளி நிதிக்கு: குலுக்கலின் நோக்கம் அதுவே.)",
  "t3.insurance":"கேளுங்கள்: ஒரு கைபேசிக்கு ஆண்டுப் பழுது செலவின் எதிர்பார்ப்பு மதிப்பு {E}. ஆண்டுக் கட்டணம் {E}-ஐவிடச் சற்று அதிகமாக ஏன் இருக்க வேண்டும்? (நடத்தும் செலவு: காப்பீட்டு நிறுவனம் பல கைபேசிகளை ஒன்றாகக் கணக்கிடுகிறது.)",
  "t3.cricket":"கேளுங்கள்: பந்துக்கு எதிர்பார்க்கப்படும் ரன்கள் {E}, எனவே {n} பந்துகளில் சுமார் {tot} ரன்கள். E(X)-க்கு எந்த விளைவு அதிகம் சேர்க்கிறது?",
  "t4":"வலப்புறக் கோடு முயற்சிக்கு மேல் முயற்சியின் ஓடும் சராசரி: முதலில் அலைகிறது, பின்னர் E(X) அருகே நிலைபெறுகிறது. இதுவே பெரிய எண்களின் விதி.",
  "q1.dice":"பலகையில்: ஆறு விழுந்தால் {v} புள்ளிகள் (நிகழ்தகவு {p}%), 1 முதல் 5 வரையிலான முகங்களுக்கு அதே எண், அவை மீதி நிகழ்தகவைப் பகிர்கின்றன. E(X), {n} உருட்டல்களின் எதிர்பார்ப்பு மொத்தம் காண்க.",
  "q1.raffle":"பலகையில்: பெரிய பரிசின் மதிப்பு {v} (நிகழ்தகவு {p}%), 100 மதிப்புச் சிறு பரிசு அல்லது எதுவுமில்லை மீதியைப் பகிர்கின்றன. ஒரு சீட்டுக்கும் {n} சீட்டுகளுக்கும் பரிசின் எதிர்பார்ப்பு மதிப்பு காண்க.",
  "q1.insurance":"பலகையில்: ஓர் ஆண்டில் கைபேசிப் பழுது செலவு {v}, நிகழ்தகவு {p}%, இல்லையெனில் எதுவுமில்லை. ஒரு கைபேசிக்கும் {n} கைபேசிகளுக்கும் எதிர்பார்ப்புச் செலவு காண்க.",
  "q1.cricket":"பலகையில்: சிக்சரின் ({v} ரன்கள்) நிகழ்தகவு {p}%; 0, 1, 2, 3, 4 ரன்கள் மீதியைப் பகிர்கின்றன. பந்துக்கும் {n} பந்துகளுக்கும் எதிர்பார்க்கப்படும் ரன்கள் காண்க.",
  "q2":"ஒரு சுழல் சக்கரத்தில் 4 சம பகுதிகள், அவற்றில் {a}, {b}, {c}, {d}. ஒரு சுழற்சியின் எதிர்பார்ப்பு மதிப்பு காண்க.",
  "q3":"பள்ளிச் சந்தையில் {N} குலுக்கல் சீட்டுகள் விற்கப்படுகின்றன. ஒரு சீட்டுக்கு {V} மதிப்புப் பரிசு, இரு சீட்டுகளுக்கு 50 மதிப்புப் பரிசுகள், மற்றவற்றுக்கு எதுவுமில்லை. ஒரு சீட்டின் பரிசின் எதிர்பார்ப்பு மதிப்பு காண்க.",
  "q4":"ஒரு மட்டையாளர் ஒரு பந்தில் 0, 1, 2, 4, 6 ரன்களை முறையே {p0}, {p1}, {p2}, {p4}, {p6} நிகழ்தகவுகளில் எடுக்கிறார். பந்துக்கும் ஓவருக்கும் (6 பந்துகள்) எதிர்பார்க்கப்படும் ரன்கள் காண்க.",
  "ex.survey":"📋 கணக்கெடுப்புத் தரவு: ஒரு மாணவருக்கு உடன்பிறந்தோர்",
  "survey.lv":"மேல் குழுவின் உடன்பிறந்தோர்",
  "survey.ln":"மாணவர்கள்",
  "survey.lx":"ஒரு மாணவருக்கு உடன்பிறந்தோர்",
  "t3.survey":"இந்த நிகழ்தகவுகள் மாதிரியுருவிலிருந்து அல்ல, தரவிலிருந்து: ஒவ்வொன்றும் வகுப்புக் கணக்கெடுப்பின் சார்பு நிகழ்வெண் (எண்ணிக்கை ÷ மொத்தம்). E(X) = {E} உடன்பிறந்தோரின் சராசரி எண்ணிக்கை; {n} மாணவர்களுக்குச் சுமார் {tot} எதிர்பார்க்கலாம்.",
  "q1.survey":"பலகையில்: கணக்கெடுப்பு உடன்பிறந்தோரின் அனுபவப் பரவலைத் தருகிறது (மேல் குழு {v} பேர், {p} %). E(X) ஐயும் {n} மாணவர்களுக்கான எதிர்பார்ப்பு மொத்தத்தையும் காண்க.",
  "t5":"சமவாய்ப்பு மாறிகளை இணைத்தல்: E(aX + b) = aE(X) + b, σ(aX + b) = |a|σ. சார்பற்ற X, Y க்கு E(X + Y) = E(X) + E(Y), மாறுபாடுகள் கூடும்: σ² = σ²(X) + σ²(Y).",
  "t6":"நியாயமான முடிவுகள்: எதிர்பார்ப்பு இலாபம் 0 எனில் விளையாட்டு நியாயமானது. சீட்டு, சுழல் முள், சமவாய்ப்பு எண் உருவாக்கி எல்லோருக்கும் சம வாய்ப்பு தரும்; எனவே சமநிலையை நியாயமாகத் தீர்க்கும்.",
  "q5":"X இன் சராசரி {m}, திட்ட விலக்கம் {s}; Y இன் சராசரி {m2}, திட்ட விலக்கம் {s2}, சார்பற்றவை. {a}X + {b}, X + Y இன் சராசரி, திட்ட விலக்கம் காண்க.",
  "q6":"விளையாட {c}; ஆறு வந்தால் {w} வெற்றி, மற்றவற்றுக்கு ஒன்றுமில்லை. எதிர்பார்ப்பு இலாபம் என்ன? விளையாட்டு நியாயமானதா?",
  "s6f":"எதிர்பார்ப்பு இலாபம் 0 → நியாயம்",
  "s6u":"குறை எதிர்பார்ப்பு இலாபம் → விளையாடுபவருக்கு அநியாயம்",
  "a6f":"E = {e}: நியாயம்",
  "a6u":"E = {e}: நியாயமில்லை"
 },
 kn:{
   "sw.dice":"ದಾಳದ ಆಟದಲ್ಲಿ ಆರಕ್ಕೆ {v} ಅಂಕಗಳು, ಉಳಿದ ಮುಖಗಳಿಗೆ ಅವುಗಳ ಸಂಖ್ಯೆಯಷ್ಟು ಅಂಕಗಳು.","sw.raffle":"ಶಾಲಾ ಜಾತ್ರೆಯ ಲಾಟರಿಯಲ್ಲಿ ದೊಡ್ಡ ಬಹುಮಾನದ ಮೌಲ್ಯ {v}, ಅದನ್ನು ಗೆಲ್ಲುವ ಸಾಧ್ಯತೆ {p} %.","sw.insurance":"ಫೋನ್ ದುರಸ್ತಿಗೆ {v} ಖರ್ಚಾಗುತ್ತದೆ, ಒಂದು ವರ್ಷದಲ್ಲಿ ಫೋನ್‌ಗೆ ದುರಸ್ತಿ ಬೇಕಾಗುವ ಸಾಧ್ಯತೆ {p} %.","sw.cricket":"ಕ್ರಿಕೆಟ್‌ನಲ್ಲಿ ಒಂದು ಚೆಂಡಿಗೆ 0, 1, 2, 3, 4 ಅಥವಾ 6 ರನ್ ಬರಬಹುದು; ಸಿಕ್ಸರ್ ({v} ರನ್) {p} % ಸಲ ಆಗುತ್ತದೆ.","sw.survey":"ತರಗತಿಯ ಸಮೀಕ್ಷೆ ಸಹೋದರ ಸಹೋದರಿಯರನ್ನು ಎಣಿಸುತ್ತದೆ; {p} % ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ {v} ಜನ ಇದ್ದಾರೆ.","sw.rv":"<b>ಯಾದೃಚ್ಛಿಕ ಚರ</b> ಎಂದರೆ ಅದೃಷ್ಟ ನಿರ್ಧರಿಸುವ ಸಂಖ್ಯೆ, {lx} ನಂತೆ.","sw.ev":"<b>ನಿರೀಕ್ಷಿತ ಮೌಲ್ಯ</b> ದೀರ್ಘಕಾಲದ ಸರಾಸರಿ: ಸಾಧ್ಯವಿರುವ ಪ್ರತಿ ಮೌಲ್ಯವನ್ನು ಅದರ ಸಾಧ್ಯತೆಯಿಂದ ಗುಣಿಸಿ, ನಂತರ ಕೂಡಿಸು.","sw.calc":"{sum} = {E}. ಆದ್ದರಿಂದ ಸರಾಸರಿಯಾಗಿ {lx} <b>{E}</b>.","sw.over":"{n} ಸಲ ({ln}) ಒಟ್ಟು ಸುಮಾರು {n} × {e2} = <b>{tot}</b> ನಿರೀಕ್ಷಿಸು. ಒಂದೊಂದು ಫಲಿತಾಂಶ ಮಾತ್ರ ಏರಿಳಿಯುತ್ತಲೇ ಇರುತ್ತದೆ.","sw.try":"ಮಾಡಿ ನೋಡು: ವಿಶೇಷ ಫಲಿತಾಂಶದ ಸಾಧ್ಯತೆ ಬದಲಿಸು, ಅದರ ಪಟ್ಟಿ ಮತ್ತು ಚಿನ್ನದ E(X) ಗೆರೆ ಚಲಿಸುವುದನ್ನು ನೋಡು.",
  "name":"ಯಾದೃಚ್ಛಿಕ ಚರಗಳು ಮತ್ತು ನಿರೀಕ್ಷಿತ ಮೌಲ್ಯ","fsub":"X = ಆಕಸ್ಮಿಕವಾಗಿ ನಿರ್ಧಾರವಾಗುವ ಸಂಖ್ಯೆ; ಪ್ರತಿ ಮೌಲ್ಯ x ಗೆ ಸಂಭವನೀಯತೆ P(x) ಇದೆ, ಸಂಭವನೀಯತೆಗಳ ಮೊತ್ತ 1",
  "idea":"ನಿರೀಕ್ಷಿತ ಮೌಲ್ಯ ದೀರ್ಘಕಾಲದ ಸರಾಸರಿ: ಪ್ರತಿ ಮೌಲ್ಯವನ್ನು ಅದರ ಸಂಭವನೀಯತೆಯಿಂದ ಗುಣಿಸಿ ಕೂಡಿಸಿ. ಒಂದು ಪ್ರಯತ್ನದಲ್ಲಿ ಏನು ಬೇಕಾದರೂ ಬರಬಹುದು, ಆದರೆ ಹಲವು ಪ್ರಯತ್ನಗಳ ಸರಾಸರಿ E(X) ಬಳಿ ನೆಲೆಗೊಳ್ಳುತ್ತದೆ.",
  "p.v":"ವಿಶೇಷ ಫಲಿತಾಂಶದ ಮೌಲ್ಯ","p.p":"ವಿಶೇಷ ಫಲಿತಾಂಶದ ಸಂಭವನೀಯತೆ","p.n":"ಪ್ರಯತ್ನಗಳ ಸಂಖ್ಯೆ n",
  "ex.dice":"🎲 ದಾಳದ ಆಟದ ಅಂಕಗಳು","ex.raffle":"🎟️ ಶಾಲಾ ಮೇಳದ ಲಕ್ಕಿ ಡ್ರಾ","ex.insurance":"📱 ಫೋನ್ ವಿಮೆ","ex.cricket":"🏏 ಕ್ರಿಕೆಟ್‌ನಲ್ಲಿ ಪ್ರತಿ ಎಸೆತಕ್ಕೆ ರನ್",
  "dice.lv":"ಆರಕ್ಕೆ ಅಂಕಗಳು","dice.ln":"ಉರುಳಿಸುವಿಕೆಗಳು","dice.lx":"ಪ್ರತಿ ಉರುಳಿಸುವಿಕೆಗೆ ಅಂಕ",
  "raffle.lv":"ದೊಡ್ಡ ಬಹುಮಾನದ ಮೌಲ್ಯ","raffle.ln":"ಟಿಕೆಟ್‌ಗಳು","raffle.lx":"ಒಂದು ಟಿಕೆಟ್‌ನ ಬಹುಮಾನ ಮೌಲ್ಯ",
  "insurance.lv":"ದುರಸ್ತಿ ವೆಚ್ಚ","insurance.ln":"ವಿಮೆ ಮಾಡಿದ ಫೋನ್‌ಗಳು","insurance.lx":"ವರ್ಷದಲ್ಲಿ ಒಂದು ಫೋನ್‌ನ ದುರಸ್ತಿ ವೆಚ್ಚ",
  "cricket.lv":"ಸಿಕ್ಸರ್‌ಗೆ ರನ್","cricket.ln":"ಎಸೆತಗಳು","cricket.lx":"ಒಂದು ಎಸೆತಕ್ಕೆ ರನ್",
  "c.avg":"ಪ್ರಯತ್ನಗಳ ಚಲಿಸುವ ಸರಾಸರಿ",
  "t1":"E(X) = Σ x · P(x) = {sum} = {E}. ಪ್ರತಿ ಮೌಲ್ಯ ಅದರ ಸಂಭವನೀಯತೆಯ ಅನುಪಾತದಲ್ಲಿ ಲೆಕ್ಕಕ್ಕೆ ಬರುತ್ತದೆ.",
  "t2":"{n} {ln} ನಲ್ಲಿ ಒಟ್ಟು ಸುಮಾರು n × E(X) = {tot} ನಿರೀಕ್ಷಿಸಿ. ಒಂಟಿ ಫಲಿತಾಂಶಗಳು ಮಾತ್ರ ತುಂಬಾ ಬದಲಾಗುತ್ತವೆ: σ = {sd}.",
  "t3.dice":"ಕೇಳಿ: ಆರಕ್ಕೆ {v} ಅಂಕ ಇದ್ದರೆ E(X) = {E}. ಸಾಮಾನ್ಯ ದಾಳದೊಂದಿಗೆ ಹೋಲಿಸಿ, ಅಲ್ಲಿ E(X) = 3.5. ಹೊಸ ನಿಯಮ ಆಡುವ ಎಲ್ಲರಿಗೂ ನ್ಯಾಯವೇ?",
  "t3.raffle":"ಕೇಳಿ: ಒಂದು ಟಿಕೆಟ್‌ನ ಬಹುಮಾನದ ನಿರೀಕ್ಷಿತ ಮೌಲ್ಯ {E}. ಟಿಕೆಟ್ ಬೆಲೆ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಾದರೆ ಉಳಿದದ್ದು ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತದೆ? (ಶಾಲಾ ನಿಧಿಗೆ: ಲಕ್ಕಿ ಡ್ರಾದ ಉದ್ದೇಶ ಅದೇ.)",
  "t3.insurance":"ಕೇಳಿ: ಒಂದು ಫೋನ್‌ನ ವಾರ್ಷಿಕ ದುರಸ್ತಿ ವೆಚ್ಚದ ನಿರೀಕ್ಷಿತ ಮೌಲ್ಯ {E}. ವಾರ್ಷಿಕ ಶುಲ್ಕ {E} ಗಿಂತ ಸ್ವಲ್ಪ ಹೆಚ್ಚಿರಬೇಕು ಏಕೆ? (ನಿರ್ವಹಣಾ ವೆಚ್ಚ: ವಿಮಾ ಸಂಸ್ಥೆ ಹಲವು ಫೋನ್‌ಗಳನ್ನು ಒಟ್ಟಿಗೆ ಲೆಕ್ಕ ಹಾಕುತ್ತದೆ.)",
  "t3.cricket":"ಕೇಳಿ: ಪ್ರತಿ ಎಸೆತಕ್ಕೆ ನಿರೀಕ್ಷಿತ ರನ್ {E}, ಆದ್ದರಿಂದ {n} ಎಸೆತಗಳಲ್ಲಿ ಸುಮಾರು {tot} ರನ್. E(X) ಗೆ ಯಾವ ಫಲಿತಾಂಶ ಹೆಚ್ಚು ಸೇರಿಸುತ್ತದೆ?",
  "t4":"ಬಲಭಾಗದ ಗೆರೆ ಒಂದರ ನಂತರ ಒಂದು ಪ್ರಯತ್ನದ ಚಲಿಸುವ ಸರಾಸರಿ: ಮೊದಲು ಅಲುಗಾಡುತ್ತದೆ, ನಂತರ E(X) ಬಳಿ ನೆಲೆಗೊಳ್ಳುತ್ತದೆ. ಇದೇ ದೊಡ್ಡ ಸಂಖ್ಯೆಗಳ ನಿಯಮ.",
  "q1.dice":"ಫಲಕದಲ್ಲಿ: ಆರು ಬಿದ್ದರೆ {v} ಅಂಕ (ಸಂಭವನೀಯತೆ {p}%), 1 ರಿಂದ 5 ಮುಖಗಳಿಗೆ ಅದೇ ಸಂಖ್ಯೆ, ಅವು ಉಳಿದ ಸಂಭವನೀಯತೆ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ. E(X) ಮತ್ತು {n} ಉರುಳಿಸುವಿಕೆಗಳ ನಿರೀಕ್ಷಿತ ಒಟ್ಟು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.raffle":"ಫಲಕದಲ್ಲಿ: ದೊಡ್ಡ ಬಹುಮಾನದ ಮೌಲ್ಯ {v} (ಸಂಭವನೀಯತೆ {p}%), 100 ರ ಸಣ್ಣ ಬಹುಮಾನ ಅಥವಾ ಏನೂ ಇಲ್ಲ ಉಳಿದದ್ದನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ. ಒಂದು ಟಿಕೆಟ್ ಮತ್ತು {n} ಟಿಕೆಟ್‌ಗಳ ಬಹುಮಾನದ ನಿರೀಕ್ಷಿತ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.insurance":"ಫಲಕದಲ್ಲಿ: ವರ್ಷದಲ್ಲಿ ಫೋನ್ ದುರಸ್ತಿ ವೆಚ್ಚ {v}, ಸಂಭವನೀಯತೆ {p}%, ಇಲ್ಲದಿದ್ದರೆ ಏನೂ ಇಲ್ಲ. ಒಂದು ಫೋನ್ ಮತ್ತು {n} ಫೋನ್‌ಗಳ ನಿರೀಕ್ಷಿತ ವೆಚ್ಚ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.cricket":"ಫಲಕದಲ್ಲಿ: ಸಿಕ್ಸರ್ ({v} ರನ್) ಸಂಭವನೀಯತೆ {p}%; 0, 1, 2, 3, 4 ರನ್ ಉಳಿದದ್ದನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ. ಪ್ರತಿ ಎಸೆತಕ್ಕೆ ಮತ್ತು {n} ಎಸೆತಗಳಿಗೆ ನಿರೀಕ್ಷಿತ ರನ್ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ತಿರುಗುಚಕ್ರಕ್ಕೆ 4 ಸಮ ಭಾಗಗಳು, ಅವುಗಳ ಮೇಲೆ {a}, {b}, {c}, {d}. ಒಂದು ತಿರುಗಿಸುವಿಕೆಯ ನಿರೀಕ್ಷಿತ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಶಾಲಾ ಮೇಳದಲ್ಲಿ {N} ಲಕ್ಕಿ ಡ್ರಾ ಟಿಕೆಟ್‌ಗಳು ಮಾರಾಟವಾಗುತ್ತವೆ. ಒಂದು ಟಿಕೆಟ್‌ಗೆ {V} ಮೌಲ್ಯದ ಬಹುಮಾನ, ಎರಡು ಟಿಕೆಟ್‌ಗಳಿಗೆ 50 ಮೌಲ್ಯದ ಬಹುಮಾನ, ಉಳಿದವಕ್ಕೆ ಏನೂ ಇಲ್ಲ. ಒಂದು ಟಿಕೆಟ್‌ನ ಬಹುಮಾನದ ನಿರೀಕ್ಷಿತ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಬ್ಬ ಬ್ಯಾಟರ್ ಒಂದು ಎಸೆತದಲ್ಲಿ 0, 1, 2, 4, 6 ರನ್‌ಗಳನ್ನು ಕ್ರಮವಾಗಿ {p0}, {p1}, {p2}, {p4}, {p6} ಸಂಭವನೀಯತೆಯಲ್ಲಿ ಗಳಿಸುತ್ತಾನೆ. ಪ್ರತಿ ಎಸೆತಕ್ಕೆ ಮತ್ತು ಪ್ರತಿ ಓವರ್‌ಗೆ (6 ಎಸೆತ) ನಿರೀಕ್ಷಿತ ರನ್ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "ex.survey":"📋 ಸಮೀಕ್ಷಾ ದತ್ತಾಂಶ: ಪ್ರತಿ ವಿದ್ಯಾರ್ಥಿಗೆ ಒಡಹುಟ್ಟಿದವರು",
  "survey.lv":"ಮೇಲಿನ ಗುಂಪಿನ ಒಡಹುಟ್ಟಿದವರು",
  "survey.ln":"ವಿದ್ಯಾರ್ಥಿಗಳು",
  "survey.lx":"ಪ್ರತಿ ವಿದ್ಯಾರ್ಥಿಗೆ ಒಡಹುಟ್ಟಿದವರು",
  "t3.survey":"ಈ ಸಂಭವನೀಯತೆಗಳು ಮಾದರಿಯಿಂದಲ್ಲ, ದತ್ತಾಂಶದಿಂದ: ಪ್ರತಿಯೊಂದೂ ತರಗತಿ ಸಮೀಕ್ಷೆಯ ಸಾಪೇಕ್ಷ ಆವೃತ್ತಿ (ಎಣಿಕೆ ÷ ಒಟ್ಟು). E(X) = {E} ಒಡಹುಟ್ಟಿದವರ ಸರಾಸರಿ ಸಂಖ್ಯೆ; {n} ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸುಮಾರು {tot} ನಿರೀಕ್ಷಿಸಬಹುದು.",
  "q1.survey":"ಫಲಕದಲ್ಲಿ: ಸಮೀಕ್ಷೆ ಒಡಹುಟ್ಟಿದವರ ಅನುಭವ ವಿತರಣೆ ಕೊಡುತ್ತದೆ (ಮೇಲಿನ ಗುಂಪು {v}, {p} %). E(X) ಮತ್ತು {n} ವಿದ್ಯಾರ್ಥಿಗಳ ನಿರೀಕ್ಷಿತ ಒಟ್ಟು ಕಂಡುಹಿಡಿ.",
  "t5":"ಯಾದೃಚ್ಛಿಕ ಚರಗಳ ಸಂಯೋಜನೆ: E(aX + b) = aE(X) + b, σ(aX + b) = |a|σ. ಸ್ವತಂತ್ರ X, Y ಗೆ E(X + Y) = E(X) + E(Y), ಚದುರಿಕೆಗಳು ಕೂಡುತ್ತವೆ: σ² = σ²(X) + σ²(Y).",
  "t6":"ನ್ಯಾಯಯುತ ನಿರ್ಧಾರ: ನಿರೀಕ್ಷಿತ ಲಾಭ 0 ಆದರೆ ಆಟ ನ್ಯಾಯಯುತ. ಚೀಟಿ, ತಿರುಗುವ ಮುಳ್ಳು, ಯಾದೃಚ್ಛಿಕ ಸಂಖ್ಯಾ ಜನಕಗಳು ಎಲ್ಲರಿಗೂ ಸಮಾನ ಅವಕಾಶ ಕೊಡುತ್ತವೆ; ಅದಕ್ಕೇ ಸಮಸ್ಥಿತಿಯನ್ನು ನ್ಯಾಯವಾಗಿ ಬಿಡಿಸುತ್ತವೆ.",
  "q5":"X ಸರಾಸರಿ {m}, ಪ್ರಮಾಣಿತ ವಿಚಲನ {s}; Y ಸರಾಸರಿ {m2}, ಪ್ರಮಾಣಿತ ವಿಚಲನ {s2}, ಸ್ವತಂತ್ರ. {a}X + {b} ಮತ್ತು X + Y ಯ ಸರಾಸರಿ, ಪ್ರಮಾಣಿತ ವಿಚಲನ ಕಂಡುಹಿಡಿ.",
  "q6":"ಆಡಲು {c}; ಆರು ಬಂದರೆ {w} ಗೆಲುವು, ಉಳಿದವಕ್ಕೆ ಏನೂ ಇಲ್ಲ. ನಿರೀಕ್ಷಿತ ಲಾಭ ಎಷ್ಟು? ಆಟ ನ್ಯಾಯಯುತವೇ?",
  "s6f":"ನಿರೀಕ್ಷಿತ ಲಾಭ 0 → ನ್ಯಾಯಯುತ",
  "s6u":"ಋಣ ನಿರೀಕ್ಷಿತ ಲಾಭ → ಆಟಗಾರನಿಗೆ ಅನ್ಯಾಯ",
  "a6f":"E = {e}: ನ್ಯಾಯಯುತ",
  "a6u":"E = {e}: ನ್ಯಾಯಯುತವಲ್ಲ"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, rvw = route-boost words
kw:{
  en:{law:["expected value","expectation","random variable","probability distribution","long-run average","law of large numbers"],
    ex:{survey:["siblings", "survey data", "empirical"],dice:["dice","die ","six scores","rolls"],raffle:["raffle","lucky draw","ticket","prize"],insurance:["insurance","insured","repair"],cricket:["cricket","per over","per ball"]},
    param:{v:["value"],p:["probability"],n:["trials"]},
    rvw:["expected value","expectation","random variable","probability distribution","law of large numbers"]},
  es:{law:["valor esperado","esperanza matemática","variable aleatoria","distribución de probabilidad","ley de los grandes números"],
    ex:{survey:["hermanos", "datos de encuesta", "empírica"],dice:["dado","dados","tiradas"],raffle:["rifa","boleto","premio"],insurance:["seguro","asegurad","reparación"],cricket:["críquet","cricket","por over","por bola"]},
    param:{v:["valor"],p:["probabilidad"],n:["intentos"]},
    rvw:["valor esperado","esperanza matemática","variable aleatoria","distribución de probabilidad","ley de los grandes números"]},
  hi:{law:["प्रत्याशित मान","प्रत्याशा","यादृच्छिक चर","प्रायिकता बंटन"],
    ex:{survey:["भाई-बहन", "सर्वे आँकड़े", "आनुभविक"],dice:["पासा","पासे","छक्का आने"],raffle:["लकी ड्रॉ","टिकट","इनाम"],insurance:["बीमा","मरम्मत"],cricket:["क्रिकेट","ओवर","प्रति गेंद"]},
    param:{v:["मान"],p:["प्रायिकता"],n:["प्रयास"]},
    rvw:["प्रत्याशित मान","प्रत्याशा","यादृच्छिक चर","प्रायिकता बंटन"]},
  te:{law:["అంచనా విలువ","ఆశించిన విలువ","యాదృచ్ఛిక చలరాశి","సంభావ్యతా విభాజనం"],
    ex:{survey:["తోబుట్టువులు", "సర్వే దత్తాంశం"],dice:["పాచిక","పాచికల"],raffle:["లక్కీ డ్రా","టికెట్","బహుమతి"],insurance:["బీమా","మరమ్మతు"],cricket:["క్రికెట్","ఓవర్","బంతికి"]},
    param:{v:["విలువ"],p:["సంభావ్యత"],n:["ప్రయత్నాలు"]},
    rvw:["అంచనా విలువ","ఆశించిన విలువ","యాదృచ్ఛిక చలరాశి","సంభావ్యతా విభాజనం"]},
  ta:{law:["எதிர்பார்ப்பு மதிப்பு","சமவாய்ப்பு மாறி","நிகழ்தகவுப் பரவல்"],
    ex:{survey:["உடன்பிறந்தோர்", "கணக்கெடுப்புத் தரவு"],dice:["பகடை"],raffle:["குலுக்கல்","சீட்டு","பரிசு"],insurance:["காப்பீடு","பழுது"],cricket:["கிரிக்கெட்","ஓவர்","பந்துக்கு"]},
    param:{v:["மதிப்பு"],p:["நிகழ்தகவு"],n:["முயற்சி"]},
    rvw:["எதிர்பார்ப்பு மதிப்பு","சமவாய்ப்பு மாறி","நிகழ்தகவுப் பரவல்"]},
  kn:{law:["ನಿರೀಕ್ಷಿತ ಮೌಲ್ಯ","ಯಾದೃಚ್ಛಿಕ ಚರ","ಸಂಭವನೀಯತಾ ವಿತರಣೆ"],
    ex:{survey:["ಒಡಹುಟ್ಟಿದವರು", "ಸಮೀಕ್ಷಾ ದತ್ತಾಂಶ"],dice:["ದಾಳ"],raffle:["ಲಕ್ಕಿ ಡ್ರಾ","ರಾಫಲ್","ಟಿಕೆಟ್","ಬಹುಮಾನ"],insurance:["ವಿಮೆ","ದುರಸ್ತಿ"],cricket:["ಕ್ರಿಕೆಟ್","ಓವರ್","ಎಸೆತಕ್ಕೆ"]},
    param:{v:["ಮೌಲ್ಯ"],p:["ಸಂಭವನೀಯತೆ"],n:["ಪ್ರಯತ್ನ"]},
    rvw:["ನಿರೀಕ್ಷಿತ ಮೌಲ್ಯ","ಯಾದೃಚ್ಛಿಕ ಚರ","ಸಂಭವನೀಯತಾ ವಿತರಣೆ"]}
}
});
})(window.TB);
