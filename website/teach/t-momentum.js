// Conservation of Momentum — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='momentum', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const C1='#ff8a3d', C2='#7c8cff';   // body 1 and body 2 (same colours in both themes)
TB.topic({
id:ID, subj:'phy', ord:7, short:"m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂",
hint:["mass","speed"],   // unit kinds in a prompt that point here (shared number parser: mass, force, speed, angle, volt, ohm, amp, pressure, volume, length)
formula:'v₂ = (m₁u₁ + m₂u₂ − m₁v₁) ÷ m₂',
fsubRaw:'m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂',
params:{ m1:{l:'p.m1',u:'kg',min:0.001,max:50000,step:0.001,kind:'mass'}, u1:{l:'p.u1',u:'m/s',min:-25,max:25,step:0.05,kind:'speed'},
         m2:{l:'p.m2',u:'kg',min:0.001,max:50000,step:0.001,kind:'mass'}, u2:{l:'p.u2',u:'m/s',min:-25,max:25,step:0.05,kind:'speed'},
         v1:{l:'p.v1',u:'m/s',min:-25,max:25,step:0.05,kind:'speed'} },
examples:[   // mode: how a prompt's speeds are read (stick = they couple, hit = body 1 hits body 2 at rest, apart = both start at rest)
  {id:'wagons',set:{m1:30000,u1:2,m2:10000,u2:0,v1:1.5},mode:'stick'},
  {id:'carrom',set:{m1:0.015,u1:2,m2:0.005,u2:0,v1:1},mode:'hit'},
  {id:'cannon',set:{m1:0.1,u1:0,m2:2,u2:0,v1:10},mode:'apart'},
  {id:'skaters',set:{m1:40,u1:0,m2:60,u2:0,v1:1.5},mode:'apart'}
],
calc(p){ const p1=p.m1*p.u1, p2=p.m2*p.u2, P=p1+p2, q1=p.m1*p.v1, v2=(P-q1)/p.m2, q2=p.m2*v2;
  const Kb=0.5*p.m1*p.u1*p.u1+0.5*p.m2*p.u2*p.u2, Ka=0.5*p.m1*p.v1*p.v1+0.5*p.m2*v2*v2; return {p1,p2,P,q1,v2,q2,Kb,Ka,dK:Ka-Kb}; },
vals(p,r,ex){ const b1=tx(ex.id+'.b1'), b2=tx(ex.id+'.b2');
  return [[tx('v.pb'),fmt(r.P)+' kg·m/s'],[b1+': m₁v₁',fmt(r.q1)+' kg·m/s'],[b2+': v₂',fmt(r.v2)+' m/s'],[b2+': m₂v₂',fmt(r.q2)+' kg·m/s'],[tx('v.pa'),fmt(r.q1+r.q2)+' kg·m/s'],[tx('v.Kb'),fmt(r.Kb)+' J'],[tx('v.Ka'),fmt(r.Ka)+' J']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const b1=tx(ex.id+'.b1'), b2=tx(ex.id+'.b2'), f=fmt, pr=s=>+String(s).replace(/,/g,''), eq=(x,s)=>Math.abs(x-pr(s))<=Math.abs(pr(s))*1e-9+1e-9?'=':'≈', out=[], S=(k,v)=>tx('sw.'+k,v), id=['wagons','carrom','cannon','skaters'].includes(ex.id)?ex.id:'wagons';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); body names come from the topic's *.b1 / *.b2 keys.
  const neg=s=>String(s).replace(/^-/,'−'), mul=(m,v)=>`${f(m)} × ${v<0?'('+neg(f(v))+')':f(v)}`;
  out.push(S('ex_'+id,{m1:f(p.m1),u1:f(p.u1),m2:f(p.m2)})+' '+S('units'));
  out.push(S('idea'));
  out.push(S('before',{a:mul(p.m1,p.u1),b:mul(p.m2,p.u2),e:eq(pr(f(p.m1*p.u1))+pr(f(p.m2*p.u2)),f(r.P)),p:neg(f(r.P))})+(Math.abs(r.P)<1e-9?' '+S('zero'):''));
  out.push(S(r.v2<0?'afterL':'after',{b1,b2c:b2[0].toUpperCase()+b2.slice(1),a:mul(p.m1,p.v1),e1:eq(pr(f(p.m1))*p.v1,f(r.q1)),q1:neg(f(r.q1)),p:neg(f(r.P)),q1b:r.q1<0?'('+neg(f(r.q1))+')':f(r.q1),e2:eq(pr(f(r.P))-pr(f(r.q1)),f(r.q2)),q2:neg(f(r.q2)),m2:f(p.m2),e3:eq(pr(f(r.q2))/p.m2,f(r.v2)),v2:neg(f(r.v2))}));
  const push=ex.id==='cannon'||ex.id==='skaters', rel=r.dK/Math.max(r.Kb,r.Ka,1e-12);
  if(!push&&rel>0.01) out.push(S('noE',{kb:f(r.Kb),ka:f(r.Ka)}));
  else if(!push&&p.u1>0&&p.v1>r.v2+0.01) out.push(S('noPass',{b1,b2}));
  else out.push(push&&p.u1===0&&p.u2===0?S(ex.id==='cannon'?'stillC':'stillP',{p:neg(f(r.P))})
    :Math.abs(p.v1-r.v2)<0.01?S('together'):S('kept'));
  out.push(S('try',{b2}));
  return out; },
talk(p,r,ex){ const k=Math.max(r.Kb,r.Ka,1e-12), rel=r.dK/k;
  return [tx('t1',{m1:fmt(p.m1),u1:fmt(p.u1),m2:fmt(p.m2),u2:fmt(p.u2),P:fmt(r.P)}),
    tx('t2',{m1:fmt(p.m1),v1:fmt(p.v1),m2:fmt(p.m2),P:fmt(r.P),v2:fmt(r.v2)}),
    Math.abs(rel)<0.01?tx('t3e',{K:fmt(r.Kb)}):rel<0?(Math.abs(p.v1-r.v2)<0.01?tx('t3s',{Kb:fmt(r.Kb),Ka:fmt(r.Ka)}):tx('t3l',{Kb:fmt(r.Kb),Ka:fmt(r.Ka),d:fmt(-r.dK)})):tx('t3g',{Kb:fmt(r.Kb),Ka:fmt(r.Ka)}),
    tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, tc=2, tt=done?4.6:t%6.5, id=ex.id, yb=250;
  sky(c,W,H);
  // ground / board for each example
  if(id==='wagons'){ c.fillStyle='#8d6e63'; c.fillRect(0,yb+14,W,40); c.fillStyle='#5d4037'; for(let x=10;x<W;x+=34) c.fillRect(x,yb+10,16,8); c.fillStyle='#9e9e9e'; c.fillRect(0,yb+6,W,5); }
  else if(id==='carrom'){ c.fillStyle='#5d4037'; c.fillRect(120,40,720,240); c.fillStyle='#f3d9a4'; c.fillRect(140,60,680,200); c.strokeStyle='#b71c1c'; c.lineWidth=2; c.strokeRect(170,90,620,140); c.fillStyle='#212121'; [[152,72],[808,72],[152,248],[808,248]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,13,0,7); c.fill(); }); }
  else if(id==='cannon'){ c.fillStyle='#7cb342'; c.fillRect(0,yb+12,W,60); }
  else { c.fillStyle='#e3f2fd'; c.fillRect(0,yb-6,W,70); c.strokeStyle='#90caf9'; c.lineWidth=2; for(let x=0;x<W;x+=90){ c.beginPath(); c.moveTo(x,yb+40); c.lineTo(x+60,yb+20); c.stroke(); } }
  // sizes grow a little with mass; body 1 starts on the left when it catches up (u₁ > u₂), else on the right
  const s1=clamp(Math.cbrt(p.m1/ex.set.m1),0.6,1.5), s2=clamp(Math.cbrt(p.m2/ex.set.m2),0.6,1.5);
  const hw={wagons:[75,75],carrom:[20,13],cannon:[9,62],skaters:[18,18]}[id], w1=hw[0]*s1, w2=hw[1]*s2;
  const right=p.u1<p.u2||(p.u1===p.u2&&p.v1>r.v2), sg=right?1:-1, xc=480;
  const vmax=Math.max(Math.abs(p.u1),Math.abs(p.u2),Math.abs(p.v1),Math.abs(r.v2),0.01), sc=150/(vmax*2.6);
  const pos=(x0,u,v)=>clamp(x0+(tt<tc?u:v)*(tt-tc)*sc,40,920);
  const x1=pos(xc+sg*w1,p.u1,p.v1), x2=pos(xc-sg*w2,p.u2,r.v2), after=tt>=tc;
  const body=(k,x,s)=>{ const col=k===1?C1:C2;
    if(id==='wagons'){ const w=150*s; c.fillStyle=col; rr(c,x-w/2,yb-72,w,62,6); c.fill(); c.fillStyle='rgba(0,0,0,0.25)'; c.fillRect(x-w/2+8,yb-62,w-16,10); c.fillStyle='#263238'; [-w/3,w/3].forEach(d=>{ c.beginPath(); c.arc(x+d,yb-4,11,0,7); c.fill(); }); }
    else if(id==='carrom'){ c.fillStyle=k===1?'#fafafa':'#3e2723'; c.strokeStyle=col; c.lineWidth=4; c.beginPath(); c.arc(x,160,(k===1?20:13)*s,0,7); c.fill(); c.stroke(); }
    else if(id==='cannon'){ if(k===1){ c.fillStyle='#37474f'; c.beginPath(); c.arc(x,yb-46,9*s,0,7); c.fill(); c.strokeStyle=col; c.lineWidth=3; c.stroke(); }
      else { const d=-sg; c.save(); c.translate(x,yb-30); c.fillStyle='#455a64'; c.save(); c.rotate(d>0?-0.25:0.25+Math.PI); rr(c,-10,-14,70*s,28,10); c.restore(); c.fill(); c.restore();
        c.fillStyle='#6d4c41'; c.beginPath(); c.arc(x,yb-10,20*s,0,7); c.fill(); c.strokeStyle=col; c.lineWidth=4; c.stroke(); } }
    else person(c,x,yb+20,1.1*s,col);
  };
  body(2,x2,s2); body(1,x1,s1);
  // flash at the moment of contact
  if(!done&&Math.abs(tt-tc)<0.25){ c.fillStyle='rgba(255,214,0,'+(0.8-3*Math.abs(tt-tc)).toFixed(2)+')'; c.beginPath(); c.arc(xc,yb-40,30,0,7); c.fill(); }
  // velocity arrows and names above the bodies (final numbers always shown)
  const top=id==='carrom'?96:id==='skaters'?84:yb-110, va=(x,v,col,txt,dy)=>{ const L=Math.abs(v)<1e-9?0:clamp(Math.abs(v)*sc*0.9,14,110)*Math.sign(v); if(L) arrow(c,x,top+dy,x+L,top+dy,col,null,4); label(c,txt,x,top+dy-20,col,15); };
  const b1=tx(id+'.b1'), b2=tx(id+'.b2');
  va(x1,after?p.v1:p.u1,C1,b1+': '+(after?'v₁ = '+fmt(p.v1):'u₁ = '+fmt(p.u1))+' m/s',0);
  va(x2,after?r.v2:p.u2,C2,b2+': '+(after?'v₂ = '+fmt(r.v2):'u₂ = '+fmt(p.u2))+' m/s',-46);
  // momentum bars: before and after (each body, and the total)
  const all=[r.p1,r.p2,r.q1,r.q2,r.P].map(Math.abs), big=Math.max(...all,1e-12), bs=230/big, x0=330;
  c.fillStyle=THEME.panel; rr(c,10,312,604,218,12); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(x0,322); c.lineTo(x0,520); c.stroke();
  const grow=done?1:clamp((tt-tc)/1,0,1), row=(y,a,b,txt,k)=>{ label(c,txt,20,y+8,THEME.ink,15,'left');
    [[a,C1,y-6],[b,C2,y+14]].forEach(([v,col,yy])=>{ const L=v*bs*k; c.fillStyle=col; c.fillRect(Math.min(x0,x0+L),yy-7,Math.abs(L),14); });
    const T=(a+b)*bs*k; c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.moveTo(x0+T,y-18); c.lineTo(x0+T,y+26); c.stroke();
    label(c,'Σ = '+fmt(a+b)+' kg·m/s',clamp(x0+T,170,470),y+40,THEME.gold,14); };
  row(350,r.p1,r.p2,tx('c.before'),1); row(452,r.q1,r.q2,tx('c.after'),grow);
  readout(c,['m₁ = '+fmt(p.m1)+' kg · m₂ = '+fmt(p.m2)+' kg','m₁u₁ + m₂u₂ = '+fmt(r.P),'m₁v₁ + m₂v₂ = '+fmt(r.q1+r.q2),'v₂ = '+fmt(r.v2)+' m/s','KE: '+fmt(r.Kb)+' → '+fmt(r.Ka)+' J'],630,318);
},
problems(p,r,ex){
  const b1=tx(ex.id+'.b1'), b2=tx(ex.id+'.b2');
  const cur={from:true,q:tx('q1',{b1,b2,m1:fmt(p.m1),u1:fmt(p.u1),m2:fmt(p.m2),u2:fmt(p.u2),v1:fmt(p.v1)}),
    steps:[tx('s1a',{m1:fmt(p.m1),u1:fmt(p.u1),m2:fmt(p.m2),u2:fmt(p.u2),P:fmt(r.P)}),`${fmt(p.m1)} × ${fmt(p.v1)} + ${fmt(p.m2)} × v₂ = ${fmt(r.P)}`,`v₂ = (${fmt(r.P)} − ${fmt(r.q1)}) ÷ ${fmt(p.m2)}`],ans:`v₂ = ${fmt(r.v2)} m/s`};
  const m1=pick([20000,30000,40000]), m2=pick([10000,20000]), u=pick([1,2,3]);
  const q2={q:tx('q2',{m1,m2,u}),steps:['m₁u₁ = (m₁ + m₂) v',`${m1} × ${u} = ${m1+m2} × v`],ans:`v = ${fmt(m1*u/(m1+m2))} m/s`};
  const M=pick([2,4,5]), m=pick([0.05,0.1,0.2]), v=pick([10,20,25]);
  const q3={q:tx('q3',{M,m,v}),steps:[tx('s0'),`0 = ${m} × ${v} + ${M} × V`,`V = −${fmt(m*v)} ÷ ${M}`],ans:tx('a3',{V:fmt(-m*v/M)})};
  const a=pick([30,40,50]), b=pick([60,75,80]), va=pick([1.5,2,3]);
  const q4={q:tx('q4',{a,b,v:va}),steps:[tx('s0'),`0 = ${a} × ${va} + ${b} × v₂`,`v₂ = −${fmt(a*va)} ÷ ${b}`],ans:tx('a4',{v:fmt(-a*va/b)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const ex=x.ex;
  // masses in the order they are named (grams in Indian languages are read here)
  const ms=nums.filter(n=>n.kind==='mass').map(n=>({v:n.v*n.f,at:n.at}));
  const re=/(\d+(?:\.\d+)?)\s*(ग्राम|గ్రాము|గ్రాం|கிராம்|ಗ್ರಾಂ|gramos)/g; let mm;
  while((mm=re.exec(q))){ const n=nums.find(n=>!n.kind&&n.v===+mm[1]); if(n){ n.kind='used'; ms.push({v:n.v/1000,at:n.at}); } }
  ms.sort((a,b)=>a.at-b.at); const uniq=[]; ms.forEach(o=>{ if(!uniq.some(u=>u.v===o.v)) uniq.push(o.v); });
  if(ex.id==='cannon'&&uniq.length>=2){ setP('m1',Math.min(uniq[0],uniq[1])); setP('m2',Math.max(uniq[0],uniq[1])); }
  else { if(uniq[0]!=null) setP('m1',uniq[0]); if(uniq[1]!=null) setP('m2',uniq[1]); }
  const vs=x.byKind('speed').map(n=>n.v*n.f);
  if(ex.mode==='apart'){ if(vs[0]!=null) setP('v1',vs[0]); }
  else if(ex.mode==='hit'){ if(vs[0]!=null) setP('u1',vs[0]); if(vs[1]!=null) setP('v1',vs[1]); }
  else { if(vs[0]!=null) setP('u1',vs[0]); if(vs[1]!=null) setP('u2',vs[1]); const P=x.p.m1*x.p.u1+x.p.m2*x.p.u2, v=P/(x.p.m1+x.p.m2); setP('v1',v,tx('und.stick',{v:fmt(v)})); }
},
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","two railway wagons: 30000 kg at 2 m/s couples with a 10000 kg wagon at rest","wagons",{"m1":30000,"u1":2,"m2":10000,"u2":0,"v1":1.5}],
  ["en","carrom striker of 15 g at 2 m/s hits a 5 g coin and slows to 1 m/s","carrom",{"m1":0.015,"u1":2,"m2":0.005,"v1":1}],
  ["en","a 2 kg toy cannon fires a 0.1 kg ball at 10 m/s, find the recoil","cannon",{"m1":0.1,"m2":2,"v1":10}],
  ["en","two ice skaters push apart: 40 kg and 60 kg, the 40 kg one moves at 1.5 m/s","skaters",{"m1":40,"m2":60,"v1":1.5}],
  ["es","dos vagones de tren: uno de 30000 kg a 2 m/s se acopla con otro de 10000 kg en reposo","wagons",{"m1":30000,"u1":2,"m2":10000,"v1":1.5}],
  ["hi","कैरम का 15 ग्राम का स्ट्राइकर 2 m/s से 5 ग्राम की गोटी से टकराया, फिर 1 m/s","carrom",{"m1":0.015,"u1":2,"m2":0.005,"v1":1}],
  ["te","2 కిలోల బొమ్మ ఫిరంగి 0.1 కిలోల గుండును 10 m/s వేగంతో పేల్చింది, వెనక్కి తన్నే వేగం?","cannon",{"m1":0.1,"m2":2,"v1":10}],
  ["ta","இரண்டு பனிச்சறுக்கு வீரர்கள் தள்ளிப் பிரிகிறார்கள்: 40 கிலோ, 60 கிலோ; 40 கிலோ வீரர் 1.5 m/s","skaters",{"m1":40,"m2":60,"v1":1.5}],
  ["kn","ರೈಲು ಬೋಗಿಗಳು: 30000 ಕಿಲೋ ಬೋಗಿ 2 m/s ನಲ್ಲಿ ನಿಂತಿರುವ 10000 ಕಿಲೋ ಬೋಗಿಗೆ ಜೋಡಿಸಿಕೊಳ್ಳುತ್ತದೆ","wagons",{"m1":30000,"u1":2,"m2":10000,"v1":1.5}]
],
// every string, by language; keys are written without the "momentum." prefix
i18n:{
 en:{
   "sw.ex_wagons":"A {m1} kg railway wagon rolls at {u1} m/s into a {m2} kg wagon and they couple together.","sw.ex_carrom":"A {m1} kg carrom striker at {u1} m/s hits a {m2} kg coin.","sw.ex_cannon":"A toy cannon ({m2} kg) fires a {m1} kg ball.","sw.ex_skaters":"Two skaters, {m1} kg and {m2} kg, push each other apart on ice.","sw.units":"(kg: kilograms; m/s: metres each second; a minus speed means moving left.)","sw.idea":"<b>Momentum</b> = mass × speed: how hard something is to stop. In a crash or a push, the <b>total momentum stays the same</b> before and after.","sw.before":"Before: {a} + {b} {e} <b>{p}</b> kg·m/s.","sw.zero":"Zero: nothing is moving yet.","sw.after":"After, {b1} has {a} {e1} {q1}. {b2c} gets the rest: {p} − {q1b} {e2} {q2}, so its speed is {q2} ÷ {m2} {e3} <b>{v2} m/s</b>.","sw.afterL":"After, {b1} has {a} {e1} {q1}. {b2c} gets the rest: {p} − {q1b} {e2} {q2}, so its speed is {q2} ÷ {m2} {e3} <b>{v2} m/s</b> (moving left).","sw.noE":"Careful: that would give the pair more movement energy than they had ({kb} J before, {ka} J after), with nothing pushing. That <b>cannot happen</b>; try a smaller \"velocity after\".","sw.noPass":"Careful: {b1} would end up faster than {b2} in front of it, as if it passed through it. That <b>cannot happen</b>.","sw.stillC":"They started still, so the total stays {p}: one goes forward and the other goes back. The energy came from the explosion.","sw.stillP":"They started still, so the total stays {p}: one goes forward and the other goes back. The energy came from the push.","sw.together":"They move off together. Some movement energy became sound and heat, but momentum is still the same.","sw.kept":"Some movement energy may turn into sound and heat, but momentum is always kept.","sw.try":"Try it: change the \"velocity after\" slider and watch {b2}'s speed change so the total stays the same.",
  "name":"Conservation of Momentum",
  "idea":"When bodies collide or push apart, the total momentum (mass × velocity) before equals the total momentum after, as long as no outside force acts.",
  "p.m1":"mass m₁","p.u1":"velocity before u₁","p.m2":"mass m₂","p.u2":"velocity before u₂","p.v1":"velocity after v₁",
  "ex.wagons":"🚃 Railway wagons coupling","ex.carrom":"🎯 Carrom striker and coin","ex.cannon":"💥 Toy cannon recoil","ex.skaters":"⛸️ Skaters pushing apart",
  "wagons.b1":"wagon 1","wagons.b2":"wagon 2","carrom.b1":"striker","carrom.b2":"coin","cannon.b1":"ball","cannon.b2":"cannon","skaters.b1":"skater 1","skaters.b2":"skater 2",
  "v.pb":"total momentum before","v.pa":"total momentum after","v.Kb":"kinetic energy before","v.Ka":"kinetic energy after",
  "t1":"Before: p = m₁u₁ + m₂u₂ = {m1} × {u1} + {m2} × {u2} = {P} kg·m/s.",
  "t2":"Momentum is kept, so after: {m1} × {v1} + {m2} × v₂ = {P}, which gives v₂ = {v2} m/s. A minus sign means it moves to the left.",
  "t3e":"Kinetic energy is the same before and after ({K} J): an elastic collision, like hard balls.",
  "t3s":"They move off together: kinetic energy drops from {Kb} J to {Ka} J. The rest becomes sound and heat, but momentum is still kept.",
  "t3l":"Kinetic energy before {Kb} J, after {Ka} J: {d} J turned into sound, heat and dents. Momentum is kept even so.",
  "t3g":"Kinetic energy rose from {Kb} J to {Ka} J: the extra came from a push, a spring or an explosion. Momentum is still kept.",
  "t4.wagons":"Ask: if the moving wagon were lighter, would the pair move off faster or slower? (Slower: less momentum shared by the same total mass.)",
  "t4.carrom":"The striker is heavier than a coin, so after the hit it keeps rolling forward while the coin shoots off faster. Ask: what if the striker were lighter than the coin?",
  "t4.cannon":"Both start at rest, so the total momentum stays 0: the ball's forward momentum is balanced by the cannon's backward recoil. Ask: why does a heavy cannon recoil only slowly?",
  "t4.skaters":"They start at rest (total momentum 0), so after the push they glide in opposite directions. Ask: who moves faster, the lighter or the heavier skater?",
  "q1":"On the board: the {b1} ({m1} kg) moves at {u1} m/s and the {b2} ({m2} kg) at {u2} m/s. After they meet, the {b1} moves at {v1} m/s. Find the velocity of the {b2}.",
  "s1a":"Momentum before = {m1} × {u1} + {m2} × {u2} = {P} kg·m/s",
  "q2":"A {m1} kg wagon moving at {u} m/s hits a {m2} kg wagon at rest, and they couple together. How fast do they move off?",
  "q3":"A {M} kg toy cannon at rest fires a {m} kg ball at {v} m/s. Find the recoil velocity of the cannon.",
  "s0":"Momentum before = 0 (everything at rest)",
  "a3":"V = {V} m/s (backwards)",
  "q4":"Two skaters stand at rest and push apart. The {a} kg skater moves off at {v} m/s. Find the velocity of the {b} kg skater.",
  "a4":"v₂ = {v} m/s (the opposite way)",
  "und.stick":"they couple → v₁ = v₂ = {v} m/s",
  "c.before":"before","c.after":"after"
 },
 es:{
   "sw.ex_wagons":"Un vagón de tren de {m1} kg rueda a {u1} m/s contra un vagón de {m2} kg y quedan enganchados.","sw.ex_carrom":"Un percutor de carrom de {m1} kg a {u1} m/s golpea una ficha de {m2} kg.","sw.ex_cannon":"Un cañón de juguete ({m2} kg) dispara una bola de {m1} kg.","sw.ex_skaters":"Dos patinadores, de {m1} kg y {m2} kg, se empujan para separarse sobre el hielo.","sw.units":"(kg: kilogramos; m/s: metros cada segundo; una velocidad negativa significa moverse hacia la izquierda.)","sw.idea":"<b>Cantidad de movimiento</b> = masa × velocidad: lo difícil que es detener algo. En un choque o un empujón, la <b>cantidad de movimiento total se mantiene</b> antes y después.","sw.before":"Antes: {a} + {b} {e} <b>{p}</b> kg·m/s.","sw.zero":"Cero: todavía no se mueve nada.","sw.after":"Después, {b1} tiene {a} {e1} {q1}. {b2c} se lleva el resto: {p} − {q1b} {e2} {q2}, así que su velocidad es {q2} ÷ {m2} {e3} <b>{v2} m/s</b>.","sw.afterL":"Después, {b1} tiene {a} {e1} {q1}. {b2c} se lleva el resto: {p} − {q1b} {e2} {q2}, así que su velocidad es {q2} ÷ {m2} {e3} <b>{v2} m/s</b> (hacia la izquierda).","sw.noE":"Cuidado: eso daría a la pareja más energía de movimiento de la que tenía ({kb} J antes, {ka} J después), sin que nada empuje. Eso <b>no puede pasar</b>; prueba una \"velocidad después\" más pequeña.","sw.noPass":"Cuidado: {b1} acabaría más rápido que {b2}, que va delante, como si lo atravesara. Eso <b>no puede pasar</b>.","sw.stillC":"Empezaron quietos, así que el total sigue siendo {p}: uno va hacia delante y el otro hacia atrás. La energía vino de la explosión.","sw.stillP":"Empezaron quietos, así que el total sigue siendo {p}: uno va hacia delante y el otro hacia atrás. La energía vino del empujón.","sw.together":"Se alejan juntos. Parte de la energía de movimiento se convirtió en sonido y calor, pero la cantidad de movimiento sigue igual.","sw.kept":"Parte de la energía de movimiento puede convertirse en sonido y calor, pero la cantidad de movimiento siempre se conserva.","sw.try":"Pruébalo: cambia el control \"velocidad después\" y mira cómo cambia la velocidad de {b2} para que el total siga igual.",
  "name":"Conservación del momento lineal",
  "idea":"Cuando dos cuerpos chocan o se separan empujándose, el momento total (masa × velocidad) antes es igual al momento total después, si no actúa ninguna fuerza externa.",
  "p.m1":"masa m₁","p.u1":"velocidad antes u₁","p.m2":"masa m₂","p.u2":"velocidad antes u₂","p.v1":"velocidad después v₁",
  "ex.wagons":"🚃 Vagones de tren que se acoplan","ex.carrom":"🎯 Ficha lanzadora y ficha de carrom","ex.cannon":"💥 Retroceso de un cañón de juguete","ex.skaters":"⛸️ Patinadores que se empujan",
  "wagons.b1":"vagón 1","wagons.b2":"vagón 2","carrom.b1":"lanzadora","carrom.b2":"ficha","cannon.b1":"bola","cannon.b2":"cañón","skaters.b1":"patinador 1","skaters.b2":"patinador 2",
  "v.pb":"momento total antes","v.pa":"momento total después","v.Kb":"energía cinética antes","v.Ka":"energía cinética después",
  "t1":"Antes: p = m₁u₁ + m₂u₂ = {m1} × {u1} + {m2} × {u2} = {P} kg·m/s.",
  "t2":"El momento se conserva, así que después: {m1} × {v1} + {m2} × v₂ = {P}, de donde v₂ = {v2} m/s. Un signo menos indica que va hacia la izquierda.",
  "t3e":"La energía cinética es la misma antes y después ({K} J): un choque elástico, como entre bolas duras.",
  "t3s":"Siguen juntos: la energía cinética baja de {Kb} J a {Ka} J. El resto se convierte en sonido y calor, pero el momento se conserva.",
  "t3l":"Energía cinética antes {Kb} J, después {Ka} J: {d} J se convirtieron en sonido, calor y abolladuras. Aun así, el momento se conserva.",
  "t3g":"La energía cinética subió de {Kb} J a {Ka} J: lo extra vino de un empujón, un resorte o una explosión. El momento se sigue conservando.",
  "t4.wagons":"Pregunta: si el vagón en movimiento fuera más ligero, ¿el par se movería más rápido o más lento? (Más lento: menos momento para la misma masa total.)",
  "t4.carrom":"La lanzadora pesa más que una ficha: tras el golpe sigue hacia delante y la ficha sale más rápido. Pregunta: ¿y si la lanzadora pesara menos que la ficha?",
  "t4.cannon":"Ambos parten del reposo, así que el momento total sigue siendo 0: el momento de la bola hacia delante se compensa con el retroceso del cañón. Pregunta: ¿por qué un cañón pesado retrocede despacio?",
  "t4.skaters":"Parten del reposo (momento total 0), así que tras el empujón se deslizan en sentidos opuestos. Pregunta: ¿quién va más rápido, el más ligero o el más pesado?",
  "q1":"En la pizarra: {b1} ({m1} kg) va a {u1} m/s y {b2} ({m2} kg) a {u2} m/s. Después de encontrarse, {b1} va a {v1} m/s. Halla la velocidad de {b2}.",
  "s1a":"Momento antes = {m1} × {u1} + {m2} × {u2} = {P} kg·m/s",
  "q2":"Un vagón de {m1} kg a {u} m/s choca con otro de {m2} kg en reposo y quedan acoplados. ¿A qué velocidad se mueven?",
  "q3":"Un cañón de juguete de {M} kg en reposo dispara una bola de {m} kg a {v} m/s. Halla la velocidad de retroceso del cañón.",
  "s0":"Momento antes = 0 (todo en reposo)",
  "a3":"V = {V} m/s (hacia atrás)",
  "q4":"Dos patinadores en reposo se empujan. El de {a} kg sale a {v} m/s. Halla la velocidad del de {b} kg.",
  "a4":"v₂ = {v} m/s (en sentido contrario)",
  "und.stick":"quedan acoplados → v₁ = v₂ = {v} m/s",
  "c.before":"antes","c.after":"después"
 },
 hi:{
   "sw.ex_wagons":"{m1} kg का रेल डिब्बा {u1} m/s से {m2} kg के डिब्बे से टकराता है और दोनों जुड़ जाते हैं।","sw.ex_carrom":"{u1} m/s से चलता {m1} kg का कैरम स्ट्राइकर {m2} kg की गोटी से टकराता है।","sw.ex_cannon":"एक खिलौना तोप ({m2} kg) {m1} kg का गोला दागती है।","sw.ex_skaters":"दो स्केटर, {m1} kg और {m2} kg, बर्फ़ पर एक-दूसरे को धकेलकर अलग होते हैं।","sw.units":"(kg: किलोग्राम; m/s: हर सेकंड इतने मीटर; ऋण वेग का मतलब बाईं ओर चलना।)","sw.idea":"<b>संवेग</b> = द्रव्यमान × वेग: किसी चीज़ को रोकना कितना कठिन है। टक्कर या धक्के में <b>कुल संवेग पहले और बाद में एक जैसा रहता है</b>।","sw.before":"पहले: {a} + {b} {e} <b>{p}</b> kg·m/s।","sw.zero":"शून्य: अभी कुछ भी नहीं चल रहा।","sw.after":"बाद में {b1} के पास {a} {e1} {q1} है। बाकी {b2c} को मिलता है: {p} − {q1b} {e2} {q2}, इसलिए उसका वेग {q2} ÷ {m2} {e3} <b>{v2} m/s</b> है।","sw.afterL":"बाद में {b1} के पास {a} {e1} {q1} है। बाकी {b2c} को मिलता है: {p} − {q1b} {e2} {q2}, इसलिए उसका वेग {q2} ÷ {m2} {e3} <b>{v2} m/s</b> है (बाईं ओर चलते हुए)।","sw.noE":"सावधान: इससे जोड़ी को पहले से ज़्यादा गति ऊर्जा मिल जाती ({kb} J पहले, {ka} J बाद में), जबकि कुछ धकेल नहीं रहा। ऐसा <b>नहीं हो सकता</b>; \"बाद का वेग\" छोटा करके देखो।","sw.noPass":"सावधान: {b1} अपने आगे वाले {b2} से तेज़ हो जाता, मानो उसके आर-पार निकल गया हो। ऐसा <b>नहीं हो सकता</b>।","sw.stillC":"वे स्थिर से शुरू हुए, इसलिए कुल {p} ही रहता है: एक आगे जाता है और दूसरा पीछे। ऊर्जा विस्फोट से आई।","sw.stillP":"वे स्थिर से शुरू हुए, इसलिए कुल {p} ही रहता है: एक आगे जाता है और दूसरा पीछे। ऊर्जा धक्के से आई।","sw.together":"वे साथ-साथ चल पड़ते हैं। कुछ गति ऊर्जा ध्वनि और ऊष्मा बन गई, पर संवेग फिर भी वही है।","sw.kept":"कुछ गति ऊर्जा ध्वनि और ऊष्मा बन सकती है, पर संवेग हमेशा बना रहता है।","sw.try":"करके देखो: \"बाद का वेग\" स्लाइडर बदलो और देखो कि कुल वही रखने के लिए {b2} का वेग बदलता है।",
  "name":"संवेग संरक्षण",
  "idea":"जब वस्तुएँ टकराती हैं या एक-दूसरे को धकेलकर अलग होती हैं, तो बाहरी बल न होने पर कुल संवेग (द्रव्यमान × वेग) पहले और बाद में बराबर रहता है।",
  "p.m1":"द्रव्यमान m₁","p.u1":"पहले का वेग u₁","p.m2":"द्रव्यमान m₂","p.u2":"पहले का वेग u₂","p.v1":"बाद का वेग v₁",
  "ex.wagons":"🚃 रेल के डिब्बों का जुड़ना","ex.carrom":"🎯 कैरम का स्ट्राइकर और गोटी","ex.cannon":"💥 खिलौना तोप का प्रतिक्षेप","ex.skaters":"⛸️ स्केटरों का एक-दूसरे को धकेलना",
  "wagons.b1":"डिब्बा 1","wagons.b2":"डिब्बा 2","carrom.b1":"स्ट्राइकर","carrom.b2":"गोटी","cannon.b1":"गोला","cannon.b2":"तोप","skaters.b1":"स्केटर 1","skaters.b2":"स्केटर 2",
  "v.pb":"पहले कुल संवेग","v.pa":"बाद में कुल संवेग","v.Kb":"पहले गतिज ऊर्जा","v.Ka":"बाद में गतिज ऊर्जा",
  "t1":"पहले: p = m₁u₁ + m₂u₂ = {m1} × {u1} + {m2} × {u2} = {P} kg·m/s।",
  "t2":"संवेग संरक्षित रहता है, इसलिए बाद में: {m1} × {v1} + {m2} × v₂ = {P}, जिससे v₂ = {v2} m/s। ऋण चिह्न का अर्थ है कि वह बाईं ओर चलती है।",
  "t3e":"गतिज ऊर्जा पहले और बाद में बराबर है ({K} J): कठोर गेंदों जैसी प्रत्यास्थ टक्कर।",
  "t3s":"दोनों साथ चल पड़ते हैं: गतिज ऊर्जा {Kb} J से घटकर {Ka} J रह जाती है। बाकी ध्वनि और ऊष्मा बनती है, पर संवेग संरक्षित रहता है।",
  "t3l":"गतिज ऊर्जा पहले {Kb} J, बाद में {Ka} J: {d} J ध्वनि, ऊष्मा और पिचकन में बदल गई। फिर भी संवेग संरक्षित रहता है।",
  "t3g":"गतिज ऊर्जा {Kb} J से बढ़कर {Ka} J हो गई: अतिरिक्त ऊर्जा धक्के, स्प्रिंग या विस्फोट से आई। संवेग फिर भी संरक्षित है।",
  "t4.wagons":"पूछिए: अगर चलता डिब्बा हल्का होता, तो जुड़ने के बाद दोनों तेज़ चलते या धीमे? (धीमे: उतने ही कुल द्रव्यमान में कम संवेग।)",
  "t4.carrom":"स्ट्राइकर गोटी से भारी होता है, इसलिए टक्कर के बाद वह आगे बढ़ता रहता है और गोटी तेज़ी से निकलती है। पूछिए: अगर स्ट्राइकर गोटी से हल्का होता तो?",
  "t4.cannon":"दोनों विराम में थे, इसलिए कुल संवेग 0 रहता है: गोले के आगे के संवेग को तोप का पीछे का प्रतिक्षेप संतुलित करता है। पूछिए: भारी तोप धीरे-धीरे पीछे क्यों हटती है?",
  "t4.skaters":"दोनों विराम में थे (कुल संवेग 0), इसलिए धक्के के बाद वे उल्टी दिशाओं में फिसलते हैं। पूछिए: हल्का स्केटर तेज़ चलेगा या भारी?",
  "q1":"बोर्ड पर: {b1} ({m1} kg) {u1} m/s से और {b2} ({m2} kg) {u2} m/s से चल रहे हैं। मिलने के बाद {b1} {v1} m/s से चलता है। {b2} का वेग ज्ञात कीजिए।",
  "s1a":"पहले संवेग = {m1} × {u1} + {m2} × {u2} = {P} kg·m/s",
  "q2":"{u} m/s से चलता {m1} kg का डिब्बा विराम में खड़े {m2} kg के डिब्बे से टकराकर जुड़ जाता है। दोनों किस वेग से चलेंगे?",
  "q3":"विराम में रखी {M} kg की खिलौना तोप {m} kg का गोला {v} m/s से दागती है। तोप का प्रतिक्षेप वेग ज्ञात कीजिए।",
  "s0":"पहले संवेग = 0 (सब विराम में)",
  "a3":"V = {V} m/s (पीछे की ओर)",
  "q4":"विराम में खड़े दो स्केटर एक-दूसरे को धकेलते हैं। {a} kg का स्केटर {v} m/s से चल पड़ता है। {b} kg वाले स्केटर का वेग ज्ञात कीजिए।",
  "a4":"v₂ = {v} m/s (उल्टी दिशा में)",
  "und.stick":"जुड़ जाते हैं → v₁ = v₂ = {v} m/s",
  "c.before":"पहले","c.after":"बाद में"
 },
 te:{
   "sw.ex_wagons":"{m1} kg రైలు పెట్టె {u1} m/s వేగంతో {m2} kg పెట్టెను ఢీకొని రెండూ జతకలుస్తాయి.","sw.ex_carrom":"{u1} m/s వేగంతో {m1} kg క్యారమ్ స్ట్రైకర్ {m2} kg కాయిన్‌ను కొడుతుంది.","sw.ex_cannon":"ఒక బొమ్మ ఫిరంగి ({m2} kg) {m1} kg గుండును పేలుస్తుంది.","sw.ex_skaters":"{m1} kg, {m2} kg ఉన్న ఇద్దరు స్కేటర్లు మంచుపై ఒకరినొకరు నెట్టుకుని విడిపోతారు.","sw.units":"(kg: కిలోగ్రాములు; m/s: ప్రతి సెకనుకు మీటర్లు; రుణ వేగం అంటే ఎడమవైపు కదలడం.)","sw.idea":"<b>ద్రవ్యవేగం</b> = ద్రవ్యరాశి × వేగం: దేన్నైనా ఆపడం ఎంత కష్టమో. ఢీకొన్నప్పుడు లేదా నెట్టినప్పుడు <b>మొత్తం ద్రవ్యవేగం ముందూ తర్వాతా ఒకేలా ఉంటుంది</b>.","sw.before":"ముందు: {a} + {b} {e} <b>{p}</b> kg·m/s.","sw.zero":"సున్నా: ఇంకా ఏదీ కదలడం లేదు.","sw.after":"తర్వాత {b1} వద్ద {a} {e1} {q1}. మిగతాది {b2c} పొందుతుంది: {p} − {q1b} {e2} {q2}, కాబట్టి దాని వేగం {q2} ÷ {m2} {e3} <b>{v2} m/s</b>.","sw.afterL":"తర్వాత {b1} వద్ద {a} {e1} {q1}. మిగతాది {b2c} పొందుతుంది: {p} − {q1b} {e2} {q2}, కాబట్టి దాని వేగం {q2} ÷ {m2} {e3} <b>{v2} m/s</b> (ఎడమవైపు కదులుతూ).","sw.noE":"జాగ్రత్త: ఏదీ నెట్టకుండానే ఆ జంటకు ముందు కంటే ఎక్కువ గతి శక్తి వస్తుంది ({kb} J ముందు, {ka} J తర్వాత). అలా <b>జరగదు</b>; \"తర్వాత వేగం\" తగ్గించి చూడు.","sw.noPass":"జాగ్రత్త: {b1} తన ముందున్న {b2} కంటే వేగంగా వెళ్తుంది, దాని గుండా దూసుకెళ్లినట్టు. అలా <b>జరగదు</b>.","sw.stillC":"అవి నిశ్చలంగా మొదలయ్యాయి, కాబట్టి మొత్తం {p} గానే ఉంటుంది: ఒకటి ముందుకు, మరొకటి వెనక్కి వెళ్తుంది. శక్తి పేలుడు నుంచి వచ్చింది.","sw.stillP":"వారు నిశ్చలంగా మొదలయ్యారు, కాబట్టి మొత్తం {p} గానే ఉంటుంది: ఒకరు ముందుకు, మరొకరు వెనక్కి వెళ్తారు. శక్తి నెట్టడం నుంచి వచ్చింది.","sw.together":"అవి కలిసి కదులుతాయి. కొంత గతి శక్తి ధ్వని, ఉష్ణంగా మారింది, కానీ ద్రవ్యవేగం అలాగే ఉంది.","sw.kept":"కొంత గతి శక్తి ధ్వని, ఉష్ణంగా మారవచ్చు, కానీ ద్రవ్యవేగం ఎప్పుడూ నిలిచి ఉంటుంది.","sw.try":"ప్రయత్నించు: \"తర్వాత వేగం\" స్లైడర్‌ను మార్చి, మొత్తం అలాగే ఉండేలా {b2} వేగం మారడం చూడు.",
  "name":"ద్రవ్యవేగ నిత్యత్వం",
  "idea":"వస్తువులు ఢీకొన్నప్పుడు లేదా ఒకదాన్నొకటి తోసుకొని విడిపోయినప్పుడు, బాహ్య బలం లేకపోతే మొత్తం ద్రవ్యవేగం (ద్రవ్యరాశి × వేగం) ముందు, తర్వాత సమానంగా ఉంటుంది.",
  "p.m1":"ద్రవ్యరాశి m₁","p.u1":"ముందు వేగం u₁","p.m2":"ద్రవ్యరాశి m₂","p.u2":"ముందు వేగం u₂","p.v1":"తర్వాత వేగం v₁",
  "ex.wagons":"🚃 రైలు పెట్టెలు జతకలవడం","ex.carrom":"🎯 క్యారమ్ స్ట్రైకర్, కాయిన్","ex.cannon":"💥 బొమ్మ ఫిరంగి వెనక్కి తన్నడం","ex.skaters":"⛸️ స్కేటర్లు తోసుకొని విడిపోవడం",
  "wagons.b1":"పెట్టె 1","wagons.b2":"పెట్టె 2","carrom.b1":"స్ట్రైకర్","carrom.b2":"కాయిన్","cannon.b1":"గుండు","cannon.b2":"ఫిరంగి","skaters.b1":"స్కేటర్ 1","skaters.b2":"స్కేటర్ 2",
  "v.pb":"ముందు మొత్తం ద్రవ్యవేగం","v.pa":"తర్వాత మొత్తం ద్రవ్యవేగం","v.Kb":"ముందు గతిజ శక్తి","v.Ka":"తర్వాత గతిజ శక్తి",
  "t1":"ముందు: p = m₁u₁ + m₂u₂ = {m1} × {u1} + {m2} × {u2} = {P} kg·m/s.",
  "t2":"ద్రవ్యవేగం నిత్యం, కాబట్టి తర్వాత: {m1} × {v1} + {m2} × v₂ = {P}, దీని నుండి v₂ = {v2} m/s. రుణ గుర్తు అంటే ఎడమ వైపు కదులుతుంది.",
  "t3e":"గతిజ శక్తి ముందు, తర్వాత సమానం ({K} J): గట్టి బంతుల్లాంటి స్థితిస్థాపక అభిఘాతం.",
  "t3s":"రెండూ కలిసి కదులుతాయి: గతిజ శక్తి {Kb} J నుండి {Ka} J కి తగ్గుతుంది. మిగతాది ధ్వని, ఉష్ణంగా మారుతుంది, కానీ ద్రవ్యవేగం నిత్యమే.",
  "t3l":"ముందు గతిజ శక్తి {Kb} J, తర్వాత {Ka} J: {d} J ధ్వని, ఉష్ణం, సొట్టలుగా మారింది. అయినా ద్రవ్యవేగం నిత్యమే.",
  "t3g":"గతిజ శక్తి {Kb} J నుండి {Ka} J కి పెరిగింది: అదనపు శక్తి తోపు, స్ప్రింగ్ లేదా విస్ఫోటనం నుండి వచ్చింది. ద్రవ్యవేగం నిత్యమే.",
  "t4.wagons":"అడగండి: కదిలే పెట్టె తేలికగా ఉంటే, జతకలిసిన తర్వాత రెండూ వేగంగా కదులుతాయా, నెమ్మదిగానా? (నెమ్మదిగా: అదే మొత్తం ద్రవ్యరాశికి తక్కువ ద్రవ్యవేగం.)",
  "t4.carrom":"స్ట్రైకర్ కాయిన్ కంటే బరువైనది, కాబట్టి ఢీకొన్న తర్వాత అది ముందుకే కదులుతుంది, కాయిన్ వేగంగా దూసుకెళ్తుంది. అడగండి: స్ట్రైకర్ కాయిన్ కంటే తేలికైతే?",
  "t4.cannon":"రెండూ నిశ్చల స్థితిలో మొదలవుతాయి, కాబట్టి మొత్తం ద్రవ్యవేగం 0 గానే ఉంటుంది: గుండు ముందుకు ద్రవ్యవేగాన్ని ఫిరంగి వెనక్కి తన్నడం సమతుల్యం చేస్తుంది. అడగండి: బరువైన ఫిరంగి ఎందుకు నెమ్మదిగా వెనక్కి వెళ్తుంది?",
  "t4.skaters":"నిశ్చల స్థితిలో మొదలవుతారు (మొత్తం ద్రవ్యవేగం 0), కాబట్టి తోసుకున్న తర్వాత వ్యతిరేక దిశల్లో జారుతారు. అడగండి: తేలికైనవారు వేగంగా వెళ్తారా, బరువైనవారా?",
  "q1":"బోర్డుపై: {b1} ({m1} kg) {u1} m/s తో, {b2} ({m2} kg) {u2} m/s తో కదులుతున్నాయి. కలిసిన తర్వాత {b1} {v1} m/s తో కదులుతుంది. {b2} వేగం కనుక్కోండి.",
  "s1a":"ముందు ద్రవ్యవేగం = {m1} × {u1} + {m2} × {u2} = {P} kg·m/s",
  "q2":"{u} m/s తో కదిలే {m1} kg పెట్టె నిశ్చలంగా ఉన్న {m2} kg పెట్టెను ఢీకొని జతకలుస్తుంది. రెండూ ఎంత వేగంతో కదులుతాయి?",
  "q3":"నిశ్చలంగా ఉన్న {M} kg బొమ్మ ఫిరంగి {m} kg గుండును {v} m/s తో పేలుస్తుంది. ఫిరంగి వెనక్కి తన్నే వేగం కనుక్కోండి.",
  "s0":"ముందు ద్రవ్యవేగం = 0 (అన్నీ నిశ్చలం)",
  "a3":"V = {V} m/s (వెనక్కి)",
  "q4":"నిశ్చలంగా నిలబడిన ఇద్దరు స్కేటర్లు ఒకరినొకరు తోసుకుంటారు. {a} kg స్కేటర్ {v} m/s తో కదులుతారు. {b} kg స్కేటర్ వేగం కనుక్కోండి.",
  "a4":"v₂ = {v} m/s (వ్యతిరేక దిశలో)",
  "und.stick":"జతకలుస్తాయి → v₁ = v₂ = {v} m/s",
  "c.before":"ముందు","c.after":"తర్వాత"
 },
 ta:{
   "sw.ex_wagons":"{m1} kg தொடர்வண்டிப் பெட்டி {u1} m/s வேகத்தில் {m2} kg பெட்டியுடன் மோதி இரண்டும் இணைகின்றன.","sw.ex_carrom":"{u1} m/s வேகத்தில் {m1} kg கேரம் ஸ்ட்ரைக்கர் {m2} kg காயை அடிக்கிறது.","sw.ex_cannon":"ஒரு பொம்மைப் பீரங்கி ({m2} kg) {m1} kg குண்டைச் சுடுகிறது.","sw.ex_skaters":"{m1} kg, {m2} kg எடையுள்ள இரண்டு சறுக்கு வீரர்கள் பனியில் ஒருவரையொருவர் தள்ளிப் பிரிகிறார்கள்.","sw.units":"(kg: கிலோகிராம்; m/s: ஒவ்வொரு வினாடிக்கும் மீட்டர்; எதிர்மறைத் திசைவேகம் என்றால் இடப்புறம் நகர்வது.)","sw.idea":"<b>உந்தம்</b> = நிறை × திசைவேகம்: ஒன்றை நிறுத்துவது எவ்வளவு கடினம். மோதலிலோ தள்ளலிலோ <b>மொத்த உந்தம் முன்னும் பின்னும் மாறாமல் இருக்கிறது</b>.","sw.before":"முன்: {a} + {b} {e} <b>{p}</b> kg·m/s.","sw.zero":"பூஜ்ஜியம்: இன்னும் எதுவும் நகரவில்லை.","sw.after":"பின், {b1} பெற்றிருப்பது {a} {e1} {q1}. மீதியைப் பெறுவது {b2c}: {p} − {q1b} {e2} {q2}, எனவே அதன் திசைவேகம் {q2} ÷ {m2} {e3} <b>{v2} m/s</b>.","sw.afterL":"பின், {b1} பெற்றிருப்பது {a} {e1} {q1}. மீதியைப் பெறுவது {b2c}: {p} − {q1b} {e2} {q2}, எனவே அதன் திசைவேகம் {q2} ÷ {m2} {e3} <b>{v2} m/s</b> (இடப்புறம் நகர்கிறது).","sw.noE":"கவனம்: எதுவும் தள்ளாமலேயே அந்த இணைக்கு முன்பு இருந்ததை விட அதிக இயக்க ஆற்றல் கிடைக்கும் ({kb} J முன், {ka} J பின்). அது <b>நடக்க முடியாது</b>; \"பின் திசைவேகம்\" சிறிதாக்கிப் பார்.","sw.noPass":"கவனம்: {b1} தனக்கு முன்னால் உள்ள {b2} பொருளை விட வேகமாகப் போய்விடும், அதை ஊடுருவிச் சென்றது போல. அது <b>நடக்க முடியாது</b>.","sw.stillC":"அவை அசையாமல் தொடங்கின, எனவே மொத்தம் {p} ஆகவே இருக்கிறது: ஒன்று முன்னே, மற்றொன்று பின்னே செல்கிறது. ஆற்றல் வெடிப்பிலிருந்து வந்தது.","sw.stillP":"அவர்கள் அசையாமல் தொடங்கினர், எனவே மொத்தம் {p} ஆகவே இருக்கிறது: ஒருவர் முன்னே, மற்றவர் பின்னே செல்கிறார். ஆற்றல் தள்ளலிலிருந்து வந்தது.","sw.together":"அவை சேர்ந்து நகர்கின்றன. சிறிது இயக்க ஆற்றல் ஒலியாகவும் வெப்பமாகவும் மாறியது, ஆனால் உந்தம் மாறவில்லை.","sw.kept":"சிறிது இயக்க ஆற்றல் ஒலியாகவும் வெப்பமாகவும் மாறலாம், ஆனால் உந்தம் எப்போதும் காக்கப்படுகிறது.","sw.try":"செய்து பார்: \"பின் திசைவேகம்\" நழுவியை மாற்றி, மொத்தம் மாறாமல் இருக்க {b2} திசைவேகம் மாறுவதைப் பார்.",
  "name":"உந்த அழியா விதி",
  "idea":"பொருள்கள் மோதும்போதோ ஒன்றையொன்று தள்ளிப் பிரியும்போதோ, வெளி விசை இல்லையெனில் மொத்த உந்தம் (நிறை × திசைவேகம்) முன்பும் பின்பும் சமமாக இருக்கும்.",
  "p.m1":"நிறை m₁","p.u1":"முன் திசைவேகம் u₁","p.m2":"நிறை m₂","p.u2":"முன் திசைவேகம் u₂","p.v1":"பின் திசைவேகம் v₁",
  "ex.wagons":"🚃 ரயில் பெட்டிகள் இணைதல்","ex.carrom":"🎯 கேரம் ஸ்ட்ரைக்கரும் காயும்","ex.cannon":"💥 பொம்மைப் பீரங்கியின் பின்னுதைப்பு","ex.skaters":"⛸️ பனிச்சறுக்கு வீரர்கள் தள்ளிப் பிரிதல்",
  "wagons.b1":"பெட்டி 1","wagons.b2":"பெட்டி 2","carrom.b1":"ஸ்ட்ரைக்கர்","carrom.b2":"காய்","cannon.b1":"குண்டு","cannon.b2":"பீரங்கி","skaters.b1":"வீரர் 1","skaters.b2":"வீரர் 2",
  "v.pb":"முன் மொத்த உந்தம்","v.pa":"பின் மொத்த உந்தம்","v.Kb":"முன் இயக்க ஆற்றல்","v.Ka":"பின் இயக்க ஆற்றல்",
  "t1":"முன்பு: p = m₁u₁ + m₂u₂ = {m1} × {u1} + {m2} × {u2} = {P} kg·m/s.",
  "t2":"உந்தம் மாறாது, எனவே பின்பு: {m1} × {v1} + {m2} × v₂ = {P}, இதிலிருந்து v₂ = {v2} m/s. கழித்தல் குறி என்றால் இடப்பக்கம் நகரும்.",
  "t3e":"இயக்க ஆற்றல் முன்பும் பின்பும் சமம் ({K} J): கடினப் பந்துகள் போன்ற மீட்சி மோதல்.",
  "t3s":"இரண்டும் சேர்ந்து நகர்கின்றன: இயக்க ஆற்றல் {Kb} J இலிருந்து {Ka} J ஆகக் குறைகிறது. மீதி ஒலியாகவும் வெப்பமாகவும் மாறுகிறது, ஆனால் உந்தம் மாறாது.",
  "t3l":"முன் இயக்க ஆற்றல் {Kb} J, பின் {Ka} J: {d} J ஒலி, வெப்பம், நசுங்கலாக மாறியது. இருந்தும் உந்தம் மாறாது.",
  "t3g":"இயக்க ஆற்றல் {Kb} J இலிருந்து {Ka} J ஆக உயர்ந்தது: கூடுதல் ஆற்றல் தள்ளல், சுருள்வில் அல்லது வெடிப்பிலிருந்து வந்தது. உந்தம் இன்னும் மாறாது.",
  "t4.wagons":"கேளுங்கள்: நகரும் பெட்டி இலேசாக இருந்தால், இணைந்த பின் இரண்டும் வேகமாக நகருமா, மெதுவாகவா? (மெதுவாக: அதே மொத்த நிறைக்குக் குறைந்த உந்தம்.)",
  "t4.carrom":"ஸ்ட்ரைக்கர் காயைவிடக் கனமானது, எனவே மோதிய பின்னும் அது முன்னே உருள்கிறது, காய் வேகமாகப் பாய்கிறது. கேளுங்கள்: ஸ்ட்ரைக்கர் காயைவிட இலேசாக இருந்தால்?",
  "t4.cannon":"இரண்டும் ஓய்வில் தொடங்குகின்றன, எனவே மொத்த உந்தம் 0 ஆகவே இருக்கும்: குண்டின் முன்னோக்கிய உந்தத்தைப் பீரங்கியின் பின்னுதைப்பு சமன் செய்கிறது. கேளுங்கள்: கனமான பீரங்கி ஏன் மெதுவாகப் பின்னோக்கி நகர்கிறது?",
  "t4.skaters":"ஓய்வில் தொடங்குகிறார்கள் (மொத்த உந்தம் 0), எனவே தள்ளிய பின் எதிர்த் திசைகளில் சறுக்குகிறார்கள். கேளுங்கள்: இலேசானவர் வேகமாகச் செல்வாரா, கனமானவரா?",
  "q1":"பலகையில்: {b1} ({m1} kg) {u1} m/s இலும் {b2} ({m2} kg) {u2} m/s இலும் நகர்கின்றன. சந்தித்த பின் {b1} {v1} m/s இல் நகர்கிறது. {b2} இன் திசைவேகத்தைக் காண்க.",
  "s1a":"முன் உந்தம் = {m1} × {u1} + {m2} × {u2} = {P} kg·m/s",
  "q2":"{u} m/s இல் நகரும் {m1} kg பெட்டி ஓய்வில் உள்ள {m2} kg பெட்டியுடன் மோதி இணைகிறது. இரண்டும் எந்த வேகத்தில் நகரும்?",
  "q3":"ஓய்வில் உள்ள {M} kg பொம்மைப் பீரங்கி {m} kg குண்டை {v} m/s இல் சுடுகிறது. பீரங்கியின் பின்னுதைப்பு திசைவேகத்தைக் காண்க.",
  "s0":"முன் உந்தம் = 0 (எல்லாம் ஓய்வில்)",
  "a3":"V = {V} m/s (பின்னோக்கி)",
  "q4":"ஓய்வில் நிற்கும் இரண்டு வீரர்கள் ஒருவரையொருவர் தள்ளுகிறார்கள். {a} kg வீரர் {v} m/s இல் நகர்கிறார். {b} kg வீரரின் திசைவேகத்தைக் காண்க.",
  "a4":"v₂ = {v} m/s (எதிர்த் திசையில்)",
  "und.stick":"இணைகின்றன → v₁ = v₂ = {v} m/s",
  "c.before":"முன்பு","c.after":"பின்பு"
 },
 kn:{
   "sw.ex_wagons":"{m1} kg ರೈಲು ಡಬ್ಬಿ {u1} m/s ವೇಗದಲ್ಲಿ {m2} kg ಡಬ್ಬಿಗೆ ಡಿಕ್ಕಿಹೊಡೆದು ಎರಡೂ ಜೋಡಣೆಯಾಗುತ್ತವೆ.","sw.ex_carrom":"{u1} m/s ವೇಗದಲ್ಲಿ {m1} kg ಕೇರಂ ಸ್ಟ್ರೈಕರ್ {m2} kg ಕಾಯಿಗೆ ಹೊಡೆಯುತ್ತದೆ.","sw.ex_cannon":"ಒಂದು ಆಟಿಕೆ ಫಿರಂಗಿ ({m2} kg) {m1} kg ಗುಂಡು ಹಾರಿಸುತ್ತದೆ.","sw.ex_skaters":"{m1} kg ಮತ್ತು {m2} kg ತೂಕದ ಇಬ್ಬರು ಸ್ಕೇಟರ್‌ಗಳು ಮಂಜುಗಡ್ಡೆಯ ಮೇಲೆ ಒಬ್ಬರನ್ನೊಬ್ಬರು ತಳ್ಳಿ ಬೇರಾಗುತ್ತಾರೆ.","sw.units":"(kg: ಕಿಲೋಗ್ರಾಂ; m/s: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್; ಋಣ ವೇಗ ಎಂದರೆ ಎಡಕ್ಕೆ ಚಲಿಸುವುದು.)","sw.idea":"<b>ಸಂವೇಗ</b> = ದ್ರವ್ಯರಾಶಿ × ವೇಗ: ಯಾವುದನ್ನಾದರೂ ನಿಲ್ಲಿಸುವುದು ಎಷ್ಟು ಕಷ್ಟ. ಡಿಕ್ಕಿಯಲ್ಲಿ ಅಥವಾ ತಳ್ಳುವಿಕೆಯಲ್ಲಿ <b>ಒಟ್ಟು ಸಂವೇಗ ಮೊದಲೂ ನಂತರವೂ ಒಂದೇ ಇರುತ್ತದೆ</b>.","sw.before":"ಮೊದಲು: {a} + {b} {e} <b>{p}</b> kg·m/s.","sw.zero":"ಸೊನ್ನೆ: ಇನ್ನೂ ಏನೂ ಚಲಿಸುತ್ತಿಲ್ಲ.","sw.after":"ನಂತರ {b1} ಹೊಂದಿರುವುದು {a} {e1} {q1}. ಉಳಿದದ್ದು {b2c} ಪಾಲಿಗೆ ಸಿಗುತ್ತದೆ: {p} − {q1b} {e2} {q2}, ಆದ್ದರಿಂದ ಅದರ ವೇಗ {q2} ÷ {m2} {e3} <b>{v2} m/s</b>.","sw.afterL":"ನಂತರ {b1} ಹೊಂದಿರುವುದು {a} {e1} {q1}. ಉಳಿದದ್ದು {b2c} ಪಾಲಿಗೆ ಸಿಗುತ್ತದೆ: {p} − {q1b} {e2} {q2}, ಆದ್ದರಿಂದ ಅದರ ವೇಗ {q2} ÷ {m2} {e3} <b>{v2} m/s</b> (ಎಡಕ್ಕೆ ಚಲಿಸುತ್ತಾ).","sw.noE":"ಎಚ್ಚರ: ಯಾವುದೂ ತಳ್ಳದೆಯೇ ಆ ಜೋಡಿಗೆ ಮೊದಲಿಗಿಂತ ಹೆಚ್ಚು ಚಲನ ಶಕ್ತಿ ಸಿಗುತ್ತದೆ ({kb} J ಮೊದಲು, {ka} J ನಂತರ). ಅದು <b>ಸಾಧ್ಯವಿಲ್ಲ</b>; \"ನಂತರದ ವೇಗ\" ಕಡಿಮೆ ಮಾಡಿ ನೋಡು.","sw.noPass":"ಎಚ್ಚರ: {b1} ತನ್ನ ಮುಂದಿರುವ {b2} ವಸ್ತುವಿಗಿಂತ ವೇಗವಾಗಿ ಹೋಗುತ್ತದೆ, ಅದರ ಮೂಲಕ ತೂರಿಹೋದಂತೆ. ಅದು <b>ಸಾಧ್ಯವಿಲ್ಲ</b>.","sw.stillC":"ಅವು ನಿಶ್ಚಲವಾಗಿ ಶುರುವಾದವು, ಆದ್ದರಿಂದ ಒಟ್ಟು {p} ಆಗಿಯೇ ಉಳಿಯುತ್ತದೆ: ಒಂದು ಮುಂದೆ, ಇನ್ನೊಂದು ಹಿಂದೆ ಹೋಗುತ್ತದೆ. ಶಕ್ತಿ ಸ್ಫೋಟದಿಂದ ಬಂತು.","sw.stillP":"ಅವರು ನಿಶ್ಚಲವಾಗಿ ಶುರುಮಾಡಿದರು, ಆದ್ದರಿಂದ ಒಟ್ಟು {p} ಆಗಿಯೇ ಉಳಿಯುತ್ತದೆ: ಒಬ್ಬರು ಮುಂದೆ, ಇನ್ನೊಬ್ಬರು ಹಿಂದೆ ಹೋಗುತ್ತಾರೆ. ಶಕ್ತಿ ತಳ್ಳುವಿಕೆಯಿಂದ ಬಂತು.","sw.together":"ಅವು ಜೊತೆಯಾಗಿ ಚಲಿಸುತ್ತವೆ. ಸ್ವಲ್ಪ ಚಲನ ಶಕ್ತಿ ಶಬ್ದ ಮತ್ತು ಶಾಖವಾಯಿತು, ಆದರೆ ಸಂವೇಗ ಹಾಗೆಯೇ ಇದೆ.","sw.kept":"ಸ್ವಲ್ಪ ಚಲನ ಶಕ್ತಿ ಶಬ್ದ ಮತ್ತು ಶಾಖವಾಗಬಹುದು, ಆದರೆ ಸಂವೇಗ ಯಾವಾಗಲೂ ಸಂರಕ್ಷಿತ.","sw.try":"ಮಾಡಿ ನೋಡು: \"ನಂತರದ ವೇಗ\" ಸ್ಲೈಡರ್ ಬದಲಿಸಿ, ಒಟ್ಟು ಹಾಗೆಯೇ ಇರುವಂತೆ {b2} ವೇಗ ಬದಲಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಸಂವೇಗ ಸಂರಕ್ಷಣೆ",
  "idea":"ವಸ್ತುಗಳು ಡಿಕ್ಕಿ ಹೊಡೆದಾಗ ಅಥವಾ ಒಂದನ್ನೊಂದು ತಳ್ಳಿ ಬೇರ್ಪಟ್ಟಾಗ, ಬಾಹ್ಯ ಬಲವಿಲ್ಲದಿದ್ದರೆ ಒಟ್ಟು ಸಂವೇಗ (ದ್ರವ್ಯರಾಶಿ × ವೇಗ) ಮೊದಲು ಮತ್ತು ನಂತರ ಸಮವಾಗಿರುತ್ತದೆ.",
  "p.m1":"ದ್ರವ್ಯರಾಶಿ m₁","p.u1":"ಮೊದಲಿನ ವೇಗ u₁","p.m2":"ದ್ರವ್ಯರಾಶಿ m₂","p.u2":"ಮೊದಲಿನ ವೇಗ u₂","p.v1":"ನಂತರದ ವೇಗ v₁",
  "ex.wagons":"🚃 ರೈಲು ಬೋಗಿಗಳು ಜೋಡಣೆ","ex.carrom":"🎯 ಕೇರಂ ಸ್ಟ್ರೈಕರ್ ಮತ್ತು ಕಾಯಿ","ex.cannon":"💥 ಆಟಿಕೆ ಫಿರಂಗಿಯ ಹಿಮ್ಮೆಟ್ಟುವಿಕೆ","ex.skaters":"⛸️ ಸ್ಕೇಟರ್‌ಗಳು ತಳ್ಳಿ ಬೇರ್ಪಡುವುದು",
  "wagons.b1":"ಬೋಗಿ 1","wagons.b2":"ಬೋಗಿ 2","carrom.b1":"ಸ್ಟ್ರೈಕರ್","carrom.b2":"ಕಾಯಿ","cannon.b1":"ಗುಂಡು","cannon.b2":"ಫಿರಂಗಿ","skaters.b1":"ಸ್ಕೇಟರ್ 1","skaters.b2":"ಸ್ಕೇಟರ್ 2",
  "v.pb":"ಮೊದಲು ಒಟ್ಟು ಸಂವೇಗ","v.pa":"ನಂತರ ಒಟ್ಟು ಸಂವೇಗ","v.Kb":"ಮೊದಲು ಚಲನ ಶಕ್ತಿ","v.Ka":"ನಂತರ ಚಲನ ಶಕ್ತಿ",
  "t1":"ಮೊದಲು: p = m₁u₁ + m₂u₂ = {m1} × {u1} + {m2} × {u2} = {P} kg·m/s.",
  "t2":"ಸಂವೇಗ ಸಂರಕ್ಷಿತ, ಆದ್ದರಿಂದ ನಂತರ: {m1} × {v1} + {m2} × v₂ = {P}, ಇದರಿಂದ v₂ = {v2} m/s. ಋಣ ಚಿಹ್ನೆ ಎಂದರೆ ಎಡಕ್ಕೆ ಚಲಿಸುತ್ತದೆ.",
  "t3e":"ಚಲನ ಶಕ್ತಿ ಮೊದಲು ಮತ್ತು ನಂತರ ಸಮ ({K} J): ಗಟ್ಟಿ ಚೆಂಡುಗಳಂತಹ ಸ್ಥಿತಿಸ್ಥಾಪಕ ಸಂಘಟ್ಟನೆ.",
  "t3s":"ಎರಡೂ ಒಟ್ಟಿಗೆ ಚಲಿಸುತ್ತವೆ: ಚಲನ ಶಕ್ತಿ {Kb} J ನಿಂದ {Ka} J ಗೆ ಇಳಿಯುತ್ತದೆ. ಉಳಿದದ್ದು ಶಬ್ದ, ಉಷ್ಣವಾಗುತ್ತದೆ, ಆದರೆ ಸಂವೇಗ ಸಂರಕ್ಷಿತ.",
  "t3l":"ಮೊದಲು ಚಲನ ಶಕ್ತಿ {Kb} J, ನಂತರ {Ka} J: {d} J ಶಬ್ದ, ಉಷ್ಣ, ತಗ್ಗುಗಳಾಗಿ ಬದಲಾಯಿತು. ಆದರೂ ಸಂವೇಗ ಸಂರಕ್ಷಿತ.",
  "t3g":"ಚಲನ ಶಕ್ತಿ {Kb} J ನಿಂದ {Ka} J ಗೆ ಏರಿತು: ಹೆಚ್ಚುವರಿ ಶಕ್ತಿ ತಳ್ಳುವಿಕೆ, ಸ್ಪ್ರಿಂಗ್ ಅಥವಾ ಸ್ಫೋಟದಿಂದ ಬಂತು. ಸಂವೇಗ ಇನ್ನೂ ಸಂರಕ್ಷಿತ.",
  "t4.wagons":"ಕೇಳಿ: ಚಲಿಸುವ ಬೋಗಿ ಹಗುರವಾಗಿದ್ದರೆ, ಜೋಡಣೆಯ ನಂತರ ಎರಡೂ ವೇಗವಾಗಿ ಚಲಿಸುತ್ತವೆಯೇ, ನಿಧಾನವಾಗಿಯೇ? (ನಿಧಾನ: ಅದೇ ಒಟ್ಟು ದ್ರವ್ಯರಾಶಿಗೆ ಕಡಿಮೆ ಸಂವೇಗ.)",
  "t4.carrom":"ಸ್ಟ್ರೈಕರ್ ಕಾಯಿಗಿಂತ ಭಾರ, ಆದ್ದರಿಂದ ಡಿಕ್ಕಿಯ ನಂತರವೂ ಅದು ಮುಂದೆ ಉರುಳುತ್ತದೆ, ಕಾಯಿ ವೇಗವಾಗಿ ಹಾರುತ್ತದೆ. ಕೇಳಿ: ಸ್ಟ್ರೈಕರ್ ಕಾಯಿಗಿಂತ ಹಗುರವಾಗಿದ್ದರೆ?",
  "t4.cannon":"ಎರಡೂ ವಿರಾಮದಲ್ಲಿ ಆರಂಭಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಒಟ್ಟು ಸಂವೇಗ 0 ಆಗಿಯೇ ಇರುತ್ತದೆ: ಗುಂಡಿನ ಮುಂದಿನ ಸಂವೇಗವನ್ನು ಫಿರಂಗಿಯ ಹಿಮ್ಮೆಟ್ಟುವಿಕೆ ಸಮತೋಲಿಸುತ್ತದೆ. ಕೇಳಿ: ಭಾರವಾದ ಫಿರಂಗಿ ಏಕೆ ನಿಧಾನವಾಗಿ ಹಿಮ್ಮೆಟ್ಟುತ್ತದೆ?",
  "t4.skaters":"ವಿರಾಮದಲ್ಲಿ ಆರಂಭಿಸುತ್ತಾರೆ (ಒಟ್ಟು ಸಂವೇಗ 0), ಆದ್ದರಿಂದ ತಳ್ಳಿದ ನಂತರ ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಲ್ಲಿ ಜಾರುತ್ತಾರೆ. ಕೇಳಿ: ಹಗುರವಾದವರು ವೇಗವಾಗಿ ಹೋಗುತ್ತಾರೆಯೇ, ಭಾರವಾದವರೇ?",
  "q1":"ಫಲಕದಲ್ಲಿ: {b1} ({m1} kg) {u1} m/s ನಲ್ಲಿ ಮತ್ತು {b2} ({m2} kg) {u2} m/s ನಲ್ಲಿ ಚಲಿಸುತ್ತಿವೆ. ಸಂಧಿಸಿದ ನಂತರ {b1} {v1} m/s ನಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. {b2} ನ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1a":"ಮೊದಲು ಸಂವೇಗ = {m1} × {u1} + {m2} × {u2} = {P} kg·m/s",
  "q2":"{u} m/s ನಲ್ಲಿ ಚಲಿಸುವ {m1} kg ಬೋಗಿ ನಿಂತಿರುವ {m2} kg ಬೋಗಿಗೆ ಡಿಕ್ಕಿ ಹೊಡೆದು ಜೋಡಿಸಿಕೊಳ್ಳುತ್ತದೆ. ಎರಡೂ ಎಷ್ಟು ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತವೆ?",
  "q3":"ವಿರಾಮದಲ್ಲಿರುವ {M} kg ಆಟಿಕೆ ಫಿರಂಗಿ {m} kg ಗುಂಡನ್ನು {v} m/s ನಲ್ಲಿ ಹಾರಿಸುತ್ತದೆ. ಫಿರಂಗಿಯ ಹಿಮ್ಮೆಟ್ಟುವ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s0":"ಮೊದಲು ಸಂವೇಗ = 0 (ಎಲ್ಲವೂ ವಿರಾಮದಲ್ಲಿ)",
  "a3":"V = {V} m/s (ಹಿಂದಕ್ಕೆ)",
  "q4":"ವಿರಾಮದಲ್ಲಿ ನಿಂತ ಇಬ್ಬರು ಸ್ಕೇಟರ್‌ಗಳು ಒಬ್ಬರನ್ನೊಬ್ಬರು ತಳ್ಳುತ್ತಾರೆ. {a} kg ಸ್ಕೇಟರ್ {v} m/s ನಲ್ಲಿ ಚಲಿಸುತ್ತಾರೆ. {b} kg ಸ್ಕೇಟರ್‌ನ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a4":"v₂ = {v} m/s (ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ)",
  "und.stick":"ಜೋಡಿಸಿಕೊಳ್ಳುತ್ತವೆ → v₁ = v₂ = {v} m/s",
  "c.before":"ಮೊದಲು","c.after":"ನಂತರ"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words
kw:{
  en:{law:["momentum","collision","collide","recoil","push apart","pushes apart","push off","coupling","couples with","coupled","kg·m/s","conservation of momentum"],
    ex:{wagons:["wagon","railway","train","coupling","couples with","bogie"],carrom:["carrom","striker","coin"],cannon:["cannon","recoil","gun","fires"],skaters:["skaters","push apart","ice skaters","push off"]},
    param:{m1:["mass"],v1:["velocity"]}},
  es:{law:["momento lineal","cantidad de movimiento","choque","colisión","retroceso","se empujan","acopla"],
    ex:{wagons:["vagón","vagones","tren","acopla"],carrom:["carrom","lanzadora","ficha"],cannon:["cañón","retroceso","dispara"],skaters:["patinadores","se empujan"]},
    param:{m1:["masa"],v1:["velocidad"]}},
  hi:{law:["संवेग","टक्कर","टकरा","प्रतिक्षेप","जुड़ जात","धकेलकर अलग"],
    ex:{wagons:["रेल के डिब्बे","रेल का डिब्बा","डिब्बों","रेल","ट्रेन"],carrom:["कैरम","स्ट्राइकर","गोटी"],cannon:["तोप","प्रतिक्षेप","दाग"],skaters:["स्केटरों","स्केटर एक-दूसरे","धकेलकर अलग"]},
    param:{m1:["द्रव्यमान"],v1:["वेग"]}},
  te:{law:["ద్రవ్యవేగ","ఢీకొ","అభిఘాత","వెనక్కి తన్న","జతకల","తోసుకొని"],
    ex:{wagons:["రైలు పెట్టె","రైలు","బోగీ","జతకల"],carrom:["క్యారమ్","స్ట్రైకర్","కాయిన్"],cannon:["ఫిరంగి","పేల్చ","వెనక్కి తన్న"],skaters:["స్కేటర్లు","తోసుకొని","తోసుకుం"]},
    param:{m1:["ద్రవ్యరాశి"],v1:["వేగం"]}},
  ta:{law:["உந்தம்","உந்த","மோதல்","மோதி","பின்னுதைப்பு","தள்ளிப் பிரி"],
    ex:{wagons:["ரயில் பெட்டி","ரயில்"],carrom:["கேரம்","ஸ்ட்ரைக்கர்"],cannon:["பீரங்கி","பின்னுதைப்பு"],skaters:["பனிச்சறுக்கு வீரர்","வீரர்கள்","தள்ளிப் பிரி"]},
    param:{m1:["நிறை"],v1:["திசைவேகம்"]}},
  kn:{law:["ಸಂವೇಗ","ಡಿಕ್ಕಿ","ಸಂಘಟ್ಟನೆ","ಹಿಮ್ಮೆಟ್ಟು","ಜೋಡಿಸಿ","ತಳ್ಳಿ ಬೇರ್ಪ"],
    ex:{wagons:["ಬೋಗಿ","ರೈಲು","ಜೋಡಿಸಿ"],carrom:["ಕೇರಂ","ಸ್ಟ್ರೈಕರ್"],cannon:["ಫಿರಂಗಿ","ಹಿಮ್ಮೆಟ್ಟು"],skaters:["ಸ್ಕೇಟರ್‌ಗಳು","ತಳ್ಳಿ ಬೇರ್ಪ"]},
    param:{m1:["ದ್ರವ್ಯರಾಶಿ"],v1:["ವೇಗ"]}}
}
});
})(window.TB);
