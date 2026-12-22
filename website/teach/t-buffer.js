// Buffer Solutions (Henderson–Hasselbalch) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='buffer', tx=TB.tr(ID);

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.f1')]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return [(()=>{ const a=pick([0.005,0.008]), lg=Math.log10, p1=4.76+lg((0.01-a)/(0.01+a)), p2=4.76+lg((0.1-a)/(0.1+a));
  return {q:tx('gb.fq',{a}),steps:['0.01 M: pH = 4.76 + log('+fmt(0.01-a,3)+' ÷ '+fmt(0.01+a,3)+') = '+fmt(p1,2),'0.1 M: pH = 4.76 + log('+fmt(0.1-a,3)+' ÷ '+fmt(0.1+a,3)+') = '+fmt(p2,2)],ans:'ΔpH: '+fmt(p1-4.76,2)+' / '+fmt(p2-4.76,2)}; })()]; }
const lg=Math.log10, P14=x=>clamp(x,0,14);
const J='⁠', ACOH='CH₃C'+J+'O'+J+'OH', ACNA='CH₃C'+J+'OO'+J+'Na';
// degree of ionisation of a weak acid HA (c mol/L) with s mol/L of its own anion A⁻ already present: x(s + x) ÷ (c − x) = Kₐ
const alpha=(Ka,c,s)=>{ const b=s+Ka, x=(-b+Math.sqrt(b*b+4*Ka*c))/2; return c>0?clamp(x/c,0,1):0; };
// universal-indicator colour for a pH
const UI=[[0,[211,47,47]],[3,[255,152,0]],[5,[253,216,53]],[7,[67,160,71]],[9,[30,136,229]],[11,[57,73,171]],[14,[123,31,162]]];
const uic=ph=>{ ph=P14(ph); for(let i=1;i<UI.length;i++) if(ph<=UI[i][0]){ const [a,ca]=UI[i-1], [b,cb]=UI[i], f=(ph-a)/(b-a); return 'rgb('+ca.map((v,k)=>Math.round(v+(cb[k]-v)*f)).join(',')+')'; } return 'rgb(123,31,162)'; };
function calc(p){ const pka=clamp(+p.pka||7,1,13), ha=Math.max(+p.ha||0.1,0.01), a=Math.max(+p.a||0.1,0.01), add=Math.max(+p.add||0,0);
  const ph0=P14(pka+lg(a/ha)); let ha1=ha+add, a1=a-add, ph1, broken=false;
  if(a1>0) ph1=P14(pka+lg(a1/ha1));
  else { broken=true; const ex=add-a, cw=ha+a, weak=0.5*(pka-lg(cw/1000)), strong=ex>0?-lg(ex/1000):99; ph1=P14(Math.min(weak,strong)); a1=0; ha1=ha+a; }
  const pw=add>0?P14(-lg(add/1000)):7, rat=a/ha;
  return {pka,ha,a,add,ph0,ph1,ha1,a1,broken,pw,rat,d:ph1-ph0,weak:rat<0.1||rat>10}; }
TB.topic({
id:ID, subj:'chem', ord:44, short:"pH = pKₐ + log([A⁻]/[HA])",
hint:[],
route:[{re:'buffer|henderson|hasselbalch|\\bpk\\s?a\\b|pkₐ|conjugate base|tamp[oó]n|amortiguador|disoluci[oó]n reguladora', kw:'bf', s:12}],   // beats pH Scale's " ph / acid" words
formula:'pH = pK<sub>a</sub> + log([A⁻] ÷ [HA])',
params:{ pka:{l:'p.pka',u:'',min:2,max:12,step:0.01}, ha:{l:'p.ha',u:'mM',min:0.1,max:1000,step:0.1}, a:{l:'p.a',u:'mM',min:0.1,max:1000,step:0.1}, add:{l:'p.add',u:'mM',min:0,max:200,step:0.1} },
examples:[
  {id:'blood',set:{pka:6.1,ha:1.2,a:24,add:0.5}},
  {id:'shampoo',set:{pka:4.76,ha:20,a:110,add:5}},
  {id:'aquarium',set:{pka:6.35,ha:0.1,a:2,add:0.2}},
  {id:'lab',set:{pka:4.76,ha:100,a:100,add:10}}
],
calc,
vals(p,r,ex){ return [['pKₐ',fmt(r.pka,2)],['[HA]',fmt(r.ha)+' mM'],['[A⁻]',fmt(r.a)+' mM'],['[A⁻] ÷ [HA]',fmt(r.rat)],[tx('v.ph0'),fmt(r.ph0,2)],[tx('p.add'),fmt(r.add)+' mM'],
  [tx('v.ph1'),fmt(r.ph1,2)],[tx('v.d'),fmt(r.d,2)],[tx('v.pw'),fmt(r.pw,2)]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={ph0:fmt(r.ph0,2),ph1:fmt(r.ph1,2),add:fmt(r.add),ha:fmt(r.ha),a:fmt(r.a),rat:fmt(r.rat),pka:fmt(r.pka,2),pw:fmt(r.pw,2)};
  out.push(S(['blood','shampoo','aquarium','lab'].includes(ex.id)?ex.id:'lab')+' '+S('board',v));
  out.push(S('buf'));
  out.push(S(r.rat>=1?'ratHi':'ratLo',v)+(r.weak?' '+S('weak'):''));
  out.push(r.add<=0?S('none'):r.broken?S('broken',v):S('held',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){
  const t2=r.broken?tx('t2b',{add:fmt(r.add),a:fmt(r.a),ph1:fmt(r.ph1,2),pw:fmt(r.pw,2)}):tx('t2',{add:fmt(r.add),ph:fmt(r.ph0,2),ph1:fmt(r.ph1,2),d:fmt(r.d,2),pw:fmt(r.pw,2)});
  return [tx('t1',{pka:fmt(r.pka,2),a:fmt(r.a),ha:fmt(r.ha),ph:fmt(r.ph0,2)}),t2+(r.weak?' '+tx('t2w',{r:fmt(r.rat)}):''),tx('t3'),tx('t4.'+ex.id),
    tx('t5',{ha:fmt(r.ha),a:fmt(r.a),al:fmt(100*alpha(Math.pow(10,-r.pka),r.ha/1000,0),2),ac:fmt(100*alpha(Math.pow(10,-r.pka),r.ha/1000,r.a/1000),3)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=clamp(((t%8)-1)/2.5,0,1), gg=g*g*(3-2*g);
  c.fillStyle=THEME.panel; rr(c,16,16,454,372,14); c.fill(); rr(c,486,16,458,180,14); c.fill(); rr(c,486,208,458,180,14); c.fill();
  // two beakers: the buffer and plain water, the same acid dripping into each
  const beaker=(x,title,phA,phB)=>{ const ph=phA+(phB-phA)*gg, w=170, top=150, bot=350;
    label(c,title,x+w/2,40,THEME.ink,15); c.fillStyle='#90a4ae'; c.fillRect(x+w/2-6,62,12,40); c.fillStyle='#b0bec5'; rr(c,x+w/2-14,52,28,16,6); c.fill();
    const dy=((t*1.4)%1); if(r.add>0){ c.fillStyle='#ef5350'; c.beginPath(); c.arc(x+w/2,106+dy*(top-80),5,0,7); c.fill(); }
    c.fillStyle=uic(ph); c.globalAlpha=0.75; c.fillRect(x+4,top+20,w-8,bot-top-22); c.globalAlpha=1;
    c.strokeStyle=THEME.muted; c.lineWidth=4; c.beginPath(); c.moveTo(x,top); c.lineTo(x,bot); c.lineTo(x+w,bot); c.lineTo(x+w,top); c.stroke();
    c.fillStyle=THEME.panel; rr(c,x+w/2-48,top+70,96,48,10); c.fill(); c.fillStyle=THEME.ink; c.font='900 24px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('pH '+fmt(ph,2),x+w/2,top+94,90);
    label(c,fmt(phA,2)+' → '+fmt(phB,2),x+w/2,bot+22,THEME.muted,13); };
  beaker(40,tx('c.buf'),r.ph0,r.ph1); beaker(256,tx('c.water'),7,r.pw);
  // pH line with indicator colours
  const X=ph=>510+P14(ph)/14*410, ly=120; for(let i=0;i<41;i++){ c.fillStyle=uic(i*14/40); c.fillRect(510+i*10.25,ly-14,11,28); }
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.textBaseline='top'; [0,2,4,6,7,8,10,12,14].forEach(v=>c.fillText(String(v),X(v),ly+18));
  label(c,'pH',498,ly,THEME.ink,13,'right');
  const mk=(ph,col,txt,y,up)=>{ const x=X(ph); c.fillStyle=col; c.beginPath(); if(up){ c.moveTo(x,ly-16); c.lineTo(x-8,ly-30); c.lineTo(x+8,ly-30); } else { c.moveTo(x,ly+16); c.lineTo(x-8,ly+30); c.lineTo(x+8,ly+30); } c.closePath(); c.fill(); label(c,txt,x,y,col,13); };
  mk(r.ph0+(r.ph1-r.ph0)*gg,THEME.good,tx('c.buf'),48,true); mk(7+(r.pw-7)*gg,THEME.force,tx('c.water'),170,false);
  label(c,'pKₐ = '+fmt(r.pka,2),936,32,THEME.gold,13,'right');
  // HA and A⁻: added acid turns A⁻ into HA
  const ha=r.ha+(r.ha1-r.ha)*gg, a=r.a+(r.a1-r.a)*gg, mx=Math.max(r.ha1,r.a,r.ha,1e-9), bh=v=>84*clamp(v/mx,0,1);
  const bar=(x,v,col,txt)=>{ c.fillStyle=col; c.fillRect(x,350-bh(v),56,bh(v)); c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(fmt(v)+' mM',x+28,350-bh(v)-12,90); label(c,txt,x+28,368,col,13); };
  bar(520,ha,'#ef5350','HA'); bar(612,a,'#42a5f5','A⁻'); label(c,tx('c.pair'),584,226,THEME.ink,13);
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(508,350); c.lineTo(690,350); c.stroke();
  // the everyday setting
  const vx=826, vy=286;
  if(ex.id==='blood'){ c.fillStyle='#c62828'; c.beginPath(); c.moveTo(vx,vy-62); c.bezierCurveTo(vx+46,vy-6,vx+40,vy+44,vx,vy+44); c.bezierCurveTo(vx-40,vy+44,vx-46,vy-6,vx,vy-62); c.fill();
    for(let k=0;k<5;k++){ const y=vy-20+((t*18+k*16)%60), x=vx-20+((k*13)%40); c.fillStyle='#ef9a9a'; c.beginPath(); c.ellipse(x,y,7,4,0.3,0,7); c.fill(); } }
  else if(ex.id==='shampoo'){ c.fillStyle='#ab47bc'; rr(c,vx-30,vy-40,60,90,14); c.fill(); c.fillStyle='#7b1fa2'; c.fillRect(vx-12,vy-60,24,22); c.fillStyle='#e1bee7'; rr(c,vx-20,vy-10,40,30,6); c.fill();
    for(let k=0;k<5;k++){ const ph=(t*0.5+k/5)%1; c.globalAlpha=1-ph; c.strokeStyle='#e1f5fe'; c.lineWidth=2; c.beginPath(); c.arc(vx+44+((k*11)%26),vy+30-ph*80,5+k%3*2,0,7); c.stroke(); } c.globalAlpha=1; }
  else if(ex.id==='aquarium'){ c.fillStyle='rgba(41,182,246,0.45)'; rr(c,vx-100,vy-60,200,110,8); c.fill(); c.strokeStyle='#b3e5fc'; c.lineWidth=3; c.stroke(); c.fillStyle='#8d6e63'; c.fillRect(vx-98,vy+38,196,10);
    const fx=vx-60+((t*30)%120); c.fillStyle='#ff7043'; c.beginPath(); c.ellipse(fx,vy-10,16,8,0,0,7); c.fill(); c.beginPath(); c.moveTo(fx-14,vy-10); c.lineTo(fx-26,vy-18); c.lineTo(fx-26,vy-2); c.closePath(); c.fill();
    c.strokeStyle='#66bb6a'; c.lineWidth=4; c.beginPath(); c.moveTo(vx+70,vy+38); c.quadraticCurveTo(vx+60+8*Math.sin(t*2),vy,vx+74,vy-30); c.stroke(); }
  else { c.fillStyle='rgba(206,147,216,0.6)'; c.beginPath(); c.moveTo(vx-14,vy-60); c.lineTo(vx+14,vy-60); c.lineTo(vx+14,vy-20); c.lineTo(vx+50,vy+44); c.lineTo(vx-50,vy+44); c.lineTo(vx-14,vy-20); c.closePath(); c.fill(); c.strokeStyle='#e1bee7'; c.lineWidth=3; c.stroke();
    c.fillStyle='#fff'; c.font='900 16px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('pH '+fmt(r.ph1,1),vx,vy+20); }
  label(c,tx('c.'+ex.id),vx,370,THEME.ink,13);
  // cards
  const cards=[[tx('c.buf'),fmt(r.ph0,2)+' → '+fmt(r.ph1,2),16,300],[tx('c.water'),'7 → '+fmt(r.pw,2),328,300],['[A⁻] ÷ [HA]',fmt(r.rat),640,304]];
  cards.forEach(([A,B,x,w])=>{ c.fillStyle=THEME.panel; rr(c,x,400,w,124,12); c.fill(); c.textAlign='center'; c.textBaseline='middle';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(A,x+w/2,428,w-16); c.fillStyle=THEME.ink; c.font='900 24px '+CF; c.fillText(B,x+w/2,474,w-16); });
},
problems(p,r,ex){ return this._gbp0(p,r,ex).concat(GBP.call(this,p,r,ex)); },
_gbp0(p,r,ex){
  const st=[`pH = ${fmt(r.pka,2)} + log(${fmt(r.a)} ÷ ${fmt(r.ha)}) = ${fmt(r.ph0,2)}`];
  if(r.broken) st.push(tx('s1b',{add:fmt(r.add),a:fmt(r.a)}),'pH ≈ '+fmt(r.ph1,2));
  else st.push(`[HA] = ${fmt(r.ha)} + ${fmt(r.add)} = ${fmt(r.ha1)} mM, [A⁻] = ${fmt(r.a)} − ${fmt(r.add)} = ${fmt(r.a1)} mM`,`pH = ${fmt(r.pka,2)} + log(${fmt(r.a1)} ÷ ${fmt(r.ha1)}) = ${fmt(r.ph1,2)}`);
  const cur={from:true,q:tx('q1',{pka:fmt(r.pka,2),ha:fmt(r.ha),a:fmt(r.a),add:fmt(r.add)}),steps:st,ans:'pH '+fmt(r.ph0,2)+' → '+fmt(r.ph1,2)};
  const k2=pick([4.76,7.2,9.25]), r2=pick([0.1,0.5,2,10]), ph2=k2+lg(r2);
  const q2={q:tx('q2',{pka:k2,r:r2}),steps:[`pH = pKₐ + log(${r2})`,`pH = ${k2} + (${fmt(lg(r2),2)}) = ${fmt(ph2,2)}`],ans:'pH = '+fmt(ph2,2)};
  const k3=pick([4.76,6.35,7.2,9.25]), d3=pick([-1,-0.3,0.3,1]), t3=+(k3+d3).toFixed(2), r3=Math.pow(10,d3);
  const q3={q:tx('q3',{t:t3,pka:k3}),steps:[`log([A⁻] ÷ [HA]) = ${t3} − ${k3} = ${d3}`,`[A⁻] ÷ [HA] = 10^(${d3}) = ${fmt(r3,2)}`],ans:'[A⁻] : [HA] = '+fmt(r3,2)+' : 1'};
  const c4=pick([50,100,200]), a4=pick([5,10,20]), ph4=4.76+lg((c4-a4)/(c4+a4));
  const q4={q:tx('q4',{c:c4,add:a4}),steps:[`[HA] = ${c4} + ${a4} = ${c4+a4} mM, [A⁻] = ${c4} − ${a4} = ${c4-a4} mM`,`pH = 4.76 + log(${c4-a4} ÷ ${c4+a4}) = ${fmt(ph4,2)}`],ans:'pH = '+fmt(ph4,2)+' ('+fmt(ph4-4.76,2)+')'};
  const c5=pick([0.05,0.1,0.2]), s5=pick([0.05,0.1,0.5]), Ka=1.8e-5, h0=Math.sqrt(Ka*c5), h1=Ka*c5/s5;
  const q5={q:tx('q5',{c:c5,s:s5,ha:ACOH,na:ACNA}),steps:[tx('s5a',{c:c5}),`[H⁺] = √(${fmt(Ka*1e5,1)}×10⁻⁵ × ${c5}) = ${fmt(h0*1000,2)}×10⁻³ M → pH ${fmt(-lg(h0),2)}, α = ${fmt(100*h0/c5,2)}%`,tx('s5b',{s:s5}),`[H⁺] = ${fmt(Ka*1e5,1)}×10⁻⁵ × ${c5} ÷ ${s5} = ${fmt(h1*1e5,2)}×10⁻⁵ M → pH ${fmt(-lg(h1),2)}, α = ${fmt(100*h1/c5,3)}%`],
    ans:'pH '+fmt(-lg(h0),2)+' → '+fmt(-lg(h1),2)};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const KW=x.KW, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  const pk=q.match(/p\s?k\s?[aₐ]?\s*[=:]?\s*(\d+(?:\.\d+)?)/); let pka=null;
  if(pk){ pka=+pk[1]; setP('pka',pka); nums.forEach(n=>{ if(!n.kind&&n.v===pka) n.kind='used'; }); }
  const got={};
  nums.forEach((n,i)=>{ if(n.kind) return; const rest=x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
    if(!/^(mm\b|mmol)/.test(rest)&&!has(rest.slice(0,12),KW.mm)) return; n.kind='used';
    const win=rest.replace(/^(mmol\s*\/\s*l|mmol|mm)/,'').split(/[,;:.\d]| and | y | और | మరియు | மற்றும் | ಮತ್ತು /)[0];
    const k=has(win,KW.kadd)?'add':has(win,KW.kbase)?'a':has(win,KW.kacid)?'ha':['ha','a','add'].find(z=>!got[z]);
    if(k&&!got[k]){ got[k]=1; setP(k,n.v); } });
  const tp=q.match(/\bph\s*(?:of|de|=|:)?\s*(\d+(?:\.\d+)?)/);
  if(tp&&!(got.ha&&got.a)){ const t=+tp[1], K=pka!=null?pka:x.p.pka; nums.forEach(n=>{ if(!n.kind&&n.v===t) n.kind='used'; });
    if(t>0&&t<14&&isFinite(K)&&x.p.ha>0) setP('a',clamp(x.p.ha*Math.pow(10,t-K),0.1,1000),tx('und.t',{t:fmt(t,2)})); } },
tests:[
  ["en","blood pH buffer: pKa 6.1, 1.2 mM carbonic acid and 24 mM hydrogencarbonate, 0.5 mM acid added","blood",{"pka":6.1,"ha":1.2,"a":24,"add":0.5}],
  ["en","shampoo buffered with citric acid and citrate, pKa 4.76","shampoo",{"pka":4.76}],
  ["en","aquarium water buffer: 2 mM hydrogencarbonate, 0.1 mM carbonic acid, pKa 6.35","aquarium",{"a":2,"ha":0.1,"pka":6.35}],
  ["en","lab acetate buffer: 100 mM ethanoic acid and 100 mM sodium ethanoate, add 10 mM HCl","lab",{"ha":100,"a":100,"add":10}],
  ["es","tampón de laboratorio: 100 mM de ácido acético y 100 mM de acetato de sodio","lab",{"ha":100,"a":100}],
  ["es","tampón de la sangre: pKa 6.1, 1.2 mM de ácido carbónico, 24 mM de bicarbonato","blood",{"pka":6.1,"ha":1.2,"a":24}],
  ["hi","रक्त का pH बफर: pKa 6.1, 1.2 mM कार्बोनिक अम्ल, 24 mM हाइड्रोजनकार्बोनेट","blood",{"pka":6.1,"ha":1.2,"a":24}],
  ["hi","शैम्पू का बफर विलयन: pKa 4.76","shampoo",{"pka":4.76}],
  ["te","అక్వేరియం నీటి బఫర్: pKa 6.35, 2 mM హైడ్రోజన్ కార్బొనేట్, 0.1 mM కార్బోనిక్ ఆమ్లం","aquarium",{"pka":6.35,"a":2,"ha":0.1}],
  ["te","ప్రయోగశాల బఫర్ ద్రావణం: 100 mM ఎసిటిక్ ఆమ్లం, 100 mM సోడియం ఎసిటేట్","lab",{"ha":100,"a":100}],
  ["ta","ஷாம்பூ தாங்கல் கரைசல்: pKa 4.76","shampoo",{"pka":4.76}],
  ["ta","மீன் தொட்டி நீர் தாங்கல் கரைசல்: 2 mM ஹைட்ரஜன் கார்பனேட், 0.1 mM கார்பானிக் அமிலம்","aquarium",{"a":2,"ha":0.1}],
  ["kn","ಪ್ರಯೋಗಾಲಯದ ಬಫರ್ ದ್ರಾವಣ: 100 mM ಎಥನೋಯಿಕ್ ಆಮ್ಲ, 100 mM ಸೋಡಿಯಂ ಎಥನೋಯೇಟ್, 10 mM ಆಮ್ಲ ಸೇರಿಸಿ","lab",{"ha":100,"a":100,"add":10}],
  ["kn","ರಕ್ತದ ಬಫರ್: pKa 6.1, 1.2 mM ಕಾರ್ಬೋನಿಕ್ ಆಮ್ಲ, 24 mM ಹೈಡ್ರೋಜನ್ ಕಾರ್ಬೊನೇಟ್","blood",{"pka":6.1,"ha":1.2,"a":24}]
],
i18n:{
 en:{
  "sw.blood":"Blood must stay near pH 7.4 (general science only; health questions are for a doctor).","sw.shampoo":"Shampoo is kept mildly acidic, near pH 5.5, like skin.","sw.aquarium":"Fish need aquarium water with a steady pH.","sw.lab":"A lab buffer keeps the pH steady during experiments.","sw.board":"On the board: a weak acid ({ha} mM) mixed with its partner base ({a} mM); mM means millimoles per litre.","sw.buf":"A <b>buffer</b> is a weak acid plus its partner base. The partner base soaks up any acid that is added, like a sponge, so the pH (the acidity number) barely moves.","sw.ratHi":"The pH depends on the ratio base ÷ acid = {a} ÷ {ha} = {rat}. Equal amounts would give pH {pka}; more base pushes it higher. Here the pH is <b>{ph0}</b>.","sw.ratLo":"The pH depends on the ratio base ÷ acid = {a} ÷ {ha} = {rat}. Equal amounts would give pH {pka}; more acid pulls it lower. Here the pH is <b>{ph0}</b>.","sw.weak":"The ratio is outside 0.1 to 10, so this buffer resists change poorly.","sw.none":"No strong acid has been added yet, so nothing has changed.","sw.broken":"{add} mM of strong acid is more than the {a} mM of base: the sponge is full, the buffer is <b>used up</b>, and the pH falls to about {ph1}. Plain water would be at {pw}.","sw.held":"Adding {add} mM of strong acid turns that much base into weak acid, so the pH only moves from {ph0} to <b>{ph1}</b>. The same acid in plain water would drop the pH from 7 to <b>{pw}</b>.","sw.try":"Try it: drag \"strong acid added\" and compare the buffer beaker with the plain water beaker.",
  "gb.f1":"Buffer capacity: two buffers can have the same pH, but one 10 times more concentrated soaks up about 10 times more acid or base before it breaks. Capacity is greatest when [HA] = [A⁻].",
  "gb.fq":"Two ethanoate buffers have pH 4.76: one has 0.01 M of each of HA and A⁻, the other 0.1 M of each. {a} M of strong acid is added to each. What is each new pH?",
  "name":"Buffer Solutions (Henderson–Hasselbalch)",
  "fsub":"a weak acid HA with its conjugate base A⁻; 1 mM = 0.001 mol/L; best between [A⁻] ÷ [HA] = 0.1 and 10",
  "idea":"A buffer is a weak acid together with its conjugate base. Added acid is soaked up by A⁻ (A⁻ + H⁺ → HA) and added base by HA, so the ratio [A⁻] ÷ [HA] changes only a little and the pH barely moves, while plain water's pH jumps.",
  "p.pka":"pKₐ of the weak acid","p.ha":"weak acid [HA]","p.a":"conjugate base [A⁻]","p.add":"strong acid added",
  "ex.blood":"🩸 Blood pH (general)","ex.shampoo":"🧴 Shampoo","ex.aquarium":"🐠 Aquarium water","ex.lab":"🧪 Lab acetate buffer",
  "v.ph0":"buffer pH now","v.ph1":"buffer pH after the acid","v.d":"change in pH","v.pw":"plain water pH after the acid",
  "t1":"pH = pKₐ + log([A⁻] ÷ [HA]) = {pka} + log({a} ÷ {ha}) = {ph}.",
  "t2":"Adding {add} mM of strong acid turns that much A⁻ into HA: the buffer goes from pH {ph} to {ph1} (change {d}), while plain water would drop from 7 to {pw}.",
  "t2b":"The acid added ({add} mM) is more than the A⁻ present ({a} mM): the buffer is used up and the pH falls to about {ph1}. Plain water would be at {pw}.",
  "t2w":"The ratio {r} is outside 0.1–10, so this buffer resists change poorly.",
  "t3":"Ask: why does a buffer work best when [A⁻] = [HA], so that pH = pKₐ? (It then has equal amounts ready to soak up added acid or added base.)",
  "t4.blood":"Blood stays at pH 7.35–7.45, mainly thanks to the carbonic acid and hydrogencarbonate pair (pKₐ ≈ 6.1, ratio about 20 : 1). The lungs also breathe out extra CO₂, which this closed beaker cannot do. This is general science; health questions are for a doctor.",
  "t4.shampoo":"Many shampoos are buffered with citric acid and citrate near pH 5.5, close to the skin's own slightly acidic pH, so rinsing water does not upset it.",
  "t4.aquarium":"Aquarium water is buffered by hydrogencarbonate. Fish need a steady pH; if the hydrogencarbonate runs low, the buffer is used up and the pH can crash overnight.",
  "t4.lab":"A lab acetate buffer (ethanoic acid + sodium ethanoate, pKₐ 4.76) keeps the pH steady during experiments. Equal amounts give pH = pKₐ.",
  "c.buf":"buffer","c.water":"plain water","c.pair":"acid HA and base A⁻",
  "c.blood":"blood: pH 7.35–7.45","c.shampoo":"mild, near pH 5.5","c.aquarium":"steady pH for fish","c.lab":"acetate buffer",
  "q1":"On the board: pKₐ = {pka}, [HA] = {ha} mM and [A⁻] = {a} mM. Find the pH, then the pH after adding {add} mM of strong acid.",
  "s1b":"the acid ({add} mM) is more than the A⁻ ({a} mM): the buffer is used up",
  "q2":"A buffer has pKₐ = {pka} and [A⁻] : [HA] = {r} : 1. What is its pH?",
  "q3":"You need a buffer at pH {t}, using a weak acid with pKₐ = {pka}. What ratio [A⁻] : [HA] do you need?",
  "q4":"A buffer has [HA] = [A⁻] = {c} mM (pKₐ = 4.76). {add} mM of strong acid is added. What is the new pH?",
  "und.t":"pH {t} → [A⁻] ÷ [HA] from pKₐ",
  "t5":"Common ion effect: on its own, {ha} mM of the weak acid is {al}% ionised; with {a} mM of A⁻ already there, only {ac}%. The shared ion A⁻ pushes HA ⇌ H⁺ + A⁻ back to the left: that is why a buffer's pH sits near pKₐ.",
  "q5":"Common ion effect: find the pH and degree of ionisation α of {c} M {ha} (Kₐ = 1.8 × 10⁻⁵), then after {s} M {na} is dissolved in it.",
  "s5a":"Acid alone: [H⁺] ≈ √(Kₐc), c = {c} M",
  "s5b":"With {s} M of the common ion CH₃COO⁻: [H⁺] = Kₐ × [acid] ÷ [salt]"
 },
 es:{
  "sw.blood":"La sangre debe mantenerse cerca de pH 7.4 (solo ciencia general; las dudas de salud son para el médico).","sw.shampoo":"El champú se mantiene algo ácido, cerca de pH 5.5, como la piel.","sw.aquarium":"Los peces necesitan agua de acuario con un pH estable.","sw.lab":"Un amortiguador de laboratorio mantiene el pH estable durante los experimentos.","sw.board":"En la pizarra: un ácido débil ({ha} mM) mezclado con su base compañera ({a} mM); mM significa milimoles por litro.","sw.buf":"Un <b>amortiguador</b> es un ácido débil más su base compañera. La base compañera absorbe cualquier ácido que se añada, como una esponja, así que el pH (el número de acidez) apenas se mueve.","sw.ratHi":"El pH depende de la razón base ÷ ácido = {a} ÷ {ha} = {rat}. Con cantidades iguales el pH sería {pka}; más base lo sube. Aquí el pH es <b>{ph0}</b>.","sw.ratLo":"El pH depende de la razón base ÷ ácido = {a} ÷ {ha} = {rat}. Con cantidades iguales el pH sería {pka}; más ácido lo baja. Aquí el pH es <b>{ph0}</b>.","sw.weak":"La razón está fuera de 0.1 a 10, así que este amortiguador resiste mal los cambios.","sw.none":"Todavía no se ha añadido ácido fuerte, así que nada ha cambiado.","sw.broken":"{add} mM de ácido fuerte es más que los {a} mM de base: la esponja está llena, el amortiguador se <b>agotó</b> y el pH baja a unos {ph1}. El agua pura estaría en {pw}.","sw.held":"Añadir {add} mM de ácido fuerte convierte esa cantidad de base en ácido débil, así que el pH solo pasa de {ph0} a <b>{ph1}</b>. El mismo ácido en agua pura bajaría el pH de 7 a <b>{pw}</b>.","sw.try":"Pruébalo: mueve \"ácido fuerte añadido\" y compara el vaso con amortiguador con el vaso de agua pura.",
  "gb.f1":"Capacidad amortiguadora: dos tampones pueden tener el mismo pH, pero uno 10 veces más concentrado absorbe unas 10 veces más ácido o base antes de agotarse. La capacidad es máxima cuando [HA] = [A⁻].",
  "gb.fq":"Dos tampones de etanoato tienen pH 4.76: uno con 0.01 M de HA y de A⁻, el otro con 0.1 M de cada uno. Se añaden {a} M de ácido fuerte a cada uno. ¿Cuál es el nuevo pH de cada uno?",
  "name":"Disoluciones amortiguadoras (Henderson–Hasselbalch)",
  "fsub":"un ácido débil HA con su base conjugada A⁻; 1 mM = 0.001 mol/L; funciona mejor entre [A⁻] ÷ [HA] = 0.1 y 10",
  "idea":"Un amortiguador es un ácido débil junto con su base conjugada. El ácido añadido lo absorbe el A⁻ (A⁻ + H⁺ → HA) y la base añadida el HA, así que la razón [A⁻] ÷ [HA] cambia poco y el pH apenas se mueve, mientras que el del agua pura se dispara.",
  "p.pka":"pKₐ del ácido débil","p.ha":"ácido débil [HA]","p.a":"base conjugada [A⁻]","p.add":"ácido fuerte añadido",
  "ex.blood":"🩸 pH de la sangre (general)","ex.shampoo":"🧴 Champú","ex.aquarium":"🐠 Agua de acuario","ex.lab":"🧪 Tampón de acetato del laboratorio",
  "v.ph0":"pH del tampón ahora","v.ph1":"pH del tampón tras el ácido","v.d":"cambio de pH","v.pw":"pH del agua pura tras el ácido",
  "t1":"pH = pKₐ + log([A⁻] ÷ [HA]) = {pka} + log({a} ÷ {ha}) = {ph}.",
  "t2":"Añadir {add} mM de ácido fuerte convierte esa cantidad de A⁻ en HA: el tampón pasa de pH {ph} a {ph1} (cambio {d}), mientras que el agua pura bajaría de 7 a {pw}.",
  "t2b":"El ácido añadido ({add} mM) supera al A⁻ presente ({a} mM): el tampón se agota y el pH cae a cerca de {ph1}. El agua pura quedaría en {pw}.",
  "t2w":"La razón {r} está fuera de 0.1–10, así que este tampón resiste mal los cambios.",
  "t3":"Pregunta: ¿por qué un tampón funciona mejor cuando [A⁻] = [HA], es decir, pH = pKₐ? (Entonces tiene cantidades iguales listas para absorber ácido o base añadidos.)",
  "t4.blood":"La sangre se mantiene a pH 7.35–7.45, sobre todo gracias al par ácido carbónico / hidrogenocarbonato (pKₐ ≈ 6.1, razón de unos 20 : 1). Además los pulmones expulsan el CO₂ sobrante, algo que este vaso cerrado no puede hacer. Esto es ciencia general; las dudas de salud son para un médico.",
  "t4.shampoo":"Muchos champús llevan un tampón de ácido cítrico y citrato cerca de pH 5.5, parecido al pH ligeramente ácido de la piel, así que el agua del aclarado no lo altera.",
  "t4.aquarium":"El agua del acuario se amortigua con hidrogenocarbonato. Los peces necesitan un pH estable; si falta hidrogenocarbonato, el tampón se agota y el pH puede desplomarse en una noche.",
  "t4.lab":"Un tampón de acetato de laboratorio (ácido etanoico + etanoato de sodio, pKₐ 4.76) mantiene el pH estable en los experimentos. Con cantidades iguales, pH = pKₐ.",
  "c.buf":"tampón","c.water":"agua pura","c.pair":"ácido HA y base A⁻",
  "c.blood":"sangre: pH 7.35–7.45","c.shampoo":"suave, cerca de pH 5.5","c.aquarium":"pH estable para peces","c.lab":"tampón de acetato",
  "q1":"En la pizarra: pKₐ = {pka}, [HA] = {ha} mM y [A⁻] = {a} mM. Halla el pH y luego el pH tras añadir {add} mM de ácido fuerte.",
  "s1b":"el ácido ({add} mM) supera al A⁻ ({a} mM): el tampón se agota",
  "q2":"Un tampón tiene pKₐ = {pka} y [A⁻] : [HA] = {r} : 1. ¿Cuál es su pH?",
  "q3":"Necesitas un tampón a pH {t} con un ácido débil de pKₐ = {pka}. ¿Qué razón [A⁻] : [HA] necesitas?",
  "q4":"Un tampón tiene [HA] = [A⁻] = {c} mM (pKₐ = 4.76). Se añaden {add} mM de ácido fuerte. ¿Cuál es el nuevo pH?",
  "und.t":"pH {t} → [A⁻] ÷ [HA] a partir del pKₐ",
  "t5":"Efecto del ion común: sola, {ha} mM del ácido débil está ionizada un {al}%; con {a} mM de A⁻ ya presente, solo un {ac}%. El ion compartido A⁻ empuja HA ⇌ H⁺ + A⁻ hacia la izquierda: por eso el pH de un tampón queda cerca del pKₐ.",
  "q5":"Efecto del ion común: halla el pH y el grado de ionización α de {ha} {c} M (Kₐ = 1.8 × 10⁻⁵), y luego tras disolver en él {na} {s} M.",
  "s5a":"Ácido solo: [H⁺] ≈ √(Kₐc), c = {c} M",
  "s5b":"Con {s} M del ion común CH₃COO⁻: [H⁺] = Kₐ × [ácido] ÷ [sal]"
 },
 hi:{
  "sw.blood":"रक्त का pH 7.4 के पास रहना चाहिए (यह केवल सामान्य विज्ञान है; स्वास्थ्य के प्रश्न डॉक्टर से पूछें)।","sw.shampoo":"शैम्पू को त्वचा की तरह हल्का अम्लीय, pH 5.5 के पास रखा जाता है।","sw.aquarium":"मछलियों को स्थिर pH वाला एक्वेरियम का पानी चाहिए।","sw.lab":"प्रयोगशाला का बफर प्रयोगों के दौरान pH स्थिर रखता है।","sw.board":"बोर्ड पर: एक दुर्बल अम्ल ({ha} mM) उसके साथी क्षारक ({a} mM) के साथ मिला है; mM का अर्थ है मिलीमोल प्रति लीटर।","sw.buf":"<b>बफर</b> एक दुर्बल अम्ल और उसका साथी क्षारक है। साथी क्षारक मिलाए गए किसी भी अम्ल को स्पंज की तरह सोख लेता है, इसलिए pH (अम्लता की संख्या) मुश्किल से हिलता है।","sw.ratHi":"pH अनुपात क्षारक ÷ अम्ल = {a} ÷ {ha} = {rat} पर निर्भर है। बराबर मात्राएँ pH {pka} देतीं; ज़्यादा क्षारक इसे ऊपर ले जाता है। यहाँ pH <b>{ph0}</b> है।","sw.ratLo":"pH अनुपात क्षारक ÷ अम्ल = {a} ÷ {ha} = {rat} पर निर्भर है। बराबर मात्राएँ pH {pka} देतीं; ज़्यादा अम्ल इसे नीचे खींचता है। यहाँ pH <b>{ph0}</b> है।","sw.weak":"अनुपात 0.1 से 10 के बाहर है, इसलिए यह बफर बदलाव को ठीक से नहीं रोक पाता।","sw.none":"अभी तक कोई प्रबल अम्ल नहीं मिलाया गया, इसलिए कुछ नहीं बदला।","sw.broken":"प्रबल अम्ल {add} mM है, जो क्षारक के {a} mM से ज़्यादा है: स्पंज भर गया, बफर <b>ख़त्म</b> हो गया, और pH लगभग {ph1} तक गिर जाता है। सादा पानी {pw} पर होता।","sw.held":"{add} mM प्रबल अम्ल मिलाने से उतना क्षारक दुर्बल अम्ल बन जाता है, इसलिए pH केवल {ph0} से <b>{ph1}</b> तक खिसकता है। यही अम्ल सादे पानी में pH को 7 से <b>{pw}</b> तक गिरा देता।","sw.try":"करके देखें: \"मिलाया गया प्रबल अम्ल\" खिसकाएँ और बफर वाले बीकर की तुलना सादे पानी वाले बीकर से करें।",
  "gb.f1":"बफर क्षमता: दो बफ़रों का pH समान हो सकता है, पर 10 गुना अधिक सांद्र बफर टूटने से पहले लगभग 10 गुना अधिक अम्ल या क्षारक सोख लेता है। [HA] = [A⁻] होने पर क्षमता सबसे अधिक होती है।",
  "gb.fq":"दो एथेनोएट बफ़रों का pH 4.76 है: एक में HA और A⁻ दोनों 0.01 M, दूसरे में दोनों 0.1 M। हर एक में {a} M प्रबल अम्ल मिलाया जाता है। हर एक का नया pH क्या है?",
  "name":"बफर विलयन (हेंडरसन–हैसलबाल्क)",
  "fsub":"दुर्बल अम्ल HA और उसका संयुग्मी क्षारक A⁻; 1 mM = 0.001 मोल/L; [A⁻] ÷ [HA] = 0.1 से 10 के बीच सबसे अच्छा",
  "idea":"बफर एक दुर्बल अम्ल और उसके संयुग्मी क्षारक का मिश्रण है। मिलाया गया अम्ल A⁻ सोख लेता है (A⁻ + H⁺ → HA) और मिलाया गया क्षारक HA, इसलिए [A⁻] ÷ [HA] का अनुपात थोड़ा ही बदलता है और pH मुश्किल से हिलता है, जबकि सादे पानी का pH तेज़ी से बदल जाता है।",
  "p.pka":"दुर्बल अम्ल का pKₐ","p.ha":"दुर्बल अम्ल [HA]","p.a":"संयुग्मी क्षारक [A⁻]","p.add":"मिलाया गया प्रबल अम्ल",
  "ex.blood":"🩸 रक्त का pH (सामान्य)","ex.shampoo":"🧴 शैम्पू","ex.aquarium":"🐠 मछलीघर का पानी","ex.lab":"🧪 प्रयोगशाला का एसीटेट बफर",
  "v.ph0":"अभी बफर का pH","v.ph1":"अम्ल के बाद बफर का pH","v.d":"pH में परिवर्तन","v.pw":"अम्ल के बाद सादे पानी का pH",
  "t1":"pH = pKₐ + log([A⁻] ÷ [HA]) = {pka} + log({a} ÷ {ha}) = {ph}।",
  "t2":"{add} mM प्रबल अम्ल मिलाने से उतना A⁻, HA में बदल जाता है: बफर का pH {ph} से {ph1} होता है (परिवर्तन {d}), जबकि सादे पानी का pH 7 से {pw} तक गिर जाता।",
  "t2b":"मिलाया गया अम्ल ({add} mM) मौजूद A⁻ ({a} mM) से अधिक है: बफर खत्म हो गया और pH लगभग {ph1} तक गिर गया। सादा पानी {pw} पर होता।",
  "t2w":"अनुपात {r} की सीमा 0.1–10 से बाहर है, इसलिए यह बफर परिवर्तन का ठीक से विरोध नहीं करता।",
  "t3":"पूछिए: बफर तब सबसे अच्छा क्यों काम करता है जब [A⁻] = [HA], यानी pH = pKₐ? (तब उसके पास मिलाए गए अम्ल या क्षारक को सोखने के लिए बराबर मात्राएँ तैयार रहती हैं।)",
  "t4.blood":"रक्त का pH 7.35–7.45 रहता है, मुख्यतः कार्बोनिक अम्ल और हाइड्रोजनकार्बोनेट युग्म के कारण (pKₐ ≈ 6.1, अनुपात लगभग 20 : 1)। फेफड़े अतिरिक्त CO₂ भी बाहर निकालते हैं, जो यह बंद बीकर नहीं कर सकता। यह सामान्य विज्ञान है; स्वास्थ्य के प्रश्न डॉक्टर से पूछें।",
  "t4.shampoo":"कई शैम्पू साइट्रिक अम्ल और साइट्रेट से लगभग pH 5.5 पर बफर किए जाते हैं, जो त्वचा के अपने हल्के अम्लीय pH के पास है, इसलिए धोने का पानी उसे नहीं बिगाड़ता।",
  "t4.aquarium":"मछलीघर का पानी हाइड्रोजनकार्बोनेट से बफर होता है। मछलियों को स्थिर pH चाहिए; हाइड्रोजनकार्बोनेट कम हो जाए तो बफर खत्म हो जाता है और pH रात भर में गिर सकता है।",
  "t4.lab":"प्रयोगशाला का एसीटेट बफर (एथेनोइक अम्ल + सोडियम एथेनोएट, pKₐ 4.76) प्रयोगों के दौरान pH स्थिर रखता है। बराबर मात्राएँ हों तो pH = pKₐ।",
  "c.buf":"बफर","c.water":"सादा पानी","c.pair":"अम्ल HA और क्षारक A⁻",
  "c.blood":"रक्त: pH 7.35–7.45","c.shampoo":"हल्का, pH 5.5 के पास","c.aquarium":"मछलियों के लिए स्थिर pH","c.lab":"एसीटेट बफर",
  "q1":"बोर्ड पर: pKₐ = {pka}, [HA] = {ha} mM और [A⁻] = {a} mM। pH ज्ञात कीजिए, फिर {add} mM प्रबल अम्ल मिलाने के बाद का pH।",
  "s1b":"अम्ल ({add} mM), A⁻ ({a} mM) से अधिक है: बफर खत्म हो गया",
  "q2":"एक बफर का pKₐ = {pka} और [A⁻] : [HA] = {r} : 1 है। उसका pH क्या है?",
  "q3":"आपको pH {t} का बफर चाहिए, pKₐ = {pka} वाले दुर्बल अम्ल से। [A⁻] : [HA] का कौन-सा अनुपात चाहिए?",
  "q4":"एक बफर में [HA] = [A⁻] = {c} mM (pKₐ = 4.76) है। {add} mM प्रबल अम्ल मिलाया गया। नया pH क्या है?",
  "und.t":"pH {t} → pKₐ से [A⁻] ÷ [HA]",
  "t5":"सम-आयन प्रभाव: अकेले {ha} mM दुर्बल अम्ल {al}% आयनित होता है; पहले से {a} mM A⁻ होने पर केवल {ac}%। साझा आयन A⁻, HA ⇌ H⁺ + A⁻ को बाईं ओर धकेलता है: इसीलिए बफर का pH, pKₐ के पास रहता है।",
  "q5":"सम-आयन प्रभाव: {c} M {ha} (Kₐ = 1.8 × 10⁻⁵) का pH और आयनन की मात्रा α ज्ञात कीजिए, फिर उसमें {s} M {na} घोलने के बाद।",
  "s5a":"केवल अम्ल: [H⁺] ≈ √(Kₐc), c = {c} M",
  "s5b":"{s} M सम-आयन CH₃C⁠OO⁻ के साथ: [H⁺] = Kₐ × [अम्ल] ÷ [लवण]"
 },
 te:{
  "sw.blood":"రక్తం pH 7.4 దగ్గర ఉండాలి (ఇది సాధారణ విజ్ఞానం మాత్రమే; ఆరోగ్య ప్రశ్నలు డాక్టర్‌ను అడగండి).","sw.shampoo":"షాంపూను చర్మంలాగే కొంచెం ఆమ్లయుతంగా, pH 5.5 దగ్గర ఉంచుతారు.","sw.aquarium":"చేపలకు స్థిరమైన pH ఉన్న అక్వేరియం నీరు కావాలి.","sw.lab":"ప్రయోగాల సమయంలో ప్రయోగశాల బఫర్ pH ను స్థిరంగా ఉంచుతుంది.","sw.board":"బోర్డు మీద: ఒక బలహీన ఆమ్లం ({ha} mM), దాని జత క్షారం ({a} mM) కలిపి ఉన్నాయి; mM అంటే లీటరుకు మిల్లీమోల్‌లు.","sw.buf":"<b>బఫర్</b> అంటే బలహీన ఆమ్లం, దాని జత క్షారం. కలిపిన ఏ ఆమ్లాన్నైనా జత క్షారం స్పాంజ్‌లా పీల్చుకుంటుంది, కాబట్టి pH (ఆమ్లత సంఖ్య) దాదాపు కదలదు.","sw.ratHi":"pH నిష్పత్తి క్షారం ÷ ఆమ్లం = {a} ÷ {ha} = {rat} మీద ఆధారపడుతుంది. సమాన పరిమాణాలు pH {pka} ఇస్తాయి; ఎక్కువ క్షారం దాన్ని పెంచుతుంది. ఇక్కడ pH <b>{ph0}</b>.","sw.ratLo":"pH నిష్పత్తి క్షారం ÷ ఆమ్లం = {a} ÷ {ha} = {rat} మీద ఆధారపడుతుంది. సమాన పరిమాణాలు pH {pka} ఇస్తాయి; ఎక్కువ ఆమ్లం దాన్ని తగ్గిస్తుంది. ఇక్కడ pH <b>{ph0}</b>.","sw.weak":"నిష్పత్తి 0.1 నుంచి 10 పరిధి బయట ఉంది, కాబట్టి ఈ బఫర్ మార్పును సరిగా అడ్డుకోలేదు.","sw.none":"ఇంకా బలమైన ఆమ్లం ఏదీ కలపలేదు, కాబట్టి ఏమీ మారలేదు.","sw.broken":"బలమైన ఆమ్లం {add} mM, ఇది క్షారం {a} mM కంటే ఎక్కువ: స్పాంజ్ నిండిపోయింది, బఫర్ <b>అయిపోయింది</b>, pH సుమారు {ph1} కి పడిపోతుంది. సాధారణ నీరు అయితే {pw} వద్ద ఉండేది.","sw.held":"{add} mM బలమైన ఆమ్లం కలిపితే అంత క్షారం బలహీన ఆమ్లంగా మారుతుంది, కాబట్టి pH {ph0} నుంచి <b>{ph1}</b> కి మాత్రమే కదులుతుంది. ఇదే ఆమ్లం సాధారణ నీటిలో pH ను 7 నుంచి <b>{pw}</b> కి పడేస్తుంది.","sw.try":"ప్రయత్నించండి: \"కలిపిన బలమైన ఆమ్లం\" ను జరిపి, బఫర్ బీకరును సాధారణ నీటి బీకరుతో పోల్చండి.",
  "gb.f1":"బఫర్ సామర్థ్యం: రెండు బఫర్లకు ఒకే pH ఉండవచ్చు, కానీ 10 రెట్లు గాఢమైనది విఫలమయ్యే ముందు సుమారు 10 రెట్లు ఎక్కువ ఆమ్లం లేదా క్షారాన్ని పీల్చుకుంటుంది. [HA] = [A⁻] అయినప్పుడు సామర్థ్యం గరిష్ఠం.",
  "gb.fq":"రెండు ఇథనోయేట్ బఫర్ల pH 4.76: ఒకదానిలో HA, A⁻ ఒక్కొక్కటి 0.01 M, మరొకదానిలో ఒక్కొక్కటి 0.1 M. ప్రతిదానికి {a} M బలమైన ఆమ్లం కలిపారు. ఒక్కోదాని కొత్త pH ఎంత?",
  "name":"బఫర్ ద్రావణాలు (హెండర్సన్–హాసెల్‌బాల్క్)",
  "fsub":"బలహీన ఆమ్లం HA, దాని సంయుగ్మ క్షారం A⁻; 1 mM = 0.001 మోల్/L; [A⁻] ÷ [HA] = 0.1 నుండి 10 మధ్య ఉత్తమం",
  "idea":"బఫర్ అంటే బలహీన ఆమ్లం, దాని సంయుగ్మ క్షారం కలిసి ఉన్న ద్రావణం. కలిపిన ఆమ్లాన్ని A⁻ పీల్చుకుంటుంది (A⁻ + H⁺ → HA), కలిపిన క్షారాన్ని HA, కాబట్టి [A⁻] ÷ [HA] నిష్పత్తి కొంచెమే మారి pH దాదాపు కదలదు; సాధారణ నీటి pH మాత్రం వేగంగా మారుతుంది.",
  "p.pka":"బలహీన ఆమ్లం pKₐ","p.ha":"బలహీన ఆమ్లం [HA]","p.a":"సంయుగ్మ క్షారం [A⁻]","p.add":"కలిపిన బలమైన ఆమ్లం",
  "ex.blood":"🩸 రక్తం pH (సాధారణ)","ex.shampoo":"🧴 షాంపూ","ex.aquarium":"🐠 అక్వేరియం నీరు","ex.lab":"🧪 ప్రయోగశాల ఎసిటేట్ బఫర్",
  "v.ph0":"ఇప్పుడు బఫర్ pH","v.ph1":"ఆమ్లం తర్వాత బఫర్ pH","v.d":"pH మార్పు","v.pw":"ఆమ్లం తర్వాత సాధారణ నీటి pH",
  "t1":"pH = pKₐ + log([A⁻] ÷ [HA]) = {pka} + log({a} ÷ {ha}) = {ph}.",
  "t2":"{add} mM బలమైన ఆమ్లం కలిపితే అంత A⁻, HA గా మారుతుంది: బఫర్ pH {ph} నుండి {ph1} కి (మార్పు {d}), కానీ సాధారణ నీరు 7 నుండి {pw} కి పడిపోయేది.",
  "t2b":"కలిపిన ఆమ్లం ({add} mM) ఉన్న A⁻ ({a} mM) కంటే ఎక్కువ: బఫర్ అయిపోయి pH సుమారు {ph1} కి పడిపోతుంది. సాధారణ నీరు {pw} వద్ద ఉండేది.",
  "t2w":"నిష్పత్తి {r} అనేది 0.1–10 పరిధికి బయట ఉంది, కాబట్టి ఈ బఫర్ మార్పును సరిగా అడ్డుకోదు.",
  "t3":"అడగండి: [A⁻] = [HA], అంటే pH = pKₐ అయినప్పుడు బఫర్ ఎందుకు బాగా పనిచేస్తుంది? (అప్పుడు కలిపిన ఆమ్లాన్ని లేదా క్షారాన్ని పీల్చుకోవడానికి సమాన మొత్తాలు సిద్ధంగా ఉంటాయి.)",
  "t4.blood":"రక్తం pH 7.35–7.45 వద్ద ఉంటుంది, ముఖ్యంగా కార్బోనిక్ ఆమ్లం, హైడ్రోజన్ కార్బొనేట్ జంట వల్ల (pKₐ ≈ 6.1, నిష్పత్తి సుమారు 20 : 1). ఊపిరితిత్తులు అదనపు CO₂ ను బయటకు వదులుతాయి, ఈ మూసిన బీకర్ అలా చేయలేదు. ఇది సాధారణ విజ్ఞానం; ఆరోగ్య ప్రశ్నలు వైద్యుడిని అడగండి.",
  "t4.shampoo":"చాలా షాంపూలు సిట్రిక్ ఆమ్లం, సిట్రేట్‌తో సుమారు pH 5.5 వద్ద బఫర్ చేస్తారు, ఇది చర్మపు స్వల్ప ఆమ్ల pH కి దగ్గర, కాబట్టి కడిగే నీరు దాన్ని మార్చదు.",
  "t4.aquarium":"అక్వేరియం నీరు హైడ్రోజన్ కార్బొనేట్‌తో బఫర్ అవుతుంది. చేపలకు స్థిరమైన pH కావాలి; హైడ్రోజన్ కార్బొనేట్ తగ్గితే బఫర్ అయిపోయి pH ఒక్క రాత్రిలో పడిపోవచ్చు.",
  "t4.lab":"ప్రయోగశాల ఎసిటేట్ బఫర్ (ఎసిటిక్ ఆమ్లం + సోడియం ఎసిటేట్, pKₐ 4.76) ప్రయోగాల సమయంలో pH ను స్థిరంగా ఉంచుతుంది. సమాన మొత్తాలు ఉంటే pH = pKₐ.",
  "c.buf":"బఫర్","c.water":"సాధారణ నీరు","c.pair":"ఆమ్లం HA, క్షారం A⁻",
  "c.blood":"రక్తం: pH 7.35–7.45","c.shampoo":"మృదువు, pH 5.5 దగ్గర","c.aquarium":"చేపలకు స్థిర pH","c.lab":"ఎసిటేట్ బఫర్",
  "q1":"బోర్డుపై: pKₐ = {pka}, [HA] = {ha} mM, [A⁻] = {a} mM. pH కనుగొనండి, తర్వాత {add} mM బలమైన ఆమ్లం కలిపిన తర్వాత pH.",
  "s1b":"ఆమ్లం ({add} mM), A⁻ ({a} mM) కంటే ఎక్కువ: బఫర్ అయిపోయింది",
  "q2":"ఒక బఫర్ pKₐ = {pka}, [A⁻] : [HA] = {r} : 1. దాని pH ఎంత?",
  "q3":"pKₐ = {pka} గల బలహీన ఆమ్లంతో pH {t} బఫర్ కావాలి. [A⁻] : [HA] నిష్పత్తి ఎంత ఉండాలి?",
  "q4":"ఒక బఫర్‌లో [HA] = [A⁻] = {c} mM (pKₐ = 4.76). {add} mM బలమైన ఆమ్లం కలిపారు. కొత్త pH ఎంత?",
  "und.t":"pH {t} → pKₐ నుండి [A⁻] ÷ [HA]",
  "t5":"సామాన్య అయాన్ ప్రభావం: ఒంటరిగా {ha} mM బలహీన ఆమ్లం {al}% అయనీకరణం చెందుతుంది; ముందే {a} mM A⁻ ఉంటే కేవలం {ac}%. పంచుకున్న అయాన్ A⁻, HA ⇌ H⁺ + A⁻ ను ఎడమకు నెడుతుంది: అందుకే బఫర్ pH, pKₐ దగ్గర ఉంటుంది.",
  "q5":"సామాన్య అయాన్ ప్రభావం: {c} M {ha} (Kₐ = 1.8 × 10⁻⁵) pH, అయనీకరణ అవధి α కనుగొనండి; తర్వాత దానిలో {s} M {na} కరిగించాక.",
  "s5a":"ఆమ్లం మాత్రమే: [H⁺] ≈ √(Kₐc), c = {c} M",
  "s5b":"{s} M సామాన్య అయాన్ CH₃C⁠OO⁻ తో: [H⁺] = Kₐ × [ఆమ్లం] ÷ [లవణం]"
 },
 ta:{
  "sw.blood":"இரத்தம் pH 7.4 அருகே இருக்க வேண்டும் (இது பொது அறிவியல் மட்டுமே; உடல்நலக் கேள்விகளை மருத்துவரிடம் கேளுங்கள்).","sw.shampoo":"ஷாம்பு தோலைப் போலவே லேசான அமிலத்தன்மையுடன், pH 5.5 அருகே வைக்கப்படுகிறது.","sw.aquarium":"மீன்களுக்கு நிலையான pH கொண்ட மீன்தொட்டி நீர் தேவை.","sw.lab":"ஆய்வகத் தாங்கல் கரைசல் சோதனைகளின்போது pH ஐ நிலையாக வைக்கிறது.","sw.board":"பலகையில்: வலிமை குறைந்த அமிலம் ({ha} mM) அதன் இணை காரத்துடன் ({a} mM) கலந்துள்ளது; mM என்றால் லிட்டருக்கு மில்லிமோல்.","sw.buf":"<b>தாங்கல் கரைசல்</b> என்பது வலிமை குறைந்த அமிலமும் அதன் இணை காரமும். சேர்க்கப்படும் எந்த அமிலத்தையும் இணை காரம் கடற்பஞ்சு போல உறிஞ்சுகிறது, எனவே pH (அமிலத்தன்மை எண்) அரிதாகவே நகர்கிறது.","sw.ratHi":"pH விகிதம் காரம் ÷ அமிலம் = {a} ÷ {ha} = {rat} ஐப் பொறுத்தது. சம அளவுகள் pH {pka} தரும்; அதிகக் காரம் அதை உயர்த்துகிறது. இங்கே pH <b>{ph0}</b>.","sw.ratLo":"pH விகிதம் காரம் ÷ அமிலம் = {a} ÷ {ha} = {rat} ஐப் பொறுத்தது. சம அளவுகள் pH {pka} தரும்; அதிக அமிலம் அதைக் குறைக்கிறது. இங்கே pH <b>{ph0}</b>.","sw.weak":"விகிதம் 0.1 முதல் 10 வரம்புக்கு வெளியே உள்ளது, எனவே இந்தத் தாங்கல் கரைசல் மாற்றத்தைச் சரியாகத் தடுக்காது.","sw.none":"இன்னும் வலிமை மிகு அமிலம் எதுவும் சேர்க்கப்படவில்லை, எனவே எதுவும் மாறவில்லை.","sw.broken":"வலிமை மிகு அமிலம் {add} mM, இது காரத்தின் {a} mM ஐ விட அதிகம்: கடற்பஞ்சு நிரம்பியது, தாங்கல் <b>தீர்ந்துவிட்டது</b>, pH ஏறக்குறைய {ph1} வரை இறங்குகிறது. சாதாரண நீர் என்றால் {pw} இல் இருக்கும்.","sw.held":"{add} mM வலிமை மிகு அமிலம் சேர்த்தால் அவ்வளவு காரம் வலிமை குறைந்த அமிலமாகிறது, எனவே pH {ph0} இலிருந்து <b>{ph1}</b> வரை மட்டுமே நகர்கிறது. இதே அமிலம் சாதாரண நீரில் pH ஐ 7 இலிருந்து <b>{pw}</b> வரை இறக்கும்.","sw.try":"முயன்று பாருங்கள்: \"சேர்த்த வலிமை மிகு அமிலம்\" ஐ நகர்த்தி, தாங்கல் முகவையைச் சாதாரண நீர் முகவையுடன் ஒப்பிடுங்கள்.",
  "gb.f1":"தாங்கல் திறன்: இரண்டு தாங்கல் கரைசல்களுக்கு ஒரே pH இருக்கலாம், ஆனால் 10 மடங்கு செறிவானது முறியும் முன் சுமார் 10 மடங்கு அதிக அமிலம் அல்லது காரத்தை உறிஞ்சும். [HA] = [A⁻] ஆகும்போது திறன் மிக அதிகம்.",
  "gb.fq":"இரண்டு எத்தனோயேட் தாங்கல்களின் pH 4.76: ஒன்றில் HA, A⁻ ஒவ்வொன்றும் 0.01 M, மற்றதில் ஒவ்வொன்றும் 0.1 M. ஒவ்வொன்றிலும் {a} M வலிமையான அமிலம் சேர்க்கப்படுகிறது. ஒவ்வொன்றின் புதிய pH என்ன?",
  "name":"தாங்கல் கரைசல்கள் (ஹென்டர்சன்–ஹேசல்பால்க்)",
  "fsub":"வலிமை குறைந்த அமிலம் HA உம் அதன் இணை காரம் A⁻ உம்; 1 mM = 0.001 மோல்/L; [A⁻] ÷ [HA] = 0.1 முதல் 10 வரை சிறந்தது",
  "idea":"தாங்கல் கரைசல் என்பது வலிமை குறைந்த அமிலமும் அதன் இணை காரமும் சேர்ந்தது. சேர்க்கப்படும் அமிலத்தை A⁻ உறிஞ்சுகிறது (A⁻ + H⁺ → HA), சேர்க்கப்படும் காரத்தை HA, எனவே [A⁻] ÷ [HA] விகிதம் சற்றே மாறி pH அரிதாகவே நகர்கிறது; சாதாரண நீரின் pH மட்டும் வேகமாக மாறுகிறது.",
  "p.pka":"வலிமை குறைந்த அமிலத்தின் pKₐ","p.ha":"வலிமை குறைந்த அமிலம் [HA]","p.a":"இணை காரம் [A⁻]","p.add":"சேர்த்த வலிமைமிகு அமிலம்",
  "ex.blood":"🩸 இரத்த pH (பொது)","ex.shampoo":"🧴 ஷாம்பூ","ex.aquarium":"🐠 மீன் தொட்டி நீர்","ex.lab":"🧪 ஆய்வக அசிட்டேட் தாங்கல்",
  "v.ph0":"இப்போது தாங்கலின் pH","v.ph1":"அமிலத்திற்குப் பின் தாங்கலின் pH","v.d":"pH மாற்றம்","v.pw":"அமிலத்திற்குப் பின் சாதாரண நீரின் pH",
  "t1":"pH = pKₐ + log([A⁻] ÷ [HA]) = {pka} + log({a} ÷ {ha}) = {ph}.",
  "t2":"{add} mM வலிமைமிகு அமிலம் சேர்த்தால் அவ்வளவு A⁻, HA ஆக மாறுகிறது: தாங்கலின் pH {ph} இலிருந்து {ph1} ஆகிறது (மாற்றம் {d}), ஆனால் சாதாரண நீர் 7 இலிருந்து {pw} க்கு விழுந்திருக்கும்.",
  "t2b":"சேர்த்த அமிலம் ({add} mM) இருக்கும் A⁻ ({a} mM) ஐவிட அதிகம்: தாங்கல் தீர்ந்து pH சுமார் {ph1} க்கு விழுகிறது. சாதாரண நீர் {pw} இல் இருந்திருக்கும்.",
  "t2w":"விகிதம் {r} என்பது 0.1–10 வரம்புக்கு வெளியே உள்ளது, எனவே இந்தத் தாங்கல் மாற்றத்தைச் சரியாகத் தடுக்காது.",
  "t3":"கேளுங்கள்: [A⁻] = [HA], அதாவது pH = pKₐ ஆக இருக்கும்போது தாங்கல் ஏன் சிறப்பாகச் செயல்படுகிறது? (அப்போது சேர்க்கப்படும் அமிலத்தையோ காரத்தையோ உறிஞ்ச சம அளவுகள் தயாராக இருக்கும்.)",
  "t4.blood":"இரத்தம் pH 7.35–7.45 இல் இருக்கிறது, முக்கியமாகக் கார்பானிக் அமிலம், ஹைட்ரஜன் கார்பனேட் இணையால் (pKₐ ≈ 6.1, விகிதம் சுமார் 20 : 1). நுரையீரல்களும் கூடுதல் CO₂ ஐ வெளியேற்றுகின்றன, இந்த மூடிய முகவையால் அது முடியாது. இது பொது அறிவியல்; உடல்நலக் கேள்விகளை மருத்துவரிடம் கேளுங்கள்.",
  "t4.shampoo":"பல ஷாம்பூக்கள் சிட்ரிக் அமிலமும் சிட்ரேட்டும் கொண்டு சுமார் pH 5.5 இல் தாங்கப்படுகின்றன, இது தோலின் சற்று அமில pH க்கு அருகில், எனவே அலசும் நீர் அதைக் கெடுக்காது.",
  "t4.aquarium":"மீன் தொட்டி நீர் ஹைட்ரஜன் கார்பனேட்டால் தாங்கப்படுகிறது. மீன்களுக்கு நிலையான pH தேவை; ஹைட்ரஜன் கார்பனேட் குறைந்தால் தாங்கல் தீர்ந்து pH ஓர் இரவில் விழலாம்.",
  "t4.lab":"ஆய்வக அசிட்டேட் தாங்கல் (எத்தனாயிக் அமிலம் + சோடியம் எத்தனோயேட், pKₐ 4.76) சோதனைகளின்போது pH ஐ நிலையாக வைக்கிறது. சம அளவுகள் இருந்தால் pH = pKₐ.",
  "c.buf":"தாங்கல்","c.water":"சாதாரண நீர்","c.pair":"அமிலம் HA, காரம் A⁻",
  "c.blood":"இரத்தம்: pH 7.35–7.45","c.shampoo":"மென்மை, pH 5.5 அருகில்","c.aquarium":"மீன்களுக்கு நிலையான pH","c.lab":"அசிட்டேட் தாங்கல்",
  "q1":"பலகையில்: pKₐ = {pka}, [HA] = {ha} mM, [A⁻] = {a} mM. pH ஐக் காண்க, பின் {add} mM வலிமைமிகு அமிலம் சேர்த்த பிறகு pH ஐக் காண்க.",
  "s1b":"அமிலம் ({add} mM), A⁻ ({a} mM) ஐவிட அதிகம்: தாங்கல் தீர்ந்துவிட்டது",
  "q2":"ஒரு தாங்கலின் pKₐ = {pka}, [A⁻] : [HA] = {r} : 1. அதன் pH என்ன?",
  "q3":"pKₐ = {pka} உள்ள வலிமை குறைந்த அமிலத்தைக் கொண்டு pH {t} தாங்கல் வேண்டும். [A⁻] : [HA] விகிதம் எவ்வளவு வேண்டும்?",
  "q4":"ஒரு தாங்கலில் [HA] = [A⁻] = {c} mM (pKₐ = 4.76). {add} mM வலிமைமிகு அமிலம் சேர்க்கப்பட்டது. புதிய pH என்ன?",
  "und.t":"pH {t} → pKₐ இலிருந்து [A⁻] ÷ [HA]",
  "t5":"பொது அயனி விளைவு: தனியாக {ha} mM வலிமை குறைந்த அமிலம் {al}% அயனியாகிறது; ஏற்கனவே {a} mM A⁻ இருந்தால் {ac}% மட்டுமே. பொது அயனி A⁻, HA ⇌ H⁺ + A⁻ ஐ இடப்பக்கம் தள்ளுகிறது: அதனால்தான் தாங்கல் கரைசலின் pH, pKₐ அருகே இருக்கிறது.",
  "q5":"பொது அயனி விளைவு: {c} M {ha} (Kₐ = 1.8 × 10⁻⁵) இன் pH, அயனியாதல் அளவு α ஐக் காண்க; பின் அதில் {s} M {na} கரைத்த பிறகு.",
  "s5a":"அமிலம் மட்டும்: [H⁺] ≈ √(Kₐc), c = {c} M",
  "s5b":"{s} M பொது அயனி CH₃C⁠OO⁻ உடன்: [H⁺] = Kₐ × [அமிலம்] ÷ [உப்பு]"
 },
 kn:{
  "sw.blood":"ರಕ್ತದ pH 7.4 ಹತ್ತಿರ ಇರಬೇಕು (ಇದು ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ ಮಾತ್ರ; ಆರೋಗ್ಯ ಪ್ರಶ್ನೆಗಳನ್ನು ವೈದ್ಯರಲ್ಲಿ ಕೇಳಿ).","sw.shampoo":"ಶಾಂಪೂವನ್ನು ಚರ್ಮದಂತೆ ಸ್ವಲ್ಪ ಆಮ್ಲೀಯವಾಗಿ, pH 5.5 ಹತ್ತಿರ ಇಡಲಾಗುತ್ತದೆ.","sw.aquarium":"ಮೀನುಗಳಿಗೆ ಸ್ಥಿರ pH ಇರುವ ಅಕ್ವೇರಿಯಂ ನೀರು ಬೇಕು.","sw.lab":"ಪ್ರಯೋಗಗಳ ವೇಳೆ ಪ್ರಯೋಗಾಲಯದ ಬಫರ್ pH ಅನ್ನು ಸ್ಥಿರವಾಗಿಡುತ್ತದೆ.","sw.board":"ಫಲಕದಲ್ಲಿ: ದುರ್ಬಲ ಆಮ್ಲ ({ha} mM) ಅದರ ಜೊತೆಗಾರ ಪ್ರತ್ಯಾಮ್ಲದೊಂದಿಗೆ ({a} mM) ಬೆರೆತಿದೆ; mM ಎಂದರೆ ಲೀಟರಿಗೆ ಮಿಲಿಮೋಲ್.","sw.buf":"<b>ಬಫರ್</b> ಎಂದರೆ ದುರ್ಬಲ ಆಮ್ಲ ಮತ್ತು ಅದರ ಜೊತೆಗಾರ ಪ್ರತ್ಯಾಮ್ಲ. ಸೇರಿಸಿದ ಯಾವುದೇ ಆಮ್ಲವನ್ನು ಜೊತೆಗಾರ ಪ್ರತ್ಯಾಮ್ಲ ಸ್ಪಂಜಿನಂತೆ ಹೀರುತ್ತದೆ, ಆದ್ದರಿಂದ pH (ಆಮ್ಲತೆಯ ಸಂಖ್ಯೆ) ಬಹುತೇಕ ಅಲುಗಾಡುವುದಿಲ್ಲ.","sw.ratHi":"pH ಅನುಪಾತ ಪ್ರತ್ಯಾಮ್ಲ ÷ ಆಮ್ಲ = {a} ÷ {ha} = {rat} ಮೇಲೆ ಅವಲಂಬಿತ. ಸಮ ಪ್ರಮಾಣಗಳು pH {pka} ಕೊಡುತ್ತವೆ; ಹೆಚ್ಚು ಪ್ರತ್ಯಾಮ್ಲ ಅದನ್ನು ಏರಿಸುತ್ತದೆ. ಇಲ್ಲಿ pH <b>{ph0}</b>.","sw.ratLo":"pH ಅನುಪಾತ ಪ್ರತ್ಯಾಮ್ಲ ÷ ಆಮ್ಲ = {a} ÷ {ha} = {rat} ಮೇಲೆ ಅವಲಂಬಿತ. ಸಮ ಪ್ರಮಾಣಗಳು pH {pka} ಕೊಡುತ್ತವೆ; ಹೆಚ್ಚು ಆಮ್ಲ ಅದನ್ನು ಇಳಿಸುತ್ತದೆ. ಇಲ್ಲಿ pH <b>{ph0}</b>.","sw.weak":"ಅನುಪಾತ 0.1 ರಿಂದ 10 ರ ವ್ಯಾಪ್ತಿಯ ಹೊರಗಿದೆ, ಆದ್ದರಿಂದ ಈ ಬಫರ್ ಬದಲಾವಣೆಯನ್ನು ಸರಿಯಾಗಿ ತಡೆಯುವುದಿಲ್ಲ.","sw.none":"ಇನ್ನೂ ಯಾವುದೇ ಪ್ರಬಲ ಆಮ್ಲ ಸೇರಿಸಿಲ್ಲ, ಆದ್ದರಿಂದ ಏನೂ ಬದಲಾಗಿಲ್ಲ.","sw.broken":"ಪ್ರಬಲ ಆಮ್ಲ {add} mM, ಇದು ಪ್ರತ್ಯಾಮ್ಲದ {a} mM ಗಿಂತ ಹೆಚ್ಚು: ಸ್ಪಂಜು ತುಂಬಿದೆ, ಬಫರ್ <b>ಮುಗಿದಿದೆ</b>, pH ಸುಮಾರು {ph1} ಗೆ ಇಳಿಯುತ್ತದೆ. ಸಾದಾ ನೀರಾದರೆ {pw} ನಲ್ಲಿರುತ್ತಿತ್ತು.","sw.held":"{add} mM ಪ್ರಬಲ ಆಮ್ಲ ಸೇರಿಸಿದರೆ ಅಷ್ಟು ಪ್ರತ್ಯಾಮ್ಲ ದುರ್ಬಲ ಆಮ್ಲವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ pH {ph0} ರಿಂದ <b>{ph1}</b> ಗೆ ಮಾತ್ರ ಸರಿಯುತ್ತದೆ. ಇದೇ ಆಮ್ಲ ಸಾದಾ ನೀರಿನಲ್ಲಿ pH ಅನ್ನು 7 ರಿಂದ <b>{pw}</b> ಗೆ ಇಳಿಸುತ್ತಿತ್ತು.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ಸೇರಿಸಿದ ಪ್ರಬಲ ಆಮ್ಲ\" ಸರಿಸಿ, ಬಫರ್ ಬೀಕರ್ ಅನ್ನು ಸಾದಾ ನೀರಿನ ಬೀಕರ್‌ನೊಂದಿಗೆ ಹೋಲಿಸಿ.",
  "gb.f1":"ಬಫರ್ ಸಾಮರ್ಥ್ಯ: ಎರಡು ಬಫರ್‌ಗಳಿಗೆ ಒಂದೇ pH ಇರಬಹುದು, ಆದರೆ 10 ಪಟ್ಟು ಸಾಂದ್ರವಾದುದು ವಿಫಲವಾಗುವ ಮೊದಲು ಸುಮಾರು 10 ಪಟ್ಟು ಹೆಚ್ಚು ಆಮ್ಲ ಅಥವಾ ಪ್ರತ್ಯಾಮ್ಲ ಹೀರುತ್ತದೆ. [HA] = [A⁻] ಆದಾಗ ಸಾಮರ್ಥ್ಯ ಗರಿಷ್ಠ.",
  "gb.fq":"ಎರಡು ಎಥನೋಯೇಟ್ ಬಫರ್‌ಗಳ pH 4.76: ಒಂದರಲ್ಲಿ HA, A⁻ ಪ್ರತಿಯೊಂದೂ 0.01 M, ಇನ್ನೊಂದರಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ 0.1 M. ಪ್ರತಿಯೊಂದಕ್ಕೂ {a} M ಪ್ರಬಲ ಆಮ್ಲ ಸೇರಿಸಲಾಗಿದೆ. ಪ್ರತಿಯೊಂದರ ಹೊಸ pH ಎಷ್ಟು?",
  "name":"ಬಫರ್ ದ್ರಾವಣಗಳು (ಹೆಂಡರ್ಸನ್–ಹ್ಯಾಸೆಲ್‌ಬಾಲ್ಕ್)",
  "fsub":"ದುರ್ಬಲ ಆಮ್ಲ HA ಮತ್ತು ಅದರ ಸಂಯುಗ್ಮ ಪ್ರತ್ಯಾಮ್ಲ A⁻; 1 mM = 0.001 ಮೋಲ್/L; [A⁻] ÷ [HA] = 0.1 ರಿಂದ 10 ರ ನಡುವೆ ಉತ್ತಮ",
  "idea":"ಬಫರ್ ಎಂದರೆ ದುರ್ಬಲ ಆಮ್ಲ ಮತ್ತು ಅದರ ಸಂಯುಗ್ಮ ಪ್ರತ್ಯಾಮ್ಲ ಒಟ್ಟಿಗಿರುವ ದ್ರಾವಣ. ಸೇರಿಸಿದ ಆಮ್ಲವನ್ನು A⁻ ಹೀರುತ್ತದೆ (A⁻ + H⁺ → HA), ಸೇರಿಸಿದ ಪ್ರತ್ಯಾಮ್ಲವನ್ನು HA, ಆದ್ದರಿಂದ [A⁻] ÷ [HA] ಅನುಪಾತ ಸ್ವಲ್ಪವೇ ಬದಲಾಗಿ pH ಬಹುತೇಕ ಅಲುಗಾಡುವುದಿಲ್ಲ; ಸಾದಾ ನೀರಿನ pH ಮಾತ್ರ ವೇಗವಾಗಿ ಬದಲಾಗುತ್ತದೆ.",
  "p.pka":"ದುರ್ಬಲ ಆಮ್ಲದ pKₐ","p.ha":"ದುರ್ಬಲ ಆಮ್ಲ [HA]","p.a":"ಸಂಯುಗ್ಮ ಪ್ರತ್ಯಾಮ್ಲ [A⁻]","p.add":"ಸೇರಿಸಿದ ಪ್ರಬಲ ಆಮ್ಲ",
  "ex.blood":"🩸 ರಕ್ತದ pH (ಸಾಮಾನ್ಯ)","ex.shampoo":"🧴 ಶಾಂಪೂ","ex.aquarium":"🐠 ಮೀನಿನ ತೊಟ್ಟಿಯ ನೀರು","ex.lab":"🧪 ಪ್ರಯೋಗಾಲಯದ ಅಸಿಟೇಟ್ ಬಫರ್",
  "v.ph0":"ಈಗ ಬಫರ್ pH","v.ph1":"ಆಮ್ಲದ ನಂತರ ಬಫರ್ pH","v.d":"pH ಬದಲಾವಣೆ","v.pw":"ಆಮ್ಲದ ನಂತರ ಸಾದಾ ನೀರಿನ pH",
  "t1":"pH = pKₐ + log([A⁻] ÷ [HA]) = {pka} + log({a} ÷ {ha}) = {ph}.",
  "t2":"{add} mM ಪ್ರಬಲ ಆಮ್ಲ ಸೇರಿಸಿದರೆ ಅಷ್ಟು A⁻, HA ಆಗುತ್ತದೆ: ಬಫರ್ pH {ph} ಯಿಂದ {ph1} ಆಗುತ್ತದೆ (ಬದಲಾವಣೆ {d}), ಆದರೆ ಸಾದಾ ನೀರು 7 ರಿಂದ {pw} ಗೆ ಇಳಿಯುತ್ತಿತ್ತು.",
  "t2b":"ಸೇರಿಸಿದ ಆಮ್ಲ ({add} mM) ಇರುವ A⁻ ({a} mM) ಗಿಂತ ಹೆಚ್ಚು: ಬಫರ್ ಮುಗಿದು pH ಸುಮಾರು {ph1} ಗೆ ಇಳಿಯುತ್ತದೆ. ಸಾದಾ ನೀರು {pw} ನಲ್ಲಿರುತ್ತಿತ್ತು.",
  "t2w":"ಅನುಪಾತ {r} 0.1–10 ವ್ಯಾಪ್ತಿಯ ಹೊರಗಿದೆ, ಆದ್ದರಿಂದ ಈ ಬಫರ್ ಬದಲಾವಣೆಯನ್ನು ಚೆನ್ನಾಗಿ ತಡೆಯುವುದಿಲ್ಲ.",
  "t3":"ಕೇಳಿ: [A⁻] = [HA], ಅಂದರೆ pH = pKₐ ಆದಾಗ ಬಫರ್ ಏಕೆ ಉತ್ತಮವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ? (ಆಗ ಸೇರಿಸಿದ ಆಮ್ಲ ಅಥವಾ ಪ್ರತ್ಯಾಮ್ಲವನ್ನು ಹೀರಲು ಸಮಾನ ಪ್ರಮಾಣಗಳು ಸಿದ್ಧವಾಗಿರುತ್ತವೆ.)",
  "t4.blood":"ರಕ್ತದ pH 7.35–7.45 ರಲ್ಲಿರುತ್ತದೆ, ಮುಖ್ಯವಾಗಿ ಕಾರ್ಬೋನಿಕ್ ಆಮ್ಲ ಮತ್ತು ಹೈಡ್ರೋಜನ್ ಕಾರ್ಬೊನೇಟ್ ಜೋಡಿಯಿಂದ (pKₐ ≈ 6.1, ಅನುಪಾತ ಸುಮಾರು 20 : 1). ಶ್ವಾಸಕೋಶಗಳು ಹೆಚ್ಚುವರಿ CO₂ ಅನ್ನೂ ಹೊರಬಿಡುತ್ತವೆ, ಈ ಮುಚ್ಚಿದ ಬೀಕರ್ ಅದನ್ನು ಮಾಡಲಾರದು. ಇದು ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ; ಆರೋಗ್ಯದ ಪ್ರಶ್ನೆಗಳನ್ನು ವೈದ್ಯರಲ್ಲಿ ಕೇಳಿ.",
  "t4.shampoo":"ಅನೇಕ ಶಾಂಪೂಗಳನ್ನು ಸಿಟ್ರಿಕ್ ಆಮ್ಲ ಮತ್ತು ಸಿಟ್ರೇಟ್‌ನಿಂದ ಸುಮಾರು pH 5.5 ರಲ್ಲಿ ಬಫರ್ ಮಾಡುತ್ತಾರೆ, ಇದು ಚರ್ಮದ ಸ್ವಲ್ಪ ಆಮ್ಲೀಯ pH ಗೆ ಹತ್ತಿರ, ಆದ್ದರಿಂದ ತೊಳೆಯುವ ನೀರು ಅದನ್ನು ಕೆಡಿಸುವುದಿಲ್ಲ.",
  "t4.aquarium":"ಮೀನಿನ ತೊಟ್ಟಿಯ ನೀರು ಹೈಡ್ರೋಜನ್ ಕಾರ್ಬೊನೇಟ್‌ನಿಂದ ಬಫರ್ ಆಗುತ್ತದೆ. ಮೀನುಗಳಿಗೆ ಸ್ಥಿರ pH ಬೇಕು; ಹೈಡ್ರೋಜನ್ ಕಾರ್ಬೊನೇಟ್ ಕಡಿಮೆಯಾದರೆ ಬಫರ್ ಮುಗಿದು pH ಒಂದೇ ರಾತ್ರಿಯಲ್ಲಿ ಕುಸಿಯಬಹುದು.",
  "t4.lab":"ಪ್ರಯೋಗಾಲಯದ ಅಸಿಟೇಟ್ ಬಫರ್ (ಎಥನೋಯಿಕ್ ಆಮ್ಲ + ಸೋಡಿಯಂ ಎಥನೋಯೇಟ್, pKₐ 4.76) ಪ್ರಯೋಗಗಳ ವೇಳೆ pH ಸ್ಥಿರವಾಗಿಡುತ್ತದೆ. ಸಮಾನ ಪ್ರಮಾಣಗಳಿದ್ದರೆ pH = pKₐ.",
  "c.buf":"ಬಫರ್","c.water":"ಸಾದಾ ನೀರು","c.pair":"ಆಮ್ಲ HA, ಪ್ರತ್ಯಾಮ್ಲ A⁻",
  "c.blood":"ರಕ್ತ: pH 7.35–7.45","c.shampoo":"ಸೌಮ್ಯ, pH 5.5 ಹತ್ತಿರ","c.aquarium":"ಮೀನುಗಳಿಗೆ ಸ್ಥಿರ pH","c.lab":"ಅಸಿಟೇಟ್ ಬಫರ್",
  "q1":"ಫಲಕದಲ್ಲಿ: pKₐ = {pka}, [HA] = {ha} mM, [A⁻] = {a} mM. pH ಕಂಡುಹಿಡಿಯಿರಿ, ನಂತರ {add} mM ಪ್ರಬಲ ಆಮ್ಲ ಸೇರಿಸಿದ ಮೇಲಿನ pH.",
  "s1b":"ಆಮ್ಲ ({add} mM), A⁻ ({a} mM) ಗಿಂತ ಹೆಚ್ಚು: ಬಫರ್ ಮುಗಿದಿದೆ",
  "q2":"ಒಂದು ಬಫರ್‌ನ pKₐ = {pka}, [A⁻] : [HA] = {r} : 1. ಅದರ pH ಎಷ್ಟು?",
  "q3":"pKₐ = {pka} ಇರುವ ದುರ್ಬಲ ಆಮ್ಲದಿಂದ pH {t} ಬಫರ್ ಬೇಕು. [A⁻] : [HA] ಅನುಪಾತ ಎಷ್ಟಿರಬೇಕು?",
  "q4":"ಒಂದು ಬಫರ್‌ನಲ್ಲಿ [HA] = [A⁻] = {c} mM (pKₐ = 4.76). {add} mM ಪ್ರಬಲ ಆಮ್ಲ ಸೇರಿಸಲಾಯಿತು. ಹೊಸ pH ಎಷ್ಟು?",
  "und.t":"pH {t} → pKₐ ಯಿಂದ [A⁻] ÷ [HA]",
  "t5":"ಸಾಮಾನ್ಯ ಅಯಾನು ಪರಿಣಾಮ: ಒಂಟಿಯಾಗಿ {ha} mM ದುರ್ಬಲ ಆಮ್ಲ {al}% ಅಯಾನೀಕರಣಗೊಳ್ಳುತ್ತದೆ; ಮೊದಲೇ {a} mM A⁻ ಇದ್ದರೆ ಕೇವಲ {ac}%. ಹಂಚಿಕೊಂಡ ಅಯಾನು A⁻, HA ⇌ H⁺ + A⁻ ಅನ್ನು ಎಡಕ್ಕೆ ತಳ್ಳುತ್ತದೆ: ಅದಕ್ಕೇ ಬಫರ್‌ನ pH, pKₐ ಹತ್ತಿರ ಇರುತ್ತದೆ.",
  "q5":"ಸಾಮಾನ್ಯ ಅಯಾನು ಪರಿಣಾಮ: {c} M {ha} (Kₐ = 1.8 × 10⁻⁵) ನ pH ಮತ್ತು ಅಯಾನೀಕರಣ ಮಟ್ಟ α ಕಂಡುಹಿಡಿಯಿರಿ; ನಂತರ ಅದರಲ್ಲಿ {s} M {na} ಕರಗಿಸಿದ ಮೇಲೆ.",
  "s5a":"ಆಮ್ಲ ಮಾತ್ರ: [H⁺] ≈ √(Kₐc), c = {c} M",
  "s5b":"{s} M ಸಾಮಾನ್ಯ ಅಯಾನು CH₃C⁠OO⁻ ಜೊತೆ: [H⁺] = Kₐ × [ಆಮ್ಲ] ÷ [ಲವಣ]"
 }
},
kw:{
  en:{law:["buffer","henderson","hasselbalch","conjugate base","pka","buffer solution","buffering"],
    ex:{blood:["blood ph","blood buffer","blood"],shampoo:["shampoo"],aquarium:["aquarium","fish tank"],lab:["acetate buffer","lab buffer","ethanoate","acetate"]},
    param:{pka:["pka"],ha:["acid"],a:["base"],add:["added"]},bf:["buffer","henderson","hasselbalch","conjugate base"],
    mm:["mm","mmol"],kadd:["added","add ","strong acid","hcl","hydrochloric"],kbase:["hydrogencarbonate","hydrogen carbonate","bicarbonate","citrate","acetate","ethanoate","phosphate","salt","base","a-","a⁻"],kacid:["acid","ha "]},
  es:{law:["amortiguador","tampón","disolución reguladora","base conjugada","henderson"],
    ex:{blood:["sangre"],shampoo:["champú","champu"],aquarium:["acuario","pecera"],lab:["tampón de acetato","acetato","laboratorio"]},
    param:{pka:["pka"],ha:["ácido"],a:["base"],add:["añadido"]},bf:["amortiguador","tampón","reguladora","base conjugada"],
    mm:["mm","mmol"],kadd:["añadid","ácido fuerte","clorhídrico"],kbase:["bicarbonato","hidrogenocarbonato","citrato","acetato","etanoato","fosfato","sal ","base"],kacid:["ácido"]},
  hi:{law:["बफर","उभय प्रतिरोधी","संयुग्मी क्षारक","हेंडरसन"],
    ex:{blood:["रक्त","खून"],shampoo:["शैम्पू"],aquarium:["मछलीघर","एक्वेरियम"],lab:["एसीटेट बफर","प्रयोगशाला"]},
    param:{pka:["pka"],ha:["अम्ल"],a:["क्षारक"],add:["मिलाया"]},bf:["बफर","उभय प्रतिरोधी","संयुग्मी क्षारक","हेंडरसन"],
    mm:["मिलीमोल"],kadd:["मिलाया","मिलाने","डाला","प्रबल अम्ल"],kbase:["कार्बोनेट","साइट्रेट","एसीटेट","एथेनोएट","फॉस्फेट","लवण","क्षारक"],kacid:["अम्ल"]},
  te:{law:["బఫర్","సంయుగ్మ క్షార","హెండర్సన్"],
    ex:{blood:["రక్త"],shampoo:["షాంపూ"],aquarium:["అక్వేరియం","చేపల తొట్టి"],lab:["ఎసిటేట్ బఫర్","ప్రయోగశాల"]},
    param:{pka:["pka"],ha:["ఆమ్లం"],a:["క్షారం"],add:["కలిపిన"]},bf:["బఫర్","సంయుగ్మ క్షార","హెండర్సన్"],
    mm:["మిల్లీమోల్"],kadd:["కలిపిన","కలిపారు","కలపండి","బలమైన ఆమ్ల"],kbase:["కార్బొనేట్","కార్బోనేట్","సిట్రేట్","ఎసిటేట్","ఫాస్ఫేట్","లవణ","క్షారం"],kacid:["ఆమ్ల"]},
  ta:{law:["தாங்கல் கரைசல்","தாங்கல்","இணை காரம்","ஹென்டர்சன்"],
    ex:{blood:["இரத்த"],shampoo:["ஷாம்பூ"],aquarium:["மீன் தொட்டி","அக்வேரியம்"],lab:["அசிட்டேட் தாங்கல்","ஆய்வக"]},
    param:{pka:["pka"],ha:["அமிலம்"],a:["காரம்"],add:["சேர்த்த"]},bf:["தாங்கல் கரைசல்","தாங்கல்","இணை காரம்","ஹென்டர்சன்"],
    mm:["மில்லிமோல்"],kadd:["சேர்த்த","சேர்க்கப்","வலிமைமிகு அமில"],kbase:["கார்பனேட்","சிட்ரேட்","அசிட்டேட்","எத்தனோயேட்","பாஸ்பேட்","உப்பு","காரம்"],kacid:["அமில"]},
  kn:{law:["ಬಫರ್","ಸಂಯುಗ್ಮ ಪ್ರತ್ಯಾಮ್ಲ","ಹೆಂಡರ್ಸನ್"],
    ex:{blood:["ರಕ್ತ"],shampoo:["ಶಾಂಪೂ"],aquarium:["ಮೀನಿನ ತೊಟ್ಟಿ","ಅಕ್ವೇರಿಯಂ"],lab:["ಅಸಿಟೇಟ್ ಬಫರ್","ಪ್ರಯೋಗಾಲಯ"]},
    param:{pka:["pka"],ha:["ಆಮ್ಲ"],a:["ಪ್ರತ್ಯಾಮ್ಲ"],add:["ಸೇರಿಸಿದ"]},bf:["ಬಫರ್","ಸಂಯುಗ್ಮ ಪ್ರತ್ಯಾಮ್ಲ","ಹೆಂಡರ್ಸನ್"],
    mm:["ಮಿಲಿಮೋಲ್"],kadd:["ಸೇರಿಸ","ಪ್ರಬಲ ಆಮ್ಲ"],kbase:["ಕಾರ್ಬೊನೇಟ್","ಕಾರ್ಬೋನೇಟ್","ಸಿಟ್ರೇಟ್","ಅಸಿಟೇಟ್","ಎಥನೋಯೇಟ್","ಫಾಸ್ಫೇಟ್","ಲವಣ","ಪ್ರತ್ಯಾಮ್ಲ"],kacid:["ಆಮ್ಲ"]}
}
});
})(window.TB);
