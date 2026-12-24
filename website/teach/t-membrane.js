// Membrane Structure & Transport (fluid mosaic, diffusion, osmosis, facilitated and active transport, vesicles, endosymbiosis) — STEM Arcade
// Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages.
// How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='membrane', tx=TB.tr(ID);
const MODES=['⇢ O₂','💧 H₂O','🚪 C₆H₁₂O₆','⚙️ K⁺','🫧','🦠'], MK=['diff','osmo','fac','act','ves','endo'];
const KM=5, VMAX=1000, CYC=100, VA=4*Math.PI*0.05*0.05;   // carrier Km (mM), molecules per carrier per second at saturation, pump cycles per second, vesicle area (µm², 100 nm across)
function calc(p){ const m=Math.max(0,MODES.indexOf(p.m)), co=clamp(+p.co||0,0,500), ci=clamp(+p.ci||0,0,500), n=clamp(Math.round(+p.n||1),1,100), dc=co-ci, ad=Math.abs(dc);
  const dir=dc>0?'in':dc<0?'out':'none';
  const fac=n*VMAX*ad/(KM+ad);
  const vol=clamp(co>0?ci/co:1.8,0.4,1.8), ton=Math.abs(dc)<1e-9?'iso':co>ci?'hyper':'hypo', wdir=co>ci?'out':co<ci?'in':'none';
  const atp=n*CYC, kin=2*atp, naout=3*atp, against=ci>=co;
  return {m,mode:MK[m],co,ci,n,dc,ad,dir,fac,vol,ton,wdir,atp,kin,naout,against,area:n*VA}; }
TB.topic({
id:ID, subj:'bio', ord:70, short:"passive ↓ gradient · active ↑ (ATP)",
hint:[],
route:[{re:'facilitated diffusion|active transport|membrane transport|channel protein|carrier protein|sodium[- ]potassium pump|na\\+?/k\\+? pump|endocytosis|exocytosis|phagocytosis|pinocytosis|endosymbio|phospholipid bilayer|aquaporin|transporte activo|difusi[oó]n facilitada|endocitosis|exocitosis|fagocitosis|endosimbio|bicapa', s:12},{kw:'mbx', s:10}],
formula:'passive: high → low (no ATP) &nbsp;·&nbsp; active: low → high (ATP) &nbsp;·&nbsp; rate ∝ area × Δc',
params:{ m:{l:'p.m',choice:MODES}, co:{l:'p.co',u:'mM',min:0,max:500,step:0.01}, ci:{l:'p.ci',u:'mM',min:0,max:500,step:0.01}, n:{l:'p.n',u:'',min:1,max:100,step:1} },
examples:[
  {id:'rbc',set:{m:MODES[0],co:0.13,ci:0.05,n:10}},
  {id:'sport',set:{m:MODES[2],co:5,ci:1,n:20}},
  {id:'roots',set:{m:MODES[3],co:1,ci:100,n:30}},
  {id:'wbc',set:{m:MODES[4],co:10,ci:10,n:5}},
  {id:'origin',set:{m:MODES[5],co:10,ci:10,n:20}},
  {id:'drip',set:{m:MODES[1],co:150,ci:300,n:10}}
],
calc,
vals(p,r,ex){ const v=[[tx('p.m'),tx('mode.'+r.mode)],[tx('p.co'),fmt(r.co)+' mM'],[tx('p.ci'),fmt(r.ci)+' mM']];
  if(r.mode==='diff') v.push([tx('v.dir'),tx('dir.'+r.dir)],[tx('v.atp'),tx('no')]);
  else if(r.mode==='osmo') v.push([tx('v.ton'),tx('ton.'+r.ton)],[tx('v.water'),tx('dir.'+r.wdir)],[tx('v.vol'),fmt(r.vol*100,0)+' %']);
  else if(r.mode==='fac') v.push([tx('p.n'),String(r.n)],[tx('v.rate'),fmt(r.fac,0)+' /s'],[tx('v.atp'),tx('no')]);
  else if(r.mode==='act') v.push([tx('p.n'),String(r.n)],[tx('v.atps'),fmt(r.atp,0)+' /s'],['K⁺ ↓',fmt(r.kin,0)+' /s'],['Na⁺ ↑',fmt(r.naout,0)+' /s']);
  else if(r.mode==='ves') v.push([tx('v.nves'),String(r.n)],[tx('v.area'),fmt(r.area,3)+' µm²']);
  else v.push([tx('v.nmito'),String(r.n)]);
  return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], co=fmt(r.co), ci=fmt(r.ci), m=r.mode, S=(k,v)=>tx('sw.'+k,v), id=['rbc','sport','roots','wbc','origin','drip'].includes(ex.id)?ex.id:'rbc';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); views, directions and tonicity come from the topic's mode.* / dir.* / ton.* keys.
  out.push(S('ex_'+id)+' '+S('view',{v:tx('mode.'+m)}));
  out.push(S('idea'));
  if(m==='diff'||m==='fac'){ out.push(S('conc',{co,ci})+' '+(r.dir==='none'?S('eq'):S('move',{d:tx('dir.'+r.dir)})));
    out.push(m==='diff'?S('slip'):S('doors',{n:r.n,f:fmt(r.fac,0)})); }
  else if(m==='osmo'){ out.push(S('osmo',{co,ci}));
    out.push(r.ton==='iso'?S('iso'):S(r.ton==='hyper'?'hyper':'hypo',{t:tx('ton.'+r.ton),d:tx('dir.'+r.wdir),v:fmt(r.vol*100,0)})+(ex.id==='drip'?' '+S('drip'):'')); }
  else if(m==='act'){ out.push(S('pump',{co,ci}));
    out.push(S('atp',{n:r.n,a:fmt(r.atp,0),na:fmt(r.naout,0),k:fmt(r.kin,0)})); }
  else if(m==='ves'){ out.push(S('ves'));
    out.push(S('area',{n:r.n,a:fmt(r.area,3)})); }
  else { out.push(S('endo'));
    out.push(S('mito',{n:r.n})); }
  out.push(S('try_'+(['diff','fac','osmo','act','ves','endo'].includes(m)?m:'diff')));
  return out; },
talk(p,r,ex){ const a={co:fmt(r.co),ci:fmt(r.ci),n:r.n,dir:tx('dir.'+r.dir),ton:tx('ton.'+r.ton),w:tx('dir.'+r.wdir),vol:fmt(r.vol*100,0),rate:fmt(r.fac,0),atp:fmt(r.atp,0),k:fmt(r.kin,0),na:fmt(r.naout,0),area:fmt(r.area,3)};
  const m=r.mode, first=m==='act'?tx(r.against?'act1':'act1b',a):m==='osmo'?tx('osmo1.'+r.ton,a):tx(m+'1',a);
  return [first,tx(m+'2',a),tx(m+'3'),tx('fm'),tx('x.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const m=r.mode, loop=t>=999?0.6:(t%4)/4;
  c.fillStyle=THEME.panel; rr(c,16,16,600,420,14); c.fill(); rr(c,632,16,312,420,14); c.fill();
  // right panel: gradient bars and energy
  const bar=(x,v,col,txt)=>{ const h=clamp(v/Math.max(r.co,r.ci,1e-9),0,1)*200; c.fillStyle=col; c.fillRect(x,300-h,56,h); label(c,txt,x+28,322,THEME.ink,13); label(c,fmt(v)+' mM',x+28,300-h-16,THEME.ink,13); };
  if(m!=='endo'&&m!=='ves'){ bar(668,r.co,THEME.vel,tx('c.out')); bar(780,r.ci,THEME.gold,tx('c.in'));
    const d=m==='osmo'?r.wdir:m==='act'?'in':r.dir; label(c,(m==='osmo'?'H₂O ':'')+tx('dir.'+d),788,360,m==='act'&&r.against?THEME.force:THEME.good,14);
    label(c,m==='act'?'⚡ ATP → AD⁠P + Pᵢ':tx('c.noatp'),788,400,m==='act'?THEME.gold:THEME.muted,14); }
  else { const items=m==='ves'?['c.endo','c.exo','c.phago']:['c.dbl','c.dna','c.ribo','c.fis']; items.forEach((k,i)=>label(c,'✔ '+tx(k),788,90+i*60,THEME.ink,14)); }
  label(c,tx('mode.'+m),788,36,THEME.gold,15);
  if(m==='ves'){
    // a cell: endocytosis on the left, exocytosis on the right
    c.fillStyle='rgba(255,183,77,0.18)'; c.beginPath(); c.ellipse(316,236,250,160,0,0,7); c.fill(); c.strokeStyle='#ffb74d'; c.lineWidth=6; c.stroke();
    c.fillStyle='#7e57c2'; c.beginPath(); c.arc(316,236,44,0,7); c.fill();
    const k=loop, bx=66+k*120; c.fillStyle='#8bc34a'; c.beginPath(); c.arc(bx,236,16,0,7); c.fill(); c.strokeStyle='#ffb74d'; c.lineWidth=4; c.beginPath(); c.arc(bx,236,24,0,7*Math.min(1,k*1.5)); c.stroke();
    for(let i=0;i<Math.min(r.n,12);i++){ const q=((t*0.3+i/12)%1), a=-1.2+i*0.2; const x=316+Math.cos(a)*(60+q*180), y=236+Math.sin(a)*(40+q*110); c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); c.strokeStyle='#ffb74d'; c.lineWidth=2; c.stroke(); }
    label(c,tx('c.endo'),130,110,THEME.ink,14); label(c,tx('c.exo'),500,110,THEME.ink,14); label(c,r.n+' × 0.031 µm² = '+fmt(r.area,3)+' µm²',316,410,THEME.gold,15);
  } else if(m==='endo'){
    // ancient host cell engulfs an aerobic bacterium → mitochondrion with two membranes
    const s=clamp(loop*1.6,0,1); c.fillStyle='rgba(255,183,77,0.15)'; c.beginPath(); c.ellipse(300,230,240,170,0,0,7); c.fill(); c.strokeStyle='#ffb74d'; c.lineWidth=5; c.stroke();
    c.fillStyle='#7e57c2'; c.beginPath(); c.arc(220,220,40,0,7); c.fill();
    const N=Math.min(r.n,24); for(let i=0;i<N;i++){ const a=i*2.4+t*0.2, rr2=90+(i%4)*26, x=330+Math.cos(a)*rr2*0.9, y=240+Math.sin(a)*rr2*0.45;
      c.fillStyle='#ef6c00'; c.beginPath(); c.ellipse(x,y,16,9,a,0,7); c.fill(); c.strokeStyle='#ffcc80'; c.lineWidth=2; c.beginPath(); c.ellipse(x,y,11,5,a,0,7); c.stroke(); }
    const bx=560-s*120; c.fillStyle='#ef6c00'; c.beginPath(); c.ellipse(bx,120,22,12,0,0,7); c.fill(); c.strokeStyle='#ffcc80'; c.lineWidth=2; c.beginPath(); c.arc(bx,120,6,0,7); c.stroke();
    label(c,tx('c.bact'),540,70,THEME.ink,13); label(c,tx('c.mito',{n:r.n}),300,410,THEME.gold,15);
  } else {
    // membrane cross-section: outside above, cytoplasm below
    const my=226; c.fillStyle='rgba(79,195,247,0.10)'; c.fillRect(24,24,584,my-50); c.fillStyle='rgba(255,213,79,0.10)'; c.fillRect(24,my+44,584,382-my);
    label(c,tx('c.out'),80,44,THEME.vel,14); label(c,tx('c.in'),80,414,THEME.gold,14);
    for(let x=30;x<606;x+=16){ [my-24,my+24].forEach((y,j)=>{ c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(x,y,7,0,7); c.fill(); c.strokeStyle='#ffd54f'; c.lineWidth=2; c.beginPath(); c.moveTo(x-2,y+(j?-7:7)); c.lineTo(x-2,my+(j?3:-3)); c.moveTo(x+2,y+(j?-7:7)); c.lineTo(x+2,my+(j?3:-3)); c.stroke(); }); }
    const prot=(x,col,w)=>{ c.fillStyle=col; rr(c,x-w/2,my-40,w,80,14); c.fill(); };
    const px=316; if(m==='fac'){ prot(px-18,'#66bb6a',26); prot(px+18,'#66bb6a',26); } else if(m==='act'){ prot(px,'#ab47bc',64); } else if(m==='osmo'){ prot(px-14,'#29b6f6',20); prot(px+14,'#29b6f6',20); }
    prot(140,'#8d6e63',40); c.fillStyle='#e57373'; c.beginPath(); c.moveTo(140,my-40); c.lineTo(132,my-62); c.lineTo(148,my-62); c.fill(); label(c,tx('c.glyco'),140,my-84,THEME.muted,12);
    c.fillStyle='#fff176'; c.beginPath(); c.ellipse(480,my,5,16,0,0,7); c.fill(); label(c,tx('c.chol'),480,my+64,THEME.muted,12); label(c,tx('c.phos'),560,my-64,THEME.muted,12);
    // particles: numbers on each side follow the concentrations
    const mx=Math.max(r.co,r.ci,1e-9), no=Math.round(14*r.co/mx), ni=Math.round(14*r.ci/mx), col=m==='osmo'?'#29b6f6':m==='act'?'#ab47bc':m==='fac'?'#66bb6a':'#ef5350';
    for(let i=0;i<no;i++){ c.fillStyle=col; c.beginPath(); c.arc(40+((i*83+t*20)%560),60+((i*47)%(my-100)),6,0,7); c.fill(); }
    for(let i=0;i<ni;i++){ c.fillStyle=col; c.beginPath(); c.arc(40+((i*71+t*16)%560),my+64+((i*43)%(330-my)),6,0,7); c.fill(); }
    // the moving one
    const goIn=m==='osmo'?r.wdir==='in':m==='act'?true:r.dir==='in', moving=m==='act'||(m==='osmo'?r.wdir!=='none':r.dir!=='none');
    if(moving){ const xx=m==='diff'?250:px, y0=goIn?my-90:my+90, y1=goIn?my+90:my-90, y=y0+(y1-y0)*loop; c.fillStyle=col; c.beginPath(); c.arc(xx,y,9,0,7); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=2; c.stroke();
      TB.arrow(c,xx+40,y0,xx+40,y1,THEME.good,null,4); }
    if(m==='act'){ const a=(t*2)%1; label(c,'ATP',px+62,my+70-a*20,THEME.gold,13); }
  }
  c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=THEME.ink; c.font='900 21px '+CF; c.textAlign='center'; c.textBaseline='middle';
  const sum=m==='fac'?tx('c.sfac',{n:r.n,rate:fmt(r.fac,0)}):m==='act'?tx('c.sact',{atp:fmt(r.atp,0),k:fmt(r.kin,0)}):m==='osmo'?tx('c.sosmo',{ton:tx('ton.'+r.ton),vol:fmt(r.vol*100,0)}):m==='diff'?tx('c.sdiff',{dir:tx('dir.'+r.dir)}):m==='ves'?tx('c.sves'):tx('c.sendo');
  c.fillText(sum,480,486,900);
},
problems(p,r,ex){ const m=r.mode, cur={from:true};
  if(m==='diff'){ cur.q=tx('q1diff',{co:fmt(r.co),ci:fmt(r.ci)}); cur.steps=['Δc = '+fmt(r.co)+' − '+fmt(r.ci)+' = '+fmt(r.dc)+' mM',tx('s1diff')]; cur.ans=tx('dir.'+r.dir)+'; '+tx('a1no'); }
  else if(m==='osmo'){ cur.q=tx('q1osmo',{co:fmt(r.co),ci:fmt(r.ci)}); cur.steps=[tx('s1osa'),tx('ton.'+r.ton)+': H₂O '+tx('dir.'+r.wdir),'V ≈ '+fmt(r.ci)+' ÷ '+fmt(r.co)+' → '+fmt(r.vol*100,0)+' %']; cur.ans=tx('ton.'+r.ton)+'; '+tx('ans.'+r.ton); }
  else if(m==='fac'){ cur.q=tx('q1fac',{n:r.n,co:fmt(r.co),ci:fmt(r.ci)}); cur.steps=['|Δc| = '+fmt(r.ad)+' mM','v = n × 1000 × |Δc| ÷ (5 + |Δc|) = '+r.n+' × 1000 × '+fmt(r.ad)+' ÷ '+fmt(5+r.ad)]; cur.ans=fmt(r.fac,0)+' /s'; }
  else if(m==='act'){ cur.q=tx('q1act',{n:r.n}); cur.steps=['ATP = '+r.n+' × 100 = '+fmt(r.atp,0)+' /s','K⁺ = 2 × '+fmt(r.atp,0)+' = '+fmt(r.kin,0)+' /s','Na⁺ = 3 × '+fmt(r.atp,0)+' = '+fmt(r.naout,0)+' /s']; cur.ans=tx('a1act',{atp:fmt(r.atp,0),k:fmt(r.kin,0),na:fmt(r.naout,0)}); }
  else if(m==='ves'){ cur.q=tx('q1ves',{n:r.n}); cur.steps=['A = 4πr² = 4π × (0.05 µm)² = 0.0314 µm²',r.n+' × 0.0314 = '+fmt(r.area,3)+' µm²']; cur.ans=fmt(r.area,3)+' µm²'; }
  else { cur.q=tx('q1endo',{n:r.n}); cur.steps=[tx('c.dbl'),tx('c.dna'),tx('c.ribo')+'; '+tx('c.fis')]; cur.ans=tx('a1endo'); }
  const sol=pick([150,300,450,600]), cell=300, t2=sol>cell?'hyper':sol<cell?'hypo':'iso';
  const q2={q:tx('q2',{s:sol}),steps:[tx('s2a',{s:sol}),tx('ton.'+t2)+': H₂O '+tx('dir.'+(sol>cell?'out':sol<cell?'in':'none'))],ans:tx('ans.'+t2)};
  const k3=pick(['diff','fac','act','ves']);
  const q3={q:tx('q3.'+k3),steps:[tx('s3a'),tx(k3+'2',{})],ans:tx('mode.'+k3)};
  const f4=pick([2,3,4]), a4=pick([2,0.5]);
  const q4={q:tx('q4',{f:f4,a:a4}),steps:['v ∝ A × Δc ÷ d','v × '+f4+' × '+a4+' = × '+fmt(f4*a4)],ans:'× '+fmt(f4*a4)};
  const q5={q:tx('q5'),steps:[tx('c.dbl'),tx('c.dna'),tx('c.ribo'),tx('c.fis')],ans:tx('a5')};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const KW=x.KW, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  const md=['diff','osmo','fac','act','ves','endo'].findIndex(k=>has(q,KW['m'+k])); if(md>=0&&MODES[md]!==x.p.m) setP('m',MODES[md],tx('p.m')+' = '+tx('mode.'+MK[md]));
  const rest=n=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
  const mm=nums.filter(n=>(!n.kind||(n.kind==='length'&&n.u==='mm'))&&/^(mm|mmol|mosm)/.test(rest(n)));
  mm.forEach((n,i)=>{ n.kind='used'; const win=rest(n).replace(/^(mmol|mosm|mm)/,'').split(/\d/)[0]; setP(has(win,KW.inside)?'ci':has(win,KW.outside)?'co':i===1?'ci':'co',n.v); });
  const cnt=nums.find(n=>!n.kind&&has(x.raw.slice(n.at).toLowerCase().slice(0,30),KW.units)); if(cnt){ cnt.kind='used'; setP('n',cnt.v); } },
tests:[
  ["en","oxygen crosses the phospholipid bilayer of a red blood cell by simple diffusion","rbc",{"m":"⇢ O₂"}],
  ["en","glucose enters a muscle cell by facilitated diffusion through 20 carrier proteins","sport",{"m":"🚪 C₆H₁₂O₆","n":20}],
  ["en","root hair cells take up potassium by active transport using ATP","roots",{"m":"⚙️ K⁺"}],
  ["en","white blood cell engulfs bacteria by phagocytosis (endocytosis)","wbc",{"m":"🫧"}],
  ["en","endosymbiotic theory: origin of mitochondria and chloroplasts","origin",{"m":"🦠"}],
  ["en","IV drip: red blood cells in a hypotonic solution through aquaporins, 150 mM outside and 300 mM inside","drip",{"m":"💧 H₂O","co":150,"ci":300}],
  ["es","la glucosa entra en una célula muscular por difusión facilitada","sport",{"m":"🚪 C₆H₁₂O₆"}],
  ["es","teoría endosimbiótica: origen de las mitocondrias","origin",{"m":"🦠"}],
  ["es","transporte activo de potasio en los pelos radicales","roots",{"m":"⚙️ K⁺"}],
  ["hi","सुगम विसरण से ग्लूकोज़ पेशी कोशिका में जाता है","sport",{"m":"🚪 C₆H₁₂O₆"}],
  ["hi","मूलरोम सक्रिय परिवहन से पोटैशियम लेते हैं","roots",{"m":"⚙️ K⁺"}],
  ["hi","अंतःसहजीविता सिद्धांत: माइटोकॉन्ड्रिया की उत्पत्ति","origin",{"m":"🦠"}],
  ["te","శ్వేత రక్తకణం భక్షక కణ చర్యతో బ్యాక్టీరియాను మింగుతుంది","wbc",{"m":"🫧"}],
  ["te","మూలకేశాలు క్రియాశీల రవాణాతో పొటాషియం తీసుకుంటాయి","roots",{"m":"⚙️ K⁺"}],
  ["ta","எளிதாக்கப்பட்ட பரவல் மூலம் குளுக்கோஸ் தசை செல்லுக்குள் நுழைகிறது","sport",{"m":"🚪 C₆H₁₂O₆"}],
  ["ta","அகக்கூட்டுயிர் கொள்கை: மைட்டோகாண்ட்ரியாவின் தோற்றம்","origin",{"m":"🦠"}],
  ["kn","ಬಿಳಿ ರಕ್ತಕಣ ಭಕ್ಷಕ ಕ್ರಿಯೆಯಿಂದ ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ನುಂಗುತ್ತದೆ","wbc",{"m":"🫧"}],
  ["kn","ಬೇರುರೋಮಗಳು ಸಕ್ರಿಯ ಸಾಗಣೆಯಿಂದ ಪೊಟ್ಯಾಸಿಯಂ ಹೀರುತ್ತವೆ","roots",{"m":"⚙️ K⁺"}],
  ["hi","केशिका से लाल रक्त कोशिका में ऑक्सीजन का सरल विसरण, फॉस्फोलिपिड द्विस्तर","rbc",{"m":"⇢ O₂"}],
  ["es","suero intravenoso: glóbulos rojos en una solución hipotónica, acuaporinas","drip",{"m":"💧 H₂O"}]
],
i18n:{
 en:{
   "sw.ex_rbc":"A red blood cell in the lungs picks up oxygen.","sw.ex_sport":"During sport, a muscle cell takes in glucose (sugar) for energy.","sw.ex_roots":"On a farm, root hair cells take in minerals from the soil.","sw.ex_wbc":"In a hospital patient, a white blood cell swallows bacteria.","sw.ex_origin":"Long ago in the ocean, a big cell swallowed a smaller one.","sw.ex_drip":"A patient gets an IV drip (liquid into a vein). What happens to the red blood cells?","sw.view":"View: <b>{v}</b>.","sw.idea":"The <b>cell membrane</b> is a thin, oily skin with proteins in it. Things spread by themselves from where they are crowded (high concentration) to where they are not. Moving the other way needs energy (<b>ATP</b>, the cell's energy packet).","sw.conc":"Outside: {co} mM; inside: {ci} mM (mM tells how crowded the particles are).","sw.eq":"They are equal, so there is <b>no net movement</b>.","sw.move":"So they move <b>{d}</b>, from more crowded to less, with no ATP.","sw.slip":"Small molecules like oxygen slip straight through the oily layer.","sw.doors":"Sugar and charged particles cannot slip through, so they use door proteins (carriers): {n} doors move about <b>{f}</b> molecules a second. When every door is busy, the speed stops rising.","sw.osmo":"Water moves toward the side with more dissolved particles (<b>osmosis</b>). Outside {co} mM, inside {ci} mM.","sw.iso":"Both sides are equal (isotonic), so water goes in and out equally: the cell keeps its shape.","sw.hyper":"The outside is more crowded ({t}), so water moves <b>{d}</b>: the cell shrinks to about <b>{v} %</b> of its size.","sw.hypo":"The outside is less crowded ({t}), so water moves <b>{d}</b>: the cell swells to about <b>{v} %</b> of its size.","sw.drip":"That is why IV drips match the blood; only doctors and nurses set them.","sw.pump":"<b>Pump</b> proteins push particles even from less crowded to more crowded (outside {co} mM, inside {ci} mM). This uses ATP.","sw.atp":"{n} pumps × 100 a second = <b>{a} ATP</b> a second. Each ATP sends 3 sodium out and brings 2 potassium in: {na} out and {k} in each second.","sw.ves":"Big things are too large for doors, so the membrane wraps them in a bubble (<b>vesicle</b>) to bring them in or send them out.","sw.area":"Each bubble uses about 0.031 µm² of membrane (µm: a millionth of a metre): {n} × 0.031 ≈ <b>{a} µm²</b>.","sw.endo":"Scientists think a big cell once swallowed a bacterium that did not get digested. It stayed and became the <b>mitochondrion</b>, the cell's power station (endosymbiosis).","sw.mito":"Here the cell has <b>{n}</b> mitochondria. Clues: they have their own DNA and split in two like bacteria.","sw.try_diff":"Try it: make the inside slider bigger than the outside one and watch the arrow turn to \"out of the cell\".","sw.try_fac":"Try it: raise the \"proteins\" slider and watch the rate go up.","sw.try_osmo":"Try it: move the outside slider above and below the inside one and watch the cell shrink and swell.","sw.try_act":"Try it: raise the \"proteins\" slider and watch the gold ATP label count faster.","sw.try_ves":"Try it: change the number of vesicles and watch the gold area label.","sw.try_endo":"Try it: change the \"type of transport\" choice to see the other ways things cross.",
  "short":"passive ↓ gradient · active ↑ (ATP)",
  "name":"Membrane Structure & Transport",
  "fsub":"fluid mosaic: a phospholipid bilayer with proteins, cholesterol and glycoproteins; passive transport goes down the gradient, active transport goes up it using ATP",
  "idea":"The cell membrane is a fluid mosaic: a bilayer of phospholipids (water-loving heads out, water-fearing tails in) with proteins floating in it. Small non-polar molecules such as O₂ slip straight through (simple diffusion); water moves by osmosis through aquaporins; ions and glucose need channel or carrier proteins (facilitated diffusion). All of these go from high to low concentration with no ATP. Pumps move substances against the gradient using ATP (active transport), and large particles enter or leave in vesicles (endocytosis, exocytosis). Mitochondria and chloroplasts probably began as bacteria taken in by an ancient cell (endosymbiosis).",
  "p.m":"type of transport","p.co":"concentration outside","p.ci":"concentration inside","p.n":"proteins / vesicles / mitochondria",
  "mode.diff":"simple diffusion","mode.osmo":"osmosis","mode.fac":"facilitated diffusion","mode.act":"active transport","mode.ves":"vesicles: endocytosis and exocytosis","mode.endo":"endosymbiosis",
  "ex.rbc":"🩸 O₂ into a red blood cell","ex.sport":"🏃 Glucose into a muscle cell (sport)","ex.roots":"🌱 Root hairs take up minerals (farm)","ex.wbc":"🦠 White blood cell eats bacteria (hospital)","ex.origin":"🌊 Origin of mitochondria (ancient ocean)","ex.drip":"💉 IV drip and red blood cells",
  "v.dir":"net movement","v.atp":"ATP needed?","v.ton":"outside solution is","v.water":"water moves","v.vol":"cell volume","v.rate":"molecules moved","v.atps":"ATP used","v.nves":"vesicles","v.area":"membrane added","v.nmito":"mitochondria",
  "no":"no","dir.in":"into the cell","dir.out":"out of the cell","dir.none":"no net movement",
  "ton.hyper":"hypertonic","ton.hypo":"hypotonic","ton.iso":"isotonic",
  "ans.hyper":"water leaves, the cell shrinks","ans.hypo":"water enters, an animal cell swells and may burst","ans.iso":"no net water movement",
  "diff1":"Outside {co} mM, inside {ci} mM: the molecules spread {dir}, from high to low concentration.",
  "diff2":"Simple diffusion: small non-polar molecules (O₂, CO₂) slip between the phospholipids. No protein and no ATP are needed.",
  "diff3":"Ask: why can O₂ cross the bilayer easily, but Na⁺ cannot? (The tails are non-polar; charged ions are repelled.)",
  "osmo1.hyper":"Outside {co} mM is more concentrated than inside {ci} mM (hypertonic): water leaves and the cell shrinks to about {vol} %.",
  "osmo1.hypo":"Outside {co} mM is less concentrated than inside {ci} mM (hypotonic): water enters and the cell swells to about {vol} %.",
  "osmo1.iso":"Outside and inside are both {co} mM (isotonic): water enters and leaves equally.",
  "osmo2":"Osmosis is the diffusion of water across a partially permeable membrane, through aquaporin channels, toward the side with more dissolved particles.",
  "osmo3":"Ask: why does a plant cell in pure water become firm (turgid) instead of bursting? (The cell wall pushes back.)",
  "fac1":"{n} carrier proteins move about {rate} molecules per second {dir}, still from high to low concentration.",
  "fac2":"Facilitated diffusion: ions and polar molecules such as glucose cross through channel or carrier proteins. No ATP is used, but the rate levels off when every carrier is busy.",
  "fac3":"Ask: doubling the concentration difference does not double the rate here. Why? (The carriers are saturated.)",
  "act1":"{n} pumps use {atp} ATP per second to move substances against the gradient, from {co} mM outside to {ci} mM inside.",
  "act1b":"{n} pumps use {atp} ATP per second; here the gradient already points inward, but pumps keep working to hold the inside concentration steady.",
  "act2":"Active transport: a pump protein uses ATP to move substances from low to high concentration. The sodium–potassium pump sends 3 Na⁺ out and brings 2 K⁺ in per ATP: here {na} Na⁺ and {k} K⁺ per second.",
  "act3":"Ask: what happens to active transport if a poison stops the mitochondria making ATP?",
  "ves1":"{n} vesicles fuse with the membrane, adding about {area} µm² of membrane.",
  "ves2":"Large particles and big molecules travel in vesicles: endocytosis brings them in (phagocytosis for solids, pinocytosis for liquids); exocytosis releases them, e.g. hormones and enzymes. This needs ATP.",
  "ves3":"Ask: why can't a bacterium simply diffuse into a white blood cell? (Far too large; it must be wrapped in membrane.)",
  "endo1":"This cell holds {n} mitochondria. Each has two membranes, its own circular DNA and small ribosomes, and divides by splitting in two.",
  "endo2":"Endosymbiosis: an ancient cell took in an aerobic bacterium (→ mitochondria) and later a photosynthetic one (→ chloroplasts). Inner membranes also split the cell into compartments, each with its own chemistry.",
  "endo3":"Ask: which features of a chloroplast look more like a bacterium than like the rest of a plant cell?",
  "fm":"Fluid mosaic model: phospholipids drift sideways, proteins float like icebergs, cholesterol keeps the membrane flexible, and glycoproteins act as identity tags.",
  "x.rbc":"In the lungs, O₂ diffuses from air spaces into red blood cells and CO₂ diffuses the other way: thin membranes and a large area keep it fast.",
  "x.sport":"During exercise, insulin and muscle contraction bring more glucose carriers (GLUT4) to the muscle cell membrane, so more glucose enters.",
  "x.roots":"Soil water holds far less K⁺ and nitrate than root cells, so root hairs pump them in with ATP. Waterlogged soil has little oxygen, so roots make less ATP.",
  "x.wbc":"Phagocytes engulf bacteria in a vesicle, then lysosomes fuse with it and digest them. This is general biology; for illness, see a doctor.",
  "x.origin":"About 1.5 to 2 billion years ago, early cells began to host bacteria inside them; mitochondria still keep a small DNA ring of their own.",
  "x.drip":"Hospital IV drips are made isotonic with blood (about 0.9 % salt) so red blood cells neither shrink nor burst. This is general science; medical choices are for doctors.",
  "c.out":"outside","c.in":"inside (cytoplasm)","c.noatp":"no ATP needed","c.glyco":"glycoprotein","c.chol":"cholesterol","c.phos":"phospholipid",
  "c.endo":"endocytosis","c.exo":"exocytosis","c.phago":"phagocytosis","c.dbl":"two membranes","c.dna":"own circular DNA","c.ribo":"small ribosomes like bacteria","c.fis":"divides by splitting in two",
  "c.bact":"aerobic bacterium","c.mito":"{n} mitochondria",
  "c.sdiff":"simple diffusion: {dir}, no ATP","c.sosmo":"outside is {ton}: cell volume ≈ {vol} %","c.sfac":"{n} carriers: {rate} molecules per second","c.sact":"{atp} ATP per second → {k} K⁺ in per second","c.sves":"bulk transport in vesicles (uses ATP)","c.sendo":"mitochondria and chloroplasts came from bacteria",
  "q1diff":"On the board: oxygen is {co} mM outside the cell and {ci} mM inside. Which way does it move, and does this need ATP?",
  "s1diff":"Diffusion goes from high to low concentration",
  "a1no":"no ATP needed",
  "q1osmo":"On the board: the solution outside is {co} mM and the cell contents are {ci} mM. Is the outside hypertonic, hypotonic or isotonic, and what happens to the cell?",
  "s1osa":"Water moves toward the higher solute concentration",
  "q1fac":"On the board: {n} carrier proteins, glucose {co} mM outside and {ci} mM inside. Each carrier moves at most 1000 molecules per second and is half busy at 5 mM. How many molecules move per second?",
  "q1act":"On the board: {n} sodium–potassium pumps each run 100 cycles per second, using 1 ATP per cycle to move 3 Na⁺ out and 2 K⁺ in. How much ATP and how many ions per second?",
  "a1act":"{atp} ATP, {k} K⁺ in and {na} Na⁺ out per second",
  "q1ves":"On the board: {n} secretory vesicles, each 100 nm across, fuse with the membrane. How much membrane area do they add?",
  "q1endo":"On the board: a cell has {n} mitochondria. Give three pieces of evidence that mitochondria came from bacteria.",
  "a1endo":"two membranes, own circular DNA, bacteria-like ribosomes, division by splitting",
  "q2":"Red blood cells (contents about 300 mM of dissolved particles) are put into a {s} mM solution. What happens to them?",
  "s2a":"Compare {s} mM with 300 mM inside",
  "q3.diff":"O₂ moves from the alveoli into the blood, from high to low concentration, straight through the lipid bilayer. Which kind of transport is this?",
  "q3.fac":"Glucose enters a cell from high to low concentration through a carrier protein, without ATP. Which kind of transport is this?",
  "q3.act":"A pump moves Na⁺ out of a nerve cell, where it is already more concentrated, using ATP. Which kind of transport is this?",
  "q3.ves":"A gland cell releases insulin molecules by fusing packages of membrane with the cell surface. Which kind of transport is this?",
  "s3a":"Check the direction (down or up the gradient), whether a protein is used, and whether ATP is used",
  "q4":"In simple diffusion the rate is proportional to area × concentration difference ÷ thickness. If the concentration difference becomes {f} times as large and the area {a} times, how does the rate change?",
  "q5":"Which features of chloroplasts support the endosymbiotic theory?",
  "a5":"two membranes, own circular DNA, 70S-type ribosomes, division by splitting"
 },
 es:{
   "sw.ex_rbc":"Un glóbulo rojo en los pulmones recoge oxígeno.","sw.ex_sport":"Durante el deporte, una célula muscular absorbe glucosa (azúcar) para obtener energía.","sw.ex_roots":"En una granja, las células de los pelos radicales absorben minerales del suelo.","sw.ex_wbc":"En un paciente del hospital, un glóbulo blanco se traga bacterias.","sw.ex_origin":"Hace mucho tiempo, en el océano, una célula grande se tragó a otra más pequeña.","sw.ex_drip":"Un paciente recibe un gotero intravenoso (líquido dentro de una vena). ¿Qué les pasa a los glóbulos rojos?","sw.view":"Vista: <b>{v}</b>.","sw.idea":"La <b>membrana celular</b> es una piel fina y grasa con proteínas. Las cosas se reparten solas desde donde están apiñadas (alta concentración) hacia donde no lo están. Moverse en sentido contrario necesita energía (<b>ATP</b>, el paquete de energía de la célula).","sw.conc":"Fuera: {co} mM; dentro: {ci} mM (mM indica lo apiñadas que están las partículas).","sw.eq":"Son iguales, así que <b>no hay movimiento neto</b>.","sw.move":"Así que se mueven <b>{d}</b>, de más apiñado a menos, sin ATP.","sw.slip":"Las moléculas pequeñas como el oxígeno pasan directamente a través de la capa grasa.","sw.doors":"El azúcar y las partículas con carga no pueden pasar, así que usan proteínas puerta (transportadores): {n} puertas mueven unas <b>{f}</b> moléculas por segundo. Cuando todas las puertas están ocupadas, la velocidad deja de subir.","sw.osmo":"El agua se mueve hacia el lado con más partículas disueltas (<b>ósmosis</b>). Fuera {co} mM, dentro {ci} mM.","sw.iso":"Los dos lados son iguales (isotónico), así que el agua entra y sale por igual: la célula mantiene su forma.","sw.hyper":"El exterior está más apiñado ({t}), así que el agua se mueve <b>{d}</b>: la célula se encoge hasta un <b>{v} %</b> de su tamaño.","sw.hypo":"El exterior está menos apiñado ({t}), así que el agua se mueve <b>{d}</b>: la célula se hincha hasta un <b>{v} %</b> de su tamaño.","sw.drip":"Por eso los goteros se ajustan a la sangre; solo los médicos y las enfermeras los preparan.","sw.pump":"Las proteínas <b>bomba</b> empujan partículas incluso de menos apiñado a más apiñado (fuera {co} mM, dentro {ci} mM). Esto gasta ATP.","sw.atp":"{n} bombas × 100 por segundo = <b>{a} ATP</b> por segundo. Cada ATP saca 3 de sodio y mete 2 de potasio: {na} salen y {k} entran cada segundo.","sw.ves":"Las cosas grandes no caben por las puertas, así que la membrana las envuelve en una burbuja (<b>vesícula</b>) para meterlas o sacarlas.","sw.area":"Cada burbuja usa unos 0.031 µm² de membrana (µm: una millonésima de metro): {n} × 0.031 ≈ <b>{a} µm²</b>.","sw.endo":"Los científicos creen que una célula grande se tragó una vez una bacteria que no fue digerida. Se quedó y se convirtió en la <b>mitocondria</b>, la central eléctrica de la célula (endosimbiosis).","sw.mito":"Aquí la célula tiene <b>{n}</b> mitocondrias. Pistas: tienen su propio ADN y se dividen en dos como las bacterias.","sw.try_diff":"Pruébalo: pon el control de dentro más alto que el de fuera y mira cómo la flecha pasa a \"fuera de la célula\".","sw.try_fac":"Pruébalo: sube el control de \"proteínas\" y mira cómo sube el ritmo.","sw.try_osmo":"Pruébalo: mueve el control de fuera por encima y por debajo del de dentro y mira cómo la célula se encoge y se hincha.","sw.try_act":"Pruébalo: sube el control de \"proteínas\" y mira cómo la etiqueta dorada de ATP cuenta más rápido.","sw.try_ves":"Pruébalo: cambia el número de vesículas y mira la etiqueta dorada del área.","sw.try_endo":"Pruébalo: cambia la opción \"tipo de transporte\" para ver las otras formas de cruzar.",
  "short":"pasivo ↓ gradiente · activo ↑ (ATP)",
  "name":"Estructura de la membrana y transporte",
  "fsub":"mosaico fluido: bicapa de fosfolípidos con proteínas, colesterol y glicoproteínas; el transporte pasivo va a favor del gradiente, el activo en contra usando ATP",
  "idea":"La membrana celular es un mosaico fluido: una bicapa de fosfolípidos (cabezas hidrófilas hacia fuera, colas hidrófobas hacia dentro) con proteínas que flotan en ella. Las moléculas pequeñas no polares como el O₂ pasan directamente (difusión simple); el agua se mueve por ósmosis a través de acuaporinas; los iones y la glucosa necesitan proteínas canal o transportadoras (difusión facilitada). Todo esto va de mayor a menor concentración sin ATP. Las bombas mueven sustancias contra el gradiente usando ATP (transporte activo), y las partículas grandes entran o salen en vesículas (endocitosis, exocitosis). Las mitocondrias y los cloroplastos probablemente fueron bacterias que una célula antigua incorporó (endosimbiosis).",
  "p.m":"tipo de transporte","p.co":"concentración fuera","p.ci":"concentración dentro","p.n":"proteínas / vesículas / mitocondrias",
  "mode.diff":"difusión simple","mode.osmo":"ósmosis","mode.fac":"difusión facilitada","mode.act":"transporte activo","mode.ves":"vesículas: endocitosis y exocitosis","mode.endo":"endosimbiosis",
  "ex.rbc":"🩸 O₂ hacia un glóbulo rojo","ex.sport":"🏃 Glucosa hacia una célula muscular (deporte)","ex.roots":"🌱 Pelos radicales absorben minerales (granja)","ex.wbc":"🦠 Un glóbulo blanco come bacterias (hospital)","ex.origin":"🌊 Origen de las mitocondrias (océano antiguo)","ex.drip":"💉 Suero intravenoso y glóbulos rojos",
  "v.dir":"movimiento neto","v.atp":"¿necesita ATP?","v.ton":"la solución exterior es","v.water":"el agua se mueve","v.vol":"volumen celular","v.rate":"moléculas transportadas","v.atps":"ATP usado","v.nves":"vesículas","v.area":"membrana añadida","v.nmito":"mitocondrias",
  "no":"no","dir.in":"hacia dentro de la célula","dir.out":"hacia fuera de la célula","dir.none":"sin movimiento neto",
  "ton.hyper":"hipertónica","ton.hypo":"hipotónica","ton.iso":"isotónica",
  "ans.hyper":"el agua sale y la célula se encoge","ans.hypo":"el agua entra; una célula animal se hincha y puede estallar","ans.iso":"sin movimiento neto de agua",
  "diff1":"Fuera {co} mM, dentro {ci} mM: las moléculas se difunden {dir}, de mayor a menor concentración.",
  "diff2":"Difusión simple: las moléculas pequeñas no polares (O₂, CO₂) pasan entre los fosfolípidos. No hacen falta proteínas ni ATP.",
  "diff3":"Pregunta: ¿por qué el O₂ cruza la bicapa con facilidad y el Na⁺ no? (Las colas son no polares; los iones con carga son repelidos.)",
  "osmo1.hyper":"Fuera {co} mM es más concentrado que dentro {ci} mM (hipertónica): el agua sale y la célula se encoge a un {vol} %.",
  "osmo1.hypo":"Fuera {co} mM es menos concentrado que dentro {ci} mM (hipotónica): el agua entra y la célula se hincha a un {vol} %.",
  "osmo1.iso":"Fuera y dentro hay {co} mM (isotónica): el agua entra y sale por igual.",
  "osmo2":"La ósmosis es la difusión del agua a través de una membrana semipermeable, por canales de acuaporina, hacia el lado con más partículas disueltas.",
  "osmo3":"Pregunta: ¿por qué una célula vegetal en agua pura se pone turgente en vez de estallar? (La pared celular la contiene.)",
  "fac1":"{n} proteínas transportadoras mueven unas {rate} moléculas por segundo {dir}, siempre de mayor a menor concentración.",
  "fac2":"Difusión facilitada: los iones y las moléculas polares como la glucosa pasan por proteínas canal o transportadoras. No se usa ATP, pero la velocidad se estabiliza cuando todos los transportadores están ocupados.",
  "fac3":"Pregunta: aquí duplicar la diferencia de concentración no duplica la velocidad. ¿Por qué? (Los transportadores están saturados.)",
  "act1":"{n} bombas usan {atp} ATP por segundo para mover sustancias contra el gradiente, de {co} mM fuera a {ci} mM dentro.",
  "act1b":"{n} bombas usan {atp} ATP por segundo; aquí el gradiente ya apunta hacia dentro, pero las bombas siguen trabajando para mantener estable la concentración interior.",
  "act2":"Transporte activo: una proteína bomba usa ATP para mover sustancias de menor a mayor concentración. La bomba de sodio–potasio saca 3 Na⁺ y mete 2 K⁺ por cada ATP: aquí {na} Na⁺ y {k} K⁺ por segundo.",
  "act3":"Pregunta: ¿qué pasa con el transporte activo si un veneno impide que las mitocondrias produzcan ATP?",
  "ves1":"{n} vesículas se fusionan con la membrana y añaden unos {area} µm² de membrana.",
  "ves2":"Las partículas grandes viajan en vesículas: la endocitosis las mete (fagocitosis para sólidos, pinocitosis para líquidos); la exocitosis las libera, por ejemplo hormonas y enzimas. Esto necesita ATP.",
  "ves3":"Pregunta: ¿por qué una bacteria no puede simplemente difundirse dentro de un glóbulo blanco? (Es demasiado grande; debe envolverse en membrana.)",
  "endo1":"Esta célula tiene {n} mitocondrias. Cada una tiene dos membranas, su propio ADN circular y ribosomas pequeños, y se divide partiéndose en dos.",
  "endo2":"Endosimbiosis: una célula antigua incorporó una bacteria aerobia (→ mitocondrias) y después una fotosintética (→ cloroplastos). Las membranas internas también dividen la célula en compartimentos, cada uno con su propia química.",
  "endo3":"Pregunta: ¿qué rasgos de un cloroplasto se parecen más a una bacteria que al resto de la célula vegetal?",
  "fm":"Modelo de mosaico fluido: los fosfolípidos se desplazan de lado, las proteínas flotan como icebergs, el colesterol mantiene la membrana flexible y las glicoproteínas funcionan como etiquetas de identidad.",
  "x.rbc":"En los pulmones, el O₂ se difunde desde los alvéolos hacia los glóbulos rojos y el CO₂ en sentido contrario: membranas finas y mucha superficie lo hacen rápido.",
  "x.sport":"Durante el ejercicio, la insulina y la contracción muscular llevan más transportadores de glucosa (GLUT4) a la membrana, así que entra más glucosa.",
  "x.roots":"El agua del suelo tiene mucho menos K⁺ y nitrato que las células de la raíz, así que los pelos radicales los bombean con ATP. Un suelo encharcado tiene poco oxígeno y las raíces producen menos ATP.",
  "x.wbc":"Los fagocitos envuelven a las bacterias en una vesícula; luego los lisosomas se fusionan con ella y las digieren. Es biología general; ante una enfermedad, consulta a un médico.",
  "x.origin":"Hace unos 1500 a 2000 millones de años, células primitivas empezaron a albergar bacterias; las mitocondrias aún conservan un pequeño anillo de ADN propio.",
  "x.drip":"Los sueros del hospital son isotónicos con la sangre (alrededor de 0.9 % de sal) para que los glóbulos rojos no se encojan ni estallen. Es ciencia general; las decisiones médicas son de los médicos.",
  "c.out":"fuera","c.in":"dentro (citoplasma)","c.noatp":"no necesita ATP","c.glyco":"glicoproteína","c.chol":"colesterol","c.phos":"fosfolípido",
  "c.endo":"endocitosis","c.exo":"exocitosis","c.phago":"fagocitosis","c.dbl":"dos membranas","c.dna":"ADN circular propio","c.ribo":"ribosomas pequeños como los bacterianos","c.fis":"se divide partiéndose en dos",
  "c.bact":"bacteria aerobia","c.mito":"{n} mitocondrias",
  "c.sdiff":"difusión simple: {dir}, sin ATP","c.sosmo":"fuera es {ton}: volumen celular ≈ {vol} %","c.sfac":"{n} transportadores: {rate} moléculas por segundo","c.sact":"{atp} ATP por segundo → {k} K⁺ entran por segundo","c.sves":"transporte en masa en vesículas (usa ATP)","c.sendo":"mitocondrias y cloroplastos vienen de bacterias",
  "q1diff":"En la pizarra: el oxígeno está a {co} mM fuera de la célula y a {ci} mM dentro. ¿Hacia dónde se mueve y necesita ATP?",
  "s1diff":"La difusión va de mayor a menor concentración",
  "a1no":"no necesita ATP",
  "q1osmo":"En la pizarra: la solución exterior tiene {co} mM y el contenido celular {ci} mM. ¿La solución exterior es hipertónica, hipotónica o isotónica, y qué le pasa a la célula?",
  "s1osa":"El agua se mueve hacia la mayor concentración de soluto",
  "q1fac":"En la pizarra: {n} proteínas transportadoras, glucosa a {co} mM fuera y {ci} mM dentro. Cada transportador mueve como máximo 1000 moléculas por segundo y está medio ocupado a 5 mM. ¿Cuántas moléculas pasan por segundo?",
  "q1act":"En la pizarra: {n} bombas de sodio–potasio hacen 100 ciclos por segundo cada una, con 1 ATP por ciclo para sacar 3 Na⁺ y meter 2 K⁺. ¿Cuánto ATP y cuántos iones por segundo?",
  "a1act":"{atp} ATP, {k} K⁺ entran y {na} Na⁺ salen por segundo",
  "q1ves":"En la pizarra: {n} vesículas de secreción, de 100 nm de diámetro, se fusionan con la membrana. ¿Cuánta superficie de membrana añaden?",
  "q1endo":"En la pizarra: una célula tiene {n} mitocondrias. Da tres pruebas de que las mitocondrias provienen de bacterias.",
  "a1endo":"dos membranas, ADN circular propio, ribosomas como los bacterianos, división partiéndose en dos",
  "q2":"Se ponen glóbulos rojos (contenido de unos 300 mM de partículas disueltas) en una solución de {s} mM. ¿Qué les pasa?",
  "s2a":"Compara {s} mM con los 300 mM del interior",
  "q3.diff":"El O₂ pasa de los alvéolos a la sangre, de mayor a menor concentración, directamente por la bicapa lipídica. ¿Qué tipo de transporte es?",
  "q3.fac":"La glucosa entra en una célula de mayor a menor concentración a través de una proteína transportadora, sin ATP. ¿Qué tipo de transporte es?",
  "q3.act":"Una bomba saca Na⁺ de una neurona, donde ya está más concentrado fuera, usando ATP. ¿Qué tipo de transporte es?",
  "q3.ves":"Una célula de una glándula libera insulina fusionando paquetes de membrana con la superficie celular. ¿Qué tipo de transporte es?",
  "s3a":"Mira la dirección (a favor o en contra del gradiente), si se usa una proteína y si se usa ATP",
  "q4":"En la difusión simple la velocidad es proporcional a superficie × diferencia de concentración ÷ grosor. Si la diferencia de concentración se multiplica por {f} y la superficie por {a}, ¿cómo cambia la velocidad?",
  "q5":"¿Qué rasgos de los cloroplastos apoyan la teoría endosimbiótica?",
  "a5":"dos membranas, ADN circular propio, ribosomas de tipo 70S, división partiéndose en dos"
 },
 hi:{
   "sw.ex_rbc":"फेफड़ों में एक लाल रक्त कोशिका ऑक्सीजन लेती है।","sw.ex_sport":"खेल के दौरान एक मांसपेशी कोशिका ऊर्जा के लिए ग्लूकोज़ (शर्करा) लेती है।","sw.ex_roots":"खेत में मूलरोम कोशिकाएँ मिट्टी से खनिज लेती हैं।","sw.ex_wbc":"अस्पताल के एक मरीज़ में एक श्वेत रक्त कोशिका जीवाणुओं को निगलती है।","sw.ex_origin":"बहुत पहले समुद्र में एक बड़ी कोशिका ने एक छोटी कोशिका को निगल लिया।","sw.ex_drip":"एक मरीज़ को नस में ड्रिप (शिरा में तरल) दी जाती है। लाल रक्त कोशिकाओं का क्या होता है?","sw.view":"दृश्य: <b>{v}</b>।","sw.idea":"<b>कोशिका झिल्ली</b> एक पतली, तैलीय खाल है जिसमें प्रोटीन होते हैं। चीज़ें अपने आप भीड़ वाली जगह (उच्च सांद्रता) से कम भीड़ वाली जगह फैलती हैं। उल्टी दिशा में जाने के लिए ऊर्जा (<b>ATP</b>, कोशिका का ऊर्जा पैकेट) चाहिए।","sw.conc":"बाहर: {co} mM; भीतर: {ci} mM (mM बताता है कि कण कितने भीड़ में हैं)।","sw.eq":"दोनों बराबर हैं, इसलिए <b>कोई कुल गति नहीं</b>।","sw.move":"इसलिए वे <b>{d}</b> जाते हैं, ज़्यादा भीड़ से कम भीड़ की ओर, बिना ATP के।","sw.slip":"ऑक्सीजन जैसे छोटे अणु तैलीय परत से सीधे निकल जाते हैं।","sw.doors":"शर्करा और आवेशित कण सीधे नहीं निकल सकते, इसलिए वे दरवाज़ा प्रोटीन (वाहक) इस्तेमाल करते हैं: {n} दरवाज़े हर सेकंड लगभग <b>{f}</b> अणु ले जाते हैं। जब हर दरवाज़ा व्यस्त हो, तो गति बढ़ना रुक जाती है।","sw.osmo":"पानी उस तरफ़ जाता है जहाँ ज़्यादा घुले कण हों (<b>परासरण</b>)। बाहर {co} mM, भीतर {ci} mM।","sw.iso":"दोनों तरफ़ बराबर है (समपरासरी), इसलिए पानी बराबर अंदर-बाहर जाता है: कोशिका का आकार बना रहता है।","sw.hyper":"बाहर ज़्यादा भीड़ है ({t}), इसलिए पानी <b>{d}</b> जाता है: कोशिका सिकुड़कर अपने आकार की लगभग <b>{v} %</b> रह जाती है।","sw.hypo":"बाहर कम भीड़ है ({t}), इसलिए पानी <b>{d}</b> जाता है: कोशिका फूलकर अपने आकार की लगभग <b>{v} %</b> हो जाती है।","sw.drip":"इसीलिए ड्रिप को रक्त जैसा बनाया जाता है; इन्हें सिर्फ़ डॉक्टर और नर्स लगाते हैं।","sw.pump":"<b>पंप</b> प्रोटीन कणों को कम भीड़ से ज़्यादा भीड़ की ओर भी धकेलते हैं (बाहर {co} mM, भीतर {ci} mM)। इसमें ATP खर्च होता है।","sw.atp":"{n} पंप × 100 प्रति सेकंड = हर सेकंड <b>{a} ATP</b>। हर ATP 3 सोडियम बाहर भेजता है और 2 पोटैशियम अंदर लाता है: हर सेकंड {na} बाहर और {k} अंदर।","sw.ves":"बड़ी चीज़ें दरवाज़ों के लिए बहुत बड़ी हैं, इसलिए झिल्ली उन्हें अंदर लाने या बाहर भेजने के लिए एक बुलबुले (<b>पुटिका</b>) में लपेटती है।","sw.area":"हर बुलबुला लगभग 0.031 µm² झिल्ली लेता है (µm: मीटर का दस लाखवाँ भाग): {n} × 0.031 ≈ <b>{a} µm²</b>।","sw.endo":"वैज्ञानिक मानते हैं कि एक बड़ी कोशिका ने एक बार एक जीवाणु निगला जो पचा नहीं। वह वहीं रह गया और <b>माइटोकॉन्ड्रिया</b> बन गया, कोशिका का बिजलीघर (अंतःसहजीविता)।","sw.mito":"यहाँ कोशिका में <b>{n}</b> माइटोकॉन्ड्रिया हैं। सुराग: उनका अपना DNA होता है और वे जीवाणुओं की तरह दो में बँटते हैं।","sw.try_diff":"करके देखो: भीतर वाले स्लाइडर को बाहर वाले से बड़ा करो और तीर को \"कोशिका से बाहर\" मुड़ते देखो।","sw.try_fac":"करके देखो: \"प्रोटीन\" स्लाइडर बढ़ाओ और दर बढ़ते देखो।","sw.try_osmo":"करके देखो: बाहर वाले स्लाइडर को भीतर वाले से ऊपर-नीचे करो और कोशिका को सिकुड़ते और फूलते देखो।","sw.try_act":"करके देखो: \"प्रोटीन\" स्लाइडर बढ़ाओ और सुनहरे ATP लेबल को तेज़ी से गिनते देखो।","sw.try_ves":"करके देखो: पुटिकाओं की संख्या बदलो और सुनहरा क्षेत्रफल लेबल देखो।","sw.try_endo":"करके देखो: \"परिवहन का प्रकार\" विकल्प बदलो और पार जाने के दूसरे तरीके देखो।",
  "short":"निष्क्रिय ↓ प्रवणता · सक्रिय ↑ (ATP)",
  "name":"झिल्ली की संरचना और परिवहन",
  "fsub":"तरल मोज़ेक: प्रोटीन, कोलेस्ट्रॉल और ग्लाइकोप्रोटीन सहित फॉस्फोलिपिड द्विस्तर; निष्क्रिय परिवहन प्रवणता के साथ, सक्रिय परिवहन प्रवणता के विरुद्ध ऊर्जा लेकर",
  "idea":"कोशिका झिल्ली एक तरल मोज़ेक है: फॉस्फोलिपिड का द्विस्तर (जलरागी सिर बाहर, जलविरागी पूँछें भीतर) जिसमें प्रोटीन तैरते हैं। O₂ जैसे छोटे अध्रुवीय अणु सीधे निकल जाते हैं (सरल विसरण); पानी जलवाहिनी प्रोटीन से परासरण द्वारा जाता है; आयन और ग्लूकोज़ को चैनल या वाहक प्रोटीन चाहिए (सुगम विसरण)। ये सब अधिक से कम सांद्रता की ओर, बिना ऊर्जा के होते हैं। पंप ऊर्जा लेकर पदार्थों को प्रवणता के विरुद्ध ले जाते हैं (सक्रिय परिवहन), और बड़े कण पुटिकाओं में अंदर-बाहर जाते हैं (अंतःकोशिकता, बहिःकोशिकता)। माइटोकॉन्ड्रिया और हरितलवक संभवतः प्राचीन कोशिका द्वारा निगले गए जीवाणु थे (अंतःसहजीविता)।",
  "p.m":"परिवहन का प्रकार","p.co":"बाहर की सांद्रता","p.ci":"भीतर की सांद्रता","p.n":"प्रोटीन / पुटिकाएँ / माइटोकॉन्ड्रिया",
  "mode.diff":"सरल विसरण","mode.osmo":"परासरण","mode.fac":"सुगम विसरण","mode.act":"सक्रिय परिवहन","mode.ves":"पुटिकाएँ: अंतःकोशिकता और बहिःकोशिकता","mode.endo":"अंतःसहजीविता",
  "ex.rbc":"🩸 लाल रक्त कोशिका में O₂","ex.sport":"🏃 पेशी कोशिका में ग्लूकोज़ (खेल)","ex.roots":"🌱 मूलरोम खनिज लेते हैं (खेत)","ex.wbc":"🦠 श्वेत रक्त कोशिका जीवाणु खाती है (अस्पताल)","ex.origin":"🌊 माइटोकॉन्ड्रिया की उत्पत्ति (प्राचीन सागर)","ex.drip":"💉 ड्रिप और लाल रक्त कोशिकाएँ",
  "v.dir":"कुल गति","v.atp":"ऊर्जा चाहिए?","v.ton":"बाहरी विलयन","v.water":"पानी जाता है","v.vol":"कोशिका का आयतन","v.rate":"गुज़रे अणु","v.atps":"प्रयुक्त ऊर्जा अणु","v.nves":"पुटिकाएँ","v.area":"जुड़ी झिल्ली","v.nmito":"माइटोकॉन्ड्रिया",
  "no":"नहीं","dir.in":"कोशिका के भीतर","dir.out":"कोशिका से बाहर","dir.none":"कोई कुल गति नहीं",
  "ton.hyper":"अतिपरासरी","ton.hypo":"अल्पपरासरी","ton.iso":"समपरासरी",
  "ans.hyper":"पानी निकलता है, कोशिका सिकुड़ती है","ans.hypo":"पानी भीतर जाता है, जंतु कोशिका फूलकर फट सकती है","ans.iso":"पानी की कोई कुल गति नहीं",
  "diff1":"बाहर {co} mM, भीतर {ci} mM: अणु {dir} फैलते हैं, अधिक से कम सांद्रता की ओर।",
  "diff2":"सरल विसरण: छोटे अध्रुवीय अणु (O₂, CO₂) फॉस्फोलिपिडों के बीच से निकल जाते हैं। न प्रोटीन चाहिए, न ऊर्जा।",
  "diff3":"पूछिए: O₂ द्विस्तर को आसानी से पार करता है, पर Na⁺ नहीं, क्यों? (पूँछें अध्रुवीय हैं; आवेशित आयन दूर धकेले जाते हैं।)",
  "osmo1.hyper":"बाहर {co} mM, भीतर {ci} mM से अधिक सांद्र है (अतिपरासरी): पानी निकलता है और कोशिका लगभग {vol} % रह जाती है।",
  "osmo1.hypo":"बाहर {co} mM, भीतर {ci} mM से कम सांद्र है (अल्पपरासरी): पानी भीतर आता है और कोशिका लगभग {vol} % तक फूलती है।",
  "osmo1.iso":"बाहर और भीतर दोनों {co} mM हैं (समपरासरी): पानी बराबर आता-जाता है।",
  "osmo2":"परासरण अर्धपारगम्य झिल्ली के पार पानी का विसरण है, जलवाहिनी प्रोटीन से होकर, उस ओर जहाँ अधिक घुले कण हैं।",
  "osmo3":"पूछिए: शुद्ध पानी में पादप कोशिका फटने के बजाय स्फीत क्यों हो जाती है? (कोशिका भित्ति रोक लेती है।)",
  "fac1":"{n} वाहक प्रोटीन प्रति सेकंड लगभग {rate} अणु {dir} ले जाते हैं, फिर भी अधिक से कम सांद्रता की ओर।",
  "fac2":"सुगम विसरण: आयन और ग्लूकोज़ जैसे ध्रुवीय अणु चैनल या वाहक प्रोटीन से गुज़रते हैं। ऊर्जा नहीं लगती, पर सभी वाहक व्यस्त होने पर दर स्थिर हो जाती है।",
  "fac3":"पूछिए: यहाँ सांद्रता अंतर दोगुना करने पर दर दोगुनी नहीं होती, क्यों? (वाहक संतृप्त हैं।)",
  "act1":"{n} पंप प्रति सेकंड {atp} ऊर्जा अणु खर्च कर पदार्थों को प्रवणता के विरुद्ध ले जाते हैं, बाहर {co} mM से भीतर {ci} mM तक।",
  "act1b":"{n} पंप प्रति सेकंड {atp} ऊर्जा अणु खर्च करते हैं; यहाँ प्रवणता पहले से भीतर की ओर है, फिर भी पंप भीतर की सांद्रता स्थिर रखने के लिए काम करते रहते हैं।",
  "act2":"सक्रिय परिवहन: पंप प्रोटीन ऊर्जा लेकर पदार्थों को कम से अधिक सांद्रता की ओर ले जाता है। सोडियम–पोटैशियम पंप हर ऊर्जा अणु पर 3 Na⁺ बाहर और 2 K⁺ भीतर भेजता है: यहाँ प्रति सेकंड {na} Na⁺ और {k} K⁺।",
  "act3":"पूछिए: यदि कोई विष माइटोकॉन्ड्रिया का ऊर्जा उत्पादन रोक दे तो सक्रिय परिवहन का क्या होगा?",
  "ves1":"{n} पुटिकाएँ झिल्ली से जुड़ती हैं और लगभग {area} µm² झिल्ली जोड़ती हैं।",
  "ves2":"बड़े कण और बड़े अणु पुटिकाओं में जाते हैं: अंतःकोशिकता उन्हें भीतर लाती है (ठोस के लिए भक्षकाणु क्रिया, द्रव के लिए पिनोसाइटोसिस); बहिःकोशिकता उन्हें बाहर छोड़ती है, जैसे हार्मोन और एंज़ाइम। इसमें ऊर्जा लगती है।",
  "ves3":"पूछिए: जीवाणु विसरण से श्वेत रक्त कोशिका में क्यों नहीं जा सकता? (वह बहुत बड़ा है; उसे झिल्ली में लपेटना पड़ता है।)",
  "endo1":"इस कोशिका में {n} माइटोकॉन्ड्रिया हैं। हर एक में दो झिल्लियाँ, अपना वृत्ताकार आनुवंशिक पदार्थ और छोटे राइबोसोम हैं, और यह दो में बँटकर विभाजित होता है।",
  "endo2":"अंतःसहजीविता: एक प्राचीन कोशिका ने एक वायवीय जीवाणु को भीतर लिया (→ माइटोकॉन्ड्रिया) और बाद में एक प्रकाशसंश्लेषी जीवाणु को (→ हरितलवक)। भीतरी झिल्लियाँ कोशिका को कक्षों में भी बाँटती हैं, हर कक्ष का अपना रसायन होता है।",
  "endo3":"पूछिए: हरितलवक की कौन-सी विशेषताएँ बाकी पादप कोशिका से अधिक जीवाणु जैसी हैं?",
  "fm":"तरल मोज़ेक मॉडल: फॉस्फोलिपिड बगल में खिसकते हैं, प्रोटीन हिमखंडों की तरह तैरते हैं, कोलेस्ट्रॉल झिल्ली को लचीला रखता है, और ग्लाइकोप्रोटीन पहचान चिह्न का काम करते हैं।",
  "x.rbc":"फेफड़ों में O₂ वायुकोषों से लाल रक्त कोशिकाओं में और CO₂ उलटी दिशा में विसरित होती है: पतली झिल्लियाँ और बड़ा क्षेत्रफल इसे तेज़ रखते हैं।",
  "x.sport":"व्यायाम के समय इंसुलिन और पेशी संकुचन से ग्लूकोज़ के अधिक वाहक झिल्ली पर आते हैं, इसलिए अधिक ग्लूकोज़ भीतर जाता है।",
  "x.roots":"मिट्टी के पानी में K⁺ और नाइट्रेट मूल कोशिकाओं से बहुत कम होते हैं, इसलिए मूलरोम उन्हें ऊर्जा लगाकर पंप करते हैं। जलभराव वाली मिट्टी में ऑक्सीजन कम होती है, तो जड़ें कम ऊर्जा बना पाती हैं।",
  "x.wbc":"भक्षक कोशिकाएँ जीवाणु को पुटिका में लपेटती हैं, फिर लयनकाय उससे जुड़कर उसे पचा देते हैं। यह सामान्य जीवविज्ञान है; बीमारी में डॉक्टर से मिलें।",
  "x.origin":"लगभग 150 से 200 करोड़ वर्ष पहले आदिम कोशिकाओं ने भीतर जीवाणु रखने शुरू किए; माइटोकॉन्ड्रिया आज भी अपना छोटा वृत्ताकार आनुवंशिक पदार्थ रखते हैं।",
  "x.drip":"अस्पताल की ड्रिप रक्त के समपरासरी (लगभग 0.9 % नमक) बनाई जाती है ताकि लाल रक्त कोशिकाएँ न सिकुड़ें न फटें। यह सामान्य विज्ञान है; चिकित्सा निर्णय डॉक्टर लेते हैं।",
  "c.out":"बाहर","c.in":"भीतर (कोशिकाद्रव्य)","c.noatp":"ऊर्जा नहीं चाहिए","c.glyco":"ग्लाइकोप्रोटीन","c.chol":"कोलेस्ट्रॉल","c.phos":"फॉस्फोलिपिड",
  "c.endo":"अंतःकोशिकता","c.exo":"बहिःकोशिकता","c.phago":"भक्षकाणु क्रिया","c.dbl":"दो झिल्लियाँ","c.dna":"अपना वृत्ताकार आनुवंशिक पदार्थ","c.ribo":"जीवाणु जैसे छोटे राइबोसोम","c.fis":"दो में बँटकर विभाजन",
  "c.bact":"वायवीय जीवाणु","c.mito":"{n} माइटोकॉन्ड्रिया",
  "c.sdiff":"सरल विसरण: {dir}, ऊर्जा नहीं","c.sosmo":"बाहर {ton} है: कोशिका आयतन ≈ {vol} %","c.sfac":"{n} वाहक: प्रति सेकंड {rate} अणु","c.sact":"प्रति सेकंड {atp} ऊर्जा अणु → प्रति सेकंड {k} K⁺ भीतर","c.sves":"पुटिकाओं में थोक परिवहन (ऊर्जा लगती है)","c.sendo":"माइटोकॉन्ड्रिया और हरितलवक जीवाणुओं से आए",
  "q1diff":"बोर्ड पर: ऑक्सीजन कोशिका के बाहर {co} mM और भीतर {ci} mM है। यह किस ओर जाएगी, और क्या इसमें ऊर्जा लगेगी?",
  "s1diff":"विसरण अधिक से कम सांद्रता की ओर होता है",
  "a1no":"ऊर्जा नहीं लगती",
  "q1osmo":"बोर्ड पर: बाहर का विलयन {co} mM और कोशिका के भीतर {ci} mM है। बाहरी विलयन अतिपरासरी, अल्पपरासरी या समपरासरी है, और कोशिका का क्या होगा?",
  "s1osa":"पानी अधिक विलेय सांद्रता की ओर जाता है",
  "q1fac":"बोर्ड पर: {n} वाहक प्रोटीन, ग्लूकोज़ बाहर {co} mM और भीतर {ci} mM। हर वाहक अधिकतम 1000 अणु प्रति सेकंड ले जाता है और 5 mM पर आधा व्यस्त होता है। प्रति सेकंड कितने अणु जाएँगे?",
  "q1act":"बोर्ड पर: {n} सोडियम–पोटैशियम पंप, हर एक प्रति सेकंड 100 चक्र, हर चक्र में 1 ऊर्जा अणु से 3 Na⁺ बाहर और 2 K⁺ भीतर। प्रति सेकंड कितने ऊर्जा अणु और कितने आयन?",
  "a1act":"प्रति सेकंड {atp} ऊर्जा अणु, {k} K⁺ भीतर और {na} Na⁺ बाहर",
  "q1ves":"बोर्ड पर: 100 nm व्यास की {n} स्रावी पुटिकाएँ झिल्ली से जुड़ती हैं। वे कितना झिल्ली क्षेत्रफल जोड़ती हैं?",
  "q1endo":"बोर्ड पर: एक कोशिका में {n} माइटोकॉन्ड्रिया हैं। माइटोकॉन्ड्रिया के जीवाणुओं से आने के तीन प्रमाण दीजिए।",
  "a1endo":"दो झिल्लियाँ, अपना वृत्ताकार आनुवंशिक पदार्थ, जीवाणु जैसे राइबोसोम, दो में बँटकर विभाजन",
  "q2":"लाल रक्त कोशिकाओं (भीतर लगभग 300 mM घुले कण) को {s} mM विलयन में रखा जाता है। उनका क्या होगा?",
  "s2a":"{s} mM की तुलना भीतर के 300 mM से कीजिए",
  "q3.diff":"O₂ वायुकोषों से रक्त में, अधिक से कम सांद्रता की ओर, सीधे लिपिड द्विस्तर से जाती है। यह किस प्रकार का परिवहन है?",
  "q3.fac":"ग्लूकोज़ वाहक प्रोटीन से, अधिक से कम सांद्रता की ओर, बिना ऊर्जा के कोशिका में जाता है। यह किस प्रकार का परिवहन है?",
  "q3.act":"एक पंप ऊर्जा लेकर Na⁺ को तंत्रिका कोशिका से बाहर भेजता है, जहाँ वह पहले से अधिक है। यह किस प्रकार का परिवहन है?",
  "q3.ves":"ग्रंथि कोशिका झिल्ली के पैकेटों को सतह से जोड़कर इंसुलिन छोड़ती है। यह किस प्रकार का परिवहन है?",
  "s3a":"दिशा (प्रवणता के साथ या विरुद्ध), प्रोटीन लगता है या नहीं, और ऊर्जा लगती है या नहीं, देखिए",
  "q4":"सरल विसरण में दर क्षेत्रफल × सांद्रता अंतर ÷ मोटाई के समानुपाती है। यदि सांद्रता अंतर {f} गुना और क्षेत्रफल {a} गुना हो जाए तो दर कैसे बदलेगी?",
  "q5":"हरितलवक की कौन-सी विशेषताएँ अंतःसहजीविता सिद्धांत का समर्थन करती हैं?",
  "a5":"दो झिल्लियाँ, अपना वृत्ताकार आनुवंशिक पदार्थ, 70S प्रकार के राइबोसोम, दो में बँटकर विभाजन"
 },
 te:{
   "sw.ex_rbc":"ఊపిరితిత్తుల్లో ఒక ఎర్ర రక్త కణం ఆక్సిజన్ తీసుకుంటుంది.","sw.ex_sport":"ఆట సమయంలో ఒక కండర కణం శక్తి కోసం గ్లూకోజ్ (చక్కెర) తీసుకుంటుంది.","sw.ex_roots":"పొలంలో మూలకేశ కణాలు నేల నుంచి ఖనిజాలను తీసుకుంటాయి.","sw.ex_wbc":"ఆసుపత్రిలోని ఒక రోగిలో ఒక తెల్ల రక్త కణం బ్యాక్టీరియాను మింగుతుంది.","sw.ex_origin":"చాలా కాలం క్రితం సముద్రంలో ఒక పెద్ద కణం ఒక చిన్న కణాన్ని మింగింది.","sw.ex_drip":"ఒక రోగికి సిర ద్వారా డ్రిప్ (సిరలోకి ద్రవం) ఇస్తారు. ఎర్ర రక్త కణాలకు ఏమవుతుంది?","sw.view":"దృశ్యం: <b>{v}</b>.","sw.idea":"<b>కణ త్వచం</b> ప్రోటీన్లు ఉన్న పలుచని, నూనె లాంటి పొర. పదార్థాలు రద్దీగా ఉన్న చోటు (ఎక్కువ గాఢత) నుంచి రద్దీ లేని చోటుకు తమంతట తామే వ్యాపిస్తాయి. వ్యతిరేక దిశలో కదలడానికి శక్తి (<b>ATP</b>, కణపు శక్తి పొట్లం) కావాలి.","sw.conc":"బయట: {co} mM; లోపల: {ci} mM (కణాలు ఎంత రద్దీగా ఉన్నాయో mM చెబుతుంది).","sw.eq":"రెండూ సమానం, కాబట్టి <b>నికర కదలిక లేదు</b>.","sw.move":"కాబట్టి అవి <b>{d}</b> కదులుతాయి, ఎక్కువ రద్దీ నుంచి తక్కువ రద్దీకి, ATP లేకుండా.","sw.slip":"ఆక్సిజన్ లాంటి చిన్న అణువులు నూనె పొర గుండా నేరుగా జారిపోతాయి.","sw.doors":"చక్కెర, ఆవేశ కణాలు నేరుగా జారలేవు, కాబట్టి అవి ద్వార ప్రోటీన్లను (వాహకాలు) వాడతాయి: {n} ద్వారాలు సెకనుకు సుమారు <b>{f}</b> అణువులను తరలిస్తాయి. ప్రతి ద్వారం బిజీ అయినప్పుడు వేగం పెరగడం ఆగుతుంది.","sw.osmo":"కరిగిన కణాలు ఎక్కువ ఉన్న వైపుకు నీరు కదులుతుంది (<b>ద్రవాభిసరణ</b>). బయట {co} mM, లోపల {ci} mM.","sw.iso":"రెండు వైపులా సమానం (సమగాఢత), కాబట్టి నీరు సమానంగా లోపలికి, బయటికి వెళ్తుంది: కణం ఆకారం అలాగే ఉంటుంది.","sw.hyper":"బయట ఎక్కువ రద్దీ ({t}), కాబట్టి నీరు <b>{d}</b> కదులుతుంది: కణం తన పరిమాణంలో సుమారు <b>{v} %</b> స్థాయికి కుంచించుకుపోతుంది.","sw.hypo":"బయట తక్కువ రద్దీ ({t}), కాబట్టి నీరు <b>{d}</b> కదులుతుంది: కణం తన పరిమాణంలో సుమారు <b>{v} %</b> స్థాయికి ఉబ్బుతుంది.","sw.drip":"అందుకే డ్రిప్‌లను రక్తానికి సరిపోయేలా చేస్తారు; వాటిని డాక్టర్లు, నర్సులు మాత్రమే అమర్చుతారు.","sw.pump":"<b>పంపు</b> ప్రోటీన్లు కణాలను తక్కువ రద్దీ నుంచి ఎక్కువ రద్దీ వైపు కూడా నెడతాయి (బయట {co} mM, లోపల {ci} mM). దీనికి ATP ఖర్చవుతుంది.","sw.atp":"{n} పంపులు × సెకనుకు 100 = సెకనుకు <b>{a} ATP</b>. ప్రతి ATP 3 సోడియంను బయటికి పంపి 2 పొటాషియంను లోపలికి తెస్తుంది: ప్రతి సెకను {na} బయటికి, {k} లోపలికి.","sw.ves":"పెద్ద వస్తువులు ద్వారాలకు చాలా పెద్దవి, కాబట్టి త్వచం వాటిని లోపలికి తేవడానికి లేదా బయటికి పంపడానికి ఒక బుడగలో (<b>పుటిక</b>) చుడుతుంది.","sw.area":"ప్రతి బుడగ సుమారు 0.031 µm² త్వచాన్ని వాడుతుంది (µm: మీటరులో పది లక్షల వంతు): {n} × 0.031 ≈ <b>{a} µm²</b>.","sw.endo":"ఒక పెద్ద కణం ఒకప్పుడు జీర్ణం కాని ఒక బ్యాక్టీరియాను మింగిందని శాస్త్రవేత్తలు భావిస్తారు. అది అక్కడే ఉండి కణపు విద్యుత్ కేంద్రమైన <b>మైటోకాండ్రియా</b>గా మారింది (అంతఃసహజీవనం).","sw.mito":"ఇక్కడ కణంలో <b>{n}</b> మైటోకాండ్రియాలు ఉన్నాయి. ఆధారాలు: వాటికి సొంత DNA ఉంది, బ్యాక్టీరియాలా రెండుగా విడిపోతాయి.","sw.try_diff":"ప్రయత్నించు: లోపలి స్లైడర్‌ను బయటి స్లైడర్ కంటే పెద్దది చేసి, బాణం \"కణం బయటకు\" మారడం చూడు.","sw.try_fac":"ప్రయత్నించు: \"ప్రోటీన్లు\" స్లైడర్‌ను పెంచి, రేటు పెరగడం చూడు.","sw.try_osmo":"ప్రయత్నించు: బయటి స్లైడర్‌ను లోపలి దానికంటే పైకి, కిందికి జరిపి, కణం కుంచించుకుపోవడం, ఉబ్బడం చూడు.","sw.try_act":"ప్రయత్నించు: \"ప్రోటీన్లు\" స్లైడర్‌ను పెంచి, బంగారు ATP గుర్తు వేగంగా లెక్కించడం చూడు.","sw.try_ves":"ప్రయత్నించు: పుటికల సంఖ్య మార్చి, బంగారు వైశాల్య గుర్తును చూడు.","sw.try_endo":"ప్రయత్నించు: \"రవాణా రకం\" ఎంపికను మార్చి, పదార్థాలు దాటే ఇతర మార్గాలను చూడు.",
  "short":"నిష్క్రియ ↓ ప్రవణత · క్రియాశీల ↑ (ATP)",
  "name":"త్వచ నిర్మాణం, రవాణా",
  "fsub":"ద్రవ మొజాయిక్: ప్రోటీన్లు, కొలెస్ట్రాల్, గ్లైకోప్రోటీన్లతో ఫాస్ఫోలిపిడ్ ద్విపొర; నిష్క్రియ రవాణా గాఢత ప్రవణత వెంట, క్రియాశీల రవాణా శక్తితో ప్రవణతకు వ్యతిరేకంగా",
  "idea":"కణత్వచం ఒక ద్రవ మొజాయిక్: ఫాస్ఫోలిపిడ్ ద్విపొర (నీటిని ఇష్టపడే తలలు బయట, నీటిని ఇష్టపడని తోకలు లోపల), అందులో ప్రోటీన్లు తేలుతాయి. O₂ వంటి చిన్న అధ్రువ అణువులు నేరుగా దాటుతాయి (సాధారణ విసరణ); నీరు జల మార్గ ప్రోటీన్ల ద్వారా ద్రవాభిసరణతో కదులుతుంది; అయాన్లు, గ్లూకోజ్‌కు మార్గ లేదా వాహక ప్రోటీన్లు కావాలి (సులభతర విసరణ). ఇవన్నీ ఎక్కువ నుండి తక్కువ గాఢతకు, శక్తి లేకుండా జరుగుతాయి. పంపులు శక్తిని వాడి ప్రవణతకు వ్యతిరేకంగా పదార్థాలను కదిలిస్తాయి (క్రియాశీల రవాణా); పెద్ద కణాలు పుటికల్లో లోపలికి, బయటకు వెళ్తాయి (అంతఃకణ గ్రహణం, బహిఃకణ స్రావం). మైటోకాండ్రియా, హరితరేణువులు బహుశా ఒక ప్రాచీన కణం మింగిన బ్యాక్టీరియా (అంతఃసహజీవనం).",
  "p.m":"రవాణా రకం","p.co":"బయటి గాఢత","p.ci":"లోపలి గాఢత","p.n":"ప్రోటీన్లు / పుటికలు / మైటోకాండ్రియా",
  "mode.diff":"సాధారణ విసరణ","mode.osmo":"ద్రవాభిసరణ","mode.fac":"సులభతర విసరణ","mode.act":"క్రియాశీల రవాణా","mode.ves":"పుటికలు: అంతఃకణ గ్రహణం, బహిఃకణ స్రావం","mode.endo":"అంతఃసహజీవనం",
  "ex.rbc":"🩸 ఎర్ర రక్తకణంలోకి O₂","ex.sport":"🏃 కండర కణంలోకి గ్లూకోజ్ (క్రీడ)","ex.roots":"🌱 మూలకేశాలు ఖనిజాలు తీసుకుంటాయి (పొలం)","ex.wbc":"🦠 శ్వేత రక్తకణం బ్యాక్టీరియాను తింటుంది (ఆసుపత్రి)","ex.origin":"🌊 మైటోకాండ్రియా ఉత్పత్తి (ప్రాచీన సముద్రం)","ex.drip":"💉 సెలైన్ డ్రిప్, ఎర్ర రక్తకణాలు",
  "v.dir":"నికర కదలిక","v.atp":"శక్తి కావాలా?","v.ton":"బయటి ద్రావణం","v.water":"నీరు కదిలే దిశ","v.vol":"కణ ఘనపరిమాణం","v.rate":"దాటిన అణువులు","v.atps":"వాడిన శక్తి అణువులు","v.nves":"పుటికలు","v.area":"చేరిన త్వచం","v.nmito":"మైటోకాండ్రియా",
  "no":"లేదు","dir.in":"కణంలోకి","dir.out":"కణం బయటకు","dir.none":"నికర కదలిక లేదు",
  "ton.hyper":"అతిగాఢత","ton.hypo":"అల్పగాఢత","ton.iso":"సమగాఢత",
  "ans.hyper":"నీరు బయటకు పోతుంది, కణం ముడుచుకుంటుంది","ans.hypo":"నీరు లోపలికి వస్తుంది, జంతు కణం ఉబ్బి పగలవచ్చు","ans.iso":"నీటి నికర కదలిక లేదు",
  "diff1":"బయట {co} mM, లోపల {ci} mM: అణువులు {dir} వ్యాపిస్తాయి, ఎక్కువ నుండి తక్కువ గాఢతకు.",
  "diff2":"సాధారణ విసరణ: చిన్న అధ్రువ అణువులు (O₂, CO₂) ఫాస్ఫోలిపిడ్ల మధ్య నుండి దాటుతాయి. ప్రోటీన్ గానీ, శక్తి గానీ అవసరం లేదు.",
  "diff3":"అడగండి: O₂ ద్విపొరను సులభంగా దాటుతుంది, Na⁺ ఎందుకు దాటలేదు? (తోకలు అధ్రువం; ఆవేశ అయాన్లు వికర్షించబడతాయి.)",
  "osmo1.hyper":"బయట {co} mM, లోపలి {ci} mM కంటే గాఢమైనది (అతిగాఢత): నీరు బయటకు పోయి కణం సుమారు {vol} % కు ముడుచుకుంటుంది.",
  "osmo1.hypo":"బయట {co} mM, లోపలి {ci} mM కంటే పలుచనైనది (అల్పగాఢత): నీరు లోపలికి వచ్చి కణం సుమారు {vol} % కు ఉబ్బుతుంది.",
  "osmo1.iso":"బయట, లోపల రెండూ {co} mM (సమగాఢత): నీరు సమానంగా వస్తూ పోతుంది.",
  "osmo2":"ద్రవాభిసరణ అంటే అర్ధ పారగమ్య త్వచం గుండా, జల మార్గ ప్రోటీన్ల ద్వారా, ఎక్కువ కరిగిన కణాలున్న వైపుకు నీటి విసరణ.",
  "osmo3":"అడగండి: శుద్ధ నీటిలో వృక్ష కణం పగలకుండా ఎందుకు స్ఫీతంగా మారుతుంది? (కణ కవచం అడ్డుకుంటుంది.)",
  "fac1":"{n} వాహక ప్రోటీన్లు సెకనుకు సుమారు {rate} అణువులను {dir} తీసుకెళ్తాయి, అయినా ఎక్కువ నుండి తక్కువ గాఢతకే.",
  "fac2":"సులభతర విసరణ: అయాన్లు, గ్లూకోజ్ వంటి ధ్రువ అణువులు మార్గ లేదా వాహక ప్రోటీన్ల ద్వారా దాటుతాయి. శక్తి వాడదు, కానీ అన్ని వాహకాలు నిండినప్పుడు రేటు స్థిరపడుతుంది.",
  "fac3":"అడగండి: ఇక్కడ గాఢత తేడాను రెట్టింపు చేసినా రేటు రెట్టింపు కాదు. ఎందుకు? (వాహకాలు సంతృప్తమయ్యాయి.)",
  "act1":"{n} పంపులు సెకనుకు {atp} శక్తి అణువులు వాడి పదార్థాలను ప్రవణతకు వ్యతిరేకంగా, బయటి {co} mM నుండి లోపలి {ci} mM కు కదిలిస్తాయి.",
  "act1b":"{n} పంపులు సెకనుకు {atp} శక్తి అణువులు వాడతాయి; ఇక్కడ ప్రవణత ఇప్పటికే లోపలికి ఉంది, అయినా లోపలి గాఢతను స్థిరంగా ఉంచడానికి పంపులు పనిచేస్తూనే ఉంటాయి.",
  "act2":"క్రియాశీల రవాణా: పంపు ప్రోటీన్ శక్తిని వాడి పదార్థాలను తక్కువ నుండి ఎక్కువ గాఢతకు కదిలిస్తుంది. సోడియం–పొటాషియం పంపు ఒక్కో శక్తి అణువుకు 3 Na⁺ బయటకు, 2 K⁺ లోపలికి పంపుతుంది: ఇక్కడ సెకనుకు {na} Na⁺, {k} K⁺.",
  "act3":"అడగండి: ఏదైనా విషం మైటోకాండ్రియా శక్తి తయారీని ఆపితే క్రియాశీల రవాణాకు ఏమవుతుంది?",
  "ves1":"{n} పుటికలు త్వచంతో కలిసి సుమారు {area} µm² త్వచాన్ని చేరుస్తాయి.",
  "ves2":"పెద్ద కణాలు, పెద్ద అణువులు పుటికల్లో ప్రయాణిస్తాయి: అంతఃకణ గ్రహణం వాటిని లోపలికి తెస్తుంది (ఘనాలకు భక్షక కణ చర్య, ద్రవాలకు పానక కణ చర్య); బహిఃకణ స్రావం హార్మోన్లు, ఎంజైమ్‌ల వంటివి విడుదల చేస్తుంది. దీనికి శక్తి కావాలి.",
  "ves3":"అడగండి: బ్యాక్టీరియా విసరణతో శ్వేత రక్తకణంలోకి ఎందుకు వెళ్ళలేదు? (చాలా పెద్దది; త్వచంలో చుట్టాలి.)",
  "endo1":"ఈ కణంలో {n} మైటోకాండ్రియా ఉన్నాయి. ఒక్కోదానికి రెండు త్వచాలు, సొంత వృత్తాకార జన్యు పదార్థం, చిన్న రైబోజోములు ఉంటాయి; ఇది రెండుగా చీలి విభజన చెందుతుంది.",
  "endo2":"అంతఃసహజీవనం: ఒక ప్రాచీన కణం వాయుసహిత బ్యాక్టీరియాను లోపలికి తీసుకుంది (→ మైటోకాండ్రియా), తర్వాత కిరణజన్య బ్యాక్టీరియాను (→ హరితరేణువులు). లోపలి త్వచాలు కణాన్ని విభాగాలుగా కూడా విభజిస్తాయి, ప్రతి విభాగానికి సొంత రసాయన చర్యలు.",
  "endo3":"అడగండి: హరితరేణువు యొక్క ఏ లక్షణాలు మిగతా వృక్ష కణం కంటే బ్యాక్టీరియాను ఎక్కువగా పోలి ఉన్నాయి?",
  "fm":"ద్రవ మొజాయిక్ నమూనా: ఫాస్ఫోలిపిడ్లు పక్కకు జారుతాయి, ప్రోటీన్లు మంచుకొండల్లా తేలుతాయి, కొలెస్ట్రాల్ త్వచాన్ని వంగేలా ఉంచుతుంది, గ్లైకోప్రోటీన్లు గుర్తింపు చిహ్నాలుగా పనిచేస్తాయి.",
  "x.rbc":"ఊపిరితిత్తులలో O₂ వాయుగోణుల నుండి ఎర్ర రక్తకణాలలోకి, CO₂ వ్యతిరేక దిశలో విసరణ చెందుతాయి: పలుచని త్వచాలు, పెద్ద వైశాల్యం దీన్ని వేగంగా ఉంచుతాయి.",
  "x.sport":"వ్యాయామ సమయంలో ఇన్సులిన్, కండర సంకోచం ఎక్కువ గ్లూకోజ్ వాహకాలను త్వచం పైకి తెస్తాయి, కాబట్టి ఎక్కువ గ్లూకోజ్ లోపలికి వస్తుంది.",
  "x.roots":"మట్టి నీటిలో K⁺, నైట్రేట్ మూల కణాల కంటే చాలా తక్కువ, కాబట్టి మూలకేశాలు శక్తి వాడి వాటిని పంపు చేస్తాయి. నీరు నిలిచిన మట్టిలో ఆక్సిజన్ తక్కువ, కాబట్టి వేర్లు తక్కువ శక్తి తయారు చేస్తాయి.",
  "x.wbc":"భక్షక కణాలు బ్యాక్టీరియాను పుటికలో చుట్టి, తర్వాత లైసోజోములు దానితో కలిసి వాటిని జీర్ణం చేస్తాయి. ఇది సాధారణ జీవశాస్త్రం; అనారోగ్యంలో వైద్యుడిని కలవండి.",
  "x.origin":"సుమారు 150 నుండి 200 కోట్ల సంవత్సరాల క్రితం ప్రాచీన కణాలు లోపల బ్యాక్టీరియాను ఉంచుకోవడం మొదలుపెట్టాయి; మైటోకాండ్రియా ఇప్పటికీ సొంత చిన్న వృత్తాకార జన్యు పదార్థాన్ని ఉంచుకున్నాయి.",
  "x.drip":"ఆసుపత్రి సెలైన్ డ్రిప్‌ను రక్తంతో సమగాఢతలో (సుమారు 0.9 % ఉప్పు) తయారు చేస్తారు, కాబట్టి ఎర్ర రక్తకణాలు ముడుచుకోవు, పగలవు. ఇది సాధారణ విజ్ఞానం; వైద్య నిర్ణయాలు వైద్యులవి.",
  "c.out":"బయట","c.in":"లోపల (కణద్రవ్యం)","c.noatp":"శక్తి అవసరం లేదు","c.glyco":"గ్లైకోప్రోటీన్","c.chol":"కొలెస్ట్రాల్","c.phos":"ఫాస్ఫోలిపిడ్",
  "c.endo":"అంతఃకణ గ్రహణం","c.exo":"బహిఃకణ స్రావం","c.phago":"భక్షక కణ చర్య","c.dbl":"రెండు త్వచాలు","c.dna":"సొంత వృత్తాకార జన్యు పదార్థం","c.ribo":"బ్యాక్టీరియా లాంటి చిన్న రైబోజోములు","c.fis":"రెండుగా చీలి విభజన",
  "c.bact":"వాయుసహిత బ్యాక్టీరియా","c.mito":"{n} మైటోకాండ్రియా",
  "c.sdiff":"సాధారణ విసరణ: {dir}, శక్తి అవసరం లేదు","c.sosmo":"బయట {ton}: కణ ఘనపరిమాణం ≈ {vol} %","c.sfac":"{n} వాహకాలు: సెకనుకు {rate} అణువులు","c.sact":"సెకనుకు {atp} శక్తి అణువులు → సెకనుకు {k} K⁺ లోపలికి","c.sves":"పుటికల్లో భారీ రవాణా (శక్తి కావాలి)","c.sendo":"మైటోకాండ్రియా, హరితరేణువులు బ్యాక్టీరియా నుండి వచ్చాయి",
  "q1diff":"బోర్డుపై: ఆక్సిజన్ కణం బయట {co} mM, లోపల {ci} mM. అది ఏ వైపు కదులుతుంది, దీనికి శక్తి కావాలా?",
  "s1diff":"విసరణ ఎక్కువ నుండి తక్కువ గాఢతకు జరుగుతుంది",
  "a1no":"శక్తి అవసరం లేదు",
  "q1osmo":"బోర్డుపై: బయటి ద్రావణం {co} mM, కణం లోపల {ci} mM. బయటి ద్రావణం అతిగాఢతా, అల్పగాఢతా, సమగాఢతా? కణానికి ఏమవుతుంది?",
  "s1osa":"నీరు ఎక్కువ ద్రావిత గాఢత వైపు కదులుతుంది",
  "q1fac":"బోర్డుపై: {n} వాహక ప్రోటీన్లు, గ్లూకోజ్ బయట {co} mM, లోపల {ci} mM. ఒక్కో వాహకం సెకనుకు గరిష్ఠంగా 1000 అణువులు, 5 mM వద్ద సగం నిండుతుంది. సెకనుకు ఎన్ని అణువులు దాటుతాయి?",
  "q1act":"బోర్డుపై: {n} సోడియం–పొటాషియం పంపులు, ఒక్కొక్కటి సెకనుకు 100 చక్రాలు, ఒక్కో చక్రానికి 1 శక్తి అణువుతో 3 Na⁺ బయటకు, 2 K⁺ లోపలికి. సెకనుకు ఎన్ని శక్తి అణువులు, ఎన్ని అయాన్లు?",
  "a1act":"సెకనుకు {atp} శక్తి అణువులు, {k} K⁺ లోపలికి, {na} Na⁺ బయటకు",
  "q1ves":"బోర్డుపై: 100 nm వ్యాసం గల {n} స్రావ పుటికలు త్వచంతో కలుస్తాయి. అవి ఎంత త్వచ వైశాల్యాన్ని చేరుస్తాయి?",
  "q1endo":"బోర్డుపై: ఒక కణంలో {n} మైటోకాండ్రియా ఉన్నాయి. మైటోకాండ్రియా బ్యాక్టీరియా నుండి వచ్చాయనడానికి మూడు ఆధారాలు ఇవ్వండి.",
  "a1endo":"రెండు త్వచాలు, సొంత వృత్తాకార జన్యు పదార్థం, బ్యాక్టీరియా లాంటి రైబోజోములు, రెండుగా చీలి విభజన",
  "q2":"ఎర్ర రక్తకణాలను (లోపల సుమారు 300 mM కరిగిన కణాలు) {s} mM ద్రావణంలో ఉంచారు. వాటికి ఏమవుతుంది?",
  "s2a":"{s} mM ను లోపలి 300 mM తో పోల్చండి",
  "q3.diff":"O₂ వాయుగోణుల నుండి రక్తంలోకి, ఎక్కువ నుండి తక్కువ గాఢతకు, నేరుగా లిపిడ్ ద్విపొర గుండా వెళ్తుంది. ఇది ఏ రకమైన రవాణా?",
  "q3.fac":"గ్లూకోజ్ వాహక ప్రోటీన్ ద్వారా, ఎక్కువ నుండి తక్కువ గాఢతకు, శక్తి లేకుండా కణంలోకి వెళ్తుంది. ఇది ఏ రకమైన రవాణా?",
  "q3.act":"ఒక పంపు శక్తిని వాడి Na⁺ ను నాడీ కణం బయటకు, అది ఇప్పటికే ఎక్కువగా ఉన్న వైపుకు పంపుతుంది. ఇది ఏ రకమైన రవాణా?",
  "q3.ves":"గ్రంథి కణం త్వచ పొట్లాలను ఉపరితలంతో కలిపి ఇన్సులిన్ విడుదల చేస్తుంది. ఇది ఏ రకమైన రవాణా?",
  "s3a":"దిశ (ప్రవణత వెంట లేదా వ్యతిరేకం), ప్రోటీన్ వాడుతుందా, శక్తి వాడుతుందా చూడండి",
  "q4":"సాధారణ విసరణలో రేటు వైశాల్యం × గాఢత తేడా ÷ మందానికి అనులోమానుపాతం. గాఢత తేడా {f} రెట్లు, వైశాల్యం {a} రెట్లు అయితే రేటు ఎలా మారుతుంది?",
  "q5":"హరితరేణువుల ఏ లక్షణాలు అంతఃసహజీవన సిద్ధాంతాన్ని సమర్థిస్తాయి?",
  "a5":"రెండు త్వచాలు, సొంత వృత్తాకార జన్యు పదార్థం, 70S రకం రైబోజోములు, రెండుగా చీలి విభజన"
 },
 ta:{
   "sw.ex_rbc":"நுரையீரலில் ஒரு சிவப்பு இரத்த செல் ஆக்சிஜனைப் பெறுகிறது.","sw.ex_sport":"விளையாட்டின்போது ஒரு தசை செல் ஆற்றலுக்காக குளுக்கோஸை (சர்க்கரை) உள்ளே எடுக்கிறது.","sw.ex_roots":"வயலில் வேர்த்தூவி செல்கள் மண்ணிலிருந்து கனிமங்களை உறிஞ்சுகின்றன.","sw.ex_wbc":"மருத்துவமனை நோயாளி ஒருவரின் உடலில் ஒரு வெள்ளை இரத்த செல் பாக்டீரியாவை விழுங்குகிறது.","sw.ex_origin":"நீண்ட காலத்துக்கு முன் கடலில் ஒரு பெரிய செல் ஒரு சிறிய செல்லை விழுங்கியது.","sw.ex_drip":"ஒரு நோயாளிக்கு நரம்புவழி டிரிப் (சிரைக்குள் திரவம்) ஏற்றப்படுகிறது. சிவப்பு இரத்த செல்களுக்கு என்ன ஆகிறது?","sw.view":"காட்சி: <b>{v}</b>.","sw.idea":"<b>செல் சவ்வு</b> புரதங்கள் கொண்ட மெல்லிய, எண்ணெய் போன்ற தோல். பொருள்கள் நெரிசலான இடத்திலிருந்து (அதிகச் செறிவு) நெரிசல் இல்லாத இடத்துக்குத் தாமாகவே பரவுகின்றன. எதிர்த் திசையில் நகர ஆற்றல் (<b>ATP</b>, செல்லின் ஆற்றல் பொதி) தேவை.","sw.conc":"வெளியே: {co} mM; உள்ளே: {ci} mM (துகள்கள் எவ்வளவு நெரிசலாக உள்ளன என்பதை mM சொல்கிறது).","sw.eq":"இரண்டும் சமம், எனவே <b>நிகர நகர்வு இல்லை</b>.","sw.move":"எனவே அவை <b>{d}</b> நகர்கின்றன, அதிக நெரிசலிலிருந்து குறைவுக்கு, ATP இல்லாமல்.","sw.slip":"ஆக்சிஜன் போன்ற சிறு மூலக்கூறுகள் எண்ணெய்ப் படலத்தின் வழியே நேராக நழுவிச் செல்கின்றன.","sw.doors":"சர்க்கரையும் மின்னூட்டத் துகள்களும் நழுவ முடியாது, எனவே அவை வாயில் புரதங்களைப் (கடத்திகள்) பயன்படுத்துகின்றன: {n} வாயில்கள் வினாடிக்குச் சுமார் <b>{f}</b> மூலக்கூறுகளைக் கடத்துகின்றன. எல்லா வாயில்களும் வேலையில் இருக்கும்போது வேகம் கூடுவது நின்றுவிடும்.","sw.osmo":"கரைந்த துகள்கள் அதிகம் உள்ள பக்கத்தை நோக்கி நீர் நகர்கிறது (<b>சவ்வூடுபரவல்</b>). வெளியே {co} mM, உள்ளே {ci} mM.","sw.iso":"இரு பக்கங்களும் சமம் (சம செறிவு), எனவே நீர் சமமாக உள்ளேயும் வெளியேயும் செல்கிறது: செல் தன் வடிவத்தை வைத்துக்கொள்கிறது.","sw.hyper":"வெளியே அதிக நெரிசல் ({t}), எனவே நீர் <b>{d}</b> நகர்கிறது: செல் தன் அளவில் சுமார் <b>{v} %</b> அளவுக்கு சுருங்குகிறது.","sw.hypo":"வெளியே குறைந்த நெரிசல் ({t}), எனவே நீர் <b>{d}</b> நகர்கிறது: செல் தன் அளவில் சுமார் <b>{v} %</b> அளவுக்கு வீங்குகிறது.","sw.drip":"அதனால்தான் டிரிப்புகள் இரத்தத்துக்கு ஒத்ததாக அமைக்கப்படுகின்றன; மருத்துவர்களும் செவிலியர்களும் மட்டுமே அவற்றை ஏற்றுவார்கள்.","sw.pump":"<b>பம்ப்</b> புரதங்கள் துகள்களைக் குறைந்த நெரிசலிலிருந்து அதிக நெரிசலுக்கும் தள்ளுகின்றன (வெளியே {co} mM, உள்ளே {ci} mM). இதற்கு ATP செலவாகிறது.","sw.atp":"{n} பம்புகள் × வினாடிக்கு 100 = வினாடிக்கு <b>{a} ATP</b>. ஒவ்வொரு ATP மூலக்கூறும் 3 சோடியத்தை வெளியே அனுப்பி 2 பொட்டாசியத்தை உள்ளே கொண்டுவருகிறது: ஒவ்வொரு வினாடியும் {na} வெளியே, {k} உள்ளே.","sw.ves":"பெரிய பொருள்கள் வாயில்களுக்கு மிகப் பெரியவை, எனவே சவ்வு அவற்றை உள்ளே கொண்டுவர அல்லது வெளியே அனுப்ப ஒரு குமிழில் (<b>கொப்புளம்</b>) சுற்றுகிறது.","sw.area":"ஒவ்வொரு குமிழும் சுமார் 0.031 µm² சவ்வைப் பயன்படுத்துகிறது (µm: ஒரு மீட்டரில் பத்து லட்சத்தில் ஒரு பங்கு): {n} × 0.031 ≈ <b>{a} µm²</b>.","sw.endo":"ஒரு பெரிய செல் ஒருமுறை செரிக்கப்படாத ஒரு பாக்டீரியத்தை விழுங்கியது என்று அறிவியலாளர்கள் நினைக்கிறார்கள். அது அங்கேயே தங்கி, செல்லின் மின் நிலையமான <b>மைட்டோகாண்ட்ரியா</b> ஆனது (அகக்கூட்டுயிர்).","sw.mito":"இங்கே செல்லில் <b>{n}</b> மைட்டோகாண்ட்ரியாக்கள் உள்ளன. சான்றுகள்: அவற்றுக்குச் சொந்த DNA உண்டு, பாக்டீரியாவைப் போல இரண்டாகப் பிரிகின்றன.","sw.try_diff":"செய்து பார்: உள்ளே நழுவியை வெளியே நழுவியை விடப் பெரிதாக்கி, அம்பு \"செல்லுக்கு வெளியே\" எனத் திரும்புவதைப் பார்.","sw.try_fac":"செய்து பார்: \"புரதங்கள்\" நழுவியை உயர்த்தி, வீதம் கூடுவதைப் பார்.","sw.try_osmo":"செய்து பார்: வெளியே நழுவியை உள்ளே நழுவிக்கு மேலும் கீழும் நகர்த்தி, செல் சுருங்குவதையும் வீங்குவதையும் பார்.","sw.try_act":"செய்து பார்: \"புரதங்கள்\" நழுவியை உயர்த்தி, பொன்னிற ATP குறி வேகமாக எண்ணுவதைப் பார்.","sw.try_ves":"செய்து பார்: கொப்புளங்களின் எண்ணிக்கையை மாற்றி, பொன்னிறப் பரப்புக் குறியைப் பார்.","sw.try_endo":"செய்து பார்: \"கடத்தல் வகை\" தேர்வை மாற்றி, பொருள்கள் கடக்கும் மற்ற வழிகளைப் பார்.",
  "short":"செயலற்ற ↓ சரிவு · செயல்மிகு ↑ (ATP)",
  "name":"சவ்வின் அமைப்பும் கடத்தலும்",
  "fsub":"திரவ மொசைக்: புரதங்கள், கொலஸ்ட்ரால், கிளைக்கோபுரதங்களுடன் பாஸ்போலிப்பிட் இரட்டை அடுக்கு; செயலற்ற கடத்தல் செறிவுச் சரிவின் வழியே, செயல்மிகு கடத்தல் ஆற்றலுடன் சரிவுக்கு எதிராக",
  "idea":"செல் சவ்வு ஒரு திரவ மொசைக்: பாஸ்போலிப்பிட் இரட்டை அடுக்கு (நீர் விரும்பும் தலைகள் வெளியே, நீர் வெறுக்கும் வால்கள் உள்ளே), அதில் புரதங்கள் மிதக்கின்றன. O₂ போன்ற சிறிய முனைவற்ற மூலக்கூறுகள் நேரடியாகக் கடக்கின்றன (எளிய பரவல்); நீர் நீர்வழிப் புரதங்கள் வழியே சவ்வூடுபரவலால் நகர்கிறது; அயனிகளுக்கும் குளுக்கோஸுக்கும் வழிப் புரதங்கள் அல்லது கடத்திப் புரதங்கள் தேவை (எளிதாக்கப்பட்ட பரவல்). இவை அனைத்தும் அதிகச் செறிவிலிருந்து குறைந்த செறிவுக்கு, ஆற்றல் இன்றி நடக்கின்றன. பம்புகள் ஆற்றலைப் பயன்படுத்திச் சரிவுக்கு எதிராகப் பொருள்களை நகர்த்துகின்றன (செயல்மிகு கடத்தல்); பெரிய துகள்கள் கொப்புளங்களில் உள்ளே, வெளியே செல்கின்றன (அகவிழுங்கல், புறச்சுரப்பு). மைட்டோகாண்ட்ரியாவும் பசுங்கணிகங்களும் பழங்கால செல் விழுங்கிய பாக்டீரியாக்களாக இருக்கலாம் (அகக்கூட்டுயிர்).",
  "p.m":"கடத்தல் வகை","p.co":"வெளியே செறிவு","p.ci":"உள்ளே செறிவு","p.n":"புரதங்கள் / கொப்புளங்கள் / மைட்டோகாண்ட்ரியா",
  "mode.diff":"எளிய பரவல்","mode.osmo":"சவ்வூடுபரவல்","mode.fac":"எளிதாக்கப்பட்ட பரவல்","mode.act":"செயல்மிகு கடத்தல்","mode.ves":"கொப்புளங்கள்: அகவிழுங்கல், புறச்சுரப்பு","mode.endo":"அகக்கூட்டுயிர்",
  "ex.rbc":"🩸 இரத்தச் சிவப்பணுவுக்குள் O₂","ex.sport":"🏃 தசை செல்லுக்குள் குளுக்கோஸ் (விளையாட்டு)","ex.roots":"🌱 வேர்த்தூவிகள் கனிமங்களை எடுக்கின்றன (வயல்)","ex.wbc":"🦠 வெள்ளையணு பாக்டீரியாவை விழுங்குகிறது (மருத்துவமனை)","ex.origin":"🌊 மைட்டோகாண்ட்ரியாவின் தோற்றம் (பழங்காலக் கடல்)","ex.drip":"💉 சொட்டு நீரும் சிவப்பணுக்களும்",
  "v.dir":"நிகர நகர்வு","v.atp":"ஆற்றல் தேவையா?","v.ton":"வெளிக் கரைசல்","v.water":"நீர் நகரும் திசை","v.vol":"செல் கனஅளவு","v.rate":"கடந்த மூலக்கூறுகள்","v.atps":"பயன்பட்ட ஆற்றல் மூலக்கூறுகள்","v.nves":"கொப்புளங்கள்","v.area":"சேர்ந்த சவ்வு","v.nmito":"மைட்டோகாண்ட்ரியா",
  "no":"இல்லை","dir.in":"செல்லுக்குள்","dir.out":"செல்லுக்கு வெளியே","dir.none":"நிகர நகர்வு இல்லை",
  "ton.hyper":"மிகை செறிவுக் கரைசல்","ton.hypo":"குறை செறிவுக் கரைசல்","ton.iso":"சம செறிவுக் கரைசல்",
  "ans.hyper":"நீர் வெளியேறுகிறது, செல் சுருங்குகிறது","ans.hypo":"நீர் உள்ளே வருகிறது, விலங்கு செல் வீங்கி வெடிக்கலாம்","ans.iso":"நீரின் நிகர நகர்வு இல்லை",
  "diff1":"வெளியே {co} mM, உள்ளே {ci} mM: மூலக்கூறுகள் {dir} பரவுகின்றன, அதிகச் செறிவிலிருந்து குறைந்த செறிவுக்கு.",
  "diff2":"எளிய பரவல்: சிறிய முனைவற்ற மூலக்கூறுகள் (O₂, CO₂) பாஸ்போலிப்பிட்களுக்கு இடையே நழுவுகின்றன. புரதமோ ஆற்றலோ தேவையில்லை.",
  "diff3":"கேளுங்கள்: O₂ இரட்டை அடுக்கை எளிதாகக் கடக்கிறது, Na⁺ ஏன் கடக்க முடியாது? (வால்கள் முனைவற்றவை; மின்னூட்ட அயனிகள் விலக்கப்படுகின்றன.)",
  "osmo1.hyper":"வெளியே {co} mM, உள்ளே {ci} mM ஐ விடச் செறிவானது (மிகை செறிவு): நீர் வெளியேறி செல் சுமார் {vol} % ஆகச் சுருங்குகிறது.",
  "osmo1.hypo":"வெளியே {co} mM, உள்ளே {ci} mM ஐ விட நீர்த்தது (குறை செறிவு): நீர் உள்ளே வந்து செல் சுமார் {vol} % ஆக வீங்குகிறது.",
  "osmo1.iso":"வெளியும் உள்ளும் {co} mM (சம செறிவு): நீர் சமமாக வந்து போகிறது.",
  "osmo2":"சவ்வூடுபரவல் என்பது அரைகடத்து சவ்வின் வழியே, நீர்வழிப் புரதங்கள் ஊடாக, அதிகக் கரைந்த துகள்கள் உள்ள பக்கம் நீர் பரவுவது.",
  "osmo3":"கேளுங்கள்: தூய நீரில் தாவர செல் வெடிக்காமல் ஏன் விறைப்பாகிறது? (செல் சுவர் தடுக்கிறது.)",
  "fac1":"{n} கடத்திப் புரதங்கள் வினாடிக்கு சுமார் {rate} மூலக்கூறுகளை {dir} கொண்டு செல்கின்றன, அதுவும் அதிகத்திலிருந்து குறைந்த செறிவுக்கே.",
  "fac2":"எளிதாக்கப்பட்ட பரவல்: அயனிகளும் குளுக்கோஸ் போன்ற முனைவுள்ள மூலக்கூறுகளும் வழிப் புரதங்கள் அல்லது கடத்திப் புரதங்கள் வழியே கடக்கின்றன. ஆற்றல் தேவையில்லை, ஆனால் எல்லாக் கடத்திகளும் நிரம்பியதும் வேகம் நிலைக்கு வருகிறது.",
  "fac3":"கேளுங்கள்: இங்கே செறிவு வேறுபாட்டை இரட்டித்தாலும் வேகம் இரட்டிப்பதில்லை. ஏன்? (கடத்திகள் நிறைவுற்றுள்ளன.)",
  "act1":"{n} பம்புகள் வினாடிக்கு {atp} ஆற்றல் மூலக்கூறுகளைப் பயன்படுத்தி, வெளியே {co} mM இலிருந்து உள்ளே {ci} mM க்கு, சரிவுக்கு எதிராகப் பொருள்களை நகர்த்துகின்றன.",
  "act1b":"{n} பம்புகள் வினாடிக்கு {atp} ஆற்றல் மூலக்கூறுகளைப் பயன்படுத்துகின்றன; இங்கே சரிவு ஏற்கெனவே உள்நோக்கி உள்ளது, ஆனாலும் உள் செறிவை நிலையாக வைக்க பம்புகள் இயங்குகின்றன.",
  "act2":"செயல்மிகு கடத்தல்: பம்ப் புரதம் ஆற்றலைப் பயன்படுத்தி குறைந்த செறிவிலிருந்து அதிகச் செறிவுக்குப் பொருள்களை நகர்த்துகிறது. சோடியம்–பொட்டாசியம் பம்ப் ஒவ்வொரு ஆற்றல் மூலக்கூறுக்கும் 3 Na⁺ ஐ வெளியேயும் 2 K⁺ ஐ உள்ளேயும் அனுப்புகிறது: இங்கே வினாடிக்கு {na} Na⁺, {k} K⁺.",
  "act3":"கேளுங்கள்: ஒரு நஞ்சு மைட்டோகாண்ட்ரியாவின் ஆற்றல் உற்பத்தியை நிறுத்தினால் செயல்மிகு கடத்தலுக்கு என்ன ஆகும்?",
  "ves1":"{n} கொப்புளங்கள் சவ்வுடன் இணைந்து சுமார் {area} µm² சவ்வைச் சேர்க்கின்றன.",
  "ves2":"பெரிய துகள்களும் பெரிய மூலக்கூறுகளும் கொப்புளங்களில் பயணிக்கின்றன: அகவிழுங்கல் அவற்றை உள்ளே கொண்டுவருகிறது (திண்மங்களுக்குச் செல் விழுங்கல், நீர்மங்களுக்குச் செல் பருகல்); புறச்சுரப்பு ஹார்மோன்கள், நொதிகள் போன்றவற்றை வெளியிடுகிறது. இதற்கு ஆற்றல் தேவை.",
  "ves3":"கேளுங்கள்: பாக்டீரியா பரவல் மூலம் வெள்ளையணுவுக்குள் ஏன் போக முடியாது? (மிகப் பெரியது; சவ்வில் சுற்றப்பட வேண்டும்.)",
  "endo1":"இந்த செல்லில் {n} மைட்டோகாண்ட்ரியா உள்ளன. ஒவ்வொன்றிலும் இரண்டு சவ்வுகள், சொந்த வட்ட மரபுப் பொருள், சிறிய ரைபோசோம்கள் உள்ளன; இது இரண்டாகப் பிளந்து பெருகுகிறது.",
  "endo2":"அகக்கூட்டுயிர்: ஒரு பழங்கால செல் காற்றுவாழ் பாக்டீரியாவை உள்ளே எடுத்தது (→ மைட்டோகாண்ட்ரியா), பின்னர் ஒளிச்சேர்க்கை பாக்டீரியாவை (→ பசுங்கணிகங்கள்). உட்சவ்வுகள் செல்லைப் பெட்டிகளாகவும் பிரிக்கின்றன, ஒவ்வொன்றுக்கும் தனி வேதியியல்.",
  "endo3":"கேளுங்கள்: பசுங்கணிகத்தின் எந்தப் பண்புகள் மற்ற தாவர செல்லை விட பாக்டீரியாவைப் போல் உள்ளன?",
  "fm":"திரவ மொசைக் மாதிரி: பாஸ்போலிப்பிட்கள் பக்கவாட்டில் நகர்கின்றன, புரதங்கள் பனிப்பாறைகள் போல் மிதக்கின்றன, கொலஸ்ட்ரால் சவ்வை நெகிழ்வாக வைக்கிறது, கிளைக்கோபுரதங்கள் அடையாளக் குறிகளாகச் செயல்படுகின்றன.",
  "x.rbc":"நுரையீரலில் O₂ காற்றுப்பைகளிலிருந்து சிவப்பணுக்களுக்குள்ளும் CO₂ எதிர்த்திசையிலும் பரவுகின்றன: மெல்லிய சவ்வுகளும் பெரிய பரப்பும் இதை விரைவாக்குகின்றன.",
  "x.sport":"உடற்பயிற்சியின்போது இன்சுலினும் தசைச் சுருக்கமும் அதிக குளுக்கோஸ் கடத்திகளைச் சவ்வுக்குக் கொண்டுவருகின்றன, எனவே அதிக குளுக்கோஸ் உள்ளே செல்கிறது.",
  "x.roots":"மண் நீரில் K⁺, நைட்ரேட் வேர் செல்களை விட மிகக் குறைவு, எனவே வேர்த்தூவிகள் ஆற்றலைப் பயன்படுத்தி அவற்றை உள்ளிழுக்கின்றன. நீர் தேங்கிய மண்ணில் ஆக்சிஜன் குறைவு, எனவே வேர்கள் குறைந்த ஆற்றலே உருவாக்குகின்றன.",
  "x.wbc":"விழுங்கு செல்கள் பாக்டீரியாவைக் கொப்புளத்தில் சுற்றுகின்றன, பின் லைசோசோம்கள் அதனுடன் இணைந்து செரிக்கின்றன. இது பொது உயிரியல்; நோயுற்றால் மருத்துவரை அணுகவும்.",
  "x.origin":"சுமார் 150 முதல் 200 கோடி ஆண்டுகளுக்கு முன் தொடக்க கால செல்கள் உள்ளே பாக்டீரியாவை வைத்துக்கொள்ளத் தொடங்கின; மைட்டோகாண்ட்ரியா இன்னும் தனக்கென ஒரு சிறிய வட்ட மரபுப் பொருளை வைத்துள்ளது.",
  "x.drip":"மருத்துவமனைச் சொட்டு நீர் இரத்தத்துடன் சம செறிவாக (சுமார் 0.9 % உப்பு) தயாரிக்கப்படுகிறது, எனவே சிவப்பணுக்கள் சுருங்குவதும் வெடிப்பதும் இல்லை. இது பொது அறிவியல்; மருத்துவ முடிவுகள் மருத்துவர்களுடையவை.",
  "c.out":"வெளியே","c.in":"உள்ளே (சைட்டோபிளாசம்)","c.noatp":"ஆற்றல் தேவையில்லை","c.glyco":"கிளைக்கோபுரதம்","c.chol":"கொலஸ்ட்ரால்","c.phos":"பாஸ்போலிப்பிட்",
  "c.endo":"அகவிழுங்கல்","c.exo":"புறச்சுரப்பு","c.phago":"செல் விழுங்கல்","c.dbl":"இரண்டு சவ்வுகள்","c.dna":"சொந்த வட்ட மரபுப் பொருள்","c.ribo":"பாக்டீரியா போன்ற சிறிய ரைபோசோம்கள்","c.fis":"இரண்டாகப் பிளந்து பெருகுதல்",
  "c.bact":"காற்றுவாழ் பாக்டீரியா","c.mito":"{n} மைட்டோகாண்ட்ரியா",
  "c.sdiff":"எளிய பரவல்: {dir}, ஆற்றல் இல்லை","c.sosmo":"வெளியே {ton}: செல் கனஅளவு ≈ {vol} %","c.sfac":"{n} கடத்திகள்: வினாடிக்கு {rate} மூலக்கூறுகள்","c.sact":"வினாடிக்கு {atp} ஆற்றல் மூலக்கூறுகள் → வினாடிக்கு {k} K⁺ உள்ளே","c.sves":"கொப்புளங்களில் மொத்தக் கடத்தல் (ஆற்றல் தேவை)","c.sendo":"மைட்டோகாண்ட்ரியா, பசுங்கணிகங்கள் பாக்டீரியாவிலிருந்து வந்தவை",
  "q1diff":"பலகையில்: ஆக்சிஜன் செல்லுக்கு வெளியே {co} mM, உள்ளே {ci} mM. அது எந்தத் திசையில் நகரும், இதற்கு ஆற்றல் தேவையா?",
  "s1diff":"பரவல் அதிகச் செறிவிலிருந்து குறைந்த செறிவுக்கு நடக்கிறது",
  "a1no":"ஆற்றல் தேவையில்லை",
  "q1osmo":"பலகையில்: வெளிக் கரைசல் {co} mM, செல் உள்ளே {ci} mM. வெளிக் கரைசல் மிகை, குறை அல்லது சம செறிவா, செல்லுக்கு என்ன ஆகும்?",
  "s1osa":"நீர் அதிகக் கரைபொருள் செறிவு நோக்கி நகர்கிறது",
  "q1fac":"பலகையில்: {n} கடத்திப் புரதங்கள், குளுக்கோஸ் வெளியே {co} mM, உள்ளே {ci} mM. ஒவ்வொரு கடத்தியும் வினாடிக்கு அதிகபட்சம் 1000 மூலக்கூறுகள், 5 mM இல் பாதி நிரம்பும். வினாடிக்கு எத்தனை மூலக்கூறுகள் கடக்கும்?",
  "q1act":"பலகையில்: {n} சோடியம்–பொட்டாசியம் பம்புகள், ஒவ்வொன்றும் வினாடிக்கு 100 சுழற்சிகள், ஒவ்வொரு சுழற்சிக்கும் 1 ஆற்றல் மூலக்கூறால் 3 Na⁺ வெளியே, 2 K⁺ உள்ளே. வினாடிக்கு எவ்வளவு ஆற்றல் மூலக்கூறுகள், எத்தனை அயனிகள்?",
  "a1act":"வினாடிக்கு {atp} ஆற்றல் மூலக்கூறுகள், {k} K⁺ உள்ளே, {na} Na⁺ வெளியே",
  "q1ves":"பலகையில்: 100 nm விட்டமுள்ள {n} சுரப்புக் கொப்புளங்கள் சவ்வுடன் இணைகின்றன. அவை எவ்வளவு சவ்வுப் பரப்பைச் சேர்க்கின்றன?",
  "q1endo":"பலகையில்: ஒரு செல்லில் {n} மைட்டோகாண்ட்ரியா உள்ளன. மைட்டோகாண்ட்ரியா பாக்டீரியாவிலிருந்து வந்தன என்பதற்கு மூன்று சான்றுகள் தருக.",
  "a1endo":"இரண்டு சவ்வுகள், சொந்த வட்ட மரபுப் பொருள், பாக்டீரியா போன்ற ரைபோசோம்கள், இரண்டாகப் பிளந்து பெருகுதல்",
  "q2":"சிவப்பணுக்கள் (உள்ளே சுமார் 300 mM கரைந்த துகள்கள்) {s} mM கரைசலில் வைக்கப்படுகின்றன. அவற்றுக்கு என்ன ஆகும்?",
  "s2a":"{s} mM ஐ உள்ளே உள்ள 300 mM உடன் ஒப்பிடுக",
  "q3.diff":"O₂ காற்றுப்பைகளிலிருந்து இரத்தத்துக்கு, அதிகத்திலிருந்து குறைந்த செறிவுக்கு, நேரடியாக லிப்பிட் இரட்டை அடுக்கு வழியே செல்கிறது. இது எந்த வகைக் கடத்தல்?",
  "q3.fac":"குளுக்கோஸ் கடத்திப் புரதம் வழியே, அதிகத்திலிருந்து குறைந்த செறிவுக்கு, ஆற்றல் இன்றி செல்லுக்குள் செல்கிறது. இது எந்த வகைக் கடத்தல்?",
  "q3.act":"ஒரு பம்ப் ஆற்றலைப் பயன்படுத்தி Na⁺ ஐ நரம்பு செல்லிலிருந்து, ஏற்கெனவே அது அதிகமாக உள்ள வெளிப்பக்கம் அனுப்புகிறது. இது எந்த வகைக் கடத்தல்?",
  "q3.ves":"ஒரு சுரப்பி செல் சவ்வுப் பொதிகளைப் பரப்புடன் இணைத்து இன்சுலினை வெளியிடுகிறது. இது எந்த வகைக் கடத்தல்?",
  "s3a":"திசை (சரிவின் வழியா எதிராகவா), புரதம் தேவையா, ஆற்றல் தேவையா என்று பாருங்கள்",
  "q4":"எளிய பரவலில் வேகம் பரப்பு × செறிவு வேறுபாடு ÷ தடிமனுக்கு நேர்விகிதம். செறிவு வேறுபாடு {f} மடங்கும் பரப்பு {a} மடங்கும் ஆனால் வேகம் எப்படி மாறும்?",
  "q5":"பசுங்கணிகங்களின் எந்தப் பண்புகள் அகக்கூட்டுயிர் கொள்கையை ஆதரிக்கின்றன?",
  "a5":"இரண்டு சவ்வுகள், சொந்த வட்ட மரபுப் பொருள், 70S வகை ரைபோசோம்கள், இரண்டாகப் பிளந்து பெருகுதல்"
 },
 kn:{
   "sw.ex_rbc":"ಶ್ವಾಸಕೋಶದಲ್ಲಿ ಒಂದು ಕೆಂಪು ರಕ್ತಕಣ ಆಕ್ಸಿಜನ್ ಪಡೆಯುತ್ತದೆ.","sw.ex_sport":"ಆಟದ ವೇಳೆ ಒಂದು ಸ್ನಾಯು ಕೋಶ ಶಕ್ತಿಗಾಗಿ ಗ್ಲೂಕೋಸ್ (ಸಕ್ಕರೆ) ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ.","sw.ex_roots":"ಹೊಲದಲ್ಲಿ ಬೇರುಕೂದಲಿನ ಕೋಶಗಳು ಮಣ್ಣಿನಿಂದ ಖನಿಜಗಳನ್ನು ಹೀರುತ್ತವೆ.","sw.ex_wbc":"ಆಸ್ಪತ್ರೆಯ ಒಬ್ಬ ರೋಗಿಯಲ್ಲಿ ಒಂದು ಬಿಳಿ ರಕ್ತಕಣ ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ನುಂಗುತ್ತದೆ.","sw.ex_origin":"ಬಹಳ ಹಿಂದೆ ಸಮುದ್ರದಲ್ಲಿ ಒಂದು ದೊಡ್ಡ ಕೋಶ ಒಂದು ಚಿಕ್ಕ ಕೋಶವನ್ನು ನುಂಗಿತು.","sw.ex_drip":"ಒಬ್ಬ ರೋಗಿಗೆ ಅಭಿಧಮನಿ ಡ್ರಿಪ್ (ನರದೊಳಗೆ ದ್ರವ) ಕೊಡುತ್ತಾರೆ. ಕೆಂಪು ರಕ್ತಕಣಗಳಿಗೆ ಏನಾಗುತ್ತದೆ?","sw.view":"ನೋಟ: <b>{v}</b>.","sw.idea":"<b>ಕೋಶಪೊರೆ</b> ಪ್ರೋಟೀನ್‌ಗಳಿರುವ ತೆಳುವಾದ, ಎಣ್ಣೆಯಂತಹ ಚರ್ಮ. ವಸ್ತುಗಳು ದಟ್ಟವಾಗಿರುವ ಜಾಗದಿಂದ (ಹೆಚ್ಚು ಸಾಂದ್ರತೆ) ದಟ್ಟವಿಲ್ಲದ ಜಾಗಕ್ಕೆ ತಾವಾಗಿಯೇ ಹರಡುತ್ತವೆ. ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ ಚಲಿಸಲು ಶಕ್ತಿ (<b>ATP</b>, ಕೋಶದ ಶಕ್ತಿ ಪೊಟ್ಟಣ) ಬೇಕು.","sw.conc":"ಹೊರಗೆ: {co} mM; ಒಳಗೆ: {ci} mM (ಕಣಗಳು ಎಷ್ಟು ದಟ್ಟವಾಗಿವೆ ಎಂದು mM ಹೇಳುತ್ತದೆ).","sw.eq":"ಎರಡೂ ಸಮ, ಆದ್ದರಿಂದ <b>ನಿವ್ವಳ ಚಲನೆ ಇಲ್ಲ</b>.","sw.move":"ಆದ್ದರಿಂದ ಅವು <b>{d}</b> ಚಲಿಸುತ್ತವೆ, ಹೆಚ್ಚು ದಟ್ಟದಿಂದ ಕಡಿಮೆಗೆ, ATP ಇಲ್ಲದೆ.","sw.slip":"ಆಕ್ಸಿಜನ್‌ನಂತಹ ಚಿಕ್ಕ ಅಣುಗಳು ಎಣ್ಣೆಯ ಪದರದ ಮೂಲಕ ನೇರವಾಗಿ ಜಾರುತ್ತವೆ.","sw.doors":"ಸಕ್ಕರೆ ಮತ್ತು ಆವೇಶಿತ ಕಣಗಳು ಜಾರಲಾರವು, ಆದ್ದರಿಂದ ಅವು ಬಾಗಿಲು ಪ್ರೋಟೀನ್‌ಗಳನ್ನು (ವಾಹಕಗಳು) ಬಳಸುತ್ತವೆ: {n} ಬಾಗಿಲುಗಳು ಸೆಕೆಂಡಿಗೆ ಸುಮಾರು <b>{f}</b> ಅಣುಗಳನ್ನು ಸಾಗಿಸುತ್ತವೆ. ಎಲ್ಲ ಬಾಗಿಲುಗಳೂ ಕಾರ್ಯನಿರತವಾದಾಗ ವೇಗ ಏರುವುದು ನಿಲ್ಲುತ್ತದೆ.","sw.osmo":"ಕರಗಿದ ಕಣಗಳು ಹೆಚ್ಚಿರುವ ಕಡೆಗೆ ನೀರು ಚಲಿಸುತ್ತದೆ (<b>ಅಭಿಸರಣ</b>). ಹೊರಗೆ {co} mM, ಒಳಗೆ {ci} mM.","sw.iso":"ಎರಡೂ ಕಡೆ ಸಮ (ಸಮ ಸಾರತೆ), ಆದ್ದರಿಂದ ನೀರು ಸಮವಾಗಿ ಒಳಗೂ ಹೊರಗೂ ಹೋಗುತ್ತದೆ: ಕೋಶ ತನ್ನ ಆಕಾರ ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ.","sw.hyper":"ಹೊರಗೆ ಹೆಚ್ಚು ದಟ್ಟ ({t}), ಆದ್ದರಿಂದ ನೀರು <b>{d}</b> ಚಲಿಸುತ್ತದೆ: ಕೋಶ ತನ್ನ ಗಾತ್ರದ ಸುಮಾರು <b>{v} %</b> ಮಟ್ಟಕ್ಕೆ ಕುಗ್ಗುತ್ತದೆ.","sw.hypo":"ಹೊರಗೆ ಕಡಿಮೆ ದಟ್ಟ ({t}), ಆದ್ದರಿಂದ ನೀರು <b>{d}</b> ಚಲಿಸುತ್ತದೆ: ಕೋಶ ತನ್ನ ಗಾತ್ರದ ಸುಮಾರು <b>{v} %</b> ಮಟ್ಟಕ್ಕೆ ಊದುತ್ತದೆ.","sw.drip":"ಅದಕ್ಕೇ ಡ್ರಿಪ್‌ಗಳನ್ನು ರಕ್ತಕ್ಕೆ ಹೊಂದುವಂತೆ ಮಾಡುತ್ತಾರೆ; ವೈದ್ಯರು ಮತ್ತು ದಾದಿಯರು ಮಾತ್ರ ಅವನ್ನು ಹಾಕುತ್ತಾರೆ.","sw.pump":"<b>ಪಂಪ್</b> ಪ್ರೋಟೀನ್‌ಗಳು ಕಣಗಳನ್ನು ಕಡಿಮೆ ದಟ್ಟದಿಂದ ಹೆಚ್ಚು ದಟ್ಟದ ಕಡೆಗೂ ತಳ್ಳುತ್ತವೆ (ಹೊರಗೆ {co} mM, ಒಳಗೆ {ci} mM). ಇದಕ್ಕೆ ATP ಖರ್ಚಾಗುತ್ತದೆ.","sw.atp":"{n} ಪಂಪ್‌ಗಳು × ಸೆಕೆಂಡಿಗೆ 100 = ಸೆಕೆಂಡಿಗೆ <b>{a} ATP</b>. ಪ್ರತಿ ATP 3 ಸೋಡಿಯಂ ಹೊರಗೆ ಕಳುಹಿಸಿ 2 ಪೊಟ್ಯಾಸಿಯಂ ಒಳಗೆ ತರುತ್ತದೆ: ಪ್ರತಿ ಸೆಕೆಂಡು {na} ಹೊರಗೆ, {k} ಒಳಗೆ.","sw.ves":"ದೊಡ್ಡ ವಸ್ತುಗಳು ಬಾಗಿಲುಗಳಿಗೆ ತುಂಬಾ ದೊಡ್ಡವು, ಆದ್ದರಿಂದ ಪೊರೆ ಅವನ್ನು ಒಳಗೆ ತರಲು ಅಥವಾ ಹೊರಗೆ ಕಳುಹಿಸಲು ಒಂದು ಗುಳ್ಳೆಯಲ್ಲಿ (<b>ಕೋಶಕ</b>) ಸುತ್ತುತ್ತದೆ.","sw.area":"ಪ್ರತಿ ಗುಳ್ಳೆ ಸುಮಾರು 0.031 µm² ಪೊರೆ ಬಳಸುತ್ತದೆ (µm: ಮೀಟರ್‌ನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ): {n} × 0.031 ≈ <b>{a} µm²</b>.","sw.endo":"ಒಂದು ದೊಡ್ಡ ಕೋಶ ಒಮ್ಮೆ ಜೀರ್ಣವಾಗದ ಒಂದು ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ನುಂಗಿತು ಎಂದು ವಿಜ್ಞಾನಿಗಳು ಭಾವಿಸುತ್ತಾರೆ. ಅದು ಅಲ್ಲೇ ಉಳಿದು ಕೋಶದ ವಿದ್ಯುತ್ ಕೇಂದ್ರವಾದ <b>ಮೈಟೋಕಾಂಡ್ರಿಯ</b> ಆಯಿತು (ಅಂತಃಸಹಜೀವನ).","sw.mito":"ಇಲ್ಲಿ ಕೋಶದಲ್ಲಿ <b>{n}</b> ಮೈಟೋಕಾಂಡ್ರಿಯಗಳಿವೆ. ಸುಳಿವುಗಳು: ಅವಕ್ಕೆ ಸ್ವಂತ DNA ಇದೆ, ಬ್ಯಾಕ್ಟೀರಿಯಾದಂತೆ ಎರಡಾಗಿ ವಿಭಜಿಸುತ್ತವೆ.","sw.try_diff":"ಮಾಡಿ ನೋಡು: ಒಳಗಿನ ಸ್ಲೈಡರ್ ಅನ್ನು ಹೊರಗಿನದಕ್ಕಿಂತ ದೊಡ್ಡದು ಮಾಡಿ, ಬಾಣ \"ಕೋಶದಿಂದ ಹೊರಗೆ\" ಎಂದು ತಿರುಗುವುದನ್ನು ನೋಡು.","sw.try_fac":"ಮಾಡಿ ನೋಡು: \"ಪ್ರೋಟೀನ್‌ಗಳು\" ಸ್ಲೈಡರ್ ಏರಿಸಿ, ದರ ಏರುವುದನ್ನು ನೋಡು.","sw.try_osmo":"ಮಾಡಿ ನೋಡು: ಹೊರಗಿನ ಸ್ಲೈಡರ್ ಅನ್ನು ಒಳಗಿನದಕ್ಕಿಂತ ಮೇಲೆ ಮತ್ತು ಕೆಳಗೆ ಸರಿಸಿ, ಕೋಶ ಕುಗ್ಗುವುದನ್ನು ಮತ್ತು ಊದುವುದನ್ನು ನೋಡು.","sw.try_act":"ಮಾಡಿ ನೋಡು: \"ಪ್ರೋಟೀನ್‌ಗಳು\" ಸ್ಲೈಡರ್ ಏರಿಸಿ, ಚಿನ್ನದ ATP ಗುರುತು ವೇಗವಾಗಿ ಎಣಿಸುವುದನ್ನು ನೋಡು.","sw.try_ves":"ಮಾಡಿ ನೋಡು: ಕೋಶಕಗಳ ಸಂಖ್ಯೆ ಬದಲಿಸಿ, ಚಿನ್ನದ ವಿಸ್ತೀರ್ಣ ಗುರುತು ನೋಡು.","sw.try_endo":"ಮಾಡಿ ನೋಡು: \"ಸಾಗಣೆಯ ವಿಧ\" ಆಯ್ಕೆ ಬದಲಿಸಿ, ವಸ್ತುಗಳು ದಾಟುವ ಇತರ ದಾರಿಗಳನ್ನು ನೋಡು.",
  "short":"ನಿಷ್ಕ್ರಿಯ ↓ ಇಳಿಜಾರು · ಸಕ್ರಿಯ ↑ (ATP)",
  "name":"ಪೊರೆಯ ರಚನೆ ಮತ್ತು ಸಾಗಣೆ",
  "fsub":"ದ್ರವ ಮೊಸಾಯಿಕ್: ಪ್ರೋಟೀನ್, ಕೊಲೆಸ್ಟರಾಲ್, ಗ್ಲೈಕೋಪ್ರೋಟೀನ್‌ಗಳಿರುವ ಫಾಸ್ಫೋಲಿಪಿಡ್ ದ್ವಿಪದರ; ನಿಷ್ಕ್ರಿಯ ಸಾಗಣೆ ಸಾಂದ್ರತೆ ಇಳಿಜಾರಿನಲ್ಲಿ, ಸಕ್ರಿಯ ಸಾಗಣೆ ಶಕ್ತಿಯೊಂದಿಗೆ ಇಳಿಜಾರಿನ ವಿರುದ್ಧ",
  "idea":"ಜೀವಕೋಶದ ಪೊರೆ ಒಂದು ದ್ರವ ಮೊಸಾಯಿಕ್: ಫಾಸ್ಫೋಲಿಪಿಡ್ ದ್ವಿಪದರ (ನೀರು ಪ್ರೀತಿಸುವ ತಲೆಗಳು ಹೊರಗೆ, ನೀರು ದ್ವೇಷಿಸುವ ಬಾಲಗಳು ಒಳಗೆ), ಅದರಲ್ಲಿ ಪ್ರೋಟೀನ್‌ಗಳು ತೇಲುತ್ತವೆ. O₂ ನಂತಹ ಸಣ್ಣ ಅಧ್ರುವೀಯ ಅಣುಗಳು ನೇರವಾಗಿ ದಾಟುತ್ತವೆ (ಸರಳ ವಿಸರಣೆ); ನೀರು ಜಲಮಾರ್ಗ ಪ್ರೋಟೀನ್‌ಗಳ ಮೂಲಕ ಅಭಿಸರಣದಿಂದ ಚಲಿಸುತ್ತದೆ; ಅಯಾನುಗಳು ಮತ್ತು ಗ್ಲೂಕೋಸ್‌ಗೆ ಮಾರ್ಗ ಅಥವಾ ವಾಹಕ ಪ್ರೋಟೀನ್ ಬೇಕು (ಸುಗಮ ವಿಸರಣೆ). ಇವೆಲ್ಲ ಹೆಚ್ಚಿನಿಂದ ಕಡಿಮೆ ಸಾಂದ್ರತೆಗೆ, ಶಕ್ತಿ ಇಲ್ಲದೆ ನಡೆಯುತ್ತವೆ. ಪಂಪ್‌ಗಳು ಶಕ್ತಿ ಬಳಸಿ ಇಳಿಜಾರಿನ ವಿರುದ್ಧ ವಸ್ತುಗಳನ್ನು ಸಾಗಿಸುತ್ತವೆ (ಸಕ್ರಿಯ ಸಾಗಣೆ); ದೊಡ್ಡ ಕಣಗಳು ಕೋಶಕಗಳಲ್ಲಿ ಒಳ-ಹೊರಗೆ ಹೋಗುತ್ತವೆ (ಅಂತರ್ಗ್ರಹಣ, ಬಹಿರ್ಸ್ರಾವ). ಮೈಟೊಕಾಂಡ್ರಿಯಾ ಮತ್ತು ಹರಿತಕಣಗಳು ಬಹುಶಃ ಪ್ರಾಚೀನ ಜೀವಕೋಶ ನುಂಗಿದ ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳು (ಅಂತಃಸಹಜೀವನ).",
  "p.m":"ಸಾಗಣೆಯ ವಿಧ","p.co":"ಹೊರಗಿನ ಸಾಂದ್ರತೆ","p.ci":"ಒಳಗಿನ ಸಾಂದ್ರತೆ","p.n":"ಪ್ರೋಟೀನ್‌ಗಳು / ಕೋಶಕಗಳು / ಮೈಟೊಕಾಂಡ್ರಿಯಾ",
  "mode.diff":"ಸರಳ ವಿಸರಣೆ","mode.osmo":"ಅಭಿಸರಣ","mode.fac":"ಸುಗಮ ವಿಸರಣೆ","mode.act":"ಸಕ್ರಿಯ ಸಾಗಣೆ","mode.ves":"ಕೋಶಕಗಳು: ಅಂತರ್ಗ್ರಹಣ ಮತ್ತು ಬಹಿರ್ಸ್ರಾವ","mode.endo":"ಅಂತಃಸಹಜೀವನ",
  "ex.rbc":"🩸 ಕೆಂಪು ರಕ್ತಕಣದೊಳಗೆ O₂","ex.sport":"🏃 ಸ್ನಾಯು ಕೋಶದೊಳಗೆ ಗ್ಲೂಕೋಸ್ (ಕ್ರೀಡೆ)","ex.roots":"🌱 ಬೇರುರೋಮಗಳು ಖನಿಜ ಹೀರುತ್ತವೆ (ಹೊಲ)","ex.wbc":"🦠 ಬಿಳಿ ರಕ್ತಕಣ ಬ್ಯಾಕ್ಟೀರಿಯಾ ತಿನ್ನುತ್ತದೆ (ಆಸ್ಪತ್ರೆ)","ex.origin":"🌊 ಮೈಟೊಕಾಂಡ್ರಿಯಾದ ಉಗಮ (ಪ್ರಾಚೀನ ಸಾಗರ)","ex.drip":"💉 ಡ್ರಿಪ್ ಮತ್ತು ಕೆಂಪು ರಕ್ತಕಣಗಳು",
  "v.dir":"ನಿವ್ವಳ ಚಲನೆ","v.atp":"ಶಕ್ತಿ ಬೇಕೇ?","v.ton":"ಹೊರಗಿನ ದ್ರಾವಣ","v.water":"ನೀರು ಚಲಿಸುವ ದಿಕ್ಕು","v.vol":"ಕೋಶದ ಗಾತ್ರ","v.rate":"ದಾಟಿದ ಅಣುಗಳು","v.atps":"ಬಳಸಿದ ಶಕ್ತಿ ಅಣುಗಳು","v.nves":"ಕೋಶಕಗಳು","v.area":"ಸೇರಿದ ಪೊರೆ","v.nmito":"ಮೈಟೊಕಾಂಡ್ರಿಯಾ",
  "no":"ಇಲ್ಲ","dir.in":"ಕೋಶದೊಳಗೆ","dir.out":"ಕೋಶದಿಂದ ಹೊರಗೆ","dir.none":"ನಿವ್ವಳ ಚಲನೆ ಇಲ್ಲ",
  "ton.hyper":"ಅಧಿಕ ಸಾರತೆಯ ದ್ರಾವಣ","ton.hypo":"ಕಡಿಮೆ ಸಾರತೆಯ ದ್ರಾವಣ","ton.iso":"ಸಮ ಸಾರತೆಯ ದ್ರಾವಣ",
  "ans.hyper":"ನೀರು ಹೊರಹೋಗುತ್ತದೆ, ಕೋಶ ಕುಗ್ಗುತ್ತದೆ","ans.hypo":"ನೀರು ಒಳಬರುತ್ತದೆ, ಪ್ರಾಣಿಕೋಶ ಉಬ್ಬಿ ಒಡೆಯಬಹುದು","ans.iso":"ನೀರಿನ ನಿವ್ವಳ ಚಲನೆ ಇಲ್ಲ",
  "diff1":"ಹೊರಗೆ {co} mM, ಒಳಗೆ {ci} mM: ಅಣುಗಳು {dir} ಹರಡುತ್ತವೆ, ಹೆಚ್ಚಿನಿಂದ ಕಡಿಮೆ ಸಾಂದ್ರತೆಗೆ.",
  "diff2":"ಸರಳ ವಿಸರಣೆ: ಸಣ್ಣ ಅಧ್ರುವೀಯ ಅಣುಗಳು (O₂, CO₂) ಫಾಸ್ಫೋಲಿಪಿಡ್‌ಗಳ ನಡುವೆ ನುಸುಳುತ್ತವೆ. ಪ್ರೋಟೀನ್ ಆಗಲಿ ಶಕ್ತಿ ಆಗಲಿ ಬೇಡ.",
  "diff3":"ಕೇಳಿ: O₂ ದ್ವಿಪದರವನ್ನು ಸುಲಭವಾಗಿ ದಾಟುತ್ತದೆ, Na⁺ ಏಕೆ ದಾಟದು? (ಬಾಲಗಳು ಅಧ್ರುವೀಯ; ಆವೇಶಿತ ಅಯಾನುಗಳನ್ನು ವಿಕರ್ಷಿಸುತ್ತವೆ.)",
  "osmo1.hyper":"ಹೊರಗಿನ {co} mM ಒಳಗಿನ {ci} mM ಗಿಂತ ಸಾರವಾಗಿದೆ (ಅಧಿಕ ಸಾರತೆ): ನೀರು ಹೊರಹೋಗಿ ಕೋಶ ಸುಮಾರು {vol} % ಗೆ ಕುಗ್ಗುತ್ತದೆ.",
  "osmo1.hypo":"ಹೊರಗಿನ {co} mM ಒಳಗಿನ {ci} mM ಗಿಂತ ದುರ್ಬಲ (ಕಡಿಮೆ ಸಾರತೆ): ನೀರು ಒಳಬಂದು ಕೋಶ ಸುಮಾರು {vol} % ಗೆ ಉಬ್ಬುತ್ತದೆ.",
  "osmo1.iso":"ಹೊರಗೂ ಒಳಗೂ {co} mM (ಸಮ ಸಾರತೆ): ನೀರು ಸಮವಾಗಿ ಬಂದು ಹೋಗುತ್ತದೆ.",
  "osmo2":"ಅಭಿಸರಣ ಎಂದರೆ ಅರೆವ್ಯಾಪ್ಯ ಪೊರೆಯ ಮೂಲಕ, ಜಲಮಾರ್ಗ ಪ್ರೋಟೀನ್‌ಗಳ ಮೂಲಕ, ಹೆಚ್ಚು ಕರಗಿದ ಕಣಗಳಿರುವ ಕಡೆಗೆ ನೀರಿನ ವಿಸರಣೆ.",
  "osmo3":"ಕೇಳಿ: ಶುದ್ಧ ನೀರಿನಲ್ಲಿ ಸಸ್ಯಕೋಶ ಒಡೆಯುವ ಬದಲು ಏಕೆ ಬಿಗಿಯಾಗುತ್ತದೆ? (ಕೋಶಭಿತ್ತಿ ತಡೆಯುತ್ತದೆ.)",
  "fac1":"{n} ವಾಹಕ ಪ್ರೋಟೀನ್‌ಗಳು ಸೆಕೆಂಡಿಗೆ ಸುಮಾರು {rate} ಅಣುಗಳನ್ನು {dir} ಸಾಗಿಸುತ್ತವೆ, ಆದರೂ ಹೆಚ್ಚಿನಿಂದ ಕಡಿಮೆ ಸಾಂದ್ರತೆಗೇ.",
  "fac2":"ಸುಗಮ ವಿಸರಣೆ: ಅಯಾನುಗಳು ಮತ್ತು ಗ್ಲೂಕೋಸ್‌ನಂತಹ ಧ್ರುವೀಯ ಅಣುಗಳು ಮಾರ್ಗ ಅಥವಾ ವಾಹಕ ಪ್ರೋಟೀನ್‌ಗಳ ಮೂಲಕ ದಾಟುತ್ತವೆ. ಶಕ್ತಿ ಬೇಡ, ಆದರೆ ಎಲ್ಲ ವಾಹಕಗಳು ಕಾರ್ಯನಿರತವಾದಾಗ ದರ ಸ್ಥಿರವಾಗುತ್ತದೆ.",
  "fac3":"ಕೇಳಿ: ಇಲ್ಲಿ ಸಾಂದ್ರತೆ ವ್ಯತ್ಯಾಸ ದ್ವಿಗುಣಗೊಳಿಸಿದರೂ ದರ ದ್ವಿಗುಣವಾಗುವುದಿಲ್ಲ. ಏಕೆ? (ವಾಹಕಗಳು ಸಂತೃಪ್ತವಾಗಿವೆ.)",
  "act1":"{n} ಪಂಪ್‌ಗಳು ಸೆಕೆಂಡಿಗೆ {atp} ಶಕ್ತಿ ಅಣುಗಳನ್ನು ಬಳಸಿ ವಸ್ತುಗಳನ್ನು ಇಳಿಜಾರಿನ ವಿರುದ್ಧ, ಹೊರಗಿನ {co} mM ನಿಂದ ಒಳಗಿನ {ci} mM ಗೆ ಸಾಗಿಸುತ್ತವೆ.",
  "act1b":"{n} ಪಂಪ್‌ಗಳು ಸೆಕೆಂಡಿಗೆ {atp} ಶಕ್ತಿ ಅಣುಗಳನ್ನು ಬಳಸುತ್ತವೆ; ಇಲ್ಲಿ ಇಳಿಜಾರು ಈಗಾಗಲೇ ಒಳಮುಖವಾಗಿದೆ, ಆದರೂ ಒಳಗಿನ ಸಾಂದ್ರತೆ ಸ್ಥಿರವಾಗಿಡಲು ಪಂಪ್‌ಗಳು ಕೆಲಸ ಮಾಡುತ್ತಲೇ ಇರುತ್ತವೆ.",
  "act2":"ಸಕ್ರಿಯ ಸಾಗಣೆ: ಪಂಪ್ ಪ್ರೋಟೀನ್ ಶಕ್ತಿ ಬಳಸಿ ವಸ್ತುಗಳನ್ನು ಕಡಿಮೆಯಿಂದ ಹೆಚ್ಚು ಸಾಂದ್ರತೆಗೆ ಸಾಗಿಸುತ್ತದೆ. ಸೋಡಿಯಂ–ಪೊಟ್ಯಾಸಿಯಂ ಪಂಪ್ ಪ್ರತಿ ಶಕ್ತಿ ಅಣುವಿಗೆ 3 Na⁺ ಹೊರಗೆ, 2 K⁺ ಒಳಗೆ ಕಳುಹಿಸುತ್ತದೆ: ಇಲ್ಲಿ ಸೆಕೆಂಡಿಗೆ {na} Na⁺, {k} K⁺.",
  "act3":"ಕೇಳಿ: ಯಾವುದಾದರೂ ವಿಷ ಮೈಟೊಕಾಂಡ್ರಿಯಾದ ಶಕ್ತಿ ಉತ್ಪಾದನೆ ನಿಲ್ಲಿಸಿದರೆ ಸಕ್ರಿಯ ಸಾಗಣೆಗೆ ಏನಾಗುತ್ತದೆ?",
  "ves1":"{n} ಕೋಶಕಗಳು ಪೊರೆಯೊಂದಿಗೆ ಬೆಸೆದು ಸುಮಾರು {area} µm² ಪೊರೆ ಸೇರಿಸುತ್ತವೆ.",
  "ves2":"ದೊಡ್ಡ ಕಣಗಳು ಮತ್ತು ದೊಡ್ಡ ಅಣುಗಳು ಕೋಶಕಗಳಲ್ಲಿ ಪ್ರಯಾಣಿಸುತ್ತವೆ: ಅಂತರ್ಗ್ರಹಣ ಅವನ್ನು ಒಳತರುತ್ತದೆ (ಘನಗಳಿಗೆ ಭಕ್ಷಕ ಕ್ರಿಯೆ, ದ್ರವಗಳಿಗೆ ಪಾನಕ ಕ್ರಿಯೆ); ಬಹಿರ್ಸ್ರಾವ ಹಾರ್ಮೋನ್, ಕಿಣ್ವಗಳಂತಹವನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ. ಇದಕ್ಕೆ ಶಕ್ತಿ ಬೇಕು.",
  "ves3":"ಕೇಳಿ: ಬ್ಯಾಕ್ಟೀರಿಯಾ ವಿಸರಣೆಯಿಂದ ಬಿಳಿ ರಕ್ತಕಣದೊಳಗೆ ಏಕೆ ಹೋಗಲಾರದು? (ತುಂಬಾ ದೊಡ್ಡದು; ಪೊರೆಯಲ್ಲಿ ಸುತ್ತಬೇಕು.)",
  "endo1":"ಈ ಕೋಶದಲ್ಲಿ {n} ಮೈಟೊಕಾಂಡ್ರಿಯಾ ಇವೆ. ಪ್ರತಿಯೊಂದಕ್ಕೂ ಎರಡು ಪೊರೆಗಳು, ಸ್ವಂತ ವೃತ್ತಾಕಾರದ ಆನುವಂಶಿಕ ವಸ್ತು, ಸಣ್ಣ ರೈಬೋಸೋಮ್‌ಗಳಿವೆ; ಇದು ಎರಡಾಗಿ ಸೀಳಿ ವಿಭಜನೆಯಾಗುತ್ತದೆ.",
  "endo2":"ಅಂತಃಸಹಜೀವನ: ಪ್ರಾಚೀನ ಕೋಶವೊಂದು ವಾಯುಜೀವಿ ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಒಳಗೆ ತೆಗೆದುಕೊಂಡಿತು (→ ಮೈಟೊಕಾಂಡ್ರಿಯಾ), ನಂತರ ದ್ಯುತಿಸಂಶ್ಲೇಷಕ ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು (→ ಹರಿತಕಣಗಳು). ಒಳಪೊರೆಗಳು ಕೋಶವನ್ನು ವಿಭಾಗಗಳಾಗಿಯೂ ವಿಂಗಡಿಸುತ್ತವೆ, ಪ್ರತಿಯೊಂದಕ್ಕೂ ತನ್ನದೇ ರಸಾಯನಶಾಸ್ತ್ರ.",
  "endo3":"ಕೇಳಿ: ಹರಿತಕಣದ ಯಾವ ಲಕ್ಷಣಗಳು ಉಳಿದ ಸಸ್ಯಕೋಶಕ್ಕಿಂತ ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಹೆಚ್ಚು ಹೋಲುತ್ತವೆ?",
  "fm":"ದ್ರವ ಮೊಸಾಯಿಕ್ ಮಾದರಿ: ಫಾಸ್ಫೋಲಿಪಿಡ್‌ಗಳು ಪಕ್ಕಕ್ಕೆ ಸರಿಯುತ್ತವೆ, ಪ್ರೋಟೀನ್‌ಗಳು ಹಿಮಗಡ್ಡೆಗಳಂತೆ ತೇಲುತ್ತವೆ, ಕೊಲೆಸ್ಟರಾಲ್ ಪೊರೆಯನ್ನು ನಮ್ಯವಾಗಿಡುತ್ತದೆ, ಗ್ಲೈಕೋಪ್ರೋಟೀನ್‌ಗಳು ಗುರುತಿನ ಚೀಟಿಗಳಂತೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ.",
  "x.rbc":"ಶ್ವಾಸಕೋಶದಲ್ಲಿ O₂ ವಾಯುಕೋಶಗಳಿಂದ ಕೆಂಪು ರಕ್ತಕಣಗಳೊಳಗೆ, CO₂ ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ ವಿಸರಿಸುತ್ತವೆ: ತೆಳು ಪೊರೆಗಳು ಮತ್ತು ದೊಡ್ಡ ವಿಸ್ತೀರ್ಣ ಇದನ್ನು ವೇಗವಾಗಿಡುತ್ತವೆ.",
  "x.sport":"ವ್ಯಾಯಾಮದ ವೇಳೆ ಇನ್ಸುಲಿನ್ ಮತ್ತು ಸ್ನಾಯು ಸಂಕೋಚನ ಹೆಚ್ಚು ಗ್ಲೂಕೋಸ್ ವಾಹಕಗಳನ್ನು ಪೊರೆಗೆ ತರುತ್ತವೆ, ಆದ್ದರಿಂದ ಹೆಚ್ಚು ಗ್ಲೂಕೋಸ್ ಒಳಹೋಗುತ್ತದೆ.",
  "x.roots":"ಮಣ್ಣಿನ ನೀರಿನಲ್ಲಿ K⁺ ಮತ್ತು ನೈಟ್ರೇಟ್ ಬೇರಿನ ಕೋಶಗಳಿಗಿಂತ ತುಂಬಾ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಬೇರುರೋಮಗಳು ಶಕ್ತಿ ಬಳಸಿ ಅವನ್ನು ಪಂಪ್ ಮಾಡುತ್ತವೆ. ನೀರು ನಿಂತ ಮಣ್ಣಿನಲ್ಲಿ ಆಮ್ಲಜನಕ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಬೇರುಗಳು ಕಡಿಮೆ ಶಕ್ತಿ ತಯಾರಿಸುತ್ತವೆ.",
  "x.wbc":"ಭಕ್ಷಕ ಕೋಶಗಳು ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಕೋಶಕದಲ್ಲಿ ಸುತ್ತುತ್ತವೆ, ನಂತರ ಲೈಸೋಸೋಮ್‌ಗಳು ಅದರೊಂದಿಗೆ ಬೆಸೆದು ಜೀರ್ಣಿಸುತ್ತವೆ. ಇದು ಸಾಮಾನ್ಯ ಜೀವಶಾಸ್ತ್ರ; ಅನಾರೋಗ್ಯದಲ್ಲಿ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "x.origin":"ಸುಮಾರು 150 ರಿಂದ 200 ಕೋಟಿ ವರ್ಷಗಳ ಹಿಂದೆ ಆದಿ ಕೋಶಗಳು ಒಳಗೆ ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಇಟ್ಟುಕೊಳ್ಳಲು ಆರಂಭಿಸಿದವು; ಮೈಟೊಕಾಂಡ್ರಿಯಾ ಇಂದಿಗೂ ತನ್ನದೇ ಸಣ್ಣ ವೃತ್ತಾಕಾರದ ಆನುವಂಶಿಕ ವಸ್ತು ಹೊಂದಿದೆ.",
  "x.drip":"ಆಸ್ಪತ್ರೆಯ ಡ್ರಿಪ್ ಅನ್ನು ರಕ್ತದೊಂದಿಗೆ ಸಮ ಸಾರತೆಯಲ್ಲಿ (ಸುಮಾರು 0.9 % ಉಪ್ಪು) ತಯಾರಿಸುತ್ತಾರೆ, ಆದ್ದರಿಂದ ಕೆಂಪು ರಕ್ತಕಣಗಳು ಕುಗ್ಗುವುದೂ ಒಡೆಯುವುದೂ ಇಲ್ಲ. ಇದು ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ; ವೈದ್ಯಕೀಯ ನಿರ್ಧಾರಗಳು ವೈದ್ಯರದು.",
  "c.out":"ಹೊರಗೆ","c.in":"ಒಳಗೆ (ಕೋಶದ್ರವ್ಯ)","c.noatp":"ಶಕ್ತಿ ಬೇಡ","c.glyco":"ಗ್ಲೈಕೋಪ್ರೋಟೀನ್","c.chol":"ಕೊಲೆಸ್ಟರಾಲ್","c.phos":"ಫಾಸ್ಫೋಲಿಪಿಡ್",
  "c.endo":"ಅಂತರ್ಗ್ರಹಣ","c.exo":"ಬಹಿರ್ಸ್ರಾವ","c.phago":"ಭಕ್ಷಕ ಕ್ರಿಯೆ","c.dbl":"ಎರಡು ಪೊರೆಗಳು","c.dna":"ಸ್ವಂತ ವೃತ್ತಾಕಾರದ ಆನುವಂಶಿಕ ವಸ್ತು","c.ribo":"ಬ್ಯಾಕ್ಟೀರಿಯಾದಂತಹ ಸಣ್ಣ ರೈಬೋಸೋಮ್‌ಗಳು","c.fis":"ಎರಡಾಗಿ ಸೀಳಿ ವಿಭಜನೆ",
  "c.bact":"ವಾಯುಜೀವಿ ಬ್ಯಾಕ್ಟೀರಿಯಾ","c.mito":"{n} ಮೈಟೊಕಾಂಡ್ರಿಯಾ",
  "c.sdiff":"ಸರಳ ವಿಸರಣೆ: {dir}, ಶಕ್ತಿ ಬೇಡ","c.sosmo":"ಹೊರಗೆ {ton}: ಕೋಶದ ಗಾತ್ರ ≈ {vol} %","c.sfac":"{n} ವಾಹಕಗಳು: ಸೆಕೆಂಡಿಗೆ {rate} ಅಣುಗಳು","c.sact":"ಸೆಕೆಂಡಿಗೆ {atp} ಶಕ್ತಿ ಅಣುಗಳು → ಸೆಕೆಂಡಿಗೆ {k} K⁺ ಒಳಗೆ","c.sves":"ಕೋಶಕಗಳಲ್ಲಿ ಬೃಹತ್ ಸಾಗಣೆ (ಶಕ್ತಿ ಬೇಕು)","c.sendo":"ಮೈಟೊಕಾಂಡ್ರಿಯಾ, ಹರಿತಕಣಗಳು ಬ್ಯಾಕ್ಟೀರಿಯಾದಿಂದ ಬಂದವು",
  "q1diff":"ಫಲಕದಲ್ಲಿ: ಆಮ್ಲಜನಕ ಕೋಶದ ಹೊರಗೆ {co} mM, ಒಳಗೆ {ci} mM. ಅದು ಯಾವ ಕಡೆ ಚಲಿಸುತ್ತದೆ, ಇದಕ್ಕೆ ಶಕ್ತಿ ಬೇಕೇ?",
  "s1diff":"ವಿಸರಣೆ ಹೆಚ್ಚಿನಿಂದ ಕಡಿಮೆ ಸಾಂದ್ರತೆಗೆ ನಡೆಯುತ್ತದೆ",
  "a1no":"ಶಕ್ತಿ ಬೇಡ",
  "q1osmo":"ಫಲಕದಲ್ಲಿ: ಹೊರಗಿನ ದ್ರಾವಣ {co} mM, ಕೋಶದ ಒಳಗೆ {ci} mM. ಹೊರಗಿನ ದ್ರಾವಣ ಅಧಿಕ, ಕಡಿಮೆ ಅಥವಾ ಸಮ ಸಾರತೆಯದೇ, ಕೋಶಕ್ಕೆ ಏನಾಗುತ್ತದೆ?",
  "s1osa":"ನೀರು ಹೆಚ್ಚು ದ್ರಾವ್ಯ ಸಾಂದ್ರತೆಯ ಕಡೆ ಚಲಿಸುತ್ತದೆ",
  "q1fac":"ಫಲಕದಲ್ಲಿ: {n} ವಾಹಕ ಪ್ರೋಟೀನ್‌ಗಳು, ಗ್ಲೂಕೋಸ್ ಹೊರಗೆ {co} mM, ಒಳಗೆ {ci} mM. ಪ್ರತಿ ವಾಹಕ ಸೆಕೆಂಡಿಗೆ ಗರಿಷ್ಠ 1000 ಅಣುಗಳು, 5 mM ನಲ್ಲಿ ಅರ್ಧ ಕಾರ್ಯನಿರತ. ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ಅಣುಗಳು ದಾಟುತ್ತವೆ?",
  "q1act":"ಫಲಕದಲ್ಲಿ: {n} ಸೋಡಿಯಂ–ಪೊಟ್ಯಾಸಿಯಂ ಪಂಪ್‌ಗಳು, ಪ್ರತಿಯೊಂದೂ ಸೆಕೆಂಡಿಗೆ 100 ಚಕ್ರ, ಪ್ರತಿ ಚಕ್ರಕ್ಕೆ 1 ಶಕ್ತಿ ಅಣುವಿನಿಂದ 3 Na⁺ ಹೊರಗೆ, 2 K⁺ ಒಳಗೆ. ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ಶಕ್ತಿ ಅಣುಗಳು, ಎಷ್ಟು ಅಯಾನುಗಳು?",
  "a1act":"ಸೆಕೆಂಡಿಗೆ {atp} ಶಕ್ತಿ ಅಣುಗಳು, {k} K⁺ ಒಳಗೆ, {na} Na⁺ ಹೊರಗೆ",
  "q1ves":"ಫಲಕದಲ್ಲಿ: 100 nm ವ್ಯಾಸದ {n} ಸ್ರಾವಕ ಕೋಶಕಗಳು ಪೊರೆಯೊಂದಿಗೆ ಬೆಸೆಯುತ್ತವೆ. ಅವು ಎಷ್ಟು ಪೊರೆ ವಿಸ್ತೀರ್ಣ ಸೇರಿಸುತ್ತವೆ?",
  "q1endo":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಕೋಶದಲ್ಲಿ {n} ಮೈಟೊಕಾಂಡ್ರಿಯಾ ಇವೆ. ಮೈಟೊಕಾಂಡ್ರಿಯಾ ಬ್ಯಾಕ್ಟೀರಿಯಾದಿಂದ ಬಂದವು ಎನ್ನಲು ಮೂರು ಪುರಾವೆ ನೀಡಿ.",
  "a1endo":"ಎರಡು ಪೊರೆಗಳು, ಸ್ವಂತ ವೃತ್ತಾಕಾರದ ಆನುವಂಶಿಕ ವಸ್ತು, ಬ್ಯಾಕ್ಟೀರಿಯಾದಂತಹ ರೈಬೋಸೋಮ್‌ಗಳು, ಎರಡಾಗಿ ಸೀಳಿ ವಿಭಜನೆ",
  "q2":"ಕೆಂಪು ರಕ್ತಕಣಗಳನ್ನು (ಒಳಗೆ ಸುಮಾರು 300 mM ಕರಗಿದ ಕಣಗಳು) {s} mM ದ್ರಾವಣದಲ್ಲಿ ಇಡಲಾಗಿದೆ. ಅವುಗಳಿಗೆ ಏನಾಗುತ್ತದೆ?",
  "s2a":"{s} mM ಅನ್ನು ಒಳಗಿನ 300 mM ನೊಂದಿಗೆ ಹೋಲಿಸಿ",
  "q3.diff":"O₂ ವಾಯುಕೋಶಗಳಿಂದ ರಕ್ತಕ್ಕೆ, ಹೆಚ್ಚಿನಿಂದ ಕಡಿಮೆ ಸಾಂದ್ರತೆಗೆ, ನೇರವಾಗಿ ಲಿಪಿಡ್ ದ್ವಿಪದರದ ಮೂಲಕ ಹೋಗುತ್ತದೆ. ಇದು ಯಾವ ವಿಧದ ಸಾಗಣೆ?",
  "q3.fac":"ಗ್ಲೂಕೋಸ್ ವಾಹಕ ಪ್ರೋಟೀನ್ ಮೂಲಕ, ಹೆಚ್ಚಿನಿಂದ ಕಡಿಮೆ ಸಾಂದ್ರತೆಗೆ, ಶಕ್ತಿ ಇಲ್ಲದೆ ಕೋಶದೊಳಗೆ ಹೋಗುತ್ತದೆ. ಇದು ಯಾವ ವಿಧದ ಸಾಗಣೆ?",
  "q3.act":"ಒಂದು ಪಂಪ್ ಶಕ್ತಿ ಬಳಸಿ Na⁺ ಅನ್ನು ನರಕೋಶದಿಂದ, ಅದು ಈಗಾಗಲೇ ಹೆಚ್ಚಿರುವ ಹೊರಭಾಗಕ್ಕೆ ಕಳುಹಿಸುತ್ತದೆ. ಇದು ಯಾವ ವಿಧದ ಸಾಗಣೆ?",
  "q3.ves":"ಗ್ರಂಥಿ ಕೋಶವು ಪೊರೆಯ ಪೊಟ್ಟಣಗಳನ್ನು ಮೇಲ್ಮೈಯೊಂದಿಗೆ ಬೆಸೆದು ಇನ್ಸುಲಿನ್ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ. ಇದು ಯಾವ ವಿಧದ ಸಾಗಣೆ?",
  "s3a":"ದಿಕ್ಕು (ಇಳಿಜಾರಿನಲ್ಲಿ ಅಥವಾ ವಿರುದ್ಧ), ಪ್ರೋಟೀನ್ ಬಳಕೆಯೇ, ಶಕ್ತಿ ಬಳಕೆಯೇ ಎಂದು ನೋಡಿ",
  "q4":"ಸರಳ ವಿಸರಣೆಯಲ್ಲಿ ದರ ವಿಸ್ತೀರ್ಣ × ಸಾಂದ್ರತೆ ವ್ಯತ್ಯಾಸ ÷ ದಪ್ಪಕ್ಕೆ ಅನುಪಾತ. ಸಾಂದ್ರತೆ ವ್ಯತ್ಯಾಸ {f} ಪಟ್ಟು ಮತ್ತು ವಿಸ್ತೀರ್ಣ {a} ಪಟ್ಟು ಆದರೆ ದರ ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ?",
  "q5":"ಹರಿತಕಣಗಳ ಯಾವ ಲಕ್ಷಣಗಳು ಅಂತಃಸಹಜೀವನ ಸಿದ್ಧಾಂತವನ್ನು ಬೆಂಬಲಿಸುತ್ತವೆ?",
  "a5":"ಎರಡು ಪೊರೆಗಳು, ಸ್ವಂತ ವೃತ್ತಾಕಾರದ ಆನುವಂಶಿಕ ವಸ್ತು, 70S ವಿಧದ ರೈಬೋಸೋಮ್‌ಗಳು, ಎರಡಾಗಿ ಸೀಳಿ ವಿಭಜನೆ"
 }
},
kw:{
  en:{law:["membrane transport","phospholipid bilayer","lipid bilayer","facilitated diffusion","active transport","passive transport","channel protein","carrier protein","sodium-potassium pump","endocytosis","exocytosis","phagocytosis","pinocytosis","endosymbio","aquaporin","compartmentali"],
    ex:{rbc:["red blood cell","simple diffusion","oxygen crosses"],sport:["muscle cell","glucose enters","carrier proteins","glut"],roots:["root hair","potassium","mineral uptake"],wbc:["white blood cell","phagocyt","engulf"],origin:["endosymbiotic","origin of mitochondria","chloroplasts"],drip:["iv drip","drip","saline","aquaporin"]},
    mbx:["facilitated diffusion","active transport","phospholipid bilayer","endocytosis","exocytosis","phagocytosis","endosymbio","aquaporin","sodium-potassium pump","membrane transport"],
    mdiff:["simple diffusion"],mosmo:["osmosis","hypotonic","hypertonic","aquaporin"],mfac:["facilitated"],mact:["active transport","pump"],mves:["endocytosis","exocytosis","phagocytosis","pinocytosis","vesicle"],mendo:["endosymbio"],
    inside:["inside","in the cell"],outside:["outside"],units:["carrier","channel","pump","vesicle","mitochondri","protein"]},
  es:{law:["transporte de membrana","bicapa","difusión facilitada","transporte activo","transporte pasivo","proteína canal","proteína transportadora","bomba de sodio","endocitosis","exocitosis","fagocitosis","pinocitosis","endosimbio","acuaporina"],
    ex:{rbc:["glóbulo rojo","difusión simple"],sport:["célula muscular","glucosa entra"],roots:["pelos radicales","potasio"],wbc:["glóbulo blanco","fagocit"],origin:["endosimbiótica","origen de las mitocondrias","cloroplastos"],drip:["suero","intravenoso","acuaporina"]},
    mbx:["difusión facilitada","transporte activo","bicapa","endocitosis","exocitosis","fagocitosis","endosimbio","acuaporina"],
    mdiff:["difusión simple"],mosmo:["ósmosis","hipotónic","hipertónic","acuaporina"],mfac:["facilitada"],mact:["transporte activo","bomba"],mves:["endocitosis","exocitosis","fagocitosis","vesícula"],mendo:["endosimbio"],
    inside:["dentro"],outside:["fuera"],units:["transportador","proteínas","bombas","vesículas","mitocondrias"]},
  hi:{law:["झिल्ली परिवहन","फॉस्फोलिपिड द्विस्तर","सुगम विसरण","सक्रिय परिवहन","निष्क्रिय परिवहन","वाहक प्रोटीन","अंतःकोशिकता","बहिःकोशिकता","भक्षकाणु","अंतःसहजीविता"],
    ex:{rbc:["लाल रक्त कोशिका","सरल विसरण"],sport:["पेशी कोशिका","ग्लूकोज़"],roots:["मूलरोम","पोटैशियम"],wbc:["श्वेत रक्त कोशिका","भक्षकाणु"],origin:["अंतःसहजीविता","माइटोकॉन्ड्रिया की उत्पत्ति"],drip:["ड्रिप","सेलाइन"]},
    mbx:["सुगम विसरण","सक्रिय परिवहन","फॉस्फोलिपिड द्विस्तर","अंतःकोशिकता","बहिःकोशिकता","अंतःसहजीविता"],
    mdiff:["सरल विसरण"],mosmo:["परासरण","अल्पपरासरी","अतिपरासरी"],mfac:["सुगम विसरण"],mact:["सक्रिय परिवहन","पंप"],mves:["अंतःकोशिकता","बहिःकोशिकता","भक्षकाणु","पुटिका"],mendo:["अंतःसहजीविता"],
    inside:["भीतर","अंदर"],outside:["बाहर"],units:["वाहक","पंप","पुटिका","प्रोटीन"]},
  te:{law:["త్వచ రవాణా","ఫాస్ఫోలిపిడ్ ద్విపొర","సులభతర విసరణ","క్రియాశీల రవాణా","నిష్క్రియ రవాణా","వాహక ప్రోటీన్","అంతఃకణ గ్రహణ","బహిఃకణ స్రావ","భక్షక కణ చర్య","అంతఃసహజీవన"],
    ex:{rbc:["ఎర్ర రక్తకణ","సాధారణ విసరణ"],sport:["కండర కణ","గ్లూకోజ్"],roots:["మూలకేశ","పొటాషియం"],wbc:["శ్వేత రక్తకణ","భక్షక కణ"],origin:["అంతఃసహజీవన","మైటోకాండ్రియా ఉత్పత్తి"],drip:["సెలైన్","డ్రిప్"]},
    mbx:["సులభతర విసరణ","క్రియాశీల రవాణా","ఫాస్ఫోలిపిడ్ ద్విపొర","అంతఃకణ గ్రహణ","బహిఃకణ స్రావ","భక్షక కణ చర్య","అంతఃసహజీవన"],
    mdiff:["సాధారణ విసరణ"],mosmo:["ద్రవాభిసరణ","అల్పగాఢత","అతిగాఢత"],mfac:["సులభతర"],mact:["క్రియాశీల రవాణా","పంపు"],mves:["అంతఃకణ గ్రహణ","బహిఃకణ స్రావ","భక్షక కణ","పుటిక"],mendo:["అంతఃసహజీవన"],
    inside:["లోపల"],outside:["బయట"],units:["వాహక","పంపు","పుటిక","ప్రోటీన్"]},
  ta:{law:["சவ்வுக் கடத்தல்","பாஸ்போலிப்பிட் இரட்டை","எளிதாக்கப்பட்ட பரவல்","செயல்மிகு கடத்தல்","செயலற்ற கடத்தல்","கடத்திப் புரத","அகவிழுங்கல்","புறச்சுரப்பு","செல் விழுங்கல்","அகக்கூட்டுயிர்"],
    ex:{rbc:["சிவப்பணு","எளிய பரவல்"],sport:["தசை செல்","குளுக்கோஸ்"],roots:["வேர்த்தூவி","பொட்டாசிய"],wbc:["வெள்ளையணு","விழுங்கு"],origin:["அகக்கூட்டுயிர்","மைட்டோகாண்ட்ரியாவின் தோற்றம்"],drip:["சொட்டு நீர்","சலைன்"]},
    mbx:["எளிதாக்கப்பட்ட பரவல்","செயல்மிகு கடத்தல்","பாஸ்போலிப்பிட் இரட்டை","அகவிழுங்கல்","புறச்சுரப்பு","அகக்கூட்டுயிர்"],
    mdiff:["எளிய பரவல்"],mosmo:["சவ்வூடுபரவல்","குறை செறிவு","மிகை செறிவு"],mfac:["எளிதாக்கப்பட்ட"],mact:["செயல்மிகு கடத்தல்","பம்ப்"],mves:["அகவிழுங்கல்","புறச்சுரப்பு","விழுங்கு","கொப்புள"],mendo:["அகக்கூட்டுயிர்"],
    inside:["உள்ளே"],outside:["வெளியே"],units:["கடத்தி","பம்ப்","கொப்புள","புரத"]},
  kn:{law:["ಪೊರೆ ಸಾಗಣೆ","ಫಾಸ್ಫೋಲಿಪಿಡ್ ದ್ವಿಪದರ","ಸುಗಮ ವಿಸರಣೆ","ಸಕ್ರಿಯ ಸಾಗಣೆ","ನಿಷ್ಕ್ರಿಯ ಸಾಗಣೆ","ವಾಹಕ ಪ್ರೋಟೀನ್","ಅಂತರ್ಗ್ರಹಣ","ಬಹಿರ್ಸ್ರಾವ","ಭಕ್ಷಕ ಕ್ರಿಯೆ","ಅಂತಃಸಹಜೀವನ"],
    ex:{rbc:["ಕೆಂಪು ರಕ್ತಕಣ","ಸರಳ ವಿಸರಣೆ"],sport:["ಸ್ನಾಯು ಕೋಶ","ಗ್ಲೂಕೋಸ್"],roots:["ಬೇರುರೋಮ","ಪೊಟ್ಯಾಸಿಯಂ"],wbc:["ಬಿಳಿ ರಕ್ತಕಣ","ಭಕ್ಷಕ"],origin:["ಅಂತಃಸಹಜೀವನ","ಮೈಟೊಕಾಂಡ್ರಿಯಾದ ಉಗಮ"],drip:["ಡ್ರಿಪ್","ಸಲೈನ್"]},
    mbx:["ಸುಗಮ ವಿಸರಣೆ","ಸಕ್ರಿಯ ಸಾಗಣೆ","ಫಾಸ್ಫೋಲಿಪಿಡ್ ದ್ವಿಪದರ","ಅಂತರ್ಗ್ರಹಣ","ಬಹಿರ್ಸ್ರಾವ","ಭಕ್ಷಕ ಕ್ರಿಯೆ","ಅಂತಃಸಹಜೀವನ"],
    mdiff:["ಸರಳ ವಿಸರಣೆ"],mosmo:["ಅಭಿಸರಣ","ಕಡಿಮೆ ಸಾರತೆ","ಅಧಿಕ ಸಾರತೆ"],mfac:["ಸುಗಮ"],mact:["ಸಕ್ರಿಯ ಸಾಗಣೆ","ಪಂಪ್"],mves:["ಅಂತರ್ಗ್ರಹಣ","ಬಹಿರ್ಸ್ರಾವ","ಭಕ್ಷಕ","ಕೋಶಕ"],mendo:["ಅಂತಃಸಹಜೀವನ"],
    inside:["ಒಳಗೆ"],outside:["ಹೊರಗೆ"],units:["ವಾಹಕ","ಪಂಪ್","ಕೋಶಕ","ಪ್ರೋಟೀನ್"]}
}
});
})(window.TB);
