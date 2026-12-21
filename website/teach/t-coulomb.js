// Coulomb's Law — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='coulomb', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const K=8.99e9, QU={'nC':1e-9,'µC':1e-6,'C':1}, RU={'cm':0.01,'m':1,'km':1000};
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sci=x=>{ if(!isFinite(x)) return '—'; const a=Math.abs(x); if(a===0) return '0'; if(a>=0.01&&a<1e6) return fmt(x);
  let e=Math.floor(Math.log10(a)), m=+(x/Math.pow(10,e)).toFixed(2); if(Math.abs(m)>=10){ m/=10; e++; } return fmt(m,2)+' × 10'+String(e).split('').map(ch=>SUP[ch]||ch).join(''); };
const qu=p=>QU[p.qu]?p.qu:'µC', ru=p=>RU[p.ru]?p.ru:'m';
const sg=v=>(v>0?'+':'')+fmt(v);
// unit words after a number (prompt parsing)
const CU=[[/^(nc(?![a-z])|nanocoulomb|nanoculombio|नैनोकूलॉम|నానోకూలుంబ్|நானோகூலூம்|ನ್ಯಾನೋಕೂಲಂಬ್)/,1e-9],[/^(µc|μc|uc(?![a-z])|microcoulomb|microculombio|माइक्रोकूलॉम|మైక్రోకూలుంబ్|மைக்ரோகூலூம்|ಮೈಕ್ರೋಕೂಲಂಬ್)/,1e-6],
  [/^(mc(?![a-z])|millicoulomb)/,1e-3],[/^(c(?![a-z])|coulomb|culombio|कूलॉम|కూలుంబ్|கூலூம்|ಕೂಲಂಬ್)/,1]];
const LUx=[[/^(mm(?![a-z])|मिमी|మి\.మీ|மி\.மீ|ಮಿ\.ಮೀ)/,1e-3],[/^(cm(?![a-z])|cent[ií]met|सेमी|सेंटीमीटर|సెం\.?మీ|సెంటీమీటర్|செ\.?மீ|சென்டிமீட்டர்|ಸೆಂ\.?ಮೀ|ಸೆಂಟಿಮೀಟರ್)/,0.01],
  [/^(km(?![a-z/])|kil[oó]met|किलोमीटर|किमी|కి\.మీ|కిలోమీటర|கி\.மீ|கிலோமீட்டர்|ಕಿ\.ಮೀ|ಕಿಲೋಮೀಟರ್)/,1000],[/^(m(?![a-z/])|metre|meter|metro|मीटर|मी\.|మీటర|మీ\.|மீட்டர்|மீ\.|ಮೀಟರ್|ಮೀ\.)/,1]];
const tail=(raw,n)=>{ const s=raw.slice(n.at), m=s.match(/^-?\d+(?:\.\d+)?/); return s.slice(m?m[0].length:0).replace(/^\s+/,'').toLowerCase(); };
// superposition: three charges in a line, A (q₁) — r — B (q₂) — 2r — C (q₁); forces on B add as vectors
function drawSup(c,W,H,p,r,T,done){
  const ink=THEME.ink, cy=280, d=clamp(150+60*(Math.log10(r.R)+2),150,250), xA=150, xB=xA+d, xC=xB+2*d;
  c.fillStyle='#8d6e63'; c.fillRect(0,cy-2,W,4);
  const ball=(x,q,R)=>{ c.fillStyle=q>0?'#ef5350':q<0?'#42a5f5':'#9e9e9e'; c.beginPath(); c.arc(x,cy,R,0,7); c.fill(); c.fillStyle='#fff'; c.font='900 '+Math.round(R*0.9)+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(q>0?'+':q<0?'−':'0',x,cy+1); };
  const jig=done?0:1.5*Math.sin(T*6); ball(xA,r.Q1,24); ball(xB+jig,r.Q2,20); ball(xC,r.Q1,24);
  label(c,'A · q₁',xA,cy-48,THEME.muted,14); label(c,'B · q₂',xB,cy-48,THEME.muted,14); label(c,'C · q₁',xC,cy-48,THEME.muted,14);
  label(c,sg(p.q1)+' '+qu(p),xA,cy+40,ink,14); label(c,sg(p.q2)+' '+qu(p),xB,cy+40,ink,14); label(c,sg(p.q1)+' '+qu(p),xC,cy+40,ink,14);
  c.strokeStyle=THEME.muted; c.setLineDash([6,6]); c.lineWidth=2; c.beginPath(); c.moveTo(xA,cy+66); c.lineTo(xC,cy+66); c.stroke(); c.setLineDash([]);
  label(c,'r = '+fmt(p.r)+' '+ru(p),(xA+xB)/2,cy+84,THEME.gold,14); label(c,'2r',(xB+xC)/2,cy+84,THEME.gold,14);
  if(r.kind!=='none'){ const s=r.kind==='rep'?1:-1, L=90, g=done?1:clamp(T/1.2,0.15,1);
    arrow(c,xB,cy-80,xB+s*L*g,cy-80,THEME.force,null,4); label(c,'F₁ = '+sci(r.F)+' N',xB+s*60,cy-104,THEME.force,13);
    arrow(c,xB,cy-130,xB-s*L/4*g,cy-130,THEME.fric,null,4); label(c,'F₂ = '+sci(r.F2)+' N',xB-s*60,cy-154,THEME.fric,13);
    arrow(c,xB,cy+120,xB+s*0.75*L*g,cy+120,THEME.good,null,6); label(c,tx('c.net')+' = '+sci(r.Fn)+' N',xB+s*40,cy+146,THEME.good,15); }
  else label(c,tx('c.none'),xB,cy-100,THEME.muted,16);
  label(c,tx('ex.beads'),300,60,ink,15);
  readout(c,['F = F₁ − F₂','F₂ = F₁ ÷ 4','F = 0.75 F₁ = '+sci(r.Fn)+' N'],W-330,12);
}
TB.topic({
id:ID, subj:'phy', ord:2.8, short:"F = k q₁q₂ ÷ r²",
hint:[],
route:[{re:"coulomb'?s?\\s+law|ley de coulomb|electrostatic|electrost[aá]tic|[+−-]\\s?\\d+(\\.\\d+)?\\s*(n|µ|μ|u)?c(?![a-z])|\\d\\s*(n|µ|μ|u)c(?![a-z])", kw:'cl', s:14}],
formula:'F = k q₁ q₂ ÷ r²',
params:{ q1:{l:'p.q1',u:'',min:-100,max:100,step:0.1}, q2:{l:'p.q2',u:'',min:-100,max:100,step:0.1}, qu:{l:'p.qu',choice:Object.keys(QU)},
  r:{l:'p.r',u:'',min:0.1,max:100,step:0.1}, ru:{l:'p.ru',choice:Object.keys(RU)} },
examples:[
  {id:'balloon',set:{q1:-50,q2:20,qu:'nC',r:5,ru:'cm'}},
  {id:'toner',set:{q1:10,q2:-0.5,qu:'nC',r:1,ru:'cm'}},
  {id:'cloud',set:{q1:40,q2:-40,qu:'C',r:5,ru:'km'}},
  {id:'tv',set:{q1:50,q2:-0.2,qu:'nC',r:2,ru:'cm'}},
  {id:'beads',set:{q1:20,q2:5,qu:'nC',r:3,ru:'cm'},sup:true}
],
calc(p){ const Q1=p.q1*QU[qu(p)], Q2=p.q2*QU[qu(p)], R=Math.max(p.r*RU[ru(p)],1e-6), F=K*Math.abs(Q1*Q2)/(R*R), pr=Q1*Q2;
  return {Q1,Q2,R,F,F2:F/4,kind:pr<0?'att':pr>0?'rep':'none',ne:Math.abs(Q1)/1.6e-19,Fn:0.75*F}; },
vals(p,r,ex){ const u=qu(p);
  if(ex&&ex.sup) return [[tx('v.q1'),sg(p.q1)+' '+u],[tx('v.q2'),sg(p.q2)+' '+u],[tx('v.r'),fmt(p.r)+' '+ru(p)],[tx('v.FA'),sci(r.F)+' N'],[tx('v.FC'),sci(r.F2)+' N'],[tx('v.Fn'),sci(r.Fn)+' N'],[tx('v.ne'),sci(r.ne)]];
  return [[tx('v.q1'),sg(p.q1)+' '+u],[tx('v.q2'),sg(p.q2)+' '+u],[tx('v.r'),fmt(p.r)+' '+ru(p)],[tx('v.F'),sci(r.F)+' N'],[tx('v.kind'),tx('k.'+r.kind)],[tx('v.F2'),sci(r.F2)+' N'],[tx('v.ne'),sci(r.ne)]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), sm=F=>F>=0.01||F===0?'':F>=1e-6?S('smAbout',{F:String(+F.toPrecision(2))}):S('smTiny'), u=qu(p), d=fmt(p.r)+' '+ru(p), q1=sg(p.q1)+' '+u, q2=sg(p.q2)+' '+u, out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const uw=S({nC:'unitnC','µC':'unituC',C:'unitC'}[u]), v={q1,q2,d,uw,F:sci(r.F),F2:sci(r.F2),Fn:sci(r.Fn),sm:sm(r.F)};
  if(ex&&ex.sup){
    out.push(S('sup1',v));
    out.push(S('sup2'));
    if(r.kind==='none'){ out.push(S('supNone')); }
    else { out.push(S(r.kind==='rep'?'supRep':'supAtt',v));
      out.push(S('supNet',v)); }
    out.push(S('supTry')); return out; }
  v.a=exT(this,ex,'a'); v.b=exT(this,ex,'b');
  out.push(S('two',v));
  out.push(S('idea'));
  if(r.kind==='none') out.push(S('none'));
  else { out.push(S(r.kind==='att'?'att':'rep',v));
    out.push(S('quarter',v)); }
  if(r.kind==='att'&&['balloon','toner','cloud','tv'].includes(ex.id)) out.push(S('why_'+ex.id));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const t5=tx('t5',{q:sg(p.q1),u:qu(p),n:sci(r.ne),s:tx(r.Q1<0?'k.gain':'k.lose')}), t6=tx('t6');
  if(ex&&ex.sup) return [tx('t1s',{q1:sg(p.q1),q2:sg(p.q2),u:qu(p),r:fmt(p.r),ru:ru(p),F:sci(r.F),F4:sci(r.F2),Fn:sci(r.Fn)}), tx('t2s'), t5, t6, tx('t4.beads')];
  return [tx('t1',{q1:sg(p.q1),q2:sg(p.q2),u:qu(p),r:fmt(p.r),ru:ru(p),F:sci(r.F)}), tx('t2.'+r.kind), tx('t3',{F2:sci(r.F2)}), tx('t4.'+ex.id), t5, t6, tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, ink=THEME.ink, id=ex.id, T=done?0:t;
  if(id==='cloud') sky(c,W,H,'#37474f','#607d8b'); else sky(c,W,H);
  // the example's own setting
  if(id==='balloon'){ c.fillStyle='#bcaaa4'; c.fillRect(0,470,W,70); c.fillStyle='rgba(255,255,255,0.08)'; c.fillRect(0,0,W,470); }
  else if(id==='toner'){ c.fillStyle='#90a4ae'; rr(c,60,330,700,120,14); c.fill(); c.fillStyle='#cfd8dc'; c.fillRect(80,440,660,14); c.fillStyle='#eceff1'; c.fillRect(120,452,420,6); }
  else if(id==='cloud'){ c.fillStyle='#455a64'; [[260,170,120],[400,140,140],[560,170,120],[330,250,110],[490,250,110]].forEach(([x,y,R])=>{ c.beginPath(); c.arc(x,y,R,0,7); c.fill(); });
    c.fillStyle='#33691e'; c.fillRect(0,480,W,60); if(!done&&(T%4)<0.15){ c.strokeStyle='#fff59d'; c.lineWidth=4; c.beginPath(); c.moveTo(600,330); c.lineTo(570,390); c.lineTo(600,400); c.lineTo(560,480); c.stroke(); } }
  else if(id==='tv'){ c.fillStyle='#212121'; rr(c,70,110,190,250,12); c.fill(); c.fillStyle='#37474f'; rr(c,84,124,162,222,6); c.fill(); c.fillStyle='#5d4037'; c.fillRect(60,360,210,14); }
  // two charges: positions from the distance (log scale), sizes from the charge (log scale)
  if(ex&&ex.sup) return drawSup(c,W,H,p,r,T,done);
  const lr=Math.log10(r.R), d=clamp(130+52*(lr+3),130,560), cx=480, cy=270, x1=cx-d/2, x2=cx+d/2;
  const rad=q=>clamp(16+7*(Math.log10(Math.max(Math.abs(q),1e-12))+11),16,46), R1=rad(r.Q1), R2=rad(r.Q2);
  const jig=done?0:1.5*Math.sin(T*6);
  // field dots along the line: towards each other (attract) or outward (repel)
  if(r.kind!=='none'){ c.fillStyle=THEME.path; for(let k=0;k<8;k++){ const s=((T*0.5+k/8)%1);
      const u=r.kind==='att'?s:1-s; const xa=x1+R1+(d/2-R1)*u, xb=x2-R2-(d/2-R2)*u; c.beginPath(); c.arc(xa,cy,3,0,7); c.arc(xb,cy,3,0,7); c.fill(); } }
  c.strokeStyle=THEME.muted; c.setLineDash([6,6]); c.lineWidth=2; c.beginPath(); c.moveTo(x1,cy+R1+42); c.lineTo(x2,cy+R2+42); c.stroke(); c.setLineDash([]);
  const ball=(x,R,q)=>{ const col=q>0?'#ef5350':q<0?'#42a5f5':'#9e9e9e'; c.fillStyle=col; c.beginPath(); c.arc(x,cy,R,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,0.25)'; c.lineWidth=2; c.stroke();
    c.fillStyle='#fff'; c.font='900 '+Math.round(R*0.9)+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(q>0?'+':q<0?'−':'0',x,cy+1); };
  if(id==='balloon'){ c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(x1+jig,cy+R1); c.quadraticCurveTo(x1-10,cy+R1+60,x1+jig,cy+R1+100); c.stroke(); }
  ball(x1+jig,R1,r.Q1); ball(x2-jig,R2,r.Q2);
  label(c,exT(this,ex,'a'),x1,cy-R1-62,THEME.muted,14); label(c,exT(this,ex,'b'),x2,cy-R2-62,THEME.muted,14);
  label(c,sg(p.q1)+' '+qu(p),x1,cy+R1+20,ink,15); label(c,sg(p.q2)+' '+qu(p),x2,cy+R2+20,ink,15);
  label(c,'r = '+fmt(p.r)+' '+ru(p),cx,cy+Math.max(R1,R2)+42,THEME.gold,15);
  if(r.kind!=='none'){ const L=clamp(34+16*(Math.log10(Math.max(r.F,1e-12))+6),30,Math.min(150,d/2-8)), y1=cy-R1-28, y2=cy-R2-28, s=r.kind==='att'?1:-1;
    arrow(c,x1,y1,x1+s*L,y1,THEME.force,null,4); arrow(c,x2,y2,x2-s*L,y2,THEME.force,null,4);
    label(c,'F = '+sci(r.F)+' N',cx,cy-Math.max(R1,R2)-96,THEME.force,16); label(c,tx('k.'+r.kind),cx,82,r.kind==='att'?THEME.good:THEME.fric,16); }
  else label(c,tx('c.none'),cx,82,THEME.muted,16);
  // inverse-square graph: F against r, with the board's r and 2r marked
  const gx=40, gy=520, gw=250, gh=110, X=v=>gx+(v-0.5)/2.5*gw, Y=v=>gy-gh*Math.min(v,4)/4;
  c.fillStyle=THEME.panel; rr(c,gx-14,gy-gh-30,gw+40,gh+40,10); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(gx,gy-gh-8); c.lineTo(gx,gy); c.lineTo(gx+gw+10,gy); c.stroke();
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let i=0;i<=40;i++){ const v=0.5+2.5*i/40; if(i) c.lineTo(X(v),Y(1/(v*v))); else c.moveTo(X(v),Y(1/(v*v))); } c.stroke();
  c.fillStyle=THEME.force; c.beginPath(); c.arc(X(1),Y(1),6,0,7); c.arc(X(2),Y(0.25),6,0,7); c.fill();
  const mv=done?3:0.5+2.5*((T*0.25)%1); c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(mv),Y(1/(mv*mv)),5,0,7); c.fill();
  c.font='800 13px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillStyle=ink; c.fillText('F',X(1)+9,Y(1)-6); c.fillText('F ÷ 4',X(2)+9,Y(0.25)-10);
  c.fillStyle=THEME.muted; c.fillText('r',X(1)-3,gy+12); c.fillText('2r',X(2)-6,gy+12); c.fillText('3r',X(3)-14,gy+12);
  readout(c,['q₁ = '+sg(p.q1)+' '+qu(p)+',  q₂ = '+sg(p.q2)+' '+qu(p),'r = '+fmt(p.r)+' '+ru(p),'F = k q₁q₂ ÷ r²','F = '+sci(r.F)+' N'],W-330,12);
},
problems(p,r,ex){
  const u=qu(p), R=fmt(p.r)+' '+ru(p);
  const cur=ex&&ex.sup?{from:true,q:tx('q1s',{q1:sg(p.q1),q2:sg(p.q2),u,r:fmt(p.r),ru:ru(p)}),steps:[`F₁ = k q₁q₂ ÷ r² = 8.99 × 10⁹ × ${sci(Math.abs(r.Q1))} × ${sci(Math.abs(r.Q2))} ÷ (${sci(r.R)})² = ${sci(r.F)} N`,`F₂ = k q₁q₂ ÷ (2r)² = F₁ ÷ 4 = ${sci(r.F2)} N`,tx('s1s')],ans:`F = ${sci(r.Fn)} N`}:{from:true,q:tx('q1',{q1:sg(p.q1),q2:sg(p.q2),u,r:fmt(p.r),ru:ru(p)}),steps:['F = k q₁ q₂ ÷ r²',`F = 8.99 × 10⁹ × ${sci(Math.abs(r.Q1))} × ${sci(Math.abs(r.Q2))} ÷ (${sci(r.R)})²`,tx('k.'+r.kind)],ans:`F = ${sci(r.F)} N · ${tx('k.'+r.kind)}`};
  const a2=pick([[2,3,0.3,0.6],[4,5,0.2,4.5],[1,1,0.1,0.9],[3,6,0.9,0.2],[5,2,0.3,1]]);
  const q2={q:tx('q2',{a:a2[0],b:a2[1],r:a2[2]}),steps:['F = k q₁ q₂ ÷ r²',`F = 9 × 10⁹ × ${a2[0]} × 10⁻⁶ × ${a2[1]} × 10⁻⁶ ÷ ${a2[2]}²`],ans:`F = ${a2[3]} N`};
  const F3=pick([36,72,18,90,144]), n3=pick([2,3]);
  const q3={q:tx('q3',{F:F3,n:n3}),steps:['F ∝ 1 ÷ r²',tx('s3',{n:n3,n2:n3*n3}),`F = ${F3} ÷ ${n3*n3}`],ans:`F = ${fmt(F3/(n3*n3))} N`};
  const a4=pick([[1,1,0.9,0.1],[2,2,3.6,0.1],[3,3,0.9,0.3],[2,8,1.6,0.3],[4,4,1.6,0.3]]);
  const q4={q:tx('q4',{a:a4[0],b:a4[1],F:a4[2]}),steps:['r = √(k q₁ q₂ ÷ F)',`r = √(9 × 10⁹ × ${a4[0]} × 10⁻⁶ × ${a4[1]} × 10⁻⁶ ÷ ${a4[2]}) = √${fmt(a4[3]*a4[3],2)}`],ans:`r = ${a4[3]} m`};
  const n5=pick([2,5,8]), e5=pick([10,11,12]);
  const E5='10'+String(e5).split('').map(ch=>({'0':'⁰','1':'¹','2':'²'})[ch]).join(''), q5={q:tx('q5',{n:n5,e:E5}),steps:['q = ne, e = 1.6 × 10⁻¹⁹ C',`q = ${n5} × ${E5} × 1.6 × 10⁻¹⁹`,tx('s5')],ans:'q = −'+sci(n5*Math.pow(10,e5)*1.6e-19)+' C'};
  const a6=pick([[6,-2],[8,-4],[10,2],[5,-1]]), r6=pick([0.1,0.3]), m6=(a6[0]+a6[1])/2;
  const q6={q:tx('q6',{a:a6[0],b:a6[1],r:r6}),steps:[tx('s6',{a:a6[0],b:a6[1],m:fmt(m6)}),'F = k q² ÷ r²',`F = 9 × 10⁹ × (${fmt(m6)} × 10⁻⁶)² ÷ ${r6}²`],ans:'F = '+fmt(9e9*m6*m6*1e-12/(r6*r6),3)+' N'};
  const a7=pick([[4,1],[5,2],[6,3],[9,1]]), d7=pick([0.2,0.6]), F7=9e9*1e-6*(a7[0]-a7[1])*1e-6/((d7/2)*(d7/2));
  const q7={q:tx('q7',{a:a7[0],b:a7[1],d:d7}),steps:[`F₁ = 9 × 10⁹ × ${a7[0]} × 10⁻⁶ × 10⁻⁶ ÷ ${fmt(d7/2)}²,  F₂ = 9 × 10⁹ × ${a7[1]} × 10⁻⁶ × 10⁻⁶ ÷ ${fmt(d7/2)}²`,tx('s7')],ans:'F = '+fmt(F7,3)+' N'};
  const q8n=pick([2,3,5,8]);
  const q8={q:tx('q8',{q:q8n}),steps:[tx('s8a'),tx('s8b'),`n = Q ÷ e = ${q8n} × 10⁻⁹ ÷ 1.6 × 10⁻¹⁹`],ans:`Q = −${q8n} nC · n = ${sci(q8n*1e-9/1.6e-19)}`};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){
  const Qs=[], Rs=[];
  nums.forEach(n=>{ if(n.kind==='used') return; const tl=tail(x.raw,n); const prev=x.raw.slice(Math.max(0,n.at-1),n.at); let v=n.v; if(prev==='−'&&v>0) v=-v;
    const cu=CU.find(([re])=>re.test(tl)); if(cu&&n.kind!=='volume'){ Qs.push(v*cu[1]); n.kind='used'; return; }
    if(n.kind==='length'||n.u==='km'||!n.kind){ const lu=LUx.find(([re])=>re.test(tl)); if(lu&&v>0){ Rs.push(v*lu[1]); n.kind='used'; } } });
  if(Qs.length){ const mx=Math.max(...Qs.map(Math.abs)); const u=['nC','µC','C'].find(k=>mx/QU[k]<=100.0001)||'C'; setP('qu',u);
    setP('q1',Qs[0]/QU[u]); if(Qs.length>1) setP('q2',Qs[1]/QU[u]); }
  if(Rs.length){ const R=Rs[0], u=R<=1?'cm':R<=100?'m':'km'; setP('ru',u); setP('r',R/RU[u]); }
},
tests:[
  ["en","balloon rubbed on hair: −50 nC on the balloon, +20 nC on the hair, 5 cm apart","balloon",{"q1":-50,"q2":20,"qu":"nC","r":5,"ru":"cm"}],
  ["en","photocopier drum with +10 nC pulling toner of −0.5 nC from 1 cm","toner",{"q1":10,"q2":-0.5,"qu":"nC","r":1,"ru":"cm"}],
  ["en","Coulomb's law in a thundercloud: +40 C at the top and −40 C at the base, 5 km apart","cloud",{"q1":40,"q2":-40,"qu":"C","r":5,"ru":"km"}],
  ["en","two charges of 2 µC and 3 µC are 30 cm apart","cloud",{"q1":2,"q2":3,"qu":"µC","r":30,"ru":"cm"}],
  ["en","now double the distance between the charges","cloud",{"q1":2,"q2":3,"r":60,"ru":"cm"}],
  ["en","dust on a TV screen: screen +50 nC, dust −0.2 nC, 2 cm away","tv",{"q1":50,"q2":-0.2,"qu":"nC","r":2,"ru":"cm"}],
  ["es","globo frotado en el pelo: −50 nC y +20 nC a 5 cm","balloon",{"q1":-50,"q2":20,"qu":"nC","r":5,"ru":"cm"}],
  ["es","ley de Coulomb en una nube de tormenta: +40 C arriba y −40 C abajo, a 5 km","cloud",{"q1":40,"q2":-40,"qu":"C","r":5,"ru":"km"}],
  ["hi","गुब्बारा बालों पर रगड़ा: −50 nC और +20 nC, दूरी 5 cm","balloon",{"q1":-50,"q2":20,"qu":"nC","r":5,"ru":"cm"}],
  ["hi","फोटोकॉपी ड्रम +10 nC, टोनर −0.5 nC, 1 सेमी दूर","toner",{"q1":10,"q2":-0.5,"qu":"nC","r":1,"ru":"cm"}],
  ["te","ఉరుము మేఘం: పైన +40 C, కింద −40 C, 5 కి.మీ దూరం","cloud",{"q1":40,"q2":-40,"qu":"C","r":5,"ru":"km"}],
  ["te","కూలుంబ్ నియమం: 4 µC, 5 µC ఆవేశాలు 0.2 మీటర్ దూరంలో","cloud",{"q1":4,"q2":5,"qu":"µC","r":20,"ru":"cm"}],
  ["ta","டிவி திரை +50 nC, தூசு −0.2 nC, 2 cm தொலைவு","tv",{"q1":50,"q2":-0.2,"qu":"nC","r":2,"ru":"cm"}],
  ["ta","கூலூம் விதி: பலூன் −50 nC, முடி +20 nC, 5 cm","balloon",{"q1":-50,"q2":20,"qu":"nC","r":5,"ru":"cm"}],
  ["kn","ಬಲೂನ್ ಕೂದಲಿಗೆ ಉಜ್ಜಿದಾಗ −50 nC, +20 nC, 5 cm ದೂರ","balloon",{"q1":-50,"q2":20,"qu":"nC","r":5,"ru":"cm"}],
  ["kn","ಫೋಟೋಕಾಪಿ ಡ್ರಮ್ +10 nC, ಟೋನರ್ −0.5 nC, 1 cm","toner",{"q1":10,"q2":-0.5,"qu":"nC","r":1,"ru":"cm"}],
  ["en","superposition principle: three charges in a line, 20 nC, 5 nC and 20 nC, 3 cm apart: net force on the middle bead","beads",{"q1":20,"q2":5,"qu":"nC","r":3,"ru":"cm"}],
  ["es","principio de superposición: tres cargas en línea, fuerza neta sobre la cuenta del medio","beads",{}],
  ["hi","अध्यारोपण का सिद्धांत: एक रेखा में तीन आवेश, बीच वाले मनके पर नेट बल","beads",{}],
  ["te","అధ్యారోపణ సూత్రం: ఒకే రేఖపై మూడు ఆవేశాలు, మధ్య పూసపై నికర బలం","beads",{}],
  ["ta","மேற்பொருந்துதல் தத்துவம்: ஒரே கோட்டில் மூன்று மின்னூட்டங்கள், நடு மணி மீது நிகர விசை","beads",{}],
  ["kn","ಅಧ್ಯಾರೋಪಣ ತತ್ವ: ಒಂದೇ ರೇಖೆಯಲ್ಲಿ ಮೂರು ಆವೇಶಗಳು, ಮಧ್ಯದ ಮಣಿಯ ಮೇಲೆ ನಿವ್ವಳ ಬಲ","beads",{}]
],
i18n:{
 en:{
  "sw.smAbout":" (about {F} N, a tiny force)","sw.smTiny":" (a very, very tiny force)","sw.unitnC":"nC (nanocoulombs: tiny amounts of electric charge)","sw.unituC":"µC (microcoulombs: small amounts of electric charge)","sw.unitC":"C (coulombs: units of electric charge)","sw.sup1":"Three beads sit on a thread: A and C have {q1}, B in the middle has {q2}. A is {d} from B; C is twice as far. Charges are in {uw}.","sw.sup2":"Like charges (both + or both −) push apart; unlike charges pull together. Twice as far away gives only <b>a quarter</b> of the force.","sw.supNone":"One charge is zero, so there is no electric force at all.","sw.supRep":"A pushes B away with {F} N (newtons){sm}. C is twice as far, so its force is a quarter: {F2} N, the other way.","sw.supAtt":"A pulls B with {F} N (newtons){sm}. C is twice as far, so its force is a quarter: {F2} N, the other way.","sw.supNet":"Forces the opposite way take away: {F} − {F2} = <b>{Fn} N</b> on B. Adding forces like this is called <b>superposition</b>.","sw.supTry":"Try it: change charge q₁ and watch the green \"net force\" arrow change.","sw.two":"The {a} has a charge of {q1} and the {b} has {q2}. They are {d} apart. Charges are in {uw}.","sw.idea":"<b>Like</b> charges (both + or both −) push apart. <b>Unlike</b> charges (+ and −) pull together. Twice as far apart gives only a quarter of the force.","sw.none":"One charge is zero, so there is <b>no force</b> between them.","sw.att":"Here the signs are opposite, so they <b>attract</b>. Coulomb's rule gives <b>{F} N</b> (newtons) on each one{sm}.","sw.rep":"Here the signs are the same, so they <b>repel</b>. Coulomb's rule gives <b>{F} N</b> (newtons) on each one{sm}.","sw.quarter":"Twice as far apart, it would drop to a quarter: {F2} N.","sw.why_balloon":"That is why your hair rises toward a rubbed balloon.","sw.why_toner":"That is how toner powder sticks to the drum in a photocopier.","sw.why_cloud":"When the pull gets too strong, lightning jumps. Stay indoors in a thunderstorm.","sw.why_tv":"That is why screens pull in dust so fast.","sw.try":"Try it: move the distance slider and watch the red \"F =\" number above the charges change.",
  "t7":"Three ways to charge: friction (rubbing moves electrons from one material to the other), contact (a charged conductor shares its charge), and induction (a charged rod nearby pushes electrons to the far side; ground that side, remove the ground, then the rod, and the object keeps the opposite charge). Insulators only polarise: their molecules stretch, which is why a charged comb picks up paper bits. An electroscope's leaves spread when charged.","q8":"A rod with positive charge is held near an uncharged metal sphere on an insulating stand. The sphere is grounded with a finger, the finger is removed, then the rod is taken away. The sphere ends with a charge of {q} nC in size. What is its sign, and how many electrons moved?","s8a":"The + rod attracts electrons from the ground into the sphere","s8b":"With the ground removed first, the extra electrons are trapped: the charge is negative",
  "ex.beads":"📿 Three charged beads on a thread (superposition)","v.FA":"force on B from A, F₁","v.FC":"force on B from C, F₂","v.Fn":"net force on B","v.ne":"electrons moved to give q₁ (n = q ÷ e)","k.gain":"gained","k.lose":"lost","c.net":"net force","t1s":"On B ({q2} {u}): A ({q1} {u}, {r} {ru} away) gives F₁ = {F} N; C ({q1} {u}, twice as far) gives F₂ = {F4} N the other way. Net force on B = {Fn} N.","t2s":"Superposition principle: each pair of charges acts as if the others were not there, and the net force is the vector sum of the separate forces.","t4.beads":"Charged beads on a nylon thread in the school lab: B slides until the pushes balance. It works best on a dry day; touch the beads to discharge them afterwards.","t5":"Charge is quantised: q = ne, with e = 1.6 × 10⁻¹⁹ C. A charge of {q} {u} means about {n} electrons {s}.","t6":"Charge is conserved: rubbing or touching only moves electrons from one body to another, so the total charge never changes (+ on one body, an equal − on the other).","q1s":"On the board: three charges sit in a line: A = {q1} {u}, B = {q2} {u} at {r} {ru} from A, and C = {q1} {u} at twice that distance on the other side of B. Find the net force on B.","s1s":"the two forces on B point opposite ways: F = F₁ − F₂ = 0.75 F₁","q5":"A balloon rubbed on hair gains {n} × {e} electrons. What charge does it carry?","s5":"it gains electrons, so its charge is negative","q6":"Two identical metal spheres carry {a} µC and {b} µC. They touch and are then placed {r} m apart. Find the force between them. (k = 9 × 10⁹ N·m²/C²)","s6":"charge is conserved and shared equally: each gets ({a} + {b}) ÷ 2 = {m} µC","q7":"Charges of {a} µC and {b} µC are {d} m apart. Find the net force on a 1 µC charge placed midway. (k = 9 × 10⁹ N·m²/C²)","s7":"the two pushes are opposite: F = F₁ − F₂, towards the smaller charge",
  "name":"Coulomb's Law",
  "fsub":"force between two point charges; k = 9 × 10⁹ N·m²/C²; like charges repel, unlike charges attract",
  "idea":"Two charges push or pull on each other along the line joining them. The force grows with the product of the charges and falls with the square of the distance: twice as far apart, a quarter of the force.",
  "p.q1":"charge q₁","p.q2":"charge q₂","p.qu":"unit of charge","p.r":"distance r","p.ru":"unit of distance",
  "ex.balloon":"🎈 Balloon rubbed on hair","ex.toner":"🖨️ Toner in a photocopier","ex.cloud":"⛈️ Charges in a thundercloud","ex.tv":"📺 Dust pulled to a TV screen",
  "balloon.a":"balloon","balloon.b":"hair","toner.a":"drum","toner.b":"toner","cloud.a":"cloud top","cloud.b":"cloud base","tv.a":"screen","tv.b":"dust",
  "v.q1":"charge q₁","v.q2":"charge q₂","v.r":"distance r","v.F":"force on each","v.kind":"the charges","v.F2":"force at double the distance",
  "k.att":"attract","k.rep":"repel","k.none":"no force: one charge is zero",
  "t1":"Charges of {q1} {u} and {q2} {u}, {r} {ru} apart: F = k q₁q₂ ÷ r² = {F} N.",
  "t2.att":"The signs are opposite, so the charges attract. Each feels the same size of pull towards the other (Newton's third law).",
  "t2.rep":"The signs are the same, so the charges repel. Each is pushed away from the other with the same size of force.",
  "t2.none":"One charge is zero, so there is no electric force between them. Move its slider away from zero.",
  "t3":"Ask: what happens to the force if the distance doubles? (It falls to a quarter, {F2} N. Three times as far gives one ninth.)",
  "t4.balloon":"Rubbing moves electrons from the hair to the balloon. The balloon becomes negative and the hair positive, so the hair rises towards it. It works best on a dry day.",
  "t4.toner":"In a photocopier or laser printer, light leaves a charged copy of the page on a drum. Toner powder with the opposite charge sticks only there, then heat presses it onto the paper.",
  "t4.cloud":"Ice and water colliding in a storm cloud separate charge: often positive at the top, negative at the base. When the pull gets too strong, lightning jumps. Stay indoors in a thunderstorm.",
  "t4.tv":"A screen can build up static charge, and nearby dust is pulled onto it. That is why screens get dusty so fast. Switch the TV off and wipe it with a dry soft cloth.",
  "q1":"On the board: charges of {q1} {u} and {q2} {u} are {r} {ru} apart. Find the force between them. Do they attract or repel?",
  "q2":"Two small spheres carry {a} µC and {b} µC and are {r} m apart. Find the force between them (k = 9 × 10⁹ N·m²/C²).",
  "q3":"Two charges attract each other with {F} N. The distance between them is made {n} times larger. What is the new force?",
  "q4":"Two charges of {a} µC and {b} µC repel each other with {F} N. How far apart are they? (k = 9 × 10⁹ N·m²/C²)",
  "s3":"distance × {n} → force ÷ {n2}",
  "c.none":"no force"
 },
 es:{
  "sw.smAbout":" (unos {F} N, una fuerza diminuta)","sw.smTiny":" (una fuerza muy, muy pequeña)","sw.unitnC":"nC (nanoculombios: cantidades diminutas de carga eléctrica)","sw.unituC":"µC (microculombios: cantidades pequeñas de carga eléctrica)","sw.unitC":"C (culombios: unidades de carga eléctrica)","sw.sup1":"Tres cuentas están en un hilo: A y C tienen {q1}, B en el medio tiene {q2}. A está a {d} de B; C está el doble de lejos. Las cargas están en {uw}.","sw.sup2":"Las cargas iguales (las dos + o las dos −) se empujan; las cargas opuestas se atraen. El doble de lejos da solo <b>la cuarta parte</b> de la fuerza.","sw.supNone":"Una carga es cero, así que no hay ninguna fuerza eléctrica.","sw.supRep":"A empuja a B con {F} N (newtons){sm}. C está el doble de lejos, así que su fuerza es la cuarta parte: {F2} N, en sentido contrario.","sw.supAtt":"A atrae a B con {F} N (newtons){sm}. C está el doble de lejos, así que su fuerza es la cuarta parte: {F2} N, en sentido contrario.","sw.supNet":"Las fuerzas en sentido contrario se restan: {F} − {F2} = <b>{Fn} N</b> sobre B. Sumar fuerzas así se llama <b>superposición</b>.","sw.supTry":"Pruébalo: cambia la carga q₁ y mira cómo cambia la flecha verde de \"fuerza neta\".","sw.two":"Las cargas son: {a}, {q1}; {b}, {q2}. Están a {d} de distancia. Las cargas están en {uw}.","sw.idea":"Las cargas <b>iguales</b> (las dos + o las dos −) se empujan. Las cargas <b>opuestas</b> (+ y −) se atraen. El doble de lejos da solo la cuarta parte de la fuerza.","sw.none":"Una carga es cero, así que <b>no hay fuerza</b> entre ellas.","sw.att":"Aquí los signos son opuestos, así que se <b>atraen</b>. La regla de Coulomb da <b>{F} N</b> (newtons) sobre cada una{sm}.","sw.rep":"Aquí los signos son iguales, así que se <b>repelen</b>. La regla de Coulomb da <b>{F} N</b> (newtons) sobre cada una{sm}.","sw.quarter":"Al doble de distancia, bajaría a la cuarta parte: {F2} N.","sw.why_balloon":"Por eso tu pelo se levanta hacia un globo frotado.","sw.why_toner":"Así se pega el polvo de tóner al tambor de una fotocopiadora.","sw.why_cloud":"Cuando la atracción es demasiado fuerte, salta un rayo. Quédate bajo techo durante una tormenta eléctrica.","sw.why_tv":"Por eso las pantallas atraen el polvo tan rápido.","sw.try":"Pruébalo: mueve el control de la distancia y mira cómo cambia el número rojo \"F =\" sobre las cargas.",
  "t7":"Tres formas de cargar: frotamiento (frotar pasa electrones de un material a otro), contacto (un conductor cargado comparte su carga) e inducción (una barra cargada cerca empuja electrones al lado lejano; se conecta ese lado a tierra, se quita la tierra y luego la barra, y el objeto queda con carga opuesta). Los aislantes solo se polarizan: sus moléculas se estiran, por eso un peine cargado atrae papelitos. Las hojas de un electroscopio se separan al cargarse.","q8":"Una barra con carga positiva se acerca a una esfera metálica descargada sobre un soporte aislante. La esfera se conecta a tierra con un dedo, se retira el dedo y luego la barra. La esfera queda con una carga de {q} nC en valor. ¿Qué signo tiene y cuántos electrones se movieron?","s8a":"La barra + atrae electrones desde tierra hacia la esfera","s8b":"Al quitar primero la tierra, los electrones extra quedan atrapados: la carga es negativa",
  "ex.beads":"📿 Tres cuentas cargadas en un hilo (superposición)","v.FA":"fuerza de A sobre B, F₁","v.FC":"fuerza de C sobre B, F₂","v.Fn":"fuerza neta sobre B","v.ne":"electrones movidos para dar q₁ (n = q ÷ e)","k.gain":"ganados","k.lose":"perdidos","c.net":"fuerza neta","t1s":"Sobre B ({q2} {u}): A ({q1} {u}, a {r} {ru}) da F₁ = {F} N; C ({q1} {u}, al doble de distancia) da F₂ = {F4} N en sentido contrario. Fuerza neta sobre B = {Fn} N.","t2s":"Principio de superposición: cada par de cargas actúa como si las demás no existieran, y la fuerza neta es la suma vectorial de las fuerzas por separado.","t4.beads":"Cuentas cargadas en un hilo de nailon en el laboratorio escolar: B se desliza hasta que los empujes se equilibran. Funciona mejor un día seco; toca las cuentas después para descargarlas.","t5":"La carga está cuantizada: q = ne, con e = 1,6 × 10⁻¹⁹ C. Una carga de {q} {u} son unos {n} electrones {s}.","t6":"La carga se conserva: frotar o tocar solo pasa electrones de un cuerpo a otro, así que la carga total nunca cambia (+ en un cuerpo y una − igual en el otro).","q1s":"En la pizarra: tres cargas en línea: A = {q1} {u}, B = {q2} {u} a {r} {ru} de A, y C = {q1} {u} al doble de esa distancia al otro lado de B. Halla la fuerza neta sobre B.","s1s":"las dos fuerzas sobre B tienen sentidos opuestos: F = F₁ − F₂ = 0,75 F₁","q5":"Un globo frotado en el pelo gana {n} × {e} electrones. ¿Qué carga tiene?","s5":"gana electrones, así que su carga es negativa","q6":"Dos esferas metálicas iguales tienen {a} µC y {b} µC. Se tocan y luego se separan {r} m. Halla la fuerza entre ellas. (k = 9 × 10⁹ N·m²/C²)","s6":"la carga se conserva y se reparte por igual: cada una queda con ({a} + {b}) ÷ 2 = {m} µC","q7":"Dos cargas de {a} µC y {b} µC están a {d} m. Halla la fuerza neta sobre una carga de 1 µC situada en el punto medio. (k = 9 × 10⁹ N·m²/C²)","s7":"los dos empujes son opuestos: F = F₁ − F₂, hacia la carga menor",
  "name":"Ley de Coulomb",
  "fsub":"fuerza entre dos cargas puntuales; k = 9 × 10⁹ N·m²/C²; cargas iguales se repelen, cargas opuestas se atraen",
  "idea":"Dos cargas se empujan o se atraen a lo largo de la línea que las une. La fuerza crece con el producto de las cargas y disminuye con el cuadrado de la distancia: al doble de distancia, la cuarta parte de la fuerza.",
  "p.q1":"carga q₁","p.q2":"carga q₂","p.qu":"unidad de carga","p.r":"distancia r","p.ru":"unidad de distancia",
  "ex.balloon":"🎈 Globo frotado en el pelo","ex.toner":"🖨️ Tóner en una fotocopiadora","ex.cloud":"⛈️ Cargas en una nube de tormenta","ex.tv":"📺 Polvo atraído por la pantalla del televisor",
  "balloon.a":"globo","balloon.b":"pelo","toner.a":"tambor","toner.b":"tóner","cloud.a":"parte alta","cloud.b":"base de la nube","tv.a":"pantalla","tv.b":"polvo",
  "v.q1":"carga q₁","v.q2":"carga q₂","v.r":"distancia r","v.F":"fuerza sobre cada una","v.kind":"las cargas","v.F2":"fuerza al doble de distancia",
  "k.att":"se atraen","k.rep":"se repelen","k.none":"sin fuerza: una carga es cero",
  "t1":"Cargas de {q1} {u} y {q2} {u}, a {r} {ru}: F = k q₁q₂ ÷ r² = {F} N.",
  "t2.att":"Los signos son opuestos, así que las cargas se atraen. Cada una siente un tirón del mismo tamaño hacia la otra (tercera ley de Newton).",
  "t2.rep":"Los signos son iguales, así que las cargas se repelen. Cada una es empujada lejos de la otra con una fuerza del mismo tamaño.",
  "t2.none":"Una carga es cero, así que no hay fuerza eléctrica entre ellas. Aleja su control deslizante del cero.",
  "t3":"Pregunta: ¿qué le pasa a la fuerza si la distancia se duplica? (Baja a la cuarta parte, {F2} N. Al triple de distancia, a la novena parte.)",
  "t4.balloon":"Al frotar, pasan electrones del pelo al globo. El globo queda negativo y el pelo positivo, por eso el pelo se levanta hacia el globo. Funciona mejor en un día seco.",
  "t4.toner":"En una fotocopiadora o impresora láser, la luz deja una copia con carga de la página sobre un tambor. El polvo de tóner, con carga opuesta, se pega solo ahí y luego el calor lo fija al papel.",
  "t4.cloud":"Los choques de hielo y agua en una nube de tormenta separan las cargas: a menudo positivas arriba y negativas abajo. Cuando la atracción es demasiado fuerte, salta el rayo. Quédate bajo techo durante una tormenta.",
  "t4.tv":"Una pantalla puede acumular carga estática y atrae el polvo cercano. Por eso las pantallas se llenan de polvo tan rápido. Apaga el televisor y límpialo con un paño suave y seco.",
  "q1":"En la pizarra: cargas de {q1} {u} y {q2} {u} están a {r} {ru}. Halla la fuerza entre ellas. ¿Se atraen o se repelen?",
  "q2":"Dos esferas pequeñas tienen {a} µC y {b} µC y están a {r} m. Halla la fuerza entre ellas (k = 9 × 10⁹ N·m²/C²).",
  "q3":"Dos cargas se atraen con {F} N. La distancia entre ellas se hace {n} veces mayor. ¿Cuál es la nueva fuerza?",
  "q4":"Dos cargas de {a} µC y {b} µC se repelen con {F} N. ¿A qué distancia están? (k = 9 × 10⁹ N·m²/C²)",
  "s3":"distancia × {n} → fuerza ÷ {n2}",
  "c.none":"sin fuerza"
 },
 hi:{
  "sw.smAbout":" (लगभग {F} N, बहुत छोटा बल)","sw.smTiny":" (बहुत ही बहुत छोटा बल)","sw.unitnC":"nC (नैनोकूलॉम: विद्युत आवेश की बहुत छोटी मात्रा)","sw.unituC":"µC (माइक्रोकूलॉम: विद्युत आवेश की छोटी मात्रा)","sw.unitC":"C (कूलॉम: विद्युत आवेश की इकाई)","sw.sup1":"एक धागे पर तीन मनके हैं: A और C पर {q1} है, बीच वाले B पर {q2} है। A, B से {d} दूर है; C उससे दोगुना दूर है। आवेश {uw} में हैं।","sw.sup2":"समान आवेश (दोनों + या दोनों −) एक-दूसरे को दूर धकेलते हैं; असमान आवेश पास खींचते हैं। दोगुनी दूरी पर बल केवल <b>एक-चौथाई</b> रह जाता है।","sw.supNone":"एक आवेश शून्य है, इसलिए कोई विद्युत बल नहीं है।","sw.supRep":"A, B को {F} N (न्यूटन){sm} से दूर धकेलता है। C दोगुना दूर है, इसलिए उसका बल एक-चौथाई है: {F2} N, उलटी दिशा में।","sw.supAtt":"A, B को {F} N (न्यूटन){sm} से खींचता है। C दोगुना दूर है, इसलिए उसका बल एक-चौथाई है: {F2} N, उलटी दिशा में।","sw.supNet":"उलटी दिशा के बल घटते हैं: {F} − {F2} = <b>{Fn} N</b>, B पर। बलों को इस तरह जोड़ना <b>अध्यारोपण</b> कहलाता है।","sw.supTry":"करके देखिए: आवेश q₁ बदलिए और हरे \"नेट बल\" तीर को बदलते देखिए।","sw.two":"{a} पर {q1} आवेश है और {b} पर {q2} है। वे {d} दूर हैं। आवेश {uw} में हैं।","sw.idea":"<b>समान</b> आवेश (दोनों + या दोनों −) एक-दूसरे को दूर धकेलते हैं। <b>असमान</b> आवेश (+ और −) पास खींचते हैं। दोगुनी दूरी पर बल केवल एक-चौथाई रह जाता है।","sw.none":"एक आवेश शून्य है, इसलिए उनके बीच <b>कोई बल नहीं</b> है।","sw.att":"यहाँ चिह्न उलटे हैं, इसलिए वे <b>आकर्षित</b> करते हैं। कूलॉम का नियम हर एक पर <b>{F} N</b> (न्यूटन) बल देता है{sm}।","sw.rep":"यहाँ चिह्न एक जैसे हैं, इसलिए वे <b>प्रतिकर्षित</b> करते हैं। कूलॉम का नियम हर एक पर <b>{F} N</b> (न्यूटन) बल देता है{sm}।","sw.quarter":"दोगुनी दूरी पर यह घटकर एक-चौथाई रह जाता: {F2} N।","sw.why_balloon":"इसीलिए रगड़े हुए गुब्बारे की ओर आपके बाल उठ जाते हैं।","sw.why_toner":"इसी तरह फोटोकॉपी मशीन में टोनर पाउडर ड्रम से चिपकता है।","sw.why_cloud":"जब खिंचाव बहुत ज़्यादा हो जाता है, तो बिजली कड़कती है। आँधी-तूफ़ान में घर के अंदर रहिए।","sw.why_tv":"इसीलिए स्क्रीन इतनी जल्दी धूल खींच लेती हैं।","sw.try":"करके देखिए: दूरी का स्लाइडर खिसकाइए और आवेशों के ऊपर लाल \"F =\" संख्या को बदलते देखिए।",
  "t7":"आवेशित करने के तीन तरीके: घर्षण (रगड़ने से इलेक्ट्रॉन एक पदार्थ से दूसरे पर जाते हैं), संपर्क (आवेशित चालक अपना आवेश बाँटता है) और प्रेरण (पास रखी आवेशित छड़ इलेक्ट्रॉनों को दूर वाले भाग में धकेलती है; उस भाग को भूसंपर्कित करें, भूसंपर्क हटाएँ, फिर छड़ हटाएँ, वस्तु पर विपरीत आवेश रह जाता है)। विद्युतरोधी केवल ध्रुवित होते हैं: उनके अणु खिंचते हैं, इसीलिए आवेशित कंघी कागज़ के टुकड़े उठाती है। आवेशित होने पर विद्युतदर्शी की पत्तियाँ फैलती हैं।","q8":"धनावेशित छड़ को विद्युतरोधी स्टैंड पर रखे अनावेशित धातु गोले के पास लाया जाता है। उँगली से गोले को भूसंपर्कित करते हैं, उँगली हटाते हैं, फिर छड़ हटाते हैं। गोले पर {q} nC परिमाण का आवेश रह जाता है। उसका चिह्न क्या है, और कितने इलेक्ट्रॉन गए?","s8a":"धन छड़ भूमि से इलेक्ट्रॉनों को गोले में खींचती है","s8b":"पहले भूसंपर्क हटाने से अतिरिक्त इलेक्ट्रॉन फँस जाते हैं: आवेश ऋणात्मक है",
  "ex.beads":"📿 धागे पर तीन आवेशित मनके (अध्यारोपण)","v.FA":"A द्वारा B पर बल, F₁","v.FC":"C द्वारा B पर बल, F₂","v.Fn":"B पर नेट बल","v.ne":"q₁ के लिए स्थानांतरित इलेक्ट्रॉन (n = q ÷ e)","k.gain":"प्राप्त किए","k.lose":"खोए","c.net":"नेट बल","t1s":"B ({q2} {u}) पर: A ({q1} {u}, {r} {ru} दूर) से F₁ = {F} N; C ({q1} {u}, दोगुनी दूरी पर) से विपरीत दिशा में F₂ = {F4} N। B पर नेट बल = {Fn} N।","t2s":"अध्यारोपण का सिद्धांत: आवेशों का हर जोड़ा ऐसे बल लगाता है मानो बाकी आवेश हों ही नहीं, और नेट बल अलग-अलग बलों का सदिश योग होता है।","t4.beads":"विद्यालय प्रयोगशाला में नायलॉन के धागे पर आवेशित मनके: B तब तक खिसकता है जब तक धक्के संतुलित न हो जाएँ। सूखे दिन यह अच्छा चलता है; बाद में मनकों को छूकर अनावेशित करें।","t5":"आवेश क्वांटीकृत है: q = ne, जहाँ e = 1.6 × 10⁻¹⁹ C। {q} {u} आवेश का अर्थ है लगभग {n} इलेक्ट्रॉन {s}।","t6":"आवेश संरक्षित रहता है: रगड़ने या छूने से इलेक्ट्रॉन केवल एक वस्तु से दूसरी में जाते हैं, इसलिए कुल आवेश कभी नहीं बदलता (एक पर +, दूसरे पर बराबर −)।","q1s":"बोर्ड पर: तीन आवेश एक रेखा में हैं: A = {q1} {u}, B = {q2} {u} जो A से {r} {ru} दूर है, और C = {q1} {u} जो B के दूसरी ओर उससे दोगुनी दूरी पर है। B पर नेट बल ज्ञात करें।","s1s":"B पर दोनों बल विपरीत दिशाओं में हैं: F = F₁ − F₂ = 0.75 F₁","q5":"बालों पर रगड़ा गया गुब्बारा {n} × {e} इलेक्ट्रॉन प्राप्त करता है। उस पर कितना आवेश है?","s5":"वह इलेक्ट्रॉन पाता है, इसलिए उसका आवेश ऋणात्मक है","q6":"दो एक जैसे धातु के गोलों पर {a} µC और {b} µC आवेश हैं। उन्हें छुआकर {r} m दूर रखा जाता है। उनके बीच बल ज्ञात करें। (k = 9 × 10⁹ N·m²/C²)","s6":"आवेश संरक्षित रहता है और बराबर बँटता है: हर गोले पर ({a} + {b}) ÷ 2 = {m} µC","q7":"{a} µC और {b} µC के आवेश {d} m दूर हैं। ठीक बीच में रखे 1 µC आवेश पर नेट बल ज्ञात करें। (k = 9 × 10⁹ N·m²/C²)","s7":"दोनों धक्के विपरीत हैं: F = F₁ − F₂, छोटे आवेश की ओर",
  "name":"कूलॉम का नियम",
  "fsub":"दो बिंदु आवेशों के बीच बल; k = 9 × 10⁹ N·m²/C²; सजातीय आवेश प्रतिकर्षित, विजातीय आवेश आकर्षित करते हैं",
  "idea":"दो आवेश उन्हें मिलाने वाली रेखा के अनुदिश एक-दूसरे को धकेलते या खींचते हैं। बल आवेशों के गुणनफल के साथ बढ़ता है और दूरी के वर्ग के साथ घटता है: दूरी दोगुनी तो बल एक-चौथाई।",
  "p.q1":"आवेश q₁","p.q2":"आवेश q₂","p.qu":"आवेश का मात्रक","p.r":"दूरी r","p.ru":"दूरी का मात्रक",
  "ex.balloon":"🎈 बालों पर रगड़ा गुब्बारा","ex.toner":"🖨️ फोटोकॉपी मशीन में टोनर","ex.cloud":"⛈️ गरजते बादल में आवेश","ex.tv":"📺 टीवी स्क्रीन पर खिंचती धूल",
  "balloon.a":"गुब्बारा","balloon.b":"बाल","toner.a":"ड्रम","toner.b":"टोनर","cloud.a":"बादल का ऊपरी भाग","cloud.b":"बादल का निचला भाग","tv.a":"स्क्रीन","tv.b":"धूल",
  "v.q1":"आवेश q₁","v.q2":"आवेश q₂","v.r":"दूरी r","v.F":"प्रत्येक पर बल","v.kind":"आवेश","v.F2":"दोगुनी दूरी पर बल",
  "k.att":"आकर्षित करते हैं","k.rep":"प्रतिकर्षित करते हैं","k.none":"कोई बल नहीं: एक आवेश शून्य है",
  "t1":"{q1} {u} और {q2} {u} के आवेश, {r} {ru} दूर: F = k q₁q₂ ÷ r² = {F} N.",
  "t2.att":"चिह्न विपरीत हैं, इसलिए आवेश एक-दूसरे को आकर्षित करते हैं। दोनों पर बराबर परिमाण का खिंचाव लगता है (न्यूटन का तीसरा नियम)।",
  "t2.rep":"चिह्न समान हैं, इसलिए आवेश एक-दूसरे को प्रतिकर्षित करते हैं। दोनों बराबर परिमाण के बल से दूर धकेले जाते हैं।",
  "t2.none":"एक आवेश शून्य है, इसलिए उनके बीच कोई विद्युत बल नहीं है। उसका स्लाइडर शून्य से हटाइए।",
  "t3":"पूछिए: दूरी दोगुनी करने पर बल का क्या होगा? (बल एक-चौथाई, {F2} N रह जाता है। तीन गुनी दूरी पर नौवाँ भाग।)",
  "t4.balloon":"रगड़ने से इलेक्ट्रॉन बालों से गुब्बारे पर चले जाते हैं। गुब्बारा ऋणावेशित और बाल धनावेशित हो जाते हैं, इसलिए बाल उसकी ओर उठते हैं। सूखे दिन यह सबसे अच्छा होता है।",
  "t4.toner":"फोटोकॉपी मशीन या लेज़र प्रिंटर में प्रकाश पन्ने की आवेशित छाप एक ड्रम पर बनाता है। विपरीत आवेश वाला टोनर पाउडर केवल वहीं चिपकता है, फिर गर्मी उसे कागज़ पर दबा देती है।",
  "t4.cloud":"तूफ़ानी बादल में बर्फ़ और पानी के टकराने से आवेश अलग होते हैं: अक्सर ऊपर धन और नीचे ऋण। जब खिंचाव बहुत अधिक हो जाता है, तो तड़ित कूदती है। आँधी-तूफ़ान में घर के अंदर रहें।",
  "t4.tv":"स्क्रीन पर स्थिर आवेश जमा हो सकता है और पास की धूल उस पर खिंच आती है। इसीलिए स्क्रीन जल्दी धूल भरी हो जाती है। टीवी बंद करके सूखे मुलायम कपड़े से पोंछें।",
  "q1":"बोर्ड पर: {q1} {u} और {q2} {u} के आवेश {r} {ru} दूर हैं। उनके बीच बल ज्ञात कीजिए। वे आकर्षित करते हैं या प्रतिकर्षित?",
  "q2":"दो छोटे गोलों पर {a} µC और {b} µC आवेश है और वे {r} m दूर हैं। उनके बीच बल ज्ञात कीजिए (k = 9 × 10⁹ N·m²/C²)।",
  "q3":"दो आवेश एक-दूसरे को {F} N से आकर्षित करते हैं। उनके बीच की दूरी {n} गुनी कर दी जाती है। नया बल कितना होगा?",
  "q4":"{a} µC और {b} µC के दो आवेश एक-दूसरे को {F} N से प्रतिकर्षित करते हैं। वे कितनी दूर हैं? (k = 9 × 10⁹ N·m²/C²)",
  "s3":"दूरी × {n} → बल ÷ {n2}",
  "c.none":"कोई बल नहीं"
 },
 te:{
  "sw.smAbout":" (సుమారు {F} N, చాలా చిన్న బలం)","sw.smTiny":" (చాలా చాలా చిన్న బలం)","sw.unitnC":"nC (నానోకూలుంబ్‌లు: విద్యుత్ ఆవేశం చాలా కొద్ది మొత్తాలు)","sw.unituC":"µC (మైక్రోకూలుంబ్‌లు: విద్యుత్ ఆవేశం కొద్ది మొత్తాలు)","sw.unitC":"C (కూలుంబ్‌లు: విద్యుత్ ఆవేశం ప్రమాణాలు)","sw.sup1":"ఒక దారంపై మూడు పూసలు ఉన్నాయి: A, C లకు {q1}, మధ్యలోని B కి {q2}. A, B నుంచి {d} దూరంలో ఉంది; C దానికి రెట్టింపు దూరంలో ఉంది. ఆవేశాలు {uw} లో ఉన్నాయి.","sw.sup2":"సజాతి ఆవేశాలు (రెండూ + లేదా రెండూ −) దూరంగా నెట్టుకుంటాయి; విజాతి ఆవేశాలు దగ్గరికి లాక్కుంటాయి. రెట్టింపు దూరంలో బలం <b>నాలుగో వంతు</b> మాత్రమే.","sw.supNone":"ఒక ఆవేశం సున్నా, కాబట్టి విద్యుత్ బలం అసలే లేదు.","sw.supRep":"A, B ని {F} N (న్యూటన్లు){sm} తో దూరంగా నెడుతుంది. C రెట్టింపు దూరంలో ఉంది, కాబట్టి దాని బలం నాలుగో వంతు: {F2} N, వ్యతిరేక దిశలో.","sw.supAtt":"A, B ని {F} N (న్యూటన్లు){sm} తో లాగుతుంది. C రెట్టింపు దూరంలో ఉంది, కాబట్టి దాని బలం నాలుగో వంతు: {F2} N, వ్యతిరేక దిశలో.","sw.supNet":"వ్యతిరేక దిశ బలాలు తీసివేయబడతాయి: {F} − {F2} = <b>{Fn} N</b>, B పై. బలాలను ఇలా కలపడాన్ని <b>అధ్యారోపణ</b> అంటారు.","sw.supTry":"ప్రయత్నించండి: ఆవేశం q₁ ను మార్చి ఆకుపచ్చ \"నికర బలం\" బాణం మారడం చూడండి.","sw.two":"{a} కు {q1} ఆవేశం ఉంది, {b} కు {q2} ఉంది. అవి {d} దూరంలో ఉన్నాయి. ఆవేశాలు {uw} లో ఉన్నాయి.","sw.idea":"<b>సజాతి</b> ఆవేశాలు (రెండూ + లేదా రెండూ −) దూరంగా నెట్టుకుంటాయి. <b>విజాతి</b> ఆవేశాలు (+ మరియు −) దగ్గరికి లాక్కుంటాయి. రెట్టింపు దూరంలో బలం నాలుగో వంతు మాత్రమే.","sw.none":"ఒక ఆవేశం సున్నా, కాబట్టి వాటి మధ్య <b>బలం లేదు</b>.","sw.att":"ఇక్కడ గుర్తులు వ్యతిరేకం, కాబట్టి అవి <b>ఆకర్షిస్తాయి</b>. కూలుంబ్ నియమం ఒక్కొక్కదానిపై <b>{F} N</b> (న్యూటన్లు) ఇస్తుంది{sm}.","sw.rep":"ఇక్కడ గుర్తులు ఒకటే, కాబట్టి అవి <b>వికర్షిస్తాయి</b>. కూలుంబ్ నియమం ఒక్కొక్కదానిపై <b>{F} N</b> (న్యూటన్లు) ఇస్తుంది{sm}.","sw.quarter":"రెట్టింపు దూరంలో అది నాలుగో వంతుకు తగ్గుతుంది: {F2} N.","sw.why_balloon":"అందుకే రుద్దిన బెలూన్ వైపు మీ జుట్టు లేస్తుంది.","sw.why_toner":"ఇలాగే ఫోటోకాపీ యంత్రంలో టోనర్ పొడి డ్రమ్‌కు అంటుకుంటుంది.","sw.why_cloud":"లాగుడు మరీ బలంగా అయినప్పుడు మెరుపు దూకుతుంది. ఉరుములతో కూడిన వానలో ఇంట్లోనే ఉండండి.","sw.why_tv":"అందుకే తెరలు దుమ్మును అంత వేగంగా లాగుతాయి.","sw.try":"ప్రయత్నించండి: దూరం స్లైడర్‌ను కదిలించి ఆవేశాల పైన ఎరుపు \"F =\" సంఖ్య మారడం చూడండి.",
  "t7":"ఆవేశపరచే మూడు పద్ధతులు: ఘర్షణ (రుద్దితే ఎలక్ట్రాన్లు ఒక పదార్థం నుంచి మరోదానికి వెళ్తాయి), స్పర్శ (ఆవేశిత వాహకం తన ఆవేశాన్ని పంచుకుంటుంది), ప్రేరణ (దగ్గరగా ఉన్న ఆవేశిత కడ్డీ ఎలక్ట్రాన్లను దూరపు వైపుకు నెడుతుంది; ఆ వైపును భూసంధానం చేసి, భూసంధానం తీసి, తర్వాత కడ్డీ తీస్తే వస్తువుపై వ్యతిరేక ఆవేశం మిగులుతుంది). విద్యుత్ బంధకాలు ధ్రువణం మాత్రమే చెందుతాయి: వాటి అణువులు సాగుతాయి, అందుకే ఆవేశిత దువ్వెన కాగితం ముక్కలను ఆకర్షిస్తుంది. ఆవేశం వస్తే విద్యుద్దర్శిని ఆకులు విడిపోతాయి.","q8":"ధనావేశిత కడ్డీని బంధక స్టాండ్‌పై ఉన్న ఆవేశరహిత లోహ గోళం దగ్గరకు తెస్తారు. వేలితో గోళాన్ని భూసంధానం చేసి, వేలు తీసి, తర్వాత కడ్డీ తీస్తారు. గోళంపై {q} nC పరిమాణం గల ఆవేశం మిగులుతుంది. దాని గుర్తు ఏమిటి, ఎన్ని ఎలక్ట్రాన్లు కదిలాయి?","s8a":"ధన కడ్డీ భూమి నుంచి ఎలక్ట్రాన్లను గోళంలోకి ఆకర్షిస్తుంది","s8b":"భూసంధానం ముందుగా తీసినందున అదనపు ఎలక్ట్రాన్లు చిక్కుకుంటాయి: ఆవేశం రుణాత్మకం",
  "ex.beads":"📿 దారంపై మూడు ఆవేశిత పూసలు (అధ్యారోపణ)","v.FA":"A వల్ల B పై బలం, F₁","v.FC":"C వల్ల B పై బలం, F₂","v.Fn":"B పై నికర బలం","v.ne":"q₁ కోసం కదిలిన ఎలక్ట్రాన్లు (n = q ÷ e)","k.gain":"పొందింది","k.lose":"కోల్పోయింది","c.net":"నికర బలం","t1s":"B ({q2} {u}) పై: A ({q1} {u}, {r} {ru} దూరం) నుండి F₁ = {F} N; C ({q1} {u}, రెట్టింపు దూరం) నుండి వ్యతిరేక దిశలో F₂ = {F4} N. B పై నికర బలం = {Fn} N.","t2s":"అధ్యారోపణ సూత్రం: ప్రతి ఆవేశాల జంట మిగతావి లేనట్లుగానే బలం చూపుతుంది; నికర బలం విడివిడి బలాల సదిశ మొత్తం.","t4.beads":"పాఠశాల ప్రయోగశాలలో నైలాన్ దారంపై ఆవేశిత పూసలు: తోపులు సమతుల్యమయ్యే వరకు B జారుతుంది. పొడి రోజున బాగా పనిచేస్తుంది; తర్వాత పూసలను తాకి ఆవేశం పోగొట్టండి.","t5":"ఆవేశం క్వాంటీకరణం చెందినది: q = ne, ఇక్కడ e = 1.6 × 10⁻¹⁹ C. {q} {u} ఆవేశం అంటే సుమారు {n} ఎలక్ట్రాన్లు {s}.","t6":"ఆవేశం నిత్యత్వం: రుద్దడం లేదా తాకడం ఎలక్ట్రాన్లను ఒక వస్తువు నుండి మరొకదానికి మాత్రమే కదిలిస్తుంది, కాబట్టి మొత్తం ఆవేశం మారదు (ఒకదానిపై +, మరొకదానిపై సమాన −).","q1s":"బోర్డుపై: మూడు ఆవేశాలు ఒకే రేఖపై ఉన్నాయి: A = {q1} {u}, A నుండి {r} {ru} దూరంలో B = {q2} {u}, B కి అవతలివైపు రెట్టింపు దూరంలో C = {q1} {u}. B పై నికర బలం కనుగొనండి.","s1s":"B పై రెండు బలాలు వ్యతిరేక దిశల్లో ఉన్నాయి: F = F₁ − F₂ = 0.75 F₁","q5":"జుట్టుకు రుద్దిన బెలూన్ {n} × {e} ఎలక్ట్రాన్లు పొందుతుంది. దానిపై ఆవేశం ఎంత?","s5":"అది ఎలక్ట్రాన్లు పొందుతుంది, కాబట్టి దాని ఆవేశం రుణాత్మకం","q6":"రెండు ఒకేలాంటి లోహ గోళాలపై {a} µC, {b} µC ఆవేశాలు ఉన్నాయి. వాటిని తాకించి {r} m దూరంలో ఉంచారు. వాటి మధ్య బలం కనుగొనండి. (k = 9 × 10⁹ N·m²/C²)","s6":"ఆవేశం నిత్యత్వం, సమానంగా పంచుకుంటాయి: ఒక్కొక్కదానికి ({a} + {b}) ÷ 2 = {m} µC","q7":"{a} µC, {b} µC ఆవేశాలు {d} m దూరంలో ఉన్నాయి. సరిగ్గా మధ్యలో ఉంచిన 1 µC ఆవేశంపై నికర బలం కనుగొనండి. (k = 9 × 10⁹ N·m²/C²)","s7":"రెండు తోపులు వ్యతిరేకం: F = F₁ − F₂, చిన్న ఆవేశం వైపు",
  "name":"కూలుంబ్ నియమం",
  "fsub":"రెండు బిందు ఆవేశాల మధ్య బలం; k = 9 × 10⁹ N·m²/C²; సజాతి ఆవేశాలు వికర్షిస్తాయి, విజాతి ఆవేశాలు ఆకర్షిస్తాయి",
  "idea":"రెండు ఆవేశాలు వాటిని కలిపే రేఖ వెంట ఒకదాన్నొకటి నెడతాయి లేదా లాగుతాయి. బలం ఆవేశాల లబ్ధంతో పెరుగుతుంది, దూరపు వర్గంతో తగ్గుతుంది: దూరం రెట్టింపైతే బలం నాలుగో వంతు.",
  "p.q1":"ఆవేశం q₁","p.q2":"ఆవేశం q₂","p.qu":"ఆవేశపు ప్రమాణం","p.r":"దూరం r","p.ru":"దూరపు ప్రమాణం",
  "ex.balloon":"🎈 జుట్టుకు రుద్దిన బెలూన్","ex.toner":"🖨️ ఫోటోకాపీ యంత్రంలో టోనర్","ex.cloud":"⛈️ ఉరుము మేఘంలో ఆవేశాలు","ex.tv":"📺 టీవీ తెరకు అంటుకునే దుమ్ము",
  "balloon.a":"బెలూన్","balloon.b":"జుట్టు","toner.a":"డ్రమ్","toner.b":"టోనర్","cloud.a":"మేఘం పైభాగం","cloud.b":"మేఘం అడుగు","tv.a":"తెర","tv.b":"దుమ్ము",
  "v.q1":"ఆవేశం q₁","v.q2":"ఆవేశం q₂","v.r":"దూరం r","v.F":"ఒక్కొక్కదానిపై బలం","v.kind":"ఆవేశాలు","v.F2":"రెట్టింపు దూరంలో బలం",
  "k.att":"ఆకర్షిస్తాయి","k.rep":"వికర్షిస్తాయి","k.none":"బలం లేదు: ఒక ఆవేశం సున్నా",
  "t1":"{q1} {u}, {q2} {u} ఆవేశాలు, {r} {ru} దూరంలో: F = k q₁q₂ ÷ r² = {F} N.",
  "t2.att":"గుర్తులు వ్యతిరేకం, కాబట్టి ఆవేశాలు ఆకర్షించుకుంటాయి. రెండింటిపై సమాన పరిమాణంలో లాగుడు ఉంటుంది (న్యూటన్ మూడో నియమం).",
  "t2.rep":"గుర్తులు ఒకటే, కాబట్టి ఆవేశాలు వికర్షించుకుంటాయి. రెండూ సమాన బలంతో దూరంగా నెట్టబడతాయి.",
  "t2.none":"ఒక ఆవేశం సున్నా, కాబట్టి వాటి మధ్య విద్యుత్ బలం లేదు. దాని స్లైడర్‌ను సున్నా నుంచి జరపండి.",
  "t3":"అడగండి: దూరం రెట్టింపైతే బలం ఏమవుతుంది? (నాలుగో వంతు, {F2} N అవుతుంది. మూడు రెట్లు దూరంలో తొమ్మిదో వంతు.)",
  "t4.balloon":"రుద్దినప్పుడు ఎలక్ట్రాన్లు జుట్టు నుంచి బెలూన్‌కు వెళ్తాయి. బెలూన్ ఋణ, జుట్టు ధన ఆవేశం పొందుతాయి, అందుకే జుట్టు బెలూన్ వైపు లేస్తుంది. పొడి రోజున బాగా పనిచేస్తుంది.",
  "t4.toner":"ఫోటోకాపీ యంత్రం లేదా లేజర్ ప్రింటర్‌లో కాంతి పేజీ యొక్క ఆవేశ ముద్రను ఒక డ్రమ్‌పై వేస్తుంది. వ్యతిరేక ఆవేశం ఉన్న టోనర్ పొడి అక్కడ మాత్రమే అంటుకుంటుంది, తర్వాత వేడి దాన్ని కాగితంపై అదుముతుంది.",
  "t4.cloud":"తుఫాను మేఘంలో మంచు, నీరు ఢీకొని ఆవేశాలు వేరవుతాయి: తరచుగా పైన ధన, అడుగున ఋణ. లాగుడు చాలా పెరిగినప్పుడు మెరుపు దూకుతుంది. ఉరుములప్పుడు ఇంట్లోనే ఉండండి.",
  "t4.tv":"తెరపై స్థిర ఆవేశం పేరుకుపోవచ్చు, దగ్గరి దుమ్ము దానికి ఆకర్షితమవుతుంది. అందుకే తెరలు త్వరగా దుమ్ము పడతాయి. టీవీ ఆపి, పొడి మెత్తని గుడ్డతో తుడవండి.",
  "q1":"బోర్డుపై: {q1} {u}, {q2} {u} ఆవేశాలు {r} {ru} దూరంలో ఉన్నాయి. వాటి మధ్య బలం కనుగొనండి. అవి ఆకర్షించుకుంటాయా, వికర్షించుకుంటాయా?",
  "q2":"రెండు చిన్న గోళాలపై {a} µC, {b} µC ఆవేశాలు ఉన్నాయి, అవి {r} m దూరంలో ఉన్నాయి. వాటి మధ్య బలం కనుగొనండి (k = 9 × 10⁹ N·m²/C²).",
  "q3":"రెండు ఆవేశాలు {F} N బలంతో ఆకర్షించుకుంటున్నాయి. వాటి మధ్య దూరాన్ని {n} రెట్లు చేశారు. కొత్త బలం ఎంత?",
  "q4":"{a} µC, {b} µC ఆవేశాలు {F} N బలంతో వికర్షించుకుంటున్నాయి. అవి ఎంత దూరంలో ఉన్నాయి? (k = 9 × 10⁹ N·m²/C²)",
  "s3":"దూరం × {n} → బలం ÷ {n2}",
  "c.none":"బలం లేదు"
 },
 ta:{
  "sw.smAbout":" (சுமார் {F} N, மிகச் சிறிய விசை)","sw.smTiny":" (மிக மிகச் சிறிய விசை)","sw.unitnC":"nC (நானோகூலூம்: மிகச் சிறிய அளவு மின்னூட்டம்)","sw.unituC":"µC (மைக்ரோகூலூம்: சிறிய அளவு மின்னூட்டம்)","sw.unitC":"C (கூலூம்: மின்னூட்டத்தின் அலகு)","sw.sup1":"ஒரு நூலில் மூன்று மணிகள் உள்ளன: A க்கும் C க்கும் {q1}, நடுவில் உள்ள B க்கு {q2}. A, B இலிருந்து {d} தொலைவில் உள்ளது; C அதைவிட இரு மடங்கு தொலைவில் உள்ளது. மின்னூட்டங்கள் {uw} இல் உள்ளன.","sw.sup2":"ஒத்த மின்னூட்டங்கள் (இரண்டும் + அல்லது இரண்டும் −) விலகித் தள்ளுகின்றன; எதிர் மின்னூட்டங்கள் அருகே இழுக்கின்றன. இரு மடங்கு தொலைவில் விசை <b>நான்கில் ஒரு பங்கு</b> மட்டுமே.","sw.supNone":"ஒரு மின்னூட்டம் சுழி, எனவே மின் விசையே இல்லை.","sw.supRep":"A, B ஐ {F} N (நியூட்டன்){sm} விசையுடன் விலக்கித் தள்ளுகிறது. C இரு மடங்கு தொலைவில் உள்ளது, எனவே அதன் விசை நான்கில் ஒரு பங்கு: {F2} N, எதிர்த் திசையில்.","sw.supAtt":"A, B ஐ {F} N (நியூட்டன்){sm} விசையுடன் இழுக்கிறது. C இரு மடங்கு தொலைவில் உள்ளது, எனவே அதன் விசை நான்கில் ஒரு பங்கு: {F2} N, எதிர்த் திசையில்.","sw.supNet":"எதிர்த் திசை விசைகள் கழிகின்றன: {F} − {F2} = <b>{Fn} N</b>, B மீது. விசைகளை இப்படிக் கூட்டுவது <b>மேற்பொருந்துதல்</b> எனப்படும்.","sw.supTry":"முயன்று பாருங்கள்: மின்னூட்டம் q₁ ஐ மாற்றி, பச்சை \"நிகர விசை\" அம்பு மாறுவதைப் பாருங்கள்.","sw.two":"{a} இல் {q1} மின்னூட்டம் உள்ளது, {b} இல் {q2} உள்ளது. அவை {d} இடைவெளியில் உள்ளன. மின்னூட்டங்கள் {uw} இல் உள்ளன.","sw.idea":"<b>ஒத்த</b> மின்னூட்டங்கள் (இரண்டும் + அல்லது இரண்டும் −) விலகித் தள்ளுகின்றன. <b>எதிர்</b> மின்னூட்டங்கள் (+ உம் −) அருகே இழுக்கின்றன. இரு மடங்கு தொலைவில் விசை நான்கில் ஒரு பங்கு மட்டுமே.","sw.none":"ஒரு மின்னூட்டம் சுழி, எனவே அவற்றுக்கிடையே <b>விசை இல்லை</b>.","sw.att":"இங்கே குறிகள் எதிரானவை, எனவே அவை <b>கவர்கின்றன</b>. கூலூம் விதி ஒவ்வொன்றின் மீதும் <b>{F} N</b> (நியூட்டன்) தருகிறது{sm}.","sw.rep":"இங்கே குறிகள் ஒன்றே, எனவே அவை <b>விலக்குகின்றன</b>. கூலூம் விதி ஒவ்வொன்றின் மீதும் <b>{F} N</b> (நியூட்டன்) தருகிறது{sm}.","sw.quarter":"இரு மடங்கு தொலைவில் அது நான்கில் ஒரு பங்காகக் குறையும்: {F2} N.","sw.why_balloon":"அதனால்தான் தேய்த்த பலூனை நோக்கி உங்கள் முடி எழுகிறது.","sw.why_toner":"இப்படித்தான் நகலெடுக்கும் இயந்திரத்தில் டோனர் தூள் உருளையில் ஒட்டுகிறது.","sw.why_cloud":"இழுப்பு மிக வலுவாகும்போது மின்னல் தாவுகிறது. இடியுடன் கூடிய புயலில் வீட்டுக்குள்ளேயே இருங்கள்.","sw.why_tv":"அதனால்தான் திரைகள் தூசியை அவ்வளவு விரைவாக இழுக்கின்றன.","sw.try":"முயன்று பாருங்கள்: இடைவெளி நகர்த்தியை நகர்த்தி, மின்னூட்டங்களுக்கு மேலே உள்ள சிவப்பு \"F =\" எண் மாறுவதைப் பாருங்கள்.",
  "t7":"மின்னூட்டும் மூன்று வழிகள்: உராய்வு (தேய்த்தல் எலக்ட்ரான்களை ஒரு பொருளிலிருந்து மற்றொன்றுக்கு நகர்த்துகிறது), தொடுதல் (மின்னூட்டக் கடத்தி தன் மின்னூட்டத்தைப் பகிர்கிறது), தூண்டல் (அருகிலுள்ள மின்னூட்டக் கோல் எலக்ட்ரான்களைத் தொலைப் பக்கத்துக்குத் தள்ளுகிறது; அப்பக்கத்தைப் புவியிணைத்து, இணைப்பை நீக்கி, பின் கோலை நீக்கினால் பொருளில் எதிர் மின்னூட்டம் தங்கும்). காப்பான்கள் முனைவாக்கம் மட்டும் அடைகின்றன: அவற்றின் மூலக்கூறுகள் நீள்கின்றன, அதனால்தான் மின்னூட்டச் சீப்பு காகிதத் துண்டுகளை ஈர்க்கிறது. மின்னூட்டம் பெற்றால் மின்காட்டியின் இலைகள் விரிகின்றன.","q8":"நேர் மின்னூட்டக் கோல் காப்புத் தாங்கியின் மீதுள்ள மின்னூட்டமற்ற உலோகக் கோளத்தின் அருகே பிடிக்கப்படுகிறது. விரலால் கோளம் புவியிணைக்கப்பட்டு, விரல் நீக்கப்பட்டு, பின் கோல் அகற்றப்படுகிறது. கோளத்தில் {q} nC அளவு மின்னூட்டம் தங்குகிறது. அதன் குறி என்ன, எத்தனை எலக்ட்ரான்கள் நகர்ந்தன?","s8a":"நேர் கோல் புவியிலிருந்து எலக்ட்ரான்களைக் கோளத்துக்குள் ஈர்க்கிறது","s8b":"புவியிணைப்பை முதலில் நீக்குவதால் கூடுதல் எலக்ட்ரான்கள் சிக்குகின்றன: மின்னூட்டம் எதிர்",
  "ex.beads":"📿 நூலில் மூன்று மின்னூட்ட மணிகள் (மேற்பொருந்துதல்)","v.FA":"A ஆல் B மீது விசை, F₁","v.FC":"C ஆல் B மீது விசை, F₂","v.Fn":"B மீது நிகர விசை","v.ne":"q₁ க்காக நகர்ந்த எலக்ட்ரான்கள் (n = q ÷ e)","k.gain":"பெற்றது","k.lose":"இழந்தது","c.net":"நிகர விசை","t1s":"B ({q2} {u}) மீது: A ({q1} {u}, {r} {ru} தொலைவு) தருவது F₁ = {F} N; C ({q1} {u}, இரு மடங்கு தொலைவு) எதிர்த் திசையில் தருவது F₂ = {F4} N. B மீது நிகர விசை = {Fn} N.","t2s":"மேற்பொருந்துதல் தத்துவம்: ஒவ்வொரு மின்னூட்ட ஜோடியும் மற்றவை இல்லாதது போலவே விசை செலுத்துகிறது; நிகர விசை தனித்தனி விசைகளின் வெக்டர் கூடுதல்.","t4.beads":"பள்ளி ஆய்வகத்தில் நைலான் நூலில் மின்னூட்ட மணிகள்: தள்ளுவிசைகள் சமநிலை அடையும் வரை B நழுவுகிறது. உலர்ந்த நாளில் நன்றாக வேலை செய்யும்; பிறகு மணிகளைத் தொட்டு மின்னூட்டம் நீக்குங்கள்.","t5":"மின்னூட்டம் குவாண்டமாக்கப்பட்டது: q = ne, இங்கு e = 1.6 × 10⁻¹⁹ C. {q} {u} மின்னூட்டம் என்றால் சுமார் {n} எலக்ட்ரான்கள் {s}.","t6":"மின்னூட்டம் மாறாதது: தேய்த்தல் அல்லது தொடுதல் எலக்ட்ரான்களை ஒரு பொருளிலிருந்து மற்றொன்றுக்கு நகர்த்த மட்டுமே செய்யும்; எனவே மொத்த மின்னூட்டம் மாறாது (ஒன்றில் +, மற்றொன்றில் சமமான −).","q1s":"பலகையில்: மூன்று மின்னூட்டங்கள் ஒரே கோட்டில்: A = {q1} {u}, A இலிருந்து {r} {ru} தொலைவில் B = {q2} {u}, B இன் மறுபுறம் இரு மடங்கு தொலைவில் C = {q1} {u}. B மீது நிகர விசையைக் காண்க.","s1s":"B மீதான இரு விசைகளும் எதிர்த் திசைகளில்: F = F₁ − F₂ = 0.75 F₁","q5":"முடியில் தேய்த்த பலூன் {n} × {e} எலக்ட்ரான்களைப் பெறுகிறது. அதன் மின்னூட்டம் என்ன?","s5":"அது எலக்ட்ரான்களைப் பெறுவதால் மின்னூட்டம் எதிர்க்குறி","q6":"இரு ஒரே மாதிரியான உலோகக் கோளங்களில் {a} µC, {b} µC மின்னூட்டங்கள். அவற்றைத் தொடவைத்து {r} m இடைவெளியில் வைக்கிறோம். அவற்றுக்கிடையே விசையைக் காண்க. (k = 9 × 10⁹ N·m²/C²)","s6":"மின்னூட்டம் மாறாது, சமமாகப் பகிரப்படுகிறது: ஒவ்வொன்றுக்கும் ({a} + {b}) ÷ 2 = {m} µC","q7":"{a} µC, {b} µC மின்னூட்டங்கள் {d} m இடைவெளியில் உள்ளன. சரியாக நடுவில் வைக்கப்பட்ட 1 µC மின்னூட்டத்தின் மீது நிகர விசையைக் காண்க. (k = 9 × 10⁹ N·m²/C²)","s7":"இரு தள்ளுவிசைகளும் எதிரானவை: F = F₁ − F₂, சிறிய மின்னூட்டம் நோக்கி",
  "name":"கூலூம் விதி",
  "fsub":"இரண்டு புள்ளி மின்னூட்டங்களுக்கு இடையிலான விசை; k = 9 × 10⁹ N·m²/C²; ஒத்த மின்னூட்டங்கள் விலக்கும், வேறுபட்டவை ஈர்க்கும்",
  "idea":"இரண்டு மின்னூட்டங்கள் அவற்றை இணைக்கும் கோட்டின் வழியே ஒன்றையொன்று தள்ளும் அல்லது இழுக்கும். விசை மின்னூட்டங்களின் பெருக்கத்துடன் கூடும், தொலைவின் இருமடியுடன் குறையும்: தொலைவு இரு மடங்கானால் விசை நான்கில் ஒரு பங்கு.",
  "p.q1":"மின்னூட்டம் q₁","p.q2":"மின்னூட்டம் q₂","p.qu":"மின்னூட்ட அலகு","p.r":"தொலைவு r","p.ru":"தொலைவு அலகு",
  "ex.balloon":"🎈 முடியில் தேய்த்த பலூன்","ex.toner":"🖨️ நகலெடுக்கும் இயந்திரத்தில் டோனர்","ex.cloud":"⛈️ இடி மேகத்தில் மின்னூட்டங்கள்","ex.tv":"📺 டிவி திரையில் ஒட்டும் தூசு",
  "balloon.a":"பலூன்","balloon.b":"முடி","toner.a":"உருளை","toner.b":"டோனர்","cloud.a":"மேகத்தின் மேல்","cloud.b":"மேகத்தின் அடி","tv.a":"திரை","tv.b":"தூசு",
  "v.q1":"மின்னூட்டம் q₁","v.q2":"மின்னூட்டம் q₂","v.r":"தொலைவு r","v.F":"ஒவ்வொன்றின் மீதும் விசை","v.kind":"மின்னூட்டங்கள்","v.F2":"இரு மடங்கு தொலைவில் விசை",
  "k.att":"ஈர்க்கின்றன","k.rep":"விலக்குகின்றன","k.none":"விசை இல்லை: ஒரு மின்னூட்டம் சுழி",
  "t1":"{q1} {u}, {q2} {u} மின்னூட்டங்கள், {r} {ru} தொலைவில்: F = k q₁q₂ ÷ r² = {F} N.",
  "t2.att":"குறிகள் எதிரானவை, எனவே மின்னூட்டங்கள் ஈர்க்கின்றன. இரண்டும் சம அளவு இழுவிசையை உணர்கின்றன (நியூட்டனின் மூன்றாம் விதி).",
  "t2.rep":"குறிகள் ஒன்றே, எனவே மின்னூட்டங்கள் விலக்குகின்றன. இரண்டும் சம அளவு விசையால் விலகித் தள்ளப்படுகின்றன.",
  "t2.none":"ஒரு மின்னூட்டம் சுழி, எனவே அவற்றுக்கிடையே மின் விசை இல்லை. அதன் நகர்த்தியைச் சுழியிலிருந்து நகர்த்துங்கள்.",
  "t3":"கேளுங்கள்: தொலைவு இரு மடங்கானால் விசைக்கு என்ன ஆகும்? (நான்கில் ஒரு பங்காக, {F2} N ஆகக் குறையும். மூன்று மடங்கு தொலைவில் ஒன்பதில் ஒரு பங்கு.)",
  "t4.balloon":"தேய்க்கும்போது எலக்ட்ரான்கள் முடியிலிருந்து பலூனுக்குச் செல்கின்றன. பலூன் எதிர் மின்னூட்டமும் முடி நேர் மின்னூட்டமும் பெறுகின்றன; எனவே முடி பலூனை நோக்கி எழுகிறது. வறண்ட நாளில் நன்றாக வேலை செய்யும்.",
  "t4.toner":"நகலெடுக்கும் இயந்திரம் அல்லது லேசர் அச்சுப்பொறியில், ஒளி பக்கத்தின் மின்னூட்டப் படிவை ஓர் உருளையில் உருவாக்குகிறது. எதிர் மின்னூட்டம் கொண்ட டோனர் தூள் அங்கே மட்டும் ஒட்டுகிறது; பின் வெப்பம் அதைத் தாளில் பதிக்கிறது.",
  "t4.cloud":"புயல் மேகத்தில் பனியும் நீரும் மோதி மின்னூட்டங்கள் பிரிகின்றன: பெரும்பாலும் மேலே நேர், அடியில் எதிர். இழுவிசை மிக அதிகமானால் மின்னல் பாய்கிறது. இடியுடன் மழையின்போது வீட்டுக்குள் இருங்கள்.",
  "t4.tv":"திரையில் நிலை மின்னூட்டம் சேரலாம்; அருகிலுள்ள தூசு அதை நோக்கி இழுக்கப்படுகிறது. அதனால்தான் திரைகள் விரைவில் தூசு படிகின்றன. டிவியை அணைத்து, உலர்ந்த மென்மையான துணியால் துடையுங்கள்.",
  "q1":"பலகையில்: {q1} {u}, {q2} {u} மின்னூட்டங்கள் {r} {ru} தொலைவில் உள்ளன. அவற்றுக்கிடையிலான விசையைக் காண்க. அவை ஈர்க்குமா, விலக்குமா?",
  "q2":"இரண்டு சிறிய கோளங்களில் {a} µC, {b} µC மின்னூட்டம் உள்ளது; அவை {r} m தொலைவில் உள்ளன. அவற்றுக்கிடையிலான விசையைக் காண்க (k = 9 × 10⁹ N·m²/C²).",
  "q3":"இரண்டு மின்னூட்டங்கள் {F} N விசையுடன் ஈர்க்கின்றன. அவற்றுக்கிடையிலான தொலைவு {n} மடங்காக்கப்படுகிறது. புதிய விசை என்ன?",
  "q4":"{a} µC, {b} µC மின்னூட்டங்கள் {F} N விசையுடன் விலக்குகின்றன. அவை எவ்வளவு தொலைவில் உள்ளன? (k = 9 × 10⁹ N·m²/C²)",
  "s3":"தொலைவு × {n} → விசை ÷ {n2}",
  "c.none":"விசை இல்லை"
 },
 kn:{
  "sw.smAbout":" (ಸುಮಾರು {F} N, ತುಂಬಾ ಸಣ್ಣ ಬಲ)","sw.smTiny":" (ಅತಿ ಅತಿ ಸಣ್ಣ ಬಲ)","sw.unitnC":"nC (ನ್ಯಾನೋಕೂಲಂಬ್: ವಿದ್ಯುದಾವೇಶದ ತುಂಬಾ ಸಣ್ಣ ಪ್ರಮಾಣ)","sw.unituC":"µC (ಮೈಕ್ರೋಕೂಲಂಬ್: ವಿದ್ಯುದಾವೇಶದ ಸಣ್ಣ ಪ್ರಮಾಣ)","sw.unitC":"C (ಕೂಲಂಬ್: ವಿದ್ಯುದಾವೇಶದ ಏಕಮಾನ)","sw.sup1":"ಒಂದು ದಾರದ ಮೇಲೆ ಮೂರು ಮಣಿಗಳಿವೆ: A ಮತ್ತು C ಗೆ {q1}, ನಡುವಿನ B ಗೆ {q2}. A, B ಯಿಂದ {d} ದೂರದಲ್ಲಿದೆ; C ಅದರ ಎರಡರಷ್ಟು ದೂರದಲ್ಲಿದೆ. ಆವೇಶಗಳು {uw} ನಲ್ಲಿವೆ.","sw.sup2":"ಸಜಾತೀಯ ಆವೇಶಗಳು (ಎರಡೂ + ಅಥವಾ ಎರಡೂ −) ದೂರ ತಳ್ಳುತ್ತವೆ; ವಿಜಾತೀಯ ಆವೇಶಗಳು ಹತ್ತಿರ ಸೆಳೆಯುತ್ತವೆ. ಎರಡರಷ್ಟು ದೂರದಲ್ಲಿ ಬಲ <b>ಕಾಲು ಭಾಗ</b> ಮಾತ್ರ.","sw.supNone":"ಒಂದು ಆವೇಶ ಶೂನ್ಯ, ಆದ್ದರಿಂದ ವಿದ್ಯುತ್ ಬಲವೇ ಇಲ್ಲ.","sw.supRep":"A, B ಯನ್ನು {F} N (ನ್ಯೂಟನ್){sm} ಬಲದಿಂದ ದೂರ ತಳ್ಳುತ್ತದೆ. C ಎರಡರಷ್ಟು ದೂರದಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಅದರ ಬಲ ಕಾಲು ಭಾಗ: {F2} N, ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ.","sw.supAtt":"A, B ಯನ್ನು {F} N (ನ್ಯೂಟನ್){sm} ಬಲದಿಂದ ಸೆಳೆಯುತ್ತದೆ. C ಎರಡರಷ್ಟು ದೂರದಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಅದರ ಬಲ ಕಾಲು ಭಾಗ: {F2} N, ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ.","sw.supNet":"ವಿರುದ್ಧ ದಿಕ್ಕಿನ ಬಲಗಳು ಕಳೆಯುತ್ತವೆ: {F} − {F2} = <b>{Fn} N</b>, B ಮೇಲೆ. ಬಲಗಳನ್ನು ಹೀಗೆ ಕೂಡಿಸುವುದನ್ನು <b>ಅಧ್ಯಾರೋಪಣ</b> ಎನ್ನುತ್ತಾರೆ.","sw.supTry":"ಪ್ರಯತ್ನಿಸಿ: ಆವೇಶ q₁ ಅನ್ನು ಬದಲಿಸಿ ಹಸಿರು \"ನಿವ್ವಳ ಬಲ\" ಬಾಣ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.two":"{a} ಗೆ {q1} ಆವೇಶವಿದೆ, {b} ಗೆ {q2} ಇದೆ. ಅವು {d} ದೂರದಲ್ಲಿವೆ. ಆವೇಶಗಳು {uw} ನಲ್ಲಿವೆ.","sw.idea":"<b>ಸಜಾತೀಯ</b> ಆವೇಶಗಳು (ಎರಡೂ + ಅಥವಾ ಎರಡೂ −) ದೂರ ತಳ್ಳುತ್ತವೆ. <b>ವಿಜಾತೀಯ</b> ಆವೇಶಗಳು (+ ಮತ್ತು −) ಹತ್ತಿರ ಸೆಳೆಯುತ್ತವೆ. ಎರಡರಷ್ಟು ದೂರದಲ್ಲಿ ಬಲ ಕಾಲು ಭಾಗ ಮಾತ್ರ.","sw.none":"ಒಂದು ಆವೇಶ ಶೂನ್ಯ, ಆದ್ದರಿಂದ ಅವುಗಳ ನಡುವೆ <b>ಬಲ ಇಲ್ಲ</b>.","sw.att":"ಇಲ್ಲಿ ಚಿಹ್ನೆಗಳು ವಿರುದ್ಧ, ಆದ್ದರಿಂದ ಅವು <b>ಆಕರ್ಷಿಸುತ್ತವೆ</b>. ಕೂಲಂಬ್ ನಿಯಮ ಪ್ರತಿಯೊಂದರ ಮೇಲೆ <b>{F} N</b> (ನ್ಯೂಟನ್) ನೀಡುತ್ತದೆ{sm}.","sw.rep":"ಇಲ್ಲಿ ಚಿಹ್ನೆಗಳು ಒಂದೇ, ಆದ್ದರಿಂದ ಅವು <b>ವಿಕರ್ಷಿಸುತ್ತವೆ</b>. ಕೂಲಂಬ್ ನಿಯಮ ಪ್ರತಿಯೊಂದರ ಮೇಲೆ <b>{F} N</b> (ನ್ಯೂಟನ್) ನೀಡುತ್ತದೆ{sm}.","sw.quarter":"ಎರಡರಷ್ಟು ದೂರದಲ್ಲಿ ಅದು ಕಾಲು ಭಾಗಕ್ಕೆ ಇಳಿಯುತ್ತದೆ: {F2} N.","sw.why_balloon":"ಅದಕ್ಕೇ ಉಜ್ಜಿದ ಬಲೂನಿನ ಕಡೆಗೆ ನಿಮ್ಮ ಕೂದಲು ಏಳುತ್ತದೆ.","sw.why_toner":"ಹೀಗೆಯೇ ಫೋಟೋಕಾಪಿ ಯಂತ್ರದಲ್ಲಿ ಟೋನರ್ ಪುಡಿ ಡ್ರಮ್‌ಗೆ ಅಂಟುತ್ತದೆ.","sw.why_cloud":"ಸೆಳೆತ ತುಂಬಾ ಬಲವಾದಾಗ ಮಿಂಚು ಜಿಗಿಯುತ್ತದೆ. ಗುಡುಗು ಸಹಿತ ಮಳೆಯಲ್ಲಿ ಮನೆಯೊಳಗೇ ಇರಿ.","sw.why_tv":"ಅದಕ್ಕೇ ಪರದೆಗಳು ಧೂಳನ್ನು ಅಷ್ಟು ಬೇಗ ಸೆಳೆಯುತ್ತವೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ದೂರದ ಸ್ಲೈಡರ್ ಅನ್ನು ಸರಿಸಿ ಆವೇಶಗಳ ಮೇಲಿನ ಕೆಂಪು \"F =\" ಸಂಖ್ಯೆ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "t7":"ಆವೇಶಗೊಳಿಸುವ ಮೂರು ವಿಧಾನಗಳು: ಘರ್ಷಣೆ (ಉಜ್ಜುವಿಕೆ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಒಂದು ವಸ್ತುವಿನಿಂದ ಇನ್ನೊಂದಕ್ಕೆ ಸಾಗಿಸುತ್ತದೆ), ಸಂಪರ್ಕ (ಆವೇಶಿತ ವಾಹಕ ತನ್ನ ಆವೇಶ ಹಂಚುತ್ತದೆ), ಪ್ರೇರಣೆ (ಹತ್ತಿರದ ಆವೇಶಿತ ಸರಳು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ದೂರದ ಬದಿಗೆ ತಳ್ಳುತ್ತದೆ; ಆ ಬದಿಯನ್ನು ಭೂಸಂಪರ್ಕಿಸಿ, ಸಂಪರ್ಕ ತೆಗೆದು, ನಂತರ ಸರಳು ತೆಗೆದರೆ ವಸ್ತುವಿನಲ್ಲಿ ವಿರುದ್ಧ ಆವೇಶ ಉಳಿಯುತ್ತದೆ). ಅವಾಹಕಗಳು ಧ್ರುವೀಕರಣ ಮಾತ್ರ ಹೊಂದುತ್ತವೆ: ಅವುಗಳ ಅಣುಗಳು ಹಿಗ್ಗುತ್ತವೆ, ಅದಕ್ಕೇ ಆವೇಶಿತ ಬಾಚಣಿಗೆ ಕಾಗದದ ಚೂರುಗಳನ್ನು ಎತ್ತುತ್ತದೆ. ಆವೇಶಗೊಂಡಾಗ ವಿದ್ಯುದ್ದರ್ಶಕದ ಎಲೆಗಳು ಹರಡುತ್ತವೆ.","q8":"ಧನಾವೇಶಿತ ಸರಳನ್ನು ಅವಾಹಕ ಆಧಾರದ ಮೇಲಿನ ಆವೇಶರಹಿತ ಲೋಹದ ಗೋಳದ ಬಳಿ ಹಿಡಿಯಲಾಗಿದೆ. ಬೆರಳಿನಿಂದ ಗೋಳವನ್ನು ಭೂಸಂಪರ್ಕಿಸಿ, ಬೆರಳು ತೆಗೆದು, ನಂತರ ಸರಳು ತೆಗೆಯಲಾಗುತ್ತದೆ. ಗೋಳದಲ್ಲಿ {q} nC ಪರಿಮಾಣದ ಆವೇಶ ಉಳಿಯುತ್ತದೆ. ಅದರ ಚಿಹ್ನೆ ಏನು, ಎಷ್ಟು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಸಾಗಿದವು?","s8a":"ಧನ ಸರಳು ಭೂಮಿಯಿಂದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಗೋಳದೊಳಕ್ಕೆ ಆಕರ್ಷಿಸುತ್ತದೆ","s8b":"ಭೂಸಂಪರ್ಕವನ್ನು ಮೊದಲು ತೆಗೆದದ್ದರಿಂದ ಹೆಚ್ಚುವರಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಸಿಕ್ಕಿಕೊಳ್ಳುತ್ತವೆ: ಆವೇಶ ಋಣಾತ್ಮಕ",
  "ex.beads":"📿 ದಾರದ ಮೇಲೆ ಮೂರು ಆವೇಶಿತ ಮಣಿಗಳು (ಅಧ್ಯಾರೋಪಣ)","v.FA":"A ಯಿಂದ B ಮೇಲಿನ ಬಲ, F₁","v.FC":"C ಯಿಂದ B ಮೇಲಿನ ಬಲ, F₂","v.Fn":"B ಮೇಲಿನ ನಿವ್ವಳ ಬಲ","v.ne":"q₁ ಗಾಗಿ ಸಾಗಿದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು (n = q ÷ e)","k.gain":"ಪಡೆದಿದೆ","k.lose":"ಕಳೆದುಕೊಂಡಿದೆ","c.net":"ನಿವ್ವಳ ಬಲ","t1s":"B ({q2} {u}) ಮೇಲೆ: A ({q1} {u}, {r} {ru} ದೂರ) ಯಿಂದ F₁ = {F} N; C ({q1} {u}, ಎರಡರಷ್ಟು ದೂರ) ಯಿಂದ ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ F₂ = {F4} N. B ಮೇಲಿನ ನಿವ್ವಳ ಬಲ = {Fn} N.","t2s":"ಅಧ್ಯಾರೋಪಣ ತತ್ವ: ಪ್ರತಿ ಆವೇಶ ಜೋಡಿಯೂ ಉಳಿದವು ಇಲ್ಲದಂತೆಯೇ ಬಲ ಬೀರುತ್ತದೆ; ನಿವ್ವಳ ಬಲ ಪ್ರತ್ಯೇಕ ಬಲಗಳ ಸದಿಶ ಮೊತ್ತ.","t4.beads":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ನೈಲಾನ್ ದಾರದ ಮೇಲೆ ಆವೇಶಿತ ಮಣಿಗಳು: ತಳ್ಳುಬಲಗಳು ಸಮತೋಲನಕ್ಕೆ ಬರುವವರೆಗೆ B ಜಾರುತ್ತದೆ. ಒಣ ದಿನ ಚೆನ್ನಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ; ನಂತರ ಮಣಿಗಳನ್ನು ಮುಟ್ಟಿ ಆವೇಶ ತೆಗೆಯಿರಿ.","t5":"ಆವೇಶ ಕ್ವಾಂಟೀಕೃತ: q = ne, ಇಲ್ಲಿ e = 1.6 × 10⁻¹⁹ C. {q} {u} ಆವೇಶ ಎಂದರೆ ಸುಮಾರು {n} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು {s}.","t6":"ಆವೇಶ ಸಂರಕ್ಷಿತ: ಉಜ್ಜುವುದು ಅಥವಾ ಮುಟ್ಟುವುದು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಒಂದು ವಸ್ತುವಿನಿಂದ ಇನ್ನೊಂದಕ್ಕೆ ಸಾಗಿಸುತ್ತದೆ ಅಷ್ಟೇ; ಆದ್ದರಿಂದ ಒಟ್ಟು ಆವೇಶ ಬದಲಾಗುವುದಿಲ್ಲ (ಒಂದರ ಮೇಲೆ +, ಇನ್ನೊಂದರ ಮೇಲೆ ಸಮ −).","q1s":"ಫಲಕದಲ್ಲಿ: ಮೂರು ಆವೇಶಗಳು ಒಂದೇ ರೇಖೆಯಲ್ಲಿವೆ: A = {q1} {u}, A ಯಿಂದ {r} {ru} ದೂರದಲ್ಲಿ B = {q2} {u}, B ಯ ಆಚೆ ಎರಡರಷ್ಟು ದೂರದಲ್ಲಿ C = {q1} {u}. B ಮೇಲಿನ ನಿವ್ವಳ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ.","s1s":"B ಮೇಲಿನ ಎರಡು ಬಲಗಳು ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಲ್ಲಿವೆ: F = F₁ − F₂ = 0.75 F₁","q5":"ಕೂದಲಿಗೆ ಉಜ್ಜಿದ ಬಲೂನ್ {n} × {e} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಪಡೆಯುತ್ತದೆ. ಅದರ ಆವೇಶ ಎಷ್ಟು?","s5":"ಅದು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಪಡೆಯುವುದರಿಂದ ಆವೇಶ ಋಣ","q6":"ಎರಡು ಒಂದೇ ರೀತಿಯ ಲೋಹದ ಗೋಳಗಳ ಮೇಲೆ {a} µC, {b} µC ಆವೇಶಗಳಿವೆ. ಅವನ್ನು ಮುಟ್ಟಿಸಿ {r} m ದೂರದಲ್ಲಿ ಇಡಲಾಗಿದೆ. ಅವುಗಳ ನಡುವಿನ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ. (k = 9 × 10⁹ N·m²/C²)","s6":"ಆವೇಶ ಸಂರಕ್ಷಿತ, ಸಮವಾಗಿ ಹಂಚಿಕೆಯಾಗುತ್ತದೆ: ಪ್ರತಿಯೊಂದಕ್ಕೂ ({a} + {b}) ÷ 2 = {m} µC","q7":"{a} µC ಮತ್ತು {b} µC ಆವೇಶಗಳು {d} m ಅಂತರದಲ್ಲಿವೆ. ನಿಖರ ಮಧ್ಯದಲ್ಲಿ ಇಟ್ಟ 1 µC ಆವೇಶದ ಮೇಲಿನ ನಿವ್ವಳ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ. (k = 9 × 10⁹ N·m²/C²)","s7":"ಎರಡು ತಳ್ಳುಬಲಗಳು ವಿರುದ್ಧ: F = F₁ − F₂, ಚಿಕ್ಕ ಆವೇಶದ ಕಡೆಗೆ",
  "name":"ಕೂಲಂಬ್ ನಿಯಮ",
  "fsub":"ಎರಡು ಬಿಂದು ಆವೇಶಗಳ ನಡುವಿನ ಬಲ; k = 9 × 10⁹ N·m²/C²; ಸಜಾತೀಯ ಆವೇಶಗಳು ವಿಕರ್ಷಿಸುತ್ತವೆ, ವಿಜಾತೀಯ ಆವೇಶಗಳು ಆಕರ್ಷಿಸುತ್ತವೆ",
  "idea":"ಎರಡು ಆವೇಶಗಳು ಅವನ್ನು ಸೇರಿಸುವ ರೇಖೆಯ ಉದ್ದಕ್ಕೂ ಒಂದನ್ನೊಂದು ತಳ್ಳುತ್ತವೆ ಅಥವಾ ಎಳೆಯುತ್ತವೆ. ಬಲವು ಆವೇಶಗಳ ಗುಣಲಬ್ಧದೊಂದಿಗೆ ಹೆಚ್ಚುತ್ತದೆ, ದೂರದ ವರ್ಗದೊಂದಿಗೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ: ದೂರ ಎರಡರಷ್ಟಾದರೆ ಬಲ ನಾಲ್ಕನೇ ಒಂದು ಭಾಗ.",
  "p.q1":"ಆವೇಶ q₁","p.q2":"ಆವೇಶ q₂","p.qu":"ಆವೇಶದ ಏಕಮಾನ","p.r":"ದೂರ r","p.ru":"ದೂರದ ಏಕಮಾನ",
  "ex.balloon":"🎈 ಕೂದಲಿಗೆ ಉಜ್ಜಿದ ಬಲೂನ್","ex.toner":"🖨️ ಫೋಟೋಕಾಪಿ ಯಂತ್ರದಲ್ಲಿ ಟೋನರ್","ex.cloud":"⛈️ ಗುಡುಗು ಮೋಡದಲ್ಲಿ ಆವೇಶಗಳು","ex.tv":"📺 ಟಿವಿ ಪರದೆಗೆ ಅಂಟುವ ಧೂಳು",
  "balloon.a":"ಬಲೂನ್","balloon.b":"ಕೂದಲು","toner.a":"ಡ್ರಮ್","toner.b":"ಟೋನರ್","cloud.a":"ಮೋಡದ ಮೇಲ್ಭಾಗ","cloud.b":"ಮೋಡದ ತಳ","tv.a":"ಪರದೆ","tv.b":"ಧೂಳು",
  "v.q1":"ಆವೇಶ q₁","v.q2":"ಆವೇಶ q₂","v.r":"ದೂರ r","v.F":"ಪ್ರತಿಯೊಂದರ ಮೇಲಿನ ಬಲ","v.kind":"ಆವೇಶಗಳು","v.F2":"ಎರಡರಷ್ಟು ದೂರದಲ್ಲಿ ಬಲ",
  "k.att":"ಆಕರ್ಷಿಸುತ್ತವೆ","k.rep":"ವಿಕರ್ಷಿಸುತ್ತವೆ","k.none":"ಬಲ ಇಲ್ಲ: ಒಂದು ಆವೇಶ ಸೊನ್ನೆ",
  "t1":"{q1} {u} ಮತ್ತು {q2} {u} ಆವೇಶಗಳು, {r} {ru} ದೂರದಲ್ಲಿ: F = k q₁q₂ ÷ r² = {F} N.",
  "t2.att":"ಚಿಹ್ನೆಗಳು ವಿರುದ್ಧ, ಆದ್ದರಿಂದ ಆವೇಶಗಳು ಆಕರ್ಷಿಸುತ್ತವೆ. ಎರಡರ ಮೇಲೂ ಸಮಾನ ಪ್ರಮಾಣದ ಎಳೆತ ಇರುತ್ತದೆ (ನ್ಯೂಟನ್‌ನ ಮೂರನೇ ನಿಯಮ).",
  "t2.rep":"ಚಿಹ್ನೆಗಳು ಒಂದೇ, ಆದ್ದರಿಂದ ಆವೇಶಗಳು ವಿಕರ್ಷಿಸುತ್ತವೆ. ಎರಡೂ ಸಮಾನ ಬಲದಿಂದ ದೂರ ತಳ್ಳಲ್ಪಡುತ್ತವೆ.",
  "t2.none":"ಒಂದು ಆವೇಶ ಸೊನ್ನೆ, ಆದ್ದರಿಂದ ಅವುಗಳ ನಡುವೆ ವಿದ್ಯುತ್ ಬಲ ಇಲ್ಲ. ಅದರ ಸ್ಲೈಡರ್ ಅನ್ನು ಸೊನ್ನೆಯಿಂದ ಸರಿಸಿ.",
  "t3":"ಕೇಳಿ: ದೂರ ಎರಡರಷ್ಟಾದರೆ ಬಲಕ್ಕೆ ಏನಾಗುತ್ತದೆ? (ನಾಲ್ಕನೇ ಒಂದು ಭಾಗ, {F2} N ಆಗುತ್ತದೆ. ಮೂರರಷ್ಟು ದೂರದಲ್ಲಿ ಒಂಬತ್ತನೇ ಒಂದು ಭಾಗ.)",
  "t4.balloon":"ಉಜ್ಜಿದಾಗ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಕೂದಲಿನಿಂದ ಬಲೂನಿಗೆ ಹೋಗುತ್ತವೆ. ಬಲೂನ್ ಋಣ, ಕೂದಲು ಧನ ಆವೇಶ ಪಡೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಕೂದಲು ಬಲೂನಿನತ್ತ ಏಳುತ್ತದೆ. ಒಣ ದಿನದಲ್ಲಿ ಚೆನ್ನಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
  "t4.toner":"ಫೋಟೋಕಾಪಿ ಯಂತ್ರ ಅಥವಾ ಲೇಸರ್ ಪ್ರಿಂಟರ್‌ನಲ್ಲಿ ಬೆಳಕು ಪುಟದ ಆವೇಶ ಮುದ್ರೆಯನ್ನು ಒಂದು ಡ್ರಮ್ ಮೇಲೆ ಮೂಡಿಸುತ್ತದೆ. ವಿರುದ್ಧ ಆವೇಶದ ಟೋನರ್ ಪುಡಿ ಅಲ್ಲಿ ಮಾತ್ರ ಅಂಟುತ್ತದೆ, ನಂತರ ಶಾಖ ಅದನ್ನು ಕಾಗದದ ಮೇಲೆ ಒತ್ತುತ್ತದೆ.",
  "t4.cloud":"ಬಿರುಗಾಳಿ ಮೋಡದಲ್ಲಿ ಮಂಜುಗಡ್ಡೆ ಮತ್ತು ನೀರು ಡಿಕ್ಕಿ ಹೊಡೆದು ಆವೇಶಗಳು ಬೇರ್ಪಡುತ್ತವೆ: ಹೆಚ್ಚಾಗಿ ಮೇಲೆ ಧನ, ತಳದಲ್ಲಿ ಋಣ. ಎಳೆತ ತುಂಬಾ ಹೆಚ್ಚಾದಾಗ ಮಿಂಚು ಹಾರುತ್ತದೆ. ಗುಡುಗು ಸಹಿತ ಮಳೆಯಲ್ಲಿ ಮನೆಯೊಳಗೆ ಇರಿ.",
  "t4.tv":"ಪರದೆಯ ಮೇಲೆ ಸ್ಥಿರ ಆವೇಶ ಸಂಗ್ರಹವಾಗಬಹುದು, ಹತ್ತಿರದ ಧೂಳು ಅದರತ್ತ ಎಳೆಯಲ್ಪಡುತ್ತದೆ. ಅದಕ್ಕೇ ಪರದೆಗಳು ಬೇಗ ಧೂಳಾಗುತ್ತವೆ. ಟಿವಿ ಆರಿಸಿ, ಒಣ ಮೃದು ಬಟ್ಟೆಯಿಂದ ಒರೆಸಿ.",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {q1} {u} ಮತ್ತು {q2} {u} ಆವೇಶಗಳು {r} {ru} ದೂರದಲ್ಲಿವೆ. ಅವುಗಳ ನಡುವಿನ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ. ಅವು ಆಕರ್ಷಿಸುತ್ತವೆಯೇ, ವಿಕರ್ಷಿಸುತ್ತವೆಯೇ?",
  "q2":"ಎರಡು ಸಣ್ಣ ಗೋಳಗಳ ಮೇಲೆ {a} µC ಮತ್ತು {b} µC ಆವೇಶ ಇದೆ, ಅವು {r} m ದೂರದಲ್ಲಿವೆ. ಅವುಗಳ ನಡುವಿನ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ (k = 9 × 10⁹ N·m²/C²).",
  "q3":"ಎರಡು ಆವೇಶಗಳು {F} N ಬಲದಿಂದ ಆಕರ್ಷಿಸುತ್ತವೆ. ಅವುಗಳ ನಡುವಿನ ದೂರವನ್ನು {n} ಪಟ್ಟು ಮಾಡಲಾಗಿದೆ. ಹೊಸ ಬಲ ಎಷ್ಟು?",
  "q4":"{a} µC ಮತ್ತು {b} µC ಆವೇಶಗಳು {F} N ಬಲದಿಂದ ವಿಕರ್ಷಿಸುತ್ತವೆ. ಅವು ಎಷ್ಟು ದೂರದಲ್ಲಿವೆ? (k = 9 × 10⁹ N·m²/C²)",
  "s3":"ದೂರ × {n} → ಬಲ ÷ {n2}",
  "c.none":"ಬಲ ಇಲ್ಲ"
 }
},
kw:{
  en:{law:["superposition principle","principle of superposition","quantisation of charge","quantization of charge","conservation of charge","coulomb's law","coulombs law","coulomb law","electrostatic force","electric force between","point charge","two charges","like charges","unlike charges","repel","attract each other"],
    ex:{beads:["superposition principle","principle of superposition","three charges in a line","net force on","bead"],balloon:["balloon","rubbed","hair","comb"],toner:["photocopier","toner","laser printer","xerox","copier"],cloud:["thundercloud","storm cloud","thunderstorm","cloud"],tv:["tv screen","television screen","dust","computer screen","monitor screen"]},
    param:{q1:["charge"],r:["distance","separation"]},cl:["superposition principle","principle of superposition","three charges in a line","quantisation of charge","quantization of charge","conservation of charge","coulomb's law","coulombs law","coulomb law","point charge","two charges","like charges","unlike charges","between the charges","between two charges","repel each other","attract each other"]},
  es:{law:["principio de superposición","cuantización de la carga","conservación de la carga","ley de coulomb","fuerza eléctrica","fuerza electrostática","cargas puntuales","dos cargas","se atraen","se repelen"],
    ex:{beads:["principio de superposición","tres cargas en línea","fuerza neta sobre","cuentas"],balloon:["globo","pelo","cabello","peine"],toner:["fotocopiadora","tóner","toner","impresora láser"],cloud:["nube de tormenta","tormenta","nube"],tv:["pantalla","televisor","polvo"]},
    param:{q1:["carga"],r:["distancia"]},cl:["principio de superposición","tres cargas en línea","cuantización de la carga","conservación de la carga","ley de coulomb","cargas puntuales","dos cargas","se atraen","se repelen","entre las cargas"]},
  hi:{law:["आवेश का क्वांटीकरण","आवेश का संरक्षण","कूलॉम का नियम","कूलाम का नियम","स्थिरवैद्युत","विद्युत बल","दो आवेश","बिंदु आवेश","आकर्षण","प्रतिकर्षण"],
    ex:{beads:["अध्यारोपण","एक रेखा में तीन आवेश","मनके"],balloon:["गुब्बार","बाल","कंघी"],toner:["फोटोकॉपी","फ़ोटोकॉपी","टोनर","प्रिंटर"],cloud:["बादल","तूफ़ान","तूफान","गरज"],tv:["टीवी","स्क्रीन","धूल"]},
    param:{q1:["आवेश"],r:["दूरी"]},cl:["अध्यारोपण","आवेश का क्वांटीकरण","आवेश का संरक्षण","कूलॉम का नियम","कूलॉम नियम","कूलाम का नियम","स्थिरवैद्युत","दो आवेश","बिंदु आवेश","प्रतिकर्षण"]},
  te:{law:["ఆవేశ క్వాంటీకరణ","ఆవేశ నిత్యత్వ","కూలుంబ్ నియమ","కూలూంబ్ నియమ","స్థిర విద్యుత్","విద్యుత్ బలం","రెండు ఆవేశా","బిందు ఆవేశ","ఆకర్షణ","వికర్షణ"],
    ex:{beads:["అధ్యారోపణ","ఒకే రేఖపై మూడు ఆవేశా","పూసల"],balloon:["బెలూన్","జుట్టు","దువ్వెన"],toner:["ఫోటోకాపీ","జిరాక్స్","టోనర్"],cloud:["మేఘ","ఉరుము"],tv:["టీవీ","తెర","దుమ్ము"]},
    param:{q1:["ఆవేశ"],r:["దూరం"]},cl:["అధ్యారోపణ","ఆవేశ క్వాంటీకరణ","ఆవేశ నిత్యత్వ","కూలుంబ్ నియమ","కూలూంబ్ నియమ","స్థిర విద్యుత్","రెండు ఆవేశా","బిందు ఆవేశ","వికర్షణ"]},
  ta:{law:["மின்னூட்டக் குவாண்டமாக்கம்","மின்னூட்ட மாறா","கூலூம் விதி","நிலை மின்","நிலைமின்","மின் விசை","இரண்டு மின்னூட்ட","புள்ளி மின்னூட்ட","ஈர்க்கும்","விலக்கும்"],
    ex:{beads:["மேற்பொருந்துதல்","ஒரே கோட்டில் மூன்று மின்னூட்ட","மணிகள்"],balloon:["பலூன்","முடி","சீப்பு"],toner:["நகலெடு","ஃபோட்டோகாப்பி","டோனர்"],cloud:["மேக","இடி"],tv:["டிவி","தொலைக்காட்சி","திரை","தூசு"]},
    param:{q1:["மின்னூட்ட"],r:["தொலைவு"]},cl:["மேற்பொருந்துதல்","மின்னூட்டக் குவாண்டமாக்கம்","கூலூம் விதி","நிலைமின்","இரண்டு மின்னூட்ட","புள்ளி மின்னூட்ட","விலக்கும்"]},
  kn:{law:["ಆವೇಶದ ಕ್ವಾಂಟೀಕರಣ","ಆವೇಶ ಸಂರಕ್ಷಣ","ಕೂಲಂಬ್ ನಿಯಮ","ಸ್ಥಿರ ವಿದ್ಯುತ್","ವಿದ್ಯುತ್ ಬಲ","ಎರಡು ಆವೇಶ","ಬಿಂದು ಆವೇಶ","ಆಕರ್ಷ","ವಿಕರ್ಷ"],
    ex:{beads:["ಅಧ್ಯಾರೋಪಣ","ಒಂದೇ ರೇಖೆಯಲ್ಲಿ ಮೂರು ಆವೇಶ","ಮಣಿಗಳ"],balloon:["ಬಲೂನ್","ಕೂದಲ","ಬಾಚಣಿಗೆ"],toner:["ಫೋಟೋಕಾಪಿ","ಜೆರಾಕ್ಸ್","ಟೋನರ್"],cloud:["ಮೋಡ","ಗುಡುಗು"],tv:["ಟಿವಿ","ಪರದೆ","ಧೂಳು"]},
    param:{q1:["ಆವೇಶ"],r:["ದೂರ"]},cl:["ಅಧ್ಯಾರೋಪಣ","ಆವೇಶದ ಕ್ವಾಂಟೀಕರಣ","ಆವೇಶ ಸಂರಕ್ಷಣ","ಕೂಲಂಬ್ ನಿಯಮ","ಸ್ಥಿರ ವಿದ್ಯುತ್","ಎರಡು ಆವೇಶ","ಬಿಂದು ಆವೇಶ","ವಿಕರ್ಷ"]}
}
});
})(window.TB);
