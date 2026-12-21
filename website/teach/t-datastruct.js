// Data Structures (lists, stacks, queues, trees, dictionaries) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='datastruct', tx=TB.tr(ID);
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
const COL=['#ff8a65','#4fc3f7','#aed581','#ffd54f','#ba68c8','#4db6ac','#f06292','#90a4ae'];
const depth=n=>Math.ceil(Math.log2(n+1));
// path of a binary search in a balanced tree of keys 1..n
const bstPath=(n,k)=>{ let lo=1,hi=n; const p=[]; while(lo<=hi&&p.length<12){ const m=Math.floor((lo+hi)/2); p.push(m); if(m===k) break; if(k<m) hi=m-1; else lo=m+1; } return p; };
// binary search tree built by inserting keys in a fixed order, then key k: insert path and the three depth-first traversals
const SEQ=[50,30,70,20,40,60,80,35,65,10,45,75,90,25,55];
const bstBuild=(keys,k)=>{ let root=null; const ins=(v)=>{ const path=[]; if(!root){ root={k:v,l:null,r:null,d:0}; return {path:[],node:root,found:false}; } let c=root;
    for(;;){ path.push(c.k); if(v===c.k) return {path,node:c,found:true}; const s=v<c.k?'l':'r'; if(!c[s]){ c[s]={k:v,l:null,r:null,d:c.d+1}; return {path,node:c[s],found:false}; } c=c[s]; } };
  keys.forEach(ins); const last=ins(k); const pre=[],ino=[],post=[], W=n=>{ if(!n) return; pre.push(n.k); W(n.l); ino.push(n.k); W(n.r); post.push(n.k); }; W(root);
  let h=0; const all=[]; const D=n=>{ if(!n) return; h=Math.max(h,n.d); all.push(n); D(n.l); D(n.r); }; D(root);
  return {root,pre,ino,post,h:h+1,all,ipath:last.path,found:last.found,k}; };
// Reverse Polish notation n k + 3 × 4 −  =  (n + k) × 3 − 4, evaluated with a stack
const rpnRun=(a,b)=>{ const T=[a,b,'+',3,'×',4,'−'], st=[], snaps=[]; T.forEach(x=>{ if(typeof x==='number') st.push(x); else { const B=st.pop(), A=st.pop(); st.push(x==='+'?A+B:x==='×'?A*B:A-B); } snaps.push(st.slice()); });
  return {T,snaps,val:st[0],max:Math.max(...snaps.map(z=>z.length))}; };
const FR=['f1','f2','f3','f4','f5','f6','f7','f8','f9','f10'], HB=[3,6,1,4,6,0,2,7,5,1];
TB.topic({
id:ID, subj:'math', ord:126, short:'[ ] · ⬆⬇ · ⇥ · 🌳 · 🔑→',
hint:[],
route:[{re:'tree traversal|(pre|in|post)[- ]?order (traversal|of)|traversal (of|in) a (binary )?tree|reverse polish|postfix (notation|expression)|\\brpn\\b|recorrido (en |de )?(preorden|inorden|postorden)|notaci[oó]n polaca|वृक्ष भ्रमण|विपरीत पोलिश|వృక్ష సంచార|రివర్స్ పోలిష్|மரப் பயண|தலைகீழ் போலிஷ்|ವೃಕ್ಷ ಸಂಚಾರ|ವಿಲೋಮ ಪೋಲಿಷ್',s:22},{re:'data structures?|\\bstack\\b|\\bqueue\\b|push and pop|enqueue|dequeue|binary search tree|\\bbst\\b|hash ?map|hash table|dictionary (data|in programming|lookup)|key[- ]value|lifo|fifo|estructuras? de datos|[aá]rbol binario|tabla hash|डेटा संरचना|डेटा संरचन|దత్తాంశ నిర్మాణ|స్టాక్|క్యూ|தரவுக் கட்டமைப்பு|வரிசை அமைப்பு|ದತ್ತಾಂಶ ರಚನೆ|ಸ್ಟ್ಯಾಕ್',s:16}],
formula:'list: get [i] = 1 step, search ≤ n · stack/queue: 1 step · tree: ≈ log₂ n · dictionary: ≈ 1',
params:{ n:{l:'p.n',u:'',min:1,max:1000,step:1}, k:{l:'p.k',u:'',min:1,max:1000,step:1} },
examples:[
  {id:'list',set:{n:10,k:7}},
  {id:'stack',set:{n:6,k:2}},
  {id:'queue',set:{n:8,k:3}},
  {id:'tree',set:{n:15,k:11}},
  {id:'dict',set:{n:10,k:4}},
  {id:'traverse',set:{n:7,k:65}},
  {id:'rpn',set:{n:6,k:2}}
],
calc(p){ const n=Math.round(clamp(+p.n||1,1,1000)), k=Math.round(clamp(+p.k||1,1,1000)), kk=Math.min(k,n);
  const path=bstPath(n,kk), B=bstBuild(SEQ.slice(0,Math.max(1,Math.min(n,15))),Math.min(k,99)), RP=rpnRun(Math.min(n,99),Math.min(k,99));
  return {B,R:RP,n,k,kk,found:k<=n,lin:Math.min(k,n),pops:kk,top:n-kk,front:Math.min(n,kk+1),served:kk,left:n-kk,path,steps:path.length,dep:depth(n),chain:Math.max(1,Math.ceil(n/8))}; },
vals(p,r,ex){ const id=ex.id;
  if(id==='list') return [[tx('v.items'),fmt(r.n)],[tx('v.find'),fmt(r.k)],[tx('v.lin'),fmt(r.lin)],[tx('v.idx'),'1']];
  if(id==='stack') return [[tx('v.pushed'),fmt(r.n)],[tx('v.popped'),fmt(r.pops)],[tx('v.top'),r.top>0?'#'+fmt(r.top):tx('c.empty')],[tx('v.cost'),'1']];
  if(id==='queue') return [[tx('v.joined'),fmt(r.n)],[tx('v.served'),fmt(r.served)],[tx('v.front'),r.left>0?'#'+fmt(r.front):tx('c.empty')],[tx('v.cost'),'1']];
  if(id==='traverse'){ const B=r.B; return [[tx('v.keys'),fmt(B.all.length)],[tx('v.ins'),fmt(B.k)+(B.found?' ✓':' +')],[tx('v.cmp'),fmt(B.ipath.length)],[tx('v.depth'),fmt(B.h)],[tx('c.pre'),B.pre.join(', ')],[tx('c.ino'),B.ino.join(', ')],[tx('c.post'),B.post.join(', ')]]; }
  if(id==='rpn'){ const RP=r.R; return [[tx('v.infix'),'('+RP.T[0]+' + '+RP.T[1]+') × 3 − 4'],[tx('v.rpn'),RP.T.join(' ')],[tx('v.res'),fmt(RP.val)],[tx('v.maxs'),fmt(RP.max)],[tx('v.cost'),'1']]; }
  if(id==='tree') return [[tx('v.keys'),fmt(r.n)],[tx('v.find'),fmt(r.kk)],[tx('v.path'),fmt(r.steps)],[tx('v.depth'),fmt(r.dep)]];
  return [[tx('v.entries'),fmt(r.n)],[tx('v.buckets'),'8'],[tx('v.chain'),fmt(r.chain)],[tx('v.cost'),'≈ 1']]; },
simple(p,r,ex){ const id=ex.id, n=fmt(r.n), k=fmt(r.k), pl=(v,a,b)=>fmt(v)+' '+(v===1?a:b), out=[];
  if(id==='list'){ out.push(`A class register is a <b>list</b>: ${pl(r.n,'name','names')} in order, numbered from the top. We look for number ${k}.`);
    out.push(`A list can jump to any position in 1 step, but to <b>search</b> for a value it must check items one by one.`);
    out.push(r.found?`Checking from the top, it finds ${k} after <b>${pl(r.lin,'step','steps')}</b>. Jumping straight to a known position takes just 1.`:`${k} is not in the list: it checks all <b>${pl(r.n,'item','items')}</b> and gives up.`);
    out.push(`Try it: make the list longer and search for the last item: the steps grow with n.`); return out; }
  if(id==='stack'){ out.push(`Plates are piled up: ${pl(r.n,'plate is','plates are')} pushed on, then ${pl(r.pops,'is','are')} taken off.`);
    out.push(`A <b>stack</b> works at the top only: last in, first out (like the "undo" button).`);
    out.push(r.top>0?`After taking ${r.pops} off, the top plate is number <b>${fmt(r.top)}</b>. Each push or pop takes 1 step.`:`All plates are taken off: the stack is <b>empty</b>.`);
    out.push(`Try it: change how many are removed and watch the gold "top" label move.`); return out; }
  if(id==='queue'){ out.push(`${pl(r.n,'person joins','people join')} a ticket queue, and ${pl(r.served,'person is','people are')} served.`);
    out.push(`A <b>queue</b> adds at the back and serves the front: first in, first out, like a real line.`);
    out.push(r.left>0?`Now person number <b>${fmt(r.front)}</b> is at the front. ${pl(r.left,'person is','people are')} still waiting.`:`Everyone has been served: the queue is <b>empty</b>.`);
    out.push(`Try it: serve more people and watch the green "front" label move along.`); return out; }
  if(id==='tree'){ out.push(`Library books with ${pl(r.n,'shelf number','shelf numbers')} are kept in a <b>search tree</b>. We look for number ${fmt(r.kk)}.`);
    out.push(`At each step, compare: smaller goes left, bigger goes right. Each step throws away half of what is left.`);
    out.push(`Path: ${r.path.join(' → ')}, so <b>${pl(r.steps,'step','steps')}</b>. A list could need up to ${n}; the tree needs at most ${fmt(r.dep)} (its number of levels).`);
    out.push(`Try it: make n 1,000 and see the path stay short (about 10 steps).`); return out; }
  if(id==='dict'){ out.push(`Phone contacts: ${pl(r.n,'name','names')}, each with a number. A <b>dictionary</b> finds a number straight from the name (its key).`);
    out.push(`It turns the name into a bucket number (a "hash") and looks only in that bucket.`);
    out.push(`With 8 buckets, each holds about ${fmt(r.chain)} ${r.chain===1?'entry':'entries'}, so finding a contact means checking only about <b>${pl(r.chain,'entry','entries')}</b> instead of all ${n}.`);
    out.push(`Try it: add more contacts and watch the buckets fill up.`); return out; }
  if(id==='traverse'){ const B=r.B; out.push(B.found?`A search tree holds ${pl(B.all.length,'key','keys')}. We look for ${fmt(B.k)}.`:`A search tree holds ${pl(B.all.length-1,'key','keys')}. We insert ${fmt(B.k)}.`);
    out.push(`Compare at each node: smaller goes left, bigger goes right.`);
    out.push(`${B.found?'Found':'It finds its place'} after <b>${pl(B.ipath.length,'comparison','comparisons')}</b>${B.ipath.length?': '+B.ipath.join(' → '):''}. Visiting left, node, right (in-order) lists the keys in order: ${B.ino.join(', ')}.`);
    out.push(`Try it: change k and watch where the new key hangs in the tree.`); return out; }
  const RP=r.R; out.push(`A calculator works out (${RP.T[0]} + ${RP.T[1]}) × 3 − 4 using a <b>stack</b>, written as ${RP.T.join(' ')}.`);
  out.push(`Numbers go on the stack; an operation takes the top two off, works them out and puts the answer back.`);
  out.push(`${RP.T[0]} + ${RP.T[1]} = ${RP.T[0]+RP.T[1]}, × 3 = ${(RP.T[0]+RP.T[1])*3}, − 4 = <b>${fmt(RP.val)}</b>. The stack never holds more than ${fmt(RP.max)} items.`);
  out.push(`Try it: change n and k and watch the stack's numbers change.`);
  return out; },
talk(p,r,ex){ const id=ex.id; if(id==='traverse'||id==='rpn'){ const B=r.B, RP=r.R, w={k:fmt(B.k),c:fmt(B.ipath.length),p:B.ipath.join(' → ')||'—',h:fmt(B.h),m:fmt(B.all.length),e:RP.T.join(' '),v:fmt(RP.val),x:fmt(RP.max)};
    return [tx((id==='traverse'?(B.found?'t1.trf':'t1.tri'):'t1.rpn'),w),tx('t2.'+id,w),tx('t3.'+id),tx('t4'),tx('t5.'+id)]; }
  const v={n:fmt(r.n),k:fmt(r.k),l:fmt(r.lin),p:fmt(r.pops),t:fmt(r.top),f:fmt(r.front),s:fmt(r.steps),d:fmt(r.dep),c:fmt(r.chain),kk:fmt(r.kk)};
  return [tx('t1.'+id,v),tx('t2.'+id),tx('t3'),tx('t4'),tx('t5.'+id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, ink=THEME.ink;
  sky(c,W,H);
  label(c,tx('ex.'+id),300,26,THEME.gold,17);
  let line=0;
  if(id==='list'){
    const m=Math.min(r.n,10), bw=52, x0=300-m*bw/2, y=170, steps=Math.min(r.lin,m);
    const ph=done?steps:Math.floor(t*1.5)%(steps+3);
    for(let i=0;i<m;i++){ const on=i<ph, hit=i===steps-1&&ph>=steps&&r.found&&r.k<=m;
      c.fillStyle=hit?THEME.good:on?'rgba(255,179,71,0.5)':THEME.panel; rr(c,x0+i*bw,y,bw-6,bw-6,8); c.fill(); c.strokeStyle=ink; c.lineWidth=1.5; rr(c,x0+i*bw,y,bw-6,bw-6,8); c.stroke();
      txt(c,String(i+1),x0+i*bw+(bw-6)/2,y+(bw-6)/2,ink,16); txt(c,'['+i+']',x0+i*bw+(bw-6)/2,y+bw+6,THEME.muted,11); }
    if(r.n>10) txt(c,'… '+fmt(r.n),x0+m*bw+20,y+23,THEME.muted,14,'left');
    if(ph>0&&ph<=m) arrow(c,x0+(Math.min(ph,m)-1)*bw+(bw-6)/2,y-50,x0+(Math.min(ph,m)-1)*bw+(bw-6)/2,y-6,THEME.fric,'',4);
    line=ph<steps?1:2;
    label(c,tx('c.scan',{s:fmt(r.lin)}),300,300,THEME.fric,16);
    label(c,tx('c.direct'),300,345,THEME.vel,16);
    arrow(c,x0+Math.min(6,m-1)*bw+23,420,x0+Math.min(6,m-1)*bw+23,y+bw+18,THEME.vel,'',3);
    txt(c,tx('c.get'),x0+Math.min(6,m-1)*bw+23,440,THEME.vel,14,'center',260);
  } else if(id==='stack'){
    const m=Math.min(r.n,9), cyc=m+r.pops+2, ph=done?cyc:Math.floor(t*1.4)%(cyc+2), h=30, x=190, base=470;
    const shown=done?m-Math.min(r.pops,m):ph<=m?ph:Math.max(m-Math.min(ph-m,r.pops),m-r.pops);
    c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(x-20,150); c.lineTo(x-20,base+4); c.lineTo(x+240,base+4); c.lineTo(x+240,150); c.stroke();
    for(let i=0;i<shown;i++){ c.fillStyle=COL[i%8]; rr(c,x,base-(i+1)*h,220,h-4,12); c.fill(); txt(c,'#'+(i+1),x+110,base-(i+0.5)*h-2,'#1e2240',15); }
    if(shown>0) label(c,tx('c.top'),x+300,base-(shown-0.5)*h,THEME.gold,15);
    line=ph<=m?1:2;
    txt(c,tx('c.lifo'),300,110,THEME.fric,17,'center',540);
  } else if(id==='queue'){
    const m=Math.min(r.n,10), cyc=r.served+4, ph=done?r.served:Math.floor(t*1.2)%cyc, gone=Math.min(ph,r.served,m), y=330;
    c.fillStyle=THEME.panel; rr(c,40,y-90,70,140,10); c.fill(); txt(c,'🎫',75,y-50,ink,30); txt(c,tx('c.counter'),75,y+30,THEME.muted,12,'center',70);
    for(let i=gone;i<m;i++){ const x=140+(i-gone)*44; c.fillStyle=COL[i%8]; c.beginPath(); c.arc(x,y-46,13,0,7); c.fill(); rr(c,x-14,y-30,28,56,8); c.fill(); txt(c,String(i+1),x,y+42,ink,13); }
    if(m-gone>0){ label(c,tx('c.front'),140,y-90,THEME.good,14); label(c,tx('c.back'),140+(m-gone-1)*44,y+75,THEME.fric,14); }
    line=ph<r.served?2:1;
    txt(c,tx('c.fifo'),300,110,THEME.fric,17,'center',540);
  } else if(id==='traverse'){
    const B=r.B, N=B.all.length, ORD=[B.pre,B.ino,B.post], per=N+3, o=done?1:Math.floor(t*1.5/per)%3, st=done?N:Math.floor(t*1.5)%per, seen=ORD[o].slice(0,Math.min(st,N));
    const xi={}; B.ino.forEach((v,i)=>{ xi[v]=40+(N>1?i*520/(N-1):260); }); const Y=d=>78+d*Math.min(52,250/Math.max(1,B.h-1));
    c.strokeStyle=THEME.muted; c.lineWidth=2; B.all.forEach(n=>{ ['l','r'].forEach(s=>{ if(n[s]){ c.beginPath(); c.moveTo(xi[n.k],Y(n.d)); c.lineTo(xi[n[s].k],Y(n[s].d)); c.stroke(); } }); });
    const ip=new Set(B.ipath);
    B.all.forEach(n=>{ const x=xi[n.k], y=Y(n.d), vi=seen.indexOf(n.k), isK=n.k===B.k;
      c.fillStyle=vi>=0?THEME.gold:isK?THEME.good:THEME.panel; c.beginPath(); c.arc(x,y,18,0,7); c.fill(); c.strokeStyle=isK?THEME.good:ip.has(n.k)?THEME.vel:ink; c.lineWidth=isK||ip.has(n.k)?3:1.5; c.stroke();
      txt(c,String(n.k),x,y,vi>=0||isK?'#1e2240':ink,13); if(vi>=0) txt(c,String(vi+1),x+20,y-18,THEME.gold,11); });
    ['c.pre','c.ino','c.post'].forEach((key,i)=>{ const on=i===o, sq=on?seen:ORD[i];
      txt(c,tx(key)+': '+sq.join(', ')+(on&&st<N?' …':''),20,392+i*34,on?THEME.gold:THEME.muted,14,'left',580); });
    txt(c,tx(B.found?'c.found':'c.insert',{k:fmt(B.k),s:fmt(B.ipath.length)}),300,494,THEME.good,14,'center',560);
    line=o;
  } else if(id==='rpn'){
    const RP=r.R, nT=RP.T.length, ph=done?nT:Math.floor(t*1.2)%(nT+3), cur=Math.min(ph,nT)-1, stk=cur>=0?RP.snaps[cur]:[], tw=62, x0=300-nT*tw/2;
    RP.T.forEach((x,i)=>{ const isOp=typeof x!=='number'; c.fillStyle=i===cur?THEME.gold:i<cur?'rgba(255,179,71,0.35)':THEME.panel; rr(c,x0+i*tw,80,tw-8,46,8); c.fill();
      txt(c,String(x),x0+i*tw+(tw-8)/2,103,i===cur?'#1e2240':isOp?THEME.fric:ink,18); });
    if(cur>=0) arrow(c,x0+cur*tw+(tw-8)/2,160,x0+cur*tw+(tw-8)/2,130,THEME.gold,'',3);
    const h=34, bx=200, base=470; c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(bx-14,250); c.lineTo(bx-14,base+4); c.lineTo(bx+214,base+4); c.lineTo(bx+214,250); c.stroke();
    stk.forEach((v,i)=>{ c.fillStyle=COL[(i+2)%8]; rr(c,bx,base-(i+1)*h,200,h-5,10); c.fill(); txt(c,fmt(v),bx+100,base-(i+0.5)*h-2,'#1e2240',16); });
    if(stk.length) label(c,tx('c.top'),bx+270,base-(stk.length-0.5)*h,THEME.gold,14);
    txt(c,'('+RP.T[0]+' + '+RP.T[1]+') × 3 − 4'+(ph>=nT?' = '+fmt(RP.val):''),300,200,THEME.vel,17,'center',560);
    txt(c,tx('c.stackw'),100,base-60,THEME.muted,13,'center',150);
    line=cur<0?0:ph>=nT?3:typeof RP.T[cur]==='number'?1:2;
  } else if(id==='tree'){
    const n=Math.min(r.n,1000), shownD=Math.min(4,r.dep), on=new Set(r.path), ph=done?r.path.length:Math.floor(t*1.2)%(r.path.length+2);
    const vis=new Set(r.path.slice(0,ph));
    const node=(lo,hi,d,x,y,span)=>{ if(lo>hi||d>shownD) return; const m=Math.floor((lo+hi)/2);
      const L=Math.floor((lo+m-1)/2), R=Math.floor((m+1+hi)/2);
      if(d<shownD){ c.strokeStyle=THEME.muted; c.lineWidth=2; if(lo<=m-1){ c.beginPath(); c.moveTo(x,y); c.lineTo(x-span,y+80); c.stroke(); } if(m+1<=hi){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+span,y+80); c.stroke(); } }
      node(lo,m-1,d+1,x-span,y+80,span/2); node(m+1,hi,d+1,x+span,y+80,span/2);
      const hit=vis.has(m); c.fillStyle=hit?(m===r.kk?THEME.good:THEME.gold):THEME.panel; c.beginPath(); c.arc(x,y,20,0,7); c.fill(); c.strokeStyle=on.has(m)?THEME.gold:ink; c.lineWidth=2; c.stroke();
      txt(c,String(m),x,y,hit?'#1e2240':ink,m>99?11:14); };
    node(1,n,1,300,110,140);
    if(r.dep>4) txt(c,tx('c.deeper',{d:fmt(r.dep)}),300,450,THEME.muted,13,'center',540);
    label(c,tx('c.path',{s:fmt(r.steps)}),300,490,THEME.gold,15);
    line=ph<r.path.length?2:3;
  } else {
    const ph=done?3:Math.floor(t*1.2)%5, key=r.kk%10, b=HB[key], m=Math.min(r.n,10);
    for(let i=0;i<8;i++){ const y=80+i*50; c.fillStyle=i===b&&ph>=1?'rgba(255,201,77,0.35)':THEME.panel; rr(c,250,y,330,42,8); c.fill(); txt(c,String(i),268,y+21,THEME.muted,14);
      let x=300; for(let j=0;j<m;j++) if(HB[j]===i){ const hit=j===key&&ph>=2; c.fillStyle=hit?THEME.good:COL[j%8]; rr(c,x,y+6,82,30,8); c.fill(); txt(c,tx('c.'+FR[j]),x+41,y+21,'#1e2240',13,'center',78); x+=90; } }
    c.fillStyle=THEME.gold; rr(c,40,240,150,48,10); c.fill(); txt(c,'🔑 '+tx('c.'+FR[key]),115,264,'#1e2240',15,'center',140);
    if(ph>=1) arrow(c,192,264,248,80+b*50+21,THEME.gold,'',4);
    txt(c,tx('c.hash',{b:String(b)}),115,310,THEME.gold,13,'center',190);
    line=Math.min(ph,3);
  }
  // code panel
  c.fillStyle=THEME.panel; rr(c,612,70,334,260,12); c.fill();
  txt(c,tx('c.code'),626,88,THEME.muted,13,'left',300);
  for(let i=1;i<=4;i++){ const on=i===line+1; if(on){ c.fillStyle='rgba(255,201,77,0.25)'; c.fillRect(616,100+(i-1)*56,326,52); }
    txt(c,String(i),630,126+(i-1)*56,THEME.muted,13,'left'); txt(c,tx('k.'+id+i,{k:fmt(r.k),n:fmt(r.n)}),650,126+(i-1)*56,on?THEME.gold:ink,14,'left',288); }
  readout(c,[tx('c.cost.'+id,{n:fmt(id==='traverse'?r.B.all.length:r.n),s:fmt(id==='list'?r.lin:id==='tree'?r.steps:id==='traverse'?r.B.ipath.length:id==='rpn'?r.R.T.length:r.chain)})],612,350);
  txt(c,tx('c.use.'+id),779,440,THEME.good,14,'center',330);
},
problems(p,r,ex){
  const id=ex.id; let cur;
  if(id==='list') cur={from:true,q:tx('q1.list',{n:fmt(r.n),k:fmt(r.k)}),steps:[tx('s1l',{l:fmt(r.lin)}),tx('s1m')],ans:tx('a1l',{l:fmt(r.lin)})};
  else if(id==='stack') cur={from:true,q:tx('q1.stack',{n:fmt(r.n),p:fmt(r.pops)}),steps:[tx('s1s'),`${fmt(r.n)} − ${fmt(r.pops)} = ${fmt(r.top)}`],ans:r.top>0?tx('a1s',{t:fmt(r.top)}):tx('c.empty')};
  else if(id==='queue') cur={from:true,q:tx('q1.queue',{n:fmt(r.n),p:fmt(r.served)}),steps:[tx('s1q'),`${fmt(r.served)} + 1 = ${fmt(r.served+1)}`],ans:r.left>0?tx('a1q',{f:fmt(r.front)}):tx('c.empty')};
  else if(id==='tree') cur={from:true,q:tx('q1.tree',{n:fmt(r.n),k:fmt(r.kk)}),steps:[r.path.join(' → '),tx('s1t',{d:fmt(r.dep)})],ans:tx('a1t',{s:fmt(r.steps)})};
  else if(id==='traverse'){ const B=r.B, ks=SEQ.slice(0,Math.max(1,Math.min(r.n,15))).filter(v=>v!==B.k).concat([B.k]);
    cur={from:true,q:tx('q1.traverse',{s:ks.join(', ')}),steps:[tx('c.pre')+': '+B.pre.join(', '),tx('c.ino')+': '+B.ino.join(', '),tx('c.post')+': '+B.post.join(', ')],ans:tx('a1tr',{s:B.ino.join(', ')})}; }
  else if(id==='rpn'){ const RP=r.R; cur={from:true,q:tx('q1.rpn',{e:RP.T.join(' ')}),steps:RP.T.map((x,i)=>String(x)+' → ['+RP.snaps[i].join(', ')+']'),ans:fmt(RP.val)}; }
  else cur={from:true,q:tx('q1.dict',{n:fmt(r.n)}),steps:[tx('s1d'),`${fmt(r.n)} ÷ 8 ≈ ${fmt(r.n/8,1)}`],ans:tx('a1d',{c:fmt(r.chain)})};
  const a=pick([3,5,7]), b=pick([2,4,8]), c2=pick([1,6,9]);
  const q2={q:tx('q2',{a,b,c:c2}),steps:[`[${a}] → [${a}, ${b}] → [${a}] → [${a}, ${c2}]`,tx('s2')],ans:tx('a2',{x:c2})};
  const q3={q:tx('q3',{a,b,c:c2}),steps:[`[${a}] → [${a}, ${b}] → [${b}] → [${b}, ${c2}]`,tx('s3')],ans:tx('a3',{x:b})};
  const n4=pick([7,15,31,63,127,255,1000]);
  const q4={q:tx('q4',{n:n4}),steps:[`2^${depth(n4)} − 1 = ${Math.pow(2,depth(n4))-1} ≥ ${n4}`,tx('s4')],ans:tx('a4',{d:depth(n4),n:n4})};
  const n5=pick([100,1000,10000]);
  const q5={q:tx('q5',{n:n5}),steps:[tx('s5a',{n:n5}),tx('s5b',{d:depth(n5)})],ans:tx('a5',{n:n5,d:depth(n5)})};
  const w6=pick([0,1,2,3]);
  const q6={q:tx('q6.'+w6),steps:[tx('s6a'),tx('s6b')],ans:tx('a6.'+w6)};
  if(id==='traverse'||id==='rpn'){ const S7=pick([[40,20,60,10,30],[8,3,10,1,6],[15,9,22,4,12],[25,15,35,30,40]]), B7=bstBuild(S7.slice(0,4),S7[4]);
    const q7={q:tx('q7',{s:S7.join(', ')}),steps:[tx('c.pre')+': '+B7.pre.join(', '),tx('c.post')+': '+B7.post.join(', ')],ans:tx('c.ino')+': '+B7.ino.join(', ')};
    const a8=rint(2,9), b8=rint(2,9), c8=rint(2,5), T8=[a8,b8,c8,'×','+'];
    const q8={q:tx('q8',{e:T8.join(' ')}),steps:[`${b8} × ${c8} = ${b8*c8}`,`${a8} + ${b8*c8} = ${a8+b8*c8}`,tx('s8',{i:a8+' + '+b8+' × '+c8})],ans:fmt(a8+b8*c8)};
    return id==='traverse'?[cur,q7,q8,q2,q4,q6]:[cur,q8,q7,q2,q3,q6]; }
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const bare=nums.filter(n=>!n.kind); if(!bare.length) return;
  setP('n',bare[0].v); bare[0].kind='used'; if(bare[1]){ setP('k',bare[1].v); bare[1].kind='used'; } },
tests:[
  ["en","data structures: list of 10 roll numbers, find 7 by linear search","list",{"n":10,"k":7}],
  ["en","stack of plates: push 6, pop 2, last in first out","stack",{"n":6,"k":2}],
  ["en","queue at the ticket counter: 8 people join, 3 served, first in first out","queue",{"n":8,"k":3}],
  ["en","binary search tree with 15 keys, find 11","tree",{"n":15,"k":11}],
  ["en","dictionary hash map: phone contacts lookup by key","dict",{}],
  ["es","estructuras de datos: pila de platos, 6 platos y quitar 2","stack",{"n":6,"k":2}],
  ["es","estructuras de datos: cola en la taquilla, 8 personas","queue",{"n":8}],
  ["hi","डेटा संरचना: बाइनरी खोज वृक्ष, 15 कुंजियाँ","tree",{"n":15}],
  ["hi","डेटा संरचना: शब्दकोश, कुंजी से मान खोजना","dict",{}],
  ["te","దత్తాంశ నిర్మాణాలు: 10 రోల్ నంబర్ల జాబితా","list",{"n":10}],
  ["te","దత్తాంశ నిర్మాణాలు: టికెట్ కౌంటర్ వద్ద క్యూ","queue",{}],
  ["ta","தரவுக் கட்டமைப்பு: தட்டுகளின் அடுக்கு","stack",{}],
  ["ta","தரவுக் கட்டமைப்பு: இரும தேடல் மரம்","tree",{}],
  ["kn","ದತ್ತಾಂಶ ರಚನೆ: ನಿಘಂಟು, ಕೀಲಿಯಿಂದ ಹುಡುಕು","dict",{}],
  ["kn","ದತ್ತಾಂಶ ರಚನೆ: 10 ಹಾಜರಿ ಸಂಖ್ಯೆಗಳ ಪಟ್ಟಿ","list",{"n":10}],
  ["en","tree traversal: pre-order, in-order and post-order of a binary search tree with 7 keys, then insert 65","traverse",{"n":7,"k":65}],
  ["en","reverse polish notation: evaluate 6 2 + 3 × 4 − with a stack","rpn",{"n":6,"k":2}],
  ["es","recorrido en preorden, inorden y postorden de un árbol binario de 9 claves","traverse",{"n":9}],
  ["es","notación polaca inversa: evaluar 5 3 + 3 × 4 − con una pila","rpn",{"n":5,"k":3}],
  ["hi","वृक्ष भ्रमण: 7 कुंजियों वाले खोज वृक्ष का पूर्व-क्रम, मध्य-क्रम और पश्च-क्रम","traverse",{"n":7}],
  ["hi","विपरीत पोलिश संकेतन: ढेर से 6 2 + 3 × 4 − का मान","rpn",{"n":6,"k":2}],
  ["te","వృక్ష సంచారం: 9 కీల శోధన వృక్షం ముందు-క్రమం, మధ్య-క్రమం","traverse",{"n":9}],
  ["te","రివర్స్ పోలిష్ సంకేతం: 4 5 + 3 × 4 − విలువ","rpn",{"n":4,"k":5}],
  ["ta","மரப் பயணம்: 7 சாவிகள் கொண்ட தேடல் மரத்தின் முன்-வரிசை, இடை-வரிசை","traverse",{"n":7}],
  ["ta","தலைகீழ் போலிஷ் குறியீடு: 6 2 + 3 × 4 − மதிப்பு","rpn",{"n":6,"k":2}],
  ["kn","ವೃಕ್ಷ ಸಂಚಾರ: 9 ಕೀಲಿಗಳ ಹುಡುಕು ವೃಕ್ಷದ ಪೂರ್ವ-ಕ್ರಮ, ಮಧ್ಯ-ಕ್ರಮ","traverse",{"n":9}],
  ["kn","ವಿಲೋಮ ಪೋಲಿಷ್ ಸಂಕೇತ: 6 2 + 3 × 4 − ಮೌಲ್ಯ","rpn",{"n":6,"k":2}]
],
i18n:{
 en:{
  "ex.traverse":"🌲 Tree traversal: insert and visit","ex.rpn":"🧮 Reverse Polish: calculator stack","v.ins":"inserted key","v.cmp":"comparisons","v.infix":"ordinary (infix) form","v.rpn":"Reverse Polish form","v.res":"value","v.maxs":"most items on the stack","c.pre":"pre-order","c.ino":"in-order","c.post":"post-order","c.found":"{k} is already in the tree: found after {s} comparisons","c.insert":"insert {k}: {s} comparisons, then it hangs as a new leaf","c.stackw":"stack","k.traverse1":"pre: node → left → right","k.traverse2":"in: left → node → right","k.traverse3":"post: left → right → node","k.traverse4":"insert {k}: go down, fill the gap","k.rpn1":"read the next token","k.rpn2":"number: push it","k.rpn3":"operator: pop b, pop a, push a op b","k.rpn4":"end: the answer is on top","c.cost.traverse":"visit all {n} nodes once; insert {s} steps","c.cost.rpn":"{s} tokens, 1 stack step each","c.use.traverse":"in-order lists the keys sorted","c.use.rpn":"use: calculators, compilers","t1.tri":"Inserting {k}: compare along {p} ({c} comparisons), then hang it as a new leaf. The tree now has {m} keys on {h} levels.","t1.trf":"{k} is already in the tree: the search path {p} finds it after {c} comparisons, so nothing is added.","t2.traverse":"All three traversals are depth-first: pre-order visits a node before its two subtrees, in-order between them, post-order after them.","t3.traverse":"In-order on a binary search tree always lists the keys in ascending order, a quick check that the tree is right.","t5.traverse":"Pre-order copies a tree or prints a folder outline; post-order deletes a tree or adds up folder sizes; in-order prints an index in order.","t1.rpn":"{e} is Reverse Polish notation: each operator comes after its two operands. The stack gives {v} and never holds more than {x} items.","t2.rpn":"Numbers are pushed. An operator pops the top two (the first pop is the right-hand operand), works them out and pushes the result.","t3.rpn":"Reverse Polish needs no brackets and no precedence rules: the order of the tokens already says what to do first.","t5.rpn":"Some calculators, the Java virtual machine and many compilers evaluate expressions with a stack in this way.","q1.traverse":"On the board: keys {s} are inserted in that order into an empty binary search tree. Write its pre-order, in-order and post-order traversals.","a1tr":"in-order {s} (sorted)","q1.rpn":"On the board: evaluate the Reverse Polish expression {e} with a stack. Show the stack after each token.","q7":"Insert {s} in that order into an empty binary search tree. Give its pre-order and post-order traversals. What does in-order give?","q8":"Evaluate the Reverse Polish expression {e}.","s8":"the same as the infix expression {i}",
  "name":"Data Structures: Lists, Stacks, Queues, Trees and Dictionaries",
  "fsub":"how a program stores many values; each structure makes some operations fast: list index 1 step, stack and queue 1 step, balanced tree ≈ log₂ n steps, dictionary ≈ 1 step",
  "idea":"A data structure is a way to organise values so that the operations we need are quick. A list keeps order and gives any position at once; a stack adds and removes at the top (last in, first out); a queue adds at the back and serves the front (first in, first out); a search tree halves the choices at each step; a dictionary jumps straight to a value by its key.",
  "p.n":"number of items n","p.k":"item to find / items removed",
  "ex.list":"📋 List: class register","ex.stack":"🍽️ Stack: plates and undo","ex.queue":"🎫 Queue: ticket counter","ex.tree":"🌳 Search tree: library shelf numbers","ex.dict":"📒 Dictionary: phone contacts",
  "v.items":"items in the list","v.find":"looking for","v.lin":"steps to search","v.idx":"steps to get [i]","v.pushed":"plates pushed","v.popped":"plates popped","v.top":"top plate","v.cost":"steps per operation","v.joined":"people joined","v.served":"people served","v.front":"front of queue","v.keys":"keys in the tree","v.path":"steps on the path","v.depth":"levels","v.entries":"entries","v.buckets":"buckets","v.chain":"longest bucket ≈",
  "c.scan":"search: check one by one → {s} steps","c.direct":"get by index: 1 step","c.get":"list[6]","c.top":"⬅ top","c.lifo":"last in, first out","c.front":"front","c.back":"back","c.counter":"counter","c.fifo":"first in, first out","c.empty":"empty",
  "c.deeper":"{d} levels in all (first 4 shown)","c.path":"path: {s} steps","c.hash":"key → bucket {b}","c.code":"step-through code",
  "f1":"","c.f1":"mango","c.f2":"apple","c.f3":"banana","c.f4":"guava","c.f5":"grapes","c.f6":"lemon","c.f7":"melon","c.f8":"papaya","c.f9":"orange","c.f10":"cherry",
  "k.list1":"for i from 0 to n − 1","k.list2":"  if list[i] = {k}: stop, found","k.list3":"get list[6] in one step","k.list4":"add new item at the end",
  "k.stack1":"push plate on top (repeat {n})","k.stack2":"pop the top plate","k.stack3":"peek: look at the top","k.stack4":"undo = pop the last action",
  "k.queue1":"join: add at the back","k.queue2":"serve: remove from the front","k.queue3":"front waits longest","k.queue4":"printer jobs wait the same way",
  "k.tree1":"start at the root","k.tree2":"if {k} < node: go left, else right","k.tree3":"stop when node = {k}","k.tree4":"each step halves what is left",
  "k.dict1":"bucket ← hash(key) mod 8","k.dict2":"go straight to that bucket","k.dict3":"read the value for the key","k.dict4":"add: put key and value in its bucket",
  "c.cost.list":"search up to n = {n} steps; index 1 step","c.cost.stack":"push and pop: 1 step each","c.cost.queue":"join and serve: 1 step each","c.cost.tree":"about log₂ n steps: here {s}","c.cost.dict":"about 1 step (bucket length ≈ {s})",
  "c.use.list":"use: ordered data, index by position","c.use.stack":"use: undo, back button, nested brackets","c.use.queue":"use: waiting lines, print jobs, messages","c.use.tree":"use: sorted data, fast search, folders","c.use.dict":"use: look up by name, word or ID",
  "t1.list":"{n} items. Searching for {k} checks them one by one: {l} steps. Getting item [6] by its position takes 1 step.",
  "t1.stack":"{n} plates pushed, {p} popped. The top is now plate #{t}: the last one in is the first one out.",
  "t1.queue":"{n} people joined; {p} have been served, so person #{f} is now at the front: first in, first out.",
  "t1.tree":"A balanced search tree with {n} keys has {d} levels. Finding {kk} takes {s} steps because each step goes left or right and halves the choices.",
  "t1.dict":"{n} contacts spread over 8 buckets: the key is turned into a bucket number, so a lookup checks about {c} entries, not all {n}.",
  "t2.list":"Lists are simple and keep order, but searching a long unsorted list is slow (up to n steps).",
  "t2.stack":"A stack only touches its top, so push and pop take 1 step whatever its size.",
  "t2.queue":"A queue is fair: whoever waited longest is served next. Both ends take 1 step.",
  "t2.tree":"Doubling the keys adds only 1 level: 1000 keys need about 10 steps, a million about 20.",
  "t2.dict":"Good hash functions spread keys evenly; two keys in one bucket is a collision and costs a little extra.",
  "t3":"Compare: list search ≈ n, tree search ≈ log₂ n, dictionary ≈ 1. Choosing the structure often matters more than a faster computer.",
  "t4":"Ask: which structure for a browser's back button? For a printer? For a phone book? Why?",
  "t5.list":"Your class register is a list: roll number = position.","t5.stack":"Undo in a drawing app pops the last action off a stack.","t5.queue":"Bus stops, canteen lines and shared printers all use queues.","t5.tree":"Library shelf numbers and computer folders form trees.","t5.dict":"Phone contacts and word dictionaries map a key to a value.",
  "q1.list":"On the board: an unsorted list of {n} roll numbers. How many checks does a linear search need to find {k}?","s1l":"check from the start: {l} items","s1m":"getting a known position needs just 1 step","a1l":"{l} checks",
  "q1.stack":"On the board: plates #1 … #{n} are pushed, then {p} are popped. Which plate is on top?","s1s":"pop removes the most recent plates first","a1s":"plate #{t}",
  "q1.queue":"On the board: people #1 … #{n} join a queue, then {p} are served. Who is at the front?","s1q":"serving removes from the front, oldest first","a1q":"person #{f}",
  "q1.tree":"On the board: a balanced search tree holds keys 1 … {n}. Which keys do you visit to find {k}?","s1t":"the tree has {d} levels","a1t":"{s} steps",
  "q1.dict":"On the board: {n} contacts in a dictionary with 8 buckets. About how many entries does one lookup check?","s1d":"the key's hash picks one bucket","a1d":"about {c}",
  "q2":"A stack: push {a}, push {b}, pop, push {c}. What is on top?","s2":"pop takes the newest item","a2":"{x}",
  "q3":"A queue: join {a}, join {b}, serve, join {c}. Who is at the front?","s3":"serve takes the oldest item","a3":"{x}",
  "q4":"A balanced search tree holds {n} keys. At most how many steps to find any key?","s4":"each level doubles the number of keys","a4":"{d} steps for {n} keys",
  "q5":"Search a sorted list of {n} names: linear search or a search tree? Compare the worst-case steps.","s5a":"linear: up to {n} steps","s5b":"tree: about {d} steps","a5":"{n} vs about {d}: use the tree",
  "q6.0":"Which data structure fits a browser's back button?","q6.1":"Which data structure fits jobs waiting for a printer?","q6.2":"Which data structure fits looking up a word's meaning?","q6.3":"Which data structure fits a sorted list you search very often?",
  "s6a":"Ask which item must come out next, or how we look items up.","s6b":"Match: newest out → stack, oldest out → queue, by key → dictionary, sorted search → tree.",
  "a6.0":"stack","a6.1":"queue","a6.2":"dictionary","a6.3":"search tree"
 },
 es:{
  "ex.traverse":"🌲 Recorrido de árbol: insertar y visitar","ex.rpn":"🧮 Notación polaca inversa: pila de calculadora","v.ins":"clave insertada","v.cmp":"comparaciones","v.infix":"forma habitual (infija)","v.rpn":"forma polaca inversa","v.res":"valor","v.maxs":"máximo de elementos en la pila","c.pre":"preorden","c.ino":"inorden","c.post":"postorden","c.found":"{k} ya está en el árbol: se halla tras {s} comparaciones","c.insert":"insertar {k}: {s} comparaciones y queda como hoja nueva","c.stackw":"pila","k.traverse1":"pre: nodo → izq. → der.","k.traverse2":"in: izq. → nodo → der.","k.traverse3":"post: izq. → der. → nodo","k.traverse4":"insertar {k}: bajar y llenar el hueco","k.rpn1":"leer el siguiente símbolo","k.rpn2":"número: apilarlo","k.rpn3":"operador: sacar b, sacar a, apilar a op b","k.rpn4":"fin: el resultado está arriba","c.cost.traverse":"visita los {n} nodos una vez; insertar {s} pasos","c.cost.rpn":"{s} símbolos, 1 paso de pila cada uno","c.use.traverse":"inorden da las claves ordenadas","c.use.rpn":"uso: calculadoras, compiladores","t1.tri":"Insertar {k}: comparar a lo largo de {p} ({c} comparaciones) y colgarlo como hoja nueva. El árbol tiene ahora {m} claves en {h} niveles.","t1.trf":"{k} ya está en el árbol: el camino de búsqueda {p} lo encuentra tras {c} comparaciones, así que no se añade nada.","t2.traverse":"Los tres recorridos son en profundidad: el preorden visita el nodo antes de sus dos subárboles, el inorden entre ellos y el postorden después.","t3.traverse":"El inorden de un árbol binario de búsqueda siempre da las claves en orden creciente: una comprobación rápida de que el árbol está bien.","t5.traverse":"El preorden copia un árbol o imprime el esquema de carpetas; el postorden borra un árbol o suma tamaños de carpetas; el inorden imprime un índice ordenado.","t1.rpn":"{e} está en notación polaca inversa: cada operador va después de sus dos operandos. La pila da {v} y nunca guarda más de {x} elementos.","t2.rpn":"Los números se apilan. Un operador saca los dos de arriba (el primero que sale es el operando derecho), opera y apila el resultado.","t3.rpn":"La notación polaca inversa no necesita paréntesis ni reglas de prioridad: el orden de los símbolos ya dice qué hacer primero.","t5.rpn":"Algunas calculadoras, la máquina virtual de Java y muchos compiladores evalúan expresiones con una pila de esta forma.","q1.traverse":"En la pizarra: las claves {s} se insertan en ese orden en un árbol binario de búsqueda vacío. Escribe su preorden, inorden y postorden.","a1tr":"inorden {s} (ordenado)","q1.rpn":"En la pizarra: evalúa la expresión polaca inversa {e} con una pila. Muestra la pila tras cada símbolo.","q7":"Inserta {s} en ese orden en un árbol binario de búsqueda vacío. Da su preorden y su postorden. ¿Qué da el inorden?","q8":"Evalúa la expresión polaca inversa {e}.","s8":"igual que la expresión infija {i}",
  "name":"Estructuras de datos: listas, pilas, colas, árboles y diccionarios",
  "fsub":"cómo guarda un programa muchos valores; cada estructura hace rápidas algunas operaciones: índice de lista 1 paso, pila y cola 1 paso, árbol equilibrado ≈ log₂ n pasos, diccionario ≈ 1 paso",
  "idea":"Una estructura de datos organiza los valores para que las operaciones que necesitamos sean rápidas. Una lista guarda el orden y da cualquier posición al instante; una pila añade y quita arriba (último en entrar, primero en salir); una cola añade al final y atiende al frente (primero en entrar, primero en salir); un árbol de búsqueda divide las opciones a la mitad en cada paso; un diccionario salta directo a un valor por su clave.",
  "p.n":"número de elementos n","p.k":"elemento buscado / elementos quitados",
  "ex.list":"📋 Lista: registro de clase","ex.stack":"🍽️ Pila: platos y deshacer","ex.queue":"🎫 Cola: taquilla","ex.tree":"🌳 Árbol de búsqueda: estantes de biblioteca","ex.dict":"📒 Diccionario: contactos del teléfono",
  "v.items":"elementos en la lista","v.find":"buscando","v.lin":"pasos para buscar","v.idx":"pasos para leer [i]","v.pushed":"platos apilados","v.popped":"platos quitados","v.top":"plato de arriba","v.cost":"pasos por operación","v.joined":"personas en fila","v.served":"personas atendidas","v.front":"primero de la cola","v.keys":"claves en el árbol","v.path":"pasos del camino","v.depth":"niveles","v.entries":"entradas","v.buckets":"casillas","v.chain":"casilla más larga ≈",
  "c.scan":"buscar: uno por uno → {s} pasos","c.direct":"leer por índice: 1 paso","c.get":"lista[6]","c.top":"⬅ arriba","c.lifo":"último en entrar, primero en salir","c.front":"frente","c.back":"final","c.counter":"taquilla","c.fifo":"primero en entrar, primero en salir","c.empty":"vacía",
  "c.deeper":"{d} niveles en total (se ven 4)","c.path":"camino: {s} pasos","c.hash":"clave → casilla {b}","c.code":"código paso a paso",
  "f1":"","c.f1":"mango","c.f2":"manzana","c.f3":"plátano","c.f4":"guayaba","c.f5":"uvas","c.f6":"limón","c.f7":"melón","c.f8":"papaya","c.f9":"naranja","c.f10":"cereza",
  "k.list1":"para i desde 0 hasta n − 1","k.list2":"  si lista[i] = {k}: parar, encontrado","k.list3":"leer lista[6] en un paso","k.list4":"añadir un elemento al final",
  "k.stack1":"apilar plato arriba (repetir {n})","k.stack2":"quitar el plato de arriba","k.stack3":"mirar el de arriba","k.stack4":"deshacer = quitar la última acción",
  "k.queue1":"entrar: añadir al final","k.queue2":"atender: quitar del frente","k.queue3":"el del frente esperó más","k.queue4":"los trabajos de impresión esperan igual",
  "k.tree1":"empezar en la raíz","k.tree2":"si {k} < nodo: izquierda, si no derecha","k.tree3":"parar cuando nodo = {k}","k.tree4":"cada paso divide a la mitad lo que queda",
  "k.dict1":"casilla ← hash(clave) mod 8","k.dict2":"ir directo a esa casilla","k.dict3":"leer el valor de la clave","k.dict4":"añadir: poner clave y valor en su casilla",
  "c.cost.list":"buscar hasta n = {n} pasos; índice 1 paso","c.cost.stack":"apilar y quitar: 1 paso cada uno","c.cost.queue":"entrar y atender: 1 paso cada uno","c.cost.tree":"unos log₂ n pasos: aquí {s}","c.cost.dict":"cerca de 1 paso (casilla ≈ {s})",
  "c.use.list":"uso: datos en orden, acceso por posición","c.use.stack":"uso: deshacer, botón atrás, paréntesis","c.use.queue":"uso: filas, impresión, mensajes","c.use.tree":"uso: datos ordenados, búsqueda, carpetas","c.use.dict":"uso: buscar por nombre, palabra o código",
  "t1.list":"{n} elementos. Buscar {k} los revisa uno a uno: {l} pasos. Leer el elemento [6] por su posición lleva 1 paso.",
  "t1.stack":"{n} platos apilados, {p} quitados. Arriba está el plato #{t}: el último en entrar es el primero en salir.",
  "t1.queue":"{n} personas en la fila; se atendió a {p}, así que la persona #{f} está al frente: primero en entrar, primero en salir.",
  "t1.tree":"Un árbol equilibrado con {n} claves tiene {d} niveles. Hallar {kk} lleva {s} pasos porque cada paso va a izquierda o derecha y parte las opciones a la mitad.",
  "t1.dict":"{n} contactos repartidos en 8 casillas: la clave se convierte en un número de casilla, así que una búsqueda revisa unas {c} entradas, no las {n}.",
  "t2.list":"Las listas son sencillas y guardan el orden, pero buscar en una lista larga sin ordenar es lento (hasta n pasos).",
  "t2.stack":"Una pila solo toca su cima, así que apilar y quitar llevan 1 paso sea cual sea su tamaño.",
  "t2.queue":"Una cola es justa: atiende primero a quien más esperó. Ambos extremos llevan 1 paso.",
  "t2.tree":"Duplicar las claves añade solo 1 nivel: 1000 claves necesitan unos 10 pasos, un millón unos 20.",
  "t2.dict":"Una buena función hash reparte las claves; dos claves en una casilla son una colisión y cuestan un poco más.",
  "t3":"Compara: buscar en lista ≈ n, en árbol ≈ log₂ n, en diccionario ≈ 1. Elegir la estructura suele importar más que un ordenador más rápido.",
  "t4":"Pregunta: ¿qué estructura para el botón atrás del navegador? ¿Para una impresora? ¿Para una agenda? ¿Por qué?",
  "t5.list":"El registro de clase es una lista: número de lista = posición.","t5.stack":"Deshacer en una app de dibujo quita la última acción de una pila.","t5.queue":"Paradas de autobús, filas del comedor e impresoras compartidas usan colas.","t5.tree":"Los estantes de la biblioteca y las carpetas del ordenador forman árboles.","t5.dict":"Los contactos y los diccionarios relacionan una clave con un valor.",
  "q1.list":"En la pizarra: una lista sin ordenar de {n} números de lista. ¿Cuántas comprobaciones necesita una búsqueda lineal para hallar {k}?","s1l":"revisar desde el principio: {l} elementos","s1m":"leer una posición conocida lleva solo 1 paso","a1l":"{l} comprobaciones",
  "q1.stack":"En la pizarra: se apilan los platos #1 … #{n} y luego se quitan {p}. ¿Qué plato queda arriba?","s1s":"quitar saca primero los platos más recientes","a1s":"plato #{t}",
  "q1.queue":"En la pizarra: las personas #1 … #{n} hacen cola y se atiende a {p}. ¿Quién está al frente?","s1q":"atender quita del frente, el más antiguo primero","a1q":"persona #{f}",
  "q1.tree":"En la pizarra: un árbol de búsqueda equilibrado guarda las claves 1 … {n}. ¿Qué claves visitas para hallar {k}?","s1t":"el árbol tiene {d} niveles","a1t":"{s} pasos",
  "q1.dict":"En la pizarra: {n} contactos en un diccionario de 8 casillas. ¿Unas cuántas entradas revisa una búsqueda?","s1d":"el hash de la clave elige una casilla","a1d":"unas {c}",
  "q2":"Una pila: apilar {a}, apilar {b}, quitar, apilar {c}. ¿Qué queda arriba?","s2":"quitar saca el elemento más nuevo","a2":"{x}",
  "q3":"Una cola: entra {a}, entra {b}, atender, entra {c}. ¿Quién está al frente?","s3":"atender saca el elemento más antiguo","a3":"{x}",
  "q4":"Un árbol de búsqueda equilibrado guarda {n} claves. ¿Como mucho cuántos pasos para hallar cualquier clave?","s4":"cada nivel duplica el número de claves","a4":"{d} pasos para {n} claves",
  "q5":"Buscar en una lista ordenada de {n} nombres: ¿búsqueda lineal o árbol de búsqueda? Compara el peor caso.","s5a":"lineal: hasta {n} pasos","s5b":"árbol: unos {d} pasos","a5":"{n} frente a unos {d}: usa el árbol",
  "q6.0":"¿Qué estructura encaja con el botón atrás del navegador?","q6.1":"¿Qué estructura encaja con trabajos esperando a la impresora?","q6.2":"¿Qué estructura encaja con buscar el significado de una palabra?","q6.3":"¿Qué estructura encaja con una lista ordenada que buscas muy a menudo?",
  "s6a":"Pregunta qué elemento sale después o cómo se busca.","s6b":"Relaciona: sale el más nuevo → pila, el más antiguo → cola, por clave → diccionario, búsqueda ordenada → árbol.",
  "a6.0":"pila","a6.1":"cola","a6.2":"diccionario","a6.3":"árbol de búsqueda"
 },
 hi:{
  "ex.traverse":"🌲 वृक्ष भ्रमण: जोड़ना और देखना","ex.rpn":"🧮 विपरीत पोलिश संकेतन: कैलकुलेटर का ढेर","v.ins":"जोड़ी गई कुंजी","v.cmp":"तुलनाएँ","v.infix":"सामान्य (मध्य-संकारक) रूप","v.rpn":"विपरीत पोलिश रूप","v.res":"मान","v.maxs":"ढेर में अधिकतम वस्तुएँ","c.pre":"पूर्व-क्रम","c.ino":"मध्य-क्रम","c.post":"पश्च-क्रम","c.found":"{k} पहले से वृक्ष में है: {s} तुलनाओं के बाद मिला","c.insert":"{k} जोड़ो: {s} तुलनाएँ, फिर यह नई पत्ती बनता है","c.stackw":"ढेर","k.traverse1":"पूर्व: गाँठ → बायाँ → दायाँ","k.traverse2":"मध्य: बायाँ → गाँठ → दायाँ","k.traverse3":"पश्च: बायाँ → दायाँ → गाँठ","k.traverse4":"{k} जोड़ो: नीचे जाओ, खाली जगह भरो","k.rpn1":"अगला प्रतीक पढ़ो","k.rpn2":"संख्या: ढेर पर रखो","k.rpn3":"संकारक: b निकालो, a निकालो, a op b रखो","k.rpn4":"अंत: उत्तर सबसे ऊपर","c.cost.traverse":"सभी {n} गाँठें एक बार; जोड़ना {s} चरण","c.cost.rpn":"{s} प्रतीक, हर एक पर ढेर का 1 चरण","c.use.traverse":"मध्य-क्रम कुंजियाँ क्रम में देता है","c.use.rpn":"उपयोग: कैलकुलेटर, संकलक","t1.tri":"{k} जोड़ना: {p} के साथ तुलना करो ({c} तुलनाएँ), फिर इसे नई पत्ती बना दो। अब वृक्ष में {m} कुंजियाँ और {h} स्तर हैं।","t1.trf":"{k} पहले से वृक्ष में है: खोज पथ {p} इसे {c} तुलनाओं में पा लेता है, इसलिए कुछ नहीं जुड़ता।","t2.traverse":"तीनों भ्रमण गहराई-प्रथम हैं: पूर्व-क्रम गाँठ को उसके दोनों उप-वृक्षों से पहले देखता है, मध्य-क्रम उनके बीच, पश्च-क्रम उनके बाद।","t3.traverse":"बाइनरी खोज वृक्ष का मध्य-क्रम हमेशा कुंजियों को बढ़ते क्रम में देता है: वृक्ष सही है, इसकी त्वरित जाँच।","t5.traverse":"पूर्व-क्रम वृक्ष की प्रतिलिपि बनाता है या फ़ोल्डरों की रूपरेखा छापता है; पश्च-क्रम वृक्ष मिटाता है या फ़ोल्डरों का आकार जोड़ता है; मध्य-क्रम क्रमबद्ध सूची छापता है।","t1.rpn":"{e} विपरीत पोलिश संकेतन है: हर संकारक अपने दो संकार्यों के बाद आता है। ढेर से {v} मिलता है और उसमें कभी {x} से अधिक वस्तुएँ नहीं होतीं।","t2.rpn":"संख्याएँ ढेर पर रखी जाती हैं। संकारक ऊपर की दो निकालता है (पहली निकली दायाँ संकार्य है), हल करता है और परिणाम रखता है।","t3.rpn":"विपरीत पोलिश में कोष्ठक या वरीयता नियम नहीं चाहिए: प्रतीकों का क्रम ही बताता है कि पहले क्या करना है।","t5.rpn":"कुछ कैलकुलेटर, जावा आभासी मशीन और कई संकलक व्यंजकों का मान इसी तरह ढेर से निकालते हैं।","q1.traverse":"बोर्ड पर: कुंजियाँ {s} इसी क्रम में एक खाली बाइनरी खोज वृक्ष में जोड़ी जाती हैं। उसका पूर्व-क्रम, मध्य-क्रम और पश्च-क्रम लिखो।","a1tr":"मध्य-क्रम {s} (क्रमबद्ध)","q1.rpn":"बोर्ड पर: विपरीत पोलिश व्यंजक {e} का मान ढेर से निकालो। हर प्रतीक के बाद ढेर दिखाओ।","q7":"{s} को इसी क्रम में एक खाली बाइनरी खोज वृक्ष में जोड़ो। पूर्व-क्रम और पश्च-क्रम लिखो। मध्य-क्रम क्या देता है?","q8":"विपरीत पोलिश व्यंजक {e} का मान निकालो।","s8":"मध्य-संकारक व्यंजक {i} के बराबर",
  "name":"डेटा संरचनाएँ: सूची, ढेर, कतार, वृक्ष और शब्दकोश",
  "fsub":"प्रोग्राम कई मान कैसे रखता है; हर संरचना कुछ काम तेज़ करती है: सूची का स्थान 1 चरण, ढेर और कतार 1 चरण, संतुलित वृक्ष ≈ lo⁠g₂ n चरण, शब्दकोश ≈ 1 चरण",
  "idea":"डेटा संरचना मानों को ऐसे रखने का तरीका है कि ज़रूरी काम जल्दी हों। सूची क्रम रखती है और कोई भी स्थान तुरंत देती है; ढेर ऊपर जोड़ता और हटाता है (अंतिम आया, पहले गया); कतार पीछे जोड़ती और आगे से सेवा देती है (पहले आया, पहले गया); खोज वृक्ष हर चरण में विकल्प आधे करता है; शब्दकोश कुंजी से सीधे मान पर पहुँचता है।",
  "p.n":"वस्तुओं की संख्या n","p.k":"खोजी जाने वाली / हटाई गई वस्तुएँ",
  "ex.list":"📋 सूची: कक्षा रजिस्टर","ex.stack":"🍽️ ढेर: प्लेटें और पूर्ववत","ex.queue":"🎫 कतार: टिकट खिड़की","ex.tree":"🌳 खोज वृक्ष: पुस्तकालय की अलमारी संख्या","ex.dict":"📒 शब्दकोश: फ़ोन संपर्क",
  "v.items":"सूची में वस्तुएँ","v.find":"खोज रहे हैं","v.lin":"खोजने के चरण","v.idx":"[i] पाने के चरण","v.pushed":"रखी गई प्लेटें","v.popped":"हटाई गई प्लेटें","v.top":"सबसे ऊपर की प्लेट","v.cost":"हर काम के चरण","v.joined":"कतार में आए लोग","v.served":"सेवा पाए लोग","v.front":"कतार में सबसे आगे","v.keys":"वृक्ष में कुंजियाँ","v.path":"पथ के चरण","v.depth":"स्तर","v.entries":"प्रविष्टियाँ","v.buckets":"खाने","v.chain":"सबसे लंबा खाना ≈",
  "c.scan":"खोज: एक-एक करके → {s} चरण","c.direct":"स्थान से पाना: 1 चरण","c.get":"सूची[6]","c.top":"⬅ ऊपर","c.lifo":"अंतिम आया, पहले गया","c.front":"आगे","c.back":"पीछे","c.counter":"खिड़की","c.fifo":"पहले आया, पहले गया","c.empty":"ख़ाली",
  "c.deeper":"कुल {d} स्तर (पहले 4 दिखाए)","c.path":"पथ: {s} चरण","c.hash":"कुंजी → खाना {b}","c.code":"चरण-दर-चरण कोड",
  "f1":"","c.f1":"आम","c.f2":"सेब","c.f3":"केला","c.f4":"अमरूद","c.f5":"अंगूर","c.f6":"नींबू","c.f7":"ख़रबूज़ा","c.f8":"पपीता","c.f9":"संतरा","c.f10":"चेरी",
  "k.list1":"i के लिए 0 से n − 1 तक","k.list2":"  यदि सूची[i] = {k}: रुको, मिल गया","k.list3":"सूची[6] एक चरण में पाओ","k.list4":"नई वस्तु अंत में जोड़ो",
  "k.stack1":"प्लेट ऊपर रखो ({n} बार)","k.stack2":"ऊपर की प्लेट हटाओ","k.stack3":"ऊपर वाली देखो","k.stack4":"पूर्ववत = अंतिम काम हटाओ",
  "k.queue1":"जुड़ना: पीछे जोड़ो","k.queue2":"सेवा: आगे से हटाओ","k.queue3":"आगे वाले ने सबसे देर प्रतीक्षा की","k.queue4":"प्रिंट के काम भी ऐसे ही रुकते हैं",
  "k.tree1":"जड़ से शुरू करो","k.tree2":"यदि {k} < गाँठ: बाएँ, वरना दाएँ","k.tree3":"गाँठ = {k} पर रुको","k.tree4":"हर चरण बचे हुए को आधा करता है",
  "k.dict1":"खाना ← हैश(कुंजी) मॉड 8","k.dict2":"सीधे उस खाने में जाओ","k.dict3":"कुंजी का मान पढ़ो","k.dict4":"जोड़ना: कुंजी और मान उसके खाने में रखो",
  "c.cost.list":"खोज अधिकतम n = {n} चरण; स्थान 1 चरण","c.cost.stack":"रखना और हटाना: 1-1 चरण","c.cost.queue":"जुड़ना और सेवा: 1-1 चरण","c.cost.tree":"लगभग lo⁠g₂ n चरण: यहाँ {s}","c.cost.dict":"लगभग 1 चरण (खाना ≈ {s})",
  "c.use.list":"उपयोग: क्रमबद्ध आँकड़े, स्थान से पहुँच","c.use.stack":"उपयोग: पूर्ववत, पीछे बटन, कोष्ठक","c.use.queue":"उपयोग: कतारें, प्रिंट, संदेश","c.use.tree":"उपयोग: क्रमबद्ध आँकड़े, तेज़ खोज, फ़ोल्डर","c.use.dict":"उपयोग: नाम, शब्द या पहचान से खोज",
  "t1.list":"{n} वस्तुएँ। {k} को खोजने में एक-एक करके देखते हैं: {l} चरण। स्थान [6] की वस्तु पाने में 1 चरण।",
  "t1.stack":"{n} प्लेटें रखीं, {p} हटाईं। अब ऊपर प्लेट #{t} है: जो अंत में आई वही पहले गई।",
  "t1.queue":"{n} लोग कतार में आए; {p} को सेवा मिली, इसलिए अब व्यक्ति #{f} सबसे आगे है: पहले आया, पहले गया।",
  "t1.tree":"{n} कुंजियों वाले संतुलित खोज वृक्ष में {d} स्तर हैं। {kk} खोजने में {s} चरण लगते हैं, क्योंकि हर चरण बाएँ या दाएँ जाकर विकल्प आधे करता है।",
  "t1.dict":"{n} संपर्क 8 खानों में बँटे हैं: कुंजी खाने की संख्या में बदलती है, इसलिए एक खोज लगभग {c} प्रविष्टियाँ देखती है, सभी {n} नहीं।",
  "t2.list":"सूची सरल है और क्रम रखती है, पर लंबी बिना क्रम वाली सूची में खोज धीमी है (n चरण तक)।",
  "t2.stack":"ढेर केवल ऊपर को छूता है, इसलिए रखना और हटाना आकार कुछ भी हो 1 चरण लेते हैं।",
  "t2.queue":"कतार न्यायपूर्ण है: जिसने सबसे अधिक प्रतीक्षा की उसे पहले सेवा। दोनों सिरे 1 चरण।",
  "t2.tree":"कुंजियाँ दोगुनी करने पर केवल 1 स्तर बढ़ता है: 1000 कुंजियों को लगभग 10 चरण, 10 लाख को लगभग 20।",
  "t2.dict":"अच्छा हैश फलन कुंजियों को बराबर बाँटता है; एक खाने में दो कुंजियाँ टकराव है और थोड़ा अधिक समय लेता है।",
  "t3":"तुलना करो: सूची में खोज ≈ n, वृक्ष में ≈ lo⁠g₂ n, शब्दकोश में ≈ 1। सही संरचना चुनना अक्सर तेज़ कंप्यूटर से अधिक मायने रखता है।",
  "t4":"पूछो: ब्राउज़र के पीछे बटन के लिए कौन-सी संरचना? प्रिंटर के लिए? फ़ोन बुक के लिए? क्यों?",
  "t5.list":"कक्षा रजिस्टर एक सूची है: रोल नंबर = स्थान।","t5.stack":"चित्र ऐप में पूर्ववत ढेर से अंतिम काम हटाता है।","t5.queue":"बस स्टॉप, कैंटीन की कतार और साझा प्रिंटर कतार का उपयोग करते हैं।","t5.tree":"पुस्तकालय की अलमारियाँ और कंप्यूटर के फ़ोल्डर वृक्ष बनाते हैं।","t5.dict":"फ़ोन संपर्क और शब्दकोश कुंजी को मान से जोड़ते हैं।",
  "q1.list":"बोर्ड पर: {n} रोल नंबरों की बिना क्रम वाली सूची। रैखिक खोज को {k} खोजने में कितनी जाँचें चाहिए?","s1l":"शुरू से देखो: {l} वस्तुएँ","s1m":"ज्ञात स्थान पाने में केवल 1 चरण","a1l":"{l} जाँचें",
  "q1.stack":"बोर्ड पर: प्लेटें #1 … #{n} रखी गईं, फिर {p} हटाई गईं। ऊपर कौन-सी प्लेट है?","s1s":"हटाना पहले नई प्लेटें हटाता है","a1s":"प्लेट #{t}",
  "q1.queue":"बोर्ड पर: लोग #1 … #{n} कतार में आए, फिर {p} को सेवा मिली। सबसे आगे कौन है?","s1q":"सेवा आगे से, सबसे पुराने को पहले","a1q":"व्यक्ति #{f}",
  "q1.tree":"बोर्ड पर: संतुलित खोज वृक्ष में कुंजियाँ 1 … {n}। {k} खोजने में किन कुंजियों पर जाओगे?","s1t":"वृक्ष में {d} स्तर हैं","a1t":"{s} चरण",
  "q1.dict":"बोर्ड पर: 8 खानों वाले शब्दकोश में {n} संपर्क। एक खोज लगभग कितनी प्रविष्टियाँ देखती है?","s1d":"कुंजी का हैश एक खाना चुनता है","a1d":"लगभग {c}",
  "q2":"एक ढेर: {a} रखो, {b} रखो, हटाओ, {c} रखो। ऊपर क्या है?","s2":"हटाना सबसे नई वस्तु लेता है","a2":"{x}",
  "q3":"एक कतार: {a} जुड़ा, {b} जुड़ा, सेवा, {c} जुड़ा। सबसे आगे कौन है?","s3":"सेवा सबसे पुरानी वस्तु लेती है","a3":"{x}",
  "q4":"संतुलित खोज वृक्ष में {n} कुंजियाँ हैं। किसी भी कुंजी को खोजने में अधिकतम कितने चरण?","s4":"हर स्तर कुंजियों की संख्या दोगुनी करता है","a4":"{n} कुंजियों के लिए {d} चरण",
  "q5":"{n} नामों की क्रमबद्ध सूची में खोज: रैखिक खोज या खोज वृक्ष? सबसे बुरी स्थिति के चरण तुलना करो।","s5a":"रैखिक: {n} चरण तक","s5b":"वृक्ष: लगभग {d} चरण","a5":"{n} बनाम लगभग {d}: वृक्ष लो",
  "q6.0":"ब्राउज़र के पीछे बटन के लिए कौन-सी डेटा संरचना?","q6.1":"प्रिंटर की प्रतीक्षा करते कामों के लिए कौन-सी संरचना?","q6.2":"किसी शब्द का अर्थ खोजने के लिए कौन-सी संरचना?","q6.3":"बार-बार खोजी जाने वाली क्रमबद्ध सूची के लिए कौन-सी संरचना?",
  "s6a":"पूछो अगली कौन-सी वस्तु निकलेगी, या खोज कैसे होगी।","s6b":"मिलाओ: नई पहले → ढेर, पुरानी पहले → कतार, कुंजी से → शब्दकोश, क्रमबद्ध खोज → वृक्ष।",
  "a6.0":"ढेर","a6.1":"कतार","a6.2":"शब्दकोश","a6.3":"खोज वृक्ष"
 },
 te:{
  "ex.traverse":"🌲 వృక్ష సంచారం: చేర్చడం, సందర్శించడం","ex.rpn":"🧮 రివర్స్ పోలిష్ సంకేతం: కాలిక్యులేటర్ స్టాక్","v.ins":"చేర్చిన కీ","v.cmp":"పోలికలు","v.infix":"సాధారణ (మధ్య) రూపం","v.rpn":"రివర్స్ పోలిష్ రూపం","v.res":"విలువ","v.maxs":"స్టాక్‌లో గరిష్ఠ అంశాలు","c.pre":"ముందు-క్రమం","c.ino":"మధ్య-క్రమం","c.post":"తర్వాతి-క్రమం","c.found":"{k} ఇప్పటికే వృక్షంలో ఉంది: {s} పోలికల తర్వాత దొరికింది","c.insert":"{k} చేర్చు: {s} పోలికలు, తర్వాత కొత్త ఆకుగా వేలాడుతుంది","c.stackw":"స్టాక్","k.traverse1":"ముందు: కణుపు → ఎడమ → కుడి","k.traverse2":"మధ్య: ఎడమ → కణుపు → కుడి","k.traverse3":"తర్వాత: ఎడమ → కుడి → కణుపు","k.traverse4":"{k} చేర్చు: కిందకు వెళ్లి ఖాళీ నింపు","k.rpn1":"తర్వాతి గుర్తు చదువు","k.rpn2":"సంఖ్య: స్టాక్‌పై పెట్టు","k.rpn3":"పరిక్రియ: b తీయి, a తీయి, a op b పెట్టు","k.rpn4":"చివర: జవాబు పైన ఉంది","c.cost.traverse":"అన్ని {n} కణుపులు ఒక్కసారి; చేర్చడం {s} దశలు","c.cost.rpn":"{s} గుర్తులు, ఒక్కొక్కటికి 1 స్టాక్ దశ","c.use.traverse":"మధ్య-క్రమం కీలను క్రమంలో ఇస్తుంది","c.use.rpn":"ఉపయోగం: కాలిక్యులేటర్లు, కంపైలర్లు","t1.tri":"{k} చేర్చడం: {p} వెంట పోల్చు ({c} పోలికలు), తర్వాత కొత్త ఆకుగా వేలాడదీయి. ఇప్పుడు వృక్షంలో {m} కీలు, {h} స్థాయిలు.","t1.trf":"{k} ఇప్పటికే వృక్షంలో ఉంది: శోధన దారి {p} దాన్ని {c} పోలికల్లో కనుగొంటుంది, కాబట్టి ఏమీ చేరదు.","t2.traverse":"మూడు సంచారాలూ లోతు-మొదటివి: ముందు-క్రమం కణుపును దాని రెండు ఉపవృక్షాల ముందు, మధ్య-క్రమం వాటి మధ్య, తర్వాతి-క్రమం వాటి తర్వాత చూస్తుంది.","t3.traverse":"ద్విశాఖ శోధన వృక్షపు మధ్య-క్రమం ఎప్పుడూ కీలను ఆరోహణ క్రమంలో ఇస్తుంది: వృక్షం సరైనదో కాదో త్వరగా తనిఖీ.","t5.traverse":"ముందు-క్రమం వృక్షాన్ని నకలు చేస్తుంది లేదా ఫోల్డర్ల రూపురేఖ ముద్రిస్తుంది; తర్వాతి-క్రమం వృక్షాన్ని తొలగిస్తుంది లేదా ఫోల్డర్ల పరిమాణాలు కూడుతుంది; మధ్య-క్రమం క్రమ సూచిక ముద్రిస్తుంది.","t1.rpn":"{e} రివర్స్ పోలిష్ సంకేతం: ప్రతి పరిక్రియ దాని రెండు సంఖ్యల తర్వాత వస్తుంది. స్టాక్ {v} ఇస్తుంది, ఎప్పుడూ {x} కంటే ఎక్కువ అంశాలు ఉంచదు.","t2.rpn":"సంఖ్యలు స్టాక్‌పై పెడతారు. పరిక్రియ పైని రెండింటిని తీస్తుంది (మొదట తీసినది కుడి సంఖ్య), లెక్కించి ఫలితాన్ని పెడుతుంది.","t3.rpn":"రివర్స్ పోలిష్‌కు బ్రాకెట్లు, ప్రాధాన్య నియమాలు అక్కర్లేదు: గుర్తుల క్రమమే ముందు ఏం చేయాలో చెబుతుంది.","t5.rpn":"కొన్ని కాలిక్యులేటర్లు, జావా వర్చువల్ యంత్రం, చాలా కంపైలర్లు ఇలా స్టాక్‌తో సమాసాల విలువ కనుగొంటాయి.","q1.traverse":"బోర్డుపై: కీలు {s} ఈ క్రమంలో ఖాళీ ద్విశాఖ శోధన వృక్షంలో చేర్చారు. దాని ముందు-క్రమం, మధ్య-క్రమం, తర్వాతి-క్రమం రాయండి.","a1tr":"మధ్య-క్రమం {s} (క్రమంలో)","q1.rpn":"బోర్డుపై: రివర్స్ పోలిష్ సమాసం {e} విలువను స్టాక్‌తో కనుగొనండి. ప్రతి గుర్తు తర్వాత స్టాక్ చూపండి.","q7":"{s} ని ఈ క్రమంలో ఖాళీ ద్విశాఖ శోధన వృక్షంలో చేర్చండి. ముందు-క్రమం, తర్వాతి-క్రమం ఇవ్వండి. మధ్య-క్రమం ఏమి ఇస్తుంది?","q8":"రివర్స్ పోలిష్ సమాసం {e} విలువ కనుగొనండి.","s8":"మధ్య రూప సమాసం {i} కు సమానం",
  "name":"దత్తాంశ నిర్మాణాలు: జాబితా, స్టాక్, క్యూ, వృక్షం, నిఘంటువు",
  "fsub":"ప్రోగ్రామ్ చాలా విలువలను ఎలా నిల్వ చేస్తుంది; ప్రతి నిర్మాణం కొన్ని పనులను వేగం చేస్తుంది: జాబితా స్థానం 1 దశ, స్టాక్, క్యూ 1 దశ, సమతుల్య వృక్షం ≈ lo⁠g₂ n దశలు, నిఘంటువు ≈ 1 దశ",
  "idea":"దత్తాంశ నిర్మాణం అంటే మనకు కావలసిన పనులు వేగంగా జరిగేలా విలువలను అమర్చే విధానం. జాబితా క్రమాన్ని ఉంచి ఏ స్థానాన్నైనా వెంటనే ఇస్తుంది; స్టాక్ పైన చేర్చి పైనుంచే తీస్తుంది (చివర వచ్చింది ముందు పోతుంది); క్యూ వెనక చేర్చి ముందు నుంచి సేవ చేస్తుంది (ముందు వచ్చింది ముందు పోతుంది); శోధన వృక్షం ప్రతి దశలో ఎంపికలను సగం చేస్తుంది; నిఘంటువు కీ ద్వారా నేరుగా విలువకు వెళ్తుంది.",
  "p.n":"అంశాల సంఖ్య n","p.k":"వెతికే అంశం / తీసిన అంశాలు",
  "ex.list":"📋 జాబితా: తరగతి రిజిస్టర్","ex.stack":"🍽️ స్టాక్: ప్లేట్లు, రద్దు","ex.queue":"🎫 క్యూ: టికెట్ కౌంటర్","ex.tree":"🌳 శోధన వృక్షం: గ్రంథాలయ అర సంఖ్యలు","ex.dict":"📒 నిఘంటువు: ఫోన్ పరిచయాలు",
  "v.items":"జాబితాలో అంశాలు","v.find":"వెతుకుతున్నది","v.lin":"వెతకడానికి దశలు","v.idx":"[i] పొందడానికి దశలు","v.pushed":"పెట్టిన ప్లేట్లు","v.popped":"తీసిన ప్లేట్లు","v.top":"పై ప్లేట్","v.cost":"ఒక్కో పనికి దశలు","v.joined":"చేరిన వ్యక్తులు","v.served":"సేవ పొందినవారు","v.front":"క్యూ ముందు","v.keys":"వృక్షంలో కీలు","v.path":"దారిలో దశలు","v.depth":"స్థాయిలు","v.entries":"నమోదులు","v.buckets":"అరలు","v.chain":"పొడవైన అర ≈",
  "c.scan":"వెతుకు: ఒక్కొక్కటిగా → {s} దశలు","c.direct":"స్థానంతో పొందు: 1 దశ","c.get":"జాబితా[6]","c.top":"⬅ పైన","c.lifo":"చివర వచ్చింది ముందు పోతుంది","c.front":"ముందు","c.back":"వెనక","c.counter":"కౌంటర్","c.fifo":"ముందు వచ్చింది ముందు పోతుంది","c.empty":"ఖాళీ",
  "c.deeper":"మొత్తం {d} స్థాయిలు (మొదటి 4 చూపాం)","c.path":"దారి: {s} దశలు","c.hash":"కీ → అర {b}","c.code":"దశలవారీ కోడ్",
  "f1":"","c.f1":"మామిడి","c.f2":"ఆపిల్","c.f3":"అరటి","c.f4":"జామ","c.f5":"ద్రాక్ష","c.f6":"నిమ్మ","c.f7":"పుచ్చ","c.f8":"బొప్పాయి","c.f9":"నారింజ","c.f10":"చెర్రీ",
  "k.list1":"i కి 0 నుంచి n − 1 వరకు","k.list2":"  జాబితా[i] = {k} అయితే: ఆపు, దొరికింది","k.list3":"జాబితా[6] ఒక్క దశలో పొందు","k.list4":"కొత్త అంశం చివర చేర్చు",
  "k.stack1":"ప్లేట్ పైన పెట్టు ({n} సార్లు)","k.stack2":"పై ప్లేట్ తీయి","k.stack3":"పైది చూడు","k.stack4":"రద్దు = చివరి చర్య తీయి",
  "k.queue1":"చేరు: వెనక చేర్చు","k.queue2":"సేవ: ముందు నుంచి తీయి","k.queue3":"ముందున్నవారు ఎక్కువ వేచారు","k.queue4":"ముద్రణ పనులూ ఇలాగే వేచి ఉంటాయి",
  "k.tree1":"మూలం నుంచి మొదలు","k.tree2":"{k} < కణుపు అయితే ఎడమ, లేకపోతే కుడి","k.tree3":"కణుపు = {k} వద్ద ఆపు","k.tree4":"ప్రతి దశ మిగిలినదాన్ని సగం చేస్తుంది",
  "k.dict1":"అర ← హాష్(కీ) శేషం 8","k.dict2":"నేరుగా ఆ అరకు వెళ్లు","k.dict3":"కీ విలువ చదువు","k.dict4":"చేర్చు: కీ, విలువ దాని అరలో పెట్టు",
  "c.cost.list":"వెతకడం గరిష్ఠం n = {n} దశలు; స్థానం 1 దశ","c.cost.stack":"పెట్టడం, తీయడం: ఒక్కొక్కటి 1 దశ","c.cost.queue":"చేరడం, సేవ: ఒక్కొక్కటి 1 దశ","c.cost.tree":"సుమారు lo⁠g₂ n దశలు: ఇక్కడ {s}","c.cost.dict":"సుమారు 1 దశ (అర ≈ {s})",
  "c.use.list":"వాడకం: క్రమ దత్తాంశం, స్థానంతో చేరిక","c.use.stack":"వాడకం: రద్దు, వెనక్కి బటన్, బ్రాకెట్లు","c.use.queue":"వాడకం: వరుసలు, ముద్రణ, సందేశాలు","c.use.tree":"వాడకం: క్రమ దత్తాంశం, వేగ శోధన, ఫోల్డర్లు","c.use.dict":"వాడకం: పేరు, పదం, గుర్తింపుతో వెతకడం",
  "t1.list":"{n} అంశాలు. {k} కోసం వెతికితే ఒక్కొక్కటి చూస్తాం: {l} దశలు. స్థానం [6] అంశం పొందడానికి 1 దశ.",
  "t1.stack":"{n} ప్లేట్లు పెట్టాం, {p} తీశాం. ఇప్పుడు పైన ప్లేట్ #{t}: చివర వచ్చింది ముందు పోతుంది.",
  "t1.queue":"{n} మంది చేరారు; {p} మందికి సేవ అయింది, కాబట్టి ఇప్పుడు వ్యక్తి #{f} ముందున్నారు: ముందు వచ్చింది ముందు పోతుంది.",
  "t1.tree":"{n} కీల సమతుల్య శోధన వృక్షంలో {d} స్థాయిలు. {kk} కనుగొనడానికి {s} దశలు, ఎందుకంటే ప్రతి దశ ఎడమ లేదా కుడికి వెళ్లి ఎంపికలను సగం చేస్తుంది.",
  "t1.dict":"{n} పరిచయాలు 8 అరల్లో పంచబడ్డాయి: కీ అర సంఖ్యగా మారుతుంది, కాబట్టి ఒక వెతుకులాట సుమారు {c} నమోదులు చూస్తుంది, మొత్తం {n} కాదు.",
  "t2.list":"జాబితా సులభం, క్రమం ఉంచుతుంది, కానీ పొడవైన క్రమం లేని జాబితాలో వెతకడం నెమ్మది (n దశల వరకు).",
  "t2.stack":"స్టాక్ పైభాగాన్నే తాకుతుంది, కాబట్టి పరిమాణం ఎంతైనా పెట్టడం, తీయడం 1 దశ.",
  "t2.queue":"క్యూ న్యాయమైనది: ఎక్కువ వేచినవారికి ముందు సేవ. రెండు చివరలూ 1 దశ.",
  "t2.tree":"కీలు రెట్టింపైతే 1 స్థాయి మాత్రమే పెరుగుతుంది: 1000 కీలకు సుమారు 10 దశలు, 10 లక్షలకు సుమారు 20.",
  "t2.dict":"మంచి హాష్ ప్రమేయం కీలను సమంగా పంచుతుంది; ఒకే అరలో రెండు కీలు ఢీ, కొంచెం ఎక్కువ సమయం.",
  "t3":"పోల్చు: జాబితాలో వెతుకు ≈ n, వృక్షంలో ≈ lo⁠g₂ n, నిఘంటువులో ≈ 1. సరైన నిర్మాణం ఎంచుకోవడం వేగమైన కంప్యూటర్ కంటే ఎక్కువ ముఖ్యం.",
  "t4":"అడుగు: బ్రౌజర్ వెనక్కి బటన్‌కు ఏ నిర్మాణం? ప్రింటర్‌కు? ఫోన్ పుస్తకానికి? ఎందుకు?",
  "t5.list":"తరగతి రిజిస్టర్ ఒక జాబితా: రోల్ నంబర్ = స్థానం.","t5.stack":"బొమ్మల యాప్‌లో రద్దు స్టాక్ నుంచి చివరి చర్య తీస్తుంది.","t5.queue":"బస్ స్టాప్, క్యాంటీన్ వరుస, పంచుకునే ప్రింటర్ క్యూ వాడతాయి.","t5.tree":"గ్రంథాలయ అరలు, కంప్యూటర్ ఫోల్డర్లు వృక్షాలు.","t5.dict":"ఫోన్ పరిచయాలు, నిఘంటువులు కీని విలువకు జోడిస్తాయి.",
  "q1.list":"బోర్డుపై: {n} రోల్ నంబర్ల క్రమం లేని జాబితా. {k} కనుగొనడానికి రేఖీయ శోధనకు ఎన్ని తనిఖీలు?","s1l":"మొదటి నుంచి చూడు: {l} అంశాలు","s1m":"తెలిసిన స్థానం పొందడానికి 1 దశ చాలు","a1l":"{l} తనిఖీలు",
  "q1.stack":"బోర్డుపై: ప్లేట్లు #1 … #{n} పెట్టి, తర్వాత {p} తీశారు. పైన ఏ ప్లేట్?","s1s":"తీయడం కొత్త ప్లేట్లను ముందు తీస్తుంది","a1s":"ప్లేట్ #{t}",
  "q1.queue":"బోర్డుపై: వ్యక్తులు #1 … #{n} క్యూలో చేరారు, తర్వాత {p} మందికి సేవ. ముందు ఎవరు?","s1q":"సేవ ముందు నుంచి, పాతవారికి ముందు","a1q":"వ్యక్తి #{f}",
  "q1.tree":"బోర్డుపై: సమతుల్య శోధన వృక్షంలో కీలు 1 … {n}. {k} కనుగొనడానికి ఏ కీలను సందర్శిస్తావు?","s1t":"వృక్షంలో {d} స్థాయిలు","a1t":"{s} దశలు",
  "q1.dict":"బోర్డుపై: 8 అరల నిఘంటువులో {n} పరిచయాలు. ఒక వెతుకులాట సుమారు ఎన్ని నమోదులు చూస్తుంది?","s1d":"కీ హాష్ ఒక అరను ఎంచుకుంటుంది","a1d":"సుమారు {c}",
  "q2":"ఒక స్టాక్: {a} పెట్టు, {b} పెట్టు, తీయి, {c} పెట్టు. పైన ఏది?","s2":"తీయడం కొత్త అంశాన్ని తీస్తుంది","a2":"{x}",
  "q3":"ఒక క్యూ: {a} చేరు, {b} చేరు, సేవ, {c} చేరు. ముందు ఎవరు?","s3":"సేవ పాత అంశాన్ని తీస్తుంది","a3":"{x}",
  "q4":"సమతుల్య శోధన వృక్షంలో {n} కీలు. ఏ కీ కనుగొనడానికైనా గరిష్ఠం ఎన్ని దశలు?","s4":"ప్రతి స్థాయి కీల సంఖ్యను రెట్టింపు చేస్తుంది","a4":"{n} కీలకు {d} దశలు",
  "q5":"{n} పేర్ల క్రమ జాబితాలో వెతకడం: రేఖీయ శోధనా, శోధన వృక్షమా? చెత్త సందర్భం దశలు పోల్చు.","s5a":"రేఖీయ: {n} దశల వరకు","s5b":"వృక్షం: సుమారు {d} దశలు","a5":"{n} vs సుమారు {d}: వృక్షం వాడు",
  "q6.0":"బ్రౌజర్ వెనక్కి బటన్‌కు ఏ దత్తాంశ నిర్మాణం?","q6.1":"ప్రింటర్ కోసం వేచి ఉన్న పనులకు ఏ నిర్మాణం?","q6.2":"ఒక పదం అర్థం వెతకడానికి ఏ నిర్మాణం?","q6.3":"తరచుగా వెతికే క్రమ జాబితాకు ఏ నిర్మాణం?",
  "s6a":"తర్వాత ఏ అంశం బయటకు రావాలి, లేదా ఎలా వెతుకుతాం అని అడుగు.","s6b":"జత చెయ్యి: కొత్తది ముందు → స్టాక్, పాతది ముందు → క్యూ, కీతో → నిఘంటువు, క్రమ శోధన → వృక్షం.",
  "a6.0":"స్టాక్","a6.1":"క్యూ","a6.2":"నిఘంటువు","a6.3":"శోధన వృక్షం"
 },
 ta:{
  "ex.traverse":"🌲 மரப் பயணம்: சேர்த்தல், பார்வையிடல்","ex.rpn":"🧮 தலைகீழ் போலிஷ் குறியீடு: கணிப்பான் அடுக்கு","v.ins":"சேர்த்த சாவி","v.cmp":"ஒப்பீடுகள்","v.infix":"வழக்கமான (இடைச்செயலி) வடிவம்","v.rpn":"தலைகீழ் போலிஷ் வடிவம்","v.res":"மதிப்பு","v.maxs":"அடுக்கில் அதிகபட்ச உருப்படிகள்","c.pre":"முன்-வரிசை","c.ino":"இடை-வரிசை","c.post":"பின்-வரிசை","c.found":"{k} ஏற்கெனவே மரத்தில் உள்ளது: {s} ஒப்பீடுகளுக்குப் பின் கிடைத்தது","c.insert":"{k} சேர்: {s} ஒப்பீடுகள், பின் புதிய இலையாகத் தொங்கும்","c.stackw":"அடுக்கு","k.traverse1":"முன்: கணு → இடம் → வலம்","k.traverse2":"இடை: இடம் → கணு → வலம்","k.traverse3":"பின்: இடம் → வலம் → கணு","k.traverse4":"{k} சேர்: கீழே சென்று இடைவெளி நிரப்பு","k.rpn1":"அடுத்த குறியைப் படி","k.rpn2":"எண்: அடுக்கில் வை","k.rpn3":"செயலி: b எடு, a எடு, a op b வை","k.rpn4":"முடிவு: விடை மேலே","c.cost.traverse":"எல்லா {n} கணுக்களும் ஒருமுறை; சேர்த்தல் {s} படிகள்","c.cost.rpn":"{s} குறிகள், ஒவ்வொன்றுக்கும் 1 அடுக்குப் படி","c.use.traverse":"இடை-வரிசை சாவிகளை வரிசையில் தரும்","c.use.rpn":"பயன்: கணிப்பான்கள், தொகுப்பிகள்","t1.tri":"{k} சேர்த்தல்: {p} வழியே ஒப்பிடு ({c} ஒப்பீடுகள்), பின் புதிய இலையாகத் தொங்கவிடு. இப்போது மரத்தில் {m} சாவிகள், {h} நிலைகள்.","t1.trf":"{k} ஏற்கெனவே மரத்தில் உள்ளது: தேடல் பாதை {p} அதை {c} ஒப்பீடுகளில் கண்டுபிடிக்கிறது, எனவே எதுவும் சேர்வதில்லை.","t2.traverse":"மூன்று பயணங்களும் ஆழம்-முதல்: முன்-வரிசை கணுவை அதன் இரு உள்மரங்களுக்கு முன், இடை-வரிசை அவற்றின் நடுவே, பின்-வரிசை அவற்றுக்குப் பின் பார்க்கும்.","t3.traverse":"இரும தேடல் மரத்தின் இடை-வரிசை எப்போதும் சாவிகளை ஏறுவரிசையில் தரும்: மரம் சரியா என்ற விரைவுச் சோதனை.","t5.traverse":"முன்-வரிசை மரத்தை நகலெடுக்கும் அல்லது கோப்புறைகளின் வடிவத்தை அச்சிடும்; பின்-வரிசை மரத்தை நீக்கும் அல்லது கோப்புறை அளவுகளைக் கூட்டும்; இடை-வரிசை வரிசைப்பட்ட அட்டவணையை அச்சிடும்.","t1.rpn":"{e} தலைகீழ் போலிஷ் குறியீடு: ஒவ்வொரு செயலியும் அதன் இரு எண்களுக்குப் பின் வரும். அடுக்கு {v} தருகிறது; அதில் {x} க்கு மேல் உருப்படிகள் இருப்பதில்லை.","t2.rpn":"எண்கள் அடுக்கில் வைக்கப்படும். செயலி மேலே உள்ள இரண்டை எடுக்கும் (முதலில் எடுத்தது வலது எண்), கணக்கிட்டு விடையை வைக்கும்.","t3.rpn":"தலைகீழ் போலிஷுக்கு அடைப்புக்குறிகளோ முன்னுரிமை விதிகளோ தேவையில்லை: குறிகளின் வரிசையே முதலில் என்ன செய்வது எனச் சொல்கிறது.","t5.rpn":"சில கணிப்பான்கள், ஜாவா மெய்நிகர் இயந்திரம், பல தொகுப்பிகள் இப்படி அடுக்கைக் கொண்டு கோவைகளின் மதிப்பைக் காண்கின்றன.","q1.traverse":"பலகையில்: சாவிகள் {s} இந்த வரிசையில் ஒரு வெற்று இரும தேடல் மரத்தில் சேர்க்கப்படுகின்றன. அதன் முன்-வரிசை, இடை-வரிசை, பின்-வரிசையை எழுதுக.","a1tr":"இடை-வரிசை {s} (வரிசைப்படி)","q1.rpn":"பலகையில்: தலைகீழ் போலிஷ் கோவை {e} இன் மதிப்பை அடுக்கைக் கொண்டு காண்க. ஒவ்வொரு குறிக்குப் பின்னும் அடுக்கைக் காட்டுக.","q7":"{s} ஐ இந்த வரிசையில் வெற்று இரும தேடல் மரத்தில் சேர்க்கவும். முன்-வரிசையும் பின்-வரிசையும் தருக. இடை-வரிசை என்ன தரும்?","q8":"தலைகீழ் போலிஷ் கோவை {e} இன் மதிப்பைக் காண்க.","s8":"இடைச்செயலி கோவை {i} க்குச் சமம்",
  "name":"தரவுக் கட்டமைப்புகள்: பட்டியல், அடுக்கு, வரிசை, மரம், அகராதி",
  "fsub":"நிரல் பல மதிப்புகளை எப்படிச் சேமிக்கிறது; ஒவ்வொரு கட்டமைப்பும் சில செயல்களை வேகமாக்கும்: பட்டியல் நிலை 1 படி, அடுக்கு, வரிசை 1 படி, சமநிலை மரம் ≈ lo⁠g₂ n படிகள், அகராதி ≈ 1 படி",
  "idea":"தரவுக் கட்டமைப்பு என்பது நமக்குத் தேவையான செயல்கள் வேகமாக நடக்கும்படி மதிப்புகளை ஒழுங்குபடுத்தும் வழி. பட்டியல் வரிசையைக் காத்து எந்த நிலையையும் உடனே தரும்; அடுக்கு மேலே சேர்த்து மேலிருந்தே எடுக்கும் (கடைசியில் வந்தது முதலில் போகும்); வரிசை பின்னால் சேர்த்து முன்னால் சேவை செய்யும் (முதலில் வந்தது முதலில் போகும்); தேடல் மரம் ஒவ்வொரு படியிலும் தேர்வுகளைப் பாதியாக்கும்; அகராதி சாவி மூலம் நேரடியாக மதிப்புக்குச் செல்லும்.",
  "p.n":"உருப்படிகளின் எண்ணிக்கை n","p.k":"தேடும் உருப்படி / எடுத்தவை",
  "ex.list":"📋 பட்டியல்: வகுப்புப் பதிவேடு","ex.stack":"🍽️ அடுக்கு: தட்டுகளும் செயல்நீக்கமும்","ex.queue":"🎫 வரிசை: பயணச்சீட்டு மையம்","ex.tree":"🌳 தேடல் மரம்: நூலக அலமாரி எண்கள்","ex.dict":"📒 அகராதி: கைப்பேசித் தொடர்புகள்",
  "v.items":"பட்டியலில் உருப்படிகள்","v.find":"தேடுவது","v.lin":"தேடும் படிகள்","v.idx":"[i] பெறும் படிகள்","v.pushed":"வைத்த தட்டுகள்","v.popped":"எடுத்த தட்டுகள்","v.top":"மேல் தட்டு","v.cost":"ஒரு செயலுக்குப் படிகள்","v.joined":"சேர்ந்தவர்கள்","v.served":"சேவை பெற்றவர்கள்","v.front":"வரிசையின் முன்","v.keys":"மரத்தில் சாவிகள்","v.path":"பாதையில் படிகள்","v.depth":"நிலைகள்","v.entries":"பதிவுகள்","v.buckets":"அறைகள்","v.chain":"நீண்ட அறை ≈",
  "c.scan":"தேடல்: ஒவ்வொன்றாக → {s} படிகள்","c.direct":"நிலையால் பெறு: 1 படி","c.get":"பட்டியல்[6]","c.top":"⬅ மேல்","c.lifo":"கடைசியில் வந்தது முதலில் போகும்","c.front":"முன்","c.back":"பின்","c.counter":"மையம்","c.fifo":"முதலில் வந்தது முதலில் போகும்","c.empty":"காலி",
  "c.deeper":"மொத்தம் {d} நிலைகள் (முதல் 4 காட்டப்பட்டன)","c.path":"பாதை: {s} படிகள்","c.hash":"சாவி → அறை {b}","c.code":"படிப்படியான குறிமுறை",
  "f1":"","c.f1":"மாம்பழம்","c.f2":"ஆப்பிள்","c.f3":"வாழை","c.f4":"கொய்யா","c.f5":"திராட்சை","c.f6":"எலுமிச்சை","c.f7":"முலாம்","c.f8":"பப்பாளி","c.f9":"ஆரஞ்சு","c.f10":"செர்ரி",
  "k.list1":"i க்கு 0 முதல் n − 1 வரை","k.list2":"  பட்டியல்[i] = {k} எனில்: நிறுத்து, கிடைத்தது","k.list3":"பட்டியல்[6] ஒரே படியில் பெறு","k.list4":"புதிய உருப்படியை இறுதியில் சேர்",
  "k.stack1":"தட்டை மேலே வை ({n} முறை)","k.stack2":"மேல் தட்டை எடு","k.stack3":"மேலிருப்பதைப் பார்","k.stack4":"செயல்நீக்கம் = கடைசிச் செயலை எடு",
  "k.queue1":"சேர்: பின்னால் சேர்","k.queue2":"சேவை: முன்னிருந்து எடு","k.queue3":"முன்னிருப்பவர் அதிக நேரம் காத்தவர்","k.queue4":"அச்சு வேலைகளும் இப்படியே காத்திருக்கும்",
  "k.tree1":"வேரில் தொடங்கு","k.tree2":"{k} < கணு எனில் இடம், இல்லையேல் வலம்","k.tree3":"கணு = {k} இல் நிறுத்து","k.tree4":"ஒவ்வொரு படியும் மீதியைப் பாதியாக்கும்",
  "k.dict1":"அறை ← புலம்(சாவி) மீதி 8","k.dict2":"நேரடியாக அந்த அறைக்குச் செல்","k.dict3":"சாவியின் மதிப்பைப் படி","k.dict4":"சேர்: சாவியையும் மதிப்பையும் அதன் அறையில் வை",
  "c.cost.list":"தேடல் அதிகபட்சம் n = {n} படிகள்; நிலை 1 படி","c.cost.stack":"வைத்தல், எடுத்தல்: தலா 1 படி","c.cost.queue":"சேர்த்தல், சேவை: தலா 1 படி","c.cost.tree":"சுமார் lo⁠g₂ n படிகள்: இங்கே {s}","c.cost.dict":"சுமார் 1 படி (அறை ≈ {s})",
  "c.use.list":"பயன்: வரிசைத் தரவு, நிலையால் அணுகல்","c.use.stack":"பயன்: செயல்நீக்கம், பின் பொத்தான், அடைப்புகள்","c.use.queue":"பயன்: காத்திருப்பு வரிசை, அச்சு, செய்திகள்","c.use.tree":"பயன்: வரிசைத் தரவு, வேகத் தேடல், கோப்புறைகள்","c.use.dict":"பயன்: பெயர், சொல், அடையாளத்தால் தேடல்",
  "t1.list":"{n} உருப்படிகள். {k} ஐத் தேட ஒவ்வொன்றாகப் பார்க்கிறோம்: {l} படிகள். நிலை [6] உருப்படியைப் பெற 1 படி.",
  "t1.stack":"{n} தட்டுகள் வைத்தோம், {p} எடுத்தோம். இப்போது மேலே தட்டு #{t}: கடைசியில் வந்தது முதலில் போகும்.",
  "t1.queue":"{n} பேர் சேர்ந்தனர்; {p} பேருக்குச் சேவை முடிந்தது, எனவே இப்போது #{f} முன்னால்: முதலில் வந்தது முதலில் போகும்.",
  "t1.tree":"{n} சாவிகள் உள்ள சமநிலைத் தேடல் மரத்தில் {d} நிலைகள். {kk} ஐக் காண {s} படிகள், ஏனெனில் ஒவ்வொரு படியும் இடம் அல்லது வலம் சென்று தேர்வுகளைப் பாதியாக்கும்.",
  "t1.dict":"{n} தொடர்புகள் 8 அறைகளில் பரவியுள்ளன: சாவி அறை எண்ணாக மாறுகிறது, எனவே ஒரு தேடல் சுமார் {c} பதிவுகளைப் பார்க்கும், எல்லா {n} ஐயும் அல்ல.",
  "t2.list":"பட்டியல் எளிது, வரிசையைக் காக்கும்; ஆனால் நீண்ட வரிசைப்படுத்தாத பட்டியலில் தேடல் மெதுவானது (n படிகள் வரை).",
  "t2.stack":"அடுக்கு மேற்பகுதியை மட்டும் தொடும்; எனவே அளவு எதுவாயினும் வைத்தல், எடுத்தல் 1 படி.",
  "t2.queue":"வரிசை நியாயமானது: அதிகம் காத்தவருக்கு முதலில் சேவை. இரு முனைகளும் 1 படி.",
  "t2.tree":"சாவிகளை இருமடங்காக்கினால் 1 நிலை மட்டும் கூடும்: 1000 சாவிகளுக்கு சுமார் 10 படிகள், 10 இலட்சத்துக்கு சுமார் 20.",
  "t2.dict":"நல்ல புலச் சார்பு சாவிகளைச் சமமாகப் பரப்பும்; ஓர் அறையில் இரு சாவிகள் மோதல், சற்று அதிக நேரம்.",
  "t3":"ஒப்பிடு: பட்டியல் தேடல் ≈ n, மரத் தேடல் ≈ lo⁠g₂ n, அகராதி ≈ 1. சரியான கட்டமைப்பைத் தேர்வது வேகமான கணினியைவிட முக்கியம்.",
  "t4":"கேள்: உலாவியின் பின் பொத்தானுக்கு எந்தக் கட்டமைப்பு? அச்சுப்பொறிக்கு? தொலைபேசிப் புத்தகத்துக்கு? ஏன்?",
  "t5.list":"வகுப்புப் பதிவேடு ஒரு பட்டியல்: வரிசை எண் = நிலை.","t5.stack":"வரைதல் செயலியில் செயல்நீக்கம் அடுக்கிலிருந்து கடைசிச் செயலை எடுக்கும்.","t5.queue":"பேருந்து நிறுத்தம், சிற்றுண்டி வரிசை, பகிர்ந்த அச்சுப்பொறி வரிசையைப் பயன்படுத்துகின்றன.","t5.tree":"நூலக அலமாரிகளும் கணினிக் கோப்புறைகளும் மரங்கள்.","t5.dict":"கைப்பேசித் தொடர்புகளும் அகராதிகளும் சாவியை மதிப்புடன் இணைக்கின்றன.",
  "q1.list":"பலகையில்: {n} வரிசை எண்களின் வரிசைப்படுத்தாத பட்டியல். {k} ஐக் காண நேரியல் தேடலுக்கு எத்தனை சோதனைகள்?","s1l":"தொடக்கத்திலிருந்து பார்: {l} உருப்படிகள்","s1m":"தெரிந்த நிலையைப் பெற 1 படி போதும்","a1l":"{l} சோதனைகள்",
  "q1.stack":"பலகையில்: தட்டுகள் #1 … #{n} வைக்கப்பட்டு, பின் {p} எடுக்கப்பட்டன. மேலே எந்தத் தட்டு?","s1s":"எடுத்தல் புதிய தட்டுகளை முதலில் எடுக்கும்","a1s":"தட்டு #{t}",
  "q1.queue":"பலகையில்: #1 … #{n} பேர் வரிசையில் சேர்ந்தனர், பின் {p} பேருக்குச் சேவை. முன்னால் யார்?","s1q":"சேவை முன்னிருந்து, பழையவருக்கு முதலில்","a1q":"#{f} ஆம் நபர்",
  "q1.tree":"பலகையில்: சமநிலைத் தேடல் மரத்தில் சாவிகள் 1 … {n}. {k} ஐக் காண எந்தச் சாவிகளைப் பார்ப்பாய்?","s1t":"மரத்தில் {d} நிலைகள்","a1t":"{s} படிகள்",
  "q1.dict":"பலகையில்: 8 அறைகள் கொண்ட அகராதியில் {n} தொடர்புகள். ஒரு தேடல் சுமார் எத்தனை பதிவுகளைப் பார்க்கும்?","s1d":"சாவியின் புலம் ஓர் அறையைத் தேர்கிறது","a1d":"சுமார் {c}",
  "q2":"ஓர் அடுக்கு: {a} வை, {b} வை, எடு, {c} வை. மேலே எது?","s2":"எடுத்தல் புதியதை எடுக்கும்","a2":"{x}",
  "q3":"ஒரு வரிசை: {a} சேர், {b} சேர், சேவை, {c} சேர். முன்னால் யார்?","s3":"சேவை பழையதை எடுக்கும்","a3":"{x}",
  "q4":"சமநிலைத் தேடல் மரத்தில் {n} சாவிகள். எந்தச் சாவியைக் காணவும் அதிகபட்சம் எத்தனை படிகள்?","s4":"ஒவ்வொரு நிலையும் சாவிகளை இருமடங்காக்கும்","a4":"{n} சாவிகளுக்கு {d} படிகள்",
  "q5":"{n} பெயர்களின் வரிசைப் பட்டியலில் தேடல்: நேரியல் தேடலா, தேடல் மரமா? மோசமான நிலைப் படிகளை ஒப்பிடு.","s5a":"நேரியல்: {n} படிகள் வரை","s5b":"மரம்: சுமார் {d} படிகள்","a5":"{n} எதிர் சுமார் {d}: மரத்தைப் பயன்படுத்து",
  "q6.0":"உலாவியின் பின் பொத்தானுக்கு எந்தத் தரவுக் கட்டமைப்பு?","q6.1":"அச்சுப்பொறிக்குக் காத்திருக்கும் வேலைகளுக்கு எந்தக் கட்டமைப்பு?","q6.2":"ஒரு சொல்லின் பொருளைத் தேட எந்தக் கட்டமைப்பு?","q6.3":"அடிக்கடி தேடும் வரிசைப் பட்டியலுக்கு எந்தக் கட்டமைப்பு?",
  "s6a":"அடுத்து எந்த உருப்படி வெளியேற வேண்டும், அல்லது எப்படித் தேடுவோம் எனக் கேள்.","s6b":"பொருத்து: புதியது முதலில் → அடுக்கு, பழையது முதலில் → வரிசை, சாவியால் → அகராதி, வரிசைத் தேடல் → மரம்.",
  "a6.0":"அடுக்கு","a6.1":"வரிசை","a6.2":"அகராதி","a6.3":"தேடல் மரம்"
 },
 kn:{
  "ex.traverse":"🌲 ವೃಕ್ಷ ಸಂಚಾರ: ಸೇರಿಸು ಮತ್ತು ಭೇಟಿ ಮಾಡು","ex.rpn":"🧮 ವಿಲೋಮ ಪೋಲಿಷ್ ಸಂಕೇತ: ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಸ್ಟ್ಯಾಕ್","v.ins":"ಸೇರಿಸಿದ ಕೀಲಿ","v.cmp":"ಹೋಲಿಕೆಗಳು","v.infix":"ಸಾಮಾನ್ಯ (ಮಧ್ಯ) ರೂಪ","v.rpn":"ವಿಲೋಮ ಪೋಲಿಷ್ ರೂಪ","v.res":"ಮೌಲ್ಯ","v.maxs":"ಸ್ಟ್ಯಾಕ್‌ನಲ್ಲಿ ಗರಿಷ್ಠ ವಸ್ತುಗಳು","c.pre":"ಪೂರ್ವ-ಕ್ರಮ","c.ino":"ಮಧ್ಯ-ಕ್ರಮ","c.post":"ಉತ್ತರ-ಕ್ರಮ","c.found":"{k} ಈಗಾಗಲೇ ವೃಕ್ಷದಲ್ಲಿದೆ: {s} ಹೋಲಿಕೆಗಳ ನಂತರ ಸಿಕ್ಕಿತು","c.insert":"{k} ಸೇರಿಸು: {s} ಹೋಲಿಕೆಗಳು, ನಂತರ ಹೊಸ ಎಲೆಯಾಗಿ ತೂಗುತ್ತದೆ","c.stackw":"ಸ್ಟ್ಯಾಕ್","k.traverse1":"ಪೂರ್ವ: ಗಂಟು → ಎಡ → ಬಲ","k.traverse2":"ಮಧ್ಯ: ಎಡ → ಗಂಟು → ಬಲ","k.traverse3":"ಉತ್ತರ: ಎಡ → ಬಲ → ಗಂಟು","k.traverse4":"{k} ಸೇರಿಸು: ಕೆಳಗೆ ಹೋಗಿ ಖಾಲಿ ತುಂಬು","k.rpn1":"ಮುಂದಿನ ಚಿಹ್ನೆ ಓದು","k.rpn2":"ಸಂಖ್ಯೆ: ಸ್ಟ್ಯಾಕ್ ಮೇಲೆ ಇಡು","k.rpn3":"ಸಂಕಾರಕ: b ತೆಗೆ, a ತೆಗೆ, a op b ಇಡು","k.rpn4":"ಕೊನೆ: ಉತ್ತರ ಮೇಲಿದೆ","c.cost.traverse":"ಎಲ್ಲ {n} ಗಂಟುಗಳು ಒಮ್ಮೆ; ಸೇರಿಸುವುದು {s} ಹಂತ","c.cost.rpn":"{s} ಚಿಹ್ನೆಗಳು, ಪ್ರತಿಯೊಂದಕ್ಕೆ 1 ಸ್ಟ್ಯಾಕ್ ಹಂತ","c.use.traverse":"ಮಧ್ಯ-ಕ್ರಮ ಕೀಲಿಗಳನ್ನು ಕ್ರಮದಲ್ಲಿ ಕೊಡುತ್ತದೆ","c.use.rpn":"ಬಳಕೆ: ಕ್ಯಾಲ್ಕುಲೇಟರ್, ಕಂಪೈಲರ್","t1.tri":"{k} ಸೇರಿಸುವುದು: {p} ಉದ್ದಕ್ಕೂ ಹೋಲಿಸು ({c} ಹೋಲಿಕೆಗಳು), ನಂತರ ಹೊಸ ಎಲೆಯಾಗಿ ನೇತುಹಾಕು. ಈಗ ವೃಕ್ಷದಲ್ಲಿ {m} ಕೀಲಿಗಳು, {h} ಮಟ್ಟಗಳು.","t1.trf":"{k} ಈಗಾಗಲೇ ವೃಕ್ಷದಲ್ಲಿದೆ: ಹುಡುಕು ದಾರಿ {p} ಅದನ್ನು {c} ಹೋಲಿಕೆಗಳಲ್ಲಿ ಕಂಡುಹಿಡಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಏನೂ ಸೇರುವುದಿಲ್ಲ.","t2.traverse":"ಮೂರೂ ಸಂಚಾರಗಳು ಆಳ-ಮೊದಲು: ಪೂರ್ವ-ಕ್ರಮ ಗಂಟನ್ನು ಅದರ ಎರಡು ಉಪವೃಕ್ಷಗಳ ಮೊದಲು, ಮಧ್ಯ-ಕ್ರಮ ಅವುಗಳ ನಡುವೆ, ಉತ್ತರ-ಕ್ರಮ ಅವುಗಳ ನಂತರ ನೋಡುತ್ತದೆ.","t3.traverse":"ದ್ವಿಶಾಖ ಹುಡುಕು ವೃಕ್ಷದ ಮಧ್ಯ-ಕ್ರಮ ಯಾವಾಗಲೂ ಕೀಲಿಗಳನ್ನು ಏರಿಕೆ ಕ್ರಮದಲ್ಲಿ ಕೊಡುತ್ತದೆ: ವೃಕ್ಷ ಸರಿಯಿದೆಯೇ ಎಂಬ ತ್ವರಿತ ಪರೀಕ್ಷೆ.","t5.traverse":"ಪೂರ್ವ-ಕ್ರಮ ವೃಕ್ಷವನ್ನು ನಕಲು ಮಾಡುತ್ತದೆ ಅಥವಾ ಫೋಲ್ಡರ್‌ಗಳ ರೂಪರೇಖೆ ಮುದ್ರಿಸುತ್ತದೆ; ಉತ್ತರ-ಕ್ರಮ ವೃಕ್ಷವನ್ನು ಅಳಿಸುತ್ತದೆ ಅಥವಾ ಫೋಲ್ಡರ್ ಗಾತ್ರಗಳನ್ನು ಕೂಡಿಸುತ್ತದೆ; ಮಧ್ಯ-ಕ್ರಮ ಕ್ರಮಬದ್ಧ ಸೂಚಿ ಮುದ್ರಿಸುತ್ತದೆ.","t1.rpn":"{e} ವಿಲೋಮ ಪೋಲಿಷ್ ಸಂಕೇತ: ಪ್ರತಿ ಸಂಕಾರಕವೂ ಅದರ ಎರಡು ಸಂಖ್ಯೆಗಳ ನಂತರ ಬರುತ್ತದೆ. ಸ್ಟ್ಯಾಕ್ {v} ಕೊಡುತ್ತದೆ, ಎಂದೂ {x} ಕ್ಕಿಂತ ಹೆಚ್ಚು ವಸ್ತುಗಳನ್ನು ಹಿಡಿಯುವುದಿಲ್ಲ.","t2.rpn":"ಸಂಖ್ಯೆಗಳನ್ನು ಸ್ಟ್ಯಾಕ್ ಮೇಲೆ ಇಡಲಾಗುತ್ತದೆ. ಸಂಕಾರಕ ಮೇಲಿನ ಎರಡನ್ನು ತೆಗೆಯುತ್ತದೆ (ಮೊದಲು ತೆಗೆದದ್ದು ಬಲ ಸಂಖ್ಯೆ), ಲೆಕ್ಕಿಸಿ ಫಲಿತಾಂಶ ಇಡುತ್ತದೆ.","t3.rpn":"ವಿಲೋಮ ಪೋಲಿಷ್‌ಗೆ ಆವರಣ ಅಥವಾ ಆದ್ಯತೆ ನಿಯಮಗಳು ಬೇಡ: ಚಿಹ್ನೆಗಳ ಕ್ರಮವೇ ಮೊದಲು ಏನು ಮಾಡಬೇಕೆಂದು ಹೇಳುತ್ತದೆ.","t5.rpn":"ಕೆಲವು ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗಳು, ಜಾವಾ ವರ್ಚುವಲ್ ಯಂತ್ರ ಮತ್ತು ಅನೇಕ ಕಂಪೈಲರ್‌ಗಳು ಹೀಗೆ ಸ್ಟ್ಯಾಕ್ ಬಳಸಿ ಸಮೀಕರಣಗಳ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯುತ್ತವೆ.","q1.traverse":"ಫಲಕದಲ್ಲಿ: ಕೀಲಿಗಳು {s} ಈ ಕ್ರಮದಲ್ಲಿ ಖಾಲಿ ದ್ವಿಶಾಖ ಹುಡುಕು ವೃಕ್ಷಕ್ಕೆ ಸೇರುತ್ತವೆ. ಅದರ ಪೂರ್ವ-ಕ್ರಮ, ಮಧ್ಯ-ಕ್ರಮ, ಉತ್ತರ-ಕ್ರಮ ಬರೆಯಿರಿ.","a1tr":"ಮಧ್ಯ-ಕ್ರಮ {s} (ಕ್ರಮಬದ್ಧ)","q1.rpn":"ಫಲಕದಲ್ಲಿ: ವಿಲೋಮ ಪೋಲಿಷ್ ಸಮೀಕರಣ {e} ಯ ಮೌಲ್ಯವನ್ನು ಸ್ಟ್ಯಾಕ್ ಬಳಸಿ ಕಂಡುಹಿಡಿಯಿರಿ. ಪ್ರತಿ ಚಿಹ್ನೆಯ ನಂತರ ಸ್ಟ್ಯಾಕ್ ತೋರಿಸಿ.","q7":"{s} ಅನ್ನು ಈ ಕ್ರಮದಲ್ಲಿ ಖಾಲಿ ದ್ವಿಶಾಖ ಹುಡುಕು ವೃಕ್ಷಕ್ಕೆ ಸೇರಿಸಿ. ಪೂರ್ವ-ಕ್ರಮ ಮತ್ತು ಉತ್ತರ-ಕ್ರಮ ಕೊಡಿ. ಮಧ್ಯ-ಕ್ರಮ ಏನು ಕೊಡುತ್ತದೆ?","q8":"ವಿಲೋಮ ಪೋಲಿಷ್ ಸಮೀಕರಣ {e} ಯ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.","s8":"ಮಧ್ಯ ರೂಪದ ಸಮೀಕರಣ {i} ಕ್ಕೆ ಸಮ",
  "name":"ದತ್ತಾಂಶ ರಚನೆಗಳು: ಪಟ್ಟಿ, ಸ್ಟ್ಯಾಕ್, ಸರತಿ, ವೃಕ್ಷ, ನಿಘಂಟು",
  "fsub":"ಪ್ರೋಗ್ರಾಂ ಅನೇಕ ಮೌಲ್ಯಗಳನ್ನು ಹೇಗೆ ಇಡುತ್ತದೆ; ಪ್ರತಿ ರಚನೆ ಕೆಲವು ಕೆಲಸಗಳನ್ನು ವೇಗಗೊಳಿಸುತ್ತದೆ: ಪಟ್ಟಿಯ ಸ್ಥಾನ 1 ಹಂತ, ಸ್ಟ್ಯಾಕ್, ಸರತಿ 1 ಹಂತ, ಸಮತೋಲಿತ ವೃಕ್ಷ ≈ lo⁠g₂ n ಹಂತ, ನಿಘಂಟು ≈ 1 ಹಂತ",
  "idea":"ದತ್ತಾಂಶ ರಚನೆ ಎಂದರೆ ನಮಗೆ ಬೇಕಾದ ಕೆಲಸಗಳು ಬೇಗ ಆಗುವಂತೆ ಮೌಲ್ಯಗಳನ್ನು ಜೋಡಿಸುವ ವಿಧಾನ. ಪಟ್ಟಿ ಕ್ರಮವನ್ನು ಉಳಿಸಿ ಯಾವ ಸ್ಥಾನವನ್ನಾದರೂ ತಕ್ಷಣ ಕೊಡುತ್ತದೆ; ಸ್ಟ್ಯಾಕ್ ಮೇಲೆ ಸೇರಿಸಿ ಮೇಲಿನಿಂದಲೇ ತೆಗೆಯುತ್ತದೆ (ಕೊನೆಗೆ ಬಂದದ್ದು ಮೊದಲು ಹೋಗುತ್ತದೆ); ಸರತಿ ಹಿಂದೆ ಸೇರಿಸಿ ಮುಂದಿನಿಂದ ಸೇವೆ ಕೊಡುತ್ತದೆ (ಮೊದಲು ಬಂದದ್ದು ಮೊದಲು ಹೋಗುತ್ತದೆ); ಹುಡುಕು ವೃಕ್ಷ ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಆಯ್ಕೆಗಳನ್ನು ಅರ್ಧ ಮಾಡುತ್ತದೆ; ನಿಘಂಟು ಕೀಲಿಯಿಂದ ನೇರವಾಗಿ ಮೌಲ್ಯಕ್ಕೆ ಹೋಗುತ್ತದೆ.",
  "p.n":"ವಸ್ತುಗಳ ಸಂಖ್ಯೆ n","p.k":"ಹುಡುಕುವ ವಸ್ತು / ತೆಗೆದವು",
  "ex.list":"📋 ಪಟ್ಟಿ: ತರಗತಿ ಹಾಜರಿ","ex.stack":"🍽️ ಸ್ಟ್ಯಾಕ್: ತಟ್ಟೆಗಳು ಮತ್ತು ರದ್ದು","ex.queue":"🎫 ಸರತಿ: ಟಿಕೆಟ್ ಕೌಂಟರ್","ex.tree":"🌳 ಹುಡುಕು ವೃಕ್ಷ: ಗ್ರಂಥಾಲಯ ಕಪಾಟು ಸಂಖ್ಯೆ","ex.dict":"📒 ನಿಘಂಟು: ಫೋನ್ ಸಂಪರ್ಕಗಳು",
  "v.items":"ಪಟ್ಟಿಯಲ್ಲಿ ವಸ್ತುಗಳು","v.find":"ಹುಡುಕುತ್ತಿರುವುದು","v.lin":"ಹುಡುಕಲು ಹಂತಗಳು","v.idx":"[i] ಪಡೆಯಲು ಹಂತಗಳು","v.pushed":"ಇಟ್ಟ ತಟ್ಟೆಗಳು","v.popped":"ತೆಗೆದ ತಟ್ಟೆಗಳು","v.top":"ಮೇಲಿನ ತಟ್ಟೆ","v.cost":"ಪ್ರತಿ ಕೆಲಸಕ್ಕೆ ಹಂತಗಳು","v.joined":"ಸೇರಿದವರು","v.served":"ಸೇವೆ ಪಡೆದವರು","v.front":"ಸರತಿಯ ಮುಂದೆ","v.keys":"ವೃಕ್ಷದಲ್ಲಿ ಕೀಲಿಗಳು","v.path":"ದಾರಿಯ ಹಂತಗಳು","v.depth":"ಮಟ್ಟಗಳು","v.entries":"ನಮೂದುಗಳು","v.buckets":"ಕೋಣೆಗಳು","v.chain":"ಉದ್ದದ ಕೋಣೆ ≈",
  "c.scan":"ಹುಡುಕು: ಒಂದೊಂದಾಗಿ → {s} ಹಂತ","c.direct":"ಸ್ಥಾನದಿಂದ ಪಡೆ: 1 ಹಂತ","c.get":"ಪಟ್ಟಿ[6]","c.top":"⬅ ಮೇಲೆ","c.lifo":"ಕೊನೆಗೆ ಬಂದದ್ದು ಮೊದಲು ಹೋಗುತ್ತದೆ","c.front":"ಮುಂದೆ","c.back":"ಹಿಂದೆ","c.counter":"ಕೌಂಟರ್","c.fifo":"ಮೊದಲು ಬಂದದ್ದು ಮೊದಲು ಹೋಗುತ್ತದೆ","c.empty":"ಖಾಲಿ",
  "c.deeper":"ಒಟ್ಟು {d} ಮಟ್ಟಗಳು (ಮೊದಲ 4 ತೋರಿಸಿದೆ)","c.path":"ದಾರಿ: {s} ಹಂತ","c.hash":"ಕೀಲಿ → ಕೋಣೆ {b}","c.code":"ಹಂತ ಹಂತದ ಕೋಡ್",
  "f1":"","c.f1":"ಮಾವು","c.f2":"ಸೇಬು","c.f3":"ಬಾಳೆ","c.f4":"ಸೀಬೆ","c.f5":"ದ್ರಾಕ್ಷಿ","c.f6":"ನಿಂಬೆ","c.f7":"ಕರಬೂಜ","c.f8":"ಪಪ್ಪಾಯಿ","c.f9":"ಕಿತ್ತಳೆ","c.f10":"ಚೆರ್ರಿ",
  "k.list1":"i ಗೆ 0 ರಿಂದ n − 1 ವರೆಗೆ","k.list2":"  ಪಟ್ಟಿ[i] = {k} ಆದರೆ: ನಿಲ್ಲಿಸು, ಸಿಕ್ಕಿತು","k.list3":"ಪಟ್ಟಿ[6] ಒಂದೇ ಹಂತದಲ್ಲಿ ಪಡೆ","k.list4":"ಹೊಸ ವಸ್ತುವನ್ನು ಕೊನೆಯಲ್ಲಿ ಸೇರಿಸು",
  "k.stack1":"ತಟ್ಟೆಯನ್ನು ಮೇಲೆ ಇಡು ({n} ಬಾರಿ)","k.stack2":"ಮೇಲಿನ ತಟ್ಟೆ ತೆಗೆ","k.stack3":"ಮೇಲಿನದನ್ನು ನೋಡು","k.stack4":"ರದ್ದು = ಕೊನೆಯ ಕ್ರಿಯೆ ತೆಗೆ",
  "k.queue1":"ಸೇರು: ಹಿಂದೆ ಸೇರಿಸು","k.queue2":"ಸೇವೆ: ಮುಂದಿನಿಂದ ತೆಗೆ","k.queue3":"ಮುಂದಿರುವವರು ಹೆಚ್ಚು ಕಾದವರು","k.queue4":"ಮುದ್ರಣ ಕೆಲಸಗಳೂ ಹೀಗೆಯೇ ಕಾಯುತ್ತವೆ",
  "k.tree1":"ಬೇರಿನಿಂದ ಪ್ರಾರಂಭಿಸು","k.tree2":"{k} < ಗಂಟು ಆದರೆ ಎಡ, ಇಲ್ಲದಿದ್ದರೆ ಬಲ","k.tree3":"ಗಂಟು = {k} ಆದಾಗ ನಿಲ್ಲಿಸು","k.tree4":"ಪ್ರತಿ ಹಂತ ಉಳಿದದ್ದನ್ನು ಅರ್ಧ ಮಾಡುತ್ತದೆ",
  "k.dict1":"ಕೋಣೆ ← ಹ್ಯಾಶ್(ಕೀಲಿ) ಶೇಷ 8","k.dict2":"ನೇರವಾಗಿ ಆ ಕೋಣೆಗೆ ಹೋಗು","k.dict3":"ಕೀಲಿಯ ಮೌಲ್ಯ ಓದು","k.dict4":"ಸೇರಿಸು: ಕೀಲಿ, ಮೌಲ್ಯ ಅದರ ಕೋಣೆಯಲ್ಲಿ ಇಡು",
  "c.cost.list":"ಹುಡುಕುವುದು ಗರಿಷ್ಠ n = {n} ಹಂತ; ಸ್ಥಾನ 1 ಹಂತ","c.cost.stack":"ಇಡುವುದು, ತೆಗೆಯುವುದು: ತಲಾ 1 ಹಂತ","c.cost.queue":"ಸೇರುವುದು, ಸೇವೆ: ತಲಾ 1 ಹಂತ","c.cost.tree":"ಸುಮಾರು lo⁠g₂ n ಹಂತ: ಇಲ್ಲಿ {s}","c.cost.dict":"ಸುಮಾರು 1 ಹಂತ (ಕೋಣೆ ≈ {s})",
  "c.use.list":"ಬಳಕೆ: ಕ್ರಮದ ದತ್ತಾಂಶ, ಸ್ಥಾನದಿಂದ ಪ್ರವೇಶ","c.use.stack":"ಬಳಕೆ: ರದ್ದು, ಹಿಂದಕ್ಕೆ ಗುಂಡಿ, ಆವರಣ","c.use.queue":"ಬಳಕೆ: ಸರತಿಗಳು, ಮುದ್ರಣ, ಸಂದೇಶ","c.use.tree":"ಬಳಕೆ: ಕ್ರಮದ ದತ್ತಾಂಶ, ವೇಗದ ಹುಡುಕಾಟ, ಫೋಲ್ಡರ್","c.use.dict":"ಬಳಕೆ: ಹೆಸರು, ಪದ, ಗುರುತಿನಿಂದ ಹುಡುಕು",
  "t1.list":"{n} ವಸ್ತುಗಳು. {k} ಹುಡುಕಲು ಒಂದೊಂದಾಗಿ ನೋಡುತ್ತೇವೆ: {l} ಹಂತ. ಸ್ಥಾನ [6] ವಸ್ತು ಪಡೆಯಲು 1 ಹಂತ.",
  "t1.stack":"{n} ತಟ್ಟೆ ಇಟ್ಟೆವು, {p} ತೆಗೆದೆವು. ಈಗ ಮೇಲೆ ತಟ್ಟೆ #{t}: ಕೊನೆಗೆ ಬಂದದ್ದು ಮೊದಲು ಹೋಗುತ್ತದೆ.",
  "t1.queue":"{n} ಜನ ಸೇರಿದರು; {p} ಜನರಿಗೆ ಸೇವೆ ಆಯಿತು, ಆದ್ದರಿಂದ ಈಗ #{f} ಮುಂದೆ: ಮೊದಲು ಬಂದದ್ದು ಮೊದಲು ಹೋಗುತ್ತದೆ.",
  "t1.tree":"{n} ಕೀಲಿಗಳ ಸಮತೋಲಿತ ಹುಡುಕು ವೃಕ್ಷದಲ್ಲಿ {d} ಮಟ್ಟಗಳು. {kk} ಹುಡುಕಲು {s} ಹಂತ, ಏಕೆಂದರೆ ಪ್ರತಿ ಹಂತ ಎಡ ಅಥವಾ ಬಲಕ್ಕೆ ಹೋಗಿ ಆಯ್ಕೆಗಳನ್ನು ಅರ್ಧ ಮಾಡುತ್ತದೆ.",
  "t1.dict":"{n} ಸಂಪರ್ಕಗಳು 8 ಕೋಣೆಗಳಲ್ಲಿ ಹಂಚಿವೆ: ಕೀಲಿ ಕೋಣೆಯ ಸಂಖ್ಯೆಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಒಂದು ಹುಡುಕಾಟ ಸುಮಾರು {c} ನಮೂದು ನೋಡುತ್ತದೆ, ಎಲ್ಲ {n} ಅಲ್ಲ.",
  "t2.list":"ಪಟ್ಟಿ ಸರಳ, ಕ್ರಮ ಉಳಿಸುತ್ತದೆ; ಆದರೆ ಉದ್ದದ ಕ್ರಮವಿಲ್ಲದ ಪಟ್ಟಿಯಲ್ಲಿ ಹುಡುಕುವುದು ನಿಧಾನ (n ಹಂತದವರೆಗೆ).",
  "t2.stack":"ಸ್ಟ್ಯಾಕ್ ಮೇಲ್ಭಾಗವನ್ನು ಮಾತ್ರ ಮುಟ್ಟುತ್ತದೆ; ಗಾತ್ರ ಎಷ್ಟೇ ಇರಲಿ ಇಡುವುದು, ತೆಗೆಯುವುದು 1 ಹಂತ.",
  "t2.queue":"ಸರತಿ ನ್ಯಾಯಯುತ: ಹೆಚ್ಚು ಕಾದವರಿಗೆ ಮೊದಲು ಸೇವೆ. ಎರಡೂ ತುದಿ 1 ಹಂತ.",
  "t2.tree":"ಕೀಲಿಗಳು ಇಮ್ಮಡಿಯಾದರೆ 1 ಮಟ್ಟ ಮಾತ್ರ ಹೆಚ್ಚುತ್ತದೆ: 1000 ಕೀಲಿಗಳಿಗೆ ಸುಮಾರು 10 ಹಂತ, 10 ಲಕ್ಷಕ್ಕೆ ಸುಮಾರು 20.",
  "t2.dict":"ಒಳ್ಳೆಯ ಹ್ಯಾಶ್ ಫಲನ ಕೀಲಿಗಳನ್ನು ಸಮವಾಗಿ ಹರಡುತ್ತದೆ; ಒಂದೇ ಕೋಣೆಯಲ್ಲಿ ಎರಡು ಕೀಲಿ ಡಿಕ್ಕಿ, ಸ್ವಲ್ಪ ಹೆಚ್ಚು ಸಮಯ.",
  "t3":"ಹೋಲಿಸು: ಪಟ್ಟಿ ಹುಡುಕಾಟ ≈ n, ವೃಕ್ಷ ≈ lo⁠g₂ n, ನಿಘಂಟು ≈ 1. ಸರಿಯಾದ ರಚನೆ ಆರಿಸುವುದು ವೇಗದ ಕಂಪ್ಯೂಟರ್‌ಗಿಂತ ಹೆಚ್ಚು ಮುಖ್ಯ.",
  "t4":"ಕೇಳು: ಬ್ರೌಸರ್‌ನ ಹಿಂದಕ್ಕೆ ಗುಂಡಿಗೆ ಯಾವ ರಚನೆ? ಮುದ್ರಕಕ್ಕೆ? ಫೋನ್ ಪುಸ್ತಕಕ್ಕೆ? ಏಕೆ?",
  "t5.list":"ತರಗತಿ ಹಾಜರಿ ಒಂದು ಪಟ್ಟಿ: ಹಾಜರಿ ಸಂಖ್ಯೆ = ಸ್ಥಾನ.","t5.stack":"ಚಿತ್ರ ಆ್ಯಪ್‌ನಲ್ಲಿ ರದ್ದು ಸ್ಟ್ಯಾಕ್‌ನಿಂದ ಕೊನೆಯ ಕ್ರಿಯೆ ತೆಗೆಯುತ್ತದೆ.","t5.queue":"ಬಸ್ ನಿಲ್ದಾಣ, ಕ್ಯಾಂಟೀನ್ ಸರತಿ, ಹಂಚಿದ ಮುದ್ರಕ ಸರತಿಯನ್ನು ಬಳಸುತ್ತವೆ.","t5.tree":"ಗ್ರಂಥಾಲಯ ಕಪಾಟುಗಳು, ಕಂಪ್ಯೂಟರ್ ಫೋಲ್ಡರ್‌ಗಳು ವೃಕ್ಷಗಳು.","t5.dict":"ಫೋನ್ ಸಂಪರ್ಕ, ನಿಘಂಟುಗಳು ಕೀಲಿಯನ್ನು ಮೌಲ್ಯಕ್ಕೆ ಜೋಡಿಸುತ್ತವೆ.",
  "q1.list":"ಫಲಕದಲ್ಲಿ: {n} ಹಾಜರಿ ಸಂಖ್ಯೆಗಳ ಕ್ರಮವಿಲ್ಲದ ಪಟ್ಟಿ. {k} ಹುಡುಕಲು ರೇಖೀಯ ಹುಡುಕಾಟಕ್ಕೆ ಎಷ್ಟು ಪರಿಶೀಲನೆ?","s1l":"ಮೊದಲಿನಿಂದ ನೋಡು: {l} ವಸ್ತುಗಳು","s1m":"ಗೊತ್ತಿರುವ ಸ್ಥಾನ ಪಡೆಯಲು 1 ಹಂತ ಸಾಕು","a1l":"{l} ಪರಿಶೀಲನೆ",
  "q1.stack":"ಫಲಕದಲ್ಲಿ: ತಟ್ಟೆಗಳು #1 … #{n} ಇಟ್ಟು, ನಂತರ {p} ತೆಗೆಯಲಾಯಿತು. ಮೇಲೆ ಯಾವ ತಟ್ಟೆ?","s1s":"ತೆಗೆಯುವುದು ಹೊಸ ತಟ್ಟೆಗಳನ್ನು ಮೊದಲು ತೆಗೆಯುತ್ತದೆ","a1s":"ತಟ್ಟೆ #{t}",
  "q1.queue":"ಫಲಕದಲ್ಲಿ: #1 … #{n} ಜನ ಸರತಿಯಲ್ಲಿ ಸೇರಿದರು, ನಂತರ {p} ಜನರಿಗೆ ಸೇವೆ. ಮುಂದೆ ಯಾರು?","s1q":"ಸೇವೆ ಮುಂದಿನಿಂದ, ಹಳಬರಿಗೆ ಮೊದಲು","a1q":"#{f} ನೇ ವ್ಯಕ್ತಿ",
  "q1.tree":"ಫಲಕದಲ್ಲಿ: ಸಮತೋಲಿತ ಹುಡುಕು ವೃಕ್ಷದಲ್ಲಿ ಕೀಲಿಗಳು 1 … {n}. {k} ಹುಡುಕಲು ಯಾವ ಕೀಲಿಗಳಿಗೆ ಭೇಟಿ ಕೊಡುವೆ?","s1t":"ವೃಕ್ಷದಲ್ಲಿ {d} ಮಟ್ಟಗಳು","a1t":"{s} ಹಂತ",
  "q1.dict":"ಫಲಕದಲ್ಲಿ: 8 ಕೋಣೆಗಳ ನಿಘಂಟಿನಲ್ಲಿ {n} ಸಂಪರ್ಕಗಳು. ಒಂದು ಹುಡುಕಾಟ ಸುಮಾರು ಎಷ್ಟು ನಮೂದು ನೋಡುತ್ತದೆ?","s1d":"ಕೀಲಿಯ ಹ್ಯಾಶ್ ಒಂದು ಕೋಣೆ ಆರಿಸುತ್ತದೆ","a1d":"ಸುಮಾರು {c}",
  "q2":"ಒಂದು ಸ್ಟ್ಯಾಕ್: {a} ಇಡು, {b} ಇಡು, ತೆಗೆ, {c} ಇಡು. ಮೇಲೆ ಯಾವುದು?","s2":"ತೆಗೆಯುವುದು ಹೊಸದನ್ನು ತೆಗೆಯುತ್ತದೆ","a2":"{x}",
  "q3":"ಒಂದು ಸರತಿ: {a} ಸೇರು, {b} ಸೇರು, ಸೇವೆ, {c} ಸೇರು. ಮುಂದೆ ಯಾರು?","s3":"ಸೇವೆ ಹಳೆಯದನ್ನು ತೆಗೆಯುತ್ತದೆ","a3":"{x}",
  "q4":"ಸಮತೋಲಿತ ಹುಡುಕು ವೃಕ್ಷದಲ್ಲಿ {n} ಕೀಲಿಗಳು. ಯಾವುದೇ ಕೀಲಿ ಹುಡುಕಲು ಗರಿಷ್ಠ ಎಷ್ಟು ಹಂತ?","s4":"ಪ್ರತಿ ಮಟ್ಟ ಕೀಲಿಗಳ ಸಂಖ್ಯೆ ಇಮ್ಮಡಿ ಮಾಡುತ್ತದೆ","a4":"{n} ಕೀಲಿಗಳಿಗೆ {d} ಹಂತ",
  "q5":"{n} ಹೆಸರುಗಳ ಕ್ರಮದ ಪಟ್ಟಿಯಲ್ಲಿ ಹುಡುಕಾಟ: ರೇಖೀಯವೇ, ಹುಡುಕು ವೃಕ್ಷವೇ? ಕೆಟ್ಟ ಸಂದರ್ಭದ ಹಂತ ಹೋಲಿಸು.","s5a":"ರೇಖೀಯ: {n} ಹಂತದವರೆಗೆ","s5b":"ವೃಕ್ಷ: ಸುಮಾರು {d} ಹಂತ","a5":"{n} ವಿರುದ್ಧ ಸುಮಾರು {d}: ವೃಕ್ಷ ಬಳಸು",
  "q6.0":"ಬ್ರೌಸರ್‌ನ ಹಿಂದಕ್ಕೆ ಗುಂಡಿಗೆ ಯಾವ ದತ್ತಾಂಶ ರಚನೆ?","q6.1":"ಮುದ್ರಕಕ್ಕೆ ಕಾಯುವ ಕೆಲಸಗಳಿಗೆ ಯಾವ ರಚನೆ?","q6.2":"ಪದದ ಅರ್ಥ ಹುಡುಕಲು ಯಾವ ರಚನೆ?","q6.3":"ಆಗಾಗ ಹುಡುಕುವ ಕ್ರಮದ ಪಟ್ಟಿಗೆ ಯಾವ ರಚನೆ?",
  "s6a":"ಮುಂದೆ ಯಾವ ವಸ್ತು ಹೊರಬರಬೇಕು, ಅಥವಾ ಹೇಗೆ ಹುಡುಕುತ್ತೇವೆ ಎಂದು ಕೇಳು.","s6b":"ಹೊಂದಿಸು: ಹೊಸದು ಮೊದಲು → ಸ್ಟ್ಯಾಕ್, ಹಳೆಯದು ಮೊದಲು → ಸರತಿ, ಕೀಲಿಯಿಂದ → ನಿಘಂಟು, ಕ್ರಮದ ಹುಡುಕಾಟ → ವೃಕ್ಷ.",
  "a6.0":"ಸ್ಟ್ಯಾಕ್","a6.1":"ಸರತಿ","a6.2":"ನಿಘಂಟು","a6.3":"ಹುಡುಕು ವೃಕ್ಷ"
 }
},
kw:{
  en:{law:["tree traversal","reverse polish","data structure","stack","queue","push and pop","enqueue","dequeue","binary search tree","hash map","hash table","key-value","lifo","fifo"],
    ex:{traverse:["tree traversal", "pre-order", "in-order", "post-order", "preorder", "inorder", "postorder", "traversal"],rpn:["reverse polish", "postfix", "rpn"],list:["list of","linear search","roll numbers","array"],stack:["stack of plates","plates","undo","push","pop"],queue:["queue at","ticket counter","first in first out","people join"],tree:["binary search tree","search tree","keys, find"],dict:["dictionary","hash map","phone contacts","lookup by key"]},
    param:{n:["items"],k:["target"]}},
  es:{law:["recorrido en preorden","notación polaca inversa","estructuras de datos","estructura de datos","árbol binario","tabla hash"],
    ex:{traverse:["recorrido", "preorden", "inorden", "postorden"],rpn:["notación polaca", "polaca inversa"],list:["lista de","búsqueda lineal"],stack:["pila de platos","platos"],queue:["cola en la taquilla","taquilla"],tree:["árbol de búsqueda","árbol binario"],dict:["diccionario","contactos"]},
    param:{n:["elementos"]}},
  hi:{law:["वृक्ष भ्रमण","विपरीत पोलिश","डेटा संरचना","ढेर","कतार","खोज वृक्ष","शब्दकोश"],
    ex:{traverse:["वृक्ष भ्रमण", "पूर्व-क्रम", "मध्य-क्रम", "पश्च-क्रम"],rpn:["विपरीत पोलिश", "पोलिश संकेतन"],list:["रोल नंबरों की सूची","सूची"],stack:["प्लेटों का ढेर","प्लेटें"],queue:["टिकट खिड़की","कतार"],tree:["बाइनरी खोज वृक्ष","खोज वृक्ष"],dict:["शब्दकोश","कुंजी से"]},
    param:{n:["वस्तुएँ"]}},
  te:{law:["వృక్ష సంచారం","రివర్స్ పోలిష్","దత్తాంశ నిర్మాణ","స్టాక్","క్యూ","శోధన వృక్షం","నిఘంటువు"],
    ex:{traverse:["వృక్ష సంచారం", "ముందు-క్రమం", "మధ్య-క్రమం"],rpn:["రివర్స్ పోలిష్", "పోలిష్ సంకేతం"],list:["రోల్ నంబర్ల జాబితా","జాబితా"],stack:["ప్లేట్ల స్టాక్","ప్లేట్లు"],queue:["టికెట్ కౌంటర్","క్యూ"],tree:["శోధన వృక్షం"],dict:["నిఘంటువు","కీతో"]},
    param:{n:["అంశాలు"]}},
  ta:{law:["மரப் பயணம்","தலைகீழ் போலிஷ்","தரவுக் கட்டமைப்பு","தேடல் மரம்","அகராதி"],
    ex:{traverse:["மரப் பயணம்", "முன்-வரிசை", "இடை-வரிசை"],rpn:["தலைகீழ் போலிஷ்", "போலிஷ் குறியீடு"],list:["வரிசை எண்களின் பட்டியல்","பட்டியல்"],stack:["தட்டுகளின் அடுக்கு","தட்டுகள்"],queue:["பயணச்சீட்டு மையம்","காத்திருப்பு வரிசை"],tree:["இரும தேடல் மரம்","தேடல் மரம்"],dict:["அகராதி","சாவியால்"]},
    param:{n:["உருப்படிகள்"]}},
  kn:{law:["ವೃಕ್ಷ ಸಂಚಾರ","ವಿಲೋಮ ಪೋಲಿಷ್","ದತ್ತಾಂಶ ರಚನೆ","ಸ್ಟ್ಯಾಕ್","ಸರತಿ","ಹುಡುಕು ವೃಕ್ಷ","ನಿಘಂಟು"],
    ex:{traverse:["ವೃಕ್ಷ ಸಂಚಾರ", "ಪೂರ್ವ-ಕ್ರಮ", "ಮಧ್ಯ-ಕ್ರಮ"],rpn:["ವಿಲೋಮ ಪೋಲಿಷ್", "ಪೋಲಿಷ್ ಸಂಕೇತ"],list:["ಹಾಜರಿ ಸಂಖ್ಯೆಗಳ ಪಟ್ಟಿ","ಪಟ್ಟಿ"],stack:["ತಟ್ಟೆಗಳ ಸ್ಟ್ಯಾಕ್","ತಟ್ಟೆ"],queue:["ಟಿಕೆಟ್ ಕೌಂಟರ್","ಸರತಿ"],tree:["ಹುಡುಕು ವೃಕ್ಷ"],dict:["ನಿಘಂಟು","ಕೀಲಿಯಿಂದ"]},
    param:{n:["ವಸ್ತುಗಳು"]}}
}
});
})(window.TB);
