// Bones, Joints & Muscles (levers in the body) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. General education only. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='muscles', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const G=9.8;
const CM=/(\d+(?:\.\d+)?)\s*(cm\b|centímetros?|cms?\b|सेमी|सेंटीमीटर|సెం\.?\s?మీ|సెంటీమీటర|செ\.?\s?மீ|சென்டிமீட்டர|ಸೆಂ\.?\s?ಮೀ|ಸೆಂಟಿಮೀಟರ)/gi;
const cls=(ex,p)=>ex.id==='nod'?1:(p.a<p.b?2:3);   // same side of the joint: load nearer = class 2, effort nearer = class 3
const MD=['🦴','🔬'];
TB.topic({
id:ID, subj:'bio', ord:31, short:'F × b = W × a',
hint:[],
route:[{re:'biceps|triceps|quadriceps|achilles|skeleton|bíceps|cuádriceps|esqueleto', kw:'mus', s:10},{kw:'sfw',s:12}],   // muscle / joint / body-part words beat Moments' see-saw and lever words
formula:'F × b = W × a',
params:{ md:{l:'p.md',choice:MD}, W:{l:'p.W',u:'N',min:1,max:800,step:1,kind:'force'}, a:{l:'p.a',u:'cm',min:1,max:100,step:0.5}, b:{l:'p.b',u:'cm',min:1,max:50,step:0.5} },
examples:[
  {id:'bag',set:{md:'🦴',W:50,a:35,b:4},big:false},
  {id:'tiptoe',set:{md:'🦴',W:600,a:12,b:17},big:true},
  {id:'nod',set:{md:'🦴',W:50,a:3,b:5},big:true},
  {id:'kick',set:{md:'🦴',W:40,a:40,b:5},big:false}
],
calc(p){ const F=p.W*p.a/p.b; return {F,ma:p.b/p.a,k:p.a/p.b,sar:p.md===MD[1]}; },
vals(p,r,ex){ const n=cls(ex,p); return [[tx('p.md'),tx(r.sar?'m.1':'m.0')],[tx('p.W'),fmt(p.W)+' N'],[tx('p.a'),fmt(p.a)+' cm'],[tx('p.b'),fmt(p.b)+' cm'],[tx('v.F'),fmt(r.F)+' N'],[tx('v.ma'),fmt(r.ma,2)],[tx('v.cls'),tx('c.cls',{n})]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simple(p,r,ex){ const j=tx(ex.id+'.joint'), W=fmt(p.W), a=fmt(p.a), b=fmt(p.b), F=fmt(r.F), out=[];
  const S={bag:['a bag in your hand','biceps (upper-arm muscle)'],tiptoe:['your body weight','calf muscle'],nod:['your head','neck muscles'],kick:['your lower leg and foot','quadriceps (front thigh muscle)']}[ex.id]||['the load','muscle'];
  out.push(`The load is ${S[0]}: ${W} N (newtons: how hard gravity pulls it), ${a} cm from the ${j}. The ${S[1]} ${ex.id==='nod'?'pull':'pulls'} ${b} cm from the ${j}.`);
  out.push(`Bones work like a <b>see-saw</b> (a lever): the joint is the pivot. To balance, force × distance from the pivot must be equal for the muscle and the load.`);
  out.push(`Load: ${W} × ${a} = ${fmt(p.W*p.a)}. So muscle force = ${fmt(p.W*p.a)} ÷ ${b} = <b>${F} N</b>.`);
  if(Math.abs(r.F-p.W)<1e-9) out.push('Both distances are equal, so the muscle pulls exactly as hard as the load.');
  else if(r.F>p.W) out.push(`The muscle pulls ${fmt(r.k,2)} times harder than the load, because it is attached so close to the ${j}. The good side: a small squeeze moves the ${ex.id==='tiptoe'?'body':'load'} far and fast.`);
  else out.push(`Here the muscle is further from the ${j} than the load, so it needs <b>less</b> force than the load: ${F} N instead of ${W} N.`);
  out.push(r.sar?'Try it: switch the view to 🦴 to see the lever, then move the "effort arm b" slider.':'Try it: raise the "effort arm b" slider and watch the blue muscle force F shrink.');
  return out; },
talk(p,r,ex){ const n=cls(ex,p), j=tx(ex.id+'.joint');
  return [tx('t1',{j,b:fmt(p.b),W:fmt(p.W),a:fmt(p.a),F:fmt(r.F)}),tx('t2.c'+n,{j,ma:fmt(r.ma,2),k:fmt(r.k,2)}),tx('t3.'+ex.id),tx('t4'),tx(r.sar?'t5.1':'t5.0',{F:fmt(r.F)}),tx('t6'),tx('t7'),tx('t8')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky);
  const id=ex.id, done=t>=999, n=cls(ex,p), ang=(ex.id==='tiptoe'?0.28:0)+(done?0:Math.sin(t*1.3)*0.1), skin='#e0a878', bone='#eceff1';
  c.fillStyle=THEME.panel; rr(c,20,30,610,490,18); c.fill();
  if(r.sar){ // ---- sliding filaments: one sarcomere contracting, and where it sits inside a muscle
    const cx=325, hl=done?185:217+33*Math.cos(t*1.6), xL=cx-hl, xR=cx+hl, Ls=2.5*hl/250;
    label(c,tx('c.sarc',{L:fmt(Ls,2)}),cx,56,THEME.gold,15);
    c.fillStyle='rgba(239,154,154,0.18)'; c.fillRect(xL,100,2*hl,200);
    c.strokeStyle='#5c6bc0'; c.lineWidth=5; for(const y of [125,175,225,275]){ c.beginPath(); c.moveTo(xL,y); c.lineTo(xL+150,y); c.moveTo(xR,y); c.lineTo(xR-150,y); c.stroke(); }
    c.strokeStyle='#c62828'; c.lineWidth=11; for(const y of [150,200,250]){ c.beginPath(); c.moveTo(cx-160,y); c.lineTo(cx+160,y); c.stroke(); }
    c.strokeStyle='#ef9a9a'; c.lineWidth=2.5; const wig=done?0:Math.sin(t*9)*3;
    for(const y of [150,200,250]) for(let x=cx-150;x<=cx+150;x+=22){ if(Math.abs(x-cx)<18) continue; const sg=x<cx?-1:1; c.beginPath(); c.moveTo(x,y-5); c.lineTo(x-sg*(7+wig),y-20); c.moveTo(x,y+5); c.lineTo(x-sg*(7+wig),y+20); c.stroke(); }
    c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(xL,100); c.lineTo(xL,300); c.moveTo(xR,100); c.lineTo(xR,300); c.stroke();
    c.lineWidth=1; c.strokeStyle=THEME.muted;
    const br=(a,b,y,key,col)=>{ c.strokeStyle=col; c.lineWidth=2; c.beginPath(); c.moveTo(a,y-6); c.lineTo(a,y); c.lineTo(b,y); c.lineTo(b,y-6); c.stroke(); label(c,tx(key),(a+b)/2,y+16,col,12); };
    br(cx-160,cx+160,322,'c.aband','#c62828'); br(xL,cx-160,322,'c.iband','#5c6bc0'); br(cx+160,xR,350,'c.iband','#5c6bc0'); br(xL+150,xR-150,378,'c.hzone',THEME.gold);
    label(c,tx('c.z'),xL,86,THEME.ink,12); label(c,tx('c.z'),xR,86,THEME.ink,12);
    label(c,tx('c.actin'),95,125,'#7986cb',12); label(c,tx('c.myosin'),cx,236,'#ef5350',12); label(c,tx('c.xb'),cx+105,165,'#ef9a9a',11);
    label(c,tx('c.ca'),cx,412,THEME.good,13);
    const hs=['c.h1','c.h2','c.h3','c.h4','c.h5'], hx=i=>70+i*128; c.font='22px '+CF; c.textAlign='center';
    hs.forEach((k,i)=>{ c.fillStyle=i===4?THEME.gold:'#e57373'; rr(c,hx(i)-34,444,68,24-i*3,8); c.fill(); label(c,tx(k),hx(i),494,i===4?THEME.gold:THEME.ink,11);
      if(i<4){ c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(hx(i)+38,456); c.lineTo(hx(i)+88,456); c.stroke(); } });
  } else {
  const reach=id==='nod'?190:300, sc=clamp(reach/Math.max(p.a,p.b),2,45);
  let x0,y0,dir; if(id==='bag'){ x0=160; y0=330; dir=1; } else if(id==='kick'){ x0=200; y0=250; dir=1; } else if(id==='tiptoe'){ x0=500; y0=430; dir=-1; } else { x0=330; y0=300; dir=1; }
  const P=d=>[x0+d*sc*Math.cos(ang)*dir, y0-d*sc*Math.sin(ang)];   // a point d cm along the bone from the joint
  const fl=clamp(r.F/8,30,150), wl=clamp(p.W/8,30,150), pulse=done?0:Math.sin(t*4)*4;
  const A=P(p.a), B=id==='nod'?P(-p.b):P(p.b);
  // ---- the body
  if(id==='bag'){
    c.strokeStyle=skin; c.lineCap='round'; c.lineWidth=30; c.beginPath(); c.moveTo(x0,110); c.lineTo(x0,y0); c.stroke();
    const end=P(Math.max(p.a,p.b)+2); c.lineWidth=24; c.beginPath(); c.moveTo(x0,y0); c.lineTo(...end); c.stroke();
    c.strokeStyle=bone; c.lineWidth=6; c.beginPath(); c.moveTo(x0,120); c.lineTo(x0,y0); c.lineTo(...P(Math.max(p.a,p.b))); c.stroke();
    c.strokeStyle='#c62828'; c.lineWidth=16+pulse; c.beginPath(); c.moveTo(x0+12,140); c.quadraticCurveTo(x0+46,(140+B[1])/2,B[0],B[1]-6); c.stroke(); c.lineCap='butt';
    c.fillStyle=skin; c.beginPath(); c.arc(A[0],A[1],16,0,7); c.fill();
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(A[0],A[1]+14); c.lineTo(A[0],A[1]+40); c.stroke();
    c.fillStyle='#1e88e5'; rr(c,A[0]-34,A[1]+40,68,58,10); c.fill(); c.fillStyle='#90caf9'; c.fillRect(A[0]-20,A[1]+54,40,8);
    label(c,tx('c.biceps'),x0+70,170,'#ef9a9a',14);
  } else if(id==='kick'){
    c.lineCap='round'; c.strokeStyle=skin; c.lineWidth=36; c.beginPath(); c.moveTo(70,120); c.lineTo(x0,y0); c.stroke();
    const end=P(Math.max(p.a,p.b)+2); c.lineWidth=26; c.beginPath(); c.moveTo(x0,y0); c.lineTo(...end); c.stroke();
    c.strokeStyle=bone; c.lineWidth=7; c.beginPath(); c.moveTo(78,128); c.lineTo(x0,y0); c.lineTo(...P(Math.max(p.a,p.b))); c.stroke();
    c.strokeStyle='#c62828'; c.lineWidth=14+pulse; c.beginPath(); c.moveTo(100,110); c.quadraticCurveTo(x0-10,y0-40,B[0],B[1]-8); c.stroke(); c.lineCap='butt';
    c.fillStyle='#fafafa'; c.beginPath(); c.arc(A[0]+34,A[1]-10,24,0,7); c.fill(); c.strokeStyle='#212121'; c.lineWidth=2; c.stroke(); c.fillStyle='#212121'; c.beginPath(); c.arc(A[0]+34,A[1]-10,8,0,7); c.fill();
    label(c,tx('c.quad'),130,80,'#ef9a9a',14);
  } else if(id==='tiptoe'){
    c.fillStyle=THEME.grid; c.fillRect(30,y0+12,590,8);
    const heel=P(Math.max(p.a,p.b)+1); c.fillStyle=skin; c.beginPath(); c.moveTo(x0+10,y0+8); c.lineTo(x0+10,y0-14); c.lineTo(A[0],A[1]-34); c.lineTo(heel[0],heel[1]-18); c.lineTo(heel[0],heel[1]+8); c.closePath(); c.fill();
    c.strokeStyle=bone; c.lineWidth=6; c.beginPath(); c.moveTo(x0,y0); c.lineTo(...heel); c.stroke();
    c.strokeStyle=skin; c.lineWidth=34; c.lineCap='round'; c.beginPath(); c.moveTo(A[0],A[1]-30); c.lineTo(A[0]+10,90); c.stroke();
    c.strokeStyle='#c62828'; c.lineWidth=18+pulse; c.beginPath(); c.moveTo(A[0]-6,120); c.quadraticCurveTo(A[0]-40,200,B[0]+4,B[1]-60); c.stroke();
    c.strokeStyle='#ffe0b2'; c.lineWidth=5; c.beginPath(); c.moveTo(B[0]+4,B[1]-60); c.lineTo(B[0],B[1]-4); c.stroke(); c.lineCap='butt';
    label(c,tx('c.calf'),A[0]-90,140,'#ef9a9a',14);
  } else {
    c.fillStyle=bone; for(let i=0;i<6;i++) rr(c,x0-16,y0+12+i*30,32,24,6), c.fill();
    c.save(); c.translate(x0,y0); c.rotate(-ang);
    c.fillStyle=skin; c.beginPath(); c.ellipse(20,-100,110,95,0,0,7); c.fill(); c.fillStyle='#4e342e'; c.beginPath(); c.ellipse(-10,-160,105,45,-0.15,Math.PI,0); c.fill();
    c.fillStyle='#212121'; c.beginPath(); c.arc(95,-110,7,0,7); c.fill(); c.strokeStyle='#8d4b3c'; c.lineWidth=3; c.beginPath(); c.moveTo(80,-55); c.lineTo(110,-55); c.stroke(); c.restore();
    c.strokeStyle='#c62828'; c.lineWidth=12+pulse; c.lineCap='round'; c.beginPath(); c.moveTo(B[0],B[1]); c.quadraticCurveTo(B[0]+10,y0+90,x0-30,y0+170); c.stroke(); c.lineCap='butt';
    label(c,tx('c.neck'),x0-150,y0+150,'#ef9a9a',14);
  }
  // ---- the lever: joint (fulcrum), load and effort
  c.fillStyle=THEME.gold; c.beginPath(); c.moveTo(x0,y0+4); c.lineTo(x0-16,y0+30); c.lineTo(x0+16,y0+30); c.closePath(); c.fill();
  { const fx=id==='tiptoe'?x0+20:id==='nod'?x0+150:x0+10, fy=id==='tiptoe'?y0+72:id==='nod'?y0+130:y0+86; label(c,tx('c.ful',{j:tx(ex.id+'.joint')}),fx,fy,THEME.gold,14); }
  arrow(c,A[0]+(id==='bag'?44:0),A[1]-(id==='tiptoe'?wl+40:0),A[0]+(id==='bag'?44:0),A[1]+(id==='tiptoe'?-40:wl),THEME.force,null,5);
  label(c,tx('c.load',{W:fmt(p.W)}),A[0]+(id==='bag'?70:30),A[1]+(id==='tiptoe'?-wl-60:wl+20),THEME.force,14);
  if(id==='nod') arrow(c,B[0],B[1],B[0],B[1]+fl,THEME.vel,null,5); else arrow(c,B[0],B[1],B[0],B[1]-fl,THEME.vel,null,5);
  label(c,tx('c.eff',{F:fmt(r.F)}),B[0]+(id==='tiptoe'?-10:id==='nod'?-30:60),B[1]+(id==='nod'?fl+20:-fl-16),THEME.vel,14);
  // arm lengths along the bone
  const dim=(d,yo,txt,col)=>{ const q=P(d); c.strokeStyle=col; c.lineWidth=2; c.setLineDash([4,4]); c.beginPath(); c.moveTo(x0,y0+yo); c.lineTo(q[0],q[1]+yo); c.stroke(); c.setLineDash([]); label(c,txt,(x0+q[0])/2,(y0+q[1])/2+yo,col,13); };
  if(id==='nod'){ dim(p.a,-26,'a = '+fmt(p.a)+' cm',THEME.force); dim(-p.b,-26,'b = '+fmt(p.b)+' cm',THEME.vel); }
  else { dim(p.a,id==='tiptoe'?36:34,'a = '+fmt(p.a)+' cm',THEME.force); dim(p.b,id==='tiptoe'?-40:58,'b = '+fmt(p.b)+' cm',THEME.vel); }
  }
  // ---- right: the lever class and the balance of moments
  const rx=650, ry=60; c.fillStyle=THEME.panel; rr(c,rx,ry,290,190,14); c.fill();
  label(c,tx('c.cls',{n}),rx+145,ry+24,THEME.gold,16);
  const by=ry+110, L=rx+30, R=rx+260; c.strokeStyle=THEME.ink; c.lineWidth=5; c.beginPath(); c.moveTo(L,by); c.lineTo(R,by); c.stroke();
  const pos=n===1?{F:0.5,E:0.1,L:0.9}:n===2?{F:0.05,L:0.45,E:0.95}:{F:0.05,E:0.4,L:0.95};
  const X=k=>L+(R-L)*pos[k];
  c.fillStyle=THEME.gold; c.beginPath(); c.moveTo(X('F'),by+3); c.lineTo(X('F')-12,by+24); c.lineTo(X('F')+12,by+24); c.closePath(); c.fill();
  arrow(c,X('L'),by-46,X('L'),by-4,THEME.force,null,4); arrow(c,X('E'),n===1?by-46:by-4,X('E'),n===1?by-4:by-46,THEME.vel,null,4);
  label(c,'▲',X('F'),by+40,THEME.gold,12); label(c,'W',X('L'),by-58,THEME.force,13); label(c,'F',X('E'),by-58,THEME.vel,13);
  label(c,tx('c.ma',{ma:fmt(r.ma,2)}),rx+145,by+66,THEME.ink,14);
  readout(c,['F × b = W × a',`F × ${fmt(p.b)} = ${fmt(p.W)} × ${fmt(p.a)}`,`F = ${fmt(r.F)} N`],rx,ry+210);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{W:fmt(p.W),a:fmt(p.a),j:tx(ex.id+'.joint'),b:fmt(p.b)}),steps:[`F × ${fmt(p.b)} = ${fmt(p.W)} × ${fmt(p.a)}`,`F = ${fmt(p.W*p.a)} ÷ ${fmt(p.b)} = ${fmt(r.F)} N`],ans:`F = ${fmt(r.F)} N`};
  const m2=pick([3,4,5,6]), a2=pick([30,35,40]), b2=pick([4,5]), W2=m2*10, F2=W2*a2/b2;
  const q2={q:tx('q2',{m:m2,a:a2,b:b2}),steps:[`W = ${m2} × 10 = ${W2} N`,`F = ${W2} × ${a2} ÷ ${b2} = ${fmt(F2)} N`],ans:`F = ${fmt(F2)} N`};
  const W3=pick([400,500,600]), a3=pick([10,12]), b3=pick([15,16,20]), F3=W3*a3/b3;
  const q3={q:tx('q3',{W:W3,a:a3,b:b3}),steps:[`F × ${b3} = ${W3} × ${a3}`,`F = ${W3*a3} ÷ ${b3} = ${fmt(F3)} N`],ans:`F = ${fmt(F3)} N`};
  const a4=pick([30,40,50]), b4=pick([3,4,5]);
  const q4={q:tx('q4',{a:a4,b:b4}),steps:[`MA = ${b4} ÷ ${a4} = ${fmt(b4/a4,2)}`,tx('s4b')],ans:`MA = ${fmt(b4/a4,2)}`};
  const a5=pick([2.4,2.6,2.8]), b5=pick([1.8,2,2.2]);
  const q5={q:tx('q5',{a:a5,b:b5}),steps:[tx('s5a'),`(${a5} − 1.6) ÷ 2 = ${fmt((a5-1.6)/2,2)} µm → (${b5} − 1.6) ÷ 2 = ${fmt((b5-1.6)/2,2)} µm`],ans:tx('a5',{x:fmt((a5-1.6)/2,2),y:fmt((b5-1.6)/2,2)})};
  const [k6,n6]=pick([['ribs',24],['arm',30],['skull',29],['spine',26],['leg',30]]);
  const q6={q:tx('q6',{part:tx('bn.'+k6)}),steps:[tx('s6a'),tx('s6b',{part:tx('bn.'+k6),n:n6,m:206-n6})],ans:tx('a6',{m:206-n6})};
  const j7=pick([0,1,2,3,4,5,6]);
  const q7={q:tx('q7',{j:tx('jt.'+j7)}),steps:[tx('s7a'),tx('ja.'+j7)],ans:tx('ja.'+j7)};
  const d8=pick([0,1,2,3,4,5]);
  const q8={q:tx('q8',{s:tx('ds.'+d8)}),steps:[tx('s8a'),tx('da.'+d8)],ans:tx('da.'+d8)};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){
  const K=x.KW, raw=x.raw, low=raw.toLowerCase();
  if(x.has(q,K.sfw||[])) setP('md',MD[1],tx('m.1'));
  const f=x.byKind('force')[0], m=x.byKind('mass')[0];
  if(f) setP('W',f.v*f.f); else if(m) setP('W',m.v*m.f*G,tx('und.m',{m:fmt(m.v*m.f),W:fmt(m.v*m.f*G)}));
  const items=[]; let mm, prev=0; CM.lastIndex=0;
  while((mm=CM.exec(raw))){ const seg=low.slice(prev,mm.index), after=low.slice(mm.index+mm[0].length,mm.index+mm[0].length+24);
    const at=(str,list,last)=>(list||[]).reduce((m,w)=>{ const i=last?str.lastIndexOf(w):str.indexOf(w); return i<0?m:last?Math.max(m,i+w.length):Math.min(m,i); },last?-1:1e9);
    const e=at(seg,K.eff,true), l=at(seg,K.ld,true), e2=at(after,K.eff,false), l2=at(after,K.ld,false);   // the cue word nearest to the number decides
    items.push({v:+mm[1],s:e>l?'b':l>e?'a':e2<l2?'b':l2<e2?'a':null}); prev=mm.index+mm[0].length;
    const n=nums.find(n=>n.v===+mm[1]&&!n.kind); if(n) n.kind='used'; }
  if(items.length===1&&!items[0].s) items[0].s='a';
  if(items.length>=2){ const [i,j]=items; if(!i.s&&!j.s){ const big=x.ex&&x.ex.big; const hi=i.v>=j.v?i:j, lo=hi===i?j:i; hi.s=big?'b':'a'; lo.s=big?'a':'b'; }
    else if(!i.s) i.s=j.s==='a'?'b':'a'; else if(!j.s) j.s=i.s==='a'?'b':'a'; else if(i.s===j.s) j.s=i.s==='a'?'b':'a'; }
  items.slice(0,2).forEach(it=>setP(it.s,it.v)); },
tests:[
  ["en","sliding filament theory: sarcomere, actin and myosin in the biceps holding a bag","bag",{"md":"🔬"}],
  ["es","teoría del filamento deslizante: sarcómero, actina y miosina del cuádriceps en una patada","kick",{"md":"🔬"}],
  ["hi","सर्पी तंतु सिद्धांत: पिंडली की पेशी में सार्कोमियर, ऐक्टिन और मायोसिन","tiptoe",{"md":"🔬"}],
  ["te","జారే తంతు సిద్ధాంతం: మోచేయి కండరంలో సార్కోమియర్, ఆక్టిన్, మయోసిన్","bag",{"md":"🔬"}],
  ["ta","நழுவும் இழைக் கொள்கை: முழங்கை தசையில் சார்கோமியர், ஆக்டின், மையோசின்","bag",{"md":"🔬"}],
  ["kn","ಜಾರುವ ತಂತು ಸಿದ್ಧಾಂತ: ಮೊಣಕೈ ಸ್ನಾಯುವಿನ ಸಾರ್ಕೋಮಿಯರ್, ಆಕ್ಟಿನ್, ಮಯೋಸಿನ್","bag",{"md":"🔬"}],
  ["en","lifting a bag: 50 N bag 35 cm from the elbow, biceps attached 4 cm from the elbow","bag",{"W":50,"a":35,"b":4}],
  ["en","standing on tiptoe: 600 N body weight 12 cm from the toes, calf muscle pulls 17 cm from the toes","tiptoe",{"W":600,"a":12,"b":17}],
  ["en","nodding the head: head weight 50 N acts 3 cm in front of the spine, neck muscles pull 5 cm behind","nod",{"W":50,"a":3,"b":5}],
  ["en","kicking a football: lower leg weight 40 N at 40 cm from the knee, quadriceps tendon 5 cm from the knee","kick",{"W":40,"a":40,"b":5}],
  ["es","levantar una mochila: 50 N a 35 cm del codo, el bíceps a 4 cm del codo","bag",{"W":50,"a":35,"b":4}],
  ["hi","पंजों के बल खड़े होना: 600 न्यूटन शरीर का भार पंजों से 12 सेमी, पिंडली की पेशी 17 सेमी","tiptoe",{"W":600,"a":12,"b":17}],
  ["te","తల ఊపడం: తల బరువు 50 న్యూటన్, వెన్నెముక నుంచి 3 సెం.మీ ముందు, మెడ కండరాలు 5 సెం.మీ వెనుక","nod",{"W":50,"a":3,"b":5}],
  ["ta","கால்பந்தை உதைத்தல்: முழங்காலிலிருந்து 40 செ.மீ இல் 40 நியூட்டன் கால் எடை, தொடைத் தசைநாண் 5 செ.மீ","kick",{"W":40,"a":40,"b":5}],
  ["kn","ಚೀಲ ಎತ್ತುವುದು: 50 ನ್ಯೂಟನ್ ಚೀಲ ಮೊಣಕೈಯಿಂದ 35 ಸೆಂ.ಮೀ, ದ್ವಿಶಿರ ಸ್ನಾಯು 4 ಸೆಂ.ಮೀ","bag",{"W":50,"a":35,"b":4}]
],
i18n:{
 en:{
  "p.md":"view","m.0":"bones as levers","m.1":"inside the muscle: sliding filaments","c.z":"Z line","c.actin":"actin (thin)","c.myosin":"myosin (thick)","c.aband":"A band","c.iband":"I band","c.hzone":"H zone","c.xb":"cross-bridges","c.sarc":"one sarcomere ≈ {L} µm","c.ca":"Ca²⁺ + ATP → myosin heads pull actin inwards","c.h1":"muscle","c.h2":"fascicle","c.h3":"muscle fibre","c.h4":"myofibril","c.h5":"sarcomere","t5.0":"The skeleton has 206 bones: the axial skeleton (80: skull, vertebral column, sternum, ribs) along the body's axis, and the appendicular skeleton (126: limbs with the pectoral and pelvic girdles). Here the muscle pulls with {F} N on one bone.","t5.1":"Sliding filament theory: a nerve signal releases Ca²⁺ inside the muscle fibre; myosin heads, powered by ATP, bind actin and pull the thin filaments towards the centre. The sarcomere shortens: the I band and H zone shrink, the A band stays the same. Many sarcomeres together give the {F} N pull.","t6":"Joints: fibrous (no movement, e.g. skull sutures), cartilaginous (slight movement, between vertebrae), synovial (free movement, with fluid): ball-and-socket (shoulder), hinge (knee), pivot (atlas–axis), gliding (carpals), saddle (base of the thumb).","t7":"Types of movement: amoeboid (white blood cells, with pseudopodia), ciliary (cilia in the windpipe and oviduct), flagellar (sperm), muscular (limbs, jaws, tongue). Red fibres (much myoglobin and mitochondria) work long and aerobically; white fibres are fast but tire: lactic acid builds up, causing muscle fatigue.","t8":"Disorders (see a doctor): myasthenia gravis (autoimmune, at the nerve–muscle junction), muscular dystrophy (genetic, muscles waste away), tetany (spasms from low Ca²⁺), arthritis (inflamed joints), osteoporosis (bones lose mass, common in old age), gout (uric acid crystals in joints).","q5":"A sarcomere shortens from {a} µm to {b} µm. The A band is 1.6 µm long. How long is each I band before and after?","s5a":"The A band (myosin) does not change; the rest of the sarcomere is shared by two I bands: I = (L − 1.6) ÷ 2","a5":"{x} µm before, {y} µm after","q6":"A school model skeleton is missing its {part}. How many bones are left?","s6a":"Adult skeleton = 206 bones (axial 80 + appendicular 126)","s6b":"{part}: {n} bones → 206 − {n} = {m}","a6":"{m} bones","bn.ribs":"ribs (12 pairs)","bn.arm":"right arm and hand","bn.skull":"skull","bn.spine":"vertebral column","bn.leg":"left leg and foot","q7":"What type of joint is found {j}?","s7a":"Ask: does it move at all? Freely, slightly or not at all? Which way can it move?","jt.0":"at the knee","jt.1":"at the shoulder","jt.2":"between the bones of the skull","jt.3":"between two vertebrae","jt.4":"between the atlas and the axis (turning the head)","jt.5":"between the carpals of the wrist","jt.6":"at the base of the thumb","ja.0":"synovial hinge joint","ja.1":"synovial ball-and-socket joint","ja.2":"fibrous joint (sutures, no movement)","ja.3":"cartilaginous joint (slight movement)","ja.4":"synovial pivot joint","ja.5":"synovial gliding joint","ja.6":"synovial saddle joint","q8":"Which disorder matches this description: {s}?","s8a":"Decide whether it affects muscles, the nerve–muscle junction, bones or joints.","ds.0":"spasms of muscles because blood calcium is low","ds.1":"uric acid crystals collect in a toe joint","ds.2":"bones become thin and break easily in old age","ds.3":"the body's antibodies attack the nerve–muscle junction","ds.4":"an inherited disease in which muscles slowly waste away","ds.5":"joints become swollen and painful","da.0":"tetany","da.1":"gout","da.2":"osteoporosis","da.3":"myasthenia gravis","da.4":"muscular dystrophy","da.5":"arthritis",
  "name":"Bones, Joints & Muscles (levers in the body)",
  "fsub":"bones are levers, joints are the pivots and muscles pull: muscle force × effort arm = load × load arm",
  "idea":"Your skeleton moves by levers. A joint is the fulcrum, a bone is the bar, a muscle pulling through its tendon gives the effort and the weight being moved is the load. Moments balance: F × b = W × a. Most body levers are class 3: the muscle pulls much harder than the load, but the hand or foot moves further and faster.",
  "p.W":"load","p.a":"load arm a (joint to load)","p.b":"effort arm b (joint to muscle)",
  "ex.bag":"🎒 Lifting a bag (elbow)","ex.tiptoe":"🩰 Standing on tiptoe","ex.nod":"🙂 Nodding the head","ex.kick":"⚽ Kicking a football",
  "bag.joint":"elbow","tiptoe.joint":"ball of the foot","nod.joint":"top of the spine","kick.joint":"knee",
  "v.F":"muscle force F","v.ma":"mechanical advantage (b ÷ a)","v.cls":"lever",
  "t1":"Moments balance about the {j}: F × {b} cm = {W} N × {a} cm, so the muscle pulls with F = {F} N.",
  "t2.c1":"Class 1 lever: the fulcrum ({j}) sits between the effort and the load, like a see-saw. Mechanical advantage = {ma}.",
  "t2.c2":"Class 2 lever: the load is between the fulcrum ({j}) and the effort, so the muscle needs less force than the load (mechanical advantage {ma}).",
  "t2.c3":"Class 3 lever: the effort is between the fulcrum ({j}) and the load. The muscle pulls {k} times harder than the load, but the load moves {k} times further and faster.",
  "t3.bag":"Health note: carry a heavy school bag on both shoulders, close to the back. If the back or shoulders keep hurting, see a doctor.",
  "t3.tiptoe":"The calf muscle pulls up on the heel through the Achilles tendon while the ball of the foot stays on the ground. Ask: why is standing on tiptoe on one foot tiring?",
  "t3.nod":"The head's weight acts in front of the joint at the top of the spine, so the neck muscles at the back keep pulling to hold the head up. Ask: what happens when you fall asleep sitting up?",
  "t3.kick":"The quadriceps pulls on the shin bone through a tendon just below the knee. A small shortening of the muscle swings the foot a long way, fast — useful for a kick.",
  "t4":"Muscles can only pull, never push, so they work in pairs: the biceps bends the elbow and the triceps straightens it.",
  "und.m":"{m} kg → W = {W} N",
  "c.ful":"fulcrum: {j}","c.load":"load W = {W} N","c.eff":"effort F = {F} N","c.cls":"class {n} lever","c.ma":"mechanical advantage = {ma}",
  "c.biceps":"biceps","c.quad":"quadriceps","c.calf":"calf muscle","c.neck":"neck muscles",
  "q1":"On the board: a load of {W} N acts {a} cm from the {j}, and the muscle pulls {b} cm from the {j}. What force must the muscle give?",
  "q2":"A {m} kg bag is held {a} cm from the elbow. The biceps attaches {b} cm from the elbow. Find the biceps force (take g = 10 N/kg).",
  "q3":"A {W} N student stands on tiptoe on one foot. Body weight acts {a} cm from the ball of the foot, and the Achilles tendon pulls {b} cm from it. Find the calf muscle force.",
  "q4":"A class 3 lever in the body has an effort arm of {b} cm and a load arm of {a} cm. What is its mechanical advantage?",
  "s4b":"Less than 1: the muscle pulls harder than the load, but the load moves further and faster"
 },
 es:{
  "p.md":"vista","m.0":"huesos como palancas","m.1":"dentro del músculo: filamentos deslizantes","c.z":"línea Z","c.actin":"actina (fina)","c.myosin":"miosina (gruesa)","c.aband":"banda A","c.iband":"banda I","c.hzone":"zona H","c.xb":"puentes cruzados","c.sarc":"un sarcómero ≈ {L} µm","c.ca":"Ca²⁺ + ATP → las cabezas de miosina tiran de la actina","c.h1":"músculo","c.h2":"fascículo","c.h3":"fibra muscular","c.h4":"miofibrilla","c.h5":"sarcómero","t5.0":"El esqueleto tiene 206 huesos: el esqueleto axial (80: cráneo, columna vertebral, esternón, costillas) a lo largo del eje del cuerpo y el apendicular (126: extremidades con las cinturas escapular y pélvica). Aquí el músculo tira con {F} N de un hueso.","t5.1":"Teoría del filamento deslizante: una señal nerviosa libera Ca²⁺ en la fibra muscular; las cabezas de miosina, con energía del ATP, se unen a la actina y tiran de los filamentos finos hacia el centro. El sarcómero se acorta: la banda I y la zona H se reducen, la banda A no cambia. Muchos sarcómeros juntos dan el tirón de {F} N.","t6":"Articulaciones: fibrosas (sin movimiento, p. ej. suturas del cráneo), cartilaginosas (poco movimiento, entre vértebras), sinoviales (movimiento libre, con líquido): esferoidea (hombro), bisagra (rodilla), pivote (atlas–axis), deslizante (carpianos), en silla de montar (base del pulgar).","t7":"Tipos de movimiento: ameboide (glóbulos blancos, con seudópodos), ciliar (cilios de la tráquea y el oviducto), flagelar (espermatozoides), muscular (extremidades, mandíbula, lengua). Las fibras rojas (mucha mioglobina y mitocondrias) trabajan mucho tiempo con oxígeno; las blancas son rápidas pero se cansan: se acumula ácido láctico y aparece la fatiga muscular.","t8":"Trastornos (consultar a un médico): miastenia grave (autoinmune, en la unión nervio–músculo), distrofia muscular (genética, los músculos se debilitan), tetania (espasmos por poco Ca²⁺), artritis (articulaciones inflamadas), osteoporosis (los huesos pierden masa, frecuente en la vejez), gota (cristales de ácido úrico en las articulaciones).","q5":"Un sarcómero se acorta de {a} µm a {b} µm. La banda A mide 1,6 µm. ¿Cuánto mide cada banda I antes y después?","s5a":"La banda A (miosina) no cambia; el resto del sarcómero se reparte entre dos bandas I: I = (L − 1,6) ÷ 2","a5":"{x} µm antes, {y} µm después","q6":"Al esqueleto de modelo de la escuela le falta {part}. ¿Cuántos huesos quedan?","s6a":"Esqueleto adulto = 206 huesos (axial 80 + apendicular 126)","s6b":"{part}: {n} huesos → 206 − {n} = {m}","a6":"{m} huesos","bn.ribs":"las costillas (12 pares)","bn.arm":"el brazo y la mano derechos","bn.skull":"el cráneo","bn.spine":"la columna vertebral","bn.leg":"la pierna y el pie izquierdos","q7":"¿Qué tipo de articulación hay {j}?","s7a":"Pregunta: ¿se mueve? ¿Libremente, un poco o nada? ¿En qué direcciones?","jt.0":"en la rodilla","jt.1":"en el hombro","jt.2":"entre los huesos del cráneo","jt.3":"entre dos vértebras","jt.4":"entre el atlas y el axis (girar la cabeza)","jt.5":"entre los huesos carpianos de la muñeca","jt.6":"en la base del pulgar","ja.0":"articulación sinovial en bisagra","ja.1":"articulación sinovial esferoidea","ja.2":"articulación fibrosa (suturas, sin movimiento)","ja.3":"articulación cartilaginosa (poco movimiento)","ja.4":"articulación sinovial en pivote","ja.5":"articulación sinovial deslizante","ja.6":"articulación sinovial en silla de montar","q8":"¿Qué trastorno corresponde a esta descripción: {s}?","s8a":"Decide si afecta a los músculos, a la unión nervio–músculo, a los huesos o a las articulaciones.","ds.0":"espasmos musculares porque el calcio de la sangre está bajo","ds.1":"cristales de ácido úrico en una articulación del pie","ds.2":"huesos finos que se rompen con facilidad en la vejez","ds.3":"los anticuerpos atacan la unión nervio–músculo","ds.4":"una enfermedad hereditaria en la que los músculos se desgastan poco a poco","ds.5":"articulaciones hinchadas y dolorosas","da.0":"tetania","da.1":"gota","da.2":"osteoporosis","da.3":"miastenia grave","da.4":"distrofia muscular","da.5":"artritis",
  "name":"Huesos, articulaciones y músculos (palancas del cuerpo)",
  "fsub":"los huesos son palancas, las articulaciones son los puntos de apoyo y los músculos tiran: fuerza del músculo × brazo de potencia = carga × brazo de resistencia",
  "idea":"El esqueleto se mueve con palancas. Una articulación es el punto de apoyo, un hueso es la barra, un músculo que tira mediante su tendón da la potencia y el peso que se mueve es la carga. Los momentos se equilibran: F × b = W × a. La mayoría de las palancas del cuerpo son de tercer género: el músculo tira mucho más fuerte que la carga, pero la mano o el pie se mueven más lejos y más rápido.",
  "p.W":"carga","p.a":"brazo de la carga a (articulación a carga)","p.b":"brazo de la potencia b (articulación a músculo)",
  "ex.bag":"🎒 Levantar una mochila (codo)","ex.tiptoe":"🩰 De puntillas","ex.nod":"🙂 Asentir con la cabeza","ex.kick":"⚽ Patear un balón",
  "bag.joint":"codo","tiptoe.joint":"metatarso (planta del pie)","nod.joint":"parte alta de la columna","kick.joint":"rodilla",
  "v.F":"fuerza del músculo F","v.ma":"ventaja mecánica (b ÷ a)","v.cls":"palanca",
  "t1":"Los momentos se equilibran respecto a la articulación ({j}): F × {b} cm = {W} N × {a} cm, así que el músculo tira con F = {F} N.",
  "t2.c1":"Palanca de primer género: el punto de apoyo ({j}) está entre la potencia y la carga, como un balancín. Ventaja mecánica = {ma}.",
  "t2.c2":"Palanca de segundo género: la carga está entre el punto de apoyo ({j}) y la potencia, así que el músculo necesita menos fuerza que la carga (ventaja mecánica {ma}).",
  "t2.c3":"Palanca de tercer género: la potencia está entre el punto de apoyo ({j}) y la carga. El músculo tira {k} veces más fuerte que la carga, pero la carga se mueve {k} veces más lejos y más rápido.",
  "t3.bag":"Nota de salud: lleva una mochila pesada con las dos asas, pegada a la espalda. Si la espalda o los hombros siguen doliendo, consulta a un médico.",
  "t3.tiptoe":"El músculo de la pantorrilla tira del talón hacia arriba mediante el tendón de Aquiles, mientras la planta delantera sigue en el suelo. Pregunta: ¿por qué cansa estar de puntillas sobre un pie?",
  "t3.nod":"El peso de la cabeza actúa delante de la articulación de la parte alta de la columna, así que los músculos del cuello tiran por detrás para sostenerla. Pregunta: ¿qué pasa cuando te duermes sentado?",
  "t3.kick":"El cuádriceps tira de la tibia mediante un tendón justo debajo de la rodilla. Un pequeño acortamiento del músculo mueve el pie un gran trecho y rápido: útil para patear.",
  "t4":"Los músculos solo pueden tirar, nunca empujar, por eso trabajan en pareja: el bíceps dobla el codo y el tríceps lo estira.",
  "und.m":"{m} kg → W = {W} N",
  "c.ful":"apoyo: {j}","c.load":"carga W = {W} N","c.eff":"potencia F = {F} N","c.cls":"palanca de género {n}","c.ma":"ventaja mecánica = {ma}",
  "c.biceps":"bíceps","c.quad":"cuádriceps","c.calf":"pantorrilla","c.neck":"músculos del cuello",
  "q1":"En la pizarra: una carga de {W} N actúa a {a} cm de la articulación ({j}), y el músculo tira a {b} cm de esa articulación ({j}). ¿Qué fuerza debe hacer el músculo?",
  "q2":"Se sostiene una mochila de {m} kg a {a} cm del codo. El bíceps se inserta a {b} cm del codo. Halla la fuerza del bíceps (usa g = 10 N/kg).",
  "q3":"Un estudiante de {W} N se pone de puntillas sobre un pie. Su peso actúa a {a} cm de la planta delantera, y el tendón de Aquiles tira a {b} cm de ella. Halla la fuerza del músculo de la pantorrilla.",
  "q4":"Una palanca de tercer género del cuerpo tiene un brazo de potencia de {b} cm y un brazo de carga de {a} cm. ¿Cuál es su ventaja mecánica?",
  "s4b":"Menor que 1: el músculo tira más fuerte que la carga, pero la carga se mueve más lejos y más rápido"
 },
 hi:{
  "p.md":"दृश्य","m.0":"उत्तोलक जैसी हड्डियाँ","m.1":"पेशी के भीतर: सर्पी तंतु","c.z":"Z रेखा","c.actin":"ऐक्टिन (पतला)","c.myosin":"मायोसिन (मोटा)","c.aband":"A पट्ट","c.iband":"I पट्ट","c.hzone":"H क्षेत्र","c.xb":"अनुप्रस्थ सेतु","c.sarc":"एक सार्कोमियर ≈ {L} µm","c.ca":"Ca²⁺ + एटीपी → मायोसिन शीर्ष ऐक्टिन को भीतर खींचते हैं","c.h1":"पेशी","c.h2":"पेशी पूलिका","c.h3":"पेशी तंतु","c.h4":"पेशी तंतुक","c.h5":"सार्कोमियर","t5.0":"कंकाल में 206 हड्डियाँ हैं: अक्षीय कंकाल (80: खोपड़ी, मेरुदंड, उरोस्थि, पसलियाँ) शरीर के अक्ष पर, और उपांगीय कंकाल (126: अंस और श्रोणि मेखलाओं सहित भुजाएँ-टाँगें)। यहाँ पेशी एक हड्डी को {F} N से खींचती है।","t5.1":"सर्पी तंतु सिद्धांत: तंत्रिका संकेत पेशी तंतु में Ca²⁺ छोड़ता है; एटीपी से ऊर्जा लेकर मायोसिन शीर्ष ऐक्टिन से जुड़ते हैं और पतले तंतुओं को केंद्र की ओर खींचते हैं। सार्कोमियर छोटा होता है: I पट्ट और H क्षेत्र घटते हैं, A पट्ट वैसा ही रहता है। बहुत से सार्कोमियर मिलकर {F} N का खिंचाव देते हैं।","t6":"संधियाँ: रेशीय (कोई गति नहीं, जैसे खोपड़ी के सीवन), उपास्थियुक्त (थोड़ी गति, कशेरुकाओं के बीच), साइनोवियल (मुक्त गति, द्रव सहित): कंदुक-खल्लिका (कंधा), कब्ज़ा (घुटना), धुराग्र (एटलस–एक्सिस), विसर्पी (कलाई की हड्डियाँ), सैडल (अंगूठे का आधार)।","t7":"गति के प्रकार: अमीबीय (श्वेत रुधिर कणिकाएँ, कूटपादों से), पक्ष्माभी (श्वासनली और अंडवाहिनी के पक्ष्माभ), कशाभी (शुक्राणु), पेशीय (भुजाएँ, जबड़े, जीभ)। लाल तंतु (अधिक मायोग्लोबिन और सूत्रकणिकाएँ) देर तक ऑक्सीजन से काम करते हैं; सफ़ेद तंतु तेज़ पर जल्दी थकते हैं: लैक्टिक अम्ल जमा होकर पेशी थकान लाता है।","t8":"विकार (डॉक्टर को दिखाइए): मायस्थेनिया ग्रेविस (स्व-प्रतिरक्षा, तंत्रिका–पेशी संधि पर), पेशीय दुष्पोषण (आनुवंशिक, पेशियाँ क्षीण), अपतानिका (Ca²⁺ कम होने से ऐंठन), संधिशोथ (सूजी संधियाँ), अस्थिसुषिरता (हड्डियों का द्रव्यमान घटना, बुढ़ापे में आम), गाउट (संधियों में यूरिक अम्ल के क्रिस्टल)।","q5":"एक सार्कोमियर {a} µm से {b} µm तक छोटा होता है। A पट्ट 1.6 µm लंबा है। पहले और बाद में हर I पट्ट कितना लंबा है?","s5a":"A पट्ट (मायोसिन) नहीं बदलता; बाकी सार्कोमियर दो I पट्टों में बँटता है: I = (L − 1.6) ÷ 2","a5":"पहले {x} µm, बाद में {y} µm","q6":"विद्यालय के मॉडल कंकाल से {part} गायब हैं। कितनी हड्डियाँ बचीं?","s6a":"वयस्क कंकाल = 206 हड्डियाँ (अक्षीय 80 + उपांगीय 126)","s6b":"{part}: {n} हड्डियाँ → 206 − {n} = {m}","a6":"{m} हड्डियाँ","bn.ribs":"पसलियाँ (12 जोड़ी)","bn.arm":"दायाँ हाथ और हथेली","bn.skull":"खोपड़ी","bn.spine":"मेरुदंड","bn.leg":"बायाँ पैर और पंजा","q7":"{j} किस प्रकार की संधि है?","s7a":"पूछिए: क्या वह हिलती है? मुक्त, थोड़ी या बिल्कुल नहीं? किस दिशा में?","jt.0":"घुटने पर","jt.1":"कंधे पर","jt.2":"खोपड़ी की हड्डियों के बीच","jt.3":"दो कशेरुकाओं के बीच","jt.4":"एटलस और एक्सिस के बीच (सिर घुमाना)","jt.5":"कलाई की हड्डियों के बीच","jt.6":"अंगूठे के आधार पर","ja.0":"साइनोवियल कब्ज़ा संधि","ja.1":"साइनोवियल कंदुक-खल्लिका संधि","ja.2":"रेशीय संधि (सीवन, कोई गति नहीं)","ja.3":"उपास्थियुक्त संधि (थोड़ी गति)","ja.4":"साइनोवियल धुराग्र संधि","ja.5":"साइनोवियल विसर्पी संधि","ja.6":"साइनोवियल सैडल संधि","q8":"यह विवरण किस विकार का है: {s}?","s8a":"तय कीजिए कि यह पेशियों, तंत्रिका–पेशी संधि, हड्डियों या संधियों को प्रभावित करता है।","ds.0":"रक्त में कैल्शियम कम होने से पेशियों में ऐंठन","ds.1":"पैर के अंगूठे की संधि में यूरिक अम्ल के क्रिस्टल","ds.2":"बुढ़ापे में हड्डियाँ पतली होकर आसानी से टूटती हैं","ds.3":"शरीर की प्रतिरक्षियाँ तंत्रिका–पेशी संधि पर हमला करती हैं","ds.4":"वंशागत रोग जिसमें पेशियाँ धीरे-धीरे क्षीण होती हैं","ds.5":"संधियाँ सूजी और दर्दभरी","da.0":"अपतानिका","da.1":"गाउट","da.2":"अस्थिसुषिरता","da.3":"मायस्थेनिया ग्रेविस","da.4":"पेशीय दुष्पोषण","da.5":"संधिशोथ",
  "name":"अस्थियाँ, जोड़ और पेशियाँ (शरीर में उत्तोलक)",
  "fsub":"अस्थियाँ उत्तोलक हैं, जोड़ आलंब हैं और पेशियाँ खींचती हैं: पेशी बल × प्रयास भुजा = भार × भार भुजा",
  "idea":"हमारा कंकाल उत्तोलकों से चलता है। जोड़ आलंब है, अस्थि छड़ है, कंडरा के द्वारा खींचती पेशी प्रयास देती है और जो वज़न हिलता है वह भार है। आघूर्ण संतुलित होते हैं: F × b = W × a। शरीर के अधिकतर उत्तोलक तीसरी श्रेणी के हैं: पेशी भार से बहुत अधिक बल लगाती है, पर हाथ या पैर अधिक दूर और तेज़ी से चलता है।",
  "p.W":"भार","p.a":"भार भुजा a (जोड़ से भार तक)","p.b":"प्रयास भुजा b (जोड़ से पेशी तक)",
  "ex.bag":"🎒 बस्ता उठाना (कोहनी)","ex.tiptoe":"🩰 पंजों के बल खड़े होना","ex.nod":"🙂 सिर हिलाना","ex.kick":"⚽ फ़ुटबॉल को किक मारना",
  "bag.joint":"कोहनी","tiptoe.joint":"पंजे का अगला भाग","nod.joint":"मेरुदंड का ऊपरी सिरा","kick.joint":"घुटना",
  "v.F":"पेशी बल F","v.ma":"यांत्रिक लाभ (b ÷ a)","v.cls":"उत्तोलक",
  "t1":"{j} के परितः आघूर्ण संतुलित हैं: F × {b} cm = {W} N × {a} cm, इसलिए पेशी F = {F} N बल से खींचती है।",
  "t2.c1":"पहली श्रेणी का उत्तोलक: आलंब ({j}) प्रयास और भार के बीच है, सी-सॉ की तरह। यांत्रिक लाभ = {ma}।",
  "t2.c2":"दूसरी श्रेणी का उत्तोलक: भार आलंब ({j}) और प्रयास के बीच है, इसलिए पेशी को भार से कम बल लगाना पड़ता है (यांत्रिक लाभ {ma})।",
  "t2.c3":"तीसरी श्रेणी का उत्तोलक: प्रयास आलंब ({j}) और भार के बीच है। पेशी भार से {k} गुना अधिक बल लगाती है, पर भार {k} गुना दूर और तेज़ी से चलता है।",
  "t3.bag":"स्वास्थ्य टिप्पणी: भारी बस्ता दोनों कंधों पर, पीठ से सटाकर रखें। यदि पीठ या कंधों में दर्द बना रहे, तो डॉक्टर से मिलें।",
  "t3.tiptoe":"पिंडली की पेशी एड़ी कंडरा के द्वारा एड़ी को ऊपर खींचती है, जबकि पंजे का अगला भाग ज़मीन पर रहता है। पूछिए: एक पैर पर पंजों के बल खड़े रहना थकाने वाला क्यों है?",
  "t3.nod":"सिर का भार मेरुदंड के ऊपरी जोड़ के आगे पड़ता है, इसलिए पीछे की गर्दन की पेशियाँ सिर को उठाए रखने के लिए खींचती रहती हैं। पूछिए: बैठे-बैठे नींद आने पर क्या होता है?",
  "t3.kick":"जाँघ की चतुःशिर पेशी घुटने के ठीक नीचे एक कंडरा से पिंडली की हड्डी को खींचती है। पेशी के थोड़ा-सा सिकुड़ने से पैर बहुत दूर और तेज़ी से घूमता है — किक के लिए उपयोगी।",
  "t4":"पेशियाँ केवल खींच सकती हैं, धक्का नहीं दे सकतीं, इसलिए वे जोड़ी में काम करती हैं: द्विशिर पेशी कोहनी मोड़ती है और त्रिशिर पेशी उसे सीधा करती है।",
  "und.m":"{m} किग्रा → W = {W} N",
  "c.ful":"आलंब: {j}","c.load":"भार W = {W} N","c.eff":"प्रयास F = {F} N","c.cls":"श्रेणी {n} उत्तोलक","c.ma":"यांत्रिक लाभ = {ma}",
  "c.biceps":"द्विशिर पेशी","c.quad":"चतुःशिर पेशी","c.calf":"पिंडली की पेशी","c.neck":"गर्दन की पेशियाँ",
  "q1":"बोर्ड पर: {W} N का भार {j} से {a} cm पर लगता है, और पेशी {j} से {b} cm पर खींचती है। पेशी को कितना बल लगाना होगा?",
  "q2":"{m} किग्रा का बस्ता कोहनी से {a} cm पर पकड़ा है। द्विशिर पेशी कोहनी से {b} cm पर जुड़ी है। द्विशिर पेशी का बल ज्ञात कीजिए (g = 10 N/kg लें)।",
  "q3":"{W} N भार वाला एक विद्यार्थी एक पैर के पंजों के बल खड़ा है। शरीर का भार पंजे के अगले भाग से {a} cm पर लगता है, और एड़ी कंडरा उससे {b} cm पर खींचती है। पिंडली की पेशी का बल ज्ञात कीजिए।",
  "q4":"शरीर के एक तीसरी श्रेणी के उत्तोलक की प्रयास भुजा {b} cm और भार भुजा {a} cm है। इसका यांत्रिक लाभ कितना है?",
  "s4b":"1 से कम: पेशी भार से अधिक बल लगाती है, पर भार अधिक दूर और तेज़ी से चलता है"
 },
 te:{
  "p.md":"దృశ్యం","m.0":"తులాదండాలుగా ఎముకలు","m.1":"కండరం లోపల: జారే తంతువులు","c.z":"Z రేఖ","c.actin":"ఆక్టిన్ (సన్నని)","c.myosin":"మయోసిన్ (మందమైన)","c.aband":"A పట్టీ","c.iband":"I పట్టీ","c.hzone":"H మండలం","c.xb":"అడ్డ వంతెనలు","c.sarc":"ఒక సార్కోమియర్ ≈ {L} µm","c.ca":"Ca²⁺ + ఏటీపీ → మయోసిన్ తలలు ఆక్టిన్‌ను లోపలికి లాగుతాయి","c.h1":"కండరం","c.h2":"కండర కట్ట","c.h3":"కండర తంతువు","c.h4":"కండర తంతుకం","c.h5":"సార్కోమియర్","t5.0":"అస్థిపంజరంలో 206 ఎముకలు: అక్షీయ అస్థిపంజరం (80: పుర్రె, వెన్నెముక, ఉరోస్థి, పక్కటెముకలు) శరీర అక్షం వెంట, అనుబంధ అస్థిపంజరం (126: భుజ, శ్రోణి మేఖలలతో కాళ్లు, చేతులు). ఇక్కడ కండరం ఒక ఎముకను {F} N తో లాగుతుంది.","t5.1":"జారే తంతు సిద్ధాంతం: నాడీ సంకేతం కండర తంతువులో Ca²⁺ ను విడుదల చేస్తుంది; ఏటీపీ శక్తితో మయోసిన్ తలలు ఆక్టిన్‌కు అతుక్కుని సన్నని తంతువులను మధ్యకు లాగుతాయి. సార్కోమియర్ కుదించుకుంటుంది: I పట్టీ, H మండలం తగ్గుతాయి, A పట్టీ మారదు. చాలా సార్కోమియర్లు కలిసి {F} N లాగుడు ఇస్తాయి.","t6":"కీళ్లు: తంతుయుత (కదలిక లేదు, ఉదా. పుర్రె కుట్లు), మృదులాస్థి (కొంచెం కదలిక, వెన్నుపూసల మధ్య), సైనోవియల్ (స్వేచ్ఛా కదలిక, ద్రవంతో): బంతి-గిన్నె (భుజం), మడత బందు (మోకాలు), బొంగరం (అట్లాస్–అక్షం), జారుడు (మణికట్టు ఎముకలు), జీను (బొటనవేలి మొదలు).","t7":"కదలిక రకాలు: అమీబాయిడ్ (తెల్ల రక్తకణాలు, మిథ్యాపాదాలతో), శైలికా (శ్వాసనాళం, అండవాహికలోని శైలికలు), కశాభ (శుక్రకణాలు), కండర (కాళ్లు చేతులు, దవడలు, నాలుక). ఎర్ర తంతువులు (ఎక్కువ మయోగ్లోబిన్, మైటోకాండ్రియా) ఆక్సిజన్‌తో ఎక్కువసేపు పనిచేస్తాయి; తెల్ల తంతువులు వేగంగా పనిచేసి త్వరగా అలసిపోతాయి: లాక్టిక్ ఆమ్లం పేరుకుని కండర అలసట వస్తుంది.","t8":"రుగ్మతలు (వైద్యుడిని కలవండి): మయస్తీనియా గ్రేవిస్ (స్వయం రక్షక, నాడీ–కండర సంధి వద్ద), కండర క్షీణత (జన్యుపరమైనది, కండరాలు క్షీణిస్తాయి), టెటనీ (Ca²⁺ తక్కువై కండర సంకోచాలు), కీళ్ల వాపు (ఆర్థరైటిస్), అస్థి సచ్ఛిద్రత (ఎముకల ద్రవ్యరాశి తగ్గడం, వృద్ధాప్యంలో సాధారణం), గౌట్ (కీళ్లలో యూరిక్ ఆమ్ల స్ఫటికాలు).","q5":"ఒక సార్కోమియర్ {a} µm నుండి {b} µm కు కుదించుకుంటుంది. A పట్టీ 1.6 µm. ముందు, తర్వాత ఒక్కో I పట్టీ పొడవు ఎంత?","s5a":"A పట్టీ (మయోసిన్) మారదు; మిగిలిన భాగం రెండు I పట్టీలకు పంచబడుతుంది: I = (L − 1.6) ÷ 2","a5":"ముందు {x} µm, తర్వాత {y} µm","q6":"పాఠశాల నమూనా అస్థిపంజరంలో {part} లేవు. ఎన్ని ఎముకలు మిగిలాయి?","s6a":"ప్రౌఢ అస్థిపంజరం = 206 ఎముకలు (అక్షీయ 80 + అనుబంధ 126)","s6b":"{part}: {n} ఎముకలు → 206 − {n} = {m}","a6":"{m} ఎముకలు","bn.ribs":"పక్కటెముకలు (12 జతలు)","bn.arm":"కుడి చేయి, అరచేయి","bn.skull":"పుర్రె","bn.spine":"వెన్నెముక","bn.leg":"ఎడమ కాలు, పాదం","q7":"{j} ఏ రకమైన కీలు ఉంటుంది?","s7a":"అడగండి: అది కదులుతుందా? స్వేచ్ఛగా, కొంచెం, అసలు లేదా? ఏ దిశలో?","jt.0":"మోకాలి వద్ద","jt.1":"భుజం వద్ద","jt.2":"పుర్రె ఎముకల మధ్య","jt.3":"రెండు వెన్నుపూసల మధ్య","jt.4":"అట్లాస్, అక్ష కశేరుకాల మధ్య (తల తిప్పడం)","jt.5":"మణికట్టు ఎముకల మధ్య","jt.6":"బొటనవేలి మొదలు వద్ద","ja.0":"సైనోవియల్ మడత బందు కీలు","ja.1":"సైనోవియల్ బంతి-గిన్నె కీలు","ja.2":"తంతుయుత కీలు (కుట్లు, కదలిక లేదు)","ja.3":"మృదులాస్థి కీలు (కొంచెం కదలిక)","ja.4":"సైనోవియల్ బొంగరం కీలు","ja.5":"సైనోవియల్ జారుడు కీలు","ja.6":"సైనోవియల్ జీను కీలు","q8":"ఈ వివరణ ఏ రుగ్మతది: {s}?","s8a":"అది కండరాలను, నాడీ–కండర సంధిని, ఎముకలను లేదా కీళ్లను ప్రభావితం చేస్తుందో నిర్ణయించండి.","ds.0":"రక్తంలో కాల్షియం తక్కువై కండరాలు బిగుసుకోవడం","ds.1":"కాలి బొటనవేలి కీలులో యూరిక్ ఆమ్ల స్ఫటికాలు","ds.2":"వృద్ధాప్యంలో ఎముకలు పలుచబడి సులభంగా విరగడం","ds.3":"శరీర ప్రతిరక్షకాలు నాడీ–కండర సంధిపై దాడి చేయడం","ds.4":"కండరాలు నెమ్మదిగా క్షీణించే వంశపారంపర్య వ్యాధి","ds.5":"కీళ్లు వాచి నొప్పిగా ఉండటం","da.0":"టెటనీ","da.1":"గౌట్","da.2":"అస్థి సచ్ఛిద్రత","da.3":"మయస్తీనియా గ్రేవిస్","da.4":"కండర క్షీణత","da.5":"కీళ్ల వాపు",
  "name":"ఎముకలు, కీళ్లు, కండరాలు (శరీరంలో మీటలు)",
  "fsub":"ఎముకలు మీటలు, కీళ్లు ఆధార బిందువులు, కండరాలు లాగుతాయి: కండర బలం × యత్న భుజం = భారం × భార భుజం",
  "idea":"మన అస్థిపంజరం మీటల ద్వారా కదులుతుంది. కీలు ఆధార బిందువు, ఎముక కడ్డీ, స్నాయువు ద్వారా లాగే కండరం యత్నం ఇస్తుంది, కదిలే బరువు భారం. భ్రామకాలు సమతుల్యం అవుతాయి: F × b = W × a. శరీరంలోని చాలా మీటలు మూడో తరగతివి: కండరం భారం కంటే చాలా ఎక్కువ బలంతో లాగుతుంది, కానీ చేయి లేదా పాదం ఎక్కువ దూరం, వేగంగా కదులుతుంది.",
  "p.W":"భారం","p.a":"భార భుజం a (కీలు నుంచి భారం)","p.b":"యత్న భుజం b (కీలు నుంచి కండరం)",
  "ex.bag":"🎒 సంచి ఎత్తడం (మోచేయి)","ex.tiptoe":"🩰 మునివేళ్లపై నిలబడడం","ex.nod":"🙂 తల ఊపడం","ex.kick":"⚽ ఫుట్‌బాల్‌ను తన్నడం",
  "bag.joint":"మోచేయి","tiptoe.joint":"అరికాలి ముందు భాగం","nod.joint":"వెన్నెముక పైభాగం","kick.joint":"మోకాలు",
  "v.F":"కండర బలం F","v.ma":"యాంత్రిక లాభం (b ÷ a)","v.cls":"మీట",
  "t1":"{j} చుట్టూ భ్రామకాలు సమతుల్యం: F × {b} cm = {W} N × {a} cm, కాబట్టి కండరం F = {F} N బలంతో లాగుతుంది.",
  "t2.c1":"మొదటి తరగతి మీట: ఆధార బిందువు ({j}) యత్నం, భారం మధ్య ఉంటుంది, సీ-సా లాగా. యాంత్రిక లాభం = {ma}.",
  "t2.c2":"రెండో తరగతి మీట: భారం ఆధార బిందువు ({j}), యత్నం మధ్య ఉంటుంది, కాబట్టి కండరానికి భారం కంటే తక్కువ బలం చాలు (యాంత్రిక లాభం {ma}).",
  "t2.c3":"మూడో తరగతి మీట: యత్నం ఆధార బిందువు ({j}), భారం మధ్య ఉంటుంది. కండరం భారం కంటే {k} రెట్లు ఎక్కువ బలంతో లాగుతుంది, కానీ భారం {k} రెట్లు ఎక్కువ దూరం, వేగంగా కదులుతుంది.",
  "t3.bag":"ఆరోగ్య సూచన: బరువైన స్కూలు సంచిని రెండు భుజాలపై, వీపుకు దగ్గరగా మోయండి. వీపు లేదా భుజాల నొప్పి తగ్గకపోతే వైద్యుడిని కలవండి.",
  "t3.tiptoe":"పిక్క కండరం మడమ స్నాయువు ద్వారా మడమను పైకి లాగుతుంది, అరికాలి ముందు భాగం నేలపైనే ఉంటుంది. అడగండి: ఒక కాలి మునివేళ్లపై నిలబడడం ఎందుకు అలసట కలిగిస్తుంది?",
  "t3.nod":"తల బరువు వెన్నెముక పైకీలుకు ముందు పనిచేస్తుంది, కాబట్టి వెనుక ఉన్న మెడ కండరాలు తలను నిలపడానికి లాగుతూనే ఉంటాయి. అడగండి: కూర్చునే నిద్రపోతే ఏమవుతుంది?",
  "t3.kick":"తొడ ముందరి కండరం మోకాలి కింద ఉన్న స్నాయువు ద్వారా కాలి ఎముకను లాగుతుంది. కండరం కొద్దిగా ముడుచుకుంటే పాదం చాలా దూరం, వేగంగా తిరుగుతుంది — తన్నడానికి ఉపయోగం.",
  "t4":"కండరాలు లాగగలవు, నెట్టలేవు, కాబట్టి జతలుగా పనిచేస్తాయి: ద్విశిరస్క కండరం మోచేతిని వంచుతుంది, త్రిశిరస్క కండరం నిటారుగా చేస్తుంది.",
  "und.m":"{m} కిలో → W = {W} N",
  "c.ful":"ఆధార బిందువు: {j}","c.load":"భారం W = {W} N","c.eff":"యత్నం F = {F} N","c.cls":"తరగతి {n} మీట","c.ma":"యాంత్రిక లాభం = {ma}",
  "c.biceps":"ద్విశిరస్క కండరం","c.quad":"తొడ ముందరి కండరం","c.calf":"పిక్క కండరం","c.neck":"మెడ కండరాలు",
  "q1":"బోర్డుపై: {W} N భారం {j} నుంచి {a} cm వద్ద, కండరం {j} నుంచి {b} cm వద్ద లాగుతుంది. కండరం ఎంత బలం ఇవ్వాలి?",
  "q2":"{m} కిలోల సంచిని మోచేయి నుంచి {a} cm వద్ద పట్టుకున్నారు. ద్విశిరస్క కండరం మోచేయి నుంచి {b} cm వద్ద అతుక్కుని ఉంది. కండర బలం కనుగొనండి (g = 10 N/kg తీసుకోండి).",
  "q3":"{W} N బరువున్న విద్యార్థి ఒక కాలి మునివేళ్లపై నిలబడ్డాడు. శరీర బరువు అరికాలి ముందు భాగం నుంచి {a} cm వద్ద, మడమ స్నాయువు దాని నుంచి {b} cm వద్ద లాగుతుంది. పిక్క కండర బలం కనుగొనండి.",
  "q4":"శరీరంలోని మూడో తరగతి మీటకు యత్న భుజం {b} cm, భార భుజం {a} cm. దాని యాంత్రిక లాభం ఎంత?",
  "s4b":"1 కంటే తక్కువ: కండరం భారం కంటే ఎక్కువ బలంతో లాగుతుంది, కానీ భారం ఎక్కువ దూరం, వేగంగా కదులుతుంది"
 },
 ta:{
  "p.md":"காட்சி","m.0":"நெம்புகோலாக எலும்புகள்","m.1":"தசைக்குள்: நழுவும் இழைகள்","c.z":"Z கோடு","c.actin":"ஆக்டின் (மெல்லிய)","c.myosin":"மையோசின் (தடித்த)","c.aband":"A பட்டை","c.iband":"I பட்டை","c.hzone":"H மண்டலம்","c.xb":"குறுக்குப் பாலங்கள்","c.sarc":"ஒரு சார்கோமியர் ≈ {L} µm","c.ca":"Ca²⁺ + ஏடிபி → மையோசின் தலைகள் ஆக்டினை உள்ளே இழுக்கின்றன","c.h1":"தசை","c.h2":"தசைக் கட்டு","c.h3":"தசை இழை","c.h4":"தசை நுண்ணிழை","c.h5":"சார்கோமியர்","t5.0":"எலும்புக்கூட்டில் 206 எலும்புகள்: அச்சு எலும்புக்கூடு (80: மண்டையோடு, முதுகெலும்புத் தொடர், மார்பெலும்பு, விலா எலும்புகள்) உடல் அச்சில், இணையுறுப்பு எலும்புக்கூடு (126: தோள், இடுப்பு வளையங்களுடன் கை கால்கள்). இங்கு தசை ஓர் எலும்பை {F} N விசையுடன் இழுக்கிறது.","t5.1":"நழுவும் இழைக் கொள்கை: நரம்புச் சமிக்ஞை தசை இழையில் Ca²⁺ ஐ வெளியிடுகிறது; ஏடிபி ஆற்றலுடன் மையோசின் தலைகள் ஆக்டினுடன் இணைந்து மெல்லிய இழைகளை மையத்தை நோக்கி இழுக்கின்றன. சார்கோமியர் சுருங்குகிறது: I பட்டையும் H மண்டலமும் குறைகின்றன, A பட்டை மாறுவதில்லை. பல சார்கோமியர்கள் சேர்ந்து {F} N இழுவையைத் தருகின்றன.","t6":"மூட்டுகள்: நார் மூட்டு (இயக்கம் இல்லை, எ.கா. மண்டையோட்டுத் தையல்கள்), குருத்தெலும்பு மூட்டு (சிறிது இயக்கம், முதுகெலும்புகளுக்கு இடையே), சைனோவியல் (சுதந்திர இயக்கம், திரவத்துடன்): பந்து-கிண்ண (தோள்), கீல் (முழங்கால்), முளை (அட்லஸ்–அச்சு), வழுக்கு (மணிக்கட்டு எலும்புகள்), சேண (கட்டைவிரல் அடி).","t7":"இயக்க வகைகள்: அமீபா இயக்கம் (வெள்ளையணுக்கள், போலிக்கால்களால்), குறு இழை இயக்கம் (மூச்சுக்குழல், அண்டநாளக் குறு இழைகள்), நீள் இழை இயக்கம் (விந்தணு), தசை இயக்கம் (கை கால்கள், தாடை, நாக்கு). சிவப்புத் தசை இழைகள் (மையோகுளோபின், மைட்டோகாண்ட்ரியா அதிகம்) ஆக்சிஜனுடன் நீண்ட நேரம் வேலை செய்யும்; வெள்ளை இழைகள் வேகமானவை, விரைவில் களைக்கும்: லாக்டிக் அமிலம் சேர்ந்து தசைச் சோர்வு வரும்.","t8":"கோளாறுகள் (மருத்துவரை அணுகவும்): மயஸ்தீனியா கிராவிஸ் (தன்னுடல் தாக்கு, நரம்பு–தசை இணைப்பில்), தசைச் சிதைவு நோய் (மரபுவழி, தசைகள் நலிகின்றன), டெட்டனி (Ca²⁺ குறைவால் தசை இறுக்கம்), மூட்டுவாதம் (வீங்கிய மூட்டுகள்), எலும்புப்புரை (எலும்பு நிறை குறைதல், முதுமையில் பொதுவானது), கவுட் (மூட்டுகளில் யூரிக் அமிலப் படிகங்கள்).","q5":"ஒரு சார்கோமியர் {a} µm இலிருந்து {b} µm ஆகச் சுருங்குகிறது. A பட்டை 1.6 µm. முன்னும் பின்னும் ஒவ்வொரு I பட்டையின் நீளம் என்ன?","s5a":"A பட்டை (மையோசின்) மாறாது; மீதி இரண்டு I பட்டைகளுக்குப் பகிரப்படுகிறது: I = (L − 1.6) ÷ 2","a5":"முன் {x} µm, பின் {y} µm","q6":"பள்ளி மாதிரி எலும்புக்கூட்டில் {part} இல்லை. எத்தனை எலும்புகள் மீதம்?","s6a":"முதிர்ந்தவர் எலும்புக்கூடு = 206 எலும்புகள் (அச்சு 80 + இணையுறுப்பு 126)","s6b":"{part}: {n} எலும்புகள் → 206 − {n} = {m}","a6":"{m} எலும்புகள்","bn.ribs":"விலா எலும்புகள் (12 இணை)","bn.arm":"வலது கையும் உள்ளங்கையும்","bn.skull":"மண்டையோடு","bn.spine":"முதுகெலும்புத் தொடர்","bn.leg":"இடது காலும் பாதமும்","q7":"{j} எந்த வகை மூட்டு உள்ளது?","s7a":"கேளுங்கள்: அது அசைகிறதா? சுதந்திரமாக, சிறிது, அல்லது இல்லவே இல்லையா? எந்தத் திசையில்?","jt.0":"முழங்காலில்","jt.1":"தோளில்","jt.2":"மண்டையோட்டு எலும்புகளுக்கு இடையே","jt.3":"இரு முதுகெலும்புகளுக்கு இடையே","jt.4":"அட்லஸ், அச்சு முள்ளெலும்புகளுக்கு இடையே (தலையைத் திருப்புதல்)","jt.5":"மணிக்கட்டு எலும்புகளுக்கு இடையே","jt.6":"கட்டைவிரலின் அடியில்","ja.0":"சைனோவியல் கீல் மூட்டு","ja.1":"சைனோவியல் பந்து-கிண்ண மூட்டு","ja.2":"நார் மூட்டு (தையல்கள், இயக்கம் இல்லை)","ja.3":"குருத்தெலும்பு மூட்டு (சிறிது இயக்கம்)","ja.4":"சைனோவியல் முளை மூட்டு","ja.5":"சைனோவியல் வழுக்கு மூட்டு","ja.6":"சைனோவியல் சேண மூட்டு","q8":"இந்த விளக்கம் எந்தக் கோளாறு: {s}?","s8a":"இது தசைகளையா, நரம்பு–தசை இணைப்பையா, எலும்புகளையா, மூட்டுகளையா பாதிக்கிறது என்று முடிவு செய்யுங்கள்.","ds.0":"இரத்தக் கால்சியம் குறைவால் தசை இறுக்கம்","ds.1":"கால் கட்டைவிரல் மூட்டில் யூரிக் அமிலப் படிகங்கள்","ds.2":"முதுமையில் எலும்புகள் மெலிந்து எளிதில் உடைதல்","ds.3":"உடலின் எதிர்ப்பான்கள் நரம்பு–தசை இணைப்பைத் தாக்குதல்","ds.4":"தசைகள் மெதுவாக நலியும் மரபு நோய்","ds.5":"மூட்டுகள் வீங்கி வலித்தல்","da.0":"டெட்டனி","da.1":"கவுட்","da.2":"எலும்புப்புரை","da.3":"மயஸ்தீனியா கிராவிஸ்","da.4":"தசைச் சிதைவு நோய்","da.5":"மூட்டுவாதம்",
  "name":"எலும்புகள், மூட்டுகள், தசைகள் (உடலில் நெம்புகோல்கள்)",
  "fsub":"எலும்புகள் நெம்புகோல்கள், மூட்டுகள் ஆதாரப் புள்ளிகள், தசைகள் இழுக்கின்றன: தசை விசை × திறன் கை = பளு × பளுக் கை",
  "idea":"நம் எலும்புக்கூடு நெம்புகோல்களால் இயங்குகிறது. மூட்டு ஆதாரப் புள்ளி, எலும்பு கோல், தசைநாண் வழியாக இழுக்கும் தசை திறனைத் தருகிறது, நகர்த்தப்படும் எடை பளு. திருப்புத்திறன்கள் சமன் செய்கின்றன: F × b = W × a. உடலின் பெரும்பாலான நெம்புகோல்கள் மூன்றாம் வகை: தசை பளுவைவிட மிக அதிகமாக இழுக்கிறது, ஆனால் கை அல்லது பாதம் அதிக தொலைவு, வேகமாக நகர்கிறது.",
  "p.W":"பளு","p.a":"பளுக் கை a (மூட்டிலிருந்து பளு வரை)","p.b":"திறன் கை b (மூட்டிலிருந்து தசை வரை)",
  "ex.bag":"🎒 பையைத் தூக்குதல் (முழங்கை)","ex.tiptoe":"🩰 கால்விரல் நுனியில் நிற்றல்","ex.nod":"🙂 தலையசைத்தல்","ex.kick":"⚽ கால்பந்தை உதைத்தல்",
  "bag.joint":"முழங்கை","tiptoe.joint":"உள்ளங்காலின் முன்பகுதி","nod.joint":"முதுகெலும்பின் மேல்முனை","kick.joint":"முழங்கால்",
  "v.F":"தசை விசை F","v.ma":"இயந்திர லாபம் (b ÷ a)","v.cls":"நெம்புகோல்",
  "t1":"{j} ஐப் பொறுத்துத் திருப்புத்திறன்கள் சமன்: F × {b} cm = {W} N × {a} cm, எனவே தசை F = {F} N விசையுடன் இழுக்கிறது.",
  "t2.c1":"முதல் வகை நெம்புகோல்: ஆதாரப் புள்ளி ({j}) திறனுக்கும் பளுவுக்கும் இடையே, சீசா போல. இயந்திர லாபம் = {ma}.",
  "t2.c2":"இரண்டாம் வகை நெம்புகோல்: பளு ஆதாரப் புள்ளிக்கும் ({j}) திறனுக்கும் இடையே, எனவே தசைக்குப் பளுவைவிடக் குறைந்த விசை போதும் (இயந்திர லாபம் {ma}).",
  "t2.c3":"மூன்றாம் வகை நெம்புகோல்: திறன் ஆதாரப் புள்ளிக்கும் ({j}) பளுவுக்கும் இடையே. தசை பளுவைவிட {k} மடங்கு அதிகமாக இழுக்கிறது, ஆனால் பளு {k} மடங்கு அதிக தொலைவு, வேகமாக நகர்கிறது.",
  "t3.bag":"உடல்நலக் குறிப்பு: கனமான பள்ளிப் பையை இரண்டு தோள்களிலும், முதுகோடு ஒட்டி அணியுங்கள். முதுகு அல்லது தோள் வலி தொடர்ந்தால் மருத்துவரை அணுகுங்கள்.",
  "t3.tiptoe":"கெண்டைக்கால் தசை குதிகால் தசைநாண் வழியாகக் குதிகாலை மேலே இழுக்கிறது, உள்ளங்காலின் முன்பகுதி தரையில் இருக்கிறது. கேளுங்கள்: ஒரு காலில் நுனிவிரலில் நிற்பது ஏன் களைப்பைத் தருகிறது?",
  "t3.nod":"தலையின் எடை முதுகெலும்பின் மேல் மூட்டுக்கு முன்னால் செயல்படுகிறது, எனவே பின்புறக் கழுத்துத் தசைகள் தலையைத் தாங்க இழுத்துக்கொண்டே இருக்கின்றன. கேளுங்கள்: உட்கார்ந்தபடி தூங்கினால் என்ன ஆகும்?",
  "t3.kick":"தொடையின் முன் தசை முழங்காலுக்குச் சற்றுக் கீழே உள்ள தசைநாண் வழியாகக் கால் எலும்பை இழுக்கிறது. தசை சிறிது சுருங்கினாலே பாதம் நீண்ட தொலைவு வேகமாகச் சுழல்கிறது — உதைக்கப் பயன்படுகிறது.",
  "t4":"தசைகள் இழுக்க மட்டுமே முடியும், தள்ள முடியாது, எனவே அவை இணையாகச் செயல்படுகின்றன: இருதலைத் தசை முழங்கையை மடக்குகிறது, முத்தலைத் தசை அதை நேராக்குகிறது.",
  "und.m":"{m} கிலோ → W = {W} N",
  "c.ful":"ஆதாரப் புள்ளி: {j}","c.load":"பளு W = {W} N","c.eff":"திறன் F = {F} N","c.cls":"வகை {n} நெம்புகோல்","c.ma":"இயந்திர லாபம் = {ma}",
  "c.biceps":"இருதலைத் தசை","c.quad":"தொடை முன் தசை","c.calf":"கெண்டைக்கால் தசை","c.neck":"கழுத்துத் தசைகள்",
  "q1":"பலகையில்: {W} N பளு {j} இலிருந்து {a} cm இல் செயல்படுகிறது, தசை {j} இலிருந்து {b} cm இல் இழுக்கிறது. தசை எவ்வளவு விசை தர வேண்டும்?",
  "q2":"{m} கிலோ பை முழங்கையிலிருந்து {a} cm இல் பிடிக்கப்பட்டுள்ளது. இருதலைத் தசை முழங்கையிலிருந்து {b} cm இல் இணைந்துள்ளது. இருதலைத் தசையின் விசையைக் காண்க (g = 10 N/kg எனக் கொள்க).",
  "q3":"{W} N எடையுள்ள ஒரு மாணவர் ஒரு காலின் நுனிவிரலில் நிற்கிறார். உடல் எடை உள்ளங்காலின் முன்பகுதியிலிருந்து {a} cm இல் செயல்படுகிறது, குதிகால் தசைநாண் அதிலிருந்து {b} cm இல் இழுக்கிறது. கெண்டைக்கால் தசையின் விசையைக் காண்க.",
  "q4":"உடலின் மூன்றாம் வகை நெம்புகோல் ஒன்றின் திறன் கை {b} cm, பளுக் கை {a} cm. அதன் இயந்திர லாபம் என்ன?",
  "s4b":"1 ஐ விடக் குறைவு: தசை பளுவைவிட அதிகமாக இழுக்கிறது, ஆனால் பளு அதிக தொலைவு, வேகமாக நகர்கிறது"
 },
 kn:{
  "p.md":"ನೋಟ","m.0":"ಸನ್ನೆಗಳಾಗಿ ಮೂಳೆಗಳು","m.1":"ಸ್ನಾಯುವಿನೊಳಗೆ: ಜಾರುವ ತಂತುಗಳು","c.z":"Z ರೇಖೆ","c.actin":"ಆಕ್ಟಿನ್ (ತೆಳು)","c.myosin":"ಮಯೋಸಿನ್ (ದಪ್ಪ)","c.aband":"A ಪಟ್ಟಿ","c.iband":"I ಪಟ್ಟಿ","c.hzone":"H ವಲಯ","c.xb":"ಅಡ್ಡ ಸೇತುವೆಗಳು","c.sarc":"ಒಂದು ಸಾರ್ಕೋಮಿಯರ್ ≈ {L} µm","c.ca":"Ca²⁺ + ಎಟಿಪಿ → ಮಯೋಸಿನ್ ತಲೆಗಳು ಆಕ್ಟಿನ್ ಅನ್ನು ಒಳಗೆ ಎಳೆಯುತ್ತವೆ","c.h1":"ಸ್ನಾಯು","c.h2":"ಸ್ನಾಯು ಕಟ್ಟು","c.h3":"ಸ್ನಾಯು ತಂತು","c.h4":"ಸ್ನಾಯು ತಂತುಕ","c.h5":"ಸಾರ್ಕೋಮಿಯರ್","t5.0":"ಅಸ್ಥಿಪಂಜರದಲ್ಲಿ 206 ಮೂಳೆಗಳು: ಅಕ್ಷೀಯ ಅಸ್ಥಿಪಂಜರ (80: ತಲೆಬುರುಡೆ, ಬೆನ್ನುಮೂಳೆ ಸರಣಿ, ಎದೆಮೂಳೆ, ಪಕ್ಕೆಲುಬುಗಳು) ದೇಹದ ಅಕ್ಷದಲ್ಲಿ, ಉಪಾಂಗ ಅಸ್ಥಿಪಂಜರ (126: ಭುಜ, ಸೊಂಟದ ಪಟ್ಟಿಗಳೊಂದಿಗೆ ಕೈಕಾಲುಗಳು). ಇಲ್ಲಿ ಸ್ನಾಯು ಒಂದು ಮೂಳೆಯನ್ನು {F} N ನಿಂದ ಎಳೆಯುತ್ತದೆ.","t5.1":"ಜಾರುವ ತಂತು ಸಿದ್ಧಾಂತ: ನರ ಸಂಕೇತ ಸ್ನಾಯು ತಂತುವಿನಲ್ಲಿ Ca²⁺ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ; ಎಟಿಪಿ ಶಕ್ತಿಯಿಂದ ಮಯೋಸಿನ್ ತಲೆಗಳು ಆಕ್ಟಿನ್‌ಗೆ ಅಂಟಿ ತೆಳು ತಂತುಗಳನ್ನು ಮಧ್ಯದ ಕಡೆ ಎಳೆಯುತ್ತವೆ. ಸಾರ್ಕೋಮಿಯರ್ ಕುಗ್ಗುತ್ತದೆ: I ಪಟ್ಟಿ, H ವಲಯ ಕಿರಿದಾಗುತ್ತವೆ, A ಪಟ್ಟಿ ಬದಲಾಗುವುದಿಲ್ಲ. ಅನೇಕ ಸಾರ್ಕೋಮಿಯರ್‌ಗಳು ಸೇರಿ {F} N ಎಳೆತ ಕೊಡುತ್ತವೆ.","t6":"ಕೀಲುಗಳು: ನಾರಿನ (ಚಲನೆ ಇಲ್ಲ, ಉದಾ. ತಲೆಬುರುಡೆಯ ಹೊಲಿಗೆಗಳು), ಮೃದ್ವಸ್ಥಿ (ಸ್ವಲ್ಪ ಚಲನೆ, ಕಶೇರುಗಳ ನಡುವೆ), ಸೈನೋವಿಯಲ್ (ಮುಕ್ತ ಚಲನೆ, ದ್ರವದೊಂದಿಗೆ): ಚೆಂಡು-ಬಟ್ಟಲು (ಭುಜ), ಕೀಲುಕೊಂಡಿ (ಮೊಣಕಾಲು), ತಿರುಗಣೆ (ಅಟ್ಲಸ್–ಅಕ್ಷ), ಜಾರುವ (ಮಣಿಕಟ್ಟಿನ ಮೂಳೆಗಳು), ಜೀನು (ಹೆಬ್ಬೆರಳಿನ ಬುಡ).","t7":"ಚಲನೆಯ ಬಗೆಗಳು: ಅಮೀಬೀಯ (ಬಿಳಿ ರಕ್ತಕಣಗಳು, ಮಿಥ್ಯಾಪಾದಗಳಿಂದ), ಸೀಲಿಯಾ ಚಲನೆ (ಶ್ವಾಸನಾಳ, ಅಂಡನಾಳದ ಸೀಲಿಯಾ), ಕಶಾಂಗ ಚಲನೆ (ವೀರ್ಯಾಣು), ಸ್ನಾಯು ಚಲನೆ (ಕೈಕಾಲು, ದವಡೆ, ನಾಲಿಗೆ). ಕೆಂಪು ತಂತುಗಳು (ಹೆಚ್ಚು ಮಯೋಗ್ಲೋಬಿನ್, ಮೈಟೋಕಾಂಡ್ರಿಯಾ) ಆಮ್ಲಜನಕದೊಂದಿಗೆ ಹೆಚ್ಚು ಹೊತ್ತು ಕೆಲಸ ಮಾಡುತ್ತವೆ; ಬಿಳಿ ತಂತುಗಳು ವೇಗ, ಬೇಗ ದಣಿಯುತ್ತವೆ: ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ ಸೇರಿ ಸ್ನಾಯು ದಣಿವು ಬರುತ್ತದೆ.","t8":"ಅಸ್ವಸ್ಥತೆಗಳು (ವೈದ್ಯರನ್ನು ಕಾಣಿ): ಮಯಸ್ತೀನಿಯಾ ಗ್ರೇವಿಸ್ (ಸ್ವರಕ್ಷಣಾ ದೋಷ, ನರ–ಸ್ನಾಯು ಸಂಧಿಯಲ್ಲಿ), ಸ್ನಾಯು ಕ್ಷಯ (ಆನುವಂಶಿಕ, ಸ್ನಾಯುಗಳು ಕ್ಷೀಣಿಸುತ್ತವೆ), ಟೆಟನಿ (Ca²⁺ ಕಡಿಮೆಯಾಗಿ ಸೆಳೆತ), ಸಂಧಿವಾತ (ಊದಿದ ಕೀಲುಗಳು), ಅಸ್ಥಿರಂಧ್ರತೆ (ಮೂಳೆ ದ್ರವ್ಯರಾಶಿ ಕುಸಿತ, ವೃದ್ಧಾಪ್ಯದಲ್ಲಿ ಸಾಮಾನ್ಯ), ಗೌಟ್ (ಕೀಲುಗಳಲ್ಲಿ ಯೂರಿಕ್ ಆಮ್ಲದ ಹರಳುಗಳು).","q5":"ಒಂದು ಸಾರ್ಕೋಮಿಯರ್ {a} µm ನಿಂದ {b} µm ಗೆ ಕುಗ್ಗುತ್ತದೆ. A ಪಟ್ಟಿ 1.6 µm. ಮೊದಲು ಮತ್ತು ನಂತರ ಪ್ರತಿ I ಪಟ್ಟಿಯ ಉದ್ದ ಎಷ್ಟು?","s5a":"A ಪಟ್ಟಿ (ಮಯೋಸಿನ್) ಬದಲಾಗದು; ಉಳಿದ ಭಾಗ ಎರಡು I ಪಟ್ಟಿಗಳಿಗೆ ಹಂಚುತ್ತದೆ: I = (L − 1.6) ÷ 2","a5":"ಮೊದಲು {x} µm, ನಂತರ {y} µm","q6":"ಶಾಲೆಯ ಮಾದರಿ ಅಸ್ಥಿಪಂಜರದಲ್ಲಿ {part} ಇಲ್ಲ. ಎಷ್ಟು ಮೂಳೆಗಳು ಉಳಿದಿವೆ?","s6a":"ವಯಸ್ಕರ ಅಸ್ಥಿಪಂಜರ = 206 ಮೂಳೆಗಳು (ಅಕ್ಷೀಯ 80 + ಉಪಾಂಗ 126)","s6b":"{part}: {n} ಮೂಳೆಗಳು → 206 − {n} = {m}","a6":"{m} ಮೂಳೆಗಳು","bn.ribs":"ಪಕ್ಕೆಲುಬುಗಳು (12 ಜೊತೆ)","bn.arm":"ಬಲಗೈ ಮತ್ತು ಅಂಗೈ","bn.skull":"ತಲೆಬುರುಡೆ","bn.spine":"ಬೆನ್ನುಮೂಳೆ ಸರಣಿ","bn.leg":"ಎಡಗಾಲು ಮತ್ತು ಪಾದ","q7":"{j} ಯಾವ ಬಗೆಯ ಕೀಲು ಇದೆ?","s7a":"ಕೇಳಿ: ಅದು ಚಲಿಸುತ್ತದೆಯೇ? ಮುಕ್ತವಾಗಿ, ಸ್ವಲ್ಪ, ಇಲ್ಲವೇ ಇಲ್ಲ? ಯಾವ ದಿಕ್ಕಿನಲ್ಲಿ?","jt.0":"ಮೊಣಕಾಲಿನಲ್ಲಿ","jt.1":"ಭುಜದಲ್ಲಿ","jt.2":"ತಲೆಬುರುಡೆಯ ಮೂಳೆಗಳ ನಡುವೆ","jt.3":"ಎರಡು ಕಶೇರುಗಳ ನಡುವೆ","jt.4":"ಅಟ್ಲಸ್ ಮತ್ತು ಅಕ್ಷ ಕಶೇರುಗಳ ನಡುವೆ (ತಲೆ ತಿರುಗಿಸುವುದು)","jt.5":"ಮಣಿಕಟ್ಟಿನ ಮೂಳೆಗಳ ನಡುವೆ","jt.6":"ಹೆಬ್ಬೆರಳಿನ ಬುಡದಲ್ಲಿ","ja.0":"ಸೈನೋವಿಯಲ್ ಕೀಲುಕೊಂಡಿ ಕೀಲು","ja.1":"ಸೈನೋವಿಯಲ್ ಚೆಂಡು-ಬಟ್ಟಲು ಕೀಲು","ja.2":"ನಾರಿನ ಕೀಲು (ಹೊಲಿಗೆಗಳು, ಚಲನೆ ಇಲ್ಲ)","ja.3":"ಮೃದ್ವಸ್ಥಿ ಕೀಲು (ಸ್ವಲ್ಪ ಚಲನೆ)","ja.4":"ಸೈನೋವಿಯಲ್ ತಿರುಗಣೆ ಕೀಲು","ja.5":"ಸೈನೋವಿಯಲ್ ಜಾರುವ ಕೀಲು","ja.6":"ಸೈನೋವಿಯಲ್ ಜೀನು ಕೀಲು","q8":"ಈ ವಿವರಣೆ ಯಾವ ಅಸ್ವಸ್ಥತೆಯದು: {s}?","s8a":"ಇದು ಸ್ನಾಯುಗಳು, ನರ–ಸ್ನಾಯು ಸಂಧಿ, ಮೂಳೆಗಳು ಅಥವಾ ಕೀಲುಗಳಲ್ಲಿ ಯಾವುದನ್ನು ಬಾಧಿಸುತ್ತದೆ ಎಂದು ನಿರ್ಧರಿಸಿ.","ds.0":"ರಕ್ತದಲ್ಲಿ ಕ್ಯಾಲ್ಸಿಯಂ ಕಡಿಮೆಯಾಗಿ ಸ್ನಾಯು ಸೆಳೆತ","ds.1":"ಕಾಲಿನ ಹೆಬ್ಬೆರಳ ಕೀಲಿನಲ್ಲಿ ಯೂರಿಕ್ ಆಮ್ಲದ ಹರಳುಗಳು","ds.2":"ವೃದ್ಧಾಪ್ಯದಲ್ಲಿ ಮೂಳೆಗಳು ತೆಳುವಾಗಿ ಸುಲಭವಾಗಿ ಮುರಿಯುವುದು","ds.3":"ದೇಹದ ಪ್ರತಿಕಾಯಗಳು ನರ–ಸ್ನಾಯು ಸಂಧಿಯ ಮೇಲೆ ದಾಳಿ ಮಾಡುವುದು","ds.4":"ಸ್ನಾಯುಗಳು ನಿಧಾನವಾಗಿ ಕ್ಷೀಣಿಸುವ ಆನುವಂಶಿಕ ರೋಗ","ds.5":"ಕೀಲುಗಳು ಊದಿ ನೋವಾಗುವುದು","da.0":"ಟೆಟನಿ","da.1":"ಗೌಟ್","da.2":"ಅಸ್ಥಿರಂಧ್ರತೆ","da.3":"ಮಯಸ್ತೀನಿಯಾ ಗ್ರೇವಿಸ್","da.4":"ಸ್ನಾಯು ಕ್ಷಯ","da.5":"ಸಂಧಿವಾತ",
  "name":"ಮೂಳೆಗಳು, ಕೀಲುಗಳು ಮತ್ತು ಸ್ನಾಯುಗಳು (ದೇಹದಲ್ಲಿ ಸನ್ನೆಗಳು)",
  "fsub":"ಮೂಳೆಗಳು ಸನ್ನೆಗಳು, ಕೀಲುಗಳು ಆಧಾರಬಿಂದುಗಳು, ಸ್ನಾಯುಗಳು ಎಳೆಯುತ್ತವೆ: ಸ್ನಾಯು ಬಲ × ಯತ್ನ ತೋಳು = ಹೊರೆ × ಹೊರೆ ತೋಳು",
  "idea":"ನಮ್ಮ ಅಸ್ಥಿಪಂಜರ ಸನ್ನೆಗಳಿಂದ ಚಲಿಸುತ್ತದೆ. ಕೀಲು ಆಧಾರಬಿಂದು, ಮೂಳೆ ಸರಳು, ಸ್ನಾಯುರಜ್ಜುವಿನ ಮೂಲಕ ಎಳೆಯುವ ಸ್ನಾಯು ಯತ್ನ ನೀಡುತ್ತದೆ, ಚಲಿಸುವ ತೂಕ ಹೊರೆ. ಭ್ರಾಮಕಗಳು ಸಮತೋಲನಗೊಳ್ಳುತ್ತವೆ: F × b = W × a. ದೇಹದ ಹೆಚ್ಚಿನ ಸನ್ನೆಗಳು ಮೂರನೇ ವರ್ಗದವು: ಸ್ನಾಯು ಹೊರೆಗಿಂತ ಬಹಳ ಹೆಚ್ಚು ಬಲದಿಂದ ಎಳೆಯುತ್ತದೆ, ಆದರೆ ಕೈ ಅಥವಾ ಪಾದ ಹೆಚ್ಚು ದೂರ, ವೇಗವಾಗಿ ಚಲಿಸುತ್ತದೆ.",
  "p.W":"ಹೊರೆ","p.a":"ಹೊರೆ ತೋಳು a (ಕೀಲಿನಿಂದ ಹೊರೆಗೆ)","p.b":"ಯತ್ನ ತೋಳು b (ಕೀಲಿನಿಂದ ಸ್ನಾಯುವಿಗೆ)",
  "ex.bag":"🎒 ಚೀಲ ಎತ್ತುವುದು (ಮೊಣಕೈ)","ex.tiptoe":"🩰 ಕಾಲ್ಬೆರಳ ತುದಿಯಲ್ಲಿ ನಿಲ್ಲುವುದು","ex.nod":"🙂 ತಲೆಯಾಡಿಸುವುದು","ex.kick":"⚽ ಫುಟ್‌ಬಾಲ್ ಒದೆಯುವುದು",
  "bag.joint":"ಮೊಣಕೈ","tiptoe.joint":"ಅಂಗಾಲಿನ ಮುಂಭಾಗ","nod.joint":"ಬೆನ್ನುಮೂಳೆಯ ಮೇಲ್ತುದಿ","kick.joint":"ಮೊಣಕಾಲು",
  "v.F":"ಸ್ನಾಯು ಬಲ F","v.ma":"ಯಾಂತ್ರಿಕ ಲಾಭ (b ÷ a)","v.cls":"ಸನ್ನೆ",
  "t1":"{j} ಸುತ್ತ ಭ್ರಾಮಕಗಳು ಸಮತೋಲನ: F × {b} cm = {W} N × {a} cm, ಆದ್ದರಿಂದ ಸ್ನಾಯು F = {F} N ಬಲದಿಂದ ಎಳೆಯುತ್ತದೆ.",
  "t2.c1":"ಮೊದಲ ವರ್ಗದ ಸನ್ನೆ: ಆಧಾರಬಿಂದು ({j}) ಯತ್ನ ಮತ್ತು ಹೊರೆಯ ನಡುವೆ ಇದೆ, ಸೀಸಾದಂತೆ. ಯಾಂತ್ರಿಕ ಲಾಭ = {ma}.",
  "t2.c2":"ಎರಡನೇ ವರ್ಗದ ಸನ್ನೆ: ಹೊರೆ ಆಧಾರಬಿಂದು ({j}) ಮತ್ತು ಯತ್ನದ ನಡುವೆ ಇದೆ, ಆದ್ದರಿಂದ ಸ್ನಾಯುವಿಗೆ ಹೊರೆಗಿಂತ ಕಡಿಮೆ ಬಲ ಸಾಕು (ಯಾಂತ್ರಿಕ ಲಾಭ {ma}).",
  "t2.c3":"ಮೂರನೇ ವರ್ಗದ ಸನ್ನೆ: ಯತ್ನ ಆಧಾರಬಿಂದು ({j}) ಮತ್ತು ಹೊರೆಯ ನಡುವೆ ಇದೆ. ಸ್ನಾಯು ಹೊರೆಗಿಂತ {k} ಪಟ್ಟು ಹೆಚ್ಚು ಬಲದಿಂದ ಎಳೆಯುತ್ತದೆ, ಆದರೆ ಹೊರೆ {k} ಪಟ್ಟು ಹೆಚ್ಚು ದೂರ, ವೇಗವಾಗಿ ಚಲಿಸುತ್ತದೆ.",
  "t3.bag":"ಆರೋಗ್ಯ ಟಿಪ್ಪಣಿ: ಭಾರವಾದ ಶಾಲಾ ಚೀಲವನ್ನು ಎರಡೂ ಭುಜಗಳ ಮೇಲೆ, ಬೆನ್ನಿಗೆ ಹತ್ತಿರ ಹೊರಿ. ಬೆನ್ನು ಅಥವಾ ಭುಜದ ನೋವು ಮುಂದುವರಿದರೆ ವೈದ್ಯರನ್ನು ಭೇಟಿಯಾಗಿ.",
  "t3.tiptoe":"ಮೀನಖಂಡದ ಸ್ನಾಯು ಹಿಮ್ಮಡಿ ಸ್ನಾಯುರಜ್ಜುವಿನ ಮೂಲಕ ಹಿಮ್ಮಡಿಯನ್ನು ಮೇಲೆ ಎಳೆಯುತ್ತದೆ, ಅಂಗಾಲಿನ ಮುಂಭಾಗ ನೆಲದ ಮೇಲೇ ಇರುತ್ತದೆ. ಕೇಳಿ: ಒಂದೇ ಕಾಲಿನ ಬೆರಳ ತುದಿಯಲ್ಲಿ ನಿಲ್ಲುವುದು ಏಕೆ ದಣಿವು ತರುತ್ತದೆ?",
  "t3.nod":"ತಲೆಯ ತೂಕ ಬೆನ್ನುಮೂಳೆಯ ಮೇಲಿನ ಕೀಲಿನ ಮುಂದೆ ವರ್ತಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಹಿಂದಿನ ಕುತ್ತಿಗೆಯ ಸ್ನಾಯುಗಳು ತಲೆಯನ್ನು ಎತ್ತಿ ಹಿಡಿಯಲು ಎಳೆಯುತ್ತಲೇ ಇರುತ್ತವೆ. ಕೇಳಿ: ಕುಳಿತಲ್ಲೇ ನಿದ್ದೆ ಬಂದರೆ ಏನಾಗುತ್ತದೆ?",
  "t3.kick":"ತೊಡೆಯ ಮುಂಭಾಗದ ಸ್ನಾಯು ಮೊಣಕಾಲಿನ ಸ್ವಲ್ಪ ಕೆಳಗಿನ ಸ್ನಾಯುರಜ್ಜುವಿನ ಮೂಲಕ ಕಾಲಿನ ಮೂಳೆಯನ್ನು ಎಳೆಯುತ್ತದೆ. ಸ್ನಾಯು ಸ್ವಲ್ಪ ಸಂಕುಚಿಸಿದರೂ ಪಾದ ಬಹಳ ದೂರ, ವೇಗವಾಗಿ ತಿರುಗುತ್ತದೆ — ಒದೆಯಲು ಉಪಯುಕ್ತ.",
  "t4":"ಸ್ನಾಯುಗಳು ಎಳೆಯಬಲ್ಲವು, ತಳ್ಳಲಾರವು, ಆದ್ದರಿಂದ ಜೋಡಿಯಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ: ದ್ವಿಶಿರ ಸ್ನಾಯು ಮೊಣಕೈ ಮಡಿಸುತ್ತದೆ, ತ್ರಿಶಿರ ಸ್ನಾಯು ಅದನ್ನು ನೇರಗೊಳಿಸುತ್ತದೆ.",
  "und.m":"{m} ಕೆ.ಜಿ → W = {W} N",
  "c.ful":"ಆಧಾರಬಿಂದು: {j}","c.load":"ಹೊರೆ W = {W} N","c.eff":"ಯತ್ನ F = {F} N","c.cls":"ವರ್ಗ {n} ಸನ್ನೆ","c.ma":"ಯಾಂತ್ರಿಕ ಲಾಭ = {ma}",
  "c.biceps":"ದ್ವಿಶಿರ ಸ್ನಾಯು","c.quad":"ತೊಡೆಯ ಮುಂಭಾಗದ ಸ್ನಾಯು","c.calf":"ಮೀನಖಂಡದ ಸ್ನಾಯು","c.neck":"ಕುತ್ತಿಗೆಯ ಸ್ನಾಯುಗಳು",
  "q1":"ಫಲಕದಲ್ಲಿ: {W} N ಹೊರೆ {j} ಯಿಂದ {a} cm ನಲ್ಲಿ ವರ್ತಿಸುತ್ತದೆ, ಸ್ನಾಯು {j} ಯಿಂದ {b} cm ನಲ್ಲಿ ಎಳೆಯುತ್ತದೆ. ಸ್ನಾಯು ಎಷ್ಟು ಬಲ ನೀಡಬೇಕು?",
  "q2":"{m} ಕೆ.ಜಿ ಚೀಲವನ್ನು ಮೊಣಕೈಯಿಂದ {a} cm ನಲ್ಲಿ ಹಿಡಿದಿದೆ. ದ್ವಿಶಿರ ಸ್ನಾಯು ಮೊಣಕೈಯಿಂದ {b} cm ನಲ್ಲಿ ಅಂಟಿಕೊಂಡಿದೆ. ಸ್ನಾಯುವಿನ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ (g = 10 N/kg ತೆಗೆದುಕೊಳ್ಳಿ).",
  "q3":"{W} N ತೂಕದ ವಿದ್ಯಾರ್ಥಿ ಒಂದು ಕಾಲಿನ ಬೆರಳ ತುದಿಯಲ್ಲಿ ನಿಂತಿದ್ದಾನೆ. ದೇಹದ ತೂಕ ಅಂಗಾಲಿನ ಮುಂಭಾಗದಿಂದ {a} cm ನಲ್ಲಿ ವರ್ತಿಸುತ್ತದೆ, ಹಿಮ್ಮಡಿ ಸ್ನಾಯುರಜ್ಜು ಅದರಿಂದ {b} cm ನಲ್ಲಿ ಎಳೆಯುತ್ತದೆ. ಮೀನಖಂಡದ ಸ್ನಾಯುವಿನ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ದೇಹದ ಒಂದು ಮೂರನೇ ವರ್ಗದ ಸನ್ನೆಗೆ ಯತ್ನ ತೋಳು {b} cm, ಹೊರೆ ತೋಳು {a} cm. ಅದರ ಯಾಂತ್ರಿಕ ಲಾಭ ಎಷ್ಟು?",
  "s4b":"1 ಕ್ಕಿಂತ ಕಡಿಮೆ: ಸ್ನಾಯು ಹೊರೆಗಿಂತ ಹೆಚ್ಚು ಬಲದಿಂದ ಎಳೆಯುತ್ತದೆ, ಆದರೆ ಹೊರೆ ಹೆಚ್ಚು ದೂರ, ವೇಗವಾಗಿ ಚಲಿಸುತ್ತದೆ"
 }
},
kw:{
  en:{sfw:["sliding filament","sarcomere","actin","myosin","cross-bridge","cross bridge"],
    law:["sliding filament","sarcomere","axial skeleton","appendicular skeleton","synovial","muscle","biceps","triceps","bones","skeleton","tendon","levers in the body","lever in the body","body lever","joints"],
    ex:{bag:["elbow","forearm","biceps","holding a bag","lifting a bag"],tiptoe:["tiptoe","tip-toe","tip toe","on toes","calf","achilles"],nod:["nodding","nod the head","neck","skull","spine"],kick:["kicking","knee","quadriceps","thigh","shin"]},
    param:{W:["load"],a:["load arm"],b:["effort arm"]},
    mus:["biceps","triceps","quadriceps","achilles","skeleton","levers in the body","lever in the body","body lever","elbow","tiptoe","knee joint","neck muscle","calf muscle"],
    eff:["muscle","biceps","tendon","calf","achilles","quadriceps","effort","attach"],ld:["bag","load","weight","head","ball","hand","body","leg"]},
  es:{sfw:["filamento deslizante","sarcómero","actina","miosina"],
    law:["filamento deslizante","sarcómero","esqueleto axial","músculo","bíceps","tríceps","huesos","esqueleto","tendón","palancas del cuerpo","palanca del cuerpo","articulación"],
    ex:{bag:["codo","antebrazo","mochila"],tiptoe:["puntillas","pantorrilla","aquiles"],nod:["asentir","cuello","cráneo","columna"],kick:["patada","patear","rodilla","cuádriceps","muslo"]},
    param:{W:["carga"],a:["brazo de carga"],b:["brazo de potencia"]},
    mus:["bíceps","tríceps","cuádriceps","esqueleto","palancas del cuerpo","palanca del cuerpo","codo","puntillas","pantorrilla"],
    eff:["músculo","bíceps","tendón","pantorrilla","cuádriceps","potencia","se inserta"],ld:["mochila","carga","peso","cabeza","balón","mano","cuerpo","pierna"]},
  hi:{sfw:["सर्पी तंतु","सार्कोमियर","ऐक्टिन","मायोसिन"],
    law:["सर्पी तंतु","सार्कोमियर","अक्षीय कंकाल","पेशी","पेशियाँ","मांसपेशी","द्विशिर","अस्थि","हड्डी","कंकाल","कंडरा","शरीर में उत्तोलक"],
    ex:{bag:["कोहनी","बस्ता","थैला"],tiptoe:["पंजों के बल","पिंडली","एड़ी"],nod:["सिर हिला","गर्दन","खोपड़ी","मेरुदंड"],kick:["किक","घुटन","चतुःशिर","जाँघ"]},
    param:{W:["भार"],a:["भार भुजा"],b:["प्रयास भुजा"]},
    mus:["द्विशिर","त्रिशिर","चतुःशिर","कंकाल","कंडरा","शरीर में उत्तोलक","कोहनी","पंजों के बल","पिंडली","गर्दन की पेशी"],
    eff:["पेशी","कंडरा","पिंडली"],ld:["बस्ता","थैला","भार","वज़न","वजन","सिर","गेंद","हाथ","शरीर"]},
  te:{sfw:["జారే తంతు","సార్కోమియర్","ఆక్టిన్","మయోసిన్"],
    law:["జారే తంతు","సార్కోమియర్","అక్షీయ అస్థిపంజరం","కండర","ఎముక","అస్థిపంజర","స్నాయువు","స్నాయు","కీలు","కీళ్ల","శరీరంలో మీట"],
    ex:{bag:["మోచేయి","మోచేతి","సంచి"],tiptoe:["మునివేళ్ల","కాలి వేళ్లపై","పిక్క","మడమ"],nod:["తల ఊప","మెడ","పుర్రె","వెన్నెముక"],kick:["తన్న","మోకాలి","మోకాలు","తొడ"]},
    param:{W:["భారం"],a:["భార భుజం"],b:["యత్న భుజం"]},
    mus:["ద్విశిరస్క","అస్థిపంజర","స్నాయువు","శరీరంలో మీట","మోచేయి","మునివేళ్ల","పిక్క కండర","మెడ కండర"],
    eff:["కండర","స్నాయు","పిక్క"],ld:["సంచి","భారం","బరువు","తల","బంతి","చేయి","శరీర"]},
  ta:{sfw:["நழுவும் இழை","சார்கோமியர்","ஆக்டின்","மையோசின்"],
    law:["நழுவும் இழை","சார்கோமியர்","அச்சு எலும்புக்கூடு","தசை","எலும்பு","எலும்புக்கூடு","தசைநாண்","மூட்டு","உடலில் நெம்புகோல்"],
    ex:{bag:["முழங்கை","பையை","பையைத்"],tiptoe:["நுனிவிரல்","கால்விரல் நுனி","கெண்டைக்கால்","குதிகால்"],nod:["தலையசை","கழுத்து","மண்டையோடு","முதுகெலும்பு"],kick:["உதை","முழங்கால்","தொடை"]},
    param:{W:["பளு"],a:["பளுக் கை"],b:["திறன் கை"]},
    mus:["இருதலைத் தசை","எலும்புக்கூடு","தசைநாண்","உடலில் நெம்புகோல்","முழங்கை","நுனிவிரல்","கழுத்துத் தசை","கெண்டைக்கால் தசை"],
    eff:["தசை","நாண்","கெண்டை"],ld:["பையை","பளு","எடை","தலை","பந்து","உடல்"]},
  kn:{sfw:["ಜಾರುವ ತಂತು","ಸಾರ್ಕೋಮಿಯರ್","ಆಕ್ಟಿನ್","ಮಯೋಸಿನ್"],
    law:["ಜಾರುವ ತಂತು","ಸಾರ್ಕೋಮಿಯರ್","ಅಕ್ಷೀಯ ಅಸ್ಥಿಪಂಜರ","ಸ್ನಾಯು","ಮೂಳೆ","ಅಸ್ಥಿಪಂಜರ","ಸ್ನಾಯುರಜ್ಜು","ಕೀಲು","ದೇಹದಲ್ಲಿ ಸನ್ನೆ"],
    ex:{bag:["ಮೊಣಕೈ","ಚೀಲ"],tiptoe:["ಬೆರಳ ತುದಿ","ಕಾಲ್ಬೆರಳ","ಮೀನಖಂಡ","ಹಿಮ್ಮಡಿ"],nod:["ತಲೆಯಾಡಿಸ","ಕುತ್ತಿಗೆ","ತಲೆಬುರುಡೆ","ಬೆನ್ನುಮೂಳೆ"],kick:["ಒದೆಯ","ಒದೆತ","ಮೊಣಕಾಲು","ತೊಡೆ"]},
    param:{W:["ಹೊರೆ"],a:["ಹೊರೆ ತೋಳು"],b:["ಯತ್ನ ತೋಳು"]},
    mus:["ದ್ವಿಶಿರ ಸ್ನಾಯು","ಅಸ್ಥಿಪಂಜರ","ಸ್ನಾಯುರಜ್ಜು","ದೇಹದಲ್ಲಿ ಸನ್ನೆ","ಮೊಣಕೈ","ಬೆರಳ ತುದಿ","ಕುತ್ತಿಗೆಯ ಸ್ನಾಯು","ಮೀನಖಂಡ"],
    eff:["ಸ್ನಾಯು","ರಜ್ಜು","ಮೀನಖಂಡ"],ld:["ಚೀಲ","ಹೊರೆ","ತೂಕ","ತಲೆ","ಚೆಂಡು","ದೇಹ"]}
}
});
})(window.TB);
