// Pathogens & Human Diseases — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,pick}=TB;
const ID='disease', tx=TB.tr(ID);
// Each case passes the pathogen on to R₀ people on average if nothing is done. Blocking the route of spread (bed nets, clean water, covering
// coughs, vaccines) by b % leaves R = R₀ × (1 − b ÷ 100). After k generations of spread the new cases are Cₖ = C₀ × Rᵏ: growing when R > 1, dying out when R < 1.
const ROUTE={malaria:'vector',typhoid:'water',cold:'air',vaccine:'vac',dengue:'vector',worms:'water',ringworm:'touch',pneu:'air'};
const RL={dengue:'c.r.dengue',worms:'c.r.worms',ringworm:'c.r.touch',pneu:'c.r.pneu'};   // route captions of the added examples
TB.topic({
id:ID, subj:'bio', ord:60, short:'Cₖ = C₀ × Rᵏ',
hint:[],
route:[{kw:'dz',s:14}],
formula:'C<sub>k</sub> = C<sub>0</sub> × R<sup>k</sup>,  R = R<sub>0</sub> × (1 − b)',
params:{ R0:{l:'p.R0',u:'',min:0.5,max:20,step:0.1}, b:{l:'p.b',u:'%',min:0,max:100,step:1}, C0:{l:'p.C0',u:'',min:1,max:100,step:1}, k:{l:'p.k',u:'',min:1,max:10,step:1} },
examples:[
  {id:'malaria',set:{R0:4,b:60,C0:10,k:4}},
  {id:'typhoid',set:{R0:3,b:80,C0:20,k:5}},
  {id:'cold',set:{R0:2.5,b:30,C0:2,k:5}},
  {id:'vaccine',set:{R0:15,b:95,C0:5,k:6}},
  {id:'dengue',set:{R0:3,b:50,C0:5,k:5}},
  {id:'worms',set:{R0:2.5,b:70,C0:8,k:5}},
  {id:'ringworm',set:{R0:2,b:60,C0:3,k:4}},
  {id:'pneu',set:{R0:2,b:40,C0:4,k:5}}
],
calc(p){ const R0=clamp(isFinite(+p.R0)?+p.R0:3,0,50), b=clamp(isFinite(+p.b)?+p.b:0,0,100), C0=Math.max(0,isFinite(+p.C0)?+p.C0:10), k=clamp(Math.round(+p.k||1),1,20);
  const R=R0*(1-b/100), G=[]; let tot=0; for(let i=0;i<=k;i++){ const c=C0*Math.pow(R,i); G.push(c); tot+=c; }
  return {R0,b,C0,k,R,G,Ck:G[k],tot,bc:R0>1?100*(1-1/R0):0}; },
vals(p,r,ex){ return [[tx('p.R0'),fmt(r.R0)],[tx('p.b'),fmt(r.b)+' %'],[tx('v.R'),fmt(r.R,2)],[tx('p.C0'),fmt(r.C0)],[tx('p.k'),fmt(r.k)],[tx('v.Ck'),fmt(r.Ck,1)],[tx('v.tot'),fmt(r.tot,0)],[tx('v.bc'),fmt(r.bc,0)+' %']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], R0=fmt(r.R0), b=fmt(r.b), R=fmt(r.R,2), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const ids=['malaria','typhoid','cold','vaccine','dengue','worms','ringworm','pneu'];
  out.push((ids.includes(ex.id)?S('st_'+ex.id):'')+' '+S(r.C0===1?'spread1':'spreadN',{R0,c:fmt(r.C0)}));
  out.push(S('idea'));
  out.push(r.b===0?S('block0',{R}):r.b===100?S('block100'):S('block',{b,R0,f:fmt(1-r.b/100,2),R}));
  out.push(S(r.R>1.0001?'roundsG':r.R<0.9999?'roundsD':'roundsL',{R,k:fmt(r.k),ck:fmt(r.Ck,1),tot:fmt(r.tot,0)}));
  out.push((r.R0>1?S('bcT',{bc:fmt(r.bc,0)}):S('bcNone'))+' '+S('doc'));
  out.push(S(r.R>1?'tryUp':'tryDown'));
  return out; },
talk(p,r,ex){ return [tx(r.R>1?'t1up':'t1down',{R0:fmt(r.R0),b:fmt(r.b),R:fmt(r.R,2),C0:fmt(r.C0),k:fmt(r.k),Ck:fmt(r.Ck,1)}),tx('t2'),tx('t3.'+ex.id),tx('t4',{bc:fmt(r.bc,0)}),tx('t5'),tx('t6'),tx('t7'),tx('t8')]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, id=ROUTE[ex.id]?ex.id:'malaria', rt=ROUTE[id];
  const bg={malaria:['#141a3a','#070a1c'],typhoid:['#2b3b2a','#121c11'],cold:['#2a3550','#141b2c'],vaccine:['#1d3b46','#0c1f26'],dengue:['#3a3a1a','#1c1c08'],worms:['#3b2f1e','#1d150b'],ringworm:['#3a2440','#1a0f1e'],pneu:['#20363a','#0d1a1c']}[id];
  sky(c,W,H,bg[0],bg[1]);
  // --- top: the route of spread between a sick person and a healthy one ---
  c.fillStyle=THEME.panel; rr(c,12,12,556,236,14); c.fill();
  person(c,90,220,1.2,'#ef5350'); person(c,480,220,1.2,THEME.vel);
  label(c,tx('c.sick'),90,236,'#ef5350',12); label(c,tx('c.well'),480,236,THEME.vel,12);
  const ph=fin?0.5:(t%3)/3, block=r.b/100;
  if(rt==='vector'){ // a mosquito flies from the sick person to the healthy one; a bed net covers a share of the path
    const mx=110+ph*350, my=110-Math.sin(ph*Math.PI)*50; c.fillStyle='#212121'; c.beginPath(); c.ellipse(mx,my,9,4,0,0,7); c.fill();
    c.strokeStyle='#bdbdbd'; c.lineWidth=1.5; c.beginPath(); c.moveTo(mx-2,my); c.lineTo(mx-8,my-10+Math.sin(t*40)*3); c.moveTo(mx+2,my); c.lineTo(mx+8,my-10-Math.sin(t*40)*3); c.stroke();
    c.font='28px '+CF; c.textAlign='center'; c.fillText(id==='dengue'?'☀️ 🪣':'🦟',300,64);
    c.strokeStyle='rgba(255,255,255,0.5)'; c.lineWidth=1; for(let i=0;i<=8;i++){ const x=420+i*15*block; c.beginPath(); c.moveTo(x,60); c.lineTo(x,215); c.stroke(); } for(let j=0;j<=10;j++){ c.beginPath(); c.moveTo(420,60+j*15.5); c.lineTo(420+120*block,60+j*15.5); c.stroke(); }
    label(c,tx(RL[id]||'c.r.vector'),290,36,THEME.gold,14); }
  else if(rt==='water'){ // a tap or well: germs in dirty water; a filter / boiling removes b %
    c.fillStyle='#795548'; c.fillRect(240,150,120,70); c.fillStyle='#4fc3f7'; c.fillRect(250,160,100,50);
    const n=12; for(let i=0;i<n;i++){ const gx=255+(i*37)%90, gy=165+((i*23+t*30)%40), dead=i<n*block; c.fillStyle=dead?'rgba(150,150,150,0.6)':'#8bc34a'; c.beginPath(); c.ellipse(gx,gy,6,3,i,0,7); c.fill(); }
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.setLineDash([6,6]); c.lineDashOffset=-t*30; c.beginPath(); c.moveTo(110,150); c.quadraticCurveTo(200,90,250,160); c.moveTo(350,160); c.quadraticCurveTo(420,100,470,150); c.stroke(); c.setLineDash([]);
    c.font='26px '+CF; c.textAlign='center'; c.fillText(id==='worms'?'🥬':'🚰',300,120);
    label(c,tx(RL[id]||'c.r.water'),290,36,THEME.gold,14); }
  else if(rt==='air'){ // droplets from a sneeze; a share is stopped by covering the mouth and washing hands
    const n=26; for(let i=0;i<n;i++){ const f=((ph+i/n)%1), x=120+f*330, y=140+Math.sin(i*1.7)*40*f, stop=(i/n)<block&&x>260; if(stop) continue; c.fillStyle='rgba(144,202,249,'+(0.9-f*0.5)+')'; c.beginPath(); c.arc(x,y,3+(i%3),0,7); c.fill(); }
    c.fillStyle=THEME.panel; c.fillRect(262,70,8,150); c.fillStyle=THEME.muted; c.fillRect(262,220-150*block,8,150*block);
    c.font='26px '+CF; c.textAlign='center'; c.fillText(id==='pneu'?'🫁 🥛':'🤧',130,100);
    label(c,tx(RL[id]||'c.r.air'),290,36,THEME.gold,14); }
  else if(rt==='touch'){ // a shared towel carries fungal spores across; keeping things dry and not sharing removes b %
    const tx0=120+ph*300; c.fillStyle='#f48fb1'; rr(c,tx0-34,150,68,40,6); c.fill(); c.strokeStyle='#ad1457'; c.lineWidth=2; for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(tx0-30,156+i*9); c.lineTo(tx0+30,156+i*9); c.stroke(); }
    const n=14; for(let i=0;i<n;i++){ const live=i>=n*block; c.fillStyle=live?'#ce93d8':'rgba(150,150,150,0.5)'; c.beginPath(); c.arc(tx0-28+(i*29)%58,146-(i%3)*8,3,0,7); c.fill(); }
    c.font='26px '+CF; c.textAlign='center'; c.fillText('🧴 🪮',300,90);
    label(c,tx(RL[id]),290,36,THEME.gold,14); }
  else { // vaccine: a shield around protected people
    const n=10; for(let i=0;i<n;i++){ const x=170+(i%5)*55, y=150+Math.floor(i/5)*55, prot=i<Math.round(n*block); c.fillStyle=prot?THEME.good:'rgba(255,255,255,0.25)'; c.beginPath(); c.arc(x,y-14,9,0,7); c.fill(); c.fillRect(x-8,y-4,16,18);
      if(prot){ c.strokeStyle=THEME.good; c.lineWidth=2; c.beginPath(); c.arc(x,y-2,22+Math.sin(t*3+i)*2,0,7); c.stroke(); } }
    c.font='26px '+CF; c.textAlign='center'; c.fillText('💉',300,80);
    label(c,tx('c.r.vac'),290,36,THEME.gold,14); }
  label(c,tx('c.block',{b:fmt(r.b)}),290,256,THEME.good,13);
  // --- bottom: generations of spread, one row each (dots = cases, capped) ---
  c.fillStyle=THEME.panel; rr(c,12,276,556,252,14); c.fill();
  const rows=Math.min(r.k,5)+1, shownRows=fin?rows:Math.min(rows,1+Math.floor((t%8)/1.2));
  for(let g=0;g<rows;g++){ const y=300+g*42, cnt=r.G[g]; c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='left'; c.fillText(tx('c.gen',{g}),24,y+4,84);
    if(g<shownRows){ const nd=Math.min(40,Math.round(cnt)); for(let i=0;i<nd;i++){ c.fillStyle=r.R>1?'#ef5350':THEME.vel; c.beginPath(); c.arc(124+i*10.5,y,4,0,7); c.fill(); }
      c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.textAlign='right'; c.fillText((cnt>40.5?'40+ · ':'')+fmt(cnt,1),556,y+4); } }
  if(r.k>5){ c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='left'; c.fillText(tx('c.genk',{k:r.k,c:fmt(r.Ck,1)}),24,518,520); }
  // --- right: numbers and a bar for each generation ---
  readout(c,['R = '+fmt(r.R0)+' × (1 − '+fmt(r.b/100,2)+') = '+fmt(r.R,2),'C'+'ₖ = '+fmt(r.C0)+' × '+fmt(r.R,2)+'^'+r.k+' = '+fmt(r.Ck,1)],586,14);
  c.fillStyle=THEME.panel; rr(c,586,96,364,432,12); c.fill();
  c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='left'; c.fillText(tx('c.chart'),600,120,330);
  const mx=Math.max(...r.G,1), bw=Math.min(34,300/(r.k+1)), base=420;
  r.G.forEach((v,i)=>{ const h=clamp(v/mx,0,1)*260*(fin?1:clamp((t%8)/3,0.1,1)), x=606+i*(bw+4); c.fillStyle=r.R>1?'#ef5350':THEME.vel; rr(c,x,base-Math.max(2,h),bw,Math.max(2,h),4); c.fill(); c.fillStyle=THEME.muted; c.font='700 10px '+CF; c.textAlign='center'; c.fillText(String(i),x+bw/2,base+14); });
  c.textAlign='left'; c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.fillText(tx('c.xax'),600,452,330);
  label(c,tx(r.R>1?'c.up':'c.down',{R:fmt(r.R,2)}),768,484,r.R>1?'#ef5350':THEME.good,14);
  c.fillStyle=THEME.gold; c.font='800 12px '+CF; c.textAlign='left'; c.fillText(tx('c.doc'),600,516,336);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{R0:fmt(r.R0),b:fmt(r.b),C0:fmt(r.C0),k:fmt(r.k)}),steps:[`R = ${fmt(r.R0)} × (1 − ${fmt(r.b/100,2)}) = ${fmt(r.R,2)}`,`C = ${fmt(r.C0)} × ${fmt(r.R,2)}^${r.k} = ${fmt(r.Ck,1)}`],ans:tx('a1',{R:fmt(r.R,2),C:fmt(r.Ck,1)})};
  const R2=pick([2,3,4,5,6]), b2=pick([25,50,75,80]), Rn=R2*(1-b2/100);
  const q2={q:tx('q2',{R0:R2,b:b2}),steps:[`R = ${R2} × (1 − ${b2/100})`,`= ${fmt(Rn,2)}`],ans:tx(Rn>1?'a2up':'a2down',{R:fmt(Rn,2)})};
  const C3=pick([1,2,3,5]), R3=pick([2,3]), k3=pick([3,4,5]), V3=C3*Math.pow(R3,k3);
  const q3={q:tx('q3',{C:C3,R:R3,k:k3}),steps:[`C = ${C3} × ${R3}^${k3}`,`= ${C3} × ${Math.pow(R3,k3)} = ${V3}`],ans:tx('a3',{V:fmt(V3)})};
  const R4=pick([2,4,5,10]), b4=100*(1-1/R4);
  const q4={q:tx('q4',{R0:R4}),steps:[`${R4} × (1 − b) < 1 → 1 − b < 1 ÷ ${R4}`,`b > 1 − 1 ÷ ${R4} = ${fmt(b4,0)} %`],ans:tx('a4',{b:fmt(b4,0)})};
  const k5=pick([0,1,2,3]);
  const q5={q:tx('q5.'+k5),steps:[tx('s5a'),tx('s5.'+k5)],ans:tx('a5.'+k5)};
  const a6=pick([800,1000,1200]), f6=pick([25,40,50,60]), b6=a6*(100-f6)/100;
  const q6={q:tx('q6',{a:a6,b:b6}),steps:[`${a6} − ${b6} = ${a6-b6}`,`${a6-b6} ÷ ${a6} × 100 = ${f6} %`,tx('s6c')],ans:tx('a6',{f:f6})};
  const [T7,e7]=pick([[1e3,'10³'],[1e6,'10⁶'],[1e9,'10⁹']]), n7=Math.ceil(Math.log2(T7)-1e-9);
  const q7={q:tx('q7',{T:e7}),steps:[`2ⁿ ≥ ${e7}`,`2^${n7-1} = ${fmt(Math.pow(2,n7-1))} · 2^${n7} = ${fmt(Math.pow(2,n7))}`,tx('s7c')],ans:tx('a7',{n:n7})};
  const k8=pick([0,1,2,3,4,5]), g8=[0,0,1,1,2,3][k8];
  const q8={q:tx('q8',{d:tx('dr.'+k8)}),steps:[tx('s8a'),tx('dg.'+g8)],ans:tx('dn.'+g8)};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
// "R0 4" → R0; "60 %" → b; "10 cases" → C0; "4 generations" → k
parse(q,nums,setP,x){
  const low=(x.raw||'').toLowerCase(), K=x.KW, m=/r\s*[0₀]\s*(?:=|:|is|of|es|de)?\s*(\d+(?:\.\d+)?)/.exec(low);
  if(m){ setP('R0',+m[1]); nums.forEach(n=>{ if(n.at>=m.index&&n.at<m.index+m[0].length) n.kind='used'; }); }
  nums.forEach(n=>{ if(n.kind) return; const a=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim();
    if(a[0]==='%'){ setP('b',n.v); n.kind='used'; }
    else if((K.casew||[]).some(w=>a.startsWith(w))){ setP('C0',n.v); n.kind='used'; }
    else if((K.genw||[]).some(w=>a.startsWith(w))){ setP('k',n.v); n.kind='used'; } }); },
tests:[
  ["en","malaria spread by mosquitoes in a village: R0 4, bed nets block 60 % of bites, 10 cases, after 4 generations","malaria",{"R0":4,"b":60,"C0":10,"k":4}],
  ["en","typhoid from contaminated water at a market: pathogen R0 3, clean water blocks 80 % of spread, 20 cases, 5 generations","typhoid",{"R0":3,"b":80,"C0":20,"k":5}],
  ["en","common cold spreading by droplets in a classroom: pathogen transmission R0 2.5, covering sneezes blocks 30 %, 2 cases, 5 generations","cold",{"R0":2.5,"b":30,"C0":2,"k":5}],
  ["en","vaccines preventing disease: whooping cough at a clinic, R0 15, dpt vaccine blocks 95 % of spread, 5 cases, 6 generations","vaccine",{"R0":15,"b":95,"C0":5,"k":6}],
  ["es","malaria transmitida por mosquitos: R0 4, mosquiteras bloquean el 60 %, 10 casos, 4 generaciones","malaria",{"R0":4,"b":60,"C0":10,"k":4}],
  ["hi","दूषित पानी से टाइफ़ाइड फैलना: R0 3, 80 % रोका, 20 मरीज़, 5 पीढ़ी","typhoid",{"R0":3,"b":80,"C0":20,"k":5}],
  ["te","కోరింత దగ్గు వ్యాధికారకం వ్యాప్తి: R0 15, డీపీటీ టీకా 95 % అడ్డుకుంటుంది, 5 కేసులు","vaccine",{"R0":15,"b":95,"C0":5}],
  ["ta","மலேரியா கொசு மூலம் பரவுதல்: R0 4, கொசுவலை 60 % தடுக்கிறது, 10 நோயாளிகள்","malaria",{"R0":4,"b":60,"C0":10}],
  ["kn","ತರಗತಿಯಲ್ಲಿ ನೆಗಡಿ ರೋಗಕಾರಕ ಹರಡುವಿಕೆ: R0 2.5, 30 % ತಡೆ, 2 ರೋಗಿಗಳು, 5 ಪೀಳಿಗೆ","cold",{"R0":2.5,"b":30,"C0":2,"k":5}],
  ["en","dengue spread by Aedes mosquitoes at home: R0 3, covering water containers blocks 50 %, 5 cases, 5 generations","dengue",{"R0":3,"b":50,"C0":5,"k":5}],
  ["en","roundworm (ascariasis) on a farm from soil and unwashed vegetables: R0 2.5, toilets block 70 %, 8 cases, 5 generations","worms",{"R0":2.5,"b":70,"C0":8,"k":5}],
  ["en","ringworm fungal infection in a sports hostel from shared towels: R0 2, 60 % blocked, 3 cases, 4 generations","ringworm",{"R0":2,"b":60,"C0":3,"k":4}],
  ["en","pneumonia spreading by droplets in an old-age home: R0 2, 40 % blocked, 4 cases, 5 generations","pneu",{"R0":2,"b":40,"C0":4,"k":5}],
  ["es","dengue transmitido por el mosquito Aedes en casa: R0 3, tapar los recipientes bloquea el 50 %, 5 casos, 5 generaciones","dengue",{"R0":3,"b":50,"C0":5,"k":5}],
  ["es","ascariasis por lombriz intestinal en una granja: R0 2.5, las letrinas bloquean el 70 %, 8 casos, 5 generaciones","worms",{"R0":2.5,"b":70,"C0":8,"k":5}],
  ["es","tiña, infección por hongos en un albergue deportivo: R0 2, 60 % bloqueado, 3 casos, 4 generaciones","ringworm",{"R0":2,"b":60,"C0":3,"k":4}],
  ["es","neumonía en una residencia de ancianos: R0 2, 40 % bloqueado, 4 casos, 5 generaciones","pneu",{"R0":2,"b":40,"C0":4,"k":5}],
  ["hi","घर में एडीज़ मच्छर से डेंगू फैलना: R0 3, 50 % रोका, 5 मरीज़, 5 पीढ़ी","dengue",{"R0":3,"b":50,"C0":5,"k":5}],
  ["hi","खेत में गोलकृमि (एस्केरिएसिस): R0 2.5, 70 % रोका, 8 मरीज़, 5 पीढ़ी","worms",{"R0":2.5,"b":70,"C0":8,"k":5}],
  ["hi","खेल छात्रावास में दाद (कवक संक्रमण): R0 2, 60 % रोका, 3 मरीज़, 4 पीढ़ी","ringworm",{"R0":2,"b":60,"C0":3,"k":4}],
  ["hi","वृद्धाश्रम में न्यूमोनिया: R0 2, 40 % रोका, 4 मरीज़, 5 पीढ़ी","pneu",{"R0":2,"b":40,"C0":4,"k":5}],
  ["te","ఇంట్లో ఏడిస్ దోమ ద్వారా డెంగ్యూ వ్యాప్తి: R0 3, 50 % అడ్డుకట్ట, 5 కేసులు, 5 తరాలు","dengue",{"R0":3,"b":50,"C0":5,"k":5}],
  ["te","పొలంలో ఏలికపాము (అస్కారియాసిస్): R0 2.5, 70 % అడ్డుకట్ట, 8 కేసులు, 5 తరాలు","worms",{"R0":2.5,"b":70,"C0":8,"k":5}],
  ["te","క్రీడా వసతి గృహంలో తామర (శిలీంధ్ర సంక్రమణ): R0 2, 60 % అడ్డుకట్ట, 3 కేసులు, 4 తరాలు","ringworm",{"R0":2,"b":60,"C0":3,"k":4}],
  ["te","వృద్ధాశ్రమంలో న్యుమోనియా: R0 2, 40 % అడ్డుకట్ట, 4 కేసులు, 5 తరాలు","pneu",{"R0":2,"b":40,"C0":4,"k":5}],
  ["ta","வீட்டில் ஏடிஸ் கொசுவால் டெங்கு பரவுதல்: R0 3, 50 % தடுப்பு, 5 நோயாளிகள், 5 தலைமுறை","dengue",{"R0":3,"b":50,"C0":5,"k":5}],
  ["ta","பண்ணையில் உருளைப்புழு (அஸ்காரியாசிஸ்): R0 2.5, 70 % தடுப்பு, 8 நோயாளிகள், 5 தலைமுறை","worms",{"R0":2.5,"b":70,"C0":8,"k":5}],
  ["ta","விளையாட்டு விடுதியில் படர்தாமரை (பூஞ்சைத் தொற்று): R0 2, 60 % தடுப்பு, 3 நோயாளிகள், 4 தலைமுறை","ringworm",{"R0":2,"b":60,"C0":3,"k":4}],
  ["ta","முதியோர் இல்லத்தில் நிமோனியா: R0 2, 40 % தடுப்பு, 4 நோயாளிகள், 5 தலைமுறை","pneu",{"R0":2,"b":40,"C0":4,"k":5}],
  ["kn","ಮನೆಯಲ್ಲಿ ಈಡಿಸ್ ಸೊಳ್ಳೆಯಿಂದ ಡೆಂಗ್ಯೂ ಹರಡುವಿಕೆ: R0 3, 50 % ತಡೆ, 5 ರೋಗಿಗಳು, 5 ಪೀಳಿಗೆ","dengue",{"R0":3,"b":50,"C0":5,"k":5}],
  ["kn","ಹೊಲದಲ್ಲಿ ದುಂಡುಹುಳು (ಆಸ್ಕರಿಯಾಸಿಸ್): R0 2.5, 70 % ತಡೆ, 8 ರೋಗಿಗಳು, 5 ಪೀಳಿಗೆ","worms",{"R0":2.5,"b":70,"C0":8,"k":5}],
  ["kn","ಕ್ರೀಡಾ ವಸತಿನಿಲಯದಲ್ಲಿ ಹುಳುಕಡ್ಡಿ (ಶಿಲೀಂಧ್ರ ಸೋಂಕು): R0 2, 60 % ತಡೆ, 3 ರೋಗಿಗಳು, 4 ಪೀಳಿಗೆ","ringworm",{"R0":2,"b":60,"C0":3,"k":4}],
  ["kn","ವೃದ್ಧಾಶ್ರಮದಲ್ಲಿ ನ್ಯುಮೋನಿಯಾ: R0 2, 40 % ತಡೆ, 4 ರೋಗಿಗಳು, 5 ಪೀಳಿಗೆ","pneu",{"R0":2,"b":40,"C0":4,"k":5}]
],
i18n:{
 en:{
  "sw.st_malaria":"Malaria spreads through mosquito bites.","sw.st_typhoid":"Typhoid spreads through dirty water.","sw.st_cold":"A cold spreads through coughs and sneezes in a classroom.","sw.st_vaccine":"Measles spreads very easily through the air.","sw.st_dengue":"Dengue spreads through daytime Aedes mosquito bites.","sw.st_worms":"Roundworm eggs spread through soil, water and food.","sw.st_ringworm":"Ringworm spreads through shared towels and combs.","sw.st_pneu":"Pneumonia spreads through droplets and shared glasses.","sw.spread1":"With no protection, each ill person passes it to {R0} others. It starts with {c} case.","sw.spreadN":"With no protection, each ill person passes it to {R0} others. It starts with {c} cases.","sw.idea":"The number of people each case infects is <b>R</b>. If R is above 1, cases grow; below 1, they die out. Blocking the way germs travel (nets, clean water, covering coughs, vaccines) makes R smaller.","sw.block0":"Nothing is blocked (0 %), so R stays {R}.","sw.block100":"The route is blocked 100 %, so R = <b>0</b>: nobody new catches it.","sw.block":"Blocking {b} %: R = {R0} × {f} = <b>{R}</b>.","sw.roundsG":"Each round of spread multiplies new cases by {R}. After {k} rounds: about <b>{ck}</b> new cases ({tot} in total). It is <b>growing</b>.","sw.roundsD":"Each round of spread multiplies new cases by {R}. After {k} rounds: about <b>{ck}</b> new cases ({tot} in total). It is <b>dying out</b>.","sw.roundsL":"Each round of spread multiplies new cases by {R}. After {k} rounds: about <b>{ck}</b> new cases ({tot} in total). It stays level.","sw.bcT":"To get R below 1, block more than about {bc} % of the spread.","sw.bcNone":"R₀ is 1 or less, so it dies out even without help.","sw.doc":"Feeling ill? See a doctor.","sw.tryUp":"Try it: drag the \"route of spread blocked\" slider up and watch the red \"growing\" label turn green.","sw.tryDown":"Try it: drag the \"route of spread blocked\" slider down and watch when the green label turns red (\"growing\").",
  "name":"Pathogens & Human Diseases",
  "fsub":"Cₖ = new cases after k generations of spread, C₀ = cases at the start, R₀ = people each case infects if nothing is done, b = share of the route of spread blocked, R = what is left",
  "idea":"Infectious diseases are caused by pathogens: viruses, bacteria, protozoa, fungi and worms. Each spreads by its own route: through the air (droplets), water and food, insect vectors such as mosquitoes, or touch. Blocking the route (nets, clean water, covering coughs, vaccines) lowers R, and when R falls below 1 the disease dies out.",
  "p.R0":"spread with no protection R₀","p.b":"route of spread blocked b","p.C0":"cases at the start C₀","p.k":"generations of spread k",
  "ex.malaria":"🦟 Malaria: mosquito bites","ex.typhoid":"🚰 Typhoid: dirty water","ex.cold":"🤧 Common cold in a classroom","ex.vaccine":"💉 Vaccines prevent disease",
  "v.R":"spread now R","v.Ck":"new cases in generation k","v.tot":"total cases so far","v.bc":"blocking needed for R < 1",
  "t1up":"Each case would infect {R0} people, but {b} % of the spread is blocked, so R = {R}. R is above 1: starting from {C0} cases, generation {k} has about {Ck} new cases. The outbreak grows.",
  "t1down":"Each case would infect {R0} people, but {b} % of the spread is blocked, so R = {R}. R is below 1: starting from {C0} cases, generation {k} has only about {Ck} new cases. The disease dies out.",
  "t2":"Why it multiplies: every new case is a new source of the pathogen. A small change in R makes a huge difference after a few generations, because it is multiplied again and again, so blocking the route early matters most.",
  "t3.malaria":"Malaria is caused by a protozoan (Plasmodium) carried by female Anopheles mosquitoes that bite at night. Bed nets, window screens and removing standing water where mosquitoes breed block the route. Fever after a mosquito bite needs a doctor's check.",
  "t3.typhoid":"Typhoid is caused by bacteria (Salmonella Typhi) that spread through water and food dirtied by sewage. Safe drinking water, boiling or chlorination, toilets and handwashing block the route; a typhoid vaccine also exists. A long fever needs a doctor.",
  "t3.cold":"The common cold is caused by viruses that spread in droplets and on hands. Covering coughs and sneezes, washing hands and fresh air in the classroom block part of the route. Antibiotics do not work on viruses; rest helps, and a doctor can advise if it gets worse.",
  "t3.vaccine":"A vaccine trains the immune system before the pathogen arrives, so vaccinated people do not pass it on. Whooping cough spreads very fast (R₀ about 15), so the DPT vaccine must reach almost everyone. Follow the vaccine schedule your doctor or health centre gives.",
  "t4":"Ask: what share of the spread must be blocked to stop the disease? Here it is {bc} %: move b past it and watch the bars shrink.",
  "q1":"On the board: R₀ = {R0}, {b} % of the spread is blocked, {C0} cases at the start. Find R and the new cases in generation {k}.",
  "a1":"R = {R}; about {C} new cases",
  "q2":"A pathogen spreads with R₀ = {R0}. A village blocks {b} % of the route (nets, clean water…). Find R. Will the outbreak grow or die out?",
  "a2up":"R = {R} > 1: it grows","a2down":"R = {R} ≤ 1: it dies out",
  "q3":"A cold starts with {C} cases and each case infects {R} others. How many new cases are there in generation {k}?",
  "a3":"{V} new cases",
  "q4":"A disease has R₀ = {R0}. What % of the spread must be blocked (for example by vaccines) to bring R below 1?",
  "a4":"more than {b} %",
  "c.sick":"ill","c.well":"healthy","c.r.vector":"route: mosquito (vector)","c.r.water":"route: dirty water","c.r.air":"route: droplets in the air","c.r.vac":"vaccine: fewer can catch it",
  "c.block":"route blocked: {b} %","c.gen":"gen. {g}","c.genk":"generation {k}: {c} new cases","c.chart":"new cases each generation","c.xax":"generation of spread",
  "c.up":"R = {R} > 1: growing","c.down":"R = {R} < 1: dying out","c.doc":"feeling ill? see a doctor",
  "ex.dengue":"🦟 Dengue at home (Aedes)","ex.worms":"🪱 Roundworm on a farm",
  "ex.ringworm":"🧖 Ringworm in a sports hostel","ex.pneu":"🫁 Pneumonia in an old-age home",
  "t3.dengue":"Dengue and chikungunya are viral diseases spread by Aedes mosquitoes, which bite in the daytime and breed in clean water stored in pots, coolers and old tyres. Emptying and covering containers every week blocks the route. Fever with body pain needs a doctor's check.","t3.worms":"Ascariasis is caused by the roundworm Ascaris: its eggs pass out in the faeces of infected people and spread through soil, water and vegetables. Amoebiasis (Entamoeba histolytica) spreads the same way, and houseflies carry the cysts to food. Toilets, washing hands and vegetables, and deworming block the route. Elephantiasis (filariasis, Wuchereria) is spread by Culex mosquitoes instead.",
  "t3.ringworm":"Ringworm is a fungal infection (Microsporum, Trichophyton, Epidermophyton): dry, scaly, itchy patches on the skin, nails or scalp. Fungi grow in heat and moisture and spread through shared towels, clothes and combs. Dry skin and not sharing towels block the route; a doctor can prescribe medicine.","t3.pneu":"Pneumonia is caused by bacteria such as Streptococcus pneumoniae and Haemophilus influenzae that infect the alveoli of the lungs, which fill with fluid. It spreads by droplets and by sharing glasses and utensils. Signs: fever, chills, cough and headache; in severe cases the lips and fingernails turn grey to bluish. It needs a doctor quickly.",
  "c.r.dengue":"route: Aedes mosquito (daytime)","c.r.worms":"route: soil, water and food",
  "c.r.touch":"route: shared towels and combs","c.r.pneu":"route: droplets, shared glasses",
  "t5":"Life cycle of Plasmodium: an infected female Anopheles injects sporozoites; they multiply first in liver cells, then in red blood cells. When the red cells burst they release haemozoin, which causes chills and high fever every 3–4 days. A mosquito biting the patient takes up gametocytes; they fuse in its gut, and new sporozoites collect in its salivary glands.","t6":"AIDS is caused by HIV, a retrovirus: RNA inside a protein coat and an envelope. It makes DNA from its RNA with reverse transcriptase and destroys helper T-lymphocytes, so the immune system weakens. It spreads through sexual contact with an infected person, transfusion of infected blood, shared needles, and from an infected mother to her child; not by touch. ELISA is the common test. There is no cure, but treatment helps; testing is done by doctors.",
  "t7":"Cancer: normal cells stop dividing when they touch each other (contact inhibition); cancer cells lose this and form tumours. Benign tumours stay in place; malignant tumours invade other tissues (metastasis). Carcinogens include X-rays, UV light, tobacco smoke and some viruses. Detection: biopsy, blood tests, X-rays, CT and MRI scans. Treatment: surgery, radiation therapy, chemotherapy and immunotherapy. Regular check-ups with a doctor help.","t8":"Drugs and alcohol: opioids such as heroin slow down body functions; cannabinoids (marijuana, hashish, charas, ganja) affect the heart and blood circulation; cocaine is a strong stimulant; tobacco's nicotine raises blood pressure and heart rate and causes cancer. Curiosity, peer pressure and stress in adolescence can lead to dependence and addiction. Prevention: talk to parents, teachers and friends, avoid undue peer pressure, and seek help from a doctor or counsellor.",
  "q5.0":"Plasmodium life cycle: which stage does an infected female Anopheles mosquito inject into a person when it bites?","q5.1":"Plasmodium life cycle: where in the human body do the sporozoites multiply first?",
  "q5.2":"Why does a malaria patient get chills and high fever every 3–4 days?","q5.3":"Plasmodium life cycle: where do the gametes fuse (fertilisation) and develop?",
  "s5a":"Follow the life cycle: mosquito → human liver → red blood cells → mosquito.","s5.0":"The infective stage waits in the mosquito's salivary glands and enters with its saliva.",
  "s5.1":"They travel in the blood to the liver and multiply in liver cells before attacking red blood cells.","s5.2":"The parasites multiply inside red blood cells; when the cells burst they release a toxin, haemozoin.",
  "s5.3":"Gametocytes taken up with the blood fuse in the mosquito's gut; the new sporozoites move to its salivary glands.","a5.0":"sporozoites",
  "a5.1":"in the liver cells","a5.2":"haemozoin released when red blood cells burst",
  "a5.3":"in the gut (stomach) of the female Anopheles mosquito","q6":"HIV destroys helper T-lymphocytes. A patient's count falls from {a} to {b} cells per microlitre of blood. By what percentage did it fall?",
  "s6c":"Fewer helper T-cells mean a weaker immune system, so other infections take hold. Testing (ELISA) and treatment are done by doctors.","a6":"a {f} % fall",
  "q7":"A cancer cell divides without control (no contact inhibition). Starting from one cell, how many doublings give at least {T} cells?","s7c":"That is why regular check-ups help: a tumour found early is much smaller.",
  "a7":"{n} doublings","q8":"General awareness: to which group does {d} belong?",
  "s8a":"Recall the groups in the textbook: opioids, cannabinoids, coca alkaloids, and tobacco (nicotine).","dr.0":"heroin (smack)",
  "dr.1":"morphine","dr.2":"marijuana (ganja)",
  "dr.3":"hashish (charas)","dr.4":"cocaine (coke, crack)",
  "dr.5":"tobacco (cigarettes, gutkha)","dg.0":"Opioids bind to opioid receptors in the brain and gut; heroin is a depressant that slows down body functions.",
  "dg.1":"Cannabinoids act on cannabinoid receptors in the brain and affect the heart and blood circulation.","dg.2":"Cocaine, from the coca plant, interferes with the transport of dopamine; it is a strong stimulant.",
  "dg.3":"Tobacco contains nicotine, which raises blood pressure and heart rate; smoking and chewing tobacco cause cancers of the lung, mouth and throat.","dn.0":"opioid",
  "dn.1":"cannabinoid","dn.2":"coca alkaloid",
  "dn.3":"tobacco (nicotine)"
 },
 es:{
  "sw.st_malaria":"La malaria se contagia por picaduras de mosquito.","sw.st_typhoid":"La fiebre tifoidea se contagia por agua sucia.","sw.st_cold":"Un resfriado se contagia en clase con la tos y los estornudos.","sw.st_vaccine":"El sarampión se contagia muy fácilmente por el aire.","sw.st_dengue":"El dengue se contagia por picaduras del mosquito Aedes durante el día.","sw.st_worms":"Los huevos de lombriz intestinal se transmiten por la tierra, el agua y la comida.","sw.st_ringworm":"La tiña se contagia al compartir toallas y peines.","sw.st_pneu":"La neumonía se contagia por gotitas y al compartir vasos.","sw.spread1":"Sin protección, cada persona enferma lo pasa a otras {R0}. Empieza con {c} caso.","sw.spreadN":"Sin protección, cada persona enferma lo pasa a otras {R0}. Empieza con {c} casos.","sw.idea":"El número de personas que contagia cada caso es <b>R</b>. Si R es mayor que 1, los casos crecen; si es menor, desaparecen. Bloquear el camino de los gérmenes (mosquiteras, agua limpia, taparse al toser, vacunas) hace R más pequeño.","sw.block0":"No se bloquea nada (0 %), así que R se queda en {R}.","sw.block100":"La vía se bloquea al 100 %, así que R = <b>0</b>: nadie más se contagia.","sw.block":"Bloqueando un {b} %: R = {R0} × {f} = <b>{R}</b>.","sw.roundsG":"Cada ronda de contagio multiplica los casos nuevos por {R}. Tras {k} rondas: unos <b>{ck}</b> casos nuevos ({tot} en total). Está <b>creciendo</b>.","sw.roundsD":"Cada ronda de contagio multiplica los casos nuevos por {R}. Tras {k} rondas: unos <b>{ck}</b> casos nuevos ({tot} en total). Está <b>desapareciendo</b>.","sw.roundsL":"Cada ronda de contagio multiplica los casos nuevos por {R}. Tras {k} rondas: unos <b>{ck}</b> casos nuevos ({tot} en total). Se mantiene igual.","sw.bcT":"Para que R baje de 1, hay que bloquear más de un {bc} % del contagio.","sw.bcNone":"R₀ es 1 o menos, así que desaparece incluso sin ayuda.","sw.doc":"¿Te sientes mal? Ve al médico.","sw.tryUp":"Pruébalo: sube el control \"vía de contagio bloqueada\" y mira cómo la etiqueta roja \"crece\" se vuelve verde.","sw.tryDown":"Pruébalo: baja el control \"vía de contagio bloqueada\" y mira cuándo la etiqueta verde se vuelve roja (\"crece\").",
  "name":"Patógenos y enfermedades humanas",
  "fsub":"Cₖ = casos nuevos tras k generaciones de contagio, C₀ = casos al inicio, R₀ = personas que contagia cada caso sin protección, b = parte de la vía de contagio bloqueada, R = lo que queda",
  "idea":"Las enfermedades infecciosas las causan patógenos: virus, bacterias, protozoos, hongos y gusanos. Cada uno se transmite por su vía: el aire (gotitas), el agua y los alimentos, insectos vectores como los mosquitos, o el contacto. Bloquear la vía (mosquiteras, agua limpia, cubrirse al toser, vacunas) baja R, y cuando R baja de 1 la enfermedad desaparece.",
  "p.R0":"contagio sin protección R₀","p.b":"vía de contagio bloqueada b","p.C0":"casos al inicio C₀","p.k":"generaciones de contagio k",
  "ex.malaria":"🦟 Malaria: picaduras de mosquito","ex.typhoid":"🚰 Fiebre tifoidea: agua sucia","ex.cold":"🤧 Resfriado en el aula","ex.vaccine":"💉 Las vacunas previenen enfermedades",
  "v.R":"contagio ahora R","v.Ck":"casos nuevos en la generación k","v.tot":"casos totales hasta ahora","v.bc":"bloqueo necesario para R < 1",
  "t1up":"Cada caso contagiaría a {R0} personas, pero se bloquea el {b} % del contagio, así que R = {R}. R es mayor que 1: partiendo de {C0} casos, la generación {k} tiene unos {Ck} casos nuevos. El brote crece.",
  "t1down":"Cada caso contagiaría a {R0} personas, pero se bloquea el {b} % del contagio, así que R = {R}. R es menor que 1: partiendo de {C0} casos, la generación {k} tiene solo unos {Ck} casos nuevos. La enfermedad desaparece.",
  "t2":"Por qué se multiplica: cada caso nuevo es una nueva fuente del patógeno. Un pequeño cambio en R marca una gran diferencia tras unas pocas generaciones, porque se multiplica una y otra vez; por eso importa bloquear la vía pronto.",
  "t3.malaria":"La malaria la causa un protozoo (Plasmodium) que llevan las hembras del mosquito Anopheles, que pican de noche. Las mosquiteras, las telas en las ventanas y eliminar el agua estancada donde crían los mosquitos bloquean la vía. La fiebre tras una picadura requiere que la revise un médico.",
  "t3.typhoid":"La fiebre tifoidea la causan bacterias (Salmonella Typhi) que se transmiten por agua y alimentos contaminados con aguas residuales. El agua potable segura, hervirla o clorarla, los baños y lavarse las manos bloquean la vía; también existe una vacuna. Una fiebre larga requiere un médico.",
  "t3.cold":"El resfriado común lo causan virus que se transmiten en gotitas y por las manos. Cubrirse al toser y estornudar, lavarse las manos y ventilar el aula bloquean parte de la vía. Los antibióticos no sirven contra los virus; el descanso ayuda, y un médico puede aconsejar si empeora.",
  "t3.vaccine":"Una vacuna entrena al sistema inmunitario antes de que llegue el patógeno, así que las personas vacunadas no lo transmiten. La tos ferina se contagia muy rápido (R₀ de unos 15), por eso la vacuna DTP debe llegar a casi todos. Sigue el calendario de vacunas que te indique tu médico o centro de salud.",
  "t4":"Pregunta: ¿qué parte del contagio hay que bloquear para frenar la enfermedad? Aquí es el {bc} %: pasa b de ese valor y mira cómo bajan las barras.",
  "q1":"En la pizarra: R₀ = {R0}, se bloquea el {b} % del contagio, {C0} casos al inicio. Halla R y los casos nuevos en la generación {k}.",
  "a1":"R = {R}; unos {C} casos nuevos",
  "q2":"Un patógeno se transmite con R₀ = {R0}. Un pueblo bloquea el {b} % de la vía (mosquiteras, agua limpia…). Halla R. ¿El brote crecerá o desaparecerá?",
  "a2up":"R = {R} > 1: crece","a2down":"R = {R} ≤ 1: desaparece",
  "q3":"Un resfriado empieza con {C} casos y cada caso contagia a {R} personas. ¿Cuántos casos nuevos hay en la generación {k}?",
  "a3":"{V} casos nuevos",
  "q4":"Una enfermedad tiene R₀ = {R0}. ¿Qué % del contagio hay que bloquear (por ejemplo con vacunas) para que R baje de 1?",
  "a4":"más del {b} %",
  "c.sick":"enfermo","c.well":"sano","c.r.vector":"vía: mosquito (vector)","c.r.water":"vía: agua sucia","c.r.air":"vía: gotitas en el aire","c.r.vac":"vacuna: menos pueden contagiarse",
  "c.block":"vía bloqueada: {b} %","c.gen":"gen. {g}","c.genk":"generación {k}: {c} casos nuevos","c.chart":"casos nuevos en cada generación","c.xax":"generación de contagio",
  "c.up":"R = {R} > 1: crece","c.down":"R = {R} < 1: desaparece","c.doc":"¿te sientes mal? ve al médico",
  "ex.dengue":"🦟 Dengue en casa (Aedes)","ex.worms":"🪱 Lombriz intestinal en una granja",
  "ex.ringworm":"🧖 Tiña en un albergue deportivo","ex.pneu":"🫁 Neumonía en una residencia de ancianos",
  "t3.dengue":"El dengue y el chikungunya son enfermedades víricas que transmite el mosquito Aedes, que pica de día y cría en agua limpia guardada en vasijas, enfriadores y neumáticos viejos. Vaciar y tapar los recipientes cada semana bloquea la vía. La fiebre con dolor de cuerpo necesita revisión médica.","t3.worms":"La ascariasis la causa la lombriz intestinal Ascaris: sus huevos salen en las heces de personas infectadas y se extienden por el suelo, el agua y las verduras. La amebiasis (Entamoeba histolytica) se transmite igual, y las moscas llevan los quistes a la comida. Las letrinas, lavar manos y verduras y desparasitar bloquean la vía. La elefantiasis (filariasis, Wuchereria) la transmite en cambio el mosquito Culex.",
  "t3.ringworm":"La tiña es una infección por hongos (Microsporum, Trichophyton, Epidermophyton): manchas secas, escamosas y con picor en la piel, las uñas o el cuero cabelludo. Los hongos crecen con calor y humedad y se transmiten al compartir toallas, ropa y peines. Mantener la piel seca y no compartir toallas bloquea la vía; un médico puede recetar tratamiento.","t3.pneu":"La neumonía la causan bacterias como Streptococcus pneumoniae y Haemophilus influenzae que infectan los alvéolos de los pulmones, que se llenan de líquido. Se transmite por gotitas y al compartir vasos y cubiertos. Signos: fiebre, escalofríos, tos y dolor de cabeza; en casos graves los labios y las uñas se ponen grises o azulados. Necesita un médico pronto.",
  "c.r.dengue":"vía: mosquito Aedes (de día)","c.r.worms":"vía: suelo, agua y comida",
  "c.r.touch":"vía: toallas y peines compartidos","c.r.pneu":"vía: gotitas, vasos compartidos",
  "t5":"Ciclo de vida del Plasmodium: una hembra de Anopheles infectada inyecta esporozoítos; se multiplican primero en las células del hígado y luego en los glóbulos rojos. Al romperse los glóbulos liberan hemozoína, que causa escalofríos y fiebre alta cada 3–4 días. Un mosquito que pica al enfermo recoge gametocitos; se fusionan en su intestino y los nuevos esporozoítos se acumulan en sus glándulas salivales.","t6":"El sida lo causa el VIH, un retrovirus: RNA dentro de una cubierta de proteína y una envoltura. Fabrica DNA a partir de su RNA con la transcriptasa inversa y destruye los linfocitos T colaboradores, así que el sistema inmunitario se debilita. Se transmite por contacto sexual con una persona infectada, transfusión de sangre infectada, agujas compartidas y de madre infectada a su hijo; no por tocarse. La prueba habitual es ELISA. No tiene cura, pero el tratamiento ayuda; las pruebas las hacen los médicos.",
  "t7":"Cáncer: las células normales dejan de dividirse al tocarse (inhibición por contacto); las cancerosas pierden esto y forman tumores. Los tumores benignos se quedan en su sitio; los malignos invaden otros tejidos (metástasis). Son carcinógenos los rayos X, la luz UV, el humo del tabaco y algunos virus. Detección: biopsia, análisis de sangre, rayos X, TAC y resonancia magnética. Tratamiento: cirugía, radioterapia, quimioterapia e inmunoterapia. Las revisiones médicas periódicas ayudan.","t8":"Drogas y alcohol: los opioides como la heroína hacen más lentas las funciones del cuerpo; los cannabinoides (marihuana, hachís, charas, ganja) afectan al corazón y la circulación; la cocaína es un estimulante fuerte; la nicotina del tabaco sube la presión y el pulso y causa cáncer. La curiosidad, la presión de grupo y el estrés en la adolescencia pueden llevar a la dependencia y la adicción. Prevención: hablar con padres, profesores y amigos, evitar la presión de grupo y buscar ayuda de un médico o consejero.",
  "q5.0":"Ciclo del Plasmodium: ¿qué fase inyecta una hembra de Anopheles infectada cuando pica a una persona?","q5.1":"Ciclo del Plasmodium: ¿dónde se multiplican primero los esporozoítos en el cuerpo humano?",
  "q5.2":"¿Por qué un enfermo de malaria tiene escalofríos y fiebre alta cada 3–4 días?","q5.3":"Ciclo del Plasmodium: ¿dónde se fusionan los gametos (fecundación) y se desarrollan?",
  "s5a":"Sigue el ciclo: mosquito → hígado humano → glóbulos rojos → mosquito.","s5.0":"La fase infectiva espera en las glándulas salivales del mosquito y entra con la saliva.",
  "s5.1":"Viajan por la sangre al hígado y se multiplican en sus células antes de atacar los glóbulos rojos.","s5.2":"Los parásitos se multiplican dentro de los glóbulos rojos; al romperse liberan una toxina, la hemozoína.",
  "s5.3":"Los gametocitos tomados con la sangre se fusionan en el intestino del mosquito; los nuevos esporozoítos van a sus glándulas salivales.","a5.0":"esporozoítos",
  "a5.1":"en las células del hígado","a5.2":"la hemozoína liberada al romperse los glóbulos rojos",
  "a5.3":"en el intestino (estómago) de la hembra del mosquito Anopheles","q6":"El VIH destruye los linfocitos T colaboradores. El recuento de un paciente baja de {a} a {b} células por microlitro de sangre. ¿En qué porcentaje bajó?",
  "s6c":"Menos linfocitos T colaboradores significan un sistema inmunitario más débil, y otras infecciones se instalan. Las pruebas (ELISA) y el tratamiento los hacen los médicos.","a6":"bajó un {f} %",
  "q7":"Una célula cancerosa se divide sin control (sin inhibición por contacto). Desde una sola célula, ¿cuántas duplicaciones dan al menos {T} células?","s7c":"Por eso ayudan las revisiones periódicas: un tumor detectado pronto es mucho más pequeño.",
  "a7":"{n} duplicaciones","q8":"Cultura general: ¿a qué grupo pertenece {d}?",
  "s8a":"Recuerda los grupos del libro de texto: opioides, cannabinoides, alcaloides de la coca y tabaco (nicotina).","dr.0":"la heroína",
  "dr.1":"la morfina","dr.2":"la marihuana (ganja)",
  "dr.3":"el hachís (charas)","dr.4":"la cocaína (crack)",
  "dr.5":"el tabaco (cigarrillos, gutka)","dg.0":"Los opioides se unen a receptores opioides del cerebro y del intestino; la heroína es un depresor que hace más lentas las funciones del cuerpo.",
  "dg.1":"Los cannabinoides actúan sobre receptores cannabinoides del cerebro y afectan al corazón y la circulación.","dg.2":"La cocaína, de la planta de coca, interfiere con el transporte de dopamina; es un estimulante fuerte.",
  "dg.3":"El tabaco contiene nicotina, que sube la presión y el pulso; fumar y mascar tabaco causa cáncer de pulmón, boca y garganta.","dn.0":"opioide",
  "dn.1":"cannabinoide","dn.2":"alcaloide de la coca",
  "dn.3":"tabaco (nicotina)"
 },
 hi:{
  "sw.st_malaria":"मलेरिया मच्छर के काटने से फैलता है।","sw.st_typhoid":"टाइफ़ाइड गंदे पानी से फैलता है।","sw.st_cold":"कक्षा में सर्दी-ज़ुकाम खाँसी और छींक से फैलता है।","sw.st_vaccine":"खसरा हवा से बहुत आसानी से फैलता है।","sw.st_dengue":"डेंगू दिन में काटने वाले एडीज़ मच्छर से फैलता है।","sw.st_worms":"केंचुआ कृमि (राउंडवर्म) के अंडे मिट्टी, पानी और भोजन से फैलते हैं।","sw.st_ringworm":"दाद साझा तौलियों और कंघियों से फैलता है।","sw.st_pneu":"निमोनिया बूँदों और साझा गिलासों से फैलता है।","sw.spread1":"बिना बचाव के हर बीमार व्यक्ति इसे {R0} और लोगों तक पहुँचाता है। शुरुआत {c} मामले से होती है।","sw.spreadN":"बिना बचाव के हर बीमार व्यक्ति इसे {R0} और लोगों तक पहुँचाता है। शुरुआत {c} मामलों से होती है।","sw.idea":"हर मामला जितने लोगों को संक्रमित करता है, वह संख्या <b>R</b> है। अगर R 1 से ज़्यादा है, तो मामले बढ़ते हैं; 1 से कम है, तो खत्म हो जाते हैं। कीटाणुओं का रास्ता रोकने से (मच्छरदानी, साफ़ पानी, खाँसते समय मुँह ढकना, टीके) R छोटा होता है।","sw.block0":"कुछ भी नहीं रोका गया (0 %), इसलिए R {R} ही रहता है।","sw.block100":"रास्ता 100 % रोका गया, इसलिए R = <b>0</b>: किसी नए को यह नहीं लगता।","sw.block":"{b} % रोकने पर: R = {R0} × {f} = <b>{R}</b>।","sw.roundsG":"फैलाव का हर दौर नए मामलों को {R} से गुणा करता है। {k} दौर के बाद: लगभग <b>{ck}</b> नए मामले (कुल {tot})। यह <b>बढ़ रहा है</b>।","sw.roundsD":"फैलाव का हर दौर नए मामलों को {R} से गुणा करता है। {k} दौर के बाद: लगभग <b>{ck}</b> नए मामले (कुल {tot})। यह <b>खत्म हो रहा है</b>।","sw.roundsL":"फैलाव का हर दौर नए मामलों को {R} से गुणा करता है। {k} दौर के बाद: लगभग <b>{ck}</b> नए मामले (कुल {tot})। यह एक जैसा बना रहता है।","sw.bcT":"R को 1 से नीचे लाने के लिए फैलाव का लगभग {bc} % से ज़्यादा रोकिए।","sw.bcNone":"R₀ 1 या उससे कम है, इसलिए यह बिना मदद के भी खत्म हो जाता है।","sw.doc":"बीमार महसूस कर रहे हैं? डॉक्टर को दिखाइए।","sw.tryUp":"करके देखिए: \"रोका गया रास्ता\" स्लाइडर ऊपर खिसकाइए और लाल \"बढ़ रहा\" लेबल को हरा होते देखिए।","sw.tryDown":"करके देखिए: \"रोका गया रास्ता\" स्लाइडर नीचे खिसकाइए और देखिए कब हरा लेबल लाल (\"बढ़ रहा\") हो जाता है।",
  "name":"रोगजनक और मानव रोग",
  "fsub":"Cₖ = संक्रमण की k पीढ़ियों बाद नए मामले, C₀ = शुरुआत के मामले, R₀ = बिना बचाव के एक मामला कितनों को संक्रमित करता है, b = फैलाव के रास्ते का रोका गया भाग, R = जो बचता है",
  "idea":"संक्रामक रोग रोगजनकों से होते हैं: विषाणु, जीवाणु, प्रोटोज़ोआ, कवक और कृमि। हर एक अपने रास्ते से फैलता है: हवा (बूँदें), पानी और भोजन, मच्छर जैसे रोगवाहक कीट, या स्पर्श। रास्ता रोकने से (मच्छरदानी, साफ़ पानी, खाँसते समय मुँह ढकना, टीके) R घटता है, और R के 1 से नीचे आने पर रोग खत्म होने लगता है।",
  "p.R0":"बिना बचाव फैलाव R₀","p.b":"रोका गया रास्ता b","p.C0":"शुरुआती मामले C₀","p.k":"फैलाव की पीढ़ियाँ k",
  "ex.malaria":"🦟 मलेरिया: मच्छर का काटना","ex.typhoid":"🚰 टाइफ़ाइड: गंदा पानी","ex.cold":"🤧 कक्षा में जुकाम","ex.vaccine":"💉 टीके रोग से बचाते हैं",
  "v.R":"अभी का फैलाव R","v.Ck":"पीढ़ी k में नए मामले","v.tot":"अब तक कुल मामले","v.bc":"R < 1 के लिए ज़रूरी रोक",
  "t1up":"हर मामला {R0} लोगों को संक्रमित करता, पर {b} % फैलाव रोका गया है, इसलिए R = {R}। R 1 से अधिक है: {C0} मामलों से शुरू होकर पीढ़ी {k} में लगभग {Ck} नए मामले हैं। प्रकोप बढ़ रहा है।",
  "t1down":"हर मामला {R0} लोगों को संक्रमित करता, पर {b} % फैलाव रोका गया है, इसलिए R = {R}। R 1 से कम है: {C0} मामलों से शुरू होकर पीढ़ी {k} में केवल लगभग {Ck} नए मामले हैं। रोग खत्म हो रहा है।",
  "t2":"गुणा क्यों होता है: हर नया मामला रोगजनक का नया स्रोत है। R में छोटा बदलाव कुछ पीढ़ियों बाद बहुत बड़ा अंतर बनाता है, क्योंकि वह बार-बार गुणा होता है; इसलिए रास्ता जल्दी रोकना सबसे ज़रूरी है।",
  "t3.malaria":"मलेरिया एक प्रोटोज़ोआ (प्लाज़्मोडियम) से होता है, जिसे रात में काटने वाली मादा एनोफ़िलीज़ मच्छर फैलाती है। मच्छरदानी, खिड़की की जाली और रुका पानी हटाना, जहाँ मच्छर पनपते हैं, रास्ता रोकते हैं। मच्छर के काटने के बाद बुख़ार हो तो डॉक्टर को दिखाएँ।",
  "t3.typhoid":"टाइफ़ाइड जीवाणु (साल्मोनेला टाइफ़ी) से होता है, जो मल-जल से दूषित पानी और भोजन से फैलता है। सुरक्षित पेयजल, उबालना या क्लोरीन मिलाना, शौचालय और हाथ धोना रास्ता रोकते हैं; इसका टीका भी है। लंबा बुख़ार हो तो डॉक्टर को दिखाएँ।",
  "t3.cold":"जुकाम विषाणुओं से होता है जो बूँदों और हाथों से फैलते हैं। खाँसते-छींकते समय मुँह ढकना, हाथ धोना और कक्षा में ताज़ी हवा रास्ते का कुछ भाग रोकते हैं। प्रतिजैविक विषाणुओं पर काम नहीं करते; आराम मदद करता है, और तबीयत बिगड़े तो डॉक्टर से सलाह लें।",
  "t3.vaccine":"टीका रोगजनक के आने से पहले प्रतिरक्षा तंत्र को तैयार करता है, इसलिए टीका लगे लोग उसे आगे नहीं फैलाते। काली खाँसी बहुत तेज़ फैलती है (R₀ लगभग 15), इसलिए डीपीटी टीका लगभग सभी तक पहुँचना चाहिए। अपने डॉक्टर या स्वास्थ्य केंद्र की टीका-सूची का पालन करें।",
  "t4":"पूछिए: रोग रोकने के लिए फैलाव का कितना भाग रोकना होगा? यहाँ {bc} % है: b को उससे आगे ले जाइए और स्तंभ घटते देखिए।",
  "q1":"बोर्ड पर: R₀ = {R0}, फैलाव का {b} % रोका गया, शुरुआत में {C0} मामले। R और पीढ़ी {k} के नए मामले ज्ञात कीजिए।",
  "a1":"R = {R}; लगभग {C} नए मामले",
  "q2":"एक रोगजनक R₀ = {R0} से फैलता है। एक गाँव रास्ते का {b} % रोकता है (मच्छरदानी, साफ़ पानी…)। R ज्ञात कीजिए। प्रकोप बढ़ेगा या खत्म होगा?",
  "a2up":"R = {R} > 1: बढ़ेगा","a2down":"R = {R} ≤ 1: खत्म होगा",
  "q3":"जुकाम {C} मामलों से शुरू होता है और हर मामला {R} लोगों को संक्रमित करता है। पीढ़ी {k} में कितने नए मामले होंगे?",
  "a3":"{V} नए मामले",
  "q4":"एक रोग का R₀ = {R0} है। R को 1 से नीचे लाने के लिए फैलाव का कितना % रोकना होगा (जैसे टीकों से)?",
  "a4":"{b} % से अधिक",
  "c.sick":"बीमार","c.well":"स्वस्थ","c.r.vector":"रास्ता: मच्छर (रोगवाहक)","c.r.water":"रास्ता: गंदा पानी","c.r.air":"रास्ता: हवा में बूँदें","c.r.vac":"टीका: कम लोग संक्रमित",
  "c.block":"रोका गया रास्ता: {b} %","c.gen":"पीढ़ी {g}","c.genk":"पीढ़ी {k}: {c} नए मामले","c.chart":"हर पीढ़ी में नए मामले","c.xax":"फैलाव की पीढ़ी",
  "c.up":"R = {R} > 1: बढ़ रहा","c.down":"R = {R} < 1: घट रहा","c.doc":"बीमार लगें? डॉक्टर को दिखाएँ",
  "ex.dengue":"🦟 घर में डेंगू (एडीज़)","ex.worms":"🪱 खेत में गोलकृमि",
  "ex.ringworm":"🧖 खेल छात्रावास में दाद","ex.pneu":"🫁 वृद्धाश्रम में न्यूमोनिया",
  "t3.dengue":"डेंगू और चिकनगुनिया वायरस से होने वाले रोग हैं जो एडीज़ मच्छर फैलाते हैं; ये दिन में काटते हैं और बर्तनों, कूलरों और पुराने टायरों में जमा साफ़ पानी में पनपते हैं। हर सप्ताह बर्तन खाली करना और ढकना रास्ता रोकता है। बदन दर्द के साथ बुखार हो तो डॉक्टर से जाँच कराएँ।","t3.worms":"एस्केरिएसिस गोलकृमि एस्केरिस से होता है: इसके अंडे संक्रमित लोगों के मल के साथ बाहर आते हैं और मिट्टी, पानी और सब्ज़ियों से फैलते हैं। अमीबता (एंटअमीबा हिस्टोलिटिका) भी ऐसे ही फैलती है, और घरेलू मक्खियाँ पुटियों को भोजन तक ले जाती हैं। शौचालय, हाथ और सब्ज़ियाँ धोना और कृमिनाशक दवा रास्ता रोकते हैं। फ़ीलपाँव (फ़ाइलेरिया, वुचेरेरिया) क्यूलेक्स मच्छर से फैलता है।",
  "t3.ringworm":"दाद एक कवक संक्रमण है (माइक्रोस्पोरम, ट्राइकोफ़ाइटॉन, एपिडर्मोफ़ाइटॉन): त्वचा, नाखूनों या सिर की त्वचा पर सूखे, पपड़ीदार, खुजली वाले धब्बे। कवक गर्मी और नमी में बढ़ते हैं और साझा तौलियों, कपड़ों और कंघों से फैलते हैं। त्वचा सूखी रखना और तौलिया साझा न करना रास्ता रोकता है; डॉक्टर दवा दे सकते हैं।","t3.pneu":"न्यूमोनिया स्ट्रेप्टोकोकस न्यूमोनी और हीमोफ़िलस इन्फ़्लुएंज़ी जैसे जीवाणुओं से होता है जो फेफड़ों की कूपिकाओं को संक्रमित करते हैं, जिनमें द्रव भर जाता है। यह बूँदों से और गिलास-बर्तन साझा करने से फैलता है। लक्षण: बुखार, ठंड लगना, खाँसी और सिरदर्द; गंभीर होने पर होंठ और नाखून धूसर से नीले पड़ जाते हैं। तुरंत डॉक्टर को दिखाएँ।",
  "c.r.dengue":"रास्ता: एडीज़ मच्छर (दिन में)","c.r.worms":"रास्ता: मिट्टी, पानी और भोजन",
  "c.r.touch":"रास्ता: साझा तौलिए और कंघे","c.r.pneu":"रास्ता: बूँदें, साझा गिलास",
  "t5":"प्लाज़्मोडियम का जीवन चक्र: संक्रमित मादा एनॉफ़िलीज़ स्पोरोज़ोआइट डालती है; ये पहले यकृत कोशिकाओं में, फिर लाल रक्त कोशिकाओं में गुणित होते हैं। लाल कोशिकाएँ फटने पर हीमोज़ोइन निकलता है, जिससे हर 3–4 दिन में ठंड लगकर तेज़ बुखार आता है। रोगी को काटने वाला मच्छर युग्मकजनक ले लेता है; वे उसकी आहारनाल में मिलते हैं और नए स्पोरोज़ोआइट उसकी लार ग्रंथियों में जमा होते हैं।","t6":"एड्स एचआईवी से होता है, जो एक रेट्रोवायरस है: प्रोटीन आवरण और लिफ़ाफ़े के भीतर आरएनए। यह व्युत्क्रम ट्रांसक्रिप्टेज़ से अपने आरएनए से डीएनए बनाता है और सहायक टी-लसीकाणुओं को नष्ट करता है, जिससे प्रतिरक्षा तंत्र कमज़ोर होता है। यह संक्रमित व्यक्ति से यौन संपर्क, संक्रमित रक्त चढ़ाने, साझा सुइयों और संक्रमित माँ से बच्चे में फैलता है; छूने से नहीं। सामान्य जाँच एलाइज़ा है। इसका इलाज नहीं है, पर उपचार मदद करता है; जाँच डॉक्टर करते हैं।",
  "t7":"कैंसर: सामान्य कोशिकाएँ एक-दूसरे को छूने पर विभाजन रोक देती हैं (संपर्क संदमन); कैंसर कोशिकाएँ यह गुण खोकर अर्बुद बनाती हैं। सुदम अर्बुद अपनी जगह रहते हैं; दुर्दम अर्बुद दूसरे ऊतकों में फैलते हैं (मेटास्टेसिस)। एक्स-किरणें, पराबैंगनी प्रकाश, तंबाकू का धुआँ और कुछ वायरस कैंसरजन हैं। पहचान: बायोप्सी, रक्त जाँच, एक्स-किरण, सीटी और एमआरआई स्कैन। उपचार: शल्यक्रिया, विकिरण चिकित्सा, रसायन चिकित्सा और प्रतिरक्षा चिकित्सा। डॉक्टर से नियमित जाँच मदद करती है।","t8":"ड्रग्स और ऐल्कोहॉल: हेरोइन जैसे ओपिऑइड शरीर के कार्यों को धीमा करते हैं; कैनाबिनॉइड (मारिजुआना, हशीश, चरस, गांजा) हृदय और रक्त परिसंचरण पर असर डालते हैं; कोकेन तेज़ उत्तेजक है; तंबाकू का निकोटीन रक्तचाप और हृदय गति बढ़ाता है और कैंसर करता है। किशोरावस्था में जिज्ञासा, साथियों का दबाव और तनाव निर्भरता और व्यसन तक ले जा सकते हैं। बचाव: माता-पिता, शिक्षकों और मित्रों से बात करें, साथियों के अनुचित दबाव से बचें, और डॉक्टर या परामर्शदाता से सहायता लें।",
  "q5.0":"प्लाज़्मोडियम का जीवन चक्र: संक्रमित मादा एनॉफ़िलीज़ मच्छर काटते समय व्यक्ति में कौन सी अवस्था डालती है?","q5.1":"प्लाज़्मोडियम का जीवन चक्र: मानव शरीर में स्पोरोज़ोआइट सबसे पहले कहाँ गुणित होते हैं?",
  "q5.2":"मलेरिया के रोगी को हर 3–4 दिन में ठंड लगकर तेज़ बुखार क्यों आता है?","q5.3":"प्लाज़्मोडियम का जीवन चक्र: युग्मक कहाँ मिलते हैं (निषेचन) और विकसित होते हैं?",
  "s5a":"जीवन चक्र का पीछा कीजिए: मच्छर → मानव यकृत → लाल रक्त कोशिकाएँ → मच्छर।","s5.0":"संक्रामक अवस्था मच्छर की लार ग्रंथियों में रहती है और लार के साथ प्रवेश करती है।",
  "s5.1":"ये रक्त के साथ यकृत तक जाते हैं और लाल रक्त कोशिकाओं पर हमला करने से पहले यकृत कोशिकाओं में गुणित होते हैं।","s5.2":"परजीवी लाल रक्त कोशिकाओं के भीतर गुणित होते हैं; कोशिकाएँ फटने पर एक विषैला पदार्थ, हीमोज़ोइन, निकलता है।",
  "s5.3":"रक्त के साथ लिए गए युग्मकजनक मच्छर की आहारनाल में मिलते हैं; नए स्पोरोज़ोआइट उसकी लार ग्रंथियों में जाते हैं।","a5.0":"स्पोरोज़ोआइट",
  "a5.1":"यकृत कोशिकाओं में","a5.2":"लाल रक्त कोशिकाएँ फटने पर निकला हीमोज़ोइन",
  "a5.3":"मादा एनॉफ़िलीज़ मच्छर की आहारनाल (आमाशय) में","q6":"एचआईवी सहायक टी-लसीकाणुओं को नष्ट करता है। एक रोगी में इनकी संख्या {a} से घटकर {b} कोशिकाएँ प्रति माइक्रोलीटर रक्त रह जाती है। कितने प्रतिशत की कमी हुई?",
  "s6c":"कम सहायक टी-कोशिकाओं का अर्थ है कमज़ोर प्रतिरक्षा तंत्र, इसलिए दूसरे संक्रमण पकड़ लेते हैं। जाँच (एलाइज़ा) और उपचार डॉक्टर करते हैं।","a6":"{f} % की कमी",
  "q7":"कैंसर कोशिका बिना नियंत्रण के विभाजित होती है (संपर्क संदमन नहीं)। एक कोशिका से शुरू करके कितनी बार दोगुना होने पर कम से कम {T} कोशिकाएँ बनेंगी?","s7c":"इसीलिए नियमित जाँच मदद करती है: जल्दी पकड़ा गया अर्बुद बहुत छोटा होता है।",
  "a7":"{n} बार दोगुना","q8":"सामान्य जागरूकता: {d} किस समूह में आता है?",
  "s8a":"पाठ्यपुस्तक के समूह याद कीजिए: ओपिऑइड, कैनाबिनॉइड, कोका ऐल्कलॉइड और तंबाकू (निकोटीन)।","dr.0":"हेरोइन (स्मैक)",
  "dr.1":"मॉर्फ़ीन","dr.2":"मारिजुआना (गांजा)",
  "dr.3":"हशीश (चरस)","dr.4":"कोकेन (क्रैक)",
  "dr.5":"तंबाकू (सिगरेट, गुटखा)","dg.0":"ओपिऑइड मस्तिष्क और आहारनाल के ओपिऑइड ग्राहियों से जुड़ते हैं; हेरोइन एक अवसादक है जो शरीर के कार्यों को धीमा करती है।",
  "dg.1":"कैनाबिनॉइड मस्तिष्क के कैनाबिनॉइड ग्राहियों पर काम करते हैं और हृदय व रक्त परिसंचरण पर असर डालते हैं।","dg.2":"कोका पौधे से मिलने वाला कोकेन डोपामीन के परिवहन में बाधा डालता है; यह तेज़ उत्तेजक है।",
  "dg.3":"तंबाकू में निकोटीन होता है जो रक्तचाप और हृदय गति बढ़ाता है; धूम्रपान और तंबाकू चबाने से फेफड़े, मुँह और गले का कैंसर होता है।","dn.0":"ओपिऑइड",
  "dn.1":"कैनाबिनॉइड","dn.2":"कोका ऐल्कलॉइड",
  "dn.3":"तंबाकू (निकोटीन)"
 },
 te:{
  "sw.st_malaria":"మలేరియా దోమ కాటు ద్వారా వ్యాపిస్తుంది.","sw.st_typhoid":"టైఫాయిడ్ మురికి నీటి ద్వారా వ్యాపిస్తుంది.","sw.st_cold":"తరగతి గదిలో జలుబు దగ్గులు, తుమ్ముల ద్వారా వ్యాపిస్తుంది.","sw.st_vaccine":"తట్టు (మీజిల్స్) గాలి ద్వారా చాలా సులభంగా వ్యాపిస్తుంది.","sw.st_dengue":"డెంగ్యూ పగటిపూట కుట్టే ఏడిస్ దోమ కాటు ద్వారా వ్యాపిస్తుంది.","sw.st_worms":"ఏలికపాము గుడ్లు మట్టి, నీరు, ఆహారం ద్వారా వ్యాపిస్తాయి.","sw.st_ringworm":"తామర పంచుకునే తువ్వాళ్లు, దువ్వెనల ద్వారా వ్యాపిస్తుంది.","sw.st_pneu":"న్యుమోనియా తుంపరలు, పంచుకునే గ్లాసుల ద్వారా వ్యాపిస్తుంది.","sw.spread1":"రక్షణ లేకపోతే, ప్రతి రోగి దాన్ని మరో {R0} మందికి అంటిస్తారు. మొదట్లో {c} కేసు ఉంది.","sw.spreadN":"రక్షణ లేకపోతే, ప్రతి రోగి దాన్ని మరో {R0} మందికి అంటిస్తారు. మొదట్లో {c} కేసులు ఉన్నాయి.","sw.idea":"ప్రతి కేసు ఎంతమందికి సోకిస్తుందో ఆ సంఖ్యే <b>R</b>. R 1 కంటే ఎక్కువైతే కేసులు పెరుగుతాయి; 1 కంటే తక్కువైతే అంతరిస్తాయి. క్రిములు ప్రయాణించే దారిని అడ్డుకుంటే (దోమతెరలు, శుభ్రమైన నీరు, దగ్గేటప్పుడు మూసుకోవడం, టీకాలు) R చిన్నదవుతుంది.","sw.block0":"ఏదీ అడ్డుకోలేదు (0 %), కాబట్టి R మారకుండా {R}.","sw.block100":"మార్గం 100 % అడ్డుకున్నారు, కాబట్టి R = <b>0</b>: కొత్తగా ఎవరికీ సోకదు.","sw.block":"{b} % అడ్డుకుంటే: R = {R0} × {f} = <b>{R}</b>.","sw.roundsG":"ప్రతి వ్యాప్తి దశ కొత్త కేసులను {R} రెట్లు చేస్తుంది. {k} దశల తర్వాత: సుమారు <b>{ck}</b> కొత్త కేసులు (మొత్తం {tot}). అది <b>పెరుగుతోంది</b>.","sw.roundsD":"ప్రతి వ్యాప్తి దశ కొత్త కేసులను {R} రెట్లు చేస్తుంది. {k} దశల తర్వాత: సుమారు <b>{ck}</b> కొత్త కేసులు (మొత్తం {tot}). అది <b>అంతరిస్తోంది</b>.","sw.roundsL":"ప్రతి వ్యాప్తి దశ కొత్త కేసులను {R} రెట్లు చేస్తుంది. {k} దశల తర్వాత: సుమారు <b>{ck}</b> కొత్త కేసులు (మొత్తం {tot}). అది అలాగే స్థిరంగా ఉంటుంది.","sw.bcT":"R ను 1 కంటే తక్కువకు తేవాలంటే, వ్యాప్తిలో సుమారు {bc} % కంటే ఎక్కువ అడ్డుకోండి.","sw.bcNone":"R₀ 1 లేదా అంతకంటే తక్కువ, కాబట్టి సహాయం లేకపోయినా అది అంతరిస్తుంది.","sw.doc":"అనారోగ్యంగా ఉందా? వైద్యుడిని కలవండి.","sw.tryUp":"ప్రయత్నించండి: \"అడ్డుకున్న మార్గం\" స్లైడర్‌ను పైకి లాగి, ఎరుపు \"పెరుగుతోంది\" గుర్తు ఆకుపచ్చగా మారడం చూడండి.","sw.tryDown":"ప్రయత్నించండి: \"అడ్డుకున్న మార్గం\" స్లైడర్‌ను కిందికి లాగి, ఆకుపచ్చ గుర్తు ఎప్పుడు ఎరుపు (\"పెరుగుతోంది\") అవుతుందో చూడండి.",
  "name":"వ్యాధికారకాలు, మానవ వ్యాధులు",
  "fsub":"Cₖ = k తరాల వ్యాప్తి తర్వాత కొత్త కేసులు, C₀ = మొదట్లో కేసులు, R₀ = రక్షణ లేకపోతే ఒక కేసు ఎంతమందికి సోకిస్తుంది, b = వ్యాప్తి మార్గంలో అడ్డుకున్న భాగం, R = మిగిలినది",
  "idea":"అంటు వ్యాధులు వ్యాధికారకాల వల్ల వస్తాయి: వైరస్‌లు, బ్యాక్టీరియా, ప్రోటోజోవా, శిలీంధ్రాలు, పురుగులు. ఒక్కొక్కటి తన మార్గంలో వ్యాపిస్తుంది: గాలి (తుంపర్లు), నీరు, ఆహారం, దోమల వంటి వాహక కీటకాలు, లేదా స్పర్శ. మార్గాన్ని అడ్డుకుంటే (దోమతెరలు, శుభ్రమైన నీరు, దగ్గేటప్పుడు నోరు కప్పడం, టీకాలు) R తగ్గుతుంది, R 1 కంటే తగ్గితే వ్యాధి అంతరిస్తుంది.",
  "p.R0":"రక్షణ లేని వ్యాప్తి R₀","p.b":"అడ్డుకున్న మార్గం b","p.C0":"మొదటి కేసులు C₀","p.k":"వ్యాప్తి తరాలు k",
  "ex.malaria":"🦟 మలేరియా: దోమ కాటు","ex.typhoid":"🚰 టైఫాయిడ్: మురికి నీరు","ex.cold":"🤧 తరగతి గదిలో జలుబు","ex.vaccine":"💉 టీకాలు వ్యాధులను నివారిస్తాయి",
  "v.R":"ఇప్పటి వ్యాప్తి R","v.Ck":"తరం k లో కొత్త కేసులు","v.tot":"ఇప్పటివరకు మొత్తం కేసులు","v.bc":"R < 1 కి అవసరమైన అడ్డు",
  "t1up":"ప్రతి కేసు {R0} మందికి సోకించేది, కానీ {b} % వ్యాప్తి అడ్డుకోబడింది, కాబట్టి R = {R}. R 1 కంటే ఎక్కువ: {C0} కేసులతో మొదలై తరం {k} లో దాదాపు {Ck} కొత్త కేసులు. వ్యాప్తి పెరుగుతోంది.",
  "t1down":"ప్రతి కేసు {R0} మందికి సోకించేది, కానీ {b} % వ్యాప్తి అడ్డుకోబడింది, కాబట్టి R = {R}. R 1 కంటే తక్కువ: {C0} కేసులతో మొదలై తరం {k} లో దాదాపు {Ck} కొత్త కేసులు మాత్రమే. వ్యాధి అంతరిస్తోంది.",
  "t2":"ఎందుకు గుణకారం: ప్రతి కొత్త కేసు వ్యాధికారకానికి కొత్త మూలం. R లో చిన్న మార్పు కొన్ని తరాల తర్వాత చాలా పెద్ద తేడా చేస్తుంది, ఎందుకంటే అది మళ్ళీ మళ్ళీ గుణించబడుతుంది; అందుకే మార్గాన్ని ముందుగానే అడ్డుకోవడం ముఖ్యం.",
  "t3.malaria":"మలేరియా ఒక ప్రోటోజోవా (ప్లాస్మోడియం) వల్ల వస్తుంది, దీన్ని రాత్రి కుట్టే ఆడ అనాఫిలిస్ దోమలు మోసుకెళ్తాయి. దోమతెరలు, కిటికీ జాలీలు, దోమలు పెరిగే నిలిచిన నీటిని తొలగించడం మార్గాన్ని అడ్డుకుంటాయి. దోమ కాటు తర్వాత జ్వరం వస్తే వైద్యుడికి చూపించాలి.",
  "t3.typhoid":"టైఫాయిడ్ బ్యాక్టీరియా (సాల్మొనెల్లా టైఫీ) వల్ల వస్తుంది, మురుగుతో కలుషితమైన నీరు, ఆహారం ద్వారా వ్యాపిస్తుంది. సురక్షిత తాగునీరు, మరిగించడం లేదా క్లోరిన్ కలపడం, మరుగుదొడ్లు, చేతులు కడుక్కోవడం మార్గాన్ని అడ్డుకుంటాయి; టీకా కూడా ఉంది. ఎక్కువ రోజుల జ్వరానికి వైద్యుడిని కలవాలి.",
  "t3.cold":"జలుబు వైరస్‌ల వల్ల వస్తుంది, అవి తుంపర్లు, చేతుల ద్వారా వ్యాపిస్తాయి. దగ్గు, తుమ్ములప్పుడు నోరు కప్పుకోవడం, చేతులు కడుక్కోవడం, తరగతిలో గాలి వెలుతురు మార్గంలో కొంత భాగాన్ని అడ్డుకుంటాయి. యాంటీబయాటిక్‌లు వైరస్‌లపై పనిచేయవు; విశ్రాంతి సహాయపడుతుంది, ఎక్కువైతే వైద్యుని సలహా తీసుకోండి.",
  "t3.vaccine":"టీకా వ్యాధికారకం రాకముందే రోగనిరోధక వ్యవస్థకు శిక్షణ ఇస్తుంది, కాబట్టి టీకా వేసుకున్నవారు దాన్ని ఇతరులకు అంటించరు. కోరింత దగ్గు చాలా వేగంగా వ్యాపిస్తుంది (R₀ దాదాపు 15), కాబట్టి డీపీటీ టీకా దాదాపు అందరికీ చేరాలి. మీ వైద్యుడు లేదా ఆరోగ్య కేంద్రం చెప్పిన టీకా షెడ్యూల్ పాటించండి.",
  "t4":"అడగండి: వ్యాధిని ఆపడానికి వ్యాప్తిలో ఎంత భాగం అడ్డుకోవాలి? ఇక్కడ {bc} %: b ని దాని కంటే పెంచి స్తంభాలు తగ్గడం చూడండి.",
  "q1":"బోర్డుపై: R₀ = {R0}, వ్యాప్తిలో {b} % అడ్డుకోబడింది, మొదట్లో {C0} కేసులు. R, తరం {k} లో కొత్త కేసులు కనుగొనండి.",
  "a1":"R = {R}; దాదాపు {C} కొత్త కేసులు",
  "q2":"ఒక వ్యాధికారకం R₀ = {R0} తో వ్యాపిస్తుంది. ఒక గ్రామం మార్గంలో {b} % అడ్డుకుంది (దోమతెరలు, శుభ్రమైన నీరు…). R కనుగొనండి. వ్యాప్తి పెరుగుతుందా, అంతరిస్తుందా?",
  "a2up":"R = {R} > 1: పెరుగుతుంది","a2down":"R = {R} ≤ 1: అంతరిస్తుంది",
  "q3":"జలుబు {C} కేసులతో మొదలైంది, ప్రతి కేసు {R} మందికి సోకిస్తుంది. తరం {k} లో ఎన్ని కొత్త కేసులు?",
  "a3":"{V} కొత్త కేసులు",
  "q4":"ఒక వ్యాధికి R₀ = {R0}. R ని 1 కంటే తగ్గించడానికి వ్యాప్తిలో ఎంత % అడ్డుకోవాలి (ఉదాహరణకు టీకాలతో)?",
  "a4":"{b} % కంటే ఎక్కువ",
  "c.sick":"అనారోగ్యం","c.well":"ఆరోగ్యం","c.r.vector":"మార్గం: దోమ (వాహకం)","c.r.water":"మార్గం: మురికి నీరు","c.r.air":"మార్గం: గాలిలో తుంపర్లు","c.r.vac":"టీకా: తక్కువ మందికి సోకుతుంది",
  "c.block":"అడ్డుకున్న మార్గం: {b} %","c.gen":"తరం {g}","c.genk":"తరం {k}: {c} కొత్త కేసులు","c.chart":"ప్రతి తరంలో కొత్త కేసులు","c.xax":"వ్యాప్తి తరం",
  "c.up":"R = {R} > 1: పెరుగుతోంది","c.down":"R = {R} < 1: తగ్గుతోంది","c.doc":"అనారోగ్యమా? వైద్యుడిని కలవండి",
  "ex.dengue":"🦟 ఇంట్లో డెంగ్యూ (ఏడిస్)","ex.worms":"🪱 పొలంలో ఏలికపాము",
  "ex.ringworm":"🧖 క్రీడా వసతి గృహంలో తామర","ex.pneu":"🫁 వృద్ధాశ్రమంలో న్యుమోనియా",
  "t3.dengue":"డెంగ్యూ, చికున్‌గున్యా వైరస్ వ్యాధులు, వీటిని ఏడిస్ దోమలు వ్యాపింపజేస్తాయి; అవి పగటిపూట కుడతాయి, కుండలు, కూలర్లు, పాత టైర్లలో నిల్వ ఉన్న శుభ్రమైన నీటిలో పెరుగుతాయి. ప్రతి వారం పాత్రలు ఖాళీ చేసి మూతపెట్టడం దారిని అడ్డుకుంటుంది. ఒళ్లు నొప్పులతో జ్వరం వస్తే వైద్యుడిని సంప్రదించండి.","t3.worms":"అస్కారియాసిస్ ఏలికపాము అస్కారిస్ వల్ల వస్తుంది: దాని గుడ్లు సోకిన వారి మలంతో బయటికి వచ్చి నేల, నీరు, కూరగాయల ద్వారా వ్యాపిస్తాయి. అమీబియాసిస్ (ఎంటమీబా హిస్టోలిటికా) కూడా అలాగే వ్యాపిస్తుంది, ఈగలు తిత్తులను ఆహారానికి చేరుస్తాయి. మరుగుదొడ్లు, చేతులు, కూరగాయలు కడగడం, నులిపురుగుల మందు దారిని అడ్డుకుంటాయి. బోదకాలు (ఫైలేరియా, వుచెరేరియా) మాత్రం క్యూలెక్స్ దోమల ద్వారా వ్యాపిస్తుంది.",
  "t3.ringworm":"తామర ఒక శిలీంధ్ర సంక్రమణ (మైక్రోస్పోరం, ట్రైకోఫైటాన్, ఎపిడెర్మోఫైటాన్): చర్మం, గోళ్లు లేదా తలపై పొడి, పొలుసుల, దురద మచ్చలు. శిలీంధ్రాలు వేడి, తేమలో పెరిగి పంచుకున్న తువ్వాళ్లు, బట్టలు, దువ్వెనల ద్వారా వ్యాపిస్తాయి. చర్మం పొడిగా ఉంచడం, తువ్వాలు పంచుకోకపోవడం దారిని అడ్డుకుంటాయి; వైద్యుడు మందు ఇవ్వగలరు.","t3.pneu":"న్యుమోనియా స్ట్రెప్టోకోకస్ న్యుమోనియే, హీమోఫిలస్ ఇన్‌ఫ్లుయెంజే వంటి బ్యాక్టీరియా వల్ల వస్తుంది; అవి ఊపిరితిత్తుల వాయుగోణులను సోకుతాయి, అవి ద్రవంతో నిండుతాయి. ఇది తుంపరల ద్వారా, గ్లాసులు, పాత్రలు పంచుకోవడం ద్వారా వ్యాపిస్తుంది. లక్షణాలు: జ్వరం, చలి, దగ్గు, తలనొప్పి; తీవ్రమైతే పెదవులు, గోళ్లు బూడిద నుంచి నీలి రంగుకు మారతాయి. వెంటనే వైద్యుడిని కలవాలి.",
  "c.r.dengue":"దారి: ఏడిస్ దోమ (పగలు)","c.r.worms":"దారి: నేల, నీరు, ఆహారం",
  "c.r.touch":"దారి: పంచుకున్న తువ్వాళ్లు, దువ్వెనలు","c.r.pneu":"దారి: తుంపరలు, పంచుకున్న గ్లాసులు",
  "t5":"ప్లాస్మోడియం జీవిత చక్రం: సోకిన ఆడ అనాఫిలిస్ దోమ స్పోరోజోయిట్లను ఎక్కిస్తుంది; అవి మొదట కాలేయ కణాలలో, తర్వాత ఎర్ర రక్త కణాలలో పెరుగుతాయి. ఎర్ర కణాలు పగిలినప్పుడు హీమోజోయిన్ విడుదలై ప్రతి 3–4 రోజులకు చలితో తీవ్ర జ్వరం వస్తుంది. రోగిని కుట్టిన దోమ సంయోగబీజ జనకాలను తీసుకుంటుంది; అవి దాని జీర్ణాశయంలో కలుస్తాయి, కొత్త స్పోరోజోయిట్లు దాని లాలాజల గ్రంథులలో చేరతాయి.","t6":"ఎయిడ్స్ హెచ్‌ఐవీ వల్ల వస్తుంది, ఇది ఒక రెట్రోవైరస్: ప్రోటీన్ కవచం, తొడుగు లోపల ఆర్‌ఎన్‌ఏ. ఇది రివర్స్ ట్రాన్స్‌క్రిప్టేజ్‌తో తన ఆర్‌ఎన్‌ఏ నుంచి డీఎన్ఏ తయారుచేసి సహాయక టీ-లింఫోసైట్లను నాశనం చేస్తుంది, దాంతో రోగనిరోధక వ్యవస్థ బలహీనపడుతుంది. ఇది సోకిన వ్యక్తితో లైంగిక సంపర్కం, సోకిన రక్త మార్పిడి, పంచుకున్న సూదులు, సోకిన తల్లి నుంచి బిడ్డకు వ్యాపిస్తుంది; తాకడం వల్ల కాదు. సాధారణ పరీక్ష ఎలీసా. దీనికి నివారణ లేదు, కానీ చికిత్స సహాయపడుతుంది; పరీక్షలు వైద్యులు చేస్తారు.",
  "t7":"క్యాన్సర్: సాధారణ కణాలు ఒకదానికొకటి తగిలినప్పుడు విభజన ఆపుతాయి (స్పర్శ నిరోధం); క్యాన్సర్ కణాలు ఈ గుణం కోల్పోయి కంతులు ఏర్పరుస్తాయి. నిరపాయ కంతులు అక్కడే ఉంటాయి; ప్రాణాంతక కంతులు ఇతర కణజాలాలకు వ్యాపిస్తాయి (మెటాస్టాసిస్). ఎక్స్-కిరణాలు, అతినీలలోహిత కాంతి, పొగాకు పొగ, కొన్ని వైరస్‌లు క్యాన్సర్ కారకాలు. గుర్తింపు: బయాప్సీ, రక్త పరీక్షలు, ఎక్స్-కిరణాలు, సీటీ, ఎమ్మారై స్కాన్లు. చికిత్స: శస్త్రచికిత్స, రేడియేషన్ చికిత్స, కీమోథెరపీ, ఇమ్యునోథెరపీ. వైద్యుడితో క్రమం తప్పని పరీక్షలు సహాయపడతాయి.","t8":"మాదకద్రవ్యాలు, మద్యం: హెరాయిన్ వంటి ఓపియాయిడ్లు శరీర విధులను నెమ్మదింపజేస్తాయి; కెనాబినాయిడ్లు (మారిజువానా, హషీష్, చరస్, గంజాయి) గుండె, రక్త ప్రసరణపై ప్రభావం చూపుతాయి; కొకైన్ బలమైన ఉత్తేజకం; పొగాకులోని నికోటిన్ రక్తపోటు, గుండె వేగం పెంచి క్యాన్సర్ కలిగిస్తుంది. కౌమారంలో కుతూహలం, తోటివారి ఒత్తిడి, ఒత్తిడి ఆధారపడటానికి, వ్యసనానికి దారితీయవచ్చు. నివారణ: తల్లిదండ్రులు, ఉపాధ్యాయులు, స్నేహితులతో మాట్లాడండి, అనవసర తోటివారి ఒత్తిడిని తప్పించండి, వైద్యుడు లేదా సలహాదారు సహాయం తీసుకోండి.",
  "q5.0":"ప్లాస్మోడియం జీవిత చక్రం: సోకిన ఆడ అనాఫిలిస్ దోమ కుట్టినప్పుడు మనిషిలోకి ఏ దశను ఎక్కిస్తుంది?","q5.1":"ప్లాస్మోడియం జీవిత చక్రం: మానవ శరీరంలో స్పోరోజోయిట్లు మొదట ఎక్కడ పెరుగుతాయి?",
  "q5.2":"మలేరియా రోగికి ప్రతి 3–4 రోజులకు చలితో తీవ్ర జ్వరం ఎందుకు వస్తుంది?","q5.3":"ప్లాస్మోడియం జీవిత చక్రం: సంయోగబీజాలు ఎక్కడ కలుస్తాయి (ఫలదీకరణం), అభివృద్ధి చెందుతాయి?",
  "s5a":"జీవిత చక్రాన్ని అనుసరించండి: దోమ → మానవ కాలేయం → ఎర్ర రక్త కణాలు → దోమ.","s5.0":"సంక్రమణ దశ దోమ లాలాజల గ్రంథులలో వేచి ఉండి లాలాజలంతో లోపలికి ప్రవేశిస్తుంది.",
  "s5.1":"అవి రక్తం ద్వారా కాలేయానికి వెళ్లి, ఎర్ర రక్త కణాలపై దాడి చేసే ముందు కాలేయ కణాలలో పెరుగుతాయి.","s5.2":"పరాన్నజీవులు ఎర్ర రక్త కణాల లోపల పెరుగుతాయి; కణాలు పగిలినప్పుడు హీమోజోయిన్ అనే విషపదార్థం విడుదలవుతుంది.",
  "s5.3":"రక్తంతో తీసుకున్న సంయోగబీజ జనకాలు దోమ జీర్ణాశయంలో కలుస్తాయి; కొత్త స్పోరోజోయిట్లు దాని లాలాజల గ్రంథులకు వెళ్తాయి.","a5.0":"స్పోరోజోయిట్లు",
  "a5.1":"కాలేయ కణాలలో","a5.2":"ఎర్ర రక్త కణాలు పగిలినప్పుడు విడుదలైన హీమోజోయిన్",
  "a5.3":"ఆడ అనాఫిలిస్ దోమ జీర్ణాశయంలో (జఠరంలో)","q6":"హెచ్‌ఐవీ సహాయక టీ-లింఫోసైట్లను నాశనం చేస్తుంది. ఒక రోగిలో వాటి సంఖ్య ప్రతి మైక్రోలీటరు రక్తంలో {a} నుంచి {b} కణాలకు తగ్గింది. ఎంత శాతం తగ్గింది?",
  "s6c":"సహాయక టీ-కణాలు తగ్గితే రోగనిరోధక వ్యవస్థ బలహీనమై ఇతర సంక్రమణలు పట్టుకుంటాయి. పరీక్ష (ఎలీసా), చికిత్స వైద్యులు చేస్తారు.","a6":"{f} % తగ్గుదల",
  "q7":"క్యాన్సర్ కణం నియంత్రణ లేకుండా విభజన చెందుతుంది (స్పర్శ నిరోధం లేదు). ఒక కణం నుంచి మొదలుపెడితే కనీసం {T} కణాలకు ఎన్నిసార్లు రెట్టింపు కావాలి?","s7c":"అందుకే క్రమం తప్పని పరీక్షలు సహాయపడతాయి: ముందుగా గుర్తించిన కంతి చాలా చిన్నది.",
  "a7":"{n} సార్లు రెట్టింపు","q8":"సాధారణ అవగాహన: {d} ఏ సమూహానికి చెందుతుంది?",
  "s8a":"పాఠ్యపుస్తకంలోని సమూహాలు గుర్తుచేసుకోండి: ఓపియాయిడ్లు, కెనాబినాయిడ్లు, కోకా ఆల్కలాయిడ్లు, పొగాకు (నికోటిన్).","dr.0":"హెరాయిన్ (స్మాక్)",
  "dr.1":"మార్ఫిన్","dr.2":"మారిజువానా (గంజాయి)",
  "dr.3":"హషీష్ (చరస్)","dr.4":"కొకైన్ (క్రాక్)",
  "dr.5":"పొగాకు (సిగరెట్లు, గుట్కా)","dg.0":"ఓపియాయిడ్లు మెదడు, జీర్ణాశయంలోని ఓపియాయిడ్ గ్రాహకాలకు అతుక్కుంటాయి; హెరాయిన్ శరీర విధులను నెమ్మదింపజేసే నిస్పృహకారి.",
  "dg.1":"కెనాబినాయిడ్లు మెదడులోని కెనాబినాయిడ్ గ్రాహకాలపై పనిచేసి గుండె, రక్త ప్రసరణపై ప్రభావం చూపుతాయి.","dg.2":"కోకా మొక్క నుంచి వచ్చే కొకైన్ డోపమైన్ రవాణాకు అడ్డుపడుతుంది; ఇది బలమైన ఉత్తేజకం.",
  "dg.3":"పొగాకులో నికోటిన్ ఉంటుంది, ఇది రక్తపోటు, గుండె వేగం పెంచుతుంది; పొగతాగడం, పొగాకు నమలడం ఊపిరితిత్తులు, నోరు, గొంతు క్యాన్సర్‌కు కారణం.","dn.0":"ఓపియాయిడ్",
  "dn.1":"కెనాబినాయిడ్","dn.2":"కోకా ఆల్కలాయిడ్",
  "dn.3":"పొగాకు (నికోటిన్)"
 },
 ta:{
  "sw.st_malaria":"மலேரியா கொசுக்கடி மூலம் பரவுகிறது.","sw.st_typhoid":"டைபாய்டு அசுத்தமான நீர் மூலம் பரவுகிறது.","sw.st_cold":"வகுப்பறையில் சளி இருமல், தும்மல் மூலம் பரவுகிறது.","sw.st_vaccine":"தட்டம்மை காற்றின் மூலம் மிக எளிதாகப் பரவுகிறது.","sw.st_dengue":"டெங்கு பகலில் கடிக்கும் ஏடிஸ் கொசுக்கடி மூலம் பரவுகிறது.","sw.st_worms":"உருளைப்புழு முட்டைகள் மண், நீர், உணவு மூலம் பரவுகின்றன.","sw.st_ringworm":"படர்தாமரை பகிர்ந்துகொள்ளும் துண்டுகள், சீப்புகள் மூலம் பரவுகிறது.","sw.st_pneu":"நிமோனியா நீர்த்துளிகள், பகிர்ந்துகொள்ளும் குவளைகள் மூலம் பரவுகிறது.","sw.spread1":"பாதுகாப்பு இல்லாவிட்டால், ஒவ்வொரு நோயாளியும் அதை மேலும் {R0} பேருக்குப் பரப்புகிறார். தொடக்கத்தில் {c} நோயாளி.","sw.spreadN":"பாதுகாப்பு இல்லாவிட்டால், ஒவ்வொரு நோயாளியும் அதை மேலும் {R0} பேருக்குப் பரப்புகிறார். தொடக்கத்தில் {c} நோயாளிகள்.","sw.idea":"ஒவ்வொரு நோயாளியும் எத்தனை பேருக்குத் தொற்றை உண்டாக்குகிறார் என்ற எண்ணே <b>R</b>. R 1 ஐ விட அதிகம் என்றால் நோயாளிகள் கூடுகிறார்கள்; 1 ஐ விடக் குறைவு என்றால் நோய் மறைகிறது. கிருமிகள் பயணிக்கும் வழியைத் தடுத்தால் (கொசுவலை, சுத்தமான நீர், இருமும்போது மூடுதல், தடுப்பூசி) R சிறிதாகிறது.","sw.block0":"எதுவும் தடுக்கப்படவில்லை (0 %), எனவே R மாறாமல் {R}.","sw.block100":"வழி 100 % தடுக்கப்பட்டது, எனவே R = <b>0</b>: புதிதாக யாருக்கும் தொற்றாது.","sw.block":"{b} % தடுத்தால்: R = {R0} × {f} = <b>{R}</b>.","sw.roundsG":"பரவலின் ஒவ்வொரு சுற்றும் புதிய நோயாளிகளை {R} மடங்காக்குகிறது. {k} சுற்றுகளுக்குப் பின்: சுமார் <b>{ck}</b> புதிய நோயாளிகள் (மொத்தம் {tot}). அது <b>அதிகரிக்கிறது</b>.","sw.roundsD":"பரவலின் ஒவ்வொரு சுற்றும் புதிய நோயாளிகளை {R} மடங்காக்குகிறது. {k} சுற்றுகளுக்குப் பின்: சுமார் <b>{ck}</b> புதிய நோயாளிகள் (மொத்தம் {tot}). அது <b>மறைகிறது</b>.","sw.roundsL":"பரவலின் ஒவ்வொரு சுற்றும் புதிய நோயாளிகளை {R} மடங்காக்குகிறது. {k} சுற்றுகளுக்குப் பின்: சுமார் <b>{ck}</b> புதிய நோயாளிகள் (மொத்தம் {tot}). அது அதே அளவில் இருக்கிறது.","sw.bcT":"R ஐ 1 க்குக் கீழே கொண்டுவர, பரவலில் சுமார் {bc} % க்கும் மேல் தடுங்கள்.","sw.bcNone":"R₀ 1 அல்லது அதற்குக் குறைவு, எனவே உதவி இல்லாமலே அது மறைகிறது.","sw.doc":"உடல்நலம் சரியில்லையா? மருத்துவரைப் பாருங்கள்.","sw.tryUp":"முயன்று பாருங்கள்: \"தடுக்கப்பட்ட வழி\" நகர்த்தியை மேலே இழுத்து, சிவப்பு \"அதிகரிப்பு\" குறி பச்சையாவதைப் பாருங்கள்.","sw.tryDown":"முயன்று பாருங்கள்: \"தடுக்கப்பட்ட வழி\" நகர்த்தியைக் கீழே இழுத்து, பச்சைக் குறி எப்போது சிவப்பாகிறது (\"அதிகரிப்பு\") என்று பாருங்கள்.",
  "name":"நோய்க்கிருமிகள், மனித நோய்கள்",
  "fsub":"Cₖ = k தலைமுறைப் பரவலுக்குப் பின் புதிய நோயாளிகள், C₀ = தொடக்க நோயாளிகள், R₀ = பாதுகாப்பு இல்லையெனில் ஒருவர் எத்தனை பேருக்குப் பரப்புவார், b = பரவும் வழியில் தடுக்கப்பட்ட பங்கு, R = மீதம்",
  "idea":"தொற்று நோய்கள் நோய்க்கிருமிகளால் ஏற்படுகின்றன: வைரஸ்கள், பாக்டீரியாக்கள், புரோட்டோசோவாக்கள், பூஞ்சைகள், புழுக்கள். ஒவ்வொன்றும் தன் வழியில் பரவுகிறது: காற்று (நீர்த்துளிகள்), நீர், உணவு, கொசு போன்ற கடத்தும் பூச்சிகள், அல்லது தொடுதல். வழியைத் தடுத்தால் (கொசுவலை, சுத்தமான நீர், இருமும்போது வாயை மூடுதல், தடுப்பூசி) R குறைகிறது; R 1 க்குக் கீழ் வந்தால் நோய் மறைகிறது.",
  "p.R0":"பாதுகாப்பின்றிப் பரவல் R₀","p.b":"தடுக்கப்பட்ட வழி b","p.C0":"தொடக்க நோயாளிகள் C₀","p.k":"பரவல் தலைமுறைகள் k",
  "ex.malaria":"🦟 மலேரியா: கொசுக்கடி","ex.typhoid":"🚰 டைஃபாய்டு: அசுத்த நீர்","ex.cold":"🤧 வகுப்பறையில் சளி","ex.vaccine":"💉 தடுப்பூசிகள் நோயைத் தடுக்கின்றன",
  "v.R":"இப்போதைய பரவல் R","v.Ck":"தலைமுறை k இல் புதிய நோயாளிகள்","v.tot":"இதுவரை மொத்தம்","v.bc":"R < 1 க்குத் தேவையான தடுப்பு",
  "t1up":"ஒவ்வொருவரும் {R0} பேருக்குப் பரப்புவார், ஆனால் {b} % பரவல் தடுக்கப்பட்டுள்ளது, எனவே R = {R}. R 1 ஐ விட அதிகம்: {C0} நோயாளிகளில் தொடங்கி, தலைமுறை {k} இல் சுமார் {Ck} புதிய நோயாளிகள். பரவல் அதிகரிக்கிறது.",
  "t1down":"ஒவ்வொருவரும் {R0} பேருக்குப் பரப்புவார், ஆனால் {b} % பரவல் தடுக்கப்பட்டுள்ளது, எனவே R = {R}. R 1 ஐ விடக் குறைவு: {C0} நோயாளிகளில் தொடங்கி, தலைமுறை {k} இல் சுமார் {Ck} புதிய நோயாளிகள் மட்டுமே. நோய் மறைகிறது.",
  "t2":"ஏன் பெருகுகிறது: ஒவ்வொரு புதிய நோயாளியும் கிருமியின் புதிய மூலம். R இல் ஒரு சிறு மாற்றம் சில தலைமுறைகளுக்குப் பின் பெரிய வேறுபாட்டை உண்டாக்கும், ஏனெனில் அது மீண்டும் மீண்டும் பெருக்கப்படுகிறது; எனவே வழியை விரைவில் தடுப்பது மிக முக்கியம்.",
  "t3.malaria":"மலேரியா ஒரு புரோட்டோசோவாவால் (பிளாஸ்மோடியம்) ஏற்படுகிறது; இரவில் கடிக்கும் பெண் அனோபிலிஸ் கொசுக்கள் அதைப் பரப்புகின்றன. கொசுவலை, சன்னல் வலை, கொசுக்கள் பெருகும் தேங்கிய நீரை அகற்றுதல் வழியைத் தடுக்கின்றன. கொசுக்கடிக்குப் பின் காய்ச்சல் வந்தால் மருத்துவரிடம் காட்டவும்.",
  "t3.typhoid":"டைஃபாய்டு பாக்டீரியாவால் (சால்மோனெல்லா டைஃபி) ஏற்படுகிறது; கழிவுநீர் கலந்த நீர், உணவு மூலம் பரவுகிறது. பாதுகாப்பான குடிநீர், கொதிக்க வைத்தல் அல்லது குளோரின் சேர்த்தல், கழிப்பறைகள், கை கழுவுதல் வழியைத் தடுக்கின்றன; தடுப்பூசியும் உண்டு. நீண்ட காய்ச்சலுக்கு மருத்துவரை அணுகவும்.",
  "t3.cold":"சளி வைரஸ்களால் ஏற்படுகிறது; அவை நீர்த்துளிகள், கைகள் மூலம் பரவுகின்றன. இருமும்போதும் தும்மும்போதும் வாயை மூடுதல், கை கழுவுதல், வகுப்பறையில் காற்றோட்டம் வழியின் ஒரு பகுதியைத் தடுக்கின்றன. நுண்ணுயிர் எதிர்ப்பிகள் வைரஸ்களுக்கு வேலை செய்யாது; ஓய்வு உதவும், மோசமானால் மருத்துவரை அணுகவும்.",
  "t3.vaccine":"தடுப்பூசி கிருமி வருவதற்கு முன்பே நோயெதிர்ப்பு மண்டலத்தைப் பயிற்றுவிக்கிறது; எனவே தடுப்பூசி போட்டவர்கள் அதைப் பிறருக்குப் பரப்புவதில்லை. கக்குவான் இருமல் மிக வேகமாகப் பரவும் (R₀ சுமார் 15), எனவே டிபிடி தடுப்பூசி ஏறக்குறைய அனைவரையும் சேர வேண்டும். உங்கள் மருத்துவர் அல்லது சுகாதார நிலையம் கூறும் தடுப்பூசி அட்டவணையைப் பின்பற்றவும்.",
  "t4":"கேளுங்கள்: நோயை நிறுத்தப் பரவலின் எந்தப் பங்கைத் தடுக்க வேண்டும்? இங்கு {bc} %: b ஐ அதற்கு மேல் நகர்த்தி பட்டைகள் சுருங்குவதைப் பாருங்கள்.",
  "q1":"பலகையில்: R₀ = {R0}, பரவலில் {b} % தடுக்கப்பட்டது, தொடக்கத்தில் {C0} நோயாளிகள். R ஐயும் தலைமுறை {k} இன் புதிய நோயாளிகளையும் காண்க.",
  "a1":"R = {R}; சுமார் {C} புதிய நோயாளிகள்",
  "q2":"ஒரு நோய்க்கிருமி R₀ = {R0} உடன் பரவுகிறது. ஒரு கிராமம் வழியின் {b} % ஐத் தடுக்கிறது (கொசுவலை, சுத்தமான நீர்…). R ஐக் காண்க. பரவல் அதிகரிக்குமா, மறையுமா?",
  "a2up":"R = {R} > 1: அதிகரிக்கும்","a2down":"R = {R} ≤ 1: மறையும்",
  "q3":"சளி {C} நோயாளிகளுடன் தொடங்குகிறது, ஒவ்வொருவரும் {R} பேருக்குப் பரப்புகிறார். தலைமுறை {k} இல் எத்தனை புதிய நோயாளிகள்?",
  "a3":"{V} புதிய நோயாளிகள்",
  "q4":"ஒரு நோய்க்கு R₀ = {R0}. R ஐ 1 க்குக் கீழ் கொண்டுவர பரவலில் எத்தனை % தடுக்க வேண்டும் (உதாரணமாகத் தடுப்பூசிகளால்)?",
  "a4":"{b} % க்கு மேல்",
  "c.sick":"நோயுற்றவர்","c.well":"நலமானவர்","c.r.vector":"வழி: கொசு (கடத்தி)","c.r.water":"வழி: அசுத்த நீர்","c.r.air":"வழி: காற்றில் நீர்த்துளிகள்","c.r.vac":"தடுப்பூசி: குறைவானோருக்கே தொற்று",
  "c.block":"தடுக்கப்பட்ட வழி: {b} %","c.gen":"தலைமுறை {g}","c.genk":"தலைமுறை {k}: {c} புதியவர்","c.chart":"ஒவ்வொரு தலைமுறையிலும் புதியவர்","c.xax":"பரவல் தலைமுறை",
  "c.up":"R = {R} > 1: அதிகரிப்பு","c.down":"R = {R} < 1: குறைவு","c.doc":"உடல்நலக் குறைவா? மருத்துவரை அணுகவும்",
  "ex.dengue":"🦟 வீட்டில் டெங்கு (ஏடிஸ்)","ex.worms":"🪱 பண்ணையில் உருளைப்புழு",
  "ex.ringworm":"🧖 விளையாட்டு விடுதியில் படர்தாமரை","ex.pneu":"🫁 முதியோர் இல்லத்தில் நிமோனியா",
  "t3.dengue":"டெங்கு, சிக்குன்குனியா வைரஸ் நோய்கள்; இவற்றை ஏடிஸ் கொசுக்கள் பரப்புகின்றன. அவை பகலில் கடிக்கின்றன, பானைகள், குளிரூட்டிகள், பழைய டயர்களில் தேங்கும் சுத்தமான நீரில் பெருகுகின்றன. வாரந்தோறும் பாத்திரங்களைக் காலி செய்து மூடுவது வழியைத் தடுக்கிறது. உடல் வலியுடன் காய்ச்சல் இருந்தால் மருத்துவரை அணுகவும்.","t3.worms":"அஸ்காரியாசிஸ் உருளைப்புழு அஸ்காரிஸால் ஏற்படுகிறது: அதன் முட்டைகள் பாதிக்கப்பட்டவர்களின் மலத்துடன் வெளியேறி மண், நீர், காய்கறிகள் வழியாகப் பரவுகின்றன. அமீபியாசிஸ் (எண்டமீபா ஹிஸ்டாலிட்டிகா) அதே வழியில் பரவுகிறது; வீட்டு ஈக்கள் கூடுகளை உணவுக்குக் கொண்டு செல்கின்றன. கழிப்பறைகள், கைகளையும் காய்கறிகளையும் கழுவுதல், குடற்புழு நீக்க மருந்து வழியைத் தடுக்கின்றன. யானைக்கால் நோய் (ஃபைலேரியா, வுச்செரேரியா) கியூலெக்ஸ் கொசுக்களால் பரவுகிறது.",
  "t3.ringworm":"படர்தாமரை ஒரு பூஞ்சைத் தொற்று (மைக்ரோஸ்போரம், ட்ரைக்கோஃபைட்டான், எபிடெர்மோஃபைட்டான்): தோல், நகங்கள் அல்லது உச்சந்தலையில் உலர்ந்த, செதில், அரிப்புடைய திட்டுகள். பூஞ்சைகள் வெப்பம், ஈரத்தில் வளர்ந்து பகிரப்படும் துண்டுகள், உடைகள், சீப்புகள் மூலம் பரவுகின்றன. தோலை உலர வைத்தல், துண்டைப் பகிராமை வழியைத் தடுக்கின்றன; மருத்துவர் மருந்து தரலாம்.","t3.pneu":"நிமோனியா ஸ்ட்ரெப்டோகாக்கஸ் நிமோனியே, ஹீமோஃபிலஸ் இன்ஃப்ளூயன்சே போன்ற பாக்டீரியாக்களால் ஏற்படுகிறது; அவை நுரையீரலின் காற்று நுண்ணறைகளைத் தாக்க, அவை திரவத்தால் நிரம்புகின்றன. இது நீர்த்துளிகள் மூலமும் குவளைகள், பாத்திரங்களைப் பகிர்வதாலும் பரவுகிறது. அறிகுறிகள்: காய்ச்சல், குளிர், இருமல், தலைவலி; தீவிரமானால் உதடுகளும் நகங்களும் சாம்பல் முதல் நீல நிறமாகும். உடனே மருத்துவரை அணுக வேண்டும்.",
  "c.r.dengue":"வழி: ஏடிஸ் கொசு (பகலில்)","c.r.worms":"வழி: மண், நீர், உணவு",
  "c.r.touch":"வழி: பகிரும் துண்டுகள், சீப்புகள்","c.r.pneu":"வழி: நீர்த்துளிகள், பகிரும் குவளைகள்",
  "t5":"பிளாஸ்மோடியத்தின் வாழ்க்கைச் சுழற்சி: பாதிக்கப்பட்ட பெண் அனோஃபிலிஸ் ஸ்போரோசோயிட்டுகளைச் செலுத்துகிறது; அவை முதலில் கல்லீரல் செல்களிலும் பின்னர் இரத்தச் சிவப்பணுக்களிலும் பெருகுகின்றன. சிவப்பணுக்கள் வெடிக்கும்போது ஹீமோசோயின் வெளியாகி 3–4 நாட்களுக்கு ஒருமுறை குளிருடன் கடும் காய்ச்சல் வருகிறது. நோயாளியைக் கடிக்கும் கொசு கேமிட்டோசைட்டுகளை எடுத்துக்கொள்கிறது; அவை அதன் குடலில் இணைகின்றன, புதிய ஸ்போரோசோயிட்டுகள் அதன் உமிழ்நீர்ச் சுரப்பிகளில் சேர்கின்றன.","t6":"எய்ட்ஸ் எச்ஐவியால் ஏற்படுகிறது; இது ஒரு ரெட்ரோவைரஸ்: புரத உறைக்கும் வெளியுறைக்கும் உள்ளே ஆர்என்ஏ. இது ரிவர்ஸ் டிரான்ஸ்கிரிப்டேஸ் மூலம் தன் ஆர்என்ஏவிலிருந்து டிஎன்ஏ உருவாக்கி உதவி டி-லிம்ஃபோசைட்டுகளை அழிக்கிறது, அதனால் நோய்த்தடைக்காப்பு மண்டலம் பலவீனமடைகிறது. இது பாதிக்கப்பட்டவருடன் பாலுறவு, பாதிக்கப்பட்ட இரத்தம் ஏற்றுதல், பகிரும் ஊசிகள், பாதிக்கப்பட்ட தாயிடமிருந்து குழந்தைக்குப் பரவுகிறது; தொடுவதால் அல்ல. பொதுவான சோதனை எலைசா. இதற்கு முழு குணம் இல்லை, ஆனால் சிகிச்சை உதவுகிறது; சோதனைகளை மருத்துவர்கள் செய்கின்றனர்.",
  "t7":"புற்றுநோய்: இயல்பான செல்கள் ஒன்றையொன்று தொடும்போது பகுப்பை நிறுத்துகின்றன (தொடு தடை); புற்றுநோய் செல்கள் இதை இழந்து கழலைகளை உருவாக்குகின்றன. தீங்கற்ற கழலைகள் அதே இடத்தில் இருக்கும்; வீரியமிக்க கழலைகள் பிற திசுக்களுக்குப் பரவும் (மெட்டாஸ்டாசிஸ்). எக்ஸ்-கதிர்கள், புற ஊதா ஒளி, புகையிலைப் புகை, சில வைரஸ்கள் புற்றுநோய்க் காரணிகள். கண்டறிதல்: திசு ஆய்வு, இரத்தப் பரிசோதனை, எக்ஸ்-கதிர், சிடி, எம்ஆர்ஐ ஸ்கேன். சிகிச்சை: அறுவை சிகிச்சை, கதிர்வீச்சு சிகிச்சை, வேதி சிகிச்சை, நோய்த்தடைக்காப்பு சிகிச்சை. மருத்துவரிடம் முறையான பரிசோதனை உதவும்.","t8":"போதைப்பொருட்களும் மதுவும்: ஹெராயின் போன்ற ஓபியாய்டுகள் உடல் செயல்பாடுகளை மந்தமாக்குகின்றன; கன்னாபினாய்டுகள் (மரிஜுவானா, ஹஷீஷ், சரஸ், கஞ்சா) இதயம், இரத்த ஓட்டத்தைப் பாதிக்கின்றன; கோகெய்ன் வலுவான தூண்டி; புகையிலையின் நிகோட்டின் இரத்த அழுத்தம், இதயத் துடிப்பை உயர்த்திப் புற்றுநோயை உண்டாக்குகிறது. வளரிளம் பருவத்தில் ஆர்வம், சக நண்பர் அழுத்தம், மன அழுத்தம் சார்புக்கும் அடிமைத்தனத்துக்கும் இட்டுச் செல்லலாம். தடுப்பு: பெற்றோர், ஆசிரியர்கள், நண்பர்களுடன் பேசுங்கள், தேவையற்ற சக அழுத்தத்தைத் தவிருங்கள், மருத்துவர் அல்லது ஆலோசகரின் உதவியை நாடுங்கள்.",
  "q5.0":"பிளாஸ்மோடிய வாழ்க்கைச் சுழற்சி: பாதிக்கப்பட்ட பெண் அனோஃபிலிஸ் கொசு கடிக்கும்போது மனிதருக்குள் எந்த நிலையைச் செலுத்துகிறது?","q5.1":"பிளாஸ்மோடிய வாழ்க்கைச் சுழற்சி: மனித உடலில் ஸ்போரோசோயிட்டுகள் முதலில் எங்கே பெருகுகின்றன?",
  "q5.2":"மலேரியா நோயாளிக்கு 3–4 நாட்களுக்கு ஒருமுறை குளிருடன் கடும் காய்ச்சல் ஏன் வருகிறது?","q5.3":"பிளாஸ்மோடிய வாழ்க்கைச் சுழற்சி: கேமீட்டுகள் எங்கே இணைகின்றன (கருவுறுதல்), வளர்கின்றன?",
  "s5a":"வாழ்க்கைச் சுழற்சியைப் பின்தொடருங்கள்: கொசு → மனிதக் கல்லீரல் → இரத்தச் சிவப்பணுக்கள் → கொசு.","s5.0":"தொற்றும் நிலை கொசுவின் உமிழ்நீர்ச் சுரப்பிகளில் காத்திருந்து உமிழ்நீருடன் உள்ளே நுழைகிறது.",
  "s5.1":"அவை இரத்தம் வழியாகக் கல்லீரலுக்குச் சென்று, சிவப்பணுக்களைத் தாக்கும் முன் கல்லீரல் செல்களில் பெருகுகின்றன.","s5.2":"ஒட்டுண்ணிகள் சிவப்பணுக்களுக்குள் பெருகுகின்றன; செல்கள் வெடிக்கும்போது ஹீமோசோயின் என்ற நச்சுப்பொருள் வெளியாகிறது.",
  "s5.3":"இரத்தத்துடன் எடுக்கப்பட்ட கேமிட்டோசைட்டுகள் கொசுவின் குடலில் இணைகின்றன; புதிய ஸ்போரோசோயிட்டுகள் அதன் உமிழ்நீர்ச் சுரப்பிகளுக்குச் செல்கின்றன.","a5.0":"ஸ்போரோசோயிட்டுகள்",
  "a5.1":"கல்லீரல் செல்களில்","a5.2":"சிவப்பணுக்கள் வெடிக்கும்போது வெளியாகும் ஹீமோசோயின்",
  "a5.3":"பெண் அனோஃபிலிஸ் கொசுவின் குடலில் (இரைப்பையில்)","q6":"எச்ஐவி உதவி டி-லிம்ஃபோசைட்டுகளை அழிக்கிறது. ஒரு நோயாளியின் எண்ணிக்கை ஒரு மைக்ரோலிட்டர் இரத்தத்தில் {a} இலிருந்து {b} செல்களாகக் குறைகிறது. எத்தனை சதவீதம் குறைந்தது?",
  "s6c":"உதவி டி-செல்கள் குறைந்தால் நோய்த்தடைக்காப்பு பலவீனமாகி பிற தொற்றுகள் பிடிக்கின்றன. சோதனையும் (எலைசா) சிகிச்சையும் மருத்துவர்கள் செய்கின்றனர்.","a6":"{f} % குறைவு",
  "q7":"புற்றுநோய் செல் கட்டுப்பாடின்றிப் பகுக்கிறது (தொடு தடை இல்லை). ஒரு செல்லிலிருந்து தொடங்கி குறைந்தது {T} செல்கள் பெற எத்தனை முறை இரட்டிக்க வேண்டும்?","s7c":"அதனால்தான் முறையான பரிசோதனை உதவுகிறது: முன்பே கண்டறிந்த கழலை மிகச் சிறியது.",
  "a7":"{n} முறை இரட்டிப்பு","q8":"பொது விழிப்புணர்வு: {d} எந்தக் குழுவைச் சேர்ந்தது?",
  "s8a":"பாடநூலின் குழுக்களை நினைவுகூருங்கள்: ஓபியாய்டுகள், கன்னாபினாய்டுகள், கோகா ஆல்கலாய்டுகள், புகையிலை (நிகோட்டின்).","dr.0":"ஹெராயின் (ஸ்மாக்)",
  "dr.1":"மார்ஃபின்","dr.2":"மரிஜுவானா (கஞ்சா)",
  "dr.3":"ஹஷீஷ் (சரஸ்)","dr.4":"கோகெய்ன் (கிராக்)",
  "dr.5":"புகையிலை (சிகரெட், குட்கா)","dg.0":"ஓபியாய்டுகள் மூளை, குடலில் உள்ள ஓபியாய்டு ஏற்பிகளுடன் இணைகின்றன; ஹெராயின் உடல் செயல்பாடுகளை மந்தமாக்கும் ஒடுக்கி.",
  "dg.1":"கன்னாபினாய்டுகள் மூளையின் கன்னாபினாய்டு ஏற்பிகளில் செயல்பட்டு இதயம், இரத்த ஓட்டத்தைப் பாதிக்கின்றன.","dg.2":"கோகா தாவரத்திலிருந்து கிடைக்கும் கோகெய்ன் டோபமைன் கடத்தலில் குறுக்கிடுகிறது; இது வலுவான தூண்டி.",
  "dg.3":"புகையிலையில் நிகோட்டின் உள்ளது; இது இரத்த அழுத்தம், இதயத் துடிப்பை உயர்த்துகிறது; புகைத்தலும் புகையிலை மெல்லுதலும் நுரையீரல், வாய், தொண்டைப் புற்றுநோயை உண்டாக்குகின்றன.","dn.0":"ஓபியாய்டு",
  "dn.1":"கன்னாபினாய்டு","dn.2":"கோகா ஆல்கலாய்டு",
  "dn.3":"புகையிலை (நிகோட்டின்)"
 },
 kn:{
  "sw.st_malaria":"ಮಲೇರಿಯಾ ಸೊಳ್ಳೆ ಕಡಿತದಿಂದ ಹರಡುತ್ತದೆ.","sw.st_typhoid":"ಟೈಫಾಯ್ಡ್ ಕೊಳಕು ನೀರಿನಿಂದ ಹರಡುತ್ತದೆ.","sw.st_cold":"ತರಗತಿಯಲ್ಲಿ ನೆಗಡಿ ಕೆಮ್ಮು ಮತ್ತು ಸೀನುಗಳಿಂದ ಹರಡುತ್ತದೆ.","sw.st_vaccine":"ದಡಾರ ಗಾಳಿಯ ಮೂಲಕ ತುಂಬಾ ಸುಲಭವಾಗಿ ಹರಡುತ್ತದೆ.","sw.st_dengue":"ಡೆಂಗ್ಯೂ ಹಗಲಿನಲ್ಲಿ ಕಚ್ಚುವ ಈಡಿಸ್ ಸೊಳ್ಳೆ ಕಡಿತದಿಂದ ಹರಡುತ್ತದೆ.","sw.st_worms":"ದುಂಡುಹುಳುವಿನ ಮೊಟ್ಟೆಗಳು ಮಣ್ಣು, ನೀರು ಮತ್ತು ಆಹಾರದ ಮೂಲಕ ಹರಡುತ್ತವೆ.","sw.st_ringworm":"ಹುಳುಕಡ್ಡಿ ಹಂಚಿಕೊಂಡ ಟವೆಲ್ ಮತ್ತು ಬಾಚಣಿಗೆಗಳಿಂದ ಹರಡುತ್ತದೆ.","sw.st_pneu":"ನ್ಯುಮೋನಿಯಾ ಹನಿಗಳು ಮತ್ತು ಹಂಚಿಕೊಂಡ ಲೋಟಗಳಿಂದ ಹರಡುತ್ತದೆ.","sw.spread1":"ರಕ್ಷಣೆ ಇಲ್ಲದಿದ್ದರೆ, ಪ್ರತಿ ರೋಗಿಯೂ ಅದನ್ನು ಇನ್ನೂ {R0} ಜನರಿಗೆ ಹರಡುತ್ತಾರೆ. ಆರಂಭದಲ್ಲಿ {c} ಪ್ರಕರಣ.","sw.spreadN":"ರಕ್ಷಣೆ ಇಲ್ಲದಿದ್ದರೆ, ಪ್ರತಿ ರೋಗಿಯೂ ಅದನ್ನು ಇನ್ನೂ {R0} ಜನರಿಗೆ ಹರಡುತ್ತಾರೆ. ಆರಂಭದಲ್ಲಿ {c} ಪ್ರಕರಣಗಳು.","sw.idea":"ಪ್ರತಿ ಪ್ರಕರಣ ಎಷ್ಟು ಜನರಿಗೆ ಸೋಂಕು ತರುತ್ತದೆ ಎಂಬ ಸಂಖ್ಯೆಯೇ <b>R</b>. R 1 ಕ್ಕಿಂತ ಹೆಚ್ಚಾದರೆ ಪ್ರಕರಣಗಳು ಹೆಚ್ಚುತ್ತವೆ; 1 ಕ್ಕಿಂತ ಕಡಿಮೆಯಾದರೆ ಕಾಯಿಲೆ ಮಾಯವಾಗುತ್ತದೆ. ಕ್ರಿಮಿಗಳು ಸಾಗುವ ದಾರಿಯನ್ನು ತಡೆದರೆ (ಸೊಳ್ಳೆಪರದೆ, ಶುದ್ಧ ನೀರು, ಕೆಮ್ಮುವಾಗ ಮುಚ್ಚಿಕೊಳ್ಳುವುದು, ಲಸಿಕೆ) R ಚಿಕ್ಕದಾಗುತ್ತದೆ.","sw.block0":"ಏನನ್ನೂ ತಡೆದಿಲ್ಲ (0 %), ಆದ್ದರಿಂದ R ಬದಲಾಗದೆ {R}.","sw.block100":"ದಾರಿಯನ್ನು 100 % ತಡೆಯಲಾಗಿದೆ, ಆದ್ದರಿಂದ R = <b>0</b>: ಹೊಸದಾಗಿ ಯಾರಿಗೂ ಸೋಂಕು ಬರುವುದಿಲ್ಲ.","sw.block":"{b} % ತಡೆದರೆ: R = {R0} × {f} = <b>{R}</b>.","sw.roundsG":"ಹರಡುವಿಕೆಯ ಪ್ರತಿ ಸುತ್ತೂ ಹೊಸ ಪ್ರಕರಣಗಳನ್ನು {R} ಪಟ್ಟು ಮಾಡುತ್ತದೆ. {k} ಸುತ್ತುಗಳ ನಂತರ: ಸುಮಾರು <b>{ck}</b> ಹೊಸ ಪ್ರಕರಣಗಳು (ಒಟ್ಟು {tot}). ಅದು <b>ಹೆಚ್ಚುತ್ತಿದೆ</b>.","sw.roundsD":"ಹರಡುವಿಕೆಯ ಪ್ರತಿ ಸುತ್ತೂ ಹೊಸ ಪ್ರಕರಣಗಳನ್ನು {R} ಪಟ್ಟು ಮಾಡುತ್ತದೆ. {k} ಸುತ್ತುಗಳ ನಂತರ: ಸುಮಾರು <b>{ck}</b> ಹೊಸ ಪ್ರಕರಣಗಳು (ಒಟ್ಟು {tot}). ಅದು <b>ಮಾಯವಾಗುತ್ತಿದೆ</b>.","sw.roundsL":"ಹರಡುವಿಕೆಯ ಪ್ರತಿ ಸುತ್ತೂ ಹೊಸ ಪ್ರಕರಣಗಳನ್ನು {R} ಪಟ್ಟು ಮಾಡುತ್ತದೆ. {k} ಸುತ್ತುಗಳ ನಂತರ: ಸುಮಾರು <b>{ck}</b> ಹೊಸ ಪ್ರಕರಣಗಳು (ಒಟ್ಟು {tot}). ಅದು ಅದೇ ಮಟ್ಟದಲ್ಲಿ ಉಳಿಯುತ್ತದೆ.","sw.bcT":"R ಅನ್ನು 1 ಕ್ಕಿಂತ ಕೆಳಗೆ ತರಲು, ಹರಡುವಿಕೆಯ ಸುಮಾರು {bc} % ಗಿಂತ ಹೆಚ್ಚನ್ನು ತಡೆಯಿರಿ.","sw.bcNone":"R₀ 1 ಅಥವಾ ಅದಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಸಹಾಯವಿಲ್ಲದೆಯೂ ಅದು ಮಾಯವಾಗುತ್ತದೆ.","sw.doc":"ಅನಾರೋಗ್ಯ ಅನಿಸುತ್ತಿದೆಯೇ? ವೈದ್ಯರನ್ನು ಕಾಣಿ.","sw.tryUp":"ಪ್ರಯತ್ನಿಸಿ: \"ತಡೆದ ದಾರಿ\" ಸ್ಲೈಡರ್ ಅನ್ನು ಮೇಲೆ ಎಳೆದು, ಕೆಂಪು \"ಹೆಚ್ಚಳ\" ಗುರುತು ಹಸಿರಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryDown":"ಪ್ರಯತ್ನಿಸಿ: \"ತಡೆದ ದಾರಿ\" ಸ್ಲೈಡರ್ ಅನ್ನು ಕೆಳಗೆ ಎಳೆದು, ಹಸಿರು ಗುರುತು ಯಾವಾಗ ಕೆಂಪಾಗುತ್ತದೆ (\"ಹೆಚ್ಚಳ\") ಎಂದು ನೋಡಿ.",
  "name":"ರೋಗಕಾರಕಗಳು ಮತ್ತು ಮಾನವ ರೋಗಗಳು",
  "fsub":"Cₖ = k ಪೀಳಿಗೆಗಳ ಹರಡುವಿಕೆಯ ನಂತರ ಹೊಸ ಪ್ರಕರಣಗಳು, C₀ = ಆರಂಭದ ಪ್ರಕರಣಗಳು, R₀ = ರಕ್ಷಣೆ ಇಲ್ಲದಿದ್ದರೆ ಒಬ್ಬರು ಎಷ್ಟು ಜನರಿಗೆ ಹರಡುತ್ತಾರೆ, b = ಹರಡುವ ದಾರಿಯಲ್ಲಿ ತಡೆದ ಪಾಲು, R = ಉಳಿದದ್ದು",
  "idea":"ಸಾಂಕ್ರಾಮಿಕ ರೋಗಗಳು ರೋಗಕಾರಕಗಳಿಂದ ಬರುತ್ತವೆ: ವೈರಸ್‌ಗಳು, ಬ್ಯಾಕ್ಟೀರಿಯಾ, ಪ್ರೋಟೋಜೋವಾ, ಶಿಲೀಂಧ್ರಗಳು, ಹುಳುಗಳು. ಪ್ರತಿಯೊಂದೂ ತನ್ನ ದಾರಿಯಲ್ಲಿ ಹರಡುತ್ತದೆ: ಗಾಳಿ (ಹನಿಗಳು), ನೀರು ಮತ್ತು ಆಹಾರ, ಸೊಳ್ಳೆಯಂತಹ ವಾಹಕ ಕೀಟಗಳು, ಅಥವಾ ಸ್ಪರ್ಶ. ದಾರಿಯನ್ನು ತಡೆದರೆ (ಸೊಳ್ಳೆಪರದೆ, ಶುದ್ಧ ನೀರು, ಕೆಮ್ಮುವಾಗ ಬಾಯಿ ಮುಚ್ಚುವುದು, ಲಸಿಕೆ) R ಇಳಿಯುತ್ತದೆ; R 1 ಕ್ಕಿಂತ ಕಡಿಮೆಯಾದರೆ ರೋಗ ಕಣ್ಮರೆಯಾಗುತ್ತದೆ.",
  "p.R0":"ರಕ್ಷಣೆ ಇಲ್ಲದ ಹರಡುವಿಕೆ R₀","p.b":"ತಡೆದ ದಾರಿ b","p.C0":"ಆರಂಭದ ಪ್ರಕರಣಗಳು C₀","p.k":"ಹರಡುವಿಕೆಯ ಪೀಳಿಗೆಗಳು k",
  "ex.malaria":"🦟 ಮಲೇರಿಯಾ: ಸೊಳ್ಳೆ ಕಡಿತ","ex.typhoid":"🚰 ಟೈಫಾಯ್ಡ್: ಕೊಳಕು ನೀರು","ex.cold":"🤧 ತರಗತಿಯಲ್ಲಿ ನೆಗಡಿ","ex.vaccine":"💉 ಲಸಿಕೆಗಳು ರೋಗ ತಡೆಯುತ್ತವೆ",
  "v.R":"ಈಗಿನ ಹರಡುವಿಕೆ R","v.Ck":"ಪೀಳಿಗೆ k ಯಲ್ಲಿ ಹೊಸ ಪ್ರಕರಣಗಳು","v.tot":"ಇಲ್ಲಿಯವರೆಗೆ ಒಟ್ಟು","v.bc":"R < 1 ಕ್ಕೆ ಬೇಕಾದ ತಡೆ",
  "t1up":"ಪ್ರತಿ ಪ್ರಕರಣ {R0} ಜನರಿಗೆ ಹರಡುತ್ತಿತ್ತು, ಆದರೆ {b} % ಹರಡುವಿಕೆ ತಡೆಯಲಾಗಿದೆ, ಆದ್ದರಿಂದ R = {R}. R 1 ಕ್ಕಿಂತ ಹೆಚ್ಚು: {C0} ಪ್ರಕರಣಗಳಿಂದ ಶುರುವಾಗಿ ಪೀಳಿಗೆ {k} ಯಲ್ಲಿ ಸುಮಾರು {Ck} ಹೊಸ ಪ್ರಕರಣಗಳು. ರೋಗ ಹೆಚ್ಚುತ್ತಿದೆ.",
  "t1down":"ಪ್ರತಿ ಪ್ರಕರಣ {R0} ಜನರಿಗೆ ಹರಡುತ್ತಿತ್ತು, ಆದರೆ {b} % ಹರಡುವಿಕೆ ತಡೆಯಲಾಗಿದೆ, ಆದ್ದರಿಂದ R = {R}. R 1 ಕ್ಕಿಂತ ಕಡಿಮೆ: {C0} ಪ್ರಕರಣಗಳಿಂದ ಶುರುವಾಗಿ ಪೀಳಿಗೆ {k} ಯಲ್ಲಿ ಕೇವಲ ಸುಮಾರು {Ck} ಹೊಸ ಪ್ರಕರಣಗಳು. ರೋಗ ಕಣ್ಮರೆಯಾಗುತ್ತಿದೆ.",
  "t2":"ಏಕೆ ಗುಣಿಸುತ್ತದೆ: ಪ್ರತಿ ಹೊಸ ಪ್ರಕರಣ ರೋಗಕಾರಕದ ಹೊಸ ಮೂಲ. R ನಲ್ಲಿ ಸಣ್ಣ ಬದಲಾವಣೆ ಕೆಲವು ಪೀಳಿಗೆಗಳ ನಂತರ ದೊಡ್ಡ ವ್ಯತ್ಯಾಸ ತರುತ್ತದೆ, ಏಕೆಂದರೆ ಅದು ಮತ್ತೆ ಮತ್ತೆ ಗುಣಿಸಲ್ಪಡುತ್ತದೆ; ಆದ್ದರಿಂದ ದಾರಿಯನ್ನು ಬೇಗ ತಡೆಯುವುದು ಮುಖ್ಯ.",
  "t3.malaria":"ಮಲೇರಿಯಾ ಒಂದು ಪ್ರೋಟೋಜೋವಾದಿಂದ (ಪ್ಲಾಸ್ಮೋಡಿಯಂ) ಬರುತ್ತದೆ; ರಾತ್ರಿ ಕಚ್ಚುವ ಹೆಣ್ಣು ಅನಾಫಿಲಿಸ್ ಸೊಳ್ಳೆಗಳು ಅದನ್ನು ಹರಡುತ್ತವೆ. ಸೊಳ್ಳೆಪರದೆ, ಕಿಟಕಿ ಜಾಲರಿ, ಸೊಳ್ಳೆ ಬೆಳೆಯುವ ನಿಂತ ನೀರನ್ನು ತೆಗೆಯುವುದು ದಾರಿಯನ್ನು ತಡೆಯುತ್ತವೆ. ಸೊಳ್ಳೆ ಕಡಿತದ ನಂತರ ಜ್ವರ ಬಂದರೆ ವೈದ್ಯರಿಗೆ ತೋರಿಸಿ.",
  "t3.typhoid":"ಟೈಫಾಯ್ಡ್ ಬ್ಯಾಕ್ಟೀರಿಯಾದಿಂದ (ಸಾಲ್ಮೊನೆಲ್ಲಾ ಟೈಫಿ) ಬರುತ್ತದೆ; ಚರಂಡಿ ನೀರು ಸೇರಿದ ನೀರು ಮತ್ತು ಆಹಾರದ ಮೂಲಕ ಹರಡುತ್ತದೆ. ಸುರಕ್ಷಿತ ಕುಡಿಯುವ ನೀರು, ಕುದಿಸುವುದು ಅಥವಾ ಕ್ಲೋರಿನ್ ಸೇರಿಸುವುದು, ಶೌಚಾಲಯಗಳು, ಕೈ ತೊಳೆಯುವುದು ದಾರಿಯನ್ನು ತಡೆಯುತ್ತವೆ; ಲಸಿಕೆಯೂ ಇದೆ. ದೀರ್ಘ ಜ್ವರಕ್ಕೆ ವೈದ್ಯರನ್ನು ಭೇಟಿಯಾಗಿ.",
  "t3.cold":"ನೆಗಡಿ ವೈರಸ್‌ಗಳಿಂದ ಬರುತ್ತದೆ; ಅವು ಹನಿಗಳು ಮತ್ತು ಕೈಗಳ ಮೂಲಕ ಹರಡುತ್ತವೆ. ಕೆಮ್ಮು, ಸೀನುವಾಗ ಬಾಯಿ ಮುಚ್ಚುವುದು, ಕೈ ತೊಳೆಯುವುದು, ತರಗತಿಯಲ್ಲಿ ಗಾಳಿ ಬೆಳಕು ದಾರಿಯ ಒಂದು ಭಾಗ ತಡೆಯುತ್ತವೆ. ಪ್ರತಿಜೀವಕಗಳು ವೈರಸ್ ಮೇಲೆ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ; ವಿಶ್ರಾಂತಿ ಸಹಾಯ ಮಾಡುತ್ತದೆ, ಹೆಚ್ಚಾದರೆ ವೈದ್ಯರ ಸಲಹೆ ಪಡೆಯಿರಿ.",
  "t3.vaccine":"ಲಸಿಕೆ ರೋಗಕಾರಕ ಬರುವ ಮೊದಲೇ ರೋಗನಿರೋಧಕ ವ್ಯವಸ್ಥೆಗೆ ತರಬೇತಿ ನೀಡುತ್ತದೆ; ಆದ್ದರಿಂದ ಲಸಿಕೆ ಪಡೆದವರು ಅದನ್ನು ಇತರರಿಗೆ ಹರಡುವುದಿಲ್ಲ. ನಾಯಿಕೆಮ್ಮು ಬಹಳ ವೇಗವಾಗಿ ಹರಡುತ್ತದೆ (R₀ ಸುಮಾರು 15), ಆದ್ದರಿಂದ ಡಿಪಿಟಿ ಲಸಿಕೆ ಬಹುತೇಕ ಎಲ್ಲರಿಗೂ ತಲುಪಬೇಕು. ನಿಮ್ಮ ವೈದ್ಯರು ಅಥವಾ ಆರೋಗ್ಯ ಕೇಂದ್ರ ಹೇಳುವ ಲಸಿಕಾ ವೇಳಾಪಟ್ಟಿ ಪಾಲಿಸಿ.",
  "t4":"ಕೇಳಿ: ರೋಗ ನಿಲ್ಲಿಸಲು ಹರಡುವಿಕೆಯ ಎಷ್ಟು ಪಾಲು ತಡೆಯಬೇಕು? ಇಲ್ಲಿ {bc} %: b ಅನ್ನು ಅದಕ್ಕಿಂತ ಮುಂದೆ ಸರಿಸಿ ಕಂಬಗಳು ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: R₀ = {R0}, ಹರಡುವಿಕೆಯ {b} % ತಡೆಯಲಾಗಿದೆ, ಆರಂಭದಲ್ಲಿ {C0} ಪ್ರಕರಣಗಳು. R ಮತ್ತು ಪೀಳಿಗೆ {k} ಯ ಹೊಸ ಪ್ರಕರಣಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"R = {R}; ಸುಮಾರು {C} ಹೊಸ ಪ್ರಕರಣಗಳು",
  "q2":"ಒಂದು ರೋಗಕಾರಕ R₀ = {R0} ನೊಂದಿಗೆ ಹರಡುತ್ತದೆ. ಒಂದು ಹಳ್ಳಿ ದಾರಿಯ {b} % ತಡೆಯುತ್ತದೆ (ಸೊಳ್ಳೆಪರದೆ, ಶುದ್ಧ ನೀರು…). R ಕಂಡುಹಿಡಿಯಿರಿ. ರೋಗ ಹೆಚ್ಚುವುದೇ, ಕಣ್ಮರೆಯಾಗುವುದೇ?",
  "a2up":"R = {R} > 1: ಹೆಚ್ಚುತ್ತದೆ","a2down":"R = {R} ≤ 1: ಕಣ್ಮರೆಯಾಗುತ್ತದೆ",
  "q3":"ನೆಗಡಿ {C} ಪ್ರಕರಣಗಳಿಂದ ಶುರುವಾಗುತ್ತದೆ, ಪ್ರತಿ ಪ್ರಕರಣ {R} ಜನರಿಗೆ ಹರಡುತ್ತದೆ. ಪೀಳಿಗೆ {k} ಯಲ್ಲಿ ಎಷ್ಟು ಹೊಸ ಪ್ರಕರಣಗಳು?",
  "a3":"{V} ಹೊಸ ಪ್ರಕರಣಗಳು",
  "q4":"ಒಂದು ರೋಗಕ್ಕೆ R₀ = {R0}. R ಅನ್ನು 1 ಕ್ಕಿಂತ ಕೆಳಗೆ ತರಲು ಹರಡುವಿಕೆಯ ಎಷ್ಟು % ತಡೆಯಬೇಕು (ಉದಾಹರಣೆಗೆ ಲಸಿಕೆಯಿಂದ)?",
  "a4":"{b} % ಕ್ಕಿಂತ ಹೆಚ್ಚು",
  "c.sick":"ರೋಗಿ","c.well":"ಆರೋಗ್ಯವಂತ","c.r.vector":"ದಾರಿ: ಸೊಳ್ಳೆ (ವಾಹಕ)","c.r.water":"ದಾರಿ: ಕೊಳಕು ನೀರು","c.r.air":"ದಾರಿ: ಗಾಳಿಯಲ್ಲಿ ಹನಿಗಳು","c.r.vac":"ಲಸಿಕೆ: ಕಡಿಮೆ ಜನರಿಗೆ ಸೋಂಕು",
  "c.block":"ತಡೆದ ದಾರಿ: {b} %","c.gen":"ಪೀಳಿಗೆ {g}","c.genk":"ಪೀಳಿಗೆ {k}: {c} ಹೊಸ ಪ್ರಕರಣ","c.chart":"ಪ್ರತಿ ಪೀಳಿಗೆಯ ಹೊಸ ಪ್ರಕರಣಗಳು","c.xax":"ಹರಡುವಿಕೆಯ ಪೀಳಿಗೆ",
  "c.up":"R = {R} > 1: ಹೆಚ್ಚಳ","c.down":"R = {R} < 1: ಇಳಿಕೆ","c.doc":"ಅಸ್ವಸ್ಥರೇ? ವೈದ್ಯರನ್ನು ಭೇಟಿಯಾಗಿ",
  "ex.dengue":"🦟 ಮನೆಯಲ್ಲಿ ಡೆಂಗ್ಯೂ (ಈಡಿಸ್)","ex.worms":"🪱 ಹೊಲದಲ್ಲಿ ದುಂಡುಹುಳು",
  "ex.ringworm":"🧖 ಕ್ರೀಡಾ ವಸತಿನಿಲಯದಲ್ಲಿ ಹುಳುಕಡ್ಡಿ","ex.pneu":"🫁 ವೃದ್ಧಾಶ್ರಮದಲ್ಲಿ ನ್ಯುಮೋನಿಯಾ",
  "t3.dengue":"ಡೆಂಗ್ಯೂ ಮತ್ತು ಚಿಕೂನ್‌ಗುನ್ಯಾ ವೈರಸ್ ರೋಗಗಳು; ಇವನ್ನು ಈಡಿಸ್ ಸೊಳ್ಳೆಗಳು ಹರಡುತ್ತವೆ. ಅವು ಹಗಲಿನಲ್ಲಿ ಕಚ್ಚುತ್ತವೆ, ಮಡಕೆ, ಕೂಲರ್ ಮತ್ತು ಹಳೆಯ ಟೈರ್‌ಗಳಲ್ಲಿ ಸಂಗ್ರಹವಾದ ಶುದ್ಧ ನೀರಿನಲ್ಲಿ ಬೆಳೆಯುತ್ತವೆ. ಪ್ರತಿ ವಾರ ಪಾತ್ರೆಗಳನ್ನು ಖಾಲಿ ಮಾಡಿ ಮುಚ್ಚುವುದು ದಾರಿಯನ್ನು ತಡೆಯುತ್ತದೆ. ಮೈಕೈ ನೋವಿನೊಂದಿಗೆ ಜ್ವರ ಬಂದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.","t3.worms":"ಆಸ್ಕರಿಯಾಸಿಸ್ ದುಂಡುಹುಳು ಆಸ್ಕರಿಸ್‌ನಿಂದ ಬರುತ್ತದೆ: ಅದರ ಮೊಟ್ಟೆಗಳು ಸೋಂಕಿತರ ಮಲದೊಂದಿಗೆ ಹೊರಬಂದು ಮಣ್ಣು, ನೀರು ಮತ್ತು ತರಕಾರಿಗಳ ಮೂಲಕ ಹರಡುತ್ತವೆ. ಅಮೀಬಿಯಾಸಿಸ್ (ಎಂಟಮೀಬಾ ಹಿಸ್ಟೊಲಿಟಿಕಾ) ಕೂಡ ಹಾಗೆಯೇ ಹರಡುತ್ತದೆ; ನೊಣಗಳು ಕೋಶಾವರಣಗಳನ್ನು ಆಹಾರಕ್ಕೆ ಒಯ್ಯುತ್ತವೆ. ಶೌಚಾಲಯ, ಕೈ ಮತ್ತು ತರಕಾರಿ ತೊಳೆಯುವುದು, ಜಂತುಹುಳು ನಿವಾರಕ ಔಷಧ ದಾರಿಯನ್ನು ತಡೆಯುತ್ತವೆ. ಆನೆಕಾಲು ರೋಗ (ಫೈಲೇರಿಯಾ, ವುಚೆರೇರಿಯಾ) ಕ್ಯೂಲೆಕ್ಸ್ ಸೊಳ್ಳೆಗಳಿಂದ ಹರಡುತ್ತದೆ.",
  "t3.ringworm":"ಹುಳುಕಡ್ಡಿ ಒಂದು ಶಿಲೀಂಧ್ರ ಸೋಂಕು (ಮೈಕ್ರೋಸ್ಪೋರಮ್, ಟ್ರೈಕೋಫೈಟಾನ್, ಎಪಿಡರ್ಮೋಫೈಟಾನ್): ಚರ್ಮ, ಉಗುರು ಅಥವಾ ನೆತ್ತಿಯ ಮೇಲೆ ಒಣ, ಹುರುಪಿನ, ತುರಿಕೆಯ ಕಲೆಗಳು. ಶಿಲೀಂಧ್ರಗಳು ಬಿಸಿ ಮತ್ತು ತೇವದಲ್ಲಿ ಬೆಳೆದು ಹಂಚಿಕೊಂಡ ಟವೆಲ್, ಬಟ್ಟೆ, ಬಾಚಣಿಗೆಗಳ ಮೂಲಕ ಹರಡುತ್ತವೆ. ಚರ್ಮವನ್ನು ಒಣಗಿಡುವುದು ಮತ್ತು ಟವೆಲ್ ಹಂಚಿಕೊಳ್ಳದಿರುವುದು ದಾರಿಯನ್ನು ತಡೆಯುತ್ತದೆ; ವೈದ್ಯರು ಔಷಧ ಕೊಡಬಹುದು.","t3.pneu":"ನ್ಯುಮೋನಿಯಾ ಸ್ಟ್ರೆಪ್ಟೋಕಾಕಸ್ ನ್ಯುಮೋನಿಯೇ ಮತ್ತು ಹೀಮೋಫಿಲಸ್ ಇನ್‌ಫ್ಲುಯೆಂಜೇ ಮುಂತಾದ ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳಿಂದ ಬರುತ್ತದೆ; ಅವು ಶ್ವಾಸಕೋಶದ ವಾಯುಕೋಶಗಳಿಗೆ ಸೋಂಕು ತರುತ್ತವೆ, ಅವು ದ್ರವದಿಂದ ತುಂಬುತ್ತವೆ. ಇದು ಹನಿಗಳಿಂದ ಮತ್ತು ಲೋಟ, ಪಾತ್ರೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುವುದರಿಂದ ಹರಡುತ್ತದೆ. ಲಕ್ಷಣಗಳು: ಜ್ವರ, ಚಳಿ, ಕೆಮ್ಮು, ತಲೆನೋವು; ತೀವ್ರವಾದಾಗ ತುಟಿ ಮತ್ತು ಉಗುರುಗಳು ಬೂದಿಯಿಂದ ನೀಲಿ ಬಣ್ಣಕ್ಕೆ ತಿರುಗುತ್ತವೆ. ಕೂಡಲೇ ವೈದ್ಯರನ್ನು ಕಾಣಬೇಕು.",
  "c.r.dengue":"ದಾರಿ: ಈಡಿಸ್ ಸೊಳ್ಳೆ (ಹಗಲು)","c.r.worms":"ದಾರಿ: ಮಣ್ಣು, ನೀರು, ಆಹಾರ",
  "c.r.touch":"ದಾರಿ: ಹಂಚಿಕೊಂಡ ಟವೆಲ್, ಬಾಚಣಿಗೆ","c.r.pneu":"ದಾರಿ: ಹನಿಗಳು, ಹಂಚಿಕೊಂಡ ಲೋಟ",
  "t5":"ಪ್ಲಾಸ್ಮೋಡಿಯಂನ ಜೀವನ ಚಕ್ರ: ಸೋಂಕಿತ ಹೆಣ್ಣು ಅನಾಫಿಲೀಸ್ ಸ್ಪೋರೋಜೋಯಿಟ್‌ಗಳನ್ನು ಚುಚ್ಚುತ್ತದೆ; ಅವು ಮೊದಲು ಯಕೃತ್ತಿನ ಕೋಶಗಳಲ್ಲಿ, ನಂತರ ಕೆಂಪು ರಕ್ತಕಣಗಳಲ್ಲಿ ವೃದ್ಧಿಯಾಗುತ್ತವೆ. ಕೆಂಪು ಕಣಗಳು ಒಡೆದಾಗ ಹೀಮೋಜೋಯಿನ್ ಬಿಡುಗಡೆಯಾಗಿ ಪ್ರತಿ 3–4 ದಿನಗಳಿಗೊಮ್ಮೆ ಚಳಿಯೊಂದಿಗೆ ತೀವ್ರ ಜ್ವರ ಬರುತ್ತದೆ. ರೋಗಿಯನ್ನು ಕಚ್ಚಿದ ಸೊಳ್ಳೆ ಲಿಂಗಾಣು ಜನಕಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ; ಅವು ಅದರ ಕರುಳಿನಲ್ಲಿ ಸೇರುತ್ತವೆ, ಹೊಸ ಸ್ಪೋರೋಜೋಯಿಟ್‌ಗಳು ಅದರ ಜೊಲ್ಲು ಗ್ರಂಥಿಗಳಲ್ಲಿ ಸಂಗ್ರಹವಾಗುತ್ತವೆ.","t6":"ಏಡ್ಸ್ ಎಚ್‌ಐವಿಯಿಂದ ಬರುತ್ತದೆ, ಇದು ಒಂದು ರೆಟ್ರೋವೈರಸ್: ಪ್ರೋಟೀನ್ ಕವಚ ಮತ್ತು ಹೊದಿಕೆಯೊಳಗೆ ಆರ್‌ಎನ್‌ಎ. ಇದು ರಿವರ್ಸ್ ಟ್ರಾನ್ಸ್‌ಕ್ರಿಪ್ಟೇಸ್‌ನಿಂದ ತನ್ನ ಆರ್‌ಎನ್‌ಎಯಿಂದ ಡಿಎನ್ಎ ಮಾಡಿ ಸಹಾಯಕ ಟಿ-ಲಿಂಫೋಸೈಟ್‌ಗಳನ್ನು ನಾಶಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ರೋಗನಿರೋಧಕ ವ್ಯವಸ್ಥೆ ದುರ್ಬಲವಾಗುತ್ತದೆ. ಇದು ಸೋಂಕಿತ ವ್ಯಕ್ತಿಯೊಂದಿಗೆ ಲೈಂಗಿಕ ಸಂಪರ್ಕ, ಸೋಂಕಿತ ರಕ್ತ ವರ್ಗಾವಣೆ, ಹಂಚಿಕೊಂಡ ಸೂಜಿಗಳು ಮತ್ತು ಸೋಂಕಿತ ತಾಯಿಯಿಂದ ಮಗುವಿಗೆ ಹರಡುತ್ತದೆ; ಮುಟ್ಟುವುದರಿಂದ ಅಲ್ಲ. ಸಾಮಾನ್ಯ ಪರೀಕ್ಷೆ ಎಲೈಸಾ. ಇದಕ್ಕೆ ಪೂರ್ಣ ಗುಣ ಇಲ್ಲ, ಆದರೆ ಚಿಕಿತ್ಸೆ ಸಹಾಯಮಾಡುತ್ತದೆ; ಪರೀಕ್ಷೆಗಳನ್ನು ವೈದ್ಯರು ಮಾಡುತ್ತಾರೆ.",
  "t7":"ಕ್ಯಾನ್ಸರ್: ಸಾಮಾನ್ಯ ಕೋಶಗಳು ಒಂದನ್ನೊಂದು ಮುಟ್ಟಿದಾಗ ವಿಭಜನೆ ನಿಲ್ಲಿಸುತ್ತವೆ (ಸಂಪರ್ಕ ಪ್ರತಿಬಂಧ); ಕ್ಯಾನ್ಸರ್ ಕೋಶಗಳು ಇದನ್ನು ಕಳೆದುಕೊಂಡು ಗಡ್ಡೆಗಳನ್ನು ಮಾಡುತ್ತವೆ. ಸೌಮ್ಯ ಗಡ್ಡೆಗಳು ಅಲ್ಲೇ ಇರುತ್ತವೆ; ಮಾರಕ ಗಡ್ಡೆಗಳು ಇತರ ಅಂಗಾಂಶಗಳಿಗೆ ಹರಡುತ್ತವೆ (ಮೆಟಾಸ್ಟಾಸಿಸ್). ಎಕ್ಸ್-ಕಿರಣ, ನೇರಳಾತೀತ ಬೆಳಕು, ತಂಬಾಕಿನ ಹೊಗೆ ಮತ್ತು ಕೆಲವು ವೈರಸ್‌ಗಳು ಕ್ಯಾನ್ಸರ್‌ಕಾರಕಗಳು. ಪತ್ತೆ: ಬಯಾಪ್ಸಿ, ರಕ್ತ ಪರೀಕ್ಷೆ, ಎಕ್ಸ್-ಕಿರಣ, ಸಿಟಿ ಮತ್ತು ಎಂಆರ್‌ಐ ಸ್ಕ್ಯಾನ್. ಚಿಕಿತ್ಸೆ: ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ವಿಕಿರಣ ಚಿಕಿತ್ಸೆ, ಕೀಮೋಥೆರಪಿ ಮತ್ತು ಇಮ್ಯುನೋಥೆರಪಿ. ವೈದ್ಯರೊಂದಿಗೆ ನಿಯಮಿತ ತಪಾಸಣೆ ಸಹಾಯಮಾಡುತ್ತದೆ.","t8":"ಮಾದಕ ದ್ರವ್ಯಗಳು ಮತ್ತು ಮದ್ಯ: ಹೆರಾಯಿನ್‌ನಂತಹ ಓಪಿಯಾಯ್ಡ್‌ಗಳು ದೇಹದ ಕಾರ್ಯಗಳನ್ನು ನಿಧಾನಗೊಳಿಸುತ್ತವೆ; ಕ್ಯಾನಬಿನಾಯ್ಡ್‌ಗಳು (ಮರಿಜುವಾನಾ, ಹಶೀಶ್, ಚರಸ್, ಗಾಂಜಾ) ಹೃದಯ ಮತ್ತು ರಕ್ತ ಪರಿಚಲನೆಯ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರುತ್ತವೆ; ಕೊಕೇನ್ ಬಲವಾದ ಉತ್ತೇಜಕ; ತಂಬಾಕಿನ ನಿಕೋಟಿನ್ ರಕ್ತದೊತ್ತಡ ಮತ್ತು ಹೃದಯ ಬಡಿತ ಹೆಚ್ಚಿಸಿ ಕ್ಯಾನ್ಸರ್ ಉಂಟುಮಾಡುತ್ತದೆ. ಹದಿಹರೆಯದಲ್ಲಿ ಕುತೂಹಲ, ಸ್ನೇಹಿತರ ಒತ್ತಡ ಮತ್ತು ಮಾನಸಿಕ ಒತ್ತಡ ಅವಲಂಬನೆ ಮತ್ತು ವ್ಯಸನಕ್ಕೆ ಕಾರಣವಾಗಬಹುದು. ತಡೆಗಟ್ಟುವಿಕೆ: ಪೋಷಕರು, ಶಿಕ್ಷಕರು, ಸ್ನೇಹಿತರೊಂದಿಗೆ ಮಾತನಾಡಿ, ಅನಗತ್ಯ ಒತ್ತಡ ತಪ್ಪಿಸಿ, ವೈದ್ಯರು ಅಥವಾ ಆಪ್ತಸಮಾಲೋಚಕರ ಸಹಾಯ ಪಡೆಯಿರಿ.",
  "q5.0":"ಪ್ಲಾಸ್ಮೋಡಿಯಂ ಜೀವನ ಚಕ್ರ: ಸೋಂಕಿತ ಹೆಣ್ಣು ಅನಾಫಿಲೀಸ್ ಸೊಳ್ಳೆ ಕಚ್ಚಿದಾಗ ಮನುಷ್ಯನೊಳಗೆ ಯಾವ ಹಂತವನ್ನು ಚುಚ್ಚುತ್ತದೆ?","q5.1":"ಪ್ಲಾಸ್ಮೋಡಿಯಂ ಜೀವನ ಚಕ್ರ: ಮಾನವ ದೇಹದಲ್ಲಿ ಸ್ಪೋರೋಜೋಯಿಟ್‌ಗಳು ಮೊದಲು ಎಲ್ಲಿ ವೃದ್ಧಿಯಾಗುತ್ತವೆ?",
  "q5.2":"ಮಲೇರಿಯಾ ರೋಗಿಗೆ ಪ್ರತಿ 3–4 ದಿನಗಳಿಗೊಮ್ಮೆ ಚಳಿಯೊಂದಿಗೆ ತೀವ್ರ ಜ್ವರ ಏಕೆ ಬರುತ್ತದೆ?","q5.3":"ಪ್ಲಾಸ್ಮೋಡಿಯಂ ಜೀವನ ಚಕ್ರ: ಲಿಂಗಾಣುಗಳು ಎಲ್ಲಿ ಸೇರುತ್ತವೆ (ಫಲೀಕರಣ) ಮತ್ತು ಬೆಳೆಯುತ್ತವೆ?",
  "s5a":"ಜೀವನ ಚಕ್ರವನ್ನು ಅನುಸರಿಸಿ: ಸೊಳ್ಳೆ → ಮಾನವ ಯಕೃತ್ತು → ಕೆಂಪು ರಕ್ತಕಣಗಳು → ಸೊಳ್ಳೆ.","s5.0":"ಸೋಂಕು ಹಂತ ಸೊಳ್ಳೆಯ ಜೊಲ್ಲು ಗ್ರಂಥಿಗಳಲ್ಲಿ ಕಾದಿದ್ದು ಜೊಲ್ಲಿನೊಂದಿಗೆ ಒಳಗೆ ಪ್ರವೇಶಿಸುತ್ತದೆ.",
  "s5.1":"ಅವು ರಕ್ತದ ಮೂಲಕ ಯಕೃತ್ತಿಗೆ ಹೋಗಿ, ಕೆಂಪು ರಕ್ತಕಣಗಳ ಮೇಲೆ ದಾಳಿ ಮಾಡುವ ಮೊದಲು ಯಕೃತ್ತಿನ ಕೋಶಗಳಲ್ಲಿ ವೃದ್ಧಿಯಾಗುತ್ತವೆ.","s5.2":"ಪರಾವಲಂಬಿಗಳು ಕೆಂಪು ರಕ್ತಕಣಗಳೊಳಗೆ ವೃದ್ಧಿಯಾಗುತ್ತವೆ; ಕೋಶಗಳು ಒಡೆದಾಗ ಹೀಮೋಜೋಯಿನ್ ಎಂಬ ವಿಷ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ.",
  "s5.3":"ರಕ್ತದೊಂದಿಗೆ ತೆಗೆದುಕೊಂಡ ಲಿಂಗಾಣು ಜನಕಗಳು ಸೊಳ್ಳೆಯ ಕರುಳಿನಲ್ಲಿ ಸೇರುತ್ತವೆ; ಹೊಸ ಸ್ಪೋರೋಜೋಯಿಟ್‌ಗಳು ಅದರ ಜೊಲ್ಲು ಗ್ರಂಥಿಗಳಿಗೆ ಹೋಗುತ್ತವೆ.","a5.0":"ಸ್ಪೋರೋಜೋಯಿಟ್‌ಗಳು",
  "a5.1":"ಯಕೃತ್ತಿನ ಕೋಶಗಳಲ್ಲಿ","a5.2":"ಕೆಂಪು ರಕ್ತಕಣಗಳು ಒಡೆದಾಗ ಬಿಡುಗಡೆಯಾದ ಹೀಮೋಜೋಯಿನ್",
  "a5.3":"ಹೆಣ್ಣು ಅನಾಫಿಲೀಸ್ ಸೊಳ್ಳೆಯ ಕರುಳಿನಲ್ಲಿ (ಜಠರದಲ್ಲಿ)","q6":"ಎಚ್‌ಐವಿ ಸಹಾಯಕ ಟಿ-ಲಿಂಫೋಸೈಟ್‌ಗಳನ್ನು ನಾಶಮಾಡುತ್ತದೆ. ಒಬ್ಬ ರೋಗಿಯಲ್ಲಿ ಅವುಗಳ ಸಂಖ್ಯೆ ಪ್ರತಿ ಮೈಕ್ರೋಲೀಟರ್ ರಕ್ತದಲ್ಲಿ {a} ಯಿಂದ {b} ಕೋಶಗಳಿಗೆ ಇಳಿಯಿತು. ಎಷ್ಟು ಶೇಕಡಾ ಇಳಿಯಿತು?",
  "s6c":"ಸಹಾಯಕ ಟಿ-ಕೋಶಗಳು ಕಡಿಮೆಯಾದರೆ ರೋಗನಿರೋಧಕ ವ್ಯವಸ್ಥೆ ದುರ್ಬಲವಾಗಿ ಇತರ ಸೋಂಕುಗಳು ಹಿಡಿಯುತ್ತವೆ. ಪರೀಕ್ಷೆ (ಎಲೈಸಾ) ಮತ್ತು ಚಿಕಿತ್ಸೆಯನ್ನು ವೈದ್ಯರು ಮಾಡುತ್ತಾರೆ.","a6":"{f} % ಇಳಿಕೆ",
  "q7":"ಕ್ಯಾನ್ಸರ್ ಕೋಶ ನಿಯಂತ್ರಣವಿಲ್ಲದೆ ವಿಭಜನೆಯಾಗುತ್ತದೆ (ಸಂಪರ್ಕ ಪ್ರತಿಬಂಧ ಇಲ್ಲ). ಒಂದು ಕೋಶದಿಂದ ಆರಂಭಿಸಿ ಕನಿಷ್ಠ {T} ಕೋಶಗಳಿಗೆ ಎಷ್ಟು ಬಾರಿ ದ್ವಿಗುಣವಾಗಬೇಕು?","s7c":"ಅದಕ್ಕೇ ನಿಯಮಿತ ತಪಾಸಣೆ ಸಹಾಯಮಾಡುತ್ತದೆ: ಬೇಗ ಪತ್ತೆಯಾದ ಗಡ್ಡೆ ತುಂಬಾ ಚಿಕ್ಕದು.",
  "a7":"{n} ಬಾರಿ ದ್ವಿಗುಣ","q8":"ಸಾಮಾನ್ಯ ಅರಿವು: {d} ಯಾವ ಗುಂಪಿಗೆ ಸೇರಿದೆ?",
  "s8a":"ಪಠ್ಯಪುಸ್ತಕದ ಗುಂಪುಗಳನ್ನು ನೆನಪಿಸಿಕೊಳ್ಳಿ: ಓಪಿಯಾಯ್ಡ್‌ಗಳು, ಕ್ಯಾನಬಿನಾಯ್ಡ್‌ಗಳು, ಕೋಕಾ ಆಲ್ಕಲಾಯ್ಡ್‌ಗಳು ಮತ್ತು ತಂಬಾಕು (ನಿಕೋಟಿನ್).","dr.0":"ಹೆರಾಯಿನ್ (ಸ್ಮ್ಯಾಕ್)",
  "dr.1":"ಮಾರ್ಫಿನ್","dr.2":"ಮರಿಜುವಾನಾ (ಗಾಂಜಾ)",
  "dr.3":"ಹಶೀಶ್ (ಚರಸ್)","dr.4":"ಕೊಕೇನ್ (ಕ್ರ್ಯಾಕ್)",
  "dr.5":"ತಂಬಾಕು (ಸಿಗರೇಟ್, ಗುಟ್ಕಾ)","dg.0":"ಓಪಿಯಾಯ್ಡ್‌ಗಳು ಮಿದುಳು ಮತ್ತು ಕರುಳಿನ ಓಪಿಯಾಯ್ಡ್ ಗ್ರಾಹಕಗಳಿಗೆ ಅಂಟಿಕೊಳ್ಳುತ್ತವೆ; ಹೆರಾಯಿನ್ ದೇಹದ ಕಾರ್ಯಗಳನ್ನು ನಿಧಾನಗೊಳಿಸುವ ಖಿನ್ನಕಾರಿ.",
  "dg.1":"ಕ್ಯಾನಬಿನಾಯ್ಡ್‌ಗಳು ಮಿದುಳಿನ ಕ್ಯಾನಬಿನಾಯ್ಡ್ ಗ್ರಾಹಕಗಳ ಮೇಲೆ ಕೆಲಸಮಾಡಿ ಹೃದಯ ಮತ್ತು ರಕ್ತ ಪರಿಚಲನೆಯ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರುತ್ತವೆ.","dg.2":"ಕೋಕಾ ಸಸ್ಯದಿಂದ ಬರುವ ಕೊಕೇನ್ ಡೋಪಮೈನ್ ಸಾಗಣೆಗೆ ಅಡ್ಡಿಯಾಗುತ್ತದೆ; ಇದು ಬಲವಾದ ಉತ್ತೇಜಕ.",
  "dg.3":"ತಂಬಾಕಿನಲ್ಲಿ ನಿಕೋಟಿನ್ ಇದೆ, ಇದು ರಕ್ತದೊತ್ತಡ ಮತ್ತು ಹೃದಯ ಬಡಿತ ಹೆಚ್ಚಿಸುತ್ತದೆ; ಧೂಮಪಾನ ಮತ್ತು ತಂಬಾಕು ಜಗಿಯುವುದು ಶ್ವಾಸಕೋಶ, ಬಾಯಿ ಮತ್ತು ಗಂಟಲಿನ ಕ್ಯಾನ್ಸರ್ ಉಂಟುಮಾಡುತ್ತದೆ.","dn.0":"ಓಪಿಯಾಯ್ಡ್",
  "dn.1":"ಕ್ಯಾನಬಿನಾಯ್ಡ್","dn.2":"ಕೋಕಾ ಆಲ್ಕಲಾಯ್ಡ್",
  "dn.3":"ತಂಬಾಕು (ನಿಕೋಟಿನ್)"
 }
},
kw:{
  en:{law:["pathogen","infectious disease","communicable disease","route of spread","transmission","protozoa","vector-borne","waterborne","water-borne","ascariasis","amoebiasis","elephantiasis","plasmodium life cycle"," hiv ","hiv/aids","elisa","cancer","tumour","tumor","carcinogen","drug abuse","addiction","alcohol abuse"],
    ex:{malaria:["malaria","mosquito","bed net","plasmodium","anopheles"],typhoid:["typhoid","contaminated water","dirty water","salmonella"],cold:["common cold","droplet","sneez","classroom","cough"],vaccine:["whooping cough","dpt","diphtheria","tetanus","vaccines preventing","vaccines prevent"],dengue:["dengue","chikungunya","aedes"],worms:["roundworm","ascari","amoeb","elephantiasis","filaria"],ringworm:["ringworm","fungal infection","shared towel"],pneu:["pneumonia","streptococcus","old-age home"]},
    param:{C0:["cases"],k:["generations"]},
    dz:["pathogen","infectious disease","communicable","route of spread","transmission","malaria","typhoid","whooping cough","dpt vaccine","vector-borne","waterborne","patógeno","transmisión","paludismo","fiebre tifoidea","tos ferina","dengue","chikungunya","aedes","roundworm","ascari","amoeb","elephantiasis","filaria","ringworm","fungal infection","pneumonia","tiña","lombriz intestinal","neumonía","infección por hongos"," hiv ","hiv/aids","elisa","plasmodium"],
    casew:["cases","case","infected","patients","casos","enfermos","मरीज़","मरीज","मामले","రోగులు","కేసులు","நோயாளி","ರೋಗಿ","ಪ್ರಕರಣ"],
    genw:["generation","generaci","पीढ़ी","తరాలు","తరం","தலைமுறை","ಪೀಳಿಗೆ"]},
  es:{law:["patógeno","enfermedad infecciosa","vía de contagio","transmisión","protozoo","ascariasis","amebiasis","elefantiasis","ciclo de vida del plasmodium","vih","sida","cáncer","tumor","drogadicción","adicción","abuso de alcohol"],
    ex:{malaria:["malaria","paludismo","mosquito","mosquitera"],typhoid:["fiebre tifoidea","tifoidea","agua contaminada","agua sucia"],cold:["resfriado","gotitas","estornud","aula"],vaccine:["tos ferina","vacuna dtp","difteria","las vacunas previenen"],dengue:["dengue","chikungunya","aedes"],worms:["lombriz intestinal","ascaris","ameba","elefantiasis"],ringworm:["tiña","hongos"],pneu:["neumonía","residencia de ancianos"]},
    param:{C0:["casos"],k:["generaciones"]}},
  hi:{law:["रोगजनक","संक्रामक रोग","संचरण","प्रोटोज़ोआ","रोगवाहक","एस्केरिएसिस","अमीबता","फ़ीलपाँव","एचआईवी","एड्स","एलाइज़ा","कैंसर","अर्बुद","नशीली दवाओं","व्यसन","मद्यपान"],
    ex:{malaria:["मलेरिया","मच्छर","मच्छरदानी"],typhoid:["टाइफ़ाइड","टाइफाइड","दूषित पानी","गंदा पानी"],cold:["जुकाम","सर्दी-जुकाम","छींक","बूँदें"],vaccine:["काली खाँसी","डीपीटी","टीके रोग"],dengue:["डेंगू","चिकनगुनिया","एडीज़"],worms:["गोलकृमि","एस्केरिस","अमीबा","फ़ाइलेरिया"],ringworm:["दाद","कवक संक्रमण"],pneu:["न्यूमोनिया","निमोनिया","वृद्धाश्रम"]},
    param:{C0:["मामले"],k:["पीढ़ी"]},
    dz:["रोगजनक","संक्रामक रोग","संचरण","मलेरिया","टाइफ़ाइड","टाइफाइड","काली खाँसी","डेंगू","गोलकृमि","एस्केरिएसिस","दाद","कवक संक्रमण","न्यूमोनिया","निमोनिया","एचआईवी","एड्स"]},
  te:{law:["వ్యాధికారక","అంటు వ్యాధి","ప్రోటోజోవా","వాహక కీటక","అస్కారియాసిస్","అమీబియాసిస్","బోదకాలు","హెచ్‌ఐవీ","ఎయిడ్స్","ఎలీసా","క్యాన్సర్","కంతి","మాదకద్రవ్య","వ్యసన","మద్యపాన"],
    ex:{malaria:["మలేరియా","దోమ","దోమతెర"],typhoid:["టైఫాయిడ్","మురికి నీరు","కలుషిత నీరు"],cold:["జలుబు","తుమ్ము","తుంపర","తరగతి గది"],vaccine:["కోరింత దగ్గు","డీపీటీ"],dengue:["డెంగ్యూ","చికున్‌గున్యా","ఏడిస్"],worms:["ఏలికపాము","అస్కారిస్","అమీబా","ఫైలేరియా"],ringworm:["తామర","శిలీంధ్ర సంక్రమణ"],pneu:["న్యుమోనియా","వృద్ధాశ్రమ"]},
    param:{C0:["కేసులు"],k:["తరాలు"]},
    dz:["వ్యాధికారక","అంటు వ్యాధి","మలేరియా","టైఫాయిడ్","కోరింత దగ్గు","డెంగ్యూ","ఏలికపాము","అస్కారియాసిస్","తామర","శిలీంధ్ర సంక్రమణ","న్యుమోనియా","హెచ్‌ఐవీ","ఎయిడ్స్"]},
  ta:{law:["நோய்க்கிருமி","தொற்று நோய்","பரவுதல்","புரோட்டோசோவா","அஸ்காரியாசிஸ்","அமீபியாசிஸ்","யானைக்கால்","எச்ஐவி","எய்ட்ஸ்","எலைசா","புற்றுநோய்","கழலை","போதைப்பொருள்","அடிமையாத","மதுப்பழக்க"],
    ex:{malaria:["மலேரியா","கொசு","கொசுவலை"],typhoid:["டைஃபாய்டு","குடற்காய்ச்சல்","அசுத்த நீர்"],cold:["சளி","ஜலதோஷ","தும்மல்","வகுப்பறை"],vaccine:["கக்குவான் இருமல்","டிபிடி"],dengue:["டெங்கு","சிக்குன்குனியா","ஏடிஸ்"],worms:["உருளைப்புழு","அஸ்காரிஸ்","அமீபா","ஃபைலேரியா"],ringworm:["படர்தாமரை","பூஞ்சைத் தொற்று"],pneu:["நிமோனியா","முதியோர் இல்ல"]},
    param:{C0:["நோயாளி"],k:["தலைமுறை"]},
    dz:["நோய்க்கிருமி","மலேரியா","டைஃபாய்டு","கக்குவான் இருமல்","பரவுதல்","டெங்கு","உருளைப்புழு","அஸ்காரியாசிஸ்","படர்தாமரை","பூஞ்சைத் தொற்று","நிமோனியா","எச்ஐவி","எய்ட்ஸ்"]},
  kn:{law:["ರೋಗಕಾರಕ","ಸಾಂಕ್ರಾಮಿಕ ರೋಗ","ಹರಡುವಿಕೆ","ಪ್ರೋಟೋಜೋವಾ","ಆಸ್ಕರಿಯಾಸಿಸ್","ಅಮೀಬಿಯಾಸಿಸ್","ಆನೆಕಾಲು","ಎಚ್‌ಐವಿ","ಏಡ್ಸ್","ಎಲೈಸಾ","ಕ್ಯಾನ್ಸರ್","ಗಡ್ಡೆ","ಮಾದಕ ದ್ರವ್ಯ","ವ್ಯಸನ","ಮದ್ಯಪಾನ"],
    ex:{malaria:["ಮಲೇರಿಯಾ","ಸೊಳ್ಳೆ","ಸೊಳ್ಳೆಪರದೆ"],typhoid:["ಟೈಫಾಯ್ಡ್","ಕೊಳಕು ನೀರು","ಕಲುಷಿತ ನೀರು"],cold:["ನೆಗಡಿ","ಸೀನು","ತರಗತಿ"],vaccine:["ನಾಯಿಕೆಮ್ಮು","ಡಿಪಿಟಿ"],dengue:["ಡೆಂಗ್ಯೂ","ಚಿಕೂನ್‌ಗುನ್ಯಾ","ಈಡಿಸ್"],worms:["ದುಂಡುಹುಳು","ಆಸ್ಕರಿಸ್","ಅಮೀಬಾ","ಫೈಲೇರಿಯಾ"],ringworm:["ಹುಳುಕಡ್ಡಿ","ಶಿಲೀಂಧ್ರ ಸೋಂಕು"],pneu:["ನ್ಯುಮೋನಿಯಾ","ವೃದ್ಧಾಶ್ರಮ"]},
    param:{C0:["ಪ್ರಕರಣ"],k:["ಪೀಳಿಗೆ"]},
    dz:["ರೋಗಕಾರಕ","ಮಲೇರಿಯಾ","ಟೈಫಾಯ್ಡ್","ನಾಯಿಕೆಮ್ಮು","ಹರಡುವಿಕೆ","ಡೆಂಗ್ಯೂ","ದುಂಡುಹುಳು","ಆಸ್ಕರಿಯಾಸಿಸ್","ಹುಳುಕಡ್ಡಿ","ಶಿಲೀಂಧ್ರ ಸೋಂಕು","ನ್ಯುಮೋನಿಯಾ","ಎಚ್‌ಐವಿ","ಏಡ್ಸ್"]}
}
});
})(window.TB);
