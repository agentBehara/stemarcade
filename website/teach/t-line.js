// Straight-Line Graphs — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='line', tx=TB.tr(ID);
// the same line written in four forms (choice param; anything unknown → slope-intercept)
const FORMS=['y = mx + c','y − y₁ = m(x − x₁)','x/a + y/b = 1','x cos ω + y sin ω = p'];
const fi=v=>Math.max(0,FORMS.indexOf(v));
const sg=v=>v<0?'−'+fmt(-v):fmt(v), br=v=>v<0?'('+sg(v)+')':fmt(v);
// normal form of y = mx + c:  x cos ω + y sin ω = p  (p ≥ 0)
const nform=(m,c)=>{ const n=Math.sqrt(1+m*m), s=c<0?-1:1, cw=-m/n*s, sw=1/n*s; let w=Math.atan2(sw,cw)/RAD; if(w<0) w+=360; return {cw,sw,p:Math.abs(c)/n,w}; };
function formEq(f,p,r){ if(f===1) return `y − ${br(r.y)} = ${br(p.m)}(x − ${br(p.x)})`;
  if(f===2) return r.ok2?`x/${br(r.a)} + y/${br(p.c)} = 1`:'—';
  if(f===3) return `${br(+r.N.cw.toFixed(3))}x + ${br(+r.N.sw.toFixed(3))}y = ${fmt(r.N.p,3)}`;
  return `y = ${fmt(p.m)}x + ${fmt(p.c)}`; }   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const PL=['—','∥','⊥','▦'], pli=v=>Math.max(0,PL.indexOf(v));   // partner line: none, parallel, perpendicular, a second plan given as a table
TB.topic({
id:ID, subj:'math', ord:2, short:"y = mx + c",
route:[{re:'and a (parallel|perpendicular) line|perpendicular line through the point|equation with plan b|plan b given as a table|y una recta (paralela|perpendicular)|ecuación con el plan dado en una tabla|रेखा और (समांतर|लंब) रेखा|समीकरण की तुलना मानों की सारणी|రేఖ, (సమాంతర|లంబ) రేఖ|సమీకరణాన్ని విలువల పట్టికతో|கோடு, (இணைகோடு|செங்குத்துக் கோடு)|சமன்பாட்டை மதிப்புகளின் அட்டவணையுடன்|ರೇಖೆ ಮತ್ತು (ಸಮಾಂತರ|ಲಂಬ) ರೇಖೆ|ಸಮೀಕರಣವನ್ನು ಮೌಲ್ಯಗಳ ಕೋಷ್ಟಕ',s:24},{kw:'fwb',s:6},{kw:'nfw',s:30}],   // the name of a form of the line (point-slope, intercept, normal form) beats Tangents & Normals
hint:[],   // unit kinds in a prompt that point here (shared number parser: mass, force, speed, angle, volt, ohm, amp, pressure, volume, length)
formula:'y = m·x + c',
params:{ m:{l:'p.m',u:'',min:-50,max:500,step:0.1}, c:{l:'p.c',u:'',min:-100,max:2000,step:1}, x:{l:'p.x',u:'',min:0,max:100,step:1}, form:{l:'p.form',choice:FORMS}, pl:{l:'p.pl',choice:PL} },
examples:[
  {id:'taxi',set:{m:12,c:40,x:10,pl:'—'},yu:''},
  {id:'phone',set:{m:15,c:199,x:8,pl:'—'},yu:''},
  {id:'save',set:{m:200,c:500,x:12,pl:'—'},yu:''},
  {id:'temp',set:{m:1.8,c:32,x:37,pl:'—'},yu:'°F'}
],
calc(p){ const m=+p.m||0, c=+p.c||0, ok2=Math.abs(m)>1e-12&&Math.abs(c)>1e-12; const pl=pli(p.pl), m2=m*1.25, c2=c*0.5, pm=Math.abs(m)>1e-12?-1/m:NaN;
  return {y:m*p.x+c,f:fi(p.form),ok2,a:ok2?-c/m:NaN,N:nform(m,c),pl,m2,c2,pm}; },
vals(p,r,ex){ const xu=exT(this,ex,'xu'), xu1=exT(this,ex,'xu1'); return [[tx('v.m'),tx('per',{m:fmt(p.m),u:xu1})],[tx('v.c'),fmt(p.c)+(ex.yu?' '+ex.yu:'')],['x',fmt(p.x)+' '+xu],['y = m·x + c',`${fmt(p.m)} × ${fmt(p.x)} + ${fmt(p.c)}`],[exT(this,ex,'yl'),fmt(r.y)+(ex.yu?' '+ex.yu:'')],[tx('v.form'),r.f===2&&!r.ok2?tx('noint'):formEq(r.f,p,r)]].concat(r.f===3?[['p, ω',fmt(r.N.p,3)+', '+fmt(r.N.w,1)+'°']]:r.f===2&&r.ok2?[['a, b',fmt(r.a)+', '+fmt(p.c)]]:[]); },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], f=v=>String(fmt(v)).replace('-','−'), N=v=>+String(fmt(v)).replace(/,/g,''), eq=(x,res)=>Math.abs(x-N(res))<1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,o)=>tx('sw.'+k,o);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const m=f(p.m), c=f(p.c), x=f(p.x), y=f(r.y), yv=eq(N(p.m)*N(p.x)+N(p.c),r.y);
  out.push(S('ex.'+ex.id,{m,c,x}));
  out.push(S('idea'));
  out.push(S('ans.'+ex.id,{m,x,c,q:yv,y})+(p.m<0?' '+S('slopeNeg'):p.m===0?' '+S('slopeZero'):'')+(r.y<0&&ex.id!=='temp'?' '+S('negAns'):''));
  if(!r.f&&!r.pl) out.push(S('table',{c,y1:String(fmt(p.m+p.c,2)).replace('-','−'),y2:String(fmt(2*p.m+p.c,2)).replace('-','−'),m}));
  if(r.f===1) out.push(S('pointSlope',{yy:f(r.y),m,x,y}));
  else if(r.f===2) out.push(r.ok2?S('intercepts',{a:f(r.a),c}):S('noIntercepts'));
  else if(r.f===3) out.push(S('normal',{p:fmt(r.N.p,3),w:fmt(r.N.w,1)}));
  if(r.pl===1) out.push(S('parallel',{m}));
  else if(r.pl===2) out.push(isFinite(r.pm)?S('perp',{m,q:eq(-1/N(p.m),r.pm),pm:String(fmt(r.pm,3)).replace('-','−')}):S('perpFlat'));
  else if(r.pl===3) out.push(S('planB',{c2:f(r.c2),m2:f(r.m2)})+' '+(isFinite((r.c2-p.c)/(p.m-r.m2))?S('cross',{xe:f((r.c2-p.c)/(p.m-r.m2))}):S('noCross')));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const T=this.talk0(p,r,ex), y=r.y, o={x:fmt(p.x),y:fmt(y),y1:fmt(y+1),m:fmt(p.m),c:fmt(p.c),xl:exT(this,ex,'xl'),yl:exT(this,ex,'yl'),pm:fmt(r.pm,3),m2:fmt(r.m2),c2:fmt(r.c2),xe:isFinite((r.c2-p.c)/(p.m-r.m2))?fmt((r.c2-p.c)/(p.m-r.m2)):'—'};
  T.push(tx('t6',o),tx('t7',o),tx('t9',{xl:o.xl,yl:o.yl,m:o.m,c:o.c,u:exT(this,ex,'xu1')})); if(r.pl) T.push(tx(['','t8.p','t8.q','t8.t'][r.pl],o)); return T; },
talk0(p,r,ex){ return [tx('t1',{c:fmt(p.c),extra:ex.id==='taxi'?tx('t1.taxi'):ex.id==='temp'?tx('t1.temp'):''}),tx('t2',{u:exT(this,ex,'xu1'),m:fmt(p.m)}),tx('t3',{x:fmt(p.x),m:fmt(p.m),c:fmt(p.c),y:fmt(r.y)}),
  tx(ex.id==='temp'?'t4.temp':'t4.other'),
  r.f===1?tx('t5.1',{x:fmt(p.x),y:fmt(r.y),m:fmt(p.m),e:formEq(1,p,r)}):r.f===2?(r.ok2?tx('t5.2',{a:fmt(r.a),b:fmt(p.c),e:formEq(2,p,r)}):tx('noint')):r.f===3?tx('t5.3',{p:fmt(r.N.p,3),w:fmt(r.N.w,1),e:formEq(3,p,r)}):tx('t5.0')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky);
  const nice=v=>{ const e=Math.pow(10,Math.floor(Math.log10(v))), f=v/e; return (f<=1?1:f<=2?2:f<=5?5:10)*e; };
  const gx=110,gy=470,gw=600,gh=400, NF=r.N, F=[NF.p*NF.cw,NF.p*NF.sw];
  const xs=nice(Math.max(p.x*1.25,10)/5), xm=xs*5, yvals=[p.c,p.m*xm+p.c,0], ys=nice(((Math.max(...yvals)-Math.min(...yvals,0))||1)/5), ymin=Math.floor(Math.min(...yvals,0)/ys)*ys, ymax=ymin+Math.ceil((Math.max(...yvals)-ymin)/ys+0.0001)*ys;
  const X=x=>gx+gw*x/xm, Y=y=>gy-gh*(y-ymin)/(ymax-ymin);
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let i=0;i<=10;i++){ c.beginPath(); c.moveTo(gx+gw*i/10,gy); c.lineTo(gx+gw*i/10,gy-gh); c.stroke(); c.beginPath(); c.moveTo(gx,gy-gh*i/10); c.lineTo(gx+gw,gy-gh*i/10); c.stroke(); }
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,Y(ymin)); c.moveTo(gx,Y(0)); c.lineTo(gx+gw,Y(0)); c.stroke();
  c.fillStyle=THEME.ink; c.font='700 14px '+CF; c.textAlign='center';
  for(let i=0;i<=5;i++){ c.fillText(fmt(xs*i),X(xs*i),Y(0)+22); } c.textAlign='right'; for(let v=ymin;v<=ymax+1e-9;v+=ys){ c.fillText(fmt(v),gx-8,Y(v)+5); }
  c.textAlign='center'; c.font='800 16px '+CF; c.fillText(exT(this,ex,'xl')+' →',gx+gw/2,gy+48,gw); c.save(); c.translate(gx-70,gy-gh/2); c.rotate(-Math.PI/2); c.fillText(exT(this,ex,'yl')+' →',0,0,gh); c.restore();
  // line drawn progressively
  const ph=(t%7)/7, k=clamp(ph/0.55,0,1), xe=xm*k;
  c.save(); c.beginPath(); c.rect(gx-12,gy-gh-12,gw+24,gh+24); c.clip();
  c.strokeStyle=THEME.vel; c.lineWidth=5; c.beginPath(); c.moveTo(X(0),Y(p.c)); c.lineTo(X(xe),Y(p.m*xe+p.c)); c.stroke();
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(0),Y(p.c),8,0,7); c.fill(); label(c,'c = '+fmt(p.c),X(0)+70,Y(p.c)-(p.m>=0?-26:26),THEME.gold);
  // slope triangle at x=1..2 scaled step
  const st=Math.max(1,Math.round(xm/8)), x1=xm*0.2; if(k>0.5){ c.strokeStyle=THEME.force; c.lineWidth=3; c.setLineDash([6,5]); c.beginPath(); c.moveTo(X(x1),Y(p.m*x1+p.c)); c.lineTo(X(x1+st),Y(p.m*x1+p.c)); c.lineTo(X(x1+st),Y(p.m*(x1+st)+p.c)); c.stroke(); c.setLineDash([]);
    label(c,tx('c.across',{n:st}),X(x1+st/2),Y(p.m*x1+p.c)+(p.m>=0?22:-22),THEME.force,14); label(c,tx('c.up',{d:(p.m*st>=0?'+':'')+fmt(p.m*st)}),X(x1+st)+12,Y(p.m*(x1+st/2)+p.c),THEME.force,14,'left'); }
  if(k>=1){ c.fillStyle=THEME.force; c.beginPath(); c.arc(X(p.x),Y(r.y),9,0,7); c.fill(); c.setLineDash([5,5]); c.strokeStyle=THEME.force; c.lineWidth=2; c.beginPath(); c.moveTo(X(p.x),Y(0)); c.lineTo(X(p.x),Y(r.y)); c.lineTo(gx,Y(r.y)); c.stroke(); c.setLineDash([]); label(c,r.f===1?`(x₁, y₁) = (${fmt(p.x)}, ${fmt(r.y)})`:`x = ${fmt(p.x)} → y = ${fmt(r.y)}`,X(p.x),Y(r.y)-26,THEME.ink); }
  // a second, bigger slope triangle: similar triangles give the same rise ÷ run anywhere on the line
  if(k>0.5){ const x2=xm*0.55, s2=2*st; c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.setLineDash([4,4]); c.beginPath(); c.moveTo(X(x2),Y(p.m*x2+p.c)); c.lineTo(X(x2+s2),Y(p.m*x2+p.c)); c.lineTo(X(x2+s2),Y(p.m*(x2+s2)+p.c)); c.stroke(); c.setLineDash([]);
    label(c,tx('c.sim',{a:fmt(p.m*s2),b:s2,m:fmt(p.m)}),X(x2+s2)+10,Y(p.m*(x2+s2/2)+p.c)+(p.m>=0?26:-26),THEME.gold,13,'left'); }
  if(r.pl&&k>=1){ c.lineWidth=3.5;
    if(r.pl===1){ const cc=p.c+ (ymax-ymin)*0.25; c.strokeStyle=THEME.good; c.beginPath(); c.moveTo(X(0),Y(cc)); c.lineTo(X(xm),Y(p.m*xm+cc)); c.stroke(); label(c,tx('c.par',{m:fmt(p.m)}),X(xm*0.3),Y(p.m*xm*0.3+cc)-20,THEME.good,14); }
    else if(r.pl===2&&isFinite(r.pm)){ const pm=r.pm; c.strokeStyle=THEME.good; c.beginPath(); c.moveTo(X(0),Y(r.y-pm*p.x)); c.lineTo(X(xm),Y(r.y+pm*(xm-p.x))); c.stroke(); label(c,tx('c.perp',{m:fmt(p.m),n:fmt(pm,3)}),X(Math.max(p.x*0.5,xm*0.1)),Y(r.y+pm*(Math.max(p.x*0.5,xm*0.1)-p.x))-20,THEME.good,14); }
    else if(r.pl===3){ for(let i=0;i<=4;i++){ const xx=xm*i/4; c.fillStyle=THEME.good; c.beginPath(); c.arc(X(xx),Y(r.m2*xx+r.c2),7,0,7); c.fill(); } } }
  // the extra marks of the chosen form: the x-intercept, or the normal from the origin
  if(r.f===2&&r.ok2&&r.a>=0&&r.a<=xm){ c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(r.a),Y(0),8,0,7); c.fill(); label(c,'a = '+fmt(r.a),X(r.a)+(p.m<0?40:-40),Y(0)-20,THEME.gold); }
  if(r.f===3&&F[0]>=0&&F[0]<=xm&&F[1]>=ymin&&F[1]<=ymax&&NF.p*gw/xm>12){ const k2=t>=999?1:clamp((ph-0.55)/0.2,0,1), fx=X(F[0]*k2), fy=Y(F[1]*k2);
    c.strokeStyle=THEME.good; c.lineWidth=3; c.setLineDash([8,6]); c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(fx,fy); c.stroke(); c.setLineDash([]);
    if(k2>=1&&Math.abs((gw/xm)/(gh/(ymax-ymin))-1)<0.08){ const ux=NF.cw, uy=NF.sw, q=13; c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(fx-ux*q,fy+uy*q); c.lineTo(fx-ux*q-uy*q,fy+uy*q-ux*q); c.lineTo(fx-uy*q,fy-ux*q); c.stroke(); }
    c.fillStyle=THEME.good; c.beginPath(); c.arc(X(0),Y(0),6,0,7); c.fill(); label(c,'p = '+fmt(NF.p,3),(X(0)+fx)/2+40,(Y(0)+fy)/2,THEME.good); label(c,'ω = '+fmt(NF.w,1)+'°',X(0)+60,Y(0)-18,THEME.good,14); }
  c.restore();
  if(r.pl===3){ const x0=735, y0=170; c.fillStyle=THEME.panel; rr(c,x0-10,y0-30,220,200,10); c.fill(); label(c,tx('c.plan2'),x0,y0-12,THEME.good,14,'left');
    c.fillStyle=THEME.ink; c.font='700 14px '+CF; c.textAlign='center'; c.textBaseline='middle'; for(let i=0;i<=4;i++){ const xx=xm*i/4; c.fillText(fmt(xx),x0+40,y0+24+i*30); c.fillText(fmt(r.m2*xx+r.c2),x0+140,y0+24+i*30); } c.fillText('x',x0+40,y0+2); c.fillText('y',x0+140,y0+2); }
  readout(c,[exName(this,ex),`y = ${fmt(p.m)}x + ${fmt(p.c)}`].concat(r.f?[r.f===2&&!r.ok2?'x/a + y/b: —':formEq(r.f,p,r)]:[]),W-235,24);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{m:fmt(p.m),c:fmt(p.c),x:fmt(p.x),xl:exT(this,ex,'xl')}),steps:[`y = ${fmt(p.m)} × ${fmt(p.x)} + ${fmt(p.c)}`,`= ${fmt(p.m*p.x)} + ${fmt(p.c)}`],ans:`y = ${fmt(r.y)}`};
  const c2=pick([30,40,50]), m2=pick([10,12,15]), y2=c2+m2*pick([8,10,12]);
  const q2={q:tx('q2',{c:c2,m:m2,y:y2}),steps:[`${c2} + ${m2}x = ${y2}`,`${m2}x = ${y2-c2}`,`x = ${y2-c2} ÷ ${m2}`],ans:tx('a2',{x:(y2-c2)/m2})};
  const a1=pick([2,3,4]), b1=pick([1,2,5]), dx=pick([2,3,5]);
  const q3={q:tx('q3',{a:a1,b:b1,c:a1+dx,d:b1+2*dx}),steps:[`m = (${b1+2*dx} − ${b1}) ÷ (${a1+dx} − ${a1}) = ${2*dx} ÷ ${dx} = 2`,`c = y − mx = ${b1} − 2 × ${a1}`],ans:`m = 2, c = ${b1-2*a1}`};
  let q4={q:tx('q4'),steps:['300 + 10x = 100 + 30x','200 = 20x','x = 10'],ans:tx('a4')};
  if(r.f) cur.steps.push(tx('v.form')+': '+(r.f===2&&!r.ok2?tx('noint'):formEq(r.f,p,r)));
  if(r.f===1){ const m5=pick([2,3,-2,0.5,4]), a5=rint(1,6), b5=rint(-5,9), x5=a5+pick([2,3,4]), c5=b5-m5*a5;
    q4={q:tx('q5',{m:fmt(m5),a:a5,b:b5,x:x5}),steps:[`y − ${br(b5)} = ${br(m5)}(x − ${a5})`,`y = ${fmt(m5)}x ${c5<0?'−':'+'} ${fmt(Math.abs(c5))}`,`x = ${x5}: y = ${fmt(m5*x5+c5)}`],ans:`y = ${fmt(m5)}x ${c5<0?'−':'+'} ${fmt(Math.abs(c5))}; y = ${fmt(m5*x5+c5)}`}; }
  else if(r.f===2){ const [a6,b6]=pick([[8,6],[4,3],[10,5],[6,9],[12,4],[5,10]]);
    q4={q:tx('q6',{a:a6,b:b6}),steps:[`x/${a6} + y/${b6} = 1`,`${b6}x + ${a6}y = ${a6*b6}  ⇒  y = ${b6} − (${b6}/${a6})x`,`m = −${b6}/${a6} = ${sg(-b6/a6)}`],ans:`x/${a6} + y/${b6} = 1, m = ${sg(-b6/a6)}`}; }
  else if(r.f===3){ const [w7,ce,se,eq7]=pick([[30,'√3/2','1/2','√3x + y = 2p'],[60,'1/2','√3/2','x + √3y = 2p'],[45,'1/√2','1/√2','x + y = √2·p'],[90,'0','1','y = p'],[120,'−1/2','√3/2','−x + √3y = 2p'],[150,'−√3/2','1/2','−√3x + y = 2p']]), p7=pick([2,3,4,5,6]);
    const e7=eq7.replace('2p',String(2*p7)).replace('√2·p','√2·'+p7).replace('= p','= '+p7);
    q4={q:tx('q7',{p:p7,w:w7}),steps:[`cos ${w7}° = ${ce},  sin ${w7}° = ${se}`,`x cos ω + y sin ω = p  ⇒  ${e7}`],ans:e7}; }
  const m8=pick([2,3,4,-2,0.5]), a8=rint(1,5), b8=rint(1,9), n8=-1/m8;
  const q8={q:tx('q8',{m:fmt(m8),a:a8,b:b8}),steps:[tx('s8a',{m:fmt(m8),n:fmt(n8,3)}),`y − ${b8} = ${fmt(n8,3)}(x − ${a8})`],ans:`y = ${fmt(n8,3)}x ${b8-n8*a8<0?'−':'+'} ${fmt(Math.abs(b8-n8*a8),3)}`};
  const mA=pick([5,8,10]), cA=pick([20,30,40]), mB=mA+pick([2,3,5]), cB=pick([0,5,10]);
  const q9={q:tx('q9',{mA,cA,t:[0,1,2,3].map(u=>`(${u}, ${mB*u+cB})`).join(' ')}),steps:[tx('s9a',{mB,cB}),tx('s9b',{mA,mB})],ans:tx('a9',{x:fmt((cA-cB)/(mB-mA),2)})};
  const m10=pick([2,3,-1]), c10=rint(1,6), x10=rint(1,5), on=pick([true,false]), y10=m10*x10+c10+(on?0:pick([1,2,-1]));
  const q10={q:tx('q10',{m:m10,c:c10,x:x10,y:y10}),steps:[`${m10} × ${x10} + ${c10} = ${m10*x10+c10}`,tx(on?'s10y':'s10n',{y:y10,v:m10*x10+c10})],ans:tx(on?'a10y':'a10n')};
  // modelling: define the quantities (input, output, rate, start, units) before writing the model
  const c11=pick([150,200,250,300]), m11=pick([80,100,120,150]), h11=pick([2,3,4,5]);
  const q11={q:tx('q11',{c:c11,m:m11,h:h11}),steps:[tx('s11a',{m:m11,c:c11}),`y = ${m11}x + ${c11}`,`x = ${h11}: y = ${m11} × ${h11} + ${c11} = ${m11*h11+c11}`],ans:`y = ${m11}x + ${c11};  ${m11*h11+c11}`};
  return [cur,q2,q3,q4,q8,q9,q10,q11];
},
parse(q,nums,setP,x){ const ex=x.ex, law=this, got={}, K=x.KW;
  if(x.has(q,K.plp||[])) setP('pl',PL[2],tx('c.pq')); else if(x.has(q,K.pll||[])) setP('pl',PL[1],tx('c.pp')); else if(x.has(q,K.plt||[])) setP('pl',PL[3],tx('c.plan2'));
  const fw=x.has(q,K.icw)?2:x.has(q,K.nfw)?3:x.has(q,K.psw)?1:-1; if(fw>=0) setP('form',FORMS[fw],tx('fn'+fw));
  if(fw===2){ const v=nums.filter(n=>!n.kind||n.kind==='length').map(n=>n.v*(n.f||1)); if(v.length===2&&v[0]&&v[1]){ setP('m',-v[1]/v[0],null); setP('c',v[1],'a = '+fmt(v[0])+', b = '+fmt(v[1])); nums.forEach(n=>{ n.kind='used'; }); return; } }
  const per=q.match(/(-?\d+(?:\.\d+)?)\s*(?:per|each|every|a|an|\/)\s*(km|kilomet\w*|gb|week|month|hour|day|°c|degree|mile|kg|unit|minute)/);
  if(per){ setP('m',+per[1],tx('und.rate',{r:per[1],u:per[2]})); got.m=1; }
  const st=q.match(/(-?\d+(?:\.\d+)?)\s*(?:to start|fixed|base|upfront|deposit|starting|initial|at the start|in the jar|already)/)||q.match(/(?:start(?:ing)?\s*(?:at|with|of|from)?|fixed\s*(?:charge|fee)?\s*(?:of)?|base\s*(?:fare|fee)?\s*(?:of)?|initial\s*(?:amount)?\s*(?:of)?)\s*(-?\d+(?:\.\d+)?)/);
  if(st){ setP('c',+st[1],tx('und.start',{c:st[1]})); got.c=1; }
  const xs=q.match(/(?:for|after|of|at|ride of|over)\s*(\d+(?:\.\d+)?)\s*(km|kilomet\w*|gb|weeks?|months?|hours?|days?|°c|degrees?|miles?)/);
  if(xs){ setP('x',+xs[1],'x = '+xs[1]+' '+xs[2]); got.x=1; } else { const tc=q.match(/(-?\d+(?:\.\d+)?)\s*°\s*c\b/); if(tc&&ex.id==='temp'){ setP('x',+tc[1],'x = '+tc[1]+' °C'); got.x=1; } }
  // other languages: read each clause ("from 40", "12 per km", "15 km ride") by its words
  const parts=q.split(/[,;:،]/).flatMap(s=>{ let a=[s]; x.KW.split.forEach(w=>{ a=a.flatMap(y=>y.split(' '+w+' ')); }); return a; });
  parts.forEach(part=>{ const nm=part.match(/-?\d+(?:\.\d+)?/); if(!nm) return; const v=+nm[0];
    if(x.has(part,x.KW.per)){ if(!got.m){ setP('m',v,tx('und.rate',{r:nm[0],u:exT(law,ex,'xu1')})); got.m=1; } }
    else if(x.has(part,x.KW.start)){ if(!got.c){ setP('c',v,tx('und.start',{c:nm[0]})); got.c=1; } }
    else if(x.has(part,x.KW.xw)){ if(!got.x){ setP('x',v,'x = '+nm[0]+' '+exT(law,ex,'xu')); got.x=1; } } });
  nums.forEach(n=>{ if(!n.kind) n.kind='used'; }); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","line in intercept form, cutting the axes at 8 and 6: savings jar","save",{"m":-0.75,"c":6,"form":"x/a + y/b = 1"}],
  ["en","celsius to fahrenheit line in intercept form","temp",{"m":1.8,"c":32,"form":"x/a + y/b = 1"}],
  ["en","phone plan line in normal form","phone",{"m":15,"c":199,"form":"x cos ω + y sin ω = p"}],
  ["es","recta de celsius a fahrenheit en forma segmentaria","temp",{"m":1.8,"c":32,"form":"x/a + y/b = 1"}],
  ["es","plan de celular: la recta en forma normal","phone",{"form":"x cos ω + y sin ω = p"}],
  ["hi","सेल्सियस से फ़ारेनहाइट रेखा अंतःखंड रूप में","temp",{"m":1.8,"c":32,"form":"x/a + y/b = 1"}],
  ["hi","मोबाइल प्लान की रेखा अभिलंब रूप में","phone",{"form":"x cos ω + y sin ω = p"}],
  ["te","సెల్సియస్ నుండి ఫారెన్‌హీట్ రేఖ అంతర ఖండ రూపంలో","temp",{"m":1.8,"c":32,"form":"x/a + y/b = 1"}],
  ["te","మొబైల్ ప్లాన్ రేఖ అభిలంబ రూపంలో","phone",{"form":"x cos ω + y sin ω = p"}],
  ["ta","செல்சியஸ் இலிருந்து ஃபாரன்ஹீட் கோடு வெட்டுத்துண்டு வடிவில்","temp",{"m":1.8,"c":32,"form":"x/a + y/b = 1"}],
  ["ta","மொபைல் திட்டக் கோடு செங்கோட்டு வடிவில்","phone",{"form":"x cos ω + y sin ω = p"}],
  ["kn","ಸೆಲ್ಸಿಯಸ್ ಇಂದ ಫ್ಯಾರನ್‌ಹೀಟ್ ರೇಖೆ ಅಂತಃಖಂಡ ರೂಪದಲ್ಲಿ","temp",{"m":1.8,"c":32,"form":"x/a + y/b = 1"}],
  ["kn","ಮೊಬೈಲ್ ಯೋಜನೆಯ ರೇಖೆ ಅಭಿಲಂಬ ರೂಪದಲ್ಲಿ","phone",{"form":"x cos ω + y sin ω = p"}],
  ["en","taxi fare line in point-slope form","taxi",{"form":"y − y₁ = m(x − x₁)"}],
  ["es","tarifa de taxi en la forma punto-pendiente","taxi",{"form":"y − y₁ = m(x − x₁)"}],
  ["hi","टैक्सी किराया रेखा बिंदु-ढाल रूप में","taxi",{"form":"y − y₁ = m(x − x₁)"}],
  ["te","టాక్సీ ఛార్జీ రేఖ బిందు-వాలు రూపంలో","taxi",{"form":"y − y₁ = m(x − x₁)"}],
  ["ta","டாக்ஸி கட்டணக் கோடு புள்ளி-சாய்வு வடிவில்","taxi",{"form":"y − y₁ = m(x − x₁)"}],
  ["kn","ಟ್ಯಾಕ್ಸಿ ಶುಲ್ಕ ರೇಖೆ ಬಿಂದು-ಇಳಿಜಾರು ರೂಪದಲ್ಲಿ","taxi",{"form":"y − y₁ = m(x − x₁)"}],
  ["en","taxi: 40 to start, 12 per km, ride of 15 km","taxi",{"c":40,"m":12,"x":15}],
  ["en","phone plan: 199 fixed, 15 per GB, for 8 GB","phone",{"m":15,"c":199,"x":8}],
  ["en","savings jar: 500 already, 200 per week, after 12 weeks","save",{"m":200,"c":500,"x":12}],
  ["en","convert 37 °C to fahrenheit","temp",{"m":1.8,"c":32,"x":37}],
  ["es","taxi: 40 al inicio, 12 por km, viaje de 15 km","taxi",{"c":40,"m":12,"x":15}],
  ["hi","टैक्सी: शुरुआत में 40, प्रति किमी 12, 15 किमी की सवारी","taxi",{"c":40,"m":12,"x":15}],
  ["te","టాక్సీ: మొదట 40, ప్రతి కి.మీ.కు 12, 15 కి.మీ. ప్రయాణం","taxi",{"c":40,"m":12,"x":15}],
  ["ta","டாக்ஸி: தொடக்கத்தில் 40, ஒவ்வொரு கி.மீ.க்கும் 12, 15 கி.மீ. பயணம்","taxi",{"c":40,"m":12,"x":15}],
  ["kn","ಟ್ಯಾಕ್ಸಿ: ಆರಂಭದಲ್ಲಿ 40, ಪ್ರತಿ ಕಿ.ಮೀ.ಗೆ 12, 15 ಕಿ.ಮೀ. ಪ್ರಯಾಣ","taxi",{"c":40,"m":12,"x":15}],
  ["en","taxi fare line y = 12x + 40 and a parallel line","taxi",{"pl":"∥"}],
  ["en","phone plan line and a perpendicular line through the point","phone",{"pl":"⊥"}],
  ["en","savings jar: compare the equation with plan B given as a table","save",{"pl":"▦"}],
  ["es","tarifa del taxi y una recta paralela","taxi",{"pl":"∥"}],
  ["es","plan del móvil y una recta perpendicular","phone",{"pl":"⊥"}],
  ["es","alcancía de ahorro: compara la ecuación con el plan dado en una tabla","save",{"pl":"▦"}],
  ["hi","टैक्सी किराया रेखा और समांतर रेखा","taxi",{"pl":"∥"}],
  ["hi","फ़ोन प्लान रेखा और लंब रेखा","phone",{"pl":"⊥"}],
  ["hi","बचत: समीकरण की तुलना मानों की सारणी से","save",{"pl":"▦"}],
  ["te","టాక్సీ ఛార్జీ రేఖ, సమాంతర రేఖ","taxi",{"pl":"∥"}],
  ["te","ఫోన్ ప్లాన్ రేఖ, లంబ రేఖ","phone",{"pl":"⊥"}],
  ["te","పొదుపు: సమీకరణాన్ని విలువల పట్టికతో పోల్చండి","save",{"pl":"▦"}],
  ["ta","டாக்சி கட்டணக் கோடு, இணைகோடு","taxi",{"pl":"∥"}],
  ["ta","கைப்பேசித் திட்டக் கோடு, செங்குத்துக் கோடு","phone",{"pl":"⊥"}],
  ["ta","சேமிப்பு: சமன்பாட்டை மதிப்புகளின் அட்டவணையுடன் ஒப்பிடு","save",{"pl":"▦"}],
  ["kn","ಟ್ಯಾಕ್ಸಿ ದರ ರೇಖೆ ಮತ್ತು ಸಮಾಂತರ ರೇಖೆ","taxi",{"pl":"∥"}],
  ["kn","ಫೋನ್ ಯೋಜನೆ ರೇಖೆ ಮತ್ತು ಲಂಬ ರೇಖೆ","phone",{"pl":"⊥"}],
  ["kn","ಉಳಿತಾಯ: ಸಮೀಕರಣವನ್ನು ಮೌಲ್ಯಗಳ ಕೋಷ್ಟಕದೊಂದಿಗೆ ಹೋಲಿಸಿ","save",{"pl":"▦"}]
],
// every string, by language; keys are written without the "line." prefix
i18n:{
 en:{
  "t9":"Modelling starts with choosing the quantities: input x = {xl}, output y = {yl}, rate m = {m} per {u}, starting value c = {c}. Say what each number means and its unit before calculating; then check that the answers make sense (no negative distances).",
  "q11":"A plumber charges a fixed call-out fee of {c} plus {m} for each hour of work. Define the quantities (input, output, rate, start) with their units, write a model, and find the charge for {h} hours.",
  "s11a":"Input x = hours worked (h); output y = total charge; rate m = {m} per hour; start c = {c} (the fee for x = 0)",
  "name":"Straight-Line Graphs",
  "fsub":"m = slope (change in y for each 1 of x);  c = starting value (where the line crosses the y-axis)",
  "idea":"When something grows by the same amount each step, its graph is a straight line.",
  "p.m":"rate m (per step)","p.c":"starting value c","p.x":"x (steps)",
  "ex.taxi":"🚕 Taxi fare","ex.phone":"📱 Phone plan","ex.save":"🐷 Savings jar","ex.temp":"🌡️ °C to °F",
  "taxi.xl":"distance (km)","taxi.yl":"fare","taxi.xu":"km","taxi.xu1":"km",
  "phone.xl":"extra GB","phone.yl":"bill","phone.xu":"GB","phone.xu1":"GB",
  "save.xl":"weeks","save.yl":"savings","save.xu":"weeks","save.xu1":"week",
  "temp.xl":"°C","temp.yl":"°F","temp.xu":"°C","temp.xu1":"°C",
  "v.m":"rate m","v.c":"starting value c",
  "per":"{m} per {u}",
  "t1":"The line starts at c = {c} when x = 0{extra}.","t1.taxi":" (the fixed charge before you move)","t1.temp":" (0 °C is 32 °F)",
  "t2":"Each 1 {u} adds m = {m}: that is the slope, the rise for each step across.",
  "t3":"At x = {x}: y = {m} × {x} + {c} = {y}.",
  "t4.temp":"Body temperature 37 °C is 98.6 °F. Ask: which temperature is the same on both scales? (−40)","t4.other":"Ask: compare two plans with different c and m: where do their lines cross, and what does that point mean?",
  "c.across":"+{n} across","c.up":"{d} up",
  "q1":"On the board: y = {m}x + {c}. Find y when x = {x} ({xl}).",
  "q2":"A taxi charges {c} to start plus {m} per km. The fare was {y}. How far was the ride?",
  "a2":"{x} km",
  "q3":"A line passes through ({a}, {b}) and ({c}, {d}). What is its slope, and where does it cross the y-axis?",
  "q4":"Plan A: 300 a month + 10 per GB. Plan B: 100 a month + 30 per GB. When do they cost the same?",
  "a4":"At 10 GB (both cost 400); above that, plan A is cheaper",
  "und.rate":"rate = {r} per {u}","und.start":"start = {c}",
  "p.form":"form of the equation","v.form":"the line in this form","noint":"This line passes through the origin or is parallel to an axis, so it has no intercept form.","t5.0":"Pick another form in the list (point-slope, intercept or normal): they all describe this same line.","t5.1":"Point-slope form: through (x₁, y₁) = ({x}, {y}) with slope {m}: {e}. Use it when you know one point and the slope.","t5.2":"Intercept form: the line cuts the x-axis at a = {a} and the y-axis at b = {b}, so {e}.","t5.3":"Normal form: the perpendicular from the origin has length p = {p} and makes ω = {w}° with the x-axis: {e}.","q5":"A line has slope {m} and passes through ({a}, {b}). Write its equation and find y when x = {x}.","q6":"A straight fence cuts the x-axis at {a} m and the y-axis at {b} m. Write its equation in intercept form and find its slope.","q7":"The perpendicular from the origin to a line is {p} units long and makes {w}° with the x-axis. Write the equation of the line.",
  "fn1":"point-slope form","fn2":"intercept form","fn3":"normal form",
  "p.pl":"partner line","t6":"x ({xl}) is the independent variable: we choose it. y ({yl}) is the dependent variable: it depends on x. A table of (x, y) pairs, the graph and y = {m}x + {c} all show the same rule.",
  "t7":"Every point on the line is a solution of y = {m}x + {c}: ({x}, {y}) works, but ({x}, {y1}) does not, so it is off the line.",
  "t8.p":"Parallel lines have equal slopes: the green line also has m = {m} and never meets the blue one.","t8.q":"Perpendicular lines: m₁ × m₂ = −1, so the partner slope is −1 ÷ {m} = {pm} (it looks square only when both axes use the same scale).",
  "t8.t":"Plan B is given as a table, plan A as an equation: from the table, B starts at {c2} and rises {m2} per step. They cost the same at x ≈ {xe}.",
  "c.sim":"rise {a} ÷ run {b} = {m}","c.par":"parallel: m = {m}","c.perp":"m₁ × m₂ = {m} × {n} = −1","c.plan2":"plan B (table)","c.pp":"parallel partner line","c.pq":"perpendicular partner line",
  "q8":"Find the line perpendicular to a line with slope {m} through the point ({a}, {b}).","s8a":"Perpendicular slope = −1 ÷ {m} = {n}",
  "q9":"Plan A costs y = {mA}x + {cA}. Plan B is given by the table {t}. Which plan rises faster, and when do they cost the same?","s9a":"From the table, plan B: y = {mB}x + {cB}","s9b":"Slopes: A rises {mA} per step, B rises {mB} per step, so B rises faster","a9":"B rises faster; equal at x = {x}",
  "q10":"Is the point ({x}, {y}) on the line y = {m}x + {c}?","s10y":"{v} = {y}: the equation is true","s10n":"{v} ≠ {y}: the equation is false","a10y":"yes, it is on the line","a10n":"no, it is not on the line",
  "sw.ex.taxi":"A taxi charges {c} to start plus {m} for every km. The trip is {x} km.",
  "sw.ex.phone":"A phone plan costs {c} a month plus {m} for every extra GB of data. You use {x} GB extra.",
  "sw.ex.save":"A savings jar starts with {c}, and you add {m} every week. That runs for {x} weeks.",
  "sw.ex.temp":"To change °C (degrees Celsius) into °F (degrees Fahrenheit), multiply by {m} and add {c}. The temperature is {x} °C.",
  "sw.idea":"When something grows by the <b>same amount each step</b>, its graph is a straight line. The start, c, is where the line meets the up-down axis; the step, m, is the <b>slope</b>: how far it rises for 1 step across.",
  "sw.ans.taxi":"{m} × {x} + {c} {q} <b>{y}</b>, so the fare is {y}.",
  "sw.ans.phone":"{m} × {x} + {c} {q} <b>{y}</b>, so the bill is {y}.",
  "sw.ans.save":"{m} × {x} + {c} {q} <b>{y}</b>, so the jar holds {y}.",
  "sw.ans.temp":"{m} × {x} + {c} {q} <b>{y}</b>, so it is {y} °F.",
  "sw.slopeNeg":"The slope is negative, so the line goes <b>down</b>.",
  "sw.slopeZero":"The slope is 0, so the line is flat: nothing grows.",
  "sw.negAns":"A negative answer makes no sense here: check the numbers.",
  "sw.table":"As a table: x = 0 gives {c}, x = 1 gives {y1}, x = 2 gives {y2}. Each row adds the same {m}, so the points line up.",
  "sw.pointSlope":"Same line, written from one known point: y − {yy} = {m} × (x − {x}). It says: from the point ({x}, {y}), every step across rises {m}.",
  "sw.intercepts":"Same line, written by where it crosses the axes: across-axis at {a}, up-down axis at {c}.",
  "sw.noIntercepts":"This line goes through (0, 0) or is flat, so it has no \"where it crosses the axes\" form.",
  "sw.normal":"Same line, written by its shortest distance from the corner point (0, 0): {p}, measured at an angle of {w}°.",
  "sw.parallel":"The green partner line has the <b>same slope</b>, {m}, so it never meets the blue line: they are <b>parallel</b>.",
  "sw.perp":"The green partner line crosses at a right angle (<b>perpendicular</b>). Its slope is −1 ÷ {m} {q} {pm}.",
  "sw.perpFlat":"A flat line's perpendicular partner stands straight up, so it has no slope number.",
  "sw.planB":"Plan B, given as a table, starts at {c2} and rises {m2} each step.",
  "sw.cross":"The two lines cross at x ≈ {xe}: there both plans give the same answer.",
  "sw.noCross":"With equal slopes they never cross.",
  "sw.try":"Try it: change the rate m and watch the blue line tip up or down; change c and watch it slide up or down."
 },
 es:{
  "t9":"Modelizar empieza eligiendo las magnitudes: entrada x = {xl}, salida y = {yl}, tasa m = {m} por {u}, valor inicial c = {c}. Di qué significa cada número y su unidad antes de calcular; después comprueba que las respuestas tienen sentido (no hay distancias negativas).",
  "q11":"Un fontanero cobra una tarifa fija de visita de {c} más {m} por cada hora de trabajo. Define las magnitudes (entrada, salida, tasa, inicio) con sus unidades, escribe un modelo y halla el cobro por {h} horas.",
  "s11a":"Entrada x = horas trabajadas (h); salida y = cobro total; tasa m = {m} por hora; inicio c = {c} (lo que se cobra con x = 0)",
  "name":"Gráficas de línea recta",
  "fsub":"m = pendiente (cambio en y por cada 1 de x);  c = valor inicial (donde la recta corta el eje y)",
  "idea":"Cuando algo crece la misma cantidad en cada paso, su gráfica es una línea recta.",
  "p.m":"tasa m (por paso)","p.c":"valor inicial c","p.x":"x (pasos)",
  "ex.taxi":"🚕 Tarifa de taxi","ex.phone":"📱 Plan de celular","ex.save":"🐷 Alcancía de ahorros","ex.temp":"🌡️ De °C a °F",
  "taxi.xl":"distancia (km)","taxi.yl":"tarifa","taxi.xu":"km","taxi.xu1":"km",
  "phone.xl":"GB extra","phone.yl":"factura","phone.xu":"GB","phone.xu1":"GB",
  "save.xl":"semanas","save.yl":"ahorros","save.xu":"semanas","save.xu1":"semana",
  "temp.xl":"°C","temp.yl":"°F","temp.xu":"°C","temp.xu1":"°C",
  "v.m":"tasa m","v.c":"valor inicial c",
  "per":"{m} por {u}",
  "t1":"La recta empieza en c = {c} cuando x = 0{extra}.","t1.taxi":" (el cobro fijo antes de moverte)","t1.temp":" (0 °C son 32 °F)",
  "t2":"Cada 1 {u} suma m = {m}: esa es la pendiente, lo que sube por cada paso hacia la derecha.",
  "t3":"En x = {x}: y = {m} × {x} + {c} = {y}.",
  "t4.temp":"La temperatura del cuerpo, 37 °C, son 98.6 °F. Pregunta: ¿qué temperatura es igual en las dos escalas? (−40)","t4.other":"Pregunta: compara dos planes con distintos c y m: ¿dónde se cruzan sus rectas y qué significa ese punto?",
  "c.across":"+{n} a la derecha","c.up":"{d} hacia arriba",
  "q1":"En la pizarra: y = {m}x + {c}. Halla y cuando x = {x} ({xl}).",
  "q2":"Un taxi cobra {c} al iniciar más {m} por km. La tarifa fue {y}. ¿Qué distancia recorrió?",
  "a2":"{x} km",
  "q3":"Una recta pasa por ({a}, {b}) y ({c}, {d}). ¿Cuál es su pendiente y dónde corta el eje y?",
  "q4":"Plan A: 300 al mes + 10 por GB. Plan B: 100 al mes + 30 por GB. ¿Cuándo cuestan lo mismo?",
  "a4":"A los 10 GB (ambos cuestan 400); a partir de ahí, el plan A es más barato",
  "und.rate":"tasa = {r} por {u}","und.start":"inicio = {c}",
  "p.form":"forma de la ecuación","v.form":"la recta en esta forma","noint":"Esta recta pasa por el origen o es paralela a un eje, así que no tiene forma segmentaria.","t5.0":"Elige otra forma en la lista (punto-pendiente, segmentaria o normal): todas describen esta misma recta.","t5.1":"Forma punto-pendiente: pasa por (x₁, y₁) = ({x}, {y}) con pendiente {m}: {e}. Úsala cuando conoces un punto y la pendiente.","t5.2":"Forma segmentaria: la recta corta el eje x en a = {a} y el eje y en b = {b}, así que {e}.","t5.3":"Forma normal: la perpendicular desde el origen mide p = {p} y forma ω = {w}° con el eje x: {e}.","q5":"Una recta tiene pendiente {m} y pasa por ({a}, {b}). Escribe su ecuación y halla y cuando x = {x}.","q6":"Una cerca recta corta el eje x en {a} m y el eje y en {b} m. Escribe su ecuación en forma segmentaria y halla su pendiente.","q7":"La perpendicular desde el origen a una recta mide {p} unidades y forma {w}° con el eje x. Escribe la ecuación de la recta.",
  "fn1":"forma punto-pendiente","fn2":"forma segmentaria","fn3":"forma normal",
  "p.pl":"recta compañera","t6":"x ({xl}) es la variable independiente: la elegimos. y ({yl}) es la variable dependiente: depende de x. Una tabla de pares (x, y), la gráfica y y = {m}x + {c} muestran la misma regla.",
  "t7":"Cada punto de la recta es una solución de y = {m}x + {c}: ({x}, {y}) la cumple, pero ({x}, {y1}) no, así que está fuera de la recta.",
  "t8.p":"Las rectas paralelas tienen la misma pendiente: la recta verde también tiene m = {m} y nunca corta a la azul.","t8.q":"Rectas perpendiculares: m₁ × m₂ = −1, así que la pendiente compañera es −1 ÷ {m} = {pm} (solo se ve en ángulo recto si los dos ejes usan la misma escala).",
  "t8.t":"El plan B viene en una tabla y el plan A en una ecuación: según la tabla, B empieza en {c2} y sube {m2} por paso. Cuestan lo mismo en x ≈ {xe}.",
  "c.sim":"subida {a} ÷ avance {b} = {m}","c.par":"paralela: m = {m}","c.perp":"m₁ × m₂ = {m} × {n} = −1","c.plan2":"plan B (tabla)","c.pp":"recta paralela compañera","c.pq":"recta perpendicular compañera",
  "q8":"Halla la recta perpendicular a una recta de pendiente {m} que pasa por ({a}, {b}).","s8a":"Pendiente perpendicular = −1 ÷ {m} = {n}",
  "q9":"El plan A cuesta y = {mA}x + {cA}. El plan B viene dado por la tabla {t}. ¿Qué plan sube más rápido y cuándo cuestan lo mismo?","s9a":"Según la tabla, plan B: y = {mB}x + {cB}","s9b":"Pendientes: A sube {mA} por paso y B sube {mB}, así que B sube más rápido","a9":"B sube más rápido; iguales en x = {x}",
  "q10":"¿Está el punto ({x}, {y}) en la recta y = {m}x + {c}?","s10y":"{v} = {y}: la ecuación se cumple","s10n":"{v} ≠ {y}: la ecuación no se cumple","a10y":"sí, está en la recta","a10n":"no, no está en la recta",
  "sw.ex.taxi":"Un taxi cobra {c} al empezar más {m} por cada km. El viaje es de {x} km.",
  "sw.ex.phone":"Un plan de celular cuesta {c} al mes más {m} por cada GB extra de datos. Usas {x} GB extra.",
  "sw.ex.save":"Una alcancía empieza con {c} y cada semana añades {m}. Eso dura {x} semanas.",
  "sw.ex.temp":"Para pasar de °C (grados Celsius) a °F (grados Fahrenheit), multiplica por {m} y suma {c}. La temperatura es {x} °C.",
  "sw.idea":"Cuando algo crece la <b>misma cantidad en cada paso</b>, su gráfica es una línea recta. El inicio, c, es donde la recta corta el eje vertical; el paso, m, es la <b>pendiente</b>: cuánto sube por cada paso hacia la derecha.",
  "sw.ans.taxi":"{m} × {x} + {c} {q} <b>{y}</b>, así que la tarifa es {y}.",
  "sw.ans.phone":"{m} × {x} + {c} {q} <b>{y}</b>, así que la factura es {y}.",
  "sw.ans.save":"{m} × {x} + {c} {q} <b>{y}</b>, así que la alcancía tiene {y}.",
  "sw.ans.temp":"{m} × {x} + {c} {q} <b>{y}</b>, así que son {y} °F.",
  "sw.slopeNeg":"La pendiente es negativa, así que la recta va hacia <b>abajo</b>.",
  "sw.slopeZero":"La pendiente es 0, así que la recta es plana: nada crece.",
  "sw.negAns":"Aquí un resultado negativo no tiene sentido: revisa los números.",
  "sw.table":"Como tabla: x = 0 da {c}, x = 1 da {y1}, x = 2 da {y2}. Cada fila suma el mismo {m}, así que los puntos quedan alineados.",
  "sw.pointSlope":"La misma recta, escrita desde un punto conocido: y − {yy} = {m} × (x − {x}). Dice: desde el punto ({x}, {y}), cada paso hacia la derecha sube {m}.",
  "sw.intercepts":"La misma recta, escrita por dónde corta los ejes: eje horizontal en {a}, eje vertical en {c}.",
  "sw.noIntercepts":"Esta recta pasa por (0, 0) o es plana, así que no tiene la forma «por dónde corta los ejes».",
  "sw.normal":"La misma recta, escrita por su distancia más corta al punto de la esquina (0, 0): {p}, medida con un ángulo de {w}°.",
  "sw.parallel":"La recta compañera verde tiene la <b>misma pendiente</b>, {m}, así que nunca toca la recta azul: son <b>paralelas</b>.",
  "sw.perp":"La recta compañera verde la corta en ángulo recto (<b>perpendicular</b>). Su pendiente es −1 ÷ {m} {q} {pm}.",
  "sw.perpFlat":"La compañera perpendicular de una recta plana es vertical, así que no tiene número de pendiente.",
  "sw.planB":"El plan B, dado como tabla, empieza en {c2} y sube {m2} en cada paso.",
  "sw.cross":"Las dos rectas se cortan en x ≈ {xe}: ahí los dos planes dan el mismo resultado.",
  "sw.noCross":"Con pendientes iguales nunca se cortan.",
  "sw.try":"Pruébalo: cambia la tasa m y mira cómo la recta azul se inclina hacia arriba o hacia abajo; cambia c y mira cómo sube o baja."
 },
 hi:{
  "t9":"मॉडल बनाना राशियाँ चुनने से शुरू होता है: निवेश x = {xl}, निर्गत y = {yl}, दर m = {m} प्रति {u}, प्रारंभिक मान c = {c}। गणना से पहले बताइए हर संख्या का अर्थ और उसकी इकाई क्या है; फिर जाँचिए कि उत्तर सार्थक हैं (ऋणात्मक दूरी नहीं)।",
  "q11":"एक प्लंबर आने का निश्चित शुल्क {c} और हर घंटे के काम के {m} लेता है। राशियाँ (निवेश, निर्गत, दर, प्रारंभ) इकाइयों सहित परिभाषित कीजिए, मॉडल लिखिए और {h} घंटे का शुल्क ज्ञात कीजिए।",
  "s11a":"निवेश x = काम के घंटे (h); निर्गत y = कुल शुल्क; दर m = {m} प्रति घंटा; प्रारंभ c = {c} (x = 0 पर शुल्क)",
  "name":"सरल रेखा ग्राफ़",
  "fsub":"m = ढाल (x के हर 1 पर y में बदलाव);  c = प्रारंभिक मान (जहाँ रेखा y-अक्ष को काटती है)",
  "idea":"जब कोई चीज़ हर कदम पर समान मात्रा से बढ़ती है, तो उसका ग्राफ़ एक सरल रेखा होता है।",
  "p.m":"दर m (प्रति कदम)","p.c":"प्रारंभिक मान c","p.x":"x (कदम)",
  "ex.taxi":"🚕 टैक्सी किराया","ex.phone":"📱 फ़ोन प्लान","ex.save":"🐷 बचत की गुल्लक","ex.temp":"🌡️ °C से °F",
  "taxi.xl":"दूरी (km)","taxi.yl":"किराया","taxi.xu":"km","taxi.xu1":"km",
  "phone.xl":"अतिरिक्त GB","phone.yl":"बिल","phone.xu":"GB","phone.xu1":"GB",
  "save.xl":"सप्ताह","save.yl":"बचत","save.xu":"सप्ताह","save.xu1":"सप्ताह",
  "temp.xl":"°C","temp.yl":"°F","temp.xu":"°C","temp.xu1":"°C",
  "v.m":"दर m","v.c":"प्रारंभिक मान c",
  "per":"{m} प्रति {u}",
  "t1":"x = 0 पर रेखा c = {c} से शुरू होती है{extra}।","t1.taxi":" (चलने से पहले का तय किराया)","t1.temp":" (0 °C = 32 °F)",
  "t2":"हर 1 {u} पर m = {m} जुड़ता है: यही ढाल है, यानी हर कदम आगे बढ़ने पर ऊपर की बढ़त।",
  "t3":"x = {x} पर: y = {m} × {x} + {c} = {y}।",
  "t4.temp":"शरीर का ताप 37 °C = 98.6 °F है। पूछिए: कौन-सा ताप दोनों पैमानों पर समान है? (−40)","t4.other":"पूछिए: अलग c और m वाले दो प्लानों की तुलना कीजिए: उनकी रेखाएँ कहाँ काटती हैं, और उस बिंदु का क्या अर्थ है?",
  "c.across":"+{n} आगे","c.up":"{d} ऊपर",
  "q1":"बोर्ड पर: y = {m}x + {c}। x = {x} ({xl}) होने पर y ज्ञात कीजिए।",
  "q2":"एक टैक्सी शुरू में {c} और फिर प्रति km {m} लेती है। किराया {y} आया। सफ़र कितना लंबा था?",
  "a2":"{x} km",
  "q3":"एक रेखा ({a}, {b}) और ({c}, {d}) से होकर जाती है। इसकी ढाल क्या है, और यह y-अक्ष को कहाँ काटती है?",
  "q4":"प्लान A: 300 प्रति माह + 10 प्रति GB। प्लान B: 100 प्रति माह + 30 प्रति GB। दोनों का खर्च कब बराबर होगा?",
  "a4":"10 GB पर (दोनों 400); इससे अधिक पर प्लान A सस्ता है",
  "und.rate":"दर = {r} प्रति {u}","und.start":"शुरुआत = {c}",
  "p.form":"समीकरण का रूप","v.form":"इस रूप में रेखा","noint":"यह रेखा मूल बिंदु से होकर जाती है या किसी अक्ष के समांतर है, इसलिए इसका अंतःखंड रूप नहीं है।","t5.0":"सूची से दूसरा रूप चुनिए (बिंदु-ढाल, अंतःखंड या अभिलंब): सभी इसी एक रेखा को बताते हैं।","t5.1":"बिंदु-ढाल रूप: (x₁, y₁) = ({x}, {y}) से होकर, ढाल {m}: {e}। जब एक बिंदु और ढाल ज्ञात हों तब इसका उपयोग कीजिए।","t5.2":"अंतःखंड रूप: रेखा x-अक्ष को a = {a} पर और y-अक्ष को b = {b} पर काटती है, इसलिए {e}।","t5.3":"अभिलंब रूप: मूल बिंदु से डाले गए लंब की लंबाई p = {p} है और यह x-अक्ष से ω = {w}° बनाता है: {e}।","q5":"एक रेखा की ढाल {m} है और यह ({a}, {b}) से होकर जाती है। इसका समीकरण लिखिए और x = {x} पर y ज्ञात कीजिए।","q6":"एक सीधी बाड़ x-अक्ष को {a} m पर और y-अक्ष को {b} m पर काटती है। इसका अंतःखंड रूप में समीकरण लिखिए और ढाल ज्ञात कीजिए।","q7":"मूल बिंदु से एक रेखा पर डाला गया लंब {p} इकाई लंबा है और x-अक्ष से {w}° बनाता है। रेखा का समीकरण लिखिए।",
  "fn1":"बिंदु-ढाल रूप","fn2":"अंतःखंड रूप","fn3":"अभिलंब रूप",
  "p.pl":"साथी रेखा","t6":"x ({xl}) स्वतंत्र चर है: इसे हम चुनते हैं। y ({yl}) आश्रित चर है: यह x पर निर्भर है। (x, y) युग्मों की सारणी, आलेख और y = {m}x + {c} — तीनों एक ही नियम दिखाते हैं।",
  "t7":"रेखा का हर बिंदु y = {m}x + {c} का हल है: ({x}, {y}) समीकरण को संतुष्ट करता है, पर ({x}, {y1}) नहीं, इसलिए वह रेखा पर नहीं है।",
  "t8.p":"समांतर रेखाओं की प्रवणताएँ बराबर होती हैं: हरी रेखा की भी m = {m} है और वह नीली रेखा से कभी नहीं मिलती।","t8.q":"लंब रेखाएँ: m₁ × m₂ = −1, इसलिए साथी प्रवणता −1 ÷ {m} = {pm} है (समकोण तभी दिखता है जब दोनों अक्षों का पैमाना बराबर हो)।",
  "t8.t":"योजना B सारणी में और योजना A समीकरण में है: सारणी से, B {c2} से शुरू होकर हर चरण {m2} बढ़ती है। x ≈ {xe} पर दोनों का खर्च बराबर है।",
  "c.sim":"ऊँचाई {a} ÷ दूरी {b} = {m}","c.par":"समांतर: m = {m}","c.perp":"m₁ × m₂ = {m} × {n} = −1","c.plan2":"योजना B (सारणी)","c.pp":"समांतर साथी रेखा","c.pq":"लंब साथी रेखा",
  "q8":"प्रवणता {m} वाली रेखा पर लंब और बिंदु ({a}, {b}) से जाने वाली रेखा ज्ञात कीजिए।","s8a":"लंब प्रवणता = −1 ÷ {m} = {n}",
  "q9":"योजना A का खर्च y = {mA}x + {cA} है। योजना B सारणी {t} से दी गई है। कौन-सी योजना तेज़ी से बढ़ती है, और दोनों का खर्च कब बराबर है?","s9a":"सारणी से, योजना B: y = {mB}x + {cB}","s9b":"प्रवणताएँ: A हर चरण {mA}, B हर चरण {mB} बढ़ती है, इसलिए B तेज़ है","a9":"B तेज़ बढ़ती है; x = {x} पर बराबर",
  "q10":"क्या बिंदु ({x}, {y}) रेखा y = {m}x + {c} पर है?","s10y":"{v} = {y}: समीकरण सत्य है","s10n":"{v} ≠ {y}: समीकरण असत्य है","a10y":"हाँ, रेखा पर है","a10n":"नहीं, रेखा पर नहीं है",
  "sw.ex.taxi":"एक टैक्सी शुरू में {c} लेती है और हर km के {m} अलग से। सफ़र {x} km का है।",
  "sw.ex.phone":"एक फ़ोन प्लान का खर्च {c} प्रति माह है, और हर अतिरिक्त GB डेटा के {m} अलग से। आप {x} GB अतिरिक्त इस्तेमाल करते हैं।",
  "sw.ex.save":"बचत की गुल्लक में शुरू में {c} हैं, और आप हर हफ़्ते {m} डालते हैं। ऐसा {x} हफ़्ते चलता है।",
  "sw.ex.temp":"°C (डिग्री सेल्सियस) को °F (डिग्री फ़ारेनहाइट) में बदलने के लिए {m} से गुणा कीजिए और {c} जोड़िए। तापमान {x} °C है।",
  "sw.idea":"जब कोई चीज़ <b>हर कदम पर समान मात्रा</b> से बढ़ती है, तो उसका ग्राफ़ एक सरल रेखा होता है। शुरुआत c वह जगह है जहाँ रेखा ऊपर-नीचे वाले अक्ष से मिलती है; कदम m <b>ढाल</b> है: आगे 1 कदम चलने पर रेखा कितनी ऊपर उठती है।",
  "sw.ans.taxi":"{m} × {x} + {c} {q} <b>{y}</b>, इसलिए किराया {y} है।",
  "sw.ans.phone":"{m} × {x} + {c} {q} <b>{y}</b>, इसलिए बिल {y} है।",
  "sw.ans.save":"{m} × {x} + {c} {q} <b>{y}</b>, इसलिए गुल्लक में {y} हैं।",
  "sw.ans.temp":"{m} × {x} + {c} {q} <b>{y}</b>, इसलिए तापमान {y} °F है।",
  "sw.slopeNeg":"ढाल ऋणात्मक है, इसलिए रेखा <b>नीचे</b> जाती है।",
  "sw.slopeZero":"ढाल 0 है, इसलिए रेखा सपाट है: कुछ नहीं बढ़ता।",
  "sw.negAns":"यहाँ ऋणात्मक उत्तर का कोई मतलब नहीं: संख्याएँ जाँचिए।",
  "sw.table":"सारणी के रूप में: x = 0 पर {c}, x = 1 पर {y1}, x = 2 पर {y2}। हर पंक्ति में वही {m} जुड़ता है, इसलिए बिंदु एक रेखा में आते हैं।",
  "sw.pointSlope":"वही रेखा, एक ज्ञात बिंदु से लिखी गई: y − {yy} = {m} × (x − {x})। इसका मतलब: बिंदु ({x}, {y}) से हर कदम आगे चलने पर रेखा {m} ऊपर उठती है।",
  "sw.intercepts":"वही रेखा, इस हिसाब से लिखी गई कि वह अक्षों को कहाँ काटती है: आड़ा अक्ष {a} पर, ऊपर-नीचे वाला अक्ष {c} पर।",
  "sw.noIntercepts":"यह रेखा (0, 0) से होकर जाती है या सपाट है, इसलिए इसका \"अक्षों को कहाँ काटती है\" वाला रूप नहीं है।",
  "sw.normal":"वही रेखा, कोने के बिंदु (0, 0) से उसकी सबसे छोटी दूरी से लिखी गई: {p}, जो {w}° के कोण पर नापी गई है।",
  "sw.parallel":"हरी साथी रेखा का <b>ढाल वही</b> है, {m}, इसलिए वह नीली रेखा से कभी नहीं मिलती: दोनों <b>समांतर</b> हैं।",
  "sw.perp":"हरी साथी रेखा समकोण पर काटती है (<b>लंब</b>)। उसका ढाल −1 ÷ {m} {q} {pm} है।",
  "sw.perpFlat":"सपाट रेखा की लंब साथी रेखा सीधी खड़ी होती है, इसलिए उसके ढाल की कोई संख्या नहीं होती।",
  "sw.planB":"प्लान B, जो सारणी में दिया है, {c2} से शुरू होता है और हर कदम पर {m2} बढ़ता है।",
  "sw.cross":"दोनों रेखाएँ x ≈ {xe} पर कटती हैं: वहाँ दोनों प्लान एक ही उत्तर देते हैं।",
  "sw.noCross":"ढाल बराबर होने से वे कभी नहीं कटतीं।",
  "sw.try":"करके देखिए: दर m बदलिए और नीली रेखा को ऊपर या नीचे झुकते देखिए; c बदलिए और उसे ऊपर या नीचे खिसकते देखिए।"
 },
 te:{
  "t9":"నమూనా తయారీ రాశులను ఎంచుకోవడంతో మొదలవుతుంది: ప్రవేశం x = {xl}, ఫలితం y = {yl}, రేటు m = ఒక్కో {u} కు {m}, ప్రారంభ విలువ c = {c}. లెక్కించే ముందు ప్రతి సంఖ్య అర్థం, దాని ప్రమాణం చెప్పండి; తర్వాత జవాబులు అర్థవంతంగా ఉన్నాయో చూడండి (ఋణ దూరాలు ఉండవు).",
  "q11":"ఒక ప్లంబర్ రావడానికి స్థిర రుసుము {c}, ప్రతి గంట పనికి {m} తీసుకుంటాడు. రాశులను (ప్రవేశం, ఫలితం, రేటు, ప్రారంభం) ప్రమాణాలతో నిర్వచించి, నమూనా రాసి, {h} గంటల రుసుము కనుగొనండి.",
  "s11a":"ప్రవేశం x = పని గంటలు (h); ఫలితం y = మొత్తం రుసుము; రేటు m = గంటకు {m}; ప్రారంభం c = {c} (x = 0 వద్ద రుసుము)",
  "name":"సరళరేఖ గ్రాఫ్‌లు",
  "fsub":"m = వాలు (x లో ప్రతి 1 కి y లో మార్పు);  c = ప్రారంభ విలువ (రేఖ y-అక్షాన్ని ఖండించే చోటు)",
  "idea":"ఏదైనా ప్రతి అడుగుకు ఒకే మొత్తంలో పెరిగితే, దాని గ్రాఫ్ సరళరేఖ అవుతుంది.",
  "p.m":"రేటు m (ప్రతి అడుగుకు)","p.c":"ప్రారంభ విలువ c","p.x":"x (అడుగులు)",
  "ex.taxi":"🚕 టాక్సీ ఛార్జీ","ex.phone":"📱 ఫోన్ ప్లాన్","ex.save":"🐷 పొదుపు డబ్బా","ex.temp":"🌡️ °C నుండి °F",
  "taxi.xl":"దూరం (km)","taxi.yl":"ఛార్జీ","taxi.xu":"km","taxi.xu1":"km",
  "phone.xl":"అదనపు GB","phone.yl":"బిల్లు","phone.xu":"GB","phone.xu1":"GB",
  "save.xl":"వారాలు","save.yl":"పొదుపు","save.xu":"వారాలు","save.xu1":"వారం",
  "temp.xl":"°C","temp.yl":"°F","temp.xu":"°C","temp.xu1":"°C",
  "v.m":"రేటు m","v.c":"ప్రారంభ విలువ c",
  "per":"ప్రతి {u}కి {m}",
  "t1":"x = 0 వద్ద రేఖ c = {c} నుండి మొదలవుతుంది{extra}.","t1.taxi":" (కదలక ముందే చెల్లించే స్థిర ఛార్జీ)","t1.temp":" (0 °C = 32 °F)",
  "t2":"ప్రతి 1 {u} కి m = {m} కలుస్తుంది: అదే వాలు, అంటే ప్రతి అడుగుకు పెరుగుదల.",
  "t3":"x = {x} వద్ద: y = {m} × {x} + {c} = {y}.",
  "t4.temp":"శరీర ఉష్ణోగ్రత 37 °C = 98.6 °F. అడగండి: రెండు స్కేళ్లలోనూ ఒకేలా ఉండే ఉష్ణోగ్రత ఏది? (−40)","t4.other":"అడగండి: వేర్వేరు c, m ఉన్న రెండు ప్లాన్‌లను పోల్చండి: వాటి రేఖలు ఎక్కడ ఖండించుకుంటాయి, ఆ బిందువుకు అర్థం ఏమిటి?",
  "c.across":"+{n} అడ్డంగా","c.up":"{d} పైకి",
  "q1":"బోర్డుపై: y = {m}x + {c}. x = {x} ({xl}) అయినప్పుడు y కనుగొనండి.",
  "q2":"ఒక టాక్సీ మొదట {c}, తర్వాత ప్రతి km కు {m} వసూలు చేస్తుంది. ఛార్జీ {y} అయింది. ప్రయాణం ఎంత దూరం?",
  "a2":"{x} km",
  "q3":"ఒక రేఖ ({a}, {b}), ({c}, {d}) బిందువుల గుండా వెళ్తుంది. దాని వాలు ఎంత, అది y-అక్షాన్ని ఎక్కడ ఖండిస్తుంది?",
  "q4":"ప్లాన్ A: నెలకు 300 + ప్రతి GB కి 10. ప్లాన్ B: నెలకు 100 + ప్రతి GB కి 30. రెండింటి ఖర్చు ఎప్పుడు సమానం?",
  "a4":"10 GB వద్ద (రెండూ 400); అంతకు మించితే ప్లాన్ A చౌక",
  "und.rate":"రేటు = ప్రతి {u}కి {r}","und.start":"ప్రారంభం = {c}",
  "p.form":"సమీకరణ రూపం","v.form":"ఈ రూపంలో రేఖ","noint":"ఈ రేఖ మూలబిందువు గుండా వెళ్తుంది లేదా ఒక అక్షానికి సమాంతరంగా ఉంది, కాబట్టి దీనికి అంతర ఖండ రూపం లేదు.","t5.0":"జాబితాలో మరో రూపం ఎంచుకోండి (బిందు-వాలు, అంతర ఖండ లేదా అభిలంబ): అన్నీ ఇదే రేఖను సూచిస్తాయి.","t5.1":"బిందు-వాలు రూపం: (x₁, y₁) = ({x}, {y}) గుండా, వాలు {m}: {e}. ఒక బిందువు, వాలు తెలిసినప్పుడు దీన్ని వాడండి.","t5.2":"అంతర ఖండ రూపం: రేఖ x-అక్షాన్ని a = {a} వద్ద, y-అక్షాన్ని b = {b} వద్ద ఖండిస్తుంది, కాబట్టి {e}.","t5.3":"అభిలంబ రూపం: మూలబిందువు నుండి గీసిన లంబం పొడవు p = {p}, అది x-అక్షంతో ω = {w}° చేస్తుంది: {e}.","q5":"ఒక రేఖ వాలు {m}, అది ({a}, {b}) గుండా వెళ్తుంది. దాని సమీకరణం రాసి, x = {x} అయినప్పుడు y కనుగొనండి.","q6":"ఒక నేరైన కంచె x-అక్షాన్ని {a} m వద్ద, y-అక్షాన్ని {b} m వద్ద ఖండిస్తుంది. దాని సమీకరణాన్ని అంతర ఖండ రూపంలో రాసి, వాలు కనుగొనండి.","q7":"మూలబిందువు నుండి ఒక రేఖకు గీసిన లంబం పొడవు {p} యూనిట్లు, అది x-అక్షంతో {w}° చేస్తుంది. రేఖ సమీకరణం రాయండి.",
  "fn1":"బిందు-వాలు రూపం","fn2":"అంతర ఖండ రూపం","fn3":"అభిలంబ రూపం",
  "p.pl":"జత రేఖ","t6":"x ({xl}) స్వతంత్ర చలరాశి: దాన్ని మనం ఎంచుకుంటాం. y ({yl}) ఆధారిత చలరాశి: అది x పై ఆధారపడుతుంది. (x, y) జతల పట్టిక, గ్రాఫ్, y = {m}x + {c} — మూడూ ఒకే నియమాన్ని చూపుతాయి.",
  "t7":"రేఖపై ప్రతి బిందువు y = {m}x + {c} కి సాధన: ({x}, {y}) సరిపోతుంది, కానీ ({x}, {y1}) సరిపోదు, కాబట్టి అది రేఖపై లేదు.",
  "t8.p":"సమాంతర రేఖల వాలులు సమానం: ఆకుపచ్చ రేఖకూ m = {m}, అది నీలి రేఖను ఎప్పుడూ కలవదు.","t8.q":"లంబ రేఖలు: m₁ × m₂ = −1, కాబట్టి జత వాలు −1 ÷ {m} = {pm} (రెండు అక్షాల స్కేలు ఒకటైతేనే లంబకోణంగా కనిపిస్తుంది).",
  "t8.t":"పథకం B పట్టికలో, పథకం A సమీకరణంలో ఉంది: పట్టిక నుండి B {c2} తో మొదలై ప్రతి దశకు {m2} పెరుగుతుంది. x ≈ {xe} వద్ద రెండింటి ఖర్చు సమానం.",
  "c.sim":"ఎత్తు {a} ÷ దూరం {b} = {m}","c.par":"సమాంతరం: m = {m}","c.perp":"m₁ × m₂ = {m} × {n} = −1","c.plan2":"పథకం B (పట్టిక)","c.pp":"సమాంతర జత రేఖ","c.pq":"లంబ జత రేఖ",
  "q8":"వాలు {m} గల రేఖకు లంబంగా, ({a}, {b}) గుండా పోయే రేఖను కనుగొనండి.","s8a":"లంబ వాలు = −1 ÷ {m} = {n}",
  "q9":"పథకం A ఖర్చు y = {mA}x + {cA}. పథకం B పట్టిక {t} ద్వారా ఇవ్వబడింది. ఏ పథకం వేగంగా పెరుగుతుంది, రెండింటి ఖర్చు ఎప్పుడు సమానం?","s9a":"పట్టిక నుండి పథకం B: y = {mB}x + {cB}","s9b":"వాలులు: A ప్రతి దశకు {mA}, B ప్రతి దశకు {mB}, కాబట్టి B వేగం","a9":"B వేగంగా పెరుగుతుంది; x = {x} వద్ద సమానం",
  "q10":"బిందువు ({x}, {y}) రేఖ y = {m}x + {c} పై ఉందా?","s10y":"{v} = {y}: సమీకరణం సత్యం","s10n":"{v} ≠ {y}: సమీకరణం అసత్యం","a10y":"అవును, రేఖపై ఉంది","a10n":"లేదు, రేఖపై లేదు",
  "sw.ex.taxi":"ఒక టాక్సీ మొదట్లో {c} తీసుకుంటుంది, అదనంగా ప్రతి km కి {m}. ప్రయాణం దూరం {x} km.",
  "sw.ex.phone":"ఒక ఫోన్ ప్లాన్ ధర నెలకు {c}, అదనంగా ప్రతి అదనపు GB డేటాకు {m}. మీరు వాడిన అదనపు డేటా: {x} GB.",
  "sw.ex.save":"ఒక పొదుపు డబ్బాలో మొదట {c} ఉంది, మీరు ప్రతి వారం {m} వేస్తారు. ఇలా {x} వారాలు జరుగుతుంది.",
  "sw.ex.temp":"°C (డిగ్రీల సెల్సియస్) ను °F (డిగ్రీల ఫారెన్‌హీట్) గా మార్చడానికి {m} అనే సంఖ్యతో గుణించి {c} కలపండి. ఉష్ణోగ్రత {x} °C.",
  "sw.idea":"ఏదైనా <b>ప్రతి అడుగుకు ఒకే మొత్తంలో</b> పెరిగితే, దాని గ్రాఫ్ సరళరేఖ అవుతుంది. మొదలు c అంటే రేఖ పైకి-కిందికి ఉండే అక్షాన్ని తాకే చోటు; అడుగు m అంటే <b>వాలు</b>: అడ్డంగా 1 అడుగు వెళ్తే రేఖ ఎంత పైకి లేస్తుంది.",
  "sw.ans.taxi":"{m} × {x} + {c} {q} <b>{y}</b>, కాబట్టి ఛార్జీ {y}.",
  "sw.ans.phone":"{m} × {x} + {c} {q} <b>{y}</b>, కాబట్టి బిల్లు {y}.",
  "sw.ans.save":"{m} × {x} + {c} {q} <b>{y}</b>, కాబట్టి డబ్బాలో ఉన్నది {y}.",
  "sw.ans.temp":"{m} × {x} + {c} {q} <b>{y}</b>, కాబట్టి ఉష్ణోగ్రత {y} °F.",
  "sw.slopeNeg":"వాలు రుణాత్మకం, కాబట్టి రేఖ <b>కిందికి</b> వెళ్తుంది.",
  "sw.slopeZero":"వాలు 0, కాబట్టి రేఖ చదునుగా ఉంటుంది: ఏదీ పెరగదు.",
  "sw.negAns":"ఇక్కడ రుణ జవాబుకు అర్థం లేదు: సంఖ్యలను సరిచూడండి.",
  "sw.table":"పట్టికగా: x = 0 అయితే {c}, x = 1 అయితే {y1}, x = 2 అయితే {y2}. ప్రతి వరుసలో అదే {m} కలుస్తుంది, కాబట్టి బిందువులు ఒకే రేఖపై ఉంటాయి.",
  "sw.pointSlope":"అదే రేఖ, తెలిసిన ఒక బిందువు నుంచి రాసినది: y − {yy} = {m} × (x − {x}). దీని అర్థం: బిందువు ({x}, {y}) నుంచి అడ్డంగా ప్రతి అడుగుకు రేఖ {m} పైకి లేస్తుంది.",
  "sw.intercepts":"అదే రేఖ, అక్షాలను ఎక్కడ ఖండిస్తుందో దాని ప్రకారం రాసినది: అడ్డ అక్షం మీద {a}, పైకి-కిందికి అక్షం మీద {c}.",
  "sw.noIntercepts":"ఈ రేఖ (0, 0) గుండా వెళ్తుంది లేదా చదునుగా ఉంది, కాబట్టి దీనికి \"అక్షాలను ఎక్కడ ఖండిస్తుంది\" రూపం లేదు.",
  "sw.normal":"అదే రేఖ, మూల బిందువు (0, 0) నుంచి దాని అతి తక్కువ దూరంతో రాసినది: {p}, {w}° కోణంలో కొలిచినది.",
  "sw.parallel":"ఆకుపచ్చ జత రేఖకు <b>అదే వాలు</b> {m} ఉంది, కాబట్టి అది నీలి రేఖను ఎప్పుడూ కలవదు: రెండూ <b>సమాంతర</b> రేఖలు.",
  "sw.perp":"ఆకుపచ్చ జత రేఖ లంబ కోణంలో ఖండిస్తుంది (<b>లంబం</b>). దాని వాలు −1 ÷ {m} {q} {pm}.",
  "sw.perpFlat":"చదునైన రేఖకు లంబంగా ఉండే జత రేఖ నిటారుగా నిలబడుతుంది, కాబట్టి దానికి వాలు సంఖ్య లేదు.",
  "sw.planB":"పట్టికగా ఇచ్చిన ప్లాన్ B, {c2} వద్ద మొదలై ప్రతి అడుగుకు {m2} పెరుగుతుంది.",
  "sw.cross":"రెండు రేఖలు x ≈ {xe} వద్ద ఖండించుకుంటాయి: అక్కడ రెండు ప్లాన్లూ ఒకే జవాబు ఇస్తాయి.",
  "sw.noCross":"వాలులు సమానం కాబట్టి అవి ఎప్పుడూ ఖండించుకోవు.",
  "sw.try":"ప్రయత్నించండి: రేటు m మార్చి నీలి రేఖ పైకి లేదా కిందికి వంగడం చూడండి; c మార్చి అది పైకి లేదా కిందికి జరగడం చూడండి."
 },
 ta:{
  "t9":"மாதிரி அமைத்தல் அளவுகளைத் தேர்ந்தெடுப்பதில் தொடங்குகிறது: உள்ளீடு x = {xl}, வெளியீடு y = {yl}, வீதம் m = ஒரு {u} க்கு {m}, தொடக்க மதிப்பு c = {c}. கணக்கிடும் முன் ஒவ்வொரு எண்ணின் பொருளையும் அலகையும் சொல்லுங்கள்; பிறகு விடைகள் பொருள் தருகின்றனவா எனப் பாருங்கள் (குறை தொலைவுகள் இல்லை).",
  "q11":"ஒரு குழாய் பழுதுபார்ப்பவர் வருகைக்கு நிலையான கட்டணம் {c} உம் ஒவ்வொரு மணி நேர வேலைக்கும் {m} உம் வாங்குகிறார். அளவுகளை (உள்ளீடு, வெளியீடு, வீதம், தொடக்கம்) அலகுகளுடன் வரையறுத்து, மாதிரியை எழுதி, {h} மணி நேரக் கட்டணத்தைக் காண்க.",
  "s11a":"உள்ளீடு x = வேலை மணி நேரம் (h); வெளியீடு y = மொத்தக் கட்டணம்; வீதம் m = மணிக்கு {m}; தொடக்கம் c = {c} (x = 0 இல் கட்டணம்)",
  "name":"நேர்க்கோட்டு வரைபடங்கள்",
  "fsub":"m = சாய்வு (x இன் ஒவ்வொரு 1 க்கும் y இல் மாற்றம்);  c = தொடக்க மதிப்பு (கோடு y-அச்சை வெட்டும் இடம்)",
  "idea":"ஒன்று ஒவ்வொரு படியிலும் ஒரே அளவு வளர்ந்தால், அதன் வரைபடம் ஒரு நேர்க்கோடு.",
  "p.m":"வீதம் m (ஒவ்வொரு படிக்கும்)","p.c":"தொடக்க மதிப்பு c","p.x":"x (படிகள்)",
  "ex.taxi":"🚕 டாக்ஸி கட்டணம்","ex.phone":"📱 கைப்பேசித் திட்டம்","ex.save":"🐷 சேமிப்பு உண்டியல்","ex.temp":"🌡️ °C இலிருந்து °F",
  "taxi.xl":"தொலைவு (km)","taxi.yl":"கட்டணம்","taxi.xu":"km","taxi.xu1":"km",
  "phone.xl":"கூடுதல் GB","phone.yl":"கட்டணத் தொகை","phone.xu":"GB","phone.xu1":"GB",
  "save.xl":"வாரங்கள்","save.yl":"சேமிப்பு","save.xu":"வாரங்கள்","save.xu1":"வாரம்",
  "temp.xl":"°C","temp.yl":"°F","temp.xu":"°C","temp.xu1":"°C",
  "v.m":"வீதம் m","v.c":"தொடக்க மதிப்பு c",
  "per":"ஒவ்வொரு {u}க்கும் {m}",
  "t1":"x = 0 இல் கோடு c = {c} இலிருந்து தொடங்குகிறது{extra}.","t1.taxi":" (நகரும் முன்பே செலுத்தும் நிலையான கட்டணம்)","t1.temp":" (0 °C = 32 °F)",
  "t2":"ஒவ்வொரு 1 {u} க்கும் m = {m} கூடுகிறது: அதுவே சாய்வு, அதாவது ஒவ்வொரு படிக்குமான ஏற்றம்.",
  "t3":"x = {x} இல்: y = {m} × {x} + {c} = {y}.",
  "t4.temp":"உடல் வெப்பநிலை 37 °C = 98.6 °F. கேளுங்கள்: இரண்டு அளவுகோல்களிலும் ஒரே மதிப்பு உள்ள வெப்பநிலை எது? (−40)","t4.other":"கேளுங்கள்: வேறுபட்ட c, m கொண்ட இரண்டு திட்டங்களை ஒப்பிடுங்கள்: அவற்றின் கோடுகள் எங்கே வெட்டுகின்றன, அந்தப் புள்ளியின் பொருள் என்ன?",
  "c.across":"+{n} குறுக்கே","c.up":"{d} மேலே",
  "q1":"பலகையில்: y = {m}x + {c}. x = {x} ({xl}) எனும்போது y ஐக் காண்க.",
  "q2":"ஒரு டாக்ஸி தொடக்கத்தில் {c}, பிறகு ஒவ்வொரு km க்கும் {m} வசூலிக்கிறது. கட்டணம் {y} ஆனது. பயணம் எவ்வளவு தொலைவு?",
  "a2":"{x} km",
  "q3":"ஒரு கோடு ({a}, {b}), ({c}, {d}) வழியாகச் செல்கிறது. அதன் சாய்வு என்ன, அது y-அச்சை எங்கே வெட்டுகிறது?",
  "q4":"திட்டம் A: மாதம் 300 + ஒவ்வொரு GB க்கும் 10. திட்டம் B: மாதம் 100 + ஒவ்வொரு GB க்கும் 30. இரண்டின் செலவும் எப்போது சமம்?",
  "a4":"10 GB இல் (இரண்டும் 400); அதற்கு மேல் திட்டம் A மலிவு",
  "und.rate":"வீதம் = ஒவ்வொரு {u}க்கும் {r}","und.start":"தொடக்கம் = {c}",
  "p.form":"சமன்பாட்டின் வடிவம்","v.form":"இந்த வடிவில் கோடு","noint":"இந்தக் கோடு ஆதி வழியாகச் செல்கிறது அல்லது ஓர் அச்சுக்கு இணையாக உள்ளது; எனவே இதற்கு வெட்டுத்துண்டு வடிவம் இல்லை.","t5.0":"பட்டியலில் வேறு வடிவத்தைத் தேர்ந்தெடுங்கள் (புள்ளி-சாய்வு, வெட்டுத்துண்டு அல்லது செங்கோட்டு): எல்லாம் இதே கோட்டைக் குறிக்கின்றன.","t5.1":"புள்ளி-சாய்வு வடிவம்: (x₁, y₁) = ({x}, {y}) வழியாக, சாய்வு {m}: {e}. ஒரு புள்ளியும் சாய்வும் தெரிந்தால் இதைப் பயன்படுத்துங்கள்.","t5.2":"வெட்டுத்துண்டு வடிவம்: கோடு x-அச்சை a = {a} இலும் y-அச்சை b = {b} இலும் வெட்டுகிறது; எனவே {e}.","t5.3":"செங்கோட்டு வடிவம்: ஆதியிலிருந்து வரையும் செங்குத்தின் நீளம் p = {p}, அது x-அச்சுடன் ω = {w}° உண்டாக்குகிறது: {e}.","q5":"ஒரு கோட்டின் சாய்வு {m}; அது ({a}, {b}) வழியாகச் செல்கிறது. அதன் சமன்பாட்டை எழுதி, x = {x} எனும்போது y ஐக் காண்க.","q6":"ஒரு நேரான வேலி x-அச்சை {a} m இலும் y-அச்சை {b} m இலும் வெட்டுகிறது. அதன் சமன்பாட்டை வெட்டுத்துண்டு வடிவில் எழுதி, சாய்வைக் காண்க.","q7":"ஆதியிலிருந்து ஒரு கோட்டுக்கு வரைந்த செங்குத்தின் நீளம் {p} அலகுகள்; அது x-அச்சுடன் {w}° உண்டாக்குகிறது. கோட்டின் சமன்பாட்டை எழுதுக.",
  "fn1":"புள்ளி-சாய்வு வடிவம்","fn2":"வெட்டுத்துண்டு வடிவம்","fn3":"செங்கோட்டு வடிவம்",
  "p.pl":"துணைக் கோடு","t6":"x ({xl}) சாரா மாறி: அதை நாம் தேர்கிறோம். y ({yl}) சார்ந்த மாறி: அது x ஐச் சார்ந்தது. (x, y) இணைகளின் அட்டவணை, வரைபடம், y = {m}x + {c} — மூன்றும் ஒரே விதியைக் காட்டும்.",
  "t7":"கோட்டின் ஒவ்வொரு புள்ளியும் y = {m}x + {c} இன் தீர்வு: ({x}, {y}) பொருந்தும், ஆனால் ({x}, {y1}) பொருந்தாது; எனவே அது கோட்டில் இல்லை.",
  "t8.p":"இணைகோடுகளின் சாய்வுகள் சமம்: பச்சைக் கோட்டுக்கும் m = {m}, அது நீலக் கோட்டை ஒருபோதும் சந்திக்காது.","t8.q":"செங்குத்துக் கோடுகள்: m₁ × m₂ = −1; எனவே துணைச் சாய்வு −1 ÷ {m} = {pm} (இரு அச்சுகளும் ஒரே அளவுகோலில் இருந்தால்தான் செங்கோணமாகத் தெரியும்).",
  "t8.t":"திட்டம் B அட்டவணையாகவும் திட்டம் A சமன்பாடாகவும் உள்ளன: அட்டவணைப்படி B {c2} இல் தொடங்கி ஒவ்வொரு படிக்கும் {m2} கூடுகிறது. x ≈ {xe} இல் இரண்டின் செலவும் சமம்.",
  "c.sim":"ஏற்றம் {a} ÷ ஓட்டம் {b} = {m}","c.par":"இணை: m = {m}","c.perp":"m₁ × m₂ = {m} × {n} = −1","c.plan2":"திட்டம் B (அட்டவணை)","c.pp":"இணைத் துணைக் கோடு","c.pq":"செங்குத்துத் துணைக் கோடு",
  "q8":"சாய்வு {m} உள்ள கோட்டுக்குச் செங்குத்தாக ({a}, {b}) வழியே செல்லும் கோட்டைக் காண்க.","s8a":"செங்குத்துச் சாய்வு = −1 ÷ {m} = {n}",
  "q9":"திட்டம் A செலவு y = {mA}x + {cA}. திட்டம் B அட்டவணை {t} ஆல் தரப்பட்டுள்ளது. எந்தத் திட்டம் வேகமாகக் கூடுகிறது, எப்போது செலவு சமம்?","s9a":"அட்டவணைப்படி திட்டம் B: y = {mB}x + {cB}","s9b":"சாய்வுகள்: A ஒவ்வொரு படிக்கும் {mA}, B {mB}; எனவே B வேகம்","a9":"B வேகமாகக் கூடுகிறது; x = {x} இல் சமம்",
  "q10":"புள்ளி ({x}, {y}) கோடு y = {m}x + {c} இல் உள்ளதா?","s10y":"{v} = {y}: சமன்பாடு உண்மை","s10n":"{v} ≠ {y}: சமன்பாடு பொய்","a10y":"ஆம், கோட்டில் உள்ளது","a10n":"இல்லை, கோட்டில் இல்லை",
  "sw.ex.taxi":"ஒரு டாக்ஸி தொடக்கத்தில் {c} வசூலிக்கிறது, கூடுதலாக ஒவ்வொரு km க்கும் {m}. பயண தூரம் {x} km.",
  "sw.ex.phone":"ஒரு கைப்பேசித் திட்டத்தின் கட்டணம் மாதம் {c}, கூடுதலாக ஒவ்வொரு கூடுதல் GB தரவுக்கும் {m}. நீங்கள் பயன்படுத்திய கூடுதல் தரவு: {x} GB.",
  "sw.ex.save":"ஒரு சேமிப்பு உண்டியலில் தொடக்கத்தில் {c} உள்ளது, நீங்கள் ஒவ்வொரு வாரமும் {m} போடுகிறீர்கள். இது {x} வாரங்கள் நடக்கிறது.",
  "sw.ex.temp":"°C (டிகிரி செல்சியஸ்) ஐ °F (டிகிரி ஃபாரன்ஹீட்) ஆக மாற்ற, {m} என்ற எண்ணால் பெருக்கி {c} கூட்டுங்கள். வெப்பநிலை {x} °C.",
  "sw.idea":"ஒன்று <b>ஒவ்வொரு படியிலும் ஒரே அளவு</b> வளர்ந்தால், அதன் வரைபடம் ஒரு நேர்க்கோடு. தொடக்கம் c என்பது கோடு மேல்-கீழ் அச்சைச் சந்திக்கும் இடம்; படி m என்பது <b>சாய்வு</b>: குறுக்கே 1 படி சென்றால் கோடு எவ்வளவு உயர்கிறது.",
  "sw.ans.taxi":"{m} × {x} + {c} {q} <b>{y}</b>, எனவே கட்டணம் {y}.",
  "sw.ans.phone":"{m} × {x} + {c} {q} <b>{y}</b>, எனவே கட்டணச் சீட்டு {y}.",
  "sw.ans.save":"{m} × {x} + {c} {q} <b>{y}</b>, எனவே உண்டியலில் உள்ளது {y}.",
  "sw.ans.temp":"{m} × {x} + {c} {q} <b>{y}</b>, எனவே வெப்பநிலை {y} °F.",
  "sw.slopeNeg":"சாய்வு குறை எண், எனவே கோடு <b>கீழே</b> இறங்குகிறது.",
  "sw.slopeZero":"சாய்வு 0, எனவே கோடு தட்டையாக உள்ளது: எதுவும் வளர்வதில்லை.",
  "sw.negAns":"இங்கே குறை விடைக்குப் பொருள் இல்லை: எண்களைச் சரிபாருங்கள்.",
  "sw.table":"அட்டவணையாக: x = 0 எனில் {c}, x = 1 எனில் {y1}, x = 2 எனில் {y2}. ஒவ்வொரு வரிசையிலும் அதே {m} கூடுகிறது, எனவே புள்ளிகள் ஒரே கோட்டில் அமைகின்றன.",
  "sw.pointSlope":"அதே கோடு, தெரிந்த ஒரு புள்ளியிலிருந்து எழுதியது: y − {yy} = {m} × (x − {x}). இதன் பொருள்: புள்ளி ({x}, {y}) என்பதிலிருந்து குறுக்கே ஒவ்வொரு படிக்கும் கோடு {m} உயர்கிறது.",
  "sw.intercepts":"அதே கோடு, அச்சுகளை எங்கே வெட்டுகிறது என்பதன்படி எழுதியது: கிடை அச்சில் {a}, மேல்-கீழ் அச்சில் {c}.",
  "sw.noIntercepts":"இந்தக் கோடு (0, 0) வழியாகச் செல்கிறது அல்லது தட்டையாக உள்ளது, எனவே இதற்கு \"அச்சுகளை எங்கே வெட்டுகிறது\" வடிவம் இல்லை.",
  "sw.normal":"அதே கோடு, மூலைப் புள்ளி (0, 0) இலிருந்து அதன் மிகக் குறைந்த தூரத்தால் எழுதியது: {p}, {w}° கோணத்தில் அளந்தது.",
  "sw.parallel":"பச்சைத் துணைக் கோட்டுக்கு <b>அதே சாய்வு</b> {m}, எனவே அது நீலக் கோட்டை ஒருபோதும் சந்திக்காது: இரண்டும் <b>இணை</b>க் கோடுகள்.",
  "sw.perp":"பச்சைத் துணைக் கோடு செங்கோணத்தில் வெட்டுகிறது (<b>செங்குத்து</b>). அதன் சாய்வு −1 ÷ {m} {q} {pm}.",
  "sw.perpFlat":"தட்டையான கோட்டின் செங்குத்துத் துணைக் கோடு நேராக நிற்கிறது, எனவே அதற்குச் சாய்வு எண் இல்லை.",
  "sw.planB":"அட்டவணையாகக் கொடுக்கப்பட்ட திட்டம் B: தொடக்க மதிப்பு {c2}, ஒவ்வொரு படிக்கும் {m2} உயர்கிறது.",
  "sw.cross":"இரண்டு கோடுகளும் x ≈ {xe} ஆகும் இடத்தில் வெட்டிக்கொள்கின்றன: அங்கே இரு திட்டங்களும் ஒரே விடையைத் தருகின்றன.",
  "sw.noCross":"சாய்வுகள் சமமாக இருப்பதால் அவை ஒருபோதும் வெட்டிக்கொள்வதில்லை.",
  "sw.try":"முயன்று பாருங்கள்: வீதம் m-ஐ மாற்றி நீலக் கோடு மேலே அல்லது கீழே சாய்வதைப் பாருங்கள்; c-ஐ மாற்றி அது மேலே அல்லது கீழே நகர்வதைப் பாருங்கள்."
 },
 kn:{
  "t9":"ಮಾದರಿ ರಚನೆ ಪ್ರಮಾಣಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡುವುದರಿಂದ ಆರಂಭವಾಗುತ್ತದೆ: ಒಳಹರಿವು x = {xl}, ಹೊರಹರಿವು y = {yl}, ದರ m = ಪ್ರತಿ {u} ಗೆ {m}, ಆರಂಭಿಕ ಮೌಲ್ಯ c = {c}. ಲೆಕ್ಕಿಸುವ ಮೊದಲು ಪ್ರತಿ ಸಂಖ್ಯೆಯ ಅರ್ಥ ಮತ್ತು ಏಕಮಾನ ಹೇಳಿ; ನಂತರ ಉತ್ತರಗಳು ಅರ್ಥಪೂರ್ಣವೇ ಎಂದು ನೋಡಿ (ಋಣ ದೂರಗಳಿಲ್ಲ).",
  "q11":"ಒಬ್ಬ ಪ್ಲಂಬರ್ ಬರಲು ಸ್ಥಿರ ಶುಲ್ಕ {c} ಮತ್ತು ಪ್ರತಿ ಗಂಟೆಯ ಕೆಲಸಕ್ಕೆ {m} ಪಡೆಯುತ್ತಾನೆ. ಪ್ರಮಾಣಗಳನ್ನು (ಒಳಹರಿವು, ಹೊರಹರಿವು, ದರ, ಆರಂಭ) ಏಕಮಾನಗಳೊಂದಿಗೆ ವ್ಯಾಖ್ಯಾನಿಸಿ, ಮಾದರಿ ಬರೆದು, {h} ಗಂಟೆಗಳ ಶುಲ್ಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s11a":"ಒಳಹರಿವು x = ಕೆಲಸದ ಗಂಟೆಗಳು (h); ಹೊರಹರಿವು y = ಒಟ್ಟು ಶುಲ್ಕ; ದರ m = ಗಂಟೆಗೆ {m}; ಆರಂಭ c = {c} (x = 0 ನಲ್ಲಿ ಶುಲ್ಕ)",
  "name":"ಸರಳರೇಖೆಯ ನಕ್ಷೆಗಳು",
  "fsub":"m = ಇಳಿಜಾರು (x ನ ಪ್ರತಿ 1 ಕ್ಕೆ y ಯಲ್ಲಿನ ಬದಲಾವಣೆ);  c = ಆರಂಭಿಕ ಮೌಲ್ಯ (ರೇಖೆ y-ಅಕ್ಷವನ್ನು ಛೇದಿಸುವ ಸ್ಥಳ)",
  "idea":"ಯಾವುದಾದರೂ ಪ್ರತಿ ಹಂತದಲ್ಲೂ ಒಂದೇ ಪ್ರಮಾಣದಲ್ಲಿ ಬೆಳೆದರೆ, ಅದರ ನಕ್ಷೆ ಸರಳರೇಖೆಯಾಗುತ್ತದೆ.",
  "p.m":"ದರ m (ಪ್ರತಿ ಹಂತಕ್ಕೆ)","p.c":"ಆರಂಭಿಕ ಮೌಲ್ಯ c","p.x":"x (ಹಂತಗಳು)",
  "ex.taxi":"🚕 ಟ್ಯಾಕ್ಸಿ ಶುಲ್ಕ","ex.phone":"📱 ಫೋನ್ ಯೋಜನೆ","ex.save":"🐷 ಉಳಿತಾಯದ ಹುಂಡಿ","ex.temp":"🌡️ °C ಇಂದ °F",
  "taxi.xl":"ದೂರ (km)","taxi.yl":"ಶುಲ್ಕ","taxi.xu":"km","taxi.xu1":"km",
  "phone.xl":"ಹೆಚ್ಚುವರಿ GB","phone.yl":"ಬಿಲ್ ಮೊತ್ತ","phone.xu":"GB","phone.xu1":"GB",
  "save.xl":"ವಾರಗಳು","save.yl":"ಉಳಿತಾಯ","save.xu":"ವಾರಗಳು","save.xu1":"ವಾರ",
  "temp.xl":"°C","temp.yl":"°F","temp.xu":"°C","temp.xu1":"°C",
  "v.m":"ದರ m","v.c":"ಆರಂಭಿಕ ಮೌಲ್ಯ c",
  "per":"ಪ್ರತಿ {u}ಗೆ {m}",
  "t1":"x = 0 ಆದಾಗ ರೇಖೆ c = {c} ಇಂದ ಆರಂಭವಾಗುತ್ತದೆ{extra}.","t1.taxi":" (ಚಲಿಸುವ ಮೊದಲೇ ಕೊಡುವ ಸ್ಥಿರ ಶುಲ್ಕ)","t1.temp":" (0 °C = 32 °F)",
  "t2":"ಪ್ರತಿ 1 {u} ಗೆ m = {m} ಸೇರುತ್ತದೆ: ಅದೇ ಇಳಿಜಾರು, ಅಂದರೆ ಪ್ರತಿ ಹಂತದ ಏರಿಕೆ.",
  "t3":"x = {x} ಆದಾಗ: y = {m} × {x} + {c} = {y}.",
  "t4.temp":"ದೇಹದ ತಾಪ 37 °C = 98.6 °F. ಕೇಳಿ: ಎರಡೂ ಮಾಪಕಗಳಲ್ಲಿ ಒಂದೇ ಆಗಿರುವ ತಾಪ ಯಾವುದು? (−40)","t4.other":"ಕೇಳಿ: ಬೇರೆ ಬೇರೆ c ಮತ್ತು m ಇರುವ ಎರಡು ಯೋಜನೆಗಳನ್ನು ಹೋಲಿಸಿ: ಅವುಗಳ ರೇಖೆಗಳು ಎಲ್ಲಿ ಛೇದಿಸುತ್ತವೆ, ಆ ಬಿಂದುವಿನ ಅರ್ಥವೇನು?",
  "c.across":"+{n} ಅಡ್ಡಲಾಗಿ","c.up":"{d} ಮೇಲಕ್ಕೆ",
  "q1":"ಫಲಕದಲ್ಲಿ: y = {m}x + {c}. x = {x} ({xl}) ಆದಾಗ y ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ಟ್ಯಾಕ್ಸಿ ಆರಂಭದಲ್ಲಿ {c}, ನಂತರ ಪ್ರತಿ km ಗೆ {m} ಪಡೆಯುತ್ತದೆ. ಶುಲ್ಕ {y} ಆಯಿತು. ಪ್ರಯಾಣ ಎಷ್ಟು ದೂರ?",
  "a2":"{x} km",
  "q3":"ಒಂದು ರೇಖೆ ({a}, {b}) ಮತ್ತು ({c}, {d}) ಮೂಲಕ ಹಾದುಹೋಗುತ್ತದೆ. ಅದರ ಇಳಿಜಾರು ಎಷ್ಟು, ಮತ್ತು ಅದು y-ಅಕ್ಷವನ್ನು ಎಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ?",
  "q4":"ಯೋಜನೆ A: ತಿಂಗಳಿಗೆ 300 + ಪ್ರತಿ GB ಗೆ 10. ಯೋಜನೆ B: ತಿಂಗಳಿಗೆ 100 + ಪ್ರತಿ GB ಗೆ 30. ಎರಡರ ವೆಚ್ಚ ಯಾವಾಗ ಸಮವಾಗುತ್ತದೆ?",
  "a4":"10 GB ಯಲ್ಲಿ (ಎರಡೂ 400); ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಾದರೆ ಯೋಜನೆ A ಅಗ್ಗ",
  "und.rate":"ದರ = ಪ್ರತಿ {u}ಗೆ {r}","und.start":"ಆರಂಭ = {c}",
  "p.form":"ಸಮೀಕರಣದ ರೂಪ","v.form":"ಈ ರೂಪದಲ್ಲಿ ರೇಖೆ","noint":"ಈ ರೇಖೆ ಮೂಲಬಿಂದುವಿನ ಮೂಲಕ ಹೋಗುತ್ತದೆ ಅಥವಾ ಒಂದು ಅಕ್ಷಕ್ಕೆ ಸಮಾಂತರವಾಗಿದೆ; ಆದ್ದರಿಂದ ಇದಕ್ಕೆ ಅಂತಃಖಂಡ ರೂಪವಿಲ್ಲ.","t5.0":"ಪಟ್ಟಿಯಲ್ಲಿ ಬೇರೆ ರೂಪ ಆರಿಸಿ (ಬಿಂದು-ಇಳಿಜಾರು, ಅಂತಃಖಂಡ ಅಥವಾ ಅಭಿಲಂಬ): ಎಲ್ಲವೂ ಇದೇ ರೇಖೆಯನ್ನು ಸೂಚಿಸುತ್ತವೆ.","t5.1":"ಬಿಂದು-ಇಳಿಜಾರು ರೂಪ: (x₁, y₁) = ({x}, {y}) ಮೂಲಕ, ಇಳಿಜಾರು {m}: {e}. ಒಂದು ಬಿಂದು ಮತ್ತು ಇಳಿಜಾರು ತಿಳಿದಾಗ ಇದನ್ನು ಬಳಸಿ.","t5.2":"ಅಂತಃಖಂಡ ರೂಪ: ರೇಖೆ x-ಅಕ್ಷವನ್ನು a = {a} ಯಲ್ಲಿ ಮತ್ತು y-ಅಕ್ಷವನ್ನು b = {b} ಯಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ; ಆದ್ದರಿಂದ {e}.","t5.3":"ಅಭಿಲಂಬ ರೂಪ: ಮೂಲಬಿಂದುವಿನಿಂದ ಎಳೆದ ಲಂಬದ ಉದ್ದ p = {p}, ಅದು x-ಅಕ್ಷದೊಂದಿಗೆ ω = {w}° ಮಾಡುತ್ತದೆ: {e}.","q5":"ಒಂದು ರೇಖೆಯ ಇಳಿಜಾರು {m}; ಅದು ({a}, {b}) ಮೂಲಕ ಹೋಗುತ್ತದೆ. ಅದರ ಸಮೀಕರಣ ಬರೆದು x = {x} ಆದಾಗ y ಕಂಡುಹಿಡಿಯಿರಿ.","q6":"ಒಂದು ನೇರ ಬೇಲಿ x-ಅಕ್ಷವನ್ನು {a} m ನಲ್ಲಿ ಮತ್ತು y-ಅಕ್ಷವನ್ನು {b} m ನಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ. ಅದರ ಸಮೀಕರಣವನ್ನು ಅಂತಃಖಂಡ ರೂಪದಲ್ಲಿ ಬರೆದು ಇಳಿಜಾರು ಕಂಡುಹಿಡಿಯಿರಿ.","q7":"ಮೂಲಬಿಂದುವಿನಿಂದ ಒಂದು ರೇಖೆಗೆ ಎಳೆದ ಲಂಬ {p} ಘಟಕ ಉದ್ದ ಮತ್ತು x-ಅಕ್ಷದೊಂದಿಗೆ {w}° ಮಾಡುತ್ತದೆ. ರೇಖೆಯ ಸಮೀಕರಣ ಬರೆಯಿರಿ.",
  "fn1":"ಬಿಂದು-ಇಳಿಜಾರು ರೂಪ","fn2":"ಅಂತಃಖಂಡ ರೂಪ","fn3":"ಅಭಿಲಂಬ ರೂಪ",
  "p.pl":"ಜೊತೆ ರೇಖೆ","t6":"x ({xl}) ಸ್ವತಂತ್ರ ಚರ: ಅದನ್ನು ನಾವು ಆರಿಸುತ್ತೇವೆ. y ({yl}) ಅವಲಂಬಿತ ಚರ: ಅದು x ಅನ್ನು ಅವಲಂಬಿಸಿದೆ. (x, y) ಜೋಡಿಗಳ ಕೋಷ್ಟಕ, ನಕ್ಷೆ ಮತ್ತು y = {m}x + {c} — ಮೂರೂ ಒಂದೇ ನಿಯಮ ತೋರಿಸುತ್ತವೆ.",
  "t7":"ರೇಖೆಯ ಪ್ರತಿ ಬಿಂದು y = {m}x + {c} ನ ಪರಿಹಾರ: ({x}, {y}) ಸರಿಹೊಂದುತ್ತದೆ, ಆದರೆ ({x}, {y1}) ಇಲ್ಲ; ಆದ್ದರಿಂದ ಅದು ರೇಖೆಯ ಮೇಲಿಲ್ಲ.",
  "t8.p":"ಸಮಾಂತರ ರೇಖೆಗಳ ಇಳಿಜಾರುಗಳು ಸಮ: ಹಸಿರು ರೇಖೆಗೂ m = {m}, ಅದು ನೀಲಿ ರೇಖೆಯನ್ನು ಎಂದೂ ಸೇರದು.","t8.q":"ಲಂಬ ರೇಖೆಗಳು: m₁ × m₂ = −1; ಆದ್ದರಿಂದ ಜೊತೆ ಇಳಿಜಾರು −1 ÷ {m} = {pm} (ಎರಡೂ ಅಕ್ಷಗಳ ಮಾಪಕ ಒಂದೇ ಆದಾಗ ಮಾತ್ರ ಲಂಬಕೋನವಾಗಿ ಕಾಣುತ್ತದೆ).",
  "t8.t":"ಯೋಜನೆ B ಕೋಷ್ಟಕದಲ್ಲಿ, ಯೋಜನೆ A ಸಮೀಕರಣದಲ್ಲಿ: ಕೋಷ್ಟಕದಿಂದ B {c2} ರಿಂದ ಆರಂಭಿಸಿ ಪ್ರತಿ ಹಂತಕ್ಕೆ {m2} ಏರುತ್ತದೆ. x ≈ {xe} ನಲ್ಲಿ ಎರಡರ ವೆಚ್ಚ ಸಮ.",
  "c.sim":"ಏರಿಕೆ {a} ÷ ಓಟ {b} = {m}","c.par":"ಸಮಾಂತರ: m = {m}","c.perp":"m₁ × m₂ = {m} × {n} = −1","c.plan2":"ಯೋಜನೆ B (ಕೋಷ್ಟಕ)","c.pp":"ಸಮಾಂತರ ಜೊತೆ ರೇಖೆ","c.pq":"ಲಂಬ ಜೊತೆ ರೇಖೆ",
  "q8":"ಇಳಿಜಾರು {m} ಇರುವ ರೇಖೆಗೆ ಲಂಬವಾಗಿ ({a}, {b}) ಮೂಲಕ ಹೋಗುವ ರೇಖೆ ಕಂಡುಹಿಡಿಯಿರಿ.","s8a":"ಲಂಬ ಇಳಿಜಾರು = −1 ÷ {m} = {n}",
  "q9":"ಯೋಜನೆ A ವೆಚ್ಚ y = {mA}x + {cA}. ಯೋಜನೆ B ಕೋಷ್ಟಕ {t} ಮೂಲಕ ನೀಡಲಾಗಿದೆ. ಯಾವುದು ವೇಗವಾಗಿ ಏರುತ್ತದೆ, ಯಾವಾಗ ವೆಚ್ಚ ಸಮ?","s9a":"ಕೋಷ್ಟಕದಿಂದ ಯೋಜನೆ B: y = {mB}x + {cB}","s9b":"ಇಳಿಜಾರುಗಳು: A ಪ್ರತಿ ಹಂತ {mA}, B {mB}; ಆದ್ದರಿಂದ B ವೇಗ","a9":"B ವೇಗವಾಗಿ ಏರುತ್ತದೆ; x = {x} ನಲ್ಲಿ ಸಮ",
  "q10":"ಬಿಂದು ({x}, {y}) ರೇಖೆ y = {m}x + {c} ಮೇಲಿದೆಯೇ?","s10y":"{v} = {y}: ಸಮೀಕರಣ ಸತ್ಯ","s10n":"{v} ≠ {y}: ಸಮೀಕರಣ ಅಸತ್ಯ","a10y":"ಹೌದು, ರೇಖೆಯ ಮೇಲಿದೆ","a10n":"ಇಲ್ಲ, ರೇಖೆಯ ಮೇಲಿಲ್ಲ",
  "sw.ex.taxi":"ಒಂದು ಟ್ಯಾಕ್ಸಿ ಆರಂಭದಲ್ಲಿ {c} ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಜೊತೆಗೆ ಪ್ರತಿ km ಗೆ {m}. ಪ್ರಯಾಣದ ದೂರ {x} km.",
  "sw.ex.phone":"ಒಂದು ಫೋನ್ ಯೋಜನೆಯ ಬೆಲೆ ತಿಂಗಳಿಗೆ {c}, ಜೊತೆಗೆ ಪ್ರತಿ ಹೆಚ್ಚುವರಿ GB ಡೇಟಾಗೆ {m}. ನೀವು ಬಳಸಿದ ಹೆಚ್ಚುವರಿ ಡೇಟಾ: {x} GB.",
  "sw.ex.save":"ಒಂದು ಉಳಿತಾಯದ ಹುಂಡಿಯಲ್ಲಿ ಆರಂಭದಲ್ಲಿ {c} ಇದೆ, ನೀವು ಪ್ರತಿ ವಾರ {m} ಹಾಕುತ್ತೀರಿ. ಇದು {x} ವಾರ ನಡೆಯುತ್ತದೆ.",
  "sw.ex.temp":"°C (ಡಿಗ್ರಿ ಸೆಲ್ಸಿಯಸ್) ಅನ್ನು °F (ಡಿಗ್ರಿ ಫ್ಯಾರನ್‌ಹೀಟ್) ಆಗಿ ಬದಲಿಸಲು, {m} ಎಂಬ ಸಂಖ್ಯೆಯಿಂದ ಗುಣಿಸಿ {c} ಕೂಡಿಸಿ. ತಾಪಮಾನ {x} °C.",
  "sw.idea":"ಯಾವುದಾದರೂ <b>ಪ್ರತಿ ಹಂತದಲ್ಲೂ ಒಂದೇ ಪ್ರಮಾಣದಲ್ಲಿ</b> ಬೆಳೆದರೆ, ಅದರ ನಕ್ಷೆ ಸರಳರೇಖೆಯಾಗುತ್ತದೆ. ಆರಂಭ c ಎಂದರೆ ರೇಖೆ ಮೇಲೆ-ಕೆಳಗಿನ ಅಕ್ಷವನ್ನು ಸಂಧಿಸುವ ಜಾಗ; ಹಂತ m ಎಂದರೆ <b>ಇಳಿಜಾರು</b>: ಅಡ್ಡವಾಗಿ 1 ಹಂತ ಹೋದರೆ ರೇಖೆ ಎಷ್ಟು ಮೇಲೇರುತ್ತದೆ.",
  "sw.ans.taxi":"{m} × {x} + {c} {q} <b>{y}</b>, ಆದ್ದರಿಂದ ಶುಲ್ಕ {y}.",
  "sw.ans.phone":"{m} × {x} + {c} {q} <b>{y}</b>, ಆದ್ದರಿಂದ ಬಿಲ್ {y}.",
  "sw.ans.save":"{m} × {x} + {c} {q} <b>{y}</b>, ಆದ್ದರಿಂದ ಹುಂಡಿಯಲ್ಲಿ ಇರುವುದು {y}.",
  "sw.ans.temp":"{m} × {x} + {c} {q} <b>{y}</b>, ಆದ್ದರಿಂದ ತಾಪಮಾನ {y} °F.",
  "sw.slopeNeg":"ಇಳಿಜಾರು ಋಣ, ಆದ್ದರಿಂದ ರೇಖೆ <b>ಕೆಳಗೆ</b> ಹೋಗುತ್ತದೆ.",
  "sw.slopeZero":"ಇಳಿಜಾರು 0, ಆದ್ದರಿಂದ ರೇಖೆ ಸಮತಟ್ಟಾಗಿದೆ: ಏನೂ ಬೆಳೆಯುವುದಿಲ್ಲ.",
  "sw.negAns":"ಇಲ್ಲಿ ಋಣ ಉತ್ತರಕ್ಕೆ ಅರ್ಥವಿಲ್ಲ: ಸಂಖ್ಯೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
  "sw.table":"ಕೋಷ್ಟಕವಾಗಿ: x = 0 ಆದರೆ {c}, x = 1 ಆದರೆ {y1}, x = 2 ಆದರೆ {y2}. ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ ಅದೇ {m} ಸೇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಿಂದುಗಳು ಒಂದೇ ರೇಖೆಯಲ್ಲಿ ಬರುತ್ತವೆ.",
  "sw.pointSlope":"ಅದೇ ರೇಖೆ, ತಿಳಿದಿರುವ ಒಂದು ಬಿಂದುವಿನಿಂದ ಬರೆದದ್ದು: y − {yy} = {m} × (x − {x}). ಇದರ ಅರ್ಥ: ಬಿಂದು ({x}, {y}) ಎಂಬಲ್ಲಿಂದ ಅಡ್ಡವಾಗಿ ಪ್ರತಿ ಹಂತಕ್ಕೆ ರೇಖೆ {m} ಮೇಲೇರುತ್ತದೆ.",
  "sw.intercepts":"ಅದೇ ರೇಖೆ, ಅಕ್ಷಗಳನ್ನು ಎಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ ಎಂಬುದರಿಂದ ಬರೆದದ್ದು: ಅಡ್ಡ ಅಕ್ಷದಲ್ಲಿ {a}, ಮೇಲೆ-ಕೆಳಗಿನ ಅಕ್ಷದಲ್ಲಿ {c}.",
  "sw.noIntercepts":"ಈ ರೇಖೆ (0, 0) ಮೂಲಕ ಹೋಗುತ್ತದೆ ಅಥವಾ ಸಮತಟ್ಟಾಗಿದೆ, ಆದ್ದರಿಂದ ಇದಕ್ಕೆ \"ಅಕ್ಷಗಳನ್ನು ಎಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ\" ರೂಪ ಇಲ್ಲ.",
  "sw.normal":"ಅದೇ ರೇಖೆ, ಮೂಲೆಯ ಬಿಂದು (0, 0) ಯಿಂದ ಅದರ ಅತಿ ಕಡಿಮೆ ದೂರದಿಂದ ಬರೆದದ್ದು: {p}, {w}° ಕೋನದಲ್ಲಿ ಅಳೆದದ್ದು.",
  "sw.parallel":"ಹಸಿರು ಜೊತೆ ರೇಖೆಗೆ <b>ಅದೇ ಇಳಿಜಾರು</b> {m} ಇದೆ, ಆದ್ದರಿಂದ ಅದು ನೀಲಿ ರೇಖೆಯನ್ನು ಎಂದಿಗೂ ಸಂಧಿಸುವುದಿಲ್ಲ: ಎರಡೂ <b>ಸಮಾಂತರ</b> ರೇಖೆಗಳು.",
  "sw.perp":"ಹಸಿರು ಜೊತೆ ರೇಖೆ ಲಂಬ ಕೋನದಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ (<b>ಲಂಬ</b>). ಅದರ ಇಳಿಜಾರು −1 ÷ {m} {q} {pm}.",
  "sw.perpFlat":"ಸಮತಟ್ಟಾದ ರೇಖೆಯ ಲಂಬ ಜೊತೆ ರೇಖೆ ನೇರವಾಗಿ ನಿಂತಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದಕ್ಕೆ ಇಳಿಜಾರಿನ ಸಂಖ್ಯೆ ಇಲ್ಲ.",
  "sw.planB":"ಕೋಷ್ಟಕವಾಗಿ ಕೊಟ್ಟ ಯೋಜನೆ B: ಆರಂಭದ ಮೌಲ್ಯ {c2}, ಪ್ರತಿ ಹಂತಕ್ಕೆ {m2} ಏರುತ್ತದೆ.",
  "sw.cross":"ಎರಡು ರೇಖೆಗಳು x ≈ {xe} ಆಗುವಲ್ಲಿ ಛೇದಿಸುತ್ತವೆ: ಅಲ್ಲಿ ಎರಡೂ ಯೋಜನೆಗಳು ಒಂದೇ ಉತ್ತರ ಕೊಡುತ್ತವೆ.",
  "sw.noCross":"ಇಳಿಜಾರುಗಳು ಸಮವಾಗಿರುವುದರಿಂದ ಅವು ಎಂದಿಗೂ ಛೇದಿಸುವುದಿಲ್ಲ.",
  "sw.try":"ಪ್ರಯತ್ನಿಸಿ: ದರ m ಬದಲಿಸಿ ನೀಲಿ ರೇಖೆ ಮೇಲೆ ಅಥವಾ ಕೆಳಗೆ ವಾಲುವುದನ್ನು ನೋಡಿ; c ಬದಲಿಸಿ ಅದು ಮೇಲೆ ಅಥವಾ ಕೆಳಗೆ ಸರಿಯುವುದನ್ನು ನೋಡಿ."
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["y = mx","y=mx","linear","straight line","straight-line","slope","gradient","intercept","per km","per week","per month","per hour","rate","fare","plan ","plans","savings","fahrenheit","celsius","point-slope","intercept form","normal form","two-point form"],
    pll:["parallel line","parallel to"],plp:["perpendicular line","perpendicular to"],plt:["given as a table","table of values","table vs equation","plan b table"],ex:{taxi:["taxi","cab","fare","auto","ride"],phone:["phone","mobile","plan ","data","gb"],save:["saving","savings","save","piggy","jar","pocket money"],temp:["fahrenheit","celsius","temperature","°f","°c"]},
    param:{m:["slope","rate"]},
    icw:["intercept form","intercepts on the axes"],nfw:["normal form"],psw:["point-slope","point slope"],fwb:["intercept form","intercepts on the axes","normal form","point-slope","point slope"]},
  es:{law:["línea recta","pendiente","lineal","por km","por semana","por mes","tarifa","ahorro","celsius","fahrenheit","punto-pendiente","forma segmentaria","forma normal"],
    pll:["recta paralela","paralela a"],plp:["recta perpendicular","perpendicular a"],plt:["dado en una tabla","tabla de valores"],ex:{taxi:["taxi","viaje","carrera","tarifa"],phone:["plan de celular","plan de datos","celular","datos"],save:["ahorro","alcancía","ahorra","mesada"],temp:["fahrenheit","celsius","temperatura"]},
    param:{m:["pendiente","tasa"]},
    icw:["forma segmentaria","intersecciones con los ejes"],nfw:["forma normal"],psw:["punto-pendiente","punto pendiente"],fwb:["forma segmentaria","intersecciones con los ejes","forma normal","punto-pendiente","punto pendiente"],
    per:["por ","cada"],
    start:["al inicio","para empezar","inicial","fijo","de entrada","banderazo","ya tiene","al empezar"],
    xw:["viaje","recorrido","km","gb","semanas","meses","durante"],
    split:["y"]},
  hi:{law:["सरल रेखा","ढाल","रैखिक","प्रति किमी","प्रति सप्ताह","प्रति माह","किराया","बचत","सेल्सियस","फ़ारेनहाइट","फारेनहाइट","बिंदु-ढाल","अंतःखंड रूप","अभिलंब रूप"],
    pll:["समांतर रेखा"],plp:["लंब रेखा"],plt:["सारणी में दी","मानों की सारणी"],ex:{taxi:["टैक्सी","ऑटो","किराया","सवारी","सफ़र"],phone:["मोबाइल","प्लान","डेटा"],save:["बचत","गुल्लक","जेब खर्च"],temp:["सेल्सियस","फ़ारेनहाइट","फारेनहाइट","तापमान"]},
    param:{m:["ढाल"]},
    icw:["अंतःखंड"],nfw:["अभिलंब रूप"],psw:["बिंदु-ढाल","बिंदु ढाल"],fwb:["अंतःखंड","अभिलंब रूप","बिंदु-ढाल","बिंदु ढाल"],
    per:["प्रति","हर "],
    start:["शुरू","शुरुआत","प्रारंभ","पहले","तय","स्थिर","जमा"],
    xw:["सवारी","सफ़र","सफर","यात्रा","दूरी","किमी","सप्ताह","हफ्ते","महीने"],
    split:["और"]},
  te:{law:["సరళరేఖ","వాలు","రేఖీయ","ప్రతి కి.మీ","ప్రతి వారం","ప్రతి నెల","ఛార్జీ","పొదుపు","సెల్సియస్","ఫారెన్‌హీట్","ఫారన్‌హీట్","బిందు-వాలు","అంతర ఖండ","అభిలంబ రూప"],
    pll:["సమాంతర రేఖ"],plp:["లంబ రేఖ"],plt:["పట్టికలో ఇచ్చిన","విలువల పట్టిక"],ex:{taxi:["టాక్సీ","ఆటో","ఛార్జీ","కిరాయి","ప్రయాణం","సవారీ"],phone:["మొబైల్","ప్లాన్","డేటా"],save:["పొదుపు","కిడ్డీ","హుండీ"],temp:["సెల్సియస్","ఫారెన్‌హీట్","ఫారన్‌హీట్","ఉష్ణోగ్రత"]},
    param:{m:["వాలు","రేటు"]},
    icw:["అంతర ఖండ"] ,nfw:["అభిలంబ రూప"],psw:["బిందు-వాలు","బిందు వాలు"],fwb:["అంతర ఖండ","అభిలంబ రూప","బిందు-వాలు","బిందు వాలు"],
    per:["ప్రతి"],
    start:["మొదట","మొదటి","ప్రారంభ","స్థిర","ముందుగా"],
    xw:["ప్రయాణ","దూరం","సవారీ","కి.మీ","కిలోమీటర్","వారాలు","నెలలు"],
    split:["మరియు"]},
  ta:{law:["நேர்க்கோடு","நேர்க்கோட்டு","சாய்வு","நேரியல்","ஒவ்வொரு கி.மீ","கட்டண","சேமிப்பு","செல்சியஸ்","ஃபாரன்ஹீட்","பாரன்ஹீட்","புள்ளி-சாய்வு","வெட்டுத்துண்டு","செங்கோட்டு வடிவ"],
    pll:["இணைகோடு","இணைக் கோடு"],plp:["செங்குத்துக் கோடு"],plt:["அட்டவணையாகத் தரப்பட்ட","மதிப்புகளின் அட்டவணை"],ex:{taxi:["டாக்ஸி","ஆட்டோ","கட்டண","பயண","சவாரி"],phone:["கைப்பேசித் திட்ட","திட்டம்","டேட்டா","மொபைல்"],save:["சேமிப்பு","உண்டியல்","சேமி"],temp:["செல்சியஸ்","ஃபாரன்ஹீட்","பாரன்ஹீட்","வெப்பநிலை"]},
    param:{m:["சாய்வு","வீத"]},
    icw:["வெட்டுத்துண்டு"],nfw:["செங்கோட்டு வடிவ"],psw:["புள்ளி-சாய்வு","புள்ளி சாய்வு"],fwb:["வெட்டுத்துண்டு","செங்கோட்டு வடிவ","புள்ளி-சாய்வு","புள்ளி சாய்வு"],
    per:["ஒவ்வொரு"],
    start:["தொடக்க","ஆரம்ப","முதலில்","நிலையான"],
    xw:["பயண","தொலைவ","சவாரி","கி.மீ","கிலோமீட்டர்","வாரங்க","மாதங்க"],
    split:["மற்றும்"]},
  kn:{law:["ಸರಳರೇಖೆ","ಇಳಿಜಾರು","ರೇಖೀಯ","ಪ್ರತಿ ಕಿ.ಮೀ","ಶುಲ್ಕ","ಉಳಿತಾಯ","ಸೆಲ್ಸಿಯಸ್","ಫ್ಯಾರನ್‌ಹೀಟ್","ಬಿಂದು-ಇಳಿಜಾರು","ಅಂತಃಖಂಡ","ಅಭಿಲಂಬ ರೂಪ"],
    pll:["ಸಮಾಂತರ ರೇಖೆ"],plp:["ಲಂಬ ರೇಖೆ"],plt:["ಕೋಷ್ಟಕದಲ್ಲಿ ನೀಡಿದ","ಮೌಲ್ಯಗಳ ಕೋಷ್ಟಕ"],ex:{taxi:["ಟ್ಯಾಕ್ಸಿ","ಆಟೋ","ಶುಲ್ಕ","ಪ್ರಯಾಣ","ಸವಾರಿ"],phone:["ಮೊಬೈಲ್","ಯೋಜನೆ","ಡೇಟಾ"],save:["ಉಳಿತಾಯ","ಹುಂಡಿ","ಉಳಿಸ"],temp:["ಸೆಲ್ಸಿಯಸ್","ಫ್ಯಾರನ್‌ಹೀಟ್","ತಾಪಮಾನ"]},
    param:{m:["ಇಳಿಜಾರು"]},
    icw:["ಅಂತಃಖಂಡ"],nfw:["ಅಭಿಲಂಬ ರೂಪ"],psw:["ಬಿಂದು-ಇಳಿಜಾರು","ಬಿಂದು ಇಳಿಜಾರು"],fwb:["ಅಂತಃಖಂಡ","ಅಭಿಲಂಬ ರೂಪ","ಬಿಂದು-ಇಳಿಜಾರು","ಬಿಂದು ಇಳಿಜಾರು"],
    per:["ಪ್ರತಿ"],
    start:["ಆರಂಭ","ಮೊದಲು","ಸ್ಥಿರ","ಪ್ರಾರಂಭ"],
    xw:["ಪ್ರಯಾಣ","ದೂರ","ಸವಾರಿ","ಕಿ.ಮೀ","ಕಿಲೋಮೀಟರ್","ವಾರಗಳು","ತಿಂಗಳು"],
    split:["ಮತ್ತು"]}
}
});
})(window.TB);
