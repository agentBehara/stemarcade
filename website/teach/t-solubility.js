// Solubility Curves — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and every
// string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='solubility', tx=TB.tr(ID);
const WJ='⁠';   // invisible word joiner: keeps "NaCl", "CuSO₄" from reading as English words in the language checks
const SUBS=['C₁₂H₂₂O₁₁','Na'+WJ+'Cl','CO₂','Cu'+WJ+'SO₄'];
// solubility in g per 100 g of water at 0, 20, 40, 60, 80, 100 °C (CO₂: gas at normal air pressure)
const TAB=[[179,204,238,287,362,487],[35.7,36,36.6,37.3,38.4,39.8],[0.335,0.169,0.097,0.058,0.03,0.012],[14.3,20.7,28.5,40,55,75.4]];
const COL=['#f5f5f5','#eceff1','#b3e5fc','#1e88e5'];
const S=(i,T)=>{ const a=TAB[i], x=clamp(T,0,100)/20, k=Math.min(4,Math.floor(x)), f=x-k; return a[k]+(a[k+1]-a[k])*f; };
const nice=v=>{ const p=10**Math.floor(Math.log10(v)), m=v/p; return (m<=1.5?1.5:m<=2?2:m<=3?3:m<=4?4:m<=5?5:m<=6?6:m<=8?8:10)*p; };
const ease=x=>{ x=clamp(x,0,1); return x*x*(3-2*x); };
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const dg=x=>fmt(x,x<1?3:undefined);
TB.topic({
id:ID, subj:'chem', ord:20, short:"S(T) · g / 100 g",
hint:[],
route:[{re:'normal saline|mass by volume|mass percentage of (a |the )?(solution|solute)|concentration of (a |the )?solution|solub|saturat|crystalli[sz]|solubilidad|saturad|cristaliz|grams? per 100 ?g', kw:'rb', s:10}],
formula:'S = g ÷ 100 g',
params:{ sub:{l:'p.sub',choice:SUBS}, T:{l:'p.T',u:'°C',min:0,max:100,step:1}, m:{l:'p.m',u:'g',min:0.01,max:500,step:0.01} },
examples:[
  {id:'tea',set:{sub:SUBS[0],T:80,m:250}},
  {id:'salt',set:{sub:SUBS[1],T:25,m:40}},
  {id:'fizzy',set:{sub:'CO₂',T:30,m:0.2}},
  {id:'crystal',set:{sub:SUBS[3],T:80,m:50}},
  {id:'saline',set:{sub:SUBS[1],T:25,m:0.9}}
],
calc(p){ const i=Math.max(0,SUBS.indexOf(p.sub)), s=S(i,p.T), sat=p.m>=s*0.98, ex=Math.max(0,p.m-s), dis=Math.min(p.m,s), s20=S(i,20);
  return {i,s,sat,ex,dis,s20,cool:Math.max(0,dis-s20),pc:dis/(100+dis)*100,gas:i===2}; },
vals(p,r){ return [[tx('v.sub'),tx('sb.'+r.i)+' ('+p.sub+')'],[tx('v.S',{T:fmt(p.T)}),dg(r.s)+' g / 100 g'],[tx('v.add'),dg(p.m)+' g / 100 g'],
    [tx('v.state'),tx(r.ex>0?(r.gas?'st.gas':'st.ex'):r.sat?'st.sat':'st.un')],[tx('v.dis'),dg(r.dis)+' g ('+fmt(r.pc,2)+' %)'],[tx('v.cool'),dg(r.cool)+' g']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), sb=tx('sb.'+r.i), m=dg(p.m), T=fmt(p.T), s=dg(r.s), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={sb,m,T,s,ex:dg(r.ex)};
  out.push(S(r.gas?'fizzy':ex.id==='saline'?'saline':ex.id==='crystal'?'crystal':ex.id==='tea'?'stirTea':'stirWater',v));
  out.push(S('idea'));
  out.push(S('max',v));
  out.push(r.ex>0?S(r.gas?'flat':'over',v):r.sat?S('sat',v):S('unsat',Object.assign({more:dg(r.s-p.m)},v)));
  if(ex.id==='saline') out.push(S('share',{m,pc:fmt(100*p.m/(100+p.m),2)}));
  else if(!r.gas&&r.cool>0) out.push(S('cool',{s20:dg(r.s20),c:dg(r.cool)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{T:fmt(p.T),s:dg(r.s),sb:tx('sb.'+r.i)}),
    r.ex>0?tx(r.gas?'t2g':'t2x',{m:dg(p.m),x:dg(r.ex)}):tx('t2u',{m:dg(p.m),x:dg(r.s-p.m)}),
    tx(r.gas?'t3g':'t3',{s20:dg(r.s20),c:dg(r.cool)}),tx('t4.'+ex.id),tx(r.gas?'t5g':'t5',{T:fmt(p.T),s:dg(r.s)}),tx('t6'),tx('t7',{m:dg(p.m),pc:fmt(100*p.m/(100+p.m),2)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const ph=t>=999?1:(t%6)/6, prog=ease(ph/0.6), col=COL[r.i];
  // left: the vessel with solid at the bottom (or bubbles for a gas)
  const vx=60, vy=170, vw=230, vh=250, lv=vy+60;
  if(ex.id==='tea'){ c.fillStyle='#8d6e63'; c.beginPath(); c.moveTo(vx,vy); c.lineTo(vx+vw,vy); c.lineTo(vx+vw-25,vy+vh); c.lineTo(vx+25,vy+vh); c.fill(); c.strokeStyle='#8d6e63'; c.lineWidth=12; c.beginPath(); c.arc(vx+vw+8,vy+100,40,-1.3,1.3); c.stroke();
    c.fillStyle='rgba(180,110,40,0.85)'; c.beginPath(); c.moveTo(vx+6,lv); c.lineTo(vx+vw-6,lv); c.lineTo(vx+vw-28,vy+vh-6); c.lineTo(vx+28,vy+vh-6); c.fill(); }
  else if(ex.id==='fizzy'){ c.fillStyle='rgba(60,30,10,0.85)'; rr(c,vx+50,vy-40,130,vh+40,22); c.fill(); c.fillStyle='#c62828'; c.fillRect(vx+50,vy+60,130,60); c.fillStyle='#424242'; c.fillRect(vx+92,vy-70,46,32); }
  else if(ex.id==='saline'){ // hospital drip bag with a tube
    c.fillStyle='rgba(225,245,254,0.75)'; rr(c,vx+40,vy-60,vw-80,vh-20,24); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=3; rr(c,vx+40,vy-60,vw-80,vh-20,24); c.stroke();
    c.strokeStyle=THEME.muted; c.lineWidth=4; c.beginPath(); c.moveTo(vx+vw/2,vy+vh-80); c.lineTo(vx+vw/2,vy+vh+10); c.stroke(); const d=(t*0.9)%1; c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(vx+vw/2,vy+vh-70+d*70,4,0,7); c.fill();
    label(c,'0.9 % '+tx('c.sal'),vx+vw/2,vy-30,THEME.vel,14); }
  else { c.fillStyle=ex.id==='crystal'?'rgba(30,136,229,'+clamp(0.15+r.dis/80,0.15,0.85)+')':'rgba(180,220,255,0.35)'; c.fillRect(vx+4,lv,vw-8,vy+vh-lv); c.strokeStyle=THEME.ink; c.lineWidth=3;
    c.beginPath(); c.moveTo(vx,vy); c.lineTo(vx,vy+vh); c.lineTo(vx+vw,vy+vh); c.lineTo(vx+vw,vy); c.stroke(); }
  if(ex.id==='crystal'){ c.strokeStyle=THEME.muted; c.lineWidth=2; c.fillStyle='#6d4c41'; c.fillRect(vx+60,vy-14,110,8); c.beginPath(); c.moveTo(vx+115,vy-6); c.lineTo(vx+115,vy+150); c.stroke();
    const cs=6+16*clamp(r.cool/40,0,1)*prog; c.fillStyle='#1565c0'; c.beginPath(); c.moveTo(vx+115,vy+150-cs); c.lineTo(vx+115+cs*0.8,vy+150); c.lineTo(vx+115,vy+150+cs); c.lineTo(vx+115-cs*0.8,vy+150); c.closePath(); c.fill(); }
  if(r.gas){ const nb=Math.round(clamp(r.ex/0.3,0,1)*18)+2; for(let k=0;k<nb;k++){ const f=(t*0.4*(1+k%3)+k*0.13)%1; c.fillStyle='rgba(255,255,255,0.8)'; c.beginPath(); c.arc(vx+70+((k*37)%90),vy+vh-10-f*(vh+20),2.5+k%3,0,7); c.fill(); } }
  else { const pile=clamp(r.ex/Math.max(r.s,5),0,1), ph2=prog; // undissolved solid settles; dissolved particles wander
    for(let k=0;k<Math.round(40*pile);k++){ const a=(k*0.618)%1, y=vy+vh-8-((k*7)%18)*ph2-(1-ph2)*(vh-60)*((k*0.37)%1); c.fillStyle=ex.id==='crystal'?'#1565c0':'#fff'; c.fillRect(vx+30+a*(vw-60),y,7,7); }
    for(let k=0;k<Math.round(6+20*clamp(r.dis/Math.max(r.s,1),0,1));k++){ const a=(k*0.618+t*0.03*(1+k%3))%1, b=(k*0.414+t*0.02*(1+k%2))%1; c.fillStyle=ex.id==='tea'?'rgba(255,240,200,0.9)':'rgba(255,255,255,0.75)'; c.beginPath(); c.arc(vx+30+a*(vw-60),lv+12+b*(vy+vh-lv-40),3,0,7); c.fill(); } }
  label(c,tx(r.ex>0?(r.gas?'st.gas':'st.ex'):r.sat?'st.sat':'st.un'),vx+vw/2,vy+vh+30,r.ex>0?THEME.force:THEME.good,16);
  label(c,tx('sb.'+r.i)+' · '+fmt(p.T)+' °C',vx+vw/2,vy-90,THEME.gold,16);
  // right: the solubility curve
  const gx=420, gy=470, gw=500, gh=300, ym=nice(Math.max(TAB[r.i][0],TAB[r.i][5],p.m)*1.1), X=T=>gx+gw*T/100, Y=v=>gy-gh*clamp(v/ym,0,1.02);
  c.fillStyle=THEME.panel; rr(c,gx-60,gy-gh-40,gw+80,gh+90,12); c.fill();
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let k=0;k<=5;k++){ c.beginPath(); c.moveTo(gx,gy-gh*k/5); c.lineTo(gx+gw,gy-gh*k/5); c.stroke(); c.beginPath(); c.moveTo(X(k*20),gy); c.lineTo(X(k*20),gy-gh); c.stroke(); }
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; for(let k=0;k<=5;k++) c.fillText(String(k*20),X(k*20),gy+16);
  c.textAlign='right'; for(let k=0;k<=5;k++) c.fillText(dg(ym*k/5),gx-6,gy-gh*k/5+4);
  c.textAlign='center'; c.fillText(tx('c.xax'),gx+gw/2,gy+34,gw); c.textAlign='left'; c.fillText(tx('c.yax'),gx-50,gy-gh-22,gw);
  c.fillStyle='rgba(255,95,168,0.10)'; c.beginPath(); c.moveTo(X(0),Y(S(r.i,0))); for(let T=0;T<=100;T+=5) c.lineTo(X(T),Y(S(r.i,T))); c.lineTo(X(100),gy-gh); c.lineTo(X(0),gy-gh); c.fill();
  c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); const tm=100*prog; for(let T=0;T<=tm;T+=2) T?c.lineTo(X(T),Y(S(r.i,T))):c.moveTo(X(T),Y(S(r.i,T))); c.lineTo(X(tm),Y(S(r.i,tm))); c.stroke();
  c.setLineDash([6,5]); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(X(p.T),gy); c.lineTo(X(p.T),gy-gh); c.stroke(); c.setLineDash([]);
  const pr=7+2*Math.sin(t*5); c.fillStyle=r.ex>0?THEME.force:THEME.good; c.beginPath(); c.arc(X(p.T),Y(p.m),pr,0,7); c.fill();
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(p.T),Y(r.s),5,0,7); c.fill();
  label(c,tx('c.above'),gx+gw*0.25,gy-gh+18,THEME.force,13); label(c,tx('c.below'),gx+gw*0.75,gy-22,THEME.good,13);
  readout(c,['S('+fmt(p.T)+' °C) = '+dg(r.s)+' g / 100 g',tx('c.added',{m:dg(p.m)})+(r.ex>0?'  → '+tx('c.extra',{x:dg(r.ex)}):'')],440,16);
},
problems(p,r){
  const cur={from:true,q:tx('q1',{m:dg(p.m),sb:tx('sb.'+r.i),T:fmt(p.T)}),steps:[tx('s1a',{T:fmt(p.T),s:dg(r.s)}),r.ex>0?tx('s1x',{m:dg(p.m),s:dg(r.s),x:dg(r.ex)}):tx('s1u',{m:dg(p.m),s:dg(r.s),x:dg(r.s-p.m)})],
    ans:tx(r.ex>0?'a1x':'a1u',{x:dg(r.ex>0?r.ex:r.s-p.m)})};
  const T2=pick([20,40,60,80]), w2=pick([50,200,250,500]), s2=S(3,T2)*w2/100;
  const q2={q:tx('q2',{w:w2,T:T2}),steps:[tx('s2a',{T:T2,s:dg(S(3,T2))}),`${dg(S(3,T2))} × ${w2} ÷ 100 = ${dg(s2)} g`],ans:`${dg(s2)} g`};
  const T3=pick([60,80,100]), T3b=pick([0,20,40]), c3=S(3,T3)-S(3,T3b);
  const q3={q:tx('q3',{T:T3,T2:T3b}),steps:[tx('s3a',{T:T3,s:dg(S(3,T3)),T2:T3b,s2:dg(S(3,T3b))}),`${dg(S(3,T3))} − ${dg(S(3,T3b))} = ${dg(c3)} g`],ans:tx('a3',{c:dg(c3)})};
  const T4=pick([0,20,40,60]), m4=pick([50,100,150,250]), w4=pick([25,50,100]), g4=m4*100/w4, s4=S(0,T4);
  const q4={q:tx('q4',{m:m4,w:w4,T:T4}),steps:[tx('s4a',{m:m4,w:w4,g:fmt(g4)})+' '+tx('s4b',{T:T4,s:dg(s4)}),tx(g4>s4?'s4x':'s4u',{g:fmt(g4),s:dg(s4)})],ans:tx(g4>s4?'a4x':'a4u')};
  const s5=pick([2,5,10,20,25]), w5=pick([40,80,95,100,180]), p5=100*s5/(s5+w5);
  const q5={q:tx('q5',{s:s5,w:w5}),steps:[tx('s5a'),`${s5} ÷ (${s5} + ${w5}) × 100 = ${fmt(p5,2)} %`],ans:fmt(p5,2)+' %'};
  const s6=pick([0.9,4.5,9,18]), v6=pick([500,1000]);
  const q6={q:tx('q6',{s:s6,v:v6}),steps:[tx('s6a'),`${s6} ÷ ${v6} × 100 = ${fmt(100*s6/v6,2)} %`],ans:fmt(100*s6/v6,2)+' % (m/V)'};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const KW=x.KW, low=x.raw.toLowerCase();
  const G=[['co2','CO₂'],['copper',SUBS[3]],['sugar',SUBS[0]],['salt',SUBS[1]]].find(([g])=>x.has(q,KW[g]));
  if(G) setP('sub',G[1],tx('v.sub')+': '+tx('sb.'+SUBS.indexOf(G[1]))+' ('+G[1]+')');
  const temps=nums.filter(n=>{ const a=after(x,n); return /^(°|℃)/.test(a)||n.kind==='angle'||(KW.deg||[]).some(w=>a.startsWith(w)); });
  if(temps[0]) setP('T',temps[0].v); temps.forEach(n=>{ n.kind='used'; });
  const ms=nums.filter(n=>n.kind==='mass'||(n.kind==='volume'&&n.f===1)); let w=100, solute=null;
  ms.forEach(n=>{ const a=after(x,n).replace(/^(g|grams?|ml|mL)\b\.?\s*/,''); if((KW.water||[]).some(wd=>a.startsWith(wd)||a.replace(/^(of|de|के|का)\s+/,'').startsWith(wd))) w=n.v*(n.kind==='mass'?n.f*1000:1); else if(!solute) solute=n; });
  if(solute){ const g=solute.v*solute.f*1000, v=g*100/w; setP('m',v,w===100?tx('p.m')+' = '+dg(v)+' g':tx('und.m',{g:dg(g),w:dg(w),v:dg(v)})); if(solute.kind==='volume') solute.kind='used'; }
},
tests:[
  ["en","solubility of sugar in hot tea at 80 °C: 250 g in 100 g of water","tea",{"sub":"C₁₂H₂₂O₁₁","T":80,"m":250}],
  ["en","salt solubility: 40 g of salt in 100 g water at 25 °C, is it saturated?","salt",{"sub":"Na⁠Cl","T":25,"m":40}],
  ["en","fizzy drink going flat: CO2 solubility at 30 °C with 0.2 g per 100 g","fizzy",{"sub":"CO₂","T":30,"m":0.2}],
  ["en","growing copper sulphate crystals: 50 g in 100 g of water at 80 °C, solubility curve","crystal",{"sub":"Cu⁠SO₄","T":80,"m":50}],
  ["en","saturated solution of copper sulphate: 25 g in 50 g of water at 60 °C","crystal",{"sub":"Cu⁠SO₄","T":60,"m":50}],
  ["es","solubilidad del azúcar en té caliente a 80 °C, 250 g en 100 g de agua","tea",{"sub":"C₁₂H₂₂O₁₁","T":80,"m":250}],
  ["es","refresco que pierde el gas: solubilidad del CO2 a 30 °C","fizzy",{"sub":"CO₂","T":30}],
  ["hi","80 °C पर गरम चाय में चीनी की घुलनशीलता, 250 g","tea",{"sub":"C₁₂H₂₂O₁₁","T":80,"m":250}],
  ["hi","नमक की घुलनशीलता: 25 °C पर 100 g पानी में 40 g नमक, क्या संतृप्त है?","salt",{"sub":"Na⁠Cl","T":25,"m":40}],
  ["te","కాపర్ సల్ఫేట్ స్ఫటికాలు: 80 °C వద్ద 50 g, ద్రావణీయత","crystal",{"sub":"Cu⁠SO₄","T":80,"m":50}],
  ["te","ఉప్పు ద్రావణీయత 25 °C వద్ద 40 g","salt",{"sub":"Na⁠Cl","T":25,"m":40}],
  ["ta","சூடான தேநீரில் சர்க்கரை கரைதிறன் 80 °C, 250 g","tea",{"sub":"C₁₂H₂₂O₁₁","T":80,"m":250}],
  ["ta","குளிர்பானத்தில் CO2 கரைதிறன் 30 °C","fizzy",{"sub":"CO₂","T":30}],
  ["kn","ತಾಮ್ರದ ಸಲ್ಫೇಟ್ ಹರಳುಗಳು: 80 °C ನಲ್ಲಿ 50 g, ವಿಲೇಯತೆ","crystal",{"sub":"Cu⁠SO₄","T":80,"m":50}],
  ["kn","ತಂಪು ಪಾನೀಯದಲ್ಲಿ CO2 ವಿಲೇಯತೆ 30 °C","fizzy",{"sub":"CO₂","T":30}],
  ["en","normal saline drip in hospital: 0.9 g salt in 100 g of water at 25 °C, concentration of a solution","saline",{"sub":"Na⁠Cl","T":25,"m":0.9}],
  ["es","suero fisiológico del hospital: 0.9 g de sal en 100 g de agua a 25 °C, porcentaje en masa","saline",{"sub":"Na⁠Cl","T":25,"m":0.9}],
  ["hi","अस्पताल का सलाइन: 25 °C पर 100 g पानी में 0.9 g नमक, द्रव्यमान प्रतिशत","saline",{"sub":"Na⁠Cl","T":25,"m":0.9}],
  ["te","ఆసుపత్రి సెలైన్: 25 °C వద్ద 100 g నీటిలో 0.9 g ఉప్పు, ద్రవ్యరాశి శాతం","saline",{"sub":"Na⁠Cl","T":25,"m":0.9}],
  ["ta","மருத்துவமனை சலைன்: 25 °C இல் 100 g நீரில் 0.9 g உப்பு, நிறை சதவீதம்","saline",{"sub":"Na⁠Cl","T":25,"m":0.9}],
  ["kn","ಆಸ್ಪತ್ರೆಯ ಸಲೈನ್: 25 °C ನಲ್ಲಿ 100 g ನೀರಿನಲ್ಲಿ 0.9 g ಉಪ್ಪು, ರಾಶಿ ಶೇಕಡಾ","saline",{"sub":"Na⁠Cl","T":25,"m":0.9}]
],
i18n:{
 en:{
  "sw.fizzy":"A fizzy drink at {T} °C holds {m} g (grams) of carbon dioxide gas in every 100 g of water.","sw.saline":"A hospital saline drip has {m} g (grams) of {sb} in 100 g of water, at {T} °C.","sw.crystal":"In the lab you stir {m} g (grams) of {sb} into 100 g of water at {T} °C, to grow crystals.","sw.stirTea":"You stir {m} g (grams) of {sb} into 100 g of tea at {T} °C.","sw.stirWater":"You stir {m} g (grams) of {sb} into 100 g of water at {T} °C.","sw.idea":"<b>Solubility</b> is the most of a substance that can dissolve (mix in and vanish) in 100 g of water. Most solids dissolve more in hot water, but gases dissolve <b>less</b>.","sw.max":"At {T} °C, at most <b>{s} g</b> of {sb} can dissolve.","sw.flat":"The drink holds {m} g, so {ex} g of gas cannot stay dissolved: it bubbles out and the drink goes flat.","sw.over":"We added {m} g, which is more, so {s} g dissolves and <b>{ex} g</b> stays as solid at the bottom. The solution is full: <b>saturated</b>.","sw.sat":"We added {m} g, about as much as can fit, so the solution is full: <b>saturated</b>.","sw.unsat":"We added only {m} g, so it all dissolves and {more} g more could still fit: the solution is <b>unsaturated</b>.","sw.share":"As a share of the whole liquid: {m} ÷ (100 + {m}) × 100 = {pc}%. A drip must be exactly right, or it harms blood cells.","sw.cool":"If it cools to 20 °C, only {s20} g can stay dissolved, so <b>{c} g</b> comes out as crystals.","sw.try":"Try it: drag the temperature and watch the dot move above or below the curve on the graph.",
  "name":"Solubility Curves",
  "fsub":"S = the most solute that dissolves in 100 g of water at a given temperature; on the curve = saturated, below = unsaturated",
  "idea":"Each substance has its own solubility curve. Most solids dissolve more in hot water; gases dissolve less, so they bubble out when warm. Cooling a hot saturated solution makes crystals.",
  "p.sub":"substance","p.T":"temperature T","p.m":"amount added per 100 g of water",
  "ex.tea":"🍵 Sugar in hot vs cold tea","ex.salt":"🧂 Salt in water","ex.fizzy":"🥤 Fizzy drink going flat","ex.crystal":"💎 Growing crystals (school lab)",
  "sb.0":"sugar","sb.1":"salt","sb.2":"carbon dioxide","sb.3":"copper sulphate",
  "v.sub":"substance","v.S":"solubility at {T} °C","v.add":"added","v.state":"solution is","v.dis":"dissolved (mass %)","v.cool":"crystals if cooled to 20 °C",
  "st.un":"unsaturated","st.sat":"saturated","st.ex":"saturated + solid left over","st.gas":"saturated: extra gas bubbles out",
  "und.m":"{g} g in {w} g of water = {v} g per 100 g",
  "t1":"At {T} °C, at most {s} g of {sb} dissolves in 100 g of water.",
  "t2u":"We added {m} g, so the solution is unsaturated: {x} g more could still dissolve.",
  "t2x":"We added {m} g, so {x} g cannot dissolve and stays as solid at the bottom.",
  "t2g":"The drink holds {m} g, so {x} g of gas comes out as bubbles: the drink goes flat.",
  "t3":"Ask: if this solution cools to 20 °C (S = {s20} g), how much solid comes out? ({c} g)",
  "t3g":"Ask: why does a cold drink stay fizzy longer? At 20 °C water holds {s20} g of CO₂ per 100 g, more than when warm.",
  "t4.tea":"Sugar dissolves about twice as well at 80 °C as at 0 °C, which is why iced tea is sweetened with syrup.",
  "t4.salt":"Salt's curve is almost flat: hot water dissolves only a little more salt. Sea salt is made by evaporating, not cooling.",
  "t4.fizzy":"Gases are less soluble when warm. Fish in warm ponds can run short of dissolved oxygen for the same reason.",
  "t4.crystal":"In the lab, make a hot saturated solution, hang a seed crystal on a thread and let it cool slowly: the extra solid builds the crystal.",
  "c.xax":"temperature (°C)","c.yax":"g per 100 g water","c.above":"above: extra solid","c.below":"below: unsaturated","c.added":"added {m} g","c.extra":"{x} g extra",
  "q1":"On the board: {m} g of {sb} is added to 100 g of water at {T} °C. Is the solution saturated? How much is left over, or how much more could dissolve?",
  "s1a":"From the curve, S at {T} °C = {s} g per 100 g",
  "s1u":"{m} g < {s} g: unsaturated; {s} − {m} = {x} g more can dissolve",
  "s1x":"{m} g > {s} g: saturated; {m} − {s} = {x} g stays undissolved",
  "a1u":"Unsaturated: {x} g more can dissolve","a1x":"Saturated: {x} g left over",
  "q2":"How much copper sulphate dissolves in {w} g of water at {T} °C?",
  "s2a":"S at {T} °C = {s} g per 100 g of water",
  "q3":"A saturated solution of copper sulphate in 100 g of water is cooled from {T} °C to {T2} °C. What mass of crystals forms?",
  "s3a":"S({T} °C) = {s} g, S({T2} °C) = {s2} g",
  "a3":"{c} g of crystals",
  "q4":"{m} g of sugar is stirred into {w} g of water at {T} °C. Will it all dissolve?",
  "s4a":"{m} g in {w} g of water = {g} g per 100 g.","s4b":"S at {T} °C = {s} g.",
  "s4u":"{g} g ≤ {s} g, so it all dissolves","s4x":"{g} g > {s} g, so some stays undissolved",
  "a4u":"Yes, it all dissolves","a4x":"No, some sugar is left over",
  "ex.saline":"🏥 Saline drip: concentration of a solution","t4.saline":"A hospital saline drip is 0.9 % sodium chloride by mass/volume: 0.9 g of salt in every 100 mL. Too strong or too weak would harm blood cells, so the concentration must be exact.",
  "t6":"Solute + solvent = solution: the substance that dissolves (sugar, salt) is the solute; the liquid it dissolves in is the solvent. Water dissolves so many substances that it is called the universal solvent; that is also why clean water must be tested for dissolved salts and impurities.",
  "t7":"Concentration says how much solute is in a solution. Mass % = mass of solute ÷ mass of solution × 100: here {m} g in 100 g of water is {pc} %. Mass by volume % = grams of solute in 100 mL of solution.",
  "c.sal":"saline",
  "q5":"{s} g of salt is dissolved in {w} g of water. What is the mass percentage of the solution?","s5a":"mass % = mass of solute ÷ (mass of solute + mass of solvent) × 100",
  "q6":"{s} g of sodium chloride is dissolved to make {v} mL of solution. What is its concentration in mass by volume %?","s6a":"mass by volume % = mass of solute (g) ÷ volume of solution (mL) × 100",
  "t5":"A saturated solution is a physical equilibrium: solid ⇌ dissolved. At {T} °C crystals keep dissolving and dissolved particles keep crystallising at the same rate, so the amount dissolved stays at {s} g per 100 g of water.",
  "t5g":"Gas ⇌ dissolved gas is a physical equilibrium too: at {T} °C gas keeps dissolving and escaping at the same rate, holding {s} g per 100 g of water. Raise the pressure and more dissolves (Henry's law); open the bottle and it fizzes."
 },
 es:{
  "sw.fizzy":"Un refresco con gas a {T} °C tiene {m} g (gramos) de gas dióxido de carbono por cada 100 g de agua.","sw.saline":"Un suero salino de hospital tiene {m} g (gramos) de {sb} en 100 g de agua, a {T} °C.","sw.crystal":"En el laboratorio remueves {m} g (gramos) de {sb} en 100 g de agua a {T} °C, para hacer crecer cristales.","sw.stirTea":"Remueves {m} g (gramos) de {sb} en 100 g de té a {T} °C.","sw.stirWater":"Remueves {m} g (gramos) de {sb} en 100 g de agua a {T} °C.","sw.idea":"La <b>solubilidad</b> es lo máximo de una sustancia que se puede disolver (mezclarse y desaparecer) en 100 g de agua. Casi todos los sólidos se disuelven más en agua caliente, pero los gases se disuelven <b>menos</b>.","sw.max":"A {T} °C, como mucho se pueden disolver <b>{s} g</b> de {sb}.","sw.flat":"La bebida tiene {m} g, así que {ex} g de gas no pueden seguir disueltos: salen en burbujas y la bebida pierde el gas.","sw.over":"Añadimos {m} g, que es más, así que se disuelven {s} g y <b>{ex} g</b> quedan como sólido en el fondo. La disolución está llena: <b>saturada</b>.","sw.sat":"Añadimos {m} g, más o menos lo que cabe, así que la disolución está llena: <b>saturada</b>.","sw.unsat":"Añadimos solo {m} g, así que todo se disuelve y aún cabrían {more} g más: la disolución está <b>insaturada</b>.","sw.share":"Como parte de todo el líquido: {m} ÷ (100 + {m}) × 100 = {pc}%. Un suero debe ser exacto, o daña las células de la sangre.","sw.cool":"Si se enfría a 20 °C, solo {s20} g pueden seguir disueltos, así que <b>{c} g</b> salen como cristales.","sw.try":"Pruébalo: arrastra la temperatura y mira cómo el punto se mueve por encima o por debajo de la curva de la gráfica.",
  "name":"Curvas de solubilidad",
  "fsub":"S = lo máximo de soluto que se disuelve en 100 g de agua a cierta temperatura; sobre la curva = saturada, debajo = no saturada",
  "idea":"Cada sustancia tiene su curva de solubilidad. Casi todos los sólidos se disuelven más en agua caliente; los gases se disuelven menos y salen en burbujas al calentarse. Al enfriar una disolución caliente saturada se forman cristales.",
  "p.sub":"sustancia","p.T":"temperatura T","p.m":"cantidad añadida por 100 g de agua",
  "ex.tea":"🍵 Azúcar en té caliente y frío","ex.salt":"🧂 Sal en agua","ex.fizzy":"🥤 Refresco que pierde el gas","ex.crystal":"💎 Cultivo de cristales (laboratorio escolar)",
  "sb.0":"azúcar","sb.1":"sal","sb.2":"dióxido de carbono","sb.3":"sulfato de cobre",
  "v.sub":"sustancia","v.S":"solubilidad a {T} °C","v.add":"añadido","v.state":"la disolución está","v.dis":"disuelto (% en masa)","v.cool":"cristales si se enfría a 20 °C",
  "st.un":"no saturada","st.sat":"saturada","st.ex":"saturada + sólido sobrante","st.gas":"saturada: el gas extra sale en burbujas",
  "und.m":"{g} g en {w} g de agua = {v} g por 100 g",
  "t1":"A {T} °C, como máximo se disuelven {s} g de {sb} en 100 g de agua.",
  "t2u":"Añadimos {m} g, así que la disolución no está saturada: aún caben {x} g más.",
  "t2x":"Añadimos {m} g, así que {x} g no se disuelven y quedan como sólido en el fondo.",
  "t2g":"La bebida tiene {m} g, así que {x} g de gas salen en burbujas: el refresco pierde el gas.",
  "t3":"Pregunta: si esta disolución se enfría a 20 °C (S = {s20} g), ¿cuánto sólido sale? ({c} g)",
  "t3g":"Pregunta: ¿por qué un refresco frío conserva más el gas? A 20 °C el agua retiene {s20} g de CO₂ por 100 g, más que en caliente.",
  "t4.tea":"El azúcar se disuelve casi el doble a 80 °C que a 0 °C; por eso el té helado se endulza con jarabe.",
  "t4.salt":"La curva de la sal es casi plana: el agua caliente disuelve solo un poco más. La sal marina se obtiene evaporando, no enfriando.",
  "t4.fizzy":"Los gases son menos solubles en caliente. Por eso a los peces de estanques cálidos les puede faltar oxígeno disuelto.",
  "t4.crystal":"En el laboratorio se prepara una disolución caliente saturada, se cuelga un cristal semilla de un hilo y se deja enfriar despacio: el sólido extra hace crecer el cristal.",
  "c.xax":"temperatura (°C)","c.yax":"g por 100 g de agua","c.above":"arriba: sólido extra","c.below":"abajo: no saturada","c.added":"añadido {m} g","c.extra":"{x} g de más",
  "q1":"En la pizarra: se añaden {m} g de {sb} a 100 g de agua a {T} °C. ¿Está saturada la disolución? ¿Cuánto sobra o cuánto más se podría disolver?",
  "s1a":"Según la curva, S a {T} °C = {s} g por 100 g",
  "s1u":"{m} g < {s} g: no saturada; {s} − {m} = {x} g más se pueden disolver",
  "s1x":"{m} g > {s} g: saturada; {m} − {s} = {x} g quedan sin disolver",
  "a1u":"No saturada: caben {x} g más","a1x":"Saturada: sobran {x} g",
  "q2":"¿Cuánto sulfato de cobre se disuelve en {w} g de agua a {T} °C?",
  "s2a":"S a {T} °C = {s} g por 100 g de agua",
  "q3":"Una disolución saturada de sulfato de cobre en 100 g de agua se enfría de {T} °C a {T2} °C. ¿Qué masa de cristales se forma?",
  "s3a":"S({T} °C) = {s} g, S({T2} °C) = {s2} g",
  "a3":"{c} g de cristales",
  "q4":"Se mezclan {m} g de azúcar en {w} g de agua a {T} °C. ¿Se disuelve todo?",
  "s4a":"{m} g en {w} g de agua = {g} g por 100 g.","s4b":"S a {T} °C = {s} g.",
  "s4u":"{g} g ≤ {s} g, así que se disuelve todo","s4x":"{g} g > {s} g, así que una parte queda sin disolver",
  "a4u":"Sí, se disuelve todo","a4x":"No, sobra algo de azúcar",
  "ex.saline":"🏥 Suero fisiológico: concentración de una disolución","t4.saline":"El suero del hospital tiene 0.9 % de cloruro de sodio en masa/volumen: 0.9 g de sal por cada 100 mL. Más concentrado o más diluido dañaría los glóbulos, así que la concentración debe ser exacta.",
  "t6":"Soluto + disolvente = disolución: la sustancia que se disuelve (azúcar, sal) es el soluto; el líquido en que se disuelve es el disolvente. El agua disuelve tantas sustancias que se la llama disolvente universal; por eso el agua potable se analiza para ver las sales e impurezas disueltas.",
  "t7":"La concentración dice cuánto soluto hay en una disolución. % en masa = masa de soluto ÷ masa de disolución × 100: aquí {m} g en 100 g de agua dan {pc} %. % masa/volumen = gramos de soluto en 100 mL de disolución.",
  "c.sal":"suero",
  "q5":"Se disuelven {s} g de sal en {w} g de agua. ¿Cuál es el porcentaje en masa de la disolución?","s5a":"% en masa = masa de soluto ÷ (masa de soluto + masa de disolvente) × 100",
  "q6":"Se disuelven {s} g de cloruro de sodio hasta obtener {v} mL de disolución. ¿Cuál es su concentración en % masa/volumen?","s6a":"% masa/volumen = masa de soluto (g) ÷ volumen de disolución (mL) × 100",
  "t5":"Una disolución saturada es un equilibrio físico: sólido ⇌ disuelto. A {T} °C los cristales se siguen disolviendo y las partículas disueltas siguen cristalizando a la misma velocidad, así que lo disuelto se queda en {s} g por 100 g de agua.",
  "t5g":"Gas ⇌ gas disuelto también es un equilibrio físico: a {T} °C el gas se disuelve y escapa a la misma velocidad, con {s} g por 100 g de agua. Si sube la presión se disuelve más (ley de Henry); al abrir la botella burbujea."
 },
 hi:{
  "sw.fizzy":"{T} °C पर एक सोडा पेय के हर 100 g पानी में {m} g (ग्राम) कार्बन डाइऑक्साइड गैस है।","sw.saline":"अस्पताल की सेलाइन ड्रिप में {T} °C पर 100 g पानी में {m} g (ग्राम) {sb} है।","sw.crystal":"प्रयोगशाला में आप क्रिस्टल उगाने के लिए {m} g (ग्राम) {sb} को {T} °C के 100 g पानी में घोलते हैं।","sw.stirTea":"आप {m} g (ग्राम) {sb} को {T} °C की 100 g चाय में घोलते हैं।","sw.stirWater":"आप {m} g (ग्राम) {sb} को {T} °C के 100 g पानी में घोलते हैं।","sw.idea":"<b>विलेयता</b> किसी पदार्थ की वह सबसे ज़्यादा मात्रा है जो 100 g पानी में घुल (मिलकर गायब हो) सकती है। अधिकतर ठोस गरम पानी में ज़्यादा घुलते हैं, पर गैसें <b>कम</b> घुलती हैं।","sw.max":"{T} °C पर ज़्यादा से ज़्यादा <b>{s} g</b> {sb} घुल सकता है।","sw.flat":"पेय में {m} g गैस है, इसलिए {ex} g गैस घुली नहीं रह सकती: वह बुलबुले बनकर निकल जाती है और पेय की झाग चली जाती है।","sw.over":"हमने {m} g डाला, जो ज़्यादा है, इसलिए {s} g घुलता है और <b>{ex} g</b> ठोस बनकर तले में रह जाता है। विलयन भर गया है: <b>संतृप्त</b>।","sw.sat":"हमने {m} g डाला, लगभग उतना जितना समा सकता है, इसलिए विलयन भर गया है: <b>संतृप्त</b>।","sw.unsat":"हमने सिर्फ़ {m} g डाला, इसलिए सब घुल जाता है और {more} g और समा सकता है: विलयन <b>असंतृप्त</b> है।","sw.share":"पूरे द्रव के हिस्से के रूप में: {m} ÷ (100 + {m}) × 100 = {pc}%। ड्रिप बिल्कुल सही होनी चाहिए, वरना वह रक्त कोशिकाओं को नुकसान पहुँचाती है।","sw.cool":"अगर यह 20 °C तक ठंडा हो, तो सिर्फ़ {s20} g घुला रह सकता है, इसलिए <b>{c} g</b> क्रिस्टल बनकर निकल आता है।","sw.try":"करके देखिए: तापमान खिसकाइए और ग्राफ़ पर बिंदु को वक्र के ऊपर या नीचे जाते देखिए।",
  "name":"विलेयता वक्र",
  "fsub":"S = किसी ताप पर 100 g पानी में घुलने वाला अधिकतम विलेय; वक्र पर = संतृप्त, नीचे = असंतृप्त",
  "idea":"हर पदार्थ का अपना विलेयता वक्र होता है। अधिकतर ठोस गरम पानी में अधिक घुलते हैं; गैसें कम घुलती हैं, इसलिए गरम होने पर बुलबुले बनकर निकलती हैं। गरम संतृप्त विलयन ठंडा करने पर क्रिस्टल बनते हैं।",
  "p.sub":"पदार्थ","p.T":"ताप T","p.m":"100 g पानी में डाली गई मात्रा",
  "ex.tea":"🍵 गरम और ठंडी चाय में चीनी","ex.salt":"🧂 पानी में नमक","ex.fizzy":"🥤 कोल्ड ड्रिंक की गैस निकलना","ex.crystal":"💎 क्रिस्टल उगाना (विद्यालय प्रयोगशाला)",
  "sb.0":"चीनी","sb.1":"नमक","sb.2":"कार्बन डाइऑक्साइड","sb.3":"कॉपर सल्फेट",
  "v.sub":"पदार्थ","v.S":"{T} °C पर विलेयता","v.add":"डाला गया","v.state":"विलयन","v.dis":"घुला हुआ (द्रव्यमान %)","v.cool":"20 °C तक ठंडा करने पर क्रिस्टल",
  "st.un":"असंतृप्त","st.sat":"संतृप्त","st.ex":"संतृप्त + बचा हुआ ठोस","st.gas":"संतृप्त: अतिरिक्त गैस बुलबुले बनकर निकलती",
  "und.m":"{w} g पानी में {g} g = {v} g प्रति 100 g",
  "t1":"{T} °C पर 100 g पानी में अधिक से अधिक {s} g {sb} घुलती है।",
  "t2u":"हमने {m} g डाला, इसलिए विलयन असंतृप्त है: अभी {x} g और घुल सकता है।",
  "t2x":"हमने {m} g डाला, इसलिए {x} g नहीं घुलता और तली में ठोस रहता है।",
  "t2g":"पेय में {m} g है, इसलिए {x} g गैस बुलबुले बनकर निकलती है: पेय फीका हो जाता है।",
  "t3":"पूछिए: यदि यह विलयन 20 °C तक ठंडा हो (S = {s20} g), तो कितना ठोस निकलेगा? ({c} g)",
  "t3g":"पूछिए: ठंडा पेय देर तक झागदार क्यों रहता है? 20 °C पर पानी 100 g में {s20} g CO₂ रखता है, गरम से अधिक।",
  "t4.tea":"चीनी 80 °C पर 0 °C की तुलना में लगभग दोगुनी घुलती है, इसलिए ठंडी चाय में चाशनी डालते हैं।",
  "t4.salt":"नमक का वक्र लगभग सपाट है: गरम पानी थोड़ा ही अधिक नमक घोलता है। समुद्री नमक वाष्पन से बनता है, ठंडा करके नहीं।",
  "t4.fizzy":"गरम होने पर गैसें कम घुलती हैं। इसी कारण गरम तालाब में मछलियों को घुली ऑक्सीजन कम मिल सकती है।",
  "t4.crystal":"प्रयोगशाला में गरम संतृप्त विलयन बनाएँ, धागे पर एक छोटा क्रिस्टल लटकाएँ और धीरे ठंडा होने दें: अतिरिक्त ठोस क्रिस्टल को बड़ा करता है।",
  "c.xax":"ताप (°C)","c.yax":"g प्रति 100 g पानी","c.above":"ऊपर: अतिरिक्त ठोस","c.below":"नीचे: असंतृप्त","c.added":"डाला {m} g","c.extra":"{x} g अतिरिक्त",
  "q1":"बोर्ड पर: {T} °C पर 100 g पानी में {m} g {sb} डाली गई। क्या विलयन संतृप्त है? कितना बचेगा, या कितना और घुल सकता है?",
  "s1a":"वक्र से, {T} °C पर S = {s} g प्रति 100 g",
  "s1u":"{m} g < {s} g: असंतृप्त; {s} − {m} = {x} g और घुल सकता है",
  "s1x":"{m} g > {s} g: संतृप्त; {m} − {s} = {x} g बिना घुले रहता है",
  "a1u":"असंतृप्त: {x} g और घुल सकता है","a1x":"संतृप्त: {x} g बचा",
  "q2":"{T} °C पर {w} g पानी में कितना कॉपर सल्फेट घुलेगा?",
  "s2a":"{T} °C पर S = {s} g प्रति 100 g पानी",
  "q3":"100 g पानी में कॉपर सल्फेट का संतृप्त विलयन {T} °C से {T2} °C तक ठंडा किया गया। कितने द्रव्यमान के क्रिस्टल बनेंगे?",
  "s3a":"S({T} °C) = {s} g, S({T2} °C) = {s2} g",
  "a3":"{c} g क्रिस्टल",
  "q4":"{T} °C पर {w} g पानी में {m} g चीनी घोली गई। क्या पूरी घुल जाएगी?",
  "s4a":"{w} g पानी में {m} g = {g} g प्रति 100 g।","s4b":"{T} °C पर S = {s} g।",
  "s4u":"{g} g ≤ {s} g, इसलिए पूरी घुल जाती है","s4x":"{g} g > {s} g, इसलिए कुछ बिना घुले रहती है",
  "a4u":"हाँ, पूरी घुल जाती है","a4x":"नहीं, कुछ चीनी बचती है",
  "ex.saline":"🏥 सलाइन ड्रिप: विलयन की सांद्रता","t4.saline":"अस्पताल की सलाइन ड्रिप में द्रव्यमान/आयतन से 0.9 % सोडियम क्लोराइड होता है: हर 100 mL में 0.9 g नमक। अधिक या कम सांद्रता रक्त कोशिकाओं को हानि पहुँचाती है, इसलिए सांद्रता सटीक होनी चाहिए।",
  "t6":"विलेय + विलायक = विलयन: जो पदार्थ घुलता है (चीनी, नमक) वह विलेय है; जिस द्रव में घुलता है वह विलायक है। पानी इतने पदार्थ घोलता है कि उसे सार्वत्रिक विलायक कहते हैं; इसीलिए पीने के पानी में घुले लवणों और अशुद्धियों की जाँच की जाती है।",
  "t7":"सांद्रता बताती है कि विलयन में कितना विलेय है। द्रव्यमान % = विलेय का द्रव्यमान ÷ विलयन का द्रव्यमान × 100: यहाँ 100 g पानी में {m} g से {pc} %। द्रव्यमान/आयतन % = 100 mL विलयन में विलेय के ग्राम।",
  "c.sal":"सलाइन",
  "q5":"{w} g पानी में {s} g नमक घोला गया। विलयन का द्रव्यमान प्रतिशत क्या है?","s5a":"द्रव्यमान % = विलेय का द्रव्यमान ÷ (विलेय + विलायक का द्रव्यमान) × 100",
  "q6":"{s} g सोडियम क्लोराइड घोलकर {v} mL विलयन बनाया गया। उसकी द्रव्यमान/आयतन % सांद्रता क्या है?","s6a":"द्रव्यमान/आयतन % = विलेय का द्रव्यमान (g) ÷ विलयन का आयतन (mL) × 100",
  "t5":"संतृप्त विलयन एक भौतिक साम्य है: ठोस ⇌ घुला हुआ। {T} °C पर क्रिस्टल घुलते रहते हैं और घुले कण उसी दर से क्रिस्टल बनाते रहते हैं, इसलिए घुली मात्रा 100 g जल में {s} g पर बनी रहती है।",
  "t5g":"गैस ⇌ घुली गैस भी भौतिक साम्य है: {T} °C पर गैस उसी दर से घुलती और निकलती है, 100 g जल में {s} g रहती है। दाब बढ़ाने पर अधिक घुलती है (हेनरी का नियम); बोतल खोलने पर बुलबुले निकलते हैं।"
 },
 te:{
  "sw.fizzy":"{T} °C వద్ద ఉన్న సోడా పానీయంలో ప్రతి 100 g నీటికి {m} g (గ్రాములు) కార్బన్ డయాక్సైడ్ వాయువు ఉంది.","sw.saline":"ఆసుపత్రి సెలైన్ డ్రిప్‌లో {T} °C వద్ద 100 g నీటిలో {m} g (గ్రాములు) {sb} ఉంది.","sw.crystal":"ప్రయోగశాలలో స్ఫటికాలు పెంచడానికి మీరు {m} g (గ్రాములు) {sb} ను {T} °C వద్ద ఉన్న 100 g నీటిలో కలుపుతారు.","sw.stirTea":"మీరు {m} g (గ్రాములు) {sb} ను {T} °C వద్ద ఉన్న 100 g టీలో కలుపుతారు.","sw.stirWater":"మీరు {m} g (గ్రాములు) {sb} ను {T} °C వద్ద ఉన్న 100 g నీటిలో కలుపుతారు.","sw.idea":"<b>ద్రావణీయత</b> అంటే 100 g నీటిలో ఒక పదార్థం గరిష్ఠంగా ఎంత కరగగలదో (కలిసి కనిపించకుండా పోగలదో) అంత. చాలా ఘనపదార్థాలు వేడి నీటిలో ఎక్కువగా కరుగుతాయి, కానీ వాయువులు <b>తక్కువగా</b> కరుగుతాయి.","sw.max":"{T} °C వద్ద గరిష్ఠంగా <b>{s} g</b> {sb} కరగగలదు.","sw.flat":"పానీయంలో {m} g ఉంది, కాబట్టి {ex} g వాయువు కరిగి ఉండలేదు: అది బుడగలుగా బయటకు వస్తుంది, పానీయం చప్పబడుతుంది.","sw.over":"మనం {m} g కలిపాం, అది ఎక్కువ, కాబట్టి {s} g కరుగుతుంది, <b>{ex} g</b> ఘనంగా అడుగున మిగులుతుంది. ద్రావణం నిండిపోయింది: <b>సంతృప్త</b> ద్రావణం.","sw.sat":"మనం {m} g కలిపాం, దాదాపు పట్టేంత, కాబట్టి ద్రావణం నిండిపోయింది: <b>సంతృప్త</b> ద్రావణం.","sw.unsat":"మనం కేవలం {m} g కలిపాం, కాబట్టి అంతా కరుగుతుంది, ఇంకా {more} g పట్టగలదు: ఇది <b>అసంతృప్త</b> ద్రావణం.","sw.share":"మొత్తం ద్రవంలో వాటాగా: {m} ÷ (100 + {m}) × 100 = {pc}%. డ్రిప్ సరిగ్గా ఉండాలి, లేకపోతే రక్త కణాలకు హాని చేస్తుంది.","sw.cool":"అది 20 °C కి చల్లారితే కేవలం {s20} g మాత్రమే కరిగి ఉండగలదు, కాబట్టి <b>{c} g</b> స్ఫటికాలుగా బయటకు వస్తుంది.","sw.try":"ప్రయత్నించండి: ఉష్ణోగ్రతను లాగి, గ్రాఫ్‌పై చుక్క వక్రం పైకి లేదా కిందికి కదలడం చూడండి.",
  "name":"ద్రావణీయత వక్రాలు",
  "fsub":"S = ఒక ఉష్ణోగ్రత వద్ద 100 g నీటిలో కరిగే గరిష్ఠ ద్రావితం; వక్రంపై = సంతృప్త, కింద = అసంతృప్త",
  "idea":"ప్రతి పదార్థానికి తనదైన ద్రావణీయత వక్రం ఉంటుంది. చాలా ఘనపదార్థాలు వేడి నీటిలో ఎక్కువగా కరుగుతాయి; వాయువులు తక్కువగా కరుగుతాయి, అందుకే వేడెక్కితే బుడగలుగా బయటకు వస్తాయి. వేడి సంతృప్త ద్రావణాన్ని చల్లార్చితే స్ఫటికాలు ఏర్పడతాయి.",
  "p.sub":"పదార్థం","p.T":"ఉష్ణోగ్రత T","p.m":"100 g నీటికి కలిపిన మొత్తం",
  "ex.tea":"🍵 వేడి, చల్లని టీలో చక్కెర","ex.salt":"🧂 నీటిలో ఉప్పు","ex.fizzy":"🥤 కూల్ డ్రింక్ గ్యాస్ పోవడం","ex.crystal":"💎 స్ఫటికాలు పెంచడం (పాఠశాల ప్రయోగశాల)",
  "sb.0":"చక్కెర","sb.1":"ఉప్పు","sb.2":"కార్బన్ డయాక్సైడ్","sb.3":"కాపర్ సల్ఫేట్",
  "v.sub":"పదార్థం","v.S":"{T} °C వద్ద ద్రావణీయత","v.add":"కలిపినది","v.state":"ద్రావణం","v.dis":"కరిగినది (ద్రవ్యరాశి %)","v.cool":"20 °C కి చల్లార్చితే స్ఫటికాలు",
  "st.un":"అసంతృప్త","st.sat":"సంతృప్త","st.ex":"సంతృప్త + మిగిలిన ఘనం","st.gas":"సంతృప్త: అదనపు వాయువు బుడగలుగా బయటకు",
  "und.m":"{w} g నీటిలో {g} g = 100 g కు {v} g",
  "t1":"{T} °C వద్ద 100 g నీటిలో గరిష్ఠంగా {s} g {sb} కరుగుతుంది.",
  "t2u":"మనం {m} g కలిపాం, కాబట్టి ద్రావణం అసంతృప్తం: ఇంకా {x} g కరగగలదు.",
  "t2x":"మనం {m} g కలిపాం, కాబట్టి {x} g కరగక అడుగున ఘనంగా మిగులుతుంది.",
  "t2g":"పానీయంలో {m} g ఉంది, కాబట్టి {x} g వాయువు బుడగలుగా పోతుంది: పానీయం చప్పబడుతుంది.",
  "t3":"అడగండి: ఈ ద్రావణం 20 °C కి చల్లారితే (S = {s20} g) ఎంత ఘనం బయటకు వస్తుంది? ({c} g)",
  "t3g":"అడగండి: చల్లని పానీయం ఎక్కువసేపు గ్యాస్‌తో ఎందుకు ఉంటుంది? 20 °C వద్ద నీరు 100 g కు {s20} g CO₂ నిలుపుతుంది, వేడికంటే ఎక్కువ.",
  "t4.tea":"చక్కెర 0 °C కంటే 80 °C వద్ద దాదాపు రెట్టింపు కరుగుతుంది, అందుకే చల్లని టీకి పాకం వాడతారు.",
  "t4.salt":"ఉప్పు వక్రం దాదాపు చదునుగా ఉంటుంది: వేడి నీరు కొంచెం ఎక్కువ ఉప్పు మాత్రమే కరిగిస్తుంది. సముద్ర ఉప్పు బాష్పీభవనంతో వస్తుంది, చల్లార్చడంతో కాదు.",
  "t4.fizzy":"వేడిలో వాయువులు తక్కువగా కరుగుతాయి. అందుకే వేడి చెరువుల్లో చేపలకు కరిగిన ఆక్సిజన్ తక్కువవుతుంది.",
  "t4.crystal":"ప్రయోగశాలలో వేడి సంతృప్త ద్రావణం చేసి, దారానికి ఒక చిన్న స్ఫటికం వేలాడదీసి నెమ్మదిగా చల్లారనివ్వండి: అదనపు ఘనం స్ఫటికాన్ని పెంచుతుంది.",
  "c.xax":"ఉష్ణోగ్రత (°C)","c.yax":"100 g నీటికి g","c.above":"పైన: అదనపు ఘనం","c.below":"కింద: అసంతృప్త","c.added":"కలిపినది {m} g","c.extra":"{x} g అదనం",
  "q1":"బోర్డుపై: {T} °C వద్ద 100 g నీటిలో {m} g {sb} కలిపారు. ద్రావణం సంతృప్తమా? ఎంత మిగులుతుంది, లేదా ఇంకా ఎంత కరగగలదు?",
  "s1a":"వక్రం నుండి {T} °C వద్ద S = 100 g కు {s} g",
  "s1u":"{m} g < {s} g: అసంతృప్త; {s} − {m} = {x} g ఇంకా కరగగలదు",
  "s1x":"{m} g > {s} g: సంతృప్త; {m} − {s} = {x} g కరగకుండా మిగులుతుంది",
  "a1u":"అసంతృప్త: ఇంకా {x} g కరగగలదు","a1x":"సంతృప్త: {x} g మిగిలింది",
  "q2":"{T} °C వద్ద {w} g నీటిలో ఎంత కాపర్ సల్ఫేట్ కరుగుతుంది?",
  "s2a":"{T} °C వద్ద S = 100 g నీటికి {s} g",
  "q3":"100 g నీటిలో కాపర్ సల్ఫేట్ సంతృప్త ద్రావణాన్ని {T} °C నుండి {T2} °C కి చల్లార్చారు. ఎంత ద్రవ్యరాశి స్ఫటికాలు ఏర్పడతాయి?",
  "s3a":"S({T} °C) = {s} g, S({T2} °C) = {s2} g",
  "a3":"{c} g స్ఫటికాలు",
  "q4":"{T} °C వద్ద {w} g నీటిలో {m} g చక్కెర కలిపారు. మొత్తం కరుగుతుందా?",
  "s4a":"{w} g నీటిలో {m} g = 100 g కు {g} g.","s4b":"{T} °C వద్ద S = {s} g.",
  "s4u":"{g} g ≤ {s} g, కాబట్టి మొత్తం కరుగుతుంది","s4x":"{g} g > {s} g, కాబట్టి కొంత కరగకుండా మిగులుతుంది",
  "a4u":"అవును, మొత్తం కరుగుతుంది","a4x":"లేదు, కొంత చక్కెర మిగులుతుంది",
  "ex.saline":"🏥 సెలైన్ డ్రిప్: ద్రావణం గాఢత","t4.saline":"ఆసుపత్రి సెలైన్ డ్రిప్‌లో ద్రవ్యరాశి/ఘనపరిమాణం ప్రకారం 0.9 % సోడియం క్లోరైడ్ ఉంటుంది: ప్రతి 100 mL లో 0.9 g ఉప్పు. ఎక్కువ లేదా తక్కువ గాఢత రక్తకణాలకు హాని చేస్తుంది, కాబట్టి గాఢత కచ్చితంగా ఉండాలి.",
  "t6":"ద్రావితం + ద్రావణి = ద్రావణం: కరిగే పదార్థం (చక్కెర, ఉప్పు) ద్రావితం; అది కరిగే ద్రవం ద్రావణి. నీరు ఎన్నో పదార్థాలను కరిగిస్తుంది కాబట్టి దాన్ని సార్వత్రిక ద్రావణి అంటారు; అందుకే తాగునీటిలో కరిగిన లవణాలు, మలినాలను పరీక్షిస్తారు.",
  "t7":"ద్రావణంలో ఎంత ద్రావితం ఉందో గాఢత చెబుతుంది. ద్రవ్యరాశి % = ద్రావితం ద్రవ్యరాశి ÷ ద్రావణం ద్రవ్యరాశి × 100: ఇక్కడ 100 g నీటిలో {m} g అంటే {pc} %. ద్రవ్యరాశి/ఘనపరిమాణ % = 100 mL ద్రావణంలో ద్రావితం గ్రాములు.",
  "c.sal":"సెలైన్",
  "q5":"{w} g నీటిలో {s} g ఉప్పు కరిగించారు. ద్రావణం ద్రవ్యరాశి శాతం ఎంత?","s5a":"ద్రవ్యరాశి % = ద్రావితం ద్రవ్యరాశి ÷ (ద్రావితం + ద్రావణి ద్రవ్యరాశి) × 100",
  "q6":"{s} g సోడియం క్లోరైడ్ కరిగించి {v} mL ద్రావణం చేశారు. దాని ద్రవ్యరాశి/ఘనపరిమాణ % గాఢత ఎంత?","s6a":"ద్రవ్యరాశి/ఘనపరిమాణ % = ద్రావితం ద్రవ్యరాశి (g) ÷ ద్రావణం ఘనపరిమాణం (mL) × 100",
  "t5":"సంతృప్త ద్రావణం ఒక భౌతిక సమతాస్థితి: ఘనం ⇌ కరిగినది. {T} °C వద్ద స్ఫటికాలు కరుగుతూనే ఉంటాయి, కరిగిన కణాలు అదే రేటుతో స్ఫటికీకరణం చెందుతాయి, కాబట్టి కరిగిన పరిమాణం 100 g నీటికి {s} g వద్ద స్థిరంగా ఉంటుంది.",
  "t5g":"వాయువు ⇌ కరిగిన వాయువు కూడా భౌతిక సమతాస్థితి: {T} °C వద్ద వాయువు అదే రేటుతో కరుగుతూ బయటకు వస్తూ ఉంటుంది, 100 g నీటికి {s} g. పీడనం పెంచితే ఎక్కువ కరుగుతుంది (హెన్రీ నియమం); సీసా తెరిస్తే బుడగలు వస్తాయి."
 },
 ta:{
  "sw.fizzy":"{T} °C இல் உள்ள ஒரு சோடா பானத்தில் ஒவ்வொரு 100 g நீரிலும் {m} g (கிராம்) கார்பன் டைஆக்சைடு வாயு உள்ளது.","sw.saline":"மருத்துவமனை உப்புநீர் சொட்டுமருந்தில் {T} °C இல் 100 g நீரில் {m} g (கிராம்) {sb} உள்ளது.","sw.crystal":"ஆய்வகத்தில் படிகங்கள் வளர்க்க, நீங்கள் {m} g (கிராம்) {sb} ஐ {T} °C இல் உள்ள 100 g நீரில் கலக்குகிறீர்கள்.","sw.stirTea":"நீங்கள் {m} g (கிராம்) {sb} ஐ {T} °C இல் உள்ள 100 g தேநீரில் கலக்குகிறீர்கள்.","sw.stirWater":"நீங்கள் {m} g (கிராம்) {sb} ஐ {T} °C இல் உள்ள 100 g நீரில் கலக்குகிறீர்கள்.","sw.idea":"<b>கரைதிறன்</b> என்பது 100 g நீரில் ஒரு பொருள் அதிகபட்சம் எவ்வளவு கரைய (கலந்து மறைய) முடியும் என்பது. பெரும்பாலான திண்மங்கள் சூடான நீரில் அதிகம் கரையும், ஆனால் வாயுக்கள் <b>குறைவாகக்</b> கரையும்.","sw.max":"{T} °C இல் அதிகபட்சம் <b>{s} g</b> {sb} கரைய முடியும்.","sw.flat":"பானத்தில் {m} g உள்ளது, எனவே {ex} g வாயு கரைந்திருக்க முடியாது: அது குமிழ்களாக வெளியேறுகிறது, பானம் சுவையிழக்கிறது.","sw.over":"நாம் {m} g சேர்த்தோம், அது அதிகம், எனவே {s} g கரைகிறது, <b>{ex} g</b> திண்மமாக அடியில் தங்குகிறது. கரைசல் நிறைந்துவிட்டது: <b>நிறைவுற்ற</b> கரைசல்.","sw.sat":"நாம் {m} g சேர்த்தோம், ஏறக்குறைய கொள்ளும் அளவு, எனவே கரைசல் நிறைந்துவிட்டது: <b>நிறைவுற்ற</b> கரைசல்.","sw.unsat":"நாம் {m} g மட்டுமே சேர்த்தோம், எனவே அனைத்தும் கரைகிறது, இன்னும் {more} g கொள்ளும்: இது <b>நிறைவுறாத</b> கரைசல்.","sw.share":"முழுத் திரவத்தின் பங்காக: {m} ÷ (100 + {m}) × 100 = {pc}%. சொட்டுமருந்து சரியாக இருக்க வேண்டும், இல்லையெனில் இரத்த செல்களுக்குத் தீங்கு.","sw.cool":"அது 20 °C க்குக் குளிர்ந்தால் {s20} g மட்டுமே கரைந்திருக்கும், எனவே <b>{c} g</b> படிகங்களாக வெளிவருகிறது.","sw.try":"முயன்று பாருங்கள்: வெப்பநிலையை இழுத்து, வரைபடத்தில் புள்ளி வளைவுக்கு மேலே அல்லது கீழே நகர்வதைப் பாருங்கள்.",
  "name":"கரைதிறன் வளைவுகள்",
  "fsub":"S = ஒரு வெப்பநிலையில் 100 g நீரில் கரையும் அதிகபட்ச கரைபொருள்; வளைவின் மேல் = தெவிட்டிய, கீழே = தெவிட்டாத",
  "idea":"ஒவ்வொரு பொருளுக்கும் தனி கரைதிறன் வளைவு உண்டு. பெரும்பாலான திண்மங்கள் சூடான நீரில் அதிகம் கரையும்; வாயுக்கள் குறைவாகக் கரையும், அதனால் சூடானால் குமிழ்களாக வெளியேறும். சூடான தெவிட்டிய கரைசலைக் குளிர்வித்தால் படிகங்கள் உருவாகும்.",
  "p.sub":"பொருள்","p.T":"வெப்பநிலை T","p.m":"100 g நீருக்குச் சேர்த்த அளவு",
  "ex.tea":"🍵 சூடான, குளிர்ந்த தேநீரில் சர்க்கரை","ex.salt":"🧂 நீரில் உப்பு","ex.fizzy":"🥤 குளிர்பானம் வாயு இழத்தல்","ex.crystal":"💎 படிகம் வளர்த்தல் (பள்ளி ஆய்வகம்)",
  "sb.0":"சர்க்கரை","sb.1":"உப்பு","sb.2":"கார்பன் டை ஆக்சைடு","sb.3":"காப்பர் சல்பேட்",
  "v.sub":"பொருள்","v.S":"{T} °C இல் கரைதிறன்","v.add":"சேர்த்தது","v.state":"கரைசல்","v.dis":"கரைந்தது (நிறை %)","v.cool":"20 °C க்குக் குளிர்ந்தால் படிகங்கள்",
  "st.un":"தெவிட்டாத","st.sat":"தெவிட்டிய","st.ex":"தெவிட்டிய + மீதித் திண்மம்","st.gas":"தெவிட்டிய: கூடுதல் வாயு குமிழாக வெளியேறும்",
  "und.m":"{w} g நீரில் {g} g = 100 g க்கு {v} g",
  "t1":"{T} °C இல் 100 g நீரில் அதிகபட்சம் {s} g {sb} கரையும்.",
  "t2u":"நாம் {m} g சேர்த்தோம், எனவே கரைசல் தெவிட்டாதது: இன்னும் {x} g கரையலாம்.",
  "t2x":"நாம் {m} g சேர்த்தோம், எனவே {x} g கரையாமல் அடியில் திண்மமாகத் தங்கும்.",
  "t2g":"பானத்தில் {m} g உள்ளது, எனவே {x} g வாயு குமிழ்களாக வெளியேறும்: பானம் சப்பென்று ஆகும்.",
  "t3":"கேளுங்கள்: இந்தக் கரைசல் 20 °C க்குக் குளிர்ந்தால் (S = {s20} g) எவ்வளவு திண்மம் வெளிவரும்? ({c} g)",
  "t3g":"கேளுங்கள்: குளிர்ந்த பானம் ஏன் நீண்ட நேரம் வாயுவுடன் இருக்கிறது? 20 °C இல் நீர் 100 g க்கு {s20} g CO₂ வைத்திருக்கும், சூட்டை விட அதிகம்.",
  "t4.tea":"சர்க்கரை 0 °C ஐ விட 80 °C இல் சுமார் இரு மடங்கு கரையும்; அதனால்தான் குளிர்ந்த தேநீருக்குப் பாகு சேர்க்கிறோம்.",
  "t4.salt":"உப்பின் வளைவு கிட்டத்தட்டத் தட்டையானது: சூடான நீர் சற்றே அதிக உப்பைக் கரைக்கும். கடல் உப்பு ஆவியாக்கலால் கிடைக்கிறது, குளிர்விப்பதால் அல்ல.",
  "t4.fizzy":"சூட்டில் வாயுக்கள் குறைவாகக் கரையும். அதனால் வெப்பமான குளங்களில் மீன்களுக்குக் கரைந்த ஆக்சிஜன் குறையலாம்.",
  "t4.crystal":"ஆய்வகத்தில் சூடான தெவிட்டிய கரைசல் செய்து, நூலில் ஒரு சிறு படிகத்தைத் தொங்கவிட்டு மெதுவாகக் குளிரவிடுங்கள்: கூடுதல் திண்மம் படிகத்தை வளர்க்கும்.",
  "c.xax":"வெப்பநிலை (°C)","c.yax":"100 g நீருக்கு g","c.above":"மேலே: கூடுதல் திண்மம்","c.below":"கீழே: தெவிட்டாத","c.added":"சேர்த்தது {m} g","c.extra":"{x} g கூடுதல்",
  "q1":"பலகையில்: {T} °C இல் 100 g நீரில் {m} g {sb} சேர்க்கப்பட்டது. கரைசல் தெவிட்டியதா? எவ்வளவு மீதமிருக்கும், அல்லது இன்னும் எவ்வளவு கரையும்?",
  "s1a":"வளைவிலிருந்து {T} °C இல் S = 100 g க்கு {s} g",
  "s1u":"{m} g < {s} g: தெவிட்டாதது; {s} − {m} = {x} g இன்னும் கரையலாம்",
  "s1x":"{m} g > {s} g: தெவிட்டியது; {m} − {s} = {x} g கரையாமல் தங்கும்",
  "a1u":"தெவிட்டாதது: இன்னும் {x} g கரையும்","a1x":"தெவிட்டியது: {x} g மீதம்",
  "q2":"{T} °C இல் {w} g நீரில் எவ்வளவு காப்பர் சல்பேட் கரையும்?",
  "s2a":"{T} °C இல் S = 100 g நீருக்கு {s} g",
  "q3":"100 g நீரில் காப்பர் சல்பேட்டின் தெவிட்டிய கரைசல் {T} °C இலிருந்து {T2} °C க்குக் குளிர்விக்கப்படுகிறது. எவ்வளவு நிறை படிகங்கள் உருவாகும்?",
  "s3a":"S({T} °C) = {s} g, S({T2} °C) = {s2} g",
  "a3":"{c} g படிகங்கள்",
  "q4":"{T} °C இல் {w} g நீரில் {m} g சர்க்கரை கலக்கப்படுகிறது. முழுவதும் கரையுமா?",
  "s4a":"{w} g நீரில் {m} g = 100 g க்கு {g} g.","s4b":"{T} °C இல் S = {s} g.",
  "s4u":"{g} g ≤ {s} g, எனவே முழுவதும் கரையும்","s4x":"{g} g > {s} g, எனவே சில கரையாமல் தங்கும்",
  "a4u":"ஆம், முழுவதும் கரையும்","a4x":"இல்லை, சிறிது சர்க்கரை மீதமிருக்கும்",
  "ex.saline":"🏥 சலைன் சொட்டு: கரைசலின் செறிவு","t4.saline":"மருத்துவமனை சலைன் சொட்டில் நிறை/பருமன் அடிப்படையில் 0.9 % சோடியம் குளோரைடு உள்ளது: ஒவ்வொரு 100 mL இலும் 0.9 g உப்பு. அதிகமோ குறைவோ ஆனால் இரத்த செல்கள் பாதிக்கப்படும்; எனவே செறிவு துல்லியமாக இருக்க வேண்டும்.",
  "t6":"கரைபொருள் + கரைப்பான் = கரைசல்: கரையும் பொருள் (சர்க்கரை, உப்பு) கரைபொருள்; அது கரையும் திரவம் கரைப்பான். நீர் பல பொருள்களைக் கரைப்பதால் அது பொதுக் கரைப்பான் எனப்படுகிறது; அதனால்தான் குடிநீரில் கரைந்துள்ள உப்புகளும் மாசுகளும் சோதிக்கப்படுகின்றன.",
  "t7":"கரைசலில் எவ்வளவு கரைபொருள் உள்ளது என்பதைச் செறிவு கூறுகிறது. நிறை % = கரைபொருளின் நிறை ÷ கரைசலின் நிறை × 100: இங்கு 100 g நீரில் {m} g என்றால் {pc} %. நிறை/பருமன் % = 100 mL கரைசலில் உள்ள கரைபொருளின் கிராம்.",
  "c.sal":"சலைன்",
  "q5":"{w} g நீரில் {s} g உப்பு கரைக்கப்பட்டது. கரைசலின் நிறை சதவீதம் என்ன?","s5a":"நிறை % = கரைபொருளின் நிறை ÷ (கரைபொருள் + கரைப்பான் நிறை) × 100",
  "q6":"{s} g சோடியம் குளோரைடைக் கரைத்து {v} mL கரைசல் தயாரிக்கப்பட்டது. அதன் நிறை/பருமன் % செறிவு என்ன?","s6a":"நிறை/பருமன் % = கரைபொருளின் நிறை (g) ÷ கரைசலின் பருமன் (mL) × 100",
  "t5":"தெவிட்டிய கரைசல் ஒரு இயற்பியல் சமநிலை: திண்மம் ⇌ கரைந்தது. {T} °C இல் படிகங்கள் கரைந்துகொண்டே இருக்கின்றன, கரைந்த துகள்கள் அதே வேகத்தில் படிகமாகின்றன; எனவே கரைந்த அளவு 100 g நீருக்கு {s} g ஆகவே இருக்கிறது.",
  "t5g":"வாயு ⇌ கரைந்த வாயுவும் இயற்பியல் சமநிலையே: {T} °C இல் வாயு அதே வேகத்தில் கரைந்தும் வெளியேறியும் 100 g நீருக்கு {s} g இருக்கிறது. அழுத்தம் கூடினால் அதிகம் கரையும் (ஹென்றி விதி); பாட்டிலைத் திறந்தால் நுரைக்கும்."
 },
 kn:{
  "sw.fizzy":"{T} °C ಯ ಸೋಡಾ ಪಾನೀಯದಲ್ಲಿ ಪ್ರತಿ 100 g ನೀರಿಗೆ {m} g (ಗ್ರಾಂ) ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಅನಿಲವಿದೆ.","sw.saline":"ಆಸ್ಪತ್ರೆಯ ಸಲೈನ್ ಡ್ರಿಪ್‌ನಲ್ಲಿ {T} °C ಯಲ್ಲಿ 100 g ನೀರಿನಲ್ಲಿ {m} g (ಗ್ರಾಂ) {sb} ಇದೆ.","sw.crystal":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಹರಳುಗಳನ್ನು ಬೆಳೆಸಲು ನೀವು {m} g (ಗ್ರಾಂ) {sb} ಅನ್ನು {T} °C ಯ 100 g ನೀರಿನಲ್ಲಿ ಕಲಕುತ್ತೀರಿ.","sw.stirTea":"ನೀವು {m} g (ಗ್ರಾಂ) {sb} ಅನ್ನು {T} °C ಯ 100 g ಚಹಾದಲ್ಲಿ ಕಲಕುತ್ತೀರಿ.","sw.stirWater":"ನೀವು {m} g (ಗ್ರಾಂ) {sb} ಅನ್ನು {T} °C ಯ 100 g ನೀರಿನಲ್ಲಿ ಕಲಕುತ್ತೀರಿ.","sw.idea":"<b>ವಿಲೇಯತೆ</b> ಎಂದರೆ 100 g ನೀರಿನಲ್ಲಿ ಒಂದು ವಸ್ತು ಗರಿಷ್ಠ ಎಷ್ಟು ಕರಗಬಹುದು (ಬೆರೆತು ಮಾಯವಾಗಬಹುದು) ಎಂಬುದು. ಹೆಚ್ಚಿನ ಘನಗಳು ಬಿಸಿ ನೀರಿನಲ್ಲಿ ಹೆಚ್ಚು ಕರಗುತ್ತವೆ, ಆದರೆ ಅನಿಲಗಳು <b>ಕಡಿಮೆ</b> ಕರಗುತ್ತವೆ.","sw.max":"{T} °C ಯಲ್ಲಿ ಗರಿಷ್ಠ <b>{s} g</b> {sb} ಕರಗಬಹುದು.","sw.flat":"ಪಾನೀಯದಲ್ಲಿ {m} g ಇದೆ, ಆದ್ದರಿಂದ {ex} g ಅನಿಲ ಕರಗಿ ಉಳಿಯಲಾರದು: ಅದು ಗುಳ್ಳೆಗಳಾಗಿ ಹೊರಬರುತ್ತದೆ, ಪಾನೀಯ ಸಪ್ಪೆಯಾಗುತ್ತದೆ.","sw.over":"ನಾವು {m} g ಸೇರಿಸಿದೆವು, ಅದು ಹೆಚ್ಚು, ಆದ್ದರಿಂದ {s} g ಕರಗುತ್ತದೆ ಮತ್ತು <b>{ex} g</b> ಘನವಾಗಿ ತಳದಲ್ಲಿ ಉಳಿಯುತ್ತದೆ. ದ್ರಾವಣ ತುಂಬಿದೆ: <b>ಸಂತೃಪ್ತ</b> ದ್ರಾವಣ.","sw.sat":"ನಾವು {m} g ಸೇರಿಸಿದೆವು, ಸುಮಾರು ಹಿಡಿಯುವಷ್ಟು, ಆದ್ದರಿಂದ ದ್ರಾವಣ ತುಂಬಿದೆ: <b>ಸಂತೃಪ್ತ</b> ದ್ರಾವಣ.","sw.unsat":"ನಾವು ಕೇವಲ {m} g ಸೇರಿಸಿದೆವು, ಆದ್ದರಿಂದ ಎಲ್ಲವೂ ಕರಗುತ್ತದೆ ಮತ್ತು ಇನ್ನೂ {more} g ಹಿಡಿಸಬಹುದು: ಇದು <b>ಅಸಂತೃಪ್ತ</b> ದ್ರಾವಣ.","sw.share":"ಇಡೀ ದ್ರವದ ಪಾಲಾಗಿ: {m} ÷ (100 + {m}) × 100 = {pc}%. ಡ್ರಿಪ್ ಸರಿಯಾಗಿಯೇ ಇರಬೇಕು, ಇಲ್ಲದಿದ್ದರೆ ರಕ್ತ ಕಣಗಳಿಗೆ ಹಾನಿ.","sw.cool":"ಅದು 20 °C ಗೆ ತಣಿದರೆ ಕೇವಲ {s20} g ಮಾತ್ರ ಕರಗಿ ಉಳಿಯಬಹುದು, ಆದ್ದರಿಂದ <b>{c} g</b> ಹರಳುಗಳಾಗಿ ಹೊರಬರುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ತಾಪಮಾನವನ್ನು ಎಳೆದು ಗ್ರಾಫ್‌ನಲ್ಲಿ ಚುಕ್ಕೆ ವಕ್ರದ ಮೇಲೆ ಅಥವಾ ಕೆಳಗೆ ಸರಿಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ವಿಲೇಯತೆ ವಕ್ರಗಳು",
  "fsub":"S = ಒಂದು ತಾಪದಲ್ಲಿ 100 g ನೀರಿನಲ್ಲಿ ಕರಗುವ ಗರಿಷ್ಠ ದ್ರಾವ್ಯ; ವಕ್ರದ ಮೇಲೆ = ಸಂತೃಪ್ತ, ಕೆಳಗೆ = ಅಸಂತೃಪ್ತ",
  "idea":"ಪ್ರತಿ ವಸ್ತುವಿಗೂ ತನ್ನದೇ ವಿಲೇಯತೆ ವಕ್ರವಿದೆ. ಹೆಚ್ಚಿನ ಘನಗಳು ಬಿಸಿ ನೀರಿನಲ್ಲಿ ಹೆಚ್ಚು ಕರಗುತ್ತವೆ; ಅನಿಲಗಳು ಕಡಿಮೆ ಕರಗುತ್ತವೆ, ಆದ್ದರಿಂದ ಬಿಸಿಯಾದಾಗ ಗುಳ್ಳೆಗಳಾಗಿ ಹೊರಬರುತ್ತವೆ. ಬಿಸಿ ಸಂತೃಪ್ತ ದ್ರಾವಣವನ್ನು ತಣಿಸಿದರೆ ಹರಳುಗಳು ಉಂಟಾಗುತ್ತವೆ.",
  "p.sub":"ವಸ್ತು","p.T":"ತಾಪ T","p.m":"100 g ನೀರಿಗೆ ಸೇರಿಸಿದ ಪ್ರಮಾಣ",
  "ex.tea":"🍵 ಬಿಸಿ ಮತ್ತು ತಣ್ಣನೆಯ ಚಹಾದಲ್ಲಿ ಸಕ್ಕರೆ","ex.salt":"🧂 ನೀರಿನಲ್ಲಿ ಉಪ್ಪು","ex.fizzy":"🥤 ತಂಪು ಪಾನೀಯದ ಅನಿಲ ಹೋಗುವುದು","ex.crystal":"💎 ಹರಳು ಬೆಳೆಸುವುದು (ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ)",
  "sb.0":"ಸಕ್ಕರೆ","sb.1":"ಉಪ್ಪು","sb.2":"ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್","sb.3":"ತಾಮ್ರದ ಸಲ್ಫೇಟ್",
  "v.sub":"ವಸ್ತು","v.S":"{T} °C ನಲ್ಲಿ ವಿಲೇಯತೆ","v.add":"ಸೇರಿಸಿದ್ದು","v.state":"ದ್ರಾವಣ","v.dis":"ಕರಗಿದ್ದು (ರಾಶಿ %)","v.cool":"20 °C ಗೆ ತಣಿಸಿದರೆ ಹರಳುಗಳು",
  "st.un":"ಅಸಂತೃಪ್ತ","st.sat":"ಸಂತೃಪ್ತ","st.ex":"ಸಂತೃಪ್ತ + ಉಳಿದ ಘನ","st.gas":"ಸಂತೃಪ್ತ: ಹೆಚ್ಚುವರಿ ಅನಿಲ ಗುಳ್ಳೆಗಳಾಗಿ ಹೊರಗೆ",
  "und.m":"{w} g ನೀರಿನಲ್ಲಿ {g} g = 100 g ಗೆ {v} g",
  "t1":"{T} °C ನಲ್ಲಿ 100 g ನೀರಿನಲ್ಲಿ ಗರಿಷ್ಠ {s} g {sb} ಕರಗುತ್ತದೆ.",
  "t2u":"ನಾವು {m} g ಸೇರಿಸಿದೆವು, ಆದ್ದರಿಂದ ದ್ರಾವಣ ಅಸಂತೃಪ್ತ: ಇನ್ನೂ {x} g ಕರಗಬಹುದು.",
  "t2x":"ನಾವು {m} g ಸೇರಿಸಿದೆವು, ಆದ್ದರಿಂದ {x} g ಕರಗದೆ ತಳದಲ್ಲಿ ಘನವಾಗಿ ಉಳಿಯುತ್ತದೆ.",
  "t2g":"ಪಾನೀಯದಲ್ಲಿ {m} g ಇದೆ, ಆದ್ದರಿಂದ {x} g ಅನಿಲ ಗುಳ್ಳೆಗಳಾಗಿ ಹೋಗುತ್ತದೆ: ಪಾನೀಯ ಸಪ್ಪೆಯಾಗುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಈ ದ್ರಾವಣ 20 °C ಗೆ ತಣಿದರೆ (S = {s20} g) ಎಷ್ಟು ಘನ ಹೊರಬರುತ್ತದೆ? ({c} g)",
  "t3g":"ಕೇಳಿ: ತಣ್ಣನೆಯ ಪಾನೀಯ ಏಕೆ ಹೆಚ್ಚು ಹೊತ್ತು ಅನಿಲದೊಂದಿಗೆ ಇರುತ್ತದೆ? 20 °C ನಲ್ಲಿ ನೀರು 100 g ಗೆ {s20} g CO₂ ಹಿಡಿದಿಡುತ್ತದೆ, ಬಿಸಿಗಿಂತ ಹೆಚ್ಚು.",
  "t4.tea":"ಸಕ್ಕರೆ 0 °C ಗಿಂತ 80 °C ನಲ್ಲಿ ಸುಮಾರು ಎರಡರಷ್ಟು ಕರಗುತ್ತದೆ; ಆದ್ದರಿಂದ ತಣ್ಣನೆಯ ಚಹಾಕ್ಕೆ ಪಾಕ ಹಾಕುತ್ತಾರೆ.",
  "t4.salt":"ಉಪ್ಪಿನ ವಕ್ರ ಬಹುತೇಕ ಸಮತಟ್ಟು: ಬಿಸಿ ನೀರು ಸ್ವಲ್ಪವೇ ಹೆಚ್ಚು ಉಪ್ಪು ಕರಗಿಸುತ್ತದೆ. ಸಮುದ್ರದ ಉಪ್ಪು ಆವಿಯಾಗಿಸುವುದರಿಂದ ಸಿಗುತ್ತದೆ, ತಣಿಸುವುದರಿಂದ ಅಲ್ಲ.",
  "t4.fizzy":"ಬಿಸಿಯಲ್ಲಿ ಅನಿಲಗಳು ಕಡಿಮೆ ಕರಗುತ್ತವೆ. ಆದ್ದರಿಂದ ಬೆಚ್ಚಗಿನ ಕೊಳಗಳಲ್ಲಿ ಮೀನುಗಳಿಗೆ ಕರಗಿದ ಆಮ್ಲಜನಕ ಕಡಿಮೆಯಾಗಬಹುದು.",
  "t4.crystal":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಬಿಸಿ ಸಂತೃಪ್ತ ದ್ರಾವಣ ಮಾಡಿ, ದಾರಕ್ಕೆ ಒಂದು ಸಣ್ಣ ಹರಳು ತೂಗುಹಾಕಿ ನಿಧಾನವಾಗಿ ತಣಿಯಲು ಬಿಡಿ: ಹೆಚ್ಚುವರಿ ಘನ ಹರಳನ್ನು ಬೆಳೆಸುತ್ತದೆ.",
  "c.xax":"ತಾಪ (°C)","c.yax":"100 g ನೀರಿಗೆ g","c.above":"ಮೇಲೆ: ಹೆಚ್ಚುವರಿ ಘನ","c.below":"ಕೆಳಗೆ: ಅಸಂತೃಪ್ತ","c.added":"ಸೇರಿಸಿದ್ದು {m} g","c.extra":"{x} g ಹೆಚ್ಚು",
  "q1":"ಫಲಕದಲ್ಲಿ: {T} °C ನಲ್ಲಿ 100 g ನೀರಿಗೆ {m} g {sb} ಸೇರಿಸಲಾಗಿದೆ. ದ್ರಾವಣ ಸಂತೃಪ್ತವೇ? ಎಷ್ಟು ಉಳಿಯುತ್ತದೆ, ಅಥವಾ ಇನ್ನೆಷ್ಟು ಕರಗಬಹುದು?",
  "s1a":"ವಕ್ರದಿಂದ {T} °C ನಲ್ಲಿ S = 100 g ಗೆ {s} g",
  "s1u":"{m} g < {s} g: ಅಸಂತೃಪ್ತ; {s} − {m} = {x} g ಇನ್ನೂ ಕರಗಬಹುದು",
  "s1x":"{m} g > {s} g: ಸಂತೃಪ್ತ; {m} − {s} = {x} g ಕರಗದೆ ಉಳಿಯುತ್ತದೆ",
  "a1u":"ಅಸಂತೃಪ್ತ: ಇನ್ನೂ {x} g ಕರಗಬಹುದು","a1x":"ಸಂತೃಪ್ತ: {x} g ಉಳಿದಿದೆ",
  "q2":"{T} °C ನಲ್ಲಿ {w} g ನೀರಿನಲ್ಲಿ ಎಷ್ಟು ತಾಮ್ರದ ಸಲ್ಫೇಟ್ ಕರಗುತ್ತದೆ?",
  "s2a":"{T} °C ನಲ್ಲಿ S = 100 g ನೀರಿಗೆ {s} g",
  "q3":"100 g ನೀರಿನಲ್ಲಿ ತಾಮ್ರದ ಸಲ್ಫೇಟ್‌ನ ಸಂತೃಪ್ತ ದ್ರಾವಣವನ್ನು {T} °C ನಿಂದ {T2} °C ಗೆ ತಣಿಸಲಾಗಿದೆ. ಎಷ್ಟು ರಾಶಿಯ ಹರಳುಗಳು ಉಂಟಾಗುತ್ತವೆ?",
  "s3a":"S({T} °C) = {s} g, S({T2} °C) = {s2} g",
  "a3":"{c} g ಹರಳುಗಳು",
  "q4":"{T} °C ನಲ್ಲಿ {w} g ನೀರಿಗೆ {m} g ಸಕ್ಕರೆ ಕಲಕಲಾಗಿದೆ. ಎಲ್ಲವೂ ಕರಗುತ್ತದೆಯೇ?",
  "s4a":"{w} g ನೀರಿನಲ್ಲಿ {m} g = 100 g ಗೆ {g} g.","s4b":"{T} °C ನಲ್ಲಿ S = {s} g.",
  "s4u":"{g} g ≤ {s} g, ಆದ್ದರಿಂದ ಎಲ್ಲವೂ ಕರಗುತ್ತದೆ","s4x":"{g} g > {s} g, ಆದ್ದರಿಂದ ಸ್ವಲ್ಪ ಕರಗದೆ ಉಳಿಯುತ್ತದೆ",
  "a4u":"ಹೌದು, ಎಲ್ಲವೂ ಕರಗುತ್ತದೆ","a4x":"ಇಲ್ಲ, ಸ್ವಲ್ಪ ಸಕ್ಕರೆ ಉಳಿಯುತ್ತದೆ",
  "ex.saline":"🏥 ಸಲೈನ್ ಡ್ರಿಪ್: ದ್ರಾವಣದ ಸಾರತೆ","t4.saline":"ಆಸ್ಪತ್ರೆಯ ಸಲೈನ್ ಡ್ರಿಪ್‌ನಲ್ಲಿ ರಾಶಿ/ಗಾತ್ರದ ಪ್ರಕಾರ 0.9 % ಸೋಡಿಯಂ ಕ್ಲೋರೈಡ್ ಇರುತ್ತದೆ: ಪ್ರತಿ 100 mL ನಲ್ಲಿ 0.9 g ಉಪ್ಪು. ಹೆಚ್ಚು ಅಥವಾ ಕಡಿಮೆ ಸಾರತೆ ರಕ್ತಕಣಗಳಿಗೆ ಹಾನಿ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಸಾರತೆ ನಿಖರವಾಗಿರಬೇಕು.",
  "t6":"ದ್ರಾವ್ಯ + ದ್ರಾವಕ = ದ್ರಾವಣ: ಕರಗುವ ವಸ್ತು (ಸಕ್ಕರೆ, ಉಪ್ಪು) ದ್ರಾವ್ಯ; ಅದು ಕರಗುವ ದ್ರವ ದ್ರಾವಕ. ನೀರು ಅನೇಕ ವಸ್ತುಗಳನ್ನು ಕರಗಿಸುವುದರಿಂದ ಅದನ್ನು ಸಾರ್ವತ್ರಿಕ ದ್ರಾವಕ ಎನ್ನುತ್ತಾರೆ; ಆದ್ದರಿಂದಲೇ ಕುಡಿಯುವ ನೀರಿನಲ್ಲಿ ಕರಗಿದ ಲವಣಗಳು ಮತ್ತು ಕಲ್ಮಶಗಳನ್ನು ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.",
  "t7":"ದ್ರಾವಣದಲ್ಲಿ ಎಷ್ಟು ದ್ರಾವ್ಯವಿದೆ ಎಂಬುದನ್ನು ಸಾರತೆ ಹೇಳುತ್ತದೆ. ರಾಶಿ % = ದ್ರಾವ್ಯದ ರಾಶಿ ÷ ದ್ರಾವಣದ ರಾಶಿ × 100: ಇಲ್ಲಿ 100 g ನೀರಿನಲ್ಲಿ {m} g ಎಂದರೆ {pc} %. ರಾಶಿ/ಗಾತ್ರ % = 100 mL ದ್ರಾವಣದಲ್ಲಿರುವ ದ್ರಾವ್ಯದ ಗ್ರಾಂ.",
  "c.sal":"ಸಲೈನ್",
  "q5":"{w} g ನೀರಿನಲ್ಲಿ {s} g ಉಪ್ಪು ಕರಗಿಸಲಾಗಿದೆ. ದ್ರಾವಣದ ರಾಶಿ ಶೇಕಡಾ ಎಷ್ಟು?","s5a":"ರಾಶಿ % = ದ್ರಾವ್ಯದ ರಾಶಿ ÷ (ದ್ರಾವ್ಯ + ದ್ರಾವಕದ ರಾಶಿ) × 100",
  "q6":"{s} g ಸೋಡಿಯಂ ಕ್ಲೋರೈಡ್ ಕರಗಿಸಿ {v} mL ದ್ರಾವಣ ಮಾಡಲಾಗಿದೆ. ಅದರ ರಾಶಿ/ಗಾತ್ರ % ಸಾರತೆ ಎಷ್ಟು?","s6a":"ರಾಶಿ/ಗಾತ್ರ % = ದ್ರಾವ್ಯದ ರಾಶಿ (g) ÷ ದ್ರಾವಣದ ಗಾತ್ರ (mL) × 100",
  "t5":"ಸಂತೃಪ್ತ ದ್ರಾವಣ ಒಂದು ಭೌತಿಕ ಸಮತೋಲನ: ಘನ ⇌ ಕರಗಿದ್ದು. {T} °C ನಲ್ಲಿ ಹರಳುಗಳು ಕರಗುತ್ತಲೇ ಇರುತ್ತವೆ, ಕರಗಿದ ಕಣಗಳು ಅದೇ ದರದಲ್ಲಿ ಹರಳಾಗುತ್ತವೆ; ಆದ್ದರಿಂದ ಕರಗಿದ ಪ್ರಮಾಣ 100 g ನೀರಿಗೆ {s} g ನಲ್ಲೇ ಇರುತ್ತದೆ.",
  "t5g":"ಅನಿಲ ⇌ ಕರಗಿದ ಅನಿಲ ಕೂಡ ಭೌತಿಕ ಸಮತೋಲನ: {T} °C ನಲ್ಲಿ ಅನಿಲ ಅದೇ ದರದಲ್ಲಿ ಕರಗುತ್ತ ಹೊರಬರುತ್ತ 100 g ನೀರಿಗೆ {s} g ಇರುತ್ತದೆ. ಒತ್ತಡ ಹೆಚ್ಚಿಸಿದರೆ ಹೆಚ್ಚು ಕರಗುತ್ತದೆ (ಹೆನ್ರಿ ನಿಯಮ); ಬಾಟಲಿ ತೆರೆದರೆ ನೊರೆ ಬರುತ್ತದೆ."
 }
},
kw:{
  en:{law:["solubility","soluble","saturated","unsaturated","solubility curve","dissolve","crystallisation","crystallization"],
    ex:{tea:["hot tea","iced tea","sugar in tea","tea"],salt:["salt in water","salt solubility","salt"],fizzy:["fizzy","going flat","goes flat","cola","carbonated"],crystal:["crystal","copper sulphate","copper sulfate"],saline:["normal saline","saline drip","mass by volume","mass percentage"]},
    param:{T:["temperature"]},
    co2:["co2","co₂","carbon dioxide","fizzy","cola"],copper:["copper sulphate","copper sulfate","crystal"],sugar:["sugar","sucrose"],salt:["salt"],deg:["degree"],water:["water","of water"],rb:["normal saline"]},
  es:{law:["solubilidad","soluble","saturada","no saturada","curva de solubilidad","disolver","cristalización"],
    ex:{tea:["té caliente","té helado","azúcar en el té"],salt:["sal en agua","solubilidad de la sal"],fizzy:["refresco","pierde el gas","bebida gaseosa"],crystal:["cristal","sulfato de cobre"],saline:["suero fisiológico","porcentaje en masa","masa por volumen"]},
    param:{T:["temperatura"]},
    co2:["dióxido de carbono","refresco"],copper:["sulfato de cobre","cristal"],sugar:["azúcar"],salt:["sal "],deg:["grados"],water:["agua","de agua"],rb:["suero fisiológico","porcentaje en masa","solubilidad","saturada"]},
  hi:{law:["घुलनशीलता","विलेयता","संतृप्त","असंतृप्त","क्रिस्टलीकरण"],
    ex:{tea:["घुलनशीलता","गरम चाय","ठंडी चाय","चाय में चीनी","चाय"],salt:["घुलनशीलता","पानी में नमक","नमक की घुलनशीलता","नमक"],fizzy:["कोल्ड ड्रिंक","झागदार","सोडा पानी"],crystal:["क्रिस्टल","कॉपर सल्फेट","नीला थोथा"],saline:["सलाइन","द्रव्यमान प्रतिशत"]},
    param:{T:["ताप"]},
    co2:["कार्बन डाइऑक्साइड","कोल्ड ड्रिंक"],copper:["कॉपर सल्फेट","नीला थोथा","क्रिस्टल"],sugar:["चीनी","शक्कर"],salt:["नमक"],deg:["डिग्री"],water:["पानी","जल"],rb:["द्रव्यमान प्रतिशत","घुलनशीलता","विलेयता","संतृप्त"]},
  te:{law:["ద్రావణీయత","సంతృప్త","అసంతృప్త","స్ఫటికీకరణ"],
    ex:{tea:["వేడి టీ","చల్లని టీ","టీలో చక్కెర"],salt:["నీటిలో ఉప్పు","ఉప్పు ద్రావణీయత","ఉప్పు"],fizzy:["కూల్ డ్రింక్","శీతల పానీయ","గ్యాస్ పోవ"],crystal:["స్ఫటిక","కాపర్ సల్ఫేట్","మైలుతుత్తం"],saline:["సెలైన్","ద్రవ్యరాశి శాతం"]},
    param:{T:["ఉష్ణోగ్రత"]},
    co2:["కార్బన్ డయాక్సైడ్","కూల్ డ్రింక్"],copper:["కాపర్ సల్ఫేట్","మైలుతుత్తం","స్ఫటిక"],sugar:["చక్కెర","పంచదార"],salt:["ఉప్పు"],deg:["డిగ్రీ"],water:["నీటి","నీరు","నీళ్ళ"],rb:["ద్రవ్యరాశి శాతం","ద్రావణీయత","సంతృప్త"]},
  ta:{law:["கரைதிறன்","தெவிட்டிய","தெவிட்டாத","படிகமாக்கல்"],
    ex:{tea:["சூடான தேநீர்","குளிர்ந்த தேநீர்","தேநீரில் சர்க்கரை"],salt:["நீரில் உப்பு","உப்பின் கரைதிறன்","உப்பு"],fizzy:["குளிர்பான","வாயு இழ"],crystal:["படிக","காப்பர் சல்பேட்","மயில் துத்தம்"],saline:["சலைன்","நிறை சதவீதம்"]},
    param:{T:["வெப்பநிலை"]},
    co2:["கார்பன் டை ஆக்சைடு","குளிர்பான"],copper:["காப்பர் சல்பேட்","மயில் துத்தம்","படிக"],sugar:["சர்க்கரை","சீனி"],salt:["உப்பு"],deg:["டிகிரி"],water:["நீரில்","நீர்","தண்ணீர"],rb:["நிறை சதவீதம்","கரைதிறன்","தெவிட்டிய"]},
  kn:{law:["ವಿಲೇಯತೆ","ಸಂತೃಪ್ತ","ಅಸಂತೃಪ್ತ","ಸ್ಫಟಿಕೀಕರಣ"],
    ex:{tea:["ಬಿಸಿ ಚಹಾ","ತಣ್ಣನೆಯ ಚಹಾ","ಚಹಾದಲ್ಲಿ ಸಕ್ಕರೆ"],salt:["ನೀರಿನಲ್ಲಿ ಉಪ್ಪು","ಉಪ್ಪಿನ ವಿಲೇಯತೆ","ಉಪ್ಪು"],fizzy:["ತಂಪು ಪಾನೀಯ","ಅನಿಲ ಹೋಗ"],crystal:["ಹರಳು","ತಾಮ್ರದ ಸಲ್ಫೇಟ್","ಮೈಲುತುತ್ತ"],saline:["ಸಲೈನ್","ರಾಶಿ ಶೇಕಡಾ"]},
    param:{T:["ತಾಪ"]},
    co2:["ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್","ತಂಪು ಪಾನೀಯ"],copper:["ತಾಮ್ರದ ಸಲ್ಫೇಟ್","ಮೈಲುತುತ್ತ","ಹರಳು"],sugar:["ಸಕ್ಕರೆ"],salt:["ಉಪ್ಪು"],deg:["ಡಿಗ್ರಿ"],water:["ನೀರಿನ","ನೀರು","ನೀರಿಗೆ"],rb:["ರಾಶಿ ಶೇಕಡಾ","ವಿಲೇಯತೆ","ಸಂತೃಪ್ತ"]}
}
});
})(window.TB);
