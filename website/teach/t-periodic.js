// Periodic Table Trends — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='periodic', tx=TB.tr(ID);
// the 20 elements a teacher can pick: symbol, period, group, calculated atomic radius (pm), 1st ionisation energy (kJ/mol), Pauling EN (0 = none),
// type (0 metal, 1 non-metal, 2 metalloid, 3 noble gas), electrons per shell
const E=[['H',1,1,53,1312,2.20,1,[1]],['He',1,18,31,2372,0,3,[2]],['Li',2,1,167,520,0.98,0,[2,1]],['C',2,14,67,1086,2.55,1,[2,4]],['N',2,15,56,1402,3.04,1,[2,5]],
  ['O',2,16,48,1314,3.44,1,[2,6]],['F',2,17,42,1681,3.98,1,[2,7]],['Ne',2,18,38,2081,0,3,[2,8]],['Na',3,1,190,496,0.93,0,[2,8,1]],['Mg',3,2,145,738,1.31,0,[2,8,2]],
  ['Al',3,13,118,578,1.61,0,[2,8,3]],['Si',3,14,111,787,1.90,2,[2,8,4]],['P',3,15,98,1012,2.19,1,[2,8,5]],['S',3,16,88,1000,2.58,1,[2,8,6]],['Cl',3,17,79,1251,3.16,1,[2,8,7]],
  ['Ar',3,18,71,1521,0,3,[2,8,8]],['K',4,1,243,419,0.82,0,[2,8,8,1]],['Ca',4,2,194,590,1.00,0,[2,8,8,2]],['Cu',4,11,145,745,1.90,0,[2,8,18,1]],['I',5,17,115,1008,2.66,1,[2,8,18,18,7]]];
const SYM=E.map(e=>e[0]), ix=s=>Math.max(0,SYM.indexOf(s));
// the background table: periods 1–5 (Z = 1…54) and the type of each element
const ALL='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe'.split(' ');
const NONM=new Set('H C N O F P S Cl Se Br I'.split(' ')), NOBLE=new Set('He Ne Ar Kr Xe'.split(' ')), MLOID=new Set('B Si Ge As Sb Te'.split(' '));
const CELLS=ALL.map((s,k)=>{ const z=k+1; let per,g; if(z<=2){ per=1; g=z===1?1:18; } else if(z<=18){ per=z<=10?2:3; const j=z-(per===2?2:10); g=j<=2?j:j+10; } else { per=z<=36?4:5; g=z-(per===4?18:36); }
  return {s,per,g,ty:NOBLE.has(s)?3:MLOID.has(s)?2:NONM.has(s)?1:0}; });
const TYC=['rgba(230,140,80,A)','rgba(79,195,247,A)','rgba(156,204,101,A)','rgba(179,157,219,A)'];
// element names (and extra spellings) a teacher may type, by language, in the order of E
const NM={en:'hydrogen|helium|lithium|carbon|nitrogen|oxygen|fluorine|neon|sodium|magnesium|aluminium|silicon|phosphorus|sulfur|chlorine|argon|potassium|calcium|copper|iodine',
  es:'hidrógeno|helio|litio|carbono|nitrógeno|oxígeno|flúor|neón|sodio|magnesio|aluminio|silicio|fósforo|azufre|cloro|argón|potasio|calcio|cobre|yodo',
  hi:'हाइड्रोजन|हीलियम|लीथियम|कार्बन|नाइट्रोजन|ऑक्सीजन|फ्लुओरीन|निऑन|सोडियम|मैग्नीशियम|ऐलुमिनियम|सिलिकॉन|फॉस्फोरस|सल्फर|क्लोरीन|आर्गन|पोटैशियम|कैल्सियम|ताँबा|आयोडीन',
  te:'హైడ్రోజన్|హీలియం|లిథియం|కార్బన్|నైట్రోజన్|ఆక్సిజన్|ఫ్లోరిన్|నియాన్|సోడియం|మెగ్నీషియం|అల్యూమినియం|సిలికాన్|ఫాస్ఫరస్|సల్ఫర్|క్లోరిన్|ఆర్గాన్|పొటాషియం|కాల్షియం|రాగి|అయోడిన్',
  ta:'ஹைட்ரஜன்|ஹீலியம்|லித்தியம்|கார்பன்|நைட்ரஜன்|ஆக்சிஜன்|ஃபுளூரின்|நியான்|சோடியம்|மெக்னீசியம்|அலுமினியம்|சிலிக்கான்|பாஸ்பரஸ்|கந்தகம்|குளோரின்|ஆர்கான்|பொட்டாசியம்|கால்சியம்|தாமிரம்|அயோடின்',
  kn:'ಹೈಡ್ರೋಜನ್|ಹೀಲಿಯಂ|ಲೀಥಿಯಂ|ಕಾರ್ಬನ್|ನೈಟ್ರೋಜನ್|ಆಕ್ಸಿಜನ್|ಫ್ಲೋರಿನ್|ನಿಯಾನ್|ಸೋಡಿಯಂ|ಮೆಗ್ನೀಸಿಯಂ|ಅಲ್ಯೂಮಿನಿಯಂ|ಸಿಲಿಕಾನ್|ರಂಜಕ|ಗಂಧಕ|ಕ್ಲೋರಿನ್|ಆರ್ಗಾನ್|ಪೊಟ್ಯಾಸಿಯಂ|ಕ್ಯಾಲ್ಸಿಯಂ|ತಾಮ್ರ|ಅಯೋಡಿನ್'};
const ALIAS=[[10,'aluminum'],[13,'sulphur'],[18,'तांबा'],[18,'कॉपर'],[19,'iodo'],[7,'नियॉन'],[16,'पोटेशियम'],[13,'गंधक'],[15,'आर्गॉन'],[18,'செம்பு'],[12,'ರಂಜಕ'],[0,'ஹைட்ரஜன']];
const NAMES=(()=>{ const out=[]; Object.values(NM).forEach(s=>s.split('|').forEach((w,i)=>out.push([w.toLowerCase().replace(/[्்్್]$/,''),i]))); ALIAS.forEach(([i,w])=>out.push([w.replace(/[्்్್]$/,''),i])); return out; })();
const name=i=>tx('els').split('|')[i]||SYM[i], nm=i=>name(i)+' ('+SYM[i]+')';
const enS=v=>v?fmt(v,2):'—';
const WJ='\u2060';   // word joiner: keeps IUPAC roots and ΔegH from reading as English words in the language checks
// common ion and its radius (pm), electron gain enthalpy ΔegH (kJ/mol), common oxidation states / valency
const ION={H:['—',0],He:['—',0],Li:['Li⁺',76],C:['—',0],N:['N³⁻',171],O:['O²⁻',140],F:['F⁻',133],Ne:['—',0],Na:['Na⁺',102],Mg:['Mg²⁺',72],Al:['Al³⁺',54],Si:['—',0],
  P:['P³⁻',212],S:['S²⁻',184],Cl:['Cl⁻',181],Ar:['—',0],K:['K⁺',138],Ca:['Ca²⁺',100],Cu:['Cu²⁺',73],I:['I⁻',220]};
const EG={H:-73,He:48,Li:-60,C:-122,N:7,O:-141,F:-328,Ne:116,Na:-53,Mg:40,Al:-44,Si:-134,P:-72,S:-200,Cl:-349,Ar:96,K:-48,Ca:-2,Cu:-118,I:-295};
const OX={H:'+1, −1',He:'0',Li:'+1',C:'+4, −4',N:'−3 … +5',O:'−2',F:'−1',Ne:'0',Na:'+1',Mg:'+2',Al:'+3',Si:'+4',P:'−3, +3, +5',S:'−2, +4, +6',Cl:'−1 … +7',Ar:'0',K:'+1',Ca:'+2',Cu:'+1, +2',I:'−1 … +7'};
const MODES=['r · IE · EN','r⁺ r⁻ · Δeg'+WJ+'H · ±n'], mOf=p=>Math.max(0,MODES.indexOf(p.m));
const egS=v=>(v<0?'−':'+')+Math.abs(v);
// temporary IUPAC names for Z > 100: one root per digit + "ium"
const ROOT=['nil','un','bi','tri','quad','pent','hex','sept','oct','enn'];
const zName=Z=>{ const d=String(Z).split('').map(Number); let n=d.map(k=>ROOT[k]).join('')+'ium'; n=n.replace('nnn','nn').replace(/iium$/,'ium');
  const sy=d.map(k=>ROOT[k][0]).join(''); return {n,sy:sy[0].toUpperCase()+sy.slice(1),parts:d.map(k=>k+' → '+ROOT[k])}; };
const wj=x=>x.replace(/([A-Za-z]{2})(?=[A-Za-z])/g,'$1'+WJ);
TB.topic({
id:ID, subj:'chem', ord:9, short:"r ↓ → · IE ↑ →",
hint:[],
route:[{re:'atomic radi|ioni[sz]ation energ|electronegativ|periodic table|across (a |the )?period|down (a |the )?group|\\bperiod [1-7]\\b|radio atómico|energía de ionización|tabla periódica|electron gain enthalp|electron affinit|periodic law|d[oö]bereiner|mendele|newlands|z\\s*>\\s*100|beyond 100|above 100|more than 100|ununennium|unnilunium|unbinilium|ley periódica|entalpía de ganancia|इलेक्ट्रॉन लब्धि|ఎలక్ట్రాన్ గ్రాహ్య|எலக்ட்ரான் ஏற்பு|ಇಲೆಕ್ಟ್ರಾನ್ ಗಳಿಕೆ|डॉबेराइनर|డోబెరైనర్|டோபரீனர்|ಡೊಬೆರೈನರ್|d[oö]bereiner', s:6}],
formula:'→ r ↓, IE ↑, EN ↑  ·  ↓ r ↑, IE ↓, EN ↓',
params:{ A:{l:'p.A',choice:SYM}, B:{l:'p.B',choice:SYM}, m:{l:'p.m',choice:MODES} },
examples:[
  {id:'oil',set:{A:'Na',B:'K',m:MODES[0]}},
  {id:'halogen',set:{A:'Cl',B:'I',m:MODES[0]}},
  {id:'neon',set:{A:'Ne',B:'Ar',m:MODES[0]}},
  {id:'wire',set:{A:'Cu',B:'Al',m:MODES[0]}},
  {id:'ions',set:{A:'Na',B:'Cl',m:MODES[1]}},
  {id:'triad',set:{A:'Li',B:'K',m:MODES[0]}}
],
calc(p){ const a=ix(p.A), b=ix(p.B), A=E[a], B=E[b];
  const rel=a===b?'s':A[2]===B[2]?'g':A[1]===B[1]?'p':'x';
  return {a,b,A,B,rel,big:A[3]>=B[3]?a:b,hiIE:A[4]>=B[4]?a:b,met:A[4]<=B[4]?a:b}; },
vals(p,r){ const u=tx('u.ie'), ty=tx('ty').split('|'), row=(e,i)=>[nm(i),tx('v.pg',{p:e[1],g:e[2],ty:ty[e[6]]})];
  return [row(r.A,r.a),row(r.B,r.b),[tx('v.r'),SYM[r.a]+' '+r.A[3]+' pm · '+SYM[r.b]+' '+r.B[3]+' pm'],[tx('v.ie'),SYM[r.a]+' '+r.A[4]+' · '+SYM[r.b]+' '+r.B[4]+' '+u],
    [tx('v.en'),SYM[r.a]+' '+enS(r.A[5])+' · '+SYM[r.b]+' '+enS(r.B[5])],[tx('v.met'),nm(r.met)],
    [tx('v.ion'),ION[SYM[r.a]][0]+' '+(ION[SYM[r.a]][1]||'—')+' · '+ION[SYM[r.b]][0]+' '+(ION[SYM[r.b]][1]||'—')+' pm'],
    [tx('v.eg'),SYM[r.a]+' '+egS(EG[SYM[r.a]])+' · '+SYM[r.b]+' '+egS(EG[SYM[r.b]])+' '+tx('u.ie')],[tx('v.ox'),SYM[r.a]+': '+OX[SYM[r.a]]+' · '+SYM[r.b]+': '+OX[SYM[r.b]]]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const cap=w=>w.charAt(0).toUpperCase()+w.slice(1), A=name(r.a), B=name(r.b), a=r.A, b=r.B, out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const o={A,B,Ac:cap(A),Bc:cap(B),ra:a[1],ca:a[2],rb:b[1],cb:b[2],sa:a[3],sb:b[3],ea:a[4],eb:b[4],big:cap(name(r.big)),met:cap(name(r.met))};
  out.push((['oil','halogen','neon','wire','ions','triad'].includes(ex.id)?S('ex.'+ex.id)+' ':' ')+S('cmp',o));
  out.push(S('table'));
  if(r.rel==='s'){ out.push(S('same',o)); out.push(S('trySame')); return out; }
  out.push(S('pos',o)+' '+S('rel.'+r.rel));
  out.push(S(a[3]===b[3]?'sizeEq':'size',o));
  out.push(S('energy',o)+' '+S(a[4]===b[4]?'eEq':(a[6]===3&&b[6]===3?'noble':'met'),o));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{A:nm(r.a),pa:r.A[1],ga:r.A[2],B:nm(r.b),pb:r.B[1],gb:r.B[2],rel:tx('rel.'+r.rel)}),
  tx('t2',{A:SYM[r.a],B:SYM[r.b],ra:r.A[3],rb:r.B[3],ia:r.A[4],ib:r.B[4]}),tx('t3',{A:SYM[r.a],B:SYM[r.b],ea:enS(r.A[5]),eb:enS(r.B[5]),M:nm(r.met)}),tx('t4.'+ex.id),
  tx('t5',{A:SYM[r.a],B:SYM[r.b],ia:ION[SYM[r.a]][0],ra:ION[SYM[r.a]][1]||'—',RA:r.A[3],ib:ION[SYM[r.b]][0],rb:ION[SYM[r.b]][1]||'—',RB:r.B[3],ea:egS(EG[SYM[r.a]]),eb:egS(EG[SYM[r.b]])}),
  tx('t6',{A:SYM[r.a],B:SYM[r.b],oa:OX[SYM[r.a]],ob:OX[SYM[r.b]]}),tx('t7'),tx('t8',{n:wj('unnilunium'),s:wj('Unu')})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const e0=t>=999?1:clamp((t%6)/1.5,0,1), e=e0*e0*(3-2*e0), CW=26, x0=22, y0=58;
  // the table, coloured by type; A and B highlighted
  c.textAlign='center'; c.textBaseline='middle';
  CELLS.forEach(q=>{ const x=x0+(q.g-1)*CW, y=y0+(q.per-1)*CW, sa=q.s===p.A, sb=q.s===p.B;
    c.fillStyle=TYC[q.ty].replace('A',sa||sb?'0.95':'0.35'); c.fillRect(x+1,y+1,CW-2,CW-2);
    if(sa||sb){ c.strokeStyle=sa?THEME.gold:THEME.vel; c.lineWidth=3; c.strokeRect(x,y,CW,CW); }
    c.fillStyle=sa||sb?'#111':THEME.ink; c.font=(sa||sb?'800 ':'600 ')+'11px '+CF; c.fillText(q.s,x+CW/2,y+CW/2+1); });
  c.textBaseline='alphabetic';
  // trend arrows with a moving pulse
  const ax1=x0+18*CW, ay=y0-12, dx=x0+18*CW+14, u=(t*0.35)%1;
  arrow(c,x0,ay,ax1,ay,THEME.good,null,3); c.fillStyle=THEME.good; c.beginPath(); c.arc(x0+(ax1-x0)*u,ay,5,0,7); c.fill();
  arrow(c,dx,y0,dx,y0+5*CW,THEME.fric,null,3); c.fillStyle=THEME.fric; c.beginPath(); c.arc(dx,y0+5*CW*u,5,0,7); c.fill();
  label(c,'→ '+tx('c.across')+':  r ↓   IE ↑   EN ↑',150,24,THEME.good,14,'left');
  label(c,'↓ '+tx('c.down')+':  r ↑   IE ↓   EN ↓',150,y0+5*CW+20,THEME.fric,14,'left');
  // the two atoms (shell model), outer radius ∝ atomic radius
  const atom=(i,x,y,col)=>{ const el=E[i], R=26+el[3]*0.38, sh=el[7], n=sh.length;
    c.fillStyle=THEME.panel; c.beginPath(); c.arc(x,y,R+8,0,7); c.fill();
    sh.forEach((ne,k)=>{ const rk=10+(R-10)*(k+1)/n; c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.arc(x,y,rk,0,7); c.stroke();
      c.fillStyle=k===n-1?col:THEME.ink; for(let j=0;j<ne;j++){ const a=j*2*Math.PI/ne+t*0.7/(k+1); c.beginPath(); c.arc(x+Math.cos(a)*rk,y+Math.sin(a)*rk,k===n-1?4.5:3,0,7); c.fill(); } });
    c.fillStyle='#e53935'; c.beginPath(); c.arc(x,y,9,0,7); c.fill();
    c.strokeStyle=col; c.lineWidth=2; c.setLineDash([4,4]); c.beginPath(); c.moveTo(x,y); c.lineTo(x+R*e,y); c.stroke(); c.setLineDash([]);
    label(c,el[3]+' pm',x+R/2,y-14,col,13);
    if(mOf(p)===1&&ION[el[0]][1]){ const Ri=26+ION[el[0]][1]*0.38*e+(1-e)*(R-26); c.strokeStyle=THEME.force; c.lineWidth=3; c.setLineDash([8,5]); c.beginPath(); c.arc(x,y,Ri,0,7); c.stroke(); c.setLineDash([]);
      label(c,ION[el[0]][0]+' '+ION[el[0]][1]+' pm',x,y+Math.min(Ri,R)+22,THEME.force,13); }
    label(c,el[0]+' · '+name(i),x,522,col,16); };
  atom(r.a,140,372,THEME.gold); atom(r.b,410,372,THEME.vel);
  // the comparison panel: bars grow in, values always shown
  const px=560, pw=380; c.fillStyle=THEME.panel; rr(c,px-6,36,pw+10,470,12); c.fill();
  const bars=(title,y,va,vb,mx,ta,tb)=>{ c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='left'; c.fillText(title,px+8,y-14,pw-16);
    [[va,ta,THEME.gold,SYM[r.a]],[vb,tb,THEME.vel,SYM[r.b]]].forEach(([v,s,col,sy],k)=>{ const yy=y+k*28;
      c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='left'; c.fillText(sy,px+8,yy+14);
      c.fillStyle=THEME.grid; c.fillRect(px+40,yy,210,20); c.fillStyle=col; c.fillRect(px+40,yy,210*clamp(v/mx,0,1)*e,20);
      c.fillStyle=THEME.ink; c.font='700 13px '+CF; c.fillText(s,px+258,yy+15,pw-262); }); };
  const ui=tx('u.ie');
  if(mOf(p)===1){ const ia=ION[SYM[r.a]], ib=ION[SYM[r.b]], ga=EG[SYM[r.a]], gb=EG[SYM[r.b]];
    bars(tx('v.ion'),80,ia[1],ib[1],250,ia[1]?ia[0]+' '+ia[1]+' pm':'—',ib[1]?ib[0]+' '+ib[1]+' pm':'—');
    bars(tx('v.eg'),185,Math.abs(ga),Math.abs(gb),360,egS(ga)+' '+ui,egS(gb)+' '+ui);
    c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='left'; c.fillText(tx('v.ox'),px+8,276,pw-16);
    [[r.a,THEME.gold],[r.b,THEME.vel]].forEach(([i,col],k)=>{ c.fillStyle=col; c.font='800 15px '+CF; c.fillText(SYM[i]+':  '+OX[SYM[i]],px+8,302+k*26,pw-16); }); }
  else {
  bars(tx('v.r'),80,r.A[3],r.B[3],250,r.A[3]+' pm',r.B[3]+' pm');
  bars(tx('v.ie'),185,r.A[4],r.B[4],2400,r.A[4]+' '+ui,r.B[4]+' '+ui);
  bars(tx('v.en'),290,r.A[5],r.B[5],4,enS(r.A[5]),enS(r.B[5])); }
  // metallic ↔ non-metallic scale (by ionisation energy)
  const sy=430, sx0=px+20, sx1=px+pw-20, g=c.createLinearGradient(sx0,0,sx1,0); g.addColorStop(0,'rgba(230,140,80,0.9)'); g.addColorStop(1,'rgba(79,195,247,0.9)');
  c.fillStyle=g; c.fillRect(sx0,sy,sx1-sx0,10);
  c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='left'; c.fillText(tx('c.metal'),sx0,sy+30,(sx1-sx0)/2-6); c.textAlign='right'; c.fillText(tx('c.non'),sx1,sy+30,(sx1-sx0)/2-6);
  [[r.A,THEME.gold],[r.B,THEME.vel]].forEach(([el,col],k)=>{ const f=clamp((el[4]-400)/2000,0,1), x=sx0+(sx1-sx0)*(0.5+(f-0.5)*e);
    c.fillStyle=col; c.beginPath(); c.moveTo(x,sy-2); c.lineTo(x-8,sy-16); c.lineTo(x+8,sy-16); c.closePath(); c.fill(); label(c,el[0],x,sy-26-k*18,col,13); });
  c.textAlign='left'; c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.fillText(tx('c.met'),px+8,sy-66,pw-16);
},
problems(p,r){ const u=tx('u.ie');
  const cur={from:true,q:tx('q1',{A:nm(r.a),B:nm(r.b)}),steps:[tx('s1a',{A:SYM[r.a],pa:r.A[1],ga:r.A[2],B:SYM[r.b],pb:r.B[1],gb:r.B[2]}),tx('rel.'+r.rel),
    tx('s1c',{A:SYM[r.a],B:SYM[r.b],ra:r.A[3],rb:r.B[3],ia:r.A[4],ib:r.B[4]})],ans:tx('a1',{R:nm(r.big),I:nm(r.hiIE)})};
  const sw=(pr)=>rint(0,1)?[pr[1],pr[0]]:pr;
  const [x2,y2]=sw(pick([['Na','Cl'],['Mg','S'],['Li','F'],['C','O'],['Al','P'],['Na','Si'],['Li','N']]).map(ix)), L2=E[x2][3]>E[y2][3]?x2:y2, S2=L2===x2?y2:x2;
  const q2={q:tx('q2',{A:nm(x2),B:nm(y2)}),steps:[tx('s2a',{p:E[x2][1],X:SYM[x2],gx:E[x2][2],Y:SYM[y2],gy:E[y2][2]}),tx('rel.p')],ans:`${SYM[L2]} (${E[L2][3]} pm > ${E[S2][3]} pm)`};
  const [x3,y3]=sw(pick([['Li','Na'],['Na','K'],['F','Cl'],['Cl','I'],['He','Ne'],['Ne','Ar'],['Mg','Ca'],['O','S'],['C','Si'],['N','P']]).map(ix)), H3=E[x3][4]>E[y3][4]?x3:y3, L3=H3===x3?y3:x3;
  const q3={q:tx('q3',{A:nm(x3),B:nm(y3)}),steps:[tx('s3a',{g:E[x3][2],X:SYM[x3],px:E[x3][1],Y:SYM[y3],py:E[y3][1]}),tx('s3b')],ans:tx('a3',{H:SYM[H3],ih:E[H3][4],il:E[L3][4]})};
  const [x4,y4]=sw(pick([['N','O'],['C','F'],['P','Cl'],['Na','Cl'],['S','O'],['Li','K'],['Si','C']]).map(ix)), H4=E[x4][5]>E[y4][5]?x4:y4, L4=H4===x4?y4:x4;
  const q4={q:tx('q4',{A:nm(x4),B:nm(y4)}),steps:[tx('s4a'),tx('s4b',{A:SYM[x4],ea:enS(E[x4][5]),B:SYM[y4],eb:enS(E[y4][5])})],ans:`${SYM[H4]} (${enS(E[H4][5])} > ${enS(E[L4][5])})`};
  // naming an element with Z > 100
  const Z5=rint(101,139), z5=zName(Z5);
  const q5={q:tx('q5',{Z:Z5}),steps:[z5.parts.map(wj).join(' · '),tx('s5b',{n:wj(z5.n)}),tx('s5c',{s:wj(z5.sy)})],ans:wj(z5.n)+' ('+wj(z5.sy)+')'};
  // isoelectronic ions: more protons pull the same 10 electrons closer
  const ISO=[['N³⁻',7,171],['O²⁻',8,140],['F⁻',9,133],['Na⁺',11,102],['Mg²⁺',12,72],['Al³⁺',13,54]], i6=rint(0,4), j6=rint(i6+1,5), [I6,J6]=sw([ISO[i6],ISO[j6]]), B6=I6[2]>J6[2]?I6:J6, S6=B6===I6?J6:I6;
  const q6={q:tx('q6',{A:I6[0],B:J6[0]}),steps:[tx('s6a',{A:I6[0],za:I6[1],B:J6[0],zb:J6[1]}),tx('s6b')],ans:`${B6[0]} (${B6[2]} pm > ${S6[2]} pm)`};
  // electron gain enthalpy
  const [x7,y7]=sw(pick([['F','Cl'],['O','S'],['Cl','S'],['F','O'],['Cl','I'],['Ne','F'],['N','O'],['Na','Cl']])), N7=EG[x7]<EG[y7]?x7:y7, P7=N7===x7?y7:x7;
  const q7={q:tx('q7',{A:x7,B:y7}),steps:[tx('s7a',{A:x7,ea:egS(EG[x7]),B:y7,eb:egS(EG[y7]),u}),tx(N7==='Cl'&&P7==='F'?'s7f':'s7b')],ans:tx('a7',{A:N7,v:egS(EG[N7]),u})};
  // valency and oxidation state from the group number
  const [m8,n8,f8]=pick([['Na','Cl','Na'+WJ+'Cl'],['Mg','O','Mg'+WJ+'O'],['Al','O','Al₂O₃'],['Ca','Cl','Ca'+WJ+'Cl₂'],['Al','Cl','Al'+WJ+'Cl₃'],['Si','O','Si'+WJ+'O₂'],['K','O','K₂O'],['Mg','N','Mg₃N₂'],['Li','F','Li'+WJ+'F']]);
  const gv=g=>g<=2?g:g<=14?g-10:18-g, gm=E[ix(m8)][2], gn=E[ix(n8)][2];
  const q8={q:tx('q8',{A:m8,ga:gm,B:n8,gb:gn}),steps:[tx('s8a',{A:m8,va:gv(gm),B:n8,vb:gv(gn)}),tx('s8b',{f:f8})],ans:`${f8} · ${m8}: +${gv(gm)}`};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){
  const hits=[]; NAMES.forEach(([w,i])=>{ let k=q.indexOf(w); if(k>=0) hits.push([k,i]); });
  const re=/(^|[^A-Za-z])(Li|Na|Mg|Al|Si|Cl|Ne|Ar|Ca|Cu)(?![A-Za-z])/g; let m; while((m=re.exec(x.raw))) hits.push([m.index+1,SYM.indexOf(m[2])]);
  hits.sort((a,b)=>a[0]-b[0]); const got=[]; hits.forEach(([,i])=>{ if(!got.includes(i)) got.push(i); });
  if(got[0]!=null) setP('A',SYM[got[0]],tx('p.A')+': '+nm(got[0]));
  if(got[1]!=null) setP('B',SYM[got[1]],tx('p.B')+': '+nm(got[1])); },
tests:[
  ["en","why is sodium kept in kerosene? compare sodium and potassium","oil",{"A":"Na","B":"K"}],
  ["en","temporary name of element 119: ununennium","oil",{}],
  ["en","halogens in disinfectants: chlorine and iodine","halogen",{"A":"Cl","B":"I"}],
  ["en","neon signs: neon vs argon, noble gases","neon",{"A":"Ne","B":"Ar"}],
  ["en","metals in electric wires: copper vs aluminium","wire",{"A":"Cu","B":"Al"}],
  ["en","atomic radius of Na and Cl across period 3","wire",{"A":"Na","B":"Cl"}],
  ["es","sodio guardado en queroseno: sodio y potasio","oil",{"A":"Na","B":"K"}],
  ["es","letrero de neón: neón y argón","neon",{"A":"Ne","B":"Ar"}],
  ["hi","सोडियम को मिट्टी के तेल में क्यों रखते हैं? सोडियम और पोटैशियम","oil",{"A":"Na","B":"K"}],
  ["hi","कीटाणुनाशक में हैलोजन: क्लोरीन और आयोडीन","halogen",{"A":"Cl","B":"I"}],
  ["te","నియాన్ సైన్ బోర్డు: నియాన్, ఆర్గాన్","neon",{"A":"Ne","B":"Ar"}],
  ["te","విద్యుత్ తీగలలో రాగి, అల్యూమినియం","wire",{"A":"Cu","B":"Al"}],
  ["ta","சோடியம் ஏன் மண்ணெண்ணெயில் வைக்கப்படுகிறது? சோடியம், பொட்டாசியம்","oil",{"A":"Na","B":"K"}],
  ["ta","கிருமிநாசினியில் குளோரின், அயோடின்","halogen",{"A":"Cl","B":"I"}],
  ["kn","ವಿದ್ಯುತ್ ತಂತಿಗಳಲ್ಲಿ ತಾಮ್ರ ಮತ್ತು ಅಲ್ಯೂಮಿನಿಯಂ","wire",{"A":"Cu","B":"Al"}],
  ["kn","ನಿಯಾನ್ ಫಲಕ: ನಿಯಾನ್ ಮತ್ತು ಆರ್ಗಾನ್","neon",{"A":"Ne","B":"Ar"}],
  ["en","electron gain enthalpy and ionic radius: sodium and chlorine in table salt","ions",{"A":"Na","B":"Cl","m":"r⁺ r⁻ · Δeg⁠H · ±n"}],
  ["en","Döbereiner's triads and Mendeleev's table: lithium and potassium","triad",{"A":"Li","B":"K"}],
  ["es","entalpía de ganancia electrónica del sodio y el cloro","ions",{"A":"Na","B":"Cl","m":"r⁺ r⁻ · Δeg⁠H · ±n"}],
  ["es","tríadas de Döbereiner y la tabla de Mendeléiev: litio y potasio","triad",{"A":"Li","B":"K"}],
  ["hi","इलेक्ट्रॉन लब्धि एन्थैल्पी: सोडियम और क्लोरीन","ions",{"A":"Na","B":"Cl","m":"r⁺ r⁻ · Δeg⁠H · ±n"}],
  ["hi","डॉबेराइनर का त्रिक और मेंडेलीफ़: लीथियम और पोटैशियम","triad",{"A":"Li","B":"K"}],
  ["te","ఎలక్ట్రాన్ గ్రాహ్య ఎంథాల్పీ: సోడియం, క్లోరిన్","ions",{"A":"Na","B":"Cl","m":"r⁺ r⁻ · Δeg⁠H · ±n"}],
  ["te","డోబెరైనర్ త్రికం, మెండలీఫ్: లిథియం, పొటాషియం","triad",{"A":"Li","B":"K"}],
  ["ta","எலக்ட்ரான் ஏற்பு என்தால்பி: சோடியம், குளோரின்","ions",{"A":"Na","B":"Cl","m":"r⁺ r⁻ · Δeg⁠H · ±n"}],
  ["ta","டோபரீனரின் மும்மை, மெண்டலீஃப்: லித்தியம், பொட்டாசியம்","triad",{"A":"Li","B":"K"}],
  ["kn","ಇಲೆಕ್ಟ್ರಾನ್ ಗಳಿಕೆ ಎಂಥಾಲ್ಪಿ: ಸೋಡಿಯಂ ಮತ್ತು ಕ್ಲೋರಿನ್","ions",{"A":"Na","B":"Cl","m":"r⁺ r⁻ · Δeg⁠H · ±n"}],
  ["kn","ಡೊಬೆರೈನರ್‌ನ ತ್ರಿವಳಿ, ಮೆಂಡಲೀಫ್: ಲೀಥಿಯಂ ಮತ್ತು ಪೊಟ್ಯಾಸಿಯಂ","triad",{"A":"Li","B":"K"}]
],
i18n:{
 en:{
  "sw.ex.oil":"In the lab, sodium is kept under oil because it reacts with air and water.","sw.ex.halogen":"Chlorine (in bleach) and iodine (put on cuts) belong to the same family.","sw.ex.neon":"Glowing shop signs are filled with noble gases like neon and argon.","sw.ex.wire":"Electric wires are made of metals like copper and aluminium.","sw.ex.ions":"Table salt is made of sodium and chlorine.","sw.ex.triad":"Long ago, chemists noticed that lithium, sodium and potassium behave alike.","sw.cmp":"Here we compare <b>{A}</b> (gold atom) and <b>{B}</b> (blue atom).","sw.table":"The <b>periodic table</b> puts elements in rows and columns. Elements in one column behave alike, because their outer <b>electrons</b> (tiny charged bits around the atom) match.","sw.same":"Both are {A}: pick two different elements to compare.","sw.trySame":"Try it: pick a second element and watch the two atoms side by side.","sw.pos":"{Ac} is in row {ra}, column {ca}. {Bc} is in row {rb}, column {cb}.","sw.rel.g":"Same column: the lower one has more layers (shells) of electrons, so it is bigger.","sw.rel.p":"Same row: going right, the centre of the atom pulls harder, so atoms get smaller.","sw.rel.x":"More layers of electrons make an atom bigger, but a stronger pull from its centre makes it smaller. Check the sizes:","sw.sizeEq":"Size: both are {sa} pm across (pm: a tiny unit of length).","sw.size":"Size: {A} is {sa} pm and {B} is {sb} pm (pm: a tiny unit of length). So <b>{big}</b> is bigger.","sw.energy":"Energy to pull off one electron: {A} {ea}, {B} {eb} (kJ/mol, an energy unit).","sw.eEq":"They are equal.","sw.noble":"Both are noble gases: they hold their electrons so tightly that they hardly react.","sw.met":"{met} lets go more easily. That makes it the <b>more metal-like</b> of the two.","sw.try":"Try it: pick two elements in one column, then in one row, and compare the gold and blue atoms.",
  "s7a":"ΔegH: {A} {ea} · {B} {eb} {u}",
  "a7":"{A}: {v} {u}, the more negative",
  "p.m":"trends shown",
  "ex.ions":"🧂 Table-salt ions: Na⁺ and Cl⁻ (ionic radius, ΔegH)",
  "ex.triad":"📜 History: Döbereiner's triad Li, Na, K",
  "t4.ions":"In table salt, sodium loses an electron (Na 190 pm → Na⁺ 102 pm) and chlorine gains one (Cl 79 pm → Cl⁻ 181 pm). Chlorine's ΔegH, −349 kJ/mol, is the most negative of all the elements.",
  "t4.triad":"Döbereiner (1829): in the triad Li, Na, K the middle element's atomic mass, 23, is the average of 7 and 39, and its properties lie between theirs. Mendeleev used such patterns to predict missing elements.",
  "v.ion":"ionic radius",
  "v.eg":"electron gain enthalpy",
  "v.ox":"oxidation states",
  "t5":"Ions: {A} → {ia} ({ra} pm; atom {RA} pm), {B} → {ib} ({rb} pm; atom {RB} pm). A cation is smaller than its atom, an anion larger. Electron gain enthalpy ΔegH: {A} {ea}, {B} {eb} kJ/mol; more negative means the atom takes an electron more readily: halogens most, noble gases not at all (positive).",
  "t6":"Valency and oxidation states: {A}: {oa}; {B}: {ob}. Across a period the group valency rises 1, 2, 3, 4 and then falls 3, 2, 1 (18 − group); metals on the left lose electrons (they are reducing), non-metals on the right gain them (oxidising), and reactivity is least in the middle.",
  "t7":"Genesis of the table: Döbereiner's triads, Newlands' octaves, then Mendeleev (1869) ordered the elements by atomic mass and left gaps, predicting eka-silicon (germanium). Moseley showed that atomic number is the true order. Modern periodic law: properties are periodic functions of atomic number; the long form has 7 periods, 18 groups and s, p, d, f blocks.",
  "t8":"Elements with Z > 100 first get a temporary IUPAC name: one root per digit (0 ni⁠l, 1 un, 2 bi, 3 tr⁠i, 4 qu⁠ad, 5 pe⁠nt, 6 he⁠x, 7 se⁠pt, 8 oc⁠t, 9 en⁠n) + ium. Z = 101 → {n} ({s}), now named mendelevium (Md).",
  "q5":"Element Z = {Z} gets a temporary IUPAC name. Write its name and symbol.",
  "s5b":"Join the roots and add ium: {n}",
  "s5c":"Symbol = the first letters of the roots: {s}",
  "q6":"{A} and {B} each have 10 electrons (they are isoelectronic). Which ion is larger?",
  "s6a":"Nuclear charge: {A} has Z = {za}, {B} has Z = {zb}",
  "s6b":"More protons pull the same 10 electrons closer, so the ion with the smaller Z is larger",
  "q7":"Which releases more energy when it gains an electron (more negative ΔegH): {A} or {B}?",
  "s7b":"ΔegH grows more negative across a period towards the halogens and less negative down a group; noble gases have positive values",
  "s7f":"F is so small that its electrons repel the incoming one, so Cl's ΔegH is more negative than F's",
  "q8":"{A} is in group {ga} and {B} is in group {gb}. Use their valencies to write the formula of their compound and the oxidation state of {A}.",
  "s8a":"Valency: {A} = {va}, {B} = {vb} (groups 1, 2, 13, 14: as the group; groups 15–17: 18 − group)",
  "s8b":"Cross the valencies: {f}",
  "name":"Periodic Table Trends",
  "fsub":"across a period (→): radius ↓, ionisation energy ↑, electronegativity ↑ · down a group (↓): the opposite",
  "idea":"Elements in the same group have the same number of outer electrons. Across a period the nuclear charge grows and atoms shrink; down a group new shells are added and atoms grow. Size decides how tightly the outer electrons are held.",
  "p.A":"element A","p.B":"element B",
  "ex.oil":"🛢️ Why sodium is kept in oil","ex.halogen":"🧴 Halogens in disinfectants","ex.neon":"💡 Noble gases in glowing signs","ex.wire":"🔌 Metals in electric wires",
  "els":NM.en,"ty":"metal|non-metal|metalloid|noble gas","u.ie":"kJ/mol",
  "v.pg":"period {p}, group {g} · {ty}","v.r":"atomic radius","v.ie":"first ionisation energy","v.en":"electronegativity (Pauling)","v.met":"more metallic",
  "rel.g":"Same group: going down, a new electron shell is added each period, so the atom is bigger and its outer electrons are held less tightly.",
  "rel.p":"Same period: going across, the nuclear charge increases while the number of shells stays the same, so the atom is smaller and holds its electrons more tightly.",
  "rel.x":"Different period and group: count the shells first (more shells = bigger atom), then compare the nuclear charge.",
  "rel.s":"Both are the same element: choose two different elements to compare.",
  "t1":"{A}: period {pa}, group {ga}. {B}: period {pb}, group {gb}. {rel}",
  "t2":"Atomic radius: {A} {ra} pm, {B} {rb} pm. First ionisation energy: {A} {ia}, {B} {ib} kJ/mol.",
  "t3":"Electronegativity: {A} {ea}, {B} {eb}. Ask: which one loses electrons more easily? ({M}: it is more metallic.)",
  "t4.oil":"Sodium and potassium lose their single outer electron very easily, so they react fast with air and water. They are stored under kerosene. Potassium, lower in group 1, is even more reactive.",
  "t4.halogen":"Halogens need one more electron to fill their outer shell. Chlorine (bleach, water treatment) pulls electrons strongly; iodine (tincture of iodine) is bigger and milder. Reactivity falls down group 17.",
  "t4.neon":"Noble gases have full outer shells and very high ionisation energies, so they hardly react. In a sign tube, electricity makes neon glow red-orange and argon glow lavender-blue.",
  "t4.wire":"Metals have low ionisation energies, so their outer electrons move freely: that is why copper and aluminium carry current. Aluminium is lighter (power lines); copper conducts better (house wiring).",
  "c.across":"across a period","c.down":"down a group","c.metal":"metallic","c.non":"non-metallic","c.met":"metallic character",
  "q1":"On the board: {A} and {B}. Which has the larger atomic radius, and which has the higher first ionisation energy?",
  "s1a":"{A}: period {pa}, group {ga}; {B}: period {pb}, group {gb}.",
  "s1c":"Radius: {A} {ra} pm, {B} {rb} pm. Ionisation energy: {A} {ia}, {B} {ib} kJ/mol.",
  "a1":"larger atom: {R}; higher ionisation energy: {I}",
  "q2":"Which atom is larger: {A} or {B}? Explain using the periodic table.",
  "s2a":"Both are in period {p}: {X} is in group {gx}, {Y} in group {gy}.",
  "q3":"Which has the higher first ionisation energy: {A} or {B}?",
  "s3a":"Both are in group {g}: {X} is in period {px}, {Y} in period {py}.",
  "s3b":"Down a group the outer electron is farther from the nucleus and shielded by more shells, so it is easier to remove.",
  "a3":"{H} ({ih} > {il} kJ/mol)",
  "q4":"Which element is more electronegative: {A} or {B}?",
  "s4a":"Electronegativity increases across a period and decreases down a group (fluorine is the highest).",
  "s4b":"{A}: {ea}, {B}: {eb} (Pauling scale)"
 },
 es:{
  "sw.ex.oil":"En el laboratorio, el sodio se guarda bajo aceite porque reacciona con el aire y el agua.","sw.ex.halogen":"El cloro (en la lejía) y el yodo (que se pone en las heridas) son de la misma familia.","sw.ex.neon":"Los letreros luminosos de las tiendas están llenos de gases nobles como el neón y el argón.","sw.ex.wire":"Los cables eléctricos están hechos de metales como el cobre y el aluminio.","sw.ex.ions":"La sal de mesa está hecha de sodio y cloro.","sw.ex.triad":"Hace mucho, los químicos notaron que el litio, el sodio y el potasio se comportan parecido.","sw.cmp":"Aquí comparamos <b>{A}</b> (átomo dorado) y <b>{B}</b> (átomo azul).","sw.table":"La <b>tabla periódica</b> ordena los elementos en filas y columnas. Los elementos de una misma columna se comportan parecido, porque sus <b>electrones</b> exteriores (partículas diminutas con carga alrededor del átomo) coinciden.","sw.same":"Los dos son {A}: elige dos elementos distintos para comparar.","sw.trySame":"Pruébalo: elige un segundo elemento y mira los dos átomos lado a lado.","sw.pos":"{Ac} está en la fila {ra}, columna {ca}. {Bc} está en la fila {rb}, columna {cb}.","sw.rel.g":"Misma columna: el de más abajo tiene más capas de electrones, así que es más grande.","sw.rel.p":"Misma fila: hacia la derecha, el centro del átomo atrae con más fuerza, así que los átomos son más pequeños.","sw.rel.x":"Más capas de electrones hacen un átomo más grande, pero una atracción más fuerte de su centro lo hace más pequeño. Mira los tamaños:","sw.sizeEq":"Tamaño: los dos miden {sa} pm (pm: una unidad de longitud diminuta).","sw.size":"Tamaño: {A} mide {sa} pm y {B} mide {sb} pm (pm: una unidad de longitud diminuta). Así que <b>{big}</b> es más grande.","sw.energy":"Energía para arrancar un electrón: {A} {ea}, {B} {eb} (kJ/mol, una unidad de energía).","sw.eEq":"Son iguales.","sw.noble":"Los dos son gases nobles: sujetan sus electrones tan fuerte que casi no reaccionan.","sw.met":"{met} los suelta con más facilidad. Eso lo hace el <b>más parecido a un metal</b> de los dos.","sw.try":"Pruébalo: elige dos elementos de una misma columna, luego de una misma fila, y compara los átomos dorado y azul.",
  "s7a":"ΔegH de {A}: {ea}; de {B}: {eb} {u}",
  "a7":"{A}: {v} {u}, la más negativa",
  "p.m":"tendencias",
  "ex.ions":"🧂 Iones de la sal: Na⁺ y Cl⁻ (radio iónico, ΔegH)",
  "ex.triad":"📜 Historia: la tríada de Döbereiner Li, Na, K",
  "t4.ions":"En la sal de mesa, el sodio pierde un electrón (Na 190 pm → Na⁺ 102 pm) y el cloro gana uno (Cl 79 pm → Cl⁻ 181 pm). La ΔegH del cloro, −349 kJ/mol, es la más negativa de todos los elementos.",
  "t4.triad":"Döbereiner (1829): en la tríada Li, Na, K la masa atómica del elemento central, 23, es la media de 7 y 39, y sus propiedades quedan entre las de los otros dos. Mendeléiev usó estos patrones para predecir elementos que faltaban.",
  "v.ion":"radio iónico",
  "v.eg":"entalpía de ganancia electrónica",
  "v.ox":"estados de oxidación",
  "t5":"Iones: {A} → {ia} ({ra} pm; átomo {RA} pm), {B} → {ib} ({rb} pm; átomo {RB} pm). Un catión es menor que su átomo y un anión, mayor. Entalpía de ganancia electrónica ΔegH: {A} {ea}, {B} {eb} kJ/mol; cuanto más negativa, más fácil capta un electrón: los halógenos son los que más, los gases nobles nada (valor positivo).",
  "t6":"Valencia y estados de oxidación: {A}: {oa}; {B}: {ob}. A lo largo de un período la valencia sube 1, 2, 3, 4 y luego baja 3, 2, 1 (18 − grupo); los metales de la izquierda pierden electrones (reductores), los no metales de la derecha los ganan (oxidantes), y la reactividad es mínima en el centro.",
  "t7":"Origen de la tabla: las tríadas de Döbereiner, las octavas de Newlands y luego Mendeléiev (1869), que ordenó los elementos por masa atómica y dejó huecos, prediciendo el eka-silicio (germanio). Moseley demostró que el número atómico es el orden verdadero. Ley periódica moderna: las propiedades son funciones periódicas del número atómico; la tabla larga tiene 7 períodos, 18 grupos y bloques s, p, d, f.",
  "t8":"Los elementos con Z > 100 reciben primero un nombre provisional de la IUPAC: una raíz por cifra (0 ni⁠l, 1 un, 2 bi, 3 tr⁠i, 4 qu⁠ad, 5 pe⁠nt, 6 he⁠x, 7 se⁠pt, 8 oc⁠t, 9 en⁠n) + ium. Z = 101 → {n} ({s}), hoy llamado mendelevio (Md).",
  "q5":"El elemento Z = {Z} recibe un nombre provisional de la IUPAC. Escribe su nombre y su símbolo.",
  "s5b":"Une las raíces y añade ium: {n}",
  "s5c":"Símbolo = las iniciales de las raíces: {s}",
  "q6":"{A} y {B} tienen 10 electrones cada uno (son isoelectrónicos). ¿Qué ion es mayor?",
  "s6a":"Carga nuclear: {A} tiene Z = {za}, {B} tiene Z = {zb}",
  "s6b":"Más protones atraen más cerca los mismos 10 electrones, así que el ion de menor Z es el mayor",
  "q7":"¿Cuál libera más energía al ganar un electrón (ΔegH más negativa): {A} o {B}?",
  "s7b":"La ΔegH se hace más negativa a lo largo de un período hacia los halógenos y menos negativa al bajar en un grupo; los gases nobles tienen valores positivos",
  "s7f":"El F es tan pequeño que sus electrones repelen al que llega, por eso la ΔegH del Cl es más negativa que la del F",
  "q8":"{A} está en el grupo {ga} y {B} en el grupo {gb}. Usa sus valencias para escribir la fórmula de su compuesto y el estado de oxidación de {A}.",
  "s8a":"Valencia: {A} = {va}, {B} = {vb} (grupos 1, 2, 13, 14: como el grupo; grupos 15–17: 18 − grupo)",
  "s8b":"Cruza las valencias: {f}",
  "name":"Tendencias de la tabla periódica",
  "fsub":"a lo largo de un periodo (→): radio ↓, energía de ionización ↑, electronegatividad ↑ · hacia abajo en un grupo (↓): lo contrario",
  "idea":"Los elementos de un mismo grupo tienen el mismo número de electrones externos. A lo largo de un periodo crece la carga nuclear y los átomos se encogen; al bajar en un grupo se agregan capas y los átomos crecen. El tamaño decide qué tan fuerte se retienen los electrones externos.",
  "p.A":"elemento A","p.B":"elemento B",
  "ex.oil":"🛢️ Por qué el sodio se guarda en aceite","ex.halogen":"🧴 Halógenos en desinfectantes","ex.neon":"💡 Gases nobles en letreros luminosos","ex.wire":"🔌 Metales en cables eléctricos",
  "els":NM.es,"ty":"metal|no metal|metaloide|gas noble","u.ie":"kJ/mol",
  "v.pg":"periodo {p}, grupo {g} · {ty}","v.r":"radio atómico","v.ie":"primera energía de ionización","v.en":"electronegatividad (Pauling)","v.met":"más metálico",
  "rel.g":"Mismo grupo: al bajar se agrega una capa de electrones en cada periodo, así que el átomo es más grande y retiene menos sus electrones externos.",
  "rel.p":"Mismo periodo: al avanzar aumenta la carga nuclear y el número de capas no cambia, así que el átomo es más pequeño y retiene más sus electrones.",
  "rel.x":"Distinto periodo y grupo: cuenta primero las capas (más capas = átomo más grande) y luego compara la carga nuclear.",
  "rel.s":"Es el mismo elemento: elige dos elementos distintos para comparar.",
  "t1":"{A}: periodo {pa}, grupo {ga}. {B}: periodo {pb}, grupo {gb}. {rel}",
  "t2":"Radio atómico: {A} {ra} pm, {B} {rb} pm. Primera energía de ionización: {A} {ia}, {B} {ib} kJ/mol.",
  "t3":"Electronegatividad: {A} {ea}, {B} {eb}. Pregunta: ¿cuál pierde electrones con más facilidad? ({M}: es más metálico.)",
  "t4.oil":"El sodio y el potasio pierden muy fácilmente su único electrón externo, así que reaccionan rápido con el aire y el agua. Se guardan bajo queroseno. El potasio, más abajo en el grupo 1, es aún más reactivo.",
  "t4.halogen":"A los halógenos les falta un electrón para llenar su capa externa. El cloro (lejía, potabilización del agua) atrae electrones con fuerza; el yodo (tintura de yodo) es más grande y más suave. La reactividad baja en el grupo 17.",
  "t4.neon":"Los gases nobles tienen la capa externa llena y energías de ionización muy altas, así que casi no reaccionan. En un tubo de letrero, la electricidad hace brillar el neón en rojo anaranjado y el argón en azul lavanda.",
  "t4.wire":"Los metales tienen energías de ionización bajas, así que sus electrones externos se mueven libremente: por eso el cobre y el aluminio conducen la corriente. El aluminio es más ligero (líneas de alta tensión); el cobre conduce mejor (instalación de casas).",
  "c.across":"a lo largo del periodo","c.down":"bajando en el grupo","c.metal":"metálico","c.non":"no metálico","c.met":"carácter metálico",
  "q1":"En la pizarra: {A} y {B}. ¿Cuál tiene mayor radio atómico y cuál tiene mayor primera energía de ionización?",
  "s1a":"{A}: periodo {pa}, grupo {ga}; {B}: periodo {pb}, grupo {gb}.",
  "s1c":"Radio: {A} {ra} pm, {B} {rb} pm. Energía de ionización: {A} {ia}, {B} {ib} kJ/mol.",
  "a1":"átomo más grande: {R}; mayor energía de ionización: {I}",
  "q2":"¿Qué átomo es más grande: {A} o {B}? Explica con la tabla periódica.",
  "s2a":"Ambos están en el periodo {p}: {X} en el grupo {gx}, {Y} en el grupo {gy}.",
  "q3":"¿Cuál tiene mayor primera energía de ionización: {A} o {B}?",
  "s3a":"Ambos están en el grupo {g}: {X} en el periodo {px}, {Y} en el periodo {py}.",
  "s3b":"Al bajar en un grupo el electrón externo está más lejos del núcleo y más apantallado, así que es más fácil quitarlo.",
  "a3":"{H} tiene más ({ih} > {il} kJ/mol)",
  "q4":"¿Qué elemento es más electronegativo: {A} o {B}?",
  "s4a":"La electronegatividad aumenta a lo largo de un periodo y disminuye al bajar en un grupo (el flúor es el más alto).",
  "s4b":"{A}: {ea}, {B}: {eb} (escala de Pauling)"
 },
 hi:{
  "sw.ex.oil":"प्रयोगशाला में सोडियम को तेल में रखा जाता है क्योंकि वह हवा और पानी से क्रिया करता है।","sw.ex.halogen":"क्लोरीन (ब्लीच में) और आयोडीन (घाव पर लगाया जाता है) एक ही परिवार के हैं।","sw.ex.neon":"दुकानों के चमकते बोर्ड नियॉन और आर्गन जैसी उत्कृष्ट गैसों से भरे होते हैं।","sw.ex.wire":"बिजली के तार ताँबे और ऐलुमिनियम जैसी धातुओं से बनते हैं।","sw.ex.ions":"खाने का नमक सोडियम और क्लोरीन से बना है।","sw.ex.triad":"बहुत पहले रसायनज्ञों ने देखा कि लिथियम, सोडियम और पोटैशियम एक जैसा व्यवहार करते हैं।","sw.cmp":"यहाँ हम <b>{A}</b> (सुनहरा परमाणु) और <b>{B}</b> (नीला परमाणु) की तुलना करते हैं।","sw.table":"<b>आवर्त सारणी</b> तत्वों को पंक्तियों और स्तंभों में रखती है। एक स्तंभ के तत्व एक जैसा व्यवहार करते हैं, क्योंकि उनके बाहरी <b>इलेक्ट्रॉन</b> (परमाणु के चारों ओर छोटे आवेशित कण) मिलते-जुलते हैं।","sw.same":"दोनों {A} हैं: तुलना के लिए दो अलग तत्व चुनिए।","sw.trySame":"करके देखिए: दूसरा तत्व चुनिए और दोनों परमाणुओं को अगल-बगल देखिए।","sw.pos":"{Ac} पंक्ति {ra}, स्तंभ {ca} में है। {Bc} पंक्ति {rb}, स्तंभ {cb} में है।","sw.rel.g":"एक ही स्तंभ: नीचे वाले में इलेक्ट्रॉनों की ज़्यादा परतें (कोश) हैं, इसलिए वह बड़ा है।","sw.rel.p":"एक ही पंक्ति: दाईं ओर जाने पर परमाणु का केंद्र ज़्यादा ज़ोर से खींचता है, इसलिए परमाणु छोटे होते जाते हैं।","sw.rel.x":"इलेक्ट्रॉनों की ज़्यादा परतें परमाणु को बड़ा बनाती हैं, पर केंद्र का ज़्यादा खिंचाव उसे छोटा बनाता है। आकार देखिए:","sw.sizeEq":"आकार: दोनों {sa} pm चौड़े हैं (pm: लंबाई की एक बहुत छोटी इकाई)।","sw.size":"आकार: {A} {sa} pm है और {B} {sb} pm (pm: लंबाई की एक बहुत छोटी इकाई)। इसलिए <b>{big}</b> बड़ा है।","sw.energy":"एक इलेक्ट्रॉन खींचकर निकालने की ऊर्जा: {A} {ea}, {B} {eb} (kJ/mol, ऊर्जा की एक इकाई)।","sw.eEq":"दोनों बराबर हैं।","sw.noble":"दोनों उत्कृष्ट गैसें हैं: वे अपने इलेक्ट्रॉन इतनी कसकर पकड़ती हैं कि मुश्किल से क्रिया करती हैं।","sw.met":"{met} इलेक्ट्रॉन आसानी से छोड़ देता है। इससे वह दोनों में <b>ज़्यादा धातु जैसा</b> है।","sw.try":"करके देखिए: एक स्तंभ के दो तत्व चुनिए, फिर एक पंक्ति के, और सुनहरे व नीले परमाणुओं की तुलना कीजिए।",
  "s7a":"Δeg⁠H: {A} {ea} · {B} {eb} {u}",
  "a7":"{A}: {v} {u}, अधिक ऋणात्मक",
  "p.m":"दिखाई गई प्रवृत्तियाँ",
  "ex.ions":"🧂 नमक के आयन: Na⁺ और Cl⁻ (आयनिक त्रिज्या, Δeg⁠H)",
  "ex.triad":"📜 इतिहास: डॉबेराइनर का त्रिक Li, Na, K",
  "t4.ions":"साधारण नमक में सोडियम एक इलेक्ट्रॉन खोता है (Na 190 pm → Na⁺ 102 pm) और क्लोरीन एक इलेक्ट्रॉन लेता है (Cl 79 pm → Cl⁻ 181 pm)। क्लोरीन की Δeg⁠H, −349 kJ/मोल, सभी तत्वों में सबसे अधिक ऋणात्मक है।",
  "t4.triad":"डॉबेराइनर (1829): त्रिक Li, Na, K में बीच वाले तत्व का परमाणु द्रव्यमान 23, 7 और 39 का औसत है, और उसके गुण भी दोनों के बीच हैं। मेंडेलीफ़ ने ऐसे पैटर्न से अज्ञात तत्वों की भविष्यवाणी की।",
  "v.ion":"आयनिक त्रिज्या",
  "v.eg":"इलेक्ट्रॉन लब्धि एन्थैल्पी",
  "v.ox":"ऑक्सीकरण अवस्थाएँ",
  "t5":"आयन: {A} → {ia} ({ra} pm; परमाणु {RA} pm), {B} → {ib} ({rb} pm; परमाणु {RB} pm)। धनायन अपने परमाणु से छोटा और ऋणायन बड़ा होता है। इलेक्ट्रॉन लब्धि एन्थैल्पी Δeg⁠H: {A} {ea}, {B} {eb} kJ/मोल; जितनी अधिक ऋणात्मक, उतनी आसानी से परमाणु इलेक्ट्रॉन लेता है: हैलोजन सबसे अधिक, उत्कृष्ट गैसें बिल्कुल नहीं (धनात्मक)।",
  "t6":"संयोजकता और ऑक्सीकरण अवस्थाएँ: {A}: {oa}; {B}: {ob}। आवर्त में बाएँ से दाएँ संयोजकता 1, 2, 3, 4 बढ़ती है, फिर 3, 2, 1 घटती है (18 − समूह); बाईं ओर की धातुएँ इलेक्ट्रॉन खोती हैं (अपचायक), दाईं ओर की अधातुएँ इलेक्ट्रॉन लेती हैं (ऑक्सीकारक), और बीच में अभिक्रियाशीलता सबसे कम होती है।",
  "t7":"आवर्त सारणी का विकास: डॉबेराइनर के त्रिक, न्यूलैंड्स के अष्टक, फिर मेंडेलीफ़ (1869) ने तत्वों को परमाणु द्रव्यमान के क्रम में रखा और रिक्त स्थान छोड़कर एका-सिलिकॉन (जर्मेनियम) की भविष्यवाणी की। मोज़ले ने दिखाया कि सही क्रम परमाणु संख्या का है। आधुनिक आवर्त नियम: तत्वों के गुण उनकी परमाणु संख्या के आवर्ती फलन हैं; दीर्घ रूप सारणी में 7 आवर्त, 18 समूह और s, p, d, f खंड हैं।",
  "t8":"Z > 100 वाले तत्वों को पहले आईयूपीएसी का अस्थायी नाम मिलता है: हर अंक का एक मूल (0 ni⁠l, 1 un, 2 bi, 3 tr⁠i, 4 qu⁠ad, 5 pe⁠nt, 6 he⁠x, 7 se⁠pt, 8 oc⁠t, 9 en⁠n) + iu⁠m। Z = 101 → {n} ({s}), अब इसका नाम मेंडेलीवियम (Md) है।",
  "q5":"तत्व Z = {Z} को आईयूपीएसी का अस्थायी नाम मिलता है। इसका नाम और प्रतीक लिखिए।",
  "s5b":"मूल जोड़कर iu⁠m लगाइए: {n}",
  "s5c":"प्रतीक = मूलों के पहले अक्षर: {s}",
  "q6":"{A} और {B} दोनों में 10 इलेक्ट्रॉन हैं (समइलेक्ट्रॉनी)। कौन-सा आयन बड़ा है?",
  "s6a":"नाभिकीय आवेश: {A} का Z = {za}, {B} का Z = {zb}",
  "s6b":"अधिक प्रोटॉन उन्हीं 10 इलेक्ट्रॉनों को अधिक पास खींचते हैं, इसलिए कम Z वाला आयन बड़ा है",
  "q7":"इलेक्ट्रॉन लेने पर कौन अधिक ऊर्जा मुक्त करता है (अधिक ऋणात्मक Δeg⁠H): {A} या {B}?",
  "s7b":"आवर्त में हैलोजन की ओर Δeg⁠H अधिक ऋणात्मक होती है और समूह में नीचे कम ऋणात्मक; उत्कृष्ट गैसों के मान धनात्मक हैं",
  "s7f":"F इतना छोटा है कि उसके इलेक्ट्रॉन आने वाले इलेक्ट्रॉन को प्रतिकर्षित करते हैं, इसलिए Cl की Δeg⁠H F से अधिक ऋणात्मक है",
  "q8":"{A} समूह {ga} में और {B} समूह {gb} में है। उनकी संयोजकताओं से उनके यौगिक का सूत्र और {A} की ऑक्सीकरण अवस्था लिखिए।",
  "s8a":"संयोजकता: {A} = {va}, {B} = {vb} (समूह 1, 2, 13, 14: समूह के अनुसार; समूह 15–17: 18 − समूह)",
  "s8b":"संयोजकताएँ अदला-बदली कीजिए: {f}",
  "name":"आवर्त सारणी में प्रवृत्तियाँ",
  "fsub":"आवर्त में बाएँ से दाएँ (→): त्रिज्या ↓, आयनन ऊर्जा ↑, विद्युत ऋणात्मकता ↑ · समूह में ऊपर से नीचे (↓): उल्टा",
  "idea":"एक ही समूह के तत्वों में बाहरी इलेक्ट्रॉनों की संख्या समान होती है। आवर्त में आगे बढ़ने पर नाभिकीय आवेश बढ़ता है और परमाणु छोटे होते हैं; समूह में नीचे जाने पर नए कोश जुड़ते हैं और परमाणु बड़े होते हैं। आकार तय करता है कि बाहरी इलेक्ट्रॉन कितनी मज़बूती से बँधे हैं।",
  "p.A":"तत्व A","p.B":"तत्व B",
  "ex.oil":"🛢️ सोडियम को तेल में क्यों रखते हैं","ex.halogen":"🧴 कीटाणुनाशकों में हैलोजन","ex.neon":"💡 चमकते बोर्डों में उत्कृष्ट गैसें","ex.wire":"🔌 बिजली के तारों में धातुएँ",
  "els":NM.hi,"ty":"धातु|अधातु|उपधातु|उत्कृष्ट गैस","u.ie":"kJ/मोल",
  "v.pg":"आवर्त {p}, समूह {g} · {ty}","v.r":"परमाणु त्रिज्या","v.ie":"प्रथम आयनन ऊर्जा","v.en":"विद्युत ऋणात्मकता (पॉलिंग)","v.met":"अधिक धात्विक",
  "rel.g":"एक ही समूह: नीचे जाने पर हर आवर्त में एक नया इलेक्ट्रॉन कोश जुड़ता है, इसलिए परमाणु बड़ा होता है और बाहरी इलेक्ट्रॉन कम मज़बूती से बँधे रहते हैं।",
  "rel.p":"एक ही आवर्त: आगे बढ़ने पर नाभिकीय आवेश बढ़ता है पर कोशों की संख्या वही रहती है, इसलिए परमाणु छोटा होता है और इलेक्ट्रॉनों को ज़्यादा मज़बूती से पकड़ता है।",
  "rel.x":"अलग आवर्त और अलग समूह: पहले कोश गिनिए (अधिक कोश = बड़ा परमाणु), फिर नाभिकीय आवेश की तुलना कीजिए।",
  "rel.s":"दोनों एक ही तत्व हैं: तुलना के लिए दो अलग तत्व चुनिए।",
  "t1":"{A}: आवर्त {pa}, समूह {ga}। {B}: आवर्त {pb}, समूह {gb}। {rel}",
  "t2":"परमाणु त्रिज्या: {A} {ra} pm, {B} {rb} pm। प्रथम आयनन ऊर्जा: {A} {ia}, {B} {ib} kJ/मोल।",
  "t3":"विद्युत ऋणात्मकता: {A} {ea}, {B} {eb}। पूछिए: कौन इलेक्ट्रॉन आसानी से खोता है? ({M}: वह अधिक धात्विक है।)",
  "t4.oil":"सोडियम और पोटैशियम अपना एकमात्र बाहरी इलेक्ट्रॉन बहुत आसानी से खो देते हैं, इसलिए हवा और पानी से तेज़ी से अभिक्रिया करते हैं। इन्हें मिट्टी के तेल में रखा जाता है। समूह 1 में नीचे स्थित पोटैशियम और भी अधिक क्रियाशील है।",
  "t4.halogen":"हैलोजन को बाहरी कोश भरने के लिए एक इलेक्ट्रॉन चाहिए। क्लोरीन (ब्लीच, जल शोधन) इलेक्ट्रॉनों को ज़ोर से खींचती है; आयोडीन (टिंचर आयोडीन) बड़ी और हल्की है। समूह 17 में नीचे क्रियाशीलता घटती है।",
  "t4.neon":"उत्कृष्ट गैसों के बाहरी कोश पूरे भरे होते हैं और आयनन ऊर्जा बहुत अधिक होती है, इसलिए वे लगभग अभिक्रिया नहीं करतीं। बोर्ड की नली में बिजली से निऑन लाल-नारंगी और आर्गन हल्की नीली चमकती है।",
  "t4.wire":"धातुओं की आयनन ऊर्जा कम होती है, इसलिए उनके बाहरी इलेक्ट्रॉन मुक्त रूप से चलते हैं: इसीलिए ताँबा और ऐलुमिनियम धारा ले जाते हैं। ऐलुमिनियम हल्का है (बिजली की लाइनें); ताँबा बेहतर चालक है (घर की वायरिंग)।",
  "c.across":"आवर्त में आगे","c.down":"समूह में नीचे","c.metal":"धात्विक","c.non":"अधात्विक","c.met":"धात्विक गुण",
  "q1":"बोर्ड पर: {A} और {B}। किसकी परमाणु त्रिज्या बड़ी है, और किसकी प्रथम आयनन ऊर्जा अधिक है?",
  "s1a":"{A}: आवर्त {pa}, समूह {ga}; {B}: आवर्त {pb}, समूह {gb}।",
  "s1c":"त्रिज्या: {A} {ra} pm, {B} {rb} pm। आयनन ऊर्जा: {A} {ia}, {B} {ib} kJ/मोल।",
  "a1":"बड़ा परमाणु: {R}; अधिक आयनन ऊर्जा: {I}",
  "q2":"कौन-सा परमाणु बड़ा है: {A} या {B}? आवर्त सारणी से समझाइए।",
  "s2a":"दोनों आवर्त {p} में हैं: {X} समूह {gx} में, {Y} समूह {gy} में।",
  "q3":"किसकी प्रथम आयनन ऊर्जा अधिक है: {A} या {B}?",
  "s3a":"दोनों समूह {g} में हैं: {X} आवर्त {px} में, {Y} आवर्त {py} में।",
  "s3b":"समूह में नीचे बाहरी इलेक्ट्रॉन नाभिक से दूर और अधिक कोशों से परिरक्षित होता है, इसलिए उसे निकालना आसान होता है।",
  "a3":"{H} ({ih} > {il} kJ/मोल)",
  "q4":"कौन-सा तत्व अधिक विद्युत ऋणात्मक है: {A} या {B}?",
  "s4a":"विद्युत ऋणात्मकता आवर्त में आगे बढ़ने पर बढ़ती है और समूह में नीचे जाने पर घटती है (फ्लुओरीन की सबसे अधिक)।",
  "s4b":"{A}: {ea}, {B}: {eb} (पॉलिंग पैमाना)"
 },
 te:{
  "sw.ex.oil":"ప్రయోగశాలలో సోడియంను నూనెలో ఉంచుతారు, ఎందుకంటే అది గాలి, నీటితో చర్య జరుపుతుంది.","sw.ex.halogen":"క్లోరిన్ (బ్లీచ్‌లో), అయోడిన్ (గాయాలకు రాసేది) ఒకే కుటుంబానికి చెందినవి.","sw.ex.neon":"మెరిసే దుకాణ బోర్డుల్లో నియాన్, ఆర్గాన్ వంటి జడ వాయువులు నిండి ఉంటాయి.","sw.ex.wire":"విద్యుత్ తీగలు రాగి, అల్యూమినియం వంటి లోహాలతో తయారవుతాయి.","sw.ex.ions":"వంట ఉప్పు సోడియం, క్లోరిన్‌లతో తయారైంది.","sw.ex.triad":"చాలా కాలం క్రితం రసాయన శాస్త్రవేత్తలు లిథియం, సోడియం, పొటాషియం ఒకేలా ప్రవర్తిస్తాయని గమనించారు.","sw.cmp":"ఇక్కడ మనం <b>{A}</b> (బంగారు రంగు పరమాణువు), <b>{B}</b> (నీలి పరమాణువు) లను పోలుస్తాం.","sw.table":"<b>ఆవర్తన పట్టిక</b> మూలకాలను వరుసలు, నిలువు వరుసలలో అమరుస్తుంది. ఒకే నిలువు వరుసలోని మూలకాలు ఒకేలా ప్రవర్తిస్తాయి, ఎందుకంటే వాటి బయటి <b>ఎలక్ట్రాన్లు</b> (పరమాణువు చుట్టూ ఉండే చిన్న ఆవేశిత కణాలు) సరిపోలుతాయి.","sw.same":"రెండూ {A}: పోల్చడానికి రెండు వేర్వేరు మూలకాలను ఎంచుకోండి.","sw.trySame":"ప్రయత్నించండి: రెండో మూలకాన్ని ఎంచుకుని రెండు పరమాణువులను పక్కపక్కనే చూడండి.","sw.pos":"{Ac} వరుస {ra}, నిలువు వరుస {ca} లో ఉంది. {Bc} వరుస {rb}, నిలువు వరుస {cb} లో ఉంది.","sw.rel.g":"ఒకే నిలువు వరుస: కిందిదానికి ఎలక్ట్రాన్ల పొరలు (కక్ష్యలు) ఎక్కువ, కాబట్టి అది పెద్దది.","sw.rel.p":"ఒకే వరుస: కుడివైపు వెళ్తే పరమాణువు కేంద్రం ఎక్కువ బలంగా లాగుతుంది, కాబట్టి పరమాణువులు చిన్నవవుతాయి.","sw.rel.x":"ఎక్కువ ఎలక్ట్రాన్ పొరలు పరమాణువును పెద్దది చేస్తాయి, కానీ కేంద్రం నుంచి బలమైన ఆకర్షణ దాన్ని చిన్నది చేస్తుంది. పరిమాణాలు చూడండి:","sw.sizeEq":"పరిమాణం: రెండూ {sa} pm అడ్డంగా ఉన్నాయి (pm: పొడవుకు చాలా చిన్న ప్రమాణం).","sw.size":"పరిమాణం: {A} {sa} pm, {B} {sb} pm (pm: పొడవుకు చాలా చిన్న ప్రమాణం). కాబట్టి <b>{big}</b> పెద్దది.","sw.energy":"ఒక ఎలక్ట్రాన్‌ను లాగి తీయడానికి శక్తి: {A} {ea}, {B} {eb} (kJ/mol, శక్తి ప్రమాణం).","sw.eEq":"అవి సమానం.","sw.noble":"రెండూ జడ వాయువులు: అవి తమ ఎలక్ట్రాన్లను ఎంత గట్టిగా పట్టుకుంటాయంటే దాదాపు చర్య జరపవు.","sw.met":"{met} ఎలక్ట్రాన్‌ను సులభంగా వదులుతుంది. అందుకే రెండింటిలో అది <b>ఎక్కువ లోహ స్వభావం</b> ఉన్నది.","sw.try":"ప్రయత్నించండి: ఒకే నిలువు వరుసలోని రెండు మూలకాలను, తర్వాత ఒకే వరుసలోనివి ఎంచుకుని బంగారు, నీలి పరమాణువులను పోల్చండి.",
  "s7a":"Δeg⁠H: {A} {ea} · {B} {eb} {u}",
  "a7":"{A}: {v} {u}, ఎక్కువ రుణాత్మకం",
  "p.m":"చూపే ధోరణులు",
  "ex.ions":"🧂 ఉప్పులో అయాన్‌లు: Na⁺, Cl⁻ (అయానిక వ్యాసార్ధం, Δeg⁠H)",
  "ex.triad":"📜 చరిత్ర: డోబెరైనర్ త్రికం Li, Na, K",
  "t4.ions":"ఉప్పులో సోడియం ఒక ఎలక్ట్రాన్‌ను కోల్పోతుంది (Na 190 pm → Na⁺ 102 pm), క్లోరిన్ ఒక ఎలక్ట్రాన్‌ను పొందుతుంది (Cl 79 pm → Cl⁻ 181 pm). క్లోరిన్ Δeg⁠H, −349 kJ/మోల్, అన్ని మూలకాలలో అత్యధిక రుణాత్మకం.",
  "t4.triad":"డోబెరైనర్ (1829): Li, Na, K త్రికంలో మధ్య మూలకం పరమాణు ద్రవ్యరాశి 23, 7 మరియు 39 ల సగటు; దాని ధర్మాలూ వాటి మధ్యలో ఉంటాయి. మెండలీఫ్ ఇలాంటి అమరికలతో కనుగొనని మూలకాలను ముందే ఊహించారు.",
  "v.ion":"అయానిక వ్యాసార్ధం",
  "v.eg":"ఎలక్ట్రాన్ గ్రాహ్య ఎంథాల్పీ",
  "v.ox":"ఆక్సీకరణ స్థితులు",
  "t5":"అయాన్‌లు: {A} → {ia} ({ra} pm; పరమాణువు {RA} pm), {B} → {ib} ({rb} pm; పరమాణువు {RB} pm). కాటయాన్ దాని పరమాణువు కంటే చిన్నది, ఆనయాన్ పెద్దది. ఎలక్ట్రాన్ గ్రాహ్య ఎంథాల్పీ Δeg⁠H: {A} {ea}, {B} {eb} kJ/మోల్; ఎంత రుణాత్మకమైతే అంత సులువుగా ఎలక్ట్రాన్‌ను తీసుకుంటుంది: హాలోజన్‌లు అత్యధికం, జడ వాయువులు అసలు తీసుకోవు (ధనాత్మకం).",
  "t6":"సంయోజకత, ఆక్సీకరణ స్థితులు: {A}: {oa}; {B}: {ob}. పీరియడ్‌లో ఎడమ నుంచి కుడికి సంయోజకత 1, 2, 3, 4 పెరిగి తర్వాత 3, 2, 1 తగ్గుతుంది (18 − గ్రూప్); ఎడమవైపు లోహాలు ఎలక్ట్రాన్‌లు కోల్పోతాయి (క్షయకారులు), కుడివైపు అలోహాలు ఎలక్ట్రాన్‌లు పొందుతాయి (ఆక్సీకారులు), మధ్యలో చర్యాశీలత అతి తక్కువ.",
  "t7":"ఆవర్తన పట్టిక పుట్టుక: డోబెరైనర్ త్రికాలు, న్యూలాండ్స్ అష్టకాలు, తర్వాత మెండలీఫ్ (1869) మూలకాలను పరమాణు ద్రవ్యరాశి క్రమంలో అమర్చి ఖాళీలు వదిలి ఏకా-సిలికాన్ (జెర్మేనియం) ను ఊహించారు. అసలు క్రమం పరమాణు సంఖ్య అని మోస్లే చూపారు. ఆధునిక ఆవర్తన నియమం: ధర్మాలు పరమాణు సంఖ్య యొక్క ఆవర్తన ప్రమేయాలు; దీర్ఘ రూప పట్టికలో 7 పీరియడ్‌లు, 18 గ్రూప్‌లు, s, p, d, f బ్లాక్‌లు ఉన్నాయి.",
  "t8":"Z > 100 గల మూలకాలకు మొదట ఐయూపీఏసీ తాత్కాలిక పేరు ఇస్తారు: ప్రతి అంకెకు ఒక మూలం (0 ni⁠l, 1 un, 2 bi, 3 tr⁠i, 4 qu⁠ad, 5 pe⁠nt, 6 he⁠x, 7 se⁠pt, 8 oc⁠t, 9 en⁠n) + iu⁠m. Z = 101 → {n} ({s}), ఇప్పుడు దాని పేరు మెండలీవియం (Md).",
  "q5":"మూలకం Z = {Z} కు ఐయూపీఏసీ తాత్కాలిక పేరు ఇవ్వాలి. దాని పేరు, సంకేతం రాయండి.",
  "s5b":"మూలాలను కలిపి iu⁠m చేర్చండి: {n}",
  "s5c":"సంకేతం = మూలాల మొదటి అక్షరాలు: {s}",
  "q6":"{A}, {B} రెండింటిలో 10 ఎలక్ట్రాన్‌లు ఉన్నాయి (సమ ఎలక్ట్రానిక). ఏ అయాన్ పెద్దది?",
  "s6a":"కేంద్రక ఆవేశం: {A} కు Z = {za}, {B} కు Z = {zb}",
  "s6b":"ఎక్కువ ప్రోటాన్‌లు అవే 10 ఎలక్ట్రాన్‌లను దగ్గరగా లాగుతాయి, కాబట్టి తక్కువ Z గల అయాన్ పెద్దది",
  "q7":"ఎలక్ట్రాన్‌ను పొందినప్పుడు ఏది ఎక్కువ శక్తిని విడుదల చేస్తుంది (ఎక్కువ రుణాత్మక Δeg⁠H): {A} లేదా {B}?",
  "s7b":"పీరియడ్‌లో హాలోజన్‌ల వైపు Δeg⁠H ఎక్కువ రుణాత్మకమవుతుంది, గ్రూప్‌లో కిందికి తక్కువ రుణాత్మకమవుతుంది; జడ వాయువుల విలువలు ధనాత్మకం",
  "s7f":"F చాలా చిన్నది కాబట్టి దాని ఎలక్ట్రాన్‌లు వచ్చే ఎలక్ట్రాన్‌ను వికర్షిస్తాయి; అందుకే Cl Δeg⁠H F కంటే ఎక్కువ రుణాత్మకం",
  "q8":"{A} గ్రూప్ {ga} లో, {B} గ్రూప్ {gb} లో ఉన్నాయి. వాటి సంయోజకతలతో వాటి సమ్మేళనం ఫార్ములా, {A} ఆక్సీకరణ స్థితి రాయండి.",
  "s8a":"సంయోజకత: {A} = {va}, {B} = {vb} (గ్రూప్ 1, 2, 13, 14: గ్రూప్ ప్రకారం; గ్రూప్ 15–17: 18 − గ్రూప్)",
  "s8b":"సంయోజకతలను తారుమారు చేయండి: {f}",
  "name":"ఆవర్తన పట్టికలో ధోరణులు",
  "fsub":"పీరియడ్‌లో ఎడమ నుండి కుడికి (→): వ్యాసార్ధం ↓, అయనీకరణ శక్తి ↑, రుణ విద్యుదాత్మకత ↑ · గ్రూపులో పై నుండి కిందికి (↓): వ్యతిరేకం",
  "idea":"ఒకే గ్రూపులోని మూలకాలకు బాహ్య ఎలక్ట్రాన్‌ల సంఖ్య సమానం. పీరియడ్‌లో ముందుకు వెళ్తే కేంద్రక ఆవేశం పెరిగి పరమాణువులు చిన్నవవుతాయి; గ్రూపులో కిందికి వెళ్తే కొత్త కక్ష్యలు చేరి పరమాణువులు పెద్దవవుతాయి. బాహ్య ఎలక్ట్రాన్‌లు ఎంత గట్టిగా పట్టుకోబడతాయో పరిమాణమే నిర్ణయిస్తుంది.",
  "p.A":"మూలకం A","p.B":"మూలకం B",
  "ex.oil":"🛢️ సోడియంను నూనెలో ఎందుకు ఉంచుతారు","ex.halogen":"🧴 క్రిమిసంహారకాలలో హాలోజన్‌లు","ex.neon":"💡 మెరిసే బోర్డులలో జడ వాయువులు","ex.wire":"🔌 విద్యుత్ తీగలలో లోహాలు",
  "els":NM.te,"ty":"లోహం|అలోహం|అర్ధలోహం|జడ వాయువు","u.ie":"kJ/మోల్",
  "v.pg":"పీరియడ్ {p}, గ్రూపు {g} · {ty}","v.r":"పరమాణు వ్యాసార్ధం","v.ie":"మొదటి అయనీకరణ శక్తి","v.en":"రుణ విద్యుదాత్మకత (పౌలింగ్)","v.met":"ఎక్కువ లోహ స్వభావం",
  "rel.g":"ఒకే గ్రూపు: కిందికి వెళ్తే ప్రతి పీరియడ్‌కు ఒక కొత్త కక్ష్య చేరుతుంది, కాబట్టి పరమాణువు పెద్దదై బాహ్య ఎలక్ట్రాన్‌లను తక్కువ గట్టిగా పట్టుకుంటుంది.",
  "rel.p":"ఒకే పీరియడ్: ముందుకు వెళ్తే కేంద్రక ఆవేశం పెరుగుతుంది కానీ కక్ష్యల సంఖ్య మారదు, కాబట్టి పరమాణువు చిన్నదై ఎలక్ట్రాన్‌లను ఎక్కువ గట్టిగా పట్టుకుంటుంది.",
  "rel.x":"వేర్వేరు పీరియడ్, వేర్వేరు గ్రూపు: ముందుగా కక్ష్యలను లెక్కించండి (ఎక్కువ కక్ష్యలు = పెద్ద పరమాణువు), తరువాత కేంద్రక ఆవేశాన్ని పోల్చండి.",
  "rel.s":"రెండూ ఒకే మూలకం: పోల్చడానికి రెండు వేర్వేరు మూలకాలను ఎంచుకోండి.",
  "t1":"{A}: పీరియడ్ {pa}, గ్రూపు {ga}. {B}: పీరియడ్ {pb}, గ్రూపు {gb}. {rel}",
  "t2":"పరమాణు వ్యాసార్ధం: {A} {ra} pm, {B} {rb} pm. మొదటి అయనీకరణ శక్తి: {A} {ia}, {B} {ib} kJ/మోల్.",
  "t3":"రుణ విద్యుదాత్మకత: {A} {ea}, {B} {eb}. అడగండి: ఏది ఎలక్ట్రాన్‌లను సులభంగా కోల్పోతుంది? ({M}: దానికి లోహ స్వభావం ఎక్కువ.)",
  "t4.oil":"సోడియం, పొటాషియం తమ ఒక్క బాహ్య ఎలక్ట్రాన్‌ను చాలా సులభంగా కోల్పోతాయి, కాబట్టి గాలి, నీటితో వేగంగా చర్య జరుపుతాయి. వీటిని కిరోసిన్‌లో నిల్వ చేస్తారు. గ్రూపు 1 లో కింద ఉన్న పొటాషియం ఇంకా ఎక్కువ చర్యాశీలత కలది.",
  "t4.halogen":"హాలోజన్‌లకు బాహ్య కక్ష్య నిండడానికి ఒక ఎలక్ట్రాన్ కావాలి. క్లోరిన్ (బ్లీచింగ్, నీటి శుద్ధి) ఎలక్ట్రాన్‌లను బలంగా ఆకర్షిస్తుంది; అయోడిన్ (టింక్చర్ అయోడిన్) పెద్దది, సౌమ్యమైనది. గ్రూపు 17 లో కిందికి చర్యాశీలత తగ్గుతుంది.",
  "t4.neon":"జడ వాయువుల బాహ్య కక్ష్యలు పూర్తిగా నిండి ఉంటాయి, అయనీకరణ శక్తి చాలా ఎక్కువ, కాబట్టి అవి దాదాపు చర్య జరపవు. బోర్డు గొట్టంలో విద్యుత్ వల్ల నియాన్ ఎరుపు-నారింజ రంగులో, ఆర్గాన్ లేత నీలి రంగులో మెరుస్తాయి.",
  "t4.wire":"లోహాల అయనీకరణ శక్తి తక్కువ, కాబట్టి వాటి బాహ్య ఎలక్ట్రాన్‌లు స్వేచ్ఛగా కదులుతాయి: అందుకే రాగి, అల్యూమినియం విద్యుత్‌ను ప్రసరింపజేస్తాయి. అల్యూమినియం తేలిక (విద్యుత్ లైన్లు); రాగి మంచి వాహకం (ఇంటి వైరింగ్).",
  "c.across":"పీరియడ్‌లో ముందుకు","c.down":"గ్రూపులో కిందికి","c.metal":"లోహం","c.non":"అలోహం","c.met":"లోహ స్వభావం",
  "q1":"బోర్డుపై: {A}, {B}. దేని పరమాణు వ్యాసార్ధం పెద్దది, దేని మొదటి అయనీకరణ శక్తి ఎక్కువ?",
  "s1a":"{A}: పీరియడ్ {pa}, గ్రూపు {ga}; {B}: పీరియడ్ {pb}, గ్రూపు {gb}.",
  "s1c":"వ్యాసార్ధం: {A} {ra} pm, {B} {rb} pm. అయనీకరణ శక్తి: {A} {ia}, {B} {ib} kJ/మోల్.",
  "a1":"పెద్ద పరమాణువు: {R}; ఎక్కువ అయనీకరణ శక్తి: {I}",
  "q2":"ఏ పరమాణువు పెద్దది: {A} లేదా {B}? ఆవర్తన పట్టిక ఆధారంగా వివరించండి.",
  "s2a":"రెండూ పీరియడ్ {p} లో ఉన్నాయి: {X} గ్రూపు {gx} లో, {Y} గ్రూపు {gy} లో.",
  "q3":"దేని మొదటి అయనీకరణ శక్తి ఎక్కువ: {A} లేదా {B}?",
  "s3a":"రెండూ గ్రూపు {g} లో ఉన్నాయి: {X} పీరియడ్ {px} లో, {Y} పీరియడ్ {py} లో.",
  "s3b":"గ్రూపులో కిందికి వెళ్తే బాహ్య ఎలక్ట్రాన్ కేంద్రకానికి దూరంగా, ఎక్కువ కక్ష్యల పరిరక్షణలో ఉంటుంది, కాబట్టి దాన్ని తొలగించడం సులభం.",
  "a3":"{H} ({ih} > {il} kJ/మోల్)",
  "q4":"ఏ మూలకానికి రుణ విద్యుదాత్మకత ఎక్కువ: {A} లేదా {B}?",
  "s4a":"రుణ విద్యుదాత్మకత పీరియడ్‌లో ముందుకు పెరుగుతుంది, గ్రూపులో కిందికి తగ్గుతుంది (ఫ్లోరిన్‌కు అత్యధికం).",
  "s4b":"{A}: {ea}, {B}: {eb} (పౌలింగ్ స్కేలు)"
 },
 ta:{
  "sw.ex.oil":"ஆய்வகத்தில் சோடியம் எண்ணெயில் வைக்கப்படுகிறது, ஏனெனில் அது காற்றுடனும் நீருடனும் வினைபுரிகிறது.","sw.ex.halogen":"குளோரின் (வெளுப்பானில்) மற்றும் அயோடின் (காயங்களில் பூசுவது) ஒரே குடும்பத்தைச் சேர்ந்தவை.","sw.ex.neon":"ஒளிரும் கடைப் பலகைகள் நியான், ஆர்கான் போன்ற மந்த வாயுக்களால் நிரப்பப்பட்டுள்ளன.","sw.ex.wire":"மின் கம்பிகள் தாமிரம், அலுமினியம் போன்ற உலோகங்களால் ஆனவை.","sw.ex.ions":"சமையல் உப்பு சோடியம், குளோரின் ஆகியவற்றால் ஆனது.","sw.ex.triad":"நீண்ட காலத்துக்கு முன், லித்தியம், சோடியம், பொட்டாசியம் ஒரே மாதிரி நடந்துகொள்வதை வேதியியலாளர்கள் கவனித்தனர்.","sw.cmp":"இங்கே நாம் <b>{A}</b> (தங்க நிற அணு), <b>{B}</b> (நீல அணு) ஆகியவற்றை ஒப்பிடுகிறோம்.","sw.table":"<b>தனிம வரிசை அட்டவணை</b> தனிமங்களை வரிசைகளிலும் நெடுவரிசைகளிலும் அடுக்குகிறது. ஒரே நெடுவரிசையிலுள்ள தனிமங்கள் ஒரே மாதிரி நடந்துகொள்கின்றன, ஏனெனில் அவற்றின் வெளி <b>எலக்ட்ரான்கள்</b> (அணுவைச் சுற்றியுள்ள சிறு மின்சுமைத் துகள்கள்) ஒத்துப்போகின்றன.","sw.same":"இரண்டும் {A}: ஒப்பிட இரண்டு வேறு தனிமங்களைத் தேர்ந்தெடுங்கள்.","sw.trySame":"முயன்று பாருங்கள்: இரண்டாவது தனிமத்தைத் தேர்ந்தெடுத்து இரண்டு அணுக்களையும் அருகருகே பாருங்கள்.","sw.pos":"{Ac} வரிசை {ra}, நெடுவரிசை {ca} இல் உள்ளது. {Bc} வரிசை {rb}, நெடுவரிசை {cb} இல் உள்ளது.","sw.rel.g":"ஒரே நெடுவரிசை: கீழே உள்ளதற்கு எலக்ட்ரான் அடுக்குகள் (கூடுகள்) அதிகம், எனவே அது பெரியது.","sw.rel.p":"ஒரே வரிசை: வலப்புறம் செல்லச் செல்ல அணுவின் மையம் வலுவாக இழுக்கிறது, எனவே அணுக்கள் சிறியதாகின்றன.","sw.rel.x":"அதிக எலக்ட்ரான் அடுக்குகள் அணுவைப் பெரிதாக்கும், ஆனால் மையத்தின் வலுவான இழுப்பு அதைச் சிறிதாக்கும். அளவுகளைப் பாருங்கள்:","sw.sizeEq":"அளவு: இரண்டும் {sa} pm குறுக்களவு (pm: நீளத்தின் மிகச் சிறிய அலகு).","sw.size":"அளவு: {A} {sa} pm, {B} {sb} pm (pm: நீளத்தின் மிகச் சிறிய அலகு). எனவே <b>{big}</b> பெரியது.","sw.energy":"ஓர் எலக்ட்ரானை இழுத்தெடுக்கத் தேவையான ஆற்றல்: {A} {ea}, {B} {eb} (kJ/mol, ஆற்றல் அலகு).","sw.eEq":"அவை சமம்.","sw.noble":"இரண்டும் மந்த வாயுக்கள்: அவை தம் எலக்ட்ரான்களை மிக இறுக்கமாகப் பிடிப்பதால் அரிதாகவே வினைபுரிகின்றன.","sw.met":"{met} எலக்ட்ரானை எளிதாக விட்டுவிடுகிறது. அதனால் இரண்டில் அதுவே <b>அதிக உலோகப் பண்பு</b> கொண்டது.","sw.try":"முயன்று பாருங்கள்: ஒரே நெடுவரிசையில் இரண்டு தனிமங்களையும், பிறகு ஒரே வரிசையில் இரண்டையும் தேர்ந்தெடுத்து, தங்க, நீல அணுக்களை ஒப்பிடுங்கள்.",
  "s7a":"Δeg⁠H: {A} {ea} · {B} {eb} {u}",
  "a7":"{A}: {v} {u}, அதிக எதிர்க்குறி",
  "p.m":"காட்டும் போக்குகள்",
  "ex.ions":"🧂 உப்பின் அயனிகள்: Na⁺, Cl⁻ (அயனி ஆரம், Δeg⁠H)",
  "ex.triad":"📜 வரலாறு: டோபரீனரின் மும்மை Li, Na, K",
  "t4.ions":"சமையல் உப்பில் சோடியம் ஓர் எலக்ட்ரானை இழக்கிறது (Na 190 pm → Na⁺ 102 pm), குளோரின் ஒன்றைப் பெறுகிறது (Cl 79 pm → Cl⁻ 181 pm). குளோரினின் Δeg⁠H, −349 kJ/மோல், எல்லாத் தனிமங்களிலும் மிக அதிக எதிர்க்குறி மதிப்பு.",
  "t4.triad":"டோபரீனர் (1829): Li, Na, K மும்மையில் நடுத் தனிமத்தின் அணு நிறை 23, 7 மற்றும் 39 இன் சராசரி; அதன் பண்புகளும் இரண்டுக்கும் இடையில் உள்ளன. மெண்டலீஃப் இத்தகைய அமைப்புகளைக் கொண்டு கண்டறியப்படாத தனிமங்களை முன்னறிவித்தார்.",
  "v.ion":"அயனி ஆரம்",
  "v.eg":"எலக்ட்ரான் ஏற்பு என்தால்பி",
  "v.ox":"ஆக்சிஜனேற்ற நிலைகள்",
  "t5":"அயனிகள்: {A} → {ia} ({ra} pm; அணு {RA} pm), {B} → {ib} ({rb} pm; அணு {RB} pm). நேர் அயனி அதன் அணுவைவிடச் சிறியது, எதிர் அயனி பெரியது. எலக்ட்ரான் ஏற்பு என்தால்பி Δeg⁠H: {A} {ea}, {B} {eb} kJ/மோல்; எவ்வளவு எதிர்க்குறியோ அவ்வளவு எளிதாக அணு எலக்ட்ரானை ஏற்கும்: ஹாலஜன்கள் அதிகம், மந்த வாயுக்கள் ஏற்பதில்லை (நேர்க்குறி).",
  "t6":"இணைதிறன், ஆக்சிஜனேற்ற நிலைகள்: {A}: {oa}; {B}: {ob}. ஒரு வரிசையில் இணைதிறன் 1, 2, 3, 4 என உயர்ந்து பின் 3, 2, 1 எனக் குறைகிறது (18 − தொகுதி); இடப்புற உலோகங்கள் எலக்ட்ரான்களை இழக்கின்றன (ஒடுக்கிகள்), வலப்புற அலோகங்கள் பெறுகின்றன (ஆக்சிஜனேற்றிகள்), நடுவில் வினைத்திறன் மிகக் குறைவு.",
  "t7":"ஆவர்த்தன அட்டவணையின் தோற்றம்: டோபரீனரின் மும்மைகள், நியூலேண்ட்ஸின் எண்ம விதி, பின் மெண்டலீஃப் (1869) தனிமங்களை அணு நிறை வரிசையில் அமைத்து இடைவெளிகள் விட்டு ஏகா-சிலிக்கானை (ஜெர்மானியம்) முன்னறிவித்தார். உண்மையான வரிசை அணு எண் என மோஸ்லி காட்டினார். நவீன ஆவர்த்தன விதி: பண்புகள் அணு எண்ணின் ஆவர்த்தனச் சார்புகள்; நீள் வடிவ அட்டவணையில் 7 வரிசைகள், 18 தொகுதிகள், s, p, d, f தொகுப்புகள் உள்ளன.",
  "t8":"Z > 100 உள்ள தனிமங்களுக்கு முதலில் ஐயுபிஏசி தற்காலிகப் பெயர் தரப்படுகிறது: ஒவ்வோர் இலக்கத்துக்கும் ஒரு வேர்ச்சொல் (0 ni⁠l, 1 un, 2 bi, 3 tr⁠i, 4 qu⁠ad, 5 pe⁠nt, 6 he⁠x, 7 se⁠pt, 8 oc⁠t, 9 en⁠n) + iu⁠m. Z = 101 → {n} ({s}), இப்போது அதன் பெயர் மெண்டலீவியம் (Md).",
  "q5":"தனிமம் Z = {Z} க்கு ஐயுபிஏசி தற்காலிகப் பெயர் தரப்படுகிறது. அதன் பெயரையும் குறியீட்டையும் எழுதுக.",
  "s5b":"வேர்ச்சொற்களை இணைத்து iu⁠m சேர்க்க: {n}",
  "s5c":"குறியீடு = வேர்ச்சொற்களின் முதல் எழுத்துகள்: {s}",
  "q6":"{A}, {B} இரண்டிலும் 10 எலக்ட்ரான்கள் உள்ளன (சம எலக்ட்ரான்). எந்த அயனி பெரியது?",
  "s6a":"உட்கரு மின்னூட்டம்: {A} க்கு Z = {za}, {B} க்கு Z = {zb}",
  "s6b":"அதிக புரோட்டான்கள் அதே 10 எலக்ட்ரான்களை அருகில் இழுக்கின்றன; எனவே குறைந்த Z உள்ள அயனி பெரியது",
  "q7":"எலக்ட்ரானைப் பெறும்போது எது அதிக ஆற்றலை வெளியிடும் (அதிக எதிர்க்குறி Δeg⁠H): {A} அல்லது {B}?",
  "s7b":"வரிசையில் ஹாலஜன்களை நோக்கி Δeg⁠H அதிக எதிர்க்குறி ஆகிறது, தொகுதியில் கீழே குறைவான எதிர்க்குறி ஆகிறது; மந்த வாயுக்களுக்கு நேர்க்குறி மதிப்புகள்",
  "s7f":"F மிகச் சிறியது; அதன் எலக்ட்ரான்கள் வரும் எலக்ட்ரானை விலக்குகின்றன, எனவே Cl இன் Δeg⁠H F ஐவிட அதிக எதிர்க்குறி",
  "q8":"{A} தொகுதி {ga} இலும் {B} தொகுதி {gb} இலும் உள்ளன. அவற்றின் இணைதிறன்களைக் கொண்டு அவற்றின் சேர்மத்தின் வாய்பாட்டையும் {A} இன் ஆக்சிஜனேற்ற நிலையையும் எழுதுக.",
  "s8a":"இணைதிறன்: {A} = {va}, {B} = {vb} (தொகுதி 1, 2, 13, 14: தொகுதிப்படி; தொகுதி 15–17: 18 − தொகுதி)",
  "s8b":"இணைதிறன்களைக் குறுக்காக மாற்றுக: {f}",
  "name":"தனிம வரிசை அட்டவணைப் போக்குகள்",
  "fsub":"தொடரில் இடமிருந்து வலம் (→): ஆரம் ↓, அயனியாக்கும் ஆற்றல் ↑, எலக்ட்ரான் கவர்தன்மை ↑ · தொகுதியில் மேலிருந்து கீழ் (↓): எதிர்மாறு",
  "idea":"ஒரே தொகுதியில் உள்ள தனிமங்களுக்கு வெளிக்கூட்டு எலக்ட்ரான்களின் எண்ணிக்கை சமம். தொடரில் முன்னேறும்போது அணுக்கரு மின்சுமை கூடி அணுக்கள் சிறியதாகின்றன; தொகுதியில் கீழே செல்லும்போது புதிய கூடுகள் சேர்ந்து அணுக்கள் பெரியதாகின்றன. வெளி எலக்ட்ரான்கள் எவ்வளவு இறுக்கமாகப் பிடிக்கப்படுகின்றன என்பதை அளவே தீர்மானிக்கிறது.",
  "p.A":"தனிமம் A","p.B":"தனிமம் B",
  "ex.oil":"🛢️ சோடியம் ஏன் எண்ணெயில் வைக்கப்படுகிறது","ex.halogen":"🧴 கிருமிநாசினிகளில் ஹாலஜன்கள்","ex.neon":"💡 ஒளிரும் பலகைகளில் மந்த வாயுக்கள்","ex.wire":"🔌 மின்கம்பிகளில் உலோகங்கள்",
  "els":NM.ta,"ty":"உலோகம்|அலோகம்|உலோகப்போலி|மந்த வாயு","u.ie":"kJ/மோல்",
  "v.pg":"தொடர் {p}, தொகுதி {g} · {ty}","v.r":"அணு ஆரம்","v.ie":"முதல் அயனியாக்கும் ஆற்றல்","v.en":"எலக்ட்ரான் கவர்தன்மை (பாலிங்)","v.met":"அதிக உலோகப் பண்பு",
  "rel.g":"ஒரே தொகுதி: கீழே செல்லும்போது ஒவ்வொரு தொடரிலும் ஒரு புதிய எலக்ட்ரான் கூடு சேர்கிறது, எனவே அணு பெரியதாகி வெளி எலக்ட்ரான்களைக் குறைவாகப் பிடித்து வைக்கிறது.",
  "rel.p":"ஒரே தொடர்: முன்னேறும்போது அணுக்கரு மின்சுமை கூடுகிறது, ஆனால் கூடுகளின் எண்ணிக்கை மாறுவதில்லை, எனவே அணு சிறியதாகி எலக்ட்ரான்களை இறுக்கமாகப் பிடிக்கிறது.",
  "rel.x":"வேறு தொடர், வேறு தொகுதி: முதலில் கூடுகளை எண்ணுங்கள் (அதிகக் கூடுகள் = பெரிய அணு), பிறகு அணுக்கரு மின்சுமையை ஒப்பிடுங்கள்.",
  "rel.s":"இரண்டும் ஒரே தனிமம்: ஒப்பிட இரண்டு வேறு தனிமங்களைத் தேர்ந்தெடுங்கள்.",
  "t1":"{A}: தொடர் {pa}, தொகுதி {ga}. {B}: தொடர் {pb}, தொகுதி {gb}. {rel}",
  "t2":"அணு ஆரம்: {A} {ra} pm, {B} {rb} pm. முதல் அயனியாக்கும் ஆற்றல்: {A} {ia}, {B} {ib} kJ/மோல்.",
  "t3":"எலக்ட்ரான் கவர்தன்மை: {A} {ea}, {B} {eb}. கேளுங்கள்: எது எலக்ட்ரான்களை எளிதாக இழக்கும்? ({M}: அதற்கு உலோகப் பண்பு அதிகம்.)",
  "t4.oil":"சோடியமும் பொட்டாசியமும் தங்கள் ஒற்றை வெளி எலக்ட்ரானை மிக எளிதாக இழக்கின்றன, எனவே காற்று, நீருடன் வேகமாக வினைபுரிகின்றன. அவை மண்ணெண்ணெயில் சேமிக்கப்படுகின்றன. தொகுதி 1 இல் கீழே உள்ள பொட்டாசியம் இன்னும் அதிக வினைத்திறன் கொண்டது.",
  "t4.halogen":"ஹாலஜன்களுக்கு வெளிக்கூடு நிரம்ப ஒரு எலக்ட்ரான் தேவை. குளோரின் (வெளுப்பான், நீர் சுத்திகரிப்பு) எலக்ட்ரான்களை வலுவாக இழுக்கிறது; அயோடின் (அயோடின் டிங்க்சர்) பெரியது, மென்மையானது. தொகுதி 17 இல் கீழே வினைத்திறன் குறைகிறது.",
  "t4.neon":"மந்த வாயுக்களின் வெளிக்கூடுகள் முழுமையாக நிரம்பியுள்ளன, அயனியாக்கும் ஆற்றல் மிக அதிகம், எனவே அவை அரிதாகவே வினைபுரிகின்றன. பலகைக் குழாயில் மின்சாரம் நியானைச் சிவப்பு-ஆரஞ்சு நிறத்திலும் ஆர்கானை வெளிர் நீல நிறத்திலும் ஒளிரச் செய்கிறது.",
  "t4.wire":"உலோகங்களின் அயனியாக்கும் ஆற்றல் குறைவு, எனவே அவற்றின் வெளி எலக்ட்ரான்கள் தாராளமாக நகர்கின்றன: அதனால்தான் தாமிரமும் அலுமினியமும் மின்னோட்டத்தைக் கடத்துகின்றன. அலுமினியம் எடை குறைவு (மின் கம்பிகள்); தாமிரம் சிறந்த கடத்தி (வீட்டு வயரிங்).",
  "c.across":"தொடரில் முன்னே","c.down":"தொகுதியில் கீழே","c.metal":"உலோகம்","c.non":"அலோகம்","c.met":"உலோகப் பண்பு",
  "q1":"பலகையில்: {A}, {B}. எதன் அணு ஆரம் பெரியது, எதன் முதல் அயனியாக்கும் ஆற்றல் அதிகம்?",
  "s1a":"{A}: தொடர் {pa}, தொகுதி {ga}; {B}: தொடர் {pb}, தொகுதி {gb}.",
  "s1c":"ஆரம்: {A} {ra} pm, {B} {rb} pm. அயனியாக்கும் ஆற்றல்: {A} {ia}, {B} {ib} kJ/மோல்.",
  "a1":"பெரிய அணு: {R}; அதிக அயனியாக்கும் ஆற்றல்: {I}",
  "q2":"எந்த அணு பெரியது: {A} அல்லது {B}? தனிம வரிசை அட்டவணை கொண்டு விளக்குக.",
  "s2a":"இரண்டும் தொடர் {p} இல் உள்ளன: {X} தொகுதி {gx} இல், {Y} தொகுதி {gy} இல்.",
  "q3":"எதன் முதல் அயனியாக்கும் ஆற்றல் அதிகம்: {A} அல்லது {B}?",
  "s3a":"இரண்டும் தொகுதி {g} இல் உள்ளன: {X} தொடர் {px} இல், {Y} தொடர் {py} இல்.",
  "s3b":"தொகுதியில் கீழே செல்லும்போது வெளி எலக்ட்ரான் அணுக்கருவிலிருந்து தொலைவில், அதிகக் கூடுகளால் மறைக்கப்பட்டு இருக்கும், எனவே அதை நீக்குவது எளிது.",
  "a3":"{H} ({ih} > {il} kJ/மோல்)",
  "q4":"எந்தத் தனிமத்திற்கு எலக்ட்ரான் கவர்தன்மை அதிகம்: {A} அல்லது {B}?",
  "s4a":"எலக்ட்ரான் கவர்தன்மை தொடரில் முன்னே கூடுகிறது, தொகுதியில் கீழே குறைகிறது (ஃபுளூரினுக்கு அதிகபட்சம்).",
  "s4b":"{A}: {ea}, {B}: {eb} (பாலிங் அளவுகோல்)"
 },
 kn:{
  "sw.ex.oil":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಸೋಡಿಯಂ ಅನ್ನು ಎಣ್ಣೆಯಲ್ಲಿ ಇಡಲಾಗುತ್ತದೆ, ಏಕೆಂದರೆ ಅದು ಗಾಳಿ ಮತ್ತು ನೀರಿನೊಂದಿಗೆ ವರ್ತಿಸುತ್ತದೆ.","sw.ex.halogen":"ಕ್ಲೋರಿನ್ (ಬ್ಲೀಚ್‌ನಲ್ಲಿ) ಮತ್ತು ಅಯೋಡಿನ್ (ಗಾಯಕ್ಕೆ ಹಚ್ಚುವುದು) ಒಂದೇ ಕುಟುಂಬಕ್ಕೆ ಸೇರಿವೆ.","sw.ex.neon":"ಹೊಳೆಯುವ ಅಂಗಡಿ ಫಲಕಗಳು ನಿಯಾನ್, ಆರ್ಗಾನ್‌ನಂತಹ ಜಡ ಅನಿಲಗಳಿಂದ ತುಂಬಿರುತ್ತವೆ.","sw.ex.wire":"ವಿದ್ಯುತ್ ತಂತಿಗಳು ತಾಮ್ರ ಮತ್ತು ಅಲ್ಯೂಮಿನಿಯಂನಂತಹ ಲೋಹಗಳಿಂದ ಮಾಡಲ್ಪಟ್ಟಿವೆ.","sw.ex.ions":"ಅಡುಗೆ ಉಪ್ಪು ಸೋಡಿಯಂ ಮತ್ತು ಕ್ಲೋರಿನ್‌ನಿಂದ ಮಾಡಲ್ಪಟ್ಟಿದೆ.","sw.ex.triad":"ಬಹಳ ಹಿಂದೆ ರಸಾಯನಶಾಸ್ತ್ರಜ್ಞರು ಲಿಥಿಯಂ, ಸೋಡಿಯಂ ಮತ್ತು ಪೊಟ್ಯಾಸಿಯಂ ಒಂದೇ ರೀತಿ ವರ್ತಿಸುವುದನ್ನು ಗಮನಿಸಿದರು.","sw.cmp":"ಇಲ್ಲಿ ನಾವು <b>{A}</b> (ಚಿನ್ನದ ಬಣ್ಣದ ಪರಮಾಣು) ಮತ್ತು <b>{B}</b> (ನೀಲಿ ಪರಮಾಣು) ಹೋಲಿಸುತ್ತೇವೆ.","sw.table":"<b>ಆವರ್ತ ಕೋಷ್ಟಕ</b> ಧಾತುಗಳನ್ನು ಸಾಲುಗಳು ಮತ್ತು ಕಾಲಂಗಳಲ್ಲಿ ಇಡುತ್ತದೆ. ಒಂದೇ ಕಾಲಂನ ಧಾತುಗಳು ಒಂದೇ ರೀತಿ ವರ್ತಿಸುತ್ತವೆ, ಏಕೆಂದರೆ ಅವುಗಳ ಹೊರಗಿನ <b>ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು</b> (ಪರಮಾಣುವಿನ ಸುತ್ತಲಿನ ಚಿಕ್ಕ ಆವೇಶಿತ ಕಣಗಳು) ಹೊಂದುತ್ತವೆ.","sw.same":"ಎರಡೂ {A}: ಹೋಲಿಸಲು ಎರಡು ಬೇರೆ ಧಾತುಗಳನ್ನು ಆರಿಸಿ.","sw.trySame":"ಪ್ರಯತ್ನಿಸಿ: ಎರಡನೇ ಧಾತುವನ್ನು ಆರಿಸಿ ಎರಡೂ ಪರಮಾಣುಗಳನ್ನು ಪಕ್ಕಪಕ್ಕದಲ್ಲಿ ನೋಡಿ.","sw.pos":"{Ac} ಸಾಲು {ra}, ಕಾಲಂ {ca} ನಲ್ಲಿದೆ. {Bc} ಸಾಲು {rb}, ಕಾಲಂ {cb} ನಲ್ಲಿದೆ.","sw.rel.g":"ಒಂದೇ ಕಾಲಂ: ಕೆಳಗಿನದಕ್ಕೆ ಎಲೆಕ್ಟ್ರಾನ್ ಪದರಗಳು (ಕವಚಗಳು) ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಅದು ದೊಡ್ಡದು.","sw.rel.p":"ಒಂದೇ ಸಾಲು: ಬಲಕ್ಕೆ ಹೋದಂತೆ ಪರಮಾಣುವಿನ ಕೇಂದ್ರ ಹೆಚ್ಚು ಬಲವಾಗಿ ಎಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಪರಮಾಣುಗಳು ಚಿಕ್ಕದಾಗುತ್ತವೆ.","sw.rel.x":"ಹೆಚ್ಚು ಎಲೆಕ್ಟ್ರಾನ್ ಪದರಗಳು ಪರಮಾಣುವನ್ನು ದೊಡ್ಡದಾಗಿಸುತ್ತವೆ, ಆದರೆ ಕೇಂದ್ರದ ಬಲವಾದ ಎಳೆತ ಅದನ್ನು ಚಿಕ್ಕದಾಗಿಸುತ್ತದೆ. ಗಾತ್ರಗಳನ್ನು ನೋಡಿ:","sw.sizeEq":"ಗಾತ್ರ: ಎರಡೂ {sa} pm ಅಗಲ (pm: ಉದ್ದದ ತುಂಬಾ ಚಿಕ್ಕ ಏಕಮಾನ).","sw.size":"ಗಾತ್ರ: {A} {sa} pm ಮತ್ತು {B} {sb} pm (pm: ಉದ್ದದ ತುಂಬಾ ಚಿಕ್ಕ ಏಕಮಾನ). ಆದ್ದರಿಂದ <b>{big}</b> ದೊಡ್ಡದು.","sw.energy":"ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ ಎಳೆದು ತೆಗೆಯಲು ಶಕ್ತಿ: {A} {ea}, {B} {eb} (kJ/mol, ಶಕ್ತಿಯ ಏಕಮಾನ).","sw.eEq":"ಅವು ಸಮ.","sw.noble":"ಎರಡೂ ಜಡ ಅನಿಲಗಳು: ಅವು ತಮ್ಮ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಎಷ್ಟು ಬಿಗಿಯಾಗಿ ಹಿಡಿಯುತ್ತವೆ ಎಂದರೆ ಬಹುತೇಕ ವರ್ತಿಸುವುದೇ ಇಲ್ಲ.","sw.met":"{met} ಎಲೆಕ್ಟ್ರಾನ್ ಅನ್ನು ಸುಲಭವಾಗಿ ಬಿಡುತ್ತದೆ. ಅದರಿಂದ ಎರಡರಲ್ಲಿ ಅದು <b>ಹೆಚ್ಚು ಲೋಹೀಯ</b>.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದೇ ಕಾಲಂನ ಎರಡು ಧಾತುಗಳನ್ನು, ನಂತರ ಒಂದೇ ಸಾಲಿನ ಎರಡನ್ನು ಆರಿಸಿ ಚಿನ್ನದ ಮತ್ತು ನೀಲಿ ಪರಮಾಣುಗಳನ್ನು ಹೋಲಿಸಿ.",
  "s7a":"Δeg⁠H: {A} {ea} · {B} {eb} {u}",
  "a7":"{A}: {v} {u}, ಹೆಚ್ಚು ಋಣಾತ್ಮಕ",
  "p.m":"ತೋರಿಸುವ ಪ್ರವೃತ್ತಿಗಳು",
  "ex.ions":"🧂 ಉಪ್ಪಿನ ಅಯಾನುಗಳು: Na⁺, Cl⁻ (ಅಯಾನಿಕ ತ್ರಿಜ್ಯ, Δeg⁠H)",
  "ex.triad":"📜 ಇತಿಹಾಸ: ಡೊಬೆರೈನರ್‌ನ ತ್ರಿವಳಿ Li, Na, K",
  "t4.ions":"ಅಡುಗೆ ಉಪ್ಪಿನಲ್ಲಿ ಸೋಡಿಯಂ ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ (Na 190 pm → Na⁺ 102 pm), ಕ್ಲೋರಿನ್ ಒಂದನ್ನು ಪಡೆಯುತ್ತದೆ (Cl 79 pm → Cl⁻ 181 pm). ಕ್ಲೋರಿನ್‌ನ Δeg⁠H, −349 kJ/ಮೋಲ್, ಎಲ್ಲ ಧಾತುಗಳಲ್ಲಿ ಅತ್ಯಂತ ಋಣಾತ್ಮಕ.",
  "t4.triad":"ಡೊಬೆರೈನರ್ (1829): Li, Na, K ತ್ರಿವಳಿಯಲ್ಲಿ ಮಧ್ಯದ ಧಾತುವಿನ ಪರಮಾಣು ರಾಶಿ 23, 7 ಮತ್ತು 39 ರ ಸರಾಸರಿ; ಅದರ ಗುಣಗಳೂ ಎರಡರ ನಡುವೆ ಇವೆ. ಮೆಂಡಲೀಫ್ ಇಂತಹ ವಿನ್ಯಾಸಗಳಿಂದ ಪತ್ತೆಯಾಗದ ಧಾತುಗಳನ್ನು ಮುನ್ನುಡಿದರು.",
  "v.ion":"ಅಯಾನಿಕ ತ್ರಿಜ್ಯ",
  "v.eg":"ಇಲೆಕ್ಟ್ರಾನ್ ಗಳಿಕೆ ಎಂಥಾಲ್ಪಿ",
  "v.ox":"ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿಗಳು",
  "t5":"ಅಯಾನುಗಳು: {A} → {ia} ({ra} pm; ಪರಮಾಣು {RA} pm), {B} → {ib} ({rb} pm; ಪರಮಾಣು {RB} pm). ಧನ ಅಯಾನು ತನ್ನ ಪರಮಾಣುವಿಗಿಂತ ಚಿಕ್ಕದು, ಋಣ ಅಯಾನು ದೊಡ್ಡದು. ಇಲೆಕ್ಟ್ರಾನ್ ಗಳಿಕೆ ಎಂಥಾಲ್ಪಿ Δeg⁠H: {A} {ea}, {B} {eb} kJ/ಮೋಲ್; ಹೆಚ್ಚು ಋಣಾತ್ಮಕವಾದಷ್ಟೂ ಪರಮಾಣು ಸುಲಭವಾಗಿ ಎಲೆಕ್ಟ್ರಾನ್ ಪಡೆಯುತ್ತದೆ: ಹ್ಯಾಲೋಜನ್‌ಗಳು ಹೆಚ್ಚು, ಜಡ ಅನಿಲಗಳು ಇಲ್ಲವೇ ಇಲ್ಲ (ಧನಾತ್ಮಕ).",
  "t6":"ಸಂಯೋಜಕತೆ ಮತ್ತು ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿಗಳು: {A}: {oa}; {B}: {ob}. ಆವರ್ತದಲ್ಲಿ ಸಂಯೋಜಕತೆ 1, 2, 3, 4 ಏರಿ ನಂತರ 3, 2, 1 ಇಳಿಯುತ್ತದೆ (18 − ಗುಂಪು); ಎಡಭಾಗದ ಲೋಹಗಳು ಎಲೆಕ್ಟ್ರಾನ್ ಕಳೆದುಕೊಳ್ಳುತ್ತವೆ (ಅಪಕರ್ಷಕಗಳು), ಬಲಭಾಗದ ಅಲೋಹಗಳು ಪಡೆಯುತ್ತವೆ (ಉತ್ಕರ್ಷಕಗಳು), ನಡುವೆ ಕ್ರಿಯಾಶೀಲತೆ ಅತಿ ಕಡಿಮೆ.",
  "t7":"ಆವರ್ತ ಕೋಷ್ಟಕದ ಉಗಮ: ಡೊಬೆರೈನರ್‌ನ ತ್ರಿವಳಿಗಳು, ನ್ಯೂಲ್ಯಾಂಡ್ಸ್‌ನ ಅಷ್ಟಕಗಳು, ನಂತರ ಮೆಂಡಲೀಫ್ (1869) ಧಾತುಗಳನ್ನು ಪರಮಾಣು ರಾಶಿಯ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಿ ಖಾಲಿ ಜಾಗ ಬಿಟ್ಟು ಏಕಾ-ಸಿಲಿಕಾನ್ (ಜರ್ಮೇನಿಯಂ) ಮುನ್ನುಡಿದರು. ನಿಜವಾದ ಕ್ರಮ ಪರಮಾಣು ಸಂಖ್ಯೆ ಎಂದು ಮೋಸ್ಲೆ ತೋರಿಸಿದರು. ಆಧುನಿಕ ಆವರ್ತ ನಿಯಮ: ಗುಣಗಳು ಪರಮಾಣು ಸಂಖ್ಯೆಯ ಆವರ್ತ ಫಲನಗಳು; ದೀರ್ಘ ರೂಪದ ಕೋಷ್ಟಕದಲ್ಲಿ 7 ಆವರ್ತಗಳು, 18 ಗುಂಪುಗಳು, s, p, d, f ಖಂಡಗಳಿವೆ.",
  "t8":"Z > 100 ಇರುವ ಧಾತುಗಳಿಗೆ ಮೊದಲು ಐಯುಪಿಎಸಿ ತಾತ್ಕಾಲಿಕ ಹೆಸರು ಸಿಗುತ್ತದೆ: ಪ್ರತಿ ಅಂಕಿಗೆ ಒಂದು ಮೂಲ (0 ni⁠l, 1 un, 2 bi, 3 tr⁠i, 4 qu⁠ad, 5 pe⁠nt, 6 he⁠x, 7 se⁠pt, 8 oc⁠t, 9 en⁠n) + iu⁠m. Z = 101 → {n} ({s}), ಈಗ ಅದರ ಹೆಸರು ಮೆಂಡಲೀವಿಯಂ (Md).",
  "q5":"ಧಾತು Z = {Z} ಗೆ ಐಯುಪಿಎಸಿ ತಾತ್ಕಾಲಿಕ ಹೆಸರು ಸಿಗುತ್ತದೆ. ಅದರ ಹೆಸರು ಮತ್ತು ಸಂಕೇತ ಬರೆಯಿರಿ.",
  "s5b":"ಮೂಲಗಳನ್ನು ಜೋಡಿಸಿ iu⁠m ಸೇರಿಸಿ: {n}",
  "s5c":"ಸಂಕೇತ = ಮೂಲಗಳ ಮೊದಲ ಅಕ್ಷರಗಳು: {s}",
  "q6":"{A} ಮತ್ತು {B} ಎರಡರಲ್ಲೂ 10 ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ (ಸಮ ಇಲೆಕ್ಟ್ರಾನೀಯ). ಯಾವ ಅಯಾನು ದೊಡ್ಡದು?",
  "s6a":"ನ್ಯೂಕ್ಲಿಯಸ್ ಆವೇಶ: {A} ಗೆ Z = {za}, {B} ಗೆ Z = {zb}",
  "s6b":"ಹೆಚ್ಚು ಪ್ರೋಟಾನ್‌ಗಳು ಅದೇ 10 ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಹತ್ತಿರ ಎಳೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಕಡಿಮೆ Z ಇರುವ ಅಯಾನು ದೊಡ್ಡದು",
  "q7":"ಎಲೆಕ್ಟ್ರಾನ್ ಪಡೆದಾಗ ಯಾವುದು ಹೆಚ್ಚು ಶಕ್ತಿ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ (ಹೆಚ್ಚು ಋಣಾತ್ಮಕ Δeg⁠H): {A} ಅಥವಾ {B}?",
  "s7b":"ಆವರ್ತದಲ್ಲಿ ಹ್ಯಾಲೋಜನ್‌ಗಳ ಕಡೆಗೆ Δeg⁠H ಹೆಚ್ಚು ಋಣಾತ್ಮಕ, ಗುಂಪಿನಲ್ಲಿ ಕೆಳಗೆ ಕಡಿಮೆ ಋಣಾತ್ಮಕ; ಜಡ ಅನಿಲಗಳ ಮೌಲ್ಯಗಳು ಧನಾತ್ಮಕ",
  "s7f":"F ತುಂಬಾ ಚಿಕ್ಕದು; ಅದರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಬರುವ ಎಲೆಕ್ಟ್ರಾನ್ ಅನ್ನು ವಿಕರ್ಷಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ Cl ನ Δeg⁠H F ಗಿಂತ ಹೆಚ್ಚು ಋಣಾತ್ಮಕ",
  "q8":"{A} ಗುಂಪು {ga} ಯಲ್ಲಿ ಮತ್ತು {B} ಗುಂಪು {gb} ಯಲ್ಲಿದೆ. ಅವುಗಳ ಸಂಯೋಜಕತೆಗಳಿಂದ ಅವುಗಳ ಸಂಯುಕ್ತದ ಸೂತ್ರ ಮತ್ತು {A} ಯ ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿ ಬರೆಯಿರಿ.",
  "s8a":"ಸಂಯೋಜಕತೆ: {A} = {va}, {B} = {vb} (ಗುಂಪು 1, 2, 13, 14: ಗುಂಪಿನಂತೆ; ಗುಂಪು 15–17: 18 − ಗುಂಪು)",
  "s8b":"ಸಂಯೋಜಕತೆಗಳನ್ನು ಅಡ್ಡ ಬದಲಿಸಿ: {f}",
  "name":"ಆವರ್ತ ಕೋಷ್ಟಕದ ಪ್ರವೃತ್ತಿಗಳು",
  "fsub":"ಆವರ್ತದಲ್ಲಿ ಎಡದಿಂದ ಬಲಕ್ಕೆ (→): ತ್ರಿಜ್ಯ ↓, ಅಯಾನೀಕರಣ ಶಕ್ತಿ ↑, ವಿದ್ಯುದೃಣತೆ ↑ · ಗುಂಪಿನಲ್ಲಿ ಮೇಲಿನಿಂದ ಕೆಳಕ್ಕೆ (↓): ವಿರುದ್ಧ",
  "idea":"ಒಂದೇ ಗುಂಪಿನ ಧಾತುಗಳಲ್ಲಿ ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಸಂಖ್ಯೆ ಸಮ. ಆವರ್ತದಲ್ಲಿ ಮುಂದೆ ಹೋದಂತೆ ನ್ಯೂಕ್ಲಿಯರ್ ಆವೇಶ ಹೆಚ್ಚಿ ಪರಮಾಣುಗಳು ಚಿಕ್ಕದಾಗುತ್ತವೆ; ಗುಂಪಿನಲ್ಲಿ ಕೆಳಗೆ ಹೋದಂತೆ ಹೊಸ ಕವಚಗಳು ಸೇರಿ ಪರಮಾಣುಗಳು ದೊಡ್ಡದಾಗುತ್ತವೆ. ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಎಷ್ಟು ಬಿಗಿಯಾಗಿ ಹಿಡಿಯಲ್ಪಡುತ್ತವೆ ಎಂಬುದನ್ನು ಗಾತ್ರವೇ ನಿರ್ಧರಿಸುತ್ತದೆ.",
  "p.A":"ಧಾತು A","p.B":"ಧಾತು B",
  "ex.oil":"🛢️ ಸೋಡಿಯಂ ಅನ್ನು ಎಣ್ಣೆಯಲ್ಲಿ ಏಕೆ ಇಡುತ್ತಾರೆ","ex.halogen":"🧴 ಸೋಂಕುನಿವಾರಕಗಳಲ್ಲಿ ಹ್ಯಾಲೋಜನ್‌ಗಳು","ex.neon":"💡 ಹೊಳೆಯುವ ಫಲಕಗಳಲ್ಲಿ ಜಡ ಅನಿಲಗಳು","ex.wire":"🔌 ವಿದ್ಯುತ್ ತಂತಿಗಳಲ್ಲಿ ಲೋಹಗಳು",
  "els":NM.kn,"ty":"ಲೋಹ|ಅಲೋಹ|ಅರೆಲೋಹ|ಜಡ ಅನಿಲ","u.ie":"kJ/ಮೋಲ್",
  "v.pg":"ಆವರ್ತ {p}, ಗುಂಪು {g} · {ty}","v.r":"ಪರಮಾಣು ತ್ರಿಜ್ಯ","v.ie":"ಮೊದಲ ಅಯಾನೀಕರಣ ಶಕ್ತಿ","v.en":"ವಿದ್ಯುದೃಣತೆ (ಪೌಲಿಂಗ್)","v.met":"ಹೆಚ್ಚು ಲೋಹೀಯ",
  "rel.g":"ಒಂದೇ ಗುಂಪು: ಕೆಳಗೆ ಹೋದಂತೆ ಪ್ರತಿ ಆವರ್ತದಲ್ಲಿ ಹೊಸ ಎಲೆಕ್ಟ್ರಾನ್ ಕವಚ ಸೇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಪರಮಾಣು ದೊಡ್ಡದಾಗಿ ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಕಡಿಮೆ ಬಿಗಿಯಾಗಿ ಹಿಡಿಯುತ್ತದೆ.",
  "rel.p":"ಒಂದೇ ಆವರ್ತ: ಮುಂದೆ ಹೋದಂತೆ ನ್ಯೂಕ್ಲಿಯರ್ ಆವೇಶ ಹೆಚ್ಚುತ್ತದೆ ಆದರೆ ಕವಚಗಳ ಸಂಖ್ಯೆ ಬದಲಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಪರಮಾಣು ಚಿಕ್ಕದಾಗಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಹೆಚ್ಚು ಬಿಗಿಯಾಗಿ ಹಿಡಿಯುತ್ತದೆ.",
  "rel.x":"ಬೇರೆ ಆವರ್ತ, ಬೇರೆ ಗುಂಪು: ಮೊದಲು ಕವಚಗಳನ್ನು ಎಣಿಸಿ (ಹೆಚ್ಚು ಕವಚ = ದೊಡ್ಡ ಪರಮಾಣು), ನಂತರ ನ್ಯೂಕ್ಲಿಯರ್ ಆವೇಶವನ್ನು ಹೋಲಿಸಿ.",
  "rel.s":"ಎರಡೂ ಒಂದೇ ಧಾತು: ಹೋಲಿಸಲು ಎರಡು ಬೇರೆ ಧಾತುಗಳನ್ನು ಆರಿಸಿ.",
  "t1":"{A}: ಆವರ್ತ {pa}, ಗುಂಪು {ga}. {B}: ಆವರ್ತ {pb}, ಗುಂಪು {gb}. {rel}",
  "t2":"ಪರಮಾಣು ತ್ರಿಜ್ಯ: {A} {ra} pm, {B} {rb} pm. ಮೊದಲ ಅಯಾನೀಕರಣ ಶಕ್ತಿ: {A} {ia}, {B} {ib} kJ/ಮೋಲ್.",
  "t3":"ವಿದ್ಯುದೃಣತೆ: {A} {ea}, {B} {eb}. ಕೇಳಿ: ಯಾವುದು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಸುಲಭವಾಗಿ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ? ({M}: ಅದು ಹೆಚ್ಚು ಲೋಹೀಯ.)",
  "t4.oil":"ಸೋಡಿಯಂ ಮತ್ತು ಪೊಟ್ಯಾಸಿಯಂ ತಮ್ಮ ಒಂದೇ ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್ ಅನ್ನು ಬಹಳ ಸುಲಭವಾಗಿ ಕಳೆದುಕೊಳ್ಳುತ್ತವೆ, ಆದ್ದರಿಂದ ಗಾಳಿ ಮತ್ತು ನೀರಿನೊಂದಿಗೆ ವೇಗವಾಗಿ ವರ್ತಿಸುತ್ತವೆ. ಅವುಗಳನ್ನು ಸೀಮೆಎಣ್ಣೆಯಲ್ಲಿ ಇಡುತ್ತಾರೆ. ಗುಂಪು 1 ರಲ್ಲಿ ಕೆಳಗಿರುವ ಪೊಟ್ಯಾಸಿಯಂ ಇನ್ನೂ ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ.",
  "t4.halogen":"ಹ್ಯಾಲೋಜನ್‌ಗಳಿಗೆ ಹೊರ ಕವಚ ತುಂಬಲು ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ ಬೇಕು. ಕ್ಲೋರಿನ್ (ಬ್ಲೀಚ್, ನೀರಿನ ಶುದ್ಧೀಕರಣ) ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಬಲವಾಗಿ ಸೆಳೆಯುತ್ತದೆ; ಅಯೋಡಿನ್ (ಟಿಂಕ್ಚರ್ ಅಯೋಡಿನ್) ದೊಡ್ಡದು, ಸೌಮ್ಯ. ಗುಂಪು 17 ರಲ್ಲಿ ಕೆಳಗೆ ಕ್ರಿಯಾಶೀಲತೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ.",
  "t4.neon":"ಜಡ ಅನಿಲಗಳ ಹೊರ ಕವಚಗಳು ಪೂರ್ಣ ತುಂಬಿರುತ್ತವೆ, ಅಯಾನೀಕರಣ ಶಕ್ತಿ ಬಹಳ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಅವು ಬಹುತೇಕ ವರ್ತಿಸುವುದಿಲ್ಲ. ಫಲಕದ ಕೊಳವೆಯಲ್ಲಿ ವಿದ್ಯುತ್‌ನಿಂದ ನಿಯಾನ್ ಕೆಂಪು-ಕಿತ್ತಳೆ, ಆರ್ಗಾನ್ ತಿಳಿ ನೀಲಿ ಬಣ್ಣದಲ್ಲಿ ಹೊಳೆಯುತ್ತವೆ.",
  "t4.wire":"ಲೋಹಗಳ ಅಯಾನೀಕರಣ ಶಕ್ತಿ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಅವುಗಳ ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಮುಕ್ತವಾಗಿ ಚಲಿಸುತ್ತವೆ: ಅದಕ್ಕೇ ತಾಮ್ರ ಮತ್ತು ಅಲ್ಯೂಮಿನಿಯಂ ವಿದ್ಯುತ್ ಪ್ರವಾಹ ಸಾಗಿಸುತ್ತವೆ. ಅಲ್ಯೂಮಿನಿಯಂ ಹಗುರ (ವಿದ್ಯುತ್ ಮಾರ್ಗಗಳು); ತಾಮ್ರ ಉತ್ತಮ ವಾಹಕ (ಮನೆಯ ವೈರಿಂಗ್).",
  "c.across":"ಆವರ್ತದಲ್ಲಿ ಮುಂದೆ","c.down":"ಗುಂಪಿನಲ್ಲಿ ಕೆಳಗೆ","c.metal":"ಲೋಹೀಯ","c.non":"ಅಲೋಹೀಯ","c.met":"ಲೋಹೀಯ ಗುಣ",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {A} ಮತ್ತು {B}. ಯಾವುದರ ಪರಮಾಣು ತ್ರಿಜ್ಯ ದೊಡ್ಡದು, ಯಾವುದರ ಮೊದಲ ಅಯಾನೀಕರಣ ಶಕ್ತಿ ಹೆಚ್ಚು?",
  "s1a":"{A}: ಆವರ್ತ {pa}, ಗುಂಪು {ga}; {B}: ಆವರ್ತ {pb}, ಗುಂಪು {gb}.",
  "s1c":"ತ್ರಿಜ್ಯ: {A} {ra} pm, {B} {rb} pm. ಅಯಾನೀಕರಣ ಶಕ್ತಿ: {A} {ia}, {B} {ib} kJ/ಮೋಲ್.",
  "a1":"ದೊಡ್ಡ ಪರಮಾಣು: {R}; ಹೆಚ್ಚು ಅಯಾನೀಕರಣ ಶಕ್ತಿ: {I}",
  "q2":"ಯಾವ ಪರಮಾಣು ದೊಡ್ಡದು: {A} ಅಥವಾ {B}? ಆವರ್ತ ಕೋಷ್ಟಕದ ಸಹಾಯದಿಂದ ವಿವರಿಸಿ.",
  "s2a":"ಎರಡೂ ಆವರ್ತ {p} ರಲ್ಲಿವೆ: {X} ಗುಂಪು {gx} ರಲ್ಲಿ, {Y} ಗುಂಪು {gy} ರಲ್ಲಿ.",
  "q3":"ಯಾವುದರ ಮೊದಲ ಅಯಾನೀಕರಣ ಶಕ್ತಿ ಹೆಚ್ಚು: {A} ಅಥವಾ {B}?",
  "s3a":"ಎರಡೂ ಗುಂಪು {g} ರಲ್ಲಿವೆ: {X} ಆವರ್ತ {px} ರಲ್ಲಿ, {Y} ಆವರ್ತ {py} ರಲ್ಲಿ.",
  "s3b":"ಗುಂಪಿನಲ್ಲಿ ಕೆಳಗೆ ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್ ನ್ಯೂಕ್ಲಿಯಸ್‌ನಿಂದ ದೂರ ಮತ್ತು ಹೆಚ್ಚು ಕವಚಗಳಿಂದ ಮರೆಯಾಗಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದನ್ನು ತೆಗೆಯುವುದು ಸುಲಭ.",
  "a3":"{H} ({ih} > {il} kJ/ಮೋಲ್)",
  "q4":"ಯಾವ ಧಾತುವಿನ ವಿದ್ಯುದೃಣತೆ ಹೆಚ್ಚು: {A} ಅಥವಾ {B}?",
  "s4a":"ವಿದ್ಯುದೃಣತೆ ಆವರ್ತದಲ್ಲಿ ಮುಂದೆ ಹೆಚ್ಚುತ್ತದೆ, ಗುಂಪಿನಲ್ಲಿ ಕೆಳಗೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ (ಫ್ಲೋರಿನ್‌ಗೆ ಅತಿ ಹೆಚ್ಚು).",
  "s4b":"{A}: {ea}, {B}: {eb} (ಪೌಲಿಂಗ್ ಮಾಪಕ)"
 }
},
kw:{
  en:{law:["atomic number above 100","z > 100","naming elements","ununennium","unnilunium","unbinilium","oxidation states of elements","valency trend","periodic table","periodic trend","atomic radius","atomic size","ionisation energy","ionization energy","electronegativity","electronegative","metallic character","across a period","down a group","noble gas","alkali metal","halogen"],
    ex:{ions:["electron gain enthalpy","electron gain","electron affinity","ion size","size of ions","isoelectronic"],triad:["döbereiner","dobereiner","mendeleev","mendeleef","newlands","octaves","periodic law","genesis of periodic","history of the periodic","eka-silicon"],oil:["kerosene","kept in oil","stored in oil","sodium metal","potassium"],halogen:["halogen","bleach","disinfectant","tincture","iodine"],neon:["neon sign","neon","argon","glowing sign"],wire:["electric wire","copper wire","aluminium wire","power line","metals in wires","copper vs aluminium","copper and aluminium"]}},
  es:{law:["nombre de elementos","número atómico mayor que 100","ununennio","tabla periódica","radio atómico","energía de ionización","electronegatividad","electronegativo","carácter metálico","gas noble","gases nobles","metales alcalinos","halógeno"],
    ex:{ions:["entalpía de ganancia","afinidad electrónica","tamaño de los iones","isoelectrónic"],triad:["döbereiner","mendeléiev","mendeleiev","newlands","octavas","ley periódica","historia de la tabla"],oil:["queroseno","guardado en aceite","en aceite","sodio metálico","potasio"],halogen:["halógeno","lejía","desinfectante","yodo"],neon:["letrero de neón","neón","argón","anuncio luminoso"],wire:["cable eléctrico","cables eléctricos","alambre de cobre","líneas de alta tensión"]}},
  hi:{law:["100 से अधिक परमाणु संख्या","तत्वों का नामकरण","संयोजकता","आवर्त सारणी","आवर्ती","परमाणु त्रिज्या","आयनन ऊर्जा","आयनन एन्थैल्पी","विद्युत ऋणात्मकता","धात्विक गुण","उत्कृष्ट गैस","अक्रिय गैस","क्षार धातु"],
    ex:{ions:["इलेक्ट्रॉन लब्धि","आयनिक त्रिज्या","समइलेक्ट्रॉनी"],triad:["डॉबेराइनर","मेंडेलीफ़","मेंडेलीफ","न्यूलैंड्स","आवर्त नियम","त्रिक"],oil:["मिट्टी का तेल","मिट्टी के तेल","केरोसिन","तेल में","पोटैशियम"],halogen:["हैलोजन","ब्लीच","विरंजक","कीटाणुनाशक","आयोडीन"],neon:["निऑन","नियॉन","आर्गन","चमकते बोर्ड","साइन बोर्ड"],wire:["बिजली के तार","ताँबे के तार","तांबे के तार","तारों में"]}},
  te:{law:["100 కంటే ఎక్కువ పరమాణు సంఖ్య","మూలకాల నామకరణ","సంయోజకత","ఆవర్తన పట్టిక","పరమాణు వ్యాసార్ధం","అయనీకరణ శక్తి","రుణ విద్యుదాత్మకత","విద్యుదాత్మకత","లోహ స్వభావం","జడ వాయువు","క్షార లోహ"],
    ex:{ions:["ఎలక్ట్రాన్ గ్రాహ్య","అయానిక వ్యాసార్ధ","సమ ఎలక్ట్రానిక"],triad:["డోబెరైనర్","మెండలీఫ్","న్యూలాండ్స్","ఆవర్తన నియమ","త్రికం"],oil:["కిరోసిన్","నూనెలో","పొటాషియం"],halogen:["హాలోజన్","బ్లీచింగ్","క్రిమిసంహారక","అయోడిన్"],neon:["నియాన్","ఆర్గాన్","సైన్ బోర్డు"],wire:["విద్యుత్ తీగ","తీగల","రాగి తీగ"]}},
  ta:{law:["100 க்கு மேல் அணு எண்","தனிமங்களுக்குப் பெயரிடு","இணைதிறன்","தனிம வரிசை அட்டவணை","ஆவர்த்தன அட்டவணை","அணு ஆரம்","அயனியாக்கும் ஆற்றல்","எலக்ட்ரான் கவர்தன்மை","உலோகப் பண்பு","மந்த வாயு","கார உலோக"],
    ex:{ions:["எலக்ட்ரான் ஏற்பு","அயனி ஆரம்","சம எலக்ட்ரான்"],triad:["டோபரீனர்","மெண்டலீஃப்","நியூலேண்ட்ஸ்","ஆவர்த்தன விதி","மும்மை"],oil:["மண்ணெண்ணெய்","எண்ணெயில்","பொட்டாசியம்"],halogen:["ஹாலஜன்","வெளுப்பான்","கிருமிநாசினி","அயோடின்"],neon:["நியான்","ஆர்கான்","விளம்பரப் பலகை","ஒளிரும் பலகை"],wire:["மின்கம்பி","கம்பிகளில்","தாமிரக் கம்பி"]}},
  kn:{law:["100 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಪರಮಾಣು ಸಂಖ್ಯೆ","ಧಾತುಗಳ ನಾಮಕರಣ","ಸಂಯೋಜಕತೆ","ಆವರ್ತ ಕೋಷ್ಟಕ","ಪರಮಾಣು ತ್ರಿಜ್ಯ","ಅಯಾನೀಕರಣ ಶಕ್ತಿ","ವಿದ್ಯುದೃಣತೆ","ಲೋಹೀಯ ಗುಣ","ಜಡ ಅನಿಲ","ಉತ್ಕೃಷ್ಟ ಅನಿಲ","ಕ್ಷಾರ ಲೋಹ"],
    ex:{ions:["ಇಲೆಕ್ಟ್ರಾನ್ ಗಳಿಕೆ","ಅಯಾನಿಕ ತ್ರಿಜ್ಯ","ಸಮ ಇಲೆಕ್ಟ್ರಾನೀಯ"],triad:["ಡೊಬೆರೈನರ್","ಮೆಂಡಲೀಫ್","ನ್ಯೂಲ್ಯಾಂಡ್ಸ್","ಆವರ್ತ ನಿಯಮ","ತ್ರಿವಳಿ"],oil:["ಸೀಮೆಎಣ್ಣೆ","ಎಣ್ಣೆಯಲ್ಲಿ","ಪೊಟ್ಯಾಸಿಯಂ"],halogen:["ಹ್ಯಾಲೋಜನ್","ಬ್ಲೀಚ್","ಸೋಂಕುನಿವಾರಕ","ಅಯೋಡಿನ್"],neon:["ನಿಯಾನ್","ಆರ್ಗಾನ್","ಫಲಕ"],wire:["ವಿದ್ಯುತ್ ತಂತಿ","ತಂತಿಗಳ","ತಾಮ್ರದ ತಂತಿ"]}}
}
});
})(window.TB);
