// Cell Division: Mitosis — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='mitosis', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.c1')]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return [(()=>{ const k=pick(['g1','g2','m']); return {q:tx('gb.cq.'+k),steps:[tx('gb.cs1'),tx('gb.cs.'+k)],ans:tx('gb.ca.'+k)}; })()]; }
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=n=>String(n).split('').map(d=>SUP[+d]||d).join('');
// whole numbers up to a million, then a × 10ⁿ
const big=x=>{ if(!isFinite(x)) return '—'; if(x<1e6) return fmt(Math.round(x)); let e=Math.floor(Math.log10(x)), m=x/Math.pow(10,e); if(m>=9.995){ m=1; e++; } return fmt(m,2)+' × 10'+sup(e); };
const GA=2.39996;   // golden angle: spreads chromosomes evenly inside a nucleus
const PH=[['inter',0.3],['pro',0.45],['meta',0.6],['ana',0.75],['telo',1.01]];
TB.topic({
id:ID, subj:'bio', ord:7, short:'N = N₀ × 2ⁿ',
hint:[],
route:[{kw:'cyc', s:6}],   // the word for 'cycle' also means 'wheel' in Telugu/Kannada: keep these phrases here
formula:'N = N₀ × 2ⁿ,  n = t ÷ T',
params:{ N0:{l:'p.N0',u:'',min:1,max:1000,step:1}, T:{l:'p.T',u:'h',min:1,max:48,step:0.5}, t:{l:'p.t',u:'h',min:0,max:120,step:1}, c:{l:'p.c',u:'',min:2,max:80,step:2} },
examples:[
  {id:'root',set:{N0:50,T:12,t:48,c:22}},
  {id:'cut',set:{N0:200,T:24,t:72,c:46}},
  {id:'onion',set:{N0:10,T:20,t:60,c:16}},
  {id:'count',set:{N0:100,T:24,t:96,c:46}}
],
calc(p){ const q=p.t/p.T, n=Math.floor(q+1e-9), N=p.N0*Math.pow(2,n), f=q-n;
  return {n,N,f,next:(1-f)*p.T,hap:p.c/2,t1000:p.T*Math.log2(1000)}; },
vals(p,r){ return [[tx('p.N0'),fmt(p.N0)],[tx('v.n'),fmt(r.n)],[tx('v.N'),big(r.N)],[tx('v.next'),fmt(r.next,1)+' h'],[tx('v.chr'),'2n = '+fmt(p.c)],[tx('v.mei'),'n = '+fmt(r.hap)],[tx('v.k1000'),fmt(r.t1000,1)+' h']]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], N0=fmt(p.N0), T=fmt(p.T), t=fmt(p.t), S=(k,v)=>tx('sw.'+k,v), one=p.N0===1;
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={N0,T,t,c:fmt(p.c),q:fmt(p.t/p.T,2),n:r.n,sup:sup(r.n),pow:big(Math.pow(2,r.n)),N:big(r.N),next:fmt(r.next,1)};
  out.push(S('i.'+ex.id+(one&&ex.id!=='cut'?'1':''),v));
  out.push(S('mit',v));
  out.push(r.n===0?S(one?'zero1':'zero',v):S(r.n===1?'div1':'div',v)+(r.N>1e9?' '+S('real'):''));
  out.push(S('next',v)+' '+S('n.'+ex.id));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){ return [tx('t1',{t:fmt(p.t),T:fmt(p.T),n:r.n,N0:fmt(p.N0),e:sup(r.n),N:big(r.N)}),tx('t2',{c:fmt(p.c)}),tx('t3.'+ex.id),tx('t4',{c:fmt(p.c),h:fmt(r.hap)}),tx('t5'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky);
  const id=ex.id, fin=t>=999, ph=fin?1:(t%6)/6, nn=Math.min(r.n,12);
  // ---- left: where the cells are dividing
  c.fillStyle=THEME.panel; rr(c,10,10,290,520,14); c.fill();
  if(id==='root'){ // sprouting moong in a glass jar on the kitchen shelf
    c.fillStyle='#8d6e63'; c.fillRect(10,450,290,16);
    c.fillStyle='rgba(180,220,255,0.25)'; c.strokeStyle='#b3e5fc'; c.lineWidth=3; rr(c,60,120,190,330,16); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,0.55)'; c.fillRect(66,128,26,316);
    const L=clamp(30+20*nn,30,250), ey=180+L;
    c.strokeStyle='#f3ecd0'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(150,182); c.quadraticCurveTo(150+Math.sin(t*0.8)*4+18,182+L/2,152,ey); c.stroke();
    c.lineWidth=3; for(let i=1;i<5&&i*40<L-30;i++){ c.beginPath(); c.moveTo(152,182+i*40); c.lineTo(132-i*2,196+i*40); c.stroke(); }
    c.fillStyle='#2e7d32'; c.beginPath(); c.ellipse(138,138,16,8,-0.5,0,7); c.ellipse(164,138,16,8,0.5,0,7); c.fill();
    c.fillStyle='#689f38'; c.beginPath(); c.ellipse(150,168,30,19,0,0,7); c.fill();
    c.globalAlpha=0.35+0.25*Math.sin(t*4); c.fillStyle=THEME.gold; c.beginPath(); c.arc(152,ey-6,15,0,7); c.fill(); c.globalAlpha=1;
    label(c,tx('c.zone'),165,Math.min(ey+34,428),THEME.gold,13); }
  else if(id==='cut'){ // a scraped knee closing up as skin cells divide
    const gap=50*(1-Math.min(1,r.n/6)), cx=155;
    c.fillStyle='#e8b796'; rr(c,30,190,250,150,10); c.fill();
    for(let y=200;y<330;y+=18) for(let x=36;x<274;x+=22){ if(Math.abs(x+9-cx)<gap/2+8) continue; c.fillStyle='#f4c9a8'; rr(c,x,y,18,14,4); c.fill(); }
    if(gap>0.5){ c.fillStyle='#b71c1c'; c.fillRect(cx-gap/2,195,gap,140); }
    const pop=0.7+0.3*Math.abs(Math.sin(t*2));
    for(let y=205;y<330;y+=26){ c.fillStyle=THEME.good; [cx-gap/2-10,cx+gap/2+10].forEach(x=>{ c.beginPath(); c.arc(x,y,6*pop,0,7); c.fill(); }); }
    c.save(); c.translate(150,110); c.rotate(-0.25); c.fillStyle='#d7a26b'; rr(c,-70,-18,140,36,12); c.fill(); c.fillStyle='#f1c38f'; c.fillRect(-22,-18,44,36); c.restore();
    c.fillStyle='#fafafa'; c.beginPath(); c.arc(70,420,26,0,7); c.fill(); c.fillStyle='#212121'; c.beginPath(); c.arc(70,420,9,0,7); c.fill();
    label(c,tx('c.newcells'),155,372,THEME.good,13); }
  else if(id==='onion'){ // school lab: microscope view of an onion root tip
    c.fillStyle='#fff8e1'; c.beginPath(); c.arc(155,150,95,0,7); c.fill(); c.strokeStyle='#424242'; c.lineWidth=5; c.stroke();
    c.save(); c.beginPath(); c.arc(155,150,92,0,7); c.clip(); let k=0;
    for(let y=62;y<240;y+=26) for(let x=62;x<250;x+=30){ k++; c.strokeStyle='#c48b9f'; c.lineWidth=2; c.strokeRect(x,y,28,24); const dv=(k*7)%10===0;
      c.fillStyle=dv?'#6a1b9a':'#ce93d8'; if(dv){ const w=Math.abs(Math.sin(t*1.5+k)); c.fillRect(x+12-6*w,y+5,3,14); c.fillRect(x+13+6*w,y+5,3,14); } else { c.beginPath(); c.arc(x+14,y+12,4,0,7); c.fill(); } }
    c.restore();
    c.fillStyle='#455a64'; c.fillRect(60,420,120,18); c.fillRect(105,300,16,120); c.fillRect(95,290,60,14); c.save(); c.translate(130,300); c.rotate(-0.35); c.fillRect(-10,-70,22,70); c.restore();
    c.fillStyle='rgba(180,220,255,0.35)'; c.fillRect(205,370,70,80); c.fillStyle='#b4566a'; c.beginPath(); c.ellipse(240,352,30,26,0,0,7); c.fill(); c.beginPath(); c.moveTo(226,334); c.quadraticCurveTo(240,300,244,296); c.quadraticCurveTo(246,316,256,336); c.fill(); c.strokeStyle='#e8a0b0'; c.lineWidth=1.5; c.beginPath(); c.ellipse(240,352,16,24,0,0,7); c.stroke();
    c.strokeStyle='#f3ecd0'; c.lineWidth=2; for(let i=0;i<5;i++){ c.beginPath(); c.moveTo(228+i*6,376); c.lineTo(226+i*7,376+30+nn*3+Math.sin(t+i)*2); c.stroke(); }
    label(c,tx('c.dividing'),155,268,THEME.ink,13); }
  else { // hospital lab: cells counted in a culture dish
    c.strokeStyle='#b0bec5'; c.lineWidth=4; c.fillStyle='rgba(255,236,179,0.35)'; c.beginPath(); c.arc(155,240,120,0,7); c.fill(); c.stroke();
    const nd=Math.min(Math.round(r.N),260), ng=Math.min(Math.round(p.N0*Math.pow(2,Math.max(0,r.n-1))),260);
    for(let i=0;i<nd;i++){ const a=i*GA, rr0=108*Math.sqrt((i+0.5)/260); c.fillStyle=i>=ng?THEME.good:'#ef9a9a'; c.globalAlpha=i>=ng?0.4+0.6*Math.abs(Math.sin(t*2+i)):1; c.beginPath(); c.arc(155+Math.cos(a)*rr0,240+Math.sin(a)*rr0,3.2,0,7); c.fill(); }
    c.globalAlpha=1; label(c,tx('c.dish'),155,395,THEME.ink,13); }
  label(c,tx('c.cells',{N:big(r.N)}),155,498,THEME.gold,17);
  // ---- middle: one cell going through the phases
  const cx=478, cy=262, s=clamp(10-p.c/10,3.5,9), pi=PH.findIndex(x=>ph<x[1]), key=PH[pi][0];
  const col=i=>`hsl(${Math.round((i>>1)*720/p.c)%360},70%,${THEME.ink==='#eef1ff'?62:45}%)`;
  const X=(x,y,i,one)=>{ c.strokeStyle=col(i); c.lineWidth=Math.max(2,s/2.5); c.beginPath(); if(one){ c.moveTo(x,y-s); c.lineTo(x,y+s); } else { c.moveTo(x-s*0.6,y-s); c.lineTo(x+s*0.6,y+s); c.moveTo(x+s*0.6,y-s); c.lineTo(x-s*0.6,y+s); } c.stroke(); };
  const plate=i=>[cx+((i%2)?6:-6),cy-85+170*(Math.floor(i/2)+0.5)/Math.ceil(p.c/2)];
  c.lineWidth=3; c.strokeStyle=THEME.ink; c.fillStyle='rgba(129,199,132,0.22)';
  if(key!=='telo'){ const k=key==='ana'?(ph-0.6)/0.15:0; c.beginPath(); c.ellipse(cx,cy,105+25*k,100-6*k,0,0,7); c.fill(); c.stroke();
    if(key==='inter'){ c.fillStyle='rgba(149,117,205,0.35)'; c.beginPath(); c.arc(cx,cy,58,0,7); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=2; c.stroke();
      c.lineWidth=2; for(let i=0;i<Math.min(p.c,40);i++){ const a=i*GA+t*0.3, rr0=48*Math.sqrt((i+0.5)/40); c.strokeStyle=col(i); c.beginPath(); c.arc(cx+Math.cos(a)*rr0,cy+Math.sin(a)*rr0,4,a,a+3); c.stroke(); } }
    else if(key==='pro'){ c.setLineDash([5,5]); c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.arc(cx,cy,62,0,7); c.stroke(); c.setLineDash([]);
      for(let i=0;i<p.c;i++){ const a=i*GA, rr0=56*Math.sqrt((i+0.5)/p.c); X(cx+Math.cos(a)*rr0,cy+Math.sin(a)*rr0,i); } }
    else { c.strokeStyle=THEME.muted; c.lineWidth=1; for(let j=-4;j<=4;j++){ c.beginPath(); c.moveTo(cx-100-25*k,cy); c.lineTo(cx,cy+j*20); c.lineTo(cx+100+25*k,cy); c.stroke(); }
      for(let i=0;i<p.c;i++){ const [x,y]=plate(i); if(key==='meta') X(x,y,i); else { X(x-8-78*k,y,i,1); X(x+8+78*k,y,i,1); } } } }
  else { const k=fin?1:clamp((ph-0.75)/0.2,0,1), d=62+12*k;
    [-1,1].forEach(sd=>{ const ox=cx+sd*d; c.fillStyle='rgba(129,199,132,0.22)'; c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.arc(ox,cy,74-6*k,0,7); c.fill(); c.stroke();
      if(k>0.5){ c.strokeStyle=THEME.muted; c.lineWidth=2; c.globalAlpha=(k-0.5)*2; c.beginPath(); c.arc(ox,cy,46,0,7); c.stroke(); c.globalAlpha=1; }
      for(let i=0;i<p.c;i++){ const a=i*GA, rr0=40*Math.sqrt((i+0.5)/p.c); X(ox+Math.cos(a)*rr0,cy+Math.sin(a)*rr0,i,1); } }); }
  label(c,tx('c.'+key),cx,118,THEME.gold,17);
  label(c,key==='telo'?tx('c.each',{c:fmt(p.c)}):'2n = '+fmt(p.c),cx,392,THEME.ink,15);
  // ---- right: cells after each division (each bar is double the one before)
  readout(c,['N = N₀ × 2ⁿ',`n = ${fmt(p.t)} ÷ ${fmt(p.T)} → ${r.n}`,`N = ${fmt(p.N0)} × 2${sup(r.n)} = ${big(r.N)}`],650,14);
  const k0=Math.max(0,r.n-7), nb=r.n-k0+1, bx=668, bw=268/8, by=388, hot=fin?r.n:k0+Math.floor((t*1.2)%nb);
  for(let k=k0;k<=r.n;k++){ const h=Math.max(1,230*Math.pow(2,k-r.n)), x=bx+(k-k0)*bw;
    c.fillStyle=k===hot?THEME.gold:THEME.vel; c.fillRect(x+3,by-h,bw-6,h);
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.fillText(String(k),x+bw/2,by+15); }
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(bx,by); c.lineTo(bx+268,by); c.stroke();
  c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(tx('c.bars'),bx+134,by+34,268);
  label(c,big(r.N),Math.min(bx+(r.n-k0)*bw+bw/2,900),by-242,THEME.gold,14);
  // ---- bottom: mitosis keeps the number, meiosis halves it (a glance, cell level only)
  const pul=1+0.06*Math.sin(t*3);
  const mini=(x0,n,txt,lab)=>{ label(c,lab,x0+80,448,THEME.ink,13); c.font='800 12px '+CF; c.textAlign='center';
    c.fillStyle='rgba(129,199,132,0.35)'; c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.arc(x0,496,16,0,7); c.fill(); c.stroke(); c.fillStyle=THEME.ink; c.fillText('2n',x0,500);
    c.strokeStyle=THEME.muted; c.beginPath(); c.moveTo(x0+22,496); c.lineTo(x0+44,496); c.stroke();
    for(let i=0;i<n;i++){ const x=x0+62+i*(n>2?30:38); c.fillStyle='rgba(129,199,132,0.35)'; c.beginPath(); c.arc(x,496,13*pul,0,7); c.fill(); c.strokeStyle=THEME.ink; c.stroke(); c.fillStyle=THEME.ink; c.fillText(txt,x,500); } };
  mini(355,2,'2n',tx('c.mit',{c:fmt(p.c)})); mini(675,4,'n',tx('c.mei',{h:fmt(r.hap)}));
},
problems(p,r,ex){ return this._gbp0(p,r,ex).concat(GBP.call(this,p,r,ex)); },
_gbp0(p,r){
  const cur={from:true,q:tx('q1',{N0:fmt(p.N0),T:fmt(p.T),t:fmt(p.t)}),steps:[tx('s1a',{t:fmt(p.t),T:fmt(p.T),n:r.n}),tx('s1b',{N0:fmt(p.N0),e:sup(r.n),N:big(r.N)})],ans:tx('a1',{n:r.n,N:big(r.N)})};
  const c2=pick([8,14,16,20,24,46]);
  const q2={q:tx('q2',{c:c2}),steps:[tx('s2a',{c:c2}),tx('s2b',{c:c2,h:c2/2})],ans:tx('a2',{c:c2,h:c2/2})};
  const T3=pick([6,8,12]), n3=pick([3,4,5,6]), t3=T3*n3;
  const q3={q:tx('q3',{T:T3,t:t3}),steps:[tx('s1a',{t:t3,T:T3,n:n3}),`1 × 2${sup(n3)} = ${Math.pow(2,n3)}`],ans:tx('a3',{N:Math.pow(2,n3)})};
  const N4=pick([10,25,50,100]), n4=pick([3,4,5]), T4=pick([12,20,24]), M4=N4*Math.pow(2,n4);
  const q4={q:tx('q4',{N0:N4,T:T4,N:fmt(M4)}),steps:[tx('s4a',{N:fmt(M4),N0:N4,r:Math.pow(2,n4),e:sup(n4),n:n4}),tx('s4b',{n:n4,T:T4,t:n4*T4})],ans:tx('a4',{t:n4*T4})};
  const m5=pick([20,25,40,50,60]), T5=pick([12,20,24]);
  const q5={q:tx('q5',{m:m5,T:T5}),steps:[tx('s5a'),`${m5} ÷ 1000 × ${T5} = ${fmt(m5/1000*T5,2)} h`],ans:tx('a5',{x:fmt(m5/1000*T5,2)})};
  const x6=pick([3,5,6.5,8,12]);
  const q6={q:tx('q6',{x:fmt(x6)}),steps:[tx('s6a'),`${fmt(x6)} × 2 = ${fmt(2*x6)}; ${fmt(2*x6)} ÷ 2 = ${fmt(x6)}`],ans:tx('a6',{d:fmt(2*x6),x:fmt(x6)})};
  const k7=pick(['pro','meta','ana','telo','s']);
  const q7={q:tx('q7.'+k7),steps:[tx('s7a'),tx('a7.'+k7)],ans:tx('a7.'+k7)};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  const K=x.KW, aft=n=>x.raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().toLowerCase().slice(0,24), bef=n=>x.raw.slice(Math.max(0,n.at-16),n.at).toLowerCase();
  nums.forEach(n=>{ if(n.v===2&&n.u==='n'){ n.kind='used'; return; } if(n.kind&&n.kind!=='used'&&n.kind!=='length') return; if(n.kind==='used') return;
    const a=aft(n), b=bef(n);
    if(x.has(a.slice(0,14),K.chrom)||/2n\s*=\s*$/.test(b)){ if(n.v>=2&&n.v<=80){ setP('c',Math.round(n.v/2)*2); n.kind='used'; } return; }
    const hrs=/^(h|hrs?|hours?)\b/.test(a)||x.has(a.slice(0,10),K.hour), days=x.has(a.slice(0,10),K.day);
    if(hrs||days){ const v=n.v*(days?24:1); if(x.has(b,K.every)) setP('T',v); else setP('t',v,tx('p.t')+' = '+fmt(v)+' h'); n.kind='used'; return; }
    if(x.has(a.slice(0,12),K.cell)){ setP('N0',n.v); n.kind='used'; } }); },
tests:[
  ["en","moong sprout root tip: 50 cells, cell cycle 12 hours, after 48 hours, 22 chromosomes","root",{"N0":50,"T":12,"t":48,"c":22}],
  ["en","healing a scraped knee: 200 skin cells divide every 24 h, after 3 days","cut",{"N0":200,"T":24,"t":72,"c":46}],
  ["en","onion root tip under the microscope: 10 cells, mitosis every 20 hours, for 60 hours, 16 chromosomes","onion",{"N0":10,"T":20,"t":60,"c":16}],
  ["en","cell doubling in a petri dish: 100 cells, one division every 24 h, after 96 h","count",{"N0":100,"T":24,"t":96,"c":46}],
  ["es","mitosis en una herida que sana: 200 células de la piel se dividen cada 24 horas, durante 72 horas","cut",{"N0":200,"T":24,"t":72,"c":46}],
  ["hi","प्याज की जड़ का शीर्ष सूक्ष्मदर्शी से: 10 कोशिकाएँ, हर 20 घंटे में समसूत्री विभाजन, 60 घंटे बाद","onion",{"N0":10,"T":20,"t":60,"c":16}],
  ["te","మొలకెత్తిన పెసల వేరు కొన: 50 కణాలు, ప్రతి 12 గంటలకు కణ విభజన, 48 గంటల తర్వాత","root",{"N0":50,"T":12,"t":48,"c":22}],
  ["ta","பெட்ரி தட்டில் செல் பகுப்பு: 100 செல்கள், ஒவ்வொரு 24 மணி நேரத்துக்கும் ஒரு பகுப்பு, 96 மணி நேரம்","count",{"N0":100,"T":24,"t":96,"c":46}],
  ["kn","ಗಾಯ ಗುಣವಾಗುವಾಗ ಚರ್ಮದ 200 ಜೀವಕೋಶಗಳು, ಪ್ರತಿ 24 ಗಂಟೆಗೆ ವಿಭಜನೆ, 3 ದಿನಗಳ ನಂತರ","cut",{"N0":200,"T":24,"t":72,"c":46}]
],
i18n:{
 en:{
  "sw.i.root1":"A seed sprouts. At the root tip, {N0} cell divide, each one once every {T} h (hours). We watch for {t} h.","sw.i.root":"A seed sprouts. At the root tip, {N0} cells divide, each one once every {T} h (hours). We watch for {t} h.","sw.i.cut":"You cut your skin. At the edge, {N0} skin cells divide, each one once every {T} h (hours). We watch for {t} h.","sw.i.onion1":"In the lab, an onion root tip has {N0} dividing cell. Each divides once every {T} h (hours). We watch for {t} h.","sw.i.onion":"In the lab, an onion root tip has {N0} dividing cells. Each divides once every {T} h (hours). We watch for {t} h.","sw.i.count1":"A lab dish starts with {N0} cell. Each divides once every {T} h (hours). We count them after {t} h.","sw.i.count":"A lab dish starts with {N0} cells. Each divides once every {T} h (hours). We count them after {t} h.","sw.mit":"In <b>mitosis</b> one cell splits into 2 identical cells. Each new cell gets the full set of {c} <b>chromosomes</b> (packages of DNA, the cell's instructions), because each one is copied first.","sw.zero1":"{t} ÷ {T} is less than 1, so no cell has finished dividing yet: still <b>{N0}</b> cell.","sw.zero":"{t} ÷ {T} is less than 1, so no cell has finished dividing yet: still <b>{N0}</b> cells.","sw.div1":"Number of divisions: {t} ÷ {T} = {q}, so <b>{n}</b> full division. Each one doubles the cells: {N0} × 2{sup} = {N0} × {pow} = <b>{N} cells</b>.","sw.div":"Number of divisions: {t} ÷ {T} = {q}, so <b>{n}</b> full divisions. Each one doubles the cells: {N0} × 2{sup} = {N0} × {pow} = <b>{N} cells</b>.","sw.real":"Real cells would run out of food and space long before this.","sw.next":"The next split comes in {next} h.","sw.n.root":"Only the tip divides; the cells behind it just get longer, so the root grows.","sw.n.cut":"The new copies fill the gap, so the cut heals.","sw.n.onion":"Under the microscope most cells are resting; the few with visible chromosomes are the ones dividing.","sw.n.count":"Doubling grows very fast: 1 → 2 → 4 → 8 → 16…","sw.try":"Try it: raise the time slider and watch the blue bars (cells after each division) grow taller.",
  "gb.c1":"Cell-cycle control: checkpoints at G1 (is the cell big enough, is the DNA undamaged?), G2 (is all the DNA copied correctly?) and M (is every chromosome attached to the spindle?). Cyclins rise and fall to switch on cyclin-dependent kinases that push the cycle on. If damage can't be repaired, the cell undergoes apoptosis; cancer cells ignore these checks.",
  "gb.cq.g1":"A skin cell's DNA is damaged by UV light just before it would copy its DNA. Which checkpoint should stop it, and what happens if the damage can't be repaired?",
  "gb.cq.g2":"A cell has finished S phase but part of one chromosome was not copied. Which checkpoint holds it back?",
  "gb.cq.m":"In metaphase, one chromosome is not attached to the spindle. Which checkpoint stops anaphase from starting, and why?",
  "gb.cs1":"Checkpoints: G1 (before copying), G2 (before mitosis), M (before chromosomes separate)",
  "gb.cs.g1":"Damaged DNA must not be copied",
  "gb.cs.g2":"Unfinished copying must be completed before mitosis",
  "gb.cs.m":"Sister chromatids must not separate until all are attached",
  "gb.ca.g1":"G1 checkpoint; if unrepaired, apoptosis (programmed cell death)",
  "gb.ca.g2":"G2 checkpoint",
  "gb.ca.m":"M (spindle) checkpoint: otherwise daughter cells get the wrong chromosome number",
  "t5":"Cell cycle: interphase = G1 (the cell grows, makes proteins), S (DNA is copied: content 2C → 4C, chromosome number unchanged) and G2 (proteins for division); then the M phase (mitosis + cytokinesis). In a human cell in culture one cycle takes about 24 h and the M phase only about 1 h. Cells that stop dividing (nerve cells) rest in G0.",
  "t6":"Stages: prophase (chromatin condenses into chromosomes, centrioles move apart, nucleolus and nuclear envelope disappear); metaphase (chromosomes line up on the metaphase plate, spindle fibres hold their kinetochores); anaphase (centromeres split, chromatids move to opposite poles); telophase (envelope and nucleolus reform). Cytokinesis: a furrow in animal cells, a cell plate in plant cells. Significance: growth, repair, replacement of cells and keeping the chromosome number.",
  "q5":"In an onion root tip, {m} of 1000 cells are in mitosis, and one cell cycle takes {T} h. About how long does the M phase last?",
  "s5a":"Fraction of cells in a phase ≈ fraction of the cycle spent in it",
  "a5":"about {x} h",
  "q6":"A cell in G1 has {x} pg of DNA. How much DNA does it have in G2, and how much does each daughter cell get after mitosis?",
  "s6a":"S phase copies the DNA: 2C → 4C; mitosis shares it equally",
  "a6":"G2: {d} pg; each daughter: {x} pg",
  "q7.pro":"Chromosomes become visible, the nuclear envelope breaks down and the centrioles move apart. Which stage?",
  "q7.meta":"Chromosomes lie in one plane at the cell's equator, each attached by its kinetochores to spindle fibres. Which stage?",
  "q7.ana":"Centromeres split and the sister chromatids move towards opposite poles. Which stage?",
  "q7.telo":"Chromosomes reach the poles and uncoil, and a nuclear envelope forms around each set. Which stage?",
  "q7.s":"No chromosomes are visible, but the DNA content doubles. Which stage?",
  "s7a":"Follow the chromosomes: appear → line up → separate → reach the poles",
  "a7.pro":"prophase",
  "a7.meta":"metaphase",
  "a7.ana":"anaphase",
  "a7.telo":"telophase",
  "a7.s":"S phase of interphase",
  "name":"Cell Division: Mitosis",
  "fsub":"each mitosis turns 1 cell into 2 identical cells with the same chromosome number (2n)",
  "idea":"Before a cell divides it copies its chromosomes. Mitosis shares them out equally, so the 2 new cells are copies of the parent. Each division doubles the number of cells.",
  "p.N0":"cells at the start","p.T":"time for one division (cell cycle)","p.t":"time passed","p.c":"chromosome number (2n)",
  "ex.root":"🌱 Sprouting seed: root tip","ex.cut":"🩹 Healing a cut","ex.onion":"🔬 Onion root-tip lab","ex.count":"🧫 Counting cells in a dish",
  "v.n":"divisions so far","v.N":"cells now","v.next":"next division in","v.chr":"chromosomes in each new cell","v.mei":"after meiosis (a glance)","v.k1000":"time to grow 1000 times",
  "c.zone":"cells divide here","c.newcells":"new skin cells","c.dividing":"dividing cells","c.dish":"culture dish","c.cells":"{N} cells",
  "c.inter":"Interphase: DNA copied","c.pro":"Prophase","c.meta":"Metaphase","c.ana":"Anaphase","c.telo":"Telophase: 2 cells","c.each":"2n = {c} in each",
  "c.bars":"cells after each division","c.mit":"Mitosis: 2 cells, {c} each","c.mei":"Meiosis: 4 cells, {h} each",
  "t1":"In {t} h, with one division every {T} h, the cells divide {n} times: {N0} × 2{e} = {N} cells.",
  "t2":"Every new cell gets the full set of {c} chromosomes, the same as the parent cell, because each chromosome was copied first.",
  "t3.root":"Ask: which part of a root grows? Only the tip divides by mitosis; the cells behind it just get longer.",
  "t3.cut":"Skin cells at the edges of a cut divide by mitosis and fill the gap with exact copies, so the skin heals.",
  "t3.onion":"On the onion root-tip slide most cells are in interphase; count how many show chromosomes to see which are dividing.",
  "t3.count":"Doubling grows fast: 1 → 2 → 4 → 8 … after 10 divisions one cell has become 1024 cells.",
  "t4":"A glance at meiosis: one cell divides twice into 4 cells with half the chromosomes ({c} → {h}). Mitosis keeps the number; meiosis halves it.",
  "q1":"On the board: {N0} cells, one division every {T} h, for {t} h. How many divisions happen, and how many cells are there?",
  "s1a":"Divisions n = {t} ÷ {T} = {n} (whole divisions)",
  "s1b":"Cells = {N0} × 2{e} = {N}",
  "a1":"{n} divisions, {N} cells",
  "q2":"A cell with {c} chromosomes divides by mitosis. How many chromosomes does each new cell have? How many would each cell have after meiosis?",
  "s2a":"Mitosis copies each chromosome and shares them equally: each new cell has {c}",
  "s2b":"Meiosis halves the number: {c} ÷ 2 = {h}",
  "a2":"mitosis: {c}; meiosis: {h}",
  "q3":"One cell divides every {T} h. How many cells are there after {t} h?",
  "a3":"{N} cells",
  "q4":"{N0} cells divide every {T} h. How long until there are {N} cells?",
  "s4a":"{N} ÷ {N0} = {r} = 2{e}, so {n} divisions",
  "s4b":"Time = {n} × {T} = {t} h",
  "a4":"{t} h"
 },
 es:{
  "sw.i.root1":"Una semilla germina. En la punta de la raíz, {N0} célula se divide una vez cada {T} h (horas). Observamos durante {t} h.","sw.i.root":"Una semilla germina. En la punta de la raíz, {N0} células se dividen, cada una una vez cada {T} h (horas). Observamos durante {t} h.","sw.i.cut":"Te cortas la piel. En el borde, {N0} células de la piel se dividen, cada una una vez cada {T} h (horas). Observamos durante {t} h.","sw.i.onion1":"En el laboratorio, la punta de una raíz de cebolla tiene {N0} célula que se divide. Se divide una vez cada {T} h (horas). Observamos durante {t} h.","sw.i.onion":"En el laboratorio, la punta de una raíz de cebolla tiene {N0} células que se dividen. Cada una se divide una vez cada {T} h (horas). Observamos durante {t} h.","sw.i.count1":"Una placa de laboratorio empieza con {N0} célula. Se divide una vez cada {T} h (horas). Las contamos después de {t} h.","sw.i.count":"Una placa de laboratorio empieza con {N0} células. Cada una se divide una vez cada {T} h (horas). Las contamos después de {t} h.","sw.mit":"En la <b>mitosis</b> una célula se divide en 2 células idénticas. Cada célula nueva recibe el juego completo de {c} <b>cromosomas</b> (paquetes de ADN, las instrucciones de la célula), porque antes se copia cada uno.","sw.zero1":"{t} ÷ {T} es menos que 1, así que ninguna célula ha terminado de dividirse: sigue habiendo <b>{N0}</b> célula.","sw.zero":"{t} ÷ {T} es menos que 1, así que ninguna célula ha terminado de dividirse: sigue habiendo <b>{N0}</b> células.","sw.div1":"Número de divisiones: {t} ÷ {T} = {q}, así que hay <b>{n}</b> división completa. Cada una duplica las células: {N0} × 2{sup} = {N0} × {pow} = <b>{N} células</b>.","sw.div":"Número de divisiones: {t} ÷ {T} = {q}, así que hay <b>{n}</b> divisiones completas. Cada una duplica las células: {N0} × 2{sup} = {N0} × {pow} = <b>{N} células</b>.","sw.real":"Las células reales se quedarían sin alimento y sin espacio mucho antes.","sw.next":"La siguiente división llega en {next} h.","sw.n.root":"Solo se divide la punta; las células de detrás solo se alargan, y así crece la raíz.","sw.n.cut":"Las copias nuevas rellenan el hueco, y así la herida se cura.","sw.n.onion":"Al microscopio, la mayoría de las células están en reposo; las pocas con cromosomas visibles son las que se están dividiendo.","sw.n.count":"Duplicar crece muy rápido: 1 → 2 → 4 → 8 → 16…","sw.try":"Pruébalo: sube el control de tiempo y mira cómo crecen las barras azules (células después de cada división).",
  "gb.c1":"Control del ciclo celular: puntos de control en G1 (¿la célula es bastante grande y su ADN está intacto?), G2 (¿se copió bien todo el ADN?) y M (¿cada cromosoma está unido al huso?). Las ciclinas suben y bajan para activar quinasas dependientes de ciclina que hacen avanzar el ciclo. Si el daño no se repara, la célula entra en apoptosis; las células cancerosas ignoran estos controles.",
  "gb.cq.g1":"El ADN de una célula de la piel se daña por luz UV justo antes de copiarse. ¿Qué punto de control debe detenerla y qué pasa si el daño no se repara?",
  "gb.cq.g2":"Una célula terminó la fase S pero parte de un cromosoma no se copió. ¿Qué punto de control la retiene?",
  "gb.cq.m":"En metafase, un cromosoma no está unido al huso. ¿Qué punto de control impide que empiece la anafase y por qué?",
  "gb.cs1":"Puntos de control: G1 (antes de copiar), G2 (antes de la mitosis), M (antes de separar cromosomas)",
  "gb.cs.g1":"El ADN dañado no debe copiarse",
  "gb.cs.g2":"La copia incompleta debe terminarse antes de la mitosis",
  "gb.cs.m":"Las cromátidas hermanas no deben separarse hasta que todas estén unidas",
  "gb.ca.g1":"punto de control G1; si no se repara, apoptosis (muerte celular programada)",
  "gb.ca.g2":"punto de control G2",
  "gb.ca.m":"punto de control M (del huso): si no, las células hijas reciben un número equivocado de cromosomas",
  "t5":"Ciclo celular: interfase = G1 (la célula crece y fabrica proteínas), S (se copia el ADN: contenido 2C → 4C, el número de cromosomas no cambia) y G2 (proteínas para la división); luego la fase M (mitosis + citocinesis). En una célula humana en cultivo un ciclo dura unas 24 h y la fase M solo 1 h. Las células que dejan de dividirse (neuronas) quedan en G0.",
  "t6":"Etapas: profase (la cromatina se condensa en cromosomas, los centriolos se separan, desaparecen el nucléolo y la envoltura nuclear); metafase (los cromosomas se alinean en la placa ecuatorial, las fibras del huso sujetan sus cinetocoros); anafase (los centrómeros se dividen y las cromátidas van a polos opuestos); telofase (se rehacen la envoltura y el nucléolo). Citocinesis: un surco en células animales, una placa celular en vegetales. Importancia: crecimiento, reparación, reposición de células y mantener el número de cromosomas.",
  "q5":"En la punta de una raíz de cebolla, {m} de 1000 células están en mitosis, y un ciclo celular dura {T} h. ¿Cuánto dura aproximadamente la fase M?",
  "s5a":"Fracción de células en una fase ≈ fracción del ciclo que dura",
  "a5":"unas {x} h",
  "q6":"Una célula en G1 tiene {x} pg de ADN. ¿Cuánto ADN tiene en G2 y cuánto recibe cada célula hija tras la mitosis?",
  "s6a":"La fase S copia el ADN: 2C → 4C; la mitosis lo reparte por igual",
  "a6":"G2: {d} pg; cada hija: {x} pg",
  "q7.pro":"Los cromosomas se hacen visibles, la envoltura nuclear se rompe y los centriolos se separan. ¿Qué etapa?",
  "q7.meta":"Los cromosomas están en un plano en el ecuador de la célula, unidos por sus cinetocoros a las fibras del huso. ¿Qué etapa?",
  "q7.ana":"Los centrómeros se dividen y las cromátidas hermanas van hacia polos opuestos. ¿Qué etapa?",
  "q7.telo":"Los cromosomas llegan a los polos y se desenrollan, y se forma una envoltura nuclear alrededor de cada grupo. ¿Qué etapa?",
  "q7.s":"No se ven cromosomas, pero el contenido de ADN se duplica. ¿Qué etapa?",
  "s7a":"Sigue a los cromosomas: aparecen → se alinean → se separan → llegan a los polos",
  "a7.pro":"profase",
  "a7.meta":"metafase",
  "a7.ana":"anafase",
  "a7.telo":"telofase",
  "a7.s":"fase S de la interfase",
  "name":"División celular: mitosis",
  "fsub":"cada mitosis convierte 1 célula en 2 células idénticas con el mismo número de cromosomas (2n)",
  "idea":"Antes de dividirse, la célula copia sus cromosomas. La mitosis los reparte por igual, así que las 2 células nuevas son copias de la madre. Cada división duplica el número de células.",
  "p.N0":"células al inicio","p.T":"tiempo de una división (ciclo celular)","p.t":"tiempo transcurrido","p.c":"número de cromosomas (2n)",
  "ex.root":"🌱 Semilla germinando: punta de la raíz","ex.cut":"🩹 Una herida que sana","ex.onion":"🔬 Práctica de raíz de cebolla","ex.count":"🧫 Contar células en una placa",
  "v.n":"divisiones hasta ahora","v.N":"células ahora","v.next":"próxima división en","v.chr":"cromosomas en cada célula nueva","v.mei":"tras la meiosis (un vistazo)","v.k1000":"tiempo para crecer 1000 veces",
  "c.zone":"aquí se dividen","c.newcells":"células nuevas de piel","c.dividing":"células en división","c.dish":"placa de cultivo","c.cells":"{N} células",
  "c.inter":"Interfase: ADN copiado","c.pro":"Profase","c.meta":"Metafase","c.ana":"Anafase","c.telo":"Telofase: 2 células","c.each":"2n = {c} en cada una",
  "c.bars":"células tras cada división","c.mit":"Mitosis: 2 células, {c} cada una","c.mei":"Meiosis: 4 células, {h} cada una",
  "t1":"En {t} h, con una división cada {T} h, las células se dividen {n} veces: {N0} × 2{e} = {N} células.",
  "t2":"Cada célula nueva recibe el juego completo de {c} cromosomas, igual que la célula madre, porque cada cromosoma se copió antes.",
  "t3.root":"Pregunta: ¿qué parte de la raíz crece? Solo la punta se divide por mitosis; las células de detrás solo se alargan.",
  "t3.cut":"Las células de la piel en los bordes de la herida se dividen por mitosis y llenan el hueco con copias exactas: la piel se cura.",
  "t3.onion":"En la preparación de raíz de cebolla casi todas las células están en interfase; cuenta cuántas muestran cromosomas para ver cuáles se dividen.",
  "t3.count":"Duplicar crece muy rápido: 1 → 2 → 4 → 8 … tras 10 divisiones una célula se ha convertido en 1024.",
  "t4":"Un vistazo a la meiosis: una célula se divide dos veces y da 4 células con la mitad de cromosomas ({c} → {h}). La mitosis mantiene el número; la meiosis lo reduce a la mitad.",
  "q1":"En la pizarra: {N0} células, una división cada {T} h, durante {t} h. ¿Cuántas divisiones hay y cuántas células resultan?",
  "s1a":"Divisiones n = {t} ÷ {T} = {n} (divisiones completas)",
  "s1b":"Células = {N0} × 2{e} = {N}",
  "a1":"{n} divisiones, {N} células",
  "q2":"Una célula con {c} cromosomas se divide por mitosis. ¿Cuántos cromosomas tiene cada célula nueva? ¿Y cada célula tras la meiosis?",
  "s2a":"La mitosis copia cada cromosoma y los reparte por igual: cada célula nueva tiene {c}",
  "s2b":"La meiosis reduce el número a la mitad: {c} ÷ 2 = {h}",
  "a2":"por mitosis: {c}; por meiosis: {h}",
  "q3":"Una célula se divide cada {T} h. ¿Cuántas células hay después de {t} h?",
  "a3":"{N} células",
  "q4":"{N0} células se dividen cada {T} h. ¿Cuánto tardan en llegar a {N} células?",
  "s4a":"{N} ÷ {N0} = {r} = 2{e}, así que {n} divisiones",
  "s4b":"Tiempo = {n} × {T} = {t} h",
  "a4":"{t} h"
 },
 hi:{
  "sw.i.root1":"एक बीज अंकुरित होता है। मूल शीर्ष पर {N0} कोशिका हर {T} h (घंटे) में एक बार विभाजित होती है। हम {t} h तक देखते हैं।","sw.i.root":"एक बीज अंकुरित होता है। मूल शीर्ष पर {N0} कोशिकाएँ विभाजित होती हैं, हर एक {T} h (घंटे) में एक बार। हम {t} h तक देखते हैं।","sw.i.cut":"आपकी त्वचा कट जाती है। किनारे पर त्वचा की {N0} कोशिकाएँ विभाजित होती हैं, हर एक {T} h (घंटे) में एक बार। हम {t} h तक देखते हैं।","sw.i.onion1":"प्रयोगशाला में प्याज के मूल शीर्ष में {N0} विभाजित होने वाली कोशिका है। वह हर {T} h (घंटे) में एक बार विभाजित होती है। हम {t} h तक देखते हैं।","sw.i.onion":"प्रयोगशाला में प्याज के मूल शीर्ष में {N0} विभाजित होने वाली कोशिकाएँ हैं। हर एक {T} h (घंटे) में एक बार विभाजित होती है। हम {t} h तक देखते हैं।","sw.i.count1":"प्रयोगशाला की एक प्लेट में शुरू में {N0} कोशिका है। वह हर {T} h (घंटे) में एक बार विभाजित होती है। हम {t} h बाद गिनती करते हैं।","sw.i.count":"प्रयोगशाला की एक प्लेट में शुरू में {N0} कोशिकाएँ हैं। हर एक {T} h (घंटे) में एक बार विभाजित होती है। हम {t} h बाद गिनती करते हैं।","sw.mit":"<b>समसूत्री विभाजन</b> में एक कोशिका 2 एक जैसी कोशिकाओं में बँटती है। हर नई कोशिका को {c} <b>गुणसूत्रों</b> (डीएनए के पैकेट, कोशिका के निर्देश) का पूरा सेट मिलता है, क्योंकि हर गुणसूत्र पहले कॉपी होता है।","sw.zero1":"{t} ÷ {T} का मान 1 से कम है, इसलिए अभी किसी कोशिका का विभाजन पूरा नहीं हुआ: अब भी <b>{N0}</b> कोशिका है।","sw.zero":"{t} ÷ {T} का मान 1 से कम है, इसलिए अभी किसी कोशिका का विभाजन पूरा नहीं हुआ: अब भी <b>{N0}</b> कोशिकाएँ हैं।","sw.div1":"विभाजनों की संख्या: {t} ÷ {T} = {q}, यानी <b>{n}</b> पूरा विभाजन। हर विभाजन कोशिकाओं को दोगुना करता है: {N0} × 2{sup} = {N0} × {pow} = <b>{N} कोशिकाएँ</b>।","sw.div":"विभाजनों की संख्या: {t} ÷ {T} = {q}, यानी <b>{n}</b> पूरे विभाजन। हर विभाजन कोशिकाओं को दोगुना करता है: {N0} × 2{sup} = {N0} × {pow} = <b>{N} कोशिकाएँ</b>।","sw.real":"असली कोशिकाओं का भोजन और जगह इससे बहुत पहले ही खत्म हो जाती।","sw.next":"अगला विभाजन {next} h में होगा।","sw.n.root":"केवल शीर्ष विभाजित होता है; उसके पीछे की कोशिकाएँ बस लंबी होती हैं, इसलिए जड़ बढ़ती है।","sw.n.cut":"नई प्रतियाँ खाली जगह भर देती हैं, इसलिए घाव भर जाता है।","sw.n.onion":"सूक्ष्मदर्शी में ज़्यादातर कोशिकाएँ विश्राम में दिखती हैं; जिन थोड़ी-सी कोशिकाओं में गुणसूत्र दिखते हैं, वही विभाजित हो रही हैं।","sw.n.count":"दोगुना होना बहुत तेज़ी से बढ़ता है: 1 → 2 → 4 → 8 → 16…","sw.try":"करके देखिए: समय का स्लाइडर बढ़ाइए और नीली पट्टियों (हर विभाजन के बाद कोशिकाएँ) को ऊँचा होते देखिए।",
  "gb.c1":"कोशिका चक्र नियंत्रण: G1 (क्या कोशिका पर्याप्त बड़ी है, क्या डीएनए सुरक्षित है?), G2 (क्या पूरा डीएनए सही कॉपी हुआ?) और M (क्या हर गुणसूत्र तर्कु से जुड़ा है?) पर जाँच बिंदु। साइक्लिन घटते-बढ़ते हैं और साइक्लिन-आश्रित काइनेज़ को चालू करते हैं जो चक्र आगे बढ़ाते हैं। क्षति ठीक न हो सके तो कोशिका एपोप्टोसिस से मरती है; कैंसर कोशिकाएँ इन जाँचों को अनदेखा करती हैं।",
  "gb.cq.g1":"त्वचा की एक कोशिका का डीएनए, प्रतिकृति से ठीक पहले पराबैंगनी प्रकाश से क्षतिग्रस्त होता है। कौन-सा जाँच बिंदु उसे रोकेगा, और क्षति ठीक न हो तो क्या होगा?",
  "gb.cq.g2":"एक कोशिका ने S प्रावस्था पूरी की, पर एक गुणसूत्र का कुछ भाग कॉपी नहीं हुआ। कौन-सा जाँच बिंदु उसे रोकता है?",
  "gb.cq.m":"मध्यावस्था में एक गुणसूत्र तर्कु से नहीं जुड़ा है। कौन-सा जाँच बिंदु पश्चावस्था शुरू होने से रोकता है, और क्यों?",
  "gb.cs1":"जाँच बिंदु: G1 (प्रतिकृति से पहले), G2 (समसूत्रण से पहले), M (गुणसूत्र अलग होने से पहले)",
  "gb.cs.g1":"क्षतिग्रस्त डीएनए की प्रतिकृति नहीं होनी चाहिए",
  "gb.cs.g2":"अधूरी प्रतिकृति समसूत्रण से पहले पूरी होनी चाहिए",
  "gb.cs.m":"सभी जुड़ने तक संतति क्रोमैटिड अलग नहीं होने चाहिए",
  "gb.ca.g1":"G1 जाँच बिंदु; ठीक न हो तो एपोप्टोसिस (क्रमादेशित कोशिका मृत्यु)",
  "gb.ca.g2":"G2 जाँच बिंदु",
  "gb.ca.m":"M (तर्कु) जाँच बिंदु: नहीं तो संतति कोशिकाओं में गुणसूत्र संख्या गलत होगी",
  "t5":"कोशिका चक्र: अंतरावस्था = G1 (कोशिका बढ़ती है, प्रोटीन बनाती है), S (डी.एन.ए. की प्रतिकृति: मात्रा 2C → 4C, गुणसूत्र संख्या वही) और G2 (विभाजन के प्रोटीन); फिर M प्रावस्था (समसूत्री विभाजन + कोशिकाद्रव्य विभाजन)। संवर्धन में मानव कोशिका का एक चक्र लगभग 24 घंटे का और M प्रावस्था केवल 1 घंटे की होती है। विभाजन रोक चुकी कोशिकाएँ (तंत्रिका कोशिकाएँ) G0 में रहती हैं।",
  "t6":"अवस्थाएँ: पूर्वावस्था (क्रोमैटिन संघनित होकर गुणसूत्र बनता है, तारककेंद्र अलग होते हैं, केंद्रिक और केंद्रक आवरण लुप्त); मध्यावस्था (गुणसूत्र मध्यवर्ती पट्टिका पर पंक्ति में, तर्कु तंतु उनके काइनेटोकोर पकड़ते हैं); पश्चावस्था (गुणसूत्रबिंदु बँटते हैं, अर्धगुणसूत्र विपरीत ध्रुवों की ओर); अंत्यावस्था (आवरण और केंद्रिक फिर बनते हैं)। कोशिकाद्रव्य विभाजन: जंतु कोशिका में खाँच, पादप कोशिका में कोशिका पट्टिका। महत्त्व: वृद्धि, मरम्मत, कोशिकाओं का प्रतिस्थापन और गुणसूत्र संख्या बनाए रखना।",
  "q5":"प्याज़ की जड़ के सिरे में 1000 में से {m} कोशिकाएँ समसूत्री विभाजन में हैं, और एक कोशिका चक्र {T} घंटे का है। M प्रावस्था लगभग कितनी देर चलती है?",
  "s5a":"किसी प्रावस्था में कोशिकाओं का अंश ≈ चक्र में उस प्रावस्था के समय का अंश",
  "a5":"लगभग {x} घंटे",
  "q6":"G1 में एक कोशिका में {x} pg डी.एन.ए. है। G2 में कितना होगा, और समसूत्री विभाजन के बाद हर संतति कोशिका को कितना मिलेगा?",
  "s6a":"S प्रावस्था डी.एन.ए. की प्रतिकृति बनाती है: 2C → 4C; समसूत्री विभाजन बराबर बाँटता है",
  "a6":"G2: {d} pg; हर संतति: {x} pg",
  "q7.pro":"गुणसूत्र दिखने लगते हैं, केंद्रक आवरण टूटता है और तारककेंद्र अलग होते हैं। कौन-सी अवस्था?",
  "q7.meta":"गुणसूत्र कोशिका के मध्य एक तल में हैं, हर एक काइनेटोकोर से तर्कु तंतुओं से जुड़ा। कौन-सी अवस्था?",
  "q7.ana":"गुणसूत्रबिंदु बँटते हैं और सह-अर्धगुणसूत्र विपरीत ध्रुवों की ओर जाते हैं। कौन-सी अवस्था?",
  "q7.telo":"गुणसूत्र ध्रुवों पर पहुँचकर खुल जाते हैं, और हर समूह के चारों ओर केंद्रक आवरण बनता है। कौन-सी अवस्था?",
  "q7.s":"गुणसूत्र नहीं दिखते, पर डी.एन.ए. की मात्रा दोगुनी हो जाती है। कौन-सी अवस्था?",
  "s7a":"गुणसूत्रों को देखिए: प्रकट → पंक्ति → अलग → ध्रुवों पर",
  "a7.pro":"पूर्वावस्था",
  "a7.meta":"मध्यावस्था",
  "a7.ana":"पश्चावस्था",
  "a7.telo":"अंत्यावस्था",
  "a7.s":"अंतरावस्था की S प्रावस्था",
  "name":"कोशिका विभाजन: समसूत्री विभाजन",
  "fsub":"हर समसूत्री विभाजन 1 कोशिका से 2 एक जैसी कोशिकाएँ बनाता है, गुणसूत्रों की संख्या (2n) वही रहती है",
  "idea":"विभाजन से पहले कोशिका अपने गुणसूत्रों की प्रतिलिपि बनाती है। समसूत्री विभाजन उन्हें बराबर बाँटता है, इसलिए 2 नई कोशिकाएँ जनक कोशिका जैसी होती हैं। हर विभाजन कोशिकाओं की संख्या दोगुनी करता है।",
  "p.N0":"शुरू में कोशिकाएँ","p.T":"एक विभाजन का समय (कोशिका चक्र)","p.t":"बीता समय","p.c":"गुणसूत्र संख्या (2n)",
  "ex.root":"🌱 अंकुरित बीज: मूल शीर्ष","ex.cut":"🩹 घाव का भरना","ex.onion":"🔬 प्याज मूल शीर्ष प्रयोग","ex.count":"🧫 प्लेट में कोशिकाएँ गिनना",
  "v.n":"अब तक विभाजन","v.N":"अभी कोशिकाएँ","v.next":"अगला विभाजन","v.chr":"हर नई कोशिका में गुणसूत्र","v.mei":"अर्धसूत्री विभाजन के बाद (झलक)","v.k1000":"1000 गुना बढ़ने का समय",
  "c.zone":"यहाँ विभाजन होता है","c.newcells":"त्वचा की नई कोशिकाएँ","c.dividing":"विभाजित होती कोशिकाएँ","c.dish":"संवर्धन प्लेट","c.cells":"{N} कोशिकाएँ",
  "c.inter":"अंतरावस्था: डीएनए की प्रतिलिपि","c.pro":"पूर्वावस्था","c.meta":"मध्यावस्था","c.ana":"पश्चावस्था","c.telo":"अंत्यावस्था: 2 कोशिकाएँ","c.each":"हर एक में 2n = {c}",
  "c.bars":"हर विभाजन के बाद कोशिकाएँ","c.mit":"समसूत्री: 2 कोशिकाएँ, हर में {c}","c.mei":"अर्धसूत्री: 4 कोशिकाएँ, हर में {h}",
  "t1":"{t} h में, हर {T} h में एक विभाजन से, कोशिकाएँ {n} बार विभाजित होती हैं: {N0} × 2{e} = {N} कोशिकाएँ।",
  "t2":"हर नई कोशिका को पूरे {c} गुणसूत्र मिलते हैं, जनक कोशिका जितने, क्योंकि हर गुणसूत्र की पहले प्रतिलिपि बनती है।",
  "t3.root":"पूछिए: जड़ का कौन-सा भाग बढ़ता है? केवल शीर्ष समसूत्री विभाजन करता है; पीछे की कोशिकाएँ केवल लंबी होती हैं।",
  "t3.cut":"घाव के किनारों की त्वचा कोशिकाएँ समसूत्री विभाजन से खाली जगह को एक जैसी कोशिकाओं से भरती हैं, और घाव भर जाता है।",
  "t3.onion":"प्याज की जड़ की स्लाइड पर अधिकतर कोशिकाएँ अंतरावस्था में होती हैं; जिनमें गुणसूत्र दिखें उन्हें गिनिए, वे विभाजित हो रही हैं।",
  "t3.count":"दोगुना होना बहुत तेज़ बढ़ता है: 1 → 2 → 4 → 8 … 10 विभाजनों के बाद एक कोशिका 1024 बन जाती है।",
  "t4":"अर्धसूत्री विभाजन की झलक: एक कोशिका दो बार विभाजित होकर आधे गुणसूत्रों वाली 4 कोशिकाएँ बनाती है ({c} → {h})। समसूत्री संख्या वही रखता है; अर्धसूत्री उसे आधा करता है।",
  "q1":"बोर्ड पर: {N0} कोशिकाएँ, हर {T} h में एक विभाजन, कुल {t} h। कितने विभाजन होंगे और कितनी कोशिकाएँ बनेंगी?",
  "s1a":"विभाजन n = {t} ÷ {T} = {n} (पूरे विभाजन)",
  "s1b":"कोशिकाएँ = {N0} × 2{e} = {N}",
  "a1":"{n} विभाजन, {N} कोशिकाएँ",
  "q2":"{c} गुणसूत्रों वाली एक कोशिका समसूत्री विभाजन करती है। हर नई कोशिका में कितने गुणसूत्र होंगे? अर्धसूत्री विभाजन के बाद हर कोशिका में कितने होंगे?",
  "s2a":"समसूत्री विभाजन हर गुणसूत्र की प्रतिलिपि बनाकर बराबर बाँटता है: हर नई कोशिका में {c}",
  "s2b":"अर्धसूत्री विभाजन संख्या आधी करता है: {c} ÷ 2 = {h}",
  "a2":"समसूत्री: {c}; अर्धसूत्री: {h}",
  "q3":"एक कोशिका हर {T} h में विभाजित होती है। {t} h के बाद कितनी कोशिकाएँ होंगी?",
  "a3":"{N} कोशिकाएँ",
  "q4":"{N0} कोशिकाएँ हर {T} h में विभाजित होती हैं। {N} कोशिकाएँ होने में कितना समय लगेगा?",
  "s4a":"{N} ÷ {N0} = {r} = 2{e}, इसलिए {n} विभाजन",
  "s4b":"समय = {n} × {T} = {t} h",
  "a4":"{t} h"
 },
 te:{
  "sw.i.root1":"ఒక విత్తనం మొలకెత్తుతుంది. వేరు కొన వద్ద {N0} కణం ప్రతి {T} h (గంటలు) కు ఒకసారి విభజన చెందుతుంది. మనం {t} h పాటు గమనిస్తాం.","sw.i.root":"ఒక విత్తనం మొలకెత్తుతుంది. వేరు కొన వద్ద {N0} కణాలు విభజన చెందుతాయి, ఒక్కొక్కటి ప్రతి {T} h (గంటలు) కు ఒకసారి. మనం {t} h పాటు గమనిస్తాం.","sw.i.cut":"మీ చర్మం తెగుతుంది. అంచు వద్ద {N0} చర్మ కణాలు విభజన చెందుతాయి, ఒక్కొక్కటి ప్రతి {T} h (గంటలు) కు ఒకసారి. మనం {t} h పాటు గమనిస్తాం.","sw.i.onion1":"ప్రయోగశాలలో ఉల్లి వేరు కొనలో విభజన చెందే కణాలు {N0}. అది ప్రతి {T} h (గంటలు) కు ఒకసారి విభజన చెందుతుంది. మనం {t} h పాటు గమనిస్తాం.","sw.i.onion":"ప్రయోగశాలలో ఉల్లి వేరు కొనలో విభజన చెందే కణాలు {N0}. ఒక్కొక్కటి ప్రతి {T} h (గంటలు) కు ఒకసారి విభజన చెందుతుంది. మనం {t} h పాటు గమనిస్తాం.","sw.i.count1":"ఒక ప్రయోగశాల పళ్లెంలో మొదట {N0} కణం ఉంది. అది ప్రతి {T} h (గంటలు) కు ఒకసారి విభజన చెందుతుంది. {t} h తర్వాత లెక్కిస్తాం.","sw.i.count":"ఒక ప్రయోగశాల పళ్లెంలో మొదట {N0} కణాలు ఉన్నాయి. ఒక్కొక్కటి ప్రతి {T} h (గంటలు) కు ఒకసారి విభజన చెందుతుంది. {t} h తర్వాత లెక్కిస్తాం.","sw.mit":"<b>సమవిభజన</b>లో ఒక కణం విడిపోయి 2 ఒకేలాంటి కణాలు అవుతాయి. ప్రతి కొత్త కణానికి {c} <b>క్రోమోజోముల</b> (డీఎన్ఏ పొట్లాలు, కణపు సూచనలు) పూర్తి సమితి అందుతుంది, ఎందుకంటే ముందుగా ప్రతిదీ నకలు అవుతుంది.","sw.zero1":"{t} ÷ {T} విలువ 1 కంటే తక్కువ, కాబట్టి ఇంకా ఏ కణమూ విభజన పూర్తి చేయలేదు: ఇంకా <b>{N0}</b> కణమే ఉంది.","sw.zero":"{t} ÷ {T} విలువ 1 కంటే తక్కువ, కాబట్టి ఇంకా ఏ కణమూ విభజన పూర్తి చేయలేదు: ఇంకా <b>{N0}</b> కణాలే ఉన్నాయి.","sw.div1":"విభజనల సంఖ్య: {t} ÷ {T} = {q}, కాబట్టి పూర్తి విభజనలు <b>{n}</b>. ప్రతి విభజన కణాలను రెట్టింపు చేస్తుంది: {N0} × 2{sup} = {N0} × {pow} = <b>{N} కణాలు</b>.","sw.div":"విభజనల సంఖ్య: {t} ÷ {T} = {q}, కాబట్టి పూర్తి విభజనలు <b>{n}</b>. ప్రతి విభజన కణాలను రెట్టింపు చేస్తుంది: {N0} × 2{sup} = {N0} × {pow} = <b>{N} కణాలు</b>.","sw.real":"నిజమైన కణాలకు దీనికి చాలా ముందే ఆహారం, చోటు అయిపోతాయి.","sw.next":"తర్వాతి విభజన {next} h లో వస్తుంది.","sw.n.root":"కొన మాత్రమే విభజన చెందుతుంది; దాని వెనుక కణాలు పొడవు పెరుగుతాయి, అలా వేరు పెరుగుతుంది.","sw.n.cut":"కొత్త నకళ్లు ఖాళీని నింపుతాయి, అలా గాయం మానుతుంది.","sw.n.onion":"సూక్ష్మదర్శినిలో చాలా కణాలు విశ్రాంతిలో ఉంటాయి; క్రోమోజోములు కనిపించే కొన్ని కణాలే విభజన చెందుతున్నవి.","sw.n.count":"రెట్టింపు కావడం చాలా వేగంగా పెరుగుతుంది: 1 → 2 → 4 → 8 → 16…","sw.try":"ప్రయత్నించండి: సమయం స్లైడర్‌ను పెంచి, నీలి పట్టీలు (ప్రతి విభజన తర్వాత కణాలు) పొడవు పెరగడం చూడండి.",
  "gb.c1":"కణ చక్ర నియంత్రణ: G1 (కణం తగినంత పెద్దదా, డీఎన్ఏ దెబ్బతినలేదా?), G2 (డీఎన్ఏ అంతా సరిగ్గా నకలైందా?), M (ప్రతి క్రోమోజోమ్ కండెకు అతుక్కుందా?) వద్ద తనిఖీ కేంద్రాలు. సైక్లిన్లు పెరిగి తగ్గుతూ చక్రాన్ని ముందుకు నడిపే సైక్లిన్-ఆధారిత కైనేజ్‌లను మేల్కొలుపుతాయి. నష్టం సరిచేయలేకపోతే కణం అపోప్టోసిస్ చెందుతుంది; క్యాన్సర్ కణాలు ఈ తనిఖీలను పట్టించుకోవు.",
  "gb.cq.g1":"చర్మ కణం డీఎన్ఏ, నకలుకు కొద్దిముందు అతినీలలోహిత కాంతితో దెబ్బతింది. ఏ తనిఖీ కేంద్రం దాన్ని ఆపాలి, నష్టం సరికాకపోతే ఏమవుతుంది?",
  "gb.cq.g2":"ఒక కణం S దశ పూర్తి చేసింది కానీ ఒక క్రోమోజోమ్ భాగం నకలవలేదు. ఏ తనిఖీ కేంద్రం దాన్ని ఆపుతుంది?",
  "gb.cq.m":"మధ్యదశలో ఒక క్రోమోజోమ్ కండెకు అతుక్కోలేదు. ఏ తనిఖీ కేంద్రం చలనదశ ప్రారంభాన్ని ఆపుతుంది, ఎందుకు?",
  "gb.cs1":"తనిఖీ కేంద్రాలు: G1 (నకలుకు ముందు), G2 (సమవిభజనకు ముందు), M (క్రోమోజోములు విడిపోకముందు)",
  "gb.cs.g1":"దెబ్బతిన్న డీఎన్ఏ నకలు కాకూడదు",
  "gb.cs.g2":"అసంపూర్ణ నకలు సమవిభజనకు ముందే పూర్తవ్వాలి",
  "gb.cs.m":"అన్నీ అతుక్కునే వరకు సోదర క్రొమాటిడ్లు విడిపోకూడదు",
  "gb.ca.g1":"G1 తనిఖీ కేంద్రం; సరికాకపోతే అపోప్టోసిస్ (ప్రణాళికాబద్ధ కణ మరణం)",
  "gb.ca.g2":"G2 తనిఖీ కేంద్రం",
  "gb.ca.m":"M (కండె) తనిఖీ కేంద్రం: లేకపోతే పిల్ల కణాలకు తప్పు క్రోమోజోమ్ సంఖ్య వస్తుంది",
  "t5":"కణ చక్రం: అంతర్దశ = G1 (కణం పెరిగి ప్రోటీన్లు తయారు చేస్తుంది), S (డి.ఎన్.ఏ. ప్రతికృతి: పరిమాణం 2C → 4C, క్రోమోజోముల సంఖ్య మారదు), G2 (విభజన ప్రోటీన్లు); తర్వాత M దశ (సమవిభజన + కణద్రవ్య విభజన). కల్చర్‌లో మానవ కణపు ఒక చక్రానికి సుమారు 24 గంటలు, M దశకు 1 గంట మాత్రమే. విభజన ఆపిన కణాలు (నాడీకణాలు) G0లో ఉంటాయి.",
  "t6":"దశలు: ప్రథమదశ (క్రొమాటిన్ సంక్షిప్తమై క్రోమోజోములు, సెంట్రియోల్‌లు దూరమవుతాయి, కేంద్రకాంశం, కేంద్రక త్వచం మాయం); మధ్యదశ (క్రోమోజోములు మధ్యస్థ ఫలకంపై వరుసలో, కండె పోగులు కైనెటోకోర్‌లను పట్టుకుంటాయి); చలనదశ (సెంట్రోమియర్‌లు విడిపోయి క్రొమాటిడ్‌లు వ్యతిరేక ధ్రువాలకు); అంత్యదశ (త్వచం, కేంద్రకాంశం మళ్ళీ ఏర్పడతాయి). కణద్రవ్య విభజన: జంతు కణంలో గాడి, వృక్ష కణంలో కణఫలకం. ప్రాముఖ్యం: పెరుగుదల, మరమ్మతు, కణాల భర్తీ, క్రోమోజోముల సంఖ్య నిలకడ.",
  "q5":"ఉల్లి వేరు కొనలో 1000 కణాల్లో {m} సమవిభజనలో ఉన్నాయి, ఒక కణ చక్రానికి {T} గంటలు. M దశ సుమారు ఎంతసేపు?",
  "s5a":"ఒక దశలో ఉన్న కణాల భాగం ≈ చక్రంలో ఆ దశ సమయ భాగం",
  "a5":"సుమారు {x} గంటలు",
  "q6":"G1లో ఒక కణంలో {x} pg డి.ఎన్.ఏ. ఉంది. G2లో ఎంత, సమవిభజన తర్వాత ప్రతి పిల్ల కణానికి ఎంత?",
  "s6a":"S దశ డి.ఎన్.ఏ.ను ప్రతికృతి చేస్తుంది: 2C → 4C; సమవిభజన సమానంగా పంచుతుంది",
  "a6":"G2: {d} pg; ప్రతి పిల్ల కణం: {x} pg",
  "q7.pro":"క్రోమోజోములు కనిపిస్తాయి, కేంద్రక త్వచం విచ్ఛిన్నమవుతుంది, సెంట్రియోల్‌లు దూరమవుతాయి. ఏ దశ?",
  "q7.meta":"క్రోమోజోములు కణ మధ్యరేఖ వద్ద ఒకే తలంలో, ప్రతిదీ కైనెటోకోర్‌తో కండె పోగులకు అంటుకుని ఉన్నాయి. ఏ దశ?",
  "q7.ana":"సెంట్రోమియర్‌లు విడిపోయి సోదర క్రొమాటిడ్‌లు వ్యతిరేక ధ్రువాల వైపు కదులుతాయి. ఏ దశ?",
  "q7.telo":"క్రోమోజోములు ధ్రువాలను చేరి విప్పుకుంటాయి, ప్రతి సమూహం చుట్టూ కేంద్రక త్వచం ఏర్పడుతుంది. ఏ దశ?",
  "q7.s":"క్రోమోజోములు కనిపించవు, కానీ డి.ఎన్.ఏ. పరిమాణం రెట్టింపవుతుంది. ఏ దశ?",
  "s7a":"క్రోమోజోములను అనుసరించండి: కనిపిస్తాయి → వరుసలో → విడిపోతాయి → ధ్రువాలకు",
  "a7.pro":"ప్రథమదశ",
  "a7.meta":"మధ్యదశ",
  "a7.ana":"చలనదశ",
  "a7.telo":"అంత్యదశ",
  "a7.s":"అంతర్దశలో S దశ",
  "name":"కణ విభజన: సమవిభజన",
  "fsub":"ప్రతి సమవిభజన 1 కణాన్ని ఒకేలా ఉండే 2 కణాలుగా చేస్తుంది, క్రోమోజోముల సంఖ్య (2n) మారదు",
  "idea":"విభజనకు ముందు కణం తన క్రోమోజోములకు నకలు తయారుచేస్తుంది. సమవిభజన వాటిని సమానంగా పంచుతుంది, కాబట్టి 2 కొత్త కణాలు తల్లి కణం లాగే ఉంటాయి. ప్రతి విభజనతో కణాల సంఖ్య రెట్టింపు అవుతుంది.",
  "p.N0":"మొదట్లో కణాలు","p.T":"ఒక విభజనకు సమయం (కణ చక్రం)","p.t":"గడిచిన సమయం","p.c":"క్రోమోజోముల సంఖ్య (2n)",
  "ex.root":"🌱 మొలకెత్తే విత్తనం: వేరు కొన","ex.cut":"🩹 గాయం మానడం","ex.onion":"🔬 ఉల్లి వేరు కొన ప్రయోగం","ex.count":"🧫 పళ్లెంలో కణాల లెక్క",
  "v.n":"ఇప్పటి వరకు విభజనలు","v.N":"ఇప్పుడు కణాలు","v.next":"తర్వాతి విభజన","v.chr":"ప్రతి కొత్త కణంలో క్రోమోజోములు","v.mei":"క్షయకరణ విభజన తర్వాత (ఒక చూపు)","v.k1000":"1000 రెట్లు పెరగడానికి సమయం",
  "c.zone":"ఇక్కడ కణాలు విభజిస్తాయి","c.newcells":"కొత్త చర్మ కణాలు","c.dividing":"విభజిస్తున్న కణాలు","c.dish":"సంవర్ధన పళ్లెం","c.cells":"{N} కణాలు",
  "c.inter":"అంతర్దశ: డీఎన్ఏ నకలు","c.pro":"ప్రథమ దశ","c.meta":"మధ్యస్థ దశ","c.ana":"చలన దశ","c.telo":"అంత్య దశ: 2 కణాలు","c.each":"ఒక్కోదానిలో 2n = {c}",
  "c.bars":"ప్రతి విభజన తర్వాత కణాలు","c.mit":"సమవిభజన: 2 కణాలు, ఒక్కోదానిలో {c}","c.mei":"క్షయకరణ: 4 కణాలు, ఒక్కోదానిలో {h}",
  "t1":"{t} h లో, ప్రతి {T} h కు ఒక విభజనతో, కణాలు {n} సార్లు విభజిస్తాయి: {N0} × 2{e} = {N} కణాలు.",
  "t2":"ప్రతి కొత్త కణానికి పూర్తి {c} క్రోమోజోములు వస్తాయి, తల్లి కణంలో ఉన్నన్ని, ఎందుకంటే ప్రతి క్రోమోజోముకు ముందే నకలు తయారవుతుంది.",
  "t3.root":"అడగండి: వేరులో ఏ భాగం పెరుగుతుంది? కొన మాత్రమే సమవిభజన చెందుతుంది; దాని వెనుక కణాలు పొడవుగా మాత్రమే పెరుగుతాయి.",
  "t3.cut":"గాయం అంచుల దగ్గర చర్మ కణాలు సమవిభజనతో ఖాళీని అచ్చం అలాంటి కణాలతో నింపుతాయి, గాయం మానుతుంది.",
  "t3.onion":"ఉల్లి వేరు కొన స్లైడులో ఎక్కువ కణాలు అంతర్దశలో ఉంటాయి; క్రోమోజోములు కనిపించే కణాలను లెక్కించండి, అవే విభజిస్తున్నాయి.",
  "t3.count":"రెట్టింపు చాలా వేగంగా పెరుగుతుంది: 1 → 2 → 4 → 8 … 10 విభజనల తర్వాత ఒక కణం 1024 కణాలు అవుతుంది.",
  "t4":"క్షయకరణ విభజన ఒక చూపు: ఒక కణం రెండుసార్లు విభజించి సగం క్రోమోజోములున్న 4 కణాలు ఇస్తుంది ({c} → {h}). సమవిభజన సంఖ్యను అలాగే ఉంచుతుంది; క్షయకరణ సగం చేస్తుంది.",
  "q1":"బోర్డుపై: {N0} కణాలు, ప్రతి {T} h కు ఒక విభజన, మొత్తం {t} h. ఎన్ని విభజనలు జరుగుతాయి, ఎన్ని కణాలు ఉంటాయి?",
  "s1a":"విభజనలు n = {t} ÷ {T} = {n} (పూర్తి విభజనలు)",
  "s1b":"కణాలు = {N0} × 2{e} = {N}",
  "a1":"{n} విభజనలు, {N} కణాలు",
  "q2":"{c} క్రోమోజోములున్న ఒక కణం సమవిభజన చెందుతుంది. ప్రతి కొత్త కణంలో ఎన్ని క్రోమోజోములు ఉంటాయి? క్షయకరణ విభజన తర్వాత ఎన్ని ఉంటాయి?",
  "s2a":"సమవిభజన ప్రతి క్రోమోజోముకు నకలు చేసి సమానంగా పంచుతుంది: ప్రతి కొత్త కణంలో {c}",
  "s2b":"క్షయకరణ విభజన సంఖ్యను సగం చేస్తుంది: {c} ÷ 2 = {h}",
  "a2":"సమవిభజన: {c}; క్షయకరణ: {h}",
  "q3":"ఒక కణం ప్రతి {T} h కు విభజిస్తుంది. {t} h తర్వాత ఎన్ని కణాలు ఉంటాయి?",
  "a3":"{N} కణాలు",
  "q4":"{N0} కణాలు ప్రతి {T} h కు విభజిస్తాయి. {N} కణాలు కావడానికి ఎంత సమయం పడుతుంది?",
  "s4a":"{N} ÷ {N0} = {r} = 2{e}, కాబట్టి {n} విభజనలు",
  "s4b":"సమయం = {n} × {T} = {t} h",
  "a4":"{t} h"
 },
 ta:{
  "sw.i.root1":"ஒரு விதை முளைக்கிறது. வேர் நுனியில் {N0} செல் {T} h (மணி) நேரத்துக்கு ஒருமுறை பகுப்படைகிறது. நாம் {t} h கவனிக்கிறோம்.","sw.i.root":"ஒரு விதை முளைக்கிறது. வேர் நுனியில் {N0} செல்கள் பகுப்படைகின்றன; ஒவ்வொன்றும் {T} h (மணி) நேரத்துக்கு ஒருமுறை. நாம் {t} h கவனிக்கிறோம்.","sw.i.cut":"உங்கள் தோலில் வெட்டு ஏற்படுகிறது. ஓரத்தில் {N0} தோல் செல்கள் பகுப்படைகின்றன; ஒவ்வொன்றும் {T} h (மணி) நேரத்துக்கு ஒருமுறை. நாம் {t} h கவனிக்கிறோம்.","sw.i.onion1":"ஆய்வகத்தில் ஒரு வெங்காய வேர் நுனியில் பகுப்படையும் செல்கள்: {N0}. அது {T} h (மணி) நேரத்துக்கு ஒருமுறை பகுப்படைகிறது. நாம் {t} h கவனிக்கிறோம்.","sw.i.onion":"ஆய்வகத்தில் ஒரு வெங்காய வேர் நுனியில் பகுப்படையும் செல்கள்: {N0}. ஒவ்வொன்றும் {T} h (மணி) நேரத்துக்கு ஒருமுறை பகுப்படைகிறது. நாம் {t} h கவனிக்கிறோம்.","sw.i.count1":"ஓர் ஆய்வகத் தட்டில் தொடக்கத்தில் {N0} செல் உள்ளது. அது {T} h (மணி) நேரத்துக்கு ஒருமுறை பகுப்படைகிறது. {t} h கழித்து எண்ணுகிறோம்.","sw.i.count":"ஓர் ஆய்வகத் தட்டில் தொடக்கத்தில் {N0} செல்கள் உள்ளன. ஒவ்வொன்றும் {T} h (மணி) நேரத்துக்கு ஒருமுறை பகுப்படைகிறது. {t} h கழித்து எண்ணுகிறோம்.","sw.mit":"<b>மைட்டாசிஸில்</b> ஒரு செல் 2 ஒரே மாதிரியான செல்களாகப் பிரிகிறது. ஒவ்வொரு புதிய செல்லும் {c} <b>குரோமோசோம்களின்</b> (டிஎன்ஏ பொதிகள், செல்லின் அறிவுறுத்தல்கள்) முழுத் தொகுப்பைப் பெறுகிறது, ஏனெனில் ஒவ்வொன்றும் முதலில் நகலெடுக்கப்படுகிறது.","sw.zero1":"{t} ÷ {T} மதிப்பு 1 ஐ விடக் குறைவு, எனவே எந்த செல்லும் இன்னும் பகுப்பை முடிக்கவில்லை: இன்னும் <b>{N0}</b> செல் தான்.","sw.zero":"{t} ÷ {T} மதிப்பு 1 ஐ விடக் குறைவு, எனவே எந்த செல்லும் இன்னும் பகுப்பை முடிக்கவில்லை: இன்னும் <b>{N0}</b> செல்கள் தான்.","sw.div1":"பகுப்புகளின் எண்ணிக்கை: {t} ÷ {T} = {q}, எனவே முழுப் பகுப்புகள்: <b>{n}</b>. ஒவ்வொரு பகுப்பும் செல்களை இரட்டிப்பாக்குகிறது: {N0} × 2{sup} = {N0} × {pow} = <b>{N} செல்கள்</b>.","sw.div":"பகுப்புகளின் எண்ணிக்கை: {t} ÷ {T} = {q}, எனவே முழுப் பகுப்புகள்: <b>{n}</b>. ஒவ்வொரு பகுப்பும் செல்களை இரட்டிப்பாக்குகிறது: {N0} × 2{sup} = {N0} × {pow} = <b>{N} செல்கள்</b>.","sw.real":"உண்மையான செல்களுக்கு இதற்கு வெகு முன்பே உணவும் இடமும் தீர்ந்துவிடும்.","sw.next":"அடுத்த பகுப்பு வர இன்னும் {next} h.","sw.n.root":"நுனி மட்டுமே பகுப்படைகிறது; அதன் பின்னால் உள்ள செல்கள் நீளமாகின்றன, அதனால் வேர் வளர்கிறது.","sw.n.cut":"புதிய நகல்கள் இடைவெளியை நிரப்புகின்றன, அதனால் காயம் ஆறுகிறது.","sw.n.onion":"நுண்ணோக்கியில் பெரும்பாலான செல்கள் ஓய்வில் உள்ளன; குரோமோசோம்கள் தெரியும் சில செல்கள் தான் பகுப்படைகின்றன.","sw.n.count":"இரட்டிப்பாதல் மிக வேகமாக வளர்கிறது: 1 → 2 → 4 → 8 → 16…","sw.try":"முயன்று பாருங்கள்: நேர நகர்த்தியை உயர்த்தி, நீலப் பட்டைகள் (ஒவ்வொரு பகுப்புக்குப் பின் செல்கள்) உயர்வதைப் பாருங்கள்.",
  "gb.c1":"செல் சுழற்சிக் கட்டுப்பாடு: G1 (செல் போதுமான அளவா, டிஎன்ஏ சேதமின்றி உள்ளதா?), G2 (டிஎன்ஏ முழுதும் சரியாக நகலானதா?), M (ஒவ்வொரு குரோமோசோமும் கதிர்க்கோலுடன் இணைந்ததா?) இல் சோதனைச் சாவடிகள். சைக்ளின்கள் ஏறி இறங்கி சுழற்சியை முன்னே தள்ளும் சைக்ளின்-சார் கைனேஸ்களை இயக்குகின்றன. சேதம் சரிசெய்ய முடியாவிட்டால் செல் அப்போப்டோசிஸ் அடைகிறது; புற்றுநோய் செல்கள் இச்சோதனைகளைப் புறக்கணிக்கின்றன.",
  "gb.cq.g1":"ஒரு தோல் செல்லின் டிஎன்ஏ நகலெடுப்புக்குச் சற்று முன் புற ஊதா ஒளியால் சேதமடைகிறது. எந்தச் சோதனைச் சாவடி அதை நிறுத்த வேண்டும், சேதம் சரியாகாவிட்டால் என்ன ஆகும்?",
  "gb.cq.g2":"ஒரு செல் S நிலையை முடித்தது, ஆனால் ஒரு குரோமோசோமின் ஒரு பகுதி நகலாகவில்லை. எந்தச் சோதனைச் சாவடி அதைத் தடுக்கிறது?",
  "gb.cq.m":"மத்தியநிலையில் ஒரு குரோமோசோம் கதிர்க்கோலுடன் இணையவில்லை. எந்தச் சாவடி பின்நிலை தொடங்குவதைத் தடுக்கிறது, ஏன்?",
  "gb.cs1":"சோதனைச் சாவடிகள்: G1 (நகலெடுக்கும் முன்), G2 (மைட்டாசிஸுக்கு முன்), M (குரோமோசோம்கள் பிரியும் முன்)",
  "gb.cs.g1":"சேதமடைந்த டிஎன்ஏ நகலெடுக்கப்படக் கூடாது",
  "gb.cs.g2":"முடியாத நகலெடுப்பு மைட்டாசிஸுக்கு முன் முடிய வேண்டும்",
  "gb.cs.m":"எல்லாம் இணையும் வரை சகோதரக் குரோமாட்டிட்கள் பிரியக் கூடாது",
  "gb.ca.g1":"G1 சோதனைச் சாவடி; சரியாகாவிட்டால் அப்போப்டோசிஸ் (திட்டமிட்ட செல் இறப்பு)",
  "gb.ca.g2":"G2 சோதனைச் சாவடி",
  "gb.ca.m":"M (கதிர்க்கோல்) சோதனைச் சாவடி: இல்லையெனில் மகள் செல்களுக்குத் தவறான குரோமோசோம் எண்ணிக்கை",
  "t5":"செல் சுழற்சி: இடைநிலை = G1 (செல் வளர்ந்து புரதங்களை உருவாக்குகிறது), S (டி.என்.ஏ. இரட்டிப்பு: அளவு 2C → 4C, குரோமோசோம் எண்ணிக்கை மாறாது), G2 (பகுப்புக்கான புரதங்கள்); பின் M நிலை (மைட்டாசிஸ் + சைட்டோகைனெசிஸ்). வளர்ப்பில் மனித செல்லின் ஒரு சுழற்சி சுமார் 24 மணி, M நிலை சுமார் 1 மணி மட்டுமே. பகுப்பதை நிறுத்திய செல்கள் (நரம்பு செல்கள்) G0 இல் இருக்கும்.",
  "t6":"நிலைகள்: புரோஃபேஸ் (குரோமாட்டின் சுருங்கி குரோமோசோம்கள், சென்ட்ரியோல்கள் விலகுகின்றன, நியூக்ளியோலஸும் உட்கரு உறையும் மறைகின்றன); மெட்டாஃபேஸ் (குரோமோசோம்கள் நடுத்தட்டில் வரிசை, கதிர்க்கோல் இழைகள் கைனெட்டோகோர்களைப் பிடிக்கின்றன); அனாஃபேஸ் (சென்ட்ரோமியர்கள் பிரிந்து குரோமாட்டிட்கள் எதிர் துருவங்களுக்கு); டீலோஃபேஸ் (உறையும் நியூக்ளியோலஸும் மீண்டும் உருவாகின்றன). சைட்டோகைனெசிஸ்: விலங்கு செல்லில் பள்ளம், தாவர செல்லில் செல் தட்டு. முக்கியத்துவம்: வளர்ச்சி, பழுதுபார்ப்பு, செல் மாற்றீடு, குரோமோசோம் எண்ணிக்கையைக் காத்தல்.",
  "q5":"வெங்காய வேர் நுனியில் 1000 செல்களில் {m} மைட்டாசிஸில் உள்ளன, ஒரு செல் சுழற்சி {T} மணி. M நிலை ஏறக்குறைய எவ்வளவு நேரம்?",
  "s5a":"ஒரு நிலையில் உள்ள செல்களின் பின்னம் ≈ சுழற்சியில் அந்நிலையின் நேரப் பின்னம்",
  "a5":"சுமார் {x} மணி",
  "q6":"G1 இல் ஒரு செல்லில் {x} pg டி.என்.ஏ. உள்ளது. G2 இல் எவ்வளவு, மைட்டாசிஸுக்குப் பின் ஒவ்வொரு சேய் செல்லுக்கும் எவ்வளவு?",
  "s6a":"S நிலை டி.என்.ஏ.வை இரட்டிக்கிறது: 2C → 4C; மைட்டாசிஸ் சமமாகப் பகிர்கிறது",
  "a6":"G2: {d} pg; ஒவ்வொரு சேய்: {x} pg",
  "q7.pro":"குரோமோசோம்கள் தெரியத் தொடங்குகின்றன, உட்கரு உறை உடைகிறது, சென்ட்ரியோல்கள் விலகுகின்றன. எந்த நிலை?",
  "q7.meta":"குரோமோசோம்கள் செல்லின் நடுவில் ஒரே தளத்தில், ஒவ்வொன்றும் கைனெட்டோகோரால் கதிர்க்கோல் இழைகளுடன் இணைந்துள்ளன. எந்த நிலை?",
  "q7.ana":"சென்ட்ரோமியர்கள் பிரிந்து சகோதரக் குரோமாட்டிட்கள் எதிர் துருவங்களை நோக்கி நகர்கின்றன. எந்த நிலை?",
  "q7.telo":"குரோமோசோம்கள் துருவங்களை அடைந்து பிரிகின்றன, ஒவ்வொரு தொகுதியைச் சுற்றியும் உட்கரு உறை உருவாகிறது. எந்த நிலை?",
  "q7.s":"குரோமோசோம்கள் தெரியவில்லை, ஆனால் டி.என்.ஏ. அளவு இரட்டிப்பாகிறது. எந்த நிலை?",
  "s7a":"குரோமோசோம்களைப் பின்தொடருங்கள்: தோன்றுதல் → வரிசை → பிரிதல் → துருவங்களை அடைதல்",
  "a7.pro":"புரோஃபேஸ்",
  "a7.meta":"மெட்டாஃபேஸ்",
  "a7.ana":"அனாஃபேஸ்",
  "a7.telo":"டீலோஃபேஸ்",
  "a7.s":"இடைநிலையின் S நிலை",
  "name":"செல் பகுப்பு: மைட்டாசிஸ்",
  "fsub":"ஒவ்வொரு மைட்டாசிஸும் 1 செல்லை ஒரே மாதிரியான 2 செல்களாக்குகிறது; குரோமோசோம் எண்ணிக்கை (2n) மாறாது",
  "idea":"பகுப்பதற்கு முன் செல் தன் குரோமோசோம்களை நகலெடுக்கிறது. மைட்டாசிஸ் அவற்றைச் சமமாகப் பிரிக்கிறது; எனவே 2 புதிய செல்களும் தாய் செல்லைப் போலவே இருக்கும். ஒவ்வொரு பகுப்பும் செல்களின் எண்ணிக்கையை இரு மடங்காக்குகிறது.",
  "p.N0":"தொடக்கத்தில் செல்கள்","p.T":"ஒரு பகுப்புக்கான நேரம் (செல் சுழற்சி)","p.t":"கடந்த நேரம்","p.c":"குரோமோசோம் எண்ணிக்கை (2n)",
  "ex.root":"🌱 முளைக்கும் விதை: வேர் நுனி","ex.cut":"🩹 காயம் ஆறுதல்","ex.onion":"🔬 வெங்காய வேர் நுனி ஆய்வு","ex.count":"🧫 தட்டில் செல்களை எண்ணுதல்",
  "v.n":"இதுவரை பகுப்புகள்","v.N":"இப்போது செல்கள்","v.next":"அடுத்த பகுப்பு","v.chr":"ஒவ்வொரு புதிய செல்லிலும் குரோமோசோம்கள்","v.mei":"மியாசிஸுக்குப் பின் (ஒரு பார்வை)","v.k1000":"1000 மடங்கு பெருக நேரம்",
  "c.zone":"இங்கே செல்கள் பகுக்கின்றன","c.newcells":"புதிய தோல் செல்கள்","c.dividing":"பகுக்கும் செல்கள்","c.dish":"வளர்ப்புத் தட்டு","c.cells":"{N} செல்கள்",
  "c.inter":"இடைநிலை: டிஎன்ஏ நகல்","c.pro":"முன்நிலை","c.meta":"மையநிலை","c.ana":"பின்நிலை","c.telo":"இறுதிநிலை: 2 செல்கள்","c.each":"ஒவ்வொன்றிலும் 2n = {c}",
  "c.bars":"ஒவ்வொரு பகுப்புக்குப் பின் செல்கள்","c.mit":"மைட்டாசிஸ்: 2 செல்கள், ஒவ்வொன்றிலும் {c}","c.mei":"மியாசிஸ்: 4 செல்கள், ஒவ்வொன்றிலும் {h}",
  "t1":"{t} h இல், ஒவ்வொரு {T} h க்கும் ஒரு பகுப்பு என்றால், செல்கள் {n} முறை பகுக்கின்றன: {N0} × 2{e} = {N} செல்கள்.",
  "t2":"ஒவ்வொரு புதிய செல்லுக்கும் தாய் செல்லில் உள்ள அதே {c} குரோமோசோம்களும் முழுமையாகக் கிடைக்கின்றன, ஏனெனில் ஒவ்வொரு குரோமோசோமும் முதலில் நகலெடுக்கப்படுகிறது.",
  "t3.root":"கேளுங்கள்: வேரின் எந்தப் பகுதி வளர்கிறது? நுனி மட்டுமே மைட்டாசிஸ் மூலம் பகுக்கிறது; அதன் பின்னுள்ள செல்கள் நீளமாக மட்டுமே வளர்கின்றன.",
  "t3.cut":"காயத்தின் ஓரங்களில் உள்ள தோல் செல்கள் மைட்டாசிஸ் மூலம் பகுத்து இடைவெளியை ஒரே மாதிரியான செல்களால் நிரப்புகின்றன; காயம் ஆறுகிறது.",
  "t3.onion":"வெங்காய வேர் நுனி நழுவத்தில் பெரும்பாலான செல்கள் இடைநிலையில் இருக்கும்; குரோமோசோம்கள் தெரியும் செல்களை எண்ணுங்கள், அவையே பகுக்கின்றன.",
  "t3.count":"இரு மடங்காதல் மிக வேகமாக வளரும்: 1 → 2 → 4 → 8 … 10 பகுப்புகளுக்குப் பின் ஒரு செல் 1024 செல்களாகிறது.",
  "t4":"மியாசிஸ் ஒரு பார்வை: ஒரு செல் இரண்டு முறை பகுத்து, பாதி குரோமோசோம்களுடன் 4 செல்களைத் தருகிறது ({c} → {h}). மைட்டாசிஸ் எண்ணிக்கையை மாற்றாது; மியாசிஸ் அதைப் பாதியாக்குகிறது.",
  "q1":"பலகையில்: {N0} செல்கள், ஒவ்வொரு {T} h க்கும் ஒரு பகுப்பு, மொத்தம் {t} h. எத்தனை பகுப்புகள் நடக்கும், எத்தனை செல்கள் இருக்கும்?",
  "s1a":"பகுப்புகள் n = {t} ÷ {T} = {n} (முழுப் பகுப்புகள்)",
  "s1b":"செல்கள் = {N0} × 2{e} = {N}",
  "a1":"{n} பகுப்புகள், {N} செல்கள்",
  "q2":"{c} குரோமோசோம்கள் உள்ள ஒரு செல் மைட்டாசிஸ் மூலம் பகுக்கிறது. ஒவ்வொரு புதிய செல்லிலும் எத்தனை குரோமோசோம்கள் இருக்கும்? மியாசிஸுக்குப் பின் ஒவ்வொரு செல்லிலும் எத்தனை?",
  "s2a":"மைட்டாசிஸ் ஒவ்வொரு குரோமோசோமையும் நகலெடுத்துச் சமமாகப் பிரிக்கிறது: ஒவ்வொரு புதிய செல்லிலும் {c}",
  "s2b":"மியாசிஸ் எண்ணிக்கையைப் பாதியாக்குகிறது: {c} ÷ 2 = {h}",
  "a2":"மைட்டாசிஸ்: {c}; மியாசிஸ்: {h}",
  "q3":"ஒரு செல் ஒவ்வொரு {T} h க்கும் பகுக்கிறது. {t} h க்குப் பின் எத்தனை செல்கள் இருக்கும்?",
  "a3":"{N} செல்கள்",
  "q4":"{N0} செல்கள் ஒவ்வொரு {T} h க்கும் பகுக்கின்றன. {N} செல்களாக எவ்வளவு நேரம் ஆகும்?",
  "s4a":"{N} ÷ {N0} = {r} = 2{e}, எனவே {n} பகுப்புகள்",
  "s4b":"நேரம் = {n} × {T} = {t} h",
  "a4":"{t} h"
 },
 kn:{
  "sw.i.root1":"ಒಂದು ಬೀಜ ಮೊಳಕೆಯೊಡೆಯುತ್ತದೆ. ಬೇರಿನ ತುದಿಯಲ್ಲಿ {N0} ಜೀವಕೋಶ {T} h (ಗಂಟೆ) ಕಾಲಕ್ಕೆ ಒಮ್ಮೆ ವಿಭಜನೆಯಾಗುತ್ತದೆ. ನಾವು {t} h ಕಾಲ ಗಮನಿಸುತ್ತೇವೆ.","sw.i.root":"ಒಂದು ಬೀಜ ಮೊಳಕೆಯೊಡೆಯುತ್ತದೆ. ಬೇರಿನ ತುದಿಯಲ್ಲಿ {N0} ಜೀವಕೋಶಗಳು ವಿಭಜನೆಯಾಗುತ್ತವೆ, ಪ್ರತಿಯೊಂದೂ {T} h (ಗಂಟೆ) ಕಾಲಕ್ಕೆ ಒಮ್ಮೆ. ನಾವು {t} h ಕಾಲ ಗಮನಿಸುತ್ತೇವೆ.","sw.i.cut":"ನಿಮ್ಮ ಚರ್ಮ ಕೊಯ್ಯುತ್ತದೆ. ಅಂಚಿನಲ್ಲಿ {N0} ಚರ್ಮದ ಜೀವಕೋಶಗಳು ವಿಭಜನೆಯಾಗುತ್ತವೆ, ಪ್ರತಿಯೊಂದೂ {T} h (ಗಂಟೆ) ಕಾಲಕ್ಕೆ ಒಮ್ಮೆ. ನಾವು {t} h ಕಾಲ ಗಮನಿಸುತ್ತೇವೆ.","sw.i.onion1":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಈರುಳ್ಳಿ ಬೇರಿನ ತುದಿಯಲ್ಲಿ ವಿಭಜನೆಯಾಗುವ ಜೀವಕೋಶಗಳು: {N0}. ಅದು {T} h (ಗಂಟೆ) ಕಾಲಕ್ಕೆ ಒಮ್ಮೆ ವಿಭಜನೆಯಾಗುತ್ತದೆ. ನಾವು {t} h ಕಾಲ ಗಮನಿಸುತ್ತೇವೆ.","sw.i.onion":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಈರುಳ್ಳಿ ಬೇರಿನ ತುದಿಯಲ್ಲಿ ವಿಭಜನೆಯಾಗುವ ಜೀವಕೋಶಗಳು: {N0}. ಪ್ರತಿಯೊಂದೂ {T} h (ಗಂಟೆ) ಕಾಲಕ್ಕೆ ಒಮ್ಮೆ ವಿಭಜನೆಯಾಗುತ್ತದೆ. ನಾವು {t} h ಕಾಲ ಗಮನಿಸುತ್ತೇವೆ.","sw.i.count1":"ಪ್ರಯೋಗಾಲಯದ ಒಂದು ತಟ್ಟೆಯಲ್ಲಿ ಆರಂಭದಲ್ಲಿ {N0} ಜೀವಕೋಶ ಇದೆ. ಅದು {T} h (ಗಂಟೆ) ಕಾಲಕ್ಕೆ ಒಮ್ಮೆ ವಿಭಜನೆಯಾಗುತ್ತದೆ. {t} h ನಂತರ ಎಣಿಸುತ್ತೇವೆ.","sw.i.count":"ಪ್ರಯೋಗಾಲಯದ ಒಂದು ತಟ್ಟೆಯಲ್ಲಿ ಆರಂಭದಲ್ಲಿ {N0} ಜೀವಕೋಶಗಳಿವೆ. ಪ್ರತಿಯೊಂದೂ {T} h (ಗಂಟೆ) ಕಾಲಕ್ಕೆ ಒಮ್ಮೆ ವಿಭಜನೆಯಾಗುತ್ತದೆ. {t} h ನಂತರ ಎಣಿಸುತ್ತೇವೆ.","sw.mit":"<b>ಸಮವಿಭಜನೆಯಲ್ಲಿ</b> ಒಂದು ಜೀವಕೋಶ 2 ಒಂದೇ ರೀತಿಯ ಜೀವಕೋಶಗಳಾಗಿ ಬೇರ್ಪಡುತ್ತದೆ. ಪ್ರತಿ ಹೊಸ ಜೀವಕೋಶಕ್ಕೆ {c} <b>ವರ್ಣತಂತುಗಳ</b> (ಡಿಎನ್ಎ ಪೊಟ್ಟಣಗಳು, ಜೀವಕೋಶದ ಸೂಚನೆಗಳು) ಪೂರ್ಣ ಗುಂಪು ಸಿಗುತ್ತದೆ, ಏಕೆಂದರೆ ಪ್ರತಿಯೊಂದೂ ಮೊದಲು ನಕಲಾಗುತ್ತದೆ.","sw.zero1":"{t} ÷ {T} ಮೌಲ್ಯ 1 ಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಇನ್ನೂ ಯಾವ ಜೀವಕೋಶವೂ ವಿಭಜನೆ ಮುಗಿಸಿಲ್ಲ: ಇನ್ನೂ <b>{N0}</b> ಜೀವಕೋಶ ಮಾತ್ರ.","sw.zero":"{t} ÷ {T} ಮೌಲ್ಯ 1 ಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಇನ್ನೂ ಯಾವ ಜೀವಕೋಶವೂ ವಿಭಜನೆ ಮುಗಿಸಿಲ್ಲ: ಇನ್ನೂ <b>{N0}</b> ಜೀವಕೋಶಗಳು ಮಾತ್ರ.","sw.div1":"ವಿಭಜನೆಗಳ ಸಂಖ್ಯೆ: {t} ÷ {T} = {q}, ಆದ್ದರಿಂದ ಪೂರ್ಣ ವಿಭಜನೆಗಳು: <b>{n}</b>. ಪ್ರತಿ ವಿಭಜನೆ ಜೀವಕೋಶಗಳನ್ನು ದ್ವಿಗುಣಗೊಳಿಸುತ್ತದೆ: {N0} × 2{sup} = {N0} × {pow} = <b>{N} ಜೀವಕೋಶಗಳು</b>.","sw.div":"ವಿಭಜನೆಗಳ ಸಂಖ್ಯೆ: {t} ÷ {T} = {q}, ಆದ್ದರಿಂದ ಪೂರ್ಣ ವಿಭಜನೆಗಳು: <b>{n}</b>. ಪ್ರತಿ ವಿಭಜನೆ ಜೀವಕೋಶಗಳನ್ನು ದ್ವಿಗುಣಗೊಳಿಸುತ್ತದೆ: {N0} × 2{sup} = {N0} × {pow} = <b>{N} ಜೀವಕೋಶಗಳು</b>.","sw.real":"ನಿಜವಾದ ಜೀವಕೋಶಗಳಿಗೆ ಇದಕ್ಕಿಂತ ಬಹಳ ಮೊದಲೇ ಆಹಾರ ಮತ್ತು ಜಾಗ ಮುಗಿಯುತ್ತದೆ.","sw.next":"ಮುಂದಿನ ವಿಭಜನೆಗೆ ಇನ್ನೂ {next} h.","sw.n.root":"ತುದಿ ಮಾತ್ರ ವಿಭಜನೆಯಾಗುತ್ತದೆ; ಅದರ ಹಿಂದಿನ ಜೀವಕೋಶಗಳು ಉದ್ದವಾಗುತ್ತವೆ, ಹೀಗೆ ಬೇರು ಬೆಳೆಯುತ್ತದೆ.","sw.n.cut":"ಹೊಸ ಪ್ರತಿಗಳು ಖಾಲಿ ಜಾಗವನ್ನು ತುಂಬುತ್ತವೆ, ಹೀಗೆ ಗಾಯ ಮಾಯುತ್ತದೆ.","sw.n.onion":"ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ಹೆಚ್ಚಿನ ಜೀವಕೋಶಗಳು ವಿಶ್ರಾಂತಿಯಲ್ಲಿರುತ್ತವೆ; ವರ್ಣತಂತುಗಳು ಕಾಣುವ ಕೆಲವು ಜೀವಕೋಶಗಳೇ ವಿಭಜನೆಯಾಗುತ್ತಿರುವವು.","sw.n.count":"ದ್ವಿಗುಣಗೊಳ್ಳುವುದು ತುಂಬಾ ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ: 1 → 2 → 4 → 8 → 16…","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಸಮಯದ ಸ್ಲೈಡರ್ ಹೆಚ್ಚಿಸಿ, ನೀಲಿ ಪಟ್ಟಿಗಳು (ಪ್ರತಿ ವಿಭಜನೆಯ ನಂತರದ ಜೀವಕೋಶಗಳು) ಎತ್ತರವಾಗುವುದನ್ನು ನೋಡಿ.",
  "gb.c1":"ಕೋಶ ಚಕ್ರ ನಿಯಂತ್ರಣ: G1 (ಕೋಶ ಸಾಕಷ್ಟು ದೊಡ್ಡದೇ, ಡಿಎನ್ಎ ಹಾನಿಯಿಲ್ಲವೇ?), G2 (ಎಲ್ಲ ಡಿಎನ್ಎ ಸರಿಯಾಗಿ ನಕಲಾಯಿತೇ?), M (ಪ್ರತಿ ವರ್ಣತಂತು ತಕಲಿಗೆ ಅಂಟಿದೆಯೇ?) ನಲ್ಲಿ ತಪಾಸಣಾ ಬಿಂದುಗಳು. ಸೈಕ್ಲಿನ್‌ಗಳು ಏರಿ ಇಳಿದು ಚಕ್ರವನ್ನು ಮುಂದೆ ತಳ್ಳುವ ಸೈಕ್ಲಿನ್-ಅವಲಂಬಿತ ಕೈನೇಸ್‌ಗಳನ್ನು ಚಾಲೂ ಮಾಡುತ್ತವೆ. ಹಾನಿ ಸರಿಪಡಿಸಲಾಗದಿದ್ದರೆ ಕೋಶ ಅಪೊಪ್ಟೋಸಿಸ್‌ಗೆ ಒಳಗಾಗುತ್ತದೆ; ಕ್ಯಾನ್ಸರ್ ಕೋಶಗಳು ಈ ತಪಾಸಣೆಗಳನ್ನು ಕಡೆಗಣಿಸುತ್ತವೆ.",
  "gb.cq.g1":"ಚರ್ಮದ ಕೋಶದ ಡಿಎನ್ಎ ನಕಲಾಗುವ ಸ್ವಲ್ಪ ಮುನ್ನ ಅತಿನೇರಳೆ ಬೆಳಕಿನಿಂದ ಹಾನಿಗೊಳಗಾಗುತ್ತದೆ. ಯಾವ ತಪಾಸಣಾ ಬಿಂದು ಅದನ್ನು ನಿಲ್ಲಿಸಬೇಕು, ಹಾನಿ ಸರಿಯಾಗದಿದ್ದರೆ ಏನಾಗುತ್ತದೆ?",
  "gb.cq.g2":"ಒಂದು ಕೋಶ S ಹಂತ ಮುಗಿಸಿದೆ ಆದರೆ ಒಂದು ವರ್ಣತಂತುವಿನ ಭಾಗ ನಕಲಾಗಿಲ್ಲ. ಯಾವ ತಪಾಸಣಾ ಬಿಂದು ಅದನ್ನು ತಡೆಯುತ್ತದೆ?",
  "gb.cq.m":"ಮಧ್ಯಾವಸ್ಥೆಯಲ್ಲಿ ಒಂದು ವರ್ಣತಂತು ತಕಲಿಗೆ ಅಂಟಿಲ್ಲ. ಯಾವ ತಪಾಸಣಾ ಬಿಂದು ಪಶ್ಚಾವಸ್ಥೆ ಆರಂಭವನ್ನು ತಡೆಯುತ್ತದೆ, ಏಕೆ?",
  "gb.cs1":"ತಪಾಸಣಾ ಬಿಂದುಗಳು: G1 (ನಕಲಿಗೆ ಮೊದಲು), G2 (ಸಮವಿಭಜನೆಗೆ ಮೊದಲು), M (ವರ್ಣತಂತುಗಳು ಬೇರ್ಪಡುವ ಮೊದಲು)",
  "gb.cs.g1":"ಹಾನಿಗೊಂಡ ಡಿಎನ್ಎ ನಕಲಾಗಬಾರದು",
  "gb.cs.g2":"ಅಪೂರ್ಣ ನಕಲು ಸಮವಿಭಜನೆಗೆ ಮೊದಲು ಮುಗಿಯಬೇಕು",
  "gb.cs.m":"ಎಲ್ಲವೂ ಅಂಟುವವರೆಗೆ ಸಹೋದರ ಕ್ರೊಮ್ಯಾಟಿಡ್‌ಗಳು ಬೇರ್ಪಡಬಾರದು",
  "gb.ca.g1":"G1 ತಪಾಸಣಾ ಬಿಂದು; ಸರಿಯಾಗದಿದ್ದರೆ ಅಪೊಪ್ಟೋಸಿಸ್ (ಯೋಜಿತ ಕೋಶ ಮರಣ)",
  "gb.ca.g2":"G2 ತಪಾಸಣಾ ಬಿಂದು",
  "gb.ca.m":"M (ತಕಲಿ) ತಪಾಸಣಾ ಬಿಂದು: ಇಲ್ಲದಿದ್ದರೆ ಮರಿ ಕೋಶಗಳಿಗೆ ತಪ್ಪು ವರ್ಣತಂತು ಸಂಖ್ಯೆ",
  "t5":"ಕೋಶ ಚಕ್ರ: ಅಂತರಾವಸ್ಥೆ = G1 (ಕೋಶ ಬೆಳೆದು ಪ್ರೋಟೀನ್ ತಯಾರಿಸುತ್ತದೆ), S (ಡಿ.ಎನ್.ಎ. ಪ್ರತಿಕೃತಿ: ಪ್ರಮಾಣ 2C → 4C, ವರ್ಣತಂತು ಸಂಖ್ಯೆ ಬದಲಾಗದು), G2 (ವಿಭಜನೆಯ ಪ್ರೋಟೀನ್‌ಗಳು); ನಂತರ M ಹಂತ (ಸಮವಿಭಜನೆ + ಕೋಶದ್ರವ್ಯ ವಿಭಜನೆ). ಸಂವರ್ಧನೆಯಲ್ಲಿ ಮಾನವ ಕೋಶದ ಒಂದು ಚಕ್ರ ಸುಮಾರು 24 ಗಂಟೆ, M ಹಂತ ಸುಮಾರು 1 ಗಂಟೆ ಮಾತ್ರ. ವಿಭಜನೆ ನಿಲ್ಲಿಸಿದ ಕೋಶಗಳು (ನರಕೋಶಗಳು) G0 ನಲ್ಲಿರುತ್ತವೆ.",
  "t6":"ಹಂತಗಳು: ಪ್ರೊಫೇಸ್ (ಕ್ರೊಮ್ಯಾಟಿನ್ ಸಾಂದ್ರಗೊಂಡು ವರ್ಣತಂತುಗಳು, ಸೆಂಟ್ರಿಯೋಲ್‌ಗಳು ದೂರ ಸರಿಯುತ್ತವೆ, ಕೇಂದ್ರಕಾಣು ಮತ್ತು ಕೇಂದ್ರ ಪೊರೆ ಮಾಯ); ಮೆಟಾಫೇಸ್ (ವರ್ಣತಂತುಗಳು ಮಧ್ಯ ಫಲಕದಲ್ಲಿ ಸಾಲಾಗಿ, ತಕಲಿ ನಾರುಗಳು ಕೈನೆಟೋಕೋರ್ ಹಿಡಿಯುತ್ತವೆ); ಅನಾಫೇಸ್ (ಸೆಂಟ್ರೋಮಿಯರ್‌ಗಳು ಒಡೆದು ಕ್ರೊಮ್ಯಾಟಿಡ್‌ಗಳು ವಿರುದ್ಧ ಧ್ರುವಗಳಿಗೆ); ಟೀಲೋಫೇಸ್ (ಪೊರೆ, ಕೇಂದ್ರಕಾಣು ಮತ್ತೆ ರೂಪುಗೊಳ್ಳುತ್ತವೆ). ಕೋಶದ್ರವ್ಯ ವಿಭಜನೆ: ಪ್ರಾಣಿ ಕೋಶದಲ್ಲಿ ತೋಡು, ಸಸ್ಯ ಕೋಶದಲ್ಲಿ ಕೋಶ ಫಲಕ. ಮಹತ್ವ: ಬೆಳವಣಿಗೆ, ದುರಸ್ತಿ, ಕೋಶಗಳ ಬದಲಿ, ವರ್ಣತಂತು ಸಂಖ್ಯೆ ಕಾಪಾಡುವುದು.",
  "q5":"ಈರುಳ್ಳಿ ಬೇರಿನ ತುದಿಯಲ್ಲಿ 1000 ಕೋಶಗಳಲ್ಲಿ {m} ಸಮವಿಭಜನೆಯಲ್ಲಿವೆ, ಒಂದು ಕೋಶ ಚಕ್ರಕ್ಕೆ {T} ಗಂಟೆ. M ಹಂತ ಸುಮಾರು ಎಷ್ಟು ಹೊತ್ತು?",
  "s5a":"ಒಂದು ಹಂತದಲ್ಲಿರುವ ಕೋಶಗಳ ಭಾಗ ≈ ಚಕ್ರದಲ್ಲಿ ಆ ಹಂತದ ಸಮಯದ ಭಾಗ",
  "a5":"ಸುಮಾರು {x} ಗಂಟೆ",
  "q6":"G1 ನಲ್ಲಿ ಒಂದು ಕೋಶದಲ್ಲಿ {x} pg ಡಿ.ಎನ್.ಎ. ಇದೆ. G2 ನಲ್ಲಿ ಎಷ್ಟು, ಸಮವಿಭಜನೆಯ ನಂತರ ಪ್ರತಿ ಮರಿ ಕೋಶಕ್ಕೆ ಎಷ್ಟು?",
  "s6a":"S ಹಂತ ಡಿ.ಎನ್.ಎ. ಪ್ರತಿಕೃತಿ ಮಾಡುತ್ತದೆ: 2C → 4C; ಸಮವಿಭಜನೆ ಸಮವಾಗಿ ಹಂಚುತ್ತದೆ",
  "a6":"G2: {d} pg; ಪ್ರತಿ ಮರಿ: {x} pg",
  "q7.pro":"ವರ್ಣತಂತುಗಳು ಕಾಣತೊಡಗುತ್ತವೆ, ಕೇಂದ್ರ ಪೊರೆ ಒಡೆಯುತ್ತದೆ, ಸೆಂಟ್ರಿಯೋಲ್‌ಗಳು ದೂರ ಸರಿಯುತ್ತವೆ. ಯಾವ ಹಂತ?",
  "q7.meta":"ವರ್ಣತಂತುಗಳು ಕೋಶದ ಮಧ್ಯರೇಖೆಯಲ್ಲಿ ಒಂದೇ ಸಮತಲದಲ್ಲಿ, ಪ್ರತಿಯೊಂದೂ ಕೈನೆಟೋಕೋರ್‌ನಿಂದ ತಕಲಿ ನಾರುಗಳಿಗೆ ಅಂಟಿವೆ. ಯಾವ ಹಂತ?",
  "q7.ana":"ಸೆಂಟ್ರೋಮಿಯರ್‌ಗಳು ಒಡೆದು ಸಹೋದರ ಕ್ರೊಮ್ಯಾಟಿಡ್‌ಗಳು ವಿರುದ್ಧ ಧ್ರುವಗಳತ್ತ ಸಾಗುತ್ತವೆ. ಯಾವ ಹಂತ?",
  "q7.telo":"ವರ್ಣತಂತುಗಳು ಧ್ರುವ ತಲುಪಿ ಬಿಚ್ಚಿಕೊಳ್ಳುತ್ತವೆ, ಪ್ರತಿ ಗುಂಪಿನ ಸುತ್ತ ಕೇಂದ್ರ ಪೊರೆ ರೂಪುಗೊಳ್ಳುತ್ತದೆ. ಯಾವ ಹಂತ?",
  "q7.s":"ವರ್ಣತಂತುಗಳು ಕಾಣುವುದಿಲ್ಲ, ಆದರೆ ಡಿ.ಎನ್.ಎ. ಪ್ರಮಾಣ ದ್ವಿಗುಣವಾಗುತ್ತದೆ. ಯಾವ ಹಂತ?",
  "s7a":"ವರ್ಣತಂತುಗಳನ್ನು ಗಮನಿಸಿ: ಕಾಣುವುದು → ಸಾಲು → ಬೇರ್ಪಡುವುದು → ಧ್ರುವ ತಲುಪುವುದು",
  "a7.pro":"ಪ್ರೊಫೇಸ್",
  "a7.meta":"ಮೆಟಾಫೇಸ್",
  "a7.ana":"ಅನಾಫೇಸ್",
  "a7.telo":"ಟೀಲೋಫೇಸ್",
  "a7.s":"ಅಂತರಾವಸ್ಥೆಯ S ಹಂತ",
  "name":"ಜೀವಕೋಶ ವಿಭಜನೆ: ಸಮವಿಭಜನೆ",
  "fsub":"ಪ್ರತಿ ಸಮವಿಭಜನೆ 1 ಜೀವಕೋಶವನ್ನು ಒಂದೇ ರೀತಿಯ 2 ಜೀವಕೋಶಗಳನ್ನಾಗಿ ಮಾಡುತ್ತದೆ; ವರ್ಣತಂತುಗಳ ಸಂಖ್ಯೆ (2n) ಬದಲಾಗುವುದಿಲ್ಲ",
  "idea":"ವಿಭಜನೆಗೆ ಮೊದಲು ಜೀವಕೋಶ ತನ್ನ ವರ್ಣತಂತುಗಳ ಪ್ರತಿ ಮಾಡುತ್ತದೆ. ಸಮವಿಭಜನೆ ಅವನ್ನು ಸಮವಾಗಿ ಹಂಚುತ್ತದೆ; ಆದ್ದರಿಂದ 2 ಹೊಸ ಜೀವಕೋಶಗಳು ಮಾತೃ ಜೀವಕೋಶದಂತೆಯೇ ಇರುತ್ತವೆ. ಪ್ರತಿ ವಿಭಜನೆ ಜೀವಕೋಶಗಳ ಸಂಖ್ಯೆಯನ್ನು ಎರಡರಷ್ಟು ಮಾಡುತ್ತದೆ.",
  "p.N0":"ಆರಂಭದಲ್ಲಿ ಜೀವಕೋಶಗಳು","p.T":"ಒಂದು ವಿಭಜನೆಯ ಸಮಯ (ಜೀವಕೋಶ ಚಕ್ರ)","p.t":"ಕಳೆದ ಸಮಯ","p.c":"ವರ್ಣತಂತುಗಳ ಸಂಖ್ಯೆ (2n)",
  "ex.root":"🌱 ಮೊಳಕೆಯೊಡೆಯುವ ಬೀಜ: ಬೇರಿನ ತುದಿ","ex.cut":"🩹 ಗಾಯ ಮಾಯುವುದು","ex.onion":"🔬 ಈರುಳ್ಳಿ ಬೇರಿನ ತುದಿ ಪ್ರಯೋಗ","ex.count":"🧫 ತಟ್ಟೆಯಲ್ಲಿ ಜೀವಕೋಶಗಳ ಎಣಿಕೆ",
  "v.n":"ಇದುವರೆಗಿನ ವಿಭಜನೆಗಳು","v.N":"ಈಗ ಜೀವಕೋಶಗಳು","v.next":"ಮುಂದಿನ ವಿಭಜನೆ","v.chr":"ಪ್ರತಿ ಹೊಸ ಜೀವಕೋಶದಲ್ಲಿ ವರ್ಣತಂತುಗಳು","v.mei":"ಊನ ವಿಭಜನೆಯ ನಂತರ (ಒಂದು ನೋಟ)","v.k1000":"1000 ಪಟ್ಟು ಬೆಳೆಯಲು ಸಮಯ",
  "c.zone":"ಇಲ್ಲಿ ವಿಭಜನೆ ಆಗುತ್ತದೆ","c.newcells":"ಹೊಸ ಚರ್ಮದ ಜೀವಕೋಶಗಳು","c.dividing":"ವಿಭಜಿಸುತ್ತಿರುವ ಜೀವಕೋಶಗಳು","c.dish":"ಸಂವರ್ಧನ ತಟ್ಟೆ","c.cells":"{N} ಜೀವಕೋಶಗಳು",
  "c.inter":"ಅಂತರಾವಸ್ಥೆ: ಡಿಎನ್ಎ ಪ್ರತಿ","c.pro":"ಪೂರ್ವಾವಸ್ಥೆ","c.meta":"ಮಧ್ಯಾವಸ್ಥೆ","c.ana":"ಪಶ್ಚಾವಸ್ಥೆ","c.telo":"ಅಂತ್ಯಾವಸ್ಥೆ: 2 ಜೀವಕೋಶಗಳು","c.each":"ಪ್ರತಿಯೊಂದರಲ್ಲಿ 2n = {c}",
  "c.bars":"ಪ್ರತಿ ವಿಭಜನೆಯ ನಂತರ ಜೀವಕೋಶಗಳು","c.mit":"ಸಮವಿಭಜನೆ: 2 ಕೋಶಗಳು, ಪ್ರತಿಯೊಂದರಲ್ಲಿ {c}","c.mei":"ಊನ ವಿಭಜನೆ: 4 ಕೋಶಗಳು, ಪ್ರತಿಯೊಂದರಲ್ಲಿ {h}",
  "t1":"{t} h ನಲ್ಲಿ, ಪ್ರತಿ {T} h ಗೆ ಒಂದು ವಿಭಜನೆಯಂತೆ, ಜೀವಕೋಶಗಳು {n} ಬಾರಿ ವಿಭಜಿಸುತ್ತವೆ: {N0} × 2{e} = {N} ಜೀವಕೋಶಗಳು.",
  "t2":"ಪ್ರತಿ ಹೊಸ ಜೀವಕೋಶಕ್ಕೂ ಮಾತೃ ಜೀವಕೋಶದಷ್ಟೇ, ಪೂರ್ಣ {c} ವರ್ಣತಂತುಗಳು ಸಿಗುತ್ತವೆ, ಏಕೆಂದರೆ ಪ್ರತಿ ವರ್ಣತಂತುವಿನ ಪ್ರತಿ ಮೊದಲೇ ಆಗಿರುತ್ತದೆ.",
  "t3.root":"ಕೇಳಿ: ಬೇರಿನ ಯಾವ ಭಾಗ ಬೆಳೆಯುತ್ತದೆ? ತುದಿ ಮಾತ್ರ ಸಮವಿಭಜನೆ ಹೊಂದುತ್ತದೆ; ಅದರ ಹಿಂದಿನ ಜೀವಕೋಶಗಳು ಉದ್ದವಾಗುತ್ತವೆ ಅಷ್ಟೇ.",
  "t3.cut":"ಗಾಯದ ಅಂಚುಗಳ ಚರ್ಮದ ಜೀವಕೋಶಗಳು ಸಮವಿಭಜನೆಯಿಂದ ಖಾಲಿ ಜಾಗವನ್ನು ಒಂದೇ ರೀತಿಯ ಜೀವಕೋಶಗಳಿಂದ ತುಂಬುತ್ತವೆ; ಗಾಯ ಮಾಯುತ್ತದೆ.",
  "t3.onion":"ಈರುಳ್ಳಿ ಬೇರಿನ ತುದಿಯ ಸ್ಲೈಡಿನಲ್ಲಿ ಹೆಚ್ಚಿನ ಜೀವಕೋಶಗಳು ಅಂತರಾವಸ್ಥೆಯಲ್ಲಿರುತ್ತವೆ; ವರ್ಣತಂತುಗಳು ಕಾಣುವ ಜೀವಕೋಶಗಳನ್ನು ಎಣಿಸಿ, ಅವು ವಿಭಜಿಸುತ್ತಿವೆ.",
  "t3.count":"ಎರಡರಷ್ಟಾಗುವುದು ತುಂಬಾ ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ: 1 → 2 → 4 → 8 … 10 ವಿಭಜನೆಗಳ ನಂತರ ಒಂದು ಜೀವಕೋಶ 1024 ಆಗುತ್ತದೆ.",
  "t4":"ಊನ ವಿಭಜನೆಯ ಒಂದು ನೋಟ: ಒಂದು ಜೀವಕೋಶ ಎರಡು ಬಾರಿ ವಿಭಜಿಸಿ ಅರ್ಧ ವರ್ಣತಂತುಗಳಿರುವ 4 ಜೀವಕೋಶಗಳನ್ನು ಕೊಡುತ್ತದೆ ({c} → {h}). ಸಮವಿಭಜನೆ ಸಂಖ್ಯೆಯನ್ನು ಹಾಗೆಯೇ ಇಡುತ್ತದೆ; ಊನ ವಿಭಜನೆ ಅದನ್ನು ಅರ್ಧ ಮಾಡುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {N0} ಜೀವಕೋಶಗಳು, ಪ್ರತಿ {T} h ಗೆ ಒಂದು ವಿಭಜನೆ, ಒಟ್ಟು {t} h. ಎಷ್ಟು ವಿಭಜನೆಗಳು ಆಗುತ್ತವೆ, ಎಷ್ಟು ಜೀವಕೋಶಗಳು ಇರುತ್ತವೆ?",
  "s1a":"ವಿಭಜನೆಗಳು n = {t} ÷ {T} = {n} (ಪೂರ್ಣ ವಿಭಜನೆಗಳು)",
  "s1b":"ಜೀವಕೋಶಗಳು = {N0} × 2{e} = {N}",
  "a1":"{n} ವಿಭಜನೆಗಳು, {N} ಜೀವಕೋಶಗಳು",
  "q2":"{c} ವರ್ಣತಂತುಗಳಿರುವ ಒಂದು ಜೀವಕೋಶ ಸಮವಿಭಜನೆ ಹೊಂದುತ್ತದೆ. ಪ್ರತಿ ಹೊಸ ಜೀವಕೋಶದಲ್ಲಿ ಎಷ್ಟು ವರ್ಣತಂತುಗಳಿರುತ್ತವೆ? ಊನ ವಿಭಜನೆಯ ನಂತರ ಪ್ರತಿ ಜೀವಕೋಶದಲ್ಲಿ ಎಷ್ಟು?",
  "s2a":"ಸಮವಿಭಜನೆ ಪ್ರತಿ ವರ್ಣತಂತುವಿನ ಪ್ರತಿ ಮಾಡಿ ಸಮವಾಗಿ ಹಂಚುತ್ತದೆ: ಪ್ರತಿ ಹೊಸ ಜೀವಕೋಶದಲ್ಲಿ {c}",
  "s2b":"ಊನ ವಿಭಜನೆ ಸಂಖ್ಯೆಯನ್ನು ಅರ್ಧ ಮಾಡುತ್ತದೆ: {c} ÷ 2 = {h}",
  "a2":"ಸಮವಿಭಜನೆ: {c}; ಊನ ವಿಭಜನೆ: {h}",
  "q3":"ಒಂದು ಜೀವಕೋಶ ಪ್ರತಿ {T} h ಗೆ ವಿಭಜಿಸುತ್ತದೆ. {t} h ನಂತರ ಎಷ್ಟು ಜೀವಕೋಶಗಳಿರುತ್ತವೆ?",
  "a3":"{N} ಜೀವಕೋಶಗಳು",
  "q4":"{N0} ಜೀವಕೋಶಗಳು ಪ್ರತಿ {T} h ಗೆ ವಿಭಜಿಸುತ್ತವೆ. {N} ಜೀವಕೋಶಗಳಾಗಲು ಎಷ್ಟು ಸಮಯ ಬೇಕು?",
  "s4a":"{N} ÷ {N0} = {r} = 2{e}, ಆದ್ದರಿಂದ {n} ವಿಭಜನೆಗಳು",
  "s4b":"ಸಮಯ = {n} × {T} = {t} h",
  "a4":"{t} h"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["mitosis","meiosis","cell division","cell cycle","chromosome","interphase","prophase","metaphase","anaphase","telophase","cytokinesis","daughter cell"],
    ex:{root:["root tip","sprout","seedling","germinat","moong","mung bean"],cut:["wound","healing","heals","scraped","graze","skin cell"],onion:["onion","microscope","stained"],count:["petri","culture","lab dish","cell doubling","cells double"]},
    param:{N0:["cells"],c:["chromosomes"]},
    hour:["hour","hrs"],day:["day"],every:["every","each","cycle"],cell:["cell"],chrom:["chromosom"],cyc:["cell cycle","cell division"]},
  es:{law:["mitosis","meiosis","división celular","ciclo celular","cromosoma","interfase","profase","metafase","anafase","telofase","citocinesis","células hijas"],
    ex:{root:["punta de la raíz","germina","brote","plántula","semilla"],cut:["herida","cicatriz","sana","rodilla","piel"],onion:["cebolla","microscopio","teñid"],count:["placa de petri","petri","cultivo","laboratorio"]},
    hour:["hora"],day:["día","dias"],every:["cada","ciclo"],cell:["célula","celula"],chrom:["cromosoma"],cyc:["ciclo celular","división celular"]},
  hi:{law:["समसूत्री","अर्धसूत्री","कोशिका विभाजन","कोशिका चक्र","गुणसूत्र","अंतरावस्था","पूर्वावस्था","मध्यावस्था","पश्चावस्था","अंत्यावस्था","संतति कोशिका"],
    ex:{root:["मूल शीर्ष","अंकुर","मूँग","मूंग","बीज"],cut:["घाव","चोट","त्वचा","भरना"],onion:["प्याज","सूक्ष्मदर्शी","स्लाइड"],count:["पेट्री","संवर्धन","प्लेट"]},
    hour:["घंटे","घंटा"],day:["दिन"],every:["हर ","प्रत्येक","चक्र"],cell:["कोशिका"],chrom:["गुणसूत्र"],cyc:["कोशिका चक्र","कोशिका विभाजन"]},
  te:{law:["సమవిభజన","క్షయకరణ","కణ విభజన","కణ చక్రం","క్రోమోజోము","క్రోమోజోమ","అంతర్దశ","ప్రథమ దశ","మధ్యస్థ దశ","చలన దశ","అంత్య దశ"],
    ex:{root:["వేరు కొన","మొలక","పెసల","విత్తనం"],cut:["గాయం","గాయ","చర్మ","మానడం"],onion:["ఉల్లి","సూక్ష్మదర్శిని","స్లైడు"],count:["పెట్రీ","సంవర్ధన","పళ్లెం"]},
    hour:["గంట"],day:["రోజు","రోజుల"],every:["ప్రతి","చక్రం"],cell:["కణ"],chrom:["క్రోమోజోమ"],cyc:["కణ చక్ర","కణ విభజన"]},
  ta:{law:["மைட்டாசிஸ்","மியாசிஸ்","செல் பகுப்பு","செல் சுழற்சி","குரோமோசோம்","முன்நிலை","மையநிலை","பின்நிலை","இறுதிநிலை","சேய் செல்"],
    ex:{root:["வேர் நுனி","முளை","பாசிப்பயறு","விதை"],cut:["காயம்","காய","தோல்","ஆறு"],onion:["வெங்காய","நுண்ணோக்கி","நழுவம்"],count:["பெட்ரி","வளர்ப்பு","தட்டில்"]},
    hour:["மணி"],day:["நாள்","நாட்கள்"],every:["ஒவ்வொரு","சுழற்சி"],cell:["செல்"],chrom:["குரோமோசோம்"],cyc:["செல் சுழற்சி","செல் பகுப்பு"]},
  kn:{law:["ಸಮವಿಭಜನೆ","ಊನ ವಿಭಜನೆ","ಜೀವಕೋಶ ವಿಭಜನೆ","ಜೀವಕೋಶ ಚಕ್ರ","ವರ್ಣತಂತು","ಅಂತರಾವಸ್ಥೆ","ಪೂರ್ವಾವಸ್ಥೆ","ಮಧ್ಯಾವಸ್ಥೆ","ಪಶ್ಚಾವಸ್ಥೆ","ಅಂತ್ಯಾವಸ್ಥೆ"],
    ex:{root:["ಬೇರಿನ ತುದಿ","ಮೊಳಕೆ","ಹೆಸರುಕಾಳು","ಬೀಜ"],cut:["ಗಾಯ","ಚರ್ಮ","ಮಾಯು","ಗುಣವಾಗು"],onion:["ಈರುಳ್ಳಿ","ಸೂಕ್ಷ್ಮದರ್ಶಕ","ಸ್ಲೈಡ್"],count:["ಪೆಟ್ರಿ","ಸಂವರ್ಧನ","ತಟ್ಟೆ"]},
    hour:["ಗಂಟೆ"],day:["ದಿನ"],every:["ಪ್ರತಿ","ಚಕ್ರ"],cell:["ಜೀವಕೋಶ"],chrom:["ವರ್ಣತಂತು"],cyc:["ಜೀವಕೋಶ ಚಕ್ರ","ಜೀವಕೋಶ ವಿಭಜನೆ"]}
}
});
})(window.TB);
