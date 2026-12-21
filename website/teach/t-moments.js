// Moments & Levers — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='moments', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const G=9.8, ease=u=>u*u*(3-2*u);
const rot=(ox,oy,a,x,y)=>[ox+x*Math.cos(a)-y*Math.sin(a),oy+x*Math.sin(a)+y*Math.cos(a)];   // a point of a turned part, in scene coordinates
const CM=/(\d+(?:\.\d+)?)\s*(cm|centímetros?|सेमी|सेंटीमीटर|సెం\.?\s*మీ|సెంటీమీటర|செ\.?\s*மீ|சென்டிமீட்டர|ಸೆಂ\.?\s*ಮೀ|ಸೆಂಟಿಮೀಟರ)/gi;
const NM=/(\d+(?:\.\d+)?)\s*(n\s*[·.\-]?\s*m|newton[ -]?met(re|er)s?)(?![a-z/])/i;
TB.topic({
id:ID, subj:'phy', ord:4.5, short:"M = F × d · F₁d₁ = F₂d₂",
hint:["force","length"],
route:[{re:'\\d\\s*(n\\s*[·.]\\s*m|nm)(?![a-z/])|n·m', s:6},{kw:'mb', s:5}],
formula:'F₁ × d₁ = F₂ × d₂',
params:{ F1:{l:'p.F1',u:'N',min:1,max:2000,step:1,kind:'force'}, d1:{l:'p.d1',u:'m',min:0.01,max:5,step:0.01,kind:'length'},
         F2:{l:'p.F2',u:'N',min:1,max:5000,step:1}, d2:{l:'p.d2',u:'m',min:0.005,max:5,step:0.005} },
examples:[
  {id:'seesaw',set:{F1:300,d1:2,F2:500,d2:1.2}},
  {id:'spanner',set:{F1:60,d1:0.25,F2:1200,d2:0.01}},
  {id:'barrow',set:{F1:200,d1:1.2,F2:600,d2:0.4}},
  {id:'door',set:{F1:20,d1:0.8,F2:50,d2:0.25}}
],
calc(p){ const M1=p.F1*p.d1, M2=p.F2*p.d2, net=M1-M2, st=Math.abs(net)<=0.005*Math.max(M1,M2)?0:Math.sign(net); return {M1,M2,net,st,Fb:M2/p.d1,db:M2/p.F1}; },
vals(p,r,ex){ return [[tx(ex.id+'.e'),fmt(p.F1)+' N · '+fmt(p.d1)+' m'],[tx('v.M1'),fmt(r.M1)+' N·m'],[tx(ex.id+'.l'),fmt(p.F2)+' N · '+fmt(p.d2)+' m'],[tx('v.M2'),fmt(r.M2)+' N·m'],
  [tx('v.st'),r.st?tx(ex.id+(r.st>0?'.w1':'.w2')):tx('c.bal')],[tx('v.Fb'),fmt(r.Fb)+' N']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const F1=fmt(p.F1), d1=fmt(p.d1), F2=fmt(p.F2), d2=fmt(p.d2), M1=fmt(r.M1), M2=fmt(r.M2), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const cap=t=>t.charAt(0).toUpperCase()+t.slice(1), v={F1,d1,F2,d2,M1,M2,Fb:fmt(r.Fb),E:cap(tx(ex.id+'.e')),L:cap(tx(ex.id+'.l'))};
  if(['seesaw','spanner','barrow','door'].includes(ex.id)) out.push(S(ex.id,v));
  out.push(S('idea'));
  out.push(S('calc',v));
  out.push(r.st?S('wins',Object.assign({w:tx(ex.id+(r.st>0?'.w1':'.w2'))},v)):S('bal'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const o={F1:fmt(p.F1),d1:fmt(p.d1),M1:fmt(r.M1),F2:fmt(p.F2),d2:fmt(p.d2),M2:fmt(r.M2),Fb:fmt(r.Fb),db:fmt(r.db),w:r.st?tx(ex.id+(r.st>0?'.w1':'.w2')):''};
  return [tx('t1',o),tx(r.st?'t2':'t2b',o),tx('t3.'+ex.id),tx('t4.'+ex.id,o),tx('t5',o),tx('t6',{R:fmt(p.F1+p.F2)})]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, e=done?1:ease(clamp((t%5)/2.5,0,1)), wob=done?0:Math.sin(t*2.4), st=r.st;
  const stTxt=st?tx(id+(st>0?'.w1':'.w2')):tx('c.bal'), F1t='F₁ = '+fmt(p.F1)+' N', F2t='F₂ = '+fmt(p.F2)+' N';
  sky(c,W,H, id==='barrow'?'#a5d6a7':null, id==='barrow'?'#e8f5e9':null);
  if(id==='seesaw'){
    const px=480, py=372, k=Math.min(160,390/Math.max(p.d1,p.d2)), L=Math.max(p.d1,p.d2)*k+36, a=st?-st*12*RAD*e:2*RAD*wob;
    c.fillStyle='#7cb342'; c.fillRect(0,450,W,H-450); c.fillStyle='#8d6e63'; c.beginPath(); c.moveTo(px,py+8); c.lineTo(px-44,450); c.lineTo(px+44,450); c.closePath(); c.fill();
    c.save(); c.translate(px,py); c.rotate(a); c.fillStyle='#ef6c00'; rr(c,-L,-8,2*L,16,6); c.fill(); c.restore();
    [[-p.d1*k,p.F1,'#1565c0',F1t,'d₁ = '+fmt(p.d1)+' m'],[p.d2*k,p.F2,'#ad1457',F2t,'d₂ = '+fmt(p.d2)+' m']].forEach(([s,F,col,ft,dt],i)=>{
      const [x,y]=rot(px,py,a,s,-8), sc=clamp(0.62*Math.cbrt(F/400),0.42,1.05); person(c,x,y,sc,col);
      arrow(c,x,y+14,x,y+70,THEME.force,null,4); label(c,ft,x,y+92,THEME.force,15);
      const [mx,my]=rot(px,py,a,s/2,24); label(c,dt,mx,my+12,THEME.gold,14); });
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(px,py,7,0,7); c.fill();
    label(c,stTxt,px,505,st?THEME.force:THEME.good,17);
  } else if(id==='spanner'){
    const ox=250, oy=270, Lp=clamp(p.d1*1200,90,600), a=st>0?30*RAD*e:(st<0?1.5*RAD*wob:1*RAD*wob);
    c.fillStyle='#78909c'; c.fillRect(0,420,W,H-420); c.fillStyle='#546e7a'; rr(c,ox-90,oy+40,180,140,10); c.fill();
    c.save(); c.translate(ox,oy); c.rotate(a);
    c.fillStyle='#b0bec5'; rr(c,0,-14,Lp+30,28,12); c.fill(); c.strokeStyle='#607d8b'; c.lineWidth=2; c.stroke();
    c.fillStyle='#cfd8dc'; c.beginPath(); c.arc(0,0,44,0,7); c.fill(); c.fillStyle='#455a64'; c.beginPath(); for(let k=0;k<6;k++){ const q=k*Math.PI/3+Math.PI/6; k?c.lineTo(26*Math.cos(q),26*Math.sin(q)):c.moveTo(26*Math.cos(q),26*Math.sin(q)); } c.closePath(); c.fill();
    c.fillStyle='#ffcc80'; rr(c,Lp-14,-34,40,30,10); c.fill(); c.restore();
    const [hx,hy]=rot(ox,oy,a,Lp+6,-30); arrow(c,hx,hy-80,hx,hy-4,THEME.force,null,5); label(c,F1t,hx,hy-102,THEME.force,15);
    const [mx,my]=rot(ox,oy,a,Lp/2,40); label(c,'d₁ = '+fmt(p.d1)+' m',mx,my+8,THEME.gold,15);
    c.strokeStyle=THEME.fric; c.lineWidth=4; c.beginPath(); c.arc(ox,oy,62,Math.PI*0.6,Math.PI*1.4); c.stroke(); const ex0=ox+62*Math.cos(Math.PI*1.4), ey0=oy+62*Math.sin(Math.PI*1.4);
    c.fillStyle=THEME.fric; c.beginPath(); c.moveTo(ex0+10,ey0+2); c.lineTo(ex0-6,ey0-8); c.lineTo(ex0-4,ey0+10); c.closePath(); c.fill();
    label(c,tx('spanner.l')+': '+fmt(p.F2)+' N × '+fmt(p.d2)+' m',ox,oy-96,THEME.fric,14);
    label(c,stTxt,480,470,st>0?THEME.good:THEME.force,17);
  } else if(id==='barrow'){
    const wx=200, wy=420, k=Math.min(500,560/Math.max(p.d1,p.d2)), a=(-8+(st>0?-10*e:st<0?12*e:1.5*wob))*RAD;
    c.fillStyle='#8d6e63'; c.fillRect(0,456,W,H-456);
    c.save(); c.translate(wx,wy); c.rotate(a); const hx=p.d1*k, lx=p.d2*k;
    c.strokeStyle='#5d4037'; c.lineWidth=8; c.beginPath(); c.moveTo(0,0); c.lineTo(hx+20,0); c.stroke(); c.beginPath(); c.moveTo(Math.min(hx,lx+110)*0.75,0); c.lineTo(Math.min(hx,lx+110)*0.75,36); c.stroke();
    c.fillStyle='#43a047'; c.beginPath(); c.moveTo(lx-80,-6); c.lineTo(lx+80,-6); c.lineTo(lx+100,-60); c.lineTo(lx-100,-60); c.closePath(); c.fill();
    c.fillStyle='#d7a86e'; c.beginPath(); c.ellipse(lx,-60,96,26,0,Math.PI,0); c.fill(); c.restore();
    c.fillStyle='#263238'; c.beginPath(); c.arc(wx,wy,36,0,7); c.fill(); c.fillStyle='#90a4ae'; c.beginPath(); c.arc(wx,wy,10,0,7); c.fill();
    c.strokeStyle='#cfd8dc'; c.lineWidth=3; const sp=done?0:-t*1.5*st; for(let q=0;q<3;q++){ const aa=sp+q*Math.PI*2/3; c.beginPath(); c.moveTo(wx,wy); c.lineTo(wx+32*Math.cos(aa),wy+32*Math.sin(aa)); c.stroke(); }
    const [hX,hY]=rot(wx,wy,a,p.d1*k,0), [lX,lY]=rot(wx,wy,a,p.d2*k,-70);
    person(c,Math.min(hX+46,930),456,0.95,'#5c6bc0','push');
    arrow(c,hX,hY+80,hX,hY+6,THEME.good,null,5); label(c,F1t,hX,hY+100,THEME.good,15);
    arrow(c,lX,lY-70,lX,lY+30,THEME.force,null,5); label(c,F2t,lX,lY-88,THEME.force,15);
    c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([5,4]); [[lX,488],[hX,518]].forEach(([x,y])=>{ c.beginPath(); c.moveTo(wx,y); c.lineTo(x,y); c.moveTo(x,y-8); c.lineTo(x,y+8); c.stroke(); }); c.setLineDash([]);
    label(c,'d₂ = '+fmt(p.d2)+' m',(wx+lX)/2,488,THEME.gold,14); label(c,'d₁ = '+fmt(p.d1)+' m',(wx+hX)/2,518,THEME.gold,14);
    label(c,stTxt,480,40,st<0?THEME.force:THEME.good,17);
  } else {
    const hx=180, hy=390, Lw=Math.max(p.d1,p.d2,0.9), k=470/Lw, a=st>0?-45*RAD*e:(done?0:1*RAD*wob);
    c.fillStyle='#bcaaa4'; c.fillRect(0,hy-14,hx-6,28); c.fillRect(hx+Lw*k+8,hy-14,W-hx-Lw*k-8,28);
    c.strokeStyle=THEME.muted; c.setLineDash([4,6]); c.lineWidth=2; c.beginPath(); c.arc(hx,hy,Lw*k,-Math.PI/2,0); c.stroke(); c.setLineDash([]);
    c.save(); c.translate(hx,hy); c.rotate(a); c.fillStyle='#8d6e63'; rr(c,0,-9,Lw*k,18,4); c.fill();
    c.fillStyle='#ffd54f'; c.beginPath(); c.arc(p.d1*k,-12,8,0,7); c.arc(p.d1*k,12,8,0,7); c.fill(); c.fillStyle='#607d8b'; c.fillRect(0,-32,p.d2*k,6); c.restore();
    c.fillStyle='#455a64'; c.beginPath(); c.arc(hx,hy,10,0,7); c.fill();
    const [px1,py1]=rot(hx,hy,a,p.d1*k,96), [px2,py2]=rot(hx,hy,a,p.d1*k,14), [cx1,cy1]=rot(hx,hy,a,p.d2*k,-110), [cx2,cy2]=rot(hx,hy,a,p.d2*k,-34);
    arrow(c,px1,py1,px2,py2,THEME.good,null,5); label(c,F1t,px1,py1+20,THEME.good,15);
    arrow(c,cx1,cy1,cx2,cy2,THEME.force,null,5); label(c,F2t,cx1,cy1-20,THEME.force,15);
    c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([5,4]); c.beginPath(); c.moveTo(hx,hy+130); c.lineTo(hx+p.d1*k,hy+130); c.stroke(); c.setLineDash([]);
    label(c,'d₁ = '+fmt(p.d1)+' m',hx+p.d1*k/2,hy+130,THEME.gold,14); label(c,'d₂ = '+fmt(p.d2)+' m',Math.max(hx-60,60),hy-60,THEME.gold,14);
    label(c,stTxt,300,40,st>0?THEME.good:THEME.force,17);
  }
  readout(c,['M₁ = F₁ × d₁ = '+fmt(r.M1)+' N·m','M₂ = F₂ × d₂ = '+fmt(r.M2)+' N·m',st>0?'M₁ > M₂':st<0?'M₁ < M₂':'M₁ = M₂'],W-330,12);
},
problems(p,r,ex){
  const o={e:tx(ex.id+'.e'),l:tx(ex.id+'.l'),F1:fmt(p.F1),d1:fmt(p.d1),F2:fmt(p.F2),d2:fmt(p.d2)};
  const cur={from:true,q:tx('q1',o),steps:[`M₁ = F₁ × d₁ = ${fmt(p.F1)} × ${fmt(p.d1)} = ${fmt(r.M1)} N·m`,`M₂ = F₂ × d₂ = ${fmt(p.F2)} × ${fmt(p.d2)} = ${fmt(r.M2)} N·m`,`F₁ = M₂ ÷ d₁ = ${fmt(r.M2)} ÷ ${fmt(p.d1)}`],
    ans:`${r.st?(r.st>0?'M₁ > M₂':'M₁ < M₂'):'M₁ = M₂'} · F₁ = ${fmt(r.Fb)} N`};
  const m1=pick([20,30,40]), m2=pick([40,50,60]), d1=pick([1.5,2,3]);
  const q2={q:tx('q2',{m1,m2,d:d1}),steps:['m₁ g × d₁ = m₂ g × d₂ → d₂ = m₁ × d₁ ÷ m₂',`d₂ = ${m1} × ${d1} ÷ ${m2}`],ans:`d₂ = ${fmt(m1*d1/m2)} m`};
  const F3=pick([40,50,80]), d3=pick([15,20,25,30]);
  const q3={q:tx('q3',{F:F3,d:d3}),steps:[`d = ${d3} cm = ${fmt(d3/100)} m`,`M = F × d = ${F3} × ${fmt(d3/100)}`],ans:`M = ${fmt(F3*d3/100)} N·m`};
  const W4=pick([400,600,800]), a4=pick([0.3,0.4,0.5]), b4=pick([1.2,1.5]);
  const q4={q:tx('q4',{W:W4,a:a4,b:b4}),steps:['F × b = W × a → F = W × a ÷ b',`F = ${W4} × ${a4} ÷ ${b4}`],ans:`F = ${fmt(W4*a4/b4)} N`};
  const [L5,W5,P5,x5]=pick([[4,200,600,1],[3,150,450,1],[5,300,500,2],[6,240,600,1.5]]), RB=(W5*L5/2+P5*x5)/L5;
  const q5={q:tx('q5',{L:L5,W:W5,P:P5,x:x5}),steps:[tx('s5a',{L:L5,W:W5,h:fmt(L5/2),P:P5,x:x5}),`R_B = ${fmt(W5*L5/2+P5*x5)} ÷ ${L5} = ${fmt(RB)} N`,tx('s5b',{W:W5,P:P5})],ans:`R_A = ${fmt(W5+P5-RB)} N · R_B = ${fmt(RB)} N`};
  const [L6,W6,a6]=pick([[5,200,60],[4,300,60],[6,250,53],[3,150,45],[5,400,70]]), Nw=W6/(2*Math.tan(a6*RAD));
  const q6={q:tx('q6',{L:L6,W:W6,a:a6}),steps:[tx('s6a',{W:W6}),tx('s6b',{L:L6,W:W6,a:a6}),`N_w = W ÷ (2 tan θ) = ${W6} ÷ (2 × tan ${a6}°) = ${fmt(Nw)} N`,tx('s6c',{W:W6})],ans:`N_w = f = ${fmt(Nw)} N · N_g = ${W6} N · μ ≥ ${fmt(Nw/W6,3)}`};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const K=x.KW, raw=x.raw, low=raw.toLowerCase(), items=[];
  const nm=NM.exec(raw); let Mreq=null; if(nm){ Mreq=+nm[1]; nums.filter(n=>n.at===nm.index).forEach(n=>n.kind='used'); }
  CM.lastIndex=0; let m; while((m=CM.exec(raw))){ const i=m.index; nums.filter(n=>n.at===i&&!n.kind).forEach(n=>n.kind='used'); items.push({at:i,end:i+m[0].length,d:+m[1]/100}); }
  nums.forEach(n=>{ if(n.kind==='force') items.push({at:n.at,end:n.at+String(n.v).length+2,F:n.v*n.f}); else if(n.kind==='mass') items.push({at:n.at,end:n.at+String(n.v).length+2,F:n.v*n.f*G,m:n.v*n.f}); else if(n.kind==='length') items.push({at:n.at,end:n.at+String(n.v).length+2,d:n.v*n.f}); });
  items.sort((a,b)=>a.at-b.at);
  let side=null, prevEnd=0; const F={}, d={};
  items.forEach(it=>{ if(it.F!=null){ const ctx=low.slice(prevEnd,Math.min(low.length,it.end+12)); let s=x.has(ctx,K.load||[])?'l':F.e==null?'e':'l'; if(F[s]!=null) s=s==='e'?'l':'e';
      F[s]=it; side=s; }
    else { let s=side||(d.e==null?'e':'l'); if(d[s]!=null) s=s==='e'?'l':'e'; d[s]=it.d; }
    prevEnd=it.end; });
  const wt=it=>it.m!=null?tx('und.m',{m:fmt(it.m),F:fmt(it.F)}):null;
  if(F.e) setP('F1',F.e.F,wt(F.e)); if(F.l) setP('F2',F.l.F,wt(F.l)); if(d.e!=null) setP('d1',d.e); if(d.l!=null) setP('d2',d.l);
  if(Mreq!=null&&!F.l){ const F2=Mreq/x.p.d2; setP('F2',F2,tx('und.M',{M:fmt(Mreq),F:fmt(F2)})); }
},
tests:[
  ["en","see-saw: a 300 N child sits 2 m from the pivot, a 500 N child 1.2 m on the other side","seesaw",{"F1":300,"d1":2,"F2":500,"d2":1.2}],
  ["en","see-saw with a 30 kg child at 2 m and a 50 kg child at 1.2 m","seesaw",{"F1":294,"d1":2,"F2":490,"d2":1.2}],
  ["en","spanner 25 cm long, pushed with 60 N on a tight nut","spanner",{"F1":60,"d1":0.25}],
  ["en","wheelbarrow: 600 N of sand 0.4 m from the wheel, handles 1.2 m from the wheel","barrow",{"F2":600,"d2":0.4,"d1":1.2}],
  ["en","push a door 0.8 m from the hinge with 20 N; the door closer pulls with 50 N at 0.25 m","door",{"F1":20,"d1":0.8,"F2":50,"d2":0.25}],
  ["es","empujar una puerta a 0.8 m de la bisagra con 20 N","door",{"F1":20,"d1":0.8}],
  ["es","llave inglesa de 30 cm con una fuerza de 50 N","spanner",{"F1":50,"d1":0.3}],
  ["hi","सी-सॉ पर 30 किलो का बच्चा 2 मीटर पर और 50 किलो का बच्चा 1.2 मीटर पर","seesaw",{"F1":294,"d1":2,"F2":490,"d2":1.2}],
  ["hi","पाना 25 सेमी लंबा, 60 न्यूटन बल से नट घुमाना","spanner",{"F1":60,"d1":0.25}],
  ["te","స్పానర్ 25 సెం.మీ పొడవు, 60 న్యూటన్ బలంతో నట్ తిప్పడం","spanner",{"F1":60,"d1":0.25}],
  ["te","సీ-సా పై 30 కిలోల పిల్లవాడు 2 మీటర్ల దూరంలో, 50 కిలోల పిల్లవాడు 1.2 మీటర్ల దూరంలో","seesaw",{"F1":294,"d1":2,"F2":490,"d2":1.2}],
  ["ta","தள்ளுவண்டி: 600 நியூட்டன் மணல் சக்கரத்திலிருந்து 0.4 மீட்டர், கைப்பிடிகள் 1.2 மீட்டர்","barrow",{"F2":600,"d2":0.4,"d1":1.2}],
  ["ta","கதவைக் கீலிலிருந்து 0.8 மீட்டர் தொலைவில் 20 நியூட்டன் விசையால் தள்ளுதல்","door",{"F1":20,"d1":0.8}],
  ["kn","ಬಾಗಿಲನ್ನು ಕೀಲಿನಿಂದ 0.8 ಮೀಟರ್ ದೂರದಲ್ಲಿ 20 ನ್ಯೂಟನ್ ಬಲದಿಂದ ತಳ್ಳುವುದು","door",{"F1":20,"d1":0.8}],
  ["kn","ಕೈಗಾಡಿ: 600 ನ್ಯೂಟನ್ ಮರಳು ಚಕ್ರದಿಂದ 0.4 ಮೀಟರ್, ಹಿಡಿಕೆಗಳು 1.2 ಮೀಟರ್","barrow",{"F2":600,"d2":0.4,"d1":1.2}]
],
i18n:{
 en:{
  "sw.seesaw":"Two children sit on a see-saw. Child A pushes down with {F1} N (newtons: how hard) at {d1} m from the middle; child B pushes down with {F2} N at {d2} m on the other side.","sw.spanner":"You push a spanner with {F1} N (newtons: how hard) at {d1} m from the nut. The tight nut holds back with {F2} N at {d2} m.","sw.barrow":"You lift a wheelbarrow with {F1} N (newtons: how hard) at the handles, {d1} m from the wheel. The sand pushes down with {F2} N at {d2} m from the wheel.","sw.door":"You push a door with {F1} N (newtons: how hard) at {d1} m from the hinges. The door closer pulls back with {F2} N at {d2} m.","sw.idea":"The <b>pivot</b> is the point it turns around. A force turns things more when it is farther from the pivot. Its turning power, the <b>moment</b>, is force × distance.","sw.calc":"{E}: {F1} × {d1} = <b>{M1} N·m</b> (newton-metres). {L}: {F2} × {d2} = <b>{M2} N·m</b>.","sw.wins":"The bigger turning power wins, so {w}. To balance exactly, the force at {d1} m would need to be {M2} ÷ {d1} = {Fb} N.","sw.bal":"The two turning powers are equal, so it <b>balances</b>: nothing turns.","sw.try":"Try it: move the effort distance slider farther out and watch the coloured \"what happens\" label in the scene change.",
  "t6":"Full equilibrium (statics) needs two conditions: the net force is zero (here the pivot pushes up with {R} N, the sum of the loads) and the net torque about ANY point is zero. Choosing the pivot at an unknown force removes it from the torque equation.","q6":"A uniform ladder {L} m long weighing {W} N leans against a smooth wall at {a}° to the ground. Find the push of the wall, the friction and normal force at the ground, and the least coefficient of friction needed.","s6a":"Forces: vertical N_g = W = {W} N; horizontal friction f = wall push N_w","s6b":"Torques about the foot: N_w × {L} sin {a}° = {W} × ({L} ÷ 2) cos {a}°","s6c":"μ ≥ f ÷ N_g = N_w ÷ {W}",
  "t5":"Equilibrium of a rigid body needs two conditions: the net force is zero (it does not start to move) and the net torque about any point is zero (it does not start to turn). Here the moments are {M1} and {M2} N·m; the pivot supplies the force that makes the forces add to zero.",
  "q5":"A uniform plank {L} m long weighing {W} N rests on supports at its two ends. A person weighing {P} N stands {x} m from the left end. Find the force on each support.",
  "s5a":"Torques about the left support: R_B × {L} = {W} × {h} + {P} × {x}",
  "s5b":"Forces: R_A + R_B = {W} + {P}",
  "name":"Moments & Levers",
  "fsub":"moment = force × perpendicular distance from the pivot (N·m) · balanced when the moments on the two sides are equal",
  "idea":"A force turns things more when it acts farther from the pivot. A lever balances when the turning moments on both sides are equal: F₁ × d₁ = F₂ × d₂ (the principle of moments).",
  "p.F1":"effort F₁","p.d1":"effort distance d₁","p.F2":"load F₂","p.d2":"load distance d₂",
  "ex.seesaw":"⚖️ See-saw in the park","ex.spanner":"🔧 Spanner on a tight nut","ex.barrow":"🛒 Wheelbarrow of sand","ex.door":"🚪 Where to push a door",
  "seesaw.e":"child A","seesaw.l":"child B","seesaw.w1":"child A's side goes down","seesaw.w2":"child B's side goes down",
  "spanner.e":"push on the spanner","spanner.l":"grip of the nut","spanner.w1":"the nut turns","spanner.w2":"the nut does not turn",
  "barrow.e":"lift at the handles","barrow.l":"load of sand","barrow.w1":"the handles rise","barrow.w2":"the handles sink: lift harder",
  "door.e":"push on the door","door.l":"pull of the door closer","door.w1":"the door opens","door.w2":"the door stays shut",
  "v.M1":"moment of the effort M₁","v.M2":"moment of the load M₂","v.st":"what happens","v.Fb":"effort that just balances (M₂ ÷ d₁)",
  "t1":"Moment = force × distance from the pivot: M₁ = {F1} × {d1} = {M1} N·m and M₂ = {F2} × {d2} = {M2} N·m.",
  "t2":"The bigger moment wins: {w}. To balance, the effort at {d1} m must be F₁ = M₂ ÷ d₁ = {Fb} N.",
  "t2b":"M₁ = M₂, so it balances: F₁ × d₁ = F₂ × d₂ (the principle of moments).",
  "t3.seesaw":"Ask: how can a small child balance a big adult on a see-saw?",
  "t3.spanner":"Ask: the nut will not move. Should you push harder, or hold the spanner farther from the nut?",
  "t3.barrow":"Ask: why is the load put near the wheel and not near the handles?",
  "t3.door":"Ask: why is the handle on the side away from the hinges? Try pushing a door near its hinges.",
  "t4.seesaw":"With the same moments, a lighter child just sits farther out: here {db} m from the pivot would balance child B.",
  "t4.spanner":"A longer spanner, a pipe over the handle, or a pushing hand near the end all give a bigger moment from the same force.",
  "t4.barrow":"The wheel is the pivot. The load sits close to it and you lift far from it, so a {F1} N lift can hold up {F2} N.",
  "t4.door":"Pushing at the handle ({d1} m out) needs only {Fb} N. Push next to the hinges and you need many times more.",
  "q1":"On the board: {e} of {F1} N acts {d1} m from the pivot; {l} of {F2} N acts {d2} m from it on the other turning side. Find both moments. What effort would just balance?",
  "q2":"A {m1} kg child sits {d} m from the middle of a see-saw. Where must a {m2} kg child sit to balance?",
  "q3":"You push with {F} N at the end of a spanner {d} cm long. What turning moment do you give the nut?",
  "q4":"A wheelbarrow holds {W} N of sand whose centre is {a} m from the wheel. The handles are {b} m from the wheel. What upward force holds it up?",
  "und.m":"mass {m} kg → weight {F} N","und.M":"needs {M} N·m → F₂ = {F} N",
  "c.bal":"balanced"
 },
 es:{
  "sw.seesaw":"Dos niños se sientan en un balancín. El niño A empuja hacia abajo con {F1} N (newtons: cuánta fuerza) a {d1} m del centro; el niño B empuja hacia abajo con {F2} N a {d2} m del otro lado.","sw.spanner":"Empujas una llave inglesa con {F1} N (newtons: cuánta fuerza) a {d1} m de la tuerca. La tuerca apretada resiste con {F2} N a {d2} m.","sw.barrow":"Levantas una carretilla con {F1} N (newtons: cuánta fuerza) en los mangos, a {d1} m de la rueda. La arena empuja hacia abajo con {F2} N a {d2} m de la rueda.","sw.door":"Empujas una puerta con {F1} N (newtons: cuánta fuerza) a {d1} m de las bisagras. El cierrapuertas tira hacia atrás con {F2} N a {d2} m.","sw.idea":"El <b>punto de apoyo</b> es el punto alrededor del cual gira. Una fuerza hace girar más cuanto más lejos está del punto de apoyo. Su poder de giro, el <b>momento</b>, es fuerza × distancia.","sw.calc":"{E}: {F1} × {d1} = <b>{M1} N·m</b> (newton-metros). {L}: {F2} × {d2} = <b>{M2} N·m</b>.","sw.wins":"Gana el poder de giro mayor, así que {w}. Para equilibrar exactamente, la fuerza a {d1} m tendría que ser {M2} ÷ {d1} = {Fb} N.","sw.bal":"Los dos poderes de giro son iguales, así que <b>está en equilibrio</b>: nada gira.","sw.try":"Pruébalo: aleja el control de la distancia del esfuerzo y mira cómo cambia la etiqueta de color \"qué pasa\" en la escena.",
  "t6":"El equilibrio completo (estática) exige dos condiciones: la fuerza neta es cero (aquí el apoyo empuja hacia arriba con {R} N, la suma de las cargas) y el momento neto respecto a CUALQUIER punto es cero. Tomar momentos en una fuerza desconocida la elimina de la ecuación.","q6":"Una escalera uniforme de {L} m y {W} N se apoya en una pared lisa formando {a}° con el suelo. Halla el empuje de la pared, la fricción y la normal en el suelo, y el coeficiente de fricción mínimo necesario.","s6a":"Fuerzas: vertical N_g = W = {W} N; horizontal, fricción f = empuje de la pared N_w","s6b":"Momentos respecto al pie: N_w × {L} sen {a}° = {W} × ({L} ÷ 2) cos {a}°","s6c":"μ ≥ f ÷ N_g = N_w ÷ {W}",
  "t5":"El equilibrio de un cuerpo rígido exige dos condiciones: fuerza neta cero (no empieza a desplazarse) y torque neto cero respecto a cualquier punto (no empieza a girar). Aquí los momentos son {M1} y {M2} N·m; el pivote aporta la fuerza que hace que las fuerzas sumen cero.",
  "q5":"Una tabla uniforme de {L} m que pesa {W} N se apoya en sus dos extremos. Una persona de {P} N se para a {x} m del extremo izquierdo. Halla la fuerza en cada apoyo.",
  "s5a":"Torques respecto al apoyo izquierdo: R_B × {L} = {W} × {h} + {P} × {x}",
  "s5b":"Fuerzas: R_A + R_B = {W} + {P}",
  "name":"Momentos y palancas",
  "fsub":"momento = fuerza × distancia perpendicular al punto de apoyo (N·m) · hay equilibrio cuando los momentos de los dos lados son iguales",
  "idea":"Una fuerza hace girar más cuanto más lejos del punto de apoyo actúa. Una palanca está en equilibrio cuando los momentos de ambos lados son iguales: F₁ × d₁ = F₂ × d₂ (ley de la palanca).",
  "p.F1":"esfuerzo F₁","p.d1":"distancia del esfuerzo d₁","p.F2":"carga F₂","p.d2":"distancia de la carga d₂",
  "ex.seesaw":"⚖️ Subibaja en el parque","ex.spanner":"🔧 Llave en una tuerca apretada","ex.barrow":"🛒 Carretilla con arena","ex.door":"🚪 Dónde empujar una puerta",
  "seesaw.e":"niño A","seesaw.l":"niño B","seesaw.w1":"baja el lado del niño A","seesaw.w2":"baja el lado del niño B",
  "spanner.e":"empuje sobre la llave","spanner.l":"agarre de la tuerca","spanner.w1":"la tuerca gira","spanner.w2":"la tuerca no gira",
  "barrow.e":"fuerza en los mangos","barrow.l":"carga de arena","barrow.w1":"los mangos suben","barrow.w2":"los mangos bajan: levanta más fuerte",
  "door.e":"empuje sobre la puerta","door.l":"tirón del cierrapuertas","door.w1":"la puerta se abre","door.w2":"la puerta sigue cerrada",
  "v.M1":"momento del esfuerzo M₁","v.M2":"momento de la carga M₂","v.st":"qué pasa","v.Fb":"esfuerzo que equilibra justo (M₂ ÷ d₁)",
  "t1":"Momento = fuerza × distancia al punto de apoyo: M₁ = {F1} × {d1} = {M1} N·m y M₂ = {F2} × {d2} = {M2} N·m.",
  "t2":"Gana el momento mayor: {w}. Para equilibrar, el esfuerzo a {d1} m debe ser F₁ = M₂ ÷ d₁ = {Fb} N.",
  "t2b":"M₁ = M₂, así que hay equilibrio: F₁ × d₁ = F₂ × d₂ (ley de la palanca).",
  "t3.seesaw":"Pregunta: ¿cómo puede un niño pequeño equilibrar a un adulto en el subibaja?",
  "t3.spanner":"Pregunta: la tuerca no se mueve. ¿Empujas más fuerte o tomas la llave más lejos de la tuerca?",
  "t3.barrow":"Pregunta: ¿por qué la carga va cerca de la rueda y no cerca de los mangos?",
  "t3.door":"Pregunta: ¿por qué la manija está lejos de las bisagras? Intenta empujar una puerta junto a las bisagras.",
  "t4.seesaw":"Con los mismos momentos, el niño más ligero solo se sienta más lejos: aquí a {db} m del centro equilibraría al niño B.",
  "t4.spanner":"Una llave más larga, un tubo sobre el mango o empujar cerca del extremo dan un momento mayor con la misma fuerza.",
  "t4.barrow":"La rueda es el punto de apoyo. La carga está cerca de ella y levantas lejos, así que {F1} N sostienen {F2} N.",
  "t4.door":"Empujar en la manija ({d1} m) requiere solo {Fb} N. Junto a las bisagras necesitas muchas veces más.",
  "q1":"En la pizarra: {e}: {F1} N a {d1} m del punto de apoyo; {l}: {F2} N a {d2} m, en el otro sentido de giro. Halla los dos momentos. ¿Qué esfuerzo equilibraría justo?",
  "q2":"Un niño de {m1} kg se sienta a {d} m del centro de un subibaja. ¿Dónde debe sentarse un niño de {m2} kg para equilibrarlo?",
  "q3":"Empujas con {F} N en el extremo de una llave de {d} cm. ¿Qué momento le das a la tuerca?",
  "q4":"Una carretilla lleva {W} N de arena cuyo centro está a {a} m de la rueda. Los mangos están a {b} m de la rueda. ¿Qué fuerza hacia arriba la sostiene?",
  "und.m":"masa {m} kg → peso {F} N","und.M":"necesita {M} N·m → F₂ = {F} N",
  "c.bal":"en equilibrio"
 },
 hi:{
  "sw.seesaw":"दो बच्चे सी-सॉ पर बैठे हैं। बच्चा A बीच से {d1} m पर {F1} N (न्यूटन: कितनी ज़ोर से) से नीचे दबाता है; बच्चा B दूसरी ओर {d2} m पर {F2} N से नीचे दबाता है।","sw.spanner":"आप नट से {d1} m पर पाने को {F1} N (न्यूटन: कितनी ज़ोर से) से धकेलते हैं। कसा हुआ नट {d2} m पर {F2} N से रोकता है।","sw.barrow":"आप पहिए से {d1} m दूर हत्थों पर ठेले को {F1} N (न्यूटन: कितनी ज़ोर से) से उठाते हैं। रेत पहिए से {d2} m पर {F2} N से नीचे दबाती है।","sw.door":"आप कब्ज़ों से {d1} m पर दरवाज़े को {F1} N (न्यूटन: कितनी ज़ोर से) से धकेलते हैं। डोर क्लोज़र {d2} m पर {F2} N से पीछे खींचता है।","sw.idea":"<b>आलंब</b> वह बिंदु है जिसके चारों ओर चीज़ घूमती है। बल आलंब से जितना दूर हो, उतना ज़्यादा घुमाता है। उसकी घुमाने की ताकत, यानी <b>आघूर्ण</b>, = बल × दूरी।","sw.calc":"{E}: {F1} × {d1} = <b>{M1} N·m</b> (न्यूटन-मीटर)। {L}: {F2} × {d2} = <b>{M2} N·m</b>।","sw.wins":"बड़ी घुमाने की ताकत जीतती है, इसलिए {w}। ठीक संतुलन के लिए {d1} m पर बल {M2} ÷ {d1} = {Fb} N होना चाहिए।","sw.bal":"दोनों घुमाने की ताकतें बराबर हैं, इसलिए यह <b>संतुलित</b> है: कुछ नहीं घूमता।","sw.try":"करके देखिए: आयास की दूरी वाला स्लाइडर और बाहर खिसकाइए और दृश्य में रंगीन \"क्या होता है\" लेबल को बदलते देखिए।",
  "t6":"पूर्ण संतुलन (स्थैतिकी) के लिए दो शर्तें हैं: कुल बल शून्य हो (यहाँ आलंब {R} N से ऊपर धकेलता है, जो भारों का योग है) और किसी भी बिंदु के परितः कुल आघूर्ण शून्य हो। अज्ञात बल वाले बिंदु के परितः आघूर्ण लेने से वह समीकरण से हट जाता है।","q6":"{L} m लंबी, {W} N भार की एकसमान सीढ़ी चिकनी दीवार से टिकी है और भूमि से {a}° बनाती है। दीवार का धक्का, भूमि पर घर्षण और अभिलंब बल, तथा आवश्यक न्यूनतम घर्षण गुणांक ज्ञात कीजिए।","s6a":"बल: ऊर्ध्वाधर N_g = W = {W} N; क्षैतिज घर्षण f = दीवार का धक्का N_w","s6b":"पाद के परितः आघूर्ण: N_w × {L} sin {a}° = {W} × ({L} ÷ 2) cos {a}°","s6c":"μ ≥ f ÷ N_g = N_w ÷ {W}",
  "t5":"दृढ़ पिंड के संतुलन की दो शर्तें हैं: परिणामी बल शून्य (वह खिसकना शुरू न करे) और किसी भी बिंदु के परितः परिणामी बल आघूर्ण शून्य (वह घूमना शुरू न करे)। यहाँ आघूर्ण {M1} और {M2} N·m हैं; धुरी वह बल देती है जिससे बलों का योग शून्य हो।",
  "q5":"{L} m लंबा, {W} N भार का एकसमान तख़्ता अपने दोनों सिरों पर टिका है। {P} N भार का व्यक्ति बाएँ सिरे से {x} m पर खड़ा है। हर टेक पर बल ज्ञात कीजिए।",
  "s5a":"बाएँ टेक के परितः आघूर्ण: R_B × {L} = {W} × {h} + {P} × {x}",
  "s5b":"बल: R_A + R_B = {W} + {P}",
  "name":"बल आघूर्ण और उत्तोलक",
  "fsub":"आघूर्ण = बल × आलंब से लंबवत दूरी (N·m) · दोनों ओर के आघूर्ण बराबर हों तो संतुलन",
  "idea":"बल आलंब से जितनी दूर लगता है, उतना अधिक घुमाता है। उत्तोलक तब संतुलित होता है जब दोनों ओर के आघूर्ण बराबर हों: F₁ × d₁ = F₂ × d₂ (आघूर्णों का सिद्धांत)।",
  "p.F1":"आयास F₁","p.d1":"आयास की दूरी d₁","p.F2":"भार F₂","p.d2":"भार की दूरी d₂",
  "ex.seesaw":"⚖️ पार्क में सी-सॉ","ex.spanner":"🔧 कसे हुए नट पर पाना","ex.barrow":"🛒 रेत से भरा ठेला","ex.door":"🚪 दरवाज़ा कहाँ धकेलें",
  "seesaw.e":"बच्चा A","seesaw.l":"बच्चा B","seesaw.w1":"बच्चे A की ओर नीचे जाती है","seesaw.w2":"बच्चे B की ओर नीचे जाती है",
  "spanner.e":"पाने पर धक्का","spanner.l":"नट की पकड़","spanner.w1":"नट घूमता है","spanner.w2":"नट नहीं घूमता",
  "barrow.e":"हत्थों पर उठाने का बल","barrow.l":"रेत का भार","barrow.w1":"हत्थे ऊपर उठते हैं","barrow.w2":"हत्थे नीचे जाते हैं: ज़्यादा ज़ोर लगाएँ",
  "door.e":"दरवाज़े पर धक्का","door.l":"डोर क्लोज़र का खिंचाव","door.w1":"दरवाज़ा खुलता है","door.w2":"दरवाज़ा बंद रहता है",
  "v.M1":"आयास का आघूर्ण M₁","v.M2":"भार का आघूर्ण M₂","v.st":"क्या होता है","v.Fb":"संतुलन के लिए आयास (M₂ ÷ d₁)",
  "t1":"आघूर्ण = बल × आलंब से दूरी: M₁ = {F1} × {d1} = {M1} N·m और M₂ = {F2} × {d2} = {M2} N·m।",
  "t2":"बड़ा आघूर्ण जीतता है: {w}। संतुलन के लिए {d1} m पर आयास F₁ = M₂ ÷ d₁ = {Fb} N होना चाहिए।",
  "t2b":"M₁ = M₂, इसलिए संतुलन है: F₁ × d₁ = F₂ × d₂ (आघूर्णों का सिद्धांत)।",
  "t3.seesaw":"पूछिए: सी-सॉ पर छोटा बच्चा किसी बड़े व्यक्ति को कैसे संतुलित कर सकता है?",
  "t3.spanner":"पूछिए: नट नहीं हिल रहा। ज़्यादा ज़ोर लगाएँ, या पाने को नट से और दूर पकड़ें?",
  "t3.barrow":"पूछिए: भार पहिये के पास क्यों रखा जाता है, हत्थों के पास क्यों नहीं?",
  "t3.door":"पूछिए: हैंडल कब्ज़ों से दूर वाली तरफ़ क्यों होता है? कब्ज़ों के पास दरवाज़ा धकेलकर देखिए।",
  "t4.seesaw":"आघूर्ण बराबर रखने के लिए हल्का बच्चा बस और दूर बैठता है: यहाँ आलंब से {db} m पर वह बच्चे B को संतुलित करेगा।",
  "t4.spanner":"लंबा पाना, हत्थे पर पाइप, या सिरे के पास धक्का: इनसे उसी बल से बड़ा आघूर्ण मिलता है।",
  "t4.barrow":"पहिया आलंब है। भार उसके पास है और आप दूर से उठाते हैं, इसलिए {F1} N का बल {F2} N को थाम लेता है।",
  "t4.door":"हैंडल पर ({d1} m दूर) धकेलने में केवल {Fb} N लगते हैं। कब्ज़ों के पास कई गुना ज़्यादा बल चाहिए।",
  "q1":"बोर्ड पर: {e} {F1} N का है और आलंब से {d1} m दूर लगता है; {l} {F2} N का है और दूसरी घुमाव दिशा में {d2} m दूर लगता है। दोनों आघूर्ण ज्ञात कीजिए। कितना आयास ठीक संतुलन करेगा?",
  "q2":"{m1} kg का बच्चा सी-सॉ के बीच से {d} m दूर बैठा है। संतुलन के लिए {m2} kg का बच्चा कहाँ बैठे?",
  "q3":"आप {d} cm लंबे पाने के सिरे पर {F} N से धकेलते हैं। नट को कितना आघूर्ण मिलता है?",
  "q4":"एक ठेले में {W} N रेत है जिसका केंद्र पहिये से {a} m दूर है। हत्थे पहिये से {b} m दूर हैं। उसे थामने के लिए कितना ऊपर की ओर बल चाहिए?",
  "und.m":"द्रव्यमान {m} kg → भार {F} N","und.M":"{M} N·m चाहिए → F₂ = {F} N",
  "c.bal":"संतुलित"
 },
 te:{
  "sw.seesaw":"ఇద్దరు పిల్లలు సీ-సా పై కూర్చున్నారు. పిల్లవాడు A మధ్య నుంచి {d1} m వద్ద {F1} N (న్యూటన్లు: ఎంత గట్టిగా) తో కిందికి నొక్కుతాడు; పిల్లవాడు B అవతలి వైపు {d2} m వద్ద {F2} N తో కిందికి నొక్కుతాడు.","sw.spanner":"మీరు నట్ నుంచి {d1} m వద్ద స్పానర్‌ను {F1} N (న్యూటన్లు: ఎంత గట్టిగా) తో నెడతారు. బిగుతైన నట్ {d2} m వద్ద {F2} N తో అడ్డుకుంటుంది.","sw.barrow":"మీరు చక్రం నుంచి {d1} m దూరంలో పిడుల వద్ద తోపుడు బండిని {F1} N (న్యూటన్లు: ఎంత గట్టిగా) తో ఎత్తుతారు. ఇసుక చక్రం నుంచి {d2} m వద్ద {F2} N తో కిందికి నొక్కుతుంది.","sw.door":"మీరు బందుల నుంచి {d1} m వద్ద తలుపును {F1} N (న్యూటన్లు: ఎంత గట్టిగా) తో నెడతారు. డోర్ క్లోజర్ {d2} m వద్ద {F2} N తో వెనక్కి లాగుతుంది.","sw.idea":"<b>ఆధార బిందువు</b> అంటే వస్తువు తిరిగే బిందువు. బలం ఆధార బిందువు నుంచి ఎంత దూరంగా ఉంటే అంత ఎక్కువగా తిప్పుతుంది. దాని తిప్పే శక్తి, అంటే <b>భ్రామకం</b>, = బలం × దూరం.","sw.calc":"{E}: {F1} × {d1} = <b>{M1} N·m</b> (న్యూటన్-మీటర్లు). {L}: {F2} × {d2} = <b>{M2} N·m</b>.","sw.wins":"పెద్ద తిప్పే శక్తి గెలుస్తుంది, కాబట్టి {w}. సరిగ్గా సమతుల్యం కావాలంటే {d1} m వద్ద బలం {M2} ÷ {d1} = {Fb} N ఉండాలి.","sw.bal":"రెండు తిప్పే శక్తులు సమానం, కాబట్టి అది <b>సమతుల్యంగా</b> ఉంటుంది: ఏదీ తిరగదు.","sw.try":"ప్రయత్నించండి: యత్నం దూరం స్లైడర్‌ను ఇంకా బయటికి జరిపి, దృశ్యంలో రంగుల \"ఏమి జరుగుతుంది\" లేబుల్ మారడం చూడండి.",
  "t6":"పూర్తి సమతాస్థితి (స్థితిశాస్త్రం) కి రెండు నిబంధనలు: ఫలిత బలం సున్నా (ఇక్కడ ఆధారం {R} N తో పైకి నెడుతుంది, భారాల మొత్తం) మరియు ఏ బిందువు చుట్టూనైనా ఫలిత భ్రామకం సున్నా. తెలియని బలం ఉన్న బిందువు చుట్టూ భ్రామకాలు తీసుకుంటే అది సమీకరణం నుంచి తొలగిపోతుంది.","q6":"{L} m పొడవు, {W} N బరువు గల ఏకరీతి నిచ్చెన నునుపైన గోడకు ఆనుకుని నేలతో {a}° చేస్తుంది. గోడ నెట్టే బలం, నేల వద్ద ఘర్షణ, అభిలంబ బలం, అవసరమైన కనిష్ఠ ఘర్షణ గుణకం కనుగొనండి.","s6a":"బలాలు: నిలువుగా N_g = W = {W} N; క్షితిజ సమాంతరంగా ఘర్షణ f = గోడ నెట్టే బలం N_w","s6b":"అడుగు చుట్టూ భ్రామకాలు: N_w × {L} sin {a}° = {W} × ({L} ÷ 2) cos {a}°","s6c":"μ ≥ f ÷ N_g = N_w ÷ {W}",
  "t5":"దృఢ వస్తువు సమతాస్థితికి రెండు షరతులు: నికర బలం సున్నా (అది జరగడం మొదలుపెట్టదు), ఏ బిందువు పరంగానైనా నికర టార్క్ సున్నా (అది తిరగడం మొదలుపెట్టదు). ఇక్కడ భ్రామకాలు {M1}, {M2} N·m; బలాల మొత్తం సున్నా అయ్యేలా ఆధారబిందువు బలాన్ని ఇస్తుంది.",
  "q5":"{L} m పొడవు, {W} N బరువు గల ఏకరీతి పలక రెండు చివర్లలో ఆధారాలపై ఉంది. {P} N బరువున్న వ్యక్తి ఎడమ చివర నుండి {x} m వద్ద నిలబడ్డాడు. ప్రతి ఆధారంపై బలం కనుగొనండి.",
  "s5a":"ఎడమ ఆధారం పరంగా టార్క్‌లు: R_B × {L} = {W} × {h} + {P} × {x}",
  "s5b":"బలాలు: R_A + R_B = {W} + {P}",
  "name":"బల భ్రామకాలు, మీటలు",
  "fsub":"భ్రామకం = బలం × ఆధార బిందువు నుండి లంబ దూరం (N·m) · రెండు వైపుల భ్రామకాలు సమానమైతే సమతాస్థితి",
  "idea":"బలం ఆధార బిందువు నుండి ఎంత దూరంలో పనిచేస్తే అంత ఎక్కువగా తిప్పుతుంది. రెండు వైపుల భ్రామకాలు సమానమైనప్పుడు మీట సమతాస్థితిలో ఉంటుంది: F₁ × d₁ = F₂ × d₂ (భ్రామకాల సూత్రం).",
  "p.F1":"యత్నం F₁","p.d1":"యత్నం దూరం d₁","p.F2":"భారం F₂","p.d2":"భారం దూరం d₂",
  "ex.seesaw":"⚖️ పార్కులో సీ-సా","ex.spanner":"🔧 బిగుతైన నట్‌పై స్పానర్","ex.barrow":"🛒 ఇసుక తోపుడు బండి","ex.door":"🚪 తలుపును ఎక్కడ నెట్టాలి",
  "seesaw.e":"పిల్లవాడు A","seesaw.l":"పిల్లవాడు B","seesaw.w1":"A వైపు కిందికి దిగుతుంది","seesaw.w2":"B వైపు కిందికి దిగుతుంది",
  "spanner.e":"స్పానర్‌పై తోపుడు","spanner.l":"నట్ పట్టు","spanner.w1":"నట్ తిరుగుతుంది","spanner.w2":"నట్ తిరగదు",
  "barrow.e":"పిడుల వద్ద ఎత్తే బలం","barrow.l":"ఇసుక భారం","barrow.w1":"పిడులు పైకి లేస్తాయి","barrow.w2":"పిడులు కిందికి దిగుతాయి: ఇంకా గట్టిగా ఎత్తండి",
  "door.e":"తలుపుపై తోపుడు","door.l":"డోర్ క్లోజర్ లాగుడు","door.w1":"తలుపు తెరుచుకుంటుంది","door.w2":"తలుపు మూసే ఉంటుంది",
  "v.M1":"యత్నం భ్రామకం M₁","v.M2":"భారం భ్రామకం M₂","v.st":"ఏమి జరుగుతుంది","v.Fb":"సరిగ్గా సమతుల్యం చేసే యత్నం (M₂ ÷ d₁)",
  "t1":"భ్రామకం = బలం × ఆధార బిందువు నుండి దూరం: M₁ = {F1} × {d1} = {M1} N·m, M₂ = {F2} × {d2} = {M2} N·m.",
  "t2":"పెద్ద భ్రామకం గెలుస్తుంది: {w}. సమతుల్యం కోసం {d1} m వద్ద యత్నం F₁ = M₂ ÷ d₁ = {Fb} N ఉండాలి.",
  "t2b":"M₁ = M₂, కాబట్టి సమతాస్థితి: F₁ × d₁ = F₂ × d₂ (భ్రామకాల సూత్రం).",
  "t3.seesaw":"అడగండి: సీ-సా పై చిన్న పిల్లవాడు పెద్దవారిని ఎలా సమతుల్యం చేయగలడు?",
  "t3.spanner":"అడగండి: నట్ కదలడం లేదు. ఇంకా గట్టిగా నెట్టాలా, లేక స్పానర్‌ను నట్‌కు ఇంకా దూరంగా పట్టుకోవాలా?",
  "t3.barrow":"అడగండి: భారాన్ని చక్రం దగ్గర ఎందుకు ఉంచుతారు, పిడుల దగ్గర ఎందుకు కాదు?",
  "t3.door":"అడగండి: పిడి బందుల నుండి దూరంగా ఎందుకు ఉంటుంది? బందుల దగ్గర తలుపును నెట్టి చూడండి.",
  "t4.seesaw":"భ్రామకాలు సమానంగా ఉండాలంటే తేలికైన పిల్లవాడు ఇంకా దూరంగా కూర్చుంటే చాలు: ఇక్కడ ఆధారం నుండి {db} m వద్ద B ని సమతుల్యం చేస్తాడు.",
  "t4.spanner":"పొడవైన స్పానర్, పిడిపై గొట్టం, లేదా చివర దగ్గర నెట్టడం: అదే బలంతో పెద్ద భ్రామకం ఇస్తాయి.",
  "t4.barrow":"చక్రమే ఆధార బిందువు. భారం దానికి దగ్గరగా, మీరు దూరంగా ఎత్తుతారు, కాబట్టి {F1} N బలం {F2} N ను నిలుపుతుంది.",
  "t4.door":"పిడి వద్ద ({d1} m దూరం) నెట్టడానికి {Fb} N చాలు. బందుల దగ్గర అనేక రెట్లు ఎక్కువ బలం కావాలి.",
  "q1":"బోర్డుపై: {F1} N {e} ఆధార బిందువు నుండి {d1} m దూరంలో పనిచేస్తుంది; {F2} N {l} వ్యతిరేక భ్రమణ దిశలో {d2} m దూరంలో పనిచేస్తుంది. రెండు భ్రామకాలు కనుక్కోండి. ఎంత యత్నం సరిగ్గా సమతుల్యం చేస్తుంది?",
  "q2":"{m1} kg పిల్లవాడు సీ-సా మధ్య నుండి {d} m దూరంలో కూర్చున్నాడు. సమతుల్యం కోసం {m2} kg పిల్లవాడు ఎక్కడ కూర్చోవాలి?",
  "q3":"{d} cm పొడవైన స్పానర్ చివర {F} N తో నెట్టారు. నట్‌కు ఎంత భ్రామకం అందుతుంది?",
  "q4":"తోపుడు బండిలో {W} N ఇసుక ఉంది, దాని కేంద్రం చక్రం నుండి {a} m దూరంలో ఉంది. పిడులు చక్రం నుండి {b} m దూరంలో ఉన్నాయి. దాన్ని నిలపడానికి పైకి ఎంత బలం కావాలి?",
  "und.m":"ద్రవ్యరాశి {m} kg → బరువు {F} N","und.M":"{M} N·m కావాలి → F₂ = {F} N",
  "c.bal":"సమతాస్థితి"
 },
 ta:{
  "sw.seesaw":"இரண்டு குழந்தைகள் சீசாவில் அமர்ந்துள்ளனர். குழந்தை A நடுவிலிருந்து {d1} m இல் {F1} N (நியூட்டன்: எவ்வளவு வலுவாக) விசையுடன் கீழே அழுத்துகிறது; குழந்தை B மறுபக்கம் {d2} m இல் {F2} N விசையுடன் கீழே அழுத்துகிறது.","sw.spanner":"நீங்கள் நட்டிலிருந்து {d1} m இல் ஸ்பேனரை {F1} N (நியூட்டன்: எவ்வளவு வலுவாக) விசையுடன் தள்ளுகிறீர்கள். இறுக்கமான நட் {d2} m இல் {F2} N விசையுடன் எதிர்க்கிறது.","sw.barrow":"நீங்கள் சக்கரத்திலிருந்து {d1} m தொலைவில் கைப்பிடிகளில் தள்ளுவண்டியை {F1} N (நியூட்டன்: எவ்வளவு வலுவாக) விசையுடன் தூக்குகிறீர்கள். மணல் சக்கரத்திலிருந்து {d2} m இல் {F2} N விசையுடன் கீழே அழுத்துகிறது.","sw.door":"நீங்கள் கீல்களிலிருந்து {d1} m இல் கதவை {F1} N (நியூட்டன்: எவ்வளவு வலுவாக) விசையுடன் தள்ளுகிறீர்கள். கதவு மூடி {d2} m இல் {F2} N விசையுடன் பின்னோக்கி இழுக்கிறது.","sw.idea":"<b>ஆதாரப் புள்ளி</b> என்பது பொருள் சுற்றும் புள்ளி. விசை ஆதாரப் புள்ளியிலிருந்து எவ்வளவு தொலைவில் உள்ளதோ அவ்வளவு அதிகமாகத் திருப்பும். அதன் திருப்பும் வலிமை, அதாவது <b>திருப்புத்திறன்</b>, = விசை × தொலைவு.","sw.calc":"{E}: {F1} × {d1} = <b>{M1} N·m</b> (நியூட்டன்-மீட்டர்). {L}: {F2} × {d2} = <b>{M2} N·m</b>.","sw.wins":"பெரிய திருப்பும் வலிமை வெல்கிறது, எனவே {w}. சரியாகச் சமன் செய்ய, {d1} m இல் உள்ள விசை {M2} ÷ {d1} = {Fb} N ஆக இருக்க வேண்டும்.","sw.bal":"இரண்டு திருப்பும் வலிமைகளும் சமம், எனவே அது <b>சமநிலையில்</b> உள்ளது: எதுவும் சுற்றாது.","sw.try":"முயன்று பாருங்கள்: முயற்சித் தொலைவு நகர்த்தியை மேலும் வெளியே நகர்த்தி, காட்சியில் உள்ள வண்ண \"என்ன நடக்கிறது\" குறிப்பு மாறுவதைப் பாருங்கள்.",
  "t6":"முழுச் சமநிலைக்கு (நிலையியல்) இரண்டு நிபந்தனைகள்: தொகுபயன் விசை சுழி (இங்கு தாங்கி {R} N உடன் மேலே தள்ளுகிறது, சுமைகளின் கூட்டல்) மற்றும் எந்தப் புள்ளியைப் பொறுத்தும் தொகுபயன் திருப்புத்திறன் சுழி. தெரியாத விசையுள்ள புள்ளியைப் பொறுத்துத் திருப்புத்திறன் எடுத்தால் அது சமன்பாட்டிலிருந்து நீங்கும்.","q6":"{L} m நீளமும் {W} N எடையும் உள்ள சீரான ஏணி வழுவழுப்பான சுவரில் சாய்ந்து தரையுடன் {a}° ஆக்குகிறது. சுவரின் தள்ளுவிசை, தரையில் உராய்வு மற்றும் செங்குத்து விசை, தேவையான குறைந்த உராய்வுக் குணகம் காண்க.","s6a":"விசைகள்: செங்குத்து N_g = W = {W} N; கிடைமட்ட உராய்வு f = சுவரின் தள்ளுவிசை N_w","s6b":"அடியைப் பொறுத்துத் திருப்புத்திறன்: N_w × {L} sin {a}° = {W} × ({L} ÷ 2) cos {a}°","s6c":"μ ≥ f ÷ N_g = N_w ÷ {W}",
  "t5":"திண்மப் பொருளின் சமநிலைக்கு இரு நிபந்தனைகள்: நிகர விசை சுழி (அது நகரத் தொடங்காது), எந்தப் புள்ளி பற்றியும் நிகர திருப்பு விசை சுழி (அது சுழலத் தொடங்காது). இங்கு திருப்புத்திறன்கள் {M1}, {M2} N·m; விசைகளின் கூட்டல் சுழியாக ஆதாரப்புள்ளி விசை தருகிறது.",
  "q5":"{L} m நீளமும் {W} N எடையும் கொண்ட சீரான பலகை இரு முனைகளிலும் தாங்கிகளில் உள்ளது. {P} N எடையுள்ளவர் இடது முனையிலிருந்து {x} m இல் நிற்கிறார். ஒவ்வொரு தாங்கியின் மீதான விசையைக் காண்க.",
  "s5a":"இடது தாங்கி பற்றிய திருப்பு விசைகள்: R_B × {L} = {W} × {h} + {P} × {x}",
  "s5b":"விசைகள்: R_A + R_B = {W} + {P}",
  "name":"திருப்புத்திறனும் நெம்புகோல்களும்",
  "fsub":"திருப்புத்திறன் = விசை × ஆதாரப் புள்ளியிலிருந்து செங்குத்துத் தொலைவு (N·m) · இரு பக்கத் திருப்புத்திறன்களும் சமமானால் சமநிலை",
  "idea":"விசை ஆதாரப் புள்ளியிலிருந்து எவ்வளவு தொலைவில் செயல்படுகிறதோ அவ்வளவு அதிகமாகத் திருப்பும். இரு பக்கத் திருப்புத்திறன்களும் சமமாகும்போது நெம்புகோல் சமநிலையில் இருக்கும்: F₁ × d₁ = F₂ × d₂ (திருப்புத்திறன் தத்துவம்).",
  "p.F1":"திறன் F₁","p.d1":"திறன் தொலைவு d₁","p.F2":"பளு F₂","p.d2":"பளு தொலைவு d₂",
  "ex.seesaw":"⚖️ பூங்காவில் சீசா","ex.spanner":"🔧 இறுக்கமான நட்டில் ஸ்பேனர்","ex.barrow":"🛒 மணல் தள்ளுவண்டி","ex.door":"🚪 கதவை எங்கே தள்ள வேண்டும்",
  "seesaw.e":"குழந்தை A","seesaw.l":"குழந்தை B","seesaw.w1":"A பக்கம் கீழே இறங்குகிறது","seesaw.w2":"B பக்கம் கீழே இறங்குகிறது",
  "spanner.e":"ஸ்பேனர் மீது தள்ளுதல்","spanner.l":"நட்டின் பிடிப்பு","spanner.w1":"நட்டு திரும்புகிறது","spanner.w2":"நட்டு திரும்பவில்லை",
  "barrow.e":"கைப்பிடியில் தூக்கும் விசை","barrow.l":"மணல் பளு","barrow.w1":"கைப்பிடிகள் மேலே எழுகின்றன","barrow.w2":"கைப்பிடிகள் தாழ்கின்றன: இன்னும் பலமாகத் தூக்குங்கள்",
  "door.e":"கதவின் மீது தள்ளுதல்","door.l":"கதவு மூடியின் இழுப்பு","door.w1":"கதவு திறக்கிறது","door.w2":"கதவு மூடியே இருக்கிறது",
  "v.M1":"திறனின் திருப்புத்திறன் M₁","v.M2":"பளுவின் திருப்புத்திறன் M₂","v.st":"என்ன நடக்கிறது","v.Fb":"சரியாகச் சமன் செய்யும் திறன் (M₂ ÷ d₁)",
  "t1":"திருப்புத்திறன் = விசை × ஆதாரப் புள்ளியிலிருந்து தொலைவு: M₁ = {F1} × {d1} = {M1} N·m, M₂ = {F2} × {d2} = {M2} N·m.",
  "t2":"பெரிய திருப்புத்திறன் வெல்லும்: {w}. சமன் செய்ய {d1} m இல் திறன் F₁ = M₂ ÷ d₁ = {Fb} N ஆக இருக்க வேண்டும்.",
  "t2b":"M₁ = M₂, எனவே சமநிலை: F₁ × d₁ = F₂ × d₂ (திருப்புத்திறன் தத்துவம்).",
  "t3.seesaw":"கேளுங்கள்: சீசாவில் சிறு குழந்தை ஒரு பெரியவரை எப்படிச் சமன் செய்ய முடியும்?",
  "t3.spanner":"கேளுங்கள்: நட்டு அசையவில்லை. இன்னும் பலமாகத் தள்ளலாமா, அல்லது ஸ்பேனரை நட்டிலிருந்து இன்னும் தொலைவில் பிடிக்கலாமா?",
  "t3.barrow":"கேளுங்கள்: பளுவைச் சக்கரத்தின் அருகே ஏன் வைக்கிறார்கள், கைப்பிடியின் அருகே ஏன் இல்லை?",
  "t3.door":"கேளுங்கள்: கைப்பிடி கீல்களிலிருந்து தொலைவான பக்கத்தில் ஏன் உள்ளது? கீல்களின் அருகே கதவைத் தள்ளிப் பாருங்கள்.",
  "t4.seesaw":"திருப்புத்திறன்கள் சமமாக இருக்க, எடை குறைந்த குழந்தை இன்னும் தொலைவில் அமர்ந்தால் போதும்: இங்கே ஆதாரத்திலிருந்து {db} m இல் B ஐச் சமன் செய்யும்.",
  "t4.spanner":"நீளமான ஸ்பேனர், கைப்பிடி மேல் குழாய், அல்லது முனையருகே தள்ளுதல்: அதே விசையில் பெரிய திருப்புத்திறன் தரும்.",
  "t4.barrow":"சக்கரமே ஆதாரப் புள்ளி. பளு அதன் அருகே, நீங்கள் தொலைவில் தூக்குகிறீர்கள், எனவே {F1} N விசை {F2} N ஐத் தாங்குகிறது.",
  "t4.door":"கைப்பிடியில் ({d1} m தொலைவு) தள்ள {Fb} N போதும். கீல்களின் அருகே பல மடங்கு அதிக விசை தேவை.",
  "q1":"பலகையில்: {F1} N {e} ஆதாரப் புள்ளியிலிருந்து {d1} m தொலைவில் செயல்படுகிறது; {F2} N {l} எதிர்த் திருப்பு திசையில் {d2} m தொலைவில் செயல்படுகிறது. இரு திருப்புத்திறன்களையும் காண்க. எவ்வளவு திறன் சரியாகச் சமன் செய்யும்?",
  "q2":"{m1} kg குழந்தை சீசாவின் நடுவிலிருந்து {d} m தொலைவில் அமர்ந்துள்ளது. சமன் செய்ய {m2} kg குழந்தை எங்கே அமர வேண்டும்?",
  "q3":"{d} cm நீள ஸ்பேனரின் முனையில் {F} N விசையால் தள்ளுகிறீர்கள். நட்டுக்கு எவ்வளவு திருப்புத்திறன் கிடைக்கும்?",
  "q4":"தள்ளுவண்டியில் {W} N மணல் உள்ளது; அதன் மையம் சக்கரத்திலிருந்து {a} m தொலைவில். கைப்பிடிகள் சக்கரத்திலிருந்து {b} m தொலைவில். அதைத் தாங்க மேல்நோக்கி எவ்வளவு விசை தேவை?",
  "und.m":"நிறை {m} kg → எடை {F} N","und.M":"{M} N·m தேவை → F₂ = {F} N",
  "c.bal":"சமநிலை"
 },
 kn:{
  "sw.seesaw":"ಇಬ್ಬರು ಮಕ್ಕಳು ಸೀ-ಸಾ ಮೇಲೆ ಕುಳಿತಿದ್ದಾರೆ. ಮಗು A ಮಧ್ಯದಿಂದ {d1} m ನಲ್ಲಿ {F1} N (ನ್ಯೂಟನ್: ಎಷ್ಟು ಬಲವಾಗಿ) ಬಲದಿಂದ ಕೆಳಗೆ ಒತ್ತುತ್ತದೆ; ಮಗು B ಇನ್ನೊಂದು ಬದಿಯಲ್ಲಿ {d2} m ನಲ್ಲಿ {F2} N ಬಲದಿಂದ ಕೆಳಗೆ ಒತ್ತುತ್ತದೆ.","sw.spanner":"ನೀವು ನಟ್‌ನಿಂದ {d1} m ನಲ್ಲಿ ಸ್ಪ್ಯಾನರ್ ಅನ್ನು {F1} N (ನ್ಯೂಟನ್: ಎಷ್ಟು ಬಲವಾಗಿ) ಬಲದಿಂದ ತಳ್ಳುತ್ತೀರಿ. ಬಿಗಿಯಾದ ನಟ್ {d2} m ನಲ್ಲಿ {F2} N ಬಲದಿಂದ ತಡೆಯುತ್ತದೆ.","sw.barrow":"ನೀವು ಚಕ್ರದಿಂದ {d1} m ದೂರದಲ್ಲಿ ಹಿಡಿಕೆಗಳಲ್ಲಿ ಕೈಗಾಡಿಯನ್ನು {F1} N (ನ್ಯೂಟನ್: ಎಷ್ಟು ಬಲವಾಗಿ) ಬಲದಿಂದ ಎತ್ತುತ್ತೀರಿ. ಮರಳು ಚಕ್ರದಿಂದ {d2} m ನಲ್ಲಿ {F2} N ಬಲದಿಂದ ಕೆಳಗೆ ಒತ್ತುತ್ತದೆ.","sw.door":"ನೀವು ಕೀಲುಗಳಿಂದ {d1} m ನಲ್ಲಿ ಬಾಗಿಲನ್ನು {F1} N (ನ್ಯೂಟನ್: ಎಷ್ಟು ಬಲವಾಗಿ) ಬಲದಿಂದ ತಳ್ಳುತ್ತೀರಿ. ಡೋರ್ ಕ್ಲೋಸರ್ {d2} m ನಲ್ಲಿ {F2} N ಬಲದಿಂದ ಹಿಂದಕ್ಕೆ ಎಳೆಯುತ್ತದೆ.","sw.idea":"<b>ಆಧಾರ ಬಿಂದು</b> ಎಂದರೆ ವಸ್ತು ತಿರುಗುವ ಬಿಂದು. ಬಲ ಆಧಾರ ಬಿಂದುವಿನಿಂದ ಎಷ್ಟು ದೂರವಿದೆಯೋ ಅಷ್ಟು ಹೆಚ್ಚು ತಿರುಗಿಸುತ್ತದೆ. ಅದರ ತಿರುಗಿಸುವ ಶಕ್ತಿ, ಅಂದರೆ <b>ಭ್ರಾಮಕ</b>, = ಬಲ × ದೂರ.","sw.calc":"{E}: {F1} × {d1} = <b>{M1} N·m</b> (ನ್ಯೂಟನ್-ಮೀಟರ್). {L}: {F2} × {d2} = <b>{M2} N·m</b>.","sw.wins":"ದೊಡ್ಡ ತಿರುಗಿಸುವ ಶಕ್ತಿ ಗೆಲ್ಲುತ್ತದೆ, ಆದ್ದರಿಂದ {w}. ಸರಿಯಾಗಿ ಸಮತೋಲನಕ್ಕೆ {d1} m ನಲ್ಲಿನ ಬಲ {M2} ÷ {d1} = {Fb} N ಆಗಿರಬೇಕು.","sw.bal":"ಎರಡೂ ತಿರುಗಿಸುವ ಶಕ್ತಿಗಳು ಸಮ, ಆದ್ದರಿಂದ ಅದು <b>ಸಮತೋಲನದಲ್ಲಿದೆ</b>: ಯಾವುದೂ ತಿರುಗುವುದಿಲ್ಲ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಯತ್ನದ ದೂರದ ಸ್ಲೈಡರ್ ಅನ್ನು ಇನ್ನೂ ಹೊರಕ್ಕೆ ಸರಿಸಿ, ದೃಶ್ಯದಲ್ಲಿನ ಬಣ್ಣದ \"ಏನಾಗುತ್ತದೆ\" ಗುರುತು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "t6":"ಪೂರ್ಣ ಸಮತೋಲನಕ್ಕೆ (ಸ್ಥಿತಿಶಾಸ್ತ್ರ) ಎರಡು ಷರತ್ತುಗಳು: ಫಲಿತ ಬಲ ಶೂನ್ಯ (ಇಲ್ಲಿ ಆಧಾರ {R} N ನಿಂದ ಮೇಲಕ್ಕೆ ತಳ್ಳುತ್ತದೆ, ಭಾರಗಳ ಮೊತ್ತ) ಮತ್ತು ಯಾವುದೇ ಬಿಂದುವಿನ ಸುತ್ತ ಫಲಿತ ಭ್ರಾಮಕ ಶೂನ್ಯ. ಅಜ್ಞಾತ ಬಲವಿರುವ ಬಿಂದುವಿನ ಸುತ್ತ ಭ್ರಾಮಕ ತೆಗೆದುಕೊಂಡರೆ ಅದು ಸಮೀಕರಣದಿಂದ ಹೊರಹೋಗುತ್ತದೆ.","q6":"{L} m ಉದ್ದ, {W} N ತೂಕದ ಏಕರೂಪ ಏಣಿ ನಯವಾದ ಗೋಡೆಗೆ ಒರಗಿ ನೆಲದೊಂದಿಗೆ {a}° ಮಾಡುತ್ತದೆ. ಗೋಡೆಯ ತಳ್ಳುವಿಕೆ, ನೆಲದಲ್ಲಿ ಘರ್ಷಣೆ ಮತ್ತು ಲಂಬ ಬಲ, ಹಾಗೂ ಬೇಕಾದ ಕನಿಷ್ಠ ಘರ್ಷಣಾ ಗುಣಾಂಕ ಕಂಡುಹಿಡಿಯಿರಿ.","s6a":"ಬಲಗಳು: ಲಂಬವಾಗಿ N_g = W = {W} N; ಅಡ್ಡವಾಗಿ ಘರ್ಷಣೆ f = ಗೋಡೆಯ ತಳ್ಳುವಿಕೆ N_w","s6b":"ಪಾದದ ಸುತ್ತ ಭ್ರಾಮಕಗಳು: N_w × {L} sin {a}° = {W} × ({L} ÷ 2) cos {a}°","s6c":"μ ≥ f ÷ N_g = N_w ÷ {W}",
  "t5":"ದೃಢ ಕಾಯದ ಸಮತೋಲನಕ್ಕೆ ಎರಡು ಷರತ್ತುಗಳು: ನಿವ್ವಳ ಬಲ ಶೂನ್ಯ (ಅದು ಸರಿಯಲು ಆರಂಭಿಸದು), ಯಾವುದೇ ಬಿಂದುವಿನ ಸುತ್ತ ನಿವ್ವಳ ಟಾರ್ಕ್ ಶೂನ್ಯ (ಅದು ತಿರುಗಲು ಆರಂಭಿಸದು). ಇಲ್ಲಿ ಭ್ರಾಮಕಗಳು {M1} ಮತ್ತು {M2} N·m; ಬಲಗಳ ಮೊತ್ತ ಶೂನ್ಯವಾಗುವಂತೆ ಆಧಾರಬಿಂದು ಬಲ ನೀಡುತ್ತದೆ.",
  "q5":"{L} m ಉದ್ದ, {W} N ತೂಕದ ಏಕರೂಪ ಹಲಗೆ ತನ್ನ ಎರಡು ತುದಿಗಳಲ್ಲಿ ಆಧಾರಗಳ ಮೇಲಿದೆ. {P} N ತೂಕದ ವ್ಯಕ್ತಿ ಎಡ ತುದಿಯಿಂದ {x} m ನಲ್ಲಿ ನಿಂತಿದ್ದಾನೆ. ಪ್ರತಿ ಆಧಾರದ ಮೇಲಿನ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5a":"ಎಡ ಆಧಾರದ ಸುತ್ತ ಟಾರ್ಕ್‌ಗಳು: R_B × {L} = {W} × {h} + {P} × {x}",
  "s5b":"ಬಲಗಳು: R_A + R_B = {W} + {P}",
  "name":"ಬಲದ ಭ್ರಾಮಕ ಮತ್ತು ಸನ್ನೆಗಳು",
  "fsub":"ಭ್ರಾಮಕ = ಬಲ × ಆಧಾರ ಬಿಂದುವಿನಿಂದ ಲಂಬ ದೂರ (N·m) · ಎರಡೂ ಬದಿಯ ಭ್ರಾಮಕಗಳು ಸಮವಾದರೆ ಸಮತೋಲನ",
  "idea":"ಬಲ ಆಧಾರ ಬಿಂದುವಿನಿಂದ ಎಷ್ಟು ದೂರದಲ್ಲಿ ವರ್ತಿಸುತ್ತದೋ ಅಷ್ಟು ಹೆಚ್ಚು ತಿರುಗಿಸುತ್ತದೆ. ಎರಡೂ ಬದಿಯ ಭ್ರಾಮಕಗಳು ಸಮವಾದಾಗ ಸನ್ನೆ ಸಮತೋಲನದಲ್ಲಿರುತ್ತದೆ: F₁ × d₁ = F₂ × d₂ (ಭ್ರಾಮಕಗಳ ತತ್ವ).",
  "p.F1":"ಯತ್ನ F₁","p.d1":"ಯತ್ನದ ದೂರ d₁","p.F2":"ಹೊರೆ F₂","p.d2":"ಹೊರೆಯ ದೂರ d₂",
  "ex.seesaw":"⚖️ ಉದ್ಯಾನದಲ್ಲಿ ಸೀ-ಸಾ","ex.spanner":"🔧 ಬಿಗಿಯಾದ ನಟ್ ಮೇಲೆ ಸ್ಪ್ಯಾನರ್","ex.barrow":"🛒 ಮರಳಿನ ಕೈಗಾಡಿ","ex.door":"🚪 ಬಾಗಿಲನ್ನು ಎಲ್ಲಿ ತಳ್ಳಬೇಕು",
  "seesaw.e":"ಮಗು A","seesaw.l":"ಮಗು B","seesaw.w1":"A ಬದಿ ಕೆಳಗೆ ಇಳಿಯುತ್ತದೆ","seesaw.w2":"B ಬದಿ ಕೆಳಗೆ ಇಳಿಯುತ್ತದೆ",
  "spanner.e":"ಸ್ಪ್ಯಾನರ್ ಮೇಲಿನ ತಳ್ಳುವಿಕೆ","spanner.l":"ನಟ್‌ನ ಹಿಡಿತ","spanner.w1":"ನಟ್ ತಿರುಗುತ್ತದೆ","spanner.w2":"ನಟ್ ತಿರುಗುವುದಿಲ್ಲ",
  "barrow.e":"ಹಿಡಿಕೆಗಳಲ್ಲಿ ಎತ್ತುವ ಬಲ","barrow.l":"ಮರಳಿನ ಹೊರೆ","barrow.w1":"ಹಿಡಿಕೆಗಳು ಮೇಲೇರುತ್ತವೆ","barrow.w2":"ಹಿಡಿಕೆಗಳು ಕೆಳಗಿಳಿಯುತ್ತವೆ: ಇನ್ನೂ ಬಲವಾಗಿ ಎತ್ತಿ",
  "door.e":"ಬಾಗಿಲಿನ ಮೇಲಿನ ತಳ್ಳುವಿಕೆ","door.l":"ಡೋರ್ ಕ್ಲೋಸರ್‌ನ ಎಳೆತ","door.w1":"ಬಾಗಿಲು ತೆರೆಯುತ್ತದೆ","door.w2":"ಬಾಗಿಲು ಮುಚ್ಚಿಯೇ ಇರುತ್ತದೆ",
  "v.M1":"ಯತ್ನದ ಭ್ರಾಮಕ M₁","v.M2":"ಹೊರೆಯ ಭ್ರಾಮಕ M₂","v.st":"ಏನಾಗುತ್ತದೆ","v.Fb":"ಸರಿಯಾಗಿ ಸಮತೋಲನಗೊಳಿಸುವ ಯತ್ನ (M₂ ÷ d₁)",
  "t1":"ಭ್ರಾಮಕ = ಬಲ × ಆಧಾರ ಬಿಂದುವಿನಿಂದ ದೂರ: M₁ = {F1} × {d1} = {M1} N·m ಮತ್ತು M₂ = {F2} × {d2} = {M2} N·m.",
  "t2":"ದೊಡ್ಡ ಭ್ರಾಮಕ ಗೆಲ್ಲುತ್ತದೆ: {w}. ಸಮತೋಲನಕ್ಕೆ {d1} m ನಲ್ಲಿ ಯತ್ನ F₁ = M₂ ÷ d₁ = {Fb} N ಇರಬೇಕು.",
  "t2b":"M₁ = M₂, ಆದ್ದರಿಂದ ಸಮತೋಲನ: F₁ × d₁ = F₂ × d₂ (ಭ್ರಾಮಕಗಳ ತತ್ವ).",
  "t3.seesaw":"ಕೇಳಿ: ಸೀ-ಸಾದಲ್ಲಿ ಚಿಕ್ಕ ಮಗು ದೊಡ್ಡವರನ್ನು ಹೇಗೆ ಸಮತೋಲನಗೊಳಿಸಬಹುದು?",
  "t3.spanner":"ಕೇಳಿ: ನಟ್ ಅಲುಗಾಡುತ್ತಿಲ್ಲ. ಇನ್ನೂ ಬಲವಾಗಿ ತಳ್ಳಬೇಕೇ, ಅಥವಾ ಸ್ಪ್ಯಾನರನ್ನು ನಟ್‌ನಿಂದ ಇನ್ನೂ ದೂರ ಹಿಡಿಯಬೇಕೇ?",
  "t3.barrow":"ಕೇಳಿ: ಹೊರೆಯನ್ನು ಚಕ್ರದ ಹತ್ತಿರ ಏಕೆ ಇಡುತ್ತಾರೆ, ಹಿಡಿಕೆಗಳ ಹತ್ತಿರ ಏಕಿಲ್ಲ?",
  "t3.door":"ಕೇಳಿ: ಹಿಡಿಕೆ ಕೀಲುಗಳಿಂದ ದೂರದ ಬದಿಯಲ್ಲಿ ಏಕಿದೆ? ಕೀಲುಗಳ ಹತ್ತಿರ ಬಾಗಿಲನ್ನು ತಳ್ಳಿ ನೋಡಿ.",
  "t4.seesaw":"ಭ್ರಾಮಕಗಳು ಸಮವಾಗಿರಲು ಹಗುರ ಮಗು ಇನ್ನೂ ದೂರ ಕುಳಿತರೆ ಸಾಕು: ಇಲ್ಲಿ ಆಧಾರದಿಂದ {db} m ನಲ್ಲಿ B ಯನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ.",
  "t4.spanner":"ಉದ್ದವಾದ ಸ್ಪ್ಯಾನರ್, ಹಿಡಿಕೆಯ ಮೇಲೆ ಕೊಳವೆ, ಅಥವಾ ತುದಿಯ ಹತ್ತಿರ ತಳ್ಳುವುದು: ಅದೇ ಬಲದಿಂದ ದೊಡ್ಡ ಭ್ರಾಮಕ ನೀಡುತ್ತವೆ.",
  "t4.barrow":"ಚಕ್ರವೇ ಆಧಾರ ಬಿಂದು. ಹೊರೆ ಅದರ ಹತ್ತಿರ, ನೀವು ದೂರದಿಂದ ಎತ್ತುತ್ತೀರಿ, ಆದ್ದರಿಂದ {F1} N ಬಲ {F2} N ಅನ್ನು ಹಿಡಿದಿಡುತ್ತದೆ.",
  "t4.door":"ಹಿಡಿಕೆಯಲ್ಲಿ ({d1} m ದೂರ) ತಳ್ಳಲು {Fb} N ಸಾಕು. ಕೀಲುಗಳ ಹತ್ತಿರ ಹಲವು ಪಟ್ಟು ಹೆಚ್ಚು ಬಲ ಬೇಕು.",
  "q1":"ಫಲಕದಲ್ಲಿ: {F1} N {e} ಆಧಾರ ಬಿಂದುವಿನಿಂದ {d1} m ದೂರದಲ್ಲಿ ವರ್ತಿಸುತ್ತದೆ; {F2} N {l} ವಿರುದ್ಧ ತಿರುಗುವ ದಿಕ್ಕಿನಲ್ಲಿ {d2} m ದೂರದಲ್ಲಿ ವರ್ತಿಸುತ್ತದೆ. ಎರಡೂ ಭ್ರಾಮಕಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ. ಎಷ್ಟು ಯತ್ನ ಸರಿಯಾಗಿ ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ?",
  "q2":"{m1} kg ಮಗು ಸೀ-ಸಾದ ಮಧ್ಯದಿಂದ {d} m ದೂರದಲ್ಲಿ ಕುಳಿತಿದೆ. ಸಮತೋಲನಕ್ಕೆ {m2} kg ಮಗು ಎಲ್ಲಿ ಕುಳಿತುಕೊಳ್ಳಬೇಕು?",
  "q3":"{d} cm ಉದ್ದದ ಸ್ಪ್ಯಾನರ್‌ನ ತುದಿಯಲ್ಲಿ {F} N ಬಲದಿಂದ ತಳ್ಳುತ್ತೀರಿ. ನಟ್‌ಗೆ ಎಷ್ಟು ಭ್ರಾಮಕ ಸಿಗುತ್ತದೆ?",
  "q4":"ಕೈಗಾಡಿಯಲ್ಲಿ {W} N ಮರಳಿದೆ; ಅದರ ಕೇಂದ್ರ ಚಕ್ರದಿಂದ {a} m ದೂರದಲ್ಲಿದೆ. ಹಿಡಿಕೆಗಳು ಚಕ್ರದಿಂದ {b} m ದೂರದಲ್ಲಿವೆ. ಅದನ್ನು ಹಿಡಿದಿಡಲು ಮೇಲ್ಮುಖವಾಗಿ ಎಷ್ಟು ಬಲ ಬೇಕು?",
  "und.m":"ದ್ರವ್ಯರಾಶಿ {m} kg → ತೂಕ {F} N","und.M":"{M} N·m ಬೇಕು → F₂ = {F} N",
  "c.bal":"ಸಮತೋಲನ"
 }
},
kw:{
  en:{law:["moments","moment of","turning moment","torque","lever","pivot","fulcrum","principle of moments","turning effect","clockwise","newton metre","newton meter"],
    ex:{seesaw:["see-saw","seesaw","see saw","teeter"],spanner:["spanner","wrench","tight nut","bolt"],barrow:["wheelbarrow","barrow"],door:["door","hinge"]},
    param:{F1:["effort"],d1:["distance"],F2:["load"]},mb:["see-saw","seesaw","spanner","wrench","wheelbarrow","hinge","door closer","pivot","lever"],load:["load","sand","bricks","cement","closer","luggage"]},
  es:{law:["momento de","momentos","torque","palanca","punto de apoyo","fulcro","pivote","ley de la palanca"],
    ex:{seesaw:["subibaja","sube y baja","balancín"],spanner:["llave inglesa","llave de tuercas","tuerca","perno"],barrow:["carretilla"],door:["puerta","bisagra"]},
    param:{F1:["esfuerzo"],d1:["distancia"],F2:["carga"]},mb:["subibaja","balancín","llave inglesa","carretilla","bisagra","palanca","punto de apoyo"],load:["carga","arena","ladrillos","cierrapuertas"]},
  hi:{law:["आघूर्ण","उत्तोलक","आलंब","घूर्णन प्रभाव","आघूर्णों का सिद्धांत"],
    ex:{seesaw:["सी-सॉ","सीसॉ","सी सॉ","ढेंकी"],spanner:["पाना","स्पैनर","रिंच"],barrow:["ठेला","ठेले","हाथ गाड़ी","व्हीलबैरो"],door:["दरवाज़","दरवाज","कब्ज़","कब्ज"]},
    param:{F1:["आयास"],d1:["दूरी"],F2:["भार"]},mb:["सी-सॉ","पाना","स्पैनर","ठेला","ठेले","कब्ज़","कब्ज","आलंब","उत्तोलक"],load:["भार","रेत","ईंट","सीमेंट","क्लोज़र"]},
  te:{law:["భ్రామక","మీటలు","మీట సూత్ర","ఆధార బిందువు","టార్క్"],
    ex:{seesaw:["సీ-సా","సీ సా","ఊగుడు బల్ల"],spanner:["స్పానర","రెంచ","నట్ "],barrow:["తోపుడు బండి","చక్రాల బండి","వీల్బారో"],door:["తలుపు","బందు"]},
    param:{F1:["యత్నం"],d1:["దూరం"],F2:["భారం"]},mb:["సీ-సా","స్పానర","తోపుడు బండి","తలుపు","బందు","ఆధార బిందువు","భ్రామక"],load:["భారం","ఇసుక","ఇటుక","సిమెంట","క్లోజర"]},
  ta:{law:["திருப்புத்திறன்","திருப்பு விசை","நெம்புகோல்","ஆதாரப் புள்ளி","சுழற்சி விளைவு"],
    ex:{seesaw:["சீசா","ஏற்ற இறக்கப் பலகை"],spanner:["ஸ்பேனர","திருகுச் சாவி","நட்டு"],barrow:["தள்ளுவண்டி","ஒற்றைச் சக்கர","கைப்பிடிகள"],door:["கதவு","கதவை","கீலிலிருந்து","கீல்கள"]},
    param:{F1:["திறன்"],d1:["தொலைவு"],F2:["பளு"]},mb:["சீசா","ஸ்பேனர","தள்ளுவண்டி","கதவை","கீலிலிருந்து","ஆதாரப் புள்ளி","நெம்புகோல்"],load:["பளு","மணல","செங்கல","சிமெண்ட"]},
  kn:{law:["ಭ್ರಾಮಕ","ಸನ್ನೆ","ಆಧಾರ ಬಿಂದು","ಟಾರ್ಕ್","ಭ್ರಾಮಕಗಳ ತತ್ವ"],
    ex:{seesaw:["ಸೀ-ಸಾ","ಸೀಸಾ","ಜೀಕು"],spanner:["ಸ್ಪ್ಯಾನರ","ಸ್ಪಾನರ","ನಟ್"],barrow:["ಕೈಗಾಡಿ","ತಳ್ಳುಗಾಡಿ","ಚಕ್ರದ ಗಾಡಿ"],door:["ಬಾಗಿಲ","ಕೀಲಿನಿಂದ","ಕೀಲುಗಳ"]},
    param:{F1:["ಯತ್ನ"],d1:["ದೂರ"],F2:["ಹೊರೆ"]},mb:["ಸೀ-ಸಾ","ಸ್ಪ್ಯಾನರ","ಕೈಗಾಡಿ","ಬಾಗಿಲ","ಕೀಲಿನಿಂದ","ಆಧಾರ ಬಿಂದು","ಸನ್ನೆ"],load:["ಹೊರೆ","ಮರಳು","ಇಟ್ಟಿಗೆ","ಸಿಮೆಂಟ"]}
}
});
})(window.TB);
