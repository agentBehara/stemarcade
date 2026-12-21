// Linear Equations in One Variable — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='lineq', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const sg=v=>v<0?'− '+fmt(-v):'+ '+fmt(v);
const ax=a=>a===1?'x':a+'x';
const eqs=(a,b,c)=>b===0?`${ax(a)} = ${fmt(c)}`:`${ax(a)} ${sg(b)} = ${fmt(c)}`;
const EQ=/(\d*)\s*[xn]\s*([+\-−])\s*(\d+(?:\.\d+)?)\s*=\s*(\d+(?:\.\d+)?)|(\d+)\s*[xn]\s*=\s*(\d+(?:\.\d+)?)/;
TB.topic({
id:ID, subj:'math', ord:62, short:"ax + b = c",
hint:[],
// a typed equation in one unknown (3x + 5 = 20, 4x = 28) or the words equation / solve / find x: this topic (not y = mx + c, not two unknowns)
route:[{re:'^(?!.*(²|\\^\\s*2))(?:.*?)(\\d*\\s*[xn]\\s*[-+−]\\s*\\d+(\\.\\d+)?\\s*=\\s*\\d|\\d\\s*[xn]\\s*=\\s*\\d)',s:10},
  {re:'^(?!.*(²|\\^\\s*2|quadratic|cuadr|द्विघात|వర్గ|இருபடி|ವರ್ಗ|simultaneous|simultáne|युगपत|two variables|x and y|x e y|x y y))(?:.*?)(equation|ecuaci|समीकरण|సమీకరణ|சமன்பா|ಸಮೀಕರಣ|solve|resuelve|resolver|find x|think of a number)',s:6}],
formula:'ax + b = c  ⇒  x = (c − b) ÷ a',
params:{ a:{l:'p.a',u:'',min:1,max:12,step:1}, b:{l:'p.b',u:'',min:-50,max:250,step:1}, c:{l:'p.c',u:'',min:0,max:500,step:1}, e:{l:'p.e',u:'',min:0,max:12,step:1} },
examples:[
  {id:'sweets',set:{a:3,b:5,c:20,e:0}},
  {id:'age',set:{a:3,b:4,c:40,e:0}},
  {id:'mobile',set:{a:2,b:199,c:239,e:0}},
  {id:'perim',set:{a:2,b:20,c:50,e:0}},
  {id:'plans',set:{a:5,b:200,c:120,e:9}},
  {id:'shops',set:{a:3,b:2,c:5,e:3}}
],
calc(p){ const a=clamp(Math.round(+p.a||1),1,12), b=Math.round(+p.b||0), c=Math.round(+p.c||0), e=clamp(Math.round(+p.e||0),0,12);
  if(e>0){ const k=a-e, R=c-b, x=k?R/k:NaN, kind=k?'one':R===0?'all':'none';
    return {a,b,c,e,k,R,x,kind,two:true,xs:k?fmt(x,2):'—',whole:k?Math.abs(x-Math.round(x))<1e-9:true,eq:`${ax(a)} ${sg(b)} = ${ax(e)} ${sg(c)}`,
      s1:k?`${ax(a)} − ${ax(e)} = ${fmt(c)} ${b<0?'+':'−'} ${fmt(Math.abs(b))} → ${k===1?'':k===-1?'−':k}x = ${fmt(R)}`:`${fmt(b)} = ${fmt(c)}`,s2:k?`x = ${fmt(R)} ÷ ${k<0?'('+k+')':k} = ${fmt(x,2)}`:tx(kind==='all'?'c.all':'c.none')}; }
  const R=c-b, x=R/a;
  return {e:0,two:false,a,b,c,R,x,xs:fmt(x,2),whole:Math.abs(x-Math.round(x))<1e-9,eq:eqs(a,b,c),s1:`${ax(a)} = ${fmt(c)} ${b<0?'+':'−'} ${fmt(Math.abs(b))} = ${fmt(R)}`,s2:`x = ${fmt(R)} ÷ ${a} = ${fmt(x,2)}`}; },
vals(p,r,ex){ if(r.two) return [[tx('v.eq'),r.eq],[tx('v.both'),r.s1],[tx('v.div'),r.s2],[tx('v.x'),r.kind==='one'?r.xs:tx(r.kind==='all'?'c.all':'c.none')]];
  return [[tx('v.eq'),r.eq],[tx(r.b<0?'v.addb':'v.takeb'),r.s1],[tx('v.div'),r.s2],[tx('v.x')+' ('+tx(ex.id+'.x')+')',r.xs+' '+tx(ex.id+'.u')],[tx('v.chk'),`${r.a} × ${r.xs} ${sg(r.b)} = ${fmt(r.a*r.x+r.b,2)}`]]; },
simple(p,r,ex){ const out=[], f=(v,d)=>String(fmt(v,d)).replace('-','−'), a=r.a, b=r.b, c=r.c, ab=f(Math.abs(b)), ng=v=>v<0?'('+f(v)+')':f(v);
  const u=tx(ex.id+'.u'), x=String(r.xs).replace('-','−'), ex1=isFinite(r.x)&&Math.abs(r.x-(+String(r.xs).replace(/,/g,'')))<1e-9, Q=ex1?'=':'≈';
  if(!r.two){
    const st=b<0?null:{sweets:`${a===1?'1 friend gets some':a+' friends each get the same number of'} sweets (x), ${b>0?'and '+ab+' are left over':'with none left over'}. There were ${f(c)} sweets.`,
      age:`${a===1?'A':a+' times a'} child's age (x)${b>0?', plus '+ab+',':''} makes ${f(c)}.`,
      mobile:`A phone bill is ${ab} fixed plus ${a} for each GB of data used (x). The bill is ${f(c)}.`,
      perim:`A frame's ${a===1?'length':a+' lengths'} (x, in cm)${b>0?' plus its widths, '+ab+' cm,':''} make ${f(c)} cm all the way round.`}[ex.id];
    out.push((st?st+' ':'')+`As an equation: <b>${r.eq}</b> (${a===1?'x is the unknown number':a+'x means '+a+' times the unknown x'}).`);
    out.push('An equation is like a <b>balance scale</b>: both sides weigh the same. Do the same thing to both sides and it stays balanced, until x is alone.');
    if(b>0) out.push(`Take ${ab} off both sides: ${f(c)} − ${ab} = ${f(r.R)}, so ${a===1?'x':a+'x'} = ${f(r.R)}.`);
    else if(b<0) out.push(`The left side is ${ab} short, so add ${ab} to both sides: ${f(c)} + ${ab} = ${f(r.R)}, so ${a===1?'x':a+'x'} = ${f(r.R)}.`);
    out.push((a===1?`Only one x, so nothing to share: <b>x = ${x}</b>`:`Share both sides into ${a} equal groups: ${f(r.R)} ÷ ${a} ${Q} <b>${x}</b>, so x = ${x}`)+(ex.id==='sweets'||ex.id==='age'||ex.id==='mobile'||ex.id==='perim'?` ${u}.`:'.')
      +(r.x<0?' A <b>negative</b> answer: the maths works, but the story cannot be true (you cannot have less than nothing).':r.x===0?' Zero: the unknown amount is nothing at all.':!r.whole&&(ex.id==='sweets'||ex.id==='age')?' Not a whole number, so the story cannot work out exactly.':''));
    out.push(`Check: ${a} × ${x} ${b<0?'−':'+'} ${ab} ${Q} ${f(c)}. ✓`); }
  else { const e=r.e, k=r.k;
    const st=ex.id==='plans'&&b>=0&&c>=0?`Plan 1 costs ${ab} to join plus ${a} a month; plan 2 costs ${f(c)} plus ${e} a month. After how many months (x) do they cost the same? `
      :ex.id==='shops'&&b>=0?`Shop 1 charges ${ab} plus ${a} per item; shop 2 charges ${f(c)} plus ${e} per item. For how many items (x) do they cost the same? `:'';
    out.push(st+`As an equation: <b>${r.eq}</b>`+(a>1&&!st?` (${a}x means ${a} times x).`:'.'));
    out.push('An equation is a <b>balance scale</b>. With x on both sides, take the same x\'s and the same plain number off both sides.');
    if(r.kind==='one'){
      out.push(`Take ${e}x and ${ng(b)} off both sides: ${a} − ${e} = ${f(k)} x's are left, and ${f(c)} − ${ng(b)} = ${f(r.R)}. So ${f(k)}x = ${f(r.R)}.`);
      out.push(`Divide both sides by ${ng(k)}: ${f(r.R)} ÷ ${ng(k)} ${Q} <b>${x}</b>, so x = ${x}.`+(ex.id==='plans'||ex.id==='shops'?(r.x>0?` After ${x} ${u} the two cost the same.`:' A zero or negative answer means they never cost the same in real life.'):''));
      out.push(`Check: both sides come to ${a} × ${x} ${b<0?'−':'+'} ${ab} ${Q} ${f(a*r.x+b,2)}. ✓`); }
    else if(r.kind==='none') out.push(`Both sides have ${a} x's, so they cancel and leave ${f(b)} = ${f(c)}, which is never true: <b>no solution</b>.`+(ex.id==='shops'?' The shops add the same each time but start at different prices, so they never match.':''));
    else out.push(`Both sides are exactly the same, so <b>every</b> value of x works: endless solutions.`); }
  out.push(r.two&&r.kind!=='one'?'Try it: move the "x on the right" slider so the two sides have different numbers of x\'s, and one answer appears.':r.two?'Try it: make "x on the right" equal to "number of x\'s" and see the answer become no solution (or every x).':'Try it: change the "other side c" slider and watch the green x answer on the scale change.');
  return out; },
talk(p,r,ex){ const o={eq:r.eq,a:r.a,b:fmt(Math.abs(r.b)),c:fmt(r.c),R:fmt(r.R),x:r.xs,u:tx(ex.id+'.u')};
  if(r.two){ Object.assign(o,{e:r.e,k:r.k,cc:fmt(r.c),bb:fmt(r.b),x:r.xs}); const t4=tx('t4.'+(ex.id==='plans'||ex.id==='shops'?ex.id:'two'),o);
    return [tx(r.kind==='one'?'t1e':r.kind==='all'?'t1all':'t1none',o),tx('t2e',o),tx('t3e',o),t4,tx('t5r')]; }
  return [tx('t1',o),tx(r.b<0?'t2n':'t2p',o),tx(r.whole?'t3':'t3f',o),tx('t4.'+ex.id,o),tx('t5r')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const fin=t>=999, ph=fin?1:(t%9)/9, lift=fin?1:clamp((ph-0.22)/0.2,0,1), split=fin?1:clamp((ph-0.5)/0.2,0,1), done=fin||ph>0.74;
  const tilt=fin?0:0.025*Math.sin(t*2.2)*(1-lift*0.6), px=340, py=150, L=200;
  c.save();
  // stand and beam
  c.fillStyle='#8d6e63'; c.fillRect(px-10,py,20,300); c.fillRect(px-80,py+290,160,16);
  c.save(); c.translate(px,py); c.rotate(tilt); c.fillStyle='#a1887f'; rr(c,-L-10,-8,2*L+20,16,8); c.fill(); c.restore();
  c.fillStyle=THEME.gold; c.beginPath(); c.moveTo(px,py-22); c.lineTo(px-14,py); c.lineTo(px+14,py); c.closePath(); c.fill();
  const end=s=>[px+s*L*Math.cos(tilt),py+s*L*Math.sin(tilt)];
  const pan=(s)=>{ const [ex0,ey0]=end(s), y=ey0+150; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(ex0,ey0); c.lineTo(ex0-80,y); c.moveTo(ex0,ey0); c.lineTo(ex0+80,y); c.stroke();
    c.fillStyle='#78909c'; c.beginPath(); c.ellipse(ex0,y,95,14,0,0,Math.PI); c.fill(); return [ex0,y]; };
  const [lx,ly]=pan(-1), [rx,ry]=pan(1);
  // left pan: a boxes of x (+ the b block, or a balloon for a negative b)
  const n=r.a, per=Math.min(n,6), rows=Math.ceil(n/6), bs=n>6?22:32, keep=split;
  for(let i=0;i<n;i++){ const row=Math.floor(i/6), col=i%6, inRow=row<rows-1?6:n-6*(rows-1), x0=lx-(r.b!==0?40:0)-inRow*(bs+4)/2+col*(bs+4), y0=ly-bs-row*(bs+4)-2;
    c.globalAlpha=i===0?1:1-0.75*keep; c.fillStyle=i===0&&split>0?THEME.good:'#42a5f5'; c.fillRect(x0,y0,bs,bs); c.globalAlpha=1;
    c.fillStyle='#ffffff'; c.font='800 '+(bs-10)+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.globalAlpha=i===0?1:1-0.75*keep; c.fillText('x',x0+bs/2,y0+bs/2+1); c.globalAlpha=1; }
  const bw=r.b!==0?clamp(30+Math.log10(Math.abs(r.b)+1)*22,34,90):0;
  if(r.b>0){ const y0=ly-48-lift*140; c.globalAlpha=1-lift*0.7; c.fillStyle='#ffb300'; rr(c,lx+80-bw/2,y0,bw,46,6); c.fill(); c.fillStyle='#3e2723'; c.font='800 18px '+CF; c.fillText(fmt(r.b),lx+80,y0+24); c.globalAlpha=1; }
  else if(r.b<0){ const by=ly-130-lift*60; c.globalAlpha=1-lift*0.7; c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(lx+80,ly-4); c.lineTo(lx+80,by+30); c.stroke();
    c.fillStyle='#ef5350'; c.beginPath(); c.ellipse(lx+80,by,30,34,0,0,7); c.fill(); c.fillStyle='#ffffff'; c.font='800 17px '+CF; c.fillText(fmt(r.b),lx+80,by); c.globalAlpha=1; }
  // right pan: c, then c − b, then shared into a parts
  const rw=clamp(50+Math.log10(Math.abs(r.c)+1)*30,60,150), val=lift<0.5?r.c:r.R;
  if(split<=0){ c.fillStyle='#ffb300'; rr(c,rx-rw/2,ry-52,rw,50,6); c.fill(); c.fillStyle='#3e2723'; c.font='800 19px '+CF; c.textAlign='center'; c.fillText(fmt(val),rx,ry-26); }
  else { const pw=Math.max(6,rw/n); for(let i=0;i<n;i++){ c.globalAlpha=i===0?1:1-0.75*keep; c.fillStyle=i===0?THEME.good:'#ffb300'; c.fillRect(rx-rw/2+i*pw+(i?2*split:0)*i,ry-52,pw-2,50); } c.globalAlpha=1;
    label(c,r.xs,rx-rw/2+pw/2,ry-74,THEME.good,16); }
  if(r.b!==0&&lift>0&&lift<1){ c.globalAlpha=1-lift; label(c,(r.b>0?'− ':'+ ')+fmt(Math.abs(r.b)),rx+rw/2+40,ry-60-lift*80,THEME.force,17); c.globalAlpha=1; }
  // the equation steps
  label(c,r.eq,px,40,THEME.ink,26);
  readout(c,[r.eq,lift>=1?r.s1:'…',done?r.s2:'…'],40,440);
  if(done) label(c,'x = '+r.xs,px+170,500,THEME.good,24);
  // the example picture (right)
  const cx=800, cy=230;
  if(ex.id==='sweets'){ c.fillStyle='rgba(255,255,255,0.3)'; rr(c,cx-90,cy-120,180,200,30); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=3; c.stroke();
      const cols=['#e91e63','#ffeb3b','#4caf50','#03a9f4','#ff9800'], tot=clamp(Math.round(r.c),0,60);
      for(let i=0;i<tot;i++){ c.fillStyle=cols[i%5]; c.beginPath(); c.arc(cx-70+(i%8)*20,cy+60-Math.floor(i/8)*20,8,0,7); c.fill(); }
      for(let k=0;k<Math.min(r.a,6);k++) person(c,700+k*45,470,0.5,THEME.vel);
      label(c,'🍬 × '+fmt(r.c),cx,cy-145,THEME.gold,18); }
  else if(ex.id==='age'){ person(c,cx-60,430,1.9,THEME.fric); person(c,cx+70,430,1.9*clamp(r.x/Math.max(1,r.c),0.25,1),THEME.vel);
      label(c,fmt(r.c),cx-60,430-215,THEME.fric,18); label(c,'x = '+r.xs,cx+70,Math.max(30,430-215*clamp(r.x/Math.max(1,r.c),0.25,1)),THEME.vel,18); }
  else if(ex.id==='mobile'){ c.fillStyle='#263238'; rr(c,cx-80,cy-160,160,300,22); c.fill(); c.fillStyle='#e3f2fd'; rr(c,cx-68,cy-136,136,250,8); c.fill();
      c.fillStyle='#0d47a1'; c.font='800 16px '+CF; c.textAlign='left'; c.textBaseline='middle';
      c.fillText('📶 '+fmt(r.b),cx-58,cy-100); c.fillText(r.a+' × x',cx-58,cy-60); c.strokeStyle='#0d47a1'; c.beginPath(); c.moveTo(cx-58,cy-35); c.lineTo(cx+58,cy-35); c.stroke();
      c.fillText('= '+fmt(r.c),cx-58,cy-10); c.fillStyle='#1b5e20'; c.fillText(done?'x = '+r.xs:'x = ?',cx-58,cy+40);
      const bars=4; for(let i=0;i<bars;i++){ c.fillStyle=i<=(t*2|0)%bars||fin?'#43a047':'#b0bec5'; c.fillRect(cx+20+i*10,cy+80-i*8,7,10+i*8); } }
  else { const w=clamp(80+r.x*6,80,250), h=110, x0=cx-w/2, y0=cy-h/2; c.fillStyle='rgba(141,110,99,0.25)'; c.fillRect(x0,y0,w,h); c.strokeStyle='#8d6e63'; c.lineWidth=10; c.strokeRect(x0,y0,w,h);
      const k=fin?1:(t%3)/3; c.strokeStyle=THEME.gold; c.lineWidth=4; c.setLineDash([10,8]); c.lineDashOffset=-k*60; c.strokeRect(x0-14,y0-14,w+28,h+28); c.setLineDash([]);
      label(c,'x',cx,y0-36,THEME.vel,18); label(c,'x',cx,y0+h+36,THEME.vel,18); label(c,fmt(r.b/2),x0-40,cy,THEME.fric,16); label(c,fmt(r.b/2),x0+w+40,cy,THEME.fric,16);
      label(c,'P = '+fmt(r.c)+' cm',cx,y0+h+80,THEME.gold,18); }
  c.restore();
},
problems(p,r,ex){
  let cur={from:true,q:tx('q1',{eq:r.eq}),steps:[tx(r.b<0?'s1n':'s1p',{b:fmt(Math.abs(r.b))})+': '+r.s1,tx('s1b',{a:r.a})+': '+r.s2],ans:'x = '+r.xs};
  const a2=rint(2,9), x2=rint(2,15), b2=rint(1,30), c2=a2*x2-b2;
  const q2={q:tx('q2',{eq:`${a2}x − ${b2} = ${c2}`}),steps:[tx('s1n',{b:b2})+`: ${a2}x = ${c2} + ${b2} = ${c2+b2}`,tx('s1b',{a:a2})+`: x = ${c2+b2} ÷ ${a2} = ${x2}`],ans:'x = '+x2};
  const k=rint(2,9), m=rint(1,20), x3=rint(2,20), n=k*x3+m;
  const q3={q:tx('q3',{k,m,n}),steps:[`${k}x + ${m} = ${n}`,`${k}x = ${n} − ${m} = ${n-m}`,`x = ${n-m} ÷ ${k} = ${x3}`],ans:tx('a3',{x:x3})};
  const x4=rint(5,60), S=3*x4+3;
  const q4={q:tx('q4',{S}),steps:[`x + (x + 1) + (x + 2) = ${S}`,`3x + 3 = ${S}  ⇒  3x = ${S-3}  ⇒  x = ${x4}`],ans:`${x4}, ${x4+1}, ${x4+2}`};
  if(r.two) cur=r.kind==='one'?{from:true,q:tx('q1e',{eq:r.eq}),steps:[tx('s1e',{e:r.e}),r.s1,r.s2],ans:'x = '+r.xs}:{from:true,q:tx('q1e',{eq:r.eq}),steps:[tx('s1e',{e:r.e}),r.s1],ans:tx(r.kind==='all'?'c.all':'c.none')};
  const F=pick([['V = IR','R','R = V ÷ I'],['A = lw','w','w = A ÷ l'],['F = 9C/5 + 32','C','C = 5(F − 32)/9'],['P = 2(l + w)','w','w = P/2 − l'],['d = st','t','t = d ÷ s'],['y = mx + c','x','x = (y − c) ÷ m']]);
  const q5={q:tx('q5',{f:F[0],v:F[1]}),steps:[tx('s5a',{v:F[1]}),F[2]],ans:F[2]};
  const Rd=pick([[7,5,9,2],[1,1,3,0],[10,2,6,-1],[5,1,4,-1],[14,2,11,2]]);
  const q6={q:tx('q6',{e:'√(x + '+Rd[0]+') = x − '+Rd[1]}),steps:[tx('s6a'),'x + '+Rd[0]+' = (x − '+Rd[1]+')²  →  x = '+Rd[2]+' '+tx('or')+' x = '+Rd[3],tx('s6c',{g:Rd[2],bad:Rd[3]})],ans:'x = '+Rd[2]};
  // rational equations: multiply by the denominator, solve, throw away a root that makes a denominator 0
  const k7=pick([2,3,4,5,6]);
  const q7={q:tx('q6',{e:`x²/(x − ${k7}) = ${k7*k7}/(x − ${k7})`}),steps:[tx('s7a',{d:`x − ${k7}`,k:k7}),`x² = ${k7*k7}  →  x = ${k7} ${tx('or')} x = −${k7}`,tx('s7c',{bad:k7})],ans:`x = −${k7}`};
  const m8=pick([2,3,4]), q8v=pick([3,4,5,6]), a8=pick([1,2,5]), k8=m8*q8v;
  const q8={q:tx('q6',{e:`${k8}/(x + ${a8}) = ${m8}`}),steps:[`${k8} = ${m8}(x + ${a8})  →  x + ${a8} = ${q8v}`,`x = ${q8v-a8}`,tx('s8c',{x:q8v-a8,a:a8,k:k8,m:m8,d:q8v})],ans:`x = ${q8v-a8}`};
  return [cur,q2,q3,q4,q5,q6,q7,q8]; },
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase().replace(/−/g,'-'), m2=raw.match(/(\d*)\s*x\s*([+-])\s*(\d+)\s*=\s*(\d*)\s*x\s*([+-])\s*(\d+)/);
  if(m2){ const i=m2.index, e=i+m2[0].length; nums.forEach(n=>{ if(n.at>=i-1&&n.at<e) n.kind='used'; });
    setP('a',m2[1]?+m2[1]:1); setP('b',(m2[2]==='+'?1:-1)*(+m2[3])); setP('e',m2[4]?+m2[4]:1); setP('c',(m2[5]==='+'?1:-1)*(+m2[6])); return; }
  const m=raw.match(EQ);
  if(m){ const i=m.index, e=i+m[0].length; nums.forEach(n=>{ if(n.at>=i-1&&n.at<e) n.kind='used'; });
    if(m[3]!=null){ const a=m[1]?+m[1]:1, b=(m[2]==='+'?1:-1)*(+m[3]); setP('a',a); setP('b',b); setP('c',+m[4]); }
    else { setP('a',+m[5]); setP('b',0); setP('c',+m[6]); } setP('e',0); return; }
  const ok=nums.filter(n=>isFinite(n.v)&&n.v>=0); if(!ok.length) return;
  const big=ok.reduce((A,B)=>B.v>A.v?B:A), rest=ok.filter(n=>n!==big).sort((A,B)=>A.v-B.v);
  big.kind='used'; setP('c',big.v);
  if(x.ex&&x.ex.id==='perim'){ setP('a',2); if(rest[0]){ rest[0].kind='used'; setP('b',2*rest[0].v,tx('und.w',{w:fmt(rest[0].v),b:fmt(2*rest[0].v)})); } return; }
  if(rest.length>=2){ rest[0].kind='used'; rest[1].kind='used'; setP('a',rest[0].v); setP('b',rest[1].v); }
  else if(rest[0]){ rest[0].kind='used'; setP('b',rest[0].v); } },
tests:[
  ["en","solve 3x + 5 = 20: sharing sweets among friends","sweets",{"a":3,"b":5,"c":20}],
  ["en","solve 4x = 28","sweets",{"a":4,"b":0,"c":28}],
  ["en","age puzzle equation: 3x + 4 = 40, find my age","age",{"a":3,"b":4,"c":40}],
  ["en","solve for the GB used: mobile bill 2x + 199 = 239","mobile",{"a":2,"b":199,"c":239}],
  ["en","perimeter puzzle equation: rectangle frame width 10 cm, perimeter 50 cm, find the length x","perim",{"a":2,"b":20,"c":50}],
  ["en","solve the equation 5x − 7 = 18","perim",{"a":5,"b":-7,"c":18}],
  ["es","resuelve la ecuación 3x + 5 = 20: repartir caramelos","sweets",{"a":3,"b":5,"c":20}],
  ["es","ecuación de la factura del móvil: 2x + 199 = 239","mobile",{"a":2,"b":199,"c":239}],
  ["hi","समीकरण हल कीजिए: 3x + 4 = 40, उम्र की पहेली","age",{"a":3,"b":4,"c":40}],
  ["hi","मिठाइयाँ बाँटना: 3x + 5 = 20 हल कीजिए","sweets",{"a":3,"b":5,"c":20}],
  ["te","సమీకరణం సాధించండి: మొబైల్ బిల్లు 2x + 199 = 239","mobile",{"a":2,"b":199,"c":239}],
  ["ta","சமன்பாட்டைத் தீர்க்க: சுற்றளவு புதிர் 2x + 20 = 50","perim",{"a":2,"b":20,"c":50}],
  ["kn","ಸಮೀಕರಣ ಬಿಡಿಸಿ: ಸಿಹಿತಿಂಡಿ ಹಂಚಿಕೆ 3x + 5 = 20","sweets",{"a":3,"b":5,"c":20}],
  ["en", "phone plans: 5x + 200 = 9x + 120, when do the plans cost the same?", "plans", {"a": 5, "b": 200, "e": 9, "c": 120}],
  ["en", "two shops: 3x + 2 = 3x + 5, no solution?", "shops", {"a": 3, "b": 2, "e": 3, "c": 5}],
  ["es", "planes de teléfono: 5x + 200 = 9x + 120", "plans", {"a": 5, "b": 200, "e": 9, "c": 120}],
  ["es", "dos tiendas: 3x + 2 = 3x + 5, ¿sin solución?", "shops", {"a": 3, "b": 2, "e": 3, "c": 5}],
  ["hi", "फ़ोन प्लान: 5x + 200 = 9x + 120", "plans", {"a": 5, "b": 200, "e": 9, "c": 120}],
  ["hi", "दो दुकानें: 3x + 2 = 3x + 5, कोई हल नहीं?", "shops", {"a": 3, "b": 2, "e": 3, "c": 5}],
  ["te", "ఫోన్ ప్లాన్లు: 5x + 200 = 9x + 120", "plans", {"a": 5, "b": 200, "e": 9, "c": 120}],
  ["te", "రెండు దుకాణాలు: 3x + 2 = 3x + 5, సాధన లేదు", "shops", {"a": 3, "b": 2, "e": 3, "c": 5}],
  ["ta", "தொலைபேசித் திட்டங்கள்: 5x + 200 = 9x + 120", "plans", {"a": 5, "b": 200, "e": 9, "c": 120}],
  ["ta", "இரு கடைகள்: 3x + 2 = 3x + 5, தீர்வு இல்லையா?", "shops", {"a": 3, "b": 2, "e": 3, "c": 5}],
  ["kn", "ಫೋನ್ ಯೋಜನೆಗಳು: 5x + 200 = 9x + 120", "plans", {"a": 5, "b": 200, "e": 9, "c": 120}],
  ["kn", "ಎರಡು ಅಂಗಡಿಗಳು: 3x + 2 = 3x + 5, ಪರಿಹಾರವಿಲ್ಲವೇ?", "shops", {"a": 3, "b": 2, "e": 3, "c": 5}]
],
i18n:{
 en:{
  "t5r":"Rational equations have x in a denominator, like 12/(x + 2) = 3. Multiply both sides by the denominator, solve, then check: an answer that makes a denominator 0 is extraneous and must be thrown away.",
  "s7a":"Multiply both sides by {d} (allowed only when x ≠ {k})",
  "s7c":"x = {bad} makes the denominator 0, so it is an extraneous solution",
  "s8c":"Check: x + {a} = {d} ≠ 0 and {k} ÷ {d} = {m} ✓",
  "name":"Linear Equations in One Variable",
  "fsub":"a balance: do the same to both sides — take b off both pans, then share both pans into a equal groups",
  "idea":"An equation is a balance. Taking the same amount off both sides, or sharing both sides into the same number of groups, keeps it balanced and leaves x alone.",
  "p.a":"number of x's: a","p.b":"extra amount b","p.c":"other side c",
  "ex.sweets":"🍬 Sharing sweets","ex.age":"🎂 Age puzzle","ex.mobile":"📱 Mobile plan bill","ex.perim":"🖼️ Perimeter puzzle",
  "sweets.x":"sweets each","sweets.u":"sweets","age.x":"child's age","age.u":"years","mobile.x":"data used","mobile.u":"GB","perim.x":"length","perim.u":"cm",
  "v.eq":"equation","v.takeb":"take b off both sides","v.addb":"add the missing amount to both sides","v.div":"share into a groups","v.x":"x","v.chk":"check",
  "t1":"The scale balances: {eq}. Whatever you do to one pan, do exactly the same to the other.",
  "t2p":"Take {b} off both pans: {a}x = {R}. Then share both pans into {a} equal groups: x = {R} ÷ {a} = {x}.",
  "t2n":"The left pan is {b} short, so add {b} to both pans: {a}x = {R}. Then share into {a} equal groups: x = {x}.",
  "t3":"Ask: check by putting x = {x} back into {eq}. Does the left side come to {c}?",
  "t3f":"Ask: x = {x} is not a whole number here. Can the story still be true, or must the numbers change?",
  "t4.sweets":"Real life: sharing equally with some left over is ax + b = c; each friend gets {x} {u}.",
  "t4.age":"Real life: 'three times my age plus four' becomes an equation; the unknown age is {x} {u}.",
  "t4.mobile":"Real life: a bill = fixed charge + rate × use; here the data used is {x} {u}.",
  "t4.perim":"Real life: a missing side can be found from the perimeter; here the length is {x} {u}.",
  "q1":"On the board: solve {eq}.",
  "s1p":"Take {b} from both sides","s1n":"Add {b} to both sides","s1b":"Divide both sides by {a}",
  "q2":"Solve {eq}.",
  "q3":"I think of a number, multiply it by {k} and add {m}. I get {n}. What is my number?","a3":"the number is {x}",
  "q4":"The sum of three consecutive numbers is {S}. Find the numbers.",
  "und.w":"width {w} → two widths = {b}",
  "p.e":"x on the right side (e)",
  "v.both":"x-terms to one side",
  "c.all":"every x works: infinitely many solutions",
  "c.none":"no x works: no solution",
  "t1e":"{eq}: take {e}x from both sides, then solve {k}x = {cc} − ({bb}): x = {x}.",
  "t1all":"{eq}: both sides are exactly the same, so every value of x works (infinitely many solutions).",
  "t1none":"{eq}: the x-terms are the same but the numbers differ, so the two sides can never be equal: no solution.",
  "t2e":"Unknown on both sides: do the same to both sides to bring the x-terms together and the numbers together, keeping the balance level.",
  "t3e":"Ask: what happens when both sides have the same x-term? (No solution, or every x is a solution.)",
  "t4.plans":"Phone plans: the plans cost the same after x = {x} months; after that the cheaper start costs more.",
  "t4.shops":"Two shops that add the same amount each time never meet unless they start at the same price.",
  "t4.two":"Check the answer by putting it back into both sides.",
  "q1e":"On the board: solve {eq}.",
  "s1e":"take {e}x from both sides",
  "q5":"Make {v} the subject of {f}.",
  "s5a":"undo each operation on {v}, in reverse order",
  "q6":"Solve {e} and check every answer.",
  "s6a":"square both sides",
  "s6c":"x = {g} works; x = {bad} gives a negative right side, so it is an extraneous root",
  "or":"or",
  "ex.plans":"📱 Two phone plans (x on both sides)",
  "ex.shops":"🏪 Two shops: no solution?",
  "plans.x":"months",
  "plans.u":"months",
  "shops.x":"items",
  "shops.u":"items"
 },
 es:{
  "t5r":"Las ecuaciones racionales tienen x en un denominador, como 12/(x + 2) = 3. Multiplica ambos lados por el denominador, resuelve y comprueba: una solución que anula un denominador es extraña y se descarta.",
  "s7a":"Multiplica ambos lados por {d} (solo vale si x ≠ {k})",
  "s7c":"x = {bad} anula el denominador: es una solución extraña",
  "s8c":"Comprobación: x + {a} = {d} ≠ 0 y {k} ÷ {d} = {m} ✓",
  "name":"Ecuaciones lineales con una incógnita",
  "fsub":"una balanza: se hace lo mismo en los dos lados — se quita b de ambos platos y luego se reparten ambos en a grupos iguales",
  "idea":"Una ecuación es una balanza. Quitar la misma cantidad de los dos lados, o repartir ambos lados en el mismo número de grupos, la mantiene equilibrada y deja sola la x.",
  "p.a":"cantidad de x: a","p.b":"cantidad extra b","p.c":"otro lado c",
  "ex.sweets":"🍬 Repartir caramelos","ex.age":"🎂 Acertijo de edades","ex.mobile":"📱 Factura del móvil","ex.perim":"🖼️ Acertijo del perímetro",
  "sweets.x":"caramelos por persona","sweets.u":"caramelos","age.x":"edad del niño","age.u":"años","mobile.x":"datos usados","mobile.u":"GB","perim.x":"largo","perim.u":"cm",
  "v.eq":"ecuación","v.takeb":"quitar b de los dos lados","v.addb":"sumar lo que falta a los dos lados","v.div":"repartir en a grupos","v.x":"x","v.chk":"comprobación",
  "t1":"La balanza está equilibrada: {eq}. Lo que se haga en un plato hay que hacerlo igual en el otro.",
  "t2p":"Se quita {b} de los dos platos: {a}x = {R}. Luego se reparten ambos en {a} grupos iguales: x = {R} ÷ {a} = {x}.",
  "t2n":"Al plato izquierdo le faltan {b}, así que se suma {b} a ambos: {a}x = {R}. Luego se reparte en {a} grupos: x = {x}.",
  "t3":"Pregunta: comprueba poniendo x = {x} en {eq}. ¿El lado izquierdo da {c}?",
  "t3f":"Pregunta: aquí x = {x} no es un número entero. ¿Puede ser cierta la historia o hay que cambiar los números?",
  "t4.sweets":"En la vida real: repartir por igual con algunos de sobra es ax + b = c; cada amigo recibe {x} {u}.",
  "t4.age":"En la vida real: «el triple de mi edad más cuatro» se convierte en ecuación; la edad desconocida es {x} {u}.",
  "t4.mobile":"En la vida real: una factura = cuota fija + tarifa × consumo; aquí los datos usados son {x} {u}.",
  "t4.perim":"En la vida real: un lado que falta se halla con el perímetro; aquí el largo es {x} {u}.",
  "q1":"En la pizarra: resuelve {eq}.",
  "s1p":"Se resta {b} en ambos lados","s1n":"Se suma {b} en ambos lados","s1b":"Se dividen ambos lados entre {a}",
  "q2":"Resuelve {eq}.",
  "q3":"Pienso un número, lo multiplico por {k} y le sumo {m}. Obtengo {n}. ¿Qué número pensé?","a3":"el número es {x}",
  "q4":"La suma de tres números consecutivos es {S}. Halla los números.",
  "und.w":"ancho {w} → dos anchos = {b}",
  "p.e":"x del lado derecho (e)",
  "v.both":"términos en x a un lado",
  "c.all":"cualquier x sirve: infinitas soluciones",
  "c.none":"ninguna x sirve: sin solución",
  "t1e":"{eq}: resta {e}x a los dos lados y resuelve {k}x = {cc} − ({bb}): x = {x}.",
  "t1all":"{eq}: los dos lados son idénticos, así que cualquier valor de x sirve (infinitas soluciones).",
  "t1none":"{eq}: los términos en x son iguales pero los números no, así que los lados nunca son iguales: sin solución.",
  "t2e":"Incógnita en los dos lados: haz lo mismo en ambos lados para juntar los términos en x y los números, manteniendo la balanza equilibrada.",
  "t3e":"Pregunta: ¿qué pasa si los dos lados tienen el mismo término en x? (No hay solución, o toda x es solución.)",
  "t4.plans":"Planes de teléfono: cuestan lo mismo a los x = {x} meses; después, el que empieza más barato cuesta más.",
  "t4.shops":"Dos tiendas que suben lo mismo cada vez nunca coinciden, salvo que empiecen en el mismo precio.",
  "t4.two":"Comprueba el resultado poniéndolo en los dos lados.",
  "q1e":"En la pizarra: resuelve {eq}.",
  "s1e":"resta {e}x a los dos lados",
  "q5":"Despeja {v} en {f}.",
  "s5a":"deshaz cada operación sobre {v}, en orden inverso",
  "q6":"Resuelve {e} y comprueba cada solución.",
  "s6a":"eleva al cuadrado los dos lados",
  "s6c":"x = {g} sirve; x = {bad} da un lado derecho negativo, así que es una raíz extraña",
  "or":"o",
  "ex.plans":"📱 Dos planes de teléfono (x en los dos lados)",
  "ex.shops":"🏪 Dos tiendas: ¿sin solución?",
  "plans.x":"meses",
  "plans.u":"meses",
  "shops.x":"artículos",
  "shops.u":"artículos"
 },
 hi:{
  "t5r":"परिमेय समीकरणों में x हर में होता है, जैसे 12/(x + 2) = 3। दोनों ओर हर से गुणा कीजिए, हल कीजिए, फिर जाँचिए: जो उत्तर किसी हर को 0 बना दे वह बाह्य मूल है और उसे छोड़ देना चाहिए।",
  "s7a":"दोनों ओर {d} से गुणा कीजिए (केवल तब जब x ≠ {k})",
  "s7c":"x = {bad} से हर 0 हो जाता है, इसलिए यह बाह्य हल है",
  "s8c":"जाँच: x + {a} = {d} ≠ 0 और {k} ÷ {d} = {m} ✓",
  "name":"एक चर वाले रैखिक समीकरण",
  "fsub":"तराजू: दोनों पक्षों में एक जैसा करें — दोनों पलड़ों से b हटाइए, फिर दोनों को a बराबर समूहों में बाँटिए",
  "idea":"समीकरण एक तराजू है। दोनों पक्षों से बराबर मात्रा हटाने या दोनों को बराबर समूहों में बाँटने से संतुलन बना रहता है और x अकेला रह जाता है।",
  "p.a":"x की संख्या: a","p.b":"अतिरिक्त मात्रा b","p.c":"दूसरा पक्ष c",
  "ex.sweets":"🍬 मिठाइयाँ बाँटना","ex.age":"🎂 उम्र की पहेली","ex.mobile":"📱 मोबाइल प्लान का बिल","ex.perim":"🖼️ परिमाप की पहेली",
  "sweets.x":"हर एक की मिठाइयाँ","sweets.u":"मिठाइयाँ","age.x":"बच्चे की उम्र","age.u":"वर्ष","mobile.x":"उपयोग किया डेटा","mobile.u":"GB","perim.x":"लंबाई","perim.u":"cm",
  "v.eq":"समीकरण","v.takeb":"दोनों पक्षों से b हटाएँ","v.addb":"दोनों पक्षों में कमी जोड़ें","v.div":"a समूहों में बाँटें","v.x":"x","v.chk":"जाँच",
  "t1":"तराजू संतुलित है: {eq}। एक पलड़े में जो करें, दूसरे में भी ठीक वैसा ही करें।",
  "t2p":"दोनों पलड़ों से {b} हटाइए: {a}x = {R}। फिर दोनों को {a} बराबर समूहों में बाँटिए: x = {R} ÷ {a} = {x}।",
  "t2n":"बाएँ पलड़े में {b} कम है, इसलिए दोनों में {b} जोड़िए: {a}x = {R}। फिर {a} बराबर समूह: x = {x}।",
  "t3":"पूछिए: x = {x} को {eq} में रखकर जाँचिए। क्या बायाँ पक्ष {c} आता है?",
  "t3f":"पूछिए: यहाँ x = {x} पूर्ण संख्या नहीं है। क्या कहानी फिर भी सही हो सकती है, या संख्याएँ बदलनी होंगी?",
  "t4.sweets":"वास्तविक जीवन: बराबर बाँटकर कुछ बच जाना ax + b = c है; हर दोस्त को {x} {u} मिलती हैं।",
  "t4.age":"वास्तविक जीवन: 'मेरी उम्र का तीन गुना और चार' एक समीकरण बनता है; अज्ञात उम्र {x} {u} है।",
  "t4.mobile":"वास्तविक जीवन: बिल = निश्चित शुल्क + दर × उपयोग; यहाँ उपयोग किया डेटा {x} {u} है।",
  "t4.perim":"वास्तविक जीवन: परिमाप से छूटी हुई भुजा निकाली जा सकती है; यहाँ लंबाई {x} {u} है।",
  "q1":"बोर्ड पर: {eq} हल कीजिए।",
  "s1p":"दोनों पक्षों से {b} घटाइए","s1n":"दोनों पक्षों में {b} जोड़िए","s1b":"दोनों पक्षों को {a} से भाग दीजिए",
  "q2":"{eq} हल कीजिए।",
  "q3":"मैं एक संख्या सोचता हूँ, उसे {k} से गुणा करके {m} जोड़ता हूँ। मुझे {n} मिलता है। मेरी संख्या क्या है?","a3":"संख्या {x} है",
  "q4":"तीन क्रमागत संख्याओं का योग {S} है। संख्याएँ ज्ञात कीजिए।",
  "und.w":"चौड़ाई {w} → दो चौड़ाइयाँ = {b}",
  "p.e":"दाएँ पक्ष में x (e)",
  "v.both":"x वाले पद एक ओर",
  "c.all":"हर x चलता है: अनंत हल",
  "c.none":"कोई x नहीं चलता: कोई हल नहीं",
  "t1e":"{eq}: दोनों पक्षों से {e}x घटाइए, फिर {k}x = {cc} − ({bb}) हल कीजिए: x = {x}।",
  "t1all":"{eq}: दोनों पक्ष बिल्कुल एक जैसे हैं, इसलिए x का हर मान चलता है (अनंत हल)।",
  "t1none":"{eq}: x वाले पद बराबर हैं पर संख्याएँ अलग, इसलिए दोनों पक्ष कभी बराबर नहीं होंगे: कोई हल नहीं।",
  "t2e":"दोनों पक्षों में अज्ञात: दोनों पक्षों पर एक जैसी क्रिया करके x वाले पद एक ओर और संख्याएँ दूसरी ओर लाइए, तराज़ू संतुलित रखते हुए।",
  "t3e":"पूछिए: दोनों पक्षों में x वाला पद एक जैसा हो तो क्या होगा? (कोई हल नहीं, या हर x हल है।)",
  "t4.plans":"फ़ोन प्लान: x = {x} महीनों पर दोनों का ख़र्च बराबर; उसके बाद सस्ती शुरुआत वाला महँगा पड़ता है।",
  "t4.shops":"हर बार बराबर बढ़ने वाली दो दुकानें तभी बराबर होंगी जब एक ही दाम से शुरू करें।",
  "t4.two":"उत्तर को दोनों पक्षों में रखकर जाँचिए।",
  "q1e":"बोर्ड पर: {eq} हल कीजिए।",
  "s1e":"दोनों पक्षों से {e}x घटाइए",
  "q5":"{f} में {v} को विषय बनाइए।",
  "s5a":"{v} पर हुई हर क्रिया को उलटे क्रम में हटाइए",
  "q6":"{e} हल कीजिए और हर उत्तर जाँचिए।",
  "s6a":"दोनों पक्षों का वर्ग कीजिए",
  "s6c":"x = {g} सही है; x = {bad} से दायाँ पक्ष ऋणात्मक होता है, इसलिए यह बाह्य मूल है",
  "or":"या",
  "ex.plans":"📱 दो फ़ोन प्लान (दोनों ओर x)",
  "ex.shops":"🏪 दो दुकानें: कोई हल नहीं?",
  "plans.x":"महीने",
  "plans.u":"महीने",
  "shops.x":"वस्तुएँ",
  "shops.u":"वस्तुएँ"
 },
 te:{
  "t5r":"అకరణీయ సమీకరణాల్లో x హారంలో ఉంటుంది, ఉదా. 12/(x + 2) = 3. రెండు వైపులా హారంతో గుణించి, సాధించి, సరిచూడండి: ఏదైనా హారాన్ని 0 చేసే జవాబు బాహ్య మూలం, దాన్ని వదిలేయాలి.",
  "s7a":"రెండు వైపులా {d} తో గుణించండి (x ≠ {k} అయినప్పుడే)",
  "s7c":"x = {bad} హారాన్ని 0 చేస్తుంది, కాబట్టి అది బాహ్య సాధన",
  "s8c":"సరిచూడండి: x + {a} = {d} ≠ 0, {k} ÷ {d} = {m} ✓",
  "name":"ఏకచరరాశిలో రేఖీయ సమీకరణాలు",
  "fsub":"త్రాసు: రెండు వైపులా ఒకేలా చేయండి — రెండు పళ్ళాల నుండి b తీసివేసి, తర్వాత రెండింటినీ a సమాన గుంపులుగా పంచండి",
  "idea":"సమీకరణం ఒక త్రాసు. రెండు వైపుల నుండి ఒకే మొత్తం తీసివేసినా, రెండు వైపులా ఒకే సంఖ్య గుంపులుగా పంచినా త్రాసు సమతుల్యంగా ఉంటుంది, x ఒంటరిగా మిగులుతుంది.",
  "p.a":"x ల సంఖ్య: a","p.b":"అదనపు మొత్తం b","p.c":"రెండో వైపు c",
  "ex.sweets":"🍬 మిఠాయిలు పంచడం","ex.age":"🎂 వయస్సు పొడుపు","ex.mobile":"📱 మొబైల్ ప్లాన్ బిల్లు","ex.perim":"🖼️ చుట్టుకొలత పొడుపు",
  "sweets.x":"ఒక్కొక్కరికి మిఠాయిలు","sweets.u":"మిఠాయిలు","age.x":"పిల్లల వయస్సు","age.u":"సంవత్సరాలు","mobile.x":"వాడిన డేటా","mobile.u":"GB","perim.x":"పొడవు","perim.u":"cm",
  "v.eq":"సమీకరణం","v.takeb":"రెండు వైపుల నుండి b తీసివేయండి","v.addb":"తక్కువైన మొత్తం రెండు వైపులా కలపండి","v.div":"a గుంపులుగా పంచండి","v.x":"x","v.chk":"సరిచూడటం",
  "t1":"త్రాసు సమతుల్యంగా ఉంది: {eq}. ఒక పళ్ళెంలో ఏం చేసినా, రెండో పళ్ళెంలోనూ అదే చేయాలి.",
  "t2p":"రెండు పళ్ళాల నుండి {b} తీసివేయండి: {a}x = {R}. తర్వాత రెండింటినీ {a} సమాన గుంపులుగా పంచండి: x = {R} ÷ {a} = {x}.",
  "t2n":"ఎడమ పళ్ళెంలో {b} తక్కువ, కాబట్టి రెండింటికీ {b} కలపండి: {a}x = {R}. తర్వాత {a} సమాన గుంపులు: x = {x}.",
  "t3":"అడగండి: x = {x} ను {eq} లో ఉంచి సరిచూడండి. ఎడమ వైపు {c} వస్తుందా?",
  "t3f":"అడగండి: ఇక్కడ x = {x} పూర్ణసంఖ్య కాదు. కథ ఇంకా నిజం కాగలదా, లేక సంఖ్యలు మార్చాలా?",
  "t4.sweets":"నిజ జీవితంలో: సమానంగా పంచి కొన్ని మిగిలితే అది ax + b = c; ఒక్కో స్నేహితుడికి {x} {u}.",
  "t4.age":"నిజ జీవితంలో: 'నా వయస్సుకు మూడు రెట్లు, ఇంకా నాలుగు' ఒక సమీకరణం అవుతుంది; తెలియని వయస్సు {x} {u}.",
  "t4.mobile":"నిజ జీవితంలో: బిల్లు = స్థిర ఛార్జి + రేటు × వాడకం; ఇక్కడ వాడిన డేటా {x} {u}.",
  "t4.perim":"నిజ జీవితంలో: చుట్టుకొలత నుండి తెలియని భుజం కనుగొనవచ్చు; ఇక్కడ పొడవు {x} {u}.",
  "q1":"బోర్డుపై: {eq} సాధించండి.",
  "s1p":"రెండు వైపుల నుండి {b} తీసివేయండి","s1n":"రెండు వైపులా {b} కలపండి","s1b":"రెండు వైపులను {a} తో భాగించండి",
  "q2":"{eq} సాధించండి.",
  "q3":"నేను ఒక సంఖ్య అనుకుని, దాన్ని {k} తో గుణించి {m} కలిపాను. {n} వచ్చింది. నా సంఖ్య ఏది?","a3":"సంఖ్య {x}",
  "q4":"మూడు వరుస సంఖ్యల మొత్తం {S}. ఆ సంఖ్యలు కనుగొనండి.",
  "und.w":"వెడల్పు {w} → రెండు వెడల్పులు = {b}",
  "p.e":"కుడి వైపు x (e)",
  "v.both":"x పదాలు ఒక వైపు",
  "c.all":"ప్రతి x సరిపోతుంది: అనంత సాధనలు",
  "c.none":"ఏ x సరిపోదు: సాధన లేదు",
  "t1e":"{eq}: రెండు వైపులా {e}x తీసివేసి, {k}x = {cc} − ({bb}) సాధించండి: x = {x}.",
  "t1all":"{eq}: రెండు వైపులా ఒకేలా ఉన్నాయి, కాబట్టి x యొక్క ప్రతి విలువ సరిపోతుంది (అనంత సాధనలు).",
  "t1none":"{eq}: x పదాలు ఒకటే కానీ సంఖ్యలు వేరు, కాబట్టి రెండు వైపులా ఎప్పుడూ సమానం కావు: సాధన లేదు.",
  "t2e":"రెండు వైపులా తెలియని రాశి: రెండు వైపులా ఒకే పని చేసి x పదాలను ఒక వైపు, సంఖ్యలను మరో వైపు తీసుకురండి, త్రాసు సమతుల్యంగా ఉంచుతూ.",
  "t3e":"అడగండి: రెండు వైపులా ఒకే x పదం ఉంటే ఏమవుతుంది? (సాధన లేదు, లేదా ప్రతి x సాధనే.)",
  "t4.plans":"ఫోన్ ప్లాన్లు: x = {x} నెలల వద్ద రెండింటి ఖర్చు సమానం; ఆ తర్వాత తక్కువ ప్రారంభ ధర ఉన్నది ఎక్కువ ఖర్చు.",
  "t4.shops":"ప్రతిసారి ఒకే మొత్తం పెంచే రెండు దుకాణాలు ఒకే ధరతో మొదలైతే తప్ప ఎప్పుడూ సమానం కావు.",
  "t4.two":"జవాబును రెండు వైపులా ప్రతిక్షేపించి సరిచూడండి.",
  "q1e":"బోర్డుపై: {eq} సాధించండి.",
  "s1e":"రెండు వైపులా {e}x తీసివేయండి",
  "q5":"{f} లో {v} ని కర్తగా చేయండి.",
  "s5a":"{v} పై జరిగిన ప్రతి ప్రక్రియను వ్యతిరేక క్రమంలో రద్దు చేయండి",
  "q6":"{e} సాధించి ప్రతి జవాబును సరిచూడండి.",
  "s6a":"రెండు వైపులా వర్గం చేయండి",
  "s6c":"x = {g} సరైనది; x = {bad} తో కుడి వైపు ఋణం అవుతుంది, కాబట్టి అది బాహ్య మూలం",
  "or":"లేదా",
  "ex.plans":"📱 రెండు ఫోన్ ప్లాన్లు (రెండు వైపులా x)",
  "ex.shops":"🏪 రెండు దుకాణాలు: సాధన లేదా?",
  "plans.x":"నెలలు",
  "plans.u":"నెలలు",
  "shops.x":"వస్తువులు",
  "shops.u":"వస్తువులు"
 },
 ta:{
  "t5r":"விகிதமுறு சமன்பாடுகளில் x பகுதியில் இருக்கும், எ.கா. 12/(x + 2) = 3. இருபுறமும் பகுதியால் பெருக்கி, தீர்த்து, சரிபார்க்கவும்: எந்தப் பகுதியையாவது 0 ஆக்கும் விடை புறம்பான மூலம்; அதை நீக்க வேண்டும்.",
  "s7a":"இருபுறமும் {d} ஆல் பெருக்குக (x ≠ {k} எனும்போது மட்டும்)",
  "s7c":"x = {bad} பகுதியை 0 ஆக்குகிறது, எனவே அது புறம்பான தீர்வு",
  "s8c":"சரிபார்ப்பு: x + {a} = {d} ≠ 0, {k} ÷ {d} = {m} ✓",
  "name":"ஒரு மாறியில் அமைந்த நேரியச் சமன்பாடுகள்",
  "fsub":"தராசு: இருபுறமும் ஒரே செயல் — இரு தட்டுகளிலிருந்தும் b-ஐ எடுக்கவும், பிறகு இரண்டையும் a சம குழுக்களாகப் பிரிக்கவும்",
  "idea":"சமன்பாடு ஒரு தராசு. இருபுறமும் ஒரே அளவை எடுத்தாலும், இருபுறத்தையும் ஒரே எண்ணிக்கை குழுக்களாகப் பிரித்தாலும் சமநிலை மாறாது; x தனியாக நிற்கும்.",
  "p.a":"x-களின் எண்ணிக்கை: a","p.b":"கூடுதல் அளவு b","p.c":"மறுபக்கம் c",
  "ex.sweets":"🍬 இனிப்புகளைப் பகிர்தல்","ex.age":"🎂 வயதுப் புதிர்","ex.mobile":"📱 கைபேசித் திட்டக் கட்டணம்","ex.perim":"🖼️ சுற்றளவுப் புதிர்",
  "sweets.x":"ஒவ்வொருவருக்கும் இனிப்பு","sweets.u":"இனிப்புகள்","age.x":"குழந்தையின் வயது","age.u":"ஆண்டுகள்","mobile.x":"பயன்படுத்திய தரவு","mobile.u":"GB","perim.x":"நீளம்","perim.u":"cm",
  "v.eq":"சமன்பாடு","v.takeb":"இருபுறமும் b-ஐக் கழி","v.addb":"குறையும் அளவை இருபுறமும் கூட்டு","v.div":"a குழுக்களாகப் பிரி","v.x":"x","v.chk":"சரிபார்ப்பு",
  "t1":"தராசு சமநிலையில் உள்ளது: {eq}. ஒரு தட்டில் என்ன செய்தாலும், மற்றதிலும் அதையே செய்ய வேண்டும்.",
  "t2p":"இரு தட்டுகளிலிருந்தும் {b} எடுக்கவும்: {a}x = {R}. பிறகு இரண்டையும் {a} சம குழுக்களாகப் பிரிக்கவும்: x = {R} ÷ {a} = {x}.",
  "t2n":"இடது தட்டில் {b} குறைவு, எனவே இரண்டிலும் {b} சேர்க்கவும்: {a}x = {R}. பிறகு {a} சம குழுக்கள்: x = {x}.",
  "t3":"கேளுங்கள்: x = {x}-ஐ {eq}-இல் வைத்துச் சரிபார்க்கவும். இடப்புறம் {c} வருகிறதா?",
  "t3f":"கேளுங்கள்: இங்கே x = {x} முழு எண் அல்ல. கதை இன்னும் உண்மையாக இருக்குமா, அல்லது எண்களை மாற்ற வேண்டுமா?",
  "t4.sweets":"நிஜ வாழ்வில்: சமமாகப் பகிர்ந்து சில மீதமிருந்தால் அது ax + b = c; ஒவ்வொரு நண்பருக்கும் {x} {u}.",
  "t4.age":"நிஜ வாழ்வில்: 'என் வயதின் மூன்று மடங்குடன் நான்கு' ஒரு சமன்பாடாகிறது; தெரியாத வயது {x} {u}.",
  "t4.mobile":"நிஜ வாழ்வில்: கட்டணம் = நிலையான கட்டணம் + வீதம் × பயன்பாடு; இங்கே பயன்படுத்திய தரவு {x} {u}.",
  "t4.perim":"நிஜ வாழ்வில்: சுற்றளவிலிருந்து விடுபட்ட பக்கத்தைக் காணலாம்; இங்கே நீளம் {x} {u}.",
  "q1":"பலகையில்: {eq}-ஐத் தீர்க்கவும்.",
  "s1p":"இருபுறமும் {b}-ஐக் கழிக்கவும்","s1n":"இருபுறமும் {b}-ஐக் கூட்டவும்","s1b":"இருபுறத்தையும் {a}-ஆல் வகுக்கவும்",
  "q2":"{eq}-ஐத் தீர்க்கவும்.",
  "q3":"நான் ஒரு எண்ணை நினைத்து, அதை {k}-ஆல் பெருக்கி {m} கூட்டினேன். {n} கிடைத்தது. என் எண் என்ன?","a3":"எண் {x}",
  "q4":"மூன்று அடுத்தடுத்த எண்களின் கூடுதல் {S}. அந்த எண்களைக் காண்க.",
  "und.w":"அகலம் {w} → இரண்டு அகலங்கள் = {b}",
  "p.e":"வலப்பக்க x (e)",
  "v.both":"x உறுப்புகள் ஒரு பக்கம்",
  "c.all":"எந்த x உம் பொருந்தும்: எண்ணற்ற தீர்வுகள்",
  "c.none":"எந்த x உம் பொருந்தாது: தீர்வு இல்லை",
  "t1e":"{eq}: இரு பக்கங்களிலிருந்தும் {e}x கழித்து, {k}x = {cc} − ({bb}) தீர்க்க: x = {x}.",
  "t1all":"{eq}: இரு பக்கங்களும் ஒன்றே; எனவே x-இன் எந்த மதிப்பும் பொருந்தும் (எண்ணற்ற தீர்வுகள்).",
  "t1none":"{eq}: x உறுப்புகள் ஒன்றே, ஆனால் எண்கள் வேறு; எனவே இரு பக்கங்களும் ஒருபோதும் சமமாகாது: தீர்வு இல்லை.",
  "t2e":"இரு பக்கமும் தெரியாத மதிப்பு: இரு பக்கங்களிலும் ஒரே செயலைச் செய்து x உறுப்புகளை ஒரு பக்கமும் எண்களை மறு பக்கமும் கொண்டு வருக, தராசைச் சமநிலையில் வைத்து.",
  "t3e":"கேளுங்கள்: இரு பக்கங்களிலும் ஒரே x உறுப்பு இருந்தால் என்ன ஆகும்? (தீர்வு இல்லை, அல்லது எல்லா x உம் தீர்வு.)",
  "t4.plans":"தொலைபேசித் திட்டங்கள்: x = {x} மாதங்களில் இரண்டின் செலவும் சமம்; அதன் பிறகு குறைந்த தொடக்கக் கட்டணம் உள்ளது அதிகச் செலவாகும்.",
  "t4.shops":"ஒவ்வொரு முறையும் ஒரே அளவு கூட்டும் இரு கடைகள் ஒரே விலையில் தொடங்கினால் மட்டுமே சமமாகும்.",
  "t4.two":"விடையை இரு பக்கங்களிலும் பிரதியிட்டுச் சரிபாருங்கள்.",
  "q1e":"பலகையில்: {eq} ஐத் தீர்க்க.",
  "s1e":"இரு பக்கங்களிலிருந்தும் {e}x கழிக்கவும்",
  "q5":"{f} இல் {v} ஐ எழுவாயாக்குக.",
  "s5a":"{v} மீதான ஒவ்வொரு செயலையும் தலைகீழ் வரிசையில் நீக்குக",
  "q6":"{e} ஐத் தீர்த்து ஒவ்வொரு விடையையும் சரிபார்க்கவும்.",
  "s6a":"இரு பக்கங்களையும் வர்க்கப்படுத்துக",
  "s6c":"x = {g} பொருந்தும்; x = {bad} வலப்பக்கத்தைக் குறையாக்குகிறது, எனவே அது புறம்பான மூலம்",
  "or":"அல்லது",
  "ex.plans":"📱 இரு தொலைபேசித் திட்டங்கள் (இரு பக்கமும் x)",
  "ex.shops":"🏪 இரு கடைகள்: தீர்வு இல்லையா?",
  "plans.x":"மாதங்கள்",
  "plans.u":"மாதங்கள்",
  "shops.x":"பொருள்கள்",
  "shops.u":"பொருள்கள்"
 },
 kn:{
  "t5r":"ಭಾಗಲಬ್ಧ ಸಮೀಕರಣಗಳಲ್ಲಿ x ಛೇದದಲ್ಲಿರುತ್ತದೆ, ಉದಾ. 12/(x + 2) = 3. ಎರಡೂ ಕಡೆ ಛೇದದಿಂದ ಗುಣಿಸಿ, ಬಿಡಿಸಿ, ನಂತರ ಪರಿಶೀಲಿಸಿ: ಯಾವುದೇ ಛೇದವನ್ನು 0 ಮಾಡುವ ಉತ್ತರ ಬಾಹ್ಯ ಮೂಲ, ಅದನ್ನು ಬಿಡಬೇಕು.",
  "s7a":"ಎರಡೂ ಕಡೆ {d} ಯಿಂದ ಗುಣಿಸಿ (x ≠ {k} ಆದಾಗ ಮಾತ್ರ)",
  "s7c":"x = {bad} ಛೇದವನ್ನು 0 ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ಬಾಹ್ಯ ಪರಿಹಾರ",
  "s8c":"ಪರಿಶೀಲನೆ: x + {a} = {d} ≠ 0 ಮತ್ತು {k} ÷ {d} = {m} ✓",
  "name":"ಏಕಚರಾಕ್ಷರವುಳ್ಳ ರೇಖಾತ್ಮಕ ಸಮೀಕರಣಗಳು",
  "fsub":"ತಕ್ಕಡಿ: ಎರಡೂ ಕಡೆ ಒಂದೇ ರೀತಿ ಮಾಡಿ — ಎರಡೂ ತಟ್ಟೆಗಳಿಂದ b ತೆಗೆಯಿರಿ, ನಂತರ ಎರಡನ್ನೂ a ಸಮ ಗುಂಪುಗಳಾಗಿ ಹಂಚಿ",
  "idea":"ಸಮೀಕರಣವು ಒಂದು ತಕ್ಕಡಿ. ಎರಡೂ ಕಡೆಯಿಂದ ಸಮಾನ ಮೊತ್ತ ತೆಗೆದರೂ, ಎರಡೂ ಕಡೆಯನ್ನು ಒಂದೇ ಸಂಖ್ಯೆಯ ಗುಂಪುಗಳಾಗಿ ಹಂಚಿದರೂ ಸಮತೋಲನ ಉಳಿಯುತ್ತದೆ; x ಒಂಟಿಯಾಗಿ ಉಳಿಯುತ್ತದೆ.",
  "p.a":"x ಗಳ ಸಂಖ್ಯೆ: a","p.b":"ಹೆಚ್ಚುವರಿ ಮೊತ್ತ b","p.c":"ಇನ್ನೊಂದು ಕಡೆ c",
  "ex.sweets":"🍬 ಸಿಹಿತಿಂಡಿ ಹಂಚಿಕೆ","ex.age":"🎂 ವಯಸ್ಸಿನ ಒಗಟು","ex.mobile":"📱 ಮೊಬೈಲ್ ಯೋಜನೆಯ ಬಿಲ್","ex.perim":"🖼️ ಸುತ್ತಳತೆಯ ಒಗಟು",
  "sweets.x":"ಪ್ರತಿಯೊಬ್ಬರಿಗೆ ಸಿಹಿ","sweets.u":"ಸಿಹಿತಿಂಡಿಗಳು","age.x":"ಮಗುವಿನ ವಯಸ್ಸು","age.u":"ವರ್ಷಗಳು","mobile.x":"ಬಳಸಿದ ಡೇಟಾ","mobile.u":"GB","perim.x":"ಉದ್ದ","perim.u":"cm",
  "v.eq":"ಸಮೀಕರಣ","v.takeb":"ಎರಡೂ ಕಡೆಯಿಂದ b ಕಳೆಯಿರಿ","v.addb":"ಕಡಿಮೆ ಇರುವ ಮೊತ್ತ ಎರಡೂ ಕಡೆ ಸೇರಿಸಿ","v.div":"a ಗುಂಪುಗಳಾಗಿ ಹಂಚಿ","v.x":"x","v.chk":"ಪರಿಶೀಲನೆ",
  "t1":"ತಕ್ಕಡಿ ಸಮತೋಲನದಲ್ಲಿದೆ: {eq}. ಒಂದು ತಟ್ಟೆಗೆ ಏನು ಮಾಡಿದರೂ ಇನ್ನೊಂದಕ್ಕೂ ಅದನ್ನೇ ಮಾಡಬೇಕು.",
  "t2p":"ಎರಡೂ ತಟ್ಟೆಗಳಿಂದ {b} ತೆಗೆಯಿರಿ: {a}x = {R}. ನಂತರ ಎರಡನ್ನೂ {a} ಸಮ ಗುಂಪುಗಳಾಗಿ ಹಂಚಿ: x = {R} ÷ {a} = {x}.",
  "t2n":"ಎಡ ತಟ್ಟೆಯಲ್ಲಿ {b} ಕಡಿಮೆ ಇದೆ, ಆದ್ದರಿಂದ ಎರಡಕ್ಕೂ {b} ಸೇರಿಸಿ: {a}x = {R}. ನಂತರ {a} ಸಮ ಗುಂಪುಗಳು: x = {x}.",
  "t3":"ಕೇಳಿ: x = {x} ಅನ್ನು {eq} ನಲ್ಲಿ ಇಟ್ಟು ಪರಿಶೀಲಿಸಿ. ಎಡಭಾಗ {c} ಬರುತ್ತದೆಯೇ?",
  "t3f":"ಕೇಳಿ: ಇಲ್ಲಿ x = {x} ಪೂರ್ಣಸಂಖ್ಯೆಯಲ್ಲ. ಕಥೆ ಇನ್ನೂ ನಿಜವಾಗಬಹುದೇ, ಅಥವಾ ಸಂಖ್ಯೆಗಳನ್ನು ಬದಲಿಸಬೇಕೇ?",
  "t4.sweets":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಸಮವಾಗಿ ಹಂಚಿ ಕೆಲವು ಉಳಿದರೆ ಅದು ax + b = c; ಪ್ರತಿ ಸ್ನೇಹಿತನಿಗೆ {x} {u}.",
  "t4.age":"ನಿಜ ಜೀವನದಲ್ಲಿ: 'ನನ್ನ ವಯಸ್ಸಿನ ಮೂರು ಪಟ್ಟು ಮತ್ತು ನಾಲ್ಕು' ಒಂದು ಸಮೀಕರಣವಾಗುತ್ತದೆ; ತಿಳಿಯದ ವಯಸ್ಸು {x} {u}.",
  "t4.mobile":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಬಿಲ್ = ನಿಗದಿತ ಶುಲ್ಕ + ದರ × ಬಳಕೆ; ಇಲ್ಲಿ ಬಳಸಿದ ಡೇಟಾ {x} {u}.",
  "t4.perim":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಸುತ್ತಳತೆಯಿಂದ ಕಾಣೆಯಾದ ಬಾಹುವನ್ನು ಕಂಡುಹಿಡಿಯಬಹುದು; ಇಲ್ಲಿ ಉದ್ದ {x} {u}.",
  "q1":"ಫಲಕದಲ್ಲಿ: {eq} ಬಿಡಿಸಿ.",
  "s1p":"ಎರಡೂ ಕಡೆಯಿಂದ {b} ಕಳೆಯಿರಿ","s1n":"ಎರಡೂ ಕಡೆ {b} ಕೂಡಿಸಿ","s1b":"ಎರಡೂ ಕಡೆಯನ್ನು {a} ಇಂದ ಭಾಗಿಸಿ",
  "q2":"{eq} ಬಿಡಿಸಿ.",
  "q3":"ನಾನು ಒಂದು ಸಂಖ್ಯೆಯನ್ನು ಯೋಚಿಸಿ, ಅದನ್ನು {k} ಇಂದ ಗುಣಿಸಿ {m} ಕೂಡಿಸಿದೆ. {n} ಬಂತು. ನನ್ನ ಸಂಖ್ಯೆ ಯಾವುದು?","a3":"ಸಂಖ್ಯೆ {x}",
  "q4":"ಮೂರು ಕ್ರಮಾಗತ ಸಂಖ್ಯೆಗಳ ಮೊತ್ತ {S}. ಆ ಸಂಖ್ಯೆಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "und.w":"ಅಗಲ {w} → ಎರಡು ಅಗಲ = {b}",
  "p.e":"ಬಲಬದಿಯ x (e)",
  "v.both":"x ಪದಗಳು ಒಂದು ಕಡೆ",
  "c.all":"ಪ್ರತಿ x ಸರಿ: ಅನಂತ ಪರಿಹಾರಗಳು",
  "c.none":"ಯಾವ x ಸರಿಯಲ್ಲ: ಪರಿಹಾರವಿಲ್ಲ",
  "t1e":"{eq}: ಎರಡೂ ಕಡೆಯಿಂದ {e}x ಕಳೆಯಿರಿ, ನಂತರ {k}x = {cc} − ({bb}) ಬಿಡಿಸಿ: x = {x}.",
  "t1all":"{eq}: ಎರಡೂ ಕಡೆ ಒಂದೇ ಆಗಿವೆ, ಆದ್ದರಿಂದ x ನ ಪ್ರತಿ ಬೆಲೆಯೂ ಸರಿ (ಅನಂತ ಪರಿಹಾರಗಳು).",
  "t1none":"{eq}: x ಪದಗಳು ಒಂದೇ ಆದರೆ ಸಂಖ್ಯೆಗಳು ಬೇರೆ, ಆದ್ದರಿಂದ ಎರಡೂ ಕಡೆ ಎಂದಿಗೂ ಸಮವಾಗುವುದಿಲ್ಲ: ಪರಿಹಾರವಿಲ್ಲ.",
  "t2e":"ಎರಡೂ ಕಡೆ ಅಜ್ಞಾತ: ಎರಡೂ ಕಡೆ ಒಂದೇ ಕ್ರಿಯೆ ಮಾಡಿ x ಪದಗಳನ್ನು ಒಂದು ಕಡೆ, ಸಂಖ್ಯೆಗಳನ್ನು ಇನ್ನೊಂದು ಕಡೆ ತನ್ನಿ, ತಕ್ಕಡಿಯನ್ನು ಸಮತೋಲನದಲ್ಲಿಟ್ಟು.",
  "t3e":"ಕೇಳಿ: ಎರಡೂ ಕಡೆ ಒಂದೇ x ಪದವಿದ್ದರೆ ಏನಾಗುತ್ತದೆ? (ಪರಿಹಾರವಿಲ್ಲ, ಅಥವಾ ಪ್ರತಿ x ಪರಿಹಾರ.)",
  "t4.plans":"ಫೋನ್ ಯೋಜನೆಗಳು: x = {x} ತಿಂಗಳಲ್ಲಿ ಎರಡರ ಖರ್ಚು ಸಮ; ನಂತರ ಕಡಿಮೆ ಆರಂಭ ಬೆಲೆಯದು ಹೆಚ್ಚು ಖರ್ಚು.",
  "t4.shops":"ಪ್ರತಿ ಬಾರಿ ಒಂದೇ ಮೊತ್ತ ಹೆಚ್ಚಿಸುವ ಎರಡು ಅಂಗಡಿಗಳು ಒಂದೇ ಬೆಲೆಯಿಂದ ಆರಂಭಿಸಿದರೆ ಮಾತ್ರ ಸಮವಾಗುತ್ತವೆ.",
  "t4.two":"ಉತ್ತರವನ್ನು ಎರಡೂ ಕಡೆ ಆದೇಶಿಸಿ ಪರಿಶೀಲಿಸಿ.",
  "q1e":"ಫಲಕದಲ್ಲಿ: {eq} ಬಿಡಿಸಿ.",
  "s1e":"ಎರಡೂ ಕಡೆಯಿಂದ {e}x ಕಳೆಯಿರಿ",
  "q5":"{f} ನಲ್ಲಿ {v} ಅನ್ನು ವಿಷಯವಾಗಿಸಿ.",
  "s5a":"{v} ಮೇಲಿನ ಪ್ರತಿ ಕ್ರಿಯೆಯನ್ನು ಹಿಮ್ಮುಖ ಕ್ರಮದಲ್ಲಿ ರದ್ದುಮಾಡಿ",
  "q6":"{e} ಬಿಡಿಸಿ ಪ್ರತಿ ಉತ್ತರವನ್ನು ಪರಿಶೀಲಿಸಿ.",
  "s6a":"ಎರಡೂ ಕಡೆ ವರ್ಗ ಮಾಡಿ",
  "s6c":"x = {g} ಸರಿ; x = {bad} ಬಲಬದಿಯನ್ನು ಋಣವಾಗಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ಬಾಹ್ಯ ಮೂಲ",
  "or":"ಅಥವಾ",
  "ex.plans":"📱 ಎರಡು ಫೋನ್ ಯೋಜನೆಗಳು (ಎರಡೂ ಕಡೆ x)",
  "ex.shops":"🏪 ಎರಡು ಅಂಗಡಿಗಳು: ಪರಿಹಾರವಿಲ್ಲವೇ?",
  "plans.x":"ತಿಂಗಳು",
  "plans.u":"ತಿಂಗಳು",
  "shops.x":"ವಸ್ತುಗಳು",
  "shops.u":"ವಸ್ತುಗಳು"
 }
},
kw:{
  en:{law:["equation","solve","find x","value of x","unknown number","linear equation","one variable"],
    ex:{sweets:["sweets","sweet","candies","toffee"],age:["age puzzle","my age","age equation"],mobile:["mobile bill","phone bill","gb used","recharge"],perim:["perimeter puzzle","frame","perimeter equation"],plans:["phone plans", "both sides", "plan a", "which plan"],shops:["no solution", "infinitely many", "same on both sides"]},},
  es:{law:["ecuación","ecuaciones","resuelve","resolver","incógnita","halla x"],
    ex:{sweets:["caramelos","dulces","repartir"],age:["edad","edades","acertijo de edad"],mobile:["factura del móvil","móvil","recarga"],perim:["perímetro","marco"],plans:["planes de teléfono", "ambos lados"],shops:["sin solución", "infinitas soluciones"]},},
  hi:{law:["समीकरण","हल कीजिए","अज्ञात","रैखिक समीकरण"],
    ex:{sweets:["मिठाई","मिठाइयाँ","टॉफ़ी"],age:["उम्र","आयु"],mobile:["मोबाइल बिल","मोबाइल","रिचार्ज"],perim:["परिमाप","फ्रेम"],plans:["फ़ोन प्लान", "दोनों पक्षों"],shops:["कोई हल नहीं", "अनंत हल"]},},
  te:{law:["సమీకరణ","సాధించండి","తెలియని సంఖ్య"],
    ex:{sweets:["మిఠాయి","స్వీట్లు","చాక్లెట్"],age:["వయస్సు","వయసు"],mobile:["మొబైల్ బిల్లు","మొబైల్","రీఛార్జ్"],perim:["చుట్టుకొలత","ఫ్రేమ్"],plans:["ఫోన్ ప్లాన్", "రెండు వైపులా"],shops:["సాధన లేదు", "అనంత సాధనలు"]},},
  ta:{law:["சமன்பாடு","சமன்பாட்டை","தீர்க்க","தெரியாத எண்"],
    ex:{sweets:["இனிப்பு","மிட்டாய்"],age:["வயது"],mobile:["கைபேசிக் கட்டண","கைபேசி","ரீசார்ஜ்"],perim:["சுற்றளவு","சட்டகம்"],plans:["தொலைபேசித் திட்ட", "இரு பக்கமும்"],shops:["தீர்வு இல்லை", "எண்ணற்ற தீர்வு"]},},
  kn:{law:["ಸಮೀಕರಣ","ಬಿಡಿಸಿ","ಅಜ್ಞಾತ ಸಂಖ್ಯೆ"],
    ex:{sweets:["ಸಿಹಿತಿಂಡಿ","ಸಿಹಿ","ಚಾಕೊಲೇಟ್"],age:["ವಯಸ್ಸು"],mobile:["ಮೊಬೈಲ್ ಬಿಲ್","ಮೊಬೈಲ್","ರೀಚಾರ್ಜ್"],perim:["ಸುತ್ತಳತೆ","ಚೌಕಟ್ಟು"],plans:["ಫೋನ್ ಯೋಜನೆ", "ಎರಡೂ ಕಡೆ"],shops:["ಪರಿಹಾರವಿಲ್ಲ", "ಅನಂತ ಪರಿಹಾರ"]},}
}
});
})(window.TB);
