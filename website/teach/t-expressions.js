// Algebraic Expressions (terms, order of operations, comparing, swapping/grouping, distributive property, like terms, matchstick patterns, rewriting) — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='expressions', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
// view: value of ax + b, brackets/order, compare, swap/group, distributive, like terms, matchstick pattern, rewrite (any unknown value → the first)
const E=['ax + b','( ) × ÷ + −','□ < □ ?','a + b = b + a','a(x + b) = ax + ab','ax + 2x = (a + 2)x','▢▢▢ → 3x + 1','x + 0.05x = 1.05x'], mOf=p=>Math.max(0,E.indexOf(p.m));
const KEY=['ev','or','cm','sw','di','li','pa','re'];
const N=v=>v<0?'−'+(-v):String(v);              // a signed number with a true minus
const P=v=>v<0?'('+N(v)+')':String(v);           // a value put in for x, in brackets if negative
const S=v=>v<0?' − '+(-v):' + '+v;               // "+ b" or "− |b|"
const T=(a,l)=>(a===1?'':a===-1?'−':N(a))+l;     // a term: 3x, x, −x
const XE=(a,b,l)=>b===0?T(a,l||'x'):T(a,l||'x')+S(b);
TB.topic({
id:ID, subj:'math', ord:123, short:"3(x + 2) = 3x + 6",
hint:[],
route:[{kw:'exw',s:8},{re:'x\\s*[-+−]\\s*0?\\.\\d+\\s*x',s:14},{re:'^(?!.*(²|\\^|x\\s*x))(?:.*?)(\\d\\s*x\\s*[-+−]\\s*\\d+[^=]*$)|\\d\\s*\\(\\s*x\\s*[-+−]\\s*\\d+\\s*\\)\\s*$',s:6}],
formula:'a(x + b) = ax + ab',
params:{ x:{l:'p.x',u:'',min:-20,max:500,step:1}, a:{l:'p.a',u:'',min:1,max:30,step:1}, b:{l:'p.b',u:'',min:-20,max:60,step:1}, m:{l:'p.m',choice:E} },
examples:[
  {id:'shop',set:{x:5,a:12,b:30,m:E[0]},ic:'📓'},
  {id:'canteen',set:{x:3,a:10,b:15,m:E[1]},ic:'🥪'},
  {id:'cricket',set:{x:47,a:6,b:38,m:E[2]},ic:'🏏'},
  {id:'grocery',set:{x:7,a:25,b:4,m:E[3]},ic:'🛒'},
  {id:'garden',set:{x:8,a:6,b:4,m:E[4]},ic:'🌷'},
  {id:'fruit',set:{x:4,a:3,b:5,m:E[5]},ic:'🍎'},
  {id:'match',set:{x:5,a:3,b:1,m:E[6]},ic:'🔥'},
  {id:'tax',set:{x:80,a:1,b:5,m:E[7]},ic:'🧾'}
],
calc(p){ const m=mOf(p), x=Math.round(p.x), a=Math.round(p.a), b=Math.round(p.b), r={m,key:KEY[m],x,a,b};
  r.e=XE(a,b); r.v=a*x+b;
  if(m===1){ r.v1=a+b*x; r.v2=(a+b)*x; }
  else if(m===2){ r.x1=x+1; r.b1=b-1; r.s=x+b; r.c1=a*x; r.c2=a*(x+1); r.d1=x-b; r.d2=x-(b+1); }
  else if(m===3){ r.s=a+x; r.p=a*x*b; r.ab=a*b; r.m1=a-b; r.m2=b-a; }
  else if(m===4){ r.fa=N(a)+'(x'+S(b)+')'; r.ex=XE(a,a*b); r.ab=a*b; r.v=a*(x+b); }
  else if(m===5){ r.e=T(a,'x')+S(b)+' + 2x + 3'; r.rs=XE(a+2,b+3); r.v=(a+2)*x+b+3; }
  else if(m===6){ r.n=clamp(x,1,40); r.s0=Math.max(b,0); r.v=a*r.n+r.s0; r.e=XE(a,r.s0,'n'); r.s1=a+r.s0; r.k=Math.max(0,Math.floor((100-r.s0)/a)); }
  else if(m===7){ r.base=a*x; r.mul=1+b/100; r.v=r.base*r.mul; r.tax=r.base*b/100; }
  return r; },
vals(p,r,ex){ const rows=[[tx('v.mode'),tx('m'+r.m)],['x',N(r.x)]];
  if(r.m===0) rows.push([tx('v.expr'),r.e],[tx('v.coef'),N(r.a)],[tx('v.const'),N(r.b)],[tx('v.val'),N(r.v)]);
  else if(r.m===1) rows.push([r.a+' + '+r.b+' × '+P(r.x),N(r.v1)],['('+r.a+' + '+r.b+') × '+P(r.x),N(r.v2)]);
  else if(r.m===2) rows.push([r.x+' + '+P(r.b)+'  ·  '+r.x1+' + '+P(r.b1),'='],[r.a+' × '+P(r.x)+'  ·  '+r.a+' × '+P(r.x1),'<']);
  else if(r.m===3) rows.push([r.a+' + '+P(r.x),N(r.s)],[r.a+' × '+P(r.x)+' × '+P(r.b),N(r.p)],[r.a+' − '+P(r.b)+'  ·  '+P(r.b)+' − '+r.a,N(r.m1)+'  ·  '+N(r.m2)]);
  else if(r.m===4) rows.push([r.fa,r.ex],[tx('v.val'),N(r.v)]);
  else if(r.m===5) rows.push([tx('v.expr'),r.e],[tx('v.simp'),r.rs],[tx('v.val'),N(r.v)]);
  else if(r.m===6) rows.push([tx('v.rule'),r.e],['n',String(r.n)],[tx('v.sticks'),String(r.v)]);
  else rows.push([tx('v.base'),fmt(r.base)],['%',N(r.b)],[tx('v.mul'),fmt(r.mul,2)],[tx('v.total'),fmt(r.v,2)]);
  return rows; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], m=r.m, x=r.x, a=r.a, b=r.b, own=['shop','canteen','cricket','grocery','garden','fruit','match','tax'][m]===ex.id, SW=(k,o)=>tx('sw.'+k,o);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(m===0){ out.push(own?SW('m0a',{a,b:N(b),x:N(x)}):SW('m0g',{e:r.e,x:N(x)}));
    out.push(SW('m0idea'));
    out.push(SW('m0terms',{e:r.e,t:T(a,'x'),a,b:N(b)}));
    out.push(SW('m0put',{x:N(x),a,px:P(x),sb:S(b),v:N(r.v)})+(own&&x<0?' '+SW('m0neg'):''));
    out.push(SW('m0try')); return out; }
  if(m===1){ out.push(own?SW('m1a',{x:N(x),a,b:N(b)}):SW('m1g',{a,b:N(b),px:P(x)}));
    out.push(SW('m1rule'));
    out.push(SW('m1no',{a,pb:P(b),px:P(x),v1:N(r.v1)}));
    out.push(SW('m1with',{a,pb:P(b),px:P(x),v2:N(r.v2)})+' '+SW(r.v1===r.v2?'m1match':'m1need'));
    out.push(SW('m1try')); return out; }
  if(m===2){ out.push(own?SW('m2a',{x:N(x),b:N(b),x1:N(r.x1),b1:N(r.b1)}):SW('m2g',{x:N(x),pb:P(b),x1:N(r.x1),pb1:P(r.b1)}));
    out.push(SW('m2idea'));
    out.push(SW('m2eq',{s:N(r.s)}));
    out.push(SW('m2also',{a,px1:P(r.x1),px:P(x)}));
    out.push(SW('m2try')); return out; }
  if(m===3){ out.push(own?SW('m3a',{a,x:N(x)}):SW('m3g',{a,x:N(x),b:N(b)}));
    out.push(SW('m3idea'));
    out.push(SW('m3calc',{a,px:P(x),s:N(r.s),pb:P(b),p:N(r.p)}));
    out.push(SW('m3not',{a,pb:P(b),m1:N(r.m1),m2:N(r.m2)}));
    out.push(SW('m3try')); return out; }
  if(m===4){ out.push(own?SW('m4a',{a,b:N(b),x:N(x)}).replace('+ −','− '):SW('m4g',{fa:r.fa,x:N(x)}));
    out.push(SW('m4idea'));
    out.push(SW('m4exp',{fa:r.fa,a,pb:P(b),ex:r.ex}));
    out.push(SW('m4chk',{x:N(x),a,pxb:P(x+b),v:N(r.v),px:P(x),ab:N(r.ab)})+(own&&x+b<=0?' '+SW('m4neg'):''));
    out.push(SW('m4try')); return out; }
  if(m===5){ out.push(own?SW('m5a',{e:r.e}):SW('m5g',{e:r.e}));
    out.push(SW('m5idea'));
    out.push(SW('m5calc',{a,a2:a+2,b:N(b),b3:N(b+3),rs:r.rs}));
    out.push(SW('m5chk',{x:N(x),v:N(r.v)}));
    out.push(SW('m5try')); return out; }
  if(m===6){ out.push(own?SW('m6a',{s1:r.s1,a}):SW('m6g',{s0:r.s0,a}));
    out.push(SW('m6rule'));
    out.push(SW('m6calc',{e:r.e,n:r.n,a,s0:r.s0,v:r.v})+(x!==r.n?' '+SW('m6clip',{n:r.n}):''));
    out.push(SW(r.k===1?'m6k1':'m6kN',{k:r.k}));
    out.push(SW('m6try')); return out; }
  const off=b<0, o7={a,x:N(x),b,ab:Math.abs(b),f:Math.abs(b)/100,mul:fmt(r.mul,2),base:fmt(r.base),t:fmt(Math.abs(r.tax),2),v:fmt(r.v,2)};
  out.push(own?SW('m7a.'+(a===1?'1':'N')+(off?'o':'t'),o7):SW(off?'m7gO':'m7gT',o7));
  out.push(SW(off?'m7rwO':'m7rwT',o7));
  out.push(SW(off?'m7bO':'m7bT',o7));
  out.push(SW('m7tot',o7));
  out.push(SW('m7try')); return out; },
talk(p,r,ex){ const K=r.key, o={x:N(r.x),a:r.a,b:N(r.b),v:N(r.v),e:r.e};
  if(r.m===0) Object.assign(o,{ax:T(r.a,'x'),calc:r.a+' × '+P(r.x)+S(r.b)});
  else if(r.m===1) Object.assign(o,{v1:N(r.v1),v2:N(r.v2),b:P(r.b),x:P(r.x)});
  else if(r.m===2) Object.assign(o,{x1:N(r.x1),b1:P(r.b1),b:P(r.b),bb:P(r.b+1)});
  else if(r.m===3) Object.assign(o,{x:P(r.x),b:P(r.b),s:N(r.s),p:N(r.p),d1:N(r.m1),d2:N(r.m2)});
  else if(r.m===4) Object.assign(o,{fa:r.fa,ex:r.ex,b:P(r.b),ab:N(r.ab),x:P(r.x),xb:N(r.x+r.b)});
  else if(r.m===5) Object.assign(o,{r:r.rs});
  else if(r.m===6) Object.assign(o,{n:r.n,s1:r.s1,s0:r.s0,k:r.k});
  else Object.assign(o,{base:fmt(r.base),m:fmt(r.mul,2),v:fmt(r.v,2),q:r.a,t:fmt(r.tax,2)});
  return [tx(K+'.t1',o),tx(K+'.t2',o),tx(K+'.t3',o),tx(K+'.t4',o)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const fin=t>=999, ph=fin?1:(t%8)/8, pulse=fin?0:0.5+0.5*Math.sin(t*4), m=r.m;
  c.save();
  label(c,(ex.ic||'')+' '+tx('m'+m),30,34,THEME.gold,19,'left');
  const big=(s,x,y,col,size)=>{ c.font='800 '+(size||30)+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=col||THEME.ink; c.fillText(s,x,y,560); };
  if(m===0){ const ax=T(r.a,'x'), bs=S(r.b).trim();
    c.font='800 44px '+CF; const w1=c.measureText(ax).width, w2=c.measureText(' '+bs).width, x0=320-(w1+w2)/2;
    c.textAlign='left'; c.textBaseline='middle'; c.fillStyle=THEME.vel; c.fillText(ax,x0,170); c.fillStyle=THEME.fric; c.fillText(' '+bs,x0+w1,170);
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.strokeRect(x0-6,140,w1+12,60); c.strokeStyle=THEME.fric; c.strokeRect(x0+w1+4,140,w2+4,60);
    label(c,tx('c.term')+' 1',x0+w1/2,118,THEME.vel,15); label(c,tx('c.term')+' 2',x0+w1+w2/2,118,THEME.fric,15);
    label(c,tx('v.coef')+' '+N(r.a),x0+w1/2-10,232,THEME.vel,15); label(c,tx('v.const')+' '+N(r.b),x0+w1+w2/2+20,262,THEME.fric,15);
    const k=fin?1:clamp((ph-0.35)/0.3,0,1);
    label(c,'x = '+N(r.x),320,320,THEME.gold,22);
    if(k>0){ c.globalAlpha=k; big(r.a+' × '+P(r.x)+S(r.b)+' = '+N(r.v),320,390,THEME.good,30); c.globalAlpha=1; }
    // the shop picture: a notebooks pile and a bag
    const nb=Math.min(Math.max(r.x,0),12); for(let i=0;i<nb;i++){ c.fillStyle=i%2?'#42a5f5':'#ef5350'; rr(c,70+i*34,440,28,40,4); c.fill(); }
    if(r.x>12) label(c,'… ×'+r.x,70+12*34+20,460,THEME.muted,15); label(c,'👜',540,460,THEME.ink,26); }
  else if(m===1){ const st=fin?3:Math.floor(ph*4);   // two expression trees, worked bottom-up
    const tree=(cx,top,brk,col)=>{ const lv=[[cx,top],[cx-90,top+110],[cx+90,top+110],[cx+30,top+220],[cx+150,top+220]];
      c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath();
      if(brk){ c.moveTo(cx,top); c.lineTo(cx-90,top+110); c.moveTo(cx,top); c.lineTo(cx+90,top+110); c.moveTo(cx-90,top+110); c.lineTo(cx-150,top+220); c.moveTo(cx-90,top+110); c.lineTo(cx-30,top+220); }
      else { c.moveTo(cx,top); c.lineTo(cx-90,top+110); c.moveTo(cx,top); c.lineTo(cx+90,top+110); c.moveTo(cx+90,top+110); c.lineTo(cx+30,top+220); c.moveTo(cx+90,top+110); c.lineTo(cx+150,top+220); }
      c.stroke();
      const nd=(x,y,s,hot)=>{ c.fillStyle=hot?THEME.gold:THEME.panel; c.beginPath(); c.arc(x,y,30,0,7); c.fill(); c.fillStyle=hot?'#222':THEME.ink; c.font='800 18px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(s,x,y,56); };
      if(brk){ nd(cx-150,top+220,String(r.a)); nd(cx-30,top+220,P(r.b)); nd(cx-90,top+110,st>=1?N(r.a+r.b):'+',st===1); nd(cx+90,top+110,P(r.x)); nd(cx,top,st>=2?N(r.v2):'×',st>=2); }
      else { nd(cx+30,top+220,P(r.b)); nd(cx+150,top+220,P(r.x)); nd(cx+90,top+110,st>=1?N(r.b*r.x):'×',st===1); nd(cx-90,top+110,String(r.a)); nd(cx,top,st>=2?N(r.v1):'+',st>=2); } };
    tree(150,150,false); tree(490,150,true);
    label(c,r.a+' + '+r.b+' × '+P(r.x)+' = '+(st>=2?N(r.v1):'?'),150,96,THEME.vel,17); label(c,'('+r.a+' + '+P(r.b)+') × '+P(r.x)+' = '+(st>=2?N(r.v2):'?'),490,96,THEME.fric,17);
    label(c,tx('c.order'),320,480,THEME.gold,17); }
  else if(m===2){ const rows=[[r.x+' + '+P(r.b),r.x1+' + '+P(r.b1),'=',tx('c.same')],[r.a+' × '+P(r.x),r.a+' × '+P(r.x1),'<',tx('c.more',{a:r.a})],[r.x+' − '+P(r.b),r.x+' − '+P(r.b+1),'>',tx('c.less')]];
    rows.forEach(([L,R,sg,why],i)=>{ const y=130+i*120, k=fin?1:clamp(ph*3.2-i,0,1);
      c.fillStyle=THEME.panel; rr(c,40,y-40,560,80,12); c.fill(); big(L,170,y,THEME.vel,26); big(R,470,y,THEME.fric,26);
      if(k>0.5){ c.save(); c.globalAlpha=k; big(sg,320,y,THEME.gold,38); c.restore(); label(c,why,320,y+50,THEME.good,14); } }); }
  else if(m===3){ const sw=fin?1:clamp((ph-0.1)/0.3,0,1), gp=fin?1:clamp((ph-0.5)/0.3,0,1);
    // swap: the two cards trade places
    const card=(s,x,y,col)=>{ c.fillStyle=col; rr(c,x-50,y-34,100,68,12); c.fill(); c.fillStyle='#fff'; c.font='800 26px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(s,x,y,90); };
    const xa=200+(320-200)*sw, xb=320+(200-320)*sw, ya=150-60*Math.sin(Math.PI*sw);
    big('+',260,150,THEME.ink,30); card(String(r.a),xa,ya,'#1e88e5'); card(P(r.x),xb,150,'#43a047'); big('= '+N(r.s),450,150,THEME.good,30);
    // group: (a × b) × x
    const y2=310; big(r.a+' × '+P(r.x)+' × '+P(r.b),200,y2,THEME.ink,26); big('→',350,y2,THEME.muted,26);
    c.globalAlpha=0.3+0.7*gp; big('('+r.a+' × '+P(r.b)+') × '+P(r.x),480,y2,THEME.gold,26); c.globalAlpha=1;
    label(c,'= '+N(r.ab)+' × '+P(r.x)+' = '+N(r.p),480,y2+44,THEME.good,18);
    big(r.a+' − '+P(r.b)+' = '+N(r.m1),190,430,THEME.vel,24); big('≠',320,430,THEME.force,30); big(P(r.b)+' − '+r.a+' = '+N(r.m2),450,430,THEME.fric,24); }
  else if(m===4){ const a=r.a, X=Math.max(r.x,0), B=Math.max(r.b,0), tot=Math.max(X+B,1), W0=480, Hh=clamp(a/Math.max(a,X+B)*300,40,300), x0=80, y0=110, wx=W0*X/tot, k=fin?1:clamp((ph-0.2)/0.4,0,1);
    c.fillStyle='rgba(66,165,245,0.45)'; c.fillRect(x0,y0,wx,Hh); c.fillStyle='rgba(255,167,38,0.5)'; c.fillRect(x0+wx,y0,W0-wx,Hh);
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(x0,y0,W0,Hh);
    c.setLineDash([8,6]); c.beginPath(); c.moveTo(x0+wx,y0-(1-k)*0); c.lineTo(x0+wx,y0+Hh*k); c.stroke(); c.setLineDash([]);
    label(c,String(a),x0-24,y0+Hh/2,THEME.ink,18); label(c,P(r.x),x0+wx/2,y0-18,THEME.vel,18); label(c,P(r.b),x0+wx+(W0-wx)/2,y0-18,THEME.fric,18);
    if(k>0.5){ label(c,a+' × '+P(r.x)+' = '+N(a*r.x),x0+wx/2,y0+Hh/2,THEME.ink,16); label(c,a+' × '+P(r.b)+' = '+N(r.ab),x0+wx+(W0-wx)/2,y0+Hh/2+(wx<140||W0-wx<140?30:0),THEME.ink,16); }
    big(r.fa+' = '+r.ex,320,y0+Hh+60,THEME.gold,28); big('= '+N(r.v)+'  (x = '+N(r.x)+')',320,y0+Hh+110,THEME.good,22); }
  else if(m===5){ const k=fin?1:clamp((ph-0.2)/0.45,0,1), bars=[], ones=[];
    const na=Math.min(r.a,12), nb=Math.min(Math.abs(r.b),15);
    big(r.e,320,90,THEME.ink,30);
    for(let i=0;i<na+2;i++){ const o=i>=na, x=o?(420+(i-na)*30)+((60+i*24)-(420+(i-na)*30))*k:60+i*24; c.fillStyle=o?THEME.fric:THEME.vel; rr(c,x,150,18,110,4); c.fill(); }
    for(let i=0;i<nb+3;i++){ const o=i>=nb, x=o?(440+(i-nb)*28)+((60+i*24)-(440+(i-nb)*28))*k:60+i*24; c.fillStyle=o?THEME.fric:(r.b<0?THEME.force:THEME.vel); rr(c,x,300,20,20,4); c.fill(); }
    label(c,'x',40,205,THEME.muted,16); label(c,'1',40,310,THEME.muted,16);
    if(r.a>12) label(c,'… '+r.a+'x',60+12*24+10,205,THEME.muted,15);
    if(k>0.9) big('= '+r.rs,320,380,THEME.gold,32);
    label(c,'x = '+N(r.x)+' → '+N(r.v),320,440,THEME.good,19); }
  else if(m===6){ const n=r.n, a=r.a, shown=fin?n:Math.min(n,1+Math.floor(ph*1.3*n)), u=Math.min(80,500/Math.max(n,1)), x0=60, yb=300, st='#ef6c00';
    const stick=(x1,y1,x2,y2)=>{ c.strokeStyle='#d7a86e'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); c.fillStyle=st; c.beginPath(); c.arc(x2,y2,4,0,7); c.fill(); };
    // shape i shares its left post with shape i − 1; its a new sticks run Lb → Rb → … → Lt (a = 2 triangle, 3 square, more = more joints)
    if(r.s0>0) stick(x0,yb,x0,yb-u);
    for(let i=0;i<shown;i++){ const L=x0+i*u, R=L+u, V=[[L,yb],[R,yb]];
      for(let j=1;j<=a-2;j++){ const f=j/(a-1)*2; V.push(f<=1?[R,yb-u*f]:[R-u*(f-1),yb-u]); }
      V.push([L,yb-u]); for(let j=0;j+1<V.length;j++) stick(V[j][0],V[j][1],V[j+1][0],V[j+1][1]); }
    for(let i=0;i<r.s0-1&&i<20;i++) stick(x0+i*12,yb+60,x0+i*12+8,yb+30);
    big(tx('c.sticks',{n:shown,v:a*shown+r.s0}),320,yb+110,THEME.gold,24);
    label(c,r.e+' = '+a+' × '+n+' + '+r.s0+' = '+r.v,320,yb+160,THEME.good,18); }
  else { const base=r.base, X0=60, Wmax=520, sc=Wmax/Math.max(Math.abs(base)*Math.max(r.mul,1),1), wb=Math.abs(base)*sc, wt=Math.abs(r.tax)*sc, k=fin?1:clamp((ph-0.25)/0.35,0,1);
    c.fillStyle=THEME.vel; c.fillRect(X0,160,wb,60); label(c,r.a+' × '+N(r.x)+' = '+fmt(base),X0+wb/2,190,'#fff',18);
    if(r.b>=0){ c.fillStyle=THEME.fric; c.fillRect(X0+wb,160,wt*k,60); }
    else { c.save(); c.globalAlpha=0.7*k; c.fillStyle=THEME.panel; c.fillRect(X0+wb-wt,160,wt,60); c.restore(); }
    label(c,(r.b>=0?'+ ':'− ')+Math.abs(r.b)+' % = '+fmt(Math.abs(r.tax),2),X0+wb+(r.b>=0?wt/2:-wt/2),250,THEME.fric,16);
    big(fmt(base)+' + '+N(r.b)+'/100 × '+fmt(base),320,320,THEME.ink,24);
    big('= '+fmt(r.mul,2)+' × '+fmt(base)+' = '+fmt(r.v,2),320,370,THEME.gold,28);
    label(c,'x + 0.05x = 1.05x',320,440,THEME.muted,18); }
  const rd=[tx('m'+m)];
  if(m===0) rd.push(r.e,'x = '+N(r.x)+' → '+N(r.v)); else if(m===4) rd.push(r.fa+' = '+r.ex); else if(m===5) rd.push(r.e+' = '+r.rs); else if(m===6) rd.push(r.e); else if(m===7) rd.push(tx('v.total')+' = '+fmt(r.v,2));
  readout(c,rd,640,70);
  c.restore();
},
problems(p,r,ex){ const K=r.key; let cur,q2;
  if(r.m===0){ cur={from:true,q:tx('ev.q1',{e:r.e,x:N(r.x)}),steps:[r.e+' = '+r.a+' × '+P(r.x)+S(r.b),'= '+N(r.a*r.x)+S(r.b)+' = '+N(r.v)],ans:N(r.v)};
    const a=rint(2,15), b=rint(1,40), e2=XE(a,b);
    q2={q:tx('ev.q2',{e:e2}),steps:[tx('ev.s2',{t1:T(a,'x'),t2:b}),tx('ev.s2b',{a,b})],ans:tx('ev.a2',{t1:T(a,'x'),t2:b,a,b})}; }
  else if(r.m===1){ cur={from:true,q:tx('or.q1',{a:r.a,b:P(r.b),x:P(r.x)}),steps:[r.b+' × '+P(r.x)+' = '+N(r.b*r.x)+',  '+r.a+' + '+N(r.b*r.x)+' = '+N(r.v1),'('+r.a+' + '+P(r.b)+') = '+N(r.a+r.b)+',  '+N(r.a+r.b)+' × '+P(r.x)+' = '+N(r.v2)],ans:N(r.v1)+';  '+N(r.v2)};
    const a=rint(20,60), b=rint(2,6), c2=rint(2,5), d=rint(1,9);
    q2={q:tx('or.q2',{s:a+' − '+b+' × '+c2+' + '+d}),steps:[tx('or.s2'),b+' × '+c2+' = '+b*c2,a+' − '+b*c2+' + '+d+' = '+(a-b*c2+d)],ans:String(a-b*c2+d)}; }
  else if(r.m===2){ cur={from:true,q:tx('cm.q1',{l:r.x+' + '+P(r.b),r:r.x1+' + '+P(r.b1)}),steps:[tx('cm.s1'),N(r.x+r.b)+' = '+N(r.x1+r.b1)],ans:tx('cm.eq')};
    const a=rint(3,19), b=rint(11,99);
    q2={q:tx('cm.q2',{l:a+' × '+b,r:a+' × '+(b+1)}),steps:[a+' × '+(b+1)+' = '+a+' × '+b+' + '+a],ans:tx('cm.a2',{w:a+' × '+(b+1),a})};
    q2.steps.push(tx('cm.s2',{a})); }
  else if(r.m===3){ cur={from:true,q:tx('sw.q1',{s:r.a+' × '+P(r.x)+' × '+P(r.b)}),steps:['('+r.a+' × '+P(r.b)+') × '+P(r.x),'= '+N(r.ab)+' × '+P(r.x)+' = '+N(r.p)],ans:N(r.p)};
    const a=rint(10,40), b=rint(2,9);
    q2={q:tx('sw.q2',{a,b}),steps:[a+' − '+b+' = '+(a-b)+',  '+b+' − '+a+' = '+(b-a),a+' + '+b+' = '+b+' + '+a+' = '+(a+b)],ans:tx('sw.a2')}; }
  else if(r.m===4){ cur={from:true,q:tx('di.q1',{fa:r.fa,x:N(r.x)}),steps:[r.fa+' = '+r.a+' × x + '+r.a+' × '+P(r.b)+' = '+r.ex,r.a+' × '+P(r.x+r.b)+' = '+N(r.v)],ans:r.fa+' = '+r.ex};
    const a=rint(2,9), b=rint(2,12);
    q2={q:tx('di.q2',{e:XE(a,a*b)}),steps:[tx('di.s2',{a}),XE(a,a*b)+' = '+a+' × x + '+a+' × '+b],ans:a+'(x + '+b+')'}; }
  else if(r.m===5){ cur={from:true,q:tx('li.q1',{e:r.e,x:N(r.x)}),steps:['('+r.a+' + 2)x'+S(r.b)+' + 3 = '+r.rs,tx('li.s1',{x:N(r.x),v:N(r.v)})],ans:r.rs};
    const a=rint(2,9), b=rint(2,20), c2=rint(1,9), d=rint(1,15);
    q2={q:tx('li.q2',{e:a+'y + '+b+' + '+c2+'y − '+d}),steps:[tx('li.s2'),'('+a+' + '+c2+')y + ('+b+' − '+d+')'],ans:XE(a+c2,b-d,'y')}; }
  else if(r.m===6){ cur={from:true,q:tx('pa.q1',{e:r.e,n:r.n}),steps:[tx('pa.s1',{s1:r.s1,a:r.a}),r.a+' × '+r.n+' + '+r.s0+' = '+r.v],ans:tx('pa.a1',{v:r.v})};
    const k=rint(4,30); q2={q:tx('pa.q2',{k}),steps:[tx('pa.s2'),'2 × '+k+' + 1 = '+(2*k+1)],ans:tx('pa.a1',{v:2*k+1})}; }
  else { cur={from:true,q:tx('re.q1',{q:r.a,x:N(r.x),b:N(r.b)}),steps:[fmt(r.base)+' + '+N(r.b)+'/100 × '+fmt(r.base),'= (1 + '+N(r.b)+'/100) × '+fmt(r.base)+' = '+fmt(r.mul,2)+' × '+fmt(r.base)+' = '+fmt(r.v,2)],ans:fmt(r.v,2)};
    const d=pick([10,20,25,30,40,50]), pr=pick([200,400,600,800,1000,1200]);
    q2={q:tx('re.q2',{d,p:pr}),steps:['x − '+d+'/100 × x = '+fmt(1-d/100,2)+'x',fmt(1-d/100,2)+' × '+pr+' = '+fmt(pr*(1-d/100))],ans:fmt(pr*(1-d/100))}; }
  const f=rint(2,6)*10, rt=rint(8,20), k=rint(3,15);
  const q3={q:tx('q3',{f,r:rt,k}),steps:[tx('s3a',{e:rt+'x + '+f}),rt+' × '+k+' + '+f+' = '+(rt*k+f)],ans:String(rt*k+f)};
  const a=rint(2,6), b=rint(2,9), same=rint(0,1)===1, e1=a+'(x + '+b+')', e2=same?XE(a,a*b):XE(a,b);
  const v=(xx)=>a*(xx+b), w=(xx)=>same?a*xx+a*b:a*xx+b;
  const q4={q:tx('q4',{e1,e2}),steps:['x = 1: '+v(1)+'  ·  '+w(1),'x = 2: '+v(2)+'  ·  '+w(2)],ans:tx(same?'q4y':'q4n')};
  return [cur,q2,q3,q4]; },
parse(q,nums,setP,x){ const raw=x.raw.replace(/−/g,'-'); let m=null, used=[];
  for(let i=0;i<8;i++) if(x.has(q,x.KW['m'+i])){ m=i; break; }
  const mark=(i,j)=>used.push([i,j]);
  let g=raw.match(/(\d+)\s*\(\s*x\s*([+-])\s*(\d+)\s*\)/i);
  if(g){ setP('a',+g[1]); setP('b',(g[2]==='-'?-1:1)*+g[3]); if(m===null) m=4; mark(g.index,g.index+g[0].length); }
  else if((g=raw.match(/(\d+)\s*x\s*([+-])\s*(\d+)/i))){ setP('a',+g[1]); setP('b',(g[2]==='-'?-1:1)*+g[3]); mark(g.index,g.index+g[0].length); }
  const gx=raw.match(/(?<![\d.])x\s*=\s*(-?\d+)(?![\d.])/i); if(gx){ setP('x',+gx[1]); mark(gx.index,gx.index+gx[0].length); }
  let gk; const re=/\d+(?:\.\d+)?\s*x/gi; while((gk=re.exec(raw))) mark(gk.index,gk.index+gk[0].length);   // 12x, 0.05x: coefficients, not values
  const gp=raw.match(/(-?\d+(?:\.\d+)?)\s*%/); if(gp){ setP('b',+gp[1]); mark(gp.index,gp.index+gp[0].length); if(m===null) m=7; }
  if(m!==null) setP('m',E[m]);
  nums.forEach(n=>{ if(used.some(([i,j])=>n.at>=i-1&&n.at<j)) n.kind='used'; });
  const mm=m!==null?m:mOf(x.p), order=g?(mm===6?['x']:[]):gx?[]:[['a','x','b'],['a','b','x'],['x','b'],['a','x','b'],['a','x','b'],['a','b','x'],['x'],['x','a']][mm];
  const free=nums.filter(n=>!n.kind); order.forEach((k,i)=>{ if(free[i]){ setP(k,free[i].v); free[i].kind='used'; } }); },
tests:[
  ["en","algebraic expression for a shop bill: 12x + 30 when x = 5 notebooks","shop",{"a":12,"b":30,"x":5,"m":E[0]}],
  ["en","canteen: juice 10 and a sandwich 15 for each of 3 friends, brackets and order of operations","canteen",{"a":10,"b":15,"x":3,"m":E[1]}],
  ["en","compare without calculating: cricket scores 47 + 38 and 48 + 37","cricket",{"x":47,"b":38,"m":E[2]}],
  ["en","grocery: swap and group 25 × 7 × 4, commutative and associative","grocery",{"a":25,"x":7,"b":4,"m":E[3]}],
  ["en","distributive property area model 6(x + 4) with x = 8 garden","garden",{"a":6,"b":4,"x":8,"m":E[4]}],
  ["en","like terms: simplify 3x + 5 + 2x + 3 for a fruit stall","fruit",{"a":3,"b":5,"m":E[5]}],
  ["en","matchstick pattern of squares, rule 3x + 1, 10 squares","match",{"a":3,"b":1,"x":10,"m":E[6]}],
  ["en","price 80 with 5 % tax: rewrite x + 0.05x as 1.05x","tax",{"x":80,"b":5,"m":E[7]}],
  ["es","expresión algebraica: 7x + 20 cuando x = 4, cuenta de la tienda","shop",{"a":7,"b":20,"x":4,"m":E[0]}],
  ["es","propiedad distributiva con modelo de área 5(x + 3), x = 6","garden",{"a":5,"b":3,"x":6,"m":E[4]}],
  ["es","palitos de fósforo: patrón 3x + 1","match",{"a":3,"b":1,"m":E[6]}],
  ["hi","बीजीय व्यंजक: 9x + 15, x = 4","shop",{"a":9,"b":15,"x":4,"m":E[0]}],
  ["hi","समान पद: 4x + 6 + 2x + 3 सरल कीजिए","fruit",{"a":4,"b":6,"m":E[5]}],
  ["te","కోష్టకాలు, ప్రక్రియల క్రమం: క్యాంటీన్‌లో జ్యూస్ 12, శాండ్‌విచ్ 20, 4 మంది స్నేహితులు","canteen",{"a":12,"b":20,"x":4,"m":E[1]}],
  ["te","విభాగ న్యాయం 4(x + 5), x = 3","garden",{"a":4,"b":5,"x":3,"m":E[4]}],
  ["ta","கணக்கிடாமல் ஒப்பிடு: கிரிக்கெட் ஓட்டங்கள் 56 + 29","cricket",{"x":56,"b":29,"m":E[2]}],
  ["ta","தீக்குச்சி அமைப்பு 2x + 1","match",{"a":2,"b":1,"m":E[6]}],
  ["kn","ಪರಿವರ್ತನೀಯ ಮತ್ತು ಸಹವರ್ತನೀಯ: 25 × 9 × 4 ದಿನಸಿ","grocery",{"a":25,"x":9,"b":4,"m":E[3]}],
  ["kn","ತೆರಿಗೆ ಮರುಬರೆಯಿರಿ: x + 0.05x = 1.05x, ಬೆಲೆ 200, 5 %","tax",{"x":200,"b":5,"m":E[7]}]
],
i18n:{
 en:{
  "name":"Algebraic Expressions: Terms, Brackets & the Distributive Property",
  "fsub":"terms, coefficients and constants; order of operations; swap and group; a(x + b) = ax + ab; like terms; expressions for patterns",
  "idea":"An expression is a recipe for a number. A letter-number like x can stand for any value, and the rules of arithmetic let us rewrite an expression without changing its value.",
  "p.x":"value of x","p.a":"number a","p.b":"number b","p.m":"view",
  "ex.shop":"📓 Shop bill (terms, value)","ex.canteen":"🥪 Canteen order (brackets)","ex.cricket":"🏏 Cricket scores (compare)","ex.grocery":"🛒 Grocery maths (swap, group)",
  "ex.garden":"🌷 Garden area (distributive)","ex.fruit":"🍎 Fruit stall (like terms)","ex.match":"🔥 Matchstick pattern","ex.tax":"🧾 Price with tax (rewrite)",
  "m0":"Terms and value","m1":"Brackets and order of operations","m2":"Compare without calculating","m3":"Swap and group","m4":"Distributive property","m5":"Like terms","m6":"Matchstick pattern","m7":"Rewrite to see the meaning",
  "v.mode":"view","v.expr":"expression","v.coef":"coefficient of x","v.const":"constant","v.val":"value","v.simp":"simplified","v.rule":"rule","v.sticks":"matchsticks","v.base":"price before tax","v.mul":"multiplier","v.total":"total",
  "ev.t1":"{e} has two terms: {ax} (coefficient {a}) and the constant {b}. For x = {x}: {calc} = {v}.",
  "ev.t2":"A letter-number stands for any number, so one expression gives the bill for any count: one rule instead of a whole table.",
  "ev.t3":"Ask: what is the value when x = 0? ({b}) What does each extra notebook add? ({a})",
  "ev.t4":"Shop bill: {a} for each notebook plus {b} for a bag is written once as {e}.",
  "or.t1":"{a} + {b} × {x} = {v1}, but ({a} + {b}) × {x} = {v2}: brackets change the answer.",
  "or.t2":"Order of operations: brackets first, then × and ÷, then + and − from left to right (BODMAS / PEMDAS).",
  "or.t3":"Ask: where do brackets go in 30 − 4 × 5 to get 130? ((30 − 4) × 5)",
  "or.t4":"Canteen: {x} friends each buy a juice ({a}) and a sandwich ({b}); the bill is ({a} + {b}) × {x} = {v2}, not {v1}.",
  "cm.t1":"{x} + {b} = {x1} + {b1}: one term went up by 1 and the other down by 1, so the sum is the same.",
  "cm.t2":"{a} × {x1} is exactly {a} more than {a} × {x}, and {x} − {bb} is 1 less than {x} − {b}: no need to work them out.",
  "cm.t3":"Ask: which is bigger, 99 × 7 or 100 × 7 − 7? (They are equal.)",
  "cm.t4":"Cricket: two batters scoring {x} and {b} make the same total as {x1} and {b1}.",
  "sw.t1":"{a} + {x} = {x} + {a} = {s}, and {a} × {x} × {b} = ({a} × {b}) × {x} = {p}.",
  "sw.t2":"Swapping (commutative) and grouping (associative) work for + and ×, not for − and ÷: {a} − {b} = {d1} but {b} − {a} = {d2}.",
  "sw.t3":"Ask: what is the quickest way to work out 25 × 37 × 4? (25 × 4 = 100, so 3700.)",
  "sw.t4":"Shopping: add prices in any order, grouping the ones that make round numbers first.",
  "di.t1":"{fa} = {a} × x + {a} × {b} = {ex}. With x = {x}: {a} × {xb} = {v}.",
  "di.t2":"Area model: a rectangle {a} wide and (x + {b}) long splits into two rectangles, {a} × x and {a} × {b}; their areas add up.",
  "di.t3":"Ask: write {ex} as a product. ({fa})",
  "di.t4":"Mental maths uses it: 7 × 104 = 7 × 100 + 7 × 4 = 728.",
  "li.t1":"{e}: collect like terms to get {r}.",
  "li.t2":"Like terms have the same letter part: x-terms add to x-terms and numbers to numbers. {a}x and 2x are like terms; x and 3 are not.",
  "li.t3":"Check by substitution: with x = {x}, both {e} and {r} give {v}.",
  "li.t4":"Fruit stall: bags of x apples are added to bags, loose apples to loose apples, just like x-terms and numbers.",
  "pa.t1":"The first shape uses {s1} matchsticks and each new shape adds {a}: {n} shapes need {e} = {v}.",
  "pa.t2":"The letter n stands for the shape number, so the one expression {e} describes the whole pattern.",
  "pa.t3":"Ask: how many shapes can you make with 100 matchsticks? ({k})",
  "pa.t4":"Fence posts, rail sleepers and rows of tiles follow the same 'start + step × n' rule.",
  "re.t1":"{q} × {x} = {base}; with {b} % tax: {base} + {t} = {m} × {base} = {v}.",
  "re.t2":"Rewriting x + 0.05x as 1.05x shows at once that the new price is 105 % of the old one.",
  "re.t3":"Ask: a 20 % discount and then a 20 % tax: is the price back where it started? (No: 0.8 × 1.2 = 0.96.)",
  "re.t4":"Shops and tax bills use this: multiplying by {m} adds {b} % in one step.",
  "ev.q1":"On the board: find the value of {e} when x = {x}.",
  "ev.q2":"Name the terms, the coefficient of x and the constant in {e}.","ev.s2":"terms are separated by + or −: {t1} and {t2}","ev.s2b":"the number with x is {a}; the number alone is {b}",
  "ev.a2":"terms {t1}, {t2}; coefficient {a}; constant {b}",
  "or.q1":"On the board: work out {a} + {b} × {x} and ({a} + {b}) × {x}.",
  "or.q2":"Work out {s}.","or.s2":"× before + and −; then left to right",
  "cm.q1":"On the board: without adding, compare {l} and {r}.","cm.s1":"one number is 1 more and the other 1 less","cm.eq":"they are equal",
  "cm.q2":"Without multiplying, which is bigger: {l} or {r}?","cm.s2":"one more group of {a}","cm.a2":"{w} is bigger, by {a}",
  "sw.q1":"On the board: work out {s} the quick way.",
  "sw.q2":"Is {a} − {b} the same as {b} − {a}? Is {a} + {b} the same as {b} + {a}?","sw.a2":"subtraction: no; addition: yes",
  "di.q1":"On the board: expand {fa} and check it with x = {x}.",
  "di.q2":"Factorise {e}.","di.s2":"{a} divides both terms",
  "li.q1":"On the board: simplify {e} and check it with x = {x}.","li.s1":"check: x = {x} gives {v} both ways",
  "li.q2":"Simplify {e}.","li.s2":"add the y-terms together and the numbers together",
  "pa.q1":"On the board: the rule is {e}. How many matchsticks for {n} shapes?","pa.s1":"start with {s1}, then {a} more for each shape","pa.a1":"{v} matchsticks",
  "pa.q2":"A row of triangles uses 3, 5, 7, … matchsticks. How many for {k} triangles?","pa.s2":"start 1, add 2 for each triangle: 2n + 1",
  "re.q1":"On the board: {q} items at {x} each with {b} % tax. Write the total as one multiplication.",
  "re.q2":"A shop gives {d} % off. Write x − {d}/100 × x as one term and find the price of an item marked {p}.",
  "q3":"A taxi charges {f} to start plus {r} for each km. Write the fare for x km and find it for {k} km.","s3a":"fare = {e}",
  "q4":"Are {e1} and {e2} equivalent? Test with x = 1 and x = 2.","q4y":"yes: equal for every x","q4n":"no: the values differ",
  "c.term":"term","c.order":"brackets → × ÷ → + −","c.same":"+1 and −1: same sum","c.more":"one more group of {a}","c.less":"taking away 1 more","c.sticks":"{n} shapes: {v} matchsticks",
  "sw.m0a":"Notebooks cost {a} each, plus {b} for a bag. You buy x notebooks; here x = {x}.",
  "sw.m0g":"The expression {e}, with x = {x}.",
  "sw.m0idea":"An <b>expression</b> is a recipe for a number. A letter like x stands for a number we can change; \"3x\" means 3 × x.",
  "sw.m0terms":"{e} has two <b>terms</b> (parts joined by + or −): {t} (the number in front, {a}, is the <b>coefficient</b>) and {b} (a fixed number, the <b>constant</b>).",
  "sw.m0put":"Put x = {x}: {a} × {px}{sb} = <b>{v}</b>.",
  "sw.m0neg":"(A negative number of notebooks makes no sense in a shop.)",
  "sw.m0try":"Try it: change x. One rule gives the bill for any number of notebooks.",
  "sw.m1a":"{x} friends each buy a juice ({a}) and a sandwich ({b}).",
  "sw.m1g":"Compare {a} + {b} × {px} with ({a} + {b}) × {px}.",
  "sw.m1rule":"<b>Order of operations</b>: brackets first, then × and ÷, then + and −.",
  "sw.m1no":"Without brackets: {a} + {pb} × {px} = <b>{v1}</b> (only the sandwich is multiplied).",
  "sw.m1with":"With brackets: ({a} + {pb}) × {px} = <b>{v2}</b>.",
  "sw.m1match":"Here they happen to match.",
  "sw.m1need":"Brackets change the answer, so the bill needs them.",
  "sw.m1try":"Try it: change the number of friends. The gap between the two answers grows.",
  "sw.m2a":"Two batters score {x} and {b}. Another pair scores {x1} and {b1}. Same total?",
  "sw.m2g":"Compare {x} + {pb} with {x1} + {pb1}, without adding.",
  "sw.m2idea":"You can often <b>compare</b> two expressions by looking at how they differ, with no adding at all.",
  "sw.m2eq":"One number went up by 1 and the other down by 1, so the sums are <b>equal</b> (both {s}).",
  "sw.m2also":"Also: {a} × {px1} is exactly {a} more than {a} × {px}: one extra group of {a}.",
  "sw.m2try":"Try it: move x. The two sums always stay equal.",
  "sw.m3a":"At the shop you add up prices {a}, {x} and so on.",
  "sw.m3g":"Numbers {a}, {x} and {b}.",
  "sw.m3idea":"For + and × you can <b>swap</b> the order and <b>group</b> in any way: the answer is the same.",
  "sw.m3calc":"{a} + {px} = {px} + {a} = <b>{s}</b>. {a} × {px} × {pb} = ({a} × {pb}) × {px} = <b>{p}</b>.",
  "sw.m3not":"But not for − : {a} − {pb} = {m1}, while {pb} − {a} = {m2}.",
  "sw.m3try":"Try it: set b so that a × b is 100. Then the product is easy to do in your head.",
  "sw.m4a":"A garden bed is {a} m wide and (x + {b}) m long, with x = {x}.",
  "sw.m4g":"Expand {fa} with x = {x}.",
  "sw.m4idea":"The <b>distributive property</b>: a number outside brackets multiplies <b>each</b> term inside. A letter like x stands for a number we can change; \"3x\" means 3 × x.",
  "sw.m4exp":"{fa} = {a} × x + {a} × {pb} = <b>{ex}</b>.",
  "sw.m4chk":"Check with x = {x}: {a} × {pxb} = {v}, and {a} × {px} + {ab} = {v} too.",
  "sw.m4neg":"(A length of 0 or less is not a real garden.)",
  "sw.m4try":"Try it: change x. Both forms always give the same area.",
  "sw.m5a":"A fruit stall: bags of x apples and loose apples. Expression: {e}.",
  "sw.m5g":"Simplify {e}.",
  "sw.m5idea":"<b>Like terms</b> have the same letter part: x-terms join x-terms, plain numbers join plain numbers. A letter like x stands for a number we can change; \"3x\" means 3 × x.",
  "sw.m5calc":"x-terms: {a}x + 2x = {a2}x. Numbers: {b} + 3 = {b3}. So it becomes <b>{rs}</b>.",
  "sw.m5chk":"Check with x = {x}: both forms give {v}.",
  "sw.m5try":"Try it: change x. The long form and the short form always agree.",
  "sw.m6a":"Matchstick shapes in a row: the first uses {s1}, and each new shape adds {a}.",
  "sw.m6g":"A pattern that starts at {s0} and adds {a} for each shape.",
  "sw.m6rule":"Write the rule with n, the <b>shape number</b>: start + step × n.",
  "sw.m6calc":"Rule: <b>{e}</b>. For n = {n}: {a} × {n} + {s0} = <b>{v}</b> matchsticks.",
  "sw.m6clip":"(The shape number must be 1 to 40, so the board uses {n}.)",
  "sw.m6k1":"With 100 matchsticks you can make {k} shape.",
  "sw.m6kN":"With 100 matchsticks you can make {k} shapes.",
  "sw.m6try":"Try it: raise x (the shape number). Each step adds the same number of sticks.",
  "sw.m7a.1o":"{a} item at {x} each, with {ab}% off (% means \"out of 100\").",
  "sw.m7a.1t":"{a} item at {x} each, plus {b}% tax (% means \"out of 100\").",
  "sw.m7a.No":"{a} items at {x} each, with {ab}% off (% means \"out of 100\").",
  "sw.m7a.Nt":"{a} items at {x} each, plus {b}% tax (% means \"out of 100\").",
  "sw.m7gO":"Price {a} × {x}, then take off {ab}% (% means \"out of 100\").",
  "sw.m7gT":"Price {a} × {x}, then add {ab}% (% means \"out of 100\").",
  "sw.m7rwO":"Rewrite to see the meaning: x − {f}x = {mul}x. Multiplying by {mul} takes off {ab}% in one step.",
  "sw.m7rwT":"Rewrite to see the meaning: x + {f}x = {mul}x. Multiplying by {mul} adds {ab}% in one step.",
  "sw.m7bO":"Before tax: {a} × {x} = {base}. Taken off: {t}.",
  "sw.m7bT":"Before tax: {a} × {x} = {base}. Tax: {t}.",
  "sw.m7tot":"Total: {mul} × {base} = <b>{v}</b>.",
  "sw.m7try":"Try it: set the tax to 0. The total equals the price."
 },
 es:{
  "name":"Expresiones algebraicas: términos, paréntesis y propiedad distributiva",
  "fsub":"términos, coeficientes y constantes; orden de las operaciones; conmutar y agrupar; a(x + b) = ax + ab; términos semejantes; expresiones de patrones",
  "idea":"Una expresión es una receta para un número. Una letra como x puede valer cualquier número, y las reglas de la aritmética permiten reescribir una expresión sin cambiar su valor.",
  "p.x":"valor de x","p.a":"número a","p.b":"número b","p.m":"vista",
  "ex.shop":"📓 Cuenta de la tienda (términos, valor)","ex.canteen":"🥪 Pedido en la cafetería (paréntesis)","ex.cricket":"🏏 Puntos de críquet (comparar)","ex.grocery":"🛒 Cuentas de la compra (conmutar, agrupar)",
  "ex.garden":"🌷 Área del jardín (distributiva)","ex.fruit":"🍎 Puesto de fruta (términos semejantes)","ex.match":"🔥 Patrón de palitos","ex.tax":"🧾 Precio con impuesto (reescribir)",
  "m0":"Términos y valor","m1":"Paréntesis y orden de las operaciones","m2":"Comparar sin calcular","m3":"Conmutar y agrupar","m4":"Propiedad distributiva","m5":"Términos semejantes","m6":"Patrón de palitos","m7":"Reescribir para ver el significado",
  "v.mode":"vista","v.expr":"expresión","v.coef":"coeficiente de x","v.const":"constante","v.val":"valor","v.simp":"simplificada","v.rule":"regla","v.sticks":"palitos","v.base":"precio sin impuesto","v.mul":"multiplicador","v.total":"total",
  "ev.t1":"{e} tiene dos términos: {ax} (coeficiente {a}) y la constante {b}. Para x = {x}: {calc} = {v}.",
  "ev.t2":"Una letra representa cualquier número, así que una sola expresión da la cuenta para cualquier cantidad: una regla en vez de una tabla.",
  "ev.t3":"Pregunta: ¿cuánto vale con x = 0? ({b}) ¿Cuánto añade cada cuaderno más? ({a})",
  "ev.t4":"Cuenta de la tienda: {a} por cada cuaderno más {b} por una bolsa se escribe una sola vez como {e}.",
  "or.t1":"{a} + {b} × {x} = {v1}, pero ({a} + {b}) × {x} = {v2}: los paréntesis cambian el resultado.",
  "or.t2":"Orden de las operaciones: primero paréntesis, luego × y ÷, luego + y − de izquierda a derecha.",
  "or.t3":"Pregunta: ¿dónde van los paréntesis en 30 − 4 × 5 para obtener 130? ((30 − 4) × 5)",
  "or.t4":"Cafetería: {x} amigos compran cada uno un zumo ({a}) y un bocadillo ({b}); la cuenta es ({a} + {b}) × {x} = {v2}, no {v1}.",
  "cm.t1":"{x} + {b} = {x1} + {b1}: un término subió 1 y el otro bajó 1, así que la suma es la misma.",
  "cm.t2":"{a} × {x1} es exactamente {a} más que {a} × {x}, y {x} − {bb} es 1 menos que {x} − {b}: no hace falta calcularlos.",
  "cm.t3":"Pregunta: ¿qué es mayor, 99 × 7 o 100 × 7 − 7? (Son iguales.)",
  "cm.t4":"Críquet: dos bateadores con {x} y {b} carreras suman lo mismo que con {x1} y {b1}.",
  "sw.t1":"{a} + {x} = {x} + {a} = {s}, y {a} × {x} × {b} = ({a} × {b}) × {x} = {p}.",
  "sw.t2":"Conmutar y agrupar (propiedades conmutativa y asociativa) sirve para + y ×, no para − y ÷: {a} − {b} = {d1} pero {b} − {a} = {d2}.",
  "sw.t3":"Pregunta: ¿cuál es la forma más rápida de calcular 25 × 37 × 4? (25 × 4 = 100, así que 3700.)",
  "sw.t4":"En la compra: suma los precios en cualquier orden, agrupando primero los que dan números redondos.",
  "di.t1":"{fa} = {a} × x + {a} × {b} = {ex}. Con x = {x}: {a} × {xb} = {v}.",
  "di.t2":"Modelo de área: un rectángulo de {a} de ancho y (x + {b}) de largo se parte en dos rectángulos, {a} × x y {a} × {b}; sus áreas se suman.",
  "di.t3":"Pregunta: escribe {ex} como producto. ({fa})",
  "di.t4":"El cálculo mental lo usa: 7 × 104 = 7 × 100 + 7 × 4 = 728.",
  "li.t1":"{e}: al juntar términos semejantes queda {r}.",
  "li.t2":"Los términos semejantes tienen la misma parte literal: los de x se suman con los de x y los números con los números. {a}x y 2x son semejantes; x y 3 no.",
  "li.t3":"Comprueba sustituyendo: con x = {x}, tanto {e} como {r} dan {v}.",
  "li.t4":"Puesto de fruta: las bolsas de x manzanas se suman con bolsas y las manzanas sueltas con las sueltas, igual que términos en x y números.",
  "pa.t1":"La primera figura usa {s1} palitos y cada figura nueva añade {a}: {n} figuras necesitan {e} = {v}.",
  "pa.t2":"La letra n representa el número de figura, así que la expresión {e} describe todo el patrón.",
  "pa.t3":"Pregunta: ¿cuántas figuras se pueden hacer con 100 palitos? ({k})",
  "pa.t4":"Los postes de una valla, las traviesas del tren y las filas de baldosas siguen la misma regla «inicio + paso × n».",
  "re.t1":"{q} × {x} = {base}; con {b} % de impuesto: {base} + {t} = {m} × {base} = {v}.",
  "re.t2":"Reescribir x + 0.05x como 1.05x muestra enseguida que el precio nuevo es el 105 % del anterior.",
  "re.t3":"Pregunta: un 20 % de descuento y luego un 20 % de impuesto: ¿vuelve el precio al inicial? (No: 0.8 × 1.2 = 0.96.)",
  "re.t4":"Tiendas y facturas lo usan: multiplicar por {m} suma un {b} % en un solo paso.",
  "ev.q1":"En la pizarra: halla el valor de {e} cuando x = {x}.",
  "ev.q2":"Nombra los términos, el coeficiente de x y la constante de {e}.","ev.s2":"los términos se separan por + o −: {t1} y {t2}","ev.s2b":"el número que acompaña a x es {a}; el número solo es {b}",
  "ev.a2":"términos {t1}, {t2}; coeficiente {a}; constante {b}",
  "or.q1":"En la pizarra: calcula {a} + {b} × {x} y ({a} + {b}) × {x}.",
  "or.q2":"Calcula {s}.","or.s2":"× antes que + y −; después de izquierda a derecha",
  "cm.q1":"En la pizarra: sin sumar, compara {l} y {r}.","cm.s1":"un número es 1 más y el otro 1 menos","cm.eq":"son iguales",
  "cm.q2":"Sin multiplicar, ¿qué es mayor: {l} o {r}?","cm.s2":"un grupo más de {a}","cm.a2":"{w} es mayor, por {a}",
  "sw.q1":"En la pizarra: calcula {s} de la forma rápida.",
  "sw.q2":"¿Es {a} − {b} lo mismo que {b} − {a}? ¿Es {a} + {b} lo mismo que {b} + {a}?","sw.a2":"resta: no; suma: sí",
  "di.q1":"En la pizarra: desarrolla {fa} y compruébalo con x = {x}.",
  "di.q2":"Factoriza {e}.","di.s2":"{a} divide a los dos términos",
  "li.q1":"En la pizarra: simplifica {e} y compruébalo con x = {x}.","li.s1":"comprobación: x = {x} da {v} de las dos formas",
  "li.q2":"Simplifica {e}.","li.s2":"suma los términos en y entre sí y los números entre sí",
  "pa.q1":"En la pizarra: la regla es {e}. ¿Cuántos palitos para {n} figuras?","pa.s1":"empieza con {s1} y suma {a} por cada figura","pa.a1":"{v} palitos",
  "pa.q2":"Una fila de triángulos usa 3, 5, 7, … palitos. ¿Cuántos para {k} triángulos?","pa.s2":"empieza en 1 y suma 2 por triángulo: 2n + 1",
  "re.q1":"En la pizarra: {q} artículos a {x} cada uno con {b} % de impuesto. Escribe el total como una sola multiplicación.",
  "re.q2":"Una tienda descuenta un {d} %. Escribe x − {d}/100 × x como un solo término y halla el precio de un artículo marcado {p}.",
  "q3":"Un taxi cobra {f} al empezar más {r} por km. Escribe la tarifa para x km y calcúlala para {k} km.","s3a":"tarifa = {e}",
  "q4":"¿Son equivalentes {e1} y {e2}? Prueba con x = 1 y x = 2.","q4y":"sí: iguales para toda x","q4n":"no: los valores difieren",
  "c.term":"término","c.order":"paréntesis → × ÷ → + −","c.same":"+1 y −1: misma suma","c.more":"un grupo más de {a}","c.less":"se quita 1 más","c.sticks":"{n} figuras: {v} palitos",
  "sw.m0a":"Los cuadernos cuestan {a} cada uno, más {b} por una bolsa. Compras x cuadernos; aquí x = {x}.",
  "sw.m0g":"La expresión {e}, con x = {x}.",
  "sw.m0idea":"Una <b>expresión</b> es una receta para un número. Una letra como x representa un número que podemos cambiar; \"3x\" significa 3 × x.",
  "sw.m0terms":"{e} tiene dos <b>términos</b> (partes unidas por + o −): {t} (el número de delante, {a}, es el <b>coeficiente</b>) y {b} (un número fijo, la <b>constante</b>).",
  "sw.m0put":"Pon x = {x}: {a} × {px}{sb} = <b>{v}</b>.",
  "sw.m0neg":"(Un número negativo de cuadernos no tiene sentido en una tienda.)",
  "sw.m0try":"Pruébalo: cambia x. Una sola regla da la cuenta para cualquier número de cuadernos.",
  "sw.m1a":"{x} amigos compran cada uno un jugo ({a}) y un sándwich ({b}).",
  "sw.m1g":"Compara {a} + {b} × {px} con ({a} + {b}) × {px}.",
  "sw.m1rule":"<b>Orden de las operaciones</b>: primero los paréntesis, luego × y ÷, luego + y −.",
  "sw.m1no":"Sin paréntesis: {a} + {pb} × {px} = <b>{v1}</b> (solo se multiplica el sándwich).",
  "sw.m1with":"Con paréntesis: ({a} + {pb}) × {px} = <b>{v2}</b>.",
  "sw.m1match":"Aquí coinciden por casualidad.",
  "sw.m1need":"Los paréntesis cambian el resultado, así que la cuenta los necesita.",
  "sw.m1try":"Pruébalo: cambia el número de amigos. La diferencia entre los dos resultados crece.",
  "sw.m2a":"Dos bateadores anotan {x} y {b}. Otra pareja anota {x1} y {b1}. ¿Mismo total?",
  "sw.m2g":"Compara {x} + {pb} con {x1} + {pb1}, sin sumar.",
  "sw.m2idea":"A menudo puedes <b>comparar</b> dos expresiones mirando en qué se diferencian, sin sumar nada.",
  "sw.m2eq":"Un número subió 1 y el otro bajó 1, así que las sumas son <b>iguales</b> (las dos {s}).",
  "sw.m2also":"Además: {a} × {px1} es exactamente {a} más que {a} × {px}: un grupo extra de {a}.",
  "sw.m2try":"Pruébalo: mueve x. Las dos sumas siempre siguen iguales.",
  "sw.m3a":"En la tienda sumas precios {a}, {x}, etcétera.",
  "sw.m3g":"Números {a}, {x} y {b}.",
  "sw.m3idea":"Con + y × puedes <b>cambiar</b> el orden y <b>agrupar</b> como quieras: el resultado es el mismo.",
  "sw.m3calc":"{a} + {px} = {px} + {a} = <b>{s}</b>. {a} × {px} × {pb} = ({a} × {pb}) × {px} = <b>{p}</b>.",
  "sw.m3not":"Pero no con − : {a} − {pb} = {m1}, mientras que {pb} − {a} = {m2}.",
  "sw.m3try":"Pruébalo: pon b de modo que a × b sea 100. Así el producto es fácil de hacer de cabeza.",
  "sw.m4a":"Un macizo de jardín mide {a} m de ancho y (x + {b}) m de largo, con x = {x}.",
  "sw.m4g":"Desarrolla {fa} con x = {x}.",
  "sw.m4idea":"La <b>propiedad distributiva</b>: un número fuera del paréntesis multiplica a <b>cada</b> término de dentro. Una letra como x representa un número que podemos cambiar; \"3x\" significa 3 × x.",
  "sw.m4exp":"{fa} = {a} × x + {a} × {pb} = <b>{ex}</b>.",
  "sw.m4chk":"Comprueba con x = {x}: {a} × {pxb} = {v}, y {a} × {px} + {ab} = {v} también.",
  "sw.m4neg":"(Un largo de 0 o menos no es un jardín de verdad.)",
  "sw.m4try":"Pruébalo: cambia x. Las dos formas siempre dan la misma área.",
  "sw.m5a":"Un puesto de fruta: bolsas de x manzanas y manzanas sueltas. Expresión: {e}.",
  "sw.m5g":"Simplifica {e}.",
  "sw.m5idea":"Los <b>términos semejantes</b> tienen la misma parte de letra: los términos con x se juntan con los de x, los números sueltos con los números sueltos. Una letra como x representa un número que podemos cambiar; \"3x\" significa 3 × x.",
  "sw.m5calc":"Términos con x: {a}x + 2x = {a2}x. Números: {b} + 3 = {b3}. Así queda <b>{rs}</b>.",
  "sw.m5chk":"Comprueba con x = {x}: las dos formas dan {v}.",
  "sw.m5try":"Pruébalo: cambia x. La forma larga y la corta siempre coinciden.",
  "sw.m6a":"Figuras de palitos en fila: la primera usa {s1}, y cada figura nueva añade {a}.",
  "sw.m6g":"Un patrón que empieza en {s0} y añade {a} por cada figura.",
  "sw.m6rule":"Escribe la regla con n, el <b>número de figura</b>: inicio + paso × n.",
  "sw.m6calc":"Regla: <b>{e}</b>. Para n = {n}: {a} × {n} + {s0} = <b>{v}</b> palitos.",
  "sw.m6clip":"(El número de figura debe ser de 1 a 40, así que la pizarra usa {n}.)",
  "sw.m6k1":"Con 100 palitos puedes hacer {k} figura.",
  "sw.m6kN":"Con 100 palitos puedes hacer {k} figuras.",
  "sw.m6try":"Pruébalo: sube x (el número de figura). Cada paso añade el mismo número de palitos.",
  "sw.m7a.1o":"{a} artículo a {x} cada uno, con un {ab}% de descuento (% significa \"de cada 100\").",
  "sw.m7a.1t":"{a} artículo a {x} cada uno, más un {b}% de impuesto (% significa \"de cada 100\").",
  "sw.m7a.No":"{a} artículos a {x} cada uno, con un {ab}% de descuento (% significa \"de cada 100\").",
  "sw.m7a.Nt":"{a} artículos a {x} cada uno, más un {b}% de impuesto (% significa \"de cada 100\").",
  "sw.m7gO":"Precio {a} × {x}, y luego quita un {ab}% (% significa \"de cada 100\").",
  "sw.m7gT":"Precio {a} × {x}, y luego suma un {ab}% (% significa \"de cada 100\").",
  "sw.m7rwO":"Reescríbelo para ver qué significa: x − {f}x = {mul}x. Multiplicar por {mul} quita un {ab}% en un solo paso.",
  "sw.m7rwT":"Reescríbelo para ver qué significa: x + {f}x = {mul}x. Multiplicar por {mul} suma un {ab}% en un solo paso.",
  "sw.m7bO":"Antes del impuesto: {a} × {x} = {base}. Descontado: {t}.",
  "sw.m7bT":"Antes del impuesto: {a} × {x} = {base}. Impuesto: {t}.",
  "sw.m7tot":"Total: {mul} × {base} = <b>{v}</b>.",
  "sw.m7try":"Pruébalo: pon el impuesto en 0. El total es igual al precio."
 },
 hi:{
  "name":"बीजीय व्यंजक: पद, कोष्ठक और वितरण गुण",
  "fsub":"पद, गुणांक और अचर; संक्रियाओं का क्रम; अदला-बदली और समूहन; a(x + b) = ax + ab; समान पद; पैटर्न के व्यंजक",
  "idea":"व्यंजक किसी संख्या की विधि है। x जैसी अक्षर-संख्या कोई भी मान ले सकती है, और अंकगणित के नियम व्यंजक का मान बदले बिना उसे दूसरे रूप में लिखने देते हैं।",
  "p.x":"x का मान","p.a":"संख्या a","p.b":"संख्या b","p.m":"दृश्य",
  "ex.shop":"📓 दुकान का बिल (पद, मान)","ex.canteen":"🥪 कैंटीन का ऑर्डर (कोष्ठक)","ex.cricket":"🏏 क्रिकेट के रन (तुलना)","ex.grocery":"🛒 किराने का हिसाब (अदला-बदली, समूहन)",
  "ex.garden":"🌷 बगीचे का क्षेत्रफल (वितरण)","ex.fruit":"🍎 फल की दुकान (समान पद)","ex.match":"🔥 तीलियों का पैटर्न","ex.tax":"🧾 कर सहित कीमत (फिर से लिखना)",
  "m0":"पद और मान","m1":"कोष्ठक और संक्रियाओं का क्रम","m2":"बिना गणना के तुलना","m3":"अदला-बदली और समूहन","m4":"वितरण गुण","m5":"समान पद","m6":"तीलियों का पैटर्न","m7":"अर्थ देखने के लिए फिर से लिखना",
  "v.mode":"दृश्य","v.expr":"व्यंजक","v.coef":"x का गुणांक","v.const":"अचर","v.val":"मान","v.simp":"सरल रूप","v.rule":"नियम","v.sticks":"तीलियाँ","v.base":"कर से पहले कीमत","v.mul":"गुणक","v.total":"कुल",
  "ev.t1":"{e} में दो पद हैं: {ax} (गुणांक {a}) और अचर {b}। x = {x} पर: {calc} = {v}।",
  "ev.t2":"अक्षर-संख्या किसी भी संख्या को दर्शाती है, इसलिए एक ही व्यंजक हर गिनती का बिल देता है: पूरी सारणी की जगह एक नियम।",
  "ev.t3":"पूछिए: x = 0 पर मान क्या है? ({b}) हर अतिरिक्त कॉपी कितना जोड़ती है? ({a})",
  "ev.t4":"दुकान का बिल: हर कॉपी के {a} और थैले के {b} को एक बार में {e} लिखते हैं।",
  "or.t1":"{a} + {b} × {x} = {v1}, पर ({a} + {b}) × {x} = {v2}: कोष्ठक उत्तर बदल देते हैं।",
  "or.t2":"संक्रियाओं का क्रम: पहले कोष्ठक, फिर × और ÷, फिर बाएँ से दाएँ + और −।",
  "or.t3":"पूछिए: 30 − 4 × 5 में कोष्ठक कहाँ लगाएँ कि 130 मिले? ((30 − 4) × 5)",
  "or.t4":"कैंटीन: {x} दोस्त एक-एक जूस ({a}) और सैंडविच ({b}) लेते हैं; बिल ({a} + {b}) × {x} = {v2} है, {v1} नहीं।",
  "cm.t1":"{x} + {b} = {x1} + {b1}: एक पद 1 बढ़ा और दूसरा 1 घटा, इसलिए योग वही रहा।",
  "cm.t2":"{a} × {x1}, {a} × {x} से ठीक {a} ज़्यादा है, और {x} − {bb}, {x} − {b} से 1 कम है: गणना करने की ज़रूरत नहीं।",
  "cm.t3":"पूछिए: कौन बड़ा है, 99 × 7 या 100 × 7 − 7? (दोनों बराबर हैं।)",
  "cm.t4":"क्रिकेट: {x} और {b} रन बनाने वाले दो बल्लेबाज़ों का योग {x1} और {b1} जितना ही है।",
  "sw.t1":"{a} + {x} = {x} + {a} = {s}, और {a} × {x} × {b} = ({a} × {b}) × {x} = {p}।",
  "sw.t2":"अदला-बदली (क्रमविनिमेय) और समूहन (साहचर्य) + और × के लिए चलते हैं, − और ÷ के लिए नहीं: {a} − {b} = {d1} पर {b} − {a} = {d2}।",
  "sw.t3":"पूछिए: 25 × 37 × 4 निकालने का सबसे तेज़ तरीका क्या है? (25 × 4 = 100, इसलिए 3700।)",
  "sw.t4":"ख़रीदारी: कीमतें किसी भी क्रम में जोड़िए, पहले वे जोड़िए जो पूर्ण संख्या बनाती हैं।",
  "di.t1":"{fa} = {a} × x + {a} × {b} = {ex}। x = {x} पर: {a} × {xb} = {v}।",
  "di.t2":"क्षेत्रफल मॉडल: {a} चौड़ा और (x + {b}) लंबा आयत दो आयतों {a} × x और {a} × {b} में बँटता है; उनके क्षेत्रफल जुड़ते हैं।",
  "di.t3":"पूछिए: {ex} को गुणनफल के रूप में लिखिए। ({fa})",
  "di.t4":"मानसिक गणित में यही होता है: 7 × 104 = 7 × 100 + 7 × 4 = 728।",
  "li.t1":"{e}: समान पद मिलाने पर {r} मिलता है।",
  "li.t2":"समान पदों का अक्षर वाला भाग एक जैसा होता है: x वाले पद x वाले पदों से और संख्याएँ संख्याओं से जुड़ती हैं। {a}x और 2x समान पद हैं; x और 3 नहीं।",
  "li.t3":"प्रतिस्थापन से जाँचिए: x = {x} पर {e} और {r} दोनों {v} देते हैं।",
  "li.t4":"फल की दुकान: x सेब वाले थैले थैलों से और खुले सेब खुले सेबों से जुड़ते हैं, ठीक x वाले पदों और संख्याओं की तरह।",
  "pa.t1":"पहली आकृति में {s1} तीलियाँ लगती हैं और हर नई आकृति {a} जोड़ती है: {n} आकृतियों के लिए {e} = {v}।",
  "pa.t2":"अक्षर n आकृति की क्रम संख्या है, इसलिए एक ही व्यंजक {e} पूरे पैटर्न को बताता है।",
  "pa.t3":"पूछिए: 100 तीलियों से कितनी आकृतियाँ बनेंगी? ({k})",
  "pa.t4":"बाड़ के खंभे, रेल की स्लीपरें और टाइलों की पंक्तियाँ 'शुरुआत + कदम × n' नियम पर चलती हैं।",
  "re.t1":"{q} × {x} = {base}; {b} % कर के साथ: {base} + {t} = {m} × {base} = {v}।",
  "re.t2":"x + 0.05x को 1.05x लिखने से तुरंत दिखता है कि नई कीमत पुरानी की 105 % है।",
  "re.t3":"पूछिए: 20 % छूट और फिर 20 % कर: क्या कीमत वापस पहले जितनी हो जाती है? (नहीं: 0.8 × 1.2 = 0.96।)",
  "re.t4":"दुकानें और कर बिल यही करते हैं: {m} से गुणा करना एक ही चरण में {b} % जोड़ देता है।",
  "ev.q1":"बोर्ड पर: x = {x} होने पर {e} का मान ज्ञात कीजिए।",
  "ev.q2":"{e} के पद, x का गुणांक और अचर बताइए।","ev.s2":"पद + या − से अलग होते हैं: {t1} और {t2}","ev.s2b":"x के साथ की संख्या {a} है; अकेली संख्या {b} है",
  "ev.a2":"पद {t1}, {t2}; गुणांक {a}; अचर {b}",
  "or.q1":"बोर्ड पर: {a} + {b} × {x} और ({a} + {b}) × {x} निकालिए।",
  "or.q2":"{s} निकालिए।","or.s2":"+ और − से पहले ×; फिर बाएँ से दाएँ",
  "cm.q1":"बोर्ड पर: बिना जोड़े {l} और {r} की तुलना कीजिए।","cm.s1":"एक संख्या 1 ज़्यादा है और दूसरी 1 कम","cm.eq":"दोनों बराबर हैं",
  "cm.q2":"बिना गुणा किए बताइए, कौन बड़ा है: {l} या {r}?","cm.s2":"{a} का एक समूह और","cm.a2":"{w} बड़ा है, {a} से",
  "sw.q1":"बोर्ड पर: {s} को तेज़ तरीके से निकालिए।",
  "sw.q2":"क्या {a} − {b} और {b} − {a} एक ही हैं? क्या {a} + {b} और {b} + {a} एक ही हैं?","sw.a2":"घटाव: नहीं; जोड़: हाँ",
  "di.q1":"बोर्ड पर: {fa} का प्रसार कीजिए और x = {x} से जाँचिए।",
  "di.q2":"{e} के गुणनखंड कीजिए।","di.s2":"{a} दोनों पदों को विभाजित करता है",
  "li.q1":"बोर्ड पर: {e} को सरल कीजिए और x = {x} से जाँचिए।","li.s1":"जाँच: x = {x} पर दोनों तरह {v}",
  "li.q2":"{e} को सरल कीजिए।","li.s2":"y वाले पद आपस में और संख्याएँ आपस में जोड़िए",
  "pa.q1":"बोर्ड पर: नियम {e} है। {n} आकृतियों के लिए कितनी तीलियाँ?","pa.s1":"{s1} से शुरू, फिर हर आकृति के लिए {a} और","pa.a1":"{v} तीलियाँ",
  "pa.q2":"त्रिभुजों की पंक्ति में 3, 5, 7, … तीलियाँ लगती हैं। {k} त्रिभुजों के लिए कितनी?","pa.s2":"1 से शुरू, हर त्रिभुज के लिए 2 और: 2n + 1",
  "re.q1":"बोर्ड पर: {x} की दर से {q} वस्तुएँ, {b} % कर के साथ। कुल को एक ही गुणा के रूप में लिखिए।",
  "re.q2":"एक दुकान {d} % छूट देती है। x − {d}/100 × x को एक पद में लिखिए और {p} अंकित वस्तु की कीमत निकालिए।",
  "q3":"एक टैक्सी शुरू में {f} और हर km के {r} लेती है। x km का किराया लिखिए और {k} km के लिए निकालिए।","s3a":"किराया = {e}",
  "q4":"क्या {e1} और {e2} तुल्य हैं? x = 1 और x = 2 से जाँचिए।","q4y":"हाँ: हर x के लिए बराबर","q4n":"नहीं: मान अलग हैं",
  "c.term":"पद","c.order":"कोष्ठक → × ÷ → + −","c.same":"+1 और −1: वही योग","c.more":"{a} का एक समूह और","c.less":"1 और घटाया","c.sticks":"{n} आकृतियाँ: {v} तीलियाँ",
  "sw.m0a":"हर कॉपी {a} की है, और एक थैले के {b} अलग। आप x कॉपियाँ खरीदते हैं; यहाँ x = {x}।",
  "sw.m0g":"व्यंजक {e}, जहाँ x = {x}।",
  "sw.m0idea":"<b>व्यंजक</b> किसी संख्या की विधि है। x जैसा अक्षर एक ऐसी संख्या है जिसे हम बदल सकते हैं; \"3x\" का मतलब 3 × x।",
  "sw.m0terms":"{e} में दो <b>पद</b> हैं (+ या − से जुड़े भाग): {t} (आगे की संख्या {a} <b>गुणांक</b> है) और {b} (एक तय संख्या, <b>अचर</b>)।",
  "sw.m0put":"x = {x} रखिए: {a} × {px}{sb} = <b>{v}</b>।",
  "sw.m0neg":"(दुकान में ऋणात्मक संख्या में कॉपियाँ होने का कोई मतलब नहीं।)",
  "sw.m0try":"करके देखिए: x बदलिए। एक ही नियम कितनी भी कॉपियों का बिल देता है।",
  "sw.m1a":"{x} दोस्तों में से हर एक जूस ({a}) और सैंडविच ({b}) खरीदता है।",
  "sw.m1g":"{a} + {b} × {px} की तुलना ({a} + {b}) × {px} से कीजिए।",
  "sw.m1rule":"<b>संक्रियाओं का क्रम</b>: पहले कोष्ठक, फिर × और ÷, फिर + और −।",
  "sw.m1no":"बिना कोष्ठक: {a} + {pb} × {px} = <b>{v1}</b> (सिर्फ़ सैंडविच का गुणा होता है)।",
  "sw.m1with":"कोष्ठक के साथ: ({a} + {pb}) × {px} = <b>{v2}</b>।",
  "sw.m1match":"यहाँ संयोग से दोनों बराबर हैं।",
  "sw.m1need":"कोष्ठक उत्तर बदल देते हैं, इसलिए बिल में उनकी ज़रूरत है।",
  "sw.m1try":"करके देखिए: दोस्तों की संख्या बदलिए। दोनों उत्तरों का अंतर बढ़ता है।",
  "sw.m2a":"दो बल्लेबाज़ {x} और {b} रन बनाते हैं। दूसरी जोड़ी {x1} और {b1} बनाती है। क्या कुल बराबर है?",
  "sw.m2g":"बिना जोड़े {x} + {pb} की तुलना {x1} + {pb1} से कीजिए।",
  "sw.m2idea":"अक्सर दो व्यंजकों की <b>तुलना</b> बिना जोड़े सिर्फ़ यह देखकर की जा सकती है कि वे कैसे अलग हैं।",
  "sw.m2eq":"एक संख्या 1 बढ़ी और दूसरी 1 घटी, इसलिए योग <b>बराबर</b> हैं (दोनों {s})।",
  "sw.m2also":"साथ ही: {a} × {px1} ठीक {a} ज़्यादा है {a} × {px} से: {a} का एक अतिरिक्त समूह।",
  "sw.m2try":"करके देखिए: x खिसकाइए। दोनों योग हमेशा बराबर रहते हैं।",
  "sw.m3a":"दुकान पर आप {a}, {x} जैसी कीमतें जोड़ते हैं।",
  "sw.m3g":"संख्याएँ {a}, {x} और {b}।",
  "sw.m3idea":"+ और × में आप क्रम <b>बदल</b> सकते हैं और किसी भी तरह <b>समूह</b> बना सकते हैं: उत्तर वही रहता है।",
  "sw.m3calc":"{a} + {px} = {px} + {a} = <b>{s}</b>। {a} × {px} × {pb} = ({a} × {pb}) × {px} = <b>{p}</b>।",
  "sw.m3not":"पर − में नहीं: {a} − {pb} = {m1}, जबकि {pb} − {a} = {m2}।",
  "sw.m3try":"करके देखिए: b ऐसा रखिए कि a × b = 100 हो। तब गुणनफल मन में निकालना आसान है।",
  "sw.m4a":"एक क्यारी {a} m चौड़ी और (x + {b}) m लंबी है, जहाँ x = {x}।",
  "sw.m4g":"{fa} को x = {x} के साथ खोलिए।",
  "sw.m4idea":"<b>वितरण गुण</b>: कोष्ठक के बाहर की संख्या अंदर के <b>हर</b> पद से गुणा होती है। x जैसा अक्षर एक ऐसी संख्या है जिसे हम बदल सकते हैं; \"3x\" का मतलब 3 × x।",
  "sw.m4exp":"{fa} = {a} × x + {a} × {pb} = <b>{ex}</b>।",
  "sw.m4chk":"x = {x} से जाँचिए: {a} × {pxb} = {v}, और {a} × {px} + {ab} = {v} भी।",
  "sw.m4neg":"(0 या उससे कम लंबाई असली क्यारी नहीं होती।)",
  "sw.m4try":"करके देखिए: x बदलिए। दोनों रूप हमेशा वही क्षेत्रफल देते हैं।",
  "sw.m5a":"फलों की दुकान: x सेबों वाले थैले और खुले सेब। व्यंजक: {e}।",
  "sw.m5g":"{e} को सरल कीजिए।",
  "sw.m5idea":"<b>सजातीय पदों</b> का अक्षर वाला भाग एक जैसा होता है: x वाले पद x वाले पदों से जुड़ते हैं, सादी संख्याएँ सादी संख्याओं से। x जैसा अक्षर एक ऐसी संख्या है जिसे हम बदल सकते हैं; \"3x\" का मतलब 3 × x।",
  "sw.m5calc":"x वाले पद: {a}x + 2x = {a2}x। संख्याएँ: {b} + 3 = {b3}। इसलिए यह <b>{rs}</b> बन जाता है।",
  "sw.m5chk":"x = {x} से जाँचिए: दोनों रूप {v} देते हैं।",
  "sw.m5try":"करके देखिए: x बदलिए। लंबा और छोटा रूप हमेशा एक जैसा उत्तर देते हैं।",
  "sw.m6a":"एक पंक्ति में तीलियों की आकृतियाँ: पहली में {s1} तीलियाँ लगती हैं, और हर नई आकृति {a} जोड़ती है।",
  "sw.m6g":"एक पैटर्न जो {s0} से शुरू होता है और हर आकृति पर {a} जोड़ता है।",
  "sw.m6rule":"नियम n से लिखिए, जो <b>आकृति की संख्या</b> है: शुरुआत + कदम × n।",
  "sw.m6calc":"नियम: <b>{e}</b>। n = {n} के लिए: {a} × {n} + {s0} = <b>{v}</b> तीलियाँ।",
  "sw.m6clip":"(आकृति की संख्या 1 से 40 तक होनी चाहिए, इसलिए बोर्ड {n} लेता है।)",
  "sw.m6k1":"100 तीलियों से आप {k} आकृति बना सकते हैं।",
  "sw.m6kN":"100 तीलियों से आप {k} आकृतियाँ बना सकते हैं।",
  "sw.m6try":"करके देखिए: x (आकृति की संख्या) बढ़ाइए। हर कदम पर उतनी ही तीलियाँ जुड़ती हैं।",
  "sw.m7a.1o":"{a} वस्तु, हर एक {x} की, {ab}% छूट के साथ (% का मतलब \"100 में से\")।",
  "sw.m7a.1t":"{a} वस्तु, हर एक {x} की, साथ में {b}% कर (% का मतलब \"100 में से\")।",
  "sw.m7a.No":"{a} वस्तुएँ, हर एक {x} की, {ab}% छूट के साथ (% का मतलब \"100 में से\")।",
  "sw.m7a.Nt":"{a} वस्तुएँ, हर एक {x} की, साथ में {b}% कर (% का मतलब \"100 में से\")।",
  "sw.m7gO":"कीमत {a} × {x}, फिर {ab}% घटाइए (% का मतलब \"100 में से\")।",
  "sw.m7gT":"कीमत {a} × {x}, फिर {ab}% जोड़िए (% का मतलब \"100 में से\")।",
  "sw.m7rwO":"मतलब समझने के लिए दोबारा लिखिए: x − {f}x = {mul}x। {mul} से गुणा करना एक ही कदम में {ab}% घटा देता है।",
  "sw.m7rwT":"मतलब समझने के लिए दोबारा लिखिए: x + {f}x = {mul}x। {mul} से गुणा करना एक ही कदम में {ab}% जोड़ देता है।",
  "sw.m7bO":"कर से पहले: {a} × {x} = {base}। घटाया गया: {t}।",
  "sw.m7bT":"कर से पहले: {a} × {x} = {base}। कर: {t}।",
  "sw.m7tot":"कुल: {mul} × {base} = <b>{v}</b>।",
  "sw.m7try":"करके देखिए: कर 0 कीजिए। कुल कीमत के बराबर हो जाता है।"
 },
 te:{
  "name":"బీజీయ సమాసాలు: పదాలు, కోష్టకాలు, విభాగ న్యాయం",
  "fsub":"పదాలు, గుణకాలు, స్థిరపదాలు; ప్రక్రియల క్రమం; స్థానమార్పు, సమూహం; a(x + b) = ax + ab; సజాతి పదాలు; అమరికల సమాసాలు",
  "idea":"సమాసం ఒక సంఖ్యకు వంటకం లాంటిది. x లాంటి అక్షర-సంఖ్య ఏ విలువనైనా సూచించవచ్చు, అంకగణిత నియమాలు సమాసం విలువ మారకుండా దాన్ని మరో రూపంలో రాయనిస్తాయి.",
  "p.x":"x విలువ","p.a":"సంఖ్య a","p.b":"సంఖ్య b","p.m":"దృశ్యం",
  "ex.shop":"📓 దుకాణం బిల్లు (పదాలు, విలువ)","ex.canteen":"🥪 క్యాంటీన్ ఆర్డర్ (కోష్టకాలు)","ex.cricket":"🏏 క్రికెట్ పరుగులు (పోలిక)","ex.grocery":"🛒 కిరాణా లెక్క (స్థానమార్పు, సమూహం)",
  "ex.garden":"🌷 తోట వైశాల్యం (విభాగ న్యాయం)","ex.fruit":"🍎 పండ్ల అంగడి (సజాతి పదాలు)","ex.match":"🔥 అగ్గిపుల్లల అమరిక","ex.tax":"🧾 పన్నుతో ధర (తిరిగి రాయడం)",
  "m0":"పదాలు, విలువ","m1":"కోష్టకాలు, ప్రక్రియల క్రమం","m2":"లెక్కించకుండా పోలిక","m3":"స్థానమార్పు, సమూహం","m4":"విభాగ న్యాయం","m5":"సజాతి పదాలు","m6":"అగ్గిపుల్లల అమరిక","m7":"అర్థం చూడటానికి తిరిగి రాయడం",
  "v.mode":"దృశ్యం","v.expr":"సమాసం","v.coef":"x గుణకం","v.const":"స్థిరపదం","v.val":"విలువ","v.simp":"సూక్ష్మ రూపం","v.rule":"నియమం","v.sticks":"అగ్గిపుల్లలు","v.base":"పన్నుకు ముందు ధర","v.mul":"గుణకారి","v.total":"మొత్తం",
  "ev.t1":"{e} లో రెండు పదాలు: {ax} (గుణకం {a}), స్థిరపదం {b}. x = {x} అయితే: {calc} = {v}.",
  "ev.t2":"అక్షర-సంఖ్య ఏ సంఖ్యనైనా సూచిస్తుంది, కాబట్టి ఒకే సమాసం ఏ లెక్కకైనా బిల్లు ఇస్తుంది: పట్టిక అంతటికీ బదులు ఒక నియమం.",
  "ev.t3":"అడగండి: x = 0 అయితే విలువ ఎంత? ({b}) ప్రతి అదనపు పుస్తకం ఎంత కలుపుతుంది? ({a})",
  "ev.t4":"దుకాణం బిల్లు: ప్రతి పుస్తకానికి {a}, సంచికి {b} అని ఒక్కసారే {e} గా రాస్తాం.",
  "or.t1":"{a} + {b} × {x} = {v1}, కానీ ({a} + {b}) × {x} = {v2}: కోష్టకాలు జవాబును మారుస్తాయి.",
  "or.t2":"ప్రక్రియల క్రమం: ముందు కోష్టకాలు, తర్వాత × ÷, తర్వాత ఎడమ నుంచి కుడికి + −.",
  "or.t3":"అడగండి: 30 − 4 × 5 లో 130 రావాలంటే కోష్టకాలు ఎక్కడ? ((30 − 4) × 5)",
  "or.t4":"క్యాంటీన్: {x} మంది స్నేహితులు ఒక్కొక్కరు జ్యూస్ ({a}), శాండ్‌విచ్ ({b}) కొంటారు; బిల్లు ({a} + {b}) × {x} = {v2}, {v1} కాదు.",
  "cm.t1":"{x} + {b} = {x1} + {b1}: ఒక పదం 1 పెరిగింది, మరొకటి 1 తగ్గింది, కాబట్టి మొత్తం అదే.",
  "cm.t2":"{a} × {x1}, {a} × {x} కంటే సరిగ్గా {a} ఎక్కువ; {x} − {bb}, {x} − {b} కంటే 1 తక్కువ: లెక్కించాల్సిన పనిలేదు.",
  "cm.t3":"అడగండి: 99 × 7, 100 × 7 − 7 లలో ఏది పెద్దది? (రెండూ సమానం.)",
  "cm.t4":"క్రికెట్: {x}, {b} పరుగులు చేసిన ఇద్దరు బ్యాటర్ల మొత్తం {x1}, {b1} మొత్తానికి సమానం.",
  "sw.t1":"{a} + {x} = {x} + {a} = {s}, మరియు {a} × {x} × {b} = ({a} × {b}) × {x} = {p}.",
  "sw.t2":"స్థానమార్పు (స్థిత్యంతర), సమూహం (సహచర) + × లకు పనిచేస్తాయి, − ÷ లకు కాదు: {a} − {b} = {d1} కానీ {b} − {a} = {d2}.",
  "sw.t3":"అడగండి: 25 × 37 × 4 ని వేగంగా ఎలా లెక్కిస్తారు? (25 × 4 = 100, కాబట్టి 3700.)",
  "sw.t4":"షాపింగ్: ధరలను ఏ క్రమంలోనైనా కూడండి, పూర్ణ సంఖ్యలు ఇచ్చేవాటిని ముందు జట్టు కట్టండి.",
  "di.t1":"{fa} = {a} × x + {a} × {b} = {ex}. x = {x} అయితే: {a} × {xb} = {v}.",
  "di.t2":"వైశాల్య నమూనా: {a} వెడల్పు, (x + {b}) పొడవు ఉన్న దీర్ఘచతురస్రం {a} × x, {a} × {b} అనే రెండుగా విడిపోతుంది; వాటి వైశాల్యాలు కలుస్తాయి.",
  "di.t3":"అడగండి: {ex} ని లబ్ధంగా రాయండి. ({fa})",
  "di.t4":"మనోగణితం ఇదే వాడుతుంది: 7 × 104 = 7 × 100 + 7 × 4 = 728.",
  "li.t1":"{e}: సజాతి పదాలను కలిపితే {r}.",
  "li.t2":"సజాతి పదాలకు అక్షర భాగం ఒకటే: x పదాలు x పదాలతో, సంఖ్యలు సంఖ్యలతో కలుస్తాయి. {a}x, 2x సజాతి; x, 3 కావు.",
  "li.t3":"ప్రతిక్షేపణతో సరిచూడండి: x = {x} అయితే {e}, {r} రెండూ {v} ఇస్తాయి.",
  "li.t4":"పండ్ల అంగడి: x ఆపిల్స్ ఉన్న సంచులు సంచులతో, విడి ఆపిల్స్ విడి వాటితో కలుస్తాయి, x పదాలు, సంఖ్యల్లాగే.",
  "pa.t1":"మొదటి ఆకారానికి {s1} అగ్గిపుల్లలు, ప్రతి కొత్త ఆకారం {a} కలుపుతుంది: {n} ఆకారాలకు {e} = {v}.",
  "pa.t2":"అక్షరం n ఆకారం సంఖ్యను సూచిస్తుంది, కాబట్టి ఒకే సమాసం {e} మొత్తం అమరికను చెబుతుంది.",
  "pa.t3":"అడగండి: 100 అగ్గిపుల్లలతో ఎన్ని ఆకారాలు చేయవచ్చు? ({k})",
  "pa.t4":"కంచె స్తంభాలు, రైలు స్లీపర్లు, టైల్స్ వరుసలు 'మొదలు + అడుగు × n' నియమాన్నే పాటిస్తాయి.",
  "re.t1":"{q} × {x} = {base}; {b} % పన్నుతో: {base} + {t} = {m} × {base} = {v}.",
  "re.t2":"x + 0.05x ను 1.05x గా తిరిగి రాస్తే కొత్త ధర పాత ధరలో 105 % అని వెంటనే తెలుస్తుంది.",
  "re.t3":"అడగండి: 20 % తగ్గింపు తర్వాత 20 % పన్ను: ధర మళ్లీ మొదటిదే అవుతుందా? (కాదు: 0.8 × 1.2 = 0.96.)",
  "re.t4":"దుకాణాలు, పన్ను బిల్లులు ఇదే వాడతాయి: {m} తో గుణిస్తే ఒకే అడుగులో {b} % కలుస్తుంది.",
  "ev.q1":"బోర్డుపై: x = {x} అయినప్పుడు {e} విలువ కనుగొనండి.",
  "ev.q2":"{e} లో పదాలు, x గుణకం, స్థిరపదం చెప్పండి.","ev.s2":"పదాలు + లేదా − తో వేరవుతాయి: {t1}, {t2}","ev.s2b":"x తో ఉన్న సంఖ్య {a}; ఒంటరి సంఖ్య {b}",
  "ev.a2":"పదాలు {t1}, {t2}; గుణకం {a}; స్థిరపదం {b}",
  "or.q1":"బోర్డుపై: {a} + {b} × {x}, ({a} + {b}) × {x} లను లెక్కించండి.",
  "or.q2":"{s} లెక్కించండి.","or.s2":"+ − ల కంటే ముందు ×; తర్వాత ఎడమ నుంచి కుడికి",
  "cm.q1":"బోర్డుపై: కూడకుండా {l}, {r} లను పోల్చండి.","cm.s1":"ఒక సంఖ్య 1 ఎక్కువ, మరొకటి 1 తక్కువ","cm.eq":"రెండూ సమానం",
  "cm.q2":"గుణించకుండా చెప్పండి: {l}, {r} లలో ఏది పెద్దది?","cm.s2":"{a} యొక్క ఇంకో సమూహం","cm.a2":"{w} పెద్దది, {a} ఎక్కువ",
  "sw.q1":"బోర్డుపై: {s} ను వేగవంతమైన పద్ధతిలో లెక్కించండి.",
  "sw.q2":"{a} − {b}, {b} − {a} ఒకటేనా? {a} + {b}, {b} + {a} ఒకటేనా?","sw.a2":"తీసివేత: కాదు; కూడిక: అవును",
  "di.q1":"బోర్డుపై: {fa} ను విస్తరించి x = {x} తో సరిచూడండి.",
  "di.q2":"{e} ను కారణాంకాలుగా విభజించండి.","di.s2":"{a} రెండు పదాలనూ భాగిస్తుంది",
  "li.q1":"బోర్డుపై: {e} ను సూక్ష్మీకరించి x = {x} తో సరిచూడండి.","li.s1":"సరిచూపు: x = {x} తో రెండు విధాలా {v}",
  "li.q2":"{e} ను సూక్ష్మీకరించండి.","li.s2":"y పదాలను కలిపి, సంఖ్యలను కలపండి",
  "pa.q1":"బోర్డుపై: నియమం {e}. {n} ఆకారాలకు ఎన్ని అగ్గిపుల్లలు?","pa.s1":"{s1} తో మొదలు, ప్రతి ఆకారానికి ఇంకా {a}","pa.a1":"{v} అగ్గిపుల్లలు",
  "pa.q2":"త్రిభుజాల వరుసకు 3, 5, 7, … అగ్గిపుల్లలు. {k} త్రిభుజాలకు ఎన్ని?","pa.s2":"1 తో మొదలు, ప్రతి త్రిభుజానికి 2: 2n + 1",
  "re.q1":"బోర్డుపై: ఒక్కొక్కటి {x} చొప్పున {q} వస్తువులు, {b} % పన్ను. మొత్తాన్ని ఒకే గుణకారంగా రాయండి.",
  "re.q2":"ఒక దుకాణం {d} % తగ్గింపు ఇస్తుంది. x − {d}/100 × x ను ఒకే పదంగా రాసి, {p} ధర ఉన్న వస్తువు ధర కనుగొనండి.",
  "q3":"టాక్సీ మొదట {f}, ప్రతి km కు {r} తీసుకుంటుంది. x km కు ఛార్జీ రాసి, {k} km కు కనుగొనండి.","s3a":"ఛార్జీ = {e}",
  "q4":"{e1}, {e2} సమానమైనవా? x = 1, x = 2 తో పరీక్షించండి.","q4y":"అవును: ప్రతి x కీ సమానం","q4n":"కాదు: విలువలు వేరు",
  "c.term":"పదం","c.order":"కోష్టకాలు → × ÷ → + −","c.same":"+1, −1: అదే మొత్తం","c.more":"{a} యొక్క ఇంకో సమూహం","c.less":"ఇంకా 1 తీసివేత","c.sticks":"{n} ఆకారాలు: {v} అగ్గిపుల్లలు",
  "sw.m0a":"ఒక్కో నోటుపుస్తకం ధర {a}, అదనంగా ఒక సంచికి {b}. మీరు x నోటుపుస్తకాలు కొంటారు; ఇక్కడ x = {x}.",
  "sw.m0g":"సమాసం {e}, ఇక్కడ x = {x}.",
  "sw.m0idea":"<b>సమాసం</b> ఒక సంఖ్యకు వంటకం లాంటిది. x లాంటి అక్షరం మనం మార్చగల సంఖ్యను సూచిస్తుంది; \"3x\" అంటే 3 × x.",
  "sw.m0terms":"{e} అనే సమాసంలో రెండు <b>పదాలు</b> ఉన్నాయి (+ లేదా − తో కలిసిన భాగాలు): {t} (ముందున్న సంఖ్య {a} <b>గుణకం</b>), {b} (స్థిరమైన సంఖ్య, <b>స్థిరాంకం</b>).",
  "sw.m0put":"x = {x} పెట్టండి: {a} × {px}{sb} = <b>{v}</b>.",
  "sw.m0neg":"(దుకాణంలో రుణ సంఖ్యలో నోటుపుస్తకాలకు అర్థం లేదు.)",
  "sw.m0try":"ప్రయత్నించండి: x మార్చండి. ఒకే నియమం ఎన్ని నోటుపుస్తకాలకైనా బిల్లు ఇస్తుంది.",
  "sw.m1a":"స్నేహితుల సంఖ్య {x}; ప్రతి ఒక్కరూ ఒక జ్యూస్ ({a}), ఒక శాండ్‌విచ్ ({b}) కొంటారు.",
  "sw.m1g":"మొదటిది: {a} + {b} × {px}. రెండోది: ({a} + {b}) × {px}. ఈ రెండింటినీ పోల్చండి.",
  "sw.m1rule":"<b>పరిక్రియల క్రమం</b>: ముందు కోష్టకాలు, తర్వాత × , ÷, తర్వాత + , −.",
  "sw.m1no":"కోష్టకాలు లేకుండా: {a} + {pb} × {px} = <b>{v1}</b> (శాండ్‌విచ్‌ను మాత్రమే గుణిస్తాం).",
  "sw.m1with":"కోష్టకాలతో: ({a} + {pb}) × {px} = <b>{v2}</b>.",
  "sw.m1match":"ఇక్కడ అనుకోకుండా రెండూ సమానం అయ్యాయి.",
  "sw.m1need":"కోష్టకాలు జవాబును మారుస్తాయి, కాబట్టి బిల్లుకు అవి అవసరం.",
  "sw.m1try":"ప్రయత్నించండి: స్నేహితుల సంఖ్య మార్చండి. రెండు జవాబుల మధ్య తేడా పెరుగుతుంది.",
  "sw.m2a":"ఇద్దరు బ్యాటర్లు చేసిన పరుగులు {x}, {b}. మరో జంట చేసినవి {x1}, {b1}. మొత్తం సమానమా?",
  "sw.m2g":"కలపకుండా పోల్చండి: మొదటిది {x} + {pb}, రెండోది {x1} + {pb1}.",
  "sw.m2idea":"రెండు సమాసాలను అవి ఎలా వేరుగా ఉన్నాయో చూసి, ఏమీ కలపకుండానే తరచుగా <b>పోల్చవచ్చు</b>.",
  "sw.m2eq":"ఒక సంఖ్య 1 పెరిగింది, మరొకటి 1 తగ్గింది, కాబట్టి మొత్తాలు <b>సమానం</b> (రెండూ {s}).",
  "sw.m2also":"అలాగే: {a} × {px1} అనేది {a} × {px} కంటే సరిగ్గా {a} ఎక్కువ: అదనంగా ఒక గుంపు (గుంపు పరిమాణం {a}).",
  "sw.m2try":"ప్రయత్నించండి: x కదిలించండి. రెండు మొత్తాలూ ఎప్పుడూ సమానంగానే ఉంటాయి.",
  "sw.m3a":"దుకాణంలో మీరు {a}, {x} లాంటి ధరలను కలుపుతారు.",
  "sw.m3g":"సంఖ్యలు {a}, {x}, {b}.",
  "sw.m3idea":"+ , × లో క్రమాన్ని <b>మార్చవచ్చు</b>, ఎలాగైనా <b>గుంపులు</b> చేయవచ్చు: జవాబు అదే.",
  "sw.m3calc":"{a} + {px} = {px} + {a} = <b>{s}</b>. {a} × {px} × {pb} = ({a} × {pb}) × {px} = <b>{p}</b>.",
  "sw.m3not":"కానీ − కి కాదు: {a} − {pb} = {m1}, అయితే {pb} − {a} = {m2}.",
  "sw.m3try":"ప్రయత్నించండి: a × b = 100 అయ్యేలా b పెట్టండి. అప్పుడు లబ్ధాన్ని మనసులో చేయడం సులభం.",
  "sw.m4a":"ఒక తోట మడి వెడల్పు {a} m, పొడవు (x + {b}) m, ఇక్కడ x = {x}.",
  "sw.m4g":"{fa} అనే సమాసాన్ని విస్తరించండి; x = {x}.",
  "sw.m4idea":"<b>విభాగ న్యాయం</b>: కోష్టకం బయట ఉన్న సంఖ్య లోపలి <b>ప్రతి</b> పదాన్నీ గుణిస్తుంది. x లాంటి అక్షరం మనం మార్చగల సంఖ్యను సూచిస్తుంది; \"3x\" అంటే 3 × x.",
  "sw.m4exp":"{fa} = {a} × x + {a} × {pb} = <b>{ex}</b>.",
  "sw.m4chk":"x = {x} అయినప్పుడు సరిచూడండి: {a} × {pxb} = {v}, అలాగే {a} × {px} + {ab} = {v} కూడా.",
  "sw.m4neg":"(0 లేదా అంతకంటే తక్కువ పొడవు ఉంటే అది నిజమైన తోట కాదు.)",
  "sw.m4try":"ప్రయత్నించండి: x మార్చండి. రెండు రూపాలూ ఎప్పుడూ అదే వైశాల్యం ఇస్తాయి.",
  "sw.m5a":"పండ్ల దుకాణం: x ఆపిల్‌ల సంచులు, విడి ఆపిల్‌లు. సమాసం: {e}.",
  "sw.m5g":"{e} అనే సమాసాన్ని సూక్ష్మీకరించండి.",
  "sw.m5idea":"<b>సజాతి పదాలకు</b> అక్షర భాగం ఒకటే: x పదాలు x పదాలతో, మామూలు సంఖ్యలు మామూలు సంఖ్యలతో కలుస్తాయి. x లాంటి అక్షరం మనం మార్చగల సంఖ్యను సూచిస్తుంది; \"3x\" అంటే 3 × x.",
  "sw.m5calc":"x పదాలు: {a}x + 2x = {a2}x. సంఖ్యలు: {b} + 3 = {b3}. కాబట్టి ఇది <b>{rs}</b> అవుతుంది.",
  "sw.m5chk":"x = {x} అయినప్పుడు సరిచూడండి: రెండు రూపాలూ {v} ఇస్తాయి.",
  "sw.m5try":"ప్రయత్నించండి: x మార్చండి. పొడవు రూపం, చిన్న రూపం ఎప్పుడూ ఒకే జవాబు ఇస్తాయి.",
  "sw.m6a":"వరుసగా అగ్గిపుల్లల ఆకారాలు: మొదటిదానికి పుల్లలు {s1}, ప్రతి కొత్త ఆకారం {a} కలుపుతుంది.",
  "sw.m6g":"మొదలు {s0}, ప్రతి ఆకారానికి {a} కలిపే ఒక అమరిక.",
  "sw.m6rule":"నియమాన్ని n తో రాయండి, n అంటే <b>ఆకారపు సంఖ్య</b>: మొదలు + అడుగు × n.",
  "sw.m6calc":"నియమం: <b>{e}</b>. n = {n} అయితే: {a} × {n} + {s0} = <b>{v}</b> అగ్గిపుల్లలు.",
  "sw.m6clip":"(ఆకారపు సంఖ్య 1 నుంచి 40 మధ్య ఉండాలి, కాబట్టి బోర్డు {n} తీసుకుంటుంది.)",
  "sw.m6k1":"100 అగ్గిపుల్లలతో మీరు చేయగల ఆకారాలు: {k}.",
  "sw.m6kN":"100 అగ్గిపుల్లలతో మీరు చేయగల ఆకారాలు: {k}.",
  "sw.m6try":"ప్రయత్నించండి: x (ఆకారపు సంఖ్య) పెంచండి. ప్రతి అడుగుకు అన్నే పుల్లలు కలుస్తాయి.",
  "sw.m7a.1o":"వస్తువులు {a}, ఒక్కోటి ధర {x}, {ab}% రాయితీతో (% అంటే \"100 లో\").",
  "sw.m7a.1t":"వస్తువులు {a}, ఒక్కోటి ధర {x}, అదనంగా {b}% పన్ను (% అంటే \"100 లో\").",
  "sw.m7a.No":"వస్తువులు {a}, ఒక్కోటి ధర {x}, {ab}% రాయితీతో (% అంటే \"100 లో\").",
  "sw.m7a.Nt":"వస్తువులు {a}, ఒక్కోటి ధర {x}, అదనంగా {b}% పన్ను (% అంటే \"100 లో\").",
  "sw.m7gO":"ధర {a} × {x}, తర్వాత {ab}% తీసివేయండి (% అంటే \"100 లో\").",
  "sw.m7gT":"ధర {a} × {x}, తర్వాత {ab}% కలపండి (% అంటే \"100 లో\").",
  "sw.m7rwO":"అర్థం చూడటానికి మళ్ళీ రాయండి: x − {f}x = {mul}x. {mul} అనే సంఖ్యతో గుణిస్తే ఒకే అడుగులో {ab}% తగ్గుతుంది.",
  "sw.m7rwT":"అర్థం చూడటానికి మళ్ళీ రాయండి: x + {f}x = {mul}x. {mul} అనే సంఖ్యతో గుణిస్తే ఒకే అడుగులో {ab}% కలుస్తుంది.",
  "sw.m7bO":"పన్నుకు ముందు: {a} × {x} = {base}. తీసివేసినది: {t}.",
  "sw.m7bT":"పన్నుకు ముందు: {a} × {x} = {base}. పన్ను: {t}.",
  "sw.m7tot":"మొత్తం: {mul} × {base} = <b>{v}</b>.",
  "sw.m7try":"ప్రయత్నించండి: పన్నును 0 చేయండి. మొత్తం ధరకు సమానం అవుతుంది."
 },
 ta:{
  "name":"இயற்கணிதக் கோவைகள்: உறுப்புகள், அடைப்புகள், பங்கீட்டுப் பண்பு",
  "fsub":"உறுப்புகள், கெழுக்கள், மாறிலிகள்; செயல்களின் வரிசை; இடமாற்றம், குழுவாக்கம்; a(x + b) = ax + ab; ஒத்த உறுப்புகள்; அமைப்புகளுக்கான கோவைகள்",
  "idea":"கோவை என்பது ஓர் எண்ணுக்கான செய்முறை. x போன்ற எழுத்து-எண் எந்த மதிப்பையும் குறிக்கலாம்; எண்கணித விதிகள் கோவையின் மதிப்பை மாற்றாமல் அதை வேறு வடிவில் எழுத உதவுகின்றன.",
  "p.x":"x-இன் மதிப்பு","p.a":"எண் a","p.b":"எண் b","p.m":"காட்சி",
  "ex.shop":"📓 கடை ரசீது (உறுப்புகள், மதிப்பு)","ex.canteen":"🥪 சிற்றுண்டிச்சாலை (அடைப்புகள்)","ex.cricket":"🏏 கிரிக்கெட் ஓட்டங்கள் (ஒப்பீடு)","ex.grocery":"🛒 மளிகைக் கணக்கு (இடமாற்றம், குழு)",
  "ex.garden":"🌷 தோட்டப் பரப்பு (பங்கீடு)","ex.fruit":"🍎 பழக்கடை (ஒத்த உறுப்புகள்)","ex.match":"🔥 தீக்குச்சி அமைப்பு","ex.tax":"🧾 வரியுடன் விலை (மீண்டும் எழுதுதல்)",
  "m0":"உறுப்புகளும் மதிப்பும்","m1":"அடைப்புகள், செயல்களின் வரிசை","m2":"கணக்கிடாமல் ஒப்பிடுதல்","m3":"இடமாற்றம், குழுவாக்கம்","m4":"பங்கீட்டுப் பண்பு","m5":"ஒத்த உறுப்புகள்","m6":"தீக்குச்சி அமைப்பு","m7":"பொருள் தெரிய மீண்டும் எழுதுதல்",
  "v.mode":"காட்சி","v.expr":"கோவை","v.coef":"x-இன் கெழு","v.const":"மாறிலி","v.val":"மதிப்பு","v.simp":"சுருக்கிய வடிவம்","v.rule":"விதி","v.sticks":"தீக்குச்சிகள்","v.base":"வரிக்கு முன் விலை","v.mul":"பெருக்கி","v.total":"மொத்தம்",
  "ev.t1":"{e}-இல் இரண்டு உறுப்புகள்: {ax} (கெழு {a}), மாறிலி {b}. x = {x} எனில்: {calc} = {v}.",
  "ev.t2":"எழுத்து-எண் எந்த எண்ணையும் குறிக்கும்; எனவே ஒரே கோவை எந்த எண்ணிக்கைக்கும் ரசீது தரும்: முழு அட்டவணைக்குப் பதில் ஒரு விதி.",
  "ev.t3":"கேளுங்கள்: x = 0 எனில் மதிப்பு என்ன? ({b}) ஒவ்வொரு கூடுதல் நோட்டும் எவ்வளவு சேர்க்கிறது? ({a})",
  "ev.t4":"கடை ரசீது: ஒவ்வொரு நோட்டுக்கும் {a}, பைக்கு {b} என்பதை ஒருமுறை {e} என எழுதுகிறோம்.",
  "or.t1":"{a} + {b} × {x} = {v1}, ஆனால் ({a} + {b}) × {x} = {v2}: அடைப்புகள் விடையை மாற்றுகின்றன.",
  "or.t2":"செயல்களின் வரிசை: முதலில் அடைப்புகள், பிறகு × ÷, பிறகு இடமிருந்து வலமாக + −.",
  "or.t3":"கேளுங்கள்: 30 − 4 × 5 இல் 130 கிடைக்க அடைப்புகள் எங்கே? ((30 − 4) × 5)",
  "or.t4":"சிற்றுண்டிச்சாலை: {x} நண்பர்கள் ஒவ்வொருவரும் பழச்சாறு ({a}), சாண்ட்விச் ({b}) வாங்குகிறார்கள்; ரசீது ({a} + {b}) × {x} = {v2}, {v1} அல்ல.",
  "cm.t1":"{x} + {b} = {x1} + {b1}: ஓர் உறுப்பு 1 கூடியது, மற்றொன்று 1 குறைந்தது; எனவே கூடுதல் அதே.",
  "cm.t2":"{a} × {x1} என்பது {a} × {x}-ஐவிடச் சரியாக {a} அதிகம்; {x} − {bb} என்பது {x} − {b}-ஐவிட 1 குறைவு: கணக்கிடத் தேவையில்லை.",
  "cm.t3":"கேளுங்கள்: 99 × 7, 100 × 7 − 7 இவற்றில் எது பெரியது? (இரண்டும் சமம்.)",
  "cm.t4":"கிரிக்கெட்: {x}, {b} ஓட்டங்கள் எடுத்த இருவரின் கூடுதல் {x1}, {b1} கூடுதலுக்குச் சமம்.",
  "sw.t1":"{a} + {x} = {x} + {a} = {s}, மேலும் {a} × {x} × {b} = ({a} × {b}) × {x} = {p}.",
  "sw.t2":"இடமாற்றம் (பரிமாற்றுப் பண்பு), குழுவாக்கம் (சேர்ப்புப் பண்பு) + × க்குப் பொருந்தும், − ÷ க்கு அல்ல: {a} − {b} = {d1} ஆனால் {b} − {a} = {d2}.",
  "sw.t3":"கேளுங்கள்: 25 × 37 × 4 ஐ விரைவாகக் கணக்கிடுவது எப்படி? (25 × 4 = 100, எனவே 3700.)",
  "sw.t4":"கடையில்: விலைகளை எந்த வரிசையிலும் கூட்டலாம்; முழு எண்கள் தருவனவற்றை முதலில் குழுவாக்குங்கள்.",
  "di.t1":"{fa} = {a} × x + {a} × {b} = {ex}. x = {x} எனில்: {a} × {xb} = {v}.",
  "di.t2":"பரப்பு மாதிரி: {a} அகலமும் (x + {b}) நீளமும் உள்ள செவ்வகம் {a} × x, {a} × {b} என இரண்டாகப் பிரிகிறது; பரப்புகள் கூடுகின்றன.",
  "di.t3":"கேளுங்கள்: {ex} ஐப் பெருக்கற்பலனாக எழுதுக. ({fa})",
  "di.t4":"மனக்கணக்கு இதையே பயன்படுத்துகிறது: 7 × 104 = 7 × 100 + 7 × 4 = 728.",
  "li.t1":"{e}: ஒத்த உறுப்புகளைச் சேர்த்தால் {r}.",
  "li.t2":"ஒத்த உறுப்புகளின் எழுத்துப் பகுதி ஒன்றே: x உறுப்புகள் x உறுப்புகளுடன், எண்கள் எண்களுடன் சேரும். {a}x, 2x ஒத்தவை; x, 3 அல்ல.",
  "li.t3":"பிரதியிட்டுச் சரிபாருங்கள்: x = {x} எனில் {e}, {r} இரண்டும் {v} தரும்.",
  "li.t4":"பழக்கடை: x ஆப்பிள்கள் கொண்ட பைகள் பைகளுடனும், தனி ஆப்பிள்கள் தனியானவற்றுடனும் சேரும், x உறுப்புகளும் எண்களும் போல.",
  "pa.t1":"முதல் வடிவத்திற்கு {s1} தீக்குச்சிகள், ஒவ்வொரு புதிய வடிவமும் {a} சேர்க்கிறது: {n} வடிவங்களுக்கு {e} = {v}.",
  "pa.t2":"எழுத்து n வடிவத்தின் வரிசை எண்ணைக் குறிக்கிறது; எனவே ஒரே கோவை {e} முழு அமைப்பையும் விவரிக்கிறது.",
  "pa.t3":"கேளுங்கள்: 100 தீக்குச்சிகளால் எத்தனை வடிவங்கள் செய்யலாம்? ({k})",
  "pa.t4":"வேலிக் கம்பங்கள், ரயில் தண்டவாளக் கட்டைகள், ஓடு வரிசைகள் 'தொடக்கம் + படி × n' விதியைப் பின்பற்றுகின்றன.",
  "re.t1":"{q} × {x} = {base}; {b} % வரியுடன்: {base} + {t} = {m} × {base} = {v}.",
  "re.t2":"x + 0.05x ஐ 1.05x என மீண்டும் எழுதினால் புதிய விலை பழையதின் 105 % என்பது உடனே தெரியும்.",
  "re.t3":"கேளுங்கள்: 20 % தள்ளுபடி, பிறகு 20 % வரி: விலை பழைய நிலைக்குத் திரும்புமா? (இல்லை: 0.8 × 1.2 = 0.96.)",
  "re.t4":"கடைகளும் வரி ரசீதுகளும் இதைப் பயன்படுத்துகின்றன: {m} ஆல் பெருக்கினால் ஒரே படியில் {b} % சேரும்.",
  "ev.q1":"பலகையில்: x = {x} எனில் {e}-இன் மதிப்பைக் காண்க.",
  "ev.q2":"{e}-இன் உறுப்புகள், x-இன் கெழு, மாறிலி ஆகியவற்றைக் கூறுக.","ev.s2":"உறுப்புகள் + அல்லது − ஆல் பிரிக்கப்படுகின்றன: {t1}, {t2}","ev.s2b":"x உடன் உள்ள எண் {a}; தனி எண் {b}",
  "ev.a2":"உறுப்புகள் {t1}, {t2}; கெழு {a}; மாறிலி {b}",
  "or.q1":"பலகையில்: {a} + {b} × {x}, ({a} + {b}) × {x} ஆகியவற்றைக் கணக்கிடுக.",
  "or.q2":"{s} ஐக் கணக்கிடுக.","or.s2":"+ − க்கு முன் ×; பிறகு இடமிருந்து வலம்",
  "cm.q1":"பலகையில்: கூட்டாமல் {l}, {r} ஐ ஒப்பிடுக.","cm.s1":"ஓர் எண் 1 அதிகம், மற்றொன்று 1 குறைவு","cm.eq":"இரண்டும் சமம்",
  "cm.q2":"பெருக்காமல்: {l}, {r} இவற்றில் எது பெரியது?","cm.s2":"{a} இன் இன்னொரு குழு","cm.a2":"{w} பெரியது, {a} அதிகம்",
  "sw.q1":"பலகையில்: {s} ஐ விரைவான முறையில் கணக்கிடுக.",
  "sw.q2":"{a} − {b} உம் {b} − {a} உம் ஒன்றா? {a} + {b} உம் {b} + {a} உம் ஒன்றா?","sw.a2":"கழித்தல்: இல்லை; கூட்டல்: ஆம்",
  "di.q1":"பலகையில்: {fa} ஐ விரித்து x = {x} கொண்டு சரிபார்க்கவும்.",
  "di.q2":"{e} ஐக் காரணிப்படுத்துக.","di.s2":"{a} இரண்டு உறுப்புகளையும் வகுக்கிறது",
  "li.q1":"பலகையில்: {e} ஐச் சுருக்கி x = {x} கொண்டு சரிபார்க்கவும்.","li.s1":"சரிபார்ப்பு: x = {x} இரு வழியிலும் {v}",
  "li.q2":"{e} ஐச் சுருக்குக.","li.s2":"y உறுப்புகளை ஒன்றாகவும் எண்களை ஒன்றாகவும் கூட்டுக",
  "pa.q1":"பலகையில்: விதி {e}. {n} வடிவங்களுக்கு எத்தனை தீக்குச்சிகள்?","pa.s1":"{s1} இல் தொடங்கி ஒவ்வொரு வடிவத்திற்கும் இன்னும் {a}","pa.a1":"{v} தீக்குச்சிகள்",
  "pa.q2":"முக்கோணங்களின் வரிசைக்கு 3, 5, 7, … தீக்குச்சிகள். {k} முக்கோணங்களுக்கு எத்தனை?","pa.s2":"1 இல் தொடங்கி ஒவ்வொரு முக்கோணத்திற்கும் 2: 2n + 1",
  "re.q1":"பலகையில்: ஒன்று {x} வீதம் {q} பொருள்கள், {b} % வரி. மொத்தத்தை ஒரே பெருக்கலாக எழுதுக.",
  "re.q2":"ஒரு கடை {d} % தள்ளுபடி தருகிறது. x − {d}/100 × x ஐ ஒரே உறுப்பாக எழுதி, {p} எனக் குறிக்கப்பட்ட பொருளின் விலையைக் காண்க.",
  "q3":"ஒரு டாக்சி தொடக்கத்தில் {f}, ஒவ்வொரு km க்கும் {r} வசூலிக்கிறது. x km க்கான கட்டணத்தை எழுதி {k} km க்குக் காண்க.","s3a":"கட்டணம் = {e}",
  "q4":"{e1}, {e2} சமானமானவையா? x = 1, x = 2 கொண்டு சோதிக்கவும்.","q4y":"ஆம்: எல்லா x க்கும் சமம்","q4n":"இல்லை: மதிப்புகள் வேறு",
  "c.term":"உறுப்பு","c.order":"அடைப்பு → × ÷ → + −","c.same":"+1, −1: அதே கூடுதல்","c.more":"{a} இன் இன்னொரு குழு","c.less":"இன்னும் 1 கழிப்பு","c.sticks":"{n} வடிவம்: {v} குச்சிகள்",
  "sw.m0a":"ஒவ்வொரு குறிப்பேட்டின் விலை {a}, கூடுதலாக ஒரு பைக்கு {b}. நீங்கள் x குறிப்பேடுகள் வாங்குகிறீர்கள்; இங்கே x = {x}.",
  "sw.m0g":"கோவை {e}, இங்கே x = {x}.",
  "sw.m0idea":"<b>கோவை</b> என்பது ஓர் எண்ணுக்கான செய்முறை. x போன்ற எழுத்து நாம் மாற்றக்கூடிய ஓர் எண்ணைக் குறிக்கிறது; \"3x\" என்றால் 3 × x.",
  "sw.m0terms":"{e} என்ற கோவையில் இரண்டு <b>உறுப்புகள்</b> உள்ளன (+ அல்லது − ஆல் இணைந்த பகுதிகள்): {t} (முன்னுள்ள எண் {a} <b>கெழு</b>), {b} (நிலையான எண், <b>மாறிலி</b>).",
  "sw.m0put":"x = {x} வையுங்கள்: {a} × {px}{sb} = <b>{v}</b>.",
  "sw.m0neg":"(கடையில் குறை எண்ணிக்கையில் குறிப்பேடுகளுக்குப் பொருள் இல்லை.)",
  "sw.m0try":"முயன்று பாருங்கள்: x-ஐ மாற்றுங்கள். ஒரே விதி எத்தனை குறிப்பேடுகளுக்கும் ரசீது தருகிறது.",
  "sw.m1a":"நண்பர்களின் எண்ணிக்கை {x}; ஒவ்வொருவரும் ஒரு பழச்சாறு ({a}), ஒரு சாண்ட்விச் ({b}) வாங்குகிறார்கள்.",
  "sw.m1g":"முதலாவது: {a} + {b} × {px}. இரண்டாவது: ({a} + {b}) × {px}. இவ்விரண்டையும் ஒப்பிடுங்கள்.",
  "sw.m1rule":"<b>செயல்களின் வரிசை</b>: முதலில் அடைப்புகள், பிறகு ×, ÷, பிறகு +, −.",
  "sw.m1no":"அடைப்புகள் இல்லாமல்: {a} + {pb} × {px} = <b>{v1}</b> (சாண்ட்விச் மட்டுமே பெருக்கப்படுகிறது).",
  "sw.m1with":"அடைப்புகளுடன்: ({a} + {pb}) × {px} = <b>{v2}</b>.",
  "sw.m1match":"இங்கே தற்செயலாக இரண்டும் சமம்.",
  "sw.m1need":"அடைப்புகள் விடையை மாற்றுகின்றன, எனவே ரசீதுக்கு அவை தேவை.",
  "sw.m1try":"முயன்று பாருங்கள்: நண்பர்களின் எண்ணிக்கையை மாற்றுங்கள். இரண்டு விடைகளுக்கும் இடையிலான இடைவெளி கூடுகிறது.",
  "sw.m2a":"இரண்டு மட்டையாளர்கள் எடுத்த ஓட்டங்கள் {x}, {b}. இன்னொரு ஜோடி எடுத்தவை {x1}, {b1}. மொத்தம் சமமா?",
  "sw.m2g":"கூட்டாமலேயே ஒப்பிடுங்கள்: முதலாவது {x} + {pb}, இரண்டாவது {x1} + {pb1}.",
  "sw.m2idea":"இரண்டு கோவைகள் எப்படி வேறுபடுகின்றன என்று பார்த்தே, எதையும் கூட்டாமல் அவற்றை அடிக்கடி <b>ஒப்பிடலாம்</b>.",
  "sw.m2eq":"ஓர் எண் 1 கூடியது, மற்றது 1 குறைந்தது, எனவே கூட்டுத்தொகைகள் <b>சமம்</b> (இரண்டும் {s}).",
  "sw.m2also":"மேலும்: {a} × {px1} என்பது {a} × {px} என்பதை விடச் சரியாக {a} அதிகம்: கூடுதலாக ஒரு {a} குழு.",
  "sw.m2try":"முயன்று பாருங்கள்: x-ஐ நகர்த்துங்கள். இரண்டு கூட்டுத்தொகைகளும் எப்போதும் சமமாகவே இருக்கும்.",
  "sw.m3a":"கடையில் நீங்கள் {a}, {x} போன்ற விலைகளைக் கூட்டுகிறீர்கள்.",
  "sw.m3g":"எண்கள் {a}, {x}, {b}.",
  "sw.m3idea":"+, × இல் வரிசையை <b>மாற்றலாம்</b>, எப்படியும் <b>குழுவாக்கலாம்</b>: விடை ஒன்றே.",
  "sw.m3calc":"{a} + {px} = {px} + {a} = <b>{s}</b>. {a} × {px} × {pb} = ({a} × {pb}) × {px} = <b>{p}</b>.",
  "sw.m3not":"ஆனால் − க்கு அல்ல: {a} − {pb} = {m1}, ஆனால் {pb} − {a} = {m2}.",
  "sw.m3try":"முயன்று பாருங்கள்: a × b = 100 ஆகும்படி b-ஐ வையுங்கள். அப்போது பெருக்கலை மனதில் செய்வது எளிது.",
  "sw.m4a":"ஒரு தோட்டப் பாத்தியின் அகலம் {a} m, நீளம் (x + {b}) m, இங்கே x = {x}.",
  "sw.m4g":"x = {x} கொண்டு {fa} என்பதை விரியுங்கள்.",
  "sw.m4idea":"<b>பங்கீட்டுப் பண்பு</b>: அடைப்புக்கு வெளியே உள்ள எண் உள்ளே உள்ள <b>ஒவ்வோர்</b> உறுப்பையும் பெருக்குகிறது. x போன்ற எழுத்து நாம் மாற்றக்கூடிய ஓர் எண்ணைக் குறிக்கிறது; \"3x\" என்றால் 3 × x.",
  "sw.m4exp":"{fa} = {a} × x + {a} × {pb} = <b>{ex}</b>.",
  "sw.m4chk":"x = {x} கொண்டு சரிபாருங்கள்: {a} × {pxb} = {v}, அதேபோல் {a} × {px} + {ab} = {v} கூட.",
  "sw.m4neg":"(0 அல்லது அதைவிடக் குறைவான நீளம் உண்மையான தோட்டம் அல்ல.)",
  "sw.m4try":"முயன்று பாருங்கள்: x-ஐ மாற்றுங்கள். இரண்டு வடிவங்களும் எப்போதும் அதே பரப்பைத் தருகின்றன.",
  "sw.m5a":"பழக் கடை: x ஆப்பிள்கள் உள்ள பைகளும் தனி ஆப்பிள்களும். கோவை: {e}.",
  "sw.m5g":"{e} என்பதைச் சுருக்குங்கள்.",
  "sw.m5idea":"<b>ஒத்த உறுப்புகளுக்கு</b> எழுத்துப் பகுதி ஒன்றே: x உறுப்புகள் x உறுப்புகளுடன், வெறும் எண்கள் வெறும் எண்களுடன் சேரும். x போன்ற எழுத்து நாம் மாற்றக்கூடிய ஓர் எண்ணைக் குறிக்கிறது; \"3x\" என்றால் 3 × x.",
  "sw.m5calc":"x உறுப்புகள்: {a}x + 2x = {a2}x. எண்கள்: {b} + 3 = {b3}. எனவே இது <b>{rs}</b> ஆகிறது.",
  "sw.m5chk":"x = {x} கொண்டு சரிபாருங்கள்: இரண்டு வடிவங்களும் {v} தருகின்றன.",
  "sw.m5try":"முயன்று பாருங்கள்: x-ஐ மாற்றுங்கள். நீண்ட வடிவமும் சுருக்க வடிவமும் எப்போதும் ஒத்துப்போகின்றன.",
  "sw.m6a":"வரிசையில் தீக்குச்சி வடிவங்கள்: முதல் வடிவத்துக்குக் குச்சிகள் {s1}, ஒவ்வொரு புதிய வடிவமும் {a} சேர்க்கிறது.",
  "sw.m6g":"தொடக்கம் {s0}, ஒவ்வொரு வடிவத்துக்கும் {a} சேர்க்கும் ஓர் அமைப்பு.",
  "sw.m6rule":"விதியை n கொண்டு எழுதுங்கள், n என்பது <b>வடிவ எண்</b>: தொடக்கம் + படி × n.",
  "sw.m6calc":"விதி: <b>{e}</b>. n = {n} எனில்: {a} × {n} + {s0} = <b>{v}</b> தீக்குச்சிகள்.",
  "sw.m6clip":"(வடிவ எண் 1 முதல் 40 வரை இருக்க வேண்டும், எனவே பலகை {n} எடுத்துக்கொள்கிறது.)",
  "sw.m6k1":"100 தீக்குச்சிகளால் நீங்கள் செய்யக்கூடிய வடிவங்கள்: {k}.",
  "sw.m6kN":"100 தீக்குச்சிகளால் நீங்கள் செய்யக்கூடிய வடிவங்கள்: {k}.",
  "sw.m6try":"முயன்று பாருங்கள்: x (வடிவ எண்) உயர்த்துங்கள். ஒவ்வொரு படிக்கும் அதே எண்ணிக்கை குச்சிகள் சேர்கின்றன.",
  "sw.m7a.1o":"பொருள்கள் {a}, ஒவ்வொன்றின் விலை {x}, {ab}% தள்ளுபடியுடன் (% என்றால் \"100 இல்\").",
  "sw.m7a.1t":"பொருள்கள் {a}, ஒவ்வொன்றின் விலை {x}, கூடுதலாக {b}% வரி (% என்றால் \"100 இல்\").",
  "sw.m7a.No":"பொருள்கள் {a}, ஒவ்வொன்றின் விலை {x}, {ab}% தள்ளுபடியுடன் (% என்றால் \"100 இல்\").",
  "sw.m7a.Nt":"பொருள்கள் {a}, ஒவ்வொன்றின் விலை {x}, கூடுதலாக {b}% வரி (% என்றால் \"100 இல்\").",
  "sw.m7gO":"விலை {a} × {x}, பிறகு {ab}% கழியுங்கள் (% என்றால் \"100 இல்\").",
  "sw.m7gT":"விலை {a} × {x}, பிறகு {ab}% கூட்டுங்கள் (% என்றால் \"100 இல்\").",
  "sw.m7rwO":"பொருளைப் பார்க்க மீண்டும் எழுதுங்கள்: x − {f}x = {mul}x. {mul} என்ற எண்ணால் பெருக்கினால் ஒரே படியில் {ab}% குறைகிறது.",
  "sw.m7rwT":"பொருளைப் பார்க்க மீண்டும் எழுதுங்கள்: x + {f}x = {mul}x. {mul} என்ற எண்ணால் பெருக்கினால் ஒரே படியில் {ab}% கூடுகிறது.",
  "sw.m7bO":"வரிக்கு முன்: {a} × {x} = {base}. கழித்தது: {t}.",
  "sw.m7bT":"வரிக்கு முன்: {a} × {x} = {base}. வரி: {t}.",
  "sw.m7tot":"மொத்தம்: {mul} × {base} = <b>{v}</b>.",
  "sw.m7try":"முயன்று பாருங்கள்: வரியை 0 ஆக்குங்கள். மொத்தம் விலைக்குச் சமமாகிறது."
 },
 kn:{
  "name":"ಬೀಜೋಕ್ತಿಗಳು: ಪದಗಳು, ಆವರಣಗಳು ಮತ್ತು ವಿಭಾಜಕ ನಿಯಮ",
  "fsub":"ಪದಗಳು, ಸಹಗುಣಕಗಳು, ಸ್ಥಿರಾಂಕಗಳು; ಕ್ರಿಯೆಗಳ ಕ್ರಮ; ಸ್ಥಾನಬದಲಾವಣೆ, ಗುಂಪುಗೂಡಿಸುವಿಕೆ; a(x + b) = ax + ab; ಸಜಾತೀಯ ಪದಗಳು; ಮಾದರಿಗಳ ಬೀಜೋಕ್ತಿಗಳು",
  "idea":"ಬೀಜೋಕ್ತಿ ಒಂದು ಸಂಖ್ಯೆಯ ಪಾಕವಿಧಾನ. x ನಂತಹ ಅಕ್ಷರ-ಸಂಖ್ಯೆ ಯಾವುದೇ ಬೆಲೆಯನ್ನು ಸೂಚಿಸಬಹುದು; ಅಂಕಗಣಿತದ ನಿಯಮಗಳು ಬೆಲೆ ಬದಲಾಗದಂತೆ ಬೀಜೋಕ್ತಿಯನ್ನು ಬೇರೆ ರೂಪದಲ್ಲಿ ಬರೆಯಲು ಬಿಡುತ್ತವೆ.",
  "p.x":"x ನ ಬೆಲೆ","p.a":"ಸಂಖ್ಯೆ a","p.b":"ಸಂಖ್ಯೆ b","p.m":"ನೋಟ",
  "ex.shop":"📓 ಅಂಗಡಿ ಬಿಲ್ (ಪದಗಳು, ಬೆಲೆ)","ex.canteen":"🥪 ಕ್ಯಾಂಟೀನ್ ಆರ್ಡರ್ (ಆವರಣಗಳು)","ex.cricket":"🏏 ಕ್ರಿಕೆಟ್ ರನ್‌ಗಳು (ಹೋಲಿಕೆ)","ex.grocery":"🛒 ದಿನಸಿ ಲೆಕ್ಕ (ಸ್ಥಾನಬದಲಾವಣೆ, ಗುಂಪು)",
  "ex.garden":"🌷 ತೋಟದ ವಿಸ್ತೀರ್ಣ (ವಿಭಾಜಕ)","ex.fruit":"🍎 ಹಣ್ಣಿನ ಅಂಗಡಿ (ಸಜಾತೀಯ ಪದಗಳು)","ex.match":"🔥 ಬೆಂಕಿಕಡ್ಡಿ ಮಾದರಿ","ex.tax":"🧾 ತೆರಿಗೆಯೊಂದಿಗೆ ಬೆಲೆ (ಮರುಬರೆಯುವಿಕೆ)",
  "m0":"ಪದಗಳು ಮತ್ತು ಬೆಲೆ","m1":"ಆವರಣಗಳು, ಕ್ರಿಯೆಗಳ ಕ್ರಮ","m2":"ಲೆಕ್ಕಿಸದೆ ಹೋಲಿಕೆ","m3":"ಸ್ಥಾನಬದಲಾವಣೆ, ಗುಂಪು","m4":"ವಿಭಾಜಕ ನಿಯಮ","m5":"ಸಜಾತೀಯ ಪದಗಳು","m6":"ಬೆಂಕಿಕಡ್ಡಿ ಮಾದರಿ","m7":"ಅರ್ಥ ಕಾಣಲು ಮರುಬರೆಯುವಿಕೆ",
  "v.mode":"ನೋಟ","v.expr":"ಬೀಜೋಕ್ತಿ","v.coef":"x ನ ಸಹಗುಣಕ","v.const":"ಸ್ಥಿರಾಂಕ","v.val":"ಬೆಲೆ","v.simp":"ಸರಳ ರೂಪ","v.rule":"ನಿಯಮ","v.sticks":"ಬೆಂಕಿಕಡ್ಡಿಗಳು","v.base":"ತೆರಿಗೆಗೆ ಮೊದಲ ಬೆಲೆ","v.mul":"ಗುಣಕ","v.total":"ಒಟ್ಟು",
  "ev.t1":"{e} ಯಲ್ಲಿ ಎರಡು ಪದಗಳು: {ax} (ಸಹಗುಣಕ {a}) ಮತ್ತು ಸ್ಥಿರಾಂಕ {b}. x = {x} ಆದಾಗ: {calc} = {v}.",
  "ev.t2":"ಅಕ್ಷರ-ಸಂಖ್ಯೆ ಯಾವುದೇ ಸಂಖ್ಯೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಒಂದೇ ಬೀಜೋಕ್ತಿ ಯಾವ ಎಣಿಕೆಗೂ ಬಿಲ್ ಕೊಡುತ್ತದೆ: ಇಡೀ ಕೋಷ್ಟಕದ ಬದಲು ಒಂದು ನಿಯಮ.",
  "ev.t3":"ಕೇಳಿ: x = 0 ಆದಾಗ ಬೆಲೆ ಎಷ್ಟು? ({b}) ಪ್ರತಿ ಹೆಚ್ಚುವರಿ ಪುಸ್ತಕ ಎಷ್ಟು ಸೇರಿಸುತ್ತದೆ? ({a})",
  "ev.t4":"ಅಂಗಡಿ ಬಿಲ್: ಪ್ರತಿ ಪುಸ್ತಕಕ್ಕೆ {a} ಮತ್ತು ಚೀಲಕ್ಕೆ {b} ಅನ್ನು ಒಮ್ಮೆಲೆ {e} ಎಂದು ಬರೆಯುತ್ತೇವೆ.",
  "or.t1":"{a} + {b} × {x} = {v1}, ಆದರೆ ({a} + {b}) × {x} = {v2}: ಆವರಣಗಳು ಉತ್ತರವನ್ನು ಬದಲಿಸುತ್ತವೆ.",
  "or.t2":"ಕ್ರಿಯೆಗಳ ಕ್ರಮ: ಮೊದಲು ಆವರಣಗಳು, ನಂತರ × ÷, ನಂತರ ಎಡದಿಂದ ಬಲಕ್ಕೆ + −.",
  "or.t3":"ಕೇಳಿ: 30 − 4 × 5 ರಲ್ಲಿ 130 ಸಿಗಲು ಆವರಣಗಳು ಎಲ್ಲಿ? ((30 − 4) × 5)",
  "or.t4":"ಕ್ಯಾಂಟೀನ್: {x} ಗೆಳೆಯರು ತಲಾ ಒಂದು ಜ್ಯೂಸ್ ({a}) ಮತ್ತು ಸ್ಯಾಂಡ್‌ವಿಚ್ ({b}) ಕೊಳ್ಳುತ್ತಾರೆ; ಬಿಲ್ ({a} + {b}) × {x} = {v2}, {v1} ಅಲ್ಲ.",
  "cm.t1":"{x} + {b} = {x1} + {b1}: ಒಂದು ಪದ 1 ಹೆಚ್ಚಾಯಿತು, ಇನ್ನೊಂದು 1 ಕಡಿಮೆಯಾಯಿತು, ಆದ್ದರಿಂದ ಮೊತ್ತ ಅದೇ.",
  "cm.t2":"{a} × {x1}, {a} × {x} ಗಿಂತ ಸರಿಯಾಗಿ {a} ಹೆಚ್ಚು; {x} − {bb}, {x} − {b} ಗಿಂತ 1 ಕಡಿಮೆ: ಲೆಕ್ಕ ಮಾಡುವ ಅಗತ್ಯವಿಲ್ಲ.",
  "cm.t3":"ಕೇಳಿ: 99 × 7 ಮತ್ತು 100 × 7 − 7 ರಲ್ಲಿ ಯಾವುದು ದೊಡ್ಡದು? (ಎರಡೂ ಸಮ.)",
  "cm.t4":"ಕ್ರಿಕೆಟ್: {x} ಮತ್ತು {b} ರನ್ ಗಳಿಸಿದ ಇಬ್ಬರ ಮೊತ್ತ {x1} ಮತ್ತು {b1} ರ ಮೊತ್ತಕ್ಕೆ ಸಮ.",
  "sw.t1":"{a} + {x} = {x} + {a} = {s}, ಮತ್ತು {a} × {x} × {b} = ({a} × {b}) × {x} = {p}.",
  "sw.t2":"ಸ್ಥಾನಬದಲಾವಣೆ (ಪರಿವರ್ತನೀಯ) ಮತ್ತು ಗುಂಪುಗೂಡಿಸುವಿಕೆ (ಸಹವರ್ತನೀಯ) + × ಗೆ ಸರಿ, − ÷ ಗೆ ಅಲ್ಲ: {a} − {b} = {d1} ಆದರೆ {b} − {a} = {d2}.",
  "sw.t3":"ಕೇಳಿ: 25 × 37 × 4 ಅನ್ನು ವೇಗವಾಗಿ ಹೇಗೆ ಲೆಕ್ಕಿಸುವುದು? (25 × 4 = 100, ಆದ್ದರಿಂದ 3700.)",
  "sw.t4":"ಖರೀದಿ: ಬೆಲೆಗಳನ್ನು ಯಾವುದೇ ಕ್ರಮದಲ್ಲಿ ಕೂಡಿಸಿ, ಪೂರ್ಣ ಸಂಖ್ಯೆ ಕೊಡುವವನ್ನು ಮೊದಲು ಗುಂಪು ಮಾಡಿ.",
  "di.t1":"{fa} = {a} × x + {a} × {b} = {ex}. x = {x} ಆದಾಗ: {a} × {xb} = {v}.",
  "di.t2":"ವಿಸ್ತೀರ್ಣ ಮಾದರಿ: {a} ಅಗಲ, (x + {b}) ಉದ್ದದ ಆಯತ {a} × x ಮತ್ತು {a} × {b} ಎಂಬ ಎರಡು ಆಯತಗಳಾಗುತ್ತದೆ; ಅವುಗಳ ವಿಸ್ತೀರ್ಣಗಳು ಕೂಡುತ್ತವೆ.",
  "di.t3":"ಕೇಳಿ: {ex} ಅನ್ನು ಗುಣಲಬ್ಧವಾಗಿ ಬರೆಯಿರಿ. ({fa})",
  "di.t4":"ಮಾನಸಿಕ ಗಣಿತ ಇದನ್ನೇ ಬಳಸುತ್ತದೆ: 7 × 104 = 7 × 100 + 7 × 4 = 728.",
  "li.t1":"{e}: ಸಜಾತೀಯ ಪದಗಳನ್ನು ಸೇರಿಸಿದರೆ {r}.",
  "li.t2":"ಸಜಾತೀಯ ಪದಗಳ ಅಕ್ಷರ ಭಾಗ ಒಂದೇ: x ಪದಗಳು x ಪದಗಳೊಂದಿಗೆ, ಸಂಖ್ಯೆಗಳು ಸಂಖ್ಯೆಗಳೊಂದಿಗೆ ಕೂಡುತ್ತವೆ. {a}x ಮತ್ತು 2x ಸಜಾತೀಯ; x ಮತ್ತು 3 ಅಲ್ಲ.",
  "li.t3":"ಆದೇಶಿಸಿ ಪರಿಶೀಲಿಸಿ: x = {x} ಆದಾಗ {e} ಮತ್ತು {r} ಎರಡೂ {v} ಕೊಡುತ್ತವೆ.",
  "li.t4":"ಹಣ್ಣಿನ ಅಂಗಡಿ: x ಸೇಬುಗಳ ಚೀಲಗಳು ಚೀಲಗಳೊಂದಿಗೆ, ಬಿಡಿ ಸೇಬುಗಳು ಬಿಡಿಯವುಗಳೊಂದಿಗೆ ಸೇರುತ್ತವೆ, x ಪದಗಳು ಮತ್ತು ಸಂಖ್ಯೆಗಳಂತೆ.",
  "pa.t1":"ಮೊದಲ ಆಕೃತಿಗೆ {s1} ಬೆಂಕಿಕಡ್ಡಿಗಳು, ಪ್ರತಿ ಹೊಸ ಆಕೃತಿ {a} ಸೇರಿಸುತ್ತದೆ: {n} ಆಕೃತಿಗಳಿಗೆ {e} = {v}.",
  "pa.t2":"ಅಕ್ಷರ n ಆಕೃತಿಯ ಕ್ರಮಸಂಖ್ಯೆ, ಆದ್ದರಿಂದ ಒಂದೇ ಬೀಜೋಕ್ತಿ {e} ಇಡೀ ಮಾದರಿಯನ್ನು ವಿವರಿಸುತ್ತದೆ.",
  "pa.t3":"ಕೇಳಿ: 100 ಬೆಂಕಿಕಡ್ಡಿಗಳಿಂದ ಎಷ್ಟು ಆಕೃತಿ ಮಾಡಬಹುದು? ({k})",
  "pa.t4":"ಬೇಲಿ ಕಂಬಗಳು, ರೈಲು ಸ್ಲೀಪರ್‌ಗಳು, ಹಾಸುಗಲ್ಲಿನ ಸಾಲುಗಳು 'ಆರಂಭ + ಹೆಜ್ಜೆ × n' ನಿಯಮ ಪಾಲಿಸುತ್ತವೆ.",
  "re.t1":"{q} × {x} = {base}; {b} % ತೆರಿಗೆಯೊಂದಿಗೆ: {base} + {t} = {m} × {base} = {v}.",
  "re.t2":"x + 0.05x ಅನ್ನು 1.05x ಎಂದು ಮರುಬರೆದರೆ ಹೊಸ ಬೆಲೆ ಹಳೆಯದರ 105 % ಎಂದು ತಕ್ಷಣ ತಿಳಿಯುತ್ತದೆ.",
  "re.t3":"ಕೇಳಿ: 20 % ರಿಯಾಯಿತಿ ನಂತರ 20 % ತೆರಿಗೆ: ಬೆಲೆ ಮೊದಲಿನಷ್ಟೇ ಆಗುತ್ತದೆಯೇ? (ಇಲ್ಲ: 0.8 × 1.2 = 0.96.)",
  "re.t4":"ಅಂಗಡಿಗಳು ಮತ್ತು ತೆರಿಗೆ ಬಿಲ್‌ಗಳು ಇದನ್ನೇ ಬಳಸುತ್ತವೆ: {m} ಇಂದ ಗುಣಿಸಿದರೆ ಒಂದೇ ಹೆಜ್ಜೆಯಲ್ಲಿ {b} % ಸೇರುತ್ತದೆ.",
  "ev.q1":"ಫಲಕದಲ್ಲಿ: x = {x} ಆದಾಗ {e} ಯ ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "ev.q2":"{e} ಯ ಪದಗಳು, x ನ ಸಹಗುಣಕ ಮತ್ತು ಸ್ಥಿರಾಂಕ ತಿಳಿಸಿ.","ev.s2":"ಪದಗಳನ್ನು + ಅಥವಾ − ಬೇರ್ಪಡಿಸುತ್ತವೆ: {t1} ಮತ್ತು {t2}","ev.s2b":"x ಜೊತೆಗಿನ ಸಂಖ್ಯೆ {a}; ಒಂಟಿ ಸಂಖ್ಯೆ {b}",
  "ev.a2":"ಪದಗಳು {t1}, {t2}; ಸಹಗುಣಕ {a}; ಸ್ಥಿರಾಂಕ {b}",
  "or.q1":"ಫಲಕದಲ್ಲಿ: {a} + {b} × {x} ಮತ್ತು ({a} + {b}) × {x} ಲೆಕ್ಕಿಸಿ.",
  "or.q2":"{s} ಲೆಕ್ಕಿಸಿ.","or.s2":"+ − ಗಿಂತ ಮೊದಲು ×; ನಂತರ ಎಡದಿಂದ ಬಲಕ್ಕೆ",
  "cm.q1":"ಫಲಕದಲ್ಲಿ: ಕೂಡಿಸದೆ {l} ಮತ್ತು {r} ಹೋಲಿಸಿ.","cm.s1":"ಒಂದು ಸಂಖ್ಯೆ 1 ಹೆಚ್ಚು, ಇನ್ನೊಂದು 1 ಕಡಿಮೆ","cm.eq":"ಎರಡೂ ಸಮ",
  "cm.q2":"ಗುಣಿಸದೆ ಹೇಳಿ: {l} ಮತ್ತು {r} ರಲ್ಲಿ ಯಾವುದು ದೊಡ್ಡದು?","cm.s2":"{a} ಯ ಇನ್ನೊಂದು ಗುಂಪು","cm.a2":"{w} ದೊಡ್ಡದು, {a} ಹೆಚ್ಚು",
  "sw.q1":"ಫಲಕದಲ್ಲಿ: {s} ಅನ್ನು ವೇಗದ ವಿಧಾನದಲ್ಲಿ ಲೆಕ್ಕಿಸಿ.",
  "sw.q2":"{a} − {b} ಮತ್ತು {b} − {a} ಒಂದೇ ಆಗಿವೆಯೇ? {a} + {b} ಮತ್ತು {b} + {a} ಒಂದೇ ಆಗಿವೆಯೇ?","sw.a2":"ವ್ಯವಕಲನ: ಇಲ್ಲ; ಸಂಕಲನ: ಹೌದು",
  "di.q1":"ಫಲಕದಲ್ಲಿ: {fa} ಅನ್ನು ವಿಸ್ತರಿಸಿ x = {x} ಇಂದ ಪರಿಶೀಲಿಸಿ.",
  "di.q2":"{e} ಯ ಅಪವರ್ತನ ಮಾಡಿ.","di.s2":"{a} ಎರಡೂ ಪದಗಳನ್ನು ಭಾಗಿಸುತ್ತದೆ",
  "li.q1":"ಫಲಕದಲ್ಲಿ: {e} ಅನ್ನು ಸರಳಗೊಳಿಸಿ x = {x} ಇಂದ ಪರಿಶೀಲಿಸಿ.","li.s1":"ಪರಿಶೀಲನೆ: x = {x} ಆದಾಗ ಎರಡೂ ರೀತಿ {v}",
  "li.q2":"{e} ಅನ್ನು ಸರಳಗೊಳಿಸಿ.","li.s2":"y ಪದಗಳನ್ನು ಒಟ್ಟಿಗೆ, ಸಂಖ್ಯೆಗಳನ್ನು ಒಟ್ಟಿಗೆ ಕೂಡಿಸಿ",
  "pa.q1":"ಫಲಕದಲ್ಲಿ: ನಿಯಮ {e}. {n} ಆಕೃತಿಗಳಿಗೆ ಎಷ್ಟು ಬೆಂಕಿಕಡ್ಡಿಗಳು?","pa.s1":"{s1} ಇಂದ ಆರಂಭ, ಪ್ರತಿ ಆಕೃತಿಗೆ ಇನ್ನೂ {a}","pa.a1":"{v} ಬೆಂಕಿಕಡ್ಡಿಗಳು",
  "pa.q2":"ತ್ರಿಭುಜಗಳ ಸಾಲಿಗೆ 3, 5, 7, … ಬೆಂಕಿಕಡ್ಡಿಗಳು. {k} ತ್ರಿಭುಜಗಳಿಗೆ ಎಷ್ಟು?","pa.s2":"1 ಇಂದ ಆರಂಭ, ಪ್ರತಿ ತ್ರಿಭುಜಕ್ಕೆ 2: 2n + 1",
  "re.q1":"ಫಲಕದಲ್ಲಿ: ತಲಾ {x} ರಂತೆ {q} ವಸ್ತುಗಳು, {b} % ತೆರಿಗೆ. ಒಟ್ಟನ್ನು ಒಂದೇ ಗುಣಾಕಾರವಾಗಿ ಬರೆಯಿರಿ.",
  "re.q2":"ಒಂದು ಅಂಗಡಿ {d} % ರಿಯಾಯಿತಿ ಕೊಡುತ್ತದೆ. x − {d}/100 × x ಅನ್ನು ಒಂದೇ ಪದವಾಗಿ ಬರೆದು {p} ಬೆಲೆ ಗುರುತಿಸಿದ ವಸ್ತುವಿನ ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಟ್ಯಾಕ್ಸಿ ಆರಂಭಕ್ಕೆ {f} ಮತ್ತು ಪ್ರತಿ km ಗೆ {r} ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ. x km ಗೆ ಶುಲ್ಕ ಬರೆದು {k} km ಗೆ ಕಂಡುಹಿಡಿಯಿರಿ.","s3a":"ಶುಲ್ಕ = {e}",
  "q4":"{e1} ಮತ್ತು {e2} ಸಮಾನವೇ? x = 1 ಮತ್ತು x = 2 ಇಂದ ಪರೀಕ್ಷಿಸಿ.","q4y":"ಹೌದು: ಪ್ರತಿ x ಗೂ ಸಮ","q4n":"ಇಲ್ಲ: ಬೆಲೆಗಳು ಬೇರೆ",
  "c.term":"ಪದ","c.order":"ಆವರಣ → × ÷ → + −","c.same":"+1, −1: ಅದೇ ಮೊತ್ತ","c.more":"{a} ಯ ಇನ್ನೊಂದು ಗುಂಪು","c.less":"ಇನ್ನೂ 1 ಕಳೆಯುವಿಕೆ","c.sticks":"{n} ಆಕೃತಿ: {v} ಕಡ್ಡಿಗಳು",
  "sw.m0a":"ಪ್ರತಿ ನೋಟ್‌ಬುಕ್ ಬೆಲೆ {a}, ಜೊತೆಗೆ ಒಂದು ಚೀಲಕ್ಕೆ {b}. ನೀವು x ನೋಟ್‌ಬುಕ್‌ಗಳನ್ನು ಕೊಳ್ಳುತ್ತೀರಿ; ಇಲ್ಲಿ x = {x}.",
  "sw.m0g":"ಬೀಜೋಕ್ತಿ {e}, ಇಲ್ಲಿ x = {x}.",
  "sw.m0idea":"<b>ಬೀಜೋಕ್ತಿ</b> ಒಂದು ಸಂಖ್ಯೆಯ ಪಾಕವಿಧಾನ. x ನಂತಹ ಅಕ್ಷರ ನಾವು ಬದಲಿಸಬಹುದಾದ ಸಂಖ್ಯೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ; \"3x\" ಎಂದರೆ 3 × x.",
  "sw.m0terms":"{e} ಎಂಬುದರಲ್ಲಿ ಎರಡು <b>ಪದಗಳು</b> ಇವೆ (+ ಅಥವಾ − ಇಂದ ಸೇರಿದ ಭಾಗಗಳು): {t} (ಮುಂದಿನ ಸಂಖ್ಯೆ {a} <b>ಸಹಗುಣಕ</b>) ಮತ್ತು {b} (ಸ್ಥಿರ ಸಂಖ್ಯೆ, <b>ಸ್ಥಿರಾಂಕ</b>).",
  "sw.m0put":"x = {x} ಇಡಿ: {a} × {px}{sb} = <b>{v}</b>.",
  "sw.m0neg":"(ಅಂಗಡಿಯಲ್ಲಿ ಋಣ ಸಂಖ್ಯೆಯ ನೋಟ್‌ಬುಕ್‌ಗಳಿಗೆ ಅರ್ಥವಿಲ್ಲ.)",
  "sw.m0try":"ಪ್ರಯತ್ನಿಸಿ: x ಬದಲಿಸಿ. ಒಂದೇ ನಿಯಮ ಎಷ್ಟೇ ನೋಟ್‌ಬುಕ್‌ಗಳಿಗೂ ಬಿಲ್ ಕೊಡುತ್ತದೆ.",
  "sw.m1a":"ಸ್ನೇಹಿತರ ಸಂಖ್ಯೆ {x}; ಪ್ರತಿಯೊಬ್ಬರೂ ಒಂದು ಜ್ಯೂಸ್ ({a}) ಮತ್ತು ಒಂದು ಸ್ಯಾಂಡ್‌ವಿಚ್ ({b}) ಕೊಳ್ಳುತ್ತಾರೆ.",
  "sw.m1g":"ಮೊದಲನೆಯದು: {a} + {b} × {px}. ಎರಡನೆಯದು: ({a} + {b}) × {px}. ಇವೆರಡನ್ನೂ ಹೋಲಿಸಿ.",
  "sw.m1rule":"<b>ಕ್ರಿಯೆಗಳ ಕ್ರಮ</b>: ಮೊದಲು ಆವರಣಗಳು, ನಂತರ × ಮತ್ತು ÷, ನಂತರ + ಮತ್ತು −.",
  "sw.m1no":"ಆವರಣಗಳಿಲ್ಲದೆ: {a} + {pb} × {px} = <b>{v1}</b> (ಸ್ಯಾಂಡ್‌ವಿಚ್ ಮಾತ್ರ ಗುಣಿಸಲ್ಪಡುತ್ತದೆ).",
  "sw.m1with":"ಆವರಣಗಳೊಂದಿಗೆ: ({a} + {pb}) × {px} = <b>{v2}</b>.",
  "sw.m1match":"ಇಲ್ಲಿ ಆಕಸ್ಮಿಕವಾಗಿ ಎರಡೂ ಸಮ.",
  "sw.m1need":"ಆವರಣಗಳು ಉತ್ತರವನ್ನು ಬದಲಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಬಿಲ್‌ಗೆ ಅವು ಬೇಕು.",
  "sw.m1try":"ಪ್ರಯತ್ನಿಸಿ: ಸ್ನೇಹಿತರ ಸಂಖ್ಯೆ ಬದಲಿಸಿ. ಎರಡು ಉತ್ತರಗಳ ನಡುವಿನ ಅಂತರ ಹೆಚ್ಚುತ್ತದೆ.",
  "sw.m2a":"ಇಬ್ಬರು ಬ್ಯಾಟರ್‌ಗಳು ಗಳಿಸಿದ ರನ್‌ಗಳು {x} ಮತ್ತು {b}. ಇನ್ನೊಂದು ಜೋಡಿ ಗಳಿಸಿದ್ದು {x1} ಮತ್ತು {b1}. ಒಟ್ಟು ಸಮವೇ?",
  "sw.m2g":"ಕೂಡಿಸದೆ ಹೋಲಿಸಿ: ಮೊದಲನೆಯದು {x} + {pb}, ಎರಡನೆಯದು {x1} + {pb1}.",
  "sw.m2idea":"ಎರಡು ಬೀಜೋಕ್ತಿಗಳು ಹೇಗೆ ಬೇರೆಯಾಗಿವೆ ಎಂದು ನೋಡಿಯೇ, ಏನನ್ನೂ ಕೂಡಿಸದೆ ಅವನ್ನು ಹಲವು ಬಾರಿ <b>ಹೋಲಿಸಬಹುದು</b>.",
  "sw.m2eq":"ಒಂದು ಸಂಖ್ಯೆ 1 ಏರಿತು, ಇನ್ನೊಂದು 1 ಇಳಿಯಿತು, ಆದ್ದರಿಂದ ಮೊತ್ತಗಳು <b>ಸಮ</b> (ಎರಡೂ {s}).",
  "sw.m2also":"ಹಾಗೆಯೇ: {a} × {px1} ಎಂಬುದು {a} × {px} ಎಂಬುದಕ್ಕಿಂತ ನಿಖರವಾಗಿ {a} ಹೆಚ್ಚು: ಒಂದು ಹೆಚ್ಚುವರಿ ಗುಂಪು (ಗುಂಪಿನ ಗಾತ್ರ {a}).",
  "sw.m2try":"ಪ್ರಯತ್ನಿಸಿ: x ಸರಿಸಿ. ಎರಡು ಮೊತ್ತಗಳೂ ಯಾವಾಗಲೂ ಸಮವಾಗಿಯೇ ಇರುತ್ತವೆ.",
  "sw.m3a":"ಅಂಗಡಿಯಲ್ಲಿ ನೀವು {a}, {x} ಮುಂತಾದ ಬೆಲೆಗಳನ್ನು ಕೂಡಿಸುತ್ತೀರಿ.",
  "sw.m3g":"ಸಂಖ್ಯೆಗಳು {a}, {x} ಮತ್ತು {b}.",
  "sw.m3idea":"+ ಮತ್ತು × ನಲ್ಲಿ ಕ್ರಮವನ್ನು <b>ಬದಲಿಸಬಹುದು</b>, ಹೇಗಾದರೂ <b>ಗುಂಪು</b> ಮಾಡಬಹುದು: ಉತ್ತರ ಅದೇ.",
  "sw.m3calc":"{a} + {px} = {px} + {a} = <b>{s}</b>. {a} × {px} × {pb} = ({a} × {pb}) × {px} = <b>{p}</b>.",
  "sw.m3not":"ಆದರೆ − ಗೆ ಅಲ್ಲ: {a} − {pb} = {m1}, ಆದರೆ {pb} − {a} = {m2}.",
  "sw.m3try":"ಪ್ರಯತ್ನಿಸಿ: a × b = 100 ಆಗುವಂತೆ b ಇಡಿ. ಆಗ ಗುಣಲಬ್ಧವನ್ನು ಮನಸ್ಸಿನಲ್ಲಿ ಮಾಡುವುದು ಸುಲಭ.",
  "sw.m4a":"ಒಂದು ತೋಟದ ಮಡಿಯ ಅಗಲ {a} m, ಉದ್ದ (x + {b}) m, ಇಲ್ಲಿ x = {x}.",
  "sw.m4g":"{fa} ಎಂಬ ಬೀಜೋಕ್ತಿಯನ್ನು ವಿಸ್ತರಿಸಿ; x = {x}.",
  "sw.m4idea":"<b>ವಿಭಾಜಕ ನಿಯಮ</b>: ಆವರಣದ ಹೊರಗಿನ ಸಂಖ್ಯೆ ಒಳಗಿನ <b>ಪ್ರತಿ</b> ಪದವನ್ನೂ ಗುಣಿಸುತ್ತದೆ. x ನಂತಹ ಅಕ್ಷರ ನಾವು ಬದಲಿಸಬಹುದಾದ ಸಂಖ್ಯೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ; \"3x\" ಎಂದರೆ 3 × x.",
  "sw.m4exp":"{fa} = {a} × x + {a} × {pb} = <b>{ex}</b>.",
  "sw.m4chk":"x = {x} ಬಳಸಿ ಪರಿಶೀಲಿಸಿ: {a} × {pxb} = {v}, ಹಾಗೆಯೇ {a} × {px} + {ab} = {v} ಕೂಡ.",
  "sw.m4neg":"(0 ಅಥವಾ ಅದಕ್ಕಿಂತ ಕಡಿಮೆ ಉದ್ದ ನಿಜವಾದ ತೋಟವಲ್ಲ.)",
  "sw.m4try":"ಪ್ರಯತ್ನಿಸಿ: x ಬದಲಿಸಿ. ಎರಡೂ ರೂಪಗಳು ಯಾವಾಗಲೂ ಅದೇ ವಿಸ್ತೀರ್ಣ ಕೊಡುತ್ತವೆ.",
  "sw.m5a":"ಹಣ್ಣಿನ ಅಂಗಡಿ: x ಸೇಬುಗಳ ಚೀಲಗಳು ಮತ್ತು ಬಿಡಿ ಸೇಬುಗಳು. ಬೀಜೋಕ್ತಿ: {e}.",
  "sw.m5g":"{e} ಎಂಬ ಬೀಜೋಕ್ತಿಯನ್ನು ಸರಳಗೊಳಿಸಿ.",
  "sw.m5idea":"<b>ಸಜಾತೀಯ ಪದಗಳಿಗೆ</b> ಅಕ್ಷರದ ಭಾಗ ಒಂದೇ: x ಪದಗಳು x ಪದಗಳೊಂದಿಗೆ, ಸಾಮಾನ್ಯ ಸಂಖ್ಯೆಗಳು ಸಾಮಾನ್ಯ ಸಂಖ್ಯೆಗಳೊಂದಿಗೆ ಸೇರುತ್ತವೆ. x ನಂತಹ ಅಕ್ಷರ ನಾವು ಬದಲಿಸಬಹುದಾದ ಸಂಖ್ಯೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ; \"3x\" ಎಂದರೆ 3 × x.",
  "sw.m5calc":"x ಪದಗಳು: {a}x + 2x = {a2}x. ಸಂಖ್ಯೆಗಳು: {b} + 3 = {b3}. ಆದ್ದರಿಂದ ಇದು <b>{rs}</b> ಆಗುತ್ತದೆ.",
  "sw.m5chk":"x = {x} ಬಳಸಿ ಪರಿಶೀಲಿಸಿ: ಎರಡೂ ರೂಪಗಳು {v} ಕೊಡುತ್ತವೆ.",
  "sw.m5try":"ಪ್ರಯತ್ನಿಸಿ: x ಬದಲಿಸಿ. ಉದ್ದದ ರೂಪ ಮತ್ತು ಚಿಕ್ಕ ರೂಪ ಯಾವಾಗಲೂ ಒಂದೇ ಉತ್ತರ ಕೊಡುತ್ತವೆ.",
  "sw.m6a":"ಸಾಲಿನಲ್ಲಿ ಬೆಂಕಿಕಡ್ಡಿ ಆಕೃತಿಗಳು: ಮೊದಲನೆಯದಕ್ಕೆ ಕಡ್ಡಿಗಳು {s1}, ಪ್ರತಿ ಹೊಸ ಆಕೃತಿ {a} ಸೇರಿಸುತ್ತದೆ.",
  "sw.m6g":"ಆರಂಭ {s0}, ಪ್ರತಿ ಆಕೃತಿಗೆ {a} ಸೇರಿಸುವ ಒಂದು ಮಾದರಿ.",
  "sw.m6rule":"ನಿಯಮವನ್ನು n ಬಳಸಿ ಬರೆಯಿರಿ, n ಎಂದರೆ <b>ಆಕೃತಿಯ ಸಂಖ್ಯೆ</b>: ಆರಂಭ + ಹಂತ × n.",
  "sw.m6calc":"ನಿಯಮ: <b>{e}</b>. n = {n} ಆದಾಗ: {a} × {n} + {s0} = <b>{v}</b> ಬೆಂಕಿಕಡ್ಡಿಗಳು.",
  "sw.m6clip":"(ಆಕೃತಿಯ ಸಂಖ್ಯೆ 1 ರಿಂದ 40 ರ ನಡುವೆ ಇರಬೇಕು, ಆದ್ದರಿಂದ ಫಲಕ {n} ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ.)",
  "sw.m6k1":"100 ಬೆಂಕಿಕಡ್ಡಿಗಳಿಂದ ನೀವು ಮಾಡಬಹುದಾದ ಆಕೃತಿಗಳು: {k}.",
  "sw.m6kN":"100 ಬೆಂಕಿಕಡ್ಡಿಗಳಿಂದ ನೀವು ಮಾಡಬಹುದಾದ ಆಕೃತಿಗಳು: {k}.",
  "sw.m6try":"ಪ್ರಯತ್ನಿಸಿ: x (ಆಕೃತಿಯ ಸಂಖ್ಯೆ) ಹೆಚ್ಚಿಸಿ. ಪ್ರತಿ ಹಂತಕ್ಕೆ ಅಷ್ಟೇ ಕಡ್ಡಿಗಳು ಸೇರುತ್ತವೆ.",
  "sw.m7a.1o":"ವಸ್ತುಗಳು {a}, ಪ್ರತಿಯೊಂದರ ಬೆಲೆ {x}, {ab}% ರಿಯಾಯಿತಿಯೊಂದಿಗೆ (% ಎಂದರೆ \"100 ರಲ್ಲಿ\").",
  "sw.m7a.1t":"ವಸ್ತುಗಳು {a}, ಪ್ರತಿಯೊಂದರ ಬೆಲೆ {x}, ಜೊತೆಗೆ {b}% ತೆರಿಗೆ (% ಎಂದರೆ \"100 ರಲ್ಲಿ\").",
  "sw.m7a.No":"ವಸ್ತುಗಳು {a}, ಪ್ರತಿಯೊಂದರ ಬೆಲೆ {x}, {ab}% ರಿಯಾಯಿತಿಯೊಂದಿಗೆ (% ಎಂದರೆ \"100 ರಲ್ಲಿ\").",
  "sw.m7a.Nt":"ವಸ್ತುಗಳು {a}, ಪ್ರತಿಯೊಂದರ ಬೆಲೆ {x}, ಜೊತೆಗೆ {b}% ತೆರಿಗೆ (% ಎಂದರೆ \"100 ರಲ್ಲಿ\").",
  "sw.m7gO":"ಬೆಲೆ {a} × {x}, ನಂತರ {ab}% ಕಳೆಯಿರಿ (% ಎಂದರೆ \"100 ರಲ್ಲಿ\").",
  "sw.m7gT":"ಬೆಲೆ {a} × {x}, ನಂತರ {ab}% ಸೇರಿಸಿ (% ಎಂದರೆ \"100 ರಲ್ಲಿ\").",
  "sw.m7rwO":"ಅರ್ಥ ನೋಡಲು ಮತ್ತೆ ಬರೆಯಿರಿ: x − {f}x = {mul}x. {mul} ಎಂಬ ಸಂಖ್ಯೆಯಿಂದ ಗುಣಿಸಿದರೆ ಒಂದೇ ಹಂತದಲ್ಲಿ {ab}% ಕಡಿಮೆಯಾಗುತ್ತದೆ.",
  "sw.m7rwT":"ಅರ್ಥ ನೋಡಲು ಮತ್ತೆ ಬರೆಯಿರಿ: x + {f}x = {mul}x. {mul} ಎಂಬ ಸಂಖ್ಯೆಯಿಂದ ಗುಣಿಸಿದರೆ ಒಂದೇ ಹಂತದಲ್ಲಿ {ab}% ಸೇರುತ್ತದೆ.",
  "sw.m7bO":"ತೆರಿಗೆಯ ಮೊದಲು: {a} × {x} = {base}. ಕಳೆದದ್ದು: {t}.",
  "sw.m7bT":"ತೆರಿಗೆಯ ಮೊದಲು: {a} × {x} = {base}. ತೆರಿಗೆ: {t}.",
  "sw.m7tot":"ಒಟ್ಟು: {mul} × {base} = <b>{v}</b>.",
  "sw.m7try":"ಪ್ರಯತ್ನಿಸಿ: ತೆರಿಗೆಯನ್ನು 0 ಮಾಡಿ. ಒಟ್ಟು ಬೆಲೆಗೆ ಸಮವಾಗುತ್ತದೆ."
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; exw = route boost; m0…m7 = view words read by parse
kw:{
  en:{law:["algebraic expression", "like terms", "distributive", "order of operations", "bodmas", "pemdas", "letter-number", "coefficient of x", "constant term", "matchstick"],
    ex:{shop:["value of","notebook","shop bill","terms"],canteen:["canteen","brackets","order of operations","bodmas","pemdas"],cricket:["without calculating","compare","cricket"],grocery:["swap","commutative","associative","grouping","grocery"],
      garden:["distributive","area model","expand"],fruit:["like terms","collect","fruit stall"],match:["matchstick","matchsticks"],tax:["rewrite","0.05x","1.05x"]},
    param:{x:["value of x"]},
    exw:["algebraic expression","like terms","distributive","order of operations","bodmas","pemdas","letter-number","matchstick","without calculating","commutative","associative"],
    m0:["value of"],m1:["brackets","order of operations","bodmas","pemdas"],m2:["without calculating","compare"],m3:["swap","commutative","associative","grouping"],m4:["distributive","area model","expand"],m5:["like terms","collect"],m6:["matchstick"],m7:["rewrite","1.05x"]},
  es:{law:["expresión algebraica","expresiones","términos semejantes","propiedad distributiva","orden de las operaciones","palitos"],
    ex:{shop:["cuenta de la tienda","valor de","cuaderno"],canteen:["cafetería","paréntesis","orden de las operaciones"],cricket:["sin calcular","comparar","críquet"],grocery:["conmutativa","asociativa","agrupar","compra"],
      garden:["distributiva","modelo de área","desarrolla"],fruit:["términos semejantes","fruta"],match:["palitos","fósforo"],tax:["reescribir","1.05x"]},
    param:{x:["valor de x"]},
    exw:["expresión algebraica","términos semejantes","distributiva","orden de las operaciones","palitos de fósforo","sin calcular","conmutativa"],
    m0:["valor de"],m1:["paréntesis","orden de las operaciones"],m2:["sin calcular","comparar"],m3:["conmutativa","asociativa","agrupar"],m4:["distributiva","modelo de área"],m5:["términos semejantes"],m6:["palitos","fósforo"],m7:["reescribir","1.05x"]},
  hi:{law:["बीजीय व्यंजक", "समान पद", "वितरण गुण", "संक्रियाओं का क्रम", "तीलि"],
    ex:{shop:["दुकान का बिल","का मान","कॉपी"],canteen:["कैंटीन","कोष्ठक","संक्रियाओं का क्रम"],cricket:["बिना गणना","तुलना","क्रिकेट"],grocery:["क्रमविनिमेय","साहचर्य","समूहन","किराना"],
      garden:["वितरण","क्षेत्रफल मॉडल","प्रसार"],fruit:["समान पद","फल की दुकान"],match:["तीलि","माचिस"],tax:["फिर से लिख","1.05x"]},
    param:{x:["x का मान"]},
    exw:["बीजीय व्यंजक","समान पद","वितरण गुण","संक्रियाओं का क्रम","तीलि","बिना गणना","क्रमविनिमेय"],
    m0:["का मान"],m1:["कोष्ठक","संक्रियाओं का क्रम"],m2:["बिना गणना","तुलना"],m3:["क्रमविनिमेय","साहचर्य","समूहन"],m4:["वितरण"],m5:["समान पद"],m6:["तीलि","माचिस"],m7:["फिर से लिख","1.05x"]},
  te:{law:["బీజీయ సమాస", "సజాతి పదా", "విభాగ న్యాయ", "ప్రక్రియల క్రమ", "అగ్గిపుల్ల"],
    ex:{shop:["దుకాణం బిల్లు","విలువ","పుస్తక"],canteen:["క్యాంటీన్","కోష్టక","ప్రక్రియల క్రమ"],cricket:["లెక్కించకుండా","పోల్చ","క్రికెట్"],grocery:["స్థిత్యంతర","సహచర","సమూహ","కిరాణా"],
      garden:["విభాగ న్యాయ","వైశాల్య నమూనా","విస్తరించ"],fruit:["సజాతి పదా","పండ్ల అంగడి"],match:["అగ్గిపుల్ల"],tax:["తిరిగి రాయ","1.05x"]},
    param:{x:["x విలువ"]},
    exw:["బీజీయ సమాస","సజాతి పదా","విభాగ న్యాయ","ప్రక్రియల క్రమ","అగ్గిపుల్ల","లెక్కించకుండా","స్థిత్యంతర"],
    m0:["విలువ కనుగొను"],m1:["కోష్టక","ప్రక్రియల క్రమ"],m2:["లెక్కించకుండా","పోల్చ"],m3:["స్థిత్యంతర","సహచర","సమూహ"],m4:["విభాగ న్యాయ"],m5:["సజాతి పదా"],m6:["అగ్గిపుల్ల"],m7:["తిరిగి రాయ","1.05x"]},
  ta:{law:["இயற்கணிதக் கோவை", "ஒத்த உறுப்பு", "பங்கீட்டுப் பண்பு", "செயல்களின் வரிசை", "தீக்குச்சி"],
    ex:{shop:["கடை ரசீது","மதிப்பு","நோட்டு"],canteen:["சிற்றுண்டிச்சாலை","அடைப்பு","செயல்களின் வரிசை"],cricket:["கணக்கிடாமல்","ஒப்பிடு","கிரிக்கெட்"],grocery:["பரிமாற்றுப் பண்பு","சேர்ப்புப் பண்பு","குழுவாக்","மளிகை"],
      garden:["பங்கீட்டு","பரப்பு மாதிரி","விரி"],fruit:["ஒத்த உறுப்பு","பழக்கடை"],match:["தீக்குச்சி"],tax:["மீண்டும் எழுது","1.05x"]},
    param:{x:["x-இன் மதிப்பு"]},
    exw:["இயற்கணிதக் கோவை","ஒத்த உறுப்பு","பங்கீட்டுப் பண்பு","செயல்களின் வரிசை","தீக்குச்சி","கணக்கிடாமல்","பரிமாற்றுப் பண்பு"],
    m0:["மதிப்பைக் காண்"],m1:["அடைப்பு","செயல்களின் வரிசை"],m2:["கணக்கிடாமல்","ஒப்பிடு"],m3:["பரிமாற்றுப் பண்பு","சேர்ப்புப் பண்பு","குழுவாக்"],m4:["பங்கீட்டு"],m5:["ஒத்த உறுப்பு"],m6:["தீக்குச்சி"],m7:["மீண்டும் எழுது","1.05x"]},
  kn:{law:["ಬೀಜೋಕ್ತಿ","ಸಜಾತೀಯ ಪದ","ವಿಭಾಜಕ ನಿಯಮ","ಕ್ರಿಯೆಗಳ ಕ್ರಮ","ಬೆಂಕಿಕಡ್ಡಿ"],
    ex:{shop:["ಅಂಗಡಿ ಬಿಲ್","ಬೆಲೆ ಕಂಡು","ಪುಸ್ತಕ"],canteen:["ಕ್ಯಾಂಟೀನ್","ಆವರಣ","ಕ್ರಿಯೆಗಳ ಕ್ರಮ"],cricket:["ಲೆಕ್ಕಿಸದೆ","ಹೋಲಿಸ","ಕ್ರಿಕೆಟ್"],grocery:["ಪರಿವರ್ತನೀಯ","ಸಹವರ್ತನೀಯ","ಗುಂಪು","ದಿನಸಿ"],
      garden:["ವಿಭಾಜಕ","ವಿಸ್ತೀರ್ಣ ಮಾದರಿ","ವಿಸ್ತರಿಸ"],fruit:["ಸಜಾತೀಯ ಪದ","ಹಣ್ಣಿನ ಅಂಗಡಿ"],match:["ಬೆಂಕಿಕಡ್ಡಿ"],tax:["ಮರುಬರೆ","ತೆರಿಗೆ","1.05x"]},
    param:{x:["x ನ ಬೆಲೆ"]},
    exw:["ಬೀಜೋಕ್ತಿ","ಸಜಾತೀಯ ಪದ","ವಿಭಾಜಕ ನಿಯಮ","ಕ್ರಿಯೆಗಳ ಕ್ರಮ","ಬೆಂಕಿಕಡ್ಡಿ","ಲೆಕ್ಕಿಸದೆ","ಪರಿವರ್ತನೀಯ"],
    m0:["ಬೆಲೆ ಕಂಡು"],m1:["ಆವರಣ","ಕ್ರಿಯೆಗಳ ಕ್ರಮ"],m2:["ಲೆಕ್ಕಿಸದೆ","ಹೋಲಿಸ"],m3:["ಪರಿವರ್ತನೀಯ","ಸಹವರ್ತನೀಯ"],m4:["ವಿಭಾಜಕ"],m5:["ಸಜಾತೀಯ ಪದ"],m6:["ಬೆಂಕಿಕಡ್ಡಿ"],m7:["ಮರುಬರೆ","1.05x","ತೆರಿಗೆ"]}
}
});
})(window.TB);
