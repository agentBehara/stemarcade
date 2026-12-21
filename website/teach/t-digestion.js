// Human Digestive System — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='digestion', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const M=1/60;   // mouth + food pipe: about a minute
const OC={mo:'#ef9a9a',st:'#ffb74d',si:'#ba68c8',li:'#a1887f'};
// clock time for an hour count from midnight of the meal day: "14:30", or "14:30 (day 2)"
const clk=h=>{ const d=Math.floor(h/24+1e-9), m=Math.round((h-24*d)*60), hh=Math.floor(m/60)%24, mm=m%60; const s=hh+':'+String(mm).padStart(2,'0'); return d?s+' '+tx('dn',{d:d+1}):s; };
// the food's path through the body (x, y, organ), drawn and followed by the moving food
const PATH=[[160,92,'mo'],[172,140,'mo'],[188,196,'mo'],[200,206,'st'],[228,232,'st'],[238,252,'st'],
  [236,300,'si'],[140,300,'si'],[140,322,'si'],[236,322,'si'],[236,344,'si'],[140,344,'si'],[140,366,'si'],[236,366,'si'],[236,388,'si'],[140,388,'si'],[140,410,'si'],[124,420,'si'],
  [112,420,'li'],[112,280,'li'],[268,280,'li'],[268,440,'li'],[200,460,'li'],[190,500,'li']];
const SEGS={}; ['mo','st','si','li'].forEach(o=>{ const pts=[]; PATH.forEach((q,i)=>{ if(q[2]===o){ if(!pts.length&&i>0) pts.push(PATH[i-1]); pts.push(q); } }); let L=0; const s=[];
  for(let i=1;i<pts.length;i++){ const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); s.push([pts[i-1],pts[i],L,l]); L+=l; } SEGS[o]={s,L}; });
const along=(o,f)=>{ const S=SEGS[o], d=clamp(f,0,1)*S.L; for(const [a,b,s0,l] of S.s) if(d<=s0+l+1e-6){ const k=l?(d-s0)/l:0; return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]; } const z=S.s[S.s.length-1][1]; return [z[0],z[1]]; };
TB.topic({
id:ID, subj:'bio', ord:8, short:'T = t₁ + t₂ + t₃ + t₄',
hint:[],
formula:'T = t₁ + t₂ + t₃ + t₄',
params:{ st:{l:'p.st',u:'h',min:1,max:6,step:0.5}, si:{l:'p.si',u:'h',min:2,max:8,step:0.5}, li:{l:'p.li',u:'h',min:10,max:72,step:1}, h0:{l:'p.h0',u:'h',min:0,max:23,step:1} },
examples:[
  {id:'breakfast',set:{st:3,si:5,li:30,h0:8}},
  {id:'enzymes',set:{st:4,si:6,li:36,h0:13}},
  {id:'villi',set:{st:2,si:7,li:30,h0:19}},
  {id:'fibre',set:{st:2.5,si:4,li:20,h0:9}}
],
calc(p){ const T=M+p.st+p.si+p.li, a=p.h0+p.st, b=a+p.si, e=b+p.li;   // clock times leave out the 1 minute in the mouth
  return {T,a,b,e,pst:p.st/T*100,psi:p.si/T*100,pli:p.li/T*100}; },
vals(p,r){ return [[tx('v.meal'),clk(p.h0)],[tx('v.a'),clk(r.a)],[tx('v.b'),clk(r.b)],[tx('v.e'),clk(r.e)],[tx('v.T'),fmt(r.T,1)+' h'],[tx('v.pli'),fmt(r.pli,0)+' %'],[tx('v.psi'),fmt(r.psi,0)+' %']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and clock times are filled in with {placeholders}.
  const v={t0:clk(p.h0),ta:clk(r.a),tb:clk(r.b),te:clk(r.e),st:fmt(p.st),si:fmt(p.si),li:fmt(p.li),T:fmt(r.T,1),pli:fmt(r.pli,0)};
  out.push(S(['breakfast','enzymes','villi','fibre'].includes(ex.id)?'m.'+ex.id:'m.any',v));
  out.push(S('idea'));
  out.push(S('st',v));
  out.push(S('li',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this._talkG1(p,r,ex).concat([tx('g1t1'),tx('g1t2')]); },
_talkG1(p,r,ex){ return [tx('t1',{h:clk(p.h0),a:clk(r.a),b:clk(r.b),e:clk(r.e),T:fmt(r.T,1)}),tx('t2',{li:fmt(p.li),p:fmt(r.pli,0)}),tx('t3.'+ex.id),tx('t4',{si:fmt(p.si)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky);
  const id=ex.id, fin=t>=999, tau=fin?r.T:r.T*((t%10)/10);
  const ends={mo:M,st:M+p.st,si:M+p.st+p.si,li:r.T}, start={mo:0,st:M,si:M+p.st,li:M+p.st+p.si};
  const now=fin?'li':['mo','st','si','li'].find(o=>tau<ends[o]-1e-9)||'li';
  // ---- left: the alimentary canal
  c.fillStyle=THEME.panel; rr(c,12,12,446,516,16); c.fill();
  c.fillStyle='#f3c9a6'; c.beginPath(); c.arc(160,58,36,0,7); c.fill(); c.fillStyle='#c62828'; rr(c,148,72,24,8,4); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(120,96); c.quadraticCurveTo(70,130,72,250); c.lineTo(80,500); c.moveTo(200,96); c.quadraticCurveTo(300,130,300,250); c.lineTo(292,500); c.stroke();
  const tube=(o,w)=>{ c.strokeStyle=OC[o]; c.lineWidth=w; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); SEGS[o].s.forEach(([a,b],i)=>{ if(!i) c.moveTo(a[0],a[1]); c.lineTo(b[0],b[1]); }); c.stroke(); };
  if(now&&!fin){ c.globalAlpha=0.35+0.2*Math.sin(t*5); tube(now,30); c.globalAlpha=1; }
  tube('mo',9); tube('si',10); tube('li',20);
  c.fillStyle=OC.st; c.beginPath(); c.ellipse(222,228,44,26,0.6,0,7); c.fill();
  const fo=fin?[190,500]:along(now,(tau-start[now])/Math.max(1e-6,ends[now]-start[now]));
  c.fillStyle=now==='li'?'#6d4c41':'#ffca28'; c.strokeStyle='#fff'; c.lineWidth=2; c.beginPath(); c.arc(fo[0],fo[1],9,0,7); c.fill(); c.stroke();
  const tag=(o,txt,x,y,lx,ly)=>{ c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(lx,ly); c.lineTo(x,y); c.stroke(); label(c,txt,x,y,o===now?THEME.gold:THEME.ink,14,'left'); };
  tag('mo',tx('c.mo'),222,124,176,128); tag('st',tx('c.st',{h:fmt(p.st)}),310,200,250,222);
  tag('li',tx('c.li',{h:fmt(p.li)}),310,282,268,282); tag('si',tx('c.si',{h:fmt(p.si)}),310,355,236,355);
  // ---- right top: the journey clock and time line
  readout(c,[tx('c.T',{st:fmt(p.st),si:fmt(p.si),li:fmt(p.li),T:fmt(r.T,1)}),`${clk(p.h0)} → ${clk(r.a)} → ${clk(r.b)} → ${clk(r.e)}`],472,14);
  const gx=472, gw=470, gy=100, sc=gw/r.T; let x=gx;
  ['mo','st','si','li'].forEach(o=>{ const w=(ends[o]-start[o])*sc; c.fillStyle=OC[o]; c.fillRect(x,gy,Math.max(w,2),26); x+=w; });
  c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.strokeRect(gx,gy,gw,26);
  const mx=gx+tau*sc; c.fillStyle=THEME.gold; c.beginPath(); c.moveTo(mx,gy-2); c.lineTo(mx-7,gy-12); c.lineTo(mx+7,gy-12); c.closePath(); c.fill(); c.fillRect(mx-1.5,gy,3,26);
  label(c,clk(p.h0+tau),Math.min(Math.max(mx,gx+40),gx+gw-40),gy+44,THEME.gold,13);
  [['st',r.pst],['si',r.psi],['li',r.pli]].forEach(([o,v],i)=>{ const lx=gx+i*160; c.fillStyle=OC[o]; c.fillRect(lx,gy+66,14,14); c.fillStyle=THEME.ink; c.font='700 13px '+CF; c.textAlign='left'; c.fillText(tx('c.'+o+'n')+' '+fmt(v,0)+' %',lx+20,gy+78,138); });
  // ---- right middle: the example
  const px=472, py=200, pw=470, ph=230; c.fillStyle=THEME.panel; rr(c,px,py,pw,ph,14); c.fill();
  if(id==='breakfast'){ // home: idli, sambar and chutney; the clock follows the food
    c.fillStyle='#8d6e63'; c.fillRect(px+10,py+170,300,14); c.fillStyle='#eceff1'; c.beginPath(); c.ellipse(px+150,py+150,120,30,0,0,7); c.fill();
    c.fillStyle='#fffde7'; [[110,140],[160,146],[205,138]].forEach(([dx,dy])=>{ c.beginPath(); c.ellipse(px+dx,py+dy,26,13,0,0,7); c.fill(); });
    c.fillStyle='#e65100'; c.beginPath(); c.ellipse(px+70,py+118,30,16,0,0,7); c.fill(); c.fillStyle='#aed581'; c.beginPath(); c.ellipse(px+240,py+120,22,12,0,0,7); c.fill();
    c.globalAlpha=0.5; c.strokeStyle=THEME.muted; c.lineWidth=2; for(let i=0;i<3;i++){ c.beginPath(); c.moveTo(px+70+i*8,py+96); c.quadraticCurveTo(px+60+i*8+Math.sin(t*3+i)*6,py+70,px+72+i*8,py+46); c.stroke(); } c.globalAlpha=1;
    const cx=px+390, cy=py+105, hh=(p.h0+tau)%24; c.fillStyle='#fafafa'; c.beginPath(); c.arc(cx,cy,62,0,7); c.fill(); c.strokeStyle='#37474f'; c.lineWidth=3; c.stroke();
    for(let i=0;i<12;i++){ const a=i*Math.PI/6; c.beginPath(); c.moveTo(cx+Math.sin(a)*52,cy-Math.cos(a)*52); c.lineTo(cx+Math.sin(a)*58,cy-Math.cos(a)*58); c.stroke(); }
    const ha=hh/12*2*Math.PI, ma=(hh%1)*2*Math.PI; c.lineWidth=5; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+Math.sin(ha)*32,cy-Math.cos(ha)*32); c.stroke(); c.lineWidth=3; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+Math.sin(ma)*48,cy-Math.cos(ma)*48); c.stroke();
    label(c,tx('c.eat',{h:clk(p.h0)}),px+150,py+30,THEME.ink,15); }
  else if(id==='enzymes'){ // school lunch: which juice works where
    const rows=[['mo','c.e1'],['st','c.e2'],['si','c.e3']];
    rows.forEach(([o,k],i)=>{ const y=py+40+i*68, on=o===now; c.fillStyle=OC[o]; c.beginPath(); c.arc(px+30,y,13,0,7); c.fill();
      if(on){ c.strokeStyle=THEME.gold; c.lineWidth=3; c.stroke(); }
      label(c,tx(k),px+52,y,on?THEME.gold:THEME.ink,14,'left');
      for(let j=0;j<5;j++){ const f=((t*0.6+j/5)%1), dx=px+300+f*140; c.globalAlpha=on?1-f:0.25; c.fillStyle=OC[o]; c.beginPath(); c.arc(dx,y+(j%2?8:-8),f<0.5?7:4,0,7); c.fill(); if(f<0.5){ c.beginPath(); c.arc(dx+10,y+(j%2?8:-8),7,0,7); c.fill(); } } c.globalAlpha=1; });
    label(c,tx('c.lunch',{h:clk(p.h0)}),px+pw/2,py+ph-16,THEME.muted,13); }
  else if(id==='villi'){ // hospital microscope view: villi take food into the blood
    c.save(); rr(c,px+6,py+6,pw-12,ph-12,12); c.clip();
    c.fillStyle='#f8bbd0'; c.fillRect(px,py+170,pw,60);
    for(let i=0;i<9;i++){ const vx=px+40+i*50, sw=Math.sin(t*2+i)*4; c.fillStyle='#f48fb1'; c.beginPath(); c.moveTo(vx-16,py+172); c.quadraticCurveTo(vx-18+sw,py+70,vx+sw,py+64); c.quadraticCurveTo(vx+18+sw,py+70,vx+16,py+172); c.fill();
      c.strokeStyle='#c62828'; c.lineWidth=2; c.beginPath(); c.moveTo(vx-6,py+172); c.quadraticCurveTo(vx-8+sw,py+90,vx+sw,py+82); c.quadraticCurveTo(vx+8+sw,py+90,vx+6,py+172); c.stroke(); }
    c.fillStyle='#c62828'; c.fillRect(px,py+196,pw,10);
    for(let j=0;j<16;j++){ const f=((t*0.35+j/16)%1), vx=px+40+(j%9)*50, y=py+20+f*170, xx=vx+(f<0.4?(j%2?24:-24)*(1-f/0.4):0); c.fillStyle=j%3?'#ffca28':'#4fc3f7'; c.beginPath(); c.arc(xx,y,4,0,7); c.fill(); }
    c.restore(); label(c,tx('c.villi'),px+pw/2,py+24,THEME.ink,14); label(c,tx('c.blood'),px+pw/2,py+ph-14,'#ef5350',13); }
  else { // market: fruit, vegetables (fibre) and water
    const ok=Math.round(clamp((72-p.li)/62,0,1)*6);
    [['#43a047',60],['#ff7043',110],['#fdd835',160],['#8bc34a',210],['#e53935',260]].forEach(([col,dx],i)=>{ c.fillStyle=col; c.beginPath(); c.arc(px+dx,py+150-((i%2)*10)+Math.sin(t*2+i)*2,20,0,7); c.fill(); });
    c.fillStyle='#8d6e63'; c.fillRect(px+30,py+172,260,12);
    c.fillStyle='rgba(129,212,250,0.5)'; rr(c,px+330,py+70,60,110,8); c.fill(); c.strokeStyle='#b3e5fc'; c.lineWidth=3; c.stroke();
    c.fillStyle='rgba(41,121,255,0.65)'; c.fillRect(px+334,py+100+Math.sin(t*2)*3,52,76);
    for(let i=0;i<6;i++){ c.fillStyle=i<ok?THEME.good:THEME.grid; rr(c,px+410,py+170-i*24,40,18,4); c.fill(); }
    label(c,tx('c.fibre'),px+160,py+30,THEME.ink,14); label(c,tx('c.water'),px+360,py+46,'#4fc3f7',13); }
  label(c,tx('c.total',{T:fmt(r.T,1)}),px+pw/2,486,THEME.gold,18);
},
problems(p,r,ex){ const {pick,rint,fmt}=TB; return this._probG1(p,r,ex).concat((()=>{ const K=pick(['cow','amo','but','mos','eag']); return [{q:tx('g1q',{x:tx('g1i.'+K)}),steps:[tx('g1s1'),tx('g1s2')],ans:tx('g1a.'+K)}]; })()); },
_probG1(p,r){
  const cur={from:true,q:tx('q1',{h:clk(p.h0),st:fmt(p.st),si:fmt(p.si),li:fmt(p.li)}),steps:[tx('s1a',{st:fmt(p.st),si:fmt(p.si),li:fmt(p.li),T:fmt(r.T,1)}),tx('s1b',{h:clk(p.h0),st:fmt(p.st),si:fmt(p.si),b:clk(r.b)})],ans:tx('a1',{T:fmt(r.T,1),b:clk(r.b)})};
  const h2=pick([7,8,12,13,19,20]), a2=pick([2,3,4]), b2=pick([4,5,6]);
  const q2={q:tx('q2',{h:h2+':00',a:a2,b:b2}),steps:[tx('s2a',{a:a2,b:b2,s:a2+b2}),`${h2}:00 + ${a2+b2} h = ${clk(h2+a2+b2)}`],ans:clk(h2+a2+b2)};
  const [x3,y3,z3]=pick([[2,6,32],[3,5,42],[4,6,30],[2,4,24],[3,7,30]]), T3=x3+y3+z3;
  const q3={q:tx('q3',{a:x3,b:y3,c:z3}),steps:[tx('s3a',{a:x3,b:y3,c:z3,T:T3}),`${z3} ÷ ${T3} × 100 = ${fmt(z3/T3*100,0)} %`],ans:fmt(z3/T3*100,0)+' %'};
  const [A,B]=pick([[60,40],[72,48],[50,30],[80,60],[64,40]]);
  const q4={q:tx('q4',{A,B}),steps:[tx('s4a',{A,B,d:A-B}),`${A-B} ÷ ${A} × 100 = ${fmt((A-B)/A*100,0)} %`],ans:tx('a4',{d:A-B,p:fmt((A-B)/A*100,0)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const K=x.KW, raw=x.raw, low=raw.toLowerCase();
  // a clock time "8:00" = when the meal is eaten
  const cm=/(\d{1,2}):(\d{2})/.exec(raw);
  if(cm){ const at1=cm.index, at2=cm.index+cm[1].length+1; nums.forEach(n=>{ if(n.at===at1||n.at===at2) n.kind='used'; }); if(+cm[1]<=23) setP('h0',+cm[1],tx('p.h0')+' = '+cm[1]+':'+cm[2]); }
  const end=n=>n.at+String(raw.slice(n.at).match(/^-?\d+(?:\.\d+)?/)[0]).length;
  const hrs=nums.filter(n=>{ if(n.kind) return false; const a=low.slice(end(n)).trim(); return /^(h|hrs?|hours?)\b/.test(a)||x.has(a.slice(0,10),K.hour); });
  if(!hrs.length) return;
  const org=(s,last)=>{ let best=null, bi=last?-1:1e9; for(const k of ['st','si','li']) for(const w of K[k]){ const i=last?s.lastIndexOf(w):s.indexOf(w); if(i>=0&&(last?i>bi:i<bi)){ bi=i; best=k; } } return best; };
  const nx=i=>i+1<nums.length?nums[i+1].at:raw.length, pv=n=>{ const j=nums.indexOf(n); return j>0?end(nums[j-1]):0; };
  const before=org(low.slice(pv(hrs[0]),hrs[0].at),true)!==null;
  hrs.forEach(n=>{ const k=before?org(low.slice(pv(n),n.at),true):org(low.slice(end(n),nx(nums.indexOf(n))),false); if(k){ setP(k,n.v); n.kind='used'; } }); },
tests:[
  ["en","idli breakfast at 8:00: 3 h in the stomach, 5 h in the small intestine, 30 h in the large intestine","breakfast",{"st":3,"si":5,"li":30,"h0":8}],
  ["en","school lunch at 13:00 and the juices of the digestive system: pepsin in the stomach for 4 hours","enzymes",{"st":4,"si":6,"li":36,"h0":13}],
  ["en","absorption by the villi: dinner at 19:00, small intestine 7 h","villi",{"st":2,"si":7,"li":30,"h0":19}],
  ["en","high fibre diet with salad and fruit: large intestine 20 h, stomach 2.5 h","fibre",{"st":2.5,"si":4,"li":20,"h0":9}],
  ["es","desayuno a las 8:00: 3 horas en el estómago, 5 horas en el intestino delgado y 30 horas en el intestino grueso","breakfast",{"st":3,"si":5,"li":30,"h0":8}],
  ["hi","दीर्घरोम द्वारा अवशोषण: रात का भोजन 19:00 बजे, क्षुद्रांत्र में 7 घंटे","villi",{"st":2,"si":7,"li":30,"h0":19}],
  ["te","పీచు పదార్థం ఎక్కువ ఉన్న ఆహారం: పెద్ద ప్రేగులో 20 గంటలు, జీర్ణాశయంలో 2.5 గంటలు","fibre",{"st":2.5,"si":4,"li":20,"h0":9}],
  ["ta","காலை உணவு இட்லி 8:00 மணிக்கு: இரைப்பையில் 3 மணி நேரம், சிறுகுடலில் 5 மணி நேரம், பெருங்குடலில் 30 மணி நேரம்","breakfast",{"st":3,"si":5,"li":30,"h0":8}],
  ["kn","ಶಾಲೆಯ ಮಧ್ಯಾಹ್ನದ ಊಟ 13:00 ಕ್ಕೆ, ಜಠರದಲ್ಲಿ ಪೆಪ್ಸಿನ್ 4 ಗಂಟೆ","enzymes",{"st":4,"si":6,"li":36,"h0":13}]
],
i18n:{
 en:{
  "sw.m.breakfast":"You eat breakfast (idli or pancakes) at <b>{t0}</b>. Where is it hours later? (h = hours)","sw.m.enzymes":"You eat your school lunch at <b>{t0}</b>. Where is it hours later? (h = hours)","sw.m.villi":"You eat dinner at <b>{t0}</b>. Where is it hours later? (h = hours)","sw.m.fibre":"You eat a meal full of fibre (vegetables, fruit, whole grains) at <b>{t0}</b>. Where is it hours later? (h = hours)","sw.m.any":"You eat a meal at <b>{t0}</b>. Where is it hours later? (h = hours)","sw.idea":"<b>Digestion</b> breaks food into tiny pieces the body can use. Food goes one way: mouth → food pipe → stomach → small intestine → large intestine.","sw.st":"The stomach churns it: {t0} + {st} h = {ta}. The <b>small intestine</b> soaks the food into the blood: {ta} + {si} h = {tb}.","sw.li":"The <b>large intestine</b> takes back water for {li} h: waste leaves at {te}. Total: about 1 minute (mouth) + {st} + {si} + {li} ≈ <b>{T} h</b>, {pli} % of it in the large intestine.","sw.try":"Try it: lower the \"time in the large intestine\" slider (fibre and water do this) and watch the total time drop.",
  "g1t1":"Cows, goats and buffaloes are ruminants: they swallow grass quickly into the rumen, where microbes break down its cellulose; later they bring it back as cud and chew it again. Humans cannot digest cellulose, but it still helps as roughage.","g1t2":"Amoeba is a single cell: it surrounds food with finger-like pseudopodia, traps it in a food vacuole, digests it there and pushes the waste out. Butterflies sip nectar through a long tube, mosquitoes pierce and suck, eagles tear meat with hooked beaks.","g1q":"How does this animal take in and digest food? {x}","g1i.cow":"a cow","g1i.amo":"Amoeba","g1i.but":"a butterfly","g1i.mos":"a female mosquito","g1i.eag":"an eagle","g1s1":"Look at what it eats and its mouthparts","g1s2":"Match the feeding method to the food","g1a.cow":"swallows grass, chews the cud; microbes in the rumen digest cellulose","g1a.amo":"pseudopodia trap food in a food vacuole, where it is digested","g1a.but":"sucks nectar through a long coiled tube","g1a.mos":"pierces the skin and sucks blood","g1a.eag":"tears meat with a hooked beak and swallows pieces",
  "name":"Human Digestive System",
  "fsub":"total time = t₁ mouth and food pipe + t₂ stomach + t₃ small intestine + t₄ large intestine",
  "c.T":"T ≈ 1 min + {st} + {si} + {li} = {T} h",
  "idea":"Food travels one way: mouth → food pipe → stomach → small intestine → large intestine. It is broken down on the way, absorbed in the small intestine, and water is taken back in the large intestine.",
  "p.st":"time in the stomach","p.si":"time in the small intestine","p.li":"time in the large intestine","p.h0":"meal time (hour of the day)",
  "ex.breakfast":"🍽️ Breakfast journey (idli or pancakes)","ex.enzymes":"🧪 School lunch: juices in each organ","ex.villi":"🔬 Absorption in the villi","ex.fibre":"🥦 Fibre and water",
  "dn":"(day {d})",
  "v.meal":"meal eaten at","v.a":"leaves the stomach","v.b":"reaches the large intestine","v.e":"waste leaves the body","v.T":"total time","v.pli":"share in the large intestine","v.psi":"share in the small intestine",
  "c.mo":"mouth + food pipe ≈ 1 min","c.st":"stomach {h} h","c.si":"small intestine {h} h","c.li":"large intestine {h} h","c.stn":"stomach","c.sin":"small int.","c.lin":"large int.",
  "c.eat":"eaten at {h}","c.e1":"Mouth: saliva → starch","c.e2":"Stomach: pepsin + acid → protein","c.e3":"Small intestine: bile, juices → fats, all","c.lunch":"lunch at {h}",
  "c.villi":"villi absorb digested food","c.blood":"into the blood","c.fibre":"fibre keeps food moving","c.water":"water","c.total":"whole journey ≈ {T} h",
  "t1":"Eaten at {h}: it leaves the stomach at {a}, reaches the large intestine at {b}, and the waste leaves at {e} — about {T} h in all.",
  "t2":"The longest stay is the large intestine ({li} h, {p} % of the time): water is absorbed there.",
  "t3.breakfast":"Ask: if breakfast is at 8:00, where is it at lunch time? Use the clock on the board.",
  "t3.enzymes":"Saliva starts on starch in the mouth, pepsin and acid work on proteins in the stomach, and bile and the pancreatic and intestinal juices finish the job.",
  "t3.villi":"Millions of finger-like villi give the small intestine a huge surface, so digested food passes quickly into the blood.",
  "t3.fibre":"Fibre is not digested; it holds water and adds bulk, so food moves faster and the large-intestine time drops.",
  "t4":"Most digestion and almost all absorption happen in the small intestine ({si} h here).",
  "q1":"On the board: a meal at {h} spends {st} h in the stomach, {si} h in the small intestine and {li} h in the large intestine. Find the total time and when it reaches the large intestine.",
  "s1a":"Total ≈ 1 min + {st} + {si} + {li} = {T} h",
  "s1b":"Reaches the large intestine at {h} + {st} h + {si} h = {b}",
  "a1":"about {T} h; large intestine at {b}",
  "q2":"Lunch is eaten at {h}. Food stays {a} h in the stomach and {b} h in the small intestine. At what time does it reach the large intestine?",
  "s2a":"Time before the large intestine = {a} + {b} = {s} h",
  "q3":"Food spends {a} h in the stomach, {b} h in the small intestine and {c} h in the large intestine. What percentage of the time is in the large intestine?",
  "s3a":"Total = {a} + {b} + {c} = {T} h",
  "q4":"Eating more fibre cuts the time in the large intestine from {A} h to {B} h. How many hours faster is it, and by what percentage?",
  "s4a":"Faster by {A} − {B} = {d} h",
  "a4":"{d} h faster ({p} % less)"
 },
 es:{
  "sw.m.breakfast":"Desayunas (idli o panqueques) a las <b>{t0}</b>. ¿Dónde está la comida horas después? (h = horas)","sw.m.enzymes":"Comes el almuerzo escolar a las <b>{t0}</b>. ¿Dónde está la comida horas después? (h = horas)","sw.m.villi":"Cenas a las <b>{t0}</b>. ¿Dónde está la comida horas después? (h = horas)","sw.m.fibre":"Comes una comida rica en fibra (verduras, fruta, cereales integrales) a las <b>{t0}</b>. ¿Dónde está horas después? (h = horas)","sw.m.any":"Comes a las <b>{t0}</b>. ¿Dónde está la comida horas después? (h = horas)","sw.idea":"La <b>digestión</b> rompe la comida en trocitos que el cuerpo puede usar. La comida va en un solo sentido: boca → esófago → estómago → intestino delgado → intestino grueso.","sw.st":"El estómago la bate: {t0} + {st} h = {ta}. El <b>intestino delgado</b> pasa la comida a la sangre: {ta} + {si} h = {tb}.","sw.li":"El <b>intestino grueso</b> recupera agua durante {li} h: los desechos salen a las {te}. Total: cerca de 1 minuto (boca) + {st} + {si} + {li} ≈ <b>{T} h</b>, el {pli} % en el intestino grueso.","sw.try":"Pruébalo: baja el control \"tiempo en el intestino grueso\" (eso hacen la fibra y el agua) y mira cómo baja el tiempo total.",
  "g1t1":"Vacas, cabras y búfalos son rumiantes: tragan la hierba rápido hasta el rumen, donde microbios descomponen su celulosa; luego la regurgitan como bolo y la vuelven a masticar. Los humanos no digerimos la celulosa, pero nos sirve como fibra.","g1t2":"La ameba es una sola célula: rodea el alimento con seudópodos, lo encierra en una vacuola alimenticia, lo digiere allí y expulsa los restos. Las mariposas sorben néctar con un tubo largo, los mosquitos pican y chupan, las águilas desgarran carne con su pico ganchudo.","g1q":"¿Cómo toma y digiere el alimento este animal? {x}","g1i.cow":"una vaca","g1i.amo":"la ameba","g1i.but":"una mariposa","g1i.mos":"una hembra de mosquito","g1i.eag":"un águila","g1s1":"Observa qué come y sus piezas bucales","g1s2":"Relaciona la forma de alimentarse con el alimento","g1a.cow":"traga hierba y rumia; los microbios del rumen digieren la celulosa","g1a.amo":"los seudópodos atrapan el alimento en una vacuola, donde se digiere","g1a.but":"sorbe néctar con un tubo largo enrollado","g1a.mos":"perfora la piel y chupa sangre","g1a.eag":"desgarra carne con el pico ganchudo y traga trozos",
  "name":"El sistema digestivo humano",
  "fsub":"tiempo total = t₁ boca y esófago + t₂ estómago + t₃ intestino delgado + t₄ intestino grueso",
  "c.T":"T ≈ 1 min + {st} + {si} + {li} = {T} h",
  "idea":"La comida avanza en un solo sentido: boca → esófago → estómago → intestino delgado → intestino grueso. Se descompone por el camino, se absorbe en el intestino delgado y el agua se recupera en el intestino grueso.",
  "p.st":"tiempo en el estómago","p.si":"tiempo en el intestino delgado","p.li":"tiempo en el intestino grueso","p.h0":"hora de la comida",
  "ex.breakfast":"🍽️ El viaje del desayuno (idli o panqueques)","ex.enzymes":"🧪 Almuerzo escolar: jugos de cada órgano","ex.villi":"🔬 Absorción en las vellosidades","ex.fibre":"🥦 Fibra y agua",
  "dn":"(día {d})",
  "v.meal":"comida a las","v.a":"sale del estómago","v.b":"llega al intestino grueso","v.e":"los desechos salen","v.T":"tiempo total","v.pli":"parte en el intestino grueso","v.psi":"parte en el intestino delgado",
  "c.mo":"boca + esófago ≈ 1 min","c.st":"estómago {h} h","c.si":"intestino delgado {h} h","c.li":"intestino grueso {h} h","c.stn":"estómago","c.sin":"int. delgado","c.lin":"int. grueso",
  "c.eat":"comido a las {h}","c.e1":"Boca: saliva → almidón","c.e2":"Estómago: pepsina + ácido → proteínas","c.e3":"Intestino delgado: bilis, jugos → grasas, todo","c.lunch":"almuerzo a las {h}",
  "c.villi":"las vellosidades absorben","c.blood":"hacia la sangre","c.fibre":"la fibra hace avanzar la comida","c.water":"agua","c.total":"viaje completo ≈ {T} h",
  "t1":"Comido a las {h}: sale del estómago a las {a}, llega al intestino grueso a las {b} y los desechos salen a las {e}: unas {T} h en total.",
  "t2":"La estancia más larga es en el intestino grueso ({li} h, el {p} % del tiempo): allí se absorbe el agua.",
  "t3.breakfast":"Pregunta: si el desayuno es a las 8:00, ¿dónde está a la hora del almuerzo? Usa el reloj de la pizarra.",
  "t3.enzymes":"La saliva empieza con el almidón en la boca, la pepsina y el ácido actúan sobre las proteínas en el estómago, y la bilis y los jugos pancreático e intestinal terminan el trabajo.",
  "t3.villi":"Millones de vellosidades en forma de dedo dan al intestino delgado una superficie enorme, y la comida digerida pasa rápido a la sangre.",
  "t3.fibre":"La fibra no se digiere: retiene agua y da volumen, así la comida avanza más rápido y baja el tiempo en el intestino grueso.",
  "t4":"Casi toda la digestión y la absorción ocurren en el intestino delgado (aquí {si} h).",
  "q1":"En la pizarra: una comida a las {h} pasa {st} h en el estómago, {si} h en el intestino delgado y {li} h en el intestino grueso. Halla el tiempo total y la hora en que llega al intestino grueso.",
  "s1a":"En total ≈ 1 min + {st} + {si} + {li} = {T} h",
  "s1b":"Llega al intestino grueso a las {h} + {st} h + {si} h = {b}",
  "a1":"unas {T} h; intestino grueso a las {b}",
  "q2":"El almuerzo se come a las {h}. La comida pasa {a} h en el estómago y {b} h en el intestino delgado. ¿A qué hora llega al intestino grueso?",
  "s2a":"Tiempo antes del intestino grueso = {a} + {b} = {s} h",
  "q3":"La comida pasa {a} h en el estómago, {b} h en el intestino delgado y {c} h en el intestino grueso. ¿Qué porcentaje del tiempo está en el intestino grueso?",
  "s3a":"Tiempo total = {a} + {b} + {c} = {T} h",
  "q4":"Comer más fibra reduce el tiempo en el intestino grueso de {A} h a {B} h. ¿Cuántas horas más rápido es y en qué porcentaje?",
  "s4a":"Más rápido en {A} − {B} = {d} h",
  "a4":"{d} h más rápido ({p} % menos)"
 },
 hi:{
  "sw.m.breakfast":"आप <b>{t0}</b> बजे नाश्ता (इडली या पैनकेक) करते हैं। कुछ घंटों बाद भोजन कहाँ है? (h = घंटे)","sw.m.enzymes":"आप <b>{t0}</b> बजे स्कूल का भोजन करते हैं। कुछ घंटों बाद भोजन कहाँ है? (h = घंटे)","sw.m.villi":"आप <b>{t0}</b> बजे रात का भोजन करते हैं। कुछ घंटों बाद भोजन कहाँ है? (h = घंटे)","sw.m.fibre":"आप <b>{t0}</b> बजे रेशे से भरपूर भोजन (सब्ज़ियाँ, फल, साबुत अनाज) करते हैं। कुछ घंटों बाद भोजन कहाँ है? (h = घंटे)","sw.m.any":"आप <b>{t0}</b> बजे भोजन करते हैं। कुछ घंटों बाद भोजन कहाँ है? (h = घंटे)","sw.idea":"<b>पाचन</b> भोजन को इतने छोटे टुकड़ों में तोड़ता है कि शरीर उन्हें काम में ले सके। भोजन एक ही दिशा में चलता है: मुख → ग्रसिका → आमाशय → क्षुद्रांत्र → बृहदांत्र।","sw.st":"आमाशय उसे मथता है: {t0} + {st} h = {ta}। <b>क्षुद्रांत्र</b> (छोटी आँत) भोजन को रक्त में सोख लेती है: {ta} + {si} h = {tb}।","sw.li":"<b>बृहदांत्र</b> (बड़ी आँत) {li} h तक पानी वापस सोखती है: अपशिष्ट {te} पर बाहर निकलता है। कुल: लगभग 1 मिनट (मुख) + {st} + {si} + {li} ≈ <b>{T} h</b>, जिसका {pli} % बृहदांत्र में।","sw.try":"करके देखिए: \"बृहदांत्र में समय\" स्लाइडर घटाइए (रेशा और पानी यही करते हैं) और कुल समय घटते देखिए।",
  "g1t1":"गाय, बकरी और भैंस रोमंथी (जुगाली करने वाले) हैं: वे घास जल्दी निगलकर रूमेन में भेजते हैं, जहाँ सूक्ष्मजीव उसका सेल्युलोज़ तोड़ते हैं; बाद में वे उसे जुगाल के रूप में वापस लाकर फिर चबाते हैं। मनुष्य सेल्युलोज़ नहीं पचा सकते, पर वह रेशे के रूप में मदद करता है।","g1t2":"अमीबा एक कोशिका है: वह कूटपादों से भोजन को घेरकर खाद्य धानी में बंद करता है, वहीं पचाता है और अपशिष्ट बाहर निकालता है। तितली लंबी नली से मकरंद चूसती है, मच्छर त्वचा भेदकर चूसता है, चील मुड़ी चोंच से मांस फाड़ती है।","g1q":"यह जंतु भोजन कैसे लेता और पचाता है? {x}","g1i.cow":"गाय","g1i.amo":"अमीबा","g1i.but":"तितली","g1i.mos":"मादा मच्छर","g1i.eag":"चील","g1s1":"देखो यह क्या खाता है और इसके मुखांग कैसे हैं","g1s2":"भोजन लेने के तरीके को भोजन से मिलाओ","g1a.cow":"घास निगलकर जुगाली करती है; रूमेन के सूक्ष्मजीव सेल्युलोज़ पचाते हैं","g1a.amo":"कूटपाद भोजन को खाद्य धानी में फँसाते हैं, जहाँ वह पचता है","g1a.but":"लंबी कुंडलित नली से मकरंद चूसती है","g1a.mos":"त्वचा भेदकर रक्त चूसता है","g1a.eag":"मुड़ी चोंच से मांस फाड़कर टुकड़े निगलती है",
  "name":"मानव पाचन तंत्र",
  "fsub":"कुल समय = t₁ मुख और ग्रसिका + t₂ आमाशय + t₃ क्षुद्रांत्र + t₄ बृहदांत्र",
  "c.T":"T ≈ 1 मिनट + {st} + {si} + {li} = {T} h",
  "idea":"भोजन एक ही दिशा में चलता है: मुख → ग्रसिका → आमाशय → क्षुद्रांत्र → बृहदांत्र। रास्ते में वह टूटता है, क्षुद्रांत्र में अवशोषित होता है और बृहदांत्र में पानी वापस सोखा जाता है।",
  "p.st":"आमाशय में समय","p.si":"क्षुद्रांत्र में समय","p.li":"बृहदांत्र में समय","p.h0":"भोजन का समय (दिन का घंटा)",
  "ex.breakfast":"🍽️ नाश्ते की यात्रा (इडली या पैनकेक)","ex.enzymes":"🧪 स्कूल का भोजन: हर अंग के रस","ex.villi":"🔬 दीर्घरोम में अवशोषण","ex.fibre":"🥦 रेशा और पानी",
  "dn":"(दिन {d})",
  "v.meal":"भोजन किया","v.a":"आमाशय से निकलता है","v.b":"बृहदांत्र में पहुँचता है","v.e":"अपशिष्ट बाहर निकलता है","v.T":"कुल समय","v.pli":"बृहदांत्र में हिस्सा","v.psi":"क्षुद्रांत्र में हिस्सा",
  "c.mo":"मुख + ग्रसिका ≈ 1 मिनट","c.st":"आमाशय {h} h","c.si":"क्षुद्रांत्र {h} h","c.li":"बृहदांत्र {h} h","c.stn":"आमाशय","c.sin":"क्षुद्रांत्र","c.lin":"बृहदांत्र",
  "c.eat":"{h} बजे खाया","c.e1":"मुख: लार → मंड","c.e2":"आमाशय: पेप्सिन + अम्ल → प्रोटीन","c.e3":"क्षुद्रांत्र: पित्त, रस → वसा, सब","c.lunch":"{h} बजे भोजन",
  "c.villi":"दीर्घरोम पचा भोजन सोखते हैं","c.blood":"रक्त में","c.fibre":"रेशा भोजन को आगे बढ़ाता है","c.water":"पानी","c.total":"पूरी यात्रा ≈ {T} h",
  "t1":"{h} बजे खाया गया भोजन {a} पर आमाशय से निकलता है, {b} पर बृहदांत्र में पहुँचता है और अपशिष्ट {e} पर बाहर निकलता है — कुल लगभग {T} h।",
  "t2":"सबसे लंबा ठहराव बृहदांत्र में है ({li} h, समय का {p} %): वहाँ पानी अवशोषित होता है।",
  "t3.breakfast":"पूछिए: नाश्ता 8:00 बजे हो तो दोपहर के भोजन के समय वह कहाँ होगा? बोर्ड की घड़ी देखिए।",
  "t3.enzymes":"मुख में लार मंड को पचाना शुरू करती है, आमाशय में पेप्सिन और अम्ल प्रोटीन पर काम करते हैं, और पित्त रस, अग्न्याशयी रस तथा आंत्र रस पाचन पूरा करते हैं।",
  "t3.villi":"उँगली जैसे लाखों दीर्घरोम क्षुद्रांत्र की सतह बहुत बढ़ा देते हैं, इसलिए पचा हुआ भोजन जल्दी रक्त में पहुँचता है।",
  "t3.fibre":"रेशा पचता नहीं; वह पानी रोकता है और भोजन का आयतन बढ़ाता है, इसलिए भोजन तेज़ी से आगे बढ़ता है और बृहदांत्र का समय घटता है।",
  "t4":"अधिकतर पाचन और लगभग सारा अवशोषण क्षुद्रांत्र में होता है (यहाँ {si} h)।",
  "q1":"बोर्ड पर: {h} बजे का भोजन आमाशय में {st} h, क्षुद्रांत्र में {si} h और बृहदांत्र में {li} h रहता है। कुल समय और बृहदांत्र में पहुँचने का समय ज्ञात कीजिए।",
  "s1a":"कुल ≈ 1 मिनट + {st} + {si} + {li} = {T} h",
  "s1b":"बृहदांत्र में पहुँचना = {h} + {st} h + {si} h = {b}",
  "a1":"लगभग {T} h; बृहदांत्र में {b} पर",
  "q2":"दोपहर का भोजन {h} बजे किया गया। भोजन आमाशय में {a} h और क्षुद्रांत्र में {b} h रहता है। वह बृहदांत्र में कितने बजे पहुँचेगा?",
  "s2a":"बृहदांत्र से पहले का समय = {a} + {b} = {s} h",
  "q3":"भोजन आमाशय में {a} h, क्षुद्रांत्र में {b} h और बृहदांत्र में {c} h रहता है। समय का कितना प्रतिशत बृहदांत्र में बीतता है?",
  "s3a":"कुल = {a} + {b} + {c} = {T} h",
  "q4":"अधिक रेशा खाने से बृहदांत्र का समय {A} h से घटकर {B} h हो जाता है। कितने घंटे जल्दी, और कितने प्रतिशत कम?",
  "s4a":"{A} − {B} = {d} h जल्दी",
  "a4":"{d} h जल्दी ({p} % कम)"
 },
 te:{
  "sw.m.breakfast":"మీరు <b>{t0}</b> సమయానికి అల్పాహారం (ఇడ్లీ లేదా పాన్‌కేక్) తింటారు. కొన్ని గంటల తర్వాత ఆహారం ఎక్కడ ఉంటుంది? (h = గంటలు)","sw.m.enzymes":"మీరు <b>{t0}</b> సమయానికి పాఠశాల మధ్యాహ్న భోజనం చేస్తారు. కొన్ని గంటల తర్వాత ఆహారం ఎక్కడ ఉంటుంది? (h = గంటలు)","sw.m.villi":"మీరు <b>{t0}</b> సమయానికి రాత్రి భోజనం చేస్తారు. కొన్ని గంటల తర్వాత ఆహారం ఎక్కడ ఉంటుంది? (h = గంటలు)","sw.m.fibre":"మీరు <b>{t0}</b> సమయానికి పీచు పదార్థం నిండిన భోజనం (కూరగాయలు, పండ్లు, పొట్టు తీయని ధాన్యాలు) చేస్తారు. కొన్ని గంటల తర్వాత ఆహారం ఎక్కడ ఉంటుంది? (h = గంటలు)","sw.m.any":"మీరు <b>{t0}</b> సమయానికి భోజనం చేస్తారు. కొన్ని గంటల తర్వాత ఆహారం ఎక్కడ ఉంటుంది? (h = గంటలు)","sw.idea":"<b>జీర్ణక్రియ</b> ఆహారాన్ని శరీరం వాడుకోగల చిన్న ముక్కలుగా విడగొడుతుంది. ఆహారం ఒకే దిశలో వెళ్తుంది: నోరు → ఆహారవాహిక → జీర్ణాశయం → చిన్న ప్రేగు → పెద్ద ప్రేగు.","sw.st":"జీర్ణాశయం దాన్ని చిలుకుతుంది: {t0} + {st} h = {ta}. <b>చిన్న ప్రేగు</b> ఆహారాన్ని రక్తంలోకి పీల్చుకుంటుంది: {ta} + {si} h = {tb}.","sw.li":"<b>పెద్ద ప్రేగు</b> {li} h పాటు నీటిని తిరిగి పీల్చుకుంటుంది: వ్యర్థం బయటకు వెళ్లే సమయం {te}. మొత్తం: దాదాపు 1 నిమిషం (నోరు) + {st} + {si} + {li} ≈ <b>{T} h</b>, అందులో {pli} % పెద్ద ప్రేగులో.","sw.try":"ప్రయత్నించండి: \"పెద్ద ప్రేగులో సమయం\" స్లైడర్‌ను తగ్గించి (పీచు, నీరు ఇదే చేస్తాయి), మొత్తం సమయం తగ్గడం చూడండి.",
  "g1t1":"ఆవులు, మేకలు, గేదెలు నెమరువేసే జంతువులు: గడ్డిని త్వరగా మింగి రూమెన్‌లోకి పంపుతాయి, అక్కడ సూక్ష్మజీవులు సెల్యులోజ్‌ను విచ్ఛిన్నం చేస్తాయి; తర్వాత దాన్ని నెమరుగా వెనక్కి తెచ్చి మళ్లీ నములుతాయి. మనుషులు సెల్యులోజ్‌ను జీర్ణం చేయలేరు, కానీ అది పీచుపదార్థంగా సహాయపడుతుంది.","g1t2":"అమీబా ఏకకణ జీవి: మిథ్యాపాదాలతో ఆహారాన్ని చుట్టి ఆహార రిక్తికలో బంధించి, అక్కడే జీర్ణం చేసి వ్యర్థాన్ని బయటకు నెడుతుంది. సీతాకోకచిలుక పొడవైన గొట్టంతో మకరందం పీలుస్తుంది, దోమ గుచ్చి పీలుస్తుంది, గద్ద వంపు ముక్కుతో మాంసం చీలుస్తుంది.","g1q":"ఈ జంతువు ఆహారాన్ని ఎలా తీసుకుని జీర్ణం చేస్తుంది? {x}","g1i.cow":"ఆవు","g1i.amo":"అమీబా","g1i.but":"సీతాకోకచిలుక","g1i.mos":"ఆడ దోమ","g1i.eag":"గద్ద","g1s1":"అది ఏం తింటుందో, దాని నోటి భాగాలు ఎలా ఉన్నాయో చూడండి","g1s2":"ఆహార సేకరణ పద్ధతిని ఆహారంతో జతచేయండి","g1a.cow":"గడ్డి మింగి నెమరువేస్తుంది; రూమెన్‌లోని సూక్ష్మజీవులు సెల్యులోజ్‌ను జీర్ణం చేస్తాయి","g1a.amo":"మిథ్యాపాదాలు ఆహారాన్ని ఆహార రిక్తికలో బంధిస్తాయి, అక్కడ జీర్ణమవుతుంది","g1a.but":"పొడవైన చుట్టుకున్న గొట్టంతో మకరందం పీలుస్తుంది","g1a.mos":"చర్మాన్ని గుచ్చి రక్తం పీలుస్తుంది","g1a.eag":"వంపు ముక్కుతో మాంసం చీల్చి ముక్కలు మింగుతుంది",
  "name":"మానవ జీర్ణ వ్యవస్థ",
  "fsub":"మొత్తం సమయం = t₁ నోరు, ఆహారవాహిక + t₂ జీర్ణాశయం + t₃ చిన్న ప్రేగు + t₄ పెద్ద ప్రేగు",
  "c.T":"T ≈ 1 నిమిషం + {st} + {si} + {li} = {T} h",
  "idea":"ఆహారం ఒకే దిశలో వెళ్తుంది: నోరు → ఆహారవాహిక → జీర్ణాశయం → చిన్న ప్రేగు → పెద్ద ప్రేగు. దారిలో అది విచ్ఛిన్నమవుతుంది, చిన్న ప్రేగులో శోషణ చెందుతుంది, పెద్ద ప్రేగులో నీరు తిరిగి పీల్చుకోబడుతుంది.",
  "p.st":"జీర్ణాశయంలో సమయం","p.si":"చిన్న ప్రేగులో సమయం","p.li":"పెద్ద ప్రేగులో సమయం","p.h0":"భోజన సమయం (రోజులో గంట)",
  "ex.breakfast":"🍽️ అల్పాహారం ప్రయాణం (ఇడ్లీ లేదా పాన్‌కేక్)","ex.enzymes":"🧪 పాఠశాల భోజనం: ప్రతి అవయవంలో రసాలు","ex.villi":"🔬 ఆంత్రచూషకాలలో శోషణ","ex.fibre":"🥦 పీచు పదార్థం, నీరు",
  "dn":"(రోజు {d})",
  "v.meal":"భోజనం చేసిన సమయం","v.a":"జీర్ణాశయం వదిలేది","v.b":"పెద్ద ప్రేగు చేరేది","v.e":"వ్యర్థం బయటకు వెళ్లేది","v.T":"మొత్తం సమయం","v.pli":"పెద్ద ప్రేగులో వాటా","v.psi":"చిన్న ప్రేగులో వాటా",
  "c.mo":"నోరు + ఆహారవాహిక ≈ 1 నిమిషం","c.st":"జీర్ణాశయం {h} h","c.si":"చిన్న ప్రేగు {h} h","c.li":"పెద్ద ప్రేగు {h} h","c.stn":"జీర్ణాశయం","c.sin":"చిన్న ప్రేగు","c.lin":"పెద్ద ప్రేగు",
  "c.eat":"{h} కు తిన్నది","c.e1":"నోరు: లాలాజలం → పిండిపదార్థం","c.e2":"జీర్ణాశయం: పెప్సిన్ + ఆమ్లం → ప్రోటీన్","c.e3":"చిన్న ప్రేగు: పైత్యరసం, రసాలు → కొవ్వులు, అన్నీ","c.lunch":"{h} కు భోజనం",
  "c.villi":"ఆంత్రచూషకాలు పీల్చుకుంటాయి","c.blood":"రక్తంలోకి","c.fibre":"పీచు ఆహారాన్ని కదిలిస్తుంది","c.water":"నీరు","c.total":"మొత్తం ప్రయాణం ≈ {T} h",
  "t1":"{h} కు తిన్న ఆహారం {a} కు జీర్ణాశయం వదిలి, {b} కు పెద్ద ప్రేగు చేరుతుంది; వ్యర్థం {e} కు బయటకు వెళ్తుంది — మొత్తం సుమారు {T} h.",
  "t2":"ఎక్కువ సేపు ఉండేది పెద్ద ప్రేగులో ({li} h, సమయంలో {p} %): అక్కడ నీరు శోషణ చెందుతుంది.",
  "t3.breakfast":"అడగండి: అల్పాహారం 8:00 కు అయితే మధ్యాహ్న భోజన సమయానికి అది ఎక్కడ ఉంటుంది? బోర్డుపై గడియారం చూడండి.",
  "t3.enzymes":"నోటిలో లాలాజలం పిండిపదార్థాన్ని జీర్ణం చేయడం మొదలుపెడుతుంది, జీర్ణాశయంలో పెప్సిన్, ఆమ్లం ప్రోటీన్లపై పనిచేస్తాయి, పైత్యరసం, క్లోమరసం, ఆంత్రరసం పని పూర్తిచేస్తాయి.",
  "t3.villi":"వేళ్ల లాంటి లక్షలాది ఆంత్రచూషకాలు చిన్న ప్రేగు ఉపరితలాన్ని బాగా పెంచుతాయి, కాబట్టి జీర్ణమైన ఆహారం త్వరగా రక్తంలోకి చేరుతుంది.",
  "t3.fibre":"పీచు పదార్థం జీర్ణం కాదు; అది నీటిని పట్టి ఉంచి పరిమాణం పెంచుతుంది, కాబట్టి ఆహారం వేగంగా కదిలి పెద్ద ప్రేగు సమయం తగ్గుతుంది.",
  "t4":"ఎక్కువ జీర్ణక్రియ, దాదాపు మొత్తం శోషణ చిన్న ప్రేగులోనే జరుగుతాయి (ఇక్కడ {si} h).",
  "q1":"బోర్డుపై: {h} కు చేసిన భోజనం జీర్ణాశయంలో {st} h, చిన్న ప్రేగులో {si} h, పెద్ద ప్రేగులో {li} h ఉంటుంది. మొత్తం సమయం, పెద్ద ప్రేగు చేరే సమయం కనుగొనండి.",
  "s1a":"మొత్తం ≈ 1 నిమిషం + {st} + {si} + {li} = {T} h",
  "s1b":"పెద్ద ప్రేగు చేరేది = {h} + {st} h + {si} h = {b}",
  "a1":"సుమారు {T} h; పెద్ద ప్రేగు {b} కు",
  "q2":"మధ్యాహ్న భోజనం {h} కు చేశారు. ఆహారం జీర్ణాశయంలో {a} h, చిన్న ప్రేగులో {b} h ఉంటుంది. అది పెద్ద ప్రేగును ఎన్నింటికి చేరుతుంది?",
  "s2a":"పెద్ద ప్రేగుకు ముందు సమయం = {a} + {b} = {s} h",
  "q3":"ఆహారం జీర్ణాశయంలో {a} h, చిన్న ప్రేగులో {b} h, పెద్ద ప్రేగులో {c} h గడుపుతుంది. సమయంలో ఎంత శాతం పెద్ద ప్రేగులో గడుస్తుంది?",
  "s3a":"మొత్తం = {a} + {b} + {c} = {T} h",
  "q4":"ఎక్కువ పీచు తింటే పెద్ద ప్రేగు సమయం {A} h నుండి {B} h కు తగ్గుతుంది. ఎన్ని గంటలు వేగంగా, ఎంత శాతం తక్కువ?",
  "s4a":"{A} − {B} = {d} h వేగంగా",
  "a4":"{d} h వేగంగా ({p} % తక్కువ)"
 },
 ta:{
  "sw.m.breakfast":"நீங்கள் காலை உணவை (இட்லி அல்லது பான்கேக்) உண்ணும் நேரம் <b>{t0}</b>. சில மணி நேரம் கழித்து உணவு எங்கே இருக்கும்? (h = மணி)","sw.m.enzymes":"நீங்கள் பள்ளி மதிய உணவை உண்ணும் நேரம் <b>{t0}</b>. சில மணி நேரம் கழித்து உணவு எங்கே இருக்கும்? (h = மணி)","sw.m.villi":"நீங்கள் இரவு உணவை உண்ணும் நேரம் <b>{t0}</b>. சில மணி நேரம் கழித்து உணவு எங்கே இருக்கும்? (h = மணி)","sw.m.fibre":"நீங்கள் நார்ச்சத்து நிறைந்த உணவை (காய்கறிகள், பழங்கள், முழு தானியங்கள்) உண்ணும் நேரம் <b>{t0}</b>. சில மணி நேரம் கழித்து உணவு எங்கே இருக்கும்? (h = மணி)","sw.m.any":"நீங்கள் உணவு உண்ணும் நேரம் <b>{t0}</b>. சில மணி நேரம் கழித்து உணவு எங்கே இருக்கும்? (h = மணி)","sw.idea":"<b>செரிமானம்</b> உணவை உடல் பயன்படுத்தக்கூடிய சிறு துகள்களாக உடைக்கிறது. உணவு ஒரே திசையில் செல்கிறது: வாய் → உணவுக்குழல் → இரைப்பை → சிறுகுடல் → பெருங்குடல்.","sw.st":"இரைப்பை அதைக் கடைகிறது: {t0} + {st} h = {ta}. <b>சிறுகுடல்</b> உணவை இரத்தத்துக்குள் உறிஞ்சுகிறது: {ta} + {si} h = {tb}.","sw.li":"<b>பெருங்குடல்</b> {li} h நேரம் நீரைத் திரும்ப உறிஞ்சுகிறது: கழிவு வெளியேறும் நேரம் {te}. மொத்தம்: சுமார் 1 நிமிடம் (வாய்) + {st} + {si} + {li} ≈ <b>{T} h</b>; அதில் {pli} % பெருங்குடலில்.","sw.try":"முயன்று பாருங்கள்: \"பெருங்குடலில் நேரம்\" நகர்த்தியைக் குறைத்து (நார்ச்சத்தும் நீரும் இதைச் செய்கின்றன), மொத்த நேரம் குறைவதைப் பாருங்கள்.",
  "g1t1":"பசு, ஆடு, எருமை அசைபோடும் விலங்குகள்: புல்லை விரைவாக விழுங்கி அசைப்பைக்கு அனுப்புகின்றன, அங்கு நுண்ணுயிரிகள் செல்லுலோஸைச் சிதைக்கின்றன; பின் அதை அசையாக மீண்டும் கொண்டுவந்து மென்று உண்கின்றன. மனிதர்கள் செல்லுலோஸைச் செரிக்க முடியாது, ஆனால் அது நார்ச்சத்தாக உதவுகிறது.","g1t2":"அமீபா ஒரு செல் உயிரி: போலிக்கால்களால் உணவைச் சூழ்ந்து உணவுக் குமிழில் அடைத்து, அங்கேயே செரித்து கழிவை வெளியே தள்ளுகிறது. வண்ணத்துப்பூச்சி நீண்ட குழாயால் தேனை உறிஞ்சுகிறது, கொசு குத்தி உறிஞ்சுகிறது, கழுகு வளைந்த அலகால் இறைச்சியைக் கிழிக்கிறது.","g1q":"இந்த விலங்கு உணவை எப்படி எடுத்துச் செரிக்கிறது? {x}","g1i.cow":"பசு","g1i.amo":"அமீபா","g1i.but":"வண்ணத்துப்பூச்சி","g1i.mos":"பெண் கொசு","g1i.eag":"கழுகு","g1s1":"அது என்ன உண்கிறது, அதன் வாய்ப்பகுதிகள் எப்படி என்று பாருங்கள்","g1s2":"உண்ணும் முறையை உணவுடன் பொருத்துங்கள்","g1a.cow":"புல்லை விழுங்கி அசைபோடுகிறது; அசைப்பையின் நுண்ணுயிரிகள் செல்லுலோஸைச் செரிக்கின்றன","g1a.amo":"போலிக்கால்கள் உணவை உணவுக் குமிழில் பிடிக்கின்றன, அங்கே செரிக்கிறது","g1a.but":"நீண்ட சுருண்ட குழாயால் தேனை உறிஞ்சுகிறது","g1a.mos":"தோலைக் குத்தி இரத்தத்தை உறிஞ்சுகிறது","g1a.eag":"வளைந்த அலகால் இறைச்சியைக் கிழித்துத் துண்டுகளாக விழுங்குகிறது",
  "name":"மனித செரிமான மண்டலம்",
  "fsub":"மொத்த நேரம் = t₁ வாய், உணவுக்குழல் + t₂ இரைப்பை + t₃ சிறுகுடல் + t₄ பெருங்குடல்",
  "c.T":"T ≈ 1 நிமிடம் + {st} + {si} + {li} = {T} h",
  "idea":"உணவு ஒரே திசையில் செல்கிறது: வாய் → உணவுக்குழல் → இரைப்பை → சிறுகுடல் → பெருங்குடல். வழியில் அது சிதைக்கப்படுகிறது, சிறுகுடலில் உறிஞ்சப்படுகிறது, பெருங்குடலில் நீர் மீண்டும் உறிஞ்சப்படுகிறது.",
  "p.st":"இரைப்பையில் நேரம்","p.si":"சிறுகுடலில் நேரம்","p.li":"பெருங்குடலில் நேரம்","p.h0":"உணவு நேரம் (நாளின் மணி)",
  "ex.breakfast":"🍽️ காலை உணவின் பயணம் (இட்லி அல்லது பான்கேக்)","ex.enzymes":"🧪 பள்ளி மதிய உணவு: உறுப்புகளின் சாறுகள்","ex.villi":"🔬 குடலுறிஞ்சிகளில் உறிஞ்சுதல்","ex.fibre":"🥦 நார்ச்சத்து மற்றும் நீர்",
  "dn":"(நாள் {d})",
  "v.meal":"உணவு உண்ட நேரம்","v.a":"இரைப்பையை விட்டு வெளியேறும் நேரம்","v.b":"பெருங்குடலை அடையும் நேரம்","v.e":"கழிவு வெளியேறும் நேரம்","v.T":"மொத்த நேரம்","v.pli":"பெருங்குடலில் பங்கு","v.psi":"சிறுகுடலில் பங்கு",
  "c.mo":"வாய் + உணவுக்குழல் ≈ 1 நிமிடம்","c.st":"இரைப்பை {h} h","c.si":"சிறுகுடல் {h} h","c.li":"பெருங்குடல் {h} h","c.stn":"இரைப்பை","c.sin":"சிறுகுடல்","c.lin":"பெருங்குடல்",
  "c.eat":"{h} க்கு உண்டது","c.e1":"வாய்: உமிழ்நீர் → ஸ்டார்ச்","c.e2":"இரைப்பை: பெப்சின் + அமிலம் → புரதம்","c.e3":"சிறுகுடல்: பித்தநீர், சாறுகள் → கொழுப்பு, அனைத்தும்","c.lunch":"{h} க்கு மதிய உணவு",
  "c.villi":"குடலுறிஞ்சிகள் உறிஞ்சுகின்றன","c.blood":"இரத்தத்துக்குள்","c.fibre":"நார்ச்சத்து உணவை நகர்த்தும்","c.water":"நீர்","c.total":"முழுப் பயணம் ≈ {T} h",
  "t1":"{h} க்கு உண்ட உணவு {a} க்கு இரைப்பையை விட்டு, {b} க்கு பெருங்குடலை அடைகிறது; கழிவு {e} க்கு வெளியேறுகிறது — மொத்தம் சுமார் {T} h.",
  "t2":"அதிக நேரம் தங்குவது பெருங்குடலில் ({li} h, நேரத்தில் {p} %): அங்கே நீர் உறிஞ்சப்படுகிறது.",
  "t3.breakfast":"கேளுங்கள்: காலை உணவு 8:00 க்கு என்றால் மதிய உணவு நேரத்தில் அது எங்கே இருக்கும்? பலகையின் கடிகாரத்தைப் பாருங்கள்.",
  "t3.enzymes":"வாயில் உமிழ்நீர் ஸ்டார்ச்சைச் செரிக்கத் தொடங்குகிறது, இரைப்பையில் பெப்சினும் அமிலமும் புரதங்கள் மீது செயல்படுகின்றன, பித்தநீர், கணையநீர், குடல்நீர் வேலையை முடிக்கின்றன.",
  "t3.villi":"விரல் போன்ற லட்சக்கணக்கான குடலுறிஞ்சிகள் சிறுகுடலின் பரப்பை மிகப் பெரிதாக்குகின்றன; எனவே செரித்த உணவு விரைவாக இரத்தத்தில் சேர்கிறது.",
  "t3.fibre":"நார்ச்சத்து செரிக்கப்படுவதில்லை; அது நீரைத் தக்கவைத்துப் பருமனைக் கூட்டுகிறது; எனவே உணவு வேகமாக நகர்ந்து பெருங்குடல் நேரம் குறைகிறது.",
  "t4":"பெரும்பாலான செரிமானமும் ஏறக்குறைய முழு உறிஞ்சுதலும் சிறுகுடலில் நடக்கின்றன (இங்கே {si} h).",
  "q1":"பலகையில்: {h} க்கு உண்ட உணவு இரைப்பையில் {st} h, சிறுகுடலில் {si} h, பெருங்குடலில் {li} h இருக்கிறது. மொத்த நேரத்தையும் பெருங்குடலை அடையும் நேரத்தையும் காண்க.",
  "s1a":"மொத்தம் ≈ 1 நிமிடம் + {st} + {si} + {li} = {T} h",
  "s1b":"பெருங்குடலை அடைவது = {h} + {st} h + {si} h = {b}",
  "a1":"சுமார் {T} h; பெருங்குடல் {b} க்கு",
  "q2":"மதிய உணவு {h} க்கு உண்ணப்பட்டது. உணவு இரைப்பையில் {a} h, சிறுகுடலில் {b} h இருக்கிறது. அது எத்தனை மணிக்குப் பெருங்குடலை அடையும்?",
  "s2a":"பெருங்குடலுக்கு முன் நேரம் = {a} + {b} = {s} h",
  "q3":"உணவு இரைப்பையில் {a} h, சிறுகுடலில் {b} h, பெருங்குடலில் {c} h இருக்கிறது. நேரத்தில் எத்தனை சதவீதம் பெருங்குடலில் கழிகிறது?",
  "s3a":"மொத்தம் = {a} + {b} + {c} = {T} h",
  "q4":"அதிக நார்ச்சத்து உண்டால் பெருங்குடல் நேரம் {A} h இலிருந்து {B} h ஆகக் குறைகிறது. எத்தனை மணி நேரம் வேகமாக, எத்தனை சதவீதம் குறைவு?",
  "s4a":"{A} − {B} = {d} h வேகமாக",
  "a4":"{d} h வேகமாக ({p} % குறைவு)"
 },
 kn:{
  "sw.m.breakfast":"ನೀವು ಉಪಾಹಾರ (ಇಡ್ಲಿ ಅಥವಾ ಪ್ಯಾನ್‌ಕೇಕ್) ತಿನ್ನುವ ಸಮಯ <b>{t0}</b>. ಕೆಲವು ಗಂಟೆಗಳ ನಂತರ ಆಹಾರ ಎಲ್ಲಿರುತ್ತದೆ? (h = ಗಂಟೆ)","sw.m.enzymes":"ನೀವು ಶಾಲೆಯ ಮಧ್ಯಾಹ್ನದ ಊಟ ಮಾಡುವ ಸಮಯ <b>{t0}</b>. ಕೆಲವು ಗಂಟೆಗಳ ನಂತರ ಆಹಾರ ಎಲ್ಲಿರುತ್ತದೆ? (h = ಗಂಟೆ)","sw.m.villi":"ನೀವು ರಾತ್ರಿಯ ಊಟ ಮಾಡುವ ಸಮಯ <b>{t0}</b>. ಕೆಲವು ಗಂಟೆಗಳ ನಂತರ ಆಹಾರ ಎಲ್ಲಿರುತ್ತದೆ? (h = ಗಂಟೆ)","sw.m.fibre":"ನೀವು ನಾರು ತುಂಬಿದ ಊಟ (ತರಕಾರಿ, ಹಣ್ಣು, ಇಡೀ ಧಾನ್ಯ) ಮಾಡುವ ಸಮಯ <b>{t0}</b>. ಕೆಲವು ಗಂಟೆಗಳ ನಂತರ ಆಹಾರ ಎಲ್ಲಿರುತ್ತದೆ? (h = ಗಂಟೆ)","sw.m.any":"ನೀವು ಊಟ ಮಾಡುವ ಸಮಯ <b>{t0}</b>. ಕೆಲವು ಗಂಟೆಗಳ ನಂತರ ಆಹಾರ ಎಲ್ಲಿರುತ್ತದೆ? (h = ಗಂಟೆ)","sw.idea":"<b>ಜೀರ್ಣಕ್ರಿಯೆ</b> ಆಹಾರವನ್ನು ದೇಹ ಬಳಸಬಲ್ಲ ಪುಟ್ಟ ತುಣುಕುಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ. ಆಹಾರ ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಸಾಗುತ್ತದೆ: ಬಾಯಿ → ಅನ್ನನಾಳ → ಜಠರ → ಸಣ್ಣ ಕರುಳು → ದೊಡ್ಡ ಕರುಳು.","sw.st":"ಜಠರ ಅದನ್ನು ಕಡೆಯುತ್ತದೆ: {t0} + {st} h = {ta}. <b>ಸಣ್ಣ ಕರುಳು</b> ಆಹಾರವನ್ನು ರಕ್ತಕ್ಕೆ ಹೀರುತ್ತದೆ: {ta} + {si} h = {tb}.","sw.li":"<b>ದೊಡ್ಡ ಕರುಳು</b> {li} h ಕಾಲ ನೀರನ್ನು ಮರಳಿ ಹೀರುತ್ತದೆ: ತ್ಯಾಜ್ಯ ಹೊರಹೋಗುವ ಸಮಯ {te}. ಒಟ್ಟು: ಸುಮಾರು 1 ನಿಮಿಷ (ಬಾಯಿ) + {st} + {si} + {li} ≈ <b>{T} h</b>; ಅದರಲ್ಲಿ {pli} % ದೊಡ್ಡ ಕರುಳಿನಲ್ಲಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ದೊಡ್ಡ ಕರುಳಿನಲ್ಲಿ ಸಮಯ\" ಸ್ಲೈಡರ್ ಕಡಿಮೆ ಮಾಡಿ (ನಾರು ಮತ್ತು ನೀರು ಇದನ್ನೇ ಮಾಡುತ್ತವೆ), ಒಟ್ಟು ಸಮಯ ಇಳಿಯುವುದನ್ನು ನೋಡಿ.",
  "g1t1":"ಹಸು, ಆಡು, ಎಮ್ಮೆ ಮೆಲುಕು ಹಾಕುವ ಪ್ರಾಣಿಗಳು: ಹುಲ್ಲನ್ನು ಬೇಗ ನುಂಗಿ ರೂಮೆನ್‌ಗೆ ಕಳುಹಿಸುತ್ತವೆ, ಅಲ್ಲಿ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ಸೆಲ್ಯುಲೋಸ್ ಒಡೆಯುತ್ತವೆ; ನಂತರ ಅದನ್ನು ಮೆಲುಕಾಗಿ ಮರಳಿ ತಂದು ಮತ್ತೆ ಅಗಿಯುತ್ತವೆ. ಮನುಷ್ಯರು ಸೆಲ್ಯುಲೋಸ್ ಜೀರ್ಣಿಸಲಾರರು, ಆದರೆ ಅದು ನಾರಿನಂಶವಾಗಿ ಸಹಾಯಕ.","g1t2":"ಅಮೀಬಾ ಏಕಕೋಶ ಜೀವಿ: ಮಿಥ್ಯಾಪಾದಗಳಿಂದ ಆಹಾರವನ್ನು ಸುತ್ತುವರಿದು ಆಹಾರ ರಿಕ್ತಿಕೆಯಲ್ಲಿ ಬಂಧಿಸಿ, ಅಲ್ಲೇ ಜೀರ್ಣಿಸಿ ತ್ಯಾಜ್ಯ ಹೊರಹಾಕುತ್ತದೆ. ಚಿಟ್ಟೆ ಉದ್ದ ನಳಿಕೆಯಿಂದ ಮಕರಂದ ಹೀರುತ್ತದೆ, ಸೊಳ್ಳೆ ಚುಚ್ಚಿ ಹೀರುತ್ತದೆ, ಹದ್ದು ಬಾಗಿದ ಕೊಕ್ಕಿನಿಂದ ಮಾಂಸ ಸೀಳುತ್ತದೆ.","g1q":"ಈ ಪ್ರಾಣಿ ಆಹಾರವನ್ನು ಹೇಗೆ ಸೇವಿಸಿ ಜೀರ್ಣಿಸುತ್ತದೆ? {x}","g1i.cow":"ಹಸು","g1i.amo":"ಅಮೀಬಾ","g1i.but":"ಚಿಟ್ಟೆ","g1i.mos":"ಹೆಣ್ಣು ಸೊಳ್ಳೆ","g1i.eag":"ಹದ್ದು","g1s1":"ಅದು ಏನು ತಿನ್ನುತ್ತದೆ, ಅದರ ಬಾಯಿಯ ಭಾಗಗಳು ಹೇಗಿವೆ ನೋಡಿ","g1s2":"ಆಹಾರ ಸೇವನೆಯ ವಿಧಾನವನ್ನು ಆಹಾರದೊಂದಿಗೆ ಹೊಂದಿಸಿ","g1a.cow":"ಹುಲ್ಲು ನುಂಗಿ ಮೆಲುಕು ಹಾಕುತ್ತದೆ; ರೂಮೆನ್‌ನ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ಸೆಲ್ಯುಲೋಸ್ ಜೀರ್ಣಿಸುತ್ತವೆ","g1a.amo":"ಮಿಥ್ಯಾಪಾದಗಳು ಆಹಾರವನ್ನು ರಿಕ್ತಿಕೆಯಲ್ಲಿ ಹಿಡಿಯುತ್ತವೆ, ಅಲ್ಲಿ ಜೀರ್ಣವಾಗುತ್ತದೆ","g1a.but":"ಉದ್ದ ಸುರುಳಿ ನಳಿಕೆಯಿಂದ ಮಕರಂದ ಹೀರುತ್ತದೆ","g1a.mos":"ಚರ್ಮ ಚುಚ್ಚಿ ರಕ್ತ ಹೀರುತ್ತದೆ","g1a.eag":"ಬಾಗಿದ ಕೊಕ್ಕಿನಿಂದ ಮಾಂಸ ಸೀಳಿ ತುಂಡು ನುಂಗುತ್ತದೆ",
  "name":"ಮಾನವನ ಜೀರ್ಣಾಂಗ ವ್ಯವಸ್ಥೆ",
  "fsub":"ಒಟ್ಟು ಸಮಯ = t₁ ಬಾಯಿ, ಅನ್ನನಾಳ + t₂ ಜಠರ + t₃ ಸಣ್ಣ ಕರುಳು + t₄ ದೊಡ್ಡ ಕರುಳು",
  "c.T":"T ≈ 1 ನಿಮಿಷ + {st} + {si} + {li} = {T} h",
  "idea":"ಆಹಾರ ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಸಾಗುತ್ತದೆ: ಬಾಯಿ → ಅನ್ನನಾಳ → ಜಠರ → ಸಣ್ಣ ಕರುಳು → ದೊಡ್ಡ ಕರುಳು. ದಾರಿಯಲ್ಲಿ ಅದು ವಿಭಜನೆಯಾಗುತ್ತದೆ, ಸಣ್ಣ ಕರುಳಿನಲ್ಲಿ ಹೀರಲ್ಪಡುತ್ತದೆ, ದೊಡ್ಡ ಕರುಳಿನಲ್ಲಿ ನೀರು ಮತ್ತೆ ಹೀರಲ್ಪಡುತ್ತದೆ.",
  "p.st":"ಜಠರದಲ್ಲಿ ಸಮಯ","p.si":"ಸಣ್ಣ ಕರುಳಿನಲ್ಲಿ ಸಮಯ","p.li":"ದೊಡ್ಡ ಕರುಳಿನಲ್ಲಿ ಸಮಯ","p.h0":"ಊಟದ ಸಮಯ (ದಿನದ ಗಂಟೆ)",
  "ex.breakfast":"🍽️ ಉಪಾಹಾರದ ಪಯಣ (ಇಡ್ಲಿ ಅಥವಾ ಪ್ಯಾನ್‌ಕೇಕ್)","ex.enzymes":"🧪 ಶಾಲೆಯ ಊಟ: ಪ್ರತಿ ಅಂಗದ ರಸಗಳು","ex.villi":"🔬 ರಸಾಂಕುರಗಳಲ್ಲಿ ಹೀರುವಿಕೆ","ex.fibre":"🥦 ನಾರು ಮತ್ತು ನೀರು",
  "dn":"(ದಿನ {d})",
  "v.meal":"ಊಟ ಮಾಡಿದ ಸಮಯ","v.a":"ಜಠರ ಬಿಡುವ ಸಮಯ","v.b":"ದೊಡ್ಡ ಕರುಳು ತಲುಪುವ ಸಮಯ","v.e":"ತ್ಯಾಜ್ಯ ಹೊರಹೋಗುವ ಸಮಯ","v.T":"ಒಟ್ಟು ಸಮಯ","v.pli":"ದೊಡ್ಡ ಕರುಳಿನ ಪಾಲು","v.psi":"ಸಣ್ಣ ಕರುಳಿನ ಪಾಲು",
  "c.mo":"ಬಾಯಿ + ಅನ್ನನಾಳ ≈ 1 ನಿಮಿಷ","c.st":"ಜಠರ {h} h","c.si":"ಸಣ್ಣ ಕರುಳು {h} h","c.li":"ದೊಡ್ಡ ಕರುಳು {h} h","c.stn":"ಜಠರ","c.sin":"ಸಣ್ಣ ಕರುಳು","c.lin":"ದೊಡ್ಡ ಕರುಳು",
  "c.eat":"{h} ಕ್ಕೆ ತಿಂದದ್ದು","c.e1":"ಬಾಯಿ: ಲಾಲಾರಸ → ಪಿಷ್ಟ","c.e2":"ಜಠರ: ಪೆಪ್ಸಿನ್ + ಆಮ್ಲ → ಪ್ರೋಟೀನ್","c.e3":"ಸಣ್ಣ ಕರುಳು: ಪಿತ್ತರಸ, ರಸಗಳು → ಕೊಬ್ಬು, ಎಲ್ಲವೂ","c.lunch":"{h} ಕ್ಕೆ ಊಟ",
  "c.villi":"ರಸಾಂಕುರಗಳು ಹೀರುತ್ತವೆ","c.blood":"ರಕ್ತಕ್ಕೆ","c.fibre":"ನಾರು ಆಹಾರವನ್ನು ಮುಂದೆ ಸಾಗಿಸುತ್ತದೆ","c.water":"ನೀರು","c.total":"ಇಡೀ ಪಯಣ ≈ {T} h",
  "t1":"{h} ಕ್ಕೆ ತಿಂದ ಆಹಾರ {a} ಕ್ಕೆ ಜಠರ ಬಿಟ್ಟು, {b} ಕ್ಕೆ ದೊಡ್ಡ ಕರುಳು ತಲುಪುತ್ತದೆ; ತ್ಯಾಜ್ಯ {e} ಕ್ಕೆ ಹೊರಹೋಗುತ್ತದೆ — ಒಟ್ಟು ಸುಮಾರು {T} h.",
  "t2":"ಹೆಚ್ಚು ಕಾಲ ಉಳಿಯುವುದು ದೊಡ್ಡ ಕರುಳಿನಲ್ಲಿ ({li} h, ಸಮಯದ {p} %): ಅಲ್ಲಿ ನೀರು ಹೀರಲ್ಪಡುತ್ತದೆ.",
  "t3.breakfast":"ಕೇಳಿ: ಉಪಾಹಾರ 8:00 ಕ್ಕೆ ಆದರೆ ಮಧ್ಯಾಹ್ನದ ಊಟದ ಸಮಯಕ್ಕೆ ಅದು ಎಲ್ಲಿರುತ್ತದೆ? ಫಲಕದ ಗಡಿಯಾರ ನೋಡಿ.",
  "t3.enzymes":"ಬಾಯಿಯಲ್ಲಿ ಲಾಲಾರಸ ಪಿಷ್ಟವನ್ನು ಜೀರ್ಣಿಸಲು ಶುರುಮಾಡುತ್ತದೆ, ಜಠರದಲ್ಲಿ ಪೆಪ್ಸಿನ್ ಮತ್ತು ಆಮ್ಲ ಪ್ರೋಟೀನ್ ಮೇಲೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ, ಪಿತ್ತರಸ, ಮೇದೋಜೀರಕ ರಸ ಮತ್ತು ಕರುಳಿನ ರಸ ಕೆಲಸ ಮುಗಿಸುತ್ತವೆ.",
  "t3.villi":"ಬೆರಳಿನಂತಹ ಲಕ್ಷಾಂತರ ರಸಾಂಕುರಗಳು ಸಣ್ಣ ಕರುಳಿನ ಮೇಲ್ಮೈಯನ್ನು ಬಹಳ ಹೆಚ್ಚಿಸುತ್ತವೆ; ಆದ್ದರಿಂದ ಜೀರ್ಣವಾದ ಆಹಾರ ಬೇಗ ರಕ್ತ ಸೇರುತ್ತದೆ.",
  "t3.fibre":"ನಾರು ಜೀರ್ಣವಾಗುವುದಿಲ್ಲ; ಅದು ನೀರನ್ನು ಹಿಡಿದಿಟ್ಟು ಗಾತ್ರ ಹೆಚ್ಚಿಸುತ್ತದೆ; ಆದ್ದರಿಂದ ಆಹಾರ ವೇಗವಾಗಿ ಸಾಗಿ ದೊಡ್ಡ ಕರುಳಿನ ಸಮಯ ಕಡಿಮೆಯಾಗುತ್ತದೆ.",
  "t4":"ಹೆಚ್ಚಿನ ಜೀರ್ಣಕ್ರಿಯೆ ಮತ್ತು ಬಹುತೇಕ ಎಲ್ಲಾ ಹೀರುವಿಕೆ ಸಣ್ಣ ಕರುಳಿನಲ್ಲೇ ನಡೆಯುತ್ತದೆ (ಇಲ್ಲಿ {si} h).",
  "q1":"ಫಲಕದಲ್ಲಿ: {h} ಕ್ಕೆ ಮಾಡಿದ ಊಟ ಜಠರದಲ್ಲಿ {st} h, ಸಣ್ಣ ಕರುಳಿನಲ್ಲಿ {si} h, ದೊಡ್ಡ ಕರುಳಿನಲ್ಲಿ {li} h ಇರುತ್ತದೆ. ಒಟ್ಟು ಸಮಯ ಮತ್ತು ದೊಡ್ಡ ಕರುಳು ತಲುಪುವ ಸಮಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1a":"ಒಟ್ಟು ≈ 1 ನಿಮಿಷ + {st} + {si} + {li} = {T} h",
  "s1b":"ದೊಡ್ಡ ಕರುಳು ತಲುಪುವುದು = {h} + {st} h + {si} h = {b}",
  "a1":"ಸುಮಾರು {T} h; ದೊಡ್ಡ ಕರುಳು {b} ಕ್ಕೆ",
  "q2":"ಮಧ್ಯಾಹ್ನದ ಊಟ {h} ಕ್ಕೆ ಮಾಡಲಾಯಿತು. ಆಹಾರ ಜಠರದಲ್ಲಿ {a} h, ಸಣ್ಣ ಕರುಳಿನಲ್ಲಿ {b} h ಇರುತ್ತದೆ. ಅದು ಎಷ್ಟು ಗಂಟೆಗೆ ದೊಡ್ಡ ಕರುಳು ತಲುಪುತ್ತದೆ?",
  "s2a":"ದೊಡ್ಡ ಕರುಳಿಗೆ ಮೊದಲಿನ ಸಮಯ = {a} + {b} = {s} h",
  "q3":"ಆಹಾರ ಜಠರದಲ್ಲಿ {a} h, ಸಣ್ಣ ಕರುಳಿನಲ್ಲಿ {b} h, ದೊಡ್ಡ ಕರುಳಿನಲ್ಲಿ {c} h ಕಳೆಯುತ್ತದೆ. ಸಮಯದ ಎಷ್ಟು ಶೇಕಡ ದೊಡ್ಡ ಕರುಳಿನಲ್ಲಿ ಕಳೆಯುತ್ತದೆ?",
  "s3a":"ಒಟ್ಟು = {a} + {b} + {c} = {T} h",
  "q4":"ಹೆಚ್ಚು ನಾರು ತಿಂದರೆ ದೊಡ್ಡ ಕರುಳಿನ ಸಮಯ {A} h ನಿಂದ {B} h ಗೆ ಇಳಿಯುತ್ತದೆ. ಎಷ್ಟು ಗಂಟೆ ವೇಗವಾಗಿ, ಎಷ್ಟು ಶೇಕಡ ಕಡಿಮೆ?",
  "s4a":"{A} − {B} = {d} h ವೇಗವಾಗಿ",
  "a4":"{d} h ವೇಗವಾಗಿ ({p} % ಕಡಿಮೆ)"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["digestion","digestive","alimentary canal","stomach","small intestine","large intestine","oesophagus","esophagus","peristalsis","food pipe"],
    ex:{breakfast:["breakfast","idli","pancake","morning meal"],enzymes:["pepsin","bile","pancreatic","digestive juice","school lunch","juices"],villi:["villi","villus","absorption","absorbed","dinner"],fibre:["fibre","fiber","roughage","salad","constipation"]},
    hour:["hour","hrs"],st:["stomach"],si:["small intestine"],li:["large intestine","colon"]},
  es:{law:["digestión","digestivo","tubo digestivo","estómago","intestino delgado","intestino grueso","esófago","peristalsis"],
    ex:{breakfast:["desayuno","panqueque","idli"],enzymes:["pepsina","bilis","jugo pancreático","jugos","almuerzo escolar"],villi:["vellosidad","absorción","cena"],fibre:["fibra","ensalada","estreñimiento"]},
    hour:["hora"],st:["estómago","estomago"],si:["intestino delgado"],li:["intestino grueso","colon"]},
  hi:{law:["पाचन","आहार नाल","आमाशय","क्षुद्रांत्र","छोटी आँत","छोटी आंत","बृहदांत्र","बड़ी आँत","बड़ी आंत","ग्रसिका"],
    ex:{breakfast:["नाश्ता","नाश्ते","इडली","पैनकेक"],enzymes:["पेप्सिन","पित्त","अग्न्याशय","पाचक रस","स्कूल का भोजन"],villi:["दीर्घरोम","अवशोषण","रात का भोजन"],fibre:["रेशा","रेशे","सलाद","कब्ज"]},
    hour:["घंटे","घंटा"],st:["आमाशय"],si:["क्षुद्रांत्र","छोटी आँत","छोटी आंत"],li:["बृहदांत्र","बड़ी आँत","बड़ी आंत"]},
  te:{law:["జీర్ణక్రియ","జీర్ణ వ్యవస్థ","ఆహారనాళం","జీర్ణాశయ","చిన్న ప్రేగు","పెద్ద ప్రేగు","ఆహారవాహిక"],
    ex:{breakfast:["అల్పాహార","ఇడ్లీ","టిఫిన్"],enzymes:["పెప్సిన్","పైత్యరస","క్లోమరస","జీర్ణరస","పాఠశాల భోజన"],villi:["ఆంత్రచూషకా","శోషణ","రాత్రి భోజన"],fibre:["పీచు","సలాడ్","మలబద్ధక"]},
    hour:["గంట"],st:["జీర్ణాశయ"],si:["చిన్న ప్రేగు"],li:["పెద్ద ప్రేగు"]},
  ta:{law:["செரிமான","உணவுப்பாதை","உணவுக்குழல்","இரைப்பை","சிறுகுடல்","பெருங்குடல்"],
    ex:{breakfast:["காலை உணவு","இட்லி","பான்கேக்"],enzymes:["பெப்சின்","பித்தநீர்","கணையநீர்","செரிமான நீர்","பள்ளி மதிய உணவு"],villi:["குடலுறிஞ்சி","உறிஞ்சுதல்","இரவு உணவு"],fibre:["நார்ச்சத்து","சாலட்","மலச்சிக்கல்"]},
    hour:["மணி"],st:["இரைப்பை"],si:["சிறுகுடல்"],li:["பெருங்குடல்"]},
  kn:{law:["ಜೀರ್ಣಕ್ರಿಯೆ","ಜೀರ್ಣಾಂಗ","ಆಹಾರನಾಳ","ಜಠರ","ಸಣ್ಣ ಕರುಳು","ದೊಡ್ಡ ಕರುಳು","ಅನ್ನನಾಳ"],
    ex:{breakfast:["ಉಪಾಹಾರ","ಇಡ್ಲಿ","ತಿಂಡಿ"],enzymes:["ಪೆಪ್ಸಿನ್","ಪಿತ್ತರಸ","ಮೇದೋಜೀರಕ","ಜೀರ್ಣರಸ","ಶಾಲೆಯ ಮಧ್ಯಾಹ್ನದ ಊಟ","ಶಾಲೆಯ ಊಟ"],villi:["ರಸಾಂಕುರ","ಹೀರುವಿಕೆ","ರಾತ್ರಿಯ ಊಟ"],fibre:["ನಾರು","ಸಲಾಡ್","ಮಲಬದ್ಧತೆ"]},
    hour:["ಗಂಟೆ"],st:["ಜಠರ"],si:["ಸಣ್ಣ ಕರುಳ"],li:["ದೊಡ್ಡ ಕರುಳ"]}
}
});
})(window.TB);
