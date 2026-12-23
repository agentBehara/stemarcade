// RC Circuits: charging, discharging and the time constant — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='rccircuit', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const CH='Vc = V₀(1 − e^(−t/τ))', DIS='Vc = V₀ · e^(−t/τ)';
const N='(\\d+(?:\\.\\d+)?)';
const UF=new RegExp(N+'\\s*(µf|μf|uf|microfarad\\w*|microfaradios?|माइक्रोफैरड|మైక్రోఫారడ\\S*|மைக்ரோஃபாரட்|ಮೈಕ್ರೋಫ್ಯಾರಡ್)');
const MO=new RegExp(N+'\\s*(mω|megaohms?|megohms?)');
const SEC=/(\d+(?:\.\d+)?)\s*(?:s|sec|secs|seconds?|segundos?|सेकंड|सेकेंड|సెకన్ల|సెకను|సెకండ్ల|సెకండు|வினாடி|நொடி|ಸೆಕೆಂಡ)(?![a-z])/i;
const fm=x=>{ const a=Math.abs(x); return a>0&&a<0.01?fmt(x,Math.min(8,2-Math.floor(Math.log10(a)))):fmt(x); };
const fs=x=>!isFinite(x)?'—':x<1e-3?fmt(x*1e6)+' µs':x<1?fmt(x*1000)+' ms':fmt(x)+' s';
const fa=x=>!isFinite(x)?'—':x===0?'0 A':x<1e-3?fm(x*1e6)+' µA':x<1?fm(x*1000)+' mA':fm(x)+' A';
const isDis=p=>p&&p.md===DIS;
TB.topic({
id:ID, subj:'phy', ord:14.7, short:"τ = RC",
hint:["ohm","volt"],
route:[{re:'time constant|\\brc\\b|\\br-c\\b|τ\\s*=\\s*r\\s*c|constante de tiempo|circuito rc|समय नियतांक|కాల స్థిరాంకం|நேர மாறிலி|ಕಾಲ ಸ್ಥಿರಾಂಕ', s:16},{re:'\\d\\s*(kω|ω|mω|ohms?|kohms?)[\\s\\S]*\\d\\s*(µ|μ|u)f|\\d\\s*(µ|μ|u)f[\\s\\S]*\\d\\s*(kω|ω|mω|ohms?|kohms?)', s:14},{kw:'rcb', s:9}],
formula:'τ = R C · Vc = V₀(1 − e<sup>−t/τ</sup>)',
params:{ R:{l:'p.R',u:'kΩ',min:0.1,max:10000,step:0.1}, C:{l:'p.C',u:'µF',min:0.1,max:5000,step:0.1}, V:{l:'p.V',u:'V',min:1,max:1000,step:0.5,kind:'volt'},
  ts:{l:'p.ts',u:'s',min:0,max:600,step:0.01}, md:{l:'p.md',choice:[CH,DIS]} },
examples:[
  {id:'flash',set:{R:10,C:150,V:300,ts:1.5,md:CH}},
  {id:'wiper',set:{R:100,C:47,V:12,ts:4.7,md:CH}},
  {id:'pacer',set:{R:500,C:2,V:5,ts:0.7,md:DIS}},
  {id:'lab',set:{R:1,C:1000,V:9,ts:2,md:DIS}}
],
calc(p){ const Rv=Math.max(+p.R||0.1,0.1)*1e3, Cv=Math.max(+p.C||0.1,0.1)*1e-6, tau=Rv*Cv, ts=Math.max(+p.ts||0,0), x=ts/tau, e=Math.exp(-x), dis=isDis(p);
  const Vc=dis?p.V*e:p.V*(1-e), I0=p.V/Rv, I=I0*e;
  return {dis,tau,x,e,Vc,I0,I,Q:Cv*Vc,E:0.5*Cv*Vc*Vc,Emax:0.5*Cv*p.V*p.V,pc:100*Vc/p.V,th:tau*Math.LN2,n5:5*tau}; },
vals(p,r,ex){ return [[tx('v.tau'),fs(r.tau)],[tx('v.I0'),fa(r.I0)],[tx('v.t'),fmt(p.ts)+' s = '+fmt(r.x,2)+' τ'],[tx('v.Vc'),fm(r.Vc)+' V ('+fmt(r.pc,1)+'%)'],[tx('v.I'),fa(r.I)],[tx('v.Q'),fm(r.Q*1e6)+' µC'],[tx('v.E'),fm(r.E)+' J']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=ex.id, out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const R=fmt(p.R), C=fmt(p.C), V=fmt(p.V), d=r.dis, RC=p.R*p.C;
  const who=S({flash:'wFlash',wiper:'wWiper',pacer:'wPacer',lab:'wLab'}[id]||'wCirc');
  out.push(S(d?'s1d':'s1c',{who,C,V,R}));
  out.push(S(d?'ideaD':'ideaC'));
  out.push(S('tc',{R,C,RC:fmt(RC),tau:fs(r.tau)}));
  const pre=p.ts<=0?S('at0'):r.x<0.01?S('afterTiny',{ts:fmt(p.ts)}):S(fmt(r.x,2)==='1'?'afterX1':'afterXn',{ts:fmt(p.ts),x:fmt(r.x,2)});
  const low=r.pc<0.1&&d;
  out.push(S('isAt',{pre,val:low?S('almost0'):fm(r.Vc)+' V',st:low?S('empty'):S('pctOf',{pc:fmt(r.pc,1),V})})+' '+S(d?'leftP':'fullP'));
  const cv={V,R,I0:fa(r.I0),I:fa(r.I)};
  out.push(S(p.ts<=0?'cur0':r.I<r.I0*1e-4?'curNone':'curTo',cv)+(r.x>=5?' '+S(d?'fiveE':'fiveF'):''));
  if(id==='pacer') out.push(S('safePacer'));
  else if(p.V>50) out.push(S('safeHV'));
  out.push(S(d?'tryD':'tryC'));
  return out; },
talk(p,r,ex){ const o={R:fmt(p.R),C:fmt(p.C),V:fmt(p.V),tau:fs(r.tau),t:fmt(p.ts),x:fmt(r.x,2),Vc:fm(r.Vc),pc:fmt(r.pc,1),I0:fa(r.I0),I:fa(r.I),n5:fs(r.n5),th:fs(r.th),E:fm(r.Emax)};
  return [tx(r.dis?'t1d':'t1',o), tx(r.dis?'t2d':'t2',o), tx('t3'), tx('t4.'+ex.id), tx('t5',o), tx('t6',o)]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, ink=THEME.ink, id=ex.id, dis=r.dis, P=6, u=done?1:(t%P)/P;
  sky(c,W,H);
  // the example's own setting, bottom-left
  if(id==='flash'){ c.fillStyle='#5d4037'; c.fillRect(0,480,440,60); c.fillStyle='#263238'; rr(c,40,430,120,62,10); c.fill(); c.fillStyle='#90caf9'; c.beginPath(); c.arc(100,463,20,0,7); c.fill(); c.fillStyle='#eceff1'; rr(c,64,406,52,24,5); c.fill();
    if(!done&&u>0.94){ c.fillStyle='rgba(255,255,255,0.5)'; c.fillRect(0,0,440,H); } }
  else if(id==='wiper'){ c.fillStyle='#455a64'; c.fillRect(0,480,440,60); c.fillStyle='#90caf9'; c.beginPath(); c.moveTo(30,500); c.lineTo(80,410); c.lineTo(360,410); c.lineTo(410,500); c.closePath(); c.fill();
    const a=done?-0.3:-0.3-1.2*Math.max(0,Math.sin(Math.min(1,u*3)*Math.PI)); c.save(); c.translate(150,500); c.rotate(a); c.strokeStyle='#212121'; c.lineWidth=6; c.beginPath(); c.moveTo(0,0); c.lineTo(150,0); c.stroke(); c.restore(); }
  else if(id==='pacer'){ c.fillStyle='#80cbc4'; c.fillRect(0,480,440,60); c.fillStyle='#212121'; rr(c,30,420,200,58,8); c.fill();
    c.strokeStyle='#76ff03'; c.lineWidth=2; c.beginPath(); for(let i=0;i<=90;i++){ const x=38+i*2, ph=(i+(done?0:t*40))%45; const y=450-(ph>20&&ph<23?16:ph>=23&&ph<25?-9:0); if(i) c.lineTo(x,y); else c.moveTo(x,y); } c.stroke();
    c.fillStyle='#b0bec5'; c.beginPath(); c.ellipse(320,452,36,24,0,0,7); c.fill(); }
  else { c.fillStyle='#8d6e63'; c.fillRect(0,480,440,60); c.fillStyle='#fafafa'; rr(c,40,440,200,34,6); c.fill(); c.fillStyle='#e0e0e0'; for(let i=0;i<16;i++) c.fillRect(50+i*11,452,4,4);
    const b=dis?(done?r.e:Math.exp(-u*5)):1; c.fillStyle='#ff5252'; c.globalAlpha=0.15+0.85*b; c.beginPath(); c.arc(300,452,14,0,7); c.fill(); c.globalAlpha=1; }
  // circuit: battery (left), switch, resistor (top), capacitor (right)
  const xl=70, xr=380, yt=150, yb=380, cyc=265;
  c.strokeStyle=ink; c.lineWidth=3; c.beginPath();
  c.moveTo(xl,cyc-22); c.lineTo(xl,yt); c.lineTo(140,yt); c.moveTo(290,yt); c.lineTo(xr,yt); c.lineTo(xr,cyc-10); c.moveTo(xr,cyc+10); c.lineTo(xr,yb); c.lineTo(xl,yb); c.lineTo(xl,cyc+22); c.stroke();
  // resistor zig-zag
  c.beginPath(); c.moveTo(140,yt); for(let i=0;i<=12;i++) c.lineTo(150+i*11.5,yt+(i===12?0:(i%2?-12:12))); c.lineTo(290,yt); c.stroke();
  label(c,'R = '+fmt(p.R)+' kΩ',215,yt-34,ink,15);
  // battery, or a plain wire when discharging (battery switched out)
  if(!dis){ c.fillStyle=ink; c.fillRect(xl-22,cyc-22,44,5); c.fillRect(xl-12,cyc+17,24,5); label(c,'V₀ = '+fmt(p.V)+' V',xl+20,cyc,ink,15,'left'); }
  else { c.beginPath(); c.moveTo(xl,cyc-22); c.lineTo(xl,cyc+22); c.stroke(); c.save(); c.globalAlpha=0.35; c.fillStyle=ink; c.fillRect(xl-70,cyc-22,30,5); c.fillRect(xl-64,cyc+17,18,5); c.restore(); }
  // capacitor plates with charge
  const fr=clamp(r.Vc/p.V,0,1);
  c.fillStyle='#b0bec5'; c.fillRect(xr-34,cyc-14,68,6); c.fillRect(xr-34,cyc+8,68,6);
  const nq=Math.round(1+6*fr); c.font='800 15px '+CF; c.textAlign='center'; c.textBaseline='middle';
  for(let i=0;i<nq;i++){ const x=xr-30+60*(i+0.5)/nq; c.fillStyle='#ef5350'; c.fillText('+',x,cyc-24); c.fillStyle='#42a5f5'; c.fillText('−',x,cyc+26); }
  label(c,'C = '+fmt(p.C)+' µF',xr,cyc-54,ink,15); label(c,'Vc = '+fm(r.Vc)+' V',xr,cyc+56,THEME.gold,15);
  // moving charges: speed follows the current along the animated curve
  const ua=done?Math.min(r.x/5,1):u, cur=Math.exp(-5*ua);
  if(!done&&cur>0.02){ c.fillStyle=THEME.vel; const per=2*(xr-xl)+2*(yb-yt); for(let k=0;k<10;k++){ let s=((k/10+(dis?-1:1)*t*0.25*(0.3+cur))%1+1)%1*per, x, y;
      if(s<xr-xl){ x=xl+s; y=yt; } else if((s-=xr-xl)<yb-yt){ x=xr; y=yt+s; } else if((s-=yb-yt)<xr-xl){ x=xr-s; y=yb; } else { s-=xr-xl; x=xl; y=yb-s; }
      if(x===xr&&Math.abs(y-cyc)<16) continue; c.globalAlpha=0.3+0.7*cur; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); } c.globalAlpha=1; }
  label(c,dis?tx('c.dis'):tx('c.chg'),225,yb+28,dis?THEME.fric:THEME.good,16);
  // graph of Vc and I against time
  const gx=500, gy=470, gw=420, gh=250, tmax=Math.max(5*r.tau,Math.min(p.ts*1.05,60*r.tau)), X=s=>gx+gw*clamp(s/tmax,0,1), Y=f=>gy-gh*clamp(f,0,1);
  c.fillStyle=THEME.panel; rr(c,gx-46,gy-gh-40,gw+70,gh+86,12); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh-10); c.lineTo(gx,gy); c.lineTo(gx+gw+10,gy); c.stroke();
  c.save(); c.setLineDash([5,5]); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(X(r.tau),gy); c.lineTo(X(r.tau),gy-gh); c.moveTo(gx,Y(dis?Math.exp(-1):1-Math.exp(-1))); c.lineTo(gx+gw,Y(dis?Math.exp(-1):1-Math.exp(-1))); c.stroke(); c.restore();
  label(c,'τ',X(r.tau),gy+16,ink,14); label(c,dis?'37%':'63%',gx-24,Y(dis?Math.exp(-1):1-Math.exp(-1)),THEME.muted,12);
  const tEnd=done?tmax:tmax*u, n=80;
  c.lineWidth=3.5; c.strokeStyle=THEME.gold; c.beginPath(); for(let i=0;i<=n;i++){ const s=tEnd*i/n, e=Math.exp(-s/r.tau), f=dis?e:1-e; if(i) c.lineTo(X(s),Y(f)); else c.moveTo(X(s),Y(f)); } c.stroke();
  c.strokeStyle=THEME.vel; c.lineWidth=2.5; c.beginPath(); for(let i=0;i<=n;i++){ const s=tEnd*i/n, e=Math.exp(-s/r.tau); if(i) c.lineTo(X(s),Y(e)); else c.moveTo(X(s),Y(e)); } c.stroke();
  // the board's time: always shown
  c.fillStyle=THEME.force; c.beginPath(); c.arc(X(p.ts),Y(r.Vc/p.V),7,0,7); c.fill(); c.beginPath(); c.arc(X(p.ts),Y(r.e),5,0,7); c.fill();
  label(c,'Vc',gx+gw-14,Y(dis?Math.exp(-5)+0.08:1-Math.exp(-5))-16,THEME.gold,14); label(c,'I',gx+gw-14,gy-18,THEME.vel,14);
  label(c,'t = '+fmt(p.ts)+' s',clamp(X(p.ts),gx+30,gx+gw-30),gy-gh-22,THEME.force,14);
  c.save(); c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; c.textBaseline='top'; c.fillText(tx('c.time')+' (0 … '+fs(tmax)+')',gx+gw/2,gy+28,gw); c.restore();
  readout(c,['τ = R × C = '+fs(r.tau),'Vc = '+fm(r.Vc)+' V','I = '+fa(r.I)],W-330,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx(r.dis?'q1d':'q1',{R:fmt(p.R),C:fmt(p.C),V:fmt(p.V),t:fmt(p.ts)}),
    steps:[`τ = R × C = ${fmt(p.R)} × 10³ × ${fmt(p.C)} × 10⁻⁶ = ${fs(r.tau)}`,(r.dis?`Vc = V₀ · e^(−t/τ) = ${fmt(p.V)} × e^(−${fmt(r.x,3)})`:`Vc = V₀(1 − e^(−t/τ)) = ${fmt(p.V)} × (1 − e^(−${fmt(r.x,3)}))`)],
    ans:`τ = ${fs(r.tau)}, Vc = ${fm(r.Vc)} V`};
  const R2=pick([10,22,47,100]), C2=pick([10,47,100,220]), t2=R2*C2/1000;
  const q2={q:tx('q2',{R:R2,C:C2}),steps:['τ = R × C',`τ = ${R2} × 10³ × ${C2} × 10⁻⁶`],ans:`τ = ${fs(t2)}`};
  const R3=pick([10,20,50]), n3=pick([1,2,3]), V3=pick([6,9,12]), tau3=R3*100/1000, t3=n3*tau3, V3c=V3*(1-Math.exp(-n3));
  const q3={q:tx('q3',{R:R3,V:V3,t:fmt(t3)}),steps:[`τ = ${R3} × 10³ × 100 × 10⁻⁶ = ${fmt(tau3)} s → t = ${n3}τ`,`Vc = ${V3} × (1 − e^(−${n3}))`],ans:`Vc = ${fmt(V3c)} V`};
  const R4=pick([10,47,100]), C4=pick([100,470,1000]), V4=pick([9,12,24]), tau4=R4*C4/1000;
  const q4={q:tx('q4',{R:R4,C:C4,V:V4}),steps:[tx('s4a'),`t½ = τ ln 2 = ${fmt(tau4)} × 0.693`],ans:`t½ = ${fmt(tau4*Math.LN2)} s (Vc = ${fmt(V4/2)} V)`};
  const V5=pick([6,9,12,24]), R5=pick([2,3,4,6]);
  const q5={q:tx('q5',{V:V5,R:R5}),steps:[tx('s5a'),`I₀ = V₀ ÷ R = ${V5} ÷ ${R5 * 1000}`],ans:`I₀ = ${fmt(V5/R5)} mA`};
  const V6=pick([6,9,12]), C6=pick([100,470,1000]), R6=pick([1,10,47]);
  const q6={q:tx('q6',{V:V6,R:R6,C:C6}),steps:[tx('s6a'),`E = ½CV² = ½ × ${C6} × 10⁻⁶ × ${V6}²`],ans:`I = 0 A, Vc = ${V6} V, E = ${fmt(0.5*C6*1e-6*V6*V6,3)} J`};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const take=v=>{ const n=nums.find(n=>n.kind!=='used'&&n.v===v); if(n) n.kind='used'; };
  const KW=x.KW||{}, has=l=>x.has(q,l||[]); let m;
  if(has(KW.dis)) setP('md',DIS,tx('und.dis')); else if(has(KW.chg)) setP('md',CH,tx('und.chg'));
  const os=x.byKind('ohm'); if(os[0]) setP('R',os[0].v*os[0].f/1000);
  else if((m=MO.exec(q))){ setP('R',+m[1]*1000,'R = '+m[1]+' MΩ'); take(+m[1]); }
  if((m=UF.exec(q))){ setP('C',+m[1]); take(+m[1]); }
  const vs=x.byKind('volt'); if(vs[0]) setP('V',vs[0].v*vs[0].f);
  const sm=SEC.exec(x.raw); if(sm){ setP('ts',+sm[1]); nums.filter(n=>n.at===sm.index&&!n.kind).forEach(n=>n.kind='used'); take(+sm[1]); }
},
tests:[
  ["en","camera flash recharging: 10 kΩ and 150 µF from 300 V, time constant","flash",{"R":10,"C":150,"V":300}],
  ["en","car wiper delay timer with 100 kΩ and 47 µF on 12 V, voltage after 4.7 s","wiper",{"R":100,"C":47,"V":12,"ts":4.7}],
  ["en","pacemaker timing circuit: 500 kΩ resistor, 2 µF capacitor discharging from 5 V","pacer",{"R":500,"C":2,"V":5,"md":"Vc = V₀ · e^(−t/τ)"}],
  ["en","school lab: a 1000 µF capacitor discharging through 1 kΩ and an LED from 9 V, after 2 s","lab",{"R":1,"C":1000,"V":9,"ts":2}],
  ["en","camera flash rc circuit charging: 22 kΩ, 100 µF, 300 V","flash",{"R":22,"C":100,"V":300,"md":"Vc = V₀(1 − e^(−t/τ))"}],
  ["es","flash de cámara recargándose: 10 kΩ y 150 µF con 300 V, constante de tiempo","flash",{"R":10,"C":150,"V":300}],
  ["es","marcapasos: circuito RC de 500 kΩ y 2 µF en descarga desde 5 V","pacer",{"R":500,"C":2,"V":5,"md":"Vc = V₀ · e^(−t/τ)"}],
  ["hi","कार वाइपर टाइमर: 100 kΩ और 47 µF, 12 V, समय नियतांक","wiper",{"R":100,"C":47,"V":12}],
  ["te","పేస్‌మేకర్ సమయ వలయం: 500 kΩ, 2 µF కెపాసిటర్ 5 V నుండి ఉత్సర్గ","pacer",{"R":500,"C":2,"V":5,"md":"Vc = V₀ · e^(−t/τ)"}],
  ["ta","பள்ளி ஆய்வகம்: 1000 µF மின்தேக்கி 1 kΩ வழியாக 9 V இலிருந்து மின்னிறக்கம்","lab",{"R":1,"C":1000,"V":9}],
  ["kn","ಕ್ಯಾಮೆರಾ ಫ್ಲ್ಯಾಶ್ ಮರು ಆವೇಶ: 10 kΩ ಮತ್ತು 150 µF, 300 V, ಕಾಲ ಸ್ಥಿರಾಂಕ","flash",{"R":10,"C":150,"V":300}]
],
i18n:{
 en:{
   "sw.wFlash":"A camera flash","sw.wWiper":"A car's wiper delay timer","sw.wPacer":"A pacemaker's timing circuit","sw.wLab":"A school lab circuit","sw.wCirc":"A circuit","sw.s1c":"{who} charges a {C} µF capacitor (µF, microfarads: how much charge it holds per volt) from {V} V (volts) through a {R} kΩ resistor (kΩ, kilo-ohms: thousands of ohms; it slows the flow).","sw.s1d":"{who} lets a {C} µF capacitor (µF, microfarads: how much charge it holds per volt) empty through a {R} kΩ resistor (kΩ, kilo-ohms: thousands of ohms; it slows the flow), starting from {V} V (volts).","sw.ideaC":"A capacitor fills through a resistor like a bucket through a thin pipe: fast at first, then slower and slower. The <b>time constant</b> (resistance × capacitance) says how quick that is.","sw.ideaD":"A capacitor empties through a resistor like a bucket through a thin pipe: fast at first, then slower and slower. The <b>time constant</b> (resistance × capacitance) says how quick that is.","sw.tc":"Time constant = {R} kΩ × {C} µF = {RC} thousandths of a second, which is <b>{tau}</b>.","sw.at0":"Right as the switch closes (t = 0), the capacitor","sw.afterTiny":"After {ts} s, which is only a tiny part of one time constant, the capacitor","sw.afterX1":"After {ts} s, which is {x} time constant, the capacitor","sw.afterXn":"After {ts} s, which is {x} time constants, the capacitor","sw.isAt":"{pre} is at <b>{val}</b>: {st}.","sw.almost0":"almost 0 V","sw.empty":"practically empty","sw.pctOf":"{pc}% of {V} V","sw.leftP":"(After 1, 2, 3 time constants 37%, 14%, 5% is left.)","sw.fullP":"(After 1, 2, 3 time constants it is 63%, 86%, 95% full.)","sw.cur0":"The current started at {V} ÷ {R} kΩ = {I0} and that is the current right now.","sw.curNone":"The current started at {V} ÷ {R} kΩ = {I0} and has fallen to almost nothing.","sw.curTo":"The current started at {V} ÷ {R} kΩ = {I0} and has fallen to {I}.","sw.fiveE":"After 5 time constants it is practically empty.","sw.fiveF":"After 5 time constants it is practically full.","sw.safePacer":"Only a doctor can set or change a pacemaker.","sw.safeHV":"Above 50 V a charged capacitor can kill, even after switch-off: only a licensed electrician should open such circuits.","sw.tryD":"Try it: double the resistance R and watch the curve fall half as fast.","sw.tryC":"Try it: double the resistance R and watch the curve rise half as fast.",
  "name":"RC Circuits: Charging, Discharging & Time Constant",
  "fsub":"time constant τ = R × C (s); charging Vc = V₀(1 − e^(−t/τ)); discharging Vc = V₀ e^(−t/τ); current I = (V₀ ÷ R) e^(−t/τ)",
  "idea":"A capacitor does not fill or empty at once. Through a resistor the current is biggest at the start and dies away, so the voltage curves towards its final value. The time constant τ = RC sets the pace: after one τ the capacitor is 63% charged.",
  "p.R":"resistance R","p.C":"capacitance C","p.V":"supply voltage V₀","p.ts":"time after the switch t","p.md":"charging or discharging",
  "ex.flash":"📸 Camera flash recharging","ex.wiper":"🚗 Car wiper delay timer","ex.pacer":"🏥 Pacemaker timing circuit","ex.lab":"🔬 School lab: an LED fades as a capacitor discharges",
  "v.tau":"time constant τ = RC","v.I0":"starting current I₀ = V₀ ÷ R","v.t":"time t","v.Vc":"capacitor voltage Vc","v.I":"current I now","v.Q":"charge Q = C Vc","v.E":"energy stored ½C Vc²",
  "t1":"τ = RC = {R} kΩ × {C} µF = {tau}. After t = {t} s (= {x} τ) the capacitor is at {Vc} V, which is {pc}% of {V} V.",
  "t1d":"τ = RC = {R} kΩ × {C} µF = {tau}. After t = {t} s (= {x} τ) the capacitor has fallen to {Vc} V, which is {pc}% of {V} V.",
  "t2":"Why the curve bends: the empty capacitor pushes back nothing, so the current starts at V₀ ÷ R = {I0}. As charge builds up, Vc opposes the supply and the current falls: I = {I} now.",
  "t2d":"While discharging, the capacitor itself drives the current: I starts at V₀ ÷ R = {I0} and shrinks with the voltage, I = {I} now. Every τ the voltage drops to 37% of what it was.",
  "t3":"Ask: if R is doubled, what happens to τ and to the starting current? (τ doubles and I₀ halves; the final voltage is still V₀.)",
  "t4.flash":"A camera flash charges its capacitor from the battery through a resistor; the ready light comes on after a few τ. The lamp then empties it in about a millisecond. Flash capacitors hold a dangerous charge: never open one.",
  "t4.wiper":"An intermittent wiper or a stairway light timer uses an RC delay: a bigger R or C gives a longer pause. Turning the wiper knob changes R, and so τ.",
  "t4.pacer":"A pacemaker's timing circuit charges and discharges a tiny capacitor; each cycle sets the gap between beats. Doctors programme the rate, but the RC idea is the clock inside.",
  "t4.lab":"Unplug the battery and the LED fades instead of switching off at once: the capacitor discharges through it, fast at first and then slowly.",
  "t5":"Steady state: after about 5τ = {n5} the capacitor is 99% charged and no current flows through it, so in a DC circuit it acts like a break (an open circuit). It then stores ½CV₀² = {E} J.",
  "t6":"Rules of thumb: after 1τ the capacitor is 63% charged (37% left when discharging), after 2τ 86%, after 3τ 95%. The half-way time is t½ = τ ln 2 = {th}.",
  "q1":"On the board: R = {R} kΩ, C = {C} µF and V₀ = {V} V. The empty capacitor starts charging when the switch closes. Find τ and the capacitor voltage after {t} s.",
  "q1d":"On the board: R = {R} kΩ, C = {C} µF. The capacitor, charged to {V} V, discharges through R. Find τ and the capacitor voltage after {t} s.",
  "q2":"A {R} kΩ resistor and a {C} µF capacitor are in series. What is the time constant?",
  "q3":"An empty 100 µF capacitor charges from a {V} V supply through {R} kΩ. What is its voltage after {t} s?",
  "q4":"A {C} µF capacitor charged to {V} V discharges through {R} kΩ. How long does its voltage take to halve?",
  "q5":"A {V} V battery is switched on to an empty capacitor through a {R} kΩ resistor. What current flows at the very first instant?",
  "q6":"A {V} V supply charges a {C} µF capacitor through {R} kΩ. A long time later, what is the current, the capacitor voltage and the stored energy?",
  "s4a":"Half the voltage: e^(−t/τ) = ½ → t = τ ln 2, with τ = R × C",
  "s5a":"At t = 0 the capacitor has no charge, so Vc = 0 and the whole V₀ is across R",
  "s6a":"After many τ the capacitor is full: Vc = V₀ and no current flows (open circuit)",
  "und.dis":"discharging: Vc = V₀ e^(−t/τ)","und.chg":"charging: Vc = V₀(1 − e^(−t/τ))",
  "c.chg":"Charging","c.dis":"Discharging","c.time":"time t"
 },
 es:{
   "sw.wFlash":"El flash de una cámara","sw.wWiper":"El temporizador del limpiaparabrisas de un coche","sw.wPacer":"El circuito de tiempo de un marcapasos","sw.wLab":"Un circuito del laboratorio escolar","sw.wCirc":"Un circuito","sw.s1c":"{who} carga un condensador de {C} µF (µF, microfaradios: cuánta carga guarda por voltio) desde {V} V (voltios) a través de una resistencia de {R} kΩ (kΩ, kiloohmios: miles de ohmios; frena el flujo).","sw.s1d":"{who} deja que un condensador de {C} µF (µF, microfaradios: cuánta carga guarda por voltio) se vacíe a través de una resistencia de {R} kΩ (kΩ, kiloohmios: miles de ohmios; frena el flujo), empezando desde {V} V (voltios).","sw.ideaC":"Un condensador se llena a través de una resistencia como un cubo por un tubo fino: rápido al principio, luego cada vez más lento. La <b>constante de tiempo</b> (resistencia × capacidad) dice lo rápido que ocurre.","sw.ideaD":"Un condensador se vacía a través de una resistencia como un cubo por un tubo fino: rápido al principio, luego cada vez más lento. La <b>constante de tiempo</b> (resistencia × capacidad) dice lo rápido que ocurre.","sw.tc":"Constante de tiempo = {R} kΩ × {C} µF = {RC} milésimas de segundo, es decir, <b>{tau}</b>.","sw.at0":"Justo al cerrar el interruptor (t = 0), el condensador","sw.afterTiny":"Después de {ts} s, que es solo una parte diminuta de una constante de tiempo, el condensador","sw.afterX1":"Después de {ts} s, que es {x} constante de tiempo, el condensador","sw.afterXn":"Después de {ts} s, que son {x} constantes de tiempo, el condensador","sw.isAt":"{pre} está a <b>{val}</b>: {st}.","sw.almost0":"casi 0 V","sw.empty":"prácticamente vacío","sw.pctOf":"el {pc}% de {V} V","sw.leftP":"(Después de 1, 2, 3 constantes de tiempo queda el 37%, 14%, 5%.)","sw.fullP":"(Después de 1, 2, 3 constantes de tiempo está lleno al 63%, 86%, 95%.)","sw.cur0":"La corriente empezó en {V} ÷ {R} kΩ = {I0} y esa es la corriente ahora mismo.","sw.curNone":"La corriente empezó en {V} ÷ {R} kΩ = {I0} y ha bajado casi a nada.","sw.curTo":"La corriente empezó en {V} ÷ {R} kΩ = {I0} y ha bajado a {I}.","sw.fiveE":"Después de 5 constantes de tiempo está prácticamente vacío.","sw.fiveF":"Después de 5 constantes de tiempo está prácticamente lleno.","sw.safePacer":"Solo un médico puede ajustar o cambiar un marcapasos.","sw.safeHV":"Por encima de 50 V un condensador cargado puede matar, incluso apagado: solo un electricista autorizado debe abrir esos circuitos.","sw.tryD":"Pruébalo: duplica la resistencia R y mira cómo la curva baja la mitad de rápido.","sw.tryC":"Pruébalo: duplica la resistencia R y mira cómo la curva sube la mitad de rápido.",
  "name":"Circuitos RC: carga, descarga y constante de tiempo",
  "fsub":"constante de tiempo τ = R × C (s); carga Vc = V₀(1 − e^(−t/τ)); descarga Vc = V₀ e^(−t/τ); corriente I = (V₀ ÷ R) e^(−t/τ)",
  "idea":"Un condensador no se llena ni se vacía de golpe. A través de una resistencia la corriente es máxima al principio y se va apagando, así que el voltaje se curva hacia su valor final. La constante de tiempo τ = RC marca el ritmo: tras un τ el condensador tiene el 63% de su carga.",
  "p.R":"resistencia R","p.C":"capacidad C","p.V":"voltaje de la fuente V₀","p.ts":"tiempo tras cerrar el interruptor t","p.md":"carga o descarga",
  "ex.flash":"📸 Flash de cámara recargándose","ex.wiper":"🚗 Temporizador del limpiaparabrisas","ex.pacer":"🏥 Circuito de ritmo de un marcapasos","ex.lab":"🔬 Laboratorio escolar: un LED se apaga poco a poco al descargarse el condensador",
  "v.tau":"constante de tiempo τ = RC","v.I0":"corriente inicial I₀ = V₀ ÷ R","v.t":"tiempo t","v.Vc":"voltaje del condensador Vc","v.I":"corriente I ahora","v.Q":"carga Q = C Vc","v.E":"energía almacenada ½C Vc²",
  "t1":"τ = RC = {R} kΩ × {C} µF = {tau}. Tras t = {t} s (= {x} τ) el condensador está a {Vc} V, el {pc}% de {V} V.",
  "t1d":"τ = RC = {R} kΩ × {C} µF = {tau}. Tras t = {t} s (= {x} τ) el condensador ha bajado a {Vc} V, el {pc}% de {V} V.",
  "t2":"Por qué se curva: el condensador vacío no se opone, así que la corriente empieza en V₀ ÷ R = {I0}. Al acumularse carga, Vc se opone a la fuente y la corriente baja: ahora I = {I}.",
  "t2d":"Al descargarse, el propio condensador impulsa la corriente: I empieza en V₀ ÷ R = {I0} y disminuye con el voltaje; ahora I = {I}. Cada τ el voltaje baja al 37% de lo que era.",
  "t3":"Pregunta: si se duplica R, ¿qué pasa con τ y con la corriente inicial? (τ se duplica e I₀ se reduce a la mitad; el voltaje final sigue siendo V₀.)",
  "t4.flash":"El flash carga su condensador desde la pila a través de una resistencia; la luz de listo se enciende tras unos pocos τ. Luego la lámpara lo vacía en un milisegundo. Estos condensadores guardan una carga peligrosa: nunca abras uno.",
  "t4.wiper":"Un limpiaparabrisas intermitente o el temporizador de la luz de una escalera usan un retardo RC: más R o más C dan una pausa más larga. Al girar la perilla cambia R, y con ella τ.",
  "t4.pacer":"El circuito de ritmo de un marcapasos carga y descarga un condensador diminuto; cada ciclo fija el intervalo entre latidos. El médico programa el ritmo, pero el reloj interno es la idea RC.",
  "t4.lab":"Desconecta la pila y el LED se apaga poco a poco en lugar de apagarse de golpe: el condensador se descarga a través de él, rápido al principio y luego despacio.",
  "t5":"Estado estacionario: tras unos 5τ = {n5} el condensador está cargado al 99% y ya no pasa corriente por él; en corriente continua actúa como un circuito abierto. Entonces guarda ½CV₀² = {E} J.",
  "t6":"Reglas prácticas: tras 1τ el condensador está al 63% (queda el 37% al descargar), tras 2τ al 86%, tras 3τ al 95%. El tiempo a la mitad es t½ = τ ln 2 = {th}.",
  "q1":"En la pizarra: R = {R} kΩ, C = {C} µF y V₀ = {V} V. El condensador vacío empieza a cargarse al cerrar el interruptor. Halla τ y el voltaje del condensador a los {t} s.",
  "q1d":"En la pizarra: R = {R} kΩ, C = {C} µF. El condensador, cargado a {V} V, se descarga a través de R. Halla τ y su voltaje a los {t} s.",
  "q2":"Una resistencia de {R} kΩ y un condensador de {C} µF están en serie. ¿Cuál es la constante de tiempo?",
  "q3":"Un condensador vacío de 100 µF se carga con una fuente de {V} V a través de {R} kΩ. ¿Cuál es su voltaje a los {t} s?",
  "q4":"Un condensador de {C} µF cargado a {V} V se descarga a través de {R} kΩ. ¿Cuánto tarda su voltaje en reducirse a la mitad?",
  "q5":"Se conecta una pila de {V} V a un condensador vacío a través de una resistencia de {R} kΩ. ¿Qué corriente circula en el primer instante?",
  "q6":"Una fuente de {V} V carga un condensador de {C} µF a través de {R} kΩ. Mucho tiempo después, ¿cuánto valen la corriente, el voltaje del condensador y la energía almacenada?",
  "s4a":"Mitad del voltaje: e^(−t/τ) = ½ → t = τ ln 2, con τ = R × C",
  "s5a":"En t = 0 el condensador no tiene carga: Vc = 0 y todo V₀ está en R",
  "s6a":"Tras muchos τ el condensador está lleno: Vc = V₀ y no pasa corriente (circuito abierto)",
  "und.dis":"descarga: Vc = V₀ e^(−t/τ)","und.chg":"carga: Vc = V₀(1 − e^(−t/τ))",
  "c.chg":"Cargando","c.dis":"Descargando","c.time":"tiempo t"
 },
 hi:{
   "sw.wFlash":"कैमरे का फ़्लैश","sw.wWiper":"कार के वाइपर का देरी टाइमर","sw.wPacer":"पेसमेकर का समय परिपथ","sw.wLab":"स्कूल प्रयोगशाला का परिपथ","sw.wCirc":"एक परिपथ","sw.s1c":"{who} {C} µF के संधारित्र (µF, माइक्रोफ़ैरड: प्रति वोल्ट कितना आवेश रखता है) को {R} kΩ के प्रतिरोधक (kΩ, किलो-ओम: हज़ारों ओम; प्रवाह धीमा करता है) से होकर {V} V (वोल्ट) से आवेशित करता है।","sw.s1d":"{who} {C} µF के संधारित्र (µF, माइक्रोफ़ैरड: प्रति वोल्ट कितना आवेश रखता है) को {R} kΩ के प्रतिरोधक (kΩ, किलो-ओम: हज़ारों ओम; प्रवाह धीमा करता है) से होकर खाली होने देता है, {V} V (वोल्ट) से शुरू करके।","sw.ideaC":"संधारित्र प्रतिरोधक से होकर ऐसे भरता है जैसे पतले पाइप से बाल्टी: पहले तेज़, फिर धीमे और धीमे। <b>समय नियतांक</b> (प्रतिरोध × धारिता) बताता है कि यह कितनी जल्दी होता है।","sw.ideaD":"संधारित्र प्रतिरोधक से होकर ऐसे खाली होता है जैसे पतले पाइप से बाल्टी: पहले तेज़, फिर धीमे और धीमे। <b>समय नियतांक</b> (प्रतिरोध × धारिता) बताता है कि यह कितनी जल्दी होता है।","sw.tc":"समय नियतांक = {R} kΩ × {C} µF = {RC} हज़ारवाँ भाग सेकंड, यानी <b>{tau}</b>।","sw.at0":"स्विच बंद होते ही (t = 0) संधारित्र","sw.afterTiny":"{ts} s बाद, जो एक समय नियतांक का बस नन्हा सा हिस्सा है, संधारित्र","sw.afterX1":"{ts} s बाद, जो {x} समय नियतांक है, संधारित्र","sw.afterXn":"{ts} s बाद, जो {x} समय नियतांक है, संधारित्र","sw.isAt":"{pre} <b>{val}</b> पर है: {st}।","sw.almost0":"लगभग 0 V","sw.empty":"लगभग खाली","sw.pctOf":"{V} V का {pc}%","sw.leftP":"(1, 2, 3 समय नियतांक बाद 37%, 14%, 5% बचता है।)","sw.fullP":"(1, 2, 3 समय नियतांक बाद यह 63%, 86%, 95% भरा होता है।)","sw.cur0":"धारा {V} ÷ {R} kΩ = {I0} से शुरू हुई और अभी यही धारा है।","sw.curNone":"धारा {V} ÷ {R} kΩ = {I0} से शुरू हुई और घटकर लगभग शून्य हो गई है।","sw.curTo":"धारा {V} ÷ {R} kΩ = {I0} से शुरू हुई और घटकर {I} रह गई है।","sw.fiveE":"5 समय नियतांक बाद यह लगभग खाली है।","sw.fiveF":"5 समय नियतांक बाद यह लगभग भरा है।","sw.safePacer":"पेसमेकर को केवल डॉक्टर ही सेट कर या बदल सकते हैं।","sw.safeHV":"50 V से ऊपर चार्ज संधारित्र जान ले सकता है, स्विच बंद करने के बाद भी: ऐसे परिपथ केवल लाइसेंसधारी इलेक्ट्रीशियन ही खोलें।","sw.tryD":"करके देखो: प्रतिरोध R दोगुना करो और वक्र को आधी तेज़ी से गिरता देखो।","sw.tryC":"करके देखो: प्रतिरोध R दोगुना करो और वक्र को आधी तेज़ी से चढ़ता देखो।",
  "name":"RC परिपथ: आवेशन, निरावेशन और समय नियतांक",
  "fsub":"समय नियतांक τ = R × C (s); आवेशन Vc = V₀(1 − e^(−t/τ)); निरावेशन Vc = V₀ e^(−t/τ); धारा I = (V₀ ÷ R) e^(−t/τ)",
  "idea":"संधारित्र एकदम से न भरता है न खाली होता है। प्रतिरोधक से होकर धारा शुरू में सबसे अधिक होती है और फिर घटती जाती है, इसलिए वोल्टता वक्र बनाते हुए अंतिम मान तक पहुँचती है। समय नियतांक τ = RC गति तय करता है: एक τ के बाद संधारित्र 63% आवेशित होता है।",
  "p.R":"प्रतिरोध R","p.C":"धारिता C","p.V":"स्रोत वोल्टता V₀","p.ts":"स्विच के बाद समय t","p.md":"आवेशन या निरावेशन",
  "ex.flash":"📸 कैमरा फ्लैश का दोबारा आवेशन","ex.wiper":"🚗 कार वाइपर का विलंब टाइमर","ex.pacer":"🏥 पेसमेकर का समय-परिपथ","ex.lab":"🔬 विद्यालय प्रयोगशाला: संधारित्र के निरावेशन से धीरे-धीरे बुझता LED",
  "v.tau":"समय नियतांक τ = RC","v.I0":"प्रारंभिक धारा I₀ = V₀ ÷ R","v.t":"समय t","v.Vc":"संधारित्र की वोल्टता Vc","v.I":"अभी की धारा I","v.Q":"आवेश Q = C Vc","v.E":"संचित ऊर्जा ½C Vc²",
  "t1":"τ = RC = {R} kΩ × {C} µF = {tau}। t = {t} s (= {x} τ) के बाद संधारित्र {Vc} V पर है, जो {V} V का {pc}% है।",
  "t1d":"τ = RC = {R} kΩ × {C} µF = {tau}। t = {t} s (= {x} τ) के बाद संधारित्र घटकर {Vc} V पर आ गया, जो {V} V का {pc}% है।",
  "t2":"वक्र क्यों मुड़ता है: खाली संधारित्र कोई विरोध नहीं करता, इसलिए धारा V₀ ÷ R = {I0} से शुरू होती है। आवेश जमा होने पर Vc स्रोत का विरोध करती है और धारा घटती है: अभी I = {I}।",
  "t2d":"निरावेशन में संधारित्र स्वयं धारा चलाता है: I, V₀ ÷ R = {I0} से शुरू होकर वोल्टता के साथ घटती है, अभी I = {I}। हर τ में वोल्टता पिछले मान की 37% रह जाती है।",
  "t3":"पूछिए: R दोगुना करने पर τ और प्रारंभिक धारा का क्या होगा? (τ दोगुना, I₀ आधी; अंतिम वोल्टता फिर भी V₀।)",
  "t4.flash":"कैमरा फ्लैश बैटरी से प्रतिरोधक के रास्ते अपने संधारित्र को आवेशित करता है; कुछ τ बाद तैयार-बत्ती जलती है। फिर लैंप उसे लगभग एक मिलीसेकंड में खाली कर देता है। फ्लैश संधारित्र में खतरनाक आवेश रहता है: इसे कभी न खोलें।",
  "t4.wiper":"रुक-रुक कर चलने वाला वाइपर या सीढ़ी की बत्ती का टाइमर RC विलंब से चलता है: बड़ा R या C लंबा विराम देता है। वाइपर की घुंडी घुमाने से R और इसलिए τ बदलता है।",
  "t4.pacer":"पेसमेकर का समय-परिपथ एक छोटे संधारित्र को आवेशित और निरावेशित करता है; हर चक्र दो धड़कनों का अंतर तय करता है। दर डॉक्टर तय करते हैं, पर भीतर की घड़ी RC का ही विचार है।",
  "t4.lab":"बैटरी हटाते ही LED एकदम नहीं बुझता, धीरे-धीरे मंद होता है: संधारित्र उससे होकर निरावेशित होता है, पहले तेज़ी से, फिर धीरे।",
  "t5":"स्थायी अवस्था: लगभग 5τ = {n5} के बाद संधारित्र 99% आवेशित होता है और उससे धारा नहीं बहती; दिष्ट धारा परिपथ में वह खुले परिपथ जैसा है। तब उसमें ½CV₀² = {E} J ऊर्जा संचित रहती है।",
  "t6":"याद रखने के नियम: 1τ के बाद 63% आवेशित (निरावेशन में 37% शेष), 2τ के बाद 86%, 3τ के बाद 95%। आधे तक पहुँचने का समय t½ = τ ln 2 = {th}।",
  "q1":"बोर्ड पर: R = {R} kΩ, C = {C} µF और V₀ = {V} V। स्विच बंद करते ही खाली संधारित्र आवेशित होने लगता है। τ और {t} s बाद संधारित्र की वोल्टता ज्ञात कीजिए।",
  "q1d":"बोर्ड पर: R = {R} kΩ, C = {C} µF। {V} V तक आवेशित संधारित्र R से होकर निरावेशित होता है। τ और {t} s बाद उसकी वोल्टता ज्ञात कीजिए।",
  "q2":"{R} kΩ का प्रतिरोधक और {C} µF का संधारित्र श्रेणीक्रम में हैं। समय नियतांक कितना है?",
  "q3":"100 µF का खाली संधारित्र {V} V स्रोत से {R} kΩ के रास्ते आवेशित होता है। {t} s बाद उसकी वोल्टता कितनी होगी?",
  "q4":"{V} V तक आवेशित {C} µF का संधारित्र {R} kΩ से होकर निरावेशित होता है। उसकी वोल्टता आधी होने में कितना समय लगेगा?",
  "q5":"{V} V की बैटरी को {R} kΩ प्रतिरोधक के रास्ते खाली संधारित्र से जोड़ा जाता है। ठीक पहले क्षण में कितनी धारा बहती है?",
  "q6":"{V} V का स्रोत {R} kΩ के रास्ते {C} µF के संधारित्र को आवेशित करता है। बहुत देर बाद धारा, संधारित्र की वोल्टता और संचित ऊर्जा कितनी होगी?",
  "s4a":"आधी वोल्टता: e^(−t/τ) = ½ → t = τ ln 2, जहाँ τ = R × C",
  "s5a":"t = 0 पर संधारित्र पर आवेश नहीं, अतः Vc = 0 और पूरी V₀ प्रतिरोधक R पर है",
  "s6a":"कई τ के बाद संधारित्र भर जाता है: Vc = V₀ और धारा शून्य (खुला परिपथ)",
  "und.dis":"निरावेशन: Vc = V₀ e^(−t/τ)","und.chg":"आवेशन: Vc = V₀(1 − e^(−t/τ))",
  "c.chg":"आवेशन","c.dis":"निरावेशन","c.time":"समय t"
 },
 te:{
   "sw.wFlash":"కెమెరా ఫ్లాష్","sw.wWiper":"కారు వైపర్ ఆలస్య టైమర్","sw.wPacer":"పేస్‌మేకర్ సమయ వలయం","sw.wLab":"పాఠశాల ప్రయోగశాల వలయం","sw.wCirc":"ఒక వలయం","sw.s1c":"{who} {C} µF కెపాసిటర్‌ను (µF, మైక్రోఫారడ్‌లు: వోల్టుకు ఎంత ఆవేశం దాచుతుందో) {R} kΩ నిరోధకం (kΩ, కిలో-ఓమ్‌లు: వేల ఓమ్‌లు; ప్రవాహాన్ని నెమ్మదిస్తుంది) గుండా {V} V (వోల్టులు) నుంచి ఆవేశపరుస్తుంది.","sw.s1d":"{who} {C} µF కెపాసిటర్‌ను (µF, మైక్రోఫారడ్‌లు: వోల్టుకు ఎంత ఆవేశం దాచుతుందో) {R} kΩ నిరోధకం (kΩ, కిలో-ఓమ్‌లు: వేల ఓమ్‌లు; ప్రవాహాన్ని నెమ్మదిస్తుంది) గుండా ఖాళీ అవనిస్తుంది, {V} V (వోల్టులు) నుంచి మొదలుపెట్టి.","sw.ideaC":"కెపాసిటర్ నిరోధకం గుండా సన్నని గొట్టం ద్వారా బకెట్ లాగా నిండుతుంది: మొదట వేగంగా, తర్వాత నెమ్మదిగా, ఇంకా నెమ్మదిగా. <b>కాల స్థిరాంకం</b> (నిరోధం × కెపాసిటెన్స్) అది ఎంత త్వరగా జరుగుతుందో చెబుతుంది.","sw.ideaD":"కెపాసిటర్ నిరోధకం గుండా సన్నని గొట్టం ద్వారా బకెట్ లాగా ఖాళీ అవుతుంది: మొదట వేగంగా, తర్వాత నెమ్మదిగా, ఇంకా నెమ్మదిగా. <b>కాల స్థిరాంకం</b> (నిరోధం × కెపాసిటెన్స్) అది ఎంత త్వరగా జరుగుతుందో చెబుతుంది.","sw.tc":"కాల స్థిరాంకం = {R} kΩ × {C} µF = {RC} సెకనులో వెయ్యో వంతులు, అంటే <b>{tau}</b>.","sw.at0":"స్విచ్ మూసిన వెంటనే (t = 0) కెపాసిటర్","sw.afterTiny":"{ts} s తర్వాత, ఇది ఒక కాల స్థిరాంకంలో చాలా చిన్న భాగం మాత్రమే, కెపాసిటర్","sw.afterX1":"{ts} s తర్వాత, ఇది {x} కాల స్థిరాంకం, కెపాసిటర్","sw.afterXn":"{ts} s తర్వాత, ఇది {x} కాల స్థిరాంకాలు, కెపాసిటర్","sw.isAt":"{pre} <b>{val}</b> వద్ద ఉంది: {st}.","sw.almost0":"దాదాపు 0 V","sw.empty":"దాదాపు ఖాళీ","sw.pctOf":"{V} V లో {pc}%","sw.leftP":"(1, 2, 3 కాల స్థిరాంకాల తర్వాత 37%, 14%, 5% మిగులుతుంది.)","sw.fullP":"(1, 2, 3 కాల స్థిరాంకాల తర్వాత అది 63%, 86%, 95% నిండుతుంది.)","sw.cur0":"విద్యుత్ ప్రవాహం {V} ÷ {R} kΩ = {I0} వద్ద మొదలైంది, ఇప్పుడు ప్రవాహం అదే.","sw.curNone":"విద్యుత్ ప్రవాహం {V} ÷ {R} kΩ = {I0} వద్ద మొదలై దాదాపు సున్నాకు పడిపోయింది.","sw.curTo":"విద్యుత్ ప్రవాహం {V} ÷ {R} kΩ = {I0} వద్ద మొదలై {I} కి పడిపోయింది.","sw.fiveE":"5 కాల స్థిరాంకాల తర్వాత అది దాదాపు ఖాళీ.","sw.fiveF":"5 కాల స్థిరాంకాల తర్వాత అది దాదాపు నిండుగా ఉంటుంది.","sw.safePacer":"పేస్‌మేకర్‌ను డాక్టర్ మాత్రమే అమర్చగలరు లేదా మార్చగలరు.","sw.safeHV":"50 V పైన ఛార్జ్ అయిన కెపాసిటర్ ప్రాణం తీయగలదు, స్విచ్ ఆపిన తర్వాత కూడా: అలాంటి వలయాలను లైసెన్స్ ఉన్న ఎలక్ట్రీషియన్ మాత్రమే తెరవాలి.","sw.tryD":"ప్రయత్నించు: నిరోధం R ను రెట్టింపు చేయి, వక్రం సగం వేగంతో దిగడం చూడు.","sw.tryC":"ప్రయత్నించు: నిరోధం R ను రెట్టింపు చేయి, వక్రం సగం వేగంతో ఎక్కడం చూడు.",
  "name":"RC వలయాలు: ఆవేశపరచడం, ఉత్సర్గ, కాల స్థిరాంకం",
  "fsub":"కాల స్థిరాంకం τ = R × C (s); ఆవేశపరచడం Vc = V₀(1 − e^(−t/τ)); ఉత్సర్గ Vc = V₀ e^(−t/τ); విద్యుత్ ప్రవాహం I = (V₀ ÷ R) e^(−t/τ)",
  "idea":"కెపాసిటర్ ఒక్కసారిగా నిండదు, ఖాళీ కాదు. నిరోధకం ద్వారా ప్రవాహం మొదట అత్యధికంగా ఉండి తగ్గిపోతుంది, కాబట్టి వోల్టేజి వక్రంగా తుది విలువను చేరుతుంది. కాల స్థిరాంకం τ = RC వేగాన్ని నిర్ణయిస్తుంది: ఒక τ తర్వాత కెపాసిటర్ 63% ఆవేశమవుతుంది.",
  "p.R":"నిరోధం R","p.C":"కెపాసిటెన్స్ C","p.V":"మూల వోల్టేజి V₀","p.ts":"స్విచ్ తర్వాత కాలం t","p.md":"ఆవేశపరచడం లేదా ఉత్సర్గ",
  "ex.flash":"📸 కెమెరా ఫ్లాష్ మళ్లీ ఆవేశమవడం","ex.wiper":"🚗 కారు వైపర్ ఆలస్య టైమర్","ex.pacer":"🏥 పేస్‌మేకర్ సమయ వలయం","ex.lab":"🔬 పాఠశాల ప్రయోగశాల: కెపాసిటర్ ఉత్సర్గతో మెల్లగా మసకబారే LED",
  "v.tau":"కాల స్థిరాంకం τ = RC","v.I0":"ప్రారంభ ప్రవాహం I₀ = V₀ ÷ R","v.t":"కాలం t","v.Vc":"కెపాసిటర్ వోల్టేజి Vc","v.I":"ఇప్పటి ప్రవాహం I","v.Q":"ఆవేశం Q = C Vc","v.E":"నిల్వ శక్తి ½C Vc²",
  "t1":"τ = RC = {R} kΩ × {C} µF = {tau}. t = {t} s (= {x} τ) తర్వాత కెపాసిటర్ {Vc} V వద్ద ఉంది, అది {V} V లో {pc}%.",
  "t1d":"τ = RC = {R} kΩ × {C} µF = {tau}. t = {t} s (= {x} τ) తర్వాత కెపాసిటర్ {Vc} V కి తగ్గింది, అది {V} V లో {pc}%.",
  "t2":"వక్రం ఎందుకు వంగుతుంది: ఖాళీ కెపాసిటర్ ఏమీ అడ్డుకోదు, కాబట్టి ప్రవాహం V₀ ÷ R = {I0} తో మొదలవుతుంది. ఆవేశం పెరిగేకొద్దీ Vc మూలాన్ని వ్యతిరేకిస్తుంది, ప్రవాహం తగ్గుతుంది: ఇప్పుడు I = {I}.",
  "t2d":"ఉత్సర్గలో కెపాసిటరే ప్రవాహాన్ని నడుపుతుంది: I, V₀ ÷ R = {I0} తో మొదలై వోల్టేజితో పాటు తగ్గుతుంది, ఇప్పుడు I = {I}. ప్రతి τ కి వోల్టేజి అంతకుముందు విలువలో 37% కి పడిపోతుంది.",
  "t3":"అడగండి: R రెట్టింపైతే τ కి, ప్రారంభ ప్రవాహానికి ఏమవుతుంది? (τ రెట్టింపు, I₀ సగం; తుది వోల్టేజి ఇంకా V₀.)",
  "t4.flash":"కెమెరా ఫ్లాష్ బ్యాటరీ నుంచి నిరోధకం ద్వారా తన కెపాసిటర్‌ను ఆవేశపరుస్తుంది; కొన్ని τ తర్వాత సిద్ధ దీపం వెలుగుతుంది. తర్వాత దీపం దానిని సుమారు ఒక మిల్లీసెకనులో ఖాళీ చేస్తుంది. ఫ్లాష్ కెపాసిటర్లలో ప్రమాదకర ఆవేశం ఉంటుంది: ఎప్పుడూ తెరవకండి.",
  "t4.wiper":"ఆగి ఆగి తిరిగే వైపర్ లేదా మెట్ల దీపం టైమర్ RC ఆలస్యంతో పనిచేస్తుంది: పెద్ద R లేదా C ఎక్కువ విరామం ఇస్తుంది. వైపర్ గుబ్బను తిప్పితే R, అందువల్ల τ మారుతుంది.",
  "t4.pacer":"పేస్‌మేకర్ సమయ వలయం ఒక చిన్న కెపాసిటర్‌ను ఆవేశపరచి ఉత్సర్గ చేస్తుంది; ప్రతి చక్రం రెండు గుండె చప్పుళ్ల మధ్య వ్యవధిని నిర్ణయిస్తుంది. రేటును వైద్యులు నిర్ణయిస్తారు, కానీ లోపలి గడియారం RC భావనే.",
  "t4.lab":"బ్యాటరీ తీసేయగానే LED ఒక్కసారిగా ఆరిపోదు, మెల్లగా మసకబారుతుంది: కెపాసిటర్ దాని ద్వారా ఉత్సర్గ చెందుతుంది, మొదట వేగంగా, తర్వాత నెమ్మదిగా.",
  "t5":"స్థిర స్థితి: సుమారు 5τ = {n5} తర్వాత కెపాసిటర్ 99% ఆవేశమై దాని ద్వారా ప్రవాహం ఆగిపోతుంది; ఏకముఖ ప్రవాహ వలయంలో అది తెరిచిన వలయంలా ప్రవర్తిస్తుంది. అప్పుడు అందులో ½CV₀² = {E} J శక్తి నిల్వ ఉంటుంది.",
  "t6":"గుర్తుంచుకునే నియమాలు: 1τ తర్వాత 63% ఆవేశం (ఉత్సర్గలో 37% మిగులుతుంది), 2τ తర్వాత 86%, 3τ తర్వాత 95%. సగం చేరే కాలం t½ = τ ln 2 = {th}.",
  "q1":"బోర్డుపై: R = {R} kΩ, C = {C} µF, V₀ = {V} V. స్విచ్ మూయగానే ఖాళీ కెపాసిటర్ ఆవేశమవడం మొదలవుతుంది. τ ను, {t} s తర్వాత కెపాసిటర్ వోల్టేజిని కనుగొనండి.",
  "q1d":"బోర్డుపై: R = {R} kΩ, C = {C} µF. {V} V కి ఆవేశమైన కెపాసిటర్ R ద్వారా ఉత్సర్గ చెందుతుంది. τ ను, {t} s తర్వాత దాని వోల్టేజిని కనుగొనండి.",
  "q2":"{R} kΩ నిరోధకం, {C} µF కెపాసిటర్ శ్రేణిలో ఉన్నాయి. కాల స్థిరాంకం ఎంత?",
  "q3":"ఖాళీ 100 µF కెపాసిటర్ {V} V మూలం నుంచి {R} kΩ ద్వారా ఆవేశమవుతుంది. {t} s తర్వాత దాని వోల్టేజి ఎంత?",
  "q4":"{V} V కి ఆవేశమైన {C} µF కెపాసిటర్ {R} kΩ ద్వారా ఉత్సర్గ చెందుతుంది. దాని వోల్టేజి సగం కావడానికి ఎంత కాలం పడుతుంది?",
  "q5":"{V} V బ్యాటరీని {R} kΩ నిరోధకం ద్వారా ఖాళీ కెపాసిటర్‌కు కలిపారు. మొదటి క్షణంలో ఎంత ప్రవాహం ప్రవహిస్తుంది?",
  "q6":"{V} V మూలం {R} kΩ ద్వారా {C} µF కెపాసిటర్‌ను ఆవేశపరుస్తుంది. చాలా సేపటి తర్వాత ప్రవాహం, కెపాసిటర్ వోల్టేజి, నిల్వ శక్తి ఎంత?",
  "s4a":"సగం వోల్టేజి: e^(−t/τ) = ½ → t = τ ln 2, ఇక్కడ τ = R × C",
  "s5a":"t = 0 వద్ద కెపాసిటర్‌పై ఆవేశం లేదు, కాబట్టి Vc = 0, మొత్తం V₀ నిరోధకం R పై ఉంటుంది",
  "s6a":"చాలా τ ల తర్వాత కెపాసిటర్ నిండుతుంది: Vc = V₀, ప్రవాహం సున్నా (తెరిచిన వలయం)",
  "und.dis":"ఉత్సర్గ: Vc = V₀ e^(−t/τ)","und.chg":"ఆవేశపరచడం: Vc = V₀(1 − e^(−t/τ))",
  "c.chg":"ఆవేశమవుతోంది","c.dis":"ఉత్సర్గ","c.time":"కాలం t"
 },
 ta:{
   "sw.wFlash":"கேமரா ஃபிளாஷ்","sw.wWiper":"காரின் துடைப்பான் தாமத நேரங்காட்டி","sw.wPacer":"இதயமுடுக்கியின் நேரச் சுற்று","sw.wLab":"பள்ளி ஆய்வகச் சுற்று","sw.wCirc":"ஒரு சுற்று","sw.s1c":"{who} {C} µF மின்தேக்கியை (µF, மைக்ரோஃபாரட்: ஒரு வோல்ட்டுக்கு எவ்வளவு மின்னூட்டம் வைக்கிறது) {R} kΩ மின்தடையம் (kΩ, கிலோ-ஓம்: ஆயிரக்கணக்கான ஓம்; ஓட்டத்தை மெதுவாக்குகிறது) வழியாக {V} V (வோல்ட்) இலிருந்து மின்னேற்றுகிறது.","sw.s1d":"{who} {C} µF மின்தேக்கியை (µF, மைக்ரோஃபாரட்: ஒரு வோல்ட்டுக்கு எவ்வளவு மின்னூட்டம் வைக்கிறது) {R} kΩ மின்தடையம் (kΩ, கிலோ-ஓம்: ஆயிரக்கணக்கான ஓம்; ஓட்டத்தை மெதுவாக்குகிறது) வழியாகக் காலியாக விடுகிறது, {V} V (வோல்ட்) இலிருந்து தொடங்கி.","sw.ideaC":"மின்தேக்கி மின்தடையம் வழியே, மெல்லிய குழாய் வழியே வாளி போல நிரம்புகிறது: முதலில் வேகமாக, பிறகு மெதுவாக, இன்னும் மெதுவாக. <b>நேர மாறிலி</b> (மின்தடை × மின்தேக்குத்திறன்) அது எவ்வளவு விரைவு எனச் சொல்கிறது.","sw.ideaD":"மின்தேக்கி மின்தடையம் வழியே, மெல்லிய குழாய் வழியே வாளி போலக் காலியாகிறது: முதலில் வேகமாக, பிறகு மெதுவாக, இன்னும் மெதுவாக. <b>நேர மாறிலி</b> (மின்தடை × மின்தேக்குத்திறன்) அது எவ்வளவு விரைவு எனச் சொல்கிறது.","sw.tc":"நேர மாறிலி = {R} kΩ × {C} µF = {RC} ஆயிரத்தில் ஒரு வினாடிகள், அதாவது <b>{tau}</b>.","sw.at0":"சுவிட்ச் மூடிய உடனே (t = 0) மின்தேக்கி","sw.afterTiny":"{ts} s க்குப் பிறகு, இது ஒரு நேர மாறிலியின் மிகச் சிறு பகுதி மட்டுமே, மின்தேக்கி","sw.afterX1":"{ts} s க்குப் பிறகு, இது {x} நேர மாறிலி, மின்தேக்கி","sw.afterXn":"{ts} s க்குப் பிறகு, இது {x} நேர மாறிலிகள், மின்தேக்கி","sw.isAt":"{pre} <b>{val}</b> இல் உள்ளது: {st}.","sw.almost0":"ஏறக்குறைய 0 V","sw.empty":"ஏறக்குறையக் காலி","sw.pctOf":"{V} V இல் {pc}%","sw.leftP":"(1, 2, 3 நேர மாறிலிகளுக்குப் பிறகு 37%, 14%, 5% மிஞ்சுகிறது.)","sw.fullP":"(1, 2, 3 நேர மாறிலிகளுக்குப் பிறகு அது 63%, 86%, 95% நிரம்பியிருக்கும்.)","sw.cur0":"மின்னோட்டம் {V} ÷ {R} kΩ = {I0} இல் தொடங்கியது, இப்போதைய மின்னோட்டமும் அதுவே.","sw.curNone":"மின்னோட்டம் {V} ÷ {R} kΩ = {I0} இல் தொடங்கி ஏறக்குறையப் பூஜ்ஜியமாகக் குறைந்துவிட்டது.","sw.curTo":"மின்னோட்டம் {V} ÷ {R} kΩ = {I0} இல் தொடங்கி {I} ஆகக் குறைந்துவிட்டது.","sw.fiveE":"5 நேர மாறிலிகளுக்குப் பிறகு அது ஏறக்குறையக் காலி.","sw.fiveF":"5 நேர மாறிலிகளுக்குப் பிறகு அது ஏறக்குறைய நிரம்பியிருக்கும்.","sw.safePacer":"இதயமுடுக்கியை மருத்துவர் மட்டுமே அமைக்கவோ மாற்றவோ முடியும்.","sw.safeHV":"50 V க்கு மேல் மின்னேற்றிய மின்தேக்கி உயிரைப் பறிக்கலாம், அணைத்த பிறகும்: அத்தகைய சுற்றுகளை உரிமம் பெற்ற மின்பணியாளர் மட்டுமே திறக்க வேண்டும்.","sw.tryD":"செய்து பார்: மின்தடை R ஐ இரு மடங்காக்கி, வளைவு பாதி வேகத்தில் இறங்குவதைப் பார்.","sw.tryC":"செய்து பார்: மின்தடை R ஐ இரு மடங்காக்கி, வளைவு பாதி வேகத்தில் ஏறுவதைப் பார்.",
  "name":"RC சுற்றுகள்: மின்னேற்றம், மின்னிறக்கம், நேர மாறிலி",
  "fsub":"நேர மாறிலி τ = R × C (s); மின்னேற்றம் Vc = V₀(1 − e^(−t/τ)); மின்னிறக்கம் Vc = V₀ e^(−t/τ); மின்னோட்டம் I = (V₀ ÷ R) e^(−t/τ)",
  "idea":"மின்தேக்கி ஒரே நொடியில் நிரம்புவதும் இல்லை, காலியாவதும் இல்லை. மின்தடையாக்கி வழியாக மின்னோட்டம் தொடக்கத்தில் மிக அதிகமாக இருந்து குறைகிறது; அதனால் மின்னழுத்தம் வளைவாக இறுதி மதிப்பை அடைகிறது. நேர மாறிலி τ = RC வேகத்தைத் தீர்மானிக்கிறது: ஒரு τ க்குப் பின் மின்தேக்கி 63% மின்னேறியிருக்கும்.",
  "p.R":"மின்தடை R","p.C":"மின்தேக்குத்திறன் C","p.V":"மூல மின்னழுத்தம் V₀","p.ts":"சுவிட்சுக்குப் பின் நேரம் t","p.md":"மின்னேற்றம் அல்லது மின்னிறக்கம்",
  "ex.flash":"📸 கேமரா ஃபிளாஷ் மீண்டும் மின்னேறுதல்","ex.wiper":"🚗 கார் வைப்பர் தாமத நேரங்காட்டி","ex.pacer":"🏥 இதயமுடுக்கியின் நேரச் சுற்று","ex.lab":"🔬 பள்ளி ஆய்வகம்: மின்தேக்கி மின்னிறங்க மெதுவாக மங்கும் LED",
  "v.tau":"நேர மாறிலி τ = RC","v.I0":"தொடக்க மின்னோட்டம் I₀ = V₀ ÷ R","v.t":"நேரம் t","v.Vc":"மின்தேக்கி மின்னழுத்தம் Vc","v.I":"இப்போதைய மின்னோட்டம் I","v.Q":"மின்னூட்டம் Q = C Vc","v.E":"சேமித்த ஆற்றல் ½C Vc²",
  "t1":"τ = RC = {R} kΩ × {C} µF = {tau}. t = {t} s (= {x} τ) க்குப் பின் மின்தேக்கி {Vc} V இல் உள்ளது; இது {V} V இன் {pc}%.",
  "t1d":"τ = RC = {R} kΩ × {C} µF = {tau}. t = {t} s (= {x} τ) க்குப் பின் மின்தேக்கி {Vc} V ஆகக் குறைந்துள்ளது; இது {V} V இன் {pc}%.",
  "t2":"வளைவு ஏன்: காலியான மின்தேக்கி எதிர்ப்பதில்லை, எனவே மின்னோட்டம் V₀ ÷ R = {I0} இல் தொடங்குகிறது. மின்னூட்டம் சேரச் சேர Vc மூலத்தை எதிர்க்கிறது, மின்னோட்டம் குறைகிறது: இப்போது I = {I}.",
  "t2d":"மின்னிறக்கத்தில் மின்தேக்கியே மின்னோட்டத்தை இயக்குகிறது: I, V₀ ÷ R = {I0} இல் தொடங்கி மின்னழுத்தத்துடன் குறைகிறது; இப்போது I = {I}. ஒவ்வொரு τ விலும் மின்னழுத்தம் முந்தைய மதிப்பின் 37% ஆகிறது.",
  "t3":"கேளுங்கள்: R இரட்டிப்பானால் τ க்கும் தொடக்க மின்னோட்டத்துக்கும் என்ன ஆகும்? (τ இரட்டிப்பு, I₀ பாதி; இறுதி மின்னழுத்தம் இன்னும் V₀.)",
  "t4.flash":"கேமரா ஃபிளாஷ் மின்கலத்திலிருந்து மின்தடையாக்கி வழியாக தன் மின்தேக்கியை மின்னேற்றுகிறது; சில τ க்குப் பின் தயார் விளக்கு எரிகிறது. பிறகு விளக்கு அதை ஏறக்குறைய ஒரு மில்லிநொடியில் காலியாக்குகிறது. ஃபிளாஷ் மின்தேக்கிகளில் ஆபத்தான மின்னூட்டம் இருக்கும்: ஒருபோதும் திறக்க வேண்டாம்.",
  "t4.wiper":"இடைவிட்டு இயங்கும் வைப்பரும் படிக்கட்டு விளக்கு நேரங்காட்டியும் RC தாமதத்தால் இயங்குகின்றன: பெரிய R அல்லது C நீண்ட இடைவெளி தரும். வைப்பர் குமிழைத் திருப்பினால் R மாறுகிறது, அதனால் τ மாறுகிறது.",
  "t4.pacer":"இதயமுடுக்கியின் நேரச் சுற்று ஒரு சிறிய மின்தேக்கியை மின்னேற்றி மின்னிறக்குகிறது; ஒவ்வொரு சுழற்சியும் இரு துடிப்புகளுக்கு இடையேயான இடைவெளியை அமைக்கிறது. வேகத்தை மருத்துவர் அமைக்கிறார், ஆனால் உள்ளே இருக்கும் கடிகாரம் RC கருத்தே.",
  "t4.lab":"மின்கலத்தை எடுத்ததும் LED உடனே அணையாமல் மெதுவாக மங்குகிறது: மின்தேக்கி அதன் வழியே மின்னிறங்குகிறது, முதலில் வேகமாக, பின் மெதுவாக.",
  "t5":"நிலைத்த நிலை: ஏறக்குறைய 5τ = {n5} க்குப் பின் மின்தேக்கி 99% மின்னேறி, அதன் வழியே மின்னோட்டம் பாய்வதில்லை; நேர்மின் சுற்றில் அது திறந்த சுற்று போல் செயல்படுகிறது. அப்போது அதில் ½CV₀² = {E} J ஆற்றல் சேமிக்கப்பட்டிருக்கும்.",
  "t6":"நினைவு விதிகள்: 1τ க்குப் பின் 63% மின்னேற்றம் (மின்னிறக்கத்தில் 37% மீதம்), 2τ க்குப் பின் 86%, 3τ க்குப் பின் 95%. பாதியை அடையும் நேரம் t½ = τ ln 2 = {th}.",
  "q1":"பலகையில்: R = {R} kΩ, C = {C} µF, V₀ = {V} V. சுவிட்சை மூடியதும் காலியான மின்தேக்கி மின்னேறத் தொடங்குகிறது. τ ஐயும் {t} s க்குப் பின் மின்தேக்கி மின்னழுத்தத்தையும் காண்க.",
  "q1d":"பலகையில்: R = {R} kΩ, C = {C} µF. {V} V வரை மின்னேறிய மின்தேக்கி R வழியாக மின்னிறங்குகிறது. τ ஐயும் {t} s க்குப் பின் அதன் மின்னழுத்தத்தையும் காண்க.",
  "q2":"{R} kΩ மின்தடையாக்கியும் {C} µF மின்தேக்கியும் தொடராக உள்ளன. நேர மாறிலி என்ன?",
  "q3":"காலியான 100 µF மின்தேக்கி {V} V மூலத்திலிருந்து {R} kΩ வழியாக மின்னேறுகிறது. {t} s க்குப் பின் அதன் மின்னழுத்தம் என்ன?",
  "q4":"{V} V வரை மின்னேறிய {C} µF மின்தேக்கி {R} kΩ வழியாக மின்னிறங்குகிறது. அதன் மின்னழுத்தம் பாதியாக எவ்வளவு நேரம் ஆகும்?",
  "q5":"{V} V மின்கலம் {R} kΩ மின்தடையாக்கி வழியாக காலியான மின்தேக்கியுடன் இணைக்கப்படுகிறது. முதல் கணத்தில் எவ்வளவு மின்னோட்டம் பாயும்?",
  "q6":"{V} V மூலம் {R} kΩ வழியாக {C} µF மின்தேக்கியை மின்னேற்றுகிறது. நீண்ட நேரத்திற்குப் பின் மின்னோட்டம், மின்தேக்கி மின்னழுத்தம், சேமித்த ஆற்றல் என்ன?",
  "s4a":"பாதி மின்னழுத்தம்: e^(−t/τ) = ½ → t = τ ln 2, இங்கு τ = R × C",
  "s5a":"t = 0 இல் மின்தேக்கியில் மின்னூட்டம் இல்லை, எனவே Vc = 0; முழு V₀ உம் R மீது உள்ளது",
  "s6a":"பல τ க்குப் பின் மின்தேக்கி நிரம்புகிறது: Vc = V₀, மின்னோட்டம் சுழி (திறந்த சுற்று)",
  "und.dis":"மின்னிறக்கம்: Vc = V₀ e^(−t/τ)","und.chg":"மின்னேற்றம்: Vc = V₀(1 − e^(−t/τ))",
  "c.chg":"மின்னேறுகிறது","c.dis":"மின்னிறங்குகிறது","c.time":"நேரம் t"
 },
 kn:{
   "sw.wFlash":"ಕ್ಯಾಮೆರಾ ಫ್ಲ್ಯಾಶ್","sw.wWiper":"ಕಾರಿನ ವೈಪರ್ ವಿಳಂಬ ಟೈಮರ್","sw.wPacer":"ಪೇಸ್‌ಮೇಕರ್‌ನ ಸಮಯ ಮಂಡಲ","sw.wLab":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದ ಮಂಡಲ","sw.wCirc":"ಒಂದು ಮಂಡಲ","sw.s1c":"{who} {C} µF ಧಾರಕವನ್ನು (µF, ಮೈಕ್ರೋಫ್ಯಾರಡ್: ಪ್ರತಿ ವೋಲ್ಟ್‌ಗೆ ಎಷ್ಟು ಆವೇಶ ಹಿಡಿಯುತ್ತದೆ) {R} kΩ ರೋಧಕದ (kΩ, ಕಿಲೋ-ಓಮ್: ಸಾವಿರಾರು ಓಮ್; ಹರಿವನ್ನು ನಿಧಾನಗೊಳಿಸುತ್ತದೆ) ಮೂಲಕ {V} V (ವೋಲ್ಟ್) ನಿಂದ ಆವೇಶಗೊಳಿಸುತ್ತದೆ.","sw.s1d":"{who} {C} µF ಧಾರಕವನ್ನು (µF, ಮೈಕ್ರೋಫ್ಯಾರಡ್: ಪ್ರತಿ ವೋಲ್ಟ್‌ಗೆ ಎಷ್ಟು ಆವೇಶ ಹಿಡಿಯುತ್ತದೆ) {R} kΩ ರೋಧಕದ (kΩ, ಕಿಲೋ-ಓಮ್: ಸಾವಿರಾರು ಓಮ್; ಹರಿವನ್ನು ನಿಧಾನಗೊಳಿಸುತ್ತದೆ) ಮೂಲಕ ಖಾಲಿಯಾಗಲು ಬಿಡುತ್ತದೆ, {V} V (ವೋಲ್ಟ್) ನಿಂದ ಆರಂಭಿಸಿ.","sw.ideaC":"ಧಾರಕ ರೋಧಕದ ಮೂಲಕ, ತೆಳು ಕೊಳವೆಯ ಮೂಲಕ ಬಕೆಟ್‌ನಂತೆ ತುಂಬುತ್ತದೆ: ಮೊದಲು ವೇಗವಾಗಿ, ನಂತರ ನಿಧಾನವಾಗಿ, ಇನ್ನೂ ನಿಧಾನವಾಗಿ. <b>ಕಾಲ ಸ್ಥಿರಾಂಕ</b> (ರೋಧ × ಧಾರಕತೆ) ಅದು ಎಷ್ಟು ಬೇಗ ಎಂದು ಹೇಳುತ್ತದೆ.","sw.ideaD":"ಧಾರಕ ರೋಧಕದ ಮೂಲಕ, ತೆಳು ಕೊಳವೆಯ ಮೂಲಕ ಬಕೆಟ್‌ನಂತೆ ಖಾಲಿಯಾಗುತ್ತದೆ: ಮೊದಲು ವೇಗವಾಗಿ, ನಂತರ ನಿಧಾನವಾಗಿ, ಇನ್ನೂ ನಿಧಾನವಾಗಿ. <b>ಕಾಲ ಸ್ಥಿರಾಂಕ</b> (ರೋಧ × ಧಾರಕತೆ) ಅದು ಎಷ್ಟು ಬೇಗ ಎಂದು ಹೇಳುತ್ತದೆ.","sw.tc":"ಕಾಲ ಸ್ಥಿರಾಂಕ = {R} kΩ × {C} µF = {RC} ಸೆಕೆಂಡಿನ ಸಾವಿರದ ಭಾಗಗಳು, ಅಂದರೆ <b>{tau}</b>.","sw.at0":"ಸ್ವಿಚ್ ಮುಚ್ಚಿದ ಕೂಡಲೇ (t = 0) ಧಾರಕ","sw.afterTiny":"{ts} s ನಂತರ, ಇದು ಒಂದು ಕಾಲ ಸ್ಥಿರಾಂಕದ ತುಂಬಾ ಚಿಕ್ಕ ಭಾಗ ಮಾತ್ರ, ಧಾರಕ","sw.afterX1":"{ts} s ನಂತರ, ಇದು {x} ಕಾಲ ಸ್ಥಿರಾಂಕ, ಧಾರಕ","sw.afterXn":"{ts} s ನಂತರ, ಇದು {x} ಕಾಲ ಸ್ಥಿರಾಂಕಗಳು, ಧಾರಕ","sw.isAt":"{pre} <b>{val}</b> ನಲ್ಲಿದೆ: {st}.","sw.almost0":"ಬಹುತೇಕ 0 V","sw.empty":"ಬಹುತೇಕ ಖಾಲಿ","sw.pctOf":"{V} V ನ {pc}%","sw.leftP":"(1, 2, 3 ಕಾಲ ಸ್ಥಿರಾಂಕಗಳ ನಂತರ 37%, 14%, 5% ಉಳಿಯುತ್ತದೆ.)","sw.fullP":"(1, 2, 3 ಕಾಲ ಸ್ಥಿರಾಂಕಗಳ ನಂತರ ಅದು 63%, 86%, 95% ತುಂಬಿರುತ್ತದೆ.)","sw.cur0":"ವಿದ್ಯುತ್ ಪ್ರವಾಹ {V} ÷ {R} kΩ = {I0} ನಿಂದ ಆರಂಭವಾಯಿತು, ಈಗಿನ ಪ್ರವಾಹವೂ ಅದೇ.","sw.curNone":"ವಿದ್ಯುತ್ ಪ್ರವಾಹ {V} ÷ {R} kΩ = {I0} ನಿಂದ ಆರಂಭವಾಗಿ ಬಹುತೇಕ ಸೊನ್ನೆಗೆ ಇಳಿದಿದೆ.","sw.curTo":"ವಿದ್ಯುತ್ ಪ್ರವಾಹ {V} ÷ {R} kΩ = {I0} ನಿಂದ ಆರಂಭವಾಗಿ {I} ಗೆ ಇಳಿದಿದೆ.","sw.fiveE":"5 ಕಾಲ ಸ್ಥಿರಾಂಕಗಳ ನಂತರ ಅದು ಬಹುತೇಕ ಖಾಲಿ.","sw.fiveF":"5 ಕಾಲ ಸ್ಥಿರಾಂಕಗಳ ನಂತರ ಅದು ಬಹುತೇಕ ತುಂಬಿರುತ್ತದೆ.","sw.safePacer":"ಪೇಸ್‌ಮೇಕರ್ ಅನ್ನು ವೈದ್ಯರು ಮಾತ್ರ ಹೊಂದಿಸಬಹುದು ಅಥವಾ ಬದಲಿಸಬಹುದು.","sw.safeHV":"50 V ಮೇಲೆ ಚಾರ್ಜ್ ಆದ ಧಾರಕ ಪ್ರಾಣ ತೆಗೆಯಬಹುದು, ಸ್ವಿಚ್ ಆರಿಸಿದ ನಂತರವೂ: ಅಂತಹ ಮಂಡಲಗಳನ್ನು ಪರವಾನಗಿ ಇರುವ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಮಾತ್ರ ತೆರೆಯಬೇಕು.","sw.tryD":"ಮಾಡಿ ನೋಡು: ರೋಧ R ಅನ್ನು ಎರಡು ಪಟ್ಟು ಮಾಡು, ವಕ್ರರೇಖೆ ಅರ್ಧ ವೇಗದಲ್ಲಿ ಇಳಿಯುವುದನ್ನು ನೋಡು.","sw.tryC":"ಮಾಡಿ ನೋಡು: ರೋಧ R ಅನ್ನು ಎರಡು ಪಟ್ಟು ಮಾಡು, ವಕ್ರರೇಖೆ ಅರ್ಧ ವೇಗದಲ್ಲಿ ಏರುವುದನ್ನು ನೋಡು.",
  "name":"RC ಮಂಡಲಗಳು: ಆವೇಶಗೊಳಿಸುವಿಕೆ, ವಿಸರ್ಜನೆ ಮತ್ತು ಕಾಲ ಸ್ಥಿರಾಂಕ",
  "fsub":"ಕಾಲ ಸ್ಥಿರಾಂಕ τ = R × C (s); ಆವೇಶಗೊಳಿಸುವಿಕೆ Vc = V₀(1 − e^(−t/τ)); ವಿಸರ್ಜನೆ Vc = V₀ e^(−t/τ); ವಿದ್ಯುತ್ ಪ್ರವಾಹ I = (V₀ ÷ R) e^(−t/τ)",
  "idea":"ಧಾರಕ ಒಮ್ಮೆಲೇ ತುಂಬುವುದೂ ಇಲ್ಲ, ಖಾಲಿಯಾಗುವುದೂ ಇಲ್ಲ. ರೋಧಕದ ಮೂಲಕ ಪ್ರವಾಹ ಮೊದಲು ಅತಿ ಹೆಚ್ಚು ಇದ್ದು ನಂತರ ಕುಗ್ಗುತ್ತದೆ; ಆದ್ದರಿಂದ ವೋಲ್ಟೇಜ್ ವಕ್ರವಾಗಿ ಅಂತಿಮ ಮೌಲ್ಯವನ್ನು ತಲುಪುತ್ತದೆ. ಕಾಲ ಸ್ಥಿರಾಂಕ τ = RC ವೇಗವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ: ಒಂದು τ ನಂತರ ಧಾರಕ 63% ಆವೇಶಗೊಂಡಿರುತ್ತದೆ.",
  "p.R":"ರೋಧ R","p.C":"ಧಾರಕತೆ C","p.V":"ಮೂಲ ವೋಲ್ಟೇಜ್ V₀","p.ts":"ಸ್ವಿಚ್ ನಂತರದ ಸಮಯ t","p.md":"ಆವೇಶಗೊಳಿಸುವಿಕೆ ಅಥವಾ ವಿಸರ್ಜನೆ",
  "ex.flash":"📸 ಕ್ಯಾಮೆರಾ ಫ್ಲ್ಯಾಶ್ ಮತ್ತೆ ಆವೇಶಗೊಳ್ಳುವುದು","ex.wiper":"🚗 ಕಾರ್ ವೈಪರ್ ವಿಳಂಬ ಟೈಮರ್","ex.pacer":"🏥 ಪೇಸ್‌ಮೇಕರ್ ಸಮಯ ಮಂಡಲ","ex.lab":"🔬 ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ: ಧಾರಕ ವಿಸರ್ಜನೆಯಿಂದ ನಿಧಾನವಾಗಿ ಮಂದವಾಗುವ LED",
  "v.tau":"ಕಾಲ ಸ್ಥಿರಾಂಕ τ = RC","v.I0":"ಆರಂಭಿಕ ಪ್ರವಾಹ I₀ = V₀ ÷ R","v.t":"ಸಮಯ t","v.Vc":"ಧಾರಕದ ವೋಲ್ಟೇಜ್ Vc","v.I":"ಈಗಿನ ಪ್ರವಾಹ I","v.Q":"ಆವೇಶ Q = C Vc","v.E":"ಸಂಗ್ರಹಿತ ಶಕ್ತಿ ½C Vc²",
  "t1":"τ = RC = {R} kΩ × {C} µF = {tau}. t = {t} s (= {x} τ) ನಂತರ ಧಾರಕ {Vc} V ನಲ್ಲಿದೆ; ಇದು {V} V ನ {pc}%.",
  "t1d":"τ = RC = {R} kΩ × {C} µF = {tau}. t = {t} s (= {x} τ) ನಂತರ ಧಾರಕ {Vc} V ಗೆ ಇಳಿದಿದೆ; ಇದು {V} V ನ {pc}%.",
  "t2":"ವಕ್ರ ಏಕೆ ಬಾಗುತ್ತದೆ: ಖಾಲಿ ಧಾರಕ ಯಾವುದೇ ವಿರೋಧ ತೋರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಪ್ರವಾಹ V₀ ÷ R = {I0} ನಿಂದ ಆರಂಭವಾಗುತ್ತದೆ. ಆವೇಶ ಸೇರಿದಂತೆ Vc ಮೂಲವನ್ನು ವಿರೋಧಿಸುತ್ತದೆ, ಪ್ರವಾಹ ಕುಗ್ಗುತ್ತದೆ: ಈಗ I = {I}.",
  "t2d":"ವಿಸರ್ಜನೆಯಲ್ಲಿ ಧಾರಕವೇ ಪ್ರವಾಹವನ್ನು ನಡೆಸುತ್ತದೆ: I, V₀ ÷ R = {I0} ನಿಂದ ಆರಂಭವಾಗಿ ವೋಲ್ಟೇಜ್‌ನೊಂದಿಗೆ ಕುಗ್ಗುತ್ತದೆ; ಈಗ I = {I}. ಪ್ರತಿ τ ಗೆ ವೋಲ್ಟೇಜ್ ಹಿಂದಿನ ಮೌಲ್ಯದ 37% ಕ್ಕೆ ಇಳಿಯುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: R ದ್ವಿಗುಣಗೊಂಡರೆ τ ಮತ್ತು ಆರಂಭಿಕ ಪ್ರವಾಹಕ್ಕೆ ಏನಾಗುತ್ತದೆ? (τ ದ್ವಿಗುಣ, I₀ ಅರ್ಧ; ಅಂತಿಮ ವೋಲ್ಟೇಜ್ ಇನ್ನೂ V₀.)",
  "t4.flash":"ಕ್ಯಾಮೆರಾ ಫ್ಲ್ಯಾಶ್ ಬ್ಯಾಟರಿಯಿಂದ ರೋಧಕದ ಮೂಲಕ ತನ್ನ ಧಾರಕವನ್ನು ಆವೇಶಗೊಳಿಸುತ್ತದೆ; ಕೆಲವು τ ನಂತರ ಸಿದ್ಧ ದೀಪ ಬೆಳಗುತ್ತದೆ. ನಂತರ ದೀಪ ಅದನ್ನು ಸುಮಾರು ಒಂದು ಮಿಲಿಸೆಕೆಂಡಿನಲ್ಲಿ ಖಾಲಿ ಮಾಡುತ್ತದೆ. ಫ್ಲ್ಯಾಶ್ ಧಾರಕಗಳಲ್ಲಿ ಅಪಾಯಕಾರಿ ಆವೇಶ ಇರುತ್ತದೆ: ಎಂದಿಗೂ ತೆರೆಯಬೇಡಿ.",
  "t4.wiper":"ಬಿಟ್ಟು ಬಿಟ್ಟು ಚಲಿಸುವ ವೈಪರ್ ಅಥವಾ ಮೆಟ್ಟಿಲು ದೀಪದ ಟೈಮರ್ RC ವಿಳಂಬದಿಂದ ಕೆಲಸ ಮಾಡುತ್ತದೆ: ದೊಡ್ಡ R ಅಥವಾ C ಹೆಚ್ಚು ವಿರಾಮ ಕೊಡುತ್ತದೆ. ವೈಪರ್ ಗುಬ್ಬಿ ತಿರುಗಿಸಿದರೆ R, ಹಾಗಾಗಿ τ ಬದಲಾಗುತ್ತದೆ.",
  "t4.pacer":"ಪೇಸ್‌ಮೇಕರ್ ಸಮಯ ಮಂಡಲ ಒಂದು ಚಿಕ್ಕ ಧಾರಕವನ್ನು ಆವೇಶಗೊಳಿಸಿ ವಿಸರ್ಜಿಸುತ್ತದೆ; ಪ್ರತಿ ಚಕ್ರ ಎರಡು ಹೃದಯ ಬಡಿತಗಳ ನಡುವಿನ ಅಂತರವನ್ನು ನಿಗದಿಪಡಿಸುತ್ತದೆ. ದರವನ್ನು ವೈದ್ಯರು ನಿಗದಿಪಡಿಸುತ್ತಾರೆ, ಆದರೆ ಒಳಗಿನ ಗಡಿಯಾರ RC ಕಲ್ಪನೆಯೇ.",
  "t4.lab":"ಬ್ಯಾಟರಿ ತೆಗೆದಾಗ LED ಒಮ್ಮೆಲೇ ಆರದೆ ನಿಧಾನವಾಗಿ ಮಂದವಾಗುತ್ತದೆ: ಧಾರಕ ಅದರ ಮೂಲಕ ವಿಸರ್ಜನೆಗೊಳ್ಳುತ್ತದೆ, ಮೊದಲು ವೇಗವಾಗಿ, ನಂತರ ನಿಧಾನವಾಗಿ.",
  "t5":"ಸ್ಥಿರ ಸ್ಥಿತಿ: ಸುಮಾರು 5τ = {n5} ನಂತರ ಧಾರಕ 99% ಆವೇಶಗೊಂಡು ಅದರ ಮೂಲಕ ಪ್ರವಾಹ ಹರಿಯುವುದಿಲ್ಲ; ನೇರ ವಿದ್ಯುತ್ ಮಂಡಲದಲ್ಲಿ ಅದು ತೆರೆದ ಮಂಡಲದಂತೆ ವರ್ತಿಸುತ್ತದೆ. ಆಗ ಅದರಲ್ಲಿ ½CV₀² = {E} J ಶಕ್ತಿ ಸಂಗ್ರಹವಾಗಿರುತ್ತದೆ.",
  "t6":"ನೆನಪಿನ ನಿಯಮಗಳು: 1τ ನಂತರ 63% ಆವೇಶ (ವಿಸರ್ಜನೆಯಲ್ಲಿ 37% ಉಳಿಯುತ್ತದೆ), 2τ ನಂತರ 86%, 3τ ನಂತರ 95%. ಅರ್ಧ ತಲುಪುವ ಸಮಯ t½ = τ ln 2 = {th}.",
  "q1":"ಫಲಕದಲ್ಲಿ: R = {R} kΩ, C = {C} µF, V₀ = {V} V. ಸ್ವಿಚ್ ಮುಚ್ಚಿದ ಕೂಡಲೇ ಖಾಲಿ ಧಾರಕ ಆವೇಶಗೊಳ್ಳಲು ಆರಂಭಿಸುತ್ತದೆ. τ ಮತ್ತು {t} s ನಂತರ ಧಾರಕದ ವೋಲ್ಟೇಜ್ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1d":"ಫಲಕದಲ್ಲಿ: R = {R} kΩ, C = {C} µF. {V} V ಗೆ ಆವೇಶಗೊಂಡ ಧಾರಕ R ಮೂಲಕ ವಿಸರ್ಜನೆಗೊಳ್ಳುತ್ತದೆ. τ ಮತ್ತು {t} s ನಂತರ ಅದರ ವೋಲ್ಟೇಜ್ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"{R} kΩ ರೋಧಕ ಮತ್ತು {C} µF ಧಾರಕ ಸರಣಿಯಲ್ಲಿವೆ. ಕಾಲ ಸ್ಥಿರಾಂಕ ಎಷ್ಟು?",
  "q3":"ಖಾಲಿ 100 µF ಧಾರಕ {V} V ಮೂಲದಿಂದ {R} kΩ ಮೂಲಕ ಆವೇಶಗೊಳ್ಳುತ್ತದೆ. {t} s ನಂತರ ಅದರ ವೋಲ್ಟೇಜ್ ಎಷ್ಟು?",
  "q4":"{V} V ಗೆ ಆವೇಶಗೊಂಡ {C} µF ಧಾರಕ {R} kΩ ಮೂಲಕ ವಿಸರ್ಜನೆಗೊಳ್ಳುತ್ತದೆ. ಅದರ ವೋಲ್ಟೇಜ್ ಅರ್ಧವಾಗಲು ಎಷ್ಟು ಸಮಯ ಬೇಕು?",
  "q5":"{V} V ಬ್ಯಾಟರಿಯನ್ನು {R} kΩ ರೋಧಕದ ಮೂಲಕ ಖಾಲಿ ಧಾರಕಕ್ಕೆ ಜೋಡಿಸಲಾಗಿದೆ. ಮೊದಲ ಕ್ಷಣದಲ್ಲಿ ಎಷ್ಟು ಪ್ರವಾಹ ಹರಿಯುತ್ತದೆ?",
  "q6":"{V} V ಮೂಲ {R} kΩ ಮೂಲಕ {C} µF ಧಾರಕವನ್ನು ಆವೇಶಗೊಳಿಸುತ್ತದೆ. ಬಹಳ ಸಮಯದ ನಂತರ ಪ್ರವಾಹ, ಧಾರಕದ ವೋಲ್ಟೇಜ್ ಮತ್ತು ಸಂಗ್ರಹಿತ ಶಕ್ತಿ ಎಷ್ಟು?",
  "s4a":"ಅರ್ಧ ವೋಲ್ಟೇಜ್: e^(−t/τ) = ½ → t = τ ln 2, ಇಲ್ಲಿ τ = R × C",
  "s5a":"t = 0 ನಲ್ಲಿ ಧಾರಕದಲ್ಲಿ ಆವೇಶವಿಲ್ಲ, ಆದ್ದರಿಂದ Vc = 0; ಸಂಪೂರ್ಣ V₀ ರೋಧ R ಮೇಲಿದೆ",
  "s6a":"ಹಲವು τ ನಂತರ ಧಾರಕ ತುಂಬುತ್ತದೆ: Vc = V₀, ಪ್ರವಾಹ ಶೂನ್ಯ (ತೆರೆದ ಮಂಡಲ)",
  "und.dis":"ವಿಸರ್ಜನೆ: Vc = V₀ e^(−t/τ)","und.chg":"ಆವೇಶಗೊಳಿಸುವಿಕೆ: Vc = V₀(1 − e^(−t/τ))",
  "c.chg":"ಆವೇಶಗೊಳ್ಳುತ್ತಿದೆ","c.dis":"ವಿಸರ್ಜನೆ","c.time":"ಸಮಯ t"
 }
},
kw:{
  en:{law:["rc circuit","r-c circuit","time constant","charging a capacitor","discharging a capacitor","capacitor charging","capacitor discharging","charging curve","discharge curve","exponential charging"],
    ex:{flash:["camera flash","flash recharg","flash charging","ready light"],wiper:["wiper","delay timer","stairway light"],pacer:["pacemaker","heart pacer"],lab:["school lab","led fades","led fading","lab experiment"]},
    param:{R:["resistance"],C:["capacitance"],V:["voltage"]},dis:["discharg"],chg:["charging","recharg"],rcb:["time constant","rc circuit","discharging","charging curve"]},
  es:{law:["circuito rc","constante de tiempo","carga de un condensador","descarga de un condensador","curva de carga","curva de descarga"],
    ex:{flash:["flash de cámara","flash","recargándose"],wiper:["limpiaparabrisas","temporizador","luz de escalera"],pacer:["marcapasos"],lab:["laboratorio escolar","laboratorio","se apaga poco a poco"]},
    param:{R:["resistencia"],C:["capacidad"],V:["voltaje"]},dis:["descarga"],chg:["cargando","recarga","carga del condensador"],rcb:["constante de tiempo","circuito rc","descarga"]},
  hi:{law:["rc परिपथ","समय नियतांक","संधारित्र का आवेशन","संधारित्र का निरावेशन","आवेशन वक्र","निरावेशन"],
    ex:{flash:["कैमरा फ्लैश","फ्लैश"],wiper:["वाइपर","टाइमर","सीढ़ी की बत्ती"],pacer:["पेसमेकर"],lab:["प्रयोगशाला","विद्यालय"]},
    param:{R:["प्रतिरोध"],C:["धारिता"],V:["वोल्टता"]},dis:["निरावेशन","निरावेशित"],chg:["आवेशन","आवेशित होना"],rcb:["समय नियतांक","rc परिपथ","निरावेशन"]},
  te:{law:["rc వలయం","కాల స్థిరాంకం","కెపాసిటర్ ఆవేశ","కెపాసిటర్ ఉత్సర్గ","ఉత్సర్గ"],
    ex:{flash:["కెమెరా ఫ్లాష్","ఫ్లాష్"],wiper:["వైపర్","టైమర్","మెట్ల దీపం"],pacer:["పేస్‌మేకర్","పేస్ మేకర్"],lab:["ప్రయోగశాల","పాఠశాల"]},
    param:{R:["నిరోధం"],C:["కెపాసిటెన్స్"],V:["వోల్టేజి"]},dis:["ఉత్సర్గ"],chg:["ఆవేశపరచ","ఆవేశమవ"],rcb:["కాల స్థిరాంకం","rc వలయం","ఉత్సర్గ"]},
  ta:{law:["rc சுற்று","நேர மாறிலி","மின்தேக்கி மின்னேற்ற","மின்தேக்கி மின்னிறக்க","மின்னிறக்கம்"],
    ex:{flash:["கேமரா ஃபிளாஷ்","ஃபிளாஷ்"],wiper:["வைப்பர்","நேரங்காட்டி","படிக்கட்டு விளக்கு"],pacer:["இதயமுடுக்கி","பேஸ்மேக்கர்"],lab:["ஆய்வக","பள்ளி"]},
    param:{R:["மின்தடை"],C:["மின்தேக்குத்திறன்"],V:["மின்னழுத்த"]},dis:["மின்னிறக்க","மின்னிறங்கு"],chg:["மின்னேற்ற","மின்னேறு"],rcb:["நேர மாறிலி","rc சுற்று","மின்னிறக்க"]},
  kn:{law:["rc ಮಂಡಲ","ಕಾಲ ಸ್ಥಿರಾಂಕ","ಧಾರಕದ ಆವೇಶ","ಧಾರಕದ ವಿಸರ್ಜನೆ","ಧಾರಕ ವಿಸರ್ಜನೆ"],
    ex:{flash:["ಕ್ಯಾಮೆರಾ ಫ್ಲ್ಯಾಶ್","ಫ್ಲ್ಯಾಶ್"],wiper:["ವೈಪರ್","ಟೈಮರ್","ಮೆಟ್ಟಿಲು ದೀಪ"],pacer:["ಪೇಸ್‌ಮೇಕರ್","ಪೇಸ್ ಮೇಕರ್"],lab:["ಪ್ರಯೋಗಾಲಯ","ಶಾಲಾ"]},
    param:{R:["ರೋಧ"],C:["ಧಾರಕತೆ"],V:["ವೋಲ್ಟೇಜ್"]},dis:["ವಿಸರ್ಜನೆ","ವಿಸರ್ಜಿಸ"],chg:["ಆವೇಶಗೊಳ","ಮರು ಆವೇಶ"],rcb:["ಕಾಲ ಸ್ಥಿರಾಂಕ","rc ಮಂಡಲ","ಧಾರಕ ವಿಸರ್ಜನೆ","ಧಾರಕದ ವಿಸರ್ಜನೆ"]}
}
});
})(window.TB);
