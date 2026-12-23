// Logic Gates (AND, OR, NOT, XOR) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='logicgates', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const GK={'A·B':'and','A+B':'or','Ā':'not','A⊕B':'xor','¬(A·B)':'nand','¬(A+B)':'nor'}, GS={and:'A·B',or:'A+B',not:'Ā',xor:'A⊕B',nand:'¬(A·B)',nor:'¬(A+B)'};
const FN={and:(a,b)=>a&b,or:(a,b)=>a|b,not:a=>1-a,xor:(a,b)=>a^b,nand:(a,b)=>1-(a&b),nor:(a,b)=>1-(a|b)};
const EX=(G,a,b)=>G==='xor'?a+' ⊕ '+b:G==='or'?a+' + '+b:G==='nand'?'¬('+a+' · '+b+')':G==='nor'?'¬('+a+' + '+b+')':a+' · '+b;
const gk=p=>GK[p.g]||'and', bit=v=>v==='1'||v===1?1:0;   // any unknown value falls back to AND / 0
const ICON={seatbelt:'💺',stairs:'💡',burglar:'🚨',bell:'🔔',pump:'🚿',adder:'➕',demorgan:'🔁'};
// 'adder': half adder S = A ⊕ B, C = A·B; full adder adds a carry-in: S = A ⊕ B ⊕ Cᵢₙ, Cₒᵤₜ = A·B + Cᵢₙ·(A ⊕ B)
const FA=(a,b,c)=>[a^b^c,(a&b)|(c&(a^b))];
// 'demorgan': ¬(A·B) = Ā + B̄ (NAND) or ¬(A+B) = Ā·B̄ (NOR, and any other gate)
const DM=G=>G==='nand'?{L:'¬(A·B)',R:'Ā + B̄',f:(a,b)=>1-(a&b),g:(a,b)=>(1-a)|(1-b)}:{L:'¬(A+B)',R:'Ā · B̄',f:(a,b)=>1-(a|b),g:(a,b)=>(1-a)&(1-b)};
TB.topic({
id:ID, subj:'phy', ord:14.9, short:"Y = A·B · A+B · Ā",
hint:[],
route:[{re:"half[- ]adder|full[- ]adder|binary adder|de ?morgan|semisumador|sumador completo|अर्ध योजक|पूर्ण योजक|डी मॉर्गन|అర్ధ సంకలని|పూర్ణ సంకలని|డి మోర్గాన్|அரைக் கூட்டி|முழுக் கூட்டி|டி மார்கன்|ಅರ್ಧ ಸಂಕಲಕ|ಪೂರ್ಣ ಸಂಕಲಕ|ಡಿ ಮೋರ್ಗನ್",s:30},{re:"logic gate|logic circuit|truth table|\\b(and|or|not|xor|x-or|nand|nor)[- ]gate|boolean|exclusive[- ]or|puertas? l[oó]gicas?|compuertas?|tabla de verdad", kw:'lg', s:14}],
formula:'AND: Y = A·B · OR: Y = A + B · NOT: Y = Ā',
params:{ g:{l:'p.g',choice:Object.keys(GK)}, A:{l:'p.A',choice:['0','1']}, B:{l:'p.B',choice:['0','1']} },
examples:[
  {id:'seatbelt',set:{g:'Ā',A:'0',B:'1'}},
  {id:'stairs',set:{g:'A⊕B',A:'1',B:'0'}},
  {id:'burglar',set:{g:'A·B',A:'1',B:'1'}},
  {id:'bell',set:{g:'A+B',A:'1',B:'0'}},
  {id:'pump',set:{g:'¬(A+B)',A:'0',B:'0'}},
  {id:'adder',set:{g:'A⊕B',A:'1',B:'1'}},
  {id:'demorgan',set:{g:'¬(A·B)',A:'1',B:'0'}}
],
calc(p){ const G=gk(p), a=bit(p.A), b=bit(p.B), one=G==='not', rows=one?[[0],[1]]:[[0,0],[0,1],[1,0],[1,1]];
  const tab=rows.map(r=>[...r,FN[G](r[0],r[1])]); return {G,a,b,y:FN[G](a,b),one,tab,ones:tab.filter(r=>r[r.length-1]).length}; },
vals(p,r,ex){ if(ex.id==='adder'){ const [s0,c0]=FA(r.a,r.b,0), [s1,c1]=FA(r.a,r.b,1); return [['A, B',r.a+', '+r.b],[tx('v.half'),'S = '+(r.a^r.b)+',  C = '+(r.a&r.b)],[tx('v.full')+' (Cᵢₙ = 0)','S = '+s0+',  Cₒᵤₜ = '+c0],[tx('v.full')+' (Cᵢₙ = 1)','S = '+s1+',  Cₒᵤₜ = '+c1],[tx('v.bin'),r.a+' + '+r.b+' = '+((r.a&r.b)?'10':String(r.a^r.b))]]; }
  if(ex.id==='demorgan'){ const D=DM(r.G); return [[tx('v.law'),D.L+' = '+D.R],['A, B',r.a+', '+r.b],[D.L,String(D.f(r.a,r.b))],[D.R,String(D.g(r.a,r.b))],[tx('v.same'),tx('v.yes4')]]; }
  const v=[[tx('v.g'),tx('g.'+r.G)],[tx('v.A')+' ('+exT(this,ex,'a')+')',String(r.a)]];
  if(!r.one) v.push([tx('v.B')+' ('+exT(this,ex,'b')+')',String(r.b)]);
  v.push([tx('v.Y')+' ('+exT(this,ex,'y')+')',r.y+' · '+tx(r.y?'on':'off')]); return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const a=r.a, b=r.b, out=[], S=(k,v)=>tx('sw.'+k,v), yn=v=>S(v?'yn1':'yn0');
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); bits and labels are filled in with {placeholders}.
  if(ex.id==='adder'){ const s=a^b, c=a&b;
    out.push(S('ad1',{a,b}));
    out.push(S('ad2'));
    out.push(S(c?'adC':'adS',{s,c,a,b}));
    out.push(S('ad4'));
    out.push(S('adTry')); return out; }
  if(ex.id==='demorgan'){ const D=DM(r.G), nand=r.G==='nand', y=D.f(a,b);
    out.push(S('dm1',{a,b}));
    out.push(S(nand?'dmNand':'dmNor'));
    out.push(S(nand?'dmChkNand':'dmChkNor',{ab:nand?a&b:a|b,y,na:1-a,nb:1-b,g:D.g(a,b)}));
    out.push(S('dm4'));
    out.push(S('dmTry')); return out; }
  const la=exT(this,ex,'a'), lb=exT(this,ex,'b'), ly=exT(this,ex,'y');
  out.push(S(r.one?'in1':'in2',{la,lb,ly}));
  out.push(S('gate')+' '+S('rule_'+r.G));
  out.push(S(r.one?'now1':'now2',{a,b,yn:yn(r.y),ly,st:tx(r.y?'on':'off')}));
  out.push(S('tab',{n:r.tab.length,k:r.ones})+(ex.id==='seatbelt'?' '+S('belt'):ex.id==='stairs'?' '+S('elec'):''));
  out.push(S('try',{ly}));
  return out; },
talk(p,r,ex){ if(ex.id==='adder'){ const [s1,c1]=FA(r.a,r.b,1), o={a:r.a,b:r.b,s:r.a^r.b,c:r.a&r.b,s1,c1}; return [tx('ta.1',o),tx('ta.2',o),tx('ta.3'),tx('ta.4'),tx('t5')]; }
  if(ex.id==='demorgan'){ const D=DM(r.G), o={L:D.L,R:D.R,a:r.a,b:r.b,y:D.f(r.a,r.b)}; return [tx('td.1',o),tx('td.2',o),tx('td.3'),tx('td.4'),tx('t5')]; }
  return [tx(r.one?'t1n':'t1',{a:r.a,b:r.b,y:r.y,g:tx('g.'+r.G)})+' '+exT(this,ex,'y')+': '+tx(r.y?'on':'off')+'.', tx('r.'+r.G),
  tx('t3',{n:r.ones,rows:r.tab.length}), tx('t4.'+ex.id), tx('t5'), tx('t6',{a:r.a,b:r.b,y:r.a&r.b})]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, T=done?0.5:t, ink=THEME.ink, G=r.G;
  sky(c,W,H);
  if(ex.id==='adder'||ex.id==='demorgan') return this.drawX(c,W,H,p,r,t,ex);
  const x0=250, w=150, h=130, yc=310, hi=THEME.good, lo=THEME.muted;
  const ins=r.one?[[yc,r.a,'A',exT(this,ex,'a')]]:[[yc-38,r.a,'A',exT(this,ex,'a')],[yc+38,r.b,'B',exT(this,ex,'b')]];
  // input switches and wires (a 1 carries moving pulses)
  ins.forEach(([y,v,n,txt])=>{ c.strokeStyle=v?hi:lo; c.lineWidth=5; c.beginPath(); c.moveTo(110,y); c.lineTo(x0+(G==='or'||G==='xor'?14:4),y); c.stroke();
    c.fillStyle=v?hi:THEME.panel; rr(c,40,y-22,70,44,10); c.fill(); c.strokeStyle=v?hi:lo; c.lineWidth=2; c.stroke();
    c.fillStyle=v?'#fff':ink; c.font='900 24px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(n+'='+v,75,y+1);
    label(c,txt,75,y+(r.one?-48:(n==='A'?-44:44)),THEME.muted,13,'left');
    if(v&&!done){ c.fillStyle='#fff'; for(let k=0;k<3;k++){ const x=110+((T*90+k*45)%((x0+4)-110)); c.beginPath(); c.arc(x,y,4,0,7); c.fill(); } } });
  // the gate
  c.fillStyle=THEME.sky2; c.strokeStyle=ink; c.lineWidth=4; c.beginPath(); const top=yc-h/2, bot=yc+h/2;
  if(G==='and'||G==='nand'){ c.moveTo(x0,top); c.lineTo(x0+w-h/2,top); c.arc(x0+w-h/2,yc,h/2,-Math.PI/2,Math.PI/2); c.lineTo(x0,bot); c.closePath(); }
  else if(G==='not'){ c.moveTo(x0,top); c.lineTo(x0+w-20,yc); c.lineTo(x0,bot); c.closePath(); }
  else { c.moveTo(x0,top); c.quadraticCurveTo(x0+w*0.65,top,x0+w,yc); c.quadraticCurveTo(x0+w*0.65,bot,x0,bot); c.quadraticCurveTo(x0+w*0.28,yc,x0,top); }
  c.fill(); c.stroke();
  if(G==='xor'){ c.beginPath(); c.moveTo(x0-16,top); c.quadraticCurveTo(x0+w*0.28-16,yc,x0-16,bot); c.stroke(); }
  if(G==='not'){ c.beginPath(); c.arc(x0+w-10,yc,10,0,7); c.fill(); c.stroke(); }
  label(c,tx('g.'+G),x0+w/2,top-30,THEME.gold,17); c.fillStyle=ink; c.font='900 22px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.font='900 '+(GS[G].length>4?18:22)+'px '+CF; c.fillText(GS[G],x0+w*0.42,yc);
  // output wire and the device it drives
  const ox=x0+w, dx=560; c.strokeStyle=r.y?hi:lo; c.lineWidth=5; c.beginPath(); c.moveTo(ox,yc); c.lineTo(dx-50,yc); c.stroke();
  if(r.y&&!done){ c.fillStyle='#fff'; for(let k=0;k<3;k++){ const x=ox+((T*90+k*40)%(dx-50-ox)); c.beginPath(); c.arc(x,yc,4,0,7); c.fill(); } }
  if(G==='nand'||G==='nor'){ c.fillStyle=THEME.sky2; c.strokeStyle=ink; c.lineWidth=4; c.beginPath(); c.arc(ox+10,yc,10,0,7); c.fill(); c.stroke(); }
  label(c,'Y = '+r.y,(ox+dx-50)/2,yc-30,r.y?hi:lo,16);
  if(r.y){ const pulse=done?1:0.6+0.4*Math.abs(Math.sin(T*4)); c.fillStyle=`rgba(255,213,79,${0.35*pulse})`; c.beginPath(); c.arc(dx,yc,58,0,7); c.fill(); }
  c.save(); c.translate(dx,yc); if(r.y&&!done&&ex.id==='bell') c.rotate(0.25*Math.sin(T*14)); c.globalAlpha=r.y?1:0.35; c.font='64px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(ICON[ex.id]||'💡',0,4); c.restore();
  label(c,exT(this,ex,'y')+': '+tx(r.y?'on':'off'),dx,yc+76,r.y?hi:lo,15);
  // truth table, the board's row highlighted
  const tx0=680, ty0=150, cw=72, rh=46, cols=r.one?['A','Y']:['A','B','Y'], tw=cw*cols.length;
  c.fillStyle=THEME.panel; rr(c,tx0-10,ty0-10,tw+20,rh*(r.tab.length+1)+20,12); c.fill();
  c.font='900 20px '+CF; c.textAlign='center'; c.textBaseline='middle';
  cols.forEach((h,i)=>{ c.fillStyle=h==='Y'?THEME.gold:THEME.vel; c.fillText(h,tx0+cw*(i+0.5),ty0+rh/2); });
  const scan=done?-1:Math.floor(T*1.2)%r.tab.length;
  r.tab.forEach((row,j)=>{ const y=ty0+rh*(j+1), me=r.one?row[0]===r.a:(row[0]===r.a&&row[1]===r.b);
    if(me){ c.fillStyle='rgba(61,220,151,0.28)'; rr(c,tx0-4,y+3,tw+8,rh-6,8); c.fill(); c.strokeStyle=hi; c.lineWidth=2; c.stroke(); }
    else if(j===scan){ c.fillStyle=THEME.grid; rr(c,tx0-4,y+3,tw+8,rh-6,8); c.fill(); }
    row.forEach((v,i)=>{ c.fillStyle=i===row.length-1?(v?hi:lo):ink; c.fillText(String(v),tx0+cw*(i+0.5),y+rh/2); }); });
  label(c,tx('c.table'),tx0+tw/2,ty0-30,THEME.muted,14);
  readout(c,['Y = '+GS[G],r.one?'A = '+r.a:'A = '+r.a+',  B = '+r.b,'Y = '+r.y],20,12);
},
drawX(c,W,H,p,r,t,ex){ const done=t>=999, T=done?0.5:t, ink=THEME.ink, hi=THEME.good, lo=THEME.muted;
  const box=(x,y,w,h,sym,on)=>{ c.fillStyle=THEME.sky2; c.strokeStyle=ink; c.lineWidth=3; rr(c,x,y,w,h,12); c.fill(); c.stroke(); c.fillStyle=THEME.gold; c.font='900 22px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(sym,x+w/2,y+h/2,w-8); };
  const wire=(pts,v)=>{ c.strokeStyle=v?hi:lo; c.lineWidth=4; c.beginPath(); pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.stroke(); };
  const pin=(x,y,lab,v)=>{ c.fillStyle=v?hi:THEME.panel; rr(c,x-34,y-20,68,40,10); c.fill(); c.strokeStyle=v?hi:lo; c.lineWidth=2; c.stroke(); c.fillStyle=v?'#fff':ink; c.font='900 18px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(lab+'='+v,x,y+1); };
  let rows, cols, me;
  if(ex.id==='adder'){ const a=r.a, b=r.b, s=a^b, cy=a&b;
    label(c,'➕ '+tx('c.half'),220,40,THEME.gold,17);
    pin(60,150,'A',a); pin(60,290,'B',b);
    wire([[94,150],[170,150],[170,140],[230,140]],a); wire([[94,290],[150,290],[150,170],[230,170]],b);
    wire([[150,290],[230,290]],b); wire([[170,150],[170,260],[230,260]],a);
    box(230,120,120,70,'A ⊕ B',s); box(230,240,120,70,'A · B',cy);
    wire([[350,155],[420,155]],s); wire([[350,275],[420,275]],cy); pin(460,155,'S',s); pin(460,275,'C',cy);
    label(c,a+' + '+b+' = '+cy+''+s+' ('+tx('c.binary')+')',250,350,THEME.vel,16);
    readout(c,['S = A ⊕ B','C = A · B','S = A ⊕ B ⊕ Cᵢₙ','Cₒᵤₜ = A·B + Cᵢₙ·(A ⊕ B)'],20,400);
    cols=['A','B','Cᵢₙ','S','Cₒᵤₜ']; rows=[]; for(let i=0;i<8;i++){ const A=i>>2&1, B=i>>1&1, C=i&1, [S,Co]=FA(A,B,C); rows.push([A,B,C,S,Co]); } me=row=>row[0]===a&&row[1]===b;
    label(c,tx('c.full'),770,40,THEME.muted,14); }
  else { const D=DM(r.G), a=r.a, b=r.b, y=D.f(a,b), na=1-a, nb=1-b;
    label(c,'🔁 '+tx('c.dm'),260,40,THEME.gold,17);
    pin(60,130,'A',a); pin(60,210,'B',b); wire([[94,130],[200,130]],a); wire([[94,210],[200,210]],b); box(200,110,150,120,D.L,y); wire([[350,170],[420,170]],y); pin(460,170,'Y',y);
    pin(60,320,'A',a); pin(60,400,'B',b); box(150,300,70,40,'¬',na); box(150,380,70,40,'¬',nb); wire([[94,320],[150,320]],a); wire([[94,400],[150,400]],b);
    wire([[220,320],[260,320],[260,340],[280,340]],na); wire([[220,400],[260,400],[260,380],[280,380]],nb); box(280,320,70,80,r.G==='nand'?'+':'·',D.g(a,b)); wire([[350,360],[420,360]],D.g(a,b)); pin(460,360,'Y',D.g(a,b));
    label(c,D.L+' = '+D.R,260,470,THEME.vel,18);
    cols=['A','B',D.L,D.R]; rows=[[0,0],[0,1],[1,0],[1,1]].map(([A,B])=>[A,B,D.f(A,B),D.g(A,B)]); me=row=>row[0]===a&&row[1]===b; }
  const cw=cols.length>4?64:80, rh=rows.length>4?44:56, tx0=560, ty0=70, tw=cw*cols.length, scan=done?-1:Math.floor(T*1.2)%rows.length;
  c.fillStyle=THEME.panel; rr(c,tx0-10,ty0-6,tw+20,rh*(rows.length+1)+16,12); c.fill(); c.font='900 18px '+CF; c.textAlign='center'; c.textBaseline='middle';
  cols.forEach((h,i)=>{ c.fillStyle=i>=cols.length-(ex.id==='adder'?2:2)?THEME.gold:THEME.vel; c.fillText(h,tx0+cw*(i+0.5),ty0+rh/2,cw-4); });
  rows.forEach((row,j)=>{ const y=ty0+rh*(j+1); if(me(row)){ c.fillStyle='rgba(61,220,151,0.28)'; rr(c,tx0-4,y+3,tw+8,rh-6,8); c.fill(); c.strokeStyle=hi; c.lineWidth=2; c.stroke(); } else if(j===scan){ c.fillStyle=THEME.grid; rr(c,tx0-4,y+3,tw+8,rh-6,8); c.fill(); }
    row.forEach((v,i)=>{ c.fillStyle=i>=row.length-2?(v?hi:lo):ink; c.font='900 18px '+CF; c.fillText(String(v),tx0+cw*(i+0.5),y+rh/2); }); });
},
problems(p,r,ex){
  if(ex.id==='adder'||ex.id==='demorgan'){ const D=DM(r.G), [s1,c1]=FA(r.a,r.b,1);
    const c0=ex.id==='adder'?{from:true,q:tx('qa1',{a:r.a,b:r.b}),steps:[`S = ${r.a} ⊕ ${r.b} ⊕ 1 = ${s1}`,`Cₒᵤₜ = ${r.a}·${r.b} + 1·(${r.a} ⊕ ${r.b}) = ${c1}`],ans:'S = '+s1+', Cₒᵤₜ = '+c1}
      :{from:true,q:tx('qd1',{L:D.L,a:r.a,b:r.b}),steps:[`${D.L} = ${D.f(r.a,r.b)}`,`${D.R} = ${D.g(r.a,r.b)}`],ans:tx('ad1',{y:D.f(r.a,r.b)})};
    const x2=rint(1,7), y2=rint(1,7), bx=v=>v.toString(2).padStart(4,'0'), cs=[]; let cr=0; for(let i=0;i<4;i++){ const A=x2>>i&1, B=y2>>i&1, [S,Co]=FA(A,B,cr); cs.push(`${A}+${B}+${cr} → S=${S}, C=${Co}`); cr=Co; }
    const q2={q:tx('qa2',{x:bx(x2),y:bx(y2)}),steps:[tx('sa2'),cs.join(' ; ')],ans:(x2+y2).toString(2).padStart(4,'0')+' ('+(x2+y2)+')'};
    const S3=pick([['¬(¬A · ¬B)','A + B','¬(¬A · ¬B) = ¬¬A + ¬¬B'],['¬(¬A + ¬B)','A · B','¬(¬A + ¬B) = ¬¬A · ¬¬B'],['A · (A + B)','A','A·A + A·B = A + A·B = A(1 + B)'],['A + A · B','A','A(1 + B) = A · 1'],['¬(A + ¬B)','Ā · B','¬A · ¬¬B']]);
    const q3={q:tx('qd2',{e:S3[0]}),steps:[S3[2],tx('sd2')],ans:S3[1]};
    const q4={q:tx('qa3'),steps:[tx('sa3a'),tx('sa3b')],ans:tx('aa3')};
    return ex.id==='adder'?[c0,q2,q3,q4]:[c0,q3,q2,q4]; }
  const G=r.G, rule='Y = '+GS[G];
  const cur=r.one?{from:true,q:tx('q1n',{g:tx('g.'+G),a:r.a}),steps:[tx('r.'+G),`Y = Ā,  A = ${r.a} → Y = ${r.y}`],ans:'Y = '+r.y}
    :{from:true,q:tx('q1',{g:tx('g.'+G),a:r.a,b:r.b}),steps:[tx('r.'+G),`${rule} = ${EX(G,r.a,r.b)} = ${r.y}`],ans:'Y = '+r.y};
  const G2=pick(['and','or','xor','nand','nor']), a2=rint(0,1), b2=rint(0,1), y2=FN[G2](a2,b2);
  const q2={q:tx('q1',{g:tx('g.'+G2),a:a2,b:b2}),steps:[tx('r.'+G2),`Y = ${EX(G2,a2,b2)} = ${y2}`],ans:'Y = '+y2};
  const n3=pick([2,3,4,5]);
  const q3={q:tx('q3',{n:n3}),steps:[tx('s3'),`2^${n3} = ${Math.pow(2,n3)}`],ans:tx('a3',{m:Math.pow(2,n3)})};
  const G4=pick(['and','or','xor','nand','nor']), t4=[[0,0],[0,1],[1,0],[1,1]].filter(([a,b])=>FN[G4](a,b)), m4=t4.length;
  const q4={q:tx('q4',{g:tx('g.'+G4)}),steps:[tx('r.'+G4),t4.map(([a,b])=>`A=${a}, B=${b} → Y=1`).join(' ; ')],ans:tx('a4',{m:m4})};
  const G5=pick(['nand','nor']), a5=rint(0,1), y5=FN[G5](a5,a5);
  const q5={q:tx('q5',{g:tx('g.'+G5),a:a5}),steps:[tx('s5'),`Y = ${EX(G5,a5,a5)} = ${y5}`],ans:'Y = '+y5};
  const a6=rint(0,1), b6=rint(0,1), c6=rint(0,1), ab=a6&b6, nc=1-c6, y6=ab|nc;
  const q6={q:tx('q6',{a:a6,b:b6,c:c6}),steps:[`A·B = ${a6}·${b6} = ${ab}`,`C̄ = ${nc}`,`Y = ${ab} + ${nc} = ${y6}`],ans:tx(y6?'a6t':'a6f')};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const K=x.KW;
  const g=x.has(q,K.nand)?'nand':x.has(q,K.nor)?'nor':x.has(q,K.xor)?'xor':x.has(q,K.not)?'not':x.has(q,K.and)?'and':x.has(q,K.or)?'or':null; if(g) setP('g',GS[g],tx('g.'+g));
  const ma=q.match(/(^|[^a-z])a\s*=\s*([01])(?![\d.])/), mb=q.match(/(^|[^a-z])b\s*=\s*([01])(?![\d.])/);
  const bare=nums.filter(n=>!n.kind&&(n.v===0||n.v===1));
  if(ma||mb){ if(ma) setP('A',ma[2],'A = '+ma[2]); if(mb) setP('B',mb[2],'B = '+mb[2]); }
  else if(bare.length){ setP('A',String(bare[0].v),'A = '+bare[0].v); if(bare[1]) setP('B',String(bare[1].v),'B = '+bare[1].v); }
  bare.forEach(n=>{ n.kind='used'; });
},
tests:[
  ["en","half adder and full adder: add A = 1 and B = 1 with logic gates","adder",{"A":"1","B":"1"}],
  ["en","De Morgan's law: NAND equals NOT A OR NOT B, A = 1, B = 0","demorgan",{"A":"1","B":"0"}],
  ["es","semisumador y sumador completo con puertas lógicas, A = 1, B = 0","adder",{"A":"1","B":"0"}],
  ["es","ley de De Morgan con puertas lógicas, A = 0, B = 1","demorgan",{"A":"0","B":"1"}],
  ["hi","अर्ध योजक और पूर्ण योजक: A = 1, B = 1","adder",{"A":"1","B":"1"}],
  ["hi","डी मॉर्गन नियम: तर्क द्वार, A = 1, B = 0","demorgan",{"A":"1","B":"0"}],
  ["te","అర్ధ సంకలని, పూర్ణ సంకలని: A = 1, B = 1","adder",{"A":"1","B":"1"}],
  ["te","డి మోర్గాన్ నియమం: A = 1, B = 0","demorgan",{"A":"1","B":"0"}],
  ["ta","அரைக் கூட்டி, முழுக் கூட்டி: A = 1, B = 1","adder",{"A":"1","B":"1"}],
  ["ta","டி மார்கன் விதி: A = 1, B = 0","demorgan",{"A":"1","B":"0"}],
  ["kn","ಅರ್ಧ ಸಂಕಲಕ, ಪೂರ್ಣ ಸಂಕಲಕ: A = 1, B = 1","adder",{"A":"1","B":"1"}],
  ["kn","ಡಿ ಮೋರ್ಗನ್ ನಿಯಮ: A = 1, B = 0","demorgan",{"A":"1","B":"0"}],
  ["en","car seat-belt alarm: NOT gate, belt buckled A = 0","seatbelt",{"g":"Ā","A":"0"}],
  ["en","staircase light with two switches: XOR gate, A = 1, B = 0","stairs",{"g":"A⊕B","A":"1","B":"0"}],
  ["en","burglar alarm with an AND gate: alarm on A = 1, door opened B = 1","burglar",{"g":"A·B","A":"1","B":"1"}],
  ["en","school bell timer: OR gate with inputs 1 and 0","bell",{"g":"A+B","A":"1","B":"0"}],
  ["en","truth table of an AND gate with A = 0 and B = 1","bell",{"g":"A·B","A":"0","B":"1"}],
  ["es","alarma antirrobo con puerta lógica AND: A = 1, B = 0","burglar",{"g":"A·B","A":"1","B":"0"}],
  ["es","luz de escalera con dos interruptores, puerta XOR, A = 0, B = 1","stairs",{"g":"A⊕B","A":"0","B":"1"}],
  ["hi","सीट बेल्ट चेतावनी: नॉट गेट, A = 0","seatbelt",{"g":"Ā","A":"0"}],
  ["hi","सीढ़ी की बत्ती, दो स्विच, एक्स-ऑर गेट, A = 1, B = 1","stairs",{"g":"A⊕B","A":"1","B":"1"}],
  ["te","దొంగల అలారం ఆండ్ గేట్: A = 1, B = 1","burglar",{"g":"A·B","A":"1","B":"1"}],
  ["te","బడి గంట టైమర్ ఆర్ గేట్: A = 0, B = 0","bell",{"g":"A+B","A":"0","B":"0"}],
  ["ta","பள்ளி மணி ஆர் வாயில்: A = 0, B = 1","bell",{"g":"A+B","A":"0","B":"1"}],
  ["ta","படிக்கட்டு விளக்கு, இரண்டு சுவிட்ச், எக்ஸ்-ஆர் வாயில், A = 1, B = 0","stairs",{"g":"A⊕B","A":"1","B":"0"}],
  ["kn","ಸೀಟ್ ಬೆಲ್ಟ್ ಎಚ್ಚರಿಕೆ ನಾಟ್ ಗೇಟ್, A = 1","seatbelt",{"g":"Ā","A":"1"}],
  ["kn","ಕಳ್ಳರ ಅಲಾರಂ ಆಂಡ್ ಗೇಟ್, A = 1, B = 0","burglar",{"g":"A·B","A":"1","B":"0"}],
  ["en","garden sprinkler pump with a NOR gate: soil wet A = 0, rain B = 0","pump",{"g":"¬(A+B)","A":"0","B":"0"}],
  ["en","burglar alarm built from a NAND gate, A = 1, B = 1","burglar",{"g":"¬(A·B)","A":"1","B":"1"}],
  ["es","bomba de riego del jardín con puerta NOR: A = 1, B = 0","pump",{"g":"¬(A+B)","A":"1","B":"0"}],
  ["es","alarma antirrobo con puerta NAND, A = 0, B = 1","burglar",{"g":"¬(A·B)","A":"0","B":"1"}],
  ["hi","बगीचे का पंप, नॉर द्वार, A = 0, B = 1","pump",{"g":"¬(A+B)","A":"0","B":"1"}],
  ["hi","चोर अलार्म नैंड द्वार, A = 1, B = 0","burglar",{"g":"¬(A·B)","A":"1","B":"0"}],
  ["te","తోట పంపు నార్ గేట్: A = 0, B = 0","pump",{"g":"¬(A+B)","A":"0","B":"0"}],
  ["te","దొంగల అలారం నాండ్ గేట్: A = 1, B = 1","burglar",{"g":"¬(A·B)","A":"1","B":"1"}],
  ["ta","தோட்ட பம்ப், நார் வாயில், A = 1, B = 1","pump",{"g":"¬(A+B)","A":"1","B":"1"}],
  ["ta","திருடர் அலாரம் நாண்ட் வாயில், A = 1, B = 1","burglar",{"g":"¬(A·B)","A":"1","B":"1"}],
  ["kn","ತೋಟದ ಪಂಪ್ ನಾರ್ ಗೇಟ್, A = 0, B = 0","pump",{"g":"¬(A+B)","A":"0","B":"0"}],
  ["kn","ಕಳ್ಳರ ಅಲಾರಂ ನ್ಯಾಂಡ್ ಗೇಟ್, A = 0, B = 0","burglar",{"g":"¬(A·B)","A":"0","B":"0"}]
],
i18n:{
 en:{
   "sw.yn1":"1 (yes, on)","sw.yn0":"0 (no, off)","sw.rule_and":"<b>AND</b> gives 1 only when A <b>and</b> B are both 1.","sw.rule_or":"<b>OR</b> gives 1 when A <b>or</b> B (or both) is 1.","sw.rule_not":"<b>NOT</b> flips its input: 0 becomes 1, 1 becomes 0.","sw.rule_xor":"<b>XOR</b> gives 1 only when A and B are <b>different</b>.","sw.rule_nand":"<b>NAND</b> is AND then flipped: it gives 0 only when A and B are both 1.","sw.rule_nor":"<b>NOR</b> is OR then flipped: it gives 1 only when A and B are both 0.","sw.ad1":"A computer adds numbers using only 0s and 1s (<b>binary</b>). Here it adds two single digits: {a} + {b}.","sw.ad2":"Two gates do it: an XOR gate gives the <b>sum</b> digit (1 when the digits differ) and an AND gate gives the <b>carry</b> (1 when both are 1).","sw.adC":"Sum = {s}, carry = {c}, so {a} + {b} = <b>10</b> in binary, which means two (like \"carry 1\" in normal adding).","sw.adS":"Sum = {s}, carry = {c}, so {a} + {b} = <b>{s}</b> in binary, which is {s} in normal numbers.","sw.ad4":"Chaining many of these, each carry passing to the next column, lets a chip add big numbers.","sw.adTry":"Try it: set both inputs to 1 and watch the carry C become 1.","sw.dm1":"Two different circuits can do exactly the same job. Here A = {a} and B = {b}.","sw.dmNand":"<b>De Morgan's rule</b>: \"NOT (A AND B)\" is the same as \"(NOT A) OR (NOT B)\". Flip the whole thing, and AND turns into OR.","sw.dmNor":"<b>De Morgan's rule</b>: \"NOT (A OR B)\" is the same as \"(NOT A) AND (NOT B)\". Flip the whole thing, and OR turns into AND.","sw.dmChkNand":"Check: A AND B = {ab}, flipped = {y}. NOT A = {na}, NOT B = {nb}, OR of them = {g}. <b>Both give {y}</b>, and they agree in all 4 rows of the table.","sw.dmChkNor":"Check: A OR B = {ab}, flipped = {y}. NOT A = {na}, NOT B = {nb}, AND of them = {g}. <b>Both give {y}</b>, and they agree in all 4 rows of the table.","sw.dm4":"Chip makers use this to build any circuit from just one cheap kind of gate.","sw.dmTry":"Try it: flip the inputs and check that both sides still match.","sw.in1":"Input A = {la}. The output is the {ly}. Each is 1 (yes, on) or 0 (no, off).","sw.in2":"Input A = {la}, input B = {lb}. The output is the {ly}. Each is 1 (yes, on) or 0 (no, off).","sw.gate":"A <b>logic gate</b> is a tiny switch circuit that makes a yes/no decision.","sw.now1":"Now A = {a}, so the output is <b>{yn}</b>: the {ly} is <b>{st}</b>.","sw.now2":"Now A = {a} and B = {b}, so the output is <b>{yn}</b>: the {ly} is <b>{st}</b>.","sw.tab":"The truth table (the list of every possible input) has {n} rows; the output is 1 in {k} of them.","sw.belt":"Always buckle up.","sw.elec":"Real stair wiring is fitted only by a licensed electrician.","sw.try":"Try it: flip the inputs and watch the {ly} change, and find the matching row in the truth table.",
  "ex.adder":"➕ Adding binary digits: half and full adder","ex.demorgan":"🔁 De Morgan's laws: swap AND and OR","v.half":"half adder","v.full":"full adder","v.bin":"in binary","v.law":"De Morgan's law","v.same":"both sides equal?","v.yes4":"yes, in all 4 rows","c.half":"half adder: one ⊕ gate and one · gate","c.binary":"in binary","c.full":"full adder truth table","c.dm":"two circuits, the same truth table","ta.1":"A half adder adds two bits: the sum S = A ⊕ B = {s} and the carry C = A · B = {c}. So {a} + {b} gives carry {c}, sum {s}.","ta.2":"A full adder also takes a carry-in from the column to the right. With Cᵢₙ = 1 here it gives S = {s1} and Cₒᵤₜ = {c1}.","ta.3":"Chain full adders, each carry-out feeding the next carry-in, and you get a ripple-carry adder that adds whole binary numbers.","ta.4":"Every processor's arithmetic unit is built from adders like these.","td.1":"De Morgan: {L} = {R}. Break the bar, change the sign: NOT of an AND is the OR of the NOTs (and the other way round).","td.2":"Check with A = {a}, B = {b}: both circuits give {y}. The truth table shows the two sides agree in every row.","td.3":"De Morgan's laws let you simplify Boolean expressions, e.g. ¬(¬A · ¬B) = A + B.","td.4":"Chip designers use them to build any circuit from NAND gates alone, which are cheap to make.","qa1":"On the board: a full adder has A = {a}, B = {b} and carry-in 1. Find the sum and the carry-out.","qd1":"On the board: with A = {a} and B = {b}, work out both sides of De Morgan's law for {L}.","ad1":"both sides = {y}","qa2":"Add the 4-bit numbers {x} and {y} with a chain of full adders. Show the carries.","sa2":"start at the right, carry-in 0","qd2":"Simplify {e} using De Morgan's laws or Boolean rules.","sd2":"¬¬A = A, A + A·B = A","qa3":"Why does a half adder need two outputs?","sa3a":"1 + 1 = 2 needs two binary digits: 10","sa3b":"S holds the units digit, C the carry to the next column","aa3":"one for the sum, one for the carry",
  "name":"Logic Gates (AND, OR, NOT)",
  "fsub":"inputs and output are 0 (off) or 1 (on); AND needs all inputs 1, OR needs at least one, NOT flips its input, XOR needs the two inputs to differ",
  "idea":"A logic gate is a tiny switch circuit that makes a yes/no decision. Its inputs and output are only 0 or 1, and a truth table lists the output for every possible input. Gates joined together run calculators, phones and computers.",
  "p.g":"gate","p.A":"input A","p.B":"input B",
  "ex.seatbelt":"💺 Car seat-belt warning","ex.stairs":"💡 Staircase light with two switches","ex.burglar":"🚨 Burglar alarm","ex.bell":"🔔 School bell timer",
  "seatbelt.a":"belt buckled","seatbelt.b":"engine on","seatbelt.y":"warning light",
  "stairs.a":"switch upstairs","stairs.b":"switch downstairs","stairs.y":"stair light",
  "burglar.a":"alarm switched on","burglar.b":"door opened","burglar.y":"siren",
  "bell.a":"timer: period over","bell.b":"office button","bell.y":"bell",
  "g.and":"AND gate","g.or":"OR gate","g.not":"NOT gate","g.xor":"XOR gate",
  "v.g":"gate","v.A":"A","v.B":"B","v.Y":"output Y","on":"on","off":"off",
  "t1":"Inputs A = {a} and B = {b} go into the {g}, so the output is Y = {y}.",
  "t1n":"Input A = {a} goes into the {g}, so the output is Y = {y}.",
  "r.and":"AND: Y is 1 only when A and B are both 1.",
  "r.or":"OR: Y is 1 when A or B (or both) is 1.",
  "r.not":"NOT: Y is the opposite of A (0 becomes 1, 1 becomes 0).",
  "r.xor":"XOR: Y is 1 when A and B are different.",
  "t3":"Ask: in how many rows of this truth table is Y = 1? ({n} of {rows}.) Then ask the class to fill the table without looking.",
  "t4.seatbelt":"The warning light uses NOT: when the belt is not buckled (0), the light is on (1). Real cars add an AND with the seat sensor and engine. Always buckle up.",
  "t4.stairs":"With two-way switches the stair light changes whenever either switch is flipped: that is XOR. The circuit is installed only by a licensed electrician.",
  "t4.burglar":"The siren sounds only if the alarm is switched on AND a door is opened, so opening the door in the daytime does not set it off.",
  "t4.bell":"The bell rings if the timer says the period is over OR someone presses the office button: either input alone is enough.",
  "q1":"{g} with inputs A = {a} and B = {b}. What is the output Y?",
  "q1n":"A {g} has input A = {a}. What is the output Y?",
  "q3":"A logic circuit has {n} inputs. How many rows does its truth table have?",
  "s3":"each input can be 0 or 1, so the number of rows doubles with every input",
  "a3":"{m} rows",
  "q4":"In the truth table of a two-input {g}, how many rows give Y = 1?",
  "a4":"{m} rows",
  "c.table":"truth table",
  "ex.pump":"🚿 Garden sprinkler pump",
  "pump.a":"soil sensor wet",
  "pump.b":"rain sensor wet",
  "pump.y":"pump",
  "g.nand":"NAND gate",
  "g.nor":"NOR gate",
  "r.nand":"NAND: Y is 0 only when A and B are both 1 (an AND followed by a NOT).",
  "r.nor":"NOR: Y is 1 only when A and B are both 0 (an OR followed by a NOT).",
  "t4.pump":"The pump uses NOR: it runs only when NEITHER the soil sensor NOR the rain sensor is wet, so no water is wasted after rain.",
  "t5":"NAND and NOR are universal gates: AND, OR and NOT can each be built from NAND gates alone (or NOR gates alone). Chips are made mostly of NAND gates.",
  "t6":"In code the same logic is a compound condition: 'if A and B then …'. Here A = {a}, B = {b}, so 'A and B' is {y}. Programs nest such conditions inside loops.",
  "q6":"A program checks 'if (A and B) or not C'. With A = {a}, B = {b}, C = {c}, is the condition true?",
  "a6t":"true (Y = 1)",
  "a6f":"false (Y = 0)",
  "q5":"Both inputs of a {g} are joined together and the input is A = {a}. What is the output Y?",
  "s5":"joined inputs mean B = A; since A·A = A and A + A = A, the gate gives Y = Ā, so it works as a NOT gate"
 },
 es:{
   "sw.yn1":"1 (sí, encendido)","sw.yn0":"0 (no, apagado)","sw.rule_and":"<b>AND</b> (Y) da 1 solo cuando A <b>y</b> B son los dos 1.","sw.rule_or":"<b>OR</b> (O) da 1 cuando A <b>o</b> B (o los dos) es 1.","sw.rule_not":"<b>NOT</b> (NO) invierte su entrada: 0 pasa a 1 y 1 pasa a 0.","sw.rule_xor":"<b>XOR</b> da 1 solo cuando A y B son <b>distintos</b>.","sw.rule_nand":"<b>NAND</b> es AND invertida: da 0 solo cuando A y B son los dos 1.","sw.rule_nor":"<b>NOR</b> es OR invertida: da 1 solo cuando A y B son los dos 0.","sw.ad1":"Un ordenador suma números usando solo ceros y unos (<b>binario</b>). Aquí suma dos dígitos sueltos: {a} + {b}.","sw.ad2":"Lo hacen dos puertas: una puerta XOR da el dígito de la <b>suma</b> (1 cuando los dígitos son distintos) y una puerta AND da el <b>acarreo</b> (1 cuando los dos son 1).","sw.adC":"Suma = {s}, acarreo = {c}, así que {a} + {b} = <b>10</b> en binario, que significa dos (como \"me llevo 1\" en la suma normal).","sw.adS":"Suma = {s}, acarreo = {c}, así que {a} + {b} = <b>{s}</b> en binario, que es {s} en números normales.","sw.ad4":"Encadenando muchas de estas, pasando cada acarreo a la columna siguiente, un chip puede sumar números grandes.","sw.adTry":"Pruébalo: pon las dos entradas en 1 y mira cómo el acarreo C pasa a 1.","sw.dm1":"Dos circuitos distintos pueden hacer exactamente el mismo trabajo. Aquí A = {a} y B = {b}.","sw.dmNand":"<b>Regla de De Morgan</b>: \"NOT (A AND B)\" es lo mismo que \"(NOT A) OR (NOT B)\". Si inviertes todo, AND se convierte en OR.","sw.dmNor":"<b>Regla de De Morgan</b>: \"NOT (A OR B)\" es lo mismo que \"(NOT A) AND (NOT B)\". Si inviertes todo, OR se convierte en AND.","sw.dmChkNand":"Comprueba: A AND B = {ab}, invertido = {y}. NOT A = {na}, NOT B = {nb}, su OR = {g}. <b>Los dos dan {y}</b>, y coinciden en las 4 filas de la tabla.","sw.dmChkNor":"Comprueba: A OR B = {ab}, invertido = {y}. NOT A = {na}, NOT B = {nb}, su AND = {g}. <b>Los dos dan {y}</b>, y coinciden en las 4 filas de la tabla.","sw.dm4":"Los fabricantes de chips usan esto para construir cualquier circuito con un solo tipo de puerta barata.","sw.dmTry":"Pruébalo: cambia las entradas y comprueba que los dos lados siguen coincidiendo.","sw.in1":"Entrada A = {la}. La salida es {ly}. Cada una es 1 (sí, encendido) o 0 (no, apagado).","sw.in2":"Entrada A = {la}, entrada B = {lb}. La salida es {ly}. Cada una es 1 (sí, encendido) o 0 (no, apagado).","sw.gate":"Una <b>puerta lógica</b> es un pequeño circuito de interruptores que decide sí o no.","sw.now1":"Ahora A = {a}, así que la salida es <b>{yn}</b>: {ly} está <b>{st}</b>.","sw.now2":"Ahora A = {a} y B = {b}, así que la salida es <b>{yn}</b>: {ly} está <b>{st}</b>.","sw.tab":"La tabla de verdad (la lista de todas las entradas posibles) tiene {n} filas; la salida es 1 en {k} de ellas.","sw.belt":"Ponte siempre el cinturón.","sw.elec":"La instalación real de la escalera solo la hace un electricista autorizado.","sw.try":"Pruébalo: cambia las entradas, mira cómo cambia {ly} y busca la fila que coincide en la tabla de verdad.",
  "ex.adder":"➕ Sumar dígitos binarios: semisumador y sumador completo","ex.demorgan":"🔁 Leyes de De Morgan: cambiar Y por O","v.half":"semisumador","v.full":"sumador completo","v.bin":"en binario","v.law":"ley de De Morgan","v.same":"¿lados iguales?","v.yes4":"sí, en las 4 filas","c.half":"semisumador: una puerta ⊕ y una puerta ·","c.binary":"en binario","c.full":"tabla del sumador completo","c.dm":"dos circuitos, la misma tabla de verdad","ta.1":"Un semisumador suma dos bits: la suma S = A ⊕ B = {s} y el acarreo C = A · B = {c}. Así {a} + {b} da acarreo {c}, suma {s}.","ta.2":"Un sumador completo también recibe el acarreo de la columna de la derecha. Con Cᵢₙ = 1 da S = {s1} y Cₒᵤₜ = {c1}.","ta.3":"Encadenando sumadores completos, cada acarreo de salida entra en el siguiente, se obtiene un sumador que suma números binarios enteros.","ta.4":"La unidad aritmética de todo procesador está hecha de sumadores como estos.","td.1":"De Morgan: {L} = {R}. Rompe la barra y cambia el signo: la negación de un Y es el O de las negaciones (y al revés).","td.2":"Comprueba con A = {a}, B = {b}: los dos circuitos dan {y}. La tabla de verdad muestra que coinciden en todas las filas.","td.3":"Las leyes de De Morgan simplifican expresiones booleanas, por ejemplo ¬(¬A · ¬B) = A + B.","td.4":"Los diseñadores de chips las usan para construir cualquier circuito solo con puertas NO-Y, baratas de fabricar.","qa1":"En la pizarra: un sumador completo tiene A = {a}, B = {b} y acarreo de entrada 1. Halla la suma y el acarreo de salida.","qd1":"En la pizarra: con A = {a} y B = {b}, calcula los dos lados de la ley de De Morgan para {L}.","ad1":"los dos lados = {y}","qa2":"Suma los números de 4 bits {x} y {y} con una cadena de sumadores completos. Muestra los acarreos.","sa2":"empieza por la derecha, acarreo 0","qd2":"Simplifica {e} con las leyes de De Morgan o reglas booleanas.","sd2":"¬¬A = A, A + A·B = A","qa3":"¿Por qué un semisumador necesita dos salidas?","sa3a":"1 + 1 = 2 necesita dos dígitos binarios: 10","sa3b":"S guarda las unidades, C el acarreo a la siguiente columna","aa3":"una para la suma y otra para el acarreo",
  "name":"Puertas lógicas (Y, O, NO)",
  "fsub":"entradas y salida valen 0 (apagado) o 1 (encendido); AND necesita todas las entradas a 1, OR al menos una, NOT invierte su entrada, XOR necesita que las dos entradas sean distintas",
  "idea":"Una puerta lógica es un pequeño circuito de interruptores que toma una decisión de sí o no. Sus entradas y su salida solo valen 0 o 1, y una tabla de verdad da la salida para cada combinación. Muchas puertas juntas hacen funcionar calculadoras, teléfonos y computadoras.",
  "p.g":"puerta","p.A":"entrada A","p.B":"entrada B",
  "ex.seatbelt":"💺 Aviso del cinturón de seguridad","ex.stairs":"💡 Luz de escalera con dos interruptores","ex.burglar":"🚨 Alarma antirrobo","ex.bell":"🔔 Temporizador del timbre escolar",
  "seatbelt.a":"cinturón abrochado","seatbelt.b":"motor encendido","seatbelt.y":"luz de aviso",
  "stairs.a":"interruptor de arriba","stairs.b":"interruptor de abajo","stairs.y":"luz de la escalera",
  "burglar.a":"alarma activada","burglar.b":"puerta abierta","burglar.y":"sirena",
  "bell.a":"temporizador: fin de clase","bell.b":"botón de dirección","bell.y":"timbre",
  "g.and":"puerta AND (Y)","g.or":"puerta OR (O)","g.not":"puerta NOT (NO)","g.xor":"puerta XOR (O exclusiva)",
  "v.g":"puerta","v.A":"A","v.B":"B","v.Y":"salida Y","on":"encendido","off":"apagado",
  "t1":"Las entradas A = {a} y B = {b} entran en la {g}, así que la salida es Y = {y}.",
  "t1n":"La entrada A = {a} entra en la {g}, así que la salida es Y = {y}.",
  "r.and":"AND: Y vale 1 solo cuando A y B valen 1 las dos.",
  "r.or":"OR: Y vale 1 cuando A o B (o ambas) valen 1.",
  "r.not":"NOT: Y es lo contrario de A (0 pasa a 1 y 1 pasa a 0).",
  "r.xor":"XOR: Y vale 1 cuando A y B son distintas.",
  "t3":"Pregunta: ¿en cuántas filas de esta tabla de verdad vale Y = 1? ({n} de {rows}.) Luego pide a la clase que complete la tabla sin mirar.",
  "t4.seatbelt":"La luz de aviso usa NOT: si el cinturón no está abrochado (0), la luz se enciende (1). Los coches reales añaden un AND con el sensor del asiento y el motor. Abróchate siempre.",
  "t4.stairs":"Con interruptores de dos vías, la luz de la escalera cambia cada vez que se mueve cualquiera de los dos: eso es XOR. El circuito lo instala solo un electricista matriculado.",
  "t4.burglar":"La sirena suena solo si la alarma está activada Y se abre una puerta; por eso abrir la puerta de día no la dispara.",
  "t4.bell":"El timbre suena si el temporizador marca el fin de la clase O alguien pulsa el botón de dirección: basta con una sola entrada.",
  "q1":"{g} con entradas A = {a} y B = {b}. ¿Cuál es la salida Y?",
  "q1n":"Una {g} tiene la entrada A = {a}. ¿Cuál es la salida Y?",
  "q3":"Un circuito lógico tiene {n} entradas. ¿Cuántas filas tiene su tabla de verdad?",
  "s3":"cada entrada puede valer 0 o 1, así que el número de filas se duplica con cada entrada",
  "a3":"{m} filas",
  "q4":"En la tabla de verdad de una {g} de dos entradas, ¿cuántas filas dan Y = 1?",
  "a4":"{m} filas",
  "c.table":"tabla de verdad",
  "ex.pump":"🚿 Bomba de riego del jardín",
  "pump.a":"sensor de suelo mojado",
  "pump.b":"sensor de lluvia mojado",
  "pump.y":"bomba",
  "g.nand":"puerta NAND (NO-Y)",
  "g.nor":"puerta NOR (NO-O)",
  "r.nand":"NAND: Y vale 0 solo cuando A y B valen 1 las dos (un AND seguido de un NOT).",
  "r.nor":"NOR: Y vale 1 solo cuando A y B valen 0 las dos (un OR seguido de un NOT).",
  "t4.pump":"La bomba usa NOR: funciona solo cuando NI el sensor de suelo NI el de lluvia están mojados, así no se gasta agua después de llover.",
  "t5":"NAND y NOR son puertas universales: AND, OR y NOT se pueden construir solo con puertas NAND (o solo con NOR). Los chips están hechos sobre todo de puertas NAND.",
  "t6":"En programación, la misma lógica es una condición compuesta: «si A y B entonces …». Aquí A = {a}, B = {b}, así que «A y B» vale {y}. Los programas anidan estas condiciones dentro de bucles.",
  "q6":"Un programa comprueba «si (A y B) o no C». Con A = {a}, B = {b}, C = {c}, ¿la condición es verdadera?",
  "a6t":"verdadera (Y = 1)",
  "a6f":"falsa (Y = 0)",
  "q5":"Las dos entradas de una {g} se unen y la entrada vale A = {a}. ¿Cuál es la salida Y?",
  "s5":"unir las entradas significa B = A; como A·A = A y A + A = A, la puerta da Y = Ā: funciona como una puerta NOT"
 },
 hi:{
   "sw.yn1":"1 (हाँ, चालू)","sw.yn0":"0 (नहीं, बंद)","sw.rule_and":"<b>एंड</b> तभी 1 देता है जब A <b>और</b> B दोनों 1 हों।","sw.rule_or":"<b>ऑर</b> तब 1 देता है जब A <b>या</b> B (या दोनों) 1 हो।","sw.rule_not":"<b>नॉट</b> अपने निवेश को पलट देता है: 0 बनता है 1, 1 बनता है 0।","sw.rule_xor":"<b>एक्स-ऑर</b> तभी 1 देता है जब A और B <b>अलग</b> हों।","sw.rule_nand":"<b>नैंड</b> यानी एंड और फिर पलटना: यह तभी 0 देता है जब A और B दोनों 1 हों।","sw.rule_nor":"<b>नॉर</b> यानी ऑर और फिर पलटना: यह तभी 1 देता है जब A और B दोनों 0 हों।","sw.ad1":"कंप्यूटर केवल 0 और 1 से संख्याएँ जोड़ता है (<b>द्विआधारी</b>)। यहाँ यह दो एक-अंकीय संख्याएँ जोड़ता है: {a} + {b}।","sw.ad2":"दो द्वार यह करते हैं: एक्स-ऑर द्वार <b>योग</b> का अंक देता है (अंक अलग हों तो 1) और एंड द्वार <b>हासिल</b> देता है (दोनों 1 हों तो 1)।","sw.adC":"योग = {s}, हासिल = {c}, इसलिए द्विआधारी में {a} + {b} = <b>10</b>, जिसका अर्थ है दो (जैसे सामान्य जोड़ में \"हासिल 1\")।","sw.adS":"योग = {s}, हासिल = {c}, इसलिए द्विआधारी में {a} + {b} = <b>{s}</b>, जो सामान्य संख्याओं में {s} है।","sw.ad4":"ऐसे कई को जोड़कर, हर हासिल अगले स्तंभ में भेजते हुए, एक चिप बड़ी संख्याएँ जोड़ लेती है।","sw.adTry":"करके देखो: दोनों निवेश 1 करो और हासिल C को 1 होते देखो।","sw.dm1":"दो अलग परिपथ बिल्कुल एक ही काम कर सकते हैं। यहाँ A = {a} और B = {b}।","sw.dmNand":"<b>डी मॉर्गन का नियम</b>: \"नॉट (A एंड B)\" वही है जो \"(नॉट A) ऑर (नॉट B)\"। पूरी चीज़ पलटो, तो एंड ऑर बन जाता है।","sw.dmNor":"<b>डी मॉर्गन का नियम</b>: \"नॉट (A ऑर B)\" वही है जो \"(नॉट A) एंड (नॉट B)\"। पूरी चीज़ पलटो, तो ऑर एंड बन जाता है।","sw.dmChkNand":"जाँचो: A एंड B = {ab}, पलटा = {y}। नॉट A = {na}, नॉट B = {nb}, उनका ऑर = {g}। <b>दोनों {y} देते हैं</b>, और तालिका की सभी 4 पंक्तियों में मेल खाते हैं।","sw.dmChkNor":"जाँचो: A ऑर B = {ab}, पलटा = {y}। नॉट A = {na}, नॉट B = {nb}, उनका एंड = {g}। <b>दोनों {y} देते हैं</b>, और तालिका की सभी 4 पंक्तियों में मेल खाते हैं।","sw.dm4":"चिप बनाने वाले इसका उपयोग करके केवल एक सस्ते प्रकार के द्वार से कोई भी परिपथ बनाते हैं।","sw.dmTry":"करके देखो: निवेश पलटो और जाँचो कि दोनों पक्ष अब भी मेल खाते हैं।","sw.in1":"निवेश A = {la}। निर्गत {ly} है। हर एक 1 (हाँ, चालू) या 0 (नहीं, बंद) है।","sw.in2":"निवेश A = {la}, निवेश B = {lb}। निर्गत {ly} है। हर एक 1 (हाँ, चालू) या 0 (नहीं, बंद) है।","sw.gate":"<b>तर्क द्वार</b> एक छोटा स्विच परिपथ है जो हाँ/नहीं का निर्णय लेता है।","sw.now1":"अब A = {a}, इसलिए निर्गत <b>{yn}</b> है: {ly} <b>{st}</b> है।","sw.now2":"अब A = {a} और B = {b}, इसलिए निर्गत <b>{yn}</b> है: {ly} <b>{st}</b> है।","sw.tab":"सत्य सारणी (हर संभव निवेश की सूची) में {n} पंक्तियाँ हैं; उनमें से {k} में निर्गत 1 है।","sw.belt":"हमेशा सीट बेल्ट लगाओ।","sw.elec":"असली सीढ़ी की वायरिंग केवल लाइसेंसधारी बिजली मिस्त्री लगाते हैं।","sw.try":"करके देखो: निवेश पलटो और {ly} को बदलते देखो, और सत्य सारणी में मेल खाती पंक्ति ढूँढ़ो।",
  "ex.adder":"➕ द्विआधारी अंक जोड़ना: अर्ध और पूर्ण योजक","ex.demorgan":"🔁 डी मॉर्गन के नियम: और व या की अदला-बदली","v.half":"अर्ध योजक","v.full":"पूर्ण योजक","v.bin":"द्विआधारी में","v.law":"डी मॉर्गन नियम","v.same":"दोनों पक्ष बराबर?","v.yes4":"हाँ, चारों पंक्तियों में","c.half":"अर्ध योजक: एक ⊕ द्वार और एक · द्वार","c.binary":"द्विआधारी में","c.full":"पूर्ण योजक की सत्य सारणी","c.dm":"दो परिपथ, एक ही सत्य सारणी","ta.1":"अर्ध योजक दो बिट जोड़ता है: योग S = A ⊕ B = {s} और हासिल C = A · B = {c}। इसलिए {a} + {b} से हासिल {c}, योग {s}।","ta.2":"पूर्ण योजक दाईं ओर के स्तंभ से हासिल भी लेता है। यहाँ Cᵢₙ = 1 के साथ S = {s1} और Cₒᵤₜ = {c1}।","ta.3":"पूर्ण योजकों को जोड़ो, हर निकला हासिल अगले में जाए, तो पूरी द्विआधारी संख्याएँ जोड़ने वाला योजक बनता है।","ta.4":"हर प्रोसेसर की अंकगणित इकाई ऐसे ही योजकों से बनती है।","td.1":"डी मॉर्गन: {L} = {R}। रेखा तोड़ो, चिह्न बदलो: और का निषेध, निषेधों का या है (और उलटा भी)।","td.2":"A = {a}, B = {b} से जाँचो: दोनों परिपथ {y} देते हैं। सत्य सारणी दिखाती है कि हर पंक्ति में दोनों पक्ष बराबर हैं।","td.3":"डी मॉर्गन के नियम बूलीय व्यंजकों को सरल करते हैं, जैसे ¬(¬A · ¬B) = A + B।","td.4":"चिप डिज़ाइनर इनसे केवल नैंड द्वारों से कोई भी परिपथ बनाते हैं, जो बनाने में सस्ते हैं।","qa1":"बोर्ड पर: पूर्ण योजक में A = {a}, B = {b} और आने वाला हासिल 1 है। योग और निकलने वाला हासिल निकालो।","qd1":"बोर्ड पर: A = {a} और B = {b} के साथ {L} के लिए डी मॉर्गन नियम के दोनों पक्ष निकालो।","ad1":"दोनों पक्ष = {y}","qa2":"4 बिट संख्याएँ {x} और {y} पूर्ण योजकों की शृंखला से जोड़ो। हासिल दिखाओ।","sa2":"दाईं ओर से शुरू, हासिल 0","qd2":"डी मॉर्गन नियमों या बूलीय नियमों से {e} को सरल करो।","sd2":"¬¬A = A, A + A·B = A","qa3":"अर्ध योजक को दो निर्गत क्यों चाहिए?","sa3a":"1 + 1 = 2 को दो द्विआधारी अंक चाहिए: 10","sa3b":"S इकाई का अंक रखता है, C अगले स्तंभ का हासिल","aa3":"एक योग के लिए, एक हासिल के लिए",
  "name":"तर्क द्वार (एंड, ऑर, नॉट)",
  "fsub":"निवेश और निर्गत केवल 0 (बंद) या 1 (चालू) होते हैं; एंड को सभी निवेश 1 चाहिए, ऑर को कम से कम एक, नॉट निवेश को उलट देता है, एक्स-ऑर को दोनों निवेश अलग चाहिए",
  "idea":"तर्क द्वार छोटा-सा स्विच परिपथ है जो हाँ/ना का निर्णय लेता है। इसके निवेश और निर्गत केवल 0 या 1 होते हैं, और सत्यता सारणी हर संभव निवेश के लिए निर्गत बताती है। कई द्वार मिलकर कैलकुलेटर, फोन और कंप्यूटर चलाते हैं।",
  "p.g":"द्वार","p.A":"निवेश A","p.B":"निवेश B",
  "ex.seatbelt":"💺 कार की सीट-बेल्ट चेतावनी","ex.stairs":"💡 दो स्विच वाली सीढ़ी की बत्ती","ex.burglar":"🚨 चोर अलार्म","ex.bell":"🔔 स्कूल की घंटी का टाइमर",
  "seatbelt.a":"बेल्ट लगी","seatbelt.b":"इंजन चालू","seatbelt.y":"चेतावनी बत्ती",
  "stairs.a":"ऊपर का स्विच","stairs.b":"नीचे का स्विच","stairs.y":"सीढ़ी की बत्ती",
  "burglar.a":"अलार्म चालू","burglar.b":"दरवाज़ा खुला","burglar.y":"सायरन",
  "bell.a":"टाइमर: कालांश खत्म","bell.b":"कार्यालय का बटन","bell.y":"घंटी",
  "g.and":"एंड द्वार","g.or":"ऑर द्वार","g.not":"नॉट द्वार","g.xor":"एक्स-ऑर द्वार",
  "v.g":"द्वार","v.A":"A","v.B":"B","v.Y":"निर्गत Y","on":"चालू","off":"बंद",
  "t1":"निवेश A = {a} और B = {b} {g} में जाते हैं, इसलिए निर्गत Y = {y} है।",
  "t1n":"निवेश A = {a} {g} में जाता है, इसलिए निर्गत Y = {y} है।",
  "r.and":"एंड: Y = 1 केवल तब, जब A और B दोनों 1 हों।",
  "r.or":"ऑर: Y = 1 तब, जब A या B (या दोनों) 1 हो।",
  "r.not":"नॉट: Y, A का उलटा है (0 से 1, 1 से 0)।",
  "r.xor":"एक्स-ऑर: Y = 1 तब, जब A और B अलग-अलग हों।",
  "t3":"पूछिए: इस सत्यता सारणी की कितनी पंक्तियों में Y = 1 है? ({rows} में से {n}.) फिर कक्षा से बिना देखे सारणी भरवाइए।",
  "t4.seatbelt":"चेतावनी बत्ती नॉट का उपयोग करती है: बेल्ट न लगी हो (0) तो बत्ती जलती है (1)। असली कारों में सीट संवेदक और इंजन के साथ एंड भी जुड़ता है। हमेशा बेल्ट लगाएँ।",
  "t4.stairs":"दो-तरफ़ा स्विचों से सीढ़ी की बत्ती किसी भी स्विच को पलटने पर बदल जाती है: यही एक्स-ऑर है। यह परिपथ केवल लाइसेंसधारी बिजली मिस्त्री ही लगाए।",
  "t4.burglar":"सायरन तभी बजता है जब अलार्म चालू हो और दरवाज़ा खुले, इसलिए दिन में दरवाज़ा खोलने पर वह नहीं बजता।",
  "t4.bell":"घंटी तब बजती है जब टाइमर कालांश खत्म बताए या कोई कार्यालय का बटन दबाए: एक ही निवेश काफ़ी है।",
  "q1":"{g}, निवेश A = {a} और B = {b}. निर्गत Y क्या है?",
  "q1n":"{g}, निवेश A = {a}. निर्गत Y क्या है?",
  "q3":"एक तर्क परिपथ में {n} निवेश हैं। उसकी सत्यता सारणी में कितनी पंक्तियाँ होंगी?",
  "s3":"हर निवेश 0 या 1 हो सकता है, इसलिए हर नए निवेश से पंक्तियाँ दोगुनी होती हैं",
  "a3":"{m} पंक्तियाँ",
  "q4":"दो निवेश वाले {g} की सत्यता सारणी में कितनी पंक्तियाँ Y = 1 देती हैं?",
  "a4":"{m} पंक्तियाँ",
  "c.table":"सत्यता सारणी",
  "ex.pump":"🚿 बगीचे का छिड़काव पंप",
  "pump.a":"मिट्टी संवेदक गीला",
  "pump.b":"वर्षा संवेदक गीला",
  "pump.y":"पंप",
  "g.nand":"नैंड द्वार",
  "g.nor":"नॉर द्वार",
  "r.nand":"नैंड: Y = 0 केवल तब, जब A और B दोनों 1 हों (एंड के बाद नॉट)।",
  "r.nor":"नॉर: Y = 1 केवल तब, जब A और B दोनों 0 हों (ऑर के बाद नॉट)।",
  "t4.pump":"पंप नॉर का उपयोग करता है: वह तभी चलता है जब न मिट्टी संवेदक गीला हो, न वर्षा संवेदक, इसलिए बारिश के बाद पानी बर्बाद नहीं होता।",
  "t5":"नैंड और नॉर सार्वत्रिक द्वार हैं: एंड, ऑर और नॉट केवल नैंड द्वारों से (या केवल नॉर द्वारों से) बनाए जा सकते हैं। चिप अधिकतर नैंड द्वारों से बनती हैं।",
  "t6":"प्रोग्राम में यही तर्क संयुक्त शर्त है: 'यदि A और B तो …'। यहाँ A = {a}, B = {b}, इसलिए 'A और B' = {y}। प्रोग्राम ऐसी शर्तें लूप के अंदर रखते हैं।",
  "q6":"एक प्रोग्राम जाँचता है 'यदि (A और B) या C नहीं'। A = {a}, B = {b}, C = {c} पर क्या शर्त सही है?",
  "a6t":"सही (Y = 1)",
  "a6f":"गलत (Y = 0)",
  "q5":"{g} के दोनों निवेश जोड़ दिए गए हैं और निवेश A = {a} है। निर्गत Y क्या है?",
  "s5":"निवेश जोड़ने का अर्थ B = A; चूँकि A·A = A और A + A = A, द्वार Y = Ā देता है, यानी वह नॉट द्वार की तरह काम करता है"
 },
 te:{
   "sw.yn1":"1 (అవును, ఆన్)","sw.yn0":"0 (కాదు, ఆఫ్)","sw.rule_and":"A <b>మరియు</b> B రెండూ 1 అయినప్పుడే <b>ఆండ్</b> 1 ఇస్తుంది.","sw.rule_or":"A <b>లేదా</b> B (లేదా రెండూ) 1 అయినప్పుడు <b>ఆర్</b> 1 ఇస్తుంది.","sw.rule_not":"<b>నాట్</b> తన నివేశాన్ని తిప్పుతుంది: 0 అవుతుంది 1, 1 అవుతుంది 0.","sw.rule_xor":"A, B <b>వేర్వేరుగా</b> ఉన్నప్పుడే <b>ఎక్స్-ఆర్</b> 1 ఇస్తుంది.","sw.rule_nand":"<b>నాండ్</b> అంటే ఆండ్ తర్వాత తిప్పడం: A, B రెండూ 1 అయినప్పుడే 0 ఇస్తుంది.","sw.rule_nor":"<b>నార్</b> అంటే ఆర్ తర్వాత తిప్పడం: A, B రెండూ 0 అయినప్పుడే 1 ఇస్తుంది.","sw.ad1":"కంప్యూటర్ 0, 1 లను మాత్రమే వాడి సంఖ్యలను కూడుతుంది (<b>ద్విసంఖ్యా</b>). ఇక్కడ రెండు ఒంటి అంకెలను కూడుతుంది: {a} + {b}.","sw.ad2":"రెండు గేట్లు ఇది చేస్తాయి: ఎక్స్-ఆర్ గేట్ <b>మొత్తం</b> అంకెను ఇస్తుంది (అంకెలు వేర్వేరైతే 1), ఆండ్ గేట్ <b>బదిలీ</b> ఇస్తుంది (రెండూ 1 అయితే 1).","sw.adC":"మొత్తం = {s}, బదిలీ = {c}, కాబట్టి ద్విసంఖ్యలో {a} + {b} = <b>10</b>, అంటే రెండు (మామూలు కూడికలో \"1 బదిలీ\" లాగా).","sw.adS":"మొత్తం = {s}, బదిలీ = {c}, కాబట్టి ద్విసంఖ్యలో {a} + {b} = <b>{s}</b>, మామూలు సంఖ్యల్లో ఇది {s}.","sw.ad4":"ఇలాంటివి చాలా జతచేసి, ప్రతి బదిలీని తర్వాతి నిలువు వరుసకు పంపితే, ఒక చిప్ పెద్ద సంఖ్యలను కూడగలదు.","sw.adTry":"ప్రయత్నించు: రెండు నివేశాలనూ 1 చేసి, బదిలీ C 1 కావడం చూడు.","sw.dm1":"రెండు వేర్వేరు వలయాలు సరిగ్గా ఒకే పని చేయగలవు. ఇక్కడ A = {a}, B = {b}.","sw.dmNand":"<b>డి మోర్గాన్ నియమం</b>: \"నాట్ (A ఆండ్ B)\" అంటే \"(నాట్ A) ఆర్ (నాట్ B)\" తో సమానం. మొత్తాన్ని తిప్పితే ఆండ్ ఆర్‌గా మారుతుంది.","sw.dmNor":"<b>డి మోర్గాన్ నియమం</b>: \"నాట్ (A ఆర్ B)\" అంటే \"(నాట్ A) ఆండ్ (నాట్ B)\" తో సమానం. మొత్తాన్ని తిప్పితే ఆర్ ఆండ్‌గా మారుతుంది.","sw.dmChkNand":"సరిచూడు: A ఆండ్ B = {ab}, తిప్పితే = {y}. నాట్ A = {na}, నాట్ B = {nb}, వాటి ఆర్ = {g}. <b>రెండూ {y} ఇస్తాయి</b>, పట్టికలోని మొత్తం 4 వరుసల్లో సరిపోతాయి.","sw.dmChkNor":"సరిచూడు: A ఆర్ B = {ab}, తిప్పితే = {y}. నాట్ A = {na}, నాట్ B = {nb}, వాటి ఆండ్ = {g}. <b>రెండూ {y} ఇస్తాయి</b>, పట్టికలోని మొత్తం 4 వరుసల్లో సరిపోతాయి.","sw.dm4":"చిప్ తయారీదారులు దీనిని వాడి ఒకే రకమైన చౌక గేట్‌తో ఏ వలయాన్నైనా నిర్మిస్తారు.","sw.dmTry":"ప్రయత్నించు: నివేశాలను తిప్పి, రెండు వైపులా ఇంకా సరిపోతున్నాయో సరిచూడు.","sw.in1":"నివేశం A = {la}. నిర్గమం {ly}. ప్రతిదీ 1 (అవును, ఆన్) లేదా 0 (కాదు, ఆఫ్).","sw.in2":"నివేశం A = {la}, నివేశం B = {lb}. నిర్గమం {ly}. ప్రతిదీ 1 (అవును, ఆన్) లేదా 0 (కాదు, ఆఫ్).","sw.gate":"<b>తర్క ద్వారం</b> అంటే అవును/కాదు నిర్ణయం తీసుకునే చిన్న స్విచ్ వలయం.","sw.now1":"ఇప్పుడు A = {a}, కాబట్టి నిర్గమం <b>{yn}</b>: {ly} <b>{st}</b>.","sw.now2":"ఇప్పుడు A = {a}, B = {b}, కాబట్టి నిర్గమం <b>{yn}</b>: {ly} <b>{st}</b>.","sw.tab":"సత్య పట్టికలో (సాధ్యమైన ప్రతి నివేశం జాబితా) {n} వరుసలు ఉన్నాయి; వాటిలో {k} వరుసల్లో నిర్గమం 1.","sw.belt":"ఎప్పుడూ సీట్ బెల్ట్ పెట్టుకో.","sw.elec":"నిజమైన మెట్ల వైరింగ్‌ను లైసెన్స్ ఉన్న ఎలక్ట్రీషియన్ మాత్రమే అమర్చుతారు.","sw.try":"ప్రయత్నించు: నివేశాలను తిప్పి {ly} మారడం చూడు, సత్య పట్టికలో సరిపోయే వరుసను వెతుకు.",
  "ex.adder":"➕ ద్విసంఖ్యా అంకెల కూడిక: అర్ధ, పూర్ణ సంకలని","ex.demorgan":"🔁 డి మోర్గాన్ నియమాలు: మరియు, లేదా మార్పు","v.half":"అర్ధ సంకలని","v.full":"పూర్ణ సంకలని","v.bin":"ద్విసంఖ్యలో","v.law":"డి మోర్గాన్ నియమం","v.same":"రెండు వైపులా సమానమా?","v.yes4":"అవును, నాలుగు వరుసల్లో","c.half":"అర్ధ సంకలని: ఒక ⊕ ద్వారం, ఒక · ద్వారం","c.binary":"ద్విసంఖ్యలో","c.full":"పూర్ణ సంకలని సత్య పట్టిక","c.dm":"రెండు వలయాలు, ఒకే సత్య పట్టిక","ta.1":"అర్ధ సంకలని రెండు బిట్లు కూడుతుంది: మొత్తం S = A ⊕ B = {s}, బదిలీ C = A · B = {c}. కాబట్టి {a} + {b} కి బదిలీ {c}, మొత్తం {s}.","ta.2":"పూర్ణ సంకలని కుడి నిలువు వరుస నుంచి వచ్చే బదిలీని కూడా తీసుకుంటుంది. ఇక్కడ Cᵢₙ = 1 తో S = {s1}, Cₒᵤₜ = {c1}.","ta.3":"పూర్ణ సంకలనులను గొలుసుగా కలిపి, ప్రతి బయటి బదిలీని తర్వాతి దానికి ఇస్తే, మొత్తం ద్విసంఖ్యలను కూడే సంకలని వస్తుంది.","ta.4":"ప్రతి ప్రాసెసర్ అంకగణిత విభాగం ఇలాంటి సంకలనులతోనే తయారవుతుంది.","td.1":"డి మోర్గాన్: {L} = {R}. గీత విరగ్గొట్టి గుర్తు మార్చండి: మరియు యొక్క నిషేధం, నిషేధాల లేదా (తిరిగీ అంతే).","td.2":"A = {a}, B = {b} తో తనిఖీ: రెండు వలయాలూ {y} ఇస్తాయి. ప్రతి వరుసలోనూ రెండు వైపులా సమానమని సత్య పట్టిక చూపుతుంది.","td.3":"డి మోర్గాన్ నియమాలు బూలియన్ సమాసాలను సరళం చేస్తాయి, ఉదా. ¬(¬A · ¬B) = A + B.","td.4":"చిప్ రూపకర్తలు వీటితో చౌకైన నాండ్ ద్వారాలతోనే ఏ వలయాన్నైనా నిర్మిస్తారు.","qa1":"బోర్డుపై: పూర్ణ సంకలనిలో A = {a}, B = {b}, లోపలి బదిలీ 1. మొత్తం, బయటి బదిలీ కనుగొనండి.","qd1":"బోర్డుపై: A = {a}, B = {b} తో {L} కు డి మోర్గాన్ నియమం రెండు వైపులా లెక్కించండి.","ad1":"రెండు వైపులా = {y}","qa2":"4 బిట్ సంఖ్యలు {x}, {y} లను పూర్ణ సంకలనుల గొలుసుతో కూడండి. బదిలీలు చూపండి.","sa2":"కుడి నుంచి మొదలు, బదిలీ 0","qd2":"డి మోర్గాన్ లేదా బూలియన్ నియమాలతో {e} ను సరళం చేయండి.","sd2":"¬¬A = A, A + A·B = A","qa3":"అర్ధ సంకలనికి రెండు నిర్గమాలు ఎందుకు?","sa3a":"1 + 1 = 2 కు రెండు ద్విసంఖ్యా అంకెలు కావాలి: 10","sa3b":"S ఒకట్ల అంకె, C తర్వాతి వరుసకు బదిలీ","aa3":"ఒకటి మొత్తానికి, ఒకటి బదిలీకి",
  "name":"తర్క ద్వారాలు (ఆండ్, ఆర్, నాట్)",
  "fsub":"నివేశాలు, నిర్గమం 0 (ఆఫ్) లేదా 1 (ఆన్) మాత్రమే; ఆండ్‌కు అన్ని నివేశాలు 1 కావాలి, ఆర్‌కు కనీసం ఒకటి, నాట్ నివేశాన్ని తిప్పుతుంది, ఎక్స్-ఆర్‌కు రెండు నివేశాలు వేరుగా ఉండాలి",
  "idea":"తర్క ద్వారం అంటే అవును/కాదు నిర్ణయం తీసుకునే చిన్న స్విచ్ వలయం. దాని నివేశాలు, నిర్గమం 0 లేదా 1 మాత్రమే; సత్య పట్టిక ప్రతి నివేశ కలయికకు నిర్గమాన్ని చూపుతుంది. చాలా ద్వారాలు కలిసి కాలిక్యులేటర్లు, ఫోన్లు, కంప్యూటర్లను నడుపుతాయి.",
  "p.g":"ద్వారం","p.A":"నివేశం A","p.B":"నివేశం B",
  "ex.seatbelt":"💺 కారు సీట్ బెల్ట్ హెచ్చరిక","ex.stairs":"💡 రెండు స్విచ్‌ల మెట్ల దీపం","ex.burglar":"🚨 దొంగల అలారం","ex.bell":"🔔 బడి గంట టైమర్",
  "seatbelt.a":"బెల్ట్ పెట్టుకున్నారు","seatbelt.b":"ఇంజిన్ ఆన్","seatbelt.y":"హెచ్చరిక దీపం",
  "stairs.a":"పై స్విచ్","stairs.b":"కింది స్విచ్","stairs.y":"మెట్ల దీపం",
  "burglar.a":"అలారం ఆన్","burglar.b":"తలుపు తెరిచారు","burglar.y":"సైరన్",
  "bell.a":"టైమర్: పీరియడ్ ముగిసింది","bell.b":"కార్యాలయ బటన్","bell.y":"గంట",
  "g.and":"ఆండ్ గేట్","g.or":"ఆర్ గేట్","g.not":"నాట్ గేట్","g.xor":"ఎక్స్-ఆర్ గేట్",
  "v.g":"ద్వారం","v.A":"A","v.B":"B","v.Y":"నిర్గమం Y","on":"ఆన్","off":"ఆఫ్",
  "t1":"నివేశాలు A = {a}, B = {b} {g} లోకి వెళ్తాయి, కాబట్టి నిర్గమం Y = {y}.",
  "t1n":"నివేశం A = {a} {g} లోకి వెళ్తుంది, కాబట్టి నిర్గమం Y = {y}.",
  "r.and":"ఆండ్: A, B రెండూ 1 అయినప్పుడే Y = 1.",
  "r.or":"ఆర్: A లేదా B (లేదా రెండూ) 1 అయితే Y = 1.",
  "r.not":"నాట్: Y అనేది A కు వ్యతిరేకం (0 → 1, 1 → 0).",
  "r.xor":"ఎక్స్-ఆర్: A, B వేరువేరుగా ఉంటే Y = 1.",
  "t3":"అడగండి: ఈ సత్య పట్టికలో ఎన్ని వరుసల్లో Y = 1? ({rows} లో {n}.) తర్వాత చూడకుండా పట్టిక నింపమని తరగతిని అడగండి.",
  "t4.seatbelt":"హెచ్చరిక దీపం నాట్ వాడుతుంది: బెల్ట్ పెట్టుకోకపోతే (0) దీపం వెలుగుతుంది (1). నిజమైన కార్లలో సీటు సెన్సర్, ఇంజిన్‌తో ఆండ్ కూడా కలుపుతారు. ఎప్పుడూ బెల్ట్ పెట్టుకోండి.",
  "t4.stairs":"రెండు వైపుల స్విచ్‌లతో ఏ స్విచ్ తిప్పినా మెట్ల దీపం మారుతుంది: అదే ఎక్స్-ఆర్. ఈ వలయాన్ని లైసెన్స్ ఉన్న ఎలక్ట్రీషియన్ మాత్రమే అమర్చాలి.",
  "t4.burglar":"అలారం ఆన్‌లో ఉండి తలుపు తెరిచినప్పుడే సైరన్ మోగుతుంది, కాబట్టి పగటిపూట తలుపు తెరిస్తే మోగదు.",
  "t4.bell":"టైమర్ పీరియడ్ ముగిసిందని చెప్పినా లేదా ఎవరైనా కార్యాలయ బటన్ నొక్కినా గంట మోగుతుంది: ఒక్క నివేశం చాలు.",
  "q1":"{g}, నివేశాలు A = {a}, B = {b}. నిర్గమం Y ఎంత?",
  "q1n":"{g}, నివేశం A = {a}. నిర్గమం Y ఎంత?",
  "q3":"ఒక తర్క వలయానికి {n} నివేశాలు ఉన్నాయి. దాని సత్య పట్టికలో ఎన్ని వరుసలు ఉంటాయి?",
  "s3":"ప్రతి నివేశం 0 లేదా 1 కావచ్చు, కాబట్టి ప్రతి కొత్త నివేశంతో వరుసలు రెట్టింపు అవుతాయి",
  "a3":"{m} వరుసలు",
  "q4":"రెండు నివేశాల {g} సత్య పట్టికలో ఎన్ని వరుసలు Y = 1 ఇస్తాయి?",
  "a4":"{m} వరుసలు",
  "c.table":"సత్య పట్టిక",
  "ex.pump":"🚿 తోట నీటి పంపు",
  "pump.a":"నేల సెన్సర్ తడి",
  "pump.b":"వాన సెన్సర్ తడి",
  "pump.y":"పంపు",
  "g.nand":"నాండ్ గేట్",
  "g.nor":"నార్ గేట్",
  "r.nand":"నాండ్: A, B రెండూ 1 అయినప్పుడే Y = 0 (ఆండ్ తర్వాత నాట్).",
  "r.nor":"నార్: A, B రెండూ 0 అయినప్పుడే Y = 1 (ఆర్ తర్వాత నాట్).",
  "t4.pump":"పంపు నార్ వాడుతుంది: నేల సెన్సర్ గానీ వాన సెన్సర్ గానీ తడిగా లేనప్పుడే అది నడుస్తుంది, కాబట్టి వాన తర్వాత నీరు వృథా కాదు.",
  "t5":"నాండ్, నార్ సార్వత్రిక గేట్లు: ఆండ్, ఆర్, నాట్ అన్నింటినీ నాండ్ గేట్లతో మాత్రమే (లేదా నార్ గేట్లతో మాత్రమే) తయారు చేయవచ్చు. చిప్‌లు ఎక్కువగా నాండ్ గేట్లతో తయారవుతాయి.",
  "t6":"ప్రోగ్రామ్‌లో ఇదే తర్కం సంయుక్త షరతు: 'A మరియు B అయితే …'. ఇక్కడ A = {a}, B = {b}, కాబట్టి 'A మరియు B' = {y}. ప్రోగ్రాములు అలాంటి షరతులను లూప్‌ల లోపల ఉంచుతాయి.",
  "q6":"ఒక ప్రోగ్రామ్ '(A మరియు B) లేదా C కాదు' అయితే అని తనిఖీ చేస్తుంది. A = {a}, B = {b}, C = {c} అయితే షరతు నిజమా?",
  "a6t":"నిజం (Y = 1)",
  "a6f":"తప్పు (Y = 0)",
  "q5":"{g} రెండు నివేశాలను కలిపి, నివేశం A = {a} ఇచ్చారు. నిర్గమం Y ఎంత?",
  "s5":"నివేశాలు కలపడం అంటే B = A; A·A = A, A + A = A కాబట్టి గేట్ Y = Ā ఇస్తుంది, అంటే అది నాట్ గేట్‌లా పనిచేస్తుంది"
 },
 ta:{
   "sw.yn1":"1 (ஆம், இயக்கம்)","sw.yn0":"0 (இல்லை, அணைவு)","sw.rule_and":"A <b>உம்</b> B <b>உம்</b> இரண்டும் 1 ஆக இருந்தால் மட்டுமே <b>ஆண்ட்</b> 1 தரும்.","sw.rule_or":"A <b>அல்லது</b> B (அல்லது இரண்டும்) 1 ஆக இருந்தால் <b>ஆர்</b> 1 தரும்.","sw.rule_not":"<b>நாட்</b> தன் உள்ளீட்டைத் திருப்புகிறது: 0 ஆகிறது 1, 1 ஆகிறது 0.","sw.rule_xor":"A உம் B உம் <b>வேறுபட்டால்</b> மட்டுமே <b>எக்ஸ்-ஆர்</b> 1 தரும்.","sw.rule_nand":"<b>நாண்ட்</b> என்பது ஆண்ட் பிறகு திருப்புதல்: A உம் B உம் இரண்டும் 1 ஆக இருந்தால் மட்டுமே 0 தரும்.","sw.rule_nor":"<b>நார்</b> என்பது ஆர் பிறகு திருப்புதல்: A உம் B உம் இரண்டும் 0 ஆக இருந்தால் மட்டுமே 1 தரும்.","sw.ad1":"கணினி 0, 1 களை மட்டும் பயன்படுத்தி எண்களைக் கூட்டுகிறது (<b>இரும எண்</b>). இங்கே இரண்டு ஒற்றை இலக்கங்களைக் கூட்டுகிறது: {a} + {b}.","sw.ad2":"இரண்டு வாயில்கள் இதைச் செய்கின்றன: எக்ஸ்-ஆர் வாயில் <b>கூட்டுத்தொகை</b> இலக்கத்தைத் தருகிறது (இலக்கங்கள் வேறுபட்டால் 1), ஆண்ட் வாயில் <b>மிகை</b> தருகிறது (இரண்டும் 1 ஆனால் 1).","sw.adC":"கூட்டுத்தொகை = {s}, மிகை = {c}, எனவே இரும எண்ணில் {a} + {b} = <b>10</b>, அதாவது இரண்டு (சாதாரணக் கூட்டலில் \"1 மிகை\" போல).","sw.adS":"கூட்டுத்தொகை = {s}, மிகை = {c}, எனவே இரும எண்ணில் {a} + {b} = <b>{s}</b>, சாதாரண எண்களில் இது {s}.","sw.ad4":"இவை பலவற்றைச் சங்கிலியாக இணைத்து, ஒவ்வொரு மிகையையும் அடுத்த நெடுவரிசைக்கு அனுப்பினால், ஒரு சில்லு பெரிய எண்களைக் கூட்ட முடியும்.","sw.adTry":"செய்து பார்: இரண்டு உள்ளீடுகளையும் 1 ஆக்கி, மிகை C 1 ஆவதைப் பார்.","sw.dm1":"இரண்டு வெவ்வேறு சுற்றுகள் சரியாக ஒரே வேலையைச் செய்யலாம். இங்கே A = {a}, B = {b}.","sw.dmNand":"<b>டி மார்கன் விதி</b>: \"நாட் (A ஆண்ட் B)\" என்பது \"(நாட் A) ஆர் (நாட் B)\" க்குச் சமம். முழுவதையும் திருப்பினால் ஆண்ட் ஆர் ஆக மாறுகிறது.","sw.dmNor":"<b>டி மார்கன் விதி</b>: \"நாட் (A ஆர் B)\" என்பது \"(நாட் A) ஆண்ட் (நாட் B)\" க்குச் சமம். முழுவதையும் திருப்பினால் ஆர் ஆண்ட் ஆக மாறுகிறது.","sw.dmChkNand":"சரிபார்: A ஆண்ட் B = {ab}, திருப்பினால் = {y}. நாட் A = {na}, நாட் B = {nb}, அவற்றின் ஆர் = {g}. <b>இரண்டும் {y} தருகின்றன</b>, அட்டவணையின் 4 வரிசைகளிலும் ஒத்துப்போகின்றன.","sw.dmChkNor":"சரிபார்: A ஆர் B = {ab}, திருப்பினால் = {y}. நாட் A = {na}, நாட் B = {nb}, அவற்றின் ஆண்ட் = {g}. <b>இரண்டும் {y} தருகின்றன</b>, அட்டவணையின் 4 வரிசைகளிலும் ஒத்துப்போகின்றன.","sw.dm4":"சில்லு தயாரிப்பாளர்கள் இதைப் பயன்படுத்தி ஒரே வகை மலிவான வாயிலிலிருந்து எந்தச் சுற்றையும் உருவாக்குகிறார்கள்.","sw.dmTry":"செய்து பார்: உள்ளீடுகளைத் திருப்பி, இரு பக்கங்களும் இன்னும் ஒத்துப்போகின்றனவா என்று சரிபார்.","sw.in1":"உள்ளீடு A = {la}. வெளியீடு {ly}. ஒவ்வொன்றும் 1 (ஆம், இயக்கம்) அல்லது 0 (இல்லை, அணைவு).","sw.in2":"உள்ளீடு A = {la}, உள்ளீடு B = {lb}. வெளியீடு {ly}. ஒவ்வொன்றும் 1 (ஆம், இயக்கம்) அல்லது 0 (இல்லை, அணைவு).","sw.gate":"<b>தர்க்க வாயில்</b> என்பது ஆம்/இல்லை முடிவெடுக்கும் சிறிய சுவிட்ச் சுற்று.","sw.now1":"இப்போது A = {a}, எனவே வெளியீடு <b>{yn}</b>: {ly} <b>{st}</b>.","sw.now2":"இப்போது A = {a}, B = {b}, எனவே வெளியீடு <b>{yn}</b>: {ly} <b>{st}</b>.","sw.tab":"உண்மை அட்டவணையில் (சாத்தியமான ஒவ்வொரு உள்ளீட்டின் பட்டியல்) {n} வரிசைகள் உள்ளன; அவற்றில் {k} இல் வெளியீடு 1.","sw.belt":"எப்போதும் இருக்கைப் பட்டையை அணி.","sw.elec":"உண்மையான படிக்கட்டுக் கம்பி இணைப்பை உரிமம் பெற்ற மின்பணியாளர் மட்டுமே பொருத்துவார்.","sw.try":"செய்து பார்: உள்ளீடுகளைத் திருப்பி {ly} மாறுவதைப் பார், உண்மை அட்டவணையில் பொருந்தும் வரிசையைக் கண்டுபிடி.",
  "ex.adder":"➕ இரும இலக்கக் கூட்டல்: அரை, முழுக் கூட்டி","ex.demorgan":"🔁 டி மார்கன் விதிகள்: உம், அல்லது மாற்றம்","v.half":"அரைக் கூட்டி","v.full":"முழுக் கூட்டி","v.bin":"இருமத்தில்","v.law":"டி மார்கன் விதி","v.same":"இரு பக்கமும் சமமா?","v.yes4":"ஆம், நான்கு நிரைகளிலும்","c.half":"அரைக் கூட்டி: ஒரு ⊕ வாயில், ஒரு · வாயில்","c.binary":"இருமத்தில்","c.full":"முழுக் கூட்டியின் உண்மை அட்டவணை","c.dm":"இரண்டு சுற்றுகள், ஒரே உண்மை அட்டவணை","ta.1":"அரைக் கூட்டி இரண்டு பிட்களைக் கூட்டுகிறது: கூட்டுத்தொகை S = A ⊕ B = {s}, மீதம் C = A · B = {c}. எனவே {a} + {b} க்கு மீதம் {c}, கூட்டுத்தொகை {s}.","ta.2":"முழுக் கூட்டி வலது நிரலிலிருந்து வரும் மீதத்தையும் பெறுகிறது. இங்கு Cᵢₙ = 1 உடன் S = {s1}, Cₒᵤₜ = {c1}.","ta.3":"முழுக் கூட்டிகளைச் சங்கிலியாக இணைத்து, ஒவ்வொரு வெளி மீதத்தையும் அடுத்ததற்குத் தந்தால், முழு இரும எண்களைக் கூட்டும் கூட்டி கிடைக்கும்.","ta.4":"ஒவ்வொரு செயலியின் கணிதப் பிரிவும் இத்தகைய கூட்டிகளால் ஆனது.","td.1":"டி மார்கன்: {L} = {R}. கோட்டை உடை, குறியை மாற்று: உம் இன் மறுப்பு, மறுப்புகளின் அல்லது (மறுதலையாகவும்).","td.2":"A = {a}, B = {b} உடன் சோதி: இரு சுற்றுகளும் {y} தருகின்றன. ஒவ்வொரு நிரையிலும் இரு பக்கமும் சமம் என உண்மை அட்டவணை காட்டுகிறது.","td.3":"டி மார்கன் விதிகள் பூலியன் கோவைகளைச் சுருக்குகின்றன, எ.கா. ¬(¬A · ¬B) = A + B.","td.4":"சில்லு வடிவமைப்பாளர்கள் இவற்றால் மலிவான நாண்ட் வாயில்களை மட்டும் கொண்டு எந்தச் சுற்றையும் அமைக்கின்றனர்.","qa1":"பலகையில்: முழுக் கூட்டியில் A = {a}, B = {b}, உள்வரும் மீதம் 1. கூட்டுத்தொகை, வெளிச்செல்லும் மீதத்தைக் காண்க.","qd1":"பலகையில்: A = {a}, B = {b} உடன் {L} க்கான டி மார்கன் விதியின் இரு பக்கங்களையும் கணக்கிடுக.","ad1":"இரு பக்கமும் = {y}","qa2":"4 பிட் எண்கள் {x}, {y} ஐ முழுக் கூட்டிகளின் சங்கிலியால் கூட்டுக. மீதங்களைக் காட்டுக.","sa2":"வலமிருந்து தொடங்கு, மீதம் 0","qd2":"டி மார்கன் அல்லது பூலியன் விதிகளால் {e} ஐச் சுருக்குக.","sd2":"¬¬A = A, A + A·B = A","qa3":"அரைக் கூட்டிக்கு ஏன் இரண்டு வெளியீடுகள் தேவை?","sa3a":"1 + 1 = 2 க்கு இரண்டு இரும இலக்கங்கள் தேவை: 10","sa3b":"S ஒன்றுகள் இலக்கம், C அடுத்த நிரலுக்கான மீதம்","aa3":"ஒன்று கூட்டுத்தொகைக்கு, ஒன்று மீதத்துக்கு",
  "name":"தர்க்க வாயில்கள் (ஆண்ட், ஆர், நாட்)",
  "fsub":"உள்ளீடுகளும் வெளியீடும் 0 (அணைவு) அல்லது 1 (இயக்கம்) மட்டுமே; ஆண்ட் வாயிலுக்கு எல்லா உள்ளீடுகளும் 1 வேண்டும், ஆர் வாயிலுக்குக் குறைந்தது ஒன்று, நாட் வாயில் உள்ளீட்டைத் தலைகீழாக்கும், எக்ஸ்-ஆர் வாயிலுக்கு இரு உள்ளீடுகளும் வேறுபட வேண்டும்",
  "idea":"தர்க்க வாயில் என்பது ஆம்/இல்லை முடிவெடுக்கும் சிறிய சுவிட்ச் சுற்று. அதன் உள்ளீடுகளும் வெளியீடும் 0 அல்லது 1 மட்டுமே; உண்மை அட்டவணை ஒவ்வொரு உள்ளீட்டுக்கும் வெளியீட்டைக் காட்டுகிறது. பல வாயில்கள் சேர்ந்து கணிப்பான்கள், கைப்பேசிகள், கணினிகளை இயக்குகின்றன.",
  "p.g":"வாயில்","p.A":"உள்ளீடு A","p.B":"உள்ளீடு B",
  "ex.seatbelt":"💺 காரின் இருக்கை வார் எச்சரிக்கை","ex.stairs":"💡 இரண்டு சுவிட்ச் கொண்ட படிக்கட்டு விளக்கு","ex.burglar":"🚨 திருடர் எச்சரிக்கை மணி","ex.bell":"🔔 பள்ளி மணி நேரங்காட்டி",
  "seatbelt.a":"வார் அணிந்துள்ளார்","seatbelt.b":"இயந்திரம் இயக்கத்தில்","seatbelt.y":"எச்சரிக்கை விளக்கு",
  "stairs.a":"மேல் சுவிட்ச்","stairs.b":"கீழ் சுவிட்ச்","stairs.y":"படிக்கட்டு விளக்கு",
  "burglar.a":"எச்சரிக்கை இயக்கத்தில்","burglar.b":"கதவு திறந்தது","burglar.y":"சைரன்",
  "bell.a":"நேரங்காட்டி: பாடவேளை முடிந்தது","bell.b":"அலுவலகப் பொத்தான்","bell.y":"மணி",
  "g.and":"ஆண்ட் வாயில்","g.or":"ஆர் வாயில்","g.not":"நாட் வாயில்","g.xor":"எக்ஸ்-ஆர் வாயில்",
  "v.g":"வாயில்","v.A":"A","v.B":"B","v.Y":"வெளியீடு Y","on":"இயக்கம்","off":"அணைவு",
  "t1":"உள்ளீடுகள் A = {a}, B = {b} {g} க்குள் செல்கின்றன, எனவே வெளியீடு Y = {y}.",
  "t1n":"உள்ளீடு A = {a} {g} க்குள் செல்கிறது, எனவே வெளியீடு Y = {y}.",
  "r.and":"ஆண்ட்: A, B இரண்டும் 1 ஆக இருந்தால் மட்டுமே Y = 1.",
  "r.or":"ஆர்: A அல்லது B (அல்லது இரண்டும்) 1 ஆனால் Y = 1.",
  "r.not":"நாட்: Y என்பது A இன் எதிர் (0 → 1, 1 → 0).",
  "r.xor":"எக்ஸ்-ஆர்: A, B வேறுபட்டால் Y = 1.",
  "t3":"கேளுங்கள்: இந்த உண்மை அட்டவணையின் எத்தனை வரிசைகளில் Y = 1? ({rows} இல் {n}.) பிறகு பார்க்காமல் அட்டவணையை நிரப்ப வகுப்பைக் கேளுங்கள்.",
  "t4.seatbelt":"எச்சரிக்கை விளக்கு நாட் வாயிலைப் பயன்படுத்துகிறது: வார் அணியாவிட்டால் (0) விளக்கு எரிகிறது (1). உண்மையான கார்களில் இருக்கை உணரி, இயந்திரத்துடன் ஆண்ட் வாயிலும் சேர்க்கப்படுகிறது. எப்போதும் வார் அணியுங்கள்.",
  "t4.stairs":"இருவழிச் சுவிட்சுகளால் எந்தச் சுவிட்சைத் திருப்பினாலும் படிக்கட்டு விளக்கு மாறுகிறது: இதுவே எக்ஸ்-ஆர். இந்தச் சுற்றை உரிமம் பெற்ற மின் பணியாளர் மட்டுமே பொருத்த வேண்டும்.",
  "t4.burglar":"எச்சரிக்கை இயக்கத்தில் இருந்து கதவும் திறந்தால் மட்டுமே சைரன் ஒலிக்கும்; எனவே பகலில் கதவைத் திறந்தால் ஒலிக்காது.",
  "t4.bell":"நேரங்காட்டி பாடவேளை முடிந்தது என்றாலோ யாராவது அலுவலகப் பொத்தானை அழுத்தினாலோ மணி அடிக்கும்: ஒரு உள்ளீடே போதும்.",
  "q1":"{g}, உள்ளீடுகள் A = {a}, B = {b}. வெளியீடு Y என்ன?",
  "q1n":"{g}, உள்ளீடு A = {a}. வெளியீடு Y என்ன?",
  "q3":"ஒரு தர்க்கச் சுற்றுக்கு {n} உள்ளீடுகள் உள்ளன. அதன் உண்மை அட்டவணையில் எத்தனை வரிசைகள் இருக்கும்?",
  "s3":"ஒவ்வொரு உள்ளீடும் 0 அல்லது 1 ஆகலாம்; எனவே ஒவ்வொரு புதிய உள்ளீட்டுக்கும் வரிசைகள் இரு மடங்காகும்",
  "a3":"{m} வரிசைகள்",
  "q4":"இரு உள்ளீடு கொண்ட {g} இன் உண்மை அட்டவணையில் எத்தனை வரிசைகள் Y = 1 தரும்?",
  "a4":"{m} வரிசைகள்",
  "c.table":"உண்மை அட்டவணை",
  "ex.pump":"🚿 தோட்ட நீர்த் தெளிப்பு பம்ப்",
  "pump.a":"மண் உணரி ஈரம்",
  "pump.b":"மழை உணரி ஈரம்",
  "pump.y":"பம்ப்",
  "g.nand":"நாண்ட் வாயில்",
  "g.nor":"நார் வாயில்",
  "r.nand":"நாண்ட்: A, B இரண்டும் 1 ஆக இருந்தால் மட்டுமே Y = 0 (ஆண்ட் பின் நாட்).",
  "r.nor":"நார்: A, B இரண்டும் 0 ஆக இருந்தால் மட்டுமே Y = 1 (ஆர் பின் நாட்).",
  "t4.pump":"பம்ப் நார் வாயிலைப் பயன்படுத்துகிறது: மண் உணரியும் மழை உணரியும் ஈரமாக இல்லாதபோது மட்டுமே அது இயங்கும்; மழைக்குப் பின் நீர் வீணாகாது.",
  "t5":"நாண்ட், நார் பொது வாயில்கள்: ஆண்ட், ஆர், நாட் அனைத்தையும் நாண்ட் வாயில்களால் மட்டுமே (அல்லது நார் வாயில்களால் மட்டுமே) உருவாக்கலாம். சில்லுகள் பெரும்பாலும் நாண்ட் வாயில்களால் ஆனவை.",
  "t6":"நிரலில் இதே தர்க்கம் கூட்டு நிபந்தனை: 'A மற்றும் B என்றால் …'. இங்கே A = {a}, B = {b}, எனவே 'A மற்றும் B' = {y}. நிரல்கள் இத்தகைய நிபந்தனைகளைச் சுழற்சிகளுக்குள் வைக்கின்றன.",
  "q6":"ஒரு நிரல் '(A மற்றும் B) அல்லது C இல்லை' என்றால் எனச் சோதிக்கிறது. A = {a}, B = {b}, C = {c} எனில் நிபந்தனை உண்மையா?",
  "a6t":"உண்மை (Y = 1)",
  "a6f":"பொய் (Y = 0)",
  "q5":"{g} இன் இரு உள்ளீடுகளும் இணைக்கப்பட்டு உள்ளீடு A = {a}. வெளியீடு Y என்ன?",
  "s5":"உள்ளீடுகளை இணைத்தால் B = A; A·A = A, A + A = A என்பதால் வாயில் Y = Ā தருகிறது, அதாவது நாட் வாயிலாகச் செயல்படுகிறது"
 },
 kn:{
   "sw.yn1":"1 (ಹೌದು, ಚಾಲೂ)","sw.yn0":"0 (ಇಲ್ಲ, ಆರಿದೆ)","sw.rule_and":"A <b>ಮತ್ತು</b> B ಎರಡೂ 1 ಆದಾಗ ಮಾತ್ರ <b>ಆಂಡ್</b> 1 ಕೊಡುತ್ತದೆ.","sw.rule_or":"A <b>ಅಥವಾ</b> B (ಅಥವಾ ಎರಡೂ) 1 ಆದಾಗ <b>ಆರ್</b> 1 ಕೊಡುತ್ತದೆ.","sw.rule_not":"<b>ನಾಟ್</b> ತನ್ನ ಒಳಹರಿವನ್ನು ತಿರುಗಿಸುತ್ತದೆ: 0 ಆಗುತ್ತದೆ 1, 1 ಆಗುತ್ತದೆ 0.","sw.rule_xor":"A ಮತ್ತು B <b>ಬೇರೆ ಬೇರೆ</b> ಆದಾಗ ಮಾತ್ರ <b>ಎಕ್ಸ್-ಆರ್</b> 1 ಕೊಡುತ್ತದೆ.","sw.rule_nand":"<b>ನ್ಯಾಂಡ್</b> ಎಂದರೆ ಆಂಡ್ ನಂತರ ತಿರುಗಿಸುವುದು: A ಮತ್ತು B ಎರಡೂ 1 ಆದಾಗ ಮಾತ್ರ 0 ಕೊಡುತ್ತದೆ.","sw.rule_nor":"<b>ನಾರ್</b> ಎಂದರೆ ಆರ್ ನಂತರ ತಿರುಗಿಸುವುದು: A ಮತ್ತು B ಎರಡೂ 0 ಆದಾಗ ಮಾತ್ರ 1 ಕೊಡುತ್ತದೆ.","sw.ad1":"ಕಂಪ್ಯೂಟರ್ 0 ಮತ್ತು 1 ಗಳನ್ನು ಮಾತ್ರ ಬಳಸಿ ಸಂಖ್ಯೆಗಳನ್ನು ಕೂಡಿಸುತ್ತದೆ (<b>ದ್ವಿಮಾನ</b>). ಇಲ್ಲಿ ಎರಡು ಒಂಟಿ ಅಂಕಿಗಳನ್ನು ಕೂಡಿಸುತ್ತದೆ: {a} + {b}.","sw.ad2":"ಎರಡು ಗೇಟ್‌ಗಳು ಇದನ್ನು ಮಾಡುತ್ತವೆ: ಎಕ್ಸ್-ಆರ್ ಗೇಟ್ <b>ಮೊತ್ತ</b>ದ ಅಂಕಿ ಕೊಡುತ್ತದೆ (ಅಂಕಿಗಳು ಬೇರೆಯಾದರೆ 1), ಆಂಡ್ ಗೇಟ್ <b>ಒಯ್ಯುವಿಕೆ</b> ಕೊಡುತ್ತದೆ (ಎರಡೂ 1 ಆದರೆ 1).","sw.adC":"ಮೊತ್ತ = {s}, ಒಯ್ಯುವಿಕೆ = {c}, ಆದ್ದರಿಂದ ದ್ವಿಮಾನದಲ್ಲಿ {a} + {b} = <b>10</b>, ಅಂದರೆ ಎರಡು (ಸಾಮಾನ್ಯ ಕೂಡುವಿಕೆಯಲ್ಲಿ \"1 ಒಯ್ಯು\" ಎಂಬಂತೆ).","sw.adS":"ಮೊತ್ತ = {s}, ಒಯ್ಯುವಿಕೆ = {c}, ಆದ್ದರಿಂದ ದ್ವಿಮಾನದಲ್ಲಿ {a} + {b} = <b>{s}</b>, ಸಾಮಾನ್ಯ ಸಂಖ್ಯೆಗಳಲ್ಲಿ ಇದು {s}.","sw.ad4":"ಇಂತಹ ಅನೇಕವನ್ನು ಸರಪಳಿಯಾಗಿ ಜೋಡಿಸಿ, ಪ್ರತಿ ಒಯ್ಯುವಿಕೆಯನ್ನು ಮುಂದಿನ ಕಾಲಮ್‌ಗೆ ಕಳುಹಿಸಿದರೆ, ಒಂದು ಚಿಪ್ ದೊಡ್ಡ ಸಂಖ್ಯೆಗಳನ್ನು ಕೂಡಿಸಬಲ್ಲದು.","sw.adTry":"ಮಾಡಿ ನೋಡು: ಎರಡೂ ಒಳಹರಿವುಗಳನ್ನು 1 ಮಾಡಿ, ಒಯ್ಯುವಿಕೆ C 1 ಆಗುವುದನ್ನು ನೋಡು.","sw.dm1":"ಎರಡು ಬೇರೆ ಮಂಡಲಗಳು ನಿಖರವಾಗಿ ಒಂದೇ ಕೆಲಸ ಮಾಡಬಲ್ಲವು. ಇಲ್ಲಿ A = {a} ಮತ್ತು B = {b}.","sw.dmNand":"<b>ಡಿ ಮೋರ್ಗನ್ ನಿಯಮ</b>: \"ನಾಟ್ (A ಆಂಡ್ B)\" ಎಂಬುದು \"(ನಾಟ್ A) ಆರ್ (ನಾಟ್ B)\" ಗೆ ಸಮ. ಇಡೀದನ್ನು ತಿರುಗಿಸಿದರೆ ಆಂಡ್ ಆರ್ ಆಗುತ್ತದೆ.","sw.dmNor":"<b>ಡಿ ಮೋರ್ಗನ್ ನಿಯಮ</b>: \"ನಾಟ್ (A ಆರ್ B)\" ಎಂಬುದು \"(ನಾಟ್ A) ಆಂಡ್ (ನಾಟ್ B)\" ಗೆ ಸಮ. ಇಡೀದನ್ನು ತಿರುಗಿಸಿದರೆ ಆರ್ ಆಂಡ್ ಆಗುತ್ತದೆ.","sw.dmChkNand":"ಪರಿಶೀಲಿಸು: A ಆಂಡ್ B = {ab}, ತಿರುಗಿಸಿದರೆ = {y}. ನಾಟ್ A = {na}, ನಾಟ್ B = {nb}, ಅವುಗಳ ಆರ್ = {g}. <b>ಎರಡೂ {y} ಕೊಡುತ್ತವೆ</b>, ಕೋಷ್ಟಕದ ಎಲ್ಲಾ 4 ಸಾಲುಗಳಲ್ಲಿ ಹೊಂದುತ್ತವೆ.","sw.dmChkNor":"ಪರಿಶೀಲಿಸು: A ಆರ್ B = {ab}, ತಿರುಗಿಸಿದರೆ = {y}. ನಾಟ್ A = {na}, ನಾಟ್ B = {nb}, ಅವುಗಳ ಆಂಡ್ = {g}. <b>ಎರಡೂ {y} ಕೊಡುತ್ತವೆ</b>, ಕೋಷ್ಟಕದ ಎಲ್ಲಾ 4 ಸಾಲುಗಳಲ್ಲಿ ಹೊಂದುತ್ತವೆ.","sw.dm4":"ಚಿಪ್ ತಯಾರಕರು ಇದನ್ನು ಬಳಸಿ ಒಂದೇ ಬಗೆಯ ಅಗ್ಗದ ಗೇಟ್‌ನಿಂದ ಯಾವುದೇ ಮಂಡಲವನ್ನು ನಿರ್ಮಿಸುತ್ತಾರೆ.","sw.dmTry":"ಮಾಡಿ ನೋಡು: ಒಳಹರಿವುಗಳನ್ನು ತಿರುಗಿಸಿ, ಎರಡೂ ಬದಿಗಳು ಇನ್ನೂ ಹೊಂದುತ್ತವೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸು.","sw.in1":"ಒಳಹರಿವು A = {la}. ಹೊರಹರಿವು {ly}. ಪ್ರತಿಯೊಂದೂ 1 (ಹೌದು, ಚಾಲೂ) ಅಥವಾ 0 (ಇಲ್ಲ, ಆರಿದೆ).","sw.in2":"ಒಳಹರಿವು A = {la}, ಒಳಹರಿವು B = {lb}. ಹೊರಹರಿವು {ly}. ಪ್ರತಿಯೊಂದೂ 1 (ಹೌದು, ಚಾಲೂ) ಅಥವಾ 0 (ಇಲ್ಲ, ಆರಿದೆ).","sw.gate":"<b>ತರ್ಕ ಗೇಟ್</b> ಎಂದರೆ ಹೌದು/ಇಲ್ಲ ನಿರ್ಧಾರ ಮಾಡುವ ಸಣ್ಣ ಸ್ವಿಚ್ ಮಂಡಲ.","sw.now1":"ಈಗ A = {a}, ಆದ್ದರಿಂದ ಹೊರಹರಿವು <b>{yn}</b>: {ly} <b>{st}</b>.","sw.now2":"ಈಗ A = {a} ಮತ್ತು B = {b}, ಆದ್ದರಿಂದ ಹೊರಹರಿವು <b>{yn}</b>: {ly} <b>{st}</b>.","sw.tab":"ಸತ್ಯ ಕೋಷ್ಟಕದಲ್ಲಿ (ಸಾಧ್ಯವಿರುವ ಪ್ರತಿ ಒಳಹರಿವಿನ ಪಟ್ಟಿ) {n} ಸಾಲುಗಳಿವೆ; ಅವುಗಳಲ್ಲಿ {k} ರಲ್ಲಿ ಹೊರಹರಿವು 1.","sw.belt":"ಯಾವಾಗಲೂ ಸೀಟ್ ಬೆಲ್ಟ್ ಹಾಕಿಕೋ.","sw.elec":"ನಿಜವಾದ ಮೆಟ್ಟಿಲಿನ ವೈರಿಂಗ್ ಅನ್ನು ಪರವಾನಗಿ ಇರುವ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಮಾತ್ರ ಅಳವಡಿಸುತ್ತಾರೆ.","sw.try":"ಮಾಡಿ ನೋಡು: ಒಳಹರಿವುಗಳನ್ನು ತಿರುಗಿಸಿ {ly} ಬದಲಾಗುವುದನ್ನು ನೋಡು, ಸತ್ಯ ಕೋಷ್ಟಕದಲ್ಲಿ ಹೊಂದುವ ಸಾಲನ್ನು ಹುಡುಕು.",
  "ex.adder":"➕ ದ್ವಿಮಾನ ಅಂಕಿ ಕೂಡಿಸುವುದು: ಅರ್ಧ, ಪೂರ್ಣ ಸಂಕಲಕ","ex.demorgan":"🔁 ಡಿ ಮೋರ್ಗನ್ ನಿಯಮಗಳು: ಮತ್ತು, ಅಥವಾ ಅದಲುಬದಲು","v.half":"ಅರ್ಧ ಸಂಕಲಕ","v.full":"ಪೂರ್ಣ ಸಂಕಲಕ","v.bin":"ದ್ವಿಮಾನದಲ್ಲಿ","v.law":"ಡಿ ಮೋರ್ಗನ್ ನಿಯಮ","v.same":"ಎರಡೂ ಕಡೆ ಸಮವೇ?","v.yes4":"ಹೌದು, ನಾಲ್ಕೂ ಸಾಲುಗಳಲ್ಲಿ","c.half":"ಅರ್ಧ ಸಂಕಲಕ: ಒಂದು ⊕ ದ್ವಾರ, ಒಂದು · ದ್ವಾರ","c.binary":"ದ್ವಿಮಾನದಲ್ಲಿ","c.full":"ಪೂರ್ಣ ಸಂಕಲಕದ ಸತ್ಯ ಕೋಷ್ಟಕ","c.dm":"ಎರಡು ಮಂಡಲಗಳು, ಒಂದೇ ಸತ್ಯ ಕೋಷ್ಟಕ","ta.1":"ಅರ್ಧ ಸಂಕಲಕ ಎರಡು ಬಿಟ್ ಕೂಡಿಸುತ್ತದೆ: ಮೊತ್ತ S = A ⊕ B = {s}, ಒಯ್ಯುವಿಕೆ C = A · B = {c}. ಆದ್ದರಿಂದ {a} + {b} ಗೆ ಒಯ್ಯುವಿಕೆ {c}, ಮೊತ್ತ {s}.","ta.2":"ಪೂರ್ಣ ಸಂಕಲಕ ಬಲಗಡೆಯ ಕಾಲಮ್‌ನಿಂದ ಬರುವ ಒಯ್ಯುವಿಕೆಯನ್ನೂ ಪಡೆಯುತ್ತದೆ. ಇಲ್ಲಿ Cᵢₙ = 1 ನೊಂದಿಗೆ S = {s1}, Cₒᵤₜ = {c1}.","ta.3":"ಪೂರ್ಣ ಸಂಕಲಕಗಳನ್ನು ಸರಪಳಿಯಾಗಿ ಜೋಡಿಸಿ, ಪ್ರತಿ ಹೊರ ಒಯ್ಯುವಿಕೆಯನ್ನು ಮುಂದಿನದಕ್ಕೆ ಕೊಟ್ಟರೆ, ಪೂರ್ಣ ದ್ವಿಮಾನ ಸಂಖ್ಯೆಗಳನ್ನು ಕೂಡಿಸುವ ಸಂಕಲಕ ಸಿಗುತ್ತದೆ.","ta.4":"ಪ್ರತಿ ಪ್ರೊಸೆಸರ್‌ನ ಅಂಕಗಣಿತ ಘಟಕ ಇಂತಹ ಸಂಕಲಕಗಳಿಂದಲೇ ಆಗಿದೆ.","td.1":"ಡಿ ಮೋರ್ಗನ್: {L} = {R}. ಗೆರೆ ಮುರಿ, ಚಿಹ್ನೆ ಬದಲಿಸು: ಮತ್ತು ದ ನಿಷೇಧ ಎಂದರೆ ನಿಷೇಧಗಳ ಅಥವಾ (ತಿರುಗಿಯೂ ಹಾಗೆಯೇ).","td.2":"A = {a}, B = {b} ಯಿಂದ ಪರೀಕ್ಷಿಸಿ: ಎರಡೂ ಮಂಡಲಗಳು {y} ಕೊಡುತ್ತವೆ. ಪ್ರತಿ ಸಾಲಿನಲ್ಲೂ ಎರಡೂ ಕಡೆ ಸಮ ಎಂದು ಸತ್ಯ ಕೋಷ್ಟಕ ತೋರಿಸುತ್ತದೆ.","td.3":"ಡಿ ಮೋರ್ಗನ್ ನಿಯಮಗಳು ಬೂಲಿಯನ್ ಸಮೀಕರಣಗಳನ್ನು ಸರಳಗೊಳಿಸುತ್ತವೆ, ಉದಾ. ¬(¬A · ¬B) = A + B.","td.4":"ಚಿಪ್ ವಿನ್ಯಾಸಕರು ಇವುಗಳಿಂದ ಅಗ್ಗದ ನ್ಯಾಂಡ್ ದ್ವಾರಗಳಿಂದಲೇ ಯಾವುದೇ ಮಂಡಲ ನಿರ್ಮಿಸುತ್ತಾರೆ.","qa1":"ಫಲಕದಲ್ಲಿ: ಪೂರ್ಣ ಸಂಕಲಕದಲ್ಲಿ A = {a}, B = {b}, ಒಳಬರುವ ಒಯ್ಯುವಿಕೆ 1. ಮೊತ್ತ ಮತ್ತು ಹೊರಹೋಗುವ ಒಯ್ಯುವಿಕೆ ಕಂಡುಹಿಡಿಯಿರಿ.","qd1":"ಫಲಕದಲ್ಲಿ: A = {a}, B = {b} ಯೊಂದಿಗೆ {L} ಗೆ ಡಿ ಮೋರ್ಗನ್ ನಿಯಮದ ಎರಡೂ ಕಡೆ ಲೆಕ್ಕಿಸಿ.","ad1":"ಎರಡೂ ಕಡೆ = {y}","qa2":"4 ಬಿಟ್ ಸಂಖ್ಯೆಗಳು {x}, {y} ಯನ್ನು ಪೂರ್ಣ ಸಂಕಲಕಗಳ ಸರಪಳಿಯಿಂದ ಕೂಡಿಸಿ. ಒಯ್ಯುವಿಕೆಗಳನ್ನು ತೋರಿಸಿ.","sa2":"ಬಲದಿಂದ ಪ್ರಾರಂಭ, ಒಯ್ಯುವಿಕೆ 0","qd2":"ಡಿ ಮೋರ್ಗನ್ ಅಥವಾ ಬೂಲಿಯನ್ ನಿಯಮಗಳಿಂದ {e} ಸರಳಗೊಳಿಸಿ.","sd2":"¬¬A = A, A + A·B = A","qa3":"ಅರ್ಧ ಸಂಕಲಕಕ್ಕೆ ಎರಡು ನಿರ್ಗಮಗಳು ಏಕೆ ಬೇಕು?","sa3a":"1 + 1 = 2 ಗೆ ಎರಡು ದ್ವಿಮಾನ ಅಂಕಿಗಳು ಬೇಕು: 10","sa3b":"S ಏಕಸ್ಥಾನದ ಅಂಕಿ, C ಮುಂದಿನ ಕಾಲಮ್‌ಗೆ ಒಯ್ಯುವಿಕೆ","aa3":"ಒಂದು ಮೊತ್ತಕ್ಕೆ, ಒಂದು ಒಯ್ಯುವಿಕೆಗೆ",
  "name":"ತರ್ಕ ದ್ವಾರಗಳು (ಆಂಡ್, ಆರ್, ನಾಟ್)",
  "fsub":"ಒಳಹರಿವು ಮತ್ತು ಹೊರಹರಿವು 0 (ಆರಿದೆ) ಅಥವಾ 1 (ಚಾಲೂ) ಮಾತ್ರ; ಆಂಡ್‌ಗೆ ಎಲ್ಲಾ ಒಳಹರಿವು 1 ಬೇಕು, ಆರ್‌ಗೆ ಕನಿಷ್ಠ ಒಂದು, ನಾಟ್ ಒಳಹರಿವನ್ನು ತಿರುಗಿಸುತ್ತದೆ, ಎಕ್ಸ್-ಆರ್‌ಗೆ ಎರಡು ಒಳಹರಿವು ಬೇರೆಬೇರೆ ಇರಬೇಕು",
  "idea":"ತರ್ಕ ದ್ವಾರ ಎಂದರೆ ಹೌದು/ಇಲ್ಲ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳುವ ಸಣ್ಣ ಸ್ವಿಚ್ ಮಂಡಲ. ಅದರ ಒಳಹರಿವು ಮತ್ತು ಹೊರಹರಿವು 0 ಅಥವಾ 1 ಮಾತ್ರ; ಸತ್ಯ ಕೋಷ್ಟಕ ಪ್ರತಿ ಒಳಹರಿವಿನ ಸಂಯೋಜನೆಗೆ ಹೊರಹರಿವನ್ನು ತೋರಿಸುತ್ತದೆ. ಅನೇಕ ದ್ವಾರಗಳು ಸೇರಿ ಕ್ಯಾಲ್ಕುಲೇಟರ್, ಫೋನ್, ಕಂಪ್ಯೂಟರ್‌ಗಳನ್ನು ನಡೆಸುತ್ತವೆ.",
  "p.g":"ದ್ವಾರ","p.A":"ಒಳಹರಿವು A","p.B":"ಒಳಹರಿವು B",
  "ex.seatbelt":"💺 ಕಾರಿನ ಸೀಟ್ ಬೆಲ್ಟ್ ಎಚ್ಚರಿಕೆ","ex.stairs":"💡 ಎರಡು ಸ್ವಿಚ್‌ಗಳ ಮೆಟ್ಟಿಲು ದೀಪ","ex.burglar":"🚨 ಕಳ್ಳರ ಅಲಾರಂ","ex.bell":"🔔 ಶಾಲೆಯ ಗಂಟೆ ಟೈಮರ್",
  "seatbelt.a":"ಬೆಲ್ಟ್ ಹಾಕಿದೆ","seatbelt.b":"ಎಂಜಿನ್ ಚಾಲೂ","seatbelt.y":"ಎಚ್ಚರಿಕೆ ದೀಪ",
  "stairs.a":"ಮೇಲಿನ ಸ್ವಿಚ್","stairs.b":"ಕೆಳಗಿನ ಸ್ವಿಚ್","stairs.y":"ಮೆಟ್ಟಿಲು ದೀಪ",
  "burglar.a":"ಅಲಾರಂ ಚಾಲೂ","burglar.b":"ಬಾಗಿಲು ತೆರೆದಿದೆ","burglar.y":"ಸೈರನ್",
  "bell.a":"ಟೈಮರ್: ಅವಧಿ ಮುಗಿದಿದೆ","bell.b":"ಕಚೇರಿ ಗುಂಡಿ","bell.y":"ಗಂಟೆ",
  "g.and":"ಆಂಡ್ ಗೇಟ್","g.or":"ಆರ್ ಗೇಟ್","g.not":"ನಾಟ್ ಗೇಟ್","g.xor":"ಎಕ್ಸ್-ಆರ್ ಗೇಟ್",
  "v.g":"ದ್ವಾರ","v.A":"A","v.B":"B","v.Y":"ಹೊರಹರಿವು Y","on":"ಚಾಲೂ","off":"ಆರಿದೆ",
  "t1":"ಒಳಹರಿವು A = {a} ಮತ್ತು B = {b} {g} ಒಳಗೆ ಹೋಗುತ್ತವೆ, ಆದ್ದರಿಂದ ಹೊರಹರಿವು Y = {y}.",
  "t1n":"ಒಳಹರಿವು A = {a} {g} ಒಳಗೆ ಹೋಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಹೊರಹರಿವು Y = {y}.",
  "r.and":"ಆಂಡ್: A ಮತ್ತು B ಎರಡೂ 1 ಆದಾಗ ಮಾತ್ರ Y = 1.",
  "r.or":"ಆರ್: A ಅಥವಾ B (ಅಥವಾ ಎರಡೂ) 1 ಆದರೆ Y = 1.",
  "r.not":"ನಾಟ್: Y ಎಂಬುದು A ಯ ವಿರುದ್ಧ (0 → 1, 1 → 0).",
  "r.xor":"ಎಕ್ಸ್-ಆರ್: A ಮತ್ತು B ಬೇರೆಬೇರೆ ಆದರೆ Y = 1.",
  "t3":"ಕೇಳಿ: ಈ ಸತ್ಯ ಕೋಷ್ಟಕದ ಎಷ್ಟು ಸಾಲುಗಳಲ್ಲಿ Y = 1? ({rows} ರಲ್ಲಿ {n}.) ನಂತರ ನೋಡದೆ ಕೋಷ್ಟಕ ತುಂಬಲು ತರಗತಿಗೆ ಹೇಳಿ.",
  "t4.seatbelt":"ಎಚ್ಚರಿಕೆ ದೀಪ ನಾಟ್ ಬಳಸುತ್ತದೆ: ಬೆಲ್ಟ್ ಹಾಕದಿದ್ದರೆ (0) ದೀಪ ಉರಿಯುತ್ತದೆ (1). ನಿಜವಾದ ಕಾರುಗಳಲ್ಲಿ ಸೀಟ್ ಸಂವೇದಕ ಮತ್ತು ಎಂಜಿನ್ ಜೊತೆ ಆಂಡ್ ಕೂಡ ಸೇರಿಸುತ್ತಾರೆ. ಯಾವಾಗಲೂ ಬೆಲ್ಟ್ ಹಾಕಿ.",
  "t4.stairs":"ಎರಡು-ದಾರಿ ಸ್ವಿಚ್‌ಗಳಿಂದ ಯಾವುದೇ ಸ್ವಿಚ್ ತಿರುಗಿಸಿದರೂ ಮೆಟ್ಟಿಲು ದೀಪ ಬದಲಾಗುತ್ತದೆ: ಇದೇ ಎಕ್ಸ್-ಆರ್. ಈ ಮಂಡಲವನ್ನು ಪರವಾನಗಿ ಹೊಂದಿದ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಮಾತ್ರ ಅಳವಡಿಸಬೇಕು.",
  "t4.burglar":"ಅಲಾರಂ ಚಾಲೂ ಇದ್ದು ಬಾಗಿಲು ತೆರೆದಾಗ ಮಾತ್ರ ಸೈರನ್ ಮೊಳಗುತ್ತದೆ; ಆದ್ದರಿಂದ ಹಗಲಿನಲ್ಲಿ ಬಾಗಿಲು ತೆರೆದರೆ ಮೊಳಗುವುದಿಲ್ಲ.",
  "t4.bell":"ಟೈಮರ್ ಅವಧಿ ಮುಗಿದಿದೆ ಎಂದರೂ ಅಥವಾ ಯಾರಾದರೂ ಕಚೇರಿ ಗುಂಡಿ ಒತ್ತಿದರೂ ಗಂಟೆ ಬಾರಿಸುತ್ತದೆ: ಒಂದೇ ಒಳಹರಿವು ಸಾಕು.",
  "q1":"{g}, ಒಳಹರಿವು A = {a} ಮತ್ತು B = {b}. ಹೊರಹರಿವು Y ಏನು?",
  "q1n":"{g}, ಒಳಹರಿವು A = {a}. ಹೊರಹರಿವು Y ಏನು?",
  "q3":"ಒಂದು ತರ್ಕ ಮಂಡಲಕ್ಕೆ {n} ಒಳಹರಿವುಗಳಿವೆ. ಅದರ ಸತ್ಯ ಕೋಷ್ಟಕದಲ್ಲಿ ಎಷ್ಟು ಸಾಲುಗಳಿರುತ್ತವೆ?",
  "s3":"ಪ್ರತಿ ಒಳಹರಿವು 0 ಅಥವಾ 1 ಆಗಬಹುದು, ಆದ್ದರಿಂದ ಪ್ರತಿ ಹೊಸ ಒಳಹರಿವಿನೊಂದಿಗೆ ಸಾಲುಗಳು ಎರಡರಷ್ಟಾಗುತ್ತವೆ",
  "a3":"{m} ಸಾಲುಗಳು",
  "q4":"ಎರಡು ಒಳಹರಿವಿನ {g} ಸತ್ಯ ಕೋಷ್ಟಕದಲ್ಲಿ ಎಷ್ಟು ಸಾಲುಗಳು Y = 1 ಕೊಡುತ್ತವೆ?",
  "a4":"{m} ಸಾಲುಗಳು",
  "c.table":"ಸತ್ಯ ಕೋಷ್ಟಕ",
  "ex.pump":"🚿 ತೋಟದ ನೀರು ಸಿಂಪಡಿಸುವ ಪಂಪ್",
  "pump.a":"ಮಣ್ಣಿನ ಸಂವೇದಕ ಒದ್ದೆ",
  "pump.b":"ಮಳೆ ಸಂವೇದಕ ಒದ್ದೆ",
  "pump.y":"ಪಂಪ್",
  "g.nand":"ನ್ಯಾಂಡ್ ಗೇಟ್",
  "g.nor":"ನಾರ್ ಗೇಟ್",
  "r.nand":"ನ್ಯಾಂಡ್: A ಮತ್ತು B ಎರಡೂ 1 ಆದಾಗ ಮಾತ್ರ Y = 0 (ಆಂಡ್ ನಂತರ ನಾಟ್).",
  "r.nor":"ನಾರ್: A ಮತ್ತು B ಎರಡೂ 0 ಆದಾಗ ಮಾತ್ರ Y = 1 (ಆರ್ ನಂತರ ನಾಟ್).",
  "t4.pump":"ಪಂಪ್ ನಾರ್ ಬಳಸುತ್ತದೆ: ಮಣ್ಣಿನ ಸಂವೇದಕವೂ ಮಳೆ ಸಂವೇದಕವೂ ಒದ್ದೆಯಾಗಿಲ್ಲದಾಗ ಮಾತ್ರ ಅದು ಓಡುತ್ತದೆ; ಮಳೆಯ ನಂತರ ನೀರು ವ್ಯರ್ಥವಾಗುವುದಿಲ್ಲ.",
  "t5":"ನ್ಯಾಂಡ್ ಮತ್ತು ನಾರ್ ಸಾರ್ವತ್ರಿಕ ಗೇಟ್‌ಗಳು: ಆಂಡ್, ಆರ್, ನಾಟ್ ಎಲ್ಲವನ್ನೂ ನ್ಯಾಂಡ್ ಗೇಟ್‌ಗಳಿಂದ ಮಾತ್ರ (ಅಥವಾ ನಾರ್ ಗೇಟ್‌ಗಳಿಂದ ಮಾತ್ರ) ಮಾಡಬಹುದು. ಚಿಪ್‌ಗಳು ಹೆಚ್ಚಾಗಿ ನ್ಯಾಂಡ್ ಗೇಟ್‌ಗಳಿಂದ ಆಗಿವೆ.",
  "t6":"ಪ್ರೋಗ್ರಾಂನಲ್ಲಿ ಇದೇ ತರ್ಕ ಸಂಯುಕ್ತ ಷರತ್ತು: 'A ಮತ್ತು B ಆದರೆ …'. ಇಲ್ಲಿ A = {a}, B = {b}, ಆದ್ದರಿಂದ 'A ಮತ್ತು B' = {y}. ಪ್ರೋಗ್ರಾಂಗಳು ಇಂತಹ ಷರತ್ತುಗಳನ್ನು ಲೂಪ್ ಒಳಗೆ ಇಡುತ್ತವೆ.",
  "q6":"ಒಂದು ಪ್ರೋಗ್ರಾಂ '(A ಮತ್ತು B) ಅಥವಾ C ಅಲ್ಲ' ಆದರೆ ಎಂದು ಪರೀಕ್ಷಿಸುತ್ತದೆ. A = {a}, B = {b}, C = {c} ಆದರೆ ಷರತ್ತು ನಿಜವೇ?",
  "a6t":"ನಿಜ (Y = 1)",
  "a6f":"ಸುಳ್ಳು (Y = 0)",
  "q5":"{g} ನ ಎರಡೂ ಒಳಹರಿವುಗಳನ್ನು ಜೋಡಿಸಿ ಒಳಹರಿವು A = {a} ನೀಡಲಾಗಿದೆ. ಹೊರಹರಿವು Y ಏನು?",
  "s5":"ಒಳಹರಿವು ಜೋಡಿಸುವುದು ಎಂದರೆ B = A; A·A = A ಮತ್ತು A + A = A ಆದ್ದರಿಂದ ಗೇಟ್ Y = Ā ನೀಡುತ್ತದೆ, ಅಂದರೆ ಅದು ನಾಟ್ ಗೇಟ್‌ನಂತೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ"
 }
},
kw:{
  en:{nor:["nor gate","nor-gate"],nand:["nand"],law:["half adder","full adder","de morgan","nand gate","nor gate","universal gate","logic gate","logic circuit","truth table","and gate","or gate","not gate","xor gate","boolean","binary decision"],
    ex:{adder:["half adder", "full adder", "binary adder", "adder"],demorgan:["de morgan", "boolean algebra", "simplify"],pump:["sprinkler","garden pump","rain sensor","soil sensor"],seatbelt:["seat-belt","seat belt","seatbelt","buckle"],stairs:["staircase","stair light","two switches","two-way switch"],burglar:["burglar","intruder","security alarm"],bell:["school bell","bell timer","bell"]},
    lg:["half adder","full adder","de morgan","nand gate","nor gate","logic gate","logic circuit","truth table","and gate","or gate","not gate","xor gate","boolean"],
    and:[" and gate","and-gate"],or:[" or gate","or-gate"],not:[" not gate","not-gate"],xor:["xor","x-or","exclusive or","exclusive-or"]},
  es:{nor:["puerta nor","compuerta nor","no-o"],nand:["nand","no-y"],law:["semisumador","sumador completo","de morgan","puerta universal","puerta lógica","puertas lógicas","compuerta","tabla de verdad","booleana"],
    ex:{adder:["semisumador", "sumador completo"],demorgan:["de morgan"],pump:["bomba de riego","riego","aspersor"],seatbelt:["cinturón de seguridad","cinturón"],stairs:["escalera","dos interruptores"],burglar:["antirrobo","alarma contra ladrones","ladrón"],bell:["timbre","campana escolar"]},
    lg:["puerta nand","puerta nor","puerta lógica","puertas lógicas","compuerta","tabla de verdad"],
    and:["puerta and","compuerta and","lógica and","puerta y "],or:["puerta or","compuerta or","lógica or","puerta o "],not:["puerta not","compuerta not","lógica not","puerta no "],xor:["xor","o exclusiva"]},
  hi:{nor:["नॉर"],nand:["नैंड"],law:["अर्ध योजक","पूर्ण योजक","डी मॉर्गन","नैंड द्वार","नॉर द्वार","तर्क द्वार","लॉजिक गेट","सत्यता सारणी","एंड गेट","ऑर गेट","नॉट गेट","एंड द्वार","ऑर द्वार","नॉट द्वार"],
    ex:{adder:["अर्ध योजक", "पूर्ण योजक"],demorgan:["डी मॉर्गन"],pump:["बगीचे का पंप","छिड़काव","पंप"],seatbelt:["सीट बेल्ट","सीट-बेल्ट","बेल्ट"],stairs:["सीढ़ी","दो स्विच"],burglar:["चोर","सेंधमारी"],bell:["घंटी","स्कूल की घंटी"]},
    lg:["नैंड द्वार","नॉर द्वार","तर्क द्वार","लॉजिक गेट","सत्यता सारणी","एंड गेट","ऑर गेट","नॉट गेट","एंड द्वार","ऑर द्वार","नॉट द्वार","एक्स-ऑर"],
    and:["एंड गेट","एंड द्वार"],or:["ऑर गेट","ऑर द्वार"],not:["नॉट गेट","नॉट द्वार"],xor:["एक्स-ऑर","एक्सऑर"]},
  te:{nor:["నార్"],nand:["నాండ్"],law:["అర్ధ సంకలని","పూర్ణ సంకలని","డి మోర్గాన్","నాండ్ గేట్","నార్ గేట్","తర్క ద్వార","లాజిక్ గేట్","సత్య పట్టిక","ఆండ్ గేట్","ఆర్ గేట్","నాట్ గేట్"],
    ex:{adder:["అర్ధ సంకలని", "పూర్ణ సంకలని"],demorgan:["డి మోర్గాన్"],pump:["తోట పంపు","పంపు"],seatbelt:["సీట్ బెల్ట్","బెల్ట్"],stairs:["మెట్ల","రెండు స్విచ్"],burglar:["దొంగల","దొంగ"],bell:["బడి గంట","గంట"]},
    lg:["నాండ్ గేట్","నార్ గేట్","తర్క ద్వార","లాజిక్ గేట్","సత్య పట్టిక","ఆండ్ గేట్","ఆర్ గేట్","నాట్ గేట్","ఎక్స్-ఆర్"],
    and:["ఆండ్ గేట్"],or:["ఆర్ గేట్"],not:["నాట్ గేట్"],xor:["ఎక్స్-ఆర్","ఎక్స్ఆర్"]},
  ta:{nor:["நார்"],nand:["நாண்ட்"],law:["அரைக் கூட்டி","முழுக் கூட்டி","டி மார்கன்","நாண்ட் வாயில்","நார் வாயில்","தர்க்க வாயில்","லாஜிக் கேட்","உண்மை அட்டவணை","ஆண்ட் வாயில்","ஆர் வாயில்","நாட் வாயில்"],
    ex:{adder:["அரைக் கூட்டி", "முழுக் கூட்டி"],demorgan:["டி மார்கன்"],pump:["தோட்ட பம்ப்","பம்ப்"],seatbelt:["இருக்கை வார்","சீட் பெல்ட்"],stairs:["படிக்கட்டு","இரண்டு சுவிட்ச்"],burglar:["திருடர்","திருடன்"],bell:["பள்ளி மணி","மணி"]},
    lg:["நாண்ட் வாயில்","நார் வாயில்","தர்க்க வாயில்","லாஜிக் கேட்","உண்மை அட்டவணை","ஆண்ட் வாயில்","ஆர் வாயில்","நாட் வாயில்","எக்ஸ்-ஆர்"],
    and:["ஆண்ட் வாயில்","ஆண்ட் கேட்"],or:["ஆர் வாயில்","ஆர் கேட்"],not:["நாட் வாயில்","நாட் கேட்"],xor:["எக்ஸ்-ஆர்","எக்ஸ்ஆர்"]},
  kn:{nor:["ನಾರ್"],nand:["ನ್ಯಾಂಡ್"],law:["ಅರ್ಧ ಸಂಕಲಕ","ಪೂರ್ಣ ಸಂಕಲಕ","ಡಿ ಮೋರ್ಗನ್","ನ್ಯಾಂಡ್ ಗೇಟ್","ನಾರ್ ಗೇಟ್","ತರ್ಕ ದ್ವಾರ","ಲಾಜಿಕ್ ಗೇಟ್","ಸತ್ಯ ಕೋಷ್ಟಕ","ಆಂಡ್ ಗೇಟ್","ಆರ್ ಗೇಟ್","ನಾಟ್ ಗೇಟ್"],
    ex:{adder:["ಅರ್ಧ ಸಂಕಲಕ", "ಪೂರ್ಣ ಸಂಕಲಕ"],demorgan:["ಡಿ ಮೋರ್ಗನ್"],pump:["ತೋಟದ ಪಂಪ್","ಪಂಪ್"],seatbelt:["ಸೀಟ್ ಬೆಲ್ಟ್","ಬೆಲ್ಟ್"],stairs:["ಮೆಟ್ಟಿಲು","ಎರಡು ಸ್ವಿಚ್"],burglar:["ಕಳ್ಳರ","ಕಳ್ಳ"],bell:["ಶಾಲೆಯ ಗಂಟೆ","ಗಂಟೆ"]},
    lg:["ನ್ಯಾಂಡ್ ಗೇಟ್","ನಾರ್ ಗೇಟ್","ತರ್ಕ ದ್ವಾರ","ಲಾಜಿಕ್ ಗೇಟ್","ಸತ್ಯ ಕೋಷ್ಟಕ","ಆಂಡ್ ಗೇಟ್","ಆರ್ ಗೇಟ್","ನಾಟ್ ಗೇಟ್","ಎಕ್ಸ್-ಆರ್"],
    and:["ಆಂಡ್ ಗೇಟ್"],or:["ಆರ್ ಗೇಟ್"],not:["ನಾಟ್ ಗೇಟ್"],xor:["ಎಕ್ಸ್-ಆರ್","ಎಕ್ಸ್ಆರ್"]}
}
});
})(window.TB);
