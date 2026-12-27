// node tools/talk-next.js N  -> prints the next N topic ids without a teacher-talk text (round-robin by grade 6..12, varied subjects)
global.window=global; const fs=require('fs'), path=require('path'), T0=path.join(__dirname,'../website/teach');
require(T0+'/grades.js'); require(T0+'/index.js');
const done=new Set(fs.readdirSync(path.join(__dirname,'talk')).filter(f=>f.endsWith('-en.txt')).map(f=>f.slice(0,-7)));
const busy=new Set((process.env.BUSY||'').split(/\s+/).filter(Boolean));
const N=+process.argv[2]||10, by={}, S=['phy','chem','bio','math','earth'];
for(const t of TEACH_INDEX.topics){ if(done.has(t.i)||busy.has(t.i)) continue; const r=TB_GRADES[t.i]; const g=r?r[0]:13; (by[g]=by[g]||[]).push(t); }
const q={}; Object.keys(by).forEach(g=>{ const l=by[g], o=[]; let k=0; while(l.length){ const s=S[k++%5], i=l.findIndex(t=>(t.t||t.s)===s); if(i>=0) o.push(l.splice(i,1)[0]); if(k>500){ o.push(...l.splice(0)); } } q[g]=o; });
const out=[]; let progress=true; while(out.length<N&&progress){ progress=false; for(const g of Object.keys(q).sort((a,b)=>a-b)){ if(out.length>=N) break; const t=q[g].shift(); if(t){ out.push(t.i+(t.en?'*':'')); progress=true; } } }
console.log(out.join(' '));
