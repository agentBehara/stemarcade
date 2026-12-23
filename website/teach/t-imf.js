// Intermolecular Forces & Properties of Solids — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='imf', tx=TB.tr(ID);
const J='⁠';   // invisible word joiner: keeps "HCl", "NaCl" from reading as English words in the language checks
const MODES=['🌡️','🧱','💧'];
// substances: class of force (L London only, D + dipole–dipole, H + hydrogen bonds, I ionic, M metallic, N covalent network), melting/boiling points (°C),
// solubility in water and in hexane (y yes, n no, s slightly, m mixes in any amount, o it is that solvent)
const S=[
  {f:'He',c:'L',M:4,mp:-272,bp:-269,w:'n',h:'n'},{f:'CH₄',c:'L',M:16,mp:-182,bp:-162,w:'n',h:'y'},{f:'C₃H₈',c:'L',M:44,mp:-188,bp:-42,w:'n',h:'y'},
  {f:'C₆H₁₄',c:'L',M:86,mp:-95,bp:69,w:'n',h:'o'},{f:'Br₂',c:'L',M:160,mp:-7,bp:59,w:'s',h:'y'},{f:'I₂',c:'L',M:254,mp:114,bp:184,w:'s',h:'y'},
  {f:'H'+J+'Cl',c:'D',M:36.5,mp:-114,bp:-85,w:'y',h:'n'},{f:'H₂S',c:'D',M:34,mp:-86,bp:-60,w:'s',h:'n'},{f:'CH₃O'+J+'CH₃',c:'D',M:46,mp:-141,bp:-24,w:'y',h:'y'},
  {f:'NH₃',c:'H',M:17,mp:-78,bp:-33,w:'y',h:'n'},{f:'C₂H₅OH',c:'H',M:46,mp:-114,bp:78,w:'m',h:'y'},{f:'H₂O',c:'H',M:18,mp:0,bp:100,w:'o',h:'n'},
  {f:'C₁₂H₂₂O₁₁',c:'H',M:342,mp:186,bp:NaN,w:'y',h:'n'},{f:'Na'+J+'Cl',c:'I',M:58.5,mp:801,bp:1413,w:'y',h:'n'},{f:'Cu',c:'M',M:63.5,mp:1085,bp:2562,w:'n',h:'n'},
  {f:'Si'+J+'O₂',c:'N',M:60,mp:1713,bp:2950,w:'n',h:'n'}];
const F=S.map(x=>x.f), BY=Object.fromEntries(S.map(x=>[x.f,x])), MOLEC=S.filter(x=>'LDH'.includes(x.c)&&isFinite(x.bp));
const COL={L:'#42a5f5',D:'#ffa726',H:'#66bb6a',I:'#ef5350',M:'#bdbdbd',N:'#ab47bc'};
const TY={L:'mol',D:'mol',H:'mol',I:'ion',M:'met',N:'net'};
function calc(p){ const s=BY[p.s]||BY['H₂O'], T=clamp(+p.T||0,-273,5000), m=Math.max(0,MODES.indexOf(p.m));
  const st=T<s.mp?'s':!isFinite(s.bp)?'d':T<s.bp?'l':'g';
  const cond=s.c==='M'?'met':s.c==='I'?'ion':'no';
  return {s,T,m,mode:['bp','solid','sol'][m],st,ty:TY[s.c],cond,top:s.c==='L'?'L':s.c==='D'?'D':s.c==='H'?'H':s.c}; }
const T0=v=>isFinite(v)?fmt(v,0)+' °C':'—';
TB.topic({
id:ID, subj:'chem', ord:71, short:"London < dipole < H-bond",
hint:[],
route:[{re:'intermolecular force|london (dispersion )?force|dispersion force|dipole[- ]dipole|van der waals|like dissolves like|fuerzas? intermolecular|fuerzas de london|semejante disuelve', s:12},{kw:'imx', s:10}],
formula:'London (all) &lt; dipole–dipole &lt; hydrogen bond ≪ ionic, metallic, covalent network',
params:{ m:{l:'p.m',choice:MODES}, s:{l:'p.s',choice:F}, T:{l:'p.T',u:'°C',min:-200,max:1200,step:1} },
examples:[
  {id:'pond',set:{m:'🌡️',s:'H₂O',T:-5}},
  {id:'grill',set:{m:'🌡️',s:'C₃H₈',T:25}},
  {id:'sanit',set:{m:'🌡️',s:'C₂H₅OH',T:25}},
  {id:'solids',set:{m:'🧱',s:'Na'+J+'Cl',T:25}},
  {id:'dress',set:{m:'💧',s:'C₆H₁₄',T:25}}
],
calc,
vals(p,r,ex){ const s=r.s; return [[tx('p.s'),s.f],[tx('v.imf'),tx('imf.'+s.c)],[tx('v.mp'),T0(s.mp)],[tx('v.bp'),isFinite(s.bp)?T0(s.bp):tx('st.d')],[tx('v.st',{T:fmt(r.T,0)}),tx('st.'+r.st)],[tx('v.ty'),tx('ty.'+r.ty)],[tx('v.w'),tx('so.'+s.w)],[tx('v.h'),tx('so.'+s.h)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const s=r.s, out=[], md=r.mode, i=S.indexOf(s), T0=v=>(v<0?'−':'')+fmt(Math.abs(v),0)+' °C', W=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); names and numbers are filled in with {placeholders}. (S is the substance list here, so the helper is W.)
  const nm=i>=0&&i<16?W('nm.'+i):s.f, Nm=nm.charAt(0).toUpperCase()+nm.slice(1);
  const home={pond:['bp','H₂O'],grill:['bp','C₃H₈'],sanit:['bp','C₂H₅OH'],solids:['solid','Na'+J+'Cl'],dress:['sol','C₆H₁₄']}[ex.id]||[];
  const st=['pond','grill','sanit','solids','dress'].includes(ex.id)?W('st.'+ex.id):'';
  const pull=['L','D','H','I','M','N'].includes(s.c)?W('pull.'+s.c):undefined, v={nm,Nm,f:s.f,pull,mp:T0(s.mp),bp:isFinite(s.bp)?T0(s.bp):'',T:T0(r.T)};
  out.push((md===home[0]&&s.f===home[1]?st+' ':'')+W('board',v));
  if(md==='bp'){ out.push(W('bpIdea'));
    out.push(W(isFinite(s.bp)?'hasBoil':'hasBurn',v));
    out.push(W(r.st==='s'?'stS':r.st==='g'?'stG':r.st==='d'?'stD':'stL',v)
      +(ex.id==='pond'&&s.f==='H₂O'&&r.st==='s'?' '+W('ice'):''));
    out.push(W('tryBp')); }
  else if(md==='solid'){ out.push(W('solidIdea'));
    out.push(W(r.ty==='mol'?'solidLow':r.ty==='ion'?'solidHighAn':'solidHigh',Object.assign({ty:tx('ty.'+r.ty)},v)));
    out.push(W(r.cond==='met'?'condMet':r.cond==='ion'?'condIon':'condNo'));
    out.push(W('trySolid')); }
  else { out.push(W('solIdea'));
    out.push(W('pol',Object.assign({pol:tx('pol.'+s.c)},v)));
    const w={w:tx('so.'+s.w),h:tx('so.'+s.h)};
    out.push(W(s.w==='o'?'solW':s.h==='o'?'solH':'solB',w)+(ex.id==='dress'&&s.c==='L'?' '+W('oil'):''));
    out.push(W('trySol')); }
  return out; },
talk(p,r,ex){ const s=r.s, a={s:s.f,imf:tx('imf.'+s.c),mp:T0(s.mp),bp:isFinite(s.bp)?T0(s.bp):tx('st.d'),T:fmt(r.T,0),st:tx('st.'+r.st),ty:tx('ty.'+r.ty),cond:tx('cond.'+r.cond),w:tx('so.'+s.w),h:tx('so.'+s.h),pol:tx('pol.'+s.c)};
  if(r.mode==='bp') return [tx('b1',a),tx('b2',a),tx('b3'),tx('b4'),tx('x.'+ex.id)];
  if(r.mode==='solid') return [tx('d1',a),tx('d2',a),tx('d3'),tx('d4'),tx('x.'+ex.id)];
  return [tx('u1',a),tx('u2'),tx('u3'),tx('u4'),tx('x.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const s=r.s, col=COL[s.c], g=t>=999?1:clamp((t%6)/2.5,0,1);
  c.fillStyle=THEME.panel; rr(c,16,16,440,420,14); c.fill(); rr(c,472,16,472,420,14); c.fill();
  // particle box: arrangement follows the state at T
  const bx=40, by=70, bw=392, bh=300; c.strokeStyle=THEME.muted; c.lineWidth=2; c.strokeRect(bx,by,bw,bh);
  const n=r.mode==='solid'?36:20, cols=r.mode==='solid'?6:5, P=[];
  for(let i=0;i<n;i++){ const ci=i%cols, ri=Math.floor(i/cols), gx=bx+40+ci*(bw-80)/(cols-1), gy=by+40+ri*(bh-80)/(Math.ceil(n/cols)-1);
    let x,y; if(r.st==='s'||r.mode==='solid'){ x=gx+Math.sin(t*8+i)*2; y=gy+Math.cos(t*7+i)*2; }
    else if(r.st==='l'||r.st==='d'){ x=bx+bw/2+(gx-bx-bw/2)*0.55+Math.sin(t*1.3+i*1.7)*18; y=by+bh-30-((ri*37+ci*13)%(bh*0.45))+Math.cos(t*1.1+i)*8; }
    else { x=bx+20+((i*97+t*60*(1+i%3))%(bw-40)); y=by+20+((i*53+t*45*(1+i%2))%(bh-40)); }
    P.push([x,y]); }
  if(r.mode==='solid'&&r.ty==='net'){ c.strokeStyle=col; c.lineWidth=3; P.forEach(([x,y],i)=>{ if(i%cols<cols-1){ const q=P[i+1]; c.beginPath(); c.moveTo(x,y); c.lineTo(q[0],q[1]); c.stroke(); } if(i+cols<n){ const q=P[i+cols]; c.beginPath(); c.moveTo(x,y); c.lineTo(q[0],q[1]); c.stroke(); } }); }
  if(r.mode==='solid'&&r.ty==='met'){ for(let k=0;k<60;k++){ c.fillStyle=THEME.vel; c.beginPath(); c.arc(bx+10+((k*71+t*80)%(bw-20)),by+10+((k*37+t*50*(1+k%2))%(bh-20)),2.5,0,7); c.fill(); } }
  // forces between neighbours (dotted), drawn when the particles are close
  if(r.mode!=='solid'&&r.st!=='g'&&'LDH'.includes(s.c)){ c.strokeStyle=col; c.setLineDash(s.c==='H'?[4,4]:[2,6]); c.lineWidth=s.c==='H'?3:2;
    P.forEach(([x,y],i)=>{ const q=P[(i+1)%n]; if(Math.hypot(q[0]-x,q[1]-y)<90){ c.beginPath(); c.moveTo(x,y); c.lineTo(q[0],q[1]); c.stroke(); } }); c.setLineDash([]); }
  P.forEach(([x,y],i)=>{ if(r.ty==='ion'){ c.fillStyle=(i+Math.floor(i/cols))%2?'#ef5350':'#42a5f5'; c.beginPath(); c.arc(x,y,(i+Math.floor(i/cols))%2?10:15,0,7); c.fill(); c.fillStyle='#fff'; c.font='900 13px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText((i+Math.floor(i/cols))%2?'+':'−',x,y+1); }
    else if(r.ty==='met'){ c.fillStyle='#b87333'; c.beginPath(); c.arc(x,y,13,0,7); c.fill(); c.fillStyle='#fff'; c.font='900 12px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('+',x,y+1); }
    else { c.fillStyle=col; c.beginPath(); c.arc(x,y,r.ty==='net'?8:11,0,7); c.fill(); if(s.c!=='L'&&r.ty==='mol'){ c.fillStyle=THEME.ink; c.font='800 10px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('δ−',x-12,y-12); c.fillText('δ+',x+13,y+12); } } });
  label(c,s.f+' · '+tx('st.'+r.st),bx+bw/2,44,THEME.ink,16); label(c,tx('imf.'+s.c),bx+bw/2,398,col,14);
  // right panel
  if(r.mode==='bp'){
    const list=MOLEC.slice().sort((a,b)=>a.bp-b.bp), x0=600, w=320, Tmin=-280, Tmax=200, X=v=>x0+(clamp(v,Tmin,Tmax)-Tmin)/(Tmax-Tmin)*w, rh=(380-60)/list.length;
    label(c,tx('c.bp'),708,36,THEME.ink,15);
    list.forEach((m,i)=>{ const y=60+i*rh+rh/2, me=m.f===s.f; c.fillStyle=COL[m.c]; c.globalAlpha=me?1:0.6; c.fillRect(x0,y-rh*0.35,(X(m.bp)-x0)*g,rh*0.7); c.globalAlpha=1;
      c.fillStyle=me?THEME.gold:THEME.ink; c.font=(me?'900 ':'700 ')+'14px '+CF; c.textAlign='right'; c.textBaseline='middle'; c.fillText(m.f,x0-8,y,110); c.textAlign='left'; c.fillText(fmt(m.bp,0),Math.min(X(m.bp)*g+x0*(1-g)+6,900),y,50); });
    const xt=X(r.T); c.strokeStyle=THEME.force; c.lineWidth=2; c.setLineDash([5,4]); c.beginPath(); c.moveTo(xt,56); c.lineTo(xt,384); c.stroke(); c.setLineDash([]); label(c,fmt(r.T,0)+' °C',xt,398,THEME.force,13);
    [['L',tx('k.L')],['D',tx('k.D')],['H',tx('k.H')]].forEach(([k,n],i)=>{ c.fillStyle=COL[k]; c.fillRect(490+i*150,416,14,14); c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(n,508+i*150,423,128); });
  } else if(r.mode==='solid'){
    const T4=[['ion','Na'+J+'Cl'],['mol','I₂'],['net','Si'+J+'O₂'],['met','Cu']];
    T4.forEach(([k,f],i)=>{ const x=488+(i%2)*228, y=36+Math.floor(i/2)*196, me=k===r.ty, d=BY[f]; c.fillStyle=me?'rgba(255,201,77,0.18)':THEME.grid; rr(c,x,y,216,184,12); c.fill(); if(me){ c.strokeStyle=THEME.gold; c.lineWidth=3; rr(c,x,y,216,184,12); c.stroke(); }
      c.fillStyle=me?THEME.gold:THEME.ink; c.font='900 16px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(tx('ty.'+k),x+108,y+24,200);
      c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.fillText(tx('pt.'+k),x+108,y+54,200); c.fillStyle=THEME.ink; c.font='800 15px '+CF;
      c.fillText(f+': '+fmt(d.mp,0)+' °C',x+108,y+90,200); c.font='700 13px '+CF; c.fillText('⚡ '+tx('cs.'+k),x+108,y+124,200); c.fillText(tx('ex.'+k),x+108,y+154,200); });
  } else {
    const beak=(x,name,code)=>{ const yes=code==='y'||code==='m'||code==='o', sl=code==='s';
      c.strokeStyle=THEME.muted; c.lineWidth=4; c.beginPath(); c.moveTo(x,110); c.lineTo(x,370); c.lineTo(x+180,370); c.lineTo(x+180,110); c.stroke();
      c.fillStyle=name==='w'?'rgba(66,165,245,0.35)':'rgba(255,236,179,0.35)'; c.fillRect(x+3,170,174,197);
      for(let k=0;k<14;k++){ const spread=yes?1:sl?0.35:0.08, ang=k*2.4, rad=(10+k*6)*spread*g+(1-g)*8; const px=x+90+Math.cos(ang+t*0.5)*Math.min(rad,80), py=(yes?268:352)+Math.sin(ang+t*0.5)*Math.min(rad*0.9,90)*(yes?1:0.2);
        c.fillStyle=col; c.beginPath(); c.arc(px,clamp(py,176,360),6,0,7); c.fill(); }
      label(c,tx('c.'+name),x+90,90,THEME.ink,15); label(c,tx('so.'+code),x+90,398,yes?THEME.good:sl?THEME.gold:THEME.force,14); };
    beak(500,'w',s.w); beak(730,'h',s.h); label(c,s.f+' · '+tx('pol.'+s.c),708,40,THEME.gold,15);
  }
  c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=THEME.ink; c.font='900 21px '+CF; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(tx('c.sum',{s:s.f,mp:fmt(s.mp,0),bp:isFinite(s.bp)?fmt(s.bp,0):'—',T:fmt(r.T,0),st:tx('st.'+r.st)}),480,486,900);
},
problems(p,r,ex){ const s=r.s, cur={from:true};
  if(r.mode==='bp'){ cur.q=tx('q1b',{s:s.f,T:fmt(r.T,0)}); cur.steps=[tx('imf.'+s.c),tx('s1b',{mp:T0(s.mp),bp:isFinite(s.bp)?T0(s.bp):'—',T:fmt(r.T,0)})]; cur.ans=tx('st.'+r.st); }
  else if(r.mode==='solid'){ cur.q=tx('q1d',{s:s.f}); cur.steps=[tx('pt.'+r.ty),tx('s1d',{mp:T0(s.mp)})]; cur.ans=tx('ty.'+r.ty)+'; ⚡ '+tx('cs.'+r.ty); }
  else { cur.q=tx('q1u',{s:s.f}); cur.steps=[tx('pol.'+s.c),tx('u2')]; cur.ans=tx('a1u',{w:tx('so.'+s.w),h:tx('so.'+s.h)}); }
  const set=pick([['CH₄','H'+J+'Cl','H₂O'],['He','Br₂','I₂'],['C₃H₈','CH₃O'+J+'CH₃','C₂H₅OH'],['H₂S','NH₃','H₂O'],['CH₄','C₃H₈','C₆H₁₄']]).map(f=>BY[f]), so=set.slice().sort((a,b)=>a.bp-b.bp);
  const q2={q:tx('q2',{a:set[2].f,b:set[0].f,c:set[1].f}),steps:set.map(x=>x.f+': '+tx('imf.'+x.c)),ans:so.map(x=>x.f+' ('+fmt(x.bp,0)+' °C)').join(' < ')};
  const k3=pick(['ion','mol','net','met']);
  const q3={q:tx('q3.'+k3),steps:[tx('s3a'),tx('pt.'+k3)],ans:tx('ty.'+k3)};
  const f4=pick([['Na'+J+'Cl','I₂'],['C₁₂H₂₂O₁₁','C₆H₁₄'],['NH₃','CH₄'],['C₂H₅OH','Br₂']]).map(f=>BY[f]);
  const q4={q:tx('q4',{a:f4[0].f,b:f4[1].f}),steps:[f4[0].f+': '+tx('pol.'+f4[0].c),f4[1].f+': '+tx('pol.'+f4[1].c),tx('u2')],ans:tx('a4',{s:f4[0].f})};
  const h5=pick([['NH₃',true],['CH₃O'+J+'CH₃',false],['C₂H₅OH',true],['H'+J+'Cl',false],['CH₄',false]]);
  const q5={q:tx('q5',{s:h5[0]}),steps:[tx('s5a'),tx(h5[1]?'s5y':'s5n',{s:h5[0]})],ans:tx(h5[1]?'a5y':'a5n')};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const KW=x.KW, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  const tm=q.match(/(-?\d+(?:\.\d+)?)\s*(?:°\s*c|ºc|degrees?|grados|डिग्री|డిగ్రీ|டிகிரி|ಡಿಗ್ರಿ)/); if(tm){ setP('T',+tm[1]); nums.forEach(n=>{ if(n.v===Math.abs(+tm[1])||n.v===+tm[1]) n.kind='used'; }); }
  let sid=-1, at=1e9; S.forEach((z,i)=>(KW['s'+i]||[]).forEach(w=>{ const k=q.indexOf(w); if(k>=0&&k<at){ at=k; sid=i; } })); if(sid>=0&&S[sid].f!==x.p.s) setP('s',S[sid].f,tx('p.s')+' = '+S[sid].f);
  const md=has(q,KW.msol)?2:has(q,KW.msolid)?1:has(q,KW.mbp)?0:-1; if(md>=0&&MODES[md]!==x.p.m) setP('m',MODES[md],tx('p.m')+' = '+tx('mode'+md)); },
tests:[
  ["en","ice on a frozen pond at -5 °C: intermolecular forces in water","pond",{"m":"🌡️","s":"H₂O","T":-5}],
  ["en","propane gas grill: London dispersion forces and boiling point","grill",{"m":"🌡️","s":"C₃H₈"}],
  ["en","hand sanitiser ethanol evaporates: intermolecular forces","sanit",{"m":"🌡️","s":"C₂H₅OH"}],
  ["en","types of solids: salt, sugar, quartz and copper melting points","solids",{"m":"🧱","s":"Na⁠Cl"}],
  ["en","salad dressing: oil and water do not mix, like dissolves like","dress",{"m":"💧"}],
  ["en","does iodine dissolve in water or hexane","dress",{"m":"💧","s":"I₂"}],
  ["es","hielo en un estanque a -5 °C: fuerzas intermoleculares","pond",{"m":"🌡️","s":"H₂O","T":-5}],
  ["es","tipos de sólidos: sal, azúcar, cuarzo y cobre","solids",{"m":"🧱"}],
  ["es","aderezo: el aceite y el agua no se mezclan","dress",{"m":"💧"}],
  ["hi","जमे तालाब पर बर्फ़: पानी में अंतराअणुक बल","pond",{"m":"🌡️","s":"H₂O"}],
  ["hi","अंतराअणुक बल: प्रोपेन गैस ग्रिल","grill",{"m":"🌡️","s":"C₃H₈"}],
  ["hi","तेल और पानी नहीं मिलते: समान समान को घोलता है","dress",{"m":"💧"}],
  ["te","గడ్డకట్టిన చెరువుపై మంచు: నీటిలో అంతర అణు బలాలు","pond",{"m":"🌡️","s":"H₂O"}],
  ["te","ఘన పదార్థాల రకాలు: ఉప్పు, చక్కెర, క్వార్ట్జ్, రాగి","solids",{"m":"🧱"}],
  ["te","హ్యాండ్ శానిటైజర్ ఇథనాల్ ఆవిరవుతుంది: అంతర అణు బలాలు","sanit",{"m":"🌡️","s":"C₂H₅OH"}],
  ["ta","உறைந்த குளத்தில் பனிக்கட்டி: நீரில் மூலக்கூறிடை விசைகள்","pond",{"m":"🌡️","s":"H₂O"}],
  ["ta","எண்ணெயும் நீரும் கலக்காது: ஒத்தது ஒத்ததைக் கரைக்கும்","dress",{"m":"💧"}],
  ["kn","ಹೆಪ್ಪುಗಟ್ಟಿದ ಕೊಳದ ಮೇಲೆ ಮಂಜುಗಡ್ಡೆ: ನೀರಿನಲ್ಲಿ ಅಂತರ ಅಣು ಬಲಗಳು","pond",{"m":"🌡️","s":"H₂O"}],
  ["kn","ಘನಗಳ ವಿಧಗಳು: ಉಪ್ಪು, ಸಕ್ಕರೆ, ಸ್ಫಟಿಕ ಶಿಲೆ, ತಾಮ್ರ","solids",{"m":"🧱"}]
],
i18n:{
 en:{
   "sw.st.pond":"A pond freezes over on a cold day.","sw.st.grill":"A gas grill runs on propane from a tank.","sw.st.sanit":"Hand sanitiser is mostly ethanol, which dries fast on your skin.","sw.st.solids":"Salt, sugar, sand and copper are all solids, but they melt at very different temperatures.","sw.st.dress":"In salad dressing, oil and water stay in separate layers. Hexane stands in for the oil.","sw.pull.L":"only weak \"London\" pulls (from shifting electrons)","sw.pull.D":"London pulls plus pulls between slightly + and − ends (dipoles)","sw.pull.H":"London and dipole pulls plus strong <b>hydrogen bonds</b>","sw.pull.I":"very strong pulls between + and − ions","sw.pull.M":"metal atoms held in a sea of shared electrons","sw.pull.N":"real bonds joining every atom into one giant net","sw.board":"The board shows <b>{nm}</b> ({f}).","sw.bpIdea":"Particles pull on each other. The <b>stronger the pull</b>, the hotter it must get before they break free, so the higher it melts and boils.","sw.hasBoil":"{Nm} has {pull}. It melts at {mp} and boils at {bp}.","sw.hasBurn":"{Nm} has {pull}. It melts at {mp} and breaks down (burns) before it can boil.","sw.stS":"At {T} it is a <b>solid</b>: colder than its melting point.","sw.stG":"At {T} it is a <b>gas</b>: hotter than its boiling point.","sw.stD":"At {T} it is past its melting point, so it <b>breaks down</b>.","sw.stL":"At {T} it is a <b>liquid</b>: between its melting and boiling points.","sw.ice":"Hydrogen bonds hold ice in an open pattern, so ice floats.","sw.tryBp":"Try it: move the temperature slider past the melting and boiling points.","sw.solidIdea":"Solids come in four kinds: <b>molecular</b> (weak pulls), <b>ionic</b> (+ and − ions), <b>metallic</b> (metal atoms in shared electrons) and <b>network</b> (one giant web of bonds).","sw.solidLow":"{Nm} is a {ty}, with {pull}. So it melts at {mp}, quite low.","sw.solidHigh":"{Nm} is a {ty}, with {pull}. So it melts at {mp}, very high.","sw.solidHighAn":"{Nm} is an {ty}, with {pull}. So it melts at {mp}, very high.","sw.condMet":"Does it carry electricity? Yes, even as a solid.","sw.condIon":"Does it carry electricity? Only when melted or dissolved, when its ions can move.","sw.condNo":"Does it carry electricity? No.","sw.trySolid":"Try it: pick copper, then sugar, and compare the melting points.","sw.solIdea":"<b>Like dissolves like</b>. Water is polar (its molecules have slightly + and − ends); hexane and oil are not. Polar mixes with polar, non-polar with non-polar.","sw.pol":"{Nm} is {pol}.","sw.solW":"It is the water itself; in hexane it <b>{h}</b>.","sw.solH":"In water it <b>{w}</b>; it is the hexane itself.","sw.solB":"In water it <b>{w}</b>; in hexane it <b>{h}</b>.","sw.oil":"Oil is like hexane, so it will not mix with water and floats as a layer.","sw.trySol":"Try it: pick sugar, then iodine, and compare the water and hexane beakers.","sw.nm.0":"helium","sw.nm.1":"methane","sw.nm.2":"propane","sw.nm.3":"hexane","sw.nm.4":"bromine","sw.nm.5":"iodine","sw.nm.6":"hydrogen chloride","sw.nm.7":"hydrogen sulfide","sw.nm.8":"dimethyl ether","sw.nm.9":"ammonia","sw.nm.10":"ethanol","sw.nm.11":"water","sw.nm.12":"sugar","sw.nm.13":"table salt","sw.nm.14":"copper","sw.nm.15":"quartz sand",
  "short":"London < dipole < H-bond",
  "name":"Intermolecular Forces & Types of Solids",
  "fsub":"stronger forces between particles → higher melting and boiling points; polar dissolves polar, non-polar dissolves non-polar",
  "idea":"Molecules attract each other with intermolecular forces: London (dispersion) forces in every substance, growing with the number of electrons; dipole–dipole forces between polar molecules; and hydrogen bonds when H is bonded to N, O or F. Stronger forces mean higher melting and boiling points. Ionic, metallic and covalent-network solids are held by real bonds, so they melt far higher. Like dissolves like.",
  "p.m":"compare","p.s":"substance","p.T":"temperature",
  "mode0":"boiling points","mode1":"types of solids","mode2":"dissolving",
  "ex.pond":"🧊 Ice on a frozen pond","ex.grill":"🔥 Propane gas grill","ex.sanit":"🧴 Hand sanitiser (hospital)","ex.solids":"🧱 Salt, sugar, sand and copper","ex.dress":"🥗 Salad dressing: oil and water",
  "v.imf":"forces between particles","v.mp":"melting point","v.bp":"boiling point","v.st":"state at {T} °C","v.ty":"type of solid","v.w":"in water","v.h":"in hexane (non-polar)",
  "imf.L":"London (dispersion) forces only","imf.D":"London + dipole–dipole forces","imf.H":"London + dipole–dipole + hydrogen bonds","imf.I":"ionic bonds between + and − ions","imf.M":"metallic bonding (cations in a sea of electrons)","imf.N":"covalent bonds in a giant network",
  "st.s":"solid","st.l":"liquid","st.g":"gas","st.d":"breaks down before boiling",
  "ty.mol":"molecular solid","ty.ion":"ionic solid","ty.net":"covalent network solid","ty.met":"metallic solid",
  "pt.mol":"molecules held by weak forces","pt.ion":"+ and − ions in a lattice","pt.net":"atoms joined by covalent bonds","pt.met":"cations in a sea of electrons",
  "cs.mol":"does not conduct","cs.ion":"conducts only molten or dissolved","cs.net":"does not conduct (graphite does)","cs.met":"conducts as a solid",
  "ex.mol":"ice, sugar, iodine","ex.ion":"table salt","ex.net":"quartz sand, diamond","ex.met":"copper wire",
  "cond.no":"no","cond.ion":"only when molten or dissolved","cond.met":"yes, even as a solid",
  "so.y":"dissolves","so.n":"does not dissolve","so.s":"dissolves slightly","so.m":"mixes in any amount","so.o":"(this is the solvent)",
  "pol.L":"non-polar","pol.D":"polar","pol.H":"polar, forms hydrogen bonds","pol.I":"ionic","pol.M":"a metal","pol.N":"a giant covalent network",
  "k.L":"London only","k.D":"+ dipole","k.H":"+ hydrogen bond",
  "b1":"{s}: {imf}.","b2":"So it melts at {mp} and boils at {bp}; at {T} °C it is a {st}.",
  "b3":"Ask: H₂S is heavier than H₂O, so why does water boil about 160 °C higher? (Hydrogen bonds.)",
  "b4":"London forces grow with the number of electrons: He < CH₄ < C₃H₈ < C₆H₁₄ < Br₂ < I₂. Molecules of similar size: hydrogen bonds > dipole–dipole > London only.",
  "d1":"{s} is a {ty}: {imf}.","d2":"It melts at {mp}. Does it conduct electricity? {cond}.",
  "d3":"Ask: why does salt conduct when melted or dissolved, but not as a solid crystal? (The ions must be free to move.)",
  "d4":"To melt a molecular solid you only overcome weak forces; to melt an ionic, metallic or network solid you must break strong bonds, so they melt hundreds of degrees higher.",
  "u1":"{s} is {pol}: in water it {w}; in hexane it {h}.",
  "u2":"Like dissolves like: polar and ionic substances dissolve in polar water; non-polar substances dissolve in non-polar solvents such as hexane or oil.",
  "u3":"Ask: why do oil and vinegar separate in a dressing, and why does mustard or dish soap help them mix?",
  "u4":"Iodine is purple in hexane but hardly dissolves in water; sugar dissolves in water because its many –OH groups form hydrogen bonds with water.",
  "x.pond":"Ice floats: hydrogen bonds hold water molecules in an open lattice, so ice is less dense than water and ponds freeze from the top.",
  "x.grill":"Propane has only London forces, so it boils at −42 °C: it is stored as a liquid under pressure and comes out as a gas.",
  "x.sanit":"Ethanol hydrogen-bonds less strongly than water, so it evaporates faster and cools your hands as it leaves.",
  "x.solids":"A quartz grain (network) and a copper wire (metallic) need over 1000 °C to melt; sugar (molecular) melts on a stove.",
  "x.dress":"Oil molecules are long, non-polar chains, much like hexane: water molecules stick to each other instead, so the oil floats as a layer.",
  "c.bp":"boiling points (°C)","c.w":"water (polar)","c.h":"hexane (non-polar)",
  "c.sum":"{s}: melts {mp} °C, boils {bp} °C · at {T} °C: {st}",
  "q1b":"On the board: {s} at {T} °C. Which forces act between its particles, and is it a solid, a liquid or a gas?",
  "s1b":"Melting point {mp}, boiling point {bp}; compare with {T} °C",
  "q1d":"On the board: {s}. What type of solid is it, and does it conduct electricity?",
  "s1d":"Melting point {mp}",
  "q1u":"On the board: does {s} dissolve better in water or in hexane? Explain.",
  "a1u":"water: {w}; hexane: {h}",
  "q2":"Rank by boiling point, lowest first: {a}, {b}, {c}.",
  "q3.ion":"A white solid melts at 801 °C, does not conduct as a solid but conducts when melted. What type of solid is it?",
  "q3.mol":"A soft purple solid melts at 114 °C and does not conduct, even when melted. What type of solid is it?",
  "q3.net":"A very hard solid melts above 1700 °C and never conducts. What type of solid is it?",
  "q3.met":"A shiny solid can be bent into wire and conducts electricity as a solid. What type of solid is it?",
  "s3a":"Look at the melting point, hardness and when it conducts",
  "q4":"Which dissolves better in water: {a} or {b}?",
  "a4":"{s}",
  "q5":"Can molecules of {s} form hydrogen bonds with each other?",
  "s5a":"A hydrogen bond needs an H atom bonded to N, O or F, and a lone pair on N, O or F of a neighbour",
  "s5y":"{s} has H bonded to N or O: yes","s5n":"{s} has no H bonded to N, O or F: no",
  "a5y":"Yes","a5n":"No (only dipole–dipole or London forces)"
 },
 es:{
   "sw.st.pond":"Un estanque se congela un día frío.","sw.st.grill":"Una parrilla de gas funciona con propano de una bombona.","sw.st.sanit":"El gel desinfectante de manos es sobre todo etanol, que se seca rápido en la piel.","sw.st.solids":"La sal, el azúcar, la arena y el cobre son sólidos, pero se funden a temperaturas muy distintas.","sw.st.dress":"En el aliño de ensalada, el aceite y el agua quedan en capas separadas. El hexano hace de aceite.","sw.pull.L":"solo atracciones débiles de \"London\" (por electrones que se desplazan)","sw.pull.D":"atracciones de London más atracciones entre extremos un poco + y − (dipolos)","sw.pull.H":"atracciones de London y de dipolos más fuertes <b>puentes de hidrógeno</b>","sw.pull.I":"atracciones muy fuertes entre iones + y −","sw.pull.M":"átomos de metal sujetos en un mar de electrones compartidos","sw.pull.N":"enlaces de verdad que unen cada átomo en una red gigante","sw.board":"El tablero muestra <b>{nm}</b> ({f}).","sw.bpIdea":"Las partículas se atraen entre sí. <b>Cuanto más fuerte es la atracción</b>, más hay que calentar para que se suelten, así que más alto es su punto de fusión y de ebullición.","sw.hasBoil":"{Nm} tiene {pull}. Se funde a {mp} y hierve a {bp}.","sw.hasBurn":"{Nm} tiene {pull}. Se funde a {mp} y se descompone (se quema) antes de poder hervir.","sw.stS":"A {T} es un <b>sólido</b>: más frío que su punto de fusión.","sw.stG":"A {T} es un <b>gas</b>: más caliente que su punto de ebullición.","sw.stD":"A {T} ha pasado su punto de fusión, así que <b>se descompone</b>.","sw.stL":"A {T} es un <b>líquido</b>: entre sus puntos de fusión y de ebullición.","sw.ice":"Los puentes de hidrógeno mantienen el hielo en una estructura abierta, por eso el hielo flota.","sw.tryBp":"Pruébalo: mueve el control de temperatura más allá de los puntos de fusión y ebullición.","sw.solidIdea":"Hay cuatro tipos de sólidos: <b>moleculares</b> (atracciones débiles), <b>iónicos</b> (iones + y −), <b>metálicos</b> (átomos de metal en electrones compartidos) y <b>de red</b> (una red gigante de enlaces).","sw.solidLow":"{Nm} es un {ty}, con {pull}. Por eso se funde a {mp}, bastante bajo.","sw.solidHigh":"{Nm} es un {ty}, con {pull}. Por eso se funde a {mp}, muy alto.","sw.solidHighAn":"{Nm} es un {ty}, con {pull}. Por eso se funde a {mp}, muy alto.","sw.condMet":"¿Conduce la electricidad? Sí, incluso en estado sólido.","sw.condIon":"¿Conduce la electricidad? Solo fundido o disuelto, cuando sus iones pueden moverse.","sw.condNo":"¿Conduce la electricidad? No.","sw.trySolid":"Pruébalo: elige cobre, luego azúcar, y compara los puntos de fusión.","sw.solIdea":"<b>Lo semejante disuelve a lo semejante</b>. El agua es polar (sus moléculas tienen extremos un poco + y −); el hexano y el aceite no. Lo polar se mezcla con lo polar, lo no polar con lo no polar.","sw.pol":"{Nm}: {pol}.","sw.solW":"Es el agua misma; en hexano <b>{h}</b>.","sw.solH":"En agua <b>{w}</b>; es el hexano mismo.","sw.solB":"En agua <b>{w}</b>; en hexano <b>{h}</b>.","sw.oil":"El aceite se parece al hexano, así que no se mezcla con el agua y flota en una capa.","sw.trySol":"Pruébalo: elige azúcar, luego yodo, y compara los vasos de agua y de hexano.","sw.nm.0":"helio","sw.nm.1":"metano","sw.nm.2":"propano","sw.nm.3":"hexano","sw.nm.4":"bromo","sw.nm.5":"yodo","sw.nm.6":"cloruro de hidrógeno","sw.nm.7":"sulfuro de hidrógeno","sw.nm.8":"éter dimetílico","sw.nm.9":"amoníaco","sw.nm.10":"etanol","sw.nm.11":"agua","sw.nm.12":"azúcar","sw.nm.13":"sal de mesa","sw.nm.14":"cobre","sw.nm.15":"arena de cuarzo",
  "short":"London < dipolo < puente de H",
  "name":"Fuerzas intermoleculares y tipos de sólidos",
  "fsub":"fuerzas más intensas entre partículas → puntos de fusión y de ebullición más altos; lo polar disuelve lo polar, lo no polar disuelve lo no polar",
  "idea":"Las moléculas se atraen con fuerzas intermoleculares: fuerzas de London (dispersión) en toda sustancia, que crecen con el número de electrones; fuerzas dipolo–dipolo entre moléculas polares; y puentes de hidrógeno cuando el H está unido a N, O o F. Fuerzas más intensas significan puntos de fusión y ebullición más altos. Los sólidos iónicos, metálicos y de red covalente se mantienen por enlaces verdaderos, así que funden mucho más alto. Lo semejante disuelve a lo semejante.",
  "p.m":"comparar","p.s":"sustancia","p.T":"temperatura",
  "mode0":"puntos de ebullición","mode1":"tipos de sólidos","mode2":"disolución",
  "ex.pond":"🧊 Hielo en un estanque","ex.grill":"🔥 Parrilla de gas propano","ex.sanit":"🧴 Gel desinfectante (hospital)","ex.solids":"🧱 Sal, azúcar, arena y cobre","ex.dress":"🥗 Aderezo: aceite y agua",
  "v.imf":"fuerzas entre partículas","v.mp":"punto de fusión","v.bp":"punto de ebullición","v.st":"estado a {T} °C","v.ty":"tipo de sólido","v.w":"en agua","v.h":"en hexano (no polar)",
  "imf.L":"solo fuerzas de London (dispersión)","imf.D":"London + fuerzas dipolo–dipolo","imf.H":"London + dipolo–dipolo + puentes de hidrógeno","imf.I":"enlaces iónicos entre iones + y −","imf.M":"enlace metálico (cationes en un mar de electrones)","imf.N":"enlaces covalentes en una red gigante",
  "st.s":"sólido","st.l":"líquido","st.g":"gaseoso","st.d":"se descompone antes de hervir",
  "ty.mol":"sólido molecular","ty.ion":"sólido iónico","ty.net":"sólido de red covalente","ty.met":"sólido metálico",
  "pt.mol":"moléculas unidas por fuerzas débiles","pt.ion":"iones + y − en una red","pt.net":"átomos unidos por enlaces covalentes","pt.met":"cationes en un mar de electrones",
  "cs.mol":"no conduce","cs.ion":"conduce solo fundido o disuelto","cs.net":"no conduce (el grafito sí)","cs.met":"conduce en estado sólido",
  "ex.mol":"hielo, azúcar, yodo","ex.ion":"sal de mesa","ex.net":"arena de cuarzo, diamante","ex.met":"alambre de cobre",
  "cond.no":"no","cond.ion":"solo fundido o disuelto","cond.met":"sí, incluso sólido",
  "so.y":"se disuelve","so.n":"no se disuelve","so.s":"se disuelve un poco","so.m":"se mezcla en cualquier proporción","so.o":"(es el disolvente)",
  "pol.L":"no polar","pol.D":"polar","pol.H":"polar, forma puentes de hidrógeno","pol.I":"iónico","pol.M":"un metal","pol.N":"una red covalente gigante",
  "k.L":"solo London","k.D":"+ dipolo","k.H":"+ puente de H",
  "b1":"{s}: {imf}.","b2":"Por eso funde a {mp} y hierve a {bp}; a {T} °C está en estado {st}.",
  "b3":"Pregunta: el H₂S es más pesado que el H₂O; ¿por qué el agua hierve unos 160 °C más alto? (Puentes de hidrógeno.)",
  "b4":"Las fuerzas de London crecen con el número de electrones: He < CH₄ < C₃H₈ < C₆H₁₄ < Br₂ < I₂. Con moléculas de tamaño parecido: puentes de hidrógeno > dipolo–dipolo > solo London.",
  "d1":"{s} es un {ty}: {imf}.","d2":"Funde a {mp}. ¿Conduce la electricidad? {cond}.",
  "d3":"Pregunta: ¿por qué la sal conduce fundida o disuelta pero no como cristal sólido? (Los iones deben poder moverse.)",
  "d4":"Para fundir un sólido molecular solo se vencen fuerzas débiles; para fundir uno iónico, metálico o de red hay que romper enlaces fuertes, así que funden cientos de grados más alto.",
  "u1":"{s} es {pol}: en agua {w}; en hexano {h}.",
  "u2":"Lo semejante disuelve a lo semejante: las sustancias polares e iónicas se disuelven en el agua polar; las no polares, en disolventes no polares como el hexano o el aceite.",
  "u3":"Pregunta: ¿por qué el aceite y el vinagre se separan en un aderezo, y por qué la mostaza o el jabón ayudan a mezclarlos?",
  "u4":"El yodo es morado en hexano pero casi no se disuelve en agua; el azúcar se disuelve en agua porque sus muchos grupos –OH forman puentes de hidrógeno con ella.",
  "x.pond":"El hielo flota: los puentes de hidrógeno sostienen las moléculas en una red abierta, así que el hielo es menos denso que el agua y los estanques se congelan desde arriba.",
  "x.grill":"El propano solo tiene fuerzas de London, por eso hierve a −42 °C: se guarda líquido a presión y sale como gas.",
  "x.sanit":"El etanol forma puentes de hidrógeno más débiles que el agua, por eso se evapora más rápido y enfría las manos al irse.",
  "x.solids":"Un grano de cuarzo (red) y un alambre de cobre (metálico) necesitan más de 1000 °C para fundirse; el azúcar (molecular) funde en una estufa.",
  "x.dress":"Las moléculas de aceite son cadenas largas no polares, como el hexano: las moléculas de agua se atraen entre sí, así que el aceite flota como una capa.",
  "c.bp":"puntos de ebullición (°C)","c.w":"agua (polar)","c.h":"hexano (no polar)",
  "c.sum":"{s}: funde {mp} °C, hierve {bp} °C · a {T} °C: {st}",
  "q1b":"En la pizarra: {s} a {T} °C. ¿Qué fuerzas actúan entre sus partículas y es sólido, líquido o gas?",
  "s1b":"Punto de fusión {mp}, de ebullición {bp}; compara con {T} °C",
  "q1d":"En la pizarra: {s}. ¿Qué tipo de sólido es y conduce la electricidad?",
  "s1d":"Punto de fusión {mp}",
  "q1u":"En la pizarra: ¿{s} se disuelve mejor en agua o en hexano? Explica.",
  "a1u":"agua: {w}; hexano: {h}",
  "q2":"Ordena por punto de ebullición, de menor a mayor: {a}, {b}, {c}.",
  "q3.ion":"Un sólido blanco funde a 801 °C, no conduce como sólido pero sí fundido. ¿Qué tipo de sólido es?",
  "q3.mol":"Un sólido blando y morado funde a 114 °C y no conduce, ni siquiera fundido. ¿Qué tipo de sólido es?",
  "q3.net":"Un sólido muy duro funde por encima de 1700 °C y nunca conduce. ¿Qué tipo de sólido es?",
  "q3.met":"Un sólido brillante se puede estirar en alambre y conduce la electricidad en estado sólido. ¿Qué tipo de sólido es?",
  "s3a":"Mira el punto de fusión, la dureza y cuándo conduce",
  "q4":"¿Cuál se disuelve mejor en agua: {a} o {b}?",
  "a4":"{s}",
  "q5":"¿Pueden las moléculas de {s} formar puentes de hidrógeno entre sí?",
  "s5a":"Un puente de hidrógeno necesita un H unido a N, O o F y un par libre en el N, O o F de una molécula vecina",
  "s5y":"{s} tiene H unido a N u O: sí","s5n":"{s} no tiene H unido a N, O o F: no",
  "a5y":"Sí","a5n":"No (solo dipolo–dipolo o London)"
 },
 hi:{
   "sw.st.pond":"ठंडे दिन तालाब जम जाता है।","sw.st.grill":"गैस ग्रिल टंकी की प्रोपेन से चलती है।","sw.st.sanit":"हैंड सैनिटाइज़र ज़्यादातर एथेनॉल है, जो त्वचा पर जल्दी सूख जाता है।","sw.st.solids":"नमक, चीनी, रेत और ताँबा सभी ठोस हैं, पर ये बहुत अलग-अलग तापमान पर पिघलते हैं।","sw.st.dress":"सलाद ड्रेसिंग में तेल और पानी अलग-अलग परतों में रहते हैं। यहाँ हेक्सेन तेल की जगह है।","sw.pull.L":"केवल कमज़ोर \"लंडन\" खिंचाव (खिसकते इलेक्ट्रॉनों से)","sw.pull.D":"लंडन खिंचाव और थोड़े + और − सिरों (द्विध्रुवों) के बीच खिंचाव","sw.pull.H":"लंडन और द्विध्रुव खिंचाव के साथ मज़बूत <b>हाइड्रोजन आबंध</b>","sw.pull.I":"+ और − आयनों के बीच बहुत मज़बूत खिंचाव","sw.pull.M":"साझा इलेक्ट्रॉनों के सागर में बँधे धातु परमाणु","sw.pull.N":"असली आबंध जो हर परमाणु को एक विशाल जाल में जोड़ते हैं","sw.board":"बोर्ड पर <b>{nm}</b> ({f}) है।","sw.bpIdea":"कण एक-दूसरे को खींचते हैं। <b>खिंचाव जितना मज़बूत</b>, उन्हें छूटने के लिए उतना ज़्यादा गरम करना पड़ता है, इसलिए गलनांक और क्वथनांक उतने ऊँचे।","sw.hasBoil":"{Nm}: इसमें {pull} है। यह {mp} पर पिघलता है और {bp} पर उबलता है।","sw.hasBurn":"{Nm}: इसमें {pull} है। यह {mp} पर पिघलता है और उबलने से पहले ही टूट जाता (जल जाता) है।","sw.stS":"{T} पर यह <b>ठोस</b> है: अपने गलनांक से ठंडा।","sw.stG":"{T} पर यह <b>गैस</b> है: अपने क्वथनांक से गरम।","sw.stD":"{T} पर यह अपने गलनांक से आगे है, इसलिए यह <b>टूट जाता है</b>।","sw.stL":"{T} पर यह <b>द्रव</b> है: अपने गलनांक और क्वथनांक के बीच।","sw.ice":"हाइड्रोजन आबंध बर्फ़ को एक खुली बनावट में रखते हैं, इसलिए बर्फ़ तैरती है।","sw.tryBp":"करके देखो: तापमान स्लाइडर को गलनांक और क्वथनांक के पार ले जाओ।","sw.solidIdea":"ठोस चार तरह के होते हैं: <b>आण्विक</b> (कमज़ोर खिंचाव), <b>आयनिक</b> (+ और − आयन), <b>धात्विक</b> (साझा इलेक्ट्रॉनों में धातु परमाणु) और <b>जालक</b> (आबंधों का एक विशाल जाल)।","sw.solidLow":"{Nm} एक {ty} है, जिसमें {pull} है। इसलिए यह {mp} पर पिघलता है, काफ़ी कम।","sw.solidHigh":"{Nm} एक {ty} है, जिसमें {pull} है। इसलिए यह {mp} पर पिघलता है, बहुत ऊँचा।","sw.solidHighAn":"{Nm} एक {ty} है, जिसमें {pull} है। इसलिए यह {mp} पर पिघलता है, बहुत ऊँचा।","sw.condMet":"क्या यह बिजली चलाता है? हाँ, ठोस होने पर भी।","sw.condIon":"क्या यह बिजली चलाता है? केवल पिघलने या घुलने पर, जब इसके आयन चल सकते हैं।","sw.condNo":"क्या यह बिजली चलाता है? नहीं।","sw.trySolid":"करके देखो: ताँबा चुनो, फिर चीनी, और गलनांक की तुलना करो।","sw.solIdea":"<b>समान, समान को घोलता है</b>। पानी ध्रुवीय है (इसके अणुओं के सिरे थोड़े + और − होते हैं); हेक्सेन और तेल नहीं। ध्रुवीय, ध्रुवीय से मिलता है; अध्रुवीय, अध्रुवीय से।","sw.pol":"{Nm}: {pol}।","sw.solW":"यह खुद पानी है; हेक्सेन में यह <b>{h}</b>।","sw.solH":"पानी में यह <b>{w}</b>; यह खुद हेक्सेन है।","sw.solB":"पानी में यह <b>{w}</b>; हेक्सेन में यह <b>{h}</b>।","sw.oil":"तेल हेक्सेन जैसा है, इसलिए यह पानी में नहीं मिलता और परत बनकर तैरता है।","sw.trySol":"करके देखो: चीनी चुनो, फिर आयोडीन, और पानी व हेक्सेन के बीकर की तुलना करो।","sw.nm.0":"हीलियम","sw.nm.1":"मेथेन","sw.nm.2":"प्रोपेन","sw.nm.3":"हेक्सेन","sw.nm.4":"ब्रोमीन","sw.nm.5":"आयोडीन","sw.nm.6":"हाइड्रोजन क्लोराइड","sw.nm.7":"हाइड्रोजन सल्फ़ाइड","sw.nm.8":"डाइमेथिल ईथर","sw.nm.9":"अमोनिया","sw.nm.10":"एथेनॉल","sw.nm.11":"पानी","sw.nm.12":"चीनी","sw.nm.13":"खाने का नमक","sw.nm.14":"ताँबा","sw.nm.15":"क्वार्ट्ज़ रेत",
  "short":"लंडन < द्विध्रुव < हाइड्रोजन आबंध",
  "name":"अंतराअणुक बल और ठोसों के प्रकार",
  "fsub":"कणों के बीच प्रबल बल → उच्च गलनांक और क्वथनांक; ध्रुवीय ध्रुवीय को घोलता है, अध्रुवीय अध्रुवीय को",
  "idea":"अणु अंतराअणुक बलों से एक-दूसरे को आकर्षित करते हैं: लंडन (परिक्षेपण) बल हर पदार्थ में, जो इलेक्ट्रॉनों की संख्या के साथ बढ़ते हैं; ध्रुवीय अणुओं के बीच द्विध्रुव–द्विध्रुव बल; और हाइड्रोजन आबंध जब H, N, O या F से जुड़ा हो। प्रबल बल यानी उच्च गलनांक और क्वथनांक। आयनिक, धात्विक और सहसंयोजक जालक ठोस असली आबंधों से बँधे होते हैं, इसलिए बहुत ऊँचे ताप पर पिघलते हैं। समान समान को घोलता है।",
  "p.m":"तुलना","p.s":"पदार्थ","p.T":"ताप",
  "mode0":"क्वथनांक","mode1":"ठोसों के प्रकार","mode2":"घुलना",
  "ex.pond":"🧊 जमे तालाब पर बर्फ़","ex.grill":"🔥 प्रोपेन गैस ग्रिल","ex.sanit":"🧴 हैंड सैनिटाइज़र (अस्पताल)","ex.solids":"🧱 नमक, चीनी, रेत और ताँबा","ex.dress":"🥗 सलाद ड्रेसिंग: तेल और पानी",
  "v.imf":"कणों के बीच बल","v.mp":"गलनांक","v.bp":"क्वथनांक","v.st":"{T} °C पर अवस्था","v.ty":"ठोस का प्रकार","v.w":"पानी में","v.h":"हेक्सेन (अध्रुवीय) में",
  "imf.L":"केवल लंडन (परिक्षेपण) बल","imf.D":"लंडन + द्विध्रुव–द्विध्रुव बल","imf.H":"लंडन + द्विध्रुव–द्विध्रुव + हाइड्रोजन आबंध","imf.I":"+ और − आयनों के बीच आयनिक आबंध","imf.M":"धात्विक आबंधन (इलेक्ट्रॉन सागर में धनायन)","imf.N":"विशाल जालक में सहसंयोजक आबंध",
  "st.s":"ठोस","st.l":"द्रव","st.g":"गैस","st.d":"उबलने से पहले विघटित होता है",
  "ty.mol":"आण्विक ठोस","ty.ion":"आयनिक ठोस","ty.net":"सहसंयोजक जालक ठोस","ty.met":"धात्विक ठोस",
  "pt.mol":"दुर्बल बलों से बँधे अणु","pt.ion":"जालक में + और − आयन","pt.net":"सहसंयोजक आबंधों से जुड़े परमाणु","pt.met":"इलेक्ट्रॉन सागर में धनायन",
  "cs.mol":"चालन नहीं करता","cs.ion":"केवल पिघलने या घुलने पर चालन","cs.net":"चालन नहीं करता (ग्रेफ़ाइट करता है)","cs.met":"ठोस अवस्था में चालन करता है",
  "ex.mol":"बर्फ़, चीनी, आयोडीन","ex.ion":"खाने का नमक","ex.net":"क्वार्ट्ज़ रेत, हीरा","ex.met":"ताँबे का तार",
  "cond.no":"नहीं","cond.ion":"केवल पिघलने या घुलने पर","cond.met":"हाँ, ठोस में भी",
  "so.y":"घुल जाता है","so.n":"नहीं घुलता","so.s":"थोड़ा घुलता है","so.m":"किसी भी मात्रा में मिल जाता है","so.o":"(यही विलायक है)",
  "pol.L":"अध्रुवीय","pol.D":"ध्रुवीय","pol.H":"ध्रुवीय, हाइड्रोजन आबंध बनाता है","pol.I":"आयनिक","pol.M":"एक धातु","pol.N":"एक विशाल सहसंयोजक जालक",
  "k.L":"केवल लंडन","k.D":"+ द्विध्रुव","k.H":"+ हाइड्रोजन आबंध",
  "b1":"{s}: {imf}।","b2":"इसलिए यह {mp} पर पिघलता और {bp} पर उबलता है; {T} °C पर यह {st} है।",
  "b3":"पूछिए: H₂S, H₂O से भारी है, फिर भी पानी लगभग 160 °C अधिक पर क्यों उबलता है? (हाइड्रोजन आबंध।)",
  "b4":"लंडन बल इलेक्ट्रॉनों की संख्या के साथ बढ़ते हैं: He < CH₄ < C₃H₈ < C₆H₁₄ < Br₂ < I₂। समान आकार के अणुओं में: हाइड्रोजन आबंध > द्विध्रुव–द्विध्रुव > केवल लंडन।",
  "d1":"{s} एक {ty} है: {imf}।","d2":"यह {mp} पर पिघलता है। क्या यह विद्युत का चालन करता है? {cond}।",
  "d3":"पूछिए: नमक पिघलने या घुलने पर चालन क्यों करता है, पर ठोस क्रिस्टल के रूप में नहीं? (आयनों को चलने के लिए मुक्त होना चाहिए।)",
  "d4":"आण्विक ठोस को पिघलाने के लिए केवल दुर्बल बल तोड़ने होते हैं; आयनिक, धात्विक या जालक ठोस के लिए प्रबल आबंध तोड़ने पड़ते हैं, इसलिए वे सैकड़ों डिग्री ऊपर पिघलते हैं।",
  "u1":"{s} {pol} है: पानी में यह {w}; हेक्सेन में {h}।",
  "u2":"समान समान को घोलता है: ध्रुवीय और आयनिक पदार्थ ध्रुवीय पानी में घुलते हैं; अध्रुवीय पदार्थ हेक्सेन या तेल जैसे अध्रुवीय विलायकों में।",
  "u3":"पूछिए: ड्रेसिंग में तेल और सिरका अलग क्यों हो जाते हैं, और सरसों या साबुन उन्हें मिलाने में क्यों मदद करते हैं?",
  "u4":"आयोडीन हेक्सेन में बैंगनी दिखता है पर पानी में मुश्किल से घुलता है; चीनी पानी में घुलती है क्योंकि उसके कई –OH समूह पानी से हाइड्रोजन आबंध बनाते हैं।",
  "x.pond":"बर्फ़ तैरती है: हाइड्रोजन आबंध पानी के अणुओं को खुले जालक में रखते हैं, इसलिए बर्फ़ पानी से कम घनी है और तालाब ऊपर से जमते हैं।",
  "x.grill":"प्रोपेन में केवल लंडन बल हैं, इसलिए यह −42 °C पर उबलता है: इसे दाब में द्रव के रूप में रखा जाता है और यह गैस बनकर निकलता है।",
  "x.sanit":"एथेनॉल पानी से कमज़ोर हाइड्रोजन आबंध बनाता है, इसलिए जल्दी वाष्पित होता है और हाथों को ठंडा करता है।",
  "x.solids":"क्वार्ट्ज़ का दाना (जालक) और ताँबे का तार (धात्विक) 1000 °C से अधिक पर पिघलते हैं; चीनी (आण्विक) चूल्हे पर पिघल जाती है।",
  "x.dress":"तेल के अणु लंबी अध्रुवीय शृंखलाएँ हैं, हेक्सेन जैसे: पानी के अणु आपस में चिपकते हैं, इसलिए तेल ऊपर परत बनाकर तैरता है।",
  "c.bp":"क्वथनांक (°C)","c.w":"पानी (ध्रुवीय)","c.h":"हेक्सेन (अध्रुवीय)",
  "c.sum":"{s}: गलनांक {mp} °C, क्वथनांक {bp} °C · {T} °C पर: {st}",
  "q1b":"बोर्ड पर: {T} °C पर {s}। इसके कणों के बीच कौन-से बल हैं, और यह ठोस, द्रव या गैस है?",
  "s1b":"गलनांक {mp}, क्वथनांक {bp}; {T} °C से तुलना कीजिए",
  "q1d":"बोर्ड पर: {s}। यह किस प्रकार का ठोस है, और क्या यह विद्युत का चालन करता है?",
  "s1d":"गलनांक {mp}",
  "q1u":"बोर्ड पर: {s} पानी में अधिक घुलता है या हेक्सेन में? समझाइए।",
  "a1u":"पानी: {w}; हेक्सेन: {h}",
  "q2":"क्वथनांक के क्रम में लगाइए, सबसे कम पहले: {a}, {b}, {c}।",
  "q3.ion":"एक सफ़ेद ठोस 801 °C पर पिघलता है, ठोस में चालन नहीं करता पर पिघलने पर करता है। यह किस प्रकार का ठोस है?",
  "q3.mol":"एक नरम बैंगनी ठोस 114 °C पर पिघलता है और पिघलने पर भी चालन नहीं करता। यह किस प्रकार का ठोस है?",
  "q3.net":"एक बहुत कठोर ठोस 1700 °C से ऊपर पिघलता है और कभी चालन नहीं करता। यह किस प्रकार का ठोस है?",
  "q3.met":"एक चमकीला ठोस तार में खींचा जा सकता है और ठोस में विद्युत का चालन करता है। यह किस प्रकार का ठोस है?",
  "s3a":"गलनांक, कठोरता और कब चालन करता है, यह देखिए",
  "q4":"पानी में कौन अधिक घुलता है: {a} या {b}?",
  "a4":"{s}",
  "q5":"क्या {s} के अणु आपस में हाइड्रोजन आबंध बना सकते हैं?",
  "s5a":"हाइड्रोजन आबंध के लिए N, O या F से जुड़ा H और पड़ोसी अणु के N, O या F पर एकाकी युग्म चाहिए",
  "s5y":"{s} में H, N या O से जुड़ा है: हाँ","s5n":"{s} में H, N, O या F से नहीं जुड़ा: नहीं",
  "a5y":"हाँ","a5n":"नहीं (केवल द्विध्रुव–द्विध्रुव या लंडन बल)"
 },
 te:{
   "sw.st.pond":"చల్లని రోజున చెరువు గడ్డకడుతుంది.","sw.st.grill":"గ్యాస్ గ్రిల్ ట్యాంక్‌లోని ప్రొపేన్‌తో నడుస్తుంది.","sw.st.sanit":"హ్యాండ్ శానిటైజర్ ఎక్కువగా ఇథనాల్, అది చర్మంపై వేగంగా ఆరిపోతుంది.","sw.st.solids":"ఉప్పు, చక్కెర, ఇసుక, రాగి అన్నీ ఘనపదార్థాలే, కానీ అవి చాలా వేర్వేరు ఉష్ణోగ్రతల వద్ద కరుగుతాయి.","sw.st.dress":"సలాడ్ డ్రెస్సింగ్‌లో నూనె, నీరు వేర్వేరు పొరలుగా ఉంటాయి. ఇక్కడ నూనెకు బదులు హెక్సేన్.","sw.pull.L":"బలహీనమైన \"లండన్\" ఆకర్షణలు మాత్రమే (కదిలే ఎలక్ట్రాన్ల వల్ల)","sw.pull.D":"లండన్ ఆకర్షణలు, కొద్దిగా + మరియు − కొనల (ద్విధ్రువాల) మధ్య ఆకర్షణలు","sw.pull.H":"లండన్, ద్విధ్రువ ఆకర్షణలతో పాటు బలమైన <b>హైడ్రోజన్ బంధాలు</b>","sw.pull.I":"+, − అయాన్ల మధ్య చాలా బలమైన ఆకర్షణలు","sw.pull.M":"పంచుకున్న ఎలక్ట్రాన్ల సముద్రంలో పట్టి ఉంచిన లోహ పరమాణువులు","sw.pull.N":"ప్రతి పరమాణువును ఒక పెద్ద జాలంగా కలిపే నిజమైన బంధాలు","sw.board":"బోర్డు <b>{nm}</b> ({f}) చూపిస్తోంది.","sw.bpIdea":"కణాలు ఒకదాన్నొకటి ఆకర్షిస్తాయి. <b>ఆకర్షణ ఎంత బలంగా ఉంటే</b>, అవి విడిపోవడానికి అంత ఎక్కువ వేడి కావాలి, కాబట్టి ద్రవీభవన, బాష్పీభవన స్థానాలు అంత ఎక్కువ.","sw.hasBoil":"{Nm}: ఇందులో {pull} ఉంటాయి. ఇది {mp} వద్ద కరుగుతుంది, {bp} వద్ద మరుగుతుంది.","sw.hasBurn":"{Nm}: ఇందులో {pull} ఉంటాయి. ఇది {mp} వద్ద కరుగుతుంది, మరిగే ముందే విచ్ఛిన్నమవుతుంది (కాలిపోతుంది).","sw.stS":"{T} వద్ద ఇది <b>ఘనం</b>: దాని ద్రవీభవన స్థానం కంటే చల్లగా.","sw.stG":"{T} వద్ద ఇది <b>వాయువు</b>: దాని బాష్పీభవన స్థానం కంటే వేడిగా.","sw.stD":"{T} వద్ద ఇది దాని ద్రవీభవన స్థానాన్ని దాటింది, కాబట్టి ఇది <b>విచ్ఛిన్నమవుతుంది</b>.","sw.stL":"{T} వద్ద ఇది <b>ద్రవం</b>: దాని ద్రవీభవన, బాష్పీభవన స్థానాల మధ్య.","sw.ice":"హైడ్రోజన్ బంధాలు మంచును ఖాళీలున్న అమరికలో ఉంచుతాయి, కాబట్టి మంచు తేలుతుంది.","sw.tryBp":"ప్రయత్నించు: ఉష్ణోగ్రత స్లైడర్‌ను ద్రవీభవన, బాష్పీభవన స్థానాలను దాటించు.","sw.solidIdea":"ఘనపదార్థాలు నాలుగు రకాలు: <b>అణు</b> (బలహీన ఆకర్షణలు), <b>అయానిక</b> (+, − అయాన్లు), <b>లోహ</b> (పంచుకున్న ఎలక్ట్రాన్లలో లోహ పరమాణువులు), <b>జాలక</b> (బంధాల ఒక పెద్ద వల).","sw.solidLow":"{Nm} ఒక {ty}, ఇందులో {pull} ఉంటాయి. కాబట్టి ఇది {mp} వద్ద కరుగుతుంది, చాలా తక్కువ.","sw.solidHigh":"{Nm} ఒక {ty}, ఇందులో {pull} ఉంటాయి. కాబట్టి ఇది {mp} వద్ద కరుగుతుంది, చాలా ఎక్కువ.","sw.solidHighAn":"{Nm} ఒక {ty}, ఇందులో {pull} ఉంటాయి. కాబట్టి ఇది {mp} వద్ద కరుగుతుంది, చాలా ఎక్కువ.","sw.condMet":"ఇది విద్యుత్తును ప్రవహింపజేస్తుందా? అవును, ఘనంగా ఉన్నప్పుడు కూడా.","sw.condIon":"ఇది విద్యుత్తును ప్రవహింపజేస్తుందా? కరిగినప్పుడు లేదా ద్రావణంలో ఉన్నప్పుడు మాత్రమే, అప్పుడు దాని అయాన్లు కదలగలవు.","sw.condNo":"ఇది విద్యుత్తును ప్రవహింపజేస్తుందా? లేదు.","sw.trySolid":"ప్రయత్నించు: రాగి ఎంచుకో, తర్వాత చక్కెర, ద్రవీభవన స్థానాలను పోల్చు.","sw.solIdea":"<b>సజాతీయం సజాతీయాన్ని కరిగిస్తుంది</b>. నీరు ధ్రువం (దాని అణువులకు కొద్దిగా + మరియు − కొనలు ఉంటాయి); హెక్సేన్, నూనె కావు. ధ్రువం ధ్రువంతో కలుస్తుంది, అధ్రువం అధ్రువంతో.","sw.pol":"{Nm}: {pol}.","sw.solW":"ఇది నీరే; హెక్సేన్‌లో ఇది <b>{h}</b>.","sw.solH":"నీటిలో ఇది <b>{w}</b>; ఇది హెక్సేనే.","sw.solB":"నీటిలో ఇది <b>{w}</b>; హెక్సేన్‌లో ఇది <b>{h}</b>.","sw.oil":"నూనె హెక్సేన్ లాంటిది, కాబట్టి అది నీటితో కలవదు, పొరగా తేలుతుంది.","sw.trySol":"ప్రయత్నించు: చక్కెర ఎంచుకో, తర్వాత అయోడిన్, నీటి, హెక్సేన్ బీకర్లను పోల్చు.","sw.nm.0":"హీలియం","sw.nm.1":"మీథేన్","sw.nm.2":"ప్రొపేన్","sw.nm.3":"హెక్సేన్","sw.nm.4":"బ్రోమిన్","sw.nm.5":"అయోడిన్","sw.nm.6":"హైడ్రోజన్ క్లోరైడ్","sw.nm.7":"హైడ్రోజన్ సల్ఫైడ్","sw.nm.8":"డైమిథైల్ ఈథర్","sw.nm.9":"అమ్మోనియా","sw.nm.10":"ఇథనాల్","sw.nm.11":"నీరు","sw.nm.12":"చక్కెర","sw.nm.13":"ఉప్పు","sw.nm.14":"రాగి","sw.nm.15":"క్వార్ట్జ్ ఇసుక",
  "short":"లండన్ < ద్విధ్రువ < హైడ్రోజన్ బంధం",
  "name":"అంతర అణు బలాలు, ఘన పదార్థాల రకాలు",
  "fsub":"కణాల మధ్య బలమైన బలాలు → ఎక్కువ ద్రవీభవన, బాష్పీభవన స్థానాలు; ధ్రువ పదార్థం ధ్రువ ద్రావణిలో, అధ్రువం అధ్రువంలో కరుగుతుంది",
  "idea":"అణువులు అంతర అణు బలాలతో ఒకదాన్నొకటి ఆకర్షిస్తాయి: లండన్ (విక్షేపణ) బలాలు ప్రతి పదార్థంలో ఉంటాయి, ఎలక్ట్రాన్ల సంఖ్యతో పెరుగుతాయి; ధ్రువ అణువుల మధ్య ద్విధ్రువ–ద్విధ్రువ బలాలు; H అనేది N, O లేదా F తో బంధించి ఉంటే హైడ్రోజన్ బంధాలు. బలమైన బలాలు అంటే ఎక్కువ ద్రవీభవన, బాష్పీభవన స్థానాలు. అయానిక, లోహ, సహసంయోజక జాలక ఘనాలు నిజమైన బంధాలతో ఉంటాయి, కాబట్టి చాలా ఎక్కువ ఉష్ణోగ్రత వద్ద కరుగుతాయి. సారూప్యమైనది సారూప్యమైనదాన్ని కరిగిస్తుంది.",
  "p.m":"పోలిక","p.s":"పదార్థం","p.T":"ఉష్ణోగ్రత",
  "mode0":"బాష్పీభవన స్థానాలు","mode1":"ఘనాల రకాలు","mode2":"కరగడం",
  "ex.pond":"🧊 గడ్డకట్టిన చెరువుపై మంచు","ex.grill":"🔥 ప్రొపేన్ గ్యాస్ గ్రిల్","ex.sanit":"🧴 హ్యాండ్ శానిటైజర్ (ఆసుపత్రి)","ex.solids":"🧱 ఉప్పు, చక్కెర, ఇసుక, రాగి","ex.dress":"🥗 సలాడ్ డ్రెస్సింగ్: నూనె, నీరు",
  "v.imf":"కణాల మధ్య బలాలు","v.mp":"ద్రవీభవన స్థానం","v.bp":"బాష్పీభవన స్థానం","v.st":"{T} °C వద్ద స్థితి","v.ty":"ఘనం రకం","v.w":"నీటిలో","v.h":"హెక్సేన్ (అధ్రువ) లో",
  "imf.L":"లండన్ (విక్షేపణ) బలాలు మాత్రమే","imf.D":"లండన్ + ద్విధ్రువ–ద్విధ్రువ బలాలు","imf.H":"లండన్ + ద్విధ్రువ–ద్విధ్రువ + హైడ్రోజన్ బంధాలు","imf.I":"+, − అయాన్ల మధ్య అయానిక బంధాలు","imf.M":"లోహ బంధం (ఎలక్ట్రాన్ సముద్రంలో కాటయాన్లు)","imf.N":"పెద్ద జాలకంలో సహసంయోజక బంధాలు",
  "st.s":"ఘనం","st.l":"ద్రవం","st.g":"వాయువు","st.d":"మరగకముందే విఘటనం చెందుతుంది",
  "ty.mol":"అణు ఘనం","ty.ion":"అయానిక ఘనం","ty.net":"సహసంయోజక జాలక ఘనం","ty.met":"లోహ ఘనం",
  "pt.mol":"బలహీన బలాలతో అణువులు","pt.ion":"జాలకంలో +, − అయాన్లు","pt.net":"సహసంయోజక బంధాలతో పరమాణువులు","pt.met":"ఎలక్ట్రాన్ సముద్రంలో కాటయాన్లు",
  "cs.mol":"విద్యుత్ ప్రవహించదు","cs.ion":"కరిగినప్పుడు లేదా ద్రావణంలోనే","cs.net":"ప్రవహించదు (గ్రాఫైట్ మినహా)","cs.met":"ఘనంగానే విద్యుత్ ప్రవహిస్తుంది",
  "ex.mol":"మంచు, చక్కెర, అయోడిన్","ex.ion":"ఉప్పు","ex.net":"క్వార్ట్జ్ ఇసుక, వజ్రం","ex.met":"రాగి తీగ",
  "cond.no":"లేదు","cond.ion":"కరిగినప్పుడు లేదా ద్రావణంలో మాత్రమే","cond.met":"అవును, ఘనంగా కూడా",
  "so.y":"కరుగుతుంది","so.n":"కరగదు","so.s":"కొద్దిగా కరుగుతుంది","so.m":"ఏ పరిమాణంలోనైనా కలుస్తుంది","so.o":"(ఇదే ద్రావణి)",
  "pol.L":"అధ్రువం","pol.D":"ధ్రువం","pol.H":"ధ్రువం, హైడ్రోజన్ బంధాలు ఏర్పరుస్తుంది","pol.I":"అయానికం","pol.M":"ఒక లోహం","pol.N":"పెద్ద సహసంయోజక జాలకం",
  "k.L":"లండన్ మాత్రమే","k.D":"+ ద్విధ్రువ","k.H":"+ హైడ్రోజన్ బంధం",
  "b1":"{s}: {imf}.","b2":"కాబట్టి ఇది {mp} వద్ద కరుగుతుంది, {bp} వద్ద మరుగుతుంది; {T} °C వద్ద ఇది {st}.",
  "b3":"అడగండి: H₂S, H₂O కంటే బరువైనది; అయినా నీరు సుమారు 160 °C ఎక్కువ వద్ద ఎందుకు మరుగుతుంది? (హైడ్రోజన్ బంధాలు.)",
  "b4":"లండన్ బలాలు ఎలక్ట్రాన్ల సంఖ్యతో పెరుగుతాయి: He < CH₄ < C₃H₈ < C₆H₁₄ < Br₂ < I₂. ఒకే పరిమాణ అణువులలో: హైడ్రోజన్ బంధాలు > ద్విధ్రువ–ద్విధ్రువ > లండన్ మాత్రమే.",
  "d1":"{s} ఒక {ty}: {imf}.","d2":"ఇది {mp} వద్ద కరుగుతుంది. విద్యుత్ ప్రవహిస్తుందా? {cond}.",
  "d3":"అడగండి: ఉప్పు కరిగినప్పుడు లేదా ద్రావణంలో విద్యుత్ ఎందుకు ప్రవహింపజేస్తుంది, ఘన స్ఫటికంగా ఎందుకు కాదు? (అయాన్లు కదలగలగాలి.)",
  "d4":"అణు ఘనాన్ని కరిగించడానికి బలహీన బలాలను అధిగమిస్తే చాలు; అయానిక, లోహ, జాలక ఘనాలకు బలమైన బంధాలను తెంపాలి, కాబట్టి అవి వందల డిగ్రీలు ఎక్కువ వద్ద కరుగుతాయి.",
  "u1":"{s} {pol}: నీటిలో {w}; హెక్సేన్‌లో {h}.",
  "u2":"సారూప్యమైనది సారూప్యమైనదాన్ని కరిగిస్తుంది: ధ్రువ, అయానిక పదార్థాలు ధ్రువ నీటిలో కరుగుతాయి; అధ్రువ పదార్థాలు హెక్సేన్ లేదా నూనె వంటి అధ్రువ ద్రావణుల్లో కరుగుతాయి.",
  "u3":"అడగండి: డ్రెస్సింగ్‌లో నూనె, వెనిగర్ ఎందుకు విడిపోతాయి, ఆవాలు లేదా సబ్బు వాటిని కలపడానికి ఎందుకు సహాయపడతాయి?",
  "u4":"అయోడిన్ హెక్సేన్‌లో ఊదా రంగులో ఉంటుంది కానీ నీటిలో అరుదుగా కరుగుతుంది; చక్కెరలోని అనేక –OH సమూహాలు నీటితో హైడ్రోజన్ బంధాలు ఏర్పరచడం వల్ల అది నీటిలో కరుగుతుంది.",
  "x.pond":"మంచు తేలుతుంది: హైడ్రోజన్ బంధాలు నీటి అణువులను విశాల జాలకంలో ఉంచుతాయి, కాబట్టి మంచు నీటికంటే తక్కువ సాంద్రత కలది, చెరువులు పై నుండి గడ్డకడతాయి.",
  "x.grill":"ప్రొపేన్‌లో లండన్ బలాలు మాత్రమే ఉంటాయి, కాబట్టి అది −42 °C వద్ద మరుగుతుంది: పీడనంలో ద్రవంగా నిల్వ చేసి, వాయువుగా బయటకు వస్తుంది.",
  "x.sanit":"ఇథనాల్ నీటికంటే బలహీన హైడ్రోజన్ బంధాలు ఏర్పరుస్తుంది, కాబట్టి త్వరగా ఆవిరై చేతులను చల్లబరుస్తుంది.",
  "x.solids":"క్వార్ట్జ్ రేణువు (జాలకం), రాగి తీగ (లోహం) కరగడానికి 1000 °C కంటే ఎక్కువ కావాలి; చక్కెర (అణు ఘనం) పొయ్యిపై కరుగుతుంది.",
  "x.dress":"నూనె అణువులు హెక్సేన్ లాంటి పొడవైన అధ్రువ గొలుసులు: నీటి అణువులు ఒకదానికొకటి అంటుకుంటాయి, కాబట్టి నూనె పైన పొరగా తేలుతుంది.",
  "c.bp":"బాష్పీభవన స్థానాలు (°C)","c.w":"నీరు (ధ్రువ)","c.h":"హెక్సేన్ (అధ్రువ)",
  "c.sum":"{s}: ద్రవీభవనం {mp} °C, బాష్పీభవనం {bp} °C · {T} °C వద్ద: {st}",
  "q1b":"బోర్డుపై: {T} °C వద్ద {s}. దాని కణాల మధ్య ఏ బలాలు పనిచేస్తాయి, అది ఘనమా, ద్రవమా, వాయువా?",
  "s1b":"ద్రవీభవన స్థానం {mp}, బాష్పీభవన స్థానం {bp}; {T} °C తో పోల్చండి",
  "q1d":"బోర్డుపై: {s}. ఇది ఏ రకమైన ఘనం, విద్యుత్ ప్రవహింపజేస్తుందా?",
  "s1d":"ద్రవీభవన స్థానం {mp}",
  "q1u":"బోర్డుపై: {s} నీటిలో ఎక్కువ కరుగుతుందా, హెక్సేన్‌లోనా? వివరించండి.",
  "a1u":"నీరు: {w}; హెక్సేన్: {h}",
  "q2":"బాష్పీభవన స్థానం ప్రకారం అమర్చండి, తక్కువది ముందు: {a}, {b}, {c}.",
  "q3.ion":"ఒక తెల్లని ఘనం 801 °C వద్ద కరుగుతుంది, ఘనంగా విద్యుత్ ప్రవహించదు కానీ కరిగినప్పుడు ప్రవహిస్తుంది. ఇది ఏ రకమైన ఘనం?",
  "q3.mol":"ఒక మెత్తని ఊదా ఘనం 114 °C వద్ద కరుగుతుంది, కరిగినా విద్యుత్ ప్రవహించదు. ఇది ఏ రకమైన ఘనం?",
  "q3.net":"చాలా గట్టి ఘనం 1700 °C పైన కరుగుతుంది, ఎప్పుడూ విద్యుత్ ప్రవహించదు. ఇది ఏ రకమైన ఘనం?",
  "q3.met":"మెరిసే ఘనాన్ని తీగగా సాగదీయవచ్చు, ఘనంగానే విద్యుత్ ప్రవహిస్తుంది. ఇది ఏ రకమైన ఘనం?",
  "s3a":"ద్రవీభవన స్థానం, గట్టిదనం, ఎప్పుడు విద్యుత్ ప్రవహిస్తుందో చూడండి",
  "q4":"నీటిలో ఏది ఎక్కువ కరుగుతుంది: {a} లేదా {b}?",
  "a4":"{s}",
  "q5":"{s} అణువులు ఒకదానితో ఒకటి హైడ్రోజన్ బంధాలు ఏర్పరచగలవా?",
  "s5a":"హైడ్రోజన్ బంధానికి N, O లేదా F తో బంధించిన H, పక్క అణువులోని N, O లేదా F పై ఒంటరి జత కావాలి",
  "s5y":"{s} లో H, N లేదా O తో బంధించి ఉంది: అవును","s5n":"{s} లో H, N, O లేదా F తో బంధించి లేదు: లేదు",
  "a5y":"అవును","a5n":"లేదు (ద్విధ్రువ–ద్విధ్రువ లేదా లండన్ బలాలు మాత్రమే)"
 },
 ta:{
   "sw.st.pond":"குளிர்ந்த நாளில் ஒரு குளம் உறைகிறது.","sw.st.grill":"ஒரு எரிவாயு கிரில் தொட்டியிலுள்ள புரொப்பேனில் இயங்குகிறது.","sw.st.sanit":"கை சுத்திகரிப்பான் பெரும்பாலும் எத்தனால், அது தோலில் விரைவாக உலர்கிறது.","sw.st.solids":"உப்பு, சர்க்கரை, மணல், தாமிரம் எல்லாம் திண்மங்கள், ஆனால் அவை மிக வேறுபட்ட வெப்பநிலைகளில் உருகுகின்றன.","sw.st.dress":"சாலட் டிரெஸ்ஸிங்கில் எண்ணெயும் நீரும் தனித்தனி அடுக்குகளாக இருக்கின்றன. இங்கு எண்ணெய்க்குப் பதில் ஹெக்சேன்.","sw.pull.L":"வலுவற்ற \"லண்டன்\" ஈர்ப்புகள் மட்டும் (நகரும் எலக்ட்ரான்களால்)","sw.pull.D":"லண்டன் ஈர்ப்புகளும், சற்று + மற்றும் − முனைகளுக்கு (இருமுனைகளுக்கு) இடையிலான ஈர்ப்புகளும்","sw.pull.H":"லண்டன், இருமுனை ஈர்ப்புகளுடன் வலுவான <b>ஹைட்ரஜன் பிணைப்புகள்</b>","sw.pull.I":"+, − அயனிகளுக்கு இடையே மிக வலுவான ஈர்ப்புகள்","sw.pull.M":"பகிரப்பட்ட எலக்ட்ரான் கடலில் பிடிக்கப்பட்ட உலோக அணுக்கள்","sw.pull.N":"ஒவ்வொரு அணுவையும் ஒரு பெரிய வலையாக இணைக்கும் உண்மையான பிணைப்புகள்","sw.board":"பலகையில் <b>{nm}</b> ({f}) உள்ளது.","sw.bpIdea":"துகள்கள் ஒன்றையொன்று ஈர்க்கின்றன. <b>ஈர்ப்பு எவ்வளவு வலுவோ</b>, அவை விடுபட அவ்வளவு அதிகம் சூடாக்க வேண்டும், எனவே உருகுநிலையும் கொதிநிலையும் அவ்வளவு உயர்வு.","sw.hasBoil":"{Nm}: இதில் {pull} உள்ளன. இது {mp} இல் உருகுகிறது, {bp} இல் கொதிக்கிறது.","sw.hasBurn":"{Nm}: இதில் {pull} உள்ளன. இது {mp} இல் உருகுகிறது, கொதிப்பதற்கு முன்பே சிதைகிறது (எரிகிறது).","sw.stS":"{T} இல் இது <b>திண்மம்</b>: அதன் உருகுநிலையைவிடக் குளிர்ச்சி.","sw.stG":"{T} இல் இது <b>வாயு</b>: அதன் கொதிநிலையைவிடச் சூடு.","sw.stD":"{T} இல் இது அதன் உருகுநிலையைக் கடந்துவிட்டது, எனவே இது <b>சிதைகிறது</b>.","sw.stL":"{T} இல் இது <b>திரவம்</b>: அதன் உருகுநிலைக்கும் கொதிநிலைக்கும் இடையே.","sw.ice":"ஹைட்ரஜன் பிணைப்புகள் பனிக்கட்டியை இடைவெளியுள்ள அமைப்பில் வைக்கின்றன, எனவே பனிக்கட்டி மிதக்கிறது.","sw.tryBp":"முயன்று பார்: வெப்பநிலை நகர்த்தியை உருகுநிலை, கொதிநிலைகளைத் தாண்டி நகர்த்து.","sw.solidIdea":"திண்மங்கள் நான்கு வகை: <b>மூலக்கூறு</b> (வலுவற்ற ஈர்ப்புகள்), <b>அயனி</b> (+, − அயனிகள்), <b>உலோக</b> (பகிரப்பட்ட எலக்ட்ரான்களில் உலோக அணுக்கள்), <b>வலையமைப்பு</b> (பிணைப்புகளின் ஒரு பெரிய வலை).","sw.solidLow":"{Nm} ஒரு {ty}, இதில் {pull} உள்ளன. எனவே இது {mp} இல் உருகுகிறது, மிகக் குறைவு.","sw.solidHigh":"{Nm} ஒரு {ty}, இதில் {pull} உள்ளன. எனவே இது {mp} இல் உருகுகிறது, மிக அதிகம்.","sw.solidHighAn":"{Nm} ஒரு {ty}, இதில் {pull} உள்ளன. எனவே இது {mp} இல் உருகுகிறது, மிக அதிகம்.","sw.condMet":"இது மின்சாரத்தைக் கடத்துமா? ஆம், திண்மமாக இருக்கும்போதும்.","sw.condIon":"இது மின்சாரத்தைக் கடத்துமா? உருகிய அல்லது கரைந்த நிலையில் மட்டும், அப்போது அதன் அயனிகள் நகர முடியும்.","sw.condNo":"இது மின்சாரத்தைக் கடத்துமா? இல்லை.","sw.trySolid":"முயன்று பார்: தாமிரத்தைத் தேர்ந்தெடு, பிறகு சர்க்கரை, உருகுநிலைகளை ஒப்பிடு.","sw.solIdea":"<b>ஒத்தது ஒத்ததைக் கரைக்கும்</b>. நீர் முனைவுள்ளது (அதன் மூலக்கூறுகளுக்குச் சற்று + மற்றும் − முனைகள் உண்டு); ஹெக்சேனும் எண்ணெயும் அப்படி இல்லை. முனைவுள்ளது முனைவுள்ளதுடன், முனைவற்றது முனைவற்றதுடன் கலக்கும்.","sw.pol":"{Nm}: {pol}.","sw.solW":"இதுவே நீர்; ஹெக்சேனில் இது <b>{h}</b>.","sw.solH":"நீரில் இது <b>{w}</b>; இதுவே ஹெக்சேன்.","sw.solB":"நீரில் இது <b>{w}</b>; ஹெக்சேனில் இது <b>{h}</b>.","sw.oil":"எண்ணெய் ஹெக்சேன் போன்றது, எனவே அது நீருடன் கலக்காமல் ஒரு அடுக்காக மிதக்கிறது.","sw.trySol":"முயன்று பார்: சர்க்கரையைத் தேர்ந்தெடு, பிறகு அயோடின், நீர், ஹெக்சேன் குடுவைகளை ஒப்பிடு.","sw.nm.0":"ஹீலியம்","sw.nm.1":"மீத்தேன்","sw.nm.2":"புரொப்பேன்","sw.nm.3":"ஹெக்சேன்","sw.nm.4":"புரோமின்","sw.nm.5":"அயோடின்","sw.nm.6":"ஹைட்ரஜன் குளோரைடு","sw.nm.7":"ஹைட்ரஜன் சல்பைடு","sw.nm.8":"டைமெத்தில் ஈதர்","sw.nm.9":"அம்மோனியா","sw.nm.10":"எத்தனால்","sw.nm.11":"நீர்","sw.nm.12":"சர்க்கரை","sw.nm.13":"சமையல் உப்பு","sw.nm.14":"தாமிரம்","sw.nm.15":"குவார்ட்ஸ் மணல்",
  "short":"லண்டன் < இருமுனை < ஹைட்ரஜன் பிணைப்பு",
  "name":"மூலக்கூறிடை விசைகள் மற்றும் திண்மங்களின் வகைகள்",
  "fsub":"துகள்களுக்கிடையே வலுவான விசைகள் → அதிக உருகுநிலை, கொதிநிலை; முனைவுள்ளது முனைவுள்ளதில், முனைவற்றது முனைவற்றதில் கரையும்",
  "idea":"மூலக்கூறுகள் மூலக்கூறிடை விசைகளால் ஒன்றையொன்று ஈர்க்கின்றன: லண்டன் (சிதறல்) விசைகள் எல்லாப் பொருள்களிலும் உண்டு, எலக்ட்ரான்களின் எண்ணிக்கையுடன் கூடுகின்றன; முனைவுள்ள மூலக்கூறுகளுக்கு இடையே இருமுனை–இருமுனை விசைகள்; H ஆனது N, O அல்லது F உடன் பிணைந்திருந்தால் ஹைட்ரஜன் பிணைப்புகள். வலுவான விசைகள் என்றால் அதிக உருகுநிலை, கொதிநிலை. அயனி, உலோக, சகப்பிணைப்பு வலை திண்மங்கள் உண்மையான பிணைப்புகளால் ஆனவை, எனவே மிக அதிக வெப்பநிலையில் உருகுகின்றன. ஒத்தது ஒத்ததைக் கரைக்கும்.",
  "p.m":"ஒப்பீடு","p.s":"பொருள்","p.T":"வெப்பநிலை",
  "mode0":"கொதிநிலைகள்","mode1":"திண்ம வகைகள்","mode2":"கரைதல்",
  "ex.pond":"🧊 உறைந்த குளத்தில் பனிக்கட்டி","ex.grill":"🔥 புரோப்பேன் வாயு அடுப்பு","ex.sanit":"🧴 கை சுத்திகரிப்பான் (மருத்துவமனை)","ex.solids":"🧱 உப்பு, சர்க்கரை, மணல், செம்பு","ex.dress":"🥗 சாலட் கலவை: எண்ணெயும் நீரும்",
  "v.imf":"துகள்களுக்கிடை விசைகள்","v.mp":"உருகுநிலை","v.bp":"கொதிநிலை","v.st":"{T} °C இல் நிலை","v.ty":"திண்ம வகை","v.w":"நீரில்","v.h":"ஹெக்சேனில் (முனைவற்றது)",
  "imf.L":"லண்டன் (சிதறல்) விசைகள் மட்டும்","imf.D":"லண்டன் + இருமுனை–இருமுனை விசைகள்","imf.H":"லண்டன் + இருமுனை–இருமுனை + ஹைட்ரஜன் பிணைப்புகள்","imf.I":"+, − அயனிகளுக்கு இடையே அயனிப் பிணைப்புகள்","imf.M":"உலோகப் பிணைப்பு (எலக்ட்ரான் கடலில் நேர்அயனிகள்)","imf.N":"பெரிய வலையில் சகப்பிணைப்புகள்",
  "st.s":"திண்மம்","st.l":"நீர்மம்","st.g":"வாயு","st.d":"கொதிக்கும் முன் சிதைகிறது",
  "ty.mol":"மூலக்கூறு திண்மம்","ty.ion":"அயனித் திண்மம்","ty.net":"சகப்பிணைப்பு வலைத் திண்மம்","ty.met":"உலோகத் திண்மம்",
  "pt.mol":"வலுவற்ற விசைகளால் இணைந்த மூலக்கூறுகள்","pt.ion":"படிகத்தில் +, − அயனிகள்","pt.net":"சகப்பிணைப்புகளால் இணைந்த அணுக்கள்","pt.met":"எலக்ட்ரான் கடலில் நேர்அயனிகள்",
  "cs.mol":"மின்சாரம் கடத்தாது","cs.ion":"உருகினால் அல்லது கரைந்தால் மட்டும்","cs.net":"கடத்தாது (கிராஃபைட் கடத்தும்)","cs.met":"திண்மமாகவே கடத்தும்",
  "ex.mol":"பனிக்கட்டி, சர்க்கரை, அயோடின்","ex.ion":"சமையல் உப்பு","ex.net":"குவார்ட்ஸ் மணல், வைரம்","ex.met":"செப்புக் கம்பி",
  "cond.no":"இல்லை","cond.ion":"உருகினால் அல்லது கரைந்தால் மட்டும்","cond.met":"ஆம், திண்மமாகவும்",
  "so.y":"கரைகிறது","so.n":"கரையாது","so.s":"சிறிதளவு கரைகிறது","so.m":"எந்த அளவிலும் கலக்கிறது","so.o":"(இதுவே கரைப்பான்)",
  "pol.L":"முனைவற்றது","pol.D":"முனைவுள்ளது","pol.H":"முனைவுள்ளது, ஹைட்ரஜன் பிணைப்பு உருவாக்கும்","pol.I":"அயனிச் சேர்மம்","pol.M":"ஒரு உலோகம்","pol.N":"பெரிய சகப்பிணைப்பு வலை",
  "k.L":"லண்டன் மட்டும்","k.D":"+ இருமுனை","k.H":"+ ஹைட்ரஜன் பிணைப்பு",
  "b1":"{s}: {imf}.","b2":"எனவே இது {mp} இல் உருகி {bp} இல் கொதிக்கிறது; {T} °C இல் இது {st}.",
  "b3":"கேளுங்கள்: H₂S, H₂O ஐ விடக் கனமானது; ஆனாலும் நீர் ஏன் சுமார் 160 °C அதிகமாகக் கொதிக்கிறது? (ஹைட்ரஜன் பிணைப்புகள்.)",
  "b4":"லண்டன் விசைகள் எலக்ட்ரான் எண்ணிக்கையுடன் கூடுகின்றன: He < CH₄ < C₃H₈ < C₆H₁₄ < Br₂ < I₂. ஒத்த அளவு மூலக்கூறுகளில்: ஹைட்ரஜன் பிணைப்பு > இருமுனை–இருமுனை > லண்டன் மட்டும்.",
  "d1":"{s} ஒரு {ty}: {imf}.","d2":"இது {mp} இல் உருகுகிறது. மின்சாரம் கடத்துமா? {cond}.",
  "d3":"கேளுங்கள்: உப்பு உருகினால் அல்லது கரைந்தால் மின்சாரம் கடத்துகிறது, திண்மப் படிகமாக ஏன் கடத்துவதில்லை? (அயனிகள் நகர முடிய வேண்டும்.)",
  "d4":"மூலக்கூறு திண்மத்தை உருக்க வலுவற்ற விசைகளை வென்றால் போதும்; அயனி, உலோக, வலைத் திண்மங்களுக்கு வலுவான பிணைப்புகளை உடைக்க வேண்டும், எனவே அவை நூற்றுக்கணக்கான டிகிரி அதிகத்தில் உருகுகின்றன.",
  "u1":"{s} {pol}: நீரில் {w}; ஹெக்சேனில் {h}.",
  "u2":"ஒத்தது ஒத்ததைக் கரைக்கும்: முனைவுள்ள, அயனிப் பொருள்கள் முனைவுள்ள நீரில் கரைகின்றன; முனைவற்றவை ஹெக்சேன் அல்லது எண்ணெய் போன்ற முனைவற்ற கரைப்பான்களில் கரைகின்றன.",
  "u3":"கேளுங்கள்: சாலட் கலவையில் எண்ணெயும் வினிகரும் ஏன் பிரிகின்றன, கடுகு அல்லது சோப்பு அவற்றைக் கலக்க ஏன் உதவுகிறது?",
  "u4":"அயோடின் ஹெக்சேனில் ஊதா நிறம், ஆனால் நீரில் அரிதாகவே கரைகிறது; சர்க்கரையின் பல –OH தொகுதிகள் நீருடன் ஹைட்ரஜன் பிணைப்பு உருவாக்குவதால் அது நீரில் கரைகிறது.",
  "x.pond":"பனிக்கட்டி மிதக்கிறது: ஹைட்ரஜன் பிணைப்புகள் நீர் மூலக்கூறுகளைத் திறந்த படிகத்தில் வைக்கின்றன, எனவே பனி நீரை விட அடர்த்தி குறைவு, குளங்கள் மேலிருந்து உறைகின்றன.",
  "x.grill":"புரோப்பேனில் லண்டன் விசைகள் மட்டுமே, எனவே −42 °C இல் கொதிக்கிறது: அழுத்தத்தில் நீர்மமாகச் சேமிக்கப்பட்டு வாயுவாக வெளிவருகிறது.",
  "x.sanit":"எத்தனால் நீரை விட வலுக்குறைந்த ஹைட்ரஜன் பிணைப்புகளை உருவாக்குவதால் விரைவில் ஆவியாகி கைகளைக் குளிர்விக்கிறது.",
  "x.solids":"குவார்ட்ஸ் துகள் (வலை), செப்புக் கம்பி (உலோகம்) உருக 1000 °C க்கு மேல் வேண்டும்; சர்க்கரை (மூலக்கூறு) அடுப்பில் உருகும்.",
  "x.dress":"எண்ணெய் மூலக்கூறுகள் ஹெக்சேன் போன்ற நீண்ட முனைவற்ற சங்கிலிகள்: நீர் மூலக்கூறுகள் தங்களுக்குள் ஒட்டிக்கொள்வதால் எண்ணெய் மேலே அடுக்காக மிதக்கிறது.",
  "c.bp":"கொதிநிலைகள் (°C)","c.w":"நீர் (முனைவுள்ளது)","c.h":"ஹெக்சேன் (முனைவற்றது)",
  "c.sum":"{s}: உருகுநிலை {mp} °C, கொதிநிலை {bp} °C · {T} °C இல்: {st}",
  "q1b":"பலகையில்: {T} °C இல் {s}. அதன் துகள்களுக்கு இடையே எந்த விசைகள் செயல்படுகின்றன, அது திண்மமா, நீர்மமா, வாயுவா?",
  "s1b":"உருகுநிலை {mp}, கொதிநிலை {bp}; {T} °C உடன் ஒப்பிடுக",
  "q1d":"பலகையில்: {s}. இது எந்த வகைத் திண்மம், மின்சாரம் கடத்துமா?",
  "s1d":"உருகுநிலை {mp}",
  "q1u":"பலகையில்: {s} நீரில் அதிகம் கரையுமா, ஹெக்சேனிலா? விளக்குக.",
  "a1u":"நீர்: {w}; ஹெக்சேன்: {h}",
  "q2":"கொதிநிலைப்படி வரிசைப்படுத்துக, குறைந்தது முதலில்: {a}, {b}, {c}.",
  "q3.ion":"ஒரு வெள்ளைத் திண்மம் 801 °C இல் உருகுகிறது, திண்மமாகக் கடத்தாது, உருகியபின் கடத்தும். இது எந்த வகைத் திண்மம்?",
  "q3.mol":"ஒரு மென்மையான ஊதாத் திண்மம் 114 °C இல் உருகுகிறது, உருகியபின்னும் கடத்தாது. இது எந்த வகைத் திண்மம்?",
  "q3.net":"மிகக் கடினமான திண்மம் 1700 °C க்கு மேல் உருகுகிறது, ஒருபோதும் கடத்தாது. இது எந்த வகைத் திண்மம்?",
  "q3.met":"பளபளப்பான திண்மத்தைக் கம்பியாக இழுக்கலாம், திண்மமாகவே மின்சாரம் கடத்தும். இது எந்த வகைத் திண்மம்?",
  "s3a":"உருகுநிலை, கடினத்தன்மை, எப்போது கடத்துகிறது என்பதைப் பாருங்கள்",
  "q4":"நீரில் எது அதிகம் கரையும்: {a} அல்லது {b}?",
  "a4":"{s}",
  "q5":"{s} மூலக்கூறுகள் தங்களுக்குள் ஹைட்ரஜன் பிணைப்பு உருவாக்குமா?",
  "s5a":"ஹைட்ரஜன் பிணைப்புக்கு N, O அல்லது F உடன் பிணைந்த H உம், அண்டை மூலக்கூறின் N, O அல்லது F இல் தனி இணையும் தேவை",
  "s5y":"{s} இல் H, N அல்லது O உடன் பிணைந்துள்ளது: ஆம்","s5n":"{s} இல் H, N, O அல்லது F உடன் பிணையவில்லை: இல்லை",
  "a5y":"ஆம்","a5n":"இல்லை (இருமுனை–இருமுனை அல்லது லண்டன் விசைகள் மட்டும்)"
 },
 kn:{
   "sw.st.pond":"ತಣ್ಣನೆಯ ದಿನ ಕೊಳ ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ.","sw.st.grill":"ಗ್ಯಾಸ್ ಗ್ರಿಲ್ ಟ್ಯಾಂಕ್‌ನ ಪ್ರೊಪೇನ್‌ನಿಂದ ನಡೆಯುತ್ತದೆ.","sw.st.sanit":"ಹ್ಯಾಂಡ್ ಸ್ಯಾನಿಟೈಸರ್ ಹೆಚ್ಚಾಗಿ ಎಥನಾಲ್, ಅದು ಚರ್ಮದ ಮೇಲೆ ಬೇಗ ಒಣಗುತ್ತದೆ.","sw.st.solids":"ಉಪ್ಪು, ಸಕ್ಕರೆ, ಮರಳು ಮತ್ತು ತಾಮ್ರ ಎಲ್ಲವೂ ಘನಗಳು, ಆದರೆ ಅವು ತುಂಬಾ ಬೇರೆ ಬೇರೆ ತಾಪಮಾನಗಳಲ್ಲಿ ಕರಗುತ್ತವೆ.","sw.st.dress":"ಸಲಾಡ್ ಡ್ರೆಸ್ಸಿಂಗ್‌ನಲ್ಲಿ ಎಣ್ಣೆ ಮತ್ತು ನೀರು ಬೇರೆ ಬೇರೆ ಪದರಗಳಾಗಿ ಇರುತ್ತವೆ. ಇಲ್ಲಿ ಎಣ್ಣೆಯ ಬದಲು ಹೆಕ್ಸೇನ್.","sw.pull.L":"ದುರ್ಬಲ \"ಲಂಡನ್\" ಆಕರ್ಷಣೆಗಳು ಮಾತ್ರ (ಸರಿಯುವ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಂದ)","sw.pull.D":"ಲಂಡನ್ ಆಕರ್ಷಣೆಗಳು ಮತ್ತು ಸ್ವಲ್ಪ + ಮತ್ತು − ತುದಿಗಳ (ದ್ವಿಧ್ರುವಗಳ) ನಡುವಿನ ಆಕರ್ಷಣೆಗಳು","sw.pull.H":"ಲಂಡನ್ ಮತ್ತು ದ್ವಿಧ್ರುವ ಆಕರ್ಷಣೆಗಳ ಜೊತೆಗೆ ಬಲವಾದ <b>ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳು</b>","sw.pull.I":"+ ಮತ್ತು − ಅಯಾನುಗಳ ನಡುವೆ ತುಂಬಾ ಬಲವಾದ ಆಕರ್ಷಣೆಗಳು","sw.pull.M":"ಹಂಚಿಕೊಂಡ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಸಾಗರದಲ್ಲಿ ಹಿಡಿದಿಟ್ಟ ಲೋಹದ ಪರಮಾಣುಗಳು","sw.pull.N":"ಪ್ರತಿ ಪರಮಾಣುವನ್ನು ಒಂದು ದೈತ್ಯ ಜಾಲವಾಗಿ ಜೋಡಿಸುವ ನಿಜವಾದ ಬಂಧಗಳು","sw.board":"ಫಲಕ <b>{nm}</b> ({f}) ತೋರಿಸುತ್ತಿದೆ.","sw.bpIdea":"ಕಣಗಳು ಒಂದನ್ನೊಂದು ಆಕರ್ಷಿಸುತ್ತವೆ. <b>ಆಕರ್ಷಣೆ ಎಷ್ಟು ಬಲವೋ</b>, ಅವು ಬಿಡಿಸಿಕೊಳ್ಳಲು ಅಷ್ಟು ಹೆಚ್ಚು ಬಿಸಿ ಬೇಕು, ಆದ್ದರಿಂದ ದ್ರವನ ಬಿಂದು ಮತ್ತು ಕುದಿಬಿಂದು ಅಷ್ಟು ಹೆಚ್ಚು.","sw.hasBoil":"{Nm}: ಇದರಲ್ಲಿ {pull} ಇವೆ. ಇದು {mp} ನಲ್ಲಿ ಕರಗುತ್ತದೆ ಮತ್ತು {bp} ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ.","sw.hasBurn":"{Nm}: ಇದರಲ್ಲಿ {pull} ಇವೆ. ಇದು {mp} ನಲ್ಲಿ ಕರಗುತ್ತದೆ ಮತ್ತು ಕುದಿಯುವ ಮೊದಲೇ ಒಡೆಯುತ್ತದೆ (ಸುಡುತ್ತದೆ).","sw.stS":"{T} ನಲ್ಲಿ ಇದು <b>ಘನ</b>: ಅದರ ದ್ರವನ ಬಿಂದುವಿಗಿಂತ ತಣ್ಣಗೆ.","sw.stG":"{T} ನಲ್ಲಿ ಇದು <b>ಅನಿಲ</b>: ಅದರ ಕುದಿಬಿಂದುವಿಗಿಂತ ಬಿಸಿ.","sw.stD":"{T} ನಲ್ಲಿ ಇದು ಅದರ ದ್ರವನ ಬಿಂದುವನ್ನು ದಾಟಿದೆ, ಆದ್ದರಿಂದ ಇದು <b>ಒಡೆಯುತ್ತದೆ</b>.","sw.stL":"{T} ನಲ್ಲಿ ಇದು <b>ದ್ರವ</b>: ಅದರ ದ್ರವನ ಬಿಂದು ಮತ್ತು ಕುದಿಬಿಂದುವಿನ ನಡುವೆ.","sw.ice":"ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳು ಮಂಜುಗಡ್ಡೆಯನ್ನು ತೆರೆದ ವಿನ್ಯಾಸದಲ್ಲಿ ಇಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಮಂಜುಗಡ್ಡೆ ತೇಲುತ್ತದೆ.","sw.tryBp":"ಪ್ರಯತ್ನಿಸಿ: ತಾಪಮಾನ ಸ್ಲೈಡರ್ ಅನ್ನು ದ್ರವನ ಬಿಂದು ಮತ್ತು ಕುದಿಬಿಂದುವಿನ ಆಚೆ ಸರಿಸಿ.","sw.solidIdea":"ಘನಗಳು ನಾಲ್ಕು ಬಗೆ: <b>ಅಣು</b> (ದುರ್ಬಲ ಆಕರ್ಷಣೆಗಳು), <b>ಅಯಾನಿಕ</b> (+ ಮತ್ತು − ಅಯಾನುಗಳು), <b>ಲೋಹೀಯ</b> (ಹಂಚಿಕೊಂಡ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಲ್ಲಿ ಲೋಹದ ಪರಮಾಣುಗಳು) ಮತ್ತು <b>ಜಾಲ</b> (ಬಂಧಗಳ ಒಂದು ದೈತ್ಯ ಬಲೆ).","sw.solidLow":"{Nm} ಒಂದು {ty}, ಇದರಲ್ಲಿ {pull} ಇವೆ. ಆದ್ದರಿಂದ ಇದು {mp} ನಲ್ಲಿ ಕರಗುತ್ತದೆ, ಸಾಕಷ್ಟು ಕಡಿಮೆ.","sw.solidHigh":"{Nm} ಒಂದು {ty}, ಇದರಲ್ಲಿ {pull} ಇವೆ. ಆದ್ದರಿಂದ ಇದು {mp} ನಲ್ಲಿ ಕರಗುತ್ತದೆ, ತುಂಬಾ ಹೆಚ್ಚು.","sw.solidHighAn":"{Nm} ಒಂದು {ty}, ಇದರಲ್ಲಿ {pull} ಇವೆ. ಆದ್ದರಿಂದ ಇದು {mp} ನಲ್ಲಿ ಕರಗುತ್ತದೆ, ತುಂಬಾ ಹೆಚ್ಚು.","sw.condMet":"ಇದು ವಿದ್ಯುತ್ ಹರಿಸುತ್ತದೆಯೇ? ಹೌದು, ಘನವಾಗಿರುವಾಗಲೂ.","sw.condIon":"ಇದು ವಿದ್ಯುತ್ ಹರಿಸುತ್ತದೆಯೇ? ಕರಗಿದಾಗ ಅಥವಾ ದ್ರಾವಣದಲ್ಲಿದ್ದಾಗ ಮಾತ್ರ, ಆಗ ಅದರ ಅಯಾನುಗಳು ಚಲಿಸಬಲ್ಲವು.","sw.condNo":"ಇದು ವಿದ್ಯುತ್ ಹರಿಸುತ್ತದೆಯೇ? ಇಲ್ಲ.","sw.trySolid":"ಪ್ರಯತ್ನಿಸಿ: ತಾಮ್ರ ಆರಿಸಿ, ನಂತರ ಸಕ್ಕರೆ, ದ್ರವನ ಬಿಂದುಗಳನ್ನು ಹೋಲಿಸಿ.","sw.solIdea":"<b>ಸಮಾನವು ಸಮಾನವನ್ನು ಕರಗಿಸುತ್ತದೆ</b>. ನೀರು ಧ್ರುವೀಯ (ಅದರ ಅಣುಗಳಿಗೆ ಸ್ವಲ್ಪ + ಮತ್ತು − ತುದಿಗಳಿವೆ); ಹೆಕ್ಸೇನ್ ಮತ್ತು ಎಣ್ಣೆ ಹಾಗಲ್ಲ. ಧ್ರುವೀಯವು ಧ್ರುವೀಯದೊಂದಿಗೆ, ಅಧ್ರುವೀಯವು ಅಧ್ರುವೀಯದೊಂದಿಗೆ ಬೆರೆಯುತ್ತದೆ.","sw.pol":"{Nm}: {pol}.","sw.solW":"ಇದು ನೀರೇ; ಹೆಕ್ಸೇನ್‌ನಲ್ಲಿ ಇದು <b>{h}</b>.","sw.solH":"ನೀರಿನಲ್ಲಿ ಇದು <b>{w}</b>; ಇದು ಹೆಕ್ಸೇನೇ.","sw.solB":"ನೀರಿನಲ್ಲಿ ಇದು <b>{w}</b>; ಹೆಕ್ಸೇನ್‌ನಲ್ಲಿ ಇದು <b>{h}</b>.","sw.oil":"ಎಣ್ಣೆ ಹೆಕ್ಸೇನ್‌ನಂತೆ, ಆದ್ದರಿಂದ ಅದು ನೀರಿನೊಂದಿಗೆ ಬೆರೆಯದೆ ಪದರವಾಗಿ ತೇಲುತ್ತದೆ.","sw.trySol":"ಪ್ರಯತ್ನಿಸಿ: ಸಕ್ಕರೆ ಆರಿಸಿ, ನಂತರ ಅಯೋಡಿನ್, ನೀರು ಮತ್ತು ಹೆಕ್ಸೇನ್ ಬೀಕರ್‌ಗಳನ್ನು ಹೋಲಿಸಿ.","sw.nm.0":"ಹೀಲಿಯಂ","sw.nm.1":"ಮೀಥೇನ್","sw.nm.2":"ಪ್ರೊಪೇನ್","sw.nm.3":"ಹೆಕ್ಸೇನ್","sw.nm.4":"ಬ್ರೋಮಿನ್","sw.nm.5":"ಅಯೋಡಿನ್","sw.nm.6":"ಹೈಡ್ರೋಜನ್ ಕ್ಲೋರೈಡ್","sw.nm.7":"ಹೈಡ್ರೋಜನ್ ಸಲ್ಫೈಡ್","sw.nm.8":"ಡೈಮೀಥೈಲ್ ಈಥರ್","sw.nm.9":"ಅಮೋನಿಯ","sw.nm.10":"ಎಥನಾಲ್","sw.nm.11":"ನೀರು","sw.nm.12":"ಸಕ್ಕರೆ","sw.nm.13":"ಅಡುಗೆ ಉಪ್ಪು","sw.nm.14":"ತಾಮ್ರ","sw.nm.15":"ಸ್ಫಟಿಕ ಮರಳು",
  "short":"ಲಂಡನ್ < ದ್ವಿಧ್ರುವ < ಹೈಡ್ರೋಜನ್ ಬಂಧ",
  "name":"ಅಂತರ ಅಣು ಬಲಗಳು ಮತ್ತು ಘನಗಳ ವಿಧಗಳು",
  "fsub":"ಕಣಗಳ ನಡುವೆ ಬಲವಾದ ಬಲ → ಹೆಚ್ಚಿನ ದ್ರವನ ಮತ್ತು ಕುದಿಯುವ ಬಿಂದು; ಧ್ರುವೀಯವು ಧ್ರುವೀಯದಲ್ಲಿ, ಅಧ್ರುವೀಯವು ಅಧ್ರುವೀಯದಲ್ಲಿ ಕರಗುತ್ತದೆ",
  "idea":"ಅಣುಗಳು ಅಂತರ ಅಣು ಬಲಗಳಿಂದ ಪರಸ್ಪರ ಆಕರ್ಷಿಸುತ್ತವೆ: ಲಂಡನ್ (ಚದುರುವಿಕೆ) ಬಲಗಳು ಪ್ರತಿ ವಸ್ತುವಿನಲ್ಲೂ ಇವೆ, ಇಲೆಕ್ಟ್ರಾನ್ ಸಂಖ್ಯೆಯೊಂದಿಗೆ ಹೆಚ್ಚುತ್ತವೆ; ಧ್ರುವೀಯ ಅಣುಗಳ ನಡುವೆ ದ್ವಿಧ್ರುವ–ದ್ವಿಧ್ರುವ ಬಲಗಳು; H ಅನ್ನು N, O ಅಥವಾ F ಗೆ ಬಂಧಿಸಿದಾಗ ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳು. ಬಲವಾದ ಬಲಗಳು ಎಂದರೆ ಹೆಚ್ಚಿನ ದ್ರವನ ಮತ್ತು ಕುದಿಯುವ ಬಿಂದು. ಅಯಾನಿಕ, ಲೋಹೀಯ, ಸಹವೇಲೆನ್ಸಿ ಜಾಲ ಘನಗಳು ನಿಜವಾದ ಬಂಧಗಳಿಂದ ಹಿಡಿದಿರುತ್ತವೆ, ಆದ್ದರಿಂದ ಬಹಳ ಎತ್ತರದ ತಾಪದಲ್ಲಿ ಕರಗುತ್ತವೆ. ಸಮಾನವು ಸಮಾನವನ್ನು ಕರಗಿಸುತ್ತದೆ.",
  "p.m":"ಹೋಲಿಕೆ","p.s":"ವಸ್ತು","p.T":"ತಾಪ",
  "mode0":"ಕುದಿಯುವ ಬಿಂದುಗಳು","mode1":"ಘನಗಳ ವಿಧಗಳು","mode2":"ಕರಗುವಿಕೆ",
  "ex.pond":"🧊 ಹೆಪ್ಪುಗಟ್ಟಿದ ಕೊಳದ ಮಂಜುಗಡ್ಡೆ","ex.grill":"🔥 ಪ್ರೊಪೇನ್ ಅನಿಲ ಗ್ರಿಲ್","ex.sanit":"🧴 ಕೈ ಸ್ಯಾನಿಟೈಸರ್ (ಆಸ್ಪತ್ರೆ)","ex.solids":"🧱 ಉಪ್ಪು, ಸಕ್ಕರೆ, ಮರಳು, ತಾಮ್ರ","ex.dress":"🥗 ಸಲಾಡ್ ಡ್ರೆಸ್ಸಿಂಗ್: ಎಣ್ಣೆ ಮತ್ತು ನೀರು",
  "v.imf":"ಕಣಗಳ ನಡುವಿನ ಬಲಗಳು","v.mp":"ದ್ರವನ ಬಿಂದು","v.bp":"ಕುದಿಯುವ ಬಿಂದು","v.st":"{T} °C ನಲ್ಲಿ ಸ್ಥಿತಿ","v.ty":"ಘನದ ವಿಧ","v.w":"ನೀರಿನಲ್ಲಿ","v.h":"ಹೆಕ್ಸೇನ್‌ನಲ್ಲಿ (ಅಧ್ರುವೀಯ)",
  "imf.L":"ಲಂಡನ್ (ಚದುರುವಿಕೆ) ಬಲಗಳು ಮಾತ್ರ","imf.D":"ಲಂಡನ್ + ದ್ವಿಧ್ರುವ–ದ್ವಿಧ್ರುವ ಬಲಗಳು","imf.H":"ಲಂಡನ್ + ದ್ವಿಧ್ರುವ–ದ್ವಿಧ್ರುವ + ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳು","imf.I":"+, − ಅಯಾನುಗಳ ನಡುವೆ ಅಯಾನಿಕ ಬಂಧಗಳು","imf.M":"ಲೋಹೀಯ ಬಂಧ (ಇಲೆಕ್ಟ್ರಾನ್ ಸಾಗರದಲ್ಲಿ ಧನಅಯಾನುಗಳು)","imf.N":"ದೈತ್ಯ ಜಾಲದಲ್ಲಿ ಸಹವೇಲೆನ್ಸಿ ಬಂಧಗಳು",
  "st.s":"ಘನ","st.l":"ದ್ರವ","st.g":"ಅನಿಲ","st.d":"ಕುದಿಯುವ ಮೊದಲೇ ವಿಘಟನೆ",
  "ty.mol":"ಅಣು ಘನ","ty.ion":"ಅಯಾನಿಕ ಘನ","ty.net":"ಸಹವೇಲೆನ್ಸಿ ಜಾಲ ಘನ","ty.met":"ಲೋಹೀಯ ಘನ",
  "pt.mol":"ದುರ್ಬಲ ಬಲಗಳಿಂದ ಹಿಡಿದ ಅಣುಗಳು","pt.ion":"ಜಾಲಕದಲ್ಲಿ +, − ಅಯಾನುಗಳು","pt.net":"ಸಹವೇಲೆನ್ಸಿ ಬಂಧಗಳಿಂದ ಜೋಡಿಸಿದ ಪರಮಾಣುಗಳು","pt.met":"ಇಲೆಕ್ಟ್ರಾನ್ ಸಾಗರದಲ್ಲಿ ಧನಅಯಾನುಗಳು",
  "cs.mol":"ವಿದ್ಯುತ್ ವಾಹಕವಲ್ಲ","cs.ion":"ಕರಗಿದಾಗ ಅಥವಾ ದ್ರಾವಣದಲ್ಲಿ ಮಾತ್ರ","cs.net":"ವಾಹಕವಲ್ಲ (ಗ್ರಾಫೈಟ್ ವಾಹಕ)","cs.met":"ಘನವಾಗಿಯೇ ವಾಹಕ",
  "ex.mol":"ಮಂಜುಗಡ್ಡೆ, ಸಕ್ಕರೆ, ಅಯೋಡಿನ್","ex.ion":"ಅಡುಗೆ ಉಪ್ಪು","ex.net":"ಸ್ಫಟಿಕ ಶಿಲೆ ಮರಳು, ವಜ್ರ","ex.met":"ತಾಮ್ರದ ತಂತಿ",
  "cond.no":"ಇಲ್ಲ","cond.ion":"ಕರಗಿದಾಗ ಅಥವಾ ದ್ರಾವಣದಲ್ಲಿ ಮಾತ್ರ","cond.met":"ಹೌದು, ಘನವಾಗಿಯೂ",
  "so.y":"ಕರಗುತ್ತದೆ","so.n":"ಕರಗುವುದಿಲ್ಲ","so.s":"ಸ್ವಲ್ಪ ಕರಗುತ್ತದೆ","so.m":"ಯಾವುದೇ ಪ್ರಮಾಣದಲ್ಲಿ ಬೆರೆಯುತ್ತದೆ","so.o":"(ಇದೇ ದ್ರಾವಕ)",
  "pol.L":"ಅಧ್ರುವೀಯ","pol.D":"ಧ್ರುವೀಯ","pol.H":"ಧ್ರುವೀಯ, ಹೈಡ್ರೋಜನ್ ಬಂಧ ರೂಪಿಸುತ್ತದೆ","pol.I":"ಅಯಾನಿಕ","pol.M":"ಒಂದು ಲೋಹ","pol.N":"ದೈತ್ಯ ಸಹವೇಲೆನ್ಸಿ ಜಾಲ",
  "k.L":"ಲಂಡನ್ ಮಾತ್ರ","k.D":"+ ದ್ವಿಧ್ರುವ","k.H":"+ ಹೈಡ್ರೋಜನ್ ಬಂಧ",
  "b1":"{s}: {imf}.","b2":"ಆದ್ದರಿಂದ ಇದು {mp} ನಲ್ಲಿ ಕರಗುತ್ತದೆ, {bp} ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ; {T} °C ನಲ್ಲಿ ಇದು {st}.",
  "b3":"ಕೇಳಿ: H₂S, H₂O ಗಿಂತ ಭಾರ; ಆದರೂ ನೀರು ಸುಮಾರು 160 °C ಹೆಚ್ಚು ತಾಪದಲ್ಲಿ ಏಕೆ ಕುದಿಯುತ್ತದೆ? (ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳು.)",
  "b4":"ಲಂಡನ್ ಬಲಗಳು ಇಲೆಕ್ಟ್ರಾನ್ ಸಂಖ್ಯೆಯೊಂದಿಗೆ ಹೆಚ್ಚುತ್ತವೆ: He < CH₄ < C₃H₈ < C₆H₁₄ < Br₂ < I₂. ಸಮಾನ ಗಾತ್ರದ ಅಣುಗಳಲ್ಲಿ: ಹೈಡ್ರೋಜನ್ ಬಂಧ > ದ್ವಿಧ್ರುವ–ದ್ವಿಧ್ರುವ > ಲಂಡನ್ ಮಾತ್ರ.",
  "d1":"{s} ಒಂದು {ty}: {imf}.","d2":"ಇದು {mp} ನಲ್ಲಿ ಕರಗುತ್ತದೆ. ವಿದ್ಯುತ್ ವಾಹಕವೇ? {cond}.",
  "d3":"ಕೇಳಿ: ಉಪ್ಪು ಕರಗಿದಾಗ ಅಥವಾ ದ್ರಾವಣದಲ್ಲಿ ವಿದ್ಯುತ್ ಹರಿಸುತ್ತದೆ, ಘನ ಸ್ಫಟಿಕವಾಗಿ ಏಕೆ ಇಲ್ಲ? (ಅಯಾನುಗಳು ಚಲಿಸಲು ಮುಕ್ತವಾಗಿರಬೇಕು.)",
  "d4":"ಅಣು ಘನವನ್ನು ಕರಗಿಸಲು ದುರ್ಬಲ ಬಲಗಳನ್ನು ಮೀರಿದರೆ ಸಾಕು; ಅಯಾನಿಕ, ಲೋಹೀಯ, ಜಾಲ ಘನಗಳಿಗೆ ಬಲವಾದ ಬಂಧಗಳನ್ನು ಮುರಿಯಬೇಕು, ಆದ್ದರಿಂದ ಅವು ನೂರಾರು ಡಿಗ್ರಿ ಹೆಚ್ಚು ತಾಪದಲ್ಲಿ ಕರಗುತ್ತವೆ.",
  "u1":"{s} {pol}: ನೀರಿನಲ್ಲಿ {w}; ಹೆಕ್ಸೇನ್‌ನಲ್ಲಿ {h}.",
  "u2":"ಸಮಾನವು ಸಮಾನವನ್ನು ಕರಗಿಸುತ್ತದೆ: ಧ್ರುವೀಯ ಮತ್ತು ಅಯಾನಿಕ ವಸ್ತುಗಳು ಧ್ರುವೀಯ ನೀರಿನಲ್ಲಿ ಕರಗುತ್ತವೆ; ಅಧ್ರುವೀಯ ವಸ್ತುಗಳು ಹೆಕ್ಸೇನ್ ಅಥವಾ ಎಣ್ಣೆಯಂತಹ ಅಧ್ರುವೀಯ ದ್ರಾವಕಗಳಲ್ಲಿ ಕರಗುತ್ತವೆ.",
  "u3":"ಕೇಳಿ: ಡ್ರೆಸ್ಸಿಂಗ್‌ನಲ್ಲಿ ಎಣ್ಣೆ ಮತ್ತು ವಿನೆಗರ್ ಏಕೆ ಬೇರೆಯಾಗುತ್ತವೆ, ಸಾಸಿವೆ ಅಥವಾ ಸಾಬೂನು ಅವನ್ನು ಬೆರೆಸಲು ಏಕೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ?",
  "u4":"ಅಯೋಡಿನ್ ಹೆಕ್ಸೇನ್‌ನಲ್ಲಿ ನೇರಳೆ ಬಣ್ಣ, ಆದರೆ ನೀರಿನಲ್ಲಿ ಅಷ್ಟೇನೂ ಕರಗದು; ಸಕ್ಕರೆಯ ಅನೇಕ –OH ಗುಂಪುಗಳು ನೀರಿನೊಂದಿಗೆ ಹೈಡ್ರೋಜನ್ ಬಂಧ ರೂಪಿಸುವುದರಿಂದ ಅದು ನೀರಿನಲ್ಲಿ ಕರಗುತ್ತದೆ.",
  "x.pond":"ಮಂಜುಗಡ್ಡೆ ತೇಲುತ್ತದೆ: ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳು ನೀರಿನ ಅಣುಗಳನ್ನು ತೆರೆದ ಜಾಲಕದಲ್ಲಿ ಹಿಡಿದಿಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಮಂಜು ನೀರಿಗಿಂತ ಕಡಿಮೆ ಸಾಂದ್ರ, ಕೊಳಗಳು ಮೇಲಿನಿಂದ ಹೆಪ್ಪುಗಟ್ಟುತ್ತವೆ.",
  "x.grill":"ಪ್ರೊಪೇನ್‌ನಲ್ಲಿ ಲಂಡನ್ ಬಲಗಳು ಮಾತ್ರ, ಆದ್ದರಿಂದ −42 °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ: ಒತ್ತಡದಲ್ಲಿ ದ್ರವವಾಗಿ ಇಟ್ಟು ಅನಿಲವಾಗಿ ಹೊರಬರುತ್ತದೆ.",
  "x.sanit":"ಎಥನಾಲ್ ನೀರಿಗಿಂತ ದುರ್ಬಲ ಹೈಡ್ರೋಜನ್ ಬಂಧ ರೂಪಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಬೇಗ ಆವಿಯಾಗಿ ಕೈಗಳನ್ನು ತಣ್ಣಗಾಗಿಸುತ್ತದೆ.",
  "x.solids":"ಸ್ಫಟಿಕ ಶಿಲೆಯ ಕಣ (ಜಾಲ) ಮತ್ತು ತಾಮ್ರದ ತಂತಿ (ಲೋಹೀಯ) ಕರಗಲು 1000 °C ಗಿಂತ ಹೆಚ್ಚು ಬೇಕು; ಸಕ್ಕರೆ (ಅಣು ಘನ) ಒಲೆಯ ಮೇಲೆ ಕರಗುತ್ತದೆ.",
  "x.dress":"ಎಣ್ಣೆಯ ಅಣುಗಳು ಹೆಕ್ಸೇನ್‌ನಂತಹ ಉದ್ದ ಅಧ್ರುವೀಯ ಸರಪಳಿಗಳು: ನೀರಿನ ಅಣುಗಳು ಪರಸ್ಪರ ಅಂಟಿಕೊಳ್ಳುತ್ತವೆ, ಆದ್ದರಿಂದ ಎಣ್ಣೆ ಮೇಲೆ ಪದರವಾಗಿ ತೇಲುತ್ತದೆ.",
  "c.bp":"ಕುದಿಯುವ ಬಿಂದುಗಳು (°C)","c.w":"ನೀರು (ಧ್ರುವೀಯ)","c.h":"ಹೆಕ್ಸೇನ್ (ಅಧ್ರುವೀಯ)",
  "c.sum":"{s}: ದ್ರವನ {mp} °C, ಕುದಿಯುವ {bp} °C · {T} °C ನಲ್ಲಿ: {st}",
  "q1b":"ಫಲಕದಲ್ಲಿ: {T} °C ನಲ್ಲಿ {s}. ಅದರ ಕಣಗಳ ನಡುವೆ ಯಾವ ಬಲಗಳಿವೆ, ಅದು ಘನವೇ, ದ್ರವವೇ, ಅನಿಲವೇ?",
  "s1b":"ದ್ರವನ ಬಿಂದು {mp}, ಕುದಿಯುವ ಬಿಂದು {bp}; {T} °C ನೊಂದಿಗೆ ಹೋಲಿಸಿ",
  "q1d":"ಫಲಕದಲ್ಲಿ: {s}. ಇದು ಯಾವ ವಿಧದ ಘನ, ವಿದ್ಯುತ್ ವಾಹಕವೇ?",
  "s1d":"ದ್ರವನ ಬಿಂದು {mp}",
  "q1u":"ಫಲಕದಲ್ಲಿ: {s} ನೀರಿನಲ್ಲಿ ಹೆಚ್ಚು ಕರಗುತ್ತದೆಯೇ, ಹೆಕ್ಸೇನ್‌ನಲ್ಲೇ? ವಿವರಿಸಿ.",
  "a1u":"ನೀರು: {w}; ಹೆಕ್ಸೇನ್: {h}",
  "q2":"ಕುದಿಯುವ ಬಿಂದುವಿನ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಿ, ಕಡಿಮೆಯದು ಮೊದಲು: {a}, {b}, {c}.",
  "q3.ion":"ಒಂದು ಬಿಳಿ ಘನ 801 °C ನಲ್ಲಿ ಕರಗುತ್ತದೆ, ಘನವಾಗಿ ವಾಹಕವಲ್ಲ ಆದರೆ ಕರಗಿದಾಗ ವಾಹಕ. ಇದು ಯಾವ ವಿಧದ ಘನ?",
  "q3.mol":"ಒಂದು ಮೃದು ನೇರಳೆ ಘನ 114 °C ನಲ್ಲಿ ಕರಗುತ್ತದೆ, ಕರಗಿದರೂ ವಾಹಕವಲ್ಲ. ಇದು ಯಾವ ವಿಧದ ಘನ?",
  "q3.net":"ಬಹಳ ಗಟ್ಟಿಯಾದ ಘನ 1700 °C ಮೇಲೆ ಕರಗುತ್ತದೆ, ಎಂದೂ ವಾಹಕವಲ್ಲ. ಇದು ಯಾವ ವಿಧದ ಘನ?",
  "q3.met":"ಹೊಳೆಯುವ ಘನವನ್ನು ತಂತಿಯಾಗಿ ಎಳೆಯಬಹುದು, ಘನವಾಗಿಯೇ ವಿದ್ಯುತ್ ವಾಹಕ. ಇದು ಯಾವ ವಿಧದ ಘನ?",
  "s3a":"ದ್ರವನ ಬಿಂದು, ಗಡಸುತನ ಮತ್ತು ಯಾವಾಗ ವಾಹಕ ಎಂದು ನೋಡಿ",
  "q4":"ನೀರಿನಲ್ಲಿ ಯಾವುದು ಹೆಚ್ಚು ಕರಗುತ್ತದೆ: {a} ಅಥವಾ {b}?",
  "a4":"{s}",
  "q5":"{s} ಅಣುಗಳು ಪರಸ್ಪರ ಹೈಡ್ರೋಜನ್ ಬಂಧ ರೂಪಿಸಬಲ್ಲವೇ?",
  "s5a":"ಹೈಡ್ರೋಜನ್ ಬಂಧಕ್ಕೆ N, O ಅಥವಾ F ಗೆ ಬಂಧಿಸಿದ H ಮತ್ತು ನೆರೆಯ ಅಣುವಿನ N, O ಅಥವಾ F ಮೇಲೆ ಏಕಾಂಗಿ ಜೋಡಿ ಬೇಕು",
  "s5y":"{s} ನಲ್ಲಿ H, N ಅಥವಾ O ಗೆ ಬಂಧಿಸಿದೆ: ಹೌದು","s5n":"{s} ನಲ್ಲಿ H, N, O ಅಥವಾ F ಗೆ ಬಂಧಿಸಿಲ್ಲ: ಇಲ್ಲ",
  "a5y":"ಹೌದು","a5n":"ಇಲ್ಲ (ದ್ವಿಧ್ರುವ–ದ್ವಿಧ್ರುವ ಅಥವಾ ಲಂಡನ್ ಬಲಗಳು ಮಾತ್ರ)"
 }
},
kw:{
  en:{law:["intermolecular force","london force","london dispersion","dispersion force","dipole-dipole","dipole dipole","van der waals","like dissolves like","types of solids","network solid","molecular solid","metallic solid"],
    ex:{pond:["frozen pond","pond"],grill:["propane","gas grill","grill","butane"],sanit:["sanitiser","sanitizer","ethanol evaporat","rubbing alcohol"],solids:["types of solids","salt, sugar","quartz","copper wire","melting points of solids"],dress:["salad dressing","oil and water","dissolve in water or hexane","hexane","iodine dissolve"]},
    imx:["intermolecular force","london dispersion","dipole-dipole","like dissolves like","types of solids"],
    mbp:["boiling point","boils"],msolid:["types of solids","melting point","conduct"],msol:["dissolve","mix","soluble","solubility"],
    s0:["helium"],s1:["methane"],s2:["propane"],s3:["hexane","oil"],s4:["bromine"],s5:["iodine"],s6:["hydrogen chloride"],s7:["hydrogen sulfide","hydrogen sulphide"],s8:["dimethyl ether"],s9:["ammonia"],s10:["ethanol","alcohol"],s11:["water"," ice"],s12:["sugar","sucrose"],s13:["salt","sodium chloride"],s14:["copper"],s15:["quartz"," sand","silica"]},
  es:{law:["fuerzas intermoleculares","fuerza intermolecular","fuerzas de london","dipolo-dipolo","dipolo dipolo","van der waals","semejante disuelve","tipos de sólidos"],
    ex:{pond:["estanque","lago congelado"],grill:["propano","parrilla de gas","butano"],sanit:["desinfectante","gel de manos","etanol"],solids:["tipos de sólidos","sal, azúcar","cuarzo","alambre de cobre"],dress:["aderezo","aceite y el agua","aceite y agua","hexano"]},
    imx:["fuerzas intermoleculares","fuerza intermolecular","semejante disuelve","tipos de sólidos"],
    mbp:["punto de ebullición","hierve"],msolid:["tipos de sólidos","punto de fusión","conduce"],msol:["disuelve","mezclan","soluble","solubilidad"],
    s0:["helio"],s1:["metano"],s2:["propano"],s3:["hexano","aceite"],s4:["bromo"],s5:["yodo"],s6:["cloruro de hidrógeno"],s7:["sulfuro de hidrógeno"],s8:["éter dimetílico"],s9:["amoníaco","amoniaco"],s10:["etanol","alcohol"],s11:["agua","hielo"],s12:["azúcar","sacarosa"],s13:[" sal","cloruro de sodio"],s14:["cobre"],s15:["cuarzo","arena"]},
  hi:{law:["अंतराअणुक बल","लंडन बल","परिक्षेपण बल","द्विध्रुव","वान्डर वाल्स","समान समान को घोलता","ठोसों के प्रकार"],
    ex:{pond:["तालाब"],grill:["प्रोपेन","गैस ग्रिल"],sanit:["सैनिटाइज़र","सैनिटाइजर","एथेनॉल"],solids:["ठोसों के प्रकार","नमक, चीनी","क्वार्ट्ज़","ताँबे का तार"],dress:["सलाद","तेल और पानी","हेक्सेन"]},
    imx:["अंतराअणुक बल","समान समान को घोलता","ठोसों के प्रकार"],
    mbp:["क्वथनांक","उबल"],msolid:["ठोसों के प्रकार","गलनांक","चालन"],msol:["घुल","घोल","नहीं मिलते"],
    s2:["प्रोपेन"],s3:["हेक्सेन","तेल"],s5:["आयोडीन"],s9:["अमोनिया"],s10:["एथेनॉल","सैनिटाइज़र"],s11:["पानी","बर्फ़","बर्फ"],s12:["चीनी"],s13:["नमक"],s14:["ताँबा","ताँबे"],s15:["क्वार्ट्ज़","रेत"]},
  te:{law:["అంతర అణు బల","లండన్ బల","విక్షేపణ బల","ద్విధ్రువ","వాండర్ వాల్స్","సారూప్యమైనది సారూప్య","ఘన పదార్థాల రకాలు"],
    ex:{pond:["చెరువు"],grill:["ప్రొపేన్","గ్యాస్ గ్రిల్"],sanit:["శానిటైజర్","ఇథనాల్"],solids:["ఘన పదార్థాల రకాలు","ఘనాల రకాలు","క్వార్ట్జ్","రాగి తీగ"],dress:["సలాడ్","నూనె, నీరు","నూనె మరియు నీరు","హెక్సేన్"]},
    imx:["అంతర అణు బల","ఘన పదార్థాల రకాలు","సారూప్యమైనది సారూప్య"],
    mbp:["బాష్పీభవన","మరుగు"],msolid:["ఘన పదార్థాల రకాలు","ఘనాల రకాలు","ద్రవీభవన"],msol:["కరుగు","కరగ","కలవవు"],
    s2:["ప్రొపేన్"],s3:["హెక్సేన్","నూనె"],s5:["అయోడిన్"],s9:["అమ్మోనియా"],s10:["ఇథనాల్","శానిటైజర్"],s11:["నీరు","నీటి","మంచు"],s12:["చక్కెర"],s13:["ఉప్పు"],s14:["రాగి"],s15:["క్వార్ట్జ్","ఇసుక"]},
  ta:{law:["மூலக்கூறிடை விசை","லண்டன் விசை","சிதறல் விசை","இருமுனை","வாண்டர் வால்ஸ்","ஒத்தது ஒத்ததைக் கரைக்கும்","திண்ம வகைகள்"],
    ex:{pond:["குளத்தில்"],grill:["புரோப்பேன்","வாயு அடுப்பு"],sanit:["சுத்திகரிப்பான்","எத்தனால்"],solids:["திண்ம வகைகள்","குவார்ட்ஸ்","செப்புக் கம்பி"],dress:["சாலட்","எண்ணெயும் நீரும்","ஹெக்சேன்"]},
    imx:["மூலக்கூறிடை விசை","ஒத்தது ஒத்ததைக் கரைக்கும்","திண்ம வகைகள்"],
    mbp:["கொதிநிலை","கொதிக்"],msolid:["திண்ம வகைகள்","உருகுநிலை"],msol:["கரைக்கும்","கரையும்","கலக்காது"],
    s2:["புரோப்பேன்"],s3:["ஹெக்சேன்","எண்ணெய்"],s5:["அயோடின்"],s9:["அம்மோனியா"],s10:["எத்தனால்","சுத்திகரிப்பான்"],s11:["நீர்","நீரில்","பனிக்கட்டி"],s12:["சர்க்கரை"],s13:["உப்பு"],s14:["செம்பு","செப்பு"],s15:["குவார்ட்ஸ்","மணல்"]},
  kn:{law:["ಅಂತರ ಅಣು ಬಲ","ಲಂಡನ್ ಬಲ","ಚದುರುವಿಕೆ ಬಲ","ದ್ವಿಧ್ರುವ","ವಾಂಡರ್ ವಾಲ್ಸ್","ಸಮಾನವು ಸಮಾನವನ್ನು","ಘನಗಳ ವಿಧಗಳು"],
    ex:{pond:["ಕೊಳದ"],grill:["ಪ್ರೊಪೇನ್","ಅನಿಲ ಗ್ರಿಲ್"],sanit:["ಸ್ಯಾನಿಟೈಸರ್","ಎಥನಾಲ್"],solids:["ಘನಗಳ ವಿಧಗಳು","ಸ್ಫಟಿಕ ಶಿಲೆ","ತಾಮ್ರದ ತಂತಿ"],dress:["ಸಲಾಡ್","ಎಣ್ಣೆ ಮತ್ತು ನೀರು","ಹೆಕ್ಸೇನ್"]},
    imx:["ಅಂತರ ಅಣು ಬಲ","ಘನಗಳ ವಿಧಗಳು","ಸಮಾನವು ಸಮಾನವನ್ನು"],
    mbp:["ಕುದಿಯುವ","ಕುದಿ"],msolid:["ಘನಗಳ ವಿಧಗಳು","ದ್ರವನ ಬಿಂದು"],msol:["ಕರಗು","ಬೆರೆಯ"],
    s2:["ಪ್ರೊಪೇನ್"],s3:["ಹೆಕ್ಸೇನ್","ಎಣ್ಣೆ"],s5:["ಅಯೋಡಿನ್"],s9:["ಅಮೋನಿಯಾ"],s10:["ಎಥನಾಲ್","ಸ್ಯಾನಿಟೈಸರ್"],s11:["ನೀರು","ನೀರಿನ","ಮಂಜುಗಡ್ಡೆ"],s12:["ಸಕ್ಕರೆ"],s13:["ಉಪ್ಪು"],s14:["ತಾಮ್ರ"],s15:["ಸ್ಫಟಿಕ ಶಿಲೆ","ಮರಳು"]}
}
});
})(window.TB);
