// Theory of Computation (finite state machines, regular expressions, BNF, Turing machines, the halting problem) — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. Code on the canvas is plain text, never run.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='automata', tx0=TB.tr(ID);
const LG=()=>(window.TEACH&&window.TEACH.lang)||'en', NL=()=>/^(hi|te|ta|kn)$/.test(LG());
// code stays code: in hi/te/ta/kn a word joiner (U+2060) sits inside Latin keywords so they are not read as untranslated English
const WJ=w=>w.replace(/([A-Za-z]{2})(?=[A-Za-z])/g,'$1\u2060');
const JA=s=>String(s).replace(/[A-Za-z]{3,}/g,WJ), JN=s=>NL()?JA(s):String(s);
// all=true marks code: joined in every language but English, so code identical to the English code is not read as untranslated text
const J=(s,all)=>all?(LG()==='en'?String(s):JA(s)):(NL()?String(s).replace(/\b[A-Z]{3,}\b/g,WJ):String(s));
const tx=(k,v)=>J(tx0(k,v),/^k\./.test(k));
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
const MODES=['⚙️ q₀ ⇄ q₁','✳️ [1-9][0-9]❴5❵','📜 ::=','📼 ⊔ ▶ ⊔','♾️ H(P, x) ?'], md=v=>Math.max(0,MODES.indexOf(v));
const collatz=n=>{ if(n<1) return {halts:false,steps:Infinity,seq:[0,0,0,0],max:0}; const seq=[n]; let x=n, max=n; while(x!==1&&seq.length<2000){ x=x%2?3*x+1:x/2; seq.push(x); if(x>max) max=x; } return {halts:true,steps:seq.length-1,seq,max}; };
// Turing machine: add 1 to a binary number. returns the configurations [tape, head, state]
const tmRun=bits=>{ const tape=['⊔',...bits.split(''),'⊔']; let h=1, s='q₀'; const cf=[[tape.join(''),h,s]]; let g=0;
  while(s!=='q_H'&&g<200){ g++; const ch=tape[h];
    if(s==='q₀'){ if(ch==='⊔'){ s='q₁'; h--; } else h++; }
    else { if(ch==='1'){ tape[h]='0'; h--; } else { tape[h]='1'; s='q_H'; if(h===0){ tape.unshift('⊔'); h=1; } } }
    cf.push([tape.join(''),h,s]); }
  return cf; };
const HCODE={en:['def P(n):','  while n != 1:','    if n % 2 == 0: n = n // 2','    else: n = 3 * n + 1','  return "halted"'],es:['def P(n):','  mientras n != 1:','    si n % 2 == 0: n = n // 2','    si no: n = 3 * n + 1','  devolver "parado"']};
const TMT=['(q₀, 0) → (q₀, 0, R)','(q₀, 1) → (q₀, 1, R)','(q₀, ⊔) → (q₁, ⊔, L)','(q₁, 1) → (q₁, 0, L)','(q₁, 0) → (q_H, 1, ·)','(q₁, ⊔) → (q_H, 1, ·)'];
TB.topic({
id:ID, subj:'math', ord:148, short:'q₀ —1→ q₁ · [0-9]❴5❵ · ::= · ⊔▶⊔ · H?',
hint:[],
route:[{re:'finite state machine|finite[- ]state automat|state transition diagram|\\bfsm\\b|mealy machine|moore machine|regular expressions?|\\bregex|regular language|backus|\\bbnf\\b|syntax diagram|context[- ]free|turing machine|universal (turing )?machine|halting problem|theory of computation|aut[oó]mata finit|m[aá]quina de estados|expresi[oó]n regular|m[aá]quina de turing|problema de la parada|diagrama de sintaxis|परिमित अवस्था|नियमित व्यंजक|ट्यूरिंग मशीन|हॉल्टिंग समस्या|रुकने की समस्या|పరిమిత స్థితి|క్రమ సమాసం|ట్యూరింగ్ యంత్రం|ఆగే సమస్య|வரம்புநிலை இயந்திர|முடிவுறு நிலை இயந்திர|ஒழுங்குக் கோவை|டூரிங் இயந்திர|நிறுத்தல் சிக்கல்|ಸೀಮಿತ ಸ್ಥಿತಿ ಯಂತ್ರ|ನಿಯತ ಅಭಿವ್ಯಕ್ತಿ|ಟ್ಯೂರಿಂಗ್ ಯಂತ್ರ|ನಿಲುಗಡೆ ಸಮಸ್ಯೆ',s:18}],
formula:'δ(q, a) → (q′, b) · regex ⇔ FSM · <A> ::= α | β · δ(q, s) → (q′, s′, L/R) · H(P, x) ?',
params:{ m:{l:'p.m',choice:MODES}, n:{l:'p.n',u:'',min:0,max:999999,step:1} },
examples:[
  {id:'modem',set:{m:MODES[0],n:45}},
  {id:'pin',set:{m:MODES[1],n:400001}},
  {id:'calc',set:{m:MODES[2],n:1024}},
  {id:'counter',set:{m:MODES[3],n:11}},
  {id:'puzzle',set:{m:MODES[4],n:27}}
],
calc(p){ const m=md(p.m), n=Math.round(clamp(+p.n||0,0,999999)), b=n.toString(2), s=String(n);
  const st=['E']; const out=[]; let q='E'; for(const ch of b){ if(ch==='1'){ out.push(q==='E'?'1':'0'); q=q==='E'?'O':'E'; } else out.push(q==='E'?'0':'1'); st.push(q); }
  const ones=(b.match(/1/g)||[]).length, match=s.length===6&&s[0]!=='0', cf=tmRun(b), cz=collatz(n);
  return {m,n,b,s,st,out,ones,acc:ones%2===0,match,cf,tm:cf.length-1,res:cf[cf.length-1][0].replace(/⊔/g,''),cz,d:s.length}; },
vals(p,r,ex){ const m=r.m;
  if(m===0) return [[tx('v.in'),r.b],[tx('v.ones'),fmt(r.ones)],[tx('v.state'),r.st[r.st.length-1]+' '+(r.acc?tx('c.acc'):tx('c.rej'))],[tx('v.out'),r.out.join('').slice(-12)]];
  if(m===1) return [[tx('v.typed'),r.s],[tx('v.digits'),fmt(r.d)],[tx('v.match'),r.match?'✔':'✘'],['|L|','9 × 10⁵ = 900000']];
  if(m===2) return [[tx('v.num'),r.s],[tx('v.digits'),fmt(r.d)],[tx('v.rules'),fmt(2*r.d)],[tx('v.depth'),fmt(r.d)]];
  if(m===3) return [[tx('v.tin'),r.b],[tx('v.tout'),r.res],[tx('v.steps'),fmt(r.tm)],[tx('v.check'),fmt(r.n)+' + 1 = '+fmt(r.n+1)]];
  return [['n',fmt(r.n)],[tx('v.csteps'),r.cz.halts?fmt(r.cz.steps):'∞'],[tx('v.max'),fmt(r.cz.max)]]; },
simple(p,r,ex){ const m=r.m, n=fmt(r.n), pl=(c,a,b)=>fmt(c)+' '+(c===1?a:b), out=[];
  if(m===0){ out.push(`A modem sends ${n} as the binary code ${r.b} and checks it with a <b>state machine</b>: a tiny machine with just two states, "even" (E) and "odd" (O).`);
    out.push(`It reads one digit at a time. Each 1 flips the state; each 0 keeps it. At the end, E means an even number of 1s (accepted).`);
    out.push(`${r.b} has ${pl(r.ones,'one','ones')}, so it ends in state <b>${r.st[r.st.length-1]}</b>: ${r.acc?'<b>accepted</b>':'<b>rejected</b> (odd number of 1s, maybe an error)'}.`);
    out.push(`Try it: change the number by 1 and watch the final state flip.`); return out; }
  if(m===1){ out.push(`A PIN must be exactly 6 digits and not start with 0. You typed ${r.s}.`);
    out.push(`A <b>regular expression</b> is a pattern for text: ^[1-9][0-9]{5}$ means "one digit 1–9, then exactly five digits 0–9".`.replace('{5}','❴5❵'));
    out.push(r.match?`${r.s} has 6 digits and starts with ${r.s[0]}: it <b>matches</b>.`:`${r.s} has ${pl(r.d,'digit','digits')}${r.d===6?' but starts with 0':''}: it does <b>not match</b>.`);
    out.push(`Try it: type a 5-digit number and watch the match fail.`); return out; }
  if(m===2){ out.push(`A calculator must check that ${r.s} is a proper number. Its grammar is written in <b>BNF</b>: rules like "a number is a digit, or a digit followed by a number".`);
    out.push(`A rule that uses itself (recursion) can describe numbers of any length.`);
    out.push(`${r.s} has ${pl(r.d,'digit','digits')}, so the "number" rule is used ${r.d} times and the "digit" rule ${r.d} times: <b>${2*r.d} rule uses</b>.`);
    out.push(`Try it: add a digit and watch the tree grow one level deeper.`); return out; }
  if(m===3){ out.push(`A <b>Turing machine</b> is a simple machine with an endless tape it can read and write, one cell at a time. Here it adds 1 to ${n} (binary ${r.b}).`);
    out.push(`It walks right to the end, then back left, turning 1s into 0s until it can write a 1 (like carrying in addition).`);
    out.push(`Result: <b>${r.res}</b> (that is ${fmt(r.n+1)}) after ${pl(r.tm,'step','steps')}.`);
    out.push(`Try it: try 7 or 15 (all 1s in binary) and count the extra steps.`); return out; }
  out.push(`A puzzle program: if n is even, halve it; if odd, do 3n + 1. Repeat until n = 1. Starting at ${n}.`);
  out.push(`The <b>halting problem</b>: no program can always tell whether another program will stop. Even this simple one has never been proved to stop for every n.`);
  out.push(r.cz.halts?`For ${n} it does stop, after <b>${pl(r.cz.steps,'step','steps')}</b>, climbing as high as ${fmt(r.cz.max)} on the way.`:`For 0 it never stops: 0 halved is 0 again, forever.`);
  out.push(`Try it: change n to 26, then 27, then 28, and compare the number of steps: tiny changes, very different journeys.`);
  return out; },
talk(p,r,ex){ const m=r.m, o={b:r.b,k:fmt(r.ones),q:r.st[r.st.length-1],s:r.s,d:fmt(r.d),r2:fmt(2*r.d),t:fmt(r.tm),o:r.res,n:fmt(r.n),c:r.cz.halts?fmt(r.cz.steps):'∞',x:fmt(r.cz.max)};
  const t1=m===0?tx(r.acc?'t1.m0a':'t1.m0r',o):m===1?tx(r.match?'t1.m1y':'t1.m1n',o):m===4?tx(r.cz.halts?'t1.m4':'t1.m4z',o):tx('t1.m'+m,o);
  return [t1,tx('t2.m'+m),tx('t3.m'+m),tx('t4.'+ex.id),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  const m=r.m, done=t>=999, ink=THEME.ink;
  sky(c,W,H); label(c,tx('ex.'+ex.id),300,24,THEME.gold,17);
  let code=[], hl=0;
  if(m===0){ const L=r.b.length, k=done?L:Math.min(L,Math.floor(t*1.5)%(L+3)), cw=Math.min(36,560/L), x0=300-L*cw/2;
    txt(c,tx('c.in'),x0,62,THEME.muted,12,'left',200);
    for(let i=0;i<L;i++){ c.fillStyle=i===k?THEME.gold:THEME.panel; c.fillRect(x0+i*cw,74,cw-3,30); txt(c,r.b[i],x0+i*cw+cw/2-1,89,i===k?'#1e2240':ink,15); }
    const q=r.st[k], P={E:[170,250],O:[430,250]};
    c.strokeStyle=ink; c.lineWidth=2.5;
    c.beginPath(); c.moveTo(214,226); c.quadraticCurveTo(300,170,386,226); c.stroke(); c.beginPath(); c.moveTo(386,274); c.quadraticCurveTo(300,330,214,274); c.stroke();
    const ah=(x,y,a)=>{ c.fillStyle=ink; c.beginPath(); c.moveTo(x,y); c.lineTo(x-12*Math.cos(a-0.4),y-12*Math.sin(a-0.4)); c.lineTo(x-12*Math.cos(a+0.4),y-12*Math.sin(a+0.4)); c.closePath(); c.fill(); };
    ah(386,226,0.55); ah(214,274,Math.PI+0.55);
    txt(c,'1 / 1',300,178,THEME.gold,15); txt(c,'1 / 0',300,322,THEME.gold,15);
    [['E',0],['O',1]].forEach(([s,i])=>{ const [x,y]=P[s]; c.beginPath(); c.arc(x,y-62,20,0.9,Math.PI*2+0.24); c.stroke(); txt(c,s==='E'?'0 / 0':'0 / 1',x,y-98,THEME.gold,14);
      c.fillStyle=q===s?THEME.gold:THEME.panel; c.beginPath(); c.arc(x,y,44,0,7); c.fill(); c.stroke(); if(s==='E'){ c.beginPath(); c.arc(x,y,37,0,7); c.stroke(); }
      txt(c,s,x,y-6,q===s?'#1e2240':ink,24); txt(c,tx(s==='E'?'c.even':'c.odd'),x,y+20,q===s?'#1e2240':THEME.muted,11,'center',76); });
    c.beginPath(); c.moveTo(60,250); c.lineTo(122,250); c.stroke(); ah(126,250,0); txt(c,tx('c.start'),60,232,THEME.muted,12,'left',80);
    txt(c,tx('c.out'),x0,372,THEME.muted,12,'left',300);
    for(let i=0;i<k;i++){ c.fillStyle=THEME.panel; c.fillRect(x0+i*cw,384,cw-3,30); txt(c,r.out[i],x0+i*cw+cw/2-1,399,THEME.vel,15); }
    if(k>=L) label(c,(r.acc?'✔ ':'✘ ')+tx(r.acc?'c.acc':'c.rej')+' · '+tx('c.ones',{k:fmt(r.ones)}),300,450,r.acc?THEME.good:THEME.force,16);
    label(c,tx('c.lang'),300,500,THEME.muted,13);
    code=['E —0/0→ E','E —1/1→ O','O —0/1→ O','O —1/0→ E','start E · accept E ◎','0*(10*10*)*']; code[4]=tx('c.sa'); hl=k<L?(q==='E'?(r.b[k]==='1'?1:0):(r.b[k]==='1'?3:2)):4;
  } else if(m===1){ const s=r.s, L=Math.max(6,s.length), k=done?s.length:Math.floor(t*1.4)%(s.length+3), cw=62, x0=300-L*cw/2;
    for(let i=0;i<L;i++){ const tok=i===0?'[1-9]':i<6?'[0-9]':'✗'; c.fillStyle=i<6?THEME.panel:'rgba(255,95,168,0.25)'; rr(c,x0+i*cw+3,70,cw-6,34,6); c.fill(); txt(c,tok,x0+i*cw+cw/2,87,i<6?THEME.vel:THEME.force,14);
      if(i<s.length){ const ok=i<6&&(i>0||s[0]!=='0'), on=i<k; c.fillStyle=on?(ok?'rgba(61,220,151,0.25)':'rgba(255,95,168,0.3)'):THEME.panel; rr(c,x0+i*cw+3,130,cw-6,50,8); c.fill(); txt(c,s[i],x0+i*cw+cw/2,155,ink,26); if(on) txt(c,ok?'✔':'✘',x0+i*cw+cw/2,200,ok?THEME.good:THEME.force,18); } }
    if(s.length<6) for(let i=s.length;i<6;i++) txt(c,'?',x0+i*cw+cw/2,155,THEME.force,24);
    txt(c,'^[1-9][0-9]❴5❵$',300,250,THEME.gold,24);
    if(k>=s.length) label(c,(r.match?'✔ ':'✘ ')+tx(r.match?'c.match':'c.nomatch',{d:fmt(r.d)}),300,300,r.match?THEME.good:THEME.force,16);
    txt(c,'L = ❴ d₁d₂…d₆ : d₁ ∈ ❴1,…,9❵, dᵢ ∈ ❴0,…,9❵ ❵',300,360,ink,15,'center',570);
    txt(c,'|L| = 9 × 10 × 10 × 10 × 10 × 10 = 900000',300,392,THEME.vel,15,'center',570);
    label(c,tx('c.zip'),300,440,THEME.muted,14); label(c,tx('c.same'),300,490,THEME.good,14);
    code=['^[1-9][0-9]❴5❵$',tx('c.r1'),tx('c.r2'),tx('c.r3'),tx('c.r4'),tx('c.r5')]; hl=done?0:1+Math.floor(t*0.7)%5;
  } else if(m===2){ const s=r.s, d=s.length, k=done?d:Math.min(d,Math.floor(t*1.3)%(d+3));
    // syntax diagram
    c.strokeStyle=ink; c.lineWidth=2.5; c.beginPath(); c.moveTo(60,92); c.lineTo(250,92); c.moveTo(350,92); c.lineTo(540,92); c.moveTo(380,92); c.lineTo(380,130); c.lineTo(220,130); c.lineTo(220,92); c.stroke();
    c.fillStyle=THEME.panel; rr(c,250,74,100,36,18); c.fill(); c.stroke(); txt(c,tx('k.digit'),300,92,THEME.vel,14,'center',94);
    txt(c,'▶',540,92,ink,14); txt(c,'↺',300,140,THEME.gold,16); txt(c,tx('c.diag'),60,70,THEME.muted,12,'left',180);
    // parse tree (right-recursive)
    const yy=i=>176+i*Math.min(56,300/Math.max(1,d));
    for(let i=0;i<d;i++){ const x=90+i*Math.min(80,460/Math.max(1,d)), y=yy(i), on=i<k;
      txt(c,tx('k.num'),x,y,on?THEME.gold:THEME.muted,14,'left',150);
      if(on){ c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(x+20,y+10); c.lineTo(x+20,yy(i+1)-12); c.stroke(); txt(c,tx('k.digit')+' → '+s[i],x+28,yy(i+1)-28+(i===d-1?28:0),THEME.vel,13,'left',200); } }
    label(c,tx('c.rules',{r:fmt(2*d),d:fmt(d)}),300,500,THEME.gold,15);
    code=[tx('k.b1'),tx('k.b2'),tx('k.b3'),tx('c.cf1'),tx('c.cf2')]; hl=done?0:(k<d?0:1);
  } else if(m===3){ const cf=r.cf, N=cf.length, k=done?N-1:Math.min(N-1,Math.floor(t*1.6)%(N+3)), [tp,h,s]=cf[k], cells=tp.split(''), cw=38, show=14, first=Math.max(0,Math.min(h-6,cells.length-show)), x0=300-Math.min(show,cells.length)*cw/2;
    for(let i=first;i<Math.min(cells.length,first+show);i++){ const x=x0+(i-first)*cw; c.fillStyle=i===h?THEME.gold:THEME.panel; c.fillRect(x,150,cw-3,44); txt(c,cells[i],x+cw/2-1,172,i===h?'#1e2240':ink,20); }
    const hx=x0+(h-first)*cw+cw/2-1; c.fillStyle=THEME.force; c.beginPath(); c.moveTo(hx,140); c.lineTo(hx-10,118); c.lineTo(hx+10,118); c.closePath(); c.fill();
    label(c,tx('c.head')+' · '+s,hx,100,THEME.force,15);
    label(c,tx('c.step',{k:fmt(k),n:fmt(N-1)}),300,250,THEME.gold,15);
    label(c,s==='q_H'?tx('c.halt',{o:r.res,v:fmt(r.n+1)}):tx('c.run'),300,300,s==='q_H'?THEME.good:THEME.muted,15);
    label(c,tx('c.utm'),300,470,THEME.muted,13);
    code=TMT; const ch=cells[h]; hl=s==='q₀'?(ch==='0'?0:ch==='1'?1:2):s==='q₁'?(ch==='1'?3:ch==='0'?4:5):(k>0?(cf[k-1][0].split('')[cf[k-1][1]]==='0'?4:5):0);
  } else { const z=r.cz, sq=z.seq, NN=Math.min(sq.length,60), k=done?NN:Math.max(1,Math.floor(t*12)%(NN+12)), mx=Math.log(Math.max(2,...sq.slice(0,NN))+1);
    for(let i=0;i<Math.min(k,NN);i++){ const v=sq[i], h=Math.max(2,Math.log(v+1)/mx*130); c.fillStyle=v===1?THEME.good:THEME.vel; c.fillRect(30+i*9.2,200-h,7,h); }
    txt(c,z.halts?tx('c.seq',{c:fmt(z.steps),x:fmt(z.max)}):tx('c.forever'),300,222,z.halts?THEME.good:THEME.force,14,'center',570);
    const bx=[[40,262,'H(P, x)',tx('c.h1')],[230,262,'D(P)',tx('c.h2')],[420,262,'D(D) ?',tx('c.h3')]], on=done?2:Math.floor(t*0.6)%3;
    bx.forEach(([x,y,a,b],i)=>{ c.fillStyle=THEME.panel; rr(c,x,y,160,110,10); c.fill(); c.strokeStyle=i===on?THEME.gold:THEME.muted; c.lineWidth=i===on?3:1.5; rr(c,x,y,160,110,10); c.stroke(); txt(c,a,x+80,y+22,THEME.gold,16,'center',150);
      b.split('|').forEach((l,j)=>txt(c,l,x+80,y+50+j*20,ink,12,'center',150)); if(i<2){ c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(x+162,y+55); c.lineTo(x+188,y+55); c.stroke(); } });
    label(c,'⚡ '+tx('c.contra'),300,410,THEME.force,15); label(c,tx('c.undec'),300,460,THEME.muted,13);
    code=(LG()==='es'?HCODE.es:HCODE.en).map(s=>J(s,1)); hl=done?4:(z.halts?(k>=NN?4:1+(k%3)):1+(k%2));
  }
  c.fillStyle=THEME.panel; rr(c,612,56,336,272,12); c.fill();
  txt(c,tx(m===0?'c.code0':m===1?'c.code1':m===2?'c.code2':m===3?'c.code3':'c.code4'),626,74,THEME.muted,13,'left',300);
  code.forEach((s,i)=>{ if(i===hl){ c.fillStyle='rgba(255,201,77,0.22)'; c.fillRect(616,88+i*38,328,34); } txt(c,s,624,105+i*38,i===hl?THEME.gold:ink,14,'left',316); });
  readout(c,this.vals(p,r,ex).map(a=>a[0]+': '+a[1]),612,346); },
problems(p,r,ex){ const m=r.m; let cur;
  if(m===0) cur={from:true,q:tx('q1.m0',{n:fmt(r.n),b:r.b}),steps:[tx('s1.m0a',{s:r.st.join(' → ')}),tx('s1.m0b',{o:r.out.join('')})],ans:tx(r.acc?'a1.acc':'a1.rej',{q:r.st[r.st.length-1],k:fmt(r.ones)})};
  else if(m===1) cur={from:true,q:tx('q1.m1',{s:r.s}),steps:[tx('s1.m1a',{d:fmt(r.d)}),tx('s1.m1b',{f:r.s[0]})],ans:r.match?'✔ '+tx('c.match'):'✘ '+tx('c.nomatch',{d:fmt(r.d)})};
  else if(m===2) cur={from:true,q:tx('q1.m2',{s:r.s}),steps:[tx('s1.m2a',{d:fmt(r.d)}),tx('s1.m2b',{d:fmt(r.d),r:fmt(2*r.d)})],ans:tx('a1.m2',{d:fmt(r.d),r:fmt(2*r.d)})};
  else if(m===3) cur={from:true,q:tx('q1.m3',{b:r.b}),steps:[tx('s1.m3a',{l:fmt(r.b.length)}),tx('s1.m3b'),tx('s1.m3c',{o:r.res,t:fmt(r.tm)})],ans:tx('a1.m3',{o:r.res,t:fmt(r.tm)})};
  else cur={from:true,q:tx('q1.m4',{n:fmt(r.n)}),steps:r.cz.halts?[r.cz.seq.slice(0,8).join(' → ')+(r.cz.seq.length>8?' → …':''),tx('s1.m4',{c:fmt(r.cz.steps),x:fmt(r.cz.max)})]:['0 → 0 → 0 → …',tx('s1.m4z')],ans:r.cz.halts?tx('a1.m4',{c:fmt(r.cz.steps)}):tx('a1.m4z')};
  const w=pick(['1101','10010','111','1001','0110110']); let q='E'; const path=['E']; for(const ch of w){ if(ch==='1') q=q==='E'?'O':'E'; path.push(q); }
  const q2={q:tx('q2',{w}),steps:[path.join(' → '),tx(q==='E'?'s2e':'s2o')],ans:q==='E'?'✔ '+tx('c.acc'):'✘ '+tx('c.rej')};
  const k=pick([3,4,5,7]), q3={q:tx('q3',{k}),steps:['[0-9]❴'+k+'❵ → 10^'+k+' = '+fmt(Math.pow(10,k)),'[1-9][0-9]❴'+(k-1)+'❵ → 9 × 10^'+(k-1)+' = '+fmt(9*Math.pow(10,k-1))],ans:fmt(Math.pow(10,k))+'; '+fmt(9*Math.pow(10,k-1))};
  const v=pick([5,7,11,19,23]), cf=tmRun(v.toString(2)), out=cf[cf.length-1][0].replace(/⊔/g,'');
  const q4={q:tx('q4',{b:v.toString(2)}),steps:[tx('s4a'),tx('s4b',{o:out}),tx('s4c',{t:fmt(cf.length-1),v:fmt(v),w:fmt(v+1)})],ans:out};
  const s5=pick(['007','42','9','1200','05']), ok=true;
  const q5={q:tx('q5',{s:s5}),steps:[tx('s5a',{d:fmt(s5.length)}),tx('s5b',{d:fmt(s5.length),r:fmt(2*s5.length)})],ans:tx('a5',{r:fmt(2*s5.length)})};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const bare=nums.filter(n=>!n.kind); if(!bare.length) return; const b=bare[bare.length-1]; setP('n',b.v); b.kind='used'; },
tests:[
  ["en","finite state machine with output: parity check of the input 45 in a modem","modem",{"m":MODES[0],"n":45}],
  ["en","regular expression for a 6-digit pin code, check 400001","pin",{"m":MODES[1],"n":400001}],
  ["en","bnf and syntax diagram for a number in a calculator, 1024","calc",{"m":MODES[2],"n":1024}],
  ["en","turing machine that adds 1 to the binary number 11 on its tape","counter",{"m":MODES[3],"n":11}],
  ["en","halting problem: does the 3n + 1 puzzle program stop for 27","puzzle",{"m":MODES[4],"n":27}],
  ["es","máquina de turing que suma 1 al número 6 en binario","counter",{"m":MODES[3],"n":6}],
  ["es","expresión regular para un código postal de 6 cifras, 560001","pin",{"m":MODES[1],"n":560001}],
  ["hi","ट्यूरिंग मशीन: टेप पर 1 जोड़ो, संख्या 23","counter",{"m":MODES[3],"n":23}],
  ["hi","परिमित अवस्था मशीन: मॉडेम में समता जाँच, 12","modem",{"m":MODES[0],"n":12}],
  ["te","ఆగే సమస్య: 3n + 1 పజిల్ ప్రోగ్రామ్ 7 కి ఆగుతుందా","puzzle",{"m":MODES[4],"n":7}],
  ["te","క్రమ సమాసం: 6 అంకెల పిన్ కోడ్ 530001","pin",{"m":MODES[1],"n":530001}],
  ["ta","டூரிங் இயந்திரம்: நாடாவில் 1 கூட்டு, எண் 9","counter",{"m":MODES[3],"n":9}],
  ["ta","முடிவுறு நிலை இயந்திரம்: மோடத்தில் சமநிலைச் சோதனை, 37","modem",{"m":MODES[0],"n":37}],
  ["kn","ನಿಲುಗಡೆ ಸಮಸ್ಯೆ: 3n + 1 ಒಗಟು ಪ್ರೋಗ್ರಾಂ, 27","puzzle",{"m":MODES[4],"n":27}],
  ["kn","BNF ವ್ಯಾಕರಣ: ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಸಂಖ್ಯೆ, 2048","calc",{"m":MODES[2],"n":2048}]
],
i18n:{
 en:{
  "name":"Theory of Computation: State Machines, Regular Expressions, BNF and Turing Machines",
  "fsub":"a finite state machine reads one symbol at a time; regular expressions describe the same languages; BNF describes nested (context-free) syntax; a Turing machine can compute anything computable — but no program can decide halting for every program",
  "idea":"Computer scientists model computation with simple machines. A finite state machine (FSM) has a few states and moves between them on each input symbol, sometimes giving an output (a Mealy machine). Regular expressions describe exactly the sets of strings an FSM can recognise. BNF rules and syntax diagrams describe nested structures such as brackets and expressions. A Turing machine adds an endless tape it can read and write; a universal Turing machine runs any other machine stored on its tape. Turing also proved that no program can decide, for every program and input, whether it halts.",
  "p.m":"machine shown","p.n":"input number",
  "ex.modem":"📶 FSM: parity check in a modem","ex.pin":"📮 Regular expression: PIN code","ex.calc":"🧮 BNF: numbers in a calculator","ex.counter":"📼 Turing machine: add 1","ex.puzzle":"♾️ Halting problem: 3n + 1 puzzle",
  "v.in":"input (binary)","v.ones":"number of 1s","v.state":"final state","v.out":"output tape","v.typed":"typed","v.digits":"digits","v.match":"matches the pattern?","v.num":"number","v.rules":"rule uses","v.depth":"tree depth","v.tin":"tape at start","v.tout":"tape at halt","v.steps":"steps","v.check":"check","v.csteps":"steps to reach 1","v.max":"largest value",
  "c.in":"input tape →","c.out":"output (parity so far)","c.even":"even 1s","c.odd":"odd 1s","c.start":"start","c.acc":"accepted","c.rej":"rejected","c.ones":"{k} ones","c.lang":"L = ❴ w ∈ ❴0,1❵* : w has an even number of 1s ❵","c.sa":"start: E · accepting state: E ◎",
  "c.match":"matches: valid PIN","c.nomatch":"no match ({d} digits)","c.zip":"US ZIP code: ^[0-9]❴5❵$","c.same":"every regex has an FSM that accepts the same strings",
  "c.r1":"[1-9]  one digit from 1 to 9","c.r2":"[0-9]❴5❵  exactly five digits","c.r3":"^ … $  the whole string","c.r4":"a*  zero or more · a+  one or more","c.r5":"a?  optional · a|b  either",
  "k.digit":"⟨digit⟩","k.num":"⟨number⟩","k.b1":"⟨number⟩ ::= ⟨digit⟩ | ⟨digit⟩⟨number⟩","k.b2":"⟨digit⟩ ::= 0|1|2|3|4|5|6|7|8|9","k.b3":"⟨pair⟩ ::= () | ( ⟨pair⟩ ) | ⟨pair⟩⟨pair⟩",
  "c.cf1":"⟨pair⟩ is context-free:","c.cf2":"no FSM can match nested brackets","c.diag":"syntax diagram","c.rules":"{d} digits → {r} rule uses",
  "c.head":"head","c.step":"step {k} of {n}","c.halt":"halted: {o} = {v}","c.run":"running…","c.utm":"a universal Turing machine reads this table from its tape",
  "c.seq":"halts after {c} steps (largest value {x})","c.forever":"n = 0: 0 → 0 → 0 … never halts","c.h1":"answers|'halts' or 'loops'|for any P and x","c.h2":"if H(P, P) = halts:|loop forever|else: halt","c.h3":"halts ⇒ loops|loops ⇒ halts","c.contra":"contradiction: H cannot exist","c.undec":"the halting problem is undecidable",
  "c.code0":"transition table (input / output)","c.code1":"regular expression","c.code2":"BNF rules","c.code3":"transition table δ","c.code4":"code (shown, not run)",
  "t1.m0a":"Input {b} has {k} ones. The machine ends in state {q}, an accepting state: even parity, so the string is accepted.","t1.m0r":"Input {b} has {k} ones. The machine ends in state {q}, not accepting: odd parity, so the string is rejected.",
  "t1.m1y":"{s} has {d} digits and does not start with 0, so it matches ^[1-9][0-9]❴5❵$.","t1.m1n":"{s} has {d} digits, so it does not match ^[1-9][0-9]❴5❵$: a PIN needs exactly 6 digits.",
  "t1.m2":"Deriving {s} uses the ⟨number⟩ rule {d} times and the ⟨digit⟩ rule {d} times: {r2} rule uses, and the parse tree is {d} levels deep.",
  "t1.m3":"The machine adds 1 to {b}: it walks right to the blank, then back left turning 1s into 0s until it writes a 1. Result {o} after {t} steps.",
  "t1.m4":"For n = {n} the 3n + 1 program halts after {c} steps (largest value {x}). Nobody has proved it halts for every n.","t1.m4z":"For n = 0 the program never halts: 0 is even and 0 ÷ 2 = 0, so the loop repeats forever.",
  "t2.m0":"An FSM has finite memory: only its current state. With outputs on the transitions (input / output) it is a Mealy machine; here the output is the parity so far.",
  "t2.m1":"A regular expression describes a set of strings (a regular language). Every regular expression can be turned into an FSM, and every FSM into a regular expression.",
  "t2.m2":"BNF rules can refer to themselves, so they describe nesting such as brackets inside brackets. That is a context-free language, beyond any FSM.",
  "t2.m3":"A Turing machine is an FSM plus an unlimited tape. It can compute anything any computer can compute (the Church–Turing thesis).",
  "t2.m4":"Turing's proof: if a program H could decide halting, build D that does the opposite of what H predicts for D run on itself. D(D) halts only if it loops — impossible.",
  "t3.m0":"Ask: what does the machine do with an input of only 0s? Can an FSM check that a string has as many 0s as 1s?",
  "t3.m1":"Ask: write a regular expression for a 10-digit phone number that starts with 6, 7, 8 or 9.",
  "t3.m2":"Ask: why can a regular expression check digits but not whether brackets in (()()) are balanced?",
  "t3.m3":"Ask: how many steps does the machine need for a number made of all 1s, like 1111? Why?",
  "t3.m4":"Ask: we can run the program and watch it stop. Why does that not solve the halting problem?",
  "t4.modem":"Modems, network cards and traffic lights are built as finite state machines.","t4.pin":"Web forms check PIN codes, ZIP codes and email addresses with regular expressions.","t4.calc":"Compilers and calculators read code and numbers using grammars written in BNF.","t4.counter":"Every modern computer is a universal machine: the program is stored as data, as in Turing's tape.","t4.puzzle":"Tools that check code for infinite loops can only ever give partial answers, because halting is undecidable.",
  "t5":"Machines in order of power: FSM (regular languages) < machines with a stack (context-free languages) < Turing machines (everything computable). Some problems, like halting, no machine can solve.",
  "q1.m0":"On the board: the parity FSM reads the input {b} (that is {n} in binary). List the states and the output tape. Is the input accepted?",
  "s1.m0a":"states: {s}","s1.m0b":"output: {o}","a1.acc":"ends in {q}: accepted ({k} ones, even)","a1.rej":"ends in {q}: rejected ({k} ones, odd)",
  "q1.m1":"On the board: does {s} match the regular expression ^[1-9][0-9]❴5❵$?","s1.m1a":"length: {d} digits (need exactly 6)","s1.m1b":"first character: {f} (must be 1–9)",
  "q1.m2":"On the board: with ⟨number⟩ ::= ⟨digit⟩ | ⟨digit⟩⟨number⟩, how many times is each rule used to derive {s}?","s1.m2a":"each digit needs one ⟨digit⟩ rule: {d}","s1.m2b":"⟨number⟩ is used once per digit too: {d} + {d} = {r}","a1.m2":"{d} + {d} = {r} rule uses",
  "q1.m3":"On the board: the add-1 Turing machine starts on the leftmost symbol of {b}. What is on the tape when it halts, and how many steps does it take?","s1.m3a":"q₀ moves right over {l} symbols to the blank, then turns left","s1.m3b":"q₁ turns each 1 into 0 until it meets a 0 or a blank, writes 1 and halts","s1.m3c":"tape: {o}, {t} steps","a1.m3":"{o} after {t} steps",
  "q1.m4":"On the board: run the 3n + 1 program from n = {n} (even: n ÷ 2, odd: 3n + 1, stop at 1). How many steps until it halts?","s1.m4":"{c} steps; largest value {x}","s1.m4z":"0 is even, 0 ÷ 2 = 0: the value never changes","a1.m4":"halts after {c} steps","a1.m4z":"never halts",
  "q2":"Run the parity FSM (start E; a 1 swaps E and O; a 0 keeps the state) on the input {w}. Accepted or rejected?","s2e":"ends in E (even number of 1s)","s2o":"ends in O (odd number of 1s)",
  "q3":"How many strings match [0-9]❴{k}❵? How many match [1-9][0-9]❴{k}−1❵, which has no leading zero?",
  "q4":"The add-1 Turing machine is given {b}. What is on the tape when it halts?","s4a":"walk right to the blank, then turn left","s4b":"change trailing 1s to 0 and the first 0 (or blank) to 1: {o}","s4c":"{t} steps; check: {v} + 1 = {w}",
  "q5":"Using ⟨number⟩ ::= ⟨digit⟩ | ⟨digit⟩⟨number⟩, is {s} a valid ⟨number⟩, and how many rule uses does its derivation need?","s5a":"every character is a ⟨digit⟩: {d} digits","s5b":"{d} ⟨digit⟩ uses + {d} ⟨number⟩ uses = {r}","a5":"valid; {r} rule uses (this grammar allows leading zeros)"
 },
 es:{
  "name":"Teoría de la computación: máquinas de estados, expresiones regulares, BNF y máquinas de Turing",
  "fsub":"una máquina de estados finitos lee un símbolo cada vez; las expresiones regulares describen los mismos lenguajes; la BNF describe sintaxis anidada (libre de contexto); una máquina de Turing calcula todo lo calculable, pero ningún programa decide la parada de todo programa",
  "idea":"En informática se modela el cálculo con máquinas sencillas. Una máquina de estados finitos (MEF) tiene pocos estados y cambia de uno a otro con cada símbolo de entrada, a veces con una salida (máquina de Mealy). Las expresiones regulares describen justo los conjuntos de cadenas que una MEF reconoce. Las reglas BNF y los diagramas de sintaxis describen estructuras anidadas, como paréntesis y expresiones. Una máquina de Turing añade una cinta infinita que puede leer y escribir; una máquina universal ejecuta cualquier otra máquina guardada en su cinta. Turing también demostró que ningún programa puede decidir, para todo programa y entrada, si se detiene.",
  "p.m":"máquina mostrada","p.n":"número de entrada",
  "ex.modem":"📶 MEF: control de paridad en un módem","ex.pin":"📮 Expresión regular: código postal","ex.calc":"🧮 BNF: números en una calculadora","ex.counter":"📼 Máquina de Turing: sumar 1","ex.puzzle":"♾️ Problema de la parada: acertijo 3n + 1",
  "v.in":"entrada (binario)","v.ones":"número de unos","v.state":"estado final","v.out":"cinta de salida","v.typed":"tecleado","v.digits":"cifras","v.match":"¿cumple el patrón?","v.num":"número","v.rules":"usos de reglas","v.depth":"profundidad del árbol","v.tin":"cinta al inicio","v.tout":"cinta al parar","v.steps":"pasos","v.check":"comprobación","v.csteps":"pasos hasta llegar a 1","v.max":"valor máximo",
  "c.in":"cinta de entrada →","c.out":"salida (paridad hasta ahora)","c.even":"unos pares","c.odd":"unos impares","c.start":"inicio","c.acc":"aceptada","c.rej":"rechazada","c.ones":"{k} unos","c.lang":"L = ❴ w ∈ ❴0,1❵* : w tiene un número par de unos ❵","c.sa":"inicio: E · estado de aceptación: E ◎",
  "c.match":"cumple: código válido","c.nomatch":"no cumple ({d} cifras)","c.zip":"código ZIP de EE. UU.: ^[0-9]❴5❵$","c.same":"toda expresión regular tiene una MEF que acepta las mismas cadenas",
  "c.r1":"[1-9]  una cifra del 1 al 9","c.r2":"[0-9]❴5❵  exactamente cinco cifras","c.r3":"^ … $  la cadena completa","c.r4":"a*  cero o más · a+  una o más","c.r5":"a?  opcional · a|b  una u otra",
  "k.digit":"⟨cifra⟩","k.num":"⟨numero⟩","k.b1":"⟨numero⟩ ::= ⟨cifra⟩ | ⟨cifra⟩⟨numero⟩","k.b2":"⟨cifra⟩ ::= 0|1|2|3|4|5|6|7|8|9","k.b3":"⟨par⟩ ::= () | ( ⟨par⟩ ) | ⟨par⟩⟨par⟩",
  "c.cf1":"⟨par⟩ es libre de contexto:","c.cf2":"ninguna MEF reconoce paréntesis anidados","c.diag":"diagrama de sintaxis","c.rules":"{d} cifras → {r} usos de reglas",
  "c.head":"cabezal","c.step":"paso {k} de {n}","c.halt":"parada: {o} = {v}","c.run":"funcionando…","c.utm":"una máquina de Turing universal lee esta tabla de su cinta",
  "c.seq":"se detiene tras {c} pasos (valor máximo {x})","c.forever":"n = 0: 0 → 0 → 0 … nunca se detiene","c.h1":"responde|'para' o 'bucle'|para todo P y x","c.h2":"si H(P, P) = para:|bucle infinito|si no: parar","c.h3":"para ⇒ bucle|bucle ⇒ para","c.contra":"contradicción: H no puede existir","c.undec":"el problema de la parada es indecidible",
  "c.code0":"tabla de transiciones (entrada / salida)","c.code1":"expresión regular","c.code2":"reglas BNF","c.code3":"tabla de transiciones δ","c.code4":"código (se muestra, no se ejecuta)",
  "t1.m0a":"La entrada {b} tiene {k} unos. La máquina termina en el estado {q}, de aceptación: paridad par, así que la cadena se acepta.","t1.m0r":"La entrada {b} tiene {k} unos. La máquina termina en el estado {q}, que no acepta: paridad impar, así que la cadena se rechaza.",
  "t1.m1y":"{s} tiene {d} cifras y no empieza por 0, así que cumple ^[1-9][0-9]❴5❵$.","t1.m1n":"{s} tiene {d} cifras, así que no cumple ^[1-9][0-9]❴5❵$: el código necesita exactamente 6 cifras.",
  "t1.m2":"Derivar {s} usa la regla ⟨numero⟩ {d} veces y la regla ⟨cifra⟩ {d} veces: {r2} usos de reglas, y el árbol de análisis tiene {d} niveles.",
  "t1.m3":"La máquina suma 1 a {b}: avanza a la derecha hasta el blanco y vuelve a la izquierda cambiando unos por ceros hasta escribir un 1. Resultado {o} tras {t} pasos.",
  "t1.m4":"Con n = {n} el programa 3n + 1 se detiene tras {c} pasos (valor máximo {x}). Nadie ha demostrado que se detenga para todo n.","t1.m4z":"Con n = 0 el programa nunca se detiene: 0 es par y 0 ÷ 2 = 0, así que el bucle se repite para siempre.",
  "t2.m0":"Una MEF tiene memoria finita: solo su estado actual. Con salidas en las transiciones (entrada / salida) es una máquina de Mealy; aquí la salida es la paridad hasta ahora.",
  "t2.m1":"Una expresión regular describe un conjunto de cadenas (un lenguaje regular). Toda expresión regular se convierte en una MEF y toda MEF en una expresión regular.",
  "t2.m2":"Las reglas BNF pueden llamarse a sí mismas, así que describen anidamientos como paréntesis dentro de paréntesis. Es un lenguaje libre de contexto, fuera del alcance de una MEF.",
  "t2.m3":"Una máquina de Turing es una MEF más una cinta ilimitada. Puede calcular todo lo que calcula cualquier computadora (tesis de Church–Turing).",
  "t2.m4":"La prueba de Turing: si un programa H decidiera la parada, se construye D, que hace lo contrario de lo que H predice para D aplicado a sí mismo. D(D) se detiene solo si entra en bucle: imposible.",
  "t3.m0":"Pregunta: ¿qué hace la máquina con una entrada solo de ceros? ¿Puede una MEF comprobar que hay tantos ceros como unos?",
  "t3.m1":"Pregunta: escribe una expresión regular para un teléfono de 10 cifras que empiece por 6, 7, 8 o 9.",
  "t3.m2":"Pregunta: ¿por qué una expresión regular revisa cifras pero no si los paréntesis de (()()) están equilibrados?",
  "t3.m3":"Pregunta: ¿cuántos pasos necesita la máquina para un número todo de unos, como 1111? ¿Por qué?",
  "t3.m4":"Pregunta: podemos ejecutar el programa y ver que para. ¿Por qué eso no resuelve el problema de la parada?",
  "t4.modem":"Los módems, las tarjetas de red y los semáforos se construyen como máquinas de estados finitos.","t4.pin":"Los formularios web revisan códigos postales y correos con expresiones regulares.","t4.calc":"Los compiladores y las calculadoras leen código y números con gramáticas escritas en BNF.","t4.counter":"Toda computadora moderna es una máquina universal: el programa se guarda como datos, como en la cinta de Turing.","t4.puzzle":"Las herramientas que buscan bucles infinitos solo dan respuestas parciales, porque la parada es indecidible.",
  "t5":"Máquinas por potencia: MEF (lenguajes regulares) < máquinas con pila (lenguajes libres de contexto) < máquinas de Turing (todo lo calculable). Algunos problemas, como la parada, no los resuelve ninguna máquina.",
  "q1.m0":"En la pizarra: la MEF de paridad lee la entrada {b} (es {n} en binario). Enumera los estados y la cinta de salida. ¿Se acepta la entrada?",
  "s1.m0a":"estados: {s}","s1.m0b":"salida: {o}","a1.acc":"termina en {q}: aceptada ({k} unos, par)","a1.rej":"termina en {q}: rechazada ({k} unos, impar)",
  "q1.m1":"En la pizarra: ¿{s} cumple la expresión regular ^[1-9][0-9]❴5❵$?","s1.m1a":"longitud: {d} cifras (hacen falta exactamente 6)","s1.m1b":"primer carácter: {f} (debe ser 1–9)",
  "q1.m2":"En la pizarra: con ⟨numero⟩ ::= ⟨cifra⟩ | ⟨cifra⟩⟨numero⟩, ¿cuántas veces se usa cada regla para derivar {s}?","s1.m2a":"cada cifra necesita una regla ⟨cifra⟩: {d}","s1.m2b":"⟨numero⟩ también se usa una vez por cifra: {d} + {d} = {r}","a1.m2":"{d} + {d} = {r} usos de reglas",
  "q1.m3":"En la pizarra: la máquina de Turing de sumar 1 empieza en el símbolo más a la izquierda de {b}. ¿Qué hay en la cinta al parar y cuántos pasos da?","s1.m3a":"q₀ avanza a la derecha sobre {l} símbolos hasta el blanco y gira a la izquierda","s1.m3b":"q₁ cambia cada 1 por 0 hasta encontrar un 0 o un blanco, escribe 1 y para","s1.m3c":"cinta: {o}, {t} pasos","a1.m3":"{o} tras {t} pasos",
  "q1.m4":"En la pizarra: ejecuta el programa 3n + 1 desde n = {n} (par: n ÷ 2, impar: 3n + 1, parar en 1). ¿Cuántos pasos hasta detenerse?","s1.m4":"{c} pasos; valor máximo {x}","s1.m4z":"0 es par, 0 ÷ 2 = 0: el valor nunca cambia","a1.m4":"se detiene tras {c} pasos","a1.m4z":"nunca se detiene",
  "q2":"Ejecuta la MEF de paridad (inicio E; un 1 cambia E por O; un 0 deja el estado) con la entrada {w}. ¿Aceptada o rechazada?","s2e":"termina en E (número par de unos)","s2o":"termina en O (número impar de unos)",
  "q3":"¿Cuántas cadenas cumplen [0-9]❴{k}❵? ¿Cuántas cumplen [1-9][0-9]❴{k}−1❵, sin cero inicial?",
  "q4":"La máquina de Turing de sumar 1 recibe {b}. ¿Qué hay en la cinta cuando para?","s4a":"avanza a la derecha hasta el blanco y gira a la izquierda","s4b":"cambia los unos finales por 0 y el primer 0 (o blanco) por 1: {o}","s4c":"{t} pasos; comprobación: {v} + 1 = {w}",
  "q5":"Con ⟨numero⟩ ::= ⟨cifra⟩ | ⟨cifra⟩⟨numero⟩, ¿es {s} un ⟨numero⟩ válido y cuántos usos de reglas necesita su derivación?","s5a":"cada carácter es una ⟨cifra⟩: {d} cifras","s5b":"{d} usos de ⟨cifra⟩ + {d} usos de ⟨numero⟩ = {r}","a5":"válido; {r} usos de reglas (esta gramática admite ceros iniciales)"
 },
 hi:{
  "name":"संगणना का सिद्धांत: अवस्था मशीन, नियमित व्यंजक, BN⁠F और ट्यूरिंग मशीन",
  "fsub":"परिमित अवस्था मशीन एक बार में एक प्रतीक पढ़ती है; नियमित व्यंजक वही भाषाएँ बताते हैं; BN⁠F नेस्टेड (संदर्भ-मुक्त) वाक्य-रचना बताता है; ट्यूरिंग मशीन हर संगणनीय चीज़ गिन सकती है — पर कोई प्रोग्राम हर प्रोग्राम के रुकने का निर्णय नहीं कर सकता",
  "idea":"कंप्यूटर वैज्ञानिक संगणना को सरल मशीनों से समझाते हैं। परिमित अवस्था मशीन (FS⁠M) में कुछ अवस्थाएँ होती हैं और हर इनपुट प्रतीक पर वह एक से दूसरी में जाती है, कभी-कभी आउटपुट भी देती है (मीली मशीन)। नियमित व्यंजक ठीक वही स्ट्रिंग-समुच्चय बताते हैं जिन्हें FS⁠M पहचान सकती है। BN⁠F नियम और वाक्य-रचना आरेख कोष्ठक और व्यंजक जैसी नेस्टेड संरचनाएँ बताते हैं। ट्यूरिंग मशीन में एक अनंत टेप जुड़ता है जिसे वह पढ़-लिख सकती है; सार्वभौमिक ट्यूरिंग मशीन टेप पर रखी किसी भी मशीन को चला सकती है। ट्यूरिंग ने यह भी सिद्ध किया कि कोई प्रोग्राम हर प्रोग्राम और इनपुट के लिए यह तय नहीं कर सकता कि वह रुकेगा या नहीं।",
  "p.m":"दिखाई गई मशीन","p.n":"इनपुट संख्या",
  "ex.modem":"📶 FS⁠M: मॉडेम में समता जाँच","ex.pin":"📮 नियमित व्यंजक: पिन कोड","ex.calc":"🧮 BN⁠F: कैलकुलेटर में संख्याएँ","ex.counter":"📼 ट्यूरिंग मशीन: 1 जोड़ना","ex.puzzle":"♾️ रुकने की समस्या: 3n + 1 पहेली",
  "v.in":"इनपुट (द्विआधारी)","v.ones":"1 की संख्या","v.state":"अंतिम अवस्था","v.out":"आउटपुट टेप","v.typed":"लिखा गया","v.digits":"अंक","v.match":"पैटर्न से मेल?","v.num":"संख्या","v.rules":"नियम उपयोग","v.depth":"वृक्ष की गहराई","v.tin":"शुरू में टेप","v.tout":"रुकने पर टेप","v.steps":"चरण","v.check":"जाँच","v.csteps":"1 तक पहुँचने के चरण","v.max":"सबसे बड़ा मान",
  "c.in":"इनपुट टेप →","c.out":"आउटपुट (अब तक की समता)","c.even":"सम 1","c.odd":"विषम 1","c.start":"आरंभ","c.acc":"स्वीकृत","c.rej":"अस्वीकृत","c.ones":"{k} इकाइयाँ","c.lang":"L = ❴ w ∈ ❴0,1❵* : w में 1 की संख्या सम है ❵","c.sa":"आरंभ: E · स्वीकार अवस्था: E ◎",
  "c.match":"मेल: वैध पिन","c.nomatch":"मेल नहीं ({d} अंक)","c.zip":"अमेरिकी ज़िप कोड: ^[0-9]❴5❵$","c.same":"हर नियमित व्यंजक के लिए वही स्ट्रिंग स्वीकारने वाली FS⁠M होती है",
  "c.r1":"[1-9]  1 से 9 तक एक अंक","c.r2":"[0-9]❴5❵  ठीक पाँच अंक","c.r3":"^ … $  पूरी स्ट्रिंग","c.r4":"a*  शून्य या अधिक · a+  एक या अधिक","c.r5":"a?  वैकल्पिक · a|b  कोई एक",
  "k.digit":"⟨अंक⟩","k.num":"⟨संख्या⟩","k.b1":"⟨संख्या⟩ ::= ⟨अंक⟩ | ⟨अंक⟩⟨संख्या⟩","k.b2":"⟨अंक⟩ ::= 0|1|2|3|4|5|6|7|8|9","k.b3":"⟨जोड़ी⟩ ::= () | ( ⟨जोड़ी⟩ ) | ⟨जोड़ी⟩⟨जोड़ी⟩",
  "c.cf1":"⟨जोड़ी⟩ संदर्भ-मुक्त है:","c.cf2":"कोई FS⁠M नेस्टेड कोष्ठक नहीं जाँच सकती","c.diag":"वाक्य-रचना आरेख","c.rules":"{d} अंक → {r} नियम उपयोग",
  "c.head":"शीर्ष","c.step":"चरण {k} / {n}","c.halt":"रुकी: {o} = {v}","c.run":"चल रही है…","c.utm":"सार्वभौमिक ट्यूरिंग मशीन यह तालिका अपने टेप से पढ़ती है",
  "c.seq":"{c} चरणों बाद रुकता है (सबसे बड़ा मान {x})","c.forever":"n = 0: 0 → 0 → 0 … कभी नहीं रुकता","c.h1":"उत्तर देता है|'रुकेगा' या 'लूप'|हर P और x के लिए","c.h2":"यदि H(P, P) = रुकेगा:|सदा लूप|वरना: रुको","c.h3":"रुके ⇒ लूप|लूप ⇒ रुके","c.contra":"विरोधाभास: H हो ही नहीं सकता","c.undec":"रुकने की समस्या अनिर्णेय है",
  "c.code0":"संक्रमण तालिका (इनपुट / आउटपुट)","c.code1":"नियमित व्यंजक","c.code2":"BN⁠F नियम","c.code3":"संक्रमण तालिका δ","c.code4":"कोड (केवल दिखाया, चलाया नहीं)",
  "t1.m0a":"इनपुट {b} में {k} इकाइयाँ हैं। मशीन अवस्था {q} पर रुकती है, जो स्वीकार अवस्था है: सम समता, इसलिए स्ट्रिंग स्वीकृत।","t1.m0r":"इनपुट {b} में {k} इकाइयाँ हैं। मशीन अवस्था {q} पर रुकती है, जो स्वीकार अवस्था नहीं: विषम समता, इसलिए स्ट्रिंग अस्वीकृत।",
  "t1.m1y":"{s} में {d} अंक हैं और यह 0 से शुरू नहीं होता, इसलिए ^[1-9][0-9]❴5❵$ से मेल खाता है।","t1.m1n":"{s} में {d} अंक हैं, इसलिए ^[1-9][0-9]❴5❵$ से मेल नहीं: पिन में ठीक 6 अंक चाहिए।",
  "t1.m2":"{s} बनाने में ⟨संख्या⟩ नियम {d} बार और ⟨अंक⟩ नियम {d} बार लगता है: कुल {r2} नियम उपयोग, और पार्स वृक्ष {d} स्तर गहरा है।",
  "t1.m3":"मशीन {b} में 1 जोड़ती है: दाईं ओर रिक्त तक जाती है, फिर बाईं ओर लौटते हुए 1 को 0 बनाती है जब तक 1 न लिख दे। {t} चरणों बाद परिणाम {o}।",
  "t1.m4":"n = {n} के लिए 3n + 1 प्रोग्राम {c} चरणों बाद रुकता है (सबसे बड़ा मान {x})। किसी ने सिद्ध नहीं किया कि यह हर n के लिए रुकता है।","t1.m4z":"n = 0 पर प्रोग्राम कभी नहीं रुकता: 0 सम है और 0 ÷ 2 = 0, इसलिए लूप सदा दोहराता है।",
  "t2.m0":"FS⁠M की स्मृति परिमित है: केवल वर्तमान अवस्था। संक्रमणों पर आउटपुट (इनपुट / आउटपुट) हो तो यह मीली मशीन है; यहाँ आउटपुट अब तक की समता है।",
  "t2.m1":"नियमित व्यंजक स्ट्रिंगों का एक समुच्चय (नियमित भाषा) बताता है। हर नियमित व्यंजक को FS⁠M में और हर FS⁠M को नियमित व्यंजक में बदला जा सकता है।",
  "t2.m2":"BN⁠F नियम स्वयं को बुला सकते हैं, इसलिए कोष्ठक के भीतर कोष्ठक जैसी नेस्टिंग बताते हैं। यह संदर्भ-मुक्त भाषा है, जो किसी FS⁠M के बस की नहीं।",
  "t2.m3":"ट्यूरिंग मशीन = FS⁠M + असीमित टेप। यह वह सब गिन सकती है जो कोई भी कंप्यूटर गिन सकता है (चर्च–ट्यूरिंग थीसिस)।",
  "t2.m4":"ट्यूरिंग का प्रमाण: यदि प्रोग्राम H रुकने का निर्णय कर सके, तो D बनाओ जो स्वयं पर चलने पर H की भविष्यवाणी का उलटा करे। D(D) तभी रुकेगा जब वह लूप करे — असंभव।",
  "t3.m0":"पूछें: केवल 0 वाले इनपुट पर मशीन क्या करेगी? क्या FS⁠M जाँच सकती है कि 0 और 1 बराबर संख्या में हैं?",
  "t3.m1":"पूछें: 6, 7, 8 या 9 से शुरू होने वाले 10 अंकों के फ़ोन नंबर के लिए नियमित व्यंजक लिखो।",
  "t3.m2":"पूछें: नियमित व्यंजक अंक तो जाँच लेता है, पर (()()) के कोष्ठक संतुलित हैं या नहीं, यह क्यों नहीं?",
  "t3.m3":"पूछें: 1111 जैसी केवल 1 वाली संख्या के लिए मशीन को कितने चरण लगेंगे? क्यों?",
  "t3.m4":"पूछें: हम प्रोग्राम चलाकर उसे रुकते देख सकते हैं। इससे रुकने की समस्या हल क्यों नहीं होती?",
  "t4.modem":"मॉडेम, नेटवर्क कार्ड और ट्रैफ़िक लाइटें परिमित अवस्था मशीन की तरह बनाई जाती हैं।","t4.pin":"वेब फ़ॉर्म पिन कोड, ज़िप कोड और ईमेल पते नियमित व्यंजकों से जाँचते हैं।","t4.calc":"कंपाइलर और कैलकुलेटर BN⁠F में लिखे व्याकरण से कोड और संख्याएँ पढ़ते हैं।","t4.counter":"हर आधुनिक कंप्यूटर सार्वभौमिक मशीन है: प्रोग्राम आँकड़ों की तरह संग्रहित रहता है, जैसे ट्यूरिंग के टेप पर।","t4.puzzle":"अनंत लूप खोजने वाले उपकरण केवल आंशिक उत्तर दे सकते हैं, क्योंकि रुकना अनिर्णेय है।",
  "t5":"शक्ति के क्रम में मशीनें: FS⁠M (नियमित भाषाएँ) < स्टैक वाली मशीनें (संदर्भ-मुक्त भाषाएँ) < ट्यूरिंग मशीनें (सब संगणनीय)। रुकने जैसी कुछ समस्याएँ कोई मशीन हल नहीं कर सकती।",
  "q1.m0":"बोर्ड पर: समता FS⁠M इनपुट {b} पढ़ती है (यह {n} द्विआधारी में है)। अवस्थाएँ और आउटपुट टेप लिखो। क्या इनपुट स्वीकृत है?",
  "s1.m0a":"अवस्थाएँ: {s}","s1.m0b":"आउटपुट: {o}","a1.acc":"{q} पर अंत: स्वीकृत ({k} इकाइयाँ, सम)","a1.rej":"{q} पर अंत: अस्वीकृत ({k} इकाइयाँ, विषम)",
  "q1.m1":"बोर्ड पर: क्या {s} नियमित व्यंजक ^[1-9][0-9]❴5❵$ से मेल खाता है?","s1.m1a":"लंबाई: {d} अंक (ठीक 6 चाहिए)","s1.m1b":"पहला वर्ण: {f} (1–9 होना चाहिए)",
  "q1.m2":"बोर्ड पर: ⟨संख्या⟩ ::= ⟨अंक⟩ | ⟨अंक⟩⟨संख्या⟩ से {s} बनाने में हर नियम कितनी बार लगता है?","s1.m2a":"हर अंक को एक ⟨अंक⟩ नियम: {d}","s1.m2b":"⟨संख्या⟩ भी हर अंक पर एक बार: {d} + {d} = {r}","a1.m2":"{d} + {d} = {r} नियम उपयोग",
  "q1.m3":"बोर्ड पर: 1 जोड़ने वाली ट्यूरिंग मशीन {b} के सबसे बाएँ प्रतीक से शुरू होती है। रुकने पर टेप पर क्या है, और कितने चरण लगते हैं?","s1.m3a":"q₀ {l} प्रतीकों पर दाईं ओर रिक्त तक जाती है, फिर बाएँ मुड़ती है","s1.m3b":"q₁ हर 1 को 0 बनाती है जब तक 0 या रिक्त न मिले, फिर 1 लिखकर रुकती है","s1.m3c":"टेप: {o}, {t} चरण","a1.m3":"{t} चरणों बाद {o}",
  "q1.m4":"बोर्ड पर: n = {n} से 3n + 1 प्रोग्राम चलाओ (सम: n ÷ 2, विषम: 3n + 1, 1 पर रुको)। रुकने तक कितने चरण?","s1.m4":"{c} चरण; सबसे बड़ा मान {x}","s1.m4z":"0 सम है, 0 ÷ 2 = 0: मान कभी नहीं बदलता","a1.m4":"{c} चरणों बाद रुकता है","a1.m4z":"कभी नहीं रुकता",
  "q2":"समता FS⁠M (आरंभ E; 1 पर E और O बदलते हैं; 0 पर अवस्था वही) को इनपुट {w} पर चलाओ। स्वीकृत या अस्वीकृत?","s2e":"E पर अंत (1 की सम संख्या)","s2o":"O पर अंत (1 की विषम संख्या)",
  "q3":"[0-9]❴{k}❵ से कितनी स्ट्रिंग मेल खाती हैं? [1-9][0-9]❴{k}−1❵ (आगे शून्य नहीं) से कितनी?",
  "q4":"1 जोड़ने वाली ट्यूरिंग मशीन को {b} दिया गया। रुकने पर टेप पर क्या है?","s4a":"दाईं ओर रिक्त तक जाओ, फिर बाएँ मुड़ो","s4b":"अंत के 1 को 0 और पहले 0 (या रिक्त) को 1 बनाओ: {o}","s4c":"{t} चरण; जाँच: {v} + 1 = {w}",
  "q5":"⟨संख्या⟩ ::= ⟨अंक⟩ | ⟨अंक⟩⟨संख्या⟩ से क्या {s} एक वैध ⟨संख्या⟩ है, और इसे बनाने में कितने नियम उपयोग लगते हैं?","s5a":"हर वर्ण एक ⟨अंक⟩ है: {d} अंक","s5b":"{d} ⟨अंक⟩ उपयोग + {d} ⟨संख्या⟩ उपयोग = {r}","a5":"वैध; {r} नियम उपयोग (यह व्याकरण आगे के शून्य की अनुमति देता है)"
 },
 te:{
  "name":"గణన సిద్ధాంతం: స్థితి యంత్రాలు, క్రమ సమాసాలు, BN⁠F, ట్యూరింగ్ యంత్రాలు",
  "fsub":"పరిమిత స్థితి యంత్రం ఒక్కోసారి ఒక గుర్తు చదువుతుంది; క్రమ సమాసాలు అవే భాషలను వర్ణిస్తాయి; BN⁠F గూడు (సందర్భ రహిత) వాక్య నిర్మాణాన్ని వర్ణిస్తుంది; ట్యూరింగ్ యంత్రం గణించదగిన ప్రతిదీ గణిస్తుంది — కానీ ఏ ప్రోగ్రామూ ప్రతి ప్రోగ్రామ్ ఆగుతుందో లేదో నిర్ణయించలేదు",
  "idea":"కంప్యూటర్ శాస్త్రవేత్తలు గణనను సరళ యంత్రాలతో నమూనా చేస్తారు. పరిమిత స్థితి యంత్రం (FS⁠M) లో కొన్ని స్థితులు ఉంటాయి, ప్రతి ఇన్‌పుట్ గుర్తుకు ఒక స్థితి నుంచి మరొకదానికి మారుతుంది, కొన్నిసార్లు అవుట్‌పుట్ ఇస్తుంది (మీలీ యంత్రం). FS⁠M గుర్తించగల పదబంధ సమితులను క్రమ సమాసాలు సరిగ్గా వర్ణిస్తాయి. BN⁠F నియమాలు, వాక్య నిర్మాణ చిత్రాలు బ్రాకెట్లు, సమాసాల వంటి గూడు నిర్మాణాలను వర్ణిస్తాయి. ట్యూరింగ్ యంత్రానికి చదివి రాయగల అంతులేని టేప్ ఉంటుంది; సార్వత్రిక ట్యూరింగ్ యంత్రం టేప్‌పై ఉంచిన ఏ యంత్రాన్నైనా నడపగలదు. ప్రతి ప్రోగ్రామ్, ఇన్‌పుట్‌కు అది ఆగుతుందో లేదో ఏ ప్రోగ్రామూ నిర్ణయించలేదని ట్యూరింగ్ నిరూపించారు.",
  "p.m":"చూపే యంత్రం","p.n":"ఇన్‌పుట్ సంఖ్య",
  "ex.modem":"📶 FS⁠M: మోడెమ్‌లో సమతా తనిఖీ","ex.pin":"📮 క్రమ సమాసం: పిన్ కోడ్","ex.calc":"🧮 BN⁠F: కాలిక్యులేటర్‌లో సంఖ్యలు","ex.counter":"📼 ట్యూరింగ్ యంత్రం: 1 కలుపు","ex.puzzle":"♾️ ఆగే సమస్య: 3n + 1 పజిల్",
  "v.in":"ఇన్‌పుట్ (ద్విసంఖ్యా)","v.ones":"1 ల సంఖ్య","v.state":"చివరి స్థితి","v.out":"అవుట్‌పుట్ టేప్","v.typed":"టైప్ చేసింది","v.digits":"అంకెలు","v.match":"నమూనాకు సరిపోతుందా?","v.num":"సంఖ్య","v.rules":"నియమ వాడకాలు","v.depth":"వృక్ష లోతు","v.tin":"ప్రారంభంలో టేప్","v.tout":"ఆగినప్పుడు టేప్","v.steps":"దశలు","v.check":"తనిఖీ","v.csteps":"1 చేరడానికి దశలు","v.max":"అతి పెద్ద విలువ",
  "c.in":"ఇన్‌పుట్ టేప్ →","c.out":"అవుట్‌పుట్ (ఇప్పటి వరకు సమత)","c.even":"సరి 1లు","c.odd":"బేసి 1లు","c.start":"ప్రారంభం","c.acc":"ఆమోదం","c.rej":"తిరస్కారం","c.ones":"{k} ఒకట్లు","c.lang":"L = ❴ w ∈ ❴0,1❵* : w లో 1ల సంఖ్య సరి ❵","c.sa":"ప్రారంభం: E · ఆమోద స్థితి: E ◎",
  "c.match":"సరిపోయింది: చెల్లే పిన్","c.nomatch":"సరిపోలేదు ({d} అంకెలు)","c.zip":"అమెరికా జిప్ కోడ్: ^[0-9]❴5❵$","c.same":"ప్రతి క్రమ సమాసానికి అవే పదబంధాలు ఆమోదించే FS⁠M ఉంటుంది",
  "c.r1":"[1-9]  1 నుంచి 9 లో ఒక అంకె","c.r2":"[0-9]❴5❵  సరిగ్గా ఐదు అంకెలు","c.r3":"^ … $  మొత్తం పదబంధం","c.r4":"a*  సున్నా లేదా ఎక్కువ · a+  ఒకటి లేదా ఎక్కువ","c.r5":"a?  ఐచ్ఛికం · a|b  ఏదో ఒకటి",
  "k.digit":"⟨అంకె⟩","k.num":"⟨సంఖ్య⟩","k.b1":"⟨సంఖ్య⟩ ::= ⟨అంకె⟩ | ⟨అంకె⟩⟨సంఖ్య⟩","k.b2":"⟨అంకె⟩ ::= 0|1|2|3|4|5|6|7|8|9","k.b3":"⟨జత⟩ ::= () | ( ⟨జత⟩ ) | ⟨జత⟩⟨జత⟩",
  "c.cf1":"⟨జత⟩ సందర్భ రహితం:","c.cf2":"ఏ FS⁠M గూడు బ్రాకెట్లను తనిఖీ చేయలేదు","c.diag":"వాక్య నిర్మాణ చిత్రం","c.rules":"{d} అంకెలు → {r} నియమ వాడకాలు",
  "c.head":"శీర్షం","c.step":"దశ {k} / {n}","c.halt":"ఆగింది: {o} = {v}","c.run":"నడుస్తోంది…","c.utm":"సార్వత్రిక ట్యూరింగ్ యంత్రం ఈ పట్టికను తన టేప్ నుంచి చదువుతుంది",
  "c.seq":"{c} దశల తర్వాత ఆగుతుంది (అతి పెద్ద విలువ {x})","c.forever":"n = 0: 0 → 0 → 0 … ఎప్పటికీ ఆగదు","c.h1":"జవాబిస్తుంది|'ఆగుతుంది' లేదా 'లూప్'|ప్రతి P, x కి","c.h2":"H(P, P) = ఆగుతుంది అయితే:|ఎప్పటికీ లూప్|లేకపోతే: ఆగు","c.h3":"ఆగితే ⇒ లూప్|లూప్ అయితే ⇒ ఆగు","c.contra":"వైరుధ్యం: H ఉండనే ఉండదు","c.undec":"ఆగే సమస్య నిర్ణయించలేనిది",
  "c.code0":"పరివర్తన పట్టిక (ఇన్‌పుట్ / అవుట్‌పుట్)","c.code1":"క్రమ సమాసం","c.code2":"BN⁠F నియమాలు","c.code3":"పరివర్తన పట్టిక δ","c.code4":"కోడ్ (చూపడానికే, నడపం)",
  "t1.m0a":"ఇన్‌పుట్ {b} లో {k} ఒకట్లు. యంత్రం స్థితి {q} లో ముగుస్తుంది, అది ఆమోద స్థితి: సరి సమత, కాబట్టి పదబంధం ఆమోదం.","t1.m0r":"ఇన్‌పుట్ {b} లో {k} ఒకట్లు. యంత్రం స్థితి {q} లో ముగుస్తుంది, అది ఆమోద స్థితి కాదు: బేసి సమత, కాబట్టి తిరస్కారం.",
  "t1.m1y":"{s} లో {d} అంకెలు, 0 తో మొదలవదు, కాబట్టి ^[1-9][0-9]❴5❵$ కి సరిపోతుంది.","t1.m1n":"{s} లో {d} అంకెలు, కాబట్టి ^[1-9][0-9]❴5❵$ కి సరిపోదు: పిన్‌కు సరిగ్గా 6 అంకెలు కావాలి.",
  "t1.m2":"{s} ని ఉత్పాదించడానికి ⟨సంఖ్య⟩ నియమం {d} సార్లు, ⟨అంకె⟩ నియమం {d} సార్లు: మొత్తం {r2} నియమ వాడకాలు, విశ్లేషణ వృక్షం {d} స్థాయిల లోతు.",
  "t1.m3":"యంత్రం {b} కి 1 కలుపుతుంది: కుడివైపు ఖాళీ వరకు వెళ్లి, ఎడమకు తిరిగి 1లను 0లుగా మారుస్తూ 1 రాసే వరకు సాగుతుంది. {t} దశల తర్వాత ఫలితం {o}.",
  "t1.m4":"n = {n} కి 3n + 1 ప్రోగ్రామ్ {c} దశల తర్వాత ఆగుతుంది (అతి పెద్ద విలువ {x}). ప్రతి n కి ఆగుతుందని ఎవరూ నిరూపించలేదు.","t1.m4z":"n = 0 కి ప్రోగ్రామ్ ఎప్పటికీ ఆగదు: 0 సరి, 0 ÷ 2 = 0, కాబట్టి లూప్ ఎప్పటికీ పునరావృతం.",
  "t2.m0":"FS⁠M జ్ఞాపకం పరిమితం: ప్రస్తుత స్థితి మాత్రమే. పరివర్తనలపై అవుట్‌పుట్ (ఇన్‌పుట్ / అవుట్‌పుట్) ఉంటే అది మీలీ యంత్రం; ఇక్కడ అవుట్‌పుట్ ఇప్పటి వరకు సమత.",
  "t2.m1":"క్రమ సమాసం పదబంధాల సమితిని (క్రమ భాష) వర్ణిస్తుంది. ప్రతి క్రమ సమాసాన్ని FS⁠M గా, ప్రతి FS⁠M ను క్రమ సమాసంగా మార్చవచ్చు.",
  "t2.m2":"BN⁠F నియమాలు తమను తామే పిలవగలవు, కాబట్టి బ్రాకెట్ల లోపల బ్రాకెట్ల వంటి గూడును వర్ణిస్తాయి. ఇది సందర్భ రహిత భాష, ఏ FS⁠M కీ అందదు.",
  "t2.m3":"ట్యూరింగ్ యంత్రం = FS⁠M + అపరిమిత టేప్. ఏ కంప్యూటర్ గణించగలదో అదంతా ఇది గణించగలదు (చర్చ్–ట్యూరింగ్ సిద్ధాంతం).",
  "t2.m4":"ట్యూరింగ్ నిరూపణ: ప్రోగ్రామ్ H ఆగడాన్ని నిర్ణయించగలిగితే, తనపై తాను నడిచినప్పుడు H చెప్పిన దానికి వ్యతిరేకంగా చేసే D ని నిర్మించండి. D(D) లూప్ అయితేనే ఆగుతుంది — అసాధ్యం.",
  "t3.m0":"అడగండి: 0లు మాత్రమే ఉన్న ఇన్‌పుట్‌తో యంత్రం ఏం చేస్తుంది? 0లు, 1లు సమాన సంఖ్యలో ఉన్నాయని FS⁠M తనిఖీ చేయగలదా?",
  "t3.m1":"అడగండి: 6, 7, 8 లేదా 9 తో మొదలయ్యే 10 అంకెల ఫోన్ నంబర్‌కు క్రమ సమాసం రాయండి.",
  "t3.m2":"అడగండి: క్రమ సమాసం అంకెలను తనిఖీ చేస్తుంది కానీ (()()) లో బ్రాకెట్లు సమతుల్యమా అని ఎందుకు చేయలేదు?",
  "t3.m3":"అడగండి: 1111 వంటి అన్నీ 1లు ఉన్న సంఖ్యకు యంత్రానికి ఎన్ని దశలు? ఎందుకు?",
  "t3.m4":"అడగండి: ప్రోగ్రామ్ నడిపి అది ఆగడం చూడగలం. దానితో ఆగే సమస్య ఎందుకు పరిష్కారం కాదు?",
  "t4.modem":"మోడెమ్‌లు, నెట్‌వర్క్ కార్డులు, ట్రాఫిక్ లైట్లు పరిమిత స్థితి యంత్రాలుగా నిర్మిస్తారు.","t4.pin":"వెబ్ ఫారాలు పిన్ కోడ్‌లు, జిప్ కోడ్‌లు, ఈమెయిల్ చిరునామాలను క్రమ సమాసాలతో తనిఖీ చేస్తాయి.","t4.calc":"కంపైలర్లు, కాలిక్యులేటర్లు BN⁠F లో రాసిన వ్యాకరణంతో కోడ్‌ను, సంఖ్యలను చదువుతాయి.","t4.counter":"ప్రతి ఆధునిక కంప్యూటర్ సార్వత్రిక యంత్రమే: ట్యూరింగ్ టేప్‌లాగే ప్రోగ్రామ్ దత్తాంశంగా నిల్వ ఉంటుంది.","t4.puzzle":"అనంత లూప్‌లను వెతికే సాధనాలు పాక్షిక జవాబులే ఇవ్వగలవు, ఎందుకంటే ఆగడం నిర్ణయించలేనిది.",
  "t5":"శక్తి క్రమంలో యంత్రాలు: FS⁠M (క్రమ భాషలు) < స్టాక్ ఉన్న యంత్రాలు (సందర్భ రహిత భాషలు) < ట్యూరింగ్ యంత్రాలు (గణించదగినవన్నీ). ఆగడం వంటి కొన్ని సమస్యలను ఏ యంత్రమూ పరిష్కరించలేదు.",
  "q1.m0":"బోర్డుపై: సమతా FS⁠M ఇన్‌పుట్ {b} ని చదువుతుంది (ఇది ద్విసంఖ్యలో {n}). స్థితులు, అవుట్‌పుట్ టేప్ రాయండి. ఇన్‌పుట్ ఆమోదమా?",
  "s1.m0a":"స్థితులు: {s}","s1.m0b":"అవుట్‌పుట్: {o}","a1.acc":"{q} లో ముగింపు: ఆమోదం ({k} ఒకట్లు, సరి)","a1.rej":"{q} లో ముగింపు: తిరస్కారం ({k} ఒకట్లు, బేసి)",
  "q1.m1":"బోర్డుపై: {s} క్రమ సమాసం ^[1-9][0-9]❴5❵$ కి సరిపోతుందా?","s1.m1a":"పొడవు: {d} అంకెలు (సరిగ్గా 6 కావాలి)","s1.m1b":"మొదటి అక్షరం: {f} (1–9 కావాలి)",
  "q1.m2":"బోర్డుపై: ⟨సంఖ్య⟩ ::= ⟨అంకె⟩ | ⟨అంకె⟩⟨సంఖ్య⟩ తో {s} ఉత్పాదించడానికి ప్రతి నియమం ఎన్నిసార్లు?","s1.m2a":"ప్రతి అంకెకు ఒక ⟨అంకె⟩ నియమం: {d}","s1.m2b":"⟨సంఖ్య⟩ కూడా ప్రతి అంకెకు ఒకసారి: {d} + {d} = {r}","a1.m2":"{d} + {d} = {r} నియమ వాడకాలు",
  "q1.m3":"బోర్డుపై: 1 కలిపే ట్యూరింగ్ యంత్రం {b} లో ఎడమ చివరి గుర్తు వద్ద మొదలవుతుంది. ఆగినప్పుడు టేప్‌పై ఏముంది, ఎన్ని దశలు?","s1.m3a":"q₀ {l} గుర్తులపై కుడివైపు ఖాళీ వరకు వెళ్లి ఎడమకు తిరుగుతుంది","s1.m3b":"q₁ ప్రతి 1 ని 0 గా మారుస్తుంది, 0 లేదా ఖాళీ వచ్చే వరకు; అప్పుడు 1 రాసి ఆగుతుంది","s1.m3c":"టేప్: {o}, {t} దశలు","a1.m3":"{t} దశల తర్వాత {o}",
  "q1.m4":"బోర్డుపై: n = {n} నుంచి 3n + 1 ప్రోగ్రామ్ నడపండి (సరి: n ÷ 2, బేసి: 3n + 1, 1 వద్ద ఆగు). ఆగే వరకు ఎన్ని దశలు?","s1.m4":"{c} దశలు; అతి పెద్ద విలువ {x}","s1.m4z":"0 సరి, 0 ÷ 2 = 0: విలువ ఎప్పటికీ మారదు","a1.m4":"{c} దశల తర్వాత ఆగుతుంది","a1.m4z":"ఎప్పటికీ ఆగదు",
  "q2":"సమతా FS⁠M (ప్రారంభం E; 1 వస్తే E, O మారతాయి; 0 వస్తే స్థితి అదే) ను ఇన్‌పుట్ {w} పై నడపండి. ఆమోదమా, తిరస్కారమా?","s2e":"E లో ముగింపు (1ల సరి సంఖ్య)","s2o":"O లో ముగింపు (1ల బేసి సంఖ్య)",
  "q3":"[0-9]❴{k}❵ కి ఎన్ని పదబంధాలు సరిపోతాయి? ముందు సున్నా లేని [1-9][0-9]❴{k}−1❵ కి ఎన్ని?",
  "q4":"1 కలిపే ట్యూరింగ్ యంత్రానికి {b} ఇచ్చారు. ఆగినప్పుడు టేప్‌పై ఏముంది?","s4a":"కుడివైపు ఖాళీ వరకు వెళ్లి ఎడమకు తిరుగు","s4b":"చివరి 1లను 0 గా, మొదటి 0 (లేదా ఖాళీ) ని 1 గా మార్చు: {o}","s4c":"{t} దశలు; తనిఖీ: {v} + 1 = {w}",
  "q5":"⟨సంఖ్య⟩ ::= ⟨అంకె⟩ | ⟨అంకె⟩⟨సంఖ్య⟩ తో {s} చెల్లే ⟨సంఖ్య⟩ ఆ, దాని ఉత్పాదనకు ఎన్ని నియమ వాడకాలు?","s5a":"ప్రతి అక్షరం ఒక ⟨అంకె⟩: {d} అంకెలు","s5b":"{d} ⟨అంకె⟩ వాడకాలు + {d} ⟨సంఖ్య⟩ వాడకాలు = {r}","a5":"చెల్లుతుంది; {r} నియమ వాడకాలు (ఈ వ్యాకరణం ముందు సున్నాలను అనుమతిస్తుంది)"
 },
 ta:{
  "name":"கணிப்புக் கோட்பாடு: நிலை இயந்திரங்கள், ஒழுங்குக் கோவைகள், BN⁠F, டூரிங் இயந்திரங்கள்",
  "fsub":"முடிவுறு நிலை இயந்திரம் ஒரு நேரத்தில் ஒரு குறியீட்டைப் படிக்கும்; ஒழுங்குக் கோவைகள் அதே மொழிகளை விவரிக்கும்; BN⁠F உள்ளடுக்கு (சூழல் சாரா) தொடரியலை விவரிக்கும்; டூரிங் இயந்திரம் கணிக்கக்கூடிய அனைத்தையும் கணிக்கும் — ஆனால் எந்த நிரலும் ஒவ்வொரு நிரலும் நிற்குமா என முடிவு செய்ய முடியாது",
  "idea":"கணினி அறிவியலாளர்கள் கணிப்பை எளிய இயந்திரங்களால் மாதிரியாக்குகிறார்கள். முடிவுறு நிலை இயந்திரத்தில் (FS⁠M) சில நிலைகள் உண்டு; ஒவ்வொரு உள்ளீட்டுக் குறியீட்டிலும் ஒரு நிலையிலிருந்து இன்னொன்றுக்கு மாறும், சில நேரம் வெளியீடும் தரும் (மீலி இயந்திரம்). FS⁠M அடையாளம் காணும் சரங்களின் கணங்களை ஒழுங்குக் கோவைகள் சரியாக விவரிக்கின்றன. BN⁠F விதிகளும் தொடரியல் வரைபடங்களும் அடைப்புக்குறிகள், கோவைகள் போன்ற உள்ளடுக்கு அமைப்புகளை விவரிக்கின்றன. டூரிங் இயந்திரத்தில் படிக்கவும் எழுதவும் கூடிய முடிவற்ற நாடா உண்டு; பொது டூரிங் இயந்திரம் நாடாவில் உள்ள எந்த இயந்திரத்தையும் இயக்கும். ஒவ்வொரு நிரலுக்கும் உள்ளீட்டுக்கும் அது நிற்குமா என்று எந்த நிரலும் முடிவு செய்ய முடியாது என்றும் டூரிங் நிறுவினார்.",
  "p.m":"காட்டும் இயந்திரம்","p.n":"உள்ளீட்டு எண்",
  "ex.modem":"📶 FS⁠M: மோடத்தில் சமநிலைச் சோதனை","ex.pin":"📮 ஒழுங்குக் கோவை: அஞ்சல் குறியீடு","ex.calc":"🧮 BN⁠F: கணிப்பானில் எண்கள்","ex.counter":"📼 டூரிங் இயந்திரம்: 1 கூட்டு","ex.puzzle":"♾️ நிறுத்தல் சிக்கல்: 3n + 1 புதிர்",
  "v.in":"உள்ளீடு (இருமம்)","v.ones":"1 களின் எண்ணிக்கை","v.state":"இறுதி நிலை","v.out":"வெளியீட்டு நாடா","v.typed":"தட்டச்சு","v.digits":"இலக்கங்கள்","v.match":"அமைப்புக்குப் பொருந்துமா?","v.num":"எண்","v.rules":"விதிப் பயன்பாடுகள்","v.depth":"மர ஆழம்","v.tin":"தொடக்க நாடா","v.tout":"நிற்கும்போது நாடா","v.steps":"படிகள்","v.check":"சரிபார்ப்பு","v.csteps":"1 ஐ அடையப் படிகள்","v.max":"பெரிய மதிப்பு",
  "c.in":"உள்ளீட்டு நாடா →","c.out":"வெளியீடு (இதுவரை சமநிலை)","c.even":"இரட்டை 1கள்","c.odd":"ஒற்றை 1கள்","c.start":"தொடக்கம்","c.acc":"ஏற்பு","c.rej":"நிராகரிப்பு","c.ones":"{k} ஒன்றுகள்","c.lang":"L = ❴ w ∈ ❴0,1❵* : w இல் 1களின் எண்ணிக்கை இரட்டை ❵","c.sa":"தொடக்கம்: E · ஏற்பு நிலை: E ◎",
  "c.match":"பொருந்தியது: சரியான குறியீடு","c.nomatch":"பொருந்தவில்லை ({d} இலக்கங்கள்)","c.zip":"அமெரிக்க ஜிப் குறியீடு: ^[0-9]❴5❵$","c.same":"ஒவ்வொரு ஒழுங்குக் கோவைக்கும் அதே சரங்களை ஏற்கும் FS⁠M உண்டு",
  "c.r1":"[1-9]  1 முதல் 9 வரை ஓர் இலக்கம்","c.r2":"[0-9]❴5❵  சரியாக ஐந்து இலக்கங்கள்","c.r3":"^ … $  முழுச் சரம்","c.r4":"a*  சுழி அல்லது அதிகம் · a+  ஒன்று அல்லது அதிகம்","c.r5":"a?  விருப்பம் · a|b  ஏதேனும் ஒன்று",
  "k.digit":"⟨இலக்கம்⟩","k.num":"⟨எண்⟩","k.b1":"⟨எண்⟩ ::= ⟨இலக்கம்⟩ | ⟨இலக்கம்⟩⟨எண்⟩","k.b2":"⟨இலக்கம்⟩ ::= 0|1|2|3|4|5|6|7|8|9","k.b3":"⟨இணை⟩ ::= () | ( ⟨இணை⟩ ) | ⟨இணை⟩⟨இணை⟩",
  "c.cf1":"⟨இணை⟩ சூழல் சாராதது:","c.cf2":"எந்த FS⁠M உம் உள்ளடுக்கு அடைப்புகளைச் சோதிக்காது","c.diag":"தொடரியல் வரைபடம்","c.rules":"{d} இலக்கங்கள் → {r} விதிப் பயன்பாடுகள்",
  "c.head":"தலை","c.step":"படி {k} / {n}","c.halt":"நின்றது: {o} = {v}","c.run":"இயங்குகிறது…","c.utm":"பொது டூரிங் இயந்திரம் இந்த அட்டவணையைத் தன் நாடாவிலிருந்து படிக்கும்",
  "c.seq":"{c} படிகளில் நிற்கிறது (பெரிய மதிப்பு {x})","c.forever":"n = 0: 0 → 0 → 0 … ஒருபோதும் நிற்காது","c.h1":"பதில் தரும்|'நிற்கும்' அல்லது 'சுழலும்'|எல்லா P, x க்கும்","c.h2":"H(P, P) = நிற்கும் எனில்:|என்றும் சுழல்|இல்லையேல்: நில்","c.h3":"நின்றால் ⇒ சுழலும்|சுழன்றால் ⇒ நிற்கும்","c.contra":"முரண்பாடு: H இருக்கவே முடியாது","c.undec":"நிறுத்தல் சிக்கல் தீர்மானிக்க முடியாதது",
  "c.code0":"மாற்ற அட்டவணை (உள்ளீடு / வெளியீடு)","c.code1":"ஒழுங்குக் கோவை","c.code2":"BN⁠F விதிகள்","c.code3":"மாற்ற அட்டவணை δ","c.code4":"குறிமுறை (காட்ட மட்டும், இயக்கவில்லை)",
  "t1.m0a":"உள்ளீடு {b} இல் {k} ஒன்றுகள். இயந்திரம் நிலை {q} இல் முடிகிறது, அது ஏற்பு நிலை: இரட்டைச் சமநிலை, எனவே சரம் ஏற்கப்படுகிறது.","t1.m0r":"உள்ளீடு {b} இல் {k} ஒன்றுகள். இயந்திரம் நிலை {q} இல் முடிகிறது, அது ஏற்பு நிலை அல்ல: ஒற்றைச் சமநிலை, எனவே நிராகரிப்பு.",
  "t1.m1y":"{s} இல் {d} இலக்கங்கள், 0 இல் தொடங்கவில்லை, எனவே ^[1-9][0-9]❴5❵$ க்குப் பொருந்துகிறது.","t1.m1n":"{s} இல் {d} இலக்கங்கள், எனவே ^[1-9][0-9]❴5❵$ க்குப் பொருந்தாது: குறியீட்டுக்குச் சரியாக 6 இலக்கங்கள் தேவை.",
  "t1.m2":"{s} ஐ வருவிக்க ⟨எண்⟩ விதி {d} முறை, ⟨இலக்கம்⟩ விதி {d} முறை: மொத்தம் {r2} விதிப் பயன்பாடுகள், பகுப்பு மரம் {d} நிலைகள் ஆழம்.",
  "t1.m3":"இயந்திரம் {b} உடன் 1 கூட்டுகிறது: வலப்புறம் வெற்றிடம் வரை சென்று, இடப்புறம் திரும்பி 1களை 0 ஆக்கி, 1 எழுதும் வரை தொடர்கிறது. {t} படிகளில் விடை {o}.",
  "t1.m4":"n = {n} க்கு 3n + 1 நிரல் {c} படிகளில் நிற்கிறது (பெரிய மதிப்பு {x}). ஒவ்வொரு n க்கும் நிற்கும் என யாரும் நிறுவவில்லை.","t1.m4z":"n = 0 க்கு நிரல் ஒருபோதும் நிற்காது: 0 இரட்டை, 0 ÷ 2 = 0, எனவே சுழற்சி என்றும் தொடரும்.",
  "t2.m0":"FS⁠M இன் நினைவு வரம்புடையது: இப்போதைய நிலை மட்டும். மாற்றங்களில் வெளியீடு (உள்ளீடு / வெளியீடு) இருந்தால் அது மீலி இயந்திரம்; இங்கே வெளியீடு இதுவரையான சமநிலை.",
  "t2.m1":"ஒழுங்குக் கோவை சரங்களின் கணத்தை (ஒழுங்கு மொழி) விவரிக்கிறது. ஒவ்வொரு ஒழுங்குக் கோவையையும் FS⁠M ஆகவும், ஒவ்வொரு FS⁠M ஐயும் கோவையாகவும் மாற்றலாம்.",
  "t2.m2":"BN⁠F விதிகள் தம்மைத் தாமே அழைக்கலாம், எனவே அடைப்புக்குள் அடைப்பு போன்ற உள்ளடுக்கை விவரிக்கின்றன. இது சூழல் சாரா மொழி, எந்த FS⁠M க்கும் எட்டாதது.",
  "t2.m3":"டூரிங் இயந்திரம் = FS⁠M + வரம்பற்ற நாடா. எந்தக் கணினியும் கணிக்கும் அனைத்தையும் இது கணிக்கும் (சர்ச்–டூரிங் கருதுகோள்).",
  "t2.m4":"டூரிங்கின் நிறுவல்: நிரல் H நிறுத்தலைத் தீர்மானிக்க முடிந்தால், தன் மீதே இயங்கும்போது H கணித்ததற்கு எதிராகச் செய்யும் D ஐ உருவாக்குக. D(D) சுழன்றால்தான் நிற்கும் — இயலாது.",
  "t3.m0":"கேளுங்கள்: 0கள் மட்டும் உள்ள உள்ளீட்டில் இயந்திரம் என்ன செய்யும்? 0களும் 1களும் சம எண்ணிக்கையா என FS⁠M சோதிக்குமா?",
  "t3.m1":"கேளுங்கள்: 6, 7, 8 அல்லது 9 இல் தொடங்கும் 10 இலக்கத் தொலைபேசி எண்ணுக்கு ஒழுங்குக் கோவை எழுதுக.",
  "t3.m2":"கேளுங்கள்: ஒழுங்குக் கோவை இலக்கங்களைச் சோதிக்கும்; ஆனால் (()()) இல் அடைப்புகள் சமநிலையா என ஏன் சோதிக்காது?",
  "t3.m3":"கேளுங்கள்: 1111 போல எல்லாம் 1 உள்ள எண்ணுக்கு இயந்திரத்துக்கு எத்தனை படிகள்? ஏன்?",
  "t3.m4":"கேளுங்கள்: நிரலை இயக்கி அது நிற்பதைப் பார்க்கலாம். அது ஏன் நிறுத்தல் சிக்கலைத் தீர்க்காது?",
  "t4.modem":"மோடங்கள், வலையமைப்பு அட்டைகள், போக்குவரத்து விளக்குகள் முடிவுறு நிலை இயந்திரங்களாக அமைக்கப்படுகின்றன.","t4.pin":"இணையப் படிவங்கள் அஞ்சல் குறியீடுகள், மின்னஞ்சல் முகவரிகளை ஒழுங்குக் கோவைகளால் சோதிக்கின்றன.","t4.calc":"தொகுப்பிகளும் கணிப்பான்களும் BN⁠F இல் எழுதிய இலக்கணத்தால் குறிமுறையையும் எண்களையும் படிக்கின்றன.","t4.counter":"ஒவ்வொரு நவீனக் கணினியும் பொது இயந்திரமே: டூரிங்கின் நாடா போல நிரல் தரவாகச் சேமிக்கப்படுகிறது.","t4.puzzle":"முடிவற்ற சுழற்சிகளைத் தேடும் கருவிகள் பகுதி விடைகளையே தர முடியும், ஏனெனில் நிறுத்தல் தீர்மானிக்க முடியாதது.",
  "t5":"ஆற்றல் வரிசையில் இயந்திரங்கள்: FS⁠M (ஒழுங்கு மொழிகள்) < அடுக்கு கொண்ட இயந்திரங்கள் (சூழல் சாரா மொழிகள்) < டூரிங் இயந்திரங்கள் (கணிக்கக்கூடிய அனைத்தும்). நிறுத்தல் போன்ற சில சிக்கல்களை எந்த இயந்திரமும் தீர்க்காது.",
  "q1.m0":"பலகையில்: சமநிலை FS⁠M உள்ளீடு {b} ஐப் படிக்கிறது (இது இருமத்தில் {n}). நிலைகளையும் வெளியீட்டு நாடாவையும் எழுதுக. உள்ளீடு ஏற்கப்படுமா?",
  "s1.m0a":"நிலைகள்: {s}","s1.m0b":"வெளியீடு: {o}","a1.acc":"{q} இல் முடிவு: ஏற்பு ({k} ஒன்றுகள், இரட்டை)","a1.rej":"{q} இல் முடிவு: நிராகரிப்பு ({k} ஒன்றுகள், ஒற்றை)",
  "q1.m1":"பலகையில்: {s} ஒழுங்குக் கோவை ^[1-9][0-9]❴5❵$ க்குப் பொருந்துமா?","s1.m1a":"நீளம்: {d} இலக்கங்கள் (சரியாக 6 தேவை)","s1.m1b":"முதல் எழுத்து: {f} (1–9 ஆக வேண்டும்)",
  "q1.m2":"பலகையில்: ⟨எண்⟩ ::= ⟨இலக்கம்⟩ | ⟨இலக்கம்⟩⟨எண்⟩ கொண்டு {s} ஐ வருவிக்க ஒவ்வொரு விதியும் எத்தனை முறை?","s1.m2a":"ஒவ்வொரு இலக்கத்துக்கும் ஒரு ⟨இலக்கம்⟩ விதி: {d}","s1.m2b":"⟨எண்⟩ உம் இலக்கத்துக்கு ஒருமுறை: {d} + {d} = {r}","a1.m2":"{d} + {d} = {r} விதிப் பயன்பாடுகள்",
  "q1.m3":"பலகையில்: 1 கூட்டும் டூரிங் இயந்திரம் {b} இன் இடது முனைக் குறியீட்டில் தொடங்குகிறது. நிற்கும்போது நாடாவில் என்ன, எத்தனை படிகள்?","s1.m3a":"q₀ {l} குறியீடுகளைக் கடந்து வலப்புறம் வெற்றிடம் வரை சென்று இடப்புறம் திரும்பும்","s1.m3b":"q₁ ஒவ்வொரு 1 ஐயும் 0 ஆக்கும், 0 அல்லது வெற்றிடம் வரும் வரை; பின் 1 எழுதி நிற்கும்","s1.m3c":"நாடா: {o}, {t} படிகள்","a1.m3":"{t} படிகளில் {o}",
  "q1.m4":"பலகையில்: n = {n} இலிருந்து 3n + 1 நிரலை இயக்குக (இரட்டை: n ÷ 2, ஒற்றை: 3n + 1, 1 இல் நில்). நிற்க எத்தனை படிகள்?","s1.m4":"{c} படிகள்; பெரிய மதிப்பு {x}","s1.m4z":"0 இரட்டை, 0 ÷ 2 = 0: மதிப்பு மாறாது","a1.m4":"{c} படிகளில் நிற்கும்","a1.m4z":"ஒருபோதும் நிற்காது",
  "q2":"சமநிலை FS⁠M (தொடக்கம் E; 1 வந்தால் E, O மாறும்; 0 வந்தால் நிலை மாறாது) ஐ உள்ளீடு {w} இல் இயக்குக. ஏற்பா, நிராகரிப்பா?","s2e":"E இல் முடிவு (1களின் இரட்டை எண்ணிக்கை)","s2o":"O இல் முடிவு (1களின் ஒற்றை எண்ணிக்கை)",
  "q3":"[0-9]❴{k}❵ க்கு எத்தனை சரங்கள் பொருந்தும்? முன் சுழி இல்லாத [1-9][0-9]❴{k}−1❵ க்கு எத்தனை?",
  "q4":"1 கூட்டும் டூரிங் இயந்திரத்துக்கு {b} தரப்பட்டது. நிற்கும்போது நாடாவில் என்ன?","s4a":"வலப்புறம் வெற்றிடம் வரை சென்று இடப்புறம் திரும்பு","s4b":"இறுதி 1களை 0 ஆகவும், முதல் 0 (அல்லது வெற்றிடம்) ஐ 1 ஆகவும் மாற்று: {o}","s4c":"{t} படிகள்; சரிபார்ப்பு: {v} + 1 = {w}",
  "q5":"⟨எண்⟩ ::= ⟨இலக்கம்⟩ | ⟨இலக்கம்⟩⟨எண்⟩ கொண்டு {s} சரியான ⟨எண்⟩ ஆ, அதை வருவிக்க எத்தனை விதிப் பயன்பாடுகள்?","s5a":"ஒவ்வொரு எழுத்தும் ஒரு ⟨இலக்கம்⟩: {d} இலக்கங்கள்","s5b":"{d} ⟨இலக்கம்⟩ + {d} ⟨எண்⟩ = {r}","a5":"சரியானது; {r} விதிப் பயன்பாடுகள் (இந்த இலக்கணம் முன் சுழிகளை அனுமதிக்கும்)"
 },
 kn:{
  "name":"ಗಣನಾ ಸಿದ್ಧಾಂತ: ಸ್ಥಿತಿ ಯಂತ್ರಗಳು, ನಿಯತ ಅಭಿವ್ಯಕ್ತಿಗಳು, BN⁠F, ಟ್ಯೂರಿಂಗ್ ಯಂತ್ರಗಳು",
  "fsub":"ಸೀಮಿತ ಸ್ಥಿತಿ ಯಂತ್ರ ಒಮ್ಮೆಗೆ ಒಂದು ಸಂಕೇತ ಓದುತ್ತದೆ; ನಿಯತ ಅಭಿವ್ಯಕ್ತಿಗಳು ಅದೇ ಭಾಷೆಗಳನ್ನು ವಿವರಿಸುತ್ತವೆ; BN⁠F ಗೂಡು (ಸಂದರ್ಭ ಮುಕ್ತ) ವಾಕ್ಯರಚನೆ ವಿವರಿಸುತ್ತದೆ; ಟ್ಯೂರಿಂಗ್ ಯಂತ್ರ ಗಣಿಸಬಹುದಾದ ಎಲ್ಲವನ್ನೂ ಗಣಿಸುತ್ತದೆ — ಆದರೆ ಯಾವ ಪ್ರೋಗ್ರಾಂ ಕೂಡ ಪ್ರತಿ ಪ್ರೋಗ್ರಾಂ ನಿಲ್ಲುತ್ತದೆಯೇ ಎಂದು ನಿರ್ಧರಿಸಲಾರದು",
  "idea":"ಕಂಪ್ಯೂಟರ್ ವಿಜ್ಞಾನಿಗಳು ಗಣನೆಯನ್ನು ಸರಳ ಯಂತ್ರಗಳಿಂದ ಮಾದರಿ ಮಾಡುತ್ತಾರೆ. ಸೀಮಿತ ಸ್ಥಿತಿ ಯಂತ್ರದಲ್ಲಿ (FS⁠M) ಕೆಲವು ಸ್ಥಿತಿಗಳಿವೆ; ಪ್ರತಿ ಇನ್‌ಪುಟ್ ಸಂಕೇತಕ್ಕೆ ಒಂದರಿಂದ ಇನ್ನೊಂದಕ್ಕೆ ಹೋಗುತ್ತದೆ, ಕೆಲವೊಮ್ಮೆ ಔಟ್‌ಪುಟ್ ಕೊಡುತ್ತದೆ (ಮೀಲಿ ಯಂತ್ರ). FS⁠M ಗುರುತಿಸಬಲ್ಲ ಪದಸರಣಿ ಗಣಗಳನ್ನು ನಿಯತ ಅಭಿವ್ಯಕ್ತಿಗಳು ನಿಖರವಾಗಿ ವಿವರಿಸುತ್ತವೆ. BN⁠F ನಿಯಮಗಳು ಮತ್ತು ವಾಕ್ಯರಚನಾ ಚಿತ್ರಗಳು ಆವರಣಗಳು, ಅಭಿವ್ಯಕ್ತಿಗಳಂತಹ ಗೂಡು ರಚನೆಗಳನ್ನು ವಿವರಿಸುತ್ತವೆ. ಟ್ಯೂರಿಂಗ್ ಯಂತ್ರಕ್ಕೆ ಓದಿ ಬರೆಯಬಲ್ಲ ಅಂತ್ಯವಿಲ್ಲದ ಟೇಪ್ ಇದೆ; ಸಾರ್ವತ್ರಿಕ ಟ್ಯೂರಿಂಗ್ ಯಂತ್ರ ಟೇಪ್‌ನಲ್ಲಿರುವ ಯಾವುದೇ ಯಂತ್ರವನ್ನು ಚಲಾಯಿಸುತ್ತದೆ. ಪ್ರತಿ ಪ್ರೋಗ್ರಾಂ ಮತ್ತು ಇನ್‌ಪುಟ್‌ಗೆ ಅದು ನಿಲ್ಲುತ್ತದೆಯೇ ಎಂದು ಯಾವ ಪ್ರೋಗ್ರಾಂ ಕೂಡ ನಿರ್ಧರಿಸಲಾರದು ಎಂದೂ ಟ್ಯೂರಿಂಗ್ ಸಾಬೀತುಪಡಿಸಿದರು.",
  "p.m":"ತೋರಿಸುವ ಯಂತ್ರ","p.n":"ಇನ್‌ಪುಟ್ ಸಂಖ್ಯೆ",
  "ex.modem":"📶 FS⁠M: ಮೋಡೆಮ್‌ನಲ್ಲಿ ಸಮತೆ ಪರಿಶೀಲನೆ","ex.pin":"📮 ನಿಯತ ಅಭಿವ್ಯಕ್ತಿ: ಪಿನ್ ಕೋಡ್","ex.calc":"🧮 BN⁠F: ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ನಲ್ಲಿ ಸಂಖ್ಯೆಗಳು","ex.counter":"📼 ಟ್ಯೂರಿಂಗ್ ಯಂತ್ರ: 1 ಕೂಡಿಸು","ex.puzzle":"♾️ ನಿಲುಗಡೆ ಸಮಸ್ಯೆ: 3n + 1 ಒಗಟು",
  "v.in":"ಇನ್‌ಪುಟ್ (ದ್ವಿಮಾನ)","v.ones":"1 ಗಳ ಸಂಖ್ಯೆ","v.state":"ಅಂತಿಮ ಸ್ಥಿತಿ","v.out":"ಔಟ್‌ಪುಟ್ ಟೇಪ್","v.typed":"ಟೈಪ್ ಮಾಡಿದ್ದು","v.digits":"ಅಂಕೆಗಳು","v.match":"ಮಾದರಿಗೆ ಹೊಂದುತ್ತದೆಯೇ?","v.num":"ಸಂಖ್ಯೆ","v.rules":"ನಿಯಮ ಬಳಕೆಗಳು","v.depth":"ವೃಕ್ಷದ ಆಳ","v.tin":"ಆರಂಭದ ಟೇಪ್","v.tout":"ನಿಂತಾಗ ಟೇಪ್","v.steps":"ಹಂತಗಳು","v.check":"ಪರಿಶೀಲನೆ","v.csteps":"1 ತಲುಪಲು ಹಂತಗಳು","v.max":"ಅತಿ ದೊಡ್ಡ ಮೌಲ್ಯ",
  "c.in":"ಇನ್‌ಪುಟ್ ಟೇಪ್ →","c.out":"ಔಟ್‌ಪುಟ್ (ಇಲ್ಲಿಯವರೆಗಿನ ಸಮತೆ)","c.even":"ಸಮ 1ಗಳು","c.odd":"ಬೆಸ 1ಗಳು","c.start":"ಆರಂಭ","c.acc":"ಸ್ವೀಕೃತ","c.rej":"ತಿರಸ್ಕೃತ","c.ones":"{k} ಒಂದುಗಳು","c.lang":"L = ❴ w ∈ ❴0,1❵* : w ನಲ್ಲಿ 1ಗಳ ಸಂಖ್ಯೆ ಸಮ ❵","c.sa":"ಆರಂಭ: E · ಸ್ವೀಕಾರ ಸ್ಥಿತಿ: E ◎",
  "c.match":"ಹೊಂದಿದೆ: ಮಾನ್ಯ ಪಿನ್","c.nomatch":"ಹೊಂದಿಲ್ಲ ({d} ಅಂಕೆಗಳು)","c.zip":"ಅಮೆರಿಕದ ಜಿಪ್ ಕೋಡ್: ^[0-9]❴5❵$","c.same":"ಪ್ರತಿ ನಿಯತ ಅಭಿವ್ಯಕ್ತಿಗೆ ಅದೇ ಪದಸರಣಿ ಸ್ವೀಕರಿಸುವ FS⁠M ಇದೆ",
  "c.r1":"[1-9]  1 ರಿಂದ 9 ರ ಒಂದು ಅಂಕೆ","c.r2":"[0-9]❴5❵  ನಿಖರವಾಗಿ ಐದು ಅಂಕೆಗಳು","c.r3":"^ … $  ಸಂಪೂರ್ಣ ಪದಸರಣಿ","c.r4":"a*  ಸೊನ್ನೆ ಅಥವಾ ಹೆಚ್ಚು · a+  ಒಂದು ಅಥವಾ ಹೆಚ್ಚು","c.r5":"a?  ಐಚ್ಛಿಕ · a|b  ಯಾವುದಾದರೂ ಒಂದು",
  "k.digit":"⟨ಅಂಕೆ⟩","k.num":"⟨ಸಂಖ್ಯೆ⟩","k.b1":"⟨ಸಂಖ್ಯೆ⟩ ::= ⟨ಅಂಕೆ⟩ | ⟨ಅಂಕೆ⟩⟨ಸಂಖ್ಯೆ⟩","k.b2":"⟨ಅಂಕೆ⟩ ::= 0|1|2|3|4|5|6|7|8|9","k.b3":"⟨ಜೋಡಿ⟩ ::= () | ( ⟨ಜೋಡಿ⟩ ) | ⟨ಜೋಡಿ⟩⟨ಜೋಡಿ⟩",
  "c.cf1":"⟨ಜೋಡಿ⟩ ಸಂದರ್ಭ ಮುಕ್ತ:","c.cf2":"ಯಾವ FS⁠M ಕೂಡ ಗೂಡು ಆವರಣಗಳನ್ನು ಪರಿಶೀಲಿಸದು","c.diag":"ವಾಕ್ಯರಚನಾ ಚಿತ್ರ","c.rules":"{d} ಅಂಕೆಗಳು → {r} ನಿಯಮ ಬಳಕೆಗಳು",
  "c.head":"ತಲೆ","c.step":"ಹಂತ {k} / {n}","c.halt":"ನಿಂತಿತು: {o} = {v}","c.run":"ಚಲಿಸುತ್ತಿದೆ…","c.utm":"ಸಾರ್ವತ್ರಿಕ ಟ್ಯೂರಿಂಗ್ ಯಂತ್ರ ಈ ಕೋಷ್ಟಕವನ್ನು ತನ್ನ ಟೇಪ್‌ನಿಂದ ಓದುತ್ತದೆ",
  "c.seq":"{c} ಹಂತಗಳ ನಂತರ ನಿಲ್ಲುತ್ತದೆ (ಅತಿ ದೊಡ್ಡ ಮೌಲ್ಯ {x})","c.forever":"n = 0: 0 → 0 → 0 … ಎಂದಿಗೂ ನಿಲ್ಲದು","c.h1":"ಉತ್ತರಿಸುತ್ತದೆ|'ನಿಲ್ಲುತ್ತದೆ' ಅಥವಾ 'ಸುತ್ತು'|ಎಲ್ಲ P, x ಗೆ","c.h2":"H(P, P) = ನಿಲ್ಲುತ್ತದೆ ಆದರೆ:|ಎಂದಿಗೂ ಸುತ್ತು|ಇಲ್ಲದಿದ್ದರೆ: ನಿಲ್ಲು","c.h3":"ನಿಂತರೆ ⇒ ಸುತ್ತು|ಸುತ್ತಿದರೆ ⇒ ನಿಲ್ಲು","c.contra":"ವಿರೋಧಾಭಾಸ: H ಇರಲು ಸಾಧ್ಯವಿಲ್ಲ","c.undec":"ನಿಲುಗಡೆ ಸಮಸ್ಯೆ ನಿರ್ಧರಿಸಲಾಗದ್ದು",
  "c.code0":"ಸಂಕ್ರಮಣ ಕೋಷ್ಟಕ (ಇನ್‌ಪುಟ್ / ಔಟ್‌ಪುಟ್)","c.code1":"ನಿಯತ ಅಭಿವ್ಯಕ್ತಿ","c.code2":"BN⁠F ನಿಯಮಗಳು","c.code3":"ಸಂಕ್ರಮಣ ಕೋಷ್ಟಕ δ","c.code4":"ಕೋಡ್ (ತೋರಿಸಲು ಮಾತ್ರ, ಚಲಾಯಿಸಿಲ್ಲ)",
  "t1.m0a":"ಇನ್‌ಪುಟ್ {b} ನಲ್ಲಿ {k} ಒಂದುಗಳು. ಯಂತ್ರ ಸ್ಥಿತಿ {q} ನಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ, ಅದು ಸ್ವೀಕಾರ ಸ್ಥಿತಿ: ಸಮ ಸಮತೆ, ಆದ್ದರಿಂದ ಸ್ವೀಕೃತ.","t1.m0r":"ಇನ್‌ಪುಟ್ {b} ನಲ್ಲಿ {k} ಒಂದುಗಳು. ಯಂತ್ರ ಸ್ಥಿತಿ {q} ನಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ, ಅದು ಸ್ವೀಕಾರ ಸ್ಥಿತಿ ಅಲ್ಲ: ಬೆಸ ಸಮತೆ, ಆದ್ದರಿಂದ ತಿರಸ್ಕೃತ.",
  "t1.m1y":"{s} ನಲ್ಲಿ {d} ಅಂಕೆಗಳು, 0 ಯಿಂದ ಆರಂಭವಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ^[1-9][0-9]❴5❵$ ಗೆ ಹೊಂದುತ್ತದೆ.","t1.m1n":"{s} ನಲ್ಲಿ {d} ಅಂಕೆಗಳು, ಆದ್ದರಿಂದ ^[1-9][0-9]❴5❵$ ಗೆ ಹೊಂದದು: ಪಿನ್‌ಗೆ ನಿಖರವಾಗಿ 6 ಅಂಕೆಗಳು ಬೇಕು.",
  "t1.m2":"{s} ಅನ್ನು ಉತ್ಪಾದಿಸಲು ⟨ಸಂಖ್ಯೆ⟩ ನಿಯಮ {d} ಬಾರಿ, ⟨ಅಂಕೆ⟩ ನಿಯಮ {d} ಬಾರಿ: ಒಟ್ಟು {r2} ನಿಯಮ ಬಳಕೆಗಳು, ವಿಶ್ಲೇಷಣಾ ವೃಕ್ಷ {d} ಹಂತ ಆಳ.",
  "t1.m3":"ಯಂತ್ರ {b} ಗೆ 1 ಕೂಡಿಸುತ್ತದೆ: ಬಲಕ್ಕೆ ಖಾಲಿಯವರೆಗೆ ಹೋಗಿ, ಎಡಕ್ಕೆ ಮರಳಿ 1ಗಳನ್ನು 0 ಮಾಡುತ್ತ 1 ಬರೆಯುವವರೆಗೆ ಸಾಗುತ್ತದೆ. {t} ಹಂತಗಳ ನಂತರ ಫಲಿತಾಂಶ {o}.",
  "t1.m4":"n = {n} ಗೆ 3n + 1 ಪ್ರೋಗ್ರಾಂ {c} ಹಂತಗಳ ನಂತರ ನಿಲ್ಲುತ್ತದೆ (ಅತಿ ದೊಡ್ಡ ಮೌಲ್ಯ {x}). ಪ್ರತಿ n ಗೆ ನಿಲ್ಲುತ್ತದೆ ಎಂದು ಯಾರೂ ಸಾಬೀತುಪಡಿಸಿಲ್ಲ.","t1.m4z":"n = 0 ಗೆ ಪ್ರೋಗ್ರಾಂ ಎಂದಿಗೂ ನಿಲ್ಲದು: 0 ಸಮ, 0 ÷ 2 = 0, ಆದ್ದರಿಂದ ಲೂಪ್ ಎಂದೆಂದೂ ಪುನರಾವರ್ತನೆ.",
  "t2.m0":"FS⁠M ನ ನೆನಪು ಸೀಮಿತ: ಈಗಿನ ಸ್ಥಿತಿ ಮಾತ್ರ. ಸಂಕ್ರಮಣಗಳ ಮೇಲೆ ಔಟ್‌ಪುಟ್ (ಇನ್‌ಪುಟ್ / ಔಟ್‌ಪುಟ್) ಇದ್ದರೆ ಅದು ಮೀಲಿ ಯಂತ್ರ; ಇಲ್ಲಿ ಔಟ್‌ಪುಟ್ ಇಲ್ಲಿಯವರೆಗಿನ ಸಮತೆ.",
  "t2.m1":"ನಿಯತ ಅಭಿವ್ಯಕ್ತಿ ಪದಸರಣಿಗಳ ಗಣವನ್ನು (ನಿಯತ ಭಾಷೆ) ವಿವರಿಸುತ್ತದೆ. ಪ್ರತಿ ನಿಯತ ಅಭಿವ್ಯಕ್ತಿಯನ್ನು FS⁠M ಆಗಿ, ಪ್ರತಿ FS⁠M ಅನ್ನು ಅಭಿವ್ಯಕ್ತಿಯಾಗಿ ಬದಲಿಸಬಹುದು.",
  "t2.m2":"BN⁠F ನಿಯಮಗಳು ತಮ್ಮನ್ನೇ ಕರೆಯಬಹುದು, ಆದ್ದರಿಂದ ಆವರಣದೊಳಗೆ ಆವರಣದಂತಹ ಗೂಡನ್ನು ವಿವರಿಸುತ್ತವೆ. ಇದು ಸಂದರ್ಭ ಮುಕ್ತ ಭಾಷೆ, ಯಾವ FS⁠M ಗೂ ನಿಲುಕದು.",
  "t2.m3":"ಟ್ಯೂರಿಂಗ್ ಯಂತ್ರ = FS⁠M + ಮಿತಿಯಿಲ್ಲದ ಟೇಪ್. ಯಾವುದೇ ಕಂಪ್ಯೂಟರ್ ಗಣಿಸುವುದೆಲ್ಲವನ್ನೂ ಇದು ಗಣಿಸಬಲ್ಲದು (ಚರ್ಚ್–ಟ್ಯೂರಿಂಗ್ ಪ್ರಮೇಯ).",
  "t2.m4":"ಟ್ಯೂರಿಂಗ್ ಸಾಬೀತು: ಪ್ರೋಗ್ರಾಂ H ನಿಲುಗಡೆ ನಿರ್ಧರಿಸಬಲ್ಲದಾದರೆ, ತನ್ನ ಮೇಲೆ ತಾನೇ ಚಲಿಸುವಾಗ H ಹೇಳಿದ್ದರ ವಿರುದ್ಧ ಮಾಡುವ D ಅನ್ನು ರಚಿಸಿ. D(D) ಸುತ್ತಿದರೆ ಮಾತ್ರ ನಿಲ್ಲುತ್ತದೆ — ಅಸಾಧ್ಯ.",
  "t3.m0":"ಕೇಳಿ: ಕೇವಲ 0 ಗಳ ಇನ್‌ಪುಟ್‌ನಲ್ಲಿ ಯಂತ್ರ ಏನು ಮಾಡುತ್ತದೆ? 0 ಮತ್ತು 1 ಸಮ ಸಂಖ್ಯೆಯಲ್ಲಿವೆಯೇ ಎಂದು FS⁠M ಪರಿಶೀಲಿಸಬಲ್ಲದೇ?",
  "t3.m1":"ಕೇಳಿ: 6, 7, 8 ಅಥವಾ 9 ರಿಂದ ಆರಂಭವಾಗುವ 10 ಅಂಕೆಯ ಫೋನ್ ಸಂಖ್ಯೆಗೆ ನಿಯತ ಅಭಿವ್ಯಕ್ತಿ ಬರೆಯಿರಿ.",
  "t3.m2":"ಕೇಳಿ: ನಿಯತ ಅಭಿವ್ಯಕ್ತಿ ಅಂಕೆಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ, ಆದರೆ (()()) ಯಲ್ಲಿ ಆವರಣಗಳು ಸಮತೋಲನವೇ ಎಂದು ಏಕೆ ಪರಿಶೀಲಿಸದು?",
  "t3.m3":"ಕೇಳಿ: 1111 ನಂತಹ ಎಲ್ಲವೂ 1 ಆಗಿರುವ ಸಂಖ್ಯೆಗೆ ಯಂತ್ರಕ್ಕೆ ಎಷ್ಟು ಹಂತಗಳು? ಏಕೆ?",
  "t3.m4":"ಕೇಳಿ: ಪ್ರೋಗ್ರಾಂ ಚಲಾಯಿಸಿ ಅದು ನಿಲ್ಲುವುದನ್ನು ನೋಡಬಹುದು. ಅದರಿಂದ ನಿಲುಗಡೆ ಸಮಸ್ಯೆ ಏಕೆ ಬಗೆಹರಿಯದು?",
  "t4.modem":"ಮೋಡೆಮ್‌ಗಳು, ಜಾಲ ಕಾರ್ಡ್‌ಗಳು, ಸಂಚಾರ ದೀಪಗಳನ್ನು ಸೀಮಿತ ಸ್ಥಿತಿ ಯಂತ್ರಗಳಾಗಿ ನಿರ್ಮಿಸುತ್ತಾರೆ.","t4.pin":"ಜಾಲ ನಮೂನೆಗಳು ಪಿನ್ ಕೋಡ್, ಜಿಪ್ ಕೋಡ್, ಇಮೇಲ್ ವಿಳಾಸಗಳನ್ನು ನಿಯತ ಅಭಿವ್ಯಕ್ತಿಗಳಿಂದ ಪರಿಶೀಲಿಸುತ್ತವೆ.","t4.calc":"ಕಂಪೈಲರ್‌ಗಳು, ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗಳು BN⁠F ನಲ್ಲಿ ಬರೆದ ವ್ಯಾಕರಣದಿಂದ ಕೋಡ್ ಮತ್ತು ಸಂಖ್ಯೆಗಳನ್ನು ಓದುತ್ತವೆ.","t4.counter":"ಪ್ರತಿ ಆಧುನಿಕ ಕಂಪ್ಯೂಟರ್ ಸಾರ್ವತ್ರಿಕ ಯಂತ್ರವೇ: ಟ್ಯೂರಿಂಗ್ ಟೇಪ್‌ನಂತೆ ಪ್ರೋಗ್ರಾಂ ದತ್ತಾಂಶವಾಗಿ ಸಂಗ್ರಹವಾಗಿರುತ್ತದೆ.","t4.puzzle":"ಅನಂತ ಲೂಪ್ ಹುಡುಕುವ ಸಾಧನಗಳು ಭಾಗಶಃ ಉತ್ತರ ಮಾತ್ರ ಕೊಡಬಲ್ಲವು, ಏಕೆಂದರೆ ನಿಲುಗಡೆ ನಿರ್ಧರಿಸಲಾಗದ್ದು.",
  "t5":"ಶಕ್ತಿಯ ಕ್ರಮದಲ್ಲಿ ಯಂತ್ರಗಳು: FS⁠M (ನಿಯತ ಭಾಷೆಗಳು) < ಸ್ಟ್ಯಾಕ್ ಇರುವ ಯಂತ್ರಗಳು (ಸಂದರ್ಭ ಮುಕ್ತ ಭಾಷೆಗಳು) < ಟ್ಯೂರಿಂಗ್ ಯಂತ್ರಗಳು (ಗಣಿಸಬಹುದಾದ ಎಲ್ಲವೂ). ನಿಲುಗಡೆಯಂತಹ ಕೆಲವು ಸಮಸ್ಯೆಗಳನ್ನು ಯಾವ ಯಂತ್ರವೂ ಬಗೆಹರಿಸದು.",
  "q1.m0":"ಫಲಕದಲ್ಲಿ: ಸಮತೆ FS⁠M ಇನ್‌ಪುಟ್ {b} ಓದುತ್ತದೆ (ಇದು ದ್ವಿಮಾನದಲ್ಲಿ {n}). ಸ್ಥಿತಿಗಳು ಮತ್ತು ಔಟ್‌ಪುಟ್ ಟೇಪ್ ಬರೆಯಿರಿ. ಇನ್‌ಪುಟ್ ಸ್ವೀಕೃತವೇ?",
  "s1.m0a":"ಸ್ಥಿತಿಗಳು: {s}","s1.m0b":"ಔಟ್‌ಪುಟ್: {o}","a1.acc":"{q} ನಲ್ಲಿ ಅಂತ್ಯ: ಸ್ವೀಕೃತ ({k} ಒಂದುಗಳು, ಸಮ)","a1.rej":"{q} ನಲ್ಲಿ ಅಂತ್ಯ: ತಿರಸ್ಕೃತ ({k} ಒಂದುಗಳು, ಬೆಸ)",
  "q1.m1":"ಫಲಕದಲ್ಲಿ: {s} ನಿಯತ ಅಭಿವ್ಯಕ್ತಿ ^[1-9][0-9]❴5❵$ ಗೆ ಹೊಂದುತ್ತದೆಯೇ?","s1.m1a":"ಉದ್ದ: {d} ಅಂಕೆಗಳು (ನಿಖರವಾಗಿ 6 ಬೇಕು)","s1.m1b":"ಮೊದಲ ಅಕ್ಷರ: {f} (1–9 ಆಗಿರಬೇಕು)",
  "q1.m2":"ಫಲಕದಲ್ಲಿ: ⟨ಸಂಖ್ಯೆ⟩ ::= ⟨ಅಂಕೆ⟩ | ⟨ಅಂಕೆ⟩⟨ಸಂಖ್ಯೆ⟩ ಬಳಸಿ {s} ಉತ್ಪಾದಿಸಲು ಪ್ರತಿ ನಿಯಮ ಎಷ್ಟು ಬಾರಿ?","s1.m2a":"ಪ್ರತಿ ಅಂಕೆಗೆ ಒಂದು ⟨ಅಂಕೆ⟩ ನಿಯಮ: {d}","s1.m2b":"⟨ಸಂಖ್ಯೆ⟩ ಕೂಡ ಪ್ರತಿ ಅಂಕೆಗೆ ಒಮ್ಮೆ: {d} + {d} = {r}","a1.m2":"{d} + {d} = {r} ನಿಯಮ ಬಳಕೆಗಳು",
  "q1.m3":"ಫಲಕದಲ್ಲಿ: 1 ಕೂಡಿಸುವ ಟ್ಯೂರಿಂಗ್ ಯಂತ್ರ {b} ಯ ಎಡತುದಿಯ ಸಂಕೇತದಿಂದ ಆರಂಭಿಸುತ್ತದೆ. ನಿಂತಾಗ ಟೇಪ್‌ನಲ್ಲಿ ಏನಿದೆ, ಎಷ್ಟು ಹಂತಗಳು?","s1.m3a":"q₀ {l} ಸಂಕೇತಗಳನ್ನು ದಾಟಿ ಬಲಕ್ಕೆ ಖಾಲಿಯವರೆಗೆ ಹೋಗಿ ಎಡಕ್ಕೆ ತಿರುಗುತ್ತದೆ","s1.m3b":"q₁ ಪ್ರತಿ 1 ಅನ್ನು 0 ಮಾಡುತ್ತದೆ, 0 ಅಥವಾ ಖಾಲಿ ಸಿಗುವವರೆಗೆ; ನಂತರ 1 ಬರೆದು ನಿಲ್ಲುತ್ತದೆ","s1.m3c":"ಟೇಪ್: {o}, {t} ಹಂತಗಳು","a1.m3":"{t} ಹಂತಗಳ ನಂತರ {o}",
  "q1.m4":"ಫಲಕದಲ್ಲಿ: n = {n} ರಿಂದ 3n + 1 ಪ್ರೋಗ್ರಾಂ ಚಲಾಯಿಸಿ (ಸಮ: n ÷ 2, ಬೆಸ: 3n + 1, 1 ರಲ್ಲಿ ನಿಲ್ಲು). ನಿಲ್ಲುವವರೆಗೆ ಎಷ್ಟು ಹಂತಗಳು?","s1.m4":"{c} ಹಂತಗಳು; ಅತಿ ದೊಡ್ಡ ಮೌಲ್ಯ {x}","s1.m4z":"0 ಸಮ, 0 ÷ 2 = 0: ಮೌಲ್ಯ ಬದಲಾಗದು","a1.m4":"{c} ಹಂತಗಳ ನಂತರ ನಿಲ್ಲುತ್ತದೆ","a1.m4z":"ಎಂದಿಗೂ ನಿಲ್ಲದು",
  "q2":"ಸಮತೆ FS⁠M (ಆರಂಭ E; 1 ಬಂದರೆ E, O ಬದಲಾಗುತ್ತವೆ; 0 ಬಂದರೆ ಸ್ಥಿತಿ ಅದೇ) ಅನ್ನು ಇನ್‌ಪುಟ್ {w} ಮೇಲೆ ಚಲಾಯಿಸಿ. ಸ್ವೀಕೃತವೇ, ತಿರಸ್ಕೃತವೇ?","s2e":"E ನಲ್ಲಿ ಅಂತ್ಯ (1ಗಳ ಸಮ ಸಂಖ್ಯೆ)","s2o":"O ನಲ್ಲಿ ಅಂತ್ಯ (1ಗಳ ಬೆಸ ಸಂಖ್ಯೆ)",
  "q3":"[0-9]❴{k}❵ ಗೆ ಎಷ್ಟು ಪದಸರಣಿಗಳು ಹೊಂದುತ್ತವೆ? ಮುಂದೆ ಸೊನ್ನೆ ಇಲ್ಲದ [1-9][0-9]❴{k}−1❵ ಗೆ ಎಷ್ಟು?",
  "q4":"1 ಕೂಡಿಸುವ ಟ್ಯೂರಿಂಗ್ ಯಂತ್ರಕ್ಕೆ {b} ಕೊಡಲಾಗಿದೆ. ನಿಂತಾಗ ಟೇಪ್‌ನಲ್ಲಿ ಏನಿದೆ?","s4a":"ಬಲಕ್ಕೆ ಖಾಲಿಯವರೆಗೆ ಹೋಗಿ ಎಡಕ್ಕೆ ತಿರುಗು","s4b":"ಕೊನೆಯ 1ಗಳನ್ನು 0 ಆಗಿ, ಮೊದಲ 0 (ಅಥವಾ ಖಾಲಿ) ಅನ್ನು 1 ಆಗಿ ಬದಲಿಸು: {o}","s4c":"{t} ಹಂತಗಳು; ಪರಿಶೀಲನೆ: {v} + 1 = {w}",
  "q5":"⟨ಸಂಖ್ಯೆ⟩ ::= ⟨ಅಂಕೆ⟩ | ⟨ಅಂಕೆ⟩⟨ಸಂಖ್ಯೆ⟩ ಬಳಸಿ {s} ಮಾನ್ಯ ⟨ಸಂಖ್ಯೆ⟩ ಯೇ, ಅದರ ಉತ್ಪಾದನೆಗೆ ಎಷ್ಟು ನಿಯಮ ಬಳಕೆಗಳು?","s5a":"ಪ್ರತಿ ಅಕ್ಷರ ಒಂದು ⟨ಅಂಕೆ⟩: {d} ಅಂಕೆಗಳು","s5b":"{d} ⟨ಅಂಕೆ⟩ + {d} ⟨ಸಂಖ್ಯೆ⟩ = {r}","a5":"ಮಾನ್ಯ; {r} ನಿಯಮ ಬಳಕೆಗಳು (ಈ ವ್ಯಾಕರಣ ಮುಂದಿನ ಸೊನ್ನೆಗಳನ್ನು ಅನುಮತಿಸುತ್ತದೆ)"
 }
},
kw:{
  en:{law:["finite state machine","state machine","fsm","regular expression","regex","bnf","syntax diagram","turing machine","halting problem","theory of computation","context-free"],
    ex:{modem:["parity","modem","with output","mealy"],pin:["pin code","zip code","postal code","6-digit"],calc:["calculator","bnf and syntax","grammar"],counter:["adds 1","add 1","binary number","tape"],puzzle:["3n + 1","3n+1","collatz","does it stop","does the"]},
    param:{n:["input"]}},
  es:{law:["máquina de estados","autómata finito","expresión regular","bnf","diagrama de sintaxis","máquina de turing","problema de la parada","teoría de la computación"],
    ex:{modem:["paridad","módem"],pin:["código postal","6 cifras"],calc:["calculadora","gramática"],counter:["suma 1","sumar 1","binario","cinta"],puzzle:["3n + 1","acertijo","se detiene"]},
    param:{n:["entrada"]}},
  hi:{law:["परिमित अवस्था","अवस्था मशीन","नियमित व्यंजक","ट्यूरिंग मशीन","रुकने की समस्या","हॉल्टिंग","संगणना का सिद्धांत","वाक्य-रचना आरेख"],
    ex:{modem:["समता","मॉडेम"],pin:["पिन कोड","ज़िप कोड"],calc:["कैलकुलेटर","व्याकरण"],counter:["1 जोड़","टेप"],puzzle:["3n + 1","पहेली","रुकता"]},
    param:{n:["इनपुट"]}},
  te:{law:["పరిమిత స్థితి","స్థితి యంత్రం","క్రమ సమాసం","ట్యూరింగ్ యంత్రం","ఆగే సమస్య","గణన సిద్ధాంతం","వాక్య నిర్మాణ చిత్రం"],
    ex:{modem:["సమత","మోడెమ్"],pin:["పిన్ కోడ్","జిప్ కోడ్"],calc:["కాలిక్యులేటర్","వ్యాకరణం"],counter:["1 కలుపు","టేప్"],puzzle:["3n + 1","పజిల్","ఆగుతుందా"]},
    param:{n:["ఇన్‌పుట్"]}},
  ta:{law:["முடிவுறு நிலை","நிலை இயந்திர","ஒழுங்குக் கோவை","டூரிங் இயந்திர","நிறுத்தல் சிக்கல்","கணிப்புக் கோட்பாடு","தொடரியல் வரைபடம்"],
    ex:{modem:["சமநிலை","மோடம்"],pin:["அஞ்சல் குறியீடு","ஜிப் குறியீடு"],calc:["கணிப்பான்","இலக்கணம்"],counter:["1 கூட்டு","நாடா"],puzzle:["3n + 1","புதிர்","நிற்குமா"]},
    param:{n:["உள்ளீடு"]}},
  kn:{law:["ಸೀಮಿತ ಸ್ಥಿತಿ","ಸ್ಥಿತಿ ಯಂತ್ರ","ನಿಯತ ಅಭಿವ್ಯಕ್ತಿ","ಟ್ಯೂರಿಂಗ್ ಯಂತ್ರ","ನಿಲುಗಡೆ ಸಮಸ್ಯೆ","ಗಣನಾ ಸಿದ್ಧಾಂತ","ವಾಕ್ಯರಚನಾ ಚಿತ್ರ"],
    ex:{modem:["ಸಮತೆ","ಮೋಡೆಮ್"],pin:["ಪಿನ್ ಕೋಡ್","ಜಿಪ್ ಕೋಡ್"],calc:["ಕ್ಯಾಲ್ಕುಲೇಟರ್","ವ್ಯಾಕರಣ"],counter:["1 ಕೂಡಿಸು","ಟೇಪ್"],puzzle:["3n + 1","ಒಗಟು","ನಿಲ್ಲುತ್ತದೆಯೇ"]},
    param:{n:["ಇನ್‌ಪುಟ್"]}}
}
});
})(window.TB);
