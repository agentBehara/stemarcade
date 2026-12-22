// Blood Components & Functions — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing
// and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,pick}=TB;
const ID='blood', tx=TB.tr(ID);
// fixed pseudo-random spots for the cells in the drop (no Math.random)
const HS=i=>{ const s=Math.sin(i*127.1+311.7)*43758.5453; return s-Math.floor(s); };
const SPOT=[]; for(let i=0;i<80;i++) SPOT.push([HS(i),HS(i+200),HS(i+400)]);
// general-education reference ranges (per µL): red 4–6 × 10⁶, white 4–11 × 10³, platelets 150–450 × 10³
const state=p=>p.Wc>11?'wh':p.P<150?'pl':p.R<4?'rl':p.R>6?'rh':p.Wc<4?'wl':p.P>450?'ph':'ok';
TB.topic({
id:ID, subj:'bio', ord:42, short:'N = n × V',
hint:[],
// red/white cell, platelet, haemoglobin words: beat blood groups (donation), breathing (altitude) and immunity (infection)
route:[{kw:'bl',s:9}],
formula:'N = n × V,  V ≈ 70 mL × body mass (kg)',
params:{ R:{l:'p.R',u:'× 10⁶/µL',min:2,max:8,step:0.1}, Wc:{l:'p.W',u:'× 10³/µL',min:1,max:30,step:0.5},
  P:{l:'p.P',u:'× 10³/µL',min:20,max:600,step:10}, m:{l:'p.m',u:'kg',min:10,max:120,step:1,kind:'mass'} },
examples:[
  {id:'donate',set:{R:5,Wc:7,P:250,m:60}},
  {id:'cut',set:{R:4.6,Wc:7,P:250,m:35}},
  {id:'altitude',set:{R:6.2,Wc:7,P:250,m:55}},
  {id:'infection',set:{R:4.8,Wc:16,P:300,m:30}}
],
calc(p){ const V=0.07*p.m, hct=clamp(p.R*9,0,100);
  return {V,hct,pl:100-hct,NR:p.R*V,NW:p.Wc*V,NP:p.P*V/1000,ratio:p.R*1000/p.Wc,st:state(p)}; },
vals(p,r){ return [[tx('p.R'),fmt(p.R,1)+' × 10⁶ /µL'],[tx('p.W'),fmt(p.Wc,1)+' × 10³ /µL'],[tx('p.P'),fmt(p.P)+' × 10³ /µL'],
  [tx('v.V'),fmt(r.V,2)+' L'],[tx('v.hct'),fmt(r.hct,0)+' %'],[tx('v.NR'),fmt(r.NR,1)+' × 10¹²'],[tx('v.ratio'),fmt(r.ratio,0)+' : 1'],[tx('v.st'),tx('s.'+r.st)]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={m:fmt(p.m),R:fmt(p.R,1),W:fmt(p.Wc,1),P:fmt(p.P),ratio:fmt(r.ratio,0),ml:fmt(70*p.m),V:fmt(r.V,2),NR:fmt(r.NR,1)};
  out.push(S(['donate','cut','altitude','infection'].includes(ex.id)?'s.'+ex.id:'s.other',v));
  out.push(S('idea'));
  out.push(S('drop',v));
  out.push(S('vol',v));
  out.push(S('st.'+r.st)+(r.st==='ok'?'':' '+S('doc')));
  out.push(S(p.Wc>11?'tryHi':'tryLo'));
  return out; },
talk(p,r,ex){ return [tx('t1',{r:fmt(p.R,1),w:fmt(p.Wc,1),p:fmt(p.P),k:fmt(r.ratio,0)}),tx('t2',{m:fmt(p.m),v:fmt(r.V,2),h:fmt(r.hct,0)}),tx('t3.'+ex.id),tx('t4.'+r.st),tx('dt1'),tx('dt2')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, tt=fin?0:t;
  sky(c,W,H,id==='altitude'?'#bcd7f2':THEME.sky2,THEME.sky);
  // ---- left: the setting
  c.save(); rr(c,10,64,320,466,14); c.clip();
  if(id==='donate'){ c.fillStyle='#e3f2fd'; c.fillRect(10,64,320,466); c.fillStyle='#90a4ae'; c.fillRect(30,400,230,18); c.fillRect(40,418,10,90); c.fillRect(240,418,10,90);
    c.fillStyle='#fff'; rr(c,30,372,70,28,10); c.fill(); c.fillStyle='#ffcc80'; c.beginPath(); c.arc(66,362,15,0,7); c.fill(); c.fillStyle='#43a047'; rr(c,92,374,150,28,10); c.fill();
    c.strokeStyle='#78909c'; c.lineWidth=4; c.beginPath(); c.moveTo(280,90); c.lineTo(280,330); c.stroke(); c.beginPath(); c.moveTo(260,330); c.lineTo(300,330); c.stroke();
    const f=fin?1:(tt%6)/6; c.fillStyle='rgba(255,255,255,0.8)'; rr(c,250,120,60,110,10); c.fill(); c.fillStyle='#c62828'; c.fillRect(252,228-104*f,56,104*f);
    c.strokeStyle='#b71c1c'; c.lineWidth=3; c.beginPath(); c.moveTo(280,230); c.quadraticCurveTo(250,330,200,384); c.stroke();
    c.fillStyle='#ffcdd2'; for(let i=0;i<3;i++){ const k=((tt*0.6+i/3)%1); c.beginPath(); c.arc(200+80*k,384-154*k-Math.sin(k*3)*20,4,0,7); c.fill(); }
    label(c,'≈ 450 mL',280,104,THEME.force,14); }
  else if(id==='cut'){ c.fillStyle='#fff3e0'; c.fillRect(10,64,320,466); c.fillStyle='#8d6e63'; c.fillRect(10,450,320,80);
    c.fillStyle='#ffcc80'; rr(c,60,200,220,90,44); c.fill(); c.fillStyle='#ffe0b2'; rr(c,230,214,40,62,18); c.fill();
    c.strokeStyle='#b71c1c'; c.lineWidth=6; c.beginPath(); c.moveTo(140,232); c.lineTo(170,262); c.stroke();
    const gather=fin?1:clamp((tt%7)/5,0,1), np=clamp(Math.round(p.P/40),1,15);
    for(let i=0;i<np;i++){ const sx=40+SPOT[i][0]*260, sy=320+SPOT[i][1]*110, tx0=146+i%5*5, ty0=236+Math.floor(i/5)*9;
      c.fillStyle='#ab47bc'; c.beginPath(); c.arc(sx+(tx0-sx)*gather,sy+(ty0-sy)*gather,5,0,7); c.fill(); }
    if(gather>0.6){ c.strokeStyle='rgba(255,255,255,0.85)'; c.lineWidth=1.5; for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(132+k*7,226); c.lineTo(178-k*5,270); c.stroke(); } }
    label(c,tx('c.plug'),160,170,'#ce93d8',14); }
  else if(id==='altitude'){ c.fillStyle='#bbdefb'; c.fillRect(10,64,320,466);
    c.fillStyle='#78909c'; c.beginPath(); c.moveTo(10,470); c.lineTo(150,150); c.lineTo(330,470); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(150,150); c.lineTo(118,222); c.lineTo(182,222); c.fill();
    c.fillStyle='#607d8b'; c.beginPath(); c.moveTo(150,470); c.lineTo(260,240); c.lineTo(330,330); c.lineTo(330,470); c.fill();
    person(c,120+((tt*8)%40),400,0.9,'#e65100');
    c.fillStyle='rgba(41,121,255,0.85)'; for(let i=0;i<5;i++){ c.beginPath(); c.arc(40+SPOT[i][0]*270,110+((SPOT[i][1]*200+tt*15)%180),6,0,7); c.fill(); }
    label(c,tx('c.lesso2'),170,500,'#1565c0',14); }
  else { c.fillStyle='#f1f8e9'; c.fillRect(10,64,320,466);
    for(let i=0;i<6;i++){ const gx=60+SPOT[i+10][0]*220, gy=150+SPOT[i+10][1]*250; c.fillStyle='#7cb342'; c.beginPath(); c.arc(gx,gy,9,0,7); c.fill();
      c.strokeStyle='#558b2f'; c.lineWidth=2; for(let k=0;k<6;k++){ const a=k*1.05+tt; c.beginPath(); c.moveTo(gx+9*Math.cos(a),gy+9*Math.sin(a)); c.lineTo(gx+14*Math.cos(a),gy+14*Math.sin(a)); c.stroke(); } }
    const nw=clamp(Math.round(p.Wc/5),1,6); for(let i=0;i<nw;i++){ const a=tt*0.8+i*1.1, wx=170+90*Math.cos(a), wy=300+120*Math.sin(a*0.9);
      c.fillStyle='rgba(255,255,255,0.95)'; c.beginPath(); c.arc(wx,wy,22,0,7); c.fill(); c.fillStyle='#7e57c2'; c.beginPath(); c.arc(wx-5,wy,9,0,7); c.arc(wx+6,wy+4,7,0,7); c.fill(); }
    c.fillStyle='#eceff1'; rr(c,276,90,16,120,8); c.fill(); c.fillStyle='#e53935'; c.fillRect(280,130,8,76); c.beginPath(); c.arc(284,214,12,0,7); c.fill();
    label(c,tx('c.doctor'),170,500,THEME.force,14); }
  c.restore();
  label(c,tx('s.'+r.st),170,36,r.st==='ok'?THEME.good:THEME.force,15);
  // ---- middle: one drop under a microscope
  const cx=490, cy=270, R0=146;
  c.fillStyle='#fff8e1'; c.beginPath(); c.arc(cx,cy,R0,0,7); c.fill(); c.save(); c.beginPath(); c.arc(cx,cy,R0,0,7); c.clip();
  const nR=clamp(Math.round(p.R*7),8,56), nW=clamp(Math.round(p.Wc/2.5),1,12), nP=clamp(Math.round(p.P/30),1,20);
  for(let i=0;i<nR;i++){ const s=SPOT[i], x=cx-R0+((s[0]*2*R0+tt*(8+s[2]*10))%(2*R0)), y=cy-R0+s[1]*2*R0;
    c.fillStyle='#e53935'; c.beginPath(); c.ellipse(x,y,13,11,s[2]*3,0,7); c.fill(); c.fillStyle='#ef9a9a'; c.beginPath(); c.ellipse(x,y,5,4,s[2]*3,0,7); c.fill(); }
  for(let i=0;i<nP;i++){ const s=SPOT[79-i], x=cx-R0+((s[1]*2*R0+tt*14)%(2*R0)), y=cy-R0+s[0]*2*R0; c.fillStyle='#ab47bc'; c.beginPath(); c.arc(x,y,3.5,0,7); c.fill(); }
  for(let i=0;i<nW;i++){ const s=SPOT[60-i], x=cx-R0+((s[2]*2*R0+tt*5)%(2*R0)), y=cy-R0+s[0]*2*R0;
    c.fillStyle='#ffffff'; c.strokeStyle='#9575cd'; c.lineWidth=2; c.beginPath(); c.arc(x,y,19,0,7); c.fill(); c.stroke(); c.fillStyle='#5e35b1'; c.beginPath(); c.arc(x-5,y-2,7,0,7); c.arc(x+5,y+4,6,0,7); c.fill(); }
  c.restore(); c.strokeStyle=THEME.muted; c.lineWidth=6; c.beginPath(); c.arc(cx,cy,R0,0,7); c.stroke();
  label(c,tx('c.drop'),cx,436,THEME.muted,13);
  [['#e53935','c.red'],['#5e35b1','c.white'],['#ab47bc','c.plt']].forEach(([col,k],j)=>{ c.fillStyle=col; c.beginPath(); c.arc(356,474+j*22,6,0,7); c.fill(); label(c,tx(k),370,474+j*22,THEME.ink,12,'left'); });
  // ---- right: spun tube (red cells settle under the plasma) and three gauges
  readout(c,[`V = 70 mL × ${fmt(p.m)} = ${fmt(r.V,2)} L`,tx('c.nr',{n:fmt(r.NR,1)})],650,10);
  const tx0=672, ty=150, th=300, settle=fin?1:clamp((tt%8)/4,0,1), hR=th*r.hct/100;
  c.fillStyle='rgba(255,255,255,0.35)'; rr(c,tx0,ty,44,th,12); c.fill();
  c.fillStyle='#ffd54f'; c.fillRect(tx0+3,ty+4,38,th-8);
  c.fillStyle=`rgba(183,28,28,${0.9*(1-settle)})`; c.fillRect(tx0+3,ty+4,38,(th-8)*(1-settle));
  c.fillStyle='#c62828'; c.fillRect(tx0+3,ty+th-4-hR*settle,38,hR*settle); c.fillStyle='#f5f5f5'; c.fillRect(tx0+3,ty+th-6-hR*settle,38,3);
  c.strokeStyle=THEME.muted; c.lineWidth=2; rr(c,tx0,ty,44,th,12); c.stroke();
  label(c,tx('c.plasma',{p:fmt(r.pl,0)}),694,130,'#f9a825',13); label(c,tx('c.cells',{p:fmt(r.hct,0)}),694,476,'#e53935',13);
  const G=[['c.red',p.R,2,8,4,6,'× 10⁶'],['c.white',p.Wc,1,30,4,11,'× 10³'],['c.plt',p.P,20,600,150,450,'× 10³']];
  G.forEach(([k,v,lo,hi,a,b,u],j)=>{ const y=180+j*100, gx=750, gw=190, X=z=>gx+gw*clamp((z-lo)/(hi-lo),0,1);
    c.fillStyle=THEME.ink; c.font='700 13px '+CF; c.textAlign='left'; c.fillText(tx(k),gx,y-12,gw);
    c.fillStyle=THEME.grid; c.fillRect(gx,y,gw,14); c.fillStyle='rgba(61,220,151,0.45)'; c.fillRect(X(a),y,X(b)-X(a),14);
    const ok=v>=a&&v<=b; c.fillStyle=ok?THEME.good:THEME.force; c.fillRect(X(v)-3,y-6,6,26);
    c.font='800 13px '+CF; c.textAlign='center'; c.fillText(fmt(v,1)+' '+u,clamp(X(v),gx+40,gx+gw-40),y+38,gw); });
  c.fillStyle=THEME.muted; c.font='600 12px '+CF; c.textAlign='left'; c.fillText(tx('c.band'),750,470,190);
},
problems(p,r){
  const cur={from:true,q:tx('q1',{m:fmt(p.m),r:fmt(p.R,1)}),steps:[tx('s1a',{m:fmt(p.m),v:fmt(r.V,2)}),tx('s1b',{r:fmt(p.R,1),v:fmt(r.V,2),n:fmt(r.NR,1)})],ans:tx('a1',{v:fmt(r.V,2),n:fmt(r.NR,1)})};
  const r2=pick([4.5,5,5.4,6]), w2=pick([5,6,7.5,8]), k2=r2*1000/w2;
  const q2={q:tx('q2',{r:r2,w:w2}),steps:[tx('s2a',{a:fmt(r2*1e6),b:fmt(w2*1e3)}),`${fmt(r2*1e6)} ÷ ${fmt(w2*1e3)} ≈ ${fmt(k2,0)}`],ans:tx('a2',{k:fmt(k2,0)})};
  const m3=pick([50,55,60,70]), d3=pick([350,450]), v3=70*m3;
  const q3={q:tx('q3',{m:m3,d:d3}),steps:[tx('s3a',{m:m3,v:fmt(v3)}),`${d3} ÷ ${fmt(v3)} × 100 ≈ ${fmt(d3/v3*100,1)} %`],ans:tx('a3',{p:fmt(d3/v3*100,1)})};
  const h4=pick([8,10]), c4=pick([3.6,4,4.4]), p4=c4/h4*100;
  const q4={q:tx('q4',{h:h4,r:c4}),steps:[`${c4} ÷ ${h4} × 100 = ${fmt(p4,0)} %`,tx('s4b',{q:fmt(100-p4,0)})],ans:tx('a4',{p:fmt(p4,0),q:fmt(100-p4,0)})};
  const QZ=(n,c)=>{ const i=pick(Array.from({length:c},(_,j)=>j)); return {q:tx('qz'+n,{x:tx('qz'+n+'.k'+i)}),steps:[tx('sz'+n),tx('qz'+n+'.a'+i)],ans:tx('qz'+n+'.a'+i)}; };
  return [cur,q2,q3,q4,QZ(1,3),QZ(2,4)];
},
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase(), K=x.KW||{};
  const first=(s,l)=>{ let b=-1; (l||[]).forEach(w=>{ const i=s.indexOf(w); if(i>=0&&(b<0||i<b)) b=i; }); return b; };
  const last=(s,l)=>Math.max(-1,...(l||[]).map(w=>s.lastIndexOf(w)));
  nums.forEach(n=>{ if(n.kind==='mass'){ setP('m',n.v*n.f); n.kind='used'; return; } if(n.kind) return;
    const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim(), b=raw.slice(Math.max(0,n.at-40),n.at), st=l=>(l||[]).some(w=>a.startsWith(w));
    let v=n.v; if(st(K.mil)) v*=1e6; else if(st(K.lakh)) v*=1e5; else if(st(K.th)) v*=1e3;
    const A=a.slice(0,40), G=[['R',K.rbc],['Wc',K.wbc],['P',K.plt]];
    let best=null, bi=1e9; G.forEach(([k,l])=>{ const i=first(A,l); if(i>=0&&i<bi){ bi=i; best=k; } });
    if(!best){ let bj=-1; G.forEach(([k,l])=>{ const i=last(b,l); if(i>bj){ bj=i; best=k; } }); if(bj<0) best=null; }
    if(!best) return;
    if(best==='R'&&v>=1e4) v/=1e6; else if(best==='Wc'&&v>=100) v/=1e3; else if(best==='P'&&v>=1000) v/=1e3;
    setP(best,v); n.kind='used'; }); },
tests:[
  ["en","blood donation camp: donor 60 kg, 5 million red cells per µL","donate",{"m":60,"R":5}],
  ["en","a cut finger clotting in the kitchen: platelets 250000 per µL, child of 35 kg","cut",{"P":250,"m":35}],
  ["en","red blood cells at high altitude in the mountains: 6.2 million per µL","altitude",{"R":6.2}],
  ["en","white blood cells fighting an infection: 16000 white cells per µL, child 30 kg","infection",{"Wc":16,"m":30}],
  ["es","donación de sangre: donante de 60 kg, 5 millones de glóbulos rojos por µL","donate",{"m":60,"R":5}],
  ["es","glóbulos blancos contra una infección: 16 mil por µL","infection",{"Wc":16}],
  ["hi","रक्तदान शिविर: दाता 60 किलो, 50 लाख लाल रक्त कोशिकाएँ प्रति µL","donate",{"m":60,"R":5}],
  ["hi","संक्रमण से लड़ती श्वेत रक्त कोशिकाएँ: 16 हज़ार प्रति µL","infection",{"Wc":16}],
  ["te","రక్తదాన శిబిరం: దాత 60 కిలోలు, 50 లక్షల ఎర్ర రక్త కణాలు","donate",{"m":60,"R":5}],
  ["te","వేలు తెగి రక్తం గడ్డకట్టడం: రక్త ఫలకికలు 2.5 లక్షలు","cut",{"P":250}],
  ["ta","உயரமான மலையில் இரத்தச் சிவப்பணுக்கள் 62 லட்சம்","altitude",{"R":6.2}],
  ["ta","தொற்றை எதிர்க்கும் வெள்ளையணுக்கள் 16 ஆயிரம், குழந்தை 30 கிலோ","infection",{"Wc":16,"m":30}],
  ["kn","ಗಾಯದಲ್ಲಿ ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟುವುದು: ಕಿರುತಟ್ಟೆಗಳು 2.5 ಲಕ್ಷ","cut",{"P":250}],
  ["kn","ಎತ್ತರದ ಬೆಟ್ಟದಲ್ಲಿ ಕೆಂಪು ರಕ್ತ ಕಣಗಳು 62 ಲಕ್ಷ","altitude",{"R":6.2}]
],
i18n:{
 en:{
  "sw.s.donate":"A {m} kg adult gives blood at a donation camp.","sw.s.cut":"A {m} kg student cuts a finger, and platelets rush to plug the hole.","sw.s.altitude":"A {m} kg trekker has lived high in the mountains for weeks.","sw.s.infection":"A {m} kg child has a germ infection.","sw.s.other":"A {m} kg person has a blood test.","sw.idea":"Blood is a yellow liquid (<b>plasma</b>) carrying three kinds of cells: <b>red cells</b> carry oxygen, <b>white cells</b> fight germs, and <b>platelets</b> plug cuts.","sw.drop":"One tiny droplet (1 µL, a microlitre: about the size of a pinhead) holds {R} million red cells, {W} thousand white cells and {P} thousand platelets: about <b>{ratio} red cells for every white cell</b>.","sw.vol":"Blood is about 70 mL per kg of body: 70 × {m} = {ml} mL ≈ <b>{V} L</b>. That holds about {NR} million million red cells!","sw.st.ok":"All three counts are in the usual range.","sw.st.wh":"There are more white cells than usual: the body is fighting germs.","sw.st.wl":"There are fewer white cells than usual.","sw.st.pl":"There are few platelets, so cuts bleed longer.","sw.st.ph":"There are more platelets than usual.","sw.st.rl":"There are fewer red cells than usual (anaemia): less oxygen, so the person feels tired.","sw.st.rh":"There are more red cells than usual, to carry more oxygen.","sw.doc":"A doctor reads real blood tests: if you feel ill, see a doctor.","sw.tryHi":"Try it: lower the white cells slider below 11 and watch the red label at the top turn green.","sw.tryLo":"Try it: raise the white cells slider above 11 and watch the label at the top turn red: \"more white cells than usual\".",
  "dt1":"Clotting: injured tissue and platelets release thromboplastin; with Ca²⁺ it changes prothrombin into thrombin; thrombin changes soluble fibrinogen into fibrin threads that trap blood cells — a clot. Vitamin K is needed to make clotting factors.","dt2":"Lymph (tissue fluid): plasma squeezes out of the capillaries into the spaces between cells, bringing food and O₂ but few proteins and no red cells. Lymph vessels return it to the veins; lymph carries many lymphocytes for immunity and absorbs fats through the lacteals of the intestine.","qz1":"In blood clotting, what happens next after this step: {x}?","sz1":"Order: injury → thromboplastin → (Ca²⁺) prothrombin → thrombin → fibrinogen → fibrin → clot","qz1.k0":"injured tissue and platelets release thromboplastin","qz1.a0":"prothrombin is changed into thrombin (Ca²⁺ needed)","qz1.k1":"prothrombin has become thrombin","qz1.a1":"thrombin changes fibrinogen into fibrin threads","qz1.k2":"fibrin threads form a mesh at the cut","qz1.a2":"blood cells are trapped and a clot seals the cut","qz2":"Lymph: {x}","sz2":"Lymph is tissue fluid collected by lymph vessels and returned to the blood.","qz2.k0":"where does it come from?","qz2.a0":"plasma that leaks out of capillaries into the spaces between cells","qz2.k1":"how is it different from plasma?","qz2.a1":"fewer proteins, no red blood cells, many lymphocytes","qz2.k2":"which lymph vessels absorb fat in the small intestine?","qz2.a2":"the lacteals inside the villi","qz2.k3":"where does it finally go?","qz2.a3":"back into large veins near the heart",
  "name":"Blood Components & Functions",
  "fsub":"cells in the body = cells in 1 µL × blood volume; blood is about 70 mL per kg of body mass",
  "idea":"Blood is yellow plasma carrying three kinds of cells: red cells carry oxygen with haemoglobin, white cells fight germs, and platelets help a cut to clot.",
  "p.R":"red cells per µL","p.W":"white cells per µL","p.P":"platelets per µL","p.m":"body mass",
  "ex.donate":"🩸 Blood donation","ex.cut":"🩹 A cut clotting","ex.altitude":"🏔️ Red cells at high altitude","ex.infection":"🦠 White cells fighting infection",
  "v.V":"blood volume","v.hct":"share of red cells","v.NR":"red cells in the body","v.ratio":"red : white cells","v.st":"blood count",
  "s.ok":"counts in the usual range","s.wh":"more white cells than usual","s.wl":"fewer white cells than usual","s.pl":"few platelets","s.ph":"more platelets than usual","s.rl":"fewer red cells than usual","s.rh":"more red cells than usual",
  "t1":"In 1 µL of this blood: {r} × 10⁶ red cells, {w} × 10³ white cells and {p} × 10³ platelets, about {k} red cells for every white cell.",
  "t2":"A body of {m} kg has about {v} L of blood (70 mL per kg). Red cells fill {h} % of it; the rest is mostly plasma.",
  "t3.donate":"A donor gives about 350–450 mL, less than a tenth of the blood. Plasma comes back in a day or two, red cells in a few weeks. Doctors check who can donate.",
  "t3.cut":"At a cut, platelets stick together to plug the hole, and threads of fibrin trap red cells to make a clot. Press a clean cloth on it; a deep cut needs a doctor.",
  "t3.altitude":"High in the mountains each breath brings less oxygen, so over a few weeks the body makes more red cells. Athletes sometimes train there for this.",
  "t3.infection":"White cells swallow germs and make antibodies, so their number often rises during an infection. Only a doctor can read a blood test: see a doctor if you feel ill.",
  "t4.ok":"Ask: why are there about 700 red cells for each white cell? (Every cell needs oxygen all the time; germs come only now and then.)",
  "t4.wh":"Many white cells usually means the body is fighting an infection. This is general knowledge only: a doctor decides what it means.",
  "t4.wl":"Few white cells can make it harder to fight germs. A doctor checks the reason.",
  "t4.pl":"With few platelets a cut bleeds longer and bruises come easily. A doctor must check this.",
  "t4.ph":"Many platelets can come after an illness or injury. A doctor checks the reason.",
  "t4.rl":"Fewer red cells (anaemia) means less oxygen: tiredness and pale skin. Iron-rich food helps; a doctor finds the cause.",
  "t4.rh":"More red cells carry more oxygen, as in people living at high altitude. Very thick blood is checked by a doctor.",
  "c.plug":"platelets plug the cut","c.lesso2":"less oxygen up here","c.doctor":"ill? see a doctor","c.drop":"a drop under a microscope (not to scale)",
  "c.red":"red cells","c.white":"white cells","c.plt":"platelets","c.nr":"red cells: {n} × 10¹²","c.plasma":"plasma {p} %","c.cells":"red cells {p} %","c.band":"green band = usual range",
  "q1":"On the board: body mass {m} kg, {r} × 10⁶ red cells per µL. Find the blood volume and the number of red cells in the body.",
  "s1a":"Blood volume ≈ 70 mL × {m} = {v} L = {v} × 10⁶ µL",
  "s1b":"Red cells = {r} × 10⁶ × {v} × 10⁶ = {n} × 10¹²",
  "a1":"{v} L of blood; about {n} × 10¹² red cells",
  "q2":"A blood test shows {r} × 10⁶ red cells and {w} × 10³ white cells in each µL. How many red cells are there for each white cell?",
  "s2a":"Write both as plain numbers: {a} and {b}",
  "a2":"about {k} red cells for each white cell",
  "q3":"A donor of {m} kg gives {d} mL of blood. About what percentage of the body's blood is that? (blood ≈ 70 mL per kg)",
  "s3a":"Blood volume = 70 × {m} = {v} mL",
  "a3":"about {p} % of the blood",
  "q4":"A tube of blood is spun. The blood is {h} cm tall and the red cell layer at the bottom is {r} cm. What percentage is red cells?",
  "s4b":"The rest, {q} %, is mostly plasma (with a thin layer of white cells and platelets)",
  "a4":"red cells {p} %, plasma about {q} %"
 },
 es:{
  "sw.s.donate":"Un adulto de {m} kg dona sangre en una campaña de donación.","sw.s.cut":"Un estudiante de {m} kg se corta un dedo, y las plaquetas corren a tapar el agujero.","sw.s.altitude":"Un excursionista de {m} kg lleva semanas viviendo en lo alto de las montañas.","sw.s.infection":"Un niño de {m} kg tiene una infección por gérmenes.","sw.s.other":"Una persona de {m} kg se hace un análisis de sangre.","sw.idea":"La sangre es un líquido amarillo (<b>plasma</b>) que lleva tres tipos de células: los <b>glóbulos rojos</b> llevan oxígeno, los <b>glóbulos blancos</b> combaten gérmenes y las <b>plaquetas</b> tapan las heridas.","sw.drop":"Una gotita (1 µL, un microlitro: más o menos del tamaño de la cabeza de un alfiler) tiene {R} millones de glóbulos rojos, {W} mil glóbulos blancos y {P} mil plaquetas: unos <b>{ratio} glóbulos rojos por cada glóbulo blanco</b>.","sw.vol":"Hay unos 70 mL de sangre por cada kg de cuerpo: 70 × {m} = {ml} mL ≈ <b>{V} L</b>. ¡Eso contiene unos {NR} billones de glóbulos rojos!","sw.st.ok":"Los tres recuentos están en el rango normal.","sw.st.wh":"Hay más glóbulos blancos de lo normal: el cuerpo está combatiendo gérmenes.","sw.st.wl":"Hay menos glóbulos blancos de lo normal.","sw.st.pl":"Hay pocas plaquetas, así que las heridas sangran más tiempo.","sw.st.ph":"Hay más plaquetas de lo normal.","sw.st.rl":"Hay menos glóbulos rojos de lo normal (anemia): llega menos oxígeno, así que la persona se siente cansada.","sw.st.rh":"Hay más glóbulos rojos de lo normal, para llevar más oxígeno.","sw.doc":"Los análisis de sangre reales los interpreta un médico: si te sientes mal, consulta a un médico.","sw.tryHi":"Pruébalo: baja el control de glóbulos blancos por debajo de 11 y mira cómo la etiqueta roja de arriba se vuelve verde.","sw.tryLo":"Pruébalo: sube el control de glóbulos blancos por encima de 11 y mira cómo la etiqueta de arriba se vuelve roja: \"más glóbulos blancos de lo habitual\".",
  "dt1":"Coagulación: el tejido dañado y las plaquetas liberan tromboplastina; con Ca²⁺ convierte la protrombina en trombina; la trombina transforma el fibrinógeno soluble en hilos de fibrina que atrapan células sanguíneas: un coágulo. Se necesita vitamina K para fabricar los factores de coagulación.","dt2":"Linfa (líquido tisular): el plasma sale de los capilares a los espacios entre células y lleva alimento y O₂, pero pocas proteínas y ningún glóbulo rojo. Los vasos linfáticos lo devuelven a las venas; la linfa lleva muchos linfocitos para la defensa y absorbe grasas por los quilíferos del intestino.","qz1":"En la coagulación, ¿qué ocurre después de este paso: {x}?","sz1":"Orden: herida → tromboplastina → (Ca²⁺) protrombina → trombina → fibrinógeno → fibrina → coágulo","qz1.k0":"el tejido dañado y las plaquetas liberan tromboplastina","qz1.a0":"la protrombina se convierte en trombina (hace falta Ca²⁺)","qz1.k1":"la protrombina ya es trombina","qz1.a1":"la trombina convierte el fibrinógeno en hilos de fibrina","qz1.k2":"los hilos de fibrina forman una red en el corte","qz1.a2":"las células quedan atrapadas y un coágulo cierra el corte","qz2":"Linfa: {x}","sz2":"La linfa es líquido tisular que recogen los vasos linfáticos y devuelven a la sangre.","qz2.k0":"¿de dónde viene?","qz2.a0":"del plasma que sale de los capilares a los espacios entre células","qz2.k1":"¿en qué se diferencia del plasma?","qz2.a1":"menos proteínas, sin glóbulos rojos, muchos linfocitos","qz2.k2":"¿qué vasos linfáticos absorben la grasa en el intestino delgado?","qz2.a2":"los quilíferos dentro de las vellosidades","qz2.k3":"¿a dónde va al final?","qz2.a3":"vuelve a grandes venas cerca del corazón",
  "name":"Componentes y funciones de la sangre",
  "fsub":"células en el cuerpo = células en 1 µL × volumen de sangre; la sangre es unos 70 mL por kg de masa corporal",
  "idea":"La sangre es plasma amarillo que lleva tres tipos de células: los glóbulos rojos llevan oxígeno con la hemoglobina, los glóbulos blancos combaten gérmenes y las plaquetas ayudan a que una herida coagule.",
  "p.R":"glóbulos rojos por µL","p.W":"glóbulos blancos por µL","p.P":"plaquetas por µL","p.m":"masa corporal",
  "ex.donate":"🩸 Donación de sangre","ex.cut":"🩹 Una herida que coagula","ex.altitude":"🏔️ Glóbulos rojos en la altura","ex.infection":"🦠 Glóbulos blancos contra una infección",
  "v.V":"volumen de sangre","v.hct":"parte de glóbulos rojos","v.NR":"glóbulos rojos en el cuerpo","v.ratio":"rojos : blancos","v.st":"recuento",
  "s.ok":"recuentos en el rango habitual","s.wh":"más glóbulos blancos de lo habitual","s.wl":"menos glóbulos blancos de lo habitual","s.pl":"pocas plaquetas","s.ph":"más plaquetas de lo habitual","s.rl":"menos glóbulos rojos de lo habitual","s.rh":"más glóbulos rojos de lo habitual",
  "t1":"En 1 µL de esta sangre: {r} × 10⁶ glóbulos rojos, {w} × 10³ glóbulos blancos y {p} × 10³ plaquetas, unos {k} rojos por cada blanco.",
  "t2":"Un cuerpo de {m} kg tiene unos {v} L de sangre (70 mL por kg). Los glóbulos rojos ocupan el {h} %; el resto es sobre todo plasma.",
  "t3.donate":"Un donante da unos 350–450 mL, menos de una décima parte de su sangre. El plasma se repone en uno o dos días y los glóbulos rojos en unas semanas. Los médicos deciden quién puede donar.",
  "t3.cut":"En una herida, las plaquetas se pegan y tapan el agujero, y hilos de fibrina atrapan glóbulos rojos para formar un coágulo. Presiona con un paño limpio; una herida profunda necesita un médico.",
  "t3.altitude":"En lo alto de la montaña cada respiración trae menos oxígeno, así que en unas semanas el cuerpo fabrica más glóbulos rojos. Algunos atletas entrenan allí por eso.",
  "t3.infection":"Los glóbulos blancos tragan gérmenes y fabrican anticuerpos, por eso suelen aumentar durante una infección. Solo un médico interpreta un análisis: ve al médico si te sientes mal.",
  "t4.ok":"Pregunta: ¿por qué hay unos 700 glóbulos rojos por cada blanco? (Todas las células necesitan oxígeno siempre; los gérmenes llegan solo a veces).",
  "t4.wh":"Muchos glóbulos blancos suelen indicar que el cuerpo combate una infección. Esto es solo cultura general: un médico decide qué significa.",
  "t4.wl":"Pocos glóbulos blancos pueden dificultar la lucha contra los gérmenes. Un médico busca la causa.",
  "t4.pl":"Con pocas plaquetas una herida sangra más tiempo y salen moratones con facilidad. Debe revisarlo un médico.",
  "t4.ph":"Muchas plaquetas pueden aparecer tras una enfermedad o lesión. Un médico busca la causa.",
  "t4.rl":"Menos glóbulos rojos (anemia) es menos oxígeno: cansancio y piel pálida. Los alimentos ricos en hierro ayudan; un médico busca la causa.",
  "t4.rh":"Más glóbulos rojos llevan más oxígeno, como en quienes viven en la altura. Una sangre muy espesa la revisa un médico.",
  "c.plug":"las plaquetas tapan la herida","c.lesso2":"aquí arriba hay menos oxígeno","c.doctor":"¿enfermo? ve al médico","c.drop":"una gota al microscopio (sin escala)",
  "c.red":"glóbulos rojos","c.white":"glóbulos blancos","c.plt":"plaquetas","c.nr":"glóbulos rojos: {n} × 10¹²","c.plasma":"plasma {p} %","c.cells":"glóbulos rojos {p} %","c.band":"franja verde = rango habitual",
  "q1":"En la pizarra: masa corporal {m} kg, {r} × 10⁶ glóbulos rojos por µL. Halla el volumen de sangre y el número de glóbulos rojos del cuerpo.",
  "s1a":"Volumen de sangre ≈ 70 mL × {m} = {v} L = {v} × 10⁶ µL",
  "s1b":"Glóbulos rojos = {r} × 10⁶ × {v} × 10⁶ = {n} × 10¹²",
  "a1":"{v} L de sangre; unos {n} × 10¹² glóbulos rojos",
  "q2":"Un análisis muestra {r} × 10⁶ glóbulos rojos y {w} × 10³ glóbulos blancos en cada µL. ¿Cuántos rojos hay por cada blanco?",
  "s2a":"Escribe ambos como números normales: {a} y {b}",
  "a2":"unos {k} glóbulos rojos por cada blanco",
  "q3":"Un donante de {m} kg da {d} mL de sangre. ¿Qué porcentaje de su sangre es, aproximadamente? (sangre ≈ 70 mL por kg)",
  "s3a":"Volumen de sangre = 70 × {m} = {v} mL",
  "a3":"cerca del {p} % de la sangre",
  "q4":"Se centrifuga un tubo de sangre. La sangre mide {h} cm y la capa de glóbulos rojos del fondo mide {r} cm. ¿Qué porcentaje son glóbulos rojos?",
  "s4b":"El resto, {q} %, es sobre todo plasma (con una capa fina de glóbulos blancos y plaquetas)",
  "a4":"glóbulos rojos {p} %, plasma cerca del {q} %"
 },
 hi:{
  "sw.s.donate":"{m} kg का एक वयस्क रक्तदान शिविर में रक्त देता है।","sw.s.cut":"{m} kg के एक विद्यार्थी की उँगली कट जाती है, और प्लेटलेट्स छेद बंद करने के लिए दौड़ पड़ते हैं।","sw.s.altitude":"{m} kg का एक पर्वतारोही कई हफ़्तों से ऊँचे पहाड़ों पर रह रहा है।","sw.s.infection":"{m} kg के एक बच्चे को रोगाणुओं का संक्रमण है।","sw.s.other":"{m} kg का एक व्यक्ति रक्त की जाँच करवाता है।","sw.idea":"रक्त एक पीला द्रव (<b>प्लाज़्मा</b>) है जिसमें तीन तरह की कोशिकाएँ बहती हैं: <b>लाल रक्त कोशिकाएँ</b> ऑक्सीजन ले जाती हैं, <b>श्वेत रक्त कोशिकाएँ</b> रोगाणुओं से लड़ती हैं, और <b>प्लेटलेट्स</b> घाव को बंद करते हैं।","sw.drop":"एक नन्ही बूँद (1 µL, एक माइक्रोलीटर: लगभग पिन के सिर जितनी) में {R} मिलियन लाल कोशिकाएँ, {W} हज़ार श्वेत कोशिकाएँ और {P} हज़ार प्लेटलेट्स होते हैं: यानी <b>हर श्वेत कोशिका पर लगभग {ratio} लाल कोशिकाएँ</b>।","sw.vol":"शरीर के हर kg पर लगभग 70 mL रक्त होता है: 70 × {m} = {ml} mL ≈ <b>{V} L</b>। इसमें लगभग {NR} लाख करोड़ लाल कोशिकाएँ होती हैं!","sw.st.ok":"तीनों गिनतियाँ सामान्य सीमा में हैं।","sw.st.wh":"श्वेत कोशिकाएँ सामान्य से ज़्यादा हैं: शरीर रोगाणुओं से लड़ रहा है।","sw.st.wl":"श्वेत कोशिकाएँ सामान्य से कम हैं।","sw.st.pl":"प्लेटलेट्स कम हैं, इसलिए घाव से देर तक खून बहता है।","sw.st.ph":"प्लेटलेट्स सामान्य से ज़्यादा हैं।","sw.st.rl":"लाल कोशिकाएँ सामान्य से कम हैं (रक्ताल्पता): ऑक्सीजन कम पहुँचती है, इसलिए व्यक्ति थका हुआ महसूस करता है।","sw.st.rh":"ज़्यादा ऑक्सीजन ले जाने के लिए लाल कोशिकाएँ सामान्य से ज़्यादा हैं।","sw.doc":"असली रक्त जाँच डॉक्टर पढ़ते हैं: अगर आप बीमार महसूस करें, तो डॉक्टर को दिखाएँ।","sw.tryHi":"करके देखिए: श्वेत कोशिकाओं वाले स्लाइडर को 11 से नीचे लाइए और ऊपर के लाल लेबल को हरा होते देखिए।","sw.tryLo":"करके देखिए: श्वेत कोशिकाओं वाले स्लाइडर को 11 से ऊपर ले जाइए और ऊपर के लेबल को लाल होते देखिए: \"श्वेत कोशिकाएँ सामान्य से अधिक\"।",
  "dt1":"रक्त का थक्का: चोटिल ऊतक और पट्टिकाणु थ्रोम्बोप्लास्टिन छोड़ते हैं; Ca²⁺ के साथ यह प्रोथ्रोम्बिन को थ्रोम्बिन में बदलता है; थ्रोम्बिन घुलनशील फाइब्रिनोजन को फाइब्रिन के धागों में बदलता है जो रक्त कोशिकाओं को फँसा लेते हैं — थक्का। स्कंदन कारक बनाने के लिए विटामिन K चाहिए।","dt2":"लसीका (ऊतक द्रव): प्लाज़्मा केशिकाओं से कोशिकाओं के बीच के स्थानों में रिसता है, भोजन और O₂ लाता है पर इसमें कम प्रोटीन और लाल कणिकाएँ नहीं होतीं। लसीका वाहिकाएँ इसे शिराओं में लौटाती हैं; लसीका में प्रतिरक्षा के लिए बहुत लसीकाणु होते हैं और यह आंत के आक्षीर (लैक्टियल) से वसा सोखती है।","qz1":"रक्त स्कंदन में इस चरण के बाद क्या होता है: {x}?","sz1":"क्रम: चोट → थ्रोम्बोप्लास्टिन → (Ca²⁺) प्रोथ्रोम्बिन → थ्रोम्बिन → फाइब्रिनोजन → फाइब्रिन → थक्का","qz1.k0":"चोटिल ऊतक और पट्टिकाणु थ्रोम्बोप्लास्टिन छोड़ते हैं","qz1.a0":"प्रोथ्रोम्बिन थ्रोम्बिन में बदलता है (Ca²⁺ ज़रूरी)","qz1.k1":"प्रोथ्रोम्बिन थ्रोम्बिन बन चुका है","qz1.a1":"थ्रोम्बिन फाइब्रिनोजन को फाइब्रिन के धागों में बदलता है","qz1.k2":"फाइब्रिन के धागे घाव पर जाल बनाते हैं","qz1.a2":"रक्त कोशिकाएँ फँसती हैं और थक्का घाव बंद करता है","qz2":"लसीका: {x}","sz2":"लसीका वह ऊतक द्रव है जिसे लसीका वाहिकाएँ इकट्ठा करके रक्त में लौटाती हैं।","qz2.k0":"यह कहाँ से आती है?","qz2.a0":"केशिकाओं से कोशिकाओं के बीच के स्थानों में रिसे प्लाज़्मा से","qz2.k1":"यह प्लाज़्मा से कैसे अलग है?","qz2.a1":"कम प्रोटीन, लाल कणिकाएँ नहीं, बहुत लसीकाणु","qz2.k2":"छोटी आंत में कौन-सी लसीका वाहिकाएँ वसा सोखती हैं?","qz2.a2":"रसांकुरों के भीतर के आक्षीर (लैक्टियल)","qz2.k3":"अंत में यह कहाँ जाती है?","qz2.a3":"हृदय के पास की बड़ी शिराओं में वापस",
  "name":"रक्त के घटक और कार्य",
  "fsub":"शरीर में कोशिकाएँ = 1 µL में कोशिकाएँ × रक्त का आयतन; शरीर के हर किलो भार पर लगभग 70 mL रक्त",
  "idea":"रक्त पीला प्लाज़्मा है जिसमें तीन तरह की कोशिकाएँ बहती हैं: लाल रक्त कोशिकाएँ हीमोग्लोबिन से ऑक्सीजन ले जाती हैं, श्वेत रक्त कोशिकाएँ रोगाणुओं से लड़ती हैं, और प्लेटलेट्स (बिंबाणु) घाव पर थक्का बनाने में मदद करते हैं।",
  "p.R":"लाल रक्त कोशिकाएँ प्रति µL","p.W":"श्वेत रक्त कोशिकाएँ प्रति µL","p.P":"प्लेटलेट्स प्रति µL","p.m":"शरीर का भार",
  "ex.donate":"🩸 रक्तदान","ex.cut":"🩹 घाव पर थक्का","ex.altitude":"🏔️ ऊँचाई पर लाल कोशिकाएँ","ex.infection":"🦠 संक्रमण से लड़ती श्वेत कोशिकाएँ",
  "v.V":"रक्त का आयतन","v.hct":"लाल कोशिकाओं का भाग","v.NR":"शरीर में लाल कोशिकाएँ","v.ratio":"लाल : श्वेत","v.st":"रक्त गणना",
  "s.ok":"गणना सामान्य सीमा में","s.wh":"श्वेत कोशिकाएँ सामान्य से अधिक","s.wl":"श्वेत कोशिकाएँ सामान्य से कम","s.pl":"प्लेटलेट्स कम","s.ph":"प्लेटलेट्स सामान्य से अधिक","s.rl":"लाल कोशिकाएँ सामान्य से कम","s.rh":"लाल कोशिकाएँ सामान्य से अधिक",
  "t1":"इस रक्त के 1 µL में: {r} × 10⁶ लाल कोशिकाएँ, {w} × 10³ श्वेत कोशिकाएँ और {p} × 10³ प्लेटलेट्स, यानी हर श्वेत कोशिका पर लगभग {k} लाल कोशिकाएँ।",
  "t2":"{m} kg के शरीर में लगभग {v} L रक्त होता है (हर किलो पर 70 mL)। इसका {h} % भाग लाल कोशिकाएँ हैं; बाकी अधिकतर प्लाज़्मा है।",
  "t3.donate":"रक्तदाता लगभग 350–450 mL देता है, जो कुल रक्त के दसवें भाग से कम है। प्लाज़्मा एक-दो दिन में और लाल कोशिकाएँ कुछ हफ़्तों में वापस बन जाती हैं। कौन रक्तदान कर सकता है, यह डॉक्टर जाँचते हैं।",
  "t3.cut":"घाव पर प्लेटलेट्स आपस में चिपककर छेद बंद करते हैं, और फाइब्रिन के धागे लाल कोशिकाओं को फँसाकर थक्का बनाते हैं। साफ़ कपड़े से दबाएँ; गहरे घाव के लिए डॉक्टर को दिखाएँ।",
  "t3.altitude":"ऊँचे पहाड़ों पर हर साँस में ऑक्सीजन कम मिलती है, इसलिए कुछ हफ़्तों में शरीर अधिक लाल कोशिकाएँ बनाता है। कुछ खिलाड़ी इसी कारण वहाँ अभ्यास करते हैं।",
  "t3.infection":"श्वेत कोशिकाएँ रोगाणुओं को निगलती हैं और प्रतिरक्षी बनाती हैं, इसलिए संक्रमण में इनकी संख्या अक्सर बढ़ जाती है। रक्त जाँच का अर्थ केवल डॉक्टर बता सकते हैं: बीमार लगें तो डॉक्टर को दिखाएँ।",
  "t4.ok":"पूछिए: हर श्वेत कोशिका पर लगभग 700 लाल कोशिकाएँ क्यों होती हैं? (हर कोशिका को हमेशा ऑक्सीजन चाहिए; रोगाणु कभी-कभी ही आते हैं।)",
  "t4.wh":"अधिक श्वेत कोशिकाओं का अर्थ अक्सर यह होता है कि शरीर किसी संक्रमण से लड़ रहा है। यह केवल सामान्य जानकारी है: इसका अर्थ डॉक्टर तय करते हैं।",
  "t4.wl":"कम श्वेत कोशिकाओं से रोगाणुओं से लड़ना कठिन हो सकता है। इसका कारण डॉक्टर जाँचते हैं।",
  "t4.pl":"कम प्लेटलेट्स होने पर घाव से देर तक खून बहता है और आसानी से नील पड़ते हैं। डॉक्टर को यह जाँचना चाहिए।",
  "t4.ph":"किसी बीमारी या चोट के बाद प्लेटलेट्स बढ़ सकते हैं। इसका कारण डॉक्टर जाँचते हैं।",
  "t4.rl":"कम लाल कोशिकाएँ (रक्ताल्पता) यानी कम ऑक्सीजन: थकान और पीली त्वचा। लौह से भरपूर भोजन मदद करता है; कारण डॉक्टर पता करते हैं।",
  "t4.rh":"अधिक लाल कोशिकाएँ अधिक ऑक्सीजन ले जाती हैं, जैसे ऊँचाई पर रहने वाले लोगों में। बहुत गाढ़े रक्त की जाँच डॉक्टर करते हैं।",
  "c.plug":"प्लेटलेट्स घाव बंद करते हैं","c.lesso2":"यहाँ ऊपर ऑक्सीजन कम","c.doctor":"बीमार? डॉक्टर को दिखाएँ","c.drop":"सूक्ष्मदर्शी में एक बूँद (पैमाने पर नहीं)",
  "c.red":"लाल कोशिकाएँ","c.white":"श्वेत कोशिकाएँ","c.plt":"प्लेटलेट्स","c.nr":"लाल कोशिकाएँ: {n} × 10¹²","c.plasma":"प्लाज़्मा {p} %","c.cells":"लाल कोशिकाएँ {p} %","c.band":"हरी पट्टी = सामान्य सीमा",
  "q1":"बोर्ड पर: शरीर का भार {m} kg, प्रति µL {r} × 10⁶ लाल कोशिकाएँ। रक्त का आयतन और शरीर में लाल कोशिकाओं की संख्या ज्ञात कीजिए।",
  "s1a":"रक्त का आयतन ≈ 70 mL × {m} = {v} L = {v} × 10⁶ µL",
  "s1b":"लाल कोशिकाएँ = {r} × 10⁶ × {v} × 10⁶ = {n} × 10¹²",
  "a1":"{v} L रक्त; लगभग {n} × 10¹² लाल कोशिकाएँ",
  "q2":"एक रक्त जाँच में हर µL में {r} × 10⁶ लाल और {w} × 10³ श्वेत कोशिकाएँ हैं। हर श्वेत कोशिका पर कितनी लाल कोशिकाएँ हैं?",
  "s2a":"दोनों को साधारण संख्या में लिखें: {a} और {b}",
  "a2":"हर श्वेत कोशिका पर लगभग {k} लाल कोशिकाएँ",
  "q3":"{m} kg का एक रक्तदाता {d} mL रक्त देता है। यह शरीर के रक्त का लगभग कितना प्रतिशत है? (रक्त ≈ 70 mL प्रति किलो)",
  "s3a":"रक्त का आयतन = 70 × {m} = {v} mL",
  "a3":"रक्त का लगभग {p} %",
  "q4":"रक्त की एक नली घुमाई जाती है। रक्त {h} cm ऊँचा है और नीचे लाल कोशिकाओं की परत {r} cm है। लाल कोशिकाएँ कितने प्रतिशत हैं?",
  "s4b":"बाकी {q} % अधिकतर प्लाज़्मा है (श्वेत कोशिकाओं और प्लेटलेट्स की पतली परत के साथ)",
  "a4":"लाल कोशिकाएँ {p} %, प्लाज़्मा लगभग {q} %"
 },
 te:{
  "sw.s.donate":"{m} kg బరువున్న ఒక పెద్దవారు రక్తదాన శిబిరంలో రక్తం ఇస్తారు.","sw.s.cut":"{m} kg బరువున్న ఒక విద్యార్థికి వేలు తెగుతుంది, రక్త ఫలకికలు ఆ రంధ్రాన్ని మూయడానికి పరుగెత్తుతాయి.","sw.s.altitude":"{m} kg బరువున్న ఒక పర్వతారోహకుడు వారాలుగా ఎత్తైన కొండల్లో ఉంటున్నాడు.","sw.s.infection":"{m} kg బరువున్న ఒక పిల్లవాడికి సూక్ష్మజీవుల సంక్రమణ ఉంది.","sw.s.other":"{m} kg బరువున్న ఒకరు రక్త పరీక్ష చేయించుకుంటారు.","sw.idea":"రక్తం ఒక పసుపు రంగు ద్రవం (<b>ప్లాస్మా</b>), అది మూడు రకాల కణాలను తీసుకెళ్తుంది: <b>ఎర్ర రక్త కణాలు</b> ఆక్సిజన్‌ను తీసుకెళ్తాయి, <b>తెల్ల రక్త కణాలు</b> సూక్ష్మజీవులతో పోరాడతాయి, <b>రక్త ఫలకికలు</b> గాయాలను మూస్తాయి.","sw.drop":"ఒక చిన్న చుక్కలో (1 µL, ఒక మైక్రోలీటరు: సుమారు గుండుసూది తల అంత) {R} మిలియన్ ఎర్ర కణాలు, {W} వేల తెల్ల కణాలు, {P} వేల రక్త ఫలకికలు ఉంటాయి: అంటే <b>ప్రతి తెల్ల కణానికి సుమారు {ratio} ఎర్ర కణాలు</b>.","sw.vol":"శరీరంలో ప్రతి kg కి సుమారు 70 mL రక్తం ఉంటుంది: 70 × {m} = {ml} mL ≈ <b>{V} L</b>. అందులో సుమారు {NR} లక్షల కోట్ల ఎర్ర కణాలు ఉంటాయి!","sw.st.ok":"మూడు లెక్కలూ సాధారణ పరిధిలో ఉన్నాయి.","sw.st.wh":"తెల్ల కణాలు సాధారణం కంటే ఎక్కువగా ఉన్నాయి: శరీరం సూక్ష్మజీవులతో పోరాడుతోంది.","sw.st.wl":"తెల్ల కణాలు సాధారణం కంటే తక్కువగా ఉన్నాయి.","sw.st.pl":"రక్త ఫలకికలు తక్కువగా ఉన్నాయి, కాబట్టి గాయాల నుంచి ఎక్కువసేపు రక్తం కారుతుంది.","sw.st.ph":"రక్త ఫలకికలు సాధారణం కంటే ఎక్కువగా ఉన్నాయి.","sw.st.rl":"ఎర్ర కణాలు సాధారణం కంటే తక్కువగా ఉన్నాయి (రక్తహీనత): ఆక్సిజన్ తక్కువగా అందుతుంది, కాబట్టి ఆ వ్యక్తికి అలసటగా ఉంటుంది.","sw.st.rh":"ఎక్కువ ఆక్సిజన్‌ను తీసుకెళ్లడానికి ఎర్ర కణాలు సాధారణం కంటే ఎక్కువగా ఉన్నాయి.","sw.doc":"నిజమైన రక్త పరీక్షలను వైద్యుడు చదువుతారు: మీకు ఒంట్లో బాగోలేకపోతే వైద్యుడిని సంప్రదించండి.","sw.tryHi":"ప్రయత్నించండి: తెల్ల కణాల స్లైడర్‌ను 11 కంటే కిందికి తగ్గించి, పైన ఉన్న ఎరుపు గుర్తు ఆకుపచ్చగా మారడం చూడండి.","sw.tryLo":"ప్రయత్నించండి: తెల్ల కణాల స్లైడర్‌ను 11 కంటే పైకి పెంచి, పైన ఉన్న గుర్తు ఎరుపుగా మారడం చూడండి: \"తెల్ల కణాలు సాధారణం కంటే ఎక్కువ\".",
  "dt1":"రక్తం గడ్డకట్టడం: గాయపడిన కణజాలం, రక్తఫలకికలు థ్రాంబోప్లాస్టిన్‌ను విడుదల చేస్తాయి; Ca²⁺ తో అది ప్రోథ్రాంబిన్‌ను థ్రాంబిన్‌గా మారుస్తుంది; థ్రాంబిన్ కరిగే ఫైబ్రినోజెన్‌ను ఫైబ్రిన్ దారాలుగా మారుస్తుంది, అవి రక్తకణాలను బంధిస్తాయి — గడ్డ. గడ్డకట్టే కారకాల తయారీకి విటమిన్ K అవసరం.","dt2":"శోషరసం (కణజాల ద్రవం): ప్లాస్మా రక్తకేశనాళికల నుండి కణాల మధ్య ఖాళీల్లోకి స్రవిస్తుంది, ఆహారం, O₂ తెస్తుంది కానీ ప్రోటీన్లు తక్కువ, ఎర్ర రక్తకణాలు ఉండవు. శోషరస నాళాలు దాన్ని సిరలకు తిరిగి చేరుస్తాయి; శోషరసంలో రోగనిరోధకతకు చాలా లింఫోసైట్లు ఉంటాయి, ప్రేగులోని లాక్టియల్స్ ద్వారా కొవ్వులను శోషిస్తుంది.","qz1":"రక్తం గడ్డకట్టేటప్పుడు ఈ దశ తర్వాత ఏమవుతుంది: {x}?","sz1":"క్రమం: గాయం → థ్రాంబోప్లాస్టిన్ → (Ca²⁺) ప్రోథ్రాంబిన్ → థ్రాంబిన్ → ఫైబ్రినోజెన్ → ఫైబ్రిన్ → గడ్డ","qz1.k0":"గాయపడిన కణజాలం, రక్తఫలకికలు థ్రాంబోప్లాస్టిన్ విడుదల చేస్తాయి","qz1.a0":"ప్రోథ్రాంబిన్ థ్రాంబిన్‌గా మారుతుంది (Ca²⁺ అవసరం)","qz1.k1":"ప్రోథ్రాంబిన్ థ్రాంబిన్‌గా మారింది","qz1.a1":"థ్రాంబిన్ ఫైబ్రినోజెన్‌ను ఫైబ్రిన్ దారాలుగా మారుస్తుంది","qz1.k2":"ఫైబ్రిన్ దారాలు గాయం వద్ద వల ఏర్పరుస్తాయి","qz1.a2":"రక్తకణాలు చిక్కుకుని గడ్డ గాయాన్ని మూసేస్తుంది","qz2":"శోషరసం: {x}","sz2":"శోషరస నాళాలు సేకరించి రక్తానికి తిరిగి చేర్చే కణజాల ద్రవమే శోషరసం.","qz2.k0":"అది ఎక్కడి నుండి వస్తుంది?","qz2.a0":"రక్తకేశనాళికల నుండి కణాల మధ్య ఖాళీల్లోకి స్రవించిన ప్లాస్మా నుండి","qz2.k1":"అది ప్లాస్మా నుండి ఎలా భిన్నం?","qz2.a1":"ప్రోటీన్లు తక్కువ, ఎర్ర రక్తకణాలు లేవు, లింఫోసైట్లు ఎక్కువ","qz2.k2":"చిన్న ప్రేగులో కొవ్వును శోషించే శోషరస నాళాలు ఏవి?","qz2.a2":"సూక్ష్మచూషకాల లోపలి లాక్టియల్స్","qz2.k3":"చివరికి అది ఎక్కడికి వెళ్తుంది?","qz2.a3":"గుండె దగ్గరి పెద్ద సిరల్లోకి తిరిగి",
  "name":"రక్త అంశాలు, వాటి విధులు",
  "fsub":"శరీరంలో కణాలు = 1 µL లో కణాలు × రక్త ఘనపరిమాణం; శరీర బరువులో ప్రతి కిలోకు సుమారు 70 mL రక్తం",
  "idea":"రక్తం అంటే పసుపు రంగు ప్లాస్మాలో మూడు రకాల కణాలు: ఎర్ర రక్త కణాలు హిమోగ్లోబిన్‌తో ఆక్సిజన్‌ను తీసుకెళ్తాయి, తెల్ల రక్త కణాలు సూక్ష్మజీవులతో పోరాడతాయి, రక్త ఫలకికలు గాయం దగ్గర రక్తం గడ్డకట్టడానికి సహాయపడతాయి.",
  "p.R":"µL కు ఎర్ర రక్త కణాలు","p.W":"µL కు తెల్ల రక్త కణాలు","p.P":"µL కు రక్త ఫలకికలు","p.m":"శరీర బరువు",
  "ex.donate":"🩸 రక్తదానం","ex.cut":"🩹 గాయం వద్ద గడ్డకట్టడం","ex.altitude":"🏔️ ఎత్తైన ప్రదేశంలో ఎర్ర కణాలు","ex.infection":"🦠 సంక్రమణతో పోరాడే తెల్ల కణాలు",
  "v.V":"రక్త ఘనపరిమాణం","v.hct":"ఎర్ర కణాల భాగం","v.NR":"శరీరంలో ఎర్ర కణాలు","v.ratio":"ఎర్ర : తెల్ల","v.st":"రక్త గణన",
  "s.ok":"గణనలు సాధారణ పరిధిలో","s.wh":"తెల్ల కణాలు సాధారణం కంటే ఎక్కువ","s.wl":"తెల్ల కణాలు సాధారణం కంటే తక్కువ","s.pl":"ఫలకికలు తక్కువ","s.ph":"ఫలకికలు సాధారణం కంటే ఎక్కువ","s.rl":"ఎర్ర కణాలు సాధారణం కంటే తక్కువ","s.rh":"ఎర్ర కణాలు సాధారణం కంటే ఎక్కువ",
  "t1":"ఈ రక్తంలో 1 µL లో: {r} × 10⁶ ఎర్ర కణాలు, {w} × 10³ తెల్ల కణాలు, {p} × 10³ ఫలకికలు; అంటే ప్రతి తెల్ల కణానికి సుమారు {k} ఎర్ర కణాలు.",
  "t2":"{m} kg శరీరంలో సుమారు {v} L రక్తం ఉంటుంది (కిలోకు 70 mL). అందులో {h} % ఎర్ర కణాలు; మిగిలినది ఎక్కువగా ప్లాస్మా.",
  "t3.donate":"దాత సుమారు 350–450 mL ఇస్తారు, ఇది మొత్తం రక్తంలో పదో వంతు కంటే తక్కువ. ప్లాస్మా ఒకటి రెండు రోజుల్లో, ఎర్ర కణాలు కొన్ని వారాల్లో తిరిగి తయారవుతాయి. ఎవరు రక్తదానం చేయవచ్చో వైద్యులు పరీక్షిస్తారు.",
  "t3.cut":"గాయం వద్ద ఫలకికలు ఒకదానికొకటి అంటుకుని రంధ్రాన్ని మూసేస్తాయి, ఫైబ్రిన్ దారాలు ఎర్ర కణాలను పట్టి గడ్డను ఏర్పరుస్తాయి. శుభ్రమైన గుడ్డతో నొక్కండి; లోతైన గాయానికి వైద్యుడిని చూడండి.",
  "t3.altitude":"ఎత్తైన కొండలపై ప్రతి శ్వాసలో ఆక్సిజన్ తక్కువ, కాబట్టి కొన్ని వారాల్లో శరీరం ఎక్కువ ఎర్ర కణాలను తయారు చేస్తుంది. అందుకే కొందరు క్రీడాకారులు అక్కడ సాధన చేస్తారు.",
  "t3.infection":"తెల్ల కణాలు సూక్ష్మజీవులను మింగుతాయి, ప్రతిరక్షకాలను తయారు చేస్తాయి; అందుకే సంక్రమణ సమయంలో వాటి సంఖ్య తరచుగా పెరుగుతుంది. రక్త పరీక్షను వైద్యుడు మాత్రమే అర్థం చెప్పగలరు: అనారోగ్యంగా ఉంటే వైద్యుడిని చూడండి.",
  "t4.ok":"అడగండి: ప్రతి తెల్ల కణానికి సుమారు 700 ఎర్ర కణాలు ఎందుకు? (ప్రతి కణానికి ఎప్పుడూ ఆక్సిజన్ కావాలి; సూక్ష్మజీవులు అప్పుడప్పుడే వస్తాయి.)",
  "t4.wh":"తెల్ల కణాలు ఎక్కువగా ఉంటే సాధారణంగా శరీరం ఏదో సంక్రమణతో పోరాడుతోందని అర్థం. ఇది సాధారణ జ్ఞానం మాత్రమే: అర్థాన్ని వైద్యుడు నిర్ణయిస్తారు.",
  "t4.wl":"తెల్ల కణాలు తక్కువగా ఉంటే సూక్ష్మజీవులతో పోరాడటం కష్టం కావచ్చు. కారణాన్ని వైద్యుడు పరీక్షిస్తారు.",
  "t4.pl":"ఫలకికలు తక్కువగా ఉంటే గాయం నుండి ఎక్కువ సేపు రక్తం కారుతుంది, సులభంగా కమిలిపోతుంది. దీన్ని వైద్యుడు పరీక్షించాలి.",
  "t4.ph":"ఏదైనా జబ్బు లేదా గాయం తర్వాత ఫలకికలు పెరగవచ్చు. కారణాన్ని వైద్యుడు పరీక్షిస్తారు.",
  "t4.rl":"ఎర్ర కణాలు తక్కువ (రక్తహీనత) అంటే ఆక్సిజన్ తక్కువ: అలసట, పాలిపోయిన చర్మం. ఇనుము ఎక్కువగా ఉన్న ఆహారం సహాయపడుతుంది; కారణాన్ని వైద్యుడు కనుగొంటారు.",
  "t4.rh":"ఎక్కువ ఎర్ర కణాలు ఎక్కువ ఆక్సిజన్‌ను తీసుకెళ్తాయి, ఎత్తైన ప్రదేశాల్లో నివసించే వారిలోలా. చాలా చిక్కటి రక్తాన్ని వైద్యుడు పరీక్షిస్తారు.",
  "c.plug":"ఫలకికలు గాయాన్ని మూసేస్తాయి","c.lesso2":"ఇక్కడ పైన ఆక్సిజన్ తక్కువ","c.doctor":"అనారోగ్యమా? వైద్యుడిని చూడండి","c.drop":"సూక్ష్మదర్శినిలో ఒక చుక్క (కొలమానం కాదు)",
  "c.red":"ఎర్ర కణాలు","c.white":"తెల్ల కణాలు","c.plt":"ఫలకికలు","c.nr":"ఎర్ర కణాలు: {n} × 10¹²","c.plasma":"ప్లాస్మా {p} %","c.cells":"ఎర్ర కణాలు {p} %","c.band":"ఆకుపచ్చ పట్టీ = సాధారణ పరిధి",
  "q1":"బోర్డుపై: శరీర బరువు {m} kg, µL కు {r} × 10⁶ ఎర్ర కణాలు. రక్త ఘనపరిమాణాన్ని, శరీరంలోని ఎర్ర కణాల సంఖ్యను కనుగొనండి.",
  "s1a":"రక్త ఘనపరిమాణం ≈ 70 mL × {m} = {v} L = {v} × 10⁶ µL",
  "s1b":"ఎర్ర కణాలు = {r} × 10⁶ × {v} × 10⁶ = {n} × 10¹²",
  "a1":"{v} L రక్తం; సుమారు {n} × 10¹² ఎర్ర కణాలు",
  "q2":"ఒక రక్త పరీక్షలో ప్రతి µL లో {r} × 10⁶ ఎర్ర కణాలు, {w} × 10³ తెల్ల కణాలు ఉన్నాయి. ప్రతి తెల్ల కణానికి ఎన్ని ఎర్ర కణాలు?",
  "s2a":"రెండింటినీ సాధారణ సంఖ్యలుగా రాయండి: {a}, {b}",
  "a2":"ప్రతి తెల్ల కణానికి సుమారు {k} ఎర్ర కణాలు",
  "q3":"{m} kg బరువున్న దాత {d} mL రక్తం ఇస్తారు. అది శరీర రక్తంలో సుమారు ఎంత శాతం? (రక్తం ≈ కిలోకు 70 mL)",
  "s3a":"రక్త ఘనపరిమాణం = 70 × {m} = {v} mL",
  "a3":"రక్తంలో సుమారు {p} %",
  "q4":"రక్తం ఉన్న ఒక నాళికను తిప్పారు. రక్తం {h} cm ఎత్తు, అడుగున ఎర్ర కణాల పొర {r} cm. ఎర్ర కణాలు ఎంత శాతం?",
  "s4b":"మిగిలిన {q} % ఎక్కువగా ప్లాస్మా (తెల్ల కణాలు, ఫలకికల పలుచని పొరతో)",
  "a4":"ఎర్ర కణాలు {p} %, ప్లాస్మా సుమారు {q} %"
 },
 ta:{
  "sw.s.donate":"{m} kg எடையுள்ள ஒரு பெரியவர் இரத்த தான முகாமில் இரத்தம் கொடுக்கிறார்.","sw.s.cut":"{m} kg எடையுள்ள ஒரு மாணவருக்கு விரல் வெட்டுப்படுகிறது, தட்டணுக்கள் அந்தத் துளையை அடைக்க விரைகின்றன.","sw.s.altitude":"{m} kg எடையுள்ள ஒரு மலையேறி பல வாரங்களாக உயரமான மலைகளில் வசிக்கிறார்.","sw.s.infection":"{m} kg எடையுள்ள ஒரு குழந்தைக்குக் கிருமித் தொற்று உள்ளது.","sw.s.other":"{m} kg எடையுள்ள ஒருவர் இரத்தப் பரிசோதனை செய்துகொள்கிறார்.","sw.idea":"இரத்தம் ஒரு மஞ்சள் நிற திரவம் (<b>பிளாஸ்மா</b>), அது மூன்று வகை செல்களைக் கொண்டு செல்கிறது: <b>சிவப்பணுக்கள்</b> ஆக்சிஜனைக் கடத்துகின்றன, <b>வெள்ளையணுக்கள்</b> கிருமிகளுடன் போராடுகின்றன, <b>தட்டணுக்கள்</b> காயங்களை அடைக்கின்றன.","sw.drop":"ஒரு சிறு துளியில் (1 µL, ஒரு மைக்ரோலிட்டர்: ஏறக்குறைய குண்டூசித் தலை அளவு) {R} மில்லியன் சிவப்பணுக்கள், {W} ஆயிரம் வெள்ளையணுக்கள், {P} ஆயிரம் தட்டணுக்கள் உள்ளன: அதாவது <b>ஒவ்வொரு வெள்ளையணுவுக்கும் ஏறக்குறைய {ratio} சிவப்பணுக்கள்</b>.","sw.vol":"உடலின் ஒவ்வொரு kg க்கும் ஏறக்குறைய 70 mL இரத்தம் உள்ளது: 70 × {m} = {ml} mL ≈ <b>{V} L</b>. அதில் ஏறக்குறைய {NR} லட்சம் கோடி சிவப்பணுக்கள் உள்ளன!","sw.st.ok":"மூன்று எண்ணிக்கைகளும் வழக்கமான வரம்பில் உள்ளன.","sw.st.wh":"வெள்ளையணுக்கள் வழக்கத்தை விட அதிகம்: உடல் கிருமிகளுடன் போராடுகிறது.","sw.st.wl":"வெள்ளையணுக்கள் வழக்கத்தை விடக் குறைவு.","sw.st.pl":"தட்டணுக்கள் குறைவு, எனவே காயங்களில் நீண்ட நேரம் இரத்தம் வடிகிறது.","sw.st.ph":"தட்டணுக்கள் வழக்கத்தை விட அதிகம்.","sw.st.rl":"சிவப்பணுக்கள் வழக்கத்தை விடக் குறைவு (இரத்தசோகை): ஆக்சிஜன் குறைவாகக் கிடைப்பதால் அந்த நபர் சோர்வாக உணர்கிறார்.","sw.st.rh":"அதிக ஆக்சிஜனைக் கடத்துவதற்காகச் சிவப்பணுக்கள் வழக்கத்தை விட அதிகம்.","sw.doc":"உண்மையான இரத்தப் பரிசோதனைகளை மருத்துவர்தான் படிப்பார்: உடல்நலம் சரியில்லை என்றால் மருத்துவரை அணுகுங்கள்.","sw.tryHi":"முயன்று பாருங்கள்: வெள்ளையணு நகர்த்தியை 11 க்குக் கீழே குறைத்து, மேலே உள்ள சிவப்புக் குறிப்பு பச்சையாக மாறுவதைப் பாருங்கள்.","sw.tryLo":"முயன்று பாருங்கள்: வெள்ளையணு நகர்த்தியை 11 க்கு மேலே உயர்த்தி, மேலே உள்ள குறிப்பு சிவப்பாக மாறுவதைப் பாருங்கள்: \"வெள்ளையணுக்கள் வழக்கத்தை விட அதிகம்\".",
  "dt1":"இரத்த உறைதல்: காயமடைந்த திசுவும் இரத்தத் தட்டுகளும் திராம்போபிளாஸ்டினை வெளியிடுகின்றன; Ca²⁺ உடன் அது புரோத்ராம்பினை த்ராம்பினாக மாற்றுகிறது; த்ராம்பின் கரையும் ஃபைப்ரினோஜனை ஃபைப்ரின் இழைகளாக மாற்றுகிறது, அவை இரத்தச் செல்களைச் சிக்கவைக்கின்றன — உறைவு. உறைதல் காரணிகளை உருவாக்க வைட்டமின் K தேவை.","dt2":"நிணநீர் (திசு திரவம்): பிளாஸ்மா நுண்குழாய்களிலிருந்து செல்களுக்கு இடையிலான இடைவெளிகளுக்குக் கசிந்து உணவையும் O₂ வையும் தருகிறது; இதில் புரதம் குறைவு, சிவப்பணுக்கள் இல்லை. நிணநீர்க் குழாய்கள் அதைச் சிரைகளுக்குத் திருப்புகின்றன; நிணநீரில் நோய்த்தடைக்காக நிறைய லிம்போசைட்டுகள் உள்ளன, குடலின் லேக்டியல்கள் வழியே கொழுப்பை உறிஞ்சுகிறது.","qz1":"இரத்த உறைதலில் இந்தப் படிக்குப் பின் என்ன நடக்கும்: {x}?","sz1":"வரிசை: காயம் → திராம்போபிளாஸ்டின் → (Ca²⁺) புரோத்ராம்பின் → த்ராம்பின் → ஃபைப்ரினோஜன் → ஃபைப்ரின் → உறைவு","qz1.k0":"காயமடைந்த திசுவும் இரத்தத் தட்டுகளும் திராம்போபிளாஸ்டினை வெளியிடுகின்றன","qz1.a0":"புரோத்ராம்பின் த்ராம்பினாக மாறுகிறது (Ca²⁺ தேவை)","qz1.k1":"புரோத்ராம்பின் த்ராம்பினாக மாறிவிட்டது","qz1.a1":"த்ராம்பின் ஃபைப்ரினோஜனை ஃபைப்ரின் இழைகளாக மாற்றுகிறது","qz1.k2":"ஃபைப்ரின் இழைகள் காயத்தில் வலை பின்னுகின்றன","qz1.a2":"இரத்தச் செல்கள் சிக்கி உறைவு காயத்தை மூடுகிறது","qz2":"நிணநீர்: {x}","sz2":"நிணநீர்க் குழாய்கள் சேகரித்து இரத்தத்துக்குத் திருப்பும் திசு திரவமே நிணநீர்.","qz2.k0":"அது எங்கிருந்து வருகிறது?","qz2.a0":"நுண்குழாய்களிலிருந்து செல் இடைவெளிகளுக்குக் கசிந்த பிளாஸ்மாவிலிருந்து","qz2.k1":"அது பிளாஸ்மாவிலிருந்து எப்படி வேறுபடுகிறது?","qz2.a1":"புரதம் குறைவு, சிவப்பணுக்கள் இல்லை, லிம்போசைட்டுகள் அதிகம்","qz2.k2":"சிறுகுடலில் கொழுப்பை உறிஞ்சும் நிணநீர்க் குழாய்கள் எவை?","qz2.a2":"குடலுறிஞ்சிகளுக்குள் உள்ள லேக்டியல்கள்","qz2.k3":"இறுதியில் அது எங்கு செல்கிறது?","qz2.a3":"இதயத்தருகே உள்ள பெரிய சிரைகளுக்குத் திரும்பி",
  "name":"இரத்தத்தின் கூறுகளும் பணிகளும்",
  "fsub":"உடலில் உள்ள செல்கள் = 1 µL இல் உள்ள செல்கள் × இரத்தக் கொள்ளளவு; உடல் எடையின் ஒவ்வொரு கிலோவுக்கும் சுமார் 70 mL இரத்தம்",
  "idea":"இரத்தம் என்பது மஞ்சள் நிறப் பிளாஸ்மாவில் மூன்று வகை செல்கள்: சிவப்பணுக்கள் ஹீமோகுளோபின் மூலம் ஆக்சிஜனைக் கடத்துகின்றன, வெள்ளையணுக்கள் நோய்க்கிருமிகளுடன் போராடுகின்றன, தட்டணுக்கள் காயத்தில் இரத்தம் உறைய உதவுகின்றன.",
  "p.R":"µL இல் சிவப்பணுக்கள்","p.W":"µL இல் வெள்ளையணுக்கள்","p.P":"µL இல் தட்டணுக்கள்","p.m":"உடல் எடை",
  "ex.donate":"🩸 இரத்த தானம்","ex.cut":"🩹 காயத்தில் இரத்தம் உறைதல்","ex.altitude":"🏔️ உயரத்தில் சிவப்பணுக்கள்","ex.infection":"🦠 தொற்றுடன் போராடும் வெள்ளையணுக்கள்",
  "v.V":"இரத்தக் கொள்ளளவு","v.hct":"சிவப்பணுக்களின் பங்கு","v.NR":"உடலில் சிவப்பணுக்கள்","v.ratio":"சிவப்பு : வெள்ளை","v.st":"இரத்த எண்ணிக்கை",
  "s.ok":"எண்ணிக்கைகள் வழக்கமான அளவில்","s.wh":"வெள்ளையணுக்கள் வழக்கத்தை விட அதிகம்","s.wl":"வெள்ளையணுக்கள் வழக்கத்தை விடக் குறைவு","s.pl":"தட்டணுக்கள் குறைவு","s.ph":"தட்டணுக்கள் வழக்கத்தை விட அதிகம்","s.rl":"சிவப்பணுக்கள் வழக்கத்தை விடக் குறைவு","s.rh":"சிவப்பணுக்கள் வழக்கத்தை விட அதிகம்",
  "t1":"இந்த இரத்தத்தின் 1 µL இல்: {r} × 10⁶ சிவப்பணுக்கள், {w} × 10³ வெள்ளையணுக்கள், {p} × 10³ தட்டணுக்கள்; அதாவது ஒவ்வொரு வெள்ளையணுவுக்கும் சுமார் {k} சிவப்பணுக்கள்.",
  "t2":"{m} kg உடலில் சுமார் {v} L இரத்தம் உள்ளது (கிலோவுக்கு 70 mL). அதில் {h} % சிவப்பணுக்கள்; மீதி பெரும்பாலும் பிளாஸ்மா.",
  "t3.donate":"கொடையாளர் சுமார் 350–450 mL தருகிறார், இது மொத்த இரத்தத்தில் பத்தில் ஒரு பங்கை விடக் குறைவு. பிளாஸ்மா ஓரிரு நாளிலும் சிவப்பணுக்கள் சில வாரங்களிலும் மீண்டும் உருவாகின்றன. யார் தானம் செய்யலாம் என்பதை மருத்துவர்கள் சோதிக்கிறார்கள்.",
  "t3.cut":"காயத்தில் தட்டணுக்கள் ஒன்றோடொன்று ஒட்டி துளையை அடைக்கின்றன; ஃபைப்ரின் இழைகள் சிவப்பணுக்களைப் பிடித்து உறைகட்டியை உருவாக்குகின்றன. சுத்தமான துணியால் அழுத்துங்கள்; ஆழமான காயத்துக்கு மருத்துவரைப் பாருங்கள்.",
  "t3.altitude":"உயரமான மலைகளில் ஒவ்வொரு மூச்சிலும் ஆக்சிஜன் குறைவு, அதனால் சில வாரங்களில் உடல் அதிக சிவப்பணுக்களை உருவாக்குகிறது. இதற்காகச் சில விளையாட்டு வீரர்கள் அங்கே பயிற்சி செய்கிறார்கள்.",
  "t3.infection":"வெள்ளையணுக்கள் கிருமிகளை விழுங்குகின்றன, எதிர்ப்பான்களை உருவாக்குகின்றன; அதனால் தொற்றின் போது அவற்றின் எண்ணிக்கை அடிக்கடி உயர்கிறது. இரத்தப் பரிசோதனையை மருத்துவர் மட்டுமே விளக்க முடியும்: உடல்நலம் சரியில்லை என்றால் மருத்துவரைப் பாருங்கள்.",
  "t4.ok":"கேளுங்கள்: ஒவ்வொரு வெள்ளையணுவுக்கும் சுமார் 700 சிவப்பணுக்கள் ஏன்? (ஒவ்வொரு செல்லுக்கும் எப்போதும் ஆக்சிஜன் தேவை; கிருமிகள் எப்போதாவதுதான் வருகின்றன.)",
  "t4.wh":"வெள்ளையணுக்கள் அதிகம் என்றால் பொதுவாக உடல் ஒரு தொற்றுடன் போராடுகிறது என்று பொருள். இது பொது அறிவு மட்டுமே: பொருளை மருத்துவர் முடிவு செய்வார்.",
  "t4.wl":"வெள்ளையணுக்கள் குறைவாக இருந்தால் கிருமிகளுடன் போராடுவது கடினமாகலாம். காரணத்தை மருத்துவர் சோதிப்பார்.",
  "t4.pl":"தட்டணுக்கள் குறைவாக இருந்தால் காயத்தில் நீண்ட நேரம் இரத்தம் வடியும், எளிதில் சிராய்ப்பு வரும். இதை மருத்துவர் சோதிக்க வேண்டும்.",
  "t4.ph":"ஒரு நோய் அல்லது காயத்துக்குப் பிறகு தட்டணுக்கள் அதிகரிக்கலாம். காரணத்தை மருத்துவர் சோதிப்பார்.",
  "t4.rl":"சிவப்பணுக்கள் குறைவு (இரத்தசோகை) என்றால் ஆக்சிஜன் குறைவு: களைப்பு, வெளிறிய தோல். இரும்புச்சத்து நிறைந்த உணவு உதவும்; காரணத்தை மருத்துவர் கண்டறிவார்.",
  "t4.rh":"அதிக சிவப்பணுக்கள் அதிக ஆக்சிஜனைக் கடத்துகின்றன, உயரமான இடங்களில் வாழ்பவர்களிடம் போல. மிகவும் கெட்டியான இரத்தத்தை மருத்துவர் சோதிப்பார்.",
  "c.plug":"தட்டணுக்கள் காயத்தை அடைக்கின்றன","c.lesso2":"இங்கே மேலே ஆக்சிஜன் குறைவு","c.doctor":"உடல்நலக் குறைவா? மருத்துவரைப் பாருங்கள்","c.drop":"நுண்ணோக்கியில் ஒரு துளி (அளவுப்படி அல்ல)",
  "c.red":"சிவப்பணுக்கள்","c.white":"வெள்ளையணுக்கள்","c.plt":"தட்டணுக்கள்","c.nr":"சிவப்பணுக்கள்: {n} × 10¹²","c.plasma":"பிளாஸ்மா {p} %","c.cells":"சிவப்பணுக்கள் {p} %","c.band":"பச்சைப் பட்டை = வழக்கமான அளவு",
  "q1":"பலகையில்: உடல் எடை {m} kg, µL இல் {r} × 10⁶ சிவப்பணுக்கள். இரத்தக் கொள்ளளவையும் உடலில் உள்ள சிவப்பணுக்களின் எண்ணிக்கையையும் காண்க.",
  "s1a":"இரத்தக் கொள்ளளவு ≈ 70 mL × {m} = {v} L = {v} × 10⁶ µL",
  "s1b":"சிவப்பணுக்கள் = {r} × 10⁶ × {v} × 10⁶ = {n} × 10¹²",
  "a1":"{v} L இரத்தம்; சுமார் {n} × 10¹² சிவப்பணுக்கள்",
  "q2":"ஒரு இரத்தப் பரிசோதனையில் ஒவ்வொரு µL இலும் {r} × 10⁶ சிவப்பணுக்களும் {w} × 10³ வெள்ளையணுக்களும் உள்ளன. ஒவ்வொரு வெள்ளையணுவுக்கும் எத்தனை சிவப்பணுக்கள்?",
  "s2a":"இரண்டையும் சாதாரண எண்களாக எழுதுங்கள்: {a}, {b}",
  "a2":"ஒவ்வொரு வெள்ளையணுவுக்கும் சுமார் {k} சிவப்பணுக்கள்",
  "q3":"{m} kg எடையுள்ள கொடையாளர் {d} mL இரத்தம் தருகிறார். அது உடல் இரத்தத்தில் சுமார் எத்தனை சதவீதம்? (இரத்தம் ≈ கிலோவுக்கு 70 mL)",
  "s3a":"இரத்தக் கொள்ளளவு = 70 × {m} = {v} mL",
  "a3":"இரத்தத்தில் சுமார் {p} %",
  "q4":"இரத்தம் உள்ள ஒரு குழாய் சுழற்றப்படுகிறது. இரத்தம் {h} cm உயரம், அடியில் சிவப்பணு அடுக்கு {r} cm. சிவப்பணுக்கள் எத்தனை சதவீதம்?",
  "s4b":"மீதமுள்ள {q} % பெரும்பாலும் பிளாஸ்மா (வெள்ளையணுக்கள், தட்டணுக்களின் மெல்லிய அடுக்குடன்)",
  "a4":"சிவப்பணுக்கள் {p} %, பிளாஸ்மா சுமார் {q} %"
 },
 kn:{
  "sw.s.donate":"{m} kg ತೂಕದ ಒಬ್ಬ ವಯಸ್ಕರು ರಕ್ತದಾನ ಶಿಬಿರದಲ್ಲಿ ರಕ್ತ ಕೊಡುತ್ತಾರೆ.","sw.s.cut":"{m} kg ತೂಕದ ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿಯ ಬೆರಳು ಕತ್ತರಿಸುತ್ತದೆ, ಕಿರುತಟ್ಟೆಗಳು ಆ ರಂಧ್ರವನ್ನು ಮುಚ್ಚಲು ಧಾವಿಸುತ್ತವೆ.","sw.s.altitude":"{m} kg ತೂಕದ ಒಬ್ಬ ಚಾರಣಿಗ ವಾರಗಳಿಂದ ಎತ್ತರದ ಬೆಟ್ಟಗಳಲ್ಲಿ ವಾಸಿಸುತ್ತಿದ್ದಾನೆ.","sw.s.infection":"{m} kg ತೂಕದ ಒಂದು ಮಗುವಿಗೆ ರೋಗಾಣುಗಳ ಸೋಂಕು ಇದೆ.","sw.s.other":"{m} kg ತೂಕದ ಒಬ್ಬರು ರಕ್ತ ಪರೀಕ್ಷೆ ಮಾಡಿಸಿಕೊಳ್ಳುತ್ತಾರೆ.","sw.idea":"ರಕ್ತ ಒಂದು ಹಳದಿ ದ್ರವ (<b>ಪ್ಲಾಸ್ಮಾ</b>), ಅದು ಮೂರು ಬಗೆಯ ಕಣಗಳನ್ನು ಹೊತ್ತೊಯ್ಯುತ್ತದೆ: <b>ಕೆಂಪು ರಕ್ತ ಕಣಗಳು</b> ಆಮ್ಲಜನಕ ಸಾಗಿಸುತ್ತವೆ, <b>ಬಿಳಿ ರಕ್ತ ಕಣಗಳು</b> ರೋಗಾಣುಗಳ ವಿರುದ್ಧ ಹೋರಾಡುತ್ತವೆ, <b>ಕಿರುತಟ್ಟೆಗಳು</b> ಗಾಯಗಳನ್ನು ಮುಚ್ಚುತ್ತವೆ.","sw.drop":"ಒಂದು ಸಣ್ಣ ಹನಿಯಲ್ಲಿ (1 µL, ಒಂದು ಮೈಕ್ರೋಲೀಟರ್: ಸುಮಾರು ಗುಂಡುಸೂಜಿಯ ತಲೆಯಷ್ಟು) {R} ಮಿಲಿಯನ್ ಕೆಂಪು ಕಣಗಳು, {W} ಸಾವಿರ ಬಿಳಿ ಕಣಗಳು ಮತ್ತು {P} ಸಾವಿರ ಕಿರುತಟ್ಟೆಗಳು ಇರುತ್ತವೆ: ಅಂದರೆ <b>ಪ್ರತಿ ಬಿಳಿ ಕಣಕ್ಕೆ ಸುಮಾರು {ratio} ಕೆಂಪು ಕಣಗಳು</b>.","sw.vol":"ದೇಹದ ಪ್ರತಿ kg ಗೆ ಸುಮಾರು 70 mL ರಕ್ತ ಇರುತ್ತದೆ: 70 × {m} = {ml} mL ≈ <b>{V} L</b>. ಅದರಲ್ಲಿ ಸುಮಾರು {NR} ಲಕ್ಷ ಕೋಟಿ ಕೆಂಪು ಕಣಗಳು ಇರುತ್ತವೆ!","sw.st.ok":"ಮೂರೂ ಎಣಿಕೆಗಳು ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಯಲ್ಲಿವೆ.","sw.st.wh":"ಬಿಳಿ ಕಣಗಳು ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚಿವೆ: ದೇಹ ರೋಗಾಣುಗಳ ವಿರುದ್ಧ ಹೋರಾಡುತ್ತಿದೆ.","sw.st.wl":"ಬಿಳಿ ಕಣಗಳು ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಕಡಿಮೆ ಇವೆ.","sw.st.pl":"ಕಿರುತಟ್ಟೆಗಳು ಕಡಿಮೆ ಇವೆ, ಆದ್ದರಿಂದ ಗಾಯಗಳಿಂದ ಹೆಚ್ಚು ಹೊತ್ತು ರಕ್ತ ಸೋರುತ್ತದೆ.","sw.st.ph":"ಕಿರುತಟ್ಟೆಗಳು ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚಿವೆ.","sw.st.rl":"ಕೆಂಪು ಕಣಗಳು ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಕಡಿಮೆ ಇವೆ (ರಕ್ತಹೀನತೆ): ಕಡಿಮೆ ಆಮ್ಲಜನಕ ಸಿಗುವುದರಿಂದ ಆ ವ್ಯಕ್ತಿಗೆ ಆಯಾಸವಾಗುತ್ತದೆ.","sw.st.rh":"ಹೆಚ್ಚು ಆಮ್ಲಜನಕ ಸಾಗಿಸಲು ಕೆಂಪು ಕಣಗಳು ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚಿವೆ.","sw.doc":"ನಿಜವಾದ ರಕ್ತ ಪರೀಕ್ಷೆಗಳನ್ನು ವೈದ್ಯರು ಓದುತ್ತಾರೆ: ನಿಮಗೆ ಹುಷಾರಿಲ್ಲದಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.","sw.tryHi":"ಪ್ರಯತ್ನಿಸಿ: ಬಿಳಿ ಕಣಗಳ ಸ್ಲೈಡರ್ ಅನ್ನು 11 ಕ್ಕಿಂತ ಕೆಳಗೆ ಇಳಿಸಿ, ಮೇಲಿನ ಕೆಂಪು ಗುರುತು ಹಸಿರಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryLo":"ಪ್ರಯತ್ನಿಸಿ: ಬಿಳಿ ಕಣಗಳ ಸ್ಲೈಡರ್ ಅನ್ನು 11 ಕ್ಕಿಂತ ಮೇಲೆ ಏರಿಸಿ, ಮೇಲಿನ ಗುರುತು ಕೆಂಪಾಗುವುದನ್ನು ನೋಡಿ: \"ಬಿಳಿ ಕಣಗಳು ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚು\".",
  "dt1":"ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟುವಿಕೆ: ಗಾಯಗೊಂಡ ಅಂಗಾಂಶ ಮತ್ತು ಕಿರುತಟ್ಟೆಗಳು ಥ್ರಾಂಬೋಪ್ಲಾಸ್ಟಿನ್ ಬಿಡುಗಡೆ ಮಾಡುತ್ತವೆ; Ca²⁺ ನೊಂದಿಗೆ ಅದು ಪ್ರೋಥ್ರಾಂಬಿನ್ ಅನ್ನು ಥ್ರಾಂಬಿನ್ ಆಗಿ ಬದಲಿಸುತ್ತದೆ; ಥ್ರಾಂಬಿನ್ ಕರಗುವ ಫೈಬ್ರಿನೋಜೆನ್ ಅನ್ನು ಫೈಬ್ರಿನ್ ಎಳೆಗಳಾಗಿ ಬದಲಿಸುತ್ತದೆ, ಅವು ರಕ್ತಕಣಗಳನ್ನು ಸಿಕ್ಕಿಸುತ್ತವೆ — ಹೆಪ್ಪು. ಹೆಪ್ಪುಗಟ್ಟುವ ಅಂಶಗಳನ್ನು ಮಾಡಲು ವಿಟಮಿನ್ K ಬೇಕು.","dt2":"ದುಗ್ಧರಸ (ಅಂಗಾಂಶ ದ್ರವ): ಪ್ಲಾಸ್ಮಾ ಲೋಮನಾಳಗಳಿಂದ ಕೋಶಗಳ ನಡುವಿನ ಜಾಗಗಳಿಗೆ ಸೋರಿ ಆಹಾರ, O₂ ತರುತ್ತದೆ; ಇದರಲ್ಲಿ ಪ್ರೋಟೀನ್ ಕಡಿಮೆ, ಕೆಂಪು ಕಣಗಳಿಲ್ಲ. ದುಗ್ಧನಾಳಗಳು ಅದನ್ನು ಅಭಿಧಮನಿಗಳಿಗೆ ಮರಳಿಸುತ್ತವೆ; ದುಗ್ಧರಸದಲ್ಲಿ ರೋಗನಿರೋಧಕ್ಕೆ ಅನೇಕ ಲಿಂಫೋಸೈಟ್‌ಗಳಿವೆ, ಕರುಳಿನ ಲ್ಯಾಕ್ಟಿಯಲ್‌ಗಳ ಮೂಲಕ ಕೊಬ್ಬು ಹೀರುತ್ತದೆ.","qz1":"ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟುವಾಗ ಈ ಹಂತದ ನಂತರ ಏನಾಗುತ್ತದೆ: {x}?","sz1":"ಕ್ರಮ: ಗಾಯ → ಥ್ರಾಂಬೋಪ್ಲಾಸ್ಟಿನ್ → (Ca²⁺) ಪ್ರೋಥ್ರಾಂಬಿನ್ → ಥ್ರಾಂಬಿನ್ → ಫೈಬ್ರಿನೋಜೆನ್ → ಫೈಬ್ರಿನ್ → ಹೆಪ್ಪು","qz1.k0":"ಗಾಯಗೊಂಡ ಅಂಗಾಂಶ, ಕಿರುತಟ್ಟೆಗಳು ಥ್ರಾಂಬೋಪ್ಲಾಸ್ಟಿನ್ ಬಿಡುತ್ತವೆ","qz1.a0":"ಪ್ರೋಥ್ರಾಂಬಿನ್ ಥ್ರಾಂಬಿನ್ ಆಗುತ್ತದೆ (Ca²⁺ ಬೇಕು)","qz1.k1":"ಪ್ರೋಥ್ರಾಂಬಿನ್ ಥ್ರಾಂಬಿನ್ ಆಗಿದೆ","qz1.a1":"ಥ್ರಾಂಬಿನ್ ಫೈಬ್ರಿನೋಜೆನ್ ಅನ್ನು ಫೈಬ್ರಿನ್ ಎಳೆಗಳಾಗಿ ಬದಲಿಸುತ್ತದೆ","qz1.k2":"ಫೈಬ್ರಿನ್ ಎಳೆಗಳು ಗಾಯದಲ್ಲಿ ಬಲೆ ಕಟ್ಟುತ್ತವೆ","qz1.a2":"ರಕ್ತಕಣಗಳು ಸಿಕ್ಕಿ ಹೆಪ್ಪು ಗಾಯವನ್ನು ಮುಚ್ಚುತ್ತದೆ","qz2":"ದುಗ್ಧರಸ: {x}","sz2":"ದುಗ್ಧನಾಳಗಳು ಸಂಗ್ರಹಿಸಿ ರಕ್ತಕ್ಕೆ ಮರಳಿಸುವ ಅಂಗಾಂಶ ದ್ರವವೇ ದುಗ್ಧರಸ.","qz2.k0":"ಅದು ಎಲ್ಲಿಂದ ಬರುತ್ತದೆ?","qz2.a0":"ಲೋಮನಾಳಗಳಿಂದ ಕೋಶಗಳ ನಡುವಿನ ಜಾಗಕ್ಕೆ ಸೋರಿದ ಪ್ಲಾಸ್ಮಾದಿಂದ","qz2.k1":"ಅದು ಪ್ಲಾಸ್ಮಾದಿಂದ ಹೇಗೆ ಭಿನ್ನ?","qz2.a1":"ಪ್ರೋಟೀನ್ ಕಡಿಮೆ, ಕೆಂಪು ಕಣಗಳಿಲ್ಲ, ಲಿಂಫೋಸೈಟ್‌ಗಳು ಹೆಚ್ಚು","qz2.k2":"ಸಣ್ಣ ಕರುಳಿನಲ್ಲಿ ಕೊಬ್ಬು ಹೀರುವ ದುಗ್ಧನಾಳಗಳು ಯಾವುವು?","qz2.a2":"ಕಿರುಬೆರಳುಗಳ (ವಿಲ್ಲೈ) ಒಳಗಿನ ಲ್ಯಾಕ್ಟಿಯಲ್‌ಗಳು","qz2.k3":"ಕೊನೆಗೆ ಅದು ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತದೆ?","qz2.a3":"ಹೃದಯದ ಬಳಿಯ ದೊಡ್ಡ ಅಭಿಧಮನಿಗಳಿಗೆ ಮರಳಿ",
  "name":"ರಕ್ತದ ಘಟಕಗಳು ಮತ್ತು ಕಾರ್ಯಗಳು",
  "fsub":"ದೇಹದಲ್ಲಿನ ಕಣಗಳು = 1 µL ನಲ್ಲಿನ ಕಣಗಳು × ರಕ್ತದ ಗಾತ್ರ; ದೇಹದ ತೂಕದ ಪ್ರತಿ ಕಿಲೋಗೆ ಸುಮಾರು 70 mL ರಕ್ತ",
  "idea":"ರಕ್ತವು ಹಳದಿ ಪ್ಲಾಸ್ಮಾದಲ್ಲಿ ಮೂರು ಬಗೆಯ ಕಣಗಳನ್ನು ಹೊತ್ತೊಯ್ಯುತ್ತದೆ: ಕೆಂಪು ರಕ್ತ ಕಣಗಳು ಹಿಮೋಗ್ಲೋಬಿನ್ ಮೂಲಕ ಆಮ್ಲಜನಕ ಸಾಗಿಸುತ್ತವೆ, ಬಿಳಿ ರಕ್ತ ಕಣಗಳು ರೋಗಾಣುಗಳ ವಿರುದ್ಧ ಹೋರಾಡುತ್ತವೆ, ಕಿರುತಟ್ಟೆಗಳು ಗಾಯದಲ್ಲಿ ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ.",
  "p.R":"µL ಗೆ ಕೆಂಪು ರಕ್ತ ಕಣಗಳು","p.W":"µL ಗೆ ಬಿಳಿ ರಕ್ತ ಕಣಗಳು","p.P":"µL ಗೆ ಕಿರುತಟ್ಟೆಗಳು","p.m":"ದೇಹದ ತೂಕ",
  "ex.donate":"🩸 ರಕ್ತದಾನ","ex.cut":"🩹 ಗಾಯದಲ್ಲಿ ಹೆಪ್ಪುಗಟ್ಟುವಿಕೆ","ex.altitude":"🏔️ ಎತ್ತರದಲ್ಲಿ ಕೆಂಪು ಕಣಗಳು","ex.infection":"🦠 ಸೋಂಕಿನ ವಿರುದ್ಧ ಬಿಳಿ ಕಣಗಳು",
  "v.V":"ರಕ್ತದ ಗಾತ್ರ","v.hct":"ಕೆಂಪು ಕಣಗಳ ಪಾಲು","v.NR":"ದೇಹದಲ್ಲಿ ಕೆಂಪು ಕಣಗಳು","v.ratio":"ಕೆಂಪು : ಬಿಳಿ","v.st":"ರಕ್ತ ಎಣಿಕೆ",
  "s.ok":"ಎಣಿಕೆಗಳು ಸಾಮಾನ್ಯ ಮಿತಿಯಲ್ಲಿ","s.wh":"ಬಿಳಿ ಕಣಗಳು ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚು","s.wl":"ಬಿಳಿ ಕಣಗಳು ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಕಡಿಮೆ","s.pl":"ಕಿರುತಟ್ಟೆಗಳು ಕಡಿಮೆ","s.ph":"ಕಿರುತಟ್ಟೆಗಳು ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚು","s.rl":"ಕೆಂಪು ಕಣಗಳು ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಕಡಿಮೆ","s.rh":"ಕೆಂಪು ಕಣಗಳು ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚು",
  "t1":"ಈ ರಕ್ತದ 1 µL ನಲ್ಲಿ: {r} × 10⁶ ಕೆಂಪು ಕಣಗಳು, {w} × 10³ ಬಿಳಿ ಕಣಗಳು, {p} × 10³ ಕಿರುತಟ್ಟೆಗಳು; ಅಂದರೆ ಪ್ರತಿ ಬಿಳಿ ಕಣಕ್ಕೆ ಸುಮಾರು {k} ಕೆಂಪು ಕಣಗಳು.",
  "t2":"{m} kg ದೇಹದಲ್ಲಿ ಸುಮಾರು {v} L ರಕ್ತ ಇರುತ್ತದೆ (ಕಿಲೋಗೆ 70 mL). ಅದರಲ್ಲಿ {h} % ಕೆಂಪು ಕಣಗಳು; ಉಳಿದದ್ದು ಹೆಚ್ಚಾಗಿ ಪ್ಲಾಸ್ಮಾ.",
  "t3.donate":"ದಾನಿ ಸುಮಾರು 350–450 mL ನೀಡುತ್ತಾರೆ, ಇದು ಒಟ್ಟು ರಕ್ತದ ಹತ್ತನೇ ಒಂದು ಭಾಗಕ್ಕಿಂತ ಕಡಿಮೆ. ಪ್ಲಾಸ್ಮಾ ಒಂದೆರಡು ದಿನಗಳಲ್ಲಿ, ಕೆಂಪು ಕಣಗಳು ಕೆಲವು ವಾರಗಳಲ್ಲಿ ಮತ್ತೆ ತಯಾರಾಗುತ್ತವೆ. ಯಾರು ರಕ್ತದಾನ ಮಾಡಬಹುದು ಎಂದು ವೈದ್ಯರು ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.",
  "t3.cut":"ಗಾಯದಲ್ಲಿ ಕಿರುತಟ್ಟೆಗಳು ಒಂದಕ್ಕೊಂದು ಅಂಟಿಕೊಂಡು ರಂಧ್ರವನ್ನು ಮುಚ್ಚುತ್ತವೆ, ಫೈಬ್ರಿನ್ ಎಳೆಗಳು ಕೆಂಪು ಕಣಗಳನ್ನು ಹಿಡಿದು ಹೆಪ್ಪು ಮಾಡುತ್ತವೆ. ಸ್ವಚ್ಛ ಬಟ್ಟೆಯಿಂದ ಒತ್ತಿರಿ; ಆಳವಾದ ಗಾಯಕ್ಕೆ ವೈದ್ಯರನ್ನು ಕಾಣಿರಿ.",
  "t3.altitude":"ಎತ್ತರದ ಬೆಟ್ಟಗಳಲ್ಲಿ ಪ್ರತಿ ಉಸಿರಿನಲ್ಲಿ ಆಮ್ಲಜನಕ ಕಡಿಮೆ, ಹಾಗಾಗಿ ಕೆಲವು ವಾರಗಳಲ್ಲಿ ದೇಹ ಹೆಚ್ಚು ಕೆಂಪು ಕಣಗಳನ್ನು ತಯಾರಿಸುತ್ತದೆ. ಇದಕ್ಕಾಗಿ ಕೆಲವು ಕ್ರೀಡಾಪಟುಗಳು ಅಲ್ಲಿ ಅಭ್ಯಾಸ ಮಾಡುತ್ತಾರೆ.",
  "t3.infection":"ಬಿಳಿ ಕಣಗಳು ರೋಗಾಣುಗಳನ್ನು ನುಂಗುತ್ತವೆ ಮತ್ತು ಪ್ರತಿಕಾಯಗಳನ್ನು ತಯಾರಿಸುತ್ತವೆ; ಹಾಗಾಗಿ ಸೋಂಕಿನ ಸಮಯದಲ್ಲಿ ಅವುಗಳ ಸಂಖ್ಯೆ ಹೆಚ್ಚಾಗಿ ಏರುತ್ತದೆ. ರಕ್ತ ಪರೀಕ್ಷೆಯನ್ನು ವೈದ್ಯರು ಮಾತ್ರ ಅರ್ಥೈಸಬಲ್ಲರು: ಅಸ್ವಸ್ಥರಾದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿರಿ.",
  "t4.ok":"ಕೇಳಿ: ಪ್ರತಿ ಬಿಳಿ ಕಣಕ್ಕೆ ಸುಮಾರು 700 ಕೆಂಪು ಕಣಗಳು ಏಕೆ? (ಪ್ರತಿ ಕೋಶಕ್ಕೂ ಸದಾ ಆಮ್ಲಜನಕ ಬೇಕು; ರೋಗಾಣುಗಳು ಆಗಾಗ ಮಾತ್ರ ಬರುತ್ತವೆ.)",
  "t4.wh":"ಬಿಳಿ ಕಣಗಳು ಹೆಚ್ಚಿದ್ದರೆ ಸಾಮಾನ್ಯವಾಗಿ ದೇಹ ಸೋಂಕಿನ ವಿರುದ್ಧ ಹೋರಾಡುತ್ತಿದೆ ಎಂದರ್ಥ. ಇದು ಸಾಮಾನ್ಯ ತಿಳುವಳಿಕೆ ಮಾತ್ರ: ಅರ್ಥವನ್ನು ವೈದ್ಯರು ನಿರ್ಧರಿಸುತ್ತಾರೆ.",
  "t4.wl":"ಬಿಳಿ ಕಣಗಳು ಕಡಿಮೆ ಇದ್ದರೆ ರೋಗಾಣುಗಳ ವಿರುದ್ಧ ಹೋರಾಡುವುದು ಕಷ್ಟವಾಗಬಹುದು. ಕಾರಣವನ್ನು ವೈದ್ಯರು ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.",
  "t4.pl":"ಕಿರುತಟ್ಟೆಗಳು ಕಡಿಮೆ ಇದ್ದರೆ ಗಾಯದಿಂದ ಹೆಚ್ಚು ಹೊತ್ತು ರಕ್ತ ಸುರಿಯುತ್ತದೆ, ಸುಲಭವಾಗಿ ಕಂದುಗಟ್ಟುತ್ತದೆ. ಇದನ್ನು ವೈದ್ಯರು ಪರೀಕ್ಷಿಸಬೇಕು.",
  "t4.ph":"ಯಾವುದೇ ಕಾಯಿಲೆ ಅಥವಾ ಗಾಯದ ನಂತರ ಕಿರುತಟ್ಟೆಗಳು ಹೆಚ್ಚಾಗಬಹುದು. ಕಾರಣವನ್ನು ವೈದ್ಯರು ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.",
  "t4.rl":"ಕೆಂಪು ಕಣಗಳು ಕಡಿಮೆ (ರಕ್ತಹೀನತೆ) ಎಂದರೆ ಆಮ್ಲಜನಕ ಕಡಿಮೆ: ಆಯಾಸ, ಬಿಳಿಚಿದ ಚರ್ಮ. ಕಬ್ಬಿಣ ಸಮೃದ್ಧ ಆಹಾರ ಸಹಾಯ ಮಾಡುತ್ತದೆ; ಕಾರಣವನ್ನು ವೈದ್ಯರು ಕಂಡುಹಿಡಿಯುತ್ತಾರೆ.",
  "t4.rh":"ಹೆಚ್ಚು ಕೆಂಪು ಕಣಗಳು ಹೆಚ್ಚು ಆಮ್ಲಜನಕ ಸಾಗಿಸುತ್ತವೆ, ಎತ್ತರದ ಪ್ರದೇಶಗಳಲ್ಲಿ ವಾಸಿಸುವವರಲ್ಲಿ ಇರುವಂತೆ. ತುಂಬಾ ದಪ್ಪ ರಕ್ತವನ್ನು ವೈದ್ಯರು ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.",
  "c.plug":"ಕಿರುತಟ್ಟೆಗಳು ಗಾಯ ಮುಚ್ಚುತ್ತವೆ","c.lesso2":"ಇಲ್ಲಿ ಮೇಲೆ ಆಮ್ಲಜನಕ ಕಡಿಮೆ","c.doctor":"ಅಸ್ವಸ್ಥರೇ? ವೈದ್ಯರನ್ನು ಕಾಣಿರಿ","c.drop":"ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ಒಂದು ಹನಿ (ಅಳತೆಗೆ ತಕ್ಕಂತಿಲ್ಲ)",
  "c.red":"ಕೆಂಪು ಕಣಗಳು","c.white":"ಬಿಳಿ ಕಣಗಳು","c.plt":"ಕಿರುತಟ್ಟೆಗಳು","c.nr":"ಕೆಂಪು ಕಣಗಳು: {n} × 10¹²","c.plasma":"ಪ್ಲಾಸ್ಮಾ {p} %","c.cells":"ಕೆಂಪು ಕಣಗಳು {p} %","c.band":"ಹಸಿರು ಪಟ್ಟಿ = ಸಾಮಾನ್ಯ ಮಿತಿ",
  "q1":"ಫಲಕದಲ್ಲಿ: ದೇಹದ ತೂಕ {m} kg, µL ಗೆ {r} × 10⁶ ಕೆಂಪು ಕಣಗಳು. ರಕ್ತದ ಗಾತ್ರ ಮತ್ತು ದೇಹದಲ್ಲಿನ ಕೆಂಪು ಕಣಗಳ ಸಂಖ್ಯೆಯನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1a":"ರಕ್ತದ ಗಾತ್ರ ≈ 70 mL × {m} = {v} L = {v} × 10⁶ µL",
  "s1b":"ಕೆಂಪು ಕಣಗಳು = {r} × 10⁶ × {v} × 10⁶ = {n} × 10¹²",
  "a1":"{v} L ರಕ್ತ; ಸುಮಾರು {n} × 10¹² ಕೆಂಪು ಕಣಗಳು",
  "q2":"ಒಂದು ರಕ್ತ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಪ್ರತಿ µL ನಲ್ಲಿ {r} × 10⁶ ಕೆಂಪು ಕಣಗಳು ಮತ್ತು {w} × 10³ ಬಿಳಿ ಕಣಗಳಿವೆ. ಪ್ರತಿ ಬಿಳಿ ಕಣಕ್ಕೆ ಎಷ್ಟು ಕೆಂಪು ಕಣಗಳು?",
  "s2a":"ಎರಡನ್ನೂ ಸಾಮಾನ್ಯ ಸಂಖ್ಯೆಗಳಾಗಿ ಬರೆಯಿರಿ: {a}, {b}",
  "a2":"ಪ್ರತಿ ಬಿಳಿ ಕಣಕ್ಕೆ ಸುಮಾರು {k} ಕೆಂಪು ಕಣಗಳು",
  "q3":"{m} kg ತೂಕದ ದಾನಿ {d} mL ರಕ್ತ ನೀಡುತ್ತಾರೆ. ಅದು ದೇಹದ ರಕ್ತದ ಸುಮಾರು ಎಷ್ಟು ಶೇಕಡಾ? (ರಕ್ತ ≈ ಕಿಲೋಗೆ 70 mL)",
  "s3a":"ರಕ್ತದ ಗಾತ್ರ = 70 × {m} = {v} mL",
  "a3":"ರಕ್ತದ ಸುಮಾರು {p} %",
  "q4":"ರಕ್ತವಿರುವ ಒಂದು ನಳಿಕೆಯನ್ನು ತಿರುಗಿಸಲಾಗಿದೆ. ರಕ್ತ {h} cm ಎತ್ತರ, ತಳದಲ್ಲಿ ಕೆಂಪು ಕಣಗಳ ಪದರ {r} cm. ಕೆಂಪು ಕಣಗಳು ಎಷ್ಟು ಶೇಕಡಾ?",
  "s4b":"ಉಳಿದ {q} % ಹೆಚ್ಚಾಗಿ ಪ್ಲಾಸ್ಮಾ (ಬಿಳಿ ಕಣಗಳು, ಕಿರುತಟ್ಟೆಗಳ ತೆಳು ಪದರದೊಂದಿಗೆ)",
  "a4":"ಕೆಂಪು ಕಣಗಳು {p} %, ಪ್ಲಾಸ್ಮಾ ಸುಮಾರು {q} %"
 }
},
kw:{
  en:{law:["lymph","blood clotting","coagulation","red blood cell","red cell","white blood cell","white cell","platelet","blood plasma","haemoglobin","hemoglobin","blood cell","blood component","blood count","rbc","wbc","clotting","blood clot","haematocrit","hematocrit"],
    ex:{donate:["donation","donate","donor","blood bag"],cut:["cut finger","a cut","clot","wound","bleeding"],altitude:["altitude","mountain","high up"],infection:["infection","germ","fighting"]},
    param:{R:["red"],Wc:["white"],P:["platelets"],m:["mass"]},
    bl:["red blood cell","red cell","white blood cell","white cell","platelet","blood component","blood count","haematocrit","hematocrit","rbc","wbc"],
    rbc:["red cell","red blood","rbc","erythrocyte"],wbc:["white cell","white blood","wbc","leucocyte","leukocyte"],plt:["platelet","thrombocyte"],
    mil:["million"],lakh:["lakh"],th:["thousand"]},
  es:{law:["linfa","coagulación","glóbulos rojos","glóbulo rojo","glóbulos blancos","glóbulo blanco","plaqueta","plasma sanguíneo","hemoglobina","células de la sangre","componentes de la sangre","coágulo","coagula","hematocrito"],
    ex:{donate:["donación","donante","bolsa de sangre"],cut:["herida","corte","coágulo","sangrado"],altitude:["altura","montaña","altitud"],infection:["infección","gérmenes","combat","contra una"]},
    param:{R:["glóbulos rojos"],Wc:["glóbulos blancos"],P:["plaquetas"],m:["masa"]},
    bl:["glóbulos rojos","glóbulo rojo","glóbulos blancos","glóbulo blanco","plaqueta","componentes de la sangre","hematocrito"],
    rbc:["glóbulos rojos","glóbulo rojo","eritrocito"],wbc:["glóbulos blancos","glóbulo blanco","leucocito"],plt:["plaqueta"],
    mil:["millón","millones"],lakh:[],th:["mil "]},
  hi:{law:["लसीका","स्कंदन","लाल रक्त","श्वेत रक्त","सफ़ेद रक्त","सफेद रक्त","लाल रुधिर","श्वेत रुधिर","प्लेटलेट","बिंबाणु","प्लाज़्मा","प्लाज्मा","हीमोग्लोबिन","रक्त के घटक","रक्त कोशिका","थक्का"],
    ex:{donate:["रक्तदान","दाता","रक्त दान"],cut:["घाव","कट","थक्का","चोट"],altitude:["ऊँचाई","ऊंचाई","पहाड़","पर्वत"],infection:["संक्रमण","रोगाणु","लड़ती"]},
    param:{R:["लाल"],Wc:["श्वेत"],P:["प्लेटलेट"],m:["भार"]},
    bl:["लाल रक्त","श्वेत रक्त","सफ़ेद रक्त","सफेद रक्त","लाल रुधिर","श्वेत रुधिर","प्लेटलेट","बिंबाणु","रक्त के घटक","रक्त कोशिका"],
    rbc:["लाल रक्त","लाल रुधिर","लाल कोशिका"],wbc:["श्वेत रक्त","सफ़ेद रक्त","सफेद रक्त","श्वेत रुधिर","श्वेत कोशिका"],plt:["प्लेटलेट","बिंबाणु"],
    mil:["मिलियन","दस लाख"],lakh:["लाख"],th:["हज़ार","हजार"]},
  te:{law:["శోషరస","గడ్డకట్ట","ఎర్ర రక్త","తెల్ల రక్త","రక్త ఫలకిక","ఫలకిక","ప్లాస్మా","హిమోగ్లోబిన్","రక్త కణ","రక్త అంశ","గడ్డకట్ట"],
    ex:{donate:["రక్తదాన","దాత"],cut:["గాయ","తెగి","గడ్డకట్ట"],altitude:["ఎత్తైన","కొండ","పర్వత"],infection:["సంక్రమణ","సూక్ష్మజీవ","పోరాడ"]},
    param:{R:["ఎర్ర"],Wc:["తెల్ల"],P:["ఫలకిక"],m:["బరువు"]},
    bl:["ఎర్ర రక్త","తెల్ల రక్త","రక్త ఫలకిక","ఫలకిక","రక్త కణ","రక్త అంశ"],
    rbc:["ఎర్ర రక్త","ఎర్ర కణ"],wbc:["తెల్ల రక్త","తెల్ల కణ"],plt:["ఫలకిక","ప్లేట్‌లెట్"],
    mil:["మిలియన్"],lakh:["లక్ష"],th:["వేల","వేలు"]},
  ta:{law:["நிணநீர்","இரத்த உறைதல்","சிவப்பணு","வெள்ளையணு","தட்டணு","இரத்தத் தட்டு","பிளாஸ்மா","ஹீமோகுளோபின்","இரத்த செல்","இரத்தக் கூறு","உறைதல்","உறைய"],
    ex:{donate:["இரத்த தானம்","கொடையாளர்","தானம்"],cut:["காயம்","காயத்","வெட்டு"],altitude:["உயரமான","மலை","உயரத்"],infection:["தொற்று","கிருமி","போராடு","எதிர்க்கும்"]},
    param:{R:["சிவப்பணு"],Wc:["வெள்ளையணு"],P:["தட்டணு"],m:["எடை"]},
    bl:["சிவப்பணு","வெள்ளையணு","தட்டணு","இரத்தத் தட்டு","இரத்தக் கூறு"],
    rbc:["சிவப்பணு","சிவப்பு அணு"],wbc:["வெள்ளையணு","வெள்ளை அணு"],plt:["தட்டணு","இரத்தத் தட்டு"],
    mil:["மில்லியன்"],lakh:["லட்சம்","லட்ச"],th:["ஆயிரம்"]},
  kn:{law:["ದುಗ್ಧರಸ","ಹೆಪ್ಪುಗಟ್ಟ","ಕೆಂಪು ರಕ್ತ","ಬಿಳಿ ರಕ್ತ","ಕಿರುತಟ್ಟೆ","ಪ್ಲಾಸ್ಮಾ","ಹಿಮೋಗ್ಲೋಬಿನ್","ರಕ್ತ ಕಣ","ರಕ್ತದ ಘಟಕ","ಹೆಪ್ಪುಗಟ್ಟ"],
    ex:{donate:["ರಕ್ತದಾನ","ದಾನಿ"],cut:["ಗಾಯ","ಹೆಪ್ಪು"],altitude:["ಎತ್ತರದ","ಬೆಟ್ಟ","ಪರ್ವತ"],infection:["ಸೋಂಕು","ಸೋಂಕಿನ","ರೋಗಾಣು"]},
    param:{R:["ಕೆಂಪು"],Wc:["ಬಿಳಿ"],P:["ಕಿರುತಟ್ಟೆ"],m:["ತೂಕ"]},
    bl:["ಕೆಂಪು ರಕ್ತ","ಬಿಳಿ ರಕ್ತ","ಕಿರುತಟ್ಟೆ","ರಕ್ತ ಕಣ","ರಕ್ತದ ಘಟಕ"],
    rbc:["ಕೆಂಪು ರಕ್ತ","ಕೆಂಪು ಕಣ"],wbc:["ಬಿಳಿ ರಕ್ತ","ಬಿಳಿ ಕಣ"],plt:["ಕಿರುತಟ್ಟೆ","ಪ್ಲೇಟ್‌ಲೆಟ್"],
    mil:["ಮಿಲಿಯನ್"],lakh:["ಲಕ್ಷ"],th:["ಸಾವಿರ"]}
}
});
})(window.TB);
