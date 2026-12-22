// Ionic Equilibrium: Ka, Kb & Degree of Dissociation — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='acidbase', tx=TB.tr(ID);

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.a1',{e:gbz('NH₃ + H₂O ⇌ NH₄⁺ + OH⁻')})]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return [(()=>{ const R=pick([['NH₃ + H₂O ⇌ NH₄⁺ + OH⁻','H₂O','NH₃','NH₄⁺/NH₃','H₂O/OH⁻'],['HCO₃⁻ + H₂O ⇌ CO₃²⁻ + H₃O⁺','HCO₃⁻','H₂O','HCO₃⁻/CO₃²⁻','H₃O⁺/H₂O'],['CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺','CH₃COOH','H₂O','CH₃COOH/CH₃COO⁻','H₃O⁺/H₂O'],['HF + NH₃ ⇌ F⁻ + NH₄⁺','HF','NH₃','HF/F⁻','NH₄⁺/NH₃']]).map(gbz);
  return {q:tx('gb.aq',{e:R[0]}),steps:[tx('gb.as1'),tx('gb.as2',{p:R[3],q:R[4]})],ans:tx('gb.aa',{a:R[1],b:R[2],p:R[3],q:R[4]})}; })()]; }
// HA ⇌ H⁺ + A⁻ (Ka) or B + H₂O ⇌ BH⁺ + OH⁻ (Kb); K = α²c ÷ (1 − α) → α = (−K + √(K² + 4Kc)) ÷ 2c; Ostwald: α ≈ √(K/c)
const T=['HA ⇌ H⁺ + A⁻','B + H₂O ⇌ BH⁺ + OH⁻'];
const J='\u2060', PK=b=>'p'+J+'K'+(b?'b':'a'), POH='p'+J+'OH', HCL='HC'+J+'l';   // word joiner: symbols, not English words
const fixJ=o=>{ Object.values(o).forEach(L=>Object.keys(L).forEach(k=>{ L[k]=L[k].replace(/pK([ab])/g,'p'+J+'K$1').replace(/pOH/g,POH).replace(/HCl/g,HCL); })); return o; };
const num=(v,d)=>isFinite(+v)?+v:d;
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sci=x=>{ if(!isFinite(x)||x<=0) return '0'; let e=Math.floor(Math.log10(x)), m=+(x/Math.pow(10,e)).toFixed(2); if(m>=10){ m=1; e++; }
  if(e>=-2&&e<=2) return fmt(x,e>=0?2:2-e); return fmt(m,2)+' × 10'+String(e).split('').map(d=>SUP[d]||'').join(''); };
const alpha=(K,c)=>clamp((-K+Math.sqrt(K*K+4*K*c))/(2*c),0,1);
function calc(p){ const base=p.t===T[1], pk=clamp(num(p.pk,4.76),0.5,12), c=clamp(num(p.c,0.1),0.001,2), K=Math.pow(10,-pk), a=alpha(K,c), x=a*c;
  const ion=(x+Math.sqrt(x*x+4e-14))/2, ph=base?14+Math.log10(ion):-Math.log10(ion), phs=base?14+Math.log10(c):-Math.log10(c), ap=Math.min(1,Math.sqrt(K/c));
  return {base,pk,c,K,a,x,ion,ph,poh:14-ph,phs,ap}; }
TB.topic({
id:ID, subj:'chem', ord:63, short:"Kₐ = α²c ÷ (1 − α)",
hint:[],
route:[{re:'dissociat|degree of ioni[sz]|ioni[sz]ation constant|acid constant|base constant|\\bk[ab]\\b|kₐ|k_a\\b|k_b\\b|ostwald|weak (acid|base)|strong (acid|base)|disociaci|grado de ionizaci|constante de (acidez|basicidad|ionizaci)|[aá]cido d[eé]bil|base d[eé]bil|[aá]cido fuerte', kw:'ab', s:16}],   // beats pH Scale's "acid / stomach", Buffers' "pKa" and Titration's "vinegar"
formula:'α = (−K + √(K² + 4Kc)) ÷ 2c ≈ √(K ÷ c)',
params:{ t:{l:'p.t',choice:T}, pk:{l:'p.pk',u:'',min:0.5,max:12,step:0.01}, c:{l:'p.c',u:'M',min:0.001,max:2,step:0.001} },
examples:[
  {id:'vinegar',set:{t:T[0],pk:4.76,c:0.8}},
  {id:'ammonia',set:{t:T[1],pk:4.75,c:1}},
  {id:'aspirin',set:{t:T[0],pk:3.5,c:0.003}},
  {id:'lab',set:{t:T[0],pk:4.76,c:0.1}}
],
calc,
vals(p,r,ex){ const k=r.base?'Kb':'Ka';
  return [[tx('p.t'),tx(r.base?'w.base':'w.acid')],[k,sci(r.K)],[PK(r.base),fmt(r.pk,2)],[tx('p.c'),fmt(r.c,3)+' M'],[tx('v.a'),fmt(100*r.a,2)+' %'],[tx('v.ap'),fmt(100*r.ap,2)+' %'],
    [r.base?'[OH⁻]':'[H⁺]',sci(r.x)+' M'],['pH',fmt(r.ph,2)],[tx('v.phs'),fmt(r.phs,2)]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), B=r.base?'B':'A', out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={pK:r.base?'pKb':'pKa',c:r.c<0.1?S('cmM',{x:fmt(r.c*1000)}):S('cM',{x:fmt(r.c,3)}),pk:fmt(r.pk,2),a:fmt(100*r.a,2),ph:fmt(r.ph,2),phs:fmt(r.phs,2).replace('-','−')};
  out.push(S(['vinegar','ammonia','aspirin','lab'].includes(ex.id)?ex.id:'lab')+' '+S('board'+B,v));
  out.push(S('strong'+B));
  out.push(r.a>0.9?S('most'+B,v):(r.a<1e-4?S('tiny'):S(r.a<0.5?'only':'share',v))+' '+S('deg'));
  out.push(S(r.ph<6.95?'phAcid':r.ph>7.05?'phBase':'phN'+B,v)+' '+S('str'+B+(r.phs<0?'lo':r.phs>14?'hi':''),v));
  out.push(S('try'+B));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){ const v={K:sci(r.K),pk:fmt(r.pk,2),c:fmt(r.c,3),a:fmt(100*r.a,2),x:sci(r.x),ph:fmt(r.ph,2),poh:fmt(r.poh,2),phs:fmt(r.phs,2),ap:fmt(100*r.ap,2)};
  return [tx(r.base?'t1b':'t1a',v),tx(r.base?'t2b':'t2a',v)+' '+tx('t2o',v),tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=t>=999?1:clamp((t%8)/2.5,0,1), gg=g*g*(3-2*g);
  c.fillStyle=THEME.panel; rr(c,16,16,300,372,14); c.fill(); rr(c,330,16,390,372,14); c.fill(); rr(c,734,16,210,372,14); c.fill();
  c.textBaseline='middle';
  const phc=ph=>'hsl('+Math.round(clamp(ph/14,0,1)*270)+',75%,55%)';
  // 1) the solution: 24 particles, about α of them split into ions (which ones changes: a dynamic equilibrium)
  label(c,tx('c.sol',{a:fmt(100*r.a,2)}),166,36,THEME.ink,15);
  c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(44,70); c.lineTo(48,320); c.lineTo(284,320); c.lineTo(288,70); c.stroke();
  c.globalAlpha=0.18; c.fillStyle=phc(r.ph); c.fillRect(48,100,236,218); c.globalAlpha=1;
  const N=24, nI=Math.round(r.a*N), sh=t>=999?0:Math.floor(t*0.8);
  const cA=r.base?'#7e57c2':'#42a5f5', cI=r.base?'#66bb6a':'#ef5350';
  for(let k=0;k<N;k++){ const col=k%6, row=Math.floor(k/6), x=78+col*38+6*Math.sin(t*1.3+k), y=128+row*48+5*Math.cos(t*1.1+k*1.7), ion=((k+sh*7)%N)<nI;
    if(ion){ c.fillStyle=cA; c.beginPath(); c.arc(x-8,y,10,0,7); c.fill(); c.fillStyle=cI; c.beginPath(); c.arc(x+14,y+12,6,0,7); c.fill();
      c.fillStyle='#fff'; c.font='900 11px '+CF; c.textAlign='center'; c.fillText(r.base?'+':'−',x-8,y+1); c.fillText(r.base?'−':'+',x+14,y+13); }
    else { c.fillStyle=cA; c.beginPath(); c.arc(x,y,10,0,7); c.fill(); if(!r.base){ c.fillStyle='#eceff1'; c.beginPath(); c.arc(x+10,y-6,6,0,7); c.fill(); } } }
  if(nI===0&&r.a>0) label(c,tx('c.few'),166,300,THEME.gold,13);
  c.fillStyle=cA; c.beginPath(); c.arc(40,352,7,0,7); c.fill(); c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='left'; c.fillText(r.base?'B, BH⁺':'HA, A⁻',52,352);
  c.fillStyle=cI; c.beginPath(); c.arc(170,352,6,0,7); c.fill(); c.fillStyle=THEME.ink; c.fillText(r.base?'OH⁻':'H⁺',182,352);
  label(c,r.base?'B + H₂O ⇌ BH⁺ + OH⁻':'HA ⇌ H⁺ + A⁻',166,374,THEME.muted,13);
  // 2) α of this weak acid/base vs a strong one, and α against c (Ostwald dilution)
  label(c,tx('c.alpha'),525,36,THEME.ink,15);
  const bar=(y,f,col,txt)=>{ c.fillStyle=THEME.grid; rr(c,350,y,350,26,8); c.fill(); const w=Math.max(4,350*f); c.fillStyle=col; rr(c,350,y,w,26,Math.min(8,w/2)); c.fill(); label(c,txt,525,y-14,THEME.ink,13); };
  bar(80,r.a*gg,THEME.gold,tx(r.base?'c.weakb':'c.weaka')+': α = '+fmt(100*r.a,2)+' %'); bar(136,gg,'rgba(154,163,212,0.55)',tx(r.base?'c.strongb':'c.stronga')+': α = 100 %');
  const amax=Math.min(1,alpha(r.K,0.001)*1.1), gx=v=>380+300*(Math.log10(v)+3)/3.3, gy=a=>350-140*a/amax;
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(380,200); c.lineTo(380,350); c.lineTo(690,350); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='center'; [0.001,0.01,0.1,1].forEach(v=>c.fillText(String(v),gx(v),362));
  c.textAlign='right'; c.fillText(fmt(100*amax,amax<0.01?2:1)+' %',375,gy(amax)); c.fillText('0',375,gy(0)); c.textAlign='left'; c.fillText('α',386,206); c.textAlign='right'; c.fillText('c (M)',690,340);
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let i=0;i<=60;i++){ const v=Math.pow(10,-3+3.3*i/60), y=gy(alpha(r.K,v)); i?c.lineTo(gx(v),y):c.moveTo(gx(v),y); } c.stroke();
  const px=gx(r.c), py=gy(r.a); c.fillStyle=THEME.gold; c.beginPath(); c.arc(px,py,6+2*Math.sin(t*4),0,7); c.fill();
  label(c,tx('c.dil'),540,216,THEME.vel,12);
  // 3) pH scale and the everyday setting
  label(c,'pH = '+fmt(r.ph,2),839,36,THEME.ink,15);
  const sy=v=>350-260*v/14; for(let i=0;i<14;i++){ c.fillStyle=phc(i+0.5); c.fillRect(752,sy(i+1),26,sy(i)-sy(i+1)+0.5); }
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='left'; [0,7,14].forEach(v=>c.fillText(String(v),782,sy(v)));
  const my=sy(clamp(r.ph,0,14)*gg+7*(1-gg)); c.fillStyle=THEME.gold; c.beginPath(); c.moveTo(748,my); c.lineTo(736,my-8); c.lineTo(736,my+8); c.fill(); c.fillRect(752,my-1.5,26,3);
  const X=872;
  if(ex.id==='vinegar'){ c.fillStyle='rgba(255,236,179,0.75)'; rr(c,X-26,150,52,130,10); c.fill(); c.fillStyle='#8d6e63'; c.fillRect(X-10,124,20,28); c.fillStyle='#fff'; rr(c,X-20,200,40,30,4); c.fill(); }
  else if(ex.id==='ammonia'){ c.fillStyle='#4fc3f7'; rr(c,X-24,170,48,110,10); c.fill(); c.fillStyle='#eeeeee'; c.fillRect(X-8,140,22,32); c.fillRect(X+8,140,26,10);
    for(let k=0;k<6;k++){ const ph=(t*0.9+k/6)%1; c.globalAlpha=1-ph; c.fillStyle='#b3e5fc'; c.beginPath(); c.arc(X+40+ph*36,145+(k%3-1)*ph*20,3,0,7); c.fill(); } c.globalAlpha=1; }
  else if(ex.id==='aspirin'){ c.fillStyle='#ffccbc'; c.beginPath(); c.ellipse(X,230,50,70,0,0,7); c.fill(); c.strokeStyle='#e57373'; c.lineWidth=3; c.stroke();
    const dy=(t*20)%60; c.fillStyle='#fff'; c.beginPath(); c.ellipse(X,190+dy*0.8,13,8,0,0,7); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=1.5; c.stroke(); }
  else { [[X-30,THEME.gold,r.a],[X+30,'rgba(154,163,212,0.8)',1]].forEach(([x,col,f])=>{ c.strokeStyle=THEME.muted; c.lineWidth=2; c.strokeRect(x-20,150,40,110); c.fillStyle=col; c.globalAlpha=0.3+0.6*f; c.fillRect(x-18,190,36,68); c.globalAlpha=1; });
    c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.textAlign='center'; c.fillText('CH₃CO'+'⁠'+'OH',X-30,276,60); c.fillText(HCL,X+30,276); }
  label(c,tx('c.'+ex.id),X,320,THEME.ink,12); label(c,tx('c.phs',{v:fmt(r.phs,2)}),850,372,THEME.muted,12);
  // 4) cards
  const cards=[['α',fmt(100*r.a,2)+' %'],[r.base?'Kb':'Ka',sci(r.K)],[r.base?'[OH⁻]':'[H⁺]',sci(r.x)+' M'],['pH',fmt(r.ph,2)]];
  cards.forEach(([A,B],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 16px '+CF; c.fillText(A,x+110,430,205); c.fillStyle=i===0||i===3?THEME.gold:THEME.ink; c.font='900 26px '+CF; c.fillText(B,x+110,478,205); });
},
problems(p,r,ex){ return this._gbp0(p,r,ex).concat(GBP.call(this,p,r,ex)); },
_gbp0(p,r,ex){
  const kn=r.base?'Kb':'Ka', ion=r.base?'[OH⁻]':'[H⁺]';
  const steps=[`α = (−${kn} + √(${kn}² + 4·${kn}·c)) ÷ 2c = ${fmt(100*r.a,2)} %`,`${ion} = αc = ${fmt(r.a,4)} × ${fmt(r.c,3)} = ${sci(r.x)} M`];
  steps.push(r.base?`${POH} = −log[OH⁻] = ${fmt(r.poh,2)} → pH = 14 − ${POH} = ${fmt(r.ph,2)}`:`pH = −log[H⁺] = ${fmt(r.ph,2)}`);
  const cur={from:true,q:tx(r.base?'q1b':'q1a',{K:sci(r.K),c:fmt(r.c,3)}),steps,ans:'α = '+fmt(100*r.a,2)+' %, pH = '+fmt(r.ph,2)};
  const [K2,c2]=pick([[1e-5,0.1],[1.6e-5,0.01],[4e-6,0.1],[1.8e-5,0.2],[6.4e-5,0.04],[2.5e-5,0.25]]), a2=Math.sqrt(K2/c2), h2=a2*c2;
  const q2={q:tx('q2',{K:sci(K2),c:c2}),steps:[`α ≈ √(Ka ÷ c) = √(${sci(K2)} ÷ ${c2}) = ${fmt(a2,4)}`,`[H⁺] = αc = ${sci(h2)} M`,`pH = −log(${sci(h2)}) = ${fmt(-Math.log10(h2),2)}`],ans:tx('a2',{a:fmt(100*a2,2),ph:fmt(-Math.log10(h2),2)})};
  const [c3,ph3]=pick([[0.1,11],[0.01,10.5],[0.2,11.3],[0.05,11],[0.1,10]]), oh3=Math.pow(10,ph3-14), kb3=oh3*oh3/c3;
  const q3={q:tx('q3',{c:c3,ph:ph3}),steps:[`${POH} = 14 − ${ph3} = ${fmt(14-ph3,1)} → [OH⁻] = ${sci(oh3)} M`,`Kb ≈ [OH⁻]² ÷ c = (${sci(oh3)})² ÷ ${c3} = ${sci(kb3)}`],ans:'Kb ≈ '+sci(kb3)};
  const a4=pick([0.5,1,1.3,2]), f4=pick([4,9,16,25,100]), b4=a4*Math.sqrt(f4);
  const q4={q:tx('q4',{a:a4,f:f4}),steps:[tx('s4a'),`α₂ = ${a4} % × √${f4} = ${a4} % × ${fmt(Math.sqrt(f4),0)} = ${fmt(b4,2)} %`],ans:'α ≈ '+fmt(b4,2)+' %'};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW, raw=x.raw, sup={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-'};
  const s=q.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/g,ch=>sup[ch]).replace(/−/g,'-');
  let isB=x.has(q,KW.kbase||[]), isA=x.has(q,KW.kacid||[]); if(/\bk_?b\b|\bpk_?b\b|kᵦ/.test(s)) isB=true;
  if(isB) setP('t',T[1],tx('p.t')+': '+tx('w.base')); else if(isA) setP('t',T[0],tx('p.t')+': '+tx('w.acid'));
  let gotK=false;
  const pk=s.match(/pk_?[ab]?\s*(?:=|:|of|is|es|de)?\s*(\d+(?:\.\d+)?)(?!\s*(?:x|e|\d))/);
  if(pk){ setP('pk',+pk[1],PK(isB)+' = '+pk[1]); gotK=true; }
  else { const k=s.match(/(?:^|[^a-z])k_?[ab]?\s*(?:=|:|of|is|es|de)?\s*(\d+(?:\.\d+)?)\s*(?:x\s*10\s*\^?\s*(-?\s*\d+)|e\s*(-?\d+))/);
    if(k){ const v=(+k[1])*Math.pow(10,+(String(k[2]||k[3]).replace(/\s/g,''))); if(v>0){ setP('pk',-Math.log10(v),(isB?'Kb':'Ka')+' = '+sci(v)); gotK=true; } } }
  nums.forEach(n=>{ const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,''); const mM=/^mM(?![a-z])/.test(a), M=/^(M(?![a-zA-Z])|mol\s*\/\s*l|mol\/dm|molar)/i.test(a)||(KW.molar||[]).some(w=>a.toLowerCase().startsWith(w));
    if(mM||(M&&!/^mm/i.test(a))){ setP('c',n.v*(mM?0.001:1)); n.kind='used'; } else if(gotK&&!n.kind) n.kind='used'; }); },
tests:[
  ["en","vinegar: acetic acid Ka = 1.74 × 10⁻⁵, 0.8 M — degree of dissociation?","vinegar",{"t":"HA ⇌ H⁺ + A⁻","pk":4.7595,"c":0.8}],
  ["en","ammonia cleaner, weak base pKb 4.75, 1 M","ammonia",{"t":"B + H₂O ⇌ BH⁺ + OH⁻","pk":4.75,"c":1}],
  ["en","aspirin is a weak acid with pKa 3.5: 0.003 M in the stomach","aspirin",{"t":"HA ⇌ H⁺ + A⁻","pk":3.5,"c":0.003}],
  ["en","weak vs strong acid in the lab: 0.1 M acetic acid against HCl","lab",{"t":"HA ⇌ H⁺ + A⁻","pk":4.76,"c":0.1}],
  ["es","vinagre: ácido débil, Ka = 1.8e-5, 0.5 M, grado de disociación","vinegar",{"t":"HA ⇌ H⁺ + A⁻","pk":4.7447,"c":0.5}],
  ["es","limpiador de amoníaco: base débil, 0.2 M","ammonia",{"t":"B + H₂O ⇌ BH⁺ + OH⁻","pk":4.75,"c":0.2}],
  ["hi","सिरका: दुर्बल अम्ल, वियोजन की मात्रा, 0.8 M","vinegar",{"t":"HA ⇌ H⁺ + A⁻","pk":4.76,"c":0.8}],
  ["hi","प्रयोगशाला में दुर्बल और प्रबल अम्ल: 0.05 M","lab",{"t":"HA ⇌ H⁺ + A⁻","pk":4.76,"c":0.05}],
  ["te","అమ్మోనియా క్లీనర్: బలహీన క్షారం, 1 M, విఘటన స్థాయి","ammonia",{"t":"B + H₂O ⇌ BH⁺ + OH⁻","pk":4.75,"c":1}],
  ["te","జీర్ణాశయంలో ఆస్పిరిన్: బలహీన ఆమ్లం pKa 3.5","aspirin",{"t":"HA ⇌ H⁺ + A⁻","pk":3.5,"c":0.003}],
  ["ta","வினிகர்: வலிமை குறைந்த அமிலம், 0.8 M, பிரிகை அளவு","vinegar",{"t":"HA ⇌ H⁺ + A⁻","pk":4.76,"c":0.8}],
  ["ta","ஆய்வகத்தில் வலிமை குறைந்த அமிலம், வலிமை மிகு அமிலம்: 0.1 M","lab",{"t":"HA ⇌ H⁺ + A⁻","pk":4.76,"c":0.1}],
  ["kn","ಅಮೋನಿಯಾ ಕ್ಲೀನರ್: ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲ, 0.5 M, ವಿಯೋಜನ ಪ್ರಮಾಣ","ammonia",{"t":"B + H₂O ⇌ BH⁺ + OH⁻","pk":4.75,"c":0.5}],
  ["kn","ಜಠರದಲ್ಲಿ ಆಸ್ಪಿರಿನ್: ದುರ್ಬಲ ಆಮ್ಲ, 0.003 M","aspirin",{"t":"HA ⇌ H⁺ + A⁻","pk":3.5,"c":0.003}]
],
i18n:fixJ({
 en:{
  "sw.cmM":"{x} millimoles per litre","sw.cM":"{x} M (moles per litre)","sw.vinegar":"Kitchen vinegar contains acetic acid.","sw.ammonia":"Floor cleaner contains ammonia (never mix cleaners: some mixtures give off poisonous gas).","sw.aspirin":"Aspirin is a medicine that is a weak acid (take medicines only as a doctor or the label says).","sw.lab":"In the lab, a teacher compares a weak acid with a strong one.","sw.boardA":"On the board: a weak acid at {c}, with {pK} = {pk} (a bigger number means a weaker acid).","sw.boardB":"On the board: a weak base at {c}, with {pK} = {pk} (a bigger number means a weaker base).","sw.strongB":"A <b>strong</b> base fully makes hydroxide ions (the ions that make things basic). A <b>weak</b> base takes hydrogen from water only a little, so most of it stays as whole molecules.","sw.strongA":"A <b>strong</b> acid splits completely into ions, including hydrogen ions (the ones that make things sour). A <b>weak</b> acid splits only a little: most of its molecules stay whole.","sw.mostA":"Here <b>{a}%</b> of the molecules react: so many that it acts almost like a strong acid.","sw.mostB":"Here <b>{a}%</b> of the molecules react: so many that it acts almost like a strong base.","sw.tiny":"Fewer than 1 in 10,000 of the molecules react.","sw.only":"Here only <b>{a}%</b> of the molecules react.","sw.share":"Here <b>{a}%</b> of the molecules react.","sw.deg":"That share is called the <b>degree of dissociation</b>.","sw.phAcid":"So the pH is <b>{ph}</b> (acidic, below 7).","sw.phBase":"So the pH is <b>{ph}</b> (basic, above 7).","sw.phNA":"So the pH is <b>{ph}</b> (about 7, like pure water: this acid is too weak to change it).","sw.phNB":"So the pH is <b>{ph}</b> (about 7, like pure water: this base is too weak to change it).","sw.strA":"A strong acid this concentrated would give pH {phs}.","sw.strAlo":"A strong acid this concentrated would give pH {phs} (below 0: extremely acidic).","sw.strAhi":"A strong acid this concentrated would give pH {phs} (above 14: extremely basic).","sw.strB":"A strong base this concentrated would give pH {phs}.","sw.strBlo":"A strong base this concentrated would give pH {phs} (below 0: extremely acidic).","sw.strBhi":"A strong base this concentrated would give pH {phs} (above 14: extremely basic).","sw.tryA":"Try it: drag the concentration down and watch \"how much ionises\" go up, even though the solution gets less acidic.","sw.tryB":"Try it: drag the concentration down and watch \"how much ionises\" go up, even though the solution gets less basic.",
  "gb.a1":"Brønsted–Lowry: an acid donates H⁺ and a base accepts it. An acid and what is left after it donates (its conjugate base) form a conjugate pair; in {e}, the pairs are NH₄⁺/NH₃ and H₂O/OH⁻. Water can act as either.",
  "gb.aq":"In {e}, which species is the Brønsted–Lowry acid, which the base, and what are the two conjugate pairs?",
  "gb.as1":"The acid gives away H⁺; the base takes it",
  "gb.as2":"Conjugate pairs differ by one H⁺: {p} and {q}",
  "gb.aa":"acid {a}, base {b}; pairs {p}, {q}",
  "name":"Ionic Equilibrium: Ka, Kb & Degree of Dissociation",
  "fsub":"a weak acid or base ionises only partly: Ka (or Kb) = α²c ÷ (1 − α); for small α, α ≈ √(K ÷ c) (Ostwald's dilution law)",
  "idea":"A strong acid splits completely into ions, but a weak acid such as acetic acid reaches an equilibrium HA ⇌ H⁺ + A⁻ with most molecules still whole. The fraction that ionises is the degree of dissociation α. The smaller Ka (the larger pKa), the weaker the acid; diluting it raises α but still lowers [H⁺]. Weak bases work the same way with Kb and OH⁻.",
  "p.t":"weak acid or weak base","p.pk":"pKa or pKb (= −log K)","p.c":"concentration c",
  "ex.vinegar":"🥗 How strong is kitchen vinegar?","ex.ammonia":"🧴 Ammonia floor cleaner","ex.aspirin":"💊 Aspirin in the stomach","ex.lab":"🧪 Weak vs strong acid in the lab",
  "w.acid":"weak acid","w.base":"weak base",
  "v.a":"degree of dissociation α","v.ap":"α ≈ √(K ÷ c)","v.phs":"pH if it were strong",
  "t1a":"Ka = {K} (pKa {pk}). In a {c} M solution only α = {a} % of the HA molecules ionise, so [H⁺] = αc = {x} M.",
  "t1b":"Kb = {K} (pKb {pk}). In a {c} M solution only α = {a} % of the base molecules take H⁺ from water, so [OH⁻] = αc = {x} M.",
  "t2a":"So pH = {ph}. A strong acid of the same concentration ionises completely and would give pH {phs}.",
  "t2b":"So pOH = {poh} and pH = 14 − pOH = {ph}. A strong base of the same concentration would give pH {phs}.",
  "t2o":"Ostwald's estimate α ≈ √(K ÷ c) = {ap} %: dilute the solution and α rises.",
  "t3":"Ask: dilute this solution ten times. Does α go up or down? And the pH? (α rises about √10 ≈ 3.2 times, but [H⁺] still falls, so an acid's pH rises.)",
  "t4.vinegar":"Kitchen vinegar is about 5 % acetic acid (≈ 0.8 M), yet at any moment only about 0.5 % of its molecules are ionised. That is why it is safe on food, while hydrochloric acid of the same concentration is not.",
  "t4.ammonia":"Ammonia cleaners are a weak base: most NH₃ stays as molecules and only a little becomes NH₄⁺ and OH⁻. Never mix cleaners: ammonia and bleach together give off poisonous gases.",
  "t4.aspirin":"Aspirin is a weak acid (pKa about 3.5). The stomach is already acidic, so its extra H⁺ pushes the equilibrium back and most aspirin stays un-ionised. Medicines should be taken only as a doctor or the label says.",
  "t4.lab":"0.1 M acetic acid and 0.1 M hydrochloric acid have the same concentration, but HCl is fully ionised (pH 1) while acetic acid is only about 1.3 % ionised (pH ≈ 2.9). Strong or weak is about α, not about concentration.",
  "c.sol":"α = {a} % of molecules ionised","c.few":"fewer than 1 in 24 ionised","c.alpha":"how much ionises","c.weaka":"this weak acid","c.weakb":"this weak base","c.stronga":"strong acid","c.strongb":"strong base",
  "c.dil":"dilute → α rises","c.phs":"if strong: pH {v}",
  "c.vinegar":"vinegar","c.ammonia":"floor cleaner","c.aspirin":"stomach","c.lab":"weak vs strong",
  "q1a":"On the board: a weak acid with Ka = {K} at {c} M. Find the degree of dissociation α, [H⁺] and the pH.",
  "q1b":"On the board: a weak base with Kb = {K} at {c} M. Find the degree of dissociation α, [OH⁻] and the pH.",
  "q2":"A weak acid has Ka = {K}. For a {c} M solution, estimate α and the pH (use α ≈ √(Ka ÷ c)).",
  "a2":"α ≈ {a} %, pH ≈ {ph}",
  "q3":"A {c} M solution of a weak base has pH {ph}. Find Kb.",
  "q4":"A weak acid is {a} % ionised. The solution is diluted {f} times. Estimate the new α.",
  "s4a":"Ostwald: α ≈ √(K ÷ c), so α grows as √(dilution)"
 },
 es:{
  "sw.cmM":"{x} milimoles por litro","sw.cM":"{x} M (moles por litro)","sw.vinegar":"El vinagre de cocina contiene ácido acético.","sw.ammonia":"El limpiador de suelos contiene amoníaco (nunca mezcles limpiadores: algunas mezclas desprenden gases tóxicos).","sw.aspirin":"La aspirina es un medicamento que es un ácido débil (toma los medicamentos solo como indica el médico o el prospecto).","sw.lab":"En el laboratorio, un profesor compara un ácido débil con uno fuerte.","sw.boardA":"En la pizarra: un ácido débil a {c}, con {pK} = {pk} (un número mayor significa un ácido más débil).","sw.boardB":"En la pizarra: una base débil a {c}, con {pK} = {pk} (un número mayor significa una base más débil).","sw.strongB":"Una base <b>fuerte</b> forma por completo iones hidróxido (los iones que hacen básicas las cosas). Una base <b>débil</b> toma hidrógeno del agua solo un poco, así que casi toda queda como moléculas enteras.","sw.strongA":"Un ácido <b>fuerte</b> se separa por completo en iones, entre ellos iones hidrógeno (los que dan el sabor agrio). Un ácido <b>débil</b> se separa solo un poco: casi todas sus moléculas quedan enteras.","sw.mostA":"Aquí reacciona el <b>{a}%</b> de las moléculas: tantas que se comporta casi como un ácido fuerte.","sw.mostB":"Aquí reacciona el <b>{a}%</b> de las moléculas: tantas que se comporta casi como una base fuerte.","sw.tiny":"Reacciona menos de 1 de cada 10,000 moléculas.","sw.only":"Aquí solo reacciona el <b>{a}%</b> de las moléculas.","sw.share":"Aquí reacciona el <b>{a}%</b> de las moléculas.","sw.deg":"Esa parte se llama <b>grado de disociación</b>.","sw.phAcid":"Así que el pH es <b>{ph}</b> (ácido, por debajo de 7).","sw.phBase":"Así que el pH es <b>{ph}</b> (básico, por encima de 7).","sw.phNA":"Así que el pH es <b>{ph}</b> (cerca de 7, como el agua pura: este ácido es demasiado débil para cambiarlo).","sw.phNB":"Así que el pH es <b>{ph}</b> (cerca de 7, como el agua pura: esta base es demasiado débil para cambiarlo).","sw.strA":"Un ácido fuerte con esta concentración daría pH {phs}.","sw.strAlo":"Un ácido fuerte con esta concentración daría pH {phs} (por debajo de 0: muy ácido).","sw.strAhi":"Un ácido fuerte con esta concentración daría pH {phs} (por encima de 14: muy básico).","sw.strB":"Una base fuerte con esta concentración daría pH {phs}.","sw.strBlo":"Una base fuerte con esta concentración daría pH {phs} (por debajo de 0: muy ácido).","sw.strBhi":"Una base fuerte con esta concentración daría pH {phs} (por encima de 14: muy básico).","sw.tryA":"Pruébalo: baja la concentración y mira cómo sube \"cuánto se ioniza\", aunque la disolución se vuelve menos ácida.","sw.tryB":"Pruébalo: baja la concentración y mira cómo sube \"cuánto se ioniza\", aunque la disolución se vuelve menos básica.",
  "gb.a1":"Brønsted–Lowry: un ácido cede H⁺ y una base lo acepta. Un ácido y lo que queda tras cederlo (su base conjugada) forman un par conjugado; en {e}, los pares son NH₄⁺/NH₃ y H₂O/OH⁻. El agua puede actuar como ácido o como base.",
  "gb.aq":"En {e}, ¿qué especie es el ácido de Brønsted–Lowry, cuál la base y cuáles son los dos pares conjugados?",
  "gb.as1":"El ácido cede H⁺; la base lo acepta",
  "gb.as2":"Los pares conjugados difieren en un H⁺: {p} y {q}",
  "gb.aa":"ácido {a}, base {b}; pares {p}, {q}",
  "name":"Equilibrio iónico: Ka, Kb y grado de disociación",
  "fsub":"un ácido o base débil se ioniza solo en parte: Ka (o Kb) = α²c ÷ (1 − α); si α es pequeño, α ≈ √(K ÷ c) (ley de dilución de Ostwald)",
  "idea":"Un ácido fuerte se separa por completo en iones, pero un ácido débil como el acético llega a un equilibrio HA ⇌ H⁺ + A⁻ con casi todas sus moléculas enteras. La fracción ionizada es el grado de disociación α. Cuanto menor es Ka (mayor pKa), más débil es el ácido; al diluir, α sube pero [H⁺] sigue bajando. Las bases débiles funcionan igual con Kb y OH⁻.",
  "p.t":"ácido débil o base débil","p.pk":"pKa o pKb (= −log K)","p.c":"concentración c",
  "ex.vinegar":"🥗 ¿Qué tan fuerte es el vinagre?","ex.ammonia":"🧴 Limpiador de amoníaco","ex.aspirin":"💊 Aspirina en el estómago","ex.lab":"🧪 Ácido débil frente a fuerte en el laboratorio",
  "w.acid":"ácido débil","w.base":"base débil",
  "v.a":"grado de disociación α","v.ap":"α ≈ √(K ÷ c)","v.phs":"pH si fuera fuerte",
  "t1a":"Ka = {K} (pKa {pk}). En una disolución {c} M solo se ioniza α = {a} % de las moléculas HA, así que [H⁺] = αc = {x} M.",
  "t1b":"Kb = {K} (pKb {pk}). En una disolución {c} M solo α = {a} % de las moléculas de base toma H⁺ del agua, así que [OH⁻] = αc = {x} M.",
  "t2a":"Por tanto pH = {ph}. Un ácido fuerte de igual concentración se ioniza del todo y daría pH {phs}.",
  "t2b":"Por tanto pOH = {poh} y pH = 14 − pOH = {ph}. Una base fuerte de igual concentración daría pH {phs}.",
  "t2o":"La estimación de Ostwald α ≈ √(K ÷ c) = {ap} %: al diluir, α sube.",
  "t3":"Pregunta: diluye esta disolución diez veces. ¿α sube o baja? ¿Y el pH? (α sube unas √10 ≈ 3.2 veces, pero [H⁺] baja igualmente, así que el pH de un ácido sube.)",
  "t4.vinegar":"El vinagre de cocina tiene un 5 % de ácido acético (≈ 0.8 M), pero en cada momento solo un 0.5 % de sus moléculas está ionizado. Por eso es seguro en la comida y el ácido clorhídrico de la misma concentración no.",
  "t4.ammonia":"Los limpiadores de amoníaco son una base débil: casi todo el NH₃ sigue como moléculas y solo un poco pasa a NH₄⁺ y OH⁻. Nunca mezcles limpiadores: amoníaco y lejía juntos desprenden gases tóxicos.",
  "t4.aspirin":"La aspirina es un ácido débil (pKa cerca de 3.5). El estómago ya es ácido: su H⁺ extra desplaza el equilibrio hacia atrás y casi toda la aspirina queda sin ionizar. Los medicamentos se toman solo como indica el médico o el prospecto.",
  "t4.lab":"El ácido acético 0.1 M y el clorhídrico 0.1 M tienen la misma concentración, pero el HCl está ionizado del todo (pH 1) y el acético solo un 1.3 % (pH ≈ 2.9). Fuerte o débil depende de α, no de la concentración.",
  "c.sol":"α = {a} % de moléculas ionizadas","c.few":"menos de 1 de cada 24 ionizada","c.alpha":"cuánto se ioniza","c.weaka":"este ácido débil","c.weakb":"esta base débil","c.stronga":"ácido fuerte","c.strongb":"base fuerte",
  "c.dil":"diluir → α sube","c.phs":"si fuera fuerte: pH {v}",
  "c.vinegar":"vinagre","c.ammonia":"limpiador","c.aspirin":"estómago","c.lab":"débil frente a fuerte",
  "q1a":"En la pizarra: un ácido débil con Ka = {K} a {c} M. Halla el grado de disociación α, [H⁺] y el pH.",
  "q1b":"En la pizarra: una base débil con Kb = {K} a {c} M. Halla el grado de disociación α, [OH⁻] y el pH.",
  "q2":"Un ácido débil tiene Ka = {K}. Para una disolución {c} M, estima α y el pH (usa α ≈ √(Ka ÷ c)).",
  "a2":"α ≈ {a} %, pH ≈ {ph}",
  "q3":"Una disolución {c} M de una base débil tiene pH {ph}. Halla Kb.",
  "q4":"Un ácido débil está ionizado al {a} %. La disolución se diluye {f} veces. Estima el nuevo α.",
  "s4a":"Ostwald: α ≈ √(K ÷ c), así que α crece como √(dilución)"
 },
 hi:{
  "sw.cmM":"{x} मिलीमोल प्रति लीटर","sw.cM":"{x} M (मोल प्रति लीटर)","sw.vinegar":"रसोई के सिरके में ऐसीटिक अम्ल होता है।","sw.ammonia":"फ़र्श क्लीनर में अमोनिया होता है (क्लीनर कभी न मिलाएँ: कुछ मिश्रण ज़हरीली गैस छोड़ते हैं)।","sw.aspirin":"ऐस्पिरिन एक दवा है जो दुर्बल अम्ल है (दवाएँ केवल डॉक्टर या लेबल के अनुसार ही लें)।","sw.lab":"प्रयोगशाला में शिक्षक एक दुर्बल अम्ल की तुलना एक प्रबल अम्ल से करते हैं।","sw.boardA":"बोर्ड पर: {c} का एक दुर्बल अम्ल, जिसका {pK} = {pk} है (संख्या जितनी बड़ी, अम्ल उतना दुर्बल)।","sw.boardB":"बोर्ड पर: {c} का एक दुर्बल क्षार, जिसका {pK} = {pk} है (संख्या जितनी बड़ी, क्षार उतना दुर्बल)।","sw.strongB":"<b>प्रबल</b> क्षार पूरी तरह हाइड्रॉक्साइड आयन बनाता है (वे आयन जो चीज़ों को क्षारीय बनाते हैं)। <b>दुर्बल</b> क्षार पानी से बहुत थोड़ा हाइड्रोजन लेता है, इसलिए उसका अधिकतर भाग साबुत अणुओं के रूप में रहता है।","sw.strongA":"<b>प्रबल</b> अम्ल पूरी तरह आयनों में टूट जाता है, जिनमें हाइड्रोजन आयन भी हैं (वे आयन जो स्वाद खट्टा बनाते हैं)। <b>दुर्बल</b> अम्ल बस थोड़ा टूटता है: उसके अधिकतर अणु साबुत रहते हैं।","sw.mostA":"यहाँ <b>{a}%</b> अणु अभिक्रिया करते हैं: इतने ज़्यादा कि यह लगभग प्रबल अम्ल जैसा काम करता है।","sw.mostB":"यहाँ <b>{a}%</b> अणु अभिक्रिया करते हैं: इतने ज़्यादा कि यह लगभग प्रबल क्षार जैसा काम करता है।","sw.tiny":"10,000 में से 1 से भी कम अणु अभिक्रिया करते हैं।","sw.only":"यहाँ केवल <b>{a}%</b> अणु अभिक्रिया करते हैं।","sw.share":"यहाँ <b>{a}%</b> अणु अभिक्रिया करते हैं।","sw.deg":"इस हिस्से को <b>वियोजन की मात्रा</b> कहते हैं।","sw.phAcid":"इसलिए pH <b>{ph}</b> है (अम्लीय, 7 से कम)।","sw.phBase":"इसलिए pH <b>{ph}</b> है (क्षारीय, 7 से अधिक)।","sw.phNA":"इसलिए pH <b>{ph}</b> है (लगभग 7, शुद्ध पानी जैसा: यह अम्ल इसे बदलने के लिए बहुत दुर्बल है)।","sw.phNB":"इसलिए pH <b>{ph}</b> है (लगभग 7, शुद्ध पानी जैसा: यह क्षार इसे बदलने के लिए बहुत दुर्बल है)।","sw.strA":"इतनी ही सांद्रता का प्रबल अम्ल pH {phs} देता।","sw.strAlo":"इतनी ही सांद्रता का प्रबल अम्ल pH {phs} देता (0 से कम: अत्यधिक अम्लीय)।","sw.strAhi":"इतनी ही सांद्रता का प्रबल अम्ल pH {phs} देता (14 से अधिक: अत्यधिक क्षारीय)।","sw.strB":"इतनी ही सांद्रता का प्रबल क्षार pH {phs} देता।","sw.strBlo":"इतनी ही सांद्रता का प्रबल क्षार pH {phs} देता (0 से कम: अत्यधिक अम्लीय)।","sw.strBhi":"इतनी ही सांद्रता का प्रबल क्षार pH {phs} देता (14 से अधिक: अत्यधिक क्षारीय)।","sw.tryA":"करके देखें: सांद्रता घटाइए और देखिए कि \"कितना आयनित होता है\" बढ़ता है, भले ही विलयन कम अम्लीय होता जाता है।","sw.tryB":"करके देखें: सांद्रता घटाइए और देखिए कि \"कितना आयनित होता है\" बढ़ता है, भले ही विलयन कम क्षारीय होता जाता है।",
  "gb.a1":"ब्रॉन्स्टेड–लौरी: अम्ल H⁺ देता है और क्षारक उसे ग्रहण करता है। अम्ल और H⁺ देने के बाद बचा भाग (उसका संयुग्मी क्षारक) संयुग्मी युग्म बनाते हैं; {e} में युग्म NH₄⁺/NH₃ और H₂O/OH⁻ हैं। पानी दोनों की तरह काम कर सकता है।",
  "gb.aq":"{e} में ब्रॉन्स्टेड–लौरी अम्ल कौन है, क्षारक कौन है, और दोनों संयुग्मी युग्म क्या हैं?",
  "gb.as1":"अम्ल H⁺ देता है; क्षारक लेता है",
  "gb.as2":"संयुग्मी युग्मों में एक H⁺ का अंतर होता है: {p} और {q}",
  "gb.aa":"अम्ल {a}, क्षारक {b}; युग्म {p}, {q}",
  "name":"आयनिक साम्य: Ka, Kb और वियोजन की मात्रा",
  "fsub":"दुर्बल अम्ल या क्षार केवल आंशिक रूप से आयनित होता है: Ka (या Kb) = α²c ÷ (1 − α); छोटे α के लिए α ≈ √(K ÷ c) (ओस्टवाल्ड तनुता नियम)",
  "idea":"प्रबल अम्ल पूरी तरह आयनों में टूट जाता है, पर ऐसीटिक अम्ल जैसा दुर्बल अम्ल HA ⇌ H⁺ + A⁻ साम्य पर पहुँचता है जिसमें अधिकतर अणु साबुत रहते हैं। आयनित होने वाला भाग वियोजन की मात्रा α है। Ka जितना छोटा (pKa जितना बड़ा), अम्ल उतना दुर्बल; तनु करने पर α बढ़ता है पर [H⁺] फिर भी घटता है। दुर्बल क्षार Kb और OH⁻ के साथ ऐसे ही काम करते हैं।",
  "p.t":"दुर्बल अम्ल या दुर्बल क्षार","p.pk":"pKa या pKb (= −log K)","p.c":"सांद्रता c",
  "ex.vinegar":"🥗 रसोई का सिरका कितना प्रबल?","ex.ammonia":"🧴 अमोनिया फ़र्श क्लीनर","ex.aspirin":"💊 आमाशय में ऐस्पिरिन","ex.lab":"🧪 प्रयोगशाला में दुर्बल बनाम प्रबल अम्ल",
  "w.acid":"दुर्बल अम्ल","w.base":"दुर्बल क्षार",
  "v.a":"वियोजन की मात्रा α","v.ap":"α ≈ √(K ÷ c)","v.phs":"प्रबल होता तो pH",
  "t1a":"Ka = {K} (pKa {pk})। {c} M विलयन में केवल α = {a} % HA अणु आयनित होते हैं, इसलिए [H⁺] = αc = {x} M।",
  "t1b":"Kb = {K} (pKb {pk})। {c} M विलयन में केवल α = {a} % क्षार अणु पानी से H⁺ लेते हैं, इसलिए [OH⁻] = αc = {x} M।",
  "t2a":"इसलिए pH = {ph}। इतनी ही सांद्रता का प्रबल अम्ल पूरा आयनित होकर pH {phs} देता।",
  "t2b":"इसलिए pOH = {poh} और pH = 14 − pOH = {ph}। इतनी ही सांद्रता का प्रबल क्षार pH {phs} देता।",
  "t2o":"ओस्टवाल्ड अनुमान α ≈ √(K ÷ c) = {ap} %: विलयन तनु कीजिए तो α बढ़ता है।",
  "t3":"पूछिए: इस विलयन को दस गुना तनु कीजिए। α बढ़ेगा या घटेगा? और pH? (α लगभग √10 ≈ 3.2 गुना बढ़ता है, पर [H⁺] फिर भी घटता है, इसलिए अम्ल का pH बढ़ता है।)",
  "t4.vinegar":"रसोई के सिरके में लगभग 5 % ऐसीटिक अम्ल (≈ 0.8 M) होता है, फिर भी किसी क्षण उसके केवल लगभग 0.5 % अणु आयनित होते हैं। इसीलिए यह भोजन में सुरक्षित है, जबकि इतनी ही सांद्रता का हाइड्रोक्लोरिक अम्ल नहीं।",
  "t4.ammonia":"अमोनिया क्लीनर दुर्बल क्षार है: अधिकतर NH₃ अणु के रूप में रहता है और थोड़ा ही NH₄⁺ और OH⁻ बनता है। क्लीनर कभी न मिलाएँ: अमोनिया और ब्लीच साथ में ज़हरीली गैसें छोड़ते हैं।",
  "t4.aspirin":"ऐस्पिरिन दुर्बल अम्ल है (pKa लगभग 3.5)। आमाशय पहले से अम्लीय है, उसका अतिरिक्त H⁺ साम्य को पीछे धकेलता है, इसलिए अधिकतर ऐस्पिरिन अनायनित रहती है। दवाएँ केवल डॉक्टर या लेबल के अनुसार ही लें।",
  "t4.lab":"0.1 M ऐसीटिक अम्ल और 0.1 M हाइड्रोक्लोरिक अम्ल की सांद्रता समान है, पर HCl पूरा आयनित है (pH 1) जबकि ऐसीटिक अम्ल केवल लगभग 1.3 % (pH ≈ 2.9)। प्रबल या दुर्बल होना α से तय होता है, सांद्रता से नहीं।",
  "c.sol":"α = {a} % अणु आयनित","c.few":"24 में से 1 से भी कम आयनित","c.alpha":"कितना आयनित होता है","c.weaka":"यह दुर्बल अम्ल","c.weakb":"यह दुर्बल क्षार","c.stronga":"प्रबल अम्ल","c.strongb":"प्रबल क्षार",
  "c.dil":"तनु करें → α बढ़े","c.phs":"प्रबल होता: pH {v}",
  "c.vinegar":"सिरका","c.ammonia":"फ़र्श क्लीनर","c.aspirin":"आमाशय","c.lab":"दुर्बल बनाम प्रबल",
  "q1a":"बोर्ड पर: Ka = {K} वाला दुर्बल अम्ल, {c} M। वियोजन की मात्रा α, [H⁺] और pH ज्ञात कीजिए।",
  "q1b":"बोर्ड पर: Kb = {K} वाला दुर्बल क्षार, {c} M। वियोजन की मात्रा α, [OH⁻] और pH ज्ञात कीजिए।",
  "q2":"एक दुर्बल अम्ल का Ka = {K} है। {c} M विलयन के लिए α और pH का अनुमान लगाइए (α ≈ √(Ka ÷ c) लें)।",
  "a2":"α ≈ {a} %, pH ≈ {ph}",
  "q3":"एक दुर्बल क्षार के {c} M विलयन का pH {ph} है। Kb ज्ञात कीजिए।",
  "q4":"एक दुर्बल अम्ल {a} % आयनित है। विलयन को {f} गुना तनु किया जाता है। नया α अनुमानित कीजिए।",
  "s4a":"ओस्टवाल्ड: α ≈ √(K ÷ c), इसलिए α √(तनुता) के अनुसार बढ़ता है"
 },
 te:{
  "sw.cmM":"లీటరుకు {x} మిల్లీమోల్‌లు","sw.cM":"{x} M (లీటరుకు మోల్‌లు)","sw.vinegar":"వంటింటి వెనిగర్‌లో ఎసిటిక్ ఆమ్లం ఉంటుంది.","sw.ammonia":"ఫ్లోర్ క్లీనర్‌లో అమ్మోనియా ఉంటుంది (క్లీనర్లను ఎప్పుడూ కలపకండి: కొన్ని మిశ్రమాలు విష వాయువు విడుదల చేస్తాయి).","sw.aspirin":"ఆస్పిరిన్ ఒక మందు, అది బలహీన ఆమ్లం (మందులను డాక్టర్ లేదా లేబుల్ చెప్పినట్లే వాడాలి).","sw.lab":"ప్రయోగశాలలో, ఉపాధ్యాయుడు బలహీన ఆమ్లాన్ని బలమైన ఆమ్లంతో పోలుస్తారు.","sw.boardA":"బోర్డు మీద: గాఢత {c} ఉన్న బలహీన ఆమ్లం, {pK} = {pk} (సంఖ్య ఎంత పెద్దదైతే ఆమ్లం అంత బలహీనం).","sw.boardB":"బోర్డు మీద: గాఢత {c} ఉన్న బలహీన క్షారం, {pK} = {pk} (సంఖ్య ఎంత పెద్దదైతే క్షారం అంత బలహీనం).","sw.strongB":"<b>బలమైన</b> క్షారం పూర్తిగా హైడ్రాక్సైడ్ అయాన్లను తయారు చేస్తుంది (వస్తువులను క్షారయుతం చేసే అయాన్లు). <b>బలహీన</b> క్షారం నీటి నుంచి కొద్దిగా మాత్రమే హైడ్రోజన్ తీసుకుంటుంది, కాబట్టి దానిలో చాలా భాగం పూర్తి అణువులుగానే ఉంటుంది.","sw.strongA":"<b>బలమైన</b> ఆమ్లం పూర్తిగా అయాన్లుగా విడిపోతుంది, వాటిలో హైడ్రోజన్ అయాన్లు కూడా ఉంటాయి (పుల్లని రుచి ఇచ్చేవి). <b>బలహీన</b> ఆమ్లం కొద్దిగా మాత్రమే విడిపోతుంది: దాని చాలా అణువులు అలాగే ఉంటాయి.","sw.mostA":"ఇక్కడ <b>{a}%</b> అణువులు చర్య జరుపుతాయి: ఎన్నో అణువులు చర్య జరపడం వల్ల ఇది దాదాపు బలమైన ఆమ్లంలా ప్రవర్తిస్తుంది.","sw.mostB":"ఇక్కడ <b>{a}%</b> అణువులు చర్య జరుపుతాయి: ఎన్నో అణువులు చర్య జరపడం వల్ల ఇది దాదాపు బలమైన క్షారంలా ప్రవర్తిస్తుంది.","sw.tiny":"10,000 అణువుల్లో 1 కంటే తక్కువ అణువులు చర్య జరుపుతాయి.","sw.only":"ఇక్కడ <b>{a}%</b> అణువులు మాత్రమే చర్య జరుపుతాయి.","sw.share":"ఇక్కడ <b>{a}%</b> అణువులు చర్య జరుపుతాయి.","sw.deg":"ఆ భాగాన్నే <b>విఘటన స్థాయి</b> అంటారు.","sw.phAcid":"కాబట్టి pH <b>{ph}</b> (ఆమ్లయుతం, 7 కంటే తక్కువ).","sw.phBase":"కాబట్టి pH <b>{ph}</b> (క్షారయుతం, 7 కంటే ఎక్కువ).","sw.phNA":"కాబట్టి pH <b>{ph}</b> (దాదాపు 7, స్వచ్ఛమైన నీటిలాగా: ఈ ఆమ్లం దాన్ని మార్చలేనంత బలహీనం).","sw.phNB":"కాబట్టి pH <b>{ph}</b> (దాదాపు 7, స్వచ్ఛమైన నీటిలాగా: ఈ క్షారం దాన్ని మార్చలేనంత బలహీనం).","sw.strA":"ఇదే గాఢత ఉన్న బలమైన ఆమ్లం pH {phs} ఇస్తుంది.","sw.strAlo":"ఇదే గాఢత ఉన్న బలమైన ఆమ్లం pH {phs} ఇస్తుంది (0 కంటే తక్కువ: అతి ఆమ్లయుతం).","sw.strAhi":"ఇదే గాఢత ఉన్న బలమైన ఆమ్లం pH {phs} ఇస్తుంది (14 కంటే ఎక్కువ: అతి క్షారయుతం).","sw.strB":"ఇదే గాఢత ఉన్న బలమైన క్షారం pH {phs} ఇస్తుంది.","sw.strBlo":"ఇదే గాఢత ఉన్న బలమైన క్షారం pH {phs} ఇస్తుంది (0 కంటే తక్కువ: అతి ఆమ్లయుతం).","sw.strBhi":"ఇదే గాఢత ఉన్న బలమైన క్షారం pH {phs} ఇస్తుంది (14 కంటే ఎక్కువ: అతి క్షారయుతం).","sw.tryA":"ప్రయత్నించండి: గాఢతను తగ్గించి, \"ఎంత అయనీకరణం చెందుతుంది\" పెరగడం చూడండి, ద్రావణం తక్కువ ఆమ్లయుతం అవుతున్నా కూడా.","sw.tryB":"ప్రయత్నించండి: గాఢతను తగ్గించి, \"ఎంత అయనీకరణం చెందుతుంది\" పెరగడం చూడండి, ద్రావణం తక్కువ క్షారయుతం అవుతున్నా కూడా.",
  "gb.a1":"బ్రాన్‌స్టెడ్–లౌరీ: ఆమ్లం H⁺ ఇస్తుంది, క్షారం దాన్ని గ్రహిస్తుంది. ఆమ్లం, H⁺ ఇచ్చాక మిగిలేది (దాని సంయుగ్మ క్షారం) సంయుగ్మ జంట అవుతాయి; {e} లో జంటలు NH₄⁺/NH₃, H₂O/OH⁻. నీరు రెండింటిలా పనిచేయగలదు.",
  "gb.aq":"{e} లో బ్రాన్‌స్టెడ్–లౌరీ ఆమ్లం ఏది, క్షారం ఏది, రెండు సంయుగ్మ జంటలు ఏవి?",
  "gb.as1":"ఆమ్లం H⁺ ను ఇస్తుంది; క్షారం తీసుకుంటుంది",
  "gb.as2":"సంయుగ్మ జంటల్లో ఒక H⁺ తేడా: {p}, {q}",
  "gb.aa":"ఆమ్లం {a}, క్షారం {b}; జంటలు {p}, {q}",
  "name":"అయానిక సమతాస్థితి: Ka, Kb, విఘటన స్థాయి",
  "fsub":"బలహీన ఆమ్లం లేదా క్షారం పాక్షికంగానే అయనీకరణం చెందుతుంది: Ka (లేదా Kb) = α²c ÷ (1 − α); చిన్న α కి α ≈ √(K ÷ c) (ఓస్ట్‌వాల్డ్ విలీనత నియమం)",
  "idea":"బలమైన ఆమ్లం పూర్తిగా అయాన్లుగా విడిపోతుంది, కానీ ఎసిటిక్ ఆమ్లం వంటి బలహీన ఆమ్లం HA ⇌ H⁺ + A⁻ సమతాస్థితికి చేరుతుంది, చాలా అణువులు అలాగే ఉంటాయి. అయనీకరణం చెందే భాగమే విఘటన స్థాయి α. Ka ఎంత చిన్నదో (pKa ఎంత పెద్దదో) ఆమ్లం అంత బలహీనం; విలీనం చేస్తే α పెరుగుతుంది, కానీ [H⁺] తగ్గుతూనే ఉంటుంది. బలహీన క్షారాలు Kb, OH⁻ తో ఇలాగే పనిచేస్తాయి.",
  "p.t":"బలహీన ఆమ్లం లేదా బలహీన క్షారం","p.pk":"pKa లేదా pKb (= −log K)","p.c":"గాఢత c",
  "ex.vinegar":"🥗 వంటింటి వెనిగర్ ఎంత బలమైనది?","ex.ammonia":"🧴 అమ్మోనియా ఫ్లోర్ క్లీనర్","ex.aspirin":"💊 జీర్ణాశయంలో ఆస్పిరిన్","ex.lab":"🧪 ప్రయోగశాలలో బలహీన, బలమైన ఆమ్లం",
  "w.acid":"బలహీన ఆమ్లం","w.base":"బలహీన క్షారం",
  "v.a":"విఘటన స్థాయి α","v.ap":"α ≈ √(K ÷ c)","v.phs":"బలమైనదైతే pH",
  "t1a":"Ka = {K} (pKa {pk}). {c} M ద్రావణంలో α = {a} % HA అణువులు మాత్రమే అయనీకరణం చెందుతాయి, కాబట్టి [H⁺] = αc = {x} M.",
  "t1b":"Kb = {K} (pKb {pk}). {c} M ద్రావణంలో α = {a} % క్షార అణువులు మాత్రమే నీటి నుంచి H⁺ తీసుకుంటాయి, కాబట్టి [OH⁻] = αc = {x} M.",
  "t2a":"కాబట్టి pH = {ph}. అదే గాఢత గల బలమైన ఆమ్లం పూర్తిగా అయనీకరణం చెంది pH {phs} ఇస్తుంది.",
  "t2b":"కాబట్టి pOH = {poh}, pH = 14 − pOH = {ph}. అదే గాఢత గల బలమైన క్షారం pH {phs} ఇస్తుంది.",
  "t2o":"ఓస్ట్‌వాల్డ్ అంచనా α ≈ √(K ÷ c) = {ap} %: ద్రావణాన్ని విలీనం చేస్తే α పెరుగుతుంది.",
  "t3":"అడగండి: ఈ ద్రావణాన్ని పది రెట్లు విలీనం చేయండి. α పెరుగుతుందా, తగ్గుతుందా? pH? (α దాదాపు √10 ≈ 3.2 రెట్లు పెరుగుతుంది, కానీ [H⁺] తగ్గుతుంది, కాబట్టి ఆమ్లం pH పెరుగుతుంది.)",
  "t4.vinegar":"వంటింటి వెనిగర్‌లో సుమారు 5 % ఎసిటిక్ ఆమ్లం (≈ 0.8 M) ఉంటుంది, అయినా ఏ క్షణంలోనైనా దాని అణువుల్లో దాదాపు 0.5 % మాత్రమే అయనీకరణం చెందుతాయి. అందుకే అది ఆహారంలో సురక్షితం, అదే గాఢత గల హైడ్రోక్లోరిక్ ఆమ్లం కాదు.",
  "t4.ammonia":"అమ్మోనియా క్లీనర్లు బలహీన క్షారం: చాలా NH₃ అణువులుగానే ఉంటుంది, కొద్దిగా మాత్రమే NH₄⁺, OH⁻ అవుతుంది. క్లీనర్లను ఎప్పుడూ కలపకండి: అమ్మోనియా, బ్లీచ్ కలిస్తే విష వాయువులు వస్తాయి.",
  "t4.aspirin":"ఆస్పిరిన్ బలహీన ఆమ్లం (pKa సుమారు 3.5). జీర్ణాశయం ముందే ఆమ్లయుతం, దాని అదనపు H⁺ సమతాస్థితిని వెనక్కి నెడుతుంది, కాబట్టి చాలా ఆస్పిరిన్ అయనీకరణం చెందదు. మందులను డాక్టర్ లేదా లేబుల్ చెప్పినట్లే వాడాలి.",
  "t4.lab":"0.1 M ఎసిటిక్ ఆమ్లం, 0.1 M హైడ్రోక్లోరిక్ ఆమ్లం గాఢత ఒకటే, కానీ HCl పూర్తిగా అయనీకరణం (pH 1), ఎసిటిక్ ఆమ్లం సుమారు 1.3 % మాత్రమే (pH ≈ 2.9). బలమైనదా, బలహీనమైనదా అనేది α తో నిర్ణయమవుతుంది, గాఢతతో కాదు.",
  "c.sol":"α = {a} % అణువులు అయనీకరణం","c.few":"24 లో 1 కంటే తక్కువ అయనీకరణం","c.alpha":"ఎంత అయనీకరణం చెందుతుంది","c.weaka":"ఈ బలహీన ఆమ్లం","c.weakb":"ఈ బలహీన క్షారం","c.stronga":"బలమైన ఆమ్లం","c.strongb":"బలమైన క్షారం",
  "c.dil":"విలీనం → α పెరుగుతుంది","c.phs":"బలమైనదైతే: pH {v}",
  "c.vinegar":"వెనిగర్","c.ammonia":"ఫ్లోర్ క్లీనర్","c.aspirin":"జీర్ణాశయం","c.lab":"బలహీన, బలమైన",
  "q1a":"బోర్డుపై: Ka = {K} గల బలహీన ఆమ్లం, {c} M. విఘటన స్థాయి α, [H⁺], pH కనుగొనండి.",
  "q1b":"బోర్డుపై: Kb = {K} గల బలహీన క్షారం, {c} M. విఘటన స్థాయి α, [OH⁻], pH కనుగొనండి.",
  "q2":"ఒక బలహీన ఆమ్లం Ka = {K}. {c} M ద్రావణానికి α, pH అంచనా వేయండి (α ≈ √(Ka ÷ c) వాడండి).",
  "a2":"α ≈ {a} %, pH ≈ {ph}",
  "q3":"ఒక బలహీన క్షారం {c} M ద్రావణం pH {ph}. Kb కనుగొనండి.",
  "q4":"ఒక బలహీన ఆమ్లం {a} % అయనీకరణం చెందింది. ద్రావణాన్ని {f} రెట్లు విలీనం చేశారు. కొత్త α అంచనా వేయండి.",
  "s4a":"ఓస్ట్‌వాల్డ్: α ≈ √(K ÷ c), కాబట్టి α √(విలీనత) ప్రకారం పెరుగుతుంది"
 },
 ta:{
  "sw.cmM":"லிட்டருக்கு {x} மில்லிமோல்","sw.cM":"{x} M (லிட்டருக்கு மோல்)","sw.vinegar":"சமையல் வினிகரில் அசிட்டிக் அமிலம் உள்ளது.","sw.ammonia":"தரை சுத்தப்படுத்தியில் அம்மோனியா உள்ளது (சுத்தப்படுத்திகளை ஒருபோதும் கலக்காதீர்கள்: சில கலவைகள் நச்சு வாயுவை வெளியிடும்).","sw.aspirin":"ஆஸ்பிரின் ஒரு மருந்து, அது வலிமை குறைந்த அமிலம் (மருந்துகளை மருத்துவர் அல்லது லேபிள் சொல்வது போல் மட்டுமே எடுத்துக்கொள்ளுங்கள்).","sw.lab":"ஆய்வகத்தில், ஆசிரியர் வலிமை குறைந்த அமிலத்தை வலிமை மிகு அமிலத்துடன் ஒப்பிடுகிறார்.","sw.boardA":"பலகையில்: செறிவு {c} உள்ள வலிமை குறைந்த அமிலம், {pK} = {pk} (எண் பெரியதாக இருந்தால் அமிலம் அவ்வளவு வலிமை குறைந்தது).","sw.boardB":"பலகையில்: செறிவு {c} உள்ள வலிமை குறைந்த காரம், {pK} = {pk} (எண் பெரியதாக இருந்தால் காரம் அவ்வளவு வலிமை குறைந்தது).","sw.strongB":"<b>வலிமை மிகு</b> காரம் முழுமையாக ஹைட்ராக்சைடு அயனிகளை உருவாக்குகிறது (பொருட்களைக் காரத்தன்மை உடையதாக்கும் அயனிகள்). <b>வலிமை குறைந்த</b> காரம் நீரிலிருந்து சிறிதளவே ஹைட்ரஜனை எடுக்கிறது, எனவே அதன் பெரும்பகுதி முழு மூலக்கூறுகளாகவே இருக்கிறது.","sw.strongA":"<b>வலிமை மிகு</b> அமிலம் முழுவதும் அயனிகளாகப் பிரிகிறது, அவற்றில் ஹைட்ரஜன் அயனிகளும் உண்டு (புளிப்புச் சுவை தருபவை). <b>வலிமை குறைந்த</b> அமிலம் சிறிதளவே பிரிகிறது: அதன் பெரும்பாலான மூலக்கூறுகள் முழுமையாகவே இருக்கின்றன.","sw.mostA":"இங்கே <b>{a}%</b> மூலக்கூறுகள் வினைபுரிகின்றன: இவ்வளவு அதிகம் என்பதால் இது ஏறக்குறைய வலிமை மிகு அமிலம் போலச் செயல்படுகிறது.","sw.mostB":"இங்கே <b>{a}%</b> மூலக்கூறுகள் வினைபுரிகின்றன: இவ்வளவு அதிகம் என்பதால் இது ஏறக்குறைய வலிமை மிகு காரம் போலச் செயல்படுகிறது.","sw.tiny":"10,000 மூலக்கூறுகளில் 1 ஐ விடக் குறைவானவையே வினைபுரிகின்றன.","sw.only":"இங்கே <b>{a}%</b> மூலக்கூறுகள் மட்டுமே வினைபுரிகின்றன.","sw.share":"இங்கே <b>{a}%</b> மூலக்கூறுகள் வினைபுரிகின்றன.","sw.deg":"அந்தப் பங்கே <b>பிரிகை அளவு</b> எனப்படும்.","sw.phAcid":"எனவே pH <b>{ph}</b> (அமிலத்தன்மை, 7 க்குக் கீழே).","sw.phBase":"எனவே pH <b>{ph}</b> (காரத்தன்மை, 7 க்கு மேலே).","sw.phNA":"எனவே pH <b>{ph}</b> (ஏறக்குறைய 7, தூய நீர் போல: இந்த அமிலம் அதை மாற்ற முடியாத அளவு வலிமை குறைந்தது).","sw.phNB":"எனவே pH <b>{ph}</b> (ஏறக்குறைய 7, தூய நீர் போல: இந்தக் காரம் அதை மாற்ற முடியாத அளவு வலிமை குறைந்தது).","sw.strA":"இதே செறிவுள்ள வலிமை மிகு அமிலம் pH {phs} தரும்.","sw.strAlo":"இதே செறிவுள்ள வலிமை மிகு அமிலம் pH {phs} தரும் (0 க்குக் கீழே: மிகக் கடும் அமிலத்தன்மை).","sw.strAhi":"இதே செறிவுள்ள வலிமை மிகு அமிலம் pH {phs} தரும் (14 க்கு மேலே: மிகக் கடும் காரத்தன்மை).","sw.strB":"இதே செறிவுள்ள வலிமை மிகு காரம் pH {phs} தரும்.","sw.strBlo":"இதே செறிவுள்ள வலிமை மிகு காரம் pH {phs} தரும் (0 க்குக் கீழே: மிகக் கடும் அமிலத்தன்மை).","sw.strBhi":"இதே செறிவுள்ள வலிமை மிகு காரம் pH {phs} தரும் (14 க்கு மேலே: மிகக் கடும் காரத்தன்மை).","sw.tryA":"முயன்று பாருங்கள்: செறிவைக் குறைத்து, \"எவ்வளவு அயனியாகிறது\" கூடுவதைப் பாருங்கள், கரைசல் குறைந்த அமிலத்தன்மை அடைந்தாலும் கூட.","sw.tryB":"முயன்று பாருங்கள்: செறிவைக் குறைத்து, \"எவ்வளவு அயனியாகிறது\" கூடுவதைப் பாருங்கள், கரைசல் குறைந்த காரத்தன்மை அடைந்தாலும் கூட.",
  "gb.a1":"பிரான்ஸ்டெட்–லௌரி: அமிலம் H⁺ ஐத் தருகிறது, காரம் அதை ஏற்கிறது. அமிலமும், H⁺ தந்தபின் மீதமுள்ளதும் (அதன் இணைக் காரம்) இணை இரட்டை ஆகின்றன; {e} இல் இரட்டைகள் NH₄⁺/NH₃, H₂O/OH⁻. நீர் இரண்டாகவும் செயல்படலாம்.",
  "gb.aq":"{e} இல் பிரான்ஸ்டெட்–லௌரி அமிலம் எது, காரம் எது, இரண்டு இணை இரட்டைகள் எவை?",
  "gb.as1":"அமிலம் H⁺ ஐத் தருகிறது; காரம் ஏற்கிறது",
  "gb.as2":"இணை இரட்டைகள் ஒரு H⁺ ஆல் வேறுபடுகின்றன: {p}, {q}",
  "gb.aa":"அமிலம் {a}, காரம் {b}; இரட்டைகள் {p}, {q}",
  "name":"அயனிச் சமநிலை: Ka, Kb, பிரிகை அளவு",
  "fsub":"வலிமை குறைந்த அமிலம் அல்லது காரம் பகுதியளவே அயனியாகும்: Ka (அல்லது Kb) = α²c ÷ (1 − α); சிறிய α க்கு α ≈ √(K ÷ c) (ஆஸ்ட்வால்டு நீர்த்தல் விதி)",
  "idea":"வலிமை மிகு அமிலம் முழுவதும் அயனிகளாகப் பிரிகிறது; ஆனால் அசிட்டிக் அமிலம் போன்ற வலிமை குறைந்த அமிலம் HA ⇌ H⁺ + A⁻ சமநிலையை அடைகிறது, பெரும்பாலான மூலக்கூறுகள் முழுமையாகவே இருக்கின்றன. அயனியாகும் பகுதியே பிரிகை அளவு α. Ka சிறியதாக (pKa பெரியதாக) இருக்க அமிலம் வலிமை குறைந்தது; நீர்த்தால் α கூடும், ஆனால் [H⁺] குறைந்துகொண்டே இருக்கும். வலிமை குறைந்த காரங்கள் Kb, OH⁻ உடன் இதேபோல் செயல்படுகின்றன.",
  "p.t":"வலிமை குறைந்த அமிலம் அல்லது காரம்","p.pk":"pKa அல்லது pKb (= −log K)","p.c":"செறிவு c",
  "ex.vinegar":"🥗 சமையல் வினிகர் எவ்வளவு வலிமையானது?","ex.ammonia":"🧴 அம்மோனியா தரை சுத்தப்படுத்தி","ex.aspirin":"💊 இரைப்பையில் ஆஸ்பிரின்","ex.lab":"🧪 ஆய்வகத்தில் வலிமை குறைந்த, மிகு அமிலம்",
  "w.acid":"வலிமை குறைந்த அமிலம்","w.base":"வலிமை குறைந்த காரம்",
  "v.a":"பிரிகை அளவு α","v.ap":"α ≈ √(K ÷ c)","v.phs":"வலிமை மிகுந்ததாயின் pH",
  "t1a":"Ka = {K} (pKa {pk}). {c} M கரைசலில் α = {a} % HA மூலக்கூறுகள் மட்டுமே அயனியாகின்றன; எனவே [H⁺] = αc = {x} M.",
  "t1b":"Kb = {K} (pKb {pk}). {c} M கரைசலில் α = {a} % கார மூலக்கூறுகள் மட்டுமே நீரிலிருந்து H⁺ ஐப் பெறுகின்றன; எனவே [OH⁻] = αc = {x} M.",
  "t2a":"எனவே pH = {ph}. அதே செறிவுள்ள வலிமை மிகு அமிலம் முழுவதும் அயனியாகி pH {phs} தரும்.",
  "t2b":"எனவே pOH = {poh}, pH = 14 − pOH = {ph}. அதே செறிவுள்ள வலிமை மிகு காரம் pH {phs} தரும்.",
  "t2o":"ஆஸ்ட்வால்டு மதிப்பீடு α ≈ √(K ÷ c) = {ap} %: கரைசலை நீர்த்தால் α கூடும்.",
  "t3":"கேளுங்கள்: இந்தக் கரைசலைப் பத்து மடங்கு நீர்த்தால் α கூடுமா, குறையுமா? pH? (α சுமார் √10 ≈ 3.2 மடங்கு கூடும்; ஆனால் [H⁺] குறையும், எனவே அமிலத்தின் pH கூடும்.)",
  "t4.vinegar":"சமையல் வினிகரில் சுமார் 5 % அசிட்டிக் அமிலம் (≈ 0.8 M) உள்ளது; ஆனாலும் எந்த நேரத்திலும் அதன் மூலக்கூறுகளில் சுமார் 0.5 % மட்டுமே அயனியாகியுள்ளன. அதனால் அது உணவில் பாதுகாப்பானது; அதே செறிவுள்ள ஹைட்ரோகுளோரிக் அமிலம் அல்ல.",
  "t4.ammonia":"அம்மோனியா சுத்தப்படுத்திகள் வலிமை குறைந்த காரம்: பெரும்பாலான NH₃ மூலக்கூறுகளாகவே இருக்கும், சிறிதளவே NH₄⁺, OH⁻ ஆகும். சுத்தப்படுத்திகளை ஒருபோதும் கலக்காதீர்கள்: அம்மோனியாவும் ப்ளீச்சும் சேர்ந்தால் நச்சு வாயுக்கள் வெளியாகும்.",
  "t4.aspirin":"ஆஸ்பிரின் வலிமை குறைந்த அமிலம் (pKa சுமார் 3.5). இரைப்பை ஏற்கெனவே அமிலத்தன்மை உடையது; அதன் கூடுதல் H⁺ சமநிலையைப் பின்னோக்கித் தள்ளுவதால் பெரும்பாலான ஆஸ்பிரின் அயனியாகாமல் இருக்கும். மருந்துகளை மருத்துவர் அல்லது சீட்டு கூறியபடியே எடுக்க வேண்டும்.",
  "t4.lab":"0.1 M அசிட்டிக் அமிலமும் 0.1 M ஹைட்ரோகுளோரிக் அமிலமும் ஒரே செறிவு; ஆனால் HCl முழுவதும் அயனியாகிறது (pH 1), அசிட்டிக் அமிலம் சுமார் 1.3 % மட்டுமே (pH ≈ 2.9). வலிமை α ஐப் பொறுத்தது, செறிவை அல்ல.",
  "c.sol":"α = {a} % மூலக்கூறுகள் அயனியாகின","c.few":"24 இல் 1 க்கும் குறைவாக அயனியாகின","c.alpha":"எவ்வளவு அயனியாகிறது","c.weaka":"இந்த வலிமை குறைந்த அமிலம்","c.weakb":"இந்த வலிமை குறைந்த காரம்","c.stronga":"வலிமை மிகு அமிலம்","c.strongb":"வலிமை மிகு காரம்",
  "c.dil":"நீர்த்தல் → α கூடும்","c.phs":"வலிமை மிகுந்தது: pH {v}",
  "c.vinegar":"வினிகர்","c.ammonia":"தரை சுத்தப்படுத்தி","c.aspirin":"இரைப்பை","c.lab":"குறைந்த, மிகு",
  "q1a":"பலகையில்: Ka = {K} உள்ள வலிமை குறைந்த அமிலம், {c} M. பிரிகை அளவு α, [H⁺], pH காண்க.",
  "q1b":"பலகையில்: Kb = {K} உள்ள வலிமை குறைந்த காரம், {c} M. பிரிகை அளவு α, [OH⁻], pH காண்க.",
  "q2":"ஒரு வலிமை குறைந்த அமிலத்தின் Ka = {K}. {c} M கரைசலுக்கு α, pH மதிப்பிடுக (α ≈ √(Ka ÷ c) பயன்படுத்துக).",
  "a2":"α ≈ {a} %, pH ≈ {ph}",
  "q3":"ஒரு வலிமை குறைந்த காரத்தின் {c} M கரைசலின் pH {ph}. Kb காண்க.",
  "q4":"ஒரு வலிமை குறைந்த அமிலம் {a} % அயனியாகியுள்ளது. கரைசல் {f} மடங்கு நீர்க்கப்படுகிறது. புதிய α ஐ மதிப்பிடுக.",
  "s4a":"ஆஸ்ட்வால்டு: α ≈ √(K ÷ c), எனவே α √(நீர்த்தல்) ஆகக் கூடும்"
 },
 kn:{
  "sw.cmM":"ಲೀಟರಿಗೆ {x} ಮಿಲಿಮೋಲ್","sw.cM":"{x} M (ಲೀಟರಿಗೆ ಮೋಲ್)","sw.vinegar":"ಅಡುಗೆಮನೆಯ ವಿನೆಗರ್‌ನಲ್ಲಿ ಅಸಿಟಿಕ್ ಆಮ್ಲ ಇರುತ್ತದೆ.","sw.ammonia":"ನೆಲ ಸ್ವಚ್ಛಕದಲ್ಲಿ ಅಮೋನಿಯಾ ಇರುತ್ತದೆ (ಸ್ವಚ್ಛಕಗಳನ್ನು ಎಂದಿಗೂ ಬೆರೆಸಬೇಡಿ: ಕೆಲವು ಮಿಶ್ರಣಗಳು ವಿಷಾನಿಲ ಬಿಡುತ್ತವೆ).","sw.aspirin":"ಆಸ್ಪಿರಿನ್ ಒಂದು ಔಷಧ, ಅದು ದುರ್ಬಲ ಆಮ್ಲ (ಔಷಧಗಳನ್ನು ವೈದ್ಯರು ಅಥವಾ ಲೇಬಲ್ ಹೇಳಿದಂತೆ ಮಾತ್ರ ತೆಗೆದುಕೊಳ್ಳಿ).","sw.lab":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ, ಶಿಕ್ಷಕರು ದುರ್ಬಲ ಆಮ್ಲವನ್ನು ಪ್ರಬಲ ಆಮ್ಲದೊಂದಿಗೆ ಹೋಲಿಸುತ್ತಾರೆ.","sw.boardA":"ಫಲಕದಲ್ಲಿ: ಸಾರತೆ {c} ಇರುವ ದುರ್ಬಲ ಆಮ್ಲ, {pK} = {pk} (ಸಂಖ್ಯೆ ದೊಡ್ಡದಾದಷ್ಟೂ ಆಮ್ಲ ಹೆಚ್ಚು ದುರ್ಬಲ).","sw.boardB":"ಫಲಕದಲ್ಲಿ: ಸಾರತೆ {c} ಇರುವ ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲ, {pK} = {pk} (ಸಂಖ್ಯೆ ದೊಡ್ಡದಾದಷ್ಟೂ ಪ್ರತ್ಯಾಮ್ಲ ಹೆಚ್ಚು ದುರ್ಬಲ).","sw.strongB":"<b>ಪ್ರಬಲ</b> ಪ್ರತ್ಯಾಮ್ಲ ಸಂಪೂರ್ಣವಾಗಿ ಹೈಡ್ರಾಕ್ಸೈಡ್ ಅಯಾನುಗಳನ್ನು ಮಾಡುತ್ತದೆ (ವಸ್ತುಗಳನ್ನು ಪ್ರತ್ಯಾಮ್ಲೀಯವಾಗಿಸುವ ಅಯಾನುಗಳು). <b>ದುರ್ಬಲ</b> ಪ್ರತ್ಯಾಮ್ಲ ನೀರಿನಿಂದ ಸ್ವಲ್ಪವೇ ಹೈಡ್ರೋಜನ್ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದರ ಹೆಚ್ಚಿನ ಭಾಗ ಪೂರ್ಣ ಅಣುಗಳಾಗಿಯೇ ಉಳಿಯುತ್ತದೆ.","sw.strongA":"<b>ಪ್ರಬಲ</b> ಆಮ್ಲ ಸಂಪೂರ್ಣವಾಗಿ ಅಯಾನುಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ, ಅವುಗಳಲ್ಲಿ ಹೈಡ್ರೋಜನ್ ಅಯಾನುಗಳೂ ಇವೆ (ಹುಳಿ ರುಚಿ ಕೊಡುವವು). <b>ದುರ್ಬಲ</b> ಆಮ್ಲ ಸ್ವಲ್ಪವೇ ಒಡೆಯುತ್ತದೆ: ಅದರ ಹೆಚ್ಚಿನ ಅಣುಗಳು ಹಾಗೆಯೇ ಉಳಿಯುತ್ತವೆ.","sw.mostA":"ಇಲ್ಲಿ <b>{a}%</b> ಅಣುಗಳು ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತವೆ: ಇಷ್ಟು ಹೆಚ್ಚು ಇರುವುದರಿಂದ ಇದು ಬಹುತೇಕ ಪ್ರಬಲ ಆಮ್ಲದಂತೆ ವರ್ತಿಸುತ್ತದೆ.","sw.mostB":"ಇಲ್ಲಿ <b>{a}%</b> ಅಣುಗಳು ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತವೆ: ಇಷ್ಟು ಹೆಚ್ಚು ಇರುವುದರಿಂದ ಇದು ಬಹುತೇಕ ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲದಂತೆ ವರ್ತಿಸುತ್ತದೆ.","sw.tiny":"10,000 ಅಣುಗಳಲ್ಲಿ 1 ಕ್ಕಿಂತ ಕಡಿಮೆ ಅಣುಗಳು ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತವೆ.","sw.only":"ಇಲ್ಲಿ <b>{a}%</b> ಅಣುಗಳು ಮಾತ್ರ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತವೆ.","sw.share":"ಇಲ್ಲಿ <b>{a}%</b> ಅಣುಗಳು ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತವೆ.","sw.deg":"ಆ ಪಾಲನ್ನೇ <b>ವಿಯೋಜನ ಪ್ರಮಾಣ</b> ಎನ್ನುತ್ತಾರೆ.","sw.phAcid":"ಆದ್ದರಿಂದ pH <b>{ph}</b> (ಆಮ್ಲೀಯ, 7 ಕ್ಕಿಂತ ಕಡಿಮೆ).","sw.phBase":"ಆದ್ದರಿಂದ pH <b>{ph}</b> (ಪ್ರತ್ಯಾಮ್ಲೀಯ, 7 ಕ್ಕಿಂತ ಹೆಚ್ಚು).","sw.phNA":"ಆದ್ದರಿಂದ pH <b>{ph}</b> (ಸುಮಾರು 7, ಶುದ್ಧ ನೀರಿನಂತೆ: ಈ ಆಮ್ಲ ಅದನ್ನು ಬದಲಿಸಲಾಗದಷ್ಟು ದುರ್ಬಲ).","sw.phNB":"ಆದ್ದರಿಂದ pH <b>{ph}</b> (ಸುಮಾರು 7, ಶುದ್ಧ ನೀರಿನಂತೆ: ಈ ಪ್ರತ್ಯಾಮ್ಲ ಅದನ್ನು ಬದಲಿಸಲಾಗದಷ್ಟು ದುರ್ಬಲ).","sw.strA":"ಇದೇ ಸಾರತೆಯ ಪ್ರಬಲ ಆಮ್ಲ pH {phs} ಕೊಡುತ್ತಿತ್ತು.","sw.strAlo":"ಇದೇ ಸಾರತೆಯ ಪ್ರಬಲ ಆಮ್ಲ pH {phs} ಕೊಡುತ್ತಿತ್ತು (0 ಕ್ಕಿಂತ ಕಡಿಮೆ: ಅತಿ ಆಮ್ಲೀಯ).","sw.strAhi":"ಇದೇ ಸಾರತೆಯ ಪ್ರಬಲ ಆಮ್ಲ pH {phs} ಕೊಡುತ್ತಿತ್ತು (14 ಕ್ಕಿಂತ ಹೆಚ್ಚು: ಅತಿ ಪ್ರತ್ಯಾಮ್ಲೀಯ).","sw.strB":"ಇದೇ ಸಾರತೆಯ ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ pH {phs} ಕೊಡುತ್ತಿತ್ತು.","sw.strBlo":"ಇದೇ ಸಾರತೆಯ ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ pH {phs} ಕೊಡುತ್ತಿತ್ತು (0 ಕ್ಕಿಂತ ಕಡಿಮೆ: ಅತಿ ಆಮ್ಲೀಯ).","sw.strBhi":"ಇದೇ ಸಾರತೆಯ ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ pH {phs} ಕೊಡುತ್ತಿತ್ತು (14 ಕ್ಕಿಂತ ಹೆಚ್ಚು: ಅತಿ ಪ್ರತ್ಯಾಮ್ಲೀಯ).","sw.tryA":"ಪ್ರಯತ್ನಿಸಿ: ಸಾರತೆಯನ್ನು ಕಡಿಮೆ ಮಾಡಿ, \"ಎಷ್ಟು ಅಯಾನೀಕರಣಗೊಳ್ಳುತ್ತದೆ\" ಹೆಚ್ಚುವುದನ್ನು ನೋಡಿ, ದ್ರಾವಣ ಕಡಿಮೆ ಆಮ್ಲೀಯವಾಗುತ್ತಿದ್ದರೂ ಸಹ.","sw.tryB":"ಪ್ರಯತ್ನಿಸಿ: ಸಾರತೆಯನ್ನು ಕಡಿಮೆ ಮಾಡಿ, \"ಎಷ್ಟು ಅಯಾನೀಕರಣಗೊಳ್ಳುತ್ತದೆ\" ಹೆಚ್ಚುವುದನ್ನು ನೋಡಿ, ದ್ರಾವಣ ಕಡಿಮೆ ಪ್ರತ್ಯಾಮ್ಲೀಯವಾಗುತ್ತಿದ್ದರೂ ಸಹ.",
  "gb.a1":"ಬ್ರಾನ್‌ಸ್ಟೆಡ್–ಲೌರಿ: ಆಮ್ಲ H⁺ ನೀಡುತ್ತದೆ, ಪ್ರತ್ಯಾಮ್ಲ ಅದನ್ನು ಸ್ವೀಕರಿಸುತ್ತದೆ. ಆಮ್ಲ ಮತ್ತು H⁺ ನೀಡಿದ ನಂತರ ಉಳಿದದ್ದು (ಅದರ ಸಂಯುಗ್ಮ ಪ್ರತ್ಯಾಮ್ಲ) ಸಂಯುಗ್ಮ ಜೋಡಿ; {e} ನಲ್ಲಿ ಜೋಡಿಗಳು NH₄⁺/NH₃ ಮತ್ತು H₂O/OH⁻. ನೀರು ಎರಡರಂತೆಯೂ ವರ್ತಿಸಬಲ್ಲದು.",
  "gb.aq":"{e} ನಲ್ಲಿ ಬ್ರಾನ್‌ಸ್ಟೆಡ್–ಲೌರಿ ಆಮ್ಲ ಯಾವುದು, ಪ್ರತ್ಯಾಮ್ಲ ಯಾವುದು, ಎರಡು ಸಂಯುಗ್ಮ ಜೋಡಿಗಳು ಯಾವುವು?",
  "gb.as1":"ಆಮ್ಲ H⁺ ನೀಡುತ್ತದೆ; ಪ್ರತ್ಯಾಮ್ಲ ಪಡೆಯುತ್ತದೆ",
  "gb.as2":"ಸಂಯುಗ್ಮ ಜೋಡಿಗಳಲ್ಲಿ ಒಂದು H⁺ ವ್ಯತ್ಯಾಸ: {p}, {q}",
  "gb.aa":"ಆಮ್ಲ {a}, ಪ್ರತ್ಯಾಮ್ಲ {b}; ಜೋಡಿಗಳು {p}, {q}",
  "name":"ಅಯಾನಿಕ ಸಮತೋಲನ: Ka, Kb ಮತ್ತು ವಿಯೋಜನ ಪ್ರಮಾಣ",
  "fsub":"ದುರ್ಬಲ ಆಮ್ಲ ಅಥವಾ ಪ್ರತ್ಯಾಮ್ಲ ಭಾಗಶಃ ಮಾತ್ರ ಅಯಾನೀಕರಣಗೊಳ್ಳುತ್ತದೆ: Ka (ಅಥವಾ Kb) = α²c ÷ (1 − α); ಸಣ್ಣ α ಗೆ α ≈ √(K ÷ c) (ಓಸ್ಟ್‌ವಾಲ್ಡ್ ದುರ್ಬಲೀಕರಣ ನಿಯಮ)",
  "idea":"ಪ್ರಬಲ ಆಮ್ಲ ಸಂಪೂರ್ಣವಾಗಿ ಅಯಾನುಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ, ಆದರೆ ಅಸಿಟಿಕ್ ಆಮ್ಲದಂತಹ ದುರ್ಬಲ ಆಮ್ಲ HA ⇌ H⁺ + A⁻ ಸಮತೋಲನ ತಲುಪುತ್ತದೆ, ಹೆಚ್ಚಿನ ಅಣುಗಳು ಹಾಗೆಯೇ ಉಳಿಯುತ್ತವೆ. ಅಯಾನೀಕರಣಗೊಳ್ಳುವ ಭಾಗವೇ ವಿಯೋಜನ ಪ್ರಮಾಣ α. Ka ಎಷ್ಟು ಚಿಕ್ಕದೋ (pKa ಎಷ್ಟು ದೊಡ್ಡದೋ) ಆಮ್ಲ ಅಷ್ಟು ದುರ್ಬಲ; ದುರ್ಬಲಗೊಳಿಸಿದರೆ α ಹೆಚ್ಚುತ್ತದೆ, ಆದರೆ [H⁺] ಕಡಿಮೆಯಾಗುತ್ತಲೇ ಇರುತ್ತದೆ. ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲಗಳು Kb, OH⁻ ಜೊತೆ ಹೀಗೆಯೇ ಕೆಲಸ ಮಾಡುತ್ತವೆ.",
  "p.t":"ದುರ್ಬಲ ಆಮ್ಲ ಅಥವಾ ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲ","p.pk":"pKa ಅಥವಾ pKb (= −log K)","p.c":"ಸಾರತೆ c",
  "ex.vinegar":"🥗 ಅಡುಗೆಮನೆಯ ವಿನೆಗರ್ ಎಷ್ಟು ಪ್ರಬಲ?","ex.ammonia":"🧴 ಅಮೋನಿಯಾ ನೆಲ ಕ್ಲೀನರ್","ex.aspirin":"💊 ಜಠರದಲ್ಲಿ ಆಸ್ಪಿರಿನ್","ex.lab":"🧪 ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ದುರ್ಬಲ ಮತ್ತು ಪ್ರಬಲ ಆಮ್ಲ",
  "w.acid":"ದುರ್ಬಲ ಆಮ್ಲ","w.base":"ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲ",
  "v.a":"ವಿಯೋಜನ ಪ್ರಮಾಣ α","v.ap":"α ≈ √(K ÷ c)","v.phs":"ಪ್ರಬಲವಾಗಿದ್ದರೆ pH",
  "t1a":"Ka = {K} (pKa {pk}). {c} M ದ್ರಾವಣದಲ್ಲಿ α = {a} % HA ಅಣುಗಳು ಮಾತ್ರ ಅಯಾನೀಕರಣಗೊಳ್ಳುತ್ತವೆ, ಆದ್ದರಿಂದ [H⁺] = αc = {x} M.",
  "t1b":"Kb = {K} (pKb {pk}). {c} M ದ್ರಾವಣದಲ್ಲಿ α = {a} % ಪ್ರತ್ಯಾಮ್ಲ ಅಣುಗಳು ಮಾತ್ರ ನೀರಿನಿಂದ H⁺ ಪಡೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ [OH⁻] = αc = {x} M.",
  "t2a":"ಆದ್ದರಿಂದ pH = {ph}. ಅದೇ ಸಾರತೆಯ ಪ್ರಬಲ ಆಮ್ಲ ಪೂರ್ತಿ ಅಯಾನೀಕರಣಗೊಂಡು pH {phs} ನೀಡುತ್ತಿತ್ತು.",
  "t2b":"ಆದ್ದರಿಂದ pOH = {poh}, pH = 14 − pOH = {ph}. ಅದೇ ಸಾರತೆಯ ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ pH {phs} ನೀಡುತ್ತಿತ್ತು.",
  "t2o":"ಓಸ್ಟ್‌ವಾಲ್ಡ್ ಅಂದಾಜು α ≈ √(K ÷ c) = {ap} %: ದ್ರಾವಣ ದುರ್ಬಲಗೊಳಿಸಿದರೆ α ಹೆಚ್ಚುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಈ ದ್ರಾವಣವನ್ನು ಹತ್ತು ಪಟ್ಟು ದುರ್ಬಲಗೊಳಿಸಿದರೆ α ಹೆಚ್ಚುತ್ತದೆಯೇ, ಕಡಿಮೆಯಾಗುತ್ತದೆಯೇ? pH? (α ಸುಮಾರು √10 ≈ 3.2 ಪಟ್ಟು ಹೆಚ್ಚುತ್ತದೆ, ಆದರೆ [H⁺] ಕಡಿಮೆಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಆಮ್ಲದ pH ಏರುತ್ತದೆ.)",
  "t4.vinegar":"ಅಡುಗೆಮನೆಯ ವಿನೆಗರ್‌ನಲ್ಲಿ ಸುಮಾರು 5 % ಅಸಿಟಿಕ್ ಆಮ್ಲ (≈ 0.8 M) ಇದೆ, ಆದರೂ ಯಾವುದೇ ಕ್ಷಣದಲ್ಲಿ ಅದರ ಅಣುಗಳಲ್ಲಿ ಸುಮಾರು 0.5 % ಮಾತ್ರ ಅಯಾನೀಕರಣಗೊಂಡಿರುತ್ತವೆ. ಆದ್ದರಿಂದ ಅದು ಆಹಾರದಲ್ಲಿ ಸುರಕ್ಷಿತ, ಅದೇ ಸಾರತೆಯ ಹೈಡ್ರೋಕ್ಲೋರಿಕ್ ಆಮ್ಲ ಅಲ್ಲ.",
  "t4.ammonia":"ಅಮೋನಿಯಾ ಕ್ಲೀನರ್‌ಗಳು ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲ: ಹೆಚ್ಚಿನ NH₃ ಅಣುಗಳಾಗಿಯೇ ಉಳಿಯುತ್ತದೆ, ಸ್ವಲ್ಪ ಮಾತ್ರ NH₄⁺, OH⁻ ಆಗುತ್ತದೆ. ಕ್ಲೀನರ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಬೆರೆಸಬೇಡಿ: ಅಮೋನಿಯಾ ಮತ್ತು ಬ್ಲೀಚ್ ಸೇರಿದರೆ ವಿಷಕಾರಿ ಅನಿಲಗಳು ಬರುತ್ತವೆ.",
  "t4.aspirin":"ಆಸ್ಪಿರಿನ್ ದುರ್ಬಲ ಆಮ್ಲ (pKa ಸುಮಾರು 3.5). ಜಠರ ಮೊದಲೇ ಆಮ್ಲೀಯ; ಅದರ ಹೆಚ್ಚುವರಿ H⁺ ಸಮತೋಲನವನ್ನು ಹಿಂದಕ್ಕೆ ತಳ್ಳುವುದರಿಂದ ಹೆಚ್ಚಿನ ಆಸ್ಪಿರಿನ್ ಅಯಾನೀಕರಣಗೊಳ್ಳದೆ ಉಳಿಯುತ್ತದೆ. ಔಷಧಗಳನ್ನು ವೈದ್ಯರು ಅಥವಾ ಲೇಬಲ್ ಹೇಳಿದಂತೆ ಮಾತ್ರ ತೆಗೆದುಕೊಳ್ಳಿ.",
  "t4.lab":"0.1 M ಅಸಿಟಿಕ್ ಆಮ್ಲ ಮತ್ತು 0.1 M ಹೈಡ್ರೋಕ್ಲೋರಿಕ್ ಆಮ್ಲದ ಸಾರತೆ ಒಂದೇ, ಆದರೆ HCl ಸಂಪೂರ್ಣ ಅಯಾನೀಕರಣ (pH 1), ಅಸಿಟಿಕ್ ಆಮ್ಲ ಸುಮಾರು 1.3 % ಮಾತ್ರ (pH ≈ 2.9). ಪ್ರಬಲ ಅಥವಾ ದುರ್ಬಲ ಎಂಬುದು α ಮೇಲೆ ನಿಂತಿದೆ, ಸಾರತೆಯ ಮೇಲಲ್ಲ.",
  "c.sol":"α = {a} % ಅಣುಗಳು ಅಯಾನೀಕರಣ","c.few":"24 ರಲ್ಲಿ 1 ಕ್ಕಿಂತ ಕಡಿಮೆ ಅಯಾನೀಕರಣ","c.alpha":"ಎಷ್ಟು ಅಯಾನೀಕರಣಗೊಳ್ಳುತ್ತದೆ","c.weaka":"ಈ ದುರ್ಬಲ ಆಮ್ಲ","c.weakb":"ಈ ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲ","c.stronga":"ಪ್ರಬಲ ಆಮ್ಲ","c.strongb":"ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ",
  "c.dil":"ದುರ್ಬಲಗೊಳಿಸಿ → α ಏರುತ್ತದೆ","c.phs":"ಪ್ರಬಲವಾಗಿದ್ದರೆ: pH {v}",
  "c.vinegar":"ವಿನೆಗರ್","c.ammonia":"ನೆಲ ಕ್ಲೀನರ್","c.aspirin":"ಜಠರ","c.lab":"ದುರ್ಬಲ, ಪ್ರಬಲ",
  "q1a":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: Ka = {K} ಇರುವ ದುರ್ಬಲ ಆಮ್ಲ, {c} M. ವಿಯೋಜನ ಪ್ರಮಾಣ α, [H⁺] ಮತ್ತು pH ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1b":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: Kb = {K} ಇರುವ ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲ, {c} M. ವಿಯೋಜನ ಪ್ರಮಾಣ α, [OH⁻] ಮತ್ತು pH ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ದುರ್ಬಲ ಆಮ್ಲದ Ka = {K}. {c} M ದ್ರಾವಣಕ್ಕೆ α ಮತ್ತು pH ಅಂದಾಜಿಸಿ (α ≈ √(Ka ÷ c) ಬಳಸಿ).",
  "a2":"α ≈ {a} %, pH ≈ {ph}",
  "q3":"ಒಂದು ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲದ {c} M ದ್ರಾವಣದ pH {ph}. Kb ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ದುರ್ಬಲ ಆಮ್ಲ {a} % ಅಯಾನೀಕರಣಗೊಂಡಿದೆ. ದ್ರಾವಣವನ್ನು {f} ಪಟ್ಟು ದುರ್ಬಲಗೊಳಿಸಲಾಗಿದೆ. ಹೊಸ α ಅಂದಾಜಿಸಿ.",
  "s4a":"ಓಸ್ಟ್‌ವಾಲ್ಡ್: α ≈ √(K ÷ c), ಆದ್ದರಿಂದ α √(ದುರ್ಬಲೀಕರಣ) ಆಗಿ ಹೆಚ್ಚುತ್ತದೆ"
 }
}),
kw:{
  en:{law:["degree of dissociation","dissociation constant","ionisation constant","ionization constant","weak acid","weak base","strong acid","ostwald","ka ","kb "],
    ex:{vinegar:["vinegar","acetic"],ammonia:["ammonia","floor cleaner","cleaner"],aspirin:["aspirin","stomach","tablet"],lab:["weak vs strong","strong acid","hcl","in the lab"]},
    param:{c:["concentration"]},ab:["degree of dissociation","weak acid","weak base","dissociation constant"],
    kbase:["weak base","ammonia","amine","pkb","kb "],kacid:["weak acid","vinegar","acetic","aspirin","pka","ka "],molar:["molar","mol/l","mol l"]},
  es:{law:["grado de disociación","constante de acidez","constante de ionización","ácido débil","base débil","ácido fuerte","ostwald"],
    ex:{vinegar:["vinagre","acético"],ammonia:["amoníaco","amoniaco","limpiador"],aspirin:["aspirina","estómago"],lab:["débil frente a fuerte","ácido fuerte","laboratorio"]},
    param:{c:["concentración"]},ab:["grado de disociación","ácido débil","base débil"],
    kbase:["base débil","amoníaco","amoniaco"],kacid:["ácido débil","vinagre","aspirina"],molar:["molar"]},
  hi:{law:["वियोजन की मात्रा","आयनन स्थिरांक","वियोजन स्थिरांक","दुर्बल अम्ल","दुर्बल क्षार","प्रबल अम्ल","ओस्टवाल्ड"],
    ex:{vinegar:["सिरका","सिरके","ऐसीटिक"],ammonia:["अमोनिया","क्लीनर"],aspirin:["ऐस्पिरिन","एस्पिरिन","आमाशय","पेट"],lab:["दुर्बल और प्रबल","दुर्बल बनाम प्रबल","प्रयोगशाला"]},
    param:{c:["सांद्रता"]},ab:["वियोजन की मात्रा","दुर्बल अम्ल","दुर्बल क्षार","आयनन स्थिरांक"],
    kbase:["दुर्बल क्षार","अमोनिया"],kacid:["दुर्बल अम्ल","सिरका","ऐस्पिरिन"],molar:["मोलर"]},
  te:{law:["విఘటన స్థాయి","అయనీకరణ స్థిరాంక","విఘటన స్థిరాంక","బలహీన ఆమ్ల","బలహీన క్షార","బలమైన ఆమ్ల","ఓస్ట్‌వాల్డ్"],
    ex:{vinegar:["వెనిగర్","ఎసిటిక్"],ammonia:["అమ్మోనియా","క్లీనర్"],aspirin:["ఆస్పిరిన్","జీర్ణాశయ"],lab:["బలహీన, బలమైన","ప్రయోగశాల"]},
    param:{c:["గాఢత"]},ab:["విఘటన స్థాయి","బలహీన ఆమ్ల","బలహీన క్షార","అయనీకరణ స్థిరాంక"],
    kbase:["బలహీన క్షార","అమ్మోనియా"],kacid:["బలహీన ఆమ్ల","వెనిగర్","ఆస్పిరిన్"],molar:["మోలార్"]},
  ta:{law:["பிரிகை அளவு","அயனியாதல் மாறிலி","பிரிகை மாறிலி","வலிமை குறைந்த அமில","வலிமை குறைந்த கார","வலிமை மிகு அமில","ஆஸ்ட்வால்டு"],
    ex:{vinegar:["வினிகர்","அசிட்டிக்"],ammonia:["அம்மோனியா","சுத்தப்படுத்தி"],aspirin:["ஆஸ்பிரின்","இரைப்பை"],lab:["வலிமை மிகு அமிலம்","ஆய்வக"]},
    param:{c:["செறிவு"]},ab:["பிரிகை அளவு","வலிமை குறைந்த அமில","வலிமை குறைந்த கார","அயனியாதல் மாறிலி"],
    kbase:["வலிமை குறைந்த கார","அம்மோனியா"],kacid:["வலிமை குறைந்த அமில","வினிகர்","ஆஸ்பிரின்"],molar:["மோலார்"]},
  kn:{law:["ವಿಯೋಜನ ಪ್ರಮಾಣ","ಅಯಾನೀಕರಣ ಸ್ಥಿರಾಂಕ","ವಿಯೋಜನ ಸ್ಥಿರಾಂಕ","ದುರ್ಬಲ ಆಮ್ಲ","ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲ","ಪ್ರಬಲ ಆಮ್ಲ","ಓಸ್ಟ್‌ವಾಲ್ಡ್"],
    ex:{vinegar:["ವಿನೆಗರ್","ಅಸಿಟಿಕ್"],ammonia:["ಅಮೋನಿಯಾ","ಕ್ಲೀನರ್"],aspirin:["ಆಸ್ಪಿರಿನ್","ಜಠರ"],lab:["ದುರ್ಬಲ ಮತ್ತು ಪ್ರಬಲ","ಪ್ರಯೋಗಾಲಯ"]},
    param:{c:["ಸಾರತೆ"]},ab:["ವಿಯೋಜನ ಪ್ರಮಾಣ","ದುರ್ಬಲ ಆಮ್ಲ","ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲ","ಅಯಾನೀಕರಣ ಸ್ಥಿರಾಂಕ"],
    kbase:["ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲ","ಅಮೋನಿಯಾ"],kacid:["ದುರ್ಬಲ ಆಮ್ಲ","ವಿನೆಗರ್","ಆಸ್ಪಿರಿನ್"],molar:["ಮೋಲಾರ್"]}
}
});
})(window.TB);
