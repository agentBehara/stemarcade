// Interference & Young's Double Slit — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,person,pick}=TB;
const ID='interference', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const HUE=[[380,275],[440,245],[490,185],[530,120],[575,60],[600,32],[645,0]];   // wavelength (nm) → hue
const visCol=nm=>{ let h=0; for(let i=0;i<HUE.length-1;i++){ const [a,ha]=HUE[i],[b,hb]=HUE[i+1]; if(nm<b){ h=ha+(hb-ha)*clamp((nm-a)/(b-a),0,1); break; } } return `hsl(${h},95%,58%)`; };
const NF=1.33, filmR=(t,l)=>Math.pow(Math.sin(2*Math.PI*NF*t/l),2);
const colKey=nm=>nm<440?'v':nm<490?'b':nm<570?'g':nm<595?'y':nm<625?'o':'r';
const SC=[0.5,1,2,5,10,20,50,100,200,500,1000,2000], BAR=[0.01,0.02,0.05,0.1,0.2,0.5,1,2,5,10,20,50,100,200];
const N='(\\d+(?:\\.\\d+)?)';
const NM=new RegExp(N+'\\s*(nm(?![a-z])|nanom\\S*|नैनोमीटर|నానోమీటర్|நானோமீட்டர்|ನ್ಯಾನೋಮೀಟರ್)');
const MM=new RegExp(N+'\\s*(mm(?![a-z])|millim\\S*|milím\\S*|मिलीमीटर|मिमी|మిల్లీమీటర్|మి\\.మీ|மில்லிமீட்டர்|மி\\.மீ|ಮಿಲಿಮೀಟರ್|ಮಿ\\.ಮೀ)');
const CM=new RegExp(N+'\\s*(cm(?![a-z])|centim\\S*|centím\\S*|सेंटीमीटर|सेमी|సెంటీమీటర్|సెం\\.మీ|சென்டிமீட்டர்|செ\\.மீ|ಸೆಂಟಿಮೀಟರ್|ಸೆಂ\\.ಮೀ)');
const COLW=[[650,/\bred\b|\broj[oa]\b|लाल|ఎరుపు|ఎర్ర|சிவப்ப|ಕೆಂಪು/],[600,/\borange\b|naranja|नारंगी|నారింజ|ஆரஞ்சு|ಕಿತ್ತಳೆ/],
  [589,/\byellow\b|amarill|sodium|sodio|पीला|पीली|पीले|सोडियम|పసుపు|సోడియం|மஞ்சள்|சோடியம்|ಹಳದಿ|ಸೋಡಿಯಂ/],[532,/\bgreen\b|verde|हरा|हरी|हरे|ఆకుపచ్చ|பச்சை|ಹಸಿರು/],
  [450,/\bblue\b|\bazul|नीला|नीली|नीले|నీలి|நீல|ನೀಲಿ/],[405,/\bviolet\b|violeta|बैंगनी|ఊదా|ஊதா|ನೇರಳೆ/]];
function source(c,ex,x,y,col){
  if(ex.id==='lamp'){ c.fillStyle='#6d4c41'; c.fillRect(x-8,y+20,16,70); c.fillStyle=col; c.beginPath(); c.arc(x,y,24,0,7); c.fill(); c.fillStyle='#3e2723'; c.fillRect(x-30,y+88,60,10); return; }
  if(ex.id==='factory'){ c.fillStyle='#455a64'; rr(c,x-46,y-24,70,48,6); c.fill(); c.fillStyle=col; c.beginPath(); c.arc(x+28,y,10,0,7); c.fill(); return; }
  c.fillStyle=ex.id==='museum'?'#37474f':'#263238'; rr(c,x-60,y-16,84,32,8); c.fill(); c.fillStyle='#ffca28'; c.fillRect(x-40,y-6,14,12); c.fillStyle=col; c.fillRect(x+24,y-5,8,10); }
function scenery(c,W,H,ex,t){
  if(ex.id==='laser'){ sky(c,W,H,'#121626','#1d2334'); c.fillStyle='#5d4037'; c.fillRect(0,412,W,22); c.fillStyle='#3e2723'; c.fillRect(30,434,16,106); c.fillRect(W-46,434,16,106); }
  else if(ex.id==='museum'){ sky(c,W,H,'#170f2a','#251a3d'); for(let i=0;i<16;i++){ c.fillStyle=i%2?'#3a2f55':'#30264a'; c.beginPath(); c.arc(30+i*60,520,26,Math.PI,0); c.fill(); } }
  else if(ex.id==='lamp'){ sky(c,W,H,'#20160f','#2e2217'); c.fillStyle='#4e342e'; c.fillRect(0,412,W,16); c.fillStyle='#0d1b2a'; rr(c,850,20,96,70,6); c.fill(); c.fillStyle='#fff9c4'; c.beginPath(); c.arc(920,42,10,0,7); c.fill(); }
  else { sky(c,W,H,'#1b2226','#263238'); c.fillStyle='#546e7a'; c.fillRect(0,412,W,20); c.fillStyle='#37474f'; for(let i=0;i<5;i++){ rr(c,20+i*200,440,140,100,6); c.fill(); }
    c.fillStyle='#ffca28'; for(let i=0;i<W;i+=40) c.fillRect(i+(t*20)%40,432,20,6); } }
TB.topic({
id:ID, subj:'phy', ord:11.3, short:"β = λD ÷ d",
hint:["length"],
route:[{re:"thin[- ]film|soap (film|bubble)|anti-?reflect|película delgada|पतली फ़िल्म|పలుచని పొర|மெல்லிய படல|ತೆಳು ಪದರ", s:14},{re:"interferen|double[- ]slit|young'?s|fringe|franja|doble rendija|thin film|soap (film|bubble)|path difference", kw:'ib', s:12}],
formula:'β = λ D ÷ d',
params:{ lam:{l:'p.lam',u:'nm',min:380,max:750,step:1}, D:{l:'p.D',u:'m',min:0.2,max:6,step:0.01,kind:'length'}, d:{l:'p.d',u:'mm',min:0.05,max:2,step:0.01}, tf:{l:'p.tf',u:'nm',min:20,max:1500,step:1} },
examples:[
  {id:'laser',set:{lam:650,D:2,d:0.5,tf:400}},
  {id:'museum',set:{lam:532,D:5,d:0.4,tf:400}},
  {id:'lamp',set:{lam:589,D:1,d:0.2,tf:400}},
  {id:'factory',set:{lam:450,D:1.5,d:0.3,tf:400}},
  {id:'soap',set:{lam:550,D:2,d:0.5,tf:400},film:true}
],
calc(p){ const b=p.lam*p.D/p.d/1000, tf=+p.tf||400, pd=2*NF*tf, Rf=Math.pow(Math.sin(2*Math.PI*NF*tf/p.lam),2); return {b, per:10/b, col:colKey(p.lam), tf, pd, Rf, k:pd/p.lam}; },   // β in mm (nm × m ÷ mm = µm)
vals(p,r,ex){ if(ex&&ex.film) return [[tx('v.lam'),fmt(p.lam)+' nm ('+tx('col.'+r.col)+')'],[tx('p.tf'),fmt(r.tf)+' nm'],['2nt',fmt(r.pd)+' nm = '+fmt(r.k,2)+' λ'],[tx('v.R'),fmt(100*r.Rf)+' %']];
  return [[tx('v.lam'),fmt(p.lam)+' nm ('+tx('col.'+r.col)+')'],[tx('v.D'),fmt(p.D)+' m'],[tx('v.d'),fmt(p.d)+' mm'],[tx('v.b'),fmt(r.b)+' mm'],[tx('v.per'),fmt(r.per)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', lam=fmt(p.lam), col=tx('col.'+r.col), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(ex&&ex.film){ const v={lam,col,tf:fmt(r.tf),eq:eq(2*1.33*r.tf,fmt(r.pd)),pd:fmt(r.pd),k:fmt(r.k,2),R:fmt(100*r.Rf)};
    out.push(S('f1',v));
    out.push(S('f2'));
    out.push(S('f3',v));
    out.push(S(r.Rf>0.8?'f4hi':r.Rf<0.2?'f4lo':'f4',v));
    out.push(S('tryF')); return out; }
  const same=ex.set&&p.lam===ex.set.lam, what=['laser','museum','lamp','factory'].includes(ex.id)?S('w.'+ex.id+(same?'C':'')):S('w.other');
  out.push(S('intro',{what,lam,col,d:fmt(p.d),D:fmt(p.D)}));
  out.push(S('idea'));
  out.push(S('gap',{lam,D:fmt(p.D),d:fmt(p.d),eq:eq(p.lam*p.D/p.d/1000,fmt(r.b)),b:fmt(r.b)}));
  out.push(S('per',{per:fmt(r.per)})+' '+S(ex.id==='factory'?'factory':'spread'));
  if(ex.id!=='lamp') out.push(S('safe'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ if(ex&&ex.film) return [tx('f1',{t:fmt(r.tf),pd:fmt(r.pd),lam:fmt(p.lam),k:fmt(r.k,2),R:fmt(100*r.Rf)}),tx('f2'),tx('f3'),tx('t4.soap'),tx('f4',{t:fmt(p.lam/(4*1.38))})];
  return [tx('t1',{lam:fmt(p.lam),d:fmt(p.d),D:fmt(p.D),b:fmt(r.b)}), tx('t2',{per:fmt(r.per)}), tx('t3'), tx('t4.'+ex.id), tx('t5'), tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  if(ex&&ex.film){ const done=t>=999, ink=THEME.ink; sky(c,W,H); c.fillStyle='#b0bec5'; c.fillRect(0,460,W,80); c.fillStyle='#eceff1'; rr(c,40,440,300,30,10); c.fill();
    let best=550, bw=-1; for(let l=380;l<=750;l+=5){ const w=filmR(r.tf,l); if(w>bw){ bw=w; best=l; } }
    const fy=250, th=clamp(r.tf/1500*80,6,80), fx0=70, fx1=560, ph=done?0:t*6;
    c.fillStyle=visCol(best); c.globalAlpha=0.15+0.6*bw*(r.tf>60?1:0.1); c.fillRect(fx0,fy,fx1-fx0,th); c.globalAlpha=1; c.strokeStyle=ink; c.lineWidth=2; c.strokeRect(fx0,fy,fx1-fx0,th);
    const col=visCol(p.lam), ray=(x1,y1,x2,y2)=>{ c.strokeStyle=col; c.lineWidth=3; c.setLineDash([10,6]); c.lineDashOffset=-ph*4; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); c.setLineDash([]); };
    const hx=240; ray(hx-150,fy-170,hx,fy); ray(hx,fy,hx+150,fy-170); ray(hx,fy,hx+60,fy+th); ray(hx+60,fy+th,hx+120,fy); ray(hx+120,fy,hx+270,fy-170);
    label(c,'1',hx+160,fy-176,col,14); label(c,'2',hx+280,fy-176,col,14); label(c,'n = 1.33, t = '+fmt(r.tf)+' nm',(fx0+fx1)/2,fy+th+26,ink,14);
    label(c,tx('c.film'),(fx0+fx1)/2,fy-200,THEME.good,15);
    const gx=630, gy=470, gw=290, gh=220, X=l=>gx+gw*(l-380)/370, Y=v=>gy-gh*v;
    c.fillStyle=THEME.panel; rr(c,gx-30,gy-gh-44,gw+50,gh+90,12); c.fill();
    for(let l=380;l<750;l+=5){ c.fillStyle=visCol(l); c.fillRect(X(l),gy+4,gw/74+1,10); }
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); for(let l=380;l<=750;l+=2){ const y=Y(filmR(r.tf,l)); l>380?c.lineTo(X(l),y):c.moveTo(X(l),y); } c.stroke();
    c.fillStyle=THEME.force; c.beginPath(); c.arc(X(p.lam),Y(r.Rf),7,0,7); c.fill();
    label(c,'λ = '+fmt(p.lam)+' nm',clamp(X(p.lam),gx+40,gx+gw-40),gy-gh-22,THEME.force,13); label(c,tx('c.refl'),gx+gw/2,gy+32,THEME.muted,12);
    readout(c,['2 n t = '+fmt(r.pd)+' nm','2nt = (m + ½) λ → '+tx('bright'),'2nt = m λ → '+tx('dark')],14,10); return; }
  const done=t>=999, col=visCol(p.lam), ink=THEME.ink, cy=250;
  scenery(c,W,H,ex,done?0:t);
  const sx=150, xs=300, xS=xs+clamp(p.D/6,0.04,1)*280, g=clamp(14+p.d*28,16,70);
  source(c,ex,sx-30,cy,col); label(c,tx('c.coh'),sx-30,cy-62,THEME.good,13);
  c.save(); c.strokeStyle=col; c.globalAlpha=0.75; c.lineWidth=4; c.beginPath(); c.moveTo(sx+4,cy); c.lineTo(xs,cy); c.stroke(); c.restore();
  // two slits
  c.fillStyle='#b0bec5'; c.fillRect(xs-5,110,10,cy-g/2-3-110); c.fillRect(xs-5,cy-g/2+3,10,g-6); c.fillRect(xs-5,cy+g/2+3,10,390-cy-g/2-3);
  // circular waves from each slit, moving out with t
  const lamPx=18, ph=done?0.5:(t*30)%lamPx;
  c.save(); c.beginPath(); c.rect(xs+5,105,xS-xs-6,290); c.clip(); c.strokeStyle=col; c.lineWidth=2;
  for(const yy of [cy-g/2,cy+g/2]) for(let R=ph;R<xS-xs+40;R+=lamPx){ c.globalAlpha=clamp(1-R/420,0.15,0.8); c.beginPath(); c.arc(xs,yy,R,-1.3,1.3); c.stroke(); }
  c.restore();
  // the screen and the pattern on it
  const s=SC.find(v=>r.b*v>=30)||SC[SC.length-1], sp=r.b*s;   // px per mm on the zoomed view, fringe spacing in px
  c.fillStyle='#eceff1'; c.fillRect(xS,105,8,290);
  const spS=clamp(sp*0.45,6,40);
  for(let y=105;y<395;y+=2){ const I=Math.pow(Math.cos(Math.PI*(y-cy)/spS),2); c.fillStyle=col; c.globalAlpha=I; c.fillRect(xS,y,8,2); } c.globalAlpha=1;
  arrow(c,xs,420,xS,420,THEME.gold,null,3); arrow(c,xS,420,xs,420,THEME.gold,null,3); label(c,'D = '+fmt(p.D)+' m',(xs+xS)/2,446,THEME.gold,16);
  label(c,'d = '+fmt(p.d)+' mm',xs,86,THEME.vel,16); label(c,tx('c.slits'),xs,404,THEME.muted,14); label(c,tx('c.screen'),xS+4,58,THEME.muted,14);
  // zoomed view of the screen: true spacing shown by the scale bar
  const zx=650, zy=130, zw=200, zh=250;
  c.save(); c.fillStyle='#05060a'; c.fillRect(zx,zy,zw,zh); c.beginPath(); c.rect(zx,zy,zw,zh); c.clip();
  const rise=done?1:clamp(0.35+((t%6)/2),0.35,1);
  for(let y=zy;y<zy+zh;y+=2){ const I=Math.pow(Math.cos(Math.PI*(y-(zy+zh/2))/sp),2); c.globalAlpha=I*rise; c.fillStyle=col; c.fillRect(zx,y,zw,2); }
  c.restore(); c.globalAlpha=1; c.strokeStyle=THEME.muted; c.lineWidth=2; c.strokeRect(zx,zy,zw,zh);
  c.save(); c.setLineDash([5,4]); c.strokeStyle=THEME.muted; c.beginPath(); c.moveTo(xS+8,110); c.lineTo(zx,zy); c.moveTo(xS+8,390); c.lineTo(zx,zy+zh); c.stroke(); c.restore();
  const y1=zy+zh/2, y2=y1+sp; c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(zx+zw+8,y1); c.lineTo(zx+zw+20,y1); c.lineTo(zx+zw+20,y2); c.lineTo(zx+zw+8,y2); c.stroke();
  label(c,'β = '+fmt(r.b)+' mm',zx+zw/2,zy-22,THEME.gold,17);
  const bm=BAR.find(v=>v*s>=50)||BAR[BAR.length-1], bp=Math.min(bm*s,zw);
  c.fillStyle=ink; c.fillRect(zx,zy+zh+14,bp,5); label(c,fmt(bm)+' mm',zx+bp/2,zy+zh+36,ink,14);
  label(c,tx('c.zoom'),zx+zw/2,zy+zh+64,THEME.muted,14);
  if(ex.id==='laser'||ex.id==='museum') label(c,'⚠ '+tx('c.eye'),20,500,THEME.fric,15,'left');
  readout(c,['λ = '+fmt(p.lam)+' nm','D = '+fmt(p.D)+' m','d = '+fmt(p.d)+' mm','β = λD ÷ d = '+fmt(r.b)+' mm'],14,10);
},
problems(p,r,ex){
  const curF=ex&&ex.film?{from:true,q:tx('q1f',{t:fmt(r.tf),lam:fmt(p.lam)}),steps:[`2nt = 2 × 1.33 × ${fmt(r.tf)} = ${fmt(r.pd)} nm = ${fmt(r.k,3)} λ`,tx('s1f')],ans:`${fmt(r.k,3)} λ → ${tx(Math.abs(r.k-Math.round(r.k))<0.15?'dark':Math.abs(r.k-Math.round(r.k)-0.5)<0.15||Math.abs(r.k-Math.round(r.k)+0.5)<0.15?'bright':'c.mid')} (R = ${fmt(100*r.Rf)} %)`}:null;
  const cur0={from:true,q:tx('q1',{lam:fmt(p.lam),D:fmt(p.D),d:fmt(p.d)}),steps:['β = λ D ÷ d',`β = ${fmt(p.lam)} × 10⁻⁹ m × ${fmt(p.D)} m ÷ (${fmt(p.d)} × 10⁻³ m)`],ans:`β = ${fmt(r.b)} mm`};
  const l2=pick([500,550,600,640,700]), D2=pick([1,1.5,2,2.5]), d2=pick([0.2,0.25,0.4,0.5]), b2=l2*D2/d2/1000;
  const q2={q:tx('q2',{lam:l2,D:D2,d:d2}),steps:['β = λ D ÷ d',`β = ${l2} × 10⁻⁹ × ${D2} ÷ (${d2} × 10⁻³) m`],ans:`β = ${fmt(b2)} mm`};
  const l3=pick([450,500,600,700]), D3=pick([1,2]), d3=pick([0.2,0.25,0.5]), b3=l3*D3/d3/1000;
  const q3={q:tx('q3',{b:fmt(b3),D:D3,d:d3}),steps:[tx('s3a'),`λ = ${fmt(b3)} × 10⁻³ × ${d3} × 10⁻³ ÷ ${D3} m`],ans:`λ = ${l3} nm`};
  const l4=pick([500,600,700]), D4=pick([1,2]), d4=pick([0.25,0.5]), m4=pick([2,3,4,5]), b4=l4*D4/d4/1000;
  const q4={q:tx('q4',{lam:l4,D:D4,d:d4,m:m4}),steps:[`β = ${l4} × 10⁻⁹ × ${D4} ÷ (${d4} × 10⁻³) m = ${fmt(b4)} mm`,`y = ${m4} × β`],ans:`y = ${fmt(m4*b4)} mm`};
  const l5=pick([500,600,640]), k5=pick([1,2,3,4,5,6]), x5=k5*l5/2;
  const P5=(k5>1?k5:'')+'π';
  const q5={q:tx('q5',{lam:l5,x:x5}),steps:['φ = 2π Δx ÷ λ',`φ = 2π × ${x5} ÷ ${l5} = ${P5}`,tx(k5%2?'s5d':'s5b')],ans:`φ = ${P5} · ${tx(k5%2?'dark':'bright')}`};
  const k6=pick([1,4,9,16]), s6=Math.sqrt(k6);
  const q6={q:tx('q6',{k:k6}),steps:['I = I₁ + I₂ + 2√(I₁ I₂) cos φ',`Iₘₐₓ = (√I₀ + √(${k6} I₀))² = ${fmt((1+s6)*(1+s6))} I₀`,`Iₘᵢₙ = (√I₀ − √(${k6} I₀))² = ${fmt((1-s6)*(1-s6))} I₀`],ans:`Iₘₐₓ = ${fmt((1+s6)*(1+s6))} I₀, Iₘᵢₙ = ${fmt((1-s6)*(1-s6))} I₀`};
  const cur=curF||cur0, l7=pick([500,550,600]), n7=pick([1.25,1.38]);
  const q7={q:tx('q7',{lam:l7,n:n7}),steps:[tx('s7a'),`t = λ ÷ (4n) = ${l7} ÷ (4 × ${n7})`],ans:`t = ${fmt(l7/(4*n7))} nm`};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  const take=v=>{ const n=nums.find(n=>n.kind!=='used'&&n.v===v); if(n) n.kind='used'; };
  let m, lamSet=false;
  if(x.ex&&x.ex.film){ const all=[...q.matchAll(new RegExp(NM.source,'g'))]; if(all[0]){ setP('tf',+all[0][1]); take(+all[0][1]); } if(all[1]){ setP('lam',+all[1][1]); take(+all[1][1]); lamSet=true; } }
  else if((m=NM.exec(q))){ setP('lam',+m[1]); take(+m[1]); lamSet=true; }
  if(!lamSet){ const cw=COLW.find(([,re])=>re.test(q)); if(cw) setP('lam',cw[0],'λ ≈ '+cw[0]+' nm'); }
  if((m=MM.exec(q))){ setP('d',+m[1]); take(+m[1]); }
  const L=x.byKind('length'); if(L[0]){ setP('D',L[0].v*L[0].f); L[0].kind='used'; }
  else if((m=CM.exec(q))){ setP('D',+m[1]/100); take(+m[1]); }
},
tests:[
  ["en", "soap film colours at the kitchen sink: thin film 400 nm thick, 550 nm light", "soap", {"tf": 400, "lam": 550}],
  ["es", "colores de una película de jabón en el fregadero: película delgada de 300 nm, luz de 600 nm", "soap", {"tf": 300, "lam": 600}],
  ["hi", "रसोई के सिंक पर साबुन की पतली फ़िल्म 400 nm मोटी, 550 nm प्रकाश", "soap", {"tf": 400, "lam": 550}],
  ["te", "వంటగది సింక్ వద్ద సబ్బు పలుచని పొర 400 nm మందం, 550 nm కాంతి", "soap", {"tf": 400, "lam": 550}],
  ["ta", "சமையலறைத் தொட்டியில் சோப்பு மெல்லிய படலம் 400 nm தடிமன், 550 nm ஒளி", "soap", {"tf": 400, "lam": 550}],
  ["kn", "ಅಡುಗೆಮನೆ ಸಿಂಕ್‌ನಲ್ಲಿ ಸಾಬೂನು ತೆಳು ಪದರ 400 nm ದಪ್ಪ, 550 nm ಬೆಳಕು", "soap", {"tf": 400, "lam": 550}],
  ["en","young's double slit with a red laser pointer of 650 nm in the school lab: slits 0.5 mm apart, screen 2 m away","laser",{"lam":650,"D":2,"d":0.5}],
  ["en","science museum show: green laser 532 nm through a double slit 0.4 mm apart onto a wall 5 m away, fringe width?","museum",{"lam":532,"D":5,"d":0.4}],
  ["en","interference at home: sodium street lamp light through two slits 0.2 mm apart on a glass slide, screen 1 m away","lamp",{"lam":589,"D":1,"d":0.2}],
  ["en","factory quality check of a laser-cut double slit: blue LED 450 nm, slits 0.3 mm apart, screen at 1.5 m","factory",{"lam":450,"D":1.5,"d":0.3}],
  ["es","doble rendija de Young con un puntero láser rojo de 650 nm en el laboratorio escolar: rendijas a 0.5 mm, pantalla a 2 m","laser",{"lam":650,"D":2,"d":0.5}],
  ["es","interferencia en el museo de ciencias: láser verde de 532 nm, rendijas a 0.4 mm, pared a 5 m","museum",{"lam":532,"D":5,"d":0.4}],
  ["hi","यंग का द्वि-झिरी प्रयोग: स्कूल प्रयोगशाला में 650 nm का लाल लेज़र, झिरियाँ 0.5 mm दूर, पर्दा 2 मीटर दूर","laser",{"lam":650,"D":2,"d":0.5}],
  ["hi","व्यतिकरण: घर पर सोडियम लैंप का प्रकाश, काँच की स्लाइड पर दो झिरियाँ 0.2 mm दूर, पर्दा 1 मीटर दूर","lamp",{"lam":589,"D":1,"d":0.2}],
  ["te","యంగ్ ద్వి-చీలిక ప్రయోగం: పాఠశాల ప్రయోగశాలలో 650 nm ఎరుపు లేజర్, చీలికల మధ్య 0.5 mm, తెర 2 మీటర్ల దూరంలో","laser",{"lam":650,"D":2,"d":0.5}],
  ["te","వ్యతికరణం: కర్మాగారంలో నాణ్యత పరీక్ష, 450 nm నీలి కాంతి, చీలికల మధ్య 0.3 mm, తెర 1.5 మీటర్","factory",{"lam":450,"D":1.5,"d":0.3}],
  ["ta","குறுக்கீட்டு விளைவு: அறிவியல் அருங்காட்சியகத்தில் 532 nm பச்சை லேசர், பிளவுகள் 0.4 mm இடைவெளி, சுவர் 5 மீட்டர்","museum",{"lam":532,"D":5,"d":0.4}],
  ["ta","யங் இரட்டைப் பிளவு: பள்ளி ஆய்வகத்தில் 650 nm சிவப்பு லேசர், பிளவுகள் 0.5 mm, திரை 2 மீட்டர்","laser",{"lam":650,"D":2,"d":0.5}],
  ["kn","ವ್ಯತಿಕರಣ: ಕಾರ್ಖಾನೆಯಲ್ಲಿ ಗುಣಮಟ್ಟ ಪರೀಕ್ಷೆ, 450 nm ನೀಲಿ ಬೆಳಕು, ಸೀಳುಗಳ ನಡುವೆ 0.3 mm, ಪರದೆ 1.5 ಮೀಟರ್","factory",{"lam":450,"D":1.5,"d":0.3}],
  ["kn","ಯಂಗ್‌ನ ದ್ವಿ-ಸೀಳು ಪ್ರಯೋಗ: ಮನೆಯಲ್ಲಿ ಸೋಡಿಯಂ ದೀಪ, ಸೀಳುಗಳ ನಡುವೆ 0.2 mm, ಪರದೆ 1 ಮೀಟರ್","lamp",{"lam":589,"D":1,"d":0.2}]
],
i18n:{
 en:{
   "sw.f1":"Light of wavelength {lam} nm (nanometres: billionths of a metre; {col} light) hits a soap film {tf} nm thick. Soapy water slows light by 1.33 times.","sw.f2":"Light bounces off both the <b>top</b> and the <b>bottom</b> of the thin film, and the two reflections overlap. In step, that colour shines brightly; out of step, it goes missing. That is why bubbles shimmer with colours.","sw.f3":"The bottom reflection travels further: 2 × 1.33 × {tf} {eq} {pd} nm, which is {k} wavelengths. The top reflection gets flipped by half a wave, so a whole number of wavelengths means they cancel, and a whole number plus a half means bright.","sw.f4hi":"So {col} light is reflected at <b>{R}%</b> of full strength: a bright {col} shine.","sw.f4lo":"So {col} light is reflected at <b>{R}%</b> of full strength: that colour almost vanishes.","sw.f4":"So {col} light is reflected at <b>{R}%</b> of full strength.","sw.tryF":"Try it: change the film thickness and watch the reflected strength go up and down.","sw.w.laser":"In the school lab, a laser","sw.w.laserC":"In the school lab, a red laser","sw.w.museum":"At a science museum, a laser","sw.w.museumC":"At a science museum, a green laser","sw.w.lamp":"At home, a lamp","sw.w.lampC":"At home, a yellow sodium lamp","sw.w.factory":"In a factory, a laser","sw.w.factoryC":"In a factory, a blue laser","sw.w.other":"A light","sw.intro":"{what} shines light of wavelength {lam} nm (nanometres: billionths of a metre; {col}) through two slits {d} mm apart, onto a screen {D} m away.","sw.idea":"Light from the two slits spreads out and overlaps. Where the waves arrive <b>in step</b> they add up: bright. Where they arrive half a wave out of step they cancel: dark. The result is even stripes called <b>fringes</b>.","sw.gap":"Fringe gap = wavelength × screen distance ÷ slit gap = {lam} × {D} ÷ {d} ÷ 1,000 {eq} <b>{b} mm</b> (the ÷ 1,000 sorts out the units).","sw.per":"So about {per} bright fringes fit in 1 cm.","sw.factory":"Turned around, measuring the fringe gap checks the slit gap without touching it.","sw.spread":"Closer slits, a farther screen or redder light spread them out.","sw.safe":"Never look into a laser beam or point it at anyone.","sw.try":"Try it: move the slits closer together (smaller d) and watch the fringes spread apart.",
  "p.tf":"film thickness t","ex.soap":"🫧 Soap film colours at the kitchen sink","v.R":"light reflected","f1":"Thin film: a soap film {t} nm thick (n = 1.33) sends back two rays, from its top and bottom surfaces. Their path difference is 2nt = {pd} nm, which is {k} wavelengths of {lam} nm light. About {R}% of the possible reflection survives for this colour.","f2":"The ray reflected from the top surface (air → water) flips by half a wave; the bottom one does not. So reflection is bright when 2nt = (m + ½)λ and dark when 2nt = mλ. Each thickness picks out different colours.","f3":"Ask: why does a soap film turn black just before it pops? (It becomes much thinner than a wavelength: 2nt ≈ 0, only the half-wave flip is left, so the two rays cancel.)","t4.soap":"Soap bubbles, oil on a wet road and the blue-purple shine on camera lenses are all thin-film interference.","f4":"Anti-reflection coating: a layer λ ÷ (4n) thick (about {t} nm of magnesium fluoride, n = 1.38, for this colour) makes the two reflections cancel, so more light enters the lens or solar cell.","q1f":"On the board: a soap film (n = 1.33) is {t} nm thick, lit with {lam} nm light. Find the path difference 2nt in wavelengths. Is the reflection bright or dark?","s1f":"One half-wave flip (top surface): bright if 2nt = (m + ½)λ, dark if 2nt = mλ","q7":"A lens coating has refractive index {n}. How thick must it be so that reflected {lam} nm light cancels? (thinnest layer)","s7a":"Both reflections flip, so the two rays cancel when 2nt = λ ÷ 2","c.film":"thin film","c.refl":"reflected light against λ (nm)","c.mid":"partly bright",
  "name":"Interference & Young's Double Slit",
  "fsub":"fringe width β = λD ÷ d (λ = wavelength, D = slits to screen, d = gap between the slits)",
  "idea":"Light from two narrow slits spreads out and overlaps. Where the waves arrive in step they add (bright); where they arrive half a wave out of step they cancel (dark). The result is evenly spaced bright and dark fringes.",
  "p.lam":"wavelength λ","p.D":"slits to screen D","p.d":"slit gap d",
  "ex.laser":"🔴 Red laser double slit (school lab)","ex.museum":"🟢 Green laser at a science museum","ex.lamp":"🟡 Sodium lamp through a glass slide (home)","ex.factory":"🔵 Checking a laser-cut slit (factory)",
  "v.lam":"wavelength","v.D":"slits to screen","v.d":"gap between slits","v.b":"fringe width β","v.per":"bright fringes per cm",
  "col.v":"violet","col.b":"blue","col.g":"green","col.y":"yellow","col.o":"orange","col.r":"red",
  "t1":"Light of {lam} nm passes two slits {d} mm apart. On a screen {D} m away the bright fringes are {b} mm apart.",
  "t2":"Bright where the path difference is 0, λ, 2λ …; dark where it is λ/2, 3λ/2 … Here about {per} bright fringes fit in 1 cm.",
  "t3":"Ask: what happens to the fringes if the slits are moved closer together? (They spread out: a smaller d gives a bigger β.)",
  "t4.laser":"Eye safety: a laser pointer can harm the eye. Never look into the beam or point it at anyone; aim it only at the slits and the screen.",
  "t4.museum":"Green light has a shorter wavelength than red, so its fringes are closer. Eye safety: the beam stays fixed and below eye level, and nobody looks into it.",
  "t4.lamp":"Soap bubbles and oil on a wet road show colours for the same reason: light reflected from the top and bottom of a thin film interferes.",
  "t4.factory":"Turned around, the formula measures the part: d = λD ÷ β. Measuring β on the screen checks the slit gap without touching it.",
  "q1":"On the board: light of {lam} nm, slits {d} mm apart, screen {D} m away. What is the fringe width?",
  "q2":"Light of {lam} nm falls on two slits {d} mm apart. The screen is {D} m away. Find the fringe width.",
  "q3":"Fringes {b} mm apart appear on a screen {D} m from two slits {d} mm apart. What is the wavelength of the light?",
  "q4":"With λ = {lam} nm, D = {D} m and d = {d} mm, how far from the central bright fringe is bright fringe number {m}?",
  "s3a":"Rearrange: λ = β d ÷ D",
  "c.slits":"two slits","c.screen":"screen","c.zoom":"screen, magnified","c.eye":"never look into the beam",
  "c.coh":"one source: coherent",
  "bright":"bright fringe",
  "dark":"dark fringe",
  "t5":"Coherent sources: both slits are lit by ONE source, so the two waves have the same frequency and a constant phase difference, and the pattern stays still. Two separate bulbs change phase at random millions of times a second, so their fringes wash out: no sustained interference.",
  "t6":"Energy is only shared out, not made or lost: I = I₁ + I₂ + 2√(I₁I₂) cos φ. With two equal waves of intensity I₀ the bright fringes get 4I₀ and the dark ones 0, and the average over the screen is still 2I₀.",
  "q5":"Light of wavelength {lam} nm from two coherent slits reaches a point on the screen with a path difference of {x} nm. Find the phase difference. Is the point bright or dark?",
  "s5b":"φ is an even multiple of π: the waves arrive in step, so the point is bright",
  "s5d":"φ is an odd multiple of π: crest meets trough, so the point is dark",
  "q6":"Two coherent waves of intensities I₀ and {k}I₀ overlap. Find the maximum and minimum intensity of the fringes."
 },
 es:{
   "sw.f1":"Luz de longitud de onda {lam} nm (nanómetros: milmillonésimas de metro; luz {col}) llega a una película de jabón de {tf} nm de grosor. El agua jabonosa frena la luz 1.33 veces.","sw.f2":"La luz rebota tanto en la cara de <b>arriba</b> como en la de <b>abajo</b> de la película fina, y los dos reflejos se superponen. Si van al paso, ese color brilla; si no, desaparece. Por eso las pompas brillan con colores.","sw.f3":"El reflejo de abajo recorre más: 2 × 1.33 × {tf} {eq} {pd} nm, que son {k} longitudes de onda. El reflejo de arriba se invierte media onda, así que un número entero de longitudes de onda significa que se anulan, y un número entero y medio significa brillo.","sw.f4hi":"Así que la luz {col} se refleja al <b>{R}%</b> de su intensidad total: un brillo {col} intenso.","sw.f4lo":"Así que la luz {col} se refleja al <b>{R}%</b> de su intensidad total: ese color casi desaparece.","sw.f4":"Así que la luz {col} se refleja al <b>{R}%</b> de su intensidad total.","sw.tryF":"Pruébalo: cambia el grosor de la película y mira cómo la intensidad reflejada sube y baja.","sw.w.laser":"En el laboratorio escolar, un láser","sw.w.laserC":"En el laboratorio escolar, un láser rojo","sw.w.museum":"En un museo de ciencias, un láser","sw.w.museumC":"En un museo de ciencias, un láser verde","sw.w.lamp":"En casa, una lámpara","sw.w.lampC":"En casa, una lámpara amarilla de sodio","sw.w.factory":"En una fábrica, un láser","sw.w.factoryC":"En una fábrica, un láser azul","sw.w.other":"Una luz","sw.intro":"{what} lanza luz de longitud de onda {lam} nm (nanómetros: milmillonésimas de metro; {col}) por dos rendijas separadas {d} mm, sobre una pantalla a {D} m.","sw.idea":"La luz de las dos rendijas se abre y se superpone. Donde las ondas llegan <b>al paso</b> se suman: brillo. Donde llegan desfasadas media onda se anulan: oscuro. El resultado son rayas iguales llamadas <b>franjas</b>.","sw.gap":"Separación de franjas = longitud de onda × distancia a la pantalla ÷ separación de rendijas = {lam} × {D} ÷ {d} ÷ 1,000 {eq} <b>{b} mm</b> (el ÷ 1,000 ajusta las unidades).","sw.per":"Así que caben unas {per} franjas brillantes en 1 cm.","sw.factory":"Al revés, medir la separación de franjas comprueba la separación de rendijas sin tocarlas.","sw.spread":"Rendijas más juntas, una pantalla más lejana o luz más roja las separan más.","sw.safe":"Nunca mires a un rayo láser ni apuntes con él a nadie.","sw.try":"Pruébalo: junta más las rendijas (d más pequeño) y mira cómo las franjas se separan.",
  "p.tf":"espesor de la película t","ex.soap":"🫧 Colores de una película de jabón en el fregadero","v.R":"luz reflejada","f1":"Película delgada: una película de jabón de {t} nm (n = 1.33) devuelve dos rayos, de su cara superior e inferior. Su diferencia de camino es 2nt = {pd} nm, es decir {k} longitudes de onda de luz de {lam} nm. Para este color sobrevive cerca del {R}% de la reflexión posible.","f2":"El rayo reflejado en la cara superior (aire → agua) se invierte media onda; el de abajo no. Por eso la reflexión es brillante si 2nt = (m + ½)λ y oscura si 2nt = mλ. Cada espesor elige colores distintos.","f3":"Pregunta: ¿por qué una película de jabón se vuelve negra justo antes de romperse? (Se hace mucho más delgada que una longitud de onda: 2nt ≈ 0, solo queda la inversión de media onda y los dos rayos se anulan.)","t4.soap":"Las pompas de jabón, el aceite en una carretera mojada y el brillo azul-violeta de las lentes de cámara son interferencia en películas delgadas.","f4":"Capa antirreflejo: una capa de λ ÷ (4n) de espesor (unos {t} nm de fluoruro de magnesio, n = 1.38, para este color) hace que las dos reflexiones se anulen y entre más luz en la lente o la célula solar.","q1f":"En la pizarra: una película de jabón (n = 1.33) tiene {t} nm de espesor y se ilumina con luz de {lam} nm. Halla la diferencia de camino 2nt en longitudes de onda. ¿La reflexión es brillante u oscura?","s1f":"Una inversión de media onda (cara superior): brillante si 2nt = (m + ½)λ, oscura si 2nt = mλ","q7":"Un recubrimiento de lente tiene índice de refracción {n}. ¿Qué espesor debe tener para que la luz reflejada de {lam} nm se anule? (capa más delgada)","s7a":"Ambas reflexiones se invierten, así que los dos rayos se anulan cuando 2nt = λ ÷ 2","c.film":"película delgada","c.refl":"luz reflejada frente a λ (nm)","c.mid":"brillo parcial",
  "name":"Interferencia y doble rendija de Young",
  "fsub":"ancho de franja β = λD ÷ d (λ = longitud de onda, D = rendijas a pantalla, d = separación entre rendijas)",
  "idea":"La luz de dos rendijas estrechas se abre y se superpone. Donde las ondas llegan en fase se suman (franja clara); donde llegan media onda desfasadas se anulan (franja oscura). Así aparecen franjas claras y oscuras igualmente espaciadas.",
  "p.lam":"longitud de onda λ","p.D":"rendijas a pantalla D","p.d":"separación d",
  "ex.laser":"🔴 Doble rendija con láser rojo (laboratorio escolar)","ex.museum":"🟢 Láser verde en un museo de ciencias","ex.lamp":"🟡 Lámpara de sodio y portaobjetos (casa)","ex.factory":"🔵 Control de una rendija cortada con láser (fábrica)",
  "v.lam":"longitud de onda","v.D":"rendijas a pantalla","v.d":"separación de rendijas","v.b":"ancho de franja β","v.per":"franjas claras por cm",
  "col.v":"violeta","col.b":"azul","col.g":"verde","col.y":"amarillo","col.o":"naranja","col.r":"rojo",
  "t1":"Luz de {lam} nm pasa por dos rendijas separadas {d} mm. En una pantalla a {D} m, las franjas claras están a {b} mm entre sí.",
  "t2":"Franja clara donde la diferencia de camino es 0, λ, 2λ …; oscura donde es λ/2, 3λ/2 … Aquí caben unas {per} franjas claras en 1 cm.",
  "t3":"Pregunta: ¿qué les pasa a las franjas si juntamos las rendijas? (Se separan: una d menor da una β mayor.)",
  "t4.laser":"Seguridad ocular: un puntero láser puede dañar el ojo. Nunca mires el haz ni apuntes a nadie; apúntalo solo a las rendijas y a la pantalla.",
  "t4.museum":"La luz verde tiene menor longitud de onda que la roja, así que sus franjas están más juntas. Seguridad: el haz queda fijo y por debajo de los ojos, y nadie lo mira.",
  "t4.lamp":"Las pompas de jabón y el aceite en una calle mojada muestran colores por lo mismo: la luz reflejada arriba y abajo de una película fina interfiere.",
  "t4.factory":"Al revés, la fórmula mide la pieza: d = λD ÷ β. Medir β en la pantalla comprueba la separación sin tocar la rendija.",
  "q1":"En la pizarra: luz de {lam} nm, rendijas a {d} mm, pantalla a {D} m. ¿Cuál es el ancho de franja?",
  "q2":"Luz de {lam} nm incide en dos rendijas separadas {d} mm. La pantalla está a {D} m. Halla el ancho de franja.",
  "q3":"Aparecen franjas separadas {b} mm en una pantalla a {D} m de dos rendijas separadas {d} mm. ¿Cuál es la longitud de onda?",
  "q4":"Con λ = {lam} nm, D = {D} m y d = {d} mm, ¿a qué distancia de la franja central está la franja clara número {m}?",
  "s3a":"Despeja: λ = β d ÷ D",
  "c.slits":"dos rendijas","c.screen":"pantalla","c.zoom":"pantalla ampliada","c.eye":"nunca mires el haz",
  "c.coh":"una fuente: coherentes",
  "bright":"franja brillante",
  "dark":"franja oscura",
  "t5":"Fuentes coherentes: las dos rendijas se iluminan con UNA sola fuente, así que las dos ondas tienen la misma frecuencia y una diferencia de fase constante, y el patrón se queda quieto. Dos bombillas distintas cambian de fase al azar millones de veces por segundo y sus franjas se borran: no hay interferencia sostenida.",
  "t6":"La energía solo se reparte, no se crea ni se pierde: I = I₁ + I₂ + 2√(I₁I₂) cos φ. Con dos ondas iguales de intensidad I₀ las franjas brillantes reciben 4I₀ y las oscuras 0, y la media en la pantalla sigue siendo 2I₀.",
  "q5":"Luz de {lam} nm que sale de dos rendijas coherentes llega a un punto de la pantalla con una diferencia de camino de {x} nm. Halla la diferencia de fase. ¿El punto es brillante u oscuro?",
  "s5b":"φ es un múltiplo par de π: las ondas llegan en fase, así que el punto es brillante",
  "s5d":"φ es un múltiplo impar de π: cresta con valle, así que el punto es oscuro",
  "q6":"Dos ondas coherentes de intensidades I₀ y {k}I₀ se superponen. Halla la intensidad máxima y mínima de las franjas."
 },
 hi:{
   "sw.f1":"{lam} nm तरंगदैर्ध्य का प्रकाश (नैनोमीटर: मीटर का अरबवाँ भाग; {col} प्रकाश) {tf} nm मोटी साबुन की फ़िल्म पर पड़ता है। साबुन का पानी प्रकाश को 1.33 गुना धीमा करता है।","sw.f2":"प्रकाश पतली फ़िल्म की <b>ऊपरी</b> और <b>निचली</b> दोनों सतहों से लौटता है, और दोनों परावर्तन मिल जाते हैं। कदम मिलें तो वह रंग चमकता है; न मिलें तो गायब हो जाता है। इसीलिए बुलबुले रंगों से झिलमिलाते हैं।","sw.f3":"निचला परावर्तन ज़्यादा दूरी तय करता है: 2 × 1.33 × {tf} {eq} {pd} nm, यानी {k} तरंगदैर्ध्य। ऊपरी परावर्तन आधी तरंग से पलट जाता है, इसलिए पूरी संख्या में तरंगदैर्ध्य हों तो वे कट जाते हैं, और पूरी संख्या और आधा हो तो चमक होती है।","sw.f4hi":"इसलिए {col} प्रकाश पूरी तीव्रता के <b>{R}%</b> पर परावर्तित होता है: तेज़ {col} चमक।","sw.f4lo":"इसलिए {col} प्रकाश पूरी तीव्रता के <b>{R}%</b> पर परावर्तित होता है: वह रंग लगभग गायब हो जाता है।","sw.f4":"इसलिए {col} प्रकाश पूरी तीव्रता के <b>{R}%</b> पर परावर्तित होता है।","sw.tryF":"करके देखो: फ़िल्म की मोटाई बदलो और देखो परावर्तित तीव्रता ऊपर-नीचे होती है।","sw.w.laser":"स्कूल की प्रयोगशाला में, एक लेज़र","sw.w.laserC":"स्कूल की प्रयोगशाला में, एक लाल लेज़र","sw.w.museum":"विज्ञान संग्रहालय में, एक लेज़र","sw.w.museumC":"विज्ञान संग्रहालय में, एक हरा लेज़र","sw.w.lamp":"घर पर, एक लैंप","sw.w.lampC":"घर पर, एक पीला सोडियम लैंप","sw.w.factory":"एक कारखाने में, एक लेज़र","sw.w.factoryC":"एक कारखाने में, एक नीला लेज़र","sw.w.other":"एक प्रकाश स्रोत","sw.intro":"{what} {lam} nm तरंगदैर्ध्य का प्रकाश (नैनोमीटर: मीटर का अरबवाँ भाग; {col}) {d} mm दूर दो झिरियों से होकर {D} m दूर पर्दे पर डालता है।","sw.idea":"दोनों झिरियों से प्रकाश फैलता है और मिल जाता है। जहाँ तरंगें <b>कदम मिलाकर</b> पहुँचती हैं, वे जुड़ती हैं: दीप्त। जहाँ आधी तरंग आगे-पीछे पहुँचती हैं, वे कट जाती हैं: अदीप्त। नतीजा बराबर धारियाँ हैं जिन्हें <b>फ्रिंज</b> कहते हैं।","sw.gap":"फ्रिंज चौड़ाई = तरंगदैर्ध्य × पर्दे की दूरी ÷ झिरियों के बीच दूरी = {lam} × {D} ÷ {d} ÷ 1,000 {eq} <b>{b} mm</b> (÷ 1,000 इकाइयों को ठीक करता है)।","sw.per":"इसलिए 1 cm में लगभग {per} दीप्त फ्रिंज आती हैं।","sw.factory":"उलटकर देखें तो फ्रिंज चौड़ाई मापकर झिरियों के बीच की दूरी बिना छुए जाँची जा सकती है।","sw.spread":"पास-पास झिरियाँ, दूर पर्दा या ज़्यादा लाल प्रकाश उन्हें फैला देते हैं।","sw.safe":"लेज़र किरण में कभी मत देखो और न ही उसे किसी पर तानो।","sw.try":"करके देखो: झिरियों को पास लाओ (छोटा d) और देखो फ्रिंज फैल जाती हैं।",
  "p.tf":"फ़िल्म की मोटाई t","ex.soap":"🫧 रसोई के सिंक पर साबुन की फ़िल्म के रंग","v.R":"परावर्तित प्रकाश","f1":"पतली फ़िल्म: {t} nm मोटी साबुन की फ़िल्म (n = 1.33) अपनी ऊपरी और निचली सतह से दो किरणें लौटाती है। उनका पथांतर 2nt = {pd} nm है, यानी {lam} nm प्रकाश की {k} तरंगदैर्घ्य। इस रंग के लिए संभव परावर्तन का लगभग {R}% बचता है।","f2":"ऊपरी सतह (वायु → जल) से परावर्तित किरण आधी तरंग पलटती है; निचली नहीं। इसलिए 2nt = (m + ½)λ पर परावर्तन चमकीला और 2nt = mλ पर अँधेरा होता है। हर मोटाई अलग रंग चुनती है।","f3":"पूछिए: फूटने से ठीक पहले साबुन की फ़िल्म काली क्यों हो जाती है? (वह तरंगदैर्घ्य से बहुत पतली हो जाती है: 2nt ≈ 0, केवल आधी तरंग का पलटाव बचता है, दोनों किरणें निरस्त हो जाती हैं।)","t4.soap":"साबुन के बुलबुले, गीली सड़क पर तेल और कैमरा लेंस की नीली-बैंगनी चमक, सब पतली फ़िल्म व्यतिकरण हैं।","f4":"परावर्तनरोधी लेप: λ ÷ (4n) मोटी परत (इस रंग के लिए लगभग {t} nm मैग्नीशियम फ़्लोराइड, n = 1.38) दोनों परावर्तनों को निरस्त कर देती है, जिससे लेंस या सौर सेल में अधिक प्रकाश जाता है।","q1f":"बोर्ड पर: साबुन की फ़िल्म (n = 1.33) {t} nm मोटी है और {lam} nm प्रकाश से प्रकाशित है। पथांतर 2nt तरंगदैर्घ्यों में ज्ञात कीजिए। परावर्तन चमकीला है या अँधेरा?","s1f":"एक आधी तरंग का पलटाव (ऊपरी सतह): 2nt = (m + ½)λ पर चमकीला, 2nt = mλ पर अँधेरा","q7":"एक लेंस लेप का अपवर्तनांक {n} है। परावर्तित {lam} nm प्रकाश निरस्त हो, इसके लिए वह कितना मोटा हो? (सबसे पतली परत)","s7a":"दोनों परावर्तन पलटते हैं, अतः 2nt = λ ÷ 2 पर दोनों किरणें निरस्त होती हैं","c.film":"पतली फ़िल्म","c.refl":"λ (nm) के साथ परावर्तित प्रकाश","c.mid":"आंशिक चमक",
  "name":"व्यतिकरण और यंग का द्वि-झिरी प्रयोग",
  "fsub":"फ्रिंज चौड़ाई β = λD ÷ d (λ = तरंगदैर्ध्य, D = झिरियों से पर्दे की दूरी, d = दोनों झिरियों के बीच की दूरी)",
  "idea":"दो पतली झिरियों से निकला प्रकाश फैलकर आपस में मिलता है। जहाँ तरंगें एक ही कला में पहुँचती हैं वहाँ जुड़ती हैं (दीप्त); जहाँ आधी तरंग के अंतर से पहुँचती हैं वहाँ नष्ट होती हैं (अदीप्त)। इससे बराबर दूरी पर दीप्त और अदीप्त फ्रिंजें बनती हैं।",
  "p.lam":"तरंगदैर्ध्य λ","p.D":"झिरी से पर्दा D","p.d":"झिरी अंतराल d",
  "ex.laser":"🔴 लाल लेज़र से द्वि-झिरी (स्कूल प्रयोगशाला)","ex.museum":"🟢 विज्ञान संग्रहालय में हरा लेज़र","ex.lamp":"🟡 काँच की स्लाइड से सोडियम लैंप (घर)","ex.factory":"🔵 लेज़र से कटी झिरी की जाँच (कारखाना)",
  "v.lam":"तरंगदैर्ध्य","v.D":"झिरी से पर्दा","v.d":"झिरियों के बीच दूरी","v.b":"फ्रिंज चौड़ाई β","v.per":"प्रति सेमी दीप्त फ्रिंजें",
  "col.v":"बैंगनी","col.b":"नीला","col.g":"हरा","col.y":"पीला","col.o":"नारंगी","col.r":"लाल",
  "t1":"{lam} nm का प्रकाश {d} mm दूर स्थित दो झिरियों से गुज़रता है। {D} m दूर पर्दे पर दीप्त फ्रिंजें {b} mm की दूरी पर हैं।",
  "t2":"जहाँ पथांतर 0, λ, 2λ … हो वहाँ दीप्त; जहाँ λ/2, 3λ/2 … हो वहाँ अदीप्त। यहाँ 1 सेमी में लगभग {per} दीप्त फ्रिंजें आती हैं।",
  "t3":"पूछिए: झिरियों को पास लाने पर फ्रिंजों का क्या होगा? (वे फैल जाएँगी: छोटा d होने पर β बड़ा होता है।)",
  "t4.laser":"आँखों की सुरक्षा: लेज़र पॉइंटर आँख को नुकसान पहुँचा सकता है। किरण में कभी न देखें, किसी पर न चमकाएँ; उसे केवल झिरियों और पर्दे पर रखें।",
  "t4.museum":"हरे प्रकाश का तरंगदैर्ध्य लाल से छोटा है, इसलिए उसकी फ्रिंजें पास-पास होती हैं। सुरक्षा: किरण स्थिर और आँखों के स्तर से नीचे रहती है, कोई उसमें नहीं देखता।",
  "t4.lamp":"साबुन के बुलबुले और गीली सड़क पर तेल इसी कारण रंगीन दिखते हैं: पतली परत की ऊपरी और निचली सतह से परावर्तित प्रकाश का व्यतिकरण होता है।",
  "t4.factory":"सूत्र को उलटकर पुर्ज़ा मापा जाता है: d = λD ÷ β। पर्दे पर β मापकर झिरी को छुए बिना अंतराल जाँचा जाता है।",
  "q1":"बोर्ड पर: {lam} nm का प्रकाश, झिरियाँ {d} mm दूर, पर्दा {D} m दूर। फ्रिंज चौड़ाई कितनी है?",
  "q2":"{lam} nm का प्रकाश {d} mm दूर स्थित दो झिरियों पर पड़ता है। पर्दा {D} m दूर है। फ्रिंज चौड़ाई ज्ञात कीजिए।",
  "q3":"दो झिरियाँ {d} mm दूर हैं और पर्दा {D} m दूर है। पर्दे पर फ्रिंजें {b} mm की दूरी पर हैं। प्रकाश का तरंगदैर्ध्य कितना है?",
  "q4":"λ = {lam} nm, D = {D} m और d = {d} mm हो, तो केंद्रीय दीप्त फ्रिंज से दीप्त फ्रिंज क्रमांक {m} कितनी दूर है?",
  "s3a":"सूत्र बदलें: λ = β d ÷ D",
  "c.slits":"दो झिरियाँ","c.screen":"पर्दा","c.zoom":"पर्दा, बड़ा करके","c.eye":"किरण में कभी न देखें",
  "c.coh":"एक स्रोत: कलासंबद्ध",
  "bright":"दीप्त फ्रिंज",
  "dark":"अदीप्त फ्रिंज",
  "t5":"कलासंबद्ध स्रोत: दोनों झिरियाँ एक ही स्रोत से प्रकाशित हैं, इसलिए दोनों तरंगों की आवृत्ति समान और कलांतर स्थिर रहता है, और पैटर्न स्थिर रहता है। दो अलग बल्बों की कला हर सेकंड लाखों बार यादृच्छिक बदलती है, इसलिए उनकी फ्रिंजें मिट जाती हैं: स्थायी व्यतिकरण नहीं बनता।",
  "t6":"ऊर्जा केवल बँटती है, न बनती है न नष्ट होती है: I = I₁ + I₂ + 2√(I₁I₂) cos φ। तीव्रता I₀ की दो बराबर तरंगों से दीप्त फ्रिंजों को 4I₀ और अदीप्त को 0 मिलता है, और पर्दे पर औसत फिर भी 2I₀ रहता है।",
  "q5":"दो कलासंबद्ध झिरियों से {lam} nm तरंगदैर्ध्य का प्रकाश पर्दे के एक बिंदु पर {x} nm पथांतर के साथ पहुँचता है। कलांतर ज्ञात कीजिए। बिंदु दीप्त है या अदीप्त?",
  "s5b":"φ, π का सम गुणज है: तरंगें एक ही कला में पहुँचती हैं, इसलिए बिंदु दीप्त है",
  "s5d":"φ, π का विषम गुणज है: शृंग गर्त से मिलता है, इसलिए बिंदु अदीप्त है",
  "q6":"तीव्रता I₀ और {k}I₀ की दो कलासंबद्ध तरंगें अध्यारोपित होती हैं। फ्रिंजों की अधिकतम और न्यूनतम तीव्रता ज्ञात कीजिए।"
 },
 te:{
   "sw.f1":"{lam} nm తరంగదైర్ఘ్యం ఉన్న కాంతి (నానోమీటర్లు: మీటరులో వంద కోట్ల వంతు; {col} కాంతి) {tf} nm మందం ఉన్న సబ్బు పొరను తాకుతుంది. సబ్బు నీరు కాంతిని 1.33 రెట్లు నెమ్మది చేస్తుంది.","sw.f2":"కాంతి పలుచని పొర <b>పై</b>, <b>కింది</b> ఉపరితలాల నుంచి రెండింటి నుంచీ తిరిగి వస్తుంది, రెండు పరావర్తనాలు కలుస్తాయి. అడుగులు కలిస్తే ఆ రంగు ప్రకాశిస్తుంది; కలవకపోతే మాయమవుతుంది. అందుకే బుడగలు రంగులతో మెరుస్తాయి.","sw.f3":"కింది పరావర్తనం ఎక్కువ దూరం ప్రయాణిస్తుంది: 2 × 1.33 × {tf} {eq} {pd} nm, అంటే {k} తరంగదైర్ఘ్యాలు. పై పరావర్తనం సగం తరంగం తిరగబడుతుంది, కాబట్టి పూర్ణ సంఖ్య తరంగదైర్ఘ్యాలు అయితే అవి రద్దవుతాయి, పూర్ణ సంఖ్య + సగం అయితే ప్రకాశం.","sw.f4hi":"కాబట్టి {col} కాంతి పూర్తి తీవ్రతలో <b>{R}%</b> పరావర్తనం చెందుతుంది: ప్రకాశవంతమైన {col} మెరుపు.","sw.f4lo":"కాబట్టి {col} కాంతి పూర్తి తీవ్రతలో <b>{R}%</b> పరావర్తనం చెందుతుంది: ఆ రంగు దాదాపు మాయమవుతుంది.","sw.f4":"కాబట్టి {col} కాంతి పూర్తి తీవ్రతలో <b>{R}%</b> పరావర్తనం చెందుతుంది.","sw.tryF":"ప్రయత్నించు: పొర మందం మార్చి పరావర్తిత తీవ్రత పెరగడం, తగ్గడం చూడు.","sw.w.laser":"పాఠశాల ప్రయోగశాలలో, ఒక లేజర్","sw.w.laserC":"పాఠశాల ప్రయోగశాలలో, ఒక ఎరుపు లేజర్","sw.w.museum":"సైన్స్ మ్యూజియంలో, ఒక లేజర్","sw.w.museumC":"సైన్స్ మ్యూజియంలో, ఒక ఆకుపచ్చ లేజర్","sw.w.lamp":"ఇంట్లో, ఒక దీపం","sw.w.lampC":"ఇంట్లో, ఒక పసుపు సోడియం దీపం","sw.w.factory":"ఒక కర్మాగారంలో, ఒక లేజర్","sw.w.factoryC":"ఒక కర్మాగారంలో, ఒక నీలి లేజర్","sw.w.other":"ఒక కాంతి జనకం","sw.intro":"{what} {lam} nm తరంగదైర్ఘ్యం ఉన్న కాంతిని (నానోమీటర్లు: మీటరులో వంద కోట్ల వంతు; {col}) {d} mm దూరంలో ఉన్న రెండు చీలికల ద్వారా {D} m దూరంలోని తెరపై పంపుతుంది.","sw.idea":"రెండు చీలికల నుంచి కాంతి విస్తరించి కలుస్తుంది. తరంగాలు <b>అడుగు కలిపి</b> చేరిన చోట అవి కలుస్తాయి: ప్రకాశం. సగం తరంగం తేడాతో చేరిన చోట రద్దవుతాయి: చీకటి. ఫలితం <b>పట్టీలు</b> అనే సమాన చారలు.","sw.gap":"పట్టీ వెడల్పు = తరంగదైర్ఘ్యం × తెర దూరం ÷ చీలికల మధ్య దూరం = {lam} × {D} ÷ {d} ÷ 1,000 {eq} <b>{b} mm</b> (÷ 1,000 ప్రమాణాలను సరిచేస్తుంది).","sw.per":"కాబట్టి 1 cm లో సుమారు {per} ప్రకాశవంత పట్టీలు పడతాయి.","sw.factory":"తిరగేసి చూస్తే, పట్టీ వెడల్పు కొలిచి చీలికల మధ్య దూరాన్ని తాకకుండానే తనిఖీ చేయవచ్చు.","sw.spread":"దగ్గరి చీలికలు, దూరపు తెర లేదా ఎర్రని కాంతి వాటిని విస్తరిస్తాయి.","sw.safe":"లేజర్ కిరణంలోకి ఎప్పుడూ చూడవద్దు, ఎవరిపైనా గురిపెట్టవద్దు.","sw.try":"ప్రయత్నించు: చీలికలను దగ్గరగా జరిపి (చిన్న d) పట్టీలు విస్తరించడం చూడు.",
  "p.tf":"పొర మందం t","ex.soap":"🫧 వంటగది సింక్ వద్ద సబ్బు పొర రంగులు","v.R":"పరావర్తిత కాంతి","f1":"పలుచని పొర: {t} nm మందం గల సబ్బు పొర (n = 1.33) పై, కింది ఉపరితలాల నుంచి రెండు కిరణాలను తిరిగి పంపుతుంది. వాటి పథ భేదం 2nt = {pd} nm, అంటే {lam} nm కాంతికి {k} తరంగదైర్ఘ్యాలు. ఈ రంగుకు సాధ్యమైన పరావర్తనంలో సుమారు {R}% మిగులుతుంది.","f2":"పై ఉపరితలం (గాలి → నీరు) నుంచి పరావర్తితమైన కిరణం అర్ధ తరంగం తిరగబడుతుంది; కింది కిరణం కాదు. కాబట్టి 2nt = (m + ½)λ అయితే ప్రకాశవంతం, 2nt = mλ అయితే చీకటి. ప్రతి మందం వేర్వేరు రంగులను ఎంచుకుంటుంది.","f3":"అడగండి: సబ్బు పొర పగిలే ముందు ఎందుకు నల్లగా మారుతుంది? (అది తరంగదైర్ఘ్యం కంటే చాలా పలుచనవుతుంది: 2nt ≈ 0, అర్ధ తరంగ తిరగబాటు మాత్రమే మిగిలి రెండు కిరణాలు రద్దవుతాయి.)","t4.soap":"సబ్బు బుడగలు, తడి రోడ్డుపై నూనె, కెమెరా కటకాలపై నీలి-ఊదా మెరుపు అన్నీ పలుచని పొర వ్యతికరణమే.","f4":"పరావర్తన నిరోధక పూత: λ ÷ (4n) మందం గల పొర (ఈ రంగుకు సుమారు {t} nm మెగ్నీషియం ఫ్లోరైడ్, n = 1.38) రెండు పరావర్తనాలను రద్దు చేస్తుంది, దాంతో కటకం లేదా సౌర ఘటంలోకి ఎక్కువ కాంతి వెళ్తుంది.","q1f":"బోర్డుపై: సబ్బు పొర (n = 1.33) మందం {t} nm, {lam} nm కాంతితో ప్రకాశిస్తుంది. పథ భేదం 2nt ను తరంగదైర్ఘ్యాలలో కనుగొనండి. పరావర్తనం ప్రకాశవంతమా, చీకటా?","s1f":"ఒక అర్ధ తరంగ తిరగబాటు (పై ఉపరితలం): 2nt = (m + ½)λ అయితే ప్రకాశవంతం, 2nt = mλ అయితే చీకటి","q7":"ఒక కటక పూత వక్రీభవన గుణకం {n}. పరావర్తిత {lam} nm కాంతి రద్దు కావడానికి అది ఎంత మందంగా ఉండాలి? (అతి పలుచని పొర)","s7a":"రెండు పరావర్తనాలూ తిరగబడతాయి, కాబట్టి 2nt = λ ÷ 2 అయినప్పుడు రెండు కిరణాలు రద్దవుతాయి","c.film":"పలుచని పొర","c.refl":"λ (nm) తో పరావర్తిత కాంతి","c.mid":"పాక్షిక ప్రకాశం",
  "name":"వ్యతికరణం, యంగ్ ద్వి-చీలిక ప్రయోగం",
  "fsub":"పట్టీ వెడల్పు β = λD ÷ d (λ = తరంగదైర్ఘ్యం, D = చీలికల నుంచి తెర దూరం, d = రెండు చీలికల మధ్య దూరం)",
  "idea":"రెండు సన్నని చీలికల నుంచి వచ్చే కాంతి విస్తరించి కలుస్తుంది. తరంగాలు ఒకే దశలో చేరిన చోట కలిసి పెరుగుతాయి (ప్రకాశవంతం); సగం తరంగం తేడాతో చేరిన చోట రద్దవుతాయి (చీకటి). అందుకే సమాన దూరాల్లో వెలుగు, చీకటి పట్టీలు ఏర్పడతాయి.",
  "p.lam":"తరంగదైర్ఘ్యం λ","p.D":"చీలిక నుంచి తెర D","p.d":"చీలికల మధ్య దూరం d",
  "ex.laser":"🔴 ఎరుపు లేజర్‌తో ద్వి-చీలిక (పాఠశాల ప్రయోగశాల)","ex.museum":"🟢 సైన్స్ మ్యూజియంలో ఆకుపచ్చ లేజర్","ex.lamp":"🟡 గాజు పలక ద్వారా సోడియం దీపం (ఇల్లు)","ex.factory":"🔵 లేజర్‌తో కోసిన చీలిక పరీక్ష (కర్మాగారం)",
  "v.lam":"తరంగదైర్ఘ్యం","v.D":"చీలిక నుంచి తెర","v.d":"చీలికల మధ్య దూరం","v.b":"పట్టీ వెడల్పు β","v.per":"ఒక సెం.మీ.లో వెలుగు పట్టీలు",
  "col.v":"ఊదా","col.b":"నీలి","col.g":"ఆకుపచ్చ","col.y":"పసుపు","col.o":"నారింజ","col.r":"ఎరుపు",
  "t1":"{lam} nm కాంతి {d} mm దూరంలో ఉన్న రెండు చీలికల గుండా వెళ్తుంది. {D} m దూరంలోని తెరపై వెలుగు పట్టీల మధ్య దూరం {b} mm.",
  "t2":"పథ భేదం 0, λ, 2λ … అయిన చోట వెలుగు; λ/2, 3λ/2 … అయిన చోట చీకటి. ఇక్కడ 1 సెం.మీ.లో సుమారు {per} వెలుగు పట్టీలు ఉంటాయి.",
  "t3":"అడగండి: చీలికలను దగ్గరకు జరిపితే పట్టీలు ఏమవుతాయి? (విస్తరిస్తాయి: d తగ్గితే β పెరుగుతుంది.)",
  "t4.laser":"కంటి భద్రత: లేజర్ పాయింటర్ కంటికి హాని చేయగలదు. కిరణంలోకి ఎప్పుడూ చూడకండి, ఎవరి వైపూ చూపకండి; చీలికలు, తెర వైపు మాత్రమే ఉంచండి.",
  "t4.museum":"ఆకుపచ్చ కాంతి తరంగదైర్ఘ్యం ఎరుపు కంటే తక్కువ, అందుకే దాని పట్టీలు దగ్గరగా ఉంటాయి. భద్రత: కిరణం కదలకుండా కంటి ఎత్తు కంటే కింద ఉంటుంది, ఎవరూ దానిలోకి చూడరు.",
  "t4.lamp":"సబ్బు బుడగలు, తడి రోడ్డుపై నూనె ఇదే కారణంతో రంగులుగా కనిపిస్తాయి: సన్నని పొర పై, కింది ఉపరితలాల నుంచి పరావర్తనం చెందిన కాంతి వ్యతికరణం చెందుతుంది.",
  "t4.factory":"సూత్రాన్ని తిప్పి భాగాన్ని కొలుస్తారు: d = λD ÷ β. తెరపై β కొలిచి, చీలికను తాకకుండానే దూరాన్ని పరీక్షిస్తారు.",
  "q1":"బోర్డుపై: {lam} nm కాంతి, చీలికల మధ్య {d} mm, తెర {D} m దూరం. పట్టీ వెడల్పు ఎంత?",
  "q2":"{lam} nm కాంతి {d} mm దూరంలోని రెండు చీలికలపై పడుతుంది. తెర {D} m దూరంలో ఉంది. పట్టీ వెడల్పు కనుగొనండి.",
  "q3":"రెండు చీలికల మధ్య {d} mm, తెర {D} m దూరంలో ఉంది. తెరపై పట్టీల మధ్య దూరం {b} mm. కాంతి తరంగదైర్ఘ్యం ఎంత?",
  "q4":"λ = {lam} nm, D = {D} m, d = {d} mm అయితే, మధ్య వెలుగు పట్టీ నుంచి {m}వ వెలుగు పట్టీ ఎంత దూరంలో ఉంటుంది?",
  "s3a":"సూత్రాన్ని మార్చండి: λ = β d ÷ D",
  "c.slits":"రెండు చీలికలు","c.screen":"తెర","c.zoom":"తెర, పెద్దగా","c.eye":"కిరణంలోకి చూడకండి",
  "c.coh":"ఒకే జనకం: సంబద్ధ",
  "bright":"ప్రకాశవంత పట్టీ",
  "dark":"చీకటి పట్టీ",
  "t5":"సంబద్ధ జనకాలు: రెండు చీలికలూ ఒకే జనకం నుంచి కాంతి పొందుతాయి, కాబట్టి రెండు తరంగాలకు ఒకే పౌనఃపున్యం, స్థిరమైన దశాభేదం ఉంటాయి; నమూనా కదలదు. రెండు వేర్వేరు బల్బుల దశ సెకనుకు లక్షల సార్లు యాదృచ్ఛికంగా మారుతుంది, కాబట్టి పట్టీలు చెరిగిపోతాయి: స్థిర వ్యతికరణం ఏర్పడదు.",
  "t6":"శక్తి పంచబడుతుంది మాత్రమే, సృష్టించబడదు, నశించదు: I = I₁ + I₂ + 2√(I₁I₂) cos φ. తీవ్రత I₀ గల రెండు సమాన తరంగాలతో ప్రకాశవంత పట్టీలకు 4I₀, చీకటి పట్టీలకు 0 వస్తుంది; తెరపై సగటు ఇంకా 2I₀.",
  "q5":"రెండు సంబద్ధ చీలికల నుంచి {lam} nm తరంగదైర్ఘ్యం గల కాంతి తెరపై ఒక బిందువును {x} nm పథాంతరంతో చేరుతుంది. దశాభేదం కనుక్కోండి. ఆ బిందువు ప్రకాశవంతమా, చీకటా?",
  "s5b":"φ, π కి సరి గుణిజం: తరంగాలు ఒకే దశలో చేరతాయి, కాబట్టి బిందువు ప్రకాశవంతం",
  "s5d":"φ, π కి బేసి గుణిజం: శృంగం ద్రోణిని కలుస్తుంది, కాబట్టి బిందువు చీకటి",
  "q6":"తీవ్రతలు I₀, {k}I₀ గల రెండు సంబద్ధ తరంగాలు అధ్యారోపణం చెందాయి. పట్టీల గరిష్ఠ, కనిష్ఠ తీవ్రతలు కనుక్కోండి."
 },
 ta:{
   "sw.f1":"{lam} nm அலைநீளமுள்ள ஒளி (நானோமீட்டர்: ஒரு மீட்டரின் நூறு கோடியில் ஒரு பங்கு; {col} ஒளி) {tf} nm தடிமனுள்ள சோப்புப் படலத்தில் படுகிறது. சோப்பு நீர் ஒளியை 1.33 மடங்கு மெதுவாக்குகிறது.","sw.f2":"ஒளி மெல்லிய படலத்தின் <b>மேல்</b>, <b>கீழ்</b> பரப்புகள் இரண்டிலிருந்தும் எதிரொளிக்கிறது, இரண்டு எதிரொளிப்புகளும் ஒன்றின்மேல் ஒன்று சேர்கின்றன. அடி சேர்ந்தால் அந்த நிறம் பளிச்சிடுகிறது; சேராவிட்டால் மறைகிறது. அதனால்தான் குமிழிகள் நிறங்களால் மின்னுகின்றன.","sw.f3":"கீழ் எதிரொளிப்பு அதிக தூரம் பயணிக்கிறது: 2 × 1.33 × {tf} {eq} {pd} nm, அதாவது {k} அலைநீளங்கள். மேல் எதிரொளிப்பு அரை அலை புரள்கிறது, எனவே முழு எண் அலைநீளங்கள் என்றால் அவை ஒன்றையொன்று அழிக்கின்றன, முழு எண் + அரை என்றால் ஒளிர்வு.","sw.f4hi":"எனவே {col} ஒளி முழு வலிமையில் <b>{R}%</b> எதிரொளிக்கிறது: பளிச்சென்ற {col} மின்னல்.","sw.f4lo":"எனவே {col} ஒளி முழு வலிமையில் <b>{R}%</b> எதிரொளிக்கிறது: அந்த நிறம் கிட்டத்தட்ட மறைகிறது.","sw.f4":"எனவே {col} ஒளி முழு வலிமையில் <b>{R}%</b> எதிரொளிக்கிறது.","sw.tryF":"முயன்று பார்: படலத் தடிமனை மாற்றி, எதிரொளித்த வலிமை ஏறி இறங்குவதைப் பார்.","sw.w.laser":"பள்ளி ஆய்வகத்தில், ஒரு லேசர்","sw.w.laserC":"பள்ளி ஆய்வகத்தில், ஒரு சிவப்பு லேசர்","sw.w.museum":"ஒரு அறிவியல் அருங்காட்சியகத்தில், ஒரு லேசர்","sw.w.museumC":"ஒரு அறிவியல் அருங்காட்சியகத்தில், ஒரு பச்சை லேசர்","sw.w.lamp":"வீட்டில், ஒரு விளக்கு","sw.w.lampC":"வீட்டில், ஒரு மஞ்சள் சோடியம் விளக்கு","sw.w.factory":"ஒரு தொழிற்சாலையில், ஒரு லேசர்","sw.w.factoryC":"ஒரு தொழிற்சாலையில், ஒரு நீல லேசர்","sw.w.other":"ஒரு ஒளி மூலம்","sw.intro":"{what} {lam} nm அலைநீளமுள்ள ஒளியை (நானோமீட்டர்: ஒரு மீட்டரின் நூறு கோடியில் ஒரு பங்கு; {col}) {d} mm இடைவெளியுள்ள இரண்டு பிளவுகள் வழியே {D} m தொலைவிலுள்ள திரையில் பாய்ச்சுகிறது.","sw.idea":"இரண்டு பிளவுகளிலிருந்தும் ஒளி பரவி ஒன்றின்மேல் ஒன்று சேர்கிறது. அலைகள் <b>அடி சேர்ந்து</b> வரும் இடத்தில் அவை கூடுகின்றன: ஒளிர்வு. அரை அலை முன்பின்னாக வரும் இடத்தில் அழிகின்றன: இருள். விளைவு <b>பட்டைகள்</b> எனப்படும் சீரான கோடுகள்.","sw.gap":"பட்டை அகலம் = அலைநீளம் × திரைத் தொலைவு ÷ பிளவுகளுக்கு இடைவெளி = {lam} × {D} ÷ {d} ÷ 1,000 {eq} <b>{b} mm</b> (÷ 1,000 அலகுகளைச் சரிசெய்கிறது).","sw.per":"எனவே 1 cm இல் சுமார் {per} ஒளிர் பட்டைகள் அடங்குகின்றன.","sw.factory":"திருப்பிப் பார்த்தால், பட்டை அகலத்தை அளந்து பிளவுகளின் இடைவெளியைத் தொடாமலே சரிபார்க்கலாம்.","sw.spread":"நெருக்கமான பிளவுகள், தொலைவான திரை அல்லது அதிகச் சிவப்பான ஒளி அவற்றைப் பரப்புகின்றன.","sw.safe":"லேசர் கற்றையை ஒருபோதும் நேராகப் பார்க்காதே, யார் மீதும் குறிவைக்காதே.","sw.try":"முயன்று பார்: பிளவுகளை நெருக்கமாக்கி (சிறிய d) பட்டைகள் விரிவதைப் பார்.",
  "p.tf":"படலத் தடிமன் t","ex.soap":"🫧 சமையலறைத் தொட்டியில் சோப்புப் படல வண்ணங்கள்","v.R":"எதிரொளித்த ஒளி","f1":"மெல்லிய படலம்: {t} nm தடிமனான சோப்புப் படலம் (n = 1.33) தன் மேல், கீழ்ப் பரப்புகளிலிருந்து இரண்டு கதிர்களைத் திருப்புகிறது. அவற்றின் பாதை வேறுபாடு 2nt = {pd} nm, அதாவது {lam} nm ஒளியின் {k} அலைநீளங்கள். இந்த நிறத்துக்கு இயலும் எதிரொளிப்பில் ஏறக்குறைய {R}% நிலைக்கிறது.","f2":"மேல் பரப்பிலிருந்து (காற்று → நீர்) எதிரொளிக்கும் கதிர் அரை அலை திரும்புகிறது; கீழ்க் கதிர் திரும்புவதில்லை. எனவே 2nt = (m + ½)λ எனில் ஒளிர்வு, 2nt = mλ எனில் இருள். ஒவ்வொரு தடிமனும் வெவ்வேறு நிறங்களைத் தேர்ந்தெடுக்கிறது.","f3":"கேளுங்கள்: வெடிப்பதற்குச் சற்று முன் சோப்புப் படலம் ஏன் கருப்பாகிறது? (அது அலைநீளத்தைவிட மிக மெல்லியதாகிறது: 2nt ≈ 0, அரை அலைத் திருப்பம் மட்டுமே மீதம், இரு கதிர்களும் அழிகின்றன.)","t4.soap":"சோப்புக் குமிழிகள், ஈரச் சாலையில் எண்ணெய், கேமரா வில்லைகளின் நீல-ஊதா மினுக்கம் எல்லாம் மெல்லிய படல குறுக்கீட்டு விளைவே.","f4":"எதிரொளிப்புத் தடுப்புப் பூச்சு: λ ÷ (4n) தடிமனான அடுக்கு (இந்த நிறத்துக்கு ஏறக்குறைய {t} nm மெக்னீசியம் ஃபுளூரைடு, n = 1.38) இரு எதிரொளிப்புகளையும் அழிக்கிறது; அதனால் வில்லை அல்லது சூரிய மின்கலத்துக்குள் அதிக ஒளி செல்கிறது.","q1f":"பலகையில்: சோப்புப் படலம் (n = 1.33) {t} nm தடிமன், {lam} nm ஒளியால் ஒளியூட்டப்படுகிறது. பாதை வேறுபாடு 2nt ஐ அலைநீளங்களில் காண்க. எதிரொளிப்பு ஒளிர்வா இருளா?","s1f":"ஒரு அரை அலைத் திருப்பம் (மேல் பரப்பு): 2nt = (m + ½)λ எனில் ஒளிர்வு, 2nt = mλ எனில் இருள்","q7":"ஒரு வில்லைப் பூச்சின் ஒளிவிலகல் எண் {n}. எதிரொளித்த {lam} nm ஒளி அழிய அது எவ்வளவு தடிமனாக இருக்க வேண்டும்? (மிக மெல்லிய அடுக்கு)","s7a":"இரு எதிரொளிப்புகளும் திரும்புகின்றன; எனவே 2nt = λ ÷ 2 எனில் இரு கதிர்களும் அழிகின்றன","c.film":"மெல்லிய படலம்","c.refl":"λ (nm) க்கு எதிராக எதிரொளித்த ஒளி","c.mid":"பகுதி ஒளிர்வு",
  "name":"குறுக்கீட்டு விளைவு, யங் இரட்டைப் பிளவு",
  "fsub":"பட்டை அகலம் β = λD ÷ d (λ = அலைநீளம், D = பிளவிலிருந்து திரை தொலைவு, d = இரு பிளவுகளுக்கு இடையிலான தொலைவு)",
  "idea":"இரண்டு குறுகிய பிளவுகளிலிருந்து வரும் ஒளி விரிந்து ஒன்றோடொன்று சேர்கிறது. அலைகள் ஒரே கட்டத்தில் சேரும் இடத்தில் கூடுகின்றன (ஒளிர்வு); அரை அலை வேறுபாட்டில் சேரும் இடத்தில் அழிகின்றன (இருள்). இதனால் சம இடைவெளியில் ஒளிர், இருள் பட்டைகள் தோன்றுகின்றன.",
  "p.lam":"அலைநீளம் λ","p.D":"பிளவிலிருந்து திரை D","p.d":"பிளவு இடைவெளி d",
  "ex.laser":"🔴 சிவப்பு லேசர் இரட்டைப் பிளவு (பள்ளி ஆய்வகம்)","ex.museum":"🟢 அறிவியல் அருங்காட்சியகத்தில் பச்சை லேசர்","ex.lamp":"🟡 கண்ணாடித் தகடு வழியே சோடியம் விளக்கு (வீடு)","ex.factory":"🔵 லேசரால் வெட்டிய பிளவின் சோதனை (தொழிற்சாலை)",
  "v.lam":"அலைநீளம்","v.D":"பிளவிலிருந்து திரை","v.d":"பிளவுகளுக்கு இடைவெளி","v.b":"பட்டை அகலம் β","v.per":"ஒரு செ.மீ.இல் ஒளிர் பட்டைகள்",
  "col.v":"ஊதா","col.b":"நீலம்","col.g":"பச்சை","col.y":"மஞ்சள்","col.o":"ஆரஞ்சு","col.r":"சிவப்பு",
  "t1":"{lam} nm ஒளி {d} mm இடைவெளியுள்ள இரண்டு பிளவுகள் வழியே செல்கிறது. {D} m தொலைவில் உள்ள திரையில் ஒளிர் பட்டைகள் {b} mm இடைவெளியில் உள்ளன.",
  "t2":"பாதை வேறுபாடு 0, λ, 2λ … ஆகும் இடத்தில் ஒளிர்வு; λ/2, 3λ/2 … ஆகும் இடத்தில் இருள். இங்கே 1 செ.மீ.இல் சுமார் {per} ஒளிர் பட்டைகள் உள்ளன.",
  "t3":"கேளுங்கள்: பிளவுகளை நெருக்கமாக்கினால் பட்டைகளுக்கு என்ன ஆகும்? (விரியும்: d குறைந்தால் β அதிகரிக்கும்.)",
  "t4.laser":"கண் பாதுகாப்பு: லேசர் சுட்டி கண்ணைப் பாதிக்கலாம். கற்றைக்குள் ஒருபோதும் பார்க்காதீர்கள், யார் மீதும் காட்டாதீர்கள்; பிளவுகள், திரை மீது மட்டும் வையுங்கள்.",
  "t4.museum":"பச்சை ஒளியின் அலைநீளம் சிவப்பை விடக் குறைவு, எனவே அதன் பட்டைகள் நெருக்கமாக உள்ளன. பாதுகாப்பு: கற்றை அசையாமல் கண் மட்டத்துக்குக் கீழே இருக்கும், யாரும் அதற்குள் பார்ப்பதில்லை.",
  "t4.lamp":"சோப்புக் குமிழ்களும் ஈரச் சாலையில் எண்ணெயும் இதே காரணத்தால் வண்ணமாகத் தெரிகின்றன: மெல்லிய படலத்தின் மேல், கீழ்ப் பரப்புகளில் எதிரொளிக்கும் ஒளி குறுக்கிடுகிறது.",
  "t4.factory":"சூத்திரத்தைத் திருப்பி பாகத்தை அளக்கலாம்: d = λD ÷ β. திரையில் β அளந்து, பிளவைத் தொடாமலேயே இடைவெளியைச் சோதிக்கலாம்.",
  "q1":"பலகையில்: {lam} nm ஒளி, பிளவுகள் {d} mm இடைவெளி, திரை {D} m தொலைவு. பட்டை அகலம் என்ன?",
  "q2":"{lam} nm ஒளி {d} mm இடைவெளியுள்ள இரு பிளவுகள் மீது விழுகிறது. திரை {D} m தொலைவில் உள்ளது. பட்டை அகலம் காண்க.",
  "q3":"இரு பிளவுகள் {d} mm இடைவெளியில், திரை {D} m தொலைவில் உள்ளது. திரையில் பட்டைகள் {b} mm இடைவெளியில் உள்ளன. ஒளியின் அலைநீளம் என்ன?",
  "q4":"λ = {lam} nm, D = {D} m, d = {d} mm எனில், மைய ஒளிர் பட்டையிலிருந்து {m}ஆம் ஒளிர் பட்டை எவ்வளவு தொலைவில் உள்ளது?",
  "s3a":"சூத்திரத்தை மாற்றுக: λ = β d ÷ D",
  "c.slits":"இரு பிளவுகள்","c.screen":"திரை","c.zoom":"திரை, பெரிதாக்கியது","c.eye":"கற்றைக்குள் பார்க்காதீர்",
  "c.coh":"ஒரே மூலம்: ஓரியல்",
  "bright":"ஒளிர் பட்டை",
  "dark":"இருள் பட்டை",
  "t5":"ஓரியல் மூலங்கள்: இரு பிளவுகளும் ஒரே மூலத்தால் ஒளியூட்டப்படுகின்றன; எனவே இரு அலைகளுக்கும் ஒரே அதிர்வெண்ணும் மாறாத கட்ட வேறுபாடும் உள்ளன, அமைப்பு அசையாமல் நிற்கிறது. இரு தனி விளக்குகளின் கட்டம் வினாடிக்கு லட்சக்கணக்கான முறை தாறுமாறாக மாறுவதால் பட்டைகள் அழிகின்றன: நிலையான குறுக்கீடு இல்லை.",
  "t6":"ஆற்றல் பகிரப்படுகிறது மட்டுமே, உருவாவதும் அழிவதும் இல்லை: I = I₁ + I₂ + 2√(I₁I₂) cos φ. செறிவு I₀ உள்ள இரு சம அலைகளால் ஒளிர் பட்டைகளுக்கு 4I₀, இருள் பட்டைகளுக்கு 0; திரையில் சராசரி இன்னும் 2I₀.",
  "q5":"இரு ஓரியல் பிளவுகளிலிருந்து {lam} nm அலைநீள ஒளி திரையின் ஒரு புள்ளியை {x} nm பாதை வேறுபாட்டுடன் அடைகிறது. கட்ட வேறுபாடு காண்க. அந்தப் புள்ளி ஒளிர்வா, இருளா?",
  "s5b":"φ என்பது π இன் இரட்டை மடங்கு: அலைகள் ஒரே கட்டத்தில் வருவதால் புள்ளி ஒளிர்கிறது",
  "s5d":"φ என்பது π இன் ஒற்றை மடங்கு: முகடு அகட்டைச் சந்திப்பதால் புள்ளி இருள்",
  "q6":"செறிவுகள் I₀, {k}I₀ உள்ள இரு ஓரியல் அலைகள் மேற்பொருந்துகின்றன. பட்டைகளின் பெரும, சிறும செறிவுகளைக் காண்க."
 },
 kn:{
   "sw.f1":"{lam} nm ತರಂಗಾಂತರದ ಬೆಳಕು (ನ್ಯಾನೋಮೀಟರ್: ಮೀಟರ್‌ನ ನೂರು ಕೋಟಿಯಲ್ಲಿ ಒಂದು ಭಾಗ; {col} ಬೆಳಕು) {tf} nm ದಪ್ಪದ ಸಾಬೂನು ಪದರಕ್ಕೆ ಬೀಳುತ್ತದೆ. ಸಾಬೂನು ನೀರು ಬೆಳಕನ್ನು 1.33 ಪಟ್ಟು ನಿಧಾನಿಸುತ್ತದೆ.","sw.f2":"ಬೆಳಕು ತೆಳು ಪದರದ <b>ಮೇಲಿನ</b> ಮತ್ತು <b>ಕೆಳಗಿನ</b> ಎರಡೂ ಮೇಲ್ಮೈಗಳಿಂದ ಹಿಂದಿರುಗುತ್ತದೆ, ಎರಡು ಪ್ರತಿಫಲನಗಳು ಸೇರುತ್ತವೆ. ಹೆಜ್ಜೆ ಹೊಂದಿದರೆ ಆ ಬಣ್ಣ ಹೊಳೆಯುತ್ತದೆ; ಹೊಂದದಿದ್ದರೆ ಮಾಯವಾಗುತ್ತದೆ. ಅದಕ್ಕೇ ಗುಳ್ಳೆಗಳು ಬಣ್ಣಗಳಿಂದ ಮಿನುಗುತ್ತವೆ.","sw.f3":"ಕೆಳಗಿನ ಪ್ರತಿಫಲನ ಹೆಚ್ಚು ದೂರ ಸಾಗುತ್ತದೆ: 2 × 1.33 × {tf} {eq} {pd} nm, ಅಂದರೆ {k} ತರಂಗಾಂತರಗಳು. ಮೇಲಿನ ಪ್ರತಿಫಲನ ಅರ್ಧ ತರಂಗ ತಿರುಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಪೂರ್ಣ ಸಂಖ್ಯೆಯ ತರಂಗಾಂತರಗಳಾದರೆ ಅವು ರದ್ದಾಗುತ್ತವೆ, ಪೂರ್ಣ ಸಂಖ್ಯೆ + ಅರ್ಧವಾದರೆ ಹೊಳಪು.","sw.f4hi":"ಆದ್ದರಿಂದ {col} ಬೆಳಕು ಪೂರ್ಣ ಶಕ್ತಿಯ <b>{R}%</b> ನಲ್ಲಿ ಪ್ರತಿಫಲಿಸುತ್ತದೆ: ಪ್ರಕಾಶಮಾನ {col} ಹೊಳಪು.","sw.f4lo":"ಆದ್ದರಿಂದ {col} ಬೆಳಕು ಪೂರ್ಣ ಶಕ್ತಿಯ <b>{R}%</b> ನಲ್ಲಿ ಪ್ರತಿಫಲಿಸುತ್ತದೆ: ಆ ಬಣ್ಣ ಬಹುತೇಕ ಮಾಯವಾಗುತ್ತದೆ.","sw.f4":"ಆದ್ದರಿಂದ {col} ಬೆಳಕು ಪೂರ್ಣ ಶಕ್ತಿಯ <b>{R}%</b> ನಲ್ಲಿ ಪ್ರತಿಫಲಿಸುತ್ತದೆ.","sw.tryF":"ಪ್ರಯತ್ನಿಸಿ: ಪದರದ ದಪ್ಪ ಬದಲಿಸಿ, ಪ್ರತಿಫಲಿತ ಶಕ್ತಿ ಏರಿಳಿಯುವುದನ್ನು ನೋಡಿ.","sw.w.laser":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ, ಒಂದು ಲೇಸರ್","sw.w.laserC":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ, ಒಂದು ಕೆಂಪು ಲೇಸರ್","sw.w.museum":"ವಿಜ್ಞಾನ ವಸ್ತುಸಂಗ್ರಹಾಲಯದಲ್ಲಿ, ಒಂದು ಲೇಸರ್","sw.w.museumC":"ವಿಜ್ಞಾನ ವಸ್ತುಸಂಗ್ರಹಾಲಯದಲ್ಲಿ, ಒಂದು ಹಸಿರು ಲೇಸರ್","sw.w.lamp":"ಮನೆಯಲ್ಲಿ, ಒಂದು ದೀಪ","sw.w.lampC":"ಮನೆಯಲ್ಲಿ, ಒಂದು ಹಳದಿ ಸೋಡಿಯಂ ದೀಪ","sw.w.factory":"ಒಂದು ಕಾರ್ಖಾನೆಯಲ್ಲಿ, ಒಂದು ಲೇಸರ್","sw.w.factoryC":"ಒಂದು ಕಾರ್ಖಾನೆಯಲ್ಲಿ, ಒಂದು ನೀಲಿ ಲೇಸರ್","sw.w.other":"ಒಂದು ಬೆಳಕಿನ ಮೂಲ","sw.intro":"{what} {lam} nm ತರಂಗಾಂತರದ ಬೆಳಕನ್ನು (ನ್ಯಾನೋಮೀಟರ್: ಮೀಟರ್‌ನ ನೂರು ಕೋಟಿಯಲ್ಲಿ ಒಂದು ಭಾಗ; {col}) {d} mm ಅಂತರದ ಎರಡು ಸೀಳುಗಳ ಮೂಲಕ {D} m ದೂರದ ಪರದೆಯ ಮೇಲೆ ಬೀರುತ್ತದೆ.","sw.idea":"ಎರಡು ಸೀಳುಗಳಿಂದ ಬೆಳಕು ಹರಡಿ ಸೇರುತ್ತದೆ. ತರಂಗಗಳು <b>ಹೆಜ್ಜೆ ಹೊಂದಿಸಿ</b> ತಲುಪುವಲ್ಲಿ ಅವು ಕೂಡುತ್ತವೆ: ಪ್ರಕಾಶ. ಅರ್ಧ ತರಂಗ ಹಿಂದುಮುಂದಾಗಿ ತಲುಪುವಲ್ಲಿ ರದ್ದಾಗುತ್ತವೆ: ಕತ್ತಲು. ಫಲಿತಾಂಶ <b>ಪಟ್ಟಿಗಳು</b> ಎಂಬ ಸಮ ಗೆರೆಗಳು.","sw.gap":"ಪಟ್ಟಿ ಅಗಲ = ತರಂಗಾಂತರ × ಪರದೆಯ ದೂರ ÷ ಸೀಳುಗಳ ನಡುವಿನ ದೂರ = {lam} × {D} ÷ {d} ÷ 1,000 {eq} <b>{b} mm</b> (÷ 1,000 ಏಕಮಾನಗಳನ್ನು ಸರಿಪಡಿಸುತ್ತದೆ).","sw.per":"ಆದ್ದರಿಂದ 1 cm ನಲ್ಲಿ ಸುಮಾರು {per} ಪ್ರಕಾಶಮಾನ ಪಟ್ಟಿಗಳು ಹಿಡಿಸುತ್ತವೆ.","sw.factory":"ತಿರುಗಿಸಿ ನೋಡಿದರೆ, ಪಟ್ಟಿ ಅಗಲ ಅಳೆದು ಸೀಳುಗಳ ನಡುವಿನ ದೂರವನ್ನು ಮುಟ್ಟದೆ ಪರಿಶೀಲಿಸಬಹುದು.","sw.spread":"ಹತ್ತಿರದ ಸೀಳುಗಳು, ದೂರದ ಪರದೆ ಅಥವಾ ಹೆಚ್ಚು ಕೆಂಪು ಬೆಳಕು ಅವನ್ನು ಹರಡುತ್ತವೆ.","sw.safe":"ಲೇಸರ್ ಕಿರಣದೊಳಗೆ ಎಂದಿಗೂ ನೋಡಬೇಡಿ, ಯಾರ ಕಡೆಗೂ ಗುರಿಯಿಡಬೇಡಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಸೀಳುಗಳನ್ನು ಹತ್ತಿರ ತನ್ನಿ (ಚಿಕ್ಕ d), ಪಟ್ಟಿಗಳು ಹರಡುವುದನ್ನು ನೋಡಿ.",
  "p.tf":"ಪದರದ ದಪ್ಪ t","ex.soap":"🫧 ಅಡುಗೆಮನೆ ಸಿಂಕ್‌ನಲ್ಲಿ ಸಾಬೂನು ಪದರದ ಬಣ್ಣಗಳು","v.R":"ಪ್ರತಿಫಲಿತ ಬೆಳಕು","f1":"ತೆಳು ಪದರ: {t} nm ದಪ್ಪದ ಸಾಬೂನು ಪದರ (n = 1.33) ತನ್ನ ಮೇಲಿನ ಮತ್ತು ಕೆಳಗಿನ ಮೇಲ್ಮೈಗಳಿಂದ ಎರಡು ಕಿರಣಗಳನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ. ಅವುಗಳ ಪಥಾಂತರ 2nt = {pd} nm, ಅಂದರೆ {lam} nm ಬೆಳಕಿನ {k} ತರಂಗಾಂತರಗಳು. ಈ ಬಣ್ಣಕ್ಕೆ ಸಾಧ್ಯವಾದ ಪ್ರತಿಫಲನದ ಸುಮಾರು {R}% ಉಳಿಯುತ್ತದೆ.","f2":"ಮೇಲಿನ ಮೇಲ್ಮೈ (ಗಾಳಿ → ನೀರು) ಯಿಂದ ಪ್ರತಿಫಲಿಸಿದ ಕಿರಣ ಅರ್ಧ ತರಂಗ ತಿರುಗುತ್ತದೆ; ಕೆಳಗಿನದು ತಿರುಗದು. ಆದ್ದರಿಂದ 2nt = (m + ½)λ ಆದರೆ ಪ್ರಕಾಶಮಾನ, 2nt = mλ ಆದರೆ ಕತ್ತಲು. ಪ್ರತಿ ದಪ್ಪ ಬೇರೆ ಬಣ್ಣಗಳನ್ನು ಆರಿಸುತ್ತದೆ.","f3":"ಕೇಳಿ: ಒಡೆಯುವ ಸ್ವಲ್ಪ ಮೊದಲು ಸಾಬೂನು ಪದರ ಏಕೆ ಕಪ್ಪಾಗುತ್ತದೆ? (ಅದು ತರಂಗಾಂತರಕ್ಕಿಂತ ಬಹಳ ತೆಳುವಾಗುತ್ತದೆ: 2nt ≈ 0, ಅರ್ಧ ತರಂಗ ತಿರುವು ಮಾತ್ರ ಉಳಿದು ಎರಡೂ ಕಿರಣಗಳು ರದ್ದಾಗುತ್ತವೆ.)","t4.soap":"ಸಾಬೂನು ಗುಳ್ಳೆಗಳು, ಒದ್ದೆ ರಸ್ತೆಯ ಮೇಲಿನ ಎಣ್ಣೆ ಮತ್ತು ಕ್ಯಾಮೆರಾ ಮಸೂರಗಳ ನೀಲಿ-ನೇರಳೆ ಹೊಳಪು ಎಲ್ಲವೂ ತೆಳು ಪದರದ ವ್ಯತಿಕರಣ.","f4":"ಪ್ರತಿಫಲನ ನಿರೋಧಕ ಲೇಪನ: λ ÷ (4n) ದಪ್ಪದ ಪದರ (ಈ ಬಣ್ಣಕ್ಕೆ ಸುಮಾರು {t} nm ಮೆಗ್ನೀಸಿಯಂ ಫ್ಲೋರೈಡ್, n = 1.38) ಎರಡೂ ಪ್ರತಿಫಲನಗಳನ್ನು ರದ್ದು ಮಾಡುತ್ತದೆ, ಹೀಗಾಗಿ ಮಸೂರ ಅಥವಾ ಸೌರ ಕೋಶದೊಳಕ್ಕೆ ಹೆಚ್ಚು ಬೆಳಕು ಹೋಗುತ್ತದೆ.","q1f":"ಫಲಕದಲ್ಲಿ: ಸಾಬೂನು ಪದರ (n = 1.33) {t} nm ದಪ್ಪ, {lam} nm ಬೆಳಕಿನಿಂದ ಬೆಳಗಿದೆ. ಪಥಾಂತರ 2nt ಅನ್ನು ತರಂಗಾಂತರಗಳಲ್ಲಿ ಕಂಡುಹಿಡಿಯಿರಿ. ಪ್ರತಿಫಲನ ಪ್ರಕಾಶಮಾನವೇ ಕತ್ತಲೇ?","s1f":"ಒಂದು ಅರ್ಧ ತರಂಗ ತಿರುವು (ಮೇಲಿನ ಮೇಲ್ಮೈ): 2nt = (m + ½)λ ಆದರೆ ಪ್ರಕಾಶಮಾನ, 2nt = mλ ಆದರೆ ಕತ್ತಲು","q7":"ಒಂದು ಮಸೂರ ಲೇಪನದ ವಕ್ರೀಭವನ ಸೂಚ್ಯಂಕ {n}. ಪ್ರತಿಫಲಿತ {lam} nm ಬೆಳಕು ರದ್ದಾಗಲು ಅದು ಎಷ್ಟು ದಪ್ಪವಿರಬೇಕು? (ಅತಿ ತೆಳು ಪದರ)","s7a":"ಎರಡೂ ಪ್ರತಿಫಲನಗಳು ತಿರುಗುತ್ತವೆ, ಆದ್ದರಿಂದ 2nt = λ ÷ 2 ಆದಾಗ ಎರಡೂ ಕಿರಣಗಳು ರದ್ದಾಗುತ್ತವೆ","c.film":"ತೆಳು ಪದರ","c.refl":"λ (nm) ಗೆ ಪ್ರತಿಫಲಿತ ಬೆಳಕು","c.mid":"ಭಾಗಶಃ ಪ್ರಕಾಶ",
  "name":"ವ್ಯತಿಕರಣ ಮತ್ತು ಯಂಗ್‌ನ ದ್ವಿ-ಸೀಳು ಪ್ರಯೋಗ",
  "fsub":"ಪಟ್ಟಿ ಅಗಲ β = λD ÷ d (λ = ತರಂಗದೂರ, D = ಸೀಳುಗಳಿಂದ ಪರದೆಯ ದೂರ, d = ಎರಡು ಸೀಳುಗಳ ನಡುವಿನ ದೂರ)",
  "idea":"ಎರಡು ಕಿರಿದಾದ ಸೀಳುಗಳಿಂದ ಬರುವ ಬೆಳಕು ಹರಡಿ ಒಂದರ ಮೇಲೊಂದು ಸೇರುತ್ತದೆ. ತರಂಗಗಳು ಒಂದೇ ಹಂತದಲ್ಲಿ ತಲುಪಿದಲ್ಲಿ ಕೂಡುತ್ತವೆ (ದೀಪ್ತ); ಅರ್ಧ ತರಂಗದ ವ್ಯತ್ಯಾಸದಲ್ಲಿ ತಲುಪಿದಲ್ಲಿ ರದ್ದಾಗುತ್ತವೆ (ಅದೀಪ್ತ). ಹೀಗೆ ಸಮಾನ ಅಂತರದಲ್ಲಿ ದೀಪ್ತ, ಅದೀಪ್ತ ಪಟ್ಟಿಗಳು ಮೂಡುತ್ತವೆ.",
  "p.lam":"ತರಂಗದೂರ λ","p.D":"ಸೀಳಿನಿಂದ ಪರದೆ D","p.d":"ಸೀಳುಗಳ ಅಂತರ d",
  "ex.laser":"🔴 ಕೆಂಪು ಲೇಸರ್ ದ್ವಿ-ಸೀಳು (ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ)","ex.museum":"🟢 ವಿಜ್ಞಾನ ವಸ್ತುಸಂಗ್ರಹಾಲಯದಲ್ಲಿ ಹಸಿರು ಲೇಸರ್","ex.lamp":"🟡 ಗಾಜಿನ ಪಟ್ಟಿಯ ಮೂಲಕ ಸೋಡಿಯಂ ದೀಪ (ಮನೆ)","ex.factory":"🔵 ಲೇಸರ್‌ನಿಂದ ಕತ್ತರಿಸಿದ ಸೀಳಿನ ಪರೀಕ್ಷೆ (ಕಾರ್ಖಾನೆ)",
  "v.lam":"ತರಂಗದೂರ","v.D":"ಸೀಳಿನಿಂದ ಪರದೆ","v.d":"ಸೀಳುಗಳ ನಡುವಿನ ದೂರ","v.b":"ಪಟ್ಟಿ ಅಗಲ β","v.per":"ಒಂದು ಸೆಂ.ಮೀ.ನಲ್ಲಿ ದೀಪ್ತ ಪಟ್ಟಿಗಳು",
  "col.v":"ನೇರಳೆ","col.b":"ನೀಲಿ","col.g":"ಹಸಿರು","col.y":"ಹಳದಿ","col.o":"ಕಿತ್ತಳೆ","col.r":"ಕೆಂಪು",
  "t1":"{lam} nm ಬೆಳಕು {d} mm ಅಂತರದ ಎರಡು ಸೀಳುಗಳ ಮೂಲಕ ಹಾದುಹೋಗುತ್ತದೆ. {D} m ದೂರದ ಪರದೆಯ ಮೇಲೆ ದೀಪ್ತ ಪಟ್ಟಿಗಳು {b} mm ಅಂತರದಲ್ಲಿವೆ.",
  "t2":"ಪಥ ವ್ಯತ್ಯಾಸ 0, λ, 2λ … ಇರುವಲ್ಲಿ ದೀಪ್ತ; λ/2, 3λ/2 … ಇರುವಲ್ಲಿ ಅದೀಪ್ತ. ಇಲ್ಲಿ 1 ಸೆಂ.ಮೀ.ನಲ್ಲಿ ಸುಮಾರು {per} ದೀಪ್ತ ಪಟ್ಟಿಗಳಿವೆ.",
  "t3":"ಕೇಳಿ: ಸೀಳುಗಳನ್ನು ಹತ್ತಿರ ತಂದರೆ ಪಟ್ಟಿಗಳಿಗೆ ಏನಾಗುತ್ತದೆ? (ಹರಡುತ್ತವೆ: d ಕಡಿಮೆಯಾದರೆ β ಹೆಚ್ಚುತ್ತದೆ.)",
  "t4.laser":"ಕಣ್ಣಿನ ಸುರಕ್ಷತೆ: ಲೇಸರ್ ಪಾಯಿಂಟರ್ ಕಣ್ಣಿಗೆ ಹಾನಿ ಮಾಡಬಹುದು. ಕಿರಣದೊಳಗೆ ಎಂದಿಗೂ ನೋಡಬೇಡಿ, ಯಾರತ್ತಲೂ ತೋರಿಸಬೇಡಿ; ಸೀಳುಗಳು ಮತ್ತು ಪರದೆಯತ್ತ ಮಾತ್ರ ಇಡಿ.",
  "t4.museum":"ಹಸಿರು ಬೆಳಕಿನ ತರಂಗದೂರ ಕೆಂಪಿಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಅದರ ಪಟ್ಟಿಗಳು ಹತ್ತಿರವಿರುತ್ತವೆ. ಸುರಕ್ಷತೆ: ಕಿರಣ ಸ್ಥಿರವಾಗಿ ಕಣ್ಣಿನ ಮಟ್ಟಕ್ಕಿಂತ ಕೆಳಗಿರುತ್ತದೆ, ಯಾರೂ ಅದರೊಳಗೆ ನೋಡುವುದಿಲ್ಲ.",
  "t4.lamp":"ಸೋಪಿನ ಗುಳ್ಳೆಗಳು ಮತ್ತು ಒದ್ದೆ ರಸ್ತೆಯ ಮೇಲಿನ ಎಣ್ಣೆ ಇದೇ ಕಾರಣದಿಂದ ಬಣ್ಣಬಣ್ಣವಾಗಿ ಕಾಣುತ್ತವೆ: ತೆಳು ಪದರದ ಮೇಲಿನ ಮತ್ತು ಕೆಳಗಿನ ಮೇಲ್ಮೈಗಳಿಂದ ಪ್ರತಿಫಲಿಸಿದ ಬೆಳಕು ವ್ಯತಿಕರಣಗೊಳ್ಳುತ್ತದೆ.",
  "t4.factory":"ಸೂತ್ರವನ್ನು ತಿರುಗಿಸಿ ಭಾಗವನ್ನು ಅಳೆಯಬಹುದು: d = λD ÷ β. ಪರದೆಯ ಮೇಲೆ β ಅಳೆದು, ಸೀಳನ್ನು ಮುಟ್ಟದೆಯೇ ಅಂತರವನ್ನು ಪರೀಕ್ಷಿಸಬಹುದು.",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {lam} nm ಬೆಳಕು, ಸೀಳುಗಳ ಅಂತರ {d} mm, ಪರದೆ {D} m ದೂರ. ಪಟ್ಟಿ ಅಗಲ ಎಷ್ಟು?",
  "q2":"{lam} nm ಬೆಳಕು {d} mm ಅಂತರದ ಎರಡು ಸೀಳುಗಳ ಮೇಲೆ ಬೀಳುತ್ತದೆ. ಪರದೆ {D} m ದೂರದಲ್ಲಿದೆ. ಪಟ್ಟಿ ಅಗಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಎರಡು ಸೀಳುಗಳ ಅಂತರ {d} mm, ಪರದೆ {D} m ದೂರದಲ್ಲಿದೆ. ಪರದೆಯ ಮೇಲೆ ಪಟ್ಟಿಗಳು {b} mm ಅಂತರದಲ್ಲಿವೆ. ಬೆಳಕಿನ ತರಂಗದೂರ ಎಷ್ಟು?",
  "q4":"λ = {lam} nm, D = {D} m, d = {d} mm ಆದರೆ, ಮಧ್ಯದ ದೀಪ್ತ ಪಟ್ಟಿಯಿಂದ {m}ನೇ ದೀಪ್ತ ಪಟ್ಟಿ ಎಷ್ಟು ದೂರದಲ್ಲಿದೆ?",
  "s3a":"ಸೂತ್ರವನ್ನು ಬದಲಿಸಿ: λ = β d ÷ D",
  "c.slits":"ಎರಡು ಸೀಳುಗಳು","c.screen":"ಪರದೆ","c.zoom":"ಪರದೆ, ದೊಡ್ಡದಾಗಿ","c.eye":"ಕಿರಣದೊಳಗೆ ನೋಡಬೇಡಿ",
  "c.coh":"ಒಂದೇ ಆಕರ: ಸುಸಂಬದ್ಧ",
  "bright":"ಪ್ರಕಾಶಮಾನ ಪಟ್ಟಿ",
  "dark":"ಕಪ್ಪು ಪಟ್ಟಿ",
  "t5":"ಸುಸಂಬದ್ಧ ಆಕರಗಳು: ಎರಡೂ ಸೀಳುಗಳಿಗೆ ಒಂದೇ ಆಕರದಿಂದ ಬೆಳಕು ಬರುತ್ತದೆ; ಆದ್ದರಿಂದ ಎರಡು ತರಂಗಗಳಿಗೆ ಒಂದೇ ಆವೃತ್ತಿ ಮತ್ತು ಸ್ಥಿರ ಹಂತ ವ್ಯತ್ಯಾಸ, ಮಾದರಿ ಅಲುಗಾಡುವುದಿಲ್ಲ. ಎರಡು ಬೇರೆ ಬಲ್ಬುಗಳ ಹಂತ ಸೆಕೆಂಡಿಗೆ ಲಕ್ಷಾಂತರ ಬಾರಿ ಯಾದೃಚ್ಛಿಕವಾಗಿ ಬದಲಾಗುವುದರಿಂದ ಪಟ್ಟಿಗಳು ಅಳಿಸಿಹೋಗುತ್ತವೆ: ಸ್ಥಿರ ವ್ಯತಿಕರಣ ಇಲ್ಲ.",
  "t6":"ಶಕ್ತಿ ಹಂಚಿಕೆಯಾಗುತ್ತದೆ ಮಾತ್ರ, ಸೃಷ್ಟಿಯೂ ನಾಶವೂ ಇಲ್ಲ: I = I₁ + I₂ + 2√(I₁I₂) cos φ. ತೀವ್ರತೆ I₀ ಇರುವ ಎರಡು ಸಮ ತರಂಗಗಳಿಂದ ಪ್ರಕಾಶಮಾನ ಪಟ್ಟಿಗಳಿಗೆ 4I₀, ಕಪ್ಪು ಪಟ್ಟಿಗಳಿಗೆ 0; ಪರದೆಯ ಮೇಲಿನ ಸರಾಸರಿ ಇನ್ನೂ 2I₀.",
  "q5":"ಎರಡು ಸುಸಂಬದ್ಧ ಸೀಳುಗಳಿಂದ {lam} nm ತರಂಗದೂರದ ಬೆಳಕು ಪರದೆಯ ಒಂದು ಬಿಂದುವನ್ನು {x} nm ಪಥ ವ್ಯತ್ಯಾಸದೊಂದಿಗೆ ತಲುಪುತ್ತದೆ. ಹಂತ ವ್ಯತ್ಯಾಸ ಕಂಡುಹಿಡಿಯಿರಿ. ಆ ಬಿಂದು ಪ್ರಕಾಶಮಾನವೇ, ಕಪ್ಪೇ?",
  "s5b":"φ ಎಂಬುದು π ಯ ಸಮ ಗುಣಕ: ತರಂಗಗಳು ಒಂದೇ ಹಂತದಲ್ಲಿ ಬರುತ್ತವೆ, ಆದ್ದರಿಂದ ಬಿಂದು ಪ್ರಕಾಶಮಾನ",
  "s5d":"φ ಎಂಬುದು π ಯ ಬೆಸ ಗುಣಕ: ಶೃಂಗ ತಗ್ಗನ್ನು ಸಂಧಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಿಂದು ಕಪ್ಪು",
  "q6":"ತೀವ್ರತೆಗಳು I₀ ಮತ್ತು {k}I₀ ಇರುವ ಎರಡು ಸುಸಂಬದ್ಧ ತರಂಗಗಳು ಅಧ್ಯಾರೋಪಿಸುತ್ತವೆ. ಪಟ್ಟಿಗಳ ಗರಿಷ್ಠ ಮತ್ತು ಕನಿಷ್ಠ ತೀವ್ರತೆ ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
kw:{
  en:{law:["coherent source","sustained interference","interference","double slit","double-slit","young's","fringe","path difference","soap film","soap bubble","oil film","thin film","constructive","destructive"],
    ex:{soap:["soap film", "soap bubble", "thin film", "oil film", "lens coating"],laser:["red laser","laser pointer","school lab","laboratory"],museum:["science museum","museum","science fair","exhibition","green laser"],lamp:["sodium","street lamp","glass slide","at home"],factory:["factory","workshop","quality check","laser-cut","blue led"]},
    param:{lam:["wavelength"],D:["distance","screen"],d:["gap","separation","spacing"]},ib:["interference","double slit","young's","fringe"]},
  es:{law:["fuentes coherentes","fuente coherente","interferencia","doble rendija","franja","diferencia de camino","pompa de jabón","película fina","mancha de aceite"],
    ex:{soap:["película de jabón", "pompa de jabón", "película delgada"],laser:["láser rojo","puntero láser","laboratorio escolar","laboratorio"],museum:["museo de ciencias","museo","feria de ciencias","exposición","láser verde"],lamp:["sodio","farola","portaobjetos","en casa"],factory:["fábrica","taller","control de calidad","cortada con láser","led azul"]},
    ib:["interferencia","doble rendija","franja"]},
  hi:{law:["कलासंबद्ध","व्यतिकरण","द्वि-झिरी","दो झिरि","यंग","फ्रिंज","पथांतर","साबुन के बुलबुल","पतली परत"],
    ex:{soap:["साबुन की", "पतली फ़िल्म", "बुलबुले"],laser:["लाल लेज़र","लेज़र पॉइंटर","स्कूल प्रयोगशाला","प्रयोगशाला"],museum:["संग्रहालय","विज्ञान मेला","प्रदर्शनी","हरा लेज़र"],lamp:["सोडियम","लैंप","काँच की स्लाइड","घर पर"],factory:["कारखान","फ़ैक्टरी","गुणवत्ता","नीली एलईडी"]},
    param:{lam:["तरंगदैर्ध्य"],D:["पर्दे की दूरी"],d:["झिरी अंतराल"]},ib:["व्यतिकरण","द्वि-झिरी","यंग","फ्रिंज"]},
  te:{law:["సంబద్ధ జనక","వ్యతికరణ","ద్వి-చీలిక","రెండు చీలిక","యంగ్","పట్టీ వెడల్పు","పథ భేద","సబ్బు బుడగ","సన్నని పొర"],
    ex:{soap:["సబ్బు", "పలుచని పొర", "బుడగ"],laser:["ఎరుపు లేజర్","లేజర్ పాయింటర్","పాఠశాల ప్రయోగశాల","ప్రయోగశాల"],museum:["మ్యూజియం","సైన్స్ ఫెయిర్","ప్రదర్శన","ఆకుపచ్చ లేజర్"],lamp:["సోడియం","దీపం","గాజు పలక","ఇంట్లో"],factory:["కర్మాగార","ఫ్యాక్టరీ","నాణ్యత","నీలి కాంతి"]},
    param:{lam:["తరంగదైర్ఘ్య"],D:["తెర దూర"],d:["చీలికల మధ్య"]},ib:["వ్యతికరణ","ద్వి-చీలిక","యంగ్","పట్టీ వెడల్పు"]},
  ta:{law:["ஓரியல் மூல","குறுக்கீட்டு","இரட்டைப் பிளவு","இரட்டை பிளவு","யங் இரட்டை","பட்டை அகல","பாதை வேறுபாடு","சோப்புக் குமிழ்","மெல்லிய படல"],
    ex:{soap:["சோப்பு", "மெல்லிய படல", "குமிழி"],laser:["சிவப்பு லேசர்","லேசர் சுட்டி","பள்ளி ஆய்வக","ஆய்வக"],museum:["அருங்காட்சியக","அறிவியல் கண்காட்சி","கண்காட்சி","பச்சை லேசர்"],lamp:["சோடியம்","விளக்கு","கண்ணாடித் தகடு","வீட்டில்"],factory:["தொழிற்சாலை","பணிமனை","தரச் சோதனை","நீல ஒளி"]},
    param:{lam:["அலைநீள"],D:["திரை தொலைவு"],d:["பிளவு இடைவெளி"]},ib:["குறுக்கீட்டு","இரட்டைப் பிளவு","யங் இரட்டை","பட்டை அகல"]},
  kn:{law:["ಸುಸಂಬದ್ಧ ಆಕರ","ವ್ಯತಿಕರಣ","ದ್ವಿ-ಸೀಳು","ಎರಡು ಸೀಳು","ಯಂಗ್","ಪಟ್ಟಿ ಅಗಲ","ಪಥ ವ್ಯತ್ಯಾಸ","ಸೋಪಿನ ಗುಳ್ಳೆ","ತೆಳು ಪದರ"],
    ex:{soap:["ಸಾಬೂನು", "ತೆಳು ಪದರ", "ಗುಳ್ಳೆ"],laser:["ಕೆಂಪು ಲೇಸರ್","ಲೇಸರ್ ಪಾಯಿಂಟರ್","ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ","ಪ್ರಯೋಗಾಲಯ"],museum:["ವಸ್ತುಸಂಗ್ರಹಾಲಯ","ವಿಜ್ಞಾನ ಮೇಳ","ಪ್ರದರ್ಶನ","ಹಸಿರು ಲೇಸರ್"],lamp:["ಸೋಡಿಯಂ","ದೀಪ","ಗಾಜಿನ ಪಟ್ಟಿ","ಮನೆಯಲ್ಲಿ"],factory:["ಕಾರ್ಖಾನೆ","ಫ್ಯಾಕ್ಟರಿ","ಗುಣಮಟ್ಟ","ನೀಲಿ ಬೆಳಕು"]},
    param:{lam:["ತರಂಗದೂರ"],D:["ಪರದೆಯ ದೂರ"],d:["ಸೀಳುಗಳ ಅಂತರ"]},ib:["ವ್ಯತಿಕರಣ","ದ್ವಿ-ಸೀಳು","ಯಂಗ್","ಪಟ್ಟಿ ಅಗಲ"]}
}
});
})(window.TB);
