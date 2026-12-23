// Graphs and Networks: Adjacency, BFS/DFS, Euler, MST, Dijkstra, Route Inspection, TSP Bounds, Critical Path, Max Flow — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,rint}=TB;
const ID='graphtheory', tx=TB.tr(ID);
const MD=['▦ aᵢⱼ','◎ ⇉ ◎◎','⤵ ↩','⟳ Σ d(v)','🌳 Σw ↑','🌳 ← s','📍 d(s, v)','🔁 ≤ T ≤','⏱ e, l','⇶ ma⁠x = mi⁠n'];
const MK=['adj','bfs','dfs','eul','kru','prim','dij','tsp','cpa','flow'], mi=v=>Math.max(0,MD.indexOf(v));
const V='ABCDEFG', P=[[90,260],[215,120],[215,410],[345,265],[480,120],[480,410],[600,265]];
const E0=[['A','B',7],['A','C',5],['B','D',6],['C','D',4],['B','E',9],['D','E',5],['D','F',7],['C','F',10],['E','G',6],['F','G',4]];
// activity network (activity on arc): from node, to node, duration
const AN=[[1,'A',2,3],[1,'B',3,4],[2,'C',4,5],[3,'D',4,2],[3,'E',5,6],[4,'F',6,4],[5,'G',6,3]], NP={1:[80,265],2:[220,120],3:[220,410],4:[380,200],5:[380,410],6:[560,265]};
const vi=c=>V.indexOf(c);
const graph=w=>{ const E=E0.map(e=>e[0]+e[1]==='CF'?[e[0],e[1],w]:e), adj=V.split('').map(()=>[]), W=[...Array(7)].map(()=>Array(7).fill(Infinity));
  E.forEach(([a,b,x])=>{ adj[vi(a)].push(vi(b)); adj[vi(b)].push(vi(a)); W[vi(a)][vi(b)]=W[vi(b)][vi(a)]=x; }); adj.forEach(l=>l.sort((u,v)=>u-v)); for(let i=0;i<7;i++) W[i][i]=0;
  const D=W.map(r=>r.slice()); for(let k=0;k<7;k++) for(let i=0;i<7;i++) for(let j=0;j<7;j++) if(D[i][k]+D[k][j]<D[i][j]) D[i][j]=D[i][k]+D[k][j];
  return {E,adj,W,D}; };
const mstOf=(nodes,Wt)=>{ const inT=[nodes[0]], ed=[]; while(inT.length<nodes.length){ let best=null; for(const u of inT) for(const v of nodes) if(!inT.includes(v)&&isFinite(Wt[u][v])&&(!best||Wt[u][v]<best[2]||(Wt[u][v]===best[2]&&v<best[1]))) best=[u,v,Wt[u][v]]; if(!best) break; ed.push(best); inT.push(best[1]); } return ed; };
TB.topic({
id:ID, subj:'math', ord:175, short:"Σ d(v) = 2|E|",
hint:[],
route:[{re:"graph theory|adjacency (matrix|list)|breadth[- ]first|depth[- ]first|\\bbfs\\b|\\bdfs\\b|eulerian|hamiltonian|kruskal|prim'?s algorithm|dijkstra|route inspection|chinese postman|travell?ing salesman|spanning tree|critical path|activity network|max(imum)? flow|min(imum)? cut|teor[ií]a de grafos|matriz de adyacencia|[aá]rbol (de expansi[oó]n|generador)|camino cr[ií]tico|viajante|cartero chino|flujo m[aá]ximo|recorrido en (anchura|profundidad)",kw:'gtw',s:30}],
formula:'Σ d(v) = 2|E|,  d(v) = mi⁠n(d(u) + w(u, v)),  V − E + F = 2',
params:{ md:{l:'p.md',choice:MD}, s:{l:'p.s',u:'',min:1,max:7,step:1}, w:{l:'p.w',u:'',min:1,max:20,step:1} },
examples:[
  {id:'friends',set:{md:MD[0],s:1,w:10}},
  {id:'metro',set:{md:MD[1],s:1,w:10}},
  {id:'maze',set:{md:MD[2],s:1,w:10}},
  {id:'post',set:{md:MD[3],s:1,w:10}},
  {id:'cable',set:{md:MD[4],s:1,w:10}},
  {id:'delivery',set:{md:MD[6],s:1,w:10}},
  {id:'tour',set:{md:MD[7],s:1,w:10}},
  {id:'build',set:{md:MD[8],s:1,w:6}}
],
calc(p){ const mo=mi(p.md), s=clamp(Math.round(p.s),1,7)-1, w=Math.round(p.w), G=graph(w), R={mo,s,w,G,S:V[s]};
  const deg=G.adj.map(l=>l.length); R.deg=deg; R.tot=G.E.reduce((a,e)=>a+e[2],0);
  // BFS and DFS orders (neighbours in alphabetical order)
  const bfs=[s], seen=new Set([s]); for(let i=0;i<bfs.length;i++) for(const v of G.adj[bfs[i]]) if(!seen.has(v)){ seen.add(v); bfs.push(v); } R.bfs=bfs;
  const dfs=[], sd=new Set(), go=u=>{ sd.add(u); dfs.push(u); for(const v of G.adj[u]) if(!sd.has(v)) go(v); }; go(s); R.dfs=dfs;
  R.lvl=[]; { const L=Array(7).fill(-1); L[s]=0; for(const u of bfs) for(const v of G.adj[u]) if(L[v]<0) L[v]=L[u]+1; R.lvl=L; }
  // Kruskal and Prim
  const so=G.E.slice().sort((a,b)=>a[2]-b[2]||(a[0]+a[1]).localeCompare(b[0]+b[1])), par=[...Array(7).keys()], fd=x=>par[x]===x?x:(par[x]=fd(par[x]));
  R.kr=so.map(e=>{ const a=fd(vi(e[0])), b=fd(vi(e[1])); if(a!==b){ par[a]=b; return [e,true]; } return [e,false]; }); R.mstW=R.kr.filter(x=>x[1]).reduce((a,x)=>a+x[0][2],0);
  R.prim=mstOf([s,...[0,1,2,3,4,5,6].filter(i=>i!==s)],G.W);
  // Dijkstra with order of permanent labels
  const d=Array(7).fill(Infinity), pv=Array(7).fill(-1), done=[]; d[s]=0; while(done.length<7){ let u=-1; for(let i=0;i<7;i++) if(!done.includes(i)&&(u<0||d[i]<d[u])) u=i; done.push(u); for(const v of G.adj[u]) if(d[u]+G.W[u][v]<d[v]){ d[v]=d[u]+G.W[u][v]; pv[v]=u; } }
  const tg=s===6?0:6; const path=[]; for(let v=tg;v>=0;v=pv[v]) path.unshift(v); Object.assign(R,{d,pv,ord:done,tg,path});
  // route inspection
  const odd=[0,1,2,3,4,5,6].filter(i=>deg[i]%2); R.odd=odd; let best=null;
  const pair=(rest,acc,sum)=>{ if(!rest.length){ if(!best||sum<best[1]) best=[acc,sum]; return; } const a=rest[0]; for(let j=1;j<rest.length;j++){ const b=rest[j]; pair(rest.filter((_,k)=>k&&k!==j),[...acc,[a,b]],sum+G.D[a][b]); } };
  pair(odd,[],0); R.pairs=best?best[0]:[]; R.extra=best?best[1]:0; R.route=R.tot+R.extra;
  // TSP bounds on the table of shortest distances
  let cur=s, vis=[s], ub=0; while(vis.length<7){ let nx=-1; for(let i=0;i<7;i++) if(!vis.includes(i)&&(nx<0||G.D[cur][i]<G.D[cur][nx])) nx=i; ub+=G.D[cur][nx]; vis.push(nx); cur=nx; } ub+=G.D[cur][s]; R.nn=vis; R.ub=ub;
  const rest=[0,1,2,3,4,5,6].filter(i=>i!==s), mr=mstOf(rest,G.D), two=rest.map(i=>G.D[s][i]).sort((a,b)=>a-b).slice(0,2); R.lbm=mr.reduce((a,e)=>a+e[2],0); R.two=two; R.lb=R.lbm+two[0]+two[1];
  // activity network: E has duration w
  const A=AN.map(a=>a[1]==='E'?[a[0],a[1],a[2],w]:a), e={1:0}; for(const n of [2,3,4,5,6]) e[n]=Math.max(...A.filter(a=>a[2]===n).map(a=>e[a[0]]+a[3]));
  const l={6:e[6]}; for(const n of [5,4,3,2,1]) l[n]=Math.min(...A.filter(a=>a[0]===n).map(a=>l[a[2]]-a[3])); R.A=A; R.e=e; R.l=l; R.fl=A.map(a=>l[a[2]]-e[a[0]]-a[3]); R.crit=A.filter((a,i)=>R.fl[i]===0).map(a=>a[1]);
  // max flow (Edmonds–Karp) from 1 to 6 with capacities = durations
  const cap={}; A.forEach(a=>{ cap[a[0]+'-'+a[2]]=a[3]; cap[a[2]+'-'+a[0]]=cap[a[2]+'-'+a[0]]||0; }); let flow=0; const aug=[];
  for(let it=0;it<20;it++){ const pr={1:0}, q=[1]; while(q.length&&!pr[6]){ const u=q.shift(); for(const k in cap){ const [a,b]=k.split('-').map(Number); if(a===u&&cap[k]>0&&pr[b]==null){ pr[b]=u; q.push(b); } } } if(pr[6]==null) break;
    let f=Infinity, v=6, pth=[6]; while(v!==1){ const u=pr[v]; f=Math.min(f,cap[u+'-'+v]); v=u; pth.unshift(v); } v=6; while(v!==1){ const u=pr[v]; cap[u+'-'+v]-=f; cap[v+'-'+u]+=f; v=u; } flow+=f; aug.push([pth,f]); }
  const reach=new Set([1]), q=[1]; while(q.length){ const u=q.shift(); for(const k in cap){ const [a,b]=k.split('-').map(Number); if(a===u&&cap[k]>0&&!reach.has(b)){ reach.add(b); q.push(b); } } }
  R.flow=flow; R.aug=aug; R.cut=A.filter(a=>reach.has(a[0])&&!reach.has(a[2])).map(a=>a[1]); R.reach=reach;
  return R; },
vals(p,r,e){ const mo=r.mo, nm=a=>a.map(i=>V[i]).join(', ');
  if(mo===0) return [['|V|, |E|','7, '+r.G.E.length],['Σ d(v)','2 × '+r.G.E.length+' = '+r.deg.reduce((a,b)=>a+b,0)],['d('+r.S+')',String(r.deg[r.s])]];
  if(mo===1) return [[tx('v.order'),nm(r.bfs)]];
  if(mo===2) return [[tx('v.order'),nm(r.dfs)]];
  if(mo===3) return [[tx('v.odd'),nm(r.odd)||'—'],[tx('v.tot'),String(r.tot)],[tx('v.rep'),r.pairs.map(x=>V[x[0]]+V[x[1]]).join(' + ')+' = '+r.extra],[tx('v.route'),String(r.route)]];
  if(mo===4) return [[tx('v.mst'),String(r.mstW)],[tx('v.edges'),r.kr.filter(x=>x[1]).map(x=>x[0][0]+x[0][1]).join(', ')]];
  if(mo===5) return [[tx('v.mst'),String(r.prim.reduce((a,e)=>a+e[2],0))],[tx('v.edges'),r.prim.map(e=>V[e[0]]+V[e[1]]).join(', ')]];
  if(mo===6) return [['d('+r.S+', '+V[r.tg]+')',String(r.d[r.tg])],[tx('v.path'),nm(r.path)],[tx('v.order'),nm(r.ord)]];
  if(mo===7) return [[tx('v.ub'),String(r.ub)],[tx('v.lb'),String(r.lb)],[tx('v.nn'),nm(r.nn)+', '+r.S]];
  if(mo===8) return [[tx('v.dur'),String(r.e[6])],[tx('v.crit'),r.crit.join(', ')],[tx('v.float'),r.A.map((a,i)=>a[1]+' '+r.fl[i]).join(', ')]];
  return [[tx('v.flow'),String(r.flow)],[tx('v.cut'),r.cut.join(', ')+' = '+r.cut.reduce((a,c)=>a+r.A.find(x=>x[1]===c)[3],0)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,e){ const mo=r.mo, nm=a=>a.map(i=>V[i]).join(', '), S=r.S, out=[], W=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); labels and numbers are filled in with {placeholders}.
  out.push(W(mo===8?'net8':mo===9?'net9':'graph'));
  const T=[
    ()=>[W('m0a'),W(r.deg[r.s]===1?'m0b1':'m0b',{E:r.G.E.length,E2:2*r.G.E.length,S,d:r.deg[r.s]}),W('m0c')],
    ()=>[W('m1a',{S}),W('order',{o:nm(r.bfs)}),W('m1c')],
    ()=>[W('m2a',{S}),W('order',{o:nm(r.dfs)}),W('m2c')],
    ()=>[W('m3a',{tot:r.tot}),r.odd.length?W('m3odd',{odd:nm(r.odd),x:r.extra,route:r.route}):W('m3even',{route:r.route}),W('m3c')],
    ()=>[W('m4a'),W('m4b',{l:r.kr.filter(x=>x[1]).map(x=>x[0][0]+x[0][1]).join(', '),w:r.mstW}),W('m4c')],
    ()=>[W('m5a',{S}),W('m5b',{l:r.prim.map(x=>V[x[0]]+V[x[1]]).join(', '),w:r.prim.reduce((a,x)=>a+x[2],0)}),W('m5c')],
    ()=>[W('m6a',{S,T:V[r.tg]}),W('m6b',{d:r.d[r.tg],p:nm(r.path)}),W('m6c')],
    ()=>[W('m7a',{S}),W('m7b',{ub:r.ub,lb:r.lb}),W('m7c')],
    ()=>[W('m8a'),W('m8b',{c:r.crit.join(', '),d:r.e[6]}),W('m8c')],
    ()=>[W('m9a'),W('m9b',{f:r.flow,c:r.cut.join(', ')}),W('m9c')]][mo]();
  out.push(...T);
  return out; },
talk(p,r,e){ const nm=a=>a.map(i=>V[i]).join(', '), o={S:r.S,w:r.w,deg:r.deg[r.s],E:r.G.E.length,bfs:nm(r.bfs),dfs:nm(r.dfs),odd:nm(r.odd),tot:r.tot,ex:r.extra,route:r.route,pairs:r.pairs.map(x=>V[x[0]]+V[x[1]]).join(' + '),mst:r.mstW,pm:r.prim.reduce((a,x)=>a+x[2],0),T:V[r.tg],d:r.d[r.tg],path:nm(r.path),ub:r.ub,lb:r.lb,dur:r.e[6],crit:r.crit.join(', '),flow:r.flow,cut:r.cut.join(', ')};
  return [tx('t1.'+MK[r.mo],o),tx('t2.'+MK[r.mo],o),tx('t3'),tx('t4.'+e.id)]; },
draw(c,W,H,p,r,t,e){
  sky(c,W,H); c.save(); const fin=t>=999, mo=r.mo, G=r.G;
  label(c,{friends:'👥',metro:'🚇',maze:'🧭',post:'📮',cable:'🔌',delivery:'🚚',tour:'🧳',build:'🏗️'}[e.id]+' '+tx('c.m.'+MK[mo]),240,28,THEME.gold,17);
  const node=(x,y,s,col,ring)=>{ c.fillStyle=col; c.beginPath(); c.arc(x,y,20,0,7); c.fill(); if(ring){ c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.arc(x,y,25,0,7); c.stroke(); } c.fillStyle='#fff'; c.font='800 18px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(s,x,y); };
  if(mo>=8){ // activity network
    const A=r.A, cut=new Set(r.cut), steps=fin?99:Math.floor(t%8);
    A.forEach((a,i)=>{ const [x1,y1]=NP[a[0]], [x2,y2]=NP[a[2]], crit=mo===8&&r.fl[i]===0, cc=mo===9&&cut.has(a[1]); c.strokeStyle=crit||cc?THEME.force:THEME.muted; c.lineWidth=crit||cc?6:3;
      const L=Math.hypot(x2-x1,y2-y1), ux=(x2-x1)/L, uy=(y2-y1)/L, ex=x2-ux*30, ey=y2-uy*30; c.beginPath(); c.moveTo(x1+ux*30,y1+uy*30); c.lineTo(ex,ey); c.stroke();
      c.fillStyle=c.strokeStyle; c.beginPath(); c.moveTo(ex+ux*10,ey+uy*10); c.lineTo(ex-uy*8,ey+ux*8); c.lineTo(ex+uy*8,ey-ux*8); c.closePath(); c.fill();
      label(c,mo===8?a[1]+'('+a[3]+')':a[1]+': '+a[3],(x1+x2)/2-uy*20,(y1+y2)/2+ux*20,crit||cc?THEME.force:THEME.ink,14); });
    if(mo===9&&r.aug.length){ const k=fin?r.aug.length-1:Math.floor(t)%r.aug.length, [pth,f]=r.aug[k]; c.strokeStyle=THEME.good; c.lineWidth=3; c.setLineDash([8,6]); c.beginPath(); pth.forEach((n,i)=>{ const [x,y]=NP[n]; i?c.lineTo(x,y):c.moveTo(x,y); }); c.stroke(); c.setLineDash([]); label(c,'+'+f,NP[pth[1]][0],NP[pth[1]][1]-40,THEME.good,14); }
    Object.keys(NP).forEach(n=>{ const [x,y]=NP[n]; c.fillStyle=THEME.panel; rr(c,x-34,y-30,68,60,10); c.fill(); c.strokeStyle=mo===9&&r.reach.has(+n)?THEME.good:THEME.vel; c.lineWidth=3; rr(c,x-34,y-30,68,60,10); c.stroke();
      c.fillStyle=THEME.ink; c.font='800 16px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(n,x,y-12); if(mo===8&&(+n<=steps+1)){ c.fillStyle=THEME.good; c.font='800 14px '+CF; c.fillText(r.e[n]+' | '+r.l[n],x,y+12); } });
    const L=mo===8?[tx('c.el'),...r.A.map((a,i)=>`${a[1]}: ${a[0]} → ${a[2]}, ${a[3]}, ${tx('c.fl')} ${r.fl[i]}`),`${tx('c.crit')}: ${r.crit.join(' → ')} = ${r.e[6]}`]:[...r.aug.map(([pth,f])=>pth.join(' → ')+': '+f),`${tx('c.maxf')} = ${r.flow}`,`${tx('c.cut')}: ${r.cut.join(', ')}`];
    readout(c,L,640,60); c.restore(); return; }
  const nm=a=>a.map(i=>V[i]).join(', ');
  // highlight sets per mode, revealed over time
  const hiE=new Set(), hiV=new Set(); let steps;
  const ord=mo===1?r.bfs:mo===2?r.dfs:mo===6?r.ord:mo===7?r.nn:null;
  if(ord){ steps=fin?ord.length:1+Math.floor(t%9)%ord.length; ord.slice(0,steps).forEach(v=>hiV.add(v));
    if(mo===6){ ord.slice(0,steps).forEach(v=>{ if(r.pv[v]>=0) hiE.add([v,r.pv[v]].sort().join('')); }); }
    else if(mo===7){ for(let i=1;i<steps;i++) hiE.add([ord[i-1],ord[i]].sort().join('')); if(steps===ord.length) hiE.add([ord[ord.length-1],ord[0]].sort().join('')); }
    else { const par=Array(7).fill(-1), sn=new Set([r.s]); if(mo===1){ for(const u of r.bfs) for(const v of G.adj[u]) if(!sn.has(v)){ sn.add(v); par[v]=u; } } else { const go=u=>{ for(const v of G.adj[u]) if(!sn.has(v)){ sn.add(v); par[v]=u; go(v); } }; go(r.s); }
      ord.slice(1,steps).forEach(v=>hiE.add([v,par[v]].sort().join(''))); } }
  else if(mo===4||mo===5){ const list=mo===4?r.kr.filter(x=>x[1]).map(x=>[vi(x[0][0]),vi(x[0][1])]):r.prim.map(x=>[x[0],x[1]]); steps=fin?list.length:Math.floor(t%8)%(list.length+1); list.slice(0,steps).forEach(([a,b])=>{ hiE.add([a,b].sort().join('')); hiV.add(a); hiV.add(b); }); if(mo===5) hiV.add(r.s); }
  else if(mo===3){ r.odd.forEach(v=>hiV.add(v)); }
  const key=(a,b)=>[vi(a),vi(b)].sort().join('');
  // repeated edges for the route inspection
  if(mo===3){ const show=fin||Math.floor(t)%2===0; if(show) r.pairs.forEach(([a,b])=>{ let v=b; const pv=Array(7).fill(-1), d=Array(7).fill(Infinity), dn=[]; d[a]=0; while(dn.length<7){ let u=-1; for(let i=0;i<7;i++) if(!dn.includes(i)&&(u<0||d[i]<d[u])) u=i; dn.push(u); for(const x of G.adj[u]) if(d[u]+G.W[u][x]<d[x]){ d[x]=d[u]+G.W[u][x]; pv[x]=u; } }
      while(pv[v]>=0){ const u=pv[v]; const [x1,y1]=P[u], [x2,y2]=P[v]; c.strokeStyle=THEME.force; c.lineWidth=3; c.setLineDash([7,6]); c.beginPath(); c.moveTo(x1+6,y1+6); c.lineTo(x2+6,y2+6); c.stroke(); c.setLineDash([]); v=u; } }); }
  G.E.forEach(([a,b,x])=>{ const [x1,y1]=P[vi(a)], [x2,y2]=P[vi(b)], h=hiE.has(key(a,b)), rej=mo===4&&!fin&&false; c.strokeStyle=h?(mo===6||mo===7?THEME.gold:THEME.good):THEME.muted; c.lineWidth=h?7:3; c.globalAlpha=rej?0.4:1; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); c.globalAlpha=1;
    if(mo!==1&&mo!==2&&mo!==0) label(c,String(x),(x1+x2)/2,(y1+y2)/2,a+b==='CF'?THEME.force:THEME.ink,14); });
  P.forEach(([x,y],i)=>{ node(x,y,V[i],hiV.has(i)?(mo===3?THEME.force:THEME.good):THEME.vel,i===r.s&&mo!==0&&mo!==3&&mo!==4);
    if(mo===6&&hiV.has(i)) label(c,String(r.d[i]),x+30,y-26,THEME.gold,14); if(mo===3||mo===0) label(c,'d = '+r.deg[i],x+32,y-26,r.deg[i]%2?THEME.force:THEME.good,12); if(mo===1&&hiV.has(i)) label(c,'L'+r.lvl[i],x+30,y-26,THEME.gold,13); if((mo===2||mo===1)&&hiV.has(i)) label(c,String(ord.indexOf(i)+1),x-30,y-26,THEME.ink,13); });
  let L;
  if(mo===0){ // adjacency matrix and lists
    const mx=690, my=60, cs=30; c.fillStyle=THEME.panel; rr(c,mx-34,my-6,cs*7+44,cs*8+10,10); c.fill(); c.font='800 15px '+CF; c.textAlign='center'; c.textBaseline='middle';
    for(let j=0;j<7;j++){ c.fillStyle=THEME.muted; c.fillText(V[j],mx+cs*j+cs/2,my+12); c.fillText(V[j],mx-16,my+cs*(j+1)+12); }
    const hv=fin?r.s:Math.floor(t)%7; c.fillStyle='rgba(255,201,77,0.22)'; c.fillRect(mx,my+cs*(hv+1)-3,cs*7,cs); c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.arc(P[hv][0],P[hv][1],27,0,7); c.stroke();
    for(let i=0;i<7;i++) for(let j=0;j<7;j++){ const on=isFinite(G.W[i][j])&&i!==j; c.fillStyle=on?(i===hv||j===hv?THEME.gold:THEME.good):THEME.ink; c.fillText(on?'1':'0',mx+cs*j+cs/2,my+cs*(i+1)+12); }
    L=V.split('').map((v,i)=>v+': '+nm(G.adj[i])); readout(c,L,690,320); }
  else { if(mo===1) L=[tx('c.queue')+': '+nm(r.bfs.slice(0,steps)),tx('v.order')+': '+nm(r.bfs)];
    else if(mo===2) L=[tx('c.stack')+': '+nm(r.dfs.slice(0,steps)),tx('v.order')+': '+nm(r.dfs)];
    else if(mo===3) L=[tx('v.odd')+': '+(nm(r.odd)||'—'),...r.pairs.map(x=>`${V[x[0]]}${V[x[1]]}: ${G.D[x[0]][x[1]]}`),`${r.tot} + ${r.extra} = ${r.route}`,'V − E + F = 2: 7 − '+G.E.length+' + '+(2-7+G.E.length)+' = 2'];
    else if(mo===4) L=r.kr.map(([e,ok])=>`${e[0]}${e[1]} ${e[2]} ${ok?'✓':'✗'}`).slice(0,10).concat([`Σ = ${r.mstW}`]);
    else if(mo===5) L=r.prim.map(e=>`${V[e[0]]}${V[e[1]]} ${e[2]}`).concat([`Σ = ${r.prim.reduce((a,x)=>a+x[2],0)}`]);
    else if(mo===6) L=[...V.split('').map((v,i)=>`${v}: ${r.d[i]}${r.pv[i]>=0?' ('+V[r.pv[i]]+')':''}`),`${r.S} → ${V[r.tg]}: ${nm(r.path)}`];
    else L=[`${tx('v.nn')}: ${nm(r.nn)}, ${r.S} = ${r.ub}`,`${tx('c.del')} ${r.S}: ${tx('v.mst')} ${r.lbm} + ${r.two[0]} + ${r.two[1]} = ${r.lb}`,`${r.lb} ≤ T ≤ ${r.ub}`];
    readout(c,L,670,60); }
  c.restore(); },
problems(p,r,e){ const mo=r.mo, nm=a=>a.map(i=>V[i]).join(', '); let cur;
  if(mo===0) cur={from:true,q:tx('q1.adj',{S:r.S}),steps:['Σ d(v) = '+r.deg.join(' + ')+' = '+r.deg.reduce((a,b)=>a+b,0)+' = 2 × '+r.G.E.length,r.S+': '+nm(r.G.adj[r.s])],ans:'d('+r.S+') = '+r.deg[r.s]};
  else if(mo===1) cur={from:true,q:tx('q1.bfs',{S:r.S}),steps:[tx('s.bfs'),nm(r.bfs)],ans:nm(r.bfs)};
  else if(mo===2) cur={from:true,q:tx('q1.dfs',{S:r.S}),steps:[tx('s.dfs'),nm(r.dfs)],ans:nm(r.dfs)};
  else if(mo===3) cur={from:true,q:tx('q1.eul',{w:r.w}),steps:[tx('v.odd')+': '+nm(r.odd),r.pairs.map(x=>V[x[0]]+V[x[1]]+' = '+r.G.D[x[0]][x[1]]).join(', ')+' → '+r.extra,`${r.tot} + ${r.extra} = ${r.route}`],ans:String(r.route)};
  else if(mo===4) cur={from:true,q:tx('q1.kru',{w:r.w}),steps:[r.kr.slice(0,7).map(([x,ok])=>x[0]+x[1]+(ok?'✓':'✗')).join(' '),'Σ = '+r.mstW],ans:String(r.mstW)};
  else if(mo===5) cur={from:true,q:tx('q1.prim',{S:r.S,w:r.w}),steps:[r.prim.map(x=>V[x[0]]+V[x[1]]).join(', '),'Σ = '+r.prim.reduce((a,x)=>a+x[2],0)],ans:String(r.prim.reduce((a,x)=>a+x[2],0))};
  else if(mo===6) cur={from:true,q:tx('q1.dij',{S:r.S,T:V[r.tg],w:r.w}),steps:[V.split('').map((v,i)=>v+' '+r.d[i]).join(', '),nm(r.path)],ans:String(r.d[r.tg])};
  else if(mo===7) cur={from:true,q:tx('q1.tsp',{S:r.S,w:r.w}),steps:[`${tx('v.nn')}: ${nm(r.nn)}, ${r.S} = ${r.ub}`,`${r.lbm} + ${r.two[0]} + ${r.two[1]} = ${r.lb}`],ans:`${r.lb} ≤ T ≤ ${r.ub}`};
  else if(mo===8) cur={from:true,q:tx('q1.cpa',{w:r.w}),steps:[`e: ${[1,2,3,4,5,6].map(n=>n+'='+r.e[n]).join(', ')}`,`l: ${[1,2,3,4,5,6].map(n=>n+'='+r.l[n]).join(', ')}`,`${tx('v.crit')}: ${r.crit.join(', ')}`],ans:String(r.e[6])};
  else cur={from:true,q:tx('q1.flow',{w:r.w}),steps:[r.aug.map(([pth,f])=>pth.join('→')+' ('+f+')').join(', '),`${tx('c.cut')}: ${r.cut.join(', ')}`],ans:String(r.flow)};
  const e2=rint(5,15);
  const q2={q:tx('q2',{e:e2}),steps:['Σ d(v) = 2|E|',`2 × ${e2} = ${2*e2}`],ans:String(2*e2)};
  const a3=rint(2,6), b3=rint(2,6), c3=rint(3,9), d3=rint(1,5), e3=rint(2,6); const SB=a3, SC=Math.min(b3,a3+d3), ST=Math.min(SB+c3,SC+e3);
  const q3={q:tx('q3',{a:a3,b:b3,c:c3,d:d3,e:e3}),steps:[`B: ${SB},  C: mi⁠n(${b3}, ${a3} + ${d3}) = ${SC}`,`T: mi⁠n(${SB} + ${c3}, ${SC} + ${e3}) = ${ST}`],ans:String(ST)};
  const ab=rint(3,9), cd=rint(3,9), ac=rint(4,12), bd=rint(4,12), ad=rint(5,14), bc=rint(5,14), base=rint(40,90); const m4=Math.min(ab+cd,ac+bd,ad+bc);
  const q4={q:tx('q4',{t:base,ab,cd,ac,bd,ad,bc}),steps:[`AB + CD = ${ab+cd},  AC + BD = ${ac+bd},  AD + BC = ${ad+bc}`,`${base} + ${m4} = ${base+m4}`],ans:String(base+m4)};
  const x5=rint(2,6), y5=rint(3,8), z5=rint(1,5), u5=rint(2,7);
  const q5={q:tx('q5',{x:x5,y:y5,z:z5,u:u5}),steps:[`P → R: ${x5} + ${z5} = ${x5+z5},  Q → R: ${y5} + ${u5} = ${y5+u5}`,`ma⁠x = ${Math.max(x5+z5,y5+u5)}`],ans:String(Math.max(x5+z5,y5+u5))};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const raw=x.raw;
  let m=raw.match(/(?:from|start(?:ing)? at|desde|s\s*=)\s*([A-G])\b/)||raw.match(/\b([A-G])\s*(?:से|నుండి|నుంచి|இலிருந்து|ರಿಂದ)/); if(m){ setP('s',vi(m[1])+1,tx('p.s')+' = '+m[1]); }
  m=raw.match(/\bw\s*=\s*(\d+)/i)||raw.match(/\bCF\s*=\s*(\d+)/); if(m){ setP('w',+m[1],'w = '+m[1]); }
  nums.forEach(u=>{ if(!u.kind) u.kind='used'; }); },
tests:[
  ["en","graph theory: adjacency matrix and adjacency list of a friends network, start at A","friends",{"md":MD[0],"s":1}],
  ["en","breadth-first search on a metro map: fewest stops from B","metro",{"md":MD[1],"s":2}],
  ["en","depth-first search to explore a maze from A","maze",{"md":MD[2],"s":1}],
  ["en","route inspection (chinese postman): a postman's delivery round, w = 10","post",{"md":MD[3],"w":10}],
  ["en","kruskal's algorithm minimum spanning tree for laying cable between villages, w = 3","cable",{"md":MD[4],"w":3}],
  ["en","dijkstra's algorithm: shortest delivery route from A, w = 10","delivery",{"md":MD[6],"s":1,"w":10}],
  ["en","travelling salesman: upper and lower bounds for a sales tour starting at C","tour",{"md":MD[7],"s":3}],
  ["en","critical path analysis of a building project, activity E takes w = 8 days","build",{"md":MD[8],"w":8}],
  ["es","algoritmo de dijkstra: ruta de reparto más corta desde B, w = 12","delivery",{"md":MD[6],"s":2,"w":12}],
  ["es","camino crítico de un proyecto de construcción, w = 4","build",{"md":MD[8],"w":4}],
  ["hi","डाइक्स्ट्रा कलनविधि: डिलीवरी का लघुतम पथ, A से","delivery",{"md":MD[6],"s":1}],
  ["hi","क्रुस्कल कलनविधि: गाँवों के बीच केबल बिछाना, न्यूनतम विस्तारी वृक्ष, w = 6","cable",{"md":MD[4],"w":6}],
  ["te","మార్గ తనిఖీ: పోస్ట్‌మ్యాన్ బట్వాడా దారి, w = 8","post",{"md":MD[3],"w":8}],
  ["te","వెడల్పు-ముందు శోధన: మెట్రో పటం, C నుండి","metro",{"md":MD[1],"s":3}],
  ["ta","நெருக்கடிப் பாதை: கட்டடத் திட்டம், w = 10","build",{"md":MD[8],"w":10}],
  ["ta","பயண விற்பனையாளர் சிக்கல்: விற்பனைச் சுற்றுலா, D இலிருந்து","tour",{"md":MD[7],"s":4}],
  ["kn","ಆಳ-ಮೊದಲ ಹುಡುಕಾಟ: ಜಟಿಲ ಮಾರ್ಗ, E ರಿಂದ","maze",{"md":MD[2],"s":5}],
  ["kn","ಪಕ್ಕದ ಮಾತೃಕೆ: ಸ್ನೇಹಿತರ ಜಾಲ, ನಕ್ಷೆ ಸಿದ್ಧಾಂತ","friends",{"md":MD[0]}]
],
i18n:{
 en:{
   "sw.net8":"A <b>network</b> is dots joined by arrows. Here each arrow (A to G) is a job, and its number is how many days it takes.","sw.net9":"A <b>network</b> is dots joined by arrows. Here each arrow (A to G) is a pipe, and its number is how much it can carry.","sw.graph":"A <b>graph</b> is dots (vertices, here A to G) joined by lines (edges). Each line can carry a number (its weight): a distance, cost or time.","sw.m0a":"Friends A to G: a line means two people are friends. A table of 0s and 1s (an adjacency matrix) stores who knows whom.","sw.m0b":"There are {E} lines, and each touches 2 people, so the friend counts add to 2 × {E} = {E2}. {S} has <b>{d}</b> friends.","sw.m0b1":"There are {E} lines, and each touches 2 people, so the friend counts add to 2 × {E} = {E2}. {S} has <b>{d}</b> friend.","sw.m0c":"Try it: change the start vertex and read its number of friends.","sw.m1a":"A metro map. Starting from station {S}, visit all stations nearest-first (breadth-first search), like ripples in water.","sw.order":"Order: <b>{o}</b>.","sw.m1c":"Try it: change the start station and watch the ripple order change.","sw.m2a":"Exploring a maze from {S}: go as deep as you can down one path, then back up and try the next (depth-first search).","sw.m2c":"Try it: change the start and compare with the metro (breadth-first) order.","sw.m3a":"A postal worker must walk along every street and return. Streets total {tot}.","sw.m3odd":"Corners with an odd number of streets ({odd}) force some streets to be walked twice: extra {x}. Shortest round: <b>{route}</b>.","sw.m3even":"Every corner has an even number of streets, so no street is repeated: <b>{route}</b>.","sw.m3c":"Try it: change the weight w of street CF and watch the route length change.","sw.m4a":"Connect all 7 villages with cable, as cheaply as possible (a minimum spanning tree). Kruskal's rule: add the cheapest line that does not make a loop.","sw.m4b":"Lines chosen: {l}. Total: <b>{w}</b>.","sw.m4c":"Try it: make line CF cheap and see whether it joins the tree.","sw.m5a":"Prim's rule grows the cheapest network from {S}: always add the cheapest line to a new village.","sw.m5b":"Lines: {l}. Total: <b>{w}</b>.","sw.m5c":"Try it: change the start; the total stays the same.","sw.m6a":"A delivery van finds the shortest route from {S} to {T}. Dijkstra's rule: keep fixing the closest unfixed place.","sw.m6b":"Shortest distance: <b>{d}</b>, along {p}.","sw.m6c":"Try it: change w (line CF) and see whether the route switches.","sw.m7a":"A tourist visits every town once and returns to {S}. Checking every tour is far too slow, so we find bounds.","sw.m7b":"Nearest-town-first tour: {ub} (an upper bound). The best tour is at least {lb} (a lower bound). So the best is between <b>{lb} and {ub}</b>.","sw.m7c":"Try it: change the start town and compare the bounds.","sw.m8a":"Building a house: some jobs must wait for others to finish.","sw.m8b":"The longest chain of jobs that must happen in order (the <b>critical path</b>: {c}) sets the shortest finish: <b>{d} days</b>. Other jobs have spare time.","sw.m8c":"Try it: change job E's length (w) and see whether the critical path changes.","sw.m9a":"Water flows through pipes from start to end; each pipe has a limit.","sw.m9b":"Most flow possible: <b>{f}</b>. It equals the smallest total \"cut\" of pipes ({c}) that would block everything.","sw.m9c":"Try it: change pipe E's limit and watch the maximum flow.",
  "name":"Graphs and Networks: Traversal, Shortest Paths, Trees and Critical Paths",
  "fsub":"vertices joined by weighted edges; algorithms find orders, cheapest trees, shortest routes and project times",
  "idea":"A graph is a set of vertices joined by edges; a network gives each edge a weight (distance, cost, time). It can be stored as an adjacency matrix or adjacency lists. BFS and DFS visit every vertex; Kruskal and Prim build a minimum spanning tree; Dijkstra finds shortest paths; route inspection repeats the cheapest edges so every edge is travelled; the travelling salesman problem is bounded above and below; critical path analysis and max flow plan projects and capacities.",
  "p.md":"algorithm","p.s":"start vertex (1 = A … 7 = G)","p.w":"weight of edge CF (or duration of E)",
  "ex.friends":"👥 A friends network (adjacency matrix and lists)","ex.metro":"🚇 Fewest stops on a metro map (BFS)","ex.maze":"🧭 Exploring a maze (DFS)","ex.post":"📮 A postman's round (route inspection)","ex.cable":"🔌 Cable between villages (Kruskal)","ex.delivery":"🚚 Shortest delivery route (Dijkstra)","ex.tour":"🧳 A sales tour (travelling salesman bounds)","ex.build":"🏗️ A building project (critical path)",
  "v.order":"visit order","v.odd":"odd vertices","v.tot":"total weight","v.rep":"repeated","v.route":"route length","v.mst":"tree weight","v.edges":"edges chosen","v.path":"path","v.ub":"upper bound","v.lb":"lower bound","v.nn":"nearest neighbour","v.dur":"project time","v.crit":"critical activities","v.float":"floats","v.flow":"maximum flow","v.cut":"minimum cut",
  "c.m.adj":"adjacency matrix","c.m.bfs":"breadth-first search","c.m.dfs":"depth-first search","c.m.eul":"Euler and route inspection","c.m.kru":"Kruskal's algorithm","c.m.prim":"Prim's algorithm","c.m.dij":"Dijkstra's algorithm","c.m.tsp":"travelling salesman","c.m.cpa":"critical path analysis","c.m.flow":"maximum flow, minimum cut",
  "c.queue":"queue","c.stack":"stack","c.del":"delete","c.el":"activity: from → to, time, float","c.fl":"float","c.crit":"critical path","c.maxf":"maximum flow","c.cut":"minimum cut",
  "t1.adj":"7 vertices and {E} edges: the degrees add to 2 × {E}, because each edge has two ends. Vertex {S} has degree {deg}.",
  "t2.adj":"The adjacency matrix is symmetric for an undirected graph; lists save space when few pairs are joined (a sparse graph). The (i, j) entry of Aⁿ counts the walks of length n from i to j.",
  "t1.bfs":"Breadth-first from {S}: {bfs}. It visits by levels using a queue, so it finds the fewest edges to each vertex.",
  "t2.bfs":"BFS suits ‘fewest stops’ or ‘fewest clicks’ questions when every edge counts the same.",
  "t1.dfs":"Depth-first from {S}: {dfs}. It goes as deep as it can, then backtracks, using a stack.",
  "t2.dfs":"DFS is used to explore mazes, find connected parts and detect cycles. Neither BFS nor DFS uses the weights.",
  "t1.eul":"Odd vertices: {odd}. Repeating the shortest pairing {pairs} adds {ex}, so the route is {tot} + {ex} = {route}.",
  "t2.eul":"A graph is Eulerian (a closed trail uses every edge once) when every degree is even; semi-Eulerian with exactly two odd vertices. Drawn without crossings, V − E + F = 2 (planar).",
  "t1.kru":"Kruskal adds edges from cheapest up and skips any that make a cycle: the minimum spanning tree weighs {mst}.",
  "t2.kru":"A spanning tree on 7 vertices always has 6 edges. Making edge CF = {w} cheaper or dearer may change which edges are chosen.",
  "t1.prim":"Prim grows one tree from {S}, always adding the cheapest edge to a new vertex: total {pm}, the same weight as Kruskal.",
  "t2.prim":"Prim works well from a distance table (matrix form); Kruskal needs the edges sorted first.",
  "t1.dij":"Dijkstra from {S}: the shortest distance to {T} is {d}, along {path}.",
  "t2.dij":"Each step makes the smallest temporary label permanent, then updates its neighbours. It needs non-negative weights.",
  "t1.tsp":"Nearest neighbour from {S} gives a tour of {ub} (upper bound). Deleting {S}: tree + two shortest edges gives {lb} (lower bound).",
  "t2.tsp":"The best tour T satisfies {lb} ≤ T ≤ {ub}. Trying every tour grows like n!, so bounds are used instead. A tour visiting every vertex exactly once is a Hamiltonian cycle.",
  "t1.cpa":"Forward pass (earliest times) and backward pass (latest times) give a project time of {dur}; the critical activities are {crit}.",
  "t2.cpa":"Float = latest end − earliest start − duration. Critical activities have zero float: any delay to them delays the whole project.",
  "t1.flow":"The maximum flow from 1 to 6 is {flow}, and the minimum cut ({cut}) has the same capacity.",
  "t2.flow":"Max-flow min-cut theorem: no flow can beat the capacity of any cut, and the best flow equals the smallest cut.",
  "t3":"Ask: what do the vertices, edges and weights stand for here, and which algorithm answers the question?",
  "t4.friends":"Social media apps store who-follows-whom as adjacency lists: most people are joined to few of the billions of users.",
  "t4.metro":"Journey planners use BFS to count the fewest stops between two metro stations.",
  "t4.maze":"Robots and game characters explore mazes with depth-first search, backtracking at dead ends.",
  "t4.post":"Postal workers, snow ploughs and road-line painters must cover every street: route inspection keeps repeats short.",
  "t4.cable":"Power, water and internet companies connect towns with the least cable using minimum spanning trees.",
  "t4.delivery":"Map apps and delivery firms use Dijkstra-style algorithms to find the shortest or quickest route.",
  "t4.tour":"Sales reps, school buses and drilling machines face the travelling salesman problem: bounds show how good a plan is.",
  "t4.build":"Project managers use critical path analysis to know which jobs must not slip.",
  "q1.adj":"On the board: write the adjacency list for {S} and check that the degrees add to twice the number of edges.",
  "q1.bfs":"On the board: list the order a breadth-first search visits the vertices from {S} (neighbours alphabetically).",
  "q1.dfs":"On the board: list the order a depth-first search visits the vertices from {S} (neighbours alphabetically).",
  "q1.eul":"On the board: with CF = {w}, find the shortest route that travels every edge and returns to the start.",
  "q1.kru":"On the board: with CF = {w}, use Kruskal's algorithm to find the minimum spanning tree and its weight.",
  "q1.prim":"On the board: with CF = {w}, use Prim's algorithm from {S} to find the minimum spanning tree.",
  "q1.dij":"On the board: with CF = {w}, use Dijkstra's algorithm from {S} to find the shortest distance to {T}.",
  "q1.tsp":"On the board: with CF = {w}, find an upper bound (nearest neighbour from {S}) and a lower bound (delete {S}) for the travelling salesman tour.",
  "q1.cpa":"On the board: activity E lasts {w}. Find the earliest and latest event times, the project time and the critical activities.",
  "q1.flow":"On the board: capacities are the arc numbers (E = {w}). Find the maximum flow from 1 to 6 and a minimum cut.",
  "q2":"A graph has {e} edges. What is the sum of the degrees of its vertices?",
  "q3":"S–B = {a}, S–C = {b}, B–T = {c}, B–C = {d}, C–T = {e}. Use Dijkstra's algorithm to find the shortest distance from S to T.",
  "q4":"A network has total weight {t} and odd vertices A, B, C, D with shortest distances AB = {ab}, CD = {cd}, AC = {ac}, BD = {bd}, AD = {ad}, BC = {bc}. Find the shortest route inspection length.",
  "q5":"Activities: P ({x} days) then R ({z} days); Q ({y} days) then S ({u} days); both chains start at once. What is the minimum project time?",
  "s.bfs":"visit all neighbours of a vertex before going further (a queue)","s.dfs":"go to the first unvisited neighbour, backtrack at a dead end (a stack)"
 },
 es:{
   "sw.net8":"Una <b>red</b> son puntos unidos por flechas. Aquí cada flecha (de A a G) es una tarea, y su número es cuántos días tarda.","sw.net9":"Una <b>red</b> son puntos unidos por flechas. Aquí cada flecha (de A a G) es una tubería, y su número es cuánto puede llevar.","sw.graph":"Un <b>grafo</b> son puntos (vértices, aquí de A a G) unidos por líneas (aristas). Cada línea puede llevar un número (su peso): una distancia, un coste o un tiempo.","sw.m0a":"Amigos de A a G: una línea significa que dos personas son amigas. Una tabla de 0 y 1 (una matriz de adyacencia) guarda quién conoce a quién.","sw.m0b":"Hay {E} líneas, y cada una toca a 2 personas, así que los números de amigos suman 2 × {E} = {E2}. {S} tiene <b>{d}</b> amigos.","sw.m0b1":"Hay {E} líneas, y cada una toca a 2 personas, así que los números de amigos suman 2 × {E} = {E2}. {S} tiene <b>{d}</b> amigo.","sw.m0c":"Pruébalo: cambia el vértice de inicio y lee su número de amigos.","sw.m1a":"Un mapa de metro. Desde la estación {S}, visita todas las estaciones de la más cercana a la más lejana (búsqueda en anchura), como ondas en el agua.","sw.order":"Orden: <b>{o}</b>.","sw.m1c":"Pruébalo: cambia la estación de inicio y mira cómo cambia el orden de las ondas.","sw.m2a":"Explorando un laberinto desde {S}: baja todo lo que puedas por un camino, luego vuelve atrás y prueba el siguiente (búsqueda en profundidad).","sw.m2c":"Pruébalo: cambia el inicio y compáralo con el orden del metro (en anchura).","sw.m3a":"Un cartero debe recorrer todas las calles y volver. Las calles suman {tot}.","sw.m3odd":"Las esquinas con un número impar de calles ({odd}) obligan a recorrer algunas calles dos veces: {x} de más. Ruta más corta: <b>{route}</b>.","sw.m3even":"Todas las esquinas tienen un número par de calles, así que no se repite ninguna: <b>{route}</b>.","sw.m3c":"Pruébalo: cambia el peso w de la calle CF y mira cómo cambia la longitud de la ruta.","sw.m4a":"Une los 7 pueblos con cable, lo más barato posible (un árbol de expansión mínima). Regla de Kruskal: añade la línea más barata que no forme un bucle.","sw.m4b":"Líneas elegidas: {l}. Total: <b>{w}</b>.","sw.m4c":"Pruébalo: abarata la línea CF y mira si entra en el árbol.","sw.m5a":"La regla de Prim hace crecer la red más barata desde {S}: añade siempre la línea más barata hacia un pueblo nuevo.","sw.m5b":"Líneas: {l}. Total: <b>{w}</b>.","sw.m5c":"Pruébalo: cambia el inicio; el total sigue igual.","sw.m6a":"Una furgoneta de reparto busca la ruta más corta de {S} a {T}. Regla de Dijkstra: ve fijando el lugar sin fijar más cercano.","sw.m6b":"Distancia más corta: <b>{d}</b>, por {p}.","sw.m6c":"Pruébalo: cambia w (línea CF) y mira si la ruta cambia.","sw.m7a":"Un turista visita cada pueblo una vez y vuelve a {S}. Probar todos los recorridos es demasiado lento, así que buscamos cotas.","sw.m7b":"Recorrido yendo siempre al pueblo más cercano: {ub} (una cota superior). El mejor recorrido es al menos {lb} (una cota inferior). Así que el mejor está entre <b>{lb} y {ub}</b>.","sw.m7c":"Pruébalo: cambia el pueblo de inicio y compara las cotas.","sw.m8a":"Construir una casa: algunas tareas deben esperar a que terminen otras.","sw.m8b":"La cadena más larga de tareas que deben ir en orden (el <b>camino crítico</b>: {c}) marca el final más rápido: <b>{d} días</b>. Las demás tareas tienen tiempo de sobra.","sw.m8c":"Pruébalo: cambia la duración de la tarea E (w) y mira si cambia el camino crítico.","sw.m9a":"El agua corre por tuberías desde el inicio hasta el final; cada tubería tiene un límite.","sw.m9b":"Flujo máximo posible: <b>{f}</b>. Es igual al \"corte\" total más pequeño de tuberías ({c}) que lo bloquearía todo.","sw.m9c":"Pruébalo: cambia el límite de la tubería E y mira el flujo máximo.",
  "name":"Grafos y redes: recorridos, caminos mínimos, árboles y camino crítico",
  "fsub":"vértices unidos por aristas con peso; los algoritmos hallan órdenes, árboles más baratos, rutas más cortas y tiempos de proyecto",
  "idea":"Un grafo es un conjunto de vértices unidos por aristas; una red da a cada arista un peso (distancia, coste, tiempo). Se guarda como matriz de adyacencia o listas de adyacencia. Los recorridos en anchura y en profundidad visitan todos los vértices; Kruskal y Prim construyen un árbol de expansión mínima; Dijkstra halla caminos mínimos; la inspección de rutas repite las aristas más baratas para recorrerlas todas; el problema del viajante se acota por arriba y por abajo; el camino crítico y el flujo máximo planifican proyectos y capacidades.",
  "p.md":"algoritmo","p.s":"vértice inicial (1 = A … 7 = G)","p.w":"peso de la arista CF (o duración de E)",
  "ex.friends":"👥 Red de amigos (matriz y listas de adyacencia)","ex.metro":"🚇 Menos paradas en un plano de metro (anchura)","ex.maze":"🧭 Explorar un laberinto (profundidad)","ex.post":"📮 La ronda del cartero (inspección de rutas)","ex.cable":"🔌 Cable entre pueblos (Kruskal)","ex.delivery":"🚚 Ruta de reparto más corta (Dijkstra)","ex.tour":"🧳 Gira de ventas (cotas del viajante)","ex.build":"🏗️ Proyecto de construcción (camino crítico)",
  "v.order":"orden de visita","v.odd":"vértices impares","v.tot":"peso total","v.rep":"repetidas","v.route":"longitud de la ruta","v.mst":"peso del árbol","v.edges":"aristas elegidas","v.path":"camino","v.ub":"cota superior","v.lb":"cota inferior","v.nn":"vecino más cercano","v.dur":"tiempo del proyecto","v.crit":"actividades críticas","v.float":"holguras","v.flow":"flujo máximo","v.cut":"corte mínimo",
  "c.m.adj":"matriz de adyacencia","c.m.bfs":"recorrido en anchura","c.m.dfs":"recorrido en profundidad","c.m.eul":"Euler e inspección de rutas","c.m.kru":"algoritmo de Kruskal","c.m.prim":"algoritmo de Prim","c.m.dij":"algoritmo de Dijkstra","c.m.tsp":"problema del viajante","c.m.cpa":"análisis del camino crítico","c.m.flow":"flujo máximo, corte mínimo",
  "c.queue":"cola","c.stack":"pila","c.del":"quita","c.el":"actividad: de → a, tiempo, holgura","c.fl":"holgura","c.crit":"camino crítico","c.maxf":"flujo máximo","c.cut":"corte mínimo",
  "t1.adj":"7 vértices y {E} aristas: los grados suman 2 × {E}, porque cada arista tiene dos extremos. El vértice {S} tiene grado {deg}.",
  "t2.adj":"La matriz de adyacencia es simétrica en un grafo no dirigido; las listas ahorran espacio cuando hay pocas uniones (grafo disperso). La entrada (i, j) de Aⁿ cuenta los caminos de longitud n de i a j.",
  "t1.bfs":"En anchura desde {S}: {bfs}. Visita por niveles usando una cola, así halla el menor número de aristas hasta cada vértice.",
  "t2.bfs":"El recorrido en anchura sirve para preguntas de ‘menos paradas’ o ‘menos clics’ cuando todas las aristas cuentan igual.",
  "t1.dfs":"En profundidad desde {S}: {dfs}. Avanza todo lo que puede y luego retrocede, usando una pila.",
  "t2.dfs":"El recorrido en profundidad sirve para explorar laberintos, hallar componentes y detectar ciclos. Ninguno de los dos usa los pesos.",
  "t1.eul":"Vértices impares: {odd}. Repetir el emparejamiento más corto {pairs} añade {ex}, así que la ruta mide {tot} + {ex} = {route}.",
  "t2.eul":"Un grafo es euleriano (un circuito usa cada arista una vez) si todos los grados son pares; semieuleriano con exactamente dos vértices impares. Dibujado sin cruces, V − E + F = 2 (plano).",
  "t1.kru":"Kruskal añade aristas de la más barata en adelante y salta las que forman un ciclo: el árbol de expansión mínima pesa {mst}.",
  "t2.kru":"Un árbol de expansión de 7 vértices siempre tiene 6 aristas. Abaratar o encarecer la arista CF = {w} puede cambiar la elección.",
  "t1.prim":"Prim hace crecer un árbol desde {S}, añadiendo siempre la arista más barata hacia un vértice nuevo: total {pm}, el mismo peso que Kruskal.",
  "t2.prim":"Prim funciona bien con una tabla de distancias (forma matricial); Kruskal necesita ordenar antes las aristas.",
  "t1.dij":"Dijkstra desde {S}: la distancia mínima a {T} es {d}, por {path}.",
  "t2.dij":"En cada paso la etiqueta provisional más pequeña se vuelve definitiva y se actualizan sus vecinos. Necesita pesos no negativos.",
  "t1.tsp":"El vecino más cercano desde {S} da una gira de {ub} (cota superior). Quitando {S}: árbol + dos aristas más cortas da {lb} (cota inferior).",
  "t2.tsp":"La mejor gira T cumple {lb} ≤ T ≤ {ub}. Probar todas las giras crece como n!, por eso se usan cotas. Una gira que visita cada vértice exactamente una vez es un ciclo hamiltoniano.",
  "t1.cpa":"La pasada hacia delante (tiempos más tempranos) y hacia atrás (más tardíos) dan un tiempo de proyecto de {dur}; las actividades críticas son {crit}.",
  "t2.cpa":"Holgura = fin más tardío − inicio más temprano − duración. Las actividades críticas tienen holgura cero: cualquier retraso retrasa todo el proyecto.",
  "t1.flow":"El flujo máximo de 1 a 6 es {flow}, y el corte mínimo ({cut}) tiene la misma capacidad.",
  "t2.flow":"Teorema de flujo máximo y corte mínimo: ningún flujo supera la capacidad de un corte, y el mejor flujo iguala al menor corte.",
  "t3":"Pregunta: ¿qué representan aquí los vértices, las aristas y los pesos, y qué algoritmo responde a la pregunta?",
  "t4.friends":"Las redes sociales guardan quién sigue a quién como listas de adyacencia: cada persona se une a muy pocos de los miles de millones de usuarios.",
  "t4.metro":"Los planificadores de viaje usan el recorrido en anchura para contar las menos paradas entre dos estaciones.",
  "t4.maze":"Robots y personajes de videojuegos exploran laberintos en profundidad, retrocediendo en los callejones sin salida.",
  "t4.post":"Carteros, quitanieves y pintores de líneas viales deben cubrir cada calle: la inspección de rutas acorta las repeticiones.",
  "t4.cable":"Las empresas de electricidad, agua e internet unen pueblos con el menor cable usando árboles de expansión mínima.",
  "t4.delivery":"Las apps de mapas y las empresas de reparto usan algoritmos tipo Dijkstra para hallar la ruta más corta o rápida.",
  "t4.tour":"Comerciales, autobuses escolares y taladradoras afrontan el problema del viajante: las cotas muestran lo bueno que es un plan.",
  "t4.build":"Los jefes de proyecto usan el camino crítico para saber qué tareas no pueden retrasarse.",
  "q1.adj":"En la pizarra: escribe la lista de adyacencia de {S} y comprueba que los grados suman el doble del número de aristas.",
  "q1.bfs":"En la pizarra: indica el orden en que un recorrido en anchura visita los vértices desde {S} (vecinos en orden alfabético).",
  "q1.dfs":"En la pizarra: indica el orden en que un recorrido en profundidad visita los vértices desde {S} (vecinos en orden alfabético).",
  "q1.eul":"En la pizarra: con CF = {w}, halla la ruta más corta que recorre todas las aristas y vuelve al inicio.",
  "q1.kru":"En la pizarra: con CF = {w}, usa el algoritmo de Kruskal para hallar el árbol de expansión mínima y su peso.",
  "q1.prim":"En la pizarra: con CF = {w}, usa el algoritmo de Prim desde {S} para hallar el árbol de expansión mínima.",
  "q1.dij":"En la pizarra: con CF = {w}, usa el algoritmo de Dijkstra desde {S} para hallar la distancia mínima a {T}.",
  "q1.tsp":"En la pizarra: con CF = {w}, halla una cota superior (vecino más cercano desde {S}) y una inferior (quitando {S}) para la gira del viajante.",
  "q1.cpa":"En la pizarra: la actividad E dura {w}. Halla los tiempos más tempranos y más tardíos, el tiempo del proyecto y las actividades críticas.",
  "q1.flow":"En la pizarra: las capacidades son los números de los arcos (E = {w}). Halla el flujo máximo de 1 a 6 y un corte mínimo.",
  "q2":"Un grafo tiene {e} aristas. ¿Cuánto suman los grados de sus vértices?",
  "q3":"S–B = {a}, S–C = {b}, B–T = {c}, B–C = {d}, C–T = {e}. Usa el algoritmo de Dijkstra para hallar la distancia mínima de S a T.",
  "q4":"Una red tiene peso total {t} y vértices impares A, B, C, D con distancias mínimas AB = {ab}, CD = {cd}, AC = {ac}, BD = {bd}, AD = {ad}, BC = {bc}. Halla la longitud mínima de la inspección de rutas.",
  "q5":"Actividades: P ({x} días) y luego R ({z} días); Q ({y} días) y luego S ({u} días); ambas cadenas empiezan a la vez. ¿Cuál es el tiempo mínimo del proyecto?",
  "s.bfs":"visita todos los vecinos de un vértice antes de seguir (una cola)","s.dfs":"ve al primer vecino no visitado y retrocede en un callejón sin salida (una pila)"
 },
 hi:{
   "sw.net8":"<b>जाल</b> तीरों से जुड़े बिंदु हैं। यहाँ हर तीर (A से G) एक काम है, और उसकी संख्या बताती है कि उसमें कितने दिन लगते हैं।","sw.net9":"<b>जाल</b> तीरों से जुड़े बिंदु हैं। यहाँ हर तीर (A से G) एक पाइप है, और उसकी संख्या बताती है कि वह कितना ले जा सकता है।","sw.graph":"<b>आलेख</b> रेखाओं (कोरों) से जुड़े बिंदु (शीर्ष, यहाँ A से G) हैं। हर रेखा पर एक संख्या (उसका भार) हो सकती है: दूरी, लागत या समय।","sw.m0a":"दोस्त A से G: एक रेखा का अर्थ है कि दो लोग दोस्त हैं। 0 और 1 की एक सारणी (आसन्नता आव्यूह) रखती है कि कौन किसे जानता है।","sw.m0b":"{E} रेखाएँ हैं, और हर एक 2 लोगों को छूती है, इसलिए दोस्तों की गिनती का जोड़ 2 × {E} = {E2} है। {S} के <b>{d}</b> दोस्त हैं।","sw.m0b1":"{E} रेखाएँ हैं, और हर एक 2 लोगों को छूती है, इसलिए दोस्तों की गिनती का जोड़ 2 × {E} = {E2} है। {S} का <b>{d}</b> दोस्त है।","sw.m0c":"करके देखो: शुरुआती शीर्ष बदलो और उसके दोस्तों की संख्या पढ़ो।","sw.m1a":"एक मेट्रो नक्शा। स्टेशन {S} से शुरू करके सबसे पास वाले पहले, सभी स्टेशनों पर जाओ (चौड़ाई-प्रथम खोज), जैसे पानी में लहरें।","sw.order":"क्रम: <b>{o}</b>।","sw.m1c":"करके देखो: शुरुआती स्टेशन बदलो और लहरों का क्रम बदलते देखो।","sw.m2a":"{S} से भूलभुलैया खोजना: एक रास्ते पर जितना गहरा जा सको जाओ, फिर लौटकर अगला आज़माओ (गहराई-प्रथम खोज)।","sw.m2c":"करके देखो: शुरुआत बदलो और मेट्रो (चौड़ाई-प्रथम) क्रम से तुलना करो।","sw.m3a":"एक डाकिये को हर गली में चलकर लौटना है। गलियों का जोड़ {tot} है।","sw.m3odd":"विषम संख्या वाली गलियों के कोने ({odd}) कुछ गलियों में दो बार चलने पर मजबूर करते हैं: अतिरिक्त {x}। सबसे छोटा चक्कर: <b>{route}</b>।","sw.m3even":"हर कोने पर गलियों की संख्या सम है, इसलिए कोई गली दोहराई नहीं जाती: <b>{route}</b>।","sw.m3c":"करके देखो: गली CF का भार w बदलो और रास्ते की लंबाई बदलते देखो।","sw.m4a":"सभी 7 गाँवों को केबल से जोड़ो, जितना सस्ता हो सके (न्यूनतम विस्तृत वृक्ष)। क्रुस्कल का नियम: वह सबसे सस्ती रेखा जोड़ो जो लूप न बनाए।","sw.m4b":"चुनी गई रेखाएँ: {l}। कुल: <b>{w}</b>।","sw.m4c":"करके देखो: रेखा CF को सस्ता करो और देखो कि वह वृक्ष में जुड़ती है या नहीं।","sw.m5a":"प्रिम का नियम {S} से सबसे सस्ता जाल बढ़ाता है: हमेशा किसी नए गाँव तक की सबसे सस्ती रेखा जोड़ो।","sw.m5b":"रेखाएँ: {l}। कुल: <b>{w}</b>।","sw.m5c":"करके देखो: शुरुआत बदलो; कुल वही रहता है।","sw.m6a":"एक डिलीवरी वैन {S} से {T} तक सबसे छोटा रास्ता ढूँढती है। डाइक्स्ट्रा का नियम: सबसे पास वाली बिना तय जगह को तय करते जाओ।","sw.m6b":"सबसे छोटी दूरी: <b>{d}</b>, इस रास्ते से: {p}।","sw.m6c":"करके देखो: w (रेखा CF) बदलो और देखो कि रास्ता बदलता है या नहीं।","sw.m7a":"एक पर्यटक हर शहर एक बार जाकर {S} लौटता है। हर यात्रा जाँचना बहुत धीमा है, इसलिए हम सीमाएँ ढूँढते हैं।","sw.m7b":"सबसे पास वाला शहर पहले वाली यात्रा: {ub} (ऊपरी सीमा)। सबसे अच्छी यात्रा कम से कम {lb} है (निचली सीमा)। इसलिए सबसे अच्छी <b>{lb} और {ub}</b> के बीच है।","sw.m7c":"करके देखो: शुरुआती शहर बदलो और सीमाओं की तुलना करो।","sw.m8a":"घर बनाना: कुछ कामों को दूसरों के ख़त्म होने का इंतज़ार करना पड़ता है।","sw.m8b":"क्रम से होने वाले कामों की सबसे लंबी कड़ी (<b>क्रांतिक पथ</b>: {c}) सबसे जल्दी पूरा होने का समय तय करती है: <b>{d} दिन</b>। बाक़ी कामों के पास अतिरिक्त समय है।","sw.m8c":"करके देखो: काम E की अवधि (w) बदलो और देखो कि क्रांतिक पथ बदलता है या नहीं।","sw.m9a":"पानी शुरू से अंत तक पाइपों में बहता है; हर पाइप की एक सीमा है।","sw.m9b":"सबसे ज़्यादा संभव बहाव: <b>{f}</b>। यह पाइपों के उस सबसे छोटे कुल \"कट\" ({c}) के बराबर है जो सब कुछ रोक देगा।","sw.m9c":"करके देखो: पाइप E की सीमा बदलो और अधिकतम बहाव देखो।",
  "name":"आलेख और जाल: भ्रमण, लघुतम पथ, वृक्ष और क्रांतिक पथ",
  "fsub":"भार वाले कोरों से जुड़े शीर्ष; कलनविधियाँ क्रम, सबसे सस्ते वृक्ष, लघुतम मार्ग और परियोजना समय निकालती हैं",
  "idea":"आलेख शीर्षों का समुच्चय है जो कोरों से जुड़े हैं; जाल हर कोर को भार देता है (दूरी, लागत, समय)। इसे संलग्नता आव्यूह या संलग्नता सूचियों में रखा जा सकता है। चौड़ाई-प्रथम और गहराई-प्रथम खोज हर शीर्ष पर जाती हैं; क्रुस्कल और प्रिम न्यूनतम विस्तारी वृक्ष बनाते हैं; डाइक्स्ट्रा लघुतम पथ खोजता है; मार्ग निरीक्षण सबसे सस्ते कोर दोहराता है ताकि हर कोर पर चला जाए; यात्रा विक्रेता समस्या को ऊपर-नीचे से सीमित किया जाता है; क्रांतिक पथ और अधिकतम प्रवाह परियोजनाओं और क्षमताओं की योजना बनाते हैं।",
  "p.md":"कलनविधि","p.s":"आरंभ शीर्ष (1 = A … 7 = G)","p.w":"कोर CF का भार (या E की अवधि)",
  "ex.friends":"👥 मित्रों का जाल (संलग्नता आव्यूह और सूचियाँ)","ex.metro":"🚇 मेट्रो नक्शे पर सबसे कम स्टेशन (चौड़ाई-प्रथम)","ex.maze":"🧭 भूलभुलैया की खोज (गहराई-प्रथम)","ex.post":"📮 डाकिये का चक्कर (मार्ग निरीक्षण)","ex.cable":"🔌 गाँवों के बीच केबल (क्रुस्कल)","ex.delivery":"🚚 डिलीवरी का लघुतम मार्ग (डाइक्स्ट्रा)","ex.tour":"🧳 बिक्री यात्रा (यात्रा विक्रेता सीमाएँ)","ex.build":"🏗️ भवन परियोजना (क्रांतिक पथ)",
  "v.order":"भ्रमण क्रम","v.odd":"विषम शीर्ष","v.tot":"कुल भार","v.rep":"दोहराए","v.route":"मार्ग की लंबाई","v.mst":"वृक्ष का भार","v.edges":"चुने कोर","v.path":"पथ","v.ub":"ऊपरी सीमा","v.lb":"निचली सीमा","v.nn":"निकटतम पड़ोसी","v.dur":"परियोजना समय","v.crit":"क्रांतिक क्रियाकलाप","v.float":"अवकाश","v.flow":"अधिकतम प्रवाह","v.cut":"न्यूनतम कटौती",
  "c.m.adj":"संलग्नता आव्यूह","c.m.bfs":"चौड़ाई-प्रथम खोज","c.m.dfs":"गहराई-प्रथम खोज","c.m.eul":"ऑयलर और मार्ग निरीक्षण","c.m.kru":"क्रुस्कल कलनविधि","c.m.prim":"प्रिम कलनविधि","c.m.dij":"डाइक्स्ट्रा कलनविधि","c.m.tsp":"यात्रा विक्रेता","c.m.cpa":"क्रांतिक पथ विश्लेषण","c.m.flow":"अधिकतम प्रवाह, न्यूनतम कटौती",
  "c.queue":"कतार","c.stack":"ढेर","c.del":"हटाएँ","c.el":"क्रियाकलाप: से → तक, समय, अवकाश","c.fl":"अवकाश","c.crit":"क्रांतिक पथ","c.maxf":"अधिकतम प्रवाह","c.cut":"न्यूनतम कटौती",
  "t1.adj":"7 शीर्ष और {E} कोर: घातों का योग 2 × {E} है, क्योंकि हर कोर के दो सिरे हैं। शीर्ष {S} की घात {deg} है।",
  "t2.adj":"अदिष्ट आलेख का संलग्नता आव्यूह सममित है; जब कम जोड़ हों (विरल आलेख) तो सूचियाँ जगह बचाती हैं। Aⁿ की (i, j) प्रविष्टि i से j तक लंबाई n के पथों (चालों) की संख्या है।",
  "t1.bfs":"{S} से चौड़ाई-प्रथम: {bfs}। यह कतार से स्तरवार जाती है, इसलिए हर शीर्ष तक सबसे कम कोर खोजती है।",
  "t2.bfs":"जब हर कोर समान गिना जाए तो ‘सबसे कम स्टेशन’ या ‘सबसे कम क्लिक’ प्रश्नों के लिए चौड़ाई-प्रथम खोज उपयुक्त है।",
  "t1.dfs":"{S} से गहराई-प्रथम: {dfs}। यह ढेर की सहायता से जितना गहरा जा सके जाती है, फिर लौटती है।",
  "t2.dfs":"गहराई-प्रथम खोज भूलभुलैया खोजने, जुड़े भाग पाने और चक्र पहचानने में काम आती है। दोनों खोजें भार नहीं देखतीं।",
  "t1.eul":"विषम शीर्ष: {odd}। सबसे छोटी जोड़ी {pairs} दोहराने से {ex} जुड़ता है, अतः मार्ग {tot} + {ex} = {route} है।",
  "t2.eul":"यदि हर घात सम हो तो आलेख ऑयलरी है (एक बंद पथ हर कोर एक बार लेता है); ठीक दो विषम शीर्ष हों तो अर्ध-ऑयलरी। बिना काट के बनाएँ तो V − E + F = 2 (समतलीय)।",
  "t1.kru":"क्रुस्कल सबसे सस्ते से कोर जोड़ता है और चक्र बनाने वाले छोड़ देता है: न्यूनतम विस्तारी वृक्ष का भार {mst} है।",
  "t2.kru":"7 शीर्षों के विस्तारी वृक्ष में सदा 6 कोर होते हैं। कोर CF = {w} को सस्ता या महँगा करने से चुनाव बदल सकता है।",
  "t1.prim":"प्रिम {S} से एक वृक्ष बढ़ाता है, हर बार नए शीर्ष तक सबसे सस्ता कोर जोड़ता है: कुल {pm}, क्रुस्कल जितना ही।",
  "t2.prim":"प्रिम दूरी सारणी (आव्यूह रूप) से अच्छा चलता है; क्रुस्कल को पहले कोर क्रम में लगाने पड़ते हैं।",
  "t1.dij":"{S} से डाइक्स्ट्रा: {T} तक लघुतम दूरी {d} है, पथ {path}।",
  "t2.dij":"हर चरण में सबसे छोटा अस्थायी नामपत्र स्थायी होता है, फिर उसके पड़ोसी अद्यतन होते हैं। भार ऋणेतर होने चाहिए।",
  "t1.tsp":"{S} से निकटतम पड़ोसी विधि {ub} की यात्रा देती है (ऊपरी सीमा)। {S} हटाकर: वृक्ष + दो सबसे छोटे कोर = {lb} (निचली सीमा)।",
  "t2.tsp":"सर्वोत्तम यात्रा T के लिए {lb} ≤ T ≤ {ub}। हर यात्रा आज़माना n! की तरह बढ़ता है, इसलिए सीमाएँ ली जाती हैं। हर शीर्ष पर ठीक एक बार जाने वाली यात्रा हैमिल्टनी चक्र है।",
  "t1.cpa":"आगे का पास (प्रारंभिक समय) और पीछे का पास (अंतिम समय) परियोजना समय {dur} देते हैं; क्रांतिक क्रियाकलाप {crit} हैं।",
  "t2.cpa":"अवकाश = अंतिम समाप्ति − प्रारंभिक आरंभ − अवधि। क्रांतिक क्रियाकलापों का अवकाश शून्य है: उनमें देरी पूरी परियोजना में देरी है।",
  "t1.flow":"1 से 6 तक अधिकतम प्रवाह {flow} है, और न्यूनतम कटौती ({cut}) की क्षमता भी उतनी ही है।",
  "t2.flow":"अधिकतम प्रवाह-न्यूनतम कटौती प्रमेय: कोई प्रवाह किसी कटौती की क्षमता से अधिक नहीं, और सर्वोत्तम प्रवाह सबसे छोटी कटौती के बराबर है।",
  "t3":"पूछें: यहाँ शीर्ष, कोर और भार किसके प्रतीक हैं, और कौन-सी कलनविधि प्रश्न का उत्तर देती है?",
  "t4.friends":"सोशल मीडिया ऐप कौन किसे फ़ॉलो करता है, इसे संलग्नता सूचियों में रखते हैं: हर व्यक्ति अरबों में से कुछ ही से जुड़ा है।",
  "t4.metro":"यात्रा योजना ऐप दो मेट्रो स्टेशनों के बीच सबसे कम स्टेशन गिनने के लिए चौड़ाई-प्रथम खोज लेते हैं।",
  "t4.maze":"रोबोट और खेल के पात्र गहराई-प्रथम खोज से भूलभुलैया खोजते हैं, बंद रास्ते पर लौट आते हैं।",
  "t4.post":"डाकिये, बर्फ़ हटाने वाली गाड़ियाँ और सड़क पर रेखा बनाने वाले हर गली ढकते हैं: मार्ग निरीक्षण दोहराव कम रखता है।",
  "t4.cable":"बिजली, पानी और इंटरनेट कंपनियाँ न्यूनतम विस्तारी वृक्ष से सबसे कम केबल में कस्बे जोड़ती हैं।",
  "t4.delivery":"नक्शा ऐप और डिलीवरी कंपनियाँ लघुतम या सबसे तेज़ मार्ग के लिए डाइक्स्ट्रा जैसी कलनविधियाँ लेती हैं।",
  "t4.tour":"बिक्री प्रतिनिधि, स्कूल बसें और छेद करने वाली मशीनें यात्रा विक्रेता समस्या से जूझती हैं: सीमाएँ बताती हैं कि योजना कितनी अच्छी है।",
  "t4.build":"परियोजना प्रबंधक क्रांतिक पथ से जानते हैं कि कौन-से काम देर नहीं होने चाहिए।",
  "q1.adj":"बोर्ड पर: {S} की संलग्नता सूची लिखें और जाँचें कि घातों का योग कोरों की संख्या का दोगुना है।",
  "q1.bfs":"बोर्ड पर: {S} से चौड़ाई-प्रथम खोज किस क्रम में शीर्षों पर जाती है (पड़ोसी वर्णक्रम में)?",
  "q1.dfs":"बोर्ड पर: {S} से गहराई-प्रथम खोज किस क्रम में शीर्षों पर जाती है (पड़ोसी वर्णक्रम में)?",
  "q1.eul":"बोर्ड पर: CF = {w} के साथ वह सबसे छोटा मार्ग ज्ञात करें जो हर कोर पर चलकर आरंभ पर लौटे।",
  "q1.kru":"बोर्ड पर: CF = {w} के साथ क्रुस्कल कलनविधि से न्यूनतम विस्तारी वृक्ष और उसका भार ज्ञात करें।",
  "q1.prim":"बोर्ड पर: CF = {w} के साथ {S} से प्रिम कलनविधि द्वारा न्यूनतम विस्तारी वृक्ष ज्ञात करें।",
  "q1.dij":"बोर्ड पर: CF = {w} के साथ {S} से डाइक्स्ट्रा कलनविधि द्वारा {T} तक लघुतम दूरी ज्ञात करें।",
  "q1.tsp":"बोर्ड पर: CF = {w} के साथ यात्रा विक्रेता की यात्रा की ऊपरी सीमा ({S} से निकटतम पड़ोसी) और निचली सीमा ({S} हटाकर) ज्ञात करें।",
  "q1.cpa":"बोर्ड पर: क्रियाकलाप E की अवधि {w} है। प्रारंभिक और अंतिम घटना समय, परियोजना समय और क्रांतिक क्रियाकलाप ज्ञात करें।",
  "q1.flow":"बोर्ड पर: क्षमताएँ चापों की संख्याएँ हैं (E = {w})। 1 से 6 तक अधिकतम प्रवाह और एक न्यूनतम कटौती ज्ञात करें।",
  "q2":"एक आलेख में {e} कोर हैं। उसके शीर्षों की घातों का योग क्या है?",
  "q3":"S–B = {a}, S–C = {b}, B–T = {c}, B–C = {d}, C–T = {e}। डाइक्स्ट्रा कलनविधि से S से T तक लघुतम दूरी ज्ञात करें।",
  "q4":"एक जाल का कुल भार {t} है और विषम शीर्ष A, B, C, D की लघुतम दूरियाँ AB = {ab}, CD = {cd}, AC = {ac}, BD = {bd}, AD = {ad}, BC = {bc} हैं। लघुतम मार्ग निरीक्षण लंबाई ज्ञात करें।",
  "q5":"क्रियाकलाप: P ({x} दिन) फिर R ({z} दिन); Q ({y} दिन) फिर S ({u} दिन); दोनों शृंखलाएँ साथ शुरू होती हैं। न्यूनतम परियोजना समय क्या है?",
  "s.bfs":"आगे बढ़ने से पहले शीर्ष के सभी पड़ोसियों पर जाएँ (कतार)","s.dfs":"पहले अनदेखे पड़ोसी पर जाएँ, बंद रास्ते पर लौटें (ढेर)"
 },
 te:{
   "sw.net8":"<b>జాలం</b> అంటే బాణాలతో కలిపిన చుక్కలు. ఇక్కడ ప్రతి బాణం (A నుంచి G) ఒక పని, దాని సంఖ్య అది ఎన్ని రోజులు పడుతుందో చెబుతుంది.","sw.net9":"<b>జాలం</b> అంటే బాణాలతో కలిపిన చుక్కలు. ఇక్కడ ప్రతి బాణం (A నుంచి G) ఒక పైపు, దాని సంఖ్య అది ఎంత మోయగలదో చెబుతుంది.","sw.graph":"<b>గ్రాఫ్</b> అంటే గీతలతో (అంచులు) కలిపిన చుక్కలు (శీర్షాలు, ఇక్కడ A నుంచి G). ప్రతి గీత ఒక సంఖ్యను (దాని భారం) మోయగలదు: దూరం, ఖర్చు లేదా సమయం.","sw.m0a":"స్నేహితులు A నుంచి G: ఒక గీత అంటే ఇద్దరు స్నేహితులు. 0లు, 1ల పట్టిక (సామీప్య మాత్రిక) ఎవరికి ఎవరు తెలుసో దాచుకుంటుంది.","sw.m0b":"గీతలు {E}, ప్రతిదీ 2 మందిని తాకుతుంది, కాబట్టి స్నేహితుల లెక్కల మొత్తం 2 × {E} = {E2}. {S} కి స్నేహితులు <b>{d}</b>.","sw.m0b1":"గీతలు {E}, ప్రతిదీ 2 మందిని తాకుతుంది, కాబట్టి స్నేహితుల లెక్కల మొత్తం 2 × {E} = {E2}. {S} కి స్నేహితులు <b>{d}</b>.","sw.m0c":"ప్రయత్నించు: మొదటి శీర్షాన్ని మార్చి, దాని స్నేహితుల సంఖ్య చదువు.","sw.m1a":"ఒక మెట్రో పటం. స్టేషన్ {S} నుంచి మొదలుపెట్టి, దగ్గరివి ముందుగా అన్ని స్టేషన్లకూ వెళ్లు (వెడల్పు-ముందు శోధన), నీటిలో అలల్లా.","sw.order":"క్రమం: <b>{o}</b>.","sw.m1c":"ప్రయత్నించు: మొదటి స్టేషన్ మార్చి, అలల క్రమం మారడం చూడు.","sw.m2a":"{S} నుంచి చిక్కుదారిని అన్వేషించడం: ఒక దారిలో వీలైనంత లోతుకు వెళ్లు, తర్వాత వెనక్కి వచ్చి తర్వాతిది ప్రయత్నించు (లోతు-ముందు శోధన).","sw.m2c":"ప్రయత్నించు: మొదటిదాన్ని మార్చి, మెట్రో (వెడల్పు-ముందు) క్రమంతో పోల్చు.","sw.m3a":"ఒక పోస్ట్‌మ్యాన్ ప్రతి వీధిలో నడిచి తిరిగి రావాలి. వీధుల మొత్తం {tot}.","sw.m3odd":"బేసి సంఖ్యలో వీధులు ఉన్న మూలలు ({odd}) కొన్ని వీధుల్లో రెండుసార్లు నడిచేలా చేస్తాయి: అదనం {x}. అతి చిన్న చుట్టు: <b>{route}</b>.","sw.m3even":"ప్రతి మూలలో వీధుల సంఖ్య సరి, కాబట్టి ఏ వీధీ మళ్లీ రాదు: <b>{route}</b>.","sw.m3c":"ప్రయత్నించు: వీధి CF భారం w మార్చి, మార్గం పొడవు మారడం చూడు.","sw.m4a":"7 గ్రామాలనూ వీలైనంత తక్కువ ఖర్చుతో కేబుల్‌తో కలుపు (కనిష్ఠ విస్తరణ వృక్షం). క్రుస్కల్ నియమం: లూప్ ఏర్పడని చౌకైన గీతను కలుపు.","sw.m4b":"ఎంచుకున్న గీతలు: {l}. మొత్తం: <b>{w}</b>.","sw.m4c":"ప్రయత్నించు: గీత CF ను చౌక చేసి, అది వృక్షంలో చేరుతుందో లేదో చూడు.","sw.m5a":"ప్రిమ్ నియమం {S} నుంచి చౌకైన జాలాన్ని పెంచుతుంది: ఎప్పుడూ కొత్త గ్రామానికి వెళ్లే చౌకైన గీతను కలుపు.","sw.m5b":"గీతలు: {l}. మొత్తం: <b>{w}</b>.","sw.m5c":"ప్రయత్నించు: మొదటిదాన్ని మార్చు; మొత్తం అలాగే ఉంటుంది.","sw.m6a":"ఒక డెలివరీ వ్యాన్ {S} నుంచి {T} వరకు అతి చిన్న మార్గం కనుక్కుంటుంది. డైక్‌స్ట్రా నియమం: నిర్ణయించని వాటిలో దగ్గరి చోటును నిర్ణయిస్తూ వెళ్లు.","sw.m6b":"అతి తక్కువ దూరం: <b>{d}</b>, ఈ దారిలో: {p}.","sw.m6c":"ప్రయత్నించు: w (గీత CF) మార్చి, మార్గం మారుతుందో లేదో చూడు.","sw.m7a":"ఒక పర్యాటకుడు ప్రతి పట్టణానికి ఒకసారి వెళ్లి {S} కి తిరిగి వస్తాడు. ప్రతి యాత్రనూ పరీక్షించడం చాలా నెమ్మది, కాబట్టి హద్దులు కనుక్కుంటాం.","sw.m7b":"దగ్గరి పట్టణం ముందు యాత్ర: {ub} (ఎగువ హద్దు). ఉత్తమ యాత్ర కనీసం {lb} (దిగువ హద్దు). కాబట్టి ఉత్తమమైనది <b>{lb}, {ub}</b> మధ్య ఉంటుంది.","sw.m7c":"ప్రయత్నించు: మొదటి పట్టణం మార్చి, హద్దులను పోల్చు.","sw.m8a":"ఇల్లు కట్టడం: కొన్ని పనులు మరికొన్ని పూర్తయ్యే వరకు ఆగాలి.","sw.m8b":"క్రమంలో జరగాల్సిన పనుల అతి పొడవైన గొలుసు (<b>క్లిష్ట మార్గం</b>: {c}) త్వరగా పూర్తయ్యే సమయాన్ని నిర్ణయిస్తుంది: <b>{d} రోజులు</b>. మిగతా పనులకు అదనపు సమయం ఉంది.","sw.m8c":"ప్రయత్నించు: పని E పొడవు (w) మార్చి, క్లిష్ట మార్గం మారుతుందో లేదో చూడు.","sw.m9a":"నీరు మొదటి నుంచి చివరి వరకు పైపుల గుండా ప్రవహిస్తుంది; ప్రతి పైపుకు ఒక పరిమితి ఉంది.","sw.m9b":"సాధ్యమైన గరిష్ఠ ప్రవాహం: <b>{f}</b>. అన్నిటినీ అడ్డుకునే పైపుల అతి చిన్న మొత్తం \"కోత\" ({c}) కి ఇది సమానం.","sw.m9c":"ప్రయత్నించు: పైపు E పరిమితి మార్చి, గరిష్ఠ ప్రవాహం చూడు.",
  "name":"గ్రాఫ్‌లు, జాలాలు: సంచారం, కనిష్ఠ మార్గాలు, వృక్షాలు, క్లిష్ట మార్గం",
  "fsub":"భారాలున్న అంచులతో కలిసిన శీర్షాలు; అల్గోరిథమ్‌లు క్రమాలు, చౌకైన వృక్షాలు, కనిష్ఠ దారులు, ప్రాజెక్టు సమయాలు కనుగొంటాయి",
  "idea":"గ్రాఫ్ అంటే అంచులతో కలిసిన శీర్షాల సమితి; జాలం ప్రతి అంచుకు భారం (దూరం, ఖర్చు, సమయం) ఇస్తుంది. దాన్ని ఆసన్నత మాత్రికగా లేదా ఆసన్నత జాబితాలుగా నిల్వ చేయవచ్చు. వెడల్పు-ముందు, లోతు-ముందు శోధనలు ప్రతి శీర్షాన్ని సందర్శిస్తాయి; క్రుస్కల్, ప్రిమ్ కనిష్ఠ వ్యాపక వృక్షం నిర్మిస్తాయి; డైక్‌స్ట్రా కనిష్ఠ మార్గాలు కనుగొంటుంది; మార్గ తనిఖీ ప్రతి అంచుపై నడిచేలా చౌకైన అంచులను పునరావృతం చేస్తుంది; ప్రయాణ విక్రేత సమస్యకు పై, కింది హద్దులు; క్లిష్ట మార్గం, గరిష్ఠ ప్రవాహం ప్రాజెక్టులు, సామర్థ్యాలను ప్రణాళిక చేస్తాయి.",
  "p.md":"అల్గోరిథమ్","p.s":"ప్రారంభ శీర్షం (1 = A … 7 = G)","p.w":"అంచు CF భారం (లేదా E కాలవ్యవధి)",
  "ex.friends":"👥 స్నేహితుల జాలం (ఆసన్నత మాత్రిక, జాబితాలు)","ex.metro":"🚇 మెట్రో పటంలో తక్కువ స్టేషన్లు (వెడల్పు-ముందు)","ex.maze":"🧭 చిక్కుదారి అన్వేషణ (లోతు-ముందు)","ex.post":"📮 పోస్ట్‌మ్యాన్ బట్వాడా దారి (మార్గ తనిఖీ)","ex.cable":"🔌 గ్రామాల మధ్య కేబుల్ (క్రుస్కల్)","ex.delivery":"🚚 కనిష్ఠ బట్వాడా దారి (డైక్‌స్ట్రా)","ex.tour":"🧳 అమ్మకాల పర్యటన (ప్రయాణ విక్రేత హద్దులు)","ex.build":"🏗️ భవన ప్రాజెక్టు (క్లిష్ట మార్గం)",
  "v.order":"సందర్శన క్రమం","v.odd":"బేసి శీర్షాలు","v.tot":"మొత్తం భారం","v.rep":"పునరావృతం","v.route":"దారి పొడవు","v.mst":"వృక్ష భారం","v.edges":"ఎంచుకున్న అంచులు","v.path":"మార్గం","v.ub":"ఎగువ హద్దు","v.lb":"దిగువ హద్దు","v.nn":"సమీప పొరుగు","v.dur":"ప్రాజెక్టు సమయం","v.crit":"క్లిష్ట కార్యకలాపాలు","v.float":"తేలు సమయాలు","v.flow":"గరిష్ఠ ప్రవాహం","v.cut":"కనిష్ఠ కోత",
  "c.m.adj":"ఆసన్నత మాత్రిక","c.m.bfs":"వెడల్పు-ముందు శోధన","c.m.dfs":"లోతు-ముందు శోధన","c.m.eul":"ఆయిలర్, మార్గ తనిఖీ","c.m.kru":"క్రుస్కల్ అల్గోరిథమ్","c.m.prim":"ప్రిమ్ అల్గోరిథమ్","c.m.dij":"డైక్‌స్ట్రా అల్గోరిథమ్","c.m.tsp":"ప్రయాణ విక్రేత","c.m.cpa":"క్లిష్ట మార్గ విశ్లేషణ","c.m.flow":"గరిష్ఠ ప్రవాహం, కనిష్ఠ కోత",
  "c.queue":"వరుస","c.stack":"దొంతర","c.del":"తొలగించు","c.el":"కార్యకలాపం: నుంచి → కు, సమయం, తేలు","c.fl":"తేలు","c.crit":"క్లిష్ట మార్గం","c.maxf":"గరిష్ఠ ప్రవాహం","c.cut":"కనిష్ఠ కోత",
  "t1.adj":"7 శీర్షాలు, {E} అంచులు: పరిమాణాల మొత్తం 2 × {E}, ఎందుకంటే ప్రతి అంచుకు రెండు చివర్లు. శీర్షం {S} పరిమాణం {deg}.",
  "t2.adj":"దిశలేని గ్రాఫ్‌కు ఆసన్నత మాత్రిక సౌష్ఠవం; కలయికలు తక్కువైతే (విరళ గ్రాఫ్) జాబితాలు స్థలం ఆదా చేస్తాయి. Aⁿ లో (i, j) అంశం i నుంచి j కి పొడవు n గల నడకల సంఖ్యను లెక్కిస్తుంది.",
  "t1.bfs":"{S} నుంచి వెడల్పు-ముందు: {bfs}. ఇది వరుసతో స్థాయిలవారీగా వెళ్తుంది, కాబట్టి ప్రతి శీర్షానికి తక్కువ అంచులు కనుగొంటుంది.",
  "t2.bfs":"ప్రతి అంచు సమానంగా లెక్కించినప్పుడు ‘తక్కువ స్టేషన్లు’ లేదా ‘తక్కువ క్లిక్‌లు’ ప్రశ్నలకు వెడల్పు-ముందు శోధన సరిపోతుంది.",
  "t1.dfs":"{S} నుంచి లోతు-ముందు: {dfs}. దొంతర సహాయంతో వీలైనంత లోతుకు వెళ్లి, వెనక్కి వస్తుంది.",
  "t2.dfs":"చిక్కుదారులు అన్వేషించడం, కలిసిన భాగాలు కనుగొనడం, చక్రాలు గుర్తించడానికి లోతు-ముందు శోధన వాడతారు. రెండు శోధనలూ భారాలు చూడవు.",
  "t1.eul":"బేసి శీర్షాలు: {odd}. కనిష్ఠ జత {pairs} పునరావృతం చేస్తే {ex} కలుస్తుంది, కాబట్టి దారి {tot} + {ex} = {route}.",
  "t2.eul":"ప్రతి పరిమాణం సరి అయితే గ్రాఫ్ ఆయిలర్ గ్రాఫ్ (మూసిన దారి ప్రతి అంచును ఒకసారి వాడుతుంది); సరిగ్గా రెండు బేసి శీర్షాలుంటే అర్ధ-ఆయిలర్. ఖండనలు లేకుండా గీస్తే V − E + F = 2 (సమతలీయ).",
  "t1.kru":"క్రుస్కల్ చౌకైన అంచు నుంచి కలుపుతూ చక్రం ఏర్పరిచే వాటిని వదిలేస్తుంది: కనిష్ఠ వ్యాపక వృక్ష భారం {mst}.",
  "t2.kru":"7 శీర్షాల వ్యాపక వృక్షానికి ఎప్పుడూ 6 అంచులు. అంచు CF = {w} ను చౌకగా లేదా ఖరీదుగా చేస్తే ఎంపిక మారవచ్చు.",
  "t1.prim":"ప్రిమ్ {S} నుంచి ఒకే వృక్షాన్ని పెంచుతుంది, ప్రతిసారీ కొత్త శీర్షానికి చౌకైన అంచు కలుపుతుంది: మొత్తం {pm}, క్రుస్కల్ అంతే.",
  "t2.prim":"ప్రిమ్ దూరాల పట్టిక (మాత్రిక రూపం) తో బాగా పనిచేస్తుంది; క్రుస్కల్‌కు ముందు అంచులను క్రమపరచాలి.",
  "t1.dij":"{S} నుంచి డైక్‌స్ట్రా: {T} కి కనిష్ఠ దూరం {d}, మార్గం {path}.",
  "t2.dij":"ప్రతి సోపానంలో చిన్న తాత్కాలిక లేబుల్ శాశ్వతమవుతుంది, తర్వాత దాని పొరుగువి నవీకరిస్తారు. భారాలు రుణేతరం కావాలి.",
  "t1.tsp":"{S} నుంచి సమీప పొరుగు పద్ధతి {ub} పర్యటన ఇస్తుంది (ఎగువ హద్దు). {S} తొలగిస్తే: వృక్షం + రెండు చిన్న అంచులు = {lb} (దిగువ హద్దు).",
  "t2.tsp":"ఉత్తమ పర్యటన T కి {lb} ≤ T ≤ {ub}. అన్ని పర్యటనలు ప్రయత్నించడం n! లా పెరుగుతుంది, కాబట్టి హద్దులు వాడతారు. ప్రతి శీర్షాన్ని సరిగ్గా ఒకసారి సందర్శించే పర్యటన హామిల్టన్ చక్రం.",
  "t1.cpa":"ముందుకు పాస్ (ముందస్తు సమయాలు), వెనక్కి పాస్ (ఆలస్య సమయాలు) ప్రాజెక్టు సమయం {dur} ఇస్తాయి; క్లిష్ట కార్యకలాపాలు {crit}.",
  "t2.cpa":"తేలు = ఆలస్య ముగింపు − ముందస్తు ప్రారంభం − వ్యవధి. క్లిష్ట కార్యకలాపాలకు తేలు సున్నా: వాటిలో ఆలస్యం మొత్తం ప్రాజెక్టును ఆలస్యం చేస్తుంది.",
  "t1.flow":"1 నుంచి 6 కి గరిష్ఠ ప్రవాహం {flow}, కనిష్ఠ కోత ({cut}) సామర్థ్యం కూడా అంతే.",
  "t2.flow":"గరిష్ఠ ప్రవాహం-కనిష్ఠ కోత సిద్ధాంతం: ఏ ప్రవాహమూ ఏ కోత సామర్థ్యాన్నీ మించదు, ఉత్తమ ప్రవాహం అతిచిన్న కోతకు సమానం.",
  "t3":"అడగండి: ఇక్కడ శీర్షాలు, అంచులు, భారాలు దేనిని సూచిస్తాయి, ఏ అల్గోరిథమ్ ప్రశ్నకు సమాధానం ఇస్తుంది?",
  "t4.friends":"సోషల్ మీడియా యాప్‌లు ఎవరు ఎవరిని అనుసరిస్తారో ఆసన్నత జాబితాలుగా నిల్వ చేస్తాయి: ప్రతి వ్యక్తి కోట్లలో కొద్దిమందికే కలిసి ఉంటాడు.",
  "t4.metro":"ప్రయాణ ప్రణాళిక యాప్‌లు రెండు మెట్రో స్టేషన్ల మధ్య తక్కువ స్టేషన్లు లెక్కించడానికి వెడల్పు-ముందు శోధన వాడతాయి.",
  "t4.maze":"రోబోలు, ఆట పాత్రలు లోతు-ముందు శోధనతో చిక్కుదారులు అన్వేషిస్తాయి, మూసిన దారి వద్ద వెనక్కి వస్తాయి.",
  "t4.post":"పోస్ట్‌మ్యాన్లు, మంచు తొలగించే వాహనాలు, రోడ్డు గీతలు వేసేవారు ప్రతి వీధినీ కవర్ చేయాలి: మార్గ తనిఖీ పునరావృతాన్ని తగ్గిస్తుంది.",
  "t4.cable":"విద్యుత్, నీరు, అంతర్జాల సంస్థలు కనిష్ఠ వ్యాపక వృక్షాలతో అతి తక్కువ కేబుల్‌లో పట్టణాలను కలుపుతాయి.",
  "t4.delivery":"పట యాప్‌లు, బట్వాడా సంస్థలు కనిష్ఠ లేదా వేగవంతమైన దారికి డైక్‌స్ట్రా తరహా అల్గోరిథమ్‌లు వాడతాయి.",
  "t4.tour":"అమ్మకాల ప్రతినిధులు, పాఠశాల బస్సులు, రంధ్రాలు చేసే యంత్రాలు ప్రయాణ విక్రేత సమస్య ఎదుర్కొంటాయి: హద్దులు ప్రణాళిక ఎంత మంచిదో చెబుతాయి.",
  "t4.build":"ప్రాజెక్టు నిర్వాహకులు క్లిష్ట మార్గంతో ఏ పనులు ఆలస్యం కాకూడదో తెలుసుకుంటారు.",
  "q1.adj":"బోర్డుపై: {S} ఆసన్నత జాబితా రాసి, పరిమాణాల మొత్తం అంచుల సంఖ్యకు రెట్టింపు అని సరిచూడండి.",
  "q1.bfs":"బోర్డుపై: {S} నుంచి వెడల్పు-ముందు శోధన శీర్షాలను ఏ క్రమంలో సందర్శిస్తుంది (పొరుగువి అక్షర క్రమంలో)?",
  "q1.dfs":"బోర్డుపై: {S} నుంచి లోతు-ముందు శోధన శీర్షాలను ఏ క్రమంలో సందర్శిస్తుంది (పొరుగువి అక్షర క్రమంలో)?",
  "q1.eul":"బోర్డుపై: CF = {w} తో ప్రతి అంచుపై నడిచి ప్రారంభానికి తిరిగి వచ్చే కనిష్ఠ దారి కనుగొనండి.",
  "q1.kru":"బోర్డుపై: CF = {w} తో క్రుస్కల్ అల్గోరిథమ్ ద్వారా కనిష్ఠ వ్యాపక వృక్షం, దాని భారం కనుగొనండి.",
  "q1.prim":"బోర్డుపై: CF = {w} తో {S} నుంచి ప్రిమ్ అల్గోరిథమ్ ద్వారా కనిష్ఠ వ్యాపక వృక్షం కనుగొనండి.",
  "q1.dij":"బోర్డుపై: CF = {w} తో {S} నుంచి డైక్‌స్ట్రా అల్గోరిథమ్ ద్వారా {T} కి కనిష్ఠ దూరం కనుగొనండి.",
  "q1.tsp":"బోర్డుపై: CF = {w} తో ప్రయాణ విక్రేత పర్యటనకు ఎగువ హద్దు ({S} నుంచి సమీప పొరుగు), దిగువ హద్దు ({S} తొలగించి) కనుగొనండి.",
  "q1.cpa":"బోర్డుపై: కార్యకలాపం E వ్యవధి {w}. ముందస్తు, ఆలస్య సంఘటన సమయాలు, ప్రాజెక్టు సమయం, క్లిష్ట కార్యకలాపాలు కనుగొనండి.",
  "q1.flow":"బోర్డుపై: సామర్థ్యాలు చాపాలపై సంఖ్యలు (E = {w}). 1 నుంచి 6 కి గరిష్ఠ ప్రవాహం, ఒక కనిష్ఠ కోత కనుగొనండి.",
  "q2":"ఒక గ్రాఫ్‌లో {e} అంచులు ఉన్నాయి. దాని శీర్షాల పరిమాణాల మొత్తం ఎంత?",
  "q3":"S–B = {a}, S–C = {b}, B–T = {c}, B–C = {d}, C–T = {e}. డైక్‌స్ట్రా అల్గోరిథమ్‌తో S నుంచి T కి కనిష్ఠ దూరం కనుగొనండి.",
  "q4":"ఒక జాలం మొత్తం భారం {t}, బేసి శీర్షాలు A, B, C, D, కనిష్ఠ దూరాలు AB = {ab}, CD = {cd}, AC = {ac}, BD = {bd}, AD = {ad}, BC = {bc}. కనిష్ఠ మార్గ తనిఖీ పొడవు కనుగొనండి.",
  "q5":"కార్యకలాపాలు: P ({x} రోజులు) తర్వాత R ({z} రోజులు); Q ({y} రోజులు) తర్వాత S ({u} రోజులు); రెండు గొలుసులూ ఒకేసారి మొదలవుతాయి. కనిష్ఠ ప్రాజెక్టు సమయం ఎంత?",
  "s.bfs":"ముందుకు వెళ్లే ముందు శీర్షపు అన్ని పొరుగువాటినీ సందర్శించండి (వరుస)","s.dfs":"మొదటి సందర్శించని పొరుగుకు వెళ్లండి, మూసిన దారి వద్ద వెనక్కి రండి (దొంతర)"
 },
 ta:{
   "sw.net8":"<b>வலையமைப்பு</b> என்பது அம்புகளால் இணைந்த புள்ளிகள். இங்கே ஒவ்வொரு அம்பும் (A முதல் G) ஒரு வேலை, அதன் எண் அதற்கு எத்தனை நாட்கள் ஆகும் என்பது.","sw.net9":"<b>வலையமைப்பு</b> என்பது அம்புகளால் இணைந்த புள்ளிகள். இங்கே ஒவ்வொரு அம்பும் (A முதல் G) ஒரு குழாய், அதன் எண் அது எவ்வளவு கொண்டுசெல்லும் என்பது.","sw.graph":"<b>வரைபடம்</b> என்பது கோடுகளால் (விளிம்புகள்) இணைந்த புள்ளிகள் (முனைகள், இங்கே A முதல் G). ஒவ்வொரு கோடும் ஒரு எண்ணை (அதன் எடை) தாங்கலாம்: தொலைவு, செலவு அல்லது நேரம்.","sw.m0a":"நண்பர்கள் A முதல் G: ஒரு கோடு என்றால் இருவர் நண்பர்கள். 0, 1 கொண்ட அட்டவணை (அண்மை அணி) யாருக்கு யாரைத் தெரியும் என்பதைச் சேமிக்கிறது.","sw.m0b":"கோடுகள் {E}, ஒவ்வொன்றும் 2 பேரைத் தொடுகிறது, எனவே நண்பர் எண்ணிக்கைகளின் கூட்டல் 2 × {E} = {E2}. {S}-இன் நண்பர்கள்: <b>{d}</b>.","sw.m0b1":"கோடுகள் {E}, ஒவ்வொன்றும் 2 பேரைத் தொடுகிறது, எனவே நண்பர் எண்ணிக்கைகளின் கூட்டல் 2 × {E} = {E2}. {S}-இன் நண்பர்கள்: <b>{d}</b>.","sw.m0c":"முயன்று பார்: தொடக்க முனையை மாற்றி, அதன் நண்பர் எண்ணிக்கையைப் படி.","sw.m1a":"ஒரு மெட்ரோ வரைபடம். நிலையம் {S}-இலிருந்து தொடங்கி, அருகிலுள்ளவை முதலில் என எல்லா நிலையங்களுக்கும் செல் (அகல-முதல் தேடல்), நீரில் அலைகள் போல.","sw.order":"வரிசை: <b>{o}</b>.","sw.m1c":"முயன்று பார்: தொடக்க நிலையத்தை மாற்றி, அலை வரிசை மாறுவதைப் பார்.","sw.m2a":"{S}-இலிருந்து புதிர்ப்பாதையை ஆராய்தல்: ஒரு பாதையில் முடிந்தவரை ஆழமாகச் செல், பிறகு திரும்பி அடுத்ததை முயல் (ஆழ-முதல் தேடல்).","sw.m2c":"முயன்று பார்: தொடக்கத்தை மாற்றி, மெட்ரோ (அகல-முதல்) வரிசையுடன் ஒப்பிடு.","sw.m3a":"ஒரு தபால்காரர் ஒவ்வொரு தெருவிலும் நடந்து திரும்ப வேண்டும். தெருக்களின் மொத்தம் {tot}.","sw.m3odd":"ஒற்றைப்படை எண்ணிக்கை தெருக்கள் உள்ள மூலைகள் ({odd}) சில தெருக்களை இருமுறை நடக்க வைக்கின்றன: கூடுதல் {x}. மிகக் குறுகிய சுற்று: <b>{route}</b>.","sw.m3even":"ஒவ்வொரு மூலையிலும் தெருக்களின் எண்ணிக்கை இரட்டைப்படை, எனவே எந்தத் தெருவும் மீண்டும் வராது: <b>{route}</b>.","sw.m3c":"முயன்று பார்: தெரு CF-இன் எடை w-ஐ மாற்றி, பாதை நீளம் மாறுவதைப் பார்.","sw.m4a":"7 கிராமங்களையும் முடிந்தவரை மலிவாகக் கம்பிவடத்தால் இணை (குறைந்தபட்ச விரிவு மரம்). குருஸ்கல் விதி: சுழல் உருவாக்காத மிக மலிவான கோட்டைச் சேர்.","sw.m4b":"தேர்ந்தெடுத்த கோடுகள்: {l}. மொத்தம்: <b>{w}</b>.","sw.m4c":"முயன்று பார்: கோடு CF-ஐ மலிவாக்கி, அது மரத்தில் சேர்கிறதா என்று பார்.","sw.m5a":"பிரிம் விதி {S}-இலிருந்து மிக மலிவான வலையமைப்பை வளர்க்கிறது: எப்போதும் புதிய கிராமத்துக்கான மிக மலிவான கோட்டைச் சேர்.","sw.m5b":"கோடுகள்: {l}. மொத்தம்: <b>{w}</b>.","sw.m5c":"முயன்று பார்: தொடக்கத்தை மாற்று; மொத்தம் மாறாது.","sw.m6a":"ஒரு விநியோக வேன் {S}-இலிருந்து {T} வரை மிகக் குறுகிய பாதையைக் காண்கிறது. டைக்ஸ்ட்ரா விதி: நிர்ணயிக்காதவற்றில் மிக அருகிலுள்ள இடத்தை நிர்ணயித்துக்கொண்டே செல்.","sw.m6b":"மிகக் குறைந்த தொலைவு: <b>{d}</b>, இந்த வழியில்: {p}.","sw.m6c":"முயன்று பார்: w (கோடு CF) மாற்றி, பாதை மாறுகிறதா என்று பார்.","sw.m7a":"ஒரு சுற்றுலாப் பயணி ஒவ்வொரு ஊருக்கும் ஒருமுறை சென்று {S}-க்குத் திரும்புகிறார். எல்லாப் பயணங்களையும் சோதிப்பது மிக மெதுவானது, எனவே வரம்புகளைக் காண்கிறோம்.","sw.m7b":"அருகிலுள்ள ஊர் முதலில் என்ற பயணம்: {ub} (மேல் வரம்பு). சிறந்த பயணம் குறைந்தது {lb} (கீழ் வரம்பு). எனவே சிறந்தது <b>{lb}, {ub}</b> இடையே உள்ளது.","sw.m7c":"முயன்று பார்: தொடக்க ஊரை மாற்றி, வரம்புகளை ஒப்பிடு.","sw.m8a":"வீடு கட்டுதல்: சில வேலைகள் மற்றவை முடியும் வரை காத்திருக்க வேண்டும்.","sw.m8b":"வரிசையாக நடக்க வேண்டிய வேலைகளின் மிக நீண்ட சங்கிலி (<b>நெருக்கடிப் பாதை</b>: {c}) மிக விரைவான முடிவை நிர்ணயிக்கிறது: <b>{d} நாட்கள்</b>. மற்ற வேலைகளுக்கு உபரி நேரம் உண்டு.","sw.m8c":"முயன்று பார்: வேலை E-இன் நீளத்தை (w) மாற்றி, நெருக்கடிப் பாதை மாறுகிறதா என்று பார்.","sw.m9a":"நீர் தொடக்கத்திலிருந்து முடிவு வரை குழாய்கள் வழியே பாய்கிறது; ஒவ்வொரு குழாய்க்கும் ஒரு வரம்பு உண்டு.","sw.m9b":"சாத்தியமான அதிகபட்ச ஓட்டம்: <b>{f}</b>. எல்லாவற்றையும் தடுக்கும் குழாய்களின் மிகச் சிறிய மொத்த \"வெட்டு\" ({c}) க்கு இது சமம்.","sw.m9c":"முயன்று பார்: குழாய் E-இன் வரம்பை மாற்றி, அதிகபட்ச ஓட்டத்தைப் பார்.",
  "name":"வரைபடங்களும் வலையமைப்புகளும்: பயணம், மிகக் குறுகிய பாதை, மரங்கள், நெருக்கடிப் பாதை",
  "fsub":"எடையுள்ள விளிம்புகளால் இணைந்த முனைகள்; படிமுறைகள் வரிசைகள், மலிவான மரங்கள், குறுகிய வழிகள், திட்ட நேரங்களைக் காண்கின்றன",
  "idea":"வரைபடம் என்பது விளிம்புகளால் இணைந்த முனைகளின் கணம்; வலையமைப்பு ஒவ்வொரு விளிம்புக்கும் எடை (தூரம், செலவு, நேரம்) தருகிறது. அதை அடுத்துள்ளமை அணியாகவோ அடுத்துள்ளமைப் பட்டியல்களாகவோ சேமிக்கலாம். அகலம்-முதல், ஆழம்-முதல் தேடல்கள் ஒவ்வொரு முனையையும் சந்திக்கின்றன; க்ருஸ்கல், ப்ரிம் சிறும விரிவு மரத்தை அமைக்கின்றன; டைக்ஸ்ட்ரா மிகக் குறுகிய பாதைகளைக் காண்கிறது; வழி ஆய்வு எல்லா விளிம்புகளிலும் செல்ல மலிவான விளிம்புகளை மீண்டும் பயன்படுத்துகிறது; பயண விற்பனையாளர் சிக்கலுக்கு மேல், கீழ் எல்லைகள்; நெருக்கடிப் பாதையும் உச்ச ஓட்டமும் திட்டங்களையும் கொள்ளளவுகளையும் திட்டமிடுகின்றன.",
  "p.md":"படிமுறை","p.s":"தொடக்க முனை (1 = A … 7 = G)","p.w":"விளிம்பு CF இன் எடை (அல்லது E இன் காலம்)",
  "ex.friends":"👥 நண்பர்கள் வலையமைப்பு (அடுத்துள்ளமை அணி, பட்டியல்கள்)","ex.metro":"🚇 மெட்ரோ வரைபடத்தில் குறைந்த நிறுத்தங்கள் (அகலம்-முதல்)","ex.maze":"🧭 புதிர்வழி ஆய்வு (ஆழம்-முதல்)","ex.post":"📮 அஞ்சல்காரரின் சுற்று (வழி ஆய்வு)","ex.cable":"🔌 கிராமங்களுக்கு இடையே கம்பிவடம் (க்ருஸ்கல்)","ex.delivery":"🚚 மிகக் குறுகிய விநியோக வழி (டைக்ஸ்ட்ரா)","ex.tour":"🧳 விற்பனைச் சுற்றுலா (பயண விற்பனையாளர் எல்லைகள்)","ex.build":"🏗️ கட்டடத் திட்டம் (நெருக்கடிப் பாதை)",
  "v.order":"சந்திப்பு வரிசை","v.odd":"ஒற்றை முனைகள்","v.tot":"மொத்த எடை","v.rep":"மீண்டும்","v.route":"வழி நீளம்","v.mst":"மர எடை","v.edges":"தேர்ந்த விளிம்புகள்","v.path":"பாதை","v.ub":"மேல் எல்லை","v.lb":"கீழ் எல்லை","v.nn":"அருகிலுள்ள அண்டை","v.dur":"திட்ட நேரம்","v.crit":"நெருக்கடிச் செயல்பாடுகள்","v.float":"மிதவை நேரங்கள்","v.flow":"உச்ச ஓட்டம்","v.cut":"சிறும வெட்டு",
  "c.m.adj":"அடுத்துள்ளமை அணி","c.m.bfs":"அகலம்-முதல் தேடல்","c.m.dfs":"ஆழம்-முதல் தேடல்","c.m.eul":"ஆய்லர், வழி ஆய்வு","c.m.kru":"க்ருஸ்கல் படிமுறை","c.m.prim":"ப்ரிம் படிமுறை","c.m.dij":"டைக்ஸ்ட்ரா படிமுறை","c.m.tsp":"பயண விற்பனையாளர்","c.m.cpa":"நெருக்கடிப் பாதை பகுப்பாய்வு","c.m.flow":"உச்ச ஓட்டம், சிறும வெட்டு",
  "c.queue":"வரிசை","c.stack":"அடுக்கு","c.del":"நீக்கு","c.el":"செயல்பாடு: இருந்து → வரை, நேரம், மிதவை","c.fl":"மிதவை","c.crit":"நெருக்கடிப் பாதை","c.maxf":"உச்ச ஓட்டம்","c.cut":"சிறும வெட்டு",
  "t1.adj":"7 முனைகள், {E} விளிம்புகள்: படிகளின் கூடுதல் 2 × {E}, ஏனெனில் ஒவ்வொரு விளிம்புக்கும் இரு முனைகள். முனை {S} இன் படி {deg}.",
  "t2.adj":"திசையற்ற வரைபடத்தின் அடுத்துள்ளமை அணி சமச்சீர்; இணைப்புகள் குறைவாக இருந்தால் (ஐதான வரைபடம்) பட்டியல்கள் இடம் மிச்சப்படுத்தும். Aⁿ இன் (i, j) உறுப்பு i இலிருந்து j க்கு நீளம் n கொண்ட நடைகளின் எண்ணிக்கை.",
  "t1.bfs":"{S} இலிருந்து அகலம்-முதல்: {bfs}. இது வரிசையைப் பயன்படுத்தி நிலைவாரியாகச் செல்கிறது; எனவே ஒவ்வொரு முனைக்கும் குறைந்த விளிம்புகளைக் காண்கிறது.",
  "t2.bfs":"எல்லா விளிம்புகளும் சமமாக எண்ணப்படும்போது ‘குறைந்த நிறுத்தங்கள்’ அல்லது ‘குறைந்த சொடுக்குகள்’ கேள்விகளுக்கு அகலம்-முதல் தேடல் பொருந்தும்.",
  "t1.dfs":"{S} இலிருந்து ஆழம்-முதல்: {dfs}. அடுக்கைப் பயன்படுத்தி முடிந்தவரை ஆழமாகச் சென்று பின் திரும்புகிறது.",
  "t2.dfs":"புதிர்வழிகளை ஆராய, இணைந்த பகுதிகளைக் காண, சுழல்களைக் கண்டறிய ஆழம்-முதல் தேடல் உதவுகிறது. இரு தேடல்களும் எடைகளைப் பார்ப்பதில்லை.",
  "t1.eul":"ஒற்றை முனைகள்: {odd}. மிகக் குறுகிய இணை {pairs} ஐ மீண்டும் செல்வது {ex} சேர்க்கிறது; எனவே வழி {tot} + {ex} = {route}.",
  "t2.eul":"எல்லாப் படிகளும் இரட்டையானால் வரைபடம் ஆய்லர் வரைபடம் (ஒரு மூடிய வழி ஒவ்வொரு விளிம்பையும் ஒருமுறை பயன்படுத்தும்); சரியாக இரு ஒற்றை முனைகளானால் அரை-ஆய்லர். குறுக்கீடின்றி வரைந்தால் V − E + F = 2 (தளவரைபடம்).",
  "t1.kru":"க்ருஸ்கல் மலிவான விளிம்பிலிருந்து சேர்த்து, சுழல் உருவாக்குவதைத் தவிர்க்கிறது: சிறும விரிவு மரத்தின் எடை {mst}.",
  "t2.kru":"7 முனைகளின் விரிவு மரத்துக்கு எப்போதும் 6 விளிம்புகள். விளிம்பு CF = {w} ஐ மலிவாக்கினால் அல்லது விலையாக்கினால் தேர்வு மாறலாம்.",
  "t1.prim":"ப்ரிம் {S} இலிருந்து ஒரே மரத்தை வளர்க்கிறது, ஒவ்வொரு முறையும் புதிய முனைக்கு மலிவான விளிம்பைச் சேர்க்கிறது: மொத்தம் {pm}, க்ருஸ்கலுக்குச் சமம்.",
  "t2.prim":"ப்ரிம் தூர அட்டவணையுடன் (அணி வடிவம்) நன்கு வேலை செய்யும்; க்ருஸ்கலுக்கு முதலில் விளிம்புகளை வரிசைப்படுத்த வேண்டும்.",
  "t1.dij":"{S} இலிருந்து டைக்ஸ்ட்ரா: {T} க்கு மிகக் குறுகிய தூரம் {d}, பாதை {path}.",
  "t2.dij":"ஒவ்வொரு படியிலும் சிறிய தற்காலிகக் குறி நிலையானதாகி, அதன் அண்டைகள் புதுப்பிக்கப்படுகின்றன. எடைகள் குறையற்றவையாக இருக்க வேண்டும்.",
  "t1.tsp":"{S} இலிருந்து அருகிலுள்ள அண்டை முறை {ub} சுற்று தருகிறது (மேல் எல்லை). {S} ஐ நீக்கி: மரம் + இரு குறுகிய விளிம்புகள் = {lb} (கீழ் எல்லை).",
  "t2.tsp":"சிறந்த சுற்று T க்கு {lb} ≤ T ≤ {ub}. எல்லாச் சுற்றுகளையும் முயல்வது n! போல வளர்வதால் எல்லைகள் பயன்படுகின்றன. ஒவ்வொரு முனையையும் சரியாக ஒருமுறை சந்திக்கும் சுற்று ஹாமில்டன் சுற்று.",
  "t1.cpa":"முன்னோக்குச் சுற்று (முந்தைய நேரங்கள்), பின்னோக்குச் சுற்று (பிந்தைய நேரங்கள்) திட்ட நேரம் {dur} தருகின்றன; நெருக்கடிச் செயல்பாடுகள் {crit}.",
  "t2.cpa":"மிதவை = பிந்தைய முடிவு − முந்தைய தொடக்கம் − காலம். நெருக்கடிச் செயல்பாடுகளுக்கு மிதவை பூஜ்யம்: அவற்றில் தாமதம் முழுத் திட்டத்தையும் தாமதப்படுத்தும்.",
  "t1.flow":"1 இலிருந்து 6 க்கு உச்ச ஓட்டம் {flow}; சிறும வெட்டின் ({cut}) கொள்ளளவும் அதே.",
  "t2.flow":"உச்ச ஓட்டம்-சிறும வெட்டுத் தேற்றம்: எந்த ஓட்டமும் எந்த வெட்டின் கொள்ளளவையும் மீறாது; சிறந்த ஓட்டம் மிகச் சிறிய வெட்டுக்குச் சமம்.",
  "t3":"கேளுங்கள்: இங்கு முனைகள், விளிம்புகள், எடைகள் எதைக் குறிக்கின்றன, எந்தப் படிமுறை கேள்விக்கு விடை தரும்?",
  "t4.friends":"சமூக ஊடகச் செயலிகள் யார் யாரைப் பின்தொடர்கிறார்கள் என்பதை அடுத்துள்ளமைப் பட்டியல்களாகச் சேமிக்கின்றன: ஒவ்வொருவரும் கோடிக்கணக்கானவர்களில் சிலருடனே இணைந்துள்ளனர்.",
  "t4.metro":"பயணத் திட்டச் செயலிகள் இரு மெட்ரோ நிலையங்களுக்கு இடையே குறைந்த நிறுத்தங்களை எண்ண அகலம்-முதல் தேடலைப் பயன்படுத்துகின்றன.",
  "t4.maze":"ரோபோக்களும் விளையாட்டுக் கதாபாத்திரங்களும் ஆழம்-முதல் தேடலால் புதிர்வழிகளை ஆராய்ந்து, முட்டுச்சந்தில் திரும்புகின்றன.",
  "t4.post":"அஞ்சல்காரர்கள், பனி அகற்றும் வண்டிகள், சாலைக் கோடு வரைபவர்கள் ஒவ்வொரு தெருவையும் கடக்க வேண்டும்: வழி ஆய்வு மீள்செலவைக் குறைக்கிறது.",
  "t4.cable":"மின்சாரம், நீர், இணைய நிறுவனங்கள் சிறும விரிவு மரங்களால் குறைந்த கம்பிவடத்தில் ஊர்களை இணைக்கின்றன.",
  "t4.delivery":"வரைபடச் செயலிகளும் விநியோக நிறுவனங்களும் குறுகிய அல்லது விரைவான வழிக்கு டைக்ஸ்ட்ரா வகைப் படிமுறைகளைப் பயன்படுத்துகின்றன.",
  "t4.tour":"விற்பனைப் பிரதிநிதிகள், பள்ளிப் பேருந்துகள், துளையிடும் இயந்திரங்கள் பயண விற்பனையாளர் சிக்கலை எதிர்கொள்கின்றன: எல்லைகள் திட்டம் எவ்வளவு நல்லது எனக் காட்டுகின்றன.",
  "t4.build":"திட்ட மேலாளர்கள் எந்தப் பணிகள் தாமதமாகக் கூடாது என நெருக்கடிப் பாதையால் அறிகின்றனர்.",
  "q1.adj":"பலகையில்: {S} இன் அடுத்துள்ளமைப் பட்டியலை எழுதி, படிகளின் கூடுதல் விளிம்புகளின் எண்ணிக்கையின் இருமடங்கு எனச் சரிபார்க்க.",
  "q1.bfs":"பலகையில்: {S} இலிருந்து அகலம்-முதல் தேடல் முனைகளை எந்த வரிசையில் சந்திக்கிறது (அண்டைகள் அகர வரிசையில்)?",
  "q1.dfs":"பலகையில்: {S} இலிருந்து ஆழம்-முதல் தேடல் முனைகளை எந்த வரிசையில் சந்திக்கிறது (அண்டைகள் அகர வரிசையில்)?",
  "q1.eul":"பலகையில்: CF = {w} உடன் ஒவ்வொரு விளிம்பிலும் சென்று தொடக்கத்துக்குத் திரும்பும் மிகக் குறுகிய வழியைக் காண்க.",
  "q1.kru":"பலகையில்: CF = {w} உடன் க்ருஸ்கல் படிமுறையால் சிறும விரிவு மரத்தையும் அதன் எடையையும் காண்க.",
  "q1.prim":"பலகையில்: CF = {w} உடன் {S} இலிருந்து ப்ரிம் படிமுறையால் சிறும விரிவு மரத்தைக் காண்க.",
  "q1.dij":"பலகையில்: CF = {w} உடன் {S} இலிருந்து டைக்ஸ்ட்ரா படிமுறையால் {T} க்கு மிகக் குறுகிய தூரத்தைக் காண்க.",
  "q1.tsp":"பலகையில்: CF = {w} உடன் பயண விற்பனையாளர் சுற்றுக்கு மேல் எல்லை ({S} இலிருந்து அருகிலுள்ள அண்டை), கீழ் எல்லை ({S} ஐ நீக்கி) காண்க.",
  "q1.cpa":"பலகையில்: செயல்பாடு E இன் காலம் {w}. முந்தைய, பிந்தைய நிகழ்வு நேரங்கள், திட்ட நேரம், நெருக்கடிச் செயல்பாடுகளைக் காண்க.",
  "q1.flow":"பலகையில்: கொள்ளளவுகள் வில்களிலுள்ள எண்கள் (E = {w}). 1 இலிருந்து 6 க்கு உச்ச ஓட்டத்தையும் ஒரு சிறும வெட்டையும் காண்க.",
  "q2":"ஒரு வரைபடத்தில் {e} விளிம்புகள். அதன் முனைகளின் படிகளின் கூடுதல் என்ன?",
  "q3":"S–B = {a}, S–C = {b}, B–T = {c}, B–C = {d}, C–T = {e}. டைக்ஸ்ட்ரா படிமுறையால் S இலிருந்து T க்கு மிகக் குறுகிய தூரத்தைக் காண்க.",
  "q4":"ஒரு வலையமைப்பின் மொத்த எடை {t}; ஒற்றை முனைகள் A, B, C, D, மிகக் குறுகிய தூரங்கள் AB = {ab}, CD = {cd}, AC = {ac}, BD = {bd}, AD = {ad}, BC = {bc}. மிகக் குறுகிய வழி ஆய்வு நீளத்தைக் காண்க.",
  "q5":"செயல்பாடுகள்: P ({x} நாள்) பின் R ({z} நாள்); Q ({y} நாள்) பின் S ({u} நாள்); இரு சங்கிலிகளும் ஒரே நேரத்தில் தொடங்கும். குறைந்தபட்சத் திட்ட நேரம் என்ன?",
  "s.bfs":"மேலே செல்லும் முன் ஒரு முனையின் எல்லா அண்டைகளையும் சந்திக்க (வரிசை)","s.dfs":"சந்திக்காத முதல் அண்டைக்குச் செல், முட்டுச்சந்தில் திரும்பு (அடுக்கு)"
 },
 kn:{
   "sw.net8":"<b>ಜಾಲ</b> ಎಂದರೆ ಬಾಣಗಳಿಂದ ಜೋಡಿಸಿದ ಚುಕ್ಕೆಗಳು. ಇಲ್ಲಿ ಪ್ರತಿ ಬಾಣ (A ಯಿಂದ G) ಒಂದು ಕೆಲಸ, ಅದರ ಸಂಖ್ಯೆ ಅದಕ್ಕೆ ಎಷ್ಟು ದಿನ ಬೇಕು ಎಂಬುದು.","sw.net9":"<b>ಜಾಲ</b> ಎಂದರೆ ಬಾಣಗಳಿಂದ ಜೋಡಿಸಿದ ಚುಕ್ಕೆಗಳು. ಇಲ್ಲಿ ಪ್ರತಿ ಬಾಣ (A ಯಿಂದ G) ಒಂದು ಪೈಪ್, ಅದರ ಸಂಖ್ಯೆ ಅದು ಎಷ್ಟು ಸಾಗಿಸಬಲ್ಲದು ಎಂಬುದು.","sw.graph":"<b>ನಕ್ಷೆ</b> ಎಂದರೆ ಗೆರೆಗಳಿಂದ (ಅಂಚುಗಳು) ಜೋಡಿಸಿದ ಚುಕ್ಕೆಗಳು (ಶೃಂಗಗಳು, ಇಲ್ಲಿ A ಯಿಂದ G). ಪ್ರತಿ ಗೆರೆ ಒಂದು ಸಂಖ್ಯೆಯನ್ನು (ಅದರ ತೂಕ) ಹೊರಬಹುದು: ದೂರ, ವೆಚ್ಚ ಅಥವಾ ಸಮಯ.","sw.m0a":"ಸ್ನೇಹಿತರು A ಯಿಂದ G: ಒಂದು ಗೆರೆ ಎಂದರೆ ಇಬ್ಬರು ಸ್ನೇಹಿತರು. 0 ಮತ್ತು 1 ಗಳ ಕೋಷ್ಟಕ (ಸಾಮೀಪ್ಯ ಮಾತೃಕೆ) ಯಾರಿಗೆ ಯಾರು ಗೊತ್ತು ಎಂದು ಇಟ್ಟುಕೊಳ್ಳುತ್ತದೆ.","sw.m0b":"ಗೆರೆಗಳು {E}, ಪ್ರತಿಯೊಂದೂ 2 ಜನರನ್ನು ಮುಟ್ಟುತ್ತದೆ, ಆದ್ದರಿಂದ ಸ್ನೇಹಿತರ ಎಣಿಕೆಗಳ ಮೊತ್ತ 2 × {E} = {E2}. {S} ಗೆ ಸ್ನೇಹಿತರು <b>{d}</b>.","sw.m0b1":"ಗೆರೆಗಳು {E}, ಪ್ರತಿಯೊಂದೂ 2 ಜನರನ್ನು ಮುಟ್ಟುತ್ತದೆ, ಆದ್ದರಿಂದ ಸ್ನೇಹಿತರ ಎಣಿಕೆಗಳ ಮೊತ್ತ 2 × {E} = {E2}. {S} ಗೆ ಸ್ನೇಹಿತರು <b>{d}</b>.","sw.m0c":"ಪ್ರಯತ್ನಿಸು: ಆರಂಭದ ಶೃಂಗವನ್ನು ಬದಲಿಸಿ, ಅದರ ಸ್ನೇಹಿತರ ಸಂಖ್ಯೆ ಓದು.","sw.m1a":"ಒಂದು ಮೆಟ್ರೋ ನಕ್ಷೆ. ನಿಲ್ದಾಣ {S} ನಿಂದ ಆರಂಭಿಸಿ, ಹತ್ತಿರದವು ಮೊದಲು ಎಂದು ಎಲ್ಲ ನಿಲ್ದಾಣಗಳಿಗೆ ಹೋಗು (ಅಗಲ-ಮೊದಲ ಹುಡುಕಾಟ), ನೀರಿನಲ್ಲಿ ಅಲೆಗಳಂತೆ.","sw.order":"ಕ್ರಮ: <b>{o}</b>.","sw.m1c":"ಪ್ರಯತ್ನಿಸು: ಆರಂಭದ ನಿಲ್ದಾಣ ಬದಲಿಸಿ, ಅಲೆಗಳ ಕ್ರಮ ಬದಲಾಗುವುದನ್ನು ನೋಡು.","sw.m2a":"{S} ನಿಂದ ಜಟಿಲ ದಾರಿಯನ್ನು ಅನ್ವೇಷಿಸುವುದು: ಒಂದು ದಾರಿಯಲ್ಲಿ ಸಾಧ್ಯವಾದಷ್ಟು ಆಳಕ್ಕೆ ಹೋಗು, ನಂತರ ಹಿಂದಿರುಗಿ ಮುಂದಿನದನ್ನು ಪ್ರಯತ್ನಿಸು (ಆಳ-ಮೊದಲ ಹುಡುಕಾಟ).","sw.m2c":"ಪ್ರಯತ್ನಿಸು: ಆರಂಭ ಬದಲಿಸಿ, ಮೆಟ್ರೋ (ಅಗಲ-ಮೊದಲ) ಕ್ರಮದೊಂದಿಗೆ ಹೋಲಿಸು.","sw.m3a":"ಒಬ್ಬ ಅಂಚೆಯವನು ಪ್ರತಿ ಬೀದಿಯಲ್ಲಿ ನಡೆದು ಹಿಂದಿರುಗಬೇಕು. ಬೀದಿಗಳ ಒಟ್ಟು {tot}.","sw.m3odd":"ಬೆಸ ಸಂಖ್ಯೆಯ ಬೀದಿಗಳಿರುವ ಮೂಲೆಗಳು ({odd}) ಕೆಲವು ಬೀದಿಗಳಲ್ಲಿ ಎರಡು ಬಾರಿ ನಡೆಯುವಂತೆ ಮಾಡುತ್ತವೆ: ಹೆಚ್ಚುವರಿ {x}. ಅತಿ ಚಿಕ್ಕ ಸುತ್ತು: <b>{route}</b>.","sw.m3even":"ಪ್ರತಿ ಮೂಲೆಯಲ್ಲಿ ಬೀದಿಗಳ ಸಂಖ್ಯೆ ಸಮ, ಆದ್ದರಿಂದ ಯಾವ ಬೀದಿಯೂ ಪುನರಾವರ್ತನೆಯಾಗುವುದಿಲ್ಲ: <b>{route}</b>.","sw.m3c":"ಪ್ರಯತ್ನಿಸು: ಬೀದಿ CF ನ ತೂಕ w ಬದಲಿಸಿ, ಮಾರ್ಗದ ಉದ್ದ ಬದಲಾಗುವುದನ್ನು ನೋಡು.","sw.m4a":"ಎಲ್ಲ 7 ಹಳ್ಳಿಗಳನ್ನು ಸಾಧ್ಯವಾದಷ್ಟು ಅಗ್ಗವಾಗಿ ಕೇಬಲ್‌ನಿಂದ ಜೋಡಿಸು (ಕನಿಷ್ಠ ವ್ಯಾಪಕ ವೃಕ್ಷ). ಕ್ರುಸ್ಕಲ್ ನಿಯಮ: ಕುಣಿಕೆ ಮಾಡದ ಅತಿ ಅಗ್ಗದ ಗೆರೆಯನ್ನು ಸೇರಿಸು.","sw.m4b":"ಆರಿಸಿದ ಗೆರೆಗಳು: {l}. ಒಟ್ಟು: <b>{w}</b>.","sw.m4c":"ಪ್ರಯತ್ನಿಸು: ಗೆರೆ CF ಅನ್ನು ಅಗ್ಗ ಮಾಡಿ, ಅದು ವೃಕ್ಷಕ್ಕೆ ಸೇರುತ್ತದೆಯೇ ನೋಡು.","sw.m5a":"ಪ್ರಿಮ್ ನಿಯಮ {S} ನಿಂದ ಅತಿ ಅಗ್ಗದ ಜಾಲವನ್ನು ಬೆಳೆಸುತ್ತದೆ: ಯಾವಾಗಲೂ ಹೊಸ ಹಳ್ಳಿಗೆ ಹೋಗುವ ಅತಿ ಅಗ್ಗದ ಗೆರೆಯನ್ನು ಸೇರಿಸು.","sw.m5b":"ಗೆರೆಗಳು: {l}. ಒಟ್ಟು: <b>{w}</b>.","sw.m5c":"ಪ್ರಯತ್ನಿಸು: ಆರಂಭ ಬದಲಿಸು; ಒಟ್ಟು ಹಾಗೆಯೇ ಇರುತ್ತದೆ.","sw.m6a":"ಒಂದು ಡೆಲಿವರಿ ವ್ಯಾನ್ {S} ನಿಂದ {T} ವರೆಗೆ ಅತಿ ಚಿಕ್ಕ ಮಾರ್ಗ ಹುಡುಕುತ್ತದೆ. ಡೈಕ್‌ಸ್ಟ್ರಾ ನಿಯಮ: ನಿರ್ಧರಿಸದವುಗಳಲ್ಲಿ ಅತಿ ಹತ್ತಿರದ ಸ್ಥಳವನ್ನು ನಿರ್ಧರಿಸುತ್ತಾ ಹೋಗು.","sw.m6b":"ಅತಿ ಕಡಿಮೆ ದೂರ: <b>{d}</b>, ಈ ದಾರಿಯಲ್ಲಿ: {p}.","sw.m6c":"ಪ್ರಯತ್ನಿಸು: w (ಗೆರೆ CF) ಬದಲಿಸಿ, ಮಾರ್ಗ ಬದಲಾಗುತ್ತದೆಯೇ ನೋಡು.","sw.m7a":"ಒಬ್ಬ ಪ್ರವಾಸಿ ಪ್ರತಿ ಊರಿಗೆ ಒಮ್ಮೆ ಹೋಗಿ {S} ಗೆ ಹಿಂದಿರುಗುತ್ತಾನೆ. ಪ್ರತಿ ಪ್ರವಾಸವನ್ನೂ ಪರೀಕ್ಷಿಸುವುದು ತುಂಬಾ ನಿಧಾನ, ಆದ್ದರಿಂದ ಮಿತಿಗಳನ್ನು ಹುಡುಕುತ್ತೇವೆ.","sw.m7b":"ಹತ್ತಿರದ ಊರು ಮೊದಲು ಪ್ರವಾಸ: {ub} (ಮೇಲಿನ ಮಿತಿ). ಅತ್ಯುತ್ತಮ ಪ್ರವಾಸ ಕನಿಷ್ಠ {lb} (ಕೆಳಗಿನ ಮಿತಿ). ಆದ್ದರಿಂದ ಅತ್ಯುತ್ತಮವಾದದ್ದು <b>{lb} ಮತ್ತು {ub}</b> ನಡುವೆ ಇದೆ.","sw.m7c":"ಪ್ರಯತ್ನಿಸು: ಆರಂಭದ ಊರು ಬದಲಿಸಿ, ಮಿತಿಗಳನ್ನು ಹೋಲಿಸು.","sw.m8a":"ಮನೆ ಕಟ್ಟುವುದು: ಕೆಲವು ಕೆಲಸಗಳು ಇತರವು ಮುಗಿಯುವವರೆಗೆ ಕಾಯಬೇಕು.","sw.m8b":"ಕ್ರಮವಾಗಿ ನಡೆಯಬೇಕಾದ ಕೆಲಸಗಳ ಅತಿ ಉದ್ದದ ಸರಪಳಿ (<b>ನಿರ್ಣಾಯಕ ಮಾರ್ಗ</b>: {c}) ಅತಿ ಬೇಗ ಮುಗಿಯುವ ಸಮಯವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ: <b>{d} ದಿನಗಳು</b>. ಇತರ ಕೆಲಸಗಳಿಗೆ ಹೆಚ್ಚುವರಿ ಸಮಯ ಇದೆ.","sw.m8c":"ಪ್ರಯತ್ನಿಸು: ಕೆಲಸ E ಯ ಅವಧಿ (w) ಬದಲಿಸಿ, ನಿರ್ಣಾಯಕ ಮಾರ್ಗ ಬದಲಾಗುತ್ತದೆಯೇ ನೋಡು.","sw.m9a":"ನೀರು ಆರಂಭದಿಂದ ಕೊನೆಯವರೆಗೆ ಪೈಪ್‌ಗಳ ಮೂಲಕ ಹರಿಯುತ್ತದೆ; ಪ್ರತಿ ಪೈಪ್‌ಗೆ ಒಂದು ಮಿತಿ ಇದೆ.","sw.m9b":"ಸಾಧ್ಯವಾದ ಗರಿಷ್ಠ ಹರಿವು: <b>{f}</b>. ಎಲ್ಲವನ್ನೂ ತಡೆಯುವ ಪೈಪ್‌ಗಳ ಅತಿ ಚಿಕ್ಕ ಒಟ್ಟು \"ಕತ್ತರಿಕೆ\" ({c}) ಗೆ ಇದು ಸಮ.","sw.m9c":"ಪ್ರಯತ್ನಿಸು: ಪೈಪ್ E ಯ ಮಿತಿ ಬದಲಿಸಿ, ಗರಿಷ್ಠ ಹರಿವು ನೋಡು.",
  "name":"ನಕ್ಷೆಗಳು ಮತ್ತು ಜಾಲಗಳು: ಸಂಚಾರ, ಕನಿಷ್ಠ ಮಾರ್ಗ, ವೃಕ್ಷಗಳು, ನಿರ್ಣಾಯಕ ಮಾರ್ಗ",
  "fsub":"ತೂಕವುಳ್ಳ ಅಂಚುಗಳಿಂದ ಜೋಡಿಸಿದ ಶೃಂಗಗಳು; ಕ್ರಮವಿಧಿಗಳು ಅನುಕ್ರಮ, ಅಗ್ಗದ ವೃಕ್ಷ, ಕನಿಷ್ಠ ದಾರಿ, ಯೋಜನಾ ಸಮಯ ಕಂಡುಹಿಡಿಯುತ್ತವೆ",
  "idea":"ನಕ್ಷೆ ಎಂದರೆ ಅಂಚುಗಳಿಂದ ಜೋಡಿಸಿದ ಶೃಂಗಗಳ ಗಣ; ಜಾಲ ಪ್ರತಿ ಅಂಚಿಗೆ ತೂಕ (ದೂರ, ವೆಚ್ಚ, ಸಮಯ) ಕೊಡುತ್ತದೆ. ಅದನ್ನು ಪಕ್ಕದ ಮಾತೃಕೆ ಅಥವಾ ಪಕ್ಕದ ಪಟ್ಟಿಗಳಾಗಿ ಇಡಬಹುದು. ಅಗಲ-ಮೊದಲ, ಆಳ-ಮೊದಲ ಹುಡುಕಾಟಗಳು ಪ್ರತಿ ಶೃಂಗಕ್ಕೆ ಭೇಟಿ ಕೊಡುತ್ತವೆ; ಕ್ರುಸ್ಕಲ್, ಪ್ರಿಮ್ ಕನಿಷ್ಠ ವ್ಯಾಪಕ ವೃಕ್ಷ ನಿರ್ಮಿಸುತ್ತವೆ; ಡೈಕ್‌ಸ್ಟ್ರಾ ಕನಿಷ್ಠ ಮಾರ್ಗ ಕಂಡುಹಿಡಿಯುತ್ತದೆ; ಮಾರ್ಗ ಪರಿಶೀಲನೆ ಎಲ್ಲ ಅಂಚುಗಳಲ್ಲಿ ಸಾಗಲು ಅಗ್ಗದ ಅಂಚುಗಳನ್ನು ಪುನರಾವರ್ತಿಸುತ್ತದೆ; ಪ್ರಯಾಣಿಕ ಮಾರಾಟಗಾರ ಸಮಸ್ಯೆಗೆ ಮೇಲಿನ, ಕೆಳಗಿನ ಮಿತಿಗಳು; ನಿರ್ಣಾಯಕ ಮಾರ್ಗ, ಗರಿಷ್ಠ ಹರಿವು ಯೋಜನೆ ಮತ್ತು ಸಾಮರ್ಥ್ಯಗಳನ್ನು ಯೋಜಿಸುತ್ತವೆ.",
  "p.md":"ಕ್ರಮವಿಧಿ","p.s":"ಆರಂಭ ಶೃಂಗ (1 = A … 7 = G)","p.w":"ಅಂಚು CF ತೂಕ (ಅಥವಾ E ಅವಧಿ)",
  "ex.friends":"👥 ಸ್ನೇಹಿತರ ಜಾಲ (ಪಕ್ಕದ ಮಾತೃಕೆ, ಪಟ್ಟಿಗಳು)","ex.metro":"🚇 ಮೆಟ್ರೋ ನಕ್ಷೆಯಲ್ಲಿ ಕಡಿಮೆ ನಿಲ್ದಾಣಗಳು (ಅಗಲ-ಮೊದಲ)","ex.maze":"🧭 ಜಟಿಲ ಮಾರ್ಗ ಅನ್ವೇಷಣೆ (ಆಳ-ಮೊದಲ)","ex.post":"📮 ಅಂಚೆಯವನ ಸುತ್ತು (ಮಾರ್ಗ ಪರಿಶೀಲನೆ)","ex.cable":"🔌 ಹಳ್ಳಿಗಳ ನಡುವೆ ಕೇಬಲ್ (ಕ್ರುಸ್ಕಲ್)","ex.delivery":"🚚 ಕನಿಷ್ಠ ವಿತರಣಾ ಮಾರ್ಗ (ಡೈಕ್‌ಸ್ಟ್ರಾ)","ex.tour":"🧳 ಮಾರಾಟ ಪ್ರವಾಸ (ಪ್ರಯಾಣಿಕ ಮಾರಾಟಗಾರ ಮಿತಿಗಳು)","ex.build":"🏗️ ಕಟ್ಟಡ ಯೋಜನೆ (ನಿರ್ಣಾಯಕ ಮಾರ್ಗ)",
  "v.order":"ಭೇಟಿ ಕ್ರಮ","v.odd":"ಬೆಸ ಶೃಂಗಗಳು","v.tot":"ಒಟ್ಟು ತೂಕ","v.rep":"ಪುನರಾವರ್ತಿತ","v.route":"ಮಾರ್ಗದ ಉದ್ದ","v.mst":"ವೃಕ್ಷದ ತೂಕ","v.edges":"ಆಯ್ದ ಅಂಚುಗಳು","v.path":"ಮಾರ್ಗ","v.ub":"ಮೇಲಿನ ಮಿತಿ","v.lb":"ಕೆಳಗಿನ ಮಿತಿ","v.nn":"ಹತ್ತಿರದ ನೆರೆ","v.dur":"ಯೋಜನಾ ಸಮಯ","v.crit":"ನಿರ್ಣಾಯಕ ಚಟುವಟಿಕೆಗಳು","v.float":"ತೇಲು ಸಮಯಗಳು","v.flow":"ಗರಿಷ್ಠ ಹರಿವು","v.cut":"ಕನಿಷ್ಠ ಕಡಿತ",
  "c.m.adj":"ಪಕ್ಕದ ಮಾತೃಕೆ","c.m.bfs":"ಅಗಲ-ಮೊದಲ ಹುಡುಕಾಟ","c.m.dfs":"ಆಳ-ಮೊದಲ ಹುಡುಕಾಟ","c.m.eul":"ಆಯ್ಲರ್, ಮಾರ್ಗ ಪರಿಶೀಲನೆ","c.m.kru":"ಕ್ರುಸ್ಕಲ್ ಕ್ರಮವಿಧಿ","c.m.prim":"ಪ್ರಿಮ್ ಕ್ರಮವಿಧಿ","c.m.dij":"ಡೈಕ್‌ಸ್ಟ್ರಾ ಕ್ರಮವಿಧಿ","c.m.tsp":"ಪ್ರಯಾಣಿಕ ಮಾರಾಟಗಾರ","c.m.cpa":"ನಿರ್ಣಾಯಕ ಮಾರ್ಗ ವಿಶ್ಲೇಷಣೆ","c.m.flow":"ಗರಿಷ್ಠ ಹರಿವು, ಕನಿಷ್ಠ ಕಡಿತ",
  "c.queue":"ಸಾಲು","c.stack":"ಅಡುಕು","c.del":"ತೆಗೆ","c.el":"ಚಟುವಟಿಕೆ: ಇಂದ → ಗೆ, ಸಮಯ, ತೇಲು","c.fl":"ತೇಲು","c.crit":"ನಿರ್ಣಾಯಕ ಮಾರ್ಗ","c.maxf":"ಗರಿಷ್ಠ ಹರಿವು","c.cut":"ಕನಿಷ್ಠ ಕಡಿತ",
  "t1.adj":"7 ಶೃಂಗಗಳು, {E} ಅಂಚುಗಳು: ಡಿಗ್ರಿಗಳ ಮೊತ್ತ 2 × {E}, ಏಕೆಂದರೆ ಪ್ರತಿ ಅಂಚಿಗೆ ಎರಡು ತುದಿಗಳು. ಶೃಂಗ {S} ನ ಡಿಗ್ರಿ {deg}.",
  "t2.adj":"ದಿಕ್ಕಿಲ್ಲದ ನಕ್ಷೆಯ ಪಕ್ಕದ ಮಾತೃಕೆ ಸಮಮಿತ; ಜೋಡಣೆಗಳು ಕಡಿಮೆ ಇದ್ದಾಗ (ವಿರಳ ನಕ್ಷೆ) ಪಟ್ಟಿಗಳು ಸ್ಥಳ ಉಳಿಸುತ್ತವೆ. Aⁿ ನ (i, j) ಘಟಕ i ಯಿಂದ j ಗೆ ಉದ್ದ n ಇರುವ ನಡಿಗೆಗಳ ಸಂಖ್ಯೆ ಎಣಿಸುತ್ತದೆ.",
  "t1.bfs":"{S} ಯಿಂದ ಅಗಲ-ಮೊದಲ: {bfs}. ಇದು ಸಾಲು ಬಳಸಿ ಮಟ್ಟವಾರು ಹೋಗುತ್ತದೆ; ಆದ್ದರಿಂದ ಪ್ರತಿ ಶೃಂಗಕ್ಕೆ ಕಡಿಮೆ ಅಂಚುಗಳನ್ನು ಕಂಡುಹಿಡಿಯುತ್ತದೆ.",
  "t2.bfs":"ಪ್ರತಿ ಅಂಚನ್ನು ಸಮಾನವಾಗಿ ಎಣಿಸಿದಾಗ ‘ಕಡಿಮೆ ನಿಲ್ದಾಣ’ ಅಥವಾ ‘ಕಡಿಮೆ ಕ್ಲಿಕ್’ ಪ್ರಶ್ನೆಗಳಿಗೆ ಅಗಲ-ಮೊದಲ ಹುಡುಕಾಟ ಸೂಕ್ತ.",
  "t1.dfs":"{S} ಯಿಂದ ಆಳ-ಮೊದಲ: {dfs}. ಅಡುಕು ಬಳಸಿ ಸಾಧ್ಯವಾದಷ್ಟು ಆಳಕ್ಕೆ ಹೋಗಿ ನಂತರ ಹಿಂದಿರುಗುತ್ತದೆ.",
  "t2.dfs":"ಜಟಿಲ ಮಾರ್ಗ ಅನ್ವೇಷಿಸಲು, ಜೋಡಿತ ಭಾಗ ಕಂಡುಹಿಡಿಯಲು, ಚಕ್ರ ಪತ್ತೆಗೆ ಆಳ-ಮೊದಲ ಹುಡುಕಾಟ ಬಳಸುತ್ತಾರೆ. ಎರಡೂ ಹುಡುಕಾಟಗಳು ತೂಕ ನೋಡುವುದಿಲ್ಲ.",
  "t1.eul":"ಬೆಸ ಶೃಂಗಗಳು: {odd}. ಕನಿಷ್ಠ ಜೋಡಿ {pairs} ಪುನರಾವರ್ತಿಸಿದರೆ {ex} ಸೇರುತ್ತದೆ; ಆದ್ದರಿಂದ ಮಾರ್ಗ {tot} + {ex} = {route}.",
  "t2.eul":"ಎಲ್ಲ ಡಿಗ್ರಿಗಳು ಸಮವಾದರೆ ನಕ್ಷೆ ಆಯ್ಲರ್ ನಕ್ಷೆ (ಮುಚ್ಚಿದ ದಾರಿ ಪ್ರತಿ ಅಂಚನ್ನು ಒಮ್ಮೆ ಬಳಸುತ್ತದೆ); ನಿಖರವಾಗಿ ಎರಡು ಬೆಸ ಶೃಂಗಗಳಿದ್ದರೆ ಅರೆ-ಆಯ್ಲರ್. ಛೇದನವಿಲ್ಲದೆ ಎಳೆದರೆ V − E + F = 2 (ಸಮತಲೀಯ).",
  "t1.kru":"ಕ್ರುಸ್ಕಲ್ ಅಗ್ಗದ ಅಂಚಿನಿಂದ ಸೇರಿಸುತ್ತಾ ಚಕ್ರ ಮಾಡುವವನ್ನು ಬಿಡುತ್ತದೆ: ಕನಿಷ್ಠ ವ್ಯಾಪಕ ವೃಕ್ಷದ ತೂಕ {mst}.",
  "t2.kru":"7 ಶೃಂಗಗಳ ವ್ಯಾಪಕ ವೃಕ್ಷಕ್ಕೆ ಯಾವಾಗಲೂ 6 ಅಂಚುಗಳು. ಅಂಚು CF = {w} ಅನ್ನು ಅಗ್ಗ ಅಥವಾ ದುಬಾರಿ ಮಾಡಿದರೆ ಆಯ್ಕೆ ಬದಲಾಗಬಹುದು.",
  "t1.prim":"ಪ್ರಿಮ್ {S} ಯಿಂದ ಒಂದೇ ವೃಕ್ಷ ಬೆಳೆಸುತ್ತದೆ, ಪ್ರತಿ ಬಾರಿ ಹೊಸ ಶೃಂಗಕ್ಕೆ ಅಗ್ಗದ ಅಂಚು ಸೇರಿಸುತ್ತದೆ: ಒಟ್ಟು {pm}, ಕ್ರುಸ್ಕಲ್‌ನಷ್ಟೇ.",
  "t2.prim":"ಪ್ರಿಮ್ ದೂರದ ಕೋಷ್ಟಕದೊಂದಿಗೆ (ಮಾತೃಕೆ ರೂಪ) ಚೆನ್ನಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ; ಕ್ರುಸ್ಕಲ್‌ಗೆ ಮೊದಲು ಅಂಚುಗಳನ್ನು ಕ್ರಮಗೊಳಿಸಬೇಕು.",
  "t1.dij":"{S} ಯಿಂದ ಡೈಕ್‌ಸ್ಟ್ರಾ: {T} ಗೆ ಕನಿಷ್ಠ ದೂರ {d}, ಮಾರ್ಗ {path}.",
  "t2.dij":"ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಚಿಕ್ಕ ತಾತ್ಕಾಲಿಕ ಗುರುತು ಶಾಶ್ವತವಾಗಿ, ಅದರ ನೆರೆಗಳನ್ನು ನವೀಕರಿಸಲಾಗುತ್ತದೆ. ತೂಕಗಳು ಋಣೇತರ ಇರಬೇಕು.",
  "t1.tsp":"{S} ಯಿಂದ ಹತ್ತಿರದ ನೆರೆ ವಿಧಾನ {ub} ಪ್ರವಾಸ ಕೊಡುತ್ತದೆ (ಮೇಲಿನ ಮಿತಿ). {S} ತೆಗೆದು: ವೃಕ್ಷ + ಎರಡು ಚಿಕ್ಕ ಅಂಚುಗಳು = {lb} (ಕೆಳಗಿನ ಮಿತಿ).",
  "t2.tsp":"ಉತ್ತಮ ಪ್ರವಾಸ T ಗೆ {lb} ≤ T ≤ {ub}. ಎಲ್ಲ ಪ್ರವಾಸ ಪ್ರಯತ್ನಿಸುವುದು n! ನಂತೆ ಬೆಳೆಯುವುದರಿಂದ ಮಿತಿಗಳನ್ನು ಬಳಸುತ್ತಾರೆ. ಪ್ರತಿ ಶೃಂಗಕ್ಕೆ ನಿಖರವಾಗಿ ಒಮ್ಮೆ ಭೇಟಿ ನೀಡುವ ಪ್ರವಾಸ ಹ್ಯಾಮಿಲ್ಟನ್ ಚಕ್ರ.",
  "t1.cpa":"ಮುಂದಿನ ಹಾದಿ (ಮುಂಚಿನ ಸಮಯ), ಹಿಂದಿನ ಹಾದಿ (ತಡ ಸಮಯ) ಯೋಜನಾ ಸಮಯ {dur} ಕೊಡುತ್ತವೆ; ನಿರ್ಣಾಯಕ ಚಟುವಟಿಕೆಗಳು {crit}.",
  "t2.cpa":"ತೇಲು = ತಡ ಮುಕ್ತಾಯ − ಮುಂಚಿನ ಆರಂಭ − ಅವಧಿ. ನಿರ್ಣಾಯಕ ಚಟುವಟಿಕೆಗಳ ತೇಲು ಸೊನ್ನೆ: ಅವುಗಳ ವಿಳಂಬ ಇಡೀ ಯೋಜನೆಯ ವಿಳಂಬ.",
  "t1.flow":"1 ರಿಂದ 6 ಕ್ಕೆ ಗರಿಷ್ಠ ಹರಿವು {flow}, ಕನಿಷ್ಠ ಕಡಿತ ({cut}) ಸಾಮರ್ಥ್ಯವೂ ಅಷ್ಟೇ.",
  "t2.flow":"ಗರಿಷ್ಠ ಹರಿವು-ಕನಿಷ್ಠ ಕಡಿತ ಪ್ರಮೇಯ: ಯಾವ ಹರಿವೂ ಯಾವುದೇ ಕಡಿತದ ಸಾಮರ್ಥ್ಯ ಮೀರದು, ಉತ್ತಮ ಹರಿವು ಅತಿ ಚಿಕ್ಕ ಕಡಿತಕ್ಕೆ ಸಮ.",
  "t3":"ಕೇಳಿ: ಇಲ್ಲಿ ಶೃಂಗ, ಅಂಚು, ತೂಕ ಏನನ್ನು ಸೂಚಿಸುತ್ತವೆ, ಯಾವ ಕ್ರಮವಿಧಿ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರ ಕೊಡುತ್ತದೆ?",
  "t4.friends":"ಸಾಮಾಜಿಕ ಮಾಧ್ಯಮ ಆ್ಯಪ್‌ಗಳು ಯಾರು ಯಾರನ್ನು ಅನುಸರಿಸುತ್ತಾರೆ ಎಂಬುದನ್ನು ಪಕ್ಕದ ಪಟ್ಟಿಗಳಾಗಿ ಇಡುತ್ತವೆ: ಪ್ರತಿಯೊಬ್ಬರೂ ಕೋಟ್ಯಂತರರಲ್ಲಿ ಕೆಲವರಿಗೆ ಮಾತ್ರ ಜೋಡಿತ.",
  "t4.metro":"ಪ್ರಯಾಣ ಯೋಜನಾ ಆ್ಯಪ್‌ಗಳು ಎರಡು ಮೆಟ್ರೋ ನಿಲ್ದಾಣಗಳ ನಡುವೆ ಕಡಿಮೆ ನಿಲ್ದಾಣ ಎಣಿಸಲು ಅಗಲ-ಮೊದಲ ಹುಡುಕಾಟ ಬಳಸುತ್ತವೆ.",
  "t4.maze":"ರೋಬೋಟ್‌ಗಳು, ಆಟದ ಪಾತ್ರಗಳು ಆಳ-ಮೊದಲ ಹುಡುಕಾಟದಿಂದ ಜಟಿಲ ಮಾರ್ಗ ಅನ್ವೇಷಿಸಿ, ಮುಚ್ಚಿದ ದಾರಿಯಲ್ಲಿ ಹಿಂದಿರುಗುತ್ತವೆ.",
  "t4.post":"ಅಂಚೆಯವರು, ಹಿಮ ತೆಗೆಯುವ ವಾಹನಗಳು, ರಸ್ತೆ ಗೆರೆ ಬಿಡಿಸುವವರು ಪ್ರತಿ ಬೀದಿಯನ್ನೂ ಕ್ರಮಿಸಬೇಕು: ಮಾರ್ಗ ಪರಿಶೀಲನೆ ಪುನರಾವರ್ತನೆ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.",
  "t4.cable":"ವಿದ್ಯುತ್, ನೀರು, ಅಂತರ್ಜಾಲ ಸಂಸ್ಥೆಗಳು ಕನಿಷ್ಠ ವ್ಯಾಪಕ ವೃಕ್ಷಗಳಿಂದ ಅತಿ ಕಡಿಮೆ ಕೇಬಲ್‌ನಲ್ಲಿ ಪಟ್ಟಣಗಳನ್ನು ಜೋಡಿಸುತ್ತವೆ.",
  "t4.delivery":"ನಕ್ಷೆ ಆ್ಯಪ್‌ಗಳು, ವಿತರಣಾ ಸಂಸ್ಥೆಗಳು ಕನಿಷ್ಠ ಅಥವಾ ವೇಗದ ಮಾರ್ಗಕ್ಕೆ ಡೈಕ್‌ಸ್ಟ್ರಾ ಮಾದರಿ ಕ್ರಮವಿಧಿಗಳನ್ನು ಬಳಸುತ್ತವೆ.",
  "t4.tour":"ಮಾರಾಟ ಪ್ರತಿನಿಧಿಗಳು, ಶಾಲಾ ಬಸ್‌ಗಳು, ರಂಧ್ರ ಕೊರೆಯುವ ಯಂತ್ರಗಳು ಪ್ರಯಾಣಿಕ ಮಾರಾಟಗಾರ ಸಮಸ್ಯೆ ಎದುರಿಸುತ್ತವೆ: ಮಿತಿಗಳು ಯೋಜನೆ ಎಷ್ಟು ಚೆನ್ನ ಎಂದು ತೋರಿಸುತ್ತವೆ.",
  "t4.build":"ಯೋಜನಾ ವ್ಯವಸ್ಥಾಪಕರು ಯಾವ ಕೆಲಸಗಳು ತಡವಾಗಬಾರದು ಎಂದು ನಿರ್ಣಾಯಕ ಮಾರ್ಗದಿಂದ ತಿಳಿಯುತ್ತಾರೆ.",
  "q1.adj":"ಫಲಕದಲ್ಲಿ: {S} ನ ಪಕ್ಕದ ಪಟ್ಟಿ ಬರೆದು, ಡಿಗ್ರಿಗಳ ಮೊತ್ತ ಅಂಚುಗಳ ಸಂಖ್ಯೆಯ ಎರಡರಷ್ಟು ಎಂದು ಪರೀಕ್ಷಿಸಿ.",
  "q1.bfs":"ಫಲಕದಲ್ಲಿ: {S} ಯಿಂದ ಅಗಲ-ಮೊದಲ ಹುಡುಕಾಟ ಶೃಂಗಗಳಿಗೆ ಯಾವ ಕ್ರಮದಲ್ಲಿ ಭೇಟಿ ಕೊಡುತ್ತದೆ (ನೆರೆಗಳು ಅಕ್ಷರ ಕ್ರಮದಲ್ಲಿ)?",
  "q1.dfs":"ಫಲಕದಲ್ಲಿ: {S} ಯಿಂದ ಆಳ-ಮೊದಲ ಹುಡುಕಾಟ ಶೃಂಗಗಳಿಗೆ ಯಾವ ಕ್ರಮದಲ್ಲಿ ಭೇಟಿ ಕೊಡುತ್ತದೆ (ನೆರೆಗಳು ಅಕ್ಷರ ಕ್ರಮದಲ್ಲಿ)?",
  "q1.eul":"ಫಲಕದಲ್ಲಿ: CF = {w} ನೊಂದಿಗೆ ಪ್ರತಿ ಅಂಚಿನಲ್ಲಿ ಸಾಗಿ ಆರಂಭಕ್ಕೆ ಮರಳುವ ಕನಿಷ್ಠ ಮಾರ್ಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.kru":"ಫಲಕದಲ್ಲಿ: CF = {w} ನೊಂದಿಗೆ ಕ್ರುಸ್ಕಲ್ ಕ್ರಮವಿಧಿಯಿಂದ ಕನಿಷ್ಠ ವ್ಯಾಪಕ ವೃಕ್ಷ ಮತ್ತು ಅದರ ತೂಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.prim":"ಫಲಕದಲ್ಲಿ: CF = {w} ನೊಂದಿಗೆ {S} ಯಿಂದ ಪ್ರಿಮ್ ಕ್ರಮವಿಧಿಯಿಂದ ಕನಿಷ್ಠ ವ್ಯಾಪಕ ವೃಕ್ಷ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.dij":"ಫಲಕದಲ್ಲಿ: CF = {w} ನೊಂದಿಗೆ {S} ಯಿಂದ ಡೈಕ್‌ಸ್ಟ್ರಾ ಕ್ರಮವಿಧಿಯಿಂದ {T} ಗೆ ಕನಿಷ್ಠ ದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.tsp":"ಫಲಕದಲ್ಲಿ: CF = {w} ನೊಂದಿಗೆ ಪ್ರಯಾಣಿಕ ಮಾರಾಟಗಾರ ಪ್ರವಾಸಕ್ಕೆ ಮೇಲಿನ ಮಿತಿ ({S} ಯಿಂದ ಹತ್ತಿರದ ನೆರೆ), ಕೆಳಗಿನ ಮಿತಿ ({S} ತೆಗೆದು) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.cpa":"ಫಲಕದಲ್ಲಿ: ಚಟುವಟಿಕೆ E ಅವಧಿ {w}. ಮುಂಚಿನ, ತಡ ಘಟನಾ ಸಮಯಗಳು, ಯೋಜನಾ ಸಮಯ, ನಿರ್ಣಾಯಕ ಚಟುವಟಿಕೆಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.flow":"ಫಲಕದಲ್ಲಿ: ಸಾಮರ್ಥ್ಯಗಳು ಚಾಪಗಳ ಮೇಲಿನ ಸಂಖ್ಯೆಗಳು (E = {w}). 1 ರಿಂದ 6 ಕ್ಕೆ ಗರಿಷ್ಠ ಹರಿವು ಮತ್ತು ಒಂದು ಕನಿಷ್ಠ ಕಡಿತ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ನಕ್ಷೆಯಲ್ಲಿ {e} ಅಂಚುಗಳಿವೆ. ಅದರ ಶೃಂಗಗಳ ಡಿಗ್ರಿಗಳ ಮೊತ್ತ ಎಷ್ಟು?",
  "q3":"S–B = {a}, S–C = {b}, B–T = {c}, B–C = {d}, C–T = {e}. ಡೈಕ್‌ಸ್ಟ್ರಾ ಕ್ರಮವಿಧಿಯಿಂದ S ಯಿಂದ T ಗೆ ಕನಿಷ್ಠ ದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ಜಾಲದ ಒಟ್ಟು ತೂಕ {t}; ಬೆಸ ಶೃಂಗಗಳು A, B, C, D, ಕನಿಷ್ಠ ದೂರಗಳು AB = {ab}, CD = {cd}, AC = {ac}, BD = {bd}, AD = {ad}, BC = {bc}. ಕನಿಷ್ಠ ಮಾರ್ಗ ಪರಿಶೀಲನಾ ಉದ್ದ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"ಚಟುವಟಿಕೆಗಳು: P ({x} ದಿನ) ನಂತರ R ({z} ದಿನ); Q ({y} ದಿನ) ನಂತರ S ({u} ದಿನ); ಎರಡು ಸರಪಳಿಗಳೂ ಒಮ್ಮೆಗೇ ಆರಂಭ. ಕನಿಷ್ಠ ಯೋಜನಾ ಸಮಯ ಎಷ್ಟು?",
  "s.bfs":"ಮುಂದೆ ಹೋಗುವ ಮೊದಲು ಶೃಂಗದ ಎಲ್ಲ ನೆರೆಗಳಿಗೆ ಭೇಟಿ ನೀಡಿ (ಸಾಲು)","s.dfs":"ಮೊದಲ ಭೇಟಿಯಾಗದ ನೆರೆಗೆ ಹೋಗಿ, ಮುಚ್ಚಿದ ದಾರಿಯಲ್ಲಿ ಹಿಂದಿರುಗಿ (ಅಡುಕು)"
 }
},
kw:{
  en:{law:["graph theory","adjacency matrix","adjacency list","breadth-first","depth-first","eulerian","hamiltonian","kruskal","prim's algorithm","dijkstra","route inspection","chinese postman","travelling salesman","traveling salesman","spanning tree","critical path","maximum flow","minimum cut"],
    ex:{friends:["friends network","social network","adjacency"],metro:["metro map","fewest stops"],maze:["explore a maze","depth-first"],post:["postman","route inspection","chinese postman"],cable:["laying cable","cable between villages","kruskal"],delivery:["shortest delivery route","dijkstra"],tour:["sales tour","travelling salesman"],build:["building project","critical path"]},
    gtw:["graph theory","adjacency","dijkstra","kruskal","critical path"],param:{w:["weight"],s:["start"]}},
  es:{law:["teoría de grafos","matriz de adyacencia","recorrido en anchura","recorrido en profundidad","euleriano","hamiltoniano","kruskal","algoritmo de prim","dijkstra","cartero chino","problema del viajante","árbol de expansión","camino crítico","flujo máximo"],
    ex:{friends:["red de amigos","red social"],metro:["plano de metro","menos paradas"],maze:["laberinto"],post:["cartero","inspección de rutas"],cable:["cable entre pueblos","kruskal"],delivery:["ruta de reparto","dijkstra"],tour:["gira de ventas","viajante"],build:["proyecto de construcción","camino crítico"]},
    gtw:["teoría de grafos","dijkstra","kruskal","camino crítico"],param:{w:["peso"]}},
  hi:{law:["आलेख सिद्धांत","संलग्नता आव्यूह","चौड़ाई-प्रथम","गहराई-प्रथम","ऑयलरी","क्रुस्कल","प्रिम","डाइक्स्ट्रा","मार्ग निरीक्षण","यात्रा विक्रेता","विस्तारी वृक्ष","क्रांतिक पथ","अधिकतम प्रवाह"],
    ex:{friends:["मित्रों का जाल","मित्र"],metro:["मेट्रो नक्शे"],maze:["भूलभुलैया"],post:["डाकिया","डाकिये"],cable:["केबल","गाँवों"],delivery:["डिलीवरी का लघुतम"],tour:["बिक्री यात्रा","यात्रा विक्रेता"],build:["भवन परियोजना"]},
    gtw:["आलेख सिद्धांत","डाइक्स्ट्रा","क्रुस्कल","क्रांतिक पथ","मार्ग निरीक्षण","यात्रा विक्रेता","विस्तारी वृक्ष"],param:{w:["भार"]}},
  te:{law:["గ్రాఫ్ సిద్ధాంతం","ఆసన్నత మాత్రిక","వెడల్పు-ముందు","లోతు-ముందు","క్రుస్కల్","ప్రిమ్","డైక్‌స్ట్రా","మార్గ తనిఖీ","ప్రయాణ విక్రేత","వ్యాపక వృక్షం","క్లిష్ట మార్గం","గరిష్ఠ ప్రవాహం"],
    ex:{friends:["స్నేహితుల జాలం"],metro:["మెట్రో పటం"],maze:["చిక్కుదారి"],post:["పోస్ట్‌మ్యాన్","బట్వాడా దారి"],cable:["కేబుల్","గ్రామాల"],delivery:["కనిష్ఠ బట్వాడా"],tour:["అమ్మకాల పర్యటన"],build:["భవన ప్రాజెక్టు"]},
    gtw:["గ్రాఫ్ సిద్ధాంతం","డైక్‌స్ట్రా","క్రుస్కల్","క్లిష్ట మార్గం","మార్గ తనిఖీ","వెడల్పు-ముందు","లోతు-ముందు"],param:{w:["భారం"]}},
  ta:{law:["வரைபடக் கோட்பாடு","அடுத்துள்ளமை அணி","அகலம்-முதல்","ஆழம்-முதல்","க்ருஸ்கல்","ப்ரிம்","டைக்ஸ்ட்ரா","வழி ஆய்வு","பயண விற்பனையாளர்","விரிவு மரம்","நெருக்கடிப் பாதை","உச்ச ஓட்டம்"],
    ex:{friends:["நண்பர்கள் வலையமைப்பு"],metro:["மெட்ரோ வரைபட"],maze:["புதிர்வழி"],post:["அஞ்சல்காரர்"],cable:["கம்பிவடம்","கிராமங்கள்"],delivery:["விநியோக வழி"],tour:["விற்பனைச் சுற்றுலா"],build:["கட்டடத் திட்டம்"]},
    gtw:["வரைபடக் கோட்பாடு","டைக்ஸ்ட்ரா","க்ருஸ்கல்","நெருக்கடிப் பாதை","வழி ஆய்வு","பயண விற்பனையாளர்"],param:{w:["எடை"]}},
  kn:{law:["ನಕ್ಷೆ ಸಿದ್ಧಾಂತ","ಪಕ್ಕದ ಮಾತೃಕೆ","ಅಗಲ-ಮೊದಲ","ಆಳ-ಮೊದಲ","ಕ್ರುಸ್ಕಲ್","ಪ್ರಿಮ್","ಡೈಕ್‌ಸ್ಟ್ರಾ","ಮಾರ್ಗ ಪರಿಶೀಲನೆ","ಪ್ರಯಾಣಿಕ ಮಾರಾಟಗಾರ","ವ್ಯಾಪಕ ವೃಕ್ಷ","ನಿರ್ಣಾಯಕ ಮಾರ್ಗ","ಗರಿಷ್ಠ ಹರಿವು"],
    ex:{friends:["ಸ್ನೇಹಿತರ ಜಾಲ"],metro:["ಮೆಟ್ರೋ ನಕ್ಷೆ"],maze:["ಜಟಿಲ ಮಾರ್ಗ"],post:["ಅಂಚೆಯವ"],cable:["ಕೇಬಲ್","ಹಳ್ಳಿಗಳ"],delivery:["ವಿತರಣಾ ಮಾರ್ಗ"],tour:["ಮಾರಾಟ ಪ್ರವಾಸ"],build:["ಕಟ್ಟಡ ಯೋಜನೆ"]},
    gtw:["ನಕ್ಷೆ ಸಿದ್ಧಾಂತ","ಡೈಕ್‌ಸ್ಟ್ರಾ","ಕ್ರುಸ್ಕಲ್","ನಿರ್ಣಾಯಕ ಮಾರ್ಗ","ಮಾರ್ಗ ಪರಿಶೀಲನೆ","ಆಳ-ಮೊದಲ","ಅಗಲ-ಮೊದಲ","ಪಕ್ಕದ ಮಾತೃಕೆ"],param:{w:["ತೂಕ"]}}
}
});
})(window.TB);
