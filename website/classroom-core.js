/* Classroom core: safe formula evaluator, per-student random values, question templates, analytics.
   Pure functions only — no DOM, no storage — so they can be unit-tested. */
window.CR = (() => {
  /* ---------- safe expression evaluator (no eval) ----------
     numbers, variables, + − × ÷ ^, parentheses, unary minus, functions; trig in DEGREES */
  const D = Math.PI / 180;
  const FN = { sqrt:Math.sqrt, abs:Math.abs, exp:Math.exp, ln:Math.log, log:Math.log10, round:Math.round, floor:Math.floor, ceil:Math.ceil,
    sin:x=>Math.sin(x*D), cos:x=>Math.cos(x*D), tan:x=>Math.tan(x*D), asin:x=>Math.asin(x)/D, acos:x=>Math.acos(x)/D, atan:x=>Math.atan(x)/D,
    min:Math.min, max:Math.max, pow:Math.pow };
  const CONST = { pi:Math.PI, e:Math.E };
  function tokenize(s){ const t=[]; let i=0; s=String(s).replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');
    while(i<s.length){ const c=s[i];
      if(/\s/.test(c)){ i++; continue; }
      if(/[0-9.]/.test(c)){ const m=/^(\d+\.?\d*|\.\d+)([eE][+\-]?\d+)?/.exec(s.slice(i)); if(!m) throw new Error('Bad number'); t.push({k:'n',v:parseFloat(m[0])}); i+=m[0].length; continue; }
      if(/[A-Za-z_]/.test(c)){ let j=i; while(j<s.length && /[A-Za-z_0-9]/.test(s[j])) j++; t.push({k:'id',v:s.slice(i,j)}); i=j; continue; }
      if('+-*/^(),'.includes(c)){ t.push({k:c}); i++; continue; }
      throw new Error('Unexpected "'+c+'"'); }
    return t; }
  function parse(src){ const t=tokenize(src); let p=0;
    const peek=()=>t[p], eat=k=>{ if(!t[p]||t[p].k!==k) throw new Error('Expected '+k); return t[p++]; };
    function expr(){ let n=term(); while(peek()&&(peek().k==='+'||peek().k==='-')){ const o=t[p++].k, r=term(), l=n; n=o==='+'?v=>l(v)+r(v):v=>l(v)-r(v); } return n; }
    function term(){ let n=unary(); while(peek()&&(peek().k==='*'||peek().k==='/')){ const o=t[p++].k, r=unary(), l=n; n=o==='*'?v=>l(v)*r(v):v=>l(v)/r(v); } return n; }
    function power(){ const b=atom(); if(peek()&&peek().k==='^'){ p++; const e=unary(); return v=>Math.pow(b(v),e(v)); } return b; }
    function unary(){ if(peek()&&peek().k==='-'){ p++; const u=unary(); return v=>-u(v); } if(peek()&&peek().k==='+'){ p++; return unary(); } return power(); }
    function atom(){ const x=t[p++]; if(!x) throw new Error('Formula ends too early');
      if(x.k==='n') return ()=>x.v;
      if(x.k==='('){ const e=expr(); eat(')'); return e; }
      if(x.k==='id'){ const nm=x.v;
        if(peek()&&peek().k==='('){ p++; const args=[]; if(peek().k!==')'){ args.push(expr()); while(peek()&&peek().k===','){ p++; args.push(expr()); } } eat(')');
          const f=FN[nm.toLowerCase()]; if(!f) throw new Error('Unknown function '+nm); return v=>f(...args.map(a=>a(v))); }
        if(nm in CONST) return ()=>CONST[nm];
        return v=>{ if(!(nm in v)) throw new Error('Unknown value '+nm); return v[nm]; }; }
      throw new Error('Unexpected '+x.k); }
    const f=expr(); if(p<t.length) throw new Error('Unexpected '+t[p].k); return f; }
  const evaluate=(src,vars={})=>{ const r=parse(src)(vars); if(typeof r!=='number'||!isFinite(r)) throw new Error('Result is not a number'); return r; };

  /* ---------- seeded randomness: every student gets their own numbers, stable across reloads ---------- */
  function hash(s){ let h=2166136261>>>0; for(const c of String(s)){ h^=c.charCodeAt(0); h=Math.imul(h,16777619)>>>0; } return h; }
  function rng(seed){ let a=hash(seed)||1; return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
  const dec=x=>{ const s=String(x); return s.includes('.')?s.split('.')[1].length:0; };
  function pickVars(q,seed){ const r=rng(seed), out={};
    (q.vars||[]).forEach(v=>{ const st=+v.step||1, n=Math.max(0,Math.floor((+v.max-+v.min)/st+1e-9)); out[v.n]=+(+v.min+Math.floor(r()*(n+1))*st).toFixed(Math.max(dec(st),dec(v.min))); });
    return out; }
  const fmt=x=>{ if(x==null||x===''||!isFinite(x)) return '—'; const a=Math.abs(x); if(a!==0&&(a>=1e6||a<1e-3)) return x.toExponential(3).replace(/\.?0+e/,'e'); return (+x.toPrecision(4)).toString(); };
  const fill=(text,vals)=>String(text||'').replace(/\{(\w+)\}/g,(m,k)=>k in vals?fmt(vals[k]):m);

  /* instance = what one student sees for one question */
  function instance(q,seed){
    if(q.type==='param'){ const vals=pickVars(q,seed); let ans=null, err=null; try{ ans=evaluate(q.formula,vals); }catch(e){ err=e.message; }
      const all=err?vals:{...vals,ans}; return {text:fill(q.text,all),answer:ans,vals,hints:(q.hints||[]).map(h=>fill(h,all)),solution:fill(q.solution,all),err}; }
    return {text:q.text,answer:q.type==='num'?+q.answer:null,vals:{},hints:q.hints||[],solution:q.solution||'',err:null}; }
  const num=s=>{ const v=parseFloat(String(s).replace(/,/g,'').replace(/[^0-9eE+\-.]/g,'')); return isNaN(v)?null:v; };
  function check(q,inst,raw){
    if(q.type==='mc') return { ok:String(raw)===String(q.correct), value:String(raw) };
    if(q.type==='text') return { ok:null, value:String(raw).slice(0,2000) };          // teacher grades it
    const v=num(raw); if(v==null) return { ok:false, value:raw, invalid:true };
    const a=inst.answer, tol=Math.abs(a)*(q.tol!=null?+q.tol:2)/100;
    return { ok:Math.abs(v-a)<=Math.max(tol,1e-9) || (a!==0 && +v.toPrecision(3)===+a.toPrecision(3)), value:v };
  }


  /* ---------- question-bank items: a different set for every student ---------- */
  // An assignment item {kind:'pool', gid, n, slot} means "slot j of n questions drawn from that game's 100-question bank".
  const poolGroups=a=>{ const g={}; (a.items||[]).forEach(it=>{ if(it.kind==='pool') g[it.gid]=Math.max(g[it.gid]||0,it.n||1); }); return g; };
  const hasPool=a=>Object.keys(poolGroups(a)).length>0;
  // how many students can receive distinct sets (the smallest group decides)
  const poolCapacity=a=>{ const g=poolGroups(a); const caps=Object.entries(g).map(([gid,n])=>window.QBANK?QBANK.capacity(gid,n):100); return caps.length?Math.min(...caps):Infinity; };
  // choose this student's set number k: the teacher's allocation wins; otherwise a free number not used by anyone allocated
  function poolK(a,sid,prev){ const al=a.alloc||{}; if(al[sid]!=null) return al[sid]; if(prev!=null) return prev;
    const cap=Math.min(poolCapacity(a),1e9), used=new Set(Object.values(al)); let k=hash(sid+'|'+a.id)%cap, g=0; while(used.has(k)&&g++<cap) k=(k+1)%cap; return k; }
  function personal(a,sid,k){ if(!hasPool(a)||!window.QBANK) return a; const sets={}; Object.entries(poolGroups(a)).forEach(([gid,n])=>sets[gid]=QBANK.setFor(gid,n,k,a.id));
    return {...a,items:a.items.map(it=>{ if(it.kind!=='pool') return it; const q=QBANK.get(it.gid)[sets[it.gid][it.slot||0]]; return q?{kind:'q',pool:true,gid:it.gid,slot:it.slot,q}:it; })}; }
  // bank question shown to this student for item idx (teacher view)
  const poolQ=(item,w,idx)=>item.kind==='pool'&&window.QBANK?QBANK.byId((w&&w.qs||{})[idx]):null;
  const poolItem=(gid,n,slot,law)=>({kind:'pool',gid,n,slot,q:{type:'num',topic:law+' — question bank',text:'Bank question '+(slot+1)+' of '+n+' — every student gets a different one from the 100',points:10}});


  /* ---------- CSV upload of school questionnaires ---------- */
  // RFC-4180 style: commas, "quoted, fields", "" for a quote, CRLF or LF
  function parseCSV(text){ const rows=[]; let row=[], f='', q=false; text=String(text||'').replace(/^﻿/,'');
    for(let i=0;i<text.length;i++){ const c=text[i];
      if(q){ if(c==='"'){ if(text[i+1]==='"'){ f+='"'; i++; } else q=false; } else f+=c; continue; }
      if(c==='"') q=true; else if(c===','){ row.push(f); f=''; } else if(c==='\n'||c==='\r'){ if(c==='\r'&&text[i+1]==='\n') i++; row.push(f); rows.push(row); row=[]; f=''; } else f+=c; }
    if(f!==''||row.length){ row.push(f); rows.push(row); } return rows.filter(r=>r.some(x=>String(x).trim()!=='')); }
  const CSV_COLS=['type','topic','game','question','answer','unit','tolerance','choices','correct','variables','formula','hint','solution','points'];
  // turn CSV rows into question objects; every row is checked and gets an error message if something is wrong
  function csvToQuestions(text){ const rows=parseCSV(text); if(!rows.length) return {questions:[],errors:['The file is empty']};
    const head=rows[0].map(h=>h.trim().toLowerCase()), col=k=>head.indexOf(k), out=[], errors=[];
    if(col('question')<0||col('type')<0) return {questions:[],errors:['The first row must be the column names — at least "type" and "question". Download the template to see them.']};
    rows.slice(1).forEach((r,ri)=>{ const g=k=>{ const i=col(k); return i<0?'':String(r[i]??'').trim(); }, line=ri+2, err=m=>errors.push('Row '+line+': '+m);
      const type=g('type').toLowerCase(), text=g('question'); if(!text) return err('question is empty');
      const base={id:'up-'+hash(text+line).toString(36),topic:g('topic')||'Uploaded',game:g('game')||'',text,hints:g('hint')?g('hint').split('|').map(x=>x.trim()).filter(Boolean):[],solution:g('solution'),points:+g('points')||10,working:true,source:'upload'};
      if(type==='number'||type==='num'){ const a=parseFloat(g('answer')); if(!isFinite(a)) return err('answer must be a number'); out.push({...base,type:'num',answer:a,unit:g('unit'),tol:g('tolerance')?+g('tolerance'):2}); return; }
      if(type==='choice'||type==='mc'||type==='multiple choice'){ const ch=g('choices').split('|').map(x=>x.trim()).filter(Boolean); if(ch.length<2) return err('give at least 2 choices separated by |');
        const c=g('correct'); let k=/^[A-Za-z]$/.test(c)?c.toUpperCase().charCodeAt(0)-65:/^\d+$/.test(c)?+c-1:ch.findIndex(x=>x.toLowerCase()===c.toLowerCase()); if(!(k>=0&&k<ch.length)) return err('"correct" must be a letter (A, B…), a number or the exact choice text');
        out.push({...base,type:'mc',choices:ch,correct:k}); return; }
      if(type==='random'||type==='param'){ const vars=[]; let bad=null;
        g('variables').split(/[;\n]/).map(x=>x.trim()).filter(Boolean).forEach(v=>{ const m=/^([A-Za-z]\w*)\s*=\s*(-?[\d.]+)\s*(?:\.\.|to)\s*(-?[\d.]+)(?:\s*step\s*([\d.]+))?$/i.exec(v); if(!m){ bad=v; return; } vars.push({n:m[1],min:+m[2],max:+m[3],step:m[4]?+m[4]:1}); });
        if(bad) return err('cannot read variable "'+bad+'" — write it like  m = 2..20 step 1'); if(!vars.length) return err('random questions need variables, e.g.  m = 2..20 step 1; F = 10..100 step 5');
        const q={...base,type:'param',vars,formula:g('formula'),unit:g('unit'),tol:g('tolerance')?+g('tolerance'):2,solution:g('solution')||'Answer = {ans}'};
        const inst=instance(q,'check'); if(inst.err) return err('formula problem — '+inst.err); if(!isFinite(inst.answer)) return err('the formula does not give a number for these variables'); out.push(q); return; }
      if(type==='written'||type==='text'){ out.push({...base,type:'text'}); return; }
      err('type must be number, choice, random or written'); });
    return {questions:out,errors}; }

  /* ---------- starter template library ---------- */
  const P=(id,topic,game,text,vars,formula,unit,hints,solution,extra={})=>({id,topic,game,type:'param',text,vars:vars.map(([n,min,max,step])=>({n,min,max,step})),formula,unit,tol:2,hints,solution,working:true,points:10,...extra});
  const TEMPLATES=[
    P('t-newton','Newton\'s 2nd law','fma','A {m} kg cart is pushed with a net force of {F} N. What is its acceleration?',[['m',2,20,1],['F',10,100,5]],'F/m','m/s²',['Which law links force, mass and acceleration?','a = F ÷ m'],'a = F/m = {F}/{m} = {ans} m/s²'),
    P('t-eqm','Equations of motion','eqmotion','A car moving at {u} m/s brakes steadily at {a} m/s². How far does it travel before stopping?',[['u',10,30,1],['a',2,8,0.5]],'u^2/(2*a)','m',['The final speed is 0. Which equation has no time in it?','v² = u² + 2as → s = u²/(2a)'],'s = u²/(2a) = {u}²/(2×{a}) = {ans} m'),
    P('t-proj','Projectile motion','projectile','A ball is kicked at {v} m/s at {th}° above the ground. How far does it land? (g = 9.8 m/s²)',[['v',10,25,1],['th',20,70,5]],'v^2*sin(2*th)/9.8','m',['Use the range formula.','R = v²·sin(2θ)/g'],'R = {v}² × sin({th}×2)/9.8 = {ans} m'),
    P('t-mom','Momentum','momentum','A {m} kg skater at rest throws a {mb} kg ball forward at {v} m/s. How fast does the skater move back?',[['m',30,70,5],['mb',1,5,0.5],['v',4,12,1]],'mb*v/m','m/s',['Total momentum before = 0.','m·V = mb·v'],'V = {mb}×{v}/{m} = {ans} m/s'),
    P('t-energy','Conservation of energy','energy','A stone is dropped from {h} m. How fast is it moving just before it hits the ground? (g = 9.8 m/s²)',[['h',5,45,5]],'sqrt(2*9.8*h)','m/s',['Potential energy turns into kinetic energy.','mgh = ½mv² → v = √(2gh)'],'v = √(2×9.8×{h}) = {ans} m/s'),
    P('t-work','Work','workenergy','You push a box with {F} N across {d} m of floor. How much work do you do?',[['F',20,200,10],['d',2,20,1]],'F*d','J',['Work = force × distance.'],'W = {F} × {d} = {ans} J'),
    P('t-hooke','Hooke\'s law','hooke','A spring with k = {k} N/m is stretched by {x} cm. What force does it pull back with?',[['k',50,500,50],['x',2,20,1]],'k*x/100','N',['Convert cm to m first.','F = k·x'],'F = {k} × {x}/100 = {ans} N'),
    P('t-buoy','Archimedes\' principle','archimedes','A {V} litre object is fully under water. What is the buoyant force on it? (g = 9.8 m/s², 1 L of water = 1 kg)',[['V',1,20,1]],'V*9.8','N',['The push up equals the weight of water pushed aside.','F = ρVg'],'F = {V} kg × 9.8 = {ans} N'),
    P('t-pascal','Pascal\'s principle','pascal','A hydraulic lift: small piston {a1} cm², big piston {a2} cm². You push the small one with {F} N. What force does the big piston give?',[['a1',2,10,1],['a2',100,500,50],['F',20,100,10]],'F*a2/a1','N',['Pressure is the same everywhere in the oil.','F₁/A₁ = F₂/A₂'],'F₂ = {F} × {a2}/{a1} = {ans} N'),
    P('t-gas','Ideal gas law','gaslaw','A sealed can of gas at {P} kPa and {T1} K is heated to {T2} K. What is its new pressure?',[['P',100,200,10],['T1',280,320,10],['T2',350,600,25]],'P*T2/T1','kPa',['Volume stays the same.','P₁/T₁ = P₂/T₂'],'P₂ = {P} × {T2}/{T1} = {ans} kPa'),
    P('t-ohm','Ohm\'s law','ohm','A {V} V battery is connected across a {R} Ω resistor. What current flows?',[['V',3,24,1.5],['R',2,40,2]],'V/R','A',['Which law links V, I and R?','I = V ÷ R'],'I = {V}/{R} = {ans} A'),
    P('t-parallel','Resistors in parallel','kirchhoff','Two resistors, {R1} Ω and {R2} Ω, are connected in parallel. What is the total resistance?',[['R1',2,30,2],['R2',2,30,2]],'R1*R2/(R1+R2)','Ω',['In parallel the total is less than the smallest.','R = R₁R₂/(R₁+R₂)'],'R = {R1}×{R2}/({R1}+{R2}) = {ans} Ω'),
    P('t-joule','Joule heating','joule','A {P} W heater runs for {t} minutes. How much energy does it use, in kJ?',[['P',500,2500,100],['t',2,30,1]],'P*t*60/1000','kJ',['Energy = power × time (in seconds).'],'E = {P} × {t}×60 / 1000 = {ans} kJ'),
    P('t-snell','Snell\'s law','snell','Light goes from air into glass (n = {n}) at {i}° from the normal. What is the angle of refraction?',[['n',1.3,1.8,0.05],['i',15,70,5]],'asin(sin(i)/n)','°',['n₁ sin θ₁ = n₂ sin θ₂ with n₁ = 1.'],'θ₂ = sin⁻¹(sin {i}° / {n}) = {ans}°'),
    P('t-echo','Echo','echo','You shout and hear the echo from a cliff after {t} s. Sound travels at {v} m/s. How far away is the cliff?',[['t',0.5,4,0.5],['v',330,350,5]],'v*t/2','m',['The sound goes there AND back.','d = v·t/2'],'d = {v} × {t}/2 = {ans} m'),
    P('t-pend','Pendulum (SHM)','shm','A pendulum is {L} m long. What is its period? (g = 9.8 m/s²)',[['L',0.2,3,0.1]],'2*pi*sqrt(L/9.8)','s',['T = 2π√(L/g)'],'T = 2π√({L}/9.8) = {ans} s'),
    P('t-doppler','Doppler effect','doppler','An ambulance siren of {f} Hz approaches you at {vs} m/s (sound: 343 m/s). What frequency do you hear?',[['f',400,900,50],['vs',10,40,2]],'f*343/(343-vs)','Hz',['Approaching → higher pitch.','f′ = f·v/(v − vₛ)'],'f′ = {f}×343/(343−{vs}) = {ans} Hz',{tol:1}),
    P('t-decay','Radioactive decay','decay','A sample has {N} atoms and a half-life of {T} days. How many are left after {k} half-lives?',[['N',800,6400,800],['T',2,10,1],['k',1,4,1]],'N*0.5^k','atoms',['Each half-life halves what is left.'],'{N} × (½)^{k} = {ans} atoms'),
    P('t-photo','Photoelectric effect','photoelectric','Light of wavelength {lam} nm shines on a metal with work function {phi} eV. What is the maximum kinetic energy of the electrons? (hc = 1240 eV·nm)',[['lam',200,380,10],['phi',1.8,3,0.1]],'1240/lam-phi','eV',['Photon energy E = 1240/λ.','K = E − φ'],'K = 1240/{lam} − {phi} = {ans} eV'),
    {id:'t-mc-prism',topic:'Dispersion',game:'prism',type:'mc',text:'Which colour of light bends the MOST when it passes through a glass prism?',choices:['Red','Yellow','Green','Violet'],correct:3,hints:['The colour that slows down most in glass bends most.'],solution:'Violet has the largest refractive index, so it bends the most.',points:5},
    {id:'t-mc-lenz',topic:'Lenz\'s law',game:'lenz',type:'mc',text:'A magnet is pushed N-pole first into a coil. The end of the coil facing the magnet becomes…',choices:['a North pole','a South pole','no pole at all','it keeps flipping'],correct:0,hints:['Induced currents oppose the change.'],solution:'To push back against the approaching N pole, the coil makes a North pole facing it.',points:5},
    {id:'t-text-float',topic:'Flotation',game:'flotation',type:'text',text:'Explain in your own words why a huge steel ship floats but a small steel nail sinks.',hints:['Think about how much water each one pushes aside.'],solution:'The ship\'s shape encloses lots of air, so it displaces a weight of water equal to its own weight before sinking very far. A nail displaces very little water.',points:10,working:false}
  ];

  /* ---------- analytics ---------- */
  const median=a=>{ const s=a.filter(x=>x!=null&&isFinite(x)).sort((x,y)=>x-y); if(!s.length) return null; const m=s.length>>1; return s.length%2?s[m]:(s[m-1]+s[m])/2; };
  const mean=a=>{ const s=a.filter(x=>x!=null&&isFinite(x)); return s.length?s.reduce((x,y)=>x+y,0)/s.length:null; };
  // status of one item for one student
  function itemStatus(it,item){ if(!it) return 'none';
    if(item.kind==='game') return it.game&&it.game.won?(it.game.misses?'late':'first'):((it.timeMs||0)>0?'trying':'none');
    if(it.grade==='right') return 'first'; if(it.grade==='wrong') return 'wrong';
    if(item.q&&item.q.type==='text') return it.submitted?'review':((it.timeMs||0)>0?'trying':'none');
    const tries=it.tries||[]; const ok=tries.findIndex(t=>t.ok);
    if(ok===0) return 'first'; if(ok>0) return 'late'; if(it.closed) return 'wrong'; return tries.length||(it.timeMs||0)>0?'trying':'none'; }
  function workSummary(w,a){ const items=a.items||[]; let correct=0,firsts=0,done=0,attempts=0,hints=0,time=0,fast=0,graded=0,points=0,maxPts=0;
    items.forEach((item,i)=>{ const it=(w.items||{})[i], st=itemStatus(it,item), pts=item.kind==='game'?10:(+(item.q&&item.q.points)||10); maxPts+=pts;
      if(st==='first'||st==='late'){ correct++; points+=pts; } if(st==='first') firsts++; if(st!=='none'&&st!=='trying') done++; if(st!=='none'&&st!=='review') graded++;
      if(it){ time+=it.timeMs||0; hints+=it.hints||0; const tr=item.kind==='game'?((it.game&&it.game.attempts)||[]):(it.tries||[]); attempts+=tr.length;
        for(let k=1;k<tr.length;k++) if(!tr[k-1].ok && tr[k].t-tr[k-1].t<8000) fast++; } });
    return { correct, done, total:items.length, attempts, hints, timeMs:time, guessy:attempts?fast/attempts:0, accuracy:graded?correct/graded:null, firstRate:graded?firsts/graded:null, points, maxPts }; }
  function learnerTag(s,classMedianMs){ if(!s.done) return {k:'notyet',t:'Not started',c:'#8a8fa3'};
    const slow=classMedianMs&&s.timeMs>classMedianMs*1.3, quick=classMedianMs&&s.timeMs<classMedianMs*0.8, acc=s.accuracy??0, first=s.firstRate??0;
    if(acc<0.5) return {k:'help',t:'Needs help',c:'#c0392b'};
    if(s.guessy>=0.35) return {k:'guess',t:'Fast guessing — slow down',c:'#e3772c'};
    if(s.hints>=Math.max(1,s.done*0.6)) return {k:'hints',t:'Relies on hints',c:'#c9a227'};
    if(first>=0.8 && quick) return {k:'star',t:'Quick & accurate',c:'#2f8f6b'};
    if(first>=0.8) return {k:'careful',t:slow?'Careful & accurate (takes time)':'Accurate',c:'#2f8f6b'};
    return {k:'mid',t:'Getting there — learns from mistakes',c:'#3a6fd8'}; }
  function mistakeKind(v,ans){ if(ans==null||!isFinite(v)||ans===0) return 'Other value'; const r=v/ans;
    if(Math.abs(r+1)<0.03) return 'Wrong sign (+/−)';
    const l=Math.log10(Math.abs(r)); if(Math.abs(l-Math.round(l))<0.02 && Math.round(l)!==0) return 'Off by ×10^'+Math.round(l)+' (units?)';
    if(Math.abs(r-1)<0.12) return 'Close — rounding';
    if(Math.abs(r-2)<0.03||Math.abs(r-0.5)<0.015) return 'Off by a factor of 2';
    return 'Different method / formula'; }
  function questionStats(works,a,idx){ const item=a.items[idx], isText=item.kind!=='game'&&item.q.type==='text';
    const its=works.map(w=>(w.items||{})[idx]).filter(Boolean), st=works.map(w=>itemStatus((w.items||{})[idx],item));
    const first=st.filter(s=>s==='first').length, late=st.filter(s=>s==='late').length, wrongN=st.filter(s=>s==='wrong').length, review=st.filter(s=>s==='review').length;
    const tried=isText?first+late+wrongN:st.filter(s=>s!=='none').length;
    const times=its.map(it=>it.timeMs).filter(Boolean), wrong={};
    if(item.kind!=='game'&&!isText) works.forEach((w,wi)=>{ const it=(w.items||{})[idx]; if(!it) return; let ans=null;
      if(item.kind==='pool'){ const bq=window.QBANK&&QBANK.byId((w.qs||{})[idx]); ans=bq?+bq.answer:null; }
      else if(item.q.type==='param'){ try{ ans=evaluate(item.q.formula,it.vals||pickVars(item.q,w.sid+'|'+a.id+'|'+idx)); }catch(e){} } else if(item.q.type==='num') ans=+item.q.answer;
      (it.tries||[]).forEach(t=>{ if(t.ok===false&&t.v!=null&&t.v!==''){ const k=item.q.type==='mc'?((item.q.choices||[])[t.v]??t.v):(item.q.type==='param'||item.kind==='pool')?mistakeKind(+t.v,ans):fmt(+t.v)+'  ('+mistakeKind(+t.v,ans)+')'; wrong[k]=(wrong[k]||0)+1; } }); });
    const gameTries=item.kind==='game'?its.map(it=>(it.game&&it.game.attempts||[]).length):[];
    return { tried, first, late, review, isText, correctPct:tried?(first+late)/tried:null, firstPct:tried?first/tried:null, medianMs:median(times),
      avgTries:item.kind==='game'?mean(gameTries):isText?null:mean(its.map(it=>(it.tries||[]).length)), hints:its.reduce((x,it)=>x+(it.hints||0),0),
      wrong:Object.entries(wrong).sort((x,y)=>y[1]-x[1]).slice(0,4) }; }
  const msFmt=ms=>{ if(ms==null) return '—'; const s=Math.round(ms/1000); return s<60?s+'s':Math.floor(s/60)+'m '+String(s%60).padStart(2,'0')+'s'; };

  return { parseCSV, csvToQuestions, CSV_COLS, evaluate, parse, rng, pickVars, instance, check, fill, fmt, TEMPLATES, poolGroups, hasPool, poolCapacity, poolK, personal, poolQ, poolItem, itemStatus, workSummary, mistakeKind, learnerTag, questionStats, median, mean, msFmt, hash };
})();
