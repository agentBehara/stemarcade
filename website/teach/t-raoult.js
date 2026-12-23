// Solutions: Raoult's Law & Vapour Pressure — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='raoult', tx=TB.tr(ID);
// ideal solution of A + B: p_A = x_A·P°_A, p_B = x_B·P°_B, P = p_A + p_B; vapour: y_A = p_A ÷ P. A non-volatile B (P°_B = 0): (P°_A − P) ÷ P°_A = x_B
const num=(v,d)=>isFinite(+v)?+v:d;
// non-ideal solutions (one-constant Margules model): p_A = x_A·P°_A·e^(w·x_B²), p_B = x_B·P°_B·e^(w·x_A²); w > 0 positive deviation, w < 0 negative
const DV=['ΔH = 0','ΔH > 0 · P ↑','ΔH < 0 · P ↓'], WD=[0,1.3,-1.3], dvOf=p=>Math.max(0,DV.indexOf(p&&p.dev));
const parts=(x,pa,pb,w)=>{ const xb=1-x, pA=x*pa*Math.exp(w*xb*xb), pB=xb*pb*Math.exp(w*x*x); return [pA,pB,pA+pB]; };
function calc(p){ const x=clamp(num(p.x,0.5),0,1), pa=clamp(num(p.pa,10),0.1,120), pb=clamp(num(p.pb,0),0,120), xb=1-x, dv=dvOf(p), w=WD[dv], [pA,pB,P]=parts(x,pa,pb,w);
  let ex=0, ix=-1; const P0=pb, P1=pa; for(let i=1;i<100;i++){ const v=parts(i/100,pa,pb,w)[2]; if(dv===1&&v>Math.max(P0,P1)+1e-6&&v>ex){ ex=v; ix=i; } if(dv===2&&v<Math.min(P0,P1)-1e-6&&(ix<0||v<ex)){ ex=v; ix=i; } }
  let top=Math.max(pa,pb); for(let i=0;i<=20;i++) top=Math.max(top,parts(i/20,pa,pb,w)[2]);
  return {x,xb,pa,pb,pA,pB,P,y:P>0?pA/P:0,nv:pb<0.01,low:100*(pa-P)/pa,dv,w,Pid:x*pa+xb*pb,az:ix>0?ix/100:null,Paz:ex,top}; }
TB.topic({
id:ID, subj:'chem', ord:64, short:"P = x_A P°_A + x_B P°_B",
hint:[],
route:[{re:"raoult|vapou?r pressure|mole fraction|presi[oó]n de vapor|fracci[oó]n molar|ideal solution|soluci[oó]n ideal|relative lowering|descenso relativo|azeotrop", kw:'ra', s:16}],   // beats Colligative Properties' "boiling point / salt", States of Matter's "perfume" and Separation's "distil"
formula:'P = x<sub>A</sub>·P°<sub>A</sub> + x<sub>B</sub>·P°<sub>B</sub> · y<sub>A</sub> = x<sub>A</sub>·P°<sub>A</sub> ÷ P',
params:{ x:{l:'p.x',u:'',min:0,max:1,step:0.01}, pa:{l:'p.pa',u:'kPa',min:0.1,max:120,step:0.1,kind:'pressure'}, pb:{l:'p.pb',u:'kPa',min:0,max:120,step:0.1,kind:'pressure'}, dev:{l:'p.dev',choice:DV} },
examples:[
  {id:'perfume',set:{x:0.9,pa:5.9,pb:0.1,dev:DV[0]},ca:'#4fc3f7',cb:'#f06292'},
  {id:'salt',set:{x:0.97,pa:101.3,pb:0,dev:DV[0]},ca:'#4fc3f7',cb:'#eceff1'},
  {id:'drink',set:{x:0.4,pa:7.9,pb:3.2,dev:DV[0]},ca:'#ffb74d',cb:'#4fc3f7'},
  {id:'distil',set:{x:0.5,pa:12.7,pb:3.8,dev:DV[0]},ca:'#ba68c8',cb:'#81c784'},
  {id:'sanitizer',set:{x:0.5,pa:7.9,pb:3.2,dev:DV[1]},ca:'#ffb74d',cb:'#4fc3f7'},
  {id:'acetone',set:{x:0.5,pa:30.8,pb:26.2,dev:DV[2]},ca:'#f06292',cb:'#aed581'}
],
calc,
vals(p,r,ex){ const A=tx(ex.id+'.A'), B=tx(ex.id+'.B');
  return [[tx('v.pa',{a:A}),fmt(r.pA,2)+' kPa'],[tx('v.pb',{b:B}),fmt(r.pB,2)+' kPa'],[tx('v.P'),fmt(r.P,2)+' kPa'],[tx('v.xa',{a:A}),fmt(100*r.x,1)+' %'],[tx('v.ya',{a:A}),fmt(100*r.y,1)+' %'],
    [tx('v.low'),fmt(r.low,1)+' %'],[tx('v.dev'),tx('dv.'+r.dv)+' · Σ x·P° = '+fmt(r.Pid,2)+' kPa'],...(r.az!=null?[[tx('v.az'),'x(A) ≈ '+fmt(r.az,2)+' · P = '+fmt(r.Paz,2)+' kPa']]:[])]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], A=tx(ex.id+'.A'), B=tx(ex.id+'.B'), N=t=>+String(t).replace(/,/g,''), eq=(a,b)=>Math.abs(a-N(b))<1e-9?'=':'≈', Ac=A.charAt(0).toUpperCase()+A.slice(1), Bc=B.charAt(0).toUpperCase()+B.slice(1), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const st=['perfume','salt','drink','distil','sanitizer','acetone'].includes(ex.id)?S('st_'+ex.id):'';
  const v={A,B,Ac,Bc,xp:fmt(100*r.x,1),xbp:fmt(100*r.xb,1),P:fmt(r.P,2),x:fmt(r.x,2),pa:fmt(r.pa,2),xb:fmt(r.xb,2),pb:fmt(r.pb,2),pA:fmt(r.pA,2),pB:fmt(r.pB,2),low:fmt(r.low,1),Pid:fmt(r.Pid,2),yp:fmt(100*r.y,1),az:r.az!=null?fmt(100*r.az,0):''};
  out.push(`${st} `+S('board',v));
  out.push(S('idea'));
  if(r.x>=1) out.push(S('pureA',v));
  else if(r.x<=0) out.push(S(r.nv?'noAnv':'noA',v));
  else if(r.nv) out.push(S('nv',Object.assign({eq:eq(N(fmt(r.x,2))*N(fmt(r.pa,2)),fmt(r.P,2))},v))+(ex.id==='salt'?' '+S('nvSalt'):''));
  else { const ideal=r.dv===0;
    out.push(ideal?S('ideal',Object.assign({eqA:eq(N(fmt(r.x,2))*N(fmt(r.pa,2)),fmt(r.pA,2)),eqB:eq(N(fmt(r.xb,2))*N(fmt(r.pb,2)),fmt(r.pB,2))},v))
      :S(r.dv===1?'nonHi':'nonLo',v));
    out.push(S('vap',v)+(r.az!=null?' '+S('az',v):'')); }
  if(ex.id==='acetone') out.push(S('safe'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const A=tx(ex.id+'.A'), B=tx(ex.id+'.B'), v={a:A,b:B,x:fmt(r.x,2),xb:fmt(r.xb,2),pa:fmt(r.pa,2),pb:fmt(r.pb,2),pA:fmt(r.pA,2),pB:fmt(r.pB,2),P:fmt(r.P,2),y:fmt(100*r.y,1),xa:fmt(100*r.x,1),d:fmt(r.low,1)};
  return [tx('t1',v),tx(r.nv?'t2n':'t2',v),tx('t3'),tx('t4.'+ex.id),tx('t5.'+r.dv,{P:fmt(r.P,2),Pid:fmt(r.Pid,2)}),r.az!=null?tx(r.dv===1?'t6p':'t6m',{az:fmt(r.az,2),a:A}):tx('t6n')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=t>=999?1:clamp((t%8)/3,0,1), A=tx(ex.id+'.A'), B=tx(ex.id+'.B'), ca=ex.ca||'#4fc3f7', cb=ex.cb||'#f06292';
  c.fillStyle=THEME.panel; rr(c,16,16,440,372,14); c.fill(); rr(c,470,16,474,372,14); c.fill();
  c.textBaseline='middle';
  // 1) vapour pressure against mole fraction: two straight partial lines and their sum
  label(c,tx('c.graph'),236,36,THEME.ink,15);
  const top=Math.max(1,r.top)*1.15, X0=70, X1=420, Y0=330, Y1=70, gx=v=>X0+(X1-X0)*v, gy=P=>Y0-(Y0-Y1)*P/top;
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(X0,Y1); c.lineTo(X0,Y0); c.lineTo(X1,Y0); c.lineTo(X1,Y1); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; ['0','0.5','1'].forEach((s,i)=>c.fillText(s,gx(i/2),Y0+14));
  c.textAlign='right'; c.fillText(fmt(top,1),X0-4,Y1); c.fillText('0',X0-4,Y0); c.textAlign='left'; c.fillText('kPa',X0+4,Y1-10);
  label(c,tx('c.pureB',{b:B}),X0+6,354,cb,12,'left'); label(c,tx('c.pureA',{a:A}),X1-6,354,ca,12,'right'); label(c,'x(A) →',236,374,THEME.muted,12);
  const ln=(x1,y1,x2,y2,col,w,dash)=>{ c.setLineDash(dash||[]); c.strokeStyle=col; c.lineWidth=w; c.beginPath(); c.moveTo(gx(x1),gy(y1)); c.lineTo(gx(x1+(x2-x1)*g),gy(y1+(y2-y1)*g)); c.stroke(); c.setLineDash([]); };
  if(!r.w){ ln(0,0,1,r.pa,ca,3,[8,6]); ln(1,0,0,r.pb,cb,3,[8,6]); ln(0,r.pb,1,r.pa,THEME.gold,4); }
  else { c.globalAlpha=0.35; ln(0,r.pb,1,r.pa,THEME.muted,2,[4,6]); c.globalAlpha=1;
    [[0,ca,3,[8,6]],[1,cb,3,[8,6]],[2,THEME.gold,4,[]]].forEach(([k,col,lw,dash])=>{ c.setLineDash(dash); c.strokeStyle=col; c.lineWidth=lw; c.beginPath();
      for(let i=0;i<=40*g;i++){ const xv=i/40, v=parts(xv,r.pa,r.pb,r.w)[k]; i?c.lineTo(gx(xv),gy(v)):c.moveTo(gx(xv),gy(v)); } c.stroke(); c.setLineDash([]); });
    if(r.az!=null&&g>=1){ c.fillStyle=THEME.force; c.beginPath(); c.arc(gx(r.az),gy(r.Paz),6,0,7); c.fill(); label(c,tx('c.az'),gx(r.az),Math.max(gy(r.Paz)-(r.dv===1?18:-18),Y1+8),THEME.force,12); } }
  const mx=gx(r.x); c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.setLineDash([4,4]); c.beginPath(); c.moveTo(mx,Y0); c.lineTo(mx,Y1); c.stroke(); c.setLineDash([]);
  [[r.pA,ca],[r.pB,cb],[r.P,THEME.gold]].forEach(([v,col],i)=>{ c.fillStyle=col; c.beginPath(); c.arc(mx,gy(v),i===2?7+1.5*Math.sin(t*4):5,0,7); c.fill(); });
  const side=r.x>0.6?'right':'left', lx=side==='right'?mx-12:mx+12;
  label(c,'P = '+fmt(r.P,2),lx,Math.max(gy(r.P)-14,Y1+10),THEME.gold,14,side);
  // 2) a closed flask: liquid with x(A), vapour above with y(A); molecules leave and return
  label(c,tx('c.flask'),707,36,THEME.ink,15);
  const fx=510, fw=250, ly=250;
  c.strokeStyle=THEME.muted; c.lineWidth=3; rr(c,fx,70,fw,280,16); c.stroke(); c.fillStyle='rgba(129,212,250,0.18)'; c.fillRect(fx+3,ly,fw-6,97);
  const NL=20, nA=Math.round(r.x*NL);
  for(let k=0;k<NL;k++){ const col=k%10, row=Math.floor(k/10), x=fx+20+col*23+4*Math.sin(t*2+k), y=ly+26+row*36+4*Math.cos(t*1.7+k); c.fillStyle=k<nA?ca:cb; c.beginPath(); c.arc(x,y,8,0,7); c.fill(); }
  const NV=Math.round(16*clamp(r.P/top,0,1)), nVA=Math.round(r.y*NV);
  for(let k=0;k<NV;k++){ const ph=(t*0.12+k*0.29)%1, x=fx+18+((k*61)%(fw-36))+8*Math.sin(t+k), y=ly-12-150*(0.5-0.5*Math.cos(2*Math.PI*ph)); c.fillStyle=k<nVA?ca:cb; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); }
  label(c,tx('c.vap'),fx+fw/2,86,THEME.muted,12); label(c,tx('c.liq'),fx+fw/2,334,THEME.muted,12);
  // composition bars: liquid x(A) vs vapour y(A)
  const bar=(y,f,txt)=>{ c.fillStyle=cb; rr(c,790,y,130,22,6); c.fill(); c.fillStyle=ca; c.fillRect(790,y,130*clamp(f,0,1),22); c.strokeStyle=THEME.muted; c.lineWidth=1.5; rr(c,790,y,130,22,6); c.stroke(); label(c,txt,855,y-14,THEME.ink,12); };
  bar(96,r.y,tx('c.ya',{v:fmt(100*r.y,0)})); bar(232,r.x,tx('c.xa',{v:fmt(100*r.x,0)}));
  c.fillStyle=ca; c.beginPath(); c.arc(800,148,7,0,7); c.fill(); c.fillStyle=cb; c.beginPath(); c.arc(800,174,7,0,7); c.fill();
  c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='left'; c.fillText(A,812,148,125); c.fillText(B,812,174,125);
  // the everyday setting
  const ix=855, iy=312;
  if(ex.id==='perfume'){ c.fillStyle='rgba(244,143,177,0.6)'; rr(c,ix-18,iy-10,36,40,8); c.fill(); c.fillStyle='#bdbdbd'; c.fillRect(ix-5,iy-22,10,12); for(let k=0;k<5;k++){ const ph=(t*0.6+k/5)%1; c.globalAlpha=1-ph; c.fillStyle='#f8bbd0'; c.beginPath(); c.arc(ix+10+ph*30,iy-26-ph*20+(k%2)*6,3,0,7); c.fill(); } c.globalAlpha=1; }
  else if(ex.id==='salt'){ c.fillStyle='#78909c'; rr(c,ix-26,iy,52,26,6); c.fill(); for(let k=0;k<4;k++){ const ph=(t*0.7+k/4)%1; c.globalAlpha=0.8*(1-ph); c.fillStyle='#eceff1'; c.beginPath(); c.arc(ix-12+k*8,iy-6-ph*30,4,0,7); c.fill(); } c.globalAlpha=1; c.fillStyle='#ff7043'; c.fillRect(ix-22,iy+28,44,5); }
  else if(ex.id==='drink'){ c.strokeStyle='#cfd8dc'; c.lineWidth=2; c.beginPath(); c.moveTo(ix-16,iy-14); c.lineTo(ix-12,iy+30); c.lineTo(ix+12,iy+30); c.lineTo(ix+16,iy-14); c.stroke(); c.fillStyle='rgba(255,183,77,0.6)'; c.fillRect(ix-13,iy+4,26,25); }
  else if(ex.id==='sanitizer'){ c.fillStyle='rgba(255,224,178,0.8)'; rr(c,ix-18,iy-14,36,48,8); c.fill(); c.fillStyle='#546e7a'; c.fillRect(ix-4,iy-30,8,16); c.fillRect(ix-4,iy-30,22,6);
    const u=t>=999?0:((t*0.8)%1); if(u<0.5){ c.fillStyle='rgba(255,255,255,0.8)'; c.beginPath(); c.arc(ix+20,iy-22+u*30,3,0,7); c.fill(); } }
  else if(ex.id==='acetone'){ c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(ix-6,iy-26); c.lineTo(ix-6,iy-2); c.lineTo(ix-22,iy+28); c.lineTo(ix+22,iy+28); c.lineTo(ix+6,iy-2); c.lineTo(ix+6,iy-26); c.stroke();
    c.fillStyle='rgba(240,98,146,0.45)'; c.beginPath(); c.moveTo(ix-14,iy+12); c.lineTo(ix+14,iy+12); c.lineTo(ix+21,iy+27); c.lineTo(ix-21,iy+27); c.fill(); c.globalAlpha=0.5+0.4*Math.sin(t*3); c.fillStyle='#fff'; c.beginPath(); c.arc(ix,iy-32,4,0,7); c.fill(); c.globalAlpha=1; }
  else { c.fillStyle='#90a4ae'; c.fillRect(ix-8,iy-30,16,62); for(let k=0;k<3;k++){ c.fillStyle=THEME.muted; c.fillRect(ix-14,iy-20+k*18,28,3); } c.fillStyle='#ff7043'; c.globalAlpha=0.5+0.4*Math.sin(t*5); c.beginPath(); c.arc(ix,iy+40,7,0,7); c.fill(); c.globalAlpha=1; }
  label(c,tx('c.'+ex.id),ix,iy+58,THEME.muted,11);
  // 3) cards
  const cards=[[tx('v.P'),fmt(r.P,2)+' kPa'],[tx('v.pa',{a:A}),fmt(r.pA,2)+' kPa'],[tx('v.pb',{b:B}),fmt(r.pB,2)+' kPa'],[tx('v.ya',{a:A}),fmt(100*r.y,1)+' %']];
  cards.forEach(([a,b],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+110,430,205); c.fillStyle=i===0?THEME.gold:THEME.ink; c.font='900 26px '+CF; c.fillText(b,x+110,478,205); });
},
problems(p,r,ex){ const A=tx(ex.id+'.A'), B=tx(ex.id+'.B');
  const cur={from:true,q:tx('q1',{a:A,b:B,x:fmt(r.x,2),pa:fmt(r.pa,2),pb:fmt(r.pb,2)}),
    steps:[r.w?`γ(A) = e^(${fmt(r.w,1)} × ${fmt(r.xb,2)}²) = ${fmt(Math.exp(r.w*r.xb*r.xb),3)} · γ(B) = e^(${fmt(r.w,1)} × ${fmt(r.x,2)}²) = ${fmt(Math.exp(r.w*r.x*r.x),3)}`:'P = x(A)·P°(A) + x(B)·P°(B)',
      r.w?`p(A) = ${fmt(r.x,2)} × ${fmt(r.pa,2)} × γ(A) = ${fmt(r.pA,2)} kPa · p(B) = ${fmt(r.xb,2)} × ${fmt(r.pb,2)} × γ(B) = ${fmt(r.pB,2)} kPa`:`p(A) = ${fmt(r.x,2)} × ${fmt(r.pa,2)} = ${fmt(r.pA,2)} kPa · p(B) = ${fmt(r.xb,2)} × ${fmt(r.pb,2)} = ${fmt(r.pB,2)} kPa`,`P = ${fmt(r.pA,2)} + ${fmt(r.pB,2)} = ${fmt(r.P,2)} kPa`,`y(A) = ${fmt(r.pA,2)} ÷ ${fmt(r.P,2)} = ${fmt(r.y,3)}`],
    ans:tx('a1',{P:fmt(r.P,2),y:fmt(100*r.y,1),a:A})};
  const [pa2,pb2]=pick([[12,4],[10,2],[20,8],[9,3],[16,6]]), x2=pick([0.2,0.25,0.4,0.5,0.75]), P2=x2*pa2+(1-x2)*pb2;
  const q2={q:tx('q2',{pa:pa2,pb:pb2,x:x2}),steps:['P = x(A)·P°(A) + x(B)·P°(B)',`P = ${x2} × ${pa2} + ${fmt(1-x2,2)} × ${pb2} = ${fmt(P2,2)} kPa`],ans:'P = '+fmt(P2,2)+' kPa'};
  const [n3,w3]=pick([[0.5,9.5],[1,19],[0.2,9.8],[2,48],[1,24]]), P03=pick([3.17,101.3,2.34]), xw=w3/(n3+w3), P3=P03*xw;
  const q3={q:tx('q3',{n:n3,w:w3,p:P03}),steps:[`x(${tx('salt.A')}) = ${w3} ÷ (${w3} + ${n3}) = ${fmt(xw,3)}`,`P = ${fmt(xw,3)} × ${P03} = ${fmt(P3,2)} kPa`,tx('s3',{d:fmt(100*(1-xw),1)})],ans:'P ≈ '+fmt(P3,2)+' kPa'};
  const [pa4,pb4]=pick([[12,4],[10,2],[9,3],[20,5]]), x4=pick([0.2,0.25,0.5,0.6,0.75]), P4=x4*pa4+(1-x4)*pb4;
  const q4={q:tx('q4',{pa:pa4,pb:pb4,P:fmt(P4,2)}),steps:['P = P°(B) + x(A)·(P°(A) − P°(B))',`x(A) = (${fmt(P4,2)} − ${pb4}) ÷ (${pa4} − ${pb4}) = ${fmt(x4,2)}`],ans:'x(A) = '+fmt(x4,2)};
  // classify the deviation from the measured pressure
  const [pa5,pb5]=pick([[12,4],[10,6],[20,8]]), x5=pick([0.4,0.5,0.6]), Pi5=x5*pa5+(1-x5)*pb5, up5=pick([1,-1]), P5=Pi5*(1+up5*pick([0.12,0.2]));
  const q5={q:tx('q5',{pa:pa5,pb:pb5,x:x5,P:fmt(P5,2)}),steps:[`Σ x·P° = ${x5} × ${pa5} + ${fmt(1-x5,2)} × ${pb5} = ${fmt(Pi5,2)} kPa`,tx(up5>0?'s5p':'s5m',{P:fmt(P5,2),Pi:fmt(Pi5,2)})],ans:tx(up5>0?'a5p':'a5m')};
  // azeotropes
  const z6=pick(['eth','hno3','hcl']);
  const q6={q:tx('q6.'+z6),steps:[tx('s6.'+z6),tx('s6b')],ans:tx('a6.'+z6)};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const KW=x.KW;
  const pr=nums.filter(n=>n.kind==='pressure'); if(pr[0]) setP('pa',pr[0].v*pr[0].f); if(pr[1]) setP('pb',pr[1].v*pr[1].f);
  const mf=q.match(/(?:mole fraction|fracci[oó]n molar|x\s*\(?\s*a\s*\)?\s*=|मोल अंश|మోల్ భిన్న[ంమ]?|மோல் பின்னம்?|ಮೋಲ್ ಭಿನ್ನರಾಶಿ|ಮೋಲ್ ಅಂಶ)[^\d]{0,24}(\d*\.\d+|[01](?![\d.]))/);
  if(mf){ setP('x',+mf[1]); nums.forEach(n=>{ if(!n.kind&&Math.abs(n.v-mf[1])<1e-9) n.kind='used'; }); }
  if(x.has(q,KW.nonvol||[])) setP('pb',0,tx('p.pb')+' = 0');
  if(x.has(q,KW.dpos||[])) setP('dev',DV[1],tx('p.dev')+': '+tx('dv.1')); else if(x.has(q,KW.dneg||[])) setP('dev',DV[2],tx('p.dev')+': '+tx('dv.2'));
  nums.forEach(n=>{ if(!n.kind&&x.has(q,KW.deg||[])&&[20,25,100].includes(n.v)) n.kind='used'; }); },
tests:[
  ["en","perfume: ethanol and scent oil, vapour pressure 5.9 kPa and 0.1 kPa, mole fraction 0.9","perfume",{"x":0.9,"pa":5.9,"pb":0.1}],
  ["en","salt water at 100 degrees: vapour pressure of water 101.3 kPa, mole fraction of water 0.95, salt is non-volatile","salt",{"x":0.95,"pa":101.3,"pb":0}],
  ["en","alcohol and water vapour pressure: ethanol 7.9 kPa, water 3.2 kPa, mole fraction 0.4","drink",{"x":0.4,"pa":7.9,"pb":3.2}],
  ["en","Raoult's law for distillation of a mixture of benzene and toluene: 12.7 kPa and 3.8 kPa, mole fraction 0.3","distil",{"x":0.3,"pa":12.7,"pb":3.8}],
  ["es","perfume: presión de vapor del etanol 5.9 kPa, fracción molar 0.8","perfume",{"x":0.8,"pa":5.9,"pb":0.1}],
  ["es","ley de Raoult en la destilación de benceno y tolueno, fracción molar 0.5","distil",{"x":0.5,"pa":12.7,"pb":3.8}],
  ["hi","नमक का पानी: वाष्प दाब 101.3 kPa, जल का मोल अंश 0.97","salt",{"x":0.97,"pa":101.3,"pb":0}],
  ["hi","इत्र में एथेनॉल का वाष्प दाब, राउल्ट का नियम","perfume",{"x":0.9,"pa":5.9,"pb":0.1}],
  ["te","ఆల్కహాల్, నీటి మిశ్రమం బాష్ప పీడనం: మోల్ భిన్నం 0.4","drink",{"x":0.4,"pa":7.9,"pb":3.2}],
  ["te","బెంజీన్, టోలీన్ స్వేదనం: రౌల్ట్ నియమం","distil",{"x":0.5,"pa":12.7,"pb":3.8}],
  ["ta","உப்பு நீரின் ஆவி அழுத்தம்: நீரின் மோல் பின்னம் 0.9","salt",{"x":0.9,"pa":101.3,"pb":0}],
  ["ta","வாசனைத் திரவியத்தில் எத்தனால்: ரௌல்ட் விதி, ஆவி அழுத்தம் 5.9 kPa","perfume",{"x":0.9,"pa":5.9,"pb":0.1}],
  ["kn","ಆಲ್ಕೋಹಾಲ್ ಮತ್ತು ನೀರಿನ ಬಾಷ್ಪ ಒತ್ತಡ: ರೌಲ್ಟ್ ನಿಯಮ","drink",{"x":0.4,"pa":7.9,"pb":3.2}],
  ["kn","ಬೆಂಜೀನ್ ಮತ್ತು ಟೊಲ್ಯೂನ್ ಆಸವನ: ಮೋಲ್ ಭಿನ್ನರಾಶಿ 0.6","distil",{"x":0.6,"pa":12.7,"pb":3.8}],
  ["en","hand sanitizer factory: ethanol and water show positive deviation from Raoult's law and an azeotrope","sanitizer",{"x":0.5,"pa":7.9,"pb":3.2,"dev":"ΔH > 0 · P ↑"}],
  ["en","chloroform and acetone: negative deviation from Raoult's law, mole fraction 0.4","acetone",{"x":0.4,"pa":30.8,"pb":26.2,"dev":"ΔH < 0 · P ↓"}],
  ["es","fábrica de gel desinfectante: etanol y agua, desviación positiva de la ley de Raoult, azeótropo","sanitizer",{"x":0.5,"dev":"ΔH > 0 · P ↑"}],
  ["es","cloroformo y acetona: desviación negativa de la ley de Raoult","acetone",{"x":0.5,"dev":"ΔH < 0 · P ↓"}],
  ["hi","हैंड सैनिटाइज़र कारखाना: एथेनॉल और पानी, राउल्ट नियम से धनात्मक विचलन, स्थिरक्वाथी","sanitizer",{"x":0.5,"dev":"ΔH > 0 · P ↑"}],
  ["hi","क्लोरोफॉर्म और ऐसीटोन: राउल्ट नियम से ऋणात्मक विचलन","acetone",{"x":0.5,"dev":"ΔH < 0 · P ↓"}],
  ["te","హ్యాండ్ శానిటైజర్ కర్మాగారం: ఇథనాల్, నీరు, రౌల్ట్ నియమం నుండి ధన విచలనం","sanitizer",{"x":0.5,"dev":"ΔH > 0 · P ↑"}],
  ["te","క్లోరోఫామ్, అసిటోన్: రౌల్ట్ నియమం నుండి ఋణ విచలనం","acetone",{"x":0.5,"dev":"ΔH < 0 · P ↓"}],
  ["ta","கை சுத்திகரிப்பான் தொழிற்சாலை: எத்தனால், நீர், ரௌல்ட் விதியிலிருந்து நேர் விலக்கம்","sanitizer",{"x":0.5,"dev":"ΔH > 0 · P ↑"}],
  ["ta","குளோரோஃபார்ம், அசிட்டோன்: ரௌல்ட் விதியிலிருந்து எதிர் விலக்கம்","acetone",{"x":0.5,"dev":"ΔH < 0 · P ↓"}],
  ["kn","ಹ್ಯಾಂಡ್ ಸ್ಯಾನಿಟೈಸರ್ ಕಾರ್ಖಾನೆ: ಎಥನಾಲ್ ಮತ್ತು ನೀರು, ರೌಲ್ಟ್ ನಿಯಮದಿಂದ ಧನಾತ್ಮಕ ವಿಚಲನೆ","sanitizer",{"x":0.5,"dev":"ΔH > 0 · P ↑"}],
  ["kn","ಕ್ಲೋರೋಫಾರ್ಮ್ ಮತ್ತು ಅಸಿಟೋನ್: ರೌಲ್ಟ್ ನಿಯಮದಿಂದ ಋಣಾತ್ಮಕ ವಿಚಲನೆ","acetone",{"x":0.5,"dev":"ΔH < 0 · P ↓"}]
],
i18n:{
 en:{
   "sw.st_perfume":"Perfume is mostly ethanol with a little scent oil.","sw.st_salt":"Salty water has to get hotter before it boils.","sw.st_drink":"Above a drink of alcohol and water, the air holds both vapours.","sw.st_distil":"A factory separates benzene and toluene by distilling.","sw.st_sanitizer":"A factory makes ethanol for hand sanitiser from an ethanol–water mix.","sw.st_acetone":"In a lab demo, acetone and chloroform are mixed.","sw.board":"Board: the liquid is {xp} % {A} and {xbp} % {B} (shares of the molecules).","sw.idea":"Molecules escape from a liquid's surface and push on the space above: <b>vapour pressure</b> (in kPa, kilopascals). In a mix, each liquid pushes only by its <b>share</b> (Raoult's law).","sw.pureA":"This is pure {A}, so the pressure is just its own: <b>{P} kPa</b>.","sw.noAnv":"100 % {B} is not a liquid mix at all, and {B} gives off no vapour: the pressure is <b>0 kPa</b>. This end of the slider is not a real solution.","sw.noA":"There is no {A} at all, so the pressure is just {B}'s own: <b>{P} kPa</b>.","sw.nv":"{Bc} does not evaporate, so only {A} pushes: {x} × {pa} {eq} <b>{P} kPa</b>, which is {low} % lower than pure {A}.","sw.nvSalt":"So it must get hotter than 100 °C to boil.","sw.ideal":"{Ac}: {x} × {pa} {eqA} {pA} kPa. {Bc}: {xb} × {pb} {eqB} {pB} kPa. Total: <b>{P} kPa</b>.","sw.nonHi":"Raoult's simple rule would give {Pid} kPa, but this mix is not ideal: the real total is <b>{P} kPa</b>, higher: the two kinds hold each other weakly, so more escape.","sw.nonLo":"Raoult's simple rule would give {Pid} kPa, but this mix is not ideal: the real total is <b>{P} kPa</b>, lower: the two kinds hold each other tightly, so fewer escape.","sw.vap":"The vapour above is {yp} % {A}, while the liquid is {xp} %: the vapour is richer in the liquid that escapes more easily.","sw.az":"At about {az} % {A} the vapour matches the liquid (an azeotrope): distilling cannot get past it.","sw.safe":"Safety: teacher demo in a fume cupboard; chloroform is harmful to breathe.","sw.try":"Try it: slide the share of A and watch the total pressure move along the graph line.",
  "name":"Solutions: Raoult's Law & Vapour Pressure",
  "fsub":"in an ideal solution each liquid's vapour pressure is its mole fraction × its pure vapour pressure; the vapour is richer in the more volatile liquid",
  "idea":"Molecules escape from the surface of a liquid and press on the space above: its vapour pressure. In a mixture, each liquid has fewer molecules at the surface, so its partial pressure is p = x·P°, where x is its mole fraction. The total is the sum. A dissolved solid that does not evaporate (salt, sugar) lowers the solvent's vapour pressure by exactly its own mole fraction.",
  "p.x":"mole fraction of A in the liquid x(A)","p.pa":"vapour pressure of pure A, P°(A)","p.pb":"vapour pressure of pure B, P°(B)",
  "ex.perfume":"🌸 Perfume: ethanol + scent oil","ex.salt":"🧂 Salt water boils later","ex.drink":"🍶 Alcohol–water vapour","ex.distil":"🏭 Distilling a mixture",
  "perfume.A":"ethanol","perfume.B":"scent oil","salt.A":"water","salt.B":"salt","drink.A":"ethanol","drink.B":"water","distil.A":"benzene","distil.B":"toluene",
  "v.pa":"partial pressure of {a}","v.pb":"partial pressure of {b}","v.P":"total vapour pressure P","v.xa":"{a} in the liquid","v.ya":"{a} in the vapour","v.low":"lowering vs pure A",
  "t1":"Raoult's law: each liquid adds its own share. {a}: {x} × {pa} = {pA} kPa; {b}: {xb} × {pb} = {pB} kPa.",
  "t2":"Total vapour pressure P = {P} kPa. The vapour is {y} % {a}, while the liquid is {xa} %: the vapour is always richer in the more volatile liquid.",
  "t2n":"{b} does not evaporate, so P = x(A)·P°(A) = {P} kPa: the vapour pressure is {d} % lower than pure {a}, the same as the mole fraction of {b} (relative lowering).",
  "t3":"Ask: why does a wet towel dipped in sea water dry more slowly than one dipped in tap water? (Dissolved salt lowers the vapour pressure of the water, so it evaporates more slowly.)",
  "t4.perfume":"Perfume is mostly ethanol, which evaporates fast and carries the scent. The scent oils have very low vapour pressure, so they stay on the skin and are released slowly for hours.",
  "t4.salt":"At 100 °C pure water has vapour pressure 101.3 kPa and boils. With salt in it the vapour pressure is lower, so it must get a little hotter to reach 101.3 kPa and boil (boiling point elevation). Salt gives two ions, so count its particles twice.",
  "t4.drink":"Over a mix of ethanol and water, the vapour holds more ethanol than the liquid does, because ethanol is more volatile. Real alcohol–water mixtures deviate from Raoult's law a little, which is why they cannot be fully separated by distillation.",
  "t4.distil":"In a distillation column the vapour is richer in the more volatile liquid. Condensing it and boiling again, tray after tray, makes it purer each time: this is how refineries and labs separate liquids with close boiling points.",
  "c.graph":"vapour pressure against x(A)","c.pureA":"pure {a}","c.pureB":"pure {b}","c.flask":"closed flask","c.vap":"vapour","c.liq":"liquid","c.ya":"vapour: {v} % A","c.xa":"liquid: {v} % A",
  "c.perfume":"perfume","c.salt":"salted water","c.drink":"mixed drink","c.distil":"column",
  "q1":"On the board: {a} (x = {x}, P° = {pa} kPa) mixed with {b} (P° = {pb} kPa). Find the total vapour pressure and the share of {a} in the vapour.",
  "a1":"P = {P} kPa, vapour {y} % {a}",
  "q2":"Two liquids form an ideal solution: P°(A) = {pa} kPa, P°(B) = {pb} kPa, x(A) = {x}. Find the total vapour pressure.",
  "q3":"{n} mol of a non-volatile solute is dissolved in {w} mol of water whose vapour pressure is {p} kPa. Find the vapour pressure of the solution.",
  "s3":"relative lowering = x(solute) = {d} %",
  "q4":"An ideal mixture of A (P° = {pa} kPa) and B (P° = {pb} kPa) has total vapour pressure {P} kPa. Find x(A).",
  "p.dev":"type of solution",
  "dv.0":"ideal",
  "dv.1":"positive deviation",
  "dv.2":"negative deviation",
  "ex.sanitizer":"🧴 Hand-sanitiser ethanol (factory)",
  "ex.acetone":"⚗️ Chloroform + acetone (lab demo)",
  "sanitizer.A":"ethanol",
  "sanitizer.B":"water",
  "acetone.A":"acetone",
  "acetone.B":"chloroform",
  "v.dev":"solution type",
  "v.az":"azeotrope",
  "t5.0":"Ideal solution: A–B attractions equal A–A and B–B, so it obeys Raoult's law at every composition (ΔH of mixing = 0, ΔV of mixing = 0); P = {P} k⁠Pa lies on the straight line.",
  "t5.1":"Positive deviation: A–B attractions are weaker than in the pure liquids, so molecules escape more easily: P = {P} k⁠Pa is above Raoult's {Pid} k⁠Pa. Mixing absorbs heat (ΔH > 0) and the volume grows (ΔV > 0). Examples: ethanol + water, ethanol + acetone.",
  "t5.2":"Negative deviation: A–B attractions (such as hydrogen bonds between chloroform and acetone) are stronger, so fewer molecules escape: P = {P} k⁠Pa is below Raoult's {Pid} k⁠Pa. Mixing gives out heat (ΔH < 0) and the volume shrinks (ΔV < 0). Examples: chloroform + acetone, nitric acid + water.",
  "t6p":"Azeotrope at x({a}) ≈ {az}: the total pressure is highest there, so the mixture boils at its lowest temperature (minimum-boiling azeotrope) and the vapour has the same composition as the liquid. Distillation cannot go past it: ethanol stops at about 95.6 % by mass.",
  "t6m":"Azeotrope at x({a}) ≈ {az}: the total pressure is lowest there, so it boils at the highest temperature (maximum-boiling azeotrope), and vapour and liquid have the same composition. Example: about 68 % nitric acid in water.",
  "t6n":"No azeotrope here: the total pressure stays between the two pure liquids, so fractional distillation can separate them.",
  "t4.sanitizer":"Hand-sanitiser makers distil ethanol from fermented liquid, but distillation stops at the ethanol–water azeotrope (about 95.6 % ethanol, boiling at 78.1 °C). Pure ethanol needs other methods. Ethanol is flammable: factory work only.",
  "t4.acetone":"Chloroform and acetone hydrogen-bond to each other, so the vapour pressure is lower than Raoult's law predicts and they form a maximum-boiling azeotrope. Chloroform is toxic: a teacher's demonstration in a fume cupboard only.",
  "c.sanitizer":"sanitiser",
  "c.acetone":"fume cupboard",
  "c.az":"azeotrope",
  "q5":"Liquids A (P° = {pa} k⁠Pa) and B (P° = {pb} k⁠Pa) are mixed with x(A) = {x}. The measured vapour pressure is {P} k⁠Pa. Is the solution ideal, or does it deviate positively or negatively?",
  "s5p":"{P} k⁠Pa > {Pi} k⁠Pa: more vapour than Raoult's law predicts",
  "s5m":"{P} k⁠Pa < {Pi} k⁠Pa: less vapour than Raoult's law predicts",
  "a5p":"positive deviation (weaker A–B attractions, ΔH > 0)",
  "a5m":"negative deviation (stronger A–B attractions, ΔH < 0)",
  "q6.eth":"Ethanol and water form an azeotrope at 95.6 % ethanol (by mass) that boils at 78.1 °C. Which type is it, and can distillation give pure ethanol?",
  "q6.hno3":"Nitric acid and water form an azeotrope at about 68 % nitric acid (by mass) that boils at about 393 K. Which type is it?",
  "q6.hcl":"Hydrochloric acid and water form an azeotrope at 20.2 % H⁠Cl that boils at 108.6 °C. Which type is it?",
  "s6.eth":"It boils below both pure liquids (78.1 °C < 78.4 °C and 100 °C) → positive deviation",
  "s6.hno3":"It boils above both pure liquids (393 K > 373 K and about 356 K) → negative deviation",
  "s6.hcl":"It boils above water (108.6 °C > 100 °C) → negative deviation",
  "s6b":"At an azeotrope the vapour has the same composition as the liquid, so distillation cannot separate it any further.",
  "a6.eth":"minimum-boiling azeotrope; no, distillation stops at 95.6 %",
  "a6.hno3":"maximum-boiling azeotrope",
  "a6.hcl":"maximum-boiling azeotrope"
 },
 es:{
   "sw.st_perfume":"El perfume es sobre todo etanol con un poco de aceite aromático.","sw.st_salt":"El agua salada tiene que calentarse más antes de hervir.","sw.st_drink":"Sobre una bebida de alcohol y agua, el aire contiene los dos vapores.","sw.st_distil":"Una fábrica separa benceno y tolueno por destilación.","sw.st_sanitizer":"Una fábrica obtiene etanol para gel desinfectante a partir de una mezcla de etanol y agua.","sw.st_acetone":"En una demostración de laboratorio se mezclan acetona y cloroformo.","sw.board":"Tablero: el líquido es {xp} % {A} y {xbp} % {B} (partes de las moléculas).","sw.idea":"Las moléculas escapan de la superficie de un líquido y empujan el espacio de arriba: <b>presión de vapor</b> (en kPa, kilopascales). En una mezcla, cada líquido empuja solo según su <b>parte</b> (ley de Raoult).","sw.pureA":"Esto es {A} puro, así que la presión es solo la suya: <b>{P} kPa</b>.","sw.noAnv":"100 % {B} no es una mezcla líquida, y {B} no suelta vapor: la presión es <b>0 kPa</b>. Este extremo del control no es una disolución real.","sw.noA":"No hay nada de {A}, así que la presión es solo la de {B}: <b>{P} kPa</b>.","sw.nv":"{Bc} no se evapora, así que solo empuja {A}: {x} × {pa} {eq} <b>{P} kPa</b>, que es un {low} % menos que {A} puro.","sw.nvSalt":"Por eso tiene que calentarse por encima de 100 °C para hervir.","sw.ideal":"{Ac}: {x} × {pa} {eqA} {pA} kPa. {Bc}: {xb} × {pb} {eqB} {pB} kPa. Total: <b>{P} kPa</b>.","sw.nonHi":"La regla simple de Raoult daría {Pid} kPa, pero esta mezcla no es ideal: el total real es <b>{P} kPa</b>, mayor: los dos tipos se sujetan débilmente, así que escapan más.","sw.nonLo":"La regla simple de Raoult daría {Pid} kPa, pero esta mezcla no es ideal: el total real es <b>{P} kPa</b>, menor: los dos tipos se sujetan con fuerza, así que escapan menos.","sw.vap":"El vapor de arriba es {yp} % {A}, mientras que el líquido es {xp} %: el vapor es más rico en el líquido que escapa con más facilidad.","sw.az":"Hacia el {az} % de {A}, el vapor iguala al líquido (un azeótropo): la destilación no puede pasar de ahí.","sw.safe":"Seguridad: demostración del profesor en una campana de gases; respirar cloroformo es dañino.","sw.try":"Pruébalo: desliza la parte de A y mira cómo la presión total se mueve por la línea de la gráfica.",
  "name":"Disoluciones: ley de Raoult y presión de vapor",
  "fsub":"en una disolución ideal la presión de vapor de cada líquido es su fracción molar × su presión de vapor pura; el vapor es más rico en el líquido más volátil",
  "idea":"Las moléculas escapan de la superficie de un líquido y empujan el espacio de encima: es su presión de vapor. En una mezcla, cada líquido tiene menos moléculas en la superficie, así que su presión parcial es p = x·P°, con x su fracción molar. La total es la suma. Un sólido disuelto que no se evapora (sal, azúcar) baja la presión de vapor del disolvente justo en su propia fracción molar.",
  "p.x":"fracción molar de A en el líquido x(A)","p.pa":"presión de vapor de A puro, P°(A)","p.pb":"presión de vapor de B puro, P°(B)",
  "ex.perfume":"🌸 Perfume: etanol + aceite aromático","ex.salt":"🧂 El agua salada hierve más tarde","ex.drink":"🍶 Vapor de alcohol y agua","ex.distil":"🏭 Destilar una mezcla",
  "perfume.A":"etanol","perfume.B":"aceite aromático","salt.A":"agua","salt.B":"sal","drink.A":"etanol","drink.B":"agua","distil.A":"benceno","distil.B":"tolueno",
  "v.pa":"presión parcial del {a}","v.pb":"presión parcial del {b}","v.P":"presión de vapor total P","v.xa":"{a} en el líquido","v.ya":"{a} en el vapor","v.low":"descenso frente a A puro",
  "t1":"Ley de Raoult: cada líquido aporta su parte. {a}: {x} × {pa} = {pA} kPa; {b}: {xb} × {pb} = {pB} kPa.",
  "t2":"Presión de vapor total P = {P} kPa. El vapor tiene {y} % de {a} y el líquido {xa} %: el vapor siempre es más rico en el líquido más volátil.",
  "t2n":"{b} no se evapora, así que P = x(A)·P°(A) = {P} kPa: la presión de vapor es {d} % menor que la del {a} puro, igual a la fracción molar de {b} (descenso relativo).",
  "t3":"Pregunta: ¿por qué una toalla mojada en agua de mar se seca más despacio que una mojada en agua del grifo? (La sal disuelta baja la presión de vapor del agua y se evapora más despacio.)",
  "t4.perfume":"El perfume es sobre todo etanol, que se evapora rápido y lleva el aroma. Los aceites aromáticos tienen una presión de vapor muy baja: quedan en la piel y se liberan despacio durante horas.",
  "t4.salt":"A 100 °C el agua pura tiene presión de vapor 101.3 kPa y hierve. Con sal la presión de vapor es menor, así que debe calentarse algo más para llegar a 101.3 kPa (ascenso del punto de ebullición). La sal da dos iones: cuenta sus partículas dos veces.",
  "t4.drink":"Sobre una mezcla de etanol y agua, el vapor tiene más etanol que el líquido, porque el etanol es más volátil. Las mezclas reales de alcohol y agua se desvían un poco de la ley de Raoult, y por eso no se separan del todo destilando.",
  "t4.distil":"En una columna de destilación el vapor es más rico en el líquido más volátil. Al condensarlo y hervirlo otra vez, plato tras plato, se purifica cada vez más: así separan líquidos de puntos de ebullición cercanos las refinerías y los laboratorios.",
  "c.graph":"presión de vapor frente a x(A)","c.pureA":"{a} puro","c.pureB":"{b} puro","c.flask":"matraz cerrado","c.vap":"vapor","c.liq":"líquido","c.ya":"vapor: {v} % A","c.xa":"líquido: {v} % A",
  "c.perfume":"perfume","c.salt":"agua salada","c.drink":"bebida mezclada","c.distil":"columna",
  "q1":"En la pizarra: {a} (x = {x}, P° = {pa} kPa) mezclado con {b} (P° = {pb} kPa). Halla la presión de vapor total y la parte de {a} en el vapor.",
  "a1":"P = {P} kPa, vapor con {y} % de {a}",
  "q2":"Dos líquidos forman una disolución ideal: P°(A) = {pa} kPa, P°(B) = {pb} kPa, x(A) = {x}. Halla la presión de vapor total.",
  "q3":"Se disuelven {n} mol de un soluto no volátil en {w} mol de agua cuya presión de vapor es {p} kPa. Halla la presión de vapor de la disolución.",
  "s3":"descenso relativo = x(soluto) = {d} %",
  "q4":"Una mezcla ideal de A (P° = {pa} kPa) y B (P° = {pb} kPa) tiene presión de vapor total {P} kPa. Halla x(A).",
  "p.dev":"tipo de disolución",
  "dv.0":"disolución ideal",
  "dv.1":"desviación positiva",
  "dv.2":"desviación negativa",
  "ex.sanitizer":"🧴 Etanol para gel desinfectante (fábrica)",
  "ex.acetone":"⚗️ Cloroformo + acetona (demostración)",
  "sanitizer.A":"etanol",
  "sanitizer.B":"agua",
  "acetone.A":"acetona",
  "acetone.B":"cloroformo",
  "v.dev":"tipo de disolución",
  "v.az":"azeótropo",
  "t5.0":"Disolución ideal: las atracciones A–B igualan a las A–A y B–B, así que cumple la ley de Raoult en toda composición (ΔH de mezcla = 0, ΔV de mezcla = 0); P = {P} k⁠Pa está sobre la recta.",
  "t5.1":"Desviación positiva: las atracciones A–B son más débiles que en los líquidos puros y las moléculas escapan con más facilidad: P = {P} k⁠Pa supera los {Pid} k⁠Pa de Raoult. Al mezclar se absorbe calor (ΔH > 0) y el volumen crece (ΔV > 0). Ejemplos: etanol + agua, etanol + acetona.",
  "t5.2":"Desviación negativa: las atracciones A–B (como los puentes de hidrógeno entre cloroformo y acetona) son más fuertes y escapan menos moléculas: P = {P} k⁠Pa queda por debajo de los {Pid} k⁠Pa de Raoult. Al mezclar se desprende calor (ΔH < 0) y el volumen disminuye (ΔV < 0). Ejemplos: cloroformo + acetona, ácido nítrico + agua.",
  "t6p":"Azeótropo en x({a}) ≈ {az}: allí la presión total es máxima, así que la mezcla hierve a su temperatura más baja (azeótropo de punto de ebullición mínimo) y el vapor tiene la misma composición que el líquido. La destilación no puede pasar de ahí: el etanol se queda en un 95.6 % en masa.",
  "t6m":"Azeótropo en x({a}) ≈ {az}: allí la presión total es mínima, así que hierve a la temperatura más alta (azeótropo de punto de ebullición máximo), y vapor y líquido tienen la misma composición. Ejemplo: ácido nítrico al 68 % en agua.",
  "t6n":"Aquí no hay azeótropo: la presión total queda entre la de los dos líquidos puros, así que la destilación fraccionada puede separarlos.",
  "t4.sanitizer":"Los fabricantes de gel desinfectante destilan etanol del líquido fermentado, pero la destilación se detiene en el azeótropo etanol–agua (95.6 % de etanol, hierve a 78.1 °C). El etanol puro requiere otros métodos. El etanol es inflamable: solo trabajo de fábrica.",
  "t4.acetone":"El cloroformo y la acetona forman puentes de hidrógeno entre sí, así que la presión de vapor es menor que la que predice Raoult y forman un azeótropo de ebullición máxima. El cloroformo es tóxico: solo demostración del docente en una campana de gases.",
  "c.sanitizer":"desinfectante",
  "c.acetone":"campana de gases",
  "c.az":"azeótropo",
  "q5":"Se mezclan los líquidos A (P° = {pa} k⁠Pa) y B (P° = {pb} k⁠Pa) con x(A) = {x}. La presión de vapor medida es {P} k⁠Pa. ¿La disolución es ideal o se desvía positiva o negativamente?",
  "s5p":"{P} k⁠Pa > {Pi} k⁠Pa: más vapor del que predice la ley de Raoult",
  "s5m":"{P} k⁠Pa < {Pi} k⁠Pa: menos vapor del que predice la ley de Raoult",
  "a5p":"desviación positiva (atracciones A–B más débiles, ΔH > 0)",
  "a5m":"desviación negativa (atracciones A–B más fuertes, ΔH < 0)",
  "q6.eth":"El etanol y el agua forman un azeótropo con 95.6 % de etanol (en masa) que hierve a 78.1 °C. ¿De qué tipo es y puede la destilación dar etanol puro?",
  "q6.hno3":"El ácido nítrico y el agua forman un azeótropo con cerca del 68 % de ácido nítrico (en masa) que hierve a unos 393 K. ¿De qué tipo es?",
  "q6.hcl":"El ácido clorhídrico y el agua forman un azeótropo con 20.2 % de H⁠Cl que hierve a 108.6 °C. ¿De qué tipo es?",
  "s6.eth":"Hierve por debajo de los dos líquidos puros (78.1 °C < 78.4 °C y 100 °C) → desviación positiva",
  "s6.hno3":"Hierve por encima de los dos líquidos puros (393 K > 373 K y unos 356 K) → desviación negativa",
  "s6.hcl":"Hierve por encima del agua (108.6 °C > 100 °C) → desviación negativa",
  "s6b":"En un azeótropo el vapor tiene la misma composición que el líquido, así que la destilación ya no puede separarlo.",
  "a6.eth":"azeótropo de ebullición mínima; no, la destilación se detiene en 95.6 %",
  "a6.hno3":"azeótropo de ebullición máxima",
  "a6.hcl":"azeótropo de ebullición máxima"
 },
 hi:{
   "sw.st_perfume":"इत्र ज़्यादातर एथेनॉल होता है, थोड़े से सुगंधित तेल के साथ।","sw.st_salt":"नमकीन पानी को उबलने से पहले ज़्यादा गरम होना पड़ता है।","sw.st_drink":"अल्कोहल और पानी के पेय के ऊपर हवा में दोनों की वाष्प होती है।","sw.st_distil":"एक कारखाना आसवन से बेंज़ीन और टॉलूईन अलग करता है।","sw.st_sanitizer":"एक कारखाना एथेनॉल–पानी के मिश्रण से हैंड सैनिटाइज़र के लिए एथेनॉल बनाता है।","sw.st_acetone":"प्रयोगशाला के एक प्रदर्शन में एसीटोन और क्लोरोफ़ॉर्म मिलाए जाते हैं।","sw.board":"बोर्ड: द्रव में {xp} % {A} और {xbp} % {B} है (अणुओं के हिस्से)।","sw.idea":"अणु द्रव की सतह से निकलकर ऊपर की जगह पर दबाव डालते हैं: <b>वाष्प दाब</b> (kPa, किलोपास्कल में)। मिश्रण में हर द्रव केवल अपने <b>हिस्से</b> जितना दबाव डालता है (राउल्ट का नियम)।","sw.pureA":"यह शुद्ध {A} है, इसलिए दाब बस उसी का है: <b>{P} kPa</b>।","sw.noAnv":"100 % {B} कोई द्रव मिश्रण है ही नहीं, और {B} कोई वाष्प नहीं देता: दाब <b>0 kPa</b> है। स्लाइडर का यह सिरा असली विलयन नहीं है।","sw.noA":"{A} बिल्कुल नहीं है, इसलिए दाब बस {B} का अपना है: <b>{P} kPa</b>।","sw.nv":"{B} वाष्पित नहीं होता, इसलिए केवल {A} दबाव डालता है: {x} × {pa} {eq} <b>{P} kPa</b>, जो शुद्ध {A} से {low} % कम है।","sw.nvSalt":"इसलिए उबलने के लिए उसे 100 °C से ज़्यादा गरम होना पड़ता है।","sw.ideal":"{A}: {x} × {pa} {eqA} {pA} kPa। {B}: {xb} × {pb} {eqB} {pB} kPa। कुल: <b>{P} kPa</b>।","sw.nonHi":"राउल्ट का सरल नियम {Pid} kPa देता, पर यह मिश्रण आदर्श नहीं है: असली कुल <b>{P} kPa</b> है, ज़्यादा: दोनों तरह के अणु एक-दूसरे को कमज़ोर पकड़ते हैं, इसलिए ज़्यादा निकलते हैं।","sw.nonLo":"राउल्ट का सरल नियम {Pid} kPa देता, पर यह मिश्रण आदर्श नहीं है: असली कुल <b>{P} kPa</b> है, कम: दोनों तरह के अणु एक-दूसरे को कसकर पकड़ते हैं, इसलिए कम निकलते हैं।","sw.vap":"ऊपर की वाष्प में {yp} % {A} है, जबकि द्रव में {xp} %: वाष्प में उस द्रव की मात्रा ज़्यादा होती है जो आसानी से निकलता है।","sw.az":"लगभग {az} % {A} पर वाष्प द्रव जैसी ही हो जाती है (स्थिरक्वाथी मिश्रण): आसवन उससे आगे नहीं जा सकता।","sw.safe":"सुरक्षा: शिक्षक का प्रदर्शन, धूम-कक्ष में; क्लोरोफ़ॉर्म साँस में लेना हानिकारक है।","sw.try":"करके देखो: A का हिस्सा खिसकाओ और कुल दाब को ग्राफ़ की रेखा पर चलता देखो।",
  "name":"विलयन: राउल्ट का नियम और वाष्प दाब",
  "fsub":"आदर्श विलयन में हर द्रव का वाष्प दाब = उसका मोल अंश × शुद्ध द्रव का वाष्प दाब; वाष्प में अधिक वाष्पशील द्रव अधिक होता है",
  "idea":"द्रव की सतह से अणु निकलकर ऊपर के स्थान पर दाब डालते हैं: यही उसका वाष्प दाब है। मिश्रण में हर द्रव के कम अणु सतह पर होते हैं, इसलिए उसका आंशिक दाब p = x·P° है, जहाँ x उसका मोल अंश है। कुल दाब इनका योग है। जो घुला ठोस वाष्पित नहीं होता (नमक, चीनी) वह विलायक का वाष्प दाब ठीक अपने मोल अंश जितना घटाता है।",
  "p.x":"द्रव में A का मोल अंश x(A)","p.pa":"शुद्ध A का वाष्प दाब P°(A)","p.pb":"शुद्ध B का वाष्प दाब P°(B)",
  "ex.perfume":"🌸 इत्र: एथेनॉल + सुगंध तेल","ex.salt":"🧂 नमक का पानी देर से उबलता है","ex.drink":"🍶 ऐल्कोहॉल–जल वाष्प","ex.distil":"🏭 मिश्रण का आसवन",
  "perfume.A":"एथेनॉल","perfume.B":"सुगंध तेल","salt.A":"जल","salt.B":"नमक","drink.A":"एथेनॉल","drink.B":"जल","distil.A":"बेंज़ीन","distil.B":"टॉलूईन",
  "v.pa":"{a} का आंशिक दाब","v.pb":"{b} का आंशिक दाब","v.P":"कुल वाष्प दाब P","v.xa":"द्रव में {a}","v.ya":"वाष्प में {a}","v.low":"शुद्ध A की तुलना में कमी",
  "t1":"राउल्ट का नियम: हर द्रव अपना हिस्सा जोड़ता है। {a}: {x} × {pa} = {pA} kPa; {b}: {xb} × {pb} = {pB} kPa।",
  "t2":"कुल वाष्प दाब P = {P} kPa। वाष्प में {y} % {a} है, जबकि द्रव में {xa} %: वाष्प में हमेशा अधिक वाष्पशील द्रव अधिक होता है।",
  "t2n":"{b} वाष्पित नहीं होता, इसलिए P = x(A)·P°(A) = {P} kPa: वाष्प दाब शुद्ध {a} से {d} % कम है, ठीक {b} के मोल अंश जितना (आपेक्षिक अवनमन)।",
  "t3":"पूछिए: समुद्री पानी में भीगा तौलिया नल के पानी में भीगे तौलिये से धीरे क्यों सूखता है? (घुला नमक पानी का वाष्प दाब घटाता है, इसलिए पानी धीरे वाष्पित होता है।)",
  "t4.perfume":"इत्र में अधिकतर एथेनॉल होता है, जो जल्दी वाष्पित होकर सुगंध ले जाता है। सुगंध तेलों का वाष्प दाब बहुत कम है, इसलिए वे त्वचा पर रहकर घंटों धीरे-धीरे निकलते हैं।",
  "t4.salt":"100 °C पर शुद्ध पानी का वाष्प दाब 101.3 kPa है और वह उबलता है। नमक घुलने पर वाष्प दाब कम हो जाता है, इसलिए 101.3 kPa तक पहुँचकर उबलने के लिए उसे थोड़ा और गर्म होना पड़ता है (क्वथनांक उन्नयन)। नमक दो आयन देता है, इसलिए उसके कण दो बार गिनिए।",
  "t4.drink":"एथेनॉल और पानी के मिश्रण के ऊपर वाष्प में द्रव से अधिक एथेनॉल होता है, क्योंकि एथेनॉल अधिक वाष्पशील है। वास्तविक ऐल्कोहॉल–जल मिश्रण राउल्ट नियम से थोड़ा विचलित होते हैं, इसलिए आसवन से वे पूरी तरह अलग नहीं होते।",
  "t4.distil":"आसवन स्तंभ में वाष्प में अधिक वाष्पशील द्रव अधिक होता है। उसे संघनित कर बार-बार उबालने पर, हर तश्तरी पर वह और शुद्ध होता जाता है: इसी तरह रिफ़ाइनरी और प्रयोगशालाएँ पास-पास क्वथनांक वाले द्रव अलग करती हैं।",
  "c.graph":"वाष्प दाब बनाम x(A)","c.pureA":"शुद्ध {a}","c.pureB":"शुद्ध {b}","c.flask":"बंद फ्लास्क","c.vap":"वाष्प","c.liq":"द्रव","c.ya":"वाष्प: {v} % A","c.xa":"द्रव: {v} % A",
  "c.perfume":"इत्र","c.salt":"नमकीन पानी","c.drink":"मिश्रित पेय","c.distil":"स्तंभ",
  "q1":"बोर्ड पर: {a} (x = {x}, P° = {pa} kPa) और {b} (P° = {pb} kPa) का मिश्रण। कुल वाष्प दाब और वाष्प में {a} का भाग ज्ञात कीजिए।",
  "a1":"P = {P} kPa, वाष्प में {y} % {a}",
  "q2":"दो द्रव आदर्श विलयन बनाते हैं: P°(A) = {pa} kPa, P°(B) = {pb} kPa, x(A) = {x}। कुल वाष्प दाब ज्ञात कीजिए।",
  "q3":"{n} मोल अवाष्पशील विलेय को {w} मोल पानी में घोला गया जिसका वाष्प दाब {p} kPa है। विलयन का वाष्प दाब ज्ञात कीजिए।",
  "s3":"आपेक्षिक अवनमन = x(विलेय) = {d} %",
  "q4":"A (P° = {pa} kPa) और B (P° = {pb} kPa) के आदर्श मिश्रण का कुल वाष्प दाब {P} kPa है। x(A) ज्ञात कीजिए।",
  "p.dev":"विलयन का प्रकार",
  "dv.0":"आदर्श",
  "dv.1":"धनात्मक विचलन",
  "dv.2":"ऋणात्मक विचलन",
  "ex.sanitizer":"🧴 हैंड सैनिटाइज़र का एथेनॉल (कारखाना)",
  "ex.acetone":"⚗️ क्लोरोफॉर्म + ऐसीटोन (प्रदर्शन)",
  "sanitizer.A":"एथेनॉल",
  "sanitizer.B":"पानी",
  "acetone.A":"ऐसीटोन",
  "acetone.B":"क्लोरोफॉर्म",
  "v.dev":"विलयन का प्रकार",
  "v.az":"स्थिरक्वाथी",
  "t5.0":"आदर्श विलयन: A–B आकर्षण A–A और B–B के बराबर हैं, इसलिए यह हर संघटन पर राउल्ट नियम मानता है (मिश्रण का ΔH = 0, ΔV = 0); P = {P} k⁠Pa सीधी रेखा पर है।",
  "t5.1":"धनात्मक विचलन: A–B आकर्षण शुद्ध द्रवों से कमज़ोर हैं, इसलिए अणु आसानी से निकलते हैं: P = {P} k⁠Pa राउल्ट के {Pid} k⁠Pa से अधिक है। मिलाने पर ऊष्मा अवशोषित होती है (ΔH > 0) और आयतन बढ़ता है (ΔV > 0)। उदाहरण: एथेनॉल + पानी, एथेनॉल + ऐसीटोन।",
  "t5.2":"ऋणात्मक विचलन: A–B आकर्षण (जैसे क्लोरोफॉर्म और ऐसीटोन के बीच हाइड्रोजन आबंध) प्रबल हैं, इसलिए कम अणु निकलते हैं: P = {P} k⁠Pa राउल्ट के {Pid} k⁠Pa से कम है। मिलाने पर ऊष्मा निकलती है (ΔH < 0) और आयतन घटता है (ΔV < 0)। उदाहरण: क्लोरोफॉर्म + ऐसीटोन, नाइट्रिक अम्ल + पानी।",
  "t6p":"x({a}) ≈ {az} पर स्थिरक्वाथी: वहाँ कुल दाब सबसे अधिक है, इसलिए मिश्रण सबसे कम ताप पर उबलता है (न्यूनतम क्वथनांक स्थिरक्वाथी) और वाष्प का संघटन द्रव जैसा होता है। आसवन इससे आगे नहीं जा सकता: एथेनॉल द्रव्यमान से लगभग 95.6 % पर रुक जाता है।",
  "t6m":"x({a}) ≈ {az} पर स्थिरक्वाथी: वहाँ कुल दाब सबसे कम है, इसलिए यह सबसे ऊँचे ताप पर उबलता है (अधिकतम क्वथनांक स्थिरक्वाथी), और वाष्प व द्रव का संघटन एक जैसा होता है। उदाहरण: पानी में लगभग 68 % नाइट्रिक अम्ल।",
  "t6n":"यहाँ कोई स्थिरक्वाथी नहीं: कुल दाब दोनों शुद्ध द्रवों के बीच रहता है, इसलिए प्रभाजी आसवन से इन्हें अलग किया जा सकता है।",
  "t4.sanitizer":"हैंड सैनिटाइज़र बनाने वाले किण्वित द्रव से एथेनॉल का आसवन करते हैं, पर आसवन एथेनॉल–पानी स्थिरक्वाथी (लगभग 95.6 % एथेनॉल, 78.1 °C पर उबलता) पर रुक जाता है। शुद्ध एथेनॉल के लिए दूसरी विधियाँ चाहिए। एथेनॉल ज्वलनशील है: केवल कारखाने का काम।",
  "t4.acetone":"क्लोरोफॉर्म और ऐसीटोन आपस में हाइड्रोजन आबंध बनाते हैं, इसलिए वाष्प दाब राउल्ट नियम से कम होता है और अधिकतम क्वथनांक स्थिरक्वाथी बनता है। क्लोरोफॉर्म विषैला है: केवल शिक्षक का प्रदर्शन, धूम्र कक्ष में।",
  "c.sanitizer":"सैनिटाइज़र",
  "c.acetone":"धूम्र कक्ष",
  "c.az":"स्थिरक्वाथी",
  "q5":"द्रव A (P° = {pa} k⁠Pa) और B (P° = {pb} k⁠Pa) को x(A) = {x} पर मिलाया गया। मापा गया वाष्प दाब {P} k⁠Pa है। विलयन आदर्श है या धनात्मक या ऋणात्मक विचलन दिखाता है?",
  "s5p":"{P} k⁠Pa > {Pi} k⁠Pa: राउल्ट नियम से अधिक वाष्प",
  "s5m":"{P} k⁠Pa < {Pi} k⁠Pa: राउल्ट नियम से कम वाष्प",
  "a5p":"धनात्मक विचलन (कमज़ोर A–B आकर्षण, ΔH > 0)",
  "a5m":"ऋणात्मक विचलन (प्रबल A–B आकर्षण, ΔH < 0)",
  "q6.eth":"एथेनॉल और पानी 95.6 % एथेनॉल (द्रव्यमान से) पर स्थिरक्वाथी बनाते हैं, जो 78.1 °C पर उबलता है। यह किस प्रकार का है, और क्या आसवन से शुद्ध एथेनॉल मिल सकता है?",
  "q6.hno3":"नाइट्रिक अम्ल और पानी लगभग 68 % नाइट्रिक अम्ल (द्रव्यमान से) पर स्थिरक्वाथी बनाते हैं, जो लगभग 393 K पर उबलता है। यह किस प्रकार का है?",
  "q6.hcl":"हाइड्रोक्लोरिक अम्ल और पानी 20.2 % H⁠Cl पर स्थिरक्वाथी बनाते हैं, जो 108.6 °C पर उबलता है। यह किस प्रकार का है?",
  "s6.eth":"यह दोनों शुद्ध द्रवों से कम ताप पर उबलता है (78.1 °C < 78.4 °C और 100 °C) → धनात्मक विचलन",
  "s6.hno3":"यह दोनों शुद्ध द्रवों से अधिक ताप पर उबलता है (393 K > 373 K और लगभग 356 K) → ऋणात्मक विचलन",
  "s6.hcl":"यह पानी से अधिक ताप पर उबलता है (108.6 °C > 100 °C) → ऋणात्मक विचलन",
  "s6b":"स्थिरक्वाथी पर वाष्प का संघटन द्रव जैसा होता है, इसलिए आसवन इसे और अलग नहीं कर सकता।",
  "a6.eth":"न्यूनतम क्वथनांक स्थिरक्वाथी; नहीं, आसवन 95.6 % पर रुकता है",
  "a6.hno3":"अधिकतम क्वथनांक स्थिरक्वाथी",
  "a6.hcl":"अधिकतम क्वथनांक स्थिरक्वाथी"
 },
 te:{
   "sw.st_perfume":"సెంటు ఎక్కువగా ఇథనాల్, కొంచెం సువాసన నూనెతో.","sw.st_salt":"ఉప్పు నీరు మరగడానికి ముందు ఇంకా ఎక్కువ వేడెక్కాలి.","sw.st_drink":"ఆల్కహాల్, నీరు కలిసిన పానీయం పైన గాలిలో రెండు బాష్పాలూ ఉంటాయి.","sw.st_distil":"ఒక కర్మాగారం స్వేదనం ద్వారా బెంజీన్, టోలీన్‌లను వేరు చేస్తుంది.","sw.st_sanitizer":"ఒక కర్మాగారం ఇథనాల్–నీటి మిశ్రమం నుంచి హ్యాండ్ శానిటైజర్ కోసం ఇథనాల్ తయారు చేస్తుంది.","sw.st_acetone":"ప్రయోగశాల ప్రదర్శనలో అసిటోన్, క్లోరోఫామ్ కలుపుతారు.","sw.board":"బోర్డు: ద్రవంలో {xp} % {A}, {xbp} % {B} ఉన్నాయి (అణువుల వాటాలు).","sw.idea":"అణువులు ద్రవ ఉపరితలం నుంచి తప్పించుకుని పైనున్న చోటుపై నెడతాయి: <b>బాష్ప పీడనం</b> (kPa, కిలోపాస్కల్‌లలో). మిశ్రమంలో ప్రతి ద్రవం తన <b>వాటా</b> మేరకే నెడుతుంది (రౌల్ట్ నియమం).","sw.pureA":"ఇది శుద్ధ {A}, కాబట్టి పీడనం దాని సొంతమే: <b>{P} kPa</b>.","sw.noAnv":"100 % {B} అసలు ద్రవ మిశ్రమమే కాదు, {B} బాష్పాన్ని ఇవ్వదు: పీడనం <b>0 kPa</b>. స్లైడర్ ఈ చివర నిజమైన ద్రావణం కాదు.","sw.noA":"{A} అసలు లేదు, కాబట్టి పీడనం కేవలం {B} సొంత పీడనం: <b>{P} kPa</b>.","sw.nv":"{B} ఆవిరి కాదు, కాబట్టి {A} మాత్రమే నెడుతుంది: {x} × {pa} {eq} <b>{P} kPa</b>, ఇది శుద్ధ {A} కంటే {low} % తక్కువ.","sw.nvSalt":"అందుకే మరగడానికి అది 100 °C కంటే ఎక్కువ వేడెక్కాలి.","sw.ideal":"{A}: {x} × {pa} {eqA} {pA} kPa. {B}: {xb} × {pb} {eqB} {pB} kPa. మొత్తం: <b>{P} kPa</b>.","sw.nonHi":"రౌల్ట్ సరళ నియమం {Pid} kPa ఇస్తుంది, కానీ ఈ మిశ్రమం ఆదర్శం కాదు: నిజమైన మొత్తం <b>{P} kPa</b>, ఎక్కువ: రెండు రకాల అణువులు ఒకదాన్నొకటి బలహీనంగా పట్టుకుంటాయి, కాబట్టి ఎక్కువ తప్పించుకుంటాయి.","sw.nonLo":"రౌల్ట్ సరళ నియమం {Pid} kPa ఇస్తుంది, కానీ ఈ మిశ్రమం ఆదర్శం కాదు: నిజమైన మొత్తం <b>{P} kPa</b>, తక్కువ: రెండు రకాల అణువులు ఒకదాన్నొకటి గట్టిగా పట్టుకుంటాయి, కాబట్టి తక్కువ తప్పించుకుంటాయి.","sw.vap":"పైనున్న బాష్పంలో {yp} % {A}, ద్రవంలో మాత్రం {xp} %: సులభంగా తప్పించుకునే ద్రవం బాష్పంలో ఎక్కువగా ఉంటుంది.","sw.az":"సుమారు {az} % {A} వద్ద బాష్పం ద్రవంతో సమానమవుతుంది (స్థిరక్వాథి మిశ్రమం): స్వేదనం దాన్ని దాటలేదు.","sw.safe":"భద్రత: ఉపాధ్యాయుల ప్రదర్శన, ధూమ కప్‌బోర్డులో; క్లోరోఫామ్ పీల్చడం హానికరం.","sw.try":"ప్రయత్నించు: A వాటాను జరుపు, మొత్తం పీడనం గ్రాఫ్ గీత వెంబడి కదలడం చూడు.",
  "name":"ద్రావణాలు: రౌల్ట్ నియమం, బాష్ప పీడనం",
  "fsub":"ఆదర్శ ద్రావణంలో ప్రతి ద్రవ బాష్ప పీడనం = దాని మోల్ భిన్నం × శుద్ధ ద్రవ బాష్ప పీడనం; బాష్పంలో ఎక్కువ బాష్పశీల ద్రవం ఎక్కువగా ఉంటుంది",
  "idea":"ద్రవ ఉపరితలం నుంచి అణువులు బయటకు వచ్చి పైన ఉన్న స్థలంపై పీడనం కలిగిస్తాయి: అదే బాష్ప పీడనం. మిశ్రమంలో ప్రతి ద్రవానికి ఉపరితలంపై తక్కువ అణువులు ఉంటాయి, కాబట్టి దాని పాక్షిక పీడనం p = x·P°, x దాని మోల్ భిన్నం. మొత్తం పీడనం వీటి మొత్తం. ఆవిరి కాని కరిగిన ఘనం (ఉప్పు, చక్కెర) ద్రావణి బాష్ప పీడనాన్ని సరిగ్గా తన మోల్ భిన్నం అంత తగ్గిస్తుంది.",
  "p.x":"ద్రవంలో A మోల్ భిన్నం x(A)","p.pa":"శుద్ధ A బాష్ప పీడనం P°(A)","p.pb":"శుద్ధ B బాష్ప పీడనం P°(B)",
  "ex.perfume":"🌸 సెంటు: ఇథనాల్ + సుగంధ తైలం","ex.salt":"🧂 ఉప్పు నీరు ఆలస్యంగా మరుగుతుంది","ex.drink":"🍶 ఆల్కహాల్–నీటి బాష్పం","ex.distil":"🏭 మిశ్రమ స్వేదనం",
  "perfume.A":"ఇథనాల్","perfume.B":"సుగంధ తైలం","salt.A":"నీరు","salt.B":"ఉప్పు","drink.A":"ఇథనాల్","drink.B":"నీరు","distil.A":"బెంజీన్","distil.B":"టోలీన్",
  "v.pa":"{a} పాక్షిక పీడనం","v.pb":"{b} పాక్షిక పీడనం","v.P":"మొత్తం బాష్ప పీడనం P","v.xa":"ద్రవంలో {a}","v.ya":"బాష్పంలో {a}","v.low":"శుద్ధ A తో పోలిస్తే తగ్గుదల",
  "t1":"రౌల్ట్ నియమం: ప్రతి ద్రవం తన వాటా కలుపుతుంది. {a}: {x} × {pa} = {pA} kPa; {b}: {xb} × {pb} = {pB} kPa.",
  "t2":"మొత్తం బాష్ప పీడనం P = {P} kPa. బాష్పంలో {y} % {a}, ద్రవంలో {xa} %: బాష్పంలో ఎప్పుడూ ఎక్కువ బాష్పశీల ద్రవం ఎక్కువ.",
  "t2n":"{b} ఆవిరి కాదు, కాబట్టి P = x(A)·P°(A) = {P} kPa: బాష్ప పీడనం శుద్ధ {a} కంటే {d} % తక్కువ, సరిగ్గా {b} మోల్ భిన్నం అంత (సాపేక్ష నిమ్నత).",
  "t3":"అడగండి: సముద్రపు నీటిలో తడిసిన తువ్వాలు కుళాయి నీటిలో తడిసిన దానికంటే ఎందుకు నెమ్మదిగా ఆరుతుంది? (కరిగిన ఉప్పు నీటి బాష్ప పీడనాన్ని తగ్గిస్తుంది, కాబట్టి నీరు నెమ్మదిగా ఆవిరవుతుంది.)",
  "t4.perfume":"సెంటులో ఎక్కువగా ఇథనాల్ ఉంటుంది, అది త్వరగా ఆవిరై సువాసనను తీసుకెళ్తుంది. సుగంధ తైలాల బాష్ప పీడనం చాలా తక్కువ, కాబట్టి అవి చర్మంపై ఉండి గంటల తరబడి నెమ్మదిగా వెలువడతాయి.",
  "t4.salt":"100 °C వద్ద శుద్ధ నీటి బాష్ప పీడనం 101.3 kPa, అది మరుగుతుంది. ఉప్పు కలిపితే బాష్ప పీడనం తగ్గుతుంది, కాబట్టి 101.3 kPa చేరి మరగడానికి కొంచెం ఎక్కువ వేడి కావాలి (బాష్పీభవన స్థానం ఉన్నతి). ఉప్పు రెండు అయాన్లు ఇస్తుంది, కాబట్టి దాని కణాలను రెండుసార్లు లెక్కించండి.",
  "t4.drink":"ఇథనాల్, నీటి మిశ్రమం పైన బాష్పంలో ద్రవంలో కంటే ఎక్కువ ఇథనాల్ ఉంటుంది, ఎందుకంటే ఇథనాల్ ఎక్కువ బాష్పశీలం. నిజమైన ఆల్కహాల్–నీటి మిశ్రమాలు రౌల్ట్ నియమం నుంచి కొద్దిగా విచలనం చెందుతాయి, అందుకే స్వేదనంతో పూర్తిగా వేరుపడవు.",
  "t4.distil":"స్వేదన స్తంభంలో బాష్పంలో ఎక్కువ బాష్పశీల ద్రవం ఎక్కువ. దాన్ని ఘనీభవింపజేసి మళ్లీ మరిగిస్తే, ప్రతి పళ్లెం వద్ద అది మరింత శుద్ధమవుతుంది: దగ్గరి బాష్పీభవన స్థానాలు గల ద్రవాలను శుద్ధి కర్మాగారాలు, ప్రయోగశాలలు ఇలాగే వేరు చేస్తాయి.",
  "c.graph":"బాష్ప పీడనం, x(A)","c.pureA":"శుద్ధ {a}","c.pureB":"శుద్ధ {b}","c.flask":"మూసిన ఫ్లాస్క్","c.vap":"బాష్పం","c.liq":"ద్రవం","c.ya":"బాష్పం: {v} % A","c.xa":"ద్రవం: {v} % A",
  "c.perfume":"సెంటు","c.salt":"ఉప్పు నీరు","c.drink":"మిశ్రమ పానీయం","c.distil":"స్తంభం",
  "q1":"బోర్డుపై: {a} (x = {x}, P° = {pa} kPa), {b} (P° = {pb} kPa) మిశ్రమం. మొత్తం బాష్ప పీడనం, బాష్పంలో {a} భాగం కనుగొనండి.",
  "a1":"P = {P} kPa, బాష్పంలో {y} % {a}",
  "q2":"రెండు ద్రవాలు ఆదర్శ ద్రావణం ఏర్పరుస్తాయి: P°(A) = {pa} kPa, P°(B) = {pb} kPa, x(A) = {x}. మొత్తం బాష్ప పీడనం కనుగొనండి.",
  "q3":"{n} మోల్ బాష్పశీలం కాని ద్రావితాన్ని {w} మోల్ నీటిలో కరిగించారు; నీటి బాష్ప పీడనం {p} kPa. ద్రావణ బాష్ప పీడనం కనుగొనండి.",
  "s3":"సాపేక్ష నిమ్నత = x(ద్రావితం) = {d} %",
  "q4":"A (P° = {pa} kPa), B (P° = {pb} kPa) ల ఆదర్శ మిశ్రమం మొత్తం బాష్ప పీడనం {P} kPa. x(A) కనుగొనండి.",
  "p.dev":"ద్రావణ రకం",
  "dv.0":"ఆదర్శ",
  "dv.1":"ధన విచలనం",
  "dv.2":"ఋణ విచలనం",
  "ex.sanitizer":"🧴 హ్యాండ్ శానిటైజర్ ఇథనాల్ (కర్మాగారం)",
  "ex.acetone":"⚗️ క్లోరోఫామ్ + అసిటోన్ (ప్రదర్శన)",
  "sanitizer.A":"ఇథనాల్",
  "sanitizer.B":"నీరు",
  "acetone.A":"అసిటోన్",
  "acetone.B":"క్లోరోఫామ్",
  "v.dev":"ద్రావణ రకం",
  "v.az":"స్థిరక్వాథి",
  "t5.0":"ఆదర్శ ద్రావణం: A–B ఆకర్షణలు A–A, B–B కి సమానం, కాబట్టి ప్రతి సంఘటనంలో రౌల్ట్ నియమం పాటిస్తుంది (మిశ్రమ ΔH = 0, ΔV = 0); P = {P} k⁠Pa సరళ రేఖపై ఉంటుంది.",
  "t5.1":"ధన విచలనం: A–B ఆకర్షణలు శుద్ధ ద్రవాల కంటే బలహీనం, కాబట్టి అణువులు సులభంగా తప్పించుకుంటాయి: P = {P} k⁠Pa రౌల్ట్ {Pid} k⁠Pa కంటే ఎక్కువ. కలిపినప్పుడు ఉష్ణం శోషణ (ΔH > 0), ఘనపరిమాణం పెరుగుతుంది (ΔV > 0). ఉదాహరణలు: ఇథనాల్ + నీరు, ఇథనాల్ + అసిటోన్.",
  "t5.2":"ఋణ విచలనం: A–B ఆకర్షణలు (క్లోరోఫామ్, అసిటోన్ మధ్య హైడ్రోజన్ బంధాల్లా) బలమైనవి, కాబట్టి తక్కువ అణువులు తప్పించుకుంటాయి: P = {P} k⁠Pa రౌల్ట్ {Pid} k⁠Pa కంటే తక్కువ. కలిపినప్పుడు ఉష్ణం విడుదల (ΔH < 0), ఘనపరిమాణం తగ్గుతుంది (ΔV < 0). ఉదాహరణలు: క్లోరోఫామ్ + అసిటోన్, నైట్రిక్ ఆమ్లం + నీరు.",
  "t6p":"x({a}) ≈ {az} వద్ద స్థిరక్వాథి: అక్కడ మొత్తం పీడనం అత్యధికం, కాబట్టి మిశ్రమం అతి తక్కువ ఉష్ణోగ్రత వద్ద మరుగుతుంది (కనిష్ఠ బాష్పీభవన స్థిరక్వాథి), బాష్పం సంఘటనం ద్రవంలాగే ఉంటుంది. స్వేదనం దాన్ని దాటలేదు: ఇథనాల్ ద్రవ్యరాశి ప్రకారం సుమారు 95.6 % వద్ద ఆగుతుంది.",
  "t6m":"x({a}) ≈ {az} వద్ద స్థిరక్వాథి: అక్కడ మొత్తం పీడనం అత్యల్పం, కాబట్టి అది అత్యధిక ఉష్ణోగ్రత వద్ద మరుగుతుంది (గరిష్ఠ బాష్పీభవన స్థిరక్వాథి); బాష్పం, ద్రవం సంఘటనం ఒకటే. ఉదాహరణ: నీటిలో సుమారు 68 % నైట్రిక్ ఆమ్లం.",
  "t6n":"ఇక్కడ స్థిరక్వాథి లేదు: మొత్తం పీడనం రెండు శుద్ధ ద్రవాల మధ్యే ఉంటుంది, కాబట్టి అంశిక స్వేదనంతో వాటిని వేరు చేయవచ్చు.",
  "t4.sanitizer":"హ్యాండ్ శానిటైజర్ తయారీదారులు కిణ్వ ద్రవం నుండి ఇథనాల్‌ను స్వేదనం చేస్తారు, కానీ స్వేదనం ఇథనాల్–నీరు స్థిరక్వాథి (సుమారు 95.6 % ఇథనాల్, 78.1 °C వద్ద మరుగుతుంది) వద్ద ఆగుతుంది. శుద్ధ ఇథనాల్‌కు వేరే పద్ధతులు కావాలి. ఇథనాల్ మండే స్వభావం గలది: కర్మాగార పని మాత్రమే.",
  "t4.acetone":"క్లోరోఫామ్, అసిటోన్ పరస్పరం హైడ్రోజన్ బంధాలు ఏర్పరుస్తాయి, కాబట్టి బాష్ప పీడనం రౌల్ట్ నియమం కంటే తక్కువ, గరిష్ఠ బాష్పీభవన స్థిరక్వాథి ఏర్పడుతుంది. క్లోరోఫామ్ విషపూరితం: ధూమ గదిలో ఉపాధ్యాయుని ప్రదర్శన మాత్రమే.",
  "c.sanitizer":"శానిటైజర్",
  "c.acetone":"ధూమ గది",
  "c.az":"స్థిరక్వాథి",
  "q5":"ద్రవాలు A (P° = {pa} k⁠Pa), B (P° = {pb} k⁠Pa) ని x(A) = {x} వద్ద కలిపారు. కొలిచిన బాష్ప పీడనం {P} k⁠Pa. ద్రావణం ఆదర్శమా, లేదా ధన లేదా ఋణ విచలనం చూపుతుందా?",
  "s5p":"{P} k⁠Pa > {Pi} k⁠Pa: రౌల్ట్ నియమం కంటే ఎక్కువ బాష్పం",
  "s5m":"{P} k⁠Pa < {Pi} k⁠Pa: రౌల్ట్ నియమం కంటే తక్కువ బాష్పం",
  "a5p":"ధన విచలనం (బలహీన A–B ఆకర్షణ, ΔH > 0)",
  "a5m":"ఋణ విచలనం (బలమైన A–B ఆకర్షణ, ΔH < 0)",
  "q6.eth":"ఇథనాల్, నీరు 95.6 % ఇథనాల్ (ద్రవ్యరాశి ప్రకారం) వద్ద స్థిరక్వాథి ఏర్పరుస్తాయి, అది 78.1 °C వద్ద మరుగుతుంది. ఇది ఏ రకం, స్వేదనంతో శుద్ధ ఇథనాల్ వస్తుందా?",
  "q6.hno3":"నైట్రిక్ ఆమ్లం, నీరు సుమారు 68 % నైట్రిక్ ఆమ్లం (ద్రవ్యరాశి ప్రకారం) వద్ద స్థిరక్వాథి ఏర్పరుస్తాయి, అది సుమారు 393 K వద్ద మరుగుతుంది. ఇది ఏ రకం?",
  "q6.hcl":"హైడ్రోక్లోరిక్ ఆమ్లం, నీరు 20.2 % H⁠Cl వద్ద స్థిరక్వాథి ఏర్పరుస్తాయి, అది 108.6 °C వద్ద మరుగుతుంది. ఇది ఏ రకం?",
  "s6.eth":"ఇది రెండు శుద్ధ ద్రవాల కంటే తక్కువ ఉష్ణోగ్రత వద్ద మరుగుతుంది (78.1 °C < 78.4 °C, 100 °C) → ధన విచలనం",
  "s6.hno3":"ఇది రెండు శుద్ధ ద్రవాల కంటే ఎక్కువ ఉష్ణోగ్రత వద్ద మరుగుతుంది (393 K > 373 K, సుమారు 356 K) → ఋణ విచలనం",
  "s6.hcl":"ఇది నీటి కంటే ఎక్కువ ఉష్ణోగ్రత వద్ద మరుగుతుంది (108.6 °C > 100 °C) → ఋణ విచలనం",
  "s6b":"స్థిరక్వాథి వద్ద బాష్పం సంఘటనం ద్రవంలాగే ఉంటుంది, కాబట్టి స్వేదనం దాన్ని ఇంకా వేరు చేయలేదు.",
  "a6.eth":"కనిష్ఠ బాష్పీభవన స్థిరక్వాథి; లేదు, స్వేదనం 95.6 % వద్ద ఆగుతుంది",
  "a6.hno3":"గరిష్ఠ బాష్పీభవన స్థిరక్వాథి",
  "a6.hcl":"గరిష్ఠ బాష్పీభవన స్థిరక్వాథి"
 },
 ta:{
   "sw.st_perfume":"வாசனைத் திரவியம் பெரும்பாலும் எத்தனால், சிறிது வாசனை எண்ணெயுடன்.","sw.st_salt":"உப்பு நீர் கொதிக்கும் முன் இன்னும் சூடாக வேண்டும்.","sw.st_drink":"ஆல்கஹால், நீர் கலந்த பானத்தின் மேலே காற்றில் இரண்டு ஆவிகளும் உள்ளன.","sw.st_distil":"ஒரு தொழிற்சாலை வடித்தல் மூலம் பென்சீன், டொலுயீன் இரண்டையும் பிரிக்கிறது.","sw.st_sanitizer":"ஒரு தொழிற்சாலை எத்தனால்–நீர்க் கலவையிலிருந்து கைச் சுத்திகரிப்பானுக்கான எத்தனாலைத் தயாரிக்கிறது.","sw.st_acetone":"ஓர் ஆய்வக செய்முறையில் அசிட்டோனும் குளோரோஃபார்மும் கலக்கப்படுகின்றன.","sw.board":"பலகை: திரவத்தில் {xp} % {A}, {xbp} % {B} உள்ளன (மூலக்கூறுகளின் பங்குகள்).","sw.idea":"மூலக்கூறுகள் திரவத்தின் மேற்பரப்பிலிருந்து தப்பி மேலே உள்ள இடத்தைத் தள்ளுகின்றன: <b>ஆவி அழுத்தம்</b> (kPa, கிலோபாஸ்கலில்). கலவையில் ஒவ்வொரு திரவமும் தன் <b>பங்கு</b> அளவுக்கே தள்ளுகிறது (ரௌல்ட் விதி).","sw.pureA":"இது தூய {A}, எனவே அழுத்தம் அதனுடையது மட்டுமே: <b>{P} kPa</b>.","sw.noAnv":"100 % {B} திரவக் கலவையே இல்லை, {B} ஆவியைத் தருவதில்லை: அழுத்தம் <b>0 kPa</b>. நகர்த்தியின் இந்த முனை உண்மையான கரைசல் அல்ல.","sw.noA":"{A} சிறிதும் இல்லை, எனவே அழுத்தம் {B} இன் சொந்த அழுத்தம் மட்டுமே: <b>{P} kPa</b>.","sw.nv":"{B} ஆவியாவதில்லை, எனவே {A} மட்டுமே தள்ளுகிறது: {x} × {pa} {eq} <b>{P} kPa</b>, இது தூய {A} ஐ விட {low} % குறைவு.","sw.nvSalt":"எனவே கொதிக்க அது 100 °C க்கு மேல் சூடாக வேண்டும்.","sw.ideal":"{A}: {x} × {pa} {eqA} {pA} kPa. {B}: {xb} × {pb} {eqB} {pB} kPa. மொத்தம்: <b>{P} kPa</b>.","sw.nonHi":"ரௌல்ட்டின் எளிய விதி {Pid} kPa தரும், ஆனால் இந்தக் கலவை இலட்சியமானது அல்ல: உண்மையான மொத்தம் <b>{P} kPa</b>, அதிகம்: இரு வகை மூலக்கூறுகளும் ஒன்றையொன்று தளர்வாகப் பிடிக்கின்றன, எனவே அதிகம் தப்புகின்றன.","sw.nonLo":"ரௌல்ட்டின் எளிய விதி {Pid} kPa தரும், ஆனால் இந்தக் கலவை இலட்சியமானது அல்ல: உண்மையான மொத்தம் <b>{P} kPa</b>, குறைவு: இரு வகை மூலக்கூறுகளும் ஒன்றையொன்று இறுக்கமாகப் பிடிக்கின்றன, எனவே குறைவாகத் தப்புகின்றன.","sw.vap":"மேலே உள்ள ஆவியில் {yp} % {A}, திரவத்தில் {xp} %: எளிதாகத் தப்பும் திரவம் ஆவியில் அதிகம் இருக்கும்.","sw.az":"சுமார் {az} % {A} இல் ஆவி திரவத்துக்குச் சமமாகிறது (மாறாக் கொதிநிலைக் கலவை): வடித்தல் அதைத் தாண்ட முடியாது.","sw.safe":"பாதுகாப்பு: ஆசிரியர் செய்முறை, புகை அலமாரியில்; குளோரோஃபார்மை சுவாசிப்பது தீங்கானது.","sw.try":"செய்து பார்: A இன் பங்கை நகர்த்தி, மொத்த அழுத்தம் வரைபடக் கோட்டில் நகர்வதைப் பார்.",
  "name":"கரைசல்கள்: ரௌல்ட் விதி, ஆவி அழுத்தம்",
  "fsub":"இயல்புக் கரைசலில் ஒவ்வொரு நீர்மத்தின் ஆவி அழுத்தம் = அதன் மோல் பின்னம் × தூய நீர்மத்தின் ஆவி அழுத்தம்; ஆவியில் அதிக ஆவியாகும் நீர்மம் அதிகம் இருக்கும்",
  "idea":"நீர்மத்தின் பரப்பிலிருந்து மூலக்கூறுகள் வெளியேறி மேலுள்ள இடத்தில் அழுத்துகின்றன: அதுவே அதன் ஆவி அழுத்தம். கலவையில் ஒவ்வொரு நீர்மத்துக்கும் பரப்பில் குறைவான மூலக்கூறுகள் இருப்பதால் அதன் பகுதி அழுத்தம் p = x·P°; x அதன் மோல் பின்னம். மொத்த அழுத்தம் இவற்றின் கூடுதல். ஆவியாகாத கரைந்த திண்மம் (உப்பு, சர்க்கரை) கரைப்பானின் ஆவி அழுத்தத்தைத் தன் மோல் பின்னம் அளவுக்கே குறைக்கிறது.",
  "p.x":"நீர்மத்தில் A இன் மோல் பின்னம் x(A)","p.pa":"தூய A இன் ஆவி அழுத்தம் P°(A)","p.pb":"தூய B இன் ஆவி அழுத்தம் P°(B)",
  "ex.perfume":"🌸 வாசனைத் திரவியம்: எத்தனால் + நறுமண எண்ணெய்","ex.salt":"🧂 உப்பு நீர் தாமதமாகக் கொதிக்கிறது","ex.drink":"🍶 ஆல்கஹால்–நீர் ஆவி","ex.distil":"🏭 கலவையைக் காய்ச்சி வடித்தல்",
  "perfume.A":"எத்தனால்","perfume.B":"நறுமண எண்ணெய்","salt.A":"நீர்","salt.B":"உப்பு","drink.A":"எத்தனால்","drink.B":"நீர்","distil.A":"பென்சீன்","distil.B":"டொலுயீன்",
  "v.pa":"{a} இன் பகுதி அழுத்தம்","v.pb":"{b} இன் பகுதி அழுத்தம்","v.P":"மொத்த ஆவி அழுத்தம் P","v.xa":"நீர்மத்தில் {a}","v.ya":"ஆவியில் {a}","v.low":"தூய A உடன் ஒப்பிடக் குறைவு",
  "t1":"ரௌல்ட் விதி: ஒவ்வொரு நீர்மமும் தன் பங்கைச் சேர்க்கிறது. {a}: {x} × {pa} = {pA} kPa; {b}: {xb} × {pb} = {pB} kPa.",
  "t2":"மொத்த ஆவி அழுத்தம் P = {P} kPa. ஆவியில் {y} % {a}, நீர்மத்தில் {xa} %: ஆவியில் எப்போதும் அதிகம் ஆவியாகும் நீர்மமே அதிகம்.",
  "t2n":"{b} ஆவியாவதில்லை; எனவே P = x(A)·P°(A) = {P} kPa: ஆவி அழுத்தம் தூய {a} ஐ விட {d} % குறைவு, சரியாக {b} இன் மோல் பின்னம் அளவு (ஒப்புக் குறைவு).",
  "t3":"கேளுங்கள்: கடல் நீரில் நனைந்த துண்டு குழாய் நீரில் நனைந்ததை விட ஏன் மெதுவாகக் காய்கிறது? (கரைந்த உப்பு நீரின் ஆவி அழுத்தத்தைக் குறைப்பதால் நீர் மெதுவாக ஆவியாகிறது.)",
  "t4.perfume":"வாசனைத் திரவியத்தில் பெரும்பாலும் எத்தனால் உள்ளது; அது விரைவில் ஆவியாகி மணத்தைக் கொண்டு செல்கிறது. நறுமண எண்ணெய்களின் ஆவி அழுத்தம் மிகக் குறைவு; அவை தோலில் தங்கி மணிக்கணக்கில் மெதுவாக வெளியாகின்றன.",
  "t4.salt":"100 °C இல் தூய நீரின் ஆவி அழுத்தம் 101.3 kPa, அது கொதிக்கிறது. உப்பு சேர்த்தால் ஆவி அழுத்தம் குறைகிறது; எனவே 101.3 kPa அடைந்து கொதிக்க இன்னும் சற்று சூடாக வேண்டும் (கொதிநிலை உயர்வு). உப்பு இரண்டு அயனிகளைத் தருவதால் அதன் துகள்களை இருமுறை எண்ணுங்கள்.",
  "t4.drink":"எத்தனால், நீர் கலவைக்கு மேலுள்ள ஆவியில் நீர்மத்தை விட அதிக எத்தனால் உள்ளது; எத்தனால் அதிகம் ஆவியாகும். உண்மையான ஆல்கஹால்–நீர் கலவைகள் ரௌல்ட் விதியிலிருந்து சற்று விலகுவதால் காய்ச்சி வடித்தலால் முழுமையாகப் பிரியாது.",
  "t4.distil":"காய்ச்சி வடிக்கும் தூணில் ஆவியில் அதிகம் ஆவியாகும் நீர்மம் அதிகம். அதைக் குளிர்வித்து மீண்டும் கொதிக்க வைக்க, ஒவ்வொரு தட்டிலும் அது மேலும் தூய்மையாகிறது: நெருங்கிய கொதிநிலை உள்ள நீர்மங்களைச் சுத்திகரிப்பு ஆலைகளும் ஆய்வகங்களும் இப்படித்தான் பிரிக்கின்றன.",
  "c.graph":"ஆவி அழுத்தம், x(A)","c.pureA":"தூய {a}","c.pureB":"தூய {b}","c.flask":"மூடிய குடுவை","c.vap":"ஆவி","c.liq":"நீர்மம்","c.ya":"ஆவி: {v} % A","c.xa":"நீர்மம்: {v} % A",
  "c.perfume":"வாசனைத் திரவியம்","c.salt":"உப்பு நீர்","c.drink":"கலந்த பானம்","c.distil":"தூண்",
  "q1":"பலகையில்: {a} (x = {x}, P° = {pa} kPa), {b} (P° = {pb} kPa) கலவை. மொத்த ஆவி அழுத்தமும் ஆவியில் {a} இன் பங்கும் காண்க.",
  "a1":"P = {P} kPa, ஆவியில் {y} % {a}",
  "q2":"இரண்டு நீர்மங்கள் இயல்புக் கரைசல் உருவாக்குகின்றன: P°(A) = {pa} kPa, P°(B) = {pb} kPa, x(A) = {x}. மொத்த ஆவி அழுத்தம் காண்க.",
  "q3":"{n} மோல் ஆவியாகாத கரைபொருள் {w} மோல் நீரில் கரைக்கப்படுகிறது; நீரின் ஆவி அழுத்தம் {p} kPa. கரைசலின் ஆவி அழுத்தம் காண்க.",
  "s3":"ஒப்புக் குறைவு = x(கரைபொருள்) = {d} %",
  "q4":"A (P° = {pa} kPa), B (P° = {pb} kPa) இயல்புக் கலவையின் மொத்த ஆவி அழுத்தம் {P} kPa. x(A) காண்க.",
  "p.dev":"கரைசல் வகை",
  "dv.0":"நல்லியல்பு",
  "dv.1":"நேர் விலக்கம்",
  "dv.2":"எதிர் விலக்கம்",
  "ex.sanitizer":"🧴 கை சுத்திகரிப்பான் எத்தனால் (தொழிற்சாலை)",
  "ex.acetone":"⚗️ குளோரோஃபார்ம் + அசிட்டோன் (செய்முறை)",
  "sanitizer.A":"எத்தனால்",
  "sanitizer.B":"நீர்",
  "acetone.A":"அசிட்டோன்",
  "acetone.B":"குளோரோஃபார்ம்",
  "v.dev":"கரைசல் வகை",
  "v.az":"மாறாக் கொதிநிலைக் கலவை",
  "t5.0":"நல்லியல்புக் கரைசல்: A–B கவர்ச்சி A–A, B–B க்குச் சமம்; எனவே எல்லா இயைபிலும் ரௌல்ட் விதிக்குக் கீழ்ப்படிகிறது (கலத்தலின் ΔH = 0, ΔV = 0); P = {P} k⁠Pa நேர்கோட்டில் உள்ளது.",
  "t5.1":"நேர் விலக்கம்: A–B கவர்ச்சி தூய நீர்மங்களைவிட வலுக்குறைவு; எனவே மூலக்கூறுகள் எளிதாக வெளியேறுகின்றன: P = {P} k⁠Pa, ரௌல்ட்டின் {Pid} k⁠Pa ஐவிட அதிகம். கலக்கும்போது வெப்பம் உறிஞ்சப்படுகிறது (ΔH > 0), கனஅளவு கூடுகிறது (ΔV > 0). எடுத்துக்காட்டுகள்: எத்தனால் + நீர், எத்தனால் + அசிட்டோன்.",
  "t5.2":"எதிர் விலக்கம்: A–B கவர்ச்சி (குளோரோஃபார்ம், அசிட்டோன் இடையே ஹைட்ரஜன் பிணைப்பு போல) வலிமையானது; எனவே குறைவான மூலக்கூறுகள் வெளியேறுகின்றன: P = {P} k⁠Pa, ரௌல்ட்டின் {Pid} k⁠Pa ஐவிடக் குறைவு. கலக்கும்போது வெப்பம் வெளியாகிறது (ΔH < 0), கனஅளவு குறைகிறது (ΔV < 0). எடுத்துக்காட்டுகள்: குளோரோஃபார்ம் + அசிட்டோன், நைட்ரிக் அமிலம் + நீர்.",
  "t6p":"x({a}) ≈ {az} இல் மாறாக் கொதிநிலைக் கலவை: அங்கு மொத்த அழுத்தம் அதிகபட்சம்; எனவே கலவை மிகக் குறைந்த வெப்பநிலையில் கொதிக்கிறது (சிறும கொதிநிலைக் கலவை), ஆவியின் இயைபு நீர்மத்தின் இயைபே. காய்ச்சிவடித்தல் அதைத் தாண்ட முடியாது: எத்தனால் நிறைப்படி சுமார் 95.6 % இல் நிற்கிறது.",
  "t6m":"x({a}) ≈ {az} இல் மாறாக் கொதிநிலைக் கலவை: அங்கு மொத்த அழுத்தம் குறைந்தபட்சம்; எனவே அது மிக உயர் வெப்பநிலையில் கொதிக்கிறது (பெரும கொதிநிலைக் கலவை); ஆவியும் நீர்மமும் ஒரே இயைபு. எடுத்துக்காட்டு: நீரில் சுமார் 68 % நைட்ரிக் அமிலம்.",
  "t6n":"இங்கு மாறாக் கொதிநிலைக் கலவை இல்லை: மொத்த அழுத்தம் இரு தூய நீர்மங்களுக்கும் இடையில் உள்ளது; எனவே பின்னக் காய்ச்சிவடித்தலால் பிரிக்கலாம்.",
  "t4.sanitizer":"கை சுத்திகரிப்பான் தயாரிப்பாளர்கள் நொதித்த நீர்மத்திலிருந்து எத்தனாலைக் காய்ச்சிவடிக்கின்றனர்; ஆனால் காய்ச்சிவடித்தல் எத்தனால்–நீர் மாறாக் கொதிநிலைக் கலவையில் (சுமார் 95.6 % எத்தனால், 78.1 °C இல் கொதிக்கும்) நிற்கிறது. தூய எத்தனாலுக்கு வேறு முறைகள் தேவை. எத்தனால் எளிதில் தீப்பற்றும்: தொழிற்சாலைப் பணி மட்டும்.",
  "t4.acetone":"குளோரோஃபார்மும் அசிட்டோனும் ஒன்றோடொன்று ஹைட்ரஜன் பிணைப்பு உருவாக்குகின்றன; எனவே ஆவி அழுத்தம் ரௌல்ட் விதியைவிடக் குறைவு, பெரும கொதிநிலைக் கலவை உருவாகிறது. குளோரோஃபார்ம் நச்சு: புகைக் கூண்டில் ஆசிரியரின் செய்முறை மட்டும்.",
  "c.sanitizer":"சுத்திகரிப்பான்",
  "c.acetone":"புகைக் கூண்டு",
  "c.az":"மாறாக் கொதிநிலை",
  "q5":"நீர்மங்கள் A (P° = {pa} k⁠Pa), B (P° = {pb} k⁠Pa) x(A) = {x} இல் கலக்கப்படுகின்றன. அளந்த ஆவி அழுத்தம் {P} k⁠Pa. கரைசல் நல்லியல்பானதா, அல்லது நேர் அல்லது எதிர் விலக்கம் காட்டுகிறதா?",
  "s5p":"{P} k⁠Pa > {Pi} k⁠Pa: ரௌல்ட் விதியைவிட அதிக ஆவி",
  "s5m":"{P} k⁠Pa < {Pi} k⁠Pa: ரௌல்ட் விதியைவிடக் குறைந்த ஆவி",
  "a5p":"நேர் விலக்கம் (வலுக்குறைந்த A–B கவர்ச்சி, ΔH > 0)",
  "a5m":"எதிர் விலக்கம் (வலிய A–B கவர்ச்சி, ΔH < 0)",
  "q6.eth":"எத்தனாலும் நீரும் 95.6 % எத்தனாலில் (நிறைப்படி) மாறாக் கொதிநிலைக் கலவை உருவாக்குகின்றன; அது 78.1 °C இல் கொதிக்கிறது. இது எந்த வகை, காய்ச்சிவடித்தலால் தூய எத்தனால் கிடைக்குமா?",
  "q6.hno3":"நைட்ரிக் அமிலமும் நீரும் சுமார் 68 % நைட்ரிக் அமிலத்தில் (நிறைப்படி) மாறாக் கொதிநிலைக் கலவை உருவாக்குகின்றன; அது சுமார் 393 K இல் கொதிக்கிறது. இது எந்த வகை?",
  "q6.hcl":"ஹைட்ரோகுளோரிக் அமிலமும் நீரும் 20.2 % H⁠Cl இல் மாறாக் கொதிநிலைக் கலவை உருவாக்குகின்றன; அது 108.6 °C இல் கொதிக்கிறது. இது எந்த வகை?",
  "s6.eth":"இது இரு தூய நீர்மங்களைவிடக் குறைந்த வெப்பநிலையில் கொதிக்கிறது (78.1 °C < 78.4 °C, 100 °C) → நேர் விலக்கம்",
  "s6.hno3":"இது இரு தூய நீர்மங்களைவிட உயர் வெப்பநிலையில் கொதிக்கிறது (393 K > 373 K, சுமார் 356 K) → எதிர் விலக்கம்",
  "s6.hcl":"இது நீரைவிட உயர் வெப்பநிலையில் கொதிக்கிறது (108.6 °C > 100 °C) → எதிர் விலக்கம்",
  "s6b":"மாறாக் கொதிநிலைக் கலவையில் ஆவியின் இயைபு நீர்மத்தின் இயைபே; எனவே காய்ச்சிவடித்தல் அதை மேலும் பிரிக்க முடியாது.",
  "a6.eth":"சிறும கொதிநிலைக் கலவை; இல்லை, காய்ச்சிவடித்தல் 95.6 % இல் நிற்கும்",
  "a6.hno3":"பெரும கொதிநிலைக் கலவை",
  "a6.hcl":"பெரும கொதிநிலைக் கலவை"
 },
 kn:{
   "sw.st_perfume":"ಸುಗಂಧ ದ್ರವ್ಯ ಹೆಚ್ಚಾಗಿ ಎಥನಾಲ್, ಸ್ವಲ್ಪ ಸುವಾಸನೆ ಎಣ್ಣೆಯೊಂದಿಗೆ.","sw.st_salt":"ಉಪ್ಪು ನೀರು ಕುದಿಯುವ ಮೊದಲು ಇನ್ನೂ ಹೆಚ್ಚು ಬಿಸಿಯಾಗಬೇಕು.","sw.st_drink":"ಆಲ್ಕೋಹಾಲ್ ಮತ್ತು ನೀರಿನ ಪಾನೀಯದ ಮೇಲಿನ ಗಾಳಿಯಲ್ಲಿ ಎರಡೂ ಬಾಷ್ಪಗಳು ಇರುತ್ತವೆ.","sw.st_distil":"ಒಂದು ಕಾರ್ಖಾನೆ ಬಟ್ಟಿ ಇಳಿಸುವಿಕೆಯಿಂದ ಬೆಂಜೀನ್ ಮತ್ತು ಟೊಲುವೀನ್ ಬೇರ್ಪಡಿಸುತ್ತದೆ.","sw.st_sanitizer":"ಒಂದು ಕಾರ್ಖಾನೆ ಎಥನಾಲ್–ನೀರಿನ ಮಿಶ್ರಣದಿಂದ ಕೈ ಸ್ಯಾನಿಟೈಸರ್‌ಗಾಗಿ ಎಥನಾಲ್ ತಯಾರಿಸುತ್ತದೆ.","sw.st_acetone":"ಪ್ರಯೋಗಾಲಯದ ಪ್ರದರ್ಶನದಲ್ಲಿ ಅಸಿಟೋನ್ ಮತ್ತು ಕ್ಲೋರೋಫಾರ್ಮ್ ಬೆರೆಸಲಾಗುತ್ತದೆ.","sw.board":"ಫಲಕ: ದ್ರವದಲ್ಲಿ {xp} % {A} ಮತ್ತು {xbp} % {B} ಇದೆ (ಅಣುಗಳ ಪಾಲುಗಳು).","sw.idea":"ಅಣುಗಳು ದ್ರವದ ಮೇಲ್ಮೈಯಿಂದ ತಪ್ಪಿಸಿಕೊಂಡು ಮೇಲಿನ ಜಾಗವನ್ನು ತಳ್ಳುತ್ತವೆ: <b>ಬಾಷ್ಪ ಒತ್ತಡ</b> (kPa, ಕಿಲೋಪ್ಯಾಸ್ಕಲ್‌ಗಳಲ್ಲಿ). ಮಿಶ್ರಣದಲ್ಲಿ ಪ್ರತಿ ದ್ರವ ತನ್ನ <b>ಪಾಲಿನಷ್ಟು</b> ಮಾತ್ರ ತಳ್ಳುತ್ತದೆ (ರೌಲ್ಟ್ ನಿಯಮ).","sw.pureA":"ಇದು ಶುದ್ಧ {A}, ಆದ್ದರಿಂದ ಒತ್ತಡ ಅದರದ್ದೇ: <b>{P} kPa</b>.","sw.noAnv":"100 % {B} ದ್ರವ ಮಿಶ್ರಣವೇ ಅಲ್ಲ, ಮತ್ತು {B} ಬಾಷ್ಪ ಕೊಡುವುದಿಲ್ಲ: ಒತ್ತಡ <b>0 kPa</b>. ಸ್ಲೈಡರ್‌ನ ಈ ತುದಿ ನಿಜವಾದ ದ್ರಾವಣ ಅಲ್ಲ.","sw.noA":"{A} ಸ್ವಲ್ಪವೂ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಒತ್ತಡ ಕೇವಲ {B} ಯ ಸ್ವಂತದ್ದು: <b>{P} kPa</b>.","sw.nv":"{B} ಆವಿಯಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ {A} ಮಾತ್ರ ತಳ್ಳುತ್ತದೆ: {x} × {pa} {eq} <b>{P} kPa</b>, ಇದು ಶುದ್ಧ {A} ಗಿಂತ {low} % ಕಡಿಮೆ.","sw.nvSalt":"ಆದ್ದರಿಂದ ಕುದಿಯಲು ಅದು 100 °C ಗಿಂತ ಹೆಚ್ಚು ಬಿಸಿಯಾಗಬೇಕು.","sw.ideal":"{A}: {x} × {pa} {eqA} {pA} kPa. {B}: {xb} × {pb} {eqB} {pB} kPa. ಒಟ್ಟು: <b>{P} kPa</b>.","sw.nonHi":"ರೌಲ್ಟ್‌ನ ಸರಳ ನಿಯಮ {Pid} kPa ಕೊಡುತ್ತಿತ್ತು, ಆದರೆ ಈ ಮಿಶ್ರಣ ಆದರ್ಶವಲ್ಲ: ನಿಜವಾದ ಒಟ್ಟು <b>{P} kPa</b>, ಹೆಚ್ಚು: ಎರಡು ಬಗೆಯ ಅಣುಗಳು ಒಂದನ್ನೊಂದು ದುರ್ಬಲವಾಗಿ ಹಿಡಿಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಹೆಚ್ಚು ತಪ್ಪಿಸಿಕೊಳ್ಳುತ್ತವೆ.","sw.nonLo":"ರೌಲ್ಟ್‌ನ ಸರಳ ನಿಯಮ {Pid} kPa ಕೊಡುತ್ತಿತ್ತು, ಆದರೆ ಈ ಮಿಶ್ರಣ ಆದರ್ಶವಲ್ಲ: ನಿಜವಾದ ಒಟ್ಟು <b>{P} kPa</b>, ಕಡಿಮೆ: ಎರಡು ಬಗೆಯ ಅಣುಗಳು ಒಂದನ್ನೊಂದು ಬಿಗಿಯಾಗಿ ಹಿಡಿಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಕಡಿಮೆ ತಪ್ಪಿಸಿಕೊಳ್ಳುತ್ತವೆ.","sw.vap":"ಮೇಲಿನ ಬಾಷ್ಪದಲ್ಲಿ {yp} % {A}, ದ್ರವದಲ್ಲಿ {xp} %: ಸುಲಭವಾಗಿ ತಪ್ಪಿಸಿಕೊಳ್ಳುವ ದ್ರವ ಬಾಷ್ಪದಲ್ಲಿ ಹೆಚ್ಚು ಇರುತ್ತದೆ.","sw.az":"ಸುಮಾರು {az} % {A} ನಲ್ಲಿ ಬಾಷ್ಪ ದ್ರವಕ್ಕೆ ಸಮವಾಗುತ್ತದೆ (ಸ್ಥಿರಕ್ವಥನ ಮಿಶ್ರಣ): ಬಟ್ಟಿ ಇಳಿಸುವಿಕೆ ಅದನ್ನು ದಾಟಲಾರದು.","sw.safe":"ಸುರಕ್ಷತೆ: ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ, ಹೊಗೆ ಕಪಾಟಿನಲ್ಲಿ; ಕ್ಲೋರೋಫಾರ್ಮ್ ಉಸಿರಾಡುವುದು ಹಾನಿಕರ.","sw.try":"ಮಾಡಿ ನೋಡು: A ಯ ಪಾಲು ಸರಿಸು, ಒಟ್ಟು ಒತ್ತಡ ಗ್ರಾಫ್ ಗೆರೆಯ ಮೇಲೆ ಚಲಿಸುವುದನ್ನು ನೋಡು.",
  "name":"ದ್ರಾವಣಗಳು: ರೌಲ್ಟ್ ನಿಯಮ ಮತ್ತು ಬಾಷ್ಪ ಒತ್ತಡ",
  "fsub":"ಆದರ್ಶ ದ್ರಾವಣದಲ್ಲಿ ಪ್ರತಿ ದ್ರವದ ಬಾಷ್ಪ ಒತ್ತಡ = ಅದರ ಮೋಲ್ ಭಿನ್ನರಾಶಿ × ಶುದ್ಧ ದ್ರವದ ಬಾಷ್ಪ ಒತ್ತಡ; ಬಾಷ್ಪದಲ್ಲಿ ಹೆಚ್ಚು ಬಾಷ್ಪಶೀಲ ದ್ರವ ಹೆಚ್ಚು",
  "idea":"ದ್ರವದ ಮೇಲ್ಮೈಯಿಂದ ಅಣುಗಳು ಹೊರಬಂದು ಮೇಲಿನ ಜಾಗದ ಮೇಲೆ ಒತ್ತುತ್ತವೆ: ಅದೇ ಬಾಷ್ಪ ಒತ್ತಡ. ಮಿಶ್ರಣದಲ್ಲಿ ಪ್ರತಿ ದ್ರವಕ್ಕೆ ಮೇಲ್ಮೈಯಲ್ಲಿ ಕಡಿಮೆ ಅಣುಗಳಿರುವುದರಿಂದ ಅದರ ಆಂಶಿಕ ಒತ್ತಡ p = x·P°; x ಅದರ ಮೋಲ್ ಭಿನ್ನರಾಶಿ. ಒಟ್ಟು ಒತ್ತಡ ಇವುಗಳ ಮೊತ್ತ. ಆವಿಯಾಗದ ಕರಗಿದ ಘನ (ಉಪ್ಪು, ಸಕ್ಕರೆ) ದ್ರಾವಕದ ಬಾಷ್ಪ ಒತ್ತಡವನ್ನು ಸರಿಯಾಗಿ ತನ್ನ ಮೋಲ್ ಭಿನ್ನರಾಶಿಯಷ್ಟು ಇಳಿಸುತ್ತದೆ.",
  "p.x":"ದ್ರವದಲ್ಲಿ A ಯ ಮೋಲ್ ಭಿನ್ನರಾಶಿ x(A)","p.pa":"ಶುದ್ಧ A ಯ ಬಾಷ್ಪ ಒತ್ತಡ P°(A)","p.pb":"ಶುದ್ಧ B ಯ ಬಾಷ್ಪ ಒತ್ತಡ P°(B)",
  "ex.perfume":"🌸 ಸುಗಂಧ ದ್ರವ್ಯ: ಎಥನಾಲ್ + ಸುಗಂಧ ತೈಲ","ex.salt":"🧂 ಉಪ್ಪು ನೀರು ತಡವಾಗಿ ಕುದಿಯುತ್ತದೆ","ex.drink":"🍶 ಆಲ್ಕೋಹಾಲ್–ನೀರಿನ ಬಾಷ್ಪ","ex.distil":"🏭 ಮಿಶ್ರಣದ ಆಸವನ",
  "perfume.A":"ಎಥನಾಲ್","perfume.B":"ಸುಗಂಧ ತೈಲ","salt.A":"ನೀರು","salt.B":"ಉಪ್ಪು","drink.A":"ಎಥನಾಲ್","drink.B":"ನೀರು","distil.A":"ಬೆಂಜೀನ್","distil.B":"ಟೊಲ್ಯೂನ್",
  "v.pa":"{a} ಆಂಶಿಕ ಒತ್ತಡ","v.pb":"{b} ಆಂಶಿಕ ಒತ್ತಡ","v.P":"ಒಟ್ಟು ಬಾಷ್ಪ ಒತ್ತಡ P","v.xa":"ದ್ರವದಲ್ಲಿ {a}","v.ya":"ಬಾಷ್ಪದಲ್ಲಿ {a}","v.low":"ಶುದ್ಧ A ಗೆ ಹೋಲಿಸಿ ಇಳಿಕೆ",
  "t1":"ರೌಲ್ಟ್ ನಿಯಮ: ಪ್ರತಿ ದ್ರವ ತನ್ನ ಪಾಲನ್ನು ಸೇರಿಸುತ್ತದೆ. {a}: {x} × {pa} = {pA} kPa; {b}: {xb} × {pb} = {pB} kPa.",
  "t2":"ಒಟ್ಟು ಬಾಷ್ಪ ಒತ್ತಡ P = {P} kPa. ಬಾಷ್ಪದಲ್ಲಿ {y} % {a}, ದ್ರವದಲ್ಲಿ {xa} %: ಬಾಷ್ಪದಲ್ಲಿ ಯಾವಾಗಲೂ ಹೆಚ್ಚು ಬಾಷ್ಪಶೀಲ ದ್ರವ ಹೆಚ್ಚು.",
  "t2n":"{b} ಆವಿಯಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ P = x(A)·P°(A) = {P} kPa: ಬಾಷ್ಪ ಒತ್ತಡ ಶುದ್ಧ {a} ಗಿಂತ {d} % ಕಡಿಮೆ, ಸರಿಯಾಗಿ {b} ಮೋಲ್ ಭಿನ್ನರಾಶಿಯಷ್ಟು (ಸಾಪೇಕ್ಷ ಇಳಿಕೆ).",
  "t3":"ಕೇಳಿ: ಸಮುದ್ರದ ನೀರಿನಲ್ಲಿ ನೆನೆದ ಟವೆಲ್ ನಲ್ಲಿ ನೀರಿನಲ್ಲಿ ನೆನೆದುದಕ್ಕಿಂತ ಏಕೆ ನಿಧಾನವಾಗಿ ಒಣಗುತ್ತದೆ? (ಕರಗಿದ ಉಪ್ಪು ನೀರಿನ ಬಾಷ್ಪ ಒತ್ತಡ ಇಳಿಸುವುದರಿಂದ ನೀರು ನಿಧಾನವಾಗಿ ಆವಿಯಾಗುತ್ತದೆ.)",
  "t4.perfume":"ಸುಗಂಧ ದ್ರವ್ಯದಲ್ಲಿ ಹೆಚ್ಚಾಗಿ ಎಥನಾಲ್ ಇರುತ್ತದೆ; ಅದು ಬೇಗ ಆವಿಯಾಗಿ ಪರಿಮಳ ಒಯ್ಯುತ್ತದೆ. ಸುಗಂಧ ತೈಲಗಳ ಬಾಷ್ಪ ಒತ್ತಡ ತುಂಬಾ ಕಡಿಮೆ; ಅವು ಚರ್ಮದ ಮೇಲೆ ಉಳಿದು ಗಂಟೆಗಳ ಕಾಲ ನಿಧಾನವಾಗಿ ಹೊರಬರುತ್ತವೆ.",
  "t4.salt":"100 °C ನಲ್ಲಿ ಶುದ್ಧ ನೀರಿನ ಬಾಷ್ಪ ಒತ್ತಡ 101.3 kPa, ಅದು ಕುದಿಯುತ್ತದೆ. ಉಪ್ಪು ಸೇರಿಸಿದರೆ ಬಾಷ್ಪ ಒತ್ತಡ ಕಡಿಮೆಯಾಗುತ್ತದೆ; 101.3 kPa ತಲುಪಿ ಕುದಿಯಲು ಸ್ವಲ್ಪ ಹೆಚ್ಚು ಬಿಸಿ ಬೇಕು (ಕುದಿಬಿಂದು ಏರಿಕೆ). ಉಪ್ಪು ಎರಡು ಅಯಾನುಗಳನ್ನು ಕೊಡುವುದರಿಂದ ಅದರ ಕಣಗಳನ್ನು ಎರಡು ಸಲ ಎಣಿಸಿ.",
  "t4.drink":"ಎಥನಾಲ್ ಮತ್ತು ನೀರಿನ ಮಿಶ್ರಣದ ಮೇಲಿನ ಬಾಷ್ಪದಲ್ಲಿ ದ್ರವಕ್ಕಿಂತ ಹೆಚ್ಚು ಎಥನಾಲ್ ಇರುತ್ತದೆ, ಏಕೆಂದರೆ ಎಥನಾಲ್ ಹೆಚ್ಚು ಬಾಷ್ಪಶೀಲ. ನಿಜವಾದ ಆಲ್ಕೋಹಾಲ್–ನೀರಿನ ಮಿಶ್ರಣಗಳು ರೌಲ್ಟ್ ನಿಯಮದಿಂದ ಸ್ವಲ್ಪ ವಿಚಲಿಸುತ್ತವೆ; ಆದ್ದರಿಂದ ಆಸವನದಿಂದ ಸಂಪೂರ್ಣ ಬೇರ್ಪಡುವುದಿಲ್ಲ.",
  "t4.distil":"ಆಸವನ ಸ್ತಂಭದಲ್ಲಿ ಬಾಷ್ಪದಲ್ಲಿ ಹೆಚ್ಚು ಬಾಷ್ಪಶೀಲ ದ್ರವ ಹೆಚ್ಚು. ಅದನ್ನು ಸಾಂದ್ರೀಕರಿಸಿ ಮತ್ತೆ ಕುದಿಸಿದಾಗ ಪ್ರತಿ ತಟ್ಟೆಯಲ್ಲೂ ಅದು ಇನ್ನಷ್ಟು ಶುದ್ಧವಾಗುತ್ತದೆ: ಹತ್ತಿರದ ಕುದಿಬಿಂದುಗಳ ದ್ರವಗಳನ್ನು ಸಂಸ್ಕರಣಾಗಾರಗಳು ಮತ್ತು ಪ್ರಯೋಗಾಲಯಗಳು ಹೀಗೆ ಬೇರ್ಪಡಿಸುತ್ತವೆ.",
  "c.graph":"ಬಾಷ್ಪ ಒತ್ತಡ, x(A)","c.pureA":"ಶುದ್ಧ {a}","c.pureB":"ಶುದ್ಧ {b}","c.flask":"ಮುಚ್ಚಿದ ಫ್ಲಾಸ್ಕ್","c.vap":"ಬಾಷ್ಪ","c.liq":"ದ್ರವ","c.ya":"ಬಾಷ್ಪ: {v} % A","c.xa":"ದ್ರವ: {v} % A",
  "c.perfume":"ಸುಗಂಧ ದ್ರವ್ಯ","c.salt":"ಉಪ್ಪು ನೀರು","c.drink":"ಮಿಶ್ರ ಪಾನೀಯ","c.distil":"ಸ್ತಂಭ",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {a} (x = {x}, P° = {pa} kPa) ಮತ್ತು {b} (P° = {pb} kPa) ಮಿಶ್ರಣ. ಒಟ್ಟು ಬಾಷ್ಪ ಒತ್ತಡ ಮತ್ತು ಬಾಷ್ಪದಲ್ಲಿ {a} ಪಾಲು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"P = {P} kPa, ಬಾಷ್ಪದಲ್ಲಿ {y} % {a}",
  "q2":"ಎರಡು ದ್ರವಗಳು ಆದರ್ಶ ದ್ರಾವಣ ರಚಿಸುತ್ತವೆ: P°(A) = {pa} kPa, P°(B) = {pb} kPa, x(A) = {x}. ಒಟ್ಟು ಬಾಷ್ಪ ಒತ್ತಡ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"{n} ಮೋಲ್ ಅಬಾಷ್ಪಶೀಲ ದ್ರಾವ್ಯವನ್ನು {w} ಮೋಲ್ ನೀರಿನಲ್ಲಿ ಕರಗಿಸಲಾಗಿದೆ; ನೀರಿನ ಬಾಷ್ಪ ಒತ್ತಡ {p} kPa. ದ್ರಾವಣದ ಬಾಷ್ಪ ಒತ್ತಡ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3":"ಸಾಪೇಕ್ಷ ಇಳಿಕೆ = x(ದ್ರಾವ್ಯ) = {d} %",
  "q4":"A (P° = {pa} kPa) ಮತ್ತು B (P° = {pb} kPa) ಆದರ್ಶ ಮಿಶ್ರಣದ ಒಟ್ಟು ಬಾಷ್ಪ ಒತ್ತಡ {P} kPa. x(A) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "p.dev":"ದ್ರಾವಣದ ಬಗೆ",
  "dv.0":"ಆದರ್ಶ",
  "dv.1":"ಧನಾತ್ಮಕ ವಿಚಲನೆ",
  "dv.2":"ಋಣಾತ್ಮಕ ವಿಚಲನೆ",
  "ex.sanitizer":"🧴 ಹ್ಯಾಂಡ್ ಸ್ಯಾನಿಟೈಸರ್ ಎಥನಾಲ್ (ಕಾರ್ಖಾನೆ)",
  "ex.acetone":"⚗️ ಕ್ಲೋರೋಫಾರ್ಮ್ + ಅಸಿಟೋನ್ (ಪ್ರದರ್ಶನ)",
  "sanitizer.A":"ಎಥನಾಲ್",
  "sanitizer.B":"ನೀರು",
  "acetone.A":"ಅಸಿಟೋನ್",
  "acetone.B":"ಕ್ಲೋರೋಫಾರ್ಮ್",
  "v.dev":"ದ್ರಾವಣದ ಬಗೆ",
  "v.az":"ಸ್ಥಿರಕುದಿ ಮಿಶ್ರಣ",
  "t5.0":"ಆದರ್ಶ ದ್ರಾವಣ: A–B ಆಕರ್ಷಣೆ A–A ಮತ್ತು B–B ಗೆ ಸಮ; ಆದ್ದರಿಂದ ಎಲ್ಲಾ ಸಂಯೋಜನೆಯಲ್ಲೂ ರೌಲ್ಟ್ ನಿಯಮ ಪಾಲಿಸುತ್ತದೆ (ಮಿಶ್ರಣದ ΔH = 0, ΔV = 0); P = {P} k⁠Pa ಸರಳ ರೇಖೆಯ ಮೇಲಿದೆ.",
  "t5.1":"ಧನಾತ್ಮಕ ವಿಚಲನೆ: A–B ಆಕರ್ಷಣೆ ಶುದ್ಧ ದ್ರವಗಳಿಗಿಂತ ದುರ್ಬಲ; ಆದ್ದರಿಂದ ಅಣುಗಳು ಸುಲಭವಾಗಿ ತಪ್ಪಿಸಿಕೊಳ್ಳುತ್ತವೆ: P = {P} k⁠Pa, ರೌಲ್ಟ್‌ನ {Pid} k⁠Pa ಗಿಂತ ಹೆಚ್ಚು. ಬೆರೆಸಿದಾಗ ಶಾಖ ಹೀರಲ್ಪಡುತ್ತದೆ (ΔH > 0), ಗಾತ್ರ ಹೆಚ್ಚುತ್ತದೆ (ΔV > 0). ಉದಾಹರಣೆಗಳು: ಎಥನಾಲ್ + ನೀರು, ಎಥನಾಲ್ + ಅಸಿಟೋನ್.",
  "t5.2":"ಋಣಾತ್ಮಕ ವಿಚಲನೆ: A–B ಆಕರ್ಷಣೆ (ಕ್ಲೋರೋಫಾರ್ಮ್ ಮತ್ತು ಅಸಿಟೋನ್ ನಡುವಿನ ಹೈಡ್ರೋಜನ್ ಬಂಧದಂತೆ) ಪ್ರಬಲ; ಆದ್ದರಿಂದ ಕಡಿಮೆ ಅಣುಗಳು ತಪ್ಪಿಸಿಕೊಳ್ಳುತ್ತವೆ: P = {P} k⁠Pa, ರೌಲ್ಟ್‌ನ {Pid} k⁠Pa ಗಿಂತ ಕಡಿಮೆ. ಬೆರೆಸಿದಾಗ ಶಾಖ ಬಿಡುಗಡೆ (ΔH < 0), ಗಾತ್ರ ಕುಗ್ಗುತ್ತದೆ (ΔV < 0). ಉದಾಹರಣೆಗಳು: ಕ್ಲೋರೋಫಾರ್ಮ್ + ಅಸಿಟೋನ್, ನೈಟ್ರಿಕ್ ಆಮ್ಲ + ನೀರು.",
  "t6p":"x({a}) ≈ {az} ನಲ್ಲಿ ಸ್ಥಿರಕುದಿ ಮಿಶ್ರಣ: ಅಲ್ಲಿ ಒಟ್ಟು ಒತ್ತಡ ಅತಿ ಹೆಚ್ಚು; ಆದ್ದರಿಂದ ಮಿಶ್ರಣ ಅತಿ ಕಡಿಮೆ ತಾಪದಲ್ಲಿ ಕುದಿಯುತ್ತದೆ (ಕನಿಷ್ಠ ಕುದಿಬಿಂದು ಸ್ಥಿರಕುದಿ), ಆವಿಯ ಸಂಯೋಜನೆ ದ್ರವದಂತೆಯೇ. ಆಸವನ ಅದನ್ನು ದಾಟಲಾರದು: ಎಥನಾಲ್ ದ್ರವ್ಯರಾಶಿಯಲ್ಲಿ ಸುಮಾರು 95.6 % ನಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ.",
  "t6m":"x({a}) ≈ {az} ನಲ್ಲಿ ಸ್ಥಿರಕುದಿ ಮಿಶ್ರಣ: ಅಲ್ಲಿ ಒಟ್ಟು ಒತ್ತಡ ಅತಿ ಕಡಿಮೆ; ಆದ್ದರಿಂದ ಅದು ಅತಿ ಹೆಚ್ಚು ತಾಪದಲ್ಲಿ ಕುದಿಯುತ್ತದೆ (ಗರಿಷ್ಠ ಕುದಿಬಿಂದು ಸ್ಥಿರಕುದಿ); ಆವಿ ಮತ್ತು ದ್ರವದ ಸಂಯೋಜನೆ ಒಂದೇ. ಉದಾಹರಣೆ: ನೀರಿನಲ್ಲಿ ಸುಮಾರು 68 % ನೈಟ್ರಿಕ್ ಆಮ್ಲ.",
  "t6n":"ಇಲ್ಲಿ ಸ್ಥಿರಕುದಿ ಮಿಶ್ರಣ ಇಲ್ಲ: ಒಟ್ಟು ಒತ್ತಡ ಎರಡು ಶುದ್ಧ ದ್ರವಗಳ ನಡುವೆಯೇ ಇರುತ್ತದೆ; ಆದ್ದರಿಂದ ಭಾಗಶಃ ಆಸವನದಿಂದ ಬೇರ್ಪಡಿಸಬಹುದು.",
  "t4.sanitizer":"ಹ್ಯಾಂಡ್ ಸ್ಯಾನಿಟೈಸರ್ ತಯಾರಕರು ಹುದುಗಿದ ದ್ರವದಿಂದ ಎಥನಾಲ್ ಅನ್ನು ಆಸವನ ಮಾಡುತ್ತಾರೆ; ಆದರೆ ಆಸವನ ಎಥನಾಲ್–ನೀರು ಸ್ಥಿರಕುದಿ ಮಿಶ್ರಣದಲ್ಲಿ (ಸುಮಾರು 95.6 % ಎಥನಾಲ್, 78.1 °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ) ನಿಲ್ಲುತ್ತದೆ. ಶುದ್ಧ ಎಥನಾಲ್‌ಗೆ ಬೇರೆ ವಿಧಾನಗಳು ಬೇಕು. ಎಥನಾಲ್ ಸುಲಭವಾಗಿ ಹೊತ್ತಿಕೊಳ್ಳುತ್ತದೆ: ಕಾರ್ಖಾನೆ ಕೆಲಸ ಮಾತ್ರ.",
  "t4.acetone":"ಕ್ಲೋರೋಫಾರ್ಮ್ ಮತ್ತು ಅಸಿಟೋನ್ ಪರಸ್ಪರ ಹೈಡ್ರೋಜನ್ ಬಂಧ ರೂಪಿಸುತ್ತವೆ; ಆದ್ದರಿಂದ ಆವಿ ಒತ್ತಡ ರೌಲ್ಟ್ ನಿಯಮಕ್ಕಿಂತ ಕಡಿಮೆ, ಗರಿಷ್ಠ ಕುದಿಬಿಂದು ಸ್ಥಿರಕುದಿ ಮಿಶ್ರಣ ಉಂಟಾಗುತ್ತದೆ. ಕ್ಲೋರೋಫಾರ್ಮ್ ವಿಷಕಾರಿ: ಹೊಗೆ ಕಪಾಟಿನಲ್ಲಿ ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ ಮಾತ್ರ.",
  "c.sanitizer":"ಸ್ಯಾನಿಟೈಸರ್",
  "c.acetone":"ಹೊಗೆ ಕಪಾಟು",
  "c.az":"ಸ್ಥಿರಕುದಿ",
  "q5":"ದ್ರವಗಳು A (P° = {pa} k⁠Pa) ಮತ್ತು B (P° = {pb} k⁠Pa) ಅನ್ನು x(A) = {x} ನಲ್ಲಿ ಬೆರೆಸಲಾಗಿದೆ. ಅಳೆದ ಆವಿ ಒತ್ತಡ {P} k⁠Pa. ದ್ರಾವಣ ಆದರ್ಶವೇ, ಅಥವಾ ಧನಾತ್ಮಕ ಅಥವಾ ಋಣಾತ್ಮಕ ವಿಚಲನೆ ತೋರಿಸುತ್ತದೆಯೇ?",
  "s5p":"{P} k⁠Pa > {Pi} k⁠Pa: ರೌಲ್ಟ್ ನಿಯಮಕ್ಕಿಂತ ಹೆಚ್ಚು ಆವಿ",
  "s5m":"{P} k⁠Pa < {Pi} k⁠Pa: ರೌಲ್ಟ್ ನಿಯಮಕ್ಕಿಂತ ಕಡಿಮೆ ಆವಿ",
  "a5p":"ಧನಾತ್ಮಕ ವಿಚಲನೆ (ದುರ್ಬಲ A–B ಆಕರ್ಷಣೆ, ΔH > 0)",
  "a5m":"ಋಣಾತ್ಮಕ ವಿಚಲನೆ (ಪ್ರಬಲ A–B ಆಕರ್ಷಣೆ, ΔH < 0)",
  "q6.eth":"ಎಥನಾಲ್ ಮತ್ತು ನೀರು 95.6 % ಎಥನಾಲ್‌ನಲ್ಲಿ (ದ್ರವ್ಯರಾಶಿಯಲ್ಲಿ) ಸ್ಥಿರಕುದಿ ಮಿಶ್ರಣ ರೂಪಿಸುತ್ತವೆ; ಅದು 78.1 °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ. ಇದು ಯಾವ ಬಗೆ, ಆಸವನದಿಂದ ಶುದ್ಧ ಎಥನಾಲ್ ಸಿಗುತ್ತದೆಯೇ?",
  "q6.hno3":"ನೈಟ್ರಿಕ್ ಆಮ್ಲ ಮತ್ತು ನೀರು ಸುಮಾರು 68 % ನೈಟ್ರಿಕ್ ಆಮ್ಲದಲ್ಲಿ (ದ್ರವ್ಯರಾಶಿಯಲ್ಲಿ) ಸ್ಥಿರಕುದಿ ಮಿಶ್ರಣ ರೂಪಿಸುತ್ತವೆ; ಅದು ಸುಮಾರು 393 K ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ. ಇದು ಯಾವ ಬಗೆ?",
  "q6.hcl":"ಹೈಡ್ರೋಕ್ಲೋರಿಕ್ ಆಮ್ಲ ಮತ್ತು ನೀರು 20.2 % H⁠Cl ನಲ್ಲಿ ಸ್ಥಿರಕುದಿ ಮಿಶ್ರಣ ರೂಪಿಸುತ್ತವೆ; ಅದು 108.6 °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ. ಇದು ಯಾವ ಬಗೆ?",
  "s6.eth":"ಇದು ಎರಡು ಶುದ್ಧ ದ್ರವಗಳಿಗಿಂತ ಕಡಿಮೆ ತಾಪದಲ್ಲಿ ಕುದಿಯುತ್ತದೆ (78.1 °C < 78.4 °C, 100 °C) → ಧನಾತ್ಮಕ ವಿಚಲನೆ",
  "s6.hno3":"ಇದು ಎರಡು ಶುದ್ಧ ದ್ರವಗಳಿಗಿಂತ ಹೆಚ್ಚು ತಾಪದಲ್ಲಿ ಕುದಿಯುತ್ತದೆ (393 K > 373 K, ಸುಮಾರು 356 K) → ಋಣಾತ್ಮಕ ವಿಚಲನೆ",
  "s6.hcl":"ಇದು ನೀರಿಗಿಂತ ಹೆಚ್ಚು ತಾಪದಲ್ಲಿ ಕುದಿಯುತ್ತದೆ (108.6 °C > 100 °C) → ಋಣಾತ್ಮಕ ವಿಚಲನೆ",
  "s6b":"ಸ್ಥಿರಕುದಿ ಮಿಶ್ರಣದಲ್ಲಿ ಆವಿಯ ಸಂಯೋಜನೆ ದ್ರವದಂತೆಯೇ; ಆದ್ದರಿಂದ ಆಸವನ ಅದನ್ನು ಇನ್ನೂ ಬೇರ್ಪಡಿಸಲಾರದು.",
  "a6.eth":"ಕನಿಷ್ಠ ಕುದಿಬಿಂದು ಸ್ಥಿರಕುದಿ; ಇಲ್ಲ, ಆಸವನ 95.6 % ನಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ",
  "a6.hno3":"ಗರಿಷ್ಠ ಕುದಿಬಿಂದು ಸ್ಥಿರಕುದಿ",
  "a6.hcl":"ಗರಿಷ್ಠ ಕುದಿಬಿಂದು ಸ್ಥಿರಕುದಿ"
 }
},
kw:{
  en:{law:["raoult","vapour pressure","vapor pressure","mole fraction","ideal solution","relative lowering","partial pressure","non-volatile","azeotrope","positive deviation","negative deviation","non-ideal","nonideal"],
    ex:{perfume:["perfume","scent","deodorant","attar"],salt:["salt water","salted water","salt","boils later","non-volatile"],drink:["alcohol","ethanol and water","alcohol and water"],distil:["distillation","distil","benzene","toluene","column"],sanitizer:["sanitizer", "sanitiser", "azeotrope", "rectified spirit"],acetone:["chloroform", "acetone"]},
    param:{x:["fraction"]},dpos:["positive deviation"],dneg:["negative deviation"],ra:["raoult","vapour pressure","vapor pressure","mole fraction"],nonvol:["non-volatile","nonvolatile","salt water","salted water"],deg:["degree","°c"]},
  es:{law:["raoult","presión de vapor","fracción molar","disolución ideal","descenso relativo","presión parcial","no volátil","azeótropo","desviación positiva","desviación negativa","no ideal"],
    ex:{perfume:["perfume","aroma","colonia"],salt:["agua salada","sal","no volátil"],drink:["alcohol","etanol y agua"],distil:["destilación","destilar","benceno","tolueno","columna"],sanitizer:["gel desinfectante", "desinfectante", "azeótropo"],acetone:["cloroformo", "acetona"]},
    param:{x:["fracción"]},dpos:["desviación positiva"],dneg:["desviación negativa"],ra:["raoult","presión de vapor","fracción molar"],nonvol:["no volátil","agua salada"],deg:["grados"]},
  hi:{law:["राउल्ट","वाष्प दाब","मोल अंश","आदर्श विलयन","आपेक्षिक अवनमन","आंशिक दाब","अवाष्पशील","स्थिरक्वाथी","धनात्मक विचलन","ऋणात्मक विचलन","अनादर्श"],
    ex:{perfume:["इत्र","सुगंध","परफ्यूम"],salt:["नमक का पानी","नमकीन पानी","नमक"],drink:["ऐल्कोहॉल","अल्कोहल","शराब"],distil:["आसवन","बेंज़ीन","बेंजीन","टॉलूईन"],sanitizer:["सैनिटाइज़र", "सैनिटाइजर", "स्थिरक्वाथी"],acetone:["क्लोरोफॉर्म", "ऐसीटोन"]},
    param:{x:["मोल अंश"]},dpos:["धनात्मक विचलन"],dneg:["ऋणात्मक विचलन"],ra:["राउल्ट","वाष्प दाब","मोल अंश"],nonvol:["अवाष्पशील","नमक का पानी","नमकीन पानी"],deg:["डिग्री"]},
  te:{law:["రౌల్ట్","బాష్ప పీడన","మోల్ భిన్న","ఆదర్శ ద్రావణ","సాపేక్ష నిమ్నత","పాక్షిక పీడన","స్థిరక్వాథి","ధన విచలన","ఋణ విచలన","అనాదర్శ"],
    ex:{perfume:["సెంటు","సుగంధ","పర్ఫ్యూమ్"],salt:["ఉప్పు నీ","ఉప్పు"],drink:["ఆల్కహాల్","సారా"],distil:["స్వేదన","బెంజీన్","టోలీన్"],sanitizer:["శానిటైజర్", "స్థిరక్వాథి"],acetone:["క్లోరోఫామ్", "అసిటోన్"]},
    param:{x:["మోల్ భిన్న"]},dpos:["ధన విచలన"],dneg:["ఋణ విచలన"],ra:["రౌల్ట్","బాష్ప పీడన","మోల్ భిన్న"],nonvol:["బాష్పశీలం కాని","ఉప్పు నీ"],deg:["డిగ్రీ"]},
  ta:{law:["ரௌல்ட்","ஆவி அழுத்த","மோல் பின்ன","இயல்புக் கரைசல்","ஒப்புக் குறைவு","பகுதி அழுத்த","மாறாக் கொதிநிலை","நேர் விலக்க","எதிர் விலக்க"],
    ex:{perfume:["வாசனைத் திரவிய","நறுமண","சென்ட்"],salt:["உப்பு நீர்","உப்பு"],drink:["ஆல்கஹால்","சாராய"],distil:["காய்ச்சி வடி","பென்சீன்","டொலுயீன்"],sanitizer:["சுத்திகரிப்பான்", "மாறாக் கொதிநிலை"],acetone:["குளோரோஃபார்ம்", "அசிட்டோன்"]},
    param:{x:["மோல் பின்ன"]},dpos:["நேர் விலக்க"],dneg:["எதிர் விலக்க"],ra:["ரௌல்ட்","ஆவி அழுத்த","மோல் பின்ன"],nonvol:["ஆவியாகாத","உப்பு நீர்"],deg:["டிகிரி"]},
  kn:{law:["ರೌಲ್ಟ್","ಬಾಷ್ಪ ಒತ್ತಡ","ಮೋಲ್ ಭಿನ್ನರಾಶಿ","ಆದರ್ಶ ದ್ರಾವಣ","ಸಾಪೇಕ್ಷ ಇಳಿಕೆ","ಆಂಶಿಕ ಒತ್ತಡ","ಸ್ಥಿರಕುದಿ","ಧನಾತ್ಮಕ ವಿಚಲನೆ","ಋಣಾತ್ಮಕ ವಿಚಲನೆ"],
    ex:{perfume:["ಸುಗಂಧ ದ್ರವ್ಯ","ಸುಗಂಧ","ಸೆಂಟ್"],salt:["ಉಪ್ಪು ನೀರು","ಉಪ್ಪು"],drink:["ಆಲ್ಕೋಹಾಲ್","ಮದ್ಯ"],distil:["ಆಸವನ","ಬೆಂಜೀನ್","ಟೊಲ್ಯೂನ್"],sanitizer:["ಸ್ಯಾನಿಟೈಸರ್", "ಸ್ಥಿರಕುದಿ"],acetone:["ಕ್ಲೋರೋಫಾರ್ಮ್", "ಅಸಿಟೋನ್"]},
    param:{x:["ಮೋಲ್ ಭಿನ್ನರಾಶಿ"]},dpos:["ಧನಾತ್ಮಕ ವಿಚಲನೆ"],dneg:["ಋಣಾತ್ಮಕ ವಿಚಲನೆ"],ra:["ರೌಲ್ಟ್","ಬಾಷ್ಪ ಒತ್ತಡ","ಮೋಲ್ ಭಿನ್ನರಾಶಿ"],nonvol:["ಅಬಾಷ್ಪಶೀಲ","ಉಪ್ಪು ನೀರು"],deg:["ಡಿಗ್ರಿ"]}
}
});
})(window.TB);
