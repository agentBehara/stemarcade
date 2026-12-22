// Profit, Loss & Discount — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='profitloss', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const kind=P=>Math.abs(P)<1e-9?'e':P>0?'p':'l';
TB.topic({
id:ID, subj:'math', ord:18, short:"SP − CP · % on CP",
hint:[],
// cost / selling / marked price words, "bought … sold": a profit-and-loss question, not interest (price + GST) or a quadratic profit curve
route:[{kw:'plw',s:8}],
formula:'Profit % = (SP − CP) ÷ CP × 100',
params:{ C:{l:'p.C',u:'',min:1,max:100000,step:1}, M:{l:'p.M',u:'',min:1,max:100000,step:1}, d:{l:'p.d',u:'%',min:0,max:90,step:0.5} },
examples:[
  {id:'mango',set:{C:1200,M:1500,d:0}},
  {id:'festival',set:{C:600,M:1000,d:20}},
  {id:'bike',set:{C:4000,M:3200,d:0}},
  {id:'fair',set:{C:500,M:800,d:0}}
],
calc(p){ const S=p.M*(1-p.d/100), P=S-p.C, pc=P/p.C*100, off=p.M-S, dmax=p.M>p.C?(1-p.C/p.M)*100:0;
  return {S,P,pc,off,dmax,k:kind(P),x25:p.C*1.25}; },
vals(p,r,ex){ const o=[[exT(this,ex,'lc')+' (CP)',fmt(p.C)]];
  if(p.d>0) o.push([tx('v.mp')+' (MP)',fmt(p.M)],[tx('v.off')+' '+fmt(p.d)+' %',fmt(r.off)]);
  o.push([exT(this,ex,'ls')+' (SP)',fmt(r.S)]);
  o.push([tx('v.'+r.k),fmt(Math.abs(r.P))]); if(r.k!=='e') o.push([tx('v.pc'+r.k),fmt(Math.abs(r.pc))+' %']); return o; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], N=v=>+String(fmt(v)).replace(/,/g,''), eq=(x,res)=>Math.abs(x-N(res))<1e-9*Math.max(1,Math.abs(x))?'=':'≈', S_=(k,v)=>tx('sw.'+k,v);
  const C=fmt(p.C), S=fmt(r.S), M=fmt(p.M), v={C,S,M,d:fmt(p.d),off:fmt(r.off),dmax:fmt(r.dmax)};
  const id=['mango','festival','bike','fair'].includes(ex.id)?ex.id:'mango';
  out.push(S_(id+(p.d>0?'D':'0'),v));
  out.push(S_('idea'));
  if(p.d>0) out.push(S_('disc',Object.assign({e1:eq(N(p.M)*N(p.d)/100,r.off),e2:eq(N(p.M)-N(r.off),r.S)},v)));
  if(r.k==='e') out.push(S_('even',v));
  else { const P=fmt(Math.abs(r.P)), pc=fmt(Math.abs(r.pc)), w=r.k==='p'?'profit':'loss';
    Object.assign(v,{P,pc,e3:r.k==='p'?eq(N(r.S)-N(p.C),Math.abs(r.P)):eq(N(p.C)-N(r.S),Math.abs(r.P)),e4:eq(N(Math.abs(r.P))/N(p.C)*100,Math.abs(r.pc))});
    out.push(S_(r.k==='p'?'profit':'loss',v));
    out.push(S_(w==='profit'?'pctP':'pctL',v)); }
  out.push(ex.id==='festival'&&p.M>p.C?(r.k==='l'?S_('tryFestL',v):S_('tryFestP',v))
    :r.k==='l'?S_('tryL'):S_('tryP'));
  return out; },
talk(p,r,ex){
  const t1=p.d>0?tx('t1d',{M:fmt(p.M),d:fmt(p.d),S:fmt(r.S),o:fmt(r.off)}):tx('t1n',{S:fmt(r.S),C:fmt(p.C)});
  const t2=tx('t2'+r.k,{S:fmt(r.S),C:fmt(p.C),P:fmt(Math.abs(r.P)),pc:fmt(Math.abs(r.pc))});
  return [t1,t2,tx('t3'),tx('t4.'+ex.id,{x:fmt(r.x25),m:fmt(r.dmax),C:fmt(p.C),h:fmt(p.C*2)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const ph=t>=999?1:(t%8)/8, g=clamp(ph/0.3,0,1), cut=clamp((ph-0.3)/0.25,0,1), br=t>=999?1:clamp((ph-0.55)/0.15,0,1);
  const big=Math.max(p.M,p.C,1), x0=250, BW=650, sc=BW/big, k=r.k;
  c.save();
  // ---- the object of this example (top right)
  const ox=760, oy=150;
  if(ex.id==='mango'){ c.fillStyle='#8d6e63'; c.fillRect(ox-90,oy-10,180,60); c.strokeStyle='#5d4037'; c.lineWidth=3; c.strokeRect(ox-90,oy-10,180,60);
    for(let i=0;i<7;i++){ const mx=ox-75+i*25, my=oy-18+Math.sin(t*3+i)*3; c.fillStyle=i%2?'#ffb300':'#ff8f00'; c.beginPath(); c.ellipse(mx,my,13,10,0.4,0,7); c.fill(); c.fillStyle='#43a047'; c.fillRect(mx+6,my-12,4,6); } }
  else if(ex.id==='festival'){ for(let i=0;i<9;i++){ const lx=ox-110+i*27, on=((Math.floor(t*3)+i)%3)!==0||t>=999; c.fillStyle=on?['#ff5252','#ffd740','#69f0ae'][i%3]:'#555'; c.beginPath(); c.arc(lx,oy-60+Math.sin(i)*6,6,0,7); c.fill(); }
    c.fillStyle='#ffca28'; c.beginPath(); c.moveTo(ox-70,oy-30); c.lineTo(ox+60,oy-30); c.lineTo(ox+90,oy+5); c.lineTo(ox+60,oy+40); c.lineTo(ox-70,oy+40); c.closePath(); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ox+60,oy+5,7,0,7); c.fill(); c.fillStyle='#c62828'; c.font='900 26px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('−'+fmt(p.d)+' %',ox-5,oy+5); }
  else if(ex.id==='bike'){ const a=t*2.5, bx=ox+Math.sin(t)*10, wy=oy+25;
    [bx-50,bx+50].forEach(wx=>{ c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.arc(wx,wy,30,0,7); c.stroke(); c.lineWidth=1.5; for(let s=0;s<4;s++){ c.beginPath(); c.moveTo(wx,wy); c.lineTo(wx+30*Math.cos(a+s*Math.PI/4),wy+30*Math.sin(a+s*Math.PI/4)); c.stroke(); } });
    c.strokeStyle='#e53935'; c.lineWidth=5; c.beginPath(); c.moveTo(bx-50,wy); c.lineTo(bx-10,wy-40); c.lineTo(bx+35,wy-40); c.lineTo(bx+50,wy); c.moveTo(bx-10,wy-40); c.lineTo(bx,wy); c.lineTo(bx+35,wy-40); c.stroke();
    c.beginPath(); c.moveTo(bx-18,wy-52); c.lineTo(bx-2,wy-52); c.moveTo(bx+35,wy-40); c.lineTo(bx+40,wy-58); c.stroke(); }
  else { c.fillStyle='#1e88e5'; c.fillRect(ox-100,oy-5,200,55); c.fillStyle='#fff'; for(let i=0;i<5;i++){ c.fillStyle=i%2?'#fff':'#ef5350'; c.beginPath(); c.moveTo(ox-100+i*40,oy-45); c.lineTo(ox-60+i*40,oy-45); c.lineTo(ox-80+i*40,oy-20+Math.sin(t*4+i)*3); c.closePath(); c.fill(); }
    for(let i=0;i<4;i++){ const gx=ox-70+i*45; c.fillStyle='rgba(255,235,59,0.85)'; c.fillRect(gx-10,oy-2,20,26); c.strokeStyle='#fff'; c.lineWidth=2; c.strokeRect(gx-10,oy-2,20,26); } }
  // ---- bars: marked price (with the discount cut off), selling price, cost price
  const rows=[]; if(p.d>0) rows.push('m'); rows.push('s','c');
  const y0=p.d>0?250:290, gap=82;
  rows.forEach((w,i)=>{ const y=y0+i*gap, v=w==='m'?p.M:w==='s'?r.S:p.C, bw=Math.max(2,v*sc*g);
    const col=w==='c'?'#7e57c2':w==='m'?'#90a4ae':(k==='l'?THEME.force:THEME.good);
    c.fillStyle=col; rr(c,x0,y-20,bw,40,6); c.fill();
    if(w==='m'&&cut>0){ const sw=r.S*sc, ow=Math.max(0,r.off*sc); c.globalAlpha=1-0.6*cut; c.fillStyle=THEME.fric; c.fillRect(x0+sw+cut*20,y-20,Math.max(0,ow*g),40); c.globalAlpha=1;
      if(ow>30) label(c,tx('c.off'),Math.min(x0+sw+ow/2+cut*20,900),y,THEME.fric,14); }
    label(c,w==='m'?tx('c.mp'):w==='s'?tx('c.sp'):tx('c.cp'),x0-10,y,THEME.ink,15,'right');
    label(c,fmt(v),Math.min(x0+bw+10,930),y,THEME.gold,16,'left'); });
  // ---- the gap between SP and CP: profit or loss
  const ys=y0+rows.indexOf('s')*gap, yc=ys+gap, xs=x0+r.S*sc, xc=x0+p.C*sc;
  c.globalAlpha=br; c.strokeStyle=k==='l'?THEME.force:THEME.good; c.lineWidth=3; c.setLineDash([6,5]);
  c.beginPath(); c.moveTo(xs,ys+20); c.lineTo(xs,yc+28); c.moveTo(xc,yc-20); c.lineTo(xc,yc+28); c.stroke(); c.setLineDash([]); c.globalAlpha=1;
  const msg=k==='e'?tx('c.e'):tx('c.'+k,{v:fmt(Math.abs(r.P)),pc:fmt(Math.abs(r.pc))});
  label(c,msg,clamp((xs+xc)/2,200,760),yc+52,k==='l'?THEME.force:k==='p'?THEME.good:THEME.gold,17);
  const L=[];
  if(p.d>0) L.push(`SP = ${fmt(p.M)} × (1 − ${fmt(p.d)}/100) = ${fmt(r.S)}`); else L.push(`SP = ${fmt(r.S)},  CP = ${fmt(p.C)}`);
  L.push(`SP − CP = ${fmt(r.S)} − ${fmt(p.C)} = ${fmt(r.P)}`, `${fmt(r.P)} ÷ ${fmt(p.C)} × 100 = ${fmt(r.pc)} %`);
  readout(c,L,20,20);
  c.restore();
},
problems(p,r,ex){
  const k=r.k, st=[];
  if(p.d>0) st.push(`SP = ${fmt(p.M)} × (1 − ${fmt(p.d)}/100) = ${fmt(r.S)}`); else st.push(`SP = ${fmt(r.S)}`);
  st.push(`SP − CP = ${fmt(r.S)} − ${fmt(p.C)} = ${fmt(r.P)}`);
  if(k!=='e') st.push(`${fmt(Math.abs(r.P))} ÷ ${fmt(p.C)} × 100 = ${fmt(Math.abs(r.pc))} %`);
  const cur={from:true,q:tx(p.d>0?'q1d':'q1n',{C:fmt(p.C),M:fmt(p.M),d:fmt(p.d)}),steps:st,ans:tx('a'+k,{v:fmt(Math.abs(r.P)),pc:fmt(Math.abs(r.pc))})};
  const c2=pick([40,50,60,80]), g2=pick([10,20,25,50]), s2=c2*(1+g2/100), n2=pick([20,25,40,50]);
  const q2={q:tx('q2',{n:n2,c:c2,s:fmt(s2)}),steps:[tx('s2a',{n:n2,c:c2,s:fmt(s2),C:fmt(n2*c2),S:fmt(n2*s2)}),`${fmt(n2*s2-n2*c2)} ÷ ${fmt(n2*c2)} × 100 = ${g2} %`],ans:tx('ap',{v:fmt(n2*s2-n2*c2),pc:g2})};
  const c3=pick([2000,2500,3000,4000,5000]), l3=pick([10,15,20,25]), s3=c3*(1-l3/100);
  const q3={q:tx('q3',{c:c3,l:l3}),steps:[tx('s3a',{c:c3,l:l3,v:fmt(c3*l3/100)}),`SP = ${c3} − ${fmt(c3*l3/100)} = ${fmt(s3)}`],ans:`SP = ${fmt(s3)}`};
  const m4=pick([1200,2400,3000,6000]), d4=pick([10,20,25]), g4=pick([20,25,50]), s4=m4*(1-d4/100), c4=s4/(1+g4/100);
  const q4={q:tx('q4',{m:m4,d:d4,g:g4}),steps:[`SP = ${m4} × (1 − ${d4}/100) = ${fmt(s4)}`,`CP × (1 + ${g4}/100) = ${fmt(s4)}`,`CP = ${fmt(s4)} ÷ ${fmt(1+g4/100)} = ${fmt(c4)}`],ans:`CP = ${fmt(c4)}`};
  return [cur,q2,q3,q4]; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase(), got={};
  let s=low.replace(/[,;:]/g,'|'); (K.split||[]).forEach(w=>{ s=s.split(' '+w+' ').join(' '+'|'.repeat(w.length)+' '); });
  const clause=at=>{ const a=s.lastIndexOf('|',at)+1, e=s.indexOf('|',at); return low.slice(a,e<0?low.length:e); };
  const pctAt=n=>{ const aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trimStart(); const pre=low.slice(Math.max(0,n.at-12),n.at);
    return aft.startsWith('%')||(K.pct||[]).some(w=>aft.startsWith(w))||(K.pctb||[]).some(w=>pre.trimEnd().endsWith(w)); };
  const ind=/[\u0900-\u0CFF]/.test(low), ends=nums.map(n=>n.at+String(low.slice(n.at).match(/^-?\d+(?:\.\d+)?/)||'').length);
  const cat=txt=>x.has(txt,K.mark)?'m':x.has(txt,K.sell)?'s':x.has(txt,K.cost)?'c':null;
  let C=null,M=null,S=null,d=null,gp=null,lp=null; const bare=[];
  nums.forEach((n,i)=>{ const cl=clause(n.at);
    if(pctAt(n)){ n.kind='used';
      if(x.has(cl,K.disc)) d=n.v; else if(x.has(cl,K.lossw)) lp=n.v; else if(x.has(cl,K.gain)) gp=n.v; else if(d==null) d=n.v; return; }
    const a=s.lastIndexOf('|',n.at)+1, e0=s.indexOf('|',n.at), e=e0<0?low.length:e0;
    const bef=low.slice(Math.max(a,i>0?ends[i-1]:0),n.at), aft=low.slice(ends[i],Math.min(e,i+1<nums.length?nums[i+1].at:low.length));
    const w=ind?(cat(aft)||cat(bef)):(cat(bef)||cat(aft));
    if(w==='m'){ n.kind='used'; M=n.v; return; } if(w==='c'){ n.kind='used'; C=n.v; return; } if(w==='s'){ n.kind='used'; S=n.v; return; }
    bare.push(n); });
  bare.forEach(n=>{ if(C==null){ C=n.v; n.kind='used'; } else if(S==null&&M==null){ S=n.v; n.kind='used'; } });
  if(C!=null) setP('C',C);
  if(M!=null){ setP('M',M); setP('d',d||0); }
  else if(S!=null){ setP('M',S); setP('d',0); }
  else if(C!=null&&(gp!=null||lp!=null)){ const v=C*(1+(gp!=null?gp:-lp)/100); setP('M',v,tx('und.sp',{v:fmt(v)})); setP('d',0); }
  else if(d!=null) setP('d',d); },
tests:[
  ["en","a shopkeeper buys a crate of mangoes for 1200 and sells it for 1500: profit percent?","mango",{"C":1200,"M":1500,"d":0}],
  ["en","festival sale: marked price 1000, discount 20 %, cost price 600","festival",{"C":600,"M":1000,"d":20}],
  ["en","bought a bicycle for 4000 and sold it for 3200, find the loss percent","bike",{"C":4000,"M":3200,"d":0}],
  ["en","school fair stall: ingredients cost 500, sales came to 800","fair",{"C":500,"M":800,"d":0}],
  ["en","second-hand bike: cost price 2000, sold at a loss of 15 %","bike",{"C":2000,"M":1700,"d":0}],
  ["es","un frutero compra una caja de mangos por 1200 y la vende por 1500","mango",{"C":1200,"M":1500,"d":0}],
  ["es","rebajas de fiesta: precio marcado 1000, descuento del 25 %, precio de costo 600","festival",{"C":600,"M":1000,"d":25}],
  ["hi","दुकानदार ने आम की पेटी 1200 में खरीदी और 1500 में बेची, लाभ प्रतिशत?","mango",{"C":1200,"M":1500,"d":0}],
  ["hi","साइकिल 4000 में खरीदी और 3200 में बेची, हानि प्रतिशत","bike",{"C":4000,"M":3200,"d":0}],
  ["te","పండుగ సేల్: ప్రకటన వెల 1000, రాయితీ 20 శాతం, కొన్న వెల 600","festival",{"C":600,"M":1000,"d":20}],
  ["te","సైకిల్‌ను 4000కు కొని 3200కు అమ్మాడు, నష్ట శాతం ఎంత","bike",{"C":4000,"M":3200,"d":0}],
  ["ta","பள்ளிச் சந்தை கடை: அடக்க விலை 500, விற்பனை விலை 800","fair",{"C":500,"M":800,"d":0}],
  ["ta","மாம்பழக் கூடை 1200க்கு வாங்கி 1500க்கு விற்றார்","mango",{"C":1200,"M":1500,"d":0}],
  ["kn","ಹಬ್ಬದ ಮಾರಾಟ: ಗುರುತು ಬೆಲೆ 1000, ರಿಯಾಯಿತಿ 20 %, ಕೊಂಡ ಬೆಲೆ 600","festival",{"C":600,"M":1000,"d":20}],
  ["kn","ಶಾಲಾ ಮೇಳದ ಮಳಿಗೆ: ಖರ್ಚು 500, ಮಾರಾಟ 800","fair",{"C":500,"M":800,"d":0}]
],
i18n:{
 en:{
  "sw.mango0":"A shopkeeper paid {C} for a crate of mangoes and sells them for {S}.","sw.mangoD":"A shopkeeper paid {C} for a crate of mangoes and sells them for a tag price of {M}, with a {d}% discount (money taken off the tag price).","sw.festival0":"A shop's cost for a gift is {C}. Its tag price (marked price) is {M} with no sale discount.","sw.festivalD":"A shop's cost for a gift is {C}. Its tag price (marked price) is {M}, and the festival sale takes {d}% off it.","sw.bike0":"You bought a bicycle for {C} and resell it for {S}.","sw.bikeD":"You bought a bicycle for {C} and resell it at a tag price of {M}, with a {d}% discount (money taken off the tag price).","sw.fair0":"A school fair stall spent {C} on ingredients and took in {S} from sales.","sw.fairD":"A school fair stall spent {C} on ingredients and took in {M} before a {d}% discount from sales.","sw.idea":"The <b>cost price</b> is what you paid; the selling price is what you get. Sell for more and you make a <b>profit</b>; sell for less, a loss.","sw.disc":"First the discount: {M} × {d} ÷ 100 {e1} {off} off, so the selling price is {M} − {off} {e2} <b>{S}</b>.","sw.even":"Selling price {S} and cost price {C} are equal, so there is <b>no profit and no loss</b>: you just get your money back.","sw.profit":"{S} − {C} {e3} <b>{P}</b>. The selling price is bigger, so this is a <b>profit</b> of {P}.","sw.loss":"{C} − {S} {e3} <b>{P}</b>. The selling price is smaller, so this is a <b>loss</b> of {P}.","sw.pctP":"As a percent of what you paid: {P} ÷ {C} × 100 {e4} <b>{pc}%</b> profit. So {pc} gained for every 100 put in.","sw.pctL":"As a percent of what you paid: {P} ÷ {C} × 100 {e4} <b>{pc}%</b> loss. So {pc} lost for every 100 put in.","sw.tryFestL":"Try it: lower the discount slider below {dmax}% and watch the red selling-price bar turn green as it passes the purple cost bar.","sw.tryFestP":"Try it: raise the discount slider past {dmax}% and watch the green selling-price bar turn red as it drops below the purple cost bar.","sw.tryL":"Try it: move the MP (price) slider up past the purple cost bar and watch the red selling-price bar turn green for a profit.","sw.tryP":"Try it: move the MP (price) slider below the purple cost bar and watch the green selling-price bar turn red for a loss.",
  "name":"Profit, Loss & Discount",
  "fsub":"CP = cost price, SP = selling price, MP = marked price; SP = MP × (1 − discount/100); profit or loss % is always worked out on the CP",
  "idea":"If you sell for more than it cost you, you make a profit; if for less, a loss. The percent is the profit or loss for every 100 of cost price.",
  "p.C":"CP: cost price","p.M":"MP: marked price (or selling price)","p.d":"discount",
  "ex.mango":"🥭 Shopkeeper selling mangoes","ex.festival":"🎉 Festival sale discount","ex.bike":"🚲 Reselling a bicycle","ex.fair":"🍋 School fair stall",
  "mango.lc":"paid for the crate","mango.ls":"sold for","festival.lc":"shop's cost","festival.ls":"price after discount",
  "bike.lc":"bought for","bike.ls":"resold for","fair.lc":"spent on ingredients","fair.ls":"money from sales",
  "v.mp":"marked price","v.off":"discount","v.p":"profit","v.l":"loss","v.e":"profit or loss","v.pcp":"profit %","v.pcl":"loss %",
  "t1d":"Discount: {d} % of {M} is {o}, so the selling price is {M} × (1 − {d}/100) = {S}.",
  "t1n":"Cost price {C}, selling price {S}: compare the two bars.",
  "t2p":"SP is bigger: profit = {S} − {C} = {P}, that is {pc} % of the cost.",
  "t2l":"SP is smaller: loss = {C} − {S} = {P}, that is {pc} % of the cost.",
  "t2e":"SP = CP = {C}: no profit, no loss.",
  "t3":"Ask: why do we divide by the cost price and not the selling price? (The percent tells what happened to the money put in.)",
  "t4.mango":"Ask: what should the mangoes sell for to make 25 % profit? (CP × 1.25 = {x})",
  "t4.festival":"Ask: how big a discount can the shop give before it makes a loss? (up to {m} % here)",
  "t4.bike":"Real life: used things usually sell at a loss. To double the money it would need to sell for {h}.",
  "t4.fair":"Ask: if the stall had taken in {h}, twice the cost {C}, what would the profit % be? (100 %)",
  "q1d":"On the board: cost price {C}, marked price {M}, discount {d} %. Find the selling price and the profit or loss percent.",
  "q1n":"On the board: cost price {C}, selling price {M}. Find the profit or loss and the percent.",
  "q2":"A shopkeeper buys {n} kg of mangoes at {c} a kg and sells them at {s} a kg. Find the profit percent.",
  "s2a":"CP = {n} × {c} = {C},  SP = {n} × {s} = {S}",
  "q3":"A bicycle bought for {c} is sold at a loss of {l} %. Find the selling price.",
  "s3a":"Loss = {l} % of {c} = {v}",
  "q4":"A shop marks an item at {m}, gives a discount of {d} % and still makes a profit of {g} %. Find the cost price.",
  "ap":"profit {v} ({pc} %)","al":"loss {v} ({pc} %)","ae":"no profit, no loss",
  "und.sp":"selling price = {v}",
  "c.cp":"cost price","c.sp":"selling price","c.mp":"marked price","c.off":"discount",
  "c.p":"profit {v} = {pc} %","c.l":"loss {v} = {pc} %","c.e":"no profit, no loss"
 },
 es:{
  "sw.mango0":"Un frutero pagó {C} por una caja de mangos y los vende por {S}.","sw.mangoD":"Un frutero pagó {C} por una caja de mangos y los vende con un precio de etiqueta de {M}, con un {d}% de descuento (dinero que se quita del precio de etiqueta).","sw.festival0":"A una tienda un regalo le cuesta {C}. Su precio de etiqueta (precio marcado) es {M}, sin descuento de rebajas.","sw.festivalD":"A una tienda un regalo le cuesta {C}. Su precio de etiqueta (precio marcado) es {M}, y las rebajas de fiesta le quitan un {d}%.","sw.bike0":"Compraste una bicicleta por {C} y la revendes por {S}.","sw.bikeD":"Compraste una bicicleta por {C} y la revendes con un precio de etiqueta de {M}, con un {d}% de descuento (dinero que se quita del precio de etiqueta).","sw.fair0":"Un puesto de la feria escolar gastó {C} en ingredientes y recaudó {S} en ventas.","sw.fairD":"Un puesto de la feria escolar gastó {C} en ingredientes y recaudó {M} en ventas antes de un {d}% de descuento.","sw.idea":"El <b>precio de costo</b> es lo que pagaste; el precio de venta es lo que recibes. Si vendes por más, tienes <b>ganancia</b>; si vendes por menos, pérdida.","sw.disc":"Primero el descuento: {M} × {d} ÷ 100 {e1} {off} menos, así que el precio de venta es {M} − {off} {e2} <b>{S}</b>.","sw.even":"El precio de venta {S} y el precio de costo {C} son iguales, así que <b>no hay ganancia ni pérdida</b>: solo recuperas tu dinero.","sw.profit":"{S} − {C} {e3} <b>{P}</b>. El precio de venta es mayor, así que es una <b>ganancia</b> de {P}.","sw.loss":"{C} − {S} {e3} <b>{P}</b>. El precio de venta es menor, así que es una <b>pérdida</b> de {P}.","sw.pctP":"Como porcentaje de lo que pagaste: {P} ÷ {C} × 100 {e4} <b>{pc}%</b> de ganancia. O sea, se ganan {pc} por cada 100 invertidos.","sw.pctL":"Como porcentaje de lo que pagaste: {P} ÷ {C} × 100 {e4} <b>{pc}%</b> de pérdida. O sea, se pierden {pc} por cada 100 invertidos.","sw.tryFestL":"Pruébalo: baja el control del descuento por debajo de {dmax}% y mira cómo la barra roja del precio de venta se vuelve verde al pasar la barra morada del costo.","sw.tryFestP":"Pruébalo: sube el control del descuento por encima de {dmax}% y mira cómo la barra verde del precio de venta se vuelve roja al bajar de la barra morada del costo.","sw.tryL":"Pruébalo: sube el control MP (precio) por encima de la barra morada del costo y mira cómo la barra roja del precio de venta se vuelve verde: ganancia.","sw.tryP":"Pruébalo: baja el control MP (precio) por debajo de la barra morada del costo y mira cómo la barra verde del precio de venta se vuelve roja: pérdida.",
  "name":"Ganancia, pérdida y descuento",
  "fsub":"PC = precio de costo (CP), PV = precio de venta (SP), PM = precio marcado (MP); SP = MP × (1 − descuento/100); el % de ganancia o pérdida siempre se calcula sobre el CP",
  "idea":"Si vendes por más de lo que te costó, ganas; si vendes por menos, pierdes. El porcentaje es la ganancia o pérdida por cada 100 del precio de costo.",
  "p.C":"CP: precio de costo","p.M":"MP: precio marcado (o de venta)","p.d":"descuento",
  "ex.mango":"🥭 Frutero que vende mangos","ex.festival":"🎉 Descuento en rebajas de fiesta","ex.bike":"🚲 Revender una bicicleta","ex.fair":"🍋 Puesto en la feria escolar",
  "mango.lc":"pagó por la caja","mango.ls":"la vendió por","festival.lc":"costo de la tienda","festival.ls":"precio con descuento",
  "bike.lc":"la compró por","bike.ls":"la revendió por","fair.lc":"gasto en ingredientes","fair.ls":"dinero de las ventas",
  "v.mp":"precio marcado","v.off":"descuento","v.p":"ganancia","v.l":"pérdida","v.e":"ganancia o pérdida","v.pcp":"% de ganancia","v.pcl":"% de pérdida",
  "t1d":"Descuento: el {d} % de {M} es {o}, así que el precio de venta es {M} × (1 − {d}/100) = {S}.",
  "t1n":"Precio de costo {C}, precio de venta {S}: compara las dos barras.",
  "t2p":"El precio de venta es mayor: ganancia = {S} − {C} = {P}, es decir, el {pc} % del costo.",
  "t2l":"El precio de venta es menor: pérdida = {C} − {S} = {P}, es decir, el {pc} % del costo.",
  "t2e":"Precio de venta = precio de costo = {C}: ni se gana ni se pierde.",
  "t3":"Pregunta: ¿por qué dividimos entre el precio de costo y no entre el de venta? (El porcentaje dice qué pasó con el dinero invertido.)",
  "t4.mango":"Pregunta: ¿a cuánto debe vender los mangos para ganar un 25 %? (CP × 1.25 = {x})",
  "t4.festival":"Pregunta: ¿cuánto descuento puede dar la tienda antes de perder? (hasta el {m} % aquí)",
  "t4.bike":"En la vida real: lo usado suele venderse con pérdida. Para duplicar el dinero tendría que venderse por {h}.",
  "t4.fair":"Pregunta: si el puesto hubiera recaudado {h}, el doble del costo {C}, ¿cuál sería el % de ganancia? (100 %)",
  "q1d":"En la pizarra: precio de costo {C}, precio marcado {M}, descuento del {d} %. Halla el precio de venta y el porcentaje de ganancia o pérdida.",
  "q1n":"En la pizarra: precio de costo {C}, precio de venta {M}. Halla la ganancia o pérdida y su porcentaje.",
  "q2":"Un frutero compra {n} kg de mangos a {c} el kg y los vende a {s} el kg. Halla el porcentaje de ganancia.",
  "s2a":"CP = {n} × {c} = {C},  SP = {n} × {s} = {S}",
  "q3":"Una bicicleta comprada por {c} se vende con una pérdida del {l} %. Halla el precio de venta.",
  "s3a":"Pérdida = {l} % de {c} = {v}",
  "q4":"Una tienda marca un artículo en {m}, hace un descuento del {d} % y aun así gana un {g} %. Halla el precio de costo.",
  "ap":"ganancia de {v} ({pc} %)","al":"pérdida de {v} ({pc} %)","ae":"ni ganancia ni pérdida",
  "und.sp":"precio de venta = {v}",
  "c.cp":"precio de costo","c.sp":"precio de venta","c.mp":"precio marcado","c.off":"descuento",
  "c.p":"ganancia {v} = {pc} %","c.l":"pérdida {v} = {pc} %","c.e":"ni ganancia ni pérdida"
 },
 hi:{
  "sw.mango0":"एक दुकानदार ने आमों की एक पेटी {C} में खरीदी और उन्हें {S} में बेचता है।","sw.mangoD":"एक दुकानदार ने आमों की एक पेटी {C} में खरीदी और उन पर अंकित मूल्य {M} लिखा है, साथ में {d}% बट्टा (अंकित मूल्य में से घटाई गई रकम)।","sw.festival0":"एक दुकान को एक उपहार {C} में पड़ता है। उसका अंकित मूल्य {M} है, सेल में कोई छूट नहीं।","sw.festivalD":"एक दुकान को एक उपहार {C} में पड़ता है। उसका अंकित मूल्य {M} है, और त्योहार की सेल उसमें से {d}% घटा देती है।","sw.bike0":"आपने एक साइकिल {C} में खरीदी और उसे {S} में दोबारा बेचते हैं।","sw.bikeD":"आपने एक साइकिल {C} में खरीदी और उसे {M} के अंकित मूल्य पर दोबारा बेचते हैं, साथ में {d}% बट्टा (अंकित मूल्य में से घटाई गई रकम)।","sw.fair0":"स्कूल मेले के एक स्टॉल ने सामग्री पर {C} खर्च किए और बिक्री से {S} कमाए।","sw.fairD":"स्कूल मेले के एक स्टॉल ने सामग्री पर {C} खर्च किए और बिक्री से {d}% बट्टे से पहले {M} कमाए।","sw.idea":"<b>क्रय मूल्य</b> वह है जो आपने चुकाया; विक्रय मूल्य वह है जो आपको मिलता है। ज़्यादा में बेचें तो <b>लाभ</b>; कम में बेचें तो हानि।","sw.disc":"पहले बट्टा: {M} × {d} ÷ 100 {e1} {off} कम, इसलिए विक्रय मूल्य {M} − {off} {e2} <b>{S}</b>।","sw.even":"विक्रय मूल्य {S} और क्रय मूल्य {C} बराबर हैं, इसलिए <b>न लाभ, न हानि</b>: आपको बस आपका पैसा वापस मिलता है।","sw.profit":"{S} − {C} {e3} <b>{P}</b>। विक्रय मूल्य बड़ा है, इसलिए यह {P} का <b>लाभ</b> है।","sw.loss":"{C} − {S} {e3} <b>{P}</b>। विक्रय मूल्य छोटा है, इसलिए यह {P} की <b>हानि</b> है।","sw.pctP":"चुकाई गई रकम के प्रतिशत में: {P} ÷ {C} × 100 {e4} <b>{pc}%</b> लाभ। यानी हर 100 लगाने पर {pc} का फ़ायदा।","sw.pctL":"चुकाई गई रकम के प्रतिशत में: {P} ÷ {C} × 100 {e4} <b>{pc}%</b> हानि। यानी हर 100 लगाने पर {pc} का नुकसान।","sw.tryFestL":"करके देखिए: बट्टे का स्लाइडर {dmax}% से नीचे लाइए और देखिए कि लाल विक्रय-मूल्य पट्टी बैंगनी लागत पट्टी को पार करते ही हरी हो जाती है।","sw.tryFestP":"करके देखिए: बट्टे का स्लाइडर {dmax}% से ऊपर ले जाइए और देखिए कि हरी विक्रय-मूल्य पट्टी बैंगनी लागत पट्टी से नीचे जाते ही लाल हो जाती है।","sw.tryL":"करके देखिए: MP (मूल्य) स्लाइडर को बैंगनी लागत पट्टी से ऊपर ले जाइए और देखिए कि लाल विक्रय-मूल्य पट्टी लाभ में हरी हो जाती है।","sw.tryP":"करके देखिए: MP (मूल्य) स्लाइडर को बैंगनी लागत पट्टी से नीचे लाइए और देखिए कि हरी विक्रय-मूल्य पट्टी हानि में लाल हो जाती है।",
  "name":"लाभ, हानि और बट्टा",
  "fsub":"CP = क्रय मूल्य, SP = विक्रय मूल्य, MP = अंकित मूल्य; SP = MP × (1 − बट्टा/100); लाभ या हानि प्रतिशत हमेशा क्रय मूल्य पर निकाला जाता है",
  "idea":"लागत से अधिक में बेचने पर लाभ होता है, कम में बेचने पर हानि। प्रतिशत बताता है कि हर 100 क्रय मूल्य पर कितना लाभ या हानि हुई।",
  "p.C":"CP: क्रय मूल्य","p.M":"MP: अंकित मूल्य (या विक्रय मूल्य)","p.d":"बट्टा (छूट)",
  "ex.mango":"🥭 आम बेचता दुकानदार","ex.festival":"🎉 त्योहार की सेल में छूट","ex.bike":"🚲 पुरानी साइकिल बेचना","ex.fair":"🍋 स्कूल मेले का स्टॉल",
  "mango.lc":"पेटी का क्रय मूल्य","mango.ls":"बेचने का मूल्य","festival.lc":"दुकान की लागत","festival.ls":"छूट के बाद मूल्य",
  "bike.lc":"खरीदी गई","bike.ls":"दोबारा बेची गई","fair.lc":"सामग्री पर खर्च","fair.ls":"बिक्री से आय",
  "v.mp":"अंकित मूल्य","v.off":"बट्टा","v.p":"लाभ","v.l":"हानि","v.e":"लाभ या हानि","v.pcp":"लाभ %","v.pcl":"हानि %",
  "t1d":"बट्टा: {M} का {d} % = {o}, इसलिए विक्रय मूल्य = {M} × (1 − {d}/100) = {S}।",
  "t1n":"क्रय मूल्य {C}, विक्रय मूल्य {S}: दोनों पट्टियों की तुलना कीजिए।",
  "t2p":"विक्रय मूल्य बड़ा है: लाभ = {S} − {C} = {P}, यानी लागत का {pc} %।",
  "t2l":"विक्रय मूल्य छोटा है: हानि = {C} − {S} = {P}, यानी लागत का {pc} %।",
  "t2e":"विक्रय मूल्य = क्रय मूल्य = {C}: न लाभ, न हानि।",
  "t3":"पूछिए: हम क्रय मूल्य से भाग क्यों देते हैं, विक्रय मूल्य से क्यों नहीं? (प्रतिशत बताता है कि लगाए गए पैसे का क्या हुआ।)",
  "t4.mango":"पूछिए: 25 % लाभ के लिए आम कितने में बेचने चाहिए? (CP × 1.25 = {x})",
  "t4.festival":"पूछिए: हानि शुरू होने से पहले दुकान कितना बट्टा दे सकती है? (यहाँ {m} % तक)",
  "t4.bike":"वास्तविक जीवन: पुरानी चीज़ें प्रायः हानि पर बिकती हैं। पैसा दोगुना करने के लिए इसे {h} में बेचना पड़ता।",
  "t4.fair":"पूछिए: अगर स्टॉल की आय {h} होती, यानी लागत {C} की दोगुनी, तो लाभ प्रतिशत कितना होता? (100 %)",
  "q1d":"बोर्ड पर: क्रय मूल्य {C}, अंकित मूल्य {M}, बट्टा {d} %। विक्रय मूल्य और लाभ या हानि प्रतिशत ज्ञात कीजिए।",
  "q1n":"बोर्ड पर: क्रय मूल्य {C}, विक्रय मूल्य {M}। लाभ या हानि और उसका प्रतिशत ज्ञात कीजिए।",
  "q2":"एक दुकानदार {n} किलो आम {c} प्रति किलो की दर से खरीदकर {s} प्रति किलो बेचता है। लाभ प्रतिशत ज्ञात कीजिए।",
  "s2a":"CP = {n} × {c} = {C},  SP = {n} × {s} = {S}",
  "q3":"{c} में खरीदी गई साइकिल {l} % हानि पर बेची गई। विक्रय मूल्य ज्ञात कीजिए।",
  "s3a":"हानि = {c} का {l} % = {v}",
  "q4":"एक दुकान किसी वस्तु पर {m} अंकित करती है, {d} % बट्टा देती है और फिर भी {g} % लाभ कमाती है। क्रय मूल्य ज्ञात कीजिए।",
  "ap":"लाभ {v} ({pc} %)","al":"हानि {v} ({pc} %)","ae":"न लाभ, न हानि",
  "und.sp":"विक्रय मूल्य = {v}",
  "c.cp":"क्रय मूल्य","c.sp":"विक्रय मूल्य","c.mp":"अंकित मूल्य","c.off":"बट्टा",
  "c.p":"लाभ {v} = {pc} %","c.l":"हानि {v} = {pc} %","c.e":"न लाभ, न हानि"
 },
 te:{
  "sw.mango0":"ఒక దుకాణదారు మామిడి పండ్ల పెట్టెను కొన్న వెల {C}. అతను వాటిని అమ్మే వెల {S}.","sw.mangoD":"ఒక దుకాణదారు మామిడి పండ్ల పెట్టెను కొన్న వెల {C}. వాటిపై ప్రకటన వెల {M}, దానితో పాటు {d}% రాయితీ (ప్రకటన వెల నుంచి తగ్గించే డబ్బు).","sw.festival0":"ఒక దుకాణానికి ఒక బహుమతి ఖర్చు {C}. దాని ప్రకటన వెల {M}, సేల్ రాయితీ ఏమీ లేదు.","sw.festivalD":"ఒక దుకాణానికి ఒక బహుమతి ఖర్చు {C}. దాని ప్రకటన వెల {M}, పండుగ సేల్ దాని నుంచి {d}% తగ్గిస్తుంది.","sw.bike0":"మీరు ఒక సైకిల్ కొన్న వెల {C}. మళ్లీ అమ్మే వెల {S}.","sw.bikeD":"మీరు ఒక సైకిల్ కొన్న వెల {C}. మళ్లీ అమ్మేటప్పుడు ప్రకటన వెల {M}, దానితో పాటు {d}% రాయితీ (ప్రకటన వెల నుంచి తగ్గించే డబ్బు).","sw.fair0":"పాఠశాల మేళాలో ఒక స్టాల్ సరుకులపై ఖర్చు చేసింది: {C}. అమ్మకాల ద్వారా వచ్చింది: {S}.","sw.fairD":"పాఠశాల మేళాలో ఒక స్టాల్ సరుకులపై ఖర్చు చేసింది: {C}. {d}% రాయితీకి ముందు అమ్మకాల విలువ: {M}.","sw.idea":"<b>కొన్న వెల</b> అంటే మీరు చెల్లించింది; అమ్మిన వెల అంటే మీకు వచ్చేది. ఎక్కువకు అమ్మితే <b>లాభం</b>; తక్కువకు అమ్మితే నష్టం.","sw.disc":"ముందు రాయితీ: {M} × {d} ÷ 100 {e1} {off} తగ్గుతుంది, కాబట్టి అమ్మిన వెల {M} − {off} {e2} <b>{S}</b>.","sw.even":"అమ్మిన వెల {S}, కొన్న వెల {C} సమానం, కాబట్టి <b>లాభమూ లేదు, నష్టమూ లేదు</b>: మీ డబ్బు మీకు తిరిగి వస్తుంది అంతే.","sw.profit":"{S} − {C} {e3} <b>{P}</b>. అమ్మిన వెల ఎక్కువ, కాబట్టి ఇది <b>లాభం</b>: {P}.","sw.loss":"{C} − {S} {e3} <b>{P}</b>. అమ్మిన వెల తక్కువ, కాబట్టి ఇది <b>నష్టం</b>: {P}.","sw.pctP":"చెల్లించిన దానిలో శాతంగా: {P} ÷ {C} × 100 {e4} <b>{pc}%</b> లాభం. అంటే పెట్టిన ప్రతి 100 కి వచ్చిన లాభం {pc}.","sw.pctL":"చెల్లించిన దానిలో శాతంగా: {P} ÷ {C} × 100 {e4} <b>{pc}%</b> నష్టం. అంటే పెట్టిన ప్రతి 100 కి పోయిన మొత్తం {pc}.","sw.tryFestL":"ప్రయత్నించండి: రాయితీ స్లైడర్‌ను {dmax}% కంటే కిందికి తగ్గించండి; ఎరుపు అమ్మిన-వెల పట్టీ ఊదా ఖర్చు పట్టీని దాటగానే ఆకుపచ్చగా మారడం చూడండి.","sw.tryFestP":"ప్రయత్నించండి: రాయితీ స్లైడర్‌ను {dmax}% దాటి పెంచండి; ఆకుపచ్చ అమ్మిన-వెల పట్టీ ఊదా ఖర్చు పట్టీ కంటే కిందికి పడగానే ఎరుపుగా మారడం చూడండి.","sw.tryL":"ప్రయత్నించండి: MP (వెల) స్లైడర్‌ను ఊదా ఖర్చు పట్టీ దాటి పైకి జరపండి; ఎరుపు అమ్మిన-వెల పట్టీ లాభంతో ఆకుపచ్చగా మారడం చూడండి.","sw.tryP":"ప్రయత్నించండి: MP (వెల) స్లైడర్‌ను ఊదా ఖర్చు పట్టీ కంటే కిందికి జరపండి; ఆకుపచ్చ అమ్మిన-వెల పట్టీ నష్టంతో ఎరుపుగా మారడం చూడండి.",
  "name":"లాభం, నష్టం, రాయితీ",
  "fsub":"CP = కొన్న వెల, SP = అమ్మిన వెల, MP = ప్రకటన వెల; SP = MP × (1 − రాయితీ/100); లాభ లేదా నష్ట శాతం ఎప్పుడూ కొన్న వెలపైనే లెక్కిస్తాం",
  "idea":"కొన్న వెల కంటే ఎక్కువకు అమ్మితే లాభం, తక్కువకు అమ్మితే నష్టం. శాతం అంటే ప్రతి 100 కొన్న వెలకు వచ్చిన లాభం లేదా నష్టం.",
  "p.C":"CP: కొన్న వెల","p.M":"MP: ప్రకటన వెల (లేదా అమ్మిన వెల)","p.d":"రాయితీ",
  "ex.mango":"🥭 మామిడి పండ్లు అమ్మే దుకాణదారు","ex.festival":"🎉 పండుగ సేల్‌లో రాయితీ","ex.bike":"🚲 పాత సైకిల్ అమ్మకం","ex.fair":"🍋 పాఠశాల మేళాలో స్టాల్",
  "mango.lc":"బుట్ట కొన్న వెల","mango.ls":"అమ్మిన వెల","festival.lc":"దుకాణం ఖర్చు","festival.ls":"రాయితీ తర్వాత వెల",
  "bike.lc":"కొన్నది","bike.ls":"మళ్లీ అమ్మినది","fair.lc":"సామగ్రి ఖర్చు","fair.ls":"అమ్మకాల ఆదాయం",
  "v.mp":"ప్రకటన వెల","v.off":"రాయితీ","v.p":"లాభం","v.l":"నష్టం","v.e":"లాభం లేదా నష్టం","v.pcp":"లాభ %","v.pcl":"నష్ట %",
  "t1d":"రాయితీ: {M}లో {d} % = {o}, కాబట్టి అమ్మిన వెల = {M} × (1 − {d}/100) = {S}.",
  "t1n":"కొన్న వెల {C}, అమ్మిన వెల {S}: రెండు పట్టీలను పోల్చండి.",
  "t2p":"అమ్మిన వెల ఎక్కువ: లాభం = {S} − {C} = {P}, అంటే ఖర్చులో {pc} %.",
  "t2l":"అమ్మిన వెల తక్కువ: నష్టం = {C} − {S} = {P}, అంటే ఖర్చులో {pc} %.",
  "t2e":"అమ్మిన వెల = కొన్న వెల = {C}: లాభమూ లేదు, నష్టమూ లేదు.",
  "t3":"అడగండి: అమ్మిన వెలతో కాకుండా కొన్న వెలతో ఎందుకు భాగిస్తాం? (పెట్టిన డబ్బుకు ఏమైందో శాతం చెబుతుంది.)",
  "t4.mango":"అడగండి: 25 % లాభం రావాలంటే మామిడి పండ్లు ఎంతకు అమ్మాలి? (CP × 1.25 = {x})",
  "t4.festival":"అడగండి: నష్టం రాకుండా దుకాణం ఎంత రాయితీ ఇవ్వగలదు? (ఇక్కడ {m} % వరకు)",
  "t4.bike":"నిజ జీవితంలో: వాడిన వస్తువులు సాధారణంగా నష్టానికే అమ్ముడవుతాయి. డబ్బు రెట్టింపు కావాలంటే {h}కు అమ్మాలి.",
  "t4.fair":"అడగండి: స్టాల్‌కు {h} వచ్చి ఉంటే, అంటే ఖర్చు {C}కు రెట్టింపు, లాభ శాతం ఎంత? (100 %)",
  "q1d":"బోర్డుపై: కొన్న వెల {C}, ప్రకటన వెల {M}, రాయితీ {d} %. అమ్మిన వెలను, లాభ లేదా నష్ట శాతాన్ని కనుగొనండి.",
  "q1n":"బోర్డుపై: కొన్న వెల {C}, అమ్మిన వెల {M}. లాభం లేదా నష్టం, దాని శాతం కనుగొనండి.",
  "q2":"ఒక దుకాణదారు {n} కిలోల మామిడి పండ్లను కిలో {c} చొప్పున కొని కిలో {s} చొప్పున అమ్మాడు. లాభ శాతం కనుగొనండి.",
  "s2a":"CP = {n} × {c} = {C},  SP = {n} × {s} = {S}",
  "q3":"{c}కు కొన్న సైకిల్‌ను {l} % నష్టానికి అమ్మారు. అమ్మిన వెల కనుగొనండి.",
  "s3a":"నష్టం = {c}లో {l} % = {v}",
  "q4":"ఒక దుకాణం ఒక వస్తువుపై {m} ప్రకటన వెల వేసి, {d} % రాయితీ ఇచ్చినా {g} % లాభం పొందింది. కొన్న వెల కనుగొనండి.",
  "ap":"లాభం {v} ({pc} %)","al":"నష్టం {v} ({pc} %)","ae":"లాభమూ లేదు, నష్టమూ లేదు",
  "und.sp":"అమ్మిన వెల = {v}",
  "c.cp":"కొన్న వెల","c.sp":"అమ్మిన వెల","c.mp":"ప్రకటన వెల","c.off":"రాయితీ",
  "c.p":"లాభం {v} = {pc} %","c.l":"నష్టం {v} = {pc} %","c.e":"లాభం లేదు, నష్టం లేదు"
 },
 ta:{
  "sw.mango0":"ஒரு கடைக்காரர் ஒரு பெட்டி மாம்பழம் வாங்கிய விலை {C}. அவற்றை விற்கும் விலை {S}.","sw.mangoD":"ஒரு கடைக்காரர் ஒரு பெட்டி மாம்பழம் வாங்கிய விலை {C}. அவற்றின் குறித்த விலை {M}, அதனுடன் {d}% தள்ளுபடி (குறித்த விலையிலிருந்து கழிக்கப்படும் பணம்).","sw.festival0":"ஒரு கடைக்கு ஒரு பரிசுப் பொருளின் அடக்க விலை {C}. அதன் குறித்த விலை {M}, விற்பனைத் தள்ளுபடி இல்லை.","sw.festivalD":"ஒரு கடைக்கு ஒரு பரிசுப் பொருளின் அடக்க விலை {C}. அதன் குறித்த விலை {M}, பண்டிகை விற்பனை அதிலிருந்து {d}% குறைக்கிறது.","sw.bike0":"நீங்கள் ஒரு மிதிவண்டி வாங்கிய விலை {C}. மீண்டும் விற்கும் விலை {S}.","sw.bikeD":"நீங்கள் ஒரு மிதிவண்டி வாங்கிய விலை {C}. மீண்டும் விற்கும்போது குறித்த விலை {M}, அதனுடன் {d}% தள்ளுபடி (குறித்த விலையிலிருந்து கழிக்கப்படும் பணம்).","sw.fair0":"பள்ளிச் சந்தையில் ஒரு கடை பொருள்களுக்குச் செலவிட்டது: {C}. விற்பனையில் கிடைத்தது: {S}.","sw.fairD":"பள்ளிச் சந்தையில் ஒரு கடை பொருள்களுக்குச் செலவிட்டது: {C}. {d}% தள்ளுபடிக்கு முன் விற்பனை மதிப்பு: {M}.","sw.idea":"<b>அடக்க விலை</b> என்பது நீங்கள் கொடுத்தது; விற்பனை விலை என்பது உங்களுக்குக் கிடைப்பது. அதிகமாக விற்றால் <b>இலாபம்</b>; குறைவாக விற்றால் நட்டம்.","sw.disc":"முதலில் தள்ளுபடி: {M} × {d} ÷ 100 {e1} {off} குறைவு, எனவே விற்பனை விலை {M} − {off} {e2} <b>{S}</b>.","sw.even":"விற்பனை விலை {S}, அடக்க விலை {C} சமம், எனவே <b>இலாபமும் இல்லை, நட்டமும் இல்லை</b>: உங்கள் பணம் மட்டும் திரும்பக் கிடைக்கிறது.","sw.profit":"{S} − {C} {e3} <b>{P}</b>. விற்பனை விலை அதிகம், எனவே இது <b>இலாபம்</b>: {P}.","sw.loss":"{C} − {S} {e3} <b>{P}</b>. விற்பனை விலை குறைவு, எனவே இது <b>நட்டம்</b>: {P}.","sw.pctP":"நீங்கள் கொடுத்ததன் சதவீதமாக: {P} ÷ {C} × 100 {e4} <b>{pc}%</b> இலாபம். அதாவது போட்ட ஒவ்வொரு 100 க்கும் கிடைத்த இலாபம் {pc}.","sw.pctL":"நீங்கள் கொடுத்ததன் சதவீதமாக: {P} ÷ {C} × 100 {e4} <b>{pc}%</b> நட்டம். அதாவது போட்ட ஒவ்வொரு 100 க்கும் இழந்தது {pc}.","sw.tryFestL":"முயன்று பாருங்கள்: தள்ளுபடி நகர்த்தியை {dmax}% க்குக் கீழே குறையுங்கள்; சிவப்பு விற்பனை-விலைப் பட்டை ஊதா அடக்கப் பட்டையைத் தாண்டியதும் பச்சையாக மாறுவதைப் பாருங்கள்.","sw.tryFestP":"முயன்று பாருங்கள்: தள்ளுபடி நகர்த்தியை {dmax}% க்கு மேல் கூட்டுங்கள்; பச்சை விற்பனை-விலைப் பட்டை ஊதா அடக்கப் பட்டைக்குக் கீழே இறங்கியதும் சிவப்பாக மாறுவதைப் பாருங்கள்.","sw.tryL":"முயன்று பாருங்கள்: MP (விலை) நகர்த்தியை ஊதா அடக்கப் பட்டைக்கு மேலே நகர்த்துங்கள்; சிவப்பு விற்பனை-விலைப் பட்டை இலாபத்தில் பச்சையாக மாறுவதைப் பாருங்கள்.","sw.tryP":"முயன்று பாருங்கள்: MP (விலை) நகர்த்தியை ஊதா அடக்கப் பட்டைக்குக் கீழே நகர்த்துங்கள்; பச்சை விற்பனை-விலைப் பட்டை நட்டத்தில் சிவப்பாக மாறுவதைப் பாருங்கள்.",
  "name":"இலாபம், நட்டம், தள்ளுபடி",
  "fsub":"CP = அடக்க விலை, SP = விற்பனை விலை, MP = குறித்த விலை; SP = MP × (1 − தள்ளுபடி/100); இலாப அல்லது நட்ட சதவீதம் எப்போதும் அடக்க விலையின் மீதுதான்",
  "idea":"அடக்க விலையை விட அதிகமாக விற்றால் இலாபம், குறைவாக விற்றால் நட்டம். சதவீதம் என்பது ஒவ்வொரு 100 அடக்க விலைக்கும் கிடைத்த இலாபம் அல்லது நட்டம்.",
  "p.C":"CP: அடக்க விலை","p.M":"MP: குறித்த விலை (அல்லது விற்பனை விலை)","p.d":"தள்ளுபடி",
  "ex.mango":"🥭 மாம்பழம் விற்கும் கடைக்காரர்","ex.festival":"🎉 பண்டிகைத் தள்ளுபடி விற்பனை","ex.bike":"🚲 பழைய மிதிவண்டி விற்பனை","ex.fair":"🍋 பள்ளிச் சந்தைக் கடை",
  "mango.lc":"கூடையின் அடக்க விலை","mango.ls":"விற்ற விலை","festival.lc":"கடையின் அடக்கம்","festival.ls":"தள்ளுபடிக்குப் பின் விலை",
  "bike.lc":"வாங்கிய விலை","bike.ls":"மீண்டும் விற்ற விலை","fair.lc":"பொருள்களுக்குச் செலவு","fair.ls":"விற்பனை வரவு",
  "v.mp":"குறித்த விலை","v.off":"தள்ளுபடி","v.p":"இலாபம்","v.l":"நட்டம்","v.e":"இலாபம் அல்லது நட்டம்","v.pcp":"இலாப %","v.pcl":"நட்ட %",
  "t1d":"தள்ளுபடி: {M}-இல் {d} % = {o}, எனவே விற்பனை விலை = {M} × (1 − {d}/100) = {S}.",
  "t1n":"அடக்க விலை {C}, விற்பனை விலை {S}: இரண்டு பட்டைகளையும் ஒப்பிடுங்கள்.",
  "t2p":"விற்பனை விலை பெரியது: இலாபம் = {S} − {C} = {P}, அதாவது அடக்கத்தில் {pc} %.",
  "t2l":"விற்பனை விலை சிறியது: நட்டம் = {C} − {S} = {P}, அதாவது அடக்கத்தில் {pc} %.",
  "t2e":"விற்பனை விலை = அடக்க விலை = {C}: இலாபமும் இல்லை, நட்டமும் இல்லை.",
  "t3":"கேளுங்கள்: விற்பனை விலையால் அல்லாமல் அடக்க விலையால் ஏன் வகுக்கிறோம்? (போட்ட பணத்துக்கு என்ன ஆனது என்பதைச் சதவீதம் சொல்கிறது.)",
  "t4.mango":"கேளுங்கள்: 25 % இலாபம் பெற மாம்பழங்களை எவ்வளவுக்கு விற்க வேண்டும்? (CP × 1.25 = {x})",
  "t4.festival":"கேளுங்கள்: நட்டம் வராமல் கடை எவ்வளவு தள்ளுபடி தரலாம்? (இங்கே {m} % வரை)",
  "t4.bike":"நிஜ வாழ்வில்: பயன்படுத்திய பொருள்கள் பொதுவாக நட்டத்தில்தான் விற்கும். பணம் இரட்டிக்க {h}-க்கு விற்க வேண்டும்.",
  "t4.fair":"கேளுங்கள்: கடைக்கு {h} வரவு வந்திருந்தால், அதாவது அடக்கம் {C}-இன் இரு மடங்கு, இலாப சதவீதம் என்ன? (100 %)",
  "q1d":"பலகையில்: அடக்க விலை {C}, குறித்த விலை {M}, தள்ளுபடி {d} %. விற்பனை விலையையும் இலாப அல்லது நட்ட சதவீதத்தையும் காண்க.",
  "q1n":"பலகையில்: அடக்க விலை {C}, விற்பனை விலை {M}. இலாபம் அல்லது நட்டம், அதன் சதவீதம் காண்க.",
  "q2":"ஒரு கடைக்காரர் {n} கிலோ மாம்பழங்களைக் கிலோ {c} வீதம் வாங்கிக் கிலோ {s} வீதம் விற்கிறார். இலாப சதவீதம் காண்க.",
  "s2a":"CP = {n} × {c} = {C},  SP = {n} × {s} = {S}",
  "q3":"{c}-க்கு வாங்கிய மிதிவண்டி {l} % நட்டத்தில் விற்கப்பட்டது. விற்பனை விலை காண்க.",
  "s3a":"நட்டம் = {c}-இல் {l} % = {v}",
  "q4":"ஒரு கடை ஒரு பொருளுக்கு {m} எனக் குறித்து, {d} % தள்ளுபடி தந்தும் {g} % இலாபம் பெறுகிறது. அடக்க விலை காண்க.",
  "ap":"இலாபம் {v} ({pc} %)","al":"நட்டம் {v} ({pc} %)","ae":"இலாபமும் இல்லை, நட்டமும் இல்லை",
  "und.sp":"விற்பனை விலை = {v}",
  "c.cp":"அடக்க விலை","c.sp":"விற்பனை விலை","c.mp":"குறித்த விலை","c.off":"தள்ளுபடி",
  "c.p":"இலாபம் {v} = {pc} %","c.l":"நட்டம் {v} = {pc} %","c.e":"இலாபம் இல்லை, நட்டம் இல்லை"
 },
 kn:{
  "sw.mango0":"ಒಬ್ಬ ಅಂಗಡಿಯವನು ಒಂದು ಪೆಟ್ಟಿಗೆ ಮಾವಿನಹಣ್ಣು ಕೊಂಡ ಬೆಲೆ {C}. ಅವನ್ನು ಮಾರುವ ಬೆಲೆ {S}.","sw.mangoD":"ಒಬ್ಬ ಅಂಗಡಿಯವನು ಒಂದು ಪೆಟ್ಟಿಗೆ ಮಾವಿನಹಣ್ಣು ಕೊಂಡ ಬೆಲೆ {C}. ಅವುಗಳ ಗುರುತು ಬೆಲೆ {M}, ಜೊತೆಗೆ {d}% ರಿಯಾಯಿತಿ (ಗುರುತು ಬೆಲೆಯಿಂದ ಕಳೆಯುವ ಹಣ).","sw.festival0":"ಒಂದು ಅಂಗಡಿಗೆ ಒಂದು ಉಡುಗೊರೆಯ ಕೊಂಡ ಬೆಲೆ {C}. ಅದರ ಗುರುತು ಬೆಲೆ {M}, ಮಾರಾಟದ ರಿಯಾಯಿತಿ ಇಲ್ಲ.","sw.festivalD":"ಒಂದು ಅಂಗಡಿಗೆ ಒಂದು ಉಡುಗೊರೆಯ ಕೊಂಡ ಬೆಲೆ {C}. ಅದರ ಗುರುತು ಬೆಲೆ {M}, ಹಬ್ಬದ ಮಾರಾಟ ಅದರಿಂದ {d}% ಕಳೆಯುತ್ತದೆ.","sw.bike0":"ನೀವು ಒಂದು ಸೈಕಲ್ ಕೊಂಡ ಬೆಲೆ {C}. ಮತ್ತೆ ಮಾರುವ ಬೆಲೆ {S}.","sw.bikeD":"ನೀವು ಒಂದು ಸೈಕಲ್ ಕೊಂಡ ಬೆಲೆ {C}. ಮತ್ತೆ ಮಾರುವಾಗ ಗುರುತು ಬೆಲೆ {M}, ಜೊತೆಗೆ {d}% ರಿಯಾಯಿತಿ (ಗುರುತು ಬೆಲೆಯಿಂದ ಕಳೆಯುವ ಹಣ).","sw.fair0":"ಶಾಲಾ ಮೇಳದ ಒಂದು ಮಳಿಗೆ ಸಾಮಗ್ರಿಗಳಿಗೆ ಖರ್ಚು ಮಾಡಿದ್ದು: {C}. ಮಾರಾಟದಿಂದ ಬಂದದ್ದು: {S}.","sw.fairD":"ಶಾಲಾ ಮೇಳದ ಒಂದು ಮಳಿಗೆ ಸಾಮಗ್ರಿಗಳಿಗೆ ಖರ್ಚು ಮಾಡಿದ್ದು: {C}. {d}% ರಿಯಾಯಿತಿಗೆ ಮೊದಲು ಮಾರಾಟದ ಮೌಲ್ಯ: {M}.","sw.idea":"<b>ಕೊಂಡ ಬೆಲೆ</b> ಎಂದರೆ ನೀವು ಕೊಟ್ಟದ್ದು; ಮಾರಾಟ ಬೆಲೆ ಎಂದರೆ ನಿಮಗೆ ಸಿಗುವುದು. ಹೆಚ್ಚಿಗೆ ಮಾರಿದರೆ <b>ಲಾಭ</b>; ಕಡಿಮೆಗೆ ಮಾರಿದರೆ ನಷ್ಟ.","sw.disc":"ಮೊದಲು ರಿಯಾಯಿತಿ: {M} × {d} ÷ 100 {e1} {off} ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಮಾರಾಟ ಬೆಲೆ {M} − {off} {e2} <b>{S}</b>.","sw.even":"ಮಾರಾಟ ಬೆಲೆ {S} ಮತ್ತು ಕೊಂಡ ಬೆಲೆ {C} ಸಮ, ಆದ್ದರಿಂದ <b>ಲಾಭವೂ ಇಲ್ಲ, ನಷ್ಟವೂ ಇಲ್ಲ</b>: ನಿಮ್ಮ ಹಣ ಮಾತ್ರ ಹಿಂದಿರುಗುತ್ತದೆ.","sw.profit":"{S} − {C} {e3} <b>{P}</b>. ಮಾರಾಟ ಬೆಲೆ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಇದು <b>ಲಾಭ</b>: {P}.","sw.loss":"{C} − {S} {e3} <b>{P}</b>. ಮಾರಾಟ ಬೆಲೆ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಇದು <b>ನಷ್ಟ</b>: {P}.","sw.pctP":"ನೀವು ಕೊಟ್ಟದ್ದರ ಶೇಕಡಾವಾಗಿ: {P} ÷ {C} × 100 {e4} <b>{pc}%</b> ಲಾಭ. ಅಂದರೆ ಹಾಕಿದ ಪ್ರತಿ 100 ಕ್ಕೆ ಬಂದ ಲಾಭ {pc}.","sw.pctL":"ನೀವು ಕೊಟ್ಟದ್ದರ ಶೇಕಡಾವಾಗಿ: {P} ÷ {C} × 100 {e4} <b>{pc}%</b> ನಷ್ಟ. ಅಂದರೆ ಹಾಕಿದ ಪ್ರತಿ 100 ಕ್ಕೆ ಕಳೆದುಕೊಂಡದ್ದು {pc}.","sw.tryFestL":"ಪ್ರಯತ್ನಿಸಿ: ರಿಯಾಯಿತಿ ಸ್ಲೈಡರ್ ಅನ್ನು {dmax}% ಗಿಂತ ಕೆಳಗೆ ಇಳಿಸಿ; ಕೆಂಪು ಮಾರಾಟ-ಬೆಲೆ ಪಟ್ಟಿ ನೇರಳೆ ಖರ್ಚಿನ ಪಟ್ಟಿಯನ್ನು ದಾಟಿದ ಕೂಡಲೇ ಹಸಿರಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryFestP":"ಪ್ರಯತ್ನಿಸಿ: ರಿಯಾಯಿತಿ ಸ್ಲೈಡರ್ ಅನ್ನು {dmax}% ದಾಟಿ ಏರಿಸಿ; ಹಸಿರು ಮಾರಾಟ-ಬೆಲೆ ಪಟ್ಟಿ ನೇರಳೆ ಖರ್ಚಿನ ಪಟ್ಟಿಗಿಂತ ಕೆಳಗೆ ಇಳಿದ ಕೂಡಲೇ ಕೆಂಪಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryL":"ಪ್ರಯತ್ನಿಸಿ: MP (ಬೆಲೆ) ಸ್ಲೈಡರ್ ಅನ್ನು ನೇರಳೆ ಖರ್ಚಿನ ಪಟ್ಟಿಯನ್ನು ದಾಟಿ ಮೇಲಕ್ಕೆ ಸರಿಸಿ; ಕೆಂಪು ಮಾರಾಟ-ಬೆಲೆ ಪಟ್ಟಿ ಲಾಭದಲ್ಲಿ ಹಸಿರಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryP":"ಪ್ರಯತ್ನಿಸಿ: MP (ಬೆಲೆ) ಸ್ಲೈಡರ್ ಅನ್ನು ನೇರಳೆ ಖರ್ಚಿನ ಪಟ್ಟಿಗಿಂತ ಕೆಳಗೆ ಸರಿಸಿ; ಹಸಿರು ಮಾರಾಟ-ಬೆಲೆ ಪಟ್ಟಿ ನಷ್ಟದಲ್ಲಿ ಕೆಂಪಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಲಾಭ, ನಷ್ಟ ಮತ್ತು ರಿಯಾಯಿತಿ",
  "fsub":"CP = ಕೊಂಡ ಬೆಲೆ, SP = ಮಾರಾಟ ಬೆಲೆ, MP = ಗುರುತು ಬೆಲೆ; SP = MP × (1 − ರಿಯಾಯಿತಿ/100); ಲಾಭ ಅಥವಾ ನಷ್ಟದ ಶೇಕಡಾ ಯಾವಾಗಲೂ ಕೊಂಡ ಬೆಲೆಯ ಮೇಲೆ",
  "idea":"ಕೊಂಡ ಬೆಲೆಗಿಂತ ಹೆಚ್ಚಿಗೆ ಮಾರಿದರೆ ಲಾಭ, ಕಡಿಮೆಗೆ ಮಾರಿದರೆ ನಷ್ಟ. ಶೇಕಡಾ ಎಂದರೆ ಪ್ರತಿ 100 ಕೊಂಡ ಬೆಲೆಗೆ ಬಂದ ಲಾಭ ಅಥವಾ ನಷ್ಟ.",
  "p.C":"CP: ಕೊಂಡ ಬೆಲೆ","p.M":"MP: ಗುರುತು ಬೆಲೆ (ಅಥವಾ ಮಾರಾಟ ಬೆಲೆ)","p.d":"ರಿಯಾಯಿತಿ",
  "ex.mango":"🥭 ಮಾವಿನಹಣ್ಣು ಮಾರುವ ಅಂಗಡಿಯವನು","ex.festival":"🎉 ಹಬ್ಬದ ಮಾರಾಟದ ರಿಯಾಯಿತಿ","ex.bike":"🚲 ಹಳೆಯ ಸೈಕಲ್ ಮಾರಾಟ","ex.fair":"🍋 ಶಾಲಾ ಮೇಳದ ಮಳಿಗೆ",
  "mango.lc":"ಬುಟ್ಟಿಯ ಕೊಂಡ ಬೆಲೆ","mango.ls":"ಮಾರಿದ ಬೆಲೆ","festival.lc":"ಅಂಗಡಿಯ ಖರ್ಚು","festival.ls":"ರಿಯಾಯಿತಿಯ ನಂತರದ ಬೆಲೆ",
  "bike.lc":"ಕೊಂಡದ್ದು","bike.ls":"ಮರುಮಾರಾಟ","fair.lc":"ಸಾಮಗ್ರಿಗೆ ಖರ್ಚು","fair.ls":"ಮಾರಾಟದ ಆದಾಯ",
  "v.mp":"ಗುರುತು ಬೆಲೆ","v.off":"ರಿಯಾಯಿತಿ","v.p":"ಲಾಭ","v.l":"ನಷ್ಟ","v.e":"ಲಾಭ ಅಥವಾ ನಷ್ಟ","v.pcp":"ಲಾಭ %","v.pcl":"ನಷ್ಟ %",
  "t1d":"ರಿಯಾಯಿತಿ: {M}ರ {d} % = {o}, ಆದ್ದರಿಂದ ಮಾರಾಟ ಬೆಲೆ = {M} × (1 − {d}/100) = {S}.",
  "t1n":"ಕೊಂಡ ಬೆಲೆ {C}, ಮಾರಾಟ ಬೆಲೆ {S}: ಎರಡು ಪಟ್ಟಿಗಳನ್ನು ಹೋಲಿಸಿ.",
  "t2p":"ಮಾರಾಟ ಬೆಲೆ ಹೆಚ್ಚು: ಲಾಭ = {S} − {C} = {P}, ಅಂದರೆ ಖರ್ಚಿನ {pc} %.",
  "t2l":"ಮಾರಾಟ ಬೆಲೆ ಕಡಿಮೆ: ನಷ್ಟ = {C} − {S} = {P}, ಅಂದರೆ ಖರ್ಚಿನ {pc} %.",
  "t2e":"ಮಾರಾಟ ಬೆಲೆ = ಕೊಂಡ ಬೆಲೆ = {C}: ಲಾಭವೂ ಇಲ್ಲ, ನಷ್ಟವೂ ಇಲ್ಲ.",
  "t3":"ಕೇಳಿ: ಮಾರಾಟ ಬೆಲೆಯಿಂದಲ್ಲ, ಕೊಂಡ ಬೆಲೆಯಿಂದ ಏಕೆ ಭಾಗಿಸುತ್ತೇವೆ? (ಹಾಕಿದ ಹಣಕ್ಕೆ ಏನಾಯಿತು ಎಂದು ಶೇಕಡಾ ಹೇಳುತ್ತದೆ.)",
  "t4.mango":"ಕೇಳಿ: 25 % ಲಾಭ ಬರಲು ಮಾವಿನಹಣ್ಣನ್ನು ಎಷ್ಟಕ್ಕೆ ಮಾರಬೇಕು? (CP × 1.25 = {x})",
  "t4.festival":"ಕೇಳಿ: ನಷ್ಟ ಬರುವ ಮೊದಲು ಅಂಗಡಿ ಎಷ್ಟು ರಿಯಾಯಿತಿ ಕೊಡಬಹುದು? (ಇಲ್ಲಿ {m} % ವರೆಗೆ)",
  "t4.bike":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಬಳಸಿದ ವಸ್ತುಗಳು ಸಾಮಾನ್ಯವಾಗಿ ನಷ್ಟಕ್ಕೆ ಮಾರಾಟವಾಗುತ್ತವೆ. ಹಣ ಎರಡರಷ್ಟಾಗಲು {h}ಕ್ಕೆ ಮಾರಬೇಕು.",
  "t4.fair":"ಕೇಳಿ: ಮಳಿಗೆಗೆ {h} ಬಂದಿದ್ದರೆ, ಅಂದರೆ ಖರ್ಚು {C}ರ ಎರಡರಷ್ಟು, ಲಾಭದ ಶೇಕಡಾ ಎಷ್ಟು? (100 %)",
  "q1d":"ಫಲಕದಲ್ಲಿ: ಕೊಂಡ ಬೆಲೆ {C}, ಗುರುತು ಬೆಲೆ {M}, ರಿಯಾಯಿತಿ {d} %. ಮಾರಾಟ ಬೆಲೆ ಮತ್ತು ಲಾಭ ಅಥವಾ ನಷ್ಟದ ಶೇಕಡಾ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1n":"ಫಲಕದಲ್ಲಿ: ಕೊಂಡ ಬೆಲೆ {C}, ಮಾರಾಟ ಬೆಲೆ {M}. ಲಾಭ ಅಥವಾ ನಷ್ಟ ಮತ್ತು ಅದರ ಶೇಕಡಾ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಬ್ಬ ಅಂಗಡಿಯವನು {n} ಕಿಲೋ ಮಾವಿನಹಣ್ಣನ್ನು ಕಿಲೋಗೆ {c}ರಂತೆ ಕೊಂಡು ಕಿಲೋಗೆ {s}ರಂತೆ ಮಾರುತ್ತಾನೆ. ಲಾಭದ ಶೇಕಡಾ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s2a":"CP = {n} × {c} = {C},  SP = {n} × {s} = {S}",
  "q3":"{c}ಕ್ಕೆ ಕೊಂಡ ಸೈಕಲ್ ಅನ್ನು {l} % ನಷ್ಟಕ್ಕೆ ಮಾರಲಾಯಿತು. ಮಾರಾಟ ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3a":"ನಷ್ಟ = {c}ರ {l} % = {v}",
  "q4":"ಒಂದು ಅಂಗಡಿ ವಸ್ತುವಿಗೆ {m} ಗುರುತು ಬೆಲೆ ಹಾಕಿ, {d} % ರಿಯಾಯಿತಿ ಕೊಟ್ಟರೂ {g} % ಲಾಭ ಗಳಿಸುತ್ತದೆ. ಕೊಂಡ ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "ap":"ಲಾಭ {v} ({pc} %)","al":"ನಷ್ಟ {v} ({pc} %)","ae":"ಲಾಭವೂ ಇಲ್ಲ, ನಷ್ಟವೂ ಇಲ್ಲ",
  "und.sp":"ಮಾರಾಟ ಬೆಲೆ = {v}",
  "c.cp":"ಕೊಂಡ ಬೆಲೆ","c.sp":"ಮಾರಾಟ ಬೆಲೆ","c.mp":"ಗುರುತು ಬೆಲೆ","c.off":"ರಿಯಾಯಿತಿ",
  "c.p":"ಲಾಭ {v} = {pc} %","c.l":"ನಷ್ಟ {v} = {pc} %","c.e":"ಲಾಭ ಇಲ್ಲ, ನಷ್ಟ ಇಲ್ಲ"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; plw = route boost; the other groups are read by parse()
kw:{
  en:{law:["profit","loss","cost price","selling price","marked price","profit percent","loss percent","gain percent","discount","bought","sold"],
    ex:{mango:["mango","shopkeeper","fruit seller","crate"],festival:["festival","diwali","marked price","sale price","black friday"],bike:["bicycle","bike","second-hand","second hand","used "],fair:["fair","stall","lemonade","bake sale","ingredients"]},
    param:{C:["cost"],M:["price"],d:["discount"]},
    plw:["cost price","selling price","marked price","profit percent","loss percent","gain percent","profit %","loss %","bought","sold it","sold for","sells it","sells them","sells at","at a loss","at a profit","ingredients cost","stall"],
    cost:["cost","bought","buys","paid","spent"],sell:["sold","sells","selling","sales","takes in","earned"],mark:["marked","list price","tag","mrp"],
    disc:["discount","off","sale"],gain:["profit","gain"],lossw:["loss"],pct:["%","percent","per cent"],pctb:[],split:["and","then"]},
  es:{law:["ganancia","pérdida","precio de costo","precio de coste","precio de venta","precio marcado","descuento"],
    ex:{mango:["mango","frutero","tendero","caja de"],festival:["fiesta","rebajas","precio marcado","navidad"],bike:["bicicleta","usada","segunda mano"],fair:["feria","puesto","limonada","ingredientes"]},
    param:{C:["costo","coste"],M:["precio marcado"],d:["descuento"]},
    plw:["precio de costo","precio de coste","precio de venta","precio marcado","compra","compró","vende","vendió","con pérdida","con ganancia"],
    cost:["costo","coste","compra","compró","pagó","gastó"],sell:["vende","vendió","venta","ventas","recaudó"],mark:["marcado","etiqueta"],
    disc:["descuento","rebaja"],gain:["ganancia","beneficio"],lossw:["pérdida"],pct:["%","por ciento"],pctb:[],split:["y","luego"]},
  hi:{law:["लाभ","हानि","क्रय मूल्य","विक्रय मूल्य","अंकित मूल्य","बट्टा","लाभ प्रतिशत","हानि प्रतिशत"],
    ex:{mango:["आम","दुकानदार","पेटी"],festival:["त्योहार","दिवाली","सेल","अंकित मूल्य"],bike:["साइकिल","पुरानी"],fair:["मेले","मेला","स्टॉल","नींबू पानी"]},
    param:{C:["क्रय मूल्य"],M:["अंकित मूल्य"],d:["बट्टा"]},
    plw:["क्रय मूल्य","विक्रय मूल्य","अंकित मूल्य","खरीद","बेची","बेचा","बेचत","हानि प्रतिशत","लाभ प्रतिशत","बट्टा"],
    cost:["क्रय","खरीद","लागत","खर्च"],sell:["विक्रय","बेच","बिक्री","आय"],mark:["अंकित"],
    disc:["बट्टा","छूट"],gain:["लाभ","मुनाफ"],lossw:["हानि","घाटा","नुकसान"],pct:["%","प्रतिशत","फ़ीसदी","फीसदी"],pctb:[],split:["और","फिर"]},
  te:{law:["లాభం","లాభ","నష్టం","నష్ట","కొన్న వెల","అమ్మిన వెల","ప్రకటన వెల","రాయితీ"],
    ex:{mango:["మామిడి","దుకాణదారు","బుట్ట"],festival:["పండుగ","సేల్","ప్రకటన వెల"],bike:["సైకిల్","పాత"],fair:["మేళా","స్టాల్","నిమ్మరసం"]},
    param:{C:["కొన్న వెల"],M:["ప్రకటన వెల"],d:["రాయితీ"]},
    plw:["కొన్న వెల","అమ్మిన వెల","ప్రకటన వెల","కొని","కొన్నా","అమ్మా","అమ్మి","నష్ట శాతం","లాభ శాతం"],
    cost:["కొన్న","కొని","కొనుగోలు","ఖర్చు"],sell:["అమ్మ","అమ్మకం","ఆదాయం"],mark:["ప్రకటన"],
    disc:["రాయితీ","తగ్గింపు","డిస్కౌంట్"],gain:["లాభ"],lossw:["నష్ట"],pct:["%","శాతం"],pctb:[],split:["మరియు","తర్వాత"]},
  ta:{law:["இலாபம்","லாபம்","நட்டம்","நஷ்டம்","அடக்க விலை","விற்பனை விலை","குறித்த விலை","தள்ளுபடி"],
    ex:{mango:["மாம்பழ","கடைக்காரர்","கூடை"],festival:["பண்டிகை","தீபாவளி","குறித்த விலை"],bike:["மிதிவண்டி","சைக்கிள்","பழைய"],fair:["சந்தை","பள்ளி கண்காட்சி","எலுமிச்சை"]},
    param:{C:["அடக்க விலை"],M:["குறித்த விலை"],d:["தள்ளுபடி"]},
    plw:["அடக்க விலை","விற்பனை விலை","குறித்த விலை","வாங்கி","விற்றா","விற்றார்","நட்ட சதவீத","இலாப சதவீத"],
    cost:["அடக்க","வாங்கி","வாங்கிய","செலவு"],sell:["விற்ற","விற்பனை","விற்கி","வரவு"],mark:["குறித்த"],
    disc:["தள்ளுபடி"],gain:["இலாப","லாப"],lossw:["நட்ட","நஷ்ட"],pct:["%","சதவீத"],pctb:[],split:["மற்றும்","பிறகு"]},
  kn:{law:["ಲಾಭ","ನಷ್ಟ","ಕೊಂಡ ಬೆಲೆ","ಮಾರಾಟ ಬೆಲೆ","ಗುರುತು ಬೆಲೆ","ರಿಯಾಯಿತಿ"],
    ex:{mango:["ಮಾವಿನ","ಅಂಗಡಿಯವ","ಬುಟ್ಟಿ"],festival:["ಹಬ್ಬ","ದೀಪಾವಳಿ","ಗುರುತು ಬೆಲೆ"],bike:["ಸೈಕಲ್","ಹಳೆಯ"],fair:["ಮೇಳ","ಮಳಿಗೆ","ನಿಂಬೆ"]},
    param:{C:["ಕೊಂಡ ಬೆಲೆ"],M:["ಗುರುತು ಬೆಲೆ"],d:["ರಿಯಾಯಿತಿ"]},
    plw:["ಕೊಂಡ ಬೆಲೆ","ಮಾರಾಟ ಬೆಲೆ","ಗುರುತು ಬೆಲೆ","ಕೊಂಡು","ಮಾರಿದ","ಮಾರಿದನು","ನಷ್ಟದ ಶೇಕಡ","ಲಾಭದ ಶೇಕಡ","ಮಳಿಗೆ"],
    cost:["ಕೊಂಡ","ಕೊಂಡು","ಖರೀದಿ","ಖರ್ಚು"],sell:["ಮಾರಾಟ","ಮಾರಿ","ಆದಾಯ"],mark:["ಗುರುತು"],
    disc:["ರಿಯಾಯಿತಿ"],gain:["ಲಾಭ"],lossw:["ನಷ್ಟ"],pct:["%","ಶೇಕಡ"],pctb:["ಶೇ","ಶೇಕಡ"],split:["ಮತ್ತು","ನಂತರ"]}
}
});
})(window.TB);
