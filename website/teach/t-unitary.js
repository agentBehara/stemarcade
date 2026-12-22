// Unitary Method — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='unitary', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const MODES=['y ∝ x','y ∝ 1/x'];   // direct (more → more), inverse (more workers → fewer days)
const inv=k=>k===MODES[1];         // any other value counts as direct
const U=s=>s?' '+s:'';
// a simple fraction as text (1/4, 3/2) when x is one, otherwise the decimal
const fr=x=>{ if(Math.abs(x-Math.round(x))<1e-9) return fmt(x); for(const d of [2,3,4,5,6,8,10,12]){ const n=Math.round(x*d); if(Math.abs(x*d-n)<1e-9) return n+'/'+d; } return fmt(x); };
TB.topic({
id:ID, subj:'math', ord:51, short:"1 → v ÷ a → × b",
hint:[],
// "unitary method / cost of one / unit price" (any language) beats Ratio & Proportion, which also lists the unitary method
route:[{kw:'uw',s:14}],
formula:'1 → v ÷ a ;  b → (v ÷ a) × b',
params:{ a:{l:'p.a',u:'',min:0.25,max:200,step:0.25}, v:{l:'p.v',u:'',min:0.25,max:100000,step:0.25}, b:{l:'p.b',u:'',min:0.25,max:200,step:0.25}, k:{l:'p.k',choice:MODES} },
examples:[
  {id:'pencils',set:{a:5,v:40,b:8,k:MODES[0]},ic:'✏️',col:'#f9a825'},
  {id:'workers',set:{a:6,v:10,b:15,k:MODES[1]},ic:'👷',col:'#c62828'},
  {id:'petrol',set:{a:4,v:72,b:10,k:MODES[0]},ic:'⛽',col:'#1e88e5'},
  {id:'recipe',set:{a:4,v:200,b:6,k:MODES[0]},ic:'🍽️',col:'#43a047'},
  {id:'walk',set:{a:0.25,v:0.5,b:1,k:MODES[0]},ic:'🚶',col:'#8e24aa'},
  {id:'town',set:{a:8,v:24000,b:3,k:MODES[0]},ic:'🏘️',col:'#00897b'}
],
calc(p){ const a=Math.max(p.a,1e-9), I=inv(p.k), u=I?p.v*a:p.v/a, y=I?u/Math.max(p.b,1e-9):u*p.b, c=Math.round(p.b*2);
  return {I,u,y,c,yc:I?u/c:u*c}; },
vals(p,r,ex){ const ua=exT(this,ex,'ua'), uv=exT(this,ex,'uv');
  return [[tx('v.known'),fr(p.a)+U(ua)+' → '+fr(p.v)+U(uv)],[tx('v.one'),'1 → '+fmt(r.u)+U(uv)],[tx('v.ans'),fr(p.b)+U(ua)+' → '+fmt(r.y)+U(uv)],[tx('v.mode'),tx(r.I?'m.i':'m.d')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], f=fmt, id=ex.id, ua=exT(this,ex,'ua'), uv=exT(this,ex,'uv'), V=U(uv), N=v=>+String(f(v)).replace(/,/g,''), eq=(x,res)=>Math.abs(x-N(res))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const one=S('one.'+id);
  const own=(id==='workers')===r.I, A=fr(p.a), B=fr(p.b);
  const st=S('st.'+id+(id==='walk'?(p.b===1?'1':'N'):''),{A,B,v:id==='walk'?fr(p.v):f(p.v)});
  out.push(own?st:S(r.I?'genI':'genD',{A,ua:U(ua),v:f(p.v),V,B}));
  out.push(S(r.I?'ideaI':'ideaD'));
  out.push(r.I?S('oneI',{one,v:f(p.v),a:f(p.a),e:eq(N(p.v)*N(p.a),r.u),u:f(r.u),V})
    :S(id==='walk'?'oneDwalk':'oneD',{one,v:f(p.v),a:f(p.a),x:id==='walk'&&fr(p.a).includes('/')?S('walkX',{p:fr(p.v),q:fr(1/p.a)}):'',e:eq(N(p.v)/N(p.a),r.u),u:f(r.u),V}));
  const unit=p.b===1?one:ua;
  out.push(r.I?S('bI',{B,unit,u:f(r.u),b:f(p.b),e:eq(N(r.u)/N(p.b),r.y),y:f(r.y),V}):S('bD',{B,unit,u:f(r.u),b:f(p.b),e:eq(N(r.u)*N(p.b),r.y),y:f(r.y),V}));
  out.push(own?S('note.'+id):r.I?S('checkI',{a:f(p.a),v:f(p.v),b:f(p.b),y:f(r.y),u:f(r.u)}):S('checkD',{y:f(r.y),b:f(p.b),u:f(r.u)}));
  if(id==='workers'&&own&&Math.abs(p.a-Math.round(p.a))+Math.abs(p.b-Math.round(p.b))>1e-9) out.push(S('part'));
  out.push(S(r.I?'tryI':'tryD'));
  return out; },
talk(p,r,ex){ const o={a:fmt(p.a),v:fmt(p.v),b:fmt(p.b),u:fmt(r.u),y:fmt(r.y),c:fmt(r.c),yc:fmt(r.yc),ua:exT(this,ex,'ua'),uv:exT(this,ex,'uv')};
  const t5=r.I?[]:[tx('t5',{fv:fr(p.v),fa:fr(p.a),ra:fr(1/Math.max(p.a,1e-9)),u:fmt(r.u),ua:o.ua,uv:o.uv})];
  return [tx(r.I?'t1.i':'t1.d',o),tx(r.I?'t2.i':'t2.d',o),tx('t3',o),tx('t4.'+ex.id)].concat(t5); },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky);
  const ua=exT(this,ex,'ua'), uv=exT(this,ex,'uv'), fin=t>=999, ph=fin?1:(t%7)/7;
  const g2=fin?1:clamp((ph-0.2)/0.25,0,1), g3=fin?1:clamp((ph-0.5)/0.25,0,1);
  readout(c,[exName(this,ex),tx(r.I?'m.i':'m.d')+':  '+`${fr(p.a)} → ${fr(p.v)}  |  1 → ${fmt(r.u)}  |  ${fr(p.b)} → ${fmt(r.y)}`],20,12);
  const rows=[[p.a,p.v,tx('c.known'),1],[1,r.u,tx('c.one'),g2],[p.b,r.y,tx('c.ask'),g3]], mx=Math.max(p.v,r.u,r.y,1e-9);
  rows.forEach(([n,val,lab,g],i)=>{ const y0=112+i*118;
    c.save(); c.globalAlpha=0.35+0.65*g;
    // icons: how many items / workers / litres / people
    const k=Math.min(Math.max(Math.round(n),1),10); c.font='26px '+CF; c.textAlign='left'; c.textBaseline='middle';
    for(let j=0;j<k;j++) c.fillText(ex.ic,30+j*30,y0+42);
    if(Math.round(n)>10){ c.font='800 16px '+CF; c.fillStyle=THEME.ink; c.fillText('+'+fmt(Math.round(n)-10),332,y0+42); }
    // value bar
    const L=Math.max(4,430*clamp(val/mx,0,1)*(0.15+0.85*g));
    c.fillStyle=ex.col; rr(c,440,y0+26,L,32,8); c.fill(); c.restore();
    label(c,lab+':  '+fr(n)+(i===1?'':U(ua)),36,y0+6,THEME.ink,16,'left');
    label(c,fmt(val)+U(uv),Math.min(440+L+60,900),y0+42,THEME.ink,17);
  });
  // operation arrows between the rows (on the value side)
  const ops=r.I?['× '+fmt(p.a),'÷ '+fmt(p.b)]:['÷ '+fmt(p.a),'× '+fmt(p.b)];
  ops.forEach((o,i)=>{ const y1=112+i*118+62, y2=y1+60, on=fin||(i===0?ph>0.15&&ph<0.5:ph>0.45&&ph<0.8);
    arrow(c,410,y1,410,y2,on?THEME.gold:THEME.muted,null,on?5:3); label(c,o,404,(y1+y2)/2,on?THEME.gold:THEME.muted,17,'right'); });
  // the example strip at the bottom
  const yb=482, mv=fin?1:(t%5)/5;
  c.save();
  if(ex.id==='pencils'){ for(let i=0;i<8;i++){ const x=40+i*60+(i<Math.round(mv*8)?0:6); c.fillStyle=i%2?'#f9a825':'#fbc02d'; c.fillRect(x,yb,40,14); c.fillStyle='#ffe0b2'; c.beginPath(); c.moveTo(x+40,yb); c.lineTo(x+52,yb+7); c.lineTo(x+40,yb+14); c.fill(); c.fillStyle='#e57373'; c.fillRect(x-6,yb,6,14); }
    label(c,'🏷️ 1 → '+fmt(r.u),640,yb+8,THEME.gold,17); }
  else if(ex.id==='workers'){ const rowsB=Math.round(mv*5); for(let j=0;j<5;j++) for(let i=0;i<10;i++){ if(j>=rowsB&&!fin) continue; c.fillStyle=(i+j)%2?'#b71c1c':'#d84315'; c.fillRect(40+i*34+(j%2)*17,yb+28-j*11,32,9); }
    person(c,440+20*Math.sin(t*2),yb+40,0.45,'#ffb300'); label(c,'📅 '+fmt(r.y)+U(uv),640,yb+8,THEME.gold,17); }
  else if(ex.id==='petrol'){ c.fillStyle='#616161'; c.fillRect(20,yb+4,600,30); c.strokeStyle='#fff'; c.setLineDash([16,12]); c.lineWidth=2; c.beginPath(); c.moveTo(20,yb+19); c.lineTo(620,yb+19); c.stroke(); c.setLineDash([]);
    const cx=30+mv*540; c.font='30px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText('🚗',cx,yb+16); label(c,fmt(r.u)+' km / 1 L',780,yb+8,THEME.gold,17); }
  else if(ex.id==='walk'){ c.fillStyle='#a1887f'; c.fillRect(20,yb+22,600,10); const k=Math.max(1,Math.round(clamp(p.b,0,8)*4)), w=580/Math.max(k,1);
    for(let i=0;i<=k;i++){ c.fillStyle=THEME.muted; c.fillRect(30+i*w-1,yb+16,2,22); } c.font='26px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🚶',30+mv*580,yb+4);
    label(c,'¼ h',30+w/2,yb+52,THEME.muted,12); label(c,fmt(r.u)+U(uv)+' / 1'+U(ua),780,yb+8,THEME.gold,17); }
  else if(ex.id==='town'){ const n=Math.max(1,Math.min(Math.round(p.a),18)), sq=30; for(let i=0;i<n;i++){ const x=30+i*(sq+3); c.fillStyle='rgba(0,137,123,0.25)'; c.fillRect(x,yb-6,sq,sq); c.strokeStyle='#00897b'; c.lineWidth=1.5; c.strokeRect(x,yb-6,sq,sq);
      const dots=Math.min(9,Math.max(1,Math.round(Math.log10(Math.max(r.u,1))*2))); c.fillStyle=i<=Math.round(mv*n)||fin?THEME.ink:THEME.muted; for(let j=0;j<dots;j++){ c.beginPath(); c.arc(x+6+(j%3)*9,yb+3+Math.floor(j/3)*9,2.2,0,7); c.fill(); } }
    label(c,'1 km² → '+fmt(r.u)+U(uv),780,yb+8,THEME.gold,17); }
  else { for(let i=0;i<6;i++){ const on=fin||i<=Math.round(mv*6); c.globalAlpha=on?1:0.3; c.fillStyle='#fafafa'; c.beginPath(); c.ellipse(60+i*80,yb+18,30,13,0,0,7); c.fill(); c.fillStyle='#ffcc80'; c.beginPath(); c.ellipse(60+i*80,yb+15,16,7,0,0,7); c.fill(); }
    c.globalAlpha=1; label(c,'🧑 1 → '+fmt(r.u)+U(uv),700,yb+8,THEME.gold,17); }
  c.restore();
},
problems(p,r,ex){
  const ua=exT(this,ex,'ua'), uv=exT(this,ex,'uv');
  const cur={from:true,q:tx('q1',{a:fmt(p.a),v:fmt(p.v),b:fmt(p.b),ua,uv}),
    steps:[tx('s.one',{w:r.I?`${fmt(p.v)} × ${fmt(p.a)} = ${fmt(r.u)}`:`${fmt(p.v)} ÷ ${fmt(p.a)} = ${fmt(r.u)}`}),tx('s.scale',{w:r.I?`${fmt(r.u)} ÷ ${fmt(p.b)} = ${fmt(r.y)}`:`${fmt(r.u)} × ${fmt(p.b)} = ${fmt(r.y)}`})],
    ans:(fmt(r.y)+U(uv))};
  const n2=pick([3,4,5,6,8]), pr=pick([12,15,18,20,25,30,35,40]), m2=pick([7,9,10,12,15]);
  const q2={q:tx('q2',{n:n2,c:n2*pr,m:m2}),steps:[tx('s.one',{w:`${n2*pr} ÷ ${n2} = ${pr}`}),tx('s.scale',{w:`${pr} × ${m2} = ${pr*m2}`})],ans:tx('a2',{y:pr*m2})};
  const w3=pick([4,6,8,10,12]), d3=pick([6,9,12,15]), T=w3*d3, opts=[3,4,5,6,8,9,10,12,15,16,18,20,24].filter(x=>x!==w3&&T%x===0), w4=pick(opts.length?opts:[w3*2]);
  const q3={q:tx('q3',{w:w3,d:d3,m:w4}),steps:[tx('s.one',{w:`${d3} × ${w3} = ${T}`}),tx('s.scale',{w:`${T} ÷ ${w4} = ${fmt(T/w4)}`})],ans:tx('a3',{y:fmt(T/w4)})};
  const k4=pick([12,14,15,16,18,20]), l4=pick([2,3,4,5]), l5=pick([6,7,8,10,12]);
  const q4={q:tx('q4',{k:k4*l4,l:l4,m:l5}),steps:[tx('s.one',{w:`${k4*l4} ÷ ${l4} = ${k4}`}),tx('s.scale',{w:`${k4} × ${l5} = ${k4*l5}`})],ans:tx('a4',{y:k4*l5})};
  // unit rates with fractions: (1/2 km) ÷ (1/4 h) = 2 km per hour
  const P5=pick([[1,2,1,4],[3,4,1,2],[2,3,1,3],[1,3,1,6],[5,2,3,4],[3,2,1,4]]), d5=P5[0]/P5[1], t5=P5[2]/P5[3], u5=d5/t5;
  const q5={q:tx('q5',{d:P5[0]+'/'+P5[1],t:P5[2]+'/'+P5[3]}),steps:[tx('s.one',{w:`${P5[0]}/${P5[1]} ÷ ${P5[2]}/${P5[3]} = ${P5[0]}/${P5[1]} × ${P5[3]}/${P5[2]} = ${fr(u5)}`}),`${fr(u5)} = ${fmt(u5)}`],ans:tx('a5',{y:fr(u5)})};
  // population density: people per km²
  const A6=pick([4,5,8,12,15,20]), D6=pick([250,400,600,1500,2500,3000]), B6=pick([2,3,6,10]);
  const q6={q:tx('q6',{A:A6,P:A6*D6,B:B6}),steps:[tx('s6a',{w:`${A6*D6} ÷ ${A6} = ${D6}`}),tx('s.scale',{w:`${D6} × ${B6} = ${D6*B6}`})],ans:tx('a6',{d:D6,y:D6*B6})};
  return [cur,q2,q3,q4,q5,q6]; },
// three numbers: known amount, its value, new amount. "72 km on 4 L … 10 L" (value first) is read by the unit kinds.
parse(q,nums,setP,x){ const fs=[]; for(const m of x.raw.matchAll(/(\d+)\s*\/\s*(\d+)/g)){ if(+m[2]>0){ fs.push({v:m[1]/m[2],at:m.index,kind:'frac'}); nums.forEach(n=>{ if(n.at>=m.index&&n.at<m.index+m[0].length) n.kind='used'; }); } }
  const ns=nums.filter(n=>n.kind!=='used'&&n.v>0).concat(fs).sort((a,b)=>a.at-b.at);
  if(ns.length>=3){ const [n1,n2,n3]=ns; let A=n1,V=n2,B=n3;
    if(n2.kind&&n2.kind===n3.kind&&n1.kind!==n2.kind){ A=n2; V=n1; B=n3; }
    setP('a',A.v,fr(A.v)+' → a'); setP('v',V.v); setP('b',B.v,fr(B.v)+' → b'); [n1,n2,n3].forEach(n=>n.kind='used'); }
  else if(ns.length===2){ setP('a',ns[0].v); setP('v',ns[1].v); ns.forEach(n=>n.kind='used'); }
  if(x.has(q,x.KW.inv||[])) setP('k',MODES[1],tx('m.i')); },
tests:[
  ["en","unitary method: 5 pencils cost 40, what do 8 pencils cost?","pencils",{"a":5,"v":40,"b":8,"k":"y ∝ x"}],
  ["en","unitary method: 6 workers finish a job in 10 days, how many days for 15 workers?","workers",{"a":6,"v":10,"b":15,"k":"y ∝ 1/x"}],
  ["en","unitary method: a car goes 72 km on 4 L of petrol, how far on 10 L?","petrol",{"a":4,"v":72,"b":10}],
  ["en","unitary method: a recipe for 4 people needs 200 g of flour, how much for 6 people?","recipe",{"a":4,"v":200,"b":6}],
  ["en","cost of one: 12 notebooks cost 360, find the cost of 7 notebooks","pencils",{"a":12,"v":360,"b":7}],
  ["es","método unitario: 5 lápices cuestan 40, ¿cuánto cuestan 8 lápices?","pencils",{"a":5,"v":40,"b":8}],
  ["es","reducción a la unidad: 6 obreros terminan en 10 días, ¿cuántos días tardan 15 obreros?","workers",{"a":6,"v":10,"b":15,"k":"y ∝ 1/x"}],
  ["hi","ऐकिक नियम: 5 पेंसिल का मूल्य 40 है, 8 पेंसिल का मूल्य कितना?","pencils",{"a":5,"v":40,"b":8}],
  ["hi","ऐकिक नियम: 4 लीटर पेट्रोल में कार 72 km चलती है, 10 लीटर में कितना?","petrol",{"a":4,"v":72,"b":10}],
  ["te","ఏకవస్తు పద్ధతి: 6 కూలీలు 10 రోజుల్లో పని పూర్తి చేస్తారు, 15 కూలీలకు ఎన్ని రోజులు?","workers",{"a":6,"v":10,"b":15,"k":"y ∝ 1/x"}],
  ["te","ఏకవస్తు పద్ధతి: 4 మందికి వంటకంలో 200 g పిండి, 6 మందికి ఎంత?","recipe",{"a":4,"v":200,"b":6}],
  ["ta","ஓரலகு முறை: 5 பென்சில்களின் விலை 40, 8 பென்சில்களின் விலை என்ன?","pencils",{"a":5,"v":40,"b":8}],
  ["ta","ஓரலகு முறை: 4 லிட்டர் பெட்ரோலில் கார் 72 km செல்கிறது, 10 லிட்டரில் எவ்வளவு?","petrol",{"a":4,"v":72,"b":10}],
  ["kn","ಏಕಮಾನ ವಿಧಾನ: 4 ಜನರ ಅಡುಗೆಗೆ 200 g ಹಿಟ್ಟು, 6 ಜನರಿಗೆ ಎಷ್ಟು?","recipe",{"a":4,"v":200,"b":6}],
  ["en","unit rate with fractions: in 1/4 hour Ravi walks 1/2 km, how far in 1 hour?","walk",{"a":0.25,"v":0.5,"b":1,"k":"y ∝ x"}],
  ["en","population density: a town of 8 km² has 24000 people, how many people live in 3 km²?","town",{"a":8,"v":24000,"b":3,"k":"y ∝ x"}],
  ["es","tasa unitaria: en 1/4 hora anda 1/2 km a pie, ¿cuánto en 1 hora?","walk",{"a":0.25,"v":0.5,"b":1}],
  ["es","densidad de población: un pueblo de 8 km² tiene 24000 habitantes, ¿cuántos en 3 km²?","town",{"a":8,"v":24000,"b":3}],
  ["hi","इकाई दर: 3/4 घंटे में 3/2 किमी पैदल, 1 घंटे में कितना?","walk",{"a":0.75,"v":1.5,"b":1}],
  ["hi","जनसंख्या घनत्व: 8 km² के कस्बे में 24000 लोग, 3 km² में कितने?","town",{"a":8,"v":24000,"b":3}],
  ["te","1/4 గంటలో 1/2 కి.మీ. నడుస్తాడు, 1 గంటలో ఎంత? యూనిట్ రేటు","walk",{"a":0.25,"v":0.5,"b":1}],
  ["te","జనసాంద్రత: 8 km² పట్టణంలో 24000 మంది, 3 km² లో ఎంతమంది?","town",{"a":8,"v":24000,"b":3}],
  ["ta","அலகு வீதம்: 1/4 மணி நேரத்தில் 1/2 கி.மீ. நடக்கிறார், 1 மணி நேரத்தில் எவ்வளவு?","walk",{"a":0.25,"v":0.5,"b":1}],
  ["ta","மக்கள் அடர்த்தி: 8 km² நகரில் 24000 பேர், 3 km² இல் எத்தனை பேர்?","town",{"a":8,"v":24000,"b":3}],
  ["kn","ಏಕಮಾನ ದರ: 1/4 ಗಂಟೆಯಲ್ಲಿ 1/2 ಕಿ.ಮೀ. ನಡೆಯುತ್ತಾನೆ, 1 ಗಂಟೆಯಲ್ಲಿ ಎಷ್ಟು?","walk",{"a":0.25,"v":0.5,"b":1}],
  ["kn","ಜನಸಾಂದ್ರತೆ: 8 km² ಪಟ್ಟಣದಲ್ಲಿ 24000 ಜನರು, 3 km² ನಲ್ಲಿ ಎಷ್ಟು?","town",{"a":8,"v":24000,"b":3}],
  ["kn","ಏಕಮಾನ ವಿಧಾನ: 6 ಕಾರ್ಮಿಕರು 10 ದಿನಗಳಲ್ಲಿ ಕೆಲಸ ಮುಗಿಸುತ್ತಾರೆ, 15 ಕಾರ್ಮಿಕರಿಗೆ ಎಷ್ಟು ದಿನ?","workers",{"a":6,"v":10,"b":15,"k":"y ∝ 1/x"}]
],
i18n:{
 en:{
   "sw.one.pencils":"pencil","sw.one.workers":"worker","sw.one.petrol":"litre","sw.one.recipe":"person","sw.one.walk":"hour","sw.one.town":"km²","sw.st.pencils":"{A} pencils cost {v}. What do {B} pencils cost?","sw.st.workers":"{A} workers build a wall in {v} days. How long for {B} workers?","sw.st.petrol":"A car goes {v} km on {A} litres of petrol. How far on {B} litres?","sw.st.recipe":"{A} people need {v} g of rice. How much for {B} people?","sw.st.walk1":"You walk {v} km in {A} hour. How far in {B} hour?","sw.st.walkN":"You walk {v} km in {A} hour. How far in {B} hours?","sw.st.town":"{v} people live on {A} km² (square kilometres) of land. How many on {B} km²?","sw.genI":"{A}{ua} goes with {v}{V}, but now as <b>inverse</b> proportion. What goes with {B}{ua}?","sw.genD":"{A}{ua} goes with {v}{V}, but now as <b>direct</b> proportion. What goes with {B}{ua}?","sw.ideaI":"The <b>unitary method</b>: find the answer for <b>one</b> first. Here more means <b>less</b> (like more workers, fewer days), so one alone needs <b>more</b>: multiply. Then divide by the new amount.","sw.ideaD":"The <b>unitary method</b>: find the value for <b>one</b> first, then multiply up. More means more.","sw.oneI":"One {one}: {v} × {a} {e} {u}{V}.","sw.oneD":"One {one}: {v} ÷ {a}{x} {e} {u}{V}.","sw.oneDwalk":"One {one}: {v} ÷ {a}{x} {e} {u}{V} per hour: the speed.","sw.walkX":" (= {p} × {q})","sw.bI":"{B} {unit}: {u} ÷ {b} {e} <b>{y}{V}</b>.","sw.bD":"{B} {unit}: {u} × {b} {e} <b>{y}{V}</b>.","sw.note.pencils":"Shops print this \"price of one\" (the unit price) so you can compare packs of different sizes.","sw.note.workers":"The job is the same size: worker-days stay fixed. More workers share it, so each day does more of it.","sw.note.petrol":"Km per litre is the car's mileage: the value of one unit.","sw.note.recipe":"Cooks scale recipes like this: the amount for one person, times the number of guests.","sw.note.walk":"Fractions work the same way: dividing by a fraction is multiplying by it flipped over.","sw.note.town":"People per km² is the population density: it lets us compare a big district with a small town fairly.","sw.checkI":"Check: {a} × {v} and {b} × {y} both make {u}: in inverse proportion the product stays the same.","sw.checkD":"Check: {y} ÷ {b} gives back {u} for one.","sw.part":"(Part of a worker is not real: use whole numbers of workers.)","sw.tryI":"Try it: double the new amount b. The answer halves.","sw.tryD":"Try it: double the new amount b. The answer doubles.",
  "ex.walk":"🚶 Walking: km per hour (fractions)",
  "ex.town":"🏘️ Population density: people per km²",
  "walk.ua":"h",
  "walk.uv":"km",
  "town.ua":"km²",
  "town.uv":"people",
  "t4.walk":"Unit rates can come from fractions: 1/2 km in 1/4 hour is the same speed as 2 km in 1 hour.",
  "t4.town":"Population density = people ÷ area: it lets us compare a big district with a small town fairly.",
  "t5":"Unit rate = the amount for 1 {ua}: {fv} ÷ {fa} = {fv} × {ra} = {u} {uv} per 1 {ua}. Dividing by a fraction means multiplying by its reciprocal.",
  "q5":"A girl walks {d} km in {t} hour. What is her speed in km per hour?",
  "a5":"{y} km per hour",
  "q6":"A district of {A} km² has {P} people. Find the population density, then the number of people in {B} km² at the same density.",
  "s6a":"People per 1 km²: {w}",
  "a6":"{d} people per km²; {y} people",
  "name":"Unitary Method",
  "fsub":"find the value of ONE unit first, then multiply (or divide) to reach the amount asked",
  "idea":"Go through one: if 5 pencils cost 40, one pencil costs 8, so 8 pencils cost 64. When more means less (more workers, fewer days), multiply first and divide after.",
  "p.a":"known amount a","p.v":"its value v","p.b":"new amount b","p.k":"proportion",
  "ex.pencils":"✏️ Cost of pencils","ex.workers":"👷 Workers and days","ex.petrol":"⛽ Petrol per km","ex.recipe":"🍽️ Recipe for more people",
  "pencils.ua":"pencils","pencils.uv":"","workers.ua":"workers","workers.uv":"days","petrol.ua":"L","petrol.uv":"km","recipe.ua":"people","recipe.uv":"g",
  "v.known":"known","v.one":"one unit","v.ans":"asked","v.mode":"type",
  "m.d":"direct (more → more)","m.i":"inverse (more → less)",
  "t1.d":"One unit first: {a} {ua} → {v} {uv}, so 1 → {v} ÷ {a} = {u} {uv}.",
  "t1.i":"One unit first: {a} {ua} → {v} {uv}, so 1 alone → {v} × {a} = {u} {uv}.",
  "t2.d":"Then multiply: {b} → {u} × {b} = {y} {uv}. Twice as many gives twice as much.",
  "t2.i":"Then divide: {b} → {u} ÷ {b} = {y} {uv}. Twice as many gives half as much.",
  "t3":"Ask: what would {c} {ua} give? (Answer: {yc} {uv}.)",
  "t4.pencils":"Shops show the unit price (the price of one) so that packs of different sizes can be compared quickly.",
  "t4.workers":"More workers finish sooner: this is inverse proportion, so one worker alone takes longer, not shorter.",
  "t4.petrol":"Mileage is given as km per litre: that is exactly the value of one unit.",
  "t4.recipe":"Cooks scale recipes this way: the amount for one person, then times the number of guests.",
  "q1":"On the board: {a} {ua} → {v} {uv}. Use the unitary method to find the value for {b} {ua}.",
  "s.one":"One unit: {w}","s.scale":"Asked amount: {w}",
  "q2":"{n} notebooks cost {c}. What do {m} notebooks cost?","a2":"cost = {y}",
  "q3":"{w} workers paint a school in {d} days. How many days do {m} workers take?","a3":"{y} days",
  "q4":"A car goes {k} km on {l} L of petrol. How far does it go on {m} L?","a4":"{y} km",
  "c.known":"known","c.one":"one","c.ask":"asked"
 },
 es:{
   "sw.one.pencils":"lápiz","sw.one.workers":"obrero","sw.one.petrol":"litro","sw.one.recipe":"persona","sw.one.walk":"hora","sw.one.town":"km²","sw.st.pencils":"{A} lápices cuestan {v}. ¿Cuánto cuestan {B} lápices?","sw.st.workers":"{A} obreros construyen un muro en {v} días. ¿Cuánto tardan {B} obreros?","sw.st.petrol":"Un carro recorre {v} km con {A} litros de gasolina. ¿Cuánto recorre con {B} litros?","sw.st.recipe":"{A} personas necesitan {v} g de arroz. ¿Cuánto hace falta para {B} personas?","sw.st.walk1":"Caminas {v} km en {A} hora. ¿Cuánto caminas en {B} hora?","sw.st.walkN":"Caminas {v} km en {A} hora. ¿Cuánto caminas en {B} horas?","sw.st.town":"{v} personas viven en {A} km² (kilómetros cuadrados) de terreno. ¿Cuántas en {B} km²?","sw.genI":"{A}{ua} va con {v}{V}, pero ahora en proporción <b>inversa</b>. ¿Qué va con {B}{ua}?","sw.genD":"{A}{ua} va con {v}{V}, pero ahora en proporción <b>directa</b>. ¿Qué va con {B}{ua}?","sw.ideaI":"El <b>método unitario</b>: primero halla la respuesta para <b>uno</b>. Aquí más significa <b>menos</b> (como más obreros, menos días), así que uno solo necesita <b>más</b>: multiplica. Luego divide entre la nueva cantidad.","sw.ideaD":"El <b>método unitario</b>: primero halla el valor para <b>uno</b> y luego multiplica. Más significa más.","sw.oneI":"Para uno ({one}): {v} × {a} {e} {u}{V}.","sw.oneD":"Para uno ({one}): {v} ÷ {a}{x} {e} {u}{V}.","sw.oneDwalk":"Para una {one}: {v} ÷ {a}{x} {e} {u}{V} por hora: la rapidez.","sw.walkX":" (= {p} × {q})","sw.bI":"Para {B} ({unit}): {u} ÷ {b} {e} <b>{y}{V}</b>.","sw.bD":"Para {B} ({unit}): {u} × {b} {e} <b>{y}{V}</b>.","sw.note.pencils":"Las tiendas ponen este \"precio de uno\" (el precio unitario) para que puedas comparar paquetes de distintos tamaños.","sw.note.workers":"El trabajo tiene el mismo tamaño: los obreros-día no cambian. Más obreros lo reparten, así que cada día se hace más.","sw.note.petrol":"Los km por litro son el rendimiento del carro: el valor de una unidad.","sw.note.recipe":"Los cocineros ajustan recetas así: la cantidad para una persona por el número de invitados.","sw.note.walk":"Las fracciones funcionan igual: dividir entre una fracción es multiplicar por ella dada la vuelta.","sw.note.town":"Las personas por km² son la densidad de población: permite comparar con justicia un distrito grande y un pueblo pequeño.","sw.checkI":"Comprueba: {a} × {v} y {b} × {y} dan los dos {u}: en proporción inversa el producto no cambia.","sw.checkD":"Comprueba: {y} ÷ {b} devuelve {u} para uno.","sw.part":"(Una parte de un obrero no es real: usa números enteros de obreros.)","sw.tryI":"Pruébalo: duplica la nueva cantidad b. La respuesta se reduce a la mitad.","sw.tryD":"Pruébalo: duplica la nueva cantidad b. La respuesta se duplica.",
  "ex.walk":"🚶 Caminar: km por hora (fracciones)",
  "ex.town":"🏘️ Densidad de población: habitantes por km²",
  "walk.ua":"h",
  "walk.uv":"km",
  "town.ua":"km²",
  "town.uv":"personas",
  "t4.walk":"Las tasas unitarias pueden venir de fracciones: 1/2 km en 1/4 de hora es la misma rapidez que 2 km en 1 hora.",
  "t4.town":"Densidad de población = personas ÷ área: así se compara con justicia un distrito grande con un pueblo pequeño.",
  "t5":"Tasa unitaria = la cantidad por 1 {ua}: {fv} ÷ {fa} = {fv} × {ra} = {u} {uv} por 1 {ua}. Dividir entre una fracción es multiplicar por su inversa.",
  "q5":"Una niña camina {d} km en {t} de hora. ¿Cuál es su rapidez en km por hora?",
  "a5":"{y} km por hora",
  "q6":"Un distrito de {A} km² tiene {P} habitantes. Halla la densidad de población y luego cuántas personas hay en {B} km² con la misma densidad.",
  "s6a":"Personas por 1 km²: {w}",
  "a6":"{d} personas por km²; {y} personas",
  "name":"Método unitario (reducción a la unidad)",
  "fsub":"halla primero el valor de UNA unidad y luego multiplica (o divide) hasta la cantidad pedida",
  "idea":"Pasa por la unidad: si 5 lápices cuestan 40, un lápiz cuesta 8, así que 8 lápices cuestan 64. Si más significa menos (más obreros, menos días), primero multiplica y después divide.",
  "p.a":"cantidad conocida a","p.v":"su valor v","p.b":"cantidad nueva b","p.k":"proporción",
  "ex.pencils":"✏️ Precio de lápices","ex.workers":"👷 Obreros y días","ex.petrol":"⛽ Gasolina por km","ex.recipe":"🍽️ Receta para más personas",
  "pencils.ua":"lápices","pencils.uv":"","workers.ua":"obreros","workers.uv":"días","petrol.ua":"L","petrol.uv":"km","recipe.ua":"personas","recipe.uv":"g",
  "v.known":"dato","v.one":"una unidad","v.ans":"pedido","v.mode":"tipo",
  "m.d":"directa (más → más)","m.i":"inversa (más → menos)",
  "t1.d":"Primero la unidad: {a} {ua} → {v} {uv}, así que 1 → {v} ÷ {a} = {u} {uv}.",
  "t1.i":"Primero la unidad: {a} {ua} → {v} {uv}, así que 1 solo → {v} × {a} = {u} {uv}.",
  "t2.d":"Luego multiplica: {b} → {u} × {b} = {y} {uv}. El doble de unidades da el doble.",
  "t2.i":"Luego divide: {b} → {u} ÷ {b} = {y} {uv}. El doble de unidades da la mitad.",
  "t3":"Pregunta: ¿qué darían {c} {ua}? (Respuesta: {yc} {uv}.)",
  "t4.pencils":"Las tiendas muestran el precio unitario (el precio de uno) para comparar paquetes de distinto tamaño.",
  "t4.workers":"Más obreros terminan antes: es proporción inversa, así que un obrero solo tarda más, no menos.",
  "t4.petrol":"El rendimiento se da en km por litro: es justo el valor de una unidad.",
  "t4.recipe":"Así se ajustan las recetas: la cantidad para una persona y luego por el número de invitados.",
  "q1":"En la pizarra: {a} {ua} → {v} {uv}. Usa la reducción a la unidad para hallar el valor de {b} {ua}.",
  "s.one":"Una unidad: {w}","s.scale":"Cantidad pedida: {w}",
  "q2":"{n} cuadernos cuestan {c}. ¿Cuánto cuestan {m} cuadernos?","a2":"precio = {y}",
  "q3":"{w} obreros pintan una escuela en {d} días. ¿Cuántos días tardan {m} obreros?","a3":"{y} días",
  "q4":"Un coche recorre {k} km con {l} L de gasolina. ¿Cuánto recorre con {m} L?","a4":"{y} km",
  "c.known":"dato","c.one":"uno","c.ask":"pedido"
 },
 hi:{
   "sw.one.pencils":"पेंसिल","sw.one.workers":"मज़दूर","sw.one.petrol":"लीटर","sw.one.recipe":"व्यक्ति","sw.one.walk":"घंटा","sw.one.town":"km²","sw.st.pencils":"{A} पेंसिलों का दाम {v} है। {B} पेंसिलों का दाम क्या होगा?","sw.st.workers":"{A} मज़दूर एक दीवार {v} दिन में बनाते हैं। {B} मज़दूर कितने दिन लेंगे?","sw.st.petrol":"एक कार {A} लीटर पेट्रोल में {v} km चलती है। {B} लीटर में कितनी दूर?","sw.st.recipe":"{A} लोगों को {v} g चावल चाहिए। {B} लोगों के लिए कितना?","sw.st.walk1":"आप {A} घंटे में {v} km चलते हैं। {B} घंटे में कितनी दूर?","sw.st.walkN":"आप {A} घंटे में {v} km चलते हैं। {B} घंटों में कितनी दूर?","sw.st.town":"{A} km² (वर्ग किलोमीटर) ज़मीन पर {v} लोग रहते हैं। {B} km² पर कितने?","sw.genI":"{A}{ua} के साथ {v}{V} जुड़ा है, पर अब <b>प्रतिलोम</b> समानुपात में। {B}{ua} के साथ क्या जुड़ेगा?","sw.genD":"{A}{ua} के साथ {v}{V} जुड़ा है, पर अब <b>सीधे</b> समानुपात में। {B}{ua} के साथ क्या जुड़ेगा?","sw.ideaI":"<b>ऐकिक नियम</b>: पहले <b>एक</b> का उत्तर निकालिए। यहाँ अधिक का मतलब <b>कम</b> है (जैसे अधिक मज़दूर, कम दिन), इसलिए अकेले एक को <b>अधिक</b> चाहिए: गुणा कीजिए। फिर नई मात्रा से भाग दीजिए।","sw.ideaD":"<b>ऐकिक नियम</b>: पहले <b>एक</b> का मान निकालिए, फिर गुणा करके बढ़ाइए। अधिक का मतलब अधिक।","sw.oneI":"एक {one}: {v} × {a} {e} {u}{V}।","sw.oneD":"एक {one}: {v} ÷ {a}{x} {e} {u}{V}।","sw.oneDwalk":"एक {one}: {v} ÷ {a}{x} {e} {u}{V} प्रति घंटा: यही चाल है।","sw.walkX":" (= {p} × {q})","sw.bI":"{B} {unit}: {u} ÷ {b} {e} <b>{y}{V}</b>।","sw.bD":"{B} {unit}: {u} × {b} {e} <b>{y}{V}</b>।","sw.note.pencils":"दुकानें यह \"एक का दाम\" (इकाई मूल्य) लिखती हैं ताकि आप अलग-अलग आकार के पैकेटों की तुलना कर सकें।","sw.note.workers":"काम उतना ही बड़ा है: मज़दूर-दिन स्थिर रहते हैं। अधिक मज़दूर उसे बाँट लेते हैं, इसलिए हर दिन ज़्यादा काम होता है।","sw.note.petrol":"प्रति लीटर km कार का माइलेज है: एक इकाई का मान।","sw.note.recipe":"रसोइए ऐसे ही व्यंजन बढ़ाते हैं: एक व्यक्ति की मात्रा, गुणा मेहमानों की संख्या।","sw.note.walk":"भिन्न भी ऐसे ही काम करते हैं: किसी भिन्न से भाग देना उसे उलटकर गुणा करने जैसा है।","sw.note.town":"प्रति km² लोग जनसंख्या घनत्व है: इससे बड़े ज़िले और छोटे कस्बे की न्यायपूर्ण तुलना होती है।","sw.checkI":"जाँच: {a} × {v} और {b} × {y} दोनों से {u} बनता है: प्रतिलोम समानुपात में गुणनफल वही रहता है।","sw.checkD":"जाँच: {y} ÷ {b} से एक के लिए फिर {u} मिलता है।","sw.part":"(मज़दूर का हिस्सा असली नहीं होता: मज़दूरों की पूरी संख्या लीजिए।)","sw.tryI":"करके देखिए: नई मात्रा b दोगुनी कीजिए। उत्तर आधा हो जाता है।","sw.tryD":"करके देखिए: नई मात्रा b दोगुनी कीजिए। उत्तर दोगुना हो जाता है।",
  "ex.walk":"🚶 पैदल चलना: किमी प्रति घंटा (भिन्न)",
  "ex.town":"🏘️ जनसंख्या घनत्व: प्रति km² लोग",
  "walk.ua":"h",
  "walk.uv":"km",
  "town.ua":"km²",
  "town.uv":"लोग",
  "t4.walk":"इकाई दर भिन्नों से भी आती है: 1/4 घंटे में 1/2 km वही चाल है जो 1 घंटे में 2 km।",
  "t4.town":"जनसंख्या घनत्व = लोग ÷ क्षेत्रफल: इससे बड़े ज़िले और छोटे कस्बे की तुलना ठीक से होती है।",
  "t5":"इकाई दर = 1 {ua} के लिए मात्रा: {fv} ÷ {fa} = {fv} × {ra} = {u} {uv} प्रति 1 {ua}। भिन्न से भाग देना उसके व्युत्क्रम से गुणा करना है।",
  "q5":"एक लड़की {t} घंटे में {d} km चलती है। उसकी चाल km प्रति घंटा में कितनी है?",
  "a5":"{y} km प्रति घंटा",
  "q6":"{A} km² के ज़िले में {P} लोग हैं। जनसंख्या घनत्व ज्ञात कीजिए, फिर उसी घनत्व पर {B} km² में लोगों की संख्या।",
  "s6a":"प्रति 1 km² लोग: {w}",
  "a6":"प्रति km² {d} लोग; {y} लोग",
  "name":"ऐकिक नियम",
  "fsub":"पहले एक इकाई का मान निकालिए, फिर गुणा (या भाग) करके पूछी गई मात्रा तक पहुँचिए",
  "idea":"एक से होकर जाइए: 5 पेंसिल का मूल्य 40 है तो एक पेंसिल 8 की, इसलिए 8 पेंसिल 64 की। जब अधिक का अर्थ कम हो (अधिक मज़दूर, कम दिन), पहले गुणा कीजिए फिर भाग।",
  "p.a":"ज्ञात मात्रा a","p.v":"उसका मान v","p.b":"नई मात्रा b","p.k":"समानुपात",
  "ex.pencils":"✏️ पेंसिलों का मूल्य","ex.workers":"👷 मज़दूर और दिन","ex.petrol":"⛽ प्रति km पेट्रोल","ex.recipe":"🍽️ अधिक लोगों के लिए व्यंजन",
  "pencils.ua":"पेंसिल","pencils.uv":"","workers.ua":"मज़दूर","workers.uv":"दिन","petrol.ua":"L","petrol.uv":"km","recipe.ua":"लोग","recipe.uv":"g",
  "v.known":"ज्ञात","v.one":"एक इकाई","v.ans":"पूछा गया","v.mode":"प्रकार",
  "m.d":"सीधा (अधिक → अधिक)","m.i":"प्रतिलोम (अधिक → कम)",
  "t1.d":"पहले एक इकाई: {a} {ua} → {v} {uv}, तो 1 → {v} ÷ {a} = {u} {uv}।",
  "t1.i":"पहले एक इकाई: {a} {ua} → {v} {uv}, तो अकेला 1 → {v} × {a} = {u} {uv}।",
  "t2.d":"फिर गुणा: {b} → {u} × {b} = {y} {uv}। दोगुनी इकाइयाँ, दोगुना मान।",
  "t2.i":"फिर भाग: {b} → {u} ÷ {b} = {y} {uv}। दोगुनी इकाइयाँ, आधा मान।",
  "t3":"पूछिए: {c} {ua} से कितना मिलेगा? (उत्तर: {yc} {uv}।)",
  "t4.pencils":"दुकानें इकाई मूल्य (एक का मूल्य) दिखाती हैं ताकि अलग-अलग आकार के पैकेटों की तुलना जल्दी हो सके।",
  "t4.workers":"अधिक मज़दूर जल्दी काम पूरा करते हैं: यह प्रतिलोम समानुपात है, इसलिए अकेला मज़दूर अधिक समय लेता है।",
  "t4.petrol":"माइलेज प्रति लीटर km में बताया जाता है: यही एक इकाई का मान है।",
  "t4.recipe":"रसोइए ऐसे ही व्यंजन बढ़ाते हैं: एक व्यक्ति की मात्रा, फिर मेहमानों की संख्या से गुणा।",
  "q1":"बोर्ड पर: {a} {ua} → {v} {uv}। ऐकिक नियम से {b} {ua} का मान ज्ञात कीजिए।",
  "s.one":"एक इकाई: {w}","s.scale":"पूछी गई मात्रा: {w}",
  "q2":"{n} कॉपियों का मूल्य {c} है। {m} कॉपियों का मूल्य कितना होगा?","a2":"मूल्य = {y}",
  "q3":"{w} मज़दूर एक स्कूल को {d} दिन में रंगते हैं। {m} मज़दूर कितने दिन लेंगे?","a3":"{y} दिन",
  "q4":"एक कार {l} L पेट्रोल में {k} km चलती है। {m} L में कितनी दूर जाएगी?","a4":"{y} km",
  "c.known":"ज्ञात","c.one":"एक","c.ask":"पूछा गया"
 },
 te:{
   "sw.one.pencils":"పెన్సిల్","sw.one.workers":"కూలీ","sw.one.petrol":"లీటరు","sw.one.recipe":"వ్యక్తి","sw.one.walk":"గంట","sw.one.town":"km²","sw.st.pencils":"{A} పెన్సిళ్ల ధర {v}. {B} పెన్సిళ్ల ధర ఎంత?","sw.st.workers":"{A} మంది కూలీలు ఒక గోడను {v} రోజుల్లో కడతారు. {B} మంది కూలీలకు ఎన్ని రోజులు?","sw.st.petrol":"ఒక కారు {A} లీటర్ల పెట్రోల్‌తో {v} km వెళ్తుంది. {B} లీటర్లతో ఎంత దూరం?","sw.st.recipe":"{A} మందికి {v} g బియ్యం కావాలి. {B} మందికి ఎంత?","sw.st.walk1":"మీరు {A} గంటలో {v} km నడుస్తారు. {B} గంటలో ఎంత దూరం?","sw.st.walkN":"మీరు {A} గంటలో {v} km నడుస్తారు. {B} గంటల్లో ఎంత దూరం?","sw.st.town":"{A} km² (చదరపు కిలోమీటర్లు) నేలపై {v} మంది నివసిస్తారు. {B} km² పై ఎంతమంది?","sw.genI":"{A}{ua} అయితే {v}{V}, కానీ ఇప్పుడు <b>విలోమ</b> అనుపాతంలో. {B}{ua} అయితే ఎంత?","sw.genD":"{A}{ua} అయితే {v}{V}, కానీ ఇప్పుడు <b>అనులోమ</b> అనుపాతంలో. {B}{ua} అయితే ఎంత?","sw.ideaI":"<b>ఏకవస్తు పద్ధతి</b>: ముందు <b>ఒక్కదానికి</b> సమాధానం కనుక్కోండి. ఇక్కడ ఎక్కువ అంటే <b>తక్కువ</b> (ఎక్కువ కూలీలు, తక్కువ రోజులు లాగా), కాబట్టి ఒక్కరికే <b>ఎక్కువ</b> కావాలి: గుణించండి. తర్వాత కొత్త సంఖ్యతో భాగించండి.","sw.ideaD":"<b>ఏకవస్తు పద్ధతి</b>: ముందు <b>ఒక్కదాని</b> విలువ కనుక్కొని, తర్వాత గుణించండి. ఎక్కువ అంటే ఎక్కువ.","sw.oneI":"ఒక {one}: {v} × {a} {e} {u}{V}.","sw.oneD":"ఒక {one}: {v} ÷ {a}{x} {e} {u}{V}.","sw.oneDwalk":"ఒక {one}: {v} ÷ {a}{x} {e} గంటకు {u}{V}: ఇదే వేగం.","sw.walkX":" (= {p} × {q})","sw.bI":"{B} {unit}: {u} ÷ {b} {e} <b>{y}{V}</b>.","sw.bD":"{B} {unit}: {u} × {b} {e} <b>{y}{V}</b>.","sw.note.pencils":"దుకాణాలు ఈ \"ఒక్కదాని ధర\" (యూనిట్ ధర) ముద్రిస్తాయి, అప్పుడు వేర్వేరు పరిమాణాల ప్యాకెట్లను పోల్చవచ్చు.","sw.note.workers":"పని అంతే పెద్దది: కూలీ-రోజులు మారవు. ఎక్కువ మంది కూలీలు పంచుకుంటే ప్రతి రోజూ ఎక్కువ పని అవుతుంది.","sw.note.petrol":"లీటరుకు km అంటే కారు మైలేజీ: ఒక ప్రమాణం విలువ.","sw.note.recipe":"వంటవాళ్ళు వంటకాలను ఇలాగే పెంచుతారు: ఒక వ్యక్తికి కావాల్సిన పరిమాణం గుణించి అతిథుల సంఖ్య.","sw.note.walk":"భిన్నాలు కూడా ఇలాగే పనిచేస్తాయి: ఒక భిన్నంతో భాగించడం అంటే దాన్ని తిరగేసి గుణించడం.","sw.note.town":"ఒక km² కు జనం అంటే జనసాంద్రత: పెద్ద జిల్లాను, చిన్న పట్టణాన్ని న్యాయంగా పోల్చడానికి ఉపయోగపడుతుంది.","sw.checkI":"సరిచూడండి: {a} × {v}, {b} × {y} రెండూ {u} అవుతాయి: విలోమ అనుపాతంలో లబ్ధం మారదు.","sw.checkD":"సరిచూడండి: {y} ÷ {b} ఒక్కదానికి మళ్ళీ {u} ఇస్తుంది.","sw.part":"(కూలీలో భాగం నిజం కాదు: కూలీల పూర్ణ సంఖ్యలు వాడండి.)","sw.tryI":"ప్రయత్నించండి: కొత్త సంఖ్య b ని రెట్టింపు చేయండి. సమాధానం సగం అవుతుంది.","sw.tryD":"ప్రయత్నించండి: కొత్త సంఖ్య b ని రెట్టింపు చేయండి. సమాధానం రెట్టింపు అవుతుంది.",
  "ex.walk":"🚶 నడక: గంటకు కి.మీ. (భిన్నాలు)",
  "ex.town":"🏘️ జనసాంద్రత: ఒక km² కు జనం",
  "walk.ua":"h",
  "walk.uv":"km",
  "town.ua":"km²",
  "town.uv":"మంది",
  "t4.walk":"యూనిట్ రేట్లు భిన్నాల నుండి కూడా వస్తాయి: 1/4 గంటలో 1/2 km అంటే 1 గంటలో 2 km అదే వేగం.",
  "t4.town":"జనసాంద్రత = జనం ÷ వైశాల్యం: దీనితో పెద్ద జిల్లాను చిన్న పట్టణంతో న్యాయంగా పోల్చవచ్చు.",
  "t5":"యూనిట్ రేటు = 1 {ua} కు పరిమాణం: {fv} ÷ {fa} = {fv} × {ra} = 1 {ua} కు {u} {uv}. భిన్నంతో భాగించడం అంటే దాని వ్యుత్క్రమంతో గుణించడం.",
  "q5":"ఒక అమ్మాయి {t} గంటలో {d} km నడుస్తుంది. ఆమె వేగం గంటకు ఎన్ని km?",
  "a5":"గంటకు {y} km",
  "q6":"{A} km² జిల్లాలో {P} మంది ఉన్నారు. జనసాంద్రత కనుగొని, అదే సాంద్రతతో {B} km² లో ఎంతమంది ఉంటారో చెప్పండి.",
  "s6a":"1 km² కు జనం: {w}",
  "a6":"km² కు {d} మంది; {y} మంది",
  "name":"ఏకవస్తు పద్ధతి",
  "fsub":"ముందు ఒక్క యూనిట్ విలువ కనుగొనండి, తర్వాత గుణించి (లేదా భాగించి) అడిగిన పరిమాణానికి చేరండి",
  "idea":"ఒక్కదాని ద్వారా వెళ్లండి: 5 పెన్సిళ్ల ధర 40 అయితే ఒక్కటి 8, కాబట్టి 8 పెన్సిళ్లు 64. ఎక్కువ అంటే తక్కువ అయితే (ఎక్కువ కూలీలు, తక్కువ రోజులు), ముందు గుణించి తర్వాత భాగించండి.",
  "p.a":"తెలిసిన పరిమాణం a","p.v":"దాని విలువ v","p.b":"కొత్త పరిమాణం b","p.k":"అనుపాతం",
  "ex.pencils":"✏️ పెన్సిళ్ల ధర","ex.workers":"👷 కూలీలు, రోజులు","ex.petrol":"⛽ ప్రతి km కు పెట్రోల్","ex.recipe":"🍽️ ఎక్కువ మందికి వంటకం",
  "pencils.ua":"పెన్సిళ్లు","pencils.uv":"","workers.ua":"కూలీలు","workers.uv":"రోజులు","petrol.ua":"L","petrol.uv":"km","recipe.ua":"మంది","recipe.uv":"g",
  "v.known":"తెలిసినది","v.one":"ఒక్క యూనిట్","v.ans":"అడిగినది","v.mode":"రకం",
  "m.d":"అనులోమ (ఎక్కువ → ఎక్కువ)","m.i":"విలోమ (ఎక్కువ → తక్కువ)",
  "t1.d":"ముందు ఒక్కటి: {a} {ua} → {v} {uv}, కాబట్టి 1 → {v} ÷ {a} = {u} {uv}.",
  "t1.i":"ముందు ఒక్కటి: {a} {ua} → {v} {uv}, కాబట్టి ఒక్కరే → {v} × {a} = {u} {uv}.",
  "t2.d":"తర్వాత గుణించండి: {b} → {u} × {b} = {y} {uv}. రెట్టింపు యూనిట్లు, రెట్టింపు విలువ.",
  "t2.i":"తర్వాత భాగించండి: {b} → {u} ÷ {b} = {y} {uv}. రెట్టింపు యూనిట్లు, సగం విలువ.",
  "t3":"అడగండి: {c} {ua} కు ఎంత వస్తుంది? (జవాబు: {yc} {uv}.)",
  "t4.pencils":"దుకాణాలు యూనిట్ ధర (ఒక్కదాని ధర) చూపిస్తాయి, అందువల్ల వేర్వేరు ప్యాకెట్లను త్వరగా పోల్చవచ్చు.",
  "t4.workers":"ఎక్కువ కూలీలు త్వరగా పూర్తి చేస్తారు: ఇది విలోమానుపాతం, కాబట్టి ఒక్క కూలీ ఎక్కువ రోజులు తీసుకుంటాడు.",
  "t4.petrol":"మైలేజ్‌ను లీటరుకు km లో చెబుతారు: అదే ఒక్క యూనిట్ విలువ.",
  "t4.recipe":"వంటవారు ఇలాగే వంటకాన్ని పెంచుతారు: ఒక్కరికి ఎంత, తర్వాత అతిథుల సంఖ్యతో గుణించడం.",
  "q1":"బోర్డుపై: {a} {ua} → {v} {uv}. ఏకవస్తు పద్ధతితో {b} {ua} కు విలువ కనుగొనండి.",
  "s.one":"ఒక్క యూనిట్: {w}","s.scale":"అడిగిన పరిమాణం: {w}",
  "q2":"{n} నోట్‌బుక్‌ల ధర {c}. {m} నోట్‌బుక్‌ల ధర ఎంత?","a2":"ధర = {y}",
  "q3":"{w} కూలీలు ఒక బడికి {d} రోజుల్లో రంగు వేస్తారు. {m} కూలీలకు ఎన్ని రోజులు పడుతుంది?","a3":"{y} రోజులు",
  "q4":"ఒక కారు {l} L పెట్రోల్‌తో {k} km వెళ్తుంది. {m} L తో ఎంత దూరం వెళ్తుంది?","a4":"{y} km",
  "c.known":"తెలిసినది","c.one":"ఒక్కటి","c.ask":"అడిగినది"
 },
 ta:{
   "sw.one.pencils":"பென்சில்","sw.one.workers":"தொழிலாளர்","sw.one.petrol":"லிட்டர்","sw.one.recipe":"நபர்","sw.one.walk":"மணி","sw.one.town":"km²","sw.st.pencils":"{A} பென்சில்களின் விலை {v}. {B} பென்சில்களின் விலை என்ன?","sw.st.workers":"{A} தொழிலாளர்கள் ஒரு சுவரை {v} நாட்களில் கட்டுகிறார்கள். {B} தொழிலாளர்களுக்கு எத்தனை நாட்கள்?","sw.st.petrol":"ஒரு கார் {A} லிட்டர் பெட்ரோலில் {v} km செல்கிறது. {B} லிட்டரில் எவ்வளவு தூரம்?","sw.st.recipe":"{A} பேருக்கு {v} g அரிசி தேவை. {B} பேருக்கு எவ்வளவு?","sw.st.walk1":"நீங்கள் {A} மணி நேரத்தில் {v} km நடக்கிறீர்கள். {B} மணி நேரத்தில் எவ்வளவு தூரம்?","sw.st.walkN":"நீங்கள் {A} மணி நேரத்தில் {v} km நடக்கிறீர்கள். {B} மணி நேரத்தில் எவ்வளவு தூரம்?","sw.st.town":"{A} km² (சதுர கிலோமீட்டர்) நிலத்தில் {v} பேர் வசிக்கின்றனர். {B} km² இல் எத்தனை பேர்?","sw.genI":"{A}{ua} என்றால் {v}{V}; ஆனால் இப்போது <b>எதிர்</b> விகிதசமத்தில். {B}{ua} என்றால் எவ்வளவு?","sw.genD":"{A}{ua} என்றால் {v}{V}; ஆனால் இப்போது <b>நேர்</b> விகிதசமத்தில். {B}{ua} என்றால் எவ்வளவு?","sw.ideaI":"<b>ஓரலகு முறை</b>: முதலில் <b>ஒன்றுக்கான</b> விடையைக் காணுங்கள். இங்கே அதிகம் என்றால் <b>குறைவு</b> (அதிகத் தொழிலாளர்கள், குறைவான நாட்கள் போல), எனவே ஒருவருக்கு மட்டும் <b>அதிகம்</b> தேவை: பெருக்குங்கள். பிறகு புதிய எண்ணால் வகுங்கள்.","sw.ideaD":"<b>ஓரலகு முறை</b>: முதலில் <b>ஒன்றுக்கான</b> மதிப்பைக் கண்டு, பிறகு பெருக்குங்கள். அதிகம் என்றால் அதிகம்.","sw.oneI":"ஒரு {one}: {v} × {a} {e} {u}{V}.","sw.oneD":"ஒரு {one}: {v} ÷ {a}{x} {e} {u}{V}.","sw.oneDwalk":"ஒரு {one}: {v} ÷ {a}{x} {e} மணிக்கு {u}{V}: இதுவே வேகம்.","sw.walkX":" (= {p} × {q})","sw.bI":"{B} {unit}: {u} ÷ {b} {e} <b>{y}{V}</b>.","sw.bD":"{B} {unit}: {u} × {b} {e} <b>{y}{V}</b>.","sw.note.pencils":"கடைகள் இந்த \"ஒன்றின் விலை\"யை (அலகு விலை) அச்சிடுகின்றன, அதனால் வெவ்வேறு அளவுப் பொட்டலங்களை ஒப்பிடலாம்.","sw.note.workers":"வேலை அதே அளவு: தொழிலாளர்-நாட்கள் மாறாது. அதிகத் தொழிலாளர்கள் பகிர்ந்தால் ஒவ்வொரு நாளும் அதிக வேலை நடக்கிறது.","sw.note.petrol":"லிட்டருக்கு km என்பது காரின் மைலேஜ்: ஓர் அலகின் மதிப்பு.","sw.note.recipe":"சமையல்காரர்கள் இப்படித்தான் அளவை மாற்றுகிறார்கள்: ஒருவருக்கான அளவு × விருந்தினர் எண்ணிக்கை.","sw.note.walk":"பின்னங்களும் இப்படியே வேலை செய்கின்றன: ஒரு பின்னத்தால் வகுப்பது அதைத் தலைகீழாக்கிப் பெருக்குவதற்குச் சமம்.","sw.note.town":"ஒரு km² க்கு மக்கள் என்பது மக்கள் அடர்த்தி: பெரிய மாவட்டத்தையும் சிறிய ஊரையும் நியாயமாக ஒப்பிட உதவுகிறது.","sw.checkI":"சரிபார்ப்பு: {a} × {v}, {b} × {y} இரண்டும் {u} ஆகின்றன: எதிர் விகிதசமத்தில் பெருக்கற்பலன் மாறாது.","sw.checkD":"சரிபார்ப்பு: {y} ÷ {b} ஒன்றுக்கு மீண்டும் {u} தருகிறது.","sw.part":"(தொழிலாளரின் ஒரு பகுதி உண்மையல்ல: தொழிலாளர்களின் முழு எண்களைப் பயன்படுத்துங்கள்.)","sw.tryI":"முயன்று பாருங்கள்: புதிய எண் b ஐ இருமடங்காக்குங்கள். விடை பாதியாகிறது.","sw.tryD":"முயன்று பாருங்கள்: புதிய எண் b ஐ இருமடங்காக்குங்கள். விடை இருமடங்காகிறது.",
  "ex.walk":"🚶 நடை: மணிக்கு கி.மீ. (பின்னங்கள்)",
  "ex.town":"🏘️ மக்கள் அடர்த்தி: ஒரு km² க்கு மக்கள்",
  "walk.ua":"h",
  "walk.uv":"km",
  "town.ua":"km²",
  "town.uv":"பேர்",
  "t4.walk":"அலகு வீதம் பின்னங்களிலிருந்தும் வரலாம்: 1/4 மணி நேரத்தில் 1/2 km என்பது 1 மணி நேரத்தில் 2 km என்ற அதே வேகம்.",
  "t4.town":"மக்கள் அடர்த்தி = மக்கள் ÷ பரப்பு: இதனால் பெரிய மாவட்டத்தையும் சிறிய நகரத்தையும் நியாயமாக ஒப்பிடலாம்.",
  "t5":"அலகு வீதம் = 1 {ua} க்கான அளவு: {fv} ÷ {fa} = {fv} × {ra} = 1 {ua} க்கு {u} {uv}. ஒரு பின்னத்தால் வகுப்பது அதன் தலைகீழியால் பெருக்குவதாகும்.",
  "q5":"ஒரு சிறுமி {t} மணி நேரத்தில் {d} km நடக்கிறாள். அவளுடைய வேகம் மணிக்கு எத்தனை km?",
  "a5":"மணிக்கு {y} km",
  "q6":"{A} km² மாவட்டத்தில் {P} பேர் உள்ளனர். மக்கள் அடர்த்தியைக் கண்டு, அதே அடர்த்தியில் {B} km² இல் எத்தனை பேர் எனக் காண்க.",
  "s6a":"1 km² க்கு மக்கள்: {w}",
  "a6":"km² க்கு {d} பேர்; {y} பேர்",
  "name":"ஓரலகு முறை",
  "fsub":"முதலில் ஓர் அலகின் மதிப்பைக் காண்க, பிறகு பெருக்கி (அல்லது வகுத்து) கேட்ட அளவை அடைக",
  "idea":"ஒன்றின் வழியாகச் செல்லுங்கள்: 5 பென்சில்களின் விலை 40 என்றால் ஒன்றின் விலை 8, எனவே 8 பென்சில்கள் 64. அதிகம் என்றால் குறைவு என்றால் (அதிக தொழிலாளர், குறைந்த நாட்கள்), முதலில் பெருக்கி பிறகு வகுக்கவும்.",
  "p.a":"தெரிந்த அளவு a","p.v":"அதன் மதிப்பு v","p.b":"புதிய அளவு b","p.k":"விகிதசமம்",
  "ex.pencils":"✏️ பென்சில்களின் விலை","ex.workers":"👷 தொழிலாளர்களும் நாட்களும்","ex.petrol":"⛽ ஒரு km-க்கு பெட்ரோல்","ex.recipe":"🍽️ அதிகம் பேருக்கு சமையல்",
  "pencils.ua":"பென்சில்கள்","pencils.uv":"","workers.ua":"தொழிலாளர்கள்","workers.uv":"நாட்கள்","petrol.ua":"L","petrol.uv":"km","recipe.ua":"பேர்","recipe.uv":"g",
  "v.known":"தெரிந்தது","v.one":"ஓர் அலகு","v.ans":"கேட்டது","v.mode":"வகை",
  "m.d":"நேர் (அதிகம் → அதிகம்)","m.i":"எதிர் (அதிகம் → குறைவு)",
  "t1.d":"முதலில் ஓர் அலகு: {a} {ua} → {v} {uv}, எனவே 1 → {v} ÷ {a} = {u} {uv}.",
  "t1.i":"முதலில் ஓர் அலகு: {a} {ua} → {v} {uv}, எனவே தனியாக 1 → {v} × {a} = {u} {uv}.",
  "t2.d":"பிறகு பெருக்கவும்: {b} → {u} × {b} = {y} {uv}. இருமடங்கு அலகுகள், இருமடங்கு மதிப்பு.",
  "t2.i":"பிறகு வகுக்கவும்: {b} → {u} ÷ {b} = {y} {uv}. இருமடங்கு அலகுகள், பாதி மதிப்பு.",
  "t3":"கேளுங்கள்: {c} {ua} என்றால் எவ்வளவு? (விடை: {yc} {uv}.)",
  "t4.pencils":"கடைகள் அலகு விலையை (ஒன்றின் விலை) காட்டுகின்றன; அதனால் வெவ்வேறு அளவு பொட்டலங்களை விரைவாக ஒப்பிடலாம்.",
  "t4.workers":"அதிக தொழிலாளர்கள் விரைவில் முடிப்பார்கள்: இது எதிர் விகிதம், எனவே ஒருவர் தனியாக அதிக நாட்கள் எடுப்பார்.",
  "t4.petrol":"மைலேஜ் ஒரு லிட்டருக்கு km ஆகக் கூறப்படுகிறது: அதுவே ஓர் அலகின் மதிப்பு.",
  "t4.recipe":"சமையல்காரர்கள் இப்படித்தான் அளவை மாற்றுகிறார்கள்: ஒருவருக்கான அளவு, பிறகு விருந்தினர் எண்ணிக்கையால் பெருக்கல்.",
  "q1":"பலகையில்: {a} {ua} → {v} {uv}. ஓரலகு முறையில் {b} {ua}-க்கான மதிப்பைக் காண்க.",
  "s.one":"ஓர் அலகு: {w}","s.scale":"கேட்ட அளவு: {w}",
  "q2":"{n} நோட்டுப் புத்தகங்களின் விலை {c}. {m} நோட்டுப் புத்தகங்களின் விலை என்ன?","a2":"விலை = {y}",
  "q3":"{w} தொழிலாளர்கள் ஒரு பள்ளிக்கு {d} நாட்களில் வண்ணம் பூசுகிறார்கள். {m} தொழிலாளர்களுக்கு எத்தனை நாட்கள்?","a3":"{y} நாட்கள்",
  "q4":"ஒரு கார் {l} L பெட்ரோலில் {k} km செல்கிறது. {m} L-இல் எவ்வளவு தூரம் செல்லும்?","a4":"{y} km",
  "c.known":"தெரிந்தது","c.one":"ஒன்று","c.ask":"கேட்டது"
 },
 kn:{
   "sw.one.pencils":"ಪೆನ್ಸಿಲ್","sw.one.workers":"ಕಾರ್ಮಿಕ","sw.one.petrol":"ಲೀಟರ್","sw.one.recipe":"ವ್ಯಕ್ತಿ","sw.one.walk":"ಗಂಟೆ","sw.one.town":"km²","sw.st.pencils":"{A} ಪೆನ್ಸಿಲ್‌ಗಳ ಬೆಲೆ {v}. {B} ಪೆನ್ಸಿಲ್‌ಗಳ ಬೆಲೆ ಎಷ್ಟು?","sw.st.workers":"{A} ಕಾರ್ಮಿಕರು ಒಂದು ಗೋಡೆಯನ್ನು {v} ದಿನಗಳಲ್ಲಿ ಕಟ್ಟುತ್ತಾರೆ. {B} ಕಾರ್ಮಿಕರಿಗೆ ಎಷ್ಟು ದಿನ?","sw.st.petrol":"ಒಂದು ಕಾರು {A} ಲೀಟರ್ ಪೆಟ್ರೋಲ್‌ನಲ್ಲಿ {v} km ಹೋಗುತ್ತದೆ. {B} ಲೀಟರ್‌ನಲ್ಲಿ ಎಷ್ಟು ದೂರ?","sw.st.recipe":"{A} ಜನರಿಗೆ {v} g ಅಕ್ಕಿ ಬೇಕು. {B} ಜನರಿಗೆ ಎಷ್ಟು?","sw.st.walk1":"ನೀವು {A} ಗಂಟೆಯಲ್ಲಿ {v} km ನಡೆಯುತ್ತೀರಿ. {B} ಗಂಟೆಯಲ್ಲಿ ಎಷ್ಟು ದೂರ?","sw.st.walkN":"ನೀವು {A} ಗಂಟೆಯಲ್ಲಿ {v} km ನಡೆಯುತ್ತೀರಿ. {B} ಗಂಟೆಗಳಲ್ಲಿ ಎಷ್ಟು ದೂರ?","sw.st.town":"{A} km² (ಚದರ ಕಿಲೋಮೀಟರ್) ನೆಲದಲ್ಲಿ {v} ಜನರು ವಾಸಿಸುತ್ತಾರೆ. {B} km² ನಲ್ಲಿ ಎಷ್ಟು ಜನ?","sw.genI":"{A}{ua} ಇದ್ದರೆ {v}{V}; ಆದರೆ ಈಗ <b>ವಿಲೋಮ</b> ಅನುಪಾತದಲ್ಲಿ. {B}{ua} ಇದ್ದರೆ ಎಷ್ಟು?","sw.genD":"{A}{ua} ಇದ್ದರೆ {v}{V}; ಆದರೆ ಈಗ <b>ನೇರ</b> ಅನುಪಾತದಲ್ಲಿ. {B}{ua} ಇದ್ದರೆ ಎಷ್ಟು?","sw.ideaI":"<b>ಏಕಮಾನ ವಿಧಾನ</b>: ಮೊದಲು <b>ಒಂದಕ್ಕೆ</b> ಉತ್ತರ ಕಂಡುಹಿಡಿಯಿರಿ. ಇಲ್ಲಿ ಹೆಚ್ಚು ಎಂದರೆ <b>ಕಡಿಮೆ</b> (ಹೆಚ್ಚು ಕಾರ್ಮಿಕರು, ಕಡಿಮೆ ದಿನಗಳು ಎಂಬಂತೆ), ಆದ್ದರಿಂದ ಒಬ್ಬರಿಗೇ <b>ಹೆಚ್ಚು</b> ಬೇಕು: ಗುಣಿಸಿ. ನಂತರ ಹೊಸ ಸಂಖ್ಯೆಯಿಂದ ಭಾಗಿಸಿ.","sw.ideaD":"<b>ಏಕಮಾನ ವಿಧಾನ</b>: ಮೊದಲು <b>ಒಂದರ</b> ಮೌಲ್ಯ ಕಂಡುಹಿಡಿದು, ನಂತರ ಗುಣಿಸಿ. ಹೆಚ್ಚು ಎಂದರೆ ಹೆಚ್ಚು.","sw.oneI":"ಒಂದು {one}: {v} × {a} {e} {u}{V}.","sw.oneD":"ಒಂದು {one}: {v} ÷ {a}{x} {e} {u}{V}.","sw.oneDwalk":"ಒಂದು {one}: {v} ÷ {a}{x} {e} ಗಂಟೆಗೆ {u}{V}: ಇದೇ ವೇಗ.","sw.walkX":" (= {p} × {q})","sw.bI":"{B} {unit}: {u} ÷ {b} {e} <b>{y}{V}</b>.","sw.bD":"{B} {unit}: {u} × {b} {e} <b>{y}{V}</b>.","sw.note.pencils":"ಅಂಗಡಿಗಳು ಈ \"ಒಂದರ ಬೆಲೆ\" (ಏಕಮಾನ ಬೆಲೆ) ಮುದ್ರಿಸುತ್ತವೆ, ಆಗ ಬೇರೆ ಬೇರೆ ಗಾತ್ರದ ಪೊಟ್ಟಣಗಳನ್ನು ಹೋಲಿಸಬಹುದು.","sw.note.workers":"ಕೆಲಸ ಅಷ್ಟೇ ದೊಡ್ಡದು: ಕಾರ್ಮಿಕ-ದಿನಗಳು ಬದಲಾಗುವುದಿಲ್ಲ. ಹೆಚ್ಚು ಕಾರ್ಮಿಕರು ಹಂಚಿಕೊಂಡರೆ ಪ್ರತಿ ದಿನ ಹೆಚ್ಚು ಕೆಲಸ ಆಗುತ್ತದೆ.","sw.note.petrol":"ಲೀಟರ್‌ಗೆ km ಎಂದರೆ ಕಾರಿನ ಮೈಲೇಜ್: ಒಂದು ಏಕಮಾನದ ಮೌಲ್ಯ.","sw.note.recipe":"ಅಡುಗೆಯವರು ಹೀಗೆಯೇ ಅಳತೆ ಬದಲಿಸುತ್ತಾರೆ: ಒಬ್ಬರ ಅಳತೆ × ಅತಿಥಿಗಳ ಸಂಖ್ಯೆ.","sw.note.walk":"ಭಿನ್ನರಾಶಿಗಳೂ ಹೀಗೆಯೇ ಕೆಲಸ ಮಾಡುತ್ತವೆ: ಭಿನ್ನರಾಶಿಯಿಂದ ಭಾಗಿಸುವುದು ಅದನ್ನು ತಲೆಕೆಳಗು ಮಾಡಿ ಗುಣಿಸಿದಂತೆ.","sw.note.town":"ಒಂದು km² ಗೆ ಜನರು ಎಂದರೆ ಜನಸಾಂದ್ರತೆ: ದೊಡ್ಡ ಜಿಲ್ಲೆ ಮತ್ತು ಸಣ್ಣ ಊರನ್ನು ನ್ಯಾಯವಾಗಿ ಹೋಲಿಸಲು ನೆರವಾಗುತ್ತದೆ.","sw.checkI":"ಪರಿಶೀಲನೆ: {a} × {v} ಮತ್ತು {b} × {y} ಎರಡೂ {u} ಆಗುತ್ತವೆ: ವಿಲೋಮ ಅನುಪಾತದಲ್ಲಿ ಗುಣಲಬ್ಧ ಬದಲಾಗುವುದಿಲ್ಲ.","sw.checkD":"ಪರಿಶೀಲನೆ: {y} ÷ {b} ಒಂದಕ್ಕೆ ಮತ್ತೆ {u} ಕೊಡುತ್ತದೆ.","sw.part":"(ಕಾರ್ಮಿಕನ ಒಂದು ಭಾಗ ನಿಜವಲ್ಲ: ಕಾರ್ಮಿಕರ ಪೂರ್ಣ ಸಂಖ್ಯೆಗಳನ್ನು ಬಳಸಿ.)","sw.tryI":"ಪ್ರಯತ್ನಿಸಿ: ಹೊಸ ಸಂಖ್ಯೆ b ಯನ್ನು ಇಮ್ಮಡಿ ಮಾಡಿ. ಉತ್ತರ ಅರ್ಧವಾಗುತ್ತದೆ.","sw.tryD":"ಪ್ರಯತ್ನಿಸಿ: ಹೊಸ ಸಂಖ್ಯೆ b ಯನ್ನು ಇಮ್ಮಡಿ ಮಾಡಿ. ಉತ್ತರ ಇಮ್ಮಡಿಯಾಗುತ್ತದೆ.",
  "ex.walk":"🚶 ನಡಿಗೆ: ಗಂಟೆಗೆ ಕಿ.ಮೀ. (ಭಿನ್ನರಾಶಿಗಳು)",
  "ex.town":"🏘️ ಜನಸಾಂದ್ರತೆ: ಒಂದು km² ಗೆ ಜನರು",
  "walk.ua":"h",
  "walk.uv":"km",
  "town.ua":"km²",
  "town.uv":"ಜನರು",
  "t4.walk":"ಏಕಮಾನ ದರಗಳು ಭಿನ್ನರಾಶಿಗಳಿಂದಲೂ ಬರಬಹುದು: 1/4 ಗಂಟೆಯಲ್ಲಿ 1/2 km ಎಂದರೆ 1 ಗಂಟೆಯಲ್ಲಿ 2 km ಅದೇ ವೇಗ.",
  "t4.town":"ಜನಸಾಂದ್ರತೆ = ಜನರು ÷ ವಿಸ್ತೀರ್ಣ: ಇದರಿಂದ ದೊಡ್ಡ ಜಿಲ್ಲೆಯನ್ನು ಸಣ್ಣ ಪಟ್ಟಣದೊಂದಿಗೆ ನ್ಯಾಯವಾಗಿ ಹೋಲಿಸಬಹುದು.",
  "t5":"ಏಕಮಾನ ದರ = 1 {ua} ಗೆ ಪ್ರಮಾಣ: {fv} ÷ {fa} = {fv} × {ra} = 1 {ua} ಗೆ {u} {uv}. ಭಿನ್ನರಾಶಿಯಿಂದ ಭಾಗಿಸುವುದು ಅದರ ವ್ಯುತ್ಕ್ರಮದಿಂದ ಗುಣಿಸುವುದು.",
  "q5":"ಒಬ್ಬ ಹುಡುಗಿ {t} ಗಂಟೆಯಲ್ಲಿ {d} km ನಡೆಯುತ್ತಾಳೆ. ಅವಳ ವೇಗ ಗಂಟೆಗೆ ಎಷ್ಟು km?",
  "a5":"ಗಂಟೆಗೆ {y} km",
  "q6":"{A} km² ಜಿಲ್ಲೆಯಲ್ಲಿ {P} ಜನರಿದ್ದಾರೆ. ಜನಸಾಂದ್ರತೆ ಕಂಡುಹಿಡಿದು, ಅದೇ ಸಾಂದ್ರತೆಯಲ್ಲಿ {B} km² ನಲ್ಲಿ ಎಷ್ಟು ಜನರು ಎಂದು ತಿಳಿಸಿ.",
  "s6a":"1 km² ಗೆ ಜನರು: {w}",
  "a6":"km² ಗೆ {d} ಜನರು; {y} ಜನರು",
  "name":"ಏಕಮಾನ ವಿಧಾನ",
  "fsub":"ಮೊದಲು ಒಂದು ಘಟಕದ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ, ನಂತರ ಗುಣಿಸಿ (ಅಥವಾ ಭಾಗಿಸಿ) ಕೇಳಿದ ಪ್ರಮಾಣ ತಲುಪಿ",
  "idea":"ಒಂದರ ಮೂಲಕ ಹೋಗಿ: 5 ಪೆನ್ಸಿಲ್‌ಗಳ ಬೆಲೆ 40 ಆದರೆ ಒಂದರ ಬೆಲೆ 8, ಆದ್ದರಿಂದ 8 ಪೆನ್ಸಿಲ್‌ಗಳು 64. ಹೆಚ್ಚು ಎಂದರೆ ಕಡಿಮೆ ಆದಾಗ (ಹೆಚ್ಚು ಕಾರ್ಮಿಕರು, ಕಡಿಮೆ ದಿನ), ಮೊದಲು ಗುಣಿಸಿ ನಂತರ ಭಾಗಿಸಿ.",
  "p.a":"ತಿಳಿದ ಪ್ರಮಾಣ a","p.v":"ಅದರ ಮೌಲ್ಯ v","p.b":"ಹೊಸ ಪ್ರಮಾಣ b","p.k":"ಸಮಾನುಪಾತ",
  "ex.pencils":"✏️ ಪೆನ್ಸಿಲ್‌ಗಳ ಬೆಲೆ","ex.workers":"👷 ಕಾರ್ಮಿಕರು ಮತ್ತು ದಿನಗಳು","ex.petrol":"⛽ ಪ್ರತಿ km ಗೆ ಪೆಟ್ರೋಲ್","ex.recipe":"🍽️ ಹೆಚ್ಚು ಜನರಿಗೆ ಅಡುಗೆ",
  "pencils.ua":"ಪೆನ್ಸಿಲ್‌ಗಳು","pencils.uv":"","workers.ua":"ಕಾರ್ಮಿಕರು","workers.uv":"ದಿನಗಳು","petrol.ua":"L","petrol.uv":"km","recipe.ua":"ಜನರು","recipe.uv":"g",
  "v.known":"ತಿಳಿದದ್ದು","v.one":"ಒಂದು ಘಟಕ","v.ans":"ಕೇಳಿದ್ದು","v.mode":"ಬಗೆ",
  "m.d":"ನೇರ (ಹೆಚ್ಚು → ಹೆಚ್ಚು)","m.i":"ವಿಲೋಮ (ಹೆಚ್ಚು → ಕಡಿಮೆ)",
  "t1.d":"ಮೊದಲು ಒಂದು ಘಟಕ: {a} {ua} → {v} {uv}, ಆದ್ದರಿಂದ 1 → {v} ÷ {a} = {u} {uv}.",
  "t1.i":"ಮೊದಲು ಒಂದು ಘಟಕ: {a} {ua} → {v} {uv}, ಆದ್ದರಿಂದ ಒಬ್ಬರೇ → {v} × {a} = {u} {uv}.",
  "t2.d":"ನಂತರ ಗುಣಿಸಿ: {b} → {u} × {b} = {y} {uv}. ಎರಡರಷ್ಟು ಘಟಕ, ಎರಡರಷ್ಟು ಮೌಲ್ಯ.",
  "t2.i":"ನಂತರ ಭಾಗಿಸಿ: {b} → {u} ÷ {b} = {y} {uv}. ಎರಡರಷ್ಟು ಘಟಕ, ಅರ್ಧ ಮೌಲ್ಯ.",
  "t3":"ಕೇಳಿ: {c} {ua} ಆದರೆ ಎಷ್ಟು? (ಉತ್ತರ: {yc} {uv}.)",
  "t4.pencils":"ಅಂಗಡಿಗಳು ಘಟಕ ಬೆಲೆಯನ್ನು (ಒಂದರ ಬೆಲೆ) ತೋರಿಸುತ್ತವೆ, ಇದರಿಂದ ಬೇರೆ ಬೇರೆ ಗಾತ್ರದ ಪೊಟ್ಟಣಗಳನ್ನು ಬೇಗ ಹೋಲಿಸಬಹುದು.",
  "t4.workers":"ಹೆಚ್ಚು ಕಾರ್ಮಿಕರು ಬೇಗ ಮುಗಿಸುತ್ತಾರೆ: ಇದು ವಿಲೋಮ ಸಮಾನುಪಾತ, ಆದ್ದರಿಂದ ಒಬ್ಬನೇ ಕಾರ್ಮಿಕ ಹೆಚ್ಚು ದಿನ ತೆಗೆದುಕೊಳ್ಳುತ್ತಾನೆ.",
  "t4.petrol":"ಮೈಲೇಜ್ ಅನ್ನು ಲೀಟರ್‌ಗೆ km ನಲ್ಲಿ ಹೇಳುತ್ತಾರೆ: ಅದೇ ಒಂದು ಘಟಕದ ಮೌಲ್ಯ.",
  "t4.recipe":"ಅಡುಗೆಯವರು ಹೀಗೆಯೇ ಪ್ರಮಾಣ ಹೆಚ್ಚಿಸುತ್ತಾರೆ: ಒಬ್ಬರಿಗೆ ಎಷ್ಟು, ನಂತರ ಅತಿಥಿಗಳ ಸಂಖ್ಯೆಯಿಂದ ಗುಣಿಸುವುದು.",
  "q1":"ಫಲಕದಲ್ಲಿ: {a} {ua} → {v} {uv}. ಏಕಮಾನ ವಿಧಾನದಿಂದ {b} {ua} ಗೆ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s.one":"ಒಂದು ಘಟಕ: {w}","s.scale":"ಕೇಳಿದ ಪ್ರಮಾಣ: {w}",
  "q2":"{n} ನೋಟ್‌ಬುಕ್‌ಗಳ ಬೆಲೆ {c}. {m} ನೋಟ್‌ಬುಕ್‌ಗಳ ಬೆಲೆ ಎಷ್ಟು?","a2":"ಬೆಲೆ = {y}",
  "q3":"{w} ಕಾರ್ಮಿಕರು ಒಂದು ಶಾಲೆಗೆ {d} ದಿನಗಳಲ್ಲಿ ಬಣ್ಣ ಹಚ್ಚುತ್ತಾರೆ. {m} ಕಾರ್ಮಿಕರಿಗೆ ಎಷ್ಟು ದಿನ?","a3":"{y} ದಿನಗಳು",
  "q4":"ಒಂದು ಕಾರು {l} L ಪೆಟ್ರೋಲ್‌ನಲ್ಲಿ {k} km ಹೋಗುತ್ತದೆ. {m} L ನಲ್ಲಿ ಎಷ್ಟು ದೂರ ಹೋಗುತ್ತದೆ?","a4":"{y} km",
  "c.known":"ತಿಳಿದದ್ದು","c.one":"ಒಂದು","c.ask":"ಕೇಳಿದ್ದು"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; uw = route boost; inv = inverse proportion (more → less)
kw:{
  en:{law:["unitary","value of one","cost of one","price of one","unit price"],
    ex:{walk:["walks", "walking", "unit rate with fractions"],town:["population density", "people per km", "town of", "per square kilomet"],pencils:["pencils","pencil","pens","notebooks"],workers:["workers","worker","labourers"],petrol:["petrol","diesel","mileage","km on"],recipe:["recipe","flour","guests"]},
    param:{b:["number"]},
    uw:["unit rate", "population density", "people per km","unitary","cost of one","price of one","value of one","unit price","cost of 1 "],inv:["workers","worker","labourers","men take","pipes"]},
  es:{law:["método unitario","reducción a la unidad","valor de uno","precio de uno","precio unitario"],
    ex:{walk:["anda ", "andando", "a pie"],town:["densidad de población", "habitantes por km", "personas por km"],pencils:["lápices","lápiz","cuadernos"],workers:["obreros","trabajadores"],petrol:["gasolina","rendimiento"],recipe:["receta","harina"]},
    param:{b:["cantidad nueva"]},
    uw:["tasa unitaria", "densidad de población","método unitario","reducción a la unidad","precio de uno","valor de uno","precio unitario"],inv:["obreros","trabajadores"]},
  hi:{law:["ऐकिक","एक का मूल्य","इकाई मूल्य"],
    ex:{walk:["पैदल", "किमी चल"],town:["जनसंख्या घनत्व", "प्रति वर्ग किमी", "प्रति km²"],pencils:["पेंसिल","कॉपी"],workers:["मज़दूर","मजदूर","कारीगर"],petrol:["पेट्रोल","डीज़ल","डीजल","माइलेज"],recipe:["व्यंजन","आटा","मेहमान"]},
    param:{b:["नई मात्रा"]},
    uw:["इकाई दर", "जनसंख्या घनत्व","ऐकिक","एक का मूल्य","इकाई मूल्य"],inv:["मज़दूर","मजदूर","कारीगर"]},
  te:{law:["ఏకవస్తు","ఒక్కదాని విలువ","ఒక్కదాని ధర","యూనిట్ ధర"],
    ex:{walk:["నడుస్తా", "కి.మీ. నడ"],town:["జనసాంద్రత", "జనాభా సాంద్రత", "చదరపు కి.మీ.కు"],pencils:["పెన్సిళ్ల","పెన్సిల్","నోట్‌బుక్"],workers:["కూలీలు","కార్మికులు","పనివారు"],petrol:["పెట్రోల్","డీజిల్","మైలేజ్"],recipe:["వంటకం","పిండి","అతిథులు"]},
    param:{b:["కొత్త పరిమాణం"]},
    uw:["యూనిట్ రేటు", "జనసాంద్రత", "జనాభా సాంద్రత","ఏకవస్తు","ఒక్కదాని ధర","ఒక్కదాని విలువ"],inv:["కూలీలు","కార్మికులు","పనివారు"]},
  ta:{law:["ஓரலகு","ஒன்றின் விலை","ஒன்றின் மதிப்பு","அலகு விலை"],
    ex:{walk:["நடக்கிறா", "கி.மீ. நட"],town:["மக்கள் அடர்த்தி", "மக்கள்தொகை அடர்த்தி", "சதுர கி.மீ.க்கு"],pencils:["பென்சில்","நோட்டுப் புத்தக"],workers:["தொழிலாளர்","வேலையாட்கள்"],petrol:["பெட்ரோல்","டீசல்","மைலேஜ்"],recipe:["சமையல் குறிப்பு","மாவு","விருந்தினர்"]},
    param:{b:["புதிய அளவு"]},
    uw:["அலகு வீதம்", "மக்கள் அடர்த்தி", "மக்கள்தொகை அடர்த்தி","ஓரலகு","ஒன்றின் விலை","ஒன்றின் மதிப்பு"],inv:["தொழிலாளர்","வேலையாட்கள்"]},
  kn:{law:["ಏಕಮಾನ","ಒಂದರ ಬೆಲೆ","ಒಂದರ ಮೌಲ್ಯ","ಘಟಕ ಬೆಲೆ"],
    ex:{walk:["ನಡೆಯುತ್ತಾ", "ಕಿ.ಮೀ. ನಡೆ"],town:["ಜನಸಾಂದ್ರತೆ", "ಜನಸಂಖ್ಯಾ ಸಾಂದ್ರತೆ", "ಚದರ ಕಿ.ಮೀ.ಗೆ"],pencils:["ಪೆನ್ಸಿಲ್","ನೋಟ್‌ಬುಕ್"],workers:["ಕಾರ್ಮಿಕ","ಕೆಲಸಗಾರ"],petrol:["ಪೆಟ್ರೋಲ್","ಡೀಸೆಲ್","ಮೈಲೇಜ್"],recipe:["ಅಡುಗೆ","ಹಿಟ್ಟು","ಅತಿಥಿ"]},
    param:{b:["ಹೊಸ ಪ್ರಮಾಣ"]},
    uw:["ಏಕಮಾನ ದರ", "ಜನಸಾಂದ್ರತೆ", "ಜನಸಂಖ್ಯಾ ಸಾಂದ್ರತೆ","ಏಕಮಾನ","ಒಂದರ ಬೆಲೆ","ಒಂದರ ಮೌಲ್ಯ"],inv:["ಕಾರ್ಮಿಕ","ಕೆಲಸಗಾರ"]}
}
});
})(window.TB);
