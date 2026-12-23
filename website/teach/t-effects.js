// Electronic Effects: Inductive, Resonance & Hyperconjugation — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='effects', tx=TB.tr(ID);
const J='⁠', CO='CO'+J+'OH';
// three families, n = number of substituents (0…3):
// 0 inductive: Clₙ on the α-carbon of ethanoic acid (pKa 4.76, 2.86, 1.29, 0.65)
// 1 hyperconjugation: (CH₃)ₙ on a carbocation, α-H = 3n
// 2 resonance: –NO₂ groups on phenol (phenol 10.0, 4-nitro 7.15, 2,4-dinitro 4.09, 2,4,6-trinitro 0.38)
const FAM=['Cl–C–'+CO,'R₃C⁺','O₂N–Ar–OH'];
const SP=[['CH₃–'+CO,'Cl–CH₂–'+CO,'Cl₂CH–'+CO,'Cl₃C–'+CO],['CH₃⁺','CH₃–CH₂⁺','(CH₃)₂CH⁺','(CH₃)₃C⁺'],['C₆H₅–OH','O₂N–C₆H₄–OH','(O₂N)₂C₆H₃–OH','(O₂N)₃C₆H₂–OH']];
const PK=[[4.76,2.86,1.29,0.65],null,[10,7.15,4.09,0.38]];
const num=(v,d)=>isFinite(+v)?+v:d;
const ion=(pka,c)=>{ const Ka=Math.pow(10,-pka), a=(-Ka+Math.sqrt(Ka*Ka+4*Ka*c))/(2*c); return {Ka,a,pH:-Math.log10(a*c)}; };
const FV=['δ+ ⇢ δ−','C–Br ✂'], RG=['CH₃','CH₃CH₂','(CH₃)₂CH','(CH₃)₃C'];   // view: electronic effects, or bond fission of R–Br
const RXT=[['CH₃Br + OH⁻ → CH₃OH + Br⁻','sub'],['C₆H₆ + Br₂ → C₆H₅Br + H'+J+'Br','sub'],['CH₂=CH₂ + Br₂ → Br'+J+'CH₂–CH₂Br','add'],['CH₃CH'+J+'O + H'+J+'CN → CH₃CH(OH)CN','add'],
  ['CH₃CH₂Br → CH₂=CH₂ + H'+J+'Br','eli'],['(CH₃)₃C–OH → (CH₃)₂C=CH₂ + H₂O','eli'],['NH₄C'+J+'NO → (NH₂)₂CO','rea'],['CH₃(CH₂)₂CH₃ → (CH₃)₃CH','rea']];
const RGT=[['H⁺','e'],['NO₂⁺','e'],['Br⁺','e'],['Al'+J+'Cl₃','e'],['CH₃⁺','e'],['OH⁻','n'],['CN⁻','n'],['NH₃','n'],['H₂O','n'],['CH₃O⁻','n']];
const FIS=[['Cl–Cl','uv','homo','Cl• + Cl•'],['(CH₃)₃C–Br','wat','het','(CH₃)₃C⁺ + Br⁻'],['CH₃–CH₃','hot','homo','2 CH₃•'],['CH₃–Li','met','het','CH₃⁻ + Li⁺'],['Br–Br','uv','homo','Br• + Br•']];
function info(p){ let fi=FAM.indexOf(p.f); if(fi<0) fi=0; const fis=p.v===FV[1]; if(fis) fi=1; const n=clamp(Math.round(num(p.n,1)),0,3), f=SP[fi][n];
  if(fi===1) return {fi,n,f,h:3*n,cls:['c.me','c.p','c.s','c.t'][n],fis};
  const pk=PK[fi][n], i=ion(pk,0.1); return {fi,n,f,pk,Ka:i.Ka,al:i.a,pH:i.pH,x:Math.pow(10,PK[fi][0]-pk)}; }
const sci=v=>{ if(!(v>0)) return '0'; const e=Math.floor(Math.log10(v)), m=v/Math.pow(10,e); return e>=-2&&e<=2?fmt(v):fmt(m,2)+' × 10'+String(e).replace(/-/,'⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]); };
const ease=x=>{ x=clamp(x,0,1); return x*x*(3-2*x); };
TB.topic({
id:ID, subj:'chem', ord:73, short:"–I · +I · ±R · C–H ⇄ C⁺",
hint:[],
route:[{re:'electronic effects?|inductive|induct(ion|ive) effect|[-–+]\\s?i effect|resonance effect|mesomeric|[-–+]\\s?[rm] effect|hyperconjugat|hiperconjugaci|electromeric|homolytic|heterolytic|homol[ií]tic|heterol[ií]tic|bond fission|free radicals?|carbanions?|carbani[oó]n|radicales libres|carbocation stability|stability of (the )?carbocations?|order of (carbocation )?stability|efectos? electr[oó]nicos?|efecto inductivo|efecto (de )?resonancia|efecto mes[oó]mero|estabilidad de (los )?carbocationes|why is phenol (more )?acidic|por qu[eé] el fenol es [aá]cido', kw:'ef', s:24}],   // beats SN1/SN2 (carbocation), Alcohols (phenol), Aromatic (benzene, delocalised) and Carboxylic (chloroacetic)
formula:'–I: Cl, NO₂, CO⁠OH pull · +I: alkyl push · resonance: π / lone pair spread · hyperconjugation: α-C–H → empty p',
params:{ f:{l:'p.f',choice:FAM}, n:{l:'p.n',min:0,max:3,step:1}, v:{l:'p.v',choice:FV} },
examples:[
  {id:'phenol',set:{f:'O₂N–Ar–OH',n:0,v:FV[0]}},
  {id:'carbo',set:{f:'R₃C⁺',n:3,v:FV[0]}},
  {id:'benzene',set:{f:'O₂N–Ar–OH',n:1,v:FV[0]}},
  {id:'chloro',set:{f:'Cl–C–'+CO,n:1,v:FV[0]}},
  {id:'radical',set:{f:'R₃C⁺',n:3,v:FV[1]}}
],
calc(p){ return info(p); },
vals(p,r,ex){ if(r.fi===1) return [[tx('v.sp'),r.f],[tx('v.cls'),tx(r.cls)],[tx('v.ah'),String(r.h)],[tx('v.hs'),String(r.h)],[tx('v.pi'),String(r.n)]];
  return [[tx('v.sp'),r.f],['pKₐ',fmt(r.pk)],['Kₐ',sci(r.Ka)],[tx('v.x'),tx('u.x',{x:r.x>=1e5?sci(r.x):fmt(r.x)})],[tx('v.al'),fmt(r.al*100)+' %'],['pH (0.1 M)',fmt(r.pH)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], fi=r.fi, n=r.n, home={phenol:2,benzene:2,carbo:1,radical:1,chloro:0}[ex.id], at=home===fi&&(ex.id==='radical')===!!r.fis, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const big=x=>x>=1e9?S('bn',{x:fmt(x/1e9,1)}):x>=1e6?S('mn',{x:fmt(x/1e6,1)}):fmt(x,0);
  const st=['phenol','benzene','carbo','chloro','radical'].includes(ex.id)?S('st_'+ex.id):'', pre=at&&st?st+' ':'';
  if(r.fis){ out.push(pre+S('fisBond',{g:RG[n]}));
    out.push(S('fisWhat'));
    out.push(S(n===1?'fisH1':'fisH',{n,h:r.h}));
    out.push(S(n===3?'fisMore3':n===0?'fisMore0':'fisMoreMid'));
    out.push(S('fisTry')); return out; }
  out.push(pre+S('board',{f:r.f}));
  if(fi===1){ out.push(S('cIntro'));
    out.push(S(n===1?'cHas1':'cHas',{n,h:r.h,cls:tx(r.cls)}));
    out.push(S(n===3?'cOrder3':n===0?'cOrder0':'cOrderMid'));
    out.push(S('cTry')); return out; }
  out.push(S(fi===0?'indCl':'resNO2'));
  out.push(n===0?S(fi===0?'n0Cl':'n0NO2',{pk:fmt(r.pk)}):S(fi===0?'nCl':'nNO2',{n,pk:fmt(r.pk),x:big(r.x)}));
  out.push(r.al*100<0.1?S('alLow',{pH:fmt(r.pH)}):S('alPct',{a:fmt(r.al*100,0),pH:fmt(r.pH)}));
  if(fi===2&&n===3) out.push(S('safe'));
  out.push(S(fi===0?'tryCl':'tryNO2'));
  return out; },
talk(p,r,ex){ const v={f:r.f,n:r.n,k:fmt(r.pk),x:r.x>=1e5?sci(r.x):fmt(r.x),al:fmt(r.al*100),ph:fmt(r.pH),h:r.h,cls:r.fi===1?tx(r.cls):''};
  return [tx('t1.'+r.fi,v),tx('t2.'+r.fi),tx('t3.'+r.fi),tx('t4.'+ex.id),r.fis?tx('t5f',{r:RG[r.n],h:r.h}):tx('t5'),tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const T=t>=999?1:(t%6)/5, ph=t>=999?0.25:(t*0.8)%1;
  c.fillStyle=THEME.panel; rr(c,16,16,600,370,14); c.fill(); rr(c,630,16,314,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  const atom=(x,y,R,fill,txt,tc,fs)=>{ c.fillStyle=fill; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); if(txt){ c.fillStyle=tc||'#fff'; c.font='800 '+(fs||Math.round(Math.min(R*0.8,16)))+'px '+CF; c.fillText(txt,x,y+1,R*2.4); } };
  const line=(x1,y1,x2,y2,col,w,d)=>{ c.strokeStyle=col; c.lineWidth=w||4; c.setLineDash(d?[5,5]:[]); c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); c.setLineDash([]); };
  const dot=(x1,y1,x2,y2,col,f)=>{ const x=x1+(x2-x1)*f, y=y1+(y2-y1)*f; c.fillStyle=col; c.beginPath(); c.arc(x,y,4.5,0,7); c.fill(); };
  // the everyday setting (top left)
  const ix=52, iy=78;
  if(ex.id==='phenol'){ c.fillStyle='#b3e5fc'; c.beginPath(); c.moveTo(ix-8,iy-30); c.lineTo(ix+8,iy-30); c.lineTo(ix+8,iy-8); c.lineTo(ix+24,iy+30); c.lineTo(ix-24,iy+30); c.lineTo(ix-8,iy-8); c.closePath(); c.fill(); c.fillStyle='rgba(244,143,177,'+(0.5+0.3*Math.sin(t*2))+')'; c.fillRect(ix-18,iy+14,36,14); }
  else if(ex.id==='carbo'){ c.fillStyle='#90a4ae'; c.fillRect(ix-10,iy-34,20,68); c.fillRect(ix+14,iy-14,10,48); c.fillStyle='#ff7043'; c.beginPath(); c.arc(ix,iy-40-3*Math.sin(t*5),6,0,7); c.fill(); }
  else if(ex.id==='radical'){ c.fillStyle='#ffca28'; c.beginPath(); c.arc(ix,iy-6,16,0,7); c.fill(); c.strokeStyle='#ffca28'; c.lineWidth=3;
    for(let k=0;k<8;k++){ const a=k*Math.PI/4+t*0.5; c.beginPath(); c.moveTo(ix+Math.cos(a)*22,iy-6+Math.sin(a)*22); c.lineTo(ix+Math.cos(a)*30,iy-6+Math.sin(a)*30); c.stroke(); }
    c.fillStyle='#66bb6a'; c.beginPath(); c.arc(ix-10,iy+34,7,0,7); c.arc(ix+12+4*Math.sin(t*3),iy+34,7,0,7); c.fill(); }
  else if(ex.id==='benzene'){ c.strokeStyle='#ab47bc'; c.lineWidth=4; c.beginPath(); for(let k=0;k<7;k++){ const a=Math.PI/6+k*Math.PI/3+t*0.4; c.lineTo(ix+22*Math.cos(a),iy+22*Math.sin(a)); } c.stroke(); c.beginPath(); c.arc(ix,iy,11,0,7); c.stroke(); }
  else { c.fillStyle='#7cb342'; for(let k=0;k<3;k++){ c.beginPath(); c.ellipse(ix-18+k*18,iy+18,6,18+3*Math.sin(t*2+k),0,0,7); c.fill(); } c.fillStyle='#8d6e63'; c.fillRect(ix-34,iy+32,68,8); }
  label(c,tx(r.fis?'c.h.f':'c.h.'+r.fi),320,36,THEME.ink,16);
  if(r.fis){ // bond fission of R–Br: homolytic (one electron each → radicals) or heterolytic (both to Br → carbocation + bromide)
    const sp=ease(T/0.7)*44, box=(x,y,txt,col)=>{ c.fillStyle=col; rr(c,x-66,y-20,132,40,10); c.fill(); c.fillStyle='#fff'; c.font='800 16px '+CF; c.fillText(txt,x,y+1,124); };
    box(230,96,RG[r.n],'#5d4037'); line(296,96,384,96,THEME.muted,4); atom(410,96,24,'#8d6e63','Br','#fff',15); dot(330,86,330,86,THEME.gold,0); dot(350,86,350,86,THEME.gold,0);
    [[206,'c.homo',THEME.gold],[306,'c.het',THEME.vel]].forEach(([y,k,col],i)=>{ const f=ease(T/0.7);
      box(230-sp,y,RG[r.n]+(i?'⁺':'•'),'#5d4037'); atom(410+sp,y,24,'#8d6e63',i?'Br⁻':'Br•','#fff',13);
      if(i===0){ dot(330,y-12,300-sp,y-28,THEME.gold,f); dot(350,y-12,382+sp,y-28,THEME.gold,f); }
      else { dot(330,y-12,388+sp,y-30,THEME.gold,f); dot(350,y-12,410+sp,y-34,THEME.gold,f); }
      label(c,tx(k),320,y+38,col,14); });
    label(c,'↓',320,150,THEME.muted,20); label(c,'↓',320,270,THEME.muted,18);
    label(c,tx('c.anion'),320,368,THEME.muted,13); }
  else if(r.fi===0){ // inductive: Cl atoms on the α-carbon pull electrons; the O–H gives up H⁺ more easily
    const ax=210, ay=200, cx=330, ox=440;
    const spots=[[ax-70,ay-70],[ax-90,ay+20],[ax-20,ay+90]];
    spots.forEach(([x,y],i)=>{ const isCl=i<r.n; line(ax,ay,x,y,THEME.muted,4); atom(x,y,isCl?22:13,isCl?'#43a047':'#eceff1',isCl?'Cl':'H',isCl?'#fff':'#37474f',isCl?15:13);
      if(isCl){ for(let k=0;k<2;k++) dot(ax,ay,x,y,THEME.good,(ph+k*0.5)%1*0.85); label(c,'δ−',x-30,y-26,THEME.gold,13); } });
    atom(ax,ay,22,'#37474f','C','#fff',15); if(r.n) label(c,'δ+',ax+8,ay-40,THEME.gold,13);
    line(ax+22,ay,cx-22,ay,THEME.muted,4); atom(cx,ay,22,'#37474f','C','#fff',15); line(cx-4,ay-22,cx-4,ay-70,THEME.ink,4); line(cx+6,ay-22,cx+6,ay-70,THEME.ink,4); atom(cx+1,ay-86,18,'#e53935','O');
    if(r.n) for(let k=0;k<2;k++) dot(cx,ay,ax,ay,THEME.good,(ph+k*0.5)%1);
    line(cx+22,ay,ox-18,ay,THEME.muted,4); atom(ox,ay,18,'#e53935',T>0.4?'O⁻':'O'); const s=Math.min(1,r.al*3+0.2)*ease(T/0.5);
    atom(ox+50+70*s,ay-60*s,13,'#eceff1',s>0.1?'H⁺':'H','#37474f',12);
    label(c,tx('c.pull',{n:r.n}),250,330,r.n?THEME.good:THEME.muted,14); }
  else if(r.fi===1){ // hyperconjugation: α-C–H σ electrons spill into the empty p orbital of C⁺
    const cx=300, cy=196, pl=0.55+0.15*Math.sin(t*3);
    c.fillStyle='rgba(57,208,255,'+(0.18+0.1*Math.sin(t*3))+')'; c.beginPath(); c.ellipse(cx,cy-52,20,44,0,0,7); c.fill(); c.beginPath(); c.ellipse(cx,cy+52,20,44,0,0,7); c.fill();
    c.strokeStyle=THEME.vel; c.lineWidth=2; c.beginPath(); c.ellipse(cx,cy-52,20,44,0,0,7); c.stroke(); c.beginPath(); c.ellipse(cx,cy+52,20,44,0,0,7); c.stroke();
    const dirs=[[-1,0],[0.5,-0.87],[0.5,0.87]].map(([a,b])=>[a*1.25,b*1.1]);
    dirs.forEach(([dx,dy],i)=>{ const isMe=i<r.n, x=cx+dx*95, y=cy+dy*95; line(cx,cy,x,y,THEME.muted,4);
      if(isMe){ const hs=[0,1,2].map(k=>{ const a=Math.atan2(dy,dx)+(k-1)*0.95; return [x+Math.cos(a)*40,y+Math.sin(a)*36]; });
        hs.forEach(([hx,hy])=>line(x,y,hx,hy,THEME.muted,3)); atom(x,y,20,'#78909c','C','#fff',14); hs.forEach(([hx,hy],k)=>{ atom(hx,hy,10,'#eceff1','H','#37474f',11);
          if(k===1||r.n===1){ const f=(ph+k*0.33)%1; dot(hx,hy,cx,cy-(k%2?40:-40)*pl,THEME.gold,f); } }); }
      else atom(x,y,13,'#eceff1','H','#37474f',13); });
    atom(cx,cy,24,'#5d4037','C⁺','#fff',16);
    label(c,tx('c.ah',{h:r.h}),470,350,r.h?THEME.gold:THEME.muted,14); }
  else { // resonance: the phenoxide charge spreads round the ring and onto –NO₂ groups; Kekulé bonds flip
    const cx=290, cy=196, R=58, kek=Math.floor((t>=999?0:t)/1.5)%2;
    const P=k=>[cx+R*Math.cos(-Math.PI/2+k*Math.PI/3),cy+R*Math.sin(-Math.PI/2+k*Math.PI/3)];
    for(let k=0;k<6;k++){ const [x1,y1]=P(k),[x2,y2]=P((k+1)%6); line(x1,y1,x2,y2,THEME.ink,4); if((k+kek)%2===0){ const mx=(x1+x2)/2, my=(y1+y2)/2, ix2=(cx-mx)*0.2, iy2=(cy-my)*0.2; line(x1+(cx-x1)*0.2,y1+(cy-y1)*0.2,x2+(cx-x2)*0.2,y2+(cy-y2)*0.2,THEME.vel,3); } }
    const [tx0,ty0]=P(0); line(tx0,ty0,tx0,ty0-48,THEME.muted,4); atom(tx0,ty0-64,18,'#e53935','O⁻','#fff',13);
    const nsite=[3,1,5].slice(0,r.n); nsite.forEach(k=>{ const [x,y]=P(k), ux=(x-cx)/R, uy=(y-cy)/R; line(x,y,x+ux*44,y+uy*44,THEME.muted,4); atom(x+ux*60,y+uy*60,22,'#3949ab','NO₂','#fff',12); });
    const path=[[tx0,ty0-64],P(1),P(3),P(5)].concat(nsite.map(k=>{ const [x,y]=P(k); return [x+(x-cx)/R*60,y+(y-cy)/R*60]; }));
    const j=Math.floor(ph*path.length)%path.length, [qx,qy]=path[j]; c.fillStyle='rgba(255,95,168,0.85)'; c.beginPath(); c.arc(qx+14,qy-14,9,0,7); c.fill(); c.fillStyle='#fff'; c.font='900 14px '+CF; c.fillText('−',qx+14,qy-14);
    label(c,tx('c.spread',{s:3+r.n}),470,350,THEME.good,14); }
  // right panel: the four members of the family
  label(c,tx('c.r.'+r.fi),787,40,THEME.ink,14);
  for(let i=0;i<4;i++){ const y=86+i*66, on=i===r.n, v=r.fi===1?3*i:PK[r.fi][i], L=r.fi===1?clamp(v/9,0.03,1)*150:clamp((PK[r.fi][0]+0.5-v)/(PK[r.fi][0]+0.5),0.04,1)*150;
    c.fillStyle=on?'rgba(255,201,77,0.16)':THEME.grid; rr(c,646,y-26,282,54,10); c.fill();
    c.textAlign='left'; c.fillStyle=on?THEME.gold:THEME.ink; c.font='800 13px '+CF; c.fillText(SP[r.fi][i],656,y-12,262);
    c.fillStyle=on?THEME.gold:'rgba(127,140,200,0.6)'; rr(c,656,y+2,on?L*(0.85+0.15*Math.abs(Math.sin(t*2))):L,14,5); c.fill();
    c.fillStyle=on?THEME.ink:THEME.muted; c.font='700 12px '+CF; c.fillText(r.fi===1?tx('u.ah',{h:v}):'pKₐ '+fmt(v),656+L+8,y+9,110); }
  c.textAlign='center'; label(c,tx('c.more.'+r.fi),787,362,THEME.good,13);
  // cards
  const cards=r.fi===1?[[tx('v.sp'),r.f],[tx('v.cls'),tx(r.cls)],[tx('v.ah'),String(r.h)],[tx('v.pi'),String(r.n)]]
    :[[tx('v.sp'),r.f],['pKₐ',fmt(r.pk)],[tx('v.x'),tx('u.x',{x:r.x>=1e5?sci(r.x):fmt(r.x)})],['pH (0.1 M)',fmt(r.pH)]];
  cards.forEach(([a2,b2],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a2,x+110,430,205); c.fillStyle=i===2?THEME.gold:THEME.ink; c.font='900 '+(i===0?17:24)+'px '+CF; c.fillText(b2,x+110,478,205); });
},
problems(p,r,ex){
  const cur=r.fi===1?{from:true,q:tx('q1.1',{f:r.f}),steps:[tx('s.me',{n:r.n,h:r.h}),tx('s.hs',{h:r.h})],ans:tx('a.h',{h:r.h})}
    :{from:true,q:tx('q1.'+r.fi,{f:r.f,k:fmt(r.pk),p0:fmt(PK[r.fi][0])}),steps:[tx('s.x',{p0:fmt(PK[r.fi][0]),k:fmt(r.pk),d:fmt(PK[r.fi][0]-r.pk)}),'10^('+fmt(PK[r.fi][0]-r.pk)+') = '+(r.x>=1e5?sci(r.x):fmt(r.x))],ans:tx('u.x',{x:r.x>=1e5?sci(r.x):fmt(r.x)})};
  const S2=pick([['CH₃–CH=CH₂',3],['(CH₃)₂C=CH₂',6],['CH₃–CH=CH–CH₃',6],['C₆H₅–CH₃',3],['(CH₃)₂C=C(CH₃)₂',12]]);
  const q2={q:tx('q2',{f:S2[0]}),steps:[tx('s.ah',{h:S2[1]}),tx('s.hs',{h:S2[1]})],ans:String(S2[1])};
  const S3=pick([['2',2.86],['3',4.05],['4',4.52]]), x3=Math.pow(10,4.82-S3[1]);
  const q3={q:tx('q3',{c:S3[0],k:S3[1]}),steps:[tx('s.x',{p0:'4.82',k:S3[1],d:fmt(4.82-S3[1])}),'10^('+fmt(4.82-S3[1])+') = '+fmt(x3)],ans:tx('u.x',{x:fmt(x3)})};
  const S4=pick([[0,0.1],[0,0.01],[1,0.1],[1,0.01]]), pk4=PK[2][S4[0]], i4=ion(pk4,S4[1]);
  const q4={q:tx('q4.'+S4[0],{c:S4[1]}),steps:['Kₐ = 10^(−'+fmt(pk4)+') = '+sci(i4.Ka),'[H⁺] ≈ √(Kₐ × '+S4[1]+') = '+sci(i4.a*S4[1]),'pH = '+fmt(i4.pH)],ans:'pH = '+fmt(i4.pH)};
  const [e5,k5]=pick(RXT);
  const q5={q:tx('q5',{eq:e5}),steps:[tx('s5a'),tx('w.'+k5)],ans:tx('ty.'+k5)};
  const [g6,k6]=pick(RGT);
  const q6={q:tx('q6',{g:g6}),steps:[tx('s6a'),tx('s6'+k6,{g:g6})],ans:tx('a6'+k6)};
  const [b7,c7,k7,p7]=pick(FIS);
  const q7={q:tx('q7',{b:b7,c:tx('cd.'+c7)}),steps:[tx('s7.'+k7),p7],ans:tx('a7.'+k7,{p:p7})};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){ const KW=x.KW;
  if(x.has(q,KW.fis||[])) setP('v',FV[1],tx('p.v')+': '+FV[1]); else if(x.has(q,KW.fi||[])||x.has(q,KW.fr||[])||x.has(q,KW.fh||[])) setP('v',FV[0],tx('p.v')+': '+FV[0]);
  let fi=null; if(x.has(q,KW.fh||[])) fi=1; else if(x.has(q,KW.fr||[])) fi=2; else if(x.has(q,KW.fi||[])) fi=0;
  if(fi!==null) setP('f',FAM[fi],tx('p.f')+': '+FAM[fi]);
  let n=null; for(const [k,v] of [['n3',3],['n2',2],['n1',1],['n0',0]]) if(x.has(q,KW[k]||[])){ n=v; break; }
  nums.forEach(m=>{ if(m.kind) return; const aft=x.raw.slice(m.at).toLowerCase().replace(/^\d+\s*/,''); if((KW.sub||[]).some(w=>aft.startsWith(w))&&m.v>=0&&m.v<=3){ n=m.v; m.kind='used'; } });
  if(n!==null) setP('n',n,tx('p.n')+' = '+n); },
tests:[
  ["en","why is phenol acidic? resonance effect in the phenoxide ion","phenol",{"f":"O₂N–Ar–OH","n":0}],
  ["en","carbocation stability order: tert-butyl cation and hyperconjugation","carbo",{"f":"R₃C⁺","n":3}],
  ["en","benzene resonance: 4-nitrophenol and the –R effect of nitro","benzene",{"f":"O₂N–Ar–OH","n":1}],
  ["en","inductive effect: why chloroacetic acid is stronger, 1 chlorine","chloro",{"f":"Cl–C–CO⁠OH","n":1}],
  ["en","inductive effect of 3 chlorine atoms: trichloroacetic acid","chloro",{"f":"Cl–C–CO⁠OH","n":3}],
  ["es","efecto inductivo: por qué el ácido cloroacético es más fuerte","chloro",{"f":"Cl–C–CO⁠OH","n":1}],
  ["es","estabilidad de los carbocationes: catión terc-butilo e hiperconjugación","carbo",{"f":"R₃C⁺","n":3}],
  ["hi","फ़ीनॉल अम्लीय क्यों है? फ़ीनॉक्साइड आयन में अनुनाद प्रभाव","phenol",{"f":"O₂N–Ar–OH","n":0}],
  ["te","కార్బోకాటయాన్ స్థిరత్వ క్రమం: అతిసంయుగ్మం, తృతీయ","carbo",{"f":"R₃C⁺","n":3}],
  ["ta","தூண்டல் விளைவு: குளோரோஅசிட்டிக் அமிலம் ஏன் வலிமையானது","chloro",{"f":"Cl–C–CO⁠OH","n":1}],
  ["kn","ಬೆಂಜೀನ್ ಅನುರಣನ: 4-ನೈಟ್ರೋಫೀನಾಲ್, ಅನುರಣನ ಪರಿಣಾಮ","benzene",{"f":"O₂N–Ar–OH","n":1}],
  ["en","homolytic and heterolytic fission: free radicals and carbocations","radical",{"v":"C–Br ✂"}],
  ["es","ruptura homolítica y heterolítica: radicales libres","radical",{"v":"C–Br ✂"}],
  ["hi","समांश और विषमांश विखंडन: मुक्त मूलक","radical",{"v":"C–Br ✂"}],
  ["te","సమవిచ్ఛిత్తి, విషమవిచ్ఛిత్తి: స్వేచ్ఛా ప్రాతిపదికలు","radical",{"v":"C–Br ✂"}],
  ["ta","சமப் பிளவு மற்றும் சமமற்ற பிளவு: தனி உறுப்புகள்","radical",{"v":"C–Br ✂"}],
  ["kn","ಸಮವಿಚ್ಛೇದನ ಮತ್ತು ಅಸಮವಿಚ್ಛೇದನ: ಮುಕ್ತ ರ್ಯಾಡಿಕಲ್‌ಗಳು","radical",{"v":"C–Br ✂"}]
],
i18n:{
 en:{
   "sw.bn":"{x} billion","sw.mn":"{x} million","sw.st_phenol":"Phenol is a weak acid, but alcohol is not acidic at all. Why?","sw.st_benzene":"Nitrophenol, a ring molecule, is used in factories to make paracetamol.","sw.st_carbo":"In a refinery, petrol molecules break and rebuild through carbocations: carbon atoms with a + charge.","sw.st_chloro":"Factories make chloroacetic acid for weedkillers.","sw.st_radical":"Sunlight and heat can break chemical bonds.","sw.fisBond":"Here the C–Br bond of {g}–Br breaks.","sw.fisWhat":"A bond is a shared pair of electrons. It can break <b>evenly</b> (each side keeps 1 electron: two radicals, made by heat or light) or <b>unevenly</b> (Br takes both: a + carbocation and Br⁻, in water).","sw.fisH1":"The carbon left behind has {n} CH₃ neighbour × 3 H = {h} C–H bonds next door that lend it a little electron help.","sw.fisH":"The carbon left behind has {n} CH₃ neighbours × 3 H = {h} C–H bonds next door that lend it a little electron help.","sw.fisMore3":"More helpers = more stable, so this one (tertiary) forms most easily: tertiary > secondary > primary > methyl.","sw.fisMore0":"More helpers = more stable, so the bare CH₃ is the hardest to form: tertiary > secondary > primary > methyl.","sw.fisMoreMid":"More helpers = more stable, so it sits in the middle of the order: tertiary > secondary > primary > methyl.","sw.fisTry":"Try it: change the number of groups and watch the helper count change.","sw.board":"The board shows <b>{f}</b>.","sw.cIntro":"A carbocation has a carbon that is short of electrons (+). Each CH₃ neighbour pushes in a little electron help from its C–H bonds (hyperconjugation): more helpers, more stable.","sw.cHas1":"It has {n} CH₃ group × 3 H = <b>{h}</b> helpful C–H bonds: it is a {cls} carbocation.","sw.cHas":"It has {n} CH₃ groups × 3 H = <b>{h}</b> helpful C–H bonds: it is a {cls} carbocation.","sw.cOrder3":"Order of stability: tertiary > secondary > primary > methyl. This is the most stable one, so it forms most easily.","sw.cOrder0":"Order of stability: tertiary > secondary > primary > methyl. This is the least stable one.","sw.cOrderMid":"Order of stability: tertiary > secondary > primary > methyl. This one is in between.","sw.cTry":"Try it: change the number of CH₃ groups and watch the bar grow.","sw.indCl":"Cl atoms grab electrons. Each Cl pulls electrons away from the acid's O–H, so the H⁺ leaves more easily and the acid gets <b>stronger</b> (the inductive effect).","sw.resNO2":"When phenol gives away H⁺, the leftover − charge spreads around the ring (resonance). –NO₂ groups pull that charge even further, so giving away H⁺ gets <b>easier</b>.","sw.n0Cl":"With no Cl, this is plain ethanoic acid (the acid in vinegar): pKa = {pk} (an acid score: smaller = stronger).","sw.n0NO2":"With no –NO₂, this is plain phenol: pKa = {pk} (an acid score: smaller = stronger).","sw.nCl":"With {n} Cl, pKa = {pk} (an acid score: smaller = stronger), down from 4.76. That makes it about <b>{x} times</b> as strong as plain ethanoic acid.","sw.nNO2":"With {n} –NO₂, pKa = {pk} (an acid score: smaller = stronger), down from 10. That makes it about <b>{x} times</b> as strong as plain phenol.","sw.alLow":"In a 0.1 M solution, fewer than 1 in 1,000 molecules give away their H⁺ (pH {pH}).","sw.alPct":"In a 0.1 M solution, about {a} out of 100 molecules give away their H⁺ (pH {pH}).","sw.safe":"Safety: trinitrophenol (picric acid) can explode; it is only handled by trained staff.","sw.tryCl":"Try it: change the number of Cl atoms and watch the acid-strength bar grow.","sw.tryNO2":"Try it: change the number of –NO₂ groups and watch the acid-strength bar grow.",
  "name":"Electronic Effects: Inductive, Resonance & Hyperconjugation",
  "fsub":"atoms and groups push or pull electrons through σ bonds (inductive), through π systems (resonance) or from α-C–H bonds (hyperconjugation); spreading charge stabilises an ion",
  "idea":"Electronic effects explain why some acids are stronger and some ions more stable. The inductive effect is a permanent shift of σ-bond electrons: electronegative atoms (Cl, F, –NO₂) pull (–I), alkyl groups push (+I); it fades quickly with distance. The resonance (mesomeric) effect moves π electrons or lone pairs through a conjugated system: in the phenoxide ion the negative charge spreads over the ring, and –NO₂ groups at ortho/para positions spread it further (–R). Benzene itself is a resonance hybrid of two Kekulé structures. Hyperconjugation is the overlap of α-C–H σ bonds with an empty p orbital or π bond: each α-H adds one 'no-bond' structure. The rule behind all three: the more a charge is spread out, the more stable the ion, so the stronger the acid or the more stable the carbocation (3° > 2° > 1° > CH₃⁺).",
  "p.f":"family","p.n":"number of substituents",
  "ex.phenol":"⚗️ Why phenol is acidic","ex.carbo":"⛽ Carbocations in petrol cracking","ex.benzene":"💊 Benzene resonance (nitrophenol)","ex.chloro":"🌾 Chloroacetic acid strength",
  "v.sp":"species","v.cls":"type","v.ah":"α-H atoms","v.hs":"hyperconjugation structures","v.pi":"+I alkyl groups","v.x":"stronger than parent","v.al":"ionised at 0.1 M",
  "u.x":"{x} ×","u.ah":"{h} α-H","a.h":"{h} α-H, {h} structures",
  "c.me":"methyl cation","c.p":"primary (1°)","c.s":"secondary (2°)","c.t":"tertiary (3°)",
  "t1.0":"{f}: {n} Cl atom(s) on the α-carbon pull electrons (–I). pKₐ = {k}, so it is {x} times as strong as ethanoic acid; at 0.1 M it is {al} % ionised (pH {ph}).",
  "t1.1":"{f} is a {cls} carbocation: {h} α-C–H bonds can overlap with the empty p orbital (hyperconjugation), giving {h} extra structures, and {n} alkyl group(s) push electrons (+I).",
  "t1.2":"{f}: {n} –NO₂ group(s) pull charge from the ring by resonance (–R) and induction (–I). pKₐ = {k}: {x} times as acidic as phenol; at 0.1 M it is {al} % ionised (pH {ph}).",
  "t2.0":"The inductive effect travels through σ bonds and dies away fast: 2-chlorobutanoic acid (pKₐ 2.86) is much stronger than 4-chlorobutanoic acid (pKₐ 4.52). Each extra Cl adds to the pull.",
  "t2.1":"Carbocation stability: 3° > 2° > 1° > CH₃⁺, because more alkyl groups mean more +I push and more hyperconjugation. Allyl and benzyl cations are stabilised even more, by resonance.",
  "t2.2":"In phenoxide the O⁻ charge spreads to the ortho and para carbons; –NO₂ at those positions takes the charge onto its own oxygens. A –NO₂ at the meta position can only pull by –I, so 3-nitrophenol (pKₐ 8.4) is weaker than 4-nitrophenol.",
  "t3.0":"Ask: which is the stronger acid, F–CH₂–COOH or Cl–CH₂–COOH? (Fluoro: F is more electronegative, stronger –I; pKₐ 2.59 against 2.86.)",
  "t3.1":"Ask: why is (CH₃)₃C⁺ more stable than CH₃–CH₂⁺? (Nine α-H against three: more hyperconjugation and three +I groups spread the positive charge.)",
  "t3.2":"Ask: why is phenol acidic but ethanol is not? (The phenoxide charge is spread over the ring by resonance; in ethoxide it stays on one oxygen.)",
  "t4.phenol":"Phenol turns blue litmus red only weakly but dissolves in Na⁠OH, unlike alcohols. The reason is resonance: the phenoxide ion is stabilised, so phenol gives up H⁺ far more easily than ethanol.",
  "t4.carbo":"In a refinery, catalytic cracking and isomerisation of petrol molecules go through carbocations. Tertiary carbocations form most easily, which is why branched alkanes (good for engines) are produced.",
  "t4.benzene":"Benzene is a resonance hybrid: all six C–C bonds are the same length (139 pm) and the ring is about 150 kJ/mol more stable than one Kekulé structure. 4-Nitrophenol is a starting material in factories that make paracetamol.",
  "t4.chloro":"Chloroethanoic acid is made in factories to produce weedkillers and thickeners. One Cl makes it about 80 times as strong as ethanoic acid; three Cl about 13 000 times.",
  "c.h.0":"inductive effect (–I)","c.h.1":"hyperconjugation + +I","c.h.2":"resonance (–R) spreads the charge",
  "c.pull":"{n} Cl pull e⁻","c.ah":"α-H: {h} → empty p","c.spread":"charge spread over {s} atoms",
  "c.r.0":"Cl on the α-carbon","c.r.1":"α-H atoms","c.r.2":"–NO₂ on phenol","c.more.0":"longer bar = stronger acid","c.more.1":"longer bar = more stable","c.more.2":"longer bar = stronger acid",
  "q1.0":"On the board: {f} has pKₐ {k}; ethanoic acid has {p0}. How many times stronger is {f}?",
  "q1.2":"On the board: {f} has pKₐ {k}; phenol has {p0}. How many times more acidic is it?",
  "q1.1":"On the board: {f}. How many α-hydrogens and hyperconjugation structures does it have?",
  "s.x":"Kₐ ratio = 10^({p0} − {k}) = 10^({d})","s.me":"{n} CH₃ group(s) × 3 H = {h} α-H","s.hs":"one structure for each α-H → {h}","s.ah":"count the H atoms on carbons next to the C=C or the ring: {h}",
  "q2":"How many hyperconjugation structures (one for each α-H) does {f} have?",
  "q3":"{c}-Chlorobutanoic acid has pKₐ {k}; butanoic acid has 4.82. How many times stronger is the chloro acid?",
  "q4.0":"Find the pH of a {c} M solution of phenol (pKₐ 10.0).","q4.1":"Find the pH of a {c} M solution of 4-nitrophenol (pKₐ 7.15).",
  "p.v":"view",
  "ex.radical":"☀️ Breaking bonds: radicals and ions",
  "c.h.f":"bond fission of R–Br",
  "c.homo":"homolytic: two free radicals",
  "c.het":"heterolytic: carbocation + anion",
  "c.anion":"C–metal bond → R:⁻ carbanion",
  "t4.radical":"Sunlight splits Cl–Cl bonds homolytically: the Cl• radicals start chain reactions such as the chlorination of methane, and radicals from CFCs break down ozone high in the air. Polar solvents favour heterolytic fission instead.",
  "t5":"Bonds break in two ways. Homolytic fission (heat or light): each atom keeps one electron, giving free radicals (R•). Heterolytic fission (polar solvent): one atom takes both electrons, giving a carbocation (R⁺) or a carbanion (R:⁻) and an ion.",
  "t5f":"R = {r}: homolytic fission gives the {r}• radical, heterolytic fission the {r}⁺ carbocation. Both are steadied by {h} α-H (hyperconjugation): 3° > 2° > 1° > methyl. A carbanion R:⁻ runs the other way: methyl > 1° > 2° > 3°.",
  "t6":"Reagents: electrophiles seek electrons (H⁺, NO₂⁺, Br⁺, carbocations); nucleophiles give an electron pair (OH⁻, CN⁻, NH₃, H₂O). Reaction types: substitution (one group replaces another), addition (to C=C or C=O), elimination (a small molecule leaves and C=C forms) and rearrangement (atoms reshuffle inside the molecule).",
  "t7":"Electromeric effect (E): when an attacking reagent comes near a C=C or C=O, the π electron pair moves fully onto one atom (+E: towards the reagent, −E: away from it). It is temporary and disappears when the reagent is removed, unlike the permanent inductive and resonance effects.",
  "q5":"Name the type of organic reaction (substitution, addition, elimination or rearrangement): {eq}",
  "s5a":"Compare what is lost and gained by the organic molecule",
  "w.sub":"One atom or group is replaced by another",
  "w.add":"Two parts add across a multiple bond; it becomes a single bond",
  "w.eli":"A small molecule leaves and a C=C double bond forms",
  "w.rea":"Same atoms, reshuffled into a new structure",
  "ty.sub":"substitution",
  "ty.add":"addition",
  "ty.eli":"elimination",
  "ty.rea":"rearrangement",
  "q6":"Is {g} an electrophile or a nucleophile?",
  "s6a":"Electrophile: electron-poor, accepts a pair; nucleophile: has a pair to give",
  "s6e":"{g} is positive or electron-deficient: it accepts an electron pair",
  "s6n":"{g} has a lone pair or negative charge to donate",
  "a6e":"electrophile",
  "a6n":"nucleophile",
  "q7":"The bond {b} breaks {c}. Is the fission homolytic or heterolytic, and what forms?",
  "cd.uv":"in ultraviolet light",
  "cd.wat":"in a polar solvent (water)",
  "cd.hot":"when heated to about 800 K",
  "cd.met":"in an organometallic reagent",
  "s7.homo":"Non-polar bond with heat or light: each atom keeps one electron",
  "s7.het":"Polar bond or polar solvent: the more electronegative atom takes both electrons",
  "a7.homo":"homolytic: {p}",
  "a7.het":"heterolytic: {p}"
 },
 es:{
   "sw.bn":"{x} mil millones","sw.mn":"{x} millones","sw.st_phenol":"El fenol es un ácido débil, pero el alcohol no es nada ácido. ¿Por qué?","sw.st_benzene":"El nitrofenol, una molécula en anillo, se usa en las fábricas para hacer paracetamol.","sw.st_carbo":"En una refinería, las moléculas de gasolina se rompen y se rehacen a través de carbocationes: átomos de carbono con carga +.","sw.st_chloro":"Las fábricas hacen ácido cloroacético para herbicidas.","sw.st_radical":"La luz del sol y el calor pueden romper enlaces químicos.","sw.fisBond":"Aquí se rompe el enlace C–Br de {g}–Br.","sw.fisWhat":"Un enlace es un par de electrones compartidos. Puede romperse de forma <b>pareja</b> (cada lado se queda 1 electrón: dos radicales, por calor o luz) o <b>desigual</b> (el Br se lleva los dos: un carbocatión + y Br⁻, en agua).","sw.fisH1":"El carbono que queda tiene {n} vecino CH₃ × 3 H = {h} enlaces C–H al lado que le prestan un poco de ayuda con electrones.","sw.fisH":"El carbono que queda tiene {n} vecinos CH₃ × 3 H = {h} enlaces C–H al lado que le prestan un poco de ayuda con electrones.","sw.fisMore3":"Más ayudantes = más estable, así que este (terciario) se forma con más facilidad: terciario > secundario > primario > metilo.","sw.fisMore0":"Más ayudantes = más estable, así que el CH₃ solo es el más difícil de formar: terciario > secundario > primario > metilo.","sw.fisMoreMid":"Más ayudantes = más estable, así que queda en el medio del orden: terciario > secundario > primario > metilo.","sw.fisTry":"Pruébalo: cambia el número de grupos y mira cómo cambia el número de ayudantes.","sw.board":"El tablero muestra <b>{f}</b>.","sw.cIntro":"Un carbocatión tiene un carbono al que le faltan electrones (+). Cada vecino CH₃ empuja un poco de ayuda con electrones desde sus enlaces C–H (hiperconjugación): más ayudantes, más estable.","sw.cHas1":"Tiene {n} grupo CH₃ × 3 H = <b>{h}</b> enlaces C–H que ayudan: es un carbocatión {cls}.","sw.cHas":"Tiene {n} grupos CH₃ × 3 H = <b>{h}</b> enlaces C–H que ayudan: es un carbocatión {cls}.","sw.cOrder3":"Orden de estabilidad: terciario > secundario > primario > metilo. Este es el más estable, así que se forma con más facilidad.","sw.cOrder0":"Orden de estabilidad: terciario > secundario > primario > metilo. Este es el menos estable.","sw.cOrderMid":"Orden de estabilidad: terciario > secundario > primario > metilo. Este está en el medio.","sw.cTry":"Pruébalo: cambia el número de grupos CH₃ y mira cómo crece la barra.","sw.indCl":"Los átomos de Cl atrapan electrones. Cada Cl tira de los electrones del O–H del ácido, así el H⁺ sale más fácil y el ácido se vuelve <b>más fuerte</b> (el efecto inductivo).","sw.resNO2":"Cuando el fenol suelta H⁺, la carga − que queda se reparte por el anillo (resonancia). Los grupos –NO₂ tiran de esa carga aún más, así que soltar H⁺ es <b>más fácil</b>.","sw.n0Cl":"Sin Cl, es ácido etanoico normal (el ácido del vinagre): pKa = {pk} (una nota de acidez: más pequeña = más fuerte).","sw.n0NO2":"Sin –NO₂, es fenol normal: pKa = {pk} (una nota de acidez: más pequeña = más fuerte).","sw.nCl":"Con {n} Cl, pKa = {pk} (una nota de acidez: más pequeña = más fuerte), bajando desde 4.76. Eso lo hace unas <b>{x} veces</b> más fuerte que el ácido etanoico normal.","sw.nNO2":"Con {n} –NO₂, pKa = {pk} (una nota de acidez: más pequeña = más fuerte), bajando desde 10. Eso lo hace unas <b>{x} veces</b> más fuerte que el fenol normal.","sw.alLow":"En una disolución 0.1 M, menos de 1 de cada 1,000 moléculas suelta su H⁺ (pH {pH}).","sw.alPct":"En una disolución 0.1 M, unas {a} de cada 100 moléculas sueltan su H⁺ (pH {pH}).","sw.safe":"Seguridad: el trinitrofenol (ácido pícrico) puede explotar; solo lo manejan personas formadas.","sw.tryCl":"Pruébalo: cambia el número de átomos de Cl y mira cómo crece la barra de fuerza del ácido.","sw.tryNO2":"Pruébalo: cambia el número de grupos –NO₂ y mira cómo crece la barra de fuerza del ácido.",
  "name":"Efectos electrónicos: inductivo, resonancia e hiperconjugación",
  "fsub":"átomos y grupos empujan o atraen electrones por los enlaces σ (inductivo), por sistemas π (resonancia) o desde enlaces C–H en α (hiperconjugación); repartir la carga estabiliza un ion",
  "idea":"Los efectos electrónicos explican por qué unos ácidos son más fuertes y unos iones más estables. El efecto inductivo es un desplazamiento permanente de los electrones de enlaces σ: los átomos electronegativos (Cl, F, –NO₂) atraen (–I) y los grupos alquilo ceden (+I); se debilita rápido con la distancia. El efecto de resonancia (mesómero) mueve electrones π o pares libres por un sistema conjugado: en el ion fenóxido la carga negativa se reparte por el anillo, y los grupos –NO₂ en orto/para la reparten aún más (–R). El propio benceno es un híbrido de resonancia de dos estructuras de Kekulé. La hiperconjugación es el solapamiento de enlaces σ C–H en α con un orbital p vacío o un enlace π: cada H en α añade una estructura «sin enlace». La regla común: cuanto más repartida está una carga, más estable es el ion, así que más fuerte es el ácido o más estable el carbocatión (3° > 2° > 1° > CH₃⁺).",
  "p.f":"familia","p.n":"número de sustituyentes",
  "ex.phenol":"⚗️ Por qué el fenol es ácido","ex.carbo":"⛽ Carbocationes en el craqueo","ex.benzene":"💊 Resonancia del benceno (nitrofenol)","ex.chloro":"🌾 Fuerza del ácido cloroacético",
  "v.sp":"especie","v.cls":"tipo","v.ah":"átomos H en α","v.hs":"estructuras de hiperconjugación","v.pi":"grupos alquilo +I","v.x":"más fuerte que el original","v.al":"ionizado a 0.1 M",
  "u.x":"{x} veces","u.ah":"{h} H en α","a.h":"{h} H en α, {h} estructuras",
  "c.me":"catión metilo","c.p":"primario (1°)","c.s":"secundario (2°)","c.t":"terciario (3°)",
  "t1.0":"{f}: {n} átomo(s) de Cl en el carbono α atraen electrones (–I). pKₐ = {k}, así que es {x} veces más fuerte que el ácido etanoico; a 0.1 M está ionizado al {al} % (pH {ph}).",
  "t1.1":"{f} es un carbocatión {cls}: {h} enlaces C–H en α pueden solaparse con el orbital p vacío (hiperconjugación), lo que da {h} estructuras extra, y {n} grupo(s) alquilo ceden electrones (+I).",
  "t1.2":"{f}: {n} grupo(s) –NO₂ atraen carga del anillo por resonancia (–R) e inducción (–I). pKₐ = {k}: {x} veces más ácido que el fenol; a 0.1 M está ionizado al {al} % (pH {ph}).",
  "t2.0":"El efecto inductivo viaja por enlaces σ y se apaga pronto: el ácido 2-clorobutanoico (pKₐ 2.86) es mucho más fuerte que el 4-clorobutanoico (pKₐ 4.52). Cada Cl extra suma atracción.",
  "t2.1":"Estabilidad de carbocationes: 3° > 2° > 1° > CH₃⁺, porque más grupos alquilo dan más empuje +I y más hiperconjugación. Los cationes alilo y bencilo se estabilizan aún más por resonancia.",
  "t2.2":"En el fenóxido la carga del O⁻ se reparte a los carbonos orto y para; un –NO₂ en esas posiciones lleva la carga a sus propios oxígenos. Un –NO₂ en meta solo atrae por –I, por eso el 3-nitrofenol (pKₐ 8.4) es más débil que el 4-nitrofenol.",
  "t3.0":"Pregunta: ¿qué ácido es más fuerte, F–CH₂–COOH o Cl–CH₂–COOH? (El fluorado: el F es más electronegativo, –I más fuerte; pKₐ 2.59 frente a 2.86.)",
  "t3.1":"Pregunta: ¿por qué (CH₃)₃C⁺ es más estable que CH₃–CH₂⁺? (Nueve H en α frente a tres: más hiperconjugación y tres grupos +I reparten la carga positiva.)",
  "t3.2":"Pregunta: ¿por qué el fenol es ácido y el etanol no? (La carga del fenóxido se reparte por el anillo por resonancia; en el etóxido queda en un solo oxígeno.)",
  "t4.phenol":"El fenol apenas enrojece el tornasol, pero se disuelve en Na⁠OH, a diferencia de los alcoholes. La razón es la resonancia: el ion fenóxido se estabiliza y el fenol cede H⁺ mucho más fácil que el etanol.",
  "t4.carbo":"En una refinería, el craqueo catalítico y la isomerización de la gasolina pasan por carbocationes. Los terciarios se forman con más facilidad, por eso se obtienen alcanos ramificados, buenos para los motores.",
  "t4.benzene":"El benceno es un híbrido de resonancia: los seis enlaces C–C miden lo mismo (139 pm) y el anillo es unos 150 kJ/mol más estable que una estructura de Kekulé. El 4-nitrofenol es materia prima en fábricas de paracetamol.",
  "t4.chloro":"El ácido cloroetanoico se fabrica para producir herbicidas y espesantes. Un Cl lo hace unas 80 veces más fuerte que el ácido etanoico; tres Cl, unas 13 000 veces.",
  "c.h.0":"efecto inductivo (–I)","c.h.1":"hiperconjugación + +I","c.h.2":"la resonancia (–R) reparte la carga",
  "c.pull":"{n} Cl atraen e⁻","c.ah":"H en α: {h} → p vacío","c.spread":"carga repartida en {s} átomos",
  "c.r.0":"Cl en el carbono α","c.r.1":"átomos H en α","c.r.2":"–NO₂ en el fenol","c.more.0":"barra más larga = ácido más fuerte","c.more.1":"barra más larga = más estable","c.more.2":"barra más larga = ácido más fuerte",
  "q1.0":"En la pizarra: {f} tiene pKₐ {k}; el ácido etanoico, {p0}. ¿Cuántas veces más fuerte es {f}?",
  "q1.2":"En la pizarra: {f} tiene pKₐ {k}; el fenol, {p0}. ¿Cuántas veces más ácido es?",
  "q1.1":"En la pizarra: {f}. ¿Cuántos hidrógenos en α y cuántas estructuras de hiperconjugación tiene?",
  "s.x":"cociente de Kₐ = 10^({p0} − {k}) = 10^({d})","s.me":"{n} grupo(s) CH₃ × 3 H = {h} H en α","s.hs":"una estructura por cada H en α → {h}","s.ah":"cuenta los H de los carbonos vecinos al C=C o al anillo: {h}",
  "q2":"¿Cuántas estructuras de hiperconjugación (una por cada H en α) tiene {f}?",
  "q3":"El ácido {c}-clorobutanoico tiene pKₐ {k}; el butanoico, 4.82. ¿Cuántas veces más fuerte es el ácido clorado?",
  "q4.0":"Calcula el pH de una disolución {c} M de fenol (pKₐ 10.0).","q4.1":"Calcula el pH de una disolución {c} M de 4-nitrofenol (pKₐ 7.15).",
  "p.v":"vista",
  "ex.radical":"☀️ Romper enlaces: radicales e iones",
  "c.h.f":"ruptura del enlace R–Br",
  "c.homo":"homolítica: dos radicales libres",
  "c.het":"heterolítica: carbocatión + anión",
  "c.anion":"enlace C–metal → carbanión R:⁻",
  "t4.radical":"La luz solar rompe el enlace Cl–Cl de forma homolítica: los radicales Cl• inician reacciones en cadena como la cloración del metano, y los radicales de los CFC destruyen el ozono en la alta atmósfera. Los disolventes polares favorecen la ruptura heterolítica.",
  "t5":"Los enlaces se rompen de dos maneras. Ruptura homolítica (calor o luz): cada átomo se queda un electrón y se forman radicales libres (R•). Ruptura heterolítica (disolvente polar): un átomo se lleva los dos electrones y se forma un carbocatión (R⁺) o un carbanión (R:⁻) y un ion.",
  "t5f":"R = {r}: la ruptura homolítica da el radical {r}•, la heterolítica el carbocatión {r}⁺. Ambos se estabilizan con {h} H en α (hiperconjugación): 3° > 2° > 1° > metilo. Un carbanión R:⁻ va al revés: metilo > 1° > 2° > 3°.",
  "t6":"Reactivos: los electrófilos buscan electrones (H⁺, NO₂⁺, Br⁺, carbocationes); los nucleófilos ceden un par de electrones (OH⁻, CN⁻, NH₃, H₂O). Tipos de reacción: sustitución (un grupo reemplaza a otro), adición (a C=C o C=O), eliminación (sale una molécula pequeña y se forma C=C) y reordenamiento (los átomos se reorganizan dentro de la molécula).",
  "t7":"Efecto electrómero (E): cuando un reactivo atacante se acerca a un C=C o C=O, el par π se desplaza por completo a un átomo (+E: hacia el reactivo, −E: lejos de él). Es temporal y desaparece al retirar el reactivo, a diferencia de los efectos inductivo y de resonancia, que son permanentes.",
  "q5":"Indica el tipo de reacción orgánica (sustitución, adición, eliminación o reordenamiento): {eq}",
  "s5a":"Compara lo que pierde y gana la molécula orgánica",
  "w.sub":"Un átomo o grupo es reemplazado por otro",
  "w.add":"Dos partes se suman a un enlace múltiple, que pasa a ser sencillo",
  "w.eli":"Sale una molécula pequeña y se forma un doble enlace C=C",
  "w.rea":"Los mismos átomos, reorganizados en otra estructura",
  "ty.sub":"sustitución",
  "ty.add":"adición",
  "ty.eli":"eliminación",
  "ty.rea":"reordenamiento",
  "q6":"¿Es {g} un electrófilo o un nucleófilo?",
  "s6a":"Electrófilo: pobre en electrones, acepta un par; nucleófilo: tiene un par para ceder",
  "s6e":"{g} es positivo o deficiente en electrones: acepta un par",
  "s6n":"{g} tiene un par libre o carga negativa para ceder",
  "a6e":"electrófilo",
  "a6n":"nucleófilo",
  "q7":"El enlace {b} se rompe {c}. ¿La ruptura es homolítica o heterolítica, y qué se forma?",
  "cd.uv":"con luz ultravioleta",
  "cd.wat":"en un disolvente polar (agua)",
  "cd.hot":"al calentarlo a unos 800 K",
  "cd.met":"en un reactivo organometálico",
  "s7.homo":"Enlace no polar con calor o luz: cada átomo se queda un electrón",
  "s7.het":"Enlace polar o disolvente polar: el átomo más electronegativo se lleva los dos electrones",
  "a7.homo":"homolítica: {p}",
  "a7.het":"heterolítica: {p}"
 },
 hi:{
   "sw.bn":"{x} अरब","sw.mn":"{x} मिलियन","sw.st_phenol":"फ़ीनॉल एक दुर्बल अम्ल है, पर ऐल्कोहॉल बिल्कुल अम्लीय नहीं है। क्यों?","sw.st_benzene":"नाइट्रोफ़ीनॉल, एक वलय वाला अणु, कारखानों में पैरासिटामोल बनाने में काम आता है।","sw.st_carbo":"रिफ़ाइनरी में पेट्रोल के अणु कार्बधनायनों के ज़रिए टूटते और फिर बनते हैं: + आवेश वाले कार्बन परमाणु।","sw.st_chloro":"कारखाने खरपतवार-नाशक के लिए क्लोरोऐसीटिक अम्ल बनाते हैं।","sw.st_radical":"धूप और ऊष्मा रासायनिक बंध तोड़ सकते हैं।","sw.fisBond":"यहाँ {g}–Br का C–Br बंध टूटता है।","sw.fisWhat":"बंध इलेक्ट्रॉनों का एक साझा जोड़ा है। यह <b>बराबर</b> टूट सकता है (हर तरफ़ 1 इलेक्ट्रॉन: दो मुक्त मूलक, ऊष्मा या प्रकाश से) या <b>असमान</b> (Br दोनों ले लेता है: एक + कार्बधनायन और Br⁻, पानी में)।","sw.fisH1":"बचे हुए कार्बन के {n} CH₃ पड़ोसी × 3 H = {h} पास के C–H बंध हैं जो उसे इलेक्ट्रॉन की थोड़ी मदद देते हैं।","sw.fisH":"बचे हुए कार्बन के {n} CH₃ पड़ोसी × 3 H = {h} पास के C–H बंध हैं जो उसे इलेक्ट्रॉन की थोड़ी मदद देते हैं।","sw.fisMore3":"ज़्यादा मददगार = ज़्यादा स्थायी, इसलिए यह (तृतीयक) सबसे आसानी से बनता है: तृतीयक > द्वितीयक > प्राथमिक > मेथिल।","sw.fisMore0":"ज़्यादा मददगार = ज़्यादा स्थायी, इसलिए अकेला CH₃ बनना सबसे कठिन है: तृतीयक > द्वितीयक > प्राथमिक > मेथिल।","sw.fisMoreMid":"ज़्यादा मददगार = ज़्यादा स्थायी, इसलिए यह क्रम के बीच में है: तृतीयक > द्वितीयक > प्राथमिक > मेथिल।","sw.fisTry":"करके देखो: समूहों की संख्या बदलो और मददगारों की गिनती बदलते देखो।","sw.board":"बोर्ड पर <b>{f}</b> दिख रहा है।","sw.cIntro":"कार्बधनायन में एक कार्बन के पास इलेक्ट्रॉन कम होते हैं (+)। हर CH₃ पड़ोसी अपने C–H बंधों से इलेक्ट्रॉन की थोड़ी मदद भेजता है (अतिसंयुग्मन): ज़्यादा मददगार, ज़्यादा स्थायी।","sw.cHas1":"इसमें {n} CH₃ समूह × 3 H = <b>{h}</b> मददगार C–H बंध हैं: यह एक {cls} कार्बधनायन है।","sw.cHas":"इसमें {n} CH₃ समूह × 3 H = <b>{h}</b> मददगार C–H बंध हैं: यह एक {cls} कार्बधनायन है।","sw.cOrder3":"स्थायित्व का क्रम: तृतीयक > द्वितीयक > प्राथमिक > मेथिल। यह सबसे स्थायी है, इसलिए सबसे आसानी से बनता है।","sw.cOrder0":"स्थायित्व का क्रम: तृतीयक > द्वितीयक > प्राथमिक > मेथिल। यह सबसे कम स्थायी है।","sw.cOrderMid":"स्थायित्व का क्रम: तृतीयक > द्वितीयक > प्राथमिक > मेथिल। यह बीच में है।","sw.cTry":"करके देखो: CH₃ समूहों की संख्या बदलो और पट्टी बढ़ते देखो।","sw.indCl":"Cl परमाणु इलेक्ट्रॉन खींच लेते हैं। हर Cl अम्ल के O–H से इलेक्ट्रॉन दूर खींचता है, इसलिए H⁺ आसानी से निकलता है और अम्ल <b>प्रबल</b> हो जाता है (प्रेरणिक प्रभाव)।","sw.resNO2":"जब फ़ीनॉल H⁺ छोड़ता है, तो बचा − आवेश वलय पर फैल जाता है (अनुनाद)। –NO₂ समूह उस आवेश को और दूर खींचते हैं, इसलिए H⁺ छोड़ना <b>आसान</b> हो जाता है।","sw.n0Cl":"बिना Cl के, यह साधारण एथेनोइक अम्ल है (सिरके का अम्ल): pKa = {pk} (अम्ल का अंक: छोटा = प्रबल)।","sw.n0NO2":"बिना –NO₂ के, यह साधारण फ़ीनॉल है: pKa = {pk} (अम्ल का अंक: छोटा = प्रबल)।","sw.nCl":"{n} Cl के साथ pKa = {pk} (अम्ल का अंक: छोटा = प्रबल), जो 4.76 से कम है। इससे यह साधारण एथेनोइक अम्ल से लगभग <b>{x} गुना</b> प्रबल है।","sw.nNO2":"{n} –NO₂ के साथ pKa = {pk} (अम्ल का अंक: छोटा = प्रबल), जो 10 से कम है। इससे यह साधारण फ़ीनॉल से लगभग <b>{x} गुना</b> प्रबल है।","sw.alLow":"0.1 M विलयन में 1,000 में से 1 से भी कम अणु अपना H⁺ छोड़ते हैं (pH {pH})।","sw.alPct":"0.1 M विलयन में 100 में से लगभग {a} अणु अपना H⁺ छोड़ते हैं (pH {pH})।","sw.safe":"सुरक्षा: ट्राइनाइट्रोफ़ीनॉल (पिक्रिक अम्ल) फट सकता है; इसे केवल प्रशिक्षित लोग ही छूते हैं।","sw.tryCl":"करके देखो: Cl परमाणुओं की संख्या बदलो और अम्ल-शक्ति की पट्टी बढ़ते देखो।","sw.tryNO2":"करके देखो: –NO₂ समूहों की संख्या बदलो और अम्ल-शक्ति की पट्टी बढ़ते देखो।",
  "name":"इलेक्ट्रॉनिक प्रभाव: प्रेरणिक, अनुनाद और अतिसंयुग्मन",
  "fsub":"परमाणु और समूह σ बंधों से (प्रेरणिक), π तंत्र से (अनुनाद) या α-C–H बंधों से (अतिसंयुग्मन) इलेक्ट्रॉन धकेलते या खींचते हैं; आवेश फैलने से आयन स्थायी होता है",
  "idea":"इलेक्ट्रॉनिक प्रभाव बताते हैं कि कुछ अम्ल अधिक प्रबल और कुछ आयन अधिक स्थायी क्यों हैं। प्रेरणिक प्रभाव σ बंध के इलेक्ट्रॉनों का स्थायी विस्थापन है: विद्युतऋणी परमाणु (Cl, F, –NO₂) खींचते हैं (–I), ऐल्किल समूह धकेलते हैं (+I); दूरी के साथ यह जल्दी घटता है। अनुनाद (मेसोमेरी) प्रभाव π इलेक्ट्रॉन या एकाकी युग्म को संयुग्मी तंत्र में ले जाता है: फ़ीनॉक्साइड आयन में ऋण आवेश वलय पर फैलता है, और ऑर्थो/पैरा स्थिति के –NO₂ समूह उसे और फैलाते हैं (–R)। बेंज़ीन स्वयं दो केकुले संरचनाओं का अनुनाद संकर है। अतिसंयुग्मन α-C–H σ बंध का रिक्त p कक्षक या π बंध से अतिव्यापन है: हर α-H एक 'बंधहीन' संरचना जोड़ता है। तीनों का नियम: आवेश जितना फैले, आयन उतना स्थायी, इसलिए अम्ल उतना प्रबल या कार्बधनायन उतना स्थायी (3° > 2° > 1° > CH₃⁺)।",
  "p.f":"परिवार","p.n":"प्रतिस्थापियों की संख्या",
  "ex.phenol":"⚗️ फ़ीनॉल अम्लीय क्यों है","ex.carbo":"⛽ पेट्रोल भंजन में कार्बधनायन","ex.benzene":"💊 बेंज़ीन का अनुनाद (नाइट्रोफ़ीनॉल)","ex.chloro":"🌾 क्लोरोऐसीटिक अम्ल की प्रबलता",
  "v.sp":"स्पीशीज़","v.cls":"प्रकार","v.ah":"α-H परमाणु","v.hs":"अतिसंयुग्मन संरचनाएँ","v.pi":"+I ऐल्किल समूह","v.x":"मूल से प्रबल","v.al":"0.1 M पर आयनित",
  "u.x":"{x} गुना","u.ah":"{h} α-H","a.h":"{h} α-H, {h} संरचनाएँ",
  "c.me":"मेथिल धनायन","c.p":"प्राथमिक (1°)","c.s":"द्वितीयक (2°)","c.t":"तृतीयक (3°)",
  "t1.0":"{f}: α-कार्बन पर {n} Cl परमाणु इलेक्ट्रॉन खींचते हैं (–I)। pKₐ = {k}, इसलिए यह एथेनॉइक अम्ल से {x} गुना प्रबल है; 0.1 M पर {al} % आयनित (pH {ph})।",
  "t1.1":"{f} एक {cls} कार्बधनायन है: {h} α-C–H बंध रिक्त p कक्षक से अतिव्यापन कर सकते हैं (अतिसंयुग्मन), जिससे {h} अतिरिक्त संरचनाएँ बनती हैं, और {n} ऐल्किल समूह इलेक्ट्रॉन धकेलते हैं (+I)।",
  "t1.2":"{f}: {n} –NO₂ समूह अनुनाद (–R) और प्रेरण (–I) से वलय का आवेश खींचते हैं। pKₐ = {k}: फ़ीनॉल से {x} गुना अधिक अम्लीय; 0.1 M पर {al} % आयनित (pH {ph})।",
  "t2.0":"प्रेरणिक प्रभाव σ बंधों से चलता है और जल्दी घटता है: 2-क्लोरोब्यूटेनॉइक अम्ल (pKₐ 2.86) 4-क्लोरोब्यूटेनॉइक अम्ल (pKₐ 4.52) से बहुत प्रबल है। हर अतिरिक्त Cl खिंचाव बढ़ाता है।",
  "t2.1":"कार्बधनायन का स्थायित्व: 3° > 2° > 1° > CH₃⁺, क्योंकि अधिक ऐल्किल समूह यानी अधिक +I धक्का और अधिक अतिसंयुग्मन। ऐलिल और बेंज़िल धनायन अनुनाद से और भी स्थायी होते हैं।",
  "t2.2":"फ़ीनॉक्साइड में O⁻ का आवेश ऑर्थो और पैरा कार्बनों पर फैलता है; इन स्थितियों पर –NO₂ आवेश को अपनी ऑक्सीजनों तक ले जाता है। मेटा स्थिति का –NO₂ केवल –I से खींचता है, इसलिए 3-नाइट्रोफ़ीनॉल (pKₐ 8.4) 4-नाइट्रोफ़ीनॉल से दुर्बल है।",
  "t3.0":"पूछिए: F–CH₂–CO⁠OH और Cl–CH₂–CO⁠OH में कौन प्रबल अम्ल है? (फ़्लुओरो: F अधिक विद्युतऋणी है, प्रबल –I; pKₐ 2.59, जबकि 2.86।)",
  "t3.1":"पूछिए: (CH₃)₃C⁺, CH₃–CH₂⁺ से अधिक स्थायी क्यों है? (नौ α-H बनाम तीन: अधिक अतिसंयुग्मन और तीन +I समूह धन आवेश फैलाते हैं।)",
  "t3.2":"पूछिए: फ़ीनॉल अम्लीय है पर एथेनॉल नहीं, क्यों? (फ़ीनॉक्साइड का आवेश अनुनाद से वलय पर फैलता है; एथॉक्साइड में वह एक ही ऑक्सीजन पर रहता है।)",
  "t4.phenol":"फ़ीनॉल नीले लिटमस को हल्का-सा लाल करता है, पर ऐल्कोहॉलों के विपरीत Na⁠OH में घुल जाता है। कारण अनुनाद है: फ़ीनॉक्साइड आयन स्थायी होता है, इसलिए फ़ीनॉल एथेनॉल से कहीं आसानी से H⁺ देता है।",
  "t4.carbo":"रिफ़ाइनरी में पेट्रोल के अणुओं का उत्प्रेरकी भंजन और समावयवीकरण कार्बधनायनों से होकर होता है। तृतीयक कार्बधनायन सबसे आसानी से बनते हैं, इसीलिए इंजन के लिए अच्छे शाखित ऐल्केन बनते हैं।",
  "t4.benzene":"बेंज़ीन एक अनुनाद संकर है: छहों C–C बंध बराबर लंबे (139 pm) हैं और वलय एक केकुले संरचना से लगभग 150 kJ/मोल अधिक स्थायी है। 4-नाइट्रोफ़ीनॉल पैरासिटामॉल बनाने वाले कारखानों का कच्चा माल है।",
  "t4.chloro":"क्लोरोएथेनॉइक अम्ल कारखानों में खरपतवारनाशी और गाढ़ा करने वाले पदार्थ बनाने के लिए बनता है। एक Cl इसे एथेनॉइक अम्ल से लगभग 80 गुना प्रबल बनाता है; तीन Cl लगभग 13 000 गुना।",
  "c.h.0":"प्रेरणिक प्रभाव (–I)","c.h.1":"अतिसंयुग्मन + +I","c.h.2":"अनुनाद (–R) आवेश फैलाता है",
  "c.pull":"{n} Cl e⁻ खींचते हैं","c.ah":"α-H: {h} → रिक्त p","c.spread":"आवेश {s} परमाणुओं पर फैला",
  "c.r.0":"α-कार्बन पर Cl","c.r.1":"α-H परमाणु","c.r.2":"फ़ीनॉल पर –NO₂","c.more.0":"लंबी पट्टी = प्रबल अम्ल","c.more.1":"लंबी पट्टी = अधिक स्थायी","c.more.2":"लंबी पट्टी = प्रबल अम्ल",
  "q1.0":"बोर्ड पर: {f} का pKₐ {k} है; एथेनॉइक अम्ल का {p0}। {f} कितने गुना प्रबल है?",
  "q1.2":"बोर्ड पर: {f} का pKₐ {k} है; फ़ीनॉल का {p0}। यह कितने गुना अधिक अम्लीय है?",
  "q1.1":"बोर्ड पर: {f}। इसमें कितने α-हाइड्रोजन और कितनी अतिसंयुग्मन संरचनाएँ हैं?",
  "s.x":"Kₐ अनुपात = 10^({p0} − {k}) = 10^({d})","s.me":"{n} CH₃ समूह × 3 H = {h} α-H","s.hs":"हर α-H की एक संरचना → {h}","s.ah":"C=C या वलय के पास वाले कार्बनों के H गिनो: {h}",
  "q2":"{f} में कितनी अतिसंयुग्मन संरचनाएँ (हर α-H की एक) हैं?",
  "q3":"{c}-क्लोरोब्यूटेनॉइक अम्ल का pKₐ {k} है; ब्यूटेनॉइक अम्ल का 4.82। क्लोरो अम्ल कितने गुना प्रबल है?",
  "q4.0":"फ़ीनॉल (pKₐ 10.0) के {c} M विलयन का pH ज्ञात करो।","q4.1":"4-नाइट्रोफ़ीनॉल (pKₐ 7.15) के {c} M विलयन का pH ज्ञात करो।",
  "p.v":"दृश्य",
  "ex.radical":"☀️ आबंध टूटना: मुक्त मूलक और आयन",
  "c.h.f":"R–Br आबंध का विखंडन",
  "c.homo":"समांश: दो मुक्त मूलक",
  "c.het":"विषमांश: कार्बधनायन + ऋणायन",
  "c.anion":"C–धातु आबंध → R:⁻ कार्बऋणायन",
  "t4.radical":"सूर्य का प्रकाश Cl–Cl आबंध को समांश रूप से तोड़ता है: Cl• मूलक मेथेन के क्लोरीनन जैसी शृंखला अभिक्रियाएँ शुरू करते हैं, और सी.एफ.सी. से बने मूलक ऊपरी वायुमंडल में ओज़ोन तोड़ते हैं। ध्रुवीय विलायक विषमांश विखंडन को बढ़ावा देते हैं।",
  "t5":"आबंध दो तरह से टूटते हैं। समांश विखंडन (ऊष्मा या प्रकाश): हर परमाणु एक इलेक्ट्रॉन रखता है, मुक्त मूलक (R•) बनते हैं। विषमांश विखंडन (ध्रुवीय विलायक): एक परमाणु दोनों इलेक्ट्रॉन ले लेता है, कार्बधनायन (R⁺) या कार्बऋणायन (R:⁻) और एक आयन बनते हैं।",
  "t5f":"R = {r}: समांश विखंडन से {r}• मूलक, विषमांश से {r}⁺ कार्बधनायन बनता है। दोनों {h} α-H से स्थायी होते हैं (अतिसंयुग्मन): 3° > 2° > 1° > मेथिल। कार्बऋणायन R:⁻ उलटा है: मेथिल > 1° > 2° > 3°।",
  "t6":"अभिकर्मक: इलेक्ट्रॉनस्नेही इलेक्ट्रॉन खोजते हैं (H⁺, NO₂⁺, Br⁺, कार्बधनायन); नाभिकस्नेही इलेक्ट्रॉन युग्म देते हैं (OH⁻, CN⁻, NH₃, H₂O)। अभिक्रिया के प्रकार: प्रतिस्थापन (एक समूह दूसरे की जगह), योगज (C=C या C=O पर जुड़ना), विलोपन (छोटा अणु निकलता है और C=C बनता है) और पुनर्विन्यास (अणु के भीतर परमाणुओं का फेरबदल)।",
  "t7":"इलेक्ट्रोमेरी प्रभाव (E): जब आक्रमणकारी अभिकर्मक C=C या C=O के पास आता है, π इलेक्ट्रॉन युग्म पूरी तरह एक परमाणु पर चला जाता है (+E: अभिकर्मक की ओर, −E: उससे दूर)। यह अस्थायी है और अभिकर्मक हटते ही मिट जाता है, जबकि प्रेरणिक और अनुनाद प्रभाव स्थायी हैं।",
  "q5":"कार्बनिक अभिक्रिया का प्रकार बताइए (प्रतिस्थापन, योगज, विलोपन या पुनर्विन्यास): {eq}",
  "s5a":"देखिए कार्बनिक अणु क्या खोता है और क्या पाता है",
  "w.sub":"एक परमाणु या समूह की जगह दूसरा आता है",
  "w.add":"बहु-आबंध पर दो भाग जुड़ते हैं और वह एकल आबंध बन जाता है",
  "w.eli":"एक छोटा अणु निकलता है और C=C द्वि-आबंध बनता है",
  "w.rea":"वही परमाणु, नई संरचना में फेरबदल",
  "ty.sub":"प्रतिस्थापन",
  "ty.add":"योगज",
  "ty.eli":"विलोपन",
  "ty.rea":"पुनर्विन्यास",
  "q6":"{g} इलेक्ट्रॉनस्नेही है या नाभिकस्नेही?",
  "s6a":"इलेक्ट्रॉनस्नेही: इलेक्ट्रॉन की कमी, युग्म लेता है; नाभिकस्नेही: देने के लिए युग्म रखता है",
  "s6e":"{g} धनात्मक या इलेक्ट्रॉन-न्यून है: यह इलेक्ट्रॉन युग्म लेता है",
  "s6n":"{g} के पास देने के लिए एकाकी युग्म या ऋण आवेश है",
  "a6e":"इलेक्ट्रॉनस्नेही",
  "a6n":"नाभिकस्नेही",
  "q7":"आबंध {b} {c} टूटता है। विखंडन समांश है या विषमांश, और क्या बनता है?",
  "cd.uv":"पराबैंगनी प्रकाश में",
  "cd.wat":"ध्रुवीय विलायक (जल) में",
  "cd.hot":"लगभग 800 K तक गरम करने पर",
  "cd.met":"कार्बधात्विक अभिकर्मक में",
  "s7.homo":"अध्रुवीय आबंध, ऊष्मा या प्रकाश: हर परमाणु एक इलेक्ट्रॉन रखता है",
  "s7.het":"ध्रुवीय आबंध या ध्रुवीय विलायक: अधिक विद्युतऋणी परमाणु दोनों इलेक्ट्रॉन लेता है",
  "a7.homo":"समांश: {p}",
  "a7.het":"विषमांश: {p}"
 },
 te:{
   "sw.bn":"{x} బిలియన్","sw.mn":"{x} మిలియన్","sw.st_phenol":"ఫినాల్ బలహీన ఆమ్లం, కానీ ఆల్కహాల్ అసలు ఆమ్లం కాదు. ఎందుకు?","sw.st_benzene":"వలయ అణువు అయిన నైట్రోఫినాల్‌ను కర్మాగారాల్లో పారాసిటమాల్ తయారీకి వాడతారు.","sw.st_carbo":"రిఫైనరీలో పెట్రోల్ అణువులు కార్బోకాటయాన్ల ద్వారా విరిగి మళ్లీ ఏర్పడతాయి: ఇవి + ఆవేశం ఉన్న కార్బన్ పరమాణువులు.","sw.st_chloro":"కలుపు మందుల కోసం కర్మాగారాలు క్లోరోఎసిటిక్ ఆమ్లం తయారుచేస్తాయి.","sw.st_radical":"ఎండ, వేడి రసాయన బంధాలను విరగ్గొట్టగలవు.","sw.fisBond":"ఇక్కడ ఈ అణువులో C–Br బంధం విరుగుతుంది: {g}–Br.","sw.fisWhat":"బంధం అంటే పంచుకున్న ఎలక్ట్రాన్ల జత. అది <b>సమానంగా</b> విరగవచ్చు (ప్రతి వైపు 1 ఎలక్ట్రాన్: రెండు రాడికల్స్, వేడి లేదా కాంతి వల్ల) లేదా <b>అసమానంగా</b> (Br రెండూ తీసుకుంటుంది: ఒక + కార్బోకాటయాన్, Br⁻, నీటిలో).","sw.fisH1":"మిగిలిన కార్బన్‌కు ఉన్న CH₃ పొరుగులు: {n} × 3 H = పక్కనే {h} C–H బంధాలు, ఇవి దానికి కొంచెం ఎలక్ట్రాన్ సాయం ఇస్తాయి.","sw.fisH":"మిగిలిన కార్బన్‌కు ఉన్న CH₃ పొరుగులు: {n} × 3 H = పక్కనే {h} C–H బంధాలు, ఇవి దానికి కొంచెం ఎలక్ట్రాన్ సాయం ఇస్తాయి.","sw.fisMore3":"సాయం చేసేవి ఎక్కువ = స్థిరత్వం ఎక్కువ, కాబట్టి ఇది (తృతీయ) చాలా సులభంగా ఏర్పడుతుంది: తృతీయ > ద్వితీయ > ప్రాథమిక > మిథైల్.","sw.fisMore0":"సాయం చేసేవి ఎక్కువ = స్థిరత్వం ఎక్కువ, కాబట్టి ఒంటరి CH₃ ఏర్పడటం అన్నిటికంటే కష్టం: తృతీయ > ద్వితీయ > ప్రాథమిక > మిథైల్.","sw.fisMoreMid":"సాయం చేసేవి ఎక్కువ = స్థిరత్వం ఎక్కువ, కాబట్టి ఇది క్రమంలో మధ్యలో ఉంటుంది: తృతీయ > ద్వితీయ > ప్రాథమిక > మిథైల్.","sw.fisTry":"ప్రయత్నించు: సమూహాల సంఖ్య మార్చి, సాయం చేసేవాటి లెక్క ఎలా మారుతుందో చూడు.","sw.board":"బోర్డు చూపిస్తోంది: <b>{f}</b>.","sw.cIntro":"కార్బోకాటయాన్‌లో ఒక కార్బన్‌కు ఎలక్ట్రాన్లు తక్కువ (+). ప్రతి CH₃ పొరుగు తన C–H బంధాల నుంచి కొంచెం ఎలక్ట్రాన్ సాయం పంపుతుంది (అతిసంయుగ్మం): సాయం ఎక్కువ, స్థిరత్వం ఎక్కువ.","sw.cHas1":"CH₃ సమూహాలు: {n} × 3 H = <b>{h}</b> సాయం చేసే C–H బంధాలు. ఇది ఈ రకం కార్బోకాటయాన్: {cls}.","sw.cHas":"CH₃ సమూహాలు: {n} × 3 H = <b>{h}</b> సాయం చేసే C–H బంధాలు. ఇది ఈ రకం కార్బోకాటయాన్: {cls}.","sw.cOrder3":"స్థిరత్వ క్రమం: తృతీయ > ద్వితీయ > ప్రాథమిక > మిథైల్. ఇది అన్నిటికంటే స్థిరమైనది, కాబట్టి చాలా సులభంగా ఏర్పడుతుంది.","sw.cOrder0":"స్థిరత్వ క్రమం: తృతీయ > ద్వితీయ > ప్రాథమిక > మిథైల్. ఇది అన్నిటికంటే తక్కువ స్థిరమైనది.","sw.cOrderMid":"స్థిరత్వ క్రమం: తృతీయ > ద్వితీయ > ప్రాథమిక > మిథైల్. ఇది మధ్యలో ఉంది.","sw.cTry":"ప్రయత్నించు: CH₃ సమూహాల సంఖ్య మార్చి, పట్టీ పెరగడం చూడు.","sw.indCl":"Cl పరమాణువులు ఎలక్ట్రాన్లను లాక్కుంటాయి. ప్రతి Cl ఆమ్లంలోని O–H నుంచి ఎలక్ట్రాన్లను దూరంగా లాగుతుంది, కాబట్టి H⁺ సులభంగా వెళ్లిపోతుంది, ఆమ్లం <b>బలంగా</b> అవుతుంది (ప్రేరక ప్రభావం).","sw.resNO2":"ఫినాల్ H⁺ ఇచ్చేసినప్పుడు, మిగిలిన − ఆవేశం వలయం అంతా వ్యాపిస్తుంది (అనునాదం). –NO₂ సమూహాలు ఆ ఆవేశాన్ని ఇంకా దూరంగా లాగుతాయి, కాబట్టి H⁺ ఇవ్వడం <b>సులభం</b> అవుతుంది.","sw.n0Cl":"Cl లేకపోతే, ఇది మామూలు ఇథనోయిక్ ఆమ్లం (వెనిగర్‌లోని ఆమ్లం): pKa = {pk} (ఆమ్ల స్కోరు: చిన్నది = బలమైనది).","sw.n0NO2":"–NO₂ లేకపోతే, ఇది మామూలు ఫినాల్: pKa = {pk} (ఆమ్ల స్కోరు: చిన్నది = బలమైనది).","sw.nCl":"Cl సంఖ్య {n} అయితే pKa = {pk} (ఆమ్ల స్కోరు: చిన్నది = బలమైనది), 4.76 నుంచి తగ్గింది. అంటే ఇది మామూలు ఇథనోయిక్ ఆమ్లం కంటే సుమారు <b>{x} రెట్లు</b> బలమైనది.","sw.nNO2":"–NO₂ సంఖ్య {n} అయితే pKa = {pk} (ఆమ్ల స్కోరు: చిన్నది = బలమైనది), 10 నుంచి తగ్గింది. అంటే ఇది మామూలు ఫినాల్ కంటే సుమారు <b>{x} రెట్లు</b> బలమైనది.","sw.alLow":"0.1 M ద్రావణంలో 1,000 అణువుల్లో 1 కంటే తక్కువ అణువులు తమ H⁺ ఇస్తాయి (pH {pH}).","sw.alPct":"0.1 M ద్రావణంలో 100 అణువుల్లో సుమారు {a} అణువులు తమ H⁺ ఇస్తాయి (pH {pH}).","sw.safe":"భద్రత: ట్రైనైట్రోఫినాల్ (పిక్రిక్ ఆమ్లం) పేలవచ్చు; శిక్షణ పొందినవారు మాత్రమే దాన్ని వాడతారు.","sw.tryCl":"ప్రయత్నించు: Cl పరమాణువుల సంఖ్య మార్చి, ఆమ్ల బలం పట్టీ పెరగడం చూడు.","sw.tryNO2":"ప్రయత్నించు: –NO₂ సమూహాల సంఖ్య మార్చి, ఆమ్ల బలం పట్టీ పెరగడం చూడు.",
  "name":"ఎలక్ట్రానిక్ ప్రభావాలు: ప్రేరక, అనునాద, అతిసంయుగ్మం",
  "fsub":"పరమాణువులు, సమూహాలు σ బంధాల ద్వారా (ప్రేరక), π వ్యవస్థల ద్వారా (అనునాదం) లేదా α-C–H బంధాల నుంచి (అతిసంయుగ్మం) ఎలక్ట్రాన్లను నెడతాయి లేదా లాగుతాయి; ఆవేశం వ్యాపిస్తే అయాన్ స్థిరపడుతుంది",
  "idea":"కొన్ని ఆమ్లాలు ఎందుకు బలమైనవి, కొన్ని అయాన్లు ఎందుకు స్థిరమైనవి అని ఎలక్ట్రానిక్ ప్రభావాలు వివరిస్తాయి. ప్రేరక ప్రభావం σ బంధ ఎలక్ట్రాన్ల శాశ్వత స్థానభ్రంశం: ఋణవిద్యుదాత్మక పరమాణువులు (Cl, F, –NO₂) లాగుతాయి (–I), ఆల్కైల్ సమూహాలు నెడతాయి (+I); దూరంతో ఇది త్వరగా తగ్గుతుంది. అనునాద (మెసోమెరిక్) ప్రభావం π ఎలక్ట్రాన్లను లేదా ఒంటరి జంటలను సంయుగ్మ వ్యవస్థలో కదిలిస్తుంది: ఫినాక్సైడ్ అయాన్‌లో రుణ ఆవేశం వలయంపై వ్యాపిస్తుంది, ఆర్థో/పారా స్థానాల్లోని –NO₂ సమూహాలు దాన్ని ఇంకా వ్యాపింపజేస్తాయి (–R). బెంజీన్ కూడా రెండు కెకులే నిర్మాణాల అనునాద సంకరం. అతిసంయుగ్మం అంటే α-C–H σ బంధాలు ఖాళీ p ఆర్బిటాల్ లేదా π బంధంతో అతిపాతం చెందడం: ప్రతి α-H ఒక 'బంధరహిత' నిర్మాణాన్ని ఇస్తుంది. మూడింటి నియమం: ఆవేశం ఎంత వ్యాపిస్తే అయాన్ అంత స్థిరం, కాబట్టి ఆమ్లం అంత బలం లేదా కార్బోకాటయాన్ అంత స్థిరం (3° > 2° > 1° > CH₃⁺).",
  "p.f":"కుటుంబం","p.n":"ప్రతిక్షేపకాల సంఖ్య",
  "ex.phenol":"⚗️ ఫినాల్ ఎందుకు ఆమ్లం","ex.carbo":"⛽ పెట్రోల్ భంజనంలో కార్బోకాటయాన్‌లు","ex.benzene":"💊 బెంజీన్ అనునాదం (నైట్రోఫినాల్)","ex.chloro":"🌾 క్లోరోఎసిటిక్ ఆమ్ల బలం",
  "v.sp":"జాతి","v.cls":"రకం","v.ah":"α-H పరమాణువులు","v.hs":"అతిసంయుగ్మ నిర్మాణాలు","v.pi":"+I ఆల్కైల్ సమూహాలు","v.x":"మూల ఆమ్లం కంటే బలం","v.al":"0.1 M వద్ద అయనీకరణం",
  "u.x":"{x} రెట్లు","u.ah":"{h} α-H","a.h":"{h} α-H, {h} నిర్మాణాలు",
  "c.me":"మిథైల్ కాటయాన్","c.p":"ప్రాథమిక (1°)","c.s":"ద్వితీయ (2°)","c.t":"తృతీయ (3°)",
  "t1.0":"{f}: α-కార్బన్‌పై {n} Cl పరమాణువులు ఎలక్ట్రాన్లను లాగుతాయి (–I). pKₐ = {k}, కాబట్టి ఇది ఇథనోయిక్ ఆమ్లం కంటే {x} రెట్లు బలం; 0.1 M వద్ద {al} % అయనీకరణం (pH {ph}).",
  "t1.1":"{f} ఒక {cls} కార్బోకాటయాన్: {h} α-C–H బంధాలు ఖాళీ p ఆర్బిటాల్‌తో అతిపాతం చెందగలవు (అతిసంయుగ్మం), దీనివల్ల {h} అదనపు నిర్మాణాలు, {n} ఆల్కైల్ సమూహాలు ఎలక్ట్రాన్లను నెడతాయి (+I).",
  "t1.2":"{f}: {n} –NO₂ సమూహాలు అనునాదం (–R), ప్రేరణ (–I) ద్వారా వలయ ఆవేశాన్ని లాగుతాయి. pKₐ = {k}: ఫినాల్ కంటే {x} రెట్లు ఆమ్లత్వం; 0.1 M వద్ద {al} % అయనీకరణం (pH {ph}).",
  "t2.0":"ప్రేరక ప్రభావం σ బంధాల ద్వారా ప్రయాణించి త్వరగా తగ్గిపోతుంది: 2-క్లోరోబ్యూటనోయిక్ ఆమ్లం (pKₐ 2.86) 4-క్లోరోబ్యూటనోయిక్ ఆమ్లం (pKₐ 4.52) కంటే చాలా బలం. ప్రతి అదనపు Cl లాగుడును పెంచుతుంది.",
  "t2.1":"కార్బోకాటయాన్ స్థిరత్వం: 3° > 2° > 1° > CH₃⁺, ఎందుకంటే ఎక్కువ ఆల్కైల్ సమూహాలు అంటే ఎక్కువ +I నెట్టుడు, ఎక్కువ అతిసంయుగ్మం. అల్లైల్, బెంజైల్ కాటయాన్‌లు అనునాదంతో ఇంకా స్థిరం.",
  "t2.2":"ఫినాక్సైడ్‌లో O⁻ ఆవేశం ఆర్థో, పారా కార్బన్‌లకు వ్యాపిస్తుంది; ఆ స్థానాల్లోని –NO₂ ఆవేశాన్ని తన ఆక్సిజన్‌లపైకి తీసుకుంటుంది. మెటా స్థానంలోని –NO₂ కేవలం –I తో లాగుతుంది, కాబట్టి 3-నైట్రోఫినాల్ (pKₐ 8.4) 4-నైట్రోఫినాల్ కంటే బలహీనం.",
  "t3.0":"అడగండి: F–CH₂–CO⁠OH, Cl–CH₂–CO⁠OH లలో ఏది బలమైన ఆమ్లం? (ఫ్లోరో: F ఎక్కువ ఋణవిద్యుదాత్మకం, బలమైన –I; pKₐ 2.59, అది 2.86.)",
  "t3.1":"అడగండి: (CH₃)₃C⁺, CH₃–CH₂⁺ కంటే ఎందుకు స్థిరం? (తొమ్మిది α-H, మూడు కాదు: ఎక్కువ అతిసంయుగ్మం, మూడు +I సమూహాలు ధన ఆవేశాన్ని వ్యాపింపజేస్తాయి.)",
  "t3.2":"అడగండి: ఫినాల్ ఆమ్లం, ఇథనాల్ కాదు, ఎందుకు? (ఫినాక్సైడ్ ఆవేశం అనునాదంతో వలయంపై వ్యాపిస్తుంది; ఇథాక్సైడ్‌లో అది ఒకే ఆక్సిజన్‌పై ఉంటుంది.)",
  "t4.phenol":"ఫినాల్ నీలి లిట్మస్‌ను కొంచెమే ఎరుపు చేస్తుంది, కానీ ఆల్కహాల్‌ల లాగా కాక Na⁠OH లో కరుగుతుంది. కారణం అనునాదం: ఫినాక్సైడ్ అయాన్ స్థిరపడుతుంది, కాబట్టి ఫినాల్ ఇథనాల్ కంటే చాలా సులభంగా H⁺ ఇస్తుంది.",
  "t4.carbo":"రిఫైనరీలో పెట్రోల్ అణువుల ఉత్ప్రేరక భంజనం, సాదృశ్యీకరణం కార్బోకాటయాన్‌ల ద్వారా జరుగుతాయి. తృతీయ కార్బోకాటయాన్‌లు సులభంగా ఏర్పడతాయి, అందుకే ఇంజిన్‌కు మంచి శాఖా ఆల్కేన్‌లు తయారవుతాయి.",
  "t4.benzene":"బెంజీన్ అనునాద సంకరం: ఆరు C–C బంధాలూ సమాన పొడవు (139 pm), వలయం ఒక కెకులే నిర్మాణం కంటే సుమారు 150 kJ/మోల్ ఎక్కువ స్థిరం. 4-నైట్రోఫినాల్ పారాసిటమాల్ తయారీ కర్మాగారాల ముడిపదార్థం.",
  "t4.chloro":"క్లోరోఇథనోయిక్ ఆమ్లాన్ని కలుపు మందులు, చిక్కదనం ఇచ్చే పదార్థాల తయారీకి కర్మాగారాల్లో తయారుచేస్తారు. ఒక Cl దాన్ని ఇథనోయిక్ ఆమ్లం కంటే సుమారు 80 రెట్లు, మూడు Cl సుమారు 13 000 రెట్లు బలంగా చేస్తాయి.",
  "c.h.0":"ప్రేరక ప్రభావం (–I)","c.h.1":"అతిసంయుగ్మం + +I","c.h.2":"అనునాదం (–R) ఆవేశాన్ని వ్యాపింపజేస్తుంది",
  "c.pull":"{n} Cl e⁻ లాగుతాయి","c.ah":"α-H: {h} → ఖాళీ p","c.spread":"ఆవేశం {s} పరమాణువులపై",
  "c.r.0":"α-కార్బన్‌పై Cl","c.r.1":"α-H పరమాణువులు","c.r.2":"ఫినాల్‌పై –NO₂","c.more.0":"పొడవైన పట్టీ = బలమైన ఆమ్లం","c.more.1":"పొడవైన పట్టీ = ఎక్కువ స్థిరం","c.more.2":"పొడవైన పట్టీ = బలమైన ఆమ్లం",
  "q1.0":"బోర్డుపై: {f} pKₐ {k}; ఇథనోయిక్ ఆమ్లం {p0}. {f} ఎన్ని రెట్లు బలమైనది?",
  "q1.2":"బోర్డుపై: {f} pKₐ {k}; ఫినాల్ {p0}. ఇది ఎన్ని రెట్లు ఎక్కువ ఆమ్లత్వం కలది?",
  "q1.1":"బోర్డుపై: {f}. దీనిలో ఎన్ని α-హైడ్రోజన్‌లు, ఎన్ని అతిసంయుగ్మ నిర్మాణాలు ఉన్నాయి?",
  "s.x":"Kₐ నిష్పత్తి = 10^({p0} − {k}) = 10^({d})","s.me":"{n} CH₃ సమూహాలు × 3 H = {h} α-H","s.hs":"ప్రతి α-H కి ఒక నిర్మాణం → {h}","s.ah":"C=C లేదా వలయం పక్క కార్బన్‌లపై H లు లెక్కించండి: {h}",
  "q2":"{f} లో ఎన్ని అతిసంయుగ్మ నిర్మాణాలు (ప్రతి α-H కి ఒకటి) ఉన్నాయి?",
  "q3":"{c}-క్లోరోబ్యూటనోయిక్ ఆమ్లం pKₐ {k}; బ్యూటనోయిక్ ఆమ్లం 4.82. క్లోరో ఆమ్లం ఎన్ని రెట్లు బలమైనది?",
  "q4.0":"ఫినాల్ (pKₐ 10.0) {c} M ద్రావణం pH కనుగొనండి.","q4.1":"4-నైట్రోఫినాల్ (pKₐ 7.15) {c} M ద్రావణం pH కనుగొనండి.",
  "p.v":"దృశ్యం",
  "ex.radical":"☀️ బంధాలు తెగడం: స్వేచ్ఛా ప్రాతిపదికలు, అయాన్లు",
  "c.h.f":"R–Br బంధ విచ్ఛిత్తి",
  "c.homo":"సమవిచ్ఛిత్తి: రెండు స్వేచ్ఛా ప్రాతిపదికలు",
  "c.het":"విషమవిచ్ఛిత్తి: కార్బోకాటయాన్ + ఆనయాన్",
  "c.anion":"C–లోహ బంధం → R:⁻ కార్బానయాన్",
  "t4.radical":"సూర్యకాంతి Cl–Cl బంధాన్ని సమవిచ్ఛిత్తితో తెంచుతుంది: Cl• ప్రాతిపదికలు మీథేన్ క్లోరినీకరణం వంటి శృంఖల చర్యలను ప్రారంభిస్తాయి, సి.ఎఫ్.సి. ల నుండి వచ్చిన ప్రాతిపదికలు ఎగువ వాతావరణంలో ఓజోన్‌ను విచ్ఛిన్నం చేస్తాయి. ధ్రువ ద్రావణులు విషమవిచ్ఛిత్తికి అనుకూలం.",
  "t5":"బంధాలు రెండు విధాలుగా తెగుతాయి. సమవిచ్ఛిత్తి (ఉష్ణం లేదా కాంతి): ప్రతి పరమాణువు ఒక ఎలక్ట్రాన్ ఉంచుకుంటుంది, స్వేచ్ఛా ప్రాతిపదికలు (R•) ఏర్పడతాయి. విషమవిచ్ఛిత్తి (ధ్రువ ద్రావణి): ఒక పరమాణువు రెండు ఎలక్ట్రాన్లూ తీసుకుంటుంది, కార్బోకాటయాన్ (R⁺) లేదా కార్బానయాన్ (R:⁻), ఒక అయాన్ ఏర్పడతాయి.",
  "t5f":"R = {r}: సమవిచ్ఛిత్తి {r}• ప్రాతిపదికను, విషమవిచ్ఛిత్తి {r}⁺ కార్బోకాటయాన్‌ను ఇస్తుంది. రెండూ {h} α-H తో స్థిరపడతాయి (అతిసంయుగ్మం): 3° > 2° > 1° > మిథైల్. కార్బానయాన్ R:⁻ వ్యతిరేకం: మిథైల్ > 1° > 2° > 3°.",
  "t6":"కారకాలు: ఎలక్ట్రాన్ అభిలాషులు ఎలక్ట్రాన్లను కోరుతాయి (H⁺, NO₂⁺, Br⁺, కార్బోకాటయాన్లు); కేంద్రకాభిలాషులు ఎలక్ట్రాన్ జంటను ఇస్తాయి (OH⁻, CN⁻, NH₃, H₂O). చర్యల రకాలు: ప్రతిక్షేపణ (ఒక సమూహం స్థానంలో మరొకటి), సంకలనం (C=C లేదా C=O పై చేరడం), విలోపనం (చిన్న అణువు వెళ్లి C=C ఏర్పడుతుంది), పునర్విన్యాసం (అణువులోనే పరమాణువుల మార్పు).",
  "t7":"ఎలక్ట్రోమెరిక్ ప్రభావం (E): దాడి చేసే కారకం C=C లేదా C=O దగ్గరకు వచ్చినప్పుడు π ఎలక్ట్రాన్ జంట పూర్తిగా ఒక పరమాణువుపైకి జరుగుతుంది (+E: కారకం వైపు, −E: దానికి దూరంగా). ఇది తాత్కాలికం, కారకం తొలగగానే పోతుంది; ప్రేరక, అనునాద ప్రభావాలు శాశ్వతం.",
  "q5":"కర్బన చర్య రకం చెప్పండి (ప్రతిక్షేపణ, సంకలనం, విలోపనం లేదా పునర్విన్యాసం): {eq}",
  "s5a":"కర్బన అణువు ఏమి కోల్పోయింది, ఏమి పొందింది చూడండి",
  "w.sub":"ఒక పరమాణువు లేదా సమూహం స్థానంలో మరొకటి వస్తుంది",
  "w.add":"బహుబంధంపై రెండు భాగాలు చేరి అది ఏకబంధం అవుతుంది",
  "w.eli":"ఒక చిన్న అణువు వెళ్లి C=C ద్విబంధం ఏర్పడుతుంది",
  "w.rea":"అవే పరమాణువులు, కొత్త నిర్మాణంలోకి మారతాయి",
  "ty.sub":"ప్రతిక్షేపణ",
  "ty.add":"సంకలనం",
  "ty.eli":"విలోపనం",
  "ty.rea":"పునర్విన్యాసం",
  "q6":"{g} ఎలక్ట్రాన్ అభిలాషా లేక కేంద్రకాభిలాషా?",
  "s6a":"ఎలక్ట్రాన్ అభిలాషి: ఎలక్ట్రాన్ లోటు, జంటను స్వీకరిస్తుంది; కేంద్రకాభిలాషి: ఇవ్వడానికి జంట ఉంటుంది",
  "s6e":"{g} ధనాత్మకం లేదా ఎలక్ట్రాన్ లోటు: ఎలక్ట్రాన్ జంటను స్వీకరిస్తుంది",
  "s6n":"{g} కి ఇవ్వడానికి ఒంటరి జంట లేదా ఋణ ఆవేశం ఉంది",
  "a6e":"ఎలక్ట్రాన్ అభిలాషి",
  "a6n":"కేంద్రకాభిలాషి",
  "q7":"{b} బంధం {c} తెగుతుంది. విచ్ఛిత్తి సమమా విషమమా, ఏమి ఏర్పడుతుంది?",
  "cd.uv":"అతినీలలోహిత కాంతిలో",
  "cd.wat":"ధ్రువ ద్రావణి (నీరు) లో",
  "cd.hot":"సుమారు 800 K కి వేడి చేసినప్పుడు",
  "cd.met":"కర్బనలోహ కారకంలో",
  "s7.homo":"అధ్రువ బంధం, ఉష్ణం లేదా కాంతి: ప్రతి పరమాణువు ఒక ఎలక్ట్రాన్ ఉంచుకుంటుంది",
  "s7.het":"ధ్రువ బంధం లేదా ధ్రువ ద్రావణి: ఎక్కువ ఋణవిద్యుదాత్మక పరమాణువు రెండు ఎలక్ట్రాన్లూ తీసుకుంటుంది",
  "a7.homo":"సమవిచ్ఛిత్తి: {p}",
  "a7.het":"విషమవిచ్ఛిత్తి: {p}"
 },
 ta:{
   "sw.bn":"{x} பில்லியன்","sw.mn":"{x} மில்லியன்","sw.st_phenol":"ஃபீனால் ஒரு வலிமை குறைந்த அமிலம், ஆனால் ஆல்கஹால் அமிலமே இல்லை. ஏன்?","sw.st_benzene":"வளைய மூலக்கூறான நைட்ரோஃபீனால், தொழிற்சாலைகளில் பாராசிட்டமால் செய்யப் பயன்படுகிறது.","sw.st_carbo":"சுத்திகரிப்பு ஆலையில், பெட்ரோல் மூலக்கூறுகள் கார்போநேரயனிகள் வழியாக உடைந்து மீண்டும் உருவாகின்றன: இவை + மின்சுமை கொண்ட கார்பன் அணுக்கள்.","sw.st_chloro":"களைக்கொல்லிகளுக்காகத் தொழிற்சாலைகள் குளோரோஅசிட்டிக் அமிலம் செய்கின்றன.","sw.st_radical":"சூரிய ஒளியும் வெப்பமும் வேதிப் பிணைப்புகளை உடைக்கலாம்.","sw.fisBond":"இங்கே இந்த மூலக்கூறின் C–Br பிணைப்பு உடைகிறது: {g}–Br.","sw.fisWhat":"பிணைப்பு என்பது பகிரப்பட்ட ஓர் எலக்ட்ரான் இணை. அது <b>சமமாக</b> உடையலாம் (ஒவ்வொரு பக்கமும் 1 எலக்ட்ரான்: இரண்டு தனி உறுப்புகள், வெப்பம் அல்லது ஒளியால்) அல்லது <b>சமமின்றி</b> (Br இரண்டையும் எடுக்கும்: ஒரு + கார்போநேரயனி, Br⁻, நீரில்).","sw.fisH1":"மீதமுள்ள கார்பனின் CH₃ அண்டைகள்: {n} × 3 H = அருகில் {h} C–H பிணைப்புகள்; இவை அதற்குச் சிறிது எலக்ட்ரான் உதவி தருகின்றன.","sw.fisH":"மீதமுள்ள கார்பனின் CH₃ அண்டைகள்: {n} × 3 H = அருகில் {h} C–H பிணைப்புகள்; இவை அதற்குச் சிறிது எலக்ட்ரான் உதவி தருகின்றன.","sw.fisMore3":"உதவியாளர்கள் அதிகம் = நிலைப்பு அதிகம், எனவே இது (மூன்றாம்நிலை) மிக எளிதாக உருவாகிறது: மூன்றாம்நிலை > இரண்டாம்நிலை > முதல்நிலை > மெத்தில்.","sw.fisMore0":"உதவியாளர்கள் அதிகம் = நிலைப்பு அதிகம், எனவே தனி CH₃ உருவாவது மிகக் கடினம்: மூன்றாம்நிலை > இரண்டாம்நிலை > முதல்நிலை > மெத்தில்.","sw.fisMoreMid":"உதவியாளர்கள் அதிகம் = நிலைப்பு அதிகம், எனவே இது வரிசையின் நடுவில் உள்ளது: மூன்றாம்நிலை > இரண்டாம்நிலை > முதல்நிலை > மெத்தில்.","sw.fisTry":"முயன்று பார்: தொகுதிகளின் எண்ணிக்கையை மாற்றி, உதவியாளர் எண்ணிக்கை மாறுவதைப் பார்.","sw.board":"பலகை காட்டுவது: <b>{f}</b>.","sw.cIntro":"கார்போநேரயனியில் ஒரு கார்பனுக்கு எலக்ட்ரான்கள் குறைவு (+). ஒவ்வொரு CH₃ அண்டையும் தன் C–H பிணைப்புகளிலிருந்து சிறிது எலக்ட்ரான் உதவியைத் தள்ளுகிறது (மிகை இணைவு): உதவி அதிகம், நிலைப்பு அதிகம்.","sw.cHas1":"CH₃ தொகுதிகள்: {n} × 3 H = <b>{h}</b> உதவும் C–H பிணைப்புகள். இது இந்த வகைக் கார்போநேரயனி: {cls}.","sw.cHas":"CH₃ தொகுதிகள்: {n} × 3 H = <b>{h}</b> உதவும் C–H பிணைப்புகள். இது இந்த வகைக் கார்போநேரயனி: {cls}.","sw.cOrder3":"நிலைப்பு வரிசை: மூன்றாம்நிலை > இரண்டாம்நிலை > முதல்நிலை > மெத்தில். இதுவே மிக நிலையானது, எனவே மிக எளிதாக உருவாகிறது.","sw.cOrder0":"நிலைப்பு வரிசை: மூன்றாம்நிலை > இரண்டாம்நிலை > முதல்நிலை > மெத்தில். இதுவே மிகக் குறைந்த நிலைப்பு கொண்டது.","sw.cOrderMid":"நிலைப்பு வரிசை: மூன்றாம்நிலை > இரண்டாம்நிலை > முதல்நிலை > மெத்தில். இது நடுவில் உள்ளது.","sw.cTry":"முயன்று பார்: CH₃ தொகுதிகளின் எண்ணிக்கையை மாற்றி, பட்டை வளர்வதைப் பார்.","sw.indCl":"Cl அணுக்கள் எலக்ட்ரான்களைப் பிடித்துக்கொள்கின்றன. ஒவ்வொரு Cl-உம் அமிலத்தின் O–H-இலிருந்து எலக்ட்ரான்களை இழுக்கிறது, எனவே H⁺ எளிதாக வெளியேறி அமிலம் <b>வலிமை</b> பெறுகிறது (தூண்டல் விளைவு).","sw.resNO2":"ஃபீனால் H⁺-ஐக் கொடுக்கும்போது, மீதமுள்ள − மின்சுமை வளையம் முழுவதும் பரவுகிறது (உடனிசைவு). –NO₂ தொகுதிகள் அந்த மின்சுமையை இன்னும் இழுக்கின்றன, எனவே H⁺ கொடுப்பது <b>எளிதாகிறது</b>.","sw.n0Cl":"Cl இல்லாவிட்டால், இது சாதாரண எத்தனாயிக் அமிலம் (வினிகரில் உள்ள அமிலம்): pKa = {pk} (அமில மதிப்பெண்: சிறியது = வலிமையானது).","sw.n0NO2":"–NO₂ இல்லாவிட்டால், இது சாதாரண ஃபீனால்: pKa = {pk} (அமில மதிப்பெண்: சிறியது = வலிமையானது).","sw.nCl":"Cl எண்ணிக்கை {n} என்றால் pKa = {pk} (அமில மதிப்பெண்: சிறியது = வலிமையானது), 4.76-இலிருந்து குறைந்தது. அதனால் இது சாதாரண எத்தனாயிக் அமிலத்தைவிட சுமார் <b>{x} மடங்கு</b> வலிமையானது.","sw.nNO2":"–NO₂ எண்ணிக்கை {n} என்றால் pKa = {pk} (அமில மதிப்பெண்: சிறியது = வலிமையானது), 10-இலிருந்து குறைந்தது. அதனால் இது சாதாரண ஃபீனாலைவிட சுமார் <b>{x} மடங்கு</b> வலிமையானது.","sw.alLow":"0.1 M கரைசலில், 1,000 மூலக்கூறுகளில் 1-ஐவிடக் குறைவானவையே தங்கள் H⁺-ஐக் கொடுக்கின்றன (pH {pH}).","sw.alPct":"0.1 M கரைசலில், 100 மூலக்கூறுகளில் சுமார் {a} தங்கள் H⁺-ஐக் கொடுக்கின்றன (pH {pH}).","sw.safe":"பாதுகாப்பு: டிரைநைட்ரோஃபீனால் (பிக்ரிக் அமிலம்) வெடிக்கலாம்; பயிற்சி பெற்றவர்கள் மட்டுமே அதைக் கையாளுவார்கள்.","sw.tryCl":"முயன்று பார்: Cl அணுக்களின் எண்ணிக்கையை மாற்றி, அமில வலிமைப் பட்டை வளர்வதைப் பார்.","sw.tryNO2":"முயன்று பார்: –NO₂ தொகுதிகளின் எண்ணிக்கையை மாற்றி, அமில வலிமைப் பட்டை வளர்வதைப் பார்.",
  "name":"மின்னணு விளைவுகள்: தூண்டல், உடனிசைவு, மிகை இணைவு",
  "fsub":"அணுக்களும் தொகுதிகளும் σ பிணைப்புகள் வழியாக (தூண்டல்), π அமைப்புகள் வழியாக (உடனிசைவு) அல்லது α-C–H பிணைப்புகளிலிருந்து (மிகை இணைவு) எலக்ட்ரான்களைத் தள்ளுகின்றன அல்லது இழுக்கின்றன; மின்சுமை பரவினால் அயனி நிலைப்படும்",
  "idea":"சில அமிலங்கள் ஏன் வலிமையானவை, சில அயனிகள் ஏன் நிலையானவை என்பதை மின்னணு விளைவுகள் விளக்குகின்றன. தூண்டல் விளைவு σ பிணைப்பு எலக்ட்ரான்களின் நிலையான இடப்பெயர்ச்சி: எலக்ட்ரான் கவர் அணுக்கள் (Cl, F, –NO₂) இழுக்கின்றன (–I), ஆல்கைல் தொகுதிகள் தள்ளுகின்றன (+I); தொலைவுடன் இது விரைவில் குறைகிறது. உடனிசைவு (மீசோமெரிக்) விளைவு π எலக்ட்ரான்களை அல்லது தனி இணைகளை இணைவு அமைப்பில் நகர்த்துகிறது: ஃபீனாக்சைடு அயனியில் எதிர் மின்சுமை வளையத்தில் பரவுகிறது, ஆர்த்தோ/பாரா இடங்களில் உள்ள –NO₂ தொகுதிகள் அதை மேலும் பரப்புகின்றன (–R). பென்சீனே இரண்டு கெக்குலே அமைப்புகளின் உடனிசைவுக் கலப்பு. மிகை இணைவு என்பது α-C–H σ பிணைப்புகள் வெற்று p ஆர்பிட்டாலுடன் அல்லது π பிணைப்புடன் மேற்பொருந்துவது: ஒவ்வொரு α-H உம் ஒரு 'பிணைப்பில்லா' அமைப்பைச் சேர்க்கிறது. மூன்றின் விதி: மின்சுமை எவ்வளவு பரவுகிறதோ அயனி அவ்வளவு நிலையானது, எனவே அமிலம் அவ்வளவு வலிமை அல்லது கார்போகேட்டயான் அவ்வளவு நிலையானது (3° > 2° > 1° > CH₃⁺).",
  "p.f":"குடும்பம்","p.n":"பதிலிகளின் எண்ணிக்கை",
  "ex.phenol":"⚗️ ஃபீனால் ஏன் அமிலம்","ex.carbo":"⛽ பெட்ரோல் பிளத்தலில் கார்போகேட்டயான்கள்","ex.benzene":"💊 பென்சீன் உடனிசைவு (நைட்ரோஃபீனால்)","ex.chloro":"🌾 குளோரோஅசிட்டிக் அமில வலிமை",
  "v.sp":"வகைப்பொருள்","v.cls":"வகை","v.ah":"α-H அணுக்கள்","v.hs":"மிகை இணைவு அமைப்புகள்","v.pi":"+I ஆல்கைல் தொகுதிகள்","v.x":"மூல அமிலத்தைவிட வலிமை","v.al":"0.1 M இல் அயனியாக்கம்",
  "u.x":"{x} மடங்கு","u.ah":"{h} α-H","a.h":"{h} α-H, {h} அமைப்புகள்",
  "c.me":"மெத்தில் நேரயனி","c.p":"முதல்நிலை (1°)","c.s":"இரண்டாம்நிலை (2°)","c.t":"மூன்றாம்நிலை (3°)",
  "t1.0":"{f}: α-கார்பனில் உள்ள {n} Cl அணுக்கள் எலக்ட்ரான்களை இழுக்கின்றன (–I). pKₐ = {k}, எனவே இது எத்தனாயிக் அமிலத்தைவிட {x} மடங்கு வலிமை; 0.1 M இல் {al} % அயனியாக்கம் (pH {ph}).",
  "t1.1":"{f} ஒரு {cls} கார்போகேட்டயான்: {h} α-C–H பிணைப்புகள் வெற்று p ஆர்பிட்டாலுடன் மேற்பொருந்தலாம் (மிகை இணைவு), இதனால் {h} கூடுதல் அமைப்புகள்; {n} ஆல்கைல் தொகுதிகள் எலக்ட்ரான்களைத் தள்ளுகின்றன (+I).",
  "t1.2":"{f}: {n} –NO₂ தொகுதிகள் உடனிசைவு (–R), தூண்டல் (–I) மூலம் வளையத்தின் மின்சுமையை இழுக்கின்றன. pKₐ = {k}: ஃபீனாலைவிட {x} மடங்கு அமிலத்தன்மை; 0.1 M இல் {al} % அயனியாக்கம் (pH {ph}).",
  "t2.0":"தூண்டல் விளைவு σ பிணைப்புகள் வழியே சென்று விரைவில் மறைகிறது: 2-குளோரோபியூட்டனாயிக் அமிலம் (pKₐ 2.86) 4-குளோரோபியூட்டனாயிக் அமிலத்தைவிட (pKₐ 4.52) மிக வலிமை. ஒவ்வொரு கூடுதல் Cl உம் இழுப்பைக் கூட்டுகிறது.",
  "t2.1":"கார்போகேட்டயான் நிலைப்பு: 3° > 2° > 1° > CH₃⁺, ஏனெனில் அதிக ஆல்கைல் தொகுதிகள் என்றால் அதிக +I தள்ளலும் அதிக மிகை இணைவும். அல்லைல், பென்சைல் நேரயனிகள் உடனிசைவால் இன்னும் நிலையானவை.",
  "t2.2":"ஃபீனாக்சைடில் O⁻ மின்சுமை ஆர்த்தோ, பாரா கார்பன்களுக்குப் பரவுகிறது; அந்த இடங்களில் உள்ள –NO₂ மின்சுமையைத் தன் ஆக்சிஜன்களுக்கு எடுத்துச் செல்கிறது. மெட்டா இடத்தில் உள்ள –NO₂ –I ஆல் மட்டுமே இழுக்கிறது, எனவே 3-நைட்ரோஃபீனால் (pKₐ 8.4) 4-நைட்ரோஃபீனாலைவிட வலிமை குறைந்தது.",
  "t3.0":"கேளுங்கள்: F–CH₂–CO⁠OH, Cl–CH₂–CO⁠OH இவற்றில் எது வலிமையான அமிலம்? (ஃப்ளூரோ: F அதிக எலக்ட்ரான் கவர்வது, வலிமையான –I; pKₐ 2.59, அதற்கு 2.86.)",
  "t3.1":"கேளுங்கள்: (CH₃)₃C⁺ ஏன் CH₃–CH₂⁺ ஐவிட நிலையானது? (ஒன்பது α-H, மூன்று அல்ல: அதிக மிகை இணைவும் மூன்று +I தொகுதிகளும் நேர் மின்சுமையைப் பரப்புகின்றன.)",
  "t3.2":"கேளுங்கள்: ஃபீனால் அமிலம், எத்தனால் அல்ல, ஏன்? (ஃபீனாக்சைடு மின்சுமை உடனிசைவால் வளையத்தில் பரவுகிறது; எத்தாக்சைடில் அது ஒரே ஆக்சிஜனில் இருக்கிறது.)",
  "t4.phenol":"ஃபீனால் நீல லிட்மஸைச் சிறிதளவே சிவப்பாக்குகிறது, ஆனால் ஆல்கஹால்களைப் போலன்றி Na⁠OH இல் கரைகிறது. காரணம் உடனிசைவு: ஃபீனாக்சைடு அயனி நிலைப்படுகிறது, எனவே ஃபீனால் எத்தனாலைவிட மிக எளிதில் H⁺ தருகிறது.",
  "t4.carbo":"சுத்திகரிப்பு ஆலையில் பெட்ரோல் மூலக்கூறுகளின் வினையூக்கப் பிளத்தலும் மாற்றியமாக்கலும் கார்போகேட்டயான்கள் வழியே நடக்கின்றன. மூன்றாம்நிலை கார்போகேட்டயான்கள் எளிதில் உருவாவதால் இயந்திரத்துக்கு நல்ல கிளை ஆல்கேன்கள் உருவாகின்றன.",
  "t4.benzene":"பென்சீன் ஒரு உடனிசைவுக் கலப்பு: ஆறு C–C பிணைப்புகளும் சம நீளம் (139 pm), வளையம் ஒரு கெக்குலே அமைப்பைவிட சுமார் 150 kJ/மோல் அதிக நிலையானது. 4-நைட்ரோஃபீனால் பாராசிட்டமால் தயாரிக்கும் தொழிற்சாலைகளின் மூலப்பொருள்.",
  "t4.chloro":"களைக்கொல்லிகள், கெட்டியாக்கிகள் தயாரிக்க குளோரோஎத்தனாயிக் அமிலம் தொழிற்சாலைகளில் உற்பத்தியாகிறது. ஒரு Cl அதை எத்தனாயிக் அமிலத்தைவிட சுமார் 80 மடங்கு, மூன்று Cl சுமார் 13 000 மடங்கு வலிமையாக்குகின்றன.",
  "c.h.0":"தூண்டல் விளைவு (–I)","c.h.1":"மிகை இணைவு + +I","c.h.2":"உடனிசைவு (–R) மின்சுமையைப் பரப்புகிறது",
  "c.pull":"{n} Cl e⁻ இழுக்கின்றன","c.ah":"α-H: {h} → வெற்று p","c.spread":"மின்சுமை {s} அணுக்களில் பரவல்",
  "c.r.0":"α-கார்பனில் Cl","c.r.1":"α-H அணுக்கள்","c.r.2":"ஃபீனாலில் –NO₂","c.more.0":"நீண்ட பட்டை = வலிமையான அமிலம்","c.more.1":"நீண்ட பட்டை = அதிக நிலைப்பு","c.more.2":"நீண்ட பட்டை = வலிமையான அமிலம்",
  "q1.0":"பலகையில்: {f} இன் pKₐ {k}; எத்தனாயிக் அமிலத்தின் {p0}. {f} எத்தனை மடங்கு வலிமையானது?",
  "q1.2":"பலகையில்: {f} இன் pKₐ {k}; ஃபீனாலின் {p0}. இது எத்தனை மடங்கு அதிக அமிலத்தன்மை கொண்டது?",
  "q1.1":"பலகையில்: {f}. இதில் எத்தனை α-ஹைட்ரஜன்களும் மிகை இணைவு அமைப்புகளும் உள்ளன?",
  "s.x":"Kₐ விகிதம் = 10^({p0} − {k}) = 10^({d})","s.me":"{n} CH₃ தொகுதிகள் × 3 H = {h} α-H","s.hs":"ஒவ்வொரு α-H க்கும் ஒரு அமைப்பு → {h}","s.ah":"C=C அல்லது வளையத்தின் அருகிலுள்ள கார்பன்களின் H களை எண்ணுக: {h}",
  "q2":"{f} இல் எத்தனை மிகை இணைவு அமைப்புகள் (ஒவ்வொரு α-H க்கும் ஒன்று) உள்ளன?",
  "q3":"{c}-குளோரோபியூட்டனாயிக் அமிலத்தின் pKₐ {k}; பியூட்டனாயிக் அமிலத்தின் 4.82. குளோரோ அமிலம் எத்தனை மடங்கு வலிமையானது?",
  "q4.0":"ஃபீனால் (pKₐ 10.0) இன் {c} M கரைசலின் pH காண்க.","q4.1":"4-நைட்ரோஃபீனால் (pKₐ 7.15) இன் {c} M கரைசலின் pH காண்க.",
  "p.v":"காட்சி",
  "ex.radical":"☀️ பிணைப்பு உடைதல்: தனி உறுப்புகள், அயனிகள்",
  "c.h.f":"R–Br பிணைப்புப் பிளவு",
  "c.homo":"சமப் பிளவு: இரண்டு தனி உறுப்புகள்",
  "c.het":"சமமற்ற பிளவு: கார்போகேட்டயான் + எதிரயனி",
  "c.anion":"C–உலோகப் பிணைப்பு → R:⁻ கார்பனயான்",
  "t4.radical":"சூரிய ஒளி Cl–Cl பிணைப்பைச் சமப் பிளவாக உடைக்கிறது: Cl• உறுப்புகள் மீத்தேனின் குளோரினேற்றம் போன்ற சங்கிலி வினைகளைத் தொடங்குகின்றன; சி.எஃப்.சி. களிலிருந்து வரும் உறுப்புகள் மேல் வளிமண்டல ஓசோனை உடைக்கின்றன. முனைவுக் கரைப்பான்கள் சமமற்ற பிளவுக்கு உதவுகின்றன.",
  "t5":"பிணைப்புகள் இரண்டு வழிகளில் உடைகின்றன. சமப் பிளவு (வெப்பம் அல்லது ஒளி): ஒவ்வொரு அணுவும் ஒரு எலக்ட்ரானை வைத்துக்கொள்கிறது, தனி உறுப்புகள் (R•) உருவாகின்றன. சமமற்ற பிளவு (முனைவுக் கரைப்பான்): ஒரு அணு இரண்டு எலக்ட்ரான்களையும் எடுக்கிறது; கார்போகேட்டயான் (R⁺) அல்லது கார்பனயான் (R:⁻) மற்றும் ஒரு அயனி உருவாகின்றன.",
  "t5f":"R = {r}: சமப் பிளவு {r}• உறுப்பையும், சமமற்ற பிளவு {r}⁺ கார்போகேட்டயானையும் தருகிறது. இரண்டும் {h} α-H ஆல் நிலைப்படுகின்றன (மிகை இணைவு): 3° > 2° > 1° > மெத்தில். கார்பனயான் R:⁻ எதிர்மாறு: மெத்தில் > 1° > 2° > 3°.",
  "t6":"வினைப்பொருள்கள்: எலக்ட்ரான் கவரிகள் எலக்ட்ரான்களைத் தேடுகின்றன (H⁺, NO₂⁺, Br⁺, கார்போகேட்டயான்கள்); கருக்கவரிகள் எலக்ட்ரான் இரட்டையைத் தருகின்றன (OH⁻, CN⁻, NH₃, H₂O). வினை வகைகள்: பதிலீடு (ஒரு தொகுதிக்குப் பதில் மற்றொன்று), சேர்க்கை (C=C அல்லது C=O மீது), நீக்கம் (சிறிய மூலக்கூறு வெளியேறி C=C உருவாகிறது), மறுசீரமைப்பு (மூலக்கூறுக்குள் அணுக்கள் இடம் மாறுதல்).",
  "t7":"எலக்ட்ரோமெரிக் விளைவு (E): தாக்கும் வினைப்பொருள் C=C அல்லது C=O அருகே வரும்போது π எலக்ட்ரான் இரட்டை முழுவதுமாக ஒரு அணுவுக்கு நகர்கிறது (+E: வினைப்பொருளை நோக்கி, −E: விலகி). இது தற்காலிகமானது, வினைப்பொருள் நீங்கியதும் மறைகிறது; தூண்டல், உடனிசைவு விளைவுகள் நிலையானவை.",
  "q5":"கரிம வினையின் வகையைக் கூறுக (பதிலீடு, சேர்க்கை, நீக்கம் அல்லது மறுசீரமைப்பு): {eq}",
  "s5a":"கரிம மூலக்கூறு எதை இழக்கிறது, எதைப் பெறுகிறது என ஒப்பிடுக",
  "w.sub":"ஒரு அணு அல்லது தொகுதிக்குப் பதில் மற்றொன்று வருகிறது",
  "w.add":"பல்பிணைப்பின் மீது இரண்டு பகுதிகள் சேர்ந்து அது ஒற்றைப் பிணைப்பாகிறது",
  "w.eli":"ஒரு சிறிய மூலக்கூறு வெளியேறி C=C இரட்டைப் பிணைப்பு உருவாகிறது",
  "w.rea":"அதே அணுக்கள், புதிய அமைப்பில் மாற்றி அமைகின்றன",
  "ty.sub":"பதிலீடு",
  "ty.add":"சேர்க்கை",
  "ty.eli":"நீக்கம்",
  "ty.rea":"மறுசீரமைப்பு",
  "q6":"{g} எலக்ட்ரான் கவரியா, கருக்கவரியா?",
  "s6a":"எலக்ட்ரான் கவரி: எலக்ட்ரான் குறைவு, இரட்டையை ஏற்கும்; கருக்கவரி: தர இரட்டை உண்டு",
  "s6e":"{g} நேர்மின் அல்லது எலக்ட்ரான் குறைவுடையது: எலக்ட்ரான் இரட்டையை ஏற்கிறது",
  "s6n":"{g} இடம் தருவதற்குத் தனி இரட்டை அல்லது எதிர்மின் உண்டு",
  "a6e":"எலக்ட்ரான் கவரி",
  "a6n":"கருக்கவரி",
  "q7":"{b} பிணைப்பு {c} உடைகிறது. பிளவு சமமானதா சமமற்றதா, என்ன உருவாகிறது?",
  "cd.uv":"புற ஊதா ஒளியில்",
  "cd.wat":"முனைவுக் கரைப்பானில் (நீர்)",
  "cd.hot":"சுமார் 800 K வரை சூடாக்கும்போது",
  "cd.met":"கரிம உலோக வினைப்பொருளில்",
  "s7.homo":"முனைவற்ற பிணைப்பு, வெப்பம் அல்லது ஒளி: ஒவ்வொரு அணுவும் ஒரு எலக்ட்ரானை வைத்துக்கொள்கிறது",
  "s7.het":"முனைவுப் பிணைப்பு அல்லது முனைவுக் கரைப்பான்: அதிக எலக்ட்ரான் கவர்திறன் உள்ள அணு இரண்டு எலக்ட்ரான்களையும் எடுக்கிறது",
  "a7.homo":"சமப் பிளவு: {p}",
  "a7.het":"சமமற்ற பிளவு: {p}"
 },
 kn:{
   "sw.bn":"{x} ಬಿಲಿಯನ್","sw.mn":"{x} ಮಿಲಿಯನ್","sw.st_phenol":"ಫೀನಾಲ್ ದುರ್ಬಲ ಆಮ್ಲ, ಆದರೆ ಆಲ್ಕೋಹಾಲ್ ಆಮ್ಲವೇ ಅಲ್ಲ. ಏಕೆ?","sw.st_benzene":"ಉಂಗುರ ಅಣುವಾದ ನೈಟ್ರೋಫೀನಾಲ್ ಅನ್ನು ಕಾರ್ಖಾನೆಗಳಲ್ಲಿ ಪ್ಯಾರಾಸಿಟಮಾಲ್ ಮಾಡಲು ಬಳಸುತ್ತಾರೆ.","sw.st_carbo":"ಸಂಸ್ಕರಣಾಗಾರದಲ್ಲಿ ಪೆಟ್ರೋಲ್ ಅಣುಗಳು ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್‌ಗಳ ಮೂಲಕ ಒಡೆದು ಮತ್ತೆ ರೂಪುಗೊಳ್ಳುತ್ತವೆ: ಇವು + ಆವೇಶವಿರುವ ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳು.","sw.st_chloro":"ಕಳೆನಾಶಕಗಳಿಗಾಗಿ ಕಾರ್ಖಾನೆಗಳು ಕ್ಲೋರೋಅಸಿಟಿಕ್ ಆಮ್ಲ ತಯಾರಿಸುತ್ತವೆ.","sw.st_radical":"ಬಿಸಿಲು ಮತ್ತು ಶಾಖ ರಾಸಾಯನಿಕ ಬಂಧಗಳನ್ನು ಮುರಿಯಬಹುದು.","sw.fisBond":"ಇಲ್ಲಿ ಈ ಅಣುವಿನ C–Br ಬಂಧ ಮುರಿಯುತ್ತದೆ: {g}–Br.","sw.fisWhat":"ಬಂಧ ಎಂದರೆ ಹಂಚಿಕೊಂಡ ಎಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿ. ಅದು <b>ಸಮವಾಗಿ</b> ಮುರಿಯಬಹುದು (ಪ್ರತಿ ಬದಿಗೆ 1 ಎಲೆಕ್ಟ್ರಾನ್: ಎರಡು ರ‍್ಯಾಡಿಕಲ್‌ಗಳು, ಶಾಖ ಅಥವಾ ಬೆಳಕಿನಿಂದ) ಅಥವಾ <b>ಅಸಮವಾಗಿ</b> (Br ಎರಡನ್ನೂ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ: ಒಂದು + ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ ಮತ್ತು Br⁻, ನೀರಿನಲ್ಲಿ).","sw.fisH1":"ಉಳಿದ ಕಾರ್ಬನ್‌ನ CH₃ ನೆರೆಯವರು: {n} × 3 H = ಪಕ್ಕದಲ್ಲಿ {h} C–H ಬಂಧಗಳು; ಇವು ಅದಕ್ಕೆ ಸ್ವಲ್ಪ ಎಲೆಕ್ಟ್ರಾನ್ ಸಹಾಯ ನೀಡುತ್ತವೆ.","sw.fisH":"ಉಳಿದ ಕಾರ್ಬನ್‌ನ CH₃ ನೆರೆಯವರು: {n} × 3 H = ಪಕ್ಕದಲ್ಲಿ {h} C–H ಬಂಧಗಳು; ಇವು ಅದಕ್ಕೆ ಸ್ವಲ್ಪ ಎಲೆಕ್ಟ್ರಾನ್ ಸಹಾಯ ನೀಡುತ್ತವೆ.","sw.fisMore3":"ಸಹಾಯಕರು ಹೆಚ್ಚು = ಸ್ಥಿರತೆ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಇದು (ತೃತೀಯ) ಅತ್ಯಂತ ಸುಲಭವಾಗಿ ರೂಪುಗೊಳ್ಳುತ್ತದೆ: ತೃತೀಯ > ದ್ವಿತೀಯ > ಪ್ರಾಥಮಿಕ > ಮೀಥೈಲ್.","sw.fisMore0":"ಸಹಾಯಕರು ಹೆಚ್ಚು = ಸ್ಥಿರತೆ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಒಂಟಿ CH₃ ರೂಪುಗೊಳ್ಳುವುದು ಅತ್ಯಂತ ಕಷ್ಟ: ತೃತೀಯ > ದ್ವಿತೀಯ > ಪ್ರಾಥಮಿಕ > ಮೀಥೈಲ್.","sw.fisMoreMid":"ಸಹಾಯಕರು ಹೆಚ್ಚು = ಸ್ಥಿರತೆ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಇದು ಕ್ರಮದ ಮಧ್ಯದಲ್ಲಿದೆ: ತೃತೀಯ > ದ್ವಿತೀಯ > ಪ್ರಾಥಮಿಕ > ಮೀಥೈಲ್.","sw.fisTry":"ಪ್ರಯತ್ನಿಸು: ಗುಂಪುಗಳ ಸಂಖ್ಯೆ ಬದಲಿಸಿ, ಸಹಾಯಕರ ಎಣಿಕೆ ಬದಲಾಗುವುದನ್ನು ನೋಡು.","sw.board":"ಬೋರ್ಡ್ ತೋರಿಸುತ್ತಿದೆ: <b>{f}</b>.","sw.cIntro":"ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್‌ನಲ್ಲಿ ಒಂದು ಕಾರ್ಬನ್‌ಗೆ ಎಲೆಕ್ಟ್ರಾನ್ ಕೊರತೆ (+). ಪ್ರತಿ CH₃ ನೆರೆಯವನು ತನ್ನ C–H ಬಂಧಗಳಿಂದ ಸ್ವಲ್ಪ ಎಲೆಕ್ಟ್ರಾನ್ ಸಹಾಯ ತಳ್ಳುತ್ತಾನೆ (ಅತಿಸಂಯುಗ್ಮನ): ಸಹಾಯ ಹೆಚ್ಚು, ಸ್ಥಿರತೆ ಹೆಚ್ಚು.","sw.cHas1":"CH₃ ಗುಂಪುಗಳು: {n} × 3 H = <b>{h}</b> ಸಹಾಯಕ C–H ಬಂಧಗಳು. ಇದು ಈ ಬಗೆಯ ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್: {cls}.","sw.cHas":"CH₃ ಗುಂಪುಗಳು: {n} × 3 H = <b>{h}</b> ಸಹಾಯಕ C–H ಬಂಧಗಳು. ಇದು ಈ ಬಗೆಯ ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್: {cls}.","sw.cOrder3":"ಸ್ಥಿರತೆಯ ಕ್ರಮ: ತೃತೀಯ > ದ್ವಿತೀಯ > ಪ್ರಾಥಮಿಕ > ಮೀಥೈಲ್. ಇದು ಅತ್ಯಂತ ಸ್ಥಿರ, ಆದ್ದರಿಂದ ಅತ್ಯಂತ ಸುಲಭವಾಗಿ ರೂಪುಗೊಳ್ಳುತ್ತದೆ.","sw.cOrder0":"ಸ್ಥಿರತೆಯ ಕ್ರಮ: ತೃತೀಯ > ದ್ವಿತೀಯ > ಪ್ರಾಥಮಿಕ > ಮೀಥೈಲ್. ಇದು ಅತ್ಯಂತ ಕಡಿಮೆ ಸ್ಥಿರ.","sw.cOrderMid":"ಸ್ಥಿರತೆಯ ಕ್ರಮ: ತೃತೀಯ > ದ್ವಿತೀಯ > ಪ್ರಾಥಮಿಕ > ಮೀಥೈಲ್. ಇದು ಮಧ್ಯದಲ್ಲಿದೆ.","sw.cTry":"ಪ್ರಯತ್ನಿಸು: CH₃ ಗುಂಪುಗಳ ಸಂಖ್ಯೆ ಬದಲಿಸಿ, ಪಟ್ಟಿ ಬೆಳೆಯುವುದನ್ನು ನೋಡು.","sw.indCl":"Cl ಪರಮಾಣುಗಳು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಸೆಳೆದುಕೊಳ್ಳುತ್ತವೆ. ಪ್ರತಿ Cl ಆಮ್ಲದ O–H ನಿಂದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ದೂರ ಎಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ H⁺ ಸುಲಭವಾಗಿ ಹೊರಡುತ್ತದೆ ಮತ್ತು ಆಮ್ಲ <b>ಪ್ರಬಲ</b> ಆಗುತ್ತದೆ (ಪ್ರೇರಕ ಪರಿಣಾಮ).","sw.resNO2":"ಫೀನಾಲ್ H⁺ ಕೊಟ್ಟಾಗ, ಉಳಿದ − ಆವೇಶ ಉಂಗುರದ ಸುತ್ತ ಹರಡುತ್ತದೆ (ಅನುರಣನ). –NO₂ ಗುಂಪುಗಳು ಆ ಆವೇಶವನ್ನು ಇನ್ನೂ ದೂರ ಎಳೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ H⁺ ಕೊಡುವುದು <b>ಸುಲಭ</b> ಆಗುತ್ತದೆ.","sw.n0Cl":"Cl ಇಲ್ಲದಿದ್ದರೆ, ಇದು ಸಾಮಾನ್ಯ ಎಥನೋಯಿಕ್ ಆಮ್ಲ (ವಿನೆಗರ್‌ನ ಆಮ್ಲ): pKa = {pk} (ಆಮ್ಲ ಅಂಕ: ಚಿಕ್ಕದು = ಪ್ರಬಲ).","sw.n0NO2":"–NO₂ ಇಲ್ಲದಿದ್ದರೆ, ಇದು ಸಾಮಾನ್ಯ ಫೀನಾಲ್: pKa = {pk} (ಆಮ್ಲ ಅಂಕ: ಚಿಕ್ಕದು = ಪ್ರಬಲ).","sw.nCl":"Cl ಸಂಖ್ಯೆ {n} ಆದಾಗ pKa = {pk} (ಆಮ್ಲ ಅಂಕ: ಚಿಕ್ಕದು = ಪ್ರಬಲ), 4.76 ರಿಂದ ಇಳಿದಿದೆ. ಅಂದರೆ ಇದು ಸಾಮಾನ್ಯ ಎಥನೋಯಿಕ್ ಆಮ್ಲಕ್ಕಿಂತ ಸುಮಾರು <b>{x} ಪಟ್ಟು</b> ಪ್ರಬಲ.","sw.nNO2":"–NO₂ ಸಂಖ್ಯೆ {n} ಆದಾಗ pKa = {pk} (ಆಮ್ಲ ಅಂಕ: ಚಿಕ್ಕದು = ಪ್ರಬಲ), 10 ರಿಂದ ಇಳಿದಿದೆ. ಅಂದರೆ ಇದು ಸಾಮಾನ್ಯ ಫೀನಾಲ್‌ಗಿಂತ ಸುಮಾರು <b>{x} ಪಟ್ಟು</b> ಪ್ರಬಲ.","sw.alLow":"0.1 M ದ್ರಾವಣದಲ್ಲಿ 1,000 ಅಣುಗಳಲ್ಲಿ 1 ಕ್ಕಿಂತ ಕಡಿಮೆ ಅಣುಗಳು ತಮ್ಮ H⁺ ಕೊಡುತ್ತವೆ (pH {pH}).","sw.alPct":"0.1 M ದ್ರಾವಣದಲ್ಲಿ 100 ಅಣುಗಳಲ್ಲಿ ಸುಮಾರು {a} ಅಣುಗಳು ತಮ್ಮ H⁺ ಕೊಡುತ್ತವೆ (pH {pH}).","sw.safe":"ಸುರಕ್ಷತೆ: ಟ್ರೈನೈಟ್ರೋಫೀನಾಲ್ (ಪಿಕ್ರಿಕ್ ಆಮ್ಲ) ಸ್ಫೋಟಿಸಬಹುದು; ತರಬೇತಿ ಪಡೆದವರು ಮಾತ್ರ ಅದನ್ನು ನಿರ್ವಹಿಸುತ್ತಾರೆ.","sw.tryCl":"ಪ್ರಯತ್ನಿಸು: Cl ಪರಮಾಣುಗಳ ಸಂಖ್ಯೆ ಬದಲಿಸಿ, ಆಮ್ಲ ಬಲದ ಪಟ್ಟಿ ಬೆಳೆಯುವುದನ್ನು ನೋಡು.","sw.tryNO2":"ಪ್ರಯತ್ನಿಸು: –NO₂ ಗುಂಪುಗಳ ಸಂಖ್ಯೆ ಬದಲಿಸಿ, ಆಮ್ಲ ಬಲದ ಪಟ್ಟಿ ಬೆಳೆಯುವುದನ್ನು ನೋಡು.",
  "name":"ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಪರಿಣಾಮಗಳು: ಪ್ರೇರಕ, ಅನುರಣನ, ಅತಿಸಂಯುಗ್ಮನ",
  "fsub":"ಪರಮಾಣುಗಳು ಮತ್ತು ಗುಂಪುಗಳು σ ಬಂಧಗಳ ಮೂಲಕ (ಪ್ರೇರಕ), π ವ್ಯವಸ್ಥೆಗಳ ಮೂಲಕ (ಅನುರಣನ) ಅಥವಾ α-C–H ಬಂಧಗಳಿಂದ (ಅತಿಸಂಯುಗ್ಮನ) ಎಲೆಕ್ಟ್ರಾನ್ ತಳ್ಳುತ್ತವೆ ಅಥವಾ ಎಳೆಯುತ್ತವೆ; ಆವೇಶ ಹರಡಿದರೆ ಅಯಾನ್ ಸ್ಥಿರವಾಗುತ್ತದೆ",
  "idea":"ಕೆಲವು ಆಮ್ಲಗಳು ಏಕೆ ಪ್ರಬಲ, ಕೆಲವು ಅಯಾನುಗಳು ಏಕೆ ಸ್ಥಿರ ಎಂಬುದನ್ನು ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಪರಿಣಾಮಗಳು ವಿವರಿಸುತ್ತವೆ. ಪ್ರೇರಕ ಪರಿಣಾಮ σ ಬಂಧದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಶಾಶ್ವತ ಸ್ಥಳಾಂತರ: ಋಣವಿದ್ಯುತ್ಕಾರಕ ಪರಮಾಣುಗಳು (Cl, F, –NO₂) ಎಳೆಯುತ್ತವೆ (–I), ಆಲ್ಕೈಲ್ ಗುಂಪುಗಳು ತಳ್ಳುತ್ತವೆ (+I); ದೂರದೊಂದಿಗೆ ಇದು ಬೇಗ ಕಡಿಮೆಯಾಗುತ್ತದೆ. ಅನುರಣನ (ಮೆಸೊಮೆರಿಕ್) ಪರಿಣಾಮ π ಎಲೆಕ್ಟ್ರಾನ್ ಅಥವಾ ಏಕಾಂಗಿ ಜೋಡಿಗಳನ್ನು ಸಂಯುಗ್ಮ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ಸರಿಸುತ್ತದೆ: ಫೀನಾಕ್ಸೈಡ್ ಅಯಾನಿನಲ್ಲಿ ಋಣ ಆವೇಶ ಉಂಗುರದಲ್ಲಿ ಹರಡುತ್ತದೆ, ಆರ್ಥೋ/ಪ್ಯಾರಾ ಸ್ಥಾನಗಳ –NO₂ ಗುಂಪುಗಳು ಅದನ್ನು ಇನ್ನಷ್ಟು ಹರಡುತ್ತವೆ (–R). ಬೆಂಜೀನ್ ಸ್ವತಃ ಎರಡು ಕೆಕುಲೆ ರಚನೆಗಳ ಅನುರಣನ ಸಂಕರ. ಅತಿಸಂಯುಗ್ಮನ ಎಂದರೆ α-C–H σ ಬಂಧಗಳು ಖಾಲಿ p ಕಕ್ಷೆ ಅಥವಾ π ಬಂಧದೊಂದಿಗೆ ಅತಿಕ್ರಮಿಸುವುದು: ಪ್ರತಿ α-H ಒಂದು 'ಬಂಧರಹಿತ' ರಚನೆ ಸೇರಿಸುತ್ತದೆ. ಮೂರರ ನಿಯಮ: ಆವೇಶ ಎಷ್ಟು ಹರಡುತ್ತದೋ ಅಯಾನ್ ಅಷ್ಟು ಸ್ಥಿರ, ಆದ್ದರಿಂದ ಆಮ್ಲ ಅಷ್ಟು ಪ್ರಬಲ ಅಥವಾ ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ ಅಷ್ಟು ಸ್ಥಿರ (3° > 2° > 1° > CH₃⁺).",
  "p.f":"ಕುಟುಂಬ","p.n":"ಪ್ರತಿಸ್ಥಾಪಕಗಳ ಸಂಖ್ಯೆ",
  "ex.phenol":"⚗️ ಫೀನಾಲ್ ಏಕೆ ಆಮ್ಲೀಯ","ex.carbo":"⛽ ಪೆಟ್ರೋಲ್ ಭಂಜನದಲ್ಲಿ ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್","ex.benzene":"💊 ಬೆಂಜೀನ್ ಅನುರಣನ (ನೈಟ್ರೋಫೀನಾಲ್)","ex.chloro":"🌾 ಕ್ಲೋರೋಅಸಿಟಿಕ್ ಆಮ್ಲದ ಪ್ರಬಲತೆ",
  "v.sp":"ಪ್ರಭೇದ","v.cls":"ಬಗೆ","v.ah":"α-H ಪರಮಾಣುಗಳು","v.hs":"ಅತಿಸಂಯುಗ್ಮನ ರಚನೆಗಳು","v.pi":"+I ಆಲ್ಕೈಲ್ ಗುಂಪುಗಳು","v.x":"ಮೂಲ ಆಮ್ಲಕ್ಕಿಂತ ಪ್ರಬಲ","v.al":"0.1 M ನಲ್ಲಿ ಅಯಾನೀಕರಣ",
  "u.x":"{x} ಪಟ್ಟು","u.ah":"{h} α-H","a.h":"{h} α-H, {h} ರಚನೆಗಳು",
  "c.me":"ಮೀಥೈಲ್ ಧನಅಯಾನ್","c.p":"ಪ್ರಾಥಮಿಕ (1°)","c.s":"ದ್ವಿತೀಯ (2°)","c.t":"ತೃತೀಯ (3°)",
  "t1.0":"{f}: α-ಕಾರ್ಬನ್ ಮೇಲಿನ {n} Cl ಪರಮಾಣುಗಳು ಎಲೆಕ್ಟ್ರಾನ್ ಎಳೆಯುತ್ತವೆ (–I). pKₐ = {k}, ಆದ್ದರಿಂದ ಇದು ಎಥನೋಯಿಕ್ ಆಮ್ಲಕ್ಕಿಂತ {x} ಪಟ್ಟು ಪ್ರಬಲ; 0.1 M ನಲ್ಲಿ {al} % ಅಯಾನೀಕರಣ (pH {ph}).",
  "t1.1":"{f} ಒಂದು {cls} ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್: {h} α-C–H ಬಂಧಗಳು ಖಾಲಿ p ಕಕ್ಷೆಯೊಂದಿಗೆ ಅತಿಕ್ರಮಿಸಬಹುದು (ಅತಿಸಂಯುಗ್ಮನ), ಇದರಿಂದ {h} ಹೆಚ್ಚುವರಿ ರಚನೆಗಳು; {n} ಆಲ್ಕೈಲ್ ಗುಂಪುಗಳು ಎಲೆಕ್ಟ್ರಾನ್ ತಳ್ಳುತ್ತವೆ (+I).",
  "t1.2":"{f}: {n} –NO₂ ಗುಂಪುಗಳು ಅನುರಣನ (–R) ಮತ್ತು ಪ್ರೇರಣೆ (–I) ಮೂಲಕ ಉಂಗುರದ ಆವೇಶ ಎಳೆಯುತ್ತವೆ. pKₐ = {k}: ಫೀನಾಲ್‌ಗಿಂತ {x} ಪಟ್ಟು ಆಮ್ಲೀಯ; 0.1 M ನಲ್ಲಿ {al} % ಅಯಾನೀಕರಣ (pH {ph}).",
  "t2.0":"ಪ್ರೇರಕ ಪರಿಣಾಮ σ ಬಂಧಗಳ ಮೂಲಕ ಸಾಗಿ ಬೇಗ ಮಾಯವಾಗುತ್ತದೆ: 2-ಕ್ಲೋರೋಬ್ಯೂಟನೋಯಿಕ್ ಆಮ್ಲ (pKₐ 2.86) 4-ಕ್ಲೋರೋಬ್ಯೂಟನೋಯಿಕ್ ಆಮ್ಲಕ್ಕಿಂತ (pKₐ 4.52) ತುಂಬಾ ಪ್ರಬಲ. ಪ್ರತಿ ಹೆಚ್ಚುವರಿ Cl ಎಳೆತವನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.",
  "t2.1":"ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ ಸ್ಥಿರತೆ: 3° > 2° > 1° > CH₃⁺, ಏಕೆಂದರೆ ಹೆಚ್ಚು ಆಲ್ಕೈಲ್ ಗುಂಪುಗಳು ಎಂದರೆ ಹೆಚ್ಚು +I ತಳ್ಳುವಿಕೆ ಮತ್ತು ಹೆಚ್ಚು ಅತಿಸಂಯುಗ್ಮನ. ಅಲೈಲ್ ಮತ್ತು ಬೆಂಜೈಲ್ ಧನಅಯಾನುಗಳು ಅನುರಣನದಿಂದ ಇನ್ನೂ ಸ್ಥಿರ.",
  "t2.2":"ಫೀನಾಕ್ಸೈಡ್‌ನಲ್ಲಿ O⁻ ಆವೇಶ ಆರ್ಥೋ ಮತ್ತು ಪ್ಯಾರಾ ಕಾರ್ಬನ್‌ಗಳಿಗೆ ಹರಡುತ್ತದೆ; ಆ ಸ್ಥಾನಗಳ –NO₂ ಆವೇಶವನ್ನು ತನ್ನ ಆಕ್ಸಿಜನ್‌ಗಳಿಗೆ ಕೊಂಡೊಯ್ಯುತ್ತದೆ. ಮೆಟಾ ಸ್ಥಾನದ –NO₂ ಕೇವಲ –I ನಿಂದ ಎಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ 3-ನೈಟ್ರೋಫೀನಾಲ್ (pKₐ 8.4) 4-ನೈಟ್ರೋಫೀನಾಲ್‌ಗಿಂತ ದುರ್ಬಲ.",
  "t3.0":"ಕೇಳಿ: F–CH₂–CO⁠OH ಮತ್ತು Cl–CH₂–CO⁠OH ಗಳಲ್ಲಿ ಯಾವುದು ಪ್ರಬಲ ಆಮ್ಲ? (ಫ್ಲೋರೋ: F ಹೆಚ್ಚು ಋಣವಿದ್ಯುತ್ಕಾರಕ, ಪ್ರಬಲ –I; pKₐ 2.59, ಅದಕ್ಕೆ 2.86.)",
  "t3.1":"ಕೇಳಿ: (CH₃)₃C⁺ ಏಕೆ CH₃–CH₂⁺ ಗಿಂತ ಸ್ಥಿರ? (ಒಂಬತ್ತು α-H, ಮೂರಲ್ಲ: ಹೆಚ್ಚು ಅತಿಸಂಯುಗ್ಮನ ಮತ್ತು ಮೂರು +I ಗುಂಪುಗಳು ಧನ ಆವೇಶವನ್ನು ಹರಡುತ್ತವೆ.)",
  "t3.2":"ಕೇಳಿ: ಫೀನಾಲ್ ಆಮ್ಲೀಯ, ಎಥನಾಲ್ ಅಲ್ಲ, ಏಕೆ? (ಫೀನಾಕ್ಸೈಡ್ ಆವೇಶ ಅನುರಣನದಿಂದ ಉಂಗುರದಲ್ಲಿ ಹರಡುತ್ತದೆ; ಎಥಾಕ್ಸೈಡ್‌ನಲ್ಲಿ ಅದು ಒಂದೇ ಆಕ್ಸಿಜನ್ ಮೇಲೆ ಇರುತ್ತದೆ.)",
  "t4.phenol":"ಫೀನಾಲ್ ನೀಲಿ ಲಿಟ್ಮಸ್ ಅನ್ನು ಸ್ವಲ್ಪವೇ ಕೆಂಪಾಗಿಸುತ್ತದೆ, ಆದರೆ ಆಲ್ಕೋಹಾಲ್‌ಗಳಂತಲ್ಲದೆ Na⁠OH ನಲ್ಲಿ ಕರಗುತ್ತದೆ. ಕಾರಣ ಅನುರಣನ: ಫೀನಾಕ್ಸೈಡ್ ಅಯಾನ್ ಸ್ಥಿರವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಫೀನಾಲ್ ಎಥನಾಲ್‌ಗಿಂತ ತುಂಬಾ ಸುಲಭವಾಗಿ H⁺ ಕೊಡುತ್ತದೆ.",
  "t4.carbo":"ಸಂಸ್ಕರಣಾಗಾರದಲ್ಲಿ ಪೆಟ್ರೋಲ್ ಅಣುಗಳ ವೇಗವರ್ಧಕ ಭಂಜನ ಮತ್ತು ಸಮಾಂಗೀಕರಣ ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್‌ಗಳ ಮೂಲಕ ನಡೆಯುತ್ತವೆ. ತೃತೀಯ ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್‌ಗಳು ಸುಲಭವಾಗಿ ಉಂಟಾಗುವುದರಿಂದ ಎಂಜಿನ್‌ಗೆ ಒಳ್ಳೆಯ ಕವಲು ಆಲ್ಕೇನ್‌ಗಳು ಉತ್ಪಾದನೆಯಾಗುತ್ತವೆ.",
  "t4.benzene":"ಬೆಂಜೀನ್ ಅನುರಣನ ಸಂಕರ: ಆರೂ C–C ಬಂಧಗಳು ಸಮಾನ ಉದ್ದ (139 pm), ಉಂಗುರ ಒಂದು ಕೆಕುಲೆ ರಚನೆಗಿಂತ ಸುಮಾರು 150 kJ/ಮೋಲ್ ಹೆಚ್ಚು ಸ್ಥಿರ. 4-ನೈಟ್ರೋಫೀನಾಲ್ ಪ್ಯಾರಾಸಿಟಮಾಲ್ ತಯಾರಿಸುವ ಕಾರ್ಖಾನೆಗಳ ಕಚ್ಚಾವಸ್ತು.",
  "t4.chloro":"ಕಳೆನಾಶಕ ಮತ್ತು ದಪ್ಪಕಾರಕಗಳನ್ನು ತಯಾರಿಸಲು ಕ್ಲೋರೋಎಥನೋಯಿಕ್ ಆಮ್ಲವನ್ನು ಕಾರ್ಖಾನೆಗಳಲ್ಲಿ ಉತ್ಪಾದಿಸುತ್ತಾರೆ. ಒಂದು Cl ಅದನ್ನು ಎಥನೋಯಿಕ್ ಆಮ್ಲಕ್ಕಿಂತ ಸುಮಾರು 80 ಪಟ್ಟು, ಮೂರು Cl ಸುಮಾರು 13 000 ಪಟ್ಟು ಪ್ರಬಲಗೊಳಿಸುತ್ತವೆ.",
  "c.h.0":"ಪ್ರೇರಕ ಪರಿಣಾಮ (–I)","c.h.1":"ಅತಿಸಂಯುಗ್ಮನ + +I","c.h.2":"ಅನುರಣನ (–R) ಆವೇಶ ಹರಡುತ್ತದೆ",
  "c.pull":"{n} Cl e⁻ ಎಳೆಯುತ್ತವೆ","c.ah":"α-H: {h} → ಖಾಲಿ p","c.spread":"ಆವೇಶ {s} ಪರಮಾಣುಗಳಲ್ಲಿ",
  "c.r.0":"α-ಕಾರ್ಬನ್ ಮೇಲೆ Cl","c.r.1":"α-H ಪರಮಾಣುಗಳು","c.r.2":"ಫೀನಾಲ್ ಮೇಲೆ –NO₂","c.more.0":"ಉದ್ದ ಪಟ್ಟಿ = ಪ್ರಬಲ ಆಮ್ಲ","c.more.1":"ಉದ್ದ ಪಟ್ಟಿ = ಹೆಚ್ಚು ಸ್ಥಿರ","c.more.2":"ಉದ್ದ ಪಟ್ಟಿ = ಪ್ರಬಲ ಆಮ್ಲ",
  "q1.0":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {f} ನ pKₐ {k}; ಎಥನೋಯಿಕ್ ಆಮ್ಲದ್ದು {p0}. {f} ಎಷ್ಟು ಪಟ್ಟು ಪ್ರಬಲ?",
  "q1.2":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {f} ನ pKₐ {k}; ಫೀನಾಲ್‌ನದು {p0}. ಇದು ಎಷ್ಟು ಪಟ್ಟು ಹೆಚ್ಚು ಆಮ್ಲೀಯ?",
  "q1.1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {f}. ಇದರಲ್ಲಿ ಎಷ್ಟು α-ಹೈಡ್ರೋಜನ್‌ಗಳು ಮತ್ತು ಎಷ್ಟು ಅತಿಸಂಯುಗ್ಮನ ರಚನೆಗಳಿವೆ?",
  "s.x":"Kₐ ಅನುಪಾತ = 10^({p0} − {k}) = 10^({d})","s.me":"{n} CH₃ ಗುಂಪುಗಳು × 3 H = {h} α-H","s.hs":"ಪ್ರತಿ α-H ಗೆ ಒಂದು ರಚನೆ → {h}","s.ah":"C=C ಅಥವಾ ಉಂಗುರದ ಪಕ್ಕದ ಕಾರ್ಬನ್‌ಗಳ H ಎಣಿಸಿ: {h}",
  "q2":"{f} ನಲ್ಲಿ ಎಷ್ಟು ಅತಿಸಂಯುಗ್ಮನ ರಚನೆಗಳು (ಪ್ರತಿ α-H ಗೆ ಒಂದು) ಇವೆ?",
  "q3":"{c}-ಕ್ಲೋರೋಬ್ಯೂಟನೋಯಿಕ್ ಆಮ್ಲದ pKₐ {k}; ಬ್ಯೂಟನೋಯಿಕ್ ಆಮ್ಲದ್ದು 4.82. ಕ್ಲೋರೋ ಆಮ್ಲ ಎಷ್ಟು ಪಟ್ಟು ಪ್ರಬಲ?",
  "q4.0":"ಫೀನಾಲ್‌ನ (pKₐ 10.0) {c} M ದ್ರಾವಣದ pH ಕಂಡುಹಿಡಿಯಿರಿ.","q4.1":"4-ನೈಟ್ರೋಫೀನಾಲ್‌ನ (pKₐ 7.15) {c} M ದ್ರಾವಣದ pH ಕಂಡುಹಿಡಿಯಿರಿ.",
  "p.v":"ನೋಟ",
  "ex.radical":"☀️ ಬಂಧ ಮುರಿಯುವುದು: ರ್ಯಾಡಿಕಲ್‌ಗಳು ಮತ್ತು ಅಯಾನುಗಳು",
  "c.h.f":"R–Br ಬಂಧ ವಿಚ್ಛೇದನ",
  "c.homo":"ಸಮವಿಚ್ಛೇದನ: ಎರಡು ಮುಕ್ತ ರ್ಯಾಡಿಕಲ್",
  "c.het":"ಅಸಮವಿಚ್ಛೇದನ: ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ + ಋಣ ಅಯಾನು",
  "c.anion":"C–ಲೋಹ ಬಂಧ → R:⁻ ಕಾರ್ಬ್ಯಾನಯಾನ್",
  "t4.radical":"ಸೂರ್ಯನ ಬೆಳಕು Cl–Cl ಬಂಧವನ್ನು ಸಮವಿಚ್ಛೇದನದಿಂದ ಮುರಿಯುತ್ತದೆ: Cl• ರ್ಯಾಡಿಕಲ್‌ಗಳು ಮೀಥೇನ್ ಕ್ಲೋರಿನೀಕರಣದಂತಹ ಸರಪಳಿ ಕ್ರಿಯೆಗಳನ್ನು ಆರಂಭಿಸುತ್ತವೆ; ಸಿ.ಎಫ್.ಸಿ. ಗಳ ರ್ಯಾಡಿಕಲ್‌ಗಳು ಮೇಲಿನ ವಾತಾವರಣದ ಓಜೋನ್ ಒಡೆಯುತ್ತವೆ. ಧ್ರುವೀಯ ದ್ರಾವಕಗಳು ಅಸಮವಿಚ್ಛೇದನಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ.",
  "t5":"ಬಂಧಗಳು ಎರಡು ರೀತಿಯಲ್ಲಿ ಮುರಿಯುತ್ತವೆ. ಸಮವಿಚ್ಛೇದನ (ಶಾಖ ಅಥವಾ ಬೆಳಕು): ಪ್ರತಿ ಪರಮಾಣು ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ ಇಟ್ಟುಕೊಳ್ಳುತ್ತದೆ, ಮುಕ್ತ ರ್ಯಾಡಿಕಲ್‌ಗಳು (R•) ಆಗುತ್ತವೆ. ಅಸಮವಿಚ್ಛೇದನ (ಧ್ರುವೀಯ ದ್ರಾವಕ): ಒಂದು ಪರಮಾಣು ಎರಡೂ ಎಲೆಕ್ಟ್ರಾನ್ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ; ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ (R⁺) ಅಥವಾ ಕಾರ್ಬ್ಯಾನಯಾನ್ (R:⁻) ಮತ್ತು ಒಂದು ಅಯಾನು ಆಗುತ್ತವೆ.",
  "t5f":"R = {r}: ಸಮವಿಚ್ಛೇದನ {r}• ರ್ಯಾಡಿಕಲ್, ಅಸಮವಿಚ್ಛೇದನ {r}⁺ ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ ಕೊಡುತ್ತದೆ. ಎರಡೂ {h} α-H ನಿಂದ ಸ್ಥಿರವಾಗುತ್ತವೆ (ಅತಿಸಂಯುಗ್ಮನ): 3° > 2° > 1° > ಮೀಥೈಲ್. ಕಾರ್ಬ್ಯಾನಯಾನ್ R:⁻ ವಿರುದ್ಧ: ಮೀಥೈಲ್ > 1° > 2° > 3°.",
  "t6":"ಕಾರಕಗಳು: ಎಲೆಕ್ಟ್ರಾನ್‌ಪ್ರಿಯಗಳು ಎಲೆಕ್ಟ್ರಾನ್ ಹುಡುಕುತ್ತವೆ (H⁺, NO₂⁺, Br⁺, ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್‌ಗಳು); ನ್ಯೂಕ್ಲಿಯಸ್‌ಪ್ರಿಯಗಳು ಎಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿ ಕೊಡುತ್ತವೆ (OH⁻, CN⁻, NH₃, H₂O). ಕ್ರಿಯೆಯ ಪ್ರಕಾರಗಳು: ಆದೇಶ (ಒಂದು ಗುಂಪಿನ ಜಾಗಕ್ಕೆ ಇನ್ನೊಂದು), ಸಂಕಲನ (C=C ಅಥವಾ C=O ಮೇಲೆ), ನಿರ್ಮೂಲನ (ಸಣ್ಣ ಅಣು ಹೊರಹೋಗಿ C=C ಆಗುತ್ತದೆ) ಮತ್ತು ಪುನರ್ವಿನ್ಯಾಸ (ಅಣುವಿನೊಳಗೆ ಪರಮಾಣುಗಳ ಬದಲಾವಣೆ).",
  "t7":"ಎಲೆಕ್ಟ್ರೋಮೆರಿಕ್ ಪರಿಣಾಮ (E): ದಾಳಿ ಮಾಡುವ ಕಾರಕ C=C ಅಥವಾ C=O ಹತ್ತಿರ ಬಂದಾಗ π ಎಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿ ಪೂರ್ಣವಾಗಿ ಒಂದು ಪರಮಾಣುವಿಗೆ ಸರಿಯುತ್ತದೆ (+E: ಕಾರಕದ ಕಡೆ, −E: ದೂರ). ಇದು ತಾತ್ಕಾಲಿಕ, ಕಾರಕ ತೆಗೆದಾಗ ಮಾಯವಾಗುತ್ತದೆ; ಪ್ರೇರಕ, ಅನುರಣನ ಪರಿಣಾಮಗಳು ಶಾಶ್ವತ.",
  "q5":"ಸಾವಯವ ಕ್ರಿಯೆಯ ಪ್ರಕಾರ ತಿಳಿಸಿ (ಆದೇಶ, ಸಂಕಲನ, ನಿರ್ಮೂಲನ ಅಥವಾ ಪುನರ್ವಿನ್ಯಾಸ): {eq}",
  "s5a":"ಸಾವಯವ ಅಣು ಏನು ಕಳೆದುಕೊಂಡಿತು, ಏನು ಪಡೆಯಿತು ಹೋಲಿಸಿ",
  "w.sub":"ಒಂದು ಪರಮಾಣು ಅಥವಾ ಗುಂಪಿನ ಜಾಗಕ್ಕೆ ಇನ್ನೊಂದು ಬರುತ್ತದೆ",
  "w.add":"ಬಹುಬಂಧದ ಮೇಲೆ ಎರಡು ಭಾಗಗಳು ಸೇರಿ ಅದು ಏಕಬಂಧ ಆಗುತ್ತದೆ",
  "w.eli":"ಒಂದು ಸಣ್ಣ ಅಣು ಹೊರಹೋಗಿ C=C ದ್ವಿಬಂಧ ಆಗುತ್ತದೆ",
  "w.rea":"ಅದೇ ಪರಮಾಣುಗಳು, ಹೊಸ ರಚನೆಗೆ ಬದಲಾಗುತ್ತವೆ",
  "ty.sub":"ಆದೇಶ",
  "ty.add":"ಸಂಕಲನ",
  "ty.eli":"ನಿರ್ಮೂಲನ",
  "ty.rea":"ಪುನರ್ವಿನ್ಯಾಸ",
  "q6":"{g} ಎಲೆಕ್ಟ್ರಾನ್‌ಪ್ರಿಯವೇ ಅಥವಾ ನ್ಯೂಕ್ಲಿಯಸ್‌ಪ್ರಿಯವೇ?",
  "s6a":"ಎಲೆಕ್ಟ್ರಾನ್‌ಪ್ರಿಯ: ಎಲೆಕ್ಟ್ರಾನ್ ಕೊರತೆ, ಜೋಡಿ ಸ್ವೀಕರಿಸುತ್ತದೆ; ನ್ಯೂಕ್ಲಿಯಸ್‌ಪ್ರಿಯ: ಕೊಡಲು ಜೋಡಿ ಇದೆ",
  "s6e":"{g} ಧನ ಅಥವಾ ಎಲೆಕ್ಟ್ರಾನ್ ಕೊರತೆಯದು: ಎಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿ ಸ್ವೀಕರಿಸುತ್ತದೆ",
  "s6n":"{g} ಬಳಿ ಕೊಡಲು ಒಂಟಿ ಜೋಡಿ ಅಥವಾ ಋಣ ಆವೇಶ ಇದೆ",
  "a6e":"ಎಲೆಕ್ಟ್ರಾನ್‌ಪ್ರಿಯ",
  "a6n":"ನ್ಯೂಕ್ಲಿಯಸ್‌ಪ್ರಿಯ",
  "q7":"{b} ಬಂಧ {c} ಮುರಿಯುತ್ತದೆ. ವಿಚ್ಛೇದನ ಸಮವೇ ಅಸಮವೇ, ಏನು ಆಗುತ್ತದೆ?",
  "cd.uv":"ನೇರಳಾತೀತ ಬೆಳಕಿನಲ್ಲಿ",
  "cd.wat":"ಧ್ರುವೀಯ ದ್ರಾವಕದಲ್ಲಿ (ನೀರು)",
  "cd.hot":"ಸುಮಾರು 800 K ಗೆ ಬಿಸಿ ಮಾಡಿದಾಗ",
  "cd.met":"ಸಾವಯವ ಲೋಹ ಕಾರಕದಲ್ಲಿ",
  "s7.homo":"ಅಧ್ರುವೀಯ ಬಂಧ, ಶಾಖ ಅಥವಾ ಬೆಳಕು: ಪ್ರತಿ ಪರಮಾಣು ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ ಇಟ್ಟುಕೊಳ್ಳುತ್ತದೆ",
  "s7.het":"ಧ್ರುವೀಯ ಬಂಧ ಅಥವಾ ಧ್ರುವೀಯ ದ್ರಾವಕ: ಹೆಚ್ಚು ವಿದ್ಯುದೃಣಾತ್ಮಕ ಪರಮಾಣು ಎರಡೂ ಎಲೆಕ್ಟ್ರಾನ್ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ",
  "a7.homo":"ಸಮವಿಚ್ಛೇದನ: {p}",
  "a7.het":"ಅಸಮವಿಚ್ಛೇದನ: {p}"
 }
},
kw:{
  en:{law:["inductive effect","resonance effect","hyperconjugation","electronic effect","mesomeric","carbocation stability","electromeric","homolytic","heterolytic","bond fission","free radical","carbanion","electrophile","types of organic reactions"],
    ex:{phenol:["why is phenol acidic","phenoxide","phenol acidic"],carbo:["carbocation","tert-butyl cation","cracking","refinery"],benzene:["benzene resonance","kekulé","kekule","nitrophenol"],chloro:["chloroacetic","chloroethanoic","trichloroacetic"],radical:["homolytic","heterolytic","bond fission","free radical","carbanion"]},
    param:{n:["substituent"]},fis:["homolytic","heterolytic","fission","free radical","carbanion"],ef:["inductive effect","resonance effect","hyperconjugation","electronic effect","mesomeric","carbocation stability"],
    fi:["inductive","chloroacetic","chloroethanoic","chlorine"],fh:["hyperconjugation","carbocation","cation"],fr:["resonance","phenol","nitro"],
    n0:["methyl cation","ch3+"],n1:["ethyl cation","primary","4-nitro","mono"],n2:["isopropyl cation","secondary","dinitro","dichloro"],n3:["tert-butyl","tertiary","picric","trinitro","trichloro"],sub:["chlorine","cl ","nitro","methyl","substituent"]},
  es:{law:["efecto inductivo","efecto de resonancia","hiperconjugación","efectos electrónicos","efecto mesómero","estabilidad de los carbocationes","ruptura homolítica","ruptura heterolítica","radical libre","carbanión","electrófilo"],
    ex:{phenol:["por qué el fenol es ácido","fenóxido"],carbo:["carbocatión","carbocationes","terc-butilo","craqueo","refinería"],benzene:["resonancia del benceno","kekulé","nitrofenol"],chloro:["cloroacético","cloroetanoico","tricloroacético"],radical:["homolítica","heterolítica","radicales libres","radical libre","carbanión"]},
    param:{n:["sustituyente"]},fis:["homolítica","heterolítica","radicales libres","radical libre","carbanión","ruptura"],ef:["efecto inductivo","efecto de resonancia","hiperconjugación","efectos electrónicos","efecto mesómero","estabilidad de los carbocationes","homolítica","heterolítica"],
    fi:["inductivo","cloroacético","cloroetanoico"],fh:["hiperconjugación","carbocatión","carbocationes"],fr:["resonancia","fenol","nitro"],
    n0:["catión metilo"],n1:["catión etilo","primario","4-nitro"],n2:["isopropilo","secundario","dinitro","dicloro"],n3:["terc-butilo","terciario","pícrico","trinitro","tricloro"],sub:["cloro","nitro","metilo"]},
  hi:{law:["प्रेरणिक प्रभाव","अनुनाद प्रभाव","अतिसंयुग्मन","इलेक्ट्रॉनिक प्रभाव","कार्बधनायन का स्थायित्व","मेसोमेरी","समांश विखंडन","विषमांश विखंडन","मुक्त मूलक","कार्बऋणायन","इलेक्ट्रॉनस्नेही"],
    ex:{phenol:["फ़ीनॉल अम्लीय","फीनॉल अम्लीय","फ़ीनॉक्साइड"],carbo:["कार्बधनायन","भंजन","रिफ़ाइनरी"],benzene:["बेंज़ीन का अनुनाद","बेंजीन","केकुले","नाइट्रोफ़ीनॉल"],chloro:["क्लोरोऐसीटिक","क्लोरोएथेनॉइक"],radical:["समांश","विषमांश","मुक्त मूलक","कार्बऋणायन"]},
    param:{n:["प्रतिस्थापी"]},fis:["समांश","विषमांश","विखंडन","मुक्त मूलक","कार्बऋणायन"],ef:["प्रेरणिक प्रभाव","अनुनाद प्रभाव","अतिसंयुग्मन","इलेक्ट्रॉनिक प्रभाव","कार्बधनायन का स्थायित्व","समांश","विषमांश","मुक्त मूलक"],
    fi:["प्रेरणिक","क्लोरोऐसीटिक","क्लोरोएथेनॉइक"],fh:["अतिसंयुग्मन","कार्बधनायन"],fr:["अनुनाद","फ़ीनॉल","फीनॉल","नाइट्रो"],
    n0:["मेथिल धनायन"],n1:["प्राथमिक","4-नाइट्रो"],n2:["द्वितीयक","डाइनाइट्रो","डाइक्लोरो"],n3:["तृतीयक","पिक्रिक","ट्राइनाइट्रो","ट्राइक्लोरो"],sub:["क्लोरीन","नाइट्रो","मेथिल"]},
  te:{law:["ప్రేరక ప్రభావం","అనునాద ప్రభావం","అతిసంయుగ్మం","హైపర్‌కంజుగేషన్","ఎలక్ట్రానిక్ ప్రభావ","కార్బోకాటయాన్ స్థిరత్వ","సమవిచ్ఛిత్తి","విషమవిచ్ఛిత్తి","స్వేచ్ఛా ప్రాతిపదిక","కార్బానయాన్","ఎలక్ట్రాన్ అభిలాషి"],
    ex:{phenol:["ఫినాల్ ఎందుకు ఆమ్ల","ఫినాక్సైడ్"],carbo:["కార్బోకాటయాన్","భంజన","రిఫైనరీ"],benzene:["బెంజీన్ అనునాద","కెకులే","నైట్రోఫినాల్"],chloro:["క్లోరోఎసిటిక్","క్లోరోఇథనోయిక్"],radical:["సమవిచ్ఛిత్తి","విషమవిచ్ఛిత్తి","స్వేచ్ఛా ప్రాతిపదిక","కార్బానయాన్"]},
    param:{n:["ప్రతిక్షేపక"]},fis:["సమవిచ్ఛిత్తి","విషమవిచ్ఛిత్తి","విచ్ఛిత్తి","స్వేచ్ఛా ప్రాతిపదిక","కార్బానయాన్"],ef:["ప్రేరక ప్రభావం","అనునాద ప్రభావం","అతిసంయుగ్మం","హైపర్‌కంజుగేషన్","ఎలక్ట్రానిక్ ప్రభావ","కార్బోకాటయాన్ స్థిరత్వ","సమవిచ్ఛిత్తి","విషమవిచ్ఛిత్తి","స్వేచ్ఛా ప్రాతిపదిక"],
    fi:["ప్రేరక","క్లోరోఎసిటిక్","క్లోరోఇథనోయిక్"],fh:["అతిసంయుగ్మ","కార్బోకాటయాన్"],fr:["అనునాద","ఫినాల్","నైట్రో"],
    n0:["మిథైల్ కాటయాన్"],n1:["ప్రాథమిక","4-నైట్రో"],n2:["ద్వితీయ","డైనైట్రో","డైక్లోరో"],n3:["తృతీయ","పిక్రిక్","ట్రైనైట్రో","ట్రైక్లోరో"],sub:["క్లోరిన్","నైట్రో","మిథైల్"]},
  ta:{law:["தூண்டல் விளைவு","உடனிசைவு விளைவு","மிகை இணைவு","மின்னணு விளைவு","கார்போகேட்டயான் நிலைப்பு","சமப் பிளவு","சமமற்ற பிளவு","தனி உறுப்பு","கார்பனயான்","எலக்ட்ரான் கவரி"],
    ex:{phenol:["ஃபீனால் ஏன் அமில","ஃபீனாக்சைடு"],carbo:["கார்போகேட்டயான்","பிளத்தல்","சுத்திகரிப்பு ஆலை"],benzene:["பென்சீன் உடனிசைவு","கெக்குலே","நைட்ரோஃபீனால்"],chloro:["குளோரோஅசிட்டிக்","குளோரோஎத்தனாயிக்"],radical:["சமப் பிளவு","சமமற்ற பிளவு","தனி உறுப்பு","கார்பனயான்"]},
    param:{n:["பதிலி"]},fis:["சமப் பிளவு","சமமற்ற பிளவு","தனி உறுப்பு","கார்பனயான்"],ef:["தூண்டல் விளைவு","உடனிசைவு விளைவு","மிகை இணைவு","மின்னணு விளைவு","கார்போகேட்டயான் நிலைப்பு","சமப் பிளவு","சமமற்ற பிளவு","தனி உறுப்பு"],
    fi:["தூண்டல்","குளோரோஅசிட்டிக்","குளோரோஎத்தனாயிக்"],fh:["மிகை இணைவு","கார்போகேட்டயான்"],fr:["உடனிசைவு","ஃபீனால்","நைட்ரோ"],
    n0:["மெத்தில் நேரயனி"],n1:["முதல்நிலை","4-நைட்ரோ"],n2:["இரண்டாம்நிலை","டைநைட்ரோ","டைகுளோரோ"],n3:["மூன்றாம்நிலை","பிக்ரிக்","டிரைநைட்ரோ","டிரைகுளோரோ"],sub:["குளோரின்","நைட்ரோ","மெத்தில்"]},
  kn:{law:["ಪ್ರೇರಕ ಪರಿಣಾಮ","ಅನುರಣನ ಪರಿಣಾಮ","ಅತಿಸಂಯುಗ್ಮನ","ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಪರಿಣಾಮ","ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ ಸ್ಥಿರತೆ","ಸಮವಿಚ್ಛೇದನ","ಅಸಮವಿಚ್ಛೇದನ","ಮುಕ್ತ ರ್ಯಾಡಿಕಲ್","ಕಾರ್ಬ್ಯಾನಯಾನ್","ಎಲೆಕ್ಟ್ರಾನ್‌ಪ್ರಿಯ"],
    ex:{phenol:["ಫೀನಾಲ್ ಏಕೆ ಆಮ್ಲೀಯ","ಫೀನಾಕ್ಸೈಡ್"],carbo:["ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್","ಭಂಜನ","ಸಂಸ್ಕರಣಾಗಾರ"],benzene:["ಬೆಂಜೀನ್ ಅನುರಣನ","ಕೆಕುಲೆ","ನೈಟ್ರೋಫೀನಾಲ್"],chloro:["ಕ್ಲೋರೋಅಸಿಟಿಕ್","ಕ್ಲೋರೋಎಥನೋಯಿಕ್"],radical:["ಸಮವಿಚ್ಛೇದನ","ಅಸಮವಿಚ್ಛೇದನ","ಮುಕ್ತ ರ್ಯಾಡಿಕಲ್","ಕಾರ್ಬ್ಯಾನಯಾನ್"]},
    param:{n:["ಪ್ರತಿಸ್ಥಾಪಕ"]},fis:["ಸಮವಿಚ್ಛೇದನ","ಅಸಮವಿಚ್ಛೇದನ","ಮುಕ್ತ ರ್ಯಾಡಿಕಲ್","ಕಾರ್ಬ್ಯಾನಯಾನ್"],ef:["ಪ್ರೇರಕ ಪರಿಣಾಮ","ಅನುರಣನ ಪರಿಣಾಮ","ಅತಿಸಂಯುಗ್ಮನ","ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಪರಿಣಾಮ","ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ ಸ್ಥಿರತೆ","ಬೆಂಜೀನ್ ಅನುರಣನ","ಸಮವಿಚ್ಛೇದನ","ಅಸಮವಿಚ್ಛೇದನ","ಮುಕ್ತ ರ್ಯಾಡಿಕಲ್"],
    fi:["ಪ್ರೇರಕ","ಕ್ಲೋರೋಅಸಿಟಿಕ್","ಕ್ಲೋರೋಎಥನೋಯಿಕ್"],fh:["ಅತಿಸಂಯುಗ್ಮನ","ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್"],fr:["ಅನುರಣನ","ಫೀನಾಲ್","ನೈಟ್ರೋ"],
    n0:["ಮೀಥೈಲ್ ಧನಅಯಾನ್"],n1:["ಪ್ರಾಥಮಿಕ","4-ನೈಟ್ರೋ"],n2:["ದ್ವಿತೀಯ","ಡೈನೈಟ್ರೋ","ಡೈಕ್ಲೋರೋ"],n3:["ತೃತೀಯ","ಪಿಕ್ರಿಕ್","ಟ್ರೈನೈಟ್ರೋ","ಟ್ರೈಕ್ಲೋರೋ"],sub:["ಕ್ಲೋರಿನ್","ನೈಟ್ರೋ","ಮೀಥೈಲ್"]}
}
});
})(window.TB);
