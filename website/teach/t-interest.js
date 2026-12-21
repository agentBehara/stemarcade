// Percentages & Interest — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='interest', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const m2=v=>fmt(v,2);                // money with paise / cents
TB.topic({
id:ID, subj:'math', ord:7, short:"A = P(1 + R/100)ⁿ",
hint:[],
route:[{kw:'pcw',s:10}],   // tip / percent error / find the whole: a percent question
formula:'SI = P × R × n ÷ 100,  A = P(1 + R/100)ⁿ',
params:{ P:{l:'p.P',u:'',min:100,max:1000000,step:100}, r:{l:'p.r',u:'%',min:0,max:50,step:0.5}, n:{l:'p.n',u:'',min:1,max:30,step:1}, x:{l:'p.x',u:'%',min:0,max:30,step:0.5} },
examples:[
  {id:'bank',set:{P:10000,r:6,n:5,x:0}},
  {id:'loan',set:{P:20000,r:12,n:2,x:0}},
  {id:'shop',set:{P:2000,r:20,n:1,x:18}},
  {id:'town',set:{P:50000,r:2,n:10,x:0}},
  {id:'tip',set:{P:1200,r:15,n:4,x:0}},
  {id:'votes',set:{P:300,r:25,n:1,x:0}},
  {id:'error',set:{P:500,r:4,n:1,x:0}}
],
calc(p){ const g=1+p.r/100, SI=p.P*p.r*p.n/100, Aci=p.P*Math.pow(g,p.n);
  const i=p.r/1200, m=Math.max(1,Math.round(p.n*12)), f=Math.pow(1+i,m), emi=i>0?p.P*i*f/(f-1):p.P/m, tot=emi*m;
  const d=p.P*p.r/100, a=p.P-d, tax=a*p.x/100, fin=a+tax, items=Math.max(1,Math.round(p.n));
  return {g,SI,Asi:p.P+SI,Aci,CI:Aci-p.P,gap:Aci-p.P-SI,i,m,emi,tot,int:tot-p.P,d,a,tax,fin,items,total:fin*items,k:fin/p.P,pop:Math.round(Aci),dep:p.P*Math.pow(Math.max(0,1-p.r/100),p.n),
    y72:72/p.r,ye:Math.log(2)/Math.log(g),tip:p.P*p.r/100,tt:p.P*(1+p.r/100),pp:p.P*(1+p.r/100)/Math.max(1,Math.round(p.n)),np:Math.max(1,Math.round(p.n)),whole:p.r>0?p.P*100/p.r:NaN,meas:p.P*(1+p.r/100),diff:p.P*p.r/100}; },
vals(p,r,ex){ const lP=exT(this,ex,'lP'), lr=exT(this,ex,'lr'), ln=exT(this,ex,'ln');
  if(ex.id==='tip') return [[lP,fmt(p.P)],[lr,fmt(p.r)+' %'],[tx('v.tipamt'),m2(r.tip)],[tx('v.total'),m2(r.tt)],[ln,String(r.np)],[tx('v.each'),m2(r.pp)]];
  if(ex.id==='votes') return [[lP,fmt(p.P)],[lr,fmt(p.r)+' %'],[tx('v.whole'),p.r>0?fmt(r.whole,1):'—']];
  if(ex.id==='error') return [[lP,fmt(p.P)],[tx('v.meas'),m2(r.meas)],[tx('v.diff'),m2(r.diff)],[lr,fmt(p.r)+' %']];
  if(ex.id==='loan') return [[lP,fmt(p.P)],[lr,fmt(p.r)+' %'],[ln,fmt(p.n)],[tx('v.m'),String(r.m)],[tx('v.i'),fmt(r.i*100,3)+' %'],[tx('v.emi'),m2(r.emi)],[tx('v.tot'),m2(r.tot)],[tx('v.int'),m2(r.int)]];
  if(ex.id==='shop') return [[lP,fmt(p.P)],[lr,fmt(p.r)+' %'],[tx('v.after'),m2(r.a)],[tx('v.tax'),fmt(p.x)+' %'],[tx('v.each'),m2(r.fin)],[ln,String(r.items)],[tx('v.total'),m2(r.total)]];
  if(ex.id==='town') return [[lP,fmt(p.P)],[lr,fmt(p.r)+' %'],[ln,fmt(p.n)],[tx('v.pop')+' = P(1 + R/100)ⁿ',fmt(r.pop)],[tx('v.simple'),fmt(p.P+r.SI)]];
  return [[lP,fmt(p.P)],[lr,fmt(p.r)+' %'],[ln,fmt(p.n)],[tx('v.si')+' = P × R × n ÷ 100',m2(r.SI)],[tx('v.asi'),m2(r.Asi)],[tx('v.aci')+' = P(1 + R/100)ⁿ',m2(r.Aci)],[tx('v.ci'),m2(r.CI)],[tx('v.gap'),m2(r.gap)]]; },
simple(p,r,ex){ const out=[], P=fmt(p.P), R=fmt(p.r), n=p.n, id=ex.id, yr=n===1?'year':'years', pc='% (per cent means "out of 100")';
  if(id==='bank'){ out.push(`You save ${P} in a bank at ${R}${pc} a year, for ${n} ${yr}.`);
    out.push('<b>Interest</b> is the extra money the bank pays you. <b>Simple</b> interest pays the same amount every year; <b>compound</b> interest also pays interest on the interest already earned.');
    out.push(`Simple: ${P} × ${R} ÷ 100 = ${m2(p.P*p.r/100)} a year, × ${n} = <b>${m2(r.SI)}</b>. Total ${m2(r.Asi)}.`);
    out.push(p.r===0?'At 0% nothing grows: both ways stay at '+P+'.':`Compound: multiply by ${fmt(r.g,3)} each year, ${n} ${n===1?'time':'times'}: <b>${m2(r.Aci)}</b>. That is ${m2(r.gap)} more than simple.`);
    out.push('Try it: raise the years. The compound line pulls further ahead.'); return out; }
  if(id==='loan'){ out.push(`You borrow ${P} for a phone at ${R}${pc} a year, and pay it back over ${n} ${yr} (${r.m} months).`);
    out.push('An <b>EMI</b> is the same payment every month. Each one pays that month\'s interest first; the rest cuts what you still owe.');
    out.push(p.r===0?`At 0% there is no interest: ${P} ÷ ${r.m} = <b>${m2(r.emi)}</b> a month.`:`Monthly rate: ${R} ÷ 12 = ${fmt(r.i*100,3)}%. The bank's EMI rule then gives <b>${m2(r.emi)}</b> a month.`);
    out.push(`Total paid: ${m2(r.emi)} × ${r.m} = ${m2(r.tot)}, which is ${P} borrowed + <b>${m2(r.int)}</b> interest.`);
    out.push('Try it: make the loan longer. The EMI shrinks, but the total interest grows.'); return out; }
  if(id==='shop'){ out.push(`A jacket is marked ${P}. The shop gives ${R}${pc} off, then adds ${fmt(p.x)}% tax.`);
    out.push('A percentage is a part out of 100. Find it with: amount × percent ÷ 100.');
    out.push(`Discount: ${P} × ${R} ÷ 100 = ${m2(r.d)}, so the price drops to ${m2(r.a)}.`);
    out.push(`Tax: ${m2(r.a)} × ${fmt(p.x)} ÷ 100 = ${m2(r.tax)}, so you pay <b>${m2(r.fin)}</b> each${r.items>1?`, or ${m2(r.total)} for ${r.items}`:''}. ${r.k<1?'Still less than the marked price.':r.k>1?'More than the marked price!':'Exactly the marked price.'}`);
    out.push('Try it: set the discount and the tax both to 20%. You do not end up back at the marked price.'); return out; }
  if(id==='town'){ out.push(`A town has ${P} people and grows ${R}% a year. How many after ${n} ${yr}?`);
    out.push('Growth by a percent each year is <b>compound</b>: each year adds a percent of the <b>new</b>, bigger number.');
    out.push(`Each year multiply by 1 + ${R}/100 = ${fmt(r.g,3)}. After ${n} ${yr}: about <b>${fmt(r.pop)}</b> people.`);
    out.push(p.r===0?'At 0% the town stays the same.':`Adding just ${R}% of the starting number each year would give only ${fmt(p.P+r.SI)}. It doubles in about 72 ÷ ${R} ${Math.abs(r.y72*10-Math.round(r.y72*10))<1e-9?"=":"≈"} ${fmt(r.y72,1)} years.`);
    out.push('Try it: raise the growth rate. The curve bends upward faster.'); return out; }
  if(id==='tip'){ out.push(`A restaurant bill is ${P}. You add a ${R}${pc} tip and ${r.np} ${r.np===1?'person pays':'people share it'}.`);
    out.push('Adding a percent: the extra is amount × percent ÷ 100. Or in one step, multiply by 1 + percent/100.');
    out.push(`Tip: ${P} × ${R} ÷ 100 = ${m2(r.tip)}. Total: ${P} + ${m2(r.tip)} = <b>${m2(r.tt)}</b> (the same as ${P} × ${fmt(1+p.r/100,3)}).`);
    out.push(r.np>1?`Each pays ${m2(r.tt)} ÷ ${r.np} ${Math.abs(r.pp*100-Math.round(r.pp*100))<1e-6?'=':'≈'} <b>${m2(r.pp)}</b>.`:'One person pays it all.');
    out.push('Try it: set the tip to 0. The total is just the bill.'); return out; }
  if(id==='votes'){ out.push(`The winner got ${P} votes, which was ${R}% of all votes. How many votes were there in total?`);
    if(p.r===0){ out.push('With 0% we cannot work back: any total gives 0 votes at 0%.'); out.push('Try it: raise the percent above 0.'); return out; }
    out.push('Work backwards: find <b>1%</b> first, then 100%.');
    out.push(`1%: ${P} ÷ ${R} = ${fmt(p.P/p.r,2)}. 100%: ${fmt(p.P/p.r,2)} × 100 ${Number.isInteger(r.whole)?'=':'≈'} <b>${fmt(r.whole,1)}</b> votes.${Number.isInteger(r.whole)?'':' (Real vote counts are whole numbers, so the percent was rounded.)'}`);
    out.push(`Check: ${R}% of ${fmt(r.whole,1)} is ${P}.`);
    out.push('Try it: halve the percent. The total doubles.'); return out; }
  out.push(`Something truly weighs ${P} g, but the scale shows ${m2(r.meas)} g.`);
  out.push('<b>Percent error</b> compares the mistake with the true value: error ÷ true value × 100.');
  out.push(`Error: ${m2(r.meas)} − ${P} = ${m2(r.diff)} g. Percent error: ${m2(r.diff)} ÷ ${P} × 100 = <b>${R}%</b>.`);
  out.push('The same error matters more on a small amount than on a big one.');
  out.push('Try it: set the error to 0%. The scale reads exactly right.'); return out; },
talk(p,r,ex){ const P=fmt(p.P), R=fmt(p.r), n=fmt(p.n), id=ex.id;
  if(id==='tip') return [tx('t1.tip',{P,R,t:m2(r.tip),T:m2(r.tt)}),tx('t2.tip',{P,R,m:fmt(1+p.r/100,3),T:m2(r.tt)}),tx('t3.tip',{n:r.np,e:m2(r.pp)}),tx('t4.tip')];
  if(id==='votes') return [tx(p.r>0?'t1.votes':'t1.vz',{P,R,W:fmt(r.whole,1)}),tx('t2.votes',{P,R}),tx('t3.votes'),tx('t4.votes')];
  if(id==='error') return [tx('t1.error',{P,M:m2(r.meas),d:m2(r.diff),R}),tx('t2.error'),tx('t3.error'),tx('t4.error')];
  if(id==='loan') return [tx('t1.loan',{R,i:fmt(r.i*100,3),m:r.m,emi:m2(r.emi)}),tx('t2.loan',{emi:m2(r.emi),m:r.m,tot:m2(r.tot),P,int:m2(r.int)}),tx('t3.loan'),tx('t4.loan',{si:m2(r.SI)})];
  if(id==='shop') return [tx('t1.shop',{R,P,d:m2(r.d),a:m2(r.a)}),tx('t2.shop',{x:fmt(p.x),a:m2(r.a),tx:m2(r.tax),f:m2(r.fin),n:r.items,tot:m2(r.total)}),
    tx('t3.shop',{R,x:fmt(p.x),m1:fmt(1-p.r/100,3),m2:fmt(1+p.x/100,3)}),tx('t4.shop',{f:m2(r.fin),P,k:fmt(r.k,3),pc:(r.k>=1?'+':'')+fmt((r.k-1)*100,1)})];
  if(id==='town') return [tx('t1.town',{R,P,g:fmt(r.g,3),n,pop:fmt(r.pop)}),tx('t2.town',{R,si:fmt(p.P+r.SI)}),tx('t3.town',{R,y:fmt(r.y72,1)}),tx('t4.town',{R,P,n,dep:fmt(r.dep)})];
  return [tx('t1.bank',{P,R,n,SI:m2(r.SI),Asi:m2(r.Asi)}),tx('t2.bank',{P,R,n,Aci:m2(r.Aci),gap:m2(r.gap)}),tx('t3.bank',{R,y:fmt(r.y72,1),ye:fmt(r.ye,1)}),tx('t4.bank')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky);
  if(ex.id==='tip'||ex.id==='votes'||ex.id==='error'){ // percent bar model: 100 % is the whole
    const fin=t>=999, k=fin?1:clamp(((t%7)/7)/0.6,0,1), X0=60, BW=520, y1=170, y2=300, BH=50;
    const bar=(x,y,w,col,txt)=>{ c.fillStyle=col; c.fillRect(x,y-BH/2,Math.max(0,w),BH); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(x,y-BH/2,Math.max(0,w),BH); if(txt) label(c,txt,x+Math.max(0,w)/2,y,'#222',15); };
    const ticks=(y,w)=>{ c.strokeStyle=THEME.muted; c.lineWidth=1; c.beginPath(); for(let i=0;i<=10;i++){ c.moveTo(X0+w*i/10,y+BH/2); c.lineTo(X0+w*i/10,y+BH/2+(i%5?6:12)); } c.stroke();
      c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.textBaseline='top'; [0,50,100].forEach(v=>c.fillText(v+' %',X0+w*v/100,y+BH/2+14)); };
    if(ex.id==='tip'){ const w=BW/(1+Math.max(p.r,1)/100)*0.95, wt=w*p.r/100*k; bar(X0,y1,w,'#90caf9',exT(this,ex,'lP')+' '+fmt(p.P)); ticks(y1,w); bar(X0+w,y1,wt,'#ffcc80',p.r>=5?fmt(p.r)+' %':'');
      label(c,tx('v.total')+' = '+m2(r.tt),X0+(w+wt)/2,y1-50,THEME.gold,18);
      for(let i=0;i<Math.min(r.np,10);i++){ person(c,X0+30+i*50,y2+90,0.7,THEME.ink); } label(c,tx('v.each')+' = '+m2(r.pp),X0+260,y2+120,THEME.good,17); }
    else if(ex.id==='votes'){ const w=BW, wp=w*Math.min(p.r,100)/100; bar(X0,y1,w*k,'rgba(144,202,249,0.35)',''); bar(X0,y1,wp,'#66bb6a',fmt(p.P)); ticks(y1,w);
      label(c,p.r>0?'100 % = '+fmt(p.P)+' × 100 ÷ '+fmt(p.r)+' = '+fmt(r.whole,1):'—',X0+w/2,y1-50,THEME.gold,18); label(c,fmt(p.r)+' %',X0+wp/2,y1+60,THEME.good,15);
      c.font='26px '+CF; for(let i=0;i<10;i++){ c.fillText(i<Math.round(p.r/10)?'🗳️':'⬜',X0+i*50,y2+60); } }
    else { const w=BW/(1+p.r/100)*0.95, wm=w*(1+p.r/100*k); bar(X0,y1,w,'#a5d6a7',exT(this,ex,'lP')+' '+fmt(p.P)); bar(X0,y2,wm,'#ffab91',tx('v.meas')+' '+m2(r.meas)); ticks(y1,w);
      c.fillStyle='rgba(239,83,80,0.5)'; c.fillRect(X0+w,y2-BH/2,wm-w,BH); label(c,tx('v.diff')+' '+m2(r.diff)+' → '+fmt(p.r)+' %',X0+w,y2+60,THEME.force,16); }
    readout(c,ex.id==='tip'?[exName(this,ex),fmt(p.P)+' × (1 + '+fmt(p.r)+'/100) = '+m2(r.tt),m2(r.tt)+' ÷ '+r.np+' = '+m2(r.pp)]:ex.id==='votes'?[exName(this,ex),tx('c.whole'),p.r>0?fmt(p.P)+' ÷ '+fmt(p.r)+'% = '+fmt(r.whole,1):'—']:[exName(this,ex),tx('c.perr'),m2(r.diff)+' ÷ '+fmt(p.P)+' × 100 = '+fmt(p.r)+' %'],620,40);
    return; }
  const ph=t>=999?1:(t%9)/9, k=clamp(ph/0.7,0,1);
  c.save(); c.font='700 14px '+CF;
  if(ex.id==='bank'||ex.id==='town'){
    const N=Math.max(1,Math.floor(p.n)), gx=110, gw=500, top=150, bot=450, maxV=Math.max(r.Aci,p.P+r.SI,p.P)*1.04, Y=v=>bot-v/maxV*(bot-top), cw=gw/(N+1), bw=Math.max(3,cw*0.62);
    const shown=Math.min(N,Math.floor(k*(N+1)));
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx-6,bot); c.lineTo(gx+gw+6,bot); c.stroke();
    const step=N>15?5:1;
    for(let y=0;y<=shown;y++){ const v=p.P*Math.pow(r.g,y), x=gx+y*cw+(cw-bw)/2;
      c.fillStyle=ex.id==='bank'?'#f2c14e':'#4db6ac'; c.fillRect(x,Y(v),bw,bot-Y(v)); c.fillStyle=ex.id==='bank'?'#c9971f':'#2e8b80'; c.fillRect(x,Y(p.P),bw,bot-Y(p.P));
      const sv=p.P+p.P*p.r*y/100; c.fillStyle=THEME.vel; c.beginPath(); c.moveTo(x+bw/2,Y(sv)-7); c.lineTo(x+bw/2+7,Y(sv)); c.lineTo(x+bw/2,Y(sv)+7); c.lineTo(x+bw/2-7,Y(sv)); c.closePath(); c.fill();
      if(y%step===0||y===N){ c.fillStyle=THEME.ink; c.textAlign='center'; c.fillText(String(y),x+bw/2,bot+18); } }
    if(ex.id==='town') for(let y=0;y<=shown;y+=Math.max(1,step)){ const x=gx+y*cw+cw/2; person(c,x,Y(p.P*Math.pow(r.g,y))-2,Math.min(0.35,cw/90),THEME.ink); }
    c.fillStyle=THEME.muted; c.textAlign='center'; c.fillText(tx('c.yr')+' →',gx+gw/2,bot+40,gw);
    const vS=p.P*Math.pow(r.g,shown); label(c,fmt(ex.id==='town'?Math.round(vS):vS),gx+shown*cw+cw/2,Math.max(Y(vS)-(ex.id==='town'?50:22),top-30),THEME.gold,16);
    label(c,'■ '+tx('c.ci'),gx+60,top-58,ex.id==='bank'?'#f2c14e':'#4db6ac',15); label(c,'◆ '+tx('c.si'),gx+210,top-58,THEME.vel,15);
    const L=ex.id==='bank'?[`SI = ${fmt(p.P)} × ${fmt(p.r)} × ${fmt(p.n)} ÷ 100 = ${m2(r.SI)}`,`A = ${fmt(p.P)} × ${fmt(r.g,3)}^${fmt(p.n)} = ${m2(r.Aci)}`,`CI = A − P = ${m2(r.CI)}`]
      :[`${fmt(p.P)} × ${fmt(r.g,3)}^${fmt(p.n)} ≈ ${fmt(r.pop)}`,`SI: ${fmt(p.P)} + ${fmt(r.SI)} = ${fmt(p.P+r.SI)}`];
    readout(c,L,W-320,24);
  } else if(ex.id==='loan'){
    const bot=450, top=170, maxV=Math.max(r.tot,p.P)*1.05, Y=v=>bot-v/maxV*(bot-top), bw=80;
    c.fillStyle=THEME.vel; c.fillRect(90,Y(p.P),bw,bot-Y(p.P));
    const paid=Math.floor(k*r.m), part=paid/r.m;
    c.fillStyle=THEME.vel; c.globalAlpha=0.85; c.fillRect(210,Y(p.P*part),bw,bot-Y(p.P*part)); c.fillStyle=THEME.force; c.fillRect(210,Y(r.tot*part),bw,Y(p.P*part)-Y(r.tot*part)); c.globalAlpha=1;
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(210,Y(r.tot),bw,bot-Y(r.tot)); c.beginPath(); c.moveTo(70,bot); c.lineTo(310,bot); c.stroke();
    label(c,fmt(p.P),130,Y(p.P)-18,THEME.vel,15); label(c,m2(r.tot),250,Y(r.tot)-18,THEME.force,15);
    label(c,tx('c.lent'),130,bot+22,THEME.ink,14); label(c,tx('c.paid'),250,bot+22,THEME.ink,14);
    // one cell per monthly payment
    const cols=Math.min(r.m,24), rows=Math.ceil(r.m/cols), cs=Math.min(22,280/cols,230/rows), gx0=350, gy0=200;
    for(let j=0;j<r.m;j++){ c.fillStyle=j<paid?THEME.gold:THEME.grid; c.fillRect(gx0+(j%cols)*cs,gy0+Math.floor(j/cols)*cs,cs-2,cs-2); }
    label(c,tx('c.month',{m:paid,M:r.m}),gx0+cols*cs/2,gy0-24,THEME.gold,15);
    readout(c,[`i = ${fmt(p.r)} ÷ 12 = ${fmt(r.i*100,3)} %`,`E = P·i(1 + i)ᵐ ÷ ((1 + i)ᵐ − 1)`,tx('c.emi',{e:m2(r.emi)}),`${m2(r.emi)} × ${r.m} = ${m2(r.tot)}`],W-330,24);
  } else {
    const bot=440, top=170, maxV=Math.max(p.P,r.fin)*1.08, Y=v=>bot-v/maxV*(bot-top), xs=[70,180,290,400,510], bw=78, steps=Math.min(5,Math.floor(k*5)+1);
    const bars=[[0,p.P,THEME.vel,tx('c.p')],[r.a,p.P,THEME.force,'−'+fmt(p.r)+' %'],[0,r.a,THEME.vel,tx('c.after')],[r.a,r.fin,THEME.gold,'+'+fmt(p.x)+' %'],[0,r.fin,THEME.good,tx('c.final')]];
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(50,bot); c.lineTo(600,bot); c.stroke();
    bars.forEach(([lo,hi,col,cap],j)=>{ if(j>=steps) return; c.fillStyle=col; c.fillRect(xs[j],Y(hi),bw,Math.max(2,Y(lo)-Y(hi)));
      const val=j===1?r.d:j===3?r.tax:hi; label(c,(j===1?'−':j===3?'+':'')+m2(val),xs[j]+bw/2,Y(hi)-18,col,15); label(c,cap,xs[j]+bw/2,bot+22+(j%2)*26,THEME.ink,14); });
    if(steps>=5&&r.items>1) label(c,'× '+r.items+' = '+m2(r.total),xs[4]+bw/2,Y(r.fin)-48,THEME.good,16);
    const L=[`${fmt(p.P)} × (1 − ${fmt(p.r)}/100) = ${m2(r.a)}`,`${m2(r.a)} × (1 + ${fmt(p.x)}/100) = ${m2(r.fin)}`]; if(r.items>1) L.push(`${m2(r.fin)} × ${r.items} = ${m2(r.total)}`);
    readout(c,L,W-330,24);
  }
  c.restore();
},
problems(p,r,ex){ const P=fmt(p.P), R=fmt(p.r), n=fmt(p.n); let cur;
  if(ex.id==='tip') cur={from:true,q:tx('q1.tip',{P,R,n:r.np}),steps:[`${P} × ${R} ÷ 100 = ${m2(r.tip)}`,`${P} + ${m2(r.tip)} = ${m2(r.tt)}`,`${m2(r.tt)} ÷ ${r.np} = ${m2(r.pp)}`],ans:m2(r.pp)};
  else if(ex.id==='votes') cur={from:true,q:tx('q1.votes',{P,R}),steps:[tx('s.votes',{R,P}),p.r>0?`${P} × 100 ÷ ${R} = ${fmt(r.whole,1)}`:'÷ 0'],ans:p.r>0?fmt(r.whole,1):'—'};
  else if(ex.id==='error') cur={from:true,q:tx('q1.error',{P,M:m2(r.meas)}),steps:[`${m2(r.meas)} − ${P} = ${m2(r.diff)}`,`${m2(r.diff)} ÷ ${P} × 100 = ${fmt(p.r)} %`],ans:fmt(p.r)+' %'};
  else if(ex.id==='loan') cur={from:true,q:tx('q1.loan',{P,R,m:r.m}),steps:[`i = ${R} ÷ 12 ÷ 100 = ${fmt(r.i,5)}`,`E = P·i(1 + i)ᵐ ÷ ((1 + i)ᵐ − 1) = ${m2(r.emi)}`,`${m2(r.emi)} × ${r.m} − ${P} = ${m2(r.int)}`],ans:tx('c.emi',{e:m2(r.emi)})+'; '+tx('v.int')+' = '+m2(r.int)};
  else if(ex.id==='shop') cur={from:true,q:tx('q1.shop',{P,R,x:fmt(p.x),n:r.items}),steps:[`${P} × (1 − ${R}/100) = ${m2(r.a)}`,`${m2(r.a)} × (1 + ${fmt(p.x)}/100) = ${m2(r.fin)}`,`${m2(r.fin)} × ${r.items} = ${m2(r.total)}`],ans:m2(r.total)};
  else if(ex.id==='town') cur={from:true,q:tx('q1.town',{P,R,n}),steps:[`P(1 + R/100)ⁿ = ${P} × ${fmt(r.g,3)}^${n}`,`= ${fmt(r.Aci,1)}`],ans:'≈ '+fmt(r.pop)};
  else cur={from:true,q:tx('q1.bank',{P,R,n}),steps:[`SI = ${P} × ${R} × ${n} ÷ 100 = ${m2(r.SI)}`,`A = ${P} × (1 + ${R}/100)^${n} = ${m2(r.Aci)}`,`CI = ${m2(r.Aci)} − ${P} = ${m2(r.CI)}`],ans:`SI = ${m2(r.SI)}; A = ${m2(r.Aci)}`};
  const P2=pick([5000,8000,12000]), R2=pick([5,6,8]), T2=pick([2,3,4]), S2=P2*R2*T2/100;
  const q2={q:tx('q2',{P:fmt(P2),R:R2,T:T2}),steps:[`SI = P × R × n ÷ 100 = ${fmt(P2)} × ${R2} × ${T2} ÷ 100 = ${fmt(S2)}`,`A = ${fmt(P2)} + ${fmt(S2)} = ${fmt(P2+S2)}`],ans:`SI = ${fmt(S2)}; A = ${fmt(P2+S2)}`};
  const P3=pick([10000,20000,25000]), R3=pick([5,10,20]), A1=P3*(1+R3/100), A2=A1*(1+R3/100);
  const q3={q:tx('q3',{P:fmt(P3),R:R3}),steps:[`${fmt(P3)} × ${fmt(1+R3/100)} = ${fmt(A1)}`,`${fmt(A1)} × ${fmt(1+R3/100)} = ${fmt(A2)}`,`CI = ${fmt(A2)} − ${fmt(P3)} = ${fmt(A2-P3)}`],ans:`CI = ${fmt(A2-P3)}`};
  const M=pick([1000,1500,2500]), d4=pick([10,20,25]), g4=pick([5,12,18]), a4=M*(1-d4/100), f4=a4*(1+g4/100);
  const q4={q:tx('q4',{M:fmt(M),d:d4,g:g4}),steps:[`${fmt(M)} × (1 − ${d4}/100) = ${m2(a4)}`,`${m2(a4)} × (1 + ${g4}/100) = ${m2(f4)}`],ans:m2(f4)};
  const R5=pick([10,20,25,40,50,75]), W5=pick([80,120,200,240,400]), P5=W5*R5/100;
  const q5={q:tx('q5',{p:fmt(P5),r:R5}),steps:[tx('s.votes',{R:R5,P:fmt(P5)}),`${fmt(P5)} × 100 ÷ ${R5} = ${W5}`],ans:String(W5)};
  const T6=pick([200,250,400,500,800]), E6=pick([2,4,5,8,10]), M6=T6*(1+E6/100);
  const q6={q:tx('q6',{t:T6,m:fmt(M6)}),steps:[`${fmt(M6)} − ${T6} = ${fmt(M6-T6)}`,`${fmt(M6-T6)} ÷ ${T6} × 100 = ${E6} %`],ans:E6+' %'};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const ex=x.ex, K=x.KW, low=x.raw.toLowerCase(), has=(t,l)=>x.has(t,l||[]), starts=(t,l)=>(l||[]).some(w=>t.startsWith(w));
  // numbers are read here (not from the shared reader): "10,000" and "1,00,000" keep their commas, "20k" and "1.5 lakh" are scaled
  const toks=[...low.matchAll(/\d{1,3}(?:,\d{2,3})+(?:\.\d+)?|\d+(?:\.\d+)?/g)];
  let s=low; toks.forEach(m=>{ s=s.slice(0,m.index)+'0'.repeat(m[0].length)+s.slice(m.index+m[0].length); }); s=s.replace(/[,;:]/g,'|');
  (K.split||[]).forEach(w=>{ s=s.split(' '+w+' ').join(' '+'|'.repeat(w.length)+' '); });
  const clause=at=>{ const a=s.lastIndexOf('|',at)+1, e=s.indexOf('|',at); return low.slice(a,e<0?low.length:e); };
  const pcts=[], amts=[]; let yrs=null, mos=null, items=null;
  toks.forEach(m=>{ let v=+m[0].replace(/,/g,''); const aft=low.slice(m.index+m[0].length,m.index+m[0].length+28).replace(/^\s+/,''), cl=clause(m.index);
    if(aft.startsWith('%')||starts(aft,K.pct)){ pcts.push({v,cl}); return; }
    let rest=aft; const L=(K.lakh||[]).find(w=>aft.startsWith(w)), T=(K.thou||[]).find(w=>aft.startsWith(w));
    if(L){ v*=1e5; rest=aft.slice(L.length).trim(); } else if(T){ v*=1e3; rest=aft.slice(T.length).trim(); } else if(/^k\b/.test(aft)){ v*=1e3; rest=aft.slice(1).trim(); }
    if(starts(rest,K.yr)) yrs=v; else if(starts(rest,K.mo)) mos=v; else if(starts(rest,K.item)) items=v; else amts.push(v); });
  const lab=k=>exT(this,ex,k);
  if(amts.length){ const P=Math.max(...amts); setP('P',P,lab('lP')+' = '+fmt(P)); }
  let gr=false, gx=false;
  pcts.forEach(o=>{ if(has(o.cl,K.tax)&&!gx){ setP('x',o.v,tx('v.tax')+' = '+o.v+' %'); gx=true; } else if(has(o.cl,K.disc)&&!gr){ setP('r',o.v,lab('lr')+' = '+o.v+' %'); gr=true; }
    else if(!gr){ setP('r',o.v,lab('lr')+' = '+o.v+' %'); gr=true; } else if(!gx){ setP('x',o.v,tx('v.tax')+' = '+o.v+' %'); gx=true; } });
  if(yrs!=null) setP('n',yrs,lab('ln')+' = '+fmt(yrs)); else if(mos!=null) setP('n',mos/12,tx('v.m')+' = '+fmt(mos)); else if(items!=null) setP('n',items,lab('ln')+' = '+fmt(items));
  nums.forEach(n=>{ n.kind='used'; }); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","bank deposit of 10000 at 6 % a year for 5 years","bank",{"P":10000,"r":6,"n":5}],
  ["en","phone loan 20000 at 12 % for 24 months, monthly EMI","loan",{"P":20000,"r":12,"n":2}],
  ["en","price 2000, 20 % off, then 18 % GST","shop",{"P":2000,"r":20,"x":18}],
  ["en","town population 50,000 growing 2 % per year for 10 years","town",{"P":50000,"r":2,"n":10}],
  ["en","loan of 1.5 lakh at 10 % for 3 years","loan",{"P":150000,"r":10,"n":3}],
  ["es","depósito de 10000 en el banco al 5 % anual durante 3 años","bank",{"P":10000,"r":5,"n":3}],
  ["es","precio 1500, 10 % de descuento y 8 % de impuesto","shop",{"P":1500,"r":10,"x":8}],
  ["hi","बैंक में 10000 रुपये 6 प्रतिशत वार्षिक दर से 5 साल के लिए जमा","bank",{"P":10000,"r":6,"n":5}],
  ["hi","कस्बे की जनसंख्या 40000, हर साल 3 प्रतिशत वृद्धि, 8 साल बाद","town",{"P":40000,"r":3,"n":8}],
  ["te","ఫోన్ రుణం 20000, వడ్డీ రేటు 12 శాతం, 24 నెలల వాయిదాలు","loan",{"P":20000,"r":12,"n":2}],
  ["ta","விலை 2000, 20 % தள்ளுபடி, பிறகு 18 % ஜிஎஸ்டி","shop",{"P":2000,"r":20,"x":18}],
  ["kn","ಪಟ್ಟಣದ ಜನಸಂಖ್ಯೆ 50000, ವರ್ಷಕ್ಕೆ 3 % ಹೆಚ್ಚಳ, 10 ವರ್ಷ","town",{"P":50000,"r":3,"n":10}],
  ["kn","ಬ್ಯಾಂಕ್ ಠೇವಣಿ 20000, ಬಡ್ಡಿದರ 7 %, 4 ವರ್ಷ","bank",{"P":20000,"r":7,"n":4}],
  ["en", "restaurant tip of 15% on 1200, shared among 4 friends", "tip", {"P": 1200, "r": 15}],
  ["en", "votes: 300 votes are 25% of all the votes, find the whole", "votes", {"P": 300, "r": 25}],
  ["en", "percent error: true mass 500 g, the scale reads 4% high", "error", {"P": 500, "r": 4}],
  ["es", "cuenta del restaurante 1200 con propina del 15%, entre 4 amigos", "tip", {"P": 1200, "r": 15}],
  ["es", "votos: 300 votos son el 25% del total", "votes", {"P": 300, "r": 25}],
  ["es", "porcentaje de error de la báscula: masa real 500 g, marca un 4% más", "error", {"P": 500, "r": 4}],
  ["hi", "रेस्तराँ में 1200 पर 15% टिप, 4 दोस्तों में", "tip", {"P": 1200, "r": 15}],
  ["hi", "वोट: 300 वोट कुल वोटों का 25% हैं", "votes", {"P": 300, "r": 25}],
  ["hi", "प्रतिशत त्रुटि: सही द्रव्यमान 500 g, तराज़ू 4% ज़्यादा", "error", {"P": 500, "r": 4}],
  ["te", "రెస్టారెంట్ బిల్లు 1200, 15% టిప్, 4 మంది స్నేహితులు", "tip", {"P": 1200, "r": 15}],
  ["te", "ఓట్లు: 300 ఓట్లు మొత్తం ఓట్లలో 25%", "votes", {"P": 300, "r": 25}],
  ["te", "శాతం దోషం: నిజ ద్రవ్యరాశి 500 g, త్రాసు 4% ఎక్కువ", "error", {"P": 500, "r": 4}],
  ["ta", "உணவக ரசீது 1200, 15% டிப், 4 நண்பர்கள்", "tip", {"P": 1200, "r": 15}],
  ["ta", "வாக்கு: 300 வாக்குகள் மொத்தத்தில் 25%", "votes", {"P": 300, "r": 25}],
  ["ta", "சதவீதப் பிழை: உண்மை நிறை 500 g, தராசு 4% அதிகம்", "error", {"P": 500, "r": 4}],
  ["kn", "ರೆಸ್ಟೋರೆಂಟ್ ಬಿಲ್ 1200, 15% ಟಿಪ್, 4 ಗೆಳೆಯರು", "tip", {"P": 1200, "r": 15}],
  ["kn", "ಮತಗಳು: 300 ಮತಗಳು ಒಟ್ಟು ಮತಗಳ 25%", "votes", {"P": 300, "r": 25}],
  ["kn", "ಶೇಕಡಾ ದೋಷ: ನಿಜ ದ್ರವ್ಯರಾಶಿ 500 g, ತಕ್ಕಡಿ 4% ಹೆಚ್ಚು", "error", {"P": 500, "r": 4}]
],
// every string, by language; keys are written without the "interest." prefix
i18n:{
 en:{
  "name":"Percentages & Interest",
  "fsub":"P = principal (starting amount), R = rate % per year, n = years; compound interest CI = A − P;  a change of p %: new = old × (1 ± p/100)",
  "idea":"A percentage is a part of 100. Simple interest grows by the same amount every year; compound interest grows on the growing amount.",
  "p.P":"P: amount, price or population","p.r":"R: rate % (or discount %)","p.n":"n: years (or items)","p.x":"x: tax % (GST / sales tax)",
  "ex.bank":"🏦 Bank savings","ex.loan":"📱 Phone loan on EMI","ex.shop":"🏷️ Price after discount + tax","ex.town":"🏙️ Population growth",
  "bank.lP":"principal P","bank.lr":"interest rate R","bank.ln":"years n",
  "loan.lP":"loan amount P","loan.lr":"interest rate R","loan.ln":"years n",
  "shop.lP":"marked price P","shop.lr":"discount R","shop.ln":"items n",
  "town.lP":"population now P","town.lr":"growth rate R","town.ln":"years n",
  "v.si":"simple interest","v.asi":"amount with simple interest","v.aci":"amount with compound interest","v.ci":"compound interest","v.gap":"compound − simple",
  "v.m":"months","v.i":"monthly rate","v.emi":"EMI (monthly payment)","v.tot":"total paid","v.int":"total interest",
  "v.after":"price after discount","v.tax":"tax x","v.each":"final price (each)","v.total":"total for n items","v.pop":"population after n years","v.simple":"with simple growth",
  "t1.bank":"Simple interest: {P} × {R} × {n} ÷ 100 = {SI}, so the amount becomes {Asi}.",
  "t2.bank":"Compound interest earns interest on interest: {P} × (1 + {R}/100)^{n} = {Aci}, which is {gap} more.",
  "t3.bank":"Ask: about how many years to double at {R} %? (Rule of 72: 72 ÷ {R} ≈ {y}; exactly {ye}.)",
  "t4.bank":"Banks often compound every quarter or month: the more often, the slightly more you earn.",
  "t1.loan":"Monthly rate i = {R} % ÷ 12 = {i} %; over {m} months the EMI is {emi}.",
  "t2.loan":"Total paid: {emi} × {m} = {tot}, that is {P} borrowed + {int} interest.",
  "t3.loan":"Ask: why does a longer loan have a smaller EMI but more interest in total?",
  "t4.loan":"Each EMI first pays that month's interest and the rest cuts what you owe, so you pay less than simple interest on the full amount ({si}).",
  "t1.shop":"{R} % off: {P} − {d} = {a}.",
  "t2.shop":"Then {x} % tax on the reduced price: {a} + {tx} = {f} each; for {n} items: {tot}.",
  "t3.shop":"Ask: is \"{R} % off, then {x} % tax\" the same as \"tax first, then the discount\"? (Yes: both multiply by {m1} × {m2}.)",
  "t4.shop":"In one step: {f} ÷ {P} = {k}, a net change of {pc} %. Percentages of different amounts do not simply add.",
  "t1.town":"Growing {R} % a year compounds: {P} × {g}^{n} ≈ {pop}.",
  "t2.town":"Adding {R} % of the starting population each year (simple growth) would give only {si}.",
  "t3.town":"Ask: in about how many years would the population double? (72 ÷ {R} ≈ {y} years)",
  "t4.town":"With a minus sign the same formula gives depreciation: losing {R} % a year, {P} becomes {dep} in {n} years.",
  "q1.bank":"On the board: {P} is deposited at {R} % a year for {n} years. Find the simple interest, and the amount with yearly compound interest.",
  "q1.loan":"On the board: a loan of {P} at {R} % a year is repaid in {m} equal monthly payments. Find the EMI and the total interest.",
  "q1.shop":"On the board: an item marked {P} has {R} % off, then {x} % tax is added. How much do {n} of them cost?",
  "q1.town":"On the board: a town of {P} people grows by {R} % a year. What will its population be after {n} years?",
  "q2":"Find the simple interest on {P} at {R} % a year for {T} years. What is the amount?",
  "q3":"Find the compound interest on {P} at {R} % a year for 2 years, compounded yearly.",
  "q4":"A jacket is marked {M}. The shop gives {d} % off and then adds {g} % tax. What is the final price?",
  "c.yr":"years","c.si":"simple","c.ci":"compound","c.month":"{m} of {M} EMIs paid","c.p":"price","c.after":"after discount","c.final":"to pay","c.lent":"borrowed","c.paid":"total paid","c.emi":"EMI = {e}",
  "ex.tip":"🍽️ Restaurant tip",
  "ex.votes":"🗳️ Votes: find the whole",
  "ex.error":"⚖️ Percent error of a scale",
  "tip.lP":"bill",
  "tip.lr":"tip rate",
  "tip.ln":"people sharing",
  "votes.lP":"votes for the winner",
  "votes.lr":"share of all votes",
  "votes.ln":"rounds",
  "error.lP":"true value",
  "error.lr":"percent error",
  "error.ln":"readings",
  "v.tipamt":"tip",
  "v.whole":"whole (100 %)",
  "v.meas":"measured value",
  "v.diff":"error",
  "t1.tip":"A {R} % tip on {P} is {t}, so the bill comes to {T}.",
  "t2.tip":"Rewrite in one step: {P} × {m} = {T} (adding {R} % means multiplying by 1 + {R}/100).",
  "t3.tip":"Shared equally by {n} people: {e} each.",
  "t4.tip":"Tips, sales tax and markups are all 'a percent more' problems.",
  "t1.votes":"{P} is {R} % of the whole, so 1 % is {P} ÷ {R} and 100 % is {W}.",
  "t1.vz":"With 0 % nothing can be found: the part is zero whatever the whole.",
  "t2.votes":"Part = percent × whole ÷ 100; any one of the three can be found from the other two: here part {P} and percent {R} % give the whole.",
  "t3.votes":"Ask: 20 % of a class is 6 students. How many students are in the class? (30)",
  "t4.votes":"Elections, surveys and exam marks all ask for a part, a percent or a whole.",
  "t1.error":"The true value is {P}; the scale shows {M}, an error of {d}. Percent error = {d} ÷ {P} × 100 = {R} %.",
  "t2.error":"Percent error compares the error with the true value, so the same error matters more for small amounts.",
  "t3.error":"Ask: an error of 5 g in 50 g or in 5000 g: which is worse? (50 g: 10 % against 0.1 %.)",
  "t4.error":"Scientists and shopkeepers check scales with known weights to find the percent error.",
  "q1.tip":"On the board: a bill of {P} with a {R} % tip is shared by {n} people. How much does each pay?",
  "q1.votes":"On the board: {P} is {R} % of a number. Find the number.",
  "s.votes":"{R} % → {P}, so 100 % → {P} × 100 ÷ {R}",
  "q1.error":"On the board: the true value is {P} and the scale reads {M}. Find the percent error.",
  "q5":"{p} is {r} % of what number?",
  "q6":"A 'true' length of {t} mm is measured as {m} mm. What is the percent error?",
  "c.whole":"part → whole: × 100 ÷ percent",
  "c.perr":"percent error = error ÷ true value × 100"
 },
 es:{
  "name":"Porcentajes e interés",
  "fsub":"P = capital (cantidad inicial), R = tasa % anual, n = años; interés compuesto I = A − P;  un cambio de p %: nuevo = antes × (1 ± p/100)",
  "idea":"Un porcentaje es una parte de 100. El interés simple crece lo mismo cada año; el compuesto crece sobre la cantidad que va creciendo.",
  "p.P":"P: cantidad, precio o población","p.r":"R: tasa % (o descuento %)","p.n":"n: años (o artículos)","p.x":"x: impuesto % (IVA)",
  "ex.bank":"🏦 Ahorro en el banco","ex.loan":"📱 Celular a crédito en cuotas","ex.shop":"🏷️ Precio con descuento + impuesto","ex.town":"🏙️ Crecimiento de la población",
  "bank.lP":"capital P","bank.lr":"tasa de interés R","bank.ln":"años n",
  "loan.lP":"monto del préstamo P","loan.lr":"tasa de interés R","loan.ln":"años n",
  "shop.lP":"precio marcado P","shop.lr":"descuento R","shop.ln":"artículos n",
  "town.lP":"población actual P","town.lr":"tasa de crecimiento R","town.ln":"años n",
  "v.si":"interés simple","v.asi":"monto con interés simple","v.aci":"monto con interés compuesto","v.ci":"interés compuesto","v.gap":"compuesto − simple",
  "v.m":"meses","v.i":"tasa mensual","v.emi":"cuota mensual","v.tot":"total pagado","v.int":"interés total",
  "v.after":"precio con descuento","v.tax":"impuesto x","v.each":"precio final (cada uno)","v.total":"total por n artículos","v.pop":"población tras n años","v.simple":"con crecimiento simple",
  "t1.bank":"Interés simple: {P} × {R} × {n} ÷ 100 = {SI}, así que el monto llega a {Asi}.",
  "t2.bank":"El interés compuesto gana interés sobre el interés: {P} × (1 + {R}/100)^{n} = {Aci}, es decir {gap} más.",
  "t3.bank":"Pregunta: ¿en cuántos años se duplica al {R} %? (Regla del 72: 72 ÷ {R} ≈ {y}; exactamente {ye}.)",
  "t4.bank":"Los bancos suelen capitalizar cada trimestre o cada mes: cuanto más seguido, un poco más se gana.",
  "t1.loan":"Tasa mensual i = {R} % ÷ 12 = {i} %; en {m} meses la cuota es {emi}.",
  "t2.loan":"Total pagado: {emi} × {m} = {tot}, es decir {P} prestados + {int} de interés.",
  "t3.loan":"Pregunta: ¿por qué un préstamo más largo tiene cuotas más bajas pero más interés en total?",
  "t4.loan":"Cada cuota paga primero el interés del mes y el resto reduce la deuda; por eso se paga menos que el interés simple sobre todo el monto ({si}).",
  "t1.shop":"{R} % de descuento: {P} − {d} = {a}.",
  "t2.shop":"Luego {x} % de impuesto sobre el precio rebajado: {a} + {tx} = {f} cada uno; por {n} artículos: {tot}.",
  "t3.shop":"Pregunta: ¿\"{R} % de descuento y luego {x} % de impuesto\" es igual que \"primero el impuesto y luego el descuento\"? (Sí: ambos multiplican por {m1} × {m2}.)",
  "t4.shop":"En un solo paso: {f} ÷ {P} = {k}, un cambio neto de {pc} %. Los porcentajes de cantidades distintas no se suman sin más.",
  "t1.town":"Crecer {R} % al año es crecimiento compuesto: {P} × {g}^{n} ≈ {pop}.",
  "t2.town":"Sumar cada año el {R} % de la población inicial (crecimiento simple) daría solo {si}.",
  "t3.town":"Pregunta: ¿en cuántos años se duplicaría la población? (72 ÷ {R} ≈ {y} años)",
  "t4.town":"Con signo menos, la misma fórmula da la depreciación: perdiendo {R} % al año, {P} queda en {dep} en {n} años.",
  "q1.bank":"En la pizarra: se depositan {P} al {R} % anual durante {n} años. Halla el interés simple y el monto con interés compuesto anual.",
  "q1.loan":"En la pizarra: un préstamo de {P} al {R} % anual se paga en {m} cuotas mensuales iguales. Halla la cuota y el interés total.",
  "q1.shop":"En la pizarra: un artículo marcado en {P} tiene {R} % de descuento y luego se suma {x} % de impuesto. ¿Cuánto cuestan {n}?",
  "q1.town":"En la pizarra: un pueblo de {P} habitantes crece {R} % al año. ¿Cuál será su población dentro de {n} años?",
  "q2":"Halla el interés simple de {P} al {R} % anual durante {T} años. ¿Cuál es el monto?",
  "q3":"Halla el interés compuesto de {P} al {R} % anual durante 2 años, capitalizado cada año.",
  "q4":"Una chaqueta está marcada en {M}. La tienda da {d} % de descuento y luego suma {g} % de impuesto. ¿Cuál es el precio final?",
  "c.yr":"años","c.si":"simple","c.ci":"compuesto","c.month":"{m} de {M} cuotas pagadas","c.p":"precio","c.after":"con descuento","c.final":"a pagar","c.lent":"prestado","c.paid":"total pagado","c.emi":"cuota = {e}",
  "ex.tip":"🍽️ Propina en el restaurante",
  "ex.votes":"🗳️ Votos: hallar el total",
  "ex.error":"⚖️ Error porcentual de una báscula",
  "tip.lP":"cuenta",
  "tip.lr":"porcentaje de propina",
  "tip.ln":"personas que pagan",
  "votes.lP":"votos del ganador",
  "votes.lr":"parte de todos los votos",
  "votes.ln":"rondas",
  "error.lP":"valor real",
  "error.lr":"error porcentual",
  "error.ln":"lecturas",
  "v.tipamt":"propina",
  "v.whole":"total (100 %)",
  "v.meas":"valor medido",
  "v.diff":"error",
  "t1.tip":"Una propina del {R} % sobre {P} es {t}, así que la cuenta sube a {T}.",
  "t2.tip":"En un solo paso: {P} × {m} = {T} (sumar un {R} % es multiplicar por 1 + {R}/100).",
  "t3.tip":"Repartido por igual entre {n} personas: {e} cada una.",
  "t4.tip":"Propinas, impuestos y recargos son problemas de «un tanto por ciento más».",
  "t1.votes":"{P} es el {R} % del total, así que el 1 % es {P} ÷ {R} y el 100 % es {W}.",
  "t1.vz":"Con un 0 % no se puede hallar nada: la parte es cero sea cual sea el total.",
  "t2.votes":"Parte = porcentaje × total ÷ 100; cualquiera de los tres se halla con los otros dos: aquí la parte {P} y el {R} % dan el total.",
  "t3.votes":"Pregunta: el 20 % de una clase son 6 estudiantes. ¿Cuántos hay en la clase? (30)",
  "t4.votes":"Elecciones, encuestas y notas de exámenes piden una parte, un porcentaje o un total.",
  "t1.error":"El valor real es {P}; la báscula marca {M}, un error de {d}. Error porcentual = {d} ÷ {P} × 100 = {R} %.",
  "t2.error":"El error porcentual compara el error con el valor real, así que el mismo error pesa más en cantidades pequeñas.",
  "t3.error":"Pregunta: un error de 5 g en 50 g o en 5000 g, ¿cuál es peor? (En 50 g: 10 % frente a 0.1 %.)",
  "t4.error":"Científicos y tenderos comprueban las básculas con pesas conocidas para hallar el error porcentual.",
  "q1.tip":"En la pizarra: una cuenta de {P} con un {R} % de propina se reparte entre {n} personas. ¿Cuánto paga cada una?",
  "q1.votes":"En la pizarra: {P} es el {R} % de un número. Halla el número.",
  "s.votes":"{R} % → {P}, así que 100 % → {P} × 100 ÷ {R}",
  "q1.error":"En la pizarra: el valor real es {P} y la báscula marca {M}. Halla el error porcentual.",
  "q5":"¿{p} es el {r} % de qué número?",
  "q6":"Una longitud real de {t} mm se mide como {m} mm. ¿Cuál es el error porcentual?",
  "c.whole":"parte → total: × 100 ÷ porcentaje",
  "c.perr":"error porcentual = error ÷ valor real × 100"
 },
 hi:{
  "name":"प्रतिशत और ब्याज",
  "fsub":"P = मूलधन, R = वार्षिक दर %, n = वर्ष; चक्रवृद्धि ब्याज CI = A − P;  p % का परिवर्तन: नया = पुराना × (1 ± p/100)",
  "idea":"प्रतिशत का अर्थ है 100 में से भाग। साधारण ब्याज हर वर्ष उतना ही बढ़ता है; चक्रवृद्धि ब्याज बढ़ती हुई राशि पर बढ़ता है।",
  "p.P":"P: राशि, मूल्य या जनसंख्या","p.r":"R: दर % (या छूट %)","p.n":"n: वर्ष (या वस्तुएँ)","p.x":"x: कर % (जीएसटी)",
  "ex.bank":"🏦 बैंक में बचत","ex.loan":"📱 ईएमआई पर फ़ोन का ऋण","ex.shop":"🏷️ छूट और कर के बाद मूल्य","ex.town":"🏙️ जनसंख्या वृद्धि",
  "bank.lP":"मूलधन P","bank.lr":"ब्याज दर R","bank.ln":"वर्ष n",
  "loan.lP":"ऋण राशि P","loan.lr":"ब्याज दर R","loan.ln":"वर्ष n",
  "shop.lP":"अंकित मूल्य P","shop.lr":"छूट R","shop.ln":"वस्तुएँ n",
  "town.lP":"वर्तमान जनसंख्या P","town.lr":"वृद्धि दर R","town.ln":"वर्ष n",
  "v.si":"साधारण ब्याज","v.asi":"साधारण ब्याज से मिश्रधन","v.aci":"चक्रवृद्धि ब्याज से मिश्रधन","v.ci":"चक्रवृद्धि ब्याज","v.gap":"चक्रवृद्धि − साधारण",
  "v.m":"महीने","v.i":"मासिक दर","v.emi":"मासिक किस्त (ईएमआई)","v.tot":"कुल भुगतान","v.int":"कुल ब्याज",
  "v.after":"छूट के बाद मूल्य","v.tax":"कर x","v.each":"अंतिम मूल्य (प्रति वस्तु)","v.total":"n वस्तुओं का कुल","v.pop":"n वर्ष बाद जनसंख्या","v.simple":"साधारण वृद्धि से",
  "t1.bank":"साधारण ब्याज: {P} × {R} × {n} ÷ 100 = {SI}, इसलिए मिश्रधन {Asi} हो जाता है।",
  "t2.bank":"चक्रवृद्धि ब्याज में ब्याज पर भी ब्याज मिलता है: {P} × (1 + {R}/100)^{n} = {Aci}, यानी {gap} अधिक।",
  "t3.bank":"पूछिए: {R} % पर राशि लगभग कितने वर्षों में दोगुनी होगी? (72 का नियम: 72 ÷ {R} ≈ {y}; ठीक-ठीक {ye}।)",
  "t4.bank":"बैंक अक्सर हर तिमाही या हर महीने चक्रवृद्धि करते हैं: जितनी अधिक बार, उतना थोड़ा अधिक लाभ।",
  "t1.loan":"मासिक दर i = {R} % ÷ 12 = {i} %; {m} महीनों के लिए ईएमआई {emi} है।",
  "t2.loan":"कुल भुगतान: {emi} × {m} = {tot}, यानी {P} ऋण + {int} ब्याज।",
  "t3.loan":"पूछिए: लंबी अवधि के ऋण की ईएमआई कम पर कुल ब्याज अधिक क्यों होता है?",
  "t4.loan":"हर किस्त पहले उस महीने का ब्याज चुकाती है, बाकी बकाया घटाती है; इसलिए पूरी राशि पर साधारण ब्याज ({si}) से कम देना पड़ता है।",
  "t1.shop":"{R} % छूट: {P} − {d} = {a}।",
  "t2.shop":"फिर घटे हुए मूल्य पर {x} % कर: {a} + {tx} = {f} प्रति वस्तु; {n} वस्तुओं के लिए: {tot}।",
  "t3.shop":"पूछिए: क्या \"पहले {R} % छूट फिर {x} % कर\" और \"पहले कर फिर छूट\" एक ही बात है? (हाँ: दोनों में {m1} × {m2} से गुणा होता है।)",
  "t4.shop":"एक ही चरण में: {f} ÷ {P} = {k}, यानी कुल {pc} % का परिवर्तन। अलग-अलग राशियों के प्रतिशत सीधे नहीं जुड़ते।",
  "t1.town":"हर वर्ष {R} % की वृद्धि चक्रवृद्धि होती है: {P} × {g}^{n} ≈ {pop}।",
  "t2.town":"हर वर्ष शुरुआती जनसंख्या का {R} % जोड़ने (साधारण वृद्धि) से केवल {si} होती।",
  "t3.town":"पूछिए: जनसंख्या लगभग कितने वर्षों में दोगुनी होगी? (72 ÷ {R} ≈ {y} वर्ष)",
  "t4.town":"ऋण चिह्न के साथ यही सूत्र मूल्यह्रास देता है: हर वर्ष {R} % घटने पर {P}, {n} वर्ष में {dep} रह जाता है।",
  "q1.bank":"बोर्ड पर: {P} को {R} % वार्षिक दर से {n} वर्ष के लिए जमा किया गया। साधारण ब्याज और वार्षिक चक्रवृद्धि से मिश्रधन ज्ञात कीजिए।",
  "q1.loan":"बोर्ड पर: {R} % वार्षिक दर पर {P} का ऋण {m} बराबर मासिक किस्तों में चुकाना है। ईएमआई और कुल ब्याज ज्ञात कीजिए।",
  "q1.shop":"बोर्ड पर: {P} अंकित मूल्य वाली वस्तु पर {R} % छूट है, फिर {x} % कर जुड़ता है। ऐसी {n} वस्तुओं का मूल्य क्या होगा?",
  "q1.town":"बोर्ड पर: {P} लोगों वाले कस्बे की जनसंख्या हर वर्ष {R} % बढ़ती है। {n} वर्ष बाद जनसंख्या कितनी होगी?",
  "q2":"{P} पर {R} % वार्षिक दर से {T} वर्ष का साधारण ब्याज ज्ञात कीजिए। मिश्रधन कितना होगा?",
  "q3":"{P} पर {R} % वार्षिक दर से 2 वर्ष का चक्रवृद्धि ब्याज ज्ञात कीजिए (ब्याज वार्षिक रूप से संयोजित)।",
  "q4":"एक जैकेट का अंकित मूल्य {M} है। दुकान {d} % छूट देती है और फिर {g} % कर जोड़ती है। अंतिम मूल्य क्या है?",
  "c.yr":"वर्ष","c.si":"साधारण","c.ci":"चक्रवृद्धि","c.month":"{M} में से {m} किस्तें चुकाईं","c.p":"मूल्य","c.after":"छूट के बाद","c.final":"देना है","c.lent":"ऋण","c.paid":"कुल भुगतान","c.emi":"ईएमआई = {e}",
  "ex.tip":"🍽️ रेस्तराँ में टिप",
  "ex.votes":"🗳️ वोट: पूर्ण ज्ञात करना",
  "ex.error":"⚖️ तराज़ू की प्रतिशत त्रुटि",
  "tip.lP":"बिल",
  "tip.lr":"टिप की दर",
  "tip.ln":"बाँटने वाले लोग",
  "votes.lP":"विजेता के वोट",
  "votes.lr":"कुल वोटों में हिस्सा",
  "votes.ln":"चक्कर",
  "error.lP":"सही मान",
  "error.lr":"प्रतिशत त्रुटि",
  "error.ln":"माप",
  "v.tipamt":"टिप",
  "v.whole":"पूर्ण (100 %)",
  "v.meas":"मापा गया मान",
  "v.diff":"त्रुटि",
  "t1.tip":"{P} पर {R} % टिप {t} है, इसलिए बिल {T} हो जाता है।",
  "t2.tip":"एक चरण में: {P} × {m} = {T} ({R} % जोड़ना यानी 1 + {R}/100 से गुणा)।",
  "t3.tip":"{n} लोगों में बराबर: हर एक {e}।",
  "t4.tip":"टिप, बिक्री कर और मार्कअप सब 'कुछ प्रतिशत अधिक' वाले प्रश्न हैं।",
  "t1.votes":"{P} पूर्ण का {R} % है, इसलिए 1 % = {P} ÷ {R} और 100 % = {W}।",
  "t1.vz":"0 % से कुछ ज्ञात नहीं होता: पूर्ण कुछ भी हो, भाग शून्य है।",
  "t2.votes":"भाग = प्रतिशत × पूर्ण ÷ 100; तीनों में से कोई भी बाकी दो से ज्ञात होता है: यहाँ भाग {P} और {R} % से पूर्ण मिलता है।",
  "t3.votes":"पूछिए: कक्षा का 20 % = 6 विद्यार्थी। कक्षा में कितने विद्यार्थी हैं? (30)",
  "t4.votes":"चुनाव, सर्वेक्षण और परीक्षा के अंक सब भाग, प्रतिशत या पूर्ण पूछते हैं।",
  "t1.error":"सही मान {P} है; तराज़ू {M} दिखाता है, त्रुटि {d}। प्रतिशत त्रुटि = {d} ÷ {P} × 100 = {R} %।",
  "t2.error":"प्रतिशत त्रुटि त्रुटि की तुलना सही मान से करती है, इसलिए वही त्रुटि छोटी मात्रा में ज़्यादा मायने रखती है।",
  "t3.error":"पूछिए: 50 g में 5 g की त्रुटि या 5000 g में: कौन बुरी है? (50 g: 10 % बनाम 0.1 %।)",
  "t4.error":"वैज्ञानिक और दुकानदार ज्ञात बाटों से तराज़ू जाँचकर प्रतिशत त्रुटि निकालते हैं।",
  "q1.tip":"बोर्ड पर: {P} का बिल, {R} % टिप के साथ, {n} लोगों में बाँटा गया। हर एक कितना देगा?",
  "q1.votes":"बोर्ड पर: {P} किसी संख्या का {R} % है। वह संख्या ज्ञात कीजिए।",
  "s.votes":"{R} % → {P}, इसलिए 100 % → {P} × 100 ÷ {R}",
  "q1.error":"बोर्ड पर: सही मान {P} है और तराज़ू {M} दिखाता है। प्रतिशत त्रुटि ज्ञात कीजिए।",
  "q5":"{p} किस संख्या का {r} % है?",
  "q6":"{t} mm की 'सही' लंबाई को {m} mm मापा गया। प्रतिशत त्रुटि क्या है?",
  "c.whole":"भाग → पूर्ण: × 100 ÷ प्रतिशत",
  "c.perr":"प्रतिशत त्रुटि = त्रुटि ÷ सही मान × 100"
 },
 te:{
  "name":"శాతాలు, వడ్డీ",
  "fsub":"P = అసలు, R = సంవత్సర వడ్డీ రేటు %, n = సంవత్సరాలు; చక్రవడ్డీ CI = A − P;  p % మార్పు: కొత్తది = పాతది × (1 ± p/100)",
  "idea":"శాతం అంటే 100లో భాగం. సాధారణ వడ్డీ ప్రతి సంవత్సరం ఒకేలా పెరుగుతుంది; చక్రవడ్డీ పెరుగుతున్న మొత్తంపై పెరుగుతుంది.",
  "p.P":"P: మొత్తం, ధర లేదా జనాభా","p.r":"R: రేటు % (లేదా రాయితీ %)","p.n":"n: సంవత్సరాలు (లేదా వస్తువులు)","p.x":"x: పన్ను % (జీఎస్టీ)",
  "ex.bank":"🏦 బ్యాంకులో పొదుపు","ex.loan":"📱 ఈఎంఐపై ఫోన్ రుణం","ex.shop":"🏷️ రాయితీ + పన్ను తర్వాత ధర","ex.town":"🏙️ జనాభా పెరుగుదల",
  "bank.lP":"అసలు P","bank.lr":"వడ్డీ రేటు R","bank.ln":"సంవత్సరాలు n",
  "loan.lP":"రుణ మొత్తం P","loan.lr":"వడ్డీ రేటు R","loan.ln":"సంవత్సరాలు n",
  "shop.lP":"ముద్రిత ధర P","shop.lr":"రాయితీ R","shop.ln":"వస్తువులు n",
  "town.lP":"ప్రస్తుత జనాభా P","town.lr":"పెరుగుదల రేటు R","town.ln":"సంవత్సరాలు n",
  "v.si":"సాధారణ వడ్డీ","v.asi":"సాధారణ వడ్డీతో మొత్తం","v.aci":"చక్రవడ్డీతో మొత్తం","v.ci":"చక్రవడ్డీ","v.gap":"చక్రవడ్డీ − సాధారణ వడ్డీ",
  "v.m":"నెలలు","v.i":"నెలవారీ రేటు","v.emi":"నెలవారీ వాయిదా (ఈఎంఐ)","v.tot":"మొత్తం చెల్లింపు","v.int":"మొత్తం వడ్డీ",
  "v.after":"రాయితీ తర్వాత ధర","v.tax":"పన్ను x","v.each":"చివరి ధర (ఒక్కోటి)","v.total":"n వస్తువుల మొత్తం","v.pop":"n సంవత్సరాల తర్వాత జనాభా","v.simple":"సాధారణ పెరుగుదలతో",
  "t1.bank":"సాధారణ వడ్డీ: {P} × {R} × {n} ÷ 100 = {SI}, కాబట్టి మొత్తం {Asi} అవుతుంది.",
  "t2.bank":"చక్రవడ్డీలో వడ్డీపై కూడా వడ్డీ వస్తుంది: {P} × (1 + {R}/100)^{n} = {Aci}, అంటే {gap} ఎక్కువ.",
  "t3.bank":"అడగండి: {R} % వద్ద సుమారు ఎన్ని సంవత్సరాల్లో రెట్టింపు అవుతుంది? (72 నియమం: 72 ÷ {R} ≈ {y}; కచ్చితంగా {ye}.)",
  "t4.bank":"బ్యాంకులు తరచుగా ప్రతి త్రైమాసికం లేదా ప్రతి నెలా చక్రవడ్డీ లెక్కిస్తాయి: ఎంత తరచుగా అయితే అంత కొంచెం ఎక్కువ రాబడి.",
  "t1.loan":"నెలవారీ రేటు i = {R} % ÷ 12 = {i} %; {m} నెలలకు ఈఎంఐ {emi}.",
  "t2.loan":"మొత్తం చెల్లింపు: {emi} × {m} = {tot}, అంటే {P} రుణం + {int} వడ్డీ.",
  "t3.loan":"అడగండి: ఎక్కువ కాలం రుణానికి ఈఎంఐ తక్కువ, కానీ మొత్తం వడ్డీ ఎక్కువ ఎందుకు?",
  "t4.loan":"ప్రతి వాయిదా ముందు ఆ నెల వడ్డీని కడుతుంది, మిగతాది బాకీని తగ్గిస్తుంది; అందుకే మొత్తం రుణంపై సాధారణ వడ్డీ ({si}) కంటే తక్కువ కడతాం.",
  "t1.shop":"{R} % రాయితీ: {P} − {d} = {a}.",
  "t2.shop":"తర్వాత తగ్గిన ధరపై {x} % పన్ను: {a} + {tx} = {f} ఒక్కోటి; {n} వస్తువులకు: {tot}.",
  "t3.shop":"అడగండి: \"ముందు {R} % రాయితీ, తర్వాత {x} % పన్ను\", \"ముందు పన్ను, తర్వాత రాయితీ\" ఒకటేనా? (అవును: రెండింటిలో {m1} × {m2} తో గుణిస్తాం.)",
  "t4.shop":"ఒకే దశలో: {f} ÷ {P} = {k}, అంటే నికర మార్పు {pc} %. వేర్వేరు మొత్తాలపై శాతాలను నేరుగా కలపలేం.",
  "t1.town":"సంవత్సరానికి {R} % పెరుగుదల చక్రవడ్డీలా పెరుగుతుంది: {P} × {g}^{n} ≈ {pop}.",
  "t2.town":"ప్రతి సంవత్సరం మొదటి జనాభాలో {R} % మాత్రమే కలిపితే (సాధారణ పెరుగుదల) {si} మాత్రమే అవుతుంది.",
  "t3.town":"అడగండి: జనాభా సుమారు ఎన్ని సంవత్సరాల్లో రెట్టింపు అవుతుంది? (72 ÷ {R} ≈ {y} సంవత్సరాలు)",
  "t4.town":"రుణ గుర్తుతో ఇదే సూత్రం తరుగుదలను ఇస్తుంది: ఏటా {R} % తగ్గితే {P}, {n} సంవత్సరాల్లో {dep} అవుతుంది.",
  "q1.bank":"బోర్డుపై: {P} ను సంవత్సరానికి {R} % రేటుతో {n} సంవత్సరాలకు జమ చేశారు. సాధారణ వడ్డీని, ఏటా చక్రవడ్డీతో మొత్తాన్ని కనుగొనండి.",
  "q1.loan":"బోర్డుపై: సంవత్సరానికి {R} % రేటుతో {P} రుణాన్ని {m} సమాన నెలవారీ వాయిదాల్లో తీర్చాలి. ఈఎంఐని, మొత్తం వడ్డీని కనుగొనండి.",
  "q1.shop":"బోర్డుపై: {P} ముద్రిత ధర గల వస్తువుపై {R} % రాయితీ, తర్వాత {x} % పన్ను కలుపుతారు. అలాంటి {n} వస్తువుల ధర ఎంత?",
  "q1.town":"బోర్డుపై: {P} మంది ఉన్న పట్టణ జనాభా ఏటా {R} % పెరుగుతుంది. {n} సంవత్సరాల తర్వాత జనాభా ఎంత?",
  "q2":"{P} పై సంవత్సరానికి {R} % రేటుతో {T} సంవత్సరాల సాధారణ వడ్డీ కనుగొనండి. మొత్తం ఎంత?",
  "q3":"{P} పై సంవత్సరానికి {R} % రేటుతో 2 సంవత్సరాల చక్రవడ్డీ కనుగొనండి (ఏటా చక్రవడ్డీ).",
  "q4":"ఒక జాకెట్ ముద్రిత ధర {M}. దుకాణం {d} % రాయితీ ఇచ్చి, తర్వాత {g} % పన్ను కలుపుతుంది. చివరి ధర ఎంత?",
  "c.yr":"సంవత్సరాలు","c.si":"సాధారణ","c.ci":"చక్రవడ్డీ","c.month":"{M}లో {m} వాయిదాలు చెల్లించారు","c.p":"ధర","c.after":"రాయితీ తర్వాత","c.final":"చెల్లించాల్సింది","c.lent":"రుణం","c.paid":"మొత్తం చెల్లింపు","c.emi":"ఈఎంఐ = {e}",
  "ex.tip":"🍽️ రెస్టారెంట్ టిప్",
  "ex.votes":"🗳️ ఓట్లు: మొత్తం కనుగొనడం",
  "ex.error":"⚖️ త్రాసు శాతం దోషం",
  "tip.lP":"బిల్లు",
  "tip.lr":"టిప్ రేటు",
  "tip.ln":"పంచుకునే వ్యక్తులు",
  "votes.lP":"విజేత ఓట్లు",
  "votes.lr":"మొత్తం ఓట్లలో వాటా",
  "votes.ln":"రౌండ్లు",
  "error.lP":"నిజ విలువ",
  "error.lr":"శాతం దోషం",
  "error.ln":"కొలతలు",
  "v.tipamt":"టిప్",
  "v.whole":"మొత్తం (100 %)",
  "v.meas":"కొలిచిన విలువ",
  "v.diff":"దోషం",
  "t1.tip":"{P} పై {R} % టిప్ {t}, కాబట్టి బిల్లు {T} అవుతుంది.",
  "t2.tip":"ఒకే అడుగులో: {P} × {m} = {T} ({R} % కలపడం అంటే 1 + {R}/100 తో గుణించడం).",
  "t3.tip":"{n} మందికి సమానంగా: ఒక్కొక్కరికి {e}.",
  "t4.tip":"టిప్, అమ్మకపు పన్ను, మార్కప్ అన్నీ 'కొంత శాతం ఎక్కువ' లెక్కలే.",
  "t1.votes":"{P} మొత్తంలో {R} %, కాబట్టి 1 % = {P} ÷ {R}, 100 % = {W}.",
  "t1.vz":"0 % తో ఏమీ కనుగొనలేం: మొత్తం ఏదైనా భాగం సున్నా.",
  "t2.votes":"భాగం = శాతం × మొత్తం ÷ 100; మూడింటిలో ఏదైనా మిగతా రెండింటితో కనుగొనవచ్చు: ఇక్కడ భాగం {P}, {R} % నుంచి మొత్తం.",
  "t3.votes":"అడగండి: తరగతిలో 20 % = 6 మంది. తరగతిలో ఎంత మంది? (30)",
  "t4.votes":"ఎన్నికలు, సర్వేలు, పరీక్ష మార్కులు భాగం, శాతం లేదా మొత్తం అడుగుతాయి.",
  "t1.error":"నిజ విలువ {P}; త్రాసు {M} చూపిస్తుంది, దోషం {d}. శాతం దోషం = {d} ÷ {P} × 100 = {R} %.",
  "t2.error":"శాతం దోషం దోషాన్ని నిజ విలువతో పోలుస్తుంది, కాబట్టి అదే దోషం చిన్న పరిమాణాల్లో ఎక్కువ ప్రభావం.",
  "t3.error":"అడగండి: 50 g లో 5 g దోషమా, 5000 g లోనా: ఏది ఎక్కువ చెడ్డది? (50 g: 10 %, 0.1 % తో పోలిస్తే.)",
  "t4.error":"శాస్త్రవేత్తలు, దుకాణదారులు తెలిసిన బరువులతో త్రాసును పరీక్షించి శాతం దోషం కనుగొంటారు.",
  "q1.tip":"బోర్డుపై: {P} బిల్లు, {R} % టిప్‌తో, {n} మంది పంచుకుంటారు. ఒక్కొక్కరు ఎంత?",
  "q1.votes":"బోర్డుపై: {P} ఒక సంఖ్యలో {R} %. ఆ సంఖ్య కనుగొనండి.",
  "s.votes":"{R} % → {P}, కాబట్టి 100 % → {P} × 100 ÷ {R}",
  "q1.error":"బోర్డుపై: నిజ విలువ {P}, త్రాసు {M} చూపిస్తుంది. శాతం దోషం కనుగొనండి.",
  "q5":"{p} ఏ సంఖ్యలో {r} %?",
  "q6":"{t} mm 'నిజ' పొడవును {m} mm గా కొలిచారు. శాతం దోషం ఎంత?",
  "c.whole":"భాగం → మొత్తం: × 100 ÷ శాతం",
  "c.perr":"శాతం దోషం = దోషం ÷ నిజ విలువ × 100"
 },
 ta:{
  "name":"சதவீதமும் வட்டியும்",
  "fsub":"P = அசல், R = ஆண்டு வட்டி வீதம் %, n = ஆண்டுகள்; கூட்டுவட்டி CI = A − P;  p % மாற்றம்: புதியது = பழையது × (1 ± p/100)",
  "idea":"சதவீதம் என்பது 100-இல் ஒரு பங்கு. தனிவட்டி ஒவ்வோர் ஆண்டும் அதே அளவு வளரும்; கூட்டுவட்டி வளர்ந்துவரும் தொகையின் மீது வளரும்.",
  "p.P":"P: தொகை, விலை அல்லது மக்கள்தொகை","p.r":"R: வீதம் % (அல்லது தள்ளுபடி %)","p.n":"n: ஆண்டுகள் (அல்லது பொருள்கள்)","p.x":"x: வரி % (ஜிஎஸ்டி)",
  "ex.bank":"🏦 வங்கிச் சேமிப்பு","ex.loan":"📱 இஎம்ஐ-யில் கைப்பேசிக் கடன்","ex.shop":"🏷️ தள்ளுபடி + வரிக்குப் பின் விலை","ex.town":"🏙️ மக்கள்தொகை வளர்ச்சி",
  "bank.lP":"அசல் P","bank.lr":"வட்டி வீதம் R","bank.ln":"ஆண்டுகள் n",
  "loan.lP":"கடன் தொகை P","loan.lr":"வட்டி வீதம் R","loan.ln":"ஆண்டுகள் n",
  "shop.lP":"குறித்த விலை P","shop.lr":"தள்ளுபடி R","shop.ln":"பொருள்கள் n",
  "town.lP":"தற்போதைய மக்கள்தொகை P","town.lr":"வளர்ச்சி வீதம் R","town.ln":"ஆண்டுகள் n",
  "v.si":"தனிவட்டி","v.asi":"தனிவட்டியுடன் தொகை","v.aci":"கூட்டுவட்டியுடன் தொகை","v.ci":"கூட்டுவட்டி","v.gap":"கூட்டுவட்டி − தனிவட்டி",
  "v.m":"மாதங்கள்","v.i":"மாத வீதம்","v.emi":"மாதத் தவணை (இஎம்ஐ)","v.tot":"மொத்தம் செலுத்தியது","v.int":"மொத்த வட்டி",
  "v.after":"தள்ளுபடிக்குப் பின் விலை","v.tax":"வரி x","v.each":"இறுதி விலை (ஒன்றுக்கு)","v.total":"n பொருள்களுக்கு மொத்தம்","v.pop":"n ஆண்டுகளுக்குப் பின் மக்கள்தொகை","v.simple":"தனி வளர்ச்சியில்",
  "t1.bank":"தனிவட்டி: {P} × {R} × {n} ÷ 100 = {SI}, எனவே தொகை {Asi} ஆகிறது.",
  "t2.bank":"கூட்டுவட்டியில் வட்டிக்கும் வட்டி கிடைக்கும்: {P} × (1 + {R}/100)^{n} = {Aci}, அதாவது {gap} அதிகம்.",
  "t3.bank":"கேளுங்கள்: {R} %-இல் தொகை சுமார் எத்தனை ஆண்டுகளில் இரட்டிப்பாகும்? (72 விதி: 72 ÷ {R} ≈ {y}; துல்லியமாக {ye}.)",
  "t4.bank":"வங்கிகள் பெரும்பாலும் காலாண்டுக்கு ஒருமுறை அல்லது மாதந்தோறும் கூட்டுவட்டி கணக்கிடுகின்றன: அடிக்கடி என்றால் சற்று அதிக வருமானம்.",
  "t1.loan":"மாத வீதம் i = {R} % ÷ 12 = {i} %; {m} மாதங்களுக்கு இஎம்ஐ {emi}.",
  "t2.loan":"மொத்தம் செலுத்தியது: {emi} × {m} = {tot}, அதாவது {P} கடன் + {int} வட்டி.",
  "t3.loan":"கேளுங்கள்: நீண்ட காலக் கடனுக்கு இஎம்ஐ குறைவு, ஆனால் மொத்த வட்டி அதிகம் — ஏன்?",
  "t4.loan":"ஒவ்வொரு தவணையும் முதலில் அந்த மாத வட்டியைச் செலுத்துகிறது, மீதி நிலுவையைக் குறைக்கிறது; எனவே முழுத் தொகைக்கான தனிவட்டியை ({si}) விடக் குறைவாகச் செலுத்துகிறோம்.",
  "t1.shop":"{R} % தள்ளுபடி: {P} − {d} = {a}.",
  "t2.shop":"பிறகு குறைந்த விலையில் {x} % வரி: {a} + {tx} = {f} ஒன்றுக்கு; {n} பொருள்களுக்கு: {tot}.",
  "t3.shop":"கேளுங்கள்: \"முதலில் {R} % தள்ளுபடி, பிறகு {x} % வரி\" என்பதும் \"முதலில் வரி, பிறகு தள்ளுபடி\" என்பதும் ஒன்றா? (ஆம்: இரண்டிலும் {m1} × {m2} ஆல் பெருக்குகிறோம்.)",
  "t4.shop":"ஒரே படியில்: {f} ÷ {P} = {k}, அதாவது நிகர மாற்றம் {pc} %. வெவ்வேறு தொகைகளின் சதவீதங்களை நேரடியாகக் கூட்ட முடியாது.",
  "t1.town":"ஆண்டுக்கு {R} % வளர்ச்சி கூட்டுவட்டி போல் வளரும்: {P} × {g}^{n} ≈ {pop}.",
  "t2.town":"ஒவ்வோர் ஆண்டும் தொடக்க மக்கள்தொகையின் {R} % மட்டும் கூட்டினால் (தனி வளர்ச்சி) {si} மட்டுமே கிடைக்கும்.",
  "t3.town":"கேளுங்கள்: மக்கள்தொகை சுமார் எத்தனை ஆண்டுகளில் இரட்டிப்பாகும்? (72 ÷ {R} ≈ {y} ஆண்டுகள்)",
  "t4.town":"கழித்தல் குறியுடன் இதே சூத்திரம் தேய்மானம் தரும்: ஆண்டுக்கு {R} % குறைந்தால் {P}, {n} ஆண்டுகளில் {dep} ஆகும்.",
  "q1.bank":"பலகையில்: {P} ஆண்டுக்கு {R} % வீதத்தில் {n} ஆண்டுகளுக்கு வைப்பு செய்யப்படுகிறது. தனிவட்டியையும் ஆண்டுக் கூட்டுவட்டியுடன் தொகையையும் காண்க.",
  "q1.loan":"பலகையில்: ஆண்டுக்கு {R} % வீதத்தில் {P} கடன் {m} சம மாதத் தவணைகளில் திருப்பிச் செலுத்தப்படுகிறது. இஎம்ஐ-யையும் மொத்த வட்டியையும் காண்க.",
  "q1.shop":"பலகையில்: {P} குறித்த விலையுள்ள பொருளுக்கு {R} % தள்ளுபடி, பிறகு {x} % வரி சேர்க்கப்படுகிறது. அத்தகைய {n} பொருள்களின் விலை என்ன?",
  "q1.town":"பலகையில்: {P} பேர் உள்ள நகரத்தின் மக்கள்தொகை ஆண்டுக்கு {R} % வளர்கிறது. {n} ஆண்டுகளுக்குப் பின் மக்கள்தொகை என்ன?",
  "q2":"{P}-க்கு ஆண்டுக்கு {R} % வீதத்தில் {T} ஆண்டுகளுக்குத் தனிவட்டி காண்க. தொகை என்ன?",
  "q3":"{P}-க்கு ஆண்டுக்கு {R} % வீதத்தில் 2 ஆண்டுகளுக்குக் கூட்டுவட்டி காண்க (ஆண்டுதோறும் கூட்டப்படும்).",
  "q4":"ஒரு ஜாக்கெட்டின் குறித்த விலை {M}. கடை {d} % தள்ளுபடி தந்து, பிறகு {g} % வரி சேர்க்கிறது. இறுதி விலை என்ன?",
  "c.yr":"ஆண்டுகள்","c.si":"தனி","c.ci":"கூட்டு","c.month":"{M}-இல் {m} தவணைகள் செலுத்தப்பட்டன","c.p":"விலை","c.after":"தள்ளுபடிக்குப் பின்","c.final":"செலுத்த வேண்டியது","c.lent":"கடன்","c.paid":"மொத்தம் செலுத்தியது","c.emi":"இஎம்ஐ = {e}",
  "ex.tip":"🍽️ உணவக டிப்",
  "ex.votes":"🗳️ வாக்குகள்: முழுமையைக் காணல்",
  "ex.error":"⚖️ தராசின் சதவீதப் பிழை",
  "tip.lP":"ரசீது",
  "tip.lr":"டிப் வீதம்",
  "tip.ln":"பகிர்ந்துகொள்வோர்",
  "votes.lP":"வெற்றியாளரின் வாக்குகள்",
  "votes.lr":"மொத்த வாக்குகளில் பங்கு",
  "votes.ln":"சுற்றுகள்",
  "error.lP":"உண்மை மதிப்பு",
  "error.lr":"சதவீதப் பிழை",
  "error.ln":"அளவீடுகள்",
  "v.tipamt":"டிப்",
  "v.whole":"முழுமை (100 %)",
  "v.meas":"அளந்த மதிப்பு",
  "v.diff":"பிழை",
  "t1.tip":"{P} மீது {R} % டிப் {t}; எனவே ரசீது {T} ஆகிறது.",
  "t2.tip":"ஒரே படியில்: {P} × {m} = {T} ({R} % சேர்ப்பது 1 + {R}/100 ஆல் பெருக்குவதே).",
  "t3.tip":"{n} பேருக்குச் சமமாக: ஒவ்வொருவருக்கும் {e}.",
  "t4.tip":"டிப், விற்பனை வரி, கூடுதல் விலை எல்லாம் 'சில சதவீதம் அதிகம்' கணக்குகள்.",
  "t1.votes":"{P} என்பது முழுமையில் {R} %; எனவே 1 % = {P} ÷ {R}, 100 % = {W}.",
  "t1.vz":"0 % கொண்டு எதையும் காண முடியாது: முழுமை எதுவானாலும் பகுதி பூஜ்ஜியம்.",
  "t2.votes":"பகுதி = சதவீதம் × முழுமை ÷ 100; மூன்றில் எதையும் மற்ற இரண்டால் காணலாம்: இங்கே பகுதி {P}, {R} % இலிருந்து முழுமை.",
  "t3.votes":"கேளுங்கள்: வகுப்பில் 20 % = 6 மாணவர்கள். வகுப்பில் எத்தனை பேர்? (30)",
  "t4.votes":"தேர்தல்கள், கணக்கெடுப்புகள், தேர்வு மதிப்பெண்கள் பகுதி, சதவீதம் அல்லது முழுமையைக் கேட்கின்றன.",
  "t1.error":"உண்மை மதிப்பு {P}; தராசு {M} காட்டுகிறது, பிழை {d}. சதவீதப் பிழை = {d} ÷ {P} × 100 = {R} %.",
  "t2.error":"சதவீதப் பிழை பிழையை உண்மை மதிப்புடன் ஒப்பிடுகிறது; எனவே அதே பிழை சிறிய அளவுகளில் அதிக முக்கியம்.",
  "t3.error":"கேளுங்கள்: 50 g இல் 5 g பிழையா, 5000 g இலா: எது மோசம்? (50 g: 10 %, 0.1 % உடன் ஒப்பிட.)",
  "t4.error":"அறிவியலாளர்களும் கடைக்காரர்களும் தெரிந்த எடைகளால் தராசைச் சோதித்துச் சதவீதப் பிழையைக் காண்கின்றனர்.",
  "q1.tip":"பலகையில்: {P} ரசீது, {R} % டிப்புடன், {n} பேர் பகிர்கின்றனர். ஒவ்வொருவரும் எவ்வளவு?",
  "q1.votes":"பலகையில்: {P} என்பது ஓர் எண்ணின் {R} %. அந்த எண்ணைக் காண்க.",
  "s.votes":"{R} % → {P}, எனவே 100 % → {P} × 100 ÷ {R}",
  "q1.error":"பலகையில்: உண்மை மதிப்பு {P}, தராசு {M} காட்டுகிறது. சதவீதப் பிழையைக் காண்க.",
  "q5":"{p} எந்த எண்ணின் {r} %?",
  "q6":"{t} mm 'உண்மை' நீளம் {m} mm என அளக்கப்பட்டது. சதவீதப் பிழை என்ன?",
  "c.whole":"பகுதி → முழுமை: × 100 ÷ சதவீதம்",
  "c.perr":"சதவீதப் பிழை = பிழை ÷ உண்மை மதிப்பு × 100"
 },
 kn:{
  "name":"ಶೇಕಡಾ ಮತ್ತು ಬಡ್ಡಿ",
  "fsub":"P = ಅಸಲು, R = ವಾರ್ಷಿಕ ಬಡ್ಡಿದರ %, n = ವರ್ಷಗಳು; ಚಕ್ರಬಡ್ಡಿ CI = A − P;  p % ಬದಲಾವಣೆ: ಹೊಸದು = ಹಳೆಯದು × (1 ± p/100)",
  "idea":"ಶೇಕಡಾ ಎಂದರೆ 100 ರಲ್ಲಿ ಒಂದು ಭಾಗ. ಸರಳ ಬಡ್ಡಿ ಪ್ರತಿ ವರ್ಷ ಅಷ್ಟೇ ಬೆಳೆಯುತ್ತದೆ; ಚಕ್ರಬಡ್ಡಿ ಬೆಳೆಯುತ್ತಿರುವ ಮೊತ್ತದ ಮೇಲೆ ಬೆಳೆಯುತ್ತದೆ.",
  "p.P":"P: ಮೊತ್ತ, ಬೆಲೆ ಅಥವಾ ಜನಸಂಖ್ಯೆ","p.r":"R: ದರ % (ಅಥವಾ ರಿಯಾಯಿತಿ %)","p.n":"n: ವರ್ಷಗಳು (ಅಥವಾ ವಸ್ತುಗಳು)","p.x":"x: ತೆರಿಗೆ % (ಜಿಎಸ್‌ಟಿ)",
  "ex.bank":"🏦 ಬ್ಯಾಂಕ್ ಉಳಿತಾಯ","ex.loan":"📱 ಇಎಂಐ ಮೇಲೆ ಫೋನ್ ಸಾಲ","ex.shop":"🏷️ ರಿಯಾಯಿತಿ + ತೆರಿಗೆಯ ನಂತರದ ಬೆಲೆ","ex.town":"🏙️ ಜನಸಂಖ್ಯೆಯ ಬೆಳವಣಿಗೆ",
  "bank.lP":"ಅಸಲು P","bank.lr":"ಬಡ್ಡಿದರ R","bank.ln":"ವರ್ಷಗಳು n",
  "loan.lP":"ಸಾಲದ ಮೊತ್ತ P","loan.lr":"ಬಡ್ಡಿದರ R","loan.ln":"ವರ್ಷಗಳು n",
  "shop.lP":"ಗುರುತಿಸಿದ ಬೆಲೆ P","shop.lr":"ರಿಯಾಯಿತಿ R","shop.ln":"ವಸ್ತುಗಳು n",
  "town.lP":"ಈಗಿನ ಜನಸಂಖ್ಯೆ P","town.lr":"ಬೆಳವಣಿಗೆ ದರ R","town.ln":"ವರ್ಷಗಳು n",
  "v.si":"ಸರಳ ಬಡ್ಡಿ","v.asi":"ಸರಳ ಬಡ್ಡಿಯೊಂದಿಗೆ ಮೊತ್ತ","v.aci":"ಚಕ್ರಬಡ್ಡಿಯೊಂದಿಗೆ ಮೊತ್ತ","v.ci":"ಚಕ್ರಬಡ್ಡಿ","v.gap":"ಚಕ್ರಬಡ್ಡಿ − ಸರಳ ಬಡ್ಡಿ",
  "v.m":"ತಿಂಗಳುಗಳು","v.i":"ಮಾಸಿಕ ದರ","v.emi":"ಮಾಸಿಕ ಕಂತು (ಇಎಂಐ)","v.tot":"ಒಟ್ಟು ಪಾವತಿ","v.int":"ಒಟ್ಟು ಬಡ್ಡಿ",
  "v.after":"ರಿಯಾಯಿತಿಯ ನಂತರದ ಬೆಲೆ","v.tax":"ತೆರಿಗೆ x","v.each":"ಅಂತಿಮ ಬೆಲೆ (ಪ್ರತಿಯೊಂದಕ್ಕೆ)","v.total":"n ವಸ್ತುಗಳ ಒಟ್ಟು","v.pop":"n ವರ್ಷಗಳ ನಂತರ ಜನಸಂಖ್ಯೆ","v.simple":"ಸರಳ ಬೆಳವಣಿಗೆಯಲ್ಲಿ",
  "t1.bank":"ಸರಳ ಬಡ್ಡಿ: {P} × {R} × {n} ÷ 100 = {SI}, ಆದ್ದರಿಂದ ಮೊತ್ತ {Asi} ಆಗುತ್ತದೆ.",
  "t2.bank":"ಚಕ್ರಬಡ್ಡಿಯಲ್ಲಿ ಬಡ್ಡಿಗೂ ಬಡ್ಡಿ ಸಿಗುತ್ತದೆ: {P} × (1 + {R}/100)^{n} = {Aci}, ಅಂದರೆ {gap} ಹೆಚ್ಚು.",
  "t3.bank":"ಕೇಳಿ: {R} % ನಲ್ಲಿ ಮೊತ್ತ ಸುಮಾರು ಎಷ್ಟು ವರ್ಷಗಳಲ್ಲಿ ದುಪ್ಪಟ್ಟಾಗುತ್ತದೆ? (72 ರ ನಿಯಮ: 72 ÷ {R} ≈ {y}; ನಿಖರವಾಗಿ {ye}.)",
  "t4.bank":"ಬ್ಯಾಂಕುಗಳು ಹಲವೊಮ್ಮೆ ಪ್ರತಿ ತ್ರೈಮಾಸಿಕ ಅಥವಾ ಪ್ರತಿ ತಿಂಗಳು ಚಕ್ರಬಡ್ಡಿ ಲೆಕ್ಕಿಸುತ್ತವೆ: ಹೆಚ್ಚು ಬಾರಿ ಆದಷ್ಟೂ ಸ್ವಲ್ಪ ಹೆಚ್ಚು ಗಳಿಕೆ.",
  "t1.loan":"ಮಾಸಿಕ ದರ i = {R} % ÷ 12 = {i} %; {m} ತಿಂಗಳುಗಳಿಗೆ ಇಎಂಐ {emi}.",
  "t2.loan":"ಒಟ್ಟು ಪಾವತಿ: {emi} × {m} = {tot}, ಅಂದರೆ {P} ಸಾಲ + {int} ಬಡ್ಡಿ.",
  "t3.loan":"ಕೇಳಿ: ದೀರ್ಘಾವಧಿ ಸಾಲಕ್ಕೆ ಇಎಂಐ ಕಡಿಮೆ, ಆದರೆ ಒಟ್ಟು ಬಡ್ಡಿ ಹೆಚ್ಚು — ಏಕೆ?",
  "t4.loan":"ಪ್ರತಿ ಕಂತು ಮೊದಲು ಆ ತಿಂಗಳ ಬಡ್ಡಿಯನ್ನು ಕಟ್ಟುತ್ತದೆ, ಉಳಿದದ್ದು ಬಾಕಿಯನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ; ಆದ್ದರಿಂದ ಪೂರ್ತಿ ಮೊತ್ತದ ಸರಳ ಬಡ್ಡಿಗಿಂತ ({si}) ಕಡಿಮೆ ಕಟ್ಟುತ್ತೇವೆ.",
  "t1.shop":"{R} % ರಿಯಾಯಿತಿ: {P} − {d} = {a}.",
  "t2.shop":"ನಂತರ ಕಡಿಮೆಯಾದ ಬೆಲೆಯ ಮೇಲೆ {x} % ತೆರಿಗೆ: {a} + {tx} = {f} ಪ್ರತಿಯೊಂದಕ್ಕೆ; {n} ವಸ್ತುಗಳಿಗೆ: {tot}.",
  "t3.shop":"ಕೇಳಿ: \"ಮೊದಲು {R} % ರಿಯಾಯಿತಿ, ನಂತರ {x} % ತೆರಿಗೆ\" ಮತ್ತು \"ಮೊದಲು ತೆರಿಗೆ, ನಂತರ ರಿಯಾಯಿತಿ\" ಒಂದೇ ಏನು? (ಹೌದು: ಎರಡರಲ್ಲೂ {m1} × {m2} ರಿಂದ ಗುಣಿಸುತ್ತೇವೆ.)",
  "t4.shop":"ಒಂದೇ ಹಂತದಲ್ಲಿ: {f} ÷ {P} = {k}, ಅಂದರೆ ನಿವ್ವಳ ಬದಲಾವಣೆ {pc} %. ಬೇರೆ ಬೇರೆ ಮೊತ್ತಗಳ ಶೇಕಡಾಗಳನ್ನು ನೇರವಾಗಿ ಕೂಡಿಸಲಾಗದು.",
  "t1.town":"ವರ್ಷಕ್ಕೆ {R} % ಬೆಳವಣಿಗೆ ಚಕ್ರಬಡ್ಡಿಯಂತೆ ಬೆಳೆಯುತ್ತದೆ: {P} × {g}^{n} ≈ {pop}.",
  "t2.town":"ಪ್ರತಿ ವರ್ಷ ಆರಂಭದ ಜನಸಂಖ್ಯೆಯ {R} % ಮಾತ್ರ ಕೂಡಿಸಿದರೆ (ಸರಳ ಬೆಳವಣಿಗೆ) {si} ಮಾತ್ರ ಆಗುತ್ತಿತ್ತು.",
  "t3.town":"ಕೇಳಿ: ಜನಸಂಖ್ಯೆ ಸುಮಾರು ಎಷ್ಟು ವರ್ಷಗಳಲ್ಲಿ ದುಪ್ಪಟ್ಟಾಗುತ್ತದೆ? (72 ÷ {R} ≈ {y} ವರ್ಷಗಳು)",
  "t4.town":"ಋಣ ಚಿಹ್ನೆಯೊಂದಿಗೆ ಇದೇ ಸೂತ್ರ ಸವಕಳಿ ನೀಡುತ್ತದೆ: ವರ್ಷಕ್ಕೆ {R} % ಇಳಿದರೆ {P}, {n} ವರ್ಷಗಳಲ್ಲಿ {dep} ಆಗುತ್ತದೆ.",
  "q1.bank":"ಫಲಕದಲ್ಲಿ: {P} ಅನ್ನು ವರ್ಷಕ್ಕೆ {R} % ದರದಲ್ಲಿ {n} ವರ್ಷಗಳಿಗೆ ಠೇವಣಿ ಇಡಲಾಗಿದೆ. ಸರಳ ಬಡ್ಡಿ ಮತ್ತು ವಾರ್ಷಿಕ ಚಕ್ರಬಡ್ಡಿಯೊಂದಿಗೆ ಮೊತ್ತ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.loan":"ಫಲಕದಲ್ಲಿ: ವರ್ಷಕ್ಕೆ {R} % ದರದಲ್ಲಿ {P} ಸಾಲವನ್ನು {m} ಸಮಾನ ಮಾಸಿಕ ಕಂತುಗಳಲ್ಲಿ ತೀರಿಸಬೇಕು. ಇಎಂಐ ಮತ್ತು ಒಟ್ಟು ಬಡ್ಡಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.shop":"ಫಲಕದಲ್ಲಿ: {P} ಗುರುತಿಸಿದ ಬೆಲೆಯ ವಸ್ತುವಿಗೆ {R} % ರಿಯಾಯಿತಿ, ನಂತರ {x} % ತೆರಿಗೆ ಸೇರುತ್ತದೆ. ಅಂತಹ {n} ವಸ್ತುಗಳ ಬೆಲೆ ಎಷ್ಟು?",
  "q1.town":"ಫಲಕದಲ್ಲಿ: {P} ಜನರಿರುವ ಪಟ್ಟಣದ ಜನಸಂಖ್ಯೆ ವರ್ಷಕ್ಕೆ {R} % ಹೆಚ್ಚುತ್ತದೆ. {n} ವರ್ಷಗಳ ನಂತರ ಜನಸಂಖ್ಯೆ ಎಷ್ಟು?",
  "q2":"{P} ಕ್ಕೆ ವರ್ಷಕ್ಕೆ {R} % ದರದಲ್ಲಿ {T} ವರ್ಷಗಳ ಸರಳ ಬಡ್ಡಿ ಕಂಡುಹಿಡಿಯಿರಿ. ಮೊತ್ತ ಎಷ್ಟು?",
  "q3":"{P} ಕ್ಕೆ ವರ್ಷಕ್ಕೆ {R} % ದರದಲ್ಲಿ 2 ವರ್ಷಗಳ ಚಕ್ರಬಡ್ಡಿ ಕಂಡುಹಿಡಿಯಿರಿ (ವಾರ್ಷಿಕವಾಗಿ ಸೇರಿಸಲಾಗುತ್ತದೆ).",
  "q4":"ಒಂದು ಜಾಕೆಟ್‌ನ ಗುರುತಿಸಿದ ಬೆಲೆ {M}. ಅಂಗಡಿ {d} % ರಿಯಾಯಿತಿ ನೀಡಿ, ನಂತರ {g} % ತೆರಿಗೆ ಸೇರಿಸುತ್ತದೆ. ಅಂತಿಮ ಬೆಲೆ ಎಷ್ಟು?",
  "c.yr":"ವರ್ಷಗಳು","c.si":"ಸರಳ","c.ci":"ಚಕ್ರ","c.month":"{M} ರಲ್ಲಿ {m} ಕಂತುಗಳು ಪಾವತಿ","c.p":"ಬೆಲೆ","c.after":"ರಿಯಾಯಿತಿ ನಂತರ","c.final":"ಪಾವತಿಸಬೇಕು","c.lent":"ಸಾಲ","c.paid":"ಒಟ್ಟು ಪಾವತಿ","c.emi":"ಇಎಂಐ = {e}",
  "ex.tip":"🍽️ ರೆಸ್ಟೋರೆಂಟ್ ಟಿಪ್",
  "ex.votes":"🗳️ ಮತಗಳು: ಪೂರ್ಣ ಕಂಡುಹಿಡಿಯುವುದು",
  "ex.error":"⚖️ ತಕ್ಕಡಿಯ ಶೇಕಡಾ ದೋಷ",
  "tip.lP":"ಬಿಲ್",
  "tip.lr":"ಟಿಪ್ ದರ",
  "tip.ln":"ಹಂಚಿಕೊಳ್ಳುವವರು",
  "votes.lP":"ವಿಜೇತರ ಮತಗಳು",
  "votes.lr":"ಒಟ್ಟು ಮತಗಳಲ್ಲಿ ಪಾಲು",
  "votes.ln":"ಸುತ್ತುಗಳು",
  "error.lP":"ನಿಜ ಬೆಲೆ",
  "error.lr":"ಶೇಕಡಾ ದೋಷ",
  "error.ln":"ಅಳತೆಗಳು",
  "v.tipamt":"ಟಿಪ್",
  "v.whole":"ಪೂರ್ಣ (100 %)",
  "v.meas":"ಅಳೆದ ಬೆಲೆ",
  "v.diff":"ದೋಷ",
  "t1.tip":"{P} ಮೇಲೆ {R} % ಟಿಪ್ {t}, ಆದ್ದರಿಂದ ಬಿಲ್ {T} ಆಗುತ್ತದೆ.",
  "t2.tip":"ಒಂದೇ ಹೆಜ್ಜೆಯಲ್ಲಿ: {P} × {m} = {T} ({R} % ಸೇರಿಸುವುದು ಎಂದರೆ 1 + {R}/100 ಇಂದ ಗುಣಿಸುವುದು).",
  "t3.tip":"{n} ಜನರಿಗೆ ಸಮವಾಗಿ: ಪ್ರತಿಯೊಬ್ಬರಿಗೆ {e}.",
  "t4.tip":"ಟಿಪ್, ಮಾರಾಟ ತೆರಿಗೆ, ಮಾರ್ಕಪ್ ಎಲ್ಲವೂ 'ಕೆಲವು ಶೇಕಡಾ ಹೆಚ್ಚು' ಲೆಕ್ಕಗಳು.",
  "t1.votes":"{P} ಪೂರ್ಣದ {R} %, ಆದ್ದರಿಂದ 1 % = {P} ÷ {R}, 100 % = {W}.",
  "t1.vz":"0 % ಇಂದ ಏನನ್ನೂ ಕಂಡುಹಿಡಿಯಲಾಗದು: ಪೂರ್ಣ ಏನೇ ಇರಲಿ ಭಾಗ ಸೊನ್ನೆ.",
  "t2.votes":"ಭಾಗ = ಶೇಕಡಾ × ಪೂರ್ಣ ÷ 100; ಮೂರರಲ್ಲಿ ಯಾವುದನ್ನೂ ಉಳಿದೆರಡರಿಂದ ಕಂಡುಹಿಡಿಯಬಹುದು: ಇಲ್ಲಿ ಭಾಗ {P}, {R} % ಇಂದ ಪೂರ್ಣ.",
  "t3.votes":"ಕೇಳಿ: ತರಗತಿಯ 20 % = 6 ವಿದ್ಯಾರ್ಥಿಗಳು. ತರಗತಿಯಲ್ಲಿ ಎಷ್ಟು ಜನ? (30)",
  "t4.votes":"ಚುನಾವಣೆ, ಸಮೀಕ್ಷೆ, ಪರೀಕ್ಷೆಯ ಅಂಕಗಳು ಭಾಗ, ಶೇಕಡಾ ಅಥವಾ ಪೂರ್ಣ ಕೇಳುತ್ತವೆ.",
  "t1.error":"ನಿಜ ಬೆಲೆ {P}; ತಕ್ಕಡಿ {M} ತೋರಿಸುತ್ತದೆ, ದೋಷ {d}. ಶೇಕಡಾ ದೋಷ = {d} ÷ {P} × 100 = {R} %.",
  "t2.error":"ಶೇಕಡಾ ದೋಷ ದೋಷವನ್ನು ನಿಜ ಬೆಲೆಯೊಂದಿಗೆ ಹೋಲಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದೇ ದೋಷ ಸಣ್ಣ ಪ್ರಮಾಣಗಳಲ್ಲಿ ಹೆಚ್ಚು ಮುಖ್ಯ.",
  "t3.error":"ಕೇಳಿ: 50 g ನಲ್ಲಿ 5 g ದೋಷವೇ, 5000 g ನಲ್ಲೋ: ಯಾವುದು ಕೆಟ್ಟದು? (50 g: 10 %, 0.1 % ಕ್ಕೆ ಹೋಲಿಸಿದರೆ.)",
  "t4.error":"ವಿಜ್ಞಾನಿಗಳು ಮತ್ತು ಅಂಗಡಿಯವರು ತಿಳಿದ ತೂಕಗಳಿಂದ ತಕ್ಕಡಿ ಪರೀಕ್ಷಿಸಿ ಶೇಕಡಾ ದೋಷ ಕಂಡುಹಿಡಿಯುತ್ತಾರೆ.",
  "q1.tip":"ಫಲಕದಲ್ಲಿ: {P} ಬಿಲ್, {R} % ಟಿಪ್‌ನೊಂದಿಗೆ, {n} ಜನರು ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ. ಪ್ರತಿಯೊಬ್ಬರು ಎಷ್ಟು?",
  "q1.votes":"ಫಲಕದಲ್ಲಿ: {P} ಒಂದು ಸಂಖ್ಯೆಯ {R} %. ಆ ಸಂಖ್ಯೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s.votes":"{R} % → {P}, ಆದ್ದರಿಂದ 100 % → {P} × 100 ÷ {R}",
  "q1.error":"ಫಲಕದಲ್ಲಿ: ನಿಜ ಬೆಲೆ {P}, ತಕ್ಕಡಿ {M} ತೋರಿಸುತ್ತದೆ. ಶೇಕಡಾ ದೋಷ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"{p} ಯಾವ ಸಂಖ್ಯೆಯ {r} %?",
  "q6":"{t} mm 'ನಿಜ' ಉದ್ದವನ್ನು {m} mm ಎಂದು ಅಳೆಯಲಾಗಿದೆ. ಶೇಕಡಾ ದೋಷ ಎಷ್ಟು?",
  "c.whole":"ಭಾಗ → ಪೂರ್ಣ: × 100 ÷ ಶೇಕಡಾ",
  "c.perr":"ಶೇಕಡಾ ದೋಷ = ದೋಷ ÷ ನಿಜ ಬೆಲೆ × 100"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["interest","simple interest","compound interest","principal","percent","per cent","percentage","discount","emi","gst","sales tax","per annum","p.a."],
    ex:{bank:["bank","deposit","fixed deposit","savings account"],loan:["loan","emi","borrow","instalment","installment","credit"],shop:["price","% off","discount","sale","gst","sales tax","shop","marked"],town:["population","town","city","village"],tip:["tip", "restaurant", "split the bill"],votes:["of what number", "find the whole", "votes", "percent of"],error:["percent error", "percentage error", "scale reads"]},
    param:{P:["amount","principal","price","population"],r:["rate"]},
    pct:["percent","per cent"],lakh:["lakh","lac"],thou:["thousand"],yr:["year","yr"],mo:["month"],item:["item","piece","shirt"],tax:["tax","gst","vat"],disc:["off","discount","sale"],split:["and","then"],pcw:["restaurant tip", "percent error", "percentage error", "of what number", "find the whole"]},
  es:{law:["interés","interés simple","interés compuesto","capital","por ciento","porcentaje","descuento","impuesto","anual"],
    ex:{bank:["banco","depósito","plazo fijo","cuenta de ahorro"],loan:["préstamo","cuota","mensualidad","crédito"],shop:["precio","descuento","rebaja","iva","impuesto","tienda"],town:["población","pueblo","ciudad","habitantes"],tip:["propina", "restaurante"],votes:["votos", "el total a partir"],error:[ "porcentaje de error", "báscula"]},
    param:{P:["capital","precio"],r:["tasa"]},
    pct:["por ciento"],lakh:[],thou:["mil"],yr:["año"],mo:["mes"],item:["artículo","pieza","camisa"],tax:["impuesto","iva"],disc:["descuento","rebaja"],split:["y","luego"],pcw:["propina", "báscula"]},
  hi:{law:["ब्याज","साधारण ब्याज","चक्रवृद्धि ब्याज","मूलधन","प्रतिशत","छूट","जीएसटी","वार्षिक दर","ईएमआई"],
    ex:{bank:["बैंक","जमा","सावधि जमा","एफ़डी"],loan:["ऋण","कर्ज़","कर्ज","लोन","किस्त","ईएमआई"],shop:["कीमत","अंकित मूल्य","छूट","जीएसटी","दुकान","सेल"],town:["जनसंख्या","आबादी","शहर","कस्बे","गाँव"],tip:["टिप", "रेस्तराँ"],votes:["वोट", "पूर्ण संख्या ज्ञात"],error:["प्रतिशत त्रुटि"]},
    param:{P:["मूलधन","राशि"],r:["दर"]},
    pct:["प्रतिशत","फ़ीसदी","फीसदी"],lakh:["लाख"],thou:["हज़ार","हजार"],yr:["साल","वर्ष"],mo:["महीन","माह"],item:["वस्तु","नग"],tax:["जीएसटी","कर "],disc:["छूट"],split:["और","फिर"],pcw:["टिप", "प्रतिशत त्रुटि"]},
  te:{law:["వడ్డీ","సాధారణ వడ్డీ","చక్రవడ్డీ","అసలు","శాతం","రాయితీ","జీఎస్టీ","ఈఎంఐ"],
    ex:{bank:["బ్యాంకు","బ్యాంక్","డిపాజిట్","జమ"],loan:["రుణం","అప్పు","లోన్","వాయిదా","ఈఎంఐ"],shop:["ధర","రాయితీ","తగ్గింపు","జీఎస్టీ","దుకాణం","షాపు"],town:["జనాభా","పట్టణం","నగరం","గ్రామం"],tip:["టిప్", "రెస్టారెంట్"],votes:["ఓట్లు", "మొత్తం కనుగొను"],error:["శాతం దోషం"]},
    param:{P:["అసలు","మొత్తం"],r:["రేటు"]},
    pct:["శాతం"],lakh:["లక్ష"],thou:["వేల","వేలు"],yr:["సంవత్సర","ఏళ్ల","ఏళ్లు"],mo:["నెల"],item:["వస్తువు"],tax:["జీఎస్టీ","పన్ను"],disc:["రాయితీ","తగ్గింపు"],split:["మరియు","తర్వాత"],pcw:["టిప్", "శాతం దోషం"]},
  ta:{law:["வட்டி","தனிவட்டி","கூட்டுவட்டி","அசல்","சதவீத","தள்ளுபடி","ஜிஎஸ்டி"],
    ex:{bank:["வங்கி","வைப்பு","டெபாசிட்"],loan:["கடன்","தவணை","இஎம்ஐ"],shop:["விலை","தள்ளுபடி","ஜிஎஸ்டி","கடையில்"],town:["மக்கள்தொகை","மக்கள் தொகை","நகர","கிராம"],tip:[" டிப்", "உணவகம்"],votes:["வாக்கு", "முழுமையைக் காண்"],error:["சதவீதப் பிழை"]},
    param:{P:["அசல்","தொகை"],r:["வீதம்"]},
    pct:["சதவீத"],lakh:["லட்சம்"],thou:["ஆயிரம்"],yr:["ஆண்டு","வருட"],mo:["மாத"],item:["பொருள்"],tax:["ஜிஎஸ்டி","வரி"],disc:["தள்ளுபடி"],split:["மற்றும்","பிறகு"],pcw:[" டிப்", "சதவீதப் பிழை"]},
  kn:{law:["ಬಡ್ಡಿ","ಸರಳ ಬಡ್ಡಿ","ಚಕ್ರಬಡ್ಡಿ","ಅಸಲು","ಶೇಕಡ","ರಿಯಾಯಿತಿ","ಜಿಎಸ್‌ಟಿ"],
    ex:{bank:["ಬ್ಯಾಂಕ್","ಠೇವಣಿ"],loan:["ಸಾಲದ","ಸಾಲವನ್ನು","ಕಂತು","ಇಎಂಐ"],shop:["ಬೆಲೆ","ರಿಯಾಯಿತಿ","ಜಿಎಸ್‌ಟಿ","ಅಂಗಡಿ"],town:["ಜನಸಂಖ್ಯೆ","ಪಟ್ಟಣ","ನಗರ","ಹಳ್ಳಿ"],tip:["ಟಿಪ್", "ರೆಸ್ಟೋರೆಂಟ್"],votes:["ಮತಗಳು", "ಪೂರ್ಣವನ್ನು ಕಂಡು"],error:["ಶೇಕಡಾ ದೋಷ"]},
    param:{P:["ಅಸಲು","ಮೊತ್ತ"],r:["ದರ"]},
    pct:["ಶೇಕಡ"],lakh:["ಲಕ್ಷ"],thou:["ಸಾವಿರ"],yr:["ವರ್ಷ"],mo:["ತಿಂಗಳ"],item:["ವಸ್ತು"],tax:["ಜಿಎಸ್‌ಟಿ","ತೆರಿಗೆ"],disc:["ರಿಯಾಯಿತಿ"],split:["ಮತ್ತು","ನಂತರ"],pcw:["ಟಿಪ್", "ಶೇಕಡಾ ದೋಷ"]}
}
});
})(window.TB);
