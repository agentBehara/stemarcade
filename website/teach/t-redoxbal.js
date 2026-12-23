// Balancing Redox Reactions — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='redoxbal', tx=TB.tr(ID);
// ion-electron method: electrons lost by the reducing agent = electrons gained by the oxidising agent.
// a oxidant + b reductant with a × (electrons per oxidant) = b × (electrons per reductant); m mmol of oxidant needs m·b/a mmol of reductant.
const J='⁠', jf=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+J).replace(/\b(m?m)ol\b/g,(m,a)=>a.split('').join(J)+J+'ol');   // word joiner: formulas and units, not English words
const fixJ=o=>{ Object.values(o).forEach(L=>Object.keys(L).forEach(k=>{ L[k]=jf(L[k]); })); return o; };
const MM=jf('mmol'), num=(v,d)=>isFinite(+v)?+v:d;
const R=[
 {k:'fe',ox:'MnO₄⁻',red:'Fe²⁺',oe:'Mn',of:7,ot:2,on:1,re:'Fe',rf:2,rt:3,rn:1,a:1,b:5,med:'acid',M:55.85,
  ho:'Fe²⁺ → Fe³⁺ + e⁻',hr:'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O',net:'MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O'},
 {k:'ox',ox:'MnO₄⁻',red:'C₂O₄²⁻',oe:'Mn',of:7,ot:2,on:1,re:'C',rf:3,rt:4,rn:2,a:2,b:5,med:'acid',M:88,
  ho:'C₂O₄²⁻ → 2CO₂ + 2e⁻',hr:'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O',net:'2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O'},
 {k:'cr',ox:'Cr₂O₇²⁻',red:'C₂H₅OH',oe:'Cr',of:6,ot:3,on:2,re:'C',rf:-1,rt:1,rn:1,a:1,b:3,med:'acid',M:46.07,
  ho:'C₂H₅OH → CH₃CHO + 2H⁺ + 2e⁻',hr:'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O',net:'Cr₂O₇²⁻ + 3C₂H₅OH + 8H⁺ → 2Cr³⁺ + 3CH₃CHO + 7H₂O'},
 {k:'rust',ox:'O₂',red:'Fe',oe:'O',of:0,ot:-2,on:2,re:'Fe',rf:0,rt:3,rn:1,a:3,b:4,med:'neutral',M:55.85,
  ho:'Fe → Fe³⁺ + 3e⁻',hr:'O₂ + 4e⁻ → 2O²⁻',net:'4Fe + 3O₂ → 2Fe₂O₃'},
 {k:'cl',ox:'Cl₂',red:'Cl₂',oe:'Cl',of:0,ot:-1,on:2,re:'Cl',rf:0,rt:1,rn:2,a:1,b:1,med:'base',M:70.9,half:true,
  ho:'Cl₂ + 4OH⁻ → 2OCl⁻ + 2H₂O + 2e⁻',hr:'Cl₂ + 2e⁻ → 2Cl⁻',net:'Cl₂ + 2OH⁻ → Cl⁻ + OCl⁻ + H₂O'}];
R.forEach(x=>['ox','red','ho','hr','net'].forEach(k=>{ x[k]=jf(x[k]); }));
const RX=R.map(x=>x.ox+' / '+x.red);
const sg=v=>(v>0?'+':v<0?'−':'')+Math.abs(v);
function calc(p){ let i=RX.indexOf(p.rx); if(i<0) i=0; const x=R[i], m=clamp(num(p.m,1),0.1,20);
  const eo=x.on*(x.of-x.ot), er=x.rn*(x.rt-x.rf), rm=m*x.b/x.a;
  return {i,x,m,eo,er,E:x.a*eo,rm,mg:rm*x.M,em:m*eo}; }
TB.topic({
id:ID, subj:'chem', ord:75, short:"a·n₁e⁻ = b·n₂e⁻",
hint:[],
route:[{re:'balanc\\w* (the |a |this |an )?(redox|oxidation|reaction by|equation by)|redox balanc|ion.electron|half.?(reaction|equation|cell reaction)s?\\b|oxidation numbers?|n[uú]meros? de oxidaci|semirreacci|ajust\\w* (la |una )?(reacci[oó]n )?redox|igualaci[oó]n redox|permangan|dichromat|dicromat|breathaly|alcohol[ií]metro|redox titration|valoraci[oó]n redox', kw:'rb', s:22}],   // beats Oxidation & Reduction (redox), Titration (titration, burette), Transition Metals (oxidation states), Corrosion (rust)
formula:'electrons lost by the reducing agent = electrons gained by the oxidising agent · a × n(ox) = b × n(red)',
params:{ rx:{l:'p.rx',choice:RX}, m:{l:'p.m',u:MM,min:0.1,max:20,step:0.1} },
examples:[
  {id:'titration',set:{rx:RX[0],m:0.5}},
  {id:'breath',set:{rx:RX[2],m:0.1}},
  {id:'rust',set:{rx:RX[3],m:3}},
  {id:'bleach',set:{rx:RX[4],m:10}}
],
calc,
vals(p,r,ex){ const x=r.x; return [[tx('v.ox'),x.ox+': '+x.oe+' '+sg(x.of)+' → '+sg(x.ot)],[tx('v.red'),x.red+': '+x.re+' '+sg(x.rf)+' → '+sg(x.rt)],
  [tx('v.e'),r.eo+' e⁻ · '+r.er+' e⁻'],[tx('v.ratio'),x.a+' : '+x.b],[tx('v.med'),tx('med.'+x.med)],['m(ox)',fmt(r.m,2)+' '+MM],[tx('v.rm'),fmt(r.rm,3)+' '+MM+' = '+fmt(r.mg,1)+' mg']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const x=r.x, out=[], i=r.i, home={titration:[0,1],breath:[2],rust:[3],bleach:[4]}[ex.id]||[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and formulas are filled in with {placeholders}.
  const on=[['nPerm','nFe2'],['nPerm','nOxal'],['nDichr','nAlc'],['nO2','nFe'],['nCl','nCl']][i].map(k=>S(k,{ii:'II'}));
  const st=['titration','breath','rust','bleach'].includes(ex.id)?S('st_'+ex.id):'';
  const N=t=>+String(t).replace(/,/g,''), rm=fmt(r.rm,3), eq=Math.abs(N(fmt(r.m,2))*x.b/x.a-N(rm))<1e-9?'=':'≈';
  const v={mm:'mmol',ox:x.ox,red:x.red,A:on[0],B:on[1],eo:r.eo,er:r.er,oe:x.oe,of:sg(x.of),ot:sg(x.ot),re:x.re,rf:sg(x.rf),rt:sg(x.rt),a:x.a,b:x.b,E:r.E,m:fmt(r.m,2),rm,eq,calc:`${fmt(r.m,2)} × ${x.b}${x.a===1?'':' ÷ '+x.a}`};
  out.push((home.includes(i)?st+' ':'')+S(x.half?'showsHalf':'shows',v));
  out.push(S('idea'));
  out.push(x.half?S('half2',v):S(r.eo>1?'gainN':'gain1',v));
  out.push(x.a===x.b?S('match11'):S(x.a===1?'matchS':'match',v));
  out.push(S('used',v)+' '+S(x.half?'usedHalf':'usedCalc',v));
  if(ex.id==='titration') out.push(S('safeT'));
  if(ex.id==='breath') out.push(S('safeB'));
  if(ex.id==='bleach') out.push(S('safeBl'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const x=r.x; return [tx('t1',{ox:x.ox,oe:x.oe,of:sg(x.of),ot:sg(x.ot),eo:r.eo,red:x.red,re:x.re,rf:sg(x.rf),rt:sg(x.rt),er:r.er}),
  tx('t2',{a:x.a,b:x.b,E:r.E,m:fmt(r.m,2),rm:fmt(r.rm,3),red:x.red,mg:fmt(r.mg,1)}),tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const x=r.x, g=t>=999?1:clamp((t%8)/3,0,1);
  c.fillStyle=THEME.panel; rr(c,16,16,440,372,14); c.fill(); rr(c,470,16,474,372,14); c.fill(); c.textBaseline='middle';
  // 1) oxidation-number ladder: the oxidising agent's element goes down (gains e⁻), the reducing agent's goes up (loses e⁻)
  label(c,tx('c.ladder'),236,36,THEME.ink,15);
  const Y=v=>330-(v+2)*28, cx1=150, cx2=330;
  c.font='700 12px '+CF; c.textAlign='right'; for(let v=-2;v<=7;v++){ c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath(); c.moveTo(70,Y(v)); c.lineTo(420,Y(v)); c.stroke(); c.fillStyle=THEME.muted; c.fillText(sg(v)||'0',62,Y(v)); }
  const tip=(cx,a,b,col)=>{ const yb=Y(a)+(Y(b)-Y(a))*g; c.fillStyle=col; c.beginPath(); c.arc(cx,Y(a),8,0,7); c.fill();
    if(Math.abs(yb-Y(a))>4){ c.strokeStyle=col; c.lineWidth=5; c.beginPath(); c.moveTo(cx,Y(a)); c.lineTo(cx,yb); c.stroke(); const d=b>a?-1:1;
      c.beginPath(); c.moveTo(cx,yb+d*2); c.lineTo(cx-9,yb-d*12); c.lineTo(cx+9,yb-d*12); c.closePath(); c.fill(); } };
  tip(cx1,x.of,x.ot,THEME.vel); tip(cx2,x.rf,x.rt,THEME.force);
  label(c,x.oe+' '+sg(x.of)+' → '+sg(x.ot),cx1,Y(Math.max(x.of,x.ot))-22,THEME.vel,13); label(c,x.re+' '+sg(x.rf)+' → '+sg(x.rt),cx2,Y(Math.max(x.rf,x.rt))-22,THEME.force,13);
  label(c,tx('c.gain',{n:r.eo}),cx1,352,THEME.vel,12); label(c,tx('c.lose',{n:r.er}),cx2,352,THEME.force,12);
  for(let k=0;k<4;k++){ const f=((t*0.45+k/4)%1), ex0=cx2-14, ey0=Y((x.rf+x.rt)/2), ex1=cx1+14, ey1=Y((x.of+x.ot)/2), mx=(ex0+ex1)/2, my=Math.min(ey0,ey1)-70;
    const px=(1-f)*(1-f)*ex0+2*(1-f)*f*mx+f*f*ex1, py=(1-f)*(1-f)*ey0+2*(1-f)*f*my+f*f*ey1; c.fillStyle=THEME.gold; c.beginPath(); c.arc(px,py,5,0,7); c.fill(); }
  label(c,'← e⁻',240,Y(Math.max(x.of,x.rt))-46<60?70:Y(Math.max(x.of,x.rt))-46,THEME.gold,12);
  // 2) the ion-electron method, one step at a time
  label(c,tx('c.steps')+' · '+tx('med.'+x.med),707,36,THEME.ink,15);
  const lines=[[tx('c.s1'),x.ho,THEME.force],[tx('c.s2'),x.hr,THEME.vel],[tx('c.s3'),'× '+x.a+' · × '+x.b+(x.half?' · ÷ 2':''),THEME.muted],[tx('c.s4'),x.net,THEME.gold]];
  const shown=t>=999?4:1+Math.floor((t%8)/1.5);
  lines.forEach(([h,eq,col],k)=>{ if(k>=shown) return; const y=76+k*74; c.textAlign='left'; c.fillStyle=THEME.muted; c.font='800 13px '+CF; c.fillText((k+1)+'. '+h,488,y,440);
    c.fillStyle=col; c.font='900 '+(k===3?15:14)+'px '+CF; c.fillText(eq,488,y+26,440); });
  label(c,tx('c.check'),707,366,THEME.good,12);
  // 3) cards
  const cards=[[tx('v.e'),r.eo+' e⁻ · '+r.er+' e⁻'],[tx('v.ratio'),x.a+' : '+x.b],['m(ox)',fmt(r.m,2)+' '+MM],[tx('v.rm'),fmt(r.rm,3)+' '+MM]];
  cards.forEach(([a,b],i)=>{ const X=16+i*233; c.fillStyle=THEME.panel; rr(c,X,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,X+110,430,205); c.fillStyle=i===3?THEME.gold:THEME.ink; c.font='900 24px '+CF; c.fillText(b,X+110,478,205); });
},
problems(p,r,ex){ const x=r.x;
  const cur={from:true,q:tx('q1',{rx:x.ox+' + '+x.red,m:fmt(r.m,2)}),
    steps:[`${x.oe}: ${sg(x.of)} → ${sg(x.ot)} (${r.eo} e⁻) · ${x.re}: ${sg(x.rf)} → ${sg(x.rt)} (${r.er} e⁻)`,`${x.a} × ${r.eo} = ${x.b} × ${r.er} = ${r.E} e⁻ → ${x.net}`,
      `${fmt(r.m,2)} × ${x.b} ÷ ${x.a} = ${fmt(r.rm,3)} ${MM} ${x.red} = ${fmt(r.mg,1)} mg`],ans:fmt(r.rm,3)+' '+MM+' '+x.red+' ('+fmt(r.mg,1)+' mg)'};
  const [f2,e2,s2,v2]=pick([['K₂Cr₂O₇','Cr','2(+1) + 2x + 7(−2) = 0','+6'],['KMnO₄','Mn','(+1) + x + 4(−2) = 0','+7'],['H₂SO₄','S','2(+1) + x + 4(−2) = 0','+6'],['NaOCl','Cl','(+1) + x + (−2) = 0','+1'],
    ['H₂O₂','O','2(+1) + 2x = 0','−1'],['NH₃','N','x + 3(+1) = 0','−3'],['HNO₃','N','(+1) + x + 3(−2) = 0','+5'],['Na₂S₂O₃','S','2(+1) + 2x + 3(−2) = 0','+2'],['Cr₂O₇²⁻','Cr','2x + 7(−2) = −2','+6']]);
  const q2={q:tx('q2',{e:e2,f:jf(f2)}),steps:[tx('s2a'),s2],ans:e2+': '+v2};
  const V3=pick([10,12,15,20,25]), c3=pick([0.01,0.02,0.025,0.05]), m3=V3*c3, fe3=5*m3;
  const q3={q:tx('q3',{V:V3,c:c3}),steps:[`n(${jf('MnO₄⁻')}) = ${V3} × ${c3} = ${fmt(m3,3)} ${MM}`,`n(Fe²⁺) = 5 × ${fmt(m3,3)} = ${fmt(fe3,3)} ${MM} = ${fmt(fe3*55.85,1)} mg`],ans:fmt(fe3,3)+' '+MM+' Fe²⁺'};
  const [h4,el4,a4,b4,n4]=pick([['NO₃⁻ → NO','N',5,2,1],['SO₄²⁻ → SO₂','S',6,4,1],['Cr₂O₇²⁻ → Cr³⁺','Cr',6,3,2],['MnO₄⁻ → MnO₂','Mn',7,4,1],['H₂O₂ → O₂','O',-1,0,2],['I⁻ → I₂','I',-1,0,2],['Fe²⁺ → Fe³⁺','Fe',2,3,1]]);
  const d4=Math.abs(b4-a4)*n4, gain=b4<a4;
  const q4={q:tx('q4',{h:jf(h4)}),steps:[`${el4}: ${sg(a4)||'0'} → ${sg(b4)||'0'}${n4>1?' (× '+n4+')':''}`,tx(gain?'s4g':'s4l',{n:d4})],ans:d4+' e⁻ '+tx(gain?'a.g':'a.l')};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW, raw=x.raw;
  const w=[['r_ox',1],['r_cr',2],['r_cl',4],['r_rust',3],['r_fe',0]].find(([k])=>x.has(q,KW[k]||[])); if(w) setP('rx',RX[w[1]],tx('p.rx')+': '+RX[w[1]]);
  const mm=raw.match(/(\d+(?:\.\d+)?)\s*mmol/i), mo=!mm&&raw.match(/(\d+(?:\.\d+)?)\s*mol\b/i);
  if(mm){ setP('m',+mm[1]); nums.forEach(n=>{ if(n.v===+mm[1]) n.kind='used'; }); }
  else if(mo){ setP('m',+mo[1]*1000); nums.forEach(n=>{ if(n.v===+mo[1]) n.kind='used'; }); }
  else { const V=x.byKind('volume')[0]; let cM=null; nums.forEach(n=>{ const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,''); if(/^(M(?![a-zA-Z])|mol\s*\/\s*l|molar)/.test(a)){ cM=n; } });
    if(V&&cM){ const m=V.v*V.f*cM.v; setP('m',m,fmt(V.v*V.f,1)+' mL × '+cM.v+' M = '+fmt(m,3)+' '+MM); V.kind='used'; cM.kind='used'; } } },
tests:[
  ["en","balance the redox reaction for a permanganate titration with Fe²⁺: 20 mL of 0.025 M","titration",{"rx":RX[0],"m":0.5}],
  ["en","breathalyser: dichromate oxidises ethanol, balance by the ion-electron method, 0.1 mmol","breath",{"rx":RX[2],"m":0.1}],
  ["en","oxidation numbers when iron rusts: balance 4Fe + 3O₂ with 6 mmol of oxygen","rust",{"rx":RX[3],"m":6}],
  ["en","making chlorine bleach: half-reactions for Cl₂ with OH⁻, 10 mmol","bleach",{"rx":RX[4],"m":10}],
  ["en","permanganate titration against oxalate: redox balancing, 0.2 mmol","titration",{"rx":RX[1],"m":0.2}],
  ["es","ajustar la reacción redox del permanganato con Fe²⁺ por el método ion-electrón","titration",{"rx":RX[0],"m":0.5}],
  ["es","alcoholímetro: dicromato y etanol, semirreacciones","breath",{"rx":RX[2],"m":0.1}],
  ["hi","परमैंगनेट अनुमापन: रेडॉक्स संतुलन, 0.5 mmol","titration",{"rx":RX[0],"m":0.5}],
  ["hi","ब्रेथ एनालाइज़र: डाइक्रोमेट और एथेनॉल, आयन-इलेक्ट्रॉन विधि","breath",{"rx":RX[2],"m":0.1}],
  ["te","ఇనుము తుప్పు పట్టడం: ఆక్సీకరణ సంఖ్యలు, రెడాక్స్ తుల్యం","rust",{"rx":RX[3],"m":3}],
  ["te","క్లోరిన్ బ్లీచ్: అర్ధ చర్యలు, 5 mmol","bleach",{"rx":RX[4],"m":5}],
  ["ta","பெர்மாங்கனேட் தரம்பார்த்தல்: ஆக்சிஜனேற்ற எண்","titration",{"rx":RX[0],"m":0.5}],
  ["ta","இரும்பு துருப்பிடித்தல்: ஆக்சிஜனேற்ற எண், அரை வினைகள்","rust",{"rx":RX[3],"m":3}],
  ["kn","ಡೈಕ್ರೋಮೇಟ್ ಉಸಿರು ಪರೀಕ್ಷಕ: ಅಯಾನು-ಇಲೆಕ್ಟ್ರಾನ್ ವಿಧಾನ","breath",{"rx":RX[2],"m":0.1}],
  ["kn","ಕ್ಲೋರಿನ್ ಬ್ಲೀಚ್: ಉತ್ಕರ್ಷಣ ಸಂಖ್ಯೆ, ಅರ್ಧ ಕ್ರಿಯೆಗಳು","bleach",{"rx":RX[4],"m":10}]
],
i18n:fixJ({
 en:{
   "sw.nPerm":"permanganate","sw.nFe2":"iron({ii})","sw.nOxal":"oxalate","sw.nDichr":"dichromate","sw.nAlc":"alcohol (ethanol)","sw.nO2":"oxygen","sw.nFe":"iron","sw.nCl":"chlorine","sw.st_titration":"In the school lab, purple permanganate is dripped from a burette into a solution until a pink colour stays.","sw.st_breath":"Old police breath testers used orange dichromate, which turns green when it meets alcohol.","sw.st_rust":"An iron nail rusts in damp air.","sw.st_bleach":"Factories make bleach by bubbling chlorine into cold sodium hydroxide.","sw.showsHalf":"The board shows chlorine ({ox}) reacting with itself in a base.","sw.shows":"The board shows {A} ({ox}) reacting with {B} ({red}).","sw.idea":"In <b>redox</b>, electrons move: one substance <b>loses</b> them (oxidised), the other <b>gains</b> them (reduced). Lost = gained, always. The oxidation number is a charge score that tracks this.","sw.half2":"Chlorine does both jobs: one Cl₂ gains {eo} electrons (oxidation number 0 → −1) and another loses {er} (0 → +1).","sw.gain1":"Each {ox} gains {eo} electron ({oe}: {of} → {ot}). Each {red} loses {er} ({re}: {rf} → {rt}).","sw.gainN":"Each {ox} gains {eo} electrons ({oe}: {of} → {ot}). Each {red} loses {er} ({re}: {rf} → {rt}).","sw.match11":"The numbers already match, so they react <b>1 : 1</b>.","sw.matchS":"To match, {a} × {eo} = {b} × {er} = {E} electrons. So <b>{a} {ox}</b> reacts with <b>{b} {red}</b>.","sw.match":"To match, {a} × {eo} = {b} × {er} = {E} electrons. So <b>{a} {ox}</b> react with <b>{b} {red}</b>.","sw.used":"You used {m} {mm} (millimoles: a counted amount) of {ox}.","sw.usedHalf":"For those to gain electrons, another {rm} {mm} of Cl₂ must lose them.","sw.usedCalc":"{calc} {eq} <b>{rm} {mm}</b> of {red} is used up.","sw.safeT":"Safety: lab only, with a teacher, goggles on.","sw.safeB":"Safety: dichromate is toxic; it is only used in labs and factories.","sw.safeBl":"Safety: never mix household bleach with other cleaners.","sw.try":"Try it: pick another reaction and see how the electron counts change the ratio.",
  "name":"Balancing Redox Reactions",
  "fsub":"in every redox reaction the electrons lost by the reducing agent equal the electrons gained by the oxidising agent; oxidation numbers and half-reactions make this bookkeeping visible",
  "idea":"Give every atom an oxidation number. The element whose number goes up is oxidised (it loses electrons); the one whose number goes down is reduced (it gains electrons). In the ion-electron method, write the two half-reactions, balance atoms other than O and H, then O with H₂O and H with H⁺ (in base, add OH⁻), then charge with electrons. Multiply so both halves move the same number of electrons, add them, and check atoms and charge.",
  "p.rx":"reaction (oxidising agent / reducing agent)","p.m":"oxidising agent used",
  "ex.titration":"🧪 Permanganate titration (school lab)","ex.breath":"🚓 Dichromate breath tester","ex.rust":"🔩 Rusting of iron","ex.bleach":"🏭 Making chlorine bleach",
  "v.ox":"oxidising agent","v.red":"reducing agent","v.e":"e⁻ per formula (ox · red)","v.ratio":"ratio ox : red","v.med":"medium","v.rm":"reducing agent needed",
  "med.acid":"acidic","med.base":"basic","med.neutral":"neutral, moist air",
  "t1":"In {ox}, {oe} goes from {of} to {ot}: it gains {eo} e⁻ (reduced). In {red}, {re} goes from {rf} to {rt}: it loses {er} e⁻ (oxidised).",
  "t2":"Make the electrons equal: {a} × oxidising agent and {b} × reducing agent both move {E} e⁻. So {m} mmol of oxidising agent reacts with {rm} mmol of {red} ({mg} mg).",
  "t3":"Ask: after you balance the atoms, why must the charges on both sides also match? (Electrons are not created or destroyed; every one lost by one species is picked up by another.)",
  "t4.titration":"In the school lab, purple permanganate is run from a burette into Fe²⁺ (or oxalate) solution with acid. It turns colourless as it is reduced to Mn²⁺, so the first lasting pink shows the end point: no indicator needed. Lab only, with a teacher.",
  "t4.breath":"Older breath testers used orange dichromate, which turns green Cr³⁺ when it oxidises alcohol on the breath. Modern testers use fuel cells, but the colour change is a classic redox reaction. Dichromate is toxic: lab or factory use only.",
  "t4.rust":"Rusting is slow redox: iron loses 3 electrons each, oxygen gains 2 per atom, with water as the medium. Four iron atoms balance three oxygen molecules: 12 electrons each way. Paint and zinc coatings keep oxygen and water away.",
  "t4.bleach":"Bleach is made in factories by passing chlorine into cold sodium hydroxide. Chlorine is both reduced (to Cl⁻) and oxidised (to OCl⁻): a disproportionation. Never mix household bleach with other cleaners.",
  "c.ladder":"oxidation numbers","c.gain":"gains {n} e⁻","c.lose":"loses {n} e⁻","c.steps":"ion-electron method",
  "c.s1":"oxidation half","c.s2":"reduction half","c.s3":"equalise electrons","c.s4":"add and check","c.check":"atoms ✓ charge ✓",
  "q1":"On the board: {rx}. Balance the reaction and find the reducing agent needed for {m} mmol of oxidising agent.",
  "q2":"Find the oxidation number of {e} in {f}.",
  "s2a":"sum of oxidation numbers = charge of the species (O = −2, H = +1, alkali metals = +1)",
  "q3":"In a titration, {V} mL of {c} M permanganate reacts with Fe²⁺ in acid. How much Fe²⁺ was in the flask?",
  "q4":"Balance the electrons in the half-reaction {h}. How many electrons are transferred, and are they gained or lost?",
  "s4g":"the number goes down → {n} e⁻ gained (reduction)","s4l":"the number goes up → {n} e⁻ lost (oxidation)","a.g":"gained","a.l":"lost"
 },
 es:{
   "sw.nPerm":"permanganato","sw.nFe2":"hierro({ii})","sw.nOxal":"oxalato","sw.nDichr":"dicromato","sw.nAlc":"alcohol (etanol)","sw.nO2":"oxígeno","sw.nFe":"hierro","sw.nCl":"cloro","sw.st_titration":"En el laboratorio escolar, el permanganato morado gotea de una bureta a una disolución hasta que queda un color rosa.","sw.st_breath":"Los antiguos alcoholímetros de la policía usaban dicromato naranja, que se vuelve verde al encontrar alcohol.","sw.st_rust":"Un clavo de hierro se oxida en el aire húmedo.","sw.st_bleach":"Las fábricas hacen lejía burbujeando cloro en hidróxido de sodio frío.","sw.showsHalf":"El tablero muestra cloro ({ox}) reaccionando consigo mismo en una base.","sw.shows":"El tablero muestra {A} ({ox}) reaccionando con {B} ({red}).","sw.idea":"En una reacción <b>redox</b> se mueven electrones: una sustancia los <b>pierde</b> (se oxida) y la otra los <b>gana</b> (se reduce). Perdidos = ganados, siempre. El número de oxidación es una puntuación de carga que lo registra.","sw.half2":"El cloro hace los dos papeles: un Cl₂ gana {eo} electrones (número de oxidación 0 → −1) y otro pierde {er} (0 → +1).","sw.gain1":"Cada {ox} gana {eo} electrón ({oe}: {of} → {ot}). Cada {red} pierde {er} ({re}: {rf} → {rt}).","sw.gainN":"Cada {ox} gana {eo} electrones ({oe}: {of} → {ot}). Cada {red} pierde {er} ({re}: {rf} → {rt}).","sw.match11":"Los números ya coinciden, así que reaccionan <b>1 : 1</b>.","sw.matchS":"Para igualar, {a} × {eo} = {b} × {er} = {E} electrones. Así que <b>{a} {ox}</b> reacciona con <b>{b} {red}</b>.","sw.match":"Para igualar, {a} × {eo} = {b} × {er} = {E} electrones. Así que <b>{a} {ox}</b> reaccionan con <b>{b} {red}</b>.","sw.used":"Usaste {m} {mm} (milimoles: una cantidad contada) de {ox}.","sw.usedHalf":"Para que ganen electrones, otros {rm} {mm} de Cl₂ tienen que perderlos.","sw.usedCalc":"{calc} {eq} <b>{rm} {mm}</b> de {red} se gastan.","sw.safeT":"Seguridad: solo en el laboratorio, con un profesor y con gafas de protección.","sw.safeB":"Seguridad: el dicromato es tóxico; solo se usa en laboratorios y fábricas.","sw.safeBl":"Seguridad: nunca mezcles la lejía de casa con otros limpiadores.","sw.try":"Pruébalo: elige otra reacción y mira cómo el número de electrones cambia la proporción.",
  "name":"Ajuste de reacciones redox",
  "fsub":"en toda reacción redox los electrones que pierde el reductor son los que gana el oxidante; los números de oxidación y las semirreacciones hacen visible esta contabilidad",
  "idea":"Asigna a cada átomo un número de oxidación. El elemento cuyo número sube se oxida (pierde electrones); el que baja se reduce (gana electrones). En el método ion-electrón se escriben las dos semirreacciones, se ajustan los átomos distintos de O y H, luego el O con H₂O y el H con H⁺ (en medio básico, se añade OH⁻), y la carga con electrones. Se multiplica para que ambas muevan los mismos electrones, se suman y se comprueban átomos y carga.",
  "p.rx":"reacción (oxidante / reductor)","p.m":"oxidante usado",
  "ex.titration":"🧪 Valoración con permanganato (laboratorio)","ex.breath":"🚓 Alcoholímetro de dicromato","ex.rust":"🔩 Oxidación del hierro","ex.bleach":"🏭 Fabricación de lejía",
  "v.ox":"oxidante","v.red":"reductor","v.e":"e⁻ por fórmula (ox · red)","v.ratio":"proporción ox : red","v.med":"medio","v.rm":"reductor necesario",
  "med.acid":"ácido","med.base":"básico","med.neutral":"neutro, aire húmedo",
  "t1":"En {ox}, el {oe} pasa de {of} a {ot}: gana {eo} e⁻ (se reduce). En {red}, el {re} pasa de {rf} a {rt}: pierde {er} e⁻ (se oxida).",
  "t2":"Iguala los electrones: {a} × oxidante y {b} × reductor mueven {E} e⁻ cada uno. Así, {m} mmol de oxidante reaccionan con {rm} mmol de {red} ({mg} mg).",
  "t3":"Pregunta: tras ajustar los átomos, ¿por qué también deben coincidir las cargas de ambos lados? (Los electrones no se crean ni se destruyen; cada uno que pierde una especie lo recoge otra.)",
  "t4.titration":"En el laboratorio escolar, el permanganato violeta cae desde una bureta sobre Fe²⁺ (u oxalato) con ácido. Se decolora al reducirse a Mn²⁺, así que el primer rosa persistente marca el punto final: no hace falta indicador. Solo en el laboratorio, con el profesor.",
  "t4.breath":"Los alcoholímetros antiguos usaban dicromato naranja, que pasa a Cr³⁺ verde al oxidar el alcohol del aliento. Los modernos usan pilas de combustible, pero el cambio de color es una reacción redox clásica. El dicromato es tóxico: solo en laboratorio o industria.",
  "t4.rust":"La oxidación del hierro es una redox lenta: cada hierro pierde 3 electrones y cada átomo de oxígeno gana 2, con el agua como medio. Cuatro átomos de hierro equilibran tres moléculas de oxígeno: 12 electrones en cada sentido. La pintura y el zinc mantienen lejos el oxígeno y el agua.",
  "t4.bleach":"La lejía se fabrica en la industria pasando cloro por hidróxido de sodio frío. El cloro se reduce (a Cl⁻) y se oxida (a OCl⁻) a la vez: una dismutación. Nunca mezcles la lejía de casa con otros limpiadores.",
  "c.ladder":"números de oxidación","c.gain":"gana {n} e⁻","c.lose":"pierde {n} e⁻","c.steps":"método ion-electrón",
  "c.s1":"semirreacción de oxidación","c.s2":"semirreacción de reducción","c.s3":"igualar electrones","c.s4":"sumar y comprobar","c.check":"átomos ✓ carga ✓",
  "q1":"En la pizarra: {rx}. Ajusta la reacción y halla el reductor necesario para {m} mmol de oxidante.",
  "q2":"Halla el número de oxidación del {e} en {f}.",
  "s2a":"suma de números de oxidación = carga de la especie (O = −2, H = +1, metales alcalinos = +1)",
  "q3":"En una valoración, {V} mL de permanganato {c} M reaccionan con Fe²⁺ en medio ácido. ¿Cuánto Fe²⁺ había en el matraz?",
  "q4":"Ajusta los electrones de la semirreacción {h}. ¿Cuántos electrones se transfieren y se ganan o se pierden?",
  "s4g":"el número baja → se ganan {n} e⁻ (reducción)","s4l":"el número sube → se pierden {n} e⁻ (oxidación)","a.g":"ganados","a.l":"perdidos"
 },
 hi:{
   "sw.nPerm":"परमैंगनेट","sw.nFe2":"आयरन({ii})","sw.nOxal":"ऑक्सेलेट","sw.nDichr":"डाइक्रोमेट","sw.nAlc":"अल्कोहल (एथेनॉल)","sw.nO2":"ऑक्सीजन","sw.nFe":"लोहा","sw.nCl":"क्लोरीन","sw.st_titration":"स्कूल प्रयोगशाला में बैंगनी परमैंगनेट ब्यूरेट से एक विलयन में तब तक टपकाया जाता है जब तक गुलाबी रंग टिक न जाए।","sw.st_breath":"पुलिस के पुराने साँस-परीक्षक नारंगी डाइक्रोमेट इस्तेमाल करते थे, जो अल्कोहल से मिलकर हरा हो जाता है।","sw.st_rust":"लोहे की कील नम हवा में जंग खाती है।","sw.st_bleach":"कारखाने ठंडे सोडियम हाइड्रॉक्साइड में क्लोरीन के बुलबुले छोड़कर ब्लीच बनाते हैं।","sw.showsHalf":"बोर्ड क्षार में क्लोरीन ({ox}) को अपने आप से अभिक्रिया करते दिखाता है।","sw.shows":"बोर्ड {A} ({ox}) को {B} ({red}) के साथ अभिक्रिया करते दिखाता है।","sw.idea":"<b>रेडॉक्स</b> में इलेक्ट्रॉन चलते हैं: एक पदार्थ उन्हें <b>खोता</b> है (ऑक्सीकरण), दूसरा उन्हें <b>लेता</b> है (अपचयन)। खोए = लिए, हमेशा। ऑक्सीकरण संख्या एक आवेश अंक है जो इसका हिसाब रखता है।","sw.half2":"क्लोरीन दोनों काम करता है: एक Cl₂ {eo} इलेक्ट्रॉन लेता है (ऑक्सीकरण संख्या 0 → −1) और दूसरा {er} खोता है (0 → +1)।","sw.gain1":"हर {ox} {eo} इलेक्ट्रॉन लेता है ({oe}: {of} → {ot})। हर {red} {er} खोता है ({re}: {rf} → {rt})।","sw.gainN":"हर {ox} {eo} इलेक्ट्रॉन लेता है ({oe}: {of} → {ot})। हर {red} {er} खोता है ({re}: {rf} → {rt})।","sw.match11":"संख्याएँ पहले से मेल खाती हैं, इसलिए वे <b>1 : 1</b> में अभिक्रिया करते हैं।","sw.matchS":"मेल के लिए {a} × {eo} = {b} × {er} = {E} इलेक्ट्रॉन। तो <b>{a} {ox}</b>, <b>{b} {red}</b> के साथ अभिक्रिया करता है।","sw.match":"मेल के लिए {a} × {eo} = {b} × {er} = {E} इलेक्ट्रॉन। तो <b>{a} {ox}</b>, <b>{b} {red}</b> के साथ अभिक्रिया करते हैं।","sw.used":"तुमने {ox} के {m} {mm} (मिलीमोल: गिनी हुई मात्रा) इस्तेमाल किए।","sw.usedHalf":"उनके इलेक्ट्रॉन लेने के लिए Cl₂ के और {rm} {mm} को उन्हें खोना होगा।","sw.usedCalc":"{calc} {eq} <b>{rm} {mm}</b> {red} खर्च होता है।","sw.safeT":"सुरक्षा: केवल प्रयोगशाला में, शिक्षक के साथ, चश्मा पहनकर।","sw.safeB":"सुरक्षा: डाइक्रोमेट ज़हरीला है; यह केवल प्रयोगशालाओं और कारखानों में इस्तेमाल होता है।","sw.safeBl":"सुरक्षा: घरेलू ब्लीच को कभी दूसरे क्लीनर के साथ मत मिलाओ।","sw.try":"करके देखो: कोई दूसरी अभिक्रिया चुनो और देखो कि इलेक्ट्रॉन की गिनती अनुपात को कैसे बदलती है।",
  "name":"रेडॉक्स अभिक्रियाओं का संतुलन",
  "fsub":"हर रेडॉक्स अभिक्रिया में अपचायक द्वारा खोए इलेक्ट्रॉन ऑक्सीकारक द्वारा लिए इलेक्ट्रॉनों के बराबर होते हैं; ऑक्सीकरण संख्या और अर्ध-अभिक्रियाएँ यह हिसाब दिखाती हैं",
  "idea":"हर परमाणु को ऑक्सीकरण संख्या दीजिए। जिस तत्व की संख्या बढ़ती है उसका ऑक्सीकरण होता है (वह इलेक्ट्रॉन खोता है); जिसकी घटती है उसका अपचयन होता है (वह इलेक्ट्रॉन लेता है)। आयन-इलेक्ट्रॉन विधि में दोनों अर्ध-अभिक्रियाएँ लिखिए, O और H के अलावा परमाणु संतुलित कीजिए, फिर O को H₂O से और H को H⁺ से (क्षारीय माध्यम में OH⁻ जोड़िए), फिर आवेश को इलेक्ट्रॉनों से। गुणा कीजिए ताकि दोनों में समान इलेक्ट्रॉन हों, जोड़िए, और परमाणु व आवेश जाँचिए।",
  "p.rx":"अभिक्रिया (ऑक्सीकारक / अपचायक)","p.m":"प्रयुक्त ऑक्सीकारक",
  "ex.titration":"🧪 परमैंगनेट अनुमापन (विद्यालय प्रयोगशाला)","ex.breath":"🚓 डाइक्रोमेट श्वास परीक्षक","ex.rust":"🔩 लोहे पर जंग","ex.bleach":"🏭 क्लोरीन ब्लीच बनाना",
  "v.ox":"ऑक्सीकारक","v.red":"अपचायक","v.e":"प्रति सूत्र e⁻ (ऑक्सी · अप)","v.ratio":"अनुपात ऑक्सी : अप","v.med":"माध्यम","v.rm":"आवश्यक अपचायक",
  "med.acid":"अम्लीय","med.base":"क्षारीय","med.neutral":"उदासीन, नम वायु",
  "t1":"{ox} में {oe} {of} से {ot} होता है: वह {eo} e⁻ लेता है (अपचयन)। {red} में {re} {rf} से {rt} होता है: वह {er} e⁻ खोता है (ऑक्सीकरण)।",
  "t2":"इलेक्ट्रॉन बराबर कीजिए: {a} × ऑक्सीकारक और {b} × अपचायक, दोनों {E} e⁻ स्थानांतरित करते हैं। इसलिए {m} mmol ऑक्सीकारक {rm} mmol {red} ({mg} mg) से अभिक्रिया करता है।",
  "t3":"पूछिए: परमाणु संतुलित करने के बाद दोनों ओर के आवेश भी बराबर क्यों होने चाहिए? (इलेक्ट्रॉन न बनते हैं न नष्ट होते हैं; एक स्पीशीज़ जो खोती है, दूसरी उसे लेती है।)",
  "t4.titration":"विद्यालय प्रयोगशाला में बैंगनी परमैंगनेट ब्यूरेट से अम्लीय Fe²⁺ (या ऑक्सैलेट) विलयन में डाला जाता है। Mn²⁺ में अपचयित होकर वह रंगहीन हो जाता है, इसलिए पहला स्थायी गुलाबी रंग अंत बिंदु बताता है: सूचक की ज़रूरत नहीं। केवल प्रयोगशाला में, शिक्षक के साथ।",
  "t4.breath":"पुराने श्वास परीक्षकों में नारंगी डाइक्रोमेट होता था, जो साँस की शराब का ऑक्सीकरण करते हुए हरे Cr³⁺ में बदलता है। आधुनिक परीक्षक ईंधन सेल इस्तेमाल करते हैं, पर यह रंग परिवर्तन एक क्लासिक रेडॉक्स अभिक्रिया है। डाइक्रोमेट विषैला है: केवल प्रयोगशाला या उद्योग में।",
  "t4.rust":"जंग लगना धीमी रेडॉक्स अभिक्रिया है: हर लोहा परमाणु 3 इलेक्ट्रॉन खोता है, हर ऑक्सीजन परमाणु 2 लेता है, जल माध्यम है। चार लोहा परमाणु तीन ऑक्सीजन अणुओं को संतुलित करते हैं: दोनों ओर 12 इलेक्ट्रॉन। पेंट और जस्ते की परत ऑक्सीजन व पानी को दूर रखती है।",
  "t4.bleach":"ब्लीच कारख़ानों में ठंडे सोडियम हाइड्रॉक्साइड में क्लोरीन प्रवाहित करके बनता है। क्लोरीन का अपचयन (Cl⁻) और ऑक्सीकरण (OCl⁻) साथ-साथ होता है: असमानुपातन। घरेलू ब्लीच को कभी दूसरे क्लीनर के साथ न मिलाएँ।",
  "c.ladder":"ऑक्सीकरण संख्याएँ","c.gain":"{n} e⁻ लेता है","c.lose":"{n} e⁻ खोता है","c.steps":"आयन-इलेक्ट्रॉन विधि",
  "c.s1":"ऑक्सीकरण अर्ध-अभिक्रिया","c.s2":"अपचयन अर्ध-अभिक्रिया","c.s3":"इलेक्ट्रॉन बराबर करें","c.s4":"जोड़ें और जाँचें","c.check":"परमाणु ✓ आवेश ✓",
  "q1":"बोर्ड पर: {rx}। अभिक्रिया संतुलित कीजिए और {m} mmol ऑक्सीकारक के लिए आवश्यक अपचायक ज्ञात कीजिए।",
  "q2":"{f} में {e} की ऑक्सीकरण संख्या ज्ञात कीजिए।",
  "s2a":"ऑक्सीकरण संख्याओं का योग = स्पीशीज़ का आवेश (O = −2, H = +1, क्षार धातु = +1)",
  "q3":"एक अनुमापन में {c} M परमैंगनेट के {V} mL अम्लीय माध्यम में Fe²⁺ से अभिक्रिया करते हैं। फ्लास्क में कितना Fe²⁺ था?",
  "q4":"अर्ध-अभिक्रिया {h} में इलेक्ट्रॉन संतुलित कीजिए। कितने इलेक्ट्रॉन स्थानांतरित होते हैं, और वे लिए जाते हैं या खोए जाते हैं?",
  "s4g":"संख्या घटती है → {n} e⁻ लिए (अपचयन)","s4l":"संख्या बढ़ती है → {n} e⁻ खोए (ऑक्सीकरण)","a.g":"लिए","a.l":"खोए"
 },
 te:{
   "sw.nPerm":"పర్మాంగనేట్","sw.nFe2":"ఐరన్({ii})","sw.nOxal":"ఆక్సలేట్","sw.nDichr":"డైక్రోమేట్","sw.nAlc":"ఆల్కహాల్ (ఇథనాల్)","sw.nO2":"ఆక్సిజన్","sw.nFe":"ఇనుము","sw.nCl":"క్లోరిన్","sw.st_titration":"పాఠశాల ప్రయోగశాలలో ఊదా రంగు పర్మాంగనేట్‌ను బ్యూరెట్ నుంచి ద్రావణంలోకి గులాబీ రంగు నిలిచే వరకు చుక్కలుగా వేస్తారు.","sw.st_breath":"పాత పోలీసు శ్వాస పరీక్షకాలు నారింజ రంగు డైక్రోమేట్ వాడేవి, అది ఆల్కహాల్ తగిలితే ఆకుపచ్చగా మారుతుంది.","sw.st_rust":"తడి గాలిలో ఇనుప మేకు తుప్పు పడుతుంది.","sw.st_bleach":"కర్మాగారాలు చల్లని సోడియం హైడ్రాక్సైడ్‌లోకి క్లోరిన్ బుడగలు పంపి బ్లీచ్ తయారు చేస్తాయి.","sw.showsHalf":"క్షారంలో క్లోరిన్ ({ox}) తనతో తానే చర్య జరపడాన్ని బోర్డు చూపిస్తుంది.","sw.shows":"{A} ({ox}), {B} ({red}) తో చర్య జరపడాన్ని బోర్డు చూపిస్తుంది.","sw.idea":"<b>రెడాక్స్</b> లో ఎలక్ట్రాన్లు కదులుతాయి: ఒక పదార్థం వాటిని <b>కోల్పోతుంది</b> (ఆక్సీకరణం), మరొకటి వాటిని <b>పొందుతుంది</b> (క్షయకరణం). కోల్పోయినవి = పొందినవి, ఎప్పుడూ. ఆక్సీకరణ సంఖ్య దీన్ని లెక్కించే ఆవేశ స్కోరు.","sw.half2":"క్లోరిన్ రెండు పనులూ చేస్తుంది: ఒక Cl₂ {eo} ఎలక్ట్రాన్లు పొందుతుంది (ఆక్సీకరణ సంఖ్య 0 → −1), మరొకటి {er} కోల్పోతుంది (0 → +1).","sw.gain1":"ప్రతి {ox} {eo} ఎలక్ట్రాన్ పొందుతుంది ({oe}: {of} → {ot}). ప్రతి {red} {er} కోల్పోతుంది ({re}: {rf} → {rt}).","sw.gainN":"ప్రతి {ox} {eo} ఎలక్ట్రాన్లు పొందుతుంది ({oe}: {of} → {ot}). ప్రతి {red} {er} కోల్పోతుంది ({re}: {rf} → {rt}).","sw.match11":"సంఖ్యలు ఇప్పటికే సరిపోతాయి, కాబట్టి అవి <b>1 : 1</b> లో చర్య జరుపుతాయి.","sw.matchS":"సరిపోవడానికి {a} × {eo} = {b} × {er} = {E} ఎలక్ట్రాన్లు. కాబట్టి <b>{a} {ox}</b>, <b>{b} {red}</b> తో చర్య జరుపుతుంది.","sw.match":"సరిపోవడానికి {a} × {eo} = {b} × {er} = {E} ఎలక్ట్రాన్లు. కాబట్టి <b>{a} {ox}</b>, <b>{b} {red}</b> తో చర్య జరుపుతాయి.","sw.used":"నువ్వు {m} {mm} (మిల్లీమోల్‌లు: లెక్కించిన పరిమాణం) {ox} వాడావు.","sw.usedHalf":"అవి ఎలక్ట్రాన్లు పొందాలంటే, మరో {rm} {mm} Cl₂ వాటిని కోల్పోవాలి.","sw.usedCalc":"{calc} {eq} <b>{rm} {mm}</b> {red} ఖర్చవుతుంది.","sw.safeT":"భద్రత: ప్రయోగశాలలో మాత్రమే, ఉపాధ్యాయులతో, కళ్లద్దాలు పెట్టుకుని.","sw.safeB":"భద్రత: డైక్రోమేట్ విషపూరితం; దాన్ని ప్రయోగశాలలు, కర్మాగారాల్లో మాత్రమే వాడతారు.","sw.safeBl":"భద్రత: ఇంటి బ్లీచ్‌ను ఎప్పుడూ ఇతర శుభ్రపరిచే ద్రవాలతో కలపవద్దు.","sw.try":"ప్రయత్నించు: మరో చర్యను ఎంచుకుని, ఎలక్ట్రాన్ల లెక్క నిష్పత్తిని ఎలా మారుస్తుందో చూడు.",
  "name":"రెడాక్స్ చర్యలను తుల్యం చేయడం",
  "fsub":"ప్రతి రెడాక్స్ చర్యలో క్షయకారి కోల్పోయిన ఎలక్ట్రాన్లు ఆక్సీకారి పొందిన ఎలక్ట్రాన్లకు సమానం; ఆక్సీకరణ సంఖ్యలు, అర్ధ చర్యలు ఈ లెక్కను చూపుతాయి",
  "idea":"ప్రతి పరమాణువుకు ఆక్సీకరణ సంఖ్య ఇవ్వండి. సంఖ్య పెరిగే మూలకం ఆక్సీకరణం చెందుతుంది (ఎలక్ట్రాన్లు కోల్పోతుంది); తగ్గేది క్షయకరణం చెందుతుంది (ఎలక్ట్రాన్లు పొందుతుంది). అయాన్-ఎలక్ట్రాన్ పద్ధతిలో రెండు అర్ధ చర్యలు రాసి, O, H కాని పరమాణువులను తుల్యం చేయండి, తర్వాత O ని H₂O తో, H ని H⁺ తో (క్షార మాధ్యమంలో OH⁻ చేర్చండి), తర్వాత ఆవేశాన్ని ఎలక్ట్రాన్లతో. రెండింటిలో ఒకే సంఖ్యలో ఎలక్ట్రాన్లు ఉండేలా గుణించి, కూడి, పరమాణువులు, ఆవేశం సరిచూడండి.",
  "p.rx":"చర్య (ఆక్సీకారి / క్షయకారి)","p.m":"వాడిన ఆక్సీకారి",
  "ex.titration":"🧪 పర్మాంగనేట్ టైట్రేషన్ (పాఠశాల ప్రయోగశాల)","ex.breath":"🚓 డైక్రోమేట్ శ్వాస పరీక్షకం","ex.rust":"🔩 ఇనుము తుప్పు పట్టడం","ex.bleach":"🏭 క్లోరిన్ బ్లీచ్ తయారీ",
  "v.ox":"ఆక్సీకారి","v.red":"క్షయకారి","v.e":"ఒక్కో ఫార్ములాకు e⁻ (ఆక్సీ · క్షయ)","v.ratio":"నిష్పత్తి ఆక్సీ : క్షయ","v.med":"మాధ్యమం","v.rm":"కావలసిన క్షయకారి",
  "med.acid":"ఆమ్ల","med.base":"క్షార","med.neutral":"తటస్థ, తేమ గాలి",
  "t1":"{ox} లో {oe} {of} నుండి {ot} కి మారుతుంది: {eo} e⁻ పొందుతుంది (క్షయకరణం). {red} లో {re} {rf} నుండి {rt} కి మారుతుంది: {er} e⁻ కోల్పోతుంది (ఆక్సీకరణం).",
  "t2":"ఎలక్ట్రాన్లను సమానం చేయండి: {a} × ఆక్సీకారి, {b} × క్షయకారి రెండూ {E} e⁻ బదిలీ చేస్తాయి. కాబట్టి {m} mmol ఆక్సీకారి {rm} mmol {red} ({mg} mg) తో చర్య జరుపుతుంది.",
  "t3":"అడగండి: పరమాణువులను తుల్యం చేశాక రెండు వైపుల ఆవేశాలు కూడా ఎందుకు సమానం కావాలి? (ఎలక్ట్రాన్లు సృష్టించబడవు, నశించవు; ఒక జాతి కోల్పోయిన ప్రతి ఎలక్ట్రాన్‌ను మరొకటి తీసుకుంటుంది.)",
  "t4.titration":"పాఠశాల ప్రయోగశాలలో ఊదా పర్మాంగనేట్‌ను బ్యూరెట్ నుండి ఆమ్ల Fe²⁺ (లేదా ఆక్సలేట్) ద్రావణంలోకి వదులుతారు. Mn²⁺ గా క్షయకరణం చెంది అది రంగు కోల్పోతుంది, కాబట్టి మొదటి స్థిర గులాబీ రంగు అంత్య బిందువు: సూచిక అవసరం లేదు. ప్రయోగశాలలో, ఉపాధ్యాయుడితో మాత్రమే.",
  "t4.breath":"పాత శ్వాస పరీక్షకాలు నారింజ డైక్రోమేట్ వాడేవి; శ్వాసలోని మద్యాన్ని ఆక్సీకరించి అది ఆకుపచ్చ Cr³⁺ గా మారుతుంది. ఆధునిక పరీక్షకాలు ఇంధన ఘటాలను వాడతాయి, కానీ ఈ రంగు మార్పు ఒక ప్రసిద్ధ రెడాక్స్ చర్య. డైక్రోమేట్ విషపూరితం: ప్రయోగశాల లేదా పరిశ్రమలో మాత్రమే.",
  "t4.rust":"తుప్పు పట్టడం నెమ్మదైన రెడాక్స్: ప్రతి ఇనుప పరమాణువు 3 ఎలక్ట్రాన్లు కోల్పోతుంది, ప్రతి ఆక్సిజన్ పరమాణువు 2 పొందుతుంది, నీరు మాధ్యమం. నాలుగు ఇనుప పరమాణువులు మూడు ఆక్సిజన్ అణువులతో తుల్యం: ఇరువైపులా 12 ఎలక్ట్రాన్లు. రంగు, జింక్ పూత ఆక్సిజన్, నీటిని దూరంగా ఉంచుతాయి.",
  "t4.bleach":"బ్లీచ్‌ను కర్మాగారాల్లో చల్లని సోడియం హైడ్రాక్సైడ్‌లోకి క్లోరిన్ పంపి తయారుచేస్తారు. క్లోరిన్ ఒకేసారి క్షయకరణం (Cl⁻) మరియు ఆక్సీకరణం (OCl⁻) చెందుతుంది: అననుపాతీకరణం. ఇంట్లోని బ్లీచ్‌ను ఎప్పుడూ ఇతర క్లీనర్లతో కలపవద్దు.",
  "c.ladder":"ఆక్సీకరణ సంఖ్యలు","c.gain":"{n} e⁻ పొందుతుంది","c.lose":"{n} e⁻ కోల్పోతుంది","c.steps":"అయాన్-ఎలక్ట్రాన్ పద్ధతి",
  "c.s1":"ఆక్సీకరణ అర్ధ చర్య","c.s2":"క్షయకరణ అర్ధ చర్య","c.s3":"ఎలక్ట్రాన్లు సమానం చేయి","c.s4":"కూడి సరిచూడు","c.check":"పరమాణువులు ✓ ఆవేశం ✓",
  "q1":"బోర్డుపై: {rx}. చర్యను తుల్యం చేసి, {m} mmol ఆక్సీకారికి కావలసిన క్షయకారిని కనుగొనండి.",
  "q2":"{f} లో {e} ఆక్సీకరణ సంఖ్య కనుగొనండి.",
  "s2a":"ఆక్సీకరణ సంఖ్యల మొత్తం = జాతి ఆవేశం (O = −2, H = +1, క్షార లోహాలు = +1)",
  "q3":"ఒక టైట్రేషన్‌లో {c} M పర్మాంగనేట్ {V} mL ఆమ్ల మాధ్యమంలో Fe²⁺ తో చర్య జరిపింది. ఫ్లాస్క్‌లో ఎంత Fe²⁺ ఉంది?",
  "q4":"అర్ధ చర్య {h} లో ఎలక్ట్రాన్లను తుల్యం చేయండి. ఎన్ని ఎలక్ట్రాన్లు బదిలీ అవుతాయి, పొందినవా కోల్పోయినవా?",
  "s4g":"సంఖ్య తగ్గుతుంది → {n} e⁻ పొందింది (క్షయకరణం)","s4l":"సంఖ్య పెరుగుతుంది → {n} e⁻ కోల్పోయింది (ఆక్సీకరణం)","a.g":"పొందినవి","a.l":"కోల్పోయినవి"
 },
 ta:{
   "sw.nPerm":"பெர்மாங்கனேட்","sw.nFe2":"இரும்பு({ii})","sw.nOxal":"ஆக்சலேட்","sw.nDichr":"டைக்குரோமேட்","sw.nAlc":"ஆல்கஹால் (எத்தனால்)","sw.nO2":"ஆக்சிஜன்","sw.nFe":"இரும்பு","sw.nCl":"குளோரின்","sw.st_titration":"பள்ளி ஆய்வகத்தில் ஊதா நிறப் பெர்மாங்கனேட் ஒரு பியூரெட்டிலிருந்து கரைசலில் இளஞ்சிவப்பு நிறம் நிலைக்கும் வரை சொட்டப்படுகிறது.","sw.st_breath":"பழைய காவல்துறை மூச்சுச் சோதனைக் கருவிகள் ஆரஞ்சு நிற டைக்குரோமேட்டைப் பயன்படுத்தின; அது ஆல்கஹாலைச் சந்தித்தால் பச்சையாக மாறும்.","sw.st_rust":"ஈரக் காற்றில் இரும்பு ஆணி துருப்பிடிக்கிறது.","sw.st_bleach":"தொழிற்சாலைகள் குளிர்ந்த சோடியம் ஹைட்ராக்சைடில் குளோரினைக் குமிழ்களாகச் செலுத்தி வெளுப்பான் தயாரிக்கின்றன.","sw.showsHalf":"காரத்தில் குளோரின் ({ox}) தன்னுடனே வினைபுரிவதைப் பலகை காட்டுகிறது.","sw.shows":"{A} ({ox}), {B} ({red}) உடன் வினைபுரிவதைப் பலகை காட்டுகிறது.","sw.idea":"<b>ஆக்சிஜனேற்ற-ஒடுக்கத்தில்</b> எலக்ட்ரான்கள் நகர்கின்றன: ஒரு பொருள் அவற்றை <b>இழக்கிறது</b> (ஆக்சிஜனேற்றம்), மற்றது அவற்றைப் <b>பெறுகிறது</b> (ஒடுக்கம்). இழந்தவை = பெற்றவை, எப்போதும். ஆக்சிஜனேற்ற எண் இதைக் கணக்கிடும் மின்னூட்ட மதிப்பெண்.","sw.half2":"குளோரின் இரண்டு வேலைகளையும் செய்கிறது: ஒரு Cl₂ {eo} எலக்ட்ரான்களைப் பெறுகிறது (ஆக்சிஜனேற்ற எண் 0 → −1), மற்றொன்று {er} இழக்கிறது (0 → +1).","sw.gain1":"ஒவ்வொரு {ox} உம் {eo} எலக்ட்ரானைப் பெறுகிறது ({oe}: {of} → {ot}). ஒவ்வொரு {red} உம் {er} இழக்கிறது ({re}: {rf} → {rt}).","sw.gainN":"ஒவ்வொரு {ox} உம் {eo} எலக்ட்ரான்களைப் பெறுகிறது ({oe}: {of} → {ot}). ஒவ்வொரு {red} உம் {er} இழக்கிறது ({re}: {rf} → {rt}).","sw.match11":"எண்கள் ஏற்கனவே பொருந்துகின்றன, எனவே அவை <b>1 : 1</b> இல் வினைபுரிகின்றன.","sw.matchS":"பொருந்த, {a} × {eo} = {b} × {er} = {E} எலக்ட்ரான்கள். எனவே <b>{a} {ox}</b>, <b>{b} {red}</b> உடன் வினைபுரிகிறது.","sw.match":"பொருந்த, {a} × {eo} = {b} × {er} = {E} எலக்ட்ரான்கள். எனவே <b>{a} {ox}</b>, <b>{b} {red}</b> உடன் வினைபுரிகின்றன.","sw.used":"நீ {m} {mm} (மில்லிமோல்: எண்ணப்பட்ட அளவு) {ox} பயன்படுத்தினாய்.","sw.usedHalf":"அவை எலக்ட்ரான்களைப் பெற, இன்னும் {rm} {mm} Cl₂ அவற்றை இழக்க வேண்டும்.","sw.usedCalc":"{calc} {eq} <b>{rm} {mm}</b> {red} செலவாகிறது.","sw.safeT":"பாதுகாப்பு: ஆய்வகத்தில் மட்டும், ஆசிரியருடன், பாதுகாப்புக் கண்ணாடி அணிந்து.","sw.safeB":"பாதுகாப்பு: டைக்குரோமேட் நச்சு; அது ஆய்வகங்களிலும் தொழிற்சாலைகளிலும் மட்டுமே பயன்படுகிறது.","sw.safeBl":"பாதுகாப்பு: வீட்டு வெளுப்பானை ஒருபோதும் மற்ற சுத்திகரிப்பான்களுடன் கலக்காதே.","sw.try":"செய்து பார்: வேறொரு வினையைத் தேர்ந்தெடுத்து, எலக்ட்ரான் எண்ணிக்கை விகிதத்தை எப்படி மாற்றுகிறது எனப் பார்.",
  "name":"ஆக்சிஜனேற்ற-ஒடுக்க வினைகளைச் சமன்செய்தல்",
  "fsub":"ஒவ்வொரு ஆக்சிஜனேற்ற-ஒடுக்க வினையிலும் ஒடுக்கி இழக்கும் எலக்ட்ரான்கள் ஆக்சிஜனேற்றி பெறும் எலக்ட்ரான்களுக்குச் சமம்; ஆக்சிஜனேற்ற எண்களும் அரை வினைகளும் இந்தக் கணக்கைக் காட்டுகின்றன",
  "idea":"ஒவ்வொரு அணுவுக்கும் ஆக்சிஜனேற்ற எண் கொடுங்கள். எண் கூடும் தனிமம் ஆக்சிஜனேற்றம் அடைகிறது (எலக்ட்ரான்களை இழக்கிறது); குறையும் தனிமம் ஒடுக்கம் அடைகிறது (எலக்ட்ரான்களைப் பெறுகிறது). அயனி-எலக்ட்ரான் முறையில் இரு அரை வினைகளை எழுதி, O, H அல்லாத அணுக்களைச் சமன்செய்து, பின் O ஐ H₂O ஆலும் H ஐ H⁺ ஆலும் (காரத்தில் OH⁻ சேர்த்து), பின் மின்சுமையை எலக்ட்ரான்களாலும் சமன்செய்யுங்கள். இரண்டிலும் சம எலக்ட்ரான்கள் வரும்படி பெருக்கி, கூட்டி, அணுக்களையும் மின்சுமையையும் சரிபாருங்கள்.",
  "p.rx":"வினை (ஆக்சிஜனேற்றி / ஒடுக்கி)","p.m":"பயன்பட்ட ஆக்சிஜனேற்றி",
  "ex.titration":"🧪 பெர்மாங்கனேட் தரம்பார்த்தல் (பள்ளி ஆய்வகம்)","ex.breath":"🚓 டைகுரோமேட் மூச்சுச் சோதனைக் கருவி","ex.rust":"🔩 இரும்பு துருப்பிடித்தல்","ex.bleach":"🏭 குளோரின் வெளுப்பான் தயாரிப்பு",
  "v.ox":"ஆக்சிஜனேற்றி","v.red":"ஒடுக்கி","v.e":"ஒரு வாய்ப்பாட்டுக்கு e⁻ (ஆக் · ஒடு)","v.ratio":"விகிதம் ஆக் : ஒடு","v.med":"ஊடகம்","v.rm":"தேவையான ஒடுக்கி",
  "med.acid":"அமில","med.base":"கார","med.neutral":"நடுநிலை, ஈரக் காற்று",
  "t1":"{ox} இல் {oe} {of} இலிருந்து {ot} ஆகிறது: {eo} e⁻ பெறுகிறது (ஒடுக்கம்). {red} இல் {re} {rf} இலிருந்து {rt} ஆகிறது: {er} e⁻ இழக்கிறது (ஆக்சிஜனேற்றம்).",
  "t2":"எலக்ட்ரான்களைச் சமமாக்குங்கள்: {a} × ஆக்சிஜனேற்றியும் {b} × ஒடுக்கியும் தலா {E} e⁻ நகர்த்துகின்றன. எனவே {m} mmol ஆக்சிஜனேற்றி {rm} mmol {red} ({mg} mg) உடன் வினைபுரிகிறது.",
  "t3":"கேளுங்கள்: அணுக்களைச் சமன்செய்த பின் இரு பக்க மின்சுமைகளும் ஏன் சமமாக வேண்டும்? (எலக்ட்ரான்கள் உருவாவதுமில்லை, அழிவதுமில்லை; ஒன்று இழப்பதை மற்றொன்று பெறுகிறது.)",
  "t4.titration":"பள்ளி ஆய்வகத்தில் ஊதா பெர்மாங்கனேட் அளவியிலிருந்து அமில Fe²⁺ (அல்லது ஆக்சலேட்) கரைசலில் விடப்படுகிறது. Mn²⁺ ஆக ஒடுங்கும்போது நிறமிழக்கிறது; எனவே முதல் நிலைத்த இளஞ்சிவப்பு முடிவுப் புள்ளியைக் காட்டுகிறது: நிறங்காட்டி தேவையில்லை. ஆய்வகத்தில், ஆசிரியருடன் மட்டும்.",
  "t4.breath":"பழைய மூச்சுச் சோதனைக் கருவிகள் ஆரஞ்சு டைகுரோமேட்டைப் பயன்படுத்தின; மூச்சிலுள்ள ஆல்கஹாலை ஆக்சிஜனேற்றி அது பச்சை Cr³⁺ ஆகிறது. நவீன கருவிகள் எரிபொருள் மின்கலங்களைப் பயன்படுத்துகின்றன, ஆனால் இந்த நிற மாற்றம் ஒரு புகழ்பெற்ற ஆக்சிஜனேற்ற-ஒடுக்க வினை. டைகுரோமேட் நச்சு: ஆய்வகம் அல்லது தொழிற்சாலையில் மட்டும்.",
  "t4.rust":"துருப்பிடித்தல் மெதுவான ஆக்சிஜனேற்ற-ஒடுக்க வினை: ஒவ்வொரு இரும்பு அணுவும் 3 எலக்ட்ரான்களை இழக்கிறது, ஒவ்வொரு ஆக்சிஜன் அணுவும் 2 பெறுகிறது, நீர் ஊடகம். நான்கு இரும்பு அணுக்கள் மூன்று ஆக்சிஜன் மூலக்கூறுகளைச் சமன்செய்கின்றன: இருபுறமும் 12 எலக்ட்ரான்கள். வண்ணப்பூச்சும் துத்தநாகப் பூச்சும் ஆக்சிஜனையும் நீரையும் விலக்கி வைக்கின்றன.",
  "t4.bleach":"வெளுப்பான் தொழிற்சாலைகளில் குளிர்ந்த சோடியம் ஹைட்ராக்சைடில் குளோரினைச் செலுத்தித் தயாரிக்கப்படுகிறது. குளோரின் ஒரே நேரத்தில் ஒடுக்கமும் (Cl⁻) ஆக்சிஜனேற்றமும் (OCl⁻) அடைகிறது: விகிதச்சமமின்மை வினை. வீட்டு வெளுப்பானை வேறு சுத்திகரிப்பான்களுடன் ஒருபோதும் கலக்காதீர்கள்.",
  "c.ladder":"ஆக்சிஜனேற்ற எண்கள்","c.gain":"{n} e⁻ பெறுகிறது","c.lose":"{n} e⁻ இழக்கிறது","c.steps":"அயனி-எலக்ட்ரான் முறை",
  "c.s1":"ஆக்சிஜனேற்ற அரை வினை","c.s2":"ஒடுக்க அரை வினை","c.s3":"எலக்ட்ரான்களைச் சமமாக்கு","c.s4":"கூட்டிச் சரிபார்","c.check":"அணுக்கள் ✓ மின்சுமை ✓",
  "q1":"பலகையில்: {rx}. வினையைச் சமன்செய்து, {m} mmol ஆக்சிஜனேற்றிக்குத் தேவையான ஒடுக்கியைக் காண்க.",
  "q2":"{f} இல் {e} இன் ஆக்சிஜனேற்ற எண்ணைக் காண்க.",
  "s2a":"ஆக்சிஜனேற்ற எண்களின் கூடுதல் = அந்தத் துகளின் மின்சுமை (O = −2, H = +1, கார உலோகங்கள் = +1)",
  "q3":"ஒரு தரம்பார்த்தலில் {c} M பெர்மாங்கனேட் {V} mL அமில ஊடகத்தில் Fe²⁺ உடன் வினைபுரிகிறது. குடுவையில் எவ்வளவு Fe²⁺ இருந்தது?",
  "q4":"அரை வினை {h} இல் எலக்ட்ரான்களைச் சமன்செய்க. எத்தனை எலக்ட்ரான்கள் மாற்றப்படுகின்றன, அவை பெறப்படுகின்றனவா இழக்கப்படுகின்றனவா?",
  "s4g":"எண் குறைகிறது → {n} e⁻ பெறப்பட்டது (ஒடுக்கம்)","s4l":"எண் கூடுகிறது → {n} e⁻ இழக்கப்பட்டது (ஆக்சிஜனேற்றம்)","a.g":"பெறப்பட்டவை","a.l":"இழக்கப்பட்டவை"
 },
 kn:{
   "sw.nPerm":"ಪರ್ಮಾಂಗನೇಟ್","sw.nFe2":"ಕಬ್ಬಿಣ({ii})","sw.nOxal":"ಆಕ್ಸಲೇಟ್","sw.nDichr":"ಡೈಕ್ರೋಮೇಟ್","sw.nAlc":"ಆಲ್ಕೋಹಾಲ್ (ಎಥನಾಲ್)","sw.nO2":"ಆಮ್ಲಜನಕ","sw.nFe":"ಕಬ್ಬಿಣ","sw.nCl":"ಕ್ಲೋರಿನ್","sw.st_titration":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ನೇರಳೆ ಪರ್ಮಾಂಗನೇಟ್ ಅನ್ನು ಬ್ಯೂರೆಟ್‌ನಿಂದ ದ್ರಾವಣಕ್ಕೆ ಗುಲಾಬಿ ಬಣ್ಣ ಉಳಿಯುವವರೆಗೆ ತೊಟ್ಟಿಕ್ಕಿಸಲಾಗುತ್ತದೆ.","sw.st_breath":"ಹಳೆಯ ಪೊಲೀಸ್ ಉಸಿರು ಪರೀಕ್ಷಕಗಳು ಕಿತ್ತಳೆ ಡೈಕ್ರೋಮೇಟ್ ಬಳಸುತ್ತಿದ್ದವು, ಅದು ಆಲ್ಕೋಹಾಲ್ ಸಿಕ್ಕಾಗ ಹಸಿರಾಗುತ್ತದೆ.","sw.st_rust":"ತೇವದ ಗಾಳಿಯಲ್ಲಿ ಕಬ್ಬಿಣದ ಮೊಳೆ ತುಕ್ಕು ಹಿಡಿಯುತ್ತದೆ.","sw.st_bleach":"ಕಾರ್ಖಾನೆಗಳು ತಣ್ಣನೆಯ ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್‌ಗೆ ಕ್ಲೋರಿನ್ ಗುಳ್ಳೆಗಳನ್ನು ಹಾಯಿಸಿ ಬ್ಲೀಚ್ ತಯಾರಿಸುತ್ತವೆ.","sw.showsHalf":"ಕ್ಷಾರದಲ್ಲಿ ಕ್ಲೋರಿನ್ ({ox}) ತನ್ನೊಂದಿಗೇ ಕ್ರಿಯೆ ನಡೆಸುವುದನ್ನು ಫಲಕ ತೋರಿಸುತ್ತದೆ.","sw.shows":"{A} ({ox}), {B} ({red}) ಜೊತೆ ಕ್ರಿಯೆ ನಡೆಸುವುದನ್ನು ಫಲಕ ತೋರಿಸುತ್ತದೆ.","sw.idea":"<b>ರೆಡಾಕ್ಸ್</b> ನಲ್ಲಿ ಇಲೆಕ್ಟ್ರಾನುಗಳು ಚಲಿಸುತ್ತವೆ: ಒಂದು ವಸ್ತು ಅವನ್ನು <b>ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ</b> (ಉತ್ಕರ್ಷಣ), ಇನ್ನೊಂದು ಅವನ್ನು <b>ಪಡೆಯುತ್ತದೆ</b> (ಅಪಕರ್ಷಣ). ಕಳೆದದ್ದು = ಪಡೆದದ್ದು, ಯಾವಾಗಲೂ. ಉತ್ಕರ್ಷಣ ಸಂಖ್ಯೆ ಇದರ ಲೆಕ್ಕ ಇಡುವ ಆವೇಶದ ಅಂಕ.","sw.half2":"ಕ್ಲೋರಿನ್ ಎರಡೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ: ಒಂದು Cl₂ {eo} ಇಲೆಕ್ಟ್ರಾನುಗಳನ್ನು ಪಡೆಯುತ್ತದೆ (ಉತ್ಕರ್ಷಣ ಸಂಖ್ಯೆ 0 → −1), ಇನ್ನೊಂದು {er} ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ (0 → +1).","sw.gain1":"ಪ್ರತಿ {ox} {eo} ಇಲೆಕ್ಟ್ರಾನು ಪಡೆಯುತ್ತದೆ ({oe}: {of} → {ot}). ಪ್ರತಿ {red} {er} ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ ({re}: {rf} → {rt}).","sw.gainN":"ಪ್ರತಿ {ox} {eo} ಇಲೆಕ್ಟ್ರಾನುಗಳನ್ನು ಪಡೆಯುತ್ತದೆ ({oe}: {of} → {ot}). ಪ್ರತಿ {red} {er} ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ ({re}: {rf} → {rt}).","sw.match11":"ಸಂಖ್ಯೆಗಳು ಈಗಾಗಲೇ ಹೊಂದುತ್ತವೆ, ಆದ್ದರಿಂದ ಅವು <b>1 : 1</b> ರಲ್ಲಿ ಕ್ರಿಯೆ ನಡೆಸುತ್ತವೆ.","sw.matchS":"ಹೊಂದಿಸಲು {a} × {eo} = {b} × {er} = {E} ಇಲೆಕ್ಟ್ರಾನುಗಳು. ಆದ್ದರಿಂದ <b>{a} {ox}</b>, <b>{b} {red}</b> ಜೊತೆ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ.","sw.match":"ಹೊಂದಿಸಲು {a} × {eo} = {b} × {er} = {E} ಇಲೆಕ್ಟ್ರಾನುಗಳು. ಆದ್ದರಿಂದ <b>{a} {ox}</b>, <b>{b} {red}</b> ಜೊತೆ ಕ್ರಿಯೆ ನಡೆಸುತ್ತವೆ.","sw.used":"ನೀನು {m} {mm} (ಮಿಲಿಮೋಲ್: ಎಣಿಸಿದ ಪ್ರಮಾಣ) {ox} ಬಳಸಿದೆ.","sw.usedHalf":"ಅವು ಇಲೆಕ್ಟ್ರಾನು ಪಡೆಯಲು, ಇನ್ನೂ {rm} {mm} Cl₂ ಅವನ್ನು ಕಳೆದುಕೊಳ್ಳಬೇಕು.","sw.usedCalc":"{calc} {eq} <b>{rm} {mm}</b> {red} ಖರ್ಚಾಗುತ್ತದೆ.","sw.safeT":"ಸುರಕ್ಷತೆ: ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಮಾತ್ರ, ಶಿಕ್ಷಕರೊಂದಿಗೆ, ಕನ್ನಡಕ ಧರಿಸಿ.","sw.safeB":"ಸುರಕ್ಷತೆ: ಡೈಕ್ರೋಮೇಟ್ ವಿಷಕಾರಿ; ಅದನ್ನು ಪ್ರಯೋಗಾಲಯ ಮತ್ತು ಕಾರ್ಖಾನೆಗಳಲ್ಲಿ ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ.","sw.safeBl":"ಸುರಕ್ಷತೆ: ಮನೆಯ ಬ್ಲೀಚ್ ಅನ್ನು ಎಂದಿಗೂ ಇತರ ಶುಚಿಕಾರಕಗಳೊಂದಿಗೆ ಬೆರೆಸಬೇಡ.","sw.try":"ಮಾಡಿ ನೋಡು: ಇನ್ನೊಂದು ಕ್ರಿಯೆ ಆರಿಸಿ, ಇಲೆಕ್ಟ್ರಾನು ಎಣಿಕೆ ಅನುಪಾತವನ್ನು ಹೇಗೆ ಬದಲಿಸುತ್ತದೆ ಎಂದು ನೋಡು.",
  "name":"ರೆಡಾಕ್ಸ್ ಕ್ರಿಯೆಗಳ ಸಮತೋಲನ",
  "fsub":"ಪ್ರತಿ ರೆಡಾಕ್ಸ್ ಕ್ರಿಯೆಯಲ್ಲಿ ಅಪಕರ್ಷಕ ಕಳೆದುಕೊಳ್ಳುವ ಇಲೆಕ್ಟ್ರಾನುಗಳು ಉತ್ಕರ್ಷಕ ಪಡೆಯುವ ಇಲೆಕ್ಟ್ರಾನುಗಳಿಗೆ ಸಮ; ಉತ್ಕರ್ಷಣ ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಅರ್ಧ ಕ್ರಿಯೆಗಳು ಈ ಲೆಕ್ಕವನ್ನು ತೋರಿಸುತ್ತವೆ",
  "idea":"ಪ್ರತಿ ಪರಮಾಣುವಿಗೆ ಉತ್ಕರ್ಷಣ ಸಂಖ್ಯೆ ನೀಡಿ. ಸಂಖ್ಯೆ ಏರುವ ಧಾತು ಉತ್ಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ (ಇಲೆಕ್ಟ್ರಾನು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ); ಇಳಿಯುವುದು ಅಪಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ (ಇಲೆಕ್ಟ್ರಾನು ಪಡೆಯುತ್ತದೆ). ಅಯಾನು-ಇಲೆಕ್ಟ್ರಾನ್ ವಿಧಾನದಲ್ಲಿ ಎರಡು ಅರ್ಧ ಕ್ರಿಯೆಗಳನ್ನು ಬರೆದು, O ಮತ್ತು H ಅಲ್ಲದ ಪರಮಾಣುಗಳನ್ನು ಸಮತೋಲನಗೊಳಿಸಿ, ನಂತರ O ಅನ್ನು H₂O ದಿಂದ, H ಅನ್ನು H⁺ ನಿಂದ (ಪ್ರತ್ಯಾಮ್ಲದಲ್ಲಿ OH⁻ ಸೇರಿಸಿ), ನಂತರ ಆವೇಶವನ್ನು ಇಲೆಕ್ಟ್ರಾನುಗಳಿಂದ. ಎರಡರಲ್ಲೂ ಸಮ ಇಲೆಕ್ಟ್ರಾನುಗಳು ಬರುವಂತೆ ಗುಣಿಸಿ, ಕೂಡಿಸಿ, ಪರಮಾಣು ಮತ್ತು ಆವೇಶ ಪರಿಶೀಲಿಸಿ.",
  "p.rx":"ಕ್ರಿಯೆ (ಉತ್ಕರ್ಷಕ / ಅಪಕರ್ಷಕ)","p.m":"ಬಳಸಿದ ಉತ್ಕರ್ಷಕ",
  "ex.titration":"🧪 ಪರ್ಮ್ಯಾಂಗನೇಟ್ ಅನುಮಾಪನ (ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ)","ex.breath":"🚓 ಡೈಕ್ರೋಮೇಟ್ ಉಸಿರು ಪರೀಕ್ಷಕ","ex.rust":"🔩 ಕಬ್ಬಿಣ ತುಕ್ಕು ಹಿಡಿಯುವುದು","ex.bleach":"🏭 ಕ್ಲೋರಿನ್ ಬ್ಲೀಚ್ ತಯಾರಿಕೆ",
  "v.ox":"ಉತ್ಕರ್ಷಕ","v.red":"ಅಪಕರ್ಷಕ","v.e":"ಪ್ರತಿ ಸೂತ್ರಕ್ಕೆ e⁻ (ಉತ್ಕ · ಅಪ)","v.ratio":"ಅನುಪಾತ ಉತ್ಕ : ಅಪ","v.med":"ಮಾಧ್ಯಮ","v.rm":"ಬೇಕಾದ ಅಪಕರ್ಷಕ",
  "med.acid":"ಆಮ್ಲೀಯ","med.base":"ಪ್ರತ್ಯಾಮ್ಲೀಯ","med.neutral":"ತಟಸ್ಥ, ತೇವ ಗಾಳಿ",
  "t1":"{ox} ನಲ್ಲಿ {oe} {of} ರಿಂದ {ot} ಆಗುತ್ತದೆ: {eo} e⁻ ಪಡೆಯುತ್ತದೆ (ಅಪಕರ್ಷಣ). {red} ನಲ್ಲಿ {re} {rf} ರಿಂದ {rt} ಆಗುತ್ತದೆ: {er} e⁻ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ (ಉತ್ಕರ್ಷಣ).",
  "t2":"ಇಲೆಕ್ಟ್ರಾನುಗಳನ್ನು ಸಮಗೊಳಿಸಿ: {a} × ಉತ್ಕರ್ಷಕ ಮತ್ತು {b} × ಅಪಕರ್ಷಕ ಎರಡೂ {E} e⁻ ವರ್ಗಾಯಿಸುತ್ತವೆ. ಆದ್ದರಿಂದ {m} mmol ಉತ್ಕರ್ಷಕ {rm} mmol {red} ({mg} mg) ಜೊತೆ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಪರಮಾಣುಗಳನ್ನು ಸಮತೋಲನಗೊಳಿಸಿದ ಮೇಲೂ ಎರಡೂ ಬದಿಯ ಆವೇಶಗಳು ಏಕೆ ಸಮವಾಗಬೇಕು? (ಇಲೆಕ್ಟ್ರಾನುಗಳು ಸೃಷ್ಟಿಯಾಗುವುದಿಲ್ಲ, ನಾಶವಾಗುವುದಿಲ್ಲ; ಒಂದು ಕಳೆದುಕೊಂಡದ್ದನ್ನು ಇನ್ನೊಂದು ಪಡೆಯುತ್ತದೆ.)",
  "t4.titration":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ನೇರಳೆ ಪರ್ಮ್ಯಾಂಗನೇಟ್ ಅನ್ನು ಬ್ಯೂರೆಟ್‌ನಿಂದ ಆಮ್ಲೀಯ Fe²⁺ (ಅಥವಾ ಆಕ್ಸಲೇಟ್) ದ್ರಾವಣಕ್ಕೆ ಬಿಡುತ್ತಾರೆ. Mn²⁺ ಆಗಿ ಅಪಕರ್ಷಣಗೊಂಡಾಗ ಅದು ಬಣ್ಣ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ; ಆದ್ದರಿಂದ ಮೊದಲ ಸ್ಥಿರ ಗುಲಾಬಿ ಬಣ್ಣ ಅಂತ್ಯಬಿಂದು: ಸೂಚಕ ಬೇಡ. ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ, ಶಿಕ್ಷಕರೊಂದಿಗೆ ಮಾತ್ರ.",
  "t4.breath":"ಹಳೆಯ ಉಸಿರು ಪರೀಕ್ಷಕಗಳು ಕಿತ್ತಳೆ ಡೈಕ್ರೋಮೇಟ್ ಬಳಸುತ್ತಿದ್ದವು; ಉಸಿರಿನ ಮದ್ಯವನ್ನು ಉತ್ಕರ್ಷಿಸಿ ಅದು ಹಸಿರು Cr³⁺ ಆಗುತ್ತದೆ. ಆಧುನಿಕ ಪರೀಕ್ಷಕಗಳು ಇಂಧನ ಕೋಶಗಳನ್ನು ಬಳಸುತ್ತವೆ, ಆದರೆ ಈ ಬಣ್ಣ ಬದಲಾವಣೆ ಒಂದು ಪ್ರಸಿದ್ಧ ರೆಡಾಕ್ಸ್ ಕ್ರಿಯೆ. ಡೈಕ್ರೋಮೇಟ್ ವಿಷಕಾರಿ: ಪ್ರಯೋಗಾಲಯ ಅಥವಾ ಕೈಗಾರಿಕೆಯಲ್ಲಿ ಮಾತ್ರ.",
  "t4.rust":"ತುಕ್ಕು ಹಿಡಿಯುವುದು ನಿಧಾನ ರೆಡಾಕ್ಸ್: ಪ್ರತಿ ಕಬ್ಬಿಣ ಪರಮಾಣು 3 ಇಲೆಕ್ಟ್ರಾನುಗಳನ್ನು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ, ಪ್ರತಿ ಆಮ್ಲಜನಕ ಪರಮಾಣು 2 ಪಡೆಯುತ್ತದೆ, ನೀರು ಮಾಧ್ಯಮ. ನಾಲ್ಕು ಕಬ್ಬಿಣ ಪರಮಾಣುಗಳು ಮೂರು ಆಮ್ಲಜನಕ ಅಣುಗಳನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತವೆ: ಎರಡೂ ಕಡೆ 12 ಇಲೆಕ್ಟ್ರಾನುಗಳು. ಬಣ್ಣ ಮತ್ತು ಸತುವಿನ ಲೇಪನ ಆಮ್ಲಜನಕ ಮತ್ತು ನೀರನ್ನು ದೂರವಿಡುತ್ತವೆ.",
  "t4.bleach":"ಬ್ಲೀಚ್ ಅನ್ನು ಕಾರ್ಖಾನೆಗಳಲ್ಲಿ ತಣ್ಣನೆಯ ಸೋಡಿಯಮ್ ಹೈಡ್ರಾಕ್ಸೈಡ್‌ಗೆ ಕ್ಲೋರಿನ್ ಹಾಯಿಸಿ ತಯಾರಿಸುತ್ತಾರೆ. ಕ್ಲೋರಿನ್ ಒಮ್ಮೆಗೇ ಅಪಕರ್ಷಣ (Cl⁻) ಮತ್ತು ಉತ್ಕರ್ಷಣ (OCl⁻) ಹೊಂದುತ್ತದೆ: ಅಸಮಾನುಪಾತನ. ಮನೆಯ ಬ್ಲೀಚ್ ಅನ್ನು ಎಂದಿಗೂ ಇತರ ಶುಚಿಕಾರಕಗಳೊಂದಿಗೆ ಬೆರೆಸಬೇಡಿ.",
  "c.ladder":"ಉತ್ಕರ್ಷಣ ಸಂಖ್ಯೆಗಳು","c.gain":"{n} e⁻ ಪಡೆಯುತ್ತದೆ","c.lose":"{n} e⁻ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ","c.steps":"ಅಯಾನು-ಇಲೆಕ್ಟ್ರಾನ್ ವಿಧಾನ",
  "c.s1":"ಉತ್ಕರ್ಷಣ ಅರ್ಧ ಕ್ರಿಯೆ","c.s2":"ಅಪಕರ್ಷಣ ಅರ್ಧ ಕ್ರಿಯೆ","c.s3":"ಇಲೆಕ್ಟ್ರಾನು ಸಮಗೊಳಿಸಿ","c.s4":"ಕೂಡಿಸಿ ಪರಿಶೀಲಿಸಿ","c.check":"ಪರಮಾಣು ✓ ಆವೇಶ ✓",
  "q1":"ಫಲಕದಲ್ಲಿ: {rx}. ಕ್ರಿಯೆಯನ್ನು ಸಮತೋಲನಗೊಳಿಸಿ, {m} mmol ಉತ್ಕರ್ಷಕಕ್ಕೆ ಬೇಕಾದ ಅಪಕರ್ಷಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"{f} ನಲ್ಲಿ {e} ನ ಉತ್ಕರ್ಷಣ ಸಂಖ್ಯೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s2a":"ಉತ್ಕರ್ಷಣ ಸಂಖ್ಯೆಗಳ ಮೊತ್ತ = ಪ್ರಭೇದದ ಆವೇಶ (O = −2, H = +1, ಕ್ಷಾರ ಲೋಹಗಳು = +1)",
  "q3":"ಒಂದು ಅನುಮಾಪನದಲ್ಲಿ {c} M ಪರ್ಮ್ಯಾಂಗನೇಟ್‌ನ {V} mL ಆಮ್ಲೀಯ ಮಾಧ್ಯಮದಲ್ಲಿ Fe²⁺ ಜೊತೆ ಕ್ರಿಯೆ ನಡೆಸಿತು. ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ ಎಷ್ಟು Fe²⁺ ಇತ್ತು?",
  "q4":"ಅರ್ಧ ಕ್ರಿಯೆ {h} ನಲ್ಲಿ ಇಲೆಕ್ಟ್ರಾನುಗಳನ್ನು ಸಮತೋಲನಗೊಳಿಸಿ. ಎಷ್ಟು ಇಲೆಕ್ಟ್ರಾನುಗಳು ವರ್ಗಾವಣೆಯಾಗುತ್ತವೆ, ಪಡೆದವೋ ಕಳೆದುಕೊಂಡವೋ?",
  "s4g":"ಸಂಖ್ಯೆ ಇಳಿಯುತ್ತದೆ → {n} e⁻ ಪಡೆದಿದೆ (ಅಪಕರ್ಷಣ)","s4l":"ಸಂಖ್ಯೆ ಏರುತ್ತದೆ → {n} e⁻ ಕಳೆದುಕೊಂಡಿದೆ (ಉತ್ಕರ್ಷಣ)","a.g":"ಪಡೆದವು","a.l":"ಕಳೆದುಕೊಂಡವು"
 }
}),
kw:{
  en:{law:["balancing redox","balance the redox","redox balancing","oxidation number","ion-electron","ion electron","half-reaction","half reaction","half-equation"],
    ex:{titration:["permanganate titration","burette","mohr","ferrous"],breath:["breathalyser","breathalyzer","breath test","drunk driving","breath alcohol"],rust:["rusts","rusting","iron and oxygen"],bleach:["bleach","hypochlorite","chlorine bleach"]},
    param:{m:["amount"]},rb:["oxidation number","ion-electron","ion electron","half-reaction","half reaction","permanganate","dichromate","breathalyser"],
    r_fe:["fe²⁺","fe2+","ferrous","mohr","iron(ii)"],r_ox:["oxalate","oxalic"],r_cr:["dichromate","ethanol","breathaly","alcohol"],r_rust:["rust","4fe"],r_cl:["bleach","chlorine","hypochlorite","cl₂","cl2"]},
  es:{law:["ajuste redox","ajustar la reacción redox","número de oxidación","ion-electrón","semirreacción"],
    ex:{titration:["valoración con permanganato","bureta","permanganato"],breath:["alcoholímetro","control de alcoholemia","aliento"],rust:["oxidación del hierro","herrumbre","óxido de hierro"],bleach:["lejía","hipoclorito"]},
    param:{m:["cantidad"]},rb:["número de oxidación","ion-electrón","semirreacción","permanganato","dicromato","alcoholímetro"],
    r_fe:["ferroso","hierro(ii)"],r_ox:["oxalato","oxálico"],r_cr:["dicromato","etanol","alcohol"],r_rust:["herrumbre","oxidación del hierro"],r_cl:["lejía","cloro","hipoclorito"]},
  hi:{law:["रेडॉक्स संतुलन","ऑक्सीकरण संख्या","आयन-इलेक्ट्रॉन","अर्ध-अभिक्रिया","अर्ध अभिक्रिया"],
    ex:{titration:["अनुमापन","ब्यूरेट","परमैंगनेट"],breath:["श्वास परीक्षक","ब्रेथ","एनालाइज़र"],rust:["जंग"],bleach:["ब्लीच","विरंजक"]},
    param:{m:["मात्रा"]},rb:["रेडॉक्स संतुलन","ऑक्सीकरण संख्या","आयन-इलेक्ट्रॉन","अर्ध-अभिक्रिया","परमैंगनेट","डाइक्रोमेट"],
    r_fe:["फेरस"],r_ox:["ऑक्सैलेट","ऑक्सेलिक"],r_cr:["डाइक्रोमेट","एथेनॉल","ब्रेथ"],r_rust:["जंग"],r_cl:["ब्लीच","क्लोरीन","हाइपोक्लोराइट"]},
  te:{law:["రెడాక్స్ తుల్య","ఆక్సీకరణ సంఖ్య","అయాన్-ఎలక్ట్రాన్","అర్ధ చర్య"],
    ex:{titration:["టైట్రేషన్","బ్యూరెట్","పర్మాంగనేట్"],breath:["శ్వాస పరీక్ష","బ్రెత్"],rust:["తుప్పు"],bleach:["బ్లీచ్","విరంజన"]},
    param:{m:["పరిమాణ"]},rb:["రెడాక్స్ తుల్య","ఆక్సీకరణ సంఖ్య","అయాన్-ఎలక్ట్రాన్","అర్ధ చర్య","పర్మాంగనేట్","డైక్రోమేట్"],
    r_fe:["ఫెర్రస్"],r_ox:["ఆక్సలేట్","ఆక్సాలిక్"],r_cr:["డైక్రోమేట్","ఇథనాల్","శ్వాస పరీక్ష"],r_rust:["తుప్పు"],r_cl:["బ్లీచ్","క్లోరిన్","హైపోక్లోరైట్"]},
  ta:{law:["ஆக்சிஜனேற்ற எண்","அயனி-எலக்ட்ரான்","அரை வினை","சமன்செய்தல்"],
    ex:{titration:["தரம்பார்த்தல்","அளவி","பெர்மாங்கனேட்"],breath:["மூச்சுச் சோதனை","மூச்சு சோதனை"],rust:["துருப்பிடி","துரு"],bleach:["வெளுப்பான்","ப்ளீச்"]},
    param:{m:["அளவு"]},rb:["ஆக்சிஜனேற்ற எண்","அயனி-எலக்ட்ரான்","அரை வினை","பெர்மாங்கனேட்","டைகுரோமேட்"],
    r_fe:["பெர்ரஸ்"],r_ox:["ஆக்சலேட்","ஆக்சாலிக்"],r_cr:["டைகுரோமேட்","எத்தனால்","மூச்சுச் சோதனை"],r_rust:["துரு"],r_cl:["வெளுப்பான்","குளோரின்","ஹைப்போகுளோரைட்"]},
  kn:{law:["ರೆಡಾಕ್ಸ್ ಸಮತೋಲನ","ಉತ್ಕರ್ಷಣ ಸಂಖ್ಯೆ","ಅಯಾನು-ಇಲೆಕ್ಟ್ರಾನ್","ಅರ್ಧ ಕ್ರಿಯೆ"],
    ex:{titration:["ಅನುಮಾಪನ","ಬ್ಯೂರೆಟ್","ಪರ್ಮ್ಯಾಂಗನೇಟ್"],breath:["ಉಸಿರು ಪರೀಕ್ಷಕ","ಉಸಿರು ಪರೀಕ್ಷೆ"],rust:["ತುಕ್ಕು"],bleach:["ಬ್ಲೀಚ್","ವಿರಂಜಕ"]},
    param:{m:["ಪ್ರಮಾಣ"]},rb:["ರೆಡಾಕ್ಸ್ ಸಮತೋಲನ","ಉತ್ಕರ್ಷಣ ಸಂಖ್ಯೆ","ಅಯಾನು-ಇಲೆಕ್ಟ್ರಾನ್","ಅರ್ಧ ಕ್ರಿಯೆ","ಪರ್ಮ್ಯಾಂಗನೇಟ್","ಡೈಕ್ರೋಮೇಟ್"],
    r_fe:["ಫೆರಸ್"],r_ox:["ಆಕ್ಸಲೇಟ್","ಆಕ್ಸಾಲಿಕ್"],r_cr:["ಡೈಕ್ರೋಮೇಟ್","ಎಥನಾಲ್","ಉಸಿರು ಪರೀಕ್ಷ"],r_rust:["ತುಕ್ಕು"],r_cl:["ಬ್ಲೀಚ್","ಕ್ಲೋರಿನ್","ಹೈಪೋಕ್ಲೋರೈಟ್"]}
}
});
})(window.TB);
