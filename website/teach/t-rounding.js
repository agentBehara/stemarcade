// Rounding & Estimation — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='rounding', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const PL=['1000','100','10','1','0.1','0.01'];
const step=v=>{ const s=parseFloat(v); return [1000,100,10,1,0.1,0.01].includes(s)?s:10; };   // any unknown choice → nearest 10
const F=v=>fmt(v,2), FM=v=>fmt(v,3), U=s=>s?' '+s:'';
const fix=(v,d)=>+(+v).toFixed(d);
const rnd=(x,s)=>{ const d=s<1?(s<0.1?2:1):0, L=fix(Math.floor(x/s+1e-9)*s,d), Up=fix(L+s,d), M=fix(L+s/2,d+1), up=x>=M-1e-9; return {s,d,L,U:Up,M,up,R:up?Up:L}; };
TB.topic({
id:ID, subj:'math', ord:52, short:"487.65 ≈ 490",
hint:[],
// "round to / rounded / to the nearest / estimate the bill" (any language) points here; plain "round" (round peas, round trip) does not
route:[{re:'\\bround(ed|ing)?\\s+(off|up|down|it|this|each|to\\b|[\\d.,]+)|rounding|to the nearest|nearest (whole|ten|hundred|thousand|tenth|hundredth|\\d)|redonde|estimate the (bill|total|sum|product|crowd)', kw:'rw', s:16}],
formula:'x ≈ R :  R = L or L + s,  halfway M = L + s ÷ 2',
params:{ x:{l:'p.x',u:'',min:0,max:100000,step:0.01}, pl:{l:'p.pl',choice:PL} },
examples:[
  {id:'shop',set:{x:487.65,pl:'10'},ic:'🛒',col:'#43a047'},
  {id:'crowd',set:{x:23786,pl:'1000'},ic:'🏟️',col:'#8e24aa'},
  {id:'map',set:{x:347.6,pl:'10'},ic:'🗺️',col:'#1e88e5'},
  {id:'marks',set:{x:67.5,pl:'1'},ic:'📝',col:'#ef6c00'}
],
calc(p){ const x=clamp(+p.x||0,0,100000), r=rnd(x,step(p.pl)); r.x=x; r.e=Math.abs(r.R-x); r.lo=r.M; r.R2=rnd(x,r.s*10).R; return r; },
vals(p,r,ex){ const u=exT(this,ex,'u');
  return [[tx('v.x'),F(r.x)+U(u)],[tx('v.pl'),F(r.s)],[tx('v.nb'),F(r.L)+' · '+F(r.U)],[tx('v.M'),FM(r.M)],[tx('v.R'),F(r.R)+U(u)],[tx('v.e'),FM(r.e)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], u=U(exT(this,ex,'u')), S=(k,v)=>tx('sw.'+k,v), nk={1000:'n1000',100:'n100',10:'n10',1:'n1',0.1:'n01',0.01:'n001'}[r.s], nm=nk?S(nk):F(r.s);
  const v={x:F(r.x),nm,R:F(r.R),u,L:F(r.L),U:F(r.U),M:FM(r.M),e:FM(r.e)};
  out.push(S(['shop','crowd','map','marks'].includes(ex.id)?ex.id:'marks',v));
  out.push(S('idea'));
  out.push(Math.abs(r.x-r.L)<1e-9?S('onStep',v):S('between',v));
  if(Math.abs(r.x-r.L)>=1e-9) out.push(Math.abs(r.x-r.M)<1e-9?S('half',v):r.up?S('up',v):S('down',v));
  out.push(S(ex.id==='shop'?'errShop':'errGen',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const o={x:F(r.x),L:F(r.L),U:F(r.U),M:FM(r.M),R:F(r.R),e:FM(r.e),lo:FM(r.lo),s:F(r.s),R2:F(r.R2),s2:F(r.s*10)};
  return [tx('t1',o),tx(r.up?'t2.up':'t2.dn',o),tx('t3',o),tx('t4.'+ex.id,o),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky);
  const u=exT(this,ex,'u'), fin=t>=999, ph=fin?1:(t%7)/7, slide=fin?1:clamp(ph/0.35,0,1), jump=fin?1:clamp((ph-0.45)/0.3,0,1);
  readout(c,[exName(this,ex),tx('c.near',{s:F(r.s)})+':  '+F(r.x)+' ≈ '+F(r.R)+U(u)],20,12);
  // number line from L to U with tenths of the step
  const X0=110, X1=850, Y=250, px=v=>X0+(X1-X0)*clamp((v-r.L)/r.s,0,1);
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(X0-30,Y); c.lineTo(X1+30,Y); c.stroke();
  for(let i=0;i<=10;i++){ const x=X0+(X1-X0)*i/10, big=i===0||i===10, half=i===5; c.lineWidth=big?4:half?3:1.5; c.strokeStyle=half?THEME.gold:THEME.ink; c.beginPath(); c.moveTo(x,Y-(big?22:half?18:10)); c.lineTo(x,Y+(big?22:half?18:10)); c.stroke(); }
  // the two halves: which side goes where
  c.globalAlpha=0.16; c.fillStyle=THEME.vel; c.fillRect(X0,Y-40,(X1-X0)/2,80); c.fillStyle=THEME.force; c.fillRect((X0+X1)/2,Y-40,(X1-X0)/2,80); c.globalAlpha=1;
  label(c,F(r.L),X0,Y+48,THEME.ink,18); label(c,F(r.U),X1,Y+48,THEME.ink,18);
  label(c,tx('c.half')+' '+FM(r.M),(X0+X1)/2,Y+84,THEME.gold,16);
  label(c,'← '+tx('c.dn'),X0+(X1-X0)/4,Y-62,THEME.vel,15); label(c,tx('c.up')+' →',X0+(X1-X0)*3/4,Y-62,THEME.force,15);
  // the number slides in, then jumps to the nearest end
  const xv=px(r.x), xs=X0+(xv-X0)*slide; c.fillStyle=ex.col; c.beginPath(); c.arc(xs,Y,12,0,7); c.fill();
  label(c,'x = '+F(r.x),clamp(xv,X0+40,X1-40),Y-112,ex.col,18);
  const xr=r.up?X1:X0; if(jump>0){ c.save(); c.globalAlpha=0.4+0.6*jump; c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); const mxp=xv+(xr-xv)*jump; c.moveTo(xv,Y-16); c.quadraticCurveTo((xv+mxp)/2,Y-70,mxp,Y-16); c.stroke(); c.restore(); }
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(xr,Y,8+5*jump,0,7); c.fill();
  label(c,'≈ '+F(r.R)+U(u),clamp(xr,X0+60,X1-60),Y+124,THEME.gold,19);
  // the example picture (bottom)
  const yb=420, mv=fin?0:t;
  c.save();
  if(ex.id==='shop'){ c.fillStyle='#fafafa'; rr(c,40,yb-10,230,110,8); c.fill(); c.fillStyle='#9e9e9e'; for(let i=0;i<4;i++) c.fillRect(56,yb+6+i*18,120+((i*37)%50),5);
    c.fillStyle='#43a047'; c.fillRect(56,yb+82,190,3); label(c,'🛒 '+F(r.x),520,yb+30,THEME.ink,18); label(c,'≈ '+F(r.R),760,yb+30,THEME.gold,18);
    c.font='26px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText('🪙',300+30*Math.sin(mv*2),yb+80); }
  else if(ex.id==='crowd'){ for(let j=0;j<4;j++) for(let i=0;i<26;i++){ const hop=fin?0:Math.max(0,Math.sin(mv*4-i*0.5))*6; c.fillStyle=['#8e24aa','#ab47bc','#ce93d8','#7b1fa2'][(i+j)%4]; c.beginPath(); c.arc(40+i*22,yb+14+j*24-hop,7,0,7); c.fill(); }
    label(c,'≈ '+F(r.R)+U(u),780,yb+40,THEME.gold,19); }
  else if(ex.id==='map'){ c.fillStyle='#c8e6c9'; rr(c,40,yb-14,560,116,10); c.fill(); c.strokeStyle='#1e88e5'; c.lineWidth=4; c.setLineDash([12,8]); c.beginPath(); c.moveTo(70,yb+70); c.bezierCurveTo(200,yb-40,380,yb+140,570,yb+10); c.stroke(); c.setLineDash([]);
    c.font='24px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('📍',70,yb+56); c.fillText('📍',570,yb-4);
    const k=fin?1:(mv*0.15)%1, bx=(1-k)**3*70+3*(1-k)**2*k*200+3*(1-k)*k*k*380+k**3*570, by=(1-k)**3*(yb+70)+3*(1-k)**2*k*(yb-40)+3*(1-k)*k*k*(yb+140)+k**3*(yb+10); c.fillText('🚗',bx,by);
    label(c,'≈ '+F(r.R)+U(u),790,yb+40,THEME.gold,19); }
  else { c.fillStyle='#fff8e1'; rr(c,40,yb-14,330,116,8); c.fill(); const fr=clamp(r.x/100,0,1), g=fin?1:clamp(ph*2,0,1);
    c.fillStyle='#e0e0e0'; c.fillRect(60,yb+30,290,22); c.fillStyle='#ef6c00'; c.fillRect(60,yb+30,290*fr*g,22); c.fillStyle='#455a64'; c.fillRect(60,yb+6,140,6); c.fillRect(60,yb+70,200,6);
    label(c,'📝 '+F(r.x)+' → '+F(r.R)+U(u),640,yb+40,THEME.gold,19); }
  c.restore();
},
problems(p,r,ex){
  const o={x:F(r.x),L:F(r.L),U:F(r.U),M:FM(r.M),R:F(r.R),s:F(r.s)};
  const cur={from:true,q:tx('q1',o),steps:[tx('s1a',o),tx(r.up?'s1u':'s1d',o)],ans:F(r.x)+' ≈ '+F(r.R)};
  const P=[pick([48.75,23.4,31.25,19.95,44.5]),pick([67.9,52.6,74.3,86.45,58.2]),pick([12.8,36.15,91.7,27.35,63.6])], RP=P.map(v=>rnd(v,10).R), es=RP.reduce((a,b)=>a+b,0), ex2=fix(P[0]+P[1]+P[2],2);
  const q2={q:tx('q2',{a:F(P[0]),b:F(P[1]),c:F(P[2])}),steps:[RP.map((v,i)=>F(P[i])+' ≈ '+v).join(',  '),`${RP.join(' + ')} = ${es}`,tx('s2c',{x:F(ex2)})],ans:tx('a2',{e:es,x:F(ex2)})};
  const n3=rint(12,98)*1000+rint(1,9)*100+pick([13,27,46,58,71,89]);
  const q3={q:tx('q3',{n:F(n3)}),steps:[tx('s3a',{n:F(n3),r:F(rnd(n3,1000).R)}),tx('s3b',{n:F(n3),r:F(rnd(n3,100).R)})],ans:F(rnd(n3,1000).R)+' ; '+F(rnd(n3,100).R)};
  const a4=pick([23,38,47,52,61,69,74,86,91]), b4=pick([18,29,33,42,57,64,78]), ra=rnd(a4,10).R, rb=rnd(b4,10).R;
  const q4={q:tx('q4',{a:a4,b:b4}),steps:[`${a4} ≈ ${ra},  ${b4} ≈ ${rb}`,`${ra} × ${rb} = ${ra*rb}`,tx('s2c',{x:F(a4*b4)})],ans:tx('a2',{e:F(ra*rb),x:F(a4*b4)})};
  // multistep problems with rational numbers: estimate first, then compute and check that the answer is reasonable
  const w5=pick([25,30,40,45]), h5=pick([6.5,7.25,7.5,8.25]), f5=pick([[1,4],[1,5],[1,10]]);
  const pay5=w5*h5, tax5=pay5*f5[0]/f5[1], net5=pay5-tax5;
  const q5={q:tx('q5',{w:w5,h:h5,f:f5[0]+'/'+f5[1]}),steps:[tx('s5e',{e:`${w5} × ${Math.round(h5)} = ${w5*Math.round(h5)}`}),`${w5} × ${fmt(h5)} = ${fmt(pay5)}`,`${fmt(pay5)} × ${f5[0]}/${f5[1]} = ${fmt(tax5)}`,`${fmt(pay5)} − ${fmt(tax5)} = ${fmt(net5)}`,tx('s5c',{e:w5*Math.round(h5),a:fmt(net5)})],ans:fmt(net5)};
  const t6=pick([-4.5,-3.5,-6.25,-2.75]), d6=pick([1.5,2.25,2.5,3.25]), n6=pick([3,4,6]), e6=t6+d6*n6;
  const q6={q:tx('q6',{t:fmt(t6),d:fmt(d6),n:n6}),steps:[tx('s5e',{e:`${Math.round(t6)} + ${Math.round(d6)} × ${n6} = ${Math.round(t6)+Math.round(d6)*n6}`}),`${fmt(d6)} × ${n6} = ${fmt(d6*n6)}`,`${fmt(t6)} + ${fmt(d6*n6)} = ${fmt(e6)}`],ans:fmt(e6)+' °C'};
  return [cur,q2,q3,q4,q5,q6]; },
// the number to round (a grouped number like 23,786 or 1,23,456 is read whole), then the place: a word ("nearest thousand") or a number (… nearest 100)
parse(q,nums,setP,x){ let X=null; const m=x.raw.match(/\d{1,3}(?:,\d{2,3})+(?:\.\d+)?/);
  if(m){ X=+m[0].replace(/,/g,''); nums.forEach(n=>{ if(n.at>=m.index&&n.at<m.index+m[0].length) n.kind='used'; }); }
  const ns=nums.filter(n=>n.kind!=='used'), K=x.KW, words=[['pd2','0.01'],['pd1','0.1'],['pth','1000'],['phu','100'],['pte','10'],['pwh','1']];
  let pl=null; for(const [k,v] of words) if(x.has(q,K[k]||[])){ pl=v; break; }
  if(X==null&&ns.length){ X=ns[0].v; ns[0].kind='used'; }
  ns.forEach(n=>{ if(n.kind==='used') return; if(!pl&&PL.includes(String(n.v))){ pl=String(n.v); n.kind='used'; } else if(n.v===1||n.v===2) n.kind='used'; });
  if(X!=null) setP('x',X,tx('v.x')+' = '+F(X)); if(pl) setP('pl',pl,tx('c.near',{s:pl})); },
tests:[
  ["en","estimate the bill: shopping total 487.65, round to the nearest 10","shop",{"x":487.65,"pl":"10"}],
  ["en","a stadium crowd of 23,786 people: round to the nearest thousand","crowd",{"x":23786,"pl":"1000"}],
  ["en","map distance 347.6 km between two cities, rounded to the nearest 10 km","map",{"x":347.6,"pl":"10"}],
  ["en","round 67.5 marks to the nearest whole number on the report card","marks",{"x":67.5,"pl":"1"}],
  ["en","round 2.718 to 2 decimal places","marks",{"x":2.718,"pl":"0.01"}],
  ["es","redondea la multitud de 23786 personas en el estadio al millar más cercano","crowd",{"x":23786,"pl":"1000"}],
  ["es","redondea la nota de 67.5 al entero más cercano","marks",{"x":67.5,"pl":"1"}],
  ["hi","खरीदारी का कुल 487.65, निकटतम 10 तक पूर्णांकन कीजिए","shop",{"x":487.65,"pl":"10"}],
  ["hi","नक्शे पर दूरी 347.6 km, निकटतम दहाई तक","map",{"x":347.6,"pl":"10"}],
  ["te","స్టేడియంలో 23786 మంది ప్రేక్షకులు, సమీప వెయ్యికి సవరించండి","crowd",{"x":23786,"pl":"1000"}],
  ["ta","மதிப்பெண் 67.5 ஐ அருகிலுள்ள முழு எண்ணாக முழுமையாக்குக","marks",{"x":67.5,"pl":"1"}],
  ["kn","ನಕ್ಷೆಯಲ್ಲಿ ದೂರ 347.6 km, ಸಮೀಪದ 10 ಕ್ಕೆ ಪೂರ್ಣಾಂಕಗೊಳಿಸಿ","map",{"x":347.6,"pl":"10"}]
],
i18n:{
 en:{
  "sw.n1000":"thousand","sw.n100":"hundred","sw.n10":"ten","sw.n1":"whole number","sw.n01":"tenth (1 decimal place)","sw.n001":"hundredth (2 decimal places)","sw.shop":"Your shopping comes to {x}. To check the bill fast, round it to the nearest {nm}.","sw.crowd":"About {x} people came to the match. News reports round it to the nearest {nm}.","sw.map":"A map says the trip is {x} km. Round it to the nearest {nm} to plan.","sw.marks":"A student scored {x} marks. Round it to the nearest {nm}.","sw.idea":"<b>Rounding</b> swaps a number for the nearest \"easy\" one. Find the two easy numbers on each side, then see which one it is <b>closer</b> to.","sw.onStep":"{x} is already exactly on a step, so it stays <b>{R}{u}</b>.","sw.between":"{x} sits between {L} and {U}. Halfway is {M}.","sw.half":"It is <b>exactly halfway</b>; the rule is to round <b>up</b>: <b>{R}{u}</b>.","sw.up":"It is past halfway, so round <b>up</b>: <b>{R}{u}</b>.","sw.down":"It is below halfway, so round <b>down</b>: <b>{R}{u}</b>.","sw.errShop":"The rounding error (how far we moved) is {e}{u}. Small enough for a quick check.","sw.errGen":"The rounding error (how far we moved) is {e}{u}. That is the price of making the number easier.","sw.try":"Try it: change \"round to the nearest\" to a bigger place. The answer gets simpler, but the error can grow.",
  "t5":"Multistep problems with fractions, decimals and negatives: estimate first with rounded numbers (7.25 h ≈ 7 h, −4.5 ≈ −5), then calculate exactly and check that the answer is close to the estimate.",
  "q5":"A student earns {w} per hour and works {h} hours. She saves {f} of her pay and spends the rest. Estimate first, then find how much she spends.",
  "s5e":"Estimate with rounded numbers: {e}",
  "s5c":"Check: {a} is less than the full-pay estimate {e} but not far from it, so it is reasonable.",
  "q6":"At 6 a.m. the temperature is {t} °C. It rises {d} °C every hour for {n} hours. Estimate, then find the temperature.",
  "name":"Rounding & Estimation",
  "fsub":"find the two neighbours L and L + s; at or past halfway rounds up, below halfway rounds down",
  "idea":"Rounding keeps a number easy to use: find which multiple of 10, 100 or 1000 it is nearest to. Estimating with rounded numbers gives a quick check of a real answer.",
  "p.x":"number x","p.pl":"round to the nearest",
  "ex.shop":"🛒 Estimating a shopping total","ex.crowd":"🏟️ Crowd size","ex.map":"🗺️ Distance on a map","ex.marks":"📝 Rounding marks",
  "shop.u":"","crowd.u":"people","map.u":"km","marks.u":"marks",
  "v.x":"number","v.pl":"nearest","v.nb":"neighbours","v.M":"halfway","v.R":"rounded","v.e":"rounding error",
  "t1":"{x} lies between {L} and {U}; halfway between them is {M}.",
  "t2.up":"{x} is at or past halfway, so it rounds up to {R}. Rounding error: {e}.",
  "t2.dn":"{x} is below halfway, so it rounds down to {R}. Rounding error: {e}.",
  "t3":"Ask: what is the smallest number that rounds to {R}? (Answer: {lo}.) And to the nearest {s2}, {x} becomes {R2}.",
  "t4.shop":"At the counter, round each price to the nearest 10 and add: a quick check that the bill is about right.",
  "t4.crowd":"News reports round crowds to the nearest thousand: nobody counts every single person.",
  "t4.map":"Map distances are estimates anyway: round to the nearest 10 km to plan travel time.",
  "t4.marks":"Report cards often round to the nearest whole mark, and exactly half a mark rounds up.",
  "q1":"On the board: round {x} to the nearest {s}.",
  "s1a":"{x} lies between {L} and {U}; halfway = {M}","s1u":"{x} ≥ {M}: round up to {U}","s1d":"{x} < {M}: round down to {L}",
  "q2":"Estimate the bill {a} + {b} + {c} by rounding each price to the nearest 10.","s2c":"exact value: {x}","a2":"≈ {e} (exact {x})",
  "q3":"A stadium crowd is {n}. Round it to the nearest 1000 and to the nearest 100.","s3a":"nearest 1000: {n} ≈ {r}","s3b":"nearest 100: {n} ≈ {r}",
  "q4":"Estimate {a} × {b} by rounding each number to the nearest 10.",
  "c.near":"nearest {s}","c.half":"halfway","c.up":"round up","c.dn":"round down"
 },
 es:{
  "sw.n1000":"al millar más cercano","sw.n100":"a la centena más cercana","sw.n10":"a la decena más cercana","sw.n1":"al número entero más cercano","sw.n01":"a la décima más cercana (1 decimal)","sw.n001":"a la centésima más cercana (2 decimales)","sw.shop":"Tu compra suma {x}. Para revisar la cuenta rápido, redondéala {nm}.","sw.crowd":"Unas {x} personas vinieron al partido. Las noticias lo redondean {nm}.","sw.map":"Un mapa dice que el viaje es de {x} km. Redondéalo {nm} para planear.","sw.marks":"Una estudiante sacó {x} puntos. Redondéalo {nm}.","sw.idea":"<b>Redondear</b> cambia un número por el número \"fácil\" más cercano. Busca los dos números fáciles a cada lado y mira a cuál está <b>más cerca</b>.","sw.onStep":"{x} ya está justo en un escalón, así que se queda en <b>{R}{u}</b>.","sw.between":"{x} está entre {L} y {U}. La mitad es {M}.","sw.half":"Está <b>justo en la mitad</b>; la regla es redondear <b>hacia arriba</b>: <b>{R}{u}</b>.","sw.up":"Ya pasó la mitad, así que se redondea <b>hacia arriba</b>: <b>{R}{u}</b>.","sw.down":"Está por debajo de la mitad, así que se redondea <b>hacia abajo</b>: <b>{R}{u}</b>.","sw.errShop":"El error de redondeo (cuánto nos movimos) es {e}{u}. Es tan pequeño que sirve para revisar rápido.","sw.errGen":"El error de redondeo (cuánto nos movimos) es {e}{u}. Es el precio de hacer el número más fácil.","sw.try":"Pruébalo: cambia \"redondear al más cercano\" a un lugar más grande. La respuesta queda más simple, pero el error puede crecer.",
  "t5":"Problemas de varios pasos con fracciones, decimales y negativos: primero estima con números redondeados (7.25 h ≈ 7 h, −4.5 ≈ −5), luego calcula exacto y comprueba que el resultado se parece a la estimación.",
  "q5":"Una estudiante gana {w} por hora y trabaja {h} horas. Ahorra {f} de su paga y gasta el resto. Estima primero y luego calcula cuánto gasta.",
  "s5e":"Estimación con números redondeados: {e}",
  "s5c":"Comprobación: {a} es menor que la estimación de la paga completa {e}, pero no está lejos: es razonable.",
  "q6":"A las 6 de la mañana la temperatura es {t} °C. Sube {d} °C cada hora durante {n} horas. Estima y luego halla la temperatura.",
  "name":"Redondeo y estimación",
  "fsub":"busca los dos vecinos L y L + s; desde la mitad se redondea hacia arriba, por debajo hacia abajo",
  "idea":"Redondear hace un número fácil de usar: busca el múltiplo de 10, 100 o 1000 más cercano. Estimar con números redondeados comprueba rápido un resultado real.",
  "p.x":"número x","p.pl":"redondear al más cercano",
  "ex.shop":"🛒 Estimar el total de la compra","ex.crowd":"🏟️ Tamaño de una multitud","ex.map":"🗺️ Distancia en un mapa","ex.marks":"📝 Redondear notas",
  "shop.u":"","crowd.u":"personas","map.u":"km","marks.u":"puntos",
  "v.x":"número","v.pl":"más cercano a","v.nb":"vecinos","v.M":"mitad","v.R":"redondeado","v.e":"error de redondeo",
  "t1":"{x} está entre {L} y {U}; la mitad entre ellos es {M}.",
  "t2.up":"{x} está en la mitad o más allá, así que se redondea hacia arriba a {R}. Error: {e}.",
  "t2.dn":"{x} está por debajo de la mitad, así que se redondea hacia abajo a {R}. Error: {e}.",
  "t3":"Pregunta: ¿cuál es el menor número que se redondea a {R}? (Respuesta: {lo}.) Y al {s2} más cercano, {x} queda {R2}.",
  "t4.shop":"En la caja, redondea cada precio a la decena y suma: una comprobación rápida de que la cuenta está bien.",
  "t4.crowd":"Las noticias redondean las multitudes al millar: nadie cuenta a cada persona.",
  "t4.map":"Las distancias del mapa ya son aproximadas: redondea a 10 km para planear el tiempo de viaje.",
  "t4.marks":"Las libretas de notas suelen redondear al entero, y medio punto exacto sube.",
  "q1":"En la pizarra: redondea {x} al {s} más cercano.",
  "s1a":"{x} está entre {L} y {U}; mitad = {M}","s1u":"{x} ≥ {M}: sube a {U}","s1d":"{x} < {M}: baja a {L}",
  "q2":"Estima la cuenta {a} + {b} + {c} redondeando cada precio a la decena.","s2c":"valor exacto: {x}","a2":"≈ {e} (exacto {x})",
  "q3":"En un estadio hay {n} personas. Redondea al millar y a la centena.","s3a":"al millar: {n} ≈ {r}","s3b":"a la centena: {n} ≈ {r}",
  "q4":"Estima {a} × {b} redondeando cada número a la decena.",
  "c.near":"al {s} más cercano","c.half":"mitad","c.up":"sube","c.dn":"baja"
 },
 hi:{
  "sw.n1000":"निकटतम हज़ार तक","sw.n100":"निकटतम सौ तक","sw.n10":"निकटतम दहाई तक","sw.n1":"निकटतम पूर्ण संख्या तक","sw.n01":"निकटतम दशांश तक (दशमलव के बाद 1 अंक)","sw.n001":"निकटतम शतांश तक (दशमलव के बाद 2 अंक)","sw.shop":"आपकी खरीदारी {x} की हुई। बिल जल्दी जाँचने के लिए इसे {nm} पूर्णांकित कीजिए।","sw.crowd":"मैच देखने लगभग {x} लोग आए। समाचार इस संख्या को {nm} पूर्णांकित करते हैं।","sw.map":"नक्शा बताता है कि यात्रा {x} km की है। योजना बनाने के लिए इसे {nm} पूर्णांकित कीजिए।","sw.marks":"एक विद्यार्थी को {x} अंक मिले। इसे {nm} पूर्णांकित कीजिए।","sw.idea":"<b>पूर्णांकन</b> में किसी संख्या की जगह उसके सबसे पास की \"आसान\" संख्या ली जाती है। दोनों ओर की आसान संख्याएँ ढूँढिए, फिर देखिए वह किसके <b>ज़्यादा पास</b> है।","sw.onStep":"{x} पहले से ही ठीक एक सीढ़ी पर है, इसलिए यह <b>{R}{u}</b> ही रहती है।","sw.between":"{x} संख्या {L} और {U} के बीच है। इनका आधा {M} है।","sw.half":"यह <b>ठीक आधे पर</b> है; नियम है कि <b>ऊपर</b> की ओर पूर्णांकित करें: <b>{R}{u}</b>।","sw.up":"यह आधे से आगे है, इसलिए <b>ऊपर</b> की ओर पूर्णांकित करें: <b>{R}{u}</b>।","sw.down":"यह आधे से कम है, इसलिए <b>नीचे</b> की ओर पूर्णांकित करें: <b>{R}{u}</b>।","sw.errShop":"पूर्णांकन त्रुटि (हम कितना खिसके) {e}{u} है। जल्दी जाँच के लिए यह काफ़ी छोटी है।","sw.errGen":"पूर्णांकन त्रुटि (हम कितना खिसके) {e}{u} है। संख्या को आसान बनाने की यही कीमत है।","sw.try":"करके देखिए: \"निकटतम तक पूर्णांकन\" को बड़े स्थान पर बदलिए। उत्तर और सरल हो जाता है, पर त्रुटि बढ़ सकती है।",
  "t5":"भिन्न, दशमलव और ऋणात्मक संख्याओं वाले बहु-चरणीय प्रश्न: पहले पूर्णांकित संख्याओं से अनुमान लगाइए (7.25 h ≈ 7 h, −4.5 ≈ −5), फिर ठीक-ठीक गणना कीजिए और जाँचिए कि उत्तर अनुमान के पास है।",
  "q5":"एक विद्यार्थी हर घंटे {w} कमाती है और {h} घंटे काम करती है। वह अपनी कमाई का {f} बचाती है और बाकी खर्च करती है। पहले अनुमान लगाइए, फिर बताइए वह कितना खर्च करती है।",
  "s5e":"पूर्णांकित संख्याओं से अनुमान: {e}",
  "s5c":"जाँच: {a} पूरी कमाई के अनुमान {e} से कम है पर उससे बहुत दूर नहीं, इसलिए उत्तर उचित है।",
  "q6":"सुबह 6 बजे तापमान {t} °C है। यह {n} घंटे तक हर घंटे {d} °C बढ़ता है। अनुमान लगाइए, फिर तापमान ज्ञात कीजिए।",
  "name":"पूर्णांकन और अनुमान",
  "fsub":"दोनों पड़ोसी L और L + s ढूँढिए; आधे पर या उससे आगे हो तो ऊपर, आधे से कम हो तो नीचे",
  "idea":"पूर्णांकन संख्या को आसान बनाता है: देखिए वह 10, 100 या 1000 के किस गुणज के सबसे निकट है। पूर्णांकित संख्याओं से अनुमान लगाकर असली उत्तर की जल्दी जाँच होती है।",
  "p.x":"संख्या x","p.pl":"निकटतम तक पूर्णांकन",
  "ex.shop":"🛒 खरीदारी के कुल का अनुमान","ex.crowd":"🏟️ भीड़ का आकार","ex.map":"🗺️ नक्शे पर दूरी","ex.marks":"📝 अंकों का पूर्णांकन",
  "shop.u":"","crowd.u":"लोग","map.u":"km","marks.u":"अंक",
  "v.x":"संख्या","v.pl":"निकटतम","v.nb":"पड़ोसी","v.M":"आधा","v.R":"पूर्णांकित","v.e":"पूर्णांकन त्रुटि",
  "t1":"{x} संख्या {L} और {U} के बीच है; इनके बीच का आधा {M} है।",
  "t2.up":"{x} आधे पर या उससे आगे है, इसलिए ऊपर {R} हो जाता है। त्रुटि: {e}।",
  "t2.dn":"{x} आधे से कम है, इसलिए नीचे {R} हो जाता है। त्रुटि: {e}।",
  "t3":"पूछिए: वह सबसे छोटी संख्या कौन-सी है जो {R} बनती है? (उत्तर: {lo}।) और निकटतम {s2} तक {x} बनता है {R2}।",
  "t4.shop":"काउंटर पर हर दाम को निकटतम 10 तक करके जोड़िए: बिल ठीक है या नहीं, इसकी जल्दी जाँच।",
  "t4.crowd":"समाचार भीड़ को निकटतम हज़ार तक बताते हैं: कोई हर व्यक्ति नहीं गिनता।",
  "t4.map":"नक्शे की दूरियाँ वैसे भी अनुमानित होती हैं: यात्रा का समय सोचने के लिए निकटतम 10 km तक करें।",
  "t4.marks":"रिपोर्ट कार्ड अक्सर निकटतम पूरे अंक तक करते हैं, और ठीक आधा अंक ऊपर जाता है।",
  "q1":"बोर्ड पर: {x} को निकटतम {s} तक पूर्णांकित कीजिए।",
  "s1a":"{x} संख्या {L} और {U} के बीच है; आधा = {M}","s1u":"{x} ≥ {M}: ऊपर {U}","s1d":"{x} < {M}: नीचे {L}",
  "q2":"हर दाम को निकटतम 10 तक करके बिल {a} + {b} + {c} का अनुमान लगाइए।","s2c":"सटीक मान: {x}","a2":"≈ {e} (सटीक {x})",
  "q3":"स्टेडियम में {n} लोग हैं। इसे निकटतम 1000 और निकटतम 100 तक पूर्णांकित कीजिए।","s3a":"निकटतम 1000: {n} ≈ {r}","s3b":"निकटतम 100: {n} ≈ {r}",
  "q4":"हर संख्या को निकटतम 10 तक करके {a} × {b} का अनुमान लगाइए।",
  "c.near":"निकटतम {s}","c.half":"आधा","c.up":"ऊपर","c.dn":"नीचे"
 },
 te:{
  "sw.n1000":"సమీప వేలకు","sw.n100":"సమీప వందకు","sw.n10":"సమీప పదికి","sw.n1":"సమీప పూర్ణ సంఖ్యకు","sw.n01":"సమీప దశాంశ భాగానికి (దశాంశ బిందువు తర్వాత 1 అంకె)","sw.n001":"సమీప శతాంశ భాగానికి (దశాంశ బిందువు తర్వాత 2 అంకెలు)","sw.shop":"మీ షాపింగ్ మొత్తం {x} అయింది. బిల్లును త్వరగా సరిచూడటానికి దీన్ని {nm} సవరించండి.","sw.crowd":"మ్యాచ్ చూడటానికి సుమారు {x} మంది వచ్చారు. వార్తలు ఈ సంఖ్యను {nm} సవరిస్తాయి.","sw.map":"ప్రయాణం {x} km అని మ్యాప్ చెబుతోంది. ప్రణాళిక వేయడానికి దీన్ని {nm} సవరించండి.","sw.marks":"ఒక విద్యార్థికి వచ్చిన మార్కులు: {x}. దీన్ని {nm} సవరించండి.","sw.idea":"<b>సవరణ</b> అంటే ఒక సంఖ్యకు బదులు దానికి దగ్గరి \"సులభ\" సంఖ్యను వాడటం. రెండు వైపులా ఉన్న సులభ సంఖ్యలను కనుగొని, అది దేనికి <b>దగ్గరగా</b> ఉందో చూడండి.","sw.onStep":"{x} ఇప్పటికే సరిగ్గా ఒక మెట్టు మీదే ఉంది, కాబట్టి అది మారదు: <b>{R}{u}</b>.","sw.between":"{x} రెండు సులభ సంఖ్యల మధ్య ఉంది: {L}, {U}. సగం విలువ {M}.","sw.half":"ఇది <b>సరిగ్గా సగం</b> వద్ద ఉంది; నియమం ప్రకారం <b>పైకి</b> సవరించాలి: <b>{R}{u}</b>.","sw.up":"ఇది సగం దాటింది, కాబట్టి <b>పైకి</b> సవరించండి: <b>{R}{u}</b>.","sw.down":"ఇది సగం కంటే తక్కువ, కాబట్టి <b>కిందికి</b> సవరించండి: <b>{R}{u}</b>.","sw.errShop":"సవరణ దోషం (మనం ఎంత జరిగాం) {e}{u}. త్వరగా సరిచూడటానికి ఇది చాలినంత చిన్నది.","sw.errGen":"సవరణ దోషం (మనం ఎంత జరిగాం) {e}{u}. సంఖ్యను సులభం చేసినందుకు చెల్లించే వెల ఇదే.","sw.try":"ప్రయత్నించండి: \"సమీప విలువకు సవరణ\" ను పెద్ద స్థానానికి మార్చండి. జవాబు ఇంకా సులభమవుతుంది, కానీ దోషం పెరగవచ్చు.",
  "t5":"భిన్నాలు, దశాంశాలు, రుణ సంఖ్యలతో అనేక దశల సమస్యలు: ముందు సవరించిన సంఖ్యలతో అంచనా వేయండి (7.25 h ≈ 7 h, −4.5 ≈ −5), తర్వాత కచ్చితంగా లెక్కించి జవాబు అంచనాకు దగ్గరగా ఉందో చూడండి.",
  "q5":"ఒక విద్యార్థిని గంటకు {w} సంపాదిస్తుంది, {h} గంటలు పని చేస్తుంది. తన సంపాదనలో {f} పొదుపు చేసి మిగతాది ఖర్చు చేస్తుంది. ముందు అంచనా వేసి, తర్వాత ఆమె ఎంత ఖర్చు చేస్తుందో కనుగొనండి.",
  "s5e":"సవరించిన సంఖ్యలతో అంచనా: {e}",
  "s5c":"సరిచూడండి: {a} మొత్తం సంపాదన అంచనా {e} కంటే తక్కువ, కానీ దూరంగా లేదు, కాబట్టి జవాబు సహేతుకం.",
  "q6":"ఉదయం 6 గంటలకు ఉష్ణోగ్రత {t} °C. అది {n} గంటల పాటు ప్రతి గంటకు {d} °C పెరుగుతుంది. అంచనా వేసి, తర్వాత ఉష్ణోగ్రత కనుగొనండి.",
  "name":"సవరణ, అంచనా",
  "fsub":"రెండు పక్క విలువలు L, L + s కనుగొనండి; సగం లేదా అంతకు మించి ఉంటే పైకి, సగం కంటే తక్కువ అయితే కిందికి",
  "idea":"సవరణ సంఖ్యను వాడుకోవడానికి సులభం చేస్తుంది: అది 10, 100 లేదా 1000 యొక్క ఏ గుణిజానికి దగ్గరగా ఉందో చూడండి. సవరించిన సంఖ్యలతో అంచనా వేస్తే అసలు జవాబును త్వరగా సరిచూడవచ్చు.",
  "p.x":"సంఖ్య x","p.pl":"సమీప విలువకు సవరణ",
  "ex.shop":"🛒 కొనుగోలు మొత్తం అంచనా","ex.crowd":"🏟️ జనసమూహం పరిమాణం","ex.map":"🗺️ పటంలో దూరం","ex.marks":"📝 మార్కుల సవరణ",
  "shop.u":"","crowd.u":"మంది","map.u":"km","marks.u":"మార్కులు",
  "v.x":"సంఖ్య","v.pl":"సమీప","v.nb":"పక్క విలువలు","v.M":"సగం","v.R":"సవరించినది","v.e":"సవరణ దోషం",
  "t1":"{x} అనేది {L}, {U} ల మధ్య ఉంది; వాటి మధ్య సగం {M}.",
  "t2.up":"{x} సగం వద్ద లేదా దాటి ఉంది, కాబట్టి పైకి {R} అవుతుంది. దోషం: {e}.",
  "t2.dn":"{x} సగం కంటే తక్కువ, కాబట్టి కిందికి {R} అవుతుంది. దోషం: {e}.",
  "t3":"అడగండి: {R} గా సవరించబడే అతి చిన్న సంఖ్య ఏది? (జవాబు: {lo}.) సమీప {s2} కు అయితే {x} అవుతుంది {R2}.",
  "t4.shop":"కౌంటర్ వద్ద ప్రతి ధరను సమీప 10 కి సవరించి కూడండి: బిల్లు సరిగా ఉందో లేదో త్వరిత పరీక్ష.",
  "t4.crowd":"వార్తలు జనసమూహాన్ని సమీప వెయ్యికి చెబుతాయి: ప్రతి ఒక్కరినీ ఎవరూ లెక్కించరు.",
  "t4.map":"పటంలో దూరాలు ఎలాగూ సుమారువే: ప్రయాణ సమయం కోసం సమీప 10 km కు సవరించండి.",
  "t4.marks":"ప్రగతి పత్రాలు తరచుగా సమీప పూర్ణ మార్కుకు సవరిస్తాయి, సరిగ్గా సగం మార్కు పైకి వెళ్తుంది.",
  "q1":"బోర్డుపై: {x} ను సమీప {s} కు సవరించండి.",
  "s1a":"{x} అనేది {L}, {U} ల మధ్య; సగం = {M}","s1u":"{x} ≥ {M}: పైకి {U}","s1d":"{x} < {M}: కిందికి {L}",
  "q2":"ప్రతి ధరను సమీప 10 కి సవరించి బిల్లు {a} + {b} + {c} ను అంచనా వేయండి.","s2c":"ఖచ్చిత విలువ: {x}","a2":"≈ {e} (ఖచ్చితంగా {x})",
  "q3":"స్టేడియంలో {n} మంది ఉన్నారు. దీన్ని సమీప 1000 కు, సమీప 100 కు సవరించండి.","s3a":"సమీప 1000: {n} ≈ {r}","s3b":"సమీప 100: {n} ≈ {r}",
  "q4":"ప్రతి సంఖ్యను సమీప 10 కి సవరించి {a} × {b} ను అంచనా వేయండి.",
  "c.near":"సమీప {s}","c.half":"సగం","c.up":"పైకి","c.dn":"కిందికి"
 },
 ta:{
  "sw.n1000":"அருகிலுள்ள ஆயிரத்துக்கு","sw.n100":"அருகிலுள்ள நூறுக்கு","sw.n10":"அருகிலுள்ள பத்துக்கு","sw.n1":"அருகிலுள்ள முழு எண்ணுக்கு","sw.n01":"அருகிலுள்ள பத்தில் ஒரு பங்குக்கு (தசமப் புள்ளிக்குப் பின் 1 இலக்கம்)","sw.n001":"அருகிலுள்ள நூறில் ஒரு பங்குக்கு (தசமப் புள்ளிக்குப் பின் 2 இலக்கங்கள்)","sw.shop":"உங்கள் கடைச் செலவு {x} ஆனது. பில்லை விரைவாகச் சரிபார்க்க, இதை {nm} முழுமையாக்குங்கள்.","sw.crowd":"போட்டியைப் பார்க்கச் சுமார் {x} பேர் வந்தனர். செய்திகள் இந்த எண்ணை {nm} முழுமையாக்குகின்றன.","sw.map":"பயணம் {x} km என்று வரைபடம் சொல்கிறது. திட்டமிட, இதை {nm} முழுமையாக்குங்கள்.","sw.marks":"ஒரு மாணவி பெற்ற மதிப்பெண்: {x}. இதை {nm} முழுமையாக்குங்கள்.","sw.idea":"<b>முழுமையாக்கல்</b> என்பது ஓர் எண்ணுக்குப் பதிலாக அதற்கு அருகிலுள்ள \"எளிய\" எண்ணைப் பயன்படுத்துவது. இரு பக்கமும் உள்ள எளிய எண்களைக் கண்டுபிடித்து, எது <b>அருகில்</b> உள்ளது எனப் பாருங்கள்.","sw.onStep":"{x} ஏற்கெனவே சரியாக ஒரு படியின் மேல் உள்ளது, எனவே அது மாறாது: <b>{R}{u}</b>.","sw.between":"{x} என்பது {L}, {U} இடையே உள்ளது. பாதி மதிப்பு {M}.","sw.half":"இது <b>சரியாகப் பாதியில்</b> உள்ளது; விதிப்படி <b>மேலே</b> முழுமையாக்க வேண்டும்: <b>{R}{u}</b>.","sw.up":"இது பாதியைத் தாண்டிவிட்டது, எனவே <b>மேலே</b> முழுமையாக்குங்கள்: <b>{R}{u}</b>.","sw.down":"இது பாதிக்குக் கீழ் உள்ளது, எனவே <b>கீழே</b> முழுமையாக்குங்கள்: <b>{R}{u}</b>.","sw.errShop":"முழுமையாக்கல் பிழை (நாம் எவ்வளவு நகர்ந்தோம்) {e}{u}. விரைவாகச் சரிபார்க்க இது போதுமான அளவு சிறியது.","sw.errGen":"முழுமையாக்கல் பிழை (நாம் எவ்வளவு நகர்ந்தோம்) {e}{u}. எண்ணை எளிதாக்குவதற்கான விலை இதுதான்.","sw.try":"முயன்று பாருங்கள்: \"அருகிலுள்ள மதிப்புக்கு\" என்பதைப் பெரிய இடமாக மாற்றுங்கள். விடை இன்னும் எளிதாகும், ஆனால் பிழை கூடலாம்.",
  "t5":"பின்னங்கள், தசமங்கள், குறை எண்கள் கொண்ட பல படிக் கணக்குகள்: முதலில் முழுமையாக்கிய எண்களால் மதிப்பிடுக (7.25 h ≈ 7 h, −4.5 ≈ −5), பிறகு சரியாகக் கணக்கிட்டு விடை மதிப்பீட்டுக்கு அருகில் உள்ளதா எனப் பார்க்க.",
  "q5":"ஒரு மாணவி மணிக்கு {w} சம்பாதித்து {h} மணி நேரம் வேலை செய்கிறாள். தன் வருமானத்தில் {f} சேமித்து மீதியைச் செலவிடுகிறாள். முதலில் மதிப்பிட்டு, பிறகு அவள் எவ்வளவு செலவிடுகிறாள் எனக் காண்க.",
  "s5e":"முழுமையாக்கிய எண்களால் மதிப்பீடு: {e}",
  "s5c":"சரிபார்ப்பு: {a} முழு வருமான மதிப்பீடு {e} ஐ விடக் குறைவு, ஆனால் தொலைவில் இல்லை; எனவே விடை பொருத்தமானது.",
  "q6":"காலை 6 மணிக்கு வெப்பநிலை {t} °C. அது {n} மணி நேரம் ஒவ்வொரு மணிக்கும் {d} °C உயர்கிறது. மதிப்பிட்டு, பிறகு வெப்பநிலையைக் காண்க.",
  "name":"முழுமையாக்கலும் மதிப்பீடும்",
  "fsub":"இரு அண்டை மதிப்புகள் L, L + s காண்க; பாதியில் அல்லது அதற்கு மேல் என்றால் மேலே, பாதிக்குக் கீழ் என்றால் கீழே",
  "idea":"முழுமையாக்கல் எண்ணைப் பயன்படுத்த எளிதாக்கும்: அது 10, 100 அல்லது 1000-இன் எந்த மடங்குக்கு அருகில் உள்ளது எனப் பாருங்கள். முழுமையாக்கிய எண்களால் மதிப்பிட்டால் உண்மையான விடையை விரைவாகச் சரிபார்க்கலாம்.",
  "p.x":"எண் x","p.pl":"அருகிலுள்ள மதிப்புக்கு",
  "ex.shop":"🛒 வாங்கிய மொத்தத்தை மதிப்பிடுதல்","ex.crowd":"🏟️ கூட்டத்தின் அளவு","ex.map":"🗺️ வரைபடத்தில் தூரம்","ex.marks":"📝 மதிப்பெண் முழுமையாக்கல்",
  "shop.u":"","crowd.u":"பேர்","map.u":"km","marks.u":"மதிப்பெண்",
  "v.x":"எண்","v.pl":"அருகிலுள்ள","v.nb":"அண்டை மதிப்புகள்","v.M":"பாதி","v.R":"முழுமையாக்கியது","v.e":"முழுமையாக்கல் பிழை",
  "t1":"{x} என்பது {L}, {U} இடையே உள்ளது; அவற்றின் நடுவில் பாதி {M}.",
  "t2.up":"{x} பாதியில் அல்லது அதற்கு மேல் உள்ளது, எனவே மேலே {R} ஆகும். பிழை: {e}.",
  "t2.dn":"{x} பாதிக்குக் கீழ் உள்ளது, எனவே கீழே {R} ஆகும். பிழை: {e}.",
  "t3":"கேளுங்கள்: {R} ஆக முழுமையாகும் மிகச் சிறிய எண் எது? (விடை: {lo}.) அருகிலுள்ள {s2}-க்கு என்றால் {x} ஆகும் {R2}.",
  "t4.shop":"கடையில் ஒவ்வொரு விலையையும் அருகிலுள்ள 10-க்கு முழுமையாக்கிக் கூட்டுங்கள்: பில் சரியா என விரைவுச் சோதனை.",
  "t4.crowd":"செய்திகள் கூட்டத்தை அருகிலுள்ள ஆயிரத்துக்குச் சொல்கின்றன: யாரும் ஒவ்வொருவரையும் எண்ணுவதில்லை.",
  "t4.map":"வரைபடத் தூரங்கள் எப்படியும் தோராயமானவை: பயண நேரம் திட்டமிட அருகிலுள்ள 10 km-க்கு முழுமையாக்குங்கள்.",
  "t4.marks":"மதிப்பெண் அட்டைகள் பெரும்பாலும் அருகிலுள்ள முழு மதிப்பெண்ணுக்கு மாற்றும்; சரியாகப் பாதி என்றால் மேலே போகும்.",
  "q1":"பலகையில்: {x} ஐ அருகிலுள்ள {s}-க்கு முழுமையாக்குக.",
  "s1a":"{x} என்பது {L}, {U} இடையே; பாதி = {M}","s1u":"{x} ≥ {M}: மேலே {U}","s1d":"{x} < {M}: கீழே {L}",
  "q2":"ஒவ்வொரு விலையையும் அருகிலுள்ள 10-க்கு முழுமையாக்கி பில் {a} + {b} + {c} ஐ மதிப்பிடுக.","s2c":"சரியான மதிப்பு: {x}","a2":"≈ {e} (சரியாக {x})",
  "q3":"ஒரு அரங்கில் {n} பேர் உள்ளனர். அருகிலுள்ள 1000-க்கும் அருகிலுள்ள 100-க்கும் முழுமையாக்குக.","s3a":"அருகிலுள்ள 1000: {n} ≈ {r}","s3b":"அருகிலுள்ள 100: {n} ≈ {r}",
  "q4":"ஒவ்வொரு எண்ணையும் அருகிலுள்ள 10-க்கு முழுமையாக்கி {a} × {b} ஐ மதிப்பிடுக.",
  "c.near":"அருகிலுள்ள {s}","c.half":"பாதி","c.up":"மேலே","c.dn":"கீழே"
 },
 kn:{
  "sw.n1000":"ಸಮೀಪದ ಸಾವಿರಕ್ಕೆ","sw.n100":"ಸಮೀಪದ ನೂರಕ್ಕೆ","sw.n10":"ಸಮೀಪದ ಹತ್ತಕ್ಕೆ","sw.n1":"ಸಮೀಪದ ಪೂರ್ಣ ಸಂಖ್ಯೆಗೆ","sw.n01":"ಸಮೀಪದ ಹತ್ತನೇ ಒಂದು ಭಾಗಕ್ಕೆ (ದಶಮಾಂಶ ಬಿಂದುವಿನ ನಂತರ 1 ಅಂಕಿ)","sw.n001":"ಸಮೀಪದ ನೂರನೇ ಒಂದು ಭಾಗಕ್ಕೆ (ದಶಮಾಂಶ ಬಿಂದುವಿನ ನಂತರ 2 ಅಂಕಿಗಳು)","sw.shop":"ನಿಮ್ಮ ಖರೀದಿಯ ಒಟ್ಟು {x} ಆಯಿತು. ಬಿಲ್ಲನ್ನು ಬೇಗ ಪರಿಶೀಲಿಸಲು ಇದನ್ನು {nm} ಪೂರ್ಣಾಂಕಗೊಳಿಸಿ.","sw.crowd":"ಪಂದ್ಯ ನೋಡಲು ಸುಮಾರು {x} ಜನರು ಬಂದರು. ಸುದ್ದಿಗಳು ಈ ಸಂಖ್ಯೆಯನ್ನು {nm} ಪೂರ್ಣಾಂಕಗೊಳಿಸುತ್ತವೆ.","sw.map":"ಪ್ರಯಾಣ {x} km ಎಂದು ನಕ್ಷೆ ಹೇಳುತ್ತದೆ. ಯೋಜನೆ ಮಾಡಲು ಇದನ್ನು {nm} ಪೂರ್ಣಾಂಕಗೊಳಿಸಿ.","sw.marks":"ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿನಿ ಪಡೆದ ಅಂಕಗಳು: {x}. ಇದನ್ನು {nm} ಪೂರ್ಣಾಂಕಗೊಳಿಸಿ.","sw.idea":"<b>ಪೂರ್ಣಾಂಕಗೊಳಿಸುವಿಕೆ</b> ಎಂದರೆ ಒಂದು ಸಂಖ್ಯೆಯ ಬದಲು ಅದಕ್ಕೆ ಸಮೀಪದ \"ಸುಲಭ\" ಸಂಖ್ಯೆಯನ್ನು ಬಳಸುವುದು. ಎರಡೂ ಕಡೆಯ ಸುಲಭ ಸಂಖ್ಯೆಗಳನ್ನು ಕಂಡುಹಿಡಿದು, ಅದು ಯಾವುದಕ್ಕೆ <b>ಹೆಚ್ಚು ಹತ್ತಿರ</b> ಇದೆ ಎಂದು ನೋಡಿ.","sw.onStep":"{x} ಈಗಾಗಲೇ ಸರಿಯಾಗಿ ಒಂದು ಮೆಟ್ಟಿಲಿನ ಮೇಲೆ ಇದೆ, ಆದ್ದರಿಂದ ಅದು ಬದಲಾಗುವುದಿಲ್ಲ: <b>{R}{u}</b>.","sw.between":"{x} ಎಂಬುದು {L} ಮತ್ತು {U} ನಡುವೆ ಇದೆ. ಅರ್ಧ ಮೌಲ್ಯ {M}.","sw.half":"ಇದು <b>ಸರಿಯಾಗಿ ಅರ್ಧದಲ್ಲಿ</b> ಇದೆ; ನಿಯಮದಂತೆ <b>ಮೇಲಕ್ಕೆ</b> ಪೂರ್ಣಾಂಕಗೊಳಿಸಬೇಕು: <b>{R}{u}</b>.","sw.up":"ಇದು ಅರ್ಧವನ್ನು ದಾಟಿದೆ, ಆದ್ದರಿಂದ <b>ಮೇಲಕ್ಕೆ</b> ಪೂರ್ಣಾಂಕಗೊಳಿಸಿ: <b>{R}{u}</b>.","sw.down":"ಇದು ಅರ್ಧಕ್ಕಿಂತ ಕಡಿಮೆ ಇದೆ, ಆದ್ದರಿಂದ <b>ಕೆಳಕ್ಕೆ</b> ಪೂರ್ಣಾಂಕಗೊಳಿಸಿ: <b>{R}{u}</b>.","sw.errShop":"ಪೂರ್ಣಾಂಕ ದೋಷ (ನಾವು ಎಷ್ಟು ಸರಿದೆವು) {e}{u}. ಬೇಗ ಪರಿಶೀಲಿಸಲು ಇದು ಸಾಕಷ್ಟು ಚಿಕ್ಕದು.","sw.errGen":"ಪೂರ್ಣಾಂಕ ದೋಷ (ನಾವು ಎಷ್ಟು ಸರಿದೆವು) {e}{u}. ಸಂಖ್ಯೆಯನ್ನು ಸುಲಭಗೊಳಿಸಲು ತೆರುವ ಬೆಲೆ ಇದು.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ಸಮೀಪದ ಮೌಲ್ಯಕ್ಕೆ\" ಅನ್ನು ದೊಡ್ಡ ಸ್ಥಾನಕ್ಕೆ ಬದಲಿಸಿ. ಉತ್ತರ ಇನ್ನಷ್ಟು ಸರಳವಾಗುತ್ತದೆ, ಆದರೆ ದೋಷ ಹೆಚ್ಚಾಗಬಹುದು.",
  "t5":"ಭಿನ್ನರಾಶಿ, ದಶಮಾಂಶ ಮತ್ತು ಋಣ ಸಂಖ್ಯೆಗಳಿರುವ ಬಹು ಹಂತದ ಸಮಸ್ಯೆಗಳು: ಮೊದಲು ಸರಿಗೊಳಿಸಿದ ಸಂಖ್ಯೆಗಳಿಂದ ಅಂದಾಜು ಮಾಡಿ (7.25 h ≈ 7 h, −4.5 ≈ −5), ನಂತರ ನಿಖರವಾಗಿ ಲೆಕ್ಕಿಸಿ ಉತ್ತರ ಅಂದಾಜಿಗೆ ಹತ್ತಿರವಿದೆಯೇ ನೋಡಿ.",
  "q5":"ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿನಿ ಗಂಟೆಗೆ {w} ಗಳಿಸುತ್ತಾಳೆ ಮತ್ತು {h} ಗಂಟೆ ಕೆಲಸ ಮಾಡುತ್ತಾಳೆ. ತನ್ನ ಗಳಿಕೆಯ {f} ಉಳಿಸಿ ಉಳಿದದ್ದನ್ನು ಖರ್ಚು ಮಾಡುತ್ತಾಳೆ. ಮೊದಲು ಅಂದಾಜು ಮಾಡಿ, ನಂತರ ಅವಳು ಎಷ್ಟು ಖರ್ಚು ಮಾಡುತ್ತಾಳೆ ಎಂದು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5e":"ಸರಿಗೊಳಿಸಿದ ಸಂಖ್ಯೆಗಳಿಂದ ಅಂದಾಜು: {e}",
  "s5c":"ಪರಿಶೀಲನೆ: {a} ಪೂರ್ಣ ಗಳಿಕೆಯ ಅಂದಾಜು {e} ಗಿಂತ ಕಡಿಮೆ, ಆದರೆ ದೂರವಿಲ್ಲ; ಆದ್ದರಿಂದ ಉತ್ತರ ಸಮಂಜಸ.",
  "q6":"ಬೆಳಿಗ್ಗೆ 6 ಗಂಟೆಗೆ ತಾಪಮಾನ {t} °C. ಅದು {n} ಗಂಟೆಗಳ ಕಾಲ ಪ್ರತಿ ಗಂಟೆಗೆ {d} °C ಏರುತ್ತದೆ. ಅಂದಾಜು ಮಾಡಿ, ನಂತರ ತಾಪಮಾನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "name":"ಪೂರ್ಣಾಂಕಗೊಳಿಸುವಿಕೆ ಮತ್ತು ಅಂದಾಜು",
  "fsub":"ಎರಡು ನೆರೆಯ ಮೌಲ್ಯಗಳು L, L + s ಕಂಡುಹಿಡಿಯಿರಿ; ಅರ್ಧ ಅಥವಾ ಅದಕ್ಕಿಂತ ಮೇಲೆ ಇದ್ದರೆ ಮೇಲಕ್ಕೆ, ಅರ್ಧಕ್ಕಿಂತ ಕಡಿಮೆ ಇದ್ದರೆ ಕೆಳಕ್ಕೆ",
  "idea":"ಪೂರ್ಣಾಂಕಗೊಳಿಸುವಿಕೆ ಸಂಖ್ಯೆಯನ್ನು ಬಳಸಲು ಸುಲಭ ಮಾಡುತ್ತದೆ: ಅದು 10, 100 ಅಥವಾ 1000 ರ ಯಾವ ಅಪವರ್ತ್ಯಕ್ಕೆ ಸಮೀಪವಿದೆ ಎಂದು ನೋಡಿ. ಪೂರ್ಣಾಂಕಗೊಳಿಸಿದ ಸಂಖ್ಯೆಗಳಿಂದ ಅಂದಾಜು ಮಾಡಿದರೆ ನಿಜವಾದ ಉತ್ತರವನ್ನು ಬೇಗ ಪರಿಶೀಲಿಸಬಹುದು.",
  "p.x":"ಸಂಖ್ಯೆ x","p.pl":"ಸಮೀಪದ ಮೌಲ್ಯಕ್ಕೆ",
  "ex.shop":"🛒 ಖರೀದಿಯ ಒಟ್ಟು ಅಂದಾಜು","ex.crowd":"🏟️ ಜನಸಂದಣಿಯ ಗಾತ್ರ","ex.map":"🗺️ ನಕ್ಷೆಯಲ್ಲಿ ದೂರ","ex.marks":"📝 ಅಂಕಗಳ ಪೂರ್ಣಾಂಕ",
  "shop.u":"","crowd.u":"ಜನರು","map.u":"km","marks.u":"ಅಂಕಗಳು",
  "v.x":"ಸಂಖ್ಯೆ","v.pl":"ಸಮೀಪದ","v.nb":"ನೆರೆಯ ಮೌಲ್ಯಗಳು","v.M":"ಅರ್ಧ","v.R":"ಪೂರ್ಣಾಂಕಗೊಳಿಸಿದ್ದು","v.e":"ಪೂರ್ಣಾಂಕ ದೋಷ",
  "t1":"{x} ಎಂಬುದು {L} ಮತ್ತು {U} ನಡುವೆ ಇದೆ; ಅವುಗಳ ನಡುವಿನ ಅರ್ಧ {M}.",
  "t2.up":"{x} ಅರ್ಧದಲ್ಲಿ ಅಥವಾ ಅದಕ್ಕಿಂತ ಮೇಲೆ ಇದೆ, ಆದ್ದರಿಂದ ಮೇಲಕ್ಕೆ {R} ಆಗುತ್ತದೆ. ದೋಷ: {e}.",
  "t2.dn":"{x} ಅರ್ಧಕ್ಕಿಂತ ಕಡಿಮೆ ಇದೆ, ಆದ್ದರಿಂದ ಕೆಳಕ್ಕೆ {R} ಆಗುತ್ತದೆ. ದೋಷ: {e}.",
  "t3":"ಕೇಳಿ: {R} ಆಗಿ ಪೂರ್ಣಾಂಕವಾಗುವ ಅತಿ ಚಿಕ್ಕ ಸಂಖ್ಯೆ ಯಾವುದು? (ಉತ್ತರ: {lo}.) ಸಮೀಪದ {s2} ಕ್ಕೆ ಆದರೆ {x} ಆಗುತ್ತದೆ {R2}.",
  "t4.shop":"ಕೌಂಟರ್‌ನಲ್ಲಿ ಪ್ರತಿ ಬೆಲೆಯನ್ನು ಸಮೀಪದ 10 ಕ್ಕೆ ಪೂರ್ಣಾಂಕಗೊಳಿಸಿ ಕೂಡಿಸಿ: ಬಿಲ್ ಸರಿಯಿದೆಯೇ ಎಂಬ ತ್ವರಿತ ಪರಿಶೀಲನೆ.",
  "t4.crowd":"ಸುದ್ದಿಗಳು ಜನಸಂದಣಿಯನ್ನು ಸಮೀಪದ ಸಾವಿರಕ್ಕೆ ಹೇಳುತ್ತವೆ: ಯಾರೂ ಪ್ರತಿಯೊಬ್ಬರನ್ನೂ ಎಣಿಸುವುದಿಲ್ಲ.",
  "t4.map":"ನಕ್ಷೆಯ ದೂರಗಳು ಹೇಗಿದ್ದರೂ ಅಂದಾಜು: ಪ್ರಯಾಣದ ಸಮಯ ಯೋಜಿಸಲು ಸಮೀಪದ 10 km ಗೆ ಪೂರ್ಣಾಂಕಗೊಳಿಸಿ.",
  "t4.marks":"ಅಂಕಪಟ್ಟಿಗಳು ಹೆಚ್ಚಾಗಿ ಸಮೀಪದ ಪೂರ್ಣ ಅಂಕಕ್ಕೆ ಪೂರ್ಣಾಂಕಗೊಳಿಸುತ್ತವೆ, ನಿಖರವಾಗಿ ಅರ್ಧ ಅಂಕ ಮೇಲಕ್ಕೆ ಹೋಗುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {x} ಅನ್ನು ಸಮೀಪದ {s} ಕ್ಕೆ ಪೂರ್ಣಾಂಕಗೊಳಿಸಿ.",
  "s1a":"{x} ಎಂಬುದು {L} ಮತ್ತು {U} ನಡುವೆ; ಅರ್ಧ = {M}","s1u":"{x} ≥ {M}: ಮೇಲಕ್ಕೆ {U}","s1d":"{x} < {M}: ಕೆಳಕ್ಕೆ {L}",
  "q2":"ಪ್ರತಿ ಬೆಲೆಯನ್ನು ಸಮೀಪದ 10 ಕ್ಕೆ ಪೂರ್ಣಾಂಕಗೊಳಿಸಿ ಬಿಲ್ {a} + {b} + {c} ಅಂದಾಜು ಮಾಡಿ.","s2c":"ನಿಖರ ಮೌಲ್ಯ: {x}","a2":"≈ {e} (ನಿಖರ {x})",
  "q3":"ಕ್ರೀಡಾಂಗಣದಲ್ಲಿ {n} ಜನರಿದ್ದಾರೆ. ಸಮೀಪದ 1000 ಕ್ಕೆ ಮತ್ತು ಸಮೀಪದ 100 ಕ್ಕೆ ಪೂರ್ಣಾಂಕಗೊಳಿಸಿ.","s3a":"ಸಮೀಪದ 1000: {n} ≈ {r}","s3b":"ಸಮೀಪದ 100: {n} ≈ {r}",
  "q4":"ಪ್ರತಿ ಸಂಖ್ಯೆಯನ್ನು ಸಮೀಪದ 10 ಕ್ಕೆ ಪೂರ್ಣಾಂಕಗೊಳಿಸಿ {a} × {b} ಅಂದಾಜು ಮಾಡಿ.",
  "c.near":"ಸಮೀಪದ {s}","c.half":"ಅರ್ಧ","c.up":"ಮೇಲಕ್ಕೆ","c.dn":"ಕೆಳಕ್ಕೆ"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; rw = route boost; p* = the place to round to
kw:{
  en:{law:["rounding","rounded","round off","estimation","estimate the","approximately","to the nearest"],
    ex:{shop:["shopping","bill","grocery","prices"],crowd:["crowd","stadium","spectators","attendance"],map:["map distance","on a map","map","cities"],marks:["marks","report card","score"]},
    param:{x:["number"]},
    rw:["rounding","round off","rounded to","rounded off","nearest whole","nearest ten","nearest hundred","nearest thousand","decimal places","estimate the bill"],
    pd2:["2 decimal","two decimal","hundredth","2 dp"],pd1:["1 decimal","one decimal","tenth","1 dp"],pth:["thousand"],phu:["hundred"],pte:["nearest ten","tens"],pwh:["whole","integer","nearest one","units"]},
  es:{law:["redondeo","redondear","redondea","estimación","estimar","aproximadamente","más cercano","más cercana"],
    ex:{shop:["compra","cuenta","supermercado","precios"],crowd:["multitud","estadio","espectadores","público"],map:["mapa","ciudades"],marks:["nota","notas","calificación","boleta"]},
    param:{x:["número"]},
    rw:["redonde","estimación","al millar","a la centena","a la decena","más cercano","más cercana"],
    pd2:["dos decimales","2 decimales","centésima"],pd1:["un decimal","1 decimal","décima"],pth:["millar","mil más"],phu:["centena"],pte:["decena"],pwh:["entero","unidad"]},
  hi:{law:["पूर्णांकन","निकटतम","सन्निकट","अनुमान लगा"],
    ex:{shop:["खरीदारी","बिल","दाम"],crowd:["भीड़","स्टेडियम","दर्शक"],map:["नक्शे","नक्शा","मानचित्र"],marks:["अंकों","अंक","रिपोर्ट कार्ड"]},
    param:{x:["संख्या"]},
    rw:["पूर्णांकन","निकटतम","सन्निकट"],
    pd2:["दो दशमलव","दशमलव के दो"],pd1:["एक दशमलव","दशमलव के एक"],pth:["हज़ार","हजार"],phu:["सैकड़","सौ"],pte:["दहाई"],pwh:["पूर्ण संख्या","पूर्णांक तक","पूरे अंक"]},
  te:{law:["సవరించ","సవరణ","సమీప","సుమారు","అంచనా వేయ"],
    ex:{shop:["కొనుగోలు","బిల్లు","ధరలు"],crowd:["జనసమూహ","స్టేడియం","ప్రేక్షకులు"],map:["పటంలో దూరం","పట దూరం","మ్యాప్"],marks:["మార్కులు","మార్కు","ప్రగతి పత్రం"]},
    param:{x:["సంఖ్య"]},
    rw:["సవరించ","సవరణ","సమీప"],
    pd2:["రెండు దశాంశ"],pd1:["ఒక దశాంశ"],pth:["వెయ్యి","వేల"],phu:["వంద"],pte:["పది","పదుల"],pwh:["పూర్ణ సంఖ్య","పూర్ణాంక"]},
  ta:{law:["முழுமையாக்","அருகிலுள்ள","தோராய","மதிப்பிடு"],
    ex:{shop:["வாங்கிய","பில்","விலைகள்"],crowd:["கூட்டம்","அரங்க","பார்வையாளர்"],map:["வரைபட"],marks:["மதிப்பெண்"]},
    param:{x:["எண்"]},
    rw:["முழுமையாக்","அருகிலுள்ள"],
    pd2:["இரண்டு தசம"],pd1:["ஒரு தசம"],pth:["ஆயிர"],phu:["நூறு","நூற்ற"],pte:["பத்து","பத்தின்"],pwh:["முழு எண்"]},
  kn:{law:["ಪೂರ್ಣಾಂಕಗೊಳಿಸ","ಸಮೀಪದ","ಅಂದಾಜು","ಸರಿಸುಮಾರು"],
    ex:{shop:["ಖರೀದಿ","ಬಿಲ್","ಬೆಲೆಗಳು"],crowd:["ಜನಸಂದಣಿ","ಕ್ರೀಡಾಂಗಣ","ಪ್ರೇಕ್ಷಕ"],map:["ನಕ್ಷೆ"],marks:["ಅಂಕಗಳು","ಅಂಕಪಟ್ಟಿ"]},
    param:{x:["ಸಂಖ್ಯೆ"]},
    rw:["ಪೂರ್ಣಾಂಕಗೊಳಿಸ","ಸಮೀಪದ"],
    pd2:["ಎರಡು ದಶಮಾಂಶ"],pd1:["ಒಂದು ದಶಮಾಂಶ"],pth:["ಸಾವಿರ"],phu:["ನೂರು","ನೂರರ"],pte:["ಹತ್ತು","ಹತ್ತರ"],pwh:["ಪೂರ್ಣ ಸಂಖ್ಯೆ","ಪೂರ್ಣಾಂಕಕ್ಕೆ"]}
}
});
})(window.TB);
