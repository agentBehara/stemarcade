// How AI and Machine Learning Work (training data, features, classification, overfitting, bias, game search) — STEM Arcade Teacher Board
// topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='ai', tx=TB.tr(ID);
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
const fr=x=>x-Math.floor(x), hu=(i,k)=>fr(Math.sin(i*12.9898+k*78.233+0.5)*43758.5453);
const gz=(i,k)=>Math.sqrt(-2*Math.log(1-hu(i,k)*0.999999))*Math.cos(6.2832*hu(i,k+7));
// fruit data: class 1 (mango: big, yellow) vs class 0 (lime: small, green)
const pt=(i,s)=>{ const c=hu(i,s)<0.5?1:0; return {c,x:clamp((c?0.64:0.38)+0.15*gz(i,s+1),0.02,0.98),y:clamp((c?0.62:0.36)+0.15*gz(i,s+2),0.02,0.98)}; };
const knn=(tr,k,x,y)=>{ const d=tr.map(p=>[(p.x-x)*(p.x-x)+(p.y-y)*(p.y-y),p.c]).sort((a,b)=>a[0]-b[0]); let v=0; for(let i=0;i<k&&i<d.length;i++) v+=d[i][1]; return v*2>Math.min(k,d.length)?1:0; };
let mk={key:'',v:null};
const fruitModel=(n,k)=>{ const key=n+'|'+k; if(mk.key===key) return mk.v; const tr=[]; for(let i=0;i<n;i++) tr.push(pt(i+1,3));
  let ok=0; for(let j=0;j<120;j++){ const p=pt(j+5001,3); if(knn(tr,k,p.x,p.y)===p.c) ok++; }
  const grid=[]; for(let gy=0;gy<16;gy++) for(let gx=0;gx<24;gx++) grid.push(knn(tr,k,(gx+0.5)/24,1-(gy+0.5)/16));
  mk={key,v:{tr,acc:ok/120,grid}}; return mk.v; };
// overfitting: polynomial least squares
const fTrue=x=>0.25+0.55*x-0.25*x*x;
const solve=(A,b)=>{ const n=b.length; for(let i=0;i<n;i++){ let m=i; for(let r=i+1;r<n;r++) if(Math.abs(A[r][i])>Math.abs(A[m][i])) m=r; [A[i],A[m]]=[A[m],A[i]]; [b[i],b[m]]=[b[m],b[i]];
    const d=A[i][i]||1e-12; for(let r=0;r<n;r++){ if(r===i) continue; const f=A[r][i]/d; for(let c=i;c<n;c++) A[r][c]-=f*A[i][c]; b[r]-=f*b[i]; } } return b.map((v,i)=>v/(A[i][i]||1e-12)); };
let mo={key:'',v:null};
const fitModel=(n,deg)=>{ const key=n+'|'+deg; if(mo.key===key) return mo.v; const N=Math.min(n,40), d=Math.min(deg,N-1);
  const P=[]; for(let i=0;i<N;i++){ const x=(i+0.5)/N; P.push([x,fTrue(x)+0.06*gz(i+1,11)]); }
  const T=[]; for(let i=0;i<60;i++){ const x=hu(i+900,2); T.push([x,fTrue(x)+0.06*gz(i+900,11)]); }
  const u=x=>2*x-1, A=[], b=[]; for(let r=0;r<=d;r++){ A.push(new Array(d+1).fill(0)); b.push(0); }
  P.forEach(([x,y])=>{ const pw=[]; let v=1; for(let j=0;j<=d;j++){ pw.push(v); v*=u(x); } for(let r=0;r<=d;r++){ b[r]+=pw[r]*y; for(let c=0;c<=d;c++) A[r][c]+=pw[r]*pw[c]; } });
  for(let r=0;r<=d;r++) A[r][r]+=1e-9; const co=solve(A,b), f=x=>{ let s=0,v=1; for(let j=0;j<=d;j++){ s+=co[j]*v; v*=u(x); } return s; };
  const mse=S=>S.reduce((a,[x,y])=>a+(f(x)-y)*(f(x)-y),0)/S.length;
  mo={key,v:{P,f,d,tr:Math.sqrt(mse(P)),te:Math.sqrt(mse(T))}}; return mo.v; };
// tic-tac-toe minimax from a fixed game record
const SEQ=[0,4,8,2,6,3,5,7,1], LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const win=b=>{ for(const [a,c,d] of LINES) if(b[a]&&b[a]===b[c]&&b[a]===b[d]) return b[a]; return 0; };
const TT={};
const ttt=e=>{ if(TT[e]) return TT[e]; const b=new Array(9).fill(0); const played=9-e; for(let i=0;i<played;i++) b[SEQ[i]]=i%2?2:1; const me=played%2?2:1; let nodes=0;
  const mm=(pl)=>{ nodes++; const w=win(b); if(w) return w===me?1:-1; if(b.every(v=>v)) return 0; let best=pl===me?-2:2;
    for(let i=0;i<9;i++) if(!b[i]){ b[i]=pl; const s=mm(3-pl); b[i]=0; if(pl===me?s>best:s<best) best=s; } return best; };
  let bm=-1, bs=-2; for(let i=0;i<9;i++) if(!b[i]){ b[i]=me; const s=mm(3-me); b[i]=0; if(s>bs){ bs=s; bm=i; } }
  TT[e]={b:b.slice(),me,bm,bs,nodes,e}; return TT[e]; };
TB.topic({
id:ID, subj:'math', ord:128, short:'🗂️ → 🧠 → 🏷️',
hint:[],
route:[{re:'artificial intelligence|machine learning|\\bai\\b|neural net|training data|overfit|k-?nearest|classifier|minimax|game tree|algorithmic bias|ai bias|inteligencia artificial|aprendizaje autom[aá]tico|datos de entrenamiento|sobreajuste|कृत्रिम बुद्धि|मशीन लर्निंग|यंत्र अधिगम|యంత్ర అభ్యాస|செயற்கை நுண்ணறிவு|இயந்திரக் கற்றல்|ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ|ಯಂತ್ರ ಕಲಿಕೆ',s:16}],
formula:'training data → model → prediction · accuracy = correct ÷ tested',
params:{ n:{l:'p.n',u:'',min:6,max:200,step:1}, k:{l:'p.k',u:'',min:1,max:15,step:1}, b:{l:'p.b',u:'%',min:0,max:50,step:1} },
examples:[
  {id:'fruit',set:{n:40,k:3,b:50}},
  {id:'overfit',set:{n:12,k:9,b:50}},
  {id:'bias',set:{n:100,k:3,b:10}},
  {id:'ttt',set:{n:40,k:5,b:50}}
],
calc(p){ const n=Math.round(clamp(+p.n||6,6,200)), k=Math.round(clamp(+p.k||1,1,15)), b=Math.round(clamp(+p.b||0,0,50)), e=clamp(k,1,7);
  return {n,k,b,e,accA:94,accB:Math.round(58+0.72*b)}; },
vals(p,r,ex){ const id=ex.id;
  if(id==='fruit'){ const M=fruitModel(r.n,r.k); return [[tx('v.train'),fmt(r.n)],['k',fmt(r.k)],[tx('v.acc'),fmt(M.acc*100,1)+' %']]; }
  if(id==='overfit'){ const M=fitModel(r.n,r.k); return [[tx('v.pts'),fmt(Math.min(r.n,40))],[tx('v.deg'),fmt(M.d)],[tx('v.trerr'),fmt(M.tr,3)],[tx('v.teerr'),fmt(M.te,3)]]; }
  if(id==='bias') return [[tx('v.share'),fmt(r.b)+' %'],[tx('v.accA'),fmt(r.accA)+' %'],[tx('v.accB'),fmt(r.accB)+' %']];
  const G=ttt(r.e); return [[tx('v.empty'),fmt(r.e)],[tx('v.nodes'),fmt(G.nodes)],[tx('v.best'),tx('c.sq',{s:String(G.bm+1)})]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], id=ex.id, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(id==='fruit'){ const M=fruitModel(r.n,r.k);
    out.push(S('f1',{n:r.n}), S('f2'), S(r.k===1?'f3one':'f3',{k:r.k}), S('f4',{a:fmt(M.acc*100,1)}), S('f5')); return out; }
  if(id==='overfit'){ const M=fitModel(r.n,r.k), over=M.te>M.tr*1.5;
    out.push(S('o1',{n:fmt(Math.min(r.n,40))}), S('o2',{d:M.d}), S('o3',{tr:fmt(M.tr,3),te:fmt(M.te,3)}), S(over?'oOver':'oOk'), S('o5')); return out; }
  if(id==='bias'){
    out.push(S('b1')+' '+S(r.b===0?'bNone':r.b===50?'bHalf':'bSome',{b:r.b}), S('b2'), S('b3',{a:r.accA,c:r.accB,g:r.accA-r.accB}),
      S(r.accA-r.accB>5?'bFix':'bFair'), S('b5')); return out; }
  const G=ttt(r.e), v={e:r.e,p:G.me===1?'✕':'◯',n:fmt(G.nodes),s:G.bm+1};
  out.push(S(r.e===1?'t1one':'t1',v), S('t2'), S((G.nodes===1?'t3one':'t3')+(G.bs>0?'Win':G.bs<0?'Lose':'Draw'),v), S('t4'), S('t5'));
  return out; },
talk(p,r,ex){ const id=ex.id; let v;
  if(id==='fruit'){ const M=fruitModel(r.n,r.k); v={n:fmt(r.n),k:fmt(r.k),a:fmt(M.acc*100,1)}; }
  else if(id==='overfit'){ const M=fitModel(r.n,r.k); v={n:fmt(Math.min(r.n,40)),d:fmt(M.d),tr:fmt(M.tr,3),te:fmt(M.te,3)}; }
  else if(id==='bias') v={b:fmt(r.b),a:fmt(r.accA),c:fmt(r.accB)};
  else { const G=ttt(r.e); v={e:fmt(r.e),n:fmt(G.nodes),s:String(G.bm+1),o:tx(G.bs>0?'c.win':G.bs<0?'c.lose':'c.draw')}; }
  const t2=id==='overfit'?tx(fitModel(r.n,r.k).te>fitModel(r.n,r.k).tr*1.5?'t2.over':'t2.ok'):tx('t2.'+id);
  return [tx('t1.'+id,v),t2,tx('t3'),tx('t4'),tx('t5'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, ink=THEME.ink;
  sky(c,W,H);
  label(c,tx('ex.'+id),300,26,THEME.gold,17);
  const x0=50, y0=60, w=480, h=400, X=v=>x0+v*w, Y=v=>y0+(1-v)*h;
  if(id==='fruit'){
    const M=fruitModel(r.n,r.k), sh=done?1:Math.min(1,(t%8)/3);
    if(sh>=1) M.grid.forEach((v,i)=>{ const gx=i%24, gy=Math.floor(i/24); c.fillStyle=v?'rgba(255,193,7,0.22)':'rgba(76,175,80,0.22)'; c.fillRect(x0+gx*w/24,y0+gy*h/16,w/24+0.5,h/16+0.5); });
    const m=Math.max(1,Math.floor(M.tr.length*sh));
    for(let i=0;i<m;i++){ const q=M.tr[i]; c.fillStyle=q.c?'#ffb300':'#43a047'; c.beginPath(); c.arc(X(q.x),Y(q.y),q.c?8:6,0,7); c.fill(); c.strokeStyle='#263238'; c.lineWidth=1; c.stroke(); }
    const q=pt(7777,3), tx0=X(0.5+0.3*Math.cos(t*0.6)), ty0=Y(0.5+0.25*Math.sin(t*0.6)), qx=done?X(q.x):tx0, qy=done?Y(q.y):ty0, pr=knn(M.tr,r.k,(qx-x0)/w,1-(qy-y0)/h);
    c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.arc(qx,qy,12,0,7); c.stroke(); label(c,'? → '+tx(pr?'c.mango':'c.lime'),qx,qy-26,THEME.force,14);
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.strokeRect(x0,y0,w,h);
    txt(c,tx('c.size')+' →',x0+w/2,y0+h+18,THEME.muted,13,'center',w); txt(c,'↑ '+tx('c.yellow'),x0+4,y0-12,THEME.muted,13,'left',300);
    readout(c,[tx('c.knn',{k:fmt(r.k)}),tx('c.acc',{a:fmt(M.acc*100,1)})],600,70);
  } else if(id==='overfit'){
    const M=fitModel(r.n,r.k);
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.strokeRect(x0,y0,w,h);
    c.strokeStyle=THEME.good; c.setLineDash([6,5]); c.beginPath(); for(let i=0;i<=100;i++){ const x=i/100, y=Y(clamp(fTrue(x),0,1)); if(i) c.lineTo(X(x),y); else c.moveTo(X(x),y); } c.stroke(); c.setLineDash([]);
    const sh=done?100:Math.floor((t%6)/3*100);
    c.save(); c.beginPath(); c.rect(x0,y0,w,h); c.clip(); c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); for(let i=0;i<=Math.min(100,sh);i++){ const x=i/100, y=Y(M.f(x)); if(i) c.lineTo(X(x),y); else c.moveTo(X(x),y); } c.stroke(); c.restore();
    M.P.forEach(([x,y])=>{ c.fillStyle=THEME.vel; c.beginPath(); c.arc(X(x),Y(y),6,0,7); c.fill(); });
    txt(c,tx('c.hours')+' →',x0+w/2,y0+h+18,THEME.muted,13,'center',w); txt(c,'↑ '+tx('c.score'),x0+4,y0-12,THEME.muted,13,'left',300);
    readout(c,[tx('c.deg',{d:fmt(M.d)}),tx('c.tr',{e:fmt(M.tr,3)}),tx('c.te',{e:fmt(M.te,3)})],600,70);
    label(c,'- - '+tx('c.truth'),770,200,THEME.good,14); label(c,'— '+tx('c.model'),770,235,THEME.force,14);
    label(c,M.te>M.tr*1.5?tx('c.over'):tx('c.good'),770,285,M.te>M.tr*1.5?THEME.force:THEME.good,16);
  } else if(id==='bias'){
    const bw=140, base=440, gh=300, sh=done?1:Math.min(1,(t%7)/3);
    [[tx('c.grpA'),r.accA,100-r.b,'#42a5f5'],[tx('c.grpB'),r.accB,r.b,'#ff7043']].forEach(([l,a,s,col],i)=>{ const x=110+i*240, hh=gh*a/100*sh;
      c.fillStyle=col; c.fillRect(x,base-hh,bw,hh); txt(c,fmt(a)+' %',x+bw/2,base-hh-14,ink,16); txt(c,l,x+bw/2,base+18,THEME.muted,13,'center',220); txt(c,tx('c.data',{s:fmt(s)}),x+bw/2,base+40,THEME.muted,12,'center',220); });
    c.strokeStyle=THEME.muted; c.beginPath(); c.moveTo(80,base); c.lineTo(540,base); c.stroke();
    txt(c,tx('c.accaxis'),80,120,THEME.muted,13,'left',400);
    readout(c,[tx('c.gap',{g:fmt(r.accA-r.accB)}),tx('c.sim')],600,70);
    label(c,r.accA-r.accB>5?tx('c.unfair'):tx('c.fair'),770,200,r.accA-r.accB>5?THEME.force:THEME.good,16);
  } else {
    const G=ttt(r.e), s=110, bx=110, by=90, blink=done||Math.floor(t*2)%2===0;
    c.strokeStyle=ink; c.lineWidth=4; for(let i=1;i<3;i++){ c.beginPath(); c.moveTo(bx+i*s,by); c.lineTo(bx+i*s,by+3*s); c.stroke(); c.beginPath(); c.moveTo(bx,by+i*s); c.lineTo(bx+3*s,by+i*s); c.stroke(); }
    G.b.forEach((v,i)=>{ const cx=bx+(i%3+0.5)*s, cy=by+(Math.floor(i/3)+0.5)*s; if(v) txt(c,v===1?'✕':'◯',cx,cy,v===1?THEME.vel:THEME.fric,56); else txt(c,String(i+1),cx,cy,THEME.muted,18); });
    if(G.bm>=0&&blink){ const cx=bx+(G.bm%3+0.5)*s, cy=by+(Math.floor(G.bm/3)+0.5)*s; c.strokeStyle=THEME.good; c.lineWidth=5; c.strokeRect(cx-s/2+8,cy-s/2+8,s-16,s-16); }
    label(c,tx('c.turn',{p:G.me===1?'✕':'◯'}),bx+1.5*s,by+3*s+30,THEME.gold,15);
    const lev=[]; let cnt=1; for(let i=0;i<Math.min(G.e,6);i++){ cnt*=Math.max(1,G.e-i); lev.push(cnt); }
    const shown=done?lev.length:Math.floor(t*1.3)%(lev.length+2);
    lev.forEach((v,i)=>{ if(i>=shown) return; const y=110+i*42, ww=Math.min(250,20+Math.log2(v+1)*20); c.fillStyle=THEME.vel; rr(c,620,y,ww,30,6); c.fill(); txt(c,fmt(v),630+ww,y+15,ink,13,'left',80); });
    txt(c,tx('c.tree'),620,90,THEME.muted,13,'left',320);
    readout(c,[tx('c.nodes',{n:fmt(G.nodes)}),tx('c.best',{s:String(G.bm+1)})+' · '+tx(G.bs>0?'c.win':G.bs<0?'c.lose':'c.draw')],600,380);
  }
  if(id==='fruit'){ txt(c,tx('c.pipe'),770,200,THEME.gold,15,'center',330); txt(c,tx('c.feat'),770,240,THEME.muted,13,'center',330); }
},
problems(p,r,ex){
  const id=ex.id; let cur;
  if(id==='fruit'){ const M=fruitModel(r.n,r.k); cur={from:true,q:tx('q1.fruit',{n:fmt(r.n),k:fmt(r.k)}),steps:[tx('s1f'),`${fmt(Math.round(M.acc*120))} ÷ 120 = ${fmt(M.acc*100,1)} %`],ans:tx('a.acc',{a:fmt(M.acc*100,1)})}; }
  else if(id==='overfit'){ const M=fitModel(r.n,r.k); cur={from:true,q:tx('q1.over',{d:fmt(M.d),n:fmt(Math.min(r.n,40))}),steps:[tx('c.tr',{e:fmt(M.tr,3)})+',  '+tx('c.te',{e:fmt(M.te,3)}),tx('s1o')],ans:tx(M.te>M.tr*1.5?'c.over':'c.good')}; }
  else if(id==='bias') cur={from:true,q:tx('q1.bias',{b:fmt(r.b)}),steps:[tx('c.gap',{g:fmt(r.accA-r.accB)}),tx('s1b')],ans:tx('a.bias',{g:fmt(r.accA-r.accB)})};
  else { const G=ttt(r.e); cur={from:true,q:tx('q1.ttt',{e:fmt(r.e)}),steps:[tx('s1t'),tx('c.nodes',{n:fmt(G.nodes)})],ans:tx('a.ttt',{s:String(G.bm+1),o:tx(G.bs>0?'c.win':G.bs<0?'c.lose':'c.draw')})}; }
  const t2=pick([200,400,500,1000]), c2=pick([0.8,0.85,0.9,0.95]);
  const q2={q:tx('q2',{n:t2,c:fmt(t2*c2)}),steps:[`${fmt(t2*c2)} ÷ ${t2} = ${c2}`,tx('s2')],ans:fmt(c2*100)+' %'};
  const k3=pick([3,5,7]), y3=pick([1,2]), m3=k3-y3>y3?0:1;
  const q3={q:tx('q3',{k:k3,y:k3-y3,g:y3}),steps:[tx('s3')],ans:tx(m3?'c.lime':'c.mango')};
  q3.steps.push(tx('s3b',{y:k3-y3,g:y3}));
  const w4=pick([0,1,2]);
  const q4={q:tx('q4.'+w4),steps:[tx('s4a'),tx('s4b')],ans:tx('a4.'+w4)};
  const e5=pick([3,4,5]), f5=[1,1,2,6,24,120][e5];
  const q5={q:tx('q5',{e:e5}),steps:[`${Array.from({length:e5},(_,i)=>e5-i).join(' × ')} = ${f5}`,tx('s5')],ans:tx('a5',{n:f5})};
  const w6=pick([0,1,2]);
  const q6={q:tx('q6.'+w6),steps:[tx('s6a'),tx('s6b')],ans:tx('a6.'+w6)};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const low=x.raw.toLowerCase(); const b=nums.filter(n=>!n.kind);
  b.forEach((n,i)=>{ const aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').slice(0,3), bef=low.slice(Math.max(0,n.at-12),n.at);
    if(/^\s*%/.test(aft)){ n.kind='used'; setP('b',n.v); } else if(/k\s*=\s*$|degree\s*$|grado\s*$/.test(bef)||(x.ex&&x.ex.id==='ttt')){ n.kind='used'; setP('k',n.v); } else { n.kind='used'; setP('n',n.v); } }); },
tests:[
  ["en","machine learning classifier: sort mangoes and limes, 40 training examples, k = 3 nearest neighbours","fruit",{"n":40,"k":3}],
  ["en","overfitting: degree 9 curve through 12 points of study hours and score","overfit",{"n":12,"k":9}],
  ["en","AI bias: only 10% of the training photos come from group B","bias",{"b":10}],
  ["en","minimax game tree for tic-tac-toe with 5 empty squares","ttt",{"k":5}],
  ["es","inteligencia artificial: clasificar mangos y limas con datos de entrenamiento","fruit",{}],
  ["es","sobreajuste en aprendizaje automático: horas de estudio y nota","overfit",{}],
  ["hi","कृत्रिम बुद्धि में पक्षपात: समूह ख की 10 % तस्वीरें","bias",{"b":10}],
  ["hi","मशीन लर्निंग: आम और नींबू का वर्गीकरण","fruit",{}],
  ["te","కృత్రిమ మేధ: టిక్ టాక్ టో మినిమాక్స్ ఆట వృక్షం","ttt",{}],
  ["te","యంత్ర అభ్యాసం: అతిగా సరిపోలడం, చదువు గంటలు","overfit",{}],
  ["ta","செயற்கை நுண்ணறிவு: பயிற்சித் தரவில் பக்கச்சார்பு","bias",{}],
  ["ta","செயற்கை நுண்ணறிவு: டிக் டாக் டோ விளையாட்டு மரம்","ttt",{}],
  ["kn","ಯಂತ್ರ ಕಲಿಕೆ: ಮಾವು ಮತ್ತು ನಿಂಬೆ ವರ್ಗೀಕರಣ","fruit",{}],
  ["kn","ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ: ಟಿಕ್ ಟ್ಯಾಕ್ ಟೋ ಆಟದ ವೃಕ್ಷ","ttt",{}]
],
i18n:{
 en:{
  "sw.f1":"A market app sorts mangoes from limes. It has {n} example fruits, each with its size and colour and the right name.","sw.f2":"<b>Machine learning</b> means a computer learns a pattern from examples instead of rules a person wrote. Here it asks the nearest examples to vote.","sw.f3one":"A new fruit looks at its 1 nearest example on the chart and takes the same name.","sw.f3":"A new fruit looks at its {k} nearest examples on the chart and takes the name most of them have.","sw.f4":"Tested on 120 fruits it never saw, it is right <b>{a}%</b> of the time. Testing on new data is the only fair check.","sw.f5":"Try it: set k to 1, then to 15. With 1 the border follows every odd fruit; with 15 it is smooth.","sw.o1":"We have {n} students' study hours and marks, with some random ups and downs. A curve is fitted through them.","sw.o2":"The slider sets how bendy the curve may be (its degree: here {d}). A bendier curve can hit more points, but that is not always better.","sw.o3":"Error on the training points: {tr}. Error on new points it never saw: {te}.","sw.oOver":"The new-point error is much bigger: the curve <b>memorised the noise</b>. This is called overfitting.","sw.oOk":"Both errors are small and close: the curve follows the real trend, so it <b>works on new data</b>.","sw.o5":"Try it: raise the degree a lot with few points. The curve wiggles through every dot and the test error jumps.","sw.b1":"A phone app spots crop disease from leaf photos.","sw.bNone":"None of its training photos come from region B; the rest come from region A.","sw.bHalf":"Half of its training photos come from region B; the rest come from region A.","sw.bSome":"Only {b}% of its training photos come from region B; the rest come from region A.","sw.b2":"An AI can only be as good and as fair as its data. If one group is missing from the data, the AI works worse for that group: this is <b>bias</b>.","sw.b3":"On new photos it is right {a}% of the time in region A, but {c}% in region B: a gap of <b>{g} points</b> (simulated numbers).","sw.bFix":"The plants are not the problem; the data is. The fix: collect more photos from region B, and check accuracy for every group.","sw.bFair":"With balanced data the two regions are close, so the app is fair to both.","sw.b5":"Try it: raise region B's share to 50%. The gap shrinks.","sw.t1one":"A computer plays tic-tac-toe. 1 square is still empty, and it is {p}'s turn.","sw.t1":"A computer plays tic-tac-toe. {e} squares are still empty, and it is {p}'s turn.","sw.t2":"<b>Minimax</b> looks ahead at every possible game. It assumes the other player always picks their best move, and chooses the move whose worst result is best.","sw.t3oneWin":"It checks 1 position and picks <b>square {s}</b> (green): it can force a win.","sw.t3oneLose":"It checks 1 position and picks <b>square {s}</b> (green): it will lose whatever it does.","sw.t3oneDraw":"It checks 1 position and picks <b>square {s}</b> (green): the best it can get is a draw.","sw.t3Win":"It checks {n} positions and picks <b>square {s}</b> (green): it can force a win.","sw.t3Lose":"It checks {n} positions and picks <b>square {s}</b> (green): it will lose whatever it does.","sw.t3Draw":"It checks {n} positions and picks <b>square {s}</b> (green): the best it can get is a draw.","sw.t4":"More empty squares means many more games to check. Chess has far too many, so chess programs must stop looking ahead early.","sw.t5":"Try it: raise the number of empty squares. The count of positions searched grows very fast.",
  "name":"How AI Works: Learning from Data and Searching Games",
  "fsub":"a model learns a rule from labelled training data (features → label); it is judged on new test data; too complex a model overfits, unbalanced data gives biased results; game AI searches the tree of moves",
  "idea":"Machine learning finds patterns in examples instead of following rules a person wrote. Each example has features (size, colour) and a label (mango or lime). The model is trained on some data and tested on data it has never seen. It can only be as good and as fair as its data, it can overfit, and it does not understand the world. Game AI such as minimax looks ahead through every possible move.",
  "p.n":"training examples","p.k":"k neighbours / curve degree / empty squares","p.b":"share of data from group B",
  "ex.fruit":"🥭 Sorting fruit at the market","ex.overfit":"📈 Overfitting: study hours and marks","ex.bias":"🌿 Biased data: a crop-disease app","ex.ttt":"⭕ Game search: tic-tac-toe minimax",
  "v.train":"training examples","v.acc":"test accuracy","v.pts":"training points","v.deg":"curve degree","v.trerr":"training error","v.teerr":"test error","v.share":"photos from region B","v.accA":"accuracy, region A","v.accB":"accuracy, region B","v.empty":"empty squares","v.nodes":"positions searched","v.best":"best move",
  "c.mango":"mango","c.lime":"lime","c.size":"size","c.yellow":"yellowness","c.knn":"vote of the {k} nearest examples","c.acc":"test accuracy: {a} %","c.pipe":"data → train → test → use","c.feat":"features: size, colour · label: fruit",
  "c.hours":"study hours","c.score":"mark","c.deg":"curve degree: {d}","c.tr":"training error {e}","c.te":"test error {e}","c.truth":"true pattern","c.model":"model","c.over":"overfitting: memorised the noise","c.good":"good fit: works on new data",
  "c.grpA":"region A","c.grpB":"region B","c.data":"{s} % of training photos","c.accaxis":"accuracy on new photos","c.gap":"gap: {g} points","c.sim":"(simulated numbers)","c.unfair":"unfair: collect more region B data","c.fair":"close: data is balanced",
  "c.sq":"square {s}","c.turn":"{p} to play: best move in green","c.tree":"positions at each level of look-ahead","c.nodes":"minimax searched {n} positions","c.best":"best: square {s}","c.win":"forced win","c.lose":"loss whatever","c.draw":"draw with best play",
  "t1.fruit":"The model has {n} labelled fruits. A new fruit is classified by a vote of its {k} nearest neighbours. On 120 fruits it never saw, it is right {a} % of the time.",
  "t1.overfit":"A curve of degree {d} is fitted to {n} points. Training error {tr}; error on new points {te}.",
  "t1.bias":"Only {b} % of training photos come from region B. The app is {a} % accurate in region A but {c} % in region B: the gap comes from the data, not the plants.",
  "t1.ttt":"With {e} empty squares, minimax tries every possible game to the end: {n} positions. It picks square {s} ({o}).",
  "t2.fruit":"Features are the measurements the model sees. Good features separate the classes; a small k follows every odd example, a large k smooths the boundary.",
  "t2.over":"Overfitting: the wiggly curve passes through every training point but misses new ones. A simpler model would generalise better.",
  "t2.ok":"This model is simple enough to follow the trend, not the noise, so it works on new data too.",
  "t2.bias":"Bias in data becomes bias in results. Check accuracy for every group, and collect more data from groups that are missing.",
  "t2.ttt":"Minimax: assume both players play their best; choose the move whose worst outcome is best. Chess programs search the same way but must cut the tree short.",
  "t3":"Ask: how would you check that an AI system works for everyone? What data would you need, and who should decide?",
  "t4":"Where AI runs today: maps that predict traffic, phone keyboards, photo search, spam filters, recommendations, and sensors in robots and cars.",
  "t5":"Limits: a model can be confidently wrong, it only knows patterns in its data, and it does not explain itself. People stay responsible for decisions.",
  "t6":"Always test on data the model has not seen: training accuracy alone flatters the model.",
  "q1.fruit":"On the board: a k-nearest-neighbour model with {n} training fruits and k = {k}. How is a new fruit labelled, and how accurate is it?","s1f":"find the k closest training fruits; the majority label wins","a.acc":"accuracy {a} %",
  "q1.over":"On the board: a degree {d} curve through {n} training points. Compare the training and test errors. Is it overfitting?","s1o":"test error much larger than training error → overfitting",
  "q1.bias":"On the board: {b} % of training photos are from region B. How large is the accuracy gap and what should the team do?","s1b":"collect more region B photos and test each group separately","a.bias":"gap {g} points; fix the data, test every group",
  "q1.ttt":"On the board: tic-tac-toe with {e} empty squares. Which move does minimax choose?","s1t":"try every move, then every reply, to the end of the game","a.ttt":"square {s} ({o})",
  "q2":"A model is tested on {n} new photos and labels {c} correctly. What is its accuracy?","s2":"accuracy is measured on test data, not training data",
  "q3":"k = {k}: the nearest {k} fruits are {y} mangoes and {g} limes. What label does the new fruit get?","s3":"majority vote of the neighbours","s3b":"{y} mangoes vs {g} limes",
  "q4.0":"A speech app trained mostly on one accent struggles with others. What is the cause?","q4.1":"A model scores 100 % on training data but 60 % on new data. What went wrong?","q4.2":"A spam filter marks every message as safe and is 90 % accurate because 90 % are safe. Is it good?",
  "s4a":"Compare performance on new data and for each group.","s4b":"Look at the data and the error types, not just one number.",
  "a4.0":"biased training data: collect more accents","a4.1":"overfitting: simplify the model or add data","a4.2":"no: it never catches spam; check both error types",
  "q5":"Tic-tac-toe with {e} empty squares and no early wins: how many complete move orders must minimax check at most?","s5":"each move leaves one square fewer","a5":"{n} orders",
  "q6.0":"Is AI the same as a person understanding the world?","q6.1":"Who is responsible when an AI system makes a mistake?","q6.2":"Can an AI model be better than its training data?",
  "s6a":"Models find patterns in data; they do not understand meaning.","s6b":"People choose the data, test the system and act on results.",
  "a6.0":"no: it matches patterns in data","a6.1":"the people who build and use it","a6.2":"no: it inherits the data's gaps and bias"
 },
 es:{
  "sw.f1":"Una app del mercado separa mangos de limas. Tiene {n} frutas de ejemplo, cada una con su tamaño, su color y su nombre correcto.","sw.f2":"<b>Aprendizaje automático</b> significa que una computadora aprende un patrón a partir de ejemplos, en lugar de reglas escritas por una persona. Aquí pide a los ejemplos más cercanos que voten.","sw.f3one":"Una fruta nueva mira su ejemplo más cercano en la gráfica y toma el mismo nombre.","sw.f3":"Una fruta nueva mira sus {k} ejemplos más cercanos en la gráfica y toma el nombre que tiene la mayoría.","sw.f4":"Probada con 120 frutas que nunca vio, acierta el <b>{a}%</b> de las veces. Probar con datos nuevos es la única comprobación justa.","sw.f5":"Pruébalo: pon k en 1 y luego en 15. Con 1 la frontera sigue a cada fruta rara; con 15 queda suave.","sw.o1":"Tenemos las horas de estudio y las notas de {n} alumnos, con algunas subidas y bajadas al azar. Se ajusta una curva a esos puntos.","sw.o2":"El control indica cuánto puede doblarse la curva (su grado: aquí {d}). Una curva más curvada puede tocar más puntos, pero eso no siempre es mejor.","sw.o3":"Error en los puntos de entrenamiento: {tr}. Error en puntos nuevos que nunca vio: {te}.","sw.oOver":"El error en los puntos nuevos es mucho mayor: la curva <b>memorizó el ruido</b>. Esto se llama sobreajuste.","sw.oOk":"Los dos errores son pequeños y parecidos: la curva sigue la tendencia real, así que <b>funciona con datos nuevos</b>.","sw.o5":"Pruébalo: sube mucho el grado con pocos puntos. La curva serpentea por cada punto y el error de prueba se dispara.","sw.b1":"Una app del celular detecta plagas de cultivos en fotos de hojas.","sw.bNone":"Ninguna de sus fotos de entrenamiento viene de la región B; todas vienen de la región A.","sw.bHalf":"La mitad de sus fotos de entrenamiento viene de la región B; el resto viene de la región A.","sw.bSome":"Solo el {b}% de sus fotos de entrenamiento viene de la región B; el resto viene de la región A.","sw.b2":"Una IA solo puede ser tan buena y tan justa como sus datos. Si falta un grupo en los datos, la IA funciona peor para ese grupo: esto es <b>sesgo</b>.","sw.b3":"Con fotos nuevas acierta el {a}% de las veces en la región A, pero el {c}% en la región B: una diferencia de <b>{g} puntos</b> (números simulados).","sw.bFix":"El problema no son las plantas, sino los datos. La solución: recoger más fotos de la región B y comprobar la precisión para cada grupo.","sw.bFair":"Con datos equilibrados las dos regiones quedan cerca, así que la app es justa con ambas.","sw.b5":"Pruébalo: sube la parte de la región B al 50%. La diferencia se reduce.","sw.t1one":"Una computadora juega al tres en raya. Queda 1 casilla vacía y le toca a {p}.","sw.t1":"Una computadora juega al tres en raya. Quedan {e} casillas vacías y le toca a {p}.","sw.t2":"<b>Minimax</b> mira hacia adelante todas las partidas posibles. Supone que el otro jugador siempre elige su mejor jugada y escoge la jugada cuyo peor resultado es el mejor.","sw.t3oneWin":"Revisa 1 posición y elige la <b>casilla {s}</b> (verde): puede forzar una victoria.","sw.t3oneLose":"Revisa 1 posición y elige la <b>casilla {s}</b> (verde): perderá haga lo que haga.","sw.t3oneDraw":"Revisa 1 posición y elige la <b>casilla {s}</b> (verde): lo mejor que puede lograr es un empate.","sw.t3Win":"Revisa {n} posiciones y elige la <b>casilla {s}</b> (verde): puede forzar una victoria.","sw.t3Lose":"Revisa {n} posiciones y elige la <b>casilla {s}</b> (verde): perderá haga lo que haga.","sw.t3Draw":"Revisa {n} posiciones y elige la <b>casilla {s}</b> (verde): lo mejor que puede lograr es un empate.","sw.t4":"Más casillas vacías significa muchas más partidas que revisar. El ajedrez tiene demasiadas, así que los programas de ajedrez deben dejar de mirar adelante antes.","sw.t5":"Pruébalo: sube el número de casillas vacías. La cantidad de posiciones buscadas crece muy rápido.",
  "name":"Cómo funciona la IA: aprender de datos y buscar en juegos",
  "fsub":"un modelo aprende una regla a partir de datos de entrenamiento etiquetados (rasgos → etiqueta); se evalúa con datos de prueba nuevos; un modelo demasiado complejo se sobreajusta y los datos desequilibrados dan resultados sesgados; la IA de juegos busca en el árbol de jugadas",
  "idea":"El aprendizaje automático encuentra patrones en ejemplos en lugar de seguir reglas escritas por una persona. Cada ejemplo tiene rasgos (tamaño, color) y una etiqueta (mango o lima). El modelo se entrena con unos datos y se prueba con datos que nunca vio. Solo puede ser tan bueno y justo como sus datos, puede sobreajustarse y no entiende el mundo. La IA de juegos como minimax mira hacia adelante todas las jugadas posibles.",
  "p.n":"ejemplos de entrenamiento","p.k":"k vecinos / grado de curva / casillas vacías","p.b":"parte de datos del grupo B",
  "ex.fruit":"🥭 Clasificar fruta en el mercado","ex.overfit":"📈 Sobreajuste: horas de estudio y notas","ex.bias":"🌿 Datos sesgados: app de plagas de cultivos","ex.ttt":"⭕ Búsqueda en juegos: minimax en tres en raya",
  "v.train":"ejemplos de entrenamiento","v.acc":"precisión en prueba","v.pts":"puntos de entrenamiento","v.deg":"grado de la curva","v.trerr":"error de entrenamiento","v.teerr":"error de prueba","v.share":"fotos de la región B","v.accA":"precisión, región A","v.accB":"precisión, región B","v.empty":"casillas vacías","v.nodes":"posiciones buscadas","v.best":"mejor jugada",
  "c.mango":"mango maduro","c.lime":"lima","c.size":"tamaño","c.yellow":"amarillez","c.knn":"voto de los {k} ejemplos más cercanos","c.acc":"precisión en prueba: {a} %","c.pipe":"datos → entrenar → probar → usar","c.feat":"rasgos: tamaño, color · etiqueta: fruta",
  "c.hours":"horas de estudio","c.score":"nota","c.deg":"grado de la curva: {d}","c.tr":"error de entrenamiento {e}","c.te":"error de prueba {e}","c.truth":"patrón real","c.model":"modelo","c.over":"sobreajuste: memorizó el ruido","c.good":"buen ajuste: funciona con datos nuevos",
  "c.grpA":"región A","c.grpB":"región B","c.data":"{s} % de las fotos de entrenamiento","c.accaxis":"precisión con fotos nuevas","c.gap":"diferencia: {g} puntos","c.sim":"(números simulados)","c.unfair":"injusto: recoge más datos de la región B","c.fair":"parecido: datos equilibrados",
  "c.sq":"casilla {s}","c.turn":"juega {p}: mejor jugada en verde","c.tree":"posiciones en cada nivel de previsión","c.nodes":"minimax buscó {n} posiciones","c.best":"mejor: casilla {s}","c.win":"victoria forzada","c.lose":"derrota haga lo que haga","c.draw":"empate con el mejor juego",
  "t1.fruit":"El modelo tiene {n} frutas etiquetadas. Una fruta nueva se clasifica por el voto de sus {k} vecinos más cercanos. Con 120 frutas que nunca vio acierta el {a} %.",
  "t1.overfit":"Se ajusta una curva de grado {d} a {n} puntos. Error de entrenamiento {tr}; error con puntos nuevos {te}.",
  "t1.bias":"Solo el {b} % de las fotos de entrenamiento son de la región B. La app acierta el {a} % en la región A pero el {c} % en la B: la diferencia viene de los datos, no de las plantas.",
  "t1.ttt":"Con {e} casillas vacías, minimax prueba cada partida posible hasta el final: {n} posiciones. Elige la casilla {s} ({o}).",
  "t2.fruit":"Los rasgos son las medidas que ve el modelo. Buenos rasgos separan las clases; una k pequeña sigue cada ejemplo raro, una k grande suaviza la frontera.",
  "t2.over":"Sobreajuste: la curva ondulada pasa por todos los puntos de entrenamiento pero falla con los nuevos. Un modelo más simple generalizaría mejor.",
  "t2.ok":"Este modelo es lo bastante simple para seguir la tendencia y no el ruido, así que funciona también con datos nuevos.",
  "t2.bias":"El sesgo en los datos se vuelve sesgo en los resultados. Comprueba la precisión para cada grupo y recoge más datos de los grupos que faltan.",
  "t2.ttt":"Minimax: supón que ambos juegan lo mejor posible y elige la jugada cuyo peor resultado sea el mejor. Los programas de ajedrez buscan igual pero deben recortar el árbol.",
  "t3":"Pregunta: ¿cómo comprobarías que un sistema de IA funciona para todos? ¿Qué datos necesitarías y quién debería decidir?",
  "t4":"Dónde funciona la IA hoy: mapas que predicen el tráfico, teclados del teléfono, búsqueda de fotos, filtros de spam, recomendaciones y sensores de robots y coches.",
  "t5":"Límites: un modelo puede equivocarse con seguridad, solo conoce los patrones de sus datos y no se explica. Las personas siguen siendo responsables de las decisiones.",
  "t6":"Prueba siempre con datos que el modelo no ha visto: la precisión de entrenamiento sola halaga al modelo.",
  "q1.fruit":"En la pizarra: un modelo de k vecinos más cercanos con {n} frutas de entrenamiento y k = {k}. ¿Cómo se etiqueta una fruta nueva y qué precisión tiene?","s1f":"busca las k frutas más cercanas; gana la etiqueta de la mayoría","a.acc":"precisión {a} %",
  "q1.over":"En la pizarra: una curva de grado {d} por {n} puntos de entrenamiento. Compara los errores de entrenamiento y de prueba. ¿Hay sobreajuste?","s1o":"error de prueba mucho mayor que el de entrenamiento → sobreajuste",
  "q1.bias":"En la pizarra: el {b} % de las fotos de entrenamiento son de la región B. ¿Qué tan grande es la diferencia de precisión y qué debe hacer el equipo?","s1b":"recoger más fotos de la región B y probar cada grupo por separado","a.bias":"diferencia {g} puntos; arreglar los datos, probar cada grupo",
  "q1.ttt":"En la pizarra: tres en raya con {e} casillas vacías. ¿Qué jugada elige minimax?","s1t":"probar cada jugada y cada respuesta hasta el final de la partida","a.ttt":"casilla {s} ({o})",
  "q2":"Un modelo se prueba con {n} fotos nuevas y etiqueta bien {c}. ¿Cuál es su precisión?","s2":"la precisión se mide con datos de prueba, no de entrenamiento",
  "q3":"k = {k}: las {k} frutas más cercanas son {y} mangos y {g} limas. ¿Qué etiqueta recibe la fruta nueva?","s3":"voto de la mayoría de los vecinos","s3b":"{y} mangos frente a {g} limas",
  "q4.0":"Una app de voz entrenada sobre todo con un acento falla con otros. ¿Cuál es la causa?","q4.1":"Un modelo saca 100 % con los datos de entrenamiento pero 60 % con datos nuevos. ¿Qué falló?","q4.2":"Un filtro de spam marca todo como seguro y acierta el 90 % porque el 90 % es seguro. ¿Es bueno?",
  "s4a":"Compara el rendimiento con datos nuevos y para cada grupo.","s4b":"Mira los datos y los tipos de error, no solo un número.",
  "a4.0":"datos de entrenamiento sesgados: recoger más acentos","a4.1":"sobreajuste: simplificar el modelo o añadir datos","a4.2":"no: nunca detecta spam; revisa ambos tipos de error",
  "q5":"Tres en raya con {e} casillas vacías y sin victorias tempranas: ¿cuántos órdenes completos de jugadas revisa minimax como mucho?","s5":"cada jugada deja una casilla menos","a5":"{n} órdenes",
  "q6.0":"¿La IA es lo mismo que una persona que entiende el mundo?","q6.1":"¿Quién es responsable cuando un sistema de IA se equivoca?","q6.2":"¿Puede un modelo de IA ser mejor que sus datos de entrenamiento?",
  "s6a":"Los modelos encuentran patrones en los datos; no entienden el significado.","s6b":"Las personas eligen los datos, prueban el sistema y actúan según los resultados.",
  "a6.0":"no: relaciona patrones de los datos","a6.1":"las personas que lo crean y lo usan","a6.2":"no: hereda los huecos y el sesgo de los datos"
 },
 hi:{
  "sw.f1":"बाज़ार का एक ऐप आम और नींबू अलग करता है। उसके पास {n} उदाहरण फल हैं, हर एक का आकार, रंग और सही नाम।","sw.f2":"<b>यंत्र अधिगम</b> का मतलब है कि कंप्यूटर किसी व्यक्ति के लिखे नियमों के बजाय उदाहरणों से पैटर्न सीखता है। यहाँ वह सबसे पास के उदाहरणों से मत माँगता है।","sw.f3one":"नया फल चार्ट पर अपने 1 सबसे पास के उदाहरण को देखता है और वही नाम ले लेता है।","sw.f3":"नया फल चार्ट पर अपने {k} सबसे पास के उदाहरणों को देखता है और वह नाम ले लेता है जो उनमें से ज़्यादातर का है।","sw.f4":"120 ऐसे फलों पर परखने पर जो उसने कभी नहीं देखे, वह <b>{a}%</b> बार सही होता है। नए आँकड़ों पर परखना ही एकमात्र निष्पक्ष जाँच है।","sw.f5":"करके देखें: k को 1 करें, फिर 15। 1 पर सीमा हर अजीब फल के पीछे चलती है; 15 पर वह चिकनी होती है।","sw.o1":"हमारे पास {n} विद्यार्थियों के पढ़ाई के घंटे और अंक हैं, कुछ बेतरतीब उतार-चढ़ाव के साथ। उनके बीच से एक वक्र बिठाया जाता है।","sw.o2":"स्लाइडर तय करता है कि वक्र कितना मुड़ सकता है (उसकी घात: यहाँ {d})। ज़्यादा मुड़ने वाला वक्र ज़्यादा बिंदुओं को छू सकता है, पर यह हमेशा बेहतर नहीं होता।","sw.o3":"प्रशिक्षण बिंदुओं पर त्रुटि: {tr}। नए बिंदुओं पर त्रुटि, जो उसने कभी नहीं देखे: {te}।","sw.oOver":"नए बिंदुओं की त्रुटि बहुत बड़ी है: वक्र ने <b>शोर रट लिया</b>। इसे अति-अनुकूलन कहते हैं।","sw.oOk":"दोनों त्रुटियाँ छोटी और पास-पास हैं: वक्र असली रुझान के साथ चलता है, इसलिए वह <b>नए आँकड़ों पर भी चलता है</b>।","sw.o5":"करके देखें: कम बिंदुओं के साथ घात बहुत बढ़ाएँ। वक्र हर बिंदु से होकर लहराता है और परीक्षण त्रुटि उछल जाती है।","sw.b1":"फोन का एक ऐप पत्तों की तस्वीरों से फ़सल का रोग पहचानता है।","sw.bNone":"उसकी प्रशिक्षण तस्वीरों में से कोई भी क्षेत्र ख से नहीं है; बाकी सब क्षेत्र क से हैं।","sw.bHalf":"उसकी आधी प्रशिक्षण तस्वीरें क्षेत्र ख से हैं; बाकी क्षेत्र क से हैं।","sw.bSome":"उसकी केवल {b}% प्रशिक्षण तस्वीरें क्षेत्र ख से हैं; बाकी क्षेत्र क से हैं।","sw.b2":"कृत्रिम बुद्धि उतनी ही अच्छी और निष्पक्ष हो सकती है जितने उसके आँकड़े। अगर आँकड़ों में कोई समूह छूट जाए, तो वह उस समूह के लिए खराब काम करती है: इसे <b>पक्षपात</b> कहते हैं।","sw.b3":"नई तस्वीरों पर वह क्षेत्र क में {a}% बार सही है, पर क्षेत्र ख में {c}%: <b>{g} अंकों</b> का अंतर (अनुकृत संख्याएँ)।","sw.bFix":"समस्या पौधों में नहीं, आँकड़ों में है। उपाय: क्षेत्र ख से और तस्वीरें इकट्ठी करें, और हर समूह की सटीकता जाँचें।","sw.bFair":"संतुलित आँकड़ों से दोनों क्षेत्र पास-पास हैं, इसलिए ऐप दोनों के साथ निष्पक्ष है।","sw.b5":"करके देखें: क्षेत्र ख का हिस्सा 50% तक बढ़ाएँ। अंतर घट जाता है।","sw.t1one":"एक कंप्यूटर टिक-टैक-टो खेलता है। अभी 1 खाना ख़ाली है, और {p} की बारी है।","sw.t1":"एक कंप्यूटर टिक-टैक-टो खेलता है। अभी {e} खाने ख़ाली हैं, और {p} की बारी है।","sw.t2":"<b>मिनिमैक्स</b> हर संभव खेल को आगे तक देखता है। वह मानता है कि दूसरा खिलाड़ी हमेशा अपनी सबसे अच्छी चाल चुनेगा, और वह चाल चुनता है जिसका सबसे बुरा परिणाम सबसे अच्छा हो।","sw.t3oneWin":"वह 1 स्थिति जाँचता है और <b>खाना {s}</b> (हरा) चुनता है: वह पक्की जीत ले सकता है।","sw.t3oneLose":"वह 1 स्थिति जाँचता है और <b>खाना {s}</b> (हरा) चुनता है: वह कुछ भी करे, हारेगा।","sw.t3oneDraw":"वह 1 स्थिति जाँचता है और <b>खाना {s}</b> (हरा) चुनता है: वह ज़्यादा से ज़्यादा बराबरी पा सकता है।","sw.t3Win":"वह {n} स्थितियाँ जाँचता है और <b>खाना {s}</b> (हरा) चुनता है: वह पक्की जीत ले सकता है।","sw.t3Lose":"वह {n} स्थितियाँ जाँचता है और <b>खाना {s}</b> (हरा) चुनता है: वह कुछ भी करे, हारेगा।","sw.t3Draw":"वह {n} स्थितियाँ जाँचता है और <b>खाना {s}</b> (हरा) चुनता है: वह ज़्यादा से ज़्यादा बराबरी पा सकता है।","sw.t4":"ज़्यादा ख़ाली खानों का मतलब है जाँचने के लिए बहुत ज़्यादा खेल। शतरंज में तो बहुत ही ज़्यादा हैं, इसलिए शतरंज प्रोग्रामों को जल्दी आगे देखना रोकना पड़ता है।","sw.t5":"करके देखें: ख़ाली खानों की संख्या बढ़ाएँ। खोजी गई स्थितियों की गिनती बहुत तेज़ी से बढ़ती है।",
  "name":"कृत्रिम बुद्धि कैसे काम करती है: आँकड़ों से सीखना और खेल में खोज",
  "fsub":"मॉडल नामांकित प्रशिक्षण आँकड़ों से नियम सीखता है (लक्षण → नाम); उसे नए परीक्षण आँकड़ों पर परखा जाता है; बहुत जटिल मॉडल अति-अनुकूलन करता है, असंतुलित आँकड़े पक्षपाती परिणाम देते हैं; खेल की कृत्रिम बुद्धि चालों के वृक्ष में खोजती है",
  "idea":"यंत्र अधिगम व्यक्ति के लिखे नियमों के बजाय उदाहरणों में पैटर्न खोजता है। हर उदाहरण में लक्षण (आकार, रंग) और नाम (आम या नींबू) होता है। मॉडल कुछ आँकड़ों पर प्रशिक्षित होता है और उन आँकड़ों पर परखा जाता है जो उसने कभी नहीं देखे। वह अपने आँकड़ों जितना ही अच्छा और निष्पक्ष हो सकता है, अति-अनुकूलन कर सकता है, और दुनिया को समझता नहीं। मिनिमैक्स जैसी खेल बुद्धि हर संभव चाल आगे तक देखती है।",
  "p.n":"प्रशिक्षण उदाहरण","p.k":"k पड़ोसी / वक्र की घात / ख़ाली खाने","p.b":"समूह ख के आँकड़ों का भाग",
  "ex.fruit":"🥭 बाज़ार में फल छाँटना","ex.overfit":"📈 अति-अनुकूलन: पढ़ाई के घंटे और अंक","ex.bias":"🌿 पक्षपाती आँकड़े: फ़सल रोग ऐप","ex.ttt":"⭕ खेल में खोज: टिक-टैक-टो मिनिमैक्स",
  "v.train":"प्रशिक्षण उदाहरण","v.acc":"परीक्षण सटीकता","v.pts":"प्रशिक्षण बिंदु","v.deg":"वक्र की घात","v.trerr":"प्रशिक्षण त्रुटि","v.teerr":"परीक्षण त्रुटि","v.share":"क्षेत्र ख की तस्वीरें","v.accA":"सटीकता, क्षेत्र क","v.accB":"सटीकता, क्षेत्र ख","v.empty":"ख़ाली खाने","v.nodes":"खोजी गई स्थितियाँ","v.best":"सबसे अच्छी चाल",
  "c.mango":"आम","c.lime":"नींबू","c.size":"आकार","c.yellow":"पीलापन","c.knn":"{k} सबसे पास के उदाहरणों का मत","c.acc":"परीक्षण सटीकता: {a} %","c.pipe":"आँकड़े → प्रशिक्षण → परीक्षण → उपयोग","c.feat":"लक्षण: आकार, रंग · नाम: फल",
  "c.hours":"पढ़ाई के घंटे","c.score":"अंक","c.deg":"वक्र की घात: {d}","c.tr":"प्रशिक्षण त्रुटि {e}","c.te":"परीक्षण त्रुटि {e}","c.truth":"असली पैटर्न","c.model":"मॉडल","c.over":"अति-अनुकूलन: शोर रट लिया","c.good":"अच्छा मेल: नए आँकड़ों पर चलता है",
  "c.grpA":"क्षेत्र क","c.grpB":"क्षेत्र ख","c.data":"प्रशिक्षण तस्वीरों का {s} %","c.accaxis":"नई तस्वीरों पर सटीकता","c.gap":"अंतर: {g} अंक","c.sim":"(अनुकृत संख्याएँ)","c.unfair":"अन्यायपूर्ण: क्षेत्र ख के और आँकड़े लो","c.fair":"लगभग बराबर: आँकड़े संतुलित",
  "c.sq":"खाना {s}","c.turn":"{p} की बारी: हरे में सबसे अच्छी चाल","c.tree":"आगे देखने के हर स्तर पर स्थितियाँ","c.nodes":"मिनिमैक्स ने {n} स्थितियाँ खोजीं","c.best":"सबसे अच्छा: खाना {s}","c.win":"पक्की जीत","c.lose":"हर हाल में हार","c.draw":"सर्वश्रेष्ठ खेल पर बराबरी",
  "t1.fruit":"मॉडल के पास {n} नामांकित फल हैं। नया फल अपने {k} सबसे पास के पड़ोसियों के मत से वर्गीकृत होता है। 120 अनदेखे फलों पर यह {a} % बार सही है।",
  "t1.overfit":"{n} बिंदुओं पर घात {d} का वक्र बैठाया गया। प्रशिक्षण त्रुटि {tr}; नए बिंदुओं पर त्रुटि {te}।",
  "t1.bias":"प्रशिक्षण की केवल {b} % तस्वीरें क्षेत्र ख की हैं। ऐप क्षेत्र क में {a} % सही है पर क्षेत्र ख में {c} %: अंतर आँकड़ों से है, पौधों से नहीं।",
  "t1.ttt":"{e} ख़ाली खानों के साथ मिनिमैक्स हर संभव खेल अंत तक आज़माता है: {n} स्थितियाँ। वह खाना {s} चुनता है ({o})।",
  "t2.fruit":"लक्षण वे माप हैं जो मॉडल देखता है। अच्छे लक्षण वर्गों को अलग करते हैं; छोटा k हर अजीब उदाहरण के पीछे जाता है, बड़ा k सीमा को चिकना करता है।",
  "t2.over":"अति-अनुकूलन: लहरदार वक्र हर प्रशिक्षण बिंदु से गुज़रता है पर नए बिंदुओं पर चूकता है। सरल मॉडल बेहतर सामान्यीकरण करेगा।",
  "t2.ok":"यह मॉडल इतना सरल है कि शोर नहीं, प्रवृत्ति का पीछा करता है, इसलिए नए आँकड़ों पर भी चलता है।",
  "t2.bias":"आँकड़ों का पक्षपात परिणामों का पक्षपात बन जाता है। हर समूह की सटीकता जाँचो और छूटे समूहों के और आँकड़े इकट्ठा करो।",
  "t2.ttt":"मिनिमैक्स: मानो दोनों खिलाड़ी सबसे अच्छा खेलेंगे; वह चाल चुनो जिसका सबसे बुरा परिणाम सबसे अच्छा हो। शतरंज प्रोग्राम भी ऐसे खोजते हैं पर वृक्ष छोटा काटना पड़ता है।",
  "t3":"पूछो: तुम कैसे जाँचोगे कि कोई कृत्रिम बुद्धि प्रणाली सबके लिए काम करती है? कौन-से आँकड़े चाहिए, और फ़ैसला कौन करे?",
  "t4":"आज कृत्रिम बुद्धि कहाँ चलती है: यातायात बताने वाले नक़्शे, फ़ोन कीबोर्ड, तस्वीर खोज, स्पैम छन्नी, सुझाव, और रोबोट व कारों के संवेदक।",
  "t5":"सीमाएँ: मॉडल भरोसे से ग़लत हो सकता है, वह केवल अपने आँकड़ों के पैटर्न जानता है, और ख़ुद को समझाता नहीं। फ़ैसलों की ज़िम्मेदारी लोगों की रहती है।",
  "t6":"हमेशा उन आँकड़ों पर परखो जो मॉडल ने नहीं देखे: केवल प्रशिक्षण सटीकता मॉडल की झूठी तारीफ़ करती है।",
  "q1.fruit":"बोर्ड पर: {n} प्रशिक्षण फलों और k = {k} वाला k-निकटतम पड़ोसी मॉडल। नए फल का नाम कैसे तय होता है, और वह कितना सटीक है?","s1f":"k सबसे पास के प्रशिक्षण फल खोजो; बहुमत वाला नाम जीतता है","a.acc":"सटीकता {a} %",
  "q1.over":"बोर्ड पर: {n} प्रशिक्षण बिंदुओं पर घात {d} का वक्र। प्रशिक्षण और परीक्षण त्रुटि की तुलना करो। क्या अति-अनुकूलन है?","s1o":"परीक्षण त्रुटि प्रशिक्षण त्रुटि से बहुत अधिक → अति-अनुकूलन",
  "q1.bias":"बोर्ड पर: प्रशिक्षण की {b} % तस्वीरें क्षेत्र ख की हैं। सटीकता में अंतर कितना है और टीम को क्या करना चाहिए?","s1b":"क्षेत्र ख की और तस्वीरें लो और हर समूह को अलग परखो","a.bias":"अंतर {g} अंक; आँकड़े सुधारो, हर समूह परखो",
  "q1.ttt":"बोर्ड पर: {e} ख़ाली खानों वाला टिक-टैक-टो। मिनिमैक्स कौन-सी चाल चुनता है?","s1t":"हर चाल, फिर हर जवाब, खेल के अंत तक आज़माओ","a.ttt":"खाना {s} ({o})",
  "q2":"एक मॉडल को {n} नई तस्वीरों पर परखा गया और उसने {c} सही पहचानीं। उसकी सटीकता क्या है?","s2":"सटीकता परीक्षण आँकड़ों पर मापी जाती है, प्रशिक्षण पर नहीं",
  "q3":"k = {k}: सबसे पास के {k} फल {y} आम और {g} नींबू हैं। नए फल को कौन-सा नाम मिलेगा?","s3":"पड़ोसियों का बहुमत मत","s3b":"{y} आम बनाम {g} नींबू",
  "q4.0":"ज़्यादातर एक लहजे पर प्रशिक्षित बोली ऐप दूसरों पर अटकता है। कारण क्या है?","q4.1":"मॉडल प्रशिक्षण आँकड़ों पर 100 % पर नए आँकड़ों पर 60 % लाता है। क्या ग़लत हुआ?","q4.2":"स्पैम छन्नी हर संदेश को सुरक्षित बताती है और 90 % सटीक है क्योंकि 90 % सुरक्षित हैं। क्या वह अच्छी है?",
  "s4a":"नए आँकड़ों पर और हर समूह के लिए प्रदर्शन की तुलना करो।","s4b":"आँकड़े और त्रुटियों के प्रकार देखो, केवल एक संख्या नहीं।",
  "a4.0":"पक्षपाती प्रशिक्षण आँकड़े: और लहजे इकट्ठा करो","a4.1":"अति-अनुकूलन: मॉडल सरल करो या आँकड़े बढ़ाओ","a4.2":"नहीं: वह कभी स्पैम नहीं पकड़ती; दोनों त्रुटियाँ जाँचो",
  "q5":"{e} ख़ाली खानों वाला टिक-टैक-टो, कोई जल्दी जीत नहीं: मिनिमैक्स को अधिकतम कितने पूरे चाल-क्रम जाँचने होंगे?","s5":"हर चाल एक खाना कम छोड़ती है","a5":"{n} क्रम",
  "q6.0":"क्या कृत्रिम बुद्धि दुनिया को समझने वाले व्यक्ति जैसी है?","q6.1":"कृत्रिम बुद्धि प्रणाली ग़लती करे तो ज़िम्मेदार कौन?","q6.2":"क्या कोई कृत्रिम बुद्धि मॉडल अपने प्रशिक्षण आँकड़ों से बेहतर हो सकता है?",
  "s6a":"मॉडल आँकड़ों में पैटर्न खोजते हैं; अर्थ नहीं समझते।","s6b":"लोग आँकड़े चुनते हैं, प्रणाली परखते हैं और परिणामों पर काम करते हैं।",
  "a6.0":"नहीं: वह आँकड़ों के पैटर्न मिलाती है","a6.1":"उसे बनाने और चलाने वाले लोग","a6.2":"नहीं: उसमें आँकड़ों की कमियाँ और पक्षपात आ जाते हैं"
 },
 te:{
  "sw.f1":"మార్కెట్ యాప్ ఒకటి మామిడి పండ్లను నిమ్మకాయల నుంచి వేరు చేస్తుంది. దానికి {n} ఉదాహరణ పండ్లు ఉన్నాయి, ప్రతిదానికీ పరిమాణం, రంగు, సరైన పేరు ఉన్నాయి.","sw.f2":"<b>యంత్ర అభ్యాసం</b> అంటే మనిషి రాసిన నియమాలకు బదులు కంప్యూటర్ ఉదాహరణల నుంచి నమూనాను నేర్చుకోవడం. ఇక్కడ అది దగ్గరి ఉదాహరణలను ఓటు వేయమని అడుగుతుంది.","sw.f3one":"కొత్త పండు చార్టులో తనకు దగ్గరగా ఉన్న 1 ఉదాహరణను చూసి అదే పేరు తీసుకుంటుంది.","sw.f3":"కొత్త పండు చార్టులో తనకు దగ్గరగా ఉన్న {k} ఉదాహరణలను చూసి, వాటిలో ఎక్కువ వాటికి ఉన్న పేరు తీసుకుంటుంది.","sw.f4":"అది ఎప్పుడూ చూడని 120 పండ్లపై పరీక్షిస్తే, <b>{a}%</b> సార్లు సరిగ్గా చెబుతుంది. కొత్త దత్తాంశంపై పరీక్షించడమే న్యాయమైన తనిఖీ.","sw.f5":"ప్రయత్నించండి: k ని 1 కి, తర్వాత 15 కి పెట్టండి. 1 వద్ద సరిహద్దు ప్రతి వింత పండునూ అనుసరిస్తుంది; 15 వద్ద అది నునుపుగా ఉంటుంది.","sw.o1":"మన దగ్గర {n} విద్యార్థుల చదువు గంటలు, మార్కులు ఉన్నాయి, కొన్ని యాదృచ్ఛిక హెచ్చుతగ్గులతో. వాటి గుండా ఒక వక్రాన్ని అమరుస్తాం.","sw.o2":"స్లైడర్ వక్రం ఎంత వంగవచ్చో నిర్ణయిస్తుంది (దాని ఘాతం: ఇక్కడ {d}). ఎక్కువ వంగే వక్రం ఎక్కువ బిందువులను తాకగలదు, కానీ అది ఎప్పుడూ మంచిది కాదు.","sw.o3":"శిక్షణ బిందువులపై దోషం: {tr}. ఎప్పుడూ చూడని కొత్త బిందువులపై దోషం: {te}.","sw.oOver":"కొత్త బిందువుల దోషం చాలా ఎక్కువ: వక్రం <b>శబ్దాన్ని బట్టీ పట్టింది</b>. దీన్నే అతిగా సరిపోలడం అంటారు.","sw.oOk":"రెండు దోషాలూ చిన్నవి, దగ్గరగా ఉన్నాయి: వక్రం అసలు ధోరణిని అనుసరిస్తుంది, కాబట్టి అది <b>కొత్త దత్తాంశంపై పనిచేస్తుంది</b>.","sw.o5":"ప్రయత్నించండి: కొన్ని బిందువులతో ఘాతాన్ని బాగా పెంచండి. వక్రం ప్రతి చుక్క గుండా మెలికలు తిరుగుతుంది, పరీక్ష దోషం ఎగిరిపోతుంది.","sw.b1":"ఫోన్ యాప్ ఒకటి ఆకుల ఫోటోల నుంచి పంట తెగులును గుర్తిస్తుంది.","sw.bNone":"దాని శిక్షణ ఫోటోల్లో ఒక్కటి కూడా ప్రాంతం ఆ నుంచి రాలేదు; మిగతావన్నీ ప్రాంతం అ నుంచి వచ్చాయి.","sw.bHalf":"దాని శిక్షణ ఫోటోల్లో సగం ప్రాంతం ఆ నుంచి వచ్చాయి; మిగతావి ప్రాంతం అ నుంచి వచ్చాయి.","sw.bSome":"దాని శిక్షణ ఫోటోల్లో {b}% మాత్రమే ప్రాంతం ఆ నుంచి వచ్చాయి; మిగతావి ప్రాంతం అ నుంచి వచ్చాయి.","sw.b2":"కృత్రిమ మేధ తన దత్తాంశం అంత మంచిదిగా, న్యాయంగా మాత్రమే ఉండగలదు. దత్తాంశంలో ఒక సమూహం లేకపోతే, ఆ సమూహానికి అది సరిగా పనిచేయదు: దీన్నే <b>పక్షపాతం</b> అంటారు.","sw.b3":"కొత్త ఫోటోలపై అది ప్రాంతం అ లో {a}% సార్లు సరిగ్గా చెబుతుంది, కానీ ప్రాంతం ఆ లో {c}% మాత్రమే: <b>{g} పాయింట్ల</b> తేడా (అనుకరణ సంఖ్యలు).","sw.bFix":"సమస్య మొక్కల్లో లేదు; దత్తాంశంలో ఉంది. పరిష్కారం: ప్రాంతం ఆ నుంచి మరిన్ని ఫోటోలు సేకరించండి, ప్రతి సమూహానికీ ఖచ్చితత్వాన్ని తనిఖీ చేయండి.","sw.bFair":"సమతుల్య దత్తాంశంతో రెండు ప్రాంతాలూ దగ్గరగా ఉన్నాయి, కాబట్టి యాప్ రెండింటికీ న్యాయంగా ఉంది.","sw.b5":"ప్రయత్నించండి: ప్రాంతం ఆ వాటాను 50% కి పెంచండి. తేడా తగ్గుతుంది.","sw.t1one":"ఒక కంప్యూటర్ టిక్-టాక్-టో ఆడుతుంది. ఇంకా 1 గడి ఖాళీగా ఉంది, ఇప్పుడు {p} వంతు.","sw.t1":"ఒక కంప్యూటర్ టిక్-టాక్-టో ఆడుతుంది. ఇంకా {e} గడులు ఖాళీగా ఉన్నాయి, ఇప్పుడు {p} వంతు.","sw.t2":"<b>మినిమాక్స్</b> సాధ్యమైన ప్రతి ఆటనూ ముందుకు చూస్తుంది. అవతలి ఆటగాడు ఎప్పుడూ తన ఉత్తమ కదలికనే ఎంచుకుంటాడని అనుకుని, చెత్త ఫలితం ఉత్తమంగా ఉండే కదలికను ఎంచుకుంటుంది.","sw.t3oneWin":"అది 1 స్థితిని తనిఖీ చేసి <b>గడి {s}</b> (ఆకుపచ్చ) ఎంచుకుంటుంది: అది తప్పకుండా గెలవగలదు.","sw.t3oneLose":"అది 1 స్థితిని తనిఖీ చేసి <b>గడి {s}</b> (ఆకుపచ్చ) ఎంచుకుంటుంది: అది ఏం చేసినా ఓడిపోతుంది.","sw.t3oneDraw":"అది 1 స్థితిని తనిఖీ చేసి <b>గడి {s}</b> (ఆకుపచ్చ) ఎంచుకుంటుంది: అది సాధించగలిగే ఉత్తమ ఫలితం డ్రా.","sw.t3Win":"అది {n} స్థితులను తనిఖీ చేసి <b>గడి {s}</b> (ఆకుపచ్చ) ఎంచుకుంటుంది: అది తప్పకుండా గెలవగలదు.","sw.t3Lose":"అది {n} స్థితులను తనిఖీ చేసి <b>గడి {s}</b> (ఆకుపచ్చ) ఎంచుకుంటుంది: అది ఏం చేసినా ఓడిపోతుంది.","sw.t3Draw":"అది {n} స్థితులను తనిఖీ చేసి <b>గడి {s}</b> (ఆకుపచ్చ) ఎంచుకుంటుంది: అది సాధించగలిగే ఉత్తమ ఫలితం డ్రా.","sw.t4":"ఖాళీ గడులు ఎక్కువైతే తనిఖీ చేయాల్సిన ఆటలు చాలా ఎక్కువ. చదరంగంలో అవి మరీ ఎక్కువ, అందుకే చదరంగం ప్రోగ్రామ్‌లు ముందుగానే ముందుకు చూడటం ఆపాలి.","sw.t5":"ప్రయత్నించండి: ఖాళీ గడుల సంఖ్యను పెంచండి. వెతికిన స్థితుల సంఖ్య చాలా వేగంగా పెరుగుతుంది.",
  "name":"కృత్రిమ మేధ ఎలా పనిచేస్తుంది: దత్తాంశం నుంచి నేర్చుకోవడం, ఆటల్లో శోధన",
  "fsub":"మోడల్ పేరు పెట్టిన శిక్షణ దత్తాంశం నుంచి నియమం నేర్చుకుంటుంది (లక్షణాలు → పేరు); కొత్త పరీక్ష దత్తాంశంపై అంచనా వేస్తారు; మరీ సంక్లిష్ట మోడల్ అతిగా సరిపోలుతుంది, అసమతుల్య దత్తాంశం పక్షపాత ఫలితాలిస్తుంది; ఆట మేధ కదలికల వృక్షంలో వెతుకుతుంది",
  "idea":"యంత్ర అభ్యాసం మనిషి రాసిన నియమాలకు బదులు ఉదాహరణల్లో నమూనాలను కనుగొంటుంది. ప్రతి ఉదాహరణకు లక్షణాలు (పరిమాణం, రంగు), ఒక పేరు (మామిడి లేదా నిమ్మ) ఉంటాయి. మోడల్ కొంత దత్తాంశంపై శిక్షణ పొంది, ఎప్పుడూ చూడని దత్తాంశంపై పరీక్షించబడుతుంది. అది తన దత్తాంశం అంత మంచిదిగా, న్యాయంగా మాత్రమే ఉండగలదు, అతిగా సరిపోలవచ్చు, ప్రపంచాన్ని అర్థం చేసుకోదు. మినిమాక్స్ వంటి ఆట మేధ ప్రతి సాధ్యమైన కదలికనూ ముందుకు చూస్తుంది.",
  "p.n":"శిక్షణ ఉదాహరణలు","p.k":"k పొరుగువారు / వక్ర ఘాతం / ఖాళీ గడులు","p.b":"సమూహం ఆ దత్తాంశ వాటా",
  "ex.fruit":"🥭 మార్కెట్‌లో పండ్లు వేరు చేయడం","ex.overfit":"📈 అతిగా సరిపోలడం: చదువు గంటలు, మార్కులు","ex.bias":"🌿 పక్షపాత దత్తాంశం: పంట తెగులు యాప్","ex.ttt":"⭕ ఆటలో శోధన: టిక్ టాక్ టో మినిమాక్స్",
  "v.train":"శిక్షణ ఉదాహరణలు","v.acc":"పరీక్ష ఖచ్చితత్వం","v.pts":"శిక్షణ బిందువులు","v.deg":"వక్ర ఘాతం","v.trerr":"శిక్షణ దోషం","v.teerr":"పరీక్ష దోషం","v.share":"ప్రాంతం ఆ ఫోటోలు","v.accA":"ఖచ్చితత్వం, ప్రాంతం అ","v.accB":"ఖచ్చితత్వం, ప్రాంతం ఆ","v.empty":"ఖాళీ గడులు","v.nodes":"వెతికిన స్థితులు","v.best":"ఉత్తమ కదలిక",
  "c.mango":"మామిడి","c.lime":"నిమ్మ","c.size":"పరిమాణం","c.yellow":"పసుపుదనం","c.knn":"{k} దగ్గరి ఉదాహరణల ఓటు","c.acc":"పరీక్ష ఖచ్చితత్వం: {a} %","c.pipe":"దత్తాంశం → శిక్షణ → పరీక్ష → వాడకం","c.feat":"లక్షణాలు: పరిమాణం, రంగు · పేరు: పండు",
  "c.hours":"చదువు గంటలు","c.score":"మార్కులు","c.deg":"వక్ర ఘాతం: {d}","c.tr":"శిక్షణ దోషం {e}","c.te":"పరీక్ష దోషం {e}","c.truth":"నిజ నమూనా","c.model":"మోడల్","c.over":"అతిగా సరిపోలడం: శబ్దాన్ని బట్టీ పట్టింది","c.good":"మంచి సరిపోలిక: కొత్త దత్తాంశంపై పనిచేస్తుంది",
  "c.grpA":"ప్రాంతం అ","c.grpB":"ప్రాంతం ఆ","c.data":"శిక్షణ ఫోటోల్లో {s} %","c.accaxis":"కొత్త ఫోటోలపై ఖచ్చితత్వం","c.gap":"తేడా: {g} పాయింట్లు","c.sim":"(అనుకరణ సంఖ్యలు)","c.unfair":"అన్యాయం: ప్రాంతం ఆ దత్తాంశం ఇంకా సేకరించు","c.fair":"దగ్గరగా: దత్తాంశం సమతుల్యం",
  "c.sq":"గడి {s}","c.turn":"{p} వంతు: ఆకుపచ్చలో ఉత్తమ కదలిక","c.tree":"ముందుచూపు ప్రతి స్థాయిలో స్థితులు","c.nodes":"మినిమాక్స్ {n} స్థితులు వెతికింది","c.best":"ఉత్తమం: గడి {s}","c.win":"తప్పని గెలుపు","c.lose":"ఏం చేసినా ఓటమి","c.draw":"ఉత్తమ ఆటతో డ్రా",
  "t1.fruit":"మోడల్ దగ్గర {n} పేరు పెట్టిన పండ్లు ఉన్నాయి. కొత్త పండు దాని {k} దగ్గరి పొరుగువారి ఓటుతో వర్గీకరించబడుతుంది. చూడని 120 పండ్లపై {a} % సార్లు సరైనది.",
  "t1.overfit":"{n} బిందువులకు ఘాతం {d} వక్రం సరిపెట్టారు. శిక్షణ దోషం {tr}; కొత్త బిందువులపై దోషం {te}.",
  "t1.bias":"శిక్షణ ఫోటోల్లో {b} % మాత్రమే ప్రాంతం ఆ వి. యాప్ ప్రాంతం అ లో {a} % ఖచ్చితం కానీ ఆ లో {c} %: తేడా దత్తాంశం వల్ల, మొక్కల వల్ల కాదు.",
  "t1.ttt":"{e} ఖాళీ గడులతో మినిమాక్స్ ప్రతి సాధ్యమైన ఆటను చివరి వరకు ప్రయత్నిస్తుంది: {n} స్థితులు. అది గడి {s} ఎంచుకుంటుంది ({o}).",
  "t2.fruit":"లక్షణాలు మోడల్ చూసే కొలతలు. మంచి లక్షణాలు వర్గాలను వేరు చేస్తాయి; చిన్న k ప్రతి వింత ఉదాహరణను అనుసరిస్తుంది, పెద్ద k సరిహద్దును నునుపు చేస్తుంది.",
  "t2.over":"అతిగా సరిపోలడం: వంకర వక్రం ప్రతి శిక్షణ బిందువు గుండా వెళ్తుంది కానీ కొత్తవాటిని తప్పుతుంది. సరళ మోడల్ మెరుగ్గా సాధారణీకరిస్తుంది.",
  "t2.ok":"ఈ మోడల్ శబ్దాన్ని కాకుండా ధోరణిని అనుసరించేంత సరళం, కాబట్టి కొత్త దత్తాంశంపైనా పనిచేస్తుంది.",
  "t2.bias":"దత్తాంశంలో పక్షపాతం ఫలితాల్లో పక్షపాతం అవుతుంది. ప్రతి సమూహం ఖచ్చితత్వం తనిఖీ చేసి, తక్కువగా ఉన్న సమూహాల దత్తాంశం ఇంకా సేకరించు.",
  "t2.ttt":"మినిమాక్స్: ఇద్దరూ ఉత్తమంగా ఆడతారని అనుకో; చెత్త ఫలితం ఉత్తమంగా ఉండే కదలికను ఎంచుకో. చదరంగం ప్రోగ్రామ్‌లు ఇలాగే వెతుకుతాయి కానీ వృక్షాన్ని కత్తిరించాలి.",
  "t3":"అడుగు: ఒక కృత్రిమ మేధ వ్యవస్థ అందరికీ పనిచేస్తుందని ఎలా తనిఖీ చేస్తావు? ఏ దత్తాంశం కావాలి, ఎవరు నిర్ణయించాలి?",
  "t4":"ఈరోజు కృత్రిమ మేధ ఎక్కడ: ట్రాఫిక్ అంచనా వేసే పటాలు, ఫోన్ కీబోర్డులు, ఫోటో శోధన, స్పామ్ వడపోతలు, సిఫార్సులు, రోబోలు, కార్లలో సెన్సార్లు.",
  "t5":"పరిమితులు: మోడల్ నమ్మకంగా తప్పు చెప్పవచ్చు, తన దత్తాంశంలోని నమూనాలే తెలుసు, తనను తాను వివరించదు. నిర్ణయాల బాధ్యత మనుషులదే.",
  "t6":"మోడల్ చూడని దత్తాంశంపై ఎప్పుడూ పరీక్షించు: శిక్షణ ఖచ్చితత్వం ఒక్కటే మోడల్‌ను పొగుడుతుంది.",
  "q1.fruit":"బోర్డుపై: {n} శిక్షణ పండ్లు, k = {k} తో k-దగ్గరి పొరుగు మోడల్. కొత్త పండుకు పేరు ఎలా వస్తుంది, ఖచ్చితత్వం ఎంత?","s1f":"k దగ్గరి శిక్షణ పండ్లను కనుగొను; మెజారిటీ పేరు గెలుస్తుంది","a.acc":"ఖచ్చితత్వం {a} %",
  "q1.over":"బోర్డుపై: {n} శిక్షణ బిందువుల గుండా ఘాతం {d} వక్రం. శిక్షణ, పరీక్ష దోషాలు పోల్చు. అతిగా సరిపోలిందా?","s1o":"పరీక్ష దోషం శిక్షణ దోషం కంటే చాలా ఎక్కువ → అతిగా సరిపోలడం",
  "q1.bias":"బోర్డుపై: శిక్షణ ఫోటోల్లో {b} % ప్రాంతం ఆ వి. ఖచ్చితత్వ తేడా ఎంత, బృందం ఏం చేయాలి?","s1b":"ప్రాంతం ఆ ఫోటోలు ఇంకా సేకరించి ప్రతి సమూహాన్ని వేరుగా పరీక్షించు","a.bias":"తేడా {g} పాయింట్లు; దత్తాంశం సరిచేయి, ప్రతి సమూహం పరీక్షించు",
  "q1.ttt":"బోర్డుపై: {e} ఖాళీ గడుల టిక్ టాక్ టో. మినిమాక్స్ ఏ కదలిక ఎంచుకుంటుంది?","s1t":"ప్రతి కదలిక, ప్రతి జవాబు ఆట చివరి వరకు ప్రయత్నించు","a.ttt":"గడి {s} ({o})",
  "q2":"ఒక మోడల్‌ను {n} కొత్త ఫోటోలపై పరీక్షిస్తే {c} సరిగా గుర్తించింది. దాని ఖచ్చితత్వం ఎంత?","s2":"ఖచ్చితత్వం పరీక్ష దత్తాంశంపై కొలుస్తారు, శిక్షణపై కాదు",
  "q3":"k = {k}: దగ్గరి {k} పండ్లు {y} మామిడి, {g} నిమ్మ. కొత్త పండుకు ఏ పేరు?","s3":"పొరుగువారి మెజారిటీ ఓటు","s3b":"{y} మామిడి vs {g} నిమ్మ",
  "q4.0":"ఎక్కువగా ఒకే యాసపై శిక్షణ పొందిన మాట యాప్ ఇతర యాసల్లో తడబడుతుంది. కారణం ఏమిటి?","q4.1":"మోడల్ శిక్షణ దత్తాంశంపై 100 %, కొత్తదానిపై 60 % తెచ్చింది. ఏం తప్పు జరిగింది?","q4.2":"స్పామ్ వడపోత ప్రతి సందేశాన్ని సురక్షితం అంటుంది, 90 % సురక్షితం కాబట్టి 90 % ఖచ్చితం. అది మంచిదా?",
  "s4a":"కొత్త దత్తాంశంపై, ప్రతి సమూహానికి పనితీరు పోల్చు.","s4b":"దత్తాంశం, దోష రకాలు చూడు, ఒక్క సంఖ్య కాదు.",
  "a4.0":"పక్షపాత శిక్షణ దత్తాంశం: ఇంకా యాసలు సేకరించు","a4.1":"అతిగా సరిపోలడం: మోడల్ సరళం చెయ్యి లేదా దత్తాంశం పెంచు","a4.2":"కాదు: అది స్పామ్‌ను ఎప్పుడూ పట్టదు; రెండు దోష రకాలూ చూడు",
  "q5":"{e} ఖాళీ గడుల టిక్ టాక్ టో, ముందుగా గెలుపు లేదు: మినిమాక్స్ గరిష్ఠంగా ఎన్ని పూర్తి కదలికల క్రమాలు తనిఖీ చేయాలి?","s5":"ప్రతి కదలిక ఒక గడి తగ్గిస్తుంది","a5":"{n} క్రమాలు",
  "q6.0":"కృత్రిమ మేధ ప్రపంచాన్ని అర్థం చేసుకునే మనిషి లాంటిదా?","q6.1":"కృత్రిమ మేధ వ్యవస్థ పొరపాటు చేస్తే బాధ్యత ఎవరిది?","q6.2":"కృత్రిమ మేధ మోడల్ తన శిక్షణ దత్తాంశం కంటే మెరుగ్గా ఉండగలదా?",
  "s6a":"మోడల్‌లు దత్తాంశంలో నమూనాలు కనుగొంటాయి; అర్థం గ్రహించవు.","s6b":"మనుషులు దత్తాంశం ఎంచుకుని, వ్యవస్థను పరీక్షించి, ఫలితాలపై పనిచేస్తారు.",
  "a6.0":"కాదు: అది దత్తాంశ నమూనాలను సరిపోలుస్తుంది","a6.1":"దాన్ని తయారు చేసి వాడే మనుషులు","a6.2":"కాదు: దత్తాంశ లోపాలు, పక్షపాతం దానికీ వస్తాయి"
 },
 ta:{
  "sw.f1":"சந்தைச் செயலி ஒன்று மாம்பழங்களை எலுமிச்சைகளிலிருந்து பிரிக்கிறது. அதனிடம் {n} எடுத்துக்காட்டுப் பழங்கள் உள்ளன, ஒவ்வொன்றுக்கும் அளவு, நிறம், சரியான பெயர் உண்டு.","sw.f2":"<b>இயந்திரக் கற்றல்</b> என்றால், ஒருவர் எழுதிய விதிகளுக்குப் பதில் கணினி எடுத்துக்காட்டுகளிலிருந்து ஓர் அமைப்பைக் கற்றுக்கொள்வது. இங்கே அது அருகிலுள்ள எடுத்துக்காட்டுகளை வாக்களிக்கச் சொல்கிறது.","sw.f3one":"புதிய பழம் விளக்கப்படத்தில் தனக்கு மிக அருகிலுள்ள 1 எடுத்துக்காட்டைப் பார்த்து அதே பெயரை எடுத்துக்கொள்கிறது.","sw.f3":"புதிய பழம் விளக்கப்படத்தில் தனக்கு மிக அருகிலுள்ள {k} எடுத்துக்காட்டுகளைப் பார்த்து, அவற்றில் பெரும்பாலானவற்றின் பெயரை எடுத்துக்கொள்கிறது.","sw.f4":"அது பார்த்திராத 120 பழங்களில் சோதித்தால், <b>{a}%</b> முறை சரியாகச் சொல்கிறது. புதிய தரவில் சோதிப்பதே நியாயமான சோதனை.","sw.f5":"முயன்று பாருங்கள்: k ஐ 1 ஆகவும், பிறகு 15 ஆகவும் வையுங்கள். 1 இல் எல்லைக்கோடு ஒவ்வொரு வித்தியாசமான பழத்தையும் பின்தொடர்கிறது; 15 இல் அது மென்மையாக இருக்கிறது.","sw.o1":"நம்மிடம் {n} மாணவர்களின் படிப்பு நேரமும் மதிப்பெண்களும் உள்ளன, சில தற்செயலான ஏற்ற இறக்கங்களுடன். அவற்றின் வழியே ஒரு வளைவரை பொருத்தப்படுகிறது.","sw.o2":"நகர்த்தி வளைவரை எவ்வளவு வளையலாம் என்பதை அமைக்கிறது (அதன் அடுக்கு: இங்கே {d}). அதிகம் வளையும் வளைவரை அதிகப் புள்ளிகளைத் தொடலாம், ஆனால் அது எப்போதும் சிறந்ததல்ல.","sw.o3":"பயிற்சிப் புள்ளிகளில் பிழை: {tr}. அது பார்த்திராத புதிய புள்ளிகளில் பிழை: {te}.","sw.oOver":"புதிய புள்ளிகளின் பிழை மிகப் பெரியது: வளைவரை <b>இரைச்சலை மனப்பாடம் செய்தது</b>. இதுவே மிகைப்பொருத்தம் எனப்படும்.","sw.oOk":"இரண்டு பிழைகளும் சிறியவை, நெருக்கமானவை: வளைவரை உண்மையான போக்கைப் பின்தொடர்கிறது, எனவே அது <b>புதிய தரவில் வேலை செய்யும்</b>.","sw.o5":"முயன்று பாருங்கள்: குறைவான புள்ளிகளுடன் அடுக்கை மிகவும் உயர்த்துங்கள். வளைவரை ஒவ்வொரு புள்ளி வழியாகவும் நெளிகிறது, சோதனைப் பிழை தாவுகிறது.","sw.b1":"கைப்பேசிச் செயலி ஒன்று இலைப் படங்களிலிருந்து பயிர் நோயைக் கண்டறிகிறது.","sw.bNone":"அதன் பயிற்சிப் படங்களில் ஒன்றுகூடப் பகுதி ஆ விலிருந்து வரவில்லை; மீதி அனைத்தும் பகுதி அ விலிருந்து வருகின்றன.","sw.bHalf":"அதன் பயிற்சிப் படங்களில் பாதி பகுதி ஆ விலிருந்து வருகின்றன; மீதி பகுதி அ விலிருந்து வருகின்றன.","sw.bSome":"அதன் பயிற்சிப் படங்களில் {b}% மட்டுமே பகுதி ஆ விலிருந்து வருகின்றன; மீதி பகுதி அ விலிருந்து வருகின்றன.","sw.b2":"செயற்கை நுண்ணறிவு தன் தரவு அளவுக்கே நல்லதாகவும் நியாயமாகவும் இருக்க முடியும். தரவில் ஒரு குழு இல்லையென்றால், அந்தக் குழுவுக்கு அது மோசமாக வேலை செய்யும்: இதுவே <b>பக்கச்சார்பு</b>.","sw.b3":"புதிய படங்களில் அது பகுதி அ வில் {a}% முறை சரியாக இருக்கிறது, ஆனால் பகுதி ஆ வில் {c}% மட்டுமே: <b>{g} புள்ளிகள்</b> இடைவெளி (உருவகப்படுத்திய எண்கள்).","sw.bFix":"பிரச்சினை செடிகளில் இல்லை; தரவில் உள்ளது. தீர்வு: பகுதி ஆ விலிருந்து மேலும் படங்களைச் சேகரியுங்கள், ஒவ்வொரு குழுவுக்கும் துல்லியத்தைச் சரிபாருங்கள்.","sw.bFair":"சமநிலையான தரவால் இரு பகுதிகளும் நெருக்கமாக உள்ளன, எனவே செயலி இரண்டுக்கும் நியாயமாக இருக்கிறது.","sw.b5":"முயன்று பாருங்கள்: பகுதி ஆ வின் பங்கை 50% ஆக உயர்த்துங்கள். இடைவெளி சுருங்குகிறது.","sw.t1one":"ஒரு கணினி டிக்-டாக்-டோ விளையாடுகிறது. இன்னும் 1 கட்டம் காலியாக உள்ளது, இப்போது {p} ஆடும் முறை.","sw.t1":"ஒரு கணினி டிக்-டாக்-டோ விளையாடுகிறது. இன்னும் {e} கட்டங்கள் காலியாக உள்ளன, இப்போது {p} ஆடும் முறை.","sw.t2":"<b>மினிமேக்ஸ்</b> சாத்தியமான ஒவ்வொரு ஆட்டத்தையும் முன்னோக்கிப் பார்க்கிறது. மற்ற ஆட்டக்காரர் எப்போதும் தன் சிறந்த நகர்வையே தேர்வார் என்று கொண்டு, மோசமான விளைவு சிறந்ததாக உள்ள நகர்வைத் தேர்கிறது.","sw.t3oneWin":"அது 1 நிலையைச் சரிபார்த்து <b>கட்டம் {s}</b> (பச்சை) ஐத் தேர்கிறது: அது உறுதியாக வெல்ல முடியும்.","sw.t3oneLose":"அது 1 நிலையைச் சரிபார்த்து <b>கட்டம் {s}</b> (பச்சை) ஐத் தேர்கிறது: அது என்ன செய்தாலும் தோற்கும்.","sw.t3oneDraw":"அது 1 நிலையைச் சரிபார்த்து <b>கட்டம் {s}</b> (பச்சை) ஐத் தேர்கிறது: அது பெறக்கூடிய சிறந்த முடிவு சமநிலை.","sw.t3Win":"அது {n} நிலைகளைச் சரிபார்த்து <b>கட்டம் {s}</b> (பச்சை) ஐத் தேர்கிறது: அது உறுதியாக வெல்ல முடியும்.","sw.t3Lose":"அது {n} நிலைகளைச் சரிபார்த்து <b>கட்டம் {s}</b> (பச்சை) ஐத் தேர்கிறது: அது என்ன செய்தாலும் தோற்கும்.","sw.t3Draw":"அது {n} நிலைகளைச் சரிபார்த்து <b>கட்டம் {s}</b> (பச்சை) ஐத் தேர்கிறது: அது பெறக்கூடிய சிறந்த முடிவு சமநிலை.","sw.t4":"காலிக் கட்டங்கள் அதிகமானால் சரிபார்க்க வேண்டிய ஆட்டங்கள் மிக அதிகம். சதுரங்கத்தில் அவை மிக மிக அதிகம், எனவே சதுரங்க நிரல்கள் முன்கூட்டியே முன்னோக்கிப் பார்ப்பதை நிறுத்த வேண்டும்.","sw.t5":"முயன்று பாருங்கள்: காலிக் கட்டங்களின் எண்ணிக்கையை உயர்த்துங்கள். தேடிய நிலைகளின் எண்ணிக்கை மிக வேகமாக வளர்கிறது.",
  "name":"செயற்கை நுண்ணறிவு எப்படி வேலை செய்கிறது: தரவிலிருந்து கற்றலும் விளையாட்டுத் தேடலும்",
  "fsub":"மாதிரியுரு பெயரிட்ட பயிற்சித் தரவிலிருந்து விதியைக் கற்கிறது (பண்புகள் → பெயர்); புதிய சோதனைத் தரவில் மதிப்பிடப்படுகிறது; மிகச் சிக்கலான மாதிரியுரு மிகைப்பொருத்தம் செய்யும், சமநிலையற்ற தரவு பக்கச்சார்பான விளைவு தரும்; விளையாட்டு நுண்ணறிவு நகர்வு மரத்தில் தேடும்",
  "idea":"இயந்திரக் கற்றல் ஒருவர் எழுதிய விதிகளுக்குப் பதில் எடுத்துக்காட்டுகளில் அமைப்புகளைக் கண்டறிகிறது. ஒவ்வொரு எடுத்துக்காட்டுக்கும் பண்புகள் (அளவு, நிறம்) மற்றும் ஒரு பெயர் (மாம்பழம் அல்லது எலுமிச்சை) உண்டு. மாதிரியுரு சில தரவில் பயிற்சி பெற்று, காணாத தரவில் சோதிக்கப்படுகிறது. அது தன் தரவு அளவுக்கே நல்லதாகவும் நியாயமாகவும் இருக்க முடியும், மிகைப்பொருத்தம் செய்யலாம், உலகைப் புரிந்துகொள்ளாது. மினிமேக்ஸ் போன்ற விளையாட்டு நுண்ணறிவு ஒவ்வொரு நகர்வையும் முன்னோக்கிப் பார்க்கும்.",
  "p.n":"பயிற்சி எடுத்துக்காட்டுகள்","p.k":"k அண்டைகள் / வளைவரை அடுக்கு / காலிக் கட்டங்கள்","p.b":"குழு ஆ தரவின் பங்கு",
  "ex.fruit":"🥭 சந்தையில் பழம் பிரித்தல்","ex.overfit":"📈 மிகைப்பொருத்தம்: படிப்பு நேரமும் மதிப்பெண்ணும்","ex.bias":"🌿 பக்கச்சார்புத் தரவு: பயிர் நோய்ச் செயலி","ex.ttt":"⭕ விளையாட்டுத் தேடல்: டிக் டாக் டோ மினிமேக்ஸ்",
  "v.train":"பயிற்சி எடுத்துக்காட்டுகள்","v.acc":"சோதனைத் துல்லியம்","v.pts":"பயிற்சிப் புள்ளிகள்","v.deg":"வளைவரை அடுக்கு","v.trerr":"பயிற்சிப் பிழை","v.teerr":"சோதனைப் பிழை","v.share":"பகுதி ஆ படங்கள்","v.accA":"துல்லியம், பகுதி அ","v.accB":"துல்லியம், பகுதி ஆ","v.empty":"காலிக் கட்டங்கள்","v.nodes":"தேடிய நிலைகள்","v.best":"சிறந்த நகர்வு",
  "c.mango":"மாம்பழம்","c.lime":"எலுமிச்சை","c.size":"அளவு","c.yellow":"மஞ்சள் தன்மை","c.knn":"அருகிலுள்ள {k} எடுத்துக்காட்டுகளின் வாக்கு","c.acc":"சோதனைத் துல்லியம்: {a} %","c.pipe":"தரவு → பயிற்சி → சோதனை → பயன்","c.feat":"பண்புகள்: அளவு, நிறம் · பெயர்: பழம்",
  "c.hours":"படிப்பு நேரம்","c.score":"மதிப்பெண்","c.deg":"வளைவரை அடுக்கு: {d}","c.tr":"பயிற்சிப் பிழை {e}","c.te":"சோதனைப் பிழை {e}","c.truth":"உண்மை அமைப்பு","c.model":"மாதிரியுரு","c.over":"மிகைப்பொருத்தம்: இரைச்சலை மனப்பாடம் செய்தது","c.good":"நல்ல பொருத்தம்: புதிய தரவில் வேலை செய்யும்",
  "c.grpA":"பகுதி அ","c.grpB":"பகுதி ஆ","c.data":"பயிற்சிப் படங்களில் {s} %","c.accaxis":"புதிய படங்களில் துல்லியம்","c.gap":"இடைவெளி: {g} புள்ளிகள்","c.sim":"(உருவகப்படுத்திய எண்கள்)","c.unfair":"நியாயமற்றது: பகுதி ஆ தரவை மேலும் சேகரி","c.fair":"நெருக்கம்: தரவு சமநிலை",
  "c.sq":"கட்டம் {s}","c.turn":"{p} ஆடும் முறை: பச்சையில் சிறந்த நகர்வு","c.tree":"முன்னோக்கின் ஒவ்வொரு நிலையிலும் நிலைகள்","c.nodes":"மினிமேக்ஸ் {n} நிலைகளைத் தேடியது","c.best":"சிறந்தது: கட்டம் {s}","c.win":"உறுதியான வெற்றி","c.lose":"எப்படியும் தோல்வி","c.draw":"சிறந்த ஆட்டத்தில் சமநிலை",
  "t1.fruit":"மாதிரியுருவிடம் {n} பெயரிட்ட பழங்கள் உள்ளன. புதிய பழம் அதன் அருகிலுள்ள {k} அண்டைகளின் வாக்கால் வகைப்படுத்தப்படுகிறது. காணாத 120 பழங்களில் {a} % முறை சரி.",
  "t1.overfit":"{n} புள்ளிகளுக்கு அடுக்கு {d} வளைவரை பொருத்தப்பட்டது. பயிற்சிப் பிழை {tr}; புதிய புள்ளிகளில் பிழை {te}.",
  "t1.bias":"பயிற்சிப் படங்களில் {b} % மட்டுமே பகுதி ஆ வை. செயலி பகுதி அ வில் {a} % துல்லியம், ஆ வில் {c} %: இடைவெளி தரவால், செடிகளால் அல்ல.",
  "t1.ttt":"{e} காலிக் கட்டங்களுடன் மினிமேக்ஸ் ஒவ்வொரு சாத்தியமான ஆட்டத்தையும் இறுதிவரை முயல்கிறது: {n} நிலைகள். அது கட்டம் {s} ஐத் தேர்கிறது ({o}).",
  "t2.fruit":"பண்புகள் என்பவை மாதிரியுரு காணும் அளவீடுகள். நல்ல பண்புகள் வகைகளைப் பிரிக்கும்; சிறிய k ஒவ்வொரு விசித்திர எடுத்துக்காட்டையும் பின்தொடரும், பெரிய k எல்லையை மென்மையாக்கும்.",
  "t2.over":"மிகைப்பொருத்தம்: அலைவளைவரை ஒவ்வொரு பயிற்சிப் புள்ளி வழியாகவும் செல்லும், ஆனால் புதியவற்றைத் தவறவிடும். எளிய மாதிரியுரு நன்றாகப் பொதுமைப்படுத்தும்.",
  "t2.ok":"இந்த மாதிரியுரு இரைச்சலை அல்ல, போக்கைப் பின்தொடரும் அளவுக்கு எளியது; எனவே புதிய தரவிலும் வேலை செய்யும்.",
  "t2.bias":"தரவில் உள்ள பக்கச்சார்பு விளைவுகளில் பக்கச்சார்பாகிறது. ஒவ்வொரு குழுவின் துல்லியத்தையும் சோதித்து, குறைவான குழுக்களின் தரவை மேலும் சேகரி.",
  "t2.ttt":"மினிமேக்ஸ்: இருவரும் சிறப்பாக ஆடுவர் எனக் கொள்; மோசமான விளைவு சிறந்ததாக உள்ள நகர்வைத் தேர். சதுரங்க நிரல்களும் இப்படியே தேடும், ஆனால் மரத்தை வெட்ட வேண்டும்.",
  "t3":"கேள்: ஒரு செயற்கை நுண்ணறிவு அமைப்பு எல்லோருக்கும் வேலை செய்கிறதா என எப்படிச் சோதிப்பாய்? என்ன தரவு தேவை, யார் முடிவு செய்ய வேண்டும்?",
  "t4":"இன்று செயற்கை நுண்ணறிவு எங்கே: போக்குவரத்தைக் கணிக்கும் வரைபடங்கள், கைப்பேசி விசைப்பலகை, படத் தேடல், குப்பைச் செய்தி வடிகட்டி, பரிந்துரைகள், இயந்திர மனிதர், வண்டிகளில் உணரிகள்.",
  "t5":"வரம்புகள்: மாதிரியுரு நம்பிக்கையுடன் தவறலாம், தன் தரவின் அமைப்புகளை மட்டும் அறியும், தன்னை விளக்காது. முடிவுகளுக்கு மனிதர்களே பொறுப்பு.",
  "t6":"மாதிரியுரு காணாத தரவில் எப்போதும் சோதி: பயிற்சித் துல்லியம் மட்டும் மாதிரியுருவைப் புகழ்ந்துவிடும்.",
  "q1.fruit":"பலகையில்: {n} பயிற்சிப் பழங்கள், k = {k} கொண்ட k-அண்மை அண்டை மாதிரியுரு. புதிய பழத்துக்குப் பெயர் எப்படி வரும், துல்லியம் என்ன?","s1f":"அருகிலுள்ள k பயிற்சிப் பழங்களைக் கண்டறி; பெரும்பான்மைப் பெயர் வெல்லும்","a.acc":"துல்லியம் {a} %",
  "q1.over":"பலகையில்: {n} பயிற்சிப் புள்ளிகள் வழியே அடுக்கு {d} வளைவரை. பயிற்சி, சோதனைப் பிழைகளை ஒப்பிடு. மிகைப்பொருத்தமா?","s1o":"சோதனைப் பிழை பயிற்சிப் பிழையைவிட மிக அதிகம் → மிகைப்பொருத்தம்",
  "q1.bias":"பலகையில்: பயிற்சிப் படங்களில் {b} % பகுதி ஆ வை. துல்லிய இடைவெளி எவ்வளவு, குழு என்ன செய்ய வேண்டும்?","s1b":"பகுதி ஆ படங்களை மேலும் சேகரித்து ஒவ்வொரு குழுவையும் தனியே சோதி","a.bias":"இடைவெளி {g} புள்ளிகள்; தரவைச் சரிசெய், ஒவ்வொரு குழுவையும் சோதி",
  "q1.ttt":"பலகையில்: {e} காலிக் கட்டங்கள் கொண்ட டிக் டாக் டோ. மினிமேக்ஸ் எந்த நகர்வைத் தேரும்?","s1t":"ஒவ்வொரு நகர்வையும், ஒவ்வொரு பதிலையும் ஆட்ட இறுதிவரை முயல்","a.ttt":"கட்டம் {s} ({o})",
  "q2":"ஒரு மாதிரியுரு {n} புதிய படங்களில் சோதிக்கப்பட்டு {c} ஐச் சரியாகப் பெயரிட்டது. அதன் துல்லியம் என்ன?","s2":"துல்லியம் சோதனைத் தரவில் அளக்கப்படுகிறது, பயிற்சியில் அல்ல",
  "q3":"k = {k}: அருகிலுள்ள {k} பழங்கள் {y} மாம்பழங்கள், {g} எலுமிச்சைகள். புதிய பழத்துக்கு என்ன பெயர்?","s3":"அண்டைகளின் பெரும்பான்மை வாக்கு","s3b":"{y} மாம்பழம் எதிர் {g} எலுமிச்சை",
  "q4.0":"பெரும்பாலும் ஒரு வட்டார ஒலிப்பில் பயிற்சி பெற்ற பேச்சுச் செயலி மற்றவற்றில் தடுமாறுகிறது. காரணம் என்ன?","q4.1":"ஒரு மாதிரியுரு பயிற்சித் தரவில் 100 %, புதிய தரவில் 60 %. என்ன தவறு?","q4.2":"ஒரு குப்பைச் செய்தி வடிகட்டி எல்லாவற்றையும் பாதுகாப்பானது என்கிறது; 90 % பாதுகாப்பானவை என்பதால் 90 % துல்லியம். அது நல்லதா?",
  "s4a":"புதிய தரவிலும் ஒவ்வொரு குழுவுக்கும் செயல்திறனை ஒப்பிடு.","s4b":"ஒரே எண்ணை அல்ல, தரவையும் பிழை வகைகளையும் பார்.",
  "a4.0":"பக்கச்சார்புப் பயிற்சித் தரவு: மேலும் ஒலிப்புகளைச் சேகரி","a4.1":"மிகைப்பொருத்தம்: மாதிரியுருவை எளிதாக்கு அல்லது தரவைக் கூட்டு","a4.2":"இல்லை: அது குப்பைச் செய்தியைப் பிடிக்காது; இரு பிழை வகைகளையும் பார்",
  "q5":"{e} காலிக் கட்டங்கள், முன்கூட்டிய வெற்றி இல்லை: மினிமேக்ஸ் அதிகபட்சம் எத்தனை முழு நகர்வு வரிசைகளைச் சோதிக்க வேண்டும்?","s5":"ஒவ்வொரு நகர்வும் ஒரு கட்டத்தைக் குறைக்கும்","a5":"{n} வரிசைகள்",
  "q6.0":"செயற்கை நுண்ணறிவு உலகைப் புரிந்துகொள்ளும் மனிதரைப் போன்றதா?","q6.1":"செயற்கை நுண்ணறிவு அமைப்பு தவறு செய்தால் பொறுப்பு யாருடையது?","q6.2":"ஒரு மாதிரியுரு தன் பயிற்சித் தரவைவிடச் சிறப்பாக இருக்க முடியுமா?",
  "s6a":"மாதிரியுருக்கள் தரவில் அமைப்புகளைக் காண்கின்றன; பொருளைப் புரிவதில்லை.","s6b":"மனிதர்கள் தரவைத் தேர்ந்து, அமைப்பைச் சோதித்து, விளைவுகளின்படி செயல்படுகின்றனர்.",
  "a6.0":"இல்லை: அது தரவு அமைப்புகளைப் பொருத்துகிறது","a6.1":"அதை உருவாக்கிப் பயன்படுத்தும் மனிதர்கள்","a6.2":"இல்லை: தரவின் குறைகளும் பக்கச்சார்பும் அதற்கு வரும்"
 },
 kn:{
  "sw.f1":"ಮಾರುಕಟ್ಟೆಯ ಆ್ಯಪ್ ಒಂದು ಮಾವಿನ ಹಣ್ಣುಗಳನ್ನು ನಿಂಬೆಹಣ್ಣುಗಳಿಂದ ಬೇರ್ಪಡಿಸುತ್ತದೆ. ಅದರ ಬಳಿ {n} ಉದಾಹರಣೆ ಹಣ್ಣುಗಳಿವೆ, ಪ್ರತಿಯೊಂದಕ್ಕೂ ಗಾತ್ರ, ಬಣ್ಣ ಮತ್ತು ಸರಿಯಾದ ಹೆಸರು ಇದೆ.","sw.f2":"<b>ಯಂತ್ರ ಕಲಿಕೆ</b> ಎಂದರೆ ಮನುಷ್ಯ ಬರೆದ ನಿಯಮಗಳ ಬದಲು ಕಂಪ್ಯೂಟರ್ ಉದಾಹರಣೆಗಳಿಂದ ಮಾದರಿಯನ್ನು ಕಲಿಯುವುದು. ಇಲ್ಲಿ ಅದು ಹತ್ತಿರದ ಉದಾಹರಣೆಗಳಿಗೆ ಮತ ಹಾಕಲು ಕೇಳುತ್ತದೆ.","sw.f3one":"ಹೊಸ ಹಣ್ಣು ಚಾರ್ಟ್‌ನಲ್ಲಿ ತನಗೆ ಅತಿ ಹತ್ತಿರದ 1 ಉದಾಹರಣೆಯನ್ನು ನೋಡಿ ಅದೇ ಹೆಸರನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ.","sw.f3":"ಹೊಸ ಹಣ್ಣು ಚಾರ್ಟ್‌ನಲ್ಲಿ ತನಗೆ ಅತಿ ಹತ್ತಿರದ {k} ಉದಾಹರಣೆಗಳನ್ನು ನೋಡಿ, ಅವುಗಳಲ್ಲಿ ಹೆಚ್ಚಿನವುಗಳ ಹೆಸರನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ.","sw.f4":"ಅದು ಎಂದೂ ನೋಡದ 120 ಹಣ್ಣುಗಳಲ್ಲಿ ಪರೀಕ್ಷಿಸಿದಾಗ, <b>{a}%</b> ಬಾರಿ ಸರಿಯಾಗಿ ಹೇಳುತ್ತದೆ. ಹೊಸ ದತ್ತಾಂಶದಲ್ಲಿ ಪರೀಕ್ಷಿಸುವುದೇ ನ್ಯಾಯಯುತ ಪರಿಶೀಲನೆ.","sw.f5":"ಪ್ರಯತ್ನಿಸಿ: k ಅನ್ನು 1 ಕ್ಕೆ, ನಂತರ 15 ಕ್ಕೆ ಇಡಿ. 1 ರಲ್ಲಿ ಗಡಿ ಪ್ರತಿ ವಿಚಿತ್ರ ಹಣ್ಣನ್ನೂ ಅನುಸರಿಸುತ್ತದೆ; 15 ರಲ್ಲಿ ಅದು ನಯವಾಗಿರುತ್ತದೆ.","sw.o1":"ನಮ್ಮ ಬಳಿ {n} ವಿದ್ಯಾರ್ಥಿಗಳ ಓದಿನ ಗಂಟೆಗಳು ಮತ್ತು ಅಂಕಗಳಿವೆ, ಕೆಲವು ಯಾದೃಚ್ಛಿಕ ಏರಿಳಿತಗಳೊಂದಿಗೆ. ಅವುಗಳ ಮೂಲಕ ಒಂದು ವಕ್ರವನ್ನು ಹೊಂದಿಸಲಾಗುತ್ತದೆ.","sw.o2":"ಸ್ಲೈಡರ್ ವಕ್ರ ಎಷ್ಟು ಬಾಗಬಹುದು ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ (ಅದರ ಘಾತ: ಇಲ್ಲಿ {d}). ಹೆಚ್ಚು ಬಾಗುವ ವಕ್ರ ಹೆಚ್ಚು ಬಿಂದುಗಳನ್ನು ಮುಟ್ಟಬಹುದು, ಆದರೆ ಅದು ಯಾವಾಗಲೂ ಉತ್ತಮವಲ್ಲ.","sw.o3":"ತರಬೇತಿ ಬಿಂದುಗಳಲ್ಲಿ ದೋಷ: {tr}. ಅದು ಎಂದೂ ನೋಡದ ಹೊಸ ಬಿಂದುಗಳಲ್ಲಿ ದೋಷ: {te}.","sw.oOver":"ಹೊಸ ಬಿಂದುಗಳ ದೋಷ ತುಂಬಾ ದೊಡ್ಡದು: ವಕ್ರ <b>ಗದ್ದಲವನ್ನು ಬಾಯಿಪಾಠ ಮಾಡಿತು</b>. ಇದನ್ನೇ ಅತಿಹೊಂದಿಕೆ ಎನ್ನುತ್ತಾರೆ.","sw.oOk":"ಎರಡೂ ದೋಷಗಳು ಚಿಕ್ಕವು ಮತ್ತು ಹತ್ತಿರ: ವಕ್ರ ನಿಜವಾದ ಪ್ರವೃತ್ತಿಯನ್ನು ಅನುಸರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು <b>ಹೊಸ ದತ್ತಾಂಶದಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ</b>.","sw.o5":"ಪ್ರಯತ್ನಿಸಿ: ಕೆಲವೇ ಬಿಂದುಗಳೊಂದಿಗೆ ಘಾತವನ್ನು ತುಂಬಾ ಹೆಚ್ಚಿಸಿ. ವಕ್ರ ಪ್ರತಿ ಚುಕ್ಕೆಯ ಮೂಲಕ ಅಲುಗಾಡುತ್ತದೆ, ಪರೀಕ್ಷಾ ದೋಷ ಜಿಗಿಯುತ್ತದೆ.","sw.b1":"ಫೋನ್ ಆ್ಯಪ್ ಒಂದು ಎಲೆಗಳ ಫೋಟೋಗಳಿಂದ ಬೆಳೆ ರೋಗವನ್ನು ಗುರುತಿಸುತ್ತದೆ.","sw.bNone":"ಅದರ ತರಬೇತಿ ಫೋಟೋಗಳಲ್ಲಿ ಒಂದೂ ಪ್ರದೇಶ ಆ ದಿಂದ ಬಂದಿಲ್ಲ; ಉಳಿದವೆಲ್ಲವೂ ಪ್ರದೇಶ ಅ ದಿಂದ ಬಂದಿವೆ.","sw.bHalf":"ಅದರ ತರಬೇತಿ ಫೋಟೋಗಳಲ್ಲಿ ಅರ್ಧ ಪ್ರದೇಶ ಆ ದಿಂದ ಬಂದಿವೆ; ಉಳಿದವು ಪ್ರದೇಶ ಅ ದಿಂದ ಬಂದಿವೆ.","sw.bSome":"ಅದರ ತರಬೇತಿ ಫೋಟೋಗಳಲ್ಲಿ {b}% ಮಾತ್ರ ಪ್ರದೇಶ ಆ ದಿಂದ ಬಂದಿವೆ; ಉಳಿದವು ಪ್ರದೇಶ ಅ ದಿಂದ ಬಂದಿವೆ.","sw.b2":"ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ತನ್ನ ದತ್ತಾಂಶದಷ್ಟೇ ಒಳ್ಳೆಯದು ಮತ್ತು ನ್ಯಾಯಯುತವಾಗಿರಬಲ್ಲದು. ದತ್ತಾಂಶದಲ್ಲಿ ಒಂದು ಗುಂಪು ಇಲ್ಲದಿದ್ದರೆ, ಆ ಗುಂಪಿಗೆ ಅದು ಕೆಟ್ಟದಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ: ಇದೇ <b>ಪಕ್ಷಪಾತ</b>.","sw.b3":"ಹೊಸ ಫೋಟೋಗಳಲ್ಲಿ ಅದು ಪ್ರದೇಶ ಅ ದಲ್ಲಿ {a}% ಬಾರಿ ಸರಿ, ಆದರೆ ಪ್ರದೇಶ ಆ ದಲ್ಲಿ {c}% ಮಾತ್ರ: <b>{g} ಅಂಕಗಳ</b> ಅಂತರ (ಅನುಕರಿಸಿದ ಸಂಖ್ಯೆಗಳು).","sw.bFix":"ಸಮಸ್ಯೆ ಸಸ್ಯಗಳಲ್ಲಿಲ್ಲ; ದತ್ತಾಂಶದಲ್ಲಿದೆ. ಪರಿಹಾರ: ಪ್ರದೇಶ ಆ ದಿಂದ ಇನ್ನಷ್ಟು ಫೋಟೋಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ, ಪ್ರತಿ ಗುಂಪಿನ ನಿಖರತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.","sw.bFair":"ಸಮತೋಲಿತ ದತ್ತಾಂಶದಿಂದ ಎರಡೂ ಪ್ರದೇಶಗಳು ಹತ್ತಿರವಿವೆ, ಆದ್ದರಿಂದ ಆ್ಯಪ್ ಎರಡಕ್ಕೂ ನ್ಯಾಯಯುತವಾಗಿದೆ.","sw.b5":"ಪ್ರಯತ್ನಿಸಿ: ಪ್ರದೇಶ ಆ ದ ಪಾಲನ್ನು 50% ಕ್ಕೆ ಏರಿಸಿ. ಅಂತರ ಕುಗ್ಗುತ್ತದೆ.","sw.t1one":"ಒಂದು ಕಂಪ್ಯೂಟರ್ ಟಿಕ್-ಟ್ಯಾಕ್-ಟೋ ಆಡುತ್ತದೆ. ಇನ್ನೂ 1 ಮನೆ ಖಾಲಿ ಇದೆ, ಈಗ {p} ಆಡುವ ಸರದಿ.","sw.t1":"ಒಂದು ಕಂಪ್ಯೂಟರ್ ಟಿಕ್-ಟ್ಯಾಕ್-ಟೋ ಆಡುತ್ತದೆ. ಇನ್ನೂ {e} ಮನೆಗಳು ಖಾಲಿ ಇವೆ, ಈಗ {p} ಆಡುವ ಸರದಿ.","sw.t2":"<b>ಮಿನಿಮ್ಯಾಕ್ಸ್</b> ಸಾಧ್ಯವಿರುವ ಪ್ರತಿ ಆಟವನ್ನೂ ಮುಂದೆ ನೋಡುತ್ತದೆ. ಇನ್ನೊಬ್ಬ ಆಟಗಾರ ಯಾವಾಗಲೂ ತನ್ನ ಅತ್ಯುತ್ತಮ ನಡೆಯನ್ನೇ ಆರಿಸುತ್ತಾನೆ ಎಂದು ಭಾವಿಸಿ, ಕೆಟ್ಟ ಫಲಿತಾಂಶ ಉತ್ತಮವಾಗಿರುವ ನಡೆಯನ್ನು ಆರಿಸುತ್ತದೆ.","sw.t3oneWin":"ಅದು 1 ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ <b>ಮನೆ {s}</b> (ಹಸಿರು) ಆರಿಸುತ್ತದೆ: ಅದು ಖಚಿತವಾಗಿ ಗೆಲ್ಲಬಲ್ಲದು.","sw.t3oneLose":"ಅದು 1 ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ <b>ಮನೆ {s}</b> (ಹಸಿರು) ಆರಿಸುತ್ತದೆ: ಅದು ಏನು ಮಾಡಿದರೂ ಸೋಲುತ್ತದೆ.","sw.t3oneDraw":"ಅದು 1 ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ <b>ಮನೆ {s}</b> (ಹಸಿರು) ಆರಿಸುತ್ತದೆ: ಅದು ಪಡೆಯಬಹುದಾದ ಉತ್ತಮ ಫಲಿತಾಂಶ ಸಮ.","sw.t3Win":"ಅದು {n} ಸ್ಥಿತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ <b>ಮನೆ {s}</b> (ಹಸಿರು) ಆರಿಸುತ್ತದೆ: ಅದು ಖಚಿತವಾಗಿ ಗೆಲ್ಲಬಲ್ಲದು.","sw.t3Lose":"ಅದು {n} ಸ್ಥಿತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ <b>ಮನೆ {s}</b> (ಹಸಿರು) ಆರಿಸುತ್ತದೆ: ಅದು ಏನು ಮಾಡಿದರೂ ಸೋಲುತ್ತದೆ.","sw.t3Draw":"ಅದು {n} ಸ್ಥಿತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ <b>ಮನೆ {s}</b> (ಹಸಿರು) ಆರಿಸುತ್ತದೆ: ಅದು ಪಡೆಯಬಹುದಾದ ಉತ್ತಮ ಫಲಿತಾಂಶ ಸಮ.","sw.t4":"ಖಾಲಿ ಮನೆಗಳು ಹೆಚ್ಚಾದರೆ ಪರಿಶೀಲಿಸಬೇಕಾದ ಆಟಗಳು ತುಂಬಾ ಹೆಚ್ಚು. ಚದುರಂಗದಲ್ಲಿ ಅವು ಅತಿ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಚದುರಂಗ ಪ್ರೋಗ್ರಾಂಗಳು ಬೇಗನೆ ಮುಂದೆ ನೋಡುವುದನ್ನು ನಿಲ್ಲಿಸಬೇಕು.","sw.t5":"ಪ್ರಯತ್ನಿಸಿ: ಖಾಲಿ ಮನೆಗಳ ಸಂಖ್ಯೆಯನ್ನು ಹೆಚ್ಚಿಸಿ. ಹುಡುಕಿದ ಸ್ಥಿತಿಗಳ ಎಣಿಕೆ ತುಂಬಾ ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ.",
  "name":"ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ: ದತ್ತಾಂಶದಿಂದ ಕಲಿಕೆ ಮತ್ತು ಆಟದ ಹುಡುಕಾಟ",
  "fsub":"ಮಾದರಿ ಹೆಸರಿಸಿದ ತರಬೇತಿ ದತ್ತಾಂಶದಿಂದ ನಿಯಮ ಕಲಿಯುತ್ತದೆ (ಲಕ್ಷಣಗಳು → ಹೆಸರು); ಹೊಸ ಪರೀಕ್ಷಾ ದತ್ತಾಂಶದಲ್ಲಿ ಅಳೆಯಲಾಗುತ್ತದೆ; ತುಂಬಾ ಸಂಕೀರ್ಣ ಮಾದರಿ ಅತಿಹೊಂದಿಕೆ ಮಾಡುತ್ತದೆ, ಅಸಮತೋಲ ದತ್ತಾಂಶ ಪಕ್ಷಪಾತದ ಫಲಿತಾಂಶ ಕೊಡುತ್ತದೆ; ಆಟದ ಬುದ್ಧಿಮತ್ತೆ ನಡೆಗಳ ವೃಕ್ಷದಲ್ಲಿ ಹುಡುಕುತ್ತದೆ",
  "idea":"ಯಂತ್ರ ಕಲಿಕೆ ಮನುಷ್ಯ ಬರೆದ ನಿಯಮಗಳ ಬದಲು ಉದಾಹರಣೆಗಳಲ್ಲಿ ಮಾದರಿಗಳನ್ನು ಹುಡುಕುತ್ತದೆ. ಪ್ರತಿ ಉದಾಹರಣೆಗೆ ಲಕ್ಷಣಗಳು (ಗಾತ್ರ, ಬಣ್ಣ) ಮತ್ತು ಹೆಸರು (ಮಾವು ಅಥವಾ ನಿಂಬೆ) ಇರುತ್ತವೆ. ಮಾದರಿ ಕೆಲವು ದತ್ತಾಂಶದಲ್ಲಿ ತರಬೇತಿ ಪಡೆದು, ಎಂದೂ ನೋಡದ ದತ್ತಾಂಶದಲ್ಲಿ ಪರೀಕ್ಷಿಸಲ್ಪಡುತ್ತದೆ. ಅದು ತನ್ನ ದತ್ತಾಂಶದಷ್ಟೇ ಒಳ್ಳೆಯದು ಮತ್ತು ನ್ಯಾಯಯುತ, ಅತಿಹೊಂದಿಕೆ ಮಾಡಬಹುದು, ಜಗತ್ತನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದಿಲ್ಲ. ಮಿನಿಮ್ಯಾಕ್ಸ್‌ನಂತಹ ಆಟದ ಬುದ್ಧಿಮತ್ತೆ ಪ್ರತಿ ಸಾಧ್ಯ ನಡೆಯನ್ನು ಮುಂದೆ ನೋಡುತ್ತದೆ.",
  "p.n":"ತರಬೇತಿ ಉದಾಹರಣೆಗಳು","p.k":"k ನೆರೆಯವರು / ವಕ್ರದ ಘಾತ / ಖಾಲಿ ಮನೆಗಳು","p.b":"ಗುಂಪು ಆ ದತ್ತಾಂಶದ ಪಾಲು",
  "ex.fruit":"🥭 ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಹಣ್ಣು ವಿಂಗಡಣೆ","ex.overfit":"📈 ಅತಿಹೊಂದಿಕೆ: ಓದಿನ ಗಂಟೆ ಮತ್ತು ಅಂಕ","ex.bias":"🌿 ಪಕ್ಷಪಾತದ ದತ್ತಾಂಶ: ಬೆಳೆ ರೋಗ ಆ್ಯಪ್","ex.ttt":"⭕ ಆಟದ ಹುಡುಕಾಟ: ಟಿಕ್ ಟ್ಯಾಕ್ ಟೋ ಮಿನಿಮ್ಯಾಕ್ಸ್",
  "v.train":"ತರಬೇತಿ ಉದಾಹರಣೆಗಳು","v.acc":"ಪರೀಕ್ಷಾ ನಿಖರತೆ","v.pts":"ತರಬೇತಿ ಬಿಂದುಗಳು","v.deg":"ವಕ್ರದ ಘಾತ","v.trerr":"ತರಬೇತಿ ದೋಷ","v.teerr":"ಪರೀಕ್ಷಾ ದೋಷ","v.share":"ಪ್ರದೇಶ ಆ ಫೋಟೋಗಳು","v.accA":"ನಿಖರತೆ, ಪ್ರದೇಶ ಅ","v.accB":"ನಿಖರತೆ, ಪ್ರದೇಶ ಆ","v.empty":"ಖಾಲಿ ಮನೆಗಳು","v.nodes":"ಹುಡುಕಿದ ಸ್ಥಿತಿಗಳು","v.best":"ಉತ್ತಮ ನಡೆ",
  "c.mango":"ಮಾವು","c.lime":"ನಿಂಬೆ","c.size":"ಗಾತ್ರ","c.yellow":"ಹಳದಿತನ","c.knn":"{k} ಹತ್ತಿರದ ಉದಾಹರಣೆಗಳ ಮತ","c.acc":"ಪರೀಕ್ಷಾ ನಿಖರತೆ: {a} %","c.pipe":"ದತ್ತಾಂಶ → ತರಬೇತಿ → ಪರೀಕ್ಷೆ → ಬಳಕೆ","c.feat":"ಲಕ್ಷಣಗಳು: ಗಾತ್ರ, ಬಣ್ಣ · ಹೆಸರು: ಹಣ್ಣು",
  "c.hours":"ಓದಿನ ಗಂಟೆಗಳು","c.score":"ಅಂಕ","c.deg":"ವಕ್ರದ ಘಾತ: {d}","c.tr":"ತರಬೇತಿ ದೋಷ {e}","c.te":"ಪರೀಕ್ಷಾ ದೋಷ {e}","c.truth":"ನಿಜ ಮಾದರಿ","c.model":"ಮಾದರಿ","c.over":"ಅತಿಹೊಂದಿಕೆ: ಗದ್ದಲವನ್ನು ಬಾಯಿಪಾಠ ಮಾಡಿತು","c.good":"ಒಳ್ಳೆಯ ಹೊಂದಿಕೆ: ಹೊಸ ದತ್ತಾಂಶದಲ್ಲಿ ಕೆಲಸ",
  "c.grpA":"ಪ್ರದೇಶ ಅ","c.grpB":"ಪ್ರದೇಶ ಆ","c.data":"ತರಬೇತಿ ಫೋಟೋಗಳ {s} %","c.accaxis":"ಹೊಸ ಫೋಟೋಗಳಲ್ಲಿ ನಿಖರತೆ","c.gap":"ಅಂತರ: {g} ಅಂಕ","c.sim":"(ಅನುಕರಿಸಿದ ಸಂಖ್ಯೆಗಳು)","c.unfair":"ಅನ್ಯಾಯ: ಪ್ರದೇಶ ಆ ದತ್ತಾಂಶ ಇನ್ನಷ್ಟು ಸಂಗ್ರಹಿಸು","c.fair":"ಹತ್ತಿರ: ದತ್ತಾಂಶ ಸಮತೋಲ",
  "c.sq":"ಮನೆ {s}","c.turn":"{p} ಆಡುವ ಸರದಿ: ಹಸಿರಿನಲ್ಲಿ ಉತ್ತಮ ನಡೆ","c.tree":"ಮುನ್ನೋಟದ ಪ್ರತಿ ಮಟ್ಟದಲ್ಲಿ ಸ್ಥಿತಿಗಳು","c.nodes":"ಮಿನಿಮ್ಯಾಕ್ಸ್ {n} ಸ್ಥಿತಿ ಹುಡುಕಿತು","c.best":"ಉತ್ತಮ: ಮನೆ {s}","c.win":"ಖಚಿತ ಗೆಲುವು","c.lose":"ಹೇಗಾದರೂ ಸೋಲು","c.draw":"ಉತ್ತಮ ಆಟದಲ್ಲಿ ಸಮ",
  "t1.fruit":"ಮಾದರಿಯ ಬಳಿ {n} ಹೆಸರಿಸಿದ ಹಣ್ಣುಗಳಿವೆ. ಹೊಸ ಹಣ್ಣು ತನ್ನ {k} ಹತ್ತಿರದ ನೆರೆಯವರ ಮತದಿಂದ ವರ್ಗೀಕರಣಗೊಳ್ಳುತ್ತದೆ. ನೋಡದ 120 ಹಣ್ಣುಗಳಲ್ಲಿ {a} % ಬಾರಿ ಸರಿ.",
  "t1.overfit":"{n} ಬಿಂದುಗಳಿಗೆ ಘಾತ {d} ವಕ್ರ ಹೊಂದಿಸಲಾಗಿದೆ. ತರಬೇತಿ ದೋಷ {tr}; ಹೊಸ ಬಿಂದುಗಳಲ್ಲಿ ದೋಷ {te}.",
  "t1.bias":"ತರಬೇತಿ ಫೋಟೋಗಳಲ್ಲಿ {b} % ಮಾತ್ರ ಪ್ರದೇಶ ಆ ದವು. ಆ್ಯಪ್ ಪ್ರದೇಶ ಅ ದಲ್ಲಿ {a} % ನಿಖರ, ಆ ದಲ್ಲಿ {c} %: ಅಂತರ ದತ್ತಾಂಶದಿಂದ, ಸಸಿಗಳಿಂದಲ್ಲ.",
  "t1.ttt":"{e} ಖಾಲಿ ಮನೆಗಳೊಂದಿಗೆ ಮಿನಿಮ್ಯಾಕ್ಸ್ ಪ್ರತಿ ಸಾಧ್ಯ ಆಟವನ್ನು ಕೊನೆಯವರೆಗೆ ಪ್ರಯತ್ನಿಸುತ್ತದೆ: {n} ಸ್ಥಿತಿಗಳು. ಅದು ಮನೆ {s} ಆರಿಸುತ್ತದೆ ({o}).",
  "t2.fruit":"ಲಕ್ಷಣಗಳು ಮಾದರಿ ನೋಡುವ ಅಳತೆಗಳು. ಒಳ್ಳೆಯ ಲಕ್ಷಣಗಳು ವರ್ಗಗಳನ್ನು ಬೇರ್ಪಡಿಸುತ್ತವೆ; ಚಿಕ್ಕ k ಪ್ರತಿ ವಿಚಿತ್ರ ಉದಾಹರಣೆಯನ್ನು ಅನುಸರಿಸುತ್ತದೆ, ದೊಡ್ಡ k ಗಡಿಯನ್ನು ನಯಗೊಳಿಸುತ್ತದೆ.",
  "t2.over":"ಅತಿಹೊಂದಿಕೆ: ಅಲೆಅಲೆಯ ವಕ್ರ ಪ್ರತಿ ತರಬೇತಿ ಬಿಂದುವಿನ ಮೂಲಕ ಹೋಗುತ್ತದೆ ಆದರೆ ಹೊಸದನ್ನು ತಪ್ಪಿಸುತ್ತದೆ. ಸರಳ ಮಾದರಿ ಉತ್ತಮವಾಗಿ ಸಾಮಾನ್ಯೀಕರಿಸುತ್ತದೆ.",
  "t2.ok":"ಈ ಮಾದರಿ ಗದ್ದಲವಲ್ಲ, ಪ್ರವೃತ್ತಿಯನ್ನು ಅನುಸರಿಸುವಷ್ಟು ಸರಳ; ಆದ್ದರಿಂದ ಹೊಸ ದತ್ತಾಂಶದಲ್ಲೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
  "t2.bias":"ದತ್ತಾಂಶದ ಪಕ್ಷಪಾತ ಫಲಿತಾಂಶದ ಪಕ್ಷಪಾತವಾಗುತ್ತದೆ. ಪ್ರತಿ ಗುಂಪಿನ ನಿಖರತೆ ಪರೀಕ್ಷಿಸಿ, ಕಡಿಮೆ ಇರುವ ಗುಂಪುಗಳ ದತ್ತಾಂಶ ಇನ್ನಷ್ಟು ಸಂಗ್ರಹಿಸು.",
  "t2.ttt":"ಮಿನಿಮ್ಯಾಕ್ಸ್: ಇಬ್ಬರೂ ಅತ್ಯುತ್ತಮವಾಗಿ ಆಡುತ್ತಾರೆ ಎಂದು ಭಾವಿಸು; ಕೆಟ್ಟ ಫಲಿತಾಂಶ ಉತ್ತಮವಾಗಿರುವ ನಡೆ ಆರಿಸು. ಚದುರಂಗ ಪ್ರೋಗ್ರಾಂಗಳೂ ಹೀಗೆ ಹುಡುಕುತ್ತವೆ, ಆದರೆ ವೃಕ್ಷ ಕತ್ತರಿಸಬೇಕು.",
  "t3":"ಕೇಳು: ಒಂದು ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ವ್ಯವಸ್ಥೆ ಎಲ್ಲರಿಗೂ ಕೆಲಸ ಮಾಡುತ್ತದೆಯೇ ಎಂದು ಹೇಗೆ ಪರೀಕ್ಷಿಸುವೆ? ಯಾವ ದತ್ತಾಂಶ ಬೇಕು, ಯಾರು ನಿರ್ಧರಿಸಬೇಕು?",
  "t4":"ಇಂದು ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ಎಲ್ಲಿ: ಸಂಚಾರ ಊಹಿಸುವ ನಕ್ಷೆಗಳು, ಫೋನ್ ಕೀಲಿಮಣೆ, ಫೋಟೋ ಹುಡುಕಾಟ, ಸ್ಪ್ಯಾಮ್ ಸೋಸು, ಶಿಫಾರಸುಗಳು, ರೋಬೋ ಮತ್ತು ಕಾರುಗಳ ಸಂವೇದಕಗಳು.",
  "t5":"ಮಿತಿಗಳು: ಮಾದರಿ ವಿಶ್ವಾಸದಿಂದ ತಪ್ಪಾಗಬಹುದು, ತನ್ನ ದತ್ತಾಂಶದ ಮಾದರಿಗಳನ್ನು ಮಾತ್ರ ತಿಳಿದಿರುತ್ತದೆ, ತನ್ನನ್ನು ವಿವರಿಸುವುದಿಲ್ಲ. ನಿರ್ಧಾರಗಳ ಹೊಣೆ ಮನುಷ್ಯರದೇ.",
  "t6":"ಮಾದರಿ ನೋಡದ ದತ್ತಾಂಶದಲ್ಲಿ ಯಾವಾಗಲೂ ಪರೀಕ್ಷಿಸು: ತರಬೇತಿ ನಿಖರತೆ ಒಂದೇ ಮಾದರಿಯನ್ನು ಹೊಗಳುತ್ತದೆ.",
  "q1.fruit":"ಫಲಕದಲ್ಲಿ: {n} ತರಬೇತಿ ಹಣ್ಣುಗಳು, k = {k} ಇರುವ k-ಹತ್ತಿರದ ನೆರೆ ಮಾದರಿ. ಹೊಸ ಹಣ್ಣಿಗೆ ಹೆಸರು ಹೇಗೆ, ನಿಖರತೆ ಎಷ್ಟು?","s1f":"k ಹತ್ತಿರದ ತರಬೇತಿ ಹಣ್ಣು ಹುಡುಕು; ಬಹುಮತದ ಹೆಸರು ಗೆಲ್ಲುತ್ತದೆ","a.acc":"ನಿಖರತೆ {a} %",
  "q1.over":"ಫಲಕದಲ್ಲಿ: {n} ತರಬೇತಿ ಬಿಂದುಗಳ ಮೂಲಕ ಘಾತ {d} ವಕ್ರ. ತರಬೇತಿ, ಪರೀಕ್ಷಾ ದೋಷ ಹೋಲಿಸು. ಅತಿಹೊಂದಿಕೆಯೇ?","s1o":"ಪರೀಕ್ಷಾ ದೋಷ ತರಬೇತಿ ದೋಷಕ್ಕಿಂತ ತುಂಬಾ ಹೆಚ್ಚು → ಅತಿಹೊಂದಿಕೆ",
  "q1.bias":"ಫಲಕದಲ್ಲಿ: ತರಬೇತಿ ಫೋಟೋಗಳ {b} % ಪ್ರದೇಶ ಆ ದವು. ನಿಖರತೆಯ ಅಂತರ ಎಷ್ಟು, ತಂಡ ಏನು ಮಾಡಬೇಕು?","s1b":"ಪ್ರದೇಶ ಆ ಫೋಟೋ ಇನ್ನಷ್ಟು ಸಂಗ್ರಹಿಸಿ ಪ್ರತಿ ಗುಂಪನ್ನು ಬೇರೆಯಾಗಿ ಪರೀಕ್ಷಿಸು","a.bias":"ಅಂತರ {g} ಅಂಕ; ದತ್ತಾಂಶ ಸರಿಪಡಿಸು, ಪ್ರತಿ ಗುಂಪು ಪರೀಕ್ಷಿಸು",
  "q1.ttt":"ಫಲಕದಲ್ಲಿ: {e} ಖಾಲಿ ಮನೆಗಳ ಟಿಕ್ ಟ್ಯಾಕ್ ಟೋ. ಮಿನಿಮ್ಯಾಕ್ಸ್ ಯಾವ ನಡೆ ಆರಿಸುತ್ತದೆ?","s1t":"ಪ್ರತಿ ನಡೆ, ಪ್ರತಿ ಉತ್ತರವನ್ನು ಆಟದ ಕೊನೆಯವರೆಗೆ ಪ್ರಯತ್ನಿಸು","a.ttt":"ಮನೆ {s} ({o})",
  "q2":"ಒಂದು ಮಾದರಿಯನ್ನು {n} ಹೊಸ ಫೋಟೋಗಳಲ್ಲಿ ಪರೀಕ್ಷಿಸಿದಾಗ {c} ಸರಿಯಾಗಿ ಗುರುತಿಸಿತು. ಅದರ ನಿಖರತೆ ಎಷ್ಟು?","s2":"ನಿಖರತೆಯನ್ನು ಪರೀಕ್ಷಾ ದತ್ತಾಂಶದಲ್ಲಿ ಅಳೆಯುತ್ತಾರೆ, ತರಬೇತಿಯಲ್ಲಲ್ಲ",
  "q3":"k = {k}: ಹತ್ತಿರದ {k} ಹಣ್ಣುಗಳು {y} ಮಾವು, {g} ನಿಂಬೆ. ಹೊಸ ಹಣ್ಣಿಗೆ ಯಾವ ಹೆಸರು?","s3":"ನೆರೆಯವರ ಬಹುಮತ ಮತ","s3b":"{y} ಮಾವು ವಿರುದ್ಧ {g} ನಿಂಬೆ",
  "q4.0":"ಹೆಚ್ಚಾಗಿ ಒಂದೇ ಉಚ್ಚಾರದಲ್ಲಿ ತರಬೇತಿ ಪಡೆದ ಮಾತಿನ ಆ್ಯಪ್ ಬೇರೆಯವುಗಳಲ್ಲಿ ತಡವರಿಸುತ್ತದೆ. ಕಾರಣ ಏನು?","q4.1":"ಮಾದರಿ ತರಬೇತಿ ದತ್ತಾಂಶದಲ್ಲಿ 100 %, ಹೊಸದರಲ್ಲಿ 60 %. ಏನು ತಪ್ಪಾಯಿತು?","q4.2":"ಸ್ಪ್ಯಾಮ್ ಸೋಸು ಎಲ್ಲವನ್ನೂ ಸುರಕ್ಷಿತ ಎನ್ನುತ್ತದೆ; 90 % ಸುರಕ್ಷಿತವಾದ್ದರಿಂದ 90 % ನಿಖರ. ಅದು ಒಳ್ಳೆಯದೇ?",
  "s4a":"ಹೊಸ ದತ್ತಾಂಶದಲ್ಲಿ ಮತ್ತು ಪ್ರತಿ ಗುಂಪಿಗೆ ಸಾಧನೆ ಹೋಲಿಸು.","s4b":"ಒಂದೇ ಸಂಖ್ಯೆಯಲ್ಲ, ದತ್ತಾಂಶ ಮತ್ತು ದೋಷದ ಪ್ರಕಾರ ನೋಡು.",
  "a4.0":"ಪಕ್ಷಪಾತದ ತರಬೇತಿ ದತ್ತಾಂಶ: ಇನ್ನಷ್ಟು ಉಚ್ಚಾರ ಸಂಗ್ರಹಿಸು","a4.1":"ಅತಿಹೊಂದಿಕೆ: ಮಾದರಿ ಸರಳಗೊಳಿಸು ಅಥವಾ ದತ್ತಾಂಶ ಹೆಚ್ಚಿಸು","a4.2":"ಇಲ್ಲ: ಅದು ಸ್ಪ್ಯಾಮ್ ಹಿಡಿಯುವುದೇ ಇಲ್ಲ; ಎರಡೂ ದೋಷ ಪ್ರಕಾರ ನೋಡು",
  "q5":"{e} ಖಾಲಿ ಮನೆಗಳ ಟಿಕ್ ಟ್ಯಾಕ್ ಟೋ, ಬೇಗನೆ ಗೆಲುವು ಇಲ್ಲ: ಮಿನಿಮ್ಯಾಕ್ಸ್ ಗರಿಷ್ಠ ಎಷ್ಟು ಪೂರ್ಣ ನಡೆಗಳ ಕ್ರಮ ಪರೀಕ್ಷಿಸಬೇಕು?","s5":"ಪ್ರತಿ ನಡೆ ಒಂದು ಮನೆ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ","a5":"{n} ಕ್ರಮಗಳು",
  "q6.0":"ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ಜಗತ್ತನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವ ಮನುಷ್ಯನಂತೆಯೇ?","q6.1":"ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ವ್ಯವಸ್ಥೆ ತಪ್ಪು ಮಾಡಿದರೆ ಹೊಣೆ ಯಾರದು?","q6.2":"ಮಾದರಿ ತನ್ನ ತರಬೇತಿ ದತ್ತಾಂಶಕ್ಕಿಂತ ಉತ್ತಮವಾಗಬಹುದೇ?",
  "s6a":"ಮಾದರಿಗಳು ದತ್ತಾಂಶದಲ್ಲಿ ಮಾದರಿಗಳನ್ನು ಹುಡುಕುತ್ತವೆ; ಅರ್ಥ ತಿಳಿಯುವುದಿಲ್ಲ.","s6b":"ಮನುಷ್ಯರು ದತ್ತಾಂಶ ಆರಿಸಿ, ವ್ಯವಸ್ಥೆ ಪರೀಕ್ಷಿಸಿ, ಫಲಿತಾಂಶದಂತೆ ಕ್ರಮ ಕೈಗೊಳ್ಳುತ್ತಾರೆ.",
  "a6.0":"ಇಲ್ಲ: ಅದು ದತ್ತಾಂಶದ ಮಾದರಿಗಳನ್ನು ಹೊಂದಿಸುತ್ತದೆ","a6.1":"ಅದನ್ನು ನಿರ್ಮಿಸಿ ಬಳಸುವ ಮನುಷ್ಯರು","a6.2":"ಇಲ್ಲ: ದತ್ತಾಂಶದ ಕೊರತೆ ಮತ್ತು ಪಕ್ಷಪಾತ ಅದಕ್ಕೂ ಬರುತ್ತವೆ"
 }
},
kw:{
  en:{law:["artificial intelligence","machine learning","training data","overfitting","nearest neighbour","nearest neighbor","classifier","minimax","game tree","ai bias"],
    ex:{fruit:["mangoes and limes","sort mangoes","classifier","sorting fruit"],overfit:["overfitting","degree 9","study hours"],bias:["ai bias","training photos","biased data","group b"],ttt:["tic-tac-toe","tic tac toe","noughts and crosses","minimax"]},
    param:{n:["examples"]}},
  es:{law:["inteligencia artificial","aprendizaje automático","datos de entrenamiento","sobreajuste","minimax"],ex:{fruit:["mangos y limas","clasificar"],overfit:["sobreajuste","horas de estudio"],bias:["sesgo","datos sesgados"],ttt:["tres en raya","minimax"]},param:{n:["ejemplos"]}},
  hi:{law:["कृत्रिम बुद्धि","मशीन लर्निंग","यंत्र अधिगम","अति-अनुकूलन","मिनिमैक्स"],ex:{fruit:["आम और नींबू","वर्गीकरण"],overfit:["अति-अनुकूलन","पढ़ाई के घंटे"],bias:["पक्षपात","समूह ख"],ttt:["टिक-टैक-टो","टिक टैक टो","मिनिमैक्स"]},param:{n:["उदाहरण"]}},
  te:{law:["కృత్రిమ మేధ","యంత్ర అభ్యాస","అతిగా సరిపోల","మినిమాక్స్"],ex:{fruit:["మామిడి, నిమ్మ","వర్గీకరణ"],overfit:["అతిగా సరిపోలడం","చదువు గంటలు"],bias:["పక్షపాత దత్తాంశం"],ttt:["టిక్ టాక్ టో","మినిమాక్స్"]},param:{n:["ఉదాహరణలు"]}},
  ta:{law:["செயற்கை நுண்ணறிவு","இயந்திரக் கற்றல்","மிகைப்பொருத்தம்","மினிமேக்ஸ்"],ex:{fruit:["மாம்பழம், எலுமிச்சை","வகைப்படுத்து"],overfit:["மிகைப்பொருத்தம்","படிப்பு நேரம்"],bias:["பயிற்சித் தரவில் பக்கச்சார்பு","பக்கச்சார்புத் தரவு"],ttt:["டிக் டாக் டோ","மினிமேக்ஸ்"]},param:{n:["எடுத்துக்காட்டுகள்"]}},
  kn:{law:["ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ","ಯಂತ್ರ ಕಲಿಕೆ","ಅತಿಹೊಂದಿಕೆ","ಮಿನಿಮ್ಯಾಕ್ಸ್"],ex:{fruit:["ಮಾವು ಮತ್ತು ನಿಂಬೆ","ವರ್ಗೀಕರಣ"],overfit:["ಅತಿಹೊಂದಿಕೆ","ಓದಿನ ಗಂಟೆ"],bias:["ಪಕ್ಷಪಾತದ ದತ್ತಾಂಶ","ಪಕ್ಷಪಾತ"],ttt:["ಟಿಕ್ ಟ್ಯಾಕ್ ಟೋ","ಮಿನಿಮ್ಯಾಕ್ಸ್"]},param:{n:["ಉದಾಹರಣೆಗಳು"]}}
}
});
})(window.TB);
