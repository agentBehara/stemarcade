// Web Development (HTML structure and wireframes, CSS selectors, JavaScript events, forms and server-side processing, accessibility) — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. Code on the canvas is plain text, never run.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,rr,sky,readout,pick}=TB;
const ID='webdev', tx0=TB.tr(ID);
const LG=()=>(window.TEACH&&window.TEACH.lang)||'en', NL=()=>/^(hi|te|ta|kn)$/.test(LG());
// code stays code: a word joiner (U+2060) sits inside Latin code words in every language but English, so they are not read as untranslated text
const WJ=w=>w.replace(/([A-Za-z]{2})(?=[A-Za-z])/g,'$1⁠');
const JA=s=>String(s).replace(/[A-Za-z]{3,}/g,WJ), JN=s=>NL()?JA(s):String(s);
const J=(s,all)=>all?(LG()==='en'?String(s):JA(s)):(NL()?String(s).replace(/\b[A-Z]{3,}\b/g,WJ):String(s));
const tx=(k,v)=>J(tx0(k,v));
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(J(s,1),x,y,mw); };
const label=(c,s,...a)=>TB.label(c,J(s,1),...a);
const MODES=['</> 🌳','🎨 # . ▭','⚡ 🖱️ → ƒ','📝 ⇄ 🖥️','♿ ◐ 4.5 : 1'], md=v=>Math.max(0,MODES.indexOf(v));
const SEL=[['p',[0,0,1],7],['.price',[0,1,0],3],['#total',[1,0,0],1],['.card p',[0,1,1],6],['.card .price',[0,2,0],3]];
const lin=c=>c<=0.03928?c/12.92:Math.pow((c+0.055)/1.055,2.4), ratio=v=>1.05/(lin(v/255)+0.05);
const hex=v=>{ const h=Math.round(v).toString(16).padStart(2,'0').toUpperCase(); return '#'+h+h+h; };
const CODE=(m,r)=>[
 ['<!DOCTYPE html>','<html lang="en">','<head><title>…</title></head>','<body>','  <header><h1>…</h1></header>','  <nav>…</nav>','  <main><ul>'+(r.n>1?' <li>…</li> × '+r.n:' <li>…</li>')+' </ul></main>','  <footer>…</footer>','</body></html>'],
 ['p ❴ color: navy; ❵','.price ❴ color: green; ❵','#total ❴ font-weight: bold; ❵','.card p ❴ margin: 4px; ❵','.card .price ❴ font-size: '+r.fs+'px; ❵','/* ▶ '+SEL[r.s][0]+' */'],
 ['let score = 0;','const btn = document.querySelector("#hit");','btn.addEventListener("click", () => ❴','  score += '+r.v+';','  out.textContent = score;','❵);','document.addEventListener("keydown", reset);'],
 ['<form action="book.php" method="post">','  <input name="age" type="number"','         min="1" max="120" required>','  <button>…</button></form>','// book.php  🖥️','$age = (int) $_POST["age"];','if ($age < 1 || $age > 120) ❴ echo "…"; ❵','else ❴ /* INSERT INTO Booking */ ❵'],
 ['<img src="map.png" alt="…">','<label for="nm">…</label>','<input id="nm" name="nm">','p ❴ color: '+hex(r.v)+'; background: #FFFFFF; ❵','p ❴ font-size: '+r.size+'px; ❵','<button>…</button> ✔   <div onclick> ✘',':focus ❴ outline: 3px solid; ❵']][m];
TB.topic({
id:ID, subj:'math', ord:152, short:'</> · # . ▭ · 🖱️ → ƒ · 📝 → 🖥️ · ♿',
hint:[],
route:[{re:'web development|web design|web page structure|html|\\bcss\\b|css selector|javascript event|event listener|onclick|wireframe|web form|form validation|server[- ]side|\\bphp\\b|web accessibility|contrast ratio|alt text|usability|desarrollo web|dise[nñ]o web|selector css|formulario web|accesibilidad web|वेब विकास|वेब डिज़ाइन|वेब पेज की संरचना|వెబ్ అభివృద్ధి|వెబ్ రూపకల్పన|வலை உருவாக்க|வலை வடிவமைப்பு|ವೆಬ್ ಅಭಿವೃದ್ಧಿ|ವೆಬ್ ವಿನ್ಯಾಸ',s:20}],
formula:'HTML = structure · CSS = style (specificity a, b, c) · JS = behaviour (events) · form → POST → server → database · contrast ≥ 4.5 : 1',
params:{ m:{l:'p.m',choice:MODES}, n:{l:'p.n',u:'',min:1,max:12,step:1}, v:{l:'p.v',u:'',min:0,max:255,step:1} },
examples:[
  {id:'club',set:{m:MODES[0],n:4,v:100}},
  {id:'shop',set:{m:MODES[1],n:5,v:20}},
  {id:'game',set:{m:MODES[2],n:6,v:10}},
  {id:'clinic',set:{m:MODES[3],n:3,v:45}},
  {id:'access',set:{m:MODES[4],n:4,v:120}}
],
calc(p){ const m=md(p.m), n=Math.round(clamp(+p.n||1,1,12)), v=Math.round(clamp(+p.v||0,0,255));
  const s=(n-1)%5, fs=clamp(v,8,64), ok=v>=1&&v<=120, size=8+2*n, cr=ratio(v), large=size>=24, aa=cr>=(large?3:4.5), aaa=cr>=(large?4.5:7);
  return {m,n,v,s,sel:SEL[s],fs,ok,size,cr,large,aa,aaa,els:10+n,score:n*v}; },
vals(p,r,ex){ return this.vals0(p,r,ex).map(([a,b])=>[JN(a),JN(b)]); },
vals0(p,r,ex){ const m=r.m;
  if(m===0) return [[tx('v.items'),fmt(r.n)],[tx('v.els'),fmt(r.els)],[tx('v.depth'),'5']];
  if(m===1) return [[tx('v.sel'),J(r.sel[0],1)],[tx('v.spec'),'('+r.sel[1].join(', ')+')'],[tx('v.match'),fmt(r.sel[2])],[tx('v.fs'),r.fs+' px']];
  if(m===2) return [[tx('v.clicks'),fmt(r.n)],[tx('v.pts'),fmt(r.v)],[tx('v.score'),fmt(r.score)]];
  if(m===3) return [[tx('v.age'),fmt(r.v)],[tx('v.client'),r.ok?'✔':'✘'],[tx('v.server'),r.ok?tx('c.saved'):tx('c.notsent')]];
  return [[tx('v.colour'),J(hex(r.v),1)],[tx('v.ratio'),fmt(r.cr,2)+' : 1'],[tx('v.size'),r.size+' px'+(r.large?' ('+tx('c.large')+')':'')],[J('AA / AAA',1),(r.aa?'✔':'✘')+' / '+(r.aaa?'✔':'✘')]]; },
simple(p,r,ex){ const out=[], m=r.m, f=fmt;
  if(m===0){
    out.push(`A school club web page lists ${f(r.n)} item${r.n===1?'':'s'}. Its building blocks are written in <b>HTML</b> (the language of web page structure).`);
    out.push('A page is like a house plan: a <b>header</b> on top, a <b>nav</b> (menu), the <b>main</b> part, and a <b>footer</b> at the bottom. Designers first sketch this as a wireframe (a box drawing).');
    out.push(`Each block is an <b>element</b>. Here: 10 fixed elements + ${f(r.n)} list item${r.n===1?'':'s'} = <b>${f(r.els)}</b> elements, nested like branches of a tree.`);
    out.push('Try it: add list items and watch the tree on the board grow new branches.'); }
  else if(m===1){ const s=r.sel;
    out.push(`A shop page is styled with <b>CSS</b> (rules for colour, size and spacing). The rule shown picks elements with the selector "${s[0]}" (a selector says which parts to style).`);
    out.push('Selectors pick by tag name (like p for paragraph), by class (a dot, like .price) or by id (a hash, like #total). When two rules clash, the <b>more specific</b> one wins: id beats class, class beats tag.');
    out.push(`"${s[0]}" scores (${s[1].join(', ')}): ${s[1][0]} id, ${s[1][1]} class, ${s[1][2]} tag. It matches <b>${s[2]}</b> element${s[2]===1?'':'s'} on the page.`);
    out.push(`The price text is set to ${r.fs} px (pixels: screen dots) tall.`);
    out.push('Try it: change the rule number and watch which boxes on the page light up.'); }
  else if(m===2){
    out.push(`A game button adds ${f(r.v)} point${r.v===1?'':'s'} every time it is clicked. The player clicks ${f(r.n)} time${r.n===1?'':'s'}.`);
    out.push('<b>JavaScript</b> makes a page react. It <b>listens</b> for an <b>event</b> (a click, a key press) and runs a small set of steps each time it happens.');
    out.push(`Each click adds ${f(r.v)}: ${f(r.n)} × ${f(r.v)} = <b>${f(r.score)}</b> points.`+(r.v===0?' With 0 points per click the score never moves.':''));
    out.push('Try it: change the clicks slider and watch the event log fill up, one line per click.'); }
  else if(m===3){
    out.push(`A clinic booking form asks for an age. Someone types ${f(r.v)}.`);
    out.push('A <b>form</b> sends what you type to a <b>server</b> (the computer that runs the website), which stores it in a database. The browser checks it first, and the server <b>checks again</b>, because a browser check can be skipped.');
    out.push(r.ok?`${f(r.v)} is between 1 and 120, so it <b>passes</b> both checks and the booking is stored.`:`${f(r.v)} is not between 1 and 120, so it is <b>impossible</b> as an age: the form stops it and nothing is sent.`);
    out.push('Try it: set the age to 0 or above 120 and watch the form refuse it.'); }
  else {
    out.push(`Grey text (colour ${hex(r.v)}) on a white page, ${r.size} px tall. Can everyone read it?`);
    out.push('<b>Accessible</b> pages work for everyone, including people who see less well. Text needs enough <b>contrast</b>: how much brighter the background is than the text.');
    out.push(`Contrast here is ${fmt(r.cr,2)} : 1. Normal text needs at least 4.5 : 1; large text (24 px or more) needs 3 : 1. This text is ${r.large?'large':'normal size'}, so it <b>${r.aa?'passes':'fails'}</b>.`);
    out.push('Also: give pictures alt text (a description), label every input, and use real buttons so keyboards work.');
    out.push('Try it: make the grey darker (lower value) and watch the contrast ratio rise until it passes.'); }
  return out; },
talk(p,r,ex){ const m=r.m, o={n:fmt(r.n),e:fmt(r.els),s:J(r.sel[0],1),a:r.sel[1].join(', '),k:fmt(r.sel[2]),v:fmt(r.v),sc:fmt(r.score),c:fmt(r.cr,2),z:fmt(r.size),f:fmt(r.fs)};
  const t1=m===3?tx(r.ok?'t1.m3':'t1.m3x',o):m===4?tx(r.aa?'t1.m4':'t1.m4x',o):tx('t1.m'+m,o);
  return [t1,tx('t2.m'+m),tx('t3.m'+m),tx('t4.'+ex.id),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  const m=r.m, done=t>=999, ink=THEME.ink;
  sky(c,W,H); label(c,tx('ex.'+ex.id),300,24,THEME.gold,17);
  const box=(x,y,w,h,s,on,col)=>{ c.fillStyle=on?'rgba(255,201,77,0.28)':THEME.panel; rr(c,x,y,w,h,7); c.fill(); c.strokeStyle=on?THEME.gold:(col||THEME.muted); c.lineWidth=on?3:1.5; rr(c,x,y,w,h,7); c.stroke(); if(s) txt(c,s,x+w/2,y+Math.min(h/2,16),ink,12,'center',w-6); };
  if(m===0){ txt(c,tx('c.wire'),20,56,THEME.muted,12,'left',260); const on=done?-1:Math.floor(t*0.9)%4;
    box(20,66,250,44,'header',on===0); box(20,116,250,30,'nav',on===1); box(20,152,250,240,'main',on===2); box(20,398,250,40,'footer',on===3);
    const show=Math.min(r.n,8); for(let i=0;i<show;i++){ c.fillStyle=THEME.vel; c.fillRect(36,184+i*24,8,8); c.fillStyle=THEME.muted; c.fillRect(52,184+i*24,150-(i*13)%60,8); }
    if(r.n>8) txt(c,'+ '+(r.n-8),145,184+8*24+4,THEME.muted,12);
    // DOM tree
    txt(c,tx('c.dom'),300,56,THEME.muted,12,'left',280);
    const N=(x,y,s,hl)=>{ c.fillStyle=hl?THEME.gold:THEME.vel; rr(c,x-27,y-12,54,24,6); c.fill(); txt(c,s,x,y,'#1e2240',11,'center',50); };
    const L=(x1,y1,x2,y2)=>{ c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(x1,y1+12); c.lineTo(x2,y2-12); c.stroke(); };
    L(440,90,335,150); L(440,90,505,150); L(335,150,335,210); [395,455,515,572].forEach(x=>L(505,150,x,210)); L(395,210,395,270); L(515,210,515,270);
    N(440,90,'html'); N(335,150,'head'); N(505,150,'body'); N(335,210,'title'); N(395,210,'header',on===0); N(455,210,'nav',on===1); N(515,210,'main',on===2); N(572,210,'footer',on===3);
    N(395,270,'h1',on===0); N(515,270,'ul',on===2);
    const li=Math.min(r.n,6); for(let i=0;i<li;i++){ const x=li===1?515:335+i*(240/(li-1)); L(515,270,x,330); N(x,330,'li',on===2); }
    label(c,tx('c.els',{e:fmt(r.els),n:fmt(r.n)}),440,400,THEME.gold,15); label(c,tx('c.sem'),300,480,THEME.muted,13);
  } else if(m===1){ const sel=r.s, hit=(k,i)=>[[0,1,2,3,4,5,6],[1,3,5],[6],[0,1,2,3,4,5],[1,3,5]][sel].includes(k*2+i), on=done||Math.floor(t*1.5)%2===0;
    for(let k=0;k<3;k++){ const x=24+k*186; box(x,70,172,130,null,false,THEME.vel); txt(c,'div.card',x+86,84,THEME.muted,11,'center',160);
      ['p','p.price'].forEach((s,i)=>{ const h=on&&hit(k,i), y=112+i*48; c.fillStyle=h?'rgba(255,201,77,0.35)':'transparent'; c.fillRect(x+8,y-16,156,32); txt(c,i?tx('c.price',{p:fmt(40+15*k)}):tx('c.item'+k),x+86,y,i?THEME.good:ink,i&&(sel===4)?Math.min(26,Math.max(10,r.fs)):14,'center',150); txt(c,s,x+160,y+12,THEME.muted,9,'right',60); }); }
    const ht=on&&[0,2].includes(sel); c.fillStyle=ht?'rgba(255,201,77,0.35)':THEME.panel; rr(c,24,214,544,36,8); c.fill(); txt(c,tx('c.total',{t:'135'}),296,232,ink,15,'center',520); txt(c,'p#total',560,244,THEME.muted,9,'right',80);
    SEL.forEach(([s,sp],i)=>{ const y=290+i*34; box(24,y-14,300,28,null,i===sel); txt(c,s,36,y,i===sel?THEME.gold:ink,14,'left',160); txt(c,'('+sp.join(', ')+')',314,y,THEME.vel,13,'right',120); });
    label(c,tx('c.matches',{k:fmt(r.sel[2])}),460,320,THEME.gold,15); label(c,tx('c.wins'),460,380,THEME.good,13); label(c,tx('c.abc'),460,440,THEME.muted,12);
  } else if(m===2){ const k=done?r.n:Math.min(r.n,Math.floor(t*1.5)%(r.n+3)), press=!done&&(t*1.5)%1<0.3&&k<r.n;
    c.fillStyle=press?THEME.gold:THEME.good; rr(c,70,110,200,90,18); c.fill(); txt(c,'+'+r.v,170,155,'#1e2240',30); txt(c,'🖱️',250+(press?-6:0),205+(press?-6:0),ink,30);
    txt(c,tx('c.score'),170,250,THEME.muted,14,'center',220); txt(c,fmt(k*r.v),170,300,THEME.gold,46,'center',220);
    txt(c,tx('c.log'),330,70,THEME.muted,12,'left',260);
    for(let i=0;i<Math.min(k,10);i++) txt(c,'click #'+(i+1)+' → score = '+((i+1)*r.v),330,96+i*28,ink,13,'left',260);
    if(r.n>10&&k>10) txt(c,'…',330,96+10*28,THEME.muted,13,'left');
    label(c,tx('c.listen'),300,430,THEME.good,13); label(c,tx('c.other'),300,480,THEME.muted,12);
  } else if(m===3){ const st=done?5:Math.floor(t*1.2)%7;
    box(20,64,200,206,null,st===0,THEME.vel); txt(c,'📝 '+tx('c.form'),120,88,ink,14,'center',190);
    [[tx('c.name'),tx('c.nmv')],[tx('c.age'),String(r.v)],[tx('c.mail'),'…@…']].forEach(([a,b],i)=>{ txt(c,a,32,124+i*46,THEME.muted,11,'left',180); c.fillStyle=i===1&&!r.ok?'rgba(255,95,168,0.3)':THEME.sky; c.fillRect(32,134+i*46,176,22); txt(c,b,38,145+i*46,ink,12,'left',165); });
    c.fillStyle=THEME.vel; rr(c,70,252,100,22,6); c.fill(); txt(c,tx('c.send'),120,263,'#1e2240',12,'center',96);
    const pts=[[120,330,'🧭 '+tx('c.browser')],[300,330,'📦 POST'],[480,330,'🖥️ PHP'],[480,430,'🗄️ '+tx('c.db')],[300,430,'📄 '+tx('c.reply')]];
    const reach=r.ok?st:Math.min(st,1);
    pts.forEach(([x,y,s],i)=>{ const on=i<=reach-1; box(x-75,y-20,150,40,s,on); if(i<pts.length-1){ const [x2,y2]=pts[i+1]; c.strokeStyle=on?THEME.gold:THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(x+(x2>x?75:x2<x?-75:0),y+(y2>y?20:0)); c.lineTo(x2+(x2>x?-75:x2<x?75:0),y2-(y2>y?20:0)); c.stroke(); } });
    label(c,r.ok?tx('c.okmsg',{v:fmt(r.v)}):tx('c.badmsg',{v:fmt(r.v)}),300,500,r.ok?THEME.good:THEME.force,14);
    label(c,tx('c.twice'),410,200,THEME.muted,12);
  } else { const g=r.v; c.fillStyle='#ffffff'; rr(c,20,64,560,150,12); c.fill(); c.fillStyle=`rgb(${g},${g},${g})`; c.font='800 '+r.size+'px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(tx('c.sample'),36,139,530);
    label(c,tx('c.ratio',{c:fmt(r.cr,2)}),160,250,r.aa?THEME.good:THEME.force,16);
    label(c,'AA '+(r.aa?'✔':'✘')+' · AAA '+(r.aaa?'✔':'✘')+' · '+tx(r.large?'c.need3':'c.need45'),400,250,THEME.gold,14);
    const ck=[['🖼️',tx('c.alt')],['🏷️',tx('c.lab')],['⌨️',tx('c.kbd')],['🎨',tx('c.col')]], on=done?-1:Math.floor(t*0.8)%4;
    ck.forEach(([e,s],i)=>{ box(20,290+i*52,560,42,null,i===on); txt(c,e+'  '+s,36,311+i*52,ink,13,'left',530); }); }
  c.fillStyle=THEME.panel; rr(c,612,56,336,300,12); c.fill(); txt(c,tx('c.code'),626,74,THEME.muted,13,'left',300);
  const L=CODE(m,r), hl=done?L.length-1:Math.floor(t*0.8)%L.length, lh=Math.min(36,270/L.length);
  L.forEach((s,i)=>{ if(i===hl){ c.fillStyle='rgba(255,201,77,0.22)'; c.fillRect(616,88+i*lh,328,lh-2); } txt(c,s,622,88+i*lh+lh/2-1,i===hl?THEME.gold:ink,12,'left',320); });
  readout(c,this.vals0(p,r,ex).map(a=>J(a[0]+': '+a[1],1)),612,372); },
problems(p,r,ex){ const m=r.m, n=fmt(r.n), v=fmt(r.v); let cur;
  if(m===0) cur={from:true,q:tx('q1.m0',{n}),steps:[tx('s1.m0a'),tx('s1.m0b',{n,e:fmt(r.els)})],ans:fmt(r.els)};
  else if(m===1) cur={from:true,q:tx('q1.m1',{s:J(r.sel[0],1)}),steps:[tx('s1.m1a',{a:r.sel[1].join(', ')}),tx('s1.m1b',{k:fmt(r.sel[2])})],ans:'('+r.sel[1].join(', ')+'); '+r.sel[2]};
  else if(m===2) cur={from:true,q:tx('q1.m2',{n,v}),steps:[tx('s1.m2a'),`${n} × ${v} = ${fmt(r.score)}`],ans:fmt(r.score)};
  else if(m===3) cur={from:true,q:tx('q1.m3',{v}),steps:[tx('s1.m3a',{v}),tx(r.ok?'s1.m3b':'s1.m3c')],ans:r.ok?tx('c.saved'):tx('c.notsent')};
  else cur={from:true,q:tx('q1.m4',{h:J(hex(r.v),1),z:fmt(r.size)}),steps:[tx('s1.m4a',{c:fmt(r.cr,2)}),tx(r.large?'s1.m4l':'s1.m4n')],ans:fmt(r.cr,2)+' : 1 · '+(r.aa?'✔':'✘')};
  const A=pick([['#menu a',[1,0,1],'.nav .link',[0,2,0]],['ul li a',[0,0,3],'.item',[0,1,0]],['#logo',[1,0,0],'header .logo img',[0,1,2]],['.btn.big',[0,2,0],'div .btn',[0,1,1]]]);
  const w=(x,y)=>{ for(let i=0;i<3;i++){ if(x[i]!==y[i]) return x[i]>y[i]; } return false; }, win=w(A[1],A[3])?A[0]:A[2];
  const q2={q:tx('q2',{a:J(A[0],1),b:J(A[2],1)}),steps:[J(A[0],1)+' → ('+A[1].join(', ')+')',J(A[2],1)+' → ('+A[3].join(', ')+')',tx('s2')],ans:J(win,1)};
  const k3=pick([5,10,25]), c3=pick([4,7,12]), r3=pick([2,3]);
  const q3={q:tx('q3',{k:k3,c:c3,r:r3}),steps:[`${c3} × ${k3} = ${c3*k3}`,tx('s3',{r:r3,c:c3,x:(c3-r3)*k3})],ans:fmt((c3-r3)*k3)};
  const g4=pick([0,85,118,150]), c4=ratio(g4);
  const q4={q:tx('q4',{h:J(hex(g4),1)}),steps:[tx('s4a',{c:fmt(c4,2)}),tx(c4>=4.5?'s4y':'s4n')],ans:fmt(c4,2)+' : 1'};
  const ag=[pick([0,15,34]),pick([67,120,121]),pick([-3,150,88])], okA=ag.filter(x=>x>=1&&x<=120);
  const q5={q:tx('q5',{l:ag.join(', ')}),steps:[tx('s5a'),ag.map(x=>x+(x>=1&&x<=120?' ✔':' ✘')).join(', '),tx('s5b')],ans:okA.join(', ')||'—'};
  return [cur,q2,q3,q4,q5].map(o=>Object.assign(o,{q:JN(o.q),steps:o.steps.map(x=>JN(x)),ans:JN(o.ans)})); },
parse(q,nums,setP,x){ const bare=nums.filter(n=>!n.kind); if(!bare.length) return;
  const a=bare.find(n=>n.v>=1&&n.v<=12&&Number.isInteger(n.v)); if(a){ setP('n',a.v); a.kind='used'; }
  const b=bare.find(n=>n.kind!=='used'&&n.v>=0&&n.v<=255); if(b){ setP('v',b.v); b.kind='used'; } },
tests:[
  ["en","web page structure: html for a school club page with a list of 4 activities and a wireframe","club",{"m":MODES[0],"n":4}],
  ["en","css selector specificity on a shop page: rule 5, font size 20","shop",{"m":MODES[1],"n":5,"v":20}],
  ["en","javascript event listener: game button clicked 6 times, 10 points per click","game",{"m":MODES[2],"n":6,"v":10}],
  ["en","web form validation and server-side php for a clinic booking, 3 fields, age 45","clinic",{"m":MODES[3],"n":3,"v":45}],
  ["en","web accessibility: contrast ratio of grey text 120 at size step 4","access",{"m":MODES[4],"n":4,"v":120}],
  ["es","desarrollo web: formulario de una clínica, 2 campos, edad 130","clinic",{"m":MODES[3],"n":2,"v":130}],
  ["es","desarrollo web: botón de un juego pulsado 8 veces, 5 puntos","game",{"m":MODES[2],"n":8,"v":5}],
  ["hi","वेब विकास: स्कूल क्लब पेज की संरचना, 6 गतिविधियाँ","club",{"m":MODES[0],"n":6}],
  ["hi","वेब विकास: सुगम्यता, पाठ का कंट्रास्ट","access",{"m":MODES[4]}],
  ["te","వెబ్ అభివృద్ధి: దుకాణ పేజీ శైలి నియమం 3","shop",{"m":MODES[1],"n":3}],
  ["te","వెబ్ అభివృద్ధి: ఆట బటన్ 5 సార్లు నొక్కారు","game",{"m":MODES[2],"n":5}],
  ["ta","வலை உருவாக்கம்: மருத்துவமனை முன்பதிவுப் படிவம்","clinic",{"m":MODES[3]}],
  ["ta","வலை உருவாக்கம்: அணுகல்தன்மை, எழுத்து வேறுபாடு","access",{"m":MODES[4]}],
  ["kn","ವೆಬ್ ಅಭಿವೃದ್ಧಿ: ಶಾಲಾ ಕ್ಲಬ್ ಪುಟದ ರಚನೆ, 3 ಚಟುವಟಿಕೆಗಳು","club",{"m":MODES[0],"n":3}],
  ["kn","ವೆಬ್ ಅಭಿವೃದ್ಧಿ: ಅಂಗಡಿ ಪುಟದ ಶೈಲಿ ನಿಯಮ","shop",{"m":MODES[1]}]
],
i18n:{
 en:{
  "name":"Web Development: HTML, CSS, JavaScript Events, Forms and Accessibility",
  "fsub":"HTML gives structure, CSS gives style, JavaScript reacts to events, forms send data to a server, and good pages work for everyone",
  "idea":"A web page is built in layers. HTML elements give the structure (header, nav, main, footer), which designers first sketch as a wireframe. CSS rules pick elements with selectors (element, .class, #id) and style them; when rules clash, the more specific selector wins. JavaScript adds behaviour by listening for events such as clicks and key presses. A form sends data to a server, where a server-side script (for example PHP) checks it again and stores it in a database. Accessibility means everyone can use the page: text alternatives, labels, keyboard use and enough colour contrast.",
  "p.m":"idea shown","p.n":"items / rule / clicks / fields / size step","p.v":"value (font px, points, age, grey level)",
  "ex.club":"🏫 HTML structure: school club page","ex.shop":"🛒 CSS selectors: shop page","ex.game":"🎮 JavaScript events: game button","ex.clinic":"🏥 Form and server: clinic booking","ex.access":"♿ Accessibility: readable text",
  "v.items":"list items","v.els":"HTML elements","v.depth":"tree depth","v.sel":"selector","v.spec":"specificity (id, class, element)","v.match":"elements matched","v.fs":"font size","v.clicks":"clicks","v.pts":"points per click","v.score":"score","v.age":"age typed","v.client":"browser check","v.server":"server","v.colour":"text colour","v.ratio":"contrast ratio","v.size":"text size",
  "c.wire":"wireframe","c.dom":"DOM tree","c.els":"{e} elements (with {n} list items)","c.sem":"use meaningful tags: header, nav, main, footer",
  "c.item0":"Pencils","c.item1":"Notebook","c.item2":"Ruler","c.price":"price {p}","c.total":"total: {t}","c.matches":"{k} elements match","c.wins":"clash: the higher (a, b, c) wins","c.abc":"a = id · b = class · c = element",
  "c.score":"score","c.log":"event log","c.listen":"the listener runs each time the event happens","c.other":"other events: keydown, mouseover, input, submit",
  "c.form":"booking form","c.name":"name","c.nmv":"Asha","c.age":"age","c.mail":"email","c.send":"send","c.browser":"browser","c.db":"database","c.reply":"reply page",
  "c.okmsg":"age {v} passes both checks → booking stored","c.badmsg":"age {v} fails the 1–120 check → not sent","c.twice":"the server checks again: never trust the browser","c.saved":"checked and stored","c.notsent":"stopped in the browser",
  "c.sample":"Clinic opens at 9","c.ratio":"contrast {c} : 1","c.need3":"large text needs 3 : 1","c.need45":"normal text needs 4.5 : 1","c.large":"large",
  "c.alt":"images have alt text for screen readers","c.lab":"every input has a label","c.kbd":"everything works with the keyboard (Tab, Enter)","c.col":"colour is never the only clue",
  "c.code":"code (shown, not run)",
  "t1.m0":"The page has {e} HTML elements, including {n} list items, nested five levels deep. The wireframe shows the same regions as boxes.",
  "t1.m1":"The selector {s} has specificity ({a}) and matches {k} elements. The font size rule sets {f} px.",
  "t1.m2":"Each click runs the listener, which adds {v} points: after {n} clicks the score is {sc}.",
  "t1.m3":"Age {v} passes the browser's check (1–120); the form is posted, the server script checks it again and stores the booking.","t1.m3x":"Age {v} fails the 1–120 check, so the browser stops the form before it is sent.",
  "t1.m4":"Grey text at contrast {c} : 1 and size {z} px passes the AA guideline.","t1.m4x":"Grey text at contrast {c} : 1 and size {z} px fails the AA guideline: many readers will struggle.",
  "t2.m0":"HTML elements nest inside each other and form the DOM tree. Semantic tags (header, nav, main, footer) tell browsers and screen readers what each part is.",
  "t2.m1":"A CSS rule = selector + declarations. Specificity is compared as (ids, classes, elements): an id beats any number of classes; if equal, the later rule wins.",
  "t2.m2":"JavaScript is event-driven: addEventListener connects an event (click, keydown, input) to a function that runs every time it happens.",
  "t2.m3":"A form sends name–value pairs with GET (in the URL) or POST (in the request body). Browser checks help the user, but the server-side script must check again before using the data.",
  "t2.m4":"Contrast ratio = (L₁ + 0.05) ÷ (L₂ + 0.05) from the two colours' luminance. Normal text needs at least 4.5 : 1, large text 3 : 1.",
  "t3.m0":"Ask: why draw a wireframe before writing any HTML? What would a user expect to find in the nav?",
  "t3.m1":"Ask: .price and #total both set a colour on the same element. Which wins, and why?",
  "t3.m2":"Ask: what happens if the listener is added twice? How could a key press reset the score?",
  "t3.m3":"Ask: a user turns off JavaScript checks and sends age 500. What must the server do?",
  "t3.m4":"Ask: how does a blind user find out what an image shows? How does someone who cannot use a mouse submit a form?",
  "t4.club":"Clubs and schools plan pages with wireframes and usability tests before building them.","t4.shop":"Shop sites style thousands of products with a few class selectors.","t4.game":"Browser games and quizzes react to clicks and key presses through event listeners.","t4.clinic":"Booking forms for clinics, trains and exams check data in the browser and again on the server.","t4.access":"Many countries require public websites to meet accessibility guidelines.",
  "t5":"Usability: pages should be easy to learn, consistent and quick to use. Test with real users and with the keyboard only.",
  "q1.m0":"On the board: a page has html, head, title, body, header, h1, nav, main, ul, footer and {n} list items. How many elements is that?","s1.m0a":"fixed elements: 10","s1.m0b":"10 + {n} list items = {e}",
  "q1.m1":"On the board: the selector {s}. Find its specificity (ids, classes, elements) and how many of the page's elements it matches.","s1.m1a":"count ids, classes, element names: ({a})","s1.m1b":"matched elements: {k}",
  "q1.m2":"On the board: a click listener adds {v} points each time. The button is clicked {n} times. What is the score?","s1.m2a":"the listener runs once per click",
  "q1.m3":"On the board: a booking form has min 1 and max 120 for age, and the server script checks the same range. A user types {v}. What happens?","s1.m3a":"is 1 ≤ {v} ≤ 120?","s1.m3b":"yes: posted, checked again on the server, stored","s1.m3c":"no: the browser refuses to send it; the server would also refuse it",
  "q1.m4":"On the board: text colour {h} on white at {z} px. Find the contrast ratio and say if it meets AA.","s1.m4a":"ratio = 1.05 ÷ (L + 0.05) = {c}","s1.m4l":"large text: AA needs 3 : 1","s1.m4n":"normal text: AA needs 4.5 : 1",
  "q2":"Two rules style the same link: {a} and {b}. Which wins?","s2":"compare ids first, then classes, then elements",
  "q3":"A quiz button adds {k} points per click. A player clicks {c} times, then {r} clicks are undone by the keydown handler. Final score?","s3":"undo {r}: ({c} − {r}) × points = {x}",
  "q4":"Grey text {h} is shown on white. Find the contrast ratio. Is it enough for normal text?","s4a":"ratio = {c} : 1","s4y":"≥ 4.5 : 1 → passes AA","s4n":"< 4.5 : 1 → fails AA",
  "q5":"Ages typed into a form: {l}. The rule is 1 to 120. Which are accepted, and why must the server check again?","s5a":"check each value against 1 ≤ age ≤ 120","s5b":"browser checks can be switched off, so the server repeats them"
 },
 es:{
  "name":"Desarrollo web: HTML, CSS, eventos de JavaScript, formularios y accesibilidad",
  "fsub":"HTML da la estructura, CSS el estilo, JavaScript responde a eventos, los formularios envían datos a un servidor y una buena página funciona para todos",
  "idea":"Una página web se construye por capas. Los elementos HTML dan la estructura (header, nav, main, footer), que los diseñadores dibujan primero como un esquema (wireframe). Las reglas CSS eligen elementos con selectores (elemento, .clase, #id) y les dan estilo; si chocan, gana el selector más específico. JavaScript añade comportamiento escuchando eventos como clics y teclas. Un formulario envía datos a un servidor, donde un script del lado del servidor (por ejemplo PHP) los revisa otra vez y los guarda en una base de datos. Accesibilidad significa que todos pueden usar la página: textos alternativos, etiquetas, uso con teclado y contraste suficiente.",
  "p.m":"idea mostrada","p.n":"elementos / regla / clics / campos / paso de tamaño","p.v":"valor (px de letra, puntos, edad, nivel de gris)",
  "ex.club":"🏫 Estructura HTML: página de un club escolar","ex.shop":"🛒 Selectores CSS: página de tienda","ex.game":"🎮 Eventos de JavaScript: botón de juego","ex.clinic":"🏥 Formulario y servidor: cita en una clínica","ex.access":"♿ Accesibilidad: texto legible",
  "v.items":"elementos de la lista","v.els":"elementos HTML","v.depth":"profundidad del árbol","v.sel":"selector CSS","v.spec":"especificidad (id, clase, elemento)","v.match":"elementos que coinciden","v.fs":"tamaño de letra","v.clicks":"clics","v.pts":"puntos por clic","v.score":"puntuación","v.age":"edad tecleada","v.client":"revisión del navegador","v.server":"servidor","v.colour":"color del texto","v.ratio":"relación de contraste","v.size":"tamaño del texto",
  "c.wire":"esquema (wireframe)","c.dom":"árbol DOM","c.els":"{e} elementos (con {n} elementos de lista)","c.sem":"usa etiquetas con significado: header, nav, main, footer",
  "c.item0":"Lápices","c.item1":"Cuaderno","c.item2":"Regla","c.price":"precio {p}","c.total":"total: {t}","c.matches":"coinciden {k} elementos","c.wins":"choque: gana el (a, b, c) mayor","c.abc":"a = id · b = clase · c = elemento",
  "c.score":"puntuación","c.log":"registro de eventos","c.listen":"el oyente se ejecuta cada vez que ocurre el evento","c.other":"otros eventos: keydown, mouseover, input, submit",
  "c.form":"formulario de cita","c.name":"nombre","c.nmv":"Ana","c.age":"edad","c.mail":"correo","c.send":"enviar","c.browser":"navegador","c.db":"base de datos","c.reply":"página de respuesta",
  "c.okmsg":"la edad {v} pasa ambas revisiones → cita guardada","c.badmsg":"la edad {v} no cumple 1–120 → no se envía","c.twice":"el servidor revisa otra vez: nunca confíes en el navegador","c.saved":"revisado y guardado","c.notsent":"detenido en el navegador",
  "c.sample":"La clínica abre a las 9","c.ratio":"contraste {c} : 1","c.need3":"el texto grande necesita 3 : 1","c.need45":"el texto normal necesita 4.5 : 1","c.large":"grande",
  "c.alt":"las imágenes tienen texto alternativo para lectores de pantalla","c.lab":"cada campo tiene una etiqueta","c.kbd":"todo funciona con el teclado (Tab, Intro)","c.col":"el color nunca es la única pista",
  "c.code":"código (se muestra, no se ejecuta)",
  "t1.m0":"La página tiene {e} elementos HTML, incluidos {n} elementos de lista, anidados en cinco niveles. El esquema muestra las mismas zonas como cajas.",
  "t1.m1":"El selector {s} tiene especificidad ({a}) y coincide con {k} elementos. La regla de tamaño pone {f} px.",
  "t1.m2":"Cada clic ejecuta el oyente, que suma {v} puntos: tras {n} clics la puntuación es {sc}.",
  "t1.m3":"La edad {v} pasa la revisión del navegador (1–120); el formulario se envía, el script del servidor la revisa otra vez y guarda la cita.","t1.m3x":"La edad {v} no cumple 1–120, así que el navegador detiene el formulario antes de enviarlo.",
  "t1.m4":"El texto gris con contraste {c} : 1 y tamaño {z} px cumple la pauta AA.","t1.m4x":"El texto gris con contraste {c} : 1 y tamaño {z} px no cumple la pauta AA: a muchos lectores les costará.",
  "t2.m0":"Los elementos HTML se anidan unos dentro de otros y forman el árbol DOM. Las etiquetas semánticas (header, nav, main, footer) dicen a navegadores y lectores de pantalla qué es cada parte.",
  "t2.m1":"Una regla CSS = selector + declaraciones. La especificidad se compara como (ids, clases, elementos): un id gana a cualquier número de clases; si empatan, gana la regla posterior.",
  "t2.m2":"JavaScript funciona por eventos: addEventListener une un evento (click, keydown, input) a una función que se ejecuta cada vez que ocurre.",
  "t2.m3":"Un formulario envía pares nombre–valor con GET (en la URL) o POST (en el cuerpo de la petición). Las revisiones del navegador ayudan al usuario, pero el script del servidor debe revisar otra vez antes de usar los datos.",
  "t2.m4":"Relación de contraste = (L₁ + 0.05) ÷ (L₂ + 0.05) con la luminancia de los dos colores. El texto normal necesita al menos 4.5 : 1 y el grande 3 : 1.",
  "t3.m0":"Pregunta: ¿por qué dibujar un esquema antes de escribir HTML? ¿Qué espera encontrar un usuario en la navegación?",
  "t3.m1":"Pregunta: .price y #total ponen un color al mismo elemento. ¿Cuál gana y por qué?",
  "t3.m2":"Pregunta: ¿qué pasa si el oyente se añade dos veces? ¿Cómo podría una tecla reiniciar la puntuación?",
  "t3.m3":"Pregunta: un usuario desactiva las revisiones de JavaScript y envía la edad 500. ¿Qué debe hacer el servidor?",
  "t3.m4":"Pregunta: ¿cómo sabe una persona ciega qué muestra una imagen? ¿Cómo envía un formulario quien no puede usar el ratón?",
  "t4.club":"Clubes y escuelas planifican sus páginas con esquemas y pruebas de usabilidad antes de construirlas.","t4.shop":"Las tiendas en línea dan estilo a miles de productos con unos pocos selectores de clase.","t4.game":"Los juegos y cuestionarios del navegador responden a clics y teclas mediante oyentes de eventos.","t4.clinic":"Los formularios de citas para clínicas, trenes y exámenes revisan los datos en el navegador y otra vez en el servidor.","t4.access":"Muchos países exigen que los sitios web públicos cumplan pautas de accesibilidad.",
  "t5":"Usabilidad: las páginas deben ser fáciles de aprender, coherentes y rápidas de usar. Prueba con usuarios reales y solo con el teclado.",
  "q1.m0":"En la pizarra: una página tiene html, head, title, body, header, h1, nav, main, ul, footer y {n} elementos de lista. ¿Cuántos elementos son?","s1.m0a":"elementos fijos: 10","s1.m0b":"10 + {n} elementos de lista = {e}",
  "q1.m1":"En la pizarra: el selector {s}. Halla su especificidad (ids, clases, elementos) y con cuántos elementos de la página coincide.","s1.m1a":"cuenta ids, clases y nombres de elemento: ({a})","s1.m1b":"elementos que coinciden: {k}",
  "q1.m2":"En la pizarra: un oyente de clic suma {v} puntos cada vez. El botón se pulsa {n} veces. ¿Cuál es la puntuación?","s1.m2a":"el oyente se ejecuta una vez por clic",
  "q1.m3":"En la pizarra: un formulario de cita tiene mín. 1 y máx. 120 para la edad, y el script del servidor revisa el mismo rango. Un usuario teclea {v}. ¿Qué ocurre?","s1.m3a":"¿se cumple 1 ≤ {v} ≤ 120?","s1.m3b":"sí: se envía, se revisa otra vez en el servidor y se guarda","s1.m3c":"no: el navegador se niega a enviarlo; el servidor también lo rechazaría",
  "q1.m4":"En la pizarra: texto de color {h} sobre blanco a {z} px. Halla la relación de contraste y di si cumple AA.","s1.m4a":"relación = 1.05 ÷ (L + 0.05) = {c}","s1.m4l":"texto grande: AA necesita 3 : 1","s1.m4n":"texto normal: AA necesita 4.5 : 1",
  "q2":"Dos reglas dan estilo al mismo enlace: {a} y {b}. ¿Cuál gana?","s2":"compara primero ids, luego clases y luego elementos",
  "q3":"Un botón de un cuestionario suma {k} puntos por clic. Un jugador pulsa {c} veces y el manejador de teclas deshace {r} clics. ¿Puntuación final?","s3":"deshacer {r}: ({c} − {r}) × puntos = {x}",
  "q4":"Se muestra texto gris {h} sobre blanco. Halla la relación de contraste. ¿Basta para texto normal?","s4a":"relación = {c} : 1","s4y":"≥ 4.5 : 1 → cumple AA","s4n":"< 4.5 : 1 → no cumple AA",
  "q5":"Edades tecleadas en un formulario: {l}. La regla es de 1 a 120. ¿Cuáles se aceptan y por qué debe revisar otra vez el servidor?","s5a":"revisa cada valor con 1 ≤ edad ≤ 120","s5b":"las revisiones del navegador se pueden desactivar, así que el servidor las repite"
 },
 hi:{
  "name":"वेब विकास: HT⁠ML, CS⁠S, जावास्क्रिप्ट घटनाएँ, फ़ॉर्म और सुगम्यता",
  "fsub":"HT⁠ML संरचना देता है, CS⁠S शैली देता है, जावास्क्रिप्ट घटनाओं पर प्रतिक्रिया करती है, फ़ॉर्म सर्वर को आँकड़े भेजते हैं, और अच्छे पेज सबके लिए काम करते हैं",
  "idea":"वेब पेज परतों में बनता है। HT⁠ML तत्व संरचना देते हैं (शीर्ष, नेविगेशन, मुख्य भाग, पाद), जिसे डिज़ाइनर पहले ढाँचा-चित्र (वायरफ़्रेम) के रूप में बनाते हैं। CS⁠S नियम चयनकर्ताओं (तत्व, .वर्ग, #पहचान) से तत्व चुनकर उन्हें सजाते हैं; नियम टकराएँ तो अधिक विशिष्ट चयनकर्ता जीतता है। जावास्क्रिप्ट क्लिक और कुंजी दबाने जैसी घटनाओं को सुनकर व्यवहार जोड़ती है। फ़ॉर्म आँकड़े सर्वर को भेजता है, जहाँ सर्वर-पक्ष स्क्रिप्ट (जैसे PH⁠P) उन्हें फिर जाँचकर डेटाबेस में रखती है। सुगम्यता का अर्थ है कि हर कोई पेज का उपयोग कर सके: वैकल्पिक पाठ, लेबल, कीबोर्ड से उपयोग और पर्याप्त रंग-विरोध।",
  "p.m":"दिखाया गया विचार","p.n":"वस्तुएँ / नियम / क्लिक / क्षेत्र / आकार चरण","p.v":"मान (अक्षर px, अंक, आयु, धूसर स्तर)",
  "ex.club":"🏫 HT⁠ML संरचना: स्कूल क्लब का पेज","ex.shop":"🛒 CS⁠S चयनकर्ता: दुकान का पेज","ex.game":"🎮 जावास्क्रिप्ट घटनाएँ: खेल का बटन","ex.clinic":"🏥 फ़ॉर्म और सर्वर: क्लिनिक बुकिंग","ex.access":"♿ सुगम्यता: पढ़ने योग्य पाठ",
  "v.items":"सूची की वस्तुएँ","v.els":"HT⁠ML तत्व","v.depth":"वृक्ष की गहराई","v.sel":"चयनकर्ता","v.spec":"विशिष्टता (पहचान, वर्ग, तत्व)","v.match":"मेल खाते तत्व","v.fs":"अक्षर आकार","v.clicks":"क्लिक","v.pts":"प्रति क्लिक अंक","v.score":"स्कोर","v.age":"लिखी आयु","v.client":"ब्राउज़र जाँच","v.server":"सर्वर","v.colour":"पाठ का रंग","v.ratio":"विरोध अनुपात","v.size":"पाठ आकार",
  "c.wire":"ढाँचा-चित्र","c.dom":"DO⁠M वृक्ष","c.els":"{e} तत्व ({n} सूची वस्तुओं सहित)","c.sem":"अर्थपूर्ण टैग उपयोग करो: he⁠ad⁠er, na⁠v, ma⁠in, fo⁠ot⁠er",
  "c.item0":"पेंसिलें","c.item1":"कॉपी","c.item2":"पैमाना","c.price":"दाम {p}","c.total":"कुल: {t}","c.matches":"{k} तत्व मेल खाते हैं","c.wins":"टकराव: बड़ा (a, b, c) जीतता है","c.abc":"a = पहचान · b = वर्ग · c = तत्व",
  "c.score":"स्कोर","c.log":"घटना सूची","c.listen":"हर बार घटना होने पर श्रोता फ़ंक्शन चलता है","c.other":"अन्य घटनाएँ: ke⁠yd⁠ow⁠n, mo⁠us⁠eo⁠ve⁠r, in⁠pu⁠t, su⁠bm⁠it",
  "c.form":"बुकिंग फ़ॉर्म","c.name":"नाम","c.nmv":"आशा","c.age":"आयु","c.mail":"ईमेल","c.send":"भेजो","c.browser":"ब्राउज़र","c.db":"डेटाबेस","c.reply":"उत्तर पेज",
  "c.okmsg":"आयु {v} दोनों जाँचें पार करती है → बुकिंग संग्रहित","c.badmsg":"आयु {v} 1–120 जाँच में विफल → नहीं भेजी","c.twice":"सर्वर फिर जाँचता है: ब्राउज़र पर कभी भरोसा मत करो","c.saved":"जाँचा और संग्रहित","c.notsent":"ब्राउज़र में रुका",
  "c.sample":"क्लिनिक 9 बजे खुलता है","c.ratio":"विरोध {c} : 1","c.need3":"बड़े पाठ को 3 : 1 चाहिए","c.need45":"सामान्य पाठ को 4.5 : 1 चाहिए","c.large":"बड़ा",
  "c.alt":"चित्रों में स्क्रीन रीडर के लिए वैकल्पिक पाठ","c.lab":"हर इनपुट का लेबल","c.kbd":"सब कुछ कीबोर्ड से चलता है (टैब, एंटर)","c.col":"रंग कभी अकेला संकेत नहीं",
  "c.code":"कोड (केवल दिखाया, चलाया नहीं)",
  "t1.m0":"पेज में {e} HT⁠ML तत्व हैं, जिनमें {n} सूची वस्तुएँ हैं, पाँच स्तर तक नेस्टेड। ढाँचा-चित्र वही क्षेत्र डिब्बों के रूप में दिखाता है।",
  "t1.m1":"चयनकर्ता {s} की विशिष्टता ({a}) है और यह {k} तत्वों से मेल खाता है। अक्षर आकार नियम {f} px रखता है।",
  "t1.m2":"हर क्लिक श्रोता फ़ंक्शन चलाता है, जो {v} अंक जोड़ता है: {n} क्लिक के बाद स्कोर {sc} है।",
  "t1.m3":"आयु {v} ब्राउज़र की जाँच (1–120) पार करती है; फ़ॉर्म भेजा जाता है, सर्वर स्क्रिप्ट फिर जाँचकर बुकिंग संग्रहित करती है।","t1.m3x":"आयु {v} 1–120 जाँच में विफल है, इसलिए ब्राउज़र फ़ॉर्म को भेजने से पहले ही रोक देता है।",
  "t1.m4":"विरोध {c} : 1 और आकार {z} px वाला धूसर पाठ AA दिशानिर्देश पूरा करता है।","t1.m4x":"विरोध {c} : 1 और आकार {z} px वाला धूसर पाठ AA दिशानिर्देश में विफल है: कई पाठकों को कठिनाई होगी।",
  "t2.m0":"HT⁠ML तत्व एक-दूसरे के भीतर नेस्ट होकर DO⁠M वृक्ष बनाते हैं। अर्थपूर्ण टैग ब्राउज़र और स्क्रीन रीडर को बताते हैं कि हर भाग क्या है।",
  "t2.m1":"CS⁠S नियम = चयनकर्ता + घोषणाएँ। विशिष्टता (पहचान, वर्ग, तत्व) क्रम में तुलना होती है: एक पहचान कितने भी वर्गों से जीतती है; बराबर हो तो बाद वाला नियम जीतता है।",
  "t2.m2":"जावास्क्रिप्ट घटना-आधारित है: श्रोता जोड़ने वाला फ़ंक्शन किसी घटना (क्लिक, कुंजी, इनपुट) को एक फ़ंक्शन से जोड़ता है जो हर बार चलता है।",
  "t2.m3":"फ़ॉर्म नाम–मान जोड़े GE⁠T (पते में) या PO⁠ST (अनुरोध के भीतर) से भेजता है। ब्राउज़र जाँच उपयोगकर्ता की मदद करती है, पर सर्वर-पक्ष स्क्रिप्ट को आँकड़े उपयोग से पहले फिर जाँचना चाहिए।",
  "t2.m4":"विरोध अनुपात = (L₁ + 0.05) ÷ (L₂ + 0.05), दोनों रंगों की दीप्ति से। सामान्य पाठ को कम से कम 4.5 : 1, बड़े पाठ को 3 : 1 चाहिए।",
  "t3.m0":"पूछें: HT⁠ML लिखने से पहले ढाँचा-चित्र क्यों बनाएँ? उपयोगकर्ता नेविगेशन में क्या पाने की आशा करेगा?",
  "t3.m1":"पूछें: .pr⁠ic⁠e और #to⁠ta⁠l दोनों एक ही तत्व का रंग तय करते हैं। कौन जीतेगा, और क्यों?",
  "t3.m2":"पूछें: श्रोता दो बार जोड़ दिया जाए तो क्या होगा? कुंजी दबाकर स्कोर शून्य कैसे करें?",
  "t3.m3":"पूछें: कोई उपयोगकर्ता जावास्क्रिप्ट जाँच बंद करके आयु 500 भेजे तो सर्वर को क्या करना चाहिए?",
  "t3.m4":"पूछें: दृष्टिहीन उपयोगकर्ता कैसे जाने कि चित्र में क्या है? जो माउस नहीं चला सकता वह फ़ॉर्म कैसे भेजे?",
  "t4.club":"क्लब और स्कूल पेज बनाने से पहले ढाँचा-चित्र और उपयोगिता परीक्षण से योजना बनाते हैं।","t4.shop":"दुकान वेबसाइटें कुछ वर्ग चयनकर्ताओं से हज़ारों उत्पाद सजाती हैं।","t4.game":"ब्राउज़र खेल और प्रश्नोत्तरी घटना श्रोताओं से क्लिक और कुंजियों पर प्रतिक्रिया करते हैं।","t4.clinic":"क्लिनिक, रेल और परीक्षा के बुकिंग फ़ॉर्म आँकड़े ब्राउज़र में और फिर सर्वर पर जाँचते हैं।","t4.access":"कई देश सार्वजनिक वेबसाइटों से सुगम्यता दिशानिर्देश पूरे करने की अपेक्षा रखते हैं।",
  "t5":"उपयोगिता: पेज सीखने में आसान, एकरूप और जल्दी उपयोग होने वाले हों। असली उपयोगकर्ताओं के साथ और केवल कीबोर्ड से परीक्षण करो।",
  "q1.m0":"बोर्ड पर: पेज में ht⁠ml, he⁠ad, ti⁠tl⁠e, bo⁠dy, he⁠ad⁠er, h1, na⁠v, ma⁠in, ul, fo⁠ot⁠er और {n} सूची वस्तुएँ हैं। कुल कितने तत्व?","s1.m0a":"स्थिर तत्व: 10","s1.m0b":"10 + {n} सूची वस्तुएँ = {e}",
  "q1.m1":"बोर्ड पर: चयनकर्ता {s}। इसकी विशिष्टता (पहचान, वर्ग, तत्व) और पेज के कितने तत्वों से यह मेल खाता है, ज्ञात करो।","s1.m1a":"पहचान, वर्ग, तत्व नाम गिनो: ({a})","s1.m1b":"मेल खाते तत्व: {k}",
  "q1.m2":"बोर्ड पर: क्लिक श्रोता हर बार {v} अंक जोड़ता है। बटन {n} बार दबाया गया। स्कोर क्या है?","s1.m2a":"श्रोता हर क्लिक पर एक बार चलता है",
  "q1.m3":"बोर्ड पर: बुकिंग फ़ॉर्म में आयु के लिए न्यूनतम 1 और अधिकतम 120 है, और सर्वर स्क्रिप्ट वही सीमा जाँचती है। उपयोगकर्ता {v} लिखता है। क्या होगा?","s1.m3a":"क्या 1 ≤ {v} ≤ 120?","s1.m3b":"हाँ: भेजा गया, सर्वर पर फिर जाँचा गया, संग्रहित","s1.m3c":"नहीं: ब्राउज़र भेजने से मना करता है; सर्वर भी मना करता",
  "q1.m4":"बोर्ड पर: सफ़ेद पर {h} रंग का पाठ, {z} px। विरोध अनुपात ज्ञात करो और बताओ कि AA पूरा होता है या नहीं।","s1.m4a":"अनुपात = 1.05 ÷ (L + 0.05) = {c}","s1.m4l":"बड़ा पाठ: AA को 3 : 1 चाहिए","s1.m4n":"सामान्य पाठ: AA को 4.5 : 1 चाहिए",
  "q2":"दो नियम एक ही कड़ी को सजाते हैं: {a} और {b}। कौन जीतेगा?","s2":"पहले पहचान, फिर वर्ग, फिर तत्व तुलना करो",
  "q3":"प्रश्नोत्तरी बटन हर क्लिक पर {k} अंक जोड़ता है। खिलाड़ी {c} बार दबाता है, फिर कुंजी हैंडलर {r} क्लिक वापस करता है। अंतिम स्कोर?","s3":"{r} वापस: ({c} − {r}) × अंक = {x}",
  "q4":"सफ़ेद पर धूसर पाठ {h} दिखाया गया। विरोध अनुपात ज्ञात करो। क्या सामान्य पाठ के लिए पर्याप्त है?","s4a":"अनुपात = {c} : 1","s4y":"≥ 4.5 : 1 → AA पूरा","s4n":"< 4.5 : 1 → AA में विफल",
  "q5":"फ़ॉर्म में लिखी आयु: {l}। नियम 1 से 120 है। कौन-सी स्वीकृत हैं, और सर्वर को फिर क्यों जाँचना चाहिए?","s5a":"हर मान को 1 ≤ आयु ≤ 120 से जाँचो","s5b":"ब्राउज़र जाँच बंद की जा सकती है, इसलिए सर्वर उन्हें दोहराता है"
 },
 te:{
  "name":"వెబ్ అభివృద్ధి: HT⁠ML, CS⁠S, జావాస్క్రిప్ట్ ఘటనలు, ఫారాలు, అందుబాటు",
  "fsub":"HT⁠ML నిర్మాణం ఇస్తుంది, CS⁠S శైలి ఇస్తుంది, జావాస్క్రిప్ట్ ఘటనలకు స్పందిస్తుంది, ఫారాలు సర్వర్‌కు దత్తాంశం పంపుతాయి, మంచి పేజీలు అందరికీ పనిచేస్తాయి",
  "idea":"వెబ్ పేజీ పొరలుగా నిర్మితమవుతుంది. HT⁠ML మూలకాలు నిర్మాణం ఇస్తాయి (శీర్షిక, నావిగేషన్, ప్రధాన భాగం, పాదం), దీన్ని రూపకర్తలు ముందుగా చట్ర చిత్రం (వైర్‌ఫ్రేమ్) గా గీస్తారు. CS⁠S నియమాలు ఎంపికదారులతో (మూలకం, .తరగతి, #గుర్తింపు) మూలకాలను ఎంచుకుని శైలి ఇస్తాయి; నియమాలు ఢీకొంటే మరింత నిర్దిష్టమైన ఎంపికదారు గెలుస్తుంది. జావాస్క్రిప్ట్ క్లిక్‌లు, కీ నొక్కడం వంటి ఘటనలను వింటూ ప్రవర్తన జోడిస్తుంది. ఫారం దత్తాంశాన్ని సర్వర్‌కు పంపుతుంది, అక్కడ సర్వర్ వైపు స్క్రిప్ట్ (ఉదా. PH⁠P) మళ్లీ తనిఖీ చేసి డేటాబేస్‌లో నిల్వ చేస్తుంది. అందుబాటు అంటే అందరూ పేజీని వాడగలగడం: ప్రత్యామ్నాయ పాఠ్యం, లేబుళ్లు, కీబోర్డ్ వాడకం, తగిన రంగు వ్యత్యాసం.",
  "p.m":"చూపే భావన","p.n":"అంశాలు / నియమం / క్లిక్‌లు / క్షేత్రాలు / పరిమాణ దశ","p.v":"విలువ (అక్షర px, పాయింట్లు, వయస్సు, బూడిద స్థాయి)",
  "ex.club":"🏫 HT⁠ML నిర్మాణం: పాఠశాల క్లబ్ పేజీ","ex.shop":"🛒 CS⁠S ఎంపికదారులు: దుకాణ పేజీ","ex.game":"🎮 జావాస్క్రిప్ట్ ఘటనలు: ఆట బటన్","ex.clinic":"🏥 ఫారం, సర్వర్: క్లినిక్ బుకింగ్","ex.access":"♿ అందుబాటు: చదవగల పాఠ్యం",
  "v.items":"జాబితా అంశాలు","v.els":"HT⁠ML మూలకాలు","v.depth":"వృక్ష లోతు","v.sel":"ఎంపికదారు","v.spec":"నిర్దిష్టత (గుర్తింపు, తరగతి, మూలకం)","v.match":"సరిపోయిన మూలకాలు","v.fs":"అక్షర పరిమాణం","v.clicks":"క్లిక్‌లు","v.pts":"క్లిక్‌కు పాయింట్లు","v.score":"స్కోరు","v.age":"టైప్ చేసిన వయస్సు","v.client":"బ్రౌజర్ తనిఖీ","v.server":"సర్వర్","v.colour":"పాఠ్యం రంగు","v.ratio":"వ్యత్యాస నిష్పత్తి","v.size":"పాఠ్యం పరిమాణం",
  "c.wire":"చట్ర చిత్రం","c.dom":"DO⁠M వృక్షం","c.els":"{e} మూలకాలు ({n} జాబితా అంశాలతో)","c.sem":"అర్థవంతమైన ట్యాగ్‌లు వాడండి: he⁠ad⁠er, na⁠v, ma⁠in, fo⁠ot⁠er",
  "c.item0":"పెన్సిళ్లు","c.item1":"నోట్‌బుక్","c.item2":"స్కేలు","c.price":"ధర {p}","c.total":"మొత్తం: {t}","c.matches":"{k} మూలకాలు సరిపోతాయి","c.wins":"ఢీ: పెద్ద (a, b, c) గెలుస్తుంది","c.abc":"a = గుర్తింపు · b = తరగతి · c = మూలకం",
  "c.score":"స్కోరు","c.log":"ఘటనల జాబితా","c.listen":"ఘటన జరిగిన ప్రతిసారీ శ్రోత ఫంక్షన్ నడుస్తుంది","c.other":"ఇతర ఘటనలు: ke⁠yd⁠ow⁠n, mo⁠us⁠eo⁠ve⁠r, in⁠pu⁠t, su⁠bm⁠it",
  "c.form":"బుకింగ్ ఫారం","c.name":"పేరు","c.nmv":"ఆశా","c.age":"వయస్సు","c.mail":"ఈమెయిల్","c.send":"పంపు","c.browser":"బ్రౌజర్","c.db":"డేటాబేస్","c.reply":"జవాబు పేజీ",
  "c.okmsg":"వయస్సు {v} రెండు తనిఖీలూ దాటింది → బుకింగ్ నిల్వ","c.badmsg":"వయస్సు {v} 1–120 తనిఖీలో విఫలం → పంపలేదు","c.twice":"సర్వర్ మళ్లీ తనిఖీ చేస్తుంది: బ్రౌజర్‌ను ఎప్పుడూ నమ్మవద్దు","c.saved":"తనిఖీ చేసి నిల్వ","c.notsent":"బ్రౌజర్‌లోనే ఆగింది",
  "c.sample":"క్లినిక్ 9 కి తెరుస్తారు","c.ratio":"వ్యత్యాసం {c} : 1","c.need3":"పెద్ద పాఠ్యానికి 3 : 1 కావాలి","c.need45":"సాధారణ పాఠ్యానికి 4.5 : 1 కావాలి","c.large":"పెద్దది",
  "c.alt":"చిత్రాలకు స్క్రీన్ రీడర్ల కోసం ప్రత్యామ్నాయ పాఠ్యం","c.lab":"ప్రతి ఇన్‌పుట్‌కు లేబుల్","c.kbd":"అన్నీ కీబోర్డ్‌తో పనిచేస్తాయి (ట్యాబ్, ఎంటర్)","c.col":"రంగు ఒక్కటే సూచన కాదు",
  "c.code":"కోడ్ (చూపడానికే, నడపం)",
  "t1.m0":"పేజీలో {e} HT⁠ML మూలకాలు, వాటిలో {n} జాబితా అంశాలు, ఐదు స్థాయిల లోతు. చట్ర చిత్రం అవే ప్రాంతాలను పెట్టెలుగా చూపుతుంది.",
  "t1.m1":"ఎంపికదారు {s} నిర్దిష్టత ({a}), ఇది {k} మూలకాలకు సరిపోతుంది. అక్షర పరిమాణ నియమం {f} px ఇస్తుంది.",
  "t1.m2":"ప్రతి క్లిక్ శ్రోత ఫంక్షన్‌ను నడుపుతుంది, అది {v} పాయింట్లు కలుపుతుంది: {n} క్లిక్‌ల తర్వాత స్కోరు {sc}.",
  "t1.m3":"వయస్సు {v} బ్రౌజర్ తనిఖీ (1–120) దాటుతుంది; ఫారం పంపబడుతుంది, సర్వర్ స్క్రిప్ట్ మళ్లీ తనిఖీ చేసి బుకింగ్ నిల్వ చేస్తుంది.","t1.m3x":"వయస్సు {v} 1–120 తనిఖీలో విఫలం, కాబట్టి బ్రౌజర్ పంపే ముందే ఫారాన్ని ఆపుతుంది.",
  "t1.m4":"వ్యత్యాసం {c} : 1, పరిమాణం {z} px ఉన్న బూడిద పాఠ్యం AA మార్గదర్శకాన్ని నెరవేరుస్తుంది.","t1.m4x":"వ్యత్యాసం {c} : 1, పరిమాణం {z} px ఉన్న బూడిద పాఠ్యం AA మార్గదర్శకంలో విఫలం: చాలామంది పాఠకులకు కష్టం.",
  "t2.m0":"HT⁠ML మూలకాలు ఒకదానిలో ఒకటి గూడుగా ఉండి DO⁠M వృక్షం ఏర్పరుస్తాయి. అర్థవంతమైన ట్యాగ్‌లు బ్రౌజర్లకు, స్క్రీన్ రీడర్లకు ప్రతి భాగం ఏమిటో చెబుతాయి.",
  "t2.m1":"CS⁠S నియమం = ఎంపికదారు + ప్రకటనలు. నిర్దిష్టతను (గుర్తింపులు, తరగతులు, మూలకాలు) క్రమంలో పోలుస్తారు: ఒక గుర్తింపు ఎన్ని తరగతులనైనా గెలుస్తుంది; సమానమైతే తర్వాతి నియమం గెలుస్తుంది.",
  "t2.m2":"జావాస్క్రిప్ట్ ఘటన ఆధారితం: శ్రోతను జోడించే ఫంక్షన్ ఒక ఘటనను (క్లిక్, కీ, ఇన్‌పుట్) ప్రతిసారీ నడిచే ఫంక్షన్‌తో కలుపుతుంది.",
  "t2.m3":"ఫారం పేరు–విలువ జతలను GE⁠T (చిరునామాలో) లేదా PO⁠ST (అభ్యర్థన లోపల) తో పంపుతుంది. బ్రౌజర్ తనిఖీలు వాడుకరికి సహాయం, కానీ సర్వర్ వైపు స్క్రిప్ట్ దత్తాంశం వాడే ముందు మళ్లీ తనిఖీ చేయాలి.",
  "t2.m4":"వ్యత్యాస నిష్పత్తి = (L₁ + 0.05) ÷ (L₂ + 0.05), రెండు రంగుల కాంతి నుంచి. సాధారణ పాఠ్యానికి కనీసం 4.5 : 1, పెద్ద పాఠ్యానికి 3 : 1 కావాలి.",
  "t3.m0":"అడగండి: HT⁠ML రాసే ముందు చట్ర చిత్రం ఎందుకు? నావిగేషన్‌లో వాడుకరి ఏమి ఆశిస్తారు?",
  "t3.m1":"అడగండి: .pr⁠ic⁠e, #to⁠ta⁠l రెండూ ఒకే మూలకానికి రంగు ఇస్తాయి. ఏది గెలుస్తుంది, ఎందుకు?",
  "t3.m2":"అడగండి: శ్రోతను రెండుసార్లు జోడిస్తే ఏమవుతుంది? కీ నొక్కి స్కోరును సున్నా ఎలా చేయాలి?",
  "t3.m3":"అడగండి: వాడుకరి జావాస్క్రిప్ట్ తనిఖీలు ఆపి వయస్సు 500 పంపితే సర్వర్ ఏం చేయాలి?",
  "t3.m4":"అడగండి: చూపు లేని వాడుకరికి చిత్రంలో ఏముందో ఎలా తెలుస్తుంది? మౌస్ వాడలేనివారు ఫారం ఎలా పంపుతారు?",
  "t4.club":"క్లబ్బులు, పాఠశాలలు పేజీలు నిర్మించే ముందు చట్ర చిత్రాలు, వాడుకత పరీక్షలతో ప్రణాళిక వేస్తాయి.","t4.shop":"దుకాణ వెబ్‌సైట్లు కొన్ని తరగతి ఎంపికదారులతో వేలాది ఉత్పత్తులకు శైలి ఇస్తాయి.","t4.game":"బ్రౌజర్ ఆటలు, క్విజ్‌లు ఘటన శ్రోతలతో క్లిక్‌లు, కీలకు స్పందిస్తాయి.","t4.clinic":"క్లినిక్, రైలు, పరీక్షల బుకింగ్ ఫారాలు దత్తాంశాన్ని బ్రౌజర్‌లో, మళ్లీ సర్వర్‌లో తనిఖీ చేస్తాయి.","t4.access":"అనేక దేశాలు ప్రభుత్వ వెబ్‌సైట్లు అందుబాటు మార్గదర్శకాలు పాటించాలని కోరుతాయి.",
  "t5":"వాడుకత: పేజీలు నేర్చుకోవడం సులభంగా, ఏకరీతిగా, త్వరగా వాడగలిగేలా ఉండాలి. నిజమైన వాడుకరులతో, కేవలం కీబోర్డ్‌తో పరీక్షించండి.",
  "q1.m0":"బోర్డుపై: పేజీలో ht⁠ml, he⁠ad, ti⁠tl⁠e, bo⁠dy, he⁠ad⁠er, h1, na⁠v, ma⁠in, ul, fo⁠ot⁠er, {n} జాబితా అంశాలు ఉన్నాయి. మొత్తం ఎన్ని మూలకాలు?","s1.m0a":"స్థిర మూలకాలు: 10","s1.m0b":"10 + {n} జాబితా అంశాలు = {e}",
  "q1.m1":"బోర్డుపై: ఎంపికదారు {s}. దాని నిర్దిష్టత (గుర్తింపులు, తరగతులు, మూలకాలు), పేజీలో ఎన్ని మూలకాలకు సరిపోతుందో కనుగొనండి.","s1.m1a":"గుర్తింపులు, తరగతులు, మూలక పేర్లు లెక్కించండి: ({a})","s1.m1b":"సరిపోయిన మూలకాలు: {k}",
  "q1.m2":"బోర్డుపై: క్లిక్ శ్రోత ప్రతిసారీ {v} పాయింట్లు కలుపుతుంది. బటన్‌ను {n} సార్లు నొక్కారు. స్కోరు ఎంత?","s1.m2a":"శ్రోత ప్రతి క్లిక్‌కు ఒకసారి నడుస్తుంది",
  "q1.m3":"బోర్డుపై: బుకింగ్ ఫారంలో వయస్సుకు కనిష్ఠం 1, గరిష్ఠం 120; సర్వర్ స్క్రిప్ట్ అదే పరిధి తనిఖీ చేస్తుంది. వాడుకరి {v} టైప్ చేస్తారు. ఏమవుతుంది?","s1.m3a":"1 ≤ {v} ≤ 120 ఆ?","s1.m3b":"అవును: పంపబడింది, సర్వర్‌లో మళ్లీ తనిఖీ, నిల్వ","s1.m3c":"కాదు: బ్రౌజర్ పంపదు; సర్వర్ కూడా తిరస్కరిస్తుంది",
  "q1.m4":"బోర్డుపై: తెలుపుపై {h} రంగు పాఠ్యం, {z} px. వ్యత్యాస నిష్పత్తి కనుగొని AA నెరవేరుతుందా చెప్పండి.","s1.m4a":"నిష్పత్తి = 1.05 ÷ (L + 0.05) = {c}","s1.m4l":"పెద్ద పాఠ్యం: AA కి 3 : 1 కావాలి","s1.m4n":"సాధారణ పాఠ్యం: AA కి 4.5 : 1 కావాలి",
  "q2":"రెండు నియమాలు ఒకే లింక్‌కు శైలి ఇస్తాయి: {a}, {b}. ఏది గెలుస్తుంది?","s2":"ముందు గుర్తింపులు, తర్వాత తరగతులు, తర్వాత మూలకాలు పోల్చండి",
  "q3":"క్విజ్ బటన్ క్లిక్‌కు {k} పాయింట్లు కలుపుతుంది. ఆటగాడు {c} సార్లు నొక్కుతాడు, తర్వాత కీ హ్యాండ్లర్ {r} క్లిక్‌లను రద్దు చేస్తుంది. చివరి స్కోరు?","s3":"{r} రద్దు: ({c} − {r}) × పాయింట్లు = {x}",
  "q4":"తెలుపుపై బూడిద పాఠ్యం {h} చూపించారు. వ్యత్యాస నిష్పత్తి కనుగొనండి. సాధారణ పాఠ్యానికి సరిపోతుందా?","s4a":"నిష్పత్తి = {c} : 1","s4y":"≥ 4.5 : 1 → AA నెరవేరింది","s4n":"< 4.5 : 1 → AA విఫలం",
  "q5":"ఫారంలో టైప్ చేసిన వయస్సులు: {l}. నియమం 1 నుంచి 120. ఏవి ఆమోదం, సర్వర్ మళ్లీ ఎందుకు తనిఖీ చేయాలి?","s5a":"ప్రతి విలువను 1 ≤ వయస్సు ≤ 120 తో తనిఖీ చేయండి","s5b":"బ్రౌజర్ తనిఖీలను ఆపవచ్చు, కాబట్టి సర్వర్ వాటిని మళ్లీ చేస్తుంది"
 },
 ta:{
  "name":"வலை உருவாக்கம்: HT⁠ML, CS⁠S, ஜாவாஸ்கிரிப்ட் நிகழ்வுகள், படிவங்கள், அணுகல்தன்மை",
  "fsub":"HT⁠ML அமைப்பைத் தரும், CS⁠S பாணியைத் தரும், ஜாவாஸ்கிரிப்ட் நிகழ்வுகளுக்கு எதிர்வினையாற்றும், படிவங்கள் சேவையகத்துக்குத் தரவு அனுப்பும், நல்ல பக்கங்கள் அனைவருக்கும் வேலை செய்யும்",
  "idea":"வலைப்பக்கம் அடுக்குகளாக உருவாகிறது. HT⁠ML உறுப்புகள் அமைப்பைத் தரும் (தலைப்பு, வழிசெலுத்தல், முதன்மைப் பகுதி, அடிக்குறிப்பு); வடிவமைப்பாளர்கள் இதை முதலில் சட்ட வரைவாக (வயர்ஃப்ரேம்) வரைவர். CS⁠S விதிகள் தேர்விகளால் (உறுப்பு, .வகுப்பு, #அடையாளம்) உறுப்புகளைத் தேர்ந்து பாணி தரும்; விதிகள் மோதினால் அதிகக் குறிப்பான தேர்வி வெல்லும். ஜாவாஸ்கிரிப்ட் சொடுக்குகள், விசை அழுத்தங்கள் போன்ற நிகழ்வுகளைக் கேட்டு நடத்தையைச் சேர்க்கும். படிவம் தரவைச் சேவையகத்துக்கு அனுப்பும்; அங்கு சேவையகப் பக்க உரைநிரல் (எ.கா. PH⁠P) மீண்டும் சரிபார்த்துத் தரவுத்தளத்தில் சேமிக்கும். அணுகல்தன்மை என்றால் அனைவரும் பக்கத்தைப் பயன்படுத்த முடிவது: மாற்று உரை, சிட்டைகள், விசைப்பலகைப் பயன்பாடு, போதுமான நிற வேறுபாடு.",
  "p.m":"காட்டும் கருத்து","p.n":"உருப்படிகள் / விதி / சொடுக்குகள் / புலங்கள் / அளவுப் படி","p.v":"மதிப்பு (எழுத்து px, புள்ளிகள், வயது, சாம்பல் நிலை)",
  "ex.club":"🏫 HT⁠ML அமைப்பு: பள்ளி மன்றப் பக்கம்","ex.shop":"🛒 CS⁠S தேர்விகள்: கடைப் பக்கம்","ex.game":"🎮 ஜாவாஸ்கிரிப்ட் நிகழ்வுகள்: விளையாட்டுப் பொத்தான்","ex.clinic":"🏥 படிவமும் சேவையகமும்: மருத்துவமனை முன்பதிவு","ex.access":"♿ அணுகல்தன்மை: படிக்கக்கூடிய எழுத்து",
  "v.items":"பட்டியல் உருப்படிகள்","v.els":"HT⁠ML உறுப்புகள்","v.depth":"மர ஆழம்","v.sel":"தேர்வி","v.spec":"குறிப்புத்தன்மை (அடையாளம், வகுப்பு, உறுப்பு)","v.match":"பொருந்திய உறுப்புகள்","v.fs":"எழுத்து அளவு","v.clicks":"சொடுக்குகள்","v.pts":"சொடுக்குக்குப் புள்ளிகள்","v.score":"மதிப்பெண்","v.age":"தட்டச்சு வயது","v.client":"உலாவிச் சோதனை","v.server":"சேவையகம்","v.colour":"எழுத்து நிறம்","v.ratio":"வேறுபாட்டு விகிதம்","v.size":"எழுத்து அளவு",
  "c.wire":"சட்ட வரைவு","c.dom":"DO⁠M மரம்","c.els":"{e} உறுப்புகள் ({n} பட்டியல் உருப்படிகளுடன்)","c.sem":"பொருளுள்ள குறிகளைப் பயன்படுத்து: he⁠ad⁠er, na⁠v, ma⁠in, fo⁠ot⁠er",
  "c.item0":"பென்சில்கள்","c.item1":"குறிப்பேடு","c.item2":"அளவுகோல்","c.price":"விலை {p}","c.total":"மொத்தம்: {t}","c.matches":"{k} உறுப்புகள் பொருந்தும்","c.wins":"மோதல்: பெரிய (a, b, c) வெல்லும்","c.abc":"a = அடையாளம் · b = வகுப்பு · c = உறுப்பு",
  "c.score":"மதிப்பெண்","c.log":"நிகழ்வுப் பதிவு","c.listen":"நிகழ்வு நடக்கும் ஒவ்வொரு முறையும் கேட்பி இயங்கும்","c.other":"பிற நிகழ்வுகள்: ke⁠yd⁠ow⁠n, mo⁠us⁠eo⁠ve⁠r, in⁠pu⁠t, su⁠bm⁠it",
  "c.form":"முன்பதிவுப் படிவம்","c.name":"பெயர்","c.nmv":"ஆஷா","c.age":"வயது","c.mail":"மின்னஞ்சல்","c.send":"அனுப்பு","c.browser":"உலாவி","c.db":"தரவுத்தளம்","c.reply":"பதில் பக்கம்",
  "c.okmsg":"வயது {v} இரு சோதனைகளையும் கடக்கிறது → முன்பதிவு சேமிப்பு","c.badmsg":"வயது {v} 1–120 சோதனையில் தோல்வி → அனுப்பப்படவில்லை","c.twice":"சேவையகம் மீண்டும் சரிபார்க்கும்: உலாவியை நம்பாதே","c.saved":"சரிபார்த்துச் சேமிப்பு","c.notsent":"உலாவியிலேயே நின்றது",
  "c.sample":"மருத்துவமனை 9 மணிக்குத் திறக்கும்","c.ratio":"வேறுபாடு {c} : 1","c.need3":"பெரிய எழுத்துக்கு 3 : 1 தேவை","c.need45":"சாதாரண எழுத்துக்கு 4.5 : 1 தேவை","c.large":"பெரியது",
  "c.alt":"படங்களுக்குத் திரை வாசிப்பான்களுக்கான மாற்று உரை","c.lab":"ஒவ்வொரு உள்ளீட்டுக்கும் சிட்டை","c.kbd":"அனைத்தும் விசைப்பலகையில் இயங்கும் (தத்தல், உள்ளிடு)","c.col":"நிறம் மட்டுமே ஒரே குறிப்பு அல்ல",
  "c.code":"குறிமுறை (காட்ட மட்டும், இயக்கவில்லை)",
  "t1.m0":"பக்கத்தில் {e} HT⁠ML உறுப்புகள், அவற்றில் {n} பட்டியல் உருப்படிகள், ஐந்து நிலை ஆழம். சட்ட வரைவு அதே பகுதிகளைப் பெட்டிகளாகக் காட்டும்.",
  "t1.m1":"தேர்வி {s} இன் குறிப்புத்தன்மை ({a}), இது {k} உறுப்புகளுடன் பொருந்தும். எழுத்து அளவு விதி {f} px தரும்.",
  "t1.m2":"ஒவ்வொரு சொடுக்கும் கேட்பியை இயக்கும், அது {v} புள்ளிகளைச் சேர்க்கும்: {n} சொடுக்குகளுக்குப் பின் மதிப்பெண் {sc}.",
  "t1.m3":"வயது {v} உலாவிச் சோதனையை (1–120) கடக்கிறது; படிவம் அனுப்பப்படுகிறது, சேவையக உரைநிரல் மீண்டும் சரிபார்த்து முன்பதிவைச் சேமிக்கிறது.","t1.m3x":"வயது {v} 1–120 சோதனையில் தோல்வி, எனவே அனுப்பும் முன்பே உலாவி படிவத்தை நிறுத்துகிறது.",
  "t1.m4":"வேறுபாடு {c} : 1, அளவு {z} px உள்ள சாம்பல் எழுத்து AA வழிகாட்டலை நிறைவு செய்கிறது.","t1.m4x":"வேறுபாடு {c} : 1, அளவு {z} px உள்ள சாம்பல் எழுத்து AA வழிகாட்டலில் தோல்வி: பல வாசகர்களுக்குச் சிரமம்.",
  "t2.m0":"HT⁠ML உறுப்புகள் ஒன்றுக்குள் ஒன்றாக அமைந்து DO⁠M மரத்தை உருவாக்குகின்றன. பொருளுள்ள குறிகள் உலாவிகளுக்கும் திரை வாசிப்பான்களுக்கும் ஒவ்வொரு பகுதியும் என்ன எனச் சொல்லும்.",
  "t2.m1":"CS⁠S விதி = தேர்வி + அறிவிப்புகள். குறிப்புத்தன்மை (அடையாளங்கள், வகுப்புகள், உறுப்புகள்) வரிசையில் ஒப்பிடப்படும்: ஓர் அடையாளம் எத்தனை வகுப்புகளையும் வெல்லும்; சமமெனில் பின்னர் வரும் விதி வெல்லும்.",
  "t2.m2":"ஜாவாஸ்கிரிப்ட் நிகழ்வு சார்ந்தது: கேட்பியைச் சேர்க்கும் செயல்கூறு ஒரு நிகழ்வை (சொடுக்கு, விசை, உள்ளீடு) ஒவ்வொரு முறையும் இயங்கும் செயல்கூறுடன் இணைக்கும்.",
  "t2.m3":"படிவம் பெயர்–மதிப்பு இணைகளை GE⁠T (முகவரியில்) அல்லது PO⁠ST (கோரிக்கையின் உள்ளே) மூலம் அனுப்பும். உலாவிச் சோதனைகள் பயனருக்கு உதவும், ஆனால் சேவையகப் பக்க உரைநிரல் தரவைப் பயன்படுத்தும் முன் மீண்டும் சரிபார்க்க வேண்டும்.",
  "t2.m4":"வேறுபாட்டு விகிதம் = (L₁ + 0.05) ÷ (L₂ + 0.05), இரு நிறங்களின் ஒளிர்வில் இருந்து. சாதாரண எழுத்துக்குக் குறைந்தது 4.5 : 1, பெரிய எழுத்துக்கு 3 : 1 தேவை.",
  "t3.m0":"கேளுங்கள்: HT⁠ML எழுதும் முன் சட்ட வரைவு ஏன்? வழிசெலுத்தலில் பயனர் என்ன எதிர்பார்ப்பார்?",
  "t3.m1":"கேளுங்கள்: .pr⁠ic⁠e, #to⁠ta⁠l இரண்டும் ஒரே உறுப்புக்கு நிறம் தருகின்றன. எது வெல்லும், ஏன்?",
  "t3.m2":"கேளுங்கள்: கேட்பி இருமுறை சேர்க்கப்பட்டால் என்ன ஆகும்? விசை அழுத்தி மதிப்பெண்ணை எப்படிச் சுழியாக்குவது?",
  "t3.m3":"கேளுங்கள்: பயனர் ஜாவாஸ்கிரிப்ட் சோதனைகளை நிறுத்தி வயது 500 அனுப்பினால் சேவையகம் என்ன செய்ய வேண்டும்?",
  "t3.m4":"கேளுங்கள்: பார்வையற்ற பயனர் படத்தில் என்ன உள்ளது என எப்படி அறிவார்? சுட்டியைப் பயன்படுத்த முடியாதவர் படிவத்தை எப்படி அனுப்புவார்?",
  "t4.club":"மன்றங்களும் பள்ளிகளும் பக்கங்களை உருவாக்கும் முன் சட்ட வரைவுகள், பயன்பாட்டுச் சோதனைகளுடன் திட்டமிடுகின்றன.","t4.shop":"கடை இணையதளங்கள் சில வகுப்புத் தேர்விகளால் ஆயிரக்கணக்கான பொருள்களுக்குப் பாணி தருகின்றன.","t4.game":"உலாவி விளையாட்டுகளும் வினாடி வினாக்களும் நிகழ்வுக் கேட்பிகள் மூலம் சொடுக்குகள், விசைகளுக்கு எதிர்வினையாற்றுகின்றன.","t4.clinic":"மருத்துவமனை, ரயில், தேர்வு முன்பதிவுப் படிவங்கள் தரவை உலாவியிலும் மீண்டும் சேவையகத்திலும் சரிபார்க்கின்றன.","t4.access":"பல நாடுகள் பொது இணையதளங்கள் அணுகல்தன்மை வழிகாட்டல்களைப் பின்பற்ற வேண்டும் என்கின்றன.",
  "t5":"பயன்பாட்டுத்தன்மை: பக்கங்கள் கற்க எளிதாக, சீராக, விரைவாகப் பயன்படுத்தக்கூடியதாக இருக்க வேண்டும். உண்மையான பயனர்களுடனும் விசைப்பலகை மட்டும் கொண்டும் சோதிக்கவும்.",
  "q1.m0":"பலகையில்: பக்கத்தில் ht⁠ml, he⁠ad, ti⁠tl⁠e, bo⁠dy, he⁠ad⁠er, h1, na⁠v, ma⁠in, ul, fo⁠ot⁠er, {n} பட்டியல் உருப்படிகள் உள்ளன. மொத்தம் எத்தனை உறுப்புகள்?","s1.m0a":"நிலையான உறுப்புகள்: 10","s1.m0b":"10 + {n} பட்டியல் உருப்படிகள் = {e}",
  "q1.m1":"பலகையில்: தேர்வி {s}. அதன் குறிப்புத்தன்மை (அடையாளங்கள், வகுப்புகள், உறுப்புகள்), பக்கத்தின் எத்தனை உறுப்புகளுடன் பொருந்தும் எனக் காண்க.","s1.m1a":"அடையாளங்கள், வகுப்புகள், உறுப்புப் பெயர்களை எண்ணு: ({a})","s1.m1b":"பொருந்திய உறுப்புகள்: {k}",
  "q1.m2":"பலகையில்: சொடுக்குக் கேட்பி ஒவ்வொரு முறையும் {v} புள்ளிகள் சேர்க்கும். பொத்தான் {n} முறை அழுத்தப்பட்டது. மதிப்பெண் என்ன?","s1.m2a":"கேட்பி ஒவ்வொரு சொடுக்குக்கும் ஒருமுறை இயங்கும்",
  "q1.m3":"பலகையில்: முன்பதிவுப் படிவத்தில் வயதுக்குக் குறைந்தது 1, அதிகம் 120; சேவையக உரைநிரல் அதே வரம்பைச் சரிபார்க்கும். பயனர் {v} தட்டச்சு செய்கிறார். என்ன நிகழும்?","s1.m3a":"1 ≤ {v} ≤ 120 ஆ?","s1.m3b":"ஆம்: அனுப்பப்பட்டது, சேவையகத்தில் மீண்டும் சரிபார்ப்பு, சேமிப்பு","s1.m3c":"இல்லை: உலாவி அனுப்ப மறுக்கும்; சேவையகமும் மறுக்கும்",
  "q1.m4":"பலகையில்: வெள்ளையின் மேல் {h} நிற எழுத்து, {z} px. வேறுபாட்டு விகிதம் கண்டு AA நிறைவாகிறதா எனக் கூறுக.","s1.m4a":"விகிதம் = 1.05 ÷ (L + 0.05) = {c}","s1.m4l":"பெரிய எழுத்து: AA க்கு 3 : 1 தேவை","s1.m4n":"சாதாரண எழுத்து: AA க்கு 4.5 : 1 தேவை",
  "q2":"இரு விதிகள் ஒரே இணைப்புக்குப் பாணி தருகின்றன: {a}, {b}. எது வெல்லும்?","s2":"முதலில் அடையாளங்கள், பின் வகுப்புகள், பின் உறுப்புகளை ஒப்பிடு",
  "q3":"வினாடி வினாப் பொத்தான் சொடுக்குக்கு {k} புள்ளிகள் சேர்க்கும். ஒருவர் {c} முறை அழுத்துகிறார், பின் விசைக் கையாளி {r} சொடுக்குகளைத் திரும்பப் பெறுகிறது. இறுதி மதிப்பெண்?","s3":"{r} திரும்பப் பெறல்: ({c} − {r}) × புள்ளிகள் = {x}",
  "q4":"வெள்ளையின் மேல் சாம்பல் எழுத்து {h} காட்டப்படுகிறது. வேறுபாட்டு விகிதம் காண்க. சாதாரண எழுத்துக்குப் போதுமா?","s4a":"விகிதம் = {c} : 1","s4y":"≥ 4.5 : 1 → AA நிறைவு","s4n":"< 4.5 : 1 → AA தோல்வி",
  "q5":"படிவத்தில் தட்டச்சு செய்த வயதுகள்: {l}. விதி 1 முதல் 120. எவை ஏற்கப்படும், சேவையகம் ஏன் மீண்டும் சரிபார்க்க வேண்டும்?","s5a":"ஒவ்வொரு மதிப்பையும் 1 ≤ வயது ≤ 120 உடன் சரிபார்","s5b":"உலாவிச் சோதனைகளை நிறுத்தலாம், எனவே சேவையகம் அவற்றை மீண்டும் செய்யும்"
 },
 kn:{
  "name":"ವೆಬ್ ಅಭಿವೃದ್ಧಿ: HT⁠ML, CS⁠S, ಜಾವಾಸ್ಕ್ರಿಪ್ಟ್ ಘಟನೆಗಳು, ನಮೂನೆಗಳು, ಸುಲಭಲಭ್ಯತೆ",
  "fsub":"HT⁠ML ರಚನೆ ಕೊಡುತ್ತದೆ, CS⁠S ಶೈಲಿ ಕೊಡುತ್ತದೆ, ಜಾವಾಸ್ಕ್ರಿಪ್ಟ್ ಘಟನೆಗಳಿಗೆ ಸ್ಪಂದಿಸುತ್ತದೆ, ನಮೂನೆಗಳು ಸರ್ವರ್‌ಗೆ ದತ್ತಾಂಶ ಕಳಿಸುತ್ತವೆ, ಒಳ್ಳೆಯ ಪುಟಗಳು ಎಲ್ಲರಿಗೂ ಕೆಲಸ ಮಾಡುತ್ತವೆ",
  "idea":"ವೆಬ್ ಪುಟ ಪದರಗಳಲ್ಲಿ ನಿರ್ಮಾಣವಾಗುತ್ತದೆ. HT⁠ML ಅಂಶಗಳು ರಚನೆ ಕೊಡುತ್ತವೆ (ಶೀರ್ಷಿಕೆ, ಸಂಚಾರ ಪಟ್ಟಿ, ಮುಖ್ಯ ಭಾಗ, ಅಡಿಟಿಪ್ಪಣಿ); ವಿನ್ಯಾಸಕರು ಇದನ್ನು ಮೊದಲು ಚೌಕಟ್ಟು ಚಿತ್ರವಾಗಿ (ವೈರ್‌ಫ್ರೇಮ್) ಬಿಡಿಸುತ್ತಾರೆ. CS⁠S ನಿಯಮಗಳು ಆಯ್ಕೆಗಾರರಿಂದ (ಅಂಶ, .ವರ್ಗ, #ಗುರುತು) ಅಂಶಗಳನ್ನು ಆರಿಸಿ ಶೈಲಿ ಕೊಡುತ್ತವೆ; ನಿಯಮಗಳು ಡಿಕ್ಕಿಯಾದರೆ ಹೆಚ್ಚು ನಿರ್ದಿಷ್ಟ ಆಯ್ಕೆಗಾರ ಗೆಲ್ಲುತ್ತದೆ. ಜಾವಾಸ್ಕ್ರಿಪ್ಟ್ ಕ್ಲಿಕ್, ಕೀಲಿ ಒತ್ತುವಿಕೆಯಂತಹ ಘಟನೆಗಳನ್ನು ಆಲಿಸಿ ವರ್ತನೆ ಸೇರಿಸುತ್ತದೆ. ನಮೂನೆ ದತ್ತಾಂಶವನ್ನು ಸರ್ವರ್‌ಗೆ ಕಳಿಸುತ್ತದೆ; ಅಲ್ಲಿ ಸರ್ವರ್-ಬದಿಯ ಸ್ಕ್ರಿಪ್ಟ್ (ಉದಾ. PH⁠P) ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸುತ್ತದೆ. ಸುಲಭಲಭ್ಯತೆ ಎಂದರೆ ಎಲ್ಲರೂ ಪುಟ ಬಳಸಬಲ್ಲರು: ಪರ್ಯಾಯ ಪಠ್ಯ, ಲೇಬಲ್‌ಗಳು, ಕೀಲಿಮಣೆ ಬಳಕೆ, ಸಾಕಷ್ಟು ಬಣ್ಣ ವ್ಯತ್ಯಾಸ.",
  "p.m":"ತೋರಿಸುವ ವಿಚಾರ","p.n":"ವಸ್ತುಗಳು / ನಿಯಮ / ಕ್ಲಿಕ್‌ಗಳು / ಕ್ಷೇತ್ರಗಳು / ಗಾತ್ರ ಹಂತ","p.v":"ಮೌಲ್ಯ (ಅಕ್ಷರ px, ಅಂಕಗಳು, ವಯಸ್ಸು, ಬೂದು ಮಟ್ಟ)",
  "ex.club":"🏫 HT⁠ML ರಚನೆ: ಶಾಲಾ ಕ್ಲಬ್ ಪುಟ","ex.shop":"🛒 CS⁠S ಆಯ್ಕೆಗಾರರು: ಅಂಗಡಿ ಪುಟ","ex.game":"🎮 ಜಾವಾಸ್ಕ್ರಿಪ್ಟ್ ಘಟನೆಗಳು: ಆಟದ ಬಟನ್","ex.clinic":"🏥 ನಮೂನೆ ಮತ್ತು ಸರ್ವರ್: ಚಿಕಿತ್ಸಾಲಯ ಕಾಯ್ದಿರಿಸುವಿಕೆ","ex.access":"♿ ಸುಲಭಲಭ್ಯತೆ: ಓದಬಲ್ಲ ಪಠ್ಯ",
  "v.items":"ಪಟ್ಟಿಯ ವಸ್ತುಗಳು","v.els":"HT⁠ML ಅಂಶಗಳು","v.depth":"ವೃಕ್ಷದ ಆಳ","v.sel":"ಆಯ್ಕೆಗಾರ","v.spec":"ನಿರ್ದಿಷ್ಟತೆ (ಗುರುತು, ವರ್ಗ, ಅಂಶ)","v.match":"ಹೊಂದಿದ ಅಂಶಗಳು","v.fs":"ಅಕ್ಷರ ಗಾತ್ರ","v.clicks":"ಕ್ಲಿಕ್‌ಗಳು","v.pts":"ಕ್ಲಿಕ್‌ಗೆ ಅಂಕಗಳು","v.score":"ಸ್ಕೋರ್","v.age":"ಟೈಪ್ ಮಾಡಿದ ವಯಸ್ಸು","v.client":"ಬ್ರೌಸರ್ ಪರಿಶೀಲನೆ","v.server":"ಸರ್ವರ್","v.colour":"ಪಠ್ಯದ ಬಣ್ಣ","v.ratio":"ವ್ಯತ್ಯಾಸ ಅನುಪಾತ","v.size":"ಪಠ್ಯ ಗಾತ್ರ",
  "c.wire":"ಚೌಕಟ್ಟು ಚಿತ್ರ","c.dom":"DO⁠M ವೃಕ್ಷ","c.els":"{e} ಅಂಶಗಳು ({n} ಪಟ್ಟಿ ವಸ್ತುಗಳೊಂದಿಗೆ)","c.sem":"ಅರ್ಥಪೂರ್ಣ ಟ್ಯಾಗ್ ಬಳಸಿ: he⁠ad⁠er, na⁠v, ma⁠in, fo⁠ot⁠er",
  "c.item0":"ಪೆನ್ಸಿಲ್‌ಗಳು","c.item1":"ನೋಟ್‌ಬುಕ್","c.item2":"ಅಳತೆಪಟ್ಟಿ","c.price":"ಬೆಲೆ {p}","c.total":"ಒಟ್ಟು: {t}","c.matches":"{k} ಅಂಶಗಳು ಹೊಂದುತ್ತವೆ","c.wins":"ಡಿಕ್ಕಿ: ದೊಡ್ಡ (a, b, c) ಗೆಲ್ಲುತ್ತದೆ","c.abc":"a = ಗುರುತು · b = ವರ್ಗ · c = ಅಂಶ",
  "c.score":"ಸ್ಕೋರ್","c.log":"ಘಟನೆಗಳ ದಾಖಲೆ","c.listen":"ಘಟನೆ ನಡೆದ ಪ್ರತಿ ಬಾರಿ ಆಲಿಸುವ ಫಂಕ್ಷನ್ ಚಲಿಸುತ್ತದೆ","c.other":"ಇತರ ಘಟನೆಗಳು: ke⁠yd⁠ow⁠n, mo⁠us⁠eo⁠ve⁠r, in⁠pu⁠t, su⁠bm⁠it",
  "c.form":"ಕಾಯ್ದಿರಿಸುವ ನಮೂನೆ","c.name":"ಹೆಸರು","c.nmv":"ಆಶಾ","c.age":"ವಯಸ್ಸು","c.mail":"ಇಮೇಲ್","c.send":"ಕಳಿಸು","c.browser":"ಬ್ರೌಸರ್","c.db":"ಡೇಟಾಬೇಸ್","c.reply":"ಉತ್ತರ ಪುಟ",
  "c.okmsg":"ವಯಸ್ಸು {v} ಎರಡೂ ಪರಿಶೀಲನೆ ದಾಟಿದೆ → ಕಾಯ್ದಿರಿಸುವಿಕೆ ಸಂಗ್ರಹ","c.badmsg":"ವಯಸ್ಸು {v} 1–120 ಪರಿಶೀಲನೆಯಲ್ಲಿ ವಿಫಲ → ಕಳಿಸಿಲ್ಲ","c.twice":"ಸರ್ವರ್ ಮತ್ತೆ ಪರಿಶೀಲಿಸುತ್ತದೆ: ಬ್ರೌಸರ್ ಅನ್ನು ನಂಬಬೇಡಿ","c.saved":"ಪರಿಶೀಲಿಸಿ ಸಂಗ್ರಹ","c.notsent":"ಬ್ರೌಸರ್‌ನಲ್ಲೇ ನಿಂತಿತು",
  "c.sample":"ಚಿಕಿತ್ಸಾಲಯ 9 ಕ್ಕೆ ತೆರೆಯುತ್ತದೆ","c.ratio":"ವ್ಯತ್ಯಾಸ {c} : 1","c.need3":"ದೊಡ್ಡ ಪಠ್ಯಕ್ಕೆ 3 : 1 ಬೇಕು","c.need45":"ಸಾಮಾನ್ಯ ಪಠ್ಯಕ್ಕೆ 4.5 : 1 ಬೇಕು","c.large":"ದೊಡ್ಡದು",
  "c.alt":"ಚಿತ್ರಗಳಿಗೆ ಪರದೆ ಓದುಗರಿಗಾಗಿ ಪರ್ಯಾಯ ಪಠ್ಯ","c.lab":"ಪ್ರತಿ ಇನ್‌ಪುಟ್‌ಗೆ ಲೇಬಲ್","c.kbd":"ಎಲ್ಲವೂ ಕೀಲಿಮಣೆಯಿಂದ ಕೆಲಸ ಮಾಡುತ್ತದೆ (ಟ್ಯಾಬ್, ಎಂಟರ್)","c.col":"ಬಣ್ಣ ಒಂದೇ ಸುಳಿವು ಅಲ್ಲ",
  "c.code":"ಕೋಡ್ (ತೋರಿಸಲು ಮಾತ್ರ, ಚಲಾಯಿಸಿಲ್ಲ)",
  "t1.m0":"ಪುಟದಲ್ಲಿ {e} HT⁠ML ಅಂಶಗಳು, ಅವುಗಳಲ್ಲಿ {n} ಪಟ್ಟಿ ವಸ್ತುಗಳು, ಐದು ಹಂತದ ಆಳ. ಚೌಕಟ್ಟು ಚಿತ್ರ ಅದೇ ಭಾಗಗಳನ್ನು ಪೆಟ್ಟಿಗೆಗಳಾಗಿ ತೋರಿಸುತ್ತದೆ.",
  "t1.m1":"ಆಯ್ಕೆಗಾರ {s} ನ ನಿರ್ದಿಷ್ಟತೆ ({a}), ಇದು {k} ಅಂಶಗಳಿಗೆ ಹೊಂದುತ್ತದೆ. ಅಕ್ಷರ ಗಾತ್ರ ನಿಯಮ {f} px ಕೊಡುತ್ತದೆ.",
  "t1.m2":"ಪ್ರತಿ ಕ್ಲಿಕ್ ಆಲಿಸುವ ಫಂಕ್ಷನ್ ಚಲಾಯಿಸುತ್ತದೆ, ಅದು {v} ಅಂಕ ಸೇರಿಸುತ್ತದೆ: {n} ಕ್ಲಿಕ್‌ಗಳ ನಂತರ ಸ್ಕೋರ್ {sc}.",
  "t1.m3":"ವಯಸ್ಸು {v} ಬ್ರೌಸರ್ ಪರಿಶೀಲನೆ (1–120) ದಾಟುತ್ತದೆ; ನಮೂನೆ ಕಳಿಸಲಾಗುತ್ತದೆ, ಸರ್ವರ್ ಸ್ಕ್ರಿಪ್ಟ್ ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ ಕಾಯ್ದಿರಿಸುವಿಕೆ ಸಂಗ್ರಹಿಸುತ್ತದೆ.","t1.m3x":"ವಯಸ್ಸು {v} 1–120 ಪರಿಶೀಲನೆಯಲ್ಲಿ ವಿಫಲ, ಆದ್ದರಿಂದ ಕಳಿಸುವ ಮೊದಲೇ ಬ್ರೌಸರ್ ನಮೂನೆ ತಡೆಯುತ್ತದೆ.",
  "t1.m4":"ವ್ಯತ್ಯಾಸ {c} : 1, ಗಾತ್ರ {z} px ಇರುವ ಬೂದು ಪಠ್ಯ AA ಮಾರ್ಗಸೂಚಿ ಪೂರೈಸುತ್ತದೆ.","t1.m4x":"ವ್ಯತ್ಯಾಸ {c} : 1, ಗಾತ್ರ {z} px ಇರುವ ಬೂದು ಪಠ್ಯ AA ಮಾರ್ಗಸೂಚಿಯಲ್ಲಿ ವಿಫಲ: ಹಲವು ಓದುಗರಿಗೆ ಕಷ್ಟ.",
  "t2.m0":"HT⁠ML ಅಂಶಗಳು ಒಂದರೊಳಗೊಂದು ಗೂಡಾಗಿ DO⁠M ವೃಕ್ಷ ರಚಿಸುತ್ತವೆ. ಅರ್ಥಪೂರ್ಣ ಟ್ಯಾಗ್‌ಗಳು ಬ್ರೌಸರ್, ಪರದೆ ಓದುಗರಿಗೆ ಪ್ರತಿ ಭಾಗ ಏನು ಎಂದು ಹೇಳುತ್ತವೆ.",
  "t2.m1":"CS⁠S ನಿಯಮ = ಆಯ್ಕೆಗಾರ + ಘೋಷಣೆಗಳು. ನಿರ್ದಿಷ್ಟತೆಯನ್ನು (ಗುರುತುಗಳು, ವರ್ಗಗಳು, ಅಂಶಗಳು) ಕ್ರಮದಲ್ಲಿ ಹೋಲಿಸುತ್ತಾರೆ: ಒಂದು ಗುರುತು ಎಷ್ಟೇ ವರ್ಗಗಳನ್ನು ಗೆಲ್ಲುತ್ತದೆ; ಸಮವಾದರೆ ನಂತರದ ನಿಯಮ ಗೆಲ್ಲುತ್ತದೆ.",
  "t2.m2":"ಜಾವಾಸ್ಕ್ರಿಪ್ಟ್ ಘಟನಾ ಆಧಾರಿತ: ಆಲಿಸುವವನನ್ನು ಸೇರಿಸುವ ಫಂಕ್ಷನ್ ಒಂದು ಘಟನೆಯನ್ನು (ಕ್ಲಿಕ್, ಕೀಲಿ, ಇನ್‌ಪುಟ್) ಪ್ರತಿ ಬಾರಿ ಚಲಿಸುವ ಫಂಕ್ಷನ್‌ಗೆ ಜೋಡಿಸುತ್ತದೆ.",
  "t2.m3":"ನಮೂನೆ ಹೆಸರು–ಮೌಲ್ಯ ಜೋಡಿಗಳನ್ನು GE⁠T (ವಿಳಾಸದಲ್ಲಿ) ಅಥವಾ PO⁠ST (ವಿನಂತಿಯ ಒಳಗೆ) ಮೂಲಕ ಕಳಿಸುತ್ತದೆ. ಬ್ರೌಸರ್ ಪರಿಶೀಲನೆಗಳು ಬಳಕೆದಾರರಿಗೆ ಸಹಾಯ, ಆದರೆ ಸರ್ವರ್-ಬದಿಯ ಸ್ಕ್ರಿಪ್ಟ್ ದತ್ತಾಂಶ ಬಳಸುವ ಮೊದಲು ಮತ್ತೆ ಪರಿಶೀಲಿಸಬೇಕು.",
  "t2.m4":"ವ್ಯತ್ಯಾಸ ಅನುಪಾತ = (L₁ + 0.05) ÷ (L₂ + 0.05), ಎರಡು ಬಣ್ಣಗಳ ಪ್ರಕಾಶದಿಂದ. ಸಾಮಾನ್ಯ ಪಠ್ಯಕ್ಕೆ ಕನಿಷ್ಠ 4.5 : 1, ದೊಡ್ಡ ಪಠ್ಯಕ್ಕೆ 3 : 1 ಬೇಕು.",
  "t3.m0":"ಕೇಳಿ: HT⁠ML ಬರೆಯುವ ಮೊದಲು ಚೌಕಟ್ಟು ಚಿತ್ರ ಏಕೆ? ಸಂಚಾರ ಪಟ್ಟಿಯಲ್ಲಿ ಬಳಕೆದಾರ ಏನು ನಿರೀಕ್ಷಿಸುತ್ತಾರೆ?",
  "t3.m1":"ಕೇಳಿ: .pr⁠ic⁠e ಮತ್ತು #to⁠ta⁠l ಎರಡೂ ಒಂದೇ ಅಂಶಕ್ಕೆ ಬಣ್ಣ ಕೊಡುತ್ತವೆ. ಯಾವುದು ಗೆಲ್ಲುತ್ತದೆ, ಏಕೆ?",
  "t3.m2":"ಕೇಳಿ: ಆಲಿಸುವವನನ್ನು ಎರಡು ಬಾರಿ ಸೇರಿಸಿದರೆ ಏನಾಗುತ್ತದೆ? ಕೀಲಿ ಒತ್ತಿ ಸ್ಕೋರ್ ಸೊನ್ನೆ ಮಾಡುವುದು ಹೇಗೆ?",
  "t3.m3":"ಕೇಳಿ: ಬಳಕೆದಾರ ಜಾವಾಸ್ಕ್ರಿಪ್ಟ್ ಪರಿಶೀಲನೆ ನಿಲ್ಲಿಸಿ ವಯಸ್ಸು 500 ಕಳಿಸಿದರೆ ಸರ್ವರ್ ಏನು ಮಾಡಬೇಕು?",
  "t3.m4":"ಕೇಳಿ: ದೃಷ್ಟಿಹೀನ ಬಳಕೆದಾರರಿಗೆ ಚಿತ್ರದಲ್ಲಿ ಏನಿದೆ ಎಂದು ಹೇಗೆ ತಿಳಿಯುತ್ತದೆ? ಮೌಸ್ ಬಳಸಲಾಗದವರು ನಮೂನೆ ಹೇಗೆ ಕಳಿಸುತ್ತಾರೆ?",
  "t4.club":"ಕ್ಲಬ್‌ಗಳು, ಶಾಲೆಗಳು ಪುಟ ನಿರ್ಮಿಸುವ ಮೊದಲು ಚೌಕಟ್ಟು ಚಿತ್ರ, ಬಳಕೆ ಪರೀಕ್ಷೆಗಳೊಂದಿಗೆ ಯೋಜಿಸುತ್ತವೆ.","t4.shop":"ಅಂಗಡಿ ಜಾಲತಾಣಗಳು ಕೆಲವು ವರ್ಗ ಆಯ್ಕೆಗಾರರಿಂದ ಸಾವಿರಾರು ಉತ್ಪನ್ನಗಳಿಗೆ ಶೈಲಿ ಕೊಡುತ್ತವೆ.","t4.game":"ಬ್ರೌಸರ್ ಆಟಗಳು, ರಸಪ್ರಶ್ನೆಗಳು ಘಟನೆ ಆಲಿಸುವವರ ಮೂಲಕ ಕ್ಲಿಕ್, ಕೀಲಿಗಳಿಗೆ ಸ್ಪಂದಿಸುತ್ತವೆ.","t4.clinic":"ಚಿಕಿತ್ಸಾಲಯ, ರೈಲು, ಪರೀಕ್ಷೆಯ ಕಾಯ್ದಿರಿಸುವ ನಮೂನೆಗಳು ದತ್ತಾಂಶವನ್ನು ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮತ್ತು ಮತ್ತೆ ಸರ್ವರ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸುತ್ತವೆ.","t4.access":"ಅನೇಕ ದೇಶಗಳು ಸಾರ್ವಜನಿಕ ಜಾಲತಾಣಗಳು ಸುಲಭಲಭ್ಯತೆ ಮಾರ್ಗಸೂಚಿ ಪಾಲಿಸಬೇಕೆಂದು ಬಯಸುತ್ತವೆ.",
  "t5":"ಬಳಕೆಸುಲಭತೆ: ಪುಟಗಳು ಕಲಿಯಲು ಸುಲಭ, ಏಕರೂಪ, ಬೇಗ ಬಳಸಬಲ್ಲವಾಗಿರಬೇಕು. ನಿಜವಾದ ಬಳಕೆದಾರರೊಂದಿಗೆ ಮತ್ತು ಕೇವಲ ಕೀಲಿಮಣೆಯಿಂದ ಪರೀಕ್ಷಿಸಿ.",
  "q1.m0":"ಫಲಕದಲ್ಲಿ: ಪುಟದಲ್ಲಿ ht⁠ml, he⁠ad, ti⁠tl⁠e, bo⁠dy, he⁠ad⁠er, h1, na⁠v, ma⁠in, ul, fo⁠ot⁠er ಮತ್ತು {n} ಪಟ್ಟಿ ವಸ್ತುಗಳಿವೆ. ಒಟ್ಟು ಎಷ್ಟು ಅಂಶಗಳು?","s1.m0a":"ಸ್ಥಿರ ಅಂಶಗಳು: 10","s1.m0b":"10 + {n} ಪಟ್ಟಿ ವಸ್ತುಗಳು = {e}",
  "q1.m1":"ಫಲಕದಲ್ಲಿ: ಆಯ್ಕೆಗಾರ {s}. ಅದರ ನಿರ್ದಿಷ್ಟತೆ (ಗುರುತುಗಳು, ವರ್ಗಗಳು, ಅಂಶಗಳು) ಮತ್ತು ಪುಟದ ಎಷ್ಟು ಅಂಶಗಳಿಗೆ ಹೊಂದುತ್ತದೆ ಎಂದು ಕಂಡುಹಿಡಿಯಿರಿ.","s1.m1a":"ಗುರುತುಗಳು, ವರ್ಗಗಳು, ಅಂಶ ಹೆಸರುಗಳನ್ನು ಎಣಿಸಿ: ({a})","s1.m1b":"ಹೊಂದಿದ ಅಂಶಗಳು: {k}",
  "q1.m2":"ಫಲಕದಲ್ಲಿ: ಕ್ಲಿಕ್ ಆಲಿಸುವವನು ಪ್ರತಿ ಬಾರಿ {v} ಅಂಕ ಸೇರಿಸುತ್ತಾನೆ. ಬಟನ್ ಅನ್ನು {n} ಬಾರಿ ಒತ್ತಲಾಗಿದೆ. ಸ್ಕೋರ್ ಎಷ್ಟು?","s1.m2a":"ಆಲಿಸುವವನು ಪ್ರತಿ ಕ್ಲಿಕ್‌ಗೆ ಒಮ್ಮೆ ಚಲಿಸುತ್ತಾನೆ",
  "q1.m3":"ಫಲಕದಲ್ಲಿ: ಕಾಯ್ದಿರಿಸುವ ನಮೂನೆಯಲ್ಲಿ ವಯಸ್ಸಿಗೆ ಕನಿಷ್ಠ 1, ಗರಿಷ್ಠ 120; ಸರ್ವರ್ ಸ್ಕ್ರಿಪ್ಟ್ ಅದೇ ವ್ಯಾಪ್ತಿ ಪರಿಶೀಲಿಸುತ್ತದೆ. ಬಳಕೆದಾರ {v} ಟೈಪ್ ಮಾಡುತ್ತಾರೆ. ಏನಾಗುತ್ತದೆ?","s1.m3a":"1 ≤ {v} ≤ 120 ಆಗಿದೆಯೇ?","s1.m3b":"ಹೌದು: ಕಳಿಸಲಾಯಿತು, ಸರ್ವರ್‌ನಲ್ಲಿ ಮತ್ತೆ ಪರಿಶೀಲನೆ, ಸಂಗ್ರಹ","s1.m3c":"ಇಲ್ಲ: ಬ್ರೌಸರ್ ಕಳಿಸಲು ನಿರಾಕರಿಸುತ್ತದೆ; ಸರ್ವರ್ ಕೂಡ ನಿರಾಕರಿಸುತ್ತಿತ್ತು",
  "q1.m4":"ಫಲಕದಲ್ಲಿ: ಬಿಳಿಯ ಮೇಲೆ {h} ಬಣ್ಣದ ಪಠ್ಯ, {z} px. ವ್ಯತ್ಯಾಸ ಅನುಪಾತ ಕಂಡು AA ಪೂರೈಸುತ್ತದೆಯೇ ಹೇಳಿ.","s1.m4a":"ಅನುಪಾತ = 1.05 ÷ (L + 0.05) = {c}","s1.m4l":"ದೊಡ್ಡ ಪಠ್ಯ: AA ಗೆ 3 : 1 ಬೇಕು","s1.m4n":"ಸಾಮಾನ್ಯ ಪಠ್ಯ: AA ಗೆ 4.5 : 1 ಬೇಕು",
  "q2":"ಎರಡು ನಿಯಮಗಳು ಒಂದೇ ಕೊಂಡಿಗೆ ಶೈಲಿ ಕೊಡುತ್ತವೆ: {a}, {b}. ಯಾವುದು ಗೆಲ್ಲುತ್ತದೆ?","s2":"ಮೊದಲು ಗುರುತುಗಳು, ನಂತರ ವರ್ಗಗಳು, ನಂತರ ಅಂಶಗಳನ್ನು ಹೋಲಿಸಿ",
  "q3":"ರಸಪ್ರಶ್ನೆ ಬಟನ್ ಕ್ಲಿಕ್‌ಗೆ {k} ಅಂಕ ಸೇರಿಸುತ್ತದೆ. ಆಟಗಾರ {c} ಬಾರಿ ಒತ್ತುತ್ತಾನೆ, ನಂತರ ಕೀಲಿ ನಿರ್ವಾಹಕ {r} ಕ್ಲಿಕ್‌ಗಳನ್ನು ರದ್ದು ಮಾಡುತ್ತದೆ. ಅಂತಿಮ ಸ್ಕೋರ್?","s3":"{r} ರದ್ದು: ({c} − {r}) × ಅಂಕಗಳು = {x}",
  "q4":"ಬಿಳಿಯ ಮೇಲೆ ಬೂದು ಪಠ್ಯ {h} ತೋರಿಸಲಾಗಿದೆ. ವ್ಯತ್ಯಾಸ ಅನುಪಾತ ಕಂಡುಹಿಡಿಯಿರಿ. ಸಾಮಾನ್ಯ ಪಠ್ಯಕ್ಕೆ ಸಾಕೇ?","s4a":"ಅನುಪಾತ = {c} : 1","s4y":"≥ 4.5 : 1 → AA ಪೂರೈಕೆ","s4n":"< 4.5 : 1 → AA ವಿಫಲ",
  "q5":"ನಮೂನೆಯಲ್ಲಿ ಟೈಪ್ ಮಾಡಿದ ವಯಸ್ಸುಗಳು: {l}. ನಿಯಮ 1 ರಿಂದ 120. ಯಾವುವು ಸ್ವೀಕೃತ, ಸರ್ವರ್ ಮತ್ತೆ ಏಕೆ ಪರಿಶೀಲಿಸಬೇಕು?","s5a":"ಪ್ರತಿ ಮೌಲ್ಯವನ್ನು 1 ≤ ವಯಸ್ಸು ≤ 120 ಜೊತೆ ಪರಿಶೀಲಿಸಿ","s5b":"ಬ್ರೌಸರ್ ಪರಿಶೀಲನೆಗಳನ್ನು ನಿಲ್ಲಿಸಬಹುದು, ಆದ್ದರಿಂದ ಸರ್ವರ್ ಅವನ್ನು ಮತ್ತೆ ಮಾಡುತ್ತದೆ"
 }
},
kw:{
  en:{law:["web development","web design","html","css","javascript","event listener","wireframe","web form","server-side","php","web accessibility","contrast ratio","usability"],
    ex:{club:["school club","web page structure","wireframe","activities"],shop:["css selector","specificity","shop page"],game:["event listener","button clicked","game button","points per click"],clinic:["web form","form validation","booking","server-side php"],access:["accessibility","contrast","alt text","grey text"]},
    param:{n:["items"],v:["value"]}},
  es:{law:["desarrollo web","diseño web","html","css","javascript","formulario web","accesibilidad web","usabilidad"],
    ex:{club:["club escolar","estructura"],shop:["selector","especificidad","tienda"],game:["botón de un juego","pulsado","puntos"],clinic:["formulario","clínica","servidor"],access:["accesibilidad","contraste"]},
    param:{n:["elementos"],v:["valor"]}},
  hi:{law:["वेब विकास","वेब डिज़ाइन","वेब पेज","वेब सुगम्यता","चयनकर्ता","जावास्क्रिप्ट"],
    ex:{club:["स्कूल क्लब","संरचना"],shop:["दुकान","चयनकर्ता","शैली"],game:["खेल का बटन","क्लिक"],clinic:["फ़ॉर्म","क्लिनिक","सर्वर"],access:["सुगम्यता","कंट्रास्ट","विरोध"]},
    param:{n:["वस्तुएँ"],v:["मान"]}},
  te:{law:["వెబ్ అభివృద్ధి","వెబ్ రూపకల్పన","వెబ్ పేజీ","వెబ్ అందుబాటు","జావాస్క్రిప్ట్"],
    ex:{club:["క్లబ్ పేజీ","నిర్మాణం"],shop:["దుకాణ పేజీ","శైలి నియమం"],game:["ఆట బటన్","నొక్కారు"],clinic:["ఫారం","క్లినిక్","సర్వర్"],access:["అందుబాటు","వ్యత్యాసం"]},
    param:{n:["అంశాలు"],v:["విలువ"]}},
  ta:{law:["வலை உருவாக்க","வலை வடிவமைப்பு","வலைப்பக்க","அணுகல்தன்மை","ஜாவாஸ்கிரிப்ட்"],
    ex:{club:["மன்றப் பக்க","அமைப்பு"],shop:["கடைப் பக்க","தேர்வி"],game:["விளையாட்டுப் பொத்தான்","சொடுக்கு"],clinic:["படிவம்","மருத்துவமனை","சேவையக"],access:["அணுகல்தன்மை","எழுத்து வேறுபாடு"]},
    param:{n:["உருப்படிகள்"],v:["மதிப்பு"]}},
  kn:{law:["ವೆಬ್ ಅಭಿವೃದ್ಧಿ","ವೆಬ್ ವಿನ್ಯಾಸ","ವೆಬ್ ಪುಟ","ಸುಲಭಲಭ್ಯತೆ","ಜಾವಾಸ್ಕ್ರಿಪ್ಟ್"],
    ex:{club:["ಕ್ಲಬ್ ಪುಟ","ರಚನೆ"],shop:["ಅಂಗಡಿ ಪುಟ","ಶೈಲಿ ನಿಯಮ"],game:["ಆಟದ ಬಟನ್","ಕ್ಲಿಕ್"],clinic:["ನಮೂನೆ","ಚಿಕಿತ್ಸಾಲಯ","ಸರ್ವರ್"],access:["ಸುಲಭಲಭ್ಯತೆ","ವ್ಯತ್ಯಾಸ"]},
    param:{n:["ವಸ್ತುಗಳು"],v:["ಮೌಲ್ಯ"]}}
}
});
})(window.TB);
